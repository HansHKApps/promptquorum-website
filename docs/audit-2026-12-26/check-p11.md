# Independent check, packet 11, round 1 (2026-12-26)

Base a365e2fc6, checked head aeac9b80a. Findings: 29 (F0463-F0491).

## Verdict: FAIL (2 findings PARTLY, plus one cross-page contradiction to fix)

## Per finding

| Finding | Verdict |
|---|---|
| F0463 | PARTLY |
| F0464-F0477 | FIXED |
| F0478 | SKIPPED WITH GOOD REASON (real testing claim, owner rule) |
| F0479 | FIXED |
| F0480 | FIXED (seoTitle names only Cursor; accepted) |
| F0481 | PARTLY |
| F0482-F0486 | FIXED |
| F0487 | SKIPPED WITH GOOD REASON (8808372ba dropped the year from the URL, old URL redirects) |
| F0488-F0491 | FIXED |

## Open items

### 1. F0463, src/lib/prompt-engineering/articles/prompt-building-blocks.ts
- Line 2830 (zh metaDescription) still says every prompt needs 5 parts. Replace with:
  `完整的AI提示词包含5个部分：角色、任务、输入、约束条件和输出格式。简单任务只需其中一部分。了解每个部分如何提升输出结果质量，并获取适用于不同AI模型的可复制模板。`
- Title picture public/images/prompt-building-blocks-5-blocks-overview-hero-{en,de,es,ar,pt,fr,ja,zh,ko}.webp still carries the old absolute subtitle (EN: "...work on every LLM. Miss one and quality drops."). Fix: remove the heroImage and section image references to it (lines 20, 156, 478, 614, 935, 1285, 1633, 1962, 2108, 2391, 2585, 2831, 3095, 3232) and the files. No re-render without an owner order.
- LOW, optional: description lines 52, 945, 1642 still say every prompt needs them (matches the page title).

### 2. F0481, src/lib/local-llms/articles/local-llms-with-vscode-cursor.ts
zh and ja seoTitle still promise local code completion in Cursor, which the body now denies.
- Line 1176 (ja): `VS CodeでローカルLLM：設定ガイド（Cursor／Grok Buildの注意点）2026`
- Line 1568 (zh): `VS Code本地大模型设置指南（含Cursor/Grok Build说明）2026`

### 3. Balcony UL 3700: conflicts with sibling pages
src/lib/balcony-solar/articles/best-balcony-solar-kits-2026.ts says no whole-system UL 3700 certification exists (Bright Saver statement, dated 2026-12-14 only at line 98). Hoymiles announced on 16 December 2026 a system-level certification passed on 22 October 2026. best-balcony-solar-microinverters.ts (62, 126, 163) and hoymiles-microinverter-balcony-solar.ts (30, 81) already report it. pv magazine USA, 17 December 2026, checked: the CSA certificate covers HiFlow Pro 360-500 W only together with specified third-party components.
Fix in all 9 locales, at EN lines 65 and 164 and their counterparts; date the Bright Saver statement (14 December 2026) there and check lines 38 and 143:
- EN: "Hoymiles said on 16 December 2026 that a system-level UL 3700 certification with specified third-party components had passed on 22 October 2026 (pv magazine USA, 17 December 2026). PromptQuorum has not seen the certificate, and this is not a Bright Saver kit."
- DE: "Hoymiles erklärte am 16. Dezember 2026, dass eine UL-3700-Zertifizierung auf Systemebene mit festgelegten Drittkomponenten am 22. Oktober 2026 bestanden wurde (pv magazine USA, 17. Dezember 2026). PromptQuorum hat das Zertifikat nicht gesehen, und es handelt sich nicht um ein Bright-Saver-Kit."

## Images on the VS Code page
No reference to any of the deleted files remains (git grep over src, public, scripts, docs), no image or caption field is left on the page, image-dimensions.json is cleaned. Only leftover: a generator key at scripts/gen-batch05-heroes.mjs:145 (harmless).

## Risk checker (EN and DE read in full; other languages: changed passages)

