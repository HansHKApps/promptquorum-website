// Local AI App Directory — Vocal2Midi (layer: sung vocal to lyric-aligned MIDI / singing synthesis project)
// Added 2027-01-01 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-01 from github.com/Xiantaidu/Vocal2Midi (README, readme_macos.md, ACKNOWLEDGEMENTS.md, source, releases, issues).
// The website relaxation.eu.org/vocal2midi answered 403 to our request and was not read. No privacy policy or imprint found.
// Last upstream update: 2026-12-31 (commit on main) -> NOT stale. Latest release: 2.0.0 (2026-10-08, no assets).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vocal2midi',
  name: 'Vocal2Midi',
  categories: ['music-audio'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // models load from local folders; network only in setup/download scripts (source search)
  platforms: ['win', 'mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0', // code; bundled ffmpeg is LGPL, models carry their own terms
  price: 'free',
  hardware: null,
  stars: 243,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio'],
  url: 'relaxation.eu.org/vocal2midi',
  storeLinks: {
    web: 'https://relaxation.eu.org/vocal2midi',
    github: 'https://github.com/Xiantaidu/Vocal2Midi',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: pip install -r requirements.txt and model folders to fill; install.bat sets up Python on Windows; readme_macos.md builds llama.cpp; releases 2.0.0 and 1.0.0 have no assets; checked 2027-01-01',
  tagline: {
    en: "Free desktop tool that turns recorded singing into MIDI and singing synthesis projects with lyrics on the notes, on your own computer",
    de: "Kostenloses Desktop-Werkzeug, das Gesangsaufnahmen auf dem eigenen Rechner in MIDI und Gesangssynthese-Projekte mit Text auf den Noten umwandelt",
    fr: "Outil de bureau gratuit qui convertit un chant enregistré en MIDI et en projets de synthèse vocale, paroles sur les notes, sur votre ordinateur",
    es: "Herramienta gratuita que convierte en tu equipo una voz cantada grabada en MIDI y proyectos de síntesis de canto con la letra en las notas",
    pt: "Ferramenta gratuita que converte no seu computador um canto gravado em MIDI e projetos de síntese de canto com a letra nas notas",
    ja: "歌声の録音を、歌詞がノートに付いたMIDIや歌声合成プロジェクトに手元のパソコンで変換する無料のデスクトップツール",
    zh: "免费的桌面工具，在本机把演唱录音转成音符带歌词的 MIDI 和歌声合成工程",
    ar: "أداة مكتبية مجانية تحوّل الغناء المسجَّل على حاسوبك إلى MIDI ومشاريع غناء اصطناعي مع الكلمات على النغمات",
    ko: "녹음한 노래를 내 컴퓨터에서 가사가 음표에 붙은 MIDI와 가창 합성 프로젝트로 바꾸는 무료 데스크톱 도구",
  },
  reviewSlug: 'vocal2midi-review',
  pqReview: {
    date: '2027-01-01',
    version: '2.0.0',
    versionSourceUrl: 'https://github.com/Xiantaidu/Vocal2Midi/releases/tag/2.0.0',
  },
  verdict: 'Best for singing synthesis users who want a sung take as editable notes with lyrics on their own computer; limited by a developer-style setup and model folders you fill yourself.',
  compare: { desktopApp: true, midi: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/Xiantaidu/Vocal2Midi/commits/main',
  hqCountry: 'CN',
  hqCountrySource: 'https://github.com/Xiantaidu', // maintainer's own GitHub profile: Wuhan, China
}
