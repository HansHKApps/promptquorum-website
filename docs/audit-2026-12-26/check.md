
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
