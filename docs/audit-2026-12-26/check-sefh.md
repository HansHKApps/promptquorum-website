# Check of session/top200-sefh (sections E, F, H), 2026-12-26

## Verdict: FAIL

Diff checked: origin/main...HEAD. Scope: only what this branch changed. No article was edited.
Paths: HG = src/lib/local-llms/articles/local-llm-hardware-guide.ts

## Must fix

1. CRITICAL (risk R6, false citation, all 9 languages). HG says the RTX 5060 Ti 16 GB is listed from ~$829 "per GPU buying guide, 2026-12-21".
   /power-local-llm/best-gpu-buying-guide-local-llm says ~$840 (BuySellRAM, 10-11 December 2026) and contains no $829.
   The $829 is Tom's Hardware's (confirmed: tracker row "RTX 5060 Ti 16GB $829", page modified 2026-12-21).
   Lines: 121, 242, 263, 678, 936, 1110, 1231, 1252, 1667, 1926, 2100, 2221, 2242, 2657, 2916, 3090, 3211, 3232, 3647, 3906,
   4082, 4203, 4224, 4639, 4898, 5072, 5193, 5214, 5630, 5889, 6065, 6186, 6207, 6622, 6882, 7056, 7177, 7198, 7613, 7872,
   8047, 8168, 8189, 8661, 8954.
   Replacement: change the attribution (link or plain name) to
   "[Tom's Hardware GPU price tracker](https://www.tomshardware.com/pc-components/gpus/lowest-gpu-prices-tracking), 2026-12-21",
   with the localized wording already used for that tracker elsewhere in the same locale. In FAQ and JSON-LD use the plain name without a link.

2. HIGH (contradiction, all 9 languages). Dual RTX 5090 still costs "~$9,000-9,400 (2x)" next to a single card at $6,999.
   HG:257, 1246, 2236, 3226, 4218, 5208, 6201, 7192, 8183.
   Replacement: "~$14,000 (2×)"; de HG:4218 and es HG:1246 "~$14.000 (2×)". Keep each line's own format otherwise.

3. HIGH (R20, zh not updated). src/lib/local-llms/articles/best-amd-gpus-local-llm.ts:3090 and :3238 still say 30%至40%.
   Replacement: 3090 "约为其20%至30%"; 3238 "约为RTX 5090的20%至30%".

4. Contradiction on a changed page (all 9 languages). src/lib/local-llms/articles/lobechat-review.ts:94, 424, 724, 1024, 1324, 1624,
   1924, 2224, 2524 still say the repository was last updated on 11 December 2026. The same page now says 26 December 2026.
   Replacement: change that date to 26 December 2026 in each locale's own format.
   Same pass: the basis statement (line 99 and the matching line in each locale) says "checked on 11 December 2026" although the
   page cites a 26 December release. Append "; version and release details re-checked on 26 December 2026" (localized).

5. Section E left undone in a file the branch changed. public/presentations/local-llm-hardware-guide-2026-static.html:436, 587, 738,
   889, 1040 still show the RTX 5060 Ti as $679+, while the article says ~$829.
   Replacement: 436 "Budget (~$829)"; 587 "Budget (~$829)"; 738 "Budget (~829 $)"; 889 "バジェット (~$829)"; 1040 "预算型 (~$829)".

## Risk-checker (changed text only; unchanged text of these long files was not re-read)

| File | Gate | Note |
|---|---|---|
| local-llm-hardware-guide.ts | BLOCK | item 1 CRITICAL, item 2 HIGH |
| best-amd-gpus-local-llm.ts | REVIEW | item 3 HIGH |
| lobechat-review.ts | PASS for risk classes | item 4 is a factual contradiction (MEDIUM) |
| big-agi-review.ts | PASS | |
| laptop-vs-desktop-local-llm.ts | PASS | |
| mac-mini-m5-local-ai-server.ts | PASS | |
| mobile-llm-models-phi4-gemma-smollm.ts | PASS | |

Refresh integrity: the script reports removed lines on the price and version pages (FAIL by script); the changed lines read are
price, date, version or model replacements and count as justified. mac-mini: 0 removed. No competitor file, copy overlap not checked.

## Confirmed correct

- Tom's Hardware (modified 2026-12-21): RTX 5090 $6,999, RTX 4090 $4,799, RTX 5060 Ti 16 GB $829.
- Laptop page arithmetic: 6,999 / 290.0 = 24.1; 6,999 + 1,299 = 8,298. No old $6,499 / 3 December text found.
- GitHub: big-AGI v2.2.0 (23 Dec), LobeHub v2.3.12 (26 Dec, mac/Windows/Linux assets), KoboldCpp v1.127.1 (21 Dec),
  EverShelf tag v2.3.5 exists (latest is v2.4.1, as status says), manga-image-translator commit 35bb0de (23 Dec).
- Mac mini pt FAQ: 9 entries (EN 9).
- Mobile page: Gemma 4 E2B/E4B wording matches the rest of the page in the changed sentence.
- Registry: validate:registry OK. Official pages returned 200 and name the model for Claude 5.6, GPT-6.2 Cyber, GPT-Live-1.2,
  GLM-5.4, DeepSeek-V4.1-Flash-1214, MiniMax M4, Mistral 5 Nano, Cohere Transcribe 2 and Parse 5.1, Gemini Helium, MedGemma 2,
  Gemini Decision 2. Not verified: Kimi and Gemini deprecation notes (pages gave no readable text).
- No held page (pairs[].hold) or protected page is among the changed files. No real testing claim changed.

## Repo checks

- test:article-skin passes; test:app-activity last lines pass; changed .ts files parse (esbuild).
- validate-app-versions: 2 violations (orca, subtitle-edit), both listed as skipped in status-sefh.md.
- check:page-updater: 48 open status-sweep items in total, 0 in the changed article files.
- Not run: tsc, build.

## Notes, not blocking (outside what the branch changed)

- HG still gives RTX 5070 Ti ~$979 and calls it free of street-price premium; the Tom's tracker the page now cites shows $1,399.
- src/lib/power-local-llm/articles/local-llm-app-alternatives.ts still gives LobeHub v2.3.9 and KoboldCpp v1.126.2 (lines 207, 236, 248
  and the other locales).

*Pattern audit, not legal advice.*

## Round 2 (commit 74f6d2460): PASS

- Item 1 FIXED: all 45 lines attribute $829 to the Tom's Hardware GPU price tracker; localized wording reads correctly, brackets balanced.
- Item 2 FIXED: all 9 dual RTX 5090 rows show ~$14,000; no 9,000-9,400 left.
- Item 3 FIXED: zh lines 3090 and 3238 now 20% to 30%.
- Item 4 FIXED: repository date is 26 December in all 9 languages; re-check sentence added in all 9.
- Item 5 FIXED: the 5 deck rows show ~$829; no 679 left.
- Changed .ts files parse; test:article-skin passes; validate-app-versions unchanged (orca, subtitle-edit, listed as skipped).
- Risk gate on the changed text: PASS for all three files; the round 1 CRITICAL and HIGH items are closed. The non-blocking notes above still apply.
