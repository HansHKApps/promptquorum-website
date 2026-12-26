# Final independent check: F0001-F0673 (26 December 2026)

Checked tree: /Users/hanskuepper/pq-sessions/top200-se2 (content at ecf501b73; a91761260 on top is a docs commit). Compared against the base 89aced113^. No site file was edited; no tsc, build, merge, push or deploy.

## Totals

| Verdict | Count |
|---|---|
| FIXED | 562 |
| PARTLY | 2 |
| NOT FIXED | 8 |
| SKIPPED WITH GOOD REASON | 93 |
| FINDING WAS WRONG | 8 |
| Total | 673 |

Skipped consists of: 68 on held-out pages (owner rule), 14 on protected pages (owner rule), 9 real testing claims (needs owner look), 2 owner decision or no source.

Every id not listed below is FIXED. 'L' values are the handover's line numbers; line numbers in my own reasons refer to the checked tree.

## NOT FIXED (8)

- F0447 | /power-local-llm/best-local-models-tool-calling-2026 | tool calling: unmerged on branch top200-p10-toolcalling. best-local-models-tool-calling.ts L19 ff still says 'Gemma 4 27B' (234 lines, all 9 locales)
- F0448 | /power-local-llm/best-local-models-tool-calling-2026 | tool calling: unmerged. 'GLM-4.7 32B' still in all 9 locales (en L19 ff)
- F0449 | /power-local-llm/best-local-models-tool-calling-2026 | tool calling: unmerged. L344 still says the sub-7B models were run in 'PromptQuorum's own tests' (testing claim: owner look when merging)
- F0450 | /power-local-llm/best-local-models-tool-calling-2026 | tool calling: unmerged. Continue.dev still presented as current (en L43 and every locale)
- F0451 | /power-local-llm/best-local-models-tool-calling-2026 | tool calling: unmerged (archived MCP reference servers listed as current, en L366)
- F0452 | /power-local-llm/best-local-models-tool-calling-2026 | tool calling: unmerged ('all four formats' claim, en L301 vs L159)
- F0453 | /power-local-llm/best-local-models-tool-calling-2026 | tool calling: unmerged (16 GB machine advised to start with Gemma 4 27B, en L429 vs L192)
- F0590 | /prompt-bites/best-budget-ai-laptop-under-1000 | best-budget-ai-laptop-under-1000.ts L28, L56, L153 (and locales): prices still 'checked August 26, 2026'; only the hero and a stray character changed

## PARTLY (2)

- F0148 | /local-llms/local-llm-hardware-guide | local-llm-hardware-guide.ts L291 (and the other 8 locales): 13B figure corrected to 9 GB, but the caption still presents '(Model Size x Bits) / 8' with '8B Q4_K_M = 4.7 GB' although the formula gives 4.0 GB. Say that 4.7 GB is the file size or adjust the example. The hero image kept at L290 was not opened.
- F0602 | /local-llms/mlx-vs-ollama-vs-llama-cpp-mac | mlx-vs-ollama-vs-llama-cpp-mac.ts: the empty speed rows were deleted, but the intro still promises 'speed benchmarks' (en L12, de L321, fr L644, ja L978, zh L1313, es L1649, pt L2263, ko L2589; ar likewise). Reword the intro.

## Skipped: testing claims, needs owner look (9)

