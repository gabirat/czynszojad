(function () {
  'use strict';

  // ── Inject page-world script ──────────────────────────────────────────────────
  const TAG = '[otodom-ep content]';
  console.log(TAG, 'content script loaded');

  const script  = document.createElement('script');
  script.src    = chrome.runtime.getURL('inject.js');
  script.onload = () => { console.log(TAG, 'inject.js loaded into page world'); script.remove(); };
  script.onerror = (e) => console.error(TAG, 'inject.js failed to load:', e);
  (document.head || document.documentElement).appendChild(script);

  let priceMap = {};
  let pinUpdatePending = false;
  let enabled = true;

  // ── Read enabled state from storage ────────────────────────────────────────
  chrome.storage.local.get(['enabled'], (r) => {
    enabled = r.enabled !== false; // default true
  });

  // Reload whenever the toggle changes so the map re-fetches fresh data
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || changes.enabled == null) return;
    window.location.reload();
  });

  // ── Receive price data from inject.js ─────────────────────────────────────────
  window.addEventListener('message', (e) => {
    if (e.source !== window || e.data?.source !== 'otodom-map-prices') return;
    if (!enabled) return; // toggled off — ignore incoming data
    const incoming = e.data.priceMap ?? {};
    console.log(TAG, `received priceMap: ${Object.keys(incoming).length} entries`);
    Object.assign(priceMap, incoming);
    updatePins();
  });

  // ── Pin updater ───────────────────────────────────────────────────────────────
  function formatPrice(n) {
    return Math.round(n).toLocaleString('pl-PL') + '\u00a0z\u0142';
  }

  function updatePins() {
    if (pinUpdatePending) return;
    pinUpdatePending = true;
    // Defer so any current mutation batch finishes before we touch the DOM
    requestAnimationFrame(() => {
      document.querySelectorAll('.pin[id]').forEach(pin => {
        const entry = priceMap[pin.id];
        if (!entry) return;
        pin.textContent = formatPrice(entry.effective);
        pin.classList.toggle('pin--ep-no-rent', !entry.hasRent);
      });
      pinUpdatePending = false;
    });
  }

  // ── MutationObserver: catch new pins as map pans / zooms ─────────────────────
  function startObserver() {
    const obs = new MutationObserver(() => {
      if (Object.keys(priceMap).length > 0) updatePins();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }
})();
