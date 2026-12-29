# Academy banner pilot: how it runs and how to read it

Owner: Hans. Brief: Academy banner pilot, 2026-12-06 (mockups approved 2026-12-06). Code: `src/lib/academy-banners/`, `src/components/academy-banner/AcademyBanner.tsx`. Checks: `npm run test:academy-banner-pilot`, `npm run test:academy-banner-report`.

## What it is
Our own advertising for PromptQuorum Academy on 50 article page groups (English path + 8 locale versions), as a measured pilot. Every banner carries the pill "PROMPTQUORUM ACADEMY" and, on the 728, 468 and panel shapes, the caption "PromptQuorum's own offer" (localized). The whole banner is one button.

## Switches
| Switch | Effect |
|---|---|
| `NEXT_PUBLIC_ACADEMY_BANNER_PILOT=true` | Build-time. Unset = nothing renders anywhere. Needs the Academy promo gate on too (`ACADEMY_ENABLED` -> `NEXT_PUBLIC_ACADEMY_PROMO_ENABLED`). |
| `ACADEMY_BANNER_ACTION` in `config.ts` | `'open'` (default) opens the Academy window in place; `'link'` goes to `/academy?via=academy_banner_<placement>`. Owner decision pending. |
| Launch gate | `docs/academy/SPEC.md` 17.12: no marketing before the gate is passed. Do not set the pilot flag in production until the owner confirms the gate. |

## Pages and tiers (`pilot.ts`)
- 50 groups: top banner on all 50; mid40 + mid70 on the 20 longest; a 160x600 side panel on 20 pages (10 left / 10 right, alternating by rank; the panel hides unless the page wrapper is >= 1400 px tall and the viewport >= 1600 px).
- Source: GSC EN page impressions, 28 days 2026-11-09 to 2026-12-06; 63 article pages had >= 500 impressions; top 50 taken. Pool: published articles in local-llms, power-local-llm, prompt-bites. prompt-engineering and blog have no page left after the exclusions.
- Excluded: hubs, app reviews and hands-on tests (`*-review`, `*-hands-on-test`, treated as "app pages", assumption), the promo pilot (groups, controls, excluded list), every affiliate-banner page and no-fit control, the ad-display-test pages.
- Length for the tiers = characters of string literals in the English block (a proxy; not rendered height).
- Variants A-D round-robin by impressions rank (13/13/12/12). Wording is a placeholder until the owner confirms (`copy.ts`).
- Controls: 18 matched controls (same cluster, nearest EN impressions, no banner). The pool of unbannered pages is too small for one per group: 32 groups have no control.

## Events (Umami, cookieless, no free text; sent through `sendWhenUmamiReady`)
| Event | When | Props |
|---|---|---|
| `academy_banner_view` | once per page view at >= 50% visible for >= 1 s | `variant` only since 2026-12-29 (placement, shape, cluster, locale, page, device and `is_test` are no longer sent on views; use Umami's URL / device filters). Per-placement view counts are therefore no longer available; click rows keep the full set |
| `academy_banner_click` | click on the banner | same |
| `academy_banner_open` | the Academy window was closed and a banner opened it (`AcademyRoot`) | `placement`, `variant`, `cluster`, `locale`, `page`, `device` (no shape) |

Distinct from the Academy promo slot (`academy_promo_*`), so the two are never mixed. There is no event allowlist or consent map in the code base (Umami here is cookieless and not consent-gated), so nothing else needed registering.

## Reading the results
`node scripts/academy-banner-report.mjs --input counts.json [--end YYYY-MM-DD] [--out report.md]` (format in the script header). Only `--input` is wired; the Umami API read is not built (no key, no verified endpoint).
- Winner rule (same as the affiliate pilot): >= 1,000 views and >= 20 clicks per cell, 95% interval of (cell CTR - CTR of the other cells) above zero, no page-health regression (GSC treated vs control, checked by hand). Smaller cells: "not enough data", never ranked.
- The last 2 days are provisional. Run length: 4 weeks from the deploy date. Opens carry no shape.

## Ending / deploying
Deploy stays on demand: after the owner says deploy, run `scripts/deploy.sh` and the `seo:log --mark-deployed` step from CLAUDE.md. Set the pilot flag in Vercel (Production) only after the launch gate is confirmed.

## Controls reduced (2026-12-06)

Owner: "don't need so many control pages". 207 Academy controls (198 of wave 2, 9 of wave 1) were handed to the Ask Hans pilot (wave 3). Academy now has 9 controls (wave 1 only); wave 2 has none.
