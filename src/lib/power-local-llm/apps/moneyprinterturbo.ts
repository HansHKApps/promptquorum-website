// Local AI App Directory — MoneyPrinterTurbo (layer: automated short-video maker)
// Added 2026-12-25 (owner's list; very popular GitHub project, no separate website: repository homepage field empty, no site in README).
// Facts verified 2026-12-25 against README (EN/ZH), desktop/README.md, config.example.toml, release v1.3.13, issues #1907/#1874, GitHub API.
// No compare block: the video-editing comparison segment lists fixed tools only. No privacy policy or imprint found: no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'moneyprinterturbo',
  name: 'MoneyPrinterTurbo',
  categories: ['video-editing', 'subtitles-dubbing'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // app and rendering run on the machine; LLM local via Ollama or cloud; default voice (Edge TTS) and stock footage are online services
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true },
  stars: 150789,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'image'],
  url: 'github.com/harry0703/MoneyPrinterTurbo',
  storeLinks: {
    github: 'https://github.com/harry0703/MoneyPrinterTurbo',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.3.13 assets MoneyPrinterTurbo-Desktop-macos-arm64.zip, -windows-x64.zip, -ubuntu-x64.zip (self-contained apps, extract and open); README "Download the Desktop App"; checked 2026-12-25',
  tagline: {
    en: 'Free MIT-licensed tool that turns a topic into a narrated, subtitled short video; runs on your computer, with local Ollama or cloud models',
    de: 'Kostenloses Werkzeug unter MIT-Lizenz, das aus einem Thema ein vertontes Kurzvideo mit Untertiteln baut; mit lokalem Ollama oder Cloud-Modellen',
    fr: 'Outil gratuit sous licence MIT qui transforme un thème en vidéo courte commentée et sous-titrée, avec Ollama en local ou des modèles cloud',
    ja: 'テーマから字幕とナレーション付きの短尺動画を作るMITライセンスの無料ツール。OllamaのローカルモデルかクラウドAIを利用',
    zh: 'MIT 许可的免费工具，按主题生成带配音和字幕的短视频，可用本地 Ollama 或云端模型',
    es: 'Herramienta gratuita con licencia MIT que convierte un tema en un vídeo corto narrado y subtitulado, con Ollama local o modelos en la nube',
    pt: 'Ferramenta gratuita sob licença MIT que transforma um tema em vídeo curto narrado e legendado, com Ollama local ou modelos na nuvem',
    ar: 'أداة مجانية برخصة MIT تحوّل موضوعا إلى فيديو قصير بتعليق صوتي وترجمة، بنماذج Ollama محلية أو سحابية',
    ko: '주제를 음성과 자막이 있는 짧은 영상으로 만드는 MIT 라이선스 무료 도구. 로컬 Ollama 또는 클라우드 모델 사용',
  },
  reviewSlug: 'moneyprinterturbo-review',
  pqReview: { date: '2026-12-25', version: '1.3.13', versionSourceUrl: 'https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13' },
  verdict: 'Best for creators and developers who want to automate narrated short videos and will swap the bundled music and review each result; limited by cloud-leaning defaults, an Apple Silicon-only Mac build and unclear rights for part of the default music.',
  compare: { captions: true, voiceover: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commits on main 2026-12-25 and release v1.3.13 on 2026-12-15 -> NOT stale
  lastUpstreamUpdateSource: 'https://github.com/harry0703/MoneyPrinterTurbo/commits/main',
}
