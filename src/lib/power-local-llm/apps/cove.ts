// Local AI App Directory — Cove (layer: macOS chat app for local and provider models)
// Added 2026-12-25 (app intake batch 19). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: hicove.io, hicove.io/privacy, github.com/tokenfunplus/cove (README, docs, releases). Not installed or tested.
// Latest release v0.1.0-beta.29 (2026-12-24, pre-release) -> NOT stale (3-month rule).
// HQ: privacy page names no country and there is no terms or imprint page -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cove',
  name: 'Cove',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio', 'OpenRouter', 'OpenAI API', 'NearAI'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 271,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'image'],
  url: 'www.hicove.io',
  storeLinks: {
    web: 'https://www.hicove.io',
    github: 'https://github.com/tokenfunplus/cove',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.1.0-beta.29 ships a DMG (about 222 MB) that the release notes describe as signed with Developer ID and notarized; checked 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Free open-source Mac chat app for local and provider models, with side-by-side comparison and local history',
    de: 'Kostenlose Open-Source-Chat-App für den Mac mit lokalen und Anbieter-Modellen, Vergleich nebeneinander und lokalem Verlauf',
    fr: 'Application de chat Mac gratuite et open source pour modèles locaux et de fournisseurs, avec comparaison côte à côte et historique local',
    ja: 'ローカルとプロバイダーのモデルに対応し、並べて比較でき、履歴を端末に保存する無料オープンソースのMac向けチャットアプリ',
    zh: '免费开源的 Mac 聊天应用，支持本地与服务商模型、并排对比和本地记录',
    es: 'App de chat para Mac gratuita y abierta para modelos locales y de proveedores, con comparación en paralelo e historial local',
    pt: 'App de chat para Mac gratuito e de código aberto para modelos locais e de provedores, com comparação lado a lado e histórico local',
    ar: 'تطبيق دردشة مجاني مفتوح المصدر لأجهزة Mac للنماذج المحلية ونماذج المزوّدين، مع مقارنة جنباً إلى جنب وسجل محلي',
    ko: '로컬 모델과 제공업체 모델을 지원하고 나란히 비교하며 기록을 로컬에 저장하는 무료 오픈소스 Mac 채팅 앱',
  },
  reviewSlug: 'cove-review',
  pqReview: { date: '2026-12-25', version: '0.1.0-beta.29', versionSourceUrl: 'https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29' },
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, fileChat: true, voice: true },
  verdict: 'Best for Apple Silicon Mac owners who want local and provider models side by side in one open-source app; limited by beta status and by a chat history database that the maker says is not encrypted by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29',
}
