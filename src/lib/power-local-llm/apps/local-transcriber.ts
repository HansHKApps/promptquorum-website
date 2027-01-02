// Local AI App Directory — Local Transcriber (KOIYAL): open-source offline transcription and summaries (layer: speech to text)
// Added 2027-01-01. Facts read 2027-01-01 from koiyal.com and github.com/KOIYAL/local-transcriber (README, releases, app/summarizer.py). No hands-on test.
// HQ JP: KOIYAL Inc., Niigata (legal notice). Repository pushes after 2026-10-26 were dependency and CI updates, so the release date is used.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-transcriber',
  name: 'Local Transcriber',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['faster-whisper', 'llama.cpp', 'Apple Intelligence'],
  engine: 'builtin',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 7,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio'],
  url: 'koiyal.com/tools/local-transcriber',
  storeLinks: { web: 'https://koiyal.com/tools/local-transcriber', github: 'https://github.com/KOIYAL/local-transcriber' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: release 0.7.3 offers a Windows portable ZIP, an unsigned macOS DMG and a Linux test build.',
  hqCountry: 'JP',
  hqCountrySource: 'https://koiyal.com/footer/tokushoho',
  tagline: {
    en: 'Free open-source app that transcribes and summarises recordings on your computer, with a glossary for names',
    de: 'Kostenlose Open-Source-App, die Aufnahmen auf dem Rechner transkribiert und zusammenfasst, mit Namensglossar',
    fr: 'Application gratuite et open source qui transcrit et résume sur l’ordinateur, avec un glossaire des noms',
    ja: '固有名詞の用語集を備え、PC内で文字起こしと要約ができる無料のオープンソースアプリ',
    zh: '在电脑上转写并摘要录音、带人名术语表的免费开源应用',
    es: 'App gratuita y de código abierto que transcribe y resume en tu ordenador, con glosario de nombres',
    pt: 'App gratuito e de código aberto que transcreve e resume no computador, com glossário de nomes',
    ar: 'تطبيق مجاني مفتوح المصدر يفرّغ التسجيلات ويلخّصها على حاسوبك مع مسرد للأسماء',
    ko: '이름 용어집을 갖추고 컴퓨터에서 녹음을 전사·요약하는 무료 오픈소스 앱',
  },
  menuLanguages: { codes: ['ja', 'en'], sourceUrl: 'https://koiyal.com/tools/local-transcriber', readDate: '2027-01-01' },
  smallestLlm: { basis: 'smallest-named', model: 'Qwen3 0.6B', paramSize: '0.6B', sourceUrl: 'https://raw.githubusercontent.com/KOIYAL/modelshelf/main/crates/modelshelf/catalog/catalog.json', readDate: '2027-01-01' },
  compare: { realtime: false, speakerLabels: true, cpuUsable: true },
  reviewSlug: 'local-transcriber-review',
  pqReview: { date: '2027-01-01', version: '0.7.3', versionSourceUrl: 'https://github.com/KOIYAL/local-transcriber/releases' },
  verdict: 'Best for people who want free, open-source transcription with a term list and local summaries; limited by an unsigned Mac build, a Linux test build, experimental speaker labels and local summaries that trim the middle of very long transcripts, and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-10-26',
  lastUpstreamUpdateSource: 'https://github.com/KOIYAL/local-transcriber/releases',
}
