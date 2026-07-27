# Otodom Effective Price Map

Chrome MV3 extension that replaces the price on otodom.pl map pins with the **true monthly cost** (rent + fees).

## What it does

- Intercepts the map's `SearchMapPins` API response
- Replaces each pin's displayed price with `totalPrice + rentPrice`
- Pins **without fee info** are highlighted in **orange**
- Toolbar popup to toggle the feature on/off

## Install

1. Open `chrome://extensions` → enable **Developer mode**
2. Click **Load unpacked** → select the folder with this repository
3. Open otodom.pl and switch to map view

## Files

| File | Purpose |
|---|---|
| `manifest.json` | MV3 manifest |
| `inject.js` | Page-world fetch override - intercepts `SearchMapPins`, builds price map |
| `content.js` | Isolated-world - receives price map, updates pin DOM elements |
| `content.css` | Orange style for `pin--ep-no-rent` class |
| `popup.html/js/css` | Enable/disable toggle |

## Notes

- Pins are updated in real time as you pan/zoom the map
- Toggling on/off reloads the page so original prices are fully restored
- See `research/FullPriceMap.md` for API details and `plans/effective-price-map.md` for implementation notes
