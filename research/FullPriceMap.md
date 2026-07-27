The HTML on the map site displays pins on the map in form of
```html
<gmp-advanced-marker slot="VyEnES-internal-visible-gmp-advanced-markers" style="touch-action: pan-x pan-y; position: absolute; left: 0px; z-index: 1; transform: translate(-50%, -100%) translate(88px, 10.6667px); will-change: transform; pointer-events: auto; cursor: pointer;" class="yNHHyP-marker-view" aria-label="Cena 2500&nbsp;zł. Kliknij, aby zobaczyć szczegóły ogłoszenia." title="Cena 2500&nbsp;zł. Kliknij, aby zobaczyć szczegóły ogłoszenia." role="button" position="51.10237,17.05152" tabindex="-1"><div><div class="pin pin--visited pin--single pin--precise" id="68088371">2500&nbsp;zł</div></div></gmp-advanced-marker>
```

The `id` of the pin can be matched with the `id` of an item returned in the query.
Example query URL
```
https://www.otodom.pl/api/query?operationName=SearchMapPins&variables=%7B%22clusteringInput%22%3A%7B%22clusteringAlgorithm%22%3A%22FIXED_GRID%22%7D%2C%22fetchAdsDetails%22%3Atrue%2C%22filterAttributes%22%3A%7B%22areaMin%22%3A25%2C%22estate%22%3A%22FLAT%22%2C%22extras%22%3A%5B%22BALCONY%22%5D%2C%22market%22%3A%22ALL%22%2C%22priceMax%22%3A2500%2C%22transaction%22%3A%22RENT%22%7D%2C%22filterLocations%22%3A%7B%22byGeometry%22%3A%5B%7B%22byGeoJson%22%3A%22%7B%5C%22type%5C%22%3A%5C%22Feature%5C%22%2C%5C%22properties%5C%22%3A%7B%7D%2C%5C%22geometry%5C%22%3A%7B%5C%22type%5C%22%3A%5C%22Polygon%5C%22%2C%5C%22coordinates%5C%22%3A%5B%5B%5B17.001550691853424%2C51.08496107470975%5D%2C%5B17.093947424168068%2C51.08496107470975%5D%2C%5B17.093947424168068%2C51.12034341013416%5D%2C%5B17.001550691853424%2C51.12034341013416%5D%2C%5B17.001550691853424%2C51.08496107470975%5D%5D%5D%7D%7D%22%7D%5D%7D%2C%22lang%22%3A%22PL%22%2C%22page%22%3A%7B%22current%22%3A1%2C%22limit%22%3A36%7D%2C%22sortingOption%22%3A%7B%22by%22%3A%22LATEST%22%2C%22direction%22%3A%22DESC%22%7D%7D&extensions=%7B%22persistedQuery%22%3A%7B%22sha256Hash%22%3A%223ed7916b369134a10dda3f8bdf0052a8d931f53498216e5bfad04d562a10785a%22%2C%22version%22%3A1%7D%7D
```

