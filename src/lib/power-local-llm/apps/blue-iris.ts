// Local AI App Directory — Blue Iris by Perspective Software LLC (Windows camera recorder with built-in AI)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against blueirissoftware.com (home, /updates/, news posts ?p=1035, ?p=1165, ?p=1186).
// Prices are vendor-billed USD: $99.95 full (up to 128 cameras), $39.95 LE (1 camera), maintenance $44.95/yr auto-renewing.
// The footer privacy-policy link returned 404; no impressum, so no HQ country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'blue-iris',
  name: 'Blue Iris',
  categories: ['security-cameras-nvr'],
  interfaces: ['desktop', 'web'], // Windows program with a built-in web server (UI3)
  locality: 'local', // recording and built-in AI run on the user's PC; remote access, alerts and hosted push-image storage can send data out
  platforms: ['win'], // no macOS/Linux build listed; phone apps are remote clients only
  worksWith: ['CodeProject AI', 'Blue Onyx'], // optional external AI servers named on the home page
  engine: 'both',
  license: 'Closed source',
  price: 'paid',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // minimum: newer Intel CPU, 8GB RAM, Windows 10 64-bit; Nvidia GPU optional
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'blueirissoftware.com',
  storeLinks: { web: 'https://blueirissoftware.com' },
  installEffort: 'installer',
  installEvidence: 'blueirissoftware.com "Download installer ~160 MB" (BlueIris.exe) and a 15-day evaluation; checked 2026-12-25',
  tagline: {
    en: 'Windows camera recorder for up to 128 cameras with built-in AI detection; paid license, one year of updates included',
    de: 'Windows-Kamerarekorder für bis zu 128 Kameras mit integrierter KI-Erkennung; kostenpflichtig, ein Jahr Updates inklusive',
    fr: 'Enregistreur Windows pour 128 caméras au plus avec détection IA intégrée ; payant, un an de mises à jour inclus',
    es: 'Grabador de cámaras para Windows, hasta 128, con detección por IA integrada; de pago, un año de actualizaciones',
    pt: 'Gravador de câmeras para Windows, até 128, com detecção por IA integrada; pago, um ano de atualizações',
    ja: '最大128台に対応し、AI検知を内蔵するWindows向けカメラ録画ソフト。有料で更新は1年分付属',
    zh: '支持最多 128 路摄像头、内置 AI 检测的 Windows 录像软件；付费授权，含一年更新',
    ar: 'مسجّل كاميرات لويندوز حتى 128 كاميرا بكشف ذكاء اصطناعي مدمج؛ مدفوع مع عام من التحديثات',
    ko: '최대 128대를 지원하고 AI 감지를 내장한 Windows 카메라 녹화기. 유료이며 업데이트 1년 포함',
  },
  reviewSlug: 'blue-iris-review',
  pqReview: { date: '2026-12-25', version: '6.1.9.5', versionSourceUrl: 'https://blueirissoftware.com/updates/' },
  compare: { objectDetection: true, recording: true }, // home page: built-in AI object detection (updates page) and JPEG/video recording
  verdict: 'Best for Windows users who want many cameras, recording and built-in AI detection in one paid program they will keep updated; limited by Windows-only support, one year of included maintenance, an unpublished official Android app and no privacy policy page found.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // version 6.1.9.5 on the updates page
  lastUpstreamUpdateSource: 'https://blueirissoftware.com/updates/',
}
