// Local AI App Directory — zmNinjaNg (layer: ZoneMinder camera client with a local AI assistant)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from zmninjang.zoneminder.com, github.com/ZoneMinder/zmNinjaNg (README, docs/user-guide/assistant.md, PRIVACY_POLICY.md,
// release zmNinjaNg-2.11.0 with assets and notes, commits) and the App Store listings (US, DE, FR, ES, JP, BR, KR). Google Play listing not read.
// PRICE = freemium (mixed): iPhone app is paid (US $4.99, DE/FR/ES 5,99 EUR, JP 800 JPY, BR R$ 29,90, KR 7,700 KRW); GitHub Releases builds carry no price; source Apache-2.0.
// LOCALITY = local: the Ninjii docs say the answering model runs on the device or on a server the user runs; the app talks to the user's own ZoneMinder server.
// HQ: none. PRIVACY_POLICY.md names no country; App Store seller shows ZoneMinder Inc and LLC with no country.
// Last upstream update: 2026-12-19 (release 2.11.0; later commits to 2026-12-20) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zmninjang',
  name: 'zmNinjaNg',
  categories: ['security-cameras-nvr'],
  interfaces: ['desktop', 'mobile', 'web'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'web'],
  worksWith: ['ZoneMinder', 'Ollama'],
  engine: 'both', // Ninjii: own downloaded model (WebGPU / Metal) or external Ollama server, or the OS model (Gemini Nano, Apple Intelligence)
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs: about 6 GB on iPhone/iPad for the on-device model; WebGPU on desktop
  stars: 109,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'zmninjang.zoneminder.com',
  storeLinks: {
    web: 'https://zmninjang.zoneminder.com/',
    github: 'https://github.com/ZoneMinder/zmNinjaNg',
    appStore: 'https://apps.apple.com/app/id6759469535',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.zoneminder.zmNinjaNG',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux', 'ios', 'android'],
  installEvidence: 'Checked 2026-12-25: GitHub release 2.11.0 ships a macOS Apple Silicon .dmg, a Windows x64 setup .exe, Linux AppImage/deb/rpm (amd64, arm64) and an Android APK/AAB; the project site links the App Store and Google Play; the app needs a separate ZoneMinder server.',
  tagline: {
    en: 'ZoneMinder camera client for phone and desktop whose Ninjii assistant runs on the device or your Ollama server; the iPhone app is paid',
    de: 'ZoneMinder-Kamera-Client für Handy und Desktop, dessen Assistent Ninjii auf dem Gerät oder Ihrem Ollama-Server läuft; iPhone-App kostenpflichtig',
    fr: 'Client de caméras ZoneMinder pour mobile et ordinateur dont l’assistant Ninjii tourne sur l’appareil ou votre serveur Ollama ; appli iPhone payante',
    ja: 'スマホとデスクトップ向けのZoneMinderカメラ用クライアント。アシスタントNinjiiは端末内か自前のOllamaで動作。iPhone版は有料',
    zh: '适用于手机和桌面的 ZoneMinder 摄像头客户端；助手 Ninjii 在设备或你的 Ollama 服务器上运行；iPhone 版收费',
    es: 'Cliente de cámaras ZoneMinder para móvil y escritorio cuyo asistente Ninjii funciona en el dispositivo o en tu servidor Ollama; app de iPhone de pago',
    pt: 'Cliente de câmeras ZoneMinder para celular e desktop cujo assistente Ninjii roda no aparelho ou no seu servidor Ollama; app de iPhone pago',
    ar: 'عميل كاميرات ZoneMinder للهاتف وسطح المكتب يعمل مساعده Ninjii على الجهاز أو على خادم Ollama الخاص بك؛ تطبيق iPhone مدفوع',
    ko: '휴대폰과 데스크톱용 ZoneMinder 카메라 클라이언트. 어시스턴트 Ninjii는 기기나 Ollama 서버에서 실행되며 iPhone 앱은 유료',
  },
  reviewSlug: 'zmninjang-review',
  pqReview: { date: '2026-12-25', version: '2.11.0', versionSourceUrl: 'https://github.com/ZoneMinder/zmNinjaNg/releases/tag/zmNinjaNg-2.11.0' },
  // No compare block: the camera comparison segment (compare-schema.ts) lists its tools by name and does not include zmNinjaNg.
  verdict: 'For ZoneMinder owners who want one client for phone and desktop and an assistant that can run on their own hardware; it needs a separate ZoneMinder server and the iPhone app is paid.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/ZoneMinder/zmNinjaNg/releases/tag/zmNinjaNg-2.11.0',
}
