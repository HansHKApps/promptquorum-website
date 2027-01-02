// Local AI App Directory — AI Short Video Factory by YILS-LIN (layer: video editing / short-video maker; open-source desktop app, AGPL-3.0).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: short-video-factory-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: short-video-factory.yils.blog (home, introduction, download, manual), github.com/YILS-LIN/short-video-factory (README.en.md, LICENSE,
// package.json, GitHub API, Releases v1.4.0 to v1.5.0, commits), github.com/rany2/edge-tts (README).
// Notes:
// - Locality 'hybrid': video processing runs on the machine; script generation uses an LLM you configure: 30+ cloud provider presets (OpenAI-compatible API format) or the
//   Ollama and LM Studio presets for locally hosted models (release 1.5.0); voice-over uses EdgeTTS (README roadmap + acknowledgements credit the edge-tts libraries,
//   which are clients for Microsoft Edge's online text-to-speech service per their README). No network capture, not tested.
// - Licence: AGPL-3.0 (LICENSE file, GitHub API). No price: donations only; Shengsuan Yun is a named sponsor and a built-in provider preset (README).
// - HQ: UNSET. The website and README have no privacy policy, terms, imprint or company address (privacy/terms URLs return 404); developer is the individual YILS-LIN. Owner to decide.
// - Version 1.5.0 (release 2026-12-12). Last upstream update 2026-12-29 (newest commit, GitHub API, read 2027-01-01) -> NOT stale (3-month rule).
// - No compare block: video-editing has no comparison segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'short-video-factory',
  name: 'AI Short Video Factory',
  categories: ['video-editing', 'subtitles-dubbing'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'DeepSeek', 'Gemini', 'Edge TTS'],
  engine: 'external',
  license: 'AGPL-3.0', // LICENSE file + GitHub API, 2026-12-22
  price: 'free', // no paid plan listed on the website or README; donation links only (2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6523, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'short-video-factory.yils.blog',
  storeLinks: {
    web: 'https://short-video-factory.yils.blog/en/',
    github: 'https://github.com/YILS-LIN/short-video-factory',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'GitHub Releases v1.5.0 (2026-12-12, latest, not a pre-release): short-video-factory-1.5.0-win-x64-setup.exe, -mac-universal-installer.dmg and -linux-x86_64.AppImage; the download page lists the same three files. Checked 2026-12-22.',
  lastUpstreamUpdate: '2026-12-29',
  lastUpstreamUpdateSource: 'https://github.com/YILS-LIN/short-video-factory/commits',
  pqReview: { date: '2026-12-22', version: '1.5.0', versionSourceUrl: 'https://github.com/YILS-LIN/short-video-factory/releases/tag/v1.5.0' },
  tagline: {
    en: 'Open-source desktop app (AGPL-3.0) that turns a prompt and your clips into short videos with script, voice-over and subtitles; the script LLM can be a cloud provider or a local Ollama or LM Studio model',
    de: 'Quelloffene Desktop-App (AGPL-3.0), die aus einem Prompt und Ihren Clips Kurzvideos mit Skript, Sprechertext und Untertiteln erstellt; das Skript-LLM kann ein Cloud-Anbieter oder ein lokales Ollama- oder LM-Studio-Modell sein',
    fr: 'Application de bureau open source (AGPL-3.0) qui transforme un prompt et vos clips en vidéos courtes avec script, voix off et sous-titres ; le LLM du script peut être un fournisseur cloud ou un modèle local Ollama ou LM Studio',
    ja: 'プロンプトと手持ちのクリップから、台本・ナレーション・字幕付きのショート動画を作るオープンソースのデスクトップアプリ（AGPL-3.0）。台本用LLMはクラウド事業者でも、ローカルのOllamaやLM Studioのモデルでも使えます',
    zh: '开源桌面应用（AGPL-3.0），根据提示词和你的素材生成带文案、配音和字幕的短视频；文案所用的 LLM 可以是云端服务商，也可以是本地的 Ollama 或 LM Studio 模型',
    es: 'Aplicación de escritorio de código abierto (AGPL-3.0) que convierte un prompt y tus clips en vídeos cortos con guion, voz en off y subtítulos; el LLM del guion puede ser un proveedor en la nube o un modelo local de Ollama o LM Studio',
    pt: 'Aplicativo de desktop de código aberto (AGPL-3.0) que transforma um prompt e seus clipes em vídeos curtos com roteiro, narração e legendas; o LLM do roteiro pode ser um provedor na nuvem ou um modelo local do Ollama ou do LM Studio',
    ar: 'تطبيق مكتبي مفتوح المصدر (AGPL-3.0) يحوّل موجّهًا ومقاطعك إلى فيديوهات قصيرة بنص وتعليق صوتي وترجمة نصية؛ ويمكن أن يكون نموذج اللغة الخاص بالنص مزوّدًا سحابيًا أو نموذجًا محليًا عبر Ollama أو LM Studio',
    ko: '프롬프트와 가지고 있는 클립으로 대본, 음성 해설, 자막이 있는 숏폼 영상을 만들어 주는 오픈소스 데스크톱 앱(AGPL-3.0). 대본용 LLM은 클라우드 제공업체나 로컬 Ollama·LM Studio 모델을 쓸 수 있습니다',
  },
  reviewSlug: 'short-video-factory-review',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { captions: true, voiceover: true, batch: true },
  lastVerifiedDate: '2026-12-22',
}
