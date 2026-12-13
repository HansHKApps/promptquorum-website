// Local AI App Directory — PhoneClaw (layer: agent)
// Added from apps-to-add.md Section B (Hans sign-off 2026-09-05).
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.
//
// The project is an iOS app (github.com/kellyvv/PhoneClaw). The Mac download is only the optional Gateway.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'phoneclaw',
  name: 'PhoneClaw',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['ios'],
  worksWith: ['Ollama'],
  engine: 'both',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per articles/phoneclaw-review.ts (sourced from github.com/kellyvv/PhoneClaw README): requirement is stated by iPhone chip generation, not GB figures — Gemma 4 E2B needs an A16 chip or newer, E4B needs iPhone 15 Pro/A17 Pro or newer, and E4B is forced CPU-only on sideloaded (non-Xcode/TestFlight) installs due to a signing memory cap — verified 2026-09-13
  stars: 1306, // GitHub API, 2026-12-13
  addedDate: '2026-09-05',
  status: 'listed',
  uses: ['agent', 'phone'],
  url: 'github.com/kellyvv/PhoneClaw',
  tagline: {
    en: 'Open-source iPhone AI agent that runs on-device models and native iOS skills',
    de: 'Quelloffener iPhone-KI-Agent mit Modellen auf dem Gerät und nativen iOS-Skills',
    fr: 'Agent IA open source pour iPhone, avec modèles sur l\'appareil et skills iOS',
    ja: '端末上のモデルとiOSネイティブSkillsを使うオープンソースのiPhone AIエージェント',
    zh: '在设备端运行模型和原生iOS技能的开源iPhone AI代理',
    es: 'Agente de IA de código abierto para iPhone con modelos en el dispositivo y skills iOS',
    pt: 'Agente de IA de código aberto para iPhone com modelos no aparelho e skills iOS',
    ar: 'وكيل ذكاء اصطناعي مفتوح المصدر لآيفون يشغّل النماذج على الجهاز ومهارات iOS',
    ko: '기기 내 모델과 iOS 네이티브 Skills를 쓰는 오픈소스 아이폰 AI 에이전트',
  },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true },
  lastVerifiedDate: null, // TODO: not yet founder-verified
  lastUpstreamUpdate: '2026-08-06', // GitHub API (latest release or push, whichever is newer), re-read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/kellyvv/PhoneClaw',
  reviewSlug: 'phoneclaw-review', // dedicated PromptQuorum review — added Batch 21, 2026-09-12
}
