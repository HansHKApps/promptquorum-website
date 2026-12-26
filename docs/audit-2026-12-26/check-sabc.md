# Independent check, sections A, B, C (commit b973009bc), 26 Dec 2026

Verdict: **FAIL** (one open item: risk gate BLOCK on one changed file, on German text that predates this commit).
The changes made by the commit itself pass.

## Sections
- A1, A2, A3: already fine (confirmed). A4: FIXED, 9 languages. A5: SKIPPED WITH GOOD REASON (held page).
- B: FIXED. No "written before that release" note remains in src/ or public/ (searched in all 9 languages;
  the remaining "written before" hits are unrelated sentences).
- Qwen4-35B-A3B facts confirmed on 26 Dec: github.com/QwenLM/Qwen4 (news 2026-12-04) and the model card
  (apache-2.0, Mixture of Experts, 35B with 3B activated).
- C: FIXED or already fine; egpu page SKIPPED WITH GOOD REASON (held page). Remaining bare "Cursor" hits are the
  text cursor, ECC agent tables next to a note with the new name, or the held page.

## Guards
- 19 changed article files: none is a held page (pairs[].hold) or a control page. check-protected-pages: pass.
- No testing claim changed. dateModified not moved.
- Parse check: 19/19. validate-internal-links: all resolve. test:article-skin: pass.

## Risk gate (risk-checker: changed passages in all languages, EN+DE summaries and leads; scan used for triage)
- Changed passages, 19 files: PASS. No new legal or testing claim, no locale stronger than EN.
- 18 files: no blocking finding within that scope.
- `src/lib/local-llms/articles/best-local-llm-stack-use-case.ts`: **Risk gate: BLOCK** (R1/R20, German only, older text).

## Exact fixes (German block of best-local-llm-stack-use-case.ts)
- L1337 "stabil, DSGVO-konform und skalierbar." -> "stabil und skalierbar; die Daten bleiben auf Ihrem Server."
- L1421 "DSGVO-konform bei lokaler Datenhaltung." -> "Lokale Datenhaltung; die DSGVO-Pflichten bleiben bestehen."
- L1287 "erfüllt die Anforderungen von DSGVO Art. 28 (Auftragsverarbeitung) und ermöglicht Datensouveränität im DACH-Raum"
  -> "hält die Verarbeitung auf eigener Hardware; ob Ihr Einsatz die DSGVO erfüllt, hängt von Zweck, Daten und Organisation ab."
  Remove the sentence attributing a recommendation to BSI-IT-Grundschutz unless a source is added.
- L1336 and L1407 (FAQ and JSON-LD): replace the "erfüllt DSGVO Art. 28 ... BSI-IT-Grundschutz" sentence with
  "Die Pflichten aus der DSGVO bleiben bestehen; prüfen Sie Rechtsgrundlage, Löschfristen und Zugriffsschutz."
  In L1336 also soften the "Art.-44-Transferrisiko ... eliminiert" clause to "kann entfallen, wenn keine Daten an Dritte übermittelt werden".
- L1337 and L1408: "entspricht (den) BSI-Grundschutz-Empfehlungen" -> "kann Teil eines Konzepts nach BSI-IT-Grundschutz sein".

## Not blocking (older text, found on the way)
- local-llms-with-vscode-cursor.ts: seoTitle still says "Cursor" without "Grok Build" (en L16, de L392, fr L783,
  es L1955, ar L2360, pt L2765, ko L3171). status-sweep fails on it. Add the new name in each.
- best-local-llm-coding-12gb-vram.ts: status-sweep reports "Cursor Pro tier" at the related link in 9 languages;
  the only match is the URL slug cursor-pro-vs-continue-dev (false positive; needs an allow entry).
- Stack page DE lead says "Llama 3" (EN: 3.3) and DE meta says "Juni 2026".
- best-local-coding-models-2026.ts DE lead and meta still say "Mai 2026".
- check:page-updater exits 1 (48 status-sweep items across files changed against origin/main, incl. zed-review.ts,
  which this commit does not touch).

## Round 2 (commit 4e005b10c)

Verdict for sections A, B, C: **PASS**.

- L1287, L1336, L1337, L1407, L1408, L1421 of best-local-llm-stack-use-case.ts: fixed as listed, German only, one file.
  No "DSGVO-konform", "erfüllt ... Art. 28" or "entspricht BSI-Grundschutz" claim left; FAQ and JSON-LD agree on substance.
- Parse check: pass. validate-internal-links: all resolve. File is not a held or control page.
- risk-checker rules re-applied to the final file (changed passages, risk scan): no CRITICAL or HIGH finding.
  **Risk gate: PASS** for this file, same scope as round 1. No open item.
- The "Not blocking" items above are unchanged and still open.
