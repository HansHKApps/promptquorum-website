// Local AI App Directory — TTS WebUI (layer: web interface for text-to-speech, audio and music models)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from github.com/rsxdalv/TTS-WebUI (README, LICENSE, release core-v3.0.0, documentation/core-rewrite),
// core/internal/gpu/gpu.go, the winget manifest TTS-WebUI.Ignition 3.0.0 (moniker tts-webui) and ttswebui.com (home,
// installation, models). The website has no privacy-policy or imprint page (404), so no HQ country is set.
// Last upstream update: commit on main 2026-12-23; latest release core-v3.0.0 2026-12-09 -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tts-webui',
  name: 'TTS WebUI',
  categories: ['text-to-speech'],
  interfaces: ['web', 'cli'],
  exposesApi: true, // built-in OpenAI-compatible speech API (README, Integrations)
  locality: 'local', // engines run on the user's computer; the built-in MiniMax Cloud TTS and a cloud LLM in the Assistant tab are optional
  platforms: ['mac', 'win', 'linux'], // release core-v3.0.0 ships darwin, windows and linux binaries (amd64 + arm64)
  worksWith: ['OpenAI API'],
  engine: 'builtin', // installs and runs the engines itself, each in its own venv
  license: 'MIT', // code only; model weights and some dependencies carry other licences (README)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum stated; 2-8 GB disk per model (README)
  stars: 3338, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'serve'],
  url: 'ttswebui.com',
  storeLinks: {
    web: 'https://ttswebui.com/',
    github: 'https://github.com/rsxdalv/TTS-WebUI',
  },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'README "Using the zip": download tts-webui-installer.zip, extract, run tts-webui.exe on Windows or double-click start_tts_webui.command on macOS; winget install tts-webui also documented; Linux runs ./tts-webui launch --start in a terminal; release core-v3.0.0 assets tts-webui-windows-amd64.exe, -darwin-arm64, -linux-amd64; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'MIT-licensed web interface that installs and runs many text-to-speech, music and voice-conversion models on your own computer',
    de: 'Weboberfläche unter MIT-Lizenz, die viele Modelle für Sprachausgabe, Musik und Stimmumwandlung auf dem eigenen Rechner installiert und ausführt',
    fr: 'Interface web sous licence MIT qui installe et exécute de nombreux modèles de synthèse vocale, de musique et de conversion de voix sur votre ordinateur',
    ja: '多数の音声合成・音楽生成・声質変換モデルを自分のPCにインストールして実行できる、MITライセンスのWebインターフェース',
    zh: 'MIT 许可的网页界面，可在自己的电脑上安装并运行多种语音合成、音乐生成和声音转换模型',
    es: 'Interfaz web con licencia MIT que instala y ejecuta muchos modelos de voz, música y conversión de voz en tu propio equipo',
    pt: 'Interface web sob licença MIT que instala e executa vários modelos de voz, música e conversão de voz no seu próprio computador',
    ar: 'واجهة ويب برخصة MIT تثبّت على حاسوبك نماذج كثيرة لتحويل النص إلى كلام وتوليد الموسيقى وتحويل الصوت وتشغّلها',
    ko: '여러 음성 합성, 음악 생성, 음성 변환 모델을 내 컴퓨터에 설치해 실행하는 MIT 라이선스 웹 인터페이스',
  },
  reviewSlug: 'tts-webui-review',
  pqReview: { date: '2026-12-25', version: '3.0.0', versionSourceUrl: 'https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0' },
  // Comparison attributes: website models page names voice cloning (Tortoise); README Integrations names the local API.
  // A missing key = not stated, never false. languages, streaming and cpuUsable vary by engine and are left unset.
  compare: { voiceCloning: true, apiServer: true },
  verdict: 'Best for people who want to try many local speech and music models from one interface and are willing to check each model licence and manage large downloads; limited by engine-by-engine installs, 2-8 GB per model and a 3.0 launcher the website still labels beta.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // latest commit on main (GitHub API, read 2026-12-25); release core-v3.0.0 2026-12-09
  lastUpstreamUpdateSource: 'https://github.com/rsxdalv/TTS-WebUI/commits/main',
}
