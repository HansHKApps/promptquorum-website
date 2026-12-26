# Packet 16 check, round 1 (2026-12-26)

Verdict: **PASS**

Scope: fix commit 6a7447066 (base 6a7447066~1), 9 article files, 9 locales, plus the status-sweep allow entry. No article file edited by the checker.

## Findings: 23 (F0629-F0651)

| Finding | Verdict |
|---|---|
| F0629 | FIXED (LOW note below) |
| F0630 | SKIPPED WITH GOOD REASON (multi-gpu-local-llms is a held page; unchanged) |
| F0631-F0638 | FIXED |
| F0639 | FIXED (links are markdown; the removed raw "Qwen production deployment guide" path was a duplicate, all 9 locales still link the guide) |
| F0640-F0651 | FIXED |

FIXED 22, SKIPPED 1, PARTLY 0, NOT FIXED 0.

## Checks

- Held and control pages: unchanged (multi-gpu is the only held page in the packet); check-protected-pages: 8 active, no unrecorded change.
- Changed sentences re-read in all 9 languages: no garbled or mistranslated sentence, no old contradicting wording left.
- Structure: table rows/columns consistent, no unexplained field removal, itemList counts match.
- Title pictures (EN plus DE/JA/ES/KO/AR as sampled per page): consistent with the new text. sillytavern-review has none.
- Parse check of the 9 changed .ts files: 0 errors.
- test:article-skin, check-page-updater-complete, validate-localized-titles, validate-month-drift: pass.
- check:page-updater: exit 1 only from 8 status-sweep FAILs in local-llms-with-vscode-cursor.ts (not this packet). All packet 16 files 0 fail 0 warn.
- validate-internal-links: exit 1, 27 unresolved links, all in local-llm-hardware-guide.ts (not this packet). None in packet 16 files.

## Allow entry (scripts/status-sweep-registry.json)

Acceptable. Scoped to tonfotos-review.ts + id cody-eol-and-price + `US\$ ?59`. US$59 is the Tonfotos Personal price; "Cody" does not occur in the file.

## Qwen4-35B-A3B release

Verified on github.com/QwenLM/Qwen4 (README: "2026-12-04: Qwen4-35B-A3B is now available on Hugging Face Hub"). HF card: Apache 2.0, no SWE-bench score. Ollama qwen4: 37 GB.

## Risk check (EN and DE in full, other locales changed passages)

Risk gate: PASS (all 9 files: CRITICAL 0, HIGH 0)
Refresh integrity: PASS (removed lines are replaced wrong statements, risk fixes or duplicates); copy overlap not checked (no competitor file).

| File | Gate | Score |
|---|---|---|
| tonfotos-review | PASS (1 LOW) | 10/10 |
| stable-diffusion-review | PASS | 10/10 |
| searxng-review | PASS | 10/10 |
| deepseek-vs-qwen-coding-local-2026 | PASS | 10/10 |
| stableswarmui-review | PASS | 10/10 |
| troubleshooting-local-llm-setup | PASS | 10/10 |
| sillytavern-review | PASS | 10/10 |
| best-local-llms-code-review | PASS | 10/10 |
| local-llm-raspberry-pi-5 | PASS | 10/10 |

Pattern audit, not legal advice. Borderline items go to a Medienrecht / Wettbewerbsrecht lawyer before go-live.

## Optional notes (not blocking)

1. LOW, src/lib/power-local-llm/articles/tonfotos-review.ts, data-flow paragraph (all 9 locales): "According to the home page, ... statistics and automatic updates are always on in the Free licence". The automatic-updates condition is stated in the buy page FAQ, not on the home page. Fix: "According to the home and buy pages" / "Laut Start- und Kaufseite" and the same in the other 7 languages.
2. best-local-llms-code-review.ts: dateModified stays 2026-12-11 although two sources say retrieved 2026-12-26 (status file: no full claim re-check).
