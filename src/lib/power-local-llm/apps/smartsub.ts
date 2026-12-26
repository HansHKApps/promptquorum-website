// Local AI App Directory — SmartSub / 妙幕 (layer: subtitles and dubbing; desktop app with built-in CLI/MCP).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: smartsub-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/buxuku/SmartSub (README Chinese + English, LICENSE, GitHub API, Releases v3.13.0), smartsub.linxiaodong.com
// (home, download, code-signing-policy incl. privacy policy).
// Notes:
// - Newness check: no tile for SmartSub/妙幕 existed; closest siblings are pyvideotrans, videolingo, subtitle-edit (different projects).
// - Locality 'hybrid': transcription engines (whisper.cpp, faster-whisper, FunASR, Qwen3-ASR, FireRedASR, Parakeet) and local TTS run on the machine, but the
//   default free translation uses Youdao/Bing/Google endpoints, Edge TTS is an online trial tier and the in-app AI assistant needs a cloud or OpenAI-compatible LLM.
//   Ollama is listed as a local translation provider.
// - HQ: the privacy policy (code-signing-policy page), download and home pages name no country, company or address; the maintainer is the GitHub user
//   buxuku. His GitHub profile location reads "chengdu, sichuan, china" (not a policy/terms/imprint source) -> hqCountry left UNSET, owner decides.
// - Compare (speech-to-text segment): cpuUsable only (README: "加载失败自动回退 CPU", Intel Mac build "CPU only"). languages/realtime/speakerLabels/apiServer not stated
//   in a countable/explicit way -> unset. MCP/CLI is not a local HTTP API server.
// Last upstream update: 2026-12-10 (release v3.13.0; later commits on main up to 2026-12-19 are docs/sponsor text) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'smartsub',
  name: 'SmartSub',
  categories: ['subtitles-dubbing', 'speech-to-text', 'translation'],
  interfaces: ['desktop', 'cli'], // README: Electron desktop app; `smartsub` CLI and 111 MCP tools
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['whisper.cpp', 'Faster-Whisper', 'Ollama', 'FFmpeg', 'yt-dlp', 'Kokoro'], // engines and providers named in the README
  engine: 'both', // bundles whisper.cpp / sherpa-onnx runtimes AND connects to external translation, ASR and TTS services
  license: 'MIT',
  price: 'free', // README and site: free and open source, no API key for the local steps; cloud services are the user's own paid accounts
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // download page: CPU fallback, Intel Mac CPU only; GPU via CUDA / Vulkan / Core ML; RAM not stated
  stars: 6395, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'smartsub.linxiaodong.com',
  storeLinks: {
    web: 'https://smartsub.linxiaodong.com',
    github: 'https://github.com/buxuku/SmartSub',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v3.13.0 (2026-12-10) and smartsub.linxiaodong.com/download list SmartSub_Windows_3.13.0_x64.exe, SmartSub_Mac_3.13.0_arm64.dmg and _x64.dmg, SmartSub_Linux_3.13.0_amd64.deb and _x86_64.AppImage; a Homebrew cask also exists. Checked 2026-12-22.',
  compare: { cpuUsable: true, localEngine: true, subtitles: true, ollama: true },
  lastUpstreamUpdate: '2026-12-10',
  lastUpstreamUpdateSource: 'https://github.com/buxuku/SmartSub/releases/tag/v3.13.0',
  pqReview: { date: '2026-12-22', version: '3.13.0', versionSourceUrl: 'https://github.com/buxuku/SmartSub/releases/tag/v3.13.0' },
  tagline: {
    en: 'Free open-source desktop app that turns video into subtitles, translations and AI dubbing in one pipeline, with local Whisper-family transcription',
    de: 'Kostenlose Open-Source-Desktop-App, die Videos in einer Pipeline in Untertitel, Übersetzungen und KI-Vertonung verwandelt, mit lokaler Transkription auf Whisper-Basis',
    fr: 'Application de bureau libre et gratuite qui transforme une vidéo en sous-titres, traductions et doublage par IA dans une seule chaîne, avec une transcription locale de la famille Whisper',
    ja: '動画から字幕、翻訳、AI吹き替えまでを一つの流れで作る無料のオープンソースのデスクトップアプリ。文字起こしはWhisper系のローカルエンジンで処理します',
    zh: '免费开源的桌面应用，在一个流程中把视频变成字幕、译文和 AI 配音，转写使用本地 Whisper 系列引擎',
    es: 'Aplicación de escritorio gratuita y de código abierto que convierte un vídeo en subtítulos, traducciones y doblaje con IA en un solo flujo, con transcripción local de la familia Whisper',
    pt: 'Aplicativo desktop gratuito e de código aberto que transforma um vídeo em legendas, traduções e dublagem com IA em um só fluxo, com transcrição local da família Whisper',
    ar: 'تطبيق سطح مكتب مجاني ومفتوح المصدر يحوّل الفيديو إلى ترجمات نصية وترجمات لغوية ودبلجة بالذكاء الاصطناعي في مسار واحد، مع نسخ صوتي محلي من عائلة Whisper',
    ko: '영상을 하나의 흐름으로 자막, 번역, AI 더빙으로 바꿔 주는 무료 오픈소스 데스크톱 앱으로, 음성 인식은 Whisper 계열 로컬 엔진으로 처리합니다',
  },
  reviewSlug: 'smartsub-review',
  lastVerifiedDate: '2026-12-22',
}
