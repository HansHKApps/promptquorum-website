// Local AI App Directory — Freestyle (freestyle-voice/freestyle), desktop voice dictation with local or cloud models.
// Added 2026-12-25 (batch intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: freestylevoice.com (home, pricing, downloads, privacy, terms, contact), the repository
// (README, LICENSE, apps/docs, apps/server, apps/electron sources) and the GitHub releases API (0.9.5, 2026-10-26).
// HQ unset: privacy policy and terms name no country and there is no impressum.
// Last upstream update: release 0.9.5 and latest main-branch commit, both 2026-10-26 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'freestyle',
  name: 'Freestyle',
  categories: ['dictation', 'speech-to-text', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local whisper.cpp / MLX models, or Freestyle Cloud / own API key; the agent uses cloud models
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'Parakeet', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'MIT',
  price: 'freemium', // Free $0; Pro $9/month billed annually or $12 monthly; Max $20 announced as coming soon (pricing page)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // ~1 to ~6 GB RAM listed for the three local Whisper sizes
  stars: 492,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'agent'],
  url: 'freestylevoice.com',
  storeLinks: {
    web: 'https://freestylevoice.com',
    github: 'https://github.com/freestyle-voice/freestyle',
  },
  installEffort: 'installer',
  installEvidence: 'Release 0.9.5 assets Freestyle-0.9.5.dmg, -arm64.zip, -setup.exe, .AppImage, .deb; freestylevoice.com/downloads offers the dmg, zip, exe and deb; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'MIT-licensed desktop dictation: hold a hotkey and speak, with on-device Whisper or MLX models or a cloud service',
    de: 'Diktier-App für den Desktop unter MIT-Lizenz: Taste halten und sprechen, mit lokalen Whisper- oder MLX-Modellen oder einem Cloud-Dienst',
    fr: 'Dictée de bureau sous licence MIT : maintenez une touche et parlez, avec des modèles Whisper ou MLX locaux ou un service cloud',
    ja: 'ホットキーを押して話すMITライセンスのデスクトップ音声入力。端末上のWhisperやMLXモデル、またはクラウドを利用',
    zh: 'MIT 许可的桌面语音输入:按住快捷键说话,可用本机 Whisper、MLX 模型或云服务',
    es: 'Dictado de escritorio con licencia MIT: mantén un atajo y habla, con modelos Whisper o MLX locales o un servicio en la nube',
    pt: 'Ditado para desktop com licença MIT: segure um atalho e fale, com modelos Whisper ou MLX locais ou um serviço na nuvem',
    ar: 'إملاء لسطح المكتب برخصة MIT: اضغط مفتاح الاختصار وتحدث، بنماذج Whisper أو MLX على الجهاز أو بخدمة سحابية',
    ko: '단축키를 누르고 말하는 MIT 라이선스 데스크톱 받아쓰기, 기기 내 Whisper·MLX 모델 또는 클라우드 사용',
  },
  reviewSlug: 'freestyle-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.9.5',
    versionSourceUrl: 'https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5',
  },
  compare: { apiServer: true, localLlm: true, voice: true, memory: true, toolUse: true },
  verdict: 'Best for desktop users who want hotkey dictation with a local option in an open-source app and accept cloud processing for its assistant; the privacy policy and the setup screen disagree on whether an account is needed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-26',
  lastUpstreamUpdateSource: 'https://github.com/freestyle-voice/freestyle/releases/tag/0.9.5',
}
