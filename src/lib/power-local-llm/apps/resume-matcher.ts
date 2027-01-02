// Local AI App Directory — Resume Matcher (srbhr/Resume-Matcher), self-hosted resume tailoring.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: repository README, SETUP.md, release 1.4.0, frontend message files, resumematcher.fyi.
// No privacy policy or imprint page found (404 on /privacy, /terms, /imprint) -> HQ unset.
// Last upstream update: release 1.4.0 (2026-10-21), last code commit 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'resume-matcher',
  name: 'Resume Matcher',
  categories: ['writing-email'],
  interfaces: ['web'],
  locality: 'hybrid', // local with Ollama or another local server; cloud providers optional
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic Claude', 'Google Gemini', 'OpenRouter', 'MCP', 'Docker'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: null,
  stars: 29806,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'resumematcher.fyi',
  storeLinks: {
    web: 'https://resumematcher.fyi/',
    github: 'https://github.com/srbhr/Resume-Matcher',
  },
  installEffort: 'one-command',
  installEvidence: 'README "Docker Deployment": one docker run command with the published ghcr.io/srbhr/resume-matcher image (amd64/arm64); releases carry no installers; checked 2027-01-02 (not run)',
  mcpSupport: true,
  tagline: {
    en: 'Free self-hosted tool that tailors your resume to each job ad, with a local model through Ollama or a cloud provider',
    de: 'Kostenloses Werkzeug zum Selbsthosten, das den Lebenslauf an jede Anzeige anpasst, mit Ollama oder Cloud-Modell',
    fr: 'Outil gratuit auto-hébergé qui adapte votre CV à chaque offre, avec Ollama en local ou un modèle cloud',
    es: 'Herramienta gratuita autoalojada que adapta tu currículum a cada oferta, con Ollama o un modelo en la nube',
    pt: 'Ferramenta grátis auto-hospedada que adapta o currículo a cada vaga, com Ollama ou um modelo na nuvem',
    ja: '求人ごとに職務経歴書を調整する無料のセルフホストツール。Ollamaやクラウドのモデルに対応',
    zh: '按招聘启事定制简历的免费自托管工具，支持 Ollama 本地模型或云端模型',
    ar: 'أداة مجانية ذاتية الاستضافة تكيّف سيرتك مع كل إعلان وظيفة، عبر Ollama أو نموذج سحابي',
    ko: '채용 공고마다 이력서를 맞춰 주는 무료 자체 호스팅 도구, Ollama나 클라우드 모델 지원',
  },
  reviewSlug: 'resume-matcher-review',
  pqReview: {
    date: '2027-01-02',
    version: '1.4.0',
    versionSourceUrl: 'https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0',
  },
  compare: { resumeBuilder: true, ollama: true, customEndpoint: true, mcp: true, documentEditor: false },
  verdict: 'Best for job seekers who apply to several roles and can run Docker; with a cloud provider the full resume, contact details included, is sent to it.',
  menuLanguages: { codes: ['en', 'es', 'zh', 'ja', 'pt-BR', 'fr', 'ko', 'ar'], sourceUrl: 'https://github.com/srbhr/Resume-Matcher', readDate: '2027-01-02' },
  smallestLlm: { basis: 'smallest-named', model: 'llama3.2', externalServers: ['Ollama', 'OpenAI-compatible servers'], sourceUrl: 'https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/srbhr/Resume-Matcher/commits/main',
}
