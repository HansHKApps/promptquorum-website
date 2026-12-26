
# Check: unit 0, /local-llms/best-ai-coding-assistant-local-llm (26 Dec 2026)

Result: FAIL (one HIGH open, one link regression)

Findings: 13. F0405-F0417 all FIXED against their own wording. Section 0 items a-j done. Section G decision-tree note done (reference removed).

Open:
1. HIGH, new (not in F-list): Sourcegraph Cody reaches end of life on January 31, 2027 (https://sourcegraph.com/blog/sunsetting-cody-future-of-code-intelligence, dated November 9, 2026). All 9 locales still recommend Cody (EN lines 11, 26, 39, 51, 62, 77-80, 146-154, 218-231, 278, 282, 330, 402). The repo already states the date: power-local-llm/articles/sourcegraph-cody-review.ts:225. Add a row to product-status.md.
2. Regression, outbound-link rule: openai-compatible-api link lost its locale prefix at lines 893 (es), 1366 (ar), 2294 (de), 2743 (fr), 3108 (ja), 3473 (zh), 3946 (ko).
3. MEDIUM: JetBrains plugin is not open source (cline/cline README), table and Cline section imply Apache 2.0 for it (EN lines 124, 197; same keys in all locales).

Risk gate: REVIEW. Score 9/10. Per locale (9): CRITICAL 0, HIGH 1 (Cody), MEDIUM 1 (Cline licence), LOW 0. Citations not fetch-verified by the skill flag; main vendor pages fetched in this check. Pattern audit, not legal advice.
Refresh integrity: 1493 removed/replaced lines (script FAIL); removals belong to the audit rewrite, copy overlap not checked.
Checks: check:page-updater exit 0; test:article-skin pass; month drift pass; localized titles pass; local currency ok; internal links pass; tsc no error in the file; check:claims not run (dateModified unchanged).

## Round 2 re-check (commit b26158938, final)

Result: PASS

The three open items are closed in all locales: Cody end of life 2027-01-31 applied (9/9), openai-compatible-api locale prefix restored (8 non-EN blocks with that link; pt has none), Cline JetBrains plugin marked not open source (9/9, table and section). "Tested with" list restored as on main (en es ar pt de fr ja ko; zh had none). F0408: SKIPPED WITH GOOD REASON.

Non-blocking:
- Tense: "until the end date Cody was sold as part of Sourcegraph Enterprise" at lines 217, 662, 1131, 1604, 2051, 2496, 2902, 3263, 3687.
- EN line 62 "Ollama 0.30.8 (latest stable)" is undated (other locales say June 2026); restored as on main, owner's call.
- Owner question: the June 2026 setup-timing test block (en es ar pt fr ja ko on main) stays removed under F0413; it is also a testing claim.

Risk gate: PASS. Score 10/10. Per locale: CRITICAL 0, HIGH 0, MEDIUM 0, LOW 1 (tense), en LOW 2. Pattern audit, not legal advice.
Refresh integrity: script reports removed lines; justified by F0405-F0417 and the Cody fix. Copy overlap not checked.
Checks: check:page-updater exit 0; test:article-skin, month drift, localized titles, internal links pass; tsc no error in the file.
