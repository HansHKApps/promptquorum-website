// Local AI App Directory — LocalText2Voice (layer: free open-source Windows desktop app for long-form text-to-speech and audiobook/podcast production, MIT, local TTS engines plus optional cloud APIs).
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: localtext2voice-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: github.com/estebanstifli/LocalText2Voice (README, LICENSE MIT, PRIVACY.md last updated 2026-11-28, CODE_SIGNING.md, CHANGELOG, GitHub API, Releases v3.0.2 on 2026-11-28),
// andromedanova.com/localtext2voice.html (official product page; it is the repo's homepage field; it still shows "Version 1.0.0" and "approximately 319 MB", while the release asset is about 680 MB).
// Notes:
// - Official website = https://andromedanova.com/localtext2voice.html (maker brand "Andromeda Nova", site owned by the repo owner per the repo homepage field and GitHub profile blog field). Repo = storeLinks.github.
// - Local/cloud (maker statements, attributed in the review): README "can run fully local and offline for narration ... while also supporting optional cloud APIs", badge "AI: local models + cloud APIs",
//   "with local engines, your texts and generated audio stay on your PC"; PRIVACY.md: with local engines generation and review take place on the computer; remote providers receive the content;
//   update checks may run automatically; API credentials may sit in unencrypted config files. Label hybrid, because the maker presents local engines and cloud APIs side by side (video providers are cloud or ComfyUI/Runpod).
// - Licence: MIT for the app (LICENSE, GitHub API); engines carry their own licences (README: OmniVoice model CC-BY-NC, F5-TTS Russian CC BY-NC 4.0 non-commercial only, IndexTTS-2.5 own licence).
// - Windows: installer LocalText2Voice-Setup.exe on each release (v3.0.2 asset about 680 MB, with .sha256 file). Linux: runs from source (README: tested on Arch/CachyOS). macOS: "not currently tested or officially supported".
// - HQ: privacy policy names the maintainer (Esteban Garcia Perez) but no country, address or governing law; the product page and site have no imprint, privacy or terms page and no address -> flag left unset (not clear). Report it.
// Last upstream update: 2026-11-28 (release v3.0.2 at 13:24 UTC and last push to main at 13:23 UTC the same day) -> 26 days before 2026-12-24, NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localtext2voice',
  name: 'LocalText2Voice',
  categories: ['text-to-speech', 'voice-cloning'],
  interfaces: ['desktop'],
  locality: 'hybrid', // maker: local TTS engines can run fully offline; cloud TTS and video providers are optional and selected by the user (README, PRIVACY.md)
  platforms: ['win', 'linux'], // Windows 10/11 x64 installer; Linux from source (README); macOS not supported
  worksWith: ['Claude Desktop', 'Codex', 'ChatGPT Desktop', 'Faster Whisper', 'ComfyUI'], // MCP stdio clients and integrations named in the README
  engine: 'builtin', // bundles its own engine host and downloads TTS engines and models inside the app
  license: 'MIT (engines and models carry their own licences)',
  price: 'free', // maker: free and open source, no subscription for local engines; optional cloud APIs may be paid by their providers
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // README "Basic" profile: 4-core CPU, 8 GB RAM, 5 GB disk, no dedicated GPU; NVIDIA CUDA recommended for heavier engines; "recommendations, not strict limits"
  stars: 459, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio'],
  url: 'andromedanova.com/localtext2voice.html',
  storeLinks: {
    web: 'https://andromedanova.com/localtext2voice.html',
    github: 'https://github.com/estebanstifli/LocalText2Voice',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v3.0.2 (2026-11-28) ships LocalText2Voice-Setup.exe (about 680 MB) plus a .sha256 file; README Quick Start on Windows: download the installer, run it, choose a setup profile. Linux runs from source (run_dev.sh). Checked 2026-12-24.',
  installOn: ['win'],
  compare: { voiceCloning: true, cpuUsable: true, apiServer: true }, // README 2026-12-24: cloning with Chatterbox, Qwen3 Base, OmniVoice, IndexTTS-2.5; Piper/Kokoro run on CPU ("no dedicated GPU required" in the Basic profile); EngineHost HTTP API on 127.0.0.1 plus MCP stdio bridge. Language count and streaming output not stated as one figure.
  lastUpstreamUpdate: '2026-11-28',
  lastUpstreamUpdateSource: 'https://github.com/estebanstifli/LocalText2Voice/releases',
  pqReview: { date: '2026-12-24', version: '3.0.2', versionSourceUrl: 'https://github.com/estebanstifli/LocalText2Voice/releases' },
  tagline: {
    en: 'Free MIT-licensed Windows app that turns long texts into audiobooks and podcasts with local text-to-speech engines such as Piper, Kokoro and Chatterbox, plus optional cloud APIs',
    de: 'Kostenlose Windows-App unter MIT-Lizenz, die lange Texte mit lokalen Text-to-Speech-Engines wie Piper, Kokoro und Chatterbox in Hörbücher und Podcasts verwandelt, optional mit Cloud-APIs',
    fr: 'Appli Windows gratuite sous licence MIT qui transforme de longs textes en livres audio et podcasts avec des moteurs de synthèse vocale locaux comme Piper, Kokoro et Chatterbox, avec des API cloud en option',
    ja: 'Piper・Kokoro・Chatterboxなどローカルの音声合成エンジンで長文を音声ブックやポッドキャストに変える、無料のMITライセンスのWindowsアプリ（クラウドAPIは任意）',
    zh: '免费的 MIT 许可 Windows 应用，用 Piper、Kokoro、Chatterbox 等本地语音合成引擎把长文本制作成有声书和播客，也可选用云端 API',
    es: 'App gratuita para Windows con licencia MIT que convierte textos largos en audiolibros y pódcast con motores locales de texto a voz como Piper, Kokoro y Chatterbox, con API en la nube opcionales',
    pt: 'App gratuito para Windows com licença MIT que transforma textos longos em audiolivros e podcasts com motores locais de texto para voz como Piper, Kokoro e Chatterbox, com APIs na nuvem opcionais',
    ar: 'تطبيق ويندوز مجاني بترخيص MIT يحوّل النصوص الطويلة إلى كتب صوتية وبودكاست بمحركات محلية لتحويل النص إلى كلام مثل Piper وKokoro وChatterbox، مع واجهات API سحابية اختيارية',
    ko: 'Piper·Kokoro·Chatterbox 같은 로컬 음성 합성 엔진으로 긴 텍스트를 오디오북과 팟캐스트로 만드는 무료 MIT 라이선스 Windows 앱(클라우드 API는 선택 사항)',
  },
  reviewSlug: 'localtext2voice-review',
  verdict: 'Best for Windows users who want a free, open-source tool for turning long texts into audiobooks and podcasts, with local text-to-speech engines that the maker says can run offline and optional cloud APIs; limited by a large installer, Linux only from source, no macOS support, engine and model licences that differ (some non-commercial), and voice quality, speed and privacy claims PromptQuorum could not test.',
  lastVerifiedDate: '2026-12-24',
}
