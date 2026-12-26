# Packet 2 check (F0058-F0171), diff bfcc3c839..HEAD -- src public

**Result: FAIL.** 114 findings: 99 FIXED, 12 PARTLY, 1 NOT FIXED (F0107), 2 SKIPPED WITH GOOD REASON (F0105 owner decision; F0108 no dated source).
PARTLY: F0059 F0070 F0075 F0086 F0099 F0115 F0121 F0123 F0126 F0141 F0150 F0152. All other numbers in the range: FIXED.
FIXED verdicts rest on the changed passages (all EN, DE mostly; other locales sampled) plus targeted 9-locale greps.

## Open items (one fix round)

0. BUILD BROKEN (F0107): best-amd-gpus-local-llm.ts:262 (en) unescaped apostrophe "Ollama's" in a single-quoted string; the file does not parse (888 tsc errors). Change to "Ollama\'s", then re-run tsc and check the other 8 locale lines of this sentence.

Paths: src/lib/local-llms/articles/ and src/lib/power-local-llm/articles/.

1. F0059 hero: what-are-local-llms.ts, all 9 heroImage show "15-40 tokens/sec". Remove heroImage (+ schema image naming it) in 9 blocks.
2. F0075 hero: best-local-ai-app-low-end-pc.ts, all 9 heroImage say llama.cpp needs compiling (also "May 2026", no GPT4All warning). Remove in 9 blocks.
3. F0115/F0121 hero: run-ai-on-tablet-ipad-android.ts, all 9 heroImage show remote "20-40 tok/s" and iPad Pro M5 "32-38". Remove in 9 blocks.
4. F0070: best-local-llms-2026.ts:530 delete " (artículo 28)"; :1354 and :1362 delete " (Artikel 28)".
5. F0086: best-local-llms-for-coding.ts:2325 (pt) "o Codestral 22B ou o Qwen3 8B" -> "o Codestral 22B ou o Qwen2.5-Coder 7B".
6. F0099: best-local-llms-for-coding.ts:1154,1808,2930,3560,4199,4841,5502 raw `<a href>` -> markdown link (only en/pt done).
7. F0123: run-ai-on-tablet-ipad-android.ts:1455,1904 (ja), 1960,2403 (zh), 3908 (ar) titles/headlines still name Galaxy Tab S10 and OnePlus Pad 2 -> "iPad Pro M5, iPad Air, Android" as in the other 6 locales.
8. F0126: local-llm-hardware-guide.ts:5704 (fr headline) -> "Matériel pour LLM local : GPU et Mac comparés".
9. F0141: local-llm-hardware-guide.ts:992,1984,2976,3968,4962,5955,6950,7942,8780 JSON-LD still "RTX 6000 Ada / A100 ... 48-80 GB"; table says "RTX PRO 6000 Blackwell / A100, 80-96 GB". Align. Same for server heading lines 598,1589,2581,3573,4567,5560,8538 (+ ja/zh) "Server (RTX 6000 Ada) ~$7,000, 48 GB": relabel as previous generation or align.
10. F0152: local-llm-hardware-guide.ts:4740 (de) "1-TB-SSD" -> "2-TB-SSD"; :5733 (fr) "SSD de 1 To" -> "SSD de 2 To".
11. F0150 / section E: best-amd-gpus-local-llm.ts lines 220,227,234,387 (+ same lines per locale: 637,644,651,804,1054,1061,1068,1221,1471,1478,1485,1638,1888,1895,1902,2055,2753,2760,2916,3178,3185,3192,3345,3619,3626,3633,3789) show used 4090 ~$2,250, used 3090 $1,000-1,400, 5090 $3,700-4,300; hardware guide/M5 page show $2,575-3,010, $1,500-1,725, $4,500-4,700. Use the dated InsiderLLM figures (recheck the "one-third to one-half" R9700 ratio: 1,299/4,500 is under one-third) and remove the AMD heroImage (all 9; shows the old prices).
12. New error: public/images/run-ai-on-tablet-model-by-device-{en,de,es,fr,ja,zh}.svg:42 "(OnePlus Pad 2, Pad 2)" -> "(OnePlus Pad 2)".
13. New error: public/images/run-ai-on-tablet-termux-setup-{de,fr,ja,ko,zh}.svg:48/60 give 15-25 tok/s for Snapdragon 8 Elite / Dimensity 9400+; article gives it for 8 Gen 3 / 9300. Delete the speed parenthesis.
14. geo-translation R1/R2 (check:page-updater INCOMPLETE): no local price or fallback note: apple-silicon-m5 (de fr es ja pt ko), best-local-llms-2026 (pt ko), hardware-guide (de fr es ja ko), what-are (fr es ja pt ko), strata-review (de fr es ja pt ko). Add the canonical fallback note per block (or researched price / allowlist reason). USD text predates this fix.

