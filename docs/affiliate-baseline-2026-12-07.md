# Affiliate baseline, 2026-12-07

Read-only count from the code on `origin/main` (commit `2e3305a2d` plus deploy `b8bff788a`): article data of all six clusters, banner lists in `src/lib/affiliate-banners/`, `picture-buttons.ts`. No traffic, click or revenue data (Umami and GSC not read). Blog (17 posts) has no affiliate banners and is not counted.

## 1. Pages and languages
| Cluster | Pages | Each of 9 locales (en de fr ja zh es pt ar ko) |
|---|---|---|
| local-llms | 162 | 162 each |
| power-local-llm | 543 | 543 each |
| prompt-bites | 127 | 127 each |
| prompt-engineering | 82 | 82 each |
| smart-home | 51 | 51 each |
| balcony-solar | 57 | 57 each |
| **Total** | **1,022** | **1,022 each = 9,198 page versions** |

## 2. Affiliate pages (a page with at least one affiliate link or one affiliate banner)
| | Pages |
|---|---|
| Links and banner | 129 |
| Links only | 26 |
| Banner only | 11 |
| **Affiliate pages total** | **166** (16% of 1,022) |

| Cluster | Pages with links | Pages with banner | Either | Banner control pages |
|---|---|---|---|---|
| local-llms | 31 | 28 | 32 | 10 |
| power-local-llm | 53 | 51 | 59 | 20 |
| prompt-bites | 49 | 42 | 50 | 11 |
| prompt-engineering | 0 | 0 | 0 | 0 |
| smart-home | 14 | 10 | 14 | 5 |
| balcony-solar | 8 | 9 | 11 | 2 |

## 3. Affiliate banners (182 banner placements on 140 pages)
| Group | Pages | Banners |
|---|---|---|
| Pilot (test groups, 72 pages) | 72 | 85 |
| Rollout (every other live affiliate page) | 67 | 96 |
| Internal (Ask Hans, no shop) | 1 | 1 |

- Banners per page: 1 banner on 107 pages, 2 on 24, 3 on 9.
- By test cell: A1 single card / 1 shop 124, A3 single / 3 shops 18, B1 compare / 1 shop each 22, B3 compare / 3 shops each 18.
- By placement: AP1 (after intro) 140, AP2 (~40%) 25, AP4 (~70%) 9, AP3 (end) 8.
- By category: gpu 43, software 24, solar 24, cloud-gpu 16, dev-tools 13, mac 12, mini-pc 12, memory 8, laptop 6, enterprise 5, vpn 4, router-hub 4, nas 3, monitor 2, courses/affiliate-tools/hosting/sbc/thermostat/internal 1 each.
- Side panels (160x600, screens 1600 px and wider): 60 pages (30 left, 30 right).
- Picture-button pages (small 320x50 picture buttons replace the purple buttons): 55 pages.
- Banner control pages (no banner on purpose): 48 in the affiliate lists.
- Banners are plain product links, no affiliate tag and no commission (see `docs/affiliate-banner-pilot.md`).

## 4. Inline buttons and links (entries in `affiliateLinks`, English text)
- **902 entries on 155 pages.** Types: 692 section-level, 118 article-level, 92 inside ranked items. All render as buttons (or VPN picture cards).
- By cluster: power-local-llm 380, smart-home 184, prompt-bites 164, local-llms 159, balcony-solar 15, prompt-engineering 0.
- Per page: 131 pages have 2 or more, 108 have 3 or more, 71 have 5 or more, 27 have 10 or more, most on one page 37.
- Per language (translated entries): en 902, de 871, fr 870, ja 907, zh 881, es 876, pt 871, ar 873, ko 916. Total 8,067.
- Top categories (EN, labels not normalized): gpu 112 (+16 "GPU"), dev-tool 78, Mini PC 74 (+27 mini-pc), cloud-gpu 60 (+19 "Cloud GPU"), other 43, laptop 39, pc-component 26, smart home hub 25, software 21, vpn 17, smart plug 17, mac 16.

## 5. Not counted
- Compare-table "site" buttons (generated from tool rows, mounted on category pages).
- Plain markdown links to shops inside article text.
- Clicks, views, CTR, revenue: no Umami or GSC data in this file.
- Other banner systems overlap on only 16 of the 166 affiliate pages (promo 99 groups, Academy 250, Ask Hans 300).
