
# Check: unit 0, /local-llms/best-ai-coding-assistant-local-llm (26 Dec 2026)

Result: FAIL (one HIGH open, one link regression)

Findings: 13. F0405-F0417 all FIXED against their own wording. Section 0 items a-j done. Section G decision-tree note done (reference removed).

Open:
1. HIGH, new (not in F-list): Sourcegraph Cody reaches end of life on January 31, 2027 (https://sourcegraph.com/blog/sunsetting-cody-future-of-code-intelligence, dated November 9, 2026). All 9 locales still recommend Cody (EN lines 11, 26, 39, 51, 62, 77-80, 146-154, 218-231, 278, 282, 330, 402). The repo already states the date: power-local-llm/articles/sourcegraph-cody-review.ts:225. Add a row to product-status.md.
2. Regression, outbound-link rule: openai-compatible-api link lost its locale prefix at lines 893 (es), 1366 (ar), 2294 (de), 2743 (fr), 3108 (ja), 3473 (zh), 3946 (ko).
3. MEDIUM: JetBrains plugin is not open source (cline/cline README), table and Cline section imply Apache 2.0 for it (EN lines 124, 197; same keys in all locales).

Risk gate: REVIEW. Score 9/10. Per locale (9): CRITICAL 0, HIGH 1 (Cody), MEDIUM 1 (Cline licence), LOW 0. Citations not fetch-verified by the skill flag; main vendor pages fetched in this check. Pattern audit, not legal advice.
Refresh integrity: 1493 removed/replaced lines (script FAIL); removals belong to the audit rewrite, copy overlap not checked.
Checks: check:page-updater exit 0; test:article-skin pass; month drift pass; localized titles pass; local currency ok; internal links pass; tsc no error in the file; check:claims not run (dateModified unchanged).

## Round 2 re-check (commit b26158938, final)

Result: PASS

The three open items are closed in all locales: Cody end of life 2027-01-31 applied (9/9), openai-compatible-api locale prefix restored (8 non-EN blocks with that link; pt has none), Cline JetBrains plugin marked not open source (9/9, table and section). "Tested with" list restored as on main (en es ar pt de fr ja ko; zh had none). F0408: SKIPPED WITH GOOD REASON.

Non-blocking:
- Tense: "until the end date Cody was sold as part of Sourcegraph Enterprise" at lines 217, 662, 1131, 1604, 2051, 2496, 2902, 3263, 3687.
- EN line 62 "Ollama 0.30.8 (latest stable)" is undated (other locales say June 2026); restored as on main, owner's call.
- Owner question: the June 2026 setup-timing test block (en es ar pt fr ja ko on main) stays removed under F0413; it is also a testing claim.

Risk gate: PASS. Score 10/10. Per locale: CRITICAL 0, HIGH 0, MEDIUM 0, LOW 1 (tense), en LOW 2. Pattern audit, not legal advice.
Refresh integrity: script reports removed lines; justified by F0405-F0417 and the Cody fix. Copy overlap not checked.
Checks: check:page-updater exit 0; test:article-skin, month drift, localized titles, internal links pass; tsc no error in the file.

---

# Check: packet 1, half 1, F0001-F0019 (26 Dec 2026)

Result: FAIL (1 HIGH risk finding, 1 repo check failing on the mini PC page)

Findings: 19 (commits 37f775f8b 6b512a67d fe890e014 5321de8c8 adb1e70f5).

| F | Verdict | Note |
|---|---|---|
| F0001-F0004 | FIXED | 9 locales; R1 row replaced; 24B GGUF 14.33 GB and apache-2.0 confirmed on Hugging Face (cognitivecomputations/* redirects to dphn/*) |
| F0005-F0008 | FIXED | hub-content.ts and schema.ts |
| F0009-F0011 | FIXED | |
| F0012-F0014 | FIXED | quantization picture reference removed in 9 locales, replaced by text |
| F0015, F0016, F0019 | FIXED | |
| F0017, F0018 | FIXED | prices and stock NOT independently verified (bee-link.com 403; minisforum/gmktec 429; web search inconclusive) |
| Section F, Qwen3 30B-A3B | SKIPPED WITH GOOD REASON | data/model-registry.json: Qwen3-30B-A3B status current |

Sections B, C, G: no open item naming these five pages.

Open:
1. HIGH (R12, above the fold, JSON-LD), best-mini-pc-home-assistant-local-ai.ts: EN lines 17, 19, 22, 35, 40, 42, 77, 375 say "from about $799" as current, while lines 89/100 say the Beelink store no longer listed this model on 2026-12-26. Same keys in all 9 locales. Fix: "about $799 (Beelink list price on 25 October 2026)", or drop the price from metaDescription, twitterDescription and JSON-LD description.
2. check:page-updater exit 1: same file, ja and ko have USD prices and no local currency or fallback note (not new on this branch). Add to the price note, ja (line 2521) "価格は地域・販売店により異なります。", ko (line 1708) "한국에서의 가격은 다를 수 있습니다." (The other failure in that run, best-mac-for-local-ai-2026, is outside this unit.)

Non-blocking:
- public/images/uncensored-...-model-comparison-{lang}.svg still says "Refusal Rate" and names wrong models; no article references them (only src/data/image-dimensions.json).
- dateModified not moved on any of the five pages, although the mini PC page now states a 2026-12-26 check.

Risk gate (risk-checker skill invoked; LIMITED COVERAGE: scan hits, trigger search and changed passages reviewed, NOT the full sentence-by-sentence read of the five files; arXiv citations not fetched; pattern audit, not legal advice):
- uncensored-local-llm-creative-writing-ethics.ts: no CRITICAL/HIGH found (provisional PASS)
- local-llms/hub-content.ts (+ schema.ts): no CRITICAL/HIGH found (provisional PASS)
- best-cpu-only-llm.ts: no CRITICAL/HIGH found (provisional PASS)
- small-local-llm-models.ts: no CRITICAL/HIGH found (provisional PASS)
- best-mini-pc-home-assistant-local-ai.ts: Risk gate: REVIEW (HIGH 1 per locale, open item 1)

Refresh integrity: script lists removed/replaced lines in all files; all inspected changes belong to F0001-F0019; not every removed line was checked one by one. Copy overlap not checked.
Checks: test:article-skin pass; month drift pass; check-protected-pages pass; claim re-check 0 required; localized titles OK; tsc no error in the six files; check:page-updater FAIL (open item 2).

## Round 2: packet 1, half 1 (26 Dec 2026, commit bb9910a00)

Result: PASS. No open items.

Round 1 open items:
1. Mini PC price (HIGH R12): closed. Above the fold now reads "about $799 (Beelink list price on 25 October 2026)" in all 9 locales; metaDescription, twitterDescription and JSON-LD description carry no $799.
2. ja/ko price fallback notes: closed. Both sentences present; validate-local-currency no longer lists the mini PC file.
No new error found in the changed lines.

Risk gate (risk-checker; owner-accepted scope: EN and DE read in full sentence by sentence, other 7 locales unread except changed passages; keyword lists, anchors and URLs not read; outside facts and cited sources not re-fetched in this round; pattern audit, not legal advice):
- uncensored-local-llm-creative-writing-ethics.ts: Risk gate: PASS (no CRITICAL/HIGH)
- local-llms/hub-content.ts + schema.ts: Risk gate: PASS (no CRITICAL/HIGH)
- best-cpu-only-llm.ts: Risk gate: PASS (no CRITICAL/HIGH)
- small-local-llm-models.ts: Risk gate: PASS (no CRITICAL/HIGH)
- best-mini-pc-home-assistant-local-ai.ts: Risk gate: PASS (no CRITICAL/HIGH)

Non-blocking (MEDIUM/LOW, not required for merge):
- Mini PC cost-tier item: de/es/fr/pt say "from ~$799", EN says "~$799" (dated in all).
- Uncensored: the French art. 227-23 wording with "including with fictional framing" may overstate the law for text-only fiction (errs on the cautious side).
- Hub FAQ (RTX 3060) tokens/sec figures and small-models "independent x86 reports 8-48 tok/sec" have no linked source.
- CPU-only: single-channel laptop estimate is 7-10 tok/s in the table, 5-10 tok/s in one FAQ.

Checks: test:article-skin PASS; month drift PASS (1823 files); tsc no error in these files; check:page-updater exit 1, the only INCOMPLETE line in the localization output shown is best-mac-for-local-ai-2026 (outside this unit).


# Check: packet 1, half 2, F0020-F0057 (26 Dec 2026)

Result: FAIL. Findings counted: 38.

| F | Verdict |
|---|---|
| F0020 | PARTLY (8 of 9 languages; ko FAQ missed) |
| F0021, F0022 | SKIPPED WITH GOOD REASON (held page) |
| F0023 | PARTLY (article text and perception SVGs fixed; hero pictures and slide deck keep old speeds) |
| F0024 | PARTLY (slide deck keeps "or Qwen3 4B, 20-35") |
| F0025-F0027 | FIXED |
| F0028 | PARTLY (ja, ko, pt) |
| F0029-F0031 | FIXED |
| F0032 | PARTLY (ja) |
| F0033-F0037 | FIXED |
| F0038-F0040 | FIXED (GitHub releases and /mac page read 26 Dec 2026) |
| F0041, F0042, F0044, F0046, F0048, F0050-F0057 | FIXED |
| F0043, F0045 | SKIPPED WITH GOOD REASON (owner rule) |
| F0047 | PARTLY (de) |
| F0049 | PARTLY (English fixed; new error in de/zh S22 FAQ) |

Owner notes. F0043: the page itself dates the MLC Chat APK to Sept 2024 (Snapdragon 8 Gen 2 build) but reports Qwen3 1.7B and Phi-4 Mini figures, models released later, so those figures cannot come from that APK as shipped. F0045: the page calls Layla and Private AI figures "CPU-path estimates", so those rows cannot be PromptQuorum measurements. Nothing changed.

## Open items

fastest-local-llms-low-end-pcs (src/lib/local-llms/articles/)
- HIGH F0023: speed-by-tier-hero-{9 langs}.webp show 25-40 / 15-25 / 8-15. Remove that heroImage (and section image) in all 9 blocks (no new pictures).
- HIGH F0023/F0024/F0027: public/presentations/fastest-local-llms-low-end-pcs-static.html (embedded on the page) keeps 25-40, 15-25, 8-15, 20-35 and "or Qwen3 4B" in en/de/fr/ja/zh (lines 7, 370-444, 498, 519-593, 647 ff). Correct to 15-30, 8-18, 5-9, 12-22, drop "or Qwen3 4B", "slow" threshold 10, or remove the embed.
- LOW: unused speed-by-tier-{en,es}.svg and cpu-vs-gpu-*.svg in public/images keep old numbers.

best-mac-for-local-ai-2026.ts
- HIGH F0020: line 5287 (ko) "32GB 한계로 30B와 70B 모델은 제외됩니다" -> "32GB 한계로 70B 모델은 제외되고, 30B-34B는 짧은 컨텍스트에서 아주 빠듯합니다".

best-local-llm-apps-iphone-2026.ts
- F0028: ja 2192 "このガイドで唯一のアプリです" -> "比較した6つのアプリの中で唯一のアプリです"; ko 5986 "이 가이드의 유일한 앱입니다" -> "비교한 여섯 앱 가운데 유일한 앱입니다"; pt 6937 "É o único app aqui que expõe..." -> "Entre os seis apps comparados, é o único que expõe o modelo de base no dispositivo da Apple como interface de chat."; pt 6950 "único app deste guia" -> "Entre os seis apps comparados, o Locally AI é o único que consegue...".
- F0032: ja 2675 -> "同じサイズクラスの新しい選択肢として、Qwen3.5 2Bがあります。"

best-local-llm-apps-android-2026.ts
- F0047: de 1278 -> "Damit liegt Layla auf dem Snapdragon 8 Elite hinter den GPU-Apps (~14 Token/Sek. für Phi-4 Mini), aber vor Private AI und Ollama; der Wert ist über alle Android-Chipsets konsistent."
- F0049: de 1752 "~8–16" -> "~8–12"; zh 4530 -> "约8–12 token/秒".
- New error, NPU FAQ leftover sentence, delete: fr 2681 " Les cinq autres applications utilisent CPU ou GPU Vulkan."; ja 3595 "他の 5 つのアプリは CPU または Vulkan GPU を使用。"; zh 4526 "其他5款应用使用 CPU 或 Vulkan GPU。"; es 5436 " Las otras cinco apps usan CPU o GPU Vulkan."; pt 6346 " Os outros cinco apps usam CPU ou GPU Vulkan."; ar 7256 " التطبيقات الخمسة الأخرى تستخدم CPU أو GPU Vulkan."; ko 8170 " 다른 5개 앱은 CPU 또는 GPU Vulkan을 사용합니다."

Outside the findings (not blocking)
- locally-uncensored-review.ts: "Since version 3.1.0 ... Android APK" (en 310, de 631, others +-0 in their block) and "3.1.0 ... brought the Android APK" (en 311, de 632): v3.0.7 (19 Oct 2026) already shipped an APK. apps/locally-uncensored.ts:50 version still '3.0.2'.
- Android: en 270/de 1180 "Tensor G4 ... CPU or Vulkan-GPU" vs "Tensor CPU-only"; "30-40%" (en 315/de 1225) unsourced.

## Risk gate (EN and DE read in full; other locales only changed passages)

- best-mac-for-local-ai-2026.ts: Risk gate: PASS (0 CRITICAL, 0 HIGH; MEDIUM/LOW only)
- fastest-local-llms-low-end-pcs.ts: Risk gate: PASS (0 CRITICAL, 0 HIGH in article text; deck/hero contradiction listed under F0023)
- best-local-llm-apps-iphone-2026.ts: Risk gate: PASS (0 CRITICAL, 0 HIGH)
- locally-uncensored-review.ts: Risk gate: PASS (0 CRITICAL, 0 HIGH; 1 MEDIUM, APK version)
- best-local-llm-apps-android-2026.ts: Risk gate: PASS (0 CRITICAL, 0 HIGH; MEDIUM items above)
- Refresh integrity: script reports FAIL on all 5 (removed/replaced lines 131/503/130/45/477); these are the audit's corrections. Removed lines were not each justified one by one. Copy overlap not checked.

## Repo checks

- check:page-updater: exit 1 (1675 edit-history phrases site-wide; best-mac localization INCOMPLETE: USD without local currency note in de/fr/es/pt/ko, held page). Not shown to be caused by these commits.
- test:article-skin, validate-month-drift, freshness tier, localized titles (changed), volatile numbers, tsc (these 5 files): OK. check:claims not run (no argument form given).

## Round 2 re-check of packet 1, half 2 (commit 28e7c3da5)

Result: FAIL, one item open.

Verified fixed: F0020 (ko), F0023 (hero and section pictures removed in 9 locales, deck speeds), F0027, F0028, F0032, F0047, F0049, NPU FAQ sentence (7 locales), Android APK "since 3.0.7" (9 locales, matches GitHub releases), tile pqReview.version 3.1.9. No new error found.

Open:
- F0024 (ja only): public/presentations/fastest-local-llms-low-end-pcs-static.html:828 "Llama 3.2 3BまたはQwen3 4B" -> "Llama 3.2 3B".

Risk gate (changed passages only):
- fastest-local-llms-low-end-pcs.ts: Risk gate: PASS (changes are picture removals only)
- best-mac-for-local-ai-2026.ts: Risk gate: PASS
- best-local-llm-apps-iphone-2026.ts: Risk gate: PASS
- best-local-llm-apps-android-2026.ts: Risk gate: PASS
- locally-uncensored-review.ts: Risk gate: PASS
- apps/locally-uncensored.ts: Risk gate: PASS (version and check date only)

Checks: tsc (changed files), article skin, image schema, app directory data, app activity, localized titles, month drift, deck script syntax: OK.

## Final independent check: packet 1 last open line

Result: **PASS.** public/presentations/fastest-local-llms-low-end-pcs-static.html:828 (ja) now reads "Llama 3.2 3B, 12-22 tok/s with the iGPU" (fixed in 9b6bfba88) and agrees with its neighbours (823-829) and the other Llama 3.2 3B lines; no old speed ranges are left in the deck and its script parses. The held Mac page is no longer in git diff origin/main...HEAD; no held or protected file in the diff, protected-pages check has no unrecorded change, merge with origin/main has no conflict. No other re-read.
