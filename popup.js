(function () {
  'use strict';

  const DEFAULTS = { enabled: true, direction: 'asc', maxPrice: null, showBadges: true };
  let settings   = { ...DEFAULTS };

  const $enabled    = document.getElementById('enabled');
  const $maxPrice   = document.getElementById('maxPrice');
  const $showBadges = document.getElementById('showBadges');
  const $status     = document.getElementById('status');

  // ── Load initial state from storage ──────────────────────────────────────────
  chrome.storage.local.get(['settings', 'lastStats'], (r) => {
    settings = { ...DEFAULTS, ...(r.settings ?? {}) };
    applyToUI();
    if (r.lastStats) updateStatus(r.lastStats);
  });

  // ── Reflect settings → UI controls ────────────────────────────────────────────
  function applyToUI() {
    $enabled.checked    = settings.enabled;
    $maxPrice.value     = settings.maxPrice != null ? String(settings.maxPrice) : '';
    $showBadges.checked = settings.showBadges;
    const radio = document.querySelector(`input[name="direction"][value="${settings.direction}"]`);
    if (radio) radio.checked = true;
  }

  // ── Collect UI controls → settings → storage ─────────────────────────────────
  function save() {
    const raw = parseFloat($maxPrice.value);
    settings = {
      enabled:    $enabled.checked,
      direction:  document.querySelector('input[name="direction"]:checked')?.value ?? 'asc',
      maxPrice:   !isNaN(raw) && $maxPrice.value.trim() !== '' ? raw : null,
      showBadges: $showBadges.checked,
    };
    chrome.storage.local.set({ settings });
  }

  $enabled.addEventListener('change',    save);
  $showBadges.addEventListener('change', save);
  $maxPrice.addEventListener('input',    save);
  document.querySelectorAll('input[name="direction"]').forEach(r => r.addEventListener('change', save));

  // ── Live status from content.js ───────────────────────────────────────────────
  function updateStatus(stats) {
    if (!stats) return;
    let text = `Sorted ${stats.sorted.toLocaleString('pl-PL')} of ${stats.total.toLocaleString('pl-PL')} listings`;
    if (stats.maxPrice) text += ` · max\u00a0${stats.maxPrice.toLocaleString('pl-PL')}\u00a0z\u0142`;
    $status.textContent = text;
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.lastStats) return;
    updateStatus(changes.lastStats.newValue);
  });
})();
