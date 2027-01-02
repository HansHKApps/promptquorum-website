// Local AI App Directory — OpenUtau (layer: singing voice synthesis editor)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against openutau.com (download, Install, FAQ, DiffSinger, ENUNU, VOICEVOX, Known Bugs pages),
// github.com/openutau/OpenUtau (README, LICENSE.txt MIT, releases, commits, build workflow).
// No privacy policy or imprint found -> hqCountry left unset.
// Last upstream update: 2026-12-30 (commit on master and pre-release 0.1.577.28-alpha, read 2027-01-01) -> NOT stale. Latest stable: 0.1.576 (2026-10-20).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openutau',
  name: 'OpenUtau',
  categories: ['music-audio'],
  interfaces: ['desktop'],
  locality: 'local', // rendering and projects are local; network = update check, package registry and component downloads (source)
  platforms: ['mac', 'win', 'linux'], // stable 0.1.576 assets: Windows x64/Arm64, macOS arm64, Linux x64/Arm64
  worksWith: null,
  engine: 'both', // built-in WORLDLINE-R and DiffSinger; external resamplers, ENUNU and VOICEVOX
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 4800,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'openutau.com',
  storeLinks: {
    web: 'https://openutau.com/',
    github: 'https://github.com/openutau/OpenUtau',
  },
  installEffort: 'installer',
  installEvidence: 'openutau.com download page and release 0.1.576 assets: OpenUtau-win-x64.exe / win-arm64.exe, OpenUtau-osx-arm64.dmg, Linux AppImage (x64, arm64); macOS build needs one Terminal command (xattr -rc) per the install guide; checked 2026-12-25',
  tagline: {
    en: 'Free MIT editor for singing voice synthesis on your own computer, using voicebanks you add, including DiffSinger neural singers',
    de: 'Kostenloser MIT-Editor für Gesangssynthese auf dem eigenen Rechner, mit selbst hinzugefügten Stimmbänken, auch neuronalen DiffSinger-Sängern',
    fr: 'Éditeur MIT gratuit de chant de synthèse sur votre ordinateur, avec les banques de voix que vous ajoutez, dont les chanteurs neuronaux DiffSinger',
    es: 'Editor MIT gratuito de canto sintético en tu equipo, con los bancos de voz que añadas, incluidos cantantes neuronales DiffSinger',
    pt: 'Editor MIT gratuito de canto sintético no seu computador, com os bancos de voz que você adicionar, inclusive cantores neurais DiffSinger',
    ja: '追加した歌声ライブラリ（DiffSingerのニューラル歌声を含む）で、手元のパソコンで歌声を作る無料のMITエディタ',
    zh: '免费的 MIT 歌声合成编辑器，在本机使用你添加的声库（含 DiffSinger 神经网络歌手）生成演唱',
    ar: 'محرّر مجاني برخصة MIT للغناء الاصطناعي على حاسوبك ببنوك صوت تضيفها، ومنها مغنو DiffSinger العصبيون',
    ko: '직접 추가한 음원(DiffSinger 신경망 가수 포함)으로 내 컴퓨터에서 노래를 만드는 무료 MIT 편집기',
  },
  reviewSlug: 'openutau-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.1.576',
    versionSourceUrl: 'https://github.com/openutau/OpenUtau/releases/tag/0.1.576',
  },
  // No `compare` block: compare-schema.ts has no segment for the music-audio category.
  verdict: 'Best for people who want to edit sung vocals note by note on their own computer and are ready to add a voicebank and engine files; limited by setup effort, per-voicebank terms and, on macOS, a Terminal step before first launch.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, midi: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/openutau/OpenUtau/releases',
}
