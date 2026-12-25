// Local AI App Directory — Cicada (wquguru/cicada), live subtitles, interpreting and meeting notes.
// Added 2026-12-25. Facts read 2026-12-25: cicada.indaloop.app (home, FAQ, privacy policy) and the GitHub repository (release v1.11.0).
// HQ: unset. The privacy policy names no country and there is no impressum.
// Last upstream update: commit on main 2026-12-21 (latest release v1.11.0, 2026-11-29).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cicada',
  name: 'Cicada',
  categories: ['meeting-notes'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'android', 'ios', 'ipados'],
  worksWith: ['Ling', 'OpenRouter', 'ZenMux', 'OpenAI-compatible APIs'],
  engine: 'both',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 4888,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'cicada.indaloop.app',
  storeLinks: { web: 'https://cicada.indaloop.app/en/', github: 'https://github.com/wquguru/cicada' },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'android', 'ios'],
  installEvidence: 'Release v1.11.0 installers (dmg, exe, apk) and TestFlight beta for iOS; Linux ships a tar.gz (checked 2026-12-25)',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/wquguru/cicada/commits/main',
  pqReview: { date: '2026-12-25', version: '1.11.0', versionSourceUrl: 'https://github.com/wquguru/cicada/releases/tag/v1.11.0' },
  compare: { realtime: true, speakerLabels: true },
  tagline: {
    en: 'Free live subtitles, interpreting and meeting notes; on-device speech recognition only on Apple hardware',
    de: 'Kostenlose Live-Untertitel, Dolmetschen und Meeting-Notizen; lokale Spracherkennung nur auf Apple-Geräten',
    fr: 'Sous-titres en direct, interprétation et notes gratuits ; reconnaissance locale sur appareils Apple seulement',
    es: 'Subtítulos en directo, interpretación y notas gratis; reconocimiento local solo en hardware de Apple',
    pt: 'Legendas ao vivo, interpretação e notas grátis; reconhecimento local só em aparelhos da Apple',
    ja: 'ライブ字幕・通訳・議事録を無料で。端末内の音声認識はApple製品のみ',
    zh: '免费实时字幕、口译与会议纪要；仅苹果设备支持本机语音识别',
    ar: 'ترجمة مباشرة وترجمة منطوقة وملاحظات مجانًا؛ التعرف المحلي على أجهزة Apple فقط',
    ko: '무료 실시간 자막, 통역, 회의록. 기기 내 음성 인식은 Apple 기기에서만',
  },
  reviewSlug: 'cicada-review',
  verdict: 'Best for people who want free live subtitles and notes across meeting apps, above all on Apple silicon; elsewhere audio goes to the AI service you pick unless you run your own, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
