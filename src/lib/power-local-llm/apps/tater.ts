// Local AI App Directory — Tater, self-hosted home AI assistant (chat, voice satellites, smart-home and media tools); AGPL-3.0.
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: taterassistant.com (home, mobile app privacy page effective 2026-08-23; robots.txt has no Disallow),
// github.com/TaterTotterson/Tater (README, docs/installation.md, docs/models_and_media.md, docs/accounts.md, TRADEMARKS.md, AGPL-3.0 licence, release v3.1.2 published 2026-12-19).
// TRADEMARKS.md names "Tater Totterson AI LLC" and a pending US trademark application, but no address or headquarters; privacy page names no country -> hqCountry unset.
// Little Spud (iOS/Android) is a companion remote for a Tater server, not a local-LLM chat app; platforms list the server and Mac app only.
// Last upstream update: 2026-12-19 (release v3.1.2) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tater',
  name: 'Tater',
  categories: ['personal-assistants', 'smart-home-ai'],
  interfaces: ['web', 'desktop', 'mobile'],
  locality: 'local', // server, models (llama.cpp), data and media generation run on the user's own hardware; chat can also use any OpenAI-compatible server the user picks
  platforms: ['mac', 'linux', 'selfhosted', 'rpi'], // Mac app (Apple Silicon, macOS 15+), Docker (CPU/NVIDIA/AMD), Unraid, Home Assistant add-on, Raspberry Pi image
  worksWith: ['Home Assistant', 'Ollama', 'LM Studio', 'llama.cpp'],
  engine: 'builtin', // llama.cpp is built during setup; can also connect to Ollama, LM Studio, LocalAI, Lemonade or vLLM
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 50, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'serve'],
  url: 'taterassistant.com',
  storeLinks: {
    web: 'https://taterassistant.com',
    github: 'https://github.com/TaterTotterson/Tater',
    appStore: 'https://apps.apple.com/app/little-spud/id6781400718',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.tatertotterson.littlespud.android',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: GitHub release v3.1.2 ships Tater-v3.1.2.dmg (Apple Silicon, macOS 15 or newer per taterassistant.com); Linux uses Docker images ghcr.io/tatertotterson/tater (:latest CPU, :nvidia, :amd), Unraid Community Apps, a Home Assistant add-on or setup_tater.sh from source',
  tagline: {
    en: 'Self-hosted home AI assistant with chat, voice satellites, smart-home and media tools; per its docs login runs over plain HTTP on your network, Mac app needs Apple Silicon',
    de: 'Selbst gehosteter KI-Assistent für zuhause mit Chat, Sprachsatelliten, Smart-Home- und Medienwerkzeugen; Login läuft laut Doku im Heimnetz über unverschlüsseltes HTTP, Mac-App braucht Apple Silicon',
    fr: 'Assistant d’IA domestique auto-hébergé avec chat, satellites vocaux, domotique et outils multimédias ; la connexion passe, selon sa doc, en HTTP non chiffré sur votre réseau, l’app Mac exige Apple Silicon',
    ja: 'チャット、音声サテライト、スマートホームやメディア生成を備えたセルフホスト型の家庭用AIアシスタント。ログインはドキュメントによると自宅ネットワーク内では暗号化なしのHTTP、MacアプリはApple Siliconが必要',
    zh: '自托管的家庭 AI 助手，带聊天、语音卫星设备、智能家居和媒体生成工具；据文档局域网内登录使用未加密的 HTTP，Mac 应用需要 Apple 芯片',
    es: 'Asistente de IA doméstico autoalojado con chat, satélites de voz, domótica y herramientas multimedia; según su documentación el inicio de sesión usa HTTP sin cifrar en su red, la app de Mac exige Apple Silicon',
    pt: 'Assistente de IA doméstico auto-hospedado com chat, satélites de voz, casa inteligente e ferramentas de mídia; segundo a documentação o acesso usa HTTP sem criptografia na sua rede, o app de Mac exige Apple Silicon',
    ar: 'مساعد ذكاء اصطناعي منزلي تستضيفه بنفسك مع دردشة وأقمار صوتية وأدوات للمنزل الذكي والوسائط؛ بحسب وثائقه يعمل تسجيل الدخول عبر HTTP غير مشفّر داخل شبكتك، وتطبيق Mac يتطلب Apple Silicon',
    ko: '채팅, 음성 위성 기기, 스마트홈과 미디어 생성 도구를 갖춘 자체 호스팅 가정용 AI 비서. 문서에 따르면 로그인은 집 네트워크에서 암호화되지 않은 HTTP로 동작하고 Mac 앱은 Apple Silicon 필요',
  },
  compare: { localLlm: true, voice: true, toolUse: true, },
  reviewSlug: 'tater-review',
  pqReview: { date: '2026-12-25', version: '3.1.2', versionSourceUrl: 'https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2' },
  mcpSupport: false,
  // No compare block: Tater is not named in a compare-schema.ts segment tools list.
  verdict: 'Best for home-lab users who want one self-hosted assistant for chat, voice rooms, smart-home actions and media generation on their own hardware; limited by a login that per its docs runs over unencrypted HTTP unless you add HTTPS or a VPN, a Mac app that needs Apple Silicon and macOS 15, a decision router that is English-only, multi-gigabyte media models and statements PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/TaterTotterson/Tater/releases/tag/v3.1.2',
}
