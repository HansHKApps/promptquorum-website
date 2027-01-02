// Local AI App Directory — Applire (Applire/Applire), CV and cover letter for a job ad.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: repository README, CHANGELOG, SECURITY.md, docs/MCP.md, release v0.50.6, applire.de, impressum.
// HQ: impressum (§ 5 DDG) names an address in Germany.
// Last upstream update: release v0.50.6 and commits on 2027-01-01 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'applire',
  name: 'Applire',
  categories: ['writing-email'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // local with Ollama; cloud providers optional
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenRouter', 'Anthropic Claude', 'OpenAI', 'Mistral', 'Requesty', 'MCP', 'Docker'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: null,
  stars: 8,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'applire.de',
  storeLinks: {
    web: 'https://applire.de/',
    github: 'https://github.com/Applire/Applire',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Release v0.50.6 assets Applire-Mac-Apple-Silicon.dmg and Applire-Windows.exe (unsigned; Linux uses Docker or a Python wheel); checked 2027-01-02 (not run)',
  mcpSupport: true,
  hqCountry: 'DE',
  hqCountrySource: 'https://applire.de/impressum.html',
  tagline: {
    en: 'Turns your old CVs and a job ad into a tailored CV and cover letter, with Ollama or a cloud model',
    de: 'Macht aus alten Lebensläufen und einer Anzeige Lebenslauf und Anschreiben, mit Ollama oder Cloud-Modell',
    fr: 'Transforme vos anciens CV et une offre en CV et lettre adaptés, avec Ollama ou un modèle cloud',
    es: 'Convierte tus currículums antiguos y una oferta en currículum y carta, con Ollama o la nube',
    pt: 'Transforma currículos antigos e uma vaga em currículo e carta, com Ollama ou modelo na nuvem',
    ja: '過去の履歴書と求人情報から履歴書と送付状を作成。Ollamaやクラウドのモデルに対応',
    zh: '用旧简历和招聘启事生成定制简历与求职信，支持 Ollama 或云端模型',
    ar: 'يحوّل سيرك القديمة وإعلان الوظيفة إلى سيرة ورسالة تقديم، عبر Ollama أو نموذج سحابي',
    ko: '예전 이력서와 채용 공고로 맞춤 이력서와 자기소개서 작성, Ollama나 클라우드 모델 지원',
  },
  reviewSlug: 'applire-review',
  pqReview: {
    date: '2027-01-02',
    version: '0.50.6',
    versionSourceUrl: 'https://github.com/Applire/Applire/releases/tag/v0.50.6',
  },
  compare: { resumeBuilder: true, ollama: true, customEndpoint: true, mcp: true, documentEditor: false },
  verdict: 'Best for job seekers who want to see what each CV entry rests on; beta, and the maker has not measured local models.',
  menuLanguages: { codes: ['de', 'en'], sourceUrl: 'https://github.com/Applire/Applire/tree/main/web/src/i18n', readDate: '2027-01-02' },
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'OpenAI-compatible servers'], sourceUrl: 'https://github.com/Applire/Applire#which-ai', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/Applire/Applire/releases/tag/v0.50.6',
}
