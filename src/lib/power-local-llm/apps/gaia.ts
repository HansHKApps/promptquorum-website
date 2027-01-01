// Local AI App Directory — GAIA by The Experience Company (layer: proactive personal assistant; NOT AMD GAIA, see amd-gaia)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from heygaia.io (pricing, privacy, terms), docs.heygaia.io, README, licence and posthog.py; GitHub API.
// api-v0.28.0 released 2026-12-08; substantive commits on master 2026-12-25 -> NOT stale.
// Re-read 2027-01-01: last commit on master 2026-12-31; api-v0.28.0 still the latest API release.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'gaia',
  name: 'GAIA',
  categories: ['personal-assistants', 'writing-email'],
  interfaces: ['web', 'desktop', 'cli', 'mobile'],
  locality: 'hybrid', // self-hosted server, but app connections use Composio and models may be hosted
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI', 'OpenRouter', 'Gemini'],
  engine: 'external',
  license: 'PolyForm Noncommercial 1.0.0',
  price: 'freemium', // self-hosting free for noncommercial use; hosted Pro $30/month
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // README: Linux server or Mac with about 8 GB RAM
  stars: 341,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'heygaia.io',
  storeLinks: {
    web: 'https://heygaia.io',
    github: 'https://github.com/theexperiencecompany/gaia',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README: "curl -fsSL https://heygaia.io/install.sh | sh" installs the CLI and sets up the Docker stack; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Proactive assistant for mail, calendar and workflows, hosted or self-hosted',
    de: 'Proaktiver Assistent für E-Mail, Kalender und Workflows, gehostet oder selbst betrieben',
    fr: 'Assistant proactif pour courrier, agenda et workflows, hébergé ou auto-hébergé',
    es: 'Asistente proactivo para correo, calendario y flujos, alojado o propio',
    pt: 'Assistente proativo para e-mail, agenda e fluxos, hospedado ou próprio',
    ja: 'メール・予定・ワークフローを先回りで処理するアシスタント',
    zh: '处理邮件、日历和工作流的主动式助理，可托管或自建',
    ar: 'مساعد استباقي للبريد والتقويم وسير العمل، مستضاف أو ذاتي',
    ko: '메일·일정·워크플로를 먼저 챙기는 비서, 호스팅 또는 자체 설치',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://heygaia.io/terms',
  reviewSlug: 'gaia-review',
  pqReview: {
    date: '2027-01-01',
    version: '0.28.0',
    versionSourceUrl: 'https://github.com/theexperiencecompany/gaia/releases/tag/api-v0.28.0',
  },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true },
  verdict: 'Best for people who want mail, calendar and chat apps handled by one assistant and accept a paid cloud or a server to maintain; limited by a noncommercial licence and app connections that run through Composio.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/theexperiencecompany/gaia/commits/master',
}
