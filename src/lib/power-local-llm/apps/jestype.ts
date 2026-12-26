// Local AI App Directory — JesType (Bonjes): offline dictation app for Mac and Windows.
// Added 2026-12-25 from the owner's list; not hands-on tested. Review: jestype-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: jestype.com home, /download, /docs, /terms, /privacy, /fact-sheet, /llms.txt; GitHub releases of NadiemElSherif/jestype-releases (v0.1.12, 2026-10-02).
// Speech recognition (Parakeet V3 / Moonshine, ONNX Runtime on CPU) runs on the device; internet only for model download, license checks and updates; AI cleanup is optional and off by default.
// HQ: Bonjes, sole proprietorship registered in the Netherlands, address Leiden (terms + privacy policy) -> NL.
// Last upstream update: 2026-10-02 (GitHub release v0.1.12) -> NOT stale (under 3 months on 2026-12-25).
// Prices are EUR as billed by the vendor: Personal 14.95 (1 device), Pro 34.95 (3), Team 49.95 (6), one time; 48-hour trial. Terms say 12 months of free updates, homepage says lifetime updates.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'jestype',
  name: 'JesType',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin', // ships its own Parakeet V3 and Moonshine speech models (downloaded during setup)
  license: 'Proprietary (closed source)',
  price: 'paid', // one-time purchase, 48-hour trial (jestype.com, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // recognition runs on the CPU through ONNX Runtime; Apple Silicon Macs only; no RAM minimum stated (default model about 1.1 GB memory)
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'jestype.com',
  storeLinks: { web: 'https://jestype.com', github: 'https://github.com/NadiemElSherif/jestype-releases' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: jestype.com/download offers JesType-0.1.12.dmg (12.9 MB, signed and notarized per the release notes) and the GitHub release v0.1.12 also lists jestype_0.1.12_x64-setup.exe for Windows (unsigned per the release notes); files not downloaded',
  hqCountry: 'NL',
  hqCountrySource: 'https://jestype.com/terms/',
  tagline: {
    en: 'Offline dictation app for Mac (Apple Silicon) and Windows that runs Parakeet or Moonshine speech models on the device; one-time price, 48-hour trial',
    de: 'Offline-Diktat-App für Mac (Apple Silicon) und Windows mit Parakeet- oder Moonshine-Sprachmodellen auf dem Gerät; Einmalpreis, 48 Stunden Testphase',
    fr: 'Appli de dictée hors ligne pour Mac (Apple Silicon) et Windows qui exécute les modèles vocaux Parakeet ou Moonshine sur l’appareil ; prix unique, essai de 48 heures',
    ja: 'Parakeet・Moonshineの音声モデルを端末上で動かす、Mac（Apple Silicon）・Windows向けのオフライン音声入力アプリ。買い切り、48時間の試用あり',
    zh: '适用于 Mac（Apple Silicon）和 Windows 的离线听写应用，在设备上运行 Parakeet 或 Moonshine 语音模型；一次性买断，可试用 48 小时',
    es: 'App de dictado sin conexión para Mac (Apple Silicon) y Windows que ejecuta los modelos de voz Parakeet o Moonshine en el dispositivo; pago único y prueba de 48 horas',
    pt: 'App de ditado offline para Mac (Apple Silicon) e Windows que roda os modelos de voz Parakeet ou Moonshine no dispositivo; preço único e teste de 48 horas',
    ar: 'تطبيق إملاء دون اتصال لنظامي Mac (Apple Silicon) وWindows يشغّل نماذج الكلام Parakeet أو Moonshine على الجهاز؛ سعر لمرة واحدة وتجربة لمدة 48 ساعة',
    ko: 'Parakeet·Moonshine 음성 모델을 기기에서 실행하는 Mac(Apple Silicon)·Windows용 오프라인 받아쓰기 앱. 1회 구매, 48시간 체험',
  },
  reviewSlug: 'jestype-review',
  pqReview: { date: '2026-12-25', version: '0.1.12', versionSourceUrl: 'https://github.com/NadiemElSherif/jestype-releases/releases/tag/v0.1.12' },
  verdict: 'Best for Apple Silicon Mac and Windows users who want offline dictation at a one-time price and will check the update terms first; limited by a homepage that lists lifetime updates while the Terms say 12 months, an unsigned Windows installer, closed source and accuracy that PromptQuorum did not test.',
  compare: { languages: 25, realtime: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-02',
  lastUpstreamUpdateSource: 'https://github.com/NadiemElSherif/jestype-releases/releases/tag/v0.1.12',
}
