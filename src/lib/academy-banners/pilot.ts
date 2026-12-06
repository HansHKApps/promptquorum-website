// The Academy banner pilot: which pages carry which Academy banner, and which pages are the matched controls.
// Pages are keyed by their English path; the same entry applies to all 8 locale versions (/de/..., /fr/..., ...).
// Selected 2026-12-06 from GSC EN page impressions, 28 days 2026-11-09 to 2026-12-06 (63 article pages qualified with >= 500 impressions; top 50 taken).
// Pool: published articles in local-llms, power-local-llm, prompt-bites. Left out: hubs, app reviews and hands-on tests ("app pages", assumption: *-review, *-hands-on-test),
// every page of the promo pilot (PILOT_GROUPS, PILOT_CONTROLS, PILOT_EXCLUDED), every affiliate-banner page and no-fit control, and the ad-display-test pages.
// prompt-engineering and blog have no page left after those exclusions.
// Counts: 50 groups; 20 with mid40 + mid70 (the longest by measured EN text length, string characters of the en block; a proxy, not rendered height);
// 20 with a side panel (10 left / 10 right, alternating by rank); variants A/B/C/D = 13/13/12/12 (round-robin by impressions rank).
// Controls: 18 matched controls (same cluster, nearest EN impressions, no banner); the pool of unbannered pages is too small for one per group (owner decision pending).
// Off by default: runs only when NEXT_PUBLIC_ACADEMY_BANNER_PILOT === "true" and Academy promo is enabled (see config.ts).
import type { AcademyBannerEntry } from './types'

export const ACADEMY_BANNER_GROUPS: Readonly<Record<string, AcademyBannerEntry>> = {
  '/power-local-llm/local-ai-on-android-guide': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'A' },
  '/prompt-bites/best-qwen-model-for-coding': { top: true, variant: 'B' },
  '/prompt-bites/best-moe-models-local-coding': { top: true, variant: 'C' },
  '/prompt-bites/best-local-llm-6gb-vram': { top: true, variant: 'D' },
  '/power-local-llm/local-ai-on-iphone-guide': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'A' },
  '/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'B' },
  '/prompt-bites/best-local-llm-coding-12gb-vram': { top: true, variant: 'C' },
  '/power-local-llm/piper-vs-kokoro-tts': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'D' },
  '/prompt-bites/llama-cpp-gguf-conversion-guide': { top: true, variant: 'A' },
  '/prompt-bites/best-ollama-models-cpu-only': { top: true, variant: 'B' },
  '/power-local-llm/voice-assistant-local-mobile-offline': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'C' },
  '/prompt-bites/deepseek-v3-local-hardware-requirements': { top: true, variant: 'D' },
  '/prompt-bites/ollama-latest-version': { top: true, variant: 'A' },
  '/power-local-llm/tensorrt-llm-explained': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'B' },
  '/prompt-bites/what-is-q4-k-m-quantization': { top: true, variant: 'C' },
  '/power-local-llm/continue-dev-vs-cline-vs-aider-local': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'D' },
  '/power-local-llm/autonomous-local-agents-actually-work': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'A' },
  '/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'B' },
  '/prompt-bites/best-14b-models-coding': { top: true, variant: 'C' },
  '/power-local-llm/best-local-tts-mac': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'D' },
  '/power-local-llm/best-local-tts-nvidia-gpu': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'A' },
  '/local-llms/apple-silicon-whisper-metal-benchmark': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'B' },
  '/local-llms/local-llm-commercial-license-guide-business': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'C' },
  '/prompt-bites/best-mini-pc-for-local-llm': { top: true, variant: 'D' },
  '/local-llms/open-weight-vs-open-source-ai-models': { top: true, variant: 'A' },
  '/power-local-llm/deepseek-vs-qwen-local-comparison-2026': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'B' },
  '/prompt-bites/best-local-llm-apps-android': { top: true, variant: 'C' },
  '/power-local-llm/exllamav2-explained': { top: true, variant: 'D' },
  '/prompt-bites/best-ollama-models-4gb-vram': { top: true, variant: 'A' },
  '/prompt-bites/best-ollama-models-rtx-3060-12gb': { top: true, variant: 'B' },
  '/prompt-bites/best-local-llm-document-summarization': { top: true, variant: 'C' },
  '/prompt-bites/chinese-prompting-vs-english-prompting': { top: true, variant: 'D' },
  '/local-llms/hp-z2-mini-g1a-local-ai-workstation': { top: true, variant: 'A' },
  '/prompt-bites/best-china-compliant-local-llm': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'B' },
  '/power-local-llm/replace-grammarly-notion-ai-with-local': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'C' },
  '/prompt-bites/best-japanese-language-models-local': { top: true, variant: 'D' },
  '/power-local-llm/local-llm-email-and-calendar-automation': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'A' },
  '/prompt-bites/which-ollama-models-support-vision': { top: true, variant: 'B' },
  '/local-llms/deepseek-local-china-data-privacy-2026': { top: true, variant: 'C' },
  '/power-local-llm/llamafile-explained': { top: true, variant: 'D' },
  '/prompt-bites/qwen-coder-vs-deepseek-coder': { top: true, variant: 'A' },
  '/prompt-bites/best-models-amd-5700x-3070ti': { top: true, variant: 'B' },
  '/power-local-llm/best-embedding-models-local-rag-2026': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'C' },
  '/power-local-llm/local-ai-app-with-built-in-rag': { top: true, mid40: true, mid70: true, panel: 'left', variant: 'D' },
  '/prompt-bites/best-korean-language-models-local': { top: true, variant: 'A' },
  '/local-llms/gmktec-evo-x5-pro-local-ai-workstation': { top: true, variant: 'B' },
  '/prompt-bites/best-local-llm-16gb-ram-laptop': { top: true, variant: 'C' },
  '/prompt-bites/wsl2-vs-native-windows-ollama': { top: true, variant: 'D' },
  '/prompt-bites/radeon-6800m-local-llm': { top: true, variant: 'A' },
  '/power-local-llm/localai-explained': { top: true, mid40: true, mid70: true, panel: 'right', variant: 'B' },
}

