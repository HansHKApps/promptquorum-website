# Independent check, packet 7 (round 1), 2026-12-26

Checked HEAD fee5d7ed2 against origin/main 756790c14. No article file was edited by the checker.

## Verdict: FAIL

Open: F0360 PARTLY, and two HIGH risk findings (pre-existing text, both one-line fixes). 29 findings (F0355-F0383).

## Findings

| F | Verdict | Note |
|---|---|---|
| F0355, F0356 | FIXED | 16-20 GB and 48 GB+ row, 9 locales |
| F0357 | FIXED | Grok Build (formerly Cursor), 9 locales; source product-status.md |
| F0358, F0359 | SKIPPED WITH GOOD REASON | held page |
| F0360 | PARTLY | see open item 1 |
| F0361 | SKIPPED WITH GOOD REASON | owner rule on testing claims |
| F0362-F0366 | FIXED | 9 locales, incl. JSON-LD |
| F0367-F0369 | SKIPPED WITH GOOD REASON | frozen control page |
| F0370-F0374 | FIXED | 9 locales |
| F0375 | SKIPPED WITH GOOD REASON | owner rule on testing claims |
| F0376 | FIXED | count and metas; wrong pictures removed |
| F0377-F0379 | SKIPPED WITH GOOD REASON | frozen control page |
| F0380, F0382, F0383 | FIXED | 9 locales |
| F0381 | FIXED | new LOW wording gap, see minor items |

## Open item 1: F0360 (local-ai-app-non-technical-users)

a. The which-app picture still says "Never used a command line, want private ChatGPT -> GPT4All" (viewed EN and DE). File `src/lib/power-local-llm/articles/local-ai-app-non-technical-users.ts`, `heroImage` at lines 20, 460, 902, 1336, 1770, 2204, 2639, 3076, 3523 and section `image` at lines 135, 569, 1011, 1445, 1879, 2313, 2748, 3192, 3638.
Fix: remove `heroImage`, and the gpt4all section `image` with its `imageCaption`, in all 9 locales. Delete the 9 `public/images/local-ai-app-non-technical-users-which-app-hero-*.webp` files, their 9 entries in `src/data/image-dimensions.json`, and regenerate `src/generated/content-metadata.json`. No other page uses these files. Do not create a new picture.

b. GPT4All is still ranked #1: heading (line 117, 551, 993, 1427 and the same in the other locales), toc (line 56-57), ItemList position 1 (lines 385-394, 827-836, 1261-1270), and the deck slides "#1 GPT4All" / "#2 Jan".
Fix: swap so Jan is #1 and GPT4All #2 (sections, toc, ItemList, comparison rows, deck EN+all deck languages), or drop the "#1/#2" numbers from headings and set `itemListOrder` to unordered.

## Open item 2: DE and other locales stronger than EN (HIGH, R20/R13), galaxy-s26-local-ai-on-device-2026.ts

EN line 76 says "on-device per Samsung". DE line 779 says as fact: "PDE = Lernt aus Ihrem Telefon ohne Hochladen".
Fix DE: "PDE = lernt aus Ihrem Telefon, laut Samsung auf dem Gerät".
Same unattributed claim: KO 432, 589; JA 1664, 1751; PT 2066, 2153; AR 2267, 2354. Replace "without uploading" with "on the device, according to Samsung" in each language. (ZH, FR, ES already attribute.)

## Open item 3: unsourced top-position claim (HIGH, R5), best-japanese-language-models-local.ts

Line 80 (EN) "ELYZA-7B (fine-tuned Llama) leads on instruction following in Japanese"; line 167 (DE) "führt bei japanischer Instruktionsbefolgung".
Fix EN: "ELYZA-7B (fine-tuned Llama) is adapted for Japanese instruction following; use for Q&A and task automation".
Fix DE: "ELYZA-7B (fine-tuned Llama) ist auf japanische Instruktionsbefolgung angepasst; geeignet für Q&A und Aufgabenautomatisierung". Same change in the other 7 locales.

## Risk gate

Run with the risk-checker skill: EN+DE read in full (articles and deck), other languages on changed passages. Testing claims were not assessed or flagged (owner rule). Pattern audit, not legal advice.

| File | Gate line | Score | Open HIGH | Notable MEDIUM/LOW |
|---|---|---|---|---|
| 70b-models-consumer-hardware.ts | Risk gate: PASS | 10/10 | 0 | none |
| galaxy-s26-local-ai-on-device-2026.ts | Risk gate: REVIEW | 9/10 | 1 (item 2) | DE line 849 "kein Qualitätsverlust" vs EN "no perceptible quality loss" (line 146): write "kein wahrnehmbarer Qualitätsverlust" |
| how-to-install-lm-studio.ts | Risk gate: PASS | 10/10 | 0 | none |
| local-ai-app-non-technical-users.ts | Risk gate: PASS | 9/10 | 0 | privacy-comparison picture shows Atomic Chat as "Offline after download" under telemetry while the text says anonymous usage statistics (pre-existing) |
| best-japanese-language-models-local.ts | Risk gate: REVIEW | 9/10 | 1 (item 3) | "Q3 and below show measurable quality degradation" unsourced (line 83) |
| local-llm-smart-home-complete-guide.ts | Risk gate: PASS | 10/10 | 0 | "Zero cloud" in line 19 (Ollama also has cloud models, which the body says) |
| m5-pro-max-llm-benchmarks-2026.ts | Risk gate: PASS | 10/10 | 0 | none |
| local-ai-app-non-technical-users-static.html | Risk gate: PASS | 9/10 | 0 | line 359 "8-15 tok/s in any of these apps" has no source (also FR, JA, ZH; pre-existing): write "can run a 3B model at a usable, if slow, speed" |

