import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from './types'

import { article as howMuchVramForLocalLlm } from './articles/how-much-vram-for-local-llm'
import { article as whatIsQ4KMQuantization } from './articles/what-is-q4-k-m-quantization'
import { article as q4KMVsQ80 } from './articles/q4-k-m-vs-q8-0'
import { article as bestOllamaModelsRtx3060 } from './articles/best-ollama-models-rtx-3060-12gb'
import { article as bestOllamaModels4gbVram } from './articles/best-ollama-models-4gb-vram'
import { article as howMuchRamFor7bModel } from './articles/how-much-ram-for-7b-model'
import { article as vramFor70bModel } from './articles/vram-for-70b-model'
import { article as bestLocalLlm6gbVram } from './articles/best-local-llm-6gb-vram'
import { article as ollamaLatestVersion } from './articles/ollama-latest-version'
import { article as bestOllamaModelsRightNow } from './articles/best-ollama-models-right-now'
import { article as bestOllamaModelsCpuOnly } from './articles/best-ollama-models-cpu-only'
import { article as canYouRunQwen3OnOllama } from './articles/can-you-run-qwen3-on-ollama'
import { article as whichOllamaModelsVision } from './articles/which-ollama-models-support-vision'
import { article as ollama128kContextModels } from './articles/ollama-128k-context-models'
import { article as qwenCoderVsDeepseekCoder } from './articles/qwen-coder-vs-deepseek-coder'
import { article as ollamaVsLmStudio } from './articles/ollama-vs-lm-studio'
import { article as janVsLmStudio } from './articles/jan-vs-lm-studio'
import { article as bestLocalLlmAppsAndroid } from './articles/best-local-llm-apps-android'
import { article as bestFrontendForOllama } from './articles/best-frontend-for-ollama'
import { article as qwen14bVsLlama8b } from './articles/qwen-14b-vs-llama-8b'
import { article as best14bModelsCoding } from './articles/best-14b-models-coding'
import { article as bestMiniPcForLocalLlm } from './articles/best-mini-pc-for-local-llm'
import { article as bestMoeModelsLocalCoding } from './articles/best-moe-models-local-coding'
import { article as julia1VsJev } from './articles/julia-1-vs-jev'
import { article as bestLocalLlmCoding12gbVram } from './articles/best-local-llm-coding-12gb-vram'
import { article as bestModelsAmd5700x3070ti } from './articles/best-models-amd-5700x-3070ti'
import { article as radeon6800mLocalLlm } from './articles/radeon-6800m-local-llm'
import { article as canYouRunRagOn2gbRam } from './articles/can-you-run-rag-on-2gb-ram'
import { article as bestLocalLlm16gbRamLaptop } from './articles/best-local-llm-16gb-ram-laptop'
import { article as coStarPromptFramework } from './articles/co-star-prompt-framework'
import { article as bestLlmRightNow } from './articles/best-llm-right-now'
import { article as isQwenGdprCompliant } from './articles/is-qwen-gdpr-compliant'
import { article as isDeepseekGdprSafe } from './articles/is-deepseek-gdpr-safe'
import { article as canLocalLlmHelpGdpr } from './articles/can-local-llm-help-gdpr'
import { article as bestGpuUnder300LocalLlm } from './articles/best-gpu-under-300-local-llm'
import { article as bestGpuUnder600LocalLlm } from './articles/best-gpu-under-600-local-llm'
import { article as bestSsdFastModelLoading } from './articles/best-ssd-fast-model-loading'
import { article as macMiniM4LocalLlm } from './articles/mac-mini-m4-local-llm'
import { article as runpodVsVastaiPricing } from './articles/runpod-vs-vastai-pricing'
import { article as cursorProVsContinueDev } from './articles/cursor-pro-vs-continue-dev'
import { article as cloudGpuCostPerHour } from './articles/cloud-gpu-cost-per-hour'
import { article as bestEgpuOllamaMacbook } from './articles/best-egpu-ollama-macbook'
import { article as bestBudgetAiLaptopUnder1000 } from './articles/best-budget-ai-laptop-under-1000'
import { article as bestVpnDownloadingAiModels } from './articles/best-vpn-downloading-ai-models'
import { article as mlxVsOllamaVsLlamacpp } from './articles/mlx-vs-ollama-vs-llamacpp'
import { article as convertOllamaModelToMlx } from './articles/convert-ollama-model-to-mlx'
import { article as ollamaMlxAppleSilicon } from './articles/ollama-mlx-apple-silicon'
import { article as bestQuantization6gbVram } from './articles/best-quantization-6gb-vram'
import { article as mistralSmall24bVsQwen14bVsLlama8b } from './articles/mistral-small-24b-vs-qwen-14b-vs-llama-8b'
import { article as strixHaloOllamaVulkan } from './articles/strix-halo-ollama-vulkan'
// China Sprint 2026-05-26
import { article as bestQwenModelForCoding } from './articles/best-qwen-model-for-coding'
import { article as deepseekV3LocalHardwareRequirements } from './articles/deepseek-v3-local-hardware-requirements'
import { article as chinesePromptingVsEnglishPrompting } from './articles/chinese-prompting-vs-english-prompting'
import { article as sillyTavernChineseRoleplaySetup } from './articles/sillytavern-chinese-roleplay-setup'
// Commercial Sprint 2026-05-26
import { article as bestVpnForAiDevelopmentChina2026 } from './articles/best-vpn-for-ai-development-china-2026'
import { article as bestMiniPcForOllamaServerAlwaysOn } from './articles/best-mini-pc-for-ollama-server-always-on'
import { article as bestEgpuSetupForMacbookLocalLlm2026 } from './articles/best-egpu-setup-for-macbook-local-llm-2026'
import { article as bestCloudGpuForFineTuningUnder1PerHour } from './articles/best-cloud-gpu-for-fine-tuning-under-1-per-hour'
import { article as bestAiTextToSpeechForContentCreators } from './articles/best-ai-text-to-speech-for-content-creators'
import { article as bestOpenSourceAlternativesToChatgptPlus } from './articles/best-open-source-alternatives-to-chatgpt-plus'
import { article as cheapestWayToRun70bModelLocally } from './articles/cheapest-way-to-run-70b-model-locally'
// Japan Sprint 2026-05-27
import { article as bestLocalLlmAppsJapanAndroid } from './articles/best-local-llm-apps-japan-android'
// Knowledge & GEO Sprint 2026-06-12
import { article as aiModelKnowledgeCutoffDates } from './articles/ai-model-knowledge-cutoff-dates'
// DeepSeek Series 2026-06-19
import { article as deepseekR1DistillVramCheatsheet } from './articles/deepseek-r1-distill-vram-cheatsheet'
import { article as bestDeepseekDistillForYourGpu } from './articles/best-deepseek-distill-for-your-gpu'
import { article as bestJapaneseLanguageModelsLocal } from './articles/best-japanese-language-models-local'
import { article as runLocalLlmOnXperiaJapan } from './articles/run-local-llm-on-xperia-japan'
import { article as bestMiniPcLocalLlmJapan } from './articles/best-mini-pc-local-llm-japan'
import { article as bestGpuLocalLlmJapanPrice } from './articles/best-gpu-local-llm-japan-price'

