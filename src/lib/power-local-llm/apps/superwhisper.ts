// Local AI App Directory — Superwhisper (layer: dictation app for Mac, Windows, Linux, iOS and Android; local speech models plus optional cloud models, so hybrid).
// Added 2026-12-23 from the owner's request (not hands-on tested). Review: superwhisper-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-23: superwhisper.com (home incl. pricing section and its schema.org price markup, /download, /changelog, /docs, /privacy (Last Updated Nov 9th, 2026),
// /terms, /refund (Last Updated November 1, 2026), /windows, /linux, /ios, /android), iTunes lookup id6471464415 (iOS 3.11, 2026-12-18), github.com/superultrainc (org repos via API).
// Local/cloud (maker statements, attributed in the review): privacy policy "Superwhisper can run speech and language models entirely on your device. When you use a local model,
// your audio and transcripts never leave your device."; cloud models send audio, transcript and prompt to the maker's servers (processed in memory, not stored after the request) or to the
// third-party provider; own API keys go straight to that provider. Docs: offline AI formatting needs the on-device S1-mini model (Message or Mail mode); other AI processing needs the internet.
// Offline voice models named in the changelog: Whisper, Parakeet, Cohere Transcribe 2 (default offline voice model on Apple silicon Macs since 3.6.0). 3.9.0 renamed the S1 models S2-Voice / S2-Language.
// Prices (website price markup, USD): Free $0; Pro $8.49/month, $84.99/year, $249.99 lifetime; Enterprise custom; students 40% off; 14-day refund; Pro trial 3,000 words.
// Not open source: no public repository for the main apps found (the maker's GitHub org holds MIT agent plugins, a Raycast extension and forks such as whisper.cpp); no licence statement on the site.
// iOS minimum: the download page says iOS 18, the iTunes lookup says 26.0 -> the review gives no iOS minimum.
// HQ: SuperUltra, Inc., 1606 Headway Circle, STE 9168, Austin, TX 78754, USA (refund policy); terms: governed by the laws of the State of Delaware -> US. Privacy policy names no country.
// Last upstream update: 2026-12-19 (macOS 3.9.1 on /changelog; download page lists macOS 3.9.1, Windows 1.8.2, Linux 1.5.1, iOS 3.11, Android 0.7.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'superwhisper',
  name: 'Superwhisper',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // local speech models (and the on-device S1-mini formatting model) run on the device per the maker; cloud models, third-party providers and own API keys are options
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: ['Claude Code', 'Cursor', 'Codex', 'Whisper', 'Parakeet', 'Ollama'],
  engine: 'builtin', // ships its own on-device voice models (Whisper, Parakeet, Cohere Transcribe 2 per the changelog), downloaded inside the app
  license: 'Proprietary (closed source)', // no public source repository for the main apps found; the site states no licence
  price: 'freemium', // Free (unlimited Whisper models) · Pro $8.49/month, $84.99/year, $249.99 lifetime (superwhisper.com price markup, 2026-12-23)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; FAQ: offline models run well only on Apple silicon Macs
  stars: null, // no public repository for the main apps
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['audio'],
  url: 'superwhisper.com',
  storeLinks: {
    web: 'https://superwhisper.com',
    appStore: 'https://apps.apple.com/us/app/superwhisper/id6471464415',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.superultra.superwhisper',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'ios', 'android'],
  installEvidence: 'superwhisper.com/download checked 2026-12-23: per-OS Download buttons (macOS Apple silicon/Intel "Requires macOS 14 or later" 3.9.1, Windows x64/ARM64 "Requires Windows 10 or later" v1.8.2), App Store and Google Play buttons (Android 13+, 0.7.0); no terminal step shown for these; Linux (Wayland + systemd, 1.5.1) has its own install section',
  hqCountry: 'US',
  hqCountrySource: 'https://superwhisper.com/refund', // refund policy names SuperUltra, Inc., Austin, TX, USA; terms (superwhisper.com/terms) are governed by Delaware law
  tagline: {
    en: 'Dictation app for Mac, Windows, Linux, iPhone and Android with on-device speech models and optional cloud models; free plan, Pro from $8.49 a month',
    de: 'Diktier-App für Mac, Windows, Linux, iPhone und Android mit Sprachmodellen auf dem Gerät und optionalen Cloud-Modellen; Gratis-Tarif, Pro ab 8,49 $ im Monat',
    fr: 'Appli de dictée pour Mac, Windows, Linux, iPhone et Android avec modèles vocaux sur l’appareil et modèles cloud en option ; offre gratuite, Pro dès 8,49 $ par mois',
    ja: 'Mac、Windows、Linux、iPhone、Android向けの音声入力アプリ。デバイス上の音声モデルとオプションのクラウドモデルに対応。無料プランあり、Proは月8.49ドルから',
    zh: '适用于 Mac、Windows、Linux、iPhone 和 Android 的语音输入应用，支持设备端语音模型和可选云端模型；有免费方案，Pro 每月 $8.49 起',
    es: 'App de dictado para Mac, Windows, Linux, iPhone y Android con modelos de voz en el dispositivo y modelos en la nube opcionales; plan gratis, Pro desde 8,49 $ al mes',
    pt: 'App de ditado para Mac, Windows, Linux, iPhone e Android com modelos de voz no dispositivo e modelos na nuvem opcionais; plano grátis, Pro a partir de US$ 8,49 por mês',
    ar: 'تطبيق إملاء لأنظمة Mac وWindows وLinux وiPhone وAndroid بنماذج صوتية على الجهاز ونماذج سحابية اختيارية؛ خطة مجانية وPro بدءًا من 8.49 دولارًا شهريًا',
    ko: 'Mac, Windows, Linux, iPhone, Android용 받아쓰기 앱. 기기 내 음성 모델과 선택형 클라우드 모델을 지원하며 무료 요금제, Pro는 월 8.49달러부터',
  },
  // languages = 100: the maker states "100+ languages" (home, pricing); realtime and speakerLabels from the changelog (S1/S2 realtime transcription; Meetings identify speakers, 3.0.0). A missing key = not stated, never false.
  compare: { languages: 100, realtime: true, speakerLabels: true },
  reviewSlug: 'superwhisper-review',
  pqReview: {
    date: '2026-12-23',
    version: '3.9.1',
    versionSourceUrl: 'https://superwhisper.com/changelog',
  },
  verdict: 'Best for people who want one dictation app across Mac, Windows, Linux and phones, with a free plan and the option to keep speech on the device; limited by closed source, cloud models and many AI steps needing the internet, separate version numbers and features per platform, and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-19', // macOS 3.9.1 changelog entry (Dec 19, 2026), read 2026-12-23
  lastUpstreamUpdateSource: 'https://superwhisper.com/changelog',
}
