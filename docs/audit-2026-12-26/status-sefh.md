# Sections E, F, H (branch session/top200-sefh)

## H
H-registry FIXED: official pages/HF orgs checked 2026-12-26; registry 357 -> 386 entries, statuses updated; validate:registry passes. llms.txt already current.
H-app-versions FIXED: big-agi (review + tile v2.2.0), lobechat (review + tile 2.3.12), koboldcpp (tile v1.127.1), evershelf and manga-image-translator (tile version string now matches review). Newer EverShelf v2.4.1 (2026-12-25) exists, review not refreshed.
H-app-versions-new SKIPPED: orca and subtitle-edit also fail validate-app-versions (not in the audit; orca belongs to section C).
H-mac-mini-pt-FAQ FIXED: 4 missing questions added, pt now 9 like EN.
H-past-due LISTED (not refreshed), below.

## F
F-hardware-guide FIXED: Gemma 3 4B removed from 8 GB picks (9 languages); the one remaining mention is labelled previous generation. DeepSeek-R1 distills and Devstral Small 2 are current in the registry.
F-mobile-llm FIXED: image/audio recommendation now Gemma 4 E2B/E4B, Gemma 3n named as predecessor.
F-android-guide SKIPPED: older models already labelled as older; other mentions are vendor facts.
F-fastest-low-end SKIPPED: Qwen3 0.6B kept deliberately, page explains Qwen3.5 alongside it.
F-best-cpu-only SKIPPED: Qwen3-30B-A3B is current in the registry.
F-best-laptop SKIPPED: no Gemma 3 12B left.
F-best-models-apple-silicon SKIPPED: NOT FIXED. Qwen3 32B is the 64 GB pick in title meta, tables and speed estimates; replacing it changes the ranking and needs a page refresh.
F-best-ollama-right-now SKIPPED: deepseek-r1:8b is a current distill.
F-mac-for-local-ai SKIPPED: held page.
F-secret-ai SKIPPED: control page (false positive). F-subtitle-edit SKIPPED: false positive (Qwen3 ASR).

## E
Source used: Tom's Hardware GPU price tracker, updated 2026-12-21: RTX 5090 $6,999, RTX 4090 $4,799, RTX 5060 Ti 16 GB $829.
E-local-llm-hardware-guide FIXED (and its static deck).
E-best-amd-gpus FIXED (price ratio R9700/5090 now 20-30%).
E-laptop-vs-desktop FIXED.
E-apple-silicon-m5 SKIPPED: already labelled as used sold price.
E-local-llm-code-review-ci-cd SKIPPED: already uses $6,999 / $4,799 from the same tracker.
E-NOT DONE (still show other new prices; each cites its own dated source and builds analysis on it, so a number swap would misattribute): best-gpus-for-local-llms, best-gpu-buying-guide-local-llm-2026, rtx-5090-vs-rtx-4090-local-llm, best-budget-gpus-local-llm, best-gpu-for-llm-inference-under-500-2026, gpu-vs-ai-subscription-roi, local-llm-vs-cloud-gpu-cost, local-llm-workstation-build, local-ai-workstation-build-guide, apple-mlx-vs-nvidia-cuda-local-llm-2026, private-local-ai-for-business, local-ai-trend-frontier-desktop-ai. Static decks local-llm-workstation-build and mac-vs-windows-vs-linux (held) also carry old prices.

## Not done on changed files
Full risk-checker not run; dateModified not moved; no seo:log.

## Past next_refresh_due (32, not refreshed)
- 2026-09-24 /smart-home/best-local-security-cameras-2027 (held)
- 2026-09-24 /smart-home/best-zigbee-thread-dongles-2027
- 2026-09-25 /prompt-bites/cheapest-way-to-run-70b-model-locally
- 2026-09-26 /power-local-llm/best-local-coding-models-2026
- 2026-10-01 /local-llms/best-budget-gpus-local-llm
- 2026-10-04 /local-llms/local-llm-power-consumption
- 2026-10-04 /local-llms/multi-gpu-local-llms (held)
- 2026-10-04 /local-llms/vram-calculator-local-llm (held)
- 2026-10-21 /local-llms/best-mini-pcs-local-llm
- 2026-10-30 /prompt-engineering/prompts-for-reliable-structured-data
- 2026-11-08 /power-local-llm/best-local-llm-apps-android-2026
- 2026-11-15 /local-llms/how-much-unified-memory-for-local-llm
- 2026-11-17 /smart-home/best-smart-home-hubs-2027
- 2026-11-18 /prompt-bites/best-mini-pc-for-local-llm
- 2026-11-18 /prompt-bites/vram-for-70b-model
- 2026-11-19 /local-llms/galaxy-s26-local-ai-on-device-2026
- 2026-11-19 /local-llms/long-context-local-llms (held)
- 2026-11-19 /power-local-llm/deepseek-offline-china-self-hosted-2026 (held)
- 2026-11-22 /local-llms/qwen-local-gdpr-setup-guide-2026
- 2026-11-26 /power-local-llm/deepseek-vs-qwen-local-comparison-2026
- 2026-11-27 /prompt-bites/best-japanese-language-models-local
- 2026-11-27 /prompt-bites/best-mini-pc-local-llm-japan
- 2026-11-28 /prompt-bites/best-llm-right-now (held)
- 2026-12-14 /local-llms/saudi-pdpl-data-sovereignty-local-ai-2026
- 2026-12-18 /balcony-solar/how-balcony-solar-became-legal-in-the-us
- 2026-12-19 /local-llms/gpu-vs-cpu-vs-apple-silicon
- 2026-12-19 /local-llms/ollama-vs-lm-studio (held)
- 2026-12-19 /local-llms/running-70b-models-apple-silicon-m5-max
- 2026-12-20 /prompt-bites/ai-model-knowledge-cutoff-dates
- 2026-12-22 /local-llms/local-llm-hardware-guide
- 2026-12-22 /power-local-llm/local-ai-workstation-build-guide
- 2026-12-22 /power-local-llm/vultr-digitalocean-upcloud-gpu-cloud