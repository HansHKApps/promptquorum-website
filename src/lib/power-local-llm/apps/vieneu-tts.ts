// Local AI App Directory — VieNeu-TTS (layer: on-device text-to-speech with voice cloning)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against vieneu.io (llms.txt, privacy policy, terms, download page, footer),
// github.com/pnnbao97/VieNeu-TTS (README, LICENSE, releases, source) and huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo.
// Open repository = v3 Turbo (local). v4 is proprietary and cloud-only. The Windows desktop app is freemium.
// Last upstream update: 2026-12-23 (release v3.9.1) -> NOT stale. 2026-12-25 commit is README only (not counted).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vieneu-tts',
  name: 'VieNeu-TTS',
  categories: ['text-to-speech', 'voice-cloning'],
  interfaces: ['desktop', 'web', 'library'],
  locality: 'local', // open v3 SDK and desktop app; the separate v4 web app/API is cloud
  platforms: ['win', 'mac', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0', // repository and v3 Turbo model; v4 is proprietary
  price: 'freemium', // open package free; desktop app unlocks all voices and features with a paid licence
  hardware: null,
  stars: 4000,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'vieneu.io',
  storeLinks: {
    web: 'https://www.vieneu.io/',
    github: 'https://github.com/pnnbao97/VieNeu-TTS',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Windows installer VieNeu_0.19.8_x64-setup.exe (release app-v0.19.8, vieneu.io download page); macOS and Linux use the Python package (pip install vieneu / uv sync); checked 2026-12-25',
  tagline: {
    en: 'Apache-2.0 Vietnamese and English text-to-speech with voice cloning; the open v3 model runs locally, the newer v4 is cloud-only',
    de: 'Sprachsynthese für Vietnamesisch und Englisch mit Stimmklonen unter Apache-2.0; v3 läuft lokal, das neuere v4 nur in der Cloud',
    fr: 'Synthèse vocale vietnamienne et anglaise avec clonage sous Apache-2.0 ; la v3 tourne en local, la v4 uniquement en cloud',
    es: 'Texto a voz en vietnamita e inglés con clonación bajo Apache-2.0; la v3 abierta funciona en local y la v4 solo en la nube',
    pt: 'Texto para voz em vietnamita e inglês com clonagem sob Apache-2.0; o v3 aberto roda localmente e o v4 só na nuvem',
    ja: '声の複製に対応するApache-2.0のベトナム語・英語音声合成。公開版v3はローカル、新しいv4はクラウド限定',
    zh: 'Apache-2.0 越南语和英语语音合成，支持声音克隆；公开的 v3 本地运行，新版 v4 仅限云端',
    ar: 'تحويل النص إلى كلام بالفيتنامية والإنجليزية مع استنساخ برخصة Apache-2.0؛ v3 محلي وv4 سحابي فقط',
    ko: '음성 복제를 지원하는 Apache-2.0 베트남어·영어 음성 합성. 공개 v3는 로컬, 새 v4는 클라우드 전용',
  },
  reviewSlug: 'vieneu-tts-review',
  pqReview: {
    date: '2026-12-25',
    version: '3.9.1',
    versionSourceUrl: 'https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1',
  },
  compare: {
    languages: 2,
    voiceCloning: true,
    streaming: true,
    cpuUsable: true,
    apiServer: true,
  },
  verdict: 'Best for people who need Vietnamese speech on their own hardware; limited by two languages and by the newer v4 model being proprietary and cloud-only.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/pnnbao97/VieNeu-TTS/releases/tag/v3.9.1',
  hqCountry: 'VN', // site footer operator: Darkly Technologies Company Limited, Ho Chi Minh City; terms under Vietnamese law (privacy policy and terms read)
  hqCountrySource: 'https://www.vieneu.io/#/legal/privacy',
}
