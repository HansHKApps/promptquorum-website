// Directory tile: MindRoom (AI agents in Matrix chat rooms)
// Verified 2026-12-25, no hands-on testing. Sources: https://mindroom.chat, https://github.com/mindroom-ai/mindroom
// (README, release v2026.12.696 of 2026-12-25), https://docs.mindroom.chat (macOS app, privacy, security posture).
// License Apache-2.0 (saas-platform/ under BSL 1.1). HQ: no country named on any page, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mindroom',
  name: 'MindRoom',
  categories: ['personal-assistants', 'chat-app-bots'],
  interfaces: ['desktop', 'web', 'mobile', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'ios', 'android', 'selfhosted'],
  worksWith: ['Ollama', 'llama.cpp', 'MCP'],
  engine: 'both',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 452,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'mindroom.chat',
  storeLinks: {
    web: 'https://mindroom.chat',
    github: 'https://github.com/mindroom-ai/mindroom',
    appStore: 'https://apps.apple.com/us/app/mindroom-ai/id6760272172',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.mindroom_ai.app',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: GitHub README quick start (github.com/mindroom-ai/mindroom), one command on Mac and Linux',
  installOn: ['mac', 'linux'],
  exposesApi: true,
  mcpSupport: true,
  tagline: {
    en: 'AI agents you message in Matrix chats; the quick start relays messages via a hosted server.',
    de: 'KI-Agenten im Matrix-Chat; der Schnellstart leitet Nachrichten über einen gehosteten Server.',
    fr: 'Agents d\'IA dans Matrix ; le démarrage rapide relaie les messages par un serveur hébergé.',
    es: 'Agentes de IA en chats Matrix; el inicio rápido pasa los mensajes por un servidor alojado.',
    pt: 'Agentes de IA em chats Matrix; o início rápido passa as mensagens por um servidor hospedado.',
    ja: 'Matrixのチャットで話すAIエージェント。簡易導入ではホスト型サーバーが中継。',
    zh: '在 Matrix 聊天中使用的 AI 智能体；快速安装经托管服务器转发消息。',
    ar: 'وكلاء ذكاء اصطناعي في محادثات Matrix؛ البدء السريع ينقل الرسائل عبر خادم مستضاف.',
    ko: 'Matrix 채팅에서 쓰는 AI 에이전트. 빠른 시작은 호스팅 서버로 메시지를 중계합니다.',
  },
  reviewSlug: 'mindroom-review',
  pqReview: { date: '2026-12-25', version: '2026.12.696', versionSourceUrl: 'https://github.com/mindroom-ai/mindroom/releases' },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, mcp: true, ollama: true, dockerDeploy: true },
  verdict: 'Agents you chat with like contacts. Decide first whether the hosted relay server is acceptable, or self-host the whole stack.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/mindroom-ai/mindroom/releases',
}
