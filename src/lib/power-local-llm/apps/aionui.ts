// Local AI App Directory — AionUi (layer: desktop agent workspace, company AionUi Inc.; repo iOfficeAI/AionUi)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: aionui.com (JavaScript site; download, privacy, terms and FAQ text read from its script
// bundle), README, releases, commits, packages/desktop/src/sentry.ts and index.ts, en-US update.json. Not installed or tested.
// Last upstream update: commit on main 2026-11-05 (fix(security) and others); latest release v2.2.2 on 2026-09-09 -> NOT stale.
// HQ: terms and privacy policy name AionUi Inc., a Delaware corporation -> US.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aionui',
  name: 'AionUi',
  categories: ['personal-assistants', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // files and conversations on the user's machine; models local or cloud; sign-in and error reporting go to remote services
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // app free; prepaid mode for model usage described in terms where available
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null, variesByModel: true }, // download page: 4 GB RAM minimum for the app
  stars: 35027, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs', 'code'],
  url: 'aionui.com',
  storeLinks: { web: 'https://www.aionui.com', github: 'https://github.com/iOfficeAI/AionUi' },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'aionui.com/download, checked 2026-12-25: installers for macOS, Windows and Linux (static.aionui.com/releases, latest.yml version 2.2.2).',
  lastUpstreamUpdate: '2026-11-05',
  lastUpstreamUpdateSource: 'https://github.com/iOfficeAI/AionUi/commits/main',
  mcpSupport: true, // README: MCP tools; not tested
  pqReview: { date: '2026-12-25', version: '2.2.2', versionSourceUrl: 'https://github.com/iOfficeAI/AionUi/releases/tag/v2.2.2' },
  tagline: {
    en: 'Open-source (Apache-2.0) desktop agent app for local or cloud models; the team says the new website version requires sign-in',
    de: 'Open-Source-Agenten-App (Apache-2.0) für lokale oder Cloud-Modelle; laut Team verlangt die neue Website-Version eine Anmeldung',
    fr: 'Application d’agents open source (Apache-2.0) pour modèles locaux ou cloud ; la nouvelle version du site exige une connexion',
    ja: 'ローカルやクラウドのモデルで使うオープンソース（Apache-2.0）のエージェントアプリ。開発元は新版にログインが必要と説明',
    zh: '支持本地或云端模型的开源（Apache-2.0）智能体桌面应用；开发团队称官网新版本需要登录',
    es: 'App de agentes de código abierto (Apache-2.0) para modelos locales o en la nube; el equipo dice que la versión nueva exige cuenta',
    pt: 'App de agentes de código aberto (Apache-2.0) para modelos locais ou na nuvem; a equipe diz que a nova versão exige login',
    ar: 'تطبيق وكلاء مفتوح المصدر (Apache-2.0) لنماذج محلية أو سحابية؛ يقول الفريق إن النسخة الجديدة تتطلب تسجيل الدخول',
    ko: '로컬 또는 클라우드 모델용 오픈 소스(Apache-2.0) 에이전트 앱. 개발팀은 새 버전에 로그인이 필요하다고 설명',
  },
  compare: { localLlm: true, toolUse: true, mcp: true, ollama: true, desktopApp: true, webUi: true },
  reviewSlug: 'aionui-review',
  verdict: 'Best for people who want a graphical agent app over local or cloud models and accept an account; check the error-reporting code, which can upload app logs, first. PromptQuorum has not tested it.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.aionui.com/terms',
  lastVerifiedDate: '2026-12-25',
}
