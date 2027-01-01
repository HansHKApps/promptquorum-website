# PAGE_UPDATER.md — Full-Depth Content Refresh Protocol

> **UPDATE RULE (owner clarification 2026-11-29):** large updates across many pages run quarterly (January, April, July, October, starting January 2027); the owner starts each round. A page or small set the owner names can be updated at any time. Between rounds, keep existing prices and their dates unless the owner asks for new ones or a price is false or misleading; this overrides any price-check step below. Nothing starts automatically. Full rule: `CLAUDE.md` § UPDATE RULE.

> **Owner note 26 Dec 2026:** refresh quality is not good enough. Top pages were re-dated while discontinued products were still recommended. A refresh is done only when the whole page agrees with itself and with current product status.

## Purpose

This file governs how content pages are updated. It exists because of a proven failure mode: Claude Code updates the top of a page (lead paragraph, Quick Answer, Key Takeaways) and leaves the rest stale. This produces pages that contradict themselves — "Model X is best" at the top, "use Model Y" in the comparison tables. Google reads the whole page. Users read the whole page. Half-updated pages perform worse than consistently outdated ones, because the internal contradiction signals low editorial quality to both readers and search engines.

**This protocol applies to every page update, regardless of content type.**

---

## The Core Rule

**Every section of the page that references specific names, versions, numbers, dates, benchmarks, commands, or recommendations MUST be checked and updated in every refresh pass. There are no exceptions. Updating only the top of the page is a failure.**

---

## Freshness Tiers

Every page has a `freshness_tier` field in its article object (these are inline-multilingual `.ts` files under `src/lib/<cluster>/articles/`, not YAML frontmatter — the field lives in the EN block of the article object). This determines how often updates are needed and what kind of update is required.

**Note on field location:** Gate fields like `freshness_tier`, `next_refresh_due`, `last_full_refresh`, `next_seo_review_due`, `last_seo_review`, `dateModified`, `current_models_mentioned`, and `audience` live in the **EN block** of each article. Translated blocks (de/es/fr/ja/zh) typically omit these and start at `theme` — that is by design, not a defect. Read freshness/gate fields from the EN block. (Some older files redundantly repeat `freshness_tier`/`next_refresh_due` in each language block; keep those in sync when present, but the EN block is authoritative.)

| Tier | Refresh Cycle | Trigger | Update Scope |
|------|--------------|---------|--------------|
| `monthly` | Quarterly | New model releases, benchmark shifts, tool updates | Full-depth refresh of all specific references |
| `semi_annual` | March + September | Seasonal review | Full-depth refresh + structural review |
| `annual` | January | Year rollover | Full rewrite or archive decision |
| `evergreen` | Every 24 months | Conceptual accuracy check | Light review — no specific model/tool/version references should exist |

### When to Use `monthly`

Assign `monthly` freshness to pages where:
- The topic has a release cycle shorter than 60 days (e.g., Ollama models, GPU releases, LLM benchmarks)
- Competitors publish fresh content on this topic weekly or monthly
- The page's GSC queries include month names or "latest" or "current" or version numbers
- Falling behind by one release cycle makes the page factually incorrect

Examples: "Best Local LLMs for Coding," "New Ollama Models," "Qwen vs Llama vs Mistral," model comparison pages, GPU recommendation pages, benchmark pages.

### When NOT to Use `monthly`

Do not assign `monthly` to:
- Conceptual explainers ("What is prompt injection?", "What is quantization?")
- Tutorial/how-to pages where steps don't change ("How to install Ollama")
- Legal/compliance content
- Framework methodology pages ("TRACE framework," "Chain-of-thought prompting")

These belong in `evergreen` or `semi_annual`.

### Gate Fields for Monthly Pages

These are fields in the EN block of the article object (illustrative values — the operator/agent fills real values per page at update time; do NOT treat the examples below as current data):

```ts
freshness_tier: 'monthly',
next_refresh_due: '2027-01-01',        // content/facts — quarterly round (Jan / Apr / Jul / Oct)
last_full_refresh: '2026-05-05',
next_seo_review_due: '2027-01-01',     // title/meta/intent — QUARTERLY (Jul 1 / Oct 1 / Jan 1 / Apr 1)
last_seo_review: '2026-04-01',
current_models_mentioned: ['<model>', '<model>', '<model>'],   // e.g. the models the page currently features
current_benchmarks_used: ['<benchmark>', '<benchmark>'],        // e.g. SWE-bench, LiveCodeBench
current_hardware_mentioned: ['<gpu>', '<gpu>', '<apple-silicon>'],
```

### Two Review Types: Facts and SEO (both quarterly)

A `monthly` page has **two review types**. Do not conflate them. Both run in the quarterly rounds; the tier name `monthly` no longer means a 30-day cycle.

| Cadence | Field | Frequency | Scope |
|---------|-------|-----------|-------|
| **Content / facts** | `next_refresh_due` | Quarterly (Jan / Apr / Jul / Oct) | Models, benchmarks, VRAM, ollama commands, ranking order, prices, speed tables — everything in the Type A–E checklists |
| **SEO review** | `next_seo_review_due` | Quarterly, in the same round | Title tag, meta description, OG/Twitter description, H2 intent-alignment to top GSC queries, structural ordering |

**Why two types:** Dated facts age but stay readable until the next quarterly round; false, unsafe or legally risky statements are fixed when found. Title/meta tags are different: every change forces Google to re-crawl and re-evaluate, and the SERP needs weeks to settle a new title. Changing titles monthly creates ranking volatility and destroys any clean read on whether a change helped CTR. A quarter accumulates enough CTR/position data to judge. So title/meta tuning is **scheduled quarterly, not monthly**.

**Rules:**
- The quarterly content refresh is **facts-only**. It does **not** rewrite the title/meta/descriptions.
- **Exception (always allowed):** if a fact refresh makes the title or meta *contradict* the updated body (Anti-Pattern #6), fix it on the spot — a forced correction is not a scheduled SEO change.
- The quarterly SEO review **prefers GSC data** (Step 0) — it is the heaviest consumer of per-page query/CTR/position signal. Without GSC, do NOT skip the review: run the **Data-Free Meta Review** (see Step 0) instead — full field review (length, language, topic match, staleness, completeness) plus judgment optimization across all 9 locale blocks, labeled as data-free in the report. Never invent query data; fields that pass every check get `NO CHANGE`.
- When `next_refresh_due` and `next_seo_review_due` both fall in the same month, do them together: facts first, then meta.
- Set `last_seo_review` to the date a review actually ran, and roll `next_seo_review_due` to the next fixed quarter anchor.
- Quarterly SEO review applies to **`monthly`-tier pages only**. `semi_annual` pages already fold a structural/meta review into their twice-yearly refresh.

---

## Content Type Classification

Different page types have different update patterns. Identify the page type before starting.

### Type A: Model Ranking / Comparison Pages

Examples: "Best Local LLMs for Coding," "Qwen vs Llama vs Mistral," "Best Ollama Models"

**What goes stale:** Model names, benchmark scores, ranking order, ollama commands, VRAM requirements, speed benchmarks, "best for X" recommendations.

**Update checklist:**
- [ ] Lead answer block — correct top pick?
- [ ] Quick Answer box — matches lead?
- [ ] Key Takeaways — all bullets current?
- [ ] Every model section/writeup — still accurate?
- [ ] Every comparison table — rows current, no missing new models?
- [ ] Every "which model for your use case" section — recommendations match new rankings?
- [ ] Every persona/scenario recommendation — consistent with top picks?
- [ ] Every benchmark reference — using current benchmark (not deprecated ones)?
- [ ] Every ollama/CLI command — correct model tags?
- [ ] Every image and alt text — matches current content?
- [ ] FAQ answers — no stale model recommendations?
- [ ] Speed/performance tables — current numbers?
- [ ] "When NOT to use" section — still accurate?
- [ ] Title tag — matches page content?
- [ ] Meta description — matches page content?
- [ ] OG description — matches page content?

### Type B: Hardware / VRAM / GPU Pages

Examples: "How Much VRAM for Local LLMs," "Best GPUs for Local LLMs," "Hardware Guide"

**What goes stale:** GPU models and pricing, VRAM requirements (especially for new architectures like MoE), model-to-GPU mapping tables, price references, speed benchmarks.

**Update checklist:**
- [ ] Lead answer block — VRAM tiers still correct?
- [ ] GPU recommendation tables — include latest GPUs (RTX 50xx, new Apple Silicon)?
- [ ] VRAM formula section — covers MoE models (active vs total parameters)?
- [ ] Model-to-VRAM mapping — includes new model families?
- [ ] Price references — current used/new market prices?
- [ ] Speed benchmarks — measured on current hardware?
- [ ] "Best for X VRAM tier" recommendations — current models?
- [ ] FAQ answers — no stale GPU or model references?

### Type C: Tutorial / How-To Pages

Examples: "How to Install Ollama," "How to Fine-Tune with LoRA," "OpenAI-Compatible API Guide"

**What goes stale:** Version numbers, CLI commands, API endpoints, configuration syntax, prerequisite versions.

**Update checklist:**
- [ ] Version numbers — current release?
- [ ] CLI commands and syntax — still valid?
- [ ] Screenshots or code examples — match current UI/output?
- [ ] Prerequisites — correct versions?
- [ ] Troubleshooting section — known issues still current?
- [ ] Links to external docs — not broken?

### Type D: Conceptual / Evergreen Pages

Examples: "What Are Local LLMs?", "What is Quantization?", "Prompt Injection Explained"

**What goes stale (rarely):** Frontier model references used as examples, benchmark baselines cited for comparison, "as of [date]" statements.

**Update checklist:**
- [ ] Any "as of [date]" references — still accurate?
- [ ] Frontier model comparisons used as examples — current models?
- [ ] Baseline numbers cited — still valid?
- [ ] No fundamental conceptual errors from new research?

### Type E: Tool Comparison / Ecosystem Pages

Examples: "Ollama vs LM Studio," "Best Local LLM Frontends," "One-Click Installers"

**What goes stale:** Tool versions, feature sets, compatibility matrices, supported model counts, API compatibility.

**Update checklist:**
- [ ] Tool versions — current releases?
- [ ] Feature comparison tables — new features added?
- [ ] Supported model counts — current numbers?
- [ ] Compatibility notes — still accurate?
- [ ] "Best for X" recommendations — still valid?
- [ ] New tools entered the market that should be mentioned?

---

## The Full-Depth Refresh Process

### Step 0: Ingest GSC Query Data (MANDATORY FIRST STEP)

**Before touching any content, pull Google Search Console data for the page being updated, automatically, with the `gsc` MCP tool (`mcp__gsc__page_stats`, `mcp__gsc__query`). The operator does not paste anything (owner rule 2026-11-02).** Pulling is not optional. With GSC data, the update is aligned to what real users actually search for. If the tool returns no data (new page, too few impressions), say so and the refresh still runs — in **No-GSC mode**, with the Data-Free Meta Review below replacing the query analyses.

**How to pull (window rule, owner 2026-11-02: 28 days first; if the 28-day pull has no usable data, use 3 months):**
- Exact live URL `https://www.promptquorum.com/<cluster>/<slug>` (no trailing slash, EN unprefixed, other locales `/de|fr|ja|zh|es|pt|ar|ko/...`, never `?lang=`)
- `page_stats`: 28 days, top 20 queries; one parallel call per locale URL for full 9-locale updates. "No usable data" = no rows, or impressions but an empty `top_queries` (Google anonymises low-volume queries per URL), or <500 impressions -> `days: 90`
- Empty `top_queries` ladder: `mcp__gsc__query` dims `[query]` + `page_equals` 28 d -> same 90 d -> dims `[page,query]` + `page_contains:<slug>` 90 d (attribute queries to locales by page key). Say which rung and window was used; also pull country and device
- Show a short table first (clicks, impressions, CTR, position, top queries), print the window dates, mark the last 1-2 days provisional

**Per-locale rule (owner 2026-11-02):** every language is judged on its own queries. Pull each locale URL separately (28 d, then 90 d, then the `[page,query]` + `page_contains` ladder, attributing rows by page key). Enough = at least 3 target queries with a combined 30+ impressions after removing noise (typos, brand misspellings, operator/off-topic queries) → adapt that locale's title, meta, headings, FAQ questions and `targetKeywords` to the words searchers use in that language (never a literal translation of another locale's queries). Not enough → data-free review for that locale, labelled as such; it may borrow intent, not wording. Report one row per locale (window, impressions, clicks, queries visible, target queries kept, decision, fields changed) and log each locale's queries separately.

