// Local AI App Directory — AudioGhost (layer: text-prompted audio source separation on top of Meta's SAM-Audio)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from audioghost.suixu.ai (home, privacy, terms, refunds) and github.com/0x0funky/audioghost-ai (README, LICENSE, releases, commits).
// Desktop app and source install are free (MIT) and run locally; AudioGhost Cloud is a separate paid hosted service (US$12/29 a month).
// HQ: TW from the privacy policy and terms (SuiXu Intelligence Co., Ltd., Taipei).
// Last upstream update: 2026-12-10 (frontend feature commit on main); release v1.4.0 (2026-11-21) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'audioghost-ai',
  name: 'AudioGhost',
  categories: ['stem-separation-cleanup'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'local',
  platforms: ['win', 'mac', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT (app); SAM License (Meta models)',
  price: 'free',
  hardware: { ramGb: null, vramGb: 6, cpuOnly: true },
  stars: 835,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'audioghost.suixu.ai',
  storeLinks: {
    web: 'https://audioghost.suixu.ai',
    github: 'https://github.com/0x0funky/audioghost-ai',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'GitHub release v1.4.0 asset AudioGhost_1.4.0_x64-setup.exe (unsigned, beta); macOS and Linux use install.sh with conda; checked 2026-12-25',
  hqCountry: 'TW',
  hqCountrySource: 'https://audioghost.suixu.ai/privacy',
  tagline: {
    en: 'Free app that pulls a described sound out of audio or video on your own computer with Meta’s SAM-Audio',
    de: 'Kostenlose App, die mit Metas SAM-Audio ein beschriebenes Geräusch auf Ihrem Rechner aus Audio oder Video trennt',
    fr: 'Appli gratuite qui extrait, avec SAM-Audio de Meta, un son décrit d’un audio ou d’une vidéo sur votre ordinateur',
    ja: 'MetaのSAM-Audioで、指定した音を手元のPCで音声や動画から分離する無料アプリ',
    zh: '免费应用：用 Meta 的 SAM-Audio 在本机从音频或视频中分离你描述的声音',
    es: 'App gratuita que separa en tu equipo el sonido que describes de un audio o vídeo con SAM-Audio de Meta',
    pt: 'App gratuito que separa no seu computador o som descrito de um áudio ou vídeo com o SAM-Audio da Meta',
    ar: 'تطبيق مجاني يفصل على حاسوبك الصوت الذي تصفه من ملف صوتي أو مرئي بنموذج SAM-Audio من Meta',
    ko: 'Meta의 SAM-Audio로 설명한 소리를 내 PC에서 음성·영상으로부터 분리하는 무료 앱',
  },
  reviewSlug: 'audioghost-ai-review',
  pqReview: { date: '2026-12-25', version: '1.4.0', versionSourceUrl: 'https://github.com/0x0funky/audioghost-ai/releases/tag/v1.4.0' },
  verdict: 'For people with an NVIDIA card who want to remove or isolate a named sound locally; sound descriptions must be in English.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-10',
  lastUpstreamUpdateSource: 'https://github.com/0x0funky/audioghost-ai/commits/main',
}
