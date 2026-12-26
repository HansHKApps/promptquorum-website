HANDOVER FILE: fix the top-200 pages of promptquorum.com (26 Dec 2026)

HOW TO RUN THIS (read first)
This is step 1. Step 2, the check, is at the end and you start it yourself. The owner pastes only this file.
1. Save this whole file as docs/audit-2026-12-26/handover.md before doing anything else. Re-read it from there; do not rely on memory.
2. Work one PACKET at a time (17 packets of up to 10 pages, most traffic first). After each packet, write one line per F-number to docs/audit-2026-12-26/status.md: FIXED, or SKIPPED with the reason. Then re-open the handover file for the next packet.
3. The findings come from automated review passes and are mostly NOT re-checked. Confirm each against the page, and outside facts against a dated source, before editing. Line numbers refer to the English text on 26 Dec.
4. Every fix goes into all 9 languages (en, de, fr, es, pt, ja, zh, ko, ar) including FAQ, JSON-LD and alt text. Update or remove affected pictures in the same pass.
5. Do not move dateModified on a page with open HIGH findings.
6. Sections 0 to H below are part of the job too. Changes to the refresh guide still need the owner's approval.

TOTALS: 673 findings (135 HIGH, 280 MED, 258 LOW) on 168 pages. 32 pages had no findings.
Spot-checked and confirmed on 26 Dec: ROCm 10.2.0 is current; MLC Chat on Android runs on the GPU; MacBook Pro 16" M5 Max starts at $4,400 (the $3,899 figure is outdated, including in the hardware guide).
Not covered: the other 8 languages were not read; text inside raster pictures was not checked; /local-llms only partly read; no top-200 page not read.


SCOPE OF CHECK
Top 100 pages by GSC clicks (26 Nov to 23 Dec, languages merged, coding-assistant page excluded).
98 had an article file; /local-llms hub and draw-things-hands-on-test were not scanned.
English only. Searched only for renamed/discontinued coding tools and appended status notes.
Sections 0 to H come from that scan. The numbered findings after them come from a line-by-line read of the top 200 pages.

0. CODING ASSISTANT PAGE FIRST: /local-llms/best-ai-coding-assistant-local-llm (consistency fix; keep URL, meta title, structure)
 a. H1 and breadcrumb: replace "Continue.dev" with Cline.
 b. Comparison table: "Windsurf (Codeium)" becomes "Devin Desktop (formerly Windsurf)", update link. If "Codeium (free)" is the same product, remove it.
 c. Decision matrix item 10: use Devin Desktop.
 d. Decision tree image, caption, alt text: free local path leads to Cline.
 e. FAQ "What is the best local AI for coding?": lead with Cline; Continue.dev only as read-only.
 f. 10-step guide: replace Continue.dev with Cline + Ollama, only steps confirmed in official Cline docs.
 g. Cursor: verify the Grok Build rename (30 Nov), then use "Grok Build (formerly Cursor)".
 h. Cursor and Cody sections: remove the closed "Pro tier" and the "$59 vs $8 affordable" comparison.
 i. Cline: verify the Replit move and closed sign-ups; check "actively maintained" and setup steps.
 j. Reconcile "Qwen3-Coder 30B" with "Deepseek Coder 33B is strongest"; no ranking without a source.

A. FIX THESE PAGES (verify each product status at the vendor first; apply to all 9 locales)
1. /local-llms/best-local-llms-for-coding (modified 24 Dec): recommends Continue.dev throughout with no notice that development stopped (June 2026).
2. /local-llms/best-local-llm-frontends (23 Dec): label and table still say "Best for Code: Continue.dev" although the section below says development stopped.
3. /local-llms/mac-mini-m5-local-ai-server (28 Nov): recommends Continue.dev, no notice.
4. /prompt-bites/best-qwen-model-for-coding (12 Dec): presents Continue.dev as current.
5. /power-local-llm/best-local-llm-ide-plugins-2026 (17 Oct): Cline top pick without the Replit move (16 Dec); Cursor without the Grok Build rename (30 Nov); old Windsurf name in a link title.

B. INTEGRATE APPENDED NOTES ("This page's comparison was written before that release" about Qwen4-35B-A3B)
best-local-llms-2026, best-local-llms-for-coding, best-beginner-local-llm-models, top-open-source-models-ollama,
local-vision-models-llava-ollama-2026, best-japanese-language-models-local, best-local-llm-coding-12gb-vram
Work the model into the comparison (sourced facts only, no invented tests) or shorten to a neutral factual line.

C. CHECK MENTIONS OF CURSOR (rename) ON
best-local-llm-apps-android-2026, best-local-llm-frontends, best-local-llms-for-coding, orca-review,
best-moe-models-local-coding, top-open-source-models-ollama, ecc-review,
best-egpu-setup-for-macbook-local-llm-2026, how-to-install-lm-studio, best-local-llm-coding-12gb-vram

D. REFRESH GUIDE (docs/PAGE_UPDATER.md): propose the diff, wait for my approval
Add this owner note at the top:
"Owner note 26 Dec 2026: refresh quality is not good enough. Top pages were re-dated while discontinued products were still recommended. A refresh is done only when the whole page agrees with itself and with current product status."
Add these rules:
1. One shared product-status list (old name, new name, status, date, source). Every refresh reads it first.
2. When a refresh finds a rename or shutdown, add it to the list and search ALL articles for the old name, not only the current page.
3. A script fails the build if an article recommends a product marked discontinued, or uses an old name without the new one.
4. Ban notes like "this page was written before that release". Update the body instead (extends Anti-Pattern 10).
5. Do not move dateModified while the script reports hits.
6. Report why Step 0.6 and Step 4 did not catch the items above.

QUESTION TO THE REFRESH TOOL (from the owner; answer before changing any page)
"These pages were refreshed recently. How can they still have these failures?"
Examples: /local-llms/best-local-llms-for-coding (modified 24 Dec) and /local-llms/best-local-llm-frontends (23 Dec) still recommend Continue.dev, which is discontinued.
Answer for each example: Which refresh steps ran? Which claims were checked, against what source? Which step should have caught the failure and why did it not? What change prevents it from happening again?
Claude's assumption, to confirm or reject: the refresh added new content and moved the date without rechecking the older claims in the body. The Step 0.6 gate only applies to pages modified from 25 Dec.

TOP 200 RULE (owner instruction, 26 Dec 2026)
7. Before every refresh, check whether the page is in the site's top 200 by GSC clicks (last 28 days, languages merged). Keep that list in a file in the repo, with its date, and regenerate it from GSC.
8. A top-200 page gets extra care: it is checked four times before dateModified moves.
   Check 1, facts: every product, model, version, price and date against a dated source.
   Check 2, consistency: every number or recommendation that appears more than once must match (quick answer, tables, text, FAQ, JSON-LD, pictures).
   Check 3, arithmetic: file size, VRAM and RAM fit, tokens per second against memory bandwidth, multipliers such as "2x faster".
   Check 4, a second review that has not seen the first one's notes reads the whole page, including title and meta promises against the body, then all 9 languages and pictures.

ADDITIONAL RULES PROPOSED BY CLAUDE (from the failures found; owner asked for ideas)
9. One dated table for prices, speeds and software versions, used by all pages.
10. The refresh report lists each claim checked, with its source. No report, no new dateModified.
11. A script flags editorial notes visible to readers, and old version numbers left beside newer ones.
12. The lead answer starts with the recommendation, not with a warning.
13. "Tested" or "measured" only where a real measurement exists; otherwise label as an estimate.
14. After 14 and 28 days, compare clicks for refreshed top-200 pages (seo:log, seo:measure).
Note: the Step 0.6 build gate only applies to pages modified from 25 Dec, so earlier refreshes were not checked by it.

E. PRICES THAT CONTRADICT EACH OTHER ACROSS PAGES (new-card price, USD)
- RTX 5090: ~4,500-4,700 (local-llm-hardware-guide), 4,920.99 lowest new on 11 Oct (best-gpus-for-local-llms), ~7,100 (best-gpu-buying-guide-local-llm-2026)
- RTX 4090: 2,083.48 (best-gpus-for-local-llms), ~4,800 (buying guide), 3,000+ "street" (apple-silicon-m5-local-llm)
- RTX 5060 Ti 16 GB: from 679 (hardware guide), ~840 (buying guide)
Take one dated source per product and use it on every page.

F. MODELS THE REPO REGISTRY MARKS SUPERSEDED (EN; keep only where clearly historical)
local-llm-hardware-guide (DeepSeek-R1, Devstral Small 24B, Gemma 3 4B), local-ai-on-android-guide (Gemma 3 1B, Gemma 3n E2B, Qwen3 0.6B),
fastest-local-llms-low-end-pcs (DeepSeek-R1-Distill 1.5B, Qwen3 0.6B), best-cpu-only-llm (Qwen3 30B-A3B), best-mac-for-local-ai-2026 (Gemma 3 4B),
mobile-llm-models-phi4-gemma-smollm (Gemma 3n), best-laptop-for-local-llm (Gemma 3 12B), best-models-apple-silicon-2026 (Qwen3 32B),
best-ollama-models-right-now (deepseek-r1:8b). Also check subtitle-edit-review and secret-ai-review (may be false positives).

G. PICTURES (check each; regenerate if outdated, delete only if no page or locale uses it)
SVG charts that name older models: rtx4090-70b-reality, long-context-local-llms (context-ladder, kv-cache), iphone-llm-apps-models-tier,
local-ai-nontechnical (two charts), screenwriting context-window, vision-models vram-comparison, mobile-llm-models (decision-flow, per-tier-verdict,
quantization-guide), run-ai-on-tablet (speed, termux-setup), smart-home models (footprint-comparison, hardware-budget-picks).
Coding-assistant page: decision tree still shows Continue.dev.
Text inside the 137 raster images on the top pages was NOT checked. Check them visually when a page is updated.

H. OTHER
- Past next_refresh_due: best-local-llm-apps-android-2026, local-llm-hardware-guide, best-mini-pcs-local-llm, best-zigbee-thread-dongles-2027,
  best-japanese-language-models-local, galaxy-s26-local-ai-on-device-2026, long-context-local-llms, best-smart-home-hubs-2027
- mac-mini-m5-local-ai-server: the pt block has 5 FAQ entries, EN has 9.
- validate-app-versions fails: tile version not in review text for big-agi, evershelf, koboldcpp, lobechat, manga-image-translator.
- validate:registry fails: model registry is 20 days old (limit 14). Refresh it BEFORE the model fixes.

RULES FOR EVERY UPDATE
- Apply every change to all 9 languages (en, de, fr, es, pt, ja, zh, ko, ar), including FAQ, JSON-LD, alt text and picture text.
- Refresh the affected pictures in the same run, in every language version that exists.
- No invented facts, tests or prices. Log changes with seo:log. Report what could not be verified.

NUMBERED FINDINGS
Format: number | severity | line | problem | fix

=== PACKET 1 ===

/power-local-llm/uncensored-local-llm-creative-writing-ethics  (traffic rank 1)
F0001 | HIGH | L222-232 | Column "Refusal Rate" reads inverted: Dolphin "Broad" (means broad range, says broad refusals), standard Llama 3.3 70B "Limited" refusal although text says it refuses explicit content and Dolphin refuses least | rename to "Uncensored range" or give Dolphin "Very low", standard Llama "High for explicit"
F0002 | MED | L74,L84,L120,L134 | Hermes 3 is the "default pick" and Dolphin the "lighter option for 16-24 GB", but top answer never says which Hermes size (70B needs ~42 GB; Hermes 3 8B is lighter than Dolphin 24B) | name the size per tier in quick answer
F0003 | MED | L256 vs L229 | Ranked list has "Dolphin 3.0 R1 Mistral 24B" (reasoning variant) but omits the non-R1 Dolphin 3.0 Mistral 24B recommended everywhere else | add/replace row with non-R1 24B
F0004 | LOW | L222,L229 | model-name links point to generic pages ("[Mistral](ollama.com/library/mistral)" is Mistral 7B, not Dolphin 24B) | link the model cards

/local-llms  (traffic rank 2)
F0005 | HIGH | L348 | 32 GB tier "22-32B at full precision" - 22B FP16 is about 44 GB (page: Q4 is about a quarter of FP16, L972) | "22-27B at Q8" (hub-content.ts)
F0006 | HIGH | L238 | LM Studio "API (http://localhost:11434)"; hub table says 1234 (hub-content.ts L230) | use localhost:1234 (schema.ts)
F0007 | MED | L225 vs hub-content.ts L971, L1189 | Llama 4 Scout "~55 GB" vs "about 67 GB" | one figure (schema.ts)
F0008 | LOW | L318 vs L1149, L1911 | two Mac rules (2/3-3/4 of memory; "minus 8 GB"): 64 GB = 48 vs 56 GB | use one rule (hub-content.ts)

/local-llms/best-cpu-only-llm  (traffic rank 3)
F0009 | MED | L69 | ja quickAnswer bullet says Llama 3.2 3B "18–30" tok/s; everywhere else 19–45 | change to 19～45
F0010 | LOW | L127,131,236,459 | "3B–8B models at an estimated 8–30 tok/s" but the page's own 3B/3.8B rows go to 45 and 32 | say 8–45
F0011 | LOW | L21/L326 | publishDate 2026-05-07 vs JSON-LD datePublished 2026-04-01 | use one date

/local-llms/small-local-llm-models  (traffic rank 4)
F0012 | MED | L127,L305 vs L207 | "On a 4 GB machine, step down to Qwen3.5 2B or Phi-4 Mini" but RAM FAQ says a 4B model (incl. Phi-4 Mini) needs 4-5 GB free and "4 GB is not" enough | drop Phi-4 Mini from 4 GB advice
F0013 | LOW | L492 vs L574,L482 | Caption: 3B model Q4_K_M = 2.5 GB, but page's formula gives ~1.8 GB (4B = 2.4 GB); Q8_0 3.8 GB is 1.5x, text says "nearly double" | fix caption figures/wording
F0014 | LOW | L167,L538 | FAQ "How much faster is a 2B than a 7B" gives no 2B-vs-7B comparison | give a figure or drop question

