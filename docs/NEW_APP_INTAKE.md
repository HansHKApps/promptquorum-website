# New App Intake

Runbook for when a founder/vendor emails about their app/tool and it needs to go from
"nothing" to "live, translated, in the directory, in its category comparison, and indexed."

This doc sequences existing pieces — it does not duplicate them. Read the linked skill/doc
at each step; this is the checklist that ties them together in order.

> **Owner rule 2026-12-05:** "add an app" = every step below, including 4b (platform roundups), 4c (every existing list that fits) and the merge to main. Nothing here is optional or out of scope; only the deploy stays on demand.

## Prerequisites

- `~/.claude/skills/feature-app-post/SKILL.md` — the review article spec
- `~/.claude/skills/category-compare-post/SKILL.md` — category comparison spec
- `docs/geo-translation.md` — translation skill (`/geo-translation`)
- `~/.claude/skills/risk-checker/SKILL.md` — legal/reputational gate (`/risk-checker`)
- `docs/ARTICLE_SCAFFOLD_2026.md` — canonical article field order
- Repo `CLAUDE.md` — freshness tier, no year/month in slugs, GEO rules
- `docs/NAME_SEARCH_TITLES.md` — title, fact file and "Before you install" section for app reviews

## Before starting

Decide the `slug` (no year/month, ever — build-validated) and whether this is a downloadable
app (needs Get It/Download CTA) or a framework/CLI/model (needs an Install block instead).

**Judge "downloadable" by install effort, not by where the files are hosted.** A GitHub repo whose
Releases page ships a `.dmg`/`.exe`/`.AppImage`/store build is an installer app — GitHub is only its
CDN. Open the Releases page, the official website and any store listing (not just the README: a
README that shows only `pip install` can hide a `.dmg`), then classify the EASIEST officially
supported path as `installer` | `one-command` | `terminal-setup` | `hosted` (check 6 of the
`feature-app-post` skill). Do not count preview/beta-labelled builds as the easy path unless that is
the only one.
Identify its category/sub-segment in `src/lib/power-local-llm/apps/compare-schema.ts`
(`COMPARE_SEGMENTS`) — this determines which comparison table it lands in later.

## Step 0 — Freshness gate: never add a stale app (owner rule 2026-12-24, HARD)

**Check this before any other work.** Do not add an app whose last update is more than 3 months before today. It is most likely dead, and its pages only bring useless traffic to the site. No tile, no review, no comparison row, no roundup section.

- **What counts as an update:** the newer of the latest release and the last substantive commit (not a CI, README or dependency bump), or the store listing's version date, from a primary source.
- **No dated proof of an update in the last 3 months = do not add.** A version number without a date does not count.
- **Applies to every source of new apps:** maker emails, the owner's lists and queued batches, including apps queued before this rule.
- **When rejected:** stop the intake and report the app, its last update date and the source URL.
- Apps already listed are not removed by this rule; they keep the stale warning below.

## App Maintenance Recency — last upstream update + 3-month stale warning (MANDATORY, owner rule 2026-10-16)

Whenever you work on the App Directory — a tile, a FeatureAppPost review, a category comparison, the post writer, or a `/updater` run on any of them — establish **when the app itself last received an update** (latest release/tag, or last substantive commit, from the official site, GitHub Releases or store listing) and record it. This shows readers whether the project is still being developed.

1. **Look it up every time, from a primary source** (official release page / GitHub Releases / store listing). Never guess, never reuse an old value without re-checking. Write the date down in the report even when nothing else changes.
2. **State it in the text.** Every review and comparison entry names the app's last update date (localized via `formatDisplayDate`, in all 9 locales) next to the version. It is separate from the page's own `dateModified` and from `lastVerifiedDate`/`pqReview.date` (those say when *we* checked).
3. **Stale = last upstream update more than 3 months before today.** Then:
   - put a **large, clearly visible warning** at the top of the review/comparison text (all 9 locales): the project has had no update since `<date>`, so it may be unmaintained — check before relying on it;
   - show a **warning badge on the directory tile** (and in the drawer) — same wording logic, same date;
   - never soften it in the verdict, and never remove it unless a newer upstream update is verified.
