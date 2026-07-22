(function () {
  'use strict';

  // ── Constants ─────────────────────────────────────────────────────────────────
  const MAX_PAGES   = 30;
  const CONCURRENCY = 5;

  // ── State ─────────────────────────────────────────────────────────────────────
  // baseKey = fetch URL with `page` param stripped
  const CACHE    = new Map(); // baseKey → { items, template, limit }
  const INFLIGHT = new Map(); // baseKey → Promise<entry|null>  (coalesces concurrent hits)

  let settings = { enabled: true, direction: 'asc', maxPrice: null, showBadges: true };

  // ── Settings bridge (messages from content.js) ────────────────────────────────
  window.addEventListener('message', (e) => {
    if (e.source !== window || e.data?.source !== 'otodom-sort-settings') return;
    const next = e.data.settings;
    const bust = next.enabled   !== settings.enabled
              || next.direction !== settings.direction
              || next.maxPrice  !== settings.maxPrice;
    settings = { ...next };
    if (bust) {
      CACHE.clear();
      INFLIGHT.clear();
    }
  });

  // ── Helpers ───────────────────────────────────────────────────────────────────
  function getBaseKey(url) {
    const u = new URL(url);
    u.searchParams.delete('page');
    return u.toString();
  }

  function effectivePrice(item) {
    return (item?.totalPrice?.value ?? 0) + (item?.rentPrice?.value ?? 0);
  }

  function isResultsUrl(url) {
    try {
      const p = new URL(url).pathname;
      return p.includes('/_next/data/') && p.includes('/pl/wyniki/');
    } catch {
      return false;
    }
  }

  function getSearchAds(data) {
    return data?.pageProps?.data?.searchAds ?? null;
  }

  // ── Concurrency-limited extra-page fetcher ────────────────────────────────────
  async function fetchExtraPages(baseKey, pageNums) {
    const extra = [];
    for (let i = 0; i < pageNums.length; i += CONCURRENCY) {
      const batch   = pageNums.slice(i, i + CONCURRENCY);
      const results = await Promise.all(
        batch.map(async (p) => {
          const u = new URL(baseKey);
          u.searchParams.set('page', String(p));
          try {
            const r = await window._origFetch(u.toString());
            if (!r.ok) return null;
            return r.json();
          } catch {
            return null;
          }
        })
      );
      for (const data of results) {
        const ads = getSearchAds(data);
        if (ads?.items?.length) extra.push(...ads.items);
      }
    }
    return extra;
  }

  // ── Full pipeline: fetch all pages → annotate → filter → sort → cache ─────────
  async function buildCacheEntry(baseKey, firstData) {
    const ads = getSearchAds(firstData);
    if (!ads) return null;

    const pag        = ads.pagination ?? {};
    const limit      = pag.limit      ?? 36;
    const totalPages = Math.min(pag.totalPages ?? 1, MAX_PAGES);

    let items = [...(ads.items ?? [])];

    if (totalPages > 1) {
      const pageNums = Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
      const extra    = await fetchExtraPages(baseKey, pageNums);
      items          = items.concat(extra);
    }

    // Annotate with effective price
    items = items.map(it => ({ ...it, _effectivePrice: effectivePrice(it) }));

    // Filter by max price
    const mp = settings.maxPrice;
    if (mp != null && mp > 0) {
      items = items.filter(it => it._effectivePrice <= mp);
    }

    // Sort
    const dir = settings.direction;
    items.sort((a, b) =>
      dir === 'asc'
        ? a._effectivePrice - b._effectivePrice
        : b._effectivePrice - a._effectivePrice
    );

    // Build id → effectivePrice map and post to content.js for badge injection
    // Use String(id) so keys always match the alphanumeric ID extracted from listing URLs
    const priceMap = Object.fromEntries(
      items.filter(it => it.id != null).map(it => [String(it.id), it._effectivePrice])
    );
    window.postMessage({
      source: 'otodom-sort-data',
      priceMap,
      stats: {
        sorted:    items.length,
        total:     pag.totalResults ?? items.length,
        direction: dir,
        maxPrice:  mp,
      },
    }, '*');

    return { items, template: firstData, limit };
  }

  // ── Slice a cached entry into a Next.js-shaped response for the requested page ─
  function buildResponse(entry, page) {
    const { items, template, limit } = entry;
    const start      = (page - 1) * limit;
    const pageItems  = items.slice(start, start + limit);
    const totalRes   = items.length;
    const totalPages = Math.max(Math.ceil(totalRes / limit), 1);

    // Clone page-1 template; overwrite searchAds with our sorted slice
    const data = JSON.parse(JSON.stringify(template));
    const ads  = getSearchAds(data);
    ads.items      = pageItems;
    ads.pagination = {
      ...(ads.pagination ?? {}),
      page,
      limit,
      totalResults: totalRes,
      totalPages,
    };

    return new Response(JSON.stringify(data), {
      status:  200,
      headers: { 'content-type': 'application/json' },
    });
  }

  // ── Fetch override ────────────────────────────────────────────────────────────
  const _origFetch = window.fetch.bind(window);
  window._origFetch = _origFetch;  // exposed so fetchExtraPages can call it directly

  window.fetch = async function (...args) {
    const input = args[0];
    const url   = typeof input === 'string' ? input
                : input instanceof Request  ? input.url
                : null;

    if (!settings.enabled || !url || !isResultsUrl(url)) {
      return _origFetch(...args);
    }

    const baseKey       = getBaseKey(url);
    const requestedPage = parseInt(new URL(url).searchParams.get('page') ?? '1', 10);

    // Fast path: serve from cache
    if (CACHE.has(baseKey)) {
      return buildResponse(CACHE.get(baseKey), requestedPage);
    }

    // Coalesce: only one pipeline runs per baseKey at a time
    if (!INFLIGHT.has(baseKey)) {
      const promise = (async () => {
        try {
          // Fetch page 1 to obtain the data structure + first batch of items
          const p1url = new URL(baseKey);
          p1url.searchParams.set('page', '1');
          const r = await _origFetch(p1url.toString());
          if (!r.ok) return null;
          const data  = await r.json();
          const entry = await buildCacheEntry(baseKey, data);
          if (entry) CACHE.set(baseKey, entry);
          return entry;
        } catch {
          return null;
        } finally {
          INFLIGHT.delete(baseKey);
        }
      })();
      INFLIGHT.set(baseKey, promise);
    }

    const entry = await INFLIGHT.get(baseKey);
    if (entry) return buildResponse(entry, requestedPage);

    // Pipeline failed → let the original request through
    return _origFetch(...args);
  };

  // ── Initial SSR page ──────────────────────────────────────────────────────────
  // On the very first hard load, items are inlined in __NEXT_DATA__ (no fetch occurs).
  // We process that data so badges appear immediately, and pre-populate the cache so
  // the first client-side page navigation is instant.
  function handleSSR() {
    if (!settings.enabled) return;
    try {
      const el = document.getElementById('__NEXT_DATA__');
      if (!el) return;

      const nd      = JSON.parse(el.textContent);
      const buildId = nd?.buildId;
      if (!buildId || !nd?.props?.pageProps?.data?.searchAds) return;

      // Reconstruct the /_next/data URL Next.js would use for this page
      const { origin, pathname, search } = window.location;
      const dataPath = `/_next/data/${buildId}${pathname}.json`;
      const baseKey  = getBaseKey(`${origin}${dataPath}${search || ''}`);

      const firstData = { pageProps: nd.props.pageProps };

      buildCacheEntry(baseKey, firstData)
        .then(entry => { if (entry) CACHE.set(baseKey, entry); })
        .catch(() => { /* best-effort */ });
    } catch { /* ignore malformed data */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleSSR, { once: true });
  } else {
    handleSSR();
  }
})();
