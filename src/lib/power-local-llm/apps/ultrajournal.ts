// Local AI App Directory — UltraJournal (layer: journaling app with optional on-device models for iPhone, iPad, Mac, Android and Windows; closed source).
// Added 2026-12-26 (round 25, App Store group). Review: ultrajournal-review. No maker outreach; no founder-review badge. Not hands-on tested.
// Sources read 2026-12-26: ultrajournal.app (home, /pricing_en, /guide_en, /privacy_en, /terms_en, /changelog_en), App Store listing id6743664478 + iTunes lookup,
// GitHub mailes/ultrajournal (showcase repo: README, CHANGELOG, PRIVACY; no license in API; releases list) and the Android APK / Windows setup file (HEAD 200).
// Notes:
// - Official website = https://ultrajournal.app (App Store seller URL points to ultrajournal.app/index_en.html).
// - Local (maker statements, attributed in the review): privacy policy "All summarization, transcript polishing, memory extraction, and speech-to-text run strictly locally on-device"; models Qwen3.5-0.8B (~553 MB) and SenseVoice Small (~228 MB) are optional downloads per the guide.
// - HQ: privacy policy and terms name no company, address or country (App Store seller: Zibo Qixian Network Technology Co., Ltd., not in the policy) -> no flag.
// - Version: site and changelog say 3.2.0 on all platforms (2026-12-26); iTunes lookup still showed 3.1.0 (2026-12-22). Tile uses 3.2.0 (GitHub release v3.2.0-android published 2026-12-26).
// - Last upstream update: 2026-12-26 (GitHub release v3.2.0-android) -> NOT stale. Six releases 2026-12-04..12-26.
// - Price: free core; Lifetime Pro one-time (Apple Universal Purchase; Android/Windows license key via Waffo) and sticker packs; no number typed in the review.
// - No compare block: the app is not named in a compare segment of compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ultrajournal',
  name: 'UltraJournal',
  categories: ['notes-integrations', 'speech-to-text'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker: summarization, transcript polishing and speech-to-text run on the device; models are optional downloads; optional iCloud sync and purchases use Apple/Waffo
  platforms: ['ios', 'ipados', 'mac', 'android', 'win'], // site and App Store: iPhone/iPad iOS 17.6+, Mac macOS 14+, Android APK, Windows 10/11 x64 (announced 2026-12-26)
  worksWith: ['Qwen3.5', 'SenseVoice', 'llama.cpp', 'sherpa-onnx'], // site: Qwen3.5-0.8B (Q4_K_M, llama.cpp) and SenseVoice Small INT8 (sherpa-onnx)
  engine: 'builtin', // bundled llama.cpp and sherpa-onnx runtimes run the downloaded models inside the app
  license: 'Proprietary (closed source)', // GitHub repo is a public showcase with no license; terms grant a personal license
  price: 'freemium', // free core; one-time Lifetime Pro and sticker packs (pricing page)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // no chip or memory minimum published for the local AI
  stars: 0, // GitHub API 2026-12-26 (tile only; never typed into the article)
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['docs', 'audio', 'chat'],
  url: 'ultrajournal.app',
  storeLinks: {
    web: 'https://ultrajournal.app',
    appStore: 'https://apps.apple.com/us/app/ultrajournal-offline-ai-diary/id6743664478',
    github: 'https://github.com/mailes/ultrajournal',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6743664478 (free, iPhone/iPad iOS 17.6+, about 52 MB, Mac via the same listing); signed Android APK UltraJournal-3.2.0-cn-release.apk (HEAD 200, 80,446,004 bytes) on the site and GitHub release v3.2.0-android; Windows UltraJournal-3.2.0-windows-x64-setup.exe (HEAD 200, 5.9 MB).',
  tagline: {
    en: 'Journaling app for iPhone, iPad, Mac, Android and Windows whose local AI, per the maker, runs on the device but needs two optional model downloads of about 0.8 GB in total',
    de: 'Tagebuch-App für iPhone, iPad, Mac, Android und Windows, deren lokale KI laut Hersteller auf dem Gerät läuft, aber zwei optionale Modell-Downloads von zusammen etwa 0,8 GB braucht',
    fr: 'Application de journal pour iPhone, iPad, Mac, Android et Windows dont l’IA locale tourne sur l’appareil selon l’éditeur, mais exige deux téléchargements de modèles optionnels d’environ 0.8 Go au total',
    ja: 'iPhone・iPad・Mac・Android・Windows向けの日記アプリ。開発元によるとローカルAIは端末上で動作するが、合計約0.8GBの任意モデル2つのダウンロードが必要',
    zh: '面向 iPhone、iPad、Mac、Android 和 Windows 的日记应用，据开发者称本地 AI 在设备上运行，但需另行下载合计约 0.8 GB 的两个可选模型',
    es: 'App de diario para iPhone, iPad, Mac, Android y Windows cuya IA local, según su creador, se ejecuta en el dispositivo pero requiere dos descargas de modelos opcionales de unos 0.8 GB en total',
    pt: 'App de diário para iPhone, iPad, Mac, Android e Windows cuja IA local, segundo o criador, roda no dispositivo, mas exige dois downloads opcionais de modelos de cerca de 0.8 GB no total',
    ar: 'تطبيق يوميات لأجهزة iPhone وiPad وMac وAndroid وWindows ينفّذ ذكاءه الاصطناعي المحلي على الجهاز بحسب المطوّر، لكنه يحتاج إلى تنزيل نموذجين اختياريين بحجم نحو 0.8 GB مجتمعين',
    ko: 'iPhone·iPad·Mac·Android·Windows용 일기 앱으로, 개발사에 따르면 로컬 AI가 기기에서 실행되지만 합계 약 0.8GB의 선택 모델 두 개를 내려받아야 함',
  },
  reviewSlug: 'ultrajournal-review',
  pqReview: { date: '2026-12-26', version: '3.2.0', versionSourceUrl: 'https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android' },
  mcpSupport: false,
  verdict: 'Best for people who want an account-free journal on Apple devices or Android that, per its maker, keeps entries on the device and adds local AI through two optional model downloads; limited by closed source, mismatched App Store and website versions when read, no published chip or memory minimum, no named company in the policy and privacy and speed claims PromptQuorum could not check.',
  compare: { localLlm: true, semanticSearch: true },
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-26',
  lastUpstreamUpdateSource: 'https://github.com/mailes/ultrajournal/releases/tag/v3.2.0-android',
}
