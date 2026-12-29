// Local AI App Directory — SeparateVocals (layer: audio; browser-based vocal remover and stem splitter, local "Standard" mode + optional cloud "Enhanced HD")
// Added 2026-12-29 from the owner's link. No maker outreach — independent PromptQuorum entry; no founder badge; not hands-on tested.
// Facts read 2026-12-29 from separatevocals.com (home incl. #how-it-works and technical specs, /pricing, /privacy, /terms, /about, /changelog); a first read the same day was re-checked against the raw pages.
// Last upstream update: 2026-12-17 (changelog v1.5, "Upgraded Enhanced HD cloud neural engine") -> NOT stale (12 days old on 2026-12-29).
// Local claim (home, privacy, terms): Standard mode "runs 100% locally in your browser", "We do not upload, inspect, log, or store copies of songs processed in Standard mode".
//   Desktop browsers with WebGPU run Kim Vocal 2 (MDX-Net ONNX); mobile and non-WebGPU browsers use a 2048-point STFT spectral separation via the Web Audio API (privacy, terms) — not a neural model.
//   Enhanced HD is optional cloud processing ("cloud Demucs htdemucs"; uploads encrypted in transit, deleted after 7 days, finished stems after 30 days) -> locality 'hybrid'.
// Prices (USD, /pricing, read 2026-12-29): Standard free up to 5 min (unlimited length with a subscription); Weekly $4.90/week (regular $5.90) with 120 Enhanced HD min; Monthly $14.99/month (regular $19.90) with 500 Enhanced HD min; Pay As You Go packs $4.90 / $9.90 / $19.90 (60 / 180 / 500 min).
// Platforms: web app only ("Windows, macOS, Linux, iPhone (Safari), and Android (Chrome) — no software or app install"); no downloadable app, no open-source statement, no repository found.
// Maker / HQ: NOT stated. About page: "an independent web audio tool"; privacy, terms and about name no company, address or country; contact is support@separatevocals.com only -> hqCountry left UNSET (owner to decide).
// Not checked: network traffic, separation quality, speed, the maker's MUSDB18 benchmark numbers. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'separatevocals',
  name: 'SeparateVocals',
  categories: ['stem-separation-cleanup', 'music-audio'],
  interfaces: ['web'],
  locality: 'hybrid', // Standard mode runs in the browser (maker: zero uploads); Enhanced HD is an optional cloud service on the maker's servers
  platforms: ['web'], // runs in Chrome, Safari, etc. on Windows, macOS, Linux, iPhone and Android; no installer or app
  worksWith: null,
  engine: 'builtin',
  license: 'Proprietary (no source repository found)', // no open-source statement and no repository on any page read
  price: 'freemium', // free Standard mode up to 5 min and a free 30-second preview; subscriptions and minute packs for longer tracks and Enhanced HD
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // none stated; WebGPU desktop browsers get the neural model, others the lighter fallback
  stars: null, // no public source repository
  addedDate: '2026-12-29',
  status: 'listed',
  uses: ['audio'],
  url: 'separatevocals.com',
  storeLinks: {
    web: 'https://separatevocals.com',
  },
  installEffort: 'hosted',
  installEvidence: 'separatevocals.com/ is a web app; the maker\'s homepage says it runs "with no software or app install" on Windows, macOS, Linux, iPhone (Safari) and Android (Chrome); no installer, store listing or repository found; checked 2026-12-29',
  tagline: {
    en: 'Browser-based vocal remover and stem splitter: free tracks up to 5 minutes are processed in your own browser tab with no upload, and an optional paid cloud mode adds 4 stems',
    de: 'Browserbasierter Vokalentferner und Stem-Splitter: kostenlose Titel bis 5 Minuten werden ohne Upload in Ihrem eigenen Browser-Tab verarbeitet, ein optionaler kostenpflichtiger Cloud-Modus bietet 4 Stems',
    fr: 'Suppresseur de voix et séparateur de pistes dans le navigateur : les titres gratuits jusqu’à 5 minutes sont traités dans votre onglet sans envoi, et un mode cloud payant en option ajoute 4 pistes',
    es: 'Eliminador de voz y separador de pistas en el navegador: las canciones gratis de hasta 5 minutos se procesan en tu propia pestaña sin subirlas, y un modo en la nube de pago opcional añade 4 pistas',
    pt: 'Removedor de voz e separador de faixas no navegador: músicas gratuitas de até 5 minutos são processadas na sua própria aba sem upload, e um modo na nuvem pago e opcional adiciona 4 faixas',
    ja: 'ブラウザで使うボーカル除去・ステム分離ツール。5分までの曲は無料で、アップロードせず自分のブラウザのタブ内で処理。有料のクラウドモードを選ぶと4ステムにも対応',
    zh: '基于浏览器的人声消除与分轨工具：5 分钟以内的歌曲可免费在你自己的浏览器标签页中处理、无需上传；可选的付费云端模式支持 4 轨分离',
    ar: 'أداة في المتصفح لإزالة الغناء وفصل المسارات: تُعالَج الأغاني المجانية حتى 5 دقائق داخل علامة تبويب متصفحك دون رفعها، ويضيف وضع سحابي مدفوع اختياري 4 مسارات',
    ko: '브라우저에서 쓰는 보컬 제거·스템 분리 도구. 5분까지의 곡은 무료이며 업로드 없이 내 브라우저 탭에서 처리하고, 선택형 유료 클라우드 모드는 4스템을 지원합니다',
  },
  reviewSlug: 'separatevocals-review',
  pqReview: {
    date: '2026-12-29',
    version: '1.5',
    versionSourceUrl: 'https://separatevocals.com/changelog',
  },
  // Comparison attributes from the maker's pages, read 2026-12-29 (a missing key = not stated, never false):
  // home "no desktop installer or mobile app required" -> desktopApp / mobileApp false; it separates existing recordings, it does not generate music.
  compare: { desktopApp: false, mobileApp: false, musicGeneration: false },
  verdict: 'Best for musicians, singers and video makers who want a quick vocal remover or karaoke track from a file on their own device with nothing to install, and who accept a web app from a maker who names no company or country; limited by the 5-minute free cap, a lighter spectral fallback on phones, and 4-stem splitting that needs the paid cloud mode, with separation quality that PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-29',
  lastUpstreamUpdate: '2026-12-17', // maker changelog: v1.5 dated 2026-12-17; read 2026-12-29
  lastUpstreamUpdateSource: 'https://separatevocals.com/changelog',
}
