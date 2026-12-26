// Local AI App Directory — AutoClip by zhouxiaoka (layer: AI clip maker, long video to captioned short clips)
// Added 2026-12-25 (owner batch). No maker outreach, no founder badge, no hands-on testing.
// Read 2026-12-25: autoclip.tv (home, llms.txt, llms-full.txt), README, docs/PRIVACY.en.md (updated 2026-12-19, self-described template draft),
// docs/DOCKER.en.md, release v1.8.2, issues of github.com/zhouxiaoka/autoclip. autoclip.tv/privacy is a 404; no impressum.
// Locality 'hybrid': analysis uses a cloud provider or local Ollama/LM Studio as the user chooses; cutting and rendering are local.
// HQ CN: the privacy policy is drafted under China's PIPL, Cybersecurity Law and Data Security Law and treats transfers out of mainland China
// as cross-border (owner rule: a country named by the policy's governing law is used).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'autoclip',
  name: 'AutoClip',
  categories: ['video-editing', 'subtitles-dubbing', 'mcp-servers-skills'],
  interfaces: ['desktop', 'cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // mac Apple Silicon and Windows x64 installers; Linux/Intel Mac through Docker
  worksWith: ['Ollama', 'LM Studio', 'Whisper', 'Gemini', 'DeepSeek', 'Claude Code', 'Cursor', 'OpenCode'],
  engine: 'both',
  license: 'MIT',
  price: 'free', // software free; cloud providers bill their own usage
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 25040, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'agent'],
  url: 'autoclip.tv',
  storeLinks: {
    web: 'https://autoclip.tv/en/',
    github: 'https://github.com/zhouxiaoka/autoclip',
  },
  mcpSupport: true, // README and website: MCP server (uvx autoclip-mcp)
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Release v1.8.2 assets AutoClip.Desktop_1.8.2_aarch64.dmg and AutoClip.Desktop_1.8.2_x64-setup.exe (Windows unsigned); Linux via docker compose; checked 2026-12-25',
  tagline: {
    en: 'Free open-source desktop app that cuts long videos into captioned short clips, with local or cloud models',
    de: 'Kostenlose Open-Source-App, die lange Videos in untertitelte Kurzclips schneidet, mit lokalen oder Cloud-Modellen',
    fr: 'Application open source gratuite qui découpe de longues vidéos en clips courts sous-titrés, avec modèles locaux ou cloud',
    ja: '長い動画を字幕付きの短いクリップに切り出す無料のオープンソースアプリ。ローカルとクラウドのモデルに対応',
    zh: '免费开源桌面应用，把长视频剪成带字幕的短片，支持本地或云端模型',
    es: 'App gratuita de código abierto que corta vídeos largos en clips cortos subtitulados, con modelos locales o en la nube',
    pt: 'App gratuito de código aberto que corta vídeos longos em clipes curtos legendados, com modelos locais ou na nuvem',
    ar: 'تطبيق مجاني مفتوح المصدر يقص الفيديوهات الطويلة إلى مقاطع قصيرة مترجمة بنماذج محلية أو سحابية',
    ko: '긴 영상을 자막이 있는 짧은 클립으로 자르는 무료 오픈 소스 앱, 로컬·클라우드 모델 지원',
  },
  reviewSlug: 'autoclip-review',
  // ai-video-editing segment, verified against README, website and llms-full.txt on 2026-12-25; timeline/upscaling not stated as such, so unset.
  compare: { captions: true, autoClips: true, batch: true, mcp: true, ollama: true, webUi: true, cliTool: true, dockerDeploy: true },
  pqReview: {
    date: '2026-12-25',
    version: '1.8.2',
    versionSourceUrl: 'https://github.com/zhouxiaoka/autoclip/releases/tag/v1.8.2',
  },
  verdict: 'Best for creators with long talking videos who want short clips without a subscription and can pick a local or cloud model; limited by analytics and crash reports that start on, no Intel Mac installer, an unsigned Windows build and cloud features that send subtitle text to the chosen provider.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commit on main, read 2026-12-25 (latest release v1.8.2, 2026-12-23)
  lastUpstreamUpdateSource: 'https://github.com/zhouxiaoka/autoclip/commits/main',
}
