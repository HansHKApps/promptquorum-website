# Proposed changes to docs/PAGE_UPDATER.md (section D) - not applied, needs the owner's approval

Line numbers refer to `docs/PAGE_UPDATER.md` as of 26 Dec 2026 (930 lines, before this diff).

## 1. Diff

Apply from the repo root: save the block to a file, then `git apply <file>` (checked with `git apply --check`).

The diff is text only. It builds on what already exists: `scripts/status-sweep-registry.json` is used as the shared product-status list (rule 1), so `docs/audit-2026-12-26/product-status.md` stays an audit note.

Choices made here that the owner did not specify, to confirm: list file `docs/seo-tracking/top-200.csv`, regenerated when older than 7 days; hardware table `src/lib/shared/price-speed-data.ts`. Neither file exists yet.

```diff
diff --git a/docs/PAGE_UPDATER.md b/docs/PAGE_UPDATER.md
index b307189..ff2fcab 100644
--- a/docs/PAGE_UPDATER.md
+++ b/docs/PAGE_UPDATER.md
@@ -2,6 +2,8 @@
 
 > **UPDATE RULE (owner clarification 2026-11-29):** large updates across many pages run quarterly (January, April, July, October, starting January 2027); the owner starts each round. A page or small set the owner names can be updated at any time. Between rounds, keep existing prices and their dates unless the owner asks for new ones or a price is false or misleading; this overrides any price-check step below. Nothing starts automatically. Full rule: `CLAUDE.md` § UPDATE RULE.
 
+> **Owner note 26 Dec 2026:** refresh quality is not good enough. Top pages were re-dated while discontinued products were still recommended. A refresh is done only when the whole page agrees with itself and with current product status.
+
 ## Purpose
 
 This file governs how content pages are updated. It exists because of a proven failure mode: Claude Code updates the top of a page (lead paragraph, Quick Answer, Key Takeaways) and leaves the rest stale. This produces pages that contradict themselves — "Model X is best" at the top, "use Model Y" in the comparison tables. Google reads the whole page. Users read the whole page. Half-updated pages perform worse than consistently outdated ones, because the internal contradiction signals low editorial quality to both readers and search engines.
@@ -225,11 +227,22 @@ Control-aware read (2026-12-11): the per-page CTR test in `seo-measure.mjs` has
 - Every batched deploy runs `scripts/seo-autolog.mjs` (wired into `.github/workflows/deploy-batched.yml`): it compares the live commit with the new one and logs one pending entry per changed locale page when the title, meta description, seoTitle or FAQs changed. Prose-only edits are not logged. Hand-logged entries are not duplicated. A manual `scripts/deploy.sh` does not run it; run `npm run seo:autolog -- --base <live commit> --write` first.
 - Auto-logged entries start without a baseline. Fill it from GSC history, which holds 16 months: `npm run seo:baseline -- --list` shows the 28-day windows still needed; pull each window with the `gsc` tool (all pages, CSV `url,clicks,impressions,position`), then `npm run seo:baseline -- --export pages.csv --end YYYY-MM-DD --write`. Pages with no impressions in the window stay empty.
 - Follow-up: each change is compared against its baseline at T+28 (days 1-28), T+56 (days 29-56) and T+84 (days 57-84), each its own 28-day window; `--status` shows what is due. Nothing runs these pulls automatically: Claude does them on request (skill `seo-measure-run`).
+- **Top-200 pages (Step 0.2):** log every refresh with `seo:log`, also prose-only ones (auto-log skips them), and compare clicks at T+14 and T+28 (`seo:measure`).
 
 **If no GSC data comes back (after the 28 d -> 90 d -> ladder):** do not ask the operator to paste. Data returned → run the analyses above. Empty → switch to No-GSC mode below and run the FULL refresh process anyway (Steps 1–6 all still run). Never stop the update, and never skip the meta review, because data is missing. Never fabricate query data.
 
 **Owner decisions 2026-12-11:** (1) freshness is the main driver of the gains seen so far (impressions and CTR), not position; the refresh tool does not improve rankings on existing queries by itself. (2) Internal linking across the site is planned as a separate linking project, not done page by page inside refresh runs; in this step only add links where a page genuinely needs one.
 
+### Step 0.2: Top-200 check (MANDATORY before every refresh; owner rule 2026-12-26)
+
+Look the page up in `docs/seo-tracking/top-200.csv`: the top 200 by GSC clicks, last 28 days, all languages merged, with the date of the pull. Regenerate it from GSC if it is older than 7 days. (Step 4.95 keeps its own 90-day ranking for pictures.)
+
+A top-200 page is checked four times before `dateModified` moves; report each check:
+1. **Facts:** every product, model, version, price and date against a dated source (Step 0.6).
+2. **Consistency:** every number or recommendation that appears more than once matches: quick answer, tables, text, FAQ, JSON-LD, pictures (Steps 4, 4.5, 4.8 C).
+3. **Arithmetic:** file size, VRAM and RAM fit; tokens per second against memory bandwidth; multipliers such as "2x faster".
+4. **Second review:** a reviewer who has not seen the first one's notes reads the whole page, title and meta promises against the body, then all 9 languages and pictures. It is a second agent: the cost limit in § UPDATE RULE applies.
+
 ### Step 0.3: Original source check (MANDATORY on every run, after the GSC pull; owner decision 2026-12-24)
 
 **Ask:** *Is there one original page, from one supplier, that is the source of truth for this subject?*
@@ -299,13 +312,16 @@ Later runs, by any skill, **keep a nugget title unless its fact changed.** Never
 
 `docs/tests/protected-pages.json` lists pages with an end date. Until then, do not change their title, description or content, not even in a refresh run. `scripts/check-protected-pages.mjs` enforces it (`npm run check:page-updater`, and `scripts/session.sh finish` refuses the merge). Only a correction of a wrong fact is allowed: record `{ "date", "note" }` under the entry's `corrections`, and report it.
 
-### Step 0.7: Status sweep (MANDATORY when a run adds or touches a status note)
+### Step 0.7: Status sweep (MANDATORY on every run)
 
 Added 2026-12-26 after the 20 Dec Cline/Cursor note left the old names, prices and "maintained" claims in the title, table, matrix, FAQs, setup steps and captions of all 9 locales. A status note ("X renamed / discontinued / closed / joining Y") is only done when the whole file agrees with it.
 
-1. Add or update an entry for every product named in the note in `scripts/status-sweep-registry.json` (old and new name, source URL, `hard` patterns for claims that must not survive, `bare` pattern for the old name).
+The shared product-status list is `scripts/status-sweep-registry.json` (old name, new name, status, date, source). Read it before touching the page; keep no second list.
+
+1. Add or update an entry for every product named in the note, and for every rename or shutdown the run finds (`oldName`, `newName`, `kind`, `since`, `source`, `hard` patterns for claims that must not survive, `bare` pattern for the old name). Then search **all** articles (`git grep -il '<old name>' src/lib`), not only this page: fix statements that are now false, and list protected and SEO-holdout pages instead of editing them (§ Protected pages).
 2. Run `node scripts/status-sweep.mjs <article.ts> --detect` (also part of `npm run check:page-updater`). FAIL lines must be fixed in every locale; `warn` lines are bare old-name mentions to read and fix or accept; `DETECT` lines mean a new status sentence has no registry entry.
 3. A deliberate exception goes into the registry `allow` list with file, id and a reason of 25+ characters. Never skip the check.
+4. Do not move `dateModified` while the script reports a `FAIL` or `DETECT` line.
 
 ### Step 0.6: Re-check every statement already on the page (MANDATORY on every run; owner decision 2026-12-24)
 
@@ -423,12 +439,16 @@ After updating, verify:
 - [ ] The title tag contains words that match the highest-impression GSC queries
 - [ ] `originalSource` is set (Step 0.3). With an original: `nugget` is set (Step 0.4); where the run may change titles, the title carries it as well as the query words, the description gives a second fact and the first screen answers it
 - [ ] Zero-click high-impression queries have been addressed (content gap filled or title/meta improved)
+- [ ] The lead answer starts with the recommendation, not with a warning (a nugget warning follows it, still on the first screen)
+- [ ] No old version number stands beside a newer one as if both were current
 - [ ] If this page links to, or is linked from, a hub/comparison/review page for the same product — run the Step 4.5 Hub-vs-Review Price/Spec Cross-Check below
 
 ### Step 4.4: Volatile Numbers Come From Data (MANDATORY — GEO Rule 49)
 
 Before editing prose for stale counts, run `npm run refresh-app-stars -- --slug=<tiles on this page>` (dry run; use `GITHUB_TOKEN=$(gh auth token)`), then `--write` for tiles that moved. Star counts in the article must be `${st.<lang>('<slug>')}` calls, never typed digits — converting a legacy typed count is part of the refresh, and `node scripts/validate-volatile-numbers.mjs --update-baseline` locks in the lower count. This is what keeps all nine locale blocks, JSON-LD and meta descriptions in agreement without nine separate edits.
 
+**Prices, speeds and software versions** used by more than one page come from one dated table (value, date, source): tool records in `src/lib/power-local-llm/apps/` for tools, `src/lib/shared/price-speed-data.ts` (to be created) for hardware. Until that file holds the value, `git grep` the product and list every page that differs in the report.
+
 ### Step 5: Multi-Language Propagation
 
 > **HARD GATE — `docs/geo-translation.md` (owner rule, restated 2026-10-19).** Before writing ANY non-EN text (a whole article, a new section, or one FAQ), open and read `docs/geo-translation.md` in this session, then apply its per-language table (register, decimals, currency, readTime, never-translate identifiers, schema fidelity, regional-rule test) to every string you author. Hand-writing translations from memory is a protocol violation, not a shortcut — it happened on 2026-10-19 (DeepSeek-R1 refresh) and had to be redone. The Step 6 report MUST carry the `geo-translation:` line; a report without it is incomplete.
@@ -540,6 +560,10 @@ After completing the update, output a section-by-section report:
 ```
 ## Update Report: [page-slug]
 - Risk gate: [PASS n/10 / REVIEW — HIGH items listed below / BLOCK → fixed, re-run PASS]
