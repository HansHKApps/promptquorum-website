# Claim check: prompt-bites--best-local-llm-apps-android

Checked: 2026-12-26
Owner approval: Hans 2026-12-26 (rows marked owner-reviewed are the page title, a pointer sentence, advice sentences and rules of thumb without a named product fact; no other product fact is left unchecked)
Publisher: 

Result per line: confirmed / changed (the line holds the new text) / removed / opinion (our own judgement, no facts in it).
Source: the primary page read in this run. Lines kept from an earlier run must be read again before you fill in the date.

| # | Statement on the page (EN) | Source | Result |
|---|---|---|---|
| 1 | Which Local LLM App to Install on Android: 3 Quick Picks | no product fact: page title | owner-reviewed |
| 2 | Termux + Ollama is for the command line; MLC Chat is an APK with no app update since 2024. | https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024 | confirmed |
| 3 | For most people, PocketPal AI is the place to start: it is free on Google Play, runs GGUF models on the phone and works offline once a model is downloaded. | https://github.com/a-ghorbani/pocketpal-ai https://play.google.com/store/apps/details?id=com.pocketpalai | confirmed |
| 4 | Termux + Ollama is for developers who want Ollama commands on the phone. | no product fact: advice | owner-reviewed |
| 5 | MLC Chat installs from an APK, not from Google Play, and the app has had no update since {n}. | https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024 https://llm.mlc.ai/docs/deploy/android.html | confirmed |
| 6 | MLC Chat: APK install, no app update since {n}; check before relying on it | https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024 | confirmed |
| 7 | ⚠️ MLC Chat has had no app update since {n}. | https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024 | confirmed |
| 8 | It may be unmaintained, so check before you rely on it. |  | opinion |
| 9 | PocketPal AI is free and MIT-licensed, installs from Google Play and runs GGUF models offline. | https://github.com/a-ghorbani/pocketpal-ai https://play.google.com/store/apps/details?id=com.pocketpalai | confirmed |
| 10 | MLC Chat comes as an APK from MLC's own GitHub releases; its documentation names no Play Store listing. | https://llm.mlc.ai/docs/deploy/android.html https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024 | confirmed |
| 11 | RAM rule of thumb: models up to about 1.7B below 6 GB of phone RAM, 3B from 6 GB, 7B from 8 GB. | no product fact: advice | owner-reviewed |
| 12 | <strong>Looking for the technical deep-dive?</strong> For all 6 apps compared from their documentation, chipset notes and Android background limits, see our <a href="/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">in-depth Android local-LLM technical guide</a>. | no product fact: pointer / link text to our own guide | owner-reviewed |
| 13 | Three practical ways to run a local LLM on Android are PocketPal AI, Termux with Ollama, and MLC Chat. After the model download, chat runs on the phone with no API key and no internet connection. | https://github.com/a-ghorbani/pocketpal-ai https://github.com/termux/termux-app https://llm.mlc.ai/docs/deploy/android.html | confirmed |
| 14 | <a href="https://github.com/a-ghorbani/pocketpal-ai" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">PocketPal AI</a> is an open-source (MIT) app by the developer a-ghorbani, not a Hugging Face product. | https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 15 | It runs GGUF models with llama.cpp, lists GPU (OpenCL on Adreno) and Qualcomm Hexagon NPU paths on Android, and adds models from Hugging Face or local storage. | https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 16 | An optional one-time PocketPal Plus purchase adds hands-free voice and a local API server. | https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 17 | Web search or a remote server, if you turn them on, send data off the phone. | https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 18 | Its maintainers recommend F-Droid or GitHub, because the Google Play build is experimental and has missing features. | https://github.com/termux/termux-app | confirmed |
| 19 | The Termux <code>ollama</code> package is built with a Vulkan backend; whether it uses your phone's GPU depends on chip and driver, and PromptQuorum has not tested that. | https://github.com/termux/termux-packages/blob/master/packages/ollama/build.sh | confirmed |
| 20 | MLC Chat is built by the MLC AI team. | https://llm.mlc.ai/docs/deploy/android.html | confirmed |
| 21 | The <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM Android docs</a> offer a demo APK and say it is built for the Samsung S23 (Snapdragon 8 Gen 2). | https://llm.mlc.ai/docs/deploy/android.html | confirmed |
| 22 | Best Local LLM Apps for Android: setup effort and model flexibility |  | opinion |
| 23 | Start with PocketPal AI if this is your first setup. Move to Termux + Ollama if you want commands, scripts or a local API. |  | opinion |
| 24 | Choose MLC Chat only if you accept a sideloaded APK and an app that has not been updated since {n}. | https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024 | confirmed |
| 25 | Pick the model by your phone's RAM. As a rule of thumb, use models up to about 1.7B below 6 GB RAM, 3B models from 6 GB and 7B models from 8 GB. | no product fact: advice | owner-reviewed |
| 26 | Ollama download sizes: qwen3:0.6b 0.52 GB, gemma3:1b 0.81 GB, llama3.2:1b 1.32 GB, qwen3:1.7b 1.36 GB, llama3.2:3b 2.02 GB. | https://ollama.com/library/qwen3 https://ollama.com/library/gemma3 https://ollama.com/library/llama3.2 | confirmed |
| 27 | See our <a href="/power-local-llm/best-local-llm-apps-android" class="text-primary hover:underline">in-depth Android local-LLM technical guide</a>. |  | opinion |
| 28 | For Japan-specific app options with Xperia and AQUOS device support, see our <a href="/prompt-bites/best-local-llm-apps-japan-android" class="text-primary hover:underline">best Android LLM apps for Japan guide</a>. |  | opinion |
| 29 | Two more free, open-source options: <a href="https://github.com/google-ai-edge/gallery" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Google AI Edge Gallery</a> is Google's experimental beta for Android 12 and up, with its own model list and custom model loading (last update {n}). <a href="https://github.com/shubham0204/SmolChat-Android" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">SmolChat</a> runs GGUF models on the device (last update {n}). | https://github.com/google-ai-edge/gallery https://github.com/shubham0204/SmolChat-Android | confirmed |
| 30 | PromptQuorum has not tested SmolChat for this page. |  | opinion |
| 31 | Not necessarily. |  | opinion |
| 32 | The <a href="https://llm.mlc.ai/docs/deploy/android.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">MLC LLM Android docs</a> say the demo APK is built for the Samsung S23 (Snapdragon 8 Gen 2), and that it needs a physical phone with a mobile GPU. | https://llm.mlc.ai/docs/deploy/android.html | confirmed |
| 33 | They name no other tested phones. | https://llm.mlc.ai/docs/deploy/android.html | confirmed |
| 34 | They also note slow first responses on Adreno GPUs with model names ending in _1. | https://llm.mlc.ai/docs/deploy/android.html | confirmed |
| 35 | Pocketpal AI can download GGUF models from public Hugging Face repositories without an account. | https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 36 | A Hugging Face account is only needed for private or gated model repositories. | https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 37 | Run <code>pkg update && pkg install ollama</code>, start the server with <code>ollama serve &</code>, then run <code>ollama run llama3.2:1b</code>. | https://github.com/termux/termux-app https://ollama.com/library/llama3.2 | confirmed |
| 38 | It installs from Google Play, lists models to download inside the app and needs no command line. | https://play.google.com/store/apps/details?id=com.pocketpalai https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 39 | The project's current Android build configuration lists Phi-3.5 mini, Qwen3 0.6B and 1.7B, Gemma 2 2B, Llama 3.2 3B and Mistral 7B. | https://github.com/mlc-ai/mlc-llm/blob/main/android/MLCChat/mlc-package-config.json | confirmed |
| 40 | The demo APK from 2024 can show a different list. | https://github.com/mlc-ai/binary-mlc-llm-libs/releases/tag/Android-09262024 (demo APK published 26 Sep 2024) and https://github.com/mlc-ai/mlc-llm/blob/main/android/MLCChat/mlc-package-config.json (current build config lists the models named in the answer; read 2026-12-26) | confirmed |
| 41 | You can add GGUF files from Hugging Face or local storage, including gated repositories with your access token. | https://github.com/a-ghorbani/pocketpal-ai | confirmed |
| 42 | A model must still fit in your phone's RAM and be supported by llama.cpp; on midrange phones start with Q4_K_M or smaller. | no product fact: advice | owner-reviewed |
| 43 | Read its license and use rules first. | no product fact: advice | owner-reviewed |
| 44 | LM Studio's mobile app, Locally, is for iPhone and iPad (<a href="https://lmstudio.ai/blog/locally-lm-link" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">lmstudio.ai</a>). | https://lmstudio.ai/blog/locally-lm-link | confirmed |
| 45 | Download APKs only from the project's own pages. |  | opinion |
