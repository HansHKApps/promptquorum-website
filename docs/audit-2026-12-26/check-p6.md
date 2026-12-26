# Packet 6 check (F0319-F0354, 36 findings)

Result: **FAIL**. Diff checked: merge-base..de38ba926.
EN and DE read sentence by sentence for all 8 changed article files (repeated JSON-LD strings read once); other 7 locales: changed passages and leftover sweep.

## Verdicts
- SKIPPED WITH GOOD REASON (held, untouched): F0319, F0320, F0338.
- FIXED: F0321, F0323, F0324 (LOW residue), F0325, F0327, F0328, F0329 (LOW residue), F0330, F0331, F0333, F0334, F0336, F0337, F0339, F0340, F0346, F0347 (see item 8), F0348, F0349, F0350, F0351, F0352, F0353, F0354.
- PARTLY: F0322 (DE), F0326 (table row), F0332 (DE schema), F0335 (ES/PT/DE/FR/JA/ZH).
- F0341-F0345: text is corrected, but the page is held out. See item 1.

## Open items
1. HIGH, held page edited. `/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026` is a HOLD page (src/data/seo-holdout.json:185). status.md allows HIGH fixes on six named held pages only, and this is not one of them. Also 9 heroImage fields removed. Fix: restore the whole file from the merge-base; record F0341-F0345 as SKIPPED (held). Only the owner can allow otherwise.
2. CRITICAL (pre-existing, on a page this packet edited), public/presentations/llm-quantization-explained-static.html:562,711,860,1009,1306 "local operation is legally required" plus compliance enablement, and :1158 (ZH compliance guarantee, GDPR/HIPAA). Replace with: "China's 2023 Generative AI Measures can impose filing or security-assessment duties on public-facing services; running a quantized model locally does not by itself establish compliance." (same language per slide).
3. HIGH, llm-quantization-explained.ts:3179 (DE) "Beide ersetzen die vorherige M2-Ultra-Generation (max. 192 GB, ~800 GB/s)." -> "M5 Max ersetzt M4 Max, M5 Ultra ersetzt M3 Ultra (bis 512 GB)."
4. MED, llm-quantization-explained.ts 24 GB table row (312, 1055, 1752, 2638, 3095, 6195 and the FR/JA/ZH rows): "<1% loss" although Q4 is offered -> "1-3% (Q4), <1% (Q5/Q8)".
5. MED, llm-quantization-explained.ts:3507 (DE faqSchema) "Q4_K_M ... nutzt mehr Metadaten" -> copy the visible DE answer at :3285.
6. MED, best-models-apple-silicon-2026.ts:153,340,534,741,946,1140,1332,1524,1722 `ollama pull qwen3:32b` although the 64 GB pick is now Qwen3.6 27B -> `ollama pull qwen3.6:27b` (verify tag).
7. MED, same file: newer-models sentence (as at EN :83) missing in quality note :270 (ES), :671 (PT), :876 (DE), :1070 (FR); "Qwen3.6 / Gemma 4 also worth testing" (as at EN :188) missing in best-LLM FAQ :981, :1175, :1367, :1559.
8. LOW-MED, open-webui-review.ts AnythingLLM row (243, 537, 831, 1127, 1423, 1719, 2015, 2311, 2607): "Runs models itself: Yes (Desktop built-in)" next to "Multi-user: Yes"; multi-user is the Docker version -> "Yes (Docker version)".
9. LOW, best-models-apple-silicon-2026.ts:111,298,492,699,904,1098,1290,1482,1680 "about 87 GB": 50+18+8.9+7.8 = about 85 GB.
10. LOW, llm-quantization-explained.ts:334 and locale twins "slightly larger than your GPU VRAM" (43 vs 24 GB) -> "larger than your GPU VRAM"; summaries (:20,27,35,304) "24+ GB -> Q8_0" -> add "(up to 13B)".
11. LOW, 18 files public/images/llm-quantization-explained-{quant-levels,vram-by-quant}-hero-*.webp and the best-qwen-model-for-coding heroes are now unused: delete after grep (src/generated metadata needs regenerating).

## Notes (not blocking)
- dateModified not moved. ecc-review (2026-12-11) and best-qwen-model-for-coding (2026-12-12) now report a 16 December 2026 event. fixer-brief rule 9/10 allows keeping the date if claims check is not done; status-p6.md should say so.
- Removed pictures checked (quant, Qwen coding): they showed false content, removal is justified.
- Apple Silicon Qwen3.6 27B and other tok/s estimates: arithmetic consistent with bandwidth/size (PASS).
- llama.cpp `-ngl all`, `--split-mode layer` and Ollama `num_gpu`, `ollama ps` match current docs. Commands were not executed; vLLM command and model tags not verified online.
- Cursor/Cline/Continue facts match product-status.md (dated sources); vendor pages not re-fetched.
- No owner testing claim found changed or removed in the passages checked.

