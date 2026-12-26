// Local AI App Directory — AstrBot (layer: self-hosted agent chatbot platform for messaging apps; AI angle = Ollama and LM Studio support)
// Added 2026-12-25 from the owner's request. No maker outreach; no founder-review badge; not hands-on tested. Review: astrbot-review.
// Facts read 2026-12-25 from astrbot.app, the AstrBotDevs/AstrBot README, EULA.md, docs/en, astrbot/core/config/default.py,
// astrbot/core/utils/metrics.py, release v4.30.5 (2026-12-16), AstrBot-desktop README + release assets and the GitHub Advisory Database.
// Website: the repository homepage field, the README "Documentation" link and FIRST_NOTICE ("official website") name astrbot.app.
// Last upstream update: 2026-12-25 (substantive commit on master; latest release v4.30.5 of 2026-12-16) -> NOT stale.
// HQ: no privacy policy or imprint page found (site and EULA name only "AstrBot Team") -> no flag.
// Care: disable_metrics defaults to false (metrics.py adds host name + installation ID); dashboard host defaults to 0.0.0.0:6185.
// compare (assistants segment): localLlm (README: Ollama, LM Studio), voice (README: STT/TTS services), toolUse (agent sandbox docs).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'astrbot',
  name: 'AstrBot',
  categories: ['chat-app-bots', 'personal-assistants'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // self-hosted; models and chat platforms can be cloud services, local models via Ollama or LM Studio
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Claude', 'Gemini', 'Dify', 'Telegram', 'Slack', 'Discord', 'WeChat'],
  engine: 'external', // no model bundled
  license: 'AGPL-3.0',
  price: 'free', // EULA: the team provides no paid services through the project
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 48819, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'astrbot.app',
  storeLinks: { web: 'https://astrbot.app', github: 'https://github.com/AstrBotDevs/AstrBot' },
  installEffort: 'installer',
  installEvidence: 'AstrBot-desktop release v4.30.5 ships windows setup.exe (amd64/arm64), macOS .dmg, Linux AppImage/deb/rpm; the README and docs.astrbot.app list it as the desktop deployment; checked 2026-12-25 (files not downloaded)',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/AstrBotDevs/AstrBot/commits/master',
  pqReview: { date: '2026-12-25', version: '4.30.5', versionSourceUrl: 'https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.5' },
  compare: { localLlm: true, voice: true, toolUse: true, ollama: true, dockerDeploy: true },
  verdict: 'Best for people who want one self-hosted bot across many chat apps and will check its settings; usage metrics with the host name are on by default and the dashboard listens on all interfaces.',
  tagline: {
    en: 'Open-source agent chatbot platform for QQ, Telegram, Slack, Discord, WeChat and more; the README lists Ollama and LM Studio for local models',
    de: 'Open-Source-Plattform für Agenten-Chatbots in QQ, Telegram, Slack, Discord, WeChat und mehr; die README nennt Ollama und LM Studio für lokale Modelle',
    fr: 'Plateforme open source de chatbots agents pour QQ, Telegram, Slack, Discord, WeChat et d’autres ; le README cite Ollama et LM Studio pour les modèles locaux',
    ja: 'QQ、Telegram、Slack、Discord、WeChatなどに対応するオープンソースのエージェント型ボット基盤。READMEはローカルモデル用にOllamaとLM Studioを挙げています',
    zh: '开源智能体聊天机器人平台，支持 QQ、Telegram、Slack、Discord、微信等；README 列出可用 Ollama 和 LM Studio 运行本地模型',
    es: 'Plataforma de código abierto de chatbots con agentes para QQ, Telegram, Slack, Discord, WeChat y más; el README cita Ollama y LM Studio para modelos locales',
    pt: 'Plataforma de código aberto de chatbots com agentes para QQ, Telegram, Slack, Discord, WeChat e outros; o README cita Ollama e LM Studio para modelos locais',
    ar: 'منصة مفتوحة المصدر لبوتات المحادثة القائمة على الوكلاء في QQ وTelegram وSlack وDiscord وWeChat وغيرها؛ يذكر README أداتي Ollama وLM Studio للنماذج المحلية',
    ko: 'QQ, Telegram, Slack, Discord, WeChat 등을 지원하는 오픈소스 에이전트 챗봇 플랫폼. README는 로컬 모델용으로 Ollama와 LM Studio를 안내합니다',
  },
  reviewSlug: 'astrbot-review',
  lastVerifiedDate: '2026-12-25',
}