Refresh integrity: N/A (audit fixes, not a refresh run; `check:refresh-integrity` not run).

## Checks

- Held and protected pages (68 slugs): no changed or deleted path matches. PASS.
- Deleted Japanese pictures: no remaining reference outside docs. PASS.
- tsc: only 2 errors, both in the unrelated `scripts/test-mcp-spec.ts` (missing modules). Changed files parse.
- check:page-updater: INCOMPLETE for 70b (no local currency note de, fr, es, ja, pt, ko), m5-pro-max (es, pt, ko), non-technical-users (ja, pt, ko). The diff removes no currency note, so this looks pre-existing; not run on the base.
- test:article-skin, check:protected-pages (8 active), validate-translations (1391), validate-localized-titles, validate-month-drift: PASS. test-cluster-noindex and test:protected-pages: no output.
- `content-metadata.json` also changes entries for three pages outside the packet (none held); it is regenerated at prebuild.
- `dateModified` is unchanged on all 7 articles.

## Minor, not blocking

- galaxy line 210 and the same sentence in other locales: "3B-8B" now introduces Gemma 4 E2B (about 2B). Write "2B-8B" (also the RAM sentences, lines 62 and 258).
- best-japanese-language-models-local.ts lines 924 and 927 (KO, JSON-LD): "로친" should be "로컬" (pre-existing).

# Independent check, packet 7 (round 2, final), 2026-12-26

Checked e42cd7aab, 8a21d28bf, 3f1ca5994. No article file was edited by the checker.

## Verdict: PASS

All three open items are closed. No open HIGH or CRITICAL finding.

| Item | Result |
|---|---|
| 1a which-app picture | Closed. `heroImage`, the gpt4all `image` and `imageCaption` removed in 9 locales; 9 files, 9 dimension entries and the metadata entry removed. No reference left outside this report's round 1 text. |
| 1b ranking | Closed. Jan #1 and GPT4All #2 in section order, toc, headings, ItemList (positions, names, descriptions, URLs) and name lists in 9 locales. Deck (en, de, fr, ja, zh): slides, lists and comparison table reordered; ja/zh table keys now match the columns. |
| 2 attribution of on-device claims | Closed. No unattributed "without uploading" wording left on the Galaxy page. "2B-8B" and DE "kein wahrnehmbarer Qualitätsverlust" also done. |
| 3 top-position claim | Closed. ELYZA wording changed in 9 locales (items and ja/zh meta); 3f1ca5994 also removes "best multilingual choice" in 9 locales. KO typo fixed. |

## Risk gate (risk-checker skill: EN+DE in full, other languages on changed passages; testing claims not assessed)

| File | Gate line | Score | Open HIGH | Remaining MEDIUM (pre-existing, not from round 2) |
|---|---|---|---|---|
| local-ai-app-non-technical-users.ts | Risk gate: PASS | 9/10 | 0 | privacy-comparison picture, see below |
| galaxy-s26-local-ai-on-device-2026.ts | Risk gate: PASS | 9/10 | 0 | EN/DE: Knox Vault isolates data "from even Samsung's own software" is stated without attribution |
| best-japanese-language-models-local.ts | Risk gate: PASS | 9/10 | 0 | "Q3 and below show measurable quality degradation" has no source |
| local-ai-app-non-technical-users-static.html | Risk gate: PASS | 10/10 | 0 | none |

Refresh integrity: N/A (audit fixes, not a refresh run). Pattern audit, not legal advice.

## Privacy-comparison picture (the fixer's note)

The note is correct (EN and DE pictures viewed). The column is headed "Telemetry"; GPT4All reads "Off by default", Jan "Opt-in analytics", Atomic Chat "Offline after download". The last cell does not answer the column and reads as "sends no usage data", while the page text says Atomic Chat's privacy policy describes anonymous usage statistics. MEDIUM, pre-existing, does not change this verdict. It should not stay: remove the section `image` and `imageCaption` that use `local-ai-app-non-technical-users-privacy-comparison-hero-*.webp` in 9 locales, with the files, dimension entries and metadata entry (no new picture). The caption also describes only Jan, not the three-app table.

## Checks

- Held and control pages (68 slugs): no changed or deleted path matches, both since af9471f71 and since origin/main 756790c14.
- The three changed `.ts` files transpile without diagnostics; `tsc --noEmit` (with a 12 GB heap; it runs out of memory at the default, also in the post-commit hook) shows only the 2 errors in the unrelated `scripts/test-mcp-spec.ts` (missing modules), as in round 1; the deck script parses.
- validate-translations (1391), validate-localized-titles, test:article-skin, check:protected-pages, validate-month-drift: PASS.
