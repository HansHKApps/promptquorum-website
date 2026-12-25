// Local AI App Directory — Dictivo (push-to-dictate for macOS and Windows, local or optional cloud engine)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against dictivo.app (home, /changelog/, /privacy/, /terms/, /security/, /docs/*, /downloads.json).
// Prices vendor-billed USD: Dictivo Local $49 once (12 months of updates, renewal $24/yr), Cloud Fast $8.99/month.
// HQ: terms say "developed and operated from Germany"; there is no impressum page (404).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dictivo',
  name: 'Dictivo',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // Local mode transcribes on device; optional Cloud Fast uploads selected recordings
  platforms: ['mac', 'win'], // universal DMG; Windows x64 only, no ARM build
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source', // no public repository listed on the official site
  price: 'freemium', // free Tiny tier; $49 one-time Local; $8.99/month Cloud Fast
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // no RAM minimum set; CPU on Intel Macs, Vulkan or CPU on Windows
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'dictivo.app',
  storeLinks: { web: 'https://dictivo.app' },
  installEffort: 'installer',
  installEvidence: 'dictivo.app/downloads.json lists Dictivo_0.3.62_universal.dmg, x64-setup.exe and MSI (Windows installers not Authenticode-signed per /docs/install-and-uninstall/); checked 2026-12-25',
  tagline: {
    en: 'Dictation for Mac and Windows with on-device speech recognition and an optional paid cloud mode; Windows installer unsigned',
    de: 'Diktat für Mac und Windows mit Spracherkennung auf dem Gerät und optionalem Cloud-Modus; Windows-Installer unsigniert',
    fr: 'Dictée pour Mac et Windows avec reconnaissance vocale sur l’appareil et mode cloud en option ; installateur Windows non signé',
    es: 'Dictado para Mac y Windows con reconocimiento de voz en el equipo y modo en la nube opcional; instalador de Windows sin firma',
    pt: 'Ditado para Mac e Windows com reconhecimento de voz no aparelho e modo em nuvem opcional; instalador Windows sem assinatura',
    ja: '端末内で音声認識するMac・Windows向け音声入力。有料クラウドは任意。Windows版インストーラーは未署名',
    zh: '在设备上识别语音的 Mac 与 Windows 听写应用，云端模式可选；Windows 安装包未签名',
    ar: 'إملاء لـ Mac وويندوز بتعرّف على الكلام على الجهاز ووضع سحابي اختياري؛ مثبّت ويندوز غير موقّع',
    ko: '기기에서 음성을 인식하는 Mac·Windows 받아쓰기. 클라우드 모드는 선택 사항이며 Windows 설치 파일은 미서명',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://dictivo.app/terms/',
  reviewSlug: 'dictivo-review',
  pqReview: { date: '2026-12-25', version: '0.3.62', versionSourceUrl: 'https://dictivo.app/changelog/' },
  compare: { languages: 11, cpuUsable: true }, // /docs/models-and-languages/: 11 dictation languages; /about/: Intel Macs on CPU, Windows on Vulkan or CPU
  verdict: 'Best for Mac and Windows users who want local dictation for a one-time fee and accept closed source; limited by an unsigned Windows installer, install and trial reports sent regardless of the statistics setting, and 12 months of included updates.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18', // v0.3.62 in the official changelog
  lastUpstreamUpdateSource: 'https://dictivo.app/changelog/',
}
