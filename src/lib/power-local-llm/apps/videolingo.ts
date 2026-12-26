// Local AI App Directory — VideoLingo (layer: video translation with bilingual subtitles and optional dubbing; Streamlit web UI run on your own computer)
// Added 2026-12-20 from the owner's list (not hands-on tested). Facts read 2026-12-20 from github.com/Huanshere/VideoLingo (README, docs/pages/docs/start.en-US.md,
// GitHub API, Releases v3.2.0, commits) and videolingo.io (home, pricing, privacy, terms).
// hybrid: speech recognition runs locally by default (Qwen3-ASR + Qwen3-ForcedAligner, models download from Hugging Face on first use). The translation step needs an
// OpenAI-compatible Chat Completions endpoint (docs: "or a local compatible server" is allowed, no specific local server is named; structured JSON output is required).
// Dubbing: GPT-SoVITS is the one local TTS the docs label "Local"; OpenAI TTS, Fish Audio, SiliconFlow, Edge TTS and F5-TTS (via 302AI, per docs) are online services.
// The website videolingo.io is a SEPARATE hosted paid service (free 15 min, Starter $5/mo, Pro $30/mo); this entry covers the open-source app. The README contains an affiliate
// link for a recommended LLM relay: NOT copied into any PromptQuorum page.
// HQ: US, from the Terms of Service "Governing Law: US and California law applies" (videolingo.io/en/terms). Privacy policy names no country; no imprint page.
// Last upstream update 2026-12-17 (GitHub pushed_at; latest release v3.2.0 on 2026-11-13). Stale warning OFF.
// Install: Windows = download the release "Source code (zip)", extract, double-click OneKeyStart.bat (bootstrap script, not a signed installer; releases have no binary assets).
// macOS / Linux = git clone + `uv run start.py` (terminal).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'videolingo',
  name: 'VideoLingo',
  categories: ['subtitles-dubbing', 'speech-to-text', 'translation'],
  interfaces: ['web', 'cli'], // README: Streamlit interface in the browser, plus a local HTTP API (`uv run start.py --api`)
  locality: 'hybrid', // local speech recognition by default; translation LLM and most dubbing voices are your choice of endpoint (cloud unless you point it at a local server)
  platforms: ['win', 'mac', 'linux'], // README: "VideoLingo supports Windows, macOS (Apple Silicon / Intel), and Linux"
  worksWith: ['Qwen3-ASR', 'GPT-SoVITS', 'F5-TTS', 'Fish Audio', 'OpenAI API', 'OpenRouter', 'ElevenLabs', 'Edge-TTS', 'FFmpeg'],
  engine: 'both', // runs its own recognition models locally AND calls an external OpenAI-compatible endpoint for translation
  license: 'Apache-2.0', // GitHub API spdx_id and README
  price: 'free', // Apache-2.0 open source; LLM / TTS / ASR cloud providers bill you directly. The separate hosted service at videolingo.io has paid plans.
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // docs: NVIDIA GPU recommended; CPU fp32 works but slow (prefer 0.6B); models several GB; RAM/VRAM not stated
  stars: 19721, // GitHub API, 2026-12-20
  addedDate: '2026-12-20',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'videolingo.io',
  storeLinks: { github: 'https://github.com/Huanshere/VideoLingo', web: 'https://videolingo.io' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-20: GitHub Releases v3.2.0 (2026-11-13) has no binary assets. README: on Windows download the release "Source code (zip)", extract it and double-click OneKeyStart.bat, which installs uv, Python 3.12, dependencies and FFmpeg (internet needed) and opens the app in the browser (a bootstrap script, not a signed installer). macOS and Linux: git clone, then `uv run start.py` (terminal). Docker image build is optional and Linux NVIDIA only.',
  tagline: {
    en: 'Open-source video translation with bilingual subtitles and optional dubbing; speech recognition runs on your computer, translation and most voices need an AI endpoint you choose',
    de: 'Quelloffene Videoübersetzung mit zweisprachigen Untertiteln und optionaler Vertonung; die Spracherkennung läuft auf Ihrem Rechner, Übersetzung und die meisten Stimmen brauchen einen KI-Dienst Ihrer Wahl',
    fr: 'Traduction vidéo libre avec sous-titres bilingues et doublage en option ; la reconnaissance vocale tourne sur votre ordinateur, la traduction et la plupart des voix passent par un service d\'IA de votre choix',
    ja: '二か国語字幕とオプションの吹き替えに対応するオープンソースの動画翻訳。音声認識は手元のパソコンで動き、翻訳と多くの音声は自分で選ぶAIエンドポイントを使います',
    zh: '开源视频翻译工具，提供双语字幕和可选配音；语音识别在你的电脑上运行，翻译和大多数配音声音需要你自己选择的 AI 接口',
    es: 'Traducción de vídeo de código abierto con subtítulos bilingües y doblaje opcional; el reconocimiento de voz se ejecuta en tu ordenador, la traducción y la mayoría de las voces usan un servicio de IA que eliges',
    pt: 'Tradução de vídeo de código aberto com legendas bilíngues e dublagem opcional; o reconhecimento de fala roda no seu computador, a tradução e a maioria das vozes usam um serviço de IA que você escolhe',
    ar: 'ترجمة فيديو مفتوحة المصدر بترجمات ثنائية اللغة ودبلجة اختيارية؛ يعمل التعرف على الكلام على جهازك، بينما تحتاج الترجمة ومعظم الأصوات إلى خدمة ذكاء اصطناعي تختارها',
    ko: '이중 언어 자막과 선택형 더빙을 제공하는 오픈소스 영상 번역 도구. 음성 인식은 내 컴퓨터에서 실행되고, 번역과 대부분의 음성은 직접 고른 AI 엔드포인트를 사용합니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://videolingo.io/en/terms',
  reviewSlug: 'videolingo-review',
  pqReview: {
    date: '2026-12-20',
    version: '3.2.0',
    versionSourceUrl: 'https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0',
  },
  // Comparison (speech-to-text segment), verified 2026-12-20 against the README/docs: only the local HTTP API is explicitly stated. Everything else (languages, speaker labels, CPU use) is unstated or qualified, so omitted.
  compare: { apiServer: true, subtitles: true }, // README "HTTP API": `uv run start.py --api`, interactive docs at localhost:8000/docs
  verdict: 'Best for people who want one open-source pipeline from a video to bilingual subtitles and optional dubbing, with local speech recognition, and who can bring their own translation endpoint; limited by a translation step that needs an OpenAI-compatible model returning structured JSON, mostly online voices, several GB of model downloads, and by PromptQuorum not having tested translation or dubbing quality.',
  lastVerifiedDate: '2026-12-20',
  lastUpstreamUpdate: '2026-12-17', // GitHub API pushed_at 2026-12-17T10:56Z; latest release v3.2.0 2026-11-13
  lastUpstreamUpdateSource: 'https://github.com/Huanshere/VideoLingo/commits/main (last push 2026-12-17; latest release v3.2.0, 2026-11-13)',
}