## Checks
- Changed German: register (du on coding/hardware/creative pages) matches the pre-existing text. No added claim of own testing; no testing claim removed.
- Titles: tablet (item 7), hardware (item 8), strata and AMD meta consistent in 9 locales.
- Heroes viewed: EN for all 10 pages; de/es/fr/pt/ja/zh/ko/ar for hardware, what-are, low-end PC, tablet. Coding, strata, hardware, creative, apple EN show no conflict found.
- Strata speed reports, RAM sizes, open-issue count 1,766: confirmed via GitHub API/repo docs 2026-12-26. Twinny: repo active (v4.0.20).
- test:article-skin OK; validate-translations OK; validate-month-drift OK; tsc: FAILS on best-amd-gpus-local-llm.ts (item 0; other 9 files parse; 2 errors in scripts/test-mcp-spec.ts are outside this diff).
- check:refresh-integrity: "removed or replaced text" FAIL on all 10 (audit corrections); copy overlap not checked.
- dateModified not moved on any of the 10; check:claims not run.

## Risk gate
risk-checker skill loaded; applied to changed passages plus scripts/risk-scan.mjs on EN+DE. The full EN/DE read was NOT done, so per the owner rule the gate is incomplete for all 10 files:
`Risk gate: INCOMPLETE` (apple-silicon-m5, best-amd-gpus, best-local-llms-2026, best-local-llms-for-coding, hardware-guide, what-are-local-llms, low-end-pc, creative-writing, tablet, strata).
In what was reviewed: no new CRITICAL/HIGH from the fixes; scanner HIGH hits are on wording that looks pre-existing or hedged.

## Not verified
AI Act Omnibus dates, Grok Build rename, MacBook/Studio prices, Qwen3.8-Flash-Next model card, ESU date (taken from finding/status sources).

# Round 2 final re-check (commits d7ca706cd, e8f9b7fa4)

Result: FAIL. Fix items 0-14 verified closed. The risk gate blocks run-ai-on-tablet-ipad-android.ts and returns REVIEW for best-local-llms-for-coding.ts. Both sets of sentences predate this packet (present at bfcc3c839).

## Items 0-14
Closed: all 10 changed .ts files parse with 0 diagnostics (TypeScript parser; no esbuild binary available); heroes and gamma embeds removed with no orphaned deck or PDF wording; static deck files identical to base; SVGs fixed; titles, FR headlines, JSON-LD server tier, 2 TB, AMD prices, Artikel 28 and Qwen2.5-Coder 7B fixed; validate-local-currency --strict passes on all 10; designSkin 9/9. No testing claim removed.

## Risk gate (risk-checker skill; EN and DE blocks of all 10 read in full; other locales changed passages only)
- apple-silicon-m5-local-llm: PASS
- best-amd-gpus-local-llm: PASS
- best-local-llms-2026: PASS
- best-local-llms-for-coding: REVIEW (1 HIGH)
- local-llm-hardware-guide: PASS
- what-are-local-llms: PASS
- best-local-ai-app-low-end-pc: PASS
- best-local-llm-creative-writing: PASS
- run-ai-on-tablet-ipad-android: BLOCK (CRITICAL, DE only)
- strata-review: PASS
Refresh integrity: removed lines are audit corrections or removed pictures/embeds; copy overlap not checked.

