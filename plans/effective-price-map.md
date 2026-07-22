# Otodom Effective Price Map — Implementation Plan

## Goal

Chrome MV3 extension that replaces the price shown on every map pin on
otodom.pl with **totalPrice + rentPrice** (the true monthly cost).
Pins where `rentPrice` is absent are coloured orange as a warning.

## Background research

See [`research/FullPriceMap.md`](../research/FullPriceMap.md) for:
- the exact GraphQL endpoint and query URL
- the API response shape (`data.searchMapPins.items[].items[].ad`)
- the pin DOM structure (`<div class="pin …" id="<adId>">`)
- confirmation that the `id` attribute on the DOM pin equals `ad.id` in the API

## File structure

```
otodom-prices/
├── manifest.json
├── inject.js        ← page-world: fetch override + price map builder
├── content.js       ← isolated-world: inject script, receive data, update pins
├── content.css      ← orange pin style
├── popup.html/js/css  (unused for this feature, can be removed)
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── plans/
    └── effective-price-map.md  ← this file
```

## How it works

### 1. `manifest.json`

- `manifest_version: 3`
- `permissions: ["storage"]`
- `host_permissions: ["https://www.otodom.pl/*"]`
- `content_scripts` — runs `content.js` + `content.css` at `document_start` on:
  - `https://www.otodom.pl/pl/wyniki/*`
  - `https://www.otodom.pl/pl/mapa-wynikow/*`
- `web_accessible_resources` — exposes `inject.js` to `https://www.otodom.pl/*`

### 2. `inject.js` — page (main) world

Injected by `content.js` via a `<script src="…">` tag so it runs in the
**page context** and can override `window.fetch`.

**Pipeline:**

1. Save the real fetch: `const _origFetch = window.fetch.bind(window)`.
2. Replace `window.fetch` with a wrapper that:
   a. Normalises the request URL to absolute (the site uses relative URLs like
      `/api/query?…`; `new URL(relativeUrl)` throws without a base).
   b. Awaits `_origFetch` and **always returns the original response** — the
      page must not be disrupted.
   c. If the URL matches `/api/query?operationName=SearchMapPins`, clones the
      response (bodies are single-use), parses the JSON, and calls
      `buildPriceMap`.
3. `buildPriceMap` walks `data.data.searchMapPins.items[].items[]`:
   - `effective = totalPrice.value + (rentPrice?.value ?? 0)`
   - `hasRent   = rentPrice?.value != null`
   - Keys are `String(ad.id)` (the numeric id coerced to string to match the
     DOM attribute).
4. Posts `{ source: 'otodom-map-prices', priceMap }` via `window.postMessage`
   to the isolated-world `content.js`.

**Critical gotcha — relative URLs:**  
Always resolve with `new URL(rawUrl, window.location.origin)` before passing
to `isMapPinsUrl` or any other `new URL()` call, or the constructor throws and
the async wrapper rejects, breaking every fetch on the page.

### 3. `content.js` — isolated world

1. Injects `inject.js` into the page world at `document_start`:
   ```js
   const script = document.createElement('script');
   script.src   = chrome.runtime.getURL('inject.js');
   (document.head || document.documentElement).appendChild(script);
   ```
2. Listens for `window.postMessage` with `source === 'otodom-map-prices'`.
   Merges the incoming batch into `priceMap` (the map loads data in chunks
   as the viewport moves) and calls `updatePins`.
3. `updatePins` selects `.pin[id]` elements, looks each id up in `priceMap`,
   updates `textContent` and toggles the `pin--ep-no-rent` class.
4. A `MutationObserver` on `document.body` re-runs `updatePins` whenever the
   map renders new pins (pan / zoom).

**Critical gotcha — infinite mutation loop:**  
Changing `textContent` and `classList` inside `updatePins` triggers the
`MutationObserver`, which calls `updatePins` again → browser freezes.

Fix: a `pinUpdatePending` boolean guard + `requestAnimationFrame`:
```js
function updatePins() {
  if (pinUpdatePending) return;
  pinUpdatePending = true;
  requestAnimationFrame(() => {
    // … DOM updates …
    pinUpdatePending = false;
  });
}
```
The `requestAnimationFrame` also ensures the DOM write happens outside the
current mutation microtask batch.

### 4. `content.css`

Overrides otodom's pin styles (which use their own class variants) to apply
an orange background for the `pin--ep-no-rent` marker:

```css
.pin.pin--ep-no-rent,
.pin.pin--ep-no-rent.pin--visited,
.pin.pin--ep-no-rent.pin--active {
  background-color: #e56b00 !important;
  border-color:     #bf5800 !important;
  color:            #fff    !important;
}
```

## Loading the extension

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** → select the `otodom-prices` folder
4. Navigate to an otodom rental search and switch to map view

## Debug checklist (console, filter `otodom-ep`)

| Log line | Meaning |
|---|---|
| `[otodom-ep content] content script loaded` | Content script matched the URL |
| `[otodom-ep content] inject.js loaded into page world` | Script tag injection succeeded |
| `[otodom-ep inject] script loaded, fetch override active` | Fetch is now overridden |
| `[otodom-ep inject] API call observed: /api/query  SearchMapPins` | Request detected |
| `[otodom-ep inject] built priceMap: N pins` | Data parsed successfully |
| `[otodom-ep content] received priceMap: N entries` | postMessage crossed isolation boundary |

If pins show the correct price but keep flickering → mutation loop (add the
`pinUpdatePending` guard if not present).

If no `API call observed` lines appear → the fetch call uses a URL format not
covered by `isMapPinsUrl`; check the Network tab and compare the exact path.
