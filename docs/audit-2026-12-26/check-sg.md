# Check of section G (outdated pictures), commit f75fb6b65

Verdict: **FAIL** (one missed outdated chart, 8 files)

## Fix needed

1. `public/images/local-ai-nontechnical-lmstudio-mac-speed-{en,de,es,fr,ja,ko,pt,zh}.svg`: marked "already fine", but each still has a "Gemma 3 4B" row. `local-ai-app-non-technical-users.ts` contains no "Gemma 3" in any language; it names Gemma 4 E2B (the worker replaced exactly this in the Atomic Chat chart). This is very likely the second of the handover's "local-ai-nontechnical (two charts)".
   - In all 8 files change the row (and the `<!-- Row 3 -->` comment) to "Gemma 4 E2B".
   - Replace "~2.5-3 GB" with the E2B download size from a dated primary source (the old Gemma 3 size must not be carried over) and re-check the "8 GB" suggested-Mac cell and the row's "Pick if" text against it.
   - There is no `-ar` file for this chart.

## Optional (not blocking)

- `local-ai-nontechnical-atomicchat-install-flow-en.svg` shows "Gemma 3 4B". It, `-feature-matrix-en.svg` and `-privacy-hub-en.svg` are referenced only in `src/data/image-dimensions.json`: unused leftovers, can be deleted with their entries.
- `rtx4090-70b-reality-ar.svg` title renders with misplaced parentheses (bidi). The title line was not changed by this commit.

## Passed

- Changed SVGs (29): XML parses. New text matches the page: RTX 4090 (~26 GB, does not fit, CPU offload, about 40 GB), Atomic Chat (Gemma 4 E2B), per-tier footer (iPhone 14 Pro), quantization ko (x0.50, same as the other languages), iPad footnote de/ja/zh (12 GB, same as en and the others).
- Layout: rendered all 9 RTX files, iPad de/ja/zh, quantization ko/en, per-tier de/ja, Atomic Chat ar/en. No overflow or broken cells.
- Removed files (9 vision VRAM charts, 1 coding-assistant chart): no reference in src, public, scripts or data files. The only remaining mention is `reports/image-localization-gaps.csv` (a report). image-dimensions.json parses.
- Other "already fine" spot-checks: iPhone tier (en, ja), AnythingLLM (en, zh), Msty (en, ko), screenwriting context window (en, fr), Termux setup (en, ar), two modes (en, ko), mobile decision flow (en, zh), both smart-home charts (en). No superseded model or wrong figure found against the page text.
- Held pages: the commit touches only pictures, image-dimensions.json and the status file. No changed or removed picture belongs to a `pairs[].hold` page; the long-context charts are unchanged.
