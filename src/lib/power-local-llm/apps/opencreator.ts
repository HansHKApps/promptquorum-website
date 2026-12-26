// Local AI App Directory — OpenCreator (formerly KrillinAI) (layer: video translation and creator studio)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/krillinai/OpenCreator (README, settings-store.ts, telemetry.ts, Apache 2.0,
// release v3.3.9 of 2026-12-25) and open-creator.ai (pricing, docs). No privacy policy or terms page found (404) -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opencreator',
  name: 'OpenCreator',
  categories: ['subtitles-dubbing', 'speech-to-text', 'translation'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // projects and media local; cloud or local transcription, hosted translation/generation providers
  platforms: ['mac', 'win'], // desktop installers for macOS (arm64, x64) and Windows x64
  worksWith: null,
  engine: 'both',
  license: 'Apache-2.0',
  price: 'freemium', // app free with own keys; paid plans and credit packs
  hardware: null,
  stars: 15190, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'image'],
  url: 'www.open-creator.ai',
  storeLinks: {
    web: 'https://www.open-creator.ai',
    github: 'https://github.com/krillinai/OpenCreator',
  },
  installEffort: 'installer',
  installEvidence: 'Release v3.3.9 assets OpenCreator-3.3.9 mac-arm64.dmg, mac-x64.dmg and win-x64.exe; README says no Node.js required; checked 2026-12-25',
  tagline: {
    en: 'Open-source desktop studio for video translation, subtitles and dubbing with local or cloud models',
    de: 'Open-Source-Desktop-Studio für Videoübersetzung, Untertitel und Synchronisation mit lokalen oder Cloud-Modellen',
    fr: 'Studio de bureau open source pour traduire, sous-titrer et doubler des vidéos avec des modèles locaux ou cloud',
    es: 'Estudio de escritorio de código abierto para traducir, subtitular y doblar vídeo con modelos locales o en la nube',
    pt: 'Estúdio de desktop de código aberto para traduzir, legendar e dublar vídeos com modelos locais ou em nuvem',
    ja: 'ローカルまたはクラウドのモデルで動画の翻訳、字幕、吹き替えを行うオープンソースのデスクトップスタジオ',
    zh: '使用本地或云端模型做视频翻译、字幕和配音的开源桌面工作室',
    ar: 'استوديو سطح مكتب مفتوح المصدر لترجمة الفيديو والترجمة النصية والدبلجة بنماذج محلية أو سحابية',
    ko: '로컬 또는 클라우드 모델로 영상 번역, 자막, 더빙을 하는 오픈소스 데스크톱 스튜디오',
  },
  reviewSlug: 'opencreator-review',
  pqReview: { date: '2026-12-25', version: '3.3.9', versionSourceUrl: 'https://github.com/krillinai/OpenCreator/releases' },
  // No compare block: the speech-to-text comparison attributes are not stated clearly enough by the README to fill them.
  verdict: 'Best for creators who want translation, subtitles and dubbing in one desktop app; limited by usage reporting that is on by default, cloud-dependent generation, no found privacy policy and features PromptQuorum did not test.',
  compare: { subtitles: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/krillinai/OpenCreator/releases',
}
