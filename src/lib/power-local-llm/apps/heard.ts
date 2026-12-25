// Local AI App Directory — Heard (Parrot by Heard), spoken updates for coding agents
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Facts read 2026-12-25: heard.dev (/, /pricing, /download, /security, /privacy updated 2026-12-11, /terms), GitHub README,
// releases API (v2.0.16, 2026-11-08), commits (engine fix 2026-11-24). HQ: privacy policy/terms name SNACKAI Inc. (dba Heard),
// Bay Area, California; disputes in San Francisco County (no impressum page). Mac app is closed; the Apache-2.0 engine is built from source.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'heard',
  name: 'Heard',
  categories: ['text-to-speech'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // local Kokoro voice in the source build; hosted voices and rewriting in the app
  platforms: ['mac'],
  worksWith: ['Claude Code', 'Codex', 'Kokoro', 'ElevenLabs', 'Speechify'],
  engine: 'both',
  license: 'Apache-2.0 (engine); Mac app closed source',
  price: 'freemium',
  hardware: null,
  stars: 1806, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'code'],
  url: 'heard.dev',
  storeLinks: {
    web: 'https://heard.dev',
    github: 'https://github.com/heardlabs/heard',
  },
  installEffort: 'installer',
  installEvidence: 'heard.dev/download and release v2.0.16 asset Heard.dmg (about 56 MB), 2026-12-25; the download is a closed app with a 14-day trial, the free engine needs a source build',
  hqCountry: 'US',
  hqCountrySource: 'https://heard.dev/terms',
  tagline: {
    en: 'Speaks short updates from Claude Code and Codex on the Mac; open-source engine with a local voice, paid app with cloud voices',
    de: 'Spricht am Mac kurze Meldungen von Claude Code und Codex; Open-Source-Engine mit lokaler Stimme, Bezahl-App mit Cloud-Stimmen',
    fr: 'Annonce à voix haute l’avancée de Claude Code et Codex sur Mac ; moteur libre à voix locale, application payante à voix cloud',
    ja: 'Claude CodeとCodexの状況をMacで読み上げ。ローカル音声のオープンソースエンジンと、クラウド音声の有料アプリ',
    zh: '在 Mac 上语音播报 Claude Code 与 Codex 进度；开源引擎可用本地语音，付费应用使用云端语音',
    es: 'Anuncia en voz alta el avance de Claude Code y Codex en Mac; motor abierto con voz local y app de pago con voces en la nube',
    pt: 'Fala o andamento do Claude Code e do Codex no Mac; motor aberto com voz local e app pago com vozes na nuvem',
    ar: 'ينطق على Mac تنبيهات قصيرة من Claude Code وCodex؛ محرك مفتوح بصوت محلي وتطبيق مدفوع بأصوات سحابية',
    ko: 'Mac에서 Claude Code와 Codex의 상황을 말해 줍니다. 로컬 음성의 오픈소스 엔진과 클라우드 음성의 유료 앱',
  },
  reviewSlug: 'heard-review',
  pqReview: { version: '2.0.16', date: '2026-12-25', versionSourceUrl: 'https://github.com/heardlabs/heard/releases' },
  // No compare values: the sources state none of the text-to-speech attributes outright.
  mcpSupport: true, // privacy policy: Heard runs MCP servers that assistants and cloud agents connect to
  verdict: 'Best for Mac users of Claude Code or Codex who want to hear when an agent finishes or needs them; the downloadable app is a closed build that goes quiet after its trial without a paid plan, and the free route means building the engine from source.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-24', // latest code fix in the engine; latest app release 2.0.16 is 2026-11-08
  lastUpstreamUpdateSource: 'https://github.com/heardlabs/heard/commits/main',
}
