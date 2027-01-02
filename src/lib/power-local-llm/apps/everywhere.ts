// Local AI App Directory — Everywhere by Sylinko Inc. (layer: desktop AI agent that reads the active window on demand; Windows, macOS, Linux)
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: everywhere-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/Sylinko/Everywhere (README, LICENSE-COMMERCIAL.md, DATA_AND_PRIVACY.md, CHANGELOG, GitHub API, release v0.9.0),
// everywhere.sylinko.com (home, download, policies/privacy, policies/terms).
// Notes:
// - Screen reading: the project's data notes say screen content, UI trees, screenshots and selections are accessed only when the user triggers them
//   (shortcut, selection toolbar, tool approval) and are not passively recorded. It is a user-summoned assistant, not a background capture tool.
// - Licence: AGPL-3.0 for the host app and first-party mods (dual-licensed, commercial licence available); modding SDK libraries Apache-2.0.
// - locality 'hybrid': Everywhere Cloud gateway, BYOK cloud providers or local Ollama / OpenAI-compatible endpoints. price 'freemium': free Community plan, paid Everywhere Cloud plans (pricing page, read 2027-01-01).
// - HQ: privacy policy and terms name Sylinko Inc. and "the laws of the State of Delaware" -> US (governing law, owner rule 2026-11-15).
// Last upstream update: 2026-12-31 (last commit on the default branch; release v0.9.0 2026-11-25) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'everywhere',
  name: 'Everywhere',
  categories: ['hotkey-menubar-assistants', 'computer-browser-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI', 'Claude', 'Gemini', 'DeepSeek', 'OpenRouter'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'freemium', // Community plan free with all local features and BYOK; paid Everywhere Cloud plans on everywhere.sylinko.com/pricing (read 2027-01-01)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6413, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat', 'agent'],
  mcpSupport: true, // README: connects Stdio, HTTP and SSE MCP servers
  url: 'everywhere.sylinko.com',
  storeLinks: {
    web: 'https://everywhere.sylinko.com',
    github: 'https://github.com/Sylinko/Everywhere',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.9.0 (2026-11-25) has Everywhere-Windows-x64-Setup-v0.9.0.exe, a Windows zip, macOS arm64 and x64 .pkg files and Linux .deb, .rpm and .tar.zst; download page lists the same. Checked 2026-12-22.',
  hqCountry: 'US',
  hqCountrySource: 'https://everywhere.sylinko.com/policies/privacy',
  compare: { localLlm: true, ollama: true, codeExecution: true },
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/Sylinko/Everywhere/commits/main',
  pqReview: { date: '2027-01-01', version: '0.9.0', versionSourceUrl: 'https://github.com/Sylinko/Everywhere/releases/tag/v0.9.0' },
  tagline: {
    en: 'Open-source desktop AI agent that reads your active window when you summon it, with cloud providers or local Ollama models, tools, MCP servers and Office file creation',
    de: 'Quelloffener Desktop-KI-Agent, der auf Abruf Ihr aktives Fenster liest, mit Cloud-Anbietern oder lokalen Ollama-Modellen, Werkzeugen, MCP-Servern und Office-Dateierstellung',
    fr: 'Agent IA de bureau open source qui lit votre fenêtre active quand vous l’appelez, avec fournisseurs cloud ou modèles Ollama locaux, outils, serveurs MCP et création de fichiers Office',
    ja: '呼び出したときにアクティブなウィンドウを読むオープンソースのデスクトップAIエージェント。クラウドまたはローカルのOllamaモデル、ツール、MCPサーバー、Officeファイル作成に対応',
    zh: '开源桌面 AI 智能体，唤出时读取当前窗口，支持云端服务商或本地 Ollama 模型、工具、MCP 服务器及 Office 文件生成',
    es: 'Agente de IA de escritorio de código abierto que lee tu ventana activa cuando lo invocas, con proveedores en la nube o modelos locales de Ollama, herramientas, servidores MCP y creación de archivos de Office',
    pt: 'Agente de IA de desktop de código aberto que lê a janela ativa quando você o chama, com provedores na nuvem ou modelos locais do Ollama, ferramentas, servidores MCP e criação de arquivos do Office',
    ar: 'وكيل ذكاء اصطناعي مفتوح المصدر لسطح المكتب يقرأ نافذتك النشطة عند استدعائه، مع مزودين سحابيين أو نماذج Ollama محلية وأدوات وخوادم MCP وإنشاء ملفات Office',
    ko: '호출하면 활성 창을 읽는 오픈소스 데스크톱 AI 에이전트. 클라우드 제공업체 또는 로컬 Ollama 모델, 도구, MCP 서버, Office 파일 생성 지원',
  },
  reviewSlug: 'everywhere-review',
  lastVerifiedDate: '2027-01-01',
}