**What Claude Code must do with this data:**

1. **Identify the top 10-20 queries by impressions** — these are the searches Google is testing this page for. The page content must answer these queries directly.

2. **Flag query-content mismatches** — if a top query asks about a model, tool, or concept that the page doesn't mention or mentions only in passing, that's a gap. Add or expand coverage for that query.

3. **Flag zero-click high-impression queries** — these indicate the page is appearing but not compelling enough to earn clicks. Check if the title tag and meta description directly address these queries. If the query says "ollama vs lm studio vs gpt4all 2026" and the page title doesn't mention these tools, the title needs work. **For a page that competes with an original (Step 0.3), matching the query words is necessary but not enough: the title must also carry the nugget (Step 0.4).**

4. **Check position vs CTR** — queries at position 5-8 with 0% CTR have a title/description problem. Queries at position 10+ with 0% CTR are a ranking problem (content depth or authority). Different fixes needed.

5. **Identify language-specific queries** — if GSC shows queries in German, French, Chinese, or Japanese, check whether the corresponding language version of the page adequately covers those queries. A German query hitting the English page means either the German version is missing, not indexed, or lower quality.

6. **Align recommendations to search intent** — if the top queries are "best X for 8GB RAM" and the page leads with a model requiring 22GB, the page structure is wrong. Put the answer to the highest-impression query closest to the top.

**Example GSC-driven decisions** (illustrative — the model names, dates, and numbers are placeholders showing the *pattern*, not current data):

| GSC Signal | Action |
|-----------|--------|
| Query "ollama update may 2026" — 38 imp, 0 clicks, pos 5.2 | Title/meta must include "May 2026" and "latest" — user wants freshness signal |
| Query "how to choose quantization level" — 24 imp, pos 11.9 | Page ranks poorly for this — either add a section or link to the quantization page |
| Query "lm studio openai compatible api docs" — 22 imp, pos 7.9 | Page mentions LM Studio but doesn't cover API docs — add or link out |
| 10,506 US impressions, 0 clicks | US queries are likely informational/version-check — check if title signals "latest" or "updated" |
| Mobile CTR 3.4% vs Desktop CTR 0.07% | Desktop impressions are low-intent bulk queries — don't optimize for them, focus on mobile-intent queries |

**Run the coverage check on the pulled data (mandatory when GSC data exists):** save the page's queries as a CSV and run

```bash
node scripts/query-coverage.mjs <page-url> --queries-file <gsc-queries.csv> --top=20 [--locales=en,de,...] [--interactive]
```

It grades every query A–D against the title, meta, H1, H2s, lead and FAQ questions, prints the gaps, proposes fix options (title / meta / H2 / FAQ / lead) and, with `--interactive`, records the options you confirm as a fix plan in `docs/seo-tracking/fix-plans/`. Apply the plan in this run, then re-run the script: the Step 4 checkboxes "top 5 queries are answered" and "title contains words from the top queries" are satisfied only when the targeted queries reach grade A. Matching is lexical, so judge synonyms by hand. For a page with an original the script prints `differentiation missing` even when every query is grade A; that line must be cleared (or read `none found`) before the run is done. Tag locale-specific queries (`de:...` or a `locale` CSV column); never translate query wording literally.

**Log the change so it can be measured** (Step 6): `npm run seo:log -- --slug <path> --queries "q1|q2" --position P --impressions N --clicks C --period "<window>" --field ... --old ... --new ...`. Deploys are on demand, so record the live date after shipping with `npm run seo:log -- --mark-deployed --all-pending --date YYYY-MM-DD`. At T+14 and T+28 Claude pulls the numbers itself with the `gsc` tool (`mcp__gsc__query`, `page_equals` per due page; CSV columns `page,clicks,impressions,position` and `query,clicks,impressions,position`; see the automatic measurement paragraph in `/geo-meta-optimizer`), then runs `npm run seo:measure -- --export pages.csv --exported YYYY-MM-DD [--queries-export queries.csv] --write`; `npm run seo:measure -- --status` lists what is due. A change logged without a baseline cannot be measured.

Control-aware read (2026-12-11): the per-page CTR test in `seo-measure.mjs` has no control group, and sitewide CTR fell 24-40% from Oct to Dec 2026 (new low-ranking impressions), so unchanged CTR can show as "declined". Run `npm run seo:split -- --pre pre.csv --post post.csv --from <date> --to <date>` per device to see edited pages next to never-logged control pages split into impressions, CTR and position. Query-level check (2026-12-11, 4 Oct-batch pages): Google showed the refreshed pages for broader head queries. Creative-writing page: queries 1,266 -> 2,522; "uncensored llm" 6 -> 2,315 impressions (79 clicks, pos 7.8). Brand-name head queries add impressions but almost no clicks: "lm studio" 2.9k -> 27.9k impressions, 26 clicks (CTR 0.09%); "open webui" family 3k -> 8.7k impressions, ~20 clicks. When reading an impression-driven lift, check clicks per added impression and flag brand-name head queries. Findings so far: Oct batch gain = impressions (+120-142% vs control +53-67%); Nov batch gain = CTR held/rose (+21-27%) while control CTR fell 24-35%; position did not improve.

**Automatic logging, baselines and the three follow-up checks (2026-12-10/11).**
- Every batched deploy runs `scripts/seo-autolog.mjs` (wired into `.github/workflows/deploy-batched.yml`): it compares the live commit with the new one and logs one pending entry per changed locale page when the title, meta description, seoTitle or FAQs changed. Prose-only edits are not logged. Hand-logged entries are not duplicated. A manual `scripts/deploy.sh` does not run it; run `npm run seo:autolog -- --base <live commit> --write` first.
- Auto-logged entries start without a baseline. Fill it from GSC history, which holds 16 months: `npm run seo:baseline -- --list` shows the 28-day windows still needed; pull each window with the `gsc` tool (all pages, CSV `url,clicks,impressions,position`), then `npm run seo:baseline -- --export pages.csv --end YYYY-MM-DD --write`. Pages with no impressions in the window stay empty.
- Follow-up: each change is compared against its baseline at T+28 (days 1-28), T+56 (days 29-56) and T+84 (days 57-84), each its own 28-day window; `--status` shows what is due. Nothing runs these pulls automatically: Claude does them on request (skill `seo-measure-run`).
- **Top-200 pages (Step 0.2):** log every refresh with `seo:log`, also prose-only ones (auto-log skips them), and compare clicks at T+14 and T+28 (`seo:measure`).

**If no GSC data comes back (after the 28 d -> 90 d -> ladder):** do not ask the operator to paste. Data returned → run the analyses above. Empty → switch to No-GSC mode below and run the FULL refresh process anyway (Steps 1–6 all still run). Never stop the update, and never skip the meta review, because data is missing. Never fabricate query data.

**Owner decisions 2026-12-11:** (1) freshness is the main driver of the gains seen so far (impressions and CTR), not position; the refresh tool does not improve rankings on existing queries by itself. (2) Internal linking across the site is planned as a separate linking project, not done page by page inside refresh runs; in this step only add links where a page genuinely needs one.

### Step 0.2: Top-200 check (MANDATORY before every refresh; owner rule 2026-12-26)

Look the page up in `docs/seo-tracking/top-200.csv`: the top 200 by GSC clicks, last 28 days, all languages merged, with the date of the pull. Regenerate it from GSC if it is older than 7 days. (Step 4.95 keeps its own 90-day ranking for pictures.)

A top-200 page is checked four times before `dateModified` moves; report each check:
1. **Facts:** every product, model, version, price and date against a dated source (Step 0.6).
2. **Consistency:** every number or recommendation that appears more than once matches: quick answer, tables, text, FAQ, JSON-LD, pictures (Steps 4, 4.5, 4.8 C).
3. **Arithmetic:** file size, VRAM and RAM fit; tokens per second against memory bandwidth; multipliers such as "2x faster".
4. **Second review:** a reviewer who has not seen the first one's notes reads the whole page, title and meta promises against the body, then all 9 languages and pictures. It is a second agent: the cost limit in § UPDATE RULE applies.

### Step 0.3: Original source check (MANDATORY on every run, after the GSC pull; owner decision 2026-12-24)

**Ask:** *Is there one original page, from one supplier, that is the source of truth for this subject?*

It covers any page type: app, tool, hardware, model, service, platform, standard, official programme. One supplier's product or project qualifies. A subject with several suppliers, or a general topic, does not.

| Answer | Page kind | Title job |
|---|---|---|
| Yes | Competes with an original | Give a reason to click us instead |
| No (several suppliers or a general topic) | Comparison, overview or guide | Say what the reader can compare or decide (current rules) |

Store it in the EN block of the article: `originalSource: '<URL of the original page>' | 'none'`.

**Why:** when a searcher wants the original, a title that repeats the product name makes our result look like a weaker copy of it. Matching the query words is how we get shown; it is not why anyone clicks us.

### Step 0.4: Positive nugget, the gold nugget (MANDATORY for pages with an original)

**A nugget is a gold nugget (owner definition 2026-12-28): something good that the reader wants to find.** A unique technical feature, the one thing this product does that others in its category do not (it works with small local models, a unique recording feature, runs fully offline on modest hardware), or the use it is best for. It is positive, specific and sourced. It is never a problem, a gap, a missing platform, a warning or an inconsistency in the maker's pages: those are body facts, not nuggets, and never go in the title.

1. Read the original's title, description and first screen. Write down what it leads with. **We do not repeat that.**
2. Look for the strongest positive thing it does not lead with, in this order:
   - a unique technical feature (what only this product does, or does in a way others do not),
   - the named use it is best for ("for small local models", "for meeting recordings", "for old laptops"),
   - a standout capability: recording, speed, offline operation, hardware fit, privacy design,
   - a real advantage in price, licence or free tier,
   - something our page has that theirs cannot: a neutral comparison across our directory.
3. Sources: official docs and README, licence, release notes, issue tracker. A user report is labelled as a report.

