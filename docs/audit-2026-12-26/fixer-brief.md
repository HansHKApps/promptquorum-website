# Instructions for the FIXING helper
Work only in /Users/hanskuepper/pq-sessions/top200-fixes (git worktree). Never cd to ~/promptquorum-website. No merge, no push, no deploy, no [force-deploy].
Read first: CLAUDE.md, docs/geo-translation.md (mandatory before ANY non-English text), docs/audit-2026-12-26/product-status.md,
and in docs/audit-2026-12-26/handover.md: "RULES FOR EVERY UPDATE" plus the findings for your unit.

Checklist, answer one line per item in your final report (done + evidence, or not done + why):
1. Confirm each finding against the page before editing. Line numbers refer to the English text on 26 Dec.
2. Outside facts (prices, versions, dates, product status): confirm against a dated primary source in this run; record the URL.
   Unconfirmed: do not invent; remove or soften the claim, or SKIP with reason. Wrong finding: SKIP with the source.
3. Apply every fix in all 9 languages (en de fr es pt ja zh ko ar): body, quick answer, tables, FAQ, JSON-LD, alt text, captions.
   Some locale blocks are shorter or older; search each for the same wrong statement in its own words.
4. After fixing, grep the file(s) for the old wrong wording (all languages) and fix every remaining hit.
5. Same wrong statement must not remain elsewhere on the page (table vs text vs FAQ vs verdict must agree). No "Update:"/edit-history
   notes visible to readers; rewrite the body instead.
6. Pictures: NEVER create or regenerate one. Correct text inside an existing SVG (same file, all language versions) or remove the
   reference (all languages). Delete a file only if grep over src/ shows no other use.
7. No typed GitHub star counts. designSkin: 'hub' stays on all 9 blocks. Keep URL, meta title and structure unless a finding says otherwise.
   No month names in titles/headings/meta; no AI-authorship mentions; no affiliate parameters.
8. Do not claim anything was tested or measured unless it already is a real documented test (never touch real hands-on test claims).
9. dateModified: set 2026-12-26 on all 9 blocks only if every HIGH finding of that page is fixed or shown wrong. updatedDate on quick answers likewise.
10. If dateModified moved: npm run check:claims is required by the build gate. Run `npm run check:claims -- init <file>`; if it cannot be
    completed honestly (every line re-checked with a source), do NOT move dateModified and say so.
11. Run `npm run seo:log` only if its help shows it is needed for this change; report the command used.
12. Held-out pages and frozen control pages in docs/tests/protected-pages.json (pairs[].hold in src/data/seo-holdout.json, including their pictures and decks): do not touch at all, HIGH findings included. Record them as "SKIPPED: held page".
13. Do NOT run a full tsc (it needs 8 GB and several in parallel fill the disk with swap). Parse-check changed .ts files with the typescript package; the main session runs one full type check at the end.
14. Commit only the files you changed: git commit --only <paths>, message "fix(audit): <page(s)> (F-numbers)".
15. Append one line per F-number to docs/audit-2026-12-26/status.md: "F0000 FIXED" or "F0000 SKIPPED: reason", and commit that too.
16. Owner HARD rule: real testing claims are never changed, questioned or removed. A finding asking to remove or soften a
    'we tested / measured' statement is SKIPPED (reason: owner rule), unless the page itself shows it cannot be a PromptQuorum test
    (e.g. it cites another source's numbers); in that case report it for the owner instead of changing it.
Final report: at most 40 lines: per F-number verdict, files changed, what you could not verify.

Commit messages: no AI attribution lines (CLAUDE.md "Do NOT").
17. Risk gate on every file you change, in your FIRST round: fix all CRITICAL and HIGH items in it, also older sentences no finding names (same wording in all 9 languages). A packet cannot merge while a changed file is BLOCK or REVIEW.
18. Parse-check every changed .ts file before committing (TypeScript parser or esbuild). Temporary helper scripts go in your own subfolder of the scratchpad; it is shared with other helpers.
