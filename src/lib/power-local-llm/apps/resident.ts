// Local AI App Directory — Resident (layer: mobile, on-device AI agent for iPhone and iPad)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: getresident.app (home incl. FAQ, /privacy/ updated 2026-11-16; no robots.txt, GitHub Pages 404),
// App Store listing id6837012938 (iTunes lookup API: v1.0, currentVersionReleaseDate 2026-12-02, 52.7 MB, iOS/iPadOS 18.0+, free, no in-app purchase listed,
// privacy label "Data Not Collected"; listing also shows Mac (M1+) and Apple Vision compatibility) and github.com/jflick58/resident (LICENSE Apache-2.0,
// release v1.0 published 2026-12-04, PR #6 "render svg and html visuals in chat" merged 2026-12-18 = last substantive commit; later commit 2026-12-20 only changes test data).
// HQ: seller is an individual developer; the privacy page names no address or country -> no flag.
// Last upstream update: 2026-12-18 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'resident',
  name: 'Resident',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  exposesApi: false,
  locality: 'local', // maker: models run on the device; web search, page reading, connectors and an added server (Ollama, LM Studio) send data only when enabled (privacy page 2026-11-16)
  platforms: ['ios'], // iPhone and iPad (iOS/iPadOS 18+); the App Store also lists Mac (M1+) and Apple Vision compatibility, native build not stated
  worksWith: ['Ollama', 'LM Studio', 'GitHub', 'Hugging Face'], // optional own server per the site; connectors per the site; models from Hugging Face
  engine: 'both', // MLX models on the device plus an optional external OpenAI-compatible server
  license: 'Apache-2.0', // LICENSE file in the repository
  price: 'free', // App Store: free, no in-app purchase listed (checked 2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // site: larger models need a recent device with more memory; 27B needs 12 GB
  stars: 10, // GitHub API 2026-12-26 (tile only; never typed into the article)
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['phone', 'chat', 'agent', 'docs', 'code'],
  mcpSupport: true, // site: any MCP server added by its address, plus listed connectors
  url: 'getresident.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938',
    github: 'https://github.com/jflick58/resident',
    web: 'https://getresident.app',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6837012938 (v1.0, iOS/iPadOS 18.0 or later, 52.7 MB, free); standard store install, then a model download (recommended about 1.3 GB), no terminal step; building from source is optional',
  tagline: {
    en: 'Free, Apache-2.0 iPhone and iPad app that runs small local models with agent tools; Shortcuts automation needs iOS 27',
    de: 'Kostenlose iPhone- und iPad-App unter Apache 2.0, die kleine lokale Modelle mit Agenten-Werkzeugen ausführt; die Kurzbefehl-Automatisierung braucht iOS 27',
    fr: "Application iPhone et iPad gratuite sous Apache 2.0 qui exécute de petits modèles locaux avec des outils d'agent ; l'automatisation par Raccourcis exige iOS 27",
    ja: '小型ローカルモデルとエージェント用ツールをiPhone・iPadで動かす、Apache 2.0の無料アプリ。ショートカットによる自動化にはiOS 27が必要',
    zh: '免费的 Apache 2.0 iPhone 和 iPad 应用，用智能体工具运行小型本地模型；快捷指令自动化需要 iOS 27',
    es: 'App gratuita para iPhone y iPad con licencia Apache 2.0 que ejecuta pequeños modelos locales con herramientas de agente; la automatización con Atajos exige iOS 27',
    pt: 'App gratuito para iPhone e iPad com Apache 2.0 que executa pequenos modelos locais com ferramentas de agente; a automação por Atalhos exige iOS 27',
    ar: 'تطبيق مجاني لهواتف iPhone وأجهزة iPad بترخيص Apache 2.0 يشغّل نماذج محلية صغيرة بأدوات وكيل؛ وأتمتة الاختصارات تتطلب iOS 27',
    ko: '작은 로컬 모델을 에이전트 도구와 함께 실행하는 무료 Apache 2.0 iPhone·iPad 앱으로, 단축어 자동화에는 iOS 27이 필요함',
  },
  // Comparison attributes (mobile chat segment), verified 2026-12-26 against getresident.app, its privacy page and the App Store text; a missing key = not stated there, never false.
  // offline = site FAQ "Once a model is on your device, chatting needs no connection"; importModels = "any MLX model on Hugging Face can be added by its link";
  // modelDownloads = in-app model library; visionInput = site: Qwen 3.5 and Gemma 4 read photos and screenshots; voice = privacy page: dictation turned into text by a model on the device.
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'resident-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/resident-fully-local-ai-agent/id6837012938',
  },
  verdict: 'Best for iPhone owners who want a free, open-source app that gives small local models tools such as web search, file editing and connectors; limited by Shortcuts automation needing iOS 27, the largest model needing a 12 GB phone, a store build older than the repository and speed, quality and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-18', // PR #6 (feat: render svg and html visuals in chat, 21 files of app code) merged 2026-12-18; App Store v1.0 dated 2026-12-02, release v1.0 2026-12-04; read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/jflick58/resident/pull/6',
}
