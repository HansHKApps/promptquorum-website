// Local AI App Directory — OpenHack by OpenHack, Inc. (layer: AI scanner for source code and authorised pentests of your own web apps)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against openhack.com (robots.txt allows crawling; home, /pricing, /about, /legal/privacy, /legal/terms) and
// openhackai/OpenHack (README, LICENSE, release v2.1.1, commits). Authorised use (README): only systems you are authorised to test.
// Local-model support: README "custom endpoint" works with vLLM, Ollama, LM Studio; scans need a tool-calling model; README says
// scanning is not offline inference (source excerpts go to the chosen provider). Windows downloads deferred.
// HQ: terms of service section 16.1 governing law Delaware, courts in Delaware -> US (privacy policy names no country).
// Last upstream update: release v2.1.1 2026-12-18; substantive commits to main 2026-12-23/24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openhack',
  name: 'OpenHack',
  categories: ['autonomous-agents'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid', // program, dashboard and history run on your machine; source excerpts go to the chosen AI provider unless a custom endpoint points to a local model server
  platforms: ['mac', 'linux'], // v2.1.1 archives: darwin arm64/x64, linux arm64/x64; Windows deferred
  worksWith: ['OpenAI', 'Anthropic', 'Ollama', 'LM Studio', 'vLLM', 'OpenRouter', 'Codex', 'Claude Code'],
  engine: 'external',
  license: 'AGPL-3.0', // AGPL-3.0-only from the license-change commit; v2.0.0 and earlier MIT (README)
  price: 'freemium', // CLI free; managed platform with Free and Enterprise plans on openhack.com/pricing; model use billed by your provider
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 5949, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'openhack.com',
  storeLinks: {
    web: 'https://openhack.com',
    github: 'https://github.com/openhackai/OpenHack',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'Checked 2026-12-25: README install is one command (curl -fsSL install script | sh, no sudo); release v2.1.1 (2026-12-18) ships darwin/linux arm64 and x64 tar.gz archives with SHA-256 and signatures; Windows deferred; pentests also need Docker',
  hqCountry: 'US', // terms of service s16.1: laws of the State of Delaware, courts in Delaware (OpenHack, Inc.)
  hqCountrySource: 'https://openhack.com/legal/terms',
  pqReview: { date: '2026-12-25', version: '2.1.1', versionSourceUrl: 'https://github.com/openhackai/OpenHack/releases/tag/v2.1.1' },
  // Comparison attributes: README 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, sandbox: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/openhackai/OpenHack/commits/main',
  tagline: {
    en: 'AGPL-3.0 AI security scanner for your own code and authorised pentests; the README says scanning sends source excerpts to your AI provider',
    de: 'KI-Sicherheitsscanner unter AGPL-3.0 für eigenen Code und autorisierte Pentests; laut README gehen Quellcode-Auszüge an Ihren KI-Anbieter',
    fr: 'Scanner de sécurité IA sous AGPL-3.0 pour votre code et des pentests autorisés ; selon le README, des extraits de code partent chez votre fournisseur d’IA',
    ja: '自分のコードと許可済みペンテスト向けのAIセキュリティスキャナー（AGPL-3.0）。READMEによるとソースの抜粋はAIプロバイダーに送られる',
    zh: '用于自有代码和授权渗透测试的 AI 安全扫描器（AGPL-3.0）；据 README，源码片段会发给你的 AI 提供商',
    es: 'Escáner de seguridad con IA (AGPL-3.0) para tu código y pentests autorizados; según el README, los extractos de código van a tu proveedor de IA',
    pt: 'Scanner de segurança com IA (AGPL-3.0) para seu código e pentests autorizados; segundo o README, trechos de código vão para seu provedor de IA',
    ar: 'ماسح أمني بالذكاء الاصطناعي (AGPL-3.0) لشيفرتك واختبارات اختراق مصرّح بها؛ بحسب README تذهب مقتطفات الشيفرة إلى مزوّد الذكاء الاصطناعي',
    ko: '자체 코드와 허가된 모의 침투 테스트용 AI 보안 스캐너(AGPL-3.0). README에 따르면 소스 발췌가 AI 제공업체로 전송됨',
  },
  reviewSlug: 'openhack-review',
  verdict: 'Best for developers who want AI-assisted review of their own code or of web apps they are authorised to test and accept that source excerpts go to an AI provider unless they use a custom local endpoint; limited by macOS and Linux only, Docker for pentests and tool-calling model needs.',
}
