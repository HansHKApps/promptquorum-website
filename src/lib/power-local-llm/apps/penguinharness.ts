// Local AI App Directory — PenguinHarness by Prism Shadow (open-source agent harness: desktop app, web app, CLI, SDK).
// Added 2027-01-01 (owner list). Not hands-on tested, no founder-review badge.
// Sources read 2027-01-01: penguin.ooo, github.com/Prism-Shadow/penguin-harness (README, releases, commits, docs content models/quickstart-desktop/settings, Ollama skill, vLLM changelog, update-check-service).
// - locality hybrid: cloud providers are the default path; Ollama, vLLM and other OpenAI-protocol endpoints can be added. No built-in model credentials.
// - HQ: not clear (no privacy policy or terms page; /privacy and /terms return 404; GitHub org has no location). No flag.
// - Cost and benchmark claims of the maker are deliberately not repeated.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'penguinharness',
  name: 'PenguinHarness',
  categories: ['agent-frameworks', 'autonomous-agents', 'computer-browser-agents'],
  interfaces: ['desktop', 'web', 'cli', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'OpenRouter', 'OpenAI', 'Anthropic', 'Gemini', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4240,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['agent', 'code', 'build'],
  url: 'penguin.ooo',
  storeLinks: { github: 'https://github.com/Prism-Shadow/penguin-harness', web: 'https://penguin.ooo' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: release v0.2.23 carries penguin-desktop-darwin-arm64/x64.dmg, penguin-desktop-win32-x64.exe, a .deb and an AppImage; README also gives a one-line installer, npm and Docker.',
  mcpSupport: true,
  tagline: {
    en: "Apache-2.0 desktop app, web app, CLI and SDK for building and running AI agents on cloud or self-served models",
    de: "Desktop-App, Web-App, CLI und SDK unter Apache 2.0, um KI-Agenten mit Cloud- oder selbst betriebenen Modellen zu bauen und auszuführen",
    fr: "Application de bureau, web, CLI et SDK sous Apache 2.0 pour créer et exécuter des agents d’IA avec des modèles cloud ou auto-hébergés",
    es: "App de escritorio, web, CLI y SDK con licencia Apache 2.0 para crear y ejecutar agentes de IA con modelos en la nube o propios",
    pt: "App de desktop, web, CLI e SDK sob Apache 2.0 para criar e executar agentes de IA com modelos em nuvem ou servidos por você",
    ja: "クラウドまたは自前で提供するモデルでAIエージェントを作って動かす、Apache 2.0のデスクトップアプリ・Webアプリ・CLI・SDK",
    zh: "采用 Apache 2.0 许可的桌面应用、网页应用、CLI 和 SDK，用云端或自建模型构建并运行 AI 智能体",
    ko: "클라우드 또는 직접 서빙하는 모델로 AI 에이전트를 만들고 실행하는 Apache 2.0 데스크톱 앱·웹 앱·CLI·SDK",
    ar: "تطبيق سطح مكتب وتطبيق ويب وأداة سطر أوامر وSDK برخصة Apache 2.0 لبناء وكلاء ذكاء اصطناعي وتشغيلهم بنماذج سحابية أو مستضافة ذاتيًا",
  },
  compare: { localLlm: true, ollama: true, multiAgent: true, memory: true, mcp: true, toolCalling: true, codeExecution: true, webBrowsing: true, sandbox: true },
  menuLanguages: { codes: ['en', 'zh-Hans'], sourceUrl: 'https://github.com/Prism-Shadow/penguin-harness/blob/main/packages/docs/content/settings.en.md', readDate: '2027-01-01' },
  smallestLlm: { basis: 'smallest-named', model: 'Qwen3.5 0.8B', paramSize: '0.8B', externalServers: ['Ollama', 'vLLM'], sourceUrl: 'https://github.com/Prism-Shadow/penguin-harness/blob/main/plugins/model-development/skills/ollama/SKILL.md', readDate: '2027-01-01' },
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/Prism-Shadow/penguin-harness/commits/main',
  reviewSlug: 'penguinharness-review',
  pqReview: { date: '2027-01-01', version: '0.2.23', versionSourceUrl: 'https://github.com/Prism-Shadow/penguin-harness/releases' },
  verdict: 'Best for developers who want an open-source agent desktop app with their own model keys or a local server; young project, no privacy policy found, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-01',
}
