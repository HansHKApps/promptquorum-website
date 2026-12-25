// Local AI App Directory — Maxun (layer: open-source web scraping and data extraction platform, hosted or self-hosted)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against maxun.dev (home, pricing, privacy, terms), docs.maxun.dev and github.com/getmaxun/maxun
// (branch develop: ENVEXAMPLE, docker-compose.yml, analytics.ts, sdk.ts, self-hosting guide). Website ownership: repo homepage and org blog point to maxun.dev.
// Last upstream update: release v0.1.2 (2026-12-13) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'maxun',
  name: 'Maxun',
  categories: ['web-scraping-for-ai'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'hybrid', // self-hosted with Ollama possible; hosted cloud service also sold
  platforms: ['web', 'mac', 'win', 'linux', 'selfhosted'], // hosted web app; self-host via Docker Compose or manual setup
  worksWith: ['Ollama', 'OpenAI API', 'MCP', 'Docker'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'freemium', // open-source self-host; cloud Starter/Growth/Premium plans (maxun.dev/pricing, 2026-12-25)
  hardware: null,
  stars: 18682, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent', 'docs'],
  url: 'maxun.dev',
  storeLinks: {
    web: 'https://www.maxun.dev',
    github: 'https://github.com/getmaxun/maxun',
  },
  installEffort: 'hosted',
  installEvidence: 'app.maxun.dev hosted web app (7-day trial on maxun.dev/pricing); self-hosting is the multi-service Docker Compose path (docs.maxun.dev/self-host); checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'IN', // privacy policy: "Country" refers to Mumbai, India; terms governed by the laws of India
  hqCountrySource: 'https://www.maxun.dev/privacy',
  tagline: {
    en: 'Open-source web scraping and extraction, hosted or self-hosted with Ollama; the sample self-host setup leaves telemetry on',
    de: 'Quelloffenes Web-Scraping, gehostet oder selbst gehostet mit Ollama; die Beispielkonfiguration lässt Telemetrie aktiv',
    fr: 'Scraping web open source, hébergé ou auto-hébergé avec Ollama ; la configuration d’exemple laisse la télémétrie active',
    es: 'Scraping web de código abierto, alojado o autoalojado con Ollama; la configuración de ejemplo deja la telemetría activa',
    pt: 'Web scraping de código aberto, hospedado ou próprio com Ollama; a configuração de exemplo deixa a telemetria ativa',
    ja: 'Ollama対応のオープンソースWeb抽出基盤。クラウドまたはセルフホスト。サンプル設定はテレメトリが有効です',
    zh: '开源网页抓取与提取平台，可云端使用或配合 Ollama 自托管；示例配置默认开启遥测',
    ar: 'استخراج بيانات ويب مفتوح المصدر، سحابي أو ذاتي مع Ollama؛ إعداد المثال يُبقي القياس مفعّلًا',
    ko: 'Ollama를 지원하는 오픈소스 웹 추출 플랫폼. 클라우드 또는 자체 호스팅. 예시 설정은 통계 전송이 켜져 있습니다',
  },
  reviewSlug: 'maxun-review',
  pqReview: { date: '2026-12-25', version: '0.1.2', versionSourceUrl: 'https://github.com/getmaxun/maxun/releases/tag/v0.1.2' },
  // Comparison attributes from docs.maxun.dev on 2026-12-25; a missing key = not stated, never false.
  verdict: 'Best for users who want repeatable extraction robots with a visual recorder; on a self-hosted install switch telemetry off, replace the sample secrets and keep database ports private.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13', // release v0.1.2; later commits only sync sponsors
  lastUpstreamUpdateSource: 'https://github.com/getmaxun/maxun/releases/tag/v0.1.2',
}