## Open (blocking)
T = src/lib/power-local-llm/articles/run-ai-on-tablet-ipad-android.ts
1. CRITICAL T:846 (R6+R1) "Der BSI empfiehlt diesen Ansatz für Organisationen unter der Datenschutz-Grundverordnung." No source: delete the sentence. Same answer: "erfüllt DSGVO-Anforderungen ohne externe Anwälte und gibt KMU" -> "gibt KMU".
2. CRITICAL T:842 (R1) "Lokale Inferenz auf Ihrem Tablet oder Home-Computer erfüllt diese Anforderung." -> "Lokale Inferenz vermeidet die Übertragung an Cloud-Anbieter, macht den Einsatz aber nicht automatisch DSGVO-konform; klären Sie das mit Ihrer Datenschutzbeauftragten." Previous sentence "... erfordern, dass Kundendaten nicht an ungeprüfte Cloud-Services gesendet werden." -> "DSGVO Artikel 28 (Auftragsverarbeitung) und 32 (Sicherheit der Verarbeitung) gelten auch beim Einsatz lokaler Modelle."
3. CRITICAL T:718 (R1) "erfüllt diese Anforderungen ohne teure Enterprise-Lösungen." -> "kann Fragen zur Auftragsverarbeitung vereinfachen; ob Ihr Einsatz die DSGVO erfüllt, hängt vom Gesamtsetup ab. Dies ist keine Rechtsberatung." Same paragraph: "fördern Architekturen, bei denen Kundendaten nicht an Cloud-Services gesendet werden" -> "gelten auch für lokale Architekturen".
4. HIGH T:720 "**DSGVO-Artikel 28 Compliance:**" -> "**Datenfluss:**"; T:721 delete ", ohne DSGVO-Risiken zu tragen".
5. HIGH src/lib/local-llms/articles/best-local-llms-for-coding.ts:463 (en) "the Ollama tag (e.g., qwen3.8:27b) provides the exact version identifier required by METI AI governance documentation" -> "record the Ollama tag and model digest (e.g., from `ollama list`) to identify the version used"; same at :2890 (de) "bietet das Ollama-Tag ... die METI-AI-Governance-Dokumentation verlangt" -> "notieren Sie Ollama-Tag und Modell-Digest (z. B. aus `ollama list`), um die verwendete Version zu identifizieren". Check the same sentence in the other 7 locales.

## Non-blocking (pre-existing, outside the findings)
- T:1221, T:1223 (fr, outside the full read): "La CNIL recommande l'inférence locale", "satisfont RGPD": same problem as items 1-3; fix in the same pass.
- low-end-pc.ts:884 (de) says GPT4All has two advantages (4 GB limit, no admin rights); EN says one, and 4 GB is below its requirements.
- creative-writing.ts: says no creative-writing score is published for Qwen3.8-27B while quoting its Elo 1670 and rubric 12.96.
- best-local-llms-2026.ts:1356 (de) "(~18 GB vs. ~5 GB)" against ~24 GB elsewhere.
- hardware guide: M5 Max 70B ~12-15 tok/s against 9-11 on the M5 page.
- src/generated/content-metadata.json still lists removed EN hero images (files exist; regenerates at build if the script runs).

# Round 3 final check (commit 8eacd6688)

**Result: PASS.** Open items 1-5 and the non-blocking items (FR CNIL, DE low-end PC, creative-writing contradiction, DE ~24 GB, M5 Max 9-11 tok/s) are closed in every language block that carries the sentence.

- Item 5: en/es/ar/de/ko now say "record the Ollama tag and model digest"; ja is a general governance sentence; fr/pt/zh never carried it. No "12-15" figure left in the hardware guide or its deck.
- The 6 changed .ts files parse with 0 errors; deck script passes node --check. No held or protected page in git diff origin/main...HEAD; merge with origin/main has no conflict. No testing claim added or removed.
- content-metadata.json note from round 2 not rechecked (generated file).

## Risk gate (risk-checker skill; EN and DE of each changed article and deck read in full, other languages changed passages)
- best-local-llms-2026: `Risk gate: PASS`
- best-local-llms-for-coding: `Risk gate: PASS`
- local-llm-hardware-guide: `Risk gate: PASS`
- local-llm-hardware-guide-2026-static.html: `Risk gate: PASS`
- best-local-ai-app-low-end-pc: `Risk gate: PASS`
- best-local-llm-creative-writing: `Risk gate: PASS`
- run-ai-on-tablet-ipad-android: `Risk gate: PASS`
Refresh integrity: N/A (audit-fix run). No CRITICAL or HIGH. Remaining MEDIUM/LOW are non-blocking wording that predates this commit (for example unsourced speed-up percentages in the deck, "sends no code" style absolutes in the coding FAQ).
Pattern audit, not legal advice.
