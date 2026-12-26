# Check packet 10, round 1 (2026-12-26)

Verdict: **FAIL**

Scope: `git diff 756790c14 HEAD` (10 article files, 1 deck, 1 SVG). Findings: 22 (F0441-F0462).
16 FIXED, 2 PARTLY, 4 SKIPPED WITH GOOD REASON, 0 NOT FIXED.

## Verdict per finding

| F | Verdict | Note |
|---|---|---|
| F0441 | PARTLY | Caption and benchmark source line are gone, but the edit broke the battery bullet in all 9 languages (N1) |
| F0442 | SKIPPED WITH GOOD REASON | The affiliate component also states no commission |
| F0443-F0446 | FIXED | 0.4.2 (MLX parallel requests) and Developer Mode confirmed against LM Studio changelog and blog |
| F0447-F0449 | SKIPPED WITH GOOD REASON | Test claims, owner rule. See "Model sizes" |
| F0450-F0455 | FIXED | |
| F0456 | PARTLY | "List price" wording left over (N3) |
| F0457-F0462 | FIXED | |

## To fix

### N1 (new error, blocks) `src/lib/local-llms/articles/best-laptops-local-llm.ts`
The battery bullet reads "MacBook M5 Pro on battery: On a Windows RTX 5080 laptop ...". Delete the leftover MacBook fragment:

| line | delete |
|---|---|
| 155 (en) | `MacBook M5 Pro on battery: ` |
| 397 (es) | `MacBook M5 Pro con batería: ` |
| 640 (ar) | `MacBook M5 Pro على البطارية: ` |
| 884 (pt) | `MacBook M5 Pro na bateria: ` |
| 1127 (de) | `MacBook M5 Pro im Akkubetrieb: ` |
| 1370 (fr) | `MacBook M5 Pro sur batterie : ` |
| 1613 (ja) | `MacBook M5 Proのバッテリー駆動:` |
| 1856 (zh) | `MacBook M5 Pro使用电池:` |
| 2099 (ko) | `MacBook M5 Pro 배터리: ` |

### N2 (new error) same file, lower-case sentence start after the replaced speed figure
Capitalize: lines 113, 126 `about` -> `About`; 355, 368 `unos` -> `Unos`; 842, 855 `cerca de` -> `Cerca de`; 1085, 1098 `geschätzt` -> `Geschätzt`; 1328, 1341 `environ` -> `Environ`.

### N3 (F0456) `src/lib/smart-home/articles/gmktec-g3-plus-local-ai-review.ts`
- 1395-1401 (es): column key `Precio catálogo oficial` -> `Precio de tienda oficial` (in `columns` and every row).
- 1545 (es): `Algo por encima del catálogo` -> `Algo por encima del precio de tienda`; 1551: `no solo el de catálogo` -> `no solo el de la tienda`.
- 3329 (ar): `أسعار القوائم الرسمية` -> `أسعار المتجر الرسمية`; 3479: `وبأسعار القوائم الرسمية` -> `وبأسعار المتجر الرسمية`.
- 304 (en): `Slightly above list` -> `Slightly above the store price`; 717 (de): `Leicht über Liste` -> `Leicht über dem Shop-Preis`.

## Model sizes that do not exist (outside test claims): yes, owner decision

`src/lib/power-local-llm/articles/best-local-models-tool-calling.ts` and its deck name "Gemma 4 27B" as something to install. The Ollama gemma4 library lists e2b, e4b, 12b, 26b and 31b, no 27b (checked 2026-12-26). "GLM-4.7 32B" is used the same way; the small GLM-4.7 model is GLM-4.7-Flash (30B-A3B).
Outside test claims this appears in: metaDescription ("Gemma 4 27B runs in 16 GB VRAM"), section title "Gemma 4 27B: The Default Pick", "the model most teams should install first", the pick-by-VRAM snippet, FAQ (best small model, CPU-only), quickFacts, tldr, gammaDescription and deck slides, in all locales. Not changed by the fixer. The owner needs to say which models were run; then correct the names everywhere.

## Lower priority (not blocking)
- Deck line 334 (de): "funktioniert auch bei Cline-XML und MCP-JSON-RPC" is unhedged, EN says "usually". Add "in der Regel".
- Deck (en): "Qwen3→Qwen3" typo (older).

## Risk gate (risk-checker, EN+DE in full, other locales on changed passages)

| File | Gate | CRITICAL | HIGH |
|---|---|---|---|
| best-laptops-local-llm.ts | PASS | 0 | 0 |
| how-much-unified-memory-for-local-llm.ts | PASS | 0 | 0 |
| lm-studio-advanced-features.ts | PASS | 0 | 0 |
| apple-mlx-vs-nvidia-cuda-local-llm-2026.ts | PASS | 0 | 0 |
| best-local-models-tool-calling.ts | REVIEW | 0 | 1 (non-existent model size recommended; older, not introduced here) |
| off-grid-ai-review.ts | PASS | 0 | 0 |
| swerve-ai-review.ts | PASS | 0 | 0 |
| ultimate-vocal-remover-review.ts | PASS | 0 | 0 |
| best-ollama-models-cpu-only.ts | PASS | 0 | 0 |
| gmktec-g3-plus-local-ai-review.ts | PASS | 0 | 0 |
| best-local-models-tool-calling-2026-static.html | REVIEW | 0 | 1 (same model name) |

PASS allows MEDIUM/LOW items. Test claims were not counted. Pattern audit, not legal advice.

Refresh integrity: the script reports removed or replaced lines (FAIL by default); the changed passages belong to the findings above. Copy overlap not checked (no competitor text).

## Repo checks
- Held and protected pages: none of the packet's slugs is a hold or protected page; `seo-holdout.json` and `protected-pages.json` unchanged.
- TypeScript: no parse errors in the 10 files; `tsc` errors only in `scripts/test-mcp-spec.ts` (missing modules).
- `test:article-skin`, month drift, protected pages: pass.
- `check:page-updater`: INCOMPLETE on currency localization in some locales (how-much, apple-mlx, off-grid, swerve, gmktec); no prices were changed by this packet.
