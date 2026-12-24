// Local AI App Directory — Dictate Keyboard (layer: open-source Android voice keyboard; on-device speech models OR your own cloud provider / server, so hybrid).
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: dictate-keyboard-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: dictatekeyboard.com (SPA; head/JSON-LD and FAQ markup read from the raw HTML: "Open-source voice keyboard for Android", Apache-2.0, author Jannis Zahn / DevEmperor, Android 8.0+),
// github.com/DevEmperor/DictateKeyboard (README, LICENSE Apache-2.0, SECURITY.md, PRIVACY_POLICY.md "Last updated 6 October 2026", build files: minSdk 26, versionName 6.5.1, GitHub API), the Google Play listing
// net.devemperor.dictate (US listing US$4.49 "Buy", In-app purchases, updated Dec 2, 2026; DE/FR/ES EUR 4.79, JP JPY 820, BR BRL 14.99, KR KRW 7,500).
// The list's star count (322) is not used; GitHub API stars 373 on 2026-12-24.
// Local/cloud (maker statements, attributed in the review): privacy policy "By default, we are not involved at all. You bring your own API key for a provider you choose, or you use on-device recognition."
// Offline mode: README "dictate completely offline with a downloadable model: no internet needed and nothing ever leaves your phone"; cloud mode: audio goes to the provider the user selects.
// Optional Dictate Cloud (prepaid credit through Google Play): audio and text pass through the maker's Cloudflare Worker (source in cloud/), not stored per the README and privacy policy.
// Price: Google Play paid app (README: "for a small fee that supports continued development", free lifetime updates); the site says "no subscription"; source is Apache-2.0; GitHub releases ship no APK assets.
// HQ: privacy policy names "Jannis Zahn, trading as DevEmperor ... Talstrasse 84, 35625 Huettenberg, Germany" -> DE.
// Last upstream update: 2026-12-22 (last push on main; latest release v6.5.1 on 2026-12-02) -> NOT stale (3-month rule).
// Note: README badge says Android 6+, the website and build files (minSdk 26) say Android 8.0+; the review uses 8.0+.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dictate-keyboard',
  name: 'Dictate Keyboard',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'hybrid', // on-device speech models (offline) per the maker; the default setup uses a cloud provider or own server the user configures; optional Dictate Cloud
  platforms: ['android'],
  worksWith: ['Whisper', 'Parakeet', 'OpenAI', 'Gemini', 'Groq', 'Ollama'],
  engine: 'builtin', // ships its own keyboard and downloads on-device speech models inside the app
  license: 'Apache-2.0 (models carry their own licences)',
  price: 'paid', // Google Play purchase (US$4.49 on the US listing, 2026-12-24); no subscription per the maker; source code is Apache-2.0
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; on-device model downloads from about 105 MB (README: Dolphin 105 MB)
  stars: 373, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio'],
  url: 'dictatekeyboard.com',
  storeLinks: {
    web: 'https://dictatekeyboard.com',
    github: 'https://github.com/DevEmperor/DictateKeyboard',
    googlePlay: 'https://play.google.com/store/apps/details?id=net.devemperor.dictate',
  },
  installEffort: 'installer',
  installEvidence: 'Google Play listing net.devemperor.dictate (paid app, version 6.5.1, updated 2 Dec 2026) and the README "Installation" section name Google Play as the install route; GitHub releases carry no APK assets. Checked 2026-12-24.',
  hqCountry: 'DE',
  hqCountrySource: 'https://github.com/DevEmperor/DictateKeyboard/blob/main/PRIVACY_POLICY.md', // names Jannis Zahn, trading as DevEmperor, Talstrasse 84, 35625 Huettenberg, Germany
  tagline: {
    en: 'Open-source Android voice keyboard with on-device speech models or your own cloud provider and server; paid on Google Play, no subscription according to the maker',
    de: 'Open-Source-Sprachtastatur für Android mit Sprachmodellen auf dem Gerät oder eigenem Cloud-Anbieter und Server; kostenpflichtig bei Google Play, laut Hersteller ohne Abo',
    fr: 'Clavier vocal open source pour Android avec modèles vocaux sur l’appareil ou votre propre fournisseur cloud et serveur ; payant sur Google Play, sans abonnement selon l’éditeur',
    ja: 'デバイス上の音声モデル、または自分で選ぶクラウドプロバイダーやサーバーで使える、Android向けのオープンソース音声キーボード。Google Playで有料、開発者によればサブスクなし',
    zh: '适用于 Android 的开源语音键盘，可用设备端语音模型，也可连接你自选的云服务商和服务器；Google Play 付费，据开发者称无订阅',
    es: 'Teclado de voz de código abierto para Android con modelos de voz en el dispositivo o tu propio proveedor en la nube y servidor; de pago en Google Play, sin suscripción según el desarrollador',
    pt: 'Teclado de voz de código aberto para Android com modelos de voz no dispositivo ou seu próprio provedor na nuvem e servidor; pago no Google Play, sem assinatura segundo o desenvolvedor',
    ar: 'لوحة مفاتيح صوتية مفتوحة المصدر لنظام Android بنماذج صوتية على الجهاز أو بمزوّد سحابي وخادم من اختيارك؛ مدفوعة على Google Play وبلا اشتراك بحسب المطوّر',
    ko: '기기 내 음성 모델 또는 직접 고른 클라우드 제공업체·서버로 쓰는 Android용 오픈소스 음성 키보드. Google Play 유료, 개발자에 따르면 구독 없음',
  },
  // languages = 100: the README says "accurate results in over a hundred languages" (cloud engines such as Whisper; on-device models cover fewer, e.g. Parakeet 25 European languages);
  // realtime = true: README "Real-time transcription ... streaming from OpenAI, Google Gemini, Deepgram, ..." and live-typing on-device Kroko models. speakerLabels, cpuUsable and apiServer are not stated -> left unset.
  compare: { languages: 100, realtime: true }, // README 2026-12-24
  reviewSlug: 'dictate-keyboard-review',
  pqReview: {
    date: '2026-12-24',
    version: '6.5.1',
    versionSourceUrl: 'https://github.com/DevEmperor/DictateKeyboard/releases',
  },
  verdict: 'Best for Android users who want an open-source voice keyboard with the choice between on-device speech models and their own cloud provider or server, as the maker describes; limited by a one-time Google Play price, cloud modes that send audio to the provider you pick, an optional accessibility-service floating button, a single maintainer, and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-22', // last push on main (GitHub API 2026-12-24); latest release v6.5.1 on 2026-12-02
  lastUpstreamUpdateSource: 'https://github.com/DevEmperor/DictateKeyboard/commits/main',
}
