// Local AI App Directory — Cutawan (layer: desktop clip maker; speech and speaker detection can run on the device, AI clip finding goes through a connection the user picks, so hybrid)
// Added 2026-12-25 (intake round b21). NOT hands-on tested. Review: cutawan-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: cutawan.xyz, GitHub README of JeremySNR/cutawan (setup notes, FAQ), release v0.16.1 (2026-12-09, asset list with sizes).
// Local vs cloud (maker statements, attributed in the review): analysis sends transcripts and sampled frames to the chosen connection (ChatGPT sign-in via Codex beta, OpenAI-compatible endpoint incl. LM Studio or Ollama, OpenRouter);
// full video is not uploaded; "Local captions only" needs no AI connection; speech can use a local Whisper server; speaker detection runs on the device (ONNX Runtime); dubbing sends text to OpenAI or OpenRouter. -> hybrid.
// Prices: free (MIT); the README's per-hour API estimate is deliberately not quoted. HQ: no privacy policy or impressum found; footer says "Cutawan contributors", no country -> no flag.
// Last upstream update: 2026-12-09 (GitHub release v0.16.1) -> NOT stale (3-month rule).
// Category compare: segment ai-video-editing in compare-schema.ts does not list this app by name, so no compare block. Roundup step 4b: desktop only, no iOS or Android build -> no roundup entry needed.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cutawan',
  name: 'Cutawan',
  categories: ['video-editing', 'subtitles-dubbing'],
  interfaces: ['desktop'],
  locality: 'hybrid', // speech and speaker detection can run locally; AI clip finding uses the connection you pick (cloud API or a local OpenAI-compatible endpoint)
  platforms: ['win', 'mac', 'linux'], // Windows .exe, macOS .dmg (Apple Silicon only, not signed or notarized), Linux .AppImage (release v0.16.1)
  worksWith: ['OpenAI', 'OpenRouter', 'LM Studio', 'Ollama', 'faster-whisper', 'whisper.cpp'], // README FAQ and setup notes
  engine: 'external', // needs an AI connection you set up; no model is bundled
  license: 'MIT', // GitHub API (gh api), 2026-12-25
  price: 'free', // README: free and open source, no watermark, no per-minute credits; provider API usage is billed by the provider
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README: no GPU required (NVENC optional); no RAM or disk figures
  stars: 118, // GitHub API (gh api), 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'cutawan.xyz',
  storeLinks: {
    web: 'https://cutawan.xyz',
    github: 'https://github.com/JeremySNR/cutawan',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the v0.16.1 release page lists Cutawan-Setup-0.16.1.exe (209 MB), Cutawan-0.16.1-arm64.dmg (186 MB) and Cutawan-0.16.1.AppImage (214 MB); the README says no Node.js, Python or Docker is needed to start; the Mac build is Apple Silicon only and not signed or notarized.',
  tagline: {
    en: 'Free MIT desktop app that cuts long videos into captioned vertical clips; AI clip finding needs a connection you choose (ChatGPT sign-in, API key, OpenRouter or a local endpoint)',
    de: 'Kostenlose MIT-Desktop-App, die lange Videos in vertikale Clips mit Untertiteln schneidet; die KI-Clipsuche braucht eine Anbindung Ihrer Wahl (ChatGPT-Anmeldung, API-Schlüssel, OpenRouter oder lokaler Endpunkt)',
    fr: "Appli de bureau gratuite sous MIT qui découpe de longues vidéos en clips verticaux sous-titrés ; la recherche de clips par IA exige la connexion de votre choix (ChatGPT, clé d'API, OpenRouter ou point d'accès local)",
    ja: '長い動画を字幕付きの縦型クリップにする無料のMITデスクトップアプリ。AIによるクリップ検出には、ChatGPTサインイン、APIキー、OpenRouter、ローカルエンドポイントなど自分で選ぶ接続が必要',
    zh: '把长视频剪成带字幕竖屏短片的免费 MIT 桌面应用；用 AI 找片段需要你选择的连接（ChatGPT 登录、API 密钥、OpenRouter 或本地端点）',
    es: 'App de escritorio gratuita con licencia MIT que corta vídeos largos en clips verticales con subtítulos; buscar clips con IA exige la conexión que elijas (ChatGPT, clave de API, OpenRouter o endpoint local)',
    pt: 'App de desktop gratuito com licença MIT que corta vídeos longos em clipes verticais legendados; achar clipes com IA exige a conexão que você escolher (ChatGPT, chave de API, OpenRouter ou endpoint local)',
    ar: 'تطبيق سطح مكتب مجاني بترخيص MIT يقطّع الفيديوهات الطويلة إلى مقاطع عمودية مترجمة نصيًا؛ البحث بالذكاء الاصطناعي يحتاج اتصالًا تختاره (ChatGPT أو مفتاح API أو OpenRouter أو نقطة نهاية محلية)',
    ko: '긴 영상을 자막이 들어간 세로형 클립으로 자르는 무료 MIT 데스크톱 앱. AI 클립 찾기에는 직접 고르는 연결(ChatGPT 로그인, API 키, OpenRouter, 로컬 엔드포인트)이 필요',
  },
  reviewSlug: 'cutawan-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.16.1',
    versionSourceUrl: 'https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1',
  },
  verdict: 'Best for creators who want to cut long videos into captioned clips on their own computer and will check what their chosen AI connection receives; limited by an unsigned, Apple-Silicon-only Mac build, no privacy policy page found and quality and local-setup claims that were not tested.',
  compare: { captions: true, autoClips: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-09', // GitHub release v0.16.1, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1',
}
