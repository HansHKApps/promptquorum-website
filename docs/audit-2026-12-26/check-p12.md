# Packet 12 independent check, round 1

Verdict: **FAIL**

43 findings (F0492-F0534): 36 FIXED, 5 not fully fixed (F0506, F0526, F0528, F0532, F0533), 2 skipped with good reason (F0527 testing claim, F0534 held page).

## Open items (fix in all locales, including JSON-LD)

1. **F0532, HIGH (the version bump made the platform text false).** filesorter.app (features page and download page, read 2026-12-26) says Mac downloads need Apple Silicon and macOS 26 or later; the only DMGs are arm64. The CHANGELOG says 2.0.0 made macOS 26.0 required, and the README says the same. The page still offers M1 to M5 and Intel disk images and says README and download page differ.
   File `src/lib/power-local-llm/articles/ai-file-sorter-review.ts`:
   - macOS install row, lines 129/463/765/1067/1369/1671/1973/2275/2577: "Disk image for Apple Silicon, macOS 26 or later, on the download page; not signed with an Apple certificate, so approve it once" (keep the links).
   - Operating system row, lines 146/480/782/1084/1386/1688/1990/2292/2594: "Windows 10 version 1809 or later per the Microsoft Store listing; macOS 26 or later on Apple Silicon since version 2.0.0; Linux packages on the download page".
   - macOS limitation, lines 244/578/880/1182/1484/1786/2088/2390/2692: "The builds are not Apple-signed, and they need Apple Silicon with macOS 26 or later."
   - `src/lib/power-local-llm/apps/ai-file-sorter.ts` lines 25 and 41: remove M1-M5/Intel and v1.9.2 from the evidence notes.
2. **F0532, MEDIUM.** `apps/ai-file-sorter.ts:56` `pqReview.date: '2026-10-28'` with `version: 'v2.1.2'` shows "v2.1.2 (28 October 2026)" in the directory drawer; 2.1.2 did not exist then. Set the date to the day the release was re-checked (2026-12-26), or keep v1.9.2.
3. **F0532, LOW.** Lines 135/469/771/1073/1375/1677/1979/2281/2583: the CHANGELOG puts the Light edition in 2.1.0, not 2.1.2. Say "the smaller Light edition arrived with 2.1.0".
4. **F0526, HIGH (new impossible number).** M3 Pro has 150 GB/s (https://support.apple.com/en-us/117736), and the 32B model is about 20 GB, so the ceiling is about 7 tok/s. "about 10-15 tok/s (est.)" cannot be right. `deepseek-vs-qwen-local-comparison-2026.ts` lines 122, 298, 473, 613, 1053: "about 4-7 tok/s (est.)".
5. **F0528.** Same file, lines 903 and 907 (ja FAQ and JSON-LD): "両方の7Bモデル" to "7B/8Bモデルはどちらも".
6. **F0506.** `gpu-vs-cpu-vs-apple-silicon.ts`, FAQ and JSON-LD answers to "Is GPU or CPU better" and "How much faster is GPU vs CPU" (lines 162, 205, 311, 359, 465, 513, 619, 658, 764, 806, 912, 954, 1060, 1098, 1204, 1242, 1348, 1391): they give M5 Pro "40-60 tok/s" with no model size next to "30B". Write "40-60 tok/s on 8B models" and "30B at about 20-30 tok/s".
7. **F0533.** `ai-file-sorter-review.ts:253` (en): "three ... tools with a review, neither of which" to "none of which". Line 1493 (ja): "どちらも" to "いずれも".

## Suggested, not blocking

- `backyard-ai-review-local-roleplay-2026.ts` lines 172, 363, 554, 745, 936, 1127, 1318, 1509, 1700: the "Start Guide" source now shows only the shutdown notice. Link a web.archive.org copy or drop the "setup, model selection, feature overview" description.
- `deepseek-...ts` pt and ko each carry a duplicated FAQ question (present before this packet).
- GPU page: the 30B speed figures for M5 Pro (20-30) and M5 Max (35-50) are above the page's own "bandwidth / model size" formula. These figures predate this packet; for the next round.
- M5 Pro 64 GB at $2,899: the Apple newsroom page does not state this price. Not verified by me.
- `dateModified` stays 2026-12-11 on rewritten pages (Backyard, DeepSeek, GPU).
- exo hero pictures (9 files) were removed although I saw nothing wrong in the English one; the picture rule says top-200 pages get pictures shrunk. The TTS hero was outdated (it says Ollama has no built-in TTS), so removing it is justified.

## Outside packet 12, blocks the build of this branch

`node scripts/validate-internal-links.mjs` exits 1: 27 links to `/local-llms/best-gpu-buying-guide-local-llm-2026` (no such slug) in `src/lib/local-llms/articles/local-llm-hardware-guide.ts`. Main has none; commit 372c4cf2b added them. The page is at `/power-local-llm/best-gpu-buying-guide-local-llm`.

## Checks

- Held pages and protected control pages: no changed file matches; `check-protected-pages --base=1a0191772`: 8 active, no unrecorded change.
- Parse check of the 10 changed .ts files: 0 errors. No full tsc.
- Table rule (header max 40, cell max 110), run over the packet range: passed (9 article files).
- `check:page-updater` exit 0 (its edit-history phrase list is non-blocking and site-wide), `test:article-skin` passed, month drift passed, local currency passed.
- 73 deleted pictures, SVGs and 2 static decks: no reference from any source file, no link to either deck URL. Only `src/generated/content-metadata.json` (rebuilt by prebuild) and two old generator scripts still name some files.
- Outside facts re-read: DeepSeek model card scores, AI File Sorter release/CHANGELOG/site, backyard.ai notice, Apple M6/M5 Pro/M5 Max figures, RTX 5080/5090 prices.
- Not done: the other 8 languages were read in changed passages only; fr, ja, zh and ko number checks were partly by pattern search.

## Risk gate (risk-checker skill; read-only; changed passages in 9 languages, EN and DE)

Refresh integrity: N/A (audit fix, not a refresh run). Real testing claims not counted (owner rule).

| File | Gate | Score | Note |
|---|---|---|---|
| ai-file-sorter-review.ts | Risk gate: REVIEW | 9/10 | HIGH: false platform support for a named product (item 1) |
| deepseek-vs-qwen-local-comparison-2026.ts | Risk gate: REVIEW | 9/10 | HIGH: unsupported speed estimate (item 4) |
| backyard-ai-review-local-roleplay-2026.ts | Risk gate: PASS | 9/10 | MEDIUM: source description |
| gpu-vs-cpu-vs-apple-silicon.ts | Risk gate: PASS | 10/10 | MEDIUM only (item 6) |
| best-tts-for-ollama.ts | Risk gate: PASS | 10/10 | scan hits are hedged or predate the packet |
| exo-review.ts | Risk gate: PASS | 10/10 | |
| open-llm-vtuber-review.ts | Risk gate: PASS | 10/10 | |
| web-search-mcp-review.ts | Risk gate: PASS | 10/10 | |
| best-mini-pc-for-local-llm.ts | Risk gate: PASS | 10/10 | |

Pattern audit, not legal advice.
