# Check of packet 5 (F0257-F0318), independent checker, 2026-12-26

## Result: FAIL

62 findings: FIXED 44, PARTLY 4, NOT FIXED 0, SKIPPED WITH GOOD REASON 14, FINDING WAS WRONG 0.

## Verdicts
| Findings | Verdict |
|---|---|
| F0257-F0259 | SKIPPED (held page uncensored-llm-models, untouched) |
| F0260-F0288 | FIXED |
| F0289 | PARTLY (ko and ar ItemList links still wrong) |
| F0290-F0301 | FIXED |
| F0302 | PARTLY (the fix breaks the file: mac-mini does not parse) |
| F0303 | FIXED |
| F0304-F0307 | SKIPPED (held page draw-things-review, untouched) |
| F0308 | FIXED (Replit date and 15 Jan 2027 end checked on docs.cline.bot/joining-replit) |
| F0309, F0310 | PARTLY (text fixed, hero pictures still show the old fact) |
| F0311 | FIXED (bodegaone.ai/pricing: free) |
| F0312-F0318 | SKIPPED (only HIGH findings on this page) |

F0296-F0301 are correct in content but cannot ship until the file parses.

## Open items (exact correction)

### 1. Build-breaking (CRITICAL)
src/lib/local-llms/articles/mac-mini-m5-local-ai-server.ts, lines 249, 641, 1035, 1427, 1819, 2213, 2620, 3237:
the opening of the property was deleted. Each line starts `# pip install langchain-community langchain-text-splitters chromadb pypdf`.
Make it `        codeBlock: `# pip install langchain-community ...` (a backtick opens the string). A copy with exactly that change parses.

### 2. F0289
src/lib/local-llms/articles/top-open-source-models-ollama.ts
- 4305, 4706: Qwen3.8-27B url `/library/qwen3` -> `/library/qwen3.8`
- 4312, 4713: gemma4:e4b url `/library/gemma3` -> `/library/gemma4`
- 4313, 4714: Llama 4 Scout url `/library/llama3.3` -> `/library/llama4`

### 3. Wrong hero pictures: remove the reference (all 9 languages; never make a new picture)
- top-open-source use-case-picks-hero-*: "July 2026, v0.32.0, Qwen 3.6 27B, 77.2% SWE-bench" (page: Qwen3.8-27B, v0.40.26). Lines 25, 236, 707, 845, 1315, 1459, 1660, 1770, 2237, 2346, 2811, 2920, 3373, 3484, 3923, 4062, 4331, 4467 (heroImage, image, imageCaption).
- top-open-source top-models-hero-*: "July 2026, Qwen 3.6 27B best overall". Lines 306, 915, 1528, 1836, 2411, 2985, 3542, 4132, 4537 (image, imageCaption).
- best-local-llm-ide-plugins model-recommendations-hero-*: "Cline: Qwen3-Coder 32B Q4" (no such tag, F0310). Lines 14, 198, 354, 537, 663, 846, 972, 1155, 1277, 1460, 1591, 1774, 1932, 2115, 2275, 2458, 2616, 2799.
- best-local-llm-ide-plugins plugin-ranking-hero-*: "Cursor", "acquired by Cursor" (F0309). Lines 159, 498, 807, 1116, 1421, 1735, 2076, 2419, 2760.
- local-llm-security-privacy-checklist overview-hero-*: subtitle claims "GDPR and HIPAA ready" (compliance guarantee, HIGH; not from this packet). Lines 18, 296, 659, 922, 1285, 1548, 1911, 2205, 2410, 2672, 2917, 3179, 3399, 3661, 3896, 4154, 4383, 4646.
- Minor, same treatment advised: how-to-install troubleshooting-table-hero-* says "install CUDA driver" while the fixed text says NVIDIA driver, no separate CUDA install. Lines 261, 604, 954, 1302, 1677, 2121, 2534, 2979, 3412.
EN and DE pictures of the first and third were viewed (DE use-case only); other locales assumed to be the same template, not viewed.

