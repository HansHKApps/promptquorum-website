// Local AI App Directory — GenieX by Qualcomm (on-device inference runtime for Snapdragon)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: geniex.aihub.qualcomm.com docs, github.com/qualcomm/GenieX (README, LICENSE, releases, commits, issues). HQ unset: qualcomm.com policy pages render via JavaScript and were not readable.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'geniex',
  name: 'GenieX',
  categories: ['inference-engines', 'sdks-libraries'],
  interfaces: ['cli', 'library'],
  locality: 'local',
  platforms: ['win', 'linux', 'android'],
  worksWith: null,
  engine: 'builtin',
  license: 'BSD-3-Clause (bundled Qualcomm AI Runtime files are proprietary)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 8640,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'geniex.aihub.qualcomm.com',
  storeLinks: { web: 'https://geniex.aihub.qualcomm.com', github: 'https://github.com/qualcomm/GenieX' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'v0.14.0 release asset geniex-cli-setup-windows-arm64-v0.14.0.exe (docs: not yet code-signed); Linux ARM64 uses an install script or Docker; checked 2026-12-25',
  tagline: {
    en: "Qualcomm’s runtime for running GGUF and pre-compiled models on Snapdragon NPU, GPU or CPU, with a local OpenAI-compatible server",
    de: "Qualcomms Laufzeit für GGUF- und vorkompilierte Modelle auf Snapdragon-NPU, -GPU oder -CPU, mit lokalem OpenAI-kompatiblem Server",
    fr: "Moteur de Qualcomm pour exécuter des modèles GGUF et précompilés sur NPU, GPU ou CPU Snapdragon, avec serveur local compatible OpenAI",
    ja: "GGUFや事前コンパイル済みモデルをSnapdragonのNPU・GPU・CPUで動かすQualcommのランタイム。OpenAI互換のローカルサーバー付き",
    zh: "高通的推理运行时，在 Snapdragon 的 NPU、GPU 或 CPU 上运行 GGUF 和预编译模型，带兼容 OpenAI 的本地服务器",
    es: "Motor de Qualcomm para modelos GGUF y precompilados en NPU, GPU o CPU Snapdragon, con servidor local compatible con OpenAI",
    pt: "Motor da Qualcomm para modelos GGUF e pré-compilados em NPU, GPU ou CPU Snapdragon, com servidor local compatível com OpenAI",
    ar: "محرك من Qualcomm لتشغيل نماذج GGUF والنماذج المترجمة مسبقاً على NPU أو GPU أو معالج Snapdragon مع خادم محلي متوافق مع OpenAI",
    ko: "GGUF와 사전 컴파일 모델을 Snapdragon NPU·GPU·CPU에서 실행하는 Qualcomm 런타임. OpenAI 호환 로컬 서버 제공",
  },
  reviewSlug: 'geniex-review',
  pqReview: { date: '2026-12-25', version: 'v0.14.0', versionSourceUrl: 'https://github.com/qualcomm/GenieX/releases/tag/v0.14.0' },
  compare: { openaiApi: true, cpuInference: true },
  verdict: 'Best for Snapdragon owners who want local models on the NPU through a command line, SDK or local server; limited to Qualcomm chips, a developer preview, an unsigned Windows installer and proprietary Qualcomm files in the NPU path.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/qualcomm/GenieX/commits/main',
}
