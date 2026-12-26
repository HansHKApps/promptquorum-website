# Check, packet 4 (F0215-F0256), diff bfcc3c839..HEAD

Result: **FAIL**

Counts: 42 findings. 35 FIXED, 4 PARTLY (F0229, F0231, F0237, F0248), 0 NOT FIXED, 3 SKIPPED WITH GOOD REASON (F0240-F0242, held page).

## Verdicts

| Findings | Verdict |
|---|---|
| F0215-F0225 iPhone guide | FIXED, all 9 locales |
| F0226 creative writing, F0227 mini PCs, F0228 Zigbee | FIXED |
| F0229 Zigbee year in title | PARTLY (hero picture still says 2027) |
| F0230, F0232-F0234, F0236, F0238, F0239 beginner models | FIXED |
| F0231 beginner models | PARTLY |
| F0235 slide deck | FIXED: removal of gammaEmbedUrl/gammaDescription in 9 locales is acceptable (deck was stale) |
| F0237 beginner models | PARTLY |
| F0240-F0242 | SKIPPED WITH GOOD REASON (page held until 2027-03-08) |
| F0243-F0247, F0249 vision models | FIXED |
| F0248 vision models | PARTLY |
| F0250-F0251 Orca (Grok Build; v1.4.323, 25 Dec, checked on GitHub releases) | FIXED |
| F0252-F0253 GPUs | FIXED |
| F0254-F0256 AMD mini PCs (64 GB MS-S1, $2,639, checked on Notebookcheck) | FIXED |

Handover section B phrases (Qwen4 "written before that release", vision page): removed. 9 SVGs: valid XML, new model name and path, no old llama3.2-vision or --image.

## Open items

File short names: BEG = src/lib/local-llms/articles/best-beginner-local-llm-models.ts, VIS = src/lib/power-local-llm/articles/local-vision-models-llava-ollama-2026.ts, ZIG = src/lib/smart-home/articles/best-zigbee-thread-dongles-2027.ts.

1. Risk, CRITICAL (R1, present before this packet): VIS:453, 2795, 3529, 4324, 5120, 5902 claim the accuracy is enough for accessibility compliance. Delete that second sentence (keep "Generate alt text for images at scale."). de, fr, ja do not have it.
2. F0248: VIS:95, 401, 835, 991, 1427, 1583, 2011, 2167, 2587, 2743, 3171, 3477, 3966, 4272, 4762, 5068, 5544, 5850 still say `ollama pull gemma4:e4b` (6.6-9.5 GB) for 8 GB cards. Use `ollama pull gemma4:e4b-it-q4_K_M` (6.6 GB).
3. F0231: BEG:2219 and 2303 (de): "... oder Qwen3 8B für mehrsprachige und Coding-Workflows" -> "... oder Qwen3 8B für mehrsprachige Workflows".
4. F0231: BEG image fields (lines 342, 790, 1244, 1690, 2088, 2542, 2986, 3400, 3850; comparison-table-hero webp) show old speed and model claims. Remove image and imageCaption in all 9.
5. F0237: BEG:343 "is among the faster options at ~5 GB RAM" -> "needs ~5 GB RAM"; 791 (es) "es de las opciones más rápidas" -> "necesita ~5 GB de RAM"; 1944 (de) "Eher schnell; ab 8 GB RAM" -> "128K Kontext; ab 8 GB RAM".
6. F0237: BEG (ja) 100, 2772, 2774, 2776, 2790, 2810, 2823, 2829, 2842, 2924, 2926, 2987, 3136 still say 比較的高速. Replace with the long-context wording.
7. F0237: BEG 1185 (ar), 1631 (pt), 2029 (de), 2483 (fr), 3341 (zh), 3791 (ko) still recommend E2B "when response speed matters most". Match EN:283 "when you want a long context window" (es:731 is already right).
8. F0229: ZIG lines 15, 442, 850, 1258, 1666, 2075, 2483, 2892, 3300: hero picture says 2027 and "checked 2026-07-16". Remove heroImage in all 9.
9. Picture: VIS heroImage lines 16, 799, 1348, 1932, 2516, 3092, 3887, 4683, 5465 says Llama 3.2 Vision 11B is best, contradicting the page. Remove heroImage in all 9.
10. Minor: dateModified not moved to 2026-12-26 in the changed files: orca-review.ts (12-12), VIS (12-12), iPhone guide (12-23), AMD mini PC (12-05), creative writing (12-18), mini PCs (11-28).
11. Minor: ZIG:235 verdict (and its 8 locale copies) recommends simultaneous Zigbee+Thread without the caveat. Add "(outside Home Assistant's official support)".

Note only: public/presentations/best-beginner-local-llm-models-static.html still has the old content ("29"); unlinked and blocked by robots.txt.

## Risk gate (risk-checker skill run; EN and DE changed articles read in full, other 7 locales changed passages only)

MEDIUM and LOW findings were not tallied per locale.

| Article | Gate line |
|---|---|
| local-vision-models-llava-ollama-2026.ts | Risk gate: BLOCK, score 9/10, CRITICAL 1 in each of en, zh, es, pt, ar, ko (same sentence), HIGH 0 |
| best-beginner-local-llm-models.ts | Risk gate: PASS, score 9/10 (locale speed claims stronger than EN), CRITICAL 0, HIGH 0 |
| local-ai-on-iphone-guide.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| best-zigbee-thread-dongles-2027.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| best-local-llms-for-creative-writing.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| best-mini-pcs-local-llm.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| best-gpus-for-local-llms.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| best-amd-mini-pc-local-llm-2026.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| orca-review.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |

Refresh integrity: replaced lines are the finding fixes; copy overlap not checked. Citations were not fetched except the three named above and the Ollama gemma4 tags page. No testing claim was changed.

## Repo checks

- check:page-updater: INCOMPLETE lines "USD price in EN, no local currency or fallback note" (AMD, GPUs, mini PCs, vision); price lines look older than this packet.
- test:article-skin, validate-month-drift, validate-translation-integrity: pass. Localized titles ran only inside check:page-updater. No build (disk).

## Round 2 re-check (commit 920b1d6ef)

Result: **PASS**

Items 1-9 and 11 verified in all 9 locales; no open items. Item 10 (dateModified) was deliberately not done (dates do not move without a claim re-check) and is not open. F0229, F0231, F0237, F0248 are now FIXED. Extra edits (intro pull command, MG24 sentence, e4b tag in code examples and the 9 SVGs) introduced no error. All 9 SVGs are valid XML; EN rendered and the longer tag fits.

Risk gate on changed passages (risk-checker skill):

| Article | Gate line |
|---|---|
| local-vision-models-llava-ollama-2026.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| best-beginner-local-llm-models.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |
| best-zigbee-thread-dongles-2027.ts | Risk gate: PASS, score 10/10, CRITICAL 0, HIGH 0 |

Refresh integrity: removed or replaced lines are the finding fixes; copy overlap not checked. The 9 SVGs are not articles (no gate line).

Checks: month drift, translation integrity, article skin pass; the three changed article files parse without errors. Full `tsc --noEmit` ran out of memory, so no full type check in this round. No build.

Non-blocking: src/generated/content-metadata.json and src/data/image-dimensions.json still list removed pictures (generated data); the bottom caption of the setup-flow SVG is cut off at both edges (older than this packet, seen in EN).