**Superlatives need a basis.** "Best X for Y" is allowed as an editorial pick when the page states the criteria (for example price, VRAM, software support). "The only" and measured claims such as "the fastest" are claims about competitors. Use them only when they are verifiable (a comparison table on our page, the directory's own data, or the maker's statement attributed to the maker). Otherwise scope them ("built for small local models, per its docs", "one of the few apps in our directory that ...") or state the feature without the superlative. An unsupported "the only", or a "the best" with no stated criteria, is an R5 risk finding (German UWG): state the criteria or source it before considering removal.

**Limits, requirements, risks and drawbacks** (unsigned installer, missing platform, licence limits, data flows) are researched as before and written into the body ("Before you install" section, with source and date). They are never the nugget and never the title.

**A nugget passes only if all are true:** positive; specific; a unique feature or a named best use; sourced and dated; not led with by the original; worth a click; the maker would be happy to share the page; answered on the first screen.

Store it in the EN block:

```ts
nugget: { angle: '<short positive phrase in the words the title uses>', fact: '<the positive fact>', sourceUrl: '<URL>', readDate: 'YYYY-MM-DD' },
// or
nugget: 'none-found',
```

A price inside a nugget follows the price rules of the run (§ UPDATE RULE at the top).

#### Writing rules for pages with an original

**App reviews** also follow `docs/NAME_SEARCH_TITLES.md` (five research questions, fact file per app, title patterns, "Before you install" section). Protected pages and the title-change table below still apply.

- **Titles are positive (owner rule 2026-12-28).** Lead with the nugget: the unique feature or best use. No "Who Should Not Use", "Skip ... If", "Before You Choose ...: drawback" and no limit or warning as the hook. Drawbacks go into the body with source and date, see `docs/GEO_WRITING_GUIDELINES.md` Rule 2d-bis.
- Say what to use instead, and when the product is the right choice.
- No "hidden", "secret", "scam" or "dangerous" without proof. No claim of testing unless we tested.
- Vary the formula. Choose it from the page's facts, not from the last page written.
- The name stays in the title so it matches the search. The nugget comes with it.
- **The title must pass the reader test of `docs/GEO_WRITING_GUIDELINES.md` Rule 2d-bis (owner rule 2026-12-28, HARD):** positive, plain, not a question, no negative nugget, no finding about how the maker's pages are organised. The nugget is answered in the body and the description, not as a negative H1. Report "H1 reader test: pass" with the H1.
- The description gives a second fact.
- **No nugget: keep the current title. Never manufacture one.**
- Every locale: same fact, natural wording, checked against that language's own queries. Follow `docs/geo-translation.md`.
- The nugget is answered on the first screen. All risk-gate rules (Step 5.7) apply to it: it is a statement about a named product, so it is sourced, dated and attributed.

#### When a title may change

The existing rule stands: **facts-only refreshes do not rewrite titles.**

| Run | What happens |
|---|---|
| Facts-only refresh | Record `originalSource` and the nugget. Change the title only if it now contradicts the page |
| SEO review, new page, or a page the owner names | Apply the nugget to title and description |
| A nugget fact turns false | Correct it at once, in any run |

Later runs, by any skill, **keep a nugget title unless its fact changed.** Never replace it with a generic "<Name> Review: Features, Pricing" title.

#### Protected pages

`docs/tests/protected-pages.json` lists pages with an end date. Until then, do not change their title, description or content, not even in a refresh run. `scripts/check-protected-pages.mjs` enforces it (`npm run check:page-updater`, and `scripts/session.sh finish` refuses the merge). Only a correction of a wrong fact is allowed: record `{ "date", "note" }` under the entry's `corrections`, and report it.

### Step 0.7: Status sweep (MANDATORY on every run)

Added 2026-12-26 after the 20 Dec Cline/Cursor note left the old names, prices and "maintained" claims in the title, table, matrix, FAQs, setup steps and captions of all 9 locales. A status note ("X renamed / discontinued / closed / joining Y") is only done when the whole file agrees with it.

The shared product-status list is `scripts/status-sweep-registry.json` (old name, new name, status, date, source). Read it before touching the page; keep no second list.

1. Add or update an entry for every product named in the note, and for every rename or shutdown the run finds (`oldName`, `newName`, `kind`, `since`, `source`, `hard` patterns for claims that must not survive, `bare` pattern for the old name). Then search **all** articles (`git grep -il '<old name>' src/lib`), not only this page: fix statements that are now false, and list protected and SEO-holdout pages instead of editing them (§ Protected pages).
2. Run `node scripts/status-sweep.mjs <article.ts> --detect` (also part of `npm run check:page-updater`). FAIL lines must be fixed in every locale; `warn` lines are bare old-name mentions to read and fix or accept; `DETECT` lines mean a new status sentence has no registry entry.
3. A deliberate exception goes into the registry `allow` list with file, id and a reason of 25+ characters. Never skip the check.
4. Do not move `dateModified` while the script reports a `FAIL` or `DETECT` line.

### Step 0.6: Re-check every statement already on the page (MANDATORY on every run; owner decision 2026-12-24)

A refresh that only adds what is new leaves old errors standing under a new date. This happened on `pocketpal-ai-review`: "not a funded company", written on 2026-09-05 from an outdated setup guide, survived the 2026-12-12 refresh although the App Store seller is a company.

1. `npm run check:claims -- init <article>` writes `docs/seo-tracking/claim-checks/<cluster>--<slug>.md` with every checkable sentence and table cell of the EN block. Do not delete lines by hand.
2. Read a primary source in this run for each line and record its URL and the result: `confirmed`, `changed` (the line holds the new text), `removed`, or `opinion` (our own judgement; the script refuses it for lines with numbers, prices, licences, publishers, accounts or data handling).
3. A date already on the page, an earlier report or an earlier claim file is not evidence.
4. A statement that something is *not* so ("no account", "not a company") needs a source that says so, not the absence of one.
5. A document that calls itself outdated or unfinished is not a source. For who publishes an app, read the store seller field, the privacy policy and the imprint.
6. Review pages also need a `Publisher: <name> | <url>` line.
7. A changed or removed statement is changed or removed in all 9 locales, and in the directory tile if the tile says the same.
8. Fill in `Checked: <today>` last. A run that only changed figures may write `Mode: number-only` instead (no table); the script refuses it if words changed.

This applies to updates of any article, new or old. The first publication (dateModified = publishDate) is not an update and needs no claim file; the article's first update does.

`npm run check:page-updater`, the build and `scripts/session.sh finish` fail while a refreshed article (dateModified from 2026-12-25) has an open line. **If you do not re-check the statements, do not move `dateModified`.**

### Step 0.5: Competitor Gap Check (MANDATORY when GSC data exists; owner decision 2026-12-11)

**Why:** a same-query test on 28 refreshed pages against 84 untouched pages (desktop, 4 Sep-8 Oct vs 13 Nov-10 Dec 2026) showed no proven position gain: refreshed pages stayed flat, untouched pages slipped. Step 0 widens query coverage (more impressions); nothing in the protocol looked at who ranks above the page. This step does.

**Which queries:** from the Step 0 pull, take queries with average position 4 to 15 and at least 50 impressions in the window, max 3 per page (highest impressions first). Skip brand-name head queries, typos and operator/off-topic queries. Skip queries already at position 1 to 3.

**Brand-name queries are not ignored:** they are handled by Steps 0.3 and 0.4. On a page that competes with an original, do not copy the angle of the top results for them.

**What to do, per selected query (WebSearch, then WebFetch of the top 3 results; max 3 queries x 3 pages per page):**
1. Open the pages ranking 1 to 3 for the query. Note which sub-topics, questions, tables, examples, numbers, tools and sources they cover.
2. List what they cover that the page does not (the gap). Do not copy text; take the topics and structure only, then write it from primary sources in the site's own words (GEO rules, copyright rules apply).
3. Add the missing sections, table rows, FAQ entries or examples to the page, and add internal links to the page from 2 to 3 related pages (and from the page to related pages) using the query's wording as anchor text.
4. Record in the Step 6 report: query, position, impressions, the 3 competitor URLs, the gap found, what was added. A query with no real gap is reported as "no gap", never filled with filler.
5. **Record it in the measurement (owner rule 2026-12-24, MANDATORY).** The result of this step goes into the same row as the size record (`docs/seo-tracking/refresh-size.csv`, see the Size record rule in Step 6) with `--gap-status`, `--gap-queries`, `--gap-items` and `--gap-note`, so the rule can be compared with words added/removed and later clicks and positions. `--gap-status added` = a real gap was found and content added; `no_gap` = the check ran and found nothing; `not_run` = no query at position 4 to 15 with 50+ impressions; `no_gsc` = data-free review mode. Blank in the CSV means the row was recorded before this field existed (unknown). The per-query detail (query, position, impressions, 3 competitor URLs, gap, what was added) stays in the Step 6 report.

**Measure it (tool: `npm run seo:qpos -- --pre pre.csv --post post.csv --from <date> --to <date>`, added 2026-12-11):** pull `[page,query]` rows per window and device with the gsc tool (slices until row_count < row_limit), then run it; it prints same-query position change for edited vs never-logged control pages with a bootstrap range. Also log the page with `seo:log` as usual, then compare same-query position against never-edited control pages at T+28/T+56 (fixed pre-window impression weights, queries present in both windows with at least 5 impressions before). Position per query is the success measure of this step, not page-level impressions.

#### No-GSC mode: the Data-Free Meta Review

**Steps 0.3 and 0.4 run here too: they need no GSC data.**

When no GSC data exists, review the meta fields against the page itself instead of query data. Intent proxy = the page's own content + web research + the freshness tier. For **every locale block** (en, de, fr, ja, zh, es, pt, ar, ko), check and fix:

1. **Length** — title/meta within per-locale limits (incl. CJK counts for ja/zh; use the limits in `/geo-meta-optimizer`).
2. **Language** — every field in its block's own language; no English leakage into non-EN blocks. For titles (`title`, `seoTitle`, and the hub/meta/page titles in `src/translations.ts`) run `npm run validate-localized-titles:changed` (flags non-EN titles identical to EN, and ja/zh/ko/ar titles without local script or with untranslated English phrases; fails only on violations new against `origin/main`). `npm run validate-localized-titles` lists the backlog. Descriptions and body text are not covered: re-read them. The same check runs strictly in `prebuild`, and `scripts/session.sh finish` blocks a merge that adds an untranslated title. Intentional per-file phrases go in `FILE_ALLOWED` in the script. `validate-meta-budgets` only checks length and does not read `src/translations.ts`, so it is not a language check.
3. **Topic match** — title/meta/OG reflect the page's actual current content and top recommendation; no contradiction with the body (Anti-Pattern #6, applied per-locale).
4. **Staleness** — no superseded model names/versions vs `current_models_mentioned`.
5. **Site rules** — no month names in trailing-stamp position; year where the tier requires it; `| PromptQuorum` suffix only on titles ≤45 chars; no marketing superlatives.
6. **Completeness** — no missing meta/OG description in any locale block; FAQ schema matches visible content.
7. **Judgment optimization** — after defects are fixed, weak-but-not-wrong titles/metas MAY be improved by best judgment; fields that pass all checks get `NO CHANGE`.

Label the run `GSC data: NONE — data-free review mode` in the Step 6 report, with a reason on every meta change, so a later GSC-backed review can re-evaluate. The full checklist with report templates lives in the `/updater` skill (Step 0-ALT).

### Step 1: Read the Entire Page First

Before changing anything, read the full page top to bottom. Note every specific reference (model names, benchmarks, commands, numbers, dates). This prevents the shallow-update failure where only the top gets refreshed.

