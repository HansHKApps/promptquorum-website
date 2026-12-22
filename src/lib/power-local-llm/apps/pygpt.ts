// Local AI App Directory — PyGPT (layer: free, open-source MIT desktop AI assistant for Windows, Linux and macOS; your own provider API keys or local Ollama; agents, MCP, skills, RAG, plugins, voice, vision)
// Added 2026-12-22 at the owner's request (ordered app list). No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-12-22: github.com/szczyglis-dev/py-gpt (GitHub API metadata, README, LICENSE, pyproject.toml, privacy-policy.md, latest release v2.9.1 with asset list, commits), pygpt.net (home page: download section, footer).
// Notes:
// - Licence: MIT (LICENSE file and pyproject.toml; GitHub API shows NOASSERTION because the LICENSE file has a header paragraph before the MIT text).
// - Version: 2.9.1 (README "build 2026-10-06"), GitHub release v2.9.1 published 2026-10-06T02:37Z (assets: Linux AppImage x86_64 and aarch64); the website offers a Windows MSI and a Linux archive; macOS via PyPI or source (README). Also Snap Store and Microsoft Store listings (README links).
// - Stars: GitHub API 2068 on 2026-12-22.
// - Price: free (website: "Free and open source"; README). Cloud providers bill separately through your own API keys; donation links only.
// - locality 'hybrid': the README lists cloud providers (OpenAI, Google Gemini, Anthropic Claude, xAI Grok, Perplexity, DeepSeek) and local Ollama installations; local Ollama models need no external key. The privacy policy says app data and configuration are stored locally,
//   the author does not receive conversation content, prompts, files or API keys merely because you use the app, and limited technical information may be sent for version checks, updates or explicitly enabled online features.
// - HQ country: NOT set. The privacy policy and terms name no company address, governing law or country (only the author's name and info@pygpt.net).
// - Categories: general-chat-clients, mcp-servers-skills (MCP connectors, Agent Skills, agents). No mobile client, so no platform roundup.
// - Compare (desktop-chat): ollama, customEndpoint (OpenAI-compatible APIs), mcp, fileChat (LlamaIndex RAG, attachments), voice (speech synthesis and recognition). builtInEngine not documented, left unset (never false).
// Last upstream update: 2026-10-06 (latest release v2.9.1 and last push, GitHub API 2026-12-22) -> 77 days, NOT stale (3-month rule: 90 days).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pygpt',
  name: 'PyGPT',
  categories: ['general-chat-clients', 'mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid', // own provider API keys or local Ollama; app data stored locally per the privacy policy
  platforms: ['win', 'linux', 'mac'], // README: Linux, Windows and macOS (macOS via PyPI or source)
  worksWith: ['Ollama', 'OpenAI', 'Gemini', 'Claude', 'DeepSeek', 'MCP servers', 'LlamaIndex'], // README
  engine: 'external', // client for providers and local Ollama; no own model runner documented
  license: 'MIT', // LICENSE file, pyproject.toml
  price: 'free', // website and README: free and open source; providers billed separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2068, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat', 'agent', 'docs'],
  mcpSupport: true, // README: Model Context Protocol support and MCP Connectors manager
  url: 'pygpt.net',
  storeLinks: {
    web: 'https://pygpt.net',
    github: 'https://github.com/szczyglis-dev/py-gpt',
  },
  installEffort: 'installer',
  installEvidence: 'On 2026-12-22 the README listed prebuilt 64-bit packages for Windows (MSI installer) and Linux (archive, GLIBC 2.35 or newer), a Snap Store and a Microsoft Store listing, and PyPI or source install for macOS. GitHub release v2.9.1 (2026-10-06) carried Linux AppImage files for x86_64 and aarch64. Provider API keys are needed for cloud models; local Ollama models need no external key.',
  lastUpstreamUpdate: '2026-10-06',
  lastUpstreamUpdateSource: 'https://github.com/szczyglis-dev/py-gpt (latest release v2.9.1 and last push, 2026-10-06)',
  pqReview: { date: '2026-12-22', version: '2.9.1', versionSourceUrl: 'https://github.com/szczyglis-dev/py-gpt/releases/tag/v2.9.1' },
  tagline: {
    en: 'Free, open-source (MIT) desktop AI assistant for Windows, Linux and macOS. Use your own provider API keys or local Ollama models, with agents, MCP connectors, skills, file search, voice and plugins',
    de: 'Kostenloser, quelloffener (MIT) Desktop-KI-Assistent für Windows, Linux und macOS. Mit eigenen API-Schlüsseln von Anbietern oder lokalen Ollama-Modellen, Agenten, MCP-Connectoren, Skills, Dateisuche, Sprache und Plugins',
    fr: 'Assistant IA de bureau gratuit et open source (MIT) pour Windows, Linux et macOS. Avec vos propres clés API de fournisseurs ou des modèles Ollama locaux, des agents, des connecteurs MCP, des skills, la recherche dans les fichiers, la voix et des plugins',
    ja: 'Windows、Linux、macOS向けの無料オープンソース（MIT）デスクトップAIアシスタント。自分のプロバイダーAPIキーまたはローカルのOllamaモデルを使い、エージェント、MCPコネクタ、スキル、ファイル検索、音声、プラグインに対応します',
    zh: '免费开源（MIT）的桌面 AI 助手，支持 Windows、Linux 和 macOS。使用自己的服务商 API 密钥或本地 Ollama 模型，带智能体、MCP 连接器、技能、文件检索、语音和插件',
    es: 'Asistente de IA de escritorio gratuito y de código abierto (MIT) para Windows, Linux y macOS. Con tus propias claves de API de proveedores o modelos locales de Ollama, agentes, conectores MCP, skills, búsqueda en archivos, voz y plugins',
    pt: 'Assistente de IA de desktop gratuito e de código aberto (MIT) para Windows, Linux e macOS. Com suas próprias chaves de API de provedores ou modelos locais do Ollama, agentes, conectores MCP, skills, busca em arquivos, voz e plugins',
    ar: 'مساعد ذكاء اصطناعي مجاني ومفتوح المصدر (MIT) لسطح المكتب على Windows وLinux وmacOS. يعمل بمفاتيح API الخاصة بك لدى المزودين أو بنماذج Ollama المحلية، مع وكلاء وموصّلات MCP ومهارات والبحث في الملفات والصوت والإضافات',
    ko: 'Windows, Linux, macOS용 무료 오픈소스(MIT) 데스크톱 AI 어시스턴트로, 본인의 제공업체 API 키나 로컬 Ollama 모델을 사용하며 에이전트, MCP 커넥터, 스킬, 파일 검색, 음성, 플러그인을 지원합니다',
  },
  // Comparison (desktop chat): ollama and customEndpoint (OpenAI-compatible APIs), mcp, fileChat (LlamaIndex RAG and attachments), voice (speech synthesis and recognition) read from the README feature list on 2026-12-22. Others not stated — left unset.
  compare: { ollama: true, customEndpoint: true, mcp: true, fileChat: true, voice: true },
  reviewSlug: 'pygpt-review',
  lastVerifiedDate: '2026-12-22',
}
