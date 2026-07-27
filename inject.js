(function () {
  'use strict';

  const _origFetch = window.fetch.bind(window);
  window._origFetch = _origFetch;

  const TAG = '[otodom-ep inject]';
  console.log(TAG, 'script loaded, fetch override active');

  // ── Detect SearchMapPins requests ─────────────────────────────────────────────
  function isMapPinsUrl(url) {
    try {
      const u = new URL(url);
      return u.pathname === '/api/query' &&
             u.searchParams.get('operationName') === 'SearchMapPins';
    } catch {
      return false;
    }
  }

  // ── Detect Next.js list-data requests (/_next/data/.../pl/wyniki/...) ──────────
  // When navigating list → map, otodom reuses the already-fetched list response
  // instead of calling SearchMapPins, so we must tap this source too.
  function isListDataUrl(url) {
    try {
      const p = new URL(url).pathname;
      return p.includes('/_next/data/') && p.includes('/pl/wyniki/');
    } catch {
      return false;
    }
  }

  // ── Build id → { effective, hasRent } from SearchMapPins response ─────────────
  function buildPriceMapFromPins(data) {
    const map = {};
    for (const cluster of (data?.data?.searchMapPins?.items ?? [])) {
      for (const pin of (cluster.items ?? [])) {
        const ad = pin.ad;
        if (!ad?.id) continue;
        const total   = ad.totalPrice?.value ?? 0;
        const rent    = ad.rentPrice?.value  ?? null;
        const hasRent = rent != null;
        map[String(ad.id)] = { effective: total + (hasRent ? rent : 0), hasRent };
      }
    }
    return map;
  }

  // ── Build id → { effective, hasRent } from /_next/data list response ──────────
  function buildPriceMapFromList(data) {
    const map = {};
    for (const item of (data?.pageProps?.data?.searchAds?.items ?? [])) {
      if (!item?.id) continue;
      const total   = item.totalPrice?.value ?? 0;
      const rent    = item.rentPrice?.value  ?? null;
      const hasRent = rent != null;
      map[String(item.id)] = { effective: total + (hasRent ? rent : 0), hasRent };
    }
    return map;
  }

  // ── Fetch override ────────────────────────────────────────────────────────────
  window.fetch = async function (...args) {
    const input  = args[0];
    const rawUrl = typeof input === 'string' ? input
                 : input instanceof Request  ? input.url
                 : null;

    // Normalise to absolute URL so new URL() never throws on relative paths
    let url = null;
    if (rawUrl) {
      try { url = new URL(rawUrl, window.location.origin).toString(); }
      catch { url = null; }
    }

    const resp = await _origFetch(...args);

    // Broad debug: log every /api/ request
    if (url && url.includes('/api/')) {
      const u = new URL(url);
      console.log(TAG, 'API call observed:',
        u.pathname, u.searchParams.get('operationName') ?? '(no operationName param)');
    }

    if (!url || (!isMapPinsUrl(url) && !isListDataUrl(url))) return resp;

    console.log(TAG, 'intercepted:', new URL(url).pathname);

    // Clone so the page still gets the original response body
    try {
      const data     = await resp.clone().json();
      const priceMap = isMapPinsUrl(url)
        ? buildPriceMapFromPins(data)
        : buildPriceMapFromList(data);
      const ids      = Object.keys(priceMap);
      console.log(TAG, `built priceMap: ${ids.length} entries`);
      if (ids.length > 0) {
        window.postMessage({ source: 'otodom-map-prices', priceMap }, '*');
      }
    } catch (err) {
      console.error(TAG, 'failed to parse response:', err);
    }

    return resp;
  };
})();
