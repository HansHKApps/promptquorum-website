// Maps URL slugs to article keys for the Power Local LLM cluster.
// All 35 slugs from the spec are registered here; only those with content in articles-barrel.ts
// will render real content — the rest fall through to the "Coming Soon" template.

export const POWER_LLM_SLUG_TO_KEY: Record<string, string> = {
  // Category 0 — Overview & Reference
  // Served at /directory (src/app/directory/page.tsx reads this map via
  // buildArticlePageElement) — do NOT remove; the old /power-local-llm/ URL is a 301.
  'local-llm-software-directory':                'local-llm-software-directory-2026',
  // AI & open-source license taxonomy — evergreen reference — 2026-09-03
  'ai-tool-licenses-explained':                  'ai-tool-licenses-explained',

  // Category 1 — Easiest Desktop Apps
  'lm-studio-vs-jan-vs-gpt4all':                 'lm-studio-vs-jan-vs-gpt4all-2026',
  'easiest-local-ai-app-windows-mac-linux':      'easiest-local-ai-app-windows-mac-linux',
  'local-ai-app-non-technical-users':            'local-ai-app-non-technical-users',
  'best-local-ai-app-low-end-pc':                'best-local-ai-app-low-end-pc',
  'local-ai-app-with-built-in-rag':              'local-ai-app-with-built-in-rag',

  // Category 2 — RAG & Document Chat
  'anythingllm-review':                          'anythingllm-review',
  'anythingllm-vs-privategpt-vs-openwebui-rag':  'anythingllm-vs-privategpt-vs-openwebui-rag',
  'local-rag-on-your-pdfs-step-by-step':         'local-rag-on-your-pdfs-step-by-step',
  'best-embedding-models-local-rag-2026':        'best-embedding-models-local-rag-2026',
  'chat-with-1000-pdfs-locally':                 'chat-with-1000-pdfs-locally',
  'local-rag-for-private-business-data':         'local-rag-for-private-business-data',

  // Category 3 — Coding Assistants
  'replace-github-copilot-with-local-llm':       'replace-github-copilot-with-local-llm',
  'continue-dev-vs-cline-vs-aider-local':        'continue-dev-vs-cline-vs-aider-local',
  'best-local-coding-models-2026':               'best-local-coding-models-2026',
  'local-coding-llm-without-internet':           'local-coding-llm-without-internet',
  'local-llm-code-review-ci-cd':                 'local-llm-code-review-ci-cd',
  // Bodega One Code review — 2026-09-03
  'bodega-one-code-review':                 'bodega-one-code-review-2026',

  // Category 4 — Local AI Agents & Tool Use
  'local-ai-agents-with-mcp':               'local-ai-agents-with-mcp',
  'best-local-models-tool-calling':         'best-local-models-tool-calling',
  'autonomous-local-agents-actually-work':       'autonomous-local-agents-actually-work',
  'autogpt-local-review':                   'autogpt-local-review-2026',
  'open-interpreter-review':                     'open-interpreter-review',
  'openclaw-review':                             'openclaw-review',
  'replace-zapier-with-local-ai-agents':         'replace-zapier-with-local-ai-agents',
  'local-ai-agents-business-workflows-eu-compliance': 'local-ai-agents-business-workflows-eu-compliance',
  'babyagi-review-autonomous-agent':             'babyagi-review-autonomous-agent',
  'hermes-agent-review':                    'hermes-agent-review-2026',
  'msty-go-review':                         'msty-go-review-2026',
  'msty-review':                             'msty-review',
  'enchanted-review':                        'enchanted-review',
  'boltai-review':                           'boltai-review',
  'recursechat-review':                      'recursechat-review',
  'jan-review':                              'jan-review',
  'locally-uncensored-review':                'locally-uncensored-review',
  'gpt4all-review':                          'gpt4all-review',
  'docker-model-runner-review':               'docker-model-runner-review',
  'runanywhere-review':                       'runanywhere-review',
  'draw-things-review':                      'draw-things-review',
  'ekorbia-review':                          'ekorbia-review',
  // HilbertRaum review — maker outreach — 2026-09-25
  'hilbertraum-review':                      'hilbertraum-review',

  // Category 5 — Creative & Roleplay
  'best-local-llm-creative-writing':        'best-local-llm-creative-writing',
  'sillytavern-vs-agnai-vs-risuai-roleplay':     'sillytavern-vs-agnai-vs-risuai-roleplay',
  // Clarifies MetaGPT (multi-agent dev framework) vs Agnai/RisuAI (roleplay chat) — 2026-09-05
  'metagpt-agnai-risuai-explained':              'metagpt-agnai-risuai-explained',
  'local-llm-prompts-for-fiction-writers':       'local-llm-prompts-for-fiction-writers',
  'uncensored-local-llm-creative-writing-ethics':'uncensored-local-llm-creative-writing-ethics',
  'uncensored-llm-models':                       'uncensored-llm-models',
  'local-llm-screenwriting-and-novel-drafting':  'local-llm-screenwriting-and-novel-drafting',
  'backyard-ai-review-local-roleplay':      'backyard-ai-review-local-roleplay-2026',

  // Category 6 — Mobile & Edge LLMs
  'best-local-llm-apps-iphone-2026':             'best-local-llm-apps-iphone-2026',
  'local-ai-on-iphone-guide':                    'local-ai-on-iphone-guide',
  'best-local-llm-apps-android-2026':            'best-local-llm-apps-android-2026',
  'local-ai-on-android-guide':                   'local-ai-on-android-guide',
  'best-local-llm-apps-mac':                     'best-local-llm-apps-mac',
  'local-llm-app-alternatives':                  'local-llm-app-alternatives',
  'loci-ai-review-offline-local-ai':             'loci-ai-review-offline-local-ai',
  'run-ai-on-tablet-ipad-android':               'run-ai-on-tablet-ipad-android',
  'mobile-llm-models-phi4-gemma-smollm':         'mobile-llm-models-phi4-gemma-smollm',
  'voice-assistant-local-mobile-offline':        'voice-assistant-local-mobile-offline',

  // Category 7 — Productivity & Knowledge Tools
  'local-llm-with-obsidian-2026':                'local-llm-with-obsidian-2026',
  'local-llm-with-logseq-and-joplin':            'local-llm-with-logseq-and-joplin',
  // AI plugins for Obsidian and Logseq — evergreen feature comparison — 2026-09-05
  'obsidian-logseq-ai-plugins':                  'obsidian-logseq-ai-plugins',
  'local-llm-personal-knowledge-base-2026':      'local-llm-personal-knowledge-base-2026',
  'local-llm-email-and-calendar-automation':     'local-llm-email-and-calendar-automation',
  'replace-grammarly-notion-ai-with-local':      'replace-grammarly-notion-ai-with-local',

  // Enterprise/B2B infrastructure — 2026-09-02
  'enterprise-llm-inference-servers-vllm-tgi-nim': 'enterprise-llm-inference-servers-vllm-tgi-nim-2026',

  // Category 10 — Hardware Buying Guides
  'best-gpu-buying-guide-local-llm-2026':        'best-gpu-buying-guide-local-llm-2026',
  'rtx-3090-local-llm-buy-or-rent':              'rtx-3090-local-llm-buy-or-rent',
  'best-mac-for-local-ai-2026':                  'best-mac-for-local-ai-2026',
  'asus-mini-pc-local-ai':                  'asus-mini-pc-local-ai-2026',
  'olares-one-local-ai-review':             'olares-one-local-ai-review',
  'local-llm-electricity-cost-balcony-solar': 'local-llm-electricity-cost-balcony-solar-2026',
  'local-ai-workstation-build-guide':       'local-ai-workstation-build-guide',
  'best-vpn-ai-privacy-local-llm-2026':          'best-vpn-ai-privacy-local-llm-2026',
  'best-nas-storage-local-ai-models-2026':       'best-nas-storage-local-ai-models-2026',
  'best-ai-coding-tools-comparison-2026':        'best-ai-coding-tools-comparison-2026',
  'best-monitors-ai-development-2026':           'best-monitors-ai-development-2026',
  'best-laptop-for-local-llm':                       'best-laptop-for-local-llm',
  'best-ai-courses-certifications-2026':         'best-ai-courses-certifications-2026',
  'best-affiliate-tools-ai-developers-2026':     'best-affiliate-tools-ai-developers-2026',
  'apple-mlx-vs-nvidia-cuda-local-llm-2026':     'apple-mlx-vs-nvidia-cuda-local-llm-2026',
  'cursor-vs-windsurf-vs-copilot-cline':    'cursor-vs-windsurf-vs-copilot-cline-2026',
  'pinecone-vs-weaviate-vs-qdrant-vs-chroma': 'pinecone-vs-weaviate-vs-qdrant-vs-chroma-2026',

  // Commercial Sprint 2026-05-26 — 6 new revenue pages
  'qwen-local-deployment-complete-guide-2026':   'qwen-local-deployment-complete-guide-2026',
  // China Sprint 2026-05-26
  'deepseek-vs-qwen-local-comparison-2026':      'deepseek-vs-qwen-local-comparison-2026',
  'deepseek-vs-qwen-coding-local-2026':          'deepseek-vs-qwen-coding-local-2026',
  'best-workstation-build-local-ai-2026':        'best-workstation-build-local-ai-2026',
  'best-local-llm-ide-plugins-2026':             'best-local-llm-ide-plugins-2026',
  'best-rag-tools-for-business-documents':  'best-rag-tools-for-business-documents',
  'enterprise-rag-vector-database-deployment-guide': 'enterprise-rag-vector-database-deployment-guide-2026',
  'wechat-bot-local-llm-personal-assistant-2026': 'wechat-bot-local-llm-personal-assistant-2026',
  'local-ai-behind-firewall-offline-2026':        'local-ai-behind-firewall-offline-2026',
  'wechat-local-llm-integration-2026':            'wechat-local-llm-integration-2026',

  // Category 9 — Voice, Speech & Multimodal
  'elevenlabs-vs-local-tts-piper-xtts':          'elevenlabs-vs-local-tts-piper-xtts',
  'voice-ai-writers-cloud-vs-local': 'voice-ai-writers-cloud-vs-local',
  'local-whisper-stt-comparison':           'local-whisper-stt-comparison',
  'local-vision-models-llava-ollama-2026':        'local-vision-models-llava-ollama-2026',
  'local-tts-voice-cloning-piper-coqui-xtts':    'local-tts-voice-cloning-piper-coqui-xtts',
  'build-local-voice-assistant-2026':             'build-local-voice-assistant-2026',
  'local-multimodal-pipeline-voice-vision-text':  'local-multimodal-pipeline-voice-vision-text',
  // DeepSeek Series 2026-06-19
  'deepseek-r1-vs-distills-explained-2026':       'deepseek-r1-vs-distills-explained-2026',
  'deepseek-offline-china-self-hosted-2026':      'deepseek-offline-china-self-hosted-2026',

  // Category 11 — Image & Video Generation
  'local-ai-video-generation-vs-cloud':           'local-ai-video-generation-vs-cloud',
  'local-ai-image-generation-vs-cloud':           'local-ai-image-generation-vs-cloud',
  'animatediff-video-generation-guide':      'animatediff-video-generation-guide-2026',

  // Hosting Guides 2026-08-30
  'best-web-hosting':                        'best-web-hosting-2026',
  // AI cloud provider comparison — 2026-09-05
  'digitalocean-vs-aws-cloud-for-ai-companies': 'digitalocean-vs-aws-cloud-for-ai-companies',
  'best-cloud-gpu-providers': 'best-cloud-gpu-providers',
  'gpu-server-hosting-cudo-cherry-database-mart': 'gpu-server-hosting-cudo-cherry-database-mart',
  'vultr-digitalocean-upcloud-gpu-cloud': 'vultr-digitalocean-upcloud-gpu-cloud',
  'novita-ai-review': 'novita-ai-review',
  'clore-ai-review': 'clore-ai-review',
  'vast-ai-review': 'vast-ai-review',
  'runpod-review': 'runpod-review',

  // Flowise shutdown coverage 2026-09-02
  'flowise-ai-visual-workflow-builder-review':    'flowise-ai-visual-workflow-builder-review',

  // Haystack (deepset) RAG framework review 2026-09-02
  'haystack-deepset-rag-framework-review':        'haystack-deepset-rag-framework-review',

  // Dify LLMOps platform review 2026-09-02
  'dify-ai-workflow-builder-review':              'dify-ai-workflow-builder-review',
  // n8n review — 2026-09-12
  'n8n-review':                                   'n8n-review',
  // Langflow review — 2026-09-02
  'langflow-visual-ai-orchestration-review':      'langflow-visual-ai-orchestration-review',
  // LangChain review — agent frameworks series, article 1 of 14 — 2026-09-05
  'langchain-review':                             'langchain-review',
  // AutoGen review — agent frameworks series, article 2 of 14 — 2026-09-05
  'autogen-review':                               'autogen-review',
  // CrewAI review — agent frameworks series, article 3 of 14 — 2026-09-05
  'crewai-review':                                'crewai-review',
  // LangGraph review — agent frameworks series, article 5 of 14 — 2026-09-05
  'langgraph-review':                             'langgraph-review',
  // Semantic Kernel review — agent frameworks series, article 6 of 14 — 2026-09-06
  'semantic-kernel-review':                       'semantic-kernel-review',
  // Letta review — agent frameworks series, article 7 of 14 — 2026-09-07
  'letta-review':                                 'letta-review',
  // Leon AI review — agent frameworks series, article 8 of 14 — 2026-09-11
  'leon-ai-review':                               'leon-ai-review',
  // Microsoft Agent Framework review — agent frameworks series — 2026-09-06
  'microsoft-agent-framework-review':             'microsoft-agent-framework-review',
  // LlamaIndex deep-dive 2026-09-02
  'llamaindex-rag-framework-review':              'llamaindex-rag-framework-review',
  // txtai embedded vector database review — 2026-09-02
  'txtai-embedded-vector-database-review':        'txtai-embedded-vector-database-review',
  // Quivr maintenance-status review 2026-09-02
  'quivr-self-hosted-knowledge-assistant-review': 'quivr-self-hosted-knowledge-assistant-review',
  // RAGFlow deep document understanding review 2026-09-02
  'ragflow-document-understanding-rag-review':    'ragflow-document-understanding-rag-review',
  // MaxKB self-hosted RAG/agent platform review 2026-09-12
  'maxkb-review':                                 'maxkb-review',
  // Lemonade AMD-sponsored local AI server review 2026-09-12
  'lemonade-review':                              'lemonade-review',
  // Onyx self-hosted enterprise search/RAG review (formerly Danswer) 2026-09-12
  'onyx-review':                                  'onyx-review',
  // Vane self-hosted AI answering engine review (formerly Perplexica) 2026-09-14
  'vane-review':                                  'vane-review',
  // Khoj review 2026-09-02
  'khoj-ai-second-brain-review':                  'khoj-ai-second-brain-review',
  // Second Me review 2026-09-03
  'second-me-review':                        'second-me-review-2026',
  // Real-ESRGAN review 2026-09-02
  'real-esrgan-ai-image-upscaler-review':         'real-esrgan-ai-image-upscaler-review',
  // LibreChat review 2026-09-03
  'librechat-review':                        'librechat-review-2026',

  // nanobot review — HKUDS/nanobot self-hosted personal AI agent framework — 2026-09-14
  'nanobot-review': 'nanobot-review',

  // Agent frameworks series — Agent Zero review (article 9 of 14) — 2026-09-11
  'agent-zero-review': 'agent-zero-review',
  'frona-review': 'frona-review',
  // Agent frameworks series — TaskWeaver review (article 10 of 14) — 2026-09-11
  'taskweaver-review': 'taskweaver-review',
  // Agent frameworks series — DSPy review (article 11 of 14) — 2026-09-11
  'dspy-review': 'dspy-review',
  // Agent frameworks series — CAMEL review (article 12 of 14) — 2026-09-11
  'camel-review': 'camel-review',
  // Agent frameworks series — GPT Engineer review (article 13 of 14) — 2026-09-11
  'gpt-engineer-review': 'gpt-engineer-review',
  // Agent frameworks series — Pydantic AI review (article 14 of 14, final) — 2026-09-11
  'pydantic-ai-review': 'pydantic-ai-review',

  // Enterprise/B2B — customer support & call centers — 2026-09-03
  'best-local-llms-customer-support-call-centers-enterprise': 'best-local-llms-customer-support-call-centers-enterprise',
  // Enterprise/B2B — internal IT helpdesk & HR chatbots — 2026-09-03
  'enterprise-chatbot-deployment-helpdesk-hr-bots': 'enterprise-chatbot-deployment-helpdesk-hr-bots',
  // Enterprise/B2B — AI-powered HR software for enterprises — 2026-09-03
  'best-ai-hr-software-enterprise':          'best-ai-hr-software-enterprise-2026',
  // Enterprise/B2B — AI-powered marketing software for enterprises — 2026-09-03
  'best-ai-marketing-software-enterprise':   'best-ai-marketing-software-enterprise-2026',
  // Enterprise/B2B — governance & risk — 2026-09-03
  'shadow-ai-controls-by-company-size':           'shadow-ai-controls-by-company-size',
  'agentic-ai-security-identity-access':          'agentic-ai-security-identity-access',
  'ai-generated-content-ip-risk':                 'ai-generated-content-ip-risk',
  'us-state-ai-employment-laws-compliance':       'us-state-ai-employment-laws-compliance',
  // Atomic Chat review — 2026-09-03
  'atomic-chat-review':                           'atomic-chat-review',
  // Atomic Agent review — 2026-09-12
  'atomic-agent-review':                          'atomic-agent-review',
  // goose review — 2026-09-12
  'goose-review':                                 'goose-review',
  // Atomic Bot review — 2026-09-12
  'atomic-bot-review':                            'atomic-bot-review',
  // h2oGPT enterprise review — 2026-09-03
  'h2ogpt-review':                           'h2ogpt-review-2026',
  // Enclave AI review — 2026-09-03
  'enclave-ai-review':                       'enclave-ai-review-2026',
  // Liquid Apollo review (hybrid local+cloud) — 2026-09-12
  'liquid-apollo-review':                    'liquid-apollo-review',
  'noema-review':                            'noema-review',
  'ai-on-device-review':                     'ai-on-device-review',
  'on-device-ai-review':                     'on-device-ai-review',

  // Edge & Embedded AI — 2026-09-02, folded in from the removed /edge-ai cluster
  'edge-ai-hardware-for-local-llms':              'edge-ai-hardware-for-local-llms',
  'vla-models-robots-local-inference':            'vla-models-robots-local-inference',
  'vlm-video-analytics-drones-edge':              'vlm-video-analytics-drones-edge',

  // Aori review — 2026-09-04
  'aori-ai-personal-agent-review':                'aori-ai-personal-agent-review',
  // RAPR AI review — 2026-09-04
  'rapr-ai-review':                          'rapr-ai-review',
  // Open Felix review — 2026-09-04
  'open-felix-review':                       'open-felix-review',
  // BoBe review — 2026-09-04
  'bobe-review':                             'bobe-review',
  // Osaurus review — 2026-09-04
  'osaurus-ai-review':                       'osaurus-ai-review',
  // Hanoki review — 2026-09-04
  'hanoki-review':                           'hanoki-review',
  // Voxa review — 2026-09-04
  'voxa-review':                             'voxa-review',
  'voxtmini-review':                         'voxtmini-review',
  // Jarvis (Mac) review — 2026-09-04
  'jarvis-mac-review':                       'jarvis-mac-review',
  // Locally AI review — 2026-09-04
  'locally-ai-review':                       'locally-ai-review',
  // Arbiter review — 2026-09-04
  'arbiter-local-ai-chat-review':            'arbiter-local-ai-chat-review',
  // Chatty-mini review — 2026-09-04
  'chatty-mini-review':                      'chatty-mini-review',
  // Continue.dev, Cline, PearAI reviews — 2026-09-05
  'continue-dev-review':                     'continue-dev-review',
  'cline-review':                            'cline-review',
  'cognira-review':                          'cognira-review',
  // Atlarix review — founder-submission entry, 2026-09-25
  'atlarix-review':                          'atlarix-review',
  'pearai-review':                           'pearai-review',
  'whisper-cpp-review':                      'whisper-cpp-review',
  'handy-review':                            'handy-review',
  'fluidvoice-review':                       'fluidvoice-review',
  'openwhispr-review':                       'openwhispr-review',
  'voicebox-review':                         'voicebox-review',
  'krita-ai-diffusion-review':               'krita-ai-diffusion-review',
  'faster-whisper-review':                   'faster-whisper-review',
  'voz-review':                              'voz-review',
  'dograh-review':                           'dograh-review',
  'exo-review':                              'exo-review',
  'piper-tts-review':                        'piper-tts-review',
  'local-llm-voice-audio-compared':          'local-llm-voice-audio-compared',
  'local-llm-images-video-compared':         'local-llm-images-video-compared',
  'local-llm-run-serve-compared':            'local-llm-run-serve-compared',
  'local-llm-knowledge-retrieval-compared':  'local-llm-knowledge-retrieval-compared',
  'local-pdf-parsers-compared':              'local-pdf-parsers-compared',
  'local-llm-chat-assistants-compared':      'local-llm-chat-assistants-compared',
  'local-llm-code-development-compared':     'local-llm-code-development-compared',
  'local-llm-train-operate-compared':        'local-llm-train-operate-compared',
  'coqui-tts-review':                        'coqui-tts-review',
  'xtts-v2-review':                          'xtts-v2-review',
  'bark-tts-review':                         'bark-tts-review',
  'styletts-2-review':                       'styletts-2-review',
  'piper-vs-kokoro-tts':                     'piper-vs-kokoro-tts',
  'piper-vs-chatterbox-tts':                 'piper-vs-chatterbox-tts',
  'kokoro-vs-elevenlabs':                    'kokoro-vs-elevenlabs',
  'chatterbox-vs-elevenlabs':                'chatterbox-vs-elevenlabs',
  'best-tts-for-ollama':                     'best-tts-for-ollama',
  'best-local-tts-raspberry-pi':             'best-local-tts-raspberry-pi',
  'best-local-tts-mac':                      'best-local-tts-mac',
  'best-local-tts-nvidia-gpu':               'best-local-tts-nvidia-gpu',
  'llava-review':                            'llava-review',
  'ollama-vision-models-review':              'ollama-vision-models-review',
  'idefics-review':                          'idefics-review',
  'mlc-chat-review':                         'mlc-chat-review',
  // PocketPal AI review — 2026-09-05
  'pocketpal-ai-review':                     'pocketpal-ai-review',
  'google-ai-edge-gallery-review':            'google-ai-edge-gallery-review',
  // Private LLM review — 2026-09-05
  'private-llm-review':                      'private-llm-review',
  // Off Grid AI review — 2026-09-12
  'off-grid-ai-review':                      'off-grid-ai-review',
  // Pocket AI - No Internet review — 2026-09-11
  'pocket-ai-review':                        'pocket-ai-review',
  'paios-review':                            'paios-review',
  // Stable Diffusion review — 2026-09-05
  'stable-diffusion-review':                 'stable-diffusion-review',

  // AMD GAIA review — 2026-09-12
  'amd-gaia-review':                         'amd-gaia-review',
  // Foundry Local review (Runtimes & Inference Engines) — 2026-09-12
  'foundry-local-review':                    'foundry-local-review',
  // Ollama review (Runtimes & Inference Engines) — 2026-09-12
  'ollama-review':                           'ollama-review',
  // Hyperlink (Nexa AI) review (Local Search / Personal Assistants) — 2026-09-12
  'hyperlink-nexa-review':                   'hyperlink-nexa-review',
  // LM Studio review (Runtimes & Inference Engines) — 2026-09-12
  'lm-studio-review':                        'lm-studio-review',
  // llama.cpp explainer (Runtimes & Inference Engines) — 2026-09-05
  'llama-cpp-explained':                     'llama-cpp-explained',
  // vLLM explainer (Runtimes & Inference Engines) — 2026-09-06
  'vllm-explained':                          'vllm-explained',
  // TensorRT-LLM explainer (Runtimes & Inference Engines) — 2026-09-06
  'tensorrt-llm-explained':                  'tensorrt-llm-explained',
  'koboldcpp-review':                        'koboldcpp-review',
  'exllamav2-explained':                     'exllamav2-explained',
  'mlc-llm-explained':                       'mlc-llm-explained',
  // LocalAI explainer (Runtimes & Inference Engines) — 2026-09-06
  'localai-explained':                       'localai-explained',
  // SGLang explainer (Runtimes & Inference Engines) — 2026-09-06
  'sglang-explained':                        'sglang-explained',
  // Llamafile explainer (Runtimes & Inference Engines) — 2026-09-07
  'llamafile-explained':                     'llamafile-explained',
  // MLX-LM explainer (Runtimes & Inference Engines) — 2026-09-07
  'mlx-lm-explained':                        'mlx-lm-explained',

  // Unsloth review (Fine-Tuning & Training) — 2026-09-13
  'unsloth-review':                          'unsloth-review',
  // LiteLLM review (Routers & Gateways) — 2026-09-14
  'litellm-review':                          'litellm-review',
  // LLaMA-Factory review (Fine-Tuning & Training) — 2026-09-14
  'llama-factory-review':                    'llama-factory-review',

  // Multica review (Local AI Agents & Tool Use) — 2026-09-14
  'multica-review':                          'multica-review',

  // Runtimes & Engines — 2026-09-05
  // Windsurf, Sourcegraph Cody, Tabby reviews — 2026-09-05
  'windsurf-review':                         'windsurf-review',
  'sourcegraph-cody-review':                 'sourcegraph-cody-review',
  'tabby-review':                            'tabby-review',
  // CodeGPT, OpenHands, Cursor (local mode) reviews — 2026-09-05
  'codegpt-review':                          'codegpt-review',
  'openhands-review':                        'openhands-review',
  'cursor-local-mode-review':                'cursor-local-mode-review',
  // Chapper review — 2026-09-06
  'chapper-review':                          'chapper-review',
  // ControlNet review — 2026-09-06
  'controlnet-review':                       'controlnet-review',
  // Maid review — 2026-09-06
  'maid-review':                              'maid-review',
  // SwarmUI (formerly StableSwarmUI) review — 2026-09-06
  'stableswarmui-review':                    'stableswarmui-review',
  // Fooocus review — 2026-09-06
  'fooocus-review':                          'fooocus-review',
  // InvokeAI review — 2026-09-06
  'invokeai-review':                         'invokeai-review',
  // AUTOMATIC1111 WebUI review — 2026-09-06
  'automatic1111-review':                    'automatic1111-review',
  // LLM Farm review — 2026-09-06
  'llm-farm-review':                         'llm-farm-review',
  // Layla review — 2026-09-06
  'layla-review':                            'layla-review',
  // Private Mind review — 2026-10-03
  'private-mind-review':                     'private-mind-review',
  // LLM Hub review — 2026-10-03
  'llm-hub-review':                          'llm-hub-review',
  'lm-playground-review':                    'lm-playground-review',
  'localmind-review':                        'localmind-review',
  // TokForge review — 2026-10-03
  'tokforge-review':                         'tokforge-review',
  'local-ai-geetmark-review':                'local-ai-geetmark-review',
  'local-ai-mail-review':                    'local-ai-mail-review',
  'pcai-photo-retouch-review':               'pcai-photo-retouch-review',
  'honey-llm-review':                        'honey-llm-review',
  'secret-ai-review':                        'secret-ai-review',
  'swerve-ai-review':                        'swerve-ai-review',
  'friedrichai-review':                      'friedrichai-review',
  'snug-protocol-review':                    'snug-protocol-review',
  'spiritbox-ultimate-review':               'spiritbox-ultimate-review',
  'oscilla-review':                          'oscilla-review',
  'mlxhub-review':                           'mlxhub-review',
  'local-ai-chat-pocket-review':             'local-ai-chat-pocket-review',
  'pixlstash-review':                        'pixlstash-review',
  'photoprism-review':                       'photoprism-review',
  'photoview-review':                        'photoview-review',
  'immich-review':                           'immich-review',
  'evershelf-review':                        'evershelf-review',
  'facet-review':                            'facet-review',
  'excire-foto-review':                      'excire-foto-review',
  'mylio-photos-review':                     'mylio-photos-review',
  'acdsee-photo-studio-ultimate-review':     'acdsee-photo-studio-ultimate-review',
  'photomator-review':                       'photomator-review',
  'luminar-neo-review':                      'luminar-neo-review',
  'aftershoot-review':                       'aftershoot-review',
  'pixelmator-pro-review':                   'pixelmator-pro-review',
  'on1-photo-raw-review':                    'on1-photo-raw-review',
  'tonfotos-review':                         'tonfotos-review',
  'ai-file-sorter-review':                   'ai-file-sorter-review',
  'home-gallery-review':                     'home-gallery-review',
  'whisper-notes-review':                   'whisper-notes-review',
  'aiko-review':                            'aiko-review',
  'weesper-transcribe-review':              'weesper-transcribe-review',
  'wafflenote-review':                      'wafflenote-review',
  'thunai-edge-review': 'thunai-edge-review',
  'loyal-ai-review': 'loyal-ai-review',
  'vostlinx-review':                        'vostlinx-review',
  'outlier-review':                         'outlier-review',
  'readanydoc-review':                      'readanydoc-review',
  'chattermate-review':                      'chattermate-review',
  'pocketbot-review':                       'pocketbot-review',
  'chocky-review':                          'chocky-review',
  'nosignal-ai-review':                          'nosignal-ai-review',
  'local-ai-huaxiaoman-review': 'local-ai-huaxiaoman-review',
  'locul-review': 'locul-review',
  'exprism-review': 'exprism-review',
  'vanta-client-review':                    'vanta-client-review',
  'diffusionbear-review':                   'diffusionbear-review',
  'amuse-review':                           'amuse-review',
  'keeploop-review':                        'keeploop-review',
  'davinci-resolve-studio-review':          'davinci-resolve-studio-review',
  'raycast-review':                         'raycast-review',
  'immersive-translate-review':             'immersive-translate-review',
  'thunderai-review':                       'thunderai-review',
  'stability-matrix-review':                'stability-matrix-review',
  'guaardvark-review':                      'guaardvark-review',
  'topaz-photo-review':                     'topaz-photo-review',
  'upscayl-review':                         'upscayl-review',
  'topaz-gigapixel-review':                 'topaz-gigapixel-review',
  'unbagrnd-review':                        'unbagrnd-review',
  'alh-pro-review':                         'alh-pro-review',
  'phosphene-review':                       'phosphene-review',
  'llm-radar-review':                       'llm-radar-review',
  'docsgpt-review': 'docsgpt-review',
  'notely-voice-review': 'notely-voice-review',
  'voiceink-review': 'voiceink-review',
  'superwhisper-review': 'superwhisper-review',
  'yap-dictation-review': 'yap-dictation-review',
  'phorminx-review': 'phorminx-review',
  'bloks-review': 'bloks-review',
  'vibe-transcribe-review': 'vibe-transcribe-review',
  'open-wispr-review': 'open-wispr-review',
  'localtext2voice-review': 'localtext2voice-review',
  'dictate-keyboard-review': 'dictate-keyboard-review',
  'speakoflow-review': 'speakoflow-review',
  'futo-voice-input-review': 'futo-voice-input-review',
  'macparakeet-review': 'macparakeet-review',
  'dicta-actnow-review': 'dicta-actnow-review',
  'murmure-review': 'murmure-review',
  'voicetypr-review': 'voicetypr-review',
  'smart-second-brain-review': 'smart-second-brain-review',
  'openchatcut-review': 'openchatcut-review',
  'miosub-review': 'miosub-review',
  'smartsub-review': 'smartsub-review',
  'note-companion-review': 'note-companion-review',
  'appflowy-review': 'appflowy-review',
  'writeopia-review': 'writeopia-review',
  'everywhere-review': 'everywhere-review',
  'notegen-review': 'notegen-review',
  'airunner-review': 'airunner-review',
  'orcah-studio-review': 'orcah-studio-review',
  'affine-review': 'affine-review',
  'grist-review': 'grist-review',
  'silverbullet-review': 'silverbullet-review',
  'netron-review': 'netron-review',
  'turnstone-review': 'turnstone-review',
  'lekh-ai-review': 'lekh-ai-review',
  'colloqio-review': 'colloqio-review',
  'local-by-base-compute-review': 'local-by-base-compute-review',
  'apfel-review': 'apfel-review',
  'docmost-review': 'docmost-review',
  'localsr-review': 'localsr-review',
  'mercury-cli-review': 'mercury-cli-review',
  'localbrief-review': 'localbrief-review',
  'vegaflow-review': 'vegaflow-review',
  'localdive-review': 'localdive-review',
  'media-search-review': 'media-search-review',
  'arden-review': 'arden-review',
  'dux-review': 'dux-review',
  'openflowkit-review': 'openflowkit-review',
  'kiln-review': 'kiln-review',
  'pygpt-review': 'pygpt-review',
  'qownnotes-review': 'qownnotes-review',
  'kelivo-review': 'kelivo-review',
  'applio-review': 'applio-review',
  'chainner-review': 'chainner-review',
  'topaz-video-review': 'topaz-video-review',
  '5ire-review': '5ire-review',
  'selene-review': 'selene-review',
  'short-video-factory-review': 'short-video-factory-review',
  'kangaroo-review': 'kangaroo-review',
  'codepilot-review': 'codepilot-review',
  'row-bot-review': 'row-bot-review',
  'chat2db-review': 'chat2db-review',
  'pinokio-review': 'pinokio-review',
  'deepchat-review': 'deepchat-review',
  'open-notebook-review': 'open-notebook-review',
  'kotaemon-review': 'kotaemon-review',
  'videolingo-review': 'videolingo-review',
  'witsy-review': 'witsy-review',
  'aloe-scribe-review': 'aloe-scribe-review',
  'openscribe-review': 'openscribe-review',
  'note67-review': 'note67-review',
  'synfu-review': 'synfu-review',
  'voicely-review': 'voicely-review',
  'vow-ask-your-files-review': 'vow-ask-your-files-review',
  'indie-ingenuity-compass-review': 'indie-ingenuity-compass-review',
  'onetrainer-review': 'onetrainer-review',
  'pr-agent-review': 'pr-agent-review',
  'openqodex-review': 'openqodex-review',
  'fabric-review': 'fabric-review',
  'bolt-diy-review': 'bolt-diy-review',
  'librephotos-review': 'librephotos-review',
  'pictaria-server-review': 'pictaria-server-review',
  'frigate-review': 'frigate-review',
  'gpt-researcher-review': 'gpt-researcher-review',
  'fish-speech-review': 'fish-speech-review',
  'mtplx-review':                           'mtplx-review',
  'amical-review':                          'amical-review',
  'argos-translate-review':                 'argos-translate-review',
  'linguister-review':                      'linguister-review',
  'dayflow-review':                         'dayflow-review',
  'ai-notebook-review':                     'ai-notebook-review',
  'univocal-review':                        'univocal-review',
  'openmausbot-review':                     'openmausbot-review',
  'stirling-pdf-review':                    'stirling-pdf-review',
  'stratosort-review':                      'stratosort-review',
  'sprich-review':                          'sprich-review',
  'weesper-neon-flow-review':               'weesper-neon-flow-review',
  'whispy-review':                          'whispy-review',
  'pixafind-review':                        'pixafind-review',
  'refto-review': 'refto-review',
  'rin-chat-review':                        'rin-chat-review',
  'sablate-review':                         'sablate-review',
  'cocoindex-review':                       'cocoindex-review',
  'opendataloader-pdf-review':              'opendataloader-pdf-review',
  'docling-review':                         'docling-review',
  'nutrient-review':                        'nutrient-review',
  'marker-review':                          'marker-review',
  'mineru-review':                          'mineru-review',
  'unstructured-review':                    'unstructured-review',
  'transcriptionsuite-review':              'transcriptionsuite-review',
  'parrot-review':                          'parrot-review',
  'anyllm-review':                           'anyllm-review',
  'tina-review':                             'tina-review',
  'return-editor-review':                    'return-editor-review',
  // Ollama Local AI review — 2026-10-02
  'ollama-local-ai-review':                  'ollama-local-ai-review',
  // ComfyUI review — 2026-09-06
  'comfyui-review':                          'comfyui-review',
  // RikkaHub review — 2026-09-06
  'rikkahub-review':                         'rikkahub-review',
  // AnythingLLM Mobile review — 2026-09-06
  'anythingllm-mobile-review':                'anythingllm-mobile-review',
  // Twinny, Aider, shell-gpt reviews — 2026-09-06
  'twinny-review':                           'twinny-review',
  'aider-review':                            'aider-review',
  'opencode-review':                         'opencode-review',
  'shell-gpt-review':                        'shell-gpt-review',
  // aichat, tgpt, Blackbox AI CLI, PrivateGPT reviews — 2026-09-06
  'aichat-review':                           'aichat-review',
  'tgpt-review':                             'tgpt-review',
  'blackbox-ai-cli-review':                  'blackbox-ai-cli-review',
  'privategpt-review':                       'privategpt-review',
  // SuperAGI review (agent frameworks series, 8/14) — 2026-09-07
  'superagi-review':                         'superagi-review',
  // ToolNeuron review — 2026-09-12
  'toolneuron-review':                       'toolneuron-review',
  // LocalAI (ApexCreator) review — 2026-09-12
  'localai-apexcreator-review':               'localai-apexcreator-review',
  // DiffusionBee review — 2026-09-12
  'diffusionbee-review':                     'diffusionbee-review',
  'easy-diffusion-review':                    'easy-diffusion-review',
  // MacWhisper review — 2026-09-12
  'macwhisper-review':                       'macwhisper-review',
  // AquaVoice review — 2026-10-03
  'aquavoice-review':                        'aquavoice-review',
  // Solair AI review — 2026-09-12
  'solair-ai-review':                        'solair-ai-review',
  // Kilo Code review — 2026-09-12
  'kilo-code-review':                        'kilo-code-review',
  // Agnai, MetaGPT, RisuAI single-subject reviews — 2026-09-12
  'agnai-review':                            'agnai-review',
  'metagpt-review':                          'metagpt-review',
  'risuai-review':                           'risuai-review',
  'rakugo-review':                           'rakugo-review',
  // Zed review — 2026-09-12
  'zed-review':                              'zed-review',
  // GitHub Copilot CLI review — 2026-09-12
  'github-copilot-cli-review':                'github-copilot-cli-review',
  // Copilot for Obsidian review — 2026-09-12
  'copilot-for-obsidian-review':              'copilot-for-obsidian-review',
  // NVIDIA Project G-Assist review — 2026-09-12
  'nvidia-g-assist-review':                   'nvidia-g-assist-review',
  // GPUStack review — 2026-09-12
  'gpustack-review':                          'gpustack-review',
  // BMO Chatbot review — 2026-09-12
  'bmo-chatbot-review':                       'bmo-chatbot-review',
  // Text Generator review — 2026-09-12
  'text-generator-review':                    'text-generator-review',
  // Odysseus review (Batch 21) — 2026-09-12
  'odysseus-review':                          'odysseus-review',
  // PhoneClaw review (Batch 21) — 2026-09-12
  'phoneclaw-review':                         'phoneclaw-review',
  // Ypipe review (Batch 21) — 2026-09-12
  'ypipe-review':                             'ypipe-review',
  // Joplin AI Agent review — 2026-09-12
  'joplin-ai-agent-review':                   'joplin-ai-agent-review',
  // logseq-copilot review — 2026-09-12
  'logseq-copilot-review':                    'logseq-copilot-review',
  // Smart Connections review — 2026-09-12
  'smart-connections-review':                 'smart-connections-review',
  // FeatureAppPost batch 1 (first 10 of the 2026-09-18 directory additions) — 2026-09-18
  'siyuan-review':                            'siyuan-review',
  'milvus-review':                            'milvus-review',
  'langchain-chatchat-review':                'langchain-chatchat-review',
  'langfuse-review':                          'langfuse-review',
  'qdrant-review':                            'qdrant-review',
  'meetily-review':                           'meetily-review',
  'cognee-review':                            'cognee-review',
  'chroma-review':                            'chroma-review',
  'karakeep-review':                          'karakeep-review',
  'omlx-review':                              'omlx-review',
  // FeatureAppPost batch 2 (next 10 of the 2026-09-18 directory additions) — 2026-09-19
  'weaviate-review':                          'weaviate-review',
  'self-hosted-ai-starter-kit-review':        'self-hosted-ai-starter-kit-review',
  'stable-diffusion-forge-review':            'stable-diffusion-forge-review',
  'openllm-review':                           'openllm-review',
  'blinko-review':                            'blinko-review',
  'local-deep-research-review':               'local-deep-research-review',
  'aiclient2api-review':                      'aiclient2api-review',
  'dynamo-review':                            'dynamo-review',
  'lmdeploy-review':                          'lmdeploy-review',
  'agentic-inbox-review':                     'agentic-inbox-review',
  // FeatureAppPost batch 3 (ranks 11-20 of the 2026-09-18 directory additions) — 2026-09-19
  'plano-review':                             'plano-review',
  'turbo-fieldfare-review':                   'turbo-fieldfare-review',
  'clawrouter-review':                        'clawrouter-review',
  'dreamserver-review':                       'dreamserver-review',
  'intentkit-review':                         'intentkit-review',
  'funclip-review':                           'funclip-review',
  'mission-control-review':                   'mission-control-review',
  'kserve-review':                            'kserve-review',
  'baserow-review':                           'baserow-review',
  'firecrawl-review':                         'firecrawl-review',
  'xberg-review':                             'xberg-review',
  'shimmy-review':                            'shimmy-review',
  // FeatureAppPost batch 4 (ranks 21-30 of the 2026-09-18 directory additions) — 2026-09-19
  'longmemory-review':                        'longmemory-review',
  'lorax-review':                             'lorax-review',
  'rapid-mlx-review':                         'rapid-mlx-review',
  'farfalle-review':                          'farfalle-review',
  'surf-review':                              'surf-review',
  'claude-code-local-review':                 'claude-code-local-review',
  'sidekick-review':                          'sidekick-review',
  'lastbrowser-review':                       'lastbrowser-review',
  'browseros-review':                         'browseros-review',
  'lucebox-review':                           'lucebox-review',
  'little-coder-review':                      'little-coder-review',
  'translate-books-with-llms-review':         'translate-books-with-llms-review',
  // FeatureAppPost batch 5 (ranks 31-41 of the 2026-09-18 directory additions, final batch) — 2026-09-19
  'openai-edge-tts-review':                   'openai-edge-tts-review',
  'ollitert-review':                          'ollitert-review',
  'parlor-review':                            'parlor-review',
  'izwi-review':                              'izwi-review',
  'vllm-mlx-review':                          'vllm-mlx-review',
  'mlx-audio-review':                         'mlx-audio-review',
  'mlxcel-review':                            'mlxcel-review',
  'mlx-serve-review':                         'mlx-serve-review',
  'willow-inference-server-review':           'willow-inference-server-review',
  'web-search-mcp-review':                    'web-search-mcp-review',
  'candle-vllm-review':                       'candle-vllm-review',
  'swiftlm-review':                           'swiftlm-review',
  'radiant-canvas':                           'radiant-canvas',
  'ai-cutoutwerk-review':                     'ai-cutoutwerk-review',
  'openmontage-review':                       'openmontage-review',
  'hiwaifu-review':                           'hiwaifu-review',
  'memoryai-review':                          'memoryai-review',
  'perfect-memory-review':                    'perfect-memory-review',
  'meetini-review':                           'meetini-review',
  'on-device-ai-translator-review':           'on-device-ai-translator-review',
  'llamatik-review':                          'llamatik-review',
  'castmates-review':                         'castmates-review',
  'pajdo-review':                             'pajdo-review',
  'tecadrisebot-review':                      'tecadrisebot-review',
  'frankly-ai-review':                        'frankly-ai-review',
  'haplo-ai-review':                          'haplo-ai-review',
  'surfsense-review':                         'surfsense-review',
  'strata-review':                            'strata-review',
  'basalt-review':                       'basalt-review',
  'splash-review':                       'splash-review',
  'coil-review':                              'coil-review',
  'phone-harness-review':                     'phone-harness-review',
  'kruvo-review':                             'kruvo-review',
  'localghost-review':                        'localghost-review',
  'llm-studio-go-review':                     'llm-studio-go-review',
  'openclient-review':                        'openclient-review',
  'zero1llm-review':                          'zero1llm-review',
  'speechbrain-review':                       'speechbrain-review',
  'localmcp-review':                          'localmcp-review',
  'mcp-spec-changes-local-ai':                'mcp-spec-changes-local-ai',
  'libredb-studio-review':                    'libredb-studio-review',
  'openrag-review':                           'openrag-review',
  'arynwood-mcp-review':                      'arynwood-mcp-review',
  'localmindai-review':                       'localmindai-review',
  'murmur-review':                            'murmur-review',
  'fullmoon-review':                          'fullmoon-review',
  'reins-review':                             'reins-review',
  'conduit-review':                           'conduit-review',
  'phantasm-review':                          'phantasm-review',
  'openvoiceos-review':                       'openvoiceos-review',
  'hillnote-review':                          'hillnote-review',
  'trilium-notes-review':                     'trilium-notes-review',
  'ramen-review':                             'ramen-review',
  'llm-vision-review':                        'llm-vision-review',
  'picoclaw-review':                          'picoclaw-review',
  'scrypted-review':                          'scrypted-review',
  'screenpipe-review':                        'screenpipe-review',
  'openhuman-review':                         'openhuman-review',
  'dyad-review':                              'dyad-review',
  'genoffice-review':                         'genoffice-review',
  'modly-review':                             'modly-review',
  'open-generative-ai-review':                'open-generative-ai-review',
  'labelme-review':                           'labelme-review',
  'openwork-review':                          'openwork-review',
  'airi-review':                              'airi-review',
  'inbox-zero-review':                        'inbox-zero-review',
  'inboxly-review':                           'inboxly-review',
  'browser-use-review':                       'browser-use-review',
  'nanobrowser-review':                       'nanobrowser-review',
  'pagegrok-review': 'pagegrok-review',
  'cc-switch-review':                         'cc-switch-review',
  'ultimate-vocal-remover-review':            'ultimate-vocal-remover-review',
  'skales-review':                           'skales-review',
  'halo-review':                              'halo-review',
  'yovoice-review':                           'yovoice-review',
  'voicestudio-review':                       'voicestudio-review',
  'open-science-desktop-review':              'open-science-desktop-review',
  'cozyclay-review':                          'cozyclay-review',
  'papersgpt-review':                         'papersgpt-review',
  'solomd-review':                            'solomd-review',
  'nativ-review':                             'nativ-review',
  'newelle-review':                           'newelle-review',
  'oleafly-review':                           'oleafly-review',
  'rescript-review':                          'rescript-review',
  'minutes-review':                           'minutes-review',
  'doodlenote-review':                        'doodlenote-review',
  'sokuji-review':                            'sokuji-review',
  'aqbot-review':                             'aqbot-review',
  'lyonesse-review':                          'lyonesse-review',
  'open-llm-vtuber-review':                   'open-llm-vtuber-review',
  'presenton-review':                         'presenton-review',
  'buzz-captions-review':                     'buzz-captions-review',
  'logseq-review':                            'logseq-review',
  'anarlog-review':                           'anarlog-review',
  'searxng-review':                           'searxng-review',
  'linkwarden-review':                        'linkwarden-review',
  'kuku-review':                              'kuku-review',
  'feeds-fun-review':                         'feeds-fun-review',
  'tolaria-review':                           'tolaria-review',
  'subtitle-edit-review':                     'subtitle-edit-review',
  'tero-subtitler-review':                    'tero-subtitler-review',
  'home-assistant-assist-review':             'home-assistant-assist-review',
  'home-generative-agent-review':             'home-generative-agent-review',
  'ente-photos-review':                       'ente-photos-review',
  'local-operator-review':                    'local-operator-review',
  'nekoni-review':                            'nekoni-review',
  'iimagine-desktop-review':                  'iimagine-desktop-review',
  'zeno-review':                              'zeno-review',
  'asiden-review':                            'asiden-review',
  'kernelai-review':                          'kernelai-review',
  'llama-app-review':                         'llama-app-review',
  'on-device-llm-review':                     'on-device-llm-review',
  'caelum-review':                            'caelum-review',
  'chaterminal-review':                       'chaterminal-review',
  'lm-mini-review':                           'lm-mini-review',
  'compass-local-ai-review':                  'compass-local-ai-review',
  'cloak-local-ai-review':                    'cloak-local-ai-review',
  'greencube-review':                         'greencube-review',
  'kai-9000-review':                          'kai-9000-review',
  'laria-review':                             'laria-review',
  'compactifai-app-review':                   'compactifai-app-review',
  'blorple-review':                           'blorple-review',
  'ensu-review':                              'ensu-review',
  'obscurify-review':                         'obscurify-review',
  'genva-review':                             'genva-review',
  'ecc-review':                               'ecc-review',
  'memex-review':                             'memex-review',
  'fablecut-review':                          'fablecut-review',
  'openshorts-review':                        'openshorts-review',
  'lexora-review':                            'lexora-review',
  'alpaca-review':                            'alpaca-review',
  'kition-review':                            'kition-review',
  'pooled-review':                            'pooled-review',
  'askimo-review':                            'askimo-review',
  'myagents-review':                          'myagents-review',
  'libretranslate-review':                    'libretranslate-review',
  'gamestringer-review':                      'gamestringer-review',
  'humla-review':                             'humla-review',
  'llmfit-review':                            'llmfit-review',
  'orca-review':                              'orca-review',
  'valo-review':                              'valo-review',
  'webbrain-review':                          'webbrain-review',
  'nativemind-review':                        'nativemind-review',
  'audiosmith-review':                        'audiosmith-review',
  'atomic-review':                            'atomic-review',
  'reactive-resume-review':                   'reactive-resume-review',
  't3-code-review':                           't3-code-review',
  'paperclip-review':                         'paperclip-review',
  'next-ai-draw-io-review':                   'next-ai-draw-io-review',
  'oriveo-review':                            'oriveo-review',
  'open-paper-review':                        'open-paper-review',
  'sentient-os-review':                       'sentient-os-review',
  'remynd-review':                            'remynd-review',
  'rowboat-review':                           'rowboat-review',
  'pyvideotrans-review':                      'pyvideotrans-review',
  'snapotter-review': 'snapotter-review',
  'wake-review': 'wake-review',
  'holaos-review': 'holaos-review',
  'terax-review': 'terax-review',
  'wren-ai-review': 'wren-ai-review',
  'bambooai-review': 'bambooai-review',
  'aipoch-open-science-review': 'aipoch-open-science-review',
  'munder-difflin-review': 'munder-difflin-review',
  'photonix-review': 'photonix-review',
  'subwave-review': 'subwave-review',
  'penecho-review': 'penecho-review',
  'meme-search-review': 'meme-search-review',
  'lingarr-review': 'lingarr-review',
  'weknora-review': 'weknora-review',
  'nocobase-review': 'nocobase-review',
  'budibase-review': 'budibase-review',
  'tooljet-review': 'tooljet-review',
  'kady-review': 'kady-review',
  'activepieces-review': 'activepieces-review',
  'unstract-review': 'unstract-review',
  'pipeshub-review': 'pipeshub-review',
  'pandawiki-review': 'pandawiki-review',
  'notediscovery-review': 'notediscovery-review',
  'brave-leo-review': 'brave-leo-review',
  'qwenpaw-review': 'qwenpaw-review',
  'lobsterai-review': 'lobsterai-review',
  'docspell-review': 'docspell-review',
  'taxhacker-review': 'taxhacker-review',
  'morphic-review': 'morphic-review',
  'cindy-review': 'cindy-review',
  'openagent-review': 'openagent-review',
  'moltis-review': 'moltis-review',
  'deeix-chat-review': 'deeix-chat-review',
  'octop-review': 'octop-review',
  'bitterbot-review': 'bitterbot-review',
  'zeroclaw-review': 'zeroclaw-review',
  'olares-review': 'olares-review',
  'onlyoffice-docs-review': 'onlyoffice-docs-review',
  'agenvoy-review': 'agenvoy-review',
  'laya-review': 'laya-review',
  'super-agent-party-review': 'super-agent-party-review',
  'trailsnap-review': 'trailsnap-review',
  'nocodb-review': 'nocodb-review',
  'typebot-review': 'typebot-review',
  'tabpilot-review': 'tabpilot-review',
  'opcode-review': 'opcode-review',
  'emdash-review': 'emdash-review',
  'sim-review': 'sim-review',
  'chatwoot-review': 'chatwoot-review',
  'fastgpt-review': 'fastgpt-review',
  'langbot-review': 'langbot-review',
  'libre-webui-review': 'libre-webui-review',
  'utsuwa-review': 'utsuwa-review',
}
