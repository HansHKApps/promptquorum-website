// Local AI App Directory — CeDesk (layer: self-hosted open-source help desk; AI angle = optional Cevanos connection for an AI agent and AI buttons, plus AI Triage on your own OpenAI/Anthropic/Gemini/Bedrock key)
// Added 2026-12-29 at Hans's request (explicit exemption: a GitHub-only project, kept as a possible future contact). No maker outreach yet; no founder-review badge; not installed or hands-on tested. Review: cedesk-review.
// Facts read 2026-12-29 from the GitHub repo and API (Cevanos/CeDesk: release v0.1.0 published 2026-12-29, last push 2026-12-29, created 2026-11-23, MIT LICENSE), README, docs/SELF_HOSTING.md, docs/SETTINGS.md,
// docs/user-guide/en (what-cedesk-is, connect-cevanos, ai-triage-with-your-own-key, your-plan-and-usage), SECURITY.md, and cevanos.ai (privacy policy, terms of service, pricing, contact).
// Honest AI angle: a help desk first. No local model server is named anywhere in the repo or docs (searched for ollama, llama, local model, openai-compatible: no hits). AI features need a Cevanos connection (hosted
//   product by the same maker; CeDesk works without it) or, for AI Triage only, the operator's own key at OpenAI, Anthropic, Google Gemini or Amazon Bedrock. -> locality 'hybrid', engine 'external'.
// HQ: US. The privacy policy and the terms of service on cevanos.ai both print "Cevanos, 30 N Gould St, Ste R, Sheridan, WY 82801, United States". The terms say the governing law is that of the jurisdiction of registration.
// Last upstream update: 2026-12-30 (latest commit on main, read 2027-01-01; latest release v0.1.0 of 2026-12-29) -> NOT stale (3-month rule). First public release: version 0.1.0, repo created 2026-11-23.
// License: MIT, copyright 2026 Cevanos. README says a self-hosted CeDesk has every feature and no plan limits (SELF_HOSTING.md); limits apply only to cloud workspaces.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cedesk',
  name: 'CeDesk',
  categories: ['chat-app-bots'],
  interfaces: ['web'], // browser app for agents plus a customer portal and web form, served by your own server
  locality: 'hybrid', // tickets and customers stay in your own Postgres; AI features call Cevanos or the AI provider whose key you enter
  platforms: ['selfhosted', 'linux', 'web'], // one Linux server with Docker Compose (Postgres, API, worker, Caddy); a hosted cloud edition also exists
  worksWith: ['Docker', 'PostgreSQL', 'Cevanos', 'OpenAI API', 'Anthropic API', 'Google Gemini', 'Amazon Bedrock', 'Slack', 'Shopify', 'Stripe', 'Zendesk', 'Freshdesk'],
  engine: 'external', // no model bundled; AI comes from Cevanos or a provider key
  license: 'MIT', // LICENSE file, copyright 2026 Cevanos; GitHub API reports MIT
  price: 'freemium', // self-hosted is free with every feature; a cloud edition has plans (limits apply only to cloud workspaces)
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: false }, // SELF_HOSTING.md: "for example 2 CPUs and 4 GB of memory, plus 1.5 GB for the virus scan"; no GPU used
  stars: 110, // GitHub API stargazers_count, read 2026-12-29
  addedDate: '2026-12-29',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'github.com/Cevanos/CeDesk', // no separate CeDesk website found (repo homepage field empty; cevanos.ai is the maker's AI product site)
  storeLinks: { github: 'https://github.com/Cevanos/CeDesk' },
  installEffort: 'terminal-setup',
  installEvidence: 'docs/SELF_HOSTING.md: Linux server with Docker, a domain for HTTPS, an SMTP account; clone the repo, copy deploy/env.example to .env, fill four generated secrets and the domain, run `docker compose up -d --build`, then `docker compose exec api uv run --no-sync cedesk create-workspace ...`; no installer or hosted-only path for self-hosting; checked 2026-12-29',
  hqCountry: 'US',
  hqCountrySource: 'https://cevanos.ai/privacy',
  // Comparison attributes from the repo docs, read 2026-12-29 (a missing key = not stated, never false).
  compare: { dockerDeploy: true, sharedInbox: true },
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/Cevanos/CeDesk/commits/main',
  pqReview: { date: '2027-01-01', version: '0.1.0', versionSourceUrl: 'https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0' },
  tagline: {"en":"Open-source help desk you host yourself: tickets, email, SLAs and imports from Zendesk and others; AI needs a Cevanos link or your own key","de":"Selbst gehostetes Open-Source-Helpdesk mit Tickets, E-Mail, SLAs und Import aus Zendesk und anderen; KI braucht eine Cevanos-Verbindung oder Ihren eigenen Schlüssel","fr":"Help desk open source à héberger soi-même : tickets, e-mail, SLA et import depuis Zendesk et d’autres ; l’IA demande un lien Cevanos ou votre propre clé","ja":"自前で運用できるオープンソースのヘルプデスク。チケット、メール、SLA、Zendeskなどからの移行に対応。AIにはCevanosとの連携か自分のキーが必要です","zh":"可自托管的开源服务台：工单、邮件、SLA，并可从 Zendesk 等迁移；AI 功能需要连接 Cevanos 或使用你自己的密钥","es":"Help desk de código abierto que alojas tú: tickets, correo, SLA e importación desde Zendesk y otros; la IA requiere un enlace con Cevanos o tu propia clave","pt":"Help desk de código aberto que você hospeda: tickets, e-mail, SLAs e importação do Zendesk e de outros; a IA exige um vínculo com a Cevanos ou sua própria chave","ar":"مكتب مساعدة مفتوح المصدر تستضيفه بنفسك: تذاكر وبريد واتفاقيات مستوى خدمة واستيراد من Zendesk وغيره؛ تتطلب ميزات الذكاء الاصطناعي ربطًا مع Cevanos أو مفتاحك الخاص","ko":"직접 호스팅하는 오픈소스 헬프데스크: 티켓, 이메일, SLA, Zendesk 등에서 가져오기 지원. AI에는 Cevanos 연동이나 자체 키가 필요합니다"},
  reviewSlug: 'cedesk-review',
  lastVerifiedDate: '2027-01-01',
}
