# Test: titles for pages that compete with an original

Assignment drawn at random within pairs of similar traffic (seed 20261224, given in the brief). Do not swap pages between groups.
All URLs are `/power-local-llm/<slug>`, English. Baseline: 26 Nov to 22 Dec 2026 (Search Console).

| Pair | TEST (change) | Clicks / impr. | CTR | Position | CONTROL (do not touch) | Clicks / impr. | CTR | Position |
|---|---|---|---:|---:|---|---|---:|---:|
| 1 | strata-review | 99 / 31,493 | 0.31% | 7.7 | omlx-review | 44 / 27,181 | 0.16% | 7.5 |
| 2 | swerve-ai-review | 63 / 18,013 | 0.35% | 7.1 | secret-ai-review | 69 / 20,619 | 0.33% | 7.8 |
| 3 | vast-ai-review | 9 / 16,314 | 0.06% | 6.8 | lm-studio-review | 48 / 41,491 | 0.12% | 7.2 |
| 4 | stable-diffusion-forge-review | 54 / 15,015 | 0.36% | 6.9 | openshorts-review | 31 / 12,124 | 0.26% | 6.4 |
| 5 | pocketpal-ai-review | 63 / 11,723 | 0.54% | 7.1 | atomic-chat-review | 67 / 10,802 | 0.62% | 6.1 |
| 6 | stableswarmui-review | 22 / 11,416 | 0.19% | 7.9 | draw-things-review | 22 / 10,080 | 0.22% | 8.4 |
| 7 | koboldcpp-review | 19 / 9,677 | 0.20% | 8.6 | opencode-review | 27 / 10,731 | 0.25% | 8.7 |
| 8 | tgpt-review | 7 / 9,974 | 0.07% | 7.4 | cc-switch-review | 5 / 8,883 | 0.06% | 8.1 |

Group baseline: TEST 336 / 123,625 = 0.27% (position 7.4). CONTROL 313 / 141,911 = 0.22% (position 7.45).

## Entry check (Part 1 script)

All 16 pages have an original source and name searches are the largest intent group.
"Largest group" compares the name group with each other intent group (comparison, trust, cost, platform, question).
A stricter reading (name searches against all other searches together) would have failed strata, swerve-ai,
vast-ai, atomic-chat and draw-things (and stableswarmui before the SwarmUI alias was added).

## Overlap with the 12-11 refresh holdout (src/data/seo-holdout.json)

strata, secret-ai and openshorts are in its EDIT group; draw-things is in its HOLD group. The baseline window
here includes the 11-13 Dec edits of that test.

## Protection

The CONTROL pages are in protected-pages.json until 2027-02-15 (placeholder). **On deploy, set `until` to deploy date + 28 days.**
Only a correction of a wrong fact is allowed; record it there and note the date below.

## Status per TEST page

| Page | Status | Commit |
|---|---|---|
| strata-review | DONE: 9 locales, risk PASS | caa71c1f8 |
| vast-ai-review | DONE: 9 locales, risk PASS | 3321d7fe9 |
| swerve-ai-review | DONE: 9 locales, risk PASS | 824dc63c4 |
| stableswarmui-review | DONE: 9 locales, risk PASS | ca04e22b4 |
| stable-diffusion-forge-review | DONE: 9 locales, risk PASS | 4565a01a4 |
| koboldcpp-review | DONE: 9 locales, risk PASS | a4b15a973 |
| pocketpal-ai-review | DONE: 9 locales, risk PASS | 59c4baf2f |
| tgpt-review | DONE: 9 locales, risk PASS 10/10 | 3d595697c |

All 8 TEST pages are finished (24 December 2026). tgpt was merged first; the other 7 are merged together, so the next deploy ships all of them.

## Corrections on CONTROL pages

- 26 December 2026, atomic-chat-review: privacy statement (anonymous usage statistics per the vendor policy) and GPT4All cloud models cell corrected.
- 26 December 2026, lm-studio-review: Ollama document chat cell corrected.

## Measurement

At 14 and 28 days after deploy, English URLs: CTR change from baseline, TEST group against CONTROL group and per pair; position for both.
Success: TEST CTR rises at least 25% more than CONTROL (relative), position difference within 0.5, and most pairs point the same way.
Judge at 28 days; 14 days is only an early look. The holiday period affects the data.
Also check that Google shows the new title; where it rewrote it, report that.

Deploy date: 25 December 2026. Control pages are frozen until 22 January 2027. Day 14: 8 January 2027; day 28: 22 January 2027.
