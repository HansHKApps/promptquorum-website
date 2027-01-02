// Local AI App Directory — JadeAI.
// Added 2027-01-02 at the owner's request. No maker outreach; no founder badge.
// Facts read 2027-01-02: repository README, release v0.8.2, src/i18n/config.ts, src/lib/ai/provider.ts.
// No privacy policy page or country found -> HQ unset.
// Last upstream update: commit 2026-12-28 (release v0.8.2 2026-11-30) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'jadeai',
  name: 'JadeAI',
  categories: ['writing-email'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // app and resumes local; AI through the configured provider
  platforms: ['mac', 'win', 'selfhosted'],
  worksWith: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Docker'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: null,
  stars: 2070,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'jadeai.cturing.cn',
  storeLinks: {
    web: 'https://jadeai.cturing.cn/',
    github: 'https://github.com/LingyiChen-AI/JadeAI',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.8.2 assets: JadeAI-0.8.2-mac-arm64.dmg, mac-x64.dmg, win-x64-setup.exe (unsigned, per README); Docker image twwch/jadeai; checked 2027-01-02 (not run)',
  tagline: {
    en: 'Free resume builder for Mac, Windows and Docker with a one-page PDF export, job-ad match and mock interviews',
    de: 'Kostenloser Lebenslauf-Builder für Mac, Windows und Docker mit Ein-Seiten-PDF, Stellenabgleich und Probeinterviews',
    fr: 'Créateur de CV gratuit pour Mac, Windows et Docker avec PDF d’une page, comparaison à l’offre et entretiens simulés',
    es: 'Creador de currículum gratuito para Mac, Windows y Docker con PDF de una página, análisis de ofertas y entrevistas',
    pt: 'Criador de currículo grátis para Mac, Windows e Docker com PDF de uma página, análise de vagas e entrevistas',
    ja: '1ページPDF出力、求人照合、模擬面接を備えたMac・Windows・Docker向けの無料履歴書ツール',
    zh: '支持 Mac、Windows 和 Docker 的免费简历工具，含一页 PDF、职位匹配与模拟面试',
    ar: 'أداة سيرة ذاتية مجانية لنظامي Mac وWindows وDocker مع PDF من صفحة واحدة ومقابلات تجريبية',
    ko: '한 페이지 PDF, 공고 비교, 모의 면접을 갖춘 Mac·Windows·Docker용 무료 이력서 도구',
  },
  reviewSlug: 'jadeai-review',
  pqReview: {
    date: '2027-01-02',
    version: '0.8.2',
    versionSourceUrl: 'https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2',
  },
  compare: { resumeBuilder: true, customEndpoint: true },
  verdict: 'Best for people who want a visual resume editor on Mac or Windows and choose their own AI provider; Ollama use is not documented.',
  menuLanguages: { codes: ['zh', 'en'], sourceUrl: 'https://github.com/LingyiChen-AI/JadeAI/blob/main/src/i18n/config.ts', readDate: '2027-01-02' },
  smallestLlm: { basis: 'not-stated', externalServers: ['OpenAI-compatible servers'], sourceUrl: 'https://github.com/LingyiChen-AI/JadeAI', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-28',
  lastUpstreamUpdateSource: 'https://github.com/LingyiChen-AI/JadeAI/commits/main',
}
