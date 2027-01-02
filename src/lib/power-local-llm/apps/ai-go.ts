// Local AI App Directory — AI:GO (Lablup): desktop app and server for local and cloud models (layer: chat client and runtime)
// Added 2027-01-01. Facts read 2027-01-01 from go.backend.ai/en/, the manual FAQ, the lablup/backend.ai-go-releases repository and release notes. No hands-on test.
// Release builds are stated as Apache 2.0, but the source code is not published, so the licence label is not a plain open-source one.
// HQ KR: Lablup Inc., Seoul (press release). Stars null: the public repository holds releases only.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ai-go',
  name: 'AI:GO',
  categories: ['general-chat-clients', 'runtimes-managers'],
  interfaces: ['desktop', 'cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['llama.cpp', 'MLX', 'Ollama', 'LM Studio', 'vLLM', 'OpenAI', 'Anthropic', 'MCP'],
  engine: 'both',
  license: 'Apache-2.0 builds, source code not published',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['chat', 'agent', 'docs', 'serve'],
  url: 'go.backend.ai',
  storeLinks: { web: 'https://go.backend.ai/en/', github: 'https://github.com/lablup/backend.ai-go-releases' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: go.backend.ai/en/ offers a macOS DMG (162.4 MB), a Windows x64 installer, Linux AppImage builds for x64 and ARM64 and a Homebrew cask.',
  hqCountry: 'KR',
  hqCountrySource: 'https://www.lablup.com/press/2026-11-lablup-launches-ai-go-v2',
  tagline: {
    en: 'Desktop app and server that runs local models, connects cloud ones and pools the computers on your network',
    de: 'Desktop-App und Server, die lokale Modelle ausführen, Cloud-Modelle anbinden und Rechner im Netzwerk bündeln',
    fr: 'Application de bureau et serveur qui exécute des modèles locaux, relie le cloud et mutualise les ordinateurs du réseau',
    ja: 'ローカルモデルを実行し、クラウドモデルにも接続して、LAN内のPCを連携させるデスクトップアプリ兼サーバー',
    zh: '运行本地模型、连接云端模型并联合局域网内多台电脑的桌面应用与服务器',
    es: 'App de escritorio y servidor que ejecuta modelos locales, conecta los de la nube y une los equipos de tu red',
    pt: 'App de desktop e servidor que roda modelos locais, conecta modelos na nuvem e une os computadores da rede',
    ar: 'تطبيق مكتبي وخادم يشغّل النماذج المحلية ويتصل بالسحابية ويجمع حواسيب شبكتك',
    ko: '로컬 모델을 실행하고 클라우드 모델을 연결하며 네트워크의 컴퓨터를 묶는 데스크톱 앱 겸 서버',
  },
  menuLanguages: { count: '8', sourceUrl: 'https://github.com/lablup/backend.ai-go-releases/releases/tag/v2.0.0', readDate: '2027-01-01' },
  smallestLlm: { basis: 'smallest-named', model: 'Qwen3-4B', paramSize: '4B', memoryNeed: '8 GB RAM', externalServers: ['Ollama', 'LM Studio', 'vLLM'], sourceUrl: 'https://go.backend.ai/en/manual/reference/faq/', readDate: '2027-01-01' },
  mcpSupport: true,
  exposesApi: true,
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, mcp: true, fileChat: true, voice: true, openaiApi: true, desktopApp: true, modelLibrary: true, headless: true },
  reviewSlug: 'ai-go-review',
  pqReview: { date: '2027-01-01', version: '2.0.4', versionSourceUrl: 'https://github.com/lablup/backend.ai-go-releases/releases/tag/v2.0.4' },
  verdict: 'Best for people who want chat, agents and a model server in one app and have several computers to combine; limited by unpublished source code, a wide feature set to learn and an 8 GB RAM floor, and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-01',
  lastUpstreamUpdateSource: 'https://github.com/lablup/backend.ai-go-releases/releases/tag/v2.0.4',
}
