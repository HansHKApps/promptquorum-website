// Local AI App Directory — Spokenly (LLP Inviral Tech): dictation app for Mac, Windows, Linux, iPhone and Android.
// Added 2026-12-25 from the owner's list; not hands-on tested. Review: spokenly-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: spokenly.app home, /pricing, /about, /privacy, /terms, /download, /windows, /android, /open-source, llms.txt, llms-full.txt, release pages, App Store lookup (id 6740315592).
// Cloud models are the default (llms.txt); free on-device Whisper/Parakeet/Cohere models are optional; Local Only Mode blocks internet connections.
// HQ: Terms say "operated by LLP Inviral Tech, a company registered in Kazakhstan"; the privacy policy names no country -> KZ.
// Last upstream update: 2026-12-31 (macOS 2.36.21 and iOS 1.16.22 release pages, checked 2027-01-01) -> NOT stale.
// Prices are USD as billed by the vendor: Free $0, Local+ $39 one time, Pro $12/month billed yearly ($144/year); 50% student discount.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'spokenly',
  name: 'Spokenly',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Codex', 'Cursor'], // local AI-mode providers; MCP voice input on Mac
  engine: 'both', // built-in on-device Whisper/Parakeet/Cohere models plus cloud models and own API keys
  license: 'Proprietary (closed source)',
  price: 'freemium', // Free plan with on-device models; Local+ $39 one time; Pro $12/month billed yearly (spokenly.app/pricing, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM figure stated; some on-device models and Local Model Cleanup need Apple Silicon on Mac
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'spokenly.app',
  storeLinks: { web: 'https://spokenly.app', appStore: 'https://apps.apple.com/us/app/spokenly-ai-voice-keyboard/id6740315592', googlePlay: 'https://play.google.com/store/apps/details?id=app.spokenly.android' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: spokenly.app/download offers a universal Mac download (about 26 MB) plus Homebrew and the App Store listing (version 1.16.19 on the iTunes lookup, free); the Windows app comes from the Microsoft Store or an installer, Linux as deb, rpm or AppImage, Android from Google Play; files not downloaded',
  hqCountry: 'KZ',
  hqCountrySource: 'https://spokenly.app/terms',
  tagline: {
    en: 'Dictation app for Mac, Windows, Linux, iPhone and Android; cloud models by default, free on-device Whisper and Parakeet models and a Local Only Mode optional',
    de: 'Diktat-App für Mac, Windows, Linux, iPhone und Android; standardmäßig Cloud-Modelle, kostenlose Whisper- und Parakeet-Modelle auf dem Gerät und Local Only Mode optional',
    fr: 'Appli de dictée pour Mac, Windows, Linux, iPhone et Android ; modèles cloud par défaut, modèles Whisper et Parakeet gratuits sur l’appareil et mode Local Only en option',
    ja: 'Mac・Windows・Linux・iPhone・Android向けの音声入力アプリ。既定はクラウドモデルで、無料のWhisper・Parakeet端末内モデルとLocal Only Modeは任意',
    zh: '适用于 Mac、Windows、Linux、iPhone 和 Android 的听写应用；默认使用云端模型，免费的设备端 Whisper 和 Parakeet 模型及 Local Only Mode 为可选项',
    es: 'App de dictado para Mac, Windows, Linux, iPhone y Android; modelos en la nube por defecto, modelos Whisper y Parakeet gratuitos en el dispositivo y Local Only Mode opcionales',
    pt: 'App de ditado para Mac, Windows, Linux, iPhone e Android; modelos na nuvem por padrão, modelos Whisper e Parakeet gratuitos no dispositivo e Local Only Mode opcionais',
    ar: 'تطبيق إملاء لأنظمة Mac وWindows وLinux وiPhone وAndroid؛ نماذج سحابية افتراضيًا، ونماذج Whisper وParakeet المجانية على الجهاز ووضع Local Only اختياريان',
    ko: 'Mac·Windows·Linux·iPhone·Android용 받아쓰기 앱. 기본은 클라우드 모델이며 무료 기기 내 Whisper·Parakeet 모델과 Local Only Mode는 선택',
  },
  compare: { speakerLabels: true, },
  reviewSlug: 'spokenly-review',
  pqReview: { date: '2026-12-25', version: '2.36.17', versionSourceUrl: 'https://spokenly.app/releases/macos' },
  verdict: 'Best for people who want one dictation app on Mac, Windows, Linux, iPhone and Android and will download an on-device model and switch on Local Only Mode; limited by cloud models as the default, closed source, an operator named only in the Terms and accuracy that PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://spokenly.app/releases/macos',
}