// 2026-07 batch — SCAFFOLD ONLY (see docs/PROMPT_BITES_20_ARTICLES_NEW.md)
import { article as bestGpuUnder1000LocalLlm } from './articles/best-gpu-under-1000-local-llm'
import { article as rtx4060VsRtx306012gb } from './articles/rtx-4060-vs-rtx-3060-12gb'
import { article as bestIntelArcGpuLocalLlm } from './articles/best-intel-arc-gpu-local-llm'
import { article as bestRtx4090Setup70bModels } from './articles/best-rtx-4090-setup-70b-models'
import { article as bestNpuCopilotPcLocalLlm } from './articles/best-npu-copilot-pc-local-llm'
import { article as bestLocalLlmMacbookAirNoEgpu } from './articles/best-local-llm-macbook-air-no-egpu'
import { article as bestLocalLlm32gbUnifiedMemoryMac } from './articles/best-local-llm-32gb-unified-memory-mac'
import { article as bestWindowsLaptopLocalLlmUnder1500 } from './articles/best-windows-laptop-local-llm-under-1500'
import { article as fineTuning7bModelLocallyHardware } from './articles/fine-tuning-7b-model-locally-hardware'
import { article as m4MaxVsM4ProLocalLlm } from './articles/m4-max-vs-m4-pro-local-llm'
import { article as bestLocalLlmUnder8bRealtimeChat } from './articles/best-local-llm-under-8b-realtime-chat'
import { article as ggufVsGptqVsAwq } from './articles/gguf-vs-gptq-vs-awq'
import { article as ollamaVsVllmVsTgi } from './articles/ollama-vs-vllm-vs-tgi'
import { article as bestEmbeddingModelLocalRag } from './articles/best-embedding-model-local-rag'
import { article as bestLocalLlmDocumentSummarization } from './articles/best-local-llm-document-summarization'
import { article as localLlmRaspberryPi5 } from './articles/local-llm-raspberry-pi-5'
import { article as bestKoreanLanguageModelsLocal } from './articles/best-korean-language-models-local'
import { article as bestChinaCompliantLocalLlm } from './articles/best-china-compliant-local-llm'
import { article as bestLocalLlmLegalMedicalPrivacy } from './articles/best-local-llm-legal-medical-privacy'

