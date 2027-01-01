// Local AI App Directory — Chatwoot (layer: self-hostable customer support desk; AI angle = Captain AI agent, an Enterprise-directory feature that uses your own OpenAI key and an optional OpenAI-compatible endpoint)
// Added 2026-12-23 from the owner's request (wave 5, chatbots group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: chatwoot-review.
// Facts read 2026-12-23 from chatwoot.com (privacy policy, terms of service), developers.chatwoot.com (self-hosted overview, Docker guide, requirements, telemetry, Enterprise Edition),
// the help-center guide "Enable Captain on self-hosted" (last updated 2026-10-20), config/installation_config.yml (Captain settings), LICENSE and enterprise/LICENSE, and the GitHub repo and API
// (chatwoot/chatwoot: release v4.21.0 published 2026-12-17, last push 2026-12-23; the captain models live under enterprise/app/models).
// Honest AI angle: a support desk first. The Community Edition has no Captain; Captain is in the Premium/Enterprise self-hosted plans, calls OpenAI with the operator's key, and has an optional
//   endpoint field "for a compatible self-hosted model" (help center). No local model server is named. -> locality 'hybrid', engine 'external'; compare block omitted (no chat-app-bots segment).
// HQ: US. The terms of service say the agreement is governed by the laws of the State of California, courts in San Francisco County.
// Last upstream update: 2026-12-30 (latest commit on develop, read 2027-01-01; latest release v4.21.0 on 2026-12-17) -> NOT stale (3-month rule).
// License: MIT Expat for everything outside enterprise/ (LICENSE); enterprise/ is under a separate Enterprise License that requires the Chatwoot terms or a subscription for production use.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chatwoot',
  name: 'Chatwoot',
  categories: ['chat-app-bots'],
  interfaces: ['web'], // browser dashboard and website chat widget served by your own server
  locality: 'hybrid', // self-hosted conversations and contacts; Captain AI calls the OpenAI endpoint you configure
  platforms: ['selfhosted', 'linux', 'web'], // Docker Compose or Linux VM install (Ubuntu officially supported); hosted cloud also exists
  worksWith: ['Docker', 'PostgreSQL', 'Redis', 'OpenAI API', 'Dialogflow', 'Slack', 'WhatsApp'],
  engine: 'external', // no model bundled; Captain uses an OpenAI API key and optional endpoint
  license: 'MIT (core) + proprietary enterprise/ directory', // LICENSE and enterprise/LICENSE; GitHub API reports NOASSERTION
  price: 'freemium', // Community edition free to self-host; paid self-hosted plans (Enterprise Edition) and cloud plans
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // requirements page: 4 GB RAM minimum up to 10,000 conversations a day, read 2027-01-01
  stars: 41838, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'chatwoot.com',
  storeLinks: { web: 'https://www.chatwoot.com', github: 'https://github.com/chatwoot/chatwoot' },
  installEffort: 'terminal-setup',
  installEvidence: 'developers.chatwoot.com Docker guide: install Docker, download .env and docker-compose.production.yaml, set passwords, run `docker compose run --rm rails bundle exec rails db:chatwoot_prepare`, then `docker compose up -d` behind a reverse proxy; Ubuntu Linux VM script and cloud one-click options also documented; checked 2026-12-23',
  hqCountry: 'US',
  hqCountrySource: 'https://www.chatwoot.com/terms-of-service/',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dockerDeploy: true, chatWidget: true, sharedInbox: true },
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/chatwoot/chatwoot',
  pqReview: { date: '2027-01-01', version: '4.21.0', versionSourceUrl: 'https://github.com/chatwoot/chatwoot/releases/tag/v4.21.0' },
  tagline: {"en":"Open-source customer support desk with live chat and shared inbox; its Captain AI agent is a paid self-hosted feature that calls your own OpenAI key","de":"Open-Source-Kundensupport mit Live-Chat und gemeinsamem Postfach; der KI-Agent Captain ist eine kostenpflichtige Selbsthosting-Funktion mit eigenem OpenAI-Schlüssel","fr":"Plateforme de support client open source avec chat en direct et boîte partagée ; l’agent IA Captain est une option payante en auto-hébergement avec votre clé OpenAI","ja":"ライブチャットと共有受信箱を備えたオープンソースのカスタマーサポート基盤。AIエージェントCaptainは自前のOpenAIキーを使う、セルフホスト向け有料機能です","zh":"开源客服平台，提供在线聊天和共享收件箱；AI 智能体 Captain 是自托管的付费功能，使用你自己的 OpenAI 密钥","es":"Plataforma de atención al cliente de código abierto con chat en vivo y bandeja compartida; el agente de IA Captain es una función de pago autoalojada con tu clave de OpenAI","pt":"Plataforma de suporte ao cliente de código aberto com chat ao vivo e caixa compartilhada; o agente de IA Captain é um recurso pago auto-hospedado com sua chave da OpenAI","ar":"منصة دعم عملاء مفتوحة المصدر مع دردشة مباشرة وصندوق وارد مشترك؛ وكيل الذكاء الاصطناعي Captain ميزة مدفوعة للاستضافة الذاتية بمفتاح OpenAI الخاص بك","ko":"라이브 채팅과 공유 받은편지함을 갖춘 오픈소스 고객 지원 플랫폼. AI 에이전트 Captain은 자체 OpenAI 키를 쓰는 자체 호스팅 유료 기능입니다"},
  reviewSlug: 'chatwoot-review',
  lastVerifiedDate: '2026-12-23',
}
