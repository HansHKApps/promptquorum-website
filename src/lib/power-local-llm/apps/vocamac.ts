// Local AI App Directory — VocaMac (layer: on-device dictation for Apple Silicon Macs, AGPL-3.0, free).
// Added 2026-12-25 (batch intake; not hands-on tested). Review: vocamac-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: vocamac.com, vocamac.com/privacy/ (updated 2026-11-01), github.com/VocaHQ/vocamac (README, LICENSE,
// release v1.4.0 of 2026-12-24, issue #464).
// HQ: the privacy policy names VocaHQ but no country; no impressum -> flag left unset.
// Last upstream update: 2026-12-24 (release v1.4.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vocamac',
  name: 'VocaMac',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // on-device engines; an optional own-server Custom Endpoint and remote cleanup are off by default
  platforms: ['mac'], // macOS 14+, Apple Silicon
  worksWith: ['Whisper', 'Parakeet', 'Apple Speech', 'Ollama'],
  engine: 'builtin',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 176, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'vocamac.com',
  storeLinks: {
    web: 'https://vocamac.com',
    github: 'https://github.com/VocaHQ/vocamac',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.4.0 asset VocaMac-1.4.0-arm64.dmg (signed and notarized per vocamac.com). Checked 2026-12-25.',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/VocaHQ/vocamac/releases',
  pqReview: { date: '2026-12-25', version: '1.4.0', versionSourceUrl: 'https://github.com/VocaHQ/vocamac/releases' },
  tagline: {
    en: 'Free AGPL-3.0 menu-bar dictation for Apple Silicon Macs: hold a key, speak, and on-device Parakeet, Whisper or Apple Speech types at the cursor',
    de: 'Kostenloses AGPL-3.0-Diktat in der Menüleiste für Macs mit Apple Silicon: Taste halten, sprechen, Parakeet, Whisper oder Apple Speech tippt lokal',
    fr: 'Dictée AGPL-3.0 gratuite dans la barre des menus pour Mac Apple Silicon : touche maintenue, Parakeet, Whisper ou Apple Speech écrit en local',
    es: 'Dictado AGPL-3.0 gratuito en la barra de menús para Mac con Apple Silicon: mantén una tecla y Parakeet, Whisper o Apple Speech escriben en local',
    pt: 'Ditado AGPL-3.0 grátis na barra de menus para Macs com Apple Silicon: segure uma tecla e Parakeet, Whisper ou Apple Speech digitam no aparelho',
    ja: 'Apple Silicon Mac向けの無料AGPL-3.0メニューバー音声入力。キーを押して話すと端末内のParakeet、Whisper、Apple Speechがカーソル位置に入力',
    zh: '面向 Apple 芯片 Mac 的免费 AGPL-3.0 菜单栏听写：按住按键说话，由本机 Parakeet、Whisper 或 Apple Speech 在光标处输入',
    ar: 'إملاء مجاني برخصة AGPL-3.0 من شريط القوائم لأجهزة Mac بشرائح Apple Silicon: اضغط مفتاحاً وتكلّم فيُكتب النص محلياً عند المؤشر',
    ko: 'Apple Silicon Mac용 무료 AGPL-3.0 메뉴 막대 받아쓰기. 키를 누르고 말하면 기기 내 Parakeet, Whisper, Apple Speech가 커서 위치에 입력',
  },
  reviewSlug: 'vocamac-review',
  compare: { languages: 43, realtime: true, cpuUsable: true }, // vocamac.com 2026-12-25: 43 languages to pin; live words; CPU-only sherpa-onnx models
  verdict: 'Best for Apple Silicon Mac users who want free open-source dictation with a wide choice of on-device engines; history is on by default and each recording is saved to disk before it is transcribed.',
  lastVerifiedDate: '2026-12-25',
}
