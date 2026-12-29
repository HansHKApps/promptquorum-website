# Affiliate banner pilot: how it runs and how to read it

Owner: Hans. Brief: `affiliate-banner-pilot-brief-2026-11-08.md`. Config and data: `src/lib/affiliate-banners/`. Checks: `npm run test:affiliate-banner-assignment`, `npm run test:aff-banner-report`, `npm run check:affiliate-banner-links`.

## What it is
Until real affiliate contracts exist, 72 affiliate-regime page groups carry one banner with **plain product links: no affiliate tag, no commission, no payment**. The banner says so openly. The goal is to learn from outbound-click data which format, merchant count, placement, merchant and regional setup works best, so a proven setup exists when contracts do. The pilot cannot measure conversions, order value or EPC.

## Switches
| Switch | Effect |
|---|---|
| `NEXT_PUBLIC_AFF_BANNERS=false` | Kill switch. Banners are ON by default everywhere (owner decision 2026-11-08, shipped live). Set this to `false` in Vercel (Production) and redeploy to switch the pilot off; it is a build-time variable. |
| `AFF_BANNER_PHASE` in `config.ts` | 1 = all treated groups at AP2. 2 = every treated group at AP1, no rotation. Bump to start the next phase, then deploy. |
| `AFF_BANNER_PHASE2_START` in `config.ts` | First full Berlin day of phase 2. Used by the reading side only (Heisenberg 13.4, `phases.ts`): numbers of days before it use the frozen phase 1 lists (`AFF_BANNER_GROUPS_PHASE1`, `AFF_BANNER_CONTROLS_PHASE1`: 52 treated, 20 controls), numbers from it the phase 2 lists (72 treated, 27 controls). The site switches when the code is deployed, not at this date: deploy on the evening of the day BEFORE it; that deploy day is a transition day, read as neither phase. Banner events carry a `phase` property, so 13.4 can check the date against the events. |
| `AFF_BANNER_OPT_OUT` in `config.ts` | English paths to switch off (stop rule or manual pause). |

