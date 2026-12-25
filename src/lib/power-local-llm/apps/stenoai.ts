// Local AI App Directory — StenoAI (layer: open-source meeting notes app: on-device transcription and local-model summaries)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: stenoai-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: stenoai.co (home, download, privacy, terms; robots.txt allows all), docs.stenoai.co, github.com/stenolabs/stenoai (README, LICENSE, release v0.9.1, issue 694, GitHub API).
// Also shown as "Steno" and "StenographAI" by the maker. HQ: company footer "StenoAI Pte Ltd Singapore" on the privacy and terms pages.
// Last upstream update: 2026-12-25 (merged code fixes on main; latest release v0.9.1 2026-11-27) -> stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'stenoai',
  name: 'StenoAI',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // local by default; cloud summary/transcription providers are opt-in; usage analytics on by default (docs)
  platforms: ['mac', 'win', 'linux'], // macOS Apple Silicon; Windows and Linux are alpha
  worksWith: ['Ollama', 'Parakeet', 'Whisper', 'Gemma 4', 'Claude Code', 'Codex', 'Cursor', 'OpenAI', 'Anthropic', 'OpenRouter'],
  engine: 'both',
  license: 'MIT',
  price: 'free', // app free and MIT; separate paid Enterprise deployment tier, price not published
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // docs: 8 GB minimum, 16 GB for larger models
  stars: 1406,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'stenoai.co',
  storeLinks: {
    web: 'https://stenoai.co',
    github: 'https://github.com/stenolabs/stenoai',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v0.9.1 lists stenoAI-macos-arm64.dmg, stenoAI-windows-x64.exe and stenoAI-linux-x86_64.AppImage; stenoai.co/download links the macOS and Windows files',
  hqCountry: 'SG',
  hqCountrySource: 'https://stenoai.co/privacy/',
  reviewSlug: 'stenoai-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.9.1',
    versionSourceUrl: 'https://github.com/stenolabs/stenoai/releases/tag/v0.9.1',
  },
  compare: { languages: 99, realtime: true, speakerLabels: true, cpuUsable: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/stenolabs/stenoai/commits/main',
  tagline: {
    en: 'Free MIT-licensed meeting notes app that transcribes and summarizes with local AI by default; usage analytics are on until you turn them off',
    de: 'Kostenlose Meeting-Notiz-App unter MIT-Lizenz, die standardmäßig mit lokaler KI transkribiert und zusammenfasst; die Nutzungsstatistik ist anfangs aktiv',
    fr: 'Application gratuite de notes de réunion sous licence MIT, qui transcrit et résume par défaut avec une IA locale ; statistiques d’usage actives au départ',
    es: 'App gratuita de notas de reuniones con licencia MIT que transcribe y resume con IA local por defecto; la analítica de uso viene activada',
    pt: 'App gratuito de notas de reunião com licença MIT que transcreve e resume com IA local por padrão; as estatísticas de uso vêm ativadas',
    ja: '標準ではローカルAIで文字起こしと要約を行うMITライセンスの無料議事録アプリ。利用統計は初期状態でオン',
    zh: '免费的 MIT 许可会议纪要应用，默认用本地 AI 转写和摘要；使用统计默认开启',
    ar: 'تطبيق مجاني لملاحظات الاجتماعات برخصة MIT ينسخ ويلخّص بذكاء اصطناعي محلي افتراضيًا، وإحصاءات الاستخدام مفعّلة من البداية',
    ko: '기본적으로 로컬 AI로 받아쓰고 요약하는 MIT 라이선스 무료 회의록 앱. 사용 통계는 처음부터 켜져 있습니다',
  },
  verdict: 'Best for Apple Silicon Mac users who want open-source meeting notes without a bot, with local models by default; limited by usage analytics that start switched on, unsigned alpha builds for Windows and Linux, and by PromptQuorum not having tested it.',
}
