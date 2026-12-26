// Local AI App Directory — Pagekin (formerly AI Novel Writer; layer: long-form novel writing app)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/EthanYoQ/Pagekin (README_en, docs/guide, release v1.5.6 of 2026-12-12, commits) and
// www.orz.md/ai-novel-writer/. No privacy policy or impressum on orz.md (404) -> no HQ country.
// Last upstream update: 2026-12-25 (commits on master) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pagekin',
  name: 'Pagekin',
  categories: ['writing-email'],
  interfaces: ['desktop'],
  locality: 'hybrid', // books are local; model steps go to whichever local or cloud service the user configures
  platforms: ['win', 'mac', 'linux'], // Ubuntu 24.04 .deb is labelled a preview
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external', // no model bundled
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 3545, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'www.orz.md/ai-novel-writer',
  storeLinks: {
    web: 'https://www.orz.md/ai-novel-writer/',
    github: 'https://github.com/EthanYoQ/Pagekin',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'GitHub release v1.5.6 assets: setup-1.5.6.exe, mac-arm64 and mac-x64 .dmg, linux-x64 .deb (preview); checked 2026-12-25 (files not downloaded)',
  tagline: {
    en: 'Free open-source app for long novels with your own model; writing in Chinese or English only',
    de: 'Kostenlose Open-Source-App für lange Romane mit eigenem Modell; Schreiben nur auf Chinesisch oder Englisch',
    fr: 'Appli open source gratuite pour longs romans avec votre modèle ; écriture en chinois ou anglais seulement',
    es: 'App libre y gratuita para novelas largas con tu propio modelo; solo se escribe en chino o inglés',
    pt: 'App gratuito de código aberto para romances longos com o seu modelo; escrita só em chinês ou inglês',
    ja: '自分のモデルで長編小説を書く無料のオープンソースアプリ。執筆言語は中国語か英語のみ',
    zh: '自带模型的免费开源长篇小说写作软件，写作语言仅支持中文和英文',
    ar: 'تطبيق مجاني مفتوح المصدر للروايات الطويلة بنموذجك؛ الكتابة بالصينية أو الإنجليزية فقط',
    ko: '내 모델로 장편 소설을 쓰는 무료 오픈소스 앱. 집필 언어는 중국어와 영어만 지원',
  },
  reviewSlug: 'pagekin-review',
  pqReview: { date: '2026-12-25', version: '1.5.6', versionSourceUrl: 'https://github.com/EthanYoQ/Pagekin/releases/tag/v1.5.6' },
  // Comparison attributes from the models guide on 2026-12-25; a missing key = not stated, never false.
  verdict: 'For novelists writing in Chinese or English who want a structured long-form workflow and their own model; no other writing languages.',
  compare: { ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest commit on master, GitHub API (latest release v1.5.6: 2026-12-12)
  lastUpstreamUpdateSource: 'https://github.com/EthanYoQ/Pagekin/commits/master',
}
