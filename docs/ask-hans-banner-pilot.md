# Ask Hans banner pilot: how it runs and how to read it

Owner: Hans. Copy of the Academy banner pilot (`docs/academy-banner-pilot.md`), started 2026-12-06 ("same project, Ask Hans, 50 pages first; I check them and then we do more"). Code: `src/lib/ask-hans-banners/`, `src/components/ask-hans-banner/AskHansBanner.tsx`. Checks: `npm run test:ask-hans-banner-pilot`, `npm run test:ask-hans-banner-report`.

## What it is
Our own advertising for Ask Hans on 50 article page groups (English path + 8 locale versions). Same strips (728x90 / 468x60 / 320x50) and 160x600 side panel as the Academy banners, with the pill "ASK HANS" and the caption "PromptQuorum's own offer" (localized). The whole banner is one button; it opens the Ask Hans window in place (nothing is asked or sent). A chat-bubble icon replaces the mortarboard.

## Switches
| Switch | Effect |
|---|---|
| `NEXT_PUBLIC_ASK_HANS_BANNER_PILOT=true` | Build-time. Unset = nothing renders. Also needs `NEXT_PUBLIC_ASK_HANS_ENABLED=true` (already on in production). |

## Pages and tiers (`pilot.ts`)
- Wave 1 (2026-12-06): 50 groups: top strip on all; mid40 + mid70 on the 20 longest; a side panel on 20 pages (10 left / 10 right; prompt-engineering pages get none because that template has no positioned wrapper).
- Pool: every published article of local-llms, power-local-llm, prompt-bites and prompt-engineering with NO banner of any kind (not in the promo pilot, an affiliate list, the ad test or an Academy wave). That is 98 pages.
- **Traffic warning:** the best 50 of them have 2,261 GSC EN impressions in 28 days in total (2026-11-09 to 2026-12-06); 32 have none. Academy wave 1 had 160,925. Most cells will read "not enough data". Alternatives offered on 2026-12-06: move 50 Academy wave 2 pages to Ask Hans, or share pages with Academy. The owner chose the leftover pages.
- Controls: 35 matched controls (same cluster, same review/non-review kind, nearest impressions).
- Variants A-D, 13/13/12/12. A = the published Ask Hans promo wording; B-D are new placeholder wording until the owner confirms. No "free", no superlatives, no accuracy claims (same rules as the promo copy).

## Events (Umami, cookieless, no free text)
`ask_hans_banner_view` (>= 50% visible for >= 1 s), `ask_hans_banner_click`, `ask_hans_banner_open` (window was closed and a banner opened it; counted in `AskHansRoot`, no shape). Props as the Academy events; since 2026-12-29 the view event sends only `variant` (click and open keep `placement`, `variant`, `shape`, `cluster`, `locale`, `page`, `device`). Distinct from `ask_hans_promo_*`.

## Reading the results
`node scripts/ask-hans-banner-report.mjs --input counts.json [--end YYYY-MM-DD] [--out report.md]` (same format and winner rule as the Academy report; only `--input` is wired). Cells under 1,000 views and 20 clicks are "not enough data" and never ranked. Run length: 4 weeks from the deploy date.

## Wave 2 (2026-12-06)

Owner asked for "250 more pages, random selection, all 9 languages". Only 43 pages are left with no banner of any kind and no control role (914 slugs: 202 promo, 142 affiliate, 250 Academy, 251 controls, 50 Ask Hans wave 1), so 250 was not possible without removing controls or stacking banners. Owner chose: use the 43, random. Seeded random pick (seed 20261206), all 43 top strip; 17 random non-prompt-engineering pages also get mid40 + mid70 and a side panel (9 left / 8 right); variants continue C,D,A,B (totals A24 B23 C23 D23). Entries carry `wave: 2`. No controls for wave 2 (pool empty). Read the waves separately; wave 2 is a random sample of low-traffic leftovers.

## Wave 3 (2026-12-06)

Owner: "don't need so many control pages". 207 former Academy controls (198 from Academy wave 2, 9 from wave 1) became Ask Hans groups, so wave 2 + 3 = 250 new pages. Seeded random (seed 20261207); all get the top strip; 83 random pages also mid40 + mid70 and a side panel (42 left / 41 right); variants continue B,C,D,A (totals A75 B75 C75 D75). Entries carry `wave: 3`. Academy wave 2 now has no controls and Academy wave 1 has 9 of its 18; Ask Hans keeps its 35 controls. Read waves separately.