4. **Distinct from `upstreamStatus`:** `archived`/`unmaintained` is a hard statement from the project itself. The 3-month warning is date-based and applies to every app that has simply gone quiet; if both apply, show both.
5. **Re-evaluate at every touch.** A warning set earlier is cleared only by a newly verified upstream update; a fresh app crossing the 3-month line gets the warning on the next run.
6. **Report it:** every run's report lists, per app, the last-update date, its source URL and whether the stale warning is on or off.

**Implementation (2026-10-16):** `ToolRecord.lastUpstreamUpdate` (ISO date) + `lastUpstreamUpdateSource` (URL) in `src/lib/power-local-llm/apps/types.ts`; thresholds in `src/components/local-ai-directory/staleness.ts` (`getAppActivity`: >90 days = `quiet` → red warning banner on tile/drawer/table row; >180 days = `dead` → grey tile + dark "likely a dead project" banner). Unset = no warning (unknown, never "no updates"). Set the field on every tile you touch, from a primary source (GitHub: newer of latest release and last push; otherwise official release page/store listing), and run `npm run test:app-activity` (also validates the field). Backfilled 2026-10-16 for 229 of 245 tiles (GitHub API, App Store version history, Google Play, official changelogs). Still unset on purpose: no dated primary-source release found (`backyard-ai`, `blackbox-ai`, `codegpt`, `cognira`, `hyperlink-nexa`, `macwhisper`, `nvidia-g-assist`, `open-felix`, `rapr-ai`, `spiritbox-ultimate`), repo unconfirmed (`hermes-agent`), Cody discontinued 2025-07-23 with no product release date (`sourcegraph-cody`), and model-weight repos where "dead" is misleading (`idefics`, `stable-diffusion`, `xtts-v2`). Left unset on purpose (repo mapping unreliable): `mlx-lm` (lives at ml-explore/mlx-lm, not mlx-examples), `piper-tts` (original archived, development moved to a successor repo).

## Steps

### 1. Directory entry
Create `src/lib/power-local-llm/apps/<slug>.ts` exporting `app: ToolRecord`
(type in `src/lib/power-local-llm/apps/types.ts`). Required fields: `slug, name, categories,
interfaces, locality, platforms, worksWith, engine, license, price, hardware, stars,
addedDate, status, uses, url, tagline (all 9 locales), lastVerifiedDate`. Leave `reviewSlug`
unset for now — added in step 4. `status: 'listed'` is fine before the review exists.

Also set (only once verified — unset means "not yet checked", never "none"):
- `installEffort` + `installEvidence` — the tier and what you actually saw (asset names, README line,
  store listing) with the date. `installOn: [...]` when the tier only holds on some of `platforms`
  (a Windows-only `.exe`, an Android-only APK). The validator rejects a tier with no evidence.
- `url` = the official website when one exists; the repo goes in `storeLinks.github` (and store
  listings in `storeLinks.appStore`/`googlePlay`, site in `storeLinks.web` — same host as `url`).
  A `github.com/...` `url` is only right when there is no separate website.
- `hqCountry` (uppercase ISO alpha-2, e.g. `'DE'`) + `hqCountrySource` (URL) — the country of the
  company/maintainer HQ, shown as a small flag next to the app name on the tile, drawer and table row
  (owner rule 2026-11-14, new apps only; the existing tiles are cleaned up later). Decide it like this:
  0. **Always open the privacy policy AND the impressum/imprint first (owner rule 2026-11-15).** Read both
     (plus terms, about and contact pages) for any country: a company address or registered office, the
     governing law, or the national authorities / dispute bodies the policy tells users to contact (e.g. a
     policy that refers users to the Korean KOPICO/KISA means Korea). If a country is mentioned, use that
     country and put that page's URL in `hqCountrySource`; no need to ask. Policies that load only with
     JavaScript still count — read the rendered text or the owner's pasted copy.
  1. **Clear** = a primary source states it (company imprint/about/jobs/terms/privacy page, registered address,
     the maintainer's own statement). Set both fields. Never infer it from the domain TLD, the
     founder's name, the site language or an aggregator (Crunchbase-type sites) alone.
  2. **Not clear** (hobby/community project, anonymous or spread-out team, conflicting sources) →
     **ask the owner** which country to use (AskUserQuestion, with "no flag" as an option). Set the
     fields only from his answer, and note in `hqCountrySource` or a comment that it is the owner's
     decision. If he cannot be asked (unattended run), leave both unset and list the app in the report.
  3. If the flag file is missing, run `npm run add-flag -- <code>` (adds `public/flags/<code>.svg` from
     the MIT-licensed `flag-icons` set). `npm run validate-local-ai-apps` enforces code format, source
     URL and flag file.
  Report per app: country, source URL, or "no flag (not clear)".

**Languages and smallest LLM (owner decision 2027-01-01).** Follow `CLAUDE.md` § App languages and smallest LLM:
- `menuLanguages` and, where speech, translation or voices apply, `processingLanguages`, from the official site,
  README, documentation or repository locale files. Nothing official = leave empty. Keep partial wording (`andMore`).
- `smallestLlm`: the maker's stated minimum; else the smallest model the maker names (`'smallest-named'`, never
  called a minimum); else `'not-stated'`. Apps without an LLM: `'not-applicable'`. Name external model servers in
  `externalServers`. Never estimate.
