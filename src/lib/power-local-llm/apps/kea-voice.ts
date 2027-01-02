// Local AI App Directory — Kea Voice (ELYSAI): meeting transcription and minutes on your own computer (layer: meeting notes)
// Added 2027-01-01. Facts read 2027-01-01 from elysai.io/keavoice (ja, en), the privacy policy and elysai-hub/keavoice-releases. No hands-on test.
// HQ JP: ELYSAI Co., Ltd., Katsushika, Tokyo (privacy policy).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kea-voice',
  name: 'Kea Voice',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['Whisper', 'Qwen'],
  engine: 'builtin',
  license: 'Proprietary',
  price: 'freemium', // personal use free up to 45 minutes per meeting; business licence after a 30-day trial
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio'],
  url: 'www.elysai.io/keavoice',
  storeLinks: { web: 'https://www.elysai.io/keavoice/en', github: 'https://github.com/elysai-hub/keavoice-releases' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: the release 0.4.1 offers KeaVoice.dmg (notarised, Apple silicon) and KeaVoice-Setup.exe (signed, Windows x64).',
  hqCountry: 'JP',
  hqCountrySource: 'https://www.elysai.io/en/privacy',
  tagline: {
    en: 'Records and transcribes meetings on your computer and writes Japanese minutes you can check against the audio',
    de: 'Nimmt Besprechungen auf dem Rechner auf, transkribiert sie und schreibt japanische Protokolle mit Sprung zur Tonstelle',
    fr: 'Enregistre et transcrit vos réunions sur l’ordinateur et rédige des comptes rendus en japonais vérifiables à l’audio',
    ja: '会議をPC内で録音・文字起こしし、音声で確かめられる日本語の議事録を作成します',
    zh: '在电脑上录制并转写会议，生成可对照录音核验的日语纪要',
    es: 'Graba y transcribe reuniones en tu ordenador y redacta actas en japonés que puedes contrastar con el audio',
    pt: 'Grava e transcreve reuniões no computador e escreve atas em japonês que podem ser conferidas no áudio',
    ar: 'يسجّل الاجتماعات ويفرّغها على حاسوبك ويكتب محاضر باليابانية يمكن مطابقتها بالصوت',
    ko: '회의를 컴퓨터에서 녹음·전사하고, 원음으로 확인할 수 있는 일본어 회의록을 작성합니다',
  },
  menuLanguages: { codes: ['ja', 'en', 'vi'], sourceUrl: 'https://www.elysai.io/keavoice/en', readDate: '2027-01-01' },
  processingLanguages: [{ kind: 'speech', codes: ['ja', 'en', 'vi'], sourceUrl: 'https://www.elysai.io/keavoice/en', readDate: '2027-01-01' }],
  smallestLlm: { basis: 'not-stated', sourceUrl: 'https://www.elysai.io/keavoice/en', readDate: '2027-01-01' },
  compare: { languages: 3, realtime: false, speakerLabels: true },
  reviewSlug: 'kea-voice-review',
  pqReview: { date: '2027-01-01', version: '0.4.1', versionSourceUrl: 'https://github.com/elysai-hub/keavoice-releases/releases' },
  verdict: 'Best for Japanese-language meetings where the minutes must be checked against the recording without uploading it; limited by Japanese-only minutes, 16 GB RAM for minutes, a 45-minute cap on free personal use and closed source, and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-10',
  lastUpstreamUpdateSource: 'https://github.com/elysai-hub/keavoice-releases/releases',
}
