# Check packet 3 (F0172-F0214, 10 pages)

## Result: FAIL

43 findings: 38 FIXED, 4 PARTLY (F0182, F0183, F0193, F0210), 1 NOT FIXED (F0195).
EN and DE read in full; other 7 locales checked on changed passages only. No real testing claim changed (removed test/measure lines are electricity estimates marked "not measured").

## Verdicts

| Findings | Verdict |
|---|---|
| F0172-F0181 | FIXED |
| F0182, F0183 | PARTLY |
| F0184-F0192 | FIXED |
| F0193 | PARTLY |
| F0194 | FIXED |
| F0195 | NOT FIXED |
| F0196-F0209 | FIXED |
| F0210 | PARTLY |
| F0211-F0214 | FIXED |

## Open (A = src/lib/local-llms/articles, P = src/lib/power-local-llm/articles)

1. F0195 P/mobile-llm-models-phi4-gemma-smollm.ts:222,902,1595,2289,2977,3657,4337,5607 (en es pt de fr ja zh ko): "iPhone 16 Pro / 17 Pro (8 GB) and Galaxy S25 Ultra (12 GB)" -> "iPhone 16 Pro (8 GB), iPhone 17 Pro and Galaxy S25 Ultra (12 GB)".
2. F0193 same file: :2135 (de) and :1441 (pt) "SmolLM 2 1.7B is fastest on every reference phone" -> "fastest of the 1.7B-4B models; Gemma 3 1B is faster".
3. F0193 same file, headings "Fastest Tokens per Second": :88,277 (en), :768,957 (es), :1461,1650 (pt), fr, ja, zh toc label and smollm2.title (:2843,3032,3523,3712,4203,4392) -> "fast 1.7B model" (as ar/ko were done).
4. F0193 same file :1527 (pt), :2221 (de) decisionBlock.localIf "fastest tokens/sec on any phone -> SmolLM 2" -> "fast replies from a model larger than 1B -> SmolLM 2 1.7B".
5. F0182 A/apple-silicon-local-llm-guide-2026.ts:365,683,1002,1321,1576,1824,2080,2366: tldr snippet "~120 GB" has no limit caveat -> add "after raising the default macOS GPU memory limit" (localized). Also non-EN tldr.items, and ja/zh memoryBandwidth.content.
6. F0183 same file :218 (en), :516, :834, :1153, :1949, :2224, :2517 (es ar pt ja zh ko): portable workstation "M5 Pro 48GB" contradicts the 64GB answer -> "64GB".
7. F0210 A/best-local-llm-frontends.ts:30,195 and the same two fields in the 8 other locales: picture best-local-llm-frontends-frontend-selection-hero-*.webp still recommends Continue.dev and says all frontends are free and open source (Open WebUI is not OSI) -> remove heroImage, topFrontends.image and its imageCaption in all 9 (no new picture).

## Minor, not blocking (fix in the same pass)

- P/local-llm-screenwriting-and-novel-drafting.ts:347,759,1185,1597,2013,2425,2833,3258,3683: "context under 4,000-6,000 tokens" vs "under about 4,000" -> "under about 4,000 tokens".
- A/best-local-llm-frontends.ts:416 (en), :840 (de) and other locales: related link "Setup Continue.dev and VS Code integrations" -> "VS Code integrations".
- A/apple-silicon-local-llm-guide-2026.ts:1476: "Apples nationale..." -> "natives" (pre-existing).
- Section F: P/local-ai-on-android-guide.ts:35,36,251 still give Gemma 3 1B / Qwen3 0.6B as 4 GB examples; consider Qwen3.5 0.8B.

## Risk gate (risk-checker)

| File | Line |
|---|---|
| apple-silicon-local-llm-guide-2026 | Risk gate: PASS (MEDIUM: R20, item 5) |
| best-local-llm-frontends | Risk gate: REVIEW (HIGH: licence claim in picture, item 7) |
| nvidia-dgx-spark-local-ai-workstation | Risk gate: PASS |
| best-laptop-for-local-llm | Risk gate: PASS |
| best-local-llm-apps-mac | Risk gate: PASS |
| local-ai-on-android-guide | Risk gate: PASS |
| local-llm-screenwriting-and-novel-drafting | Risk gate: PASS |
| mobile-llm-models-phi4-gemma-smollm | Risk gate: REVIEW (HIGH: R20 unqualified superlative de/pt, item 2) |
| best-local-llm-models-smart-home | Risk gate: PASS |
| home-assistant-getting-started | Risk gate: PASS |

Refresh integrity: N/A (audit fix run; no competitor files; copy overlap not checked). Pattern audit, not legal advice.

## Pictures

22 edited SVGs: xmllint clean; rendered samples (per-tier de, decision-flow en, quantization fr, smart-home picks en) fit and match the text.

## Repo checks

- tsc: 2 errors, both missing modules in scripts/test-mcp-spec.ts; none in articles.
- test:article-skin, month drift, localized titles (--changed --strict), validate-translations: pass.
- check:page-updater: exit 1 on local-currency gaps (apple es/ja/pt/ko, laptop pt, home-assistant pt/ko). The same gaps exist at base bfcc3c839, so pre-existing.

## Round 2 re-check (commit 4f3f9b4ec): PASS

All 7 open and 4 minor items fixed in every locale concerned (F0182, F0183, F0193, F0195, F0210 now FIXED; 43/43). Picture removals, SVG label edits, frontends deck and content-metadata.json introduced no misleading error. Android 4 GB row ("older, but small files") does not contradict the mobile page.

Non-blocking:
- src/lib/local-llms/articles/apple-silicon-local-llm-guide-2026.ts:1476 (de): "Apples nativess Framework" -> "natives".
- Mobile speed-chart captions say "6 models"; the picture shows 4 (pre-existing).
- public/images/mobile-llm-models-comparison-table-*.svg is not referenced by any page and still names Qwen 2.5.

Risk gate (risk-checker, changed files): apple-silicon PASS; best-local-llm-frontends PASS; local-ai-on-android-guide PASS; local-llm-screenwriting-and-novel-drafting PASS; mobile-llm-models-phi4-gemma-smollm PASS. Other 5 files unchanged (PASS). Refresh integrity N/A.

Checks: article-skin, month drift, localized titles, translation validation pass; 12 edited SVGs pass xmllint; tsc 2 errors (scripts/test-mcp-spec.ts, missing modules); local-currency gaps unchanged from base.
