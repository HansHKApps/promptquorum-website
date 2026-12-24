// Local AI App Directory — open-wispr (layer: free MIT-licensed push-to-talk dictation for macOS on Apple Silicon, whisper.cpp with Metal, installed with Homebrew).
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: open-wispr-review. No maker outreach; no founder-review badge.
// Name: the maker writes "open-wispr" (lowercase, hyphen); the code and bundle are "OpenWispr". NOT the same project as OpenWhispr (OpenWhispr/openwhispr, slug openwhispr) or Wispr Flow.
// Sources read 2026-12-24: github.com/human37/open-wispr (README, MODELS.md, LICENSE MIT, llms.txt, scripts/install.sh, Formula/open-wispr.rb, GitHub API, Releases),
// open-wispr.com (home incl. FAQ and JSON-LD; the site's /privacy and /terms paths only return the home page, so there is no privacy policy, terms or imprint).
// Notes:
// - Local (maker statements, attributed in the review): README "Everything runs on-device. No audio or text ever leaves your machine"; Privacy section: no network requests except the Whisper model
//   download on first run and the VAD model if enabled; audio goes to a temp file that is deleted; maxRecordings (default 0) can keep up to 100 recent recordings locally. Installation uses the network (Homebrew, install script).
// - Platform: macOS 13+, Apple Silicon (M1 or later); the website FAQ says Intel Macs are not supported, while the repo's llms.txt still says "Apple Silicon and Intel" and "no menubar icon" (stale; README and site
//   describe a menu bar icon). The release asset is an arm64 bottle only. Review follows README/site FAQ.
// - Price/licence: free, MIT (LICENSE: Copyright (c) 2026 human37); optional tip via a Stripe link (README, site). Maker: Ammon Taylor (website footer "Ammon Taylor / MIT License"; GitHub user human37).
// - Release v0.49.0 published 2026-11-22; last push on main 2026-11-22 (commit b238aef). Repo created 2026-02-15 (GitHub API); 30 releases.
// - HQ: individual maker; no privacy policy/terms/imprint naming a country. GitHub profile shows a city and US state only (not a primary policy page) -> flag left unset (not clear). Report it.
// Last upstream update: 2026-11-22 (release v0.49.0 and last push) -> NOT stale (3-month rule: 32 days on 2026-12-24).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-wispr',
  name: 'open-wispr',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // maker statements (README, website FAQ): transcription with whisper.cpp on the Mac, no audio or text leaves the machine; model download and install use the network
  platforms: ['mac'],
  worksWith: ['Whisper', 'whisper.cpp', 'Homebrew'],
  engine: 'external', // the Homebrew formula depends on the separate whisper-cpp package, which open-wispr calls (Package.swift links no engine); installed automatically
  license: 'MIT',
  price: 'free', // free and MIT-licensed per README and website; optional tip link
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; Apple Silicon with Metal, model files 75 MB to 3 GB
  stars: 238, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio'],
  url: 'open-wispr.com',
  storeLinks: {
    web: 'https://open-wispr.com',
    github: 'https://github.com/human37/open-wispr',
  },
  installEffort: 'one-command',
  installEvidence: 'README and website (2026-12-24): one Homebrew-based install command (curl install script, or brew install human37/open-wispr/open-wispr per llms.txt); the GitHub release v0.49.0 (2026-11-22) carries only an arm64 Homebrew bottle, no .dmg. Needs macOS 13+ on Apple Silicon.',
  compare: { languages: 99, realtime: false }, // README/website 2026-12-24: 99 languages with multilingual Whisper models; push-to-talk, text is typed after the key is released
  lastUpstreamUpdate: '2026-11-22',
  lastUpstreamUpdateSource: 'https://github.com/human37/open-wispr/releases',
  pqReview: { date: '2026-12-24', version: '0.49.0', versionSourceUrl: 'https://github.com/human37/open-wispr/releases' },
  tagline: {
    en: 'Free MIT-licensed push-to-talk dictation for Mac that transcribes with whisper.cpp on Apple Silicon, installed with Homebrew',
    de: 'Kostenloses Push-to-talk-Diktat unter MIT-Lizenz für den Mac, das mit whisper.cpp auf Apple Silicon transkribiert und per Homebrew installiert wird',
    fr: 'Dictée push-to-talk gratuite sous licence MIT pour Mac, qui transcrit avec whisper.cpp sur Apple Silicon et s’installe avec Homebrew',
    ja: 'Apple Silicon上のwhisper.cppで文字起こしする、Mac向けの無料MITライセンスのプッシュトゥトーク音声入力。Homebrewでインストールします',
    zh: '适用于 Mac 的免费 MIT 许可按键说话听写工具，在 Apple Silicon 上用 whisper.cpp 转录，通过 Homebrew 安装',
    es: 'Dictado push-to-talk gratuito con licencia MIT para Mac que transcribe con whisper.cpp en Apple Silicon y se instala con Homebrew',
    pt: 'Ditado push-to-talk gratuito com licença MIT para Mac que transcreve com whisper.cpp no Apple Silicon e é instalado com Homebrew',
    ar: 'إملاء بالضغط والتحدث مجاني بترخيص MIT لماك، يفرّغ الكلام بـ whisper.cpp على Apple Silicon ويُثبَّت عبر Homebrew',
    ko: 'Apple Silicon에서 whisper.cpp로 변환하는 Mac용 무료 MIT 라이선스 푸시투토크 받아쓰기 앱. Homebrew로 설치합니다',
  },
  reviewSlug: 'open-wispr-review',
  lastVerifiedDate: '2026-12-24',
}