## Notes (not blocking)
- top-open-source: dateModified/updatedDate 2026-12-12 while the text reports releases of 24 December. Same pattern on ide-plugins ("checked 26 December").
- No seo:log entry for this packet's title/meta changes (mac-mini, top-open-source, ide-plugins, moe).
- ide-plugins: "acquired by Grok Build (formerly Cursor) in June 2026" reads better as "acquired by Cursor (now Grok Build)"; one sentence per locale says "acquired by Grok Build" with no former name.
- src/data/seo-holdout.json still lists ide-plugins as held; status says it is dropped from the test.
- Older, outside the findings: mac-mini pt line 2882 `ollama.ai/install.sh`; mac-mini fr line 916 comment lacks accents; top-open-source "(cloud tag; local GGUF builds need 300+ GB)" untranslated in places and "Super.Die" (DE).

## Risk gate (risk-checker; EN and DE read in full, other 7 locales only changed passages and pattern sweeps)
| File | Gate | Score | EN C/H/M/L | DE C/H/M/L | Failing item |
|---|---|---|---|---|---|
| mac-mini-m5-local-ai-server | BLOCK | 9/10 | 1/0/0/0 | 1/0/0/0 | file does not parse |
| top-open-source-models-ollama | REVIEW | 8/10 | 0/1/2/0 | 0/1/1/0 | picture statistic (5); "fastest CPU inference" (2) |
| local-llm-security-privacy-checklist | REVIEW | 9/10 | 0/1/0/0 | 0/1/0/0 | "GDPR and HIPAA ready" in picture (1) |
| how-to-install-ollama | PASS | 10/10 | 0/0/1/0 | 0/0/1/0 | - |
| best-local-llm-ide-plugins-2026 | REVIEW | 9/10 | 0/1/2/0 | 0/1/2/0 | wrong model tag in picture (5); "none of them phone home" (2) |
| llama-cpp-explained | PASS | 10/10 | 0/0/0/1 | 0/0/0/1 | - (hero says "Ollama runs on" unhedged) |
| best-moe-models-local-coding | PASS | 10/10 | 0/0/0/1 | 0/0/0/1 | - |
| home-assistant-vs-alexa-vs-google | PASS | 10/10 | 0/0/0/1 | 0/0/0/1 | - |
Checklist items not named above pass. --verify-citations was off. Pattern audit, not legal advice.

Refresh integrity: FAIL by script on all 8 files (removed/replaced lines); the sampled removals are the audit fixes, so justified. Not every line was checked. Copy overlap not checked.

## Repo checks
- esbuild parse: 7 OK, mac-mini FAIL. SVG edits (5 files): well formed.
- npm run test:article-skin: pass. validate-month-drift: pass. Localized titles: pass.
- npm run check:page-updater: exit 1. Local-currency strict check reports mac-mini and ide-plugins (older, the base had the same local-currency coverage); edit-history phrase list is site-wide output.
- No build or install run. Testing claims: no change to a real testing claim seen.

# Round 2 check (second and final independent check), fix commit bd7aff4ac

## Result: FAIL (one open HIGH risk finding; all round 1 items are closed)

| Round 1 open item | Round 2 verdict |
|---|---|
| 1. mac-mini parse break (F0302, F0296-F0301) | CLOSED: 8 codeBlock openings restored, all 9 languages; file parses |
| 2. F0289 ko/ar library links | CLOSED: every ItemList and table link matches its model, 9 languages |
| 3. Wrong hero pictures (5 sets; includes F0309, F0310, how-to) | CLOSED: references removed in all 9 languages; no article file still points to them; no orphan captions; files kept |

Round 2 changes: nothing wrong found (diff: picture references removed, 8 codeBlock openings, 6 ko/ar links, gemma2 and Kimi coding lines in 9 languages).