- Each block needs `sourceUrl` + `readDate`. The review page shows them by itself.
- Report: languages DONE / NOT STATED; smallest LLM DONE / NOT STATED / NOT APPLICABLE.

Register in:
- `src/lib/power-local-llm/apps-slugs.ts`
- `src/lib/power-local-llm/apps-barrel.ts`

Run `npm run validate-local-ai-apps` — blocks on TODO/missing `locality`/`engine`/`price`/`platforms`.

### 2. Write the FeatureAppPost review
Follow `feature-app-post` skill exactly. Reference templates: `jan-review`, `gpt4all-review`.
Four mandatory checks: Get It/Download CTA (or Install block), directory backlink to
`/power-local-llm/local-llm-software-directory` (never the hub), Competitors/Alternatives
section linking 2–4 same-sub-segment reviews, and version stated via `pqReview.version` on
the `ToolRecord` (never hand-typed — `validate-app-versions.mjs` enforces the match).

**Original source and nugget (owner rule 2026-12-24, mandatory for every new page).** Run `docs/PAGE_UPDATER.md` Steps 0.3 and 0.4 while writing: set `originalSource` (the app's official page) and `nugget` (what that page does not lead with, or `'none-found'`) in the EN block. With a nugget, the title is the app name plus the nugget, the description gives a second fact, and the first screen answers it. Without one, never invent one.

**Name searches.** Every new app review also follows `docs/NAME_SEARCH_TITLES.md`: research its five questions, save the fact file, and add the "Before you install" section.

File: `src/lib/power-local-llm/articles/<slug>.ts` (EN block only at this stage).
Register in `src/lib/power-local-llm/slugs.ts` + `articles-barrel.ts`.

**No pictures (owner rule 2026-12-25, HARD):** create no hero image or any other picture and set no `heroImage`, in any language. The share preview comes from `/api/og/<slug>` automatically. See repo `CLAUDE.md` "No New Pictures".

Add it to `published.ts` in the same run as soon as all 9 locales and the risk gate are done (index gate in `CLAUDE.md`: never leave a content page noindex).

### 3. Translate all 8 non-EN locales
Run `/geo-translation` per locale. Never translate code-side identifiers (`theme`, `slug`,
`type`, `id`, keys). Every locale block must match EN's field structure/count exactly.
No pictures in any language (see step 2).

### 4. Wire the category comparison
Fill the `compare: {...}` block (+ optional `verdict`, `affiliate`) on the `ToolRecord`,
verified against the project's own README/site with a verification-date comment. Set
`reviewSlug` on the `ToolRecord` now that the review exists. The comparison table is
data-driven — nothing is hand-edited in the article file. Run `npm run validate-category-compare`.

### 4b. Add it to the platform roundups (iOS / Android apps)
The category comparison is data-driven, but `best-local-llm-apps-iphone-2026` and
`best-local-llm-apps-android-2026` are **hand-written** (9 locale blocks each) and nothing updates
them automatically. If the tile lists `ios` and/or `android` and is a chat/LLM app (not a note or
bookmark tool), add it to the matching roundup(s): a section in all 9 locales, a TOC entry, a
`dateModified` bump (block + schema). Never invent benchmark numbers — if the app was not measured on
the test phones, say so in the section. Check with `npm run validate-platform-roundups` (warn-only).

### 4c. Add it to EVERY existing list that fits (owner rule 2026-12-29, HARD)
Every "best ... apps" list page (`scripts/lists/specs/<list-slug>.ts` + its 8 locale files in `scripts/lists/specs/<list-slug>/`,
generated into `src/lib/power-local-llm/articles/<list-slug>.ts` by `scripts/lists/gen-list.ts`) gets the new app as a **hand-written
pick** when the app fits it. The "all apps" table at the end of a list fills itself from the tile (`list-roundups.ts`), the picks do not.

- **Find the lists:** `grep -l "<category or sibling app slug>" scripts/lists/specs/*.ts` and read `LIST_ROUNDUP` in
  `src/lib/power-local-llm/list-roundups.ts`. Check every list of the app's category and every device sibling (all devices, Mac,
  Windows, iPhone, Android, open source, free, ...).
