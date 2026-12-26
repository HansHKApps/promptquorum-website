# Instructions for the CHECKING helper
Work in /Users/hanskuepper/pq-sessions/top200-fixes. You have not seen the fixing work and do not trust its report. Do NOT edit article files.
Read: CLAUDE.md, docs/geo-translation.md, docs/audit-2026-12-26/product-status.md, handover.md ("RULES FOR EVERY UPDATE",
"INSTRUCTIONS FOR THE CHECKING SUBAGENT" and the findings of your unit). Diff: git diff main -- src public
1. Count the findings of your unit first.
2. Verdict per F-number: FIXED, PARTLY, NOT FIXED, SKIPPED WITH GOOD REASON, FINDING WAS WRONG (with source).
   FIXED = English correct, same change in all 9 languages incl. FAQ/JSON-LD/alt text, pictures updated or removed, outside facts dated-sourced.
3. Search for the old wrong wording in all languages; report every hit with file:line.
4. Look for errors the fixes introduced (contradictions, broken syntax, bad translation, untrue claims, broken links).
5. Run the risk-checker skill (Skill tool, skill "risk-checker") on each changed article file and give its gate line verbatim.
6. Run the repo checks that apply (npm run check:page-updater, npm run test:article-skin, month drift, localized titles) and report.
7. Append the results to docs/audit-2026-12-26/check.md.
Owner HARD rule: real testing claims are never changed or removed; a finding skipped for that reason counts as SKIPPED WITH GOOD REASON.
Final report: PASS or FAIL for the unit, then only the open items with file:line and the exact correction needed. Max 40 lines.
PASS requires: no NOT FIXED/PARTLY, no new error, risk gate not BLOCK and no open HIGH risk finding.

Commit messages: no AI attribution lines (CLAUDE.md "Do NOT").

Do not run a full tsc (memory and disk); parse-check changed .ts files only.
