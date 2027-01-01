// Local AI App Directory — Fully Local Transcribe / 完全ローカル文字起こし (Hoshimono Design): offline transcription for Windows (layer: speech to text)
// Added 2027-01-01. Facts read 2027-01-01 from fullylocaltranscribe.com (ja, en, download, pricing, news, privacy, legal). No hands-on test.
// HQ JP: Hoshimono Design, Minato, Tokyo (legal notice). Japanese and English pages state different licence terms.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fully-local-transcribe',
  name: 'Fully Local Transcribe',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['win'],
  worksWith: ['Whisper', 'Gemma'],
  engine: 'builtin',
  license: 'Proprietary',
  price: 'freemium', // terms differ between the Japanese (private use free) and English (business licences) pages
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio'],
  url: 'fullylocaltranscribe.com',
  storeLinks: { web: 'https://fullylocaltranscribe.com/en/' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: fullylocaltranscribe.com/download.html offers a ZIP that is unzipped and started without installation, and a Microsoft Store listing.',
  hqCountry: 'JP',
  hqCountrySource: 'https://fullylocaltranscribe.com/legal.html',
  tagline: {
    en: 'Windows app that transcribes recordings in ten languages on the PC, starting from an unzipped folder',
    de: 'Windows-App, die Aufnahmen in zehn Sprachen auf dem PC transkribiert und aus einem entpackten Ordner startet',
    fr: 'Application Windows qui transcrit en dix langues sur le PC et se lance depuis un dossier décompressé',
    ja: '展開したフォルダから起動し、10言語の録音をPC内で文字起こしするWindowsアプリ',
    zh: '从解压文件夹直接启动、在电脑上转写十种语言录音的 Windows 应用',
    es: 'App para Windows que transcribe en diez idiomas en el PC y se abre desde una carpeta descomprimida',
    pt: 'App para Windows que transcreve em dez idiomas no PC e abre a partir de uma pasta extraída',
    ar: 'تطبيق Windows يفرّغ التسجيلات بعشر لغات على الحاسوب ويعمل من مجلد بعد فك ضغطه',
    ko: '압축을 푼 폴더에서 실행해 10개 언어 녹음을 PC에서 전사하는 Windows 앱',
  },
  menuLanguages: { codes: ['ja', 'en'], sourceUrl: 'https://fullylocaltranscribe.com/', readDate: '2027-01-01' },
  processingLanguages: [{ kind: 'speech', codes: ['ja', 'en', 'ko', 'zh', 'no', 'da', 'sv', 'de', 'fr', 'es'], sourceUrl: 'https://fullylocaltranscribe.com/en/', readDate: '2027-01-01' }],
  smallestLlm: { basis: 'smallest-named', model: 'Gemma 4 E2B', memoryNeed: '8 GB RAM', sourceUrl: 'https://fullylocaltranscribe.com/local-ai-summary-guide.html', readDate: '2027-01-01' },
  compare: { languages: 10, realtime: false, speakerLabels: true, cpuUsable: true },
  reviewSlug: 'fully-local-transcribe-review',
  pqReview: { date: '2027-01-01', version: '5.4.0', versionSourceUrl: 'https://fullylocaltranscribe.com/news.html' },
  verdict: 'Best for Windows PCs where local transcription has to run without installing software or owning a GPU; limited to Windows, one detected language per file, licence terms that differ by user and region, and closed source, and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://fullylocaltranscribe.com/news.html',
}
