# Check of packet 13, round 1 (fix commit 855362a8f)

**Verdict: FAIL** - two open items (F0537 in ja/ko, F0539 whisper poster).

## Open items

### 1. F0537 (PARTLY): ja and ko not updated
`src/lib/local-llms/articles/local-ai-workstations-strix-halo-vs-dgx-spark.ts`

- L1479 (ja): replace `PRO 495の192GB・256GB/sに対して小さくなっています` with
  `PRO 495の192GB・273GB/s（Frameworkの公表値）に対して小さくなっています`.
- L3264 (ko note): replace
  `192GB PRO 495의 대역폭은 저희가 읽은 자료에서 Framework나 AMD가 명시하지 않았습니다. 8533 MT/s의 256비트 버스로 계산하면 약 273 GB/s이지만, 독립적으로 측정된 값은 확인하지 못했습니다.`
  with
  `192GB PRO 495의 경우 [Framework의 사전 주문 발표](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192)는 273 GB/s로 명시하며, 이는 8533 MT/s의 256비트 버스와 일치합니다. 독립적으로 측정된 값은 확인하지 못했습니다.`

### 2. F0539 (PARTLY): platform-winner poster and imageAlt still say "published CPU results disagree"
`src/lib/power-local-llm/articles/local-whisper-stt-comparison.ts`, all 9 locales. The corrected text says the README CPU times are close. The poster itself shows "CPU: published results disagree" (viewed: en).

- Sections starting at `image:` L338 (en), 1129 (de), 1928 (fr), 2719 (ja), 3508 (zh), 4299 (es), 5103 (pt), and the matching ar and ko lines.
- Fix: in each of the 9 blocks remove `image`, `imageCaption` and `imageAlt` of that section, and drop the 9 files `public/images/local-whisper-stt-comparison-2026-platform-winner-hero-{lang}.webp` if nothing else references them. No new picture (owner rule).

## Verdicts

| Finding | Verdict |
|---|---|
| F0535, F0536 | FIXED |
| F0537 | PARTLY (item 1) |
| F0538 | FIXED |
| F0539 | PARTLY (item 2) |
| F0540-F0542 | FIXED |
| F0543 | FIXED (Continue GitHub: no longer maintained, final 2.0.0) |
| F0544 | FIXED (npm: 2.6.0, 2026-12-25, node >=24) |
| F0545-F0550, F0552, F0562 | FIXED |
| F0551 | SKIPPED WITH GOOD REASON (PromptQuorum is in no affiliate program) |
| F0553-F0561 | SKIPPED WITH GOOD REASON (held page ollama-on-mac-apple-silicon-setup-2026) |
| F0563 | FIXED (docs.frigate.video installation page) |
| F0564 | FIXED (ollama.com tags) |
| F0565, F0566 | SKIPPED WITH GOOD REASON (held page apple-silicon-vs-nvidia-gpu-local-llm) |

Count: 32 findings; 18 fixed, 2 partly, 12 skipped. No held or control page, picture or deck was changed.

## Risk check (EN+DE in full, other locales changed passages; SVGs and deck reviewed)

Refresh integrity: N/A (audit fix, not a refresh run). No CRITICAL or HIGH finding.

| File | Gate line |
|---|---|
| framework-desktop-local-ai-workstation.ts | Risk gate: PASS (10/10) |
| local-ai-workstations-strix-halo-vs-dgx-spark.ts | Risk gate: PASS (9/10; MEDIUM: ja/ko drift, item 1) |
| local-ai-agents-with-mcp.ts, 9 SVGs, deck | Risk gate: PASS (10/10) |
| local-ai-workstation-build-guide.ts | Risk gate: PASS (10/10) |
| local-whisper-stt-comparison.ts | Risk gate: PASS (10/10; MEDIUM: stale poster, item 2) |
| best-local-llm-document-summarization.ts | Risk gate: PASS (10/10) |
| local-ai-security-camera.ts | Risk gate: PASS (10/10) |
| minisforum-um890-pro-local-ai-review.ts | Risk gate: PASS (10/10; LOW: "no RAM upgrade needed for years", older text) |

## Repo checks

- tsc: only 2 errors, both in scripts/test-mcp-spec.ts (missing modules), none in changed files. MCP SVGs parse.
- test:article-skin, month drift, localized titles, freshness tier: pass.
- check:page-updater: INCOMPLETE "USD price in EN, no local currency or fallback note" on framework-desktop, strix, build guide, whisper, security camera, minisforum. Currency rule; not compared against the base commit.

## Optional, not blocking

- local-ai-workstation-build-guide.ts L199 and L261: "22B-33B" still lumps 22B with 33B.
- Same file, ko L4253: "카드이며, ... 경계선이며," reads better as "경계선이고".

# Round 2 check (commit 83c117211), final

**Verdict: PASS** - both open items are closed.

- F0537: FIXED. ja body and ko note now give 273 GB/s as Framework's figure; all 9 locales agree.
- F0539: FIXED. image, imageCaption and imageAlt removed in all 9 whisper blocks; 9 webp and 9 SVG platform-winner files deleted. No tracked file outside docs/audit-2026-12-26 references them; all other image paths in the article exist.
- Both changed .ts files parse with 0 errors; test:article-skin passes.
- Risk-checker on the changed passages: Risk gate: PASS (10/10), no findings. Refresh integrity: N/A (audit fix).
- No held page (seo-holdout.json) or control page (protected-pages.json) is in the net diff against origin/main.