// 2026-07 batch, Round 2 — SCAFFOLD ONLY
import { article as bestLocalLlmBenchmarkingTool } from './articles/best-local-llm-benchmarking-tool'
import { article as bestLocalLlmForSqlDataAnalysis } from './articles/best-local-llm-for-sql-data-analysis'
import { article as bestLocalLlmForTranslation } from './articles/best-local-llm-for-translation'
import { article as speculativeDecodingExplained } from './articles/speculative-decoding-explained'
import { article as loraVsFullFineTuning } from './articles/lora-vs-full-fine-tuning'
import { article as bestLocalLlmLicenseComparison } from './articles/best-local-llm-license-comparison'
import { article as bestStructuredJsonOutputLocalLlm } from './articles/best-structured-json-output-local-llm'
import { article as bestModelMergingToolMergekit } from './articles/best-model-merging-tool-mergekit'
import { article as wsl2VsNativeWindowsOllama } from './articles/wsl2-vs-native-windows-ollama'
import { article as bestGpuLocalLlmUaePrice } from './articles/best-gpu-local-llm-uae-price'
import { article as hybridLocalCloudLlmStrategy } from './articles/hybrid-local-cloud-llm-strategy'
import { article as sglangVsVllmLocalServing } from './articles/sglang-vs-vllm-local-serving'
import { article as llamaCppGgufConversionGuide } from './articles/llama-cpp-gguf-conversion-guide'
import { article as promptCachingForLocalLlmExplained } from './articles/prompt-caching-for-local-llm-explained'
import { article as bestPiiRedactionToolLocalLlm } from './articles/best-pii-redaction-tool-local-llm'
import { article as bestLocalLlmObsidianIntegration } from './articles/best-local-llm-obsidian-integration'
import { article as bestLocalLlmReasoningUi } from './articles/best-local-llm-reasoning-ui'
import { article as bestLocalLlmCustomerSupportChatbot } from './articles/best-local-llm-customer-support-chatbot'

// Balcony Solar State Regulation — Round 1 (EN-only exception)
import { article as isBalconySolarLegalUtah } from './articles/is-balcony-solar-legal-utah'
import { article as isBalconySolarLegalMaine } from './articles/is-balcony-solar-legal-maine'
import { article as isBalconySolarLegalVirginia } from './articles/is-balcony-solar-legal-virginia'
import { article as isBalconySolarLegalMaryland } from './articles/is-balcony-solar-legal-maryland'
import { article as isBalconySolarLegalColorado } from './articles/is-balcony-solar-legal-colorado'
import { article as isBalconySolarLegalNewHampshire } from './articles/is-balcony-solar-legal-new-hampshire'
import { article as isBalconySolarLegalVermont } from './articles/is-balcony-solar-legal-vermont'
import { article as isBalconySolarLegalConnecticut } from './articles/is-balcony-solar-legal-connecticut'
import { article as isBalconySolarLegalNewJersey } from './articles/is-balcony-solar-legal-new-jersey'
import { article as isBalconySolarLegalCalifornia } from './articles/is-balcony-solar-legal-california'
import { article as isBalconySolarLegalNewYork } from './articles/is-balcony-solar-legal-new-york'

