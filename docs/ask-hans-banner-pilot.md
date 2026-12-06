# Ask Hans banner pilot: how it runs and how to read it

Owner: Hans. Copy of the Academy banner pilot (`docs/academy-banner-pilot.md`), started 2026-12-06 ("same project, Ask Hans, 50 pages first; I check them and then we do more"). Code: `src/lib/ask-hans-banners/`, `src/components/ask-hans-banner/AskHansBanner.tsx`. Checks: `npm run test:ask-hans-banner-pilot`, `npm run test:ask-hans-banner-report`.

## What it is
Our own advertising for Ask Hans on 50 article page groups (English path + 8 locale versions). Same strips (728x90 / 468x60 / 320x50) and 160x600 side panel as the Academy banners, with the pill "ASK HANS" and the caption "PromptQuorum's own offer" (localized). The whole banner is one button; it opens the Ask Hans window in place (nothing is asked or sent). A chat-bubble icon replaces the mortarboard.

## Switches
| Switch | Effect |
|---|---|
| `NEXT_PUBLIC_ASK_HANS_BANNER_PILOT=true` | Build-time. Unset = nothing renders. Also needs `NEXT_PUBLIC_ASK_HANS_ENABLED=true` (already on in production). |

## Pages and tiers (`pilot.ts`)
- 50 groups: top strip on all; mid40 + mid70 on the 20 longest; a side panel on 20 pages (10 left / 10 right; prompt-engineering pages get none because that template has no positioned wrapper).
- Pool: every published article of local-llms, power-local-llm, prompt-bites and prompt-engineering with NO banner of any kind (not in the promo pilot, an affiliate list, the ad test or an Academy wave). That is 98 pages.
- **Traffic warning:** the best 50 of them have 2,261 GSC EN impressions in 28 days in total (2026-11-09 to 2026-12-06); 32 have none. Academy wave 1 had 160,925. Most cells will read "not enough data". Alternatives offered on 2026-12-06: move 50 Academy wave 2 pages to Ask Hans, or share pages with Academy. The owner chose the leftover pages.
- Controls: 35 matched controls (same cluster, same review/non-review kind, nearest impressions).
- Variants A-D, 13/13/12/12. A = the published Ask Hans promo wording; B-D are new placeholder wording until the owner confirms. No "free", no superlatives, no accuracy claims (same rules as the promo copy).

## Events (Umami, cookieless, no free text)
`ask_hans_banner_view` (>= 50% visible for >= 1 s), `ask_hans_banner_click`, `ask_hans_banner_open` (window was closed and a banner opened it; counted in `AskHansRoot`, no shape). Props as the Academy events (`placement`, `variant`, `shape`, `cluster`, `locale`, `page`, `device`). Distinct from `ask_hans_promo_*`.

## Reading the results
`node scripts/ask-hans-banner-report.mjs --input counts.json [--end YYYY-MM-DD] [--out report.md]` (same format and winner rule as the Academy report; only `--input` is wired). Cells under 1,000 views and 20 clicks are "not enough data" and never ranked. Run length: 4 weeks from the deploy date.
