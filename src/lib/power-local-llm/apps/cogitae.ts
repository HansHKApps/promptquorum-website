// Local AI App Directory — Cogitae (layer: desktop, native macOS AI workspace)
// Added 2026-12-25 (intake round 24). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: cogitae.ai (home, documentation, changelog, download page, privacy policy last updated 2026-09-28,
// license terms EULA last updated 2026-10-28). robots.txt allows all crawlers.
// HQ US: privacy policy names BitArts Ltd, Overland Park, Kansas as controller; EULA is governed by Kansas law. No separate imprint page exists.
// Last upstream update: changelog 1.1.24 dated 2026-12-14 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cogitae',
  name: 'Cogitae',
  categories: ['general-chat-clients', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local models via MLX (Apple Silicon, in-process) and llama.cpp server; cloud providers with own keys; license checks and plugin updates contact BitArts
  platforms: ['mac'],
  worksWith: ['llama.cpp', 'MLX'],
  engine: 'both', // MLX runs in the app; llama.cpp and cloud providers are external
  license: 'Closed source', // EULA: no right to access the source code
  price: 'freemium', // free version (1 Mac), 14-day trial, paid license $25 one-time for the current major version (up to 3 Macs), read 2026-12-26
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs: MLX requires Apple Silicon; no RAM figure published
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'docs'],
  mcpSupport: true, // changelog 1.1.19 and 1.1.24: MCP tools and servers
  hqCountry: 'US',
  hqCountrySource: 'https://cogitae.ai/privacy/',
  url: 'cogitae.ai',
  storeLinks: {
    web: 'https://cogitae.ai',
    appStore: 'https://apps.apple.com/us/app/cogitae/id6760565426', // free iPhone/iPad companion; no AI runs on the iOS device per the docs
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: cogitae.ai/download offers a Download for macOS button (showed Preparing at read time) after accepting the license terms; changelog 1.1.20 says the app updates itself in place; no terminal step',
  tagline: {
    en: 'Native Mac AI workspace for chat, files and scheduled agents that runs MLX or llama.cpp local models, or your own API keys; in-app local models need Apple silicon',
    de: 'Nativer Mac-KI-Arbeitsplatz für Chat, Dateien und geplante Agenten mit lokalen MLX- oder llama.cpp-Modellen oder eigenen API-Schlüsseln; lokale Modelle in der App brauchen Apple Silicon',
    fr: 'Espace IA natif pour Mac (chat, fichiers, agents planifiés) avec modèles locaux MLX ou llama.cpp, ou vos propres clés API ; les modèles locaux intégrés exigent Apple Silicon',
    ja: 'チャット、ファイル、スケジュール実行のエージェントを備えたMac向けネイティブAIワークスペース。MLXやllama.cppのローカルモデルまたは自分のAPIキーを使え、アプリ内のローカルモデルはApple Silicon専用',
    zh: '面向聊天、文件和定时代理的 Mac 原生 AI 工作区，可运行 MLX 或 llama.cpp 本地模型，或使用你自己的 API 密钥；应用内本地模型需要 Apple 芯片',
    es: 'Espacio de IA nativo para Mac con chat, archivos y agentes programados que ejecuta modelos locales MLX o llama.cpp, o tus propias claves API; los modelos locales integrados exigen Apple Silicon',
    pt: 'Espaço de IA nativo para Mac com chat, arquivos e agentes agendados que roda modelos locais MLX ou llama.cpp, ou suas próprias chaves de API; os modelos locais integrados exigem Apple Silicon',
    ar: 'مساحة عمل ذكاء اصطناعي أصلية لنظام Mac للمحادثة والملفات والوكلاء المجدولين، تشغّل نماذج محلية عبر MLX أو llama.cpp أو مفاتيح API الخاصة بك؛ والنماذج المحلية داخل التطبيق تتطلب Apple Silicon',
    ko: '채팅, 파일, 예약 에이전트를 위한 Mac용 네이티브 AI 워크스페이스로, MLX나 llama.cpp 로컬 모델 또는 직접 입력한 API 키를 쓰며 앱 내 로컬 모델은 Apple 실리콘이 필요함',
  },
  compare: { builtInEngine: true, mcp: true, fileChat: true, localLlm: true, codeExecution: true, memory: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'cogitae-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.1.24',
    versionSourceUrl: 'https://cogitae.ai/changelog/',
  },
  verdict: 'Best for Apple silicon Mac owners who want one workspace for branching chat, scheduled agents and Mac tools with MLX or llama.cpp local models or their own API keys; limited by Apple silicon for in-app local models, paid research tools, closed source, undocumented offline use and privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-14', // changelog 1.1.24, read 2026-12-26
  lastUpstreamUpdateSource: 'https://cogitae.ai/changelog/',
}
