// Local AI App Directory — Eigent (open-source agent workspace, Eigent UK Ltd, built on CAMEL-AI)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Verified 2026-12-25: GitHub repo eigent-ai/eigent (homepage eigent.ai; site links back), README, server/README_EN.md, eigent.ai docs/pricing/privacy/terms, release v1.0.12 (2026-12-22).
// HQ GB: terms name Eigent UK Ltd, laws of England and Wales. Last upstream update 2026-12-31 (release v1.0.15, read 2027-01-01) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'eigent',
  name: 'Eigent',
  categories: ['autonomous-agents', 'multi-agent-orchestration', 'computer-browser-agents'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'SGLang', 'LM Studio', 'llama.cpp', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 16098,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs', 'code'],
  url: 'eigent.ai',
  storeLinks: { web: 'https://www.eigent.ai', github: 'https://github.com/eigent-ai/eigent' },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.0.15 ships .dmg (arm64/x64), .exe and .AppImage installers; checked 2027-01-01',
  hqCountry: 'GB',
  hqCountrySource: 'https://www.eigent.ai/terms-of-use',
  tagline: {
    en: 'Open-source workspace where one agent or a team works on your files, browser and terminal; the desktop app asks you to sign in',
    de: 'Quelloffener Arbeitsplatz, in dem ein Agent oder ein Team mit Dateien, Browser und Terminal arbeitet; die Desktop-App verlangt eine Anmeldung',
    fr: 'Espace open source où un agent ou une équipe agit sur vos fichiers, navigateur et terminal ; l\'application de bureau demande une connexion',
    es: 'Espacio de código abierto donde un agente o un equipo trabaja con tus archivos, navegador y terminal; la app de escritorio pide iniciar sesión',
    pt: 'Espaço de código aberto em que um agente ou uma equipe trabalha em arquivos, navegador e terminal; o aplicativo de desktop pede login',
    ja: '単独またはチームのエージェントがファイル、ブラウザー、端末で作業するオープンソース環境。デスクトップ版はログインが必要',
    zh: '单个智能体或团队操作文件、浏览器和终端的开源工作区；桌面应用要求登录',
    ar: 'مساحة مفتوحة المصدر يعمل فيها وكيل أو فريق على ملفاتك ومتصفحك وطرفيتك؛ تطبيق سطح المكتب يطلب تسجيل الدخول',
    ko: '에이전트 하나 또는 팀이 파일, 브라우저, 터미널에서 일하는 오픈소스 작업 공간. 데스크톱 앱은 로그인 필요',
  },
  reviewSlug: 'eigent-review',
  pqReview: { date: '2027-01-01', version: '1.0.15', versionSourceUrl: 'https://github.com/eigent-ai/eigent/releases' },
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, desktopApp: true, cliTool: true },
  verdict: 'Best for people who want agents with a browser and terminal and a choice of local or own-key models; the downloaded desktop app asks for an account, and the setup without a cloud account is a source build with Docker. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/eigent-ai/eigent/releases',
}
