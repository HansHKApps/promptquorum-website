// Local AI App Directory — Cua (layer: computer-use driver and sandboxes for AI agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from cua.ai (home, pricing, privacy-policy, docs) and the GitHub repository trycua/cua (README, releases,
// security advisories). trycua.com 301-redirects to cua.ai (same project). No hands-on test.
// HQ: the privacy policy gives Cua AI, Inc., 1111B S Governors Ave STE 28625, Dover, DE 19904, United States. No impressum page found.
// Last upstream update: 2026-12-25 (release cua-spaces-v0.45.8 and commits) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cua',
  name: 'Cua',
  categories: ['computer-browser-agents', 'mcp-servers-skills'],
  interfaces: ['desktop', 'cli', 'library'],
  locality: 'hybrid', // driver and sandboxes run locally; the model is user-chosen (local or cloud); hosted relay and Cua Cloud are optional
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Ollama', 'llama.cpp'],
  engine: 'external',
  license: 'MIT (parts FSL-1.1-MIT)',
  price: 'freemium', // driver/SDK free; relay Pro/Teams plans and Cua Cloud paid
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM/VRAM minimum published
  stars: 37079,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  mcpSupport: true,
  url: 'cua.ai',
  storeLinks: {
    web: 'https://cua.ai',
    github: 'https://github.com/trycua/cua',
  },
  installEffort: 'installer',
  installEvidence: 'Release cua-spaces-v0.45.8 assets: cua-spaces-0.45.8-darwin-universal.dmg/.pkg, windows-x64-setup.exe, linux .deb/.AppImage (Cua Spaces, maintenance mode); Cua Driver installs by a one-line script (README); checked 2026-12-25',
  tagline: {
    en: 'Open-source tools that let AI agents operate desktop apps; the default mode does not ask before acting',
    de: 'Quelloffene Werkzeuge, mit denen KI-Agenten Desktop-Apps bedienen; der Standardmodus fragt nicht nach',
    fr: 'Outils open source pour que des agents IA pilotent vos applications ; le mode par défaut agit sans demander',
    ja: 'AIエージェントがデスクトップアプリを操作するオープンソースツール。初期モードは確認なし',
    zh: '让 AI 智能体操作桌面应用的开源工具；默认模式执行前不询问',
    es: 'Herramientas de código abierto para que agentes de IA manejen apps; el modo por defecto no pregunta',
    pt: 'Ferramentas de código aberto para agentes de IA operarem apps; o modo padrão não pergunta antes de agir',
    ar: 'أدوات مفتوحة المصدر تتيح للوكلاء تشغيل تطبيقات سطح المكتب؛ والوضع الافتراضي لا يسأل قبل التنفيذ',
    ko: 'AI 에이전트가 데스크톱 앱을 조작하는 오픈소스 도구. 기본 모드는 묻지 않고 실행',
  },
  reviewSlug: 'cua-review',
  hqCountry: 'US',
  hqCountrySource: 'https://cua.ai/privacy-policy',
  pqReview: { date: '2027-01-01', version: '0.46.70', versionSourceUrl: 'https://github.com/trycua/cua/releases/tag/cua-spaces-v0.46.70' },
  // Comparison attributes from the official README and docs, 2026-12-25; memory is not stated, so it is left out.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, sandbox: true, cliTool: true },
  verdict: 'For developers who want agents to work in real desktop apps and will set boundaries; the default permission mode acts without prompts, telemetry is on by default and Cua Spaces is in maintenance mode.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/trycua/cua/releases',
}
