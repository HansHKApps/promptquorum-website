// Local AI App Directory — Scanly (layer: Android document scanner and PDF editor with on-device OCR)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from github.com/Azyrn/Scanly (README, NOTICE, LICENSE, release 3.6.8, app/build.gradle.kts, AndroidManifest.xml, commits).
// scanlyocr.com and the Google Play listing could not be read (HTTP 403 / page not returned to automated fetch); no workaround attempted.
// LOCALITY = hybrid: README says offline OCR, scanner, barcodes and PDF tools run on the phone; AI Scan and Audio to Text need sign-in and use Scanly's hosted API.
// PRICE = freemium: README says AI features start with free credits; no prices stated, Play price not read. Build file wires a Google AdMob rewarded-ad unit (test IDs in repo).
// HQ: none. Privacy policy (scanlyocr.com/privacy) and site not readable, README names only the developer Azyrn.
// Last upstream update: 2026-12-24 (release 3.6.8 and commits) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'scanly',
  name: 'Scanly',
  categories: ['ocr-document-parsing'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['android'],
  worksWith: null,
  engine: 'builtin', // README: on-device OCR with PaddleOCR PP-OCRv6 models on ONNX Runtime, ML Kit as second engine
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // minSdk 24 (Android 7.0) in app/build.gradle.kts; no RAM figure published
  stars: 109,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'scanlyocr.com',
  storeLinks: {
    web: 'https://scanlyocr.com',
    github: 'https://github.com/Azyrn/Scanly',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.skeler.scanely',
  },
  installEffort: 'installer',
  installOn: ['android'],
  installEvidence: 'Checked 2026-12-25: README links the Google Play listing (com.skeler.scanely) and GitHub release 3.6.8 ships Scanly-3.6.8.apk (about 220 MB); no terminal step.',
  tagline: {
    en: 'Android scanner and PDF editor with offline text recognition; AI Scan and Audio to Text need a sign-in and a hosted service',
    de: 'Android-Scanner und PDF-Editor mit Offline-Texterkennung; AI Scan und Audio to Text brauchen Anmeldung und Online-Dienst',
    fr: 'Scanner et éditeur de PDF Android avec reconnaissance de texte hors ligne ; AI Scan et Audio to Text exigent un compte et un service en ligne',
    ja: 'オフライン文字認識を備えたAndroid向けスキャナー兼PDFエディター。AI ScanとAudio to Textはサインインとオンラインサービスが必要',
    zh: '带离线文字识别的 Android 扫描与 PDF 编辑应用；AI Scan 和 Audio to Text 需要登录和在线服务',
    es: 'Escáner y editor de PDF para Android con reconocimiento de texto sin conexión; AI Scan y Audio to Text piden cuenta y servicio en línea',
    pt: 'Scanner e editor de PDF para Android com reconhecimento de texto offline; AI Scan e Audio to Text exigem conta e serviço online',
    ar: 'ماسح ضوئي ومحرر PDF لنظام Android مع تعرف على النص دون اتصال؛ تتطلب AI Scan وAudio to Text حساباً وخدمة عبر الإنترنت',
    ko: '오프라인 문자 인식을 갖춘 Android 스캐너 및 PDF 편집 앱. AI Scan과 Audio to Text는 로그인과 온라인 서비스 필요',
  },
  reviewSlug: 'scanly-review',
  pqReview: { date: '2026-12-25', version: '3.6.8', versionSourceUrl: 'https://github.com/Azyrn/Scanly/releases/tag/3.6.8' },
  // Comparison attribute from the README on 2026-12-25 ("Offline OCR: text recognition on the phone itself"); a missing key = not stated, never false.
  compare: { ocr: true },
  verdict: 'For Android users who want a phone scanner with offline text recognition and PDF tools and will read the policy before using the sign-in AI features.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/Azyrn/Scanly/releases/tag/3.6.8',
}