+- Top-200 (Step 0.2): [no | yes, rank, list date; checks 1-4 with result]
+- Claims checked (Step 0.6): [claim file path; each claim with its source] — no list, no new dateModified
+- Status sweep (Step 0.7): [0 FAIL / DETECT; registry entries added; other pages found]
+- Missed earlier: [none | failure, the step that should have caught it (0.6 / 0.7 / 4) and why it did not]
 - geo-translation: APPLIED — read docs/geo-translation.md this session; per-locale quality table below [or: N/A — no non-EN text authored]
 - Localization currency (R1/R2, whole block): de ok | fr ok | es fallback | ja ok | pt ok | ko ok | zh n/a | ar n/a — paste `validate-local-currency` output [allowlisted: reason]
 - Currency fallbacks: [locale — product — reason] | none
@@ -625,6 +649,8 @@ This report serves as the audit trail for the update and prevents the "I think I
 **Why it fails:** the page reads as self-contradictory. A reader who scrolls past the status note hits statements that directly contradict it. Google reads the whole page and interprets the contradiction as low editorial quality. AI answer engines may extract the contradicting claim rather than the corrected note.
 **Fix:** a refresh that adds or updates a status note must also update every body section that the note renders obsolete. Use the §Batch and Delegated Refresh Runs rule h (Refresh depth) as the standard: check every section heading in the file and decide whether it needs an update. Never treat a status note as a substitute for a body pass.
 
