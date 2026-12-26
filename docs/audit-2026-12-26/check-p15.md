# Independent check, packet 15, round 1 (2026-12-26)

Result: **FAIL**. One finding is only partly fixed (F0599) and title pictures on three pages contradict the page text.

Count: 37 findings (F0592-F0628). 23 FIXED, 1 PARTLY, 1 FINDING WAS WRONG, 12 SKIPPED WITH GOOD REASON.

## Verdicts

| Finding | Verdict | Note |
|---|---|---|
| F0592-F0595 | FIXED | Voice script identical in 9 languages and parses; no "6 GB" left; Whisper small, pip line and Windows FAQ sentence in 9 languages |
| F0596, F0597 | FIXED | VPN page, 9 languages |
| F0598, F0600 | FIXED | Fooocus text, 9 languages |
| F0599 | PARTLY | Text fixed in 9 languages; all 9 title pictures still say the project "still receives commits" |
| F0601 | FIXED | Claude Opus 5.6 in 9 languages; no "5.5" left |
| F0602 | FIXED | Speed rows removed; 6 rows in 9 languages |
| F0603 | FINDING WAS WRONG | llama.cpp v1.1.1 was released 2026-12-04: https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.1 |
| F0604-F0607 | FIXED | Translate-books: 1.8.6 history and FAQ, unrelated app mentions removed, serial-Ollama wording, 9 languages |
| F0608, F0609 | FIXED | MacWhisper, 9 languages |
| F0610-F0621 | SKIPPED WITH GOOD REASON | /local-llms/ollama-vs-lm-studio is held (src/data/seo-holdout.json) and unchanged |
| F0622-F0627 | FIXED | Qwen page |
| F0628 | FIXED | Korean page, 9 languages |

## Open items (exact fixes)

No new pictures. Remove the fields below. Delete a picture file only after a grep of src/ shows no other use (src/generated and src/data/image-dimensions.json are generated indexes).

1. `src/lib/power-local-llm/articles/fooocus-review.ts`: remove `heroImage` (and any matching alt field) at lines 27, 425, 823, 1221, 1619, 2017, 2415, 2813, 3211. All 9 pictures say the repository is not archived and still receives commits; the page now says no commit on the main branch since September 2025.
2. `src/lib/local-llms/articles/qwen-vs-llama-vs-mistral.ts`, benchmark picture, all 9 languages: remove `heroImage` at lines 19, 494, 967, 1392, 1740, 2069, 2374, 2676, 2980 and the section `image` at 165, 638, 1063, 1479, 1820, 2141, 2437, 2739, 3077 (with their alt/caption fields). It shows "June 2026", "Qwen 3.6 27B, ~83%, 16 GB, 77.2% SWE-bench" and Mistral at 14 GB; the page says Qwen3.8-27B, 61.7 SWE-bench Pro, 24 GB, and Mistral 80.6% at 15 GB.
3. Same file, overview picture: remove the section `image` at lines 197 (en), 670 (es), 1095 (ar), 1852 (de), 2467 (ja), 2769 (zh), 3109 (ko). It shows "79% MMLU at 14 GB" and "Qwen3 72B". The pt picture (line 1511) is a licence table and can stay; fr has no overview section picture.
4. `src/lib/prompt-bites/articles/best-korean-language-models-local.ts`: remove `heroImage` at lines 8, 131, 254, 377, 500, 623, 746, 869, 992. All 9 pictures name EXAONE 3.5 as the best local model for Korean; the page is about EXAONE 4.5.

Items 2-4 are older pictures, but they contradict the text as it now stands.

## Checks

- Held and control pages: none in the packet diff (5d0e047e4..HEAD). check-protected-pages: 8 active, no unrecorded change.
- Parse check (typescript package, transpile and evaluate) on 10 changed .ts files: no error. No full tsc (coordinator instruction).
- test:article-skin PASS. validate-month-drift PASS (1823 files). validate-localized-titles --changed OK (9 files). claim-recheck --changed: 0 article(s) required.
- check:page-updater: exit 1. The completion check is OK; the stop is validate-local-currency: local-llm-limitations.ts (es, pt, ko) and macwhisper-review.ts (ja, pt, ko) have a US-dollar price with no local currency or fallback note. The packet added or removed no dollar line, so this predates it. The edit-history-phrase list (not blocking) includes month-snapshot hits in macwhisper-review.ts and translate-books-with-llms-review.ts.
- check:refresh-integrity (base 5d0e047e4, no competitor file, copy overlap not checked): the script lists removed or replaced lines, as expected for a correction run. Sampled lines trace to findings; no unexplained removal seen. Not every line was matched one by one.

## Risk gate (risk-checker, 9 article files; EN and DE in full, other languages changed passages)

Risk gate: **PASS**, score 10/10, CRITICAL 0, HIGH 0, MEDIUM 0, LOW 0 for the article text. The picture claims above are not scored there and are what fails this check. No deck was changed.

*Pattern audit, not legal advice.*

## Notes (not blocking)

- `dateModified` / `updatedDate` were not moved, although the translate-books page says it was checked on 26 December.
- Translate-books version history goes from the 1.5.x line to 1.7.0 and leaves out 1.6.x.
- MLX page: the snippet-block texts are in English in the non-English blocks. This predates the packet.

## Round 2 (2026-12-26), commit ad1d808e2

Verdict: **PASS**.

- All four picture items are closed in all 9 languages: fooocus `heroImage` (9), qwen benchmark `heroImage` and section image (9 + 9), qwen overview section image (7, pt licence table kept), Korean `heroImage` (9).
- The article diff removes only 27 `heroImage`, 16 `image` and 16 `imageCaption` lines; nothing added. 34 picture files deleted, none referenced outside docs/ (git grep by file name); their entries in image-dimensions.json and content-metadata.json are gone.
- Parse check of the three articles: no diagnostics, all 9 language keys (imports stubbed; no tsc).
- No text found that points at a removed picture (keyword search in the three files).
- Risk-checker criteria: the change only removes pictures and their captions, so no new claim; CRITICAL 0, HIGH 0, MEDIUM 0, LOW 0 for the change.
- Held pages (pairs[].hold) and control pages: none in the diff 5d0e047e4..HEAD.
