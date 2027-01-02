// Local AI App Directory — CV Generator by destbreso (destbreso/cv-generator), open-source AI CV builder.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, PRIVACY.md (updated 2026-10-10), LICENSE, package.json (1.1.0, no releases/tags), source code, hosted site bundle.
// Data flow: browser -> the app's own API route -> chosen provider. Ollama only on a self-run copy (PRIVACY.md section 4; hosted bundle defaults to OpenAI).
// PRIVACY.md says API keys are stored in localStorage; lib/cv-store.tsx keeps them in memory only. Both stated in the review.
// HQ: privacy policy names no country and there is no imprint; the maintainer's own GitHub profile states "Miami" -> US.
// Last upstream update: last commit 2026-11-03 (docs, video folder moved); last change to the app 2026-10-10 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'destbreso-cv-generator',
  name: 'CV Generator by destbreso',
  categories: ['writing-email'],
  interfaces: ['web'],
  locality: 'hybrid', // cloud providers on the hosted site; Ollama only on a self-run copy
  platforms: ['web', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic Claude', 'Google Gemini', 'Groq', 'Mistral', 'DeepSeek'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 4,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'cv-generator.dev-destbreso.workers.dev',
  storeLinks: {
    web: 'https://cv-generator.dev-destbreso.workers.dev',
    github: 'https://github.com/destbreso/cv-generator',
  },
  installEffort: 'hosted',
  installEvidence: 'Hosted site at cv-generator.dev-destbreso.workers.dev answered on 2027-01-02 (cloud providers only); self-run copy needs Node.js, pnpm install and pnpm dev (README); no releases or installers; checked 2027-01-02 (not run)',
  tagline: {
    en: 'Free open-source CV builder that tailors one career record to each job, with a cloud provider online or Ollama in your own copy',
    de: 'Kostenloser quelloffener Lebenslauf-Baukasten: ein Werdegang, angepasst je Stelle, online mit Cloud-Anbieter, mit Ollama in eigener Kopie',
    fr: 'Créateur de CV gratuit et open source : un seul parcours adapté à chaque poste, cloud en ligne ou Ollama dans votre propre copie',
    es: 'Creador de currículums gratuito y de código abierto: una trayectoria adaptada a cada puesto, nube en línea u Ollama en tu copia',
    pt: 'Criador de currículos grátis e de código aberto: um histórico adaptado a cada vaga, nuvem no site ou Ollama na sua cópia',
    ja: '一つの経歴を求人ごとに調整する無料のオープンソース履歴書作成ツール。公開サイトはクラウド、自分で動かせばOllamaも利用可能',
    zh: '免费开源简历工具：一份经历按职位定制；在线版用云端服务商，自行运行可用 Ollama',
    ar: 'منشئ سير ذاتية مجاني ومفتوح المصدر: سجل واحد يُكيَّف لكل وظيفة، بمزوّد سحابي عبر الموقع أو Ollama في نسختك',
    ko: '경력 기록 하나를 공고에 맞춰 주는 무료 오픈소스 이력서 도구, 온라인은 클라우드, 직접 실행하면 Ollama 지원',
  },
  reviewSlug: 'destbreso-cv-generator-review',
  pqReview: {
    date: '2027-01-02',
    version: '1.1.0',
    versionSourceUrl: 'https://github.com/destbreso/cv-generator/blob/main/package.json',
  },
  compare: { resumeBuilder: true, ollama: true, customEndpoint: true },
  verdict: 'Best for job seekers who want every tailored CV to come from one record; on the hosted site the data goes through the app\'s API route to the chosen cloud provider, and Ollama needs a self-run copy.',
  processingLanguages: [{ kind: 'translation', count: '13', codes: ['en', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'zh', 'ja', 'ko', 'ar', 'ru', 'hi'], sourceUrl: 'https://github.com/destbreso/cv-generator', readDate: '2027-01-02' }],
  smallestLlm: { basis: 'smallest-named', model: 'llama3.2', externalServers: ['Ollama', 'OpenAI-compatible servers'], sourceUrl: 'https://github.com/destbreso/cv-generator', readDate: '2027-01-02' },
  hqCountry: 'US',
  hqCountrySource: 'https://github.com/destbreso', // maintainer's own GitHub profile: Miami
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-11-03',
  lastUpstreamUpdateSource: 'https://github.com/destbreso/cv-generator/commits/main',
}