// Local AI Trends 2027 — 10-part series
import { article as localAiTrend2027CloudSubsidyCollapse } from './articles/local-ai-trend-cloud-subsidy-collapse'
import { article as localAiTrend2027AiPcNpuNormalization } from './articles/local-ai-trend-2027-ai-pc-npu-normalization'
import { article as localAiTrend2027SmallLanguageModels } from './articles/local-ai-trend-small-language-models'
import { article as localAiTrend2027PrivateRag } from './articles/local-ai-trend-2027-private-rag'
import { article as localAiTrend2027FrontierDesktopAi } from './articles/local-ai-trend-frontier-desktop-ai'
import { article as localAiTrend2027HybridLocalCloudRouting } from './articles/local-ai-trend-hybrid-local-cloud-routing'
import { article as localAiTrend2027AiNasHomeServer } from './articles/local-ai-trend-2027-ai-nas-home-server'
import { article as localAiTrend2027LocalAgenticAi } from './articles/local-ai-trend-local-agentic-ai'
import { article as localAiTrend2027DataSovereigntyCompliance } from './articles/local-ai-trend-2027-data-sovereignty-compliance'
import { article as localAiTrend2027NoCodeFineTuning } from './articles/local-ai-trend-2027-no-code-fine-tuning'
import { article as areUncensoredModelsSafeToDownload } from './articles/are-uncensored-models-safe-to-download'