## Design
- **Unit** = page group (English path; all 9 locales share the arm). Static assignment in `assignment.ts`, seed 20261108, stratified by cluster x traffic tier. No cookies, no storage, no per-visitor randomisation.
- **Arms:** A1 single card / 1 merchant, A3 single card / 3 merchants, B1 compare banner / 1 merchant per option, B3 compare banner / 3 merchants per option. Phase 1: 13 / 14 / 13 / 12 groups, 20 controls. Phase 2: 18 groups per cell (every treated group at AP1), 27 controls.
- **Expansion 2026-12-01:** +20 treated, +7 controls, drawn by `scripts/assign-affiliate-banner-expansion.mjs` from `scripts/data/aff-banner-expansion-2026-12-01.json` (same seed; the validator compares). The earlier 52 treated groups keep their cell and the earlier 20 controls stay controls; two controls moved to their current URLs. The page pool is the published `affiliateDisclosure: true` articles, not the 142-page live list. The new groups have no phase 1 baseline: their days before the start date are a clean no-banner baseline. The generator can still take pages out after the draw (`removedAfterDraw` in the input); none is used.
- **No overlap** with the promo pilot (`PILOT_GROUPS`, `PILOT_CONTROLS`): enforced by the validator.
- **The uncensored creative-writing page** is its own stratum (tier `solo`, cell B1: hardware vs cloud GPU). It is 25% of site clicks, so every report shows results **with and without it**.
- **Offers** (`copy.ts`, `offers.ts`, `page-offers.ts`): 13 category-level offers, copy in 9 locales, merchants per locale market (`markets.ts`: en US, de DE, fr FR, ja JP, ko KR, es ES, pt BR; zh and ar use the US list until decided). No prices are shown (a price needs `verifiedAt` within 30 days).
- **Placement:** AP1 after the intro, AP2 at ~40% of the sections (`promoMidArticleIndex`; the brief's "after the first compare table" is not wired: most templates have no table marker, so the mid-article position is used everywhere), AP3 before related links.
- **Look:** gradient from hub tokens, category symbol tile (our own SVG), benefit-first headline, large CTA naming the store. Motion once on first view: shine sweep, icon pop, two glow pulses; `motion-safe:` only, transform/opacity only, max 1 flash per 1.2 s. No fake urgency, no ratings, no photos, no brand logos (typeset vendor names; `MerchantLink.logo` is the slot for partner assets later).
- **Disclosure** on every banner (`BANNER_UI.disclosure`): no affiliate agreement, no payment for clicks. Never "Sponsored", "Ad" or "Anzeige".

## Events (Umami, cookieless, anonymous, no free text)
| Event | When | Props |
|---|---|---|
| `aff_banner_view` | once per page view at >= 50% visible for >= 1 s | `cell` only since 2026-12-29 (the page comes from Umami's URL dimension). Click events keep the full set below |
| `aff_banner_click` | click on a merchant button (fires before navigation) | `banner_id, cell, format, merchant_count, placement, phase, category, locale, cluster, page, device` + `vendor, vendor_domain, slot (1-3), market, product_key, price_shown` |

Banners do **not** fire `affiliate_click`; that event stays for in-text links so cannibalization is measurable. Debug attributes: `data-aff-banner`, `data-aff-cell`, `data-aff-placement`.

## Reading the results
`npm run aff-banner:report -- --umami --launch YYYY-MM-DD --out report.md --merchants merchants.md` (or `--input counts.json`; the format is in the script header). The weekly workflow `aff-banner-weekly-report.yml` posts it to one issue every Friday; it needs the secret `UMAMI_API_KEY` and the repository variable `AFF_BANNER_LAUNCH`. The Umami API calls are unverified.

- **Headline:** incremental outbound clicks per 1,000 page views = (banner clicks + in-text `affiliate_click`) on treated groups minus in-text `affiliate_click` on controls, in the pilot window and versus the 28 days before launch (difference in differences). Intervals: 95% bootstrap, whole page groups resampled.
- **Pool first:** 15 groups per cell only detect large effects. Read format (A vs B, 30 vs 30) and merchant count (1 vs 3, 30 vs 30) before single cells.
- **Winner rule (defaults, adjust after week 1):** a cell needs >= 1,000 banner views and >= 20 clicks to be called; a candidate winner needs an interval above zero and no page-health regression. Never decide on CTR alone.
- **Guardrail:** GSC clicks treated vs control. If treated groups lose more than 10% organic clicks versus control for 2 consecutive weeks, pause banners on those groups (`AFF_BANNER_OPT_OUT`) and report.
- **Merchant-readiness sheet:** clicks and share per merchant, with empty columns for programme terms Hans collects by hand (network, commission, cookie window, exclusions, minimum traffic).
- **Phases:** 1 (weeks 1-6) format x merchant count at AP2; 2 (weeks 7-10) placement rotation; 3 (weeks 11-13) merchant and regional tests; 4 (week 14) confirm winners, freeze, write the decision report. Target length 14 weeks from launch.
- **No auto-allocation** (no bandit) during the pilot: it would destroy the comparison. Optimizer mode is for after real affiliate IDs exist.

## Ending the pilot / going live with a real programme
1. Set the kill switch off (or leave it on for the winning setup only) and deploy.
2. When a merchant becomes a live affiliate: implement its parameter in `buildMerchantUrl()` (`link.ts`, the single injection point), set `affiliateStatus: 'live'` on its `MerchantLink`s (the rel becomes `nofollow sponsored` automatically), replace the disclosure with the two-part commission wording from `skills/affiliate-writing/SKILL.md` (all 9 locales, through `risk-checker`), and add the partner's official logo via `logo`.
3. The `OutboundUtmTagger` still tags shop links with `utm_source=promptquorum.com&utm_medium=referral`; never label anything `affiliate` in a tag until a programme is live.

## Open items
- The 60 URLs a bot cannot confirm (shops answering 403 or resetting connections) were not verified in a browser: `npm run check:affiliate-banner-links`.
- Search queries are English product terms on every shop; localized queries may convert better.
- zh and ar markets (D2), lawyer review of the disclosure wording (D4), real merchant logos (D8), country routing (D7), loud-vs-calm sub-test (D9) are Hans decisions.

## Known offer mismatches (owner decision 2026-12-02: all 72 pages stay treated)
Compared on 2026-12-02 (FACT): the page's own affiliate-link categories in `docs/affiliate_links_inventory.csv` (scan of 2026-11-29) against the banner offer's category. These 7 pages have a main offer that does not fit the topic (my reading, ASSUMPTION); read their banner numbers with this caveat. The banner copy of the other pages was not judged.

| Page | Cell | Status | Banner offer(s) | The page's own link categories | Why it does not fit |
|---|---|---|---|---|---|
| `/power-local-llm/elevenlabs-vs-local-tts-piper-xtts` | A3 | live | software | voice tools | LLM apps (Ollama, LM Studio, Jan) on a text-to-speech page |
| `/power-local-llm/chatterbox-vs-elevenlabs` | B3 | live | software + GPU budget | voice tools | both offers off topic |
| `/power-local-llm/kokoro-vs-elevenlabs` | B3 | live | software + laptop | voice tools | both offers off topic |
| `/power-local-llm/aquavoice-review` | B1 | live | software + laptop | none in the inventory (dictation app) | LLM apps on a dictation app review |
| `/power-local-llm/local-llm-voice-audio-compared` | B3 | new | software + laptop | none in the inventory (voice tools by title) | LLM apps on a voice tools page |
| `/local-llms/enterprise-gpu-server-buying-guide` | A1 | new | cloud GPU | server | renting cloud GPUs on a page about buying servers |
| `/prompt-bites/best-local-llm-macbook-air-no-egpu` | A3 | live | Mac (shop search "Mac mini M4") | laptop | a desktop Mac offer on a MacBook Air page |

## No-fit controls (owner decision 2026-12-02)
The 21 affiliate-regime pages for which none of the 13 banner offers fits (`AFF_BANNER_NOFIT_CONTROLS` in `assignment.ts`; the list is checked against the frozen input) get no banner in any phase and are tagged "no-fit control". **They are not random controls**: they were picked because no offer fits, so their topics differ from the treated pages (mostly developer tools and enterprise software). **The lift is read against the random controls only** (`AFF_BANNER_CONTROLS`, 20 in phase 1, 27 in phase 2). Heisenberg 13.4 shows the no-fit controls in a separate column for context and does not use them in any verdict.
