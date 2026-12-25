// Local AI App Directory — OhMyShot (macOS screenshot, recording and on-device OCR app). Added 2026-12-25, independent entry, no founder badge.
// Facts and sources: docs/name-search-facts/ohmyshot.md. Not installed or tested by PromptQuorum. No HQ flag: no primary source states a country.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ohmyshot',
  name: 'OhMyShot',
  categories: ['ocr-document-parsing'],
  interfaces: ['desktop'],
  locality: 'local', // captures and OCR on device; cloud OCR with own key is opt-in; usage counts on by default
  platforms: ['mac'],
  worksWith: ['Apple Vision', 'PaddleOCR', 'Apple Translation'],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // Apple silicon; no RAM minimum stated (table pack uses about 2.6 GB while reading)
  stars: 967, // GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'image'],
  url: 'ohmyshot.org',
  storeLinks: { web: 'https://www.ohmyshot.org', github: 'https://github.com/MMFoundation/OhMyShot' },
  installEffort: 'installer',
  installEvidence: 'ohmyshot.org/download and GitHub release v0.12.1 ship OhMyShot-0.12.1.dmg (signed and notarized per the install guide); checked 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Free open-source Mac screenshot and recording app with on-device OCR; release builds send daily usage counts unless switched off',
    de: 'Kostenlose quelloffene Mac-App für Screenshots und Aufnahmen mit lokaler OCR; Release-Versionen senden täglich Nutzungszahlen, bis man es abschaltet',
    fr: "App Mac gratuite et open source de capture avec OCR local ; les versions publiées envoient des compteurs d'usage sauf désactivation",
    ja: '端末内OCR付きの無料オープンソースMac用キャプチャアプリ。配布版は利用回数の送信が初期状態でオン',
    zh: '带本机 OCR 的免费开源 Mac 截图录屏应用；发布版默认发送每日使用次数',
    es: 'App gratuita y de código abierto de capturas para Mac con OCR local; las versiones publicadas envían recuentos de uso salvo que se desactive',
    pt: 'App grátis e de código aberto de capturas para Mac com OCR local; as versões publicadas enviam contagens de uso até serem desativadas',
    ar: 'تطبيق Mac مجاني مفتوح المصدر للقطات مع قراءة النص على الجهاز؛ ترسل إصداراته أعداد الاستخدام ما لم تُوقَف',
    ko: '기기 내 OCR을 갖춘 무료 오픈 소스 Mac 캡처 앱. 배포판은 사용 횟수 전송이 기본으로 켜져 있음',
  },
  compare: { inputFormats: 'Screen captures, images', outputFormats: ['CSV', 'TSV', 'LaTeX'], ocr: true, tableExtraction: true },
  reviewSlug: 'ohmyshot-review',
  pqReview: { date: '2026-12-25', version: '0.12.1', versionSourceUrl: 'https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1' },
  verdict: 'For Apple silicon Mac users who want capture, recording and on-device OCR in one free app; decide about the usage reports, which are on by default, and check the macOS requirement, which the website and README state differently.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/MMFoundation/OhMyShot/commits/main',
}
