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
