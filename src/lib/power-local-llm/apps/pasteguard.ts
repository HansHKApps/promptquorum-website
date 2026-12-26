// Local AI App Directory — PasteGuard by Stefan Gasser (layer: self-hosted PII/secrets masking proxy)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: pasteguard.com (home, browser-extension, legal, extension privacy policy), the repository
// docs and releases at github.com/sgasser/pasteguard (Apache-2.0, v0.12.0 dated 2026-12-17). HQ: legal notice and extension
// privacy policy give an address in Terlan, Italy. Free; no paid plan listed. Last upstream update 2026-12-21 (base image CVE
// fix on main), latest release 2026-12-17 -> NOT stale. No compare segment exists for privacy-pii.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pasteguard',
  name: 'PasteGuard',
  categories: ['privacy-pii', 'guardrails'],
  interfaces: ['cli', 'web', 'plugin'],
  locality: 'local', // the proxy and detector run on your machine or server; masked requests still go to the configured provider
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Docker image (Linux amd64/arm64) and Chrome/Firefox extension
  worksWith: ['Ollama', 'vLLM', 'llama.cpp', 'LocalAI', 'OpenAI', 'Anthropic'],
  engine: 'both', // bundled GLiNER detector; optional external local LLM in route mode
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 869,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'code', 'chat'],
  url: 'pasteguard.com',
  storeLinks: {
    web: 'https://pasteguard.com/',
    github: 'https://github.com/sgasser/pasteguard',
  },
  installEffort: 'one-command',
  installEvidence: 'README and docs: `docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`; browser extension installs separately; checked 2026-12-25',
  hqCountry: 'IT',
  hqCountrySource: 'https://pasteguard.com/legal/',
  tagline: {
    en: 'Self-hosted proxy that masks personal data and secrets before requests reach an AI provider',
    de: 'Selbst betriebener Proxy, der personenbezogene Daten und Geheimnisse maskiert, bevor Anfragen einen KI-Anbieter erreichen',
    fr: 'Proxy auto-hébergé qui masque données personnelles et secrets avant l’envoi des requêtes à un fournisseur d’IA',
    es: 'Proxy autoalojado que enmascara datos personales y secretos antes de que las peticiones lleguen a un proveedor de IA',
    pt: 'Proxy auto-hospedado que mascara dados pessoais e segredos antes que as solicitações cheguem a um provedor de IA',
    ja: 'AI事業者にリクエストが届く前に個人情報と秘密情報を伏せるセルフホスト型プロキシ',
    zh: '在请求到达 AI 服务商之前屏蔽个人信息和密钥的自托管代理',
    ar: 'وسيط تستضيفه بنفسك يحجب البيانات الشخصية والأسرار قبل وصول الطلبات إلى مزوّد الذكاء الاصطناعي',
    ko: 'AI 업체에 요청이 닿기 전에 개인정보와 비밀 값을 가리는 자체 호스팅 프록시',
  },
  reviewSlug: 'pasteguard-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.12.0',
    versionSourceUrl: 'https://github.com/sgasser/pasteguard/releases',
  },
  verdict: 'Best for developers who can run a container and want one place to mask data before cloud AI calls; limited by a default scan that skips system and assistant text, pass-through endpoints, an experimental browser extension and no published accuracy figure; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, piiRedaction: true, secretDetection: true, proxyMode: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/sgasser/pasteguard/commits/main',
}