- F0043 | /power-local-llm/best-local-llm-apps-android-2026 | best-local-llm-apps-android-2026.ts L22, L61, L66: MLC Chat speed and 'fastest' claims from the S25 Ultra test are kept
- F0045 | /power-local-llm/best-local-llm-apps-android-2026 | same file: title softened; body still says 'Token speeds measured on S25 Ultra' while Layla/Private AI rows are CPU-path estimates
- F0361 | /power-local-llm/local-ai-app-non-technical-users | local-ai-app-non-technical-users.ts L19, L20, L436 (and locales): 'Tested with real beginners in 2026' / 'Tested in May 2026' remain
- F0375 | /prompt-bites/best-japanese-language-models-local | best-japanese-language-models-local.ts L106 ('testing shows minimal quality degradation') and L83 ('measurable') remain
- F0408 | /local-llms/best-ai-coding-assistant-local-llm | best-ai-coding-assistant-local-llm.ts L63 (all 9): 'Local LLM integration tested with: Ollama 0.30.8, Qwen2.5-Coder 14B, Deepseek Coder 33B, ...' remains
- F0419 | /power-local-llm/local-llm-with-obsidian-2026 | local-llm-with-obsidian-2026.ts L21, L24: 'tested and compared', 'All 5 plugins tested' remain, while L416 says PromptQuorum has not tested them (self-contradiction: owner should look first)
- F0478 | /power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay | sillytavern-vs-agnai-vs-risuai-roleplay.ts L120: 'hands-on use of all three frontends' remains, no test date
- F0527 | /power-local-llm/deepseek-vs-qwen-local-comparison-2026 | deepseek-vs-qwen-local-comparison-2026.ts L91-93 (7B 50-80 tok/s, 'measured on RTX 4090') still contradicts L122 (RTX 4090 7B 100-150 tok/s), all locales
- F0578 | /prompt-engineering/context-windows-explained-why-ai-forgets | context-windows-explained.ts L175: first-party test with GPT-5.6 and Claude Opus 5 is still undated while the page leads with GPT-6 / Opus 5.5

## Skipped: owner decision or no source (2)

- F0105 | /power-local-llm/best-local-llm-creative-writing | retitle or merge of two creative-writing pages is an owner decision; nothing changed
- F0108 | /local-llms/best-amd-gpus-local-llm | no sourced AMD tok/s figure available; no table added (inventing one is not allowed)

## FINDING WAS WRONG (8)

- F0385 | /power-local-llm/subtitle-edit-review | the MacWhisper row is right: free tier plus one-time Pro purchase
- F0386 | /power-local-llm/best-nas-storage-local-ai-models-2026 | no contradiction: with no referral code in any link, src/lib/tracking/affiliate.ts renders the neutral 'not enrolled in any affiliate program' notice
- F0398 | /power-local-llm/best-gpu-buying-guide-local-llm-2026 | same as F0386 (neutral notice)
- F0402 | /power-local-llm/local-ai-image-generation-vs-cloud | same as F0386 (neutral notice)
- F0442 | /local-llms/best-laptops-local-llm | same as F0386; the Amazon links are plain search links without a code
- F0487 | /local-llms/best-arabic-local-llms-2026 | the schema URL without -2026 is the live one since commit 8808372ba (slugs.ts L89, next.config.ts L52 redirects the old URL)
- F0551 | /power-local-llm/local-ai-workstation-build-guide | same as F0386 (neutral notice)
- F0603 | /local-llms/mlx-vs-ollama-vs-llama-cpp-mac | llama.cpp 1.1.1 is a real release tag (4 December 2026): https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.1

## Skipped by owner rule: held-out pages (src/data/seo-holdout.json) (68)

Reason for each: held page, deliberately not touched. What remains is the whole finding.