+Never publish a note that the page is behind ("This page's comparison was written before that release"). Work the sourced fact into the body, or reduce it to a neutral factual line.
+
 ### 11. Visible Edit History
 **Wrong:** Leaving text like "an earlier version of this profile cited…", "this figure replaces the earlier untraceable figure in the previous section", or "see previous version for details" in published copy.
 **Why it fails:** these phrases repeat the unverified or incorrect claim, signal editorial unreliability, and persist in JSON-LD and AI-scraped text. A reader — or an AI answer engine — encountering "an earlier version cited X" now knows both the wrong figure X and the correction; the wrong figure is in the indexed content.
@@ -813,6 +839,7 @@ Run this against the **live or locally built HTML** of every locale URL of the p
 - [ ] No placeholder strings anywhere in any locale (`to be added`, `TODO`, `TBD`, `lorem`, empty `relatedReading`, empty section headings)
 - [ ] Every number appears with one value page-wide: grep each figure (VRAM, GB, tok/s, %, prices, counts, context lengths) and confirm tables, prose, Key Takeaways, FAQ, `gammaDescription` and slide deck agree; a figure stated twice with two values is a fail
 - [ ] Every third-party figure carries its provenance label (`developer-reported`, `vendor benchmark`, `measured by PromptQuorum`, `estimate`) — unlabeled figures read as our measurements
+- [ ] "Tested" or "measured" only where a real measurement exists, otherwise labelled an estimate (existing hands-on tests are real: do not change them)
 - [ ] Every "we tested" claim has a methodology block: device, OS/runtime version, model tag + quantization, prompt, run count, date
 - [ ] Sources section links the primary source for every benchmark, price, license and origin claim (model card / release page / store listing / original author); a product page with only shop links and no primary source is a fail
 - [ ] Internal mentions of other frameworks, tools or guides are links (`[name](path)`), and every internal link resolves (no 404, no redirect chain)
