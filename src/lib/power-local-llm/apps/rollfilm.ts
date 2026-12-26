// Local AI App Directory — Rollfilm (layer: desktop photo manager and RAW editor with local CLIP search; MIT)
// Added 2026-12-25 (batch intake, owner list). Not hands-on tested. Review: rollfilm-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: rollfilm.org (home, llms.txt, changelog, impressum, datenschutz), github.com/pasqualkreher/Rollfilm (README, LICENSE, release v0.2.6, commits).
// Locality 'local': search model and editing run on the device; optional sync goes to the user's own Immich server.
// HQ: the site's impressum gives an address in Leipzig, Germany.
// Last upstream update: 2026-11-17 (release v0.2.6) -> not stale. Stars: GitHub API 2026-12-25.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rollfilm',
  name: 'Rollfilm',
  categories: ['photo-libraries', 'editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Immich'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 37,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'rollfilm.org',
  storeLinks: {
    web: 'https://rollfilm.org',
    github: 'https://github.com/pasqualkreher/Rollfilm',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.2.6 ships Rollfilm-0.2.6-arm64.dmg, Rollfilm-Setup-0.2.6.exe and Rollfilm-0.2.6.AppImage. Checked 2026-12-25 (not downloaded).',
  hqCountry: 'DE',
  hqCountrySource: 'https://rollfilm.org/impressum.html',
  lastUpstreamUpdate: '2026-11-17',
  lastUpstreamUpdateSource: 'https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6',
  pqReview: { date: '2026-12-25', version: '0.2.6', versionSourceUrl: 'https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6' },
  tagline: {
    en: 'Free desktop photo manager and RAW editor with local search by description and optional Immich sync',
    de: 'Kostenlose Fotoverwaltung mit RAW-Editor, lokaler Suche nach Beschreibung und optionalem Immich-Sync',
    fr: 'Gestionnaire de photos et éditeur RAW gratuit avec recherche locale par description et synchro Immich en option',
    ja: '説明文でのローカル検索と任意のImmich同期を備えた、無料の写真管理・RAW編集デスクトップアプリ',
    zh: '免费的桌面照片管理与 RAW 编辑器，支持本地按描述搜索，可选同步到 Immich',
    es: 'Gestor de fotos y editor RAW gratuito con búsqueda local por descripción y sincronización Immich opcional',
    pt: 'Gerenciador de fotos e editor RAW grátis, com busca local por descrição e sincronização Immich opcional',
    ar: 'مدير صور ومحرر RAW مجاني لسطح المكتب مع بحث محلي بالوصف ومزامنة Immich اختيارية',
    ko: '설명으로 찾는 로컬 검색과 선택형 Immich 동기화를 갖춘 무료 사진 관리·RAW 편집 데스크톱 앱',
  },
  reviewSlug: 'rollfilm-review',
  compare: { denoise: true },
  lastVerifiedDate: '2026-12-25',
}