## Risk gate (risk-checker skill; Refresh integrity: N/A, audit-fix run)
| file | gate | score | C/H (locales) |
| llm-quantization-explained.ts + deck | BLOCK | 8/10 (items 1, 10) | en,fr,ja,zh,ar 1/0; de 1/1; es,pt,ko 0/0 |
| best-models-apple-silicon-2026.ts | PASS | 10/10 | 0/0 |
| open-webui-review.ts | PASS | 10/10 | 0/0 |
| ecc-review.ts | PASS | 10/10 | 0/0 |
| pocketpal-ai-review.ts | PASS | 10/10 | 0/0 |
| best-egpu-setup-...-2026.ts | PASS (text; held, item 1) | 10/10 | 0/0 |
| best-qwen-model-for-coding.ts | PASS | 10/10 | 0/0 |
| home-assistant-ollama-integration.ts | PASS | 10/10 | 0/0 |

## Repo checks
- esbuild parse of 8 changed .ts files: OK.
- test:article-skin: OK. validate-month-drift: OK. validate-localized-titles --changed --strict: OK.
- check:page-updater: protected pages OK, claim re-check 0 required; validate-local-currency reports missing local prices (apple, open-webui, ecc, egpu; USD prices not introduced by this packet as far as seen) and warns that the eGPU page is held out.
- Not run: build, check:refresh-integrity.

## Round 2 check (commit 874078ec3; net diff origin/main...HEAD)

Result: **FAIL** on one open HIGH risk finding that predates this packet (deck, below). All 11 round-1 items are closed and round 2 introduced nothing wrong.

### Round-1 items
1. CLOSED. eGPU file is not in the net diff; F0341-F0345 recorded SKIPPED (held).
2. CLOSED. Deck compliance claims replaced in en, de, fr, ja, zh, ar (the deck has no other languages); deck script passes node --check.
3. CLOSED. DE M5/M3 Ultra sentence; no "M2 Ultra" left in any locale.
4. CLOSED. 24 GB row in en, es, ar, pt, de, ko (fr, ja, zh have no such table).
5. CLOSED. DE faqSchema equals the visible answer.
6. CLOSED. qwen3.6:27b in all 9; tag confirmed at https://ollama.com/library/qwen3.6/tags (18-19 GB, checked 2026-12-26).
7. CLOSED. Newer-models sentence in quality note and FAQ, 9 languages.
8. CLOSED. "Yes (Docker version)" in the multi-user column, 9 languages.
9. CLOSED. About 85 GB, 9 languages.
10. CLOSED. "slightly" removed; "(up to 13B)" added.
11. CLOSED. 27 pictures deleted; no reference to them at HEAD or in the merge tree with origin/main.

### Held pages
No held page file, picture or deck is in the net diff. The regenerated data files change no held-page entry. content-metadata.json also drops stale image entries for best-ai-coding-assistant-local-llm (not held; its source already has no pictures); `generate-content-metadata.mjs --check` is up to date.

### Open
- HIGH (R6, pre-existing, not an audit finding), public/presentations/llm-quantization-explained-static.html: the deck gives the loss ranges as MMLU benchmark results with no source ("1-3% on MMLU benchmarks", "73% -> 71-72% for a 7B model"), while the article on the same page calls them rules of thumb, not a sourced benchmark, not measured by PromptQuorum.
  - Loss bullet (463, 612, 761, 910, 1059, 1207): "Quality loss at Q4_K_M is roughly 1-3% vs FP16 (rule of thumb)."
  - Slide intro (526, 675, 824, 973, 1122, 1270): "These ranges are rules of thumb, not a sourced benchmark; results vary by model and task."
  - First loss item (528, 677, 826, 975, 1124, 1272): "Q4_K_M vs FP16: roughly 1-3% loss." Drop "MMLU" and "73% -> 71-72%".
  - Same language per slide. JA lines 910, 973, 975 also misspell MMLU as "MMUL" (removed by the fix).

### LOW (not blocking, pre-existing)
- llm-quantization-explained.ts:333 and twins: "24+ GB: Download Q8_0 or FP16" needs a size limit (13B FP16 is about 26 GB).
- Deck and article give "5-8% better" (K_M vs Q4_0) and the deck "2-4% better" (imatrix) without a source.
- EN :421 "Cross-border AI data transfers" should say personal data.

