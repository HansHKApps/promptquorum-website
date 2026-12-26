// Local AI App Directory — Chatty-mini (layer: mobile)
// Facts re-verified 2026-12-13 against the Google Play listing, github.com/instance001/chatty-mini
// (README, user manual, LICENSE) and instance001.github.io/privacy/chatty-mini.html.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chatty-mini',
  name: 'Chatty-mini',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'hybrid', // local GGUF by default; optional bring-your-own-key cloud providers (Play listing, privacy policy)
  platforms: ['android'],
  worksWith: null,
  engine: 'builtin',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: null, // not documented in the source article row or otherwise researched
  stars: null, // repo github.com/instance001/chatty-mini, no stars at check time
  addedDate: null, // not derivable from the source article
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'github.com/instance001/chatty-mini',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=io.instance001.chatmini',
    github: 'https://github.com/instance001/chatty-mini',
  },
  tagline: {
    en: 'Runs GGUF models offline on Android, portrait-first, from indie developer Fractal Media Infrastructure',
    de: 'Führt GGUF-Modelle offline auf Android aus, hochformatorientiert, vom unabhängigen Entwickler Fractal Media Infrastructure',
    fr: 'Exécute des modèles GGUF hors ligne sur Android, orientée portrait, par le développeur indépendant Fractal Media Infrastructure',
    ja: 'AndroidでGGUFモデルをオフライン実行、縦向き設計、独立開発元Fractal Media Infrastructureによる',
    zh: '在 Android 上离线运行 GGUF 模型，竖屏设计，由独立开发者 Fractal Media Infrastructure 打造',
    es: 'Ejecuta modelos GGUF offline en Android, orientada a modo vertical, del desarrollador independiente Fractal Media Infrastructure',
    pt: 'Executa modelos GGUF offline no Android, voltado para modo retrato, do desenvolvedor independente Fractal Media Infrastructure',
    ar: 'يشغّل نماذج GGUF دون اتصال على Android، مصمم للعرض العمودي، من المطوّر المستقل Fractal Media Infrastructure',
    ko: 'Android에서 GGUF 모델을 오프라인으로 실행, 세로 화면 중심 설계, 독립 개발사 Fractal Media Infrastructure 제작',
  },
  reviewSlug: 'chatty-mini-review', // dedicated PromptQuorum review
  compare: { offline: true, importModels: true },
  lastVerifiedDate: null, // TODO: not yet founder-verified
  lastUpstreamUpdate: '2026-12-25', // last GitHub commit on main (docs-only: product overview; latest release v1.0.0-b3 is 2026-08-15), read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/instance001/chatty-mini',
}