## Open item: "none of them phone home" (best-local-llm-ide-plugins-2026) - HIGH, must be fixed
Older text, not caused by round 2, but false, so it is not acceptable to leave. Lines 236 (en), 570 (de), 874 (fr), 1174 (ja), 1478 (zh), 1787 (es), 2123 (ko), 2461 (pt), 2797 (ar).
Sources read 26 December 2026: Cline telemetry is on by default (https://docs.cline.bot/more-info/telemetry); Tabby collects usage stats by default (https://tabby.tabbyml.com/docs/administration/usage-collection/). Pointing at a local model does not turn either off. Aider analytics are opt-in (https://aider.chat/docs/more/analytics.html). Continue has opt-out telemetry (search result summary only; its docs page returned 404 at the URL tried).
The "held page" reason no longer applies (status-p5: page dropped from the refresh test). src/data/seo-holdout.json still lists it, so check:page-updater still warns.
EN, replace "- none of them phone home when configured this way." (keep the sentence before it) with:
"- your prompts and code then go to that backend instead of a cloud model. Some of these tools still collect usage data by default (Cline and Tabby do), so switch it off before relying on them offline or for regulated data (Cline: clear \"Allow error and usage reporting\"; Tabby: set TABBY_DISABLE_USAGE_COLLECTION=1)."
DE: "- Prompts und Code gehen dann an dieses Backend statt an ein Cloud-Modell. Einige dieser Tools erfassen standardmäßig trotzdem Nutzungsdaten (Cline und Tabby), schalte das also ab, bevor du sie offline oder für regulierte Daten einsetzt (Cline: „Allow error and usage reporting\" abwählen; Tabby: TABBY_DISABLE_USAGE_COLLECTION=1 setzen)."
Same change in the other 7 languages (docs/geo-translation.md).

## Notes (not blocking)
- top-open-source "new projects" paragraph recommends cloud-only Kimi K2.6 for coding without saying so, in es 893, de 1816, ko 4080, ar 4480 (EN says Devstral Small 2: use that). Same page pt line 1575 FAQ names Kimi K2.6 for frontier coding without "cloud". MEDIUM.
- "(cloud tag; local GGUF builds need 300+ GB)" still untranslated in de 1688 and ko 3957/3959. DE 1877 Windows path lacks backslashes (older).
- src/generated/content-metadata.json is stale (generate --check fails); prebuild rewrites it.
- Round 1 notes on dates and seo:log not re-checked.

## Risk gate, round 2 (EN+DE read in full; other 7 languages: changed passages plus targeted searches)
| File | Gate | Score | EN C/H/M/L | DE C/H/M/L | Failing item |
|---|---|---|---|---|---|
| how-to-install-ollama | PASS | 10/10 | 0/0/1/0 | 0/0/1/0 | - |
| local-llm-security-privacy-checklist | PASS | 10/10 | 0/0/1/0 | 0/0/1/0 | - |
| mac-mini-m5-local-ai-server | PASS | 10/10 | 0/0/0/1 | 0/0/0/1 | - |
| top-open-source-models-ollama | PASS | 9/10 | 0/0/1/1 | 0/0/2/2 | DE/ES/KO/AR stronger than EN on Kimi (10) |
| best-local-llm-ide-plugins-2026 | REVIEW | 9/10 | 0/1/1/0 | 0/1/1/0 | "none of them phone home" (2) |
--verify-citations off. Pattern audit, not legal advice.
Refresh integrity (base bd7aff4ac~1): script FAIL on 4 files for removed lines (picture references and the rewritten coding/speed lines), justified by round 1; mac-mini ok. Copy overlap not checked.

## Checks
TypeScript parser on all 19 changed .ts files: 0 diagnostics. tsc (8 GB heap): only the 2 old errors in scripts/test-mcp-spec.ts. test:article-skin, validate-image-schema, validate-translations, month drift, localized titles: pass. check:page-updater: local-currency notes on mac-mini and ide-plugins and the holdout warning (as before). No build run.