### Step 2: Identify What Changed Since Last Refresh

Check the `current_models_mentioned` and `current_benchmarks_used` frontmatter fields against current reality. List:
- New models released since last refresh
- Models that have been superseded
- Benchmarks that are now considered outdated
- Hardware that has been released or discontinued
- Pricing that has shifted

Cross-reference this with the GSC data from Step 0: are any of the new/superseded items appearing in user queries? If users are already searching for Qwen 3.6 and the page still features Qwen 2.5, that's a priority fix.

**For a FeatureAppPost or any page whose subject is an individual tool tracked in `src/lib/power-local-llm/apps/*.ts`:** check `npm run check-app-versions`'s output (`APP_VERSION_DRIFT_REPORT.md`, gitignored/generated — re-run it if stale) for that tool's slug. A `DRIFT` row means the tool's real current version has moved past `pqReview.version` — treat this exactly like a superseded model, and run this page through the full Type E checklist, not just a version-string bump. A `NEEDS_AGENT_CHECK` row means the tool has no public GitHub repo to auto-check — WebFetch its official site/changelog to confirm the current version before treating the page as up to date. See the `feature-app-post` skill's "Version accuracy" check for the field contract (`pqReview.version`/`.date`/`.versionSourceUrl`) and the real incident (a Cherry Studio maker flagging a review written against a superseded major version) that motivated it.

**App languages and smallest LLM (owner decision 2027-01-01, MANDATORY on every app update).** For any page about a tool in `src/lib/power-local-llm/apps/*.ts`, follow `CLAUDE.md` § App languages and smallest LLM and fill `menuLanguages`, `processingLanguages` (where relevant) and `smallestLlm` on the tile, each with `sourceUrl` and `readDate`, from official sources only. Report in Step 6: menu languages DONE / NOT STATED; processing languages DONE / NOT STATED / NOT APPLICABLE; smallest LLM DONE / NOT STATED / NOT APPLICABLE. NOT STATED languages leave the field empty; a smallest LLM the maker does not state is recorded as `basis: 'not-stated'`. This applies to apps being updated only: no backfill, no batch job.

### Step 2.5: "Nothing to Update" Gate (two-pass rule + Freshness Expansion Block)