/** Matched controls: same cluster, similar EN impressions, no Academy banner. Value = the treated group it matches. */
export const ACADEMY_BANNER_CONTROLS: Readonly<Record<string, string>> = {
  '/power-local-llm/replace-github-copilot-with-local-llm': '/power-local-llm/local-ai-on-android-guide',
  '/prompt-bites/ollama-mlx-apple-silicon': '/prompt-bites/best-qwen-model-for-coding',
  '/prompt-bites/mlx-vs-ollama-vs-llamacpp': '/prompt-bites/best-moe-models-local-coding',
  '/prompt-bites/best-frontend-for-ollama': '/prompt-bites/best-local-llm-6gb-vram',
  '/power-local-llm/local-llm-with-logseq-and-joplin': '/power-local-llm/local-ai-on-iphone-guide',
  '/power-local-llm/chat-with-1000-pdfs-locally': '/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts',
  '/prompt-bites/best-local-llm-for-translation': '/prompt-bites/best-local-llm-coding-12gb-vram',
  '/power-local-llm/vlm-video-analytics-drones-edge': '/power-local-llm/piper-vs-kokoro-tts',
  '/prompt-bites/best-local-llm-for-sql-data-analysis': '/prompt-bites/llama-cpp-gguf-conversion-guide',
  '/prompt-bites/jan-vs-lm-studio': '/prompt-bites/best-ollama-models-cpu-only',
  '/power-local-llm/radiant-canvas': '/power-local-llm/voice-assistant-local-mobile-offline',
  '/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026': '/prompt-bites/deepseek-v3-local-hardware-requirements',
  '/local-llms/qwen-gdpr-privacy-manifesto-2026': '/prompt-bites/ollama-latest-version',
  '/local-llms/running-70b-models-apple-silicon-m5-max': '/power-local-llm/tensorrt-llm-explained',
  '/local-llms/galaxy-vs-iphone-on-device-ai-2026': '/prompt-bites/what-is-q4-k-m-quantization',
  '/local-llms/best-saudi-arabic-local-llms-allam-2026': '/power-local-llm/continue-dev-vs-cline-vs-aider-local',
  '/local-llms/qwen-coder-vs-deepseek-mistral-local-2026': '/power-local-llm/autonomous-local-agents-actually-work',
  '/local-llms/lobechat-bigagi-nextchat-pageassist-chatbox-compared': '/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag',
}
