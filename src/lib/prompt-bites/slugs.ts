// Maps URL slugs to article keys for the Prompt Bites cluster.

export const PROMPT_BITES_SLUG_TO_KEY: Record<string, string> = {
  // Cluster A — Quantization & VRAM
  'how-much-vram-for-local-llm':          'howMuchVramForLocalLlm',
  'what-is-q4-k-m-quantization':          'whatIsQ4KMQuantization',
  'q4-k-m-vs-q8-0':                       'q4KMVsQ80',
  'best-ollama-models-rtx-3060-12gb':     'bestOllamaModelsRtx3060',
  'best-ollama-models-4gb-vram':          'bestOllamaModels4gbVram',
  'how-much-ram-for-7b-model':            'howMuchRamFor7bModel',
  'vram-for-70b-model':                   'vramFor70bModel',
  'best-local-llm-6gb-vram':              'bestLocalLlm6gbVram',

  // Cluster B — Ollama
  'ollama-latest-version':                'ollamaLatestVersion',
  'best-ollama-models-right-now':         'bestOllamaModelsRightNow',
  'best-ollama-models-cpu-only':          'bestOllamaModelsCpuOnly',
  'can-you-run-qwen3-on-ollama':          'canYouRunQwen3OnOllama',
  'which-ollama-models-support-vision':   'whichOllamaModelsVision',
  'ollama-128k-context-models':           'ollama128kContextModels',

  // Cluster C — Tool Comparisons
  'qwen-coder-vs-deepseek-coder':         'qwenCoderVsDeepseekCoder',
  'ollama-vs-lm-studio':                  'ollamaVsLmStudio',
  'jan-vs-lm-studio':                     'janVsLmStudio',
  'best-local-llm-apps-android':          'bestLocalLlmAppsAndroid',
  'best-frontend-for-ollama':             'bestFrontendForOllama',
  'cursor-pro-vs-continue-dev':           'cursorProVsContinueDev',
  'mlx-vs-ollama-vs-llamacpp':            'mlxVsOllamaVsLlamacpp',
  'convert-ollama-model-to-mlx':          'convertOllamaModelToMlx',
  'ollama-mlx-apple-silicon':             'ollamaMlxAppleSilicon',

  // Cluster D — Model Comparisons
  'qwen-14b-vs-llama-8b':                 'qwen14bVsLlama8b',
  'best-14b-models-coding':               'best14bModelsCoding',
  'best-mini-pc-for-local-llm':           'bestMiniPcForLocalLlm',
  'best-moe-models-local-coding':         'bestMoeModelsLocalCoding',
  'julia-1-vs-jev':                       'julia1VsJev',

  // Cluster E — Hardware-Specific
  'best-local-llm-coding-12gb-vram':      'bestLocalLlmCoding12gbVram',
  'best-models-amd-5700x-3070ti':         'bestModelsAmd5700x3070ti',
  'radeon-6800m-local-llm':               'radeon6800mLocalLlm',
  'best-gpu-under-300-local-llm':         'bestGpuUnder300LocalLlm',
  'best-gpu-under-600-local-llm':         'bestGpuUnder600LocalLlm',
  'best-ssd-fast-model-loading':          'bestSsdFastModelLoading',
  'mac-mini-m4-local-llm':               'macMiniM4LocalLlm',
  'runpod-vs-vastai-pricing':             'runpodVsVastaiPricing',
  'cloud-gpu-cost-per-hour':              'cloudGpuCostPerHour',
  'best-egpu-ollama-macbook':             'bestEgpuOllamaMacbook',

  // Cluster F — Quick Answers
  'can-you-run-rag-on-2gb-ram':           'canYouRunRagOn2gbRam',
  'best-local-llm-16gb-ram-laptop':       'bestLocalLlm16gbRamLaptop',
  'best-budget-ai-laptop-under-1000':     'bestBudgetAiLaptopUnder1000',

  // Cluster G — Prompt Engineering & General
  'co-star-prompt-framework':             'coStarPromptFramework',
  'best-llm-right-now':                   'bestLlmRightNow',

  // Cluster H — Privacy & Compliance
  'is-qwen-gdpr-compliant':               'isQwenGdprCompliant',
  'is-deepseek-gdpr-safe':                'isDeepseekGdprSafe',
  'can-local-llm-help-gdpr':              'canLocalLlmHelpGdpr',
  'best-vpn-downloading-ai-models':       'bestVpnDownloadingAiModels',

  // New bites — zero-click gap coverage
  'best-quantization-6gb-vram':           'bestQuantization6gbVram',
  'mistral-small-24b-vs-qwen-14b-vs-llama-8b': 'mistralSmall24bVsQwen14bVsLlama8b',
  'strix-halo-ollama-vulkan':             'strixHaloOllamaVulkan',

  // China Sprint 2026-05-26
  'best-qwen-model-for-coding':                'bestQwenModelForCoding',
  'deepseek-v3-local-hardware-requirements':   'deepseekV3LocalHardwareRequirements',
  'chinese-prompting-vs-english-prompting':    'chinesePromptingVsEnglishPrompting',
  'sillytavern-chinese-roleplay-setup':        'sillyTavernChineseRoleplaySetup',

  // Commercial Sprint 2026-05-26
  'best-vpn-for-ai-development-china-2026':    'bestVpnForAiDevelopmentChina2026',
  'best-mini-pc-for-ollama-server-always-on':  'bestMiniPcForOllamaServerAlwaysOn',
  'best-egpu-setup-for-macbook-local-llm-2026': 'bestEgpuSetupForMacbookLocalLlm2026',
  'best-cloud-gpu-for-fine-tuning-under-1-per-hour': 'bestCloudGpuForFineTuningUnder1PerHour',
  'best-ai-text-to-speech-for-content-creators': 'bestAiTextToSpeechForContentCreators',
  'best-open-source-alternatives-to-chatgpt-plus': 'bestOpenSourceAlternativesToChatgptPlus',
  'cheapest-way-to-run-70b-model-locally':     'cheapestWayToRun70bModelLocally',

  // Japan Sprint 2026-05-27
  'best-local-llm-apps-japan-android':         'bestLocalLlmAppsJapanAndroid',
  'best-japanese-language-models-local':       'bestJapaneseLanguageModelsLocal',
  'run-local-llm-on-xperia-japan':             'runLocalLlmOnXperiaJapan',
  'best-mini-pc-local-llm-japan':              'bestMiniPcLocalLlmJapan',
  'best-gpu-local-llm-japan-price':            'bestGpuLocalLlmJapanPrice',

  // Knowledge & GEO Sprint 2026-06-12
  'ai-model-knowledge-cutoff-dates':          'aiModelKnowledgeCutoffDates',

  // DeepSeek Series 2026-06-19
  'deepseek-r1-distill-vram-cheatsheet':      'deepseekR1DistillVramCheatsheet',
  'best-deepseek-distill-for-your-gpu':       'bestDeepseekDistillForYourGpu',

  // 2026-07 batch — SCAFFOLD ONLY (noindex, see docs/PROMPT_BITES_20_ARTICLES_NEW.md)
  // Cluster E-extension — Hardware-Specific
  'best-gpu-under-1000-local-llm':             'bestGpuUnder1000LocalLlm',
  'rtx-4060-vs-rtx-3060-12gb':                 'rtx4060VsRtx306012gb',
  'best-intel-arc-gpu-local-llm':              'bestIntelArcGpuLocalLlm',
  'best-rtx-4090-setup-70b-models':            'bestRtx4090Setup70bModels',
  'best-npu-copilot-pc-local-llm':             'bestNpuCopilotPcLocalLlm',
  'best-local-llm-macbook-air-no-egpu':        'bestLocalLlmMacbookAirNoEgpu',
  'best-local-llm-32gb-unified-memory-mac':    'bestLocalLlm32gbUnifiedMemoryMac',
  'best-windows-laptop-local-llm-under-1500':  'bestWindowsLaptopLocalLlmUnder1500',
  'fine-tuning-7b-model-locally-hardware':     'fineTuning7bModelLocallyHardware',

  // Cluster D-extension — Model Comparisons
  'm4-max-vs-m4-pro-local-llm':                'm4MaxVsM4ProLocalLlm',
  'best-local-llm-under-8b-realtime-chat':     'bestLocalLlmUnder8bRealtimeChat',

  // Cluster A-extension — Quantization & VRAM
  'gguf-vs-gptq-vs-awq':                       'ggufVsGptqVsAwq',

  // Cluster C-extension — Tool Comparisons
  'ollama-vs-vllm-vs-tgi':                     'ollamaVsVllmVsTgi',

  // Cluster F-extension — Quick Answers
  'best-embedding-model-local-rag':            'bestEmbeddingModelLocalRag',
  'best-local-llm-document-summarization':     'bestLocalLlmDocumentSummarization',
  'local-llm-raspberry-pi-5':                  'localLlmRaspberryPi5',

  // Korea Sprint (mirrors Japan Sprint pattern)
  'best-korean-language-models-local':         'bestKoreanLanguageModelsLocal',

  // China Sprint-extension
  'best-china-compliant-local-llm':            'bestChinaCompliantLocalLlm',

  // Cluster H-extension — Privacy & Compliance
  'best-local-llm-legal-medical-privacy':      'bestLocalLlmLegalMedicalPrivacy',

  // 2026-07 batch, Round 2 — SCAFFOLD ONLY (noindex; not in published.ts or categories.ts)
  'best-local-llm-benchmarking-tool':          'bestLocalLlmBenchmarkingTool',
  'best-local-llm-for-sql-data-analysis':      'bestLocalLlmForSqlDataAnalysis',
  'best-local-llm-for-translation':            'bestLocalLlmForTranslation',
  'speculative-decoding-explained':            'speculativeDecodingExplained',
  'lora-vs-full-fine-tuning':                  'loraVsFullFineTuning',
  'best-local-llm-license-comparison':         'bestLocalLlmLicenseComparison',
  'best-structured-json-output-local-llm':     'bestStructuredJsonOutputLocalLlm',
  'best-model-merging-tool-mergekit':          'bestModelMergingToolMergekit',
  'wsl2-vs-native-windows-ollama':              'wsl2VsNativeWindowsOllama',
  'best-gpu-local-llm-uae-price':              'bestGpuLocalLlmUaePrice',

  // 2026-07 batch, Round 2 — gap-fill (revisited collided-away topics; only
  // this one survived the post-hoc content-comparison audit — see commit
  // history for why best-local-vision-model-ocr and
  // ollama-modelfile-customization-guide were reverted as duplicates)
  'hybrid-local-cloud-llm-strategy':            'hybridLocalCloudLlmStrategy',

  // 2026-07 batch, Round 3
  'sglang-vs-vllm-local-serving':                'sglangVsVllmLocalServing',
  'llama-cpp-gguf-conversion-guide':             'llamaCppGgufConversionGuide',
  'prompt-caching-for-local-llm-explained':      'promptCachingForLocalLlmExplained',
  'best-pii-redaction-tool-local-llm':           'bestPiiRedactionToolLocalLlm',
  'best-local-llm-obsidian-integration':         'bestLocalLlmObsidianIntegration',
  'best-local-llm-reasoning-ui':                 'bestLocalLlmReasoningUi',
  'best-local-llm-customer-support-chatbot':     'bestLocalLlmCustomerSupportChatbot',

  // Balcony Solar State Regulation — Round 1 (EN-only exception, see
  // is-balcony-solar-legal-utah.ts header). Not yet in PROMPT_BITES_PUBLISHED_SLUGS.
  'is-balcony-solar-legal-utah':          'isBalconySolarLegalUtah',
  'is-balcony-solar-legal-maine':         'isBalconySolarLegalMaine',
  'is-balcony-solar-legal-virginia':      'isBalconySolarLegalVirginia',
  'is-balcony-solar-legal-maryland':      'isBalconySolarLegalMaryland',
  'is-balcony-solar-legal-colorado':      'isBalconySolarLegalColorado',
  'is-balcony-solar-legal-new-hampshire': 'isBalconySolarLegalNewHampshire',
  'is-balcony-solar-legal-vermont':       'isBalconySolarLegalVermont',
  'is-balcony-solar-legal-connecticut':   'isBalconySolarLegalConnecticut',
  'is-balcony-solar-legal-new-jersey':    'isBalconySolarLegalNewJersey',
  'is-balcony-solar-legal-california':    'isBalconySolarLegalCalifornia',
  'is-balcony-solar-legal-new-york':      'isBalconySolarLegalNewYork',

  // Local AI Trends 2027 — 10-part series (not yet in PROMPT_BITES_PUBLISHED_SLUGS)
  'local-ai-trend-cloud-subsidy-collapse':      'localAiTrend2027CloudSubsidyCollapse',
  'local-ai-trend-2027-ai-pc-npu-normalization':     'localAiTrend2027AiPcNpuNormalization',
  'local-ai-trend-small-language-models':       'localAiTrend2027SmallLanguageModels',
  'local-ai-trend-2027-private-rag':                 'localAiTrend2027PrivateRag',
  'local-ai-trend-frontier-desktop-ai':          'localAiTrend2027FrontierDesktopAi',
  'local-ai-trend-hybrid-local-cloud-routing':  'localAiTrend2027HybridLocalCloudRouting',
  'local-ai-trend-2027-ai-nas-home-server':           'localAiTrend2027AiNasHomeServer',
  'local-ai-trend-local-agentic-ai':                  'localAiTrend2027LocalAgenticAi',
  'local-ai-trend-2027-data-sovereignty-compliance':  'localAiTrend2027DataSovereigntyCompliance',
  'local-ai-trend-2027-no-code-fine-tuning':          'localAiTrend2027NoCodeFineTuning',
  'are-uncensored-models-safe-to-download':            'areUncensoredModelsSafeToDownload',
}
