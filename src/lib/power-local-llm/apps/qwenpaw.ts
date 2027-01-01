// Local AI App Directory — QwenPaw (layer: personal AI assistant with memory, skills and chat-app channels; local runtime, Ollama, LM Studio or cloud models).
// 2027-01-01: since 2.3.1 QwenPaw Local (llama.cpp) is an optional official plugin, still in testing per docs/models; not built in.
// Added 2026-12-22 on an owner request (qwenpaw.agentscope.io). Facts read 2026-12-22 from the agentscope-ai/QwenPaw README and the GitHub API (Apache-2.0,
// latest release v2.3.1 published 2026-12-15 with Linux .deb, macOS .zip and Windows setup assets, last push 2026-12-22): three-layer memory (ReMe), built-in "QwenPaw Local"
// llama.cpp runtime with QwenPaw-Flash models, Ollama (context >= 32k), LM Studio, 14+ cloud providers, channels (DingTalk, Lark, WeChat, Discord, Telegram, iMessage, QQ),
// MCP, skills, sandbox / tool guard / file guard, `pip install qwenpaw`, install scripts, Docker, desktop app (Beta, macOS build not notarized), anonymous usage data
// during `qwenpaw init` (accepted automatically with --defaults). The site has no privacy policy, imprint or terms page and names no company or address; GitHub org location
// "China" and SECURITY.md routing to Alibaba Security Response Center are not enough for a flag, so hqCountry is left unset (ask the owner). Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'qwenpaw',
  name: 'QwenPaw',
  categories: ['personal-assistants'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // QwenPaw Local plugin (since 2.3.1), Ollama and LM Studio keep data on the machine; 14+ cloud providers are optional
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // pip / install script / Docker; desktop app is Beta
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp'],
  engine: 'both', // ships its own llama.cpp runtime and also uses Ollama / LM Studio
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // QwenPaw-Flash sizes 2B to 35B-A3B; the README gives hardware-aware recommendations, no fixed requirement
  stars: 38666, // github.com/agentscope-ai/QwenPaw, GitHub API 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'qwenpaw.agentscope.io',
  storeLinks: {
    web: 'https://qwenpaw.agentscope.io',
    github: 'https://github.com/agentscope-ai/QwenPaw',
  },
  installEffort: 'one-command',
  installEvidence: 'README (read 2026-12-22): `pip install qwenpaw` (Python 3.11-3.13) or `curl -fsSL https://qwenpaw.agentscope.io/install.sh | bash` / install.bat / install.ps1, then `qwenpaw init` and `qwenpaw app`; the desktop installers (Windows setup, macOS zip, Linux .deb in release 2.3.1) are labelled Beta, so the one-command route is the tier',
  mcpSupport: true,
  tagline: {
    en: 'Open-source personal AI assistant with long-term memory, skills and chat-app channels that runs local models through the QwenPaw Local plugin, Ollama or LM Studio',
    de: 'Quelloffener persönlicher KI-Assistent mit Langzeitgedächtnis, Skills und Chat-Kanälen, der lokale Modelle über das Plugin QwenPaw Local, Ollama oder LM Studio ausführt',
    fr: 'Assistant d\'IA personnel open source avec mémoire à long terme, skills et canaux de chat, qui exécute des modèles locaux via le plugin QwenPaw Local, Ollama ou LM Studio',
    ja: '長期記憶、スキル、チャットアプリ連携を備えたオープンソースの個人向けAIアシスタント。QwenPaw Localプラグイン、Ollama、LM Studioでローカルモデルを実行できます',
    zh: '具备长期记忆、技能和聊天应用渠道的开源个人 AI 助手，可通过 QwenPaw Local 插件、Ollama 或 LM Studio 运行本地模型',
    es: 'Asistente de IA personal de código abierto con memoria a largo plazo, skills y canales de chat que ejecuta modelos locales con el plugin QwenPaw Local, Ollama o LM Studio',
    pt: 'Assistente de IA pessoal de código aberto com memória de longo prazo, skills e canais de chat que executa modelos locais com o plugin QwenPaw Local, o Ollama ou o LM Studio',
    ar: 'مساعد ذكاء اصطناعي شخصي مفتوح المصدر بذاكرة طويلة المدى ومهارات وقنوات دردشة، يشغّل نماذج محلية عبر إضافة QwenPaw Local أو Ollama أو LM Studio',
    ko: '장기 기억, 스킬, 채팅 앱 채널을 갖춘 오픈소스 개인 AI 어시스턴트로, QwenPaw Local 플러그인, Ollama, LM Studio로 로컬 모델을 실행합니다',
  },
  // Comparison attributes: each value read from the project README on 2026-12-22; a missing key = not stated there, never false.
  compare: { localLlm: true, memory: true, toolUse: true },
  reviewSlug: 'qwenpaw-review',
  pqReview: {
    date: '2026-12-22',
    version: '2.3.1.post1',
    versionSourceUrl: 'https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1.post1',
  },
  verdict: 'Best for people who want a self-hosted personal assistant with memory and chat-app channels and are comfortable with a terminal or a beta desktop app; the desktop app is labelled Beta, `qwenpaw init --defaults` accepts anonymous usage data automatically; the QwenPaw Local plugin is still in testing.',
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-30', // GitHub API read 2027-01-01: last push 2026-12-30, latest release v2.3.1.post1 on 2026-12-25; stale warning off
  lastUpstreamUpdateSource: 'https://github.com/agentscope-ai/QwenPaw',
}
