(function () {
  'use strict';

  // ── Inject inject.js into the page (main) world ───────────────────────────────
  const script  = document.createElement('script');
  script.src    = chrome.runtime.getURL('inject.js');
  script.onload = () => script.remove();
  (document.head || document.documentElement).appendChild(script);

  // ── Defaults & state ──────────────────────────────────────────────────────────
  const DEFAULTS = { enabled: true, direction: 'asc', maxPrice: null, showBadges: true };
  let currentSettings = { ...DEFAULTS };
  let priceMap = {};

  // ── Settings bridge: storage → inject.js via postMessage ─────────────────────
  function pushSettings(s) {
    window.postMessage({ source: 'otodom-sort-settings', settings: s }, '*');
  }

  chrome.storage.local.get(['settings'], (r) => {
    currentSettings = { ...DEFAULTS, ...(r.settings ?? {}) };
    pushSettings(currentSettings);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.settings) return;
    currentSettings = { ...DEFAULTS, ...(changes.settings.newValue ?? {}) };
    pushSettings(currentSettings);
  });

  // ── Receive price map + stats from inject.js ──────────────────────────────────
  window.addEventListener('message', (e) => {
    if (e.source !== window || e.data?.source !== 'otodom-sort-data') return;
    priceMap = e.data.priceMap ?? {};
    chrome.storage.local.set({ lastStats: e.data.stats });
    if (currentSettings.showBadges) injectBadges();
  });

  // ── Badge injection ───────────────────────────────────────────────────────────
  // Otodom listing cards: [data-cy="listing-item"]
  // Listing URL pattern:  /pl/oferta/<slug>-<ID>
  function extractId(href) {
    const path = href.split('?')[0];
    const m    = path.match(/-([A-Za-z0-9]+)$/);
    return m ? m[1] : null;
  }

  function formatPrice(n) {
    // e.g. "3 500 zł" with non-breaking space
    return Math.round(n).toLocaleString('pl-PL') + '\u00a0z\u0142';
  }

  function injectBadges() {
    document.querySelectorAll('[data-cy="listing-item-link"]').forEach(link => {
      const id   = extractId(link.href);
      if (id == null || priceMap[id] == null) return;

      const card = link.closest('article');
      if (!card) return;

      let badge = card.querySelector('.ep-badge');
      if (!badge) {
        badge = document.createElement('div');
        badge.className = 'ep-badge';
        card.style.position = 'relative';
        card.appendChild(badge);
      }
      badge.textContent = formatPrice(priceMap[id]);
    });
  }

  // ── MutationObserver: re-badge as cards are rendered ─────────────────────────
  function startObserver() {
    const obs = new MutationObserver(() => {
      if (currentSettings.showBadges && Object.keys(priceMap).length > 0) {
        injectBadges();
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  // document.body may not exist yet at document_start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }
})();