### Risk gate (risk-checker skill; Refresh integrity: N/A, audit-fix run)
EN and DE of the files below and the deck EN+DE read; other languages changed passages.
| file | gate | score | C/H |
|---|---|---|---|
| llm-quantization-explained.ts | PASS | 10/10 | 0/0 |
| llm-quantization-explained-static.html | REVIEW | 9/10 | 0/1 (R6, all 6 deck languages) |
| best-models-apple-silicon-2026.ts | PASS | 10/10 | 0/0 |
| open-webui-review.ts | PASS | 10/10 | 0/0 |

Pattern audit, not legal advice.

### Checks
- TypeScript parser: 0 errors on the 7 changed .ts files. tsc --noEmit: 2 errors, both missing modules in scripts/test-mcp-spec.ts (not changed here).
- validate-image-schema, validate-internal-links, validate-month-drift, validate-localized-titles --strict, test:article-skin: OK. Merge with origin/main: no conflict.
- Not run: build.

## Round 3 final check (commit 84920533f)

Result: **FAIL** on one HIGH wording left in the deck (same defect as the round-2 open item, different slide). Everything else is closed.

### Round-2 items
- Loss bullet, slide intro and first loss item: CLOSED in all 6 deck languages; no "MMLU", "MMUL" or "73%" left in the deck.
- LOW 5-8% and 2-4% without source: CLOSED in the deck and in all 9 article languages.
- LOW ts:333 (FP16 size limit) and EN :421 ("data transfers"): unchanged, not blocking.

### Open
- HIGH (R6), public/presentations/llm-quantization-explained-static.html: the "Quality trade-off" bullet still gives the loss as a benchmark result with no source and adds "imperceptible in practice", while the slide intro at 526 says it is not a sourced benchmark. Exact replacements (keep the quotes and commas of the line):
  - 475 `<strong>Quality trade-off:</strong> Q4_K_M loses roughly 1–3% vs FP16 (rule of thumb).`
  - 624 `<strong>Qualitäts-Kompromiss:</strong> Q4_K_M verliert grob 1–3% gegenüber FP16 (Faustregel).`
  - 773 `<strong>Compromis qualité :</strong> Q4_K_M perd environ 1–3% vs FP16 (règle empirique).`
  - 922 `<strong>品質トレードオフ：</strong>Q4_K_MはFP16比でおおよそ1～3%の低下（経験則）。`
  - 1071 `<strong>质量权衡：</strong>Q4_K_M相对FP16损失约1～3%（经验法则）。`
  - 1219 `<strong>المقايضة في الجودة:</strong> يفقد Q4_K_M تقريبًا 1–3٪ مقارنة بـ FP16 (قاعدة تقريبية).`

### LOW (not blocking, new in 84920533f, style only)
- llm-quantization-explained.ts 4419 (ja), 5125 (zh), 6081 (ko) say "same ~4.5 GB" and "similar footprint" in one phrase. Use: ja "約4.5GBという同程度のフットプリントで", zh "在7B模型相近的约4.5 GB占用下", ko "약 4.5 GB의 비슷한 용량에서".

### Risk gate (risk-checker skill; article EN+DE and deck EN+DE read; other languages changed passages; Refresh integrity: N/A, audit-fix run)
- llm-quantization-explained.ts: `Risk gate: PASS`
- llm-quantization-explained-static.html: `Risk gate: REVIEW` (1 HIGH, above)
Pattern audit, not legal advice.

### Checks
TypeScript parse of the changed .ts file: 0 errors. Deck script passes node --check. No held or protected page in git diff origin/main...HEAD; merge with origin/main has no conflict.

## Round 4 check (commit 83275d6c5)

Result: **PASS**

- Deck: the six "Quality trade-off" bullets match the requested wording in all 6 deck languages. The extracted deck script passes node --check. No "imperceptible" or benchmark-result loss wording left; the only "benchmark" mentions are the intros saying the ranges are not a sourced benchmark. Table and RAM-tier labels ("Negligible", "Quasi verlustfrei" and similar) are unchanged and not blocking.
- ecc-review.ts: not byte-identical to origin/main, and should not be. origin/main's version was taken in the 9 conflicted hunks only (all the platforms note line, "Cursor (now Grok Build)" instead of "Grok Build (formerly Cursor)", same meaning). Packet 6's own changes from 5491fdfde are all kept (Memory Vault storage, Grok Build in the adapter row, removed "website does not say" item, Cline/Replit mentions). No fix lost. TypeScript parse: 0 errors.
- Held and protected pages: none touched in git diff origin/main...HEAD (seo-holdout pairs[].hold and protected-pages.json).
- Not run: build, full tsc.
