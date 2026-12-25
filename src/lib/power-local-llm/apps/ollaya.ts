// Local AI App Directory — Ollaya (layer: local server for open decision models)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: ollaya.dev (home, download, docs/faq, docs/cloud; /privacy and /terms 404), GitHub ollaya-dev/ollaya
// (homepage field = ollaya.dev; Apache-2.0; README, docs/api.md, releases, commits, issues). Independent of Ollama.
// Latest release v0.18.0 (2026-10-25); newest commit on main 2026-12-18 -> NOT stale.
// No privacy policy, terms or impressum -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ollaya',
  name: 'Ollaya',
  categories: ['inference-engines', 'runtimes-managers'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true, // /v1/systemone, /v1/decisions, /api/decide on 127.0.0.1:11435
  locality: 'local', // models run on the user's machine or server; Ollaya Cloud (closed beta) is a separate hosted offer
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Hugging Face', 'MCP clients', 'TypeSafe SDK', 'Docker'],
  engine: 'builtin', // ONNX Runtime and llama.cpp
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // README: laya runs on CPU; winnow:e4b wants an NVIDIA GPU with 10 GB+
  stars: 1543, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'agent'],
  url: 'ollaya.dev',
  storeLinks: {
    github: 'https://github.com/ollaya-dev/ollaya',
    web: 'https://ollaya.dev',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.18.0 assets Ollaya-macos-arm64.dmg, Ollaya-windows-x64-setup.exe/.msi, Ollaya-linux AppImage/.deb/.rpm, linked from ollaya.dev/download; desktop app alone runs on CPU on Windows/Linux; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Runs open decision models on your own hardware for routing, guardrails and triage in AI agents',
    de: 'Führt offene Entscheidungsmodelle auf eigener Hardware aus: Routing, Schutzregeln und Triage für KI-Agenten',
    fr: 'Exécute des modèles de décision ouverts sur votre matériel : routage, garde-fous et tri pour agents IA',
    es: 'Ejecuta modelos de decisión abiertos en tu hardware: enrutado, protección y triaje para agentes de IA',
    pt: 'Executa modelos de decisão abertos no seu hardware: roteamento, proteção e triagem para agentes de IA',
    ja: '手元のハードウェアでオープンな判断モデルを実行し、AIエージェントの振り分けや安全確認に使う',
    zh: '在自有硬件上运行开放决策模型，为 AI 智能体做路由、护栏和分诊',
    ar: 'يشغّل نماذج قرار مفتوحة على عتادك للتوجيه وحواجز الأمان والفرز في وكلاء الذكاء الاصطناعي',
    ko: '자신의 하드웨어에서 공개 의사결정 모델을 실행해 AI 에이전트의 라우팅과 분류에 사용',
  },
  reviewSlug: 'ollaya-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.18.0',
    versionSourceUrl: 'https://github.com/ollaya-dev/ollaya/releases/latest',
  },
  compare: { nvidiaGpu: true, appleSilicon: true, amdGpu: true, cpuInference: true }, // README hardware section; no OpenAI-compatible API claimed
  verdict: 'Best for developers who want small local decision models behind a simple API; the desktop app alone runs on the CPU on Windows and Linux, the Windows app is unsigned and the server has no password by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18', // newest commit on main; latest release v0.18.0 is from 2026-10-25
  lastUpstreamUpdateSource: 'https://github.com/ollaya-dev/ollaya/commits/main',
}
