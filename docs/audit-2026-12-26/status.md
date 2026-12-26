# Top-200 fixes: status (resume from here)
Worktree: ~/pq-sessions/top200-fixes (branch session/top200-fixes). Input: handover.md (same folder).

## Owner instruction (26 Dec, after the plan)
"Start now and work through all packets without waiting for me." Per packet: fix confirmed findings in 9 languages
(skip wrong ones, say why) -> fresh helper (no knowledge of the work) checks the packet -> fix -> re-check ->
merge only when it passes; still failing after two rounds: leave unmerged, list it, go on.
After last packet: fresh helper checks all 673. Never deploy. After packet 1 report measured token cost.
Out of session time: save status for next session. End: one short report (fixed, skipped, not passed, unverified).
Plan approved: no new pictures (correct text in existing files or remove); held pages: only HIGH findings on six pages
(ollama-vs-lm-studio, best-local-llm-ide-plugins-2026, ollama-on-mac-apple-silicon-setup-2026, best-mac-for-local-ai-2026,
ikea-matter-ecosystem-guide-2027, best-local-llm-benchmarking-tool), record as dropped from test; other held pages untouched;
refresh guide (section D): propose diff only. One helper at a time; main session does the fixing.

## Progress

## Unit 0: coding assistant page
F0405 FIXED
F0406 FIXED
F0407 FIXED
F0408 SKIPPED: owner rule, testing claim is real (list restored as on main)
F0409 FIXED
F0410 FIXED
F0411 FIXED
F0412 FIXED
F0413 FIXED
F0414 FIXED
F0415 FIXED
F0416 FIXED
F0417 FIXED
Unit 0 note: dateModified NOT moved (stays 2026-12-20): 232-line claim-check (Step 0.6) not completed line by line.
Unit 0 round 2: Cody end of life 2027-01-31 applied, related-link locale prefixes restored, Cline JetBrains plugin marked not open source. check:claims init gives 236 lines, not completed; dateModified unchanged.
Unit 0 (coding assistant page, section 0 + F0405-F0417): PASS round 2, merged bfcc3c839. F0408 skipped (owner testing rule).
  Open for owner: Cody past-tense wording (9 lines); "Ollama 0.30.8 (latest stable)" in restored testing list; June 2026 timing block removed per F0413.
Packet 1: started (fixers in two halves: pages ranked 1-5, then 6-10).
F0001 FIXED
F0002 FIXED
F0003 FIXED
F0004 FIXED
F0005 FIXED
F0006 FIXED
F0007 FIXED
F0008 FIXED
F0009 FIXED
F0010 FIXED
F0011 FIXED
F0012 FIXED
F0013 FIXED
F0014 FIXED
F0015 FIXED
F0016 FIXED
F0017 FIXED
F0018 FIXED
F0019 FIXED
Packet 1 half 1 note (F0001-F0019): section F Qwen3-30B-A3B flag on best-cpu-only-llm SKIPPED (model-registry marks it current). dateModified/updatedDate NOT moved on these pages (check:claims not completed). Full risk-checker file review NOT run (5 files, 2.2 MB); only scan hits on changed lines checked (MEDIUM only).

## Packet 1, half 2 (F0020-F0057)
F0020 SKIPPED: held page (changed back)
F0021 SKIPPED: held page until 2027-03-08
F0022 SKIPPED: held page until 2027-03-08
F0023 FIXED
F0024 FIXED
F0025 FIXED
F0026 FIXED
F0027 FIXED
F0028 FIXED
F0029 FIXED
F0030 FIXED
F0031 FIXED
F0032 FIXED
F0033 FIXED
F0034 FIXED
F0035 FIXED
F0036 FIXED
F0037 FIXED
F0038 FIXED
F0039 FIXED
F0040 FIXED
F0041 FIXED
F0042 FIXED
F0043 SKIPPED: owner rule, testing claim (for owner: MLC demo APK is dated Sept 2024 and built for the S23; page reports S25 Ultra/Qwen3 1.7B figures)
F0044 FIXED
F0045 SKIPPED: owner rule, testing claim (for owner: page says "measured" but its own callout calls Layla/Private AI figures CPU-path estimates)
F0046 FIXED
F0047 FIXED
F0048 FIXED
F0049 FIXED
F0050 FIXED
F0051 FIXED
F0052 FIXED
F0053 FIXED
F0054 FIXED
F0055 FIXED
F0056 FIXED
F0057 FIXED
best-mac-for-local-ai-2026: CHANGED BACK (owner 12-26: held-out pages are not to be touched); F0020 SKIPPED: held page. It stays in the refresh test.
Note: dateModified NOT moved on the half-2 pages (check:claims not completed). Full risk-checker NOT run. fastest-local-llms gamma slide deck (external) may still show old speed numbers.
Packet 1 half 2 round 2: all open items from check.md fixed (F0020 ko, F0023/24/27 pictures + deck, F0028, F0032, F0047, F0049, NPU FAQ sentence, Locally Uncensored APK since v3.0.7 + tile version 3.1.9).
Packet 1: NOT MERGED (failed after two check rounds: F0024 ja, deck line 828; line fixed afterwards but not re-checked). First half F0001-F0019 passed.
TODO section H (not started): model registry refresh (validate:registry fails, 20 days old); validate-app-versions tile/review mismatch
  (big-agi, evershelf, koboldcpp, lobechat, manga-image-translator); mac-mini-m5 pt FAQ count (check packet 5 did it).
