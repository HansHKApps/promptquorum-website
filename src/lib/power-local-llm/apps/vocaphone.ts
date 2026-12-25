// Local AI App Directory — VocaPhone (layer: free AGPL-3.0 voice-dictation keyboard for Android and iPhone with on-device speech models)
// Added 2026-12-25 from the discovery sweep (not hands-on tested). Review: vocaphone-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-26: vocaphone.vocahq.com (home, /android/, /privacy/; robots.txt allows all), github.com/VocaHQ/vocaphone (README, LICENSE AGPL-3.0, docs/privacy.md,
// GitHub API: release android/v0.2.12 published 2026-12-25 (assets vocaphone.apk ~73 MB, F-Droid and X variants), release ios/v1.0.47 published 2026-12-25, commits 2026-12-25, open issues), vocahq.com.
// Sibling apps by the same maker already listed: vocamac, vocalinux.
// Local/cloud: audio and speech-to-text on the phone by default (website, privacy page); optional self-hosted VocaGateway (audio goes to that gateway); optional usage reporting in Play builds, off by default. Label local.
// iPhone: public TestFlight beta only (no App Store release per website); README: build expires after 90 days, tester limit; keyboard cannot record, recording happens in the containing app.
// HQ: website and privacy page name VocaHQ and an email only, no address or country: flag left unset (not clear).
// Last upstream update: 2026-12-25 (Android v0.2.12 release) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vocaphone',
  name: 'VocaPhone',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'local', // on-device speech-to-text by default per the maker; optional self-hosted gateway and optional usage reporting (off by default)
  platforms: ['android', 'ios'],
  worksWith: ['Whisper', 'Parakeet', 'Qwen3-ASR', 'SenseVoice', 'VocaGateway'],
  engine: 'builtin', // ships its own on-device speech engine and downloads models inside the app
  license: 'AGPL-3.0',
  price: 'free', // free, no account, no subscription per the website
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 64, // GitHub API, 2026-12-26
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'vocaphone.vocahq.com',
  storeLinks: {
    web: 'https://vocaphone.vocahq.com/',
    github: 'https://github.com/VocaHQ/vocaphone',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.vocahq.vocaphone',
  },
  installEffort: 'installer',
  installOn: ['android'],
  installEvidence: 'Checked 2026-12-26: Google Play and F-Droid listings are linked from the official Android page (Android 13+), and the GitHub release android/v0.2.12 (2026-12-25) lists a signed vocaphone.apk; iPhone is only a public TestFlight beta or a source build.',
  compare: { languages: 54 }, // vocaphone.vocahq.com and README 2026-12-26: 54 transcription languages plus Automatic
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12',
  pqReview: { date: '2026-12-26', version: '0.2.12', versionSourceUrl: 'https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12' },
  tagline: {
    en: 'Free AGPL-3.0 voice keyboard for Android and iPhone that, according to the maker, runs speech models on the phone; iPhone is a TestFlight beta',
    de: 'Kostenlose Sprachtastatur unter AGPL-3.0 für Android und iPhone, deren Sprachmodelle laut Hersteller auf dem Handy laufen; auf dem iPhone als TestFlight-Beta',
    fr: 'Clavier vocal gratuit sous AGPL-3.0 pour Android et iPhone dont les modèles vocaux tournent, selon l’éditeur, sur le téléphone ; bêta TestFlight sur iPhone',
    ja: '開発元によると音声モデルがスマホ上で動く、AndroidとiPhone向けのAGPL-3.0無料音声キーボード。iPhone版はTestFlightベータ',
    zh: '面向 Android 和 iPhone 的免费 AGPL-3.0 语音键盘，据开发方称语音模型在手机上运行；iPhone 版为 TestFlight 测试版',
    es: 'Teclado de voz gratuito con licencia AGPL-3.0 para Android e iPhone cuyos modelos de voz, según el fabricante, se ejecutan en el teléfono; en iPhone es una beta de TestFlight',
    pt: 'Teclado de voz gratuito com licença AGPL-3.0 para Android e iPhone cujos modelos de voz, segundo o fabricante, rodam no celular; no iPhone é um beta do TestFlight',
    ar: 'لوحة مفاتيح صوتية مجانية بترخيص AGPL-3.0 لأندرويد وآيفون تعمل نماذج الكلام فيها على الهاتف بحسب المطوّر؛ وعلى آيفون نسخة TestFlight تجريبية',
    ko: '개발사에 따르면 음성 모델이 휴대폰에서 실행되는 Android·iPhone용 AGPL-3.0 무료 음성 키보드로, iPhone은 TestFlight 베타입니다',
  },
  reviewSlug: 'vocaphone-review',
  verdict: 'Best for Android users who want a free voice keyboard that, according to the maker, transcribes on the phone; limited by an iPhone version that is still a TestFlight beta, an accessibility-based build with an open user report, and accuracy and privacy claims PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-26',
}
