// Local AI App Directory — Agent QA (vostride/agent-qa), plain-language QA testing agent with project memory.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: repository README, LICENSE.md, LICENSE, NOTICE.md, releases, vostride.com docs (models, safety, quickstart), privacy page.
// Licence: README, package.json and NOTICE.md say FSL-1.1-ALv2; a LICENSE file with Apache 2.0 text was added 2026-12-28.
// HQ: privacy page names no country; NOTICE.md says the tool is provided by Pranshu Chittora, whose GitHub profile says Bengaluru, IN.
// Last upstream update: release 0.3.16 and commits 2026-12-28 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agent-qa',
  name: 'Agent QA',
  categories: ['dev-tools-testing-docs'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'linux'],
  worksWith: ['LM Studio', 'Ollama', 'OpenAI-compatible APIs'],
  engine: 'external',
  license: 'FSL-1.1-ALv2 (source-available)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 851,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'vostride.com',
  storeLinks: {
    web: 'https://vostride.com/agent-qa',
    github: 'https://github.com/vostride/agent-qa',
  },
  installEffort: 'one-command',
  installEvidence: 'README: npm install -D agent-qa; npx agent-qa init (Node.js 24+); checked 2027-01-02 (not run)',
  exposesApi: false,
  mcpSupport: true,
  tagline: {
    en: 'Testing agent that runs plain-language user journeys on web, Android and iOS and keeps what it learns as files',
    de: 'Test-Agent, der Nutzerwege in Klartext auf Web, Android und iOS prüft und Gelerntes als Dateien behält',
    fr: 'Agent de test qui exécute des parcours en langage courant sur web, Android et iOS, avec mémoire en fichiers',
    es: 'Agente de pruebas que ejecuta recorridos en lenguaje sencillo en web, Android e iOS y guarda lo aprendido',
    pt: 'Agente de testes que executa percursos em linguagem simples na web, Android e iOS e guarda o que aprende',
    ja: '普通の言葉で書いた手順をWeb・Android・iOSで検証し、学びをファイルに残すテストエージェント',
    zh: '用日常语言在网页、Android 和 iOS 上执行测试，并把经验存为文件的测试智能体',
    ar: 'وكيل اختبار ينفّذ مسارات بلغة عادية على الويب وAndroid وiOS ويحفظ ما يتعلمه ملفاتٍ',
    ko: '일상 언어로 적은 흐름을 웹·Android·iOS에서 검사하고 배운 내용을 파일로 남기는 테스트 에이전트',
  },
  reviewSlug: 'agent-qa-review',
  pqReview: { date: '2027-01-02', version: '0.3.16', versionSourceUrl: 'https://github.com/vostride/agent-qa/releases' },
  compare: { mcp: true, ollama: true, cliTool: true, webUi: true, desktopApp: false },
  verdict: 'Best for teams that want plain-language end-to-end tests with inspectable memory; reporting is on by default and the licence files differ, so check both.',
  smallestLlm: { basis: 'not-stated', externalServers: ['LM Studio', 'Ollama'], sourceUrl: 'https://vostride.com/docs/agent-qa/configuration/models', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-28',
  lastUpstreamUpdateSource: 'https://github.com/vostride/agent-qa/releases',
  hqCountry: 'IN',
  hqCountrySource: 'https://github.com/pranshuchittora',
}
