// Local AI App Directory — BAML (BoundaryML). Added 2027-01-02. No maker outreach; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, TELEMETRY.md, releases, boundaryml.com and privacy policy.
// HQ: README "HQ in Seattle, WA".
// Last upstream update: 2027-01-01 (commit) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'baml',
  name: 'BAML',
  categories: ['sdks-libraries', 'prompt-tooling-evals'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 9743,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['build'],
  url: 'boundaryml.com',
  storeLinks: { web: 'https://boundaryml.com', github: 'https://github.com/BoundaryML/baml' },
  installEffort: 'one-command',
  installEvidence: 'brew install baml or the documented PowerShell script (README); checked 2027-01-02 (not run)',
  tagline: {
    en: 'Open-source language for writing typed AI functions that call cloud or local models',
    de: 'Open-Source-Sprache für typisierte KI-Funktionen mit Cloud- oder lokalen Modellen',
    fr: 'Langage open source pour écrire des fonctions IA typées appelant des modèles cloud ou locaux',
    es: 'Lenguaje de código abierto para funciones de IA tipadas con modelos en la nube o locales',
    pt: 'Linguagem de código aberto para funções de IA tipadas com modelos na nuvem ou locais',
    ja: 'クラウドやローカルのモデルを呼ぶ型付きAI関数を書くオープンソース言語',
    zh: '用于编写类型化 AI 函数的开源语言，可调用云端或本地模型',
    ar: 'لغة مفتوحة المصدر لكتابة دوال ذكاء اصطناعي محددة الأنواع تستدعي نماذج سحابية أو محلية',
    ko: '클라우드 또는 로컬 모델을 호출하는 타입 AI 함수를 작성하는 오픈소스 언어',
  },
  reviewSlug: 'baml-review',
  pqReview: { date: '2027-01-02', version: '0.28.0', versionSourceUrl: 'https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0' },
  compare: { localLlm: true, ollama: true },
  verdict: 'Best for developers who want typed, testable LLM calls; CLI usage analytics are on by default (can be switched off), and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama'], sourceUrl: 'https://github.com/BoundaryML/baml', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/BoundaryML/baml/commits/main',
  hqCountry: 'US',
  hqCountrySource: 'https://github.com/BoundaryML/baml',
}