**"Nothing to update" is never the end of a run.** `dateModified` may only move when readers see different information (Anti-Pattern #8) — so a no-change verdict must either be disproven by a deeper look, or converted into real new content that earns the fresh date. The site strategy requires visible freshness; a page stuck on a historic "Last updated" date is its own defect.

**When Steps 1–2 find zero content changes, run a mandatory second, much more detailed pass:**

1. Sentence-level re-read of **every locale block** (all 9 languages), not just EN — non-EN blocks frequently lag EN, sometimes by a whole article version. Compare section key sets per locale.
2. Web research from angles the first pass didn't take: adjacent models/tools competitors now cover, new user questions, regulatory/pricing changes, newer benchmarks, broken or superseded external links and sources.
3. The Data-Free Meta Review checks (Step 0) on title/meta/OG/FAQ schema in all locales — a meta defect counts as "something to update."
4. Structural sweep: FAQ schema vs visible content, internal links, Sources freshness, comparison tables missing new entrants.

**If pass 2 finds anything** → continue with Steps 3–6 normally; `dateModified` updates legitimately.

**If pass 2 still finds nothing → add a Freshness Expansion Block:** author ONE substantial new section that adds real reader value — e.g. a new FAQ cluster (3–5 q/a), a "common mistakes" section, a new use-case/persona section, troubleshooting, or a new comparison angle. It must be grounded in the pass-2 research (factual, sourced — never invented facts or filler), GEO-compliant, meaningfully sized (~150–300 words EN or 3–5 FAQ entries), tier-safe (no model names/years on `evergreen` pages), and translated to **all 9 locales** before the run counts as done. Then — and only then — update the top-level `dateModified` and roll `next_refresh_due`.

**Repeat-run guard:** maximum one expansion block per refresh. If the same page hits this gate on two consecutive refreshes, add the block but also recommend a tier downgrade (e.g. `monthly` → `semi_annual`) — a page with repeatedly nothing real to update is in too fast a tier.

Full templates and the detailed checklist live in the `/updater` skill (Step 4.7).

### Step 3: Update Top-Down, But Do Not Stop

Update the page in reading order:
1. Title tag
2. Meta description and OG/Twitter descriptions
3. Lead answer block (bolded first paragraph)
4. Quick Answer box (if present)
5. Key Takeaways section
6. Each body section, in order
7. Every comparison table
8. Every recommendation/persona section
9. Every FAQ answer
10. Image alt texts
11. Related Reading links (ensure they point to updated pages)
12. Sources section
13. Frontmatter (`dateModified`, `current_models_mentioned`, `next_refresh_due`)

### Step 4: Consistency Check

After updating, verify:
- [ ] The title tag matches the page's actual top recommendation
- [ ] The lead paragraph and every recommendation section name the same models
- [ ] No section recommends a model that another section says is outdated
- [ ] All ollama commands use current model tags
- [ ] The TOC anchor IDs match the actual section headings (no orphaned anchors from renamed sections)
- [ ] Benchmark references are consistent (don't use HumanEval in one table and SWE-bench in another without explanation)
- [ ] The top 5 GSC queries by impressions are directly answered by the page content
- [ ] The title tag contains words that match the highest-impression GSC queries
- [ ] `originalSource` is set (Step 0.3). With an original: `nugget` is set (Step 0.4); where the run may change titles, the title carries it as well as the query words, the description gives a second fact and the first screen answers it
- [ ] Zero-click high-impression queries have been addressed (content gap filled or title/meta improved)
- [ ] The lead answer starts with the recommendation, not with a warning (a nugget warning follows it, still on the first screen)
- [ ] No old version number stands beside a newer one as if both were current
- [ ] If this page links to, or is linked from, a hub/comparison/review page for the same product — run the Step 4.5 Hub-vs-Review Price/Spec Cross-Check below

### Step 4.4: Volatile Numbers Come From Data (MANDATORY — GEO Rule 49)

Before editing prose for stale counts, run `npm run refresh-app-stars -- --slug=<tiles on this page>` (dry run; use `GITHUB_TOKEN=$(gh auth token)`), then `--write` for tiles that moved. Star counts in the article must be `${st.<lang>('<slug>')}` calls, never typed digits — converting a legacy typed count is part of the refresh, and `node scripts/validate-volatile-numbers.mjs --update-baseline` locks in the lower count. This is what keeps all nine locale blocks, JSON-LD and meta descriptions in agreement without nine separate edits.

**Prices, speeds and software versions** used by more than one page come from one dated table (value, date, source): tool records in `src/lib/power-local-llm/apps/` for tools, `src/lib/shared/price-speed-data.ts` (to be created) for hardware. Until that file holds the value, `git grep` the product and list every page that differs in the report.

### Step 5: Multi-Language Propagation

> **HARD GATE — `docs/geo-translation.md` (owner rule, restated 2026-10-19).** Before writing ANY non-EN text (a whole article, a new section, or one FAQ), open and read `docs/geo-translation.md` in this session, then apply its per-language table (register, decimals, currency, readTime, never-translate identifiers, schema fidelity, regional-rule test) to every string you author. Hand-writing translations from memory is a protocol violation, not a shortcut — it happened on 2026-10-19 (DeepSeek-R1 refresh) and had to be redone. The Step 6 report MUST carry the `geo-translation:` line; a report without it is incomplete.

After the English (EN) page is finalized, propagate changes to all active non-English language versions. The active set is **9 languages total** (EN + 8):
- DE (German)
- ES (Spanish)
- FR (French)
- JA (Japanese)
- ZH (Chinese)
- PT (Brazilian Portuguese)
- AR (Arabic)
- KO (Korean)

**Note on `pt` and `ar`:** An earlier version of this doc marked `pt`/`ar` as "reserved, no content yet" — that is stale. As of this writing, `pt`/`ar`/`ko` blocks exist for effectively every article across every cluster (local-llms, prompt-bites, power-local-llm, smart-home, balcony-solar: 100%; prompt-engineering: 78/81 for pt/ar, 81/81 for ko) — verified directly against the repo, not assumed. Treat them as fully active languages requiring the same propagation and parity work as DE/ES/FR/JA/ZH. The one exception: a specific new article that genuinely has no pt/ar/ko block yet is a separate "author this language" task (see Step 5.5 rule 5), not evidence that the language itself is reserved.

When working with `pt`, it MUST be **Brazilian Portuguese** (pt-BR — você form, BR vocabulary such as *arquivo*/*tela*/*gerenciar*, LGPD/ANPD for compliance, hreflang and schema.inLanguage = `pt-BR`), never European Portuguese. `ar` is **RTL** and must keep Latin technical terms LTR.

**Language update rules:**
- Model names, benchmark names, ollama commands, and VRAM numbers are language-independent — copy exactly
- Translate updated prose sections following the **geo-translation** guide (the authoritative per-language localization spec)
- Do NOT re-translate unchanged sections — only translate what actually changed. **Two exceptions, checked across the whole locale block on every run (owner rule 2026-12-22): prices (R1/R2) and the ja/ko local example (R3), below.**
- Update `dateModified` in all language versions
- Regional context sections (EU/GDPR, France/CNIL, Japan/METI, China Data Security Law, Brazil/LGPD, Gulf/PDPL) may need language-specific updates — apply only where the article is fundamentally about compliance or data governance

#### Localization minimum (R1-R6, owner rule 2026-12-22, HARD)

Full text and the research sources: `docs/geo-translation.md` (*Currency Localization*, *Local Example for ja and ko*, *Report Lines*). Where this differs from an older line in this file, this wins. Do these in every run that touches an article, in this order:

1. **Count the dollar prices in the EN block** (`grep -c '\$[0-9]'` on the block). No price → currency is `n/a` for all locales, go to step 4.
2. **R1/R2 Currency, whole block, every cluster.** For `de`, `fr`, `es`, `ja`, `pt` and **`ko`**, read the **entire** locale block, unchanged sections included, and make every retail or hardware price a **researched local retail price** in that locale's currency (de/fr/es EUR, ja JPY, pt BRL, ko KRW) — never a converted rate. `zh`, `ar` and `en` stay USD. Vendor prices billed only in USD (SaaS plans, API prices) stay USD; if the article has only those, add it to `scripts/local-currency-allowlist.json` with a reason. If no local price can be verified, keep USD and add the canonical fallback note from `docs/geo-translation.md`, and list the product in the report.
   - If the owner's price hold (UPDATE RULE) is on, do not research new prices: use the fallback note and list the page for the next quarterly round.
3. **R3 Local example for `ja` and `ko`.** Adapt at least one existing example, FAQ answer or paragraph in each of the two blocks to that market (local shop, app-store price, language behaviour, local tool). No new sections or fields, no invented facts, name the source in the report; nothing verifiable → `local-example: none found`.
4. **R5 Shop links.** Keep links on the country-routing path (`/go/<offer>`). Never hard-code a national shop in place of a routed link.
5. **R4 Law:** unchanged. Local law goes only into compliance and data-governance articles.
6. **Run the check:** `node scripts/validate-local-currency.mjs src/lib/<cluster>/articles/<slug>.ts --strict` must exit 0. It prints the per-locale `currency:` lines for the report. `npm run check:page-updater` runs it for every changed article. `npm run local-currency:backlog` lists the articles still open (add `--clicks <gsc-pages.csv>` to order by clicks; SEO holdout pages are skipped).
7. **Report the R6 lines** in Step 6. A report without them is incomplete.

### Step 5.5: Structural Parity Across Languages (MANDATORY — fix, don't just flag)

If, at any point during the refresh, a language block is found to be missing sections, tables, FAQ entries, or other structural content that the EN (or another fuller) block has, **this is not a note for a follow-up pass — it must be fixed in the same update.** Do not report a structural gap as "found, not fixed" and move on.

**Rule:** When a page update reveals that DE/ES/FR/JA/ZH/PT/AR/KO blocks are missing sections (e.g. `benchmarkTable`, `methodology`, `vramGuide`, `decisionMatrix`, `softwareCompat`, `powerAndCooling`) or have fewer FAQ entries than the most complete language block, bring every active language up to parity as part of that same page update:

1. Treat the fullest existing block (usually EN) as the structural source of truth for that page.
2. For each active language missing a section, author it via the **geo-translation** guide (do not machine-translate verbatim — localize per the guide's per-language rules, e.g. pt-BR vocabulary, RTL handling for ar, local currency per R1).
3. Bring FAQ counts up to match — if EN has 7 FAQs and DE has 4, add the missing 3 FAQ entries to DE (translated/localized, not stubbed).
4. Re-run Step 4 (Consistency Check) and the Verification Command against every language block, not just EN, once parity is restored.
5. Only skip a language if it is explicitly reserved/unauthored per the current active-language list in this file and `CLAUDE.md` — do not fabricate content for a language that has no content at all yet; that is a separate "author this language" task, not a parity fix.
6. Report the fix in the Step 6 report (see `Structural parity` line below) — do not report it as a deferred finding.

**Why:** A structural gap between languages is the same failure class as a shallow content update (Anti-Pattern #1) — it leaves some language versions contradicting or underserving readers relative to others, and non-EN pages rank independently, so an incomplete DE/FR/JA/ZH page underperforms silently. "Found but not fixed" defeats the purpose of running the page updater at all.

### Step 5.7: Legal & Reputational Risk Gate (MANDATORY — every page-updater run)

After Steps 5 and 5.5 have left every locale block final, and before writing the Step 6 report, run the `risk-checker` skill on the updated file:

```
/risk-checker src/lib/<cluster>/articles/<slug>.ts
```

**Run it for real (owner rule 2026-11-03, HARD):** invoke the skill with the Skill tool (`risk-checker`, argument = the article path) — in subagents too. A hand-applied rubric, a grep pass or `npm run risk:scan` is not the gate and must not be reported as one; "PASS (manual)" is a failed run. Paste the skill's `Risk gate:` line and score into the Update Report. If the skill cannot be invoked, the run is INCOMPLETE and the page is not marked done or shipped. Any text edit after the run (even a first-screen trim) re-opens the gate for that file.

It is read-only, needs no GSC data, and covers all locale blocks in one run (`~/.claude/skills/risk-checker/SKILL.md`; full rule text in `docs/GEO_WRITING_GUIDELINES.md` Rule 35b).

**Gate rule:**
- `BLOCK` (any CRITICAL finding) → fix the flagged sentences in every affected locale, re-run, and only then write the report. A page with a CRITICAL finding does not ship.
- `REVIEW` (HIGH findings, no CRITICAL) → fix what a source can fix in this pass, then a disclaimer, then a hedge (answer-first rule below); list the rest verbatim under the `Risk gate` line of the Step 6 report so the operator can decide. Never drop them silently.
- `PASS` → record the score line in the report.

**Answer-first rule (owner rule 2026-12-30, HARD). A fix may remove or correct a false claim, never the page's answer.**

1. The first sentence of the lead answers the title's question. Caveats go below it, not in front of it and not instead of it.
2. Unsupported claim: first replace it with a sourced one (primary source, dated, or labelled "estimate"). Hedge or delete only when no source can be found. List every such case in the report: locale, old sentence, new sentence, why no source.
3. A disclaimer goes in a note below the answer. It does not rewrite the answer sentence.
4. Never turn an answering title, H2, lead or FAQ answer into a question, a negative or "it depends".
5. Before the run is done, compare title, lead and headings before and after in every locale, and report each one that got weaker (`Answer check: no weakening` or the list).

A `CRITICAL` finding is still fixed before shipping. If the only safe fix weakens the answer, choose the next sourced answer and say so in the report.

**Why:** a refresh changes exactly the things that create liability — numbers, model names, recommendations, compliance framing — and Step 5 propagation is where a hedged EN sentence becomes an absolute DE/FR/JA one. The June 2026 legal review (`docs/german-legal-review.md`) found seven Abmahnung-grade sentences that all entered the site through refresh and translation passes. "Updated but not risk-checked" is the same failure class as Anti-Pattern #1.

**Refresh integrity check (owner decision 2026-12-11, mandatory for every run that applies Step 0.5; run it right BEFORE the risk-checker).** The risk-checker reads legal and reputational wording only; it does not see what a refresh removed, what it added, or whether added text came from a competitor page. Because the owner does not read the added content, this check is the guard:

```
npm run check:refresh-integrity -- src/lib/<cluster>/articles/<slug>.ts --base <commit before the run> --competitor <saved-competitor-text-1> --competitor <text-2> --competitor <text-3> --log
```

- **Removed or replaced text = FAIL.** A competitor-gap refresh only adds sections, rows, FAQ entries and examples; it never removes or rewrites what already ranks. Each removed line is justified in the Step 6 report (for example a risk-checker fix or a verified-wrong fact) or restored.
- **Copy overlap = FAIL.** During Step 0.5, save each competitor page's text to a scratch file; any 8+ consecutive words shared with added text must be rewritten from primary sources.
- **Additions log.** `--log` appends every new text line to `docs/seo-tracking/refresh-additions/<slug>.md`, so a page that later drops in position can be inspected for what it gained.
- **Size record (owner rule 2026-12-19, MANDATORY).** After the refresh is committed and before it is merged, run `python3 scripts/refresh-size-record.py <batch> <page-url> origin/main HEAD <clicks-28d-before>` and commit `docs/seo-tracking/refresh-size.csv`. Add the competitor-gap result of Step 0.5 to the same call: `--gap-status added|no_gap|not_run|no_gsc --gap-queries N --gap-items N --gap-note "query list"` (owner rule 2026-12-24; a row without it is incomplete). It stores words added and removed per page, so the level of update can be compared with later clicks. Read the figures from that file; do not recalculate them.
- Report the result line in Step 6 next to `Risk gate`. Any later text edit re-opens both checks.

#### Risk patterns the independent reviews actually found (2026-11-20)

The table below lists patterns that survived writing and translation passes and were only caught by independent review. Use it as a secondary checklist during the risk-checker run and when reviewing each other's work.

| Pattern | Fix |
|---|---|
| "certified" vs "compliant" vs "designed-to-meet" for third-party products | Attribute to vendor, name the source URL — never state certification facts as your own finding |
| Ownership / manufacturing / insolvency / listing claims about named companies | Dated primary source or explicit hedge ("as reported by…"); apply the same hedge on every sibling page (grep the cluster) |
| Privacy absolutes ("nothing leaves your device", "fully offline", "completely private") | Replace with mechanism wording ("prompts are sent to the model on your own machine, not to a cloud provider") |
| Unsourced numbers and prices | Add date + source, or remove — never keep a bare number whose provenance is unknown |
| Circular citations (a PromptQuorum page cited as the source for a claim on another PromptQuorum page) | Use the primary source the page cited, not the page itself |
| Month-snapshot dates ("as of November 2026", "checked November 2026") in body prose | Use `dateModified` + the "Last updated" badge; remove inline month stamps from body text — `validate-edit-history-phrases.mjs` catches these |
| Superlatives without source ("first to market", "only solution", "best in class", "market leader") | Attribute to the source that made the claim, with URL — or remove |
| Quotes altered inside quotation marks | Use verbatim text; use [bracketed interpolations] only, never paraphrase inside `"…"` |
| Images and SVGs carrying text nobody reviewed | Grep `alt` attributes; for SVG files grep the file for visible `<text>` or `<tspan>` content |
| Personal email addresses in public copy | Use the Impressum role address (`hello@promptquorum.com`) — never a personal address |
| Legal or electrical topics without inline disclaimer in every locale | Add `{ type: 'note', text: 'not legal or electrical advice…' }` in all 9 locales; `ar` and `ko` receive no `FactsDisclaimer` automatically — author it manually |
| Comparison page about a named third party | All comparative statements must be attributed, dated, and neutral; include at least one criterion where the other party is a better fit |
| Unverified product self-claims (account required, analytics opt-in, checksums, build reproducibility) | Verify against the project's own repo or official site before stating — never rely on the product's marketing copy alone |

### Step 6: Report What Was Updated

After completing the update, output a section-by-section report:

```
## Update Report: [page-slug]

- App pages: menu languages [DONE / NOT STATED] · processing languages [DONE / NOT STATED / NOT APPLICABLE] · smallest LLM [DONE / NOT STATED / NOT APPLICABLE] (source URL + read date)
- Risk gate: [PASS n/10 / REVIEW — HIGH items listed below / BLOCK → fixed, re-run PASS]
- Top-200 (Step 0.2): [no | yes, rank, list date; checks 1-4 with result]
- Claims checked (Step 0.6): [claim file path; each claim with its source] — no list, no new dateModified
- Status sweep (Step 0.7): [0 FAIL / DETECT; registry entries added; other pages found]
- Missed earlier: [none | failure, the step that should have caught it (0.6 / 0.7 / 4) and why it did not]
- geo-translation: APPLIED — read docs/geo-translation.md this session; per-locale quality table below [or: N/A — no non-EN text authored]
- Localization currency (R1/R2, whole block): de ok | fr ok | es fallback | ja ok | pt ok | ko ok | zh n/a | ar n/a — paste `validate-local-currency` output [allowlisted: reason]
- Currency fallbacks: [locale — product — reason] | none
- Localization local-example (R3): ja added | present | none found; ko added | present | none found — source for each "added"
- GSC data reviewed: [date range], [X] queries, [Y] impressions, [Z] clicks
- Original source (Step 0.3): [URL | none]
- Original leads with: [its title, description, first screen | n/a]
- Nugget (Step 0.4): [angle — fact | none-found | n/a]; source: [URL, read date]
- Title: old "[…]" → new "[… | unchanged, with reason]"
- Protected page corrections: [date and note | none]
- Top GSC query gaps addressed: [list queries that were missing from content]
- Query coverage: [n] of [m] top queries at grade A before → [n'] after (`scripts/query-coverage.mjs`); fix plan: [path or N/A — no GSC data]
- Logged: seo:log entry [id] with --queries and baseline; deploy date pending/recorded
- Title tag: UPDATED (was "X", now "Y") — aligned to top query: "[query]"
- Meta description: UPDATED — now addresses: "[top query]"
- Lead answer block: UPDATED — new top pick: [model]
- Key Takeaways: UPDATED — 3 of 5 bullets changed
- Section "Benchmark Table": UPDATED — added 2 new models, removed 1
- Section "Persona Recommendations": UPDATED — all 5 personas refreshed
- Section "FAQ": UPDATED — 2 of 8 answers changed
- Section "Common Mistakes": NO CHANGE — still accurate
- TOC anchors: FIXED — 2 mismatched IDs corrected
- Frontmatter: UPDATED — dateModified, current_models_mentioned, next_refresh_due
- Structural parity: FIXED — [DE, FR, JA, ZH] were missing [benchmarkTable, methodology, vramGuide]; sections authored and FAQs brought to 7/7
- SEO/AIO/GEO gate (Step 4.8): PASS [n/n checks] per locale / FIXED — [list]
- Author gate (Step 4.8 D): PASS [n/n] — `npm run check:author` output pasted [or: FIXED — list]
- Entity schema: SoftwareApplication #app present from apps/<slug>.ts [or: N/A — page is not about one product]
- Figure consistency: [list every number checked and the single value kept]
- Provenance labels: [n] third-party figures labeled; [0] unlabeled
- Hub skin (Step 4.9): designSkin 'hub' set in 9/9 locales [or: renderer not yet supported — say which]
- Completion check (Step 10): check:page-updater PASS, test:article-skin PASS; full sweep this run: [yes/no — Run N since last sweep]
- Languages pending: DE, ES, FR, JA, ZH
```

This report serves as the audit trail for the update and prevents the "I think I updated it" problem.

---

## Anti-Patterns: What NOT to Do

### 0. Inline author object
**Wrong:** writing `author: { '@type': 'Person', name: 'Hans Kuepper', ... }` (or an Organization author) into an article, builder or page.
**Why it fails:** it forks the author entity (different @id, no url, different sameAs); search and answer engines see several authors instead of one person with a page. Use `authorPerson()` from `src/lib/author.ts`.

### 1. Shallow Update (THE critical failure)
**Wrong:** Update lead paragraph and Key Takeaways, leave comparison tables and FAQ stale.
**Why it fails:** Page contradicts itself. Google sees inconsistency. Users who scroll see outdated advice.

### 2. Title-Only Update
**Wrong:** Change title tag without updating body content.
**Why it fails:** Title promises current info, page delivers old info. Users bounce. CTR may increase but dwell time crashes.

### 3. Patch Without Read
**Wrong:** Search-and-replace a model name without reading context.
**Why it fails:** "Qwen 3.6 27B" replacing "Qwen2.5-Coder 32B" changes the meaning when the section discusses 32B-specific VRAM requirements or HumanEval scores that don't apply to Qwen 3.6.

### 4. Update English Only
**Wrong:** Refresh EN page, forget the DE/ES/FR/JA/ZH versions.
**Why it fails:** Language variants rank independently. A stale DE or ES page still gets German or Spanish traffic with outdated recommendations.

### 5. Update Content, Skip Frontmatter
**Wrong:** Update all sections but forget to change `dateModified`, `current_models_mentioned`, `next_refresh_due`.
**Why it fails:** Freshness audit scripts will not detect the update. Page will be flagged for refresh again. Wasted work.

### 6. Flag a Structural Gap Instead of Fixing It
**Wrong:** Noting "DE/FR/JA/ZH are missing benchmarkTable/methodology/vramGuide and have fewer FAQs than EN — worth a follow-up pass" and leaving the update there.
**Why it fails:** A flagged-but-unfixed gap is a shallow update in disguise (see Anti-Pattern #1) — the non-EN pages still ship incomplete and keep underperforming until someone remembers to run a separate pass. See Step 5.5: fix structural parity in the same update, don't defer it.

### 7. Ignore Title/Meta When Content Changes
**Wrong:** Being told "don't update the title, it'll confuse Google" when the page content has fundamentally shifted.
**When to override:** If the title references a benchmark, model family, or framing that the page itself now says is outdated (e.g., title says "Ranked by HumanEval" but body says "SWE-bench replaces HumanEval"), the title MUST change. Google penalizes title-content mismatch more than title changes.

### 8. Date-Only Bump
**Wrong:** Updating `dateModified` (or anything the visible "Last updated" badge reads) with no reader-visible content change in the same commit.
**Why it fails:** Google detects and penalizes date manipulation. The fresh date must always be earned by content readers can see — that is exactly what the Step 2.5 Freshness Expansion Block exists for. The inverse is also wrong: giving up with "nothing to update" and leaving a historic date without running the Step 2.5 gate.

### 9. Content-Only Refresh
**Wrong:** Updating facts and translations but never opening the raw HTML / JSON-LD of the page.
**Why it fails:** the head, schema and alt text are generated from fields the content pass never reads (`schema:` overrides, `heroImage`, `relatedReading`, `howTo`). They drift silently — a review can describe version 2.0 while its schema still says `Thing`, its `og:image` is the site logo and its FAQPage lists one more question than the page shows. Step 4.8 exists so the refresh ends with what crawlers and answer engines actually receive.

### 10. Status-Note Refresh
**Wrong:** Adding a new dated status note at the top of a page while leaving contradicting statements in the body. Seen on the Brazil, China, and US-battery balcony-solar pages in November 2026: each page received an updated status paragraph, but older body sections still contained the figures the new note was superseding.
**Why it fails:** the page reads as self-contradictory. A reader who scrolls past the status note hits statements that directly contradict it. Google reads the whole page and interprets the contradiction as low editorial quality. AI answer engines may extract the contradicting claim rather than the corrected note.
**Fix:** a refresh that adds or updates a status note must also update every body section that the note renders obsolete. Use the §Batch and Delegated Refresh Runs rule h (Refresh depth) as the standard: check every section heading in the file and decide whether it needs an update. Never treat a status note as a substitute for a body pass.

Never publish a note that the page is behind ("This page's comparison was written before that release"). Work the sourced fact into the body, or reduce it to a neutral factual line.

### 11. Visible Edit History
**Wrong:** Leaving text like "an earlier version of this profile cited…", "this figure replaces the earlier untraceable figure in the previous section", or "see previous version for details" in published copy.
**Why it fails:** these phrases repeat the unverified or incorrect claim, signal editorial unreliability, and persist in JSON-LD and AI-scraped text. A reader — or an AI answer engine — encountering "an earlier version cited X" now knows both the wrong figure X and the correction; the wrong figure is in the indexed content.
**Fix:** edit silently. Remove the old claim and write the correct claim as if it were always there. Never explain what was removed or reference what a previous version said. If the correction is material enough to warrant disclosure (factual error affecting a purchasing decision), use a separate `{ type: 'note', text: '...' }` callout stating the current correct fact without mentioning the error. See `scripts/validate-edit-history-phrases.mjs` for automated detection.

### 12. Unchanged-Section Price Skip
**Wrong:** refreshing the prices in EN, translating only the changed sentences, and leaving the old USD amounts in the unchanged sections of the de, fr, es, ja, pt and ko blocks ("do not re-translate unchanged sections").
**Why it fails:** the 2026-12-22 count found local currency in only 14-32% of the blocks of articles that show prices in English. The reader in Tokyo or Seoul sees dollar prices that are wrong for their market, and the page reads as translated, not localized.
**Fix:** Step 5 *Localization minimum*: the whole locale block is checked for prices on every run, and `scripts/validate-local-currency.mjs` fails the run when a locale has neither its currency nor the fallback note.

---

## Batch and Delegated Refresh Runs

This section governs any run where more than one page is refreshed, or where a writing agent (sub-Claude session or parallel worktree) is briefed to run the page-updater protocol on the owner's behalf. Every rule in this section complements — not replaces — the per-page steps above.

### a. Premise check before any refresh

The freshness tool can misread a page. `scripts/freshness.mjs` resolves `dateModified` from the source file, but quoted JSON keys, computed constants (`PAGE_MODIFIED = condition ? date1 : date2`), and shared data files can cause it to fall back to `publishDate`, making a recently refreshed page appear 100+ days overdue. Before spending a full refresh on a page:

1. Open the article file and confirm the real `dateModified` value in the EN block.
2. Cross-check with the live page's "Last updated" badge at `https://www.promptquorum.com/<cluster>/<slug>`.
3. If a shared data file (e.g. `src/lib/shared/cutoff-data.ts`) was already updated this week, treat any page that imports it as refreshed for that data point; audit only what is not covered by the shared file.

A premise-check finding that saves a full refresh is a good outcome — log it in the report as "skipped (freshness tool misread; real dateModified confirmed)".

### b. The agent brief carries the gates

Every brief for a writing agent must include, in full (six elements):

- The risk-pattern table (§Step 5.7 — Risk patterns the independent reviews actually found)
- The translation gate reminder (`docs/geo-translation.md` must be opened and applied; `geo-translation: APPLIED` must appear in the report)
- The freshness tier decision tree (evergreen / semi_annual / annual; workflow pages are evergreen, model/price/ranking pages are not)
- The commit rules (see §d below)
- The localization minimum R1-R6 (Step 5 *Localization minimum*; the brief template carries the text)
- Steps 0.3 and 0.4 (original source and nugget), the writing and title-timing rules, and the protected-page list

Use `docs/REFRESH_BRIEF_TEMPLATE.md` as the canonical starting point for every brief. Do not send a brief that omits any of these six elements — an agent that does not receive the gates will not apply them.

### c. Independent review (mandatory for every batch)

After each batch completes, an independent read-only reviewer (a fresh agent that did not write any of the pages, with no memory of the writing pass) must:

1. Execute the risk-checker procedure on the final file for each changed article (Skill tool, skill: "risk-checker", argument = the article path). The skill only prints its own procedure; a writer saying "PASS (manual)" or "I applied the rubric" does not count. See Step 5.7 — the owner rule is HARD.
2. Grep-confirm every finding with the verbatim text from the file before reporting it.
3. Return findings to the writer. The writer fixes, re-commits, and the reviewer re-runs (one cycle is enough for HIGH; CRITICAL findings require a full re-run).

This review is not optional for small batches. The 2026-11-20 batch found a CRITICAL finding (a compliance guarantee in the DE locale) that survived the writing pass and was only caught by independent review.

### d. Size and cadence

- **Max 7 pages per agent.** Longer lists cause shallow updates (Anti-Pattern #1) and missed risk findings.
- **Max 3 agents active simultaneously.** Stagger starts to avoid the 5-hour rate limit cutting off agents mid-batch.
- **Commit after every page** — not after the whole batch. If an agent is cut off, work is not lost.
- **Run validators before every commit:** `npm run check:page-updater`, `node scripts/validate-month-drift.mjs`, `node scripts/validate-freshness-tier.mjs`, `node scripts/validate-edit-history-phrases.mjs`.
- **One full build only** — at the very end of the whole batch, after all independent reviews pass, before `session.sh finish`.

### e. Orchestrator session

The session that creates worktrees, monitors agents, and runs `scripts/session.sh finish` must be started in the **main repo checkout** (`/Users/hanskuepper/promptquorum-website`), never inside a worktree it will later finish or delete.

**Why this matters (incident 2026-11-20):** an orchestrator session started inside a worktree that was later deleted. The session's git working directory was pinned to the deleted path, and every subsequent `git` command to other worktrees was refused ("not a git repository"). All agents were blocked until the orchestrator was restarted from the main repo.

**Rules:**
- Use the absolute path `scripts/session.sh` from the main repo: `/Users/hanskuepper/promptquorum-website/scripts/session.sh start <name>`.
- If agents are cut off or unreachable, read each worktree's progress from `.git/worktrees/<name>/logs/HEAD` before deciding whether to retry or drop.
- Never `cd` into a worktree inside the orchestrator session. Invoke `session.sh finish <name>` from the main repo path.

### f. Shared files

No two parallel worktrees may edit the same shared data file (e.g. `src/lib/shared/balcony-solar-country-data.ts`, `src/lib/blog/blogContent.ts`). Before distributing a batch:

1. List every shared file that will need changes.
2. Assign one worktree as the owner for each shared file.
3. All other worktrees that need data from that file must report the needed change to the owner — they do not edit the shared file themselves.

Conflicts in shared files are the most common cause of merge failures at `session.sh finish`.

### g. Order

The correct order for a completed page update to reach production is:

1. **Write** (agent, in worktree) → validator pass → commit after each page
2. **Independent review** (fresh agent, read-only) → findings returned to writer
3. **Fix** (writer, same worktree) → re-commit → reviewer confirms
4. **`session.sh finish`** (orchestrator, from main repo) → merge to main
5. **One build** (`scripts/with-build-lock.sh npm run build`) — only after all worktrees are merged
6. **One deploy** (only on the owner's explicit word: `scripts/deploy.sh`) — never automatic, never implied by finishing a batch
7. **Post-deploy check** (`scripts/post-deploy-check.sh`) — run immediately after the deploy commit lands
8. **`seo:log mark-deployed`** (`npm run seo:log -- --mark-deployed --all-pending --date <today>`) — in the same step as the deploy, starts T+14/T+28 measurement clocks

### h. Refresh depth

Adding a new dated status note at the top while leaving contradicting statements in the body is a failure (see Anti-Pattern 10). Every refresh pass must cover the full relevant body, not just the first visible section. For large pages (100 KB+ source file), this means:

- Explicitly reading every section heading in the file and deciding whether it needs an update.
- For status pages (country regulations, product availability), checking the body for any claim that the new note contradicts or supersedes.
- Running the Verification Command (end of this document) against the whole page, not just the updated section.

The fact that a page is "mostly evergreen" does not excuse a partial pass on the sections that do change.

### i. Freshness tier

Before any refresh run, the tier must be re-decided honestly for the specific page, not inherited from the last run:

- **Workflow, checklist, and process pages** → `evergreen`, even if they mention specific tools as examples.
- **Model ranking, pricing, benchmark, and "best-of" pages** → `semi_annual` (year in title, `next_refresh_due` 6 months out).
- **Year-specific event or timeline pages** → `annual` (`specific_year` set, year in title only — never in the slug).

A common mistake: a page starts as a workflow article (evergreen) and gains specific model names over time, drifting into `semi_annual` territory. The re-tier is part of every refresh pass, not just the first.

---

## Quarterly Refresh Workflow (for `monthly` tier pages)

> Run as a round in January, April, July or October, started by the owner.

### Start of a quarterly round

1. Run freshness audit: identify all pages with `next_refresh_due` due by the current month
2. For each page, check: have new models/tools/benchmarks been released since `last_full_refresh`?
3. If yes: run full-depth refresh process (Steps 1-6 above)
4. If no: in batch triage (page not opened for a full run), update `next_refresh_due` to the next quarterly round — no content changes and no `dateModified` touch. But once a full refresh run has been started on a page, this shortcut no longer applies: the Step 2.5 "Nothing to Update" Gate governs, and the run must end in either real updates or a Freshness Expansion Block

### Batch Efficiency

Group monthly pages by content cluster:
- **Model ranking cluster:** best-local-llms-for-coding, qwen-vs-llama-vs-mistral, top-open-source-models-ollama, best-local-llms-2026, best-beginner-local-llm-models
- **Hardware cluster:** how-much-vram-local-llm, local-llm-hardware-guide-2026, best-budget-gpus-local-llm, best-amd-gpus-local-llm
- **Tool cluster:** ollama-vs-lm-studio, best-local-llm-frontends, local-llm-one-click-installers

Update all pages in a cluster together. This ensures cross-references stay consistent (e.g., coding page and Ollama page recommend the same models).

### Cross-Page Consistency Rule

After updating a cluster, verify that every page in the cluster agrees on:
- Which model is "best overall"
- Which model is "best for 8 GB RAM"
- Which benchmark is primary
- Which GPU is recommended per tier

If page A says "Kimi K2.6 is best for coding" and page B says "Qwen2.5-Coder 32B is best for coding," one of them is wrong. Fix before publishing.

### Step 4.5: Hub-vs-Review Price/Spec Cross-Check (MANDATORY when a hub or a review changes)

**Confirmed failure mode (2026-09-13):** a mini-PC comparison hub page (`best-mini-pc-home-assistant-local-ai.ts`) went stale against its own linked reviews on three separate facts — a price gap ($650 hub vs. $799–849 review, same config), a superseded price the review had explicitly corrected but the hub still quoted ($1,099–1,299 vs. the review's updated $1,299–1,599), and an inverted hardware spec (hub said "dual 1GbE / 1x M.2," review said the mainstream SKU is "dual 2.5GbE / 2x M.2" and separately warned about a different dual-1GbE SKU). The hub had survived a prior review pass untouched — updating the review did not trigger anyone to re-check the hub that links to it, and vice versa.

**Rule:** Any time you update a review/spec/price in one article, or update a hub/comparison/ranking page, identify every other page that cross-links to it (grep the slug and the product/model name across the cluster) and check specifically for:
- **Price figures** for the same product/config — hub tables and prose vs. the individual review's current price
- **Hardware specs called out as differentiators** (port counts, connector types like 1GbE/2.5GbE, storage slot counts, RAM/VRAM) — a hub's summary table row must match what the review it links to actually says
- **Any figure a review's own text calls out as "corrected," "revised," or "originally quoted as X, now Y"** — that revision must propagate to every page quoting the old figure, not just live in the review that made the correction

Do this in both directions: after refreshing a review, grep hub/comparison pages that link to it; after refreshing a hub, spot-check the reviews it links to. This is a same-page-update fix, not a "flag for later" — same standard as Step 5.5 structural parity: found but not fixed is a shallow update (Anti-Pattern #1).

**Category comparison articles (app directory).** A tool's review and its category comparison article (`CATEGORY_COMPARE_ARTICLE` in `src/lib/power-local-llm/apps/compare-schema.ts`) must never disagree, and are updated together:
- **Structured facts** (price, license, platforms, hardware, version, and the `compare` attributes) live once, in the tool's record `src/lib/power-local-llm/apps/<slug>.ts`. The category article's table is generated from those records, so fix the fact in the record and both pages follow. Never hand-write a value into article prose that the record supplies.
- **Refreshing a review** → check its category article's per-tool prose and the tool's `compare` block for the same change (a new license, a dropped platform, a changed price). **Refreshing a category article** → spot-check every tool it mentions against that tool's review.
- Values in `compare` are verified against the project's official README/site, with the date in the comment above the block; re-verify them when the tool's version changes. A missing key means "not stated", never "no".
- `npm run validate-category-compare` (part of `prebuild`) checks that every `compare` key is defined for the tool's segment, that comparison articles are registered and render the table, and that a published comparison article has all 9 locale blocks.
- **Platform roundups are hand-written and separate.** `best-local-llm-apps-iphone-2026` / `best-local-llm-apps-android-2026` do not read the tool records. When a review or tile with `ios`/`android` platforms is added or refreshed (version, availability, privacy), check the roundup's section for that app too; `npm run validate-platform-roundups` lists apps missing from them.

**Why:** Cross-linked review clusters (smart-home mini-PC/hardware pages, power-local-llm app reviews, GPU/hardware guides) exist specifically because the site claims verified specs and prices — that claim breaks the moment two pages that link to each other disagree, and an outside reader (or a competitor) checking is exactly the kind of gap that damages trust in every other "verified" claim on the site.

### Step 4.8: Technical SEO / AIO / GEO Gate (MANDATORY — every page-updater run, every locale)

Run this against the **live or locally built HTML** of every locale URL of the page (raw server HTML, not the hydrated DOM — AI crawlers read the raw response), before the Step 5.7 risk gate. Each line is pass/fail; a fail is fixed in the same run (same standard as Step 5.5), never deferred.

**A. Head / crawl**
- [ ] Exactly one `<h1>`; `<title>` and H1 name the same scope (platforms, product, year) — no claim in one that the other drops
- [ ] `<title>` and meta description inside the locale budget (`scripts/validate-meta-budgets.mjs --locale=<xx>`: Latin 48–58 / 140–155, ja·zh 24–32 / 70–110, ko 28–38 / 70–110, ar 40–55 / 110–150); `| PromptQuorum` suffix only on titles ≤45 chars; no month names in trailing-stamp position
- [ ] Meta description promises nothing the body does not deliver (a "comparison" or "table" named in the description must exist as a section)
- [ ] `rel=canonical` = the page's own www URL; hreflang set complete (9 locales + x-default); `robots` = index,follow
- [ ] `<html lang>`/`dir` and `og:locale` match the locale (the raw server HTML now carries the right `lang`/`dir` per locale via `SiteRootLayout`; keep running `scripts/check-lang-dir-all-locales.mjs` as a regression check — a mismatch is a bug to fix, not a known gap)
- [ ] `og:image`/`twitter:image` is the article's existing localized hero or `/api/og/<slug>`, never `/og-image.png`; no new picture is ever made (repo `CLAUDE.md` "No New Pictures"); `article:published_time` and `article:modified_time` present

**B. Structured data (JSON-LD)**
- [ ] Parses without error; `Article`/`TechArticle`.`headline` = `<title>` or H1; `url`/`mainEntityOfPage`/breadcrumb `item` use `https://www.promptquorum.com/…` (never non-www) and equal the canonical
- [ ] `datePublished`/`dateModified` equal the article fields; `inLanguage` = locale (`pt-BR` for pt)
- [ ] `FAQPage` item count = number of FAQ questions visible on the page (the Quick Answer question may be included only if it is rendered as visible text); every answer text matches the visible answer
- [ ] `HowTo` present whenever the page has a numbered setup/step section; absent otherwise
- [ ] **Entity rule:** a page whose subject is one product/app/model carries that subject as a `SoftwareApplication` (or `Product`) node from its record (`src/lib/power-local-llm/apps/<slug>.ts` — name, `operatingSystem` from `platforms`, `softwareVersion` from `pqReview.version`, license, offers, official URL) referenced via `about`/`mainEntity`; `Thing`-only is a fail
- [ ] **Rating rule:** `Review`/`reviewRating` only on pages with a PromptQuorum hands-on scorecard; never on source-only reviews ("not tested" pages)

**C. Body / evidence (AIO + GEO)**
- [ ] Every image in `<main>` has non-empty, descriptive `alt`
- [ ] No placeholder strings anywhere in any locale (`to be added`, `TODO`, `TBD`, `lorem`, empty `relatedReading`, empty section headings)
- [ ] Every number appears with one value page-wide: grep each figure (VRAM, GB, tok/s, %, prices, counts, context lengths) and confirm tables, prose, Key Takeaways, FAQ, `gammaDescription` and slide deck agree; a figure stated twice with two values is a fail
- [ ] Every third-party figure carries its provenance label (`developer-reported`, `vendor benchmark`, `measured by PromptQuorum`, `estimate`) — unlabeled figures read as our measurements
- [ ] "Tested" or "measured" only where a real measurement exists, otherwise labelled an estimate (existing hands-on tests are real: do not change them)
- [ ] Every "we tested" claim has a methodology block: device, OS/runtime version, model tag + quantization, prompt, run count, date
- [ ] Sources section links the primary source for every benchmark, price, license and origin claim (model card / release page / store listing / original author); a product page with only shop links and no primary source is a fail
- [ ] Internal mentions of other frameworks, tools or guides are links (`[name](path)`), and every internal link resolves (no 404, no redirect chain)
- [ ] `npm run test:above-fold` passes for the page in every changed locale (`PQ_ATF_PATHS=/<cluster>/<slug> PQ_ATF_LOCALES=all`, against a running production build): H1, lead answer and Key Takeaways inside 1024×768 and 375×812 (GEO Rule 36)
- [ ] The first 150 words state the page's non-replicable finding (test result, verified discrepancy, decision) — not template text
- [ ] Visible byline and localized `Last updated` (and `Published`) rendered via `formatDisplayDate`

**D. Author / E-E-A-T (raw server HTML + JSON-LD — owner rule 2026-11-08)**
- [ ] Visible byline under the H1 in the raw HTML, wrapper has `data-testid="author-byline"`, name links to `/author/hans-kuepper` with `rel="author"` (never `/about`, never `/<lang>/author/...`)
- [ ] JSON-LD `author` is the canonical Person from `src/lib/author.ts` (has `name`, `url`, `sameAs`); no inline author object, no Organization author
- [ ] No link to `/en/...` anywhere on the page; no new external link or `sameAs` entry was added
- [ ] "We tested / I measured" claims name who tested, on what, when (see rule 8 below)
- [ ] `node scripts/check-author-markup.mjs <page path>` (npm run check:author) reports no finding for the page

Rules 1–8 (full text, one block for every guide): see `docs/GEO_WRITING_GUIDELINES.md` Rule 50.

**Tooling:** `npm run validate-meta-budgets:changed` (static, strict, only article files that differ from `origin/main`; also runs in `pr-checks.yml`) and `npm run seo:gate:changed` (strict, all 9 locales of changed articles; needs a running production build, so start `next start` on port 3000 first or pass `--base=`). Both leave the existing backlog alone but fail on any file you touched. Line C1 (empty alt) is now backed by C1b, which flags generic, filename-style or reused alt text; the renderers' fallbacks ("… article diagram", "Article hero image") pass C1 but say nothing.

**Why:** the 2026-10-21 eight-page audit found every one of these failing on at least one page that had passed content review: empty `alt` on a hands-on test, generic `og:image`, 57 articles with non-www schema URLs, `Thing`-only entities on app reviews, a meta description promising a comparison the page lacks, and two flagship guides quoting the same figure with two or three different values. AI answer engines quote the inconsistency or skip the page; neither shows up in GSC as a crawl error.

---

### Step 4.95: Pictures (every page-updater run)

Apply repo `CLAUDE.md` "Pictures on refresh" to the refreshed page only: top 200 by 90-day clicks (all languages together) = keep and shrink (`node scripts/shrink-page-pictures.mjs <slug>`), otherwise remove in all 9 languages. Never create a new picture. Report rank, action and size.

### Step 4.9: Hub Skin (design only — mandatory for every new and updated article)

Articles reached from a cluster hub should look like the hub. **Owner rule 2026-11-01: every NEW article and every updated article in `local-llms` / `power-local-llm` / `prompt-engineering` ships on the new design — no new or refreshed page may stay on the old design.** Set the skin flag **on every locale object of that article**, in the same run that creates or updates it:

```ts
designSkin: 'hub',
```

What it does: makes the article look like its cluster hub — page background in the hub accent tint (rose for `/local-llms`, violet for `/power-local-llm`), every H2 section as a numbered card cycling through the hub tones (violet, azure, indigo, orchid, rose; numbers via CSS counter, no extra text), plus the TL;DR box, lead block, table of contents, "last updated" badge and theme badge in `--hub-*` tokens. It changes **classes only**: no sections, headings, text, links or schema are added, removed or reordered.

Rules:
- The flag is set when you create a new article (from the first commit, all 9 locales) and on every page-updater run. Do not add it to pages you did not create or update. Run `npm run check:page-updater` before finishing; an `INCOMPLETE` line is a failed run.
- Set it in all 9 locales or none (parity, same as Step 5.5).
- Do not touch the speakable hooks (`.article-intro`, `.key-takeaways`, `h1`, `h2`) or move the first answer block.
- Supported renderers: `PowerLocalLLMPostClient`, `LocalLLMsPostClient` (`/local-llms/*`) and `PromptEngineeringPostClient` (`/prompt-engineering/*`); other clusters are wired in later. The flag is ignored by a renderer that does not support it, so setting it early is harmless.
- Verify: `npm run test:article-skin` (same HTML with and without the flag, class attributes aside). Then run Step 4.8 as usual. Above-the-fold: the lead answer must still render in the first viewport (`npm run test:above-fold`).
- Roll back by deleting the line. Nothing else changes.

### Step 10: Completion Check (MANDATORY — last step of EVERY run, owner rule 2026-10-23)

A run is not done until this passes. Run it before writing the report:

```bash
npm run check:page-updater          # articles refreshed in the last 3 days + local-currency check on changed articles
npm run test:article-skin           # same-DOM guard for the hub skin
```

- **Original source and nugget:** a refreshed article in any of the six clusters fails without `originalSource`, and, when there is an original, without `nugget` (with `sourceUrl` and `readDate`). Required for `dateModified` from 2026-12-25; `prebuild` runs the same check, so a missing field fails the deploy build. A `PROTECTED` line means a protected page changed: revert it.
- Any `INCOMPLETE` line is a failed run: fix it (usually Step 4.9, `designSkin: 'hub'` in all 9 locales, or Step 5 *Localization minimum* for a missing local currency) and re-run. The local-currency line is the one check in `check:page-updater` that also fails the exit code. Never hand back a "done" with an open line.
- **Every 3rd page-updater run** (count them in the update report: "Run N since last sweep") also run the full sweep: `npm run check:page-updater -- --all`. It checks `designSkin` parity (all 9 locales or none) across every article in a skin-supporting cluster.
- **No risk-checker report, no completion:** the Update Report must contain the risk-checker skill's gate line and score for every changed article file (Step 5.7). Missing or "manual" = INCOMPLETE.
- Put both outputs in the Update Report under "Completion check".
- **After every deploy:** run `scripts/post-deploy-check.sh`. It prints PASS/FAIL lines for git state, freshness, live content spot-checks, sitemap `<lastmod>` counts, and HTTP 200 status for all balcony-solar cluster URLs. Expected markers are read from `scripts/post-deploy-markers.txt` — add an entry there whenever a page refresh includes a verifiable claim that should be confirmed live.

## Slide Decks and PDF Reference Cards

Many pages include embedded slide decks and downloadable PDF reference cards. These are separate assets that also go stale.

**Rule:** If the page body was updated, check whether the slide deck and PDF need regeneration. If the slides still show old model rankings or benchmarks, they contradict the updated body text. Either regenerate them or add a note: "Slides reflect [month/year] data. Updated recommendations are in the text above."

---

## Integration With Existing Systems

### GEO_WRITING_GUIDELINES.md
This file does NOT replace GEO writing guidelines. All updates must follow existing H2/H3 rules, lead answer block format, meta description formulas, Sources requirements, Related Reading requirements, and FAQ format. This file adds the update-specific process on top.

### geo-translation (per-language localization) and geo-meta-optimizer (meta tags)
Step 5 translations must follow the **geo-translation** guide (the authoritative localization spec — 9 active languages per `CLAUDE.md`'s `PATH_PREFIX_LANGS`: DE/ES/FR/JA/ZH/PT/AR/KO plus EN, Brazilian Portuguese for pt, RTL for ar). Title/meta-description optimization follows **geo-meta-optimizer** (per-language length targets, hard length gate). This protocol governs the *content refresh*; those two govern *how translation and meta are produced*. Keep all three in sync on the language set.

**2026-08-21 correction:** this line previously read "6 active languages, pt/ar reserved" and did not mention ko at all. That was stale — confirmed against the live site (working 9-language switcher on published local-llms pages, e.g. `de/local-llms/best-gpu-for-llm-inference-under-500`), `CLAUDE.md` (states 9 languages site-wide), and direct inspection of article source files (pt/ar/ko blocks contain full authored content, not stubs, across multiple `local-llms` articles). Do not reintroduce a 6-language assumption here without re-verifying against the live site first.

### CONTENT_FRESHNESS_CLASSIFICATION.md
This file extends the freshness system by adding the `monthly` tier and defining the operational process for each refresh cycle.

### PRE_RULES.md / POST_CHECKS.md / REAUDIT.md
After any page update, run the existing POST_CHECKS and REAUDIT against the updated page. The update is not complete until the page passes reaudit.

---

## Verification Command

After completing a page update, run this self-check:

```
For each section of the page, answer:
1. Does this section reference any specific model, benchmark, tool, GPU, or version?
2. If yes, is the reference current as of today?
3. Does the reference match what the lead paragraph and Key Takeaways say?

If any answer is "no" → the update is incomplete. Fix before marking done.
```

---

## Lessons Learned Log

Add one-line entries after every batch run. If a lesson can be automated, add a validator instead of or in addition to prose.

| Date | What failed | Rule / validator added |
|---|---|---|
| 2026-11-20 | Orchestrator session started inside a worktree it later deleted — all git commands to other worktrees were refused | Rule e in §Batch and Delegated Refresh Runs |
| 2026-11-20 | freshness.mjs fell back to publishDate for pages with computed dateModified (PAGE_MODIFIED = ternary) — pages showed as 161 days old | Fixed in scripts/freshness.mjs: resolveConstant now handles non-exported consts and expressions |
| 2026-11-20 | "untraceable" in a data-source note passed all validators and appeared on the live page; post-deploy check caught it | validate-edit-history-phrases.mjs; post-deploy-check.sh |
| 2026-11-20 | DE locale DSGVO FAQ said "was Datenresidenz-Anforderungen von vornherein erfüllt" (compliance guarantee) — R1 CRITICAL, only caught by independent review | Risk-pattern table in Step 5.7; independent review is mandatory |
| 2026-11-20 | Brazil/China/US-battery pages had fresh status notes with contradicting stale body — Anti-Pattern 10 | Anti-pattern 10 documented |
| 2026-11-20 | "an earlier version of this profile cited…" / "untraceable" phrases left in published text | validate-edit-history-phrases.mjs |
| 2026-11-22 | local-llm-workstation-build described NVLink on RTX 4090s, quoted unmeasured 70B tok/s and concurrent-user counts, priced a used 4090 pair far below the tracked single-card price, and carried 4 diagrams, a slide deck and 9 heroes with the same wrong numbers; hand-written schema/faqSchema blocks had drifted from visible copy | Rewrote against NVIDIA/AMD/Apple/Ollama primary sources; dropped hand-written schema blocks (auto-generated from visible content), diagrams and deck; Step 4.5 now caught mislinked sibling captions ("Under $1,000" pointing at the workstation page) |
| 2026-12-22 | Local currency present in only 14-32% of non-EN blocks that show prices in EN (ko never required); "do not re-translate unchanged sections" left old USD prices in place; no currency validator existed | R1-R6 in geo-translation.md and Step 5 *Localization minimum*; `scripts/validate-local-currency.mjs` (strict on changed files via `check:page-updater`, `--list` backlog); Anti-Pattern 12; brief template carries the rules |
