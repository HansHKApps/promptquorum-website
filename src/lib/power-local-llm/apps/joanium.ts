// Local AI App Directory — Joanium (layer: Electron desktop AI assistant and agent with cloud providers via own keys or local Ollama / LM Studio; Windows, macOS, Linux)
// Added 2026-12-25. No maker outreach; no founder badge. No hands-on test.
// Facts read 2026-12-25: joanium.com (home, /download, /terms; robots.txt returned 404 = no restriction), github.com/Joanium/Joanium (README, LICENSE, CHANGELOG 2026.1225.0, Docs/Providers.md, Docs/ComputerUse.md, Docs/Security.md).
// Notes:
// - LICENSE is PolyForm Noncommercial 1.0.0 (source-available). The terms page says "not open source"; the README comparison table says "Open source" next to it. Review states source-available.
// - Provider counts disagree: website 28, README 10+, Docs/Providers.md 35 definitions. Review says so.
// - Terms page: no account system, no telemetry, prompts go from the device to the chosen provider. Update checks not mentioned.
// - HQ flag unset: the terms page and repository name the developer (Joel Jolly) but no company, address, governing law or country.
// Last upstream update: 2026-12-25 (CHANGELOG 2026.1225.0; substantive fix commit 2026-12-18) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'joanium',
  name: 'Joanium',
  categories: ['general-chat-clients', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // cloud providers with the user's own key, or local models through Ollama and LM Studio (README, Docs/Providers.md)
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'MCP'],
  engine: 'external',
  license: 'PolyForm Noncommercial 1.0.0 (source-available)',
  price: 'free', // download page: free to install; commercial use needs a separate paid licence from the developer (README); provider costs billed separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 166, // GitHub repository page, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent'],
  mcpSupport: true, // README: MCP support
  url: 'joanium.com',
  storeLinks: {
    web: 'https://www.joanium.com',
    github: 'https://github.com/Joanium/Joanium',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: joanium.com/download offers Joanium.exe (Windows 10+, 64-bit), Joanium.dmg (macOS 11+, universal) and Joanium.AppImage (Linux x86_64), about 150-170 MB; the page states no code signing or notarization.',
  compare: {
    builtInEngine: false, // chat needs a cloud provider or Ollama / LM Studio
    ollama: true, // Docs/Providers.md lists Ollama and LM Studio as local providers
    mcp: true,
  },
  tagline: {
    en: 'Desktop AI assistant and scheduled-agent app for Windows, macOS and Linux that uses cloud models with your own keys or local models through Ollama and LM Studio; source-available, free for noncommercial use only',
    de: 'Desktop-KI-Assistent mit geplanten Agenten für Windows, macOS und Linux, der Cloud-Modelle mit eigenen Schlüsseln oder lokale Modelle über Ollama und LM Studio nutzt; source-available, nur nichtkommerziell kostenlos',
    fr: 'Assistant IA de bureau avec agents planifiés pour Windows, macOS et Linux, qui utilise des modèles cloud avec vos propres clés ou des modèles locaux via Ollama et LM Studio ; code disponible, gratuit hors usage commercial uniquement',
    ja: 'Windows・macOS・Linux向けのデスクトップAIアシスタント兼スケジュール実行エージェントアプリ。自分のキーでクラウドモデル、またはOllamaとLM Studio経由でローカルモデルを利用。source-availableで、無料は非商用のみ',
    zh: '适用于 Windows、macOS 和 Linux 的桌面 AI 助手与定时智能体应用，可用自己的密钥使用云端模型，或通过 Ollama 和 LM Studio 使用本地模型；source-available，仅非商用免费',
    es: 'Asistente de IA de escritorio con agentes programados para Windows, macOS y Linux que usa modelos en la nube con tus propias claves o modelos locales con Ollama y LM Studio; código disponible, gratis solo para uso no comercial',
    pt: 'Assistente de IA de desktop com agentes agendados para Windows, macOS e Linux que usa modelos na nuvem com suas próprias chaves ou modelos locais via Ollama e LM Studio; código disponível, grátis só para uso não comercial',
    ar: 'مساعد ذكاء اصطناعي وتطبيق وكلاء مجدولين لسطح المكتب على Windows وmacOS وLinux، يستخدم نماذج سحابية بمفاتيحك أو نماذج محلية عبر Ollama وLM Studio؛ source-available ومجاني للاستخدام غير التجاري فقط',
    ko: 'Windows·macOS·Linux용 데스크톱 AI 어시스턴트 겸 예약 에이전트 앱. 자신의 키로 클라우드 모델을, 또는 Ollama와 LM Studio로 로컬 모델을 사용하며 source-available, 비상업적 용도에만 무료',
  },
  reviewSlug: 'joanium-review',
  pqReview: { date: '2026-12-25', version: '2026.1225.0', versionSourceUrl: 'https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md' },
  verdict: 'Best for individuals, students and hobbyists who accept a noncommercial licence and want one desktop app for chat, scheduled agents and MCP with their own cloud keys or Ollama / LM Studio models, as the maker describes; weigh the separate paid licence for business use, offline use that depends on Ollama or LM Studio, disagreeing provider counts and untested privacy and computer-use claims.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md',
}
