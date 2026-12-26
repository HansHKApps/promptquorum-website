// Power Local LLM — public-launch allowlist.
// Slugs in this set are publicly indexable (robots: index,follow) and included
// in sitemap.xml for the EN locale. All other slugs in the cluster — including
// every DE/FR/JA/ZH variant — remain noindex + sitemap-excluded until they pass
// audit and are added here.
//
// Launched 2026-05-08: Cat 2 (RAG, 5) + Cat 6 (Mobile/Edge, 5) + Cat 7
// (Productivity, 5) + Directory (1) + Hub. 16 articles + hub = 17 URLs.
// 2026-05-14: Opened all remaining 20 articles.

export const POWER_LLM_PUBLISHED_SLUGS: ReadonlySet<string> = new Set([
  'bitterbot-review',
  'octop-review',
  'deeix-chat-review',
  'onlyoffice-docs-review',
  'zeroclaw-review',
  'olares-review',
  'moltis-review',
  'agenvoy-review',
  'laya-review',
  'super-agent-party-review',
  'openagent-review',
  'cindy-review',
  // Cat 0 — Overview & Reference (1)
  // Kept despite the directory itself moving to /directory 2026-09-20: this
  // slug string is still used as a "directory feature is live" gate in
  // src/lib/search/build-search-entries.ts (DIRECTORY_ARTICLE_SLUG check) —
  // removing it from here would silently drop all 224 directory-tool search
  // entries. Removed from slugs.ts instead (the postbuild noindex test's
  // real source of the URLs it checks) — see that file's comment.
  'local-llm-software-directory',
  // AI & open-source license taxonomy (evergreen reference) — 2026-09-03
  'ai-tool-licenses-explained',

  // Cat 1 — Getting Started
  'easiest-local-ai-app-windows-mac-linux',
  'best-local-ai-app-low-end-pc',
  'local-ai-app-non-technical-users',

  // Cat 2 — RAG & Document Chat (5)
  'anythingllm-review',
  'anythingllm-vs-privategpt-vs-openwebui-rag',
  'local-rag-on-your-pdfs-step-by-step',
  'best-embedding-models-local-rag-2026',
  'chat-with-1000-pdfs-locally',
  'local-rag-for-private-business-data',
  'local-ai-app-with-built-in-rag',

  // Cat 3 — Coding
  'continue-dev-vs-cline-vs-aider-local',
  'best-local-coding-models-2026',
  'local-coding-llm-without-internet',
  'replace-github-copilot-with-local-llm',
  'local-llm-code-review-ci-cd',
  // Bodega One Code review — 2026-09-03
  'bodega-one-code-review',
  // Continue.dev, Cline, PearAI reviews — 2026-09-05
  'continue-dev-review',
  'cline-review',
  // Atlarix review — founder-submission entry, 2026-09-25
  'atlarix-review',
  'pearai-review',
  'windsurf-review',
  'sourcegraph-cody-review',
  'tabby-review',
  'codegpt-review',
  'openhands-review',
  'cursor-local-mode-review',
  'twinny-review',
  'aider-review',
  'opencode-review',
  'shell-gpt-review',
  'aichat-review',
  'tgpt-review',
  'blackbox-ai-cli-review',
  'privategpt-review',

  // Cat 4 — Agents & Automation
  'local-ai-agents-with-mcp',
  'mcp-spec-changes-local-ai',
  'autonomous-local-agents-actually-work',
  'local-ai-agents-business-workflows-eu-compliance',
  'replace-zapier-with-local-ai-agents',
  'babyagi-review-autonomous-agent',

  // Cat 5 — Creative Writing
  'best-local-llm-creative-writing',
  'local-llm-prompts-for-fiction-writers',
  'local-llm-screenwriting-and-novel-drafting',
  'sillytavern-vs-agnai-vs-risuai-roleplay',
  // Bridges Cat 5 (Creative Writing/roleplay: Agnai, RisuAI) and Cat 4 (Agents &
  // Tool Use: MetaGPT) - a clarification piece, not a roleplay guide, placed here
  // next to its closest topical neighbor - 2026-09-05
  'metagpt-agnai-risuai-explained',
  'uncensored-local-llm-creative-writing-ethics',
  // Flagship pillar: uncensored / abliterated LLMs + local apps - 2026-11-13
  'uncensored-llm-models',

  // Backyard AI review — 2026-09-02
  'backyard-ai-review-local-roleplay',

  // Cat 6 — Mobile & Edge LLMs (6)
  'best-local-llm-apps-iphone-2026',
  'best-local-llm-apps-android-2026',
  'best-local-llm-apps-mac',
  'local-llm-app-alternatives',
  'loci-ai-review-offline-local-ai',
  'run-ai-on-tablet-ipad-android',
  'mobile-llm-models-phi4-gemma-smollm',
  'voice-assistant-local-mobile-offline',

  // Cat 7 — Productivity & Knowledge Tools (5)
  'local-llm-with-obsidian-2026',
  'local-llm-with-logseq-and-joplin',
  // AI plugins for Obsidian and Logseq — evergreen feature comparison — 2026-09-05
  'obsidian-logseq-ai-plugins',
  'local-llm-personal-knowledge-base-2026',
  'local-llm-email-and-calendar-automation',
  'replace-grammarly-notion-ai-with-local',

  // Cat 8 — Tools & App Reviews
  'lm-studio-vs-jan-vs-gpt4all',
  'best-local-models-tool-calling',

  // Cat 9 — Voice, Speech & Multimodal
  'elevenlabs-vs-local-tts-piper-xtts',
  'voice-ai-writers-cloud-vs-local',
  'local-whisper-stt-comparison',
  'local-vision-models-llava-ollama-2026',
  'local-tts-voice-cloning-piper-coqui-xtts',
  'build-local-voice-assistant-2026',
  'local-multimodal-pipeline-voice-vision-text',

  // Commercial Sprint 2026-05-26 — 6 new revenue pages
  'qwen-local-deployment-complete-guide-2026',
  // China Sprint 2026-05-26
  'deepseek-vs-qwen-local-comparison-2026',
  'deepseek-vs-qwen-coding-local-2026',
  'best-workstation-build-local-ai-2026',
  'best-local-llm-ide-plugins-2026',
  'best-rag-tools-for-business-documents',
  'wechat-bot-local-llm-personal-assistant-2026',
  'local-ai-behind-firewall-offline-2026',
  'wechat-local-llm-integration-2026',

  // Cat 10 — Hardware Buying Guides & Affiliate
  'best-gpu-buying-guide-local-llm-2026',
  'rtx-3090-local-llm-buy-or-rent',
  'best-mac-for-local-ai-2026',
  'local-ai-workstation-build-guide',
  'best-vpn-ai-privacy-local-llm-2026',
  'best-nas-storage-local-ai-models-2026',
  'best-ai-coding-tools-comparison-2026',
  'best-monitors-ai-development-2026',
  'best-laptop-for-local-llm',
  'best-ai-courses-certifications-2026',
  'best-affiliate-tools-ai-developers-2026',
  'apple-mlx-vs-nvidia-cuda-local-llm-2026',
  'cursor-vs-windsurf-vs-copilot-cline',
  'pinecone-vs-weaviate-vs-qdrant-vs-chroma',

  // DeepSeek Series 2026-06-19
  'deepseek-r1-vs-distills-explained-2026',
  'deepseek-offline-china-self-hosted-2026',

  // Category 11 — Image & Video Generation
  'local-ai-video-generation-vs-cloud',
  'local-ai-image-generation-vs-cloud',

  // AnimateDiff guide — 2026-09-02
  'animatediff-video-generation-guide',

  // Web Hosting Series 2026-08-30 — 9 localized pages, en+native per file
  'best-web-hosting',

  // AI cloud provider comparison (DigitalOcean vs AWS vs GCP vs Azure vs OCI) — 2026-09-05
  'digitalocean-vs-aws-cloud-for-ai-companies',
  'best-cloud-gpu-providers',
  'gpu-server-hosting-cudo-cherry-database-mart',
  'vultr-digitalocean-upcloud-gpu-cloud',
  'novita-ai-review',
  'clore-ai-review',
  'vast-ai-review',
  'runpod-review',

  // ASUS mini PC + electricity/solar affiliate pages — 2026-09-01
  'asus-mini-pc-local-ai',
  'olares-one-local-ai-review',
  'local-llm-electricity-cost-balcony-solar',

  // Flowise shutdown coverage — 2026-09-02
  'flowise-ai-visual-workflow-builder-review',

  // Haystack (deepset) RAG framework review — 2026-09-02
  'haystack-deepset-rag-framework-review',

  // Enterprise/B2B infrastructure — 2026-09-02
  'enterprise-llm-inference-servers-vllm-tgi-nim',
  // Dify LLMOps platform review — 2026-09-02
  'dify-ai-workflow-builder-review',
  // Langflow review — 2026-09-02
  'langflow-visual-ai-orchestration-review',
  // Agent frameworks series — LangChain review (article 1 of 14) — 2026-09-05
  'langchain-review',
  // Agent frameworks series — AutoGen review (article 2 of 14) — 2026-09-05
  'autogen-review',
  // Agent frameworks series — CrewAI review (article 3 of 14) — 2026-09-05
  'crewai-review',
  // Agent frameworks series — LangGraph review (article 5 of 14) — 2026-09-05
  'langgraph-review',
  // Agent frameworks series — Semantic Kernel review (article 6 of 14) — 2026-09-06
  'semantic-kernel-review',
  // Agent frameworks series — Letta review (article 7 of 14) — 2026-09-07
  'letta-review',
  // Agent frameworks series — Leon AI review (article 8 of 14) — 2026-09-11
  'leon-ai-review',
  // Agent frameworks series — Agent Zero review (article 9 of 14) — 2026-09-11
  'agent-zero-review',
  // Frona review (Overview & Reference, self-hosted BSL 1.1 personal AI assistant platform with sandboxed agents; hybrid) — 2026-12-24
  'frona-review',
  // Agent frameworks series — TaskWeaver review (article 10 of 14) — 2026-09-11
  'taskweaver-review',
  // Agent frameworks series — DSPy review (article 11 of 14) — 2026-09-11
  'dspy-review',
  // Agent frameworks series — CAMEL review (article 12 of 14) — 2026-09-11
  'camel-review',
  // Agent frameworks series — GPT Engineer review (article 13 of 14) — 2026-09-11
  'gpt-engineer-review',
  // Agent frameworks series — Pydantic AI review (article 14 of 14, final) — 2026-09-11
  'pydantic-ai-review',
  // Agent frameworks series — Microsoft Agent Framework review — 2026-09-06
  'microsoft-agent-framework-review',
  // LlamaIndex deep-dive — 2026-09-02
  'llamaindex-rag-framework-review',
  // txtai embedded vector database review — 2026-09-02
  'txtai-embedded-vector-database-review',
  'cocoindex-review',
  // Quivr maintenance-status review — 2026-09-02
  'quivr-self-hosted-knowledge-assistant-review',
  // RAGFlow deep document understanding review — 2026-09-02
  'ragflow-document-understanding-rag-review',
  // MaxKB self-hosted RAG/agent platform review — 2026-09-12
  'maxkb-review',
  // Lemonade AMD-sponsored local AI server review — 2026-09-12
  'lemonade-review',
  // Onyx self-hosted enterprise search/RAG review (formerly Danswer) — 2026-09-12
  'onyx-review',
  // Vane self-hosted AI answering engine review (formerly Perplexica) — 2026-09-14
  'vane-review',
  // Khoj review — 2026-09-02
  'khoj-ai-second-brain-review',
  'real-esrgan-ai-image-upscaler-review',
  // Second Me review — 2026-09-03
  'second-me-review',

  // Enterprise/B2B — customer support & call centers — 2026-09-03
  'best-local-llms-customer-support-call-centers-enterprise',
  // Enterprise/B2B — internal IT helpdesk & HR chatbots — 2026-09-03
  'enterprise-chatbot-deployment-helpdesk-hr-bots',
  // Enterprise/B2B — AI-powered HR software for enterprises — 2026-09-03
  'best-ai-hr-software-enterprise',
  // Enterprise/B2B — vector database procurement/deployment — 2026-09-03
  'enterprise-rag-vector-database-deployment-guide',
  // Enterprise/B2B — AI-powered marketing software for enterprises — 2026-09-03
  'best-ai-marketing-software-enterprise',
  // AutoGPT classic-vs-Platform review — 2026-09-02
  'autogpt-local-review',
  // Atomic Chat review — 2026-09-03
  'atomic-chat-review',
  // Atomic Agent review — 2026-09-12
  'atomic-agent-review',
  // goose review — 2026-09-12
  'goose-review',
  // Atomic Bot review — 2026-09-12
  'atomic-bot-review',
  // h2oGPT enterprise review — 2026-09-03
  'h2ogpt-review',
  // LibreChat review — 2026-09-03
  'librechat-review',
  // Hermes Agent (Nous Research) self-hosted agent review — 2026-09-03
  'hermes-agent-review',
  // Open Interpreter Rust/Codex-fork review — 2026-09-03
  'open-interpreter-review',

  // OpenClaw agent gateway review — 2026-09-05
  'openclaw-review',

  // Edge & Embedded AI — 2026-09-02, folded in from the removed /edge-ai cluster.
  // Published (not left in the default-closed state new power-local-llm slugs get)
  // because they were live and indexed under /local-llms/ during the brief interim
  // move there — this keeps them continuously indexed through the second move.
  'edge-ai-hardware-for-local-llms',
  'vla-models-robots-local-inference',
  'vlm-video-analytics-drones-edge',
  // Msty Go local-first AI task-automation agent review — 2026-09-03
  'msty-go-review',
  'msty-review',
  'enchanted-review',
  'boltai-review',
  'recursechat-review',
  'jan-review',
  'gpt4all-review',
  'locally-uncensored-review',
  'docker-model-runner-review',
  'runanywhere-review',
  'draw-things-review',
  'ekorbia-review',
  // HilbertRaum review — maker outreach — 2026-09-25
  'hilbertraum-review',
  // Cognira review — maker outreach — 2026-09-26 — risk-checker PASS, all 9 locales complete
  'cognira-review',
  // Enterprise/B2B — governance & risk — 2026-09-03
  'shadow-ai-controls-by-company-size',
  'agentic-ai-security-identity-access',
  'ai-generated-content-ip-risk',
  'us-state-ai-employment-laws-compliance',
  // Enclave AI review — 2026-09-03
  'enclave-ai-review',
  // Liquid Apollo review (hybrid local+cloud) — 2026-09-12
  'liquid-apollo-review',
  'noema-review',
  // AI on Device review — 2026-09-12
  'ai-on-device-review',
  // On Device AI review — 2026-09-12
  'on-device-ai-review',

  // Aori, RAPR AI, Open Felix, BoBe (Local AI Agents & Tool Use), Osaurus,
  // Hanoki (Easiest Desktop Apps), Voxa, Jarvis Mac (Voice/Speech/Multimodal),
  // Locally AI, Arbiter (Mobile & Edge LLMs) reviews — 2026-09-04
  'aori-ai-personal-agent-review',
  'rapr-ai-review',
  'open-felix-review',
  'bobe-review',
  'osaurus-ai-review',
  'hanoki-review',
  'voxa-review',
  'jarvis-mac-review',
  'locally-ai-review',
  'arbiter-local-ai-chat-review',

  // Chatty-mini review (Mobile & Edge LLMs) — 2026-09-04
  'chatty-mini-review',
  'whisper-cpp-review',
  // Handy review (Voice, Speech & Multimodal, offline dictation) — 2026-10-24
  'handy-review',
  // FluidVoice review (Voice, Speech & Multimodal, Mac dictation) — 2026-10-24
  'fluidvoice-review',
  // OpenWhispr review (Voice, Speech & Multimodal, dictation and meeting notes) — 2026-10-24
  'openwhispr-review',
  // Voicebox review (Voice, Speech & Multimodal, local voice cloning, text-to-speech and dictation) — 2026-10-26
  'voicebox-review',
  'krita-ai-diffusion-review',
  'faster-whisper-review',
  'voz-review',
  'dograh-review',
  // exo review — 2026-09-12
  'exo-review',
  'piper-tts-review',
  // Category comparison guide for voice-audio (all 9 locales) — generated table, see apps/compare-schema.ts
  'local-llm-voice-audio-compared',
  // Category comparison guide for images-video (all 9 locales) — generated table, see apps/compare-schema.ts
  'local-llm-images-video-compared',
  // Category comparison guide for run-serve (all 9 locales) — generated table, see apps/compare-schema.ts
  'local-llm-run-serve-compared',
  // Category comparison guide for knowledge-retrieval (all 9 locales) — generated table, see apps/compare-schema.ts
  'local-llm-knowledge-retrieval-compared',
  // Category comparison guide for chat-assistants (all 9 locales) — generated table, see apps/compare-schema.ts
  'local-llm-chat-assistants-compared',
  // Category comparison guide for code-development (all 9 locales) — generated table, see apps/compare-schema.ts
  'local-llm-code-development-compared',
  // Category comparison guide for documents-research / document parsing (all 9 locales, risk gate PASS 10/10) — generated table, see apps/compare-schema.ts
  'local-pdf-parsers-compared',
  'local-ai-camera-smart-home-compared',
  'local-ai-writing-document-apps-compared',
  'local-ai-chat-with-data-compared',
  'local-ai-browser-sidebars-compared',
  'local-ai-translation-apps-compared',
  'local-ai-video-editing-compared',
  'best-offline-speech-to-text-apps',
  'local-ai-notes-apps-compared',
  'best-local-ai-roleplay-companion-apps-for-windows',
  'best-local-text-to-speech-apps-open-source',
  'best-local-text-to-speech-apps-for-windows',
  'best-local-ai-photo-libraries-for-windows',
  'best-local-photo-editing-upscaling-apps-for-windows',
  'best-local-photo-editing-upscaling-apps-for-mac',
  'best-local-image-generation-apps-for-mac',
  'local-mcp-servers-compared',
  'best-local-ai-search-apps-open-source',
  'best-local-ai-search-apps-for-windows',
  'best-local-ai-search-apps-for-mac',
  'local-ai-personal-assistants-compared',
  'local-ai-agents-compared',
  'best-local-ocr-apps-for-windows',
  'best-local-ocr-apps-for-mac',
  'local-ai-meeting-notes-apps-compared',
  'best-local-ai-photo-libraries-for-mac',
  'best-local-inference-engines-for-windows',
  'best-local-inference-engines-for-mac',
  'local-ai-dictation-apps-compared',
  'best-local-computer-use-agents-for-mac',
  'best-local-ai-agents-open-source',
  'best-local-ai-agents-for-windows',
  'best-local-ai-agents-for-mac',
  'best-local-ai-chat-apps-offline',
  'best-local-ai-chat-apps-open-source',
  'best-local-ai-chat-apps-for-linux',
  'local-ai-speech-to-text-apps-compared',
  'best-local-chat-with-documents-apps-for-windows',
  'best-local-chat-with-documents-apps-for-mac',
  'best-local-chat-with-documents-apps-for-android',
  'best-local-mcp-servers-offline',
  'best-local-mcp-servers-for-linux',
  'best-local-mcp-servers-for-windows',
  'best-local-mcp-servers-for-mac',
  'best-local-ai-meeting-notes-apps-open-source',
  'best-local-ai-meeting-notes-apps-for-windows',
  'best-local-ai-personal-assistants-for-windows',
  'best-local-ai-personal-assistants-for-mac',
  'best-local-ai-personal-assistants-for-iphone',
  'best-local-ai-personal-assistants-for-android',
  'best-local-ai-meeting-notes-apps-for-mac',
  'best-local-ai-meeting-notes-apps-for-iphone',
  'best-local-ai-notes-apps-for-mac',
  'best-offline-dictation-apps-for-windows',
  'best-offline-dictation-apps-for-mac',
  'best-offline-dictation-apps-for-iphone',
  'best-offline-dictation-apps-for-android',
  'best-offline-speech-to-text-apps-for-windows',
  'best-offline-speech-to-text-apps-for-mac',
  'best-offline-speech-to-text-apps-for-iphone',
  'best-free-open-source-local-ai-apps',
  'best-local-ai-apps-for-raspberry-pi',
  'best-local-ai-apps-for-ipad',
  'best-local-ai-apps-for-linux',
  'best-local-ai-roleplay-companion-apps',
  'best-local-ai-apps-for-windows',
  'best-local-ai-security-camera-apps',
  'best-local-voice-cloning-apps',
  'best-local-video-generation-apps',
  'best-local-ai-music-audio-apps',
  'best-local-ai-video-editing-apps',
  'best-local-ai-writing-apps',
  'best-local-ai-workflow-builders',
  'best-local-subtitle-dubbing-apps',
  'best-local-ai-photo-libraries',
  'best-local-ocr-apps',
  'best-local-text-to-speech-apps',
  'best-local-terminal-coding-agents',
  'best-local-photo-editing-upscaling-apps',
  'best-local-image-generation-apps',
  'best-local-ai-code-assistants',
  'best-local-computer-use-agents',
  'best-local-ai-notes-apps',
  'best-offline-translation-apps',
  'best-local-ai-agents',
  'best-local-mcp-servers',
  'best-local-ai-search-apps',
  'best-local-ai-chat-apps',
  'best-local-inference-engines',
  'best-local-ai-meeting-notes-apps',
  'best-local-ai-personal-assistants',
  'best-offline-dictation-apps',
  'local-ai-photo-editing-upscaling-compared',
  // Category comparison guide for train-operate (all 9 locales) — generated table, see apps/compare-schema.ts
  'local-llm-train-operate-compared',
  'coqui-tts-review',
  'xtts-v2-review',
  'bark-tts-review',
  'styletts-2-review',
  'piper-vs-kokoro-tts',
  'piper-vs-chatterbox-tts',
  'kokoro-vs-elevenlabs',
  'chatterbox-vs-elevenlabs',
  'best-tts-for-ollama',
  'best-local-tts-raspberry-pi',
  'best-local-tts-mac',
  'best-local-tts-nvidia-gpu',
  'llava-review',
  'ollama-vision-models-review',
  'idefics-review',
  'mlc-chat-review',

  // PocketPal AI review (Mobile & Edge LLMs) — 2026-09-05
  'pocketpal-ai-review',
  'google-ai-edge-gallery-review',

  // Private LLM review (Mobile & Edge LLMs) — 2026-09-05
  'private-llm-review',

  // Off Grid AI review (Mobile & Edge LLMs) — 2026-09-12
  'off-grid-ai-review',

  // Pocket AI - No Internet review (Mobile & Edge LLMs) — 2026-09-11
  'pocket-ai-review',
  // PAIOS review (Mobile & Edge LLMs) — 2026-10-02
  'paios-review',

  // Stable Diffusion review (Image & Video Generation) — 2026-09-05
  'stable-diffusion-review',

  // AMD GAIA review — 2026-09-12
  'amd-gaia-review',
  // Foundry Local review — 2026-09-12
  'foundry-local-review',
  // Ollama review — 2026-09-12
  'ollama-review',
  // Hyperlink (Nexa AI) review — 2026-09-12
  'hyperlink-nexa-review',
  // LM Studio review — 2026-09-12
  'lm-studio-review',

  // llama.cpp explainer — 2026-09-05
  'llama-cpp-explained',

  // TensorRT-LLM explainer — 2026-09-06
  'tensorrt-llm-explained',
  // Chapper review (Mobile & Edge LLMs) — 2026-09-06
  'chapper-review',

  // ControlNet review (Image & Video Generation) — 2026-09-06
  'controlnet-review',

  // Maid review (Mobile & Edge LLMs) — 2026-09-06
  'maid-review',

  // SwarmUI (formerly StableSwarmUI) review (Image & Video Generation) — 2026-09-06
  'stableswarmui-review',

  // Fooocus review (Image & Video Generation) — 2026-09-06
  'fooocus-review',

  // InvokeAI review (Image & Video Generation) — 2026-09-06
  'invokeai-review',

  // AUTOMATIC1111 WebUI review (Image & Video Generation) — 2026-09-06
  'automatic1111-review',

  // LLM Farm review (Mobile & Edge LLMs) — 2026-09-06
  'llm-farm-review',

  // Layla review (Mobile & Edge LLMs) — 2026-09-06
  'layla-review',

  // ComfyUI review (Image & Video Generation) — 2026-09-06
  'comfyui-review',

  // RikkaHub review (Mobile & Edge LLMs) — 2026-09-06
  'rikkahub-review',

  // AnythingLLM Mobile review (Mobile & Edge LLMs) — 2026-09-06
  'anythingllm-mobile-review',

  // vLLM explainer — 2026-09-06
  'vllm-explained',
  // LocalAI explainer — 2026-09-06
  'localai-explained',
  // SGLang explainer — 2026-09-06
  'sglang-explained',
  // Llamafile explainer — 2026-09-07
  'llamafile-explained',
  // MLX-LM explainer — 2026-09-07
  'mlx-lm-explained',
  'unsloth-review',
  // LiteLLM review — 2026-09-14
  'litellm-review',
  // LLaMA-Factory review — 2026-09-14
  'llama-factory-review',
  // Multica review — 2026-09-14
  'multica-review',
  // MLC LLM explainer — 2026-09-07
  'mlc-llm-explained',
  // KoboldCpp review — 2026-09-07
  'koboldcpp-review',
  // ExLlamaV2 explainer — 2026-09-07
  'exllamav2-explained',
  // Agent frameworks series — 2026-09-07 (SuperAGI review, 8/14)
  'superagi-review',
  // ToolNeuron review — 2026-09-12
  'toolneuron-review',
  // LocalAI (ApexCreator) review — 2026-09-12
  'localai-apexcreator-review',
  // DiffusionBee review — 2026-09-12
  'diffusionbee-review',
  'easy-diffusion-review',
  // MacWhisper review — 2026-09-12
  'macwhisper-review',
  // AquaVoice review — 2026-10-03
  'aquavoice-review',
  // Solair AI review — 2026-09-12
  'solair-ai-review',
  'kilo-code-review',
  // n8n review — 2026-09-12
  'n8n-review',
  // Agnai, MetaGPT, RisuAI single-subject reviews — 2026-09-12
  'agnai-review',
  'metagpt-review',
  'risuai-review',
  'rakugo-review',
  // HiWaifu review (Creative & Roleplay) — 2026-10-17
  'hiwaifu-review',
  // Zed review — 2026-09-12
  'zed-review',
  // GitHub Copilot CLI review — 2026-09-12
  'github-copilot-cli-review',
  // Copilot for Obsidian review — 2026-09-12
  'copilot-for-obsidian-review',
  // NVIDIA Project G-Assist review — 2026-09-12
  'nvidia-g-assist-review',
  // GPUStack review — 2026-09-12
  'gpustack-review',
  // BMO Chatbot review — 2026-09-12
  'bmo-chatbot-review',
  // Text Generator review — 2026-09-12
  'text-generator-review',
  // Odysseus review (Batch 21) — 2026-09-12
  'odysseus-review',
  // PhoneClaw review (Batch 21) — 2026-09-12
  'phoneclaw-review',
  // Ypipe review (Batch 21) — 2026-09-12
  'ypipe-review',
  // logseq-copilot review — 2026-09-12
  'logseq-copilot-review',
  // Joplin AI Agent review — 2026-09-12
  'joplin-ai-agent-review',
  // Smart Connections review — 2026-09-12
  'smart-connections-review',
  // nanobot review (HKUDS/nanobot) — 2026-09-14
  'nanobot-review',
  // FeatureAppPost batch 1 (first 10 of the 2026-09-18 directory additions) — 2026-09-18
  'siyuan-review',
  'milvus-review',
  'langchain-chatchat-review',
  'langfuse-review',
  'qdrant-review',
  'meetily-review',
  'cognee-review',
  'chroma-review',
  'karakeep-review',
  'omlx-review',
  // FeatureAppPost batch 2 (next 10 of the 2026-09-18 directory additions) — 2026-09-19
  'weaviate-review',
  'self-hosted-ai-starter-kit-review',
  'stable-diffusion-forge-review',
  'openllm-review',
  'blinko-review',
  'local-deep-research-review',
  'aiclient2api-review',
  'dynamo-review',
  'lmdeploy-review',
  'agentic-inbox-review',
  // FeatureAppPost batch 3 (ranks 11-20 of the 2026-09-18 directory additions) — 2026-09-19
  'plano-review',
  'turbo-fieldfare-review',
  'clawrouter-review',
  'dreamserver-review',
  'intentkit-review',
  'funclip-review',
  'mission-control-review',
  'kserve-review',
  'baserow-review',
  'firecrawl-review',
  'shimmy-review',
  'longmemory-review',
  'lorax-review',
  'rapid-mlx-review',
  'farfalle-review',
  'surf-review',
  'claude-code-local-review',
  'sidekick-review',
  'lastbrowser-review',
  'browseros-review',
  'lucebox-review',
  'little-coder-review',
  'translate-books-with-llms-review',
  'openai-edge-tts-review',
  'ollitert-review',
  'parlor-review',
  'izwi-review',
  'vllm-mlx-review',
  'mlx-audio-review',
  'mlxcel-review',
  'mlx-serve-review',
  'willow-inference-server-review',
  'web-search-mcp-review',
  'candle-vllm-review',
  'swiftlm-review',
  'radiant-canvas',

  // Ollama Local AI review (Mobile & Edge LLMs) — 2026-10-02
  'ollama-local-ai-review',

  // Private Mind review (Mobile & Edge LLMs) — 2026-10-03
  'private-mind-review',
  // MemoryAI review (Mobile & Edge LLMs) — 2026-10-19
  'memoryai-review',
  'perfect-memory-review',
  'meetini-review',
  // Laria, Mobile LM Server, On Device LLM reviews (Android chat apps) — 2026-10-26, published indexed (index gate)
  'laria-review',
  'chaterminal-review',
  'on-device-llm-review',
  // On-Device AI Translator review (Mobile & Edge LLMs) — 2026-10-24
  'on-device-ai-translator-review',
  // Castmates review (Mobile & Edge LLMs) — 2026-10-19
  'castmates-review',
  // Pajdo review (Mobile & Edge LLMs) — 2026-10-26
  'pajdo-review',
  // TecAdRiseBot review (Local AI Agents & Tool Use) — 2026-10-28
  'tecadrisebot-review',
  // SurfSense review (RAG & Document Chat) — 2026-10-21
  'surfsense-review',
  // Strata review (Run & Serve, inference engine) — 2026-10-23
  'strata-review',
  'basalt-review',
  'splash-review',
  // Coil review (Autonomous agents, Mac agent harness) — 2026-10-24
  'coil-review',
  'phone-harness-review',
  // Kruvo review (Autonomous agents, desktop AI coworker for Windows and macOS) — 2026-10-24
  'kruvo-review',
  // LocalGhost review (personal assistants, self-hosted) — 2026-10-24
  'localghost-review',
  // Nekoni review (personal assistants, self-hosted agent + iPhone companion) — 2026-10-24
  'nekoni-review',
  // LLM Studio Go review (Mobile & Edge LLMs, iPhone/iPad) — 2026-10-24
  'llm-studio-go-review',
  // Zero1LLM review (general chat client, desktop) — 2026-10-24
  'zero1llm-review',
  // SpeechBrain review (Voice & Audio, speech toolkit) — 2026-10-23
  'speechbrain-review',
  // OpenClient review (Chat apps, Apple client for Ollama/LiteLLM) — 2026-10-24
  'openclient-review',
  // LocalMCP review (Personal Assistants, local MCP server for Mac data) — 2026-10-24
  'localmcp-review',
  // LibreDB Studio review (Coding Assistants, SQL editor with optional local AI) — 2026-10-23
  'libredb-studio-review',
  // OpenRAG review (RAG & Document Chat) — 2026-10-23
  'openrag-review',
  // Arynwood MCP review (Easiest Desktop Apps, chat client) — 2026-10-24
  'arynwood-mcp-review',
  // LocalMindAI review (Mobile & Edge LLMs) — 2026-10-24
  'localmindai-review',
  // Murmur review (Voice, Speech & Multimodal, iPhone AI music generator) — 2026-10-24
  'murmur-review',
  // fullmoon review (Mobile & Edge LLMs, free MIT offline chat app for iPhone/iPad/Mac, stale since 2025) — 2026-10-30
  'fullmoon-review',
  'reins-review',
  'conduit-review',
  'phantasm-review',
  'hillnote-review',
  'trilium-notes-review',
  'ramen-review',
  'llm-vision-review',
  // picoclaw review (sipeed/picoclaw) — 2026-11-01
  'picoclaw-review',
  // Scrypted review (Voice, Speech & Multimodal, camera/NVR platform with optional local LLM summaries) — 2026-11-01
  'scrypted-review',
  'screenpipe-review',
  'openhuman-review',
  'dyad-review',
  'genoffice-review',
  // Modly review (local image/prompt-to-3D generation) — 2026-11-20
  'modly-review',
  // Open Generative AI review (image/video studio, Muapi API + local engines) — 2026-11-18
  'open-generative-ai-review',
  'labelme-review',
  'openwork-review',
  'airi-review',
  // Utsuwa review (Roleplay & companions, open-source AGPL-3.0 AI companion with 3D VRM avatar for browser, Windows, macOS and Linux; hybrid) — 2026-12-24
  'utsuwa-review',
  'inbox-zero-review',
  'inboxly-review',
  'browser-use-review',
  'nanobrowser-review',
  'pagegrok-review',
  'cc-switch-review',
  'skales-review',
  'halo-review',
  'yovoice-review',
  'voicestudio-review',
  'open-science-desktop-review',
  'cozyclay-review',
  'papersgpt-review',
  'solomd-review',
  'nativ-review',
  'newelle-review',
  'oleafly-review',
  'rescript-review',
  'minutes-review',
  'doodlenote-review',
  'sokuji-review',
  'aqbot-review',
  // Lyonesse review (Voice, Speech & Multimodal, iPhone/iPad/Mac transcription) — 2026-10-26
  'lyonesse-review',
  'open-llm-vtuber-review',
  'presenton-review',
  // Buzz review (Voice, Speech & Multimodal, free offline Whisper transcription app) - 2026-10-24
  'buzz-captions-review',
  // Logseq review (Productivity & Knowledge Tools, core note-taking app) — 2026-10-24
  'logseq-review',
  // Anarlog review (Voice, Speech & Multimodal, bot-free AI meeting notepad, formerly Hyprnote) — 2026-10-24
  'anarlog-review',
  // SearXNG review (RAG & Document Chat, self-hosted web-search backend) — 2026-10-24
  'searxng-review',
  // Linkwarden review (Productivity & Knowledge Tools, self-hosted bookmark manager) — 2026-10-24
  'linkwarden-review',
  // Kuku review (Productivity & Knowledge Tools, Mac Markdown notes with Gemini AI chat and on-device meeting notes) — 2026-12-24
  'kuku-review',
  // Feeds Fun review (Productivity & Knowledge Tools, self-hosted news reader with LLM tagging) — 2026-12-24
  'feeds-fun-review',
  // Tolaria review (Productivity & Knowledge Tools, Markdown notes with Git and AI agents) — 2026-10-24
  'tolaria-review',
  // Subtitle Edit review (Voice, Speech & Multimodal, subtitle editor with local Whisper and auto-translate) — 2026-10-24
  'subtitle-edit-review',
  // Tero Subtitler review (Overview & Reference, free open-source subtitle editor with optional Whisper audio-to-text, Windows/macOS/Linux) — 2026-12-24
  'tero-subtitler-review',
  // Home Assistant Assist review (Voice, Speech & Multimodal, voice pipeline inside Home Assistant) — 2026-10-24
  'home-assistant-assist-review',
  // home-generative-agent review (goruck/home-generative-agent) — 2026-11-01
  'home-generative-agent-review',
  // Open Voice OS review (Voice, Speech & Multimodal, community open-source voice assistant platform) — 2026-11-01
  'openvoiceos-review',
  // Ente Photos review (Images & Video, encrypted photo backup with on-device AI search) — 2026-10-24
  'ente-photos-review',
  'local-operator-review',
  // IIMAGINE Desktop review (Easiest Desktop Apps, open-source local chat app) — 2026-10-24
  'iimagine-desktop-review',
  // Zeno review (Local AI Agents & Tool Use, macOS local AI workspace by Icosa Computing) — 2026-10-24
  'zeno-review',
  'asiden-review',
  // KernelAI review (Mobile & Edge LLMs, free offline chat app for iPhone/iPad/Android) — 2026-10-24
  'kernelai-review',
  // Llama app (llama.app) review (Easiest Desktop Apps) — 2026-10-24
  'llama-app-review',
  // Llamatik review (Mobile & Edge LLMs) — 2026-10-19
  'llamatik-review',
  // Caelum review (Mobile & Edge LLMs) — 2026-10-19
  'caelum-review',
  // LM Mini review (Mobile & Edge LLMs) — 2026-10-24
  'lm-mini-review',
  // Compass - Local AI review (Mobile & Edge LLMs) — 2026-10-26
  'compass-local-ai-review',
  // Cloak: Local AI review (Mobile & Edge LLMs) — 2026-10-30
  'cloak-local-ai-review',
  'greencube-review',
  'kai-9000-review',
  // CompactifAI APP review (Mobile & Edge LLMs) — 2026-10-24
  'compactifai-app-review',
  // PocketLLM Lite review (Android local-first chat app, MIT) — 2026-10-24
  'blorple-review',
  'ensu-review',
  // Obscurify review (Local AI Agents & Tool Use) — 2026-10-23
  'obscurify-review',
  // Frankly AI review (Mobile & Edge LLMs) — 2026-10-24
  'frankly-ai-review',
  'haplo-ai-review',

  // Genva review (Image & Video Generation) — 2026-10-24
  'genva-review',

  // LLM Hub review (Mobile & Edge LLMs) — 2026-10-03
  'llm-hub-review',
  'lm-playground-review',
  'localmind-review',

  // TokForge review (Mobile & Edge LLMs) — 2026-10-03
  'tokforge-review',
  'local-ai-geetmark-review',
  'local-ai-mail-review',
  'pcai-photo-retouch-review',
  'honey-llm-review',
  'secret-ai-review',
  'swerve-ai-review',
  'friedrichai-review',
  'snug-protocol-review',
  'spiritbox-ultimate-review',

  // Oscilla review (Mobile & Edge LLMs) — 2026-10-04
  'oscilla-review',

  // Tina review (Mobile & Edge LLMs) — 2026-10-04
  'tina-review',
  'return-editor-review',

  // MLXHub review (Mobile & Edge LLMs) — 2026-10-05
  'mlxhub-review',

  // Local AI Chat Pocket review (Mobile & Edge LLMs) — 2026-10-06
  'local-ai-chat-pocket-review',
  // AnyLLM review (Mobile & Edge LLMs) — 2026-10-17
  'anyllm-review',

  // AI CutoutWerk review (Image editing, iOS/macOS) — 2026-10-16
  'ai-cutoutwerk-review',
  'openmontage-review',
  // ECC review (Code & Development: agent toolkit) — 2026-10-23
  'ecc-review',

  // PixlStash review (Image & Video Generation) — 2026-10-17
  'pixlstash-review',
  'photoprism-review',
  'photoview-review',
  'immich-review',
  'evershelf-review',
  'facet-review',
  'excire-foto-review',
  'mylio-photos-review',
  'acdsee-photo-studio-ultimate-review',
  'photomator-review',
  'luminar-neo-review',
  'aftershoot-review',
  'pixelmator-pro-review',
  'on1-photo-raw-review',
  'tonfotos-review',
  'ai-file-sorter-review',
  'home-gallery-review',

  // Whisper Notes review (Voice, Speech & Multimodal) — 2026-10-18
  'whisper-notes-review',
  'aiko-review',
  'weesper-transcribe-review',
  'amical-review',
  'argos-translate-review',
  'linguister-review',
  'dayflow-review',
  'ai-notebook-review',
  'univocal-review',
  'openmausbot-review',
  'stirling-pdf-review',
  'local-ai-on-android-guide',
  'local-ai-on-iphone-guide',
  'stratosort-review',
  'sprich-review',
  'weesper-neon-flow-review',
  'whispy-review',
  'pixafind-review',
  'refto-review',
  'rin-chat-review',
  'sablate-review',

  // TranscriptionSuite review (Voice, Speech & Multimodal) — 2026-10-18
  'transcriptionsuite-review',

  // Parrot review (Voice, Speech & Multimodal) — 2026-10-18
  'parrot-review',
  'xberg-review',
  'readanydoc-review',
  'chattermate-review',

  // PDF parser reviews — 2026-11-16
  'marker-review',
  'docling-review',
  'opendataloader-pdf-review',
  'nutrient-review',
  'mineru-review',
  'unstructured-review',
  'memex-review',
  'fablecut-review',
  'openshorts-review',
  'lexora-review',
  'alpaca-review',
  'kition-review',
  'pooled-review',
  'askimo-review',
  'reactive-resume-review',
  'paperclip-review',
  'next-ai-draw-io-review',
  'ultimate-vocal-remover-review',
  'oriveo-review',
  'open-paper-review',
  'sentient-os-review',
  'remynd-review',
  'rowboat-review',
  'pyvideotrans-review',
  'brave-leo-review',
  'qwenpaw-review',
  'lobsterai-review',
  'videolingo-review',
  'witsy-review',
  'aloe-scribe-review',
  'openscribe-review',
  'note67-review',
  'synfu-review',
  'voicely-review',
  'vow-ask-your-files-review',
  'indie-ingenuity-compass-review',
  'onetrainer-review',
  'pr-agent-review',
  'openqodex-review',
  'fabric-review',
  'bolt-diy-review',
  'myagents-review',
  'libretranslate-review',
  'gamestringer-review',
  't3-code-review',
  // Humla review (Voice, Speech & Multimodal, free open-source AI meeting notepad for Apple Silicon Macs) — 2026-11-19
  'humla-review',
  'llmfit-review',
  'orca-review',
  'valo-review',
  'webbrain-review',
  'nativemind-review',
  'audiosmith-review',
  'atomic-review',
  // Wafflenote review (Voice, Speech & Multimodal, bot-free meeting notes, local by default) — 2026-12-04
  'wafflenote-review',
  'thunai-edge-review',
  'loyal-ai-review',
  'vostlinx-review',
  'outlier-review',
  // Pocketbot review (Mobile & Edge LLMs, private AI chat for iPhone and iPad) — 2026-12-05
  'pocketbot-review',
  // Chocky review (Mobile & Edge LLMs, offline assistant for iPhone, iPad and Mac with a model built in) — 2026-12-07
  'chocky-review',
  'nosignal-ai-review',
  'local-ai-huaxiaoman-review',
  // Locul review (Overview & Reference, scheduled AI bots with note memory, Mac and Windows) — 2026-12-14
  'locul-review',
  'exprism-review',
  // Vanta review (Mobile & Edge LLMs, iPhone/iPad client for own server, on-device models and own API keys) — 2026-12-12
  'vanta-client-review',
  // DiffusionBear review (Image & Video Generation, free MIT image studio for Apple silicon Macs on MLX) — 2026-12-07
  'diffusionbear-review',
  // Amuse review (Image & Video Generation, free Windows studio for local image, video, audio and text generation on NVIDIA/AMD/Intel GPUs and Ryzen AI NPUs) — 2026-12-23
  'amuse-review',
  // Keeploop review (MCP servers & skills / personal assistants, Mac menu-bar connector for Mail, Calendar, Messages, Notes, Contacts and Slack; hybrid) — 2026-12-24
  'keeploop-review',
  // Raycast review (Overview & Reference, Mac and Windows launcher whose Raycast AI uses cloud models and, on the Pro plan, local models through Ollama; hybrid) — 2026-12-24
  'raycast-review',
  'enconvo-review',
  // Kerlig review (Overview & Reference, Mac writing and chat app with own API keys and Ollama, LM Studio and Apple Foundation Models as local options per the maker; hybrid) — 2026-12-24
  'kerlig-review',
  'immersive-translate-review',
  'chatwise-review',
  // Stability Matrix review (Image & Video Generation, free AGPL-3.0 desktop package manager and launcher for local Stable Diffusion UIs such as ComfyUI) — 2026-12-24
  'stability-matrix-review',
  // DaVinci Resolve Studio review (Image & Video Generation, paid closed-source video suite; DaVinci Neural Engine AI tools, hybrid) — 2026-12-24
  'davinci-resolve-studio-review',
  // Guaardvark review (Images & Video, free MIT self-hosted AI studio with local chat and RAG, agents and video, image, music and voice generation) — 2026-12-24
  'guaardvark-review',
  // Upscayl review (Overview & Reference, free AGPL-3.0 desktop AI image upscaler for Windows, macOS and Linux built on Real-ESRGAN and NCNN/Vulkan) — 2026-12-24
  'topaz-photo-review',
  'upscayl-review',
  // Topaz Gigapixel review (Image & Video Generation, paid Mac and Windows desktop AI image upscaler with local rendering and optional cloud rendering, per the maker) — 2026-12-24
  'topaz-gigapixel-review',
  'unbagrnd-review',
  // ALH Pro review (Overview & Reference, free GPL-3.0 local AI video/image upscaler and frame interpolator for Windows and Android) — 2026-12-24
  'alh-pro-review',
  // ThunderAI review (Productivity & Knowledge Tools, free GPL-3.0 Thunderbird add-on for email replies, summaries, translation and tagging with ChatGPT, Gemini, Claude, Ollama or an OpenAI-compatible server; hybrid) — 2026-12-24
  'thunderai-review',
  'phosphene-review',
  'llm-radar-review',
  'docsgpt-review',
  'notely-voice-review',
  'voiceink-review',
  // Superwhisper review (Overview & Reference, dictation for Mac/Windows/Linux/iOS/Android, local + cloud models) — 2026-12-23
  'superwhisper-review',
  'typingmind-review',
  'brainsoup-review',
  // Yap review (Overview & Reference, free MIT Mac dictation app, Apple on-device Speech framework) — 2026-12-24
  'yap-dictation-review',
  // Phorminx review (Overview & Reference, open-source Windows dictation and meeting app, speech and Ollama models on the PC per the maker) — 2026-12-24
  'phorminx-review',
  // Bloks review (Overview & Reference, free FSL-1.1-MIT desktop app that runs a team of AI agents on the user's computer) — 2026-12-24
  'bloks-review',
  // Vibe review (Overview & Reference, free MIT transcription app for audio and video on Windows/macOS/Linux, local speech models) — 2026-12-23
  'vibe-transcribe-review',
  // open-wispr review (Overview & Reference, free MIT push-to-talk dictation for Mac on Apple Silicon, whisper.cpp) — 2026-12-24
  'open-wispr-review',
  // LocalText2Voice review (Overview & Reference, free MIT Windows app for long-form text-to-speech with local engines and optional cloud APIs) — 2026-12-24
  'localtext2voice-review',
  // Dictate Keyboard review (Overview & Reference, open-source Android voice keyboard, on-device models or own provider/server) — 2026-12-24
  'dictate-keyboard-review',
  // SpeakoFlow review (Overview & Reference, free MIT dictation + voice assistant + meeting notes for Windows/macOS/Linux, local by default, optional cloud on own key) — 2026-12-24
  'speakoflow-review',
  // FUTO Voice Input review (Overview & Reference, Android speech-to-text app, on-device per the maker, FUTO Source First License) — 2026-12-24
  'futo-voice-input-review',
  'macparakeet-review',
  'dicta-actnow-review',
  'murmure-review',
  'voicetypr-review',
  'voxtmini-review',
  'smart-second-brain-review',
  'openchatcut-review',
  'miosub-review',
  'smartsub-review',
  'note-companion-review',
  'appflowy-review',
  'writeopia-review',
  'everywhere-review',
  'notegen-review',
  'airunner-review',
  'orcah-studio-review',
  'affine-review',
  'grist-review',
  'silverbullet-review',
  'netron-review',
  'turnstone-review',
  'lekh-ai-review',
  'colloqio-review',
  'local-by-base-compute-review',
  'apfel-review',
  'docmost-review',
  'localsr-review',
  'mercury-cli-review',
  'localbrief-review',
  'vegaflow-review',
  'localdive-review',
  'media-search-review',
  'arden-review',
  'dux-review',
  'openflowkit-review',
  'kiln-review',
  'pygpt-review',
  'qownnotes-review',
  'kelivo-review',
  'applio-review',
  'chainner-review',
  // Topaz Video review (Overview & Reference, video enhancement for Windows and Mac, local GPU rendering + cloud rendering) — 2026-12-24
  'topaz-video-review',
  '5ire-review',
  'selene-review',
  'short-video-factory-review',
  'kangaroo-review',
  'codepilot-review',
  'row-bot-review',
  'chat2db-review',
  'pinokio-review',
  'deepchat-review',
  'open-notebook-review',
  'kotaemon-review',
  'librephotos-review',
  'pictaria-server-review',
  'frigate-review',
  'gpt-researcher-review',
  'fish-speech-review',
  'mtplx-review',
  'snapotter-review',
  'wake-review',
  'holaos-review',
  'terax-review',
  'wren-ai-review',
  'bambooai-review',
  'aipoch-open-science-review',
  'munder-difflin-review',
  'photonix-review',
  'subwave-review',
  'penecho-review',
  'meme-search-review',
  'lingarr-review',
  'weknora-review',
  'nocobase-review',
  'budibase-review',
  'tooljet-review',
  'kady-review',
  'activepieces-review',
  'unstract-review',
  'pipeshub-review',
  'pandawiki-review',
  'notediscovery-review',
  'docspell-review',
  'taxhacker-review',
  'morphic-review',

  'trailsnap-review',
  'nocodb-review',
  'typebot-review',
  'tabpilot-review',
  'opcode-review',
  'emdash-review',
  'sim-review',
  'chatwoot-review',
  'fastgpt-review',
  'langbot-review',
  'libre-webui-review',
  'label-studio-review',
  'browser-mcp-review',
  'lollms-webui-review',
  'cloud-cli-review',
  'codeg-review',
  '1panel-review',
  'repomix-review',
  'atlas-review',
  'pi-desktop-review',
  'cvat-review',
  'fiftyone-review',
  'claude-mem-review',
  'trendradar-review',
  'h2o-llm-studio-review',
  'agenta-review',
  'apache-maka-review',
  'claude-devtools-review',
  'openbitfun-review',
  'vibe-research-review',
  'chainforge-review',
  'lithe-review',
  'usertour-review',
  'claude-real-video-review',
  'memmy-agent-review',
  'mindfs-review',
  'openadapt-review',
  'inkeep-agents-review',
  'specstory-review',
  'hexabot-review',
  'synaplan-review',
  'frontman-review',
  'sleap-review',
  'kibitz-review',
  'rssbox-review',
  'avibe-review',
  'dagu-review',
  'compunity-review',
  'dictaflow-review',
  'martinloop-review',
  'vigil-soc-review',
  'ilastik-review',
  'lightning-pose-review',
  'seekerclaw-review',
  'devo-review',
  'olla-review',
  'tiledesk-review',
  'bankmcp-review',
  'audiototext-review',
  'my-virtual-office-review',
  'stella-review',
  'llmkube-review',
  'sdmetrics-review',
  'mattermost-agents-review',
  'orbi-review',
  'starcat-review',
  'claude-command-center-review',
  'inference-gateway-review',
  'appfl-review',
  'forge-orchestrator-review',
  'taskuary-review',
  'jenny-review',
  'swarm-workspace-manager-review',
  'nextcloud-assistant-review',
  'writher-review',
  'fed-biomed-review',
  'front-porch-ai-review',
  'doc-haus-review',
  'total-agent-memory-review',
  'paperwise-review',
  'taskyon-review',
  'capka-review',
  'eidon-ai-review',
  'pretype-review',
  'lunargate-review',
  'whisperstream-review',
  'transcribe-offline-review',
  'open-assistant-review',
  'llm-router-review',
  'remembra-review',
  'voxkey-review',
  'pathrule-review',
  'audiobud-review',
  'captain-memo-review',
  'napari-chat-assistant-review',
  'palace-review',
  'personalclaw-review',
  'diariz-review',
  'nox-review',
  'aiursoft-ollama-gateway-review',
  'nobodywho-chat-review',
  'llm-fw-review',
  'qube-review',
  'holdspeak-review',
  'marbor-review',
  'next-wiki-review',
  'remiai-review',
  'talk-dat-review',
  'zettabrain-rag-review',
  'chatz-review',
  'void-review',
  'tandem-browser-review',
  'flymd-review',
  'cellpose-review',
  'torrix-review',
  'avclabs-photo-enhancer-review',
  'blue-iris-review',
  'dictivo-review',
  'digikam-review',
  'izotope-nectar-review',
  'izotope-neoverb-review',
  'izotope-ozone-review',
  'izotope-rx-review',
  'gptlocalhost-review',
  'hovor-review',
  'memo-ai-review',
  'octipus-review',
  'omit-redact-review',
  'private-ai-models-review',
  'photolife-review',
  'radiant-photo-review',
  'sandbook-review',
  'scrieb-review',
  'sonible-pure-level-review',
  'sonible-pure-unmask-review',
  'sonible-smartchain-review',
  'sonible-smarteq-review',
  'speakup-review',
  'speechpulse-review',
  'videoproc-converter-ai-review',
  'voibe-review',
  'whisper-mate-review',
  'whisperian-review',
  'tts-webui-review',
  'usecomputer-review',
  'dictus-desktop-review',
  'aiden-review',
  'riffado-review',
  'ownpilot-review',
  'new-api-review',
  'hindsight-review',
  'kestra-review',
  'nanoclaw-review',
  'vibe-trading-review',
  'daily-stock-analysis-review',
  'moneyprinterturbo-review',
  'deeptutor-review',
  'ocrmypdf-review',
  'openmaic-review',
  'open-design-review',
  'opencodereview-review',
  'oh-my-pi-review',
  'aionui-review',
  'prefy-review',
  'tradingagents-review',
  'headroom-review',
  'graphify-review',
  'eigent-review',
  'mlflow-review',
  'promptfoo-review',
  'opik-review',
  'windmill-review',
  'codewhale-review',
  'concat-review',
  'maxun-review',
  'hyperframes-review',
  'shotcut-review',
  'rembg-review',
  'whisperx-review',
  'ebook2audiobook-review',
  'hyprwhspr-review',
  'vocalinux-review',
  'muesli-review',
  'cotabby-review',
  'code-review-graph-review',
  'kodus-review',
  'obot-review',
  'qmd-review',
  'openchamber-review',
  'papra-review',
  'basic-memory-review',
  'zoneminder-review',
  'viseron-review',
  'openscreen-review',
  'the-anime-scripter-review',
  'text-grab-review',
  'koharu-review',
  'read-frog-review',
  'esearch-review',
  'pictopy-review',
  'local-lens-review',
  'calibraw-review',
  'stranslate-review',
  'snow-shot-review',
  'pdf-craft-review',
  'translate-it-review',
  'gptme-review',
  'hollama-review',
  'memanto-review',
  'erudi-review',
  'audioscript-review',
  'delive-review',
  'mediachef-review',
  'whispaste-review',
  'transub-review',
  'tomoru-review',
  'rollfilm-review',
  'baocut-review',
  'commonplace-review',
  'lumina-review',
  'agentgateway-review',
  'llm-d-review',
  'mcphub-review',
  'toolhive-review',
  'markra-review',
  'nowen-note-review',
  'holmesgpt-review',
  'eca-review',
  'ralph-tui-review',
  'roborev-review',
  'devoxxgenie-review',
  'codanna-review',
  'sourcebot-review',
  'ramalama-review',
  'rapidocr-review',
  'rembrandt-review',
  'nextgenup-review',
  'remiqora-review',
  'neural-amp-modeler-review',
  'aurora-sre-review',
  'blurt-review',
  'chordvox-review',
  'grimoire-review',
  'higress-review',
  'lexicon-review',
  'marimo-review',
  'mirobody-review',
  'oh-my-ppt-review',
  'ollaya-review',
  'openasr-review',
  'openresearch-review',
  'orange-data-mining-review',
  'peekaboo-review',
  'rag-assistant-for-zotero-review',
  'ranuts-document-review',
  'talkify-review',
  'tensorsharp-review',
  'vocamac-review',
  'xerj-review',
  'paperless-ngx-review',
  'paddleocr-review',
  'pdfmathtranslate-review',
  'skyvern-review',
  'pi-coding-agent-review',
  'deerflow-review',
  'crush-review',
  'agenticseek-review',
  'astrbot-review',
  'cowagent-review',
  'lunatranslator-review',
  'easydict-review',
  'darktable-review',
  'rapidraw-review',
  'vidbee-review',
  'kiss-translator-review',
  'agentmemory-review',
  'agno-review',
  'archon-review',
  'autoclip-review',
  'axolotl-review',
  'bisheng-review',
  'cactus-review',
  'codecompanion-nvim-review',
  'codex-cli-review',
  'crawl4ai-review',
  'cua-review',
  'db-gpt-review',
  'funasr-review',
  'garak-review',
  'hermes-desktop-review',
  'jcode-review',
  'kdenlive-review',
  'llama-swap-review',
  'magnitude-review',
  'masscode-review',
  'mastra-review',
  'mem0-review',
  'memos-review',
  'memu-review',
  'opengym-review',
  'openviking-review',
  'phoenix-review',
  'ruoyi-ai-review',
  'semantica-review',
  'sqlbot-review',
  'webllm-review',
  'bifrost-review',
  'code-graph-rag-review',
  'codeburn-review',
  'cog-review',
  'digup-review',
  'engram-review',
  'falkordb-review',
  'geniex-review',
  'genkit-review',
  'hex-review',
  'linger-review',
  'litert-lm-review',
  'litgpt-review',
  'ludwig-review',
  'manifest-llm-gateway-review',
  'nullclaw-review',
  'opencompass-review',
  'openmed-review',
  'openvino-review',
  'orkas-review',
  'vespa-review',
  'vllm-semantic-router-review',
  'yogurt-review',
  'strix-review',
  'pentagi-review',
  'ifixai-review',
  'skillspector-review',
  'discourse-ai-review',
  'kong-gateway-review',
  'helicone-review',
  'deepspeed-review',
  'colossalai-review',
  'megatron-lm-review',
  'faiss-review',
  'lmcache-review',
  'flashinfer-review',
  'vllm-omni-review',
  'triton-inference-server-review',
  'tensorflow-serving-review',
  'soup-review',
  'experiential-review',
  'openbot-review',
  'learnharness-review',
  'horizon-review',
  'quantdinger-review',
  'everos-review',
  'opencreator-review',
  'arcreel-review',
  'open-multi-agent-review',
  'dossier-review',
  'autorag-review',
  'lean-ctx-review',
  'reme-review',
  'memmachine-review',
  'mcp-memory-service-review',
  'ctranslate2-review',
  'fastflowlm-review',
  'roboflow-inference-review',
  'mercury-agent-review',
  'nanocoder-review',
  'zoo-code-review',
  'paca-review',
  'future-agi-review',
  'langwatch-review',
  'openlit-review',
  'nono-review',
  'whispering-review',
  'openless-review',
  'freeflow-review',
  'openoats-review',
  'morphik-core-review',
  'vexa-review',
  'bionic-gpt-review',
  'ltx-desktop-review',
  'mike-review',
  'rikai-translate-review',
  'lichtfeld-studio-review',
  'clearcam-review',
  'manga-image-translator-review',
  'openutau-review',
  'autosubs-review',
  'neuralnote-review',
  'vieneu-tts-review',
  'nodetool-review',
  'ohmyshot-review',
  'trex-review',
  'paddler-review',
  'llamastash-review',
  'dive-review',
  'nomily-review',
  'knownote-review',
  'abu-review',
  'observer-ai-review',
  'camera-ui-review',
  'lightnvr-review',
  'opennvr-review',
  'cowork-os-review',
  'isair-jarvis-review',
  'wingman-ai-review',
  'overtchat-review',
  'mimvox-review',
  'vocello-review',
  'pandrator-review',
  'sdai-review',
  'freestyle-review',
  'meeting-transcriber-review',
  'stenoai-review',
  'voquill-review',
  'opentypeless-review',
  'sayit-review',
  'apipark-review',
  'audioghost-ai-review',
  'autohand-code-review',
  'beetroot-review',
  'cicada-review',
  'cove-review',
  'dashai-review',
  'defthand-review',
  'docling-studio-review',
  'dodari-review',
  'gaia-review',
  'gomodel-review',
  'heard-review',
  'helix-review',
  'hippo-memory-review',
  'hob-review',
  'knovum-review',
  'kraken-review',
  'kronk-review',
  'localminidrama-review',
  'memorix-review',
  'mibee-nvr-review',
  'mika-review',
  'mindroom-review',
  'mirli-review',
  'omni-review',
  'openvino-model-server-review',
  'pagekin-review',
  'pasteguard-review',
  'pdfmathtranslate-next-review',
  'pinvou-agent-review',
  'pocket-tank-review',
  'project-maya-review',
  'qtranslate-review',
  'sourceweft-review',
  'superlocalmemory-review',
  'taos-review',
  'thclaws-review',
  'uteke-review',
  'wenlan-review',
  'librefang-review',
  'zeraix-review',
  'orbit-review',
  'opensubs-review',
  'arara-voice-review',
  'voltip-review',
  'llamactl-review',
  'better-vault-review',
  'nod-review',
  'flide-review',
  'dreamshift-review',
  'flyx-review',
  'superpicky-review',
  'iv-studio-review',
  'songe-review',
  'lettuceai-review',
  'synthadoc-review',
  'hermes-router-review',
  'algernon-review',
  'pmetal-review',
  'suparagent-review',
  'openhack-review',
  'keystone-review',
  'kwant-review',
  'kindi-review',
  'loors-review',
  'plinth-review',
  'verdict-review',
  'waifu2x-extension-gui-review',
  'openjet-review',
  'lumio-review',
  'autodoc-review',
  'gno-review',
  'phasyn-studio-review',
  'vapourkit-review',
  'frameshift-review',
  'kaman-ai-translator-review',
  'sillage-review',
  'ollama-client-review',
  'lilbee-review',
  'scanly-review',
  'zmninjang-review',
  'papyrus-review',
  'panelize-review',
  'click-n-translate-review',
  'rwkv-app-review',
  'cutawan-review',
  'tale-review',
  'nuxiva-review',
  'janus-review',
  'ocak-review',
  'plainsay-review',
  'vortelio-review',
  'nekko-agent-review',
  'jestype-review',
  'spokenly-review',
  'talat-review',
  'lumabrowser-review',
  'neomind-review',
  'opencodex-review',
  'echobird-review',
  'mix-studio-review',
  'ratica-review',
  'youcoded-review',
  'lucinate-review',
  'nurby-review',
  'joebro-review',
  'ambersight-review',
  'mold-review',
  'tater-review',
  'voxta-review',
  'offlinegpt-review',
  'lemolm-review',
  'm1k3-review',
  'kun-review',
  'minuspod-review',
  'lonelynathan-review',
  'draggy-review',
  'uniquechat-review',
  'captionshaper-review',
  'diction-review',
  'screenmind-review',
  'toshllm-review',
  'alzeo-review',
  'reelsaw-review',
  'reply-better-ai-review',
  'nosia-review',
  'tonguetype-review',
  'openwhisper-review',
  'blitztext-review',
  'enviouswispr-review',
  'turbollm-review',
  'shiyin-review',
  'kokon-review',
  'dodaios-review',
  'pibot-review',
  'hitoku-draft-review',
  'joanium-review',
  'quo-review',
  'tierlm-review',
  'deskdive-review',
  'openskydive-review',
  'mlx-studio-review',
  'backglance-review',
  'grux-ai-review',
  'inferpal-review',
  'cogitae-review',
  'inferencer-review',
  'ownai-review',
  'quobi-review',
  'verzeta-studio-review',
  'biscotti-review',
  'typewhisper-review',
  'hyperwhisper-review',
  'tuxtalk-review',
  'voconly-review',
  'vocaphone-review',
  'fregata-review',
  'aigoodbye-review',
  'askbotty-review',
  'cabin-ai-review',
  'clearminutes-review',
  'conjure-review',
  'dontkeep-review',
  'keysay-review',
  'lelau-review',
  'local-ai-notes-review',
  'localpix-review',
  'localmee-review',
  'metalmind-review',
  'mollama-review',
  'mortise-review',
  'newton-review',
  'nodal-review',
  'mura-review',
  'ondia-review',
  'pastura-review',
  'privacy-ai-review',
  'l3m-review',
  'basil-review',
  'private-transcriber-review',
  'radostllm-review',
  'ragondin-review',
  'resident-review',
  'scribekit-review',
  'thoth-ai-scribe-review',
  'ultrajournal-review',
  'viska-review',
  'vocatim-review',
  'ygor-review',
])

export const POWER_LLM_HUB_PUBLISHED = true

export function isPowerLLMArticlePublished(slug: string, _lang: string): boolean {
  return POWER_LLM_PUBLISHED_SLUGS.has(slug)
}

export function isPowerLLMHubPublished(_lang: string): boolean {
  return POWER_LLM_HUB_PUBLISHED
}
