// Local AI App Directory — WritHer by benmaster82 (layer: desktop dictation app with a local voice assistant, speech-to-text)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against getwrither.com (home, FAQ, setup guide) and github.com/benmaster82/writher (README, LICENSE MIT,
// releases, v1.4.1 source, compare v1.4.1...main, issue 44, PR 45). No hands-on testing by PromptQuorum.
// Latest release v1.4.1 (2026-07-19); last substantive commit 2026-10-27 (PR 45 hotkey fix) -> NOT stale (3-month rule).
// HQ: the website has no legal notice or privacy policy, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'writher',
  name: 'WritHer',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // speech recognition on device; assistant goes to a user-set server URL (local by default); model download uses the network
  platforms: ['win'],
  worksWith: ['Ollama', 'llama.cpp', 'LM Studio', 'Whisper'],
  engine: 'builtin', // ships faster-whisper for dictation; the assistant uses an external server
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // no RAM figure stated; CPU dictation supported
  stars: 94, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'getwrither.com',
  storeLinks: {
    web: 'https://getwrither.com',
    github: 'https://github.com/benmaster82/writher',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.4.1 (2026-07-19), checked 2026-12-25: WritHer-v1.4.1-win64.zip, extract and run WritHer.exe (no setup wizard, no Python)',
  tagline: {
    en: 'Free, MIT-licensed Windows dictation with local Whisper models, plus a voice assistant for notes and reminders via a local model server',
    de: 'Kostenloses Windows-Diktat unter MIT-Lizenz mit lokalen Whisper-Modellen, dazu ein Sprachassistent für Notizen und Erinnerungen über einen lokalen Modellserver',
    fr: 'Dictée Windows gratuite sous licence MIT avec des modèles Whisper locaux, et un assistant vocal pour notes et rappels via un serveur de modèle local',
    es: 'Dictado gratuito para Windows con licencia MIT y modelos Whisper locales, más un asistente de voz para notas y recordatorios con un servidor local',
    pt: 'Ditado gratuito para Windows com licença MIT e modelos Whisper locais, além de um assistente de voz para notas e lembretes via servidor local',
    ja: 'ローカルのWhisperモデルを使うMITライセンスの無料Windows音声入力。ローカルのモデルサーバーでメモやリマインダーの音声アシスタントも利用可能',
    zh: '采用 MIT 许可证的免费 Windows 听写工具，使用本地 Whisper 模型，并可借助本地模型服务器用语音管理笔记和提醒',
    ar: 'إملاء مجاني على Windows بترخيص MIT بنماذج Whisper محلية، مع مساعد صوتي للملاحظات والتذكيرات عبر خادم نموذج محلي',
    ko: '로컬 Whisper 모델을 쓰는 MIT 라이선스 무료 Windows 받아쓰기, 로컬 모델 서버를 통한 메모·알림 음성 비서 지원',
  },
  compare: { cpuUsable: true }, // CPU dictation is the default (FAQ, setup guide); other attributes not stated
  reviewSlug: 'writher-review',
  pqReview: { version: '1.4.1', date: '2026-12-25', versionSourceUrl: 'https://github.com/benmaster82/writher/releases/tag/v1.4.1' },
  verdict: 'Best for Windows users who want free local dictation with spoken notes and reminders; limited by being Windows-only, a packaged release that trails the repository and no named company behind it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-27', // GitHub: merge of PR 45; release v1.4.1 of 2026-07-19 is older
  lastUpstreamUpdateSource: 'https://github.com/benmaster82/writher/commits/main',
}
