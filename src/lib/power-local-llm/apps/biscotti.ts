// Local AI App Directory — Biscotti (layer: macOS meeting recorder with on-device transcription and summaries)
// Added 2026-12-25 (intake round 24). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: biscottiapp.com (robots.txt has comments only, home page, FAQ),
// the scosman/Biscotti GitHub repository (README, LICENSE.md = PolyForm Perimeter 1.0.1, release v1.2.0 published 2026-12-14, open issues).
// HQ: site names "Steve", license notice names Steve Cosman; no company, address or country, no privacy policy page -> no flag.
// Last upstream update: v1.2.0 release 2026-12-14 (12 days before 2026-12-26) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'biscotti',
  name: 'Biscotti',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // maker says transcription, speaker ID and summaries run on the Mac and it works offline after models are downloaded
  platforms: ['mac'],
  worksWith: ['Obsidian', 'Bear', 'Apple Notes', 'MCP'],
  engine: 'builtin', // FluidAudio, WhisperKit, Apple Speech, SpeakerKit and llama.cpp inside the app
  license: 'PolyForm Perimeter 1.0.1', // source available with a noncompete clause (LICENSE.md)
  price: 'free', // site: no account, no subscription, no upsell; read 2026-12-26
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null, variesByModel: true }, // Apple Silicon M1+ and macOS 15+ required; 16 GB RAM recommended by the maker
  stars: 661, // GitHub API 2026-12-26 (tile only; never typed into the article)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'biscottiapp.com',
  storeLinks: {
    web: 'https://biscottiapp.com',
    github: 'https://github.com/scosman/Biscotti',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: GitHub Releases v1.2.0 ships Biscotti.dmg (about 31 MB); the README also lists brew install biscotti; models are downloaded after install',
  installOn: ['mac'],
  tagline: {
    en: 'Free Mac meeting recorder with on-device transcription, speaker labels and summaries; needs Apple Silicon and macOS 15, and its license bars competing products',
    de: 'Kostenloser Mac-Meeting-Recorder mit Transkription, Sprecherlabels und Zusammenfassungen auf dem Gerät; braucht Apple Silicon und macOS 15, die Lizenz verbietet Konkurrenzprodukte',
    fr: "Enregistreur de réunions Mac gratuit avec transcription, étiquettes d'intervenants et résumés sur l'appareil ; exige Apple Silicon et macOS 15, et sa licence interdit les produits concurrents",
    ja: 'Mac向けの無料会議レコーダー。文字起こし、話者ラベル、要約を端末内で行う。Apple SiliconとmacOS 15が必要で、ライセンスは競合製品の提供を禁じる',
    zh: '免费的 Mac 会议录音应用，在设备上完成转写、说话人标注和摘要；需要 Apple Silicon 和 macOS 15，许可证禁止提供竞争产品',
    es: 'Grabadora de reuniones gratuita para Mac con transcripción, etiquetas de hablante y resúmenes en el dispositivo; exige Apple Silicon y macOS 15, y su licencia prohíbe productos competidores',
    pt: 'Gravador de reuniões grátis para Mac com transcrição, rótulos de falantes e resumos no dispositivo; exige Apple Silicon e macOS 15, e a licença proíbe produtos concorrentes',
    ar: 'مسجّل اجتماعات مجاني لنظام Mac ينسخ الصوت ويحدد المتحدثين ويلخّص على الجهاز؛ يحتاج Apple Silicon وmacOS 15، وترخيصه يمنع تقديم منتجات منافسة',
    ko: 'Mac용 무료 회의 녹음 앱으로 기기 안에서 받아쓰기, 화자 구분, 요약을 처리함. Apple Silicon과 macOS 15가 필요하고 라이선스가 경쟁 제품 제공을 금지함',
  },
  compare: { speakerLabels: true, },
  reviewSlug: 'biscotti-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.2.0',
    versionSourceUrl: 'https://github.com/scosman/Biscotti/releases/tag/v1.2.0',
  },
  verdict: 'Best for Apple Silicon Mac users on macOS 15 or later who want a free meeting recorder with on-device transcripts and summaries; limited by a noncompete license, no Windows, Linux or Intel Mac build, open crash and permission issues and accuracy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-14', // v1.2.0 release published 2026-12-14, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/scosman/Biscotti/releases/tag/v1.2.0',
}
