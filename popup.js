(function () {
  'use strict';

  const $enabled = document.getElementById('enabled');

  chrome.storage.local.get(['enabled'], (r) => {
    $enabled.checked = r.enabled !== false; // default true
  });

  $enabled.addEventListener('change', () => {
    chrome.storage.local.set({ enabled: $enabled.checked });
  });
})();
