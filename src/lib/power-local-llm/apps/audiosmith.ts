// Local AI App Directory — AudioSmith (layer: native macOS app for Apple silicon; speech, voice-cloning, dubbing, transcription and music models run on the Mac through MLX).
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: audiosmith-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: actnow.dev/audiosmith (maker site), actnow.dev/audiosmith/changelog (0.5.4, Dec 20, 2026, stable), actnow.dev/download/audiosmith,
// actnow.dev/legal/privacy (last updated 2026-12-18), /legal/terms (2026-11-17), /legal/refunds, /press, github.com/hehehai/AudioSmith (README, GitHub API: licence AGPL-3.0,
// last push 2026-12-20, commit "release: 0.5.4", Releases list = prereleases only, latest v0.5.0-beta.7 of 2026-12-13 with DMG).
// WHAT: an open-source Mac voice studio (text to speech, voice design and cloning, stories, audiobooks, dubbing, transcription with speakers, dictation, voice isolation,
//   music generation) with a local MCP server and a local OpenAI-compatible API on 127.0.0.1:3901.
// LOCALITY = local: README and maker site say speech is made and recognised on the Mac, "the engine never connects to the network", works offline once models are downloaded.
//   Optional opt-in network paths: cloud writing/translation providers (DeepL, Google, Microsoft, cloud model) "only if you set one up", Twilio calls feature, link downloads (yt-dlp), daily update check.
// LICENCE: AGPL-3.0 for the app (versions up to 0.4.0-beta.1 were Apache-2.0). Model weights keep their own licences (OmniVoice CC BY-NC 4.0, non-commercial; others Apache-2.0 / MIT, Sortformer NVIDIA Open Model License, ACE Music Flash Community License).
// PRICE: free (maker site: "Free and open source (AGPL-3.0)"); the maker's other apps (Inboxly, Pik, Dicta) are paid, AudioSmith is not.
// VERSION: 0.5.4 (maker site and changelog, 2026-12-20). The README still calls the project a beta; GitHub Releases lists only prereleases (latest v0.5.0-beta.7).
// HQ FLAG: NOT set. The terms and refund policy name "ActionNow, LLC, the company behind ActNow"; no page read (privacy, terms, refunds, press, footer) gives an address, country or governing law.
// Stale warning is OFF (last upstream update 2026-12-20, two days before today).
// compare (text-to-speech segment, verified 2026-12-22 against README and maker site): voiceCloning true ("clones and designs voices"); apiServer true (OpenAI-compatible API on 127.0.0.1:3901/v1).
// Not set on purpose: languages (many models with different language sets; no single count), streaming (README: /ws/tts streams speech and one model streams, but not stated for the app as a whole), cpuUsable (Apple silicon GPU/MLX only).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'audiosmith',
  name: 'AudioSmith',
  categories: ['text-to-speech', 'voice-cloning', 'subtitles-dubbing', 'speech-to-text', 'music-audio'],
  interfaces: ['desktop'], // native macOS app (Go UI with a Swift/MLX engine); also exposes a local MCP server and an OpenAI-compatible local API
  locality: 'local', // the maker says speech is made and recognised on the Mac and the engine never connects to the network; cloud translation/writing providers and phone calls are opt-in
  platforms: ['mac'], // macOS 15 or later, Apple silicon (M1 or later) only
  worksWith: ['MLX', 'Qwen3-TTS', 'Qwen3-ASR', 'Kokoro', 'Chatterbox Turbo', 'Whisper', 'ACE-Step', 'Ollama', 'MCP', 'OpenAI-compatible API'],
  engine: 'builtin', // the app ships its own inference engine (Swift helper on mlx-audio-swift); models are downloaded in-app
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: false, variesByModel: true }, // README: 8 GB runs the Fast pack, 16 GB recommended, 24 GB for the Quality pack; Apple silicon unified memory
  stars: 291, // github.com/hehehai/AudioSmith, GitHub API 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'actnow.dev/audiosmith',
  storeLinks: {
    web: 'https://actnow.dev/audiosmith',
    github: 'https://github.com/hehehai/AudioSmith',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'On 2026-12-22 actnow.dev/audiosmith offered a free download (the download page asks for a free ActNow account) and the README says the DMG can also be taken from GitHub Releases without an account; the latest GitHub release (v0.5.0-beta.7, a prerelease) ships AudioSmith-0.5.0-beta.7-arm64.dmg. README: "Releases are signed with a Developer ID, notarized by Apple"; a setup wizard then suggests a model pack (1.3 GB to 17 GB of models).',
  tagline: {
    en: 'Free open-source Mac voice studio that, according to its maker, runs text to speech, voice cloning, dubbing, transcription and music models on the Mac',
    de: 'Kostenloses quelloffenes Mac-Sprachstudio, das laut Entwickler Text-zu-Sprache, Stimmklonen, Synchronisation, Transkription und Musikmodelle auf dem Mac ausführt',
    fr: 'Studio vocal open source et gratuit pour Mac qui, selon son auteur, exécute synthèse vocale, clonage de voix, doublage, transcription et musique sur le Mac',
    ja: 'Mac用の無料オープンソース音声スタジオ。開発元によると、音声合成、声のクローン、吹き替え、文字起こし、音楽生成のモデルをMac上で実行します',
    zh: '免费开源的 Mac 语音工作室；据开发者介绍，文字转语音、声音克隆、配音、转写和音乐生成模型都在 Mac 本机运行',
    es: 'Estudio de voz gratuito y de código abierto para Mac que, según su autor, ejecuta en el Mac la voz sintética, la clonación de voz, el doblaje, la transcripción y la música',
    pt: 'Estúdio de voz gratuito e de código aberto para Mac que, segundo o autor, executa no Mac texto para voz, clonagem de voz, dublagem, transcrição e música',
    ar: 'استوديو صوتي مجاني ومفتوح المصدر لنظام Mac يشغّل، بحسب مطوّره، نماذج تحويل النص إلى كلام واستنساخ الصوت والدبلجة والتفريغ النصي وتوليد الموسيقى على الجهاز نفسه',
    ko: '개발자에 따르면 음성 합성, 음성 복제, 더빙, 받아쓰기, 음악 생성 모델을 Mac에서 직접 실행하는 무료 오픈소스 Mac 음성 스튜디오',
  },
  reviewSlug: 'audiosmith-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.5.4',
    versionSourceUrl: 'https://actnow.dev/audiosmith/changelog',
  },
  // Comparison attributes (text-to-speech segment): each value read from the README and maker site on 2026-12-22; a missing key = not stated, never false.
  compare: { voiceCloning: true, apiServer: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-20', // maker changelog: 0.5.4 stable, Dec 20, 2026; GitHub API pushed_at 2026-12-20T07:12:54Z (commit "release: 0.5.4"), read 2026-12-22
  lastUpstreamUpdateSource: 'https://actnow.dev/audiosmith/changelog',
}