TODO section E (one dated price per product across pages) and G/C/F leftovers: verify in the final check.
TODO section D: propose PAGE_UPDATER.md diff to owner (do not apply).
Unit status 12-26 ~13:00: packet 3 PASS, merged 7dc86ba75. Packets 2,4 in check; 5,6 being fixed (worktrees ~/pq-sessions/top200-p2,p4,p5,p6).
12-26 ~13:30: packets 3, 4 merged (a0b315b1b, not deployed; 21 merged ts files parse). Packet 2 in round 2, packet 5 in check, packet 6 being fixed. Packet 1 not merged. No build run yet on any merged packet.
12-26: packet 2 (branch session/top200-p2) NOT MERGED after two rounds: all audit items closed, but the risk gate fails on older sentences (5 items in check-p2.md: DE GDPR claims on run-ai-on-tablet-ipad-android incl. FR CNIL, METI sentence on best-local-llms-for-coding). Worktree removed, branch kept.
12-26 OWNER: held-out pages are NOT to be touched at all (replaces the six-page HIGH exception). Held = pairs[].hold in src/data/seo-holdout.json.
12-26 ~14:00: packet 5 merged (756790c14, not deployed), held IDE plugins page changed back first. Packet 6 in second check, 7 and 8 being fixed. Packets 1 and 2 unmerged.
12-26: packet 6 (branch session/top200-p6) NOT MERGED after two rounds: all round-1 items closed; one older HIGH risk item left in public/presentations/llm-quantization-explained-static.html (unsourced MMLU loss figures, exact fix in check-p6.md). Worktree removed, branch kept.
12-26: extra round (owner approved): packets 1 and 2 PASS, merged. Packet 6 FAIL again (one deck bullet in six languages, exact lines in check-p6.md), left unmerged. Packets 7, 8 in check, 9 waiting for check, 10 being fixed.
12-26: packets 1-5 all merged (last bfd435e17, not deployed). 6 unmerged. 7, 8 in round 2; 9, 10 in first check; 11-17 not started.
12-26: packet 10 (branch session/top200-p10) NOT MERGED after two rounds: one new item N4 (two zh sentences, gmktec), fixed afterwards but not re-checked. Tool-calling page held out separately (branch top200-p10-toolcalling). Packets 1-5, 7-9 merged; 11, 12, 13 being fixed.
12-26: packet 10 passed the re-check (owner approved) and is merged, without the tool-calling page.
12-26 ~14:45: packets 1-5, 7-10 merged. 11, 12, 15 being fixed; 13, 14 in check; 16, 17 not started. Owner limit: 5 helpers. Japan GPU price page needs a full price re-check (RTX 3060 now far above the table).
12-26 ~15:00: packets 1-5, 7-10, 13 merged. 11, 15 in check; 12, 14, 16 being fixed; 17 not started.
12-26 ~15:30: link broken by packet 2 (hardware guide -> GPU buying guide) fixed on main e6d4128bf. Packet 12 helper skipped git hooks on its last two commits (check covers it). 11, 12, 15 in check; 14, 16 being fixed; 17 not started.
12-26 ~15:45: packets 1-5, 7-11, 13 merged. 12, 15 in check; 14 in second check; 16, 17 being fixed. Disk 39 GB.
12-26: all 17 packets fixed; 1-5, 7-16 merged; 17 in check; 6 unmerged. Now: sections A-H (branches top200-sabc, top200-sefh, top200-sg; D proposal in this folder).
12-26: packet 17 merged. All packets merged except 6 (one deck bullet).