| File | Gate line | Highest finding |
|---|---|---|
| local-llms-with-vscode-cursor.ts | Risk gate: PASS | LOW |
| lemonade-review.ts | Risk gate: PASS | LOW |
| openmausbot-review.ts | Risk gate: PASS | LOW |
| sillytavern-vs-agnai-vs-risuai-roleplay.ts | Risk gate: PASS | LOW (testing claims not assessed, owner rule) |
| prompt-building-blocks.ts | Risk gate: PASS | LOW (item 1) |
| gmktec-evo-x2-local-ai-workstation.ts | Risk gate: PASS | LOW |
| mac-mini-m4-local-llm.ts | Risk gate: PASS | LOW |
| best-balcony-solar-kits-2026.ts | Risk gate: PASS | MEDIUM (item 3, stale claim, attributed) |
| local-whisper-home-assistant.ts | Risk gate: PASS | LOW |

No CRITICAL or HIGH finding. Refresh integrity: the script reports FAIL on removed or replaced lines for all 9 files; the removals I checked are justified by the findings. Copy overlap not checked (no competitor file).
Pattern audit, not legal advice.

## Repo checks
- Parse check of the 11 changed .ts files with the typescript package: 0 diagnostics. An earlier tsc --noEmit showed only 2 unrelated errors in scripts/test-mcp-spec.ts (missing modules).
- check:page-updater: incomplete only for gmktec and openmausbot (USD without local currency, pre-existing).
- test:article-skin, month drift (1823 files), localized titles, app activity, protected pages: pass.
- validate-internal-links: FAILS, outside this packet: src/lib/local-llms/articles/local-llm-hardware-guide.ts (ko, about lines 8168 and 8189) links /ko/local-llms/best-gpu-buying-guide-local-llm-2026, which is not in the slug map. This blocks the build.
- No held or control page is among the 9 pages.

## Notes (not blocking, mostly older than this packet)
- local-llms-with-vscode-cursor.ts: page largely rebuilt but dateModified not moved; non-EN related link labelled "How to Install LM Studio"; zh Sources heading 源代码 should be 来源; AR about line 1872 "لا يوجد مجموعة" should be "لا توجد مجموعة"; the "Cursor acquires Continue" source (thenewstack.io, fetch returned 403, unverified) supports no body sentence.
- gmktec lines 372-374: DE "**Nichts:**" should be "**Nicht für:**".
- prompt-building-blocks.ts line 856: "Geschätsinhaber" should be "Geschäftsinhaber".
- local-whisper-home-assistant.ts line 791: DE heading sentence is garbled ("Verbessern Sie ein gutes Mikrofon ...").
- apps/openmausbot.ts header comment still names v0.1.155 as latest.

---

# Round 2 check (commit 94d115f67, 2026-12-26, final)

## Verdict: PASS

- Item 1 (F0463): CLOSED. zh metaDescription uses the proposed wording. The 9 title pictures are deleted; no reference remains in src, public or data files (only this report and the generator key in scripts/gen-pe-overview-heroes.mjs, harmless). Their captions were removed with them; no orphan caption or "see the picture" text found. The remaining quick-reference pictures and captions are intact.
- Item 2 (F0481): CLOSED. ja and zh seoTitle use the proposed wording.
- Item 3 (balcony UL 3700): CLOSED in all 9 languages (4 places each): Hoymiles statement attributed, dated, pv magazine USA cited, "certificate not seen" and "not a Bright Saver kit" stated, Bright Saver statement dated 2026-12-14. Same source URL as the sibling pages.
- Minor fixes (DE "Nicht für", AR grammar, DE typo and heading, zh "来源", related-link labels, unused Cursor/Continue source removed in 9 languages, openmausbot comment): no new errors found.
- Parse check of the 7 changed .ts files: 0 diagnostics. Net diff contains none of the held or control pages; check-protected-pages passes.

## Risk checker (changed passages of the 6 changed articles)

Risk gate: PASS. No CRITICAL, HIGH or MEDIUM finding in the changed passages; the round 1 MEDIUM (stale UL 3700 claim) is resolved.
Refresh integrity (base d22e617aa): the script flags replaced lines in 5 files; each is justified (picture removal, round 1 items, grammar, wording, unused source). Copy overlap not checked (no competitor file).
Pattern audit, not legal advice.
