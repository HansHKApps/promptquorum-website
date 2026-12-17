# In-text affiliate button test (designed and first shipped 2026-12-15; round 1 from 2026-12-16)

Owner: Hans. Covers the inline buttons that fire `affiliate_click`. NOT the banner text/position test (`docs/affiliate-banner-text-position-test.md`, `aff_banner_*` events).

## Why
Umami: affiliate clicks fell from 258 (30 Nov to 6 Dec) to 107 (7 to 13 Dec); in-text clicks 193 to 98; visitors flat (about 3,000 a day). On 5/6 Dec (`aa3c5f8cd`, `d516992c6`) the purple text button became the 320x50 brand-picture button on all affiliate pages (picture only, no action wording). Cause not proven: this test finds out. Compare only inside the test, never with the weeks before 6 Dec.

## Arms (unit = English page path, all 9 locales share the arm, static seeded assignment, no cookies)
| Group | Reader sees | Sub-arms |
|---|---|---|
| P0 | big 320x50 picture button, no text (today's baseline) | - |
| T0 | old purple text button | - |
| W | same picture + HTML pill with action wording on the right | W1 "Check price", W2 "Find your dream setup", W3 see below |
| S | small picture (200 px, rounded, hover) + short wording pill | S1 "Shop here", S2 "Look for prices", S3 "See what's on the market" |

The provider link is identical in every arm (local-language homepage, same rel). Only the look changes. Brands without a picture keep the purple button in every arm (their `button_format` stays `text`): read `button_format` next to the arm.

**W3:** the owner's "Get a great offer" FAILED the risk gate on 2026-12-15 (EN+DE read: it promises an offer that does not exist on a plain provider homepage; DE "Tolles Angebot sichern" adds urgency; ZH "优惠" implies a discount). Fallback in use: "See your offer" in all 9 locales (`W3_FALLBACK = true` in `src/lib/inline-button-test.ts`). Residual note: "your offer" still implies something personal (MEDIUM); a plainer replacement would be "See current offers".

Wording rules: bare action phrases, no price claim, no "best / cheap / lowest / only / guaranteed". Registers follow `docs/geo-translation.md` (DE Sie, FR vous, ES tu, PT voce, JA desu/masu label form, KO hapsyoche). The non-EN lines have NOT had a native-quality review (still open from the banner test).

## Assignment
`npm run assign:inline-button-test` (seed 20261216) writes `src/lib/inline-button-test-arms.generated.ts` and `scripts/data/inline-button-test.json`.
- Pool: every page whose English block has at least one `affiliateLinks` entry (page, section or ranked-item level), minus both groups of the SEO holdout (`src/data/seo-holdout.json`, waves 1+2, 26 pages). 126 pages in 5 clusters (prompt-engineering has none).
- Stratified by cluster x traffic tier (above / below the cluster median of 90-day English impressions, snapshot `scripts/data/inline-button-traffic.json`).
- Groups: P0 32 / T0 32 / W 31 / S 31. Sub-arms W1 11, W2 10, W3 10, S1 11, S2 10, S3 10, spread over clusters.
- The uncensored creative-writing page has NO inline `affiliateLinks` in its English block, so it is not in this pool (the script keeps its own-stratum rule in case that changes). Its clicks come from other surfaces; the report still prints "with" and "without" it as asked.
- Pages outside the pool render as P0 and report `inline_arm: none`.
- Independent of the banner-text-test arms (different seed and pool); the banner `test_arm` stays on its own events.
- Validator: `npm run test:inline-button-test` (no page in two arms, holdout excluded, all 4 groups in every cluster, groups level, wording in 9 locales and the text rules).

## Code
- `src/lib/inline-button-test.ts`: `inlineButtonArmFor(pathname)` (strips locale prefix), `inlineButtonWording(arm, lang)`.
- `src/components/AffiliateLink.tsx`: arm comes from the page path inside `AffiliateLink`, so every template (power-local-llm, prompt-bites, local-llms, smart-home, balcony-solar) gets it without a provider; `PictureButtonsContext` stays as it was (boolean; it still switches the local-language link rule on). T0 = purple branch; W/S = picture + pill (`data-format`, `data-arm`, `data-wording` on the link).
- Events (same single `affiliate_click`, all existing props unchanged): `button_format` in {text, picture, picture-text, picture-small}, `inline_arm` (P0/T0/W1-W3/S1-S3, or `none`), `inline_group` (P0/T0/W/S/none), `inline_wording`.
- There is no inline view event. Denominator = page views of the arm's pages (Umami path metrics).

## Reading the result
- Metric per arm: in-text `affiliate_click` per 1,000 page views of the arm's pages, page-level resampling, 95% range, same window for all arms; desktop and mobile read separately; with and without the uncensored page.
- Order: P0 vs T0 (main question), W pooled vs P0, S pooled vs P0, then sub-arms.
- Power: about 12-25 clicks per arm per week. Run at least 3 weeks; read at T+7, T+14, T+21. Sub-arms are direction, not proof.
- Stop rule: an arm clearly below P0 after 3 weeks (range excludes zero) is switched off (set its pages to P0). After the test, roll out the winner and delete the losing arms. Change nothing else on these pages during the run.
- Daily check for 3 days after launch: total in-text clicks per day must not fall below the post-6-Dec level (about 10-20 a day). A clear drop = one arm is broken: set its pages to P0 and report.

## Monitoring
- `npm run inline-button:report -- --umami --launch <deploy date UTC> --out report.md` (prints pull time and window; the Umami `device` filter is unverified and the device tables say so if the API rejects it). Test: `npm run test:inline-button-report`.
- `.github/workflows/inline-button-weekly-report.yml`: Fridays, posts to ONE issue. Needs the secret `UMAMI_API_KEY` (same as the banner report) and the repository VARIABLE `INLINE_BUTTON_LAUNCH` (a person sets it; Claude cannot).
- Mac: `~/Key Folder HOS/tools/umami-access/inline_arms.py` writes `data/inline_arms_latest.txt` from the twice-daily pull.
- Umami: confirm `inline_arm`, `inline_group`, `inline_wording` show up in `eventdata_fields` for `affiliate_click` the same day as the deploy. Missing after 24 hours = tracking is broken: fix before the week-1 read.

## Round 1 (2026-12-16): device cards in the test, shop name, market splits
- **Gap fixed:** on the device pages a device link rendered the 21:9 `DeviceCard` in every arm and sent no arm. `DeviceCard` now follows the page arm: P0 unchanged; T0 purple text button with the device name; W card + action pill bottom right (below the name, so long names are never covered); S 200 px small button (topic picture strip, name, wording). The `/go/<device>` link and rel are identical in every arm.
- **Shop name:** half of the W and S pages (`npm run assign:inline-shop-label`, seed 20261217, `scripts/data/inline-shop-label.json`; validator + tests `npm run test:inline-shop-label`). Stratified by cluster x traffic tier and also balanced inside W, inside S and inside device pages (the plain cluster x tier split put shop-on mostly on W). The shop is only known for routed links, so it shows on **device cards only**; buttons are fixed provider links and keep the normal wording (`shop_label: off`). Name = routing table merchant; on a maker's own site the brand, or the host when it does not contain the brand.
- **Per-locale shop forms** in `src/lib/inline-button-test.ts`. S1 ("Shop here") uses "Shop at {shop}"; W3 uses "View at {shop}" (risk gate 2026-12-16: "See your offer at Amazon.de" promises a personal offer at a named shop).
- **Events** (`affiliate_click`, every earlier property kept): `inline_round` = r1, `element` (device-card | button), `shop_label`, `shop` (host the click leads to), `shop_route_step` (brand | contract | own | related | language | global | fixed | pending), `visitor_country`, and `inline_combo` = round|path|arm|element|shop_label|country|shop (pages in the test only; not sent for ?pqtest=1 clicks). The country comes from `/api/go-meta?country=1`, one request per page load.
- **Report** counts only `inline_combo` clicks of one round (`--round`, default r1). Desktop = Umami `desktop` + `laptop` (the earlier filter missed laptops). `--launch` takes a full UTC timestamp.
- **Program:** round 1 to 2027-01-07 (first look 12-24, direction only); round 2 pictures 01-07 to 01-28; round 3 wording 01-28 to 02-18; round 4 combination 02-18 to 03-11. Advance rule: an arm advances if its 95% range is above the baseline's range; if ranges overlap the top two advance and the report says "direction, not proof"; an arm clearly below the baseline is switched off at once.
- **Fixed 2026-12-17 (owner):** the W / S wording on picture buttons now sits below the picture, so it no longer covers a long brand name. Device cards unchanged. Round 1 restarts with this deploy (see deploy record).

## Deploy record
- First version: 2026-12-15 08:51 UTC (deploy commit eb9efb11b, confirmed in Vercel). Device cards were not in the test, so that period is not part of round 1.
- **Round 1 start: 2026-12-17 05:33:08 UTC** (deploy commit 5ed6f601c: wording below the picture button). Set the repo variable `INLINE_BUTTON_LAUNCH` to `2026-12-17T05:33:08Z`. Read dates: first look 2026-12-24, round 1 read 2027-01-07. The 2026-12-16 21:01 to 2026-12-17 05:33 UTC period (deploy 192df1a9e, wording on top of the picture) is outside round 1.
