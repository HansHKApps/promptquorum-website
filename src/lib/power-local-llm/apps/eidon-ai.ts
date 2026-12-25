// Local AI App Directory — Eidon AI (Quack6765/Eidon-AI), self-hosted chat and agent app. Added 2026-12-25; no maker outreach, no founder badge.
// Facts verified 2026-12-25 against: eidonai.app, GitHub README, docs/features.md, docs/configuration.md, docs/providers.md,
// release v5.1.6 (2026-11-10) and the commit list (last substantive commit 2026-11-13). Not tested.
// No privacy policy or imprint found on eidonai.app (404) and the maintainer profile states no location: no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'eidon-ai',
  name: 'Eidon AI',
  categories: ['general-chat-clients', 'autonomous-agents'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted server; models are cloud providers or a local OpenAI-compatible server such as Ollama / LM Studio
  platforms: ['linux', 'web', 'selfhosted'], // one Docker image, used in the browser (installable PWA)
  worksWith: ['Ollama', 'LM Studio', 'Anthropic', 'OpenAI-compatible APIs'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum stated by the project
  stars: 51, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'docs'],
  url: 'eidonai.app',
  storeLinks: {
    web: 'https://eidonai.app',
    github: 'https://github.com/Quack6765/Eidon-AI',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README quick start: export three secrets, then `docker run` of ghcr.io/quack6765/eidon-ai (Docker Compose also documented); checked 2026-12-25 (not run)',
  tagline: {
    en: 'Self-hosted chat and AI agent team in one Docker container, with a browser, memory and scheduled tasks',
    de: 'Selbst gehosteter Chat mit KI-Agententeam in einem Docker-Container, mit Browser, Gedächtnis und geplanten Aufgaben',
    fr: 'Chat et équipe d’agents IA auto-hébergés dans un conteneur Docker, avec navigateur, mémoire et tâches planifiées',
    ja: 'ブラウザー、記憶、予約タスクを備えた、1つのDockerコンテナで動くセルフホスト型のチャットとAIエージェントチーム',
    zh: '单个 Docker 容器中的自托管聊天与 AI 智能体团队，带浏览器、记忆和定时任务',
    es: 'Chat y equipo de agentes de IA autoalojados en un contenedor Docker, con navegador, memoria y tareas programadas',
    pt: 'Chat e equipe de agentes de IA auto-hospedados num contêiner Docker, com navegador, memória e tarefas agendadas',
    ar: 'دردشة وفريق وكلاء ذكاء اصطناعي ذاتي الاستضافة في حاوية Docker واحدة مع متصفح وذاكرة ومهام مجدولة',
    ko: '브라우저, 기억, 예약 작업을 갖춘 하나의 Docker 컨테이너 기반 자체 호스팅 채팅·AI 에이전트 팀',
  },
  reviewSlug: 'eidon-ai-review',
  pqReview: { date: '2026-12-25', version: '5.1.6', versionSourceUrl: 'https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6' },
  // Only explicitly stated attributes; a missing key = not stated, never false. sandbox omitted: conditional on the host kernel.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, dockerDeploy: true, multiUser: true, customEndpoint: true, fileChat: true, mcp: true },
  verdict: 'Best for Docker users who want everyday chat and task-running agents in one self-hosted app; shell commands in regular chats are not sandboxed and the bot sandbox depends on the Linux kernel. PromptQuorum did not test it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-13', // newer of release v5.1.6 (2026-11-10) and last substantive commit (GitHub API, read 2026-12-25)
  lastUpstreamUpdateSource: 'https://github.com/Quack6765/Eidon-AI',
}
