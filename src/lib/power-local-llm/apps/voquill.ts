// Local AI App Directory — Voquill (layer: open-source voice typing / dictation app for desktop and phone)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: voquill-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: voquill.com (dictation, download, privacy, terms, about; robots.txt allows all), github.com/voquill/voquill (README, LICENCE, mobile/desktop source, release desktop-v0.0.663, issue 500), App Store and Google Play listings (com.voquill.mobile).
// HQ US: terms of service name the law of Utah (privacy policy also says servers are in the United States). Paid plans are billed in USD.
// Last upstream update: 2026-12-07 (release desktop-v0.0.663) -> stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voquill',
  name: 'Voquill',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // desktop: local, cloud or own API key; mobile source: cloud or API only
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: ['Whisper', 'Ollama', 'Groq', 'OpenAI', 'Anthropic', 'OpenRouter', 'Azure', 'DeepSeek'],
  engine: 'both',
  license: 'AGPL-3.0', // LICENCE: AGPLv3 except the enterprise directory
  price: 'freemium', // free Personal plan; Pro $8/month billed annually
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1049,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'voquill.com',
  storeLinks: {
    web: 'https://voquill.com',
    github: 'https://github.com/voquill/voquill',
    appStore: 'https://apps.apple.com/us/app/voquill-ai-voice-keyboard/id6759206881',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.voquill.mobile',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release desktop-v0.0.663 (2026-12-07) lists universal .dmg/.pkg, x64 .exe/.msi, .AppImage, .deb and .rpm; iPhone app on the App Store, Android listing on Google Play',
  hqCountry: 'US',
  hqCountrySource: 'https://voquill.com/terms/',
  reviewSlug: 'voquill-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.0.663',
    versionSourceUrl: 'https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663',
  },
  compare: { cpuUsable: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-07',
  lastUpstreamUpdateSource: 'https://github.com/voquill/voquill/releases/tag/desktop-v0.0.663',
  tagline: {
    en: 'Open-source voice typing app that can transcribe with local Whisper on desktop; the phone keyboard uses the cloud or your API key',
    de: 'Quelloffene Diktier-App, die am Desktop mit lokalem Whisper transkribieren kann; die Handy-Tastatur nutzt Cloud oder Ihren API-Schlüssel',
    fr: 'Application de dictée open source qui peut transcrire avec Whisper en local sur ordinateur ; le clavier mobile passe par le cloud ou votre clé API',
    es: 'App de dictado de código abierto que puede transcribir con Whisper local en escritorio; el teclado móvil usa la nube o tu clave de API',
    pt: 'App de ditado de código aberto que pode transcrever com Whisper local no desktop; o teclado do celular usa a nuvem ou sua chave de API',
    ja: 'デスクトップ版はローカルのWhisperで文字起こしできるオープンソース音声入力アプリ。スマホのキーボードはクラウドかAPIキーを使用',
    zh: '开源语音输入应用，桌面版可用本地 Whisper 转写；手机键盘走云端或你的 API 密钥',
    ar: 'تطبيق إملاء مفتوح المصدر ينسخ بنموذج Whisper محليًا على الحاسوب، بينما تعتمد لوحة مفاتيح الهاتف على السحابة أو مفتاح API',
    ko: '데스크톱에서는 로컬 Whisper로 받아쓰는 오픈소스 음성 입력 앱. 휴대폰 키보드는 클라우드나 API 키를 사용합니다',
  },
  verdict: 'Best for people who want open-source dictation on macOS, Windows or Linux and will keep it in local mode; limited by a phone keyboard with no on-device mode, a smallest-size default Whisper model, service analytics and by PromptQuorum not having tested it.',
}
