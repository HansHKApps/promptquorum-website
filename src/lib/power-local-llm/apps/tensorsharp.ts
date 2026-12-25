// Local AI App Directory — TensorSharp (layer: .NET local inference engine with the TensorAgent desktop app)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: tensorsharp.ai (home, tensoragent.html; no privacy page), GitHub zhongkaifu/TensorSharp (BSD-3-Clause,
// README, docs/tensoragent_desktop.md, USAGE.md, release v2026.12.09, commits, issues, InfoPlist language folders).
// Latest release v2026.12.09 (2026-12-09); newest substantive commit 2026-12-23 -> NOT stale.
// No impressum or privacy policy -> no HQ flag. iPhone/iPad are source builds only, so ios is not listed.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tensorsharp',
  name: 'TensorSharp',
  categories: ['inference-engines'],
  interfaces: ['desktop', 'cli', 'web', 'library'],
  exposesApi: true, // Ollama-, OpenAI- and Anthropic-compatible APIs
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['GGUF', 'Hugging Face', 'Ollama API', 'OpenAI API', 'MCP'],
  engine: 'builtin',
  license: 'BSD-3-Clause',
  price: 'free',
  hardware: { ramGb: 12, vramGb: null, cpuOnly: true, variesByModel: true }, // desktop guide: catalog starts at 12 GB system RAM; CPU backends exist
  stars: 734, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build', 'chat', 'agent'],
  url: 'tensorsharp.ai',
  storeLinks: {
    github: 'https://github.com/zhongkaifu/TensorSharp',
    web: 'https://tensorsharp.ai',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'], // Linux has CLI/server archives only
  installEvidence: 'GitHub Releases v2026.12.09 (2026-12-09): tensoragent-desktop osx-arm64 .dmg/.pkg, win-x64 .msi (CPU/CUDA); Mac packages signed and notarized, Windows unsigned; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: '.NET engine that runs models locally with CLI, web chat and compatible APIs, plus the TensorAgent desktop app for Mac and Windows',
    de: '.NET-Engine für lokale Modelle mit CLI, Web-Chat und kompatiblen APIs, dazu die Desktop-App TensorAgent für Mac und Windows',
    fr: 'Moteur .NET pour modèles locaux avec CLI, chat web et API compatibles, plus l’application TensorAgent pour Mac et Windows',
    es: 'Motor .NET para modelos locales con CLI, chat web y API compatibles, más la app TensorAgent para Mac y Windows',
    pt: 'Motor .NET para modelos locais com CLI, chat web e APIs compatíveis, além do app TensorAgent para Mac e Windows',
    ja: 'CLI、Webチャット、互換APIを備えた.NETのローカル推論エンジン。Mac・Windows向けアプリTensorAgentもあり',
    zh: '.NET 本地推理引擎，提供命令行、网页聊天和兼容 API，并有 Mac、Windows 应用 TensorAgent',
    ar: 'محرك .NET لتشغيل النماذج محليًا بسطر أوامر ودردشة ويب وواجهات متوافقة، مع تطبيق TensorAgent لـ Mac وWindows',
    ko: 'CLI, 웹 채팅, 호환 API를 갖춘 .NET 로컬 추론 엔진과 Mac·Windows용 TensorAgent 앱',
  },
  reviewSlug: 'tensorsharp-review',
  pqReview: {
    date: '2026-12-25',
    version: '2026.12.09',
    versionSourceUrl: 'https://github.com/zhongkaifu/TensorSharp/releases/latest',
  },
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, amdGpu: true, cpuInference: true, distributed: true }, // README backends and multi-GPU/multi-node
  verdict: 'Best for .NET developers and Apple Silicon users who want one local engine for chat, APIs and media models; the server has no built-in authentication and Windows packages are unsigned.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // newest substantive commit on main; latest release v2026.12.09 is from 2026-12-09
  lastUpstreamUpdateSource: 'https://github.com/zhongkaifu/TensorSharp/commits/main',
}