```

## 2. Rules 7 to 14: already in PAGE_UPDATER.md?

| Rule | Already there? | Where (line) | What the diff adds |
|---|---|---|---|
| 7 top-200 list and check before every refresh | No | 840 only: top 200 by 90-day clicks, for pictures | Step 0.2 |
| 8 four checks before dateModified moves | Partly | facts 310-325; consistency 413-426, 771-780, 814; second reviewer 667-675 (batches only); arithmetic: nowhere | Step 0.2 |
| 9 one dated table for prices, speeds, versions | Partly | 375, 783 (tool records), 428-430 (star counts). No table for hardware prices or speeds | Step 4.4 note |
| 10 report lists each claim with source; no report, no date | Mostly | 314-325 (claim file, EN block, from 25 Dec); report template 540-575 has no claim line | report line |
| 11 script flags visible editorial notes and old versions beside new | Partly | 302-308 (status sweep, registered products only), 527, 628-631. No script for "written before that release" or for old versions in general | Anti-Pattern 10 text, Step 4 box (manual) |
| 12 lead starts with the recommendation | No | closest: 200 (search intent), 820 (finding in first 150 words) | Step 4 box |
| 13 "tested"/"measured" only with a real measurement | Partly | 278, 815-816, 827 | Step 4.8 C box |
| 14 compare clicks after 14 and 28 days | Partly | 220 (T+14, T+28), 227 (T+28/56/84); 225: auto-log skips prose-only edits | Step 0 bullet |

Two points to decide:

- Rule 12 against lines 276 and 284: nugget titles may lead with a warning. The diff keeps the title rules and only puts the recommendation first in the lead.
- Line 871 area: in `check:page-updater`, `validate-edit-history-phrases.mjs` runs inside a `( ... || true)` group, so it never fails the run. It is not in `prebuild` either.

## 3. Does refresh-question.md answer the four questions?

No. It is 8 lines, mostly shared between the two examples.

| Question | best-local-llms-for-coding | best-local-llm-frontends |
|---|---|---|
| Which refresh steps ran? | Partial: says the 24 Dec date move was an SEO edit. Does not say which steps the 12 Dec run reported ("not checked") | Partial: says the 23 Dec move was a sibling fix. Nothing on the steps of the 12 Dec run; the 23 Oct run is only named |
| Which claims were checked, against what source? | Missing | Missing |
| Which step should have caught it, and why not? | Partial: only that the Step 0.6 gate starts at 25 Dec | Partial: "Step 4 covers model names, manually" |
| What change prevents it? | One shared line (product-status list, site-wide search, build check) | Same line |

Missing, with what the repo shows:

- A clear yes or no to the assumption in the handover. From the repo: confirmed for the date (moved by edits that were not full refresh runs: 7794245f5, 12-12 to 12-24; 5c24ee21c, 12-12 to 12-23), but too narrow, because the full refreshes before them also left the claim in place.
- Step 0.6 did not exist yet: it was added by 5753e2348 on 24 Dec at 22:12, after both date moves (23 Dec; 24 Dec 11:34). The 25 Dec start date is only part of the reason.
- Claims checked on 12 Dec: no claim file exists for either page. The addition logs (`docs/seo-tracking/refresh-additions/<slug>.md`) show what was added (coding: context claim, Laguna notes, Qwen4 note; frontends: versions and dates) but not what was re-checked. No Continue.dev check can be shown.
- Size of the 12 Dec runs (`refresh-size.csv`): coding 226 words added, 49 removed of 8995; frontends 474 added, 79 removed of 7582. The gap columns are empty.
- Which step per example: 0.7 did not exist (added 464102a54, 26 Dec); Step 2 (lines 364-375) asks what changed but reads only the page's own model and benchmark fields and app version drift; Step 4 (lines 415-426) is manual and names models and commands, not discontinued tools; Step 4.5 (lines 773-780) covers linked pages' prices and specs, not product status.
- Current state: `status-sweep.mjs` on both files gives 0 FAIL (bare "Cursor" warnings only).
- Still unknown: the step-by-step reports of the 12 Dec and 23 Oct runs are not in the repo.

## 4. Rule 3 needs a build script (not written)

A large part exists: `scripts/status-sweep.mjs` with its registry. It runs only in `check:page-updater`, on changed files, not in `prebuild` and not in `session.sh finish`.

The build check would need to:

1. Read `scripts/status-sweep-registry.json`; fail on an entry without name, status, date or source.
2. Scan every article file in every cluster, all 9 locales (not only changed files), plus directory tiles and `src/data` or deck HTML that carry article text.
3. Fail if a product with status discontinued is recommended: lead, quick answer, key takeaways, "Best for" labels, table and matrix cells, FAQ answers, setup steps, captions, alt text, title and meta. A dated discontinuation notice alone passes.
4. Fail if a renamed product's old name appears without the new name or a "formerly" marker in that locale (today only a warning).
5. Allow exceptions only through the registry `allow` list (file, id, reason). Protected and held-out pages are reported, not forced to change.
6. Run in `prebuild` once the existing backlog is cleared; until then fail only on new hits against a baseline.
7. Block a moved `dateModified` on a file with open hits (rule 5).
