# Titles for name searches

**Goal:** someone who searches an app by name wants the original site. Our result must not look like a
copy of it. It offers what the original does not tell them up front.

Applies to new app reviews and to updates of app reviews. It adds to `PAGE_UPDATER.md` Steps 0.3
(original source) and 0.4 (nugget); those steps, their title-change table and the protected pages
still apply.

## Before you change anything

- **Protected pages:** check `docs/tests/protected-pages.json`. A listed page does not change until its end date.
- **Running test:** `docs/tests/name-search-titles.md`. Do not roll the pattern out to further existing pages
  until it has been judged (day 28: 22 January 2027). New reviews and pages the owner names are not held back.
- **Facts-only refresh:** keeps the title, unless a fact in it has become false.

## Which pages this is about

A **name-search page** has all of these over 28 days:

- at least 1,000 impressions,
- CTR under 1%,
- queries made of the app name (alone, or with github, download, install, review) are the largest group of
  the visible queries.

`scripts/find-name-search-pages.mjs` lists them (its P1 rows; results in `docs/tests/name-search-pages.md`).
Google hides many queries, so shares are of the visible ones. A new page has no data: write it by these
rules anyway if the app has an original source.

## Five questions to research first

1. What does the official page not say up front? (requirements, costs, limits, paid add-ons)
2. What are the known problems? (open issues, unsigned installer, platforms missing, maintenance)
3. Why should someone be careful? (permissions, network calls, data leaving the machine, licence)
4. What are the alternatives, and when is each one the better choice?
5. What can our page give that the original cannot? (comparison, neutral check, plain-language setup)

## Fact file

Save the answers in `docs/name-search-facts/<slug>.md`, one file per app. **No source, no claim.**

```md
# <App> (read for /power-local-llm/<slug>)

## 1. Not said up front
- <fact> | <source URL> | read YYYY-MM-DD
## 2. Known problems
## 3. Reasons for care
## 4. Alternatives (and when each is better)
## 5. What our page adds
```

Read each source in the current run. A user report is labelled as a report. "We found nothing" is written
as that, not as "there is none". The fact file does not replace the claim check (`PAGE_UPDATER.md` Step 0.6).

## Title

Use a pattern the facts support, and vary it. Choose from the page's facts, not from the last page written.

- "<App>: What to Check Before You Install"
- "<App> Needs <requirement>: Will Your PC Run It?"
- "Is <App> Safe? <concrete finding>"
- "<App> Limits the Project Page Does Not Lead With"
- "<App> or <Alternative>? When Each One Wins"

Rules:

- Never a title that only repeats the app name and what the official site says.
- "Hidden" or "secret" only if the fact really is missing from the official site **and** the README. Never
  suggest the maker conceals something without proof. No "scam" or "dangerous" without proof.
- Every promise in the title is answered on the first screen of the page.
- "Better than the original" only as a comparison we can show in a table.
- No claim of testing unless we tested.
- The description adds a second, different fact.
- **No fact that carries a title: keep the current title. Never manufacture one.**
- Title and description stay within `npm run validate-meta-budgets:changed`.

## "Before you install" section

A short section near the top that answers the five questions.

- Section key `beforeYouInstall`, `id: 'before-you-install'`, in the TOC directly after the quick answer.
  Example: `src/lib/power-local-llm/articles/strata-review.ts`.
- Short answers only. Link to the page's deeper sections instead of repeating them.
- Every statement comes from the fact file, attributed to its source.

## Languages and gates

- All 9 languages: same facts, natural wording per locale, checked against that locale's own queries.
  Apply `docs/geo-translation.md`.
- `/risk-checker` on the final file. A BLOCK does not ship.
- Log the change with `npm run seo:log`.

## Measure

Compare CTR and position at 14 and 28 days after deploy. Extend to more pages only if CTR rises at a
similar position. Success criteria for the running test are in `docs/tests/name-search-titles.md`.