- **Fits =** the list's topic matches the app's categories AND the list's filter holds for the tile (platform, open-source licence,
  price, locality). A closed-source app does not go on an open-source list; a Mac-only app does not go on a Windows list. When unsure,
  add it and say so in the report.
- **What to add, in all 9 locales:** the pick (`role`, `bestFor`, `why`, `skip`, attributed "according to its site", no invented
  benchmarks), `{app:<slug>}` in the intro, one TL;DR item, one "which app" line, and every count word (title, seoTitle, meta,
  twitter, intro, TL;DR, table title, "all eight picks" sentences, FAQ) moved from N to N+1. Apply `docs/geo-translation.md`.
- **Then:** regenerate the list pages (`gen-list`), run the list checks (`scripts/lists/check-spec.ts`), the risk-checker on each
  changed list, and report each list as ADDED / NOT FITTING (with the reason). `dateModified` of a list stays unchanged unless every
  existing claim on it is re-checked (precedent: WavePrompt, 2026-12-27).
- **Held pages never block this:** see the hold-group rule; a list that is itself on the protected-pages or SEO-holdout list is
  reported, not edited.

### 5. Regenerate generated indexes
`node scripts/generate-feature-review-index.mjs` (and the tool-article-index generator) so
MCP `search_apps`/`get_app_details` and directory search surface the new review.

### 6. Risk gate
`/risk-checker src/lib/power-local-llm/articles/<slug>.ts` — run across all 9 locale blocks,
not just EN (translation waves can turn a hedged EN claim into an absolute one). BLOCK on any
CRITICAL finding — fix and re-run before proceeding.

### 7. Publish
Add the slug to `src/lib/power-local-llm/published.ts` in the same run — once all 9 locale blocks exist
and risk-checker passed (never leave it noindex). This is the actual "go live" switch: it flips `noindex` off and the
sitemap (`src/lib/sitemap/pages/power-local-llm.ts`) picks it up automatically. No manual
sitemap edit needed.

### 8. Verify
- Directory hub renders it: `src/app/directory/page.tsx` + each `src/app/{locale}/directory/page.tsx`
- Review article live at `/power-local-llm/<slug>` (and per-locale)
- Category comparison table includes it
- iOS/Android app: present in the iPhone / Android roundup (`npm run validate-platform-roundups`)
- `npm run build` passes clean (validators above all run in `prebuild`/`postbuild`)
- Sitemap includes the new URL(s)

## Notes

- **"Latest Apps Added" homepage block is automatic.** `src/components/home/LatestAppsBlock.tsx`
  (via `src/lib/home/apps-feed.ts`'s `getLatestApps`) reads `apps-barrel.ts`, filters to entries
  with `addedDate` set, and sorts descending. Once step 1 sets `addedDate` on the `ToolRecord`
  and it's in the barrel, the app appears there with zero extra work — no separate registration.
- Directory registration (step 1) and article registration (step 2) are two independent
  barrel/slug systems (`apps-*` vs plain `slugs.ts`/`articles-barrel.ts`) — don't conflate them.