export const promptBitesContent: Record<string, Partial<Record<Language, PromptBiteArticle>>> = {
  howMuchVramForLocalLlm,
  whatIsQ4KMQuantization,
  q4KMVsQ80,
  bestOllamaModelsRtx3060,
  bestOllamaModels4gbVram,
  howMuchRamFor7bModel,
  vramFor70bModel,
  bestLocalLlm6gbVram,
  ollamaLatestVersion,
  bestOllamaModelsRightNow,
  bestOllamaModelsCpuOnly,
  canYouRunQwen3OnOllama,
  whichOllamaModelsVision,
  ollama128kContextModels,
  qwenCoderVsDeepseekCoder,
  ollamaVsLmStudio,
  janVsLmStudio,
  bestLocalLlmAppsAndroid,
  bestFrontendForOllama,
  qwen14bVsLlama8b,
  best14bModelsCoding,
  bestMiniPcForLocalLlm,
  bestMoeModelsLocalCoding,
  bestLocalLlmCoding12gbVram,
  bestModelsAmd5700x3070ti,
  radeon6800mLocalLlm,
  canYouRunRagOn2gbRam,
  bestLocalLlm16gbRamLaptop,
  coStarPromptFramework,
  bestLlmRightNow,
  isQwenGdprCompliant,
  isDeepseekGdprSafe,
  canLocalLlmHelpGdpr,
  bestGpuUnder300LocalLlm,
  bestGpuUnder600LocalLlm,
  bestSsdFastModelLoading,
  macMiniM4LocalLlm,
  runpodVsVastaiPricing,
  cursorProVsContinueDev,
  cloudGpuCostPerHour,
  bestEgpuOllamaMacbook,
  bestBudgetAiLaptopUnder1000,
  bestVpnDownloadingAiModels,
  mlxVsOllamaVsLlamacpp,
  convertOllamaModelToMlx,
  ollamaMlxAppleSilicon,
  bestQuantization6gbVram,
  mistralSmall24bVsQwen14bVsLlama8b,
  strixHaloOllamaVulkan,
  // China Sprint 2026-05-26
  bestQwenModelForCoding,
  deepseekV3LocalHardwareRequirements,
  chinesePromptingVsEnglishPrompting,
  sillyTavernChineseRoleplaySetup,
  // Commercial Sprint 2026-05-26
  bestVpnForAiDevelopmentChina2026,
  bestMiniPcForOllamaServerAlwaysOn,
  bestEgpuSetupForMacbookLocalLlm2026,
  bestCloudGpuForFineTuningUnder1PerHour,
  bestAiTextToSpeechForContentCreators,
  bestOpenSourceAlternativesToChatgptPlus,
  cheapestWayToRun70bModelLocally,
  // Japan Sprint 2026-05-27
  bestLocalLlmAppsJapanAndroid,
  bestJapaneseLanguageModelsLocal,
  runLocalLlmOnXperiaJapan,
  bestMiniPcLocalLlmJapan,
  bestGpuLocalLlmJapanPrice,
  // Knowledge & GEO Sprint 2026-06-12
  aiModelKnowledgeCutoffDates,
  // DeepSeek Series 2026-06-19
  deepseekR1DistillVramCheatsheet,
  bestDeepseekDistillForYourGpu,
  // 2026-07 batch — SCAFFOLD ONLY
  bestGpuUnder1000LocalLlm,
  rtx4060VsRtx306012gb,
  bestIntelArcGpuLocalLlm,
  bestRtx4090Setup70bModels,
  bestNpuCopilotPcLocalLlm,
  bestLocalLlmMacbookAirNoEgpu,
  bestLocalLlm32gbUnifiedMemoryMac,
  bestWindowsLaptopLocalLlmUnder1500,
  fineTuning7bModelLocallyHardware,
  m4MaxVsM4ProLocalLlm,
  bestLocalLlmUnder8bRealtimeChat,
  ggufVsGptqVsAwq,
  ollamaVsVllmVsTgi,
  bestEmbeddingModelLocalRag,
  bestLocalLlmDocumentSummarization,
  localLlmRaspberryPi5,
  bestKoreanLanguageModelsLocal,
  bestChinaCompliantLocalLlm,
  bestLocalLlmLegalMedicalPrivacy,

  // 2026-07 batch, Round 2 — SCAFFOLD ONLY
  bestLocalLlmBenchmarkingTool,
  bestLocalLlmForSqlDataAnalysis,
  bestLocalLlmForTranslation,
  speculativeDecodingExplained,
  loraVsFullFineTuning,
  bestLocalLlmLicenseComparison,
  bestStructuredJsonOutputLocalLlm,
  bestModelMergingToolMergekit,
  wsl2VsNativeWindowsOllama,
  bestGpuLocalLlmUaePrice,

  // 2026-07 batch, Round 2 — gap-fill (survivor of content-comparison audit)
  hybridLocalCloudLlmStrategy,

  // 2026-07 batch, Round 3
  sglangVsVllmLocalServing,
  llamaCppGgufConversionGuide,
  promptCachingForLocalLlmExplained,
  bestPiiRedactionToolLocalLlm,
  bestLocalLlmObsidianIntegration,
  bestLocalLlmReasoningUi,
  bestLocalLlmCustomerSupportChatbot,

  // Balcony Solar State Regulation — Round 1 (EN-only exception)
  isBalconySolarLegalUtah,
  isBalconySolarLegalMaine,
  isBalconySolarLegalVirginia,
  isBalconySolarLegalMaryland,
  isBalconySolarLegalColorado,
  isBalconySolarLegalNewHampshire,
  isBalconySolarLegalVermont,
  isBalconySolarLegalConnecticut,
  isBalconySolarLegalNewJersey,
  isBalconySolarLegalCalifornia,
  isBalconySolarLegalNewYork,

  // Local AI Trends 2027 — 10-part series
  localAiTrend2027CloudSubsidyCollapse,
  localAiTrend2027AiPcNpuNormalization,
  localAiTrend2027SmallLanguageModels,
  localAiTrend2027PrivateRag,
  localAiTrend2027FrontierDesktopAi,
  localAiTrend2027HybridLocalCloudRouting,
  localAiTrend2027AiNasHomeServer,
  localAiTrend2027LocalAgenticAi,
  localAiTrend2027DataSovereigntyCompliance,
  localAiTrend2027NoCodeFineTuning,
  areUncensoredModelsSafeToDownload,

  julia1VsJev,
}
