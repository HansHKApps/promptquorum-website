// Local AI App Directory — Vocello by PowerBeef (layer: Apple Silicon text-to-speech and voice cloning app; formerly QwenVoice)
// Added 2026-12-25. Not hands-on tested; no maker outreach; no founder badge. Review: vocello-review.
// Sources read 2026-12-25: github.com/PowerBeef/Vocello (README, release notes 3.2.1, releases, commits), vocello.vercel.app
// (home, /privacy, /terms, /support), Apple iTunes lookup id6794692745 (version 3.2.1, free).
// HQ: unset (privacy policy and terms name no country; no imprint). Last upstream update 2026-12-24 (commit on main) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vocello',
  name: 'Vocello',
  categories: ['text-to-speech', 'voice-cloning'],
  interfaces: ['desktop', 'mobile', 'cli'],
  locality: 'local',
  platforms: ['mac', 'ios'],
  worksWith: ['Claude Code', 'Claude Desktop'],
  engine: 'builtin',
  license: 'MIT',
  price: 'freemium', // Mac and CLI free; iPhone has an optional one-time export purchase
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null },
  stars: 404,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'vocello.vercel.app',
  storeLinks: {
    web: 'https://vocello.vercel.app',
    github: 'https://github.com/PowerBeef/Vocello',
    appStore: 'https://apps.apple.com/app/vocello/id6794692745',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v3.2.1 (2026-12-09): Vocello-macos26.dmg and CLI .pkg; App Store id6794692745 version 3.2.1; read 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Free MIT-licensed voice studio for Apple Silicon Mac and iPhone that speaks scripts, designs voices and clones permitted ones on the device',
    de: 'Kostenloses MIT-Sprachstudio für Apple-Silicon-Macs und iPhone, das Skripte vorliest, Stimmen entwirft und erlaubte Stimmen auf dem Gerät klont',
    fr: 'Studio vocal gratuit sous MIT pour Mac Apple Silicon et iPhone qui lit des scripts, crée des voix et clone des voix autorisées sur l’appareil',
    ja: '台本の読み上げ、声の作成、許可された声の複製を端末上で行う、Apple Silicon MacとiPhone向けの無料MIT音声スタジオ',
    zh: '面向 Apple Silicon Mac 和 iPhone 的免费 MIT 语音工作室，在设备上朗读脚本、设计声音并克隆获授权的声音',
    es: 'Estudio de voz gratuito (MIT) para Mac con Apple Silicon y iPhone que lee guiones, diseña voces y clona voces autorizadas en el dispositivo',
    pt: 'Estúdio de voz gratuito (MIT) para Macs com Apple Silicon e iPhone que lê roteiros, cria vozes e clona vozes autorizadas no aparelho',
    ar: 'استوديو صوت مجاني بترخيص MIT لأجهزة Mac بمعالجات Apple Silicon وiPhone يقرأ النصوص ويصمم الأصوات ويستنسخ الأصوات المأذون بها على الجهاز',
    ko: '원고를 읽고 목소리를 만들며 허락된 목소리를 기기에서 복제하는 Apple Silicon Mac·iPhone용 무료 MIT 음성 스튜디오',
  },
  reviewSlug: 'vocello-review',
  pqReview: { date: '2026-12-25', version: '3.2.1', versionSourceUrl: 'https://github.com/PowerBeef/Vocello/releases/tag/v3.2.1' },
  compare: { languages: 10, voiceCloning: true, streaming: true },
  verdict: 'Best for owners of a current Apple Silicon Mac or iPhone 15 Pro who want free local narration or their own cloned voice; limited by Apple-only hardware, macOS 26, watermarked exports and known problems with long Korean scripts.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/PowerBeef/Vocello/commits/main',
}
