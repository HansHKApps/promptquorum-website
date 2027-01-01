// Local AI App Directory — NeuralNote (layer: audio-to-MIDI transcription plugin)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against neuralnote.co and github.com/DamRsn/NeuralNote (README, LICENSE Apache-2.0, releases,
// commits, PR #291, v2.2.1 source), huggingface.co/DamRsn/muscriptor-gguf and the MuScriptor model card.
// No privacy policy or imprint found -> hqCountry left unset.
// Last upstream update: 2026-12-30 (commit on main, read 2027-01-01); latest release v2.2.1 (2026-11-29) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'neuralnote',
  name: 'NeuralNote',
  categories: ['music-audio'],
  interfaces: ['desktop', 'plugin'],
  locality: 'local', // network only for model download and update check (site, README)
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0', // code; MuScriptor model weights are CC BY-NC 4.0
  price: 'free',
  hardware: null,
  stars: 3800,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'neuralnote.co',
  storeLinks: {
    web: 'https://neuralnote.co/',
    github: 'https://github.com/DamRsn/NeuralNote',
  },
  installEffort: 'installer',
  installEvidence: 'neuralnote.co and release v2.2.1 assets: macOS .pkg (arm64, x64), Windows .exe installer (not code signed), Linux x64 .tar.gz with install.sh; the model is downloaded inside the app; checked 2026-12-25',
  tagline: {
    en: 'Free audio-to-MIDI plugin and app that transcribes full mixes on your computer; open code, but the model is non-commercial only',
    de: 'Kostenloses Audio-zu-MIDI-Plug-in mit App, transkribiert ganze Mixe auf dem Rechner; offener Code, Modell nur nicht kommerziell',
    fr: 'Plug-in et application gratuits audio vers MIDI qui transcrivent des mix complets sur votre ordinateur ; code ouvert, modèle non commercial',
    es: 'Plugin y app gratuitos de audio a MIDI que transcriben mezclas completas en tu equipo; código abierto, modelo solo no comercial',
    pt: 'Plugin e app gratuitos de áudio para MIDI que transcrevem mixagens completas no computador; código aberto, modelo só não comercial',
    ja: '完成ミックスも手元でMIDI化する無料のプラグイン兼アプリ。コードは公開、モデルは非商用限定',
    zh: '免费的音频转 MIDI 插件和应用，可在本机转写完整混音；代码开源，模型仅限非商业使用',
    ar: 'إضافة وتطبيق مجانيان لتحويل الصوت إلى MIDI يفرّغان المزج الكامل على حاسوبك؛ الشيفرة مفتوحة والنموذج غير تجاري',
    ko: '완성된 믹스까지 내 컴퓨터에서 MIDI로 채보하는 무료 플러그인 겸 앱. 코드는 공개, 모델은 비상업용',
  },
  reviewSlug: 'neuralnote-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.2.1',
    versionSourceUrl: 'https://github.com/DamRsn/NeuralNote/releases/tag/v2.2.1',
  },
  // No `compare` block: compare-schema.ts has no segment for the music-audio category.
  verdict: 'Best for musicians who want multi-instrument MIDI from recordings without uploading them, for non-commercial work; limited by the CC BY-NC model licence and, on Intel Macs, wrong GPU results in release 2.2.1.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, dawPlugin: true, midi: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/DamRsn/NeuralNote/commits/main',
}
