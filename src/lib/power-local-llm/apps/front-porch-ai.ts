// Local AI App Directory — Front Porch AI (layer: local character chat / roleplay desktop app)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from frontporchai.app (home, privacy.html, docs/install, docs/getting-started, docs/faq) and the GitHub
// repository linux4life1/front-porch-AI (README, latest release v1.7.2 of 2026-12-07, Rawhide commits to 2026-12-23). No hands-on test.
// The community hub "The Stoop" is 18+ with adult cards hidden by default; the entry stays factual and non-explicit.
// 2027-01-01 review refresh: latest release v1.8.0 (2026-12-28); docs now give macOS 13.3 Ventura as the minimum.
// HQ: privacy policy names no country and there is no imprint; the maintainer's own GitHub profile gives San Clemente, California.
// Last upstream update: 2026-12-23 (substantive Rawhide commits and nightly pre-release) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'front-porch-ai',
  name: 'Front Porch AI',
  categories: ['roleplay-companions'],
  interfaces: ['desktop', 'web'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['KoboldCpp', 'LM Studio', 'oMLX', 'OpenRouter'],
  engine: 'both',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // docs: 8 GB RAM minimum, GPU optional; Intel Macs cannot run local models
  stars: 104,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'audio', 'image'],
  url: 'frontporchai.app',
  storeLinks: {
    web: 'https://frontporchai.app',
    github: 'https://github.com/linux4life1/front-porch-AI',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.7.2 assets Front_Porch_AI_Setup.exe, Front_Porch_AI.pkg, Front_Porch_AI-Linux.AppImage/.deb/.rpm (2026-12-07), checked 2026-12-25',
  tagline: {
    en: 'Free open-source desktop app for character chat and roleplay with local models; Intel Macs need a remote API',
    de: 'Kostenlose Open-Source-Desktop-App für Charakter-Chats mit lokalen Modellen; Intel-Macs brauchen eine Remote-API',
    fr: 'Application de bureau libre et gratuite pour discuter avec des personnages avec des modèles locaux ; Mac Intel : API distante',
    ja: 'ローカルモデルでキャラクターチャットができる無料オープンソースのデスクトップアプリ。Intel MacはリモートAPIが必要',
    zh: '使用本地模型进行角色聊天的免费开源桌面应用；Intel Mac 需要远程 API',
    es: 'App de escritorio gratuita y abierta para chat con personajes con modelos locales; los Mac Intel necesitan una API remota',
    pt: 'App de desktop gratuito e aberto para chat com personagens com modelos locais; Macs Intel precisam de API remota',
    ar: 'تطبيق مجاني مفتوح المصدر لمحادثة الشخصيات بنماذج محلية؛ وأجهزة Intel Mac تحتاج إلى API بعيدة',
    ko: '로컬 모델로 캐릭터 채팅을 하는 무료 오픈소스 데스크톱 앱. Intel Mac은 원격 API 필요',
  },
  reviewSlug: 'front-porch-ai-review',
  pqReview: { date: '2027-01-01', version: '1.8.0', versionSourceUrl: 'https://github.com/linux4life1/front-porch-AI/releases/latest' },
  compare: { lorebooks: true, groupChats: true }, // README: lorebook activation engine; group scenes
  verdict: 'Best for people who want a free, open-source character chat app that sets up its own local model engine; not suited to local use on Intel Macs, and hub sign-in enables opt-out analytics.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/linux4life1/front-porch-AI/commits/Rawhide',
}
