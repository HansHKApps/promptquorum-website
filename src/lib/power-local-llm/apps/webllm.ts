// Local AI App Directory — WebLLM (in-browser LLM inference library, MLC project)
// Added 2026-12-25. No maker outreach; no founder badge. No pictures (owner rule 2026-12-25).
// Verified 2026-12-25 against webllm.mlc.ai, README, src/config.ts, npm and GitHub releases/commits.
// Release v0.2.89 (2026-11-17); substantive commits 2026-12-12 -> NOT stale.
// hqCountry unset: no privacy policy or impressum found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'webllm',
  name: 'WebLLM',
  categories: ['in-browser-webgpu', 'inference-engines'],
  interfaces: ['library'],
  locality: 'local',
  platforms: ['web'],
  worksWith: null,
  engine: 'library',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // needs WebGPU
  stars: 19506, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'chat'],
  url: 'webllm.mlc.ai',
  storeLinks: {
    web: 'https://webllm.mlc.ai',
    github: 'https://github.com/mlc-ai/web-llm',
  },
  installEffort: 'one-command',
  installEvidence: 'README: npm install @mlc-ai/web-llm, or import from a CDN; checked 2026-12-25',
  tagline: {
    en: 'JavaScript library that runs language models inside the browser with WebGPU; weights download on first use',
    de: 'JavaScript-Bibliothek, die Sprachmodelle mit WebGPU im Browser ausführt; Gewichte werden beim ersten Start geladen',
    es: 'Biblioteca JavaScript que ejecuta modelos de lenguaje en el navegador con WebGPU; descarga pesos en el primer uso',
    fr: 'Bibliothèque JavaScript qui exécute des modèles de langage dans le navigateur avec WebGPU ; poids téléchargés au départ',
    ja: 'WebGPUでブラウザー内に言語モデルを動かすJavaScriptライブラリ。重みは初回に取得',
    pt: 'Biblioteca JavaScript que roda modelos de linguagem no navegador com WebGPU; baixa os pesos no primeiro uso',
    ar: 'مكتبة JavaScript تشغّل نماذج اللغة داخل المتصفح عبر WebGPU، وتنزّل الأوزان عند أول استخدام',
    zh: '借助 WebGPU 在浏览器内运行语言模型的 JavaScript 库；首次使用时下载权重',
    ko: 'WebGPU로 브라우저 안에서 언어 모델을 실행하는 JavaScript 라이브러리, 첫 사용 때 가중치 다운로드',
  },
  reviewSlug: 'webllm-review',
  pqReview: { date: '2026-12-25', version: '0.2.89', versionSourceUrl: 'https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89' },
  // Comparison attributes (inference-engines segment): only what the README states.
  compare: { openaiApi: true },
  verdict: 'Best for web developers who want a model running inside the browser; limited by WebGPU and graphics-memory needs and large first-run downloads; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-12',
  lastUpstreamUpdateSource: 'https://github.com/mlc-ai/web-llm/commits/main',
}