- F0020 HIGH | /power-local-llm/best-mac-for-local-ai-2026 | L: L432 (also L32,L82,L117,L132,L263,L281,L285,L508,L536) | open: "M6's 32 GB ceiling cannot fit a 34B model / 30B" but own rule (L411,L432) is 34B = 21-25 GB and a 32 GB Mac ... | proposed: say 30-34B is very tight on 32 GB at short context, not impossible
- F0021 LOW | /power-local-llm/best-mac-for-local-ai-2026 | L: L551/L568 vs L125,L139,L402 | open: M5 Ultra/Macs "running silently at 60-100 W"; that figure is the M5 Max estimate and Studio power is "not yet ... | proposed: limit the figure to Mac Mini / MacBook
- F0022 LOW | /power-local-llm/best-mac-for-local-ai-2026 | L: L589 | open: Portuguese-language link in the English Related Reading | proposed: remove from en
- F0240 MED | /power-local-llm/local-llm-prompts-for-fiction-writers | L: L112 | open: "300-600 words for worldbuilding passages" but Template 8 says 200-400 (L383) and Template 9 "150 words max" ... | proposed: "150-400 words"
- F0241 LOW | /power-local-llm/local-llm-prompts-for-fiction-writers | L: L127 | open: duplicated instruction: "Set genre and POV in the system prompt ... Put genre and POV in the system message, ... | proposed: delete second sentence
- F0242 LOW | /power-local-llm/local-llm-prompts-for-fiction-writers | L: L170 | open: "volunteers the wrong coffee order without being asked (honest)" does not show honesty (garbled) | proposed: "admits she got the coffee order wrong before anyone asks"
- F0257 MED | /power-local-llm/uncensored-llm-models | L: L319 | open: lists "Continue" as a current coding agent; Continue is discontinued (https://github.com/continuedev/continue) | proposed: remove
- F0258 LOW | /power-local-llm/uncensored-llm-models | L: L318 | open: "What an unrestricted model adds: Inference stays on your device" (true of any local model) | proposed: "Answers on sensitive content"
- F0259 LOW | /power-local-llm/uncensored-llm-models | L: L471 | open: "24-31B model needs roughly 20-28 GB"; table L293 says 24B = 17-19 GB | proposed: "17-24 GB"
- F0304 MED | /power-local-llm/draw-things-review | L: L111 | open: "most recent milestone ... July 17, 2026"; v26.0928.0 exists and App Store shows 26.1201.0, Dec 5 ... | proposed: add milestones
- F0305 MED | /power-local-llm/draw-things-review | L: L40,190,259,285 | open: Draw Things+ "$8.99/month, per App Store": App Store now lists $12.99, pricing page $8.99 ... | proposed: state both or correct
- F0306 MED | /power-local-llm/draw-things-review | L: L99,194 | open: internal editorial notes: "PromptQuorum's own software directory currently lists/tags ... incomplete" | proposed: delete; fix directory entry
- F0307 LOW | /power-local-llm/draw-things-review | L: L95,293 | open: "co-founder of Facebook's video product efforts (2013)" garbled/unverified - check | proposed: reword
- F0308 HIGH | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L65 | open: sells ClinePass $9.99+/mo (also L25, L52, L104) and never mentions Replit acquiring Cline on 16 Dec ... | proposed: add notice, remove ClinePass
- F0309 HIGH | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L144 | open: "Cursor" throughout (L30, L43, L84, L257); renamed Grok Build 30 Nov 2026 ... | proposed: rename "Grok Build (formerly Cursor)", re-check pricing
- F0310 HIGH | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L167 | open: "qwen3-coder:32b": no such tag, command fails (https://ollama.com/library/qwen3-coder/tags) | proposed: qwen3-coder:30b
- F0311 HIGH | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L26 | open: Bodega "one-time $39" (also L53) vs L112 "price still to be announced" | proposed: verify, use one
- F0312 MED | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L194 | open: Tabby "StarCoder2-7B (built-in)" vs L28, L128 "1-3B models" | proposed: align
- F0313 MED | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L193 | open: 14B Q8 (about 15 GB) plus Llama 3.1 8B (about 5 GB) with "Min VRAM 16 GB" | proposed: 24 GB, or load one at a time
- F0314 MED | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L195 | open: Aider editor "14B" (also L200) vs 7B editor (L136, L183) | proposed: 7B
- F0315 MED | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L237 | open: Continue JetBrains includes PhpStorm; L120, L233, L298 omit it | proposed: align
- F0316 MED | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L225 | open: "For CPU-only machines, Cline + Ollama ... better latency" for autocomplete; Cline is presented as an agent, ... | proposed: suggest a small FIM model in Tabby
- F0317 MED | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L268 | open: link title still "Cursor vs Windsurf"; Windsurf is now Devin Desktop | proposed: retitle
- F0318 LOW | /power-local-llm/best-local-llm-ide-plugins-2026 | L: L106 | open: label "Cline on VS Code Marketplace" links to GitHub (same pattern L122, L130, L138) | proposed: fix links or labels
- F0319 MED | /smart-home/home-assistant-energy-dashboard-guide | L: L131 | open: Suggests "energy-monitoring smart plug on an EV charger, water heater" (high-current loads, safety risk; ... | proposed: Recommend hardwired/CT monitoring or a plug rated for the load
- F0320 LOW | /smart-home/home-assistant-energy-dashboard-guide | L: L202 | open: "What if ... more than two rate periods?" answered "Yes —" | proposed: Drop "Yes"
- F0338 LOW | /power-local-llm/buzz-captions-review | L: L92 vs L87,L140 | open: "Buzz Classic ... macOS (Intel)" while page also says Apple-silicon acceleration and Intel support ends at ... | proposed: Clarify which macOS chips Classic supports
- F0341 HIGH | /prompt-bites/best-egpu-setup-for-macbook-local-llm-2026 | L: L14,L65,L68,L70,L83,L102-L105 | open: "Apple Silicon MacBooks (M1–M5)": M6 MacBook Pro ships (https://www.apple.com/macbook-pro/specs/) | proposed: Say M1–M6 (verify TinyGPU on M6)
- F0342 MED | /prompt-bites/best-egpu-setup-for-macbook-local-llm-2026 | L: L147 | open: "base Mac mini M6 (from $899, up to 32 GB, 170 GB/s)"; base 16GB is 153 GB/s ... | proposed: "153 GB/s (16GB), 170 GB/s (24/32GB)"
- F0343 MED | /prompt-bites/best-egpu-setup-for-macbook-local-llm-2026 | L: L168,L240 | open: Suggests "Open WebUI, Cursor, Continue": Continue discontinued, Cursor renamed Grok Build | proposed: Replace
- F0344 LOW | /prompt-bites/best-egpu-setup-for-macbook-local-llm-2026 | L: L245 vs L63 | open: Schema dateModified '2026-10-17' vs page '2026-12-13' | proposed: Sync
- F0345 LOW | /prompt-bites/best-egpu-setup-for-macbook-local-llm-2026 | L: L112 vs L27,L150; L149 | open: "GEM12+ Pro" vs "GEM12 Pro"; desktop-GPU rig titled "GPU/Portable Combo" | proposed: Unify name; drop "Portable"
- F0358 LOW | /prompt-bites/best-local-llm-6gb-vram | L: L115 | open: "macOS itself needs at least 8 GB" (8 GB Macs run macOS) | proposed: "allow about 8 GB for macOS and apps"
- F0359 LOW | /prompt-bites/best-local-llm-6gb-vram | L: L92/L146 | open: Ministral 3 8B "6.0 GB" said to "exceed" 6 GB | proposed: "fill or exceed"
- F0421 MED | /local-llms/long-context-local-llms | L: L630 | open: Under "24 to 32 GB": Qwen3.8 27B 18 GB + 8 GiB at 128K is about 26.6 GB, does not fit 24 GB and breaks the ... | proposed: "32 GB only", or 32K on 24 GB
- F0423 HIGH | /smart-home/ikea-matter-ecosystem-guide-2027 | L: L104, L126 | open: False: "no cameras or dedicated energy-monitoring hardware"; "Less of a fit... energy monitoring". IKEA's ... | proposed: say GRILLPLATS does energy monitoring; drop it from the "not offered" claims
- F0534 HIGH | /prompt-bites/best-local-llm-benchmarking-tool | L: L78, L87, L95 | open: markdown link inside href: href="[github.com/...](https://...)"; renderer (mdLinksToHtml, ... | proposed: use plain URL in href (check other locales too)
- F0553 HIGH | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L94 | open: "OLLAMA_MAX_LOADED_MODELS ... Default: 1"; default is 3 x GPUs, or 3 for CPU, https://docs.ollama.com/faq | proposed: correct the default
- F0554 HIGH | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L23, L35, L62-64 | open: brew install, then pull/run with no server start; the Homebrew formula needs "brew services start ollama" or ... | proposed: add the start step
- F0555 MED | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L96, L102 | open: "Whisper STT + Llama + LLaVA ... keep all loaded" in Ollama; Ollama does not run Whisper STT this way ... | proposed: remove Whisper
- F0556 MED | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L120, L123 | open: "OpenAI-compatible ... base_url=http://localhost:11434", needs /v1 ... | proposed: add /v1
- F0557 MED | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L95 | open: "set num_gpu_layers in Modelfile": Ollama parameter is num_gpu (unverified - check) | proposed: fix name
- F0558 MED | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L74, L142 | open: "--verbose" said to show ggml_metal_init; it prints timings, load lines go to server log (unverified - check) | proposed: use "ollama ps" shows 100% GPU
- F0559 MED | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L169 (vs L67) | open: "Ministral 3 8B or Llama 3.1 8B ... About 4GB each" vs ~4.9 GB | proposed: give real sizes (Ministral unverified - check)
- F0560 LOW | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L144 | open: "use smaller quantization llama3.1:8b-q4_K_M": default tag is already q4_K_M (per the 4 GB page L134) | proposed: suggest a smaller model
- F0561 LOW | /local-llms/ollama-on-mac-apple-silicon-setup-2026 | L: L22 | open: CTA compares with "GPT-4" (outdated) | proposed: update model names
- F0565 MED | /local-llms/apple-silicon-vs-nvidia-gpu-local-llm | L: L18 | open: meta promises "M5 Max vs RTX 4090 and RTX 5090: speed, cost, power"; page has no 5090 speed, cost or power ... | proposed: drop 5090 from meta or add the data
- F0566 LOW | /local-llms/apple-silicon-vs-nvidia-gpu-local-llm | L: L69 | open: NVIDIA "capped at 24GB, so anything bigger requires multiple expensive GPUs"; L325 gives RTX 5090 32GB | proposed: say "RTX 4090 is capped at 24GB"
- F0582 MED | /smart-home/best-local-security-cameras-2027 | L: L121 | open: "RTSP + ONVIF confirmed on every current model" (also L41, L108) vs L109/L157/L171 "verify ONVIF" for OMVI 3i ... | proposed: say "on current PoE/Wi-Fi models; verify ONVIF on OMVI 3i"
- F0583 MED | /smart-home/best-local-security-cameras-2027 | L: L143 | open: Aqara G5 Pro defined as Level 2 (open streaming "missing or limited") while L259 gives "Level 4 for RTSP" and ... | proposed: use one rating and state it in both places
- F0584 LOW | /smart-home/best-local-security-cameras-2027 | L: L24 | open: title/H1 say 2026 while URL (L2) and keyword (L41) say 2027; year ends in days | proposed: move title to 2027 after re-checking prices (prices dated Aug 2026, L219)
- F0610 HIGH | /local-llms/ollama-vs-lm-studio | L: L243-244,L258,L300,L353 | open: llama4:scout given as first/"lightweight" model and for 12+ GB VRAM; it is a 67 GB download ... | proposed: use a small model (e.g. 8B)
- F0611 HIGH | /local-llms/ollama-vs-lm-studio | L: L279 | open: "Llama 4 Scout on an RTX 4090 generates about 80-100 tokens/second"; 67 GB does not fit 24 GB (same source) | proposed: delete figure
- F0612 HIGH | /local-llms/ollama-vs-lm-studio | L: L89-90,L198,L221,L223 | open: "CLI only", "No GUI", no built-in chat; Ollama has had a desktop app since July 2025 ... | proposed: rewrite comparison, table, schema
- F0613 HIGH | /local-llms/ollama-vs-lm-studio | L: L187,L200 vs L42,L210 | open: "Both tools are free and open-source" vs LM Studio closed source; L199 "Windows and macOS only" vs L41,L226 ... | proposed: fix both bullets
- F0614 HIGH | /local-llms/ollama-vs-lm-studio | L: L23,L36,L40,L208,L278 | open: "same llama.cpp engine"; site's MLX page says Ollama 0.40 runs supported models on MLX by default ... | proposed: update engine claim and versions
- F0615 MED | /local-llms/ollama-vs-lm-studio | L: L42 | open: "free for personal use"; free for work too since July 2025 https://lmstudio.ai/blog/free-for-work | proposed: "free for home and work"
- F0616 MED | /local-llms/ollama-vs-lm-studio | L: L339 | open: "high-risk system obligations apply from August 2, 2026 (pending Digital Omnibus)"; adopted, now 2 Dec 2027 / ... | proposed: update
- F0617 MED | /local-llms/ollama-vs-lm-studio | L: L361,L364 vs L214,L350 | open: "use separate folders", same disk space/same files vs "share GGUF model files" / "both access the same ... | proposed: state each keeps its own copy
- F0618 MED | /local-llms/ollama-vs-lm-studio | L: L295,L297 | open: recommends "VS Code + Continue", "Continue.dev vs Cline vs Aider"; Continue.dev discontinued | proposed: replace
- F0619 MED | /local-llms/ollama-vs-lm-studio | L: L150,L365 | open: Cursor "can connect to Ollama's API (localhost:11434)"; renamed Grok Build; localhost access unverified - ... | proposed: verify or name VS Code only
- F0620 MED | /local-llms/ollama-vs-lm-studio | L: L155-183,L366-369 | open: RAG and GPU FAQs each appear twice (page and FAQ schema) | proposed: delete duplicates
- F0621 MED | /local-llms/ollama-vs-lm-studio | L: L121,L363 | open: M5 Pro/Max "the first Macs that comfortably run 70B models at Q4"; earlier 64 GB+ Max/Ultra Macs do ... | proposed: delete "the first"
- F0630 LOW | /local-llms/multi-gpu-local-llms | L: L50,L56 | open: vLLM "handle the splitting automatically"/"auto-detect", but L76 requires --tensor-parallel-size | proposed: say vLLM needs the flag
- F0662 MED | /local-llms/mac-vs-windows-vs-linux-local-llm | L: L63 | open: "that option was announced for late October 2026 without a listed price" - date has passed | proposed: check Apple for M5 Ultra 512 GB availability/price and restate
- F0663 LOW | /local-llms/mac-vs-windows-vs-linux-local-llm | L: L134, L238 | open: "shipping September 22, 2026" - stale future wording | proposed: "shipped/available since"
- F0664 LOW | /local-llms/mac-vs-windows-vs-linux-local-llm | L: L108 vs L101 | open: "Identical features across all three" vs "AMD GPU support differs by operating system" | proposed: drop "Identical features"
- F0665 LOW | /local-llms/mac-vs-windows-vs-linux-local-llm | L: L196 | open: related item "NVIDIA CUDA vs AMD ROCm" has no link | proposed: link or remove

## Skipped by owner rule: protected pages (docs/tests/protected-pages.json) (14)

Reason for each: protected page, deliberately not touched. What remains is the whole finding.

- F0367 HIGH | /power-local-llm/atomic-chat-review | L: L241, L243-244, L388, L395 | open: repeats "0 bytes ... no telemetry and no analytics"; current privacy policy says apps collect anonymous usage ... | proposed: state that the policy describes anonymous usage statistics
- F0368 MED | /power-local-llm/atomic-chat-review | L: L307 | open: GPT4All "Cloud models: No, local only"; its docs support remote model providers with API keys ... | proposed: "Optional"
- F0369 LOW | /power-local-llm/atomic-chat-review | L: L414-415 | open: links ".../best-local-llm-apps-android-2026" and "-iphone-2026", but other pages link without "-2026" ... | proposed: use /best-local-llm-apps-android and -iphone
- F0377 MED | /power-local-llm/lm-studio-review | L: L221 | open: Ollama document chat "Not a built-in feature"; Ollama's desktop app takes drag-and-drop PDFs/text ... | proposed: say Ollama app supports file drag-and-drop, no full RAG library
- F0378 MED | /power-local-llm/lm-studio-review | L: L244,L259,L271 | open: recommends GPT4All as open-source alternative with no warning; our ... | proposed: add the maintenance warning or drop GPT4All
- F0379 LOW | /power-local-llm/lm-studio-review | L: L44 | open: quick-answer updatedDate '2026-11' while dateModified 2026-12-11 and text cites 9 Dec release | proposed: set 2026-12
- F0399 MED | /power-local-llm/secret-ai-review | L: L191 | open: Note says "the Android one from Google Play, last updated on 15 October 2026"; L68, L292 say 1.12.3 updated ... | proposed: Change to 10 December 2026 and name the version
- F0403 MED | /power-local-llm/omlx-review | L: L214, L220 | open: Table gives oMLX formats as "MLX models" only and L220 says pick mlx-serve for "GGUF support"; L128 says oMLX ... | proposed: Add "GGUF for selected Qwen checkpoints via Splash"
- F0404 LOW | /power-local-llm/omlx-review | L: L139 | open: "install paths in the table above": the install table (L165-176) is below | proposed: "below"
- F0428 MED | /power-local-llm/opencode-review | L: L253, L258 | open: GPT Engineer presented as a current competitor; repo archived 22 Apr 2026, read-only ... | proposed: mark archived or remove
- F0429 MED | /power-local-llm/opencode-review | L: L131 | open: config example uses "llama2", an old model unsuited to agent tool calling (L125 is about tool calling) | proposed: use a tool-capable model, e.g. qwen3-coder
- F0430 MED | /power-local-llm/opencode-review | L: L270 (also L144) | open: "How do I install" gives only v1 (opencode-ai) commands while page says v2 is current (L138) | proposed: give v2 command first, label v1
- F0431 LOW | /power-local-llm/opencode-review | L: L189 | open: garbled: "The two quick-install rows marked as plain commands install the v1 line" | proposed: "The first two quick-install rows (shell, npm) install v1"
- F0432 LOW | /power-local-llm/opencode-review | L: L256 | open: Cline entry omits that Cline joined Replit (16 Dec 2026) | proposed: add note

## Section 0: coding-assistant page

a-j are done in all 9 locales: no Continue.dev in title; Devin Desktop replaces Windsurf and the Codeium entry is gone; the old SVGs (including the decision tree) are deleted; the "best local AI for coding" FAQ leads with Cline; the 10-step guide is Cline + Ollama; "Grok Build (formerly Cursor)"; no "$59" or "Pro tier" comparison; Replit move stated; no "Deepseek Coder 33B is strongest" ranking (the name survives only in the testing block, F0408). Cline setup steps were not re-checked against Cline's docs.

## Section A

- best-local-llms-for-coding: fixed (no Continue.dev left).
- best-local-llm-frontends: fixed (labelled discontinued).
- mac-mini-m5-local-ai-server: fixed.
- best-qwen-model-for-coding: fixed.
- best-local-llm-ide-plugins-2026: NOT done, held page. It still shows Windsurf and no Grok Build or Replit note.

## Section B

Done. The "written before that release" note is gone and all 7 named pages mention Qwen4-35B-A3B in the body.

## Section C

Done on 9 of 10 pages. best-egpu-setup-for-macbook-local-llm-2026 is held: Cursor without the rename note.

## Section D

- Owner note: present at the top of docs/PAGE_UPDATER.md.
- Rules 1, 2, 4, 5: present (registry scripts/status-sweep-registry.json, search of all articles, ban on "behind" notes, no dateModified on FAIL/DETECT).
- Rule 3: PARTLY. scripts/status-sweep.mjs runs in check:page-updater, but `npm run build` does not call it, so the build does not fail.
- Rule 6 and the owner's question: docs/audit-2026-12-26/refresh-question.md exists; its content was not assessed.

## Section E: prices (PARTLY)

RTX 5090 / 4090 / 5060 Ti are aligned at $6,999 / $4,799 / $829 in the hardware guide, GPU buying guide and best-GPUs page (hardware guide quotes a used 4090 at $2,575). Still differing for the RTX 5090: gpu-vs-cpu-vs-apple-silicon "about $7,289 new" (en L45 and locales); local-ai-trend-frontier-desktop-ai "asked $6,500-7,100" (L95, L161); multi-gpu-local-llms L110 and mac-vs-windows-vs-linux L61 "$4,920.99 lowest on 11 October 2026" (dated, but older than the site figure).

## Section F: superseded models

Fixed: hardware guide, mobile-llm, best-laptop, best-models-apple-silicon. Kept with a reason: android guide (labelled older), fastest-low-end (Qwen3 0.6B explained), best-cpu-only (current in registry), best-ollama-right-now (deepseek-r1:8b is a current distill), subtitle-edit and secret-ai (false positives). Not touched: best-mac-for-local-ai-2026 (held; Gemma 3 4B remains).

## Section G: pictures

Coding-assistant and DeepSeek-vs-Qwen SVGs deleted; rtx4090-70b-reality, mobile-llm, smart-home hardware-budget and non-technical charts updated or removed. Unchanged charts (iPhone tier, tablet iPad speed, smart-home footprint, screenwriting, AnythingLLM, Msty) name models that match current page text by a label scan; their figures were not re-compared by me. long-context SVGs belong to a held page and are unchanged. Text inside raster images was not checked.

## Section H

- Past next_refresh_due, all 8 still past (not refreshed): android apps 2026-11-08, hardware guide 2026-12-22, mini PCs 2026-10-21, zigbee dongles 2026-09-24, japanese models 2026-11-27, galaxy-s26 2026-11-19, long-context 2026-11-19 (held), smart-home hubs 2026-11-17.
- mac-mini-m5 FAQ: fixed (pt 9 = en 9; de has 11).
- validate-app-versions: the 5 named apps pass; orca and subtitle-edit now fail (below).
- validate:registry: passes.

## Refresh rules 7-14 in docs/PAGE_UPDATER.md

| Rule | In the guide | Gap |
|---|---|---|
| 7 top-200 list in a repo file | yes, Step 0.2 | docs/seo-tracking/top-200.csv does not exist |
| 8 four checks | yes, Step 0.2 | none |
| 9 one dated table | yes (text) | src/lib/shared/price-speed-data.ts "to be created", does not exist |
| 10 report lists each claim with source | yes | none |
| 11 script flags editorial notes and old versions | partly: checklist line (L443) | no script for either as asked; validate-no-internal-note-leakage only catches field interpolation |
| 12 lead starts with recommendation | yes (L442) | none |
| 13 "tested"/"measured" only when real | yes (L842) | none |
| 14 compare clicks after 14 and 28 days | yes (L230) | none |

## Old wording found elsewhere in the repo (not in the findings)

- local-llms/articles/best-local-llm-stack-use-case.ts still recommends Continue.dev with no status note (en L208, L325, L353; pt FAQ and JSON-LD L1093, L1132 call it part of the "best stack"; other locales alike).
- 18 article files mention Continue.dev and contain no discontinued wording anywhere (mentions, not all recommendations): best-local-coding-models-2026 (30), cursor-vs-windsurf-vs-copilot-cline-2026 (28), pe-for-developers-workflow (27), best-prompt-engineering-ides (27), write-better-code-with-ai (24), qwen-local-deployment-complete-guide-2026 (14), local-llm-developer-stack (10), and 11 more with 9 or fewer (best-moe-models-local-coding, best-local-llm-coding-12gb-vram, best-14b-models-coding, pr-agent-review, lm-studio-vs-jan-vs-gpt4all-2026, best-affiliate-tools-ai-developers-2026, babyagi-review-autonomous-agent, run-first-local-llm, qwen-local-deployment-guide-2026, lobechat-bigagi-nextchat-pageassist-chatbox-compared, how-much-vram-local-llm).

## Repo checks run on the checked tree

| Check | Result |
|---|---|
| check:page-updater | FAIL: no local currency or fallback note in private-local-ai-for-business (ja, ko), rtx-5090-vs-rtx-4090-local-llm (de, fr, es, ja, pt, ko), apple-mlx-vs-nvidia-cuda-local-llm-2026 (same 6), local-ai-workstation-build-guide (same 6) |
| validate-app-versions | FAIL: orca (1.4.308), subtitle-edit (5.3.0) not in the review text |
| validate-seo | FAIL: 10 issues in route files and TRANSLATION_SPEC.md (not tied to any finding) |
| validate:models | exit 0, warn-only: 3828 violations, 3408 not baselined |
| validate:registry, validate-translations, note leakage, protected pages, status-sweep, freshness tier, month drift, app activity | pass |

## What I could not verify

- Outside facts (prices, versions, release dates, vendor statements) were not re-checked at their sources; I checked that the pages carry the change and agree with themselves. Dated sources were not audited finding by finding.
- Other-language text was checked by searching for the old wording and numbers in each locale, not by reading every translated line. New errors were looked for mainly in the English diffs.
- Text inside raster images; live rendering of any page; JSON-LD in rendered HTML; no tsc or build.
- Tool-calling branch top200-p10-toolcalling was not reviewed.
