// Local AI App Directory — Hermes Router (layer: self-hosted AI gateway / router)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against hermesrouter.org (quickstart, install, FAQ, drivers, security, legal, migrate/sub2api),
// github.com/lioisme/hermes-router (README, AGPL-3.0-only, release v0.0.4 of 2026-12-24) and the driver manifests
// (all 22 key-only or anonymous; no upstream OAuth / subscription pooling). HQ country not stated anywhere: no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hermes-router',
  name: 'Hermes Router',
  categories: ['routers-gateways'],
  interfaces: ['web', 'cli'],
  exposesApi: true, // OpenAI Chat, Responses, Anthropic Messages and Gemini ingress — https://hermesrouter.org
  locality: 'hybrid', // routes to cloud providers or a local Ollama server; runs no models itself
  platforms: ['mac', 'win', 'linux', 'android', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'Gemini', 'DeepSeek', 'OpenRouter', 'Claude Code', 'Cursor', 'Cline'],
  engine: 'external',
  license: 'AGPL-3.0-only', // GitHub LICENSE
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 251, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'hermesrouter.org',
  storeLinks: {
    github: 'https://github.com/lioisme/hermes-router',
    web: 'https://hermesrouter.org',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: docs give Docker commands (volume create, a one-time migrate run, then run) and release v0.0.4 tar.gz archives for Linux, macOS, Windows and Android; no installer file; first registered account becomes admin',
  tagline: {
    en: 'Self-hosted gateway with one OpenAI-compatible endpoint, per-user keys and a wallet; routes to cloud providers or Ollama, pre-1.0',
    de: 'Selbst gehostetes Gateway mit einem OpenAI-kompatiblen Endpunkt, Schlüsseln pro Nutzer und Wallet; leitet an Cloud-Anbieter oder Ollama, vor 1.0',
    fr: 'Passerelle auto-hébergée avec un point d’accès compatible OpenAI, clés par utilisateur et portefeuille ; route vers le cloud ou Ollama, avant la 1.0',
    ja: 'OpenAI互換エンドポイント1つ、ユーザーごとのキー、ウォレットを備えた自己ホスト型ゲートウェイ。クラウドやOllamaへ振り分け、1.0前',
    zh: '自托管网关，提供一个 OpenAI 兼容入口、每用户密钥和钱包；可路由到云端提供商或 Ollama，1.0 之前',
    es: 'Pasarela autoalojada con un endpoint compatible con OpenAI, claves por usuario y monedero; enruta a la nube u Ollama, anterior a la 1.0',
    pt: 'Gateway auto-hospedado com um endpoint compatível com OpenAI, chaves por usuário e carteira; roteia para nuvem ou Ollama, pré-1.0',
    ar: 'بوابة ذاتية الاستضافة بنقطة وصول واحدة متوافقة مع OpenAI ومفاتيح لكل مستخدم ومحفظة؛ توجّه إلى السحابة أو Ollama، قبل 1.0',
    ko: 'OpenAI 호환 엔드포인트 하나, 사용자별 키, 지갑을 갖춘 자체 호스팅 게이트웨이. 클라우드나 Ollama로 라우팅하며 1.0 이전',
  },
  mcpSupport: false,
  reviewSlug: 'hermes-router-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.0.4',
    versionSourceUrl: 'https://github.com/lioisme/hermes-router/releases/tag/v0.0.4',
  },
  compare: { openaiApi: true, localModels: true, fallback: true },
  verdict: 'Best for operators who want one OpenAI-compatible address with per-user keys and a wallet in a single binary and accept a pre-1.0 project; limited by one supported instance, first-account admin sign-up, no per-key limits and no import of existing keys.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // GitHub release v0.0.4, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/lioisme/hermes-router/releases/tag/v0.0.4',
}
