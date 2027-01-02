// Local AI App Directory — OATS by Ariso (open-source meeting recorder for macOS and Windows with a cloud default and a Local mode).
// Added 2027-01-01 (owner list). Not hands-on tested, no founder-review badge.
// Sources read 2027-01-01: ariso.ai/oats, ariso.ai/privacy, github.com/ariso-ai/oats (README, LICENSE, releases, commits, src/notesModels.ts, src/composables/useDiagnostics.ts).
// - locality hybrid: the DEFAULT backend is Ariso cloud (sign-in, audio streams to Ariso); Local backend runs recording, transcription, speaker labels and notes on the device.
// - The product page says "nothing goes to a third-party cloud"; Ariso is the vendor, so the default path is the vendor cloud. State both.
// - Release v0.31.0 (2026-12-31) assets are Windows only; the macOS DMG is served from the vendor r2.dev bucket. Windows is a release preview; README calls local Windows transcription internal QA.
// - Diagnostics (Sentry): opt-in, default off, inert in local mode (useDiagnostics.ts).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'oats',
  name: 'OATS',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['Parakeet', 'OpenAI', 'Gemini', 'Anthropic', 'Obsidian', 'Homebrew'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 115,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'ariso.ai/oats',
  storeLinks: { github: 'https://github.com/ariso-ai/oats', web: 'https://ariso.ai/oats' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: ariso.ai/oats links oats.dmg (macOS) and oats-windows-x86_64.exe (Windows beta); release v0.31.0 carries a Windows setup.exe and msi; README documents a Homebrew cask.',
  hqCountry: 'US',
  hqCountrySource: 'https://ariso.ai/privacy',
  tagline: {
    en: "Open-source menu bar meeting recorder for macOS and Windows: Ariso cloud by default, or a Local mode for transcription, speaker labels and notes",
    de: "Open-Source-Meetingrekorder für die Menüleiste unter macOS und Windows: standardmäßig Ariso-Cloud, oder ein lokaler Modus für Transkript, Sprecher und Notizen",
    fr: "Enregistreur de réunions open source pour macOS et Windows : cloud Ariso par défaut, ou un mode local pour la transcription, les intervenants et les notes",
    es: "Grabador de reuniones de código abierto para macOS y Windows: nube de Ariso por defecto, o un modo local para transcripción, hablantes y notas",
    pt: "Gravador de reuniões de código aberto para macOS e Windows: nuvem da Ariso por padrão, ou um modo local para transcrição, falantes e notas",
    ja: "macOSとWindows向けのオープンソース会議レコーダー。標準はArisoのクラウド、ローカルモードなら文字起こし・話者ラベル・議事録を端末内で処理",
    zh: "面向 macOS 和 Windows 的开源会议录音应用：默认使用 Ariso 云端，也可切换到本地模式完成转写、说话人标注和纪要",
    ko: "macOS·Windows용 오픈소스 회의 녹음 앱. 기본은 Ariso 클라우드이며, 로컬 모드에서는 전사·화자 구분·회의록을 기기에서 처리합니다",
    ar: "مسجّل اجتماعات مفتوح المصدر لنظامي macOS وويندوز: سحابة Ariso افتراضيًا، أو وضع محلي للتفريغ وتمييز المتحدثين والملاحظات",
  },
  compare: { realtime: true, speakerLabels: true },
  smallestLlm: { basis: 'smallest-named', model: 'Gemma 3 1B (QAT 4-bit)', paramSize: '1B', sourceUrl: 'https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts', readDate: '2027-01-01' },
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/ariso-ai/oats/commits/main',
  reviewSlug: 'oats-review',
  pqReview: { date: '2027-01-01', version: '0.31.0', versionSourceUrl: 'https://github.com/ariso-ai/oats/releases' },
  verdict: 'Best for macOS users who want open-source meeting notes and will switch to the Local mode for private calls; the default backend is the vendor cloud, Windows is a release preview, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-01',
}
