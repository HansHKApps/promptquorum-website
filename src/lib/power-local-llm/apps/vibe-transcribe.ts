// Local AI App Directory — Vibe (layer: free open-source desktop transcription for audio and video files on Windows/macOS/Linux, MIT, on-device Whisper/Parakeet/Nemotron models).
// Added 2026-12-23 from the owner's request (not hands-on tested). Review: vibe-transcribe-review. No maker outreach; no founder-review badge.
// Slug is vibe-transcribe (not "vibe") because "vibe" is ambiguous with vibe-coding tools; the app's own name stays "Vibe".
// Sources read 2026-12-23: github.com/thewh1teagle/vibe (README, LICENSE MIT, SECURITY.md, GitHub API, Release v3.4.0 on 2026-12-01, release notes i18n/changelog/3.4.0.md,
// docs/ARCHITECTURE.md, website/public/privacy_policy.md (last updated 2026-02-08), website/public/models.json), thewh1teagle.github.io/vibe (official site named as homepage in the repo; SPA, strings read from i18n/website/en-US.json).
// Notes:
// - Official website = https://thewh1teagle.github.io/vibe/ (repo homepage field, linked from the README "Download Vibe"). The repo is storeLinks.github.
// - Local/cloud (maker statements, attributed in the review): README "fully offline transcription, no data ever leaves your device"; privacy policy: after the initial model download all transcription
//   happens on the device; anonymous analytics via Aptabase (event names, error messages, OS, app version, coarse country; can be disabled in Settings); optional Summarize (off by default) sends the
//   transcript to the Claude API; README names Ollama for local analysis. The app applies no encryption (policy). Label local: the core function is on-device; the cloud summary is an opt-in extra.
// - Models in the catalog (models.json): Whisper large-v3-turbo and tiny (MIT), Parakeet TDT 0.6B v3 (25 languages, CC-BY-4.0), Nemotron 3.5 ASR Streaming (35 languages, OpenMDW-1.1), language-specific models; 75 MB to about 3 GB.
// - Hardware: no RAM figure stated; README "optimized for Nvidia/AMD/Intel GPUs (Vulkan/CoreML)"; 3.4.0 notes mention "Transcribe on CPU" and Intel Macs running on the CPU.
// - Release assets v3.4.0: macOS .dmg (aarch64, x64), Windows x64-setup.exe, Linux .deb and .rpm (x86_64, arm64); the website also lists a quick-install script and `yay -S vibe-bin`.
// - HQ: maker is an individual GitHub user (thewh1teagle); README, privacy policy, SECURITY.md name no company, address or country -> flag left unset (not clear). Report it.
// Last upstream update: 2026-12-01 (newer of release v3.4.0 on 2026-12-01 22:31 UTC and last push 2026-12-01 23:38 UTC) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vibe-transcribe',
  name: 'Vibe',
  categories: ['speech-to-text'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // transcription on-device per the maker (README, privacy policy); the Claude API summary is optional and off by default; Ollama named for local analysis
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'Parakeet', 'Nemotron', 'Ollama'],
  engine: 'builtin', // bundles its own transcription server (vibe-server sidecar) and downloads models inside the app
  license: 'MIT (models carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; GPU via Vulkan/CoreML, CPU option
  stars: 8527, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['audio'],
  url: 'thewh1teagle.github.io/vibe',
  storeLinks: {
    web: 'https://thewh1teagle.github.io/vibe/',
    github: 'https://github.com/thewh1teagle/vibe',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v3.4.0 (2026-12-01) ships macOS .dmg for Apple Silicon and Intel, a Windows x64 setup.exe, and Linux .deb and .rpm packages (x86_64 and arm64); the website also offers a Linux quick-install script. Checked 2026-12-23.',
  compare: { languages: 100, realtime: true, speakerLabels: true, cpuUsable: true, apiServer: true }, // README/website 2026-12-23: "up to 100 languages", real-time preview, speaker diarization, "Transcribe on CPU" option (3.4.0 notes), HTTP API with Swagger docs
  lastUpstreamUpdate: '2026-12-01',
  lastUpstreamUpdateSource: 'https://github.com/thewh1teagle/vibe/commits/main',
  pqReview: { date: '2026-12-23', version: '3.4.0', versionSourceUrl: 'https://github.com/thewh1teagle/vibe/releases' },
  tagline: {
    en: 'Free MIT-licensed desktop app for Windows, macOS and Linux that transcribes audio and video on your computer with Whisper, Parakeet and Nemotron models',
    de: 'Kostenlose Desktop-App unter MIT-Lizenz für Windows, macOS und Linux, die Audio und Video mit Whisper-, Parakeet- und Nemotron-Modellen auf Ihrem Rechner transkribiert',
    fr: 'Appli de bureau gratuite sous licence MIT pour Windows, macOS et Linux qui transcrit l’audio et la vidéo sur votre ordinateur avec les modèles Whisper, Parakeet et Nemotron',
    ja: 'Whisper・Parakeet・Nemotronモデルで音声と動画をPC上で文字起こしする、Windows・macOS・Linux向けの無料MITライセンスのデスクトップアプリ',
    zh: '适用于 Windows、macOS 和 Linux 的免费 MIT 许可桌面应用，用 Whisper、Parakeet 和 Nemotron 模型在你的电脑上转录音频和视频',
    es: 'App de escritorio gratuita con licencia MIT para Windows, macOS y Linux que transcribe audio y vídeo en tu equipo con los modelos Whisper, Parakeet y Nemotron',
    pt: 'App de desktop gratuito com licença MIT para Windows, macOS e Linux que transcreve áudio e vídeo no seu computador com os modelos Whisper, Parakeet e Nemotron',
    ar: 'تطبيق مكتبي مجاني بترخيص MIT لويندوز وmacOS ولينكس يفرّغ الصوت والفيديو على حاسوبك بنماذج Whisper وParakeet وNemotron',
    ko: 'Whisper·Parakeet·Nemotron 모델로 오디오와 영상을 내 컴퓨터에서 변환하는 Windows·macOS·Linux용 무료 MIT 라이선스 데스크톱 앱',
  },
  reviewSlug: 'vibe-transcribe-review',
  verdict: 'Best for people who want free, open-source transcription of audio and video files on Windows, Mac or Linux with the speech models running on their own computer, as the maker describes; limited by an optional Claude API summary that sends text to a third party, no mobile app, no named company or country, and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-23',
}
