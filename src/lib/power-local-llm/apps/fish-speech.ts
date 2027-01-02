// Local AI App Directory — Fish Speech (layer: tts)
// Added 2026-12-18. Facts from the GitHub repo (README, LICENSE, releases), the S2-Pro licence on Hugging Face, speech.fish.audio and fish.audio terms/plans, read 2026-12-18; no hands-on testing.
// Code and Drama 3: Fish Audio Community License. S2-Pro weights: Fish Audio Research License. HQ US: fish.audio terms (Delaware) and licence governing law.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fish-speech',
  name: 'Fish Speech',
  categories: ['voice-cloning', 'text-to-speech'],
  interfaces: ['library', 'web', 'cli'],
  exposesApi: true,
  locality: 'local',
  platforms: ['linux'], // install guide: Linux, WSL
  worksWith: null,
  engine: 'builtin',
  license: 'Fish Audio Community / Research',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: 24, cpuOnly: true, variesByModel: true }, // S2-Pro: 24 GB or CPU; Drama 3: 48 GB
  stars: 34218, // GitHub API, 2026-12-18
  addedDate: '2026-12-18',
  status: 'listed',
  uses: ['audio'],
  url: 'fish.audio',
  hqCountry: 'US',
  hqCountrySource: 'https://fish.audio/terms',
  storeLinks: { web: 'https://fish.audio', github: 'https://github.com/fishaudio/fish-speech' },
  installEffort: 'terminal-setup',
  installEvidence: 'speech.fish.audio/install: conda/uv/pip or Docker; no desktop installer found. checked 2026-12-18',
  lastUpstreamUpdate: '2026-10-29', // last main-branch commit; releases older (read 2027-01-01)
  lastUpstreamUpdateSource: 'https://github.com/fishaudio/fish-speech/commits/main',
  pqReview: { date: '2026-12-18', version: 'v3.0.0-beta', versionSourceUrl: 'https://github.com/fishaudio/fish-speech/releases' },
  compare: { voiceCloning: true },
  tagline: {"en":"Text-to-speech with voice cloning that runs on your own GPU; licence limits commercial use","de":"Text-to-Speech mit Voice Cloning auf eigener GPU; Lizenz beschränkt die kommerzielle Nutzung","fr":"Synthèse vocale avec clonage sur votre propre GPU ; licence limitant l’usage commercial","ja":"自分のGPUで動く音声クローン対応の音声合成。商用利用はライセンスで制限","zh":"在自有GPU上运行、支持语音克隆的文字转语音；许可证限制商业使用","es":"Texto a voz con clonación en tu propia GPU; la licencia limita el uso comercial","pt":"Texto para fala com clonagem de voz na sua própria GPU; a licença limita o uso comercial","ar":"تحويل النص إلى كلام مع استنساخ الصوت على معالجك الرسومي، وترخيص يقيّد الاستخدام التجاري","ko":"내 GPU에서 실행하는 음성 복제 지원 TTS. 상업적 이용은 라이선스로 제한"},
  reviewSlug: 'fish-speech-review',
  lastVerifiedDate: '2026-12-18',
}
