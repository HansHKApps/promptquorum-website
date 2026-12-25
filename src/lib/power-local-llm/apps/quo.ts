// Local AI App Directory — Quo (layer: open-source app that runs open models on desktop, in the browser and on Android; optional paid cloud models)
// Added 2026-12-25. No maker outreach; no founder badge. No hands-on test.
// Facts read 2026-12-25: quo.computer (home, pricing, privacy, terms; robots.txt allows all), github.com/quo-ai/quo (README, LICENSE Apache 2.0, CHANGELOG Desktop 1.9.8 dated 2026-12-22, tag desktop-v1.9.8).
// Notes:
// - locality 'hybrid': offline models are the headline (README: works offline, no account); cloud models, own API keys and Quo Sync are optional (privacy policy: cloud messages go to the model's provider).
// - Privacy policy: Firebase Analytics + Crashlytics, consent first in EU/EEA, on by default elsewhere, no chat content.
// - The README lists "Claude Agent" (Claude models through the user's own Claude Code sign-in); secondary desktop feature, not tested, not the headline.
// - US-dollar prices are vendor-billed SaaS plans; none typed in the review (pricing page linked).
// - HQ: privacy policy and terms name Astra Labs Ltd, registered in England and Wales -> GB.
// Last upstream update: 2026-12-22 (CHANGELOG Desktop 1.9.8, tag desktop-v1.9.8) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'quo',
  name: 'Quo',
  categories: ['general-chat-clients', 'in-browser-webgpu'],
  interfaces: ['desktop', 'web', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'android'],
  worksWith: ['llama.cpp', 'Hugging Face', 'Ollama', 'OpenRouter'],
  engine: 'builtin',
  license: 'Apache 2.0',
  price: 'freemium', // pricing page: offline models free with no account; cloud models, Quo Sync and phone Premium are paid
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4, // GitHub repository page, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'code', 'image'],
  url: 'quo.computer',
  storeLinks: {
    web: 'https://quo.computer',
    github: 'https://github.com/quo-ai/quo',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.quo.app',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: github.com/quo-ai/quo/releases/latest/download/Quo-mac-universal.dmg answers with a file download; the README also lists a Windows setup exe, a Linux AppImage, a browser version and Google Play; a one-line shell install script is offered as well.',
  hqCountry: 'GB',
  hqCountrySource: 'https://quo.computer/privacy/',
  compare: {
    builtInEngine: true,
    ollama: true,
    mcp: true,
    fileChat: true,
    voice: true,
  },
  tagline: {
    en: 'Open-source app that runs open models offline on desktop, in the browser and on Android, with optional paid cloud models and your own API keys; Apache 2.0',
    de: 'Open-Source-App, die offene Modelle offline auf dem Desktop, im Browser und auf Android ausführt, mit optionalen kostenpflichtigen Cloud-Modellen und eigenen API-Schlüsseln; Apache 2.0',
    fr: 'Appli open source qui exécute des modèles ouverts hors ligne sur le bureau, dans le navigateur et sur Android, avec des modèles cloud payants facultatifs et vos propres clés API ; Apache 2.0',
    ja: 'オープンモデルをデスクトップ、ブラウザ、Androidでオフライン実行するオープンソースアプリ。任意の有料クラウドモデルと自分のAPIキーにも対応。Apache 2.0',
    zh: '开源应用，可在桌面、浏览器和 Android 上离线运行开放模型，另有可选的付费云端模型和自带 API 密钥；Apache 2.0',
    es: 'App de código abierto que ejecuta modelos abiertos sin conexión en escritorio, navegador y Android, con modelos en la nube de pago opcionales y tus propias claves de API; Apache 2.0',
    pt: 'App de código aberto que executa modelos abertos offline no desktop, no navegador e no Android, com modelos na nuvem pagos opcionais e suas próprias chaves de API; Apache 2.0',
    ar: 'تطبيق مفتوح المصدر يشغّل نماذج مفتوحة دون اتصال على سطح المكتب وفي المتصفح وعلى Android، مع نماذج سحابية مدفوعة اختيارية ومفاتيح API الخاصة بك؛ Apache 2.0',
    ko: '오픈 모델을 데스크톱, 브라우저, Android에서 오프라인으로 실행하는 오픈 소스 앱. 선택형 유료 클라우드 모델과 자신의 API 키 지원, Apache 2.0',
  },
  reviewSlug: 'quo-review',
  pqReview: { date: '2026-12-25', version: 'Desktop 1.9.8', versionSourceUrl: 'https://github.com/quo-ai/quo/blob/main/CHANGELOG.md' },
  verdict: 'Best for people who want one open-source app for offline models on a computer, in a browser and on Android, with optional paid cloud models, as the maker describes; weigh cloud use sending messages to a provider, analytics that are on by default outside the EU, no iPhone app yet and untested privacy and offline claims.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/quo-ai/quo/blob/main/CHANGELOG.md',
}
