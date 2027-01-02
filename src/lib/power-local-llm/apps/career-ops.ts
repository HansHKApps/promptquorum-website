// Local AI App Directory — Career-Ops.
// Added 2027-01-02 at the owner's request. No maker outreach; no founder badge.
// Facts read 2027-01-02: repository README, docs/RUNNING_ON_A_BUDGET.md, release career-ops-v2.0.0, web/ and dashboard/ i18n files.
// HQ ES: privacy notice names the controller as an individual based in Sevilla, Spain.
// Last upstream update: commit 2026-12-31 (release 2.0.0 2026-12-16) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'career-ops',
  name: 'Career-Ops',
  categories: ['writing-email'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid', // files local; AI through the coding tool's provider, or Ollama
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Qwen', 'Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 92348,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'career-ops.org',
  storeLinks: {
    web: 'https://career-ops.org/',
    github: 'https://github.com/career-ops-hq/career-ops',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README "Quick Start": npx @santifer/career-ops init (needs Node.js), then an AI coding CLI in the folder; checked 2027-01-02 (not run)',
  tagline: {
    en: 'Free job search agent that runs in your AI coding tool, scores job ads against your CV and drafts tailored PDFs',
    de: 'Kostenloser Jobsuche-Agent im KI-Coding-Tool, bewertet Anzeigen und entwirft angepasste Lebensläufe',
    fr: 'Agent d’emploi gratuit dans votre outil de code IA, qui note les offres et prépare des CV adaptés',
    es: 'Agente de empleo gratuito en tu herramienta de programación con IA, puntúa ofertas y adapta tu currículum',
    pt: 'Agente de emprego grátis na sua ferramenta de programação com IA, avalia vagas e adapta o currículo',
    ja: 'AIコーディングツール内で動き、求人を採点して経歴書を調整する無料の就活エージェント',
    zh: '在AI编程工具中运行的免费求职智能体，为招聘启事评分并定制简历',
    ar: 'وكيل توظيف مجاني داخل أداة البرمجة بالذكاء الاصطناعي، يقيّم الإعلانات ويكيّف سيرتك',
    ko: 'AI 코딩 도구에서 작동하며 공고를 평가하고 이력서를 맞춰 주는 무료 구직 에이전트',
  },
  reviewSlug: 'career-ops-review',
  pqReview: {
    date: '2027-01-02',
    version: '2.0.0',
    versionSourceUrl: 'https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0',
  },
  compare: { resumeBuilder: true, ollama: true, customEndpoint: true },
  verdict: 'Best for active job seekers who work in a terminal; what you ask it to read, CV included, goes to the AI provider you choose.',
  menuLanguages: { codes: ['en', 'nb'], sourceUrl: 'https://github.com/career-ops-hq/career-ops/blob/main/web/src/lib/i18n/core.mjs', readDate: '2027-01-02' },
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'OpenAI-compatible servers'], sourceUrl: 'https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md', readDate: '2027-01-02' },
  hqCountry: 'ES',
  hqCountrySource: 'https://career-ops.org/privacy',
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/career-ops-hq/career-ops/commits/main',
}