Returned data looks like that:
```json
{
    "data": {
        "searchMapPins": {
            "items": [
                {
                    "type": "SINGLE",
                    "items": [
                        {
                            "lat": 51.10484,
                            "lng": 17.0455,
                            "value": 65818028,
                            "radiusInMeters": null,
                            "shape": null,
                            "ad": {
                                "id": 65818028,
                                "isPromoted": false,
                                "hidePrice": false,
                                "slug": "wyjatkowy-apartament-w-sercu-wroclawia-promocja-garaz-ID4sah6",
                                "estate": "FLAT",
                                "title": "Wyjątkowy Apartament w Sercu Wrocławia! | PROMOCJA | Garaż",
                                "createdAtFirst": "2024-08-25T16:49:38Z",
                                "openDays": "",
                                "transaction": "RENT",
                                "totalPrice": {
                                    "value": 1900,
                                    "currency": "PLN",
                                    "__typename": "Money"
                                },
                                "images": [
                                    {
                                        "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6ImNneWE4eXM3YnZ3Ny1BUEwiLCJ3IjpbeyJmbiI6ImVudmZxcWUxYXk0azEtQVBMIiwicyI6IjE0IiwicCI6IjEwLC0xMCIsImEiOiIwIn1dfQ.8xza-1C5IoCWoVdJ458AYHk2OtvbW0VUZSP1rzvTlqM/image;s=655x491;q=80",
                                        "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6ImNneWE4eXM3YnZ3Ny1BUEwiLCJ3IjpbeyJmbiI6ImVudmZxcWUxYXk0azEtQVBMIiwicyI6IjE0IiwicCI6IjEwLC0xMCIsImEiOiIwIn1dfQ.8xza-1C5IoCWoVdJ458AYHk2OtvbW0VUZSP1rzvTlqM/image;s=1280x1024;q=80",
                                        "__typename": "AdImage"
                                    },
                                    {
                                        "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6ImFnaTM5cnl5ZnRwOTMtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.M316iAtsDV-mUHNe296Idp7Cs-Dd1uI0I57bF4i6hSE/image;s=655x491;q=80",
                                        "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6ImFnaTM5cnl5ZnRwOTMtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.M316iAtsDV-mUHNe296Idp7Cs-Dd1uI0I57bF4i6hSE/image;s=1280x1024;q=80",
                                        "__typename": "AdImage"
                                    },
                                    {
                                        "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6ImV2a28yb2llamlodDItQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.76w7DsZ5gznKGyJwvtKLmA63UaDCnOjTWTVloX3p0HQ/image;s=655x491;q=80",
                                        "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6ImV2a28yb2llamlodDItQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.76w7DsZ5gznKGyJwvtKLmA63UaDCnOjTWTVloX3p0HQ/image;s=1280x1024;q=80",
                                        "__typename": "AdImage"
                                    },
                                    {
                                        "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6Ijd6aW4xeXoxZWp4aTItQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.IZe9FI519VlM_l5ORvO0NX38SYgZ0zbJ7mLvuHJOQhw/image;s=655x491;q=80",
                                        "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6Ijd6aW4xeXoxZWp4aTItQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.IZe9FI519VlM_l5ORvO0NX38SYgZ0zbJ7mLvuHJOQhw/image;s=1280x1024;q=80",
                                        "__typename": "AdImage"
                                    },
                                    {
                                        "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6IjM4ZWk0MTNyMmMxZTEtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.zKWVfEgVoQoZNlPOQNPoM69EMC-NsktJVxvk_YtcmNc/image;s=655x491;q=80",
                                        "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6IjM4ZWk0MTNyMmMxZTEtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.zKWVfEgVoQoZNlPOQNPoM69EMC-NsktJVxvk_YtcmNc/image;s=1280x1024;q=80",
                                        "__typename": "AdImage"
                                    },
                                    {
                                        "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6Im93NGxvY25kcmM3Ni1BUEwiLCJ3IjpbeyJmbiI6ImVudmZxcWUxYXk0azEtQVBMIiwicyI6IjE0IiwicCI6IjEwLC0xMCIsImEiOiIwIn1dfQ.psgR2dN-gJ431h3_vLkhjlPCaEXS3SQ4NRzvHuNN-Pg/image;s=655x491;q=80",
                                        "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6Im93NGxvY25kcmM3Ni1BUEwiLCJ3IjpbeyJmbiI6ImVudmZxcWUxYXk0azEtQVBMIiwicyI6IjE0IiwicCI6IjEwLC0xMCIsImEiOiIwIn1dfQ.psgR2dN-gJ431h3_vLkhjlPCaEXS3SQ4NRzvHuNN-Pg/image;s=1280x1024;q=80",
                                        "__typename": "AdImage"
                                    }
                                ],
                                "pricePerSquareMeter": {
                                    "value": 63.33,
                                    "currency": "PLN",
                                    "__typename": "Money"
                                },
                                "priceFromPerSquareMeter": null,
                                "areaInSquareMeters": 30,
                                "roomsNumber": "ONE",
                                "floorNumber": "FIRST",
                                "isExclusiveOffer": false,
                                "developmentId": 0,
                                "investmentState": null,
                                "investmentUnitsNumber": null,
                                "specialOffer": null,
                                "agency": {
                                    "id": 9449071,
                                    "name": "Ignite",
                                    "slug": "ignite-ID9449071",
                                    "imageUrl": null,
                                    "type": "AGENCY",
                                    "brandingVisible": false,
                                    "highlightedAds": false,
                                    "__typename": "AgencyListingDetails"
                                },
                                "location": {
                                    "mapDetails": {
                                        "radius": 0,
                                        "zoom": 16,
                                        "__typename": "MapDetails"
                                    },
                                    "address": {
                                        "street": {
                                            "name": "ul. gen. Józefa Haukego-Bosaka",
                                            "number": "",
                                            "__typename": "Street"
                                        },
                                        "subdistrict": null,
                                        "district": {
                                            "name": "Centrum",
                                            "__typename": "District"
                                        },
                                        "city": {
                                            "name": "Wrocław",
                                            "__typename": "City"
                                        },
                                        "county": {
                                            "name": "Wrocław",
                                            "__typename": "County"
                                        },
                                        "municipality": null,
                                        "province": {
                                            "name": "dolnośląskie",
                                            "__typename": "Province"
                                        },
                                        "postalCode": null,
                                        "__typename": "Address"
                                    },
                                    "reverseGeocoding": {
                                        "locations": [
                                            {
                                                "fullName": "dolnośląskie",
                                                "__typename": "BasicLocationObject"
                                            },
                                            {
                                                "fullName": "Wrocław, dolnośląskie",
                                                "__typename": "BasicLocationObject"
                                            },
                                            {
                                                "fullName": "Krzyki, Wrocław, dolnośląskie",
                                                "__typename": "BasicLocationObject"
                                            },
                                            {
                                                "fullName": "Przedmieście Oławskie, Krzyki, Wrocław, dolnośląskie",
                                                "__typename": "BasicLocationObject"
                                            }
                                        ],
                                        "__typename": "ReverseGeocoding"
                                    },
                                    "__typename": "LocationDetails"
                                },
                                "rentPrice": {
                                    "value": 670,
                                    "currency": "PLN",
                                    "__typename": "Money"
                                },
                                "__typename": "AdvertListItem"
                            },
                            "__typename": "MapPin"
                        },
...
```