/smart-home/best-mini-pc-home-assistant-local-ai  (traffic rank 5)
F0015 | HIGH | L338,L402 (also L89,L127-128,L295) | "a Ryzen 7/9 box with 32 GB ... such as the Beelink SER8 from about $799" but $799 is the 24 GB config (L17,L89,L238); heading says "SER8 (32 GB)" while intro/title picks say 24 GB | say $799 is 24 GB; 32 GB costs more / pick one config
F0016 | MED | L214 vs L238 | A9 Max pro "Highest RAM ceiling" (128 GB) but table gives SER8 "up to 256 GB" | fix pro or SER8 max
F0017 | MED | L236 | EQ14 "~$389 (pre-order)"; official store showed $359 with Buy Now on 2026-12-25 (https://www.bee-link.com/products/beelink-eq14-n150) | update price, drop pre-order, recheck other prices (dated 2026-10-25, L101)
F0018 | MED | L296 vs L101,L237,L239 | recommends UM890 Pro as a step up while it and G3 Plus are "sold out" at official stores (unverified - check current stock) | recheck stock; flag in pick text or swap
F0019 | LOW | L338/L399 (FAQ preinstalled, L338 q) | "written as an image to a USB stick and installed directly on the device" is garbled: HAOS is written to the box's internal drive (unverified - check https://www.home-assistant.io/installation/generic-x86-64) | "write the HAOS image to the internal drive using a USB live system"

/power-local-llm/best-mac-for-local-ai-2026  (traffic rank 6)
F0020 | HIGH | L432 (also L32,L82,L117,L132,L263,L281,L285,L508,L536) | "M6's 32 GB ceiling cannot fit a 34B model / 30B" but own rule (L411,L432) is 34B = 21-25 GB and a 32 GB Mac leaves about 24 GB for the model (30B ~20-22 GB) | say 30-34B is very tight on 32 GB at short context, not impossible
F0021 | LOW | L551/L568 vs L125,L139,L402 | M5 Ultra/Macs "running silently at 60-100 W"; that figure is the M5 Max estimate and Studio power is "not yet measured" | limit the figure to Mac Mini / MacBook
F0022 | LOW | L589 | Portuguese-language link in the English Related Reading | remove from en

/local-llms/fastest-local-llms-low-end-pcs  (traffic rank 7)
F0023 | HIGH | L191-205,L271 vs L262-273,L314 | Headline ranges exceed the page's own bandwidth ceilings on DDR4-3200 dual channel: Phi-4-mini "15-25" (ceiling ~20), Qwen3 1.7B "25-40" (~37), 8B "8-15" (~10), Llama 3.2 3B "20-35" (~26); page calls them "ceilings" yet cites 6.9 tok/s measured for Phi-4-mini | lower ranges, state DDR4 vs DDR5
F0024 | MED | L187 vs L36,L203,L332 | "16 GB + iGPU: Llama 3.2 3B or Qwen3 4B, 20-35 tok/s" but Qwen3 4B on iGPU is 12-20 everywhere else; L332 gives Llama 3.2 3B 20-30 | remove "or Qwen3 4B", align range
F0025 | MED | L406,L624 vs L329 | "Qwen3 4B 12-20 with iGPU vs 8-15 CPU-only for the closest tier" compares it to Qwen3 8B; L329 gives Qwen3 4B CPU-only 15-20, faster than the iGPU figure | compare same model or delete comparison
F0026 | LOW | L254 | "Larger models require memory swapping" - only if they don't fit in RAM | say "models that exceed free RAM"
F0027 | LOW | L345,L348 | "below 15 tok/s downgrade", "below 10 feels broken" while recommending Qwen3 8B at 8-15 | soften thresholds or note batch use

/power-local-llm/best-local-llm-apps-iphone-2026  (traffic rank 8)
F0028 | MED | L298,L278 vs L502,L521,L596,L484 | Locally AI "is the only app in this guide that can put Apple's own on-device model behind a chat window", but Reins, Conduit, Vanta, OpenClient do too | "only one of the six compared apps"
F0029 | MED | L823 vs L447,L673 | Private LLM "the only chat app in this guide whose developer lists Siri integration", but Pocketbot and Lekh AI list Siri actions | limit to the compared apps
F0030 | MED | L387 vs L227 | MemoryAI "it is not in the comparison table", but it has a row in the table (and L205 says "six options" for an 11-row table) | fix sentence / row count
F0031 | MED | L182-183,L838 | "GPT-5.5 tier" / "not GPT-5.5" as current frontier; GPT-6 generation shipped (https://9to5mac.com/2026/09/03/openai-releasing-major-upgrade-to-chatgpt-and-codex-with-gpt-6-astra-details-here/) | say GPT-6 / "frontier cloud models"
F0032 | MED | L768 vs L759,L931 | Gemma 4 E2B called option "in the same size class" as 1.7B models for 6 GB iPhones; elsewhere E2B (~2.6 GB) is the 8 GB pick and 6 GB should stay 1.7B | remove E2B from the 6 GB tip
F0033 | LOW | L77 vs L758 | Phi-4 Mini on iPhone 16 Pro/17 Pro "~10–15" vs table 17 Pro "~13–20" | give both ranges
F0034 | LOW | L147 | garbled "Minimum iPhone for 3B+ models: iPhone 14 Pro (A16, 6 GB RAM) for 1.7B; any 8 GB+..." | "1.7B: 6 GB (14 Pro); 3B–4B: 8 GB+"
F0035 | LOW | L22,L20 | meta says "Six ways" but names five; "Six iPhone options" though ~20 apps are covered | add Apple Intelligence; "six main options"
F0036 | LOW | L347 | last push 30 Jan 2026 "nearly nine months with no update" is now ~11 months | "since January 2026"
F0037 | LOW | L953 | Portuguese link in English Related Reading | remove

/power-local-llm/locally-uncensored-review  (traffic rank 9)
F0038 | HIGH | L102 vs L311 vs L93,L106,L55 | Three different "current" versions: 3.0.2 (quick answer, TL;DR, overview), "current release is version 3.0.7 (October 19, 2026)", FAQ "Version 3.1.6, released on 8 December 2026" | use 3.1.6 everywhere, update stars/date; quickAnswer updatedDate "2026-09" too
F0039 | MED | L87,L102,L276,L288 | Mac build described as of 3.0.6 ("Remote Access and automatic updates not confirmed") while FAQ says 3.1.0 added signed, notarized .dmg | re-check Mac page and update
F0040 | LOW | L253 | Maker quote "Where it is going: a Mac build, a mobile app" - both now shipped (L310) | date the quote

/power-local-llm/best-local-llm-apps-android-2026  (traffic rank 10)
F0041 | HIGH | L12,L54,L129,L138,L249,L289 | "Pixel 9 Pro (Tensor G5)" throughout - Pixel 9 series uses Tensor G4; G5 debuted with Pixel 10 (https://blog.google/products-and-platforms/devices/pixel/tensor-g5-pixel-10/) | replace with Tensor G4 (or retest on Pixel 10) everywhere
F0042 | HIGH | L22,L143,L270,L284,L318,L328,L840 | MLC Chat "Hexagon NPU" speed claim is false: MLC docs say the Android app runs on mobile GPU (https://llm.mlc.ai/docs/deploy/android.html) | remove NPU claim/ranking or say GPU
F0043 | HIGH | L333 vs L317-328 | APK is Sept 2024, built for S23, never updated, yet "benchmarked" on S25 Ultra/OnePlus 13 running Qwen3 1.7B (model from 2025) | retest or remove MLC speed figures and "fastest" verdict
F0044 | HIGH | L59 | Lead answer block is only a warning, and says no update since 27 Sep 2024 "(more than 3 months)" - it is over 2 years (also L325) | lead with the actual recommendation; "over two years"
F0045 | HIGH | L153 vs L232,L462 | Speeds called "measured on S25 Ultra" but callout says Layla/Private AI figures are "CPU-path estimates"; title/meta promise "real benchmarks"/"Tested" (L20,L24,L904) | label estimates, soften title
F0046 | HIGH | L120 vs L159,L276,L840 | "3-4x faster than CPU-only" vs "2-3x"; table gives 22 vs 10-14 (1.6-2.2x) | correct multiplier
F0047 | MED | L370 vs L399,L423 | Layla "slowest of the six (~14 tok/s)" but Ollama ~10 and Private AI ~13 are slower; L399 calls Ollama slowest | fix Layla sentence
F0048 | MED | L54,L62,L123,L293,L826,L836 | Pixel 9 Pro Phi-4 Mini speed given as 12-18, 10-18, 12-15 and ~14 tok/s | one range
F0049 | MED | L22 vs L328 | CPU-only Qwen3 1.7B "8-12 tok/s" vs "~12-16 tok/s CPU-only" | align
F0050 | MED | L382,L392 vs L403,L391,L807 | Install is "pkg install ollama" in steps, "Ollama install script via curl" elsewhere | keep pkg install
F0051 | MED | L140-141,L800,L810 vs L834 | Phi-4 Mini recommended for 8-10 GB and "3B min 6 GB", but 8 GB guidance says Qwen3 1.7B and Phi-4 Mini "tight on 8 GB" | align RAM advice
F0052 | MED | L9 title,L24 | "6 Apps Compared"/meta promise six, page covers ~20 apps, most unbenchmarked, burying the answer | restate or move extras to directory section
F0053 | MED | L250 | "Alpaca" named as Android chat front-end; Alpaca is a Linux desktop app (unverified - check) | remove
F0054 | LOW | L75 | Quick answer "updated 2026-05-08" vs page dateModified 2026-12-22 | update after fix
F0055 | LOW | L579 | Lists "Grok, Cursor" as separate providers though Cursor was renamed Grok Build (30 Nov 2026) | check maker's naming, note rename
F0056 | LOW | L862 | Two models leaving "~10 GB for the OS" called "very tight" | rephrase
F0057 | LOW | L172-187 | NPU column says "Partial - Vulkan GPU" (a GPU is not NPU support) | put "No (GPU via Vulkan)"

=== PACKET 2 ===

/local-llms/what-are-local-llms  (traffic rank 11)
F0058 | MED | L116 | row "1B-3B parameters" gives "Phi-4 Mini 3.8B" as example | use a 1–3B model (e.g. Llama 3.2 3B)
F0059 | MED | L53 vs L117,L172 | 7B on laptop "15-40 tokens/sec", table CPU 7B "10-30", FAQ CPU "10-20" | one range
F0060 | LOW | L136,L143 vs L119-120 | local speed "10-120 tok/sec" but table shows 1–6 tok/s for 32B–70B on CPU | "for 7B-class models" or widen
F0061 | LOW | L223 | Portuguese link in English Related Reading | remove

/local-llms/best-local-llms-2026  (traffic rank 12)
F0062 | HIGH | L296,L306 (also L15,L298) | "check the live Hugging Face Open LLM Leaderboard... standings shift", "Real-time rankings"; it was retired March 2025 (https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard/discussions/1135) | remove the live/real-time claim and cite it as archived or drop
F0063 | HIGH | L27,L40,L74,L142,L342 | Phi-4-mini "roughly 30-50 tok/s on a modern laptop CPU"; with a 2.5 GB file that needs 75-125 GB/s, and the site's CPU-only page says 15-32 (7-10 single channel) | change to 15-32 est.
F0064 | MED | L189 vs L127,L268 | coding 24+ GB: "Qwen2.5-Coder ... or 32B", elsewhere Qwen3.8-27B is "the stronger coding pick" | name Qwen3.8-27B
F0065 | MED | L298 (also L13) | "This page's comparison was written before that release" (Qwen4-35B-A3B, 4 Dec) though page dated 12 Dec: visible edit history | state simply that it is untested and not ranked
F0066 | LOW | L214 vs L256 | "a ~24 GB download takes 30-60 minutes"; the Qwen3.8-27B download is 18 GB (24 GB is RAM) | ~18 GB
F0067 | LOW | L188 vs L95,L256 | "24 GB+ VRAM/RAM" for Qwen3.8-27B, but Macs need 32 GB per page | "24 GB VRAM or 32 GB Mac"
F0068 | LOW | L187 | "8-16 GB RAM: Gemma 4 12B (7.7-8.0 GB)" cannot fit 8 GB | "16 GB"
F0069 | LOW | L81-82 | garbled heading "How These Models Were Ranked?"; cites SWE-bench Verified while figures are SWE-bench Pro | "How Were These Models Ranked?" / Pro
F0070 | LOW | L201 | GDPR "permits local inference ... (Article 28)"; Art. 28 is about processors (https://gdpr-info.eu/art-28-gdpr/) | drop the article reference
F0071 | LOW | L222,L239 | anchor "Compare local LLM vs cloud APIs" links to local-llm-limitations; Portuguese link in en | link local-llms-vs-cloud-apis; drop pt

/power-local-llm/best-local-ai-app-low-end-pc  (traffic rank 13)
F0072 | HIGH | L111 vs L84-85,L170 | Note says macOS "needs at least 8 GB", on an 8 GB Mac plan only smallest models, "16 GB realistic minimum" - contradicts page recommending 8 GB M1 Air/mini with Phi-4 Mini at 12-18 tok/s | rewrite note
F0073 | MED | L127,L299 vs L313,L320 | Jan's "best model (8GB)" is Gemma 4 E2B (4.6 GB), which the page calls "only just" fitting and not the sweet spot (Phi-4 Mini) | make Phi-4 Mini Jan's pick
F0074 | MED | L101 | "Ollama... fastest generation speed among the no-code options" - Ollama is terminal-driven (L54) | "among prebuilt options"
F0075 | MED | L56,L86 vs L415 | llama.cpp "requires compile", but L415 says it ships prebuilt Windows binaries | "prebuilt binaries; compile for max speed"
F0076 | MED | L332,L325 | "-b 8" batch size sold as 15-25% tok/s gain; batch only affects prompt processing and 8 slows it sharply (default 2048) | delete tip
F0077 | MED | L118 vs L499 | Ollama min RAM 6 GB in table, "minimum 8 GB" in ItemList schema | align
F0078 | MED | L97,L210,L231-244 vs L152 | Table titled "CPU-only" includes M1 rows that use Metal GPU (L350) and Arc iGPU row | retitle
F0079 | MED | L47 | Lead opens with GPT4All maintenance warning (bolded) before answering | move warning after the answer
F0080 | LOW | L40 vs L143,L300 | GPT4All-style "Llama 3.2 1B Q5 (smoothest GUI)" but GPT4All entry is Q4_0 | align
F0081 | LOW | L71,L322-340 | "30-60%" vs "35-55%"; "three knobs"/"five tweaks" but six listed | align
F0082 | LOW | L415 | Win10 "security updates have ended" - consumer ESU runs to Oct 2027 (https://www.bleepingcomputer.com/news/microsoft/microsoft-quietly-extends-free-windows-10-esu-support-to-october-2027/) | mention ESU

/local-llms/best-local-llms-for-coding  (traffic rank 14)
F0083 | HIGH | L37,L140,L174,L182,L187,L280,L353,L368,L371,L413,L436,L444,L524,L705 | Continue.dev (discontinued) recommended throughout, incl. FAQ/JSON-LD install steps (also de/fr/ja/zh bullets L51,65,79,93) | replace with a maintained extension/client
F0084 | HIGH | L378 | heading "8 GB VRAM (RTX 3060 12GB / RTX 3070 8GB / RX 6800 16GB)": 12 and 16 GB cards are not 8 GB | list 8 GB cards only (RTX 3070, RTX 4060)
F0085 | HIGH | L294,L509 | "Qwen3 8B remains the smallest current Qwen pick" / Qwen3.8 only 27B; Qwen3.5 ships 0.8B-9B (https://ollama.com/library/qwen3.5), so the 8 GB pick is a generation behind | evaluate Qwen3.5 9B and drop the claim
F0086 | HIGH | L418,L474 (also L208) | calls general-purpose Qwen3 8B "code-specific"/"coding-specific" with FIM; Ollama lists only tools/thinking, no insert (https://ollama.com/library/qwen3); also L142-152,L351,L355 recommend it for FIM autocomplete | remove FIM/code-specific claims; use an insert-capable model (check)
F0087 | MED | L311,L313-322,L328 | heading "SWE-bench + HumanEval" (toc L110) but HumanEval column is all "—"; note says old figures "are carried over from earlier versions of this page and have not been re-verified": visible edit history | delete column, note and rename
F0088 | MED | L428 vs L356,L444 | "For keystroke-level autocomplete, local models are too slow" but page picks Codestral/Qwen3 8B for real-time autocomplete | scope to CPU-only/large models
F0089 | MED | L381 vs L428 | Qwen3 8B "20-35 tok/sec" vs "15-25 tokens/sec on CPU"; site CPU page says 8-15 | state hardware; align
F0090 | MED | L184 vs L177,L190 | "If unsure: use Qwen3 8B on 8-16 GB laptops" but "With 16 GB, use Devstral Small 2" | "8 GB laptops"
F0091 | MED | L388 | "16 GB VRAM (RTX 4070 Ti 16GB / ... / 24 GB cards)": RTX 4070 Ti has 12 GB (16 GB is Ti Super) and 24 GB is another tier | fix card list
F0092 | MED | L426-429,L447-452,L519,L662 | "frontier cloud models such as GPT-5.6 and Claude Sonnet 5" are superseded (GPT-6: https://9to5mac.com/2026/09/03/openai-releasing-major-upgrade-to-chatgpt-and-codex-with-gpt-6-astra-details-here/) | update names
F0093 | MED | L144,L275,L287,L413,L444,L494 | Cursor shown under old name (renamed Grok Build, 30 Nov 2026) | "Grok Build (formerly Cursor)"
F0094 | MED | L33-41 (updatedDate L41) | quick answer stamped 2026-10-17 while page dateModified 2026-12-24 | update the date
F0095 | MED | L461,L463 | EU/Japan text still recommends Qwen2.5-Coder 32B, DeepSeek-Coder V2, Mistral Small 3.1 as current | use page's current picks
F0096 | LOW | L517 (L139) | "This page's comparison was written before that release": edit history in FAQ | reword
F0097 | LOW | L275,L461 | Codestral 22B pushed as "best local Copilot alternative" without saying its open weights are non-production licence (https://huggingface.co/mistralai/Codestral-22B-v0.1) | state licence limit
F0098 | LOW | L487 | recommends Cody, whose Free/Pro plans ended 2025 (unverified - check https://sourcegraph.com/blog/changes-to-cody-free-pro-and-enterprise-starter-plans) | remove
F0099 | LOW | L498 | raw HTML <a href> inside a markdown list item; may render as text (unverified - check) | use markdown link
F0100 | LOW | L112,L114 | toc has two entries to #speed-quality-table; L709-722 JSON-LD anchors (#qwen25-coder-32b, #starcoder2-15b, #llama-31-8b) are old model ids | fix anchors
F0101 | LOW | L499 | Portuguese link in English Related Reading | remove

/power-local-llm/best-local-llm-creative-writing  (traffic rank 15)
F0102 | HIGH | L162,L260,L275,L281 | Gemma 4 dated "July 2026"; 31B/26B released 31 Mar/Apr 2026, 12B 3 June 2026 (https://ai.google.dev/gemma/docs/releases) | correct dates
F0103 | MED | L198 vs L176 | 16 GB: Mistral Small 14 GB although rule is leave 2-6 GB for context (16-20 GB) ; 8 GB row (7.6 GB weights) same problem at L185-187 | note short context or smaller quant
F0104 | MED | L342-348,L42,L54 | "Five ollama pull commands cover every tier" but six listed and 8 GB tier (table L185) missing from commands, lead and quick answer | add 8 GB, fix count
F0105 | LOW | L574 | Links a second "Best Local LLMs for Creative Writing 2026" page - same search intent competes | differentiate or merge
F0106 | LOW | L60 | Quick answer updated 2026-10-17 vs dateModified 12-18 | update

/local-llms/best-amd-gpus-local-llm  (traffic rank 16)
F0107 | HIGH | L262 (also L259,L261,L264,L399,L430,L438) | "The newest ROCm release is 7.14.0 (16 July 2026)"; 10.0.0 (26 Aug), 10.1.0 and 10.2.0 (18 Nov 2026) are out (https://rocm.docs.amd.com/en/develop/release/versions.html) | update; recheck "ROCm v7" install steps and Windows matrix against ROCm 10
F0108 | MED | L244-249 | "How Fast Are AMD GPUs Compared to NVIDIA" gives bandwidth only, no tok/s figure for any card: intent gap | add est./sourced tok/s table
F0109 | MED | L165,L199 | visible internal note "its price was not re-checked for this update" / table price "Not re-checked" | add price or remove
F0110 | LOW | L326 | garbled "Plan two cards or a 32 GB R9700 pair for 70B" | "two 24 GB cards or two R9700s"
F0111 | LOW | L149 vs L379 | 9070 XT "7B-14B" vs "tops out around 14B-24B" | align
F0112 | LOW | L70 | meta promises "Windows setup ... training" but there is no Windows setup or training section | add short sections or trim meta

/power-local-llm/run-ai-on-tablet-ipad-android  (traffic rank 17)
F0113 | HIGH | L149 vs L92,L161,L291 | "iPhone with 8 GB RAM also runs small models through LLM Farm" - page says LLM Farm was removed from App Store | replace with PocketPal/Locally AI
F0114 | HIGH | L38,L324 vs L191,L249,L114 | Tab S10+ is "12 GB" in one place, the "Android 8 GB (Tab S10+)" example elsewhere | use a real 8 GB example
F0115 | HIGH | L237 vs L131,L209 | Remote setup "runs 70B models at 20-40 tok/sec" on a home Mac/PC; site's own M5 page gives 9-11 on M5 Max, 2-4 on RTX 4090 | fix to model-size-dependent speeds
F0116 | HIGH | L347 | "if your home machine has a 24 GB GPU (RTX 4090)... it can run Llama 3.3 70B" (~42 GB file does not fit) | say needs 48 GB+ memory or CPU offload at ~2-4 tok/s
F0117 | HIGH | L194 | "Android does not have unified memory" and "Termux:NVIDIA" GPU acceleration - both wrong (phone SoCs share memory; no such add-on) | rewrite
F0118 | HIGH | L287 vs L294,L228 | "Open WebUI has no password by default" contradicts "create an account" (auth is on by default) | correct mistake item
F0119 | MED | L193 | "Snapdragon 8 Gen 3 and Dimensity 9300 are the fastest Android chips in 2026" - page itself lists Dimensity 9400+ (L403); newer Snapdragon 8 Elite exists | update
F0120 | MED | L97,L113 vs L114,L247 | "Below" 12 GB iPads "too slow"/minimum iPad Air M4 for 3B, yet 8 GB iPads and Android run 3B at 10-18 tok/s | state 8 GB minimum for 1-3B
F0121 | MED | L138 vs L174,L248,L257 | iPad Pro M5 "12-30 tok/sec" vs "23-38" elsewhere | use 23-38
F0122 | MED | L225 | docker run has no data volume (chats/accounts lost on recreate) and no --add-host for Linux | add -v open-webui:/app/backend/data
F0123 | LOW | L16 | Title names Galaxy Tab S10 and OnePlus Pad 2; newer Tab S11 is covered, OnePlus barely | retitle
F0124 | LOW | L344 | Lid-close fix points to "Enable Power Nap", which does not control lid sleep | remove

/local-llms/local-llm-hardware-guide  (traffic rank 18)
F0125 | HIGH | L650 | AI Act: "a proposed Digital Omnibus on AI would move that date... status still unsettled"; it was adopted and in force 27 July 2026 (https://www.lewissilkin.com/insights/2026/07/27/the-digital-omnibus-on-ai-enters-into-force-today-102nedo) | state 2 Dec 2027 / 2 Aug 2028 as law
F0126 | HIGH | L31,L39-40 | title "GPU vs Mini PC vs Mac Compared" but there is no mini PC comparison section (only an EVO-X2 link and a Home Assistant link) | add mini PC table or retitle
F0127 | HIGH | L355,L347 (L615) | 48+ GB tier lists Llama 4 Maverick (400B total) and Scout; L615 says DGX Spark suits Maverick and Kimi K2 (1T, needs 300+ GB): neither Maverick nor K2 fits 128 GB | remove Maverick and Kimi K2
F0128 | HIGH | L354 | 32 GB tier: Kimi K2.7 (1T, 300+ GB) "heavy offload at this tier"; 70B "needs minimal CPU offload" (8 of 40 GB is not minimal) | remove Kimi; say large offload, much slower
F0129 | HIGH | L248,L258,L585 | "M5 Max (up to 128 GB ... from $2,499)": $2,499 is the 36 GB Studio; 128 GB ~$5,100, MacBook M5 Max from $3,899 (site's Mac page) | give 128 GB price
F0130 | HIGH | L584 | "M5 Pro ... from $1,699 | 64 GB": $1,699 is 24 GB; 64 GB ~$2,700 | fix
F0131 | HIGH | L59,L67 (quick answer) | "at minimum an 8 GB VRAM GPU (... or Apple M2) for 7B"; L578,L658,L834 say 7B does not fit an 8 GB Mac | "or a 16 GB Apple Silicon Mac"
F0132 | HIGH | L244,L254 vs L141,L364,L372 | Mistral Small 3.1 24B on 5070 Ti/5080 "110-150 tok/sec" vs "~55 tok/s" elsewhere | use one; label 7B speeds as 7B
F0133 | HIGH | L421,L422,L413,L882 (L156,L194,L245) | 70B Q2_K "~24 GB, fits 24 GB barely"; Ollama q2_K tag is 26 GB (https://ollama.com/library/llama3.3/tags) | say it does not fully fit, needs offload
F0134 | HIGH | L383 | upgrade to 24 GB "if you need 32B+ models at Q8": 32B Q8 is ~33-34 GB, page's own L420 says it does not fit 24 GB | "at Q4-Q5"
F0135 | HIGH | L300 | KV cache formula uses "heads"; with 32 heads Llama 3.1 8B at 32K gives ~17 GB, table says 4 GB (needs KV heads = 8) | "n_kv_heads"
F0136 | HIGH | L681,L962 | "without quantization, only 3-7B models fit in 8 GB VRAM": 7B FP16 is ~14 GB (L671) | "~3B"
F0137 | HIGH | L376 | Llama 3.1 8B FP16 "~16 GB" marked "Fits 16 GB? Tight": weights alone fill it, no room for context | mark No
F0138 | MED | L676,L920 | compares RTX 5080 with "Mac Mini M4 Pro", a previous generation per L576 | use M5 Pro
F0139 | MED | L661,L801 | "RTX 5090 is available (early 2026)... wait for RTX 6090" and recommends used 4090: stale | rewrite with current date and prices
F0140 | MED | L577 | "For the first time, a single Mac can theoretically hold GLM-5.3": M3 Ultra already offered 512 GB in 2025 (https://www.apple.com/newsroom/2025/03/apple-unveils-new-mac-studio-the-most-powerful-mac-ever/) | remove "for the first time"
F0141 | MED | L590-599,L326 | server tier is RTX 6000 Ada / A100; RTX PRO 6000 Blackwell (96 GB) superseded it (https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/rtx-pro-6000/) | add/replace
F0142 | MED | L119,L373,L352,L677 | recommends old "Devstral Small 24B (~16 GB)"; site's coding page uses Devstral Small 2 (15 GB) | update
F0143 | MED | L243,L252 vs L140,L322 | RTX 5070 14B "85-110" vs "~80" vs "~90" tok/s | one figure with model
F0144 | MED | L121,L461,L468 vs L126,L455 | CPU speeds: Phi-4 Mini 25, Gemma 2B 28 but "3B-7B 8-20 tok/s" | align (also vs CPU page 15-32)
F0145 | MED | L391,L397 vs L528,L546 | 4070 Ti: Llama 8B Q8 80, Qwen3 8B Q8 85 vs "Qwen3 8B Q8 90-95" and Q4 85-95 | align
F0146 | MED | L404,L469 vs L678 | RTX 3060 "60-70" / "70+" vs "40-60 tokens/sec" | one range
F0147 | MED | L534 vs L305 | "32768 = ~8 GB extra" vs KV table 4 GB for 8B at 32K | state model
F0148 | MED | L273 vs L117,L770 | "Q4_K_M = 4 bits" in formula, but elsewhere ~4.6 bits; caption L291 "13B Q5 = 9.1 GB" and "8B Q4 = 4.7 GB" do not follow the formula (8.1; 4.0) | use 4.6 / 5.5 and fix caption
F0149 | MED | L497-508 | budget builds use RTX 4070 Ti ($1500) and RTX 4080 ($2500), old cards, although L239 says the in-stock choice is RTX 50-series | rebuild with 50-series
F0150 | MED | L124,L253 | RX 9070 XT "~$690-740"; site AMD page says $820-930 new; used 3090 $1,500-1,725 (L263) vs $1,000-1,400 there; 4090 used $2,575-3,010 vs $2,250 | sync prices
F0151 | MED | L242,L121,L678 | RTX 5060 Ti "from $679" sourced 2026-01-27, 11 months old | recheck price
F0152 | LOW | L764 vs L494-496 | "For 10 models, need 1 TB" vs 1 TB = 3-5 models, 2 TB = 10+ | align
F0153 | LOW | L381 | garbled "at 45 tok/sec. strong reasoning:" | "For strong reasoning"
F0154 | LOW | L520,L635 | "cost analysis / local vs cloud" links go to local-llm-limitations | link local-llms-vs-cloud-apis
F0155 | LOW | L696,L700 | link blurbs promise "MMLU and HumanEval" and "Qwen3-Coder vs DeepSeek", not what target pages show | update blurbs
F0156 | LOW | L710 | Portuguese link in English Related Reading | remove

/power-local-llm/strata-review  (traffic rank 19)
F0157 | HIGH | L23,L342 | Title promises "A 125B-Parameter Open Model on a Gaming PC"; body never mentions any 125B model, speed or memory for it | name the model and its needs or retitle
F0158 | MED | L97 | Internal editorial note visible: "no stale-project warning applies" | delete
F0159 | MED | L236-237,L71 | Section "Speed: The Project's Numbers" gives no numbers ("README no longer prints speed tables"); L106,L267 still refer to speed claims/figures | cite community benchmarks or remove section
F0160 | LOW | L24 | seoTitle "Before You Install Strata..." omits "review" (target keyword) | "Strata Review: ..."
F0161 | LOW | L100 | "What this page adds: ..." reads like a brief | delete
F0162 | LOW | L269 | "2,023 open issues" on a 3-month-old repo - unverified - check | verify

/local-llms/apple-silicon-m5-local-llm  (traffic rank 20)
F0163 | HIGH | L56,L222-223,L363,L377,L379-383,L394 | MacBook Pro 16" M5 Max "from $3,899" is outdated: Oct 2026 pricing starts $4,400 (https://daringfireball.net/2026/10/macbook_pro_pricing_and_configurations_for_m6_m5_pro_and_m5_max) | update price everywhere, incl. "$1,400 more"
F0164 | HIGH | L222,L363,L372,L382,L532 | "64GB MacBook Pro uses 32-core GPU, 460 GB/s" wrong: 32-core is 36GB only; 64GB comes with 40-core/614 GB/s (https://daringfireball.net/2026/10/macbook_pro_pricing_and_configurations_for_m6_m5_pro_and_m5_max) | fix table, speeds, buying advice
F0165 | HIGH | L356 | "$5,499 starting price is more than double a Mac Studio M5 Max 64GB" ($3,499) - it is 1.57x | "$2,000 more"
F0166 | HIGH | L449 vs L531 | "15-30 minutes from cold Mac to running first 70B (including 20-40 min model download)" impossible | "30-60 minutes"
F0167 | MED | L54,L177 | "Mac Studio M5 Max ($2,499-$5,099)... 614 GB/s, 70B" - the $2,499 model is 460 GB/s and cannot hold 70B | "$3,099-$5,099" (all languages L67-L158)
F0168 | MED | L188 | Visible edit log: "This update also adds... corrects the MacBook Pro price... shortens the lead" | delete changelog
F0169 | MED | L201,L523 | RTX 4090 350W month "$40-60" inconsistent with 100W = $8-12 (same rate gives ~$28-42) | correct
F0170 | MED | L449 | Setup pulls older llama3.1:70b while page recommends Llama 3.3 70B | use llama3.3:70b
F0171 | LOW | L555 | English related list links the Portuguese version | remove

=== PACKET 3 ===

/power-local-llm/best-local-llm-apps-mac  (traffic rank 21)
F0172 | HIGH | L93,L175,L258,L342 | "add 8 GB" for macOS on top of Jan's figures implies 16 GB Mac for 3B, 24 GB for 7B, 40 GB for 13B; 7B Q4 (~5 GB) runs on 16 GB, and the site's hardware guide says 16 GB Mac for 7B | "3B fits 8-16 GB, 7B needs 16 GB"
F0173 | MED | L103,L330,L338 | "Run models on your Mac: LM Studio, Ollama, Jan, oMLX" omits AnythingLLM (built-in engine, https://docs.anythingllm.com/setup/llm-configuration/local/built-in) and Open WebUI Desktop | add them
F0174 | MED | L82-90,L199,L276 | "Open WebUI does not run models itself"; Open WebUI Desktop, linked at L211, has a built-in llama.cpp engine (https://github.com/open-webui/desktop) | qualify: web server needs backend, Desktop can run models
F0175 | MED | L101 | visible internal note "At this page's update date, none is more than 3 months old, so no stale warning applies" | delete
F0176 | LOW | L18-19,L13,L100,L127 | title/intro say 8 apps, Quick Facts "Apps compared" and table list 9 (Loci) | say 9 or separate Loci
F0177 | LOW | L149,L173,L185 | internal wording "according to the directory record", "the directory lists" | state facts plainly
F0178 | LOW | L151 | "Apple Silicon (M1 to M4 listed)" reads as if M5/M6 unsupported | "any Apple Silicon (docs list M1-M4)"

/local-llms/apple-silicon-local-llm-guide-2026  (traffic rank 22)
F0179 | MED | L131-132 | Chip table "Released: Aug 2026" for M5 Pro and M5 Max, but L135 says M5 Pro debuted in MacBook Pro Mar 2026 (M5 Max did too - check) | "Mar 2026"
F0180 | MED | L45,74,90,189 | 4090 "$300-400/year" 24/7, but own table L186 350-450W x 8760h x $0.15 = $460-591; M6 "$35-55" vs L181 25-35W = $33-46 | recompute or state duty cycle
F0181 | MED | L111-133 | "Complete Comparison" table omits M3 Ultra, which L142/149/168/275 rely on | add row (512GB, 819 GB/s)
F0182 | LOW | L61,97 | "use roughly 504 GB" ignores default macOS GPU limit that L160 itself mentions | add caveat "after raising GPU limit"
F0183 | LOW | L275 | "48GB M5 Pro ... sweet spot" vs L37/247 "64GB" | 64GB
F0184 | LOW | L267 | 24GB M5 Pro "strong value for 32B-class"; 24-8=16GB cannot hold ~20GB 32B Q4 | say 64GB
F0185 | LOW | L103 | "20-100W under load" but L185 M5 Ultra up to 480W | scope to mini/laptop/Max
F0186 | LOW | L300 | link text "Mac Mini M5 as Local AI Server"; there is no M5 Mac mini and target is titled M6 | "Mac Mini M6 / M5 Pro"

/power-local-llm/local-ai-on-android-guide  (traffic rank 23)
F0187 | MED | L251 | RAM table says 4 GB fits "0.5 to 1B", but L152/L167/L179/L822/L840/L901 say "1 to 2B on 4 to 6 GB" | pick one rule (e.g. 4 GB: 0.5-1B; 6 GB: 1-2B) and apply everywhere
F0188 | LOW | L254 | 12 GB row "4 to 8B" lists "Llama 3.2 3B" as example (below the range) | replace with an 8B model, e.g. Llama 3.1 8B

/smart-home/home-assistant-getting-started  (traffic rank 24)
F0189 | LOW | L108 | "released on December 11, 2026"; sibling vs-Alexa page (L213, L258) and GitHub say 10 December (https://github.com/home-assistant/core/releases/tag/2026.12.2) | use one date

/smart-home/best-local-llm-models-smart-home  (traffic rank 25)
F0190 | LOW | L144 | Caption "CPU-only mini PCs run Qwen3 4B or Phi-4-mini, and ... unlocks Qwen3 8B" omits Qwen3.5 4B / 9B that L140-141 recommend first | add Qwen3.5
F0191 | LOW | L128 | "the listed 8B figure includes embeddings": no 8B figure for E4B appears on the page | "Ollama lists about 8B total parameters including embeddings (check)"

/local-llms/nvidia-dgx-spark-local-ai-workstation  (traffic rank 26)
F0192 | LOW | L78 | "two 200 Gbps ConnectX-7 ports" (also L143) vs L22 "a 200 Gbps ConnectX-7 network adapter"; L117 "200 Gbps (2x QSFP)" reads as 200 total - unverified - check | "200 Gbps ConnectX-7 with two QSFP ports"

/power-local-llm/mobile-llm-models-phi4-gemma-smollm  (traffic rank 27)
F0193 | HIGH | L64,68,73,109,160,167,188 | "SmolLM 2 is the fastest of the six on every reference phone" but Gemma 3 1B is ~35-45 vs 26-32 (L128, L263 "Fastest model ... on every device", L569) | "fastest of the 1.7B-4B models; Gemma 3 1B is faster"
F0194 | HIGH | L128 | "Qwen3 1.7B ~26-35" (would beat SmolLM 2) vs "~24-32" at L201/L305 | ~24-32
F0195 | HIGH | L466,114,115,215,498,613 | treats iPhone 17 Pro as 8 GB / only Pro Max 12 GB; 17 Pro has 12 GB (https://www.macrumors.com/2025/09/09/iphone-17-pro-iphone-air-ram-amounts/) | "iPhone 17 Pro / Pro Max (12 GB)"
F0196 | HIGH | L467,468 | "Older flagship (8 GB RAM): ... Galaxy S24 Ultra, Pixel 9 Pro" (12 GB, 16 GB: https://www.techradar.com/phones/google-pixel-9-pro-vs-samsung-galaxy-s24-ultra); "Mid-range 6-8 GB: Pixel 9" (12 GB - check) | move to flagship tier
F0197 | HIGH | L585 | "iPhone 13 (6 GB)" - iPhone 13 is 4 GB; L262 groups it with 4 GB phones | "iPhone 13 Pro (6 GB)"
F0198 | MED | L219,546 | Phi-4 Mini "December 2024" and report arXiv 2412.08905 (that is Phi-4 14B); Phi-4-mini came Feb 2025 (https://arxiv.org/abs/2503.01743, https://siliconangle.com/2025/02/26/microsoft-releases-new-phi-models-optimized-multimodal-processing-efficiency) | fix date and link
F0199 | MED | L301,549 | Qwen3 dated 2024; released April 2025 (check) | 2025
F0200 | MED | L420 | caption "Q4 ... x0.5 file size" vs "one-quarter the file size" L388/396 | ~x0.25-0.3; regenerate SVG if same
F0201 | MED | L469,480,457 | 4-6 GB tier recommends Qwen3 1.7B, but L127/440/498 say 1.7B needs 6 GB, 4 GB = Gemma 3 1B only | state 6 GB for Qwen3
F0202 | LOW | L527 | Phi-4 Mini on 6 GB "3-5 tok/sec" vs "~6-10" L223/499 | align
F0203 | LOW | L593 | 4-6 GB Gemma 3 1B "~15-25" vs L263 older 4 GB Android "~10-15"; "full speed ~20-28" vs iPhone 14 Pro 15-22 | align
F0204 | LOW | L205 | "1B is roughly 3-4x faster than 3.8B"; table gives ~2.7x | "2.5-3x"
F0205 | LOW | L577 | "Metal API ... on the Neural Engine" (Metal is GPU only; also L209) | "GPU"

/power-local-llm/best-laptop-for-local-llm  (traffic rank 28)
F0206 | MED | L392 | "13B models ... will not load at any quantization" on 6 GB VRAM; "CUDA cannot use [system RAM] for model weights" (also L411). Ollama/llama.cpp split layers between GPU and CPU RAM (https://docs.ollama.com/faq, ollama ps CPU/GPU split), and low-bit 13B is near 6 GB | "won't fit fully in 6 GB VRAM; it spills to system RAM and runs much slower"
F0207 | LOW | L574 | "a 40 GB model file tops out ... near 4 tok/s on 170 GB/s (M6)" but M6 maxes at 32 GB (L233-234), so it cannot load | use a model that fits, or compare with a 20 GB file

/power-local-llm/local-llm-screenwriting-and-novel-drafting  (traffic rank 29)
F0208 | MED | L57 | "approach scales to any novel length", but summaries grow per chapter against a "under 4,000 tokens" session doc (L117, L170); 30 chapters x 100-200 words = 3,000-6,000 words (about 4,000-8,000 tokens) before character sheets | say older summaries must be condensed (act-level) for long books
F0209 | MED | L57 | chapter summaries "100-200 words" (also L103) vs "100-150 words" (L159, L163, L168) | use 100-150 everywhere

/local-llms/best-local-llm-frontends  (traffic rank 30)
F0210 | MED | L26-L46 | Discontinued Continue.dev still pushed as a pick: "Best for Code: Continue.dev" (L46), "use ... Continue.dev for code" (L390, L536) | drop the "Best for Code" title/recommendation; move to a discontinued note
F0211 | LOW | L345 | "minimum for a smooth experience is 16 GB total" vs L340 "requires 12+ GB total" and L62/L198/L398 "12 GB RAM+" | state "12 GB minimum, 16 GB recommended"
F0212 | LOW | L450 | schema dateModified '2026-12-12' vs page '2026-12-23' (L32) | set 2026-12-23
F0213 | LOW | L273 | "Development stopped ... This project may be unmaintained -- check" (contradictory hedge) | say it is discontinued
F0214 | LOW | L418 | English page Related Reading item written in Portuguese ("Melhores Interfaces ... versão em português") | remove (hreflang covers it)

=== PACKET 4 ===

/power-local-llm/local-ai-on-iphone-guide  (traffic rank 31)
F0215 | MED | L1090 | "three apps with three models each use roughly 10 GB": 9 x 2.5-3.7 GB = 22-33 GB | "three apps with one model each"
F0216 | MED | L305,455,461 | RAM tiers omit iPhone Air (12 GB) and 17e though L304 lists them (https://www.macrumors.com/2025/09/09/iphone-17-pro-iphone-air-ram-amounts/; 17e check) | add Air to 12 GB, 17e to 8 GB
F0217 | MED | L762,768 vs 736,738,741 | "Other apps flagged quiet in this guide" omits AI on Device (13 Oct 2025), Oscilla (21 May 2026), Local AI Chat - pocket (27 May 2026) | add them
F0218 | MED | L613 | visible editor note "(not re-verified in this refresh)" | delete or verify
F0219 | LOW | L565 | "see Models by Tier": no such section | "Phone Tier, App and Model Size at a Glance"
F0220 | LOW | L703 vs 717-726 | "one of the five apps our roundup compares", chapter lists ten | say which five
F0221 | LOW | L439 vs 306,457 | 3B "2-2.7 GB" vs 3-4B "2.5-3.7 GB" | "2.2-3.7 GB"
F0222 | LOW | L881 vs 885 | "none of them adds a chat model" but Mylio has a help chatbot | reword
F0223 | LOW | L615 | orphan note "Compass was no longer found in the App Store on December 19, 2026" (Compass appears nowhere else) | delete
F0224 | LOW | L304 | "iPhone 15 and older non-Pro models are not on the list" implies 14 Pro is | "iPhone 15, 14 Pro and older"
F0225 | LOW | L445,505 | 4 GB: "under 1B/none", sister mobile page says Gemma 3 1B runs on 4 GB | align

/local-llms/best-local-llms-for-creative-writing  (traffic rank 32)
F0226 | MED | L331 | 16 GB pick is Mistral Small 3 (705 Elo) although "Gemma 4 12B (1290) ... also fits a 16 GB card" (also L163, L218, L473, L481); ranking contradicts its own data | make Gemma 4 12B (or a fitting 26B build) the 16 GB pick

/local-llms/best-mini-pcs-local-llm  (traffic rank 33)
F0227 | LOW | L159 | "RTX 4060 Ti | 8 or 16 GB | 7B Q4 (8 GB)" gives no 16 GB figure, unlike the 5060 Ti row (L157) | "13B Q4 (16 GB)"

/smart-home/best-zigbee-thread-dongles-2027  (traffic rank 34)
F0228 | HIGH | L56 | Lead, quick answer, TL;DR and tables tell buyers to get the MG24 for "Zigbee + Thread at once" (L33, L51, L56, L60, L99, L120, L179) but L228 says Home Assistant no longer supports multiprotocol and this needs unsupported setups | put the caveat in intro/quick answer/table, or recommend two sticks
F0229 | LOW | L64 | updatedDate '2026-08' and "checked Aug 2026" (L37) vs dateModified 2026-12-24 (L8); schema says 2026-12-11 (L415); slug-era "in 2027" (L281) vs "2026" (L370) | align dates/year

/local-llms/best-beginner-local-llm-models  (traffic rank 35)
F0230 | HIGH | L237 | "multiply the parameter count by ~0.5 ... A 7B model requires approximately 4.5 GB" (7 x 0.5 = 3.5); L187 says 0.6-0.7 GB per billion | use ~0.6-0.7 (7B = about 4.5 GB)
F0231 | HIGH | L374 | coding pick is llama3.1:8b (also L458, L549; 72% vs Qwen3 57.3%) but L317 "recommended ... coding-heavy", L430/L542 "Qwen3 8B offers better coding", L339, L404, L566 pick Qwen3 for coding | one coding pick
F0232 | HIGH | L317 | "29+ languages" for Qwen3 (also L63, L186, L375, L384, L462, L550, all locale bullets); Qwen3 states 119 (https://qwenlm.github.io/blog/qwen3/); 29 was Qwen2.5 | "100+ languages (119)"
F0233 | MED | L228 | "Can you tolerate 20-40 minute setup?" vs L206 "Quick Start ... in 3 Minutes"; L226 "8+ GB of RAM? (If no, cloud...)" contradicts the page's 2-4 GB picks | fix or delete checklist
F0234 | MED | L218 | "qwen3.5:2b is a newer, lighter option (2.7-3.1 GB)": larger than llama3.2:3b (~2 GB) | drop "lighter"
F0235 | MED | L524 | internal note in deck description: "slides reflect the April 2026 lineup (Mistral 7B...) ... pending slide regeneration" | regenerate deck or remove note
F0236 | LOW | L299 | garbled: "newer models score higher ... and is better treated as a legacy option" | "and Mistral 7B is better treated..."
F0237 | LOW | L337 | Gemma 4 E2B "Best For: Speed" while its speed is "Not measured" (also L61, L184) | remove speed claim
F0238 | LOW | L566 | "Under 4 GB RAM: ollama run qwen3.5:2b" (2.7-3.1 GB download); L370/L477 say 4 GB | "4 GB RAM"
F0239 | LOW | L506 | schema dateModified 2026-12-12 vs L29 2026-12-24 | align

/power-local-llm/local-llm-prompts-for-fiction-writers  (traffic rank 36)
F0240 | MED | L112 | "300-600 words for worldbuilding passages" but Template 8 says 200-400 (L383) and Template 9 "150 words max" (L395) | "150-400 words"
F0241 | LOW | L127 | duplicated instruction: "Set genre and POV in the system prompt ... Put genre and POV in the system message, not the user turn" | delete second sentence
F0242 | LOW | L170 | "volunteers the wrong coffee order without being asked (honest)" does not show honesty (garbled) | "admits she got the coffee order wrong before anyone asks"

/power-local-llm/local-vision-models-llava-ollama-2026  (traffic rank 38)
F0243 | HIGH | L666 | "64+ GB: Qwen3.5 122B" but the model is 81 GB (L343) and "needs a 128 GB Mac" (L674); L80 garbled "96 GB+ (128 GB for the 122B) or 64+ GB → 122B or 90B" | "64+ GB: Llama 3.2 Vision 90B; 128 GB: Qwen3.5 122B"; unify with L144 ("96 GB+" for 90B)
F0244 | MED | L401 | "accept images via CLI flag or HTTP API" contradicts L405/L96 "ollama run has no --image flag" | "via a file path in the CLI prompt or the HTTP API"
F0245 | MED | L115 | compares to "GPT-5.5 Vision" throughout (L605-L712, "still leads"), but GPT-6 Astra launched 3 Sep 2026 (https://androidauthority.com/openai-launches-gpt-6-astra-3707374) | update comparison or date it
F0246 | MED | L704 | says Llama 3.2 Vision runs "using llama.cpp" / LM Studio; mllama is not in llama.cpp's multimodal list (https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal.md) - unverified, check | remove llama.cpp for Llama 3.2 Vision
F0247 | MED | L388 | "Llama 3.2 Vision: Yes (multi-page)"; Ollama's mllama is believed single-image (unverified - check). Table (L379) also omits top pick Gemma 4 while L650 claims Qwen has highest multi-image capacity | verify cell; add Gemma 4 column
F0248 | LOW | L70 | "gemma4:e4b fits 8 GB cards" though the download is 6.6-9.5 GB (L78) plus 1-2 GB context (L167); only q4_K_M (6.6 GB) fits (https://ollama.com/library/gemma4/tags) | name gemma4:e4b-it-q4_K_M
F0249 | LOW | L313 | Qwen3.8 27B "Best (open-source)" vs Qwen3.5 122B "Best local" (L345) | one "best"

/power-local-llm/orca-review  (traffic rank 39)
F0250 | LOW | L102 | lists "Grok, Cursor" (also L209); Cursor was renamed Grok Build 30 Nov 2026 (https://letsdatascience.com/news/spacexsi-renames-cursor-as-grok-build-rewrites-agents-window-3a1a7912) | "Cursor (now Grok Build)"
F0251 | LOW | L138 | "current version is 1.4.308 ... December 12" with releases "almost daily" (L186); unverified - check | re-check releases

/local-llms/best-gpus-for-local-llms  (traffic rank 40)
F0252 | LOW | L144 | tier table shows RX 7900 XTX 182.6 (Vulkan) beside CUDA figures unmarked (4090 is 188.0 on Vulkan vs 186.2) | label "(Vulkan)" as at L254
F0253 | LOW | L287,395 | 4090 "new ... asked from $2,083.48" below used $2,575-3,010, without L172's "may not be current" caveat | add caveat in FAQ and FAQ schema

/local-llms/best-amd-mini-pc-local-llm-2026  (traffic rank 41)
F0254 | HIGH | L144 | "one PCIe x16 slot" without saying it is electrically PCIe 4.0 x4 (https://www.servethehome.com/minisforum-ms-s1-max-review-the-best-ryzen-ai-max-mini-pc-yet/2/) | "x16-size slot, wired PCIe 4.0 x4"
F0255 | MED | L113 | "sold in one configuration: 128 GB" (also L91, L141, L275); a 64 GB MS-S1 MAX was added May 2026 (https://www.notebookcheck.net/Powerful-Minisforum-MS-S1-Max-mini-PC-gets-a-lower-priced-64GB-RAM-config.1303111.0.html) - check current store | list 64 GB option
F0256 | MED | L32 | "Four machines use this chip" (also "all four", L86) - others do, e.g. Framework Desktop, which L115 cites and the sister mini-PC page lists | "Four mini PCs compared here"

=== PACKET 5 ===

/power-local-llm/uncensored-llm-models  (traffic rank 42)
F0257 | MED | L319 | lists "Continue" as a current coding agent; Continue is discontinued (https://github.com/continuedev/continue) | remove
F0258 | LOW | L318 | "What an unrestricted model adds: Inference stays on your device" (true of any local model) | "Answers on sensitive content"
F0259 | LOW | L471 | "24-31B model needs roughly 20-28 GB"; table L293 says 24B = 17-19 GB | "17-24 GB"

/local-llms/local-llm-security-privacy-checklist  (traffic rank 43)
F0260 | MED | L1597 | Arabic telemetry table headers are Spanish ("Herramienta", "Telemetría por defecto", "Cómo confirmar/deshabilitar"; row keys L1577-1594) | use Arabic headers
F0261 | MED | L168 | Updater flaws: "Until a fix is confirmed in Ollama's release notes..." (also translations) is likely stale; a fix (PR #16100) was merged 11 May 2026 (https://mondoo.com/blog/three-ollama-cves-bleeding-llama-and-windows-updater-flaws); fixed release tag unverified - check | name the fixed version
F0262 | LOW | L182 | "builds b7492 through b9060" vs "still unpatched" (also L183, L414, L645); Cyera checked b9445 (https://www.cyera.com/research/breaking-local-ai-runtimes-10-vulnerabilities-in-the-engine-behind-your-open-source-models), so reader cannot tell whether updating helps - check | state that the sources disagree
F0263 | LOW | L195 | "malicious GGUF files can contain code that executes during model loading" vs L310 GGUF holds "tensors and metadata rather than code" | "can exploit parser bugs"
F0264 | LOW | L362 | repeated sentence: "a static file that generates text. A model file by itself only produces text" (also L541 and translations) | delete the repeat
F0265 | LOW | L4720 | Korean telemetry table headers left in English ("Tool", "Telemetry Default") | translate
F0266 | LOW | L4374 | ItemList JSON-LD: 3 English steps under a 12-step page | match the 12 steps or remove
F0267 | LOW | L488 | schema dateModified "2026-12-18" (also other locales) vs L21 "2026-12-24" | align

/local-llms/how-to-install-ollama  (traffic rank 44)
F0268 | MED | L208 vs 204,212 | 16 GB: Mistral 24B ~14 GB "+25-100%" context = 17.5-28 GB, though page says model+context must fit VRAM | caveat small context or pick smaller model
F0269 | MED | L267 | "switch to a smaller model like llama3.2:3b" when that is the model failing (q4_0 is barely smaller too) | llama3.2:1b
F0270 | LOW | L268 vs 105 | "you need NVIDIA driver and CUDA runtime" vs "no manual CUDA installation is required" | driver only
F0271 | LOW | L91 | pin example OLLAMA_VERSION 0.5.7, too old for Gemma 4/Qwen3 named on page | use current version
F0272 | LOW | L189 | Gemma 4 E2B "~4.6-7.5 GB" in "8 GB" RAM: 7.5 GB will not fit | "4.6 GB tag, 8 GB; larger tags need 16 GB"

/smart-home/home-assistant-vs-alexa-vs-google  (traffic rank 45)
F0273 | HIGH | L209 | Brazil, Colombia, India, Singapore, South Korea, Taiwan, Korean, Portuguese, Trad. Chinese "coming in December" (also L254; L212, L257 for Korean); Google now lists all as having early access (https://support.google.com/googlehome/answer/16618650) | update to "early access"
F0274 | MED | L136 | "30-day trial" (also L207, L252); vendor says 31 days (https://www.nabucasa.com/pricing/), as does getting-started L193 | 31-day

/prompt-bites/best-moe-models-local-coding  (traffic rank 46)
F0275 | MED | L56 | "A 3B-active MoE ... its 14-37 GB download": table's 3B-active Qwen3-Coder-Next is 52 GB (up to 65 GB on page) | "19-52 GB"
F0276 | MED | L105 | "GLM, Coder-30B (3.3B), gpt-oss-20b (3.6B) are the smallest [active]" but Qwen3.6, Qwen4, Coder-Next are 3B too | list all 3B models
F0277 | LOW | L11 | meta promises "compare ... SWE-bench scores"; table has no score column, 3 of 7 scored (L57) | add column or reword
F0278 | LOW | L25,62 vs 76 | "Qwen3.6-35B suits 32 GB of memory" but on Mac "plan for 48 GB" | "32 GB VRAM / 48 GB Mac"
F0279 | LOW | L77 | Qwen4 Mac "64 GB" vs "48 GB+" in L32 and run-qwen guide | align
F0280 | LOW | L132 | link "Acquired by Cursor"; Cursor is now Grok Build | "Cursor (now Grok Build)"

/local-llms/top-open-source-models-ollama  (traffic rank 47)
F0281 | HIGH | L281 | "ollama run gemma3:9b": no 9b tag exists (https://ollama.com/library/gemma3/tags) | gemma3:12b (8.2 GB) and fix row/caption
F0282 | HIGH | L160 | "ollama pull deepseek-v4-pro" (also L251) is cloud-only (https://ollama.com/library/deepseek-v4-pro); L258 deepseek-v4-flash shows as retired 25 Sep 2026 (https://ollama.com/library/deepseek-v4-flash); contradicts L199, L269 "library did not list" DeepSeek-V4 | mark :cloud, drop Flash row, fix L199/L269
F0283 | HIGH | L163 | "ollama pull glm-5.3" (also L256): library lists only glm-5.3:cloud, 753B not 744B (https://ollama.com/library/glm-5.3) | glm-5.3:cloud, mark cloud-only
F0284 | HIGH | L293 | column headed "HumanEval" holds SWE-bench scores, "~o3-mini", "strong"; rows L300/L301 use keys "MATH"/"Notes", so those cells do not match the column | rename "Benchmark / note", use one key
F0285 | HIGH | L221 | gemma4:e4b "6 GB RAM" / "~6 GB VRAM" (also L165, L283, L301, L508); download is 6.6-9.5 GB (https://ollama.com/library/gemma4/tags) | "about 10-12 GB" (estimate)
F0286 | HIGH | L343 | "For 16 GB VRAM, pull qwen2.5-coder:32b-instruct-q4_K_M": a 32B Q4 file is about 20 GB and does not fit - check size | 24 GB VRAM, or the 14b for 16 GB
F0287 | MED | L164 | "gpt-oss:120b (80 GB)" (also L214); library says 65 GB (https://ollama.com/library/gpt-oss/tags) | 65 GB
F0288 | MED | L444 | "latest additions" FAQ (also L653, L198) names Nemotron, Laguna, Kimi K2.7; omits Qwen4, Inkling 2 Mini, Flint listed at L243-245 | rewrite to match L27
F0289 | MED | L279 | wrong links: llama3.2-vision rows (L279-280), Scout and Llama 3.2 3B (L302-303) go to /library/llama3.3; gemma4 rows (L257, L283, L301) to /library/gemma3; qwen3.8 rows (L253, L294) to /library/qwen3 | link the right library pages
F0290 | MED | L277 | Gemma 4 vision + tools "unique among vision models on Ollama"; page's own Nemotron Super (L157) is vision + tools | delete "unique"
F0291 | MED | L313 | "See all available tags: ollama show qwen2.5" (also L420, L605): show prints model details, not tags - unverified - check | point to ollama.com/library/<model>/tags
F0292 | MED | L151 | "curl https://ollama.ai/install.sh | sh" (also L167, L428, L436, L621, L637): old domain, no -L; unverified - check | curl -fsSL https://ollama.com/install.sh | sh
F0293 | MED | L23 | v0.40.22 "current stable"; a 6 Dec copy of GitHub showed it as pre-release with v0.40.21 "Latest" (https://github.com/ollama/ollama/releases); title depends on it - check today | confirm version
F0294 | LOW | L256 | "Released" cell reads "Z.ai" | put a date or "-"
F0295 | LOW | L22 | seoTitle "10 Best Models"; ItemList has 12 (L500) | align

/local-llms/mac-mini-m5-local-ai-server  (traffic rank 48)
F0296 | HIGH | L128-134 | OLLAMA_HOST etc. exported in ~/.zshrc then "brew services restart": launchd ignores shell exports, so LAN access fails (install-ollama L132 says so) | launchctl setenv / service plist
F0297 | HIGH | L229,268-286 | Use case 4 and family server tell readers to use Continue.dev (discontinued, https://thenewstack.io/cursor-acquires-continue-coding/) | replace tool and config
F0298 | HIGH | L14,26,38,43,359 | "25-55W ... about $26-39 a year" 24/7 at $0.15: 25-55 W = $33-72 (own table L298 32B ~$62); $26-39 matches 20-30 W | "$33-72" or "15-30 W"
F0299 | MED | L208-215 | Cloudflare "tunnel create/route ... Accessible": no ingress config, "tunnel run" or Access policy | add steps
F0300 | MED | L261 | wake word "via Apple HomePod via Home Assistant": HomePod mics are not usable as HA satellites (unverified - check) | remove HomePod
F0301 | LOW | L42 vs 80 | "vs 300W+ GPU desktop" vs "200-300W" | align
F0302 | LOW | L237-253 | bash install lines inside Python code block; "splits" undefined | split blocks

/power-local-llm/llama-cpp-explained  (traffic rank 49)
F0303 | LOW | L277 | garbled: "Ollama and ... parts of the ecosystem around LM Studio are themselves built on inference engines" | "Ollama and LM Studio both run on existing inference engines" (check)

/power-local-llm/draw-things-review  (traffic rank 50)
F0304 | MED | L111 | "most recent milestone ... July 17, 2026"; v26.0928.0 exists and App Store shows 26.1201.0, Dec 5 (https://apps.apple.com/us/app/draw-things-offline-ai-art/id6444050820, https://github.com/drawthingsai/draw-things-community/releases) | add milestones
F0305 | MED | L40,190,259,285 | Draw Things+ "$8.99/month, per App Store": App Store now lists $12.99, pricing page $8.99 (https://drawthings.ai/pricing/) - check | state both or correct
F0306 | MED | L99,194 | internal editorial notes: "PromptQuorum's own software directory currently lists/tags ... incomplete" | delete; fix directory entry
F0307 | LOW | L95,293 | "co-founder of Facebook's video product efforts (2013)" garbled/unverified - check | reword

/power-local-llm/best-local-llm-ide-plugins-2026  (traffic rank 51)
F0308 | HIGH | L65 | sells ClinePass $9.99+/mo (also L25, L52, L104) and never mentions Replit acquiring Cline on 16 Dec (https://www.replit.com/news/replit-acquires-cline); ClinePass/credits end 15 Jan 2027 (https://orbilontech.com/replit-acquires-cline-what-to-do/) | add notice, remove ClinePass
F0309 | HIGH | L144 | "Cursor" throughout (L30, L43, L84, L257); renamed Grok Build 30 Nov 2026 (https://letsdatascience.com/news/spacexsi-renames-cursor-as-grok-build-rewrites-agents-window-3a1a7912) | rename "Grok Build (formerly Cursor)", re-check pricing
F0310 | HIGH | L167 | "qwen3-coder:32b": no such tag, command fails (https://ollama.com/library/qwen3-coder/tags) | qwen3-coder:30b
F0311 | HIGH | L26 | Bodega "one-time $39" (also L53) vs L112 "price still to be announced" | verify, use one
F0312 | MED | L194 | Tabby "StarCoder2-7B (built-in)" vs L28, L128 "1-3B models" | align
F0313 | MED | L193 | 14B Q8 (about 15 GB) plus Llama 3.1 8B (about 5 GB) with "Min VRAM 16 GB" | 24 GB, or load one at a time
F0314 | MED | L195 | Aider editor "14B" (also L200) vs 7B editor (L136, L183) | 7B
F0315 | MED | L237 | Continue JetBrains includes PhpStorm; L120, L233, L298 omit it | align
F0316 | MED | L225 | "For CPU-only machines, Cline + Ollama ... better latency" for autocomplete; Cline is presented as an agent, not autocomplete - check | suggest a small FIM model in Tabby
F0317 | MED | L268 | link title still "Cursor vs Windsurf"; Windsurf is now Devin Desktop | retitle
F0318 | LOW | L106 | label "Cline on VS Code Marketplace" links to GitHub (same pattern L122, L130, L138) | fix links or labels

=== PACKET 6 ===

/smart-home/home-assistant-energy-dashboard-guide  (traffic rank 52)
F0319 | MED | L131 | Suggests "energy-monitoring smart plug on an EV charger, water heater" (high-current loads, safety risk; unverified - check) | Recommend hardwired/CT monitoring or a plug rated for the load
F0320 | LOW | L202 | "What if ... more than two rate periods?" answered "Yes —" | Drop "Yes"

/local-llms/llm-quantization-explained  (traffic rank 54)
F0321 | HIGH | L316,L415,L550,L558,L793,L801 | "RTX 5090 (32 GB): Q4 native for 70B (10-12 tok/sec)"; table lists 70B Q4 (35 GB), Q5 (43 GB) under 32 GB. Cannot fit (llama3.3:70b is 43GB, https://ollama.com/library/llama3.3) | State 70B needs offload on 32 GB; remove native claim and speed
F0322 | HIGH | L401,L409 | "Both replace the previous M2 Ultra generation (192 GB max, ~800 GB/s)"; predecessor was M4 Max / M3 Ultra (up to 512GB) https://www.apple.com/ie/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/ | Replace with M4 Max / M3 Ultra
F0323 | HIGH | L375-L377 | "Q4 (35 GB → 18 GB)" then "offloading for remaining 6 GB": garbled and arithmetic impossible | "Q4 70B ≈ 40 GB; offload ≈16+ GB"
F0324 | HIGH | L282 vs L316,L345,L375,L538,L546 | 70B Q4 is "~40 GB" in table but "35 GB" elsewhere (Ollama: 43 GB); offload given as "11 GB", "6 GB", "80% to RAM" | Use one size (~40-43 GB) and recompute offload share
F0325 | HIGH | L340 | Code "# Ollama: enable offloading / OLLAMA_NUM_GPU=0 # Disable GPU (force CPU)" contradicts itself; env var and vLLM --cpu-offload-gb unverified - check | Replace with tested commands (num_gpu layers parameter)
F0326 | MED | L120,L276 | "with under 1% quality loss" for Q4_K_M vs "1-3%" everywhere else | Say 1-3%
F0327 | MED | L317,L387-L388 | "48+ GB: Q5_K_M or Q8_0 70B"; Q8 70B is ~70 GB (L282), Q5 70B (~50 GB, unverified) also exceeds 48 GB | Q4 only on 48 GB
F0328 | MED | L315 | 24 GB: "Q5_K_M or Q6_K ... 32B native"; 32B at Q6 (~26 GB) does not fit (unverified - check) | Say 32B at Q4/Q5
F0329 | MED | L307 vs L315,L12,L28 | Summary "Q8_0 for 24+ GB" but table says 24 GB = Q5_K_M or Q6_K | Align
F0330 | MED | L361 | vLLM serves FP16 Llama 3.3 70B (~140 GB) on 2 GPUs (cannot fit on 2x4090); "llama.cpp" example is an ollama command | Use a quantized model and a llama.cpp command
F0331 | MED | L538,L781 | "increases inference speed by 10-40%" then CPU "8-12 tok/s" vs FP16 "1-2 tok/s" (5-8x) | Reconcile or remove figures
F0332 | LOW | L212,L214,L526,L761 | Q4_K_S loss "3-5% more" vs table "4-6%" total; "<4 GB RAM" advice for a ~4.1 GB model | Align; drop "<4 GB"
F0333 | LOW | L397 | "Quantization (Q4) VRAM Saved 50%" vs "~70%" (L36) | 70-75%

/local-llms/best-models-apple-silicon-2026  (traffic rank 55)
F0334 | MED | L63 | "M5 Ultra: ~17–21 (est.)"; page's own formula (60-80% of 1.2 TB/s / 43 GB) gives ~17-23 | Change to ~17–22/23
F0335 | MED | L9,L28,L56-L65,L188 | "Best ... 2026" picks are Phi-4, Llama 3.1 8B, Qwen3, Llama 3.3; newer Qwen3.6 / Gemma 4 absent (https://ollama.com/library/qwen3.6, https://ollama.com/library/gemma4) | Add or explain newer models
F0336 | LOW | L189 | 405B "229-243 GB ... needs a 512GB Mac Studio" but 256GB M5 Ultra is listed (L56); by capacity 229-243 < 256 | Say 256GB is too tight in practice
F0337 | LOW | L185(FAQ L188),L198 | "[Phi-4]" links to quantization page; CTA says "GPT-4 ... and 22 other models" (dated) | Fix link; update CTA

/power-local-llm/buzz-captions-review  (traffic rank 56)
F0338 | LOW | L92 vs L87,L140 | "Buzz Classic ... macOS (Intel)" while page also says Apple-silicon acceleration and Intel support ends at 1.4.5 (unverified - check) | Clarify which macOS chips Classic supports

/power-local-llm/ecc-review  (traffic rank 57)
F0339 | LOW | L113,L197 | Lists "Cursor" (renamed Grok Build, 30 Nov 2026) and Cline with no note on Replit move (16 Dec 2026) | Update names
F0340 | LOW | L174 | "Unified Memory feature" never introduced on the page | Introduce or remove

/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026  (traffic rank 58)
F0341 | HIGH | L14,L65,L68,L70,L83,L102-L105 | "Apple Silicon MacBooks (M1–M5)": M6 MacBook Pro ships (https://www.apple.com/macbook-pro/specs/) | Say M1–M6 (verify TinyGPU on M6)
F0342 | MED | L147 | "base Mac mini M6 (from $899, up to 32 GB, 170 GB/s)"; base 16GB is 153 GB/s (https://www.apple.com/za/mac-mini/specs) | "153 GB/s (16GB), 170 GB/s (24/32GB)"
F0343 | MED | L168,L240 | Suggests "Open WebUI, Cursor, Continue": Continue discontinued, Cursor renamed Grok Build | Replace
F0344 | LOW | L245 vs L63 | Schema dateModified '2026-10-17' vs page '2026-12-13' | Sync
F0345 | LOW | L112 vs L27,L150; L149 | "GEM12+ Pro" vs "GEM12 Pro"; desktop-GPU rig titled "GPU/Portable Combo" | Unify name; drop "Portable"

/smart-home/home-assistant-ollama-integration  (traffic rank 60)
F0346 | MED | L38,L105,L110 | URL placeholder renders as "[host:11434](http://host:11434)" / "http://<host>:11434" (dead link or host may be stripped) | Use plain code `http://YOUR-OLLAMA-IP:11434`

/local-llms/open-webui-review  (traffic rank 61)
F0347 | HIGH | L243 | AnythingLLM "Runs models itself: No (via Ollama/LM Studio)"; Desktop has a built-in engine (https://docs.anythingllm.com/setup/llm-configuration/local/built-in) | "Yes (Desktop built-in)"
F0348 | LOW | L124 vs L157,L278 | License change "April 2025" vs released "May 2025" | "May 2025 (committed April)"

/power-local-llm/pocketpal-ai-review  (traffic rank 62)
F0349 | MED | L389 | Verdict says "Choose a paid, curated app like Private LLM or Loci", but Loci is "Free, no subscription" (L307, L43 context) | "Choose a curated app like Loci (free) or Private LLM (paid)"
F0350 | MED | L389 | Those apps give "dedicated support across more platforms": Private LLM is Apple-only (L314), and no support offer is sourced for either | drop "and dedicated support across more platforms"
F0351 | LOW | L247 vs L376 | 7-8B needs "6-8 GB or more" of free RAM vs FAQ "8 GB or more" | align figures and state free vs total RAM

/prompt-bites/best-qwen-model-for-coding  (traffic rank 63)
F0352 | MED | L104 | "use these models with Continue.dev or Cline? Yes... Continue.dev config" - Continue.dev is discontinued; Cline joined Replit (16 Dec 2026) | remove or label Continue.dev as discontinued, note Cline move
F0353 | MED | L65 (also L81) | Qwen4 36-37 GB listed "Above 24 GB" / "More than 24 GB of memory", so a 32 GB card or Mac seems enough but cannot hold it | "48 GB or more"
F0354 | LOW | L98 | garbled: "(30.5B total, 3.3B active) an 80B-A3B Coder-Next model" | add comma after ")"

=== PACKET 7 ===

/local-llms/how-to-install-lm-studio  (traffic rank 65)
F0355 | MED | L78 | 24 GB row "Qwen3.6 27B, DeepSeek-R1 32B ... ~16-19 GB"; DeepSeek-R1 32B Q4_K_M is 20 GB (https://ollama.com/library/deepseek-r1/tags) | "~16-20 GB"
F0356 | MED | L71, L79 vs L183/L222 | "a 70B model needs about 40 GB" / "40 GB+ ... ~40 GB" file, but the page's own rule is 1.2x file size (about 48 GB) | say about 48 GB total for a ~40-43 GB file
F0357 | MED | L195 | "Can I use LM Studio with VS Code or Cursor?" - Cursor was renamed Grok Build (30 Nov 2026) | "Grok Build (formerly Cursor)"

/prompt-bites/best-local-llm-6gb-vram  (traffic rank 66)
F0358 | LOW | L115 | "macOS itself needs at least 8 GB" (8 GB Macs run macOS) | "allow about 8 GB for macOS and apps"
F0359 | LOW | L92/L146 | Ministral 3 8B "6.0 GB" said to "exceed" 6 GB | "fill or exceed"

/power-local-llm/local-ai-app-non-technical-users  (traffic rank 67)
F0360 | HIGH | L35, L99, L287 vs L32, L41, L72 | Says "Install GPT4All" (lead, table, 10-minute path) while warning it "may be unmaintained" and elsewhere says choose Jan first | make Jan the single default everywhere
F0361 | MED | L19, L21, L433 | "Tested with real beginners in 2026" / "Tested in May 2026"; body shows no test or results (unverified - check) | remove unless a test record exists
F0362 | LOW | L41 | stray step list "(1) Download Jan... (2)... (3)" as first bullet among per-app bullets | move or delete

/local-llms/70b-models-consumer-hardware  (traffic rank 68)
F0363 | MED | L119, L202, L248, L460 vs L250 | says Q8_0 (75 GB) fits/runs comfortably on 96 GB M5 Ultra, but page says macOS gives GPU ~75% of RAM (72 GB on 96 GB) | say 128 GB, or 96 GB only after raising iogpu.wired_limit_mb
F0364 | MED | L40 | speed "from 1-2 tokens/sec ... to roughly 10 tokens/sec on a Mac Studio M5 Max", but table has M5 Ultra 17-21, dual GPU 12-17 | "to about 20 tokens/sec (M5 Ultra, estimate)"
F0365 | LOW | L364 vs L150, L259 | Strix Halo/DGX "about 3-5 tok/sec" vs "4-5" elsewhere | use 4-5
F0366 | LOW | L570, L594 | schema ItemList has 12 items but table has 13 rows (Olares One missing); "No. N/A (estimate)." | add Olares; drop "N/A (estimate)"

/power-local-llm/atomic-chat-review  (traffic rank 69)
F0367 | HIGH | L241, L243-244, L388, L395 | repeats "0 bytes ... no telemetry and no analytics"; current privacy policy says apps collect anonymous usage statistics, performance metrics, error diagnostics via PostHog (https://atomic.chat/privacy, itself self-contradictory); also contradicts our non-technical-users page (L86, L170) | state that the policy describes anonymous usage statistics
F0368 | MED | L307 | GPT4All "Cloud models: No, local only"; its docs support remote model providers with API keys (https://docs.gpt4all.io/gpt4all_desktop/models.html) | "Optional"
F0369 | LOW | L414-415 | links ".../best-local-llm-apps-android-2026" and "-iphone-2026", but other pages link without "-2026" (unverified - check for 404/redirect) | use /best-local-llm-apps-android and -iphone

/local-llms/m5-pro-max-llm-benchmarks-2026  (traffic rank 70)
F0370 | LOW | L106 vs L96 | 70B Q5 (50 GB) speed given for 64 GB M5 Pro "fits fully in memory", but default macOS GPU limit is about 48 GB (our 70B page) | footnote: needs raised GPU memory limit

/prompt-bites/best-japanese-language-models-local  (traffic rank 71)
F0371 | HIGH | L98 | table: Qwen3 8B "7B / 6 GB RAM" | "8B"; also raise RAM (see next)
F0372 | MED | L96, L98, L30 vs L133 | says ELYZA-7B / Qwen3 8B run on 6 GB RAM, but FAQ says "plan on a 16 GB Mac" for 7B or 8B | align RAM figures
F0373 | MED | L80 | garbled: "(GGUF conversion needed for Ollama) (dedicated inference only; close all background apps) with no fine-tuning needed" | "runs on 4 GB RAM if other apps are closed; needs GGUF conversion for Ollama"
F0374 | MED | L26, L108 | recommends Qwen3-Coder for Japanese coding with no size note (smallest is 30B, 19 GB), while bullets/table give coding to Qwen3 8B (L30, L98) | pick one, or add "needs 24 GB GPU"
F0375 | MED | L109, L84 | "testing shows minimal quality degradation" / "measurable quality degradation" with no test shown (unverified - check) | remove "testing shows"
F0376 | LOW | L90 vs L11 | "Five local LLMs" vs meta "4 local LLMs" | "5"

/power-local-llm/lm-studio-review  (traffic rank 72)
F0377 | MED | L221 | Ollama document chat "Not a built-in feature"; Ollama's desktop app takes drag-and-drop PDFs/text (https://ollama.com/blog/new-app) | say Ollama app supports file drag-and-drop, no full RAG library
F0378 | MED | L244,L259,L271 | recommends GPT4All as open-source alternative with no warning; our /power-local-llm/local-llm-app-alternatives L210 says "no repository update since 27 May 2025 ... likely an inactive project" | add the maintenance warning or drop GPT4All
F0379 | LOW | L44 | quick-answer updatedDate '2026-11' while dateModified 2026-12-11 and text cites 9 Dec release | set 2026-12

/local-llms/galaxy-s26-local-ai-on-device-2026  (traffic rank 73)
F0380 | MED | L140 | "Snapdragon ... similar or slightly longer times due to lower NPU performance" contradicts L178-179, L196, L262 (Snapdragon wins Stable Diffusion) | delete the Snapdragon prediction
F0381 | LOW | L210,L215 | mobile picks "Qwen3 4B, Gemma 3 4B, Llama 3.2 3B"; Gemma 4 E2B/E4B edge models exist (https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/) | lead with Gemma 4 E2B/E4B and current Qwen
F0382 | LOW | L278 | path "Settings > Privacy > Galaxy AI" vs "Settings > Galaxy AI" at L59, L286 | use one path

/smart-home/local-llm-smart-home-complete-guide  (traffic rank 74)
F0383 | LOW | L116-124 | intro says "three ways" to run a local LLM but comparison table has only Ollama and Home-LLM columns | add llama.cpp integration column

=== PACKET 8 ===

/power-local-llm/subtitle-edit-review  (traffic rank 75)
F0384 | HIGH | L47,L93,L129,L220,L267 | "stable version 5.3.0", 5.4.0 "still in beta" contradicts FAQ L260 "latest release is 5.4.0, published on 6 November 2026" (https://github.com/SubtitleEdit/subtitleedit/releases/tag/v5.4.0) | update lead, TL;DR, Get It note, limits, verdict, sources L274, L58 stamp to 5.4.0
F0385 | LOW | L231 | MacWhisper "Freemium" row says "Mac app ... with a one-time purchase" | unverified - check current MacWhisper pricing model

/power-local-llm/best-nas-storage-local-ai-models-2026  (traffic rank 77)
F0386 | LOW | L33,L136 | affiliateDisclosure/affiliatePage true but note says "not enrolled in any affiliate program" and links earn nothing | unverified - check rendered banner; set flags false if it claims affiliate links

/power-local-llm/local-llm-app-alternatives  (traffic rank 78)
F0387 | LOW | L170 | internal-sounding sourcing "free for personal and business use per the directory record" | cite https://lmstudio.ai/blog/free-for-work instead
F0388 | LOW | L145 | MLC Chat platforms "iPhone (stale)" but it also ships an Android APK (see best-local-llm-apps-android L57) | "iPhone, Android APK (stale)"

/power-local-llm/t3-code-review  (traffic rank 79)
F0389 | MED | L189 | "Cursor (local mode) — an AI-first code editor" shown as separate from Grok Build though Cursor was renamed Grok Build (30 Nov 2026, known fact from task brief) | write "Grok Build (formerly Cursor)" and explain SDK relation
F0390 | LOW | L188,L233 | Cline described without noting it joined Replit (16 Dec 2026, known fact from task brief) | add one-line note

/power-local-llm/real-esrgan-ai-image-upscaler-review  (traffic rank 80)
F0391 | MED | L29,L38,L69,L128 | "Built into ComfyUI, AUTOMATIC1111"; Python package "same backend that ComfyUI ... call internally" contradicts L81/L220 (ComfyUI only loads a .pth you place yourself) - unverified - check | say ComfyUI can load Real-ESRGAN weight files; delete the "same backend" claim

/power-local-llm/best-gpu-buying-guide-local-llm-2026  (traffic rank 81)
F0392 | HIGH | L147,L154,L338,L386,L393,L432,L425,L529 | affiliate priceRange badges stale vs text: 5060 Ti '618-649' (text $840/$725), 5070 Ti '1008-1050' ($1,500/$1,275), 4070 Ti S '900-920' ($1,599/$1,100), 4080 S '1149-1200' ($1,977 new), 5090 '4500-6350' ($7,100/$5,900) - unverified whether rendered, check | update priceRange to 10-11 Dec figures or remove
F0393 | MED | L652 | "Best GPU Under $1,000 ... the 24 GB tier: used RTX 4090 vs new RTX 4080 SUPER" but page prices used 4090 ~$2,790, 4080 Super new ~$1,977 | rewrite link blurb (and check target page)
F0394 | MED | L444 | 13-14B "need 16 GB in practice" contradicts L109,L121,L282 (12 GB cards run "most 13B models") | "13B fits 12 GB with short context; 14B with room needs 16 GB"
F0395 | LOW | L417 | two 4090s vs one 5090: "the single card is the simpler 70B build" although 32 GB cannot hold 43 GB 70B Q4 (L447) | say single 5090 needs offload; two 24 GB cards fit it
F0396 | LOW | L125,L443-446 | formula 0.6 GB/B + 2-4 GB gives 33B = 22-24 GB, 7B = 6-8 GB, but list says 19-22 and 8-9 | align numbers
F0397 | LOW | L651,L655 | Portuguese link text on EN page; RTX 4090 called "this guide's top card" (5090 is) | move PT link to hreflang; fix wording
F0398 | LOW | L32,L139 | affiliateDisclosure true vs "not enrolled in any affiliate program" - unverified, check rendered banner | align flag

/power-local-llm/secret-ai-review  (traffic rank 82)
F0399 | MED | L191 | Note says "the Android one from Google Play, last updated on 15 October 2026"; L68, L292 say 1.12.3 updated 10 December 2026 | Change to 10 December 2026 and name the version

/power-local-llm/local-ai-image-generation-vs-cloud  (traffic rank 83)
F0400 | MED | L202 | "24GB+: Everything, including FLUX.2 dev at full quality"; L142 says 24GB runs FLUX.2 dev only as GGUF Q4 | "FLUX.2 dev (GGUF Q4)"
F0401 | MED | L180 | "Five releases postdate the first version" (first version 21 Aug 2026), but Qwen-Image-2512 is December 2025 (L186); Z-Image Turbo and FLUX.2 klein also appear older (unverified - check model cards) | "Five further releases worth knowing"
F0402 | MED | L110 | "no affiliate relationship with any service in this article" while L12-13 set affiliateDisclosure/affiliatePage true and links are affiliate blocks; a disclosure banner may render (unverified - check live page) | Set flags false or align wording

/power-local-llm/omlx-review  (traffic rank 84)
F0403 | MED | L214, L220 | Table gives oMLX formats as "MLX models" only and L220 says pick mlx-serve for "GGUF support"; L128 says oMLX serves GGUF via Splash engine (also L127) | Add "GGUF for selected Qwen checkpoints via Splash"
F0404 | LOW | L139 | "install paths in the table above": the install table (L165-176) is below | "below"

/local-llms/best-ai-coding-assistant-local-llm  (traffic rank 87)
F0405 | HIGH | L284 | Decision-tree caption "Free path: Local support? (Yes=Continue.dev, No=Windsurf)" recommends a discontinued tool; check the image too | Yes=Cline, No=Devin Desktop
F0406 | HIGH | L189-195, L296 | Table row "Windsurf (Codeium)", "Windsurf IDE"; pick #10 "newest, rising alternative → Windsurf (Codeium)... strong momentum"; page itself says it is now Devin Desktop | Rename row, delete #10
F0407 | HIGH | L207-213 | Separate product "Codeium (free)", "Best free tier"; Codeium was renamed Windsurf in 2025 (https://devin.ai/blog/windsurf-rebrand-announcement) | Delete row; also L124, L334
F0408 | HIGH | L98 vs L105, L277 | "Local LLM integration tested with: ... Qwen2.5-Coder 14B, Deepseek Coder 33B, M3 Max + RTX 4090..." vs "PromptQuorum has not tested Cline with the models in this guide" | Remove testing claim unless real
F0409 | HIGH | L7 | H1 "Cursor vs Continue.dev vs Cody Compared" headlines a discontinued tool; differs from seoTitle | "Cline vs Cursor vs Cody"
F0410 | HIGH | L255 | Tabnine "Free (limited)... Free tier: Yes" and "no chat mode"; free Basic ended 2 April 2025 and Tabnine has chat (https://tabnine.com/blog/scaling-enterprise-ai-why-were-sunsetting-tabnine-basic) | Remove free tier and "no chat"
F0411 | MED | L241 | Internal note: "individual-developer pricing quoted in this section no longer applies" (section quotes only enterprise $59); also "$59/user vs from $8/individual" called "Affordable" | Delete note and claim
F0412 | MED | L301-313, L391 | 10-step setup guide and FAQ "Continue or Cline" still steer readers to discontinued Continue.dev | Rewrite for Cline
F0413 | MED | L302 | "residential gigabit (100 Mbps sustained)"; "Sonnet 4.6 for benchmarks" in a local setup; "CUDA adds model download optimization" (garbled) | Delete methodology block
F0414 | MED | L386 | "Deepseek Coder 33B is strongest" on a page that names Qwen3-Coder 30B as current and Qwen4 as newer (L393) | Drop "strongest"
F0415 | MED | L227 | Cursor cloud models "GPT-5.6 (default)" and "(Pro tier is per-person)", but L12: Pro closed, $8 Plus is Grok only | Update to Plus/Premium
F0416 | MED | L19, L23, L105, L223 | Cline pushed as top pick without saying new sign-ups are closed (joined Replit, only in L12) | Add note to picks and Cline section
F0417 | LOW | L304 | "Ollama ... (Mac, Linux, Windows via WSL2)"; Ollama runs natively on Windows (https://docs.ollama.com/windows) | Remove "via WSL2"

=== PACKET 9 ===

/power-local-llm/local-llm-with-obsidian-2026  (traffic rank 88)
F0418 | HIGH | L397-404, L101, L231, L462 | Table says timings measured with "the earlier Copilot in-plugin vault search", yet columns/text present them as Smart Connections index times with nomic via Ollama (a Pro feature, L230) | Relabel source of numbers or remove
F0419 | MED | L21, L24 | "tested and compared", "All 5 plugins tested"; body shows no plugin testing (unverified - check) | Remove "tested" if not done
F0420 | LOW | L402 | "vault QA retrieval adds ~500 ms" but vault QA is gone (L258) | Delete parenthesis

/local-llms/long-context-local-llms  (traffic rank 89)
F0421 | MED | L630 | Under "24 to 32 GB": Qwen3.8 27B 18 GB + 8 GiB at 128K is about 26.6 GB, does not fit 24 GB and breaks the 2-3 GB spare rule (L625) | "32 GB only", or 32K on 24 GB

/local-llms/local-llm-on-laptop  (traffic rank 91)
F0422 | MED | L302 | "16 GB Mac has about 8 GB left and a 14B model does not fit"; table L498, L504 says "14B tight" | "14B tight"

/smart-home/ikea-matter-ecosystem-guide-2027  (traffic rank 92)
F0423 | HIGH | L104, L126 | False: "no cameras or dedicated energy-monitoring hardware"; "Less of a fit... energy monitoring". IKEA's GRILLPLATS plug (listed L91) tracks energy consumption (https://www.ikea.com/us/en/p/grillplats-plug-smart-70624740/) | say GRILLPLATS does energy monitoring; drop it from the "not offered" claims

/prompt-bites/best-ssd-fast-model-loading  (traffic rank 94)
F0424 | LOW | L41 | "7-10x faster than a SATA SSD" does not match own figures (7,450 vs ~550 MB/s = ~13x; table 2-4 s vs 15-25 s = ~4-12x) | "several times to over 10x faster"
F0425 | LOW | L64 | "PCIe 5.0 M.2 slot (Intel 700-series...)": many 700-series boards have no Gen5 M.2 (unverified - check) | "some Intel 700-series boards"

/power-local-llm/krita-ai-diffusion-review  (traffic rank 95)
F0426 | MED | L252 | Invoke AI listed "Freemium / Apache 2.0"; hosted paid service is discontinued (https://app.invoke.ai; https://invoke.ai/pricing shows only free local) | "Free / Apache 2.0"
F0427 | LOW | L256-259 | Forge offered as alternative with no maintenance warning; own Forge review says no update since 31 July 2025 | add "not updated since July 2025"

/power-local-llm/opencode-review  (traffic rank 96)
F0428 | MED | L253, L258 | GPT Engineer presented as a current competitor; repo archived 22 Apr 2026, read-only (https://github.com/AntonOsika/gpt-engineer) | mark archived or remove
F0429 | MED | L131 | config example uses "llama2", an old model unsuited to agent tool calling (L125 is about tool calling) | use a tool-capable model, e.g. qwen3-coder
F0430 | MED | L270 (also L144) | "How do I install" gives only v1 (opencode-ai) commands while page says v2 is current (L138) | give v2 command first, label v1
F0431 | LOW | L189 | garbled: "The two quick-install rows marked as plain commands install the v1 line" | "The first two quick-install rows (shell, npm) install v1"
F0432 | LOW | L256 | Cline entry omits that Cline joined Replit (16 Dec 2026) | add note

/smart-home/best-smart-home-hubs-2027  (traffic rank 98)
F0433 | MED | L556, L381, L326 | Thread border router named only for Homey Pro and DIRIGERA; Aqara M3 is one too (https://www.the-ambient.com/news/aqara-hub-m3-matter-controller-and-thread-border-router-available-now/; page's own table L134 "Matter controller + Thread") | add Aqara Hub M3
F0434 | MED | L445 | "$150-250: HA Green or Hubitat C-8 Pro - one hub, no radios/sensors yet"; Hubitat has Zigbee and Z-Wave built in (L227) | "no sensors yet (HA Green also needs a dongle)"
F0435 | LOW | L186 | garbled: local-LLM automations "on the same hub hardware if you scale up to a more capable box later" | "on a more capable box later"
F0436 | LOW | L435 | garbled: "once you scale ambitions up or down" | delete the clause

/local-llms/best-local-rag-tools  (traffic rank 99)
F0437 | MED | L18-20 | "10 Open-Source Options/tools" includes Open WebUI, whose licence adds a branding restriction (L100, L297), so not OSI open source | "open-source and source-available"
F0438 | LOW | L233, L242 | setup code pulls old llama3.1 | use a current model

/power-local-llm/draw-things-hands-on-test  (traffic rank 101)
F0439 | MED | L155, L880, L1387 | internal notes visible: "Scores are proposals ... the tester's to confirm", "Raw notes PDF: to be added" | confirm scores; remove placeholders (hands-on-tests/data/draw-things.json)
F0440 | MED | L93-95 | publishes internal Search Console ranking ("scope of the ranking not recorded") | delete "Why tested" row

=== PACKET 10 ===

/local-llms/best-laptops-local-llm  (traffic rank 102)
F0441 | HIGH | L126, L236 | caption says laptops "tested with Ollama and LM Studio" and sources cite unlinked "benchmarks on MacBook Pro M5 Pro and RTX 5080", but L104/L139 say PromptQuorum has not tested them | remove "tested" and the unsourced benchmark line, or link the real source
F0442 | LOW | L12, L124 | "no commission links on this page" while affiliatePage/affiliateDisclosure are true with Amazon links (rendered banner may contradict; unverified - check) | align flags and text
F0443 | LOW | L86 | garbled: "best price-per-dollar entry point" | "cheapest entry point"

/power-local-llm/ultimate-vocal-remover-review  (traffic rank 103)
F0444 | LOW | L55 | Bullet "macOS 12 or newer" but table L147: Apple Silicon needs 13.4+ | "macOS 12+ (Intel), 13.4+ (Apple Silicon)"

/local-llms/lm-studio-advanced-features  (traffic rank 104)
F0445 | MED | L210 | Outdated: "llama.cpp engine, with MLX support announced"; MLX parallel requests shipped in 0.4.2 (https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.2) | say llama.cpp and MLX (text-only) support it; also L158, L264/L110
F0446 | MED | L242 | "In Power User mode or higher": 0.4.0 replaced the modes with Developer Mode (https://lmstudio.ai/blog/0.4.0) | "With Developer Mode on (Settings > Developer)"

/power-local-llm/best-local-models-tool-calling-2026  (traffic rank 105)
F0447 | HIGH | L21, L56, L192, L429 | "Gemma 4 27B" - no such size (E2B, E4B, 12B, 26B A4B, 31B: https://ai.google.dev/gemma/docs/core/model_card_4); tests/VRAM figures attached to it | verify which model was run, rename, re-check VRAM (file best-local-models-tool-calling.ts)
F0448 | HIGH | L56, L193 | "GLM-4.7 32B" - the small model is GLM-4.7-Flash 30B-A3B (https://huggingface.co/zai-org/GLM-4.7-Flash); a 32B GLM-4.7 is unverified - check | name exact model tested
F0449 | HIGH | L344 (also L429, L354) vs L161 | says sub-7B models were run in "PromptQuorum's own tests"; method lists ~3,000 calls across only the 5 big models | document that test or remove claim
F0450 | MED | L43, L247, L295, L297, L455 | Continue.dev presented as current; it is discontinued | remove/mark discontinued
F0451 | MED | L366 | sqlite, puppeteer, github listed as current reference servers in modelcontextprotocol/servers; they are archived (https://github.com/modelcontextprotocol/servers) | link servers-archived
F0452 | MED | L301 vs L159 | all five "handle all four formats" incl. Aider, but test setup is Cline + Goose only | limit claim to tested formats
F0453 | MED | L429 vs L192 | "On a 16 GB machine, start with Gemma 4 27B" needing ~16 GB VRAM and "fits 24 GB / 32 GB unified" | recommend a smaller model for 16 GB

/power-local-llm/off-grid-ai-review  (traffic rank 106)
F0454 | HIGH | L247 | Wrong table row: Enclave AI "iOS/Android ... Mobile-only", "Free"; it is Apple-only (iPhone, iPad, Mac, Vision) with in-app purchases (https://apps.apple.com/us/app/enclave-local-ai-assistant/id6476614556) | "iPhone/iPad/Mac", "Free (IAP)"; fix L297/L311/L341 "mobile" wording

/prompt-bites/best-ollama-models-cpu-only  (traffic rank 107)
F0455 | LOW | L48 | "too slow for interactive chat" (also L55) contradicts same page's 19-35 tok/s small models (L46) | "7B and larger are slow for chat; 0.6-1B models are usable"

/smart-home/gmktec-g3-plus-local-ai-review  (traffic rank 111)
F0456 | MED | L183 | "Official list price $329.99 ... G3 Plus (lower list price)": $329.99 is a sale price; regular list $439.99 is above EQ14's $389. Same at L120, L144, L174, L187 | call it sale price; say regular $439.99 is higher than EQ14 $389
F0457 | LOW | L182 | Row "Idle power" shows "6 W TDP", while page says idle is 9-14 W (L209) | relabel "CPU TDP" or give idle watts

/power-local-llm/swerve-ai-review  (traffic rank 112)
F0458 | MED | L226 | "Only the two latest releases list specific changes" and L225 history ends "October 23", but latest 1.36.0 (Dec 24) note is only "Bug fixes and performance improvements" (L324) | update release count/dates; say 1.32.0 and 1.33.0 listed specific changes
F0459 | LOW | L324 | "The last upstream update is under a month old" (garbled template wording for a closed app) | "The latest update is recent"

/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm-2026  (traffic rank 113)
F0460 | MED | L245 | Self-contradiction: "At 8 hours a day ... running continuously at those maximums" | "running at those maximums 8 hours a day"
F0461 | LOW | L152 | Heading "Tokens Per Second by Model" but only one model (Llama 2 7B) has speeds | "7B Benchmark: Tokens Per Second by Chip"

/local-llms/how-much-unified-memory-for-local-llm  (traffic rank 114)
F0462 | LOW | L190 | Empty example fragment: "Example: 36GB vs 64GB (see ... speed estimates) — see Apple's current configurator" gives no comparison | Delete bullet or state the difference

=== PACKET 11 ===

/prompt-engineering/5-building-blocks-every-prompt-needs  (traffic rank 115)
F0463 | MED | L18,L153 vs L77,L187,L412 | "Every effective AI prompt needs five building blocks... miss any one" contradicts FAQ "Do I really need all 5 blocks...? No" and "Minimum viable prompt: Task + Output Format" | Soften intro/definition to "complete prompts use five blocks"
F0464 | MED | L358 | CO-STAR column "Examples (optional)": CO-STAR has no Examples field (Context, Objective, Style, Tone, Audience, Response) https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/ | Put "no dedicated field"
F0465 | LOW | L327 | "see Comparing Open-Source Models." has no link | Add link or delete sentence
F0466 | LOW | L394 | "Anthropic's Console" links to docs.anthropic.com | Link the console

/power-local-llm/lemonade-review  (traffic rank 116)
F0467 | HIGH | L28 | Garbled lead: "Lemonade is the only one of the three engines it ships (...) that can accelerate inference on ... NPU" | "FastFlowLM is the engine that uses the NPU" (see next row)
F0468 | MED | L28,L68,L98,L190 | "Only NPU-accelerated inference, via the FastFlowLM backend"; README also lists NPU engines ryzenai-llm and whispercpp https://github.com/lemonade-sdk/lemonade | List all NPU paths, drop "three engines"
F0469 | MED | L38,L70,L110,L193 | "pip install lemonade-sdk": PyPI package is at 9.1.4 with port 8000, while app is 2026.50.x on port 13305; README lists no pip route https://pypi.org/project/lemonade-sdk/ | Remove pip path
F0470 | LOW | L38,L103,L193 | "All four paths" / bullet omit macOS PKG, which table L109 lists | Say five, add macOS
F0471 | LOW | L28,L39,L71,L195 | "5,700 GitHub stars and 497 forks"; repo showed 6.2k / 567 (copy of 15 Nov) https://github.com/lemonade-sdk/lemonade | Update

/local-llms/gmktec-evo-x2-local-ai-workstation  (traffic rank 117)
F0472 | MED | L39 | "it suits 100B-class local use within the warranty terms GMKtec lists" is garbled, unsupported (no speed/model test; includes 64 GB) | "128 GB can hold 100B-class quantized models; speed untested"
F0473 | LOW | L212 vs L9 | Schema dateModified 2026-11-14, page 2026-12-13 | Align

/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay  (traffic rank 118)
F0474 | MED | L313,L322 vs L304,L91,L55 | "I am unsure | Try RisuAI first" vs "Default if unsure: SillyTavern" | Pick one default
F0475 | LOW | L197 | "the agent chooses which persona is active per chat" (garbled) | "the user chooses"
F0476 | LOW | L267 | Mistral Large is "the long-context pick... 128K"; Llama 3.3 also has 128K https://ollama.com/library/llama3.3 ; Large is also not consumer hardware | Drop "long-context pick"
F0477 | LOW | L263 vs L261 | "~42 GB VRAM" while file is "about 43 GB" | Say 45+ GB
F0478 | LOW | L120,L122 vs L113,L286 | "hands-on use of all three" on May 2026 builds; newer versions quoted, Agnai telemetry judged from README - unverified - check | Date the test

/local-llms/local-llms-with-vscode-cursor  (traffic rank 119)
F0479 | HIGH | L13,L19,L44-L61,L125,L130 vs L18 | Intro says "Continue.dev is discontinued", yet lead, meta, setup guide, FAQ and schema recommend it | Rebuild around Cline; update meta and schema
F0480 | HIGH | L14,L17,L29,L66-L70 | "Cursor" throughout; renamed Grok Build (30 Nov 2026, known fact, no URL checked) | "Grok Build (formerly Cursor)"
F0481 | HIGH | L45,L70,L123,L197 | "base URL http://localhost:11434/v1", "code never leaving your machine": Cursor sends requests from its cloud, localhost fails https://dev.to/orchidfiles/why-localhost-doesnt-work-as-openai-base-url-in-cursor-and-how-to-fix-it-589e ; Tab stays on Cursor models https://dev.to/jovan_chan_9500711396d4e6/cursor-ollama-and-lm-studio-in-2026-use-local-models-for-chat-and-cmdk-and-keep-tab-2pgb | State tunnel requirement, no local Tab, code passes Cursor servers
F0482 | HIGH | L50,L81 | "Mistral Small ... 4.5 GB" VRAM; it is 24B, 14 GB https://ollama.com/library/mistral-small | Remove row/recommendation or use Mistral 7B with sourced score
F0483 | MED | L51 vs L94-L95 | "2-5 second latency on consumer GPUs with 7B" but table 0.3-1.5 s | Reconcile
F0484 | LOW | L70,L139,L152 | "cursor.sh" (old domain, unverified - check); "Windsurf" now Devin Desktop | Update
F0485 | LOW | L166 vs L16 | Schema dateModified 10-17, page 12-11 | Align

/power-local-llm/openmausbot-review  (traffic rank 120)
F0486 | MED | L88,L104,L292,L412 vs L393 | "version 0.1.155 ... 13 November" while FAQ says latest is v0.1.201 (10 Dec) | Update the body

/local-llms/best-arabic-local-llms-2026  (traffic rank 121)
F0487 | MED | L326 | Schema url ".../best-arabic-local-llms" lacks "-2026"; fetch of it returned a client error (check) | Use the page URL

/prompt-bites/mac-mini-m4-local-llm  (traffic rank 122)
F0488 | LOW | L206 vs L202 | "the full memory amount is available to load a model" vs "only about 8GB is left" of 16GB | Say memory is shared with macOS and GPU limit

/balcony-solar/best-balcony-solar-kits-2026  (traffic rank 123)
F0489 | MED | L37 | "$1,499 read on 23 December 2026 (restock then listed as March 2027)... no restock date read on 23 December 2026" contradicts itself | Attribute March 2027 to 20 Nov
F0490 | LOW | L118,L200 | EcoFlow priceRange/schema "$1,399" though latest read is $1,499 | Use $1,499

/smart-home/local-whisper-home-assistant  (traffic rank 126)
F0491 | LOW | L283 | Off-topic FAQ on a Whisper page, will go stale: "latest release of Home Assistant on GitHub is 2026.12.2" (currency unverified - check) | delete this FAQ

=== PACKET 12 ===

/power-local-llm/exo-review  (traffic rank 127)
F0492 | LOW | L239,L79 | "a Mac and a Linux machine do not join each other" vs TL;DR "pools multiple Apple Silicon Macs — and ... Linux machines — into a single ... cluster" (also lead L44 area) | say Macs cluster with Macs, Linux with Linux
F0493 | LOW | L152 | "Linux CUDA and CPU support both listed under ... Planned — Tier 1" vs "Linux currently runs on CPU only" (CPU already shipped) | say only CUDA is planned; re-check PLATFORMS.md (unverified - check)
F0494 | LOW | L262 | Garbled: llama.cpp RPC is "the closest same-project alternative to exo's clustering" | "closest llama.cpp alternative"

/power-local-llm/open-llm-vtuber-review  (traffic rank 128)
F0495 | LOW | L309 | Alternatives table offers "Backyard AI (shut down)" priced "Freemium" as a current option | remove the row

/power-local-llm/backyard-ai-review-local-roleplay  (traffic rank 129)
F0496 | HIGH | L214,L225 | Product is shut down ("Do not choose it", L21) but platform table says "Free installer from backyard.ai"; Mobile row "requires a Backyard Cloud plan" in present tense | rewrite in past tense, drop installer claim
F0497 | HIGH | L275,L277 | "Who Should Use Backyard AI" still recommends new users: "easiest on-ramp into local character chat covered on this site"; contradicts "Do not choose it" | delete the section, replace with alternatives
F0498 | MED | L18,L19 | Title/SEO title ("Local Roleplay & Character Chat") give no hint the product is shut down | "Backyard AI Shut Down: What Happened + Alternatives"
F0499 | MED | L33,L120,L204 | Live CTA "Visit Backyard AI official site" plus "Verify current model list ... before committing to a hardware purchase" and "confirm current tiers before subscribing" | remove CTA and buying/subscribing advice
F0500 | MED | L85,L87,L175 | TL;DR and pricing in present tense: "Local mode is free", "Optional Backyard Cloud tiers ... add hosted inference", "local mode covers chat for free indefinitely" | past tense
F0501 | MED | L318,L88 | 70B needs "around 42 GB VRAM at Q4_K_M — or 36 GB+ unified memory" (36 is below 42); TL;DR says largest models want "24 GB+ VRAM" | 48 GB+ for 70B

/prompt-bites/best-mini-pc-for-local-llm  (traffic rank 130)
F0502 | MED | L29,L69 | "Best mini PC" picks lead with the Mac mini M4, which the page itself says was superseded by M6/M5 Pro (Aug 2026); no new model in the three picks or table | add M6 row, or label M4 "used/remaining stock"
F0503 | LOW | L79 | "full guide to hardware selection" links to the "best Ollama frontend overview" (software page) | link /local-llms/best-mini-pcs-local-llm

/power-local-llm/web-search-mcp-review  (traffic rank 131)
F0504 | LOW | L72 | Internal note: "This directory entry lists it as a companion tool ... under agent-frameworks / tool-use servers" | delete the bullet
F0505 | LOW | L90 | "the model name \"web-search-mcp\" is reused" (not a model) | "the project name"

/local-llms/gpu-vs-cpu-vs-apple-silicon  (traffic rank 132)
F0506 | HIGH | L19,L23,L45,L156,L158 | Headline claim "M5 Pro ... runs 30B+ models ... at 40–60 tok/s" (intro, lead, quick answer, bullets incl. translations, TL;DR, meta-visible) but own table/body/FAQ give 20–30 tok/s on 30B; 40–60 is the 8B figure | change to 20–30 tok/s on 30B everywhere
F0507 | HIGH | L45,L170,L193,L286,L307 | False: RTX 5090 32GB "can't run 30B+", "No RTX 50-series card fits 30B ... requires 20+ GB VRAM", "24–32 GB is needed ... no single consumer GPU fully fits 30B". 32 GB exceeds 20 GB; 30B Q4 is ~18 GB | 5090 fits 30B Q4; redo table cell, verdict, FAQ, JSON-LD
F0508 | HIGH | L289,L331 | "RTX 5070 delivers 70 tok/s on 8B — 80% of the speed at 30% of the cost"; own numbers 70/175 = 40% (also JSON-LD) | 40% of the speed
F0509 | HIGH | L243 | "M5 Max at 460–614 GB/s matches or exceeds RTX 5080 on bandwidth"; own table: 5080 = 960 GB/s | "is below RTX 5080 but has far more memory"
F0510 | HIGH | L176,L202,L236 | "Mac mini M5 base (16–32 GB, 200 GB/s) $599+": M5 is 153 GB/s (https://www.apple.com/newsroom/2025/10/apple-unleashes-m5-the-next-big-leap-in-ai-performance-for-apple-silicon/); current Mac minis are M6 from $899 / M5 Pro (https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/, cited on the mini PC page) | replace with M6 mini or label as MacBook M5
F0511 | HIGH | L159,L45 | RTX 5090 priced "$2,000" throughout; Dec 2026 new price reported about $7,289 (https://originalpricing.com/gpu-prices/); cost-per-tok/s and "winner" rest on it | label $1,999 as launch MSRP, give street price, recompute the cost table
F0512 | MED | L161,L175,L276 | M5 Max "~$3,199+" (and 128 GB at $3,199): M5 Max MacBook Pro starts $3,599 (https://www.apple.com/newsroom/2026/03/apple-introduces-macbook-pro-with-all-new-m5-pro-and-m5-max/) | $3,599+, more for 128 GB; M5 Pro 64 GB at $2,399 also unverified - check
F0513 | MED | L216 | "Llama 3.2 8B" does not exist: 3.2 is 1B/3B/11B/90B (https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) | "Llama 3.1 8B"
F0514 | MED | L194 | Arithmetic: (450−25 W) x 8 h x 30 = 102 kWh x $0.35 = ~$36, not "~$55/month" | ~$36/month
F0515 | MED | L254,L288,L335,L402 | 25 W x 8 h x $0.15: ~$11/year, ~$0.90/month, not "$14/year" or "$1.10/month" (JSON-LD too) | $11/year, $0.90/month; 5090 ~$16/month
F0516 | MED | L245 | "4× faster than DDR4": own figures 89/51 = 1.7× | "1.7× faster"
F0517 | MED | L367 | Source "Apple M3 Performance" (2023 M3 release) cited for "M5 Max ... inference performance" | link the M5 Pro/Max release
F0518 | MED | L20,L327 | Meta promises "real speed comparisons" and FAQ says "real throughput numbers", but no measurement or benchmark source is given for the tok/s | say estimates or cite sources
F0519 | LOW | L217,L244 | "5–8 tok/s ... 5–8 seconds per response" (a 200-token reply takes 25–40 s); M5 Pro "half the cost of M5 Max" (own prices: 75%) | fix both
F0520 | LOW | L380,L22 | Schema dateModified 2026-06-19 vs page 2026-12-11 | align

/power-local-llm/deepseek-vs-qwen-local-comparison-2026  (traffic rank 134)
F0521 | HIGH | L152,168,184 (also L33,38,126,211,278,294,372) | wrong MATH-500 for distills: page 88/90/94; DeepSeek model card says 7B 92.8, 14B 93.9, 32B 94.3 | update table, lead, FAQ, schema, hero/SVG (source https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B)
F0522 | HIGH | L293, L364 | "distilled models are built on Qwen3 weights"; they are built on Qwen2.5 (8B/70B on Llama) | say Qwen2.5 (same source)
F0523 | HIGH | L127,41,279 vs L33,177 | 91.5% HumanEval given to Qwen2.5-Coder 32B and also to base Qwen3 32B (table, lead, L224) | confirm which model scored it; fix the other (unverified - check)
F0524 | HIGH | L220 | "Qwen3 is Alibaba's October 2025 release" | April 2025 (https://qwenlm.github.io/blog/qwen3/)
F0525 | MED | L220 vs L296 | body calls Qwen3.6 the newest generation; FAQ says Qwen4-35B-A3B released 4 Dec 2026 (confirmed https://pandaily.com/qwen4-35b-a3b-open-weights) | update L220; add the FAQ to JSON-LD (L334-383 lacks it)
F0526 | MED | L247-248 | M3 Pro 36 GB "32B uses swap / N/A" though 32B needs 20.5 GB | 32B fits; correct row
F0527 | MED | L154 (measured on RTX 4090, L137) vs L267 | 7B speed 50-80 tok/s vs 100-150 tok/s on same GPU | reconcile
F0528 | LOW | L16,40,116,222,291 | "both 7B models" but Qwen3 has 8B, no 7B | say 7B/8B
F0529 | LOW | L196-197 | "8 GB VRAM (RTX 3060)", "12 GB (RTX 3080)": those cards are usually 12 GB and 10 GB | use RTX 4060 / RTX 4070

/power-local-llm/best-tts-for-ollama  (traffic rank 135)
F0530 | LOW | L232,236 | retired Chatterbox still "Best for voice cloning, commercial"; table L208-214 and FAQ L219ff omit retirement in places | demote it or flag in table (retirement confirmed https://raw.githubusercontent.com/resemble-ai/chatterbox/master/README.md)
F0531 | LOW | L61 | updatedDate "2026-09-11" on box describing 24 Oct 2026 feature | set 2026-12

/power-local-llm/ai-file-sorter-review  (traffic rank 137)
F0532 | HIGH | L287 vs L35,98,121 | FAQ: latest is 2.1.2 (8 Dec 2026); lead/TL;DR/note: latest v1.9.2 (14 Aug 2026), also "OCR/duplicates planned" may be outdated | check releases, align (which is right: unverified - check; CHANGELOG copy of 6 Oct tops at 1.9.2 https://raw.githubusercontent.com/hyperfield/ai-file-sorter/main/CHANGELOG.md)
F0533 | LOW | L253 vs L257-259 | "two other local ... tools" but table lists three | say three

/prompt-bites/best-local-llm-benchmarking-tool  (traffic rank 140)
F0534 | HIGH | L78, L87, L95 | markdown link inside href: href="[github.com/...](https://...)"; renderer (mdLinksToHtml, PromptBitesPostClient.tsx L259/348) nests an <a> inside href, giving broken links and visible junk | use plain URL in href (check other locales too)

=== PACKET 13 ===

/smart-home/minisforum-um890-pro-local-ai-review  (traffic rank 142)
F0535 | LOW | L35,40,105 | price range "from $439.90 to $823.90" though 64 GB SKU lists $999.90 (L140) | say up to $999.90
F0536 | LOW | L181 | "a SATA SSD works fine" but machine has only M.2 PCIe slots (L132) | drop SATA remark

/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark  (traffic rank 144)
F0537 | MED | L296 (vs L120, L116) | "192 GB at 256 GB/s for the PRO 495", but L120 says ~273 GB/s by arithmetic at 8533 MT/s | use ~273 GB/s (Framework figure)
F0538 | LOW | L133 | "for one batch only", then "batches 1 and 2 as shipped and a December batch 3" | "one initial batch; later batches followed"

/power-local-llm/local-whisper-stt-comparison  (traffic rank 146)
F0539 | HIGH | L380 (also L746) | whisper.cpp CPU large-v3 "~15x real-time", same as CUDA (L370) and 7.5x faster-whisper CPU; source https://www.x2q.net/post/whisper-backend-shootout/ prints it (turbo CPU 39x vs CUDA 40x), so that run probably used the GPU (inference); L746 other test is ~1.3x on CPU | remove the row/checkmark or mark as suspect; fix L746
F0540 | MED | L714 (vs L727) | "8 GB RAM is tight for large-v3 (float32 needs roughly 10 GB)" but L727 says whisper.cpp large needs ~3.9 GB | say large fits in 8 GB with whisper.cpp
F0541 | LOW | L714 | "1049 MB vs 1477 MB at int8": whisper.cpp figure is fp32, small model (L476-485) | "fp32 vs int8, small model"
F0542 | LOW | L208 | distil-large-v3 "at medium-model speed" but it is 6.3x large, medium ~2x (L179, L193) | "much faster than medium"

/power-local-llm/local-ai-agents-with-mcp  (traffic rank 147)
F0543 | HIGH | L67, L70, L103, L124, L186, L198, L219, L353, L451 | Continue.dev (discontinued) recommended as current client | remove or mark discontinued
F0544 | LOW | L127, L243 | filesystem server "current version 2.5.0"; npm now 2.6.0 (2026-12-25), https://registry.npmjs.org/@modelcontextprotocol/server-filesystem | update or say "2.5.0 and later"
F0545 | LOW | L448 (vs L375, L516) | link ".../best-local-models-tool-calling-2026" differs from ".../best-local-models-tool-calling" (unverified - check which resolves) | use one slug

/local-llms/framework-desktop-local-ai-workstation  (traffic rank 148)
F0546 | LOW | L87, L131 (vs L126-127) | "one batch"/"one initial batch" next to batches 1, 2 and 3 | "one initial batch, later batches added"
F0547 | LOW | L216 | "more than the top Strix Halo configuration" but the PRO 495 is itself called Strix Halo on the comparison page (L116 there) | "than the Ryzen AI Max+ 395"

/power-local-llm/local-ai-workstation-build-guide  (traffic rank 149)
F0548 | MED | L219 (vs L212, L224, L266) | "if you already want 14B or larger models, start at the mid build", but budget card fits 14B and both builds fit the same models | "larger than 14B needs more than 16 GB; mid build only adds speed"
F0549 | LOW | L99, L254 | "larger 22B-33B models need lower quantization or partial offload": by the page's own rule (L113) 22B Q4 is ~15-17 GB, borderline, not the same as 33B | treat 22B separately
F0550 | LOW | L335 | visible working "(4,500 / 1,999 = 2.25x; ...)" reads as an internal note | "more than double MSRP"
F0551 | LOW | L30-31 (vs L116) | affiliateDisclosure/affiliatePage true while text says no affiliate programme (unverified - check whether a disclosure banner renders) | set false if it does
F0552 | LOW | L64-67 | builds use RTX 4060 Ti / 4070 Ti Super with no word on production status (unverified - check) | note availability

/local-llms/ollama-on-mac-apple-silicon-setup-2026  (traffic rank 150)
F0553 | HIGH | L94 | "OLLAMA_MAX_LOADED_MODELS ... Default: 1"; default is 3 x GPUs, or 3 for CPU, https://docs.ollama.com/faq | correct the default
F0554 | HIGH | L23, L35, L62-64 | brew install, then pull/run with no server start; the Homebrew formula needs "brew services start ollama" or "ollama serve", https://github.com/Homebrew/homebrew-core/blob/master/Formula/o/ollama.rb | add the start step
F0555 | MED | L96, L102 | "Whisper STT + Llama + LLaVA ... keep all loaded" in Ollama; Ollama does not run Whisper STT this way (unverified - check) and L103 code loads only two; L96 is garbled | remove Whisper
F0556 | MED | L120, L123 | "OpenAI-compatible ... base_url=http://localhost:11434", needs /v1 (https://docs.ollama.com/api/openai-compatibility); examples use native /api/chat | add /v1
F0557 | MED | L95 | "set num_gpu_layers in Modelfile": Ollama parameter is num_gpu (unverified - check) | fix name
F0558 | MED | L74, L142 | "--verbose" said to show ggml_metal_init; it prints timings, load lines go to server log (unverified - check) | use "ollama ps" shows 100% GPU
F0559 | MED | L169 (vs L67) | "Ministral 3 8B or Llama 3.1 8B ... About 4GB each" vs ~4.9 GB | give real sizes (Ministral unverified - check)
F0560 | LOW | L144 | "use smaller quantization llama3.1:8b-q4_K_M": default tag is already q4_K_M (per the 4 GB page L134) | suggest a smaller model
F0561 | LOW | L22 | CTA compares with "GPT-4" (outdated) | update model names

/smart-home/local-ai-security-camera  (traffic rank 151)
F0562 | LOW | L18, L136 | meta promises "best cameras" but section names no models; link slug says 2027, L221 label says 2026 | name picks or drop "best cameras"; align year
F0563 | LOW | L206 (also L258) | "documentation recommends the lighter container runtime": unclear which | name the runtime

/prompt-bites/best-local-llm-document-summarization  (traffic rank 153)
F0564 | MED | L130 | Gemma 4 E4B (6.6-9.5 GB) offered for "8 GB-class machines" | say 12 GB+, or use the 6.1 GB qat tag (https://ollama.com/library/gemma4/tags)

/local-llms/apple-silicon-vs-nvidia-gpu-local-llm  (traffic rank 154)
F0565 | MED | L18 | meta promises "M5 Max vs RTX 4090 and RTX 5090: speed, cost, power"; page has no 5090 speed, cost or power data (only FAQ L325 on VRAM) | drop 5090 from meta or add the data
F0566 | LOW | L69 | NVIDIA "capped at 24GB, so anything bigger requires multiple expensive GPUs"; L325 gives RTX 5090 32GB | say "RTX 4090 is capped at 24GB"

=== PACKET 14 ===

/power-local-llm/easiest-local-ai-app-windows-mac-linux  (traffic rank 155)
F0567 | LOW | L19 | seoTitle "LM Studio on Apple Silicon" is narrower than the H1/content (Windows, Mac, Linux) | "Easiest Local AI App: Windows, Mac, Linux (2026)"

/local-llms/best-budget-gpus-local-llm  (traffic rank 158)
F0568 | HIGH | L81 | TLDR: "Skip if: You want 70B models, Llama 4 Scout (needs ~55 GB), or 13B at Q8 — you need 24GB+ (RTX 4090)"; a 24GB 4090 cannot hold 70B (~42GB) or Scout (~55GB), and L180/L217 point to 16GB for more than 12GB | "13B at Q8: 16GB+. 70B or Scout: 48-64GB+ (multi-GPU or unified memory)"
F0569 | LOW | L89 | "Larger models will not fit and will run slowly" (self-contradictory) | "will not fit fully and run slowly with CPU offload"

/prompt-bites/best-gpu-local-llm-japan-price  (traffic rank 159)
F0570 | HIGH | L285 | says eGPU with RTX 3060/4060 Ti works on a MacBook at ~80% speed; Apple requires an Intel Mac for eGPU and NVIDIA has no current macOS driver (https://support.apple.com/en-us/102363); contradicts /apple-silicon-vs-nvidia L317 | answer "No on Apple Silicon"; check the linked eGPU guide
F0571 | HIGH | L41-44 | quick answer "¥40K new / ¥25K used", "¥65K/¥50K", "5060 Ti (~¥90K)", garbled "RX 7800 XT (~¥30Ks)" vs table/lead ¥45K/¥27K, ¥72K/¥55K, ~¥100K, ~¥54K (L126-141, L24); de/fr/ja/zh bullets L53-88 also say 3090 ¥90K vs ¥130-180K | align all to the table
F0572 | MED | L277 | RX 7800 XT on Windows is "Vulkan... requires a manual setup step"; Ollama lists it for ROCm on Windows (https://docs.ollama.com/gpu) | "ROCm on Linux and Windows"
F0573 | MED | L153 | 3060 12GB "Skip if: you need to run 13B+"; L273 and /best-budget-gpus say 12GB runs 12B-14B | "Skip if you need more than 14B"
F0574 | MED | L98 | RTX 3060 7B "20-25 tok/s"; /best-budget-gpus L128 cites 75.6 tok/s for Llama 2 7B Q4_0 (https://github.com/ggml-org/llama.cpp/discussions/15013), unverified - check (also L27, L39, L111, L269) | cite a source or align
F0575 | MED | L34 | "Japan GPU prices run 15-20% above US", yet used 3060 ¥27,000 looks far below the US $310-350 on /best-budget-gpus; unverified - check | recheck Japan used price or qualify the claim
F0576 | MED | L235 | budget matrix "Over ¥70,000 → RX 7800 XT new or RTX 3090 used" (3090 is ¥130-180K) omits the recommended 5060 Ti ~¥100K | add 5060 Ti; 3090 only from ¥130K
F0577 | LOW | L101 | "340W TDP draws ~¥2,604/month": ¥2,604 is the 350W figure (L233) | use 350W (also L43, L166)

/prompt-engineering/context-windows-explained-why-ai-forgets  (traffic rank 160)
F0578 | LOW | L175 | first-party test uses older "GPT-5.6 and Claude Opus 5" while page leads with GPT-6 / Opus 5.5 | date the test
F0579 | LOW | L200 | T5 paper (Raffel 2020) cited as "foundational research on context window effects" - it is a transfer-learning study; unverified - check | remove or redescribe
F0580 | LOW | L178 | "for an 7B–8B-class model" | "for a 7B–8B-class model"

/prompt-bites/best-mini-pc-for-ollama-server-always-on  (traffic rank 161)
F0581 | LOW | L61 | UM890 Pro "under load: ~35–45 W" vs "25–45 W" at L24/L27/L29 | use one range

/smart-home/best-local-security-cameras-2027  (traffic rank 165)
F0582 | MED | L121 | "RTSP + ONVIF confirmed on every current model" (also L41, L108) vs L109/L157/L171 "verify ONVIF" for OMVI 3i and L150 "essentially every" | say "on current PoE/Wi-Fi models; verify ONVIF on OMVI 3i"
F0583 | MED | L143 | Aqara G5 Pro defined as Level 2 (open streaming "missing or limited") while L259 gives "Level 4 for RTSP" and L113 says RTSP works | use one rating and state it in both places
F0584 | LOW | L24 | title/H1 say 2026 while URL (L2) and keyword (L41) say 2027; year ends in days | move title to 2027 after re-checking prices (prices dated Aug 2026, L219)

/smart-home/smart-home-protocols-explained  (traffic rank 166)
F0585 | MED | L65 | "Matter is a standard that runs over them" - "them" includes Zigbee and Z-Wave; contradicts L33/L134 (Thread, Wi-Fi, Ethernet) | "runs over Thread, Wi-Fi and Ethernet; bridges can add Zigbee/Z-Wave"

/power-local-llm/open-generative-ai-review  (traffic rank 167)
F0586 | MED | L207 | internal note visible: "The HQ flag on the directory tile reflects the operator..." | delete sentence
F0587 | LOW | L196 | heading "What We Could Not Verify" (anchor who-should-not-use) mixes "Not a fit" bullets; TOC L68 | split into "Who Should Not Use It" and "What We Could Not Verify"
F0588 | LOW | L127-128 | table has duplicate rows "Web" and "Website" with same URL | delete "Website" row

/prompt-bites/best-budget-ai-laptop-under-1000  (traffic rank 168)
F0589 | MED | L9 | H1 garbled: "...(Local LLM & ML)?" stray question mark | remove "?"
F0590 | LOW | L57 (also L26, L154) | prices "Checked August 26, 2026", four months old | re-check prices and redate

/local-llms/local-llms-vs-claude-pro  (traffic rank 169)
F0591 | MED | L92 (also L31, L94, L104, L170, L250) | compares "Claude Sonnet 5.5"; Sonnet 5.6 released 2026-12-21 (https://platform.claude.com/docs/en/models/overview) | update to Sonnet 5.6

=== PACKET 15 ===

/power-local-llm/build-local-voice-assistant-2026  (traffic rank 170)
F0592 | HIGH | L187,L195 vs L60,L101,L377 | 1-2 s / 1-1.5 s latency claimed "with Whisper small", but hardware table lists large-v3 for desktop and Mac at those same latencies, and L377 says use small instead of large-v3 | change table STT to Whisper small
F0593 | MED | L289-294, L313-318 vs L416 | says pipeline works on Windows, but script writes to a still-open NamedTemporaryFile (fails on Windows) and uses Linux/Mac whisper path (L272) | close temp file before reuse; note Windows path
F0594 | MED | L257-267 | script imports sounddevice, soundfile, numpy, requests; guide never says to install them (only piper-tts, L244) | add "pip install sounddevice soundfile numpy requests"
F0595 | LOW | L58 vs L412 | "at least 6 GB of GPU VRAM" vs "You want 8 GB or more" | pick one

/prompt-bites/best-vpn-for-ai-development-china-2026  (traffic rank 171)
F0596 | MED | L224-227 | row "Restricted-network feature" gives ExpressVPN "Lightway protocol", but L169 says it is not a restricted-network access feature | cell: "None documented here"
F0597 | MED | L233 | Surfshark platforms "Desktop, mobile" while others list Linux; Surfshark has a Linux app (https://surfshark.com/download/linux) | "Desktop, mobile, Linux"

/power-local-llm/fooocus-review  (traffic rank 172)
F0598 | MED | L56 | "ComfyUI or WebUI Forge - both from the same creator ecosystem": ComfyUI is not lllyasviel's (https://github.com/comfy-org/ComfyUI) | say only Forge is by the same creator
F0599 | MED | L56 vs L61,L64 | banner "No update since 1 December 2025" vs "still receives commits"; main branch last commit Sept 2025 (L102) | "No main-branch commit since September 2025"; drop "still receives commits"
F0600 | LOW | L56 | "quiet for more than three months" - by its own date it is over 12 months | "more than a year"

/local-llms/local-llm-limitations  (traffic rank 173)
F0601 | MED | L233 | names "Claude Opus 5.5" as flagship; Opus 5.6 is current (https://platform.claude.com/docs/en/models/overview) | "Claude Opus 5.6"

/local-llms/mlx-vs-ollama-vs-llama-cpp-mac  (traffic rank 174)
F0602 | MED | L89-90 | speed rows say "See note below" but the table has no note and no page text gives 8B/70B Q4 speeds; intro L12 promises speed benchmarks | replace rows with real figures or delete them
F0603 | LOW | L295 | "llama.cpp 1.1.1"; releases page (stored 3 Dec) shows b-numbers only https://github.com/ggml-org/llama.cpp/releases (unverified - check) | confirm version string

/power-local-llm/translate-books-with-llms-review  (traffic rank 176)
F0604 | MED | L102,L264 | history calls v1.5.10 "most recent tagged release", FAQ says latest is 1.7.2; 1.8.x exists https://newreleases.io/project/github/hydropix/TranslateBooksWithLLMs/release/v1.8.6 | update history, FAQ, stars
F0605 | MED | L215 | internal component name: "existing FeatureAppPost reviews" | "existing reviews"
F0606 | MED | L241-242 | leftover from another article: "Assuming little-coder-style small-model tuning applies here" | remove or rewrite
F0607 | MED | L128,L238 | "a single Ollama instance processes requests sequentially"; it is only the default, OLLAMA_NUM_PARALLEL raises it https://docs.ollama.com/faq | say TBL sends Ollama chunks one at a time

/power-local-llm/macwhisper-review  (traffic rank 177)
F0608 | LOW | L177,L185 | "All three run speech recognition on your own hardware" / "only one of the three", but table has four incl. cloud AquaVoice | "the three local tools"
F0609 | LOW | L160 | "a Apple-only tool" | "an Apple-only"

/local-llms/ollama-vs-lm-studio  (traffic rank 178)
F0610 | HIGH | L243-244,L258,L300,L353 | llama4:scout given as first/"lightweight" model and for 12+ GB VRAM; it is a 67 GB download https://ollama.com/library/llama4:scout | use a small model (e.g. 8B)
F0611 | HIGH | L279 | "Llama 4 Scout on an RTX 4090 generates about 80-100 tokens/second"; 67 GB does not fit 24 GB (same source) | delete figure
F0612 | HIGH | L89-90,L198,L221,L223 | "CLI only", "No GUI", no built-in chat; Ollama has had a desktop app since July 2025 https://ollama.com/blog/new-app | rewrite comparison, table, schema
F0613 | HIGH | L187,L200 vs L42,L210 | "Both tools are free and open-source" vs LM Studio closed source; L199 "Windows and macOS only" vs L41,L226 "Linux (beta)" | fix both bullets
F0614 | HIGH | L23,L36,L40,L208,L278 | "same llama.cpp engine"; site's MLX page says Ollama 0.40 runs supported models on MLX by default https://github.com/ollama/ollama/releases/tag/v0.40.0 ; also "v0.32.0" outdated (MLX page: 0.40.22) | update engine claim and versions
F0615 | MED | L42 | "free for personal use"; free for work too since July 2025 https://lmstudio.ai/blog/free-for-work | "free for home and work"
F0616 | MED | L339 | "high-risk system obligations apply from August 2, 2026 (pending Digital Omnibus)"; adopted, now 2 Dec 2027 / 2 Aug 2028 https://eeas.europa.eu/delegations/chile/artificial-intelligence-council-gives-final-green-light-simplify-and-streamline-rules_en | update
F0617 | MED | L361,L364 vs L214,L350 | "use separate folders", same disk space/same files vs "share GGUF model files" / "both access the same models" (unverified - check whether LM Studio can read Ollama's folder) | state each keeps its own copy
F0618 | MED | L295,L297 | recommends "VS Code + Continue", "Continue.dev vs Cline vs Aider"; Continue.dev discontinued | replace
F0619 | MED | L150,L365 | Cursor "can connect to Ollama's API (localhost:11434)"; renamed Grok Build; localhost access unverified - check | verify or name VS Code only
F0620 | MED | L155-183,L366-369 | RAG and GPU FAQs each appear twice (page and FAQ schema) | delete duplicates
F0621 | MED | L121,L363 | M5 Pro/Max "the first Macs that comfortably run 70B models at Q4"; earlier 64 GB+ Max/Ultra Macs do (unverified - check) | delete "the first"

/local-llms/qwen-vs-llama-vs-mistral  (traffic rank 179)
F0622 | HIGH | L40,L52,L64,L76,L88 | "ollama pull qwen3 / llama4 / mistral" does not fetch the compared Qwen3.8-27B or Mistral Small 3.1; llama4 is 67 GB https://ollama.com/library/llama4 | use qwen3.8 and mistral-small3.1 tags, warn on size
F0623 | MED | L17 | "All three run on consumer hardware via Ollama" vs Scout "needs ~67 GB VRAM" | exclude Scout
F0624 | MED | L193,L220,L455 | Codestral "recommended model for Continue.dev and Cursor"; Continue.dev discontinued, Cursor now Grok Build | name a current FIM client
F0625 | MED | L377-378 | schema headline "Qwen 3 vs Llama 4 vs Mistral Small 24B" differs from title; "Mistral Small 24B + legacy Mistral 24B" garbled | align with title
F0626 | LOW | L256-258 | MMLU column puts Qwen 80.0 (MMLU-redux https://qwenlm.github.io/blog/qwen2.5-llm/) beside Llama MMLU 69.4; not comparable | label MMLU-redux
F0627 | LOW | L409 | "24 GB (gpt-oss:20b / mid-tier), 24 GB (Qwen3.8-27B)"; L243 says gpt-oss runs in 16 GB | "16 GB (gpt-oss:20b)"

/prompt-bites/best-korean-language-models-local  (traffic rank 180)
F0628 | LOW | L50 | "Large workstations only: ... K-EXAONE 2.0" contradicts L100 "aimed at servers, not workstations" | "K-EXAONE needs servers"

=== PACKET 16 ===

/power-local-llm/tonfotos-review  (traffic rank 181)
F0629 | LOW | L160 vs L129 | statistics "collected with your permission" vs Free licence statistics "cannot be switched off" | state Free has them always on

/local-llms/multi-gpu-local-llms  (traffic rank 182)
F0630 | LOW | L50,L56 | vLLM "handle the splitting automatically"/"auto-detect", but L76 requires --tensor-parallel-size | say vLLM needs the flag

/power-local-llm/stable-diffusion-review  (traffic rank 183)
F0631 | LOW | L278,L326 | generative-models said to include SD 3.x; it lists only SDXL/video models https://github.com/Stability-AI/generative-models | link Stability-AI/sd3.5 (unverified - check)

/power-local-llm/searxng-review  (traffic rank 184)
F0632 | LOW | L237 | internal note to readers: "the Windows and macOS entries on the directory tile are inferred" | delete or reword for readers

/power-local-llm/deepseek-vs-qwen-coding-local-2026  (traffic rank 185)
F0633 | HIGH | L366-L447 | "Previous Generation: Qwen2.5-Coder vs DeepSeek-Coder-V2 (History)" table repeats the current-model rows (L375-445); no old model appears; note L438 cites HumanEval "starred value" that does not exist | restore the history table or delete the section
F0634 | HIGH | L26,L443,L451-L460,L508 | Continue.dev presented as current, with setup steps (discontinued); Cursor without Grok Build rename; Cline without Replit move | replace Continue.dev, note renames
F0635 | MED | L133,L542 vs L544 | "current open generations are ... Qwen3.8; ... no Qwen3.8 successor" vs appended "Qwen4-35B-A3B" released 4 Dec | integrate Qwen4 or reword "current"
F0636 | MED | L555-L557 | same 2026-10-20 update-log entry printed three times | keep one
F0637 | MED | L155,L313,L630 | Qwen3.6-35B "24 GB", "No headroom"; Ollama lists 23GB (https://ollama.com/library/qwen3.6/tags) and sibling code-review page says 23 GB | use 23 GB
F0638 | LOW | L124,L133 | latest DeepSeek minor given as "V4.1-Flash-1017"; API now serves V4.1-Flash-1214 (https://api-docs.deepseek.com/quick_start/pricing) | update
F0639 | LOW | L507-L511 | related guides shown as raw paths, not links | make links

/power-local-llm/stableswarmui-review  (traffic rank 186)
F0640 | MED | L326 | "latest release of StableSwarmUI on GitHub is 0.9.8-Beta" (6 Feb 2026) contradicts rename and discontinued old repo | say "SwarmUI"
F0641 | MED | L254,L256 | InvokeAI "No — single-user focus"; InvokeAI has a multi-user mode (https://invoke.ai/features/multi-user-mode/user-guide/) | update row and L286
F0642 | MED | L50,L260,L283,L326 | Fooocus recommended for this Stable Diffusion/FLUX page without saying it is SDXL-only, bug-fix-only LTS (https://github.com/lllyasviel/Fooocus) | add the limitation
F0643 | MED | L97 vs L174,L309,L320 | multi-user handling "experimental", not for public; elsewhere unqualified selling point | add caveat
F0644 | LOW | L219 | SD 3.5 licence "requires registration above certain revenue"; above USD 1M an Enterprise License is needed (https://stability.ai/license) | correct

/local-llms/troubleshooting-local-llm-setup  (traffic rank 187)
F0645 | LOW | L225 | "Windows (cmd)" lookup followed by "kill <PID>", not a cmd command | add taskkill /PID <PID> /F
F0646 | LOW | L167,L331 | llama3.2 and llama3.2:3b called different entries/tags; latest is the 3b (unverified - check) | reword

/prompt-bites/local-llm-raspberry-pi-5  (traffic rank 188)
F0647 | LOW | L98,L235 | CPU figures presented as Pi test; CNX ran them on a CM5 kit (said only at L121) | add "on a Compute Module 5"

/local-llms/sillytavern-review  (traffic rank 189)
F0648 | LOW | L241-L249 | title/table still compare shut-down Backyard AI ("All four target AI roleplay", "Turnkey... less setup") | remove row and from heading

/local-llms/best-local-llms-code-review  (traffic rank 190)
F0649 | HIGH | L405,L411,L417 | HowTo JSON-LD step names garbled: "Install [Ollama](https://ollama", "...as review", "...python review" (cut at first dot) | write clean names, strip markdown also L406
F0650 | HIGH | L206 | "IDE tools such as Cursor and Continue.dev" (discontinued; Cursor now Grok Build) | use Cline etc.
F0651 | MED | L94-L150,L13 | no Qwen3.8-27B, listed with SWE-bench Pro 61.7 on sibling page (https://huggingface.co/Qwen/Qwen3.8-27B); no Qwen4-35B-A3B | add or explain

=== PACKET 17 ===

/power-local-llm/zed-review  (traffic rank 191)
F0652 | MED | L271 vs L25,L45,L78,L255 | source says GPL 3 "without an 'or later' clause"; page says GPL-3.0-or-later | check LICENSE and fix L271 (unverified - check)
F0653 | MED | L219,L284 | Continue.dev listed as competitor/"alternative"; L284 has no discontinued note | remove or mark both
F0654 | MED | L164-L186,L221 | "Cursor" without Grok Build rename | "Grok Build (formerly Cursor)"
F0655 | MED | L222 | "Windsurf ... VS Code-fork-based AI editor" | "Devin Desktop (formerly Windsurf)"
F0656 | LOW | L106,L186,L198 | "fully open source" then "source-available" | say open source

/power-local-llm/hiwaifu-review  (traffic rank 192)
F0657 | LOW | L186 vs L158 | table "18+ rating"; Google Play US is Mature 17+ | "17+/18"

/power-local-llm/local-llm-email-and-calendar-automation  (traffic rank 193)
F0658 | HIGH | L323 vs L106 | says use app password for IMAP in Outlook; L106 says Outlook.com requires OAuth2 and password IMAP fails | drop Outlook from L323
F0659 | MED | L56,L159 vs L163 | "saves drafts locally"/"saving the draft"; script only prints | add save step or say prints
F0660 | LOW | L104,L288 | recommends Qwen3 14B / Phi-4 Mini as "Best" although newer generations exist (unverified - check) | refresh picks
F0661 | LOW | L385 | "Python's email library" said to extract only latest reply; it does not strip quotes | say parse the text yourself

/local-llms/mac-vs-windows-vs-linux-local-llm  (traffic rank 194)
F0662 | MED | L63 | "that option was announced for late October 2026 without a listed price" - date has passed | check Apple for M5 Ultra 512 GB availability/price and restate
F0663 | LOW | L134, L238 | "shipping September 22, 2026" - stale future wording | "shipped/available since"
F0664 | LOW | L108 vs L101 | "Identical features across all three" vs "AMD GPU support differs by operating system" | drop "Identical features"
F0665 | LOW | L196 | related item "NVIDIA CUDA vs AMD ROCm" has no link | link or remove

/power-local-llm/best-local-tts-mac  (traffic rank 195)
F0666 | MED | L224 | "XTTS v2 and Bark ... both currently run CPU-only on any Mac" contradicts L36/L54/L170 (Bark has experimental MPS) | "XTTS v2 is CPU-only; Bark's MPS is partial, Apple Silicon only"
F0667 | MED | L329 | Piper called "permissively licensed"; page says GPL-3.0-or-later (L43, L52) | delete "permissively licensed"

/power-local-llm/loci-ai-review-offline-local-ai  (traffic rank 196)
F0668 | MED | L445 | voice guide "with measured latency and battery data"; that guide labels them estimates (voice-assistant-local-mobile-offline.ts L64-67, L117) | "estimated latency and battery"
F0669 | MED | L297 | "Key limitation" cell for Ollama/LM Studio describes a feature, not a limitation | "You choose and manage models yourself; no phone linking claim without source"
F0670 | LOW | L138 vs L106 | "Web search via DuckDuckGo" vs six providers | list "web search providers"

/local-llms/quantization-levels-comparison  (traffic rank 197)
F0671 | LOW | L102, L206 | "Below 4 bits: Q3_K_M" while table shows 4.00 (L127; README 3.996) | "about 4 bits and below"
F0672 | LOW | L181 vs L488 | F16 ref "against Mistral-7B" vs ItemList "(Llama-3-8B)" | remove "(Llama-3-8B)" from F16

/smart-home/best-hardware-for-local-smart-home  (traffic rank 200)
F0673 | MED | L77, L91, L124, L273 | "Raspberry Pi 5 ~$180-385" omits 1-4 GB boards ($45-85 in Feb 2026, https://www.notebookcheck.net/Raspberry-Pi-5-now-costs-up-to-205-due-to-RAM-crisis.1218213.0.html; current price unverified - check) | "8-16 GB: $180-385; smaller boards cheaper"

PAGES READ WITH NO FINDINGS
/local-llms/run-qwen-locally-guide-2026, /prompt-bites/best-local-llm-32gb-unified-memory-mac, /local-llms/mobile-local-llms, /local-llms/amd-ryzen-ai-halo-local-ai-workstation, /prompt-bites/best-local-llm-apps-android, /local-llms/double-local-llm-speed, /power-local-llm/acdsee-photo-studio-ultimate-review, /prompt-bites/best-local-llm-coding-12gb-vram, /power-local-llm/local-rag-on-your-pdfs-step-by-step, /power-local-llm/stable-diffusion-forge-review, /prompt-bites/best-ollama-models-right-now, /prompt-bites/best-local-llm-for-translation, /power-local-llm/animatediff-video-generation-guide, /prompt-bites/best-local-llm-macbook-air-no-egpu, /local-llms/local-llm-cost-calculator-build-vs-rent-2026, /smart-home/local-smart-home-complete-guide, /power-local-llm/olares-one-local-ai-review, /power-local-llm/best-monitors-ai-development-2026, /power-local-llm/piper-tts-review, /prompt-bites/best-14b-models-coding, /power-local-llm/handy-review, /power-local-llm/local-llm-run-serve-compared, /prompt-bites/best-ollama-models-4gb-vram, /prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference, /local-llms/future-of-local-llms, /power-local-llm/voicestudio-review, /power-local-llm/modly-review, /prompt-bites/best-npu-copilot-pc-local-llm, /local-llms/llamacpp-vs-ollama-vs-vllm, /power-local-llm/goose-review, /smart-home/frigate-nvr-home-assistant-setup, /power-local-llm/librechat-review

LAST STEP: START THE CHECK AUTOMATICALLY (owner instruction)
When all packets are done and docs/audit-2026-12-26/status.md lists every F-number, do not stop and do not wait to be asked.
1. Say: "Step 1 is finished. Starting step 2, the check."
2. Start a fresh subagent with no knowledge of your work. Give it only the instructions below and the two file paths (docs/audit-2026-12-26/handover.md and status.md).
3. If you cannot start a subagent, say so and tell the owner to paste the check file into a new session. Do not check your own work instead.
4. Show the owner the check report unchanged. For items marked PARTLY or NOT FIXED, fix them and have a fresh subagent check those items again.
Do not merge or deploy beyond what the owner's normal process allows.

INSTRUCTIONS FOR THE CHECKING SUBAGENT
Verify every numbered finding against the files in the repo. Do not trust the fixing session's report. Do not fix anything.
1. Count the findings first and write the total down.
2. Work in packets of 10 pages. Append results to docs/audit-2026-12-26/check.md after each packet.
3. Verdict per F-number: FIXED, PARTLY, NOT FIXED, SKIPPED WITH GOOD REASON, or FINDING WAS WRONG (with source).
4. FIXED means: English correct; same change in all 9 languages (en, de, fr, es, pt, ja, zh, ko, ar) including FAQ, JSON-LD and alt text; affected pictures updated or removed; outside facts have a dated source.
5. Search the repo for the old wrong wording quoted in the findings and report every hit.
6. Look for new errors introduced by the fixes.
7. Run the repo checks (model names, registry freshness, app versions, SEO, build) and report the output.
8. Final report: totals per verdict (they must add up to the total), every open item with file and line, which refresh tool rules 7 to 14 are now in docs/PAGE_UPDATER.md, and what you could not verify.
