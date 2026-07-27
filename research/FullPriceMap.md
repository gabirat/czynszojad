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

Example URL when the users goes from the list to the map. The application reuses the results
```
https://www.otodom.pl/_next/data/tXfcetuDzyU17iOs9An2h/pl/wyniki/wynajem/mieszkanie/dolnoslaskie/wroclaw/wroclaw/wroclaw.json?limit=36&areaMin=20&priceMax=2700&by=LATEST&direction=DESC&mapBounds=17.068322736882962%2C51.126088814386115%2C17.027102548288056%2C51.110006392610494&searchingCriteria=wynajem&searchingCriteria=mieszkanie&searchingCriteria=dolnoslaskie&searchingCriteria=wroclaw&searchingCriteria=wroclaw&searchingCriteria=wroclaw
```

Returned data looks like that:
```json
"pageProps": {
        "lang": "pl",
        "pageTitle": "Mieszkania na wynajem: Wrocław | Otodom.pl",
        "pageHeading": "Mieszkania na wynajem: Wrocław, dolnośląskie",
        "locationName": "Wrocław, dolnośląskie",
        "pageDescription": "Sprawdź 870 ofert mieszkań na wynajem w miejscowości Wrocław w średniej cenie 2363,24 zł. Aktualne ogłoszenia z cenami i zdjęciami w jednym miejscu.",
        "tracking": {
            "listing": {
                "cat_l1_id": 102,
                "cat_l1_name": "flat",
                "business": "rent",
                "page_nb": 1,
                "page_count": 25,
                "result_count": 874,
                "results_per_page": 36,
                "listing_format": "list",
                "ad_impressions": [
                    68256084,
                    68256012,
                    68255862,
                    68255423,
                    68255327,
                    68255308,
                    68255218,
                    68255103,
                    68255099,
                    68254951,
                    68254861,
                    68254637,
                    68254563,
                    68254462,
                    68254393,
                    68254383,
                    68254382,
                    68254082,
                    68253111,
                    68253049,
                    68253041,
                    68253036,
                    68253032,
                    68252465,
                    68252315,
                    68252207,
                    68252178,
                    68252177,
                    68252064,
                    68251620,
                    68250860,
                    68250782,
                    68250752,
                    68250117,
                    68249799,
                    68249798
                ],
                "selected_locations_id": [
                    "city:dolnoslaskie/wroclaw/wroclaw/wroclaw"
                ],
                "market": "primary or secondary",
                "order_by": "latest_desc",
                "re_seller_type": "all",
                "search_id": "a8051e230d6145c5b1b345b1cdcee0ba"
            },
            "search": {
                "ad_id_selected": null,
                "ad_inserted_since": null,
                "building_material": null,
                "building_type": null,
                "bungalow": null,
                "commodity": null,
                "condition": null,
                "distance_filt": null,
                "divisioning_type": null,
                "exclusive": null,
                "floor": null,
                "free_from": null,
                "from_construction_year": null,
                "from_height": null,
                "from_land_area": null,
                "from_nb_floors": null,
                "from_price_m2": null,
                "from_price": null,
                "from_surface": 20,
                "heating": null,
                "infrastructure": null,
                "keyword": null,
                "main": null,
                "media": null,
                "nb_people": null,
                "nb_rooms": null,
                "non_smoker": null,
                "only_open_day": null,
                "only_private": null,
                "only_recreation": null,
                "plot_type": null,
                "re_seller_type": "all",
                "remote_services": null,
                "rent_to_students": null,
                "pet_friendly": null,
                "roof_type": null,
                "security": null,
                "selected_locations_id": [],
                "structure": null,
                "surroundings": null,
                "to_construction_year": null,
                "to_height": null,
                "to_land_area": null,
                "to_nb_floors": null,
                "to_price_m2": null,
                "to_price": 2700,
                "to_surface": null,
                "use_types": null,
                "vicinity_types": null,
                "wc_count": null,
                "with_3d_view": null,
                "with_ac": null,
                "with_balcony": null,
                "with_cellar": null,
                "with_garage": null,
                "with_garden": null,
                "with_lift": null,
                "with_maisonette": null,
                "with_movie": null,
                "with_parking": null,
                "with_photo": null,
                "with_separate_kitchen": null,
                "with_storage_room": null,
                "with_terrace": null,
                "cat_l1_name": "flat",
                "cat_l1_id": 102,
                "business": "rent",
                "market": "primary or secondary"
            }
        },
        "targeting": {
            "env": "production",
            "Country": "Polska",
            "ProperType": "mieszkanie",
            "OfferType": "wynajem",
            "AreaFrom": "20",
            "City": [
                "Wroclaw"
            ],
            "Market": "ALL",
            "PriceTo": "2700",
            "Region": [
                "dolnoslaskie"
            ],
            "RegularUser": "n",
            "Subregion": [
                "Wroclaw"
            ]
        },
        "breadcrumbItems": [
            {
                "id": "r1",
                "label": "Otodom",
                "url": "/[lang]"
            },
            {
                "id": "r2",
                "label": "Mieszkania na wynajem",
                "url": "/pl/wyniki/wynajem/mieszkanie/cala-polska"
            },
            {
                "id": "location-1",
                "label": "dolnośląskie",
                "url": "/pl/wyniki/wynajem/mieszkanie/dolnoslaskie"
            },
            {
                "id": "location-2",
                "label": "Wrocław",
                "url": "/pl/wyniki/wynajem/mieszkanie/dolnoslaskie/wroclaw/wroclaw/wroclaw"
            }
        ],
        "data": {
            "searchAds": {
                "__typename": "FoundAds",
                "geometries": [
                    "{\"geometry\":{\"coordinates\":[[[16.809130694617576,51.13540806380507],[16.80546450971739,51.13974363982629],[16.8110697150453,51.15121797127119],[16.814936570820738,51.152043243588345],[16.81727885529889,51.15507808335499],[16.824905083267574,51.153732278419334],[16.827459824346725,51.15657087961839],[16.820164026402512,51.16670082403433],[16.81894857093065,51.17111437351578],[16.819526496741016,51.17312099929604],[16.822731689760808,51.17473623278011],[16.821658665862728,51.178373140975985],[16.827000799239613,51.18560243110955],[16.834000799572095,51.18660243115705],[16.83881110019532,51.184102431038305],[16.843075166502718,51.184995784055715],[16.85398364201524,51.179602430824566],[16.863594756208393,51.182099669940385],[16.871787156487006,51.18161776404165],[16.873752868148255,51.18227300126206],[16.877180065092247,51.18785797552584],[16.881614497706842,51.19009837999045],[16.8861449142455,51.18976553843934],[16.885801234848522,51.19310180054704],[16.879905270439142,51.20110496064919],[16.88079495643993,51.205438298401056],[16.88606328483472,51.208001642205204],[16.89280368114575,51.20614683633005],[16.897870531757956,51.21047306434502],[16.90448147523641,51.212102272544236],[16.906666948322428,51.210826737772],[16.907990138427188,51.206349984923285],[16.916033315631513,51.203511216498235],[16.922633605418934,51.19860243172702],[16.937602899698245,51.20160243186951],[16.94403510453085,51.204987374542455],[16.948751405144478,51.20510243203575],[16.95379322952812,51.2105806512452],[16.95886726841949,51.211559899813814],[16.967367268823217,51.20955989971882],[16.969428427757286,51.20707747562623],[16.980371399350414,51.20755892209799],[16.990871399849137,51.205058921979244],[16.996741529769125,51.20095885359978],[17.001921795377186,51.1995460538885],[17.00309036874756,51.19565934048914],[17.001776571887667,51.19398940882957],[17.002867698988826,51.192092848887626],[17.00117198905294,51.187304954397476],[17.001802631182713,51.18415174374859],[17.011627860682513,51.18451564113747],[17.014227082291615,51.1895863504894],[17.02230235295002,51.188090075831035],[17.02821321939108,51.18204620400501],[17.02748524975946,51.17760243072957],[17.04350080952281,51.17560243063458],[17.065415565973083,51.16716672620914],[17.072802355348642,51.168090074881086],[17.075746513930337,51.16697090084067],[17.077951803624178,51.1759025384012],[17.08485540523595,51.17906264337008],[17.09568034106318,51.176602430682074],[17.098867275069132,51.1785598982464],[17.109681889994842,51.17544624962407],[17.11286364253105,51.177094588570746],[17.123922554934644,51.17334534591012],[17.12773590251977,51.175767341722384],[17.12948292040196,51.18100839536894],[17.132498968666788,51.182520063623194],[17.142998632603533,51.1826024288789],[17.150558690664095,51.17925778427841],[17.152500814700034,51.180602430872064],[17.158106858151157,51.18039786259334],[17.160600815008767,51.177002430777065],[17.15804803825011,51.17493882472558],[17.155747424013324,51.163733297045745],[17.15682074624854,51.16116323518709],[17.154207579457573,51.158717312437304],[17.1550236504107,51.15104224377071],[17.15251929083409,51.14349821716442],[17.14329861543117,51.130566647453875],[17.13983746168876,51.1286229589811],[17.145576741464982,51.125161383213104],[17.15035595741137,51.125595857390046],[17.1572909749143,51.120981392140536],[17.16183139798312,51.12023642994874],[17.16757305896747,51.11443564929629],[17.17363999866633,51.1131259116107],[17.177931899345573,51.10671796915755],[17.172095585888535,51.10024471262795],[17.17307086731654,51.09519858516934],[17.166505947422287,51.09435957701999],[17.16328952859792,51.09103701584636],[17.162921803024275,51.086958804459556],[17.157741537416214,51.085546004748274],[17.151595039710955,51.08001686353564],[17.14909503959221,51.07901686348814],[17.146026741245226,51.080734894977816],[17.130006778033216,51.07748453284544],[17.12606504205414,51.079824427935655],[17.121483059851474,51.08022244857087],[17.11763368580539,51.07790795293287],[17.112960120880324,51.07751848918911],[17.11100032475748,51.07275303578972],[17.10195639754789,51.06310987199888],[17.102850298170964,51.05984251911639],[17.099681773239546,51.05871247342156],[17.107488874724055,51.054173861000926],[17.10899637880082,51.05180819629655],[17.10863218341255,51.04887105389499],[17.104143252252324,51.04340877816816],[17.085317412944924,51.04441297025751],[17.077174164353796,51.048724808111544],[17.07502646528929,51.051991687891935],[17.072569727465883,51.052786883158326],[17.07051195647074,51.056902425148614],[17.06819151377526,51.056902425148614],[17.0680942397456,51.04985756755123],[17.062583193727363,51.047450592784514],[17.062928607635445,51.045366134256255],[17.060813864357907,51.04291338351674],[17.052884854974337,51.04384620815009],[17.049891610166885,51.04252293950235],[17.03243694392536,51.047695346949126],[17.0302292686802,51.041200805867724],[17.026994844337228,51.04048453108803],[17.00932411746618,51.04441221057942],[17.007741163580405,51.05340242498237],[17.000122081481372,51.04744791446703],[16.991315121718827,51.04962977520536],[16.990169751864265,51.053463985773675],[16.986774532669227,51.05141850569752],[16.98125751508316,51.05092103014739],[16.972321993296855,51.0530608704527],[16.96752248124594,51.047280217421836],[16.96329030700529,51.04762744824762],[16.952901071635534,51.0585273906483],[16.95521899769654,51.06601651883337],[16.9383705336816,51.075031793955546],[16.936550286203833,51.07981767044019],[16.922530266441232,51.07747317970836],[16.9160302661325,51.07947317980336],[16.915278809619686,51.08151851999807],[16.91771757610246,51.083212388000334],[16.92090080377562,51.09536292675058],[16.90203981558985,51.09490290264849],[16.890230486894914,51.09685673864426],[16.889450542931005,51.092475226082676],[16.884390384455745,51.09141037502568],[16.864426434517622,51.0960090740311],[16.857528733484948,51.09878863410665],[16.852144538410275,51.10615357379126],[16.852480459703422,51.107819719681395],[16.838244091256893,51.10792103285475],[16.829349159819937,51.110264955299854],[16.828393209812226,51.11365680567188],[16.834156865799525,51.1164411898349],[16.83456112352357,51.11801940493687],[16.830715460866042,51.12269399305296],[16.815824678840336,51.12483780668052],[16.816422568534005,51.132239390283736],[16.819728485428627,51.13632926648127],[16.809130694617576,51.13540806380507]],[[16.89286044615572,51.186402431299534],[16.893760446654433,51.1861024311333],[16.899240878263917,51.186402431299534],[16.89286044615572,51.186402431299534]]],\"type\":\"Polygon\"},\"properties\":null,\"type\":\"Feature\"}"
                ],
                "locationsObjects": [
                    {
                        "id": "dolnoslaskie/wroclaw/wroclaw/wroclaw",
                        "detailedLevel": "city",
                        "name": "Wrocław",
                        "fullName": "Wrocław, dolnośląskie",
                        "parentIds": [
                            "dolnoslaskie",
                            "dolnoslaskie/wroclaw",
                            "dolnoslaskie/wroclaw/wroclaw"
                        ],
                        "parents": [
                            {
                                "id": "dolnoslaskie",
                                "detailedLevel": "voivodeship",
                                "name": "dolnośląskie",
                                "fullName": "dolnośląskie",
                                "parentIds": [],
                                "__typename": "LocationObject"
                            },
                            {
                                "id": "dolnoslaskie/wroclaw",
                                "detailedLevel": "county",
                                "name": "Wrocław",
                                "fullName": "Wrocław, dolnośląskie",
                                "parentIds": [
                                    "dolnoslaskie"
                                ],
                                "__typename": "LocationObject"
                            },
                            {
                                "id": "dolnoslaskie/wroclaw/wroclaw",
                                "detailedLevel": "urban_commune",
                                "name": "Wrocław",
                                "fullName": "Wrocław, dolnośląskie",
                                "parentIds": [
                                    "dolnoslaskie",
                                    "dolnoslaskie/wroclaw"
                                ],
                                "__typename": "LocationObject"
                            }
                        ],
                        "children": [
                            {
                                "id": "dolnoslaskie/wroclaw/wroclaw/wroclaw/fabryczna",
                                "detailedLevel": "district",
                                "__typename": "LocationObject"
                            }
                        ],
                        "__typename": "LocationObject"
                    }
                ],
                "recommendationLink": null,
                "items": [
                    {
                        "id": 68256084,
                        "title": "Komuny Paryskiej, 2 pokoje dla Pary",
                        "slug": "komuny-paryskiej-2-pokoje-dla-pary-ID4CovA",
                        "estate": "FLAT",
                        "development": null,
                        "developmentId": 0,
                        "developmentTitle": "",
                        "developmentUrl": "",
                        "transaction": "RENT",
                        "location": {
                            "mapDetails": {
                                "radius": 0,
                                "__typename": "MapDetails"
                            },
                            "address": {
                                "street": {
                                    "name": "ul. Komuny Paryskiej",
                                    "number": "",
                                    "__typename": "Street"
                                },
                                "city": {
                                    "name": "Wrocław",
                                    "__typename": "City"
                                },
                                "province": {
                                    "name": "dolnośląskie",
                                    "__typename": "Province"
                                },
                                "__typename": "Address"
                            },
                            "reverseGeocoding": {
                                "locations": [
                                    {
                                        "id": "dolnoslaskie",
                                        "fullName": "dolnośląskie",
                                        "name": "dolnośląskie",
                                        "locationLevel": "voivodeship",
                                        "__typename": "BasicLocationObject"
                                    },
                                    {
                                        "id": "dolnoslaskie/wroclaw/wroclaw/wroclaw",
                                        "fullName": "Wrocław, dolnośląskie",
                                        "name": "Wrocław",
                                        "locationLevel": "city_or_village",
                                        "__typename": "BasicLocationObject"
                                    },
                                    {
                                        "id": "dolnoslaskie/wroclaw/wroclaw/wroclaw/krzyki",
                                        "fullName": "Krzyki, Wrocław, dolnośląskie",
                                        "name": "Krzyki",
                                        "locationLevel": "district",
                                        "__typename": "BasicLocationObject"
                                    },
                                    {
                                        "id": "dolnoslaskie/wroclaw/wroclaw/wroclaw/krzyki/przedmiescie-olawskie",
                                        "fullName": "Przedmieście Oławskie, Krzyki, Wrocław, dolnośląskie",
                                        "name": "Przedmieście Oławskie",
                                        "locationLevel": "residential",
                                        "__typename": "BasicLocationObject"
                                    }
                                ],
                                "__typename": "ReverseGeocoding"
                            },
                            "__typename": "LocationDetails"
                        },
                        "images": [
                            {
                                "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6IjUza3YwcnRzcnAxbzMtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.3a3GcIj-HfiLAN3dgkSo0IrN9f91oh25DUZ2mNPfaCc/image;s=655x491;q=80",
                                "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6IjUza3YwcnRzcnAxbzMtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.3a3GcIj-HfiLAN3dgkSo0IrN9f91oh25DUZ2mNPfaCc/image;s=1280x1024;q=80",
                                "__typename": "AdImage"
                            },
                            {
                                "medium": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6Im1nMDNlYWdyMG9paDEtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.16KSgdAjxa7n8VyLxnv0AnmxreCjxK_kI-PstzHt-0A/image;s=655x491;q=80",
                                "large": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6Im1nMDNlYWdyMG9paDEtQVBMIiwidyI6W3siZm4iOiJlbnZmcXFlMWF5NGsxLUFQTCIsInMiOiIxNCIsInAiOiIxMCwtMTAiLCJhIjoiMCJ9XX0.16KSgdAjxa7n8VyLxnv0AnmxreCjxK_kI-PstzHt-0A/image;s=1280x1024;q=80",
                                "__typename": "AdImage"
                            }
                        ],
                        "totalPossibleImages": 2,
                        "isExclusiveOffer": false,
                        "isPrivateOwner": false,
                        "isPromoted": false,
                        "extendedAdvertiserType": null,
                        "source": "urn:site:local",
                        "agency": {
                            "id": 2120104,
                            "name": "3LNieruchomości Krzysztof Matkowski",
                            "slug": "3lnieruchomosci-krzysztof-matkowski-ID2120104",
                            "imageUrl": "https://ireland.apollo.olxcdn.com/v1/files/eyJmbiI6InBiY3dsYm4zbXhwdTItQVBMIn0.JGiDSqmyl78uoLvlc5k3pCeP9w5uqc0C9WxmB5_nmnU/image;s=800x600;q=90",
                            "type": "AGENCY",
                            "brandingVisible": true,
                            "highlightedAds": false,
                            "enhancedBrandingFeatures": [
                                "ENHANCED_BRANDING_SELLER_TYPE",
                                "ENHANCED_BRANDING_LOGO_DISPLAY",
                                "ENHANCED_BRANDING_COMPANY_NAME"
                            ],
                            "__typename": "AgencyListingDetails"
                        },
                        "openDays": "",
                        "totalPrice": {
                            "value": 2600,
                            "currency": "PLN",
                            "__typename": "Money"
                        },
                        "rentPrice": {
                            "value": 800,
                            "currency": "PLN",
                            "__typename": "Money"
                        },
                        "priceFromPerSquareMeter": null,
                        "pricePerSquareMeter": {
                            "value": 53.06,
                            "currency": "PLN",
                            "__typename": "Money"
                        },
                        "areaInSquareMeters": 49,
                        "terrainAreaInSquareMeters": null,
                        "roomsNumber": "TWO",
                        "hidePrice": false,
                        "floorNumber": "THIRD",
                        "investmentState": null,
                        "investmentUnitsAreaInSquareMeters": null,
                        "peoplePerRoom": null,
                        "dateCreated": "2026-07-27 18:37:28",
                        "createdAtFirst": "2026-07-27T18:37:25Z",
                        "investmentUnitsNumber": null,
                        "investmentUnitsRoomsNumber": null,
                        "investmentEstimatedDelivery": null,
                        "pushedUpAt": null,
                        "specialOffer": null,
                        "shortDescription": "2 pokoje dla pary bez zwierząt przestronne mieszkanie wygodne łóżko kanapaitd",
                        "showPremiumTile": false,
                        "organisationAssignedMember": null,
                        "advertOwner": {
                            "name": "Krzysztof Matkowski",
                            "imageUrl": "",
                            "contacts": [],
                            "__typename": "LegacyAdvertOwner"
                        },
                        "tags": [
                            {
                                "value": "BALCONY",
                                "weight": 35,
                                "__typename": "AdvertListItemTag"
                            },
                            {
                                "value": "SECURE_BUILDING",
                                "weight": 10,
                                "__typename": "AdvertListItemTag"
                            }
                        ],
                        "__typename": "AdvertListItem",
                        "href": "[lang]/ad/komuny-paryskiej-2-pokoje-dla-pary-ID4CovA"
                    },
...
```