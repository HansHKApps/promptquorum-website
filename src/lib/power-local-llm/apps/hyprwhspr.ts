// Local AI App Directory — hyprwhspr: system-wide speech-to-text dictation for Linux (layer: desktop dictation service)
// Added 2026-12-25. Facts verified 2026-12-25 against hyprwhspr.com (home, /privacy; /terms and /imprint are 404), the GitHub repo
// goodroot/hyprwhspr (README, MIT, docs/backends, Releases, commits). Release v1.61.0 published 2026-12-24. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hyprwhspr',
  name: 'hyprwhspr',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['cli', 'desktop'],
  locality: 'local', // privacy page: local backends process audio on the machine; cloud backends are opt-in
  platforms: ['linux'],
  worksWith: ['Whisper', 'Parakeet', 'Cohere Transcribe', 'Qwen3-ASR', 'Waybar'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1314, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'hyprwhspr.com',
  storeLinks: {
    github: 'https://github.com/goodroot/hyprwhspr',
    web: 'https://hyprwhspr.com',
  },
  installEffort: 'one-command',
  installEvidence: 'README + hyprwhspr.com 2026-12-25: `yay -S hyprwhspr` (AUR) or `curl -fsSL https://hyprwhspr.com/install.sh | bash` (interactive); Release v1.61.0 ships a source tarball and managed installer, no binary package',
  tagline: {
    en: 'Free MIT dictation service for Linux that types your speech into any app on Wayland or X11, with local Whisper, Parakeet or Cohere models',
    de: 'Kostenloser MIT-Diktierdienst für Linux, der Gesprochenes unter Wayland oder X11 in jede App tippt, mit lokalen Whisper-, Parakeet- oder Cohere-Modellen',
    fr: 'Service de dictée MIT gratuit pour Linux qui saisit votre voix dans toute application sous Wayland ou X11, avec des modèles Whisper, Parakeet ou Cohere locaux',
    ja: 'WaylandやX11のどのアプリにも話した内容を入力する、無料のMITライセンスLinux音声入力サービス。Whisper、Parakeet、Cohereのローカルモデル対応',
    zh: '免费的 MIT 许可 Linux 听写服务，在 Wayland 或 X11 下把语音输入任意应用，可用本地 Whisper、Parakeet 或 Cohere 模型',
    es: 'Servicio de dictado MIT gratuito para Linux que escribe lo que dices en cualquier app en Wayland o X11, con modelos locales Whisper, Parakeet o Cohere',
    pt: 'Serviço de ditado MIT gratuito para Linux que digita sua fala em qualquer app no Wayland ou X11, com modelos locais Whisper, Parakeet ou Cohere',
    ar: 'خدمة إملاء مجانية بترخيص MIT لنظام Linux تكتب كلامك في أي تطبيق على Wayland أو X11 بنماذج Whisper أو Parakeet أو Cohere المحلية',
    ko: 'Wayland와 X11의 어떤 앱에든 말을 입력하는 무료 MIT 라이선스 Linux 받아쓰기 서비스, 로컬 Whisper·Parakeet·Cohere 모델 지원',
  },
  compare: { cpuUsable: true }, // docs: Cohere Transcribe Nano runs on CPU; read 2026-12-25
  reviewSlug: 'hyprwhspr-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.61.0',
    versionSourceUrl: 'https://github.com/goodroot/hyprwhspr/releases/latest',
  },
  verdict: 'Best for Linux users comfortable in a terminal who want a free, scriptable dictation service with local models; limited to Linux, with a 14-language default model and accuracy claims PromptQuorum could not check.',
  hqCountry: 'CA', // README footer: "Built with love in Canada" (maintainer's own statement); privacy page: single developer, no company
  hqCountrySource: 'https://github.com/goodroot/hyprwhspr#readme',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // release v1.61.0
  lastUpstreamUpdateSource: 'https://github.com/goodroot/hyprwhspr/releases/tag/v1.61.0',
}
