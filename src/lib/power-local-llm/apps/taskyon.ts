// Local AI App Directory — Taskyon (layer: local-first AI task workspace with tools)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: taskyon-review.
// Facts read 2026-12-25 from taskyon.space and github.com/Xyntopia/taskyon at v0.6.1 (README, user docs, taskyon_settings.json, docker-compose.yml, LICENSE).
// Locality 'hybrid': the settings file preselects the Taskyon-hosted provider; local OpenAI-compatible servers are a user choice.
// Price 'freemium': MIT code, limited free key shipped for the hosted provider; the docs mention a commercial app with a credit balance.
// HQ flag US: GitHub organisation profile of Xyntopia LLC ("United States of America"). No privacy policy or imprint found on taskyon.space or xyntopia.com.
// Last upstream update: 2026-10-25 (commits on the default branch; tag v0.6.1 2026-10-23) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'taskyon',
  name: 'Taskyon',
  categories: ['general-chat-clients', 'agent-frameworks'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['web', 'selfhosted'], // no built desktop download published on 2026-12-25
  worksWith: ['Ollama', 'LM Studio', 'LocalAI', 'vLLM', 'OpenAI API', 'OpenRouter', 'MCP', 'Docker', 'Pyodide'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum published
  stars: 56, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'taskyon.space',
  storeLinks: { web: 'https://taskyon.space', github: 'https://github.com/Xyntopia/taskyon' },
  installEffort: 'hosted',
  installEvidence: 'Checked 2026-12-25: taskyon.space serves the web app; self-hosting is documented as yarn install / yarn dev (Node.js 20+) or Docker Compose from the repository. No GitHub release assets and no desktop download.',
  lastUpstreamUpdate: '2026-10-25',
  lastUpstreamUpdateSource: 'https://github.com/Xyntopia/taskyon/commits/taskyon',
  pqReview: { date: '2026-12-25', version: '0.6.1', versionSourceUrl: 'https://github.com/Xyntopia/taskyon/releases/tag/v0.6.1' },
  hqCountry: 'US',
  hqCountrySource: 'https://github.com/Xyntopia',
  // Verified 2026-12-25 against README and user docs; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, customEndpoint: true, fileChat: true, mcp: true, toolCalling: true, dockerDeploy: true },
  verdict: 'Best for developers who want a traceable task tree with their own tools and MIT code; version 0.6.1 preselects a hosted provider, so switch to a local server before private work.',
  tagline: {
    en: 'Local-first AI workspace that keeps chats and tool runs as a task tree; the preset provider is hosted, local model servers can be selected',
    de: 'Local-first-KI-Arbeitsplatz, der Chats und Werkzeugläufe als Aufgabenbaum speichert; voreingestellt ist ein gehosteter Anbieter, lokale Server sind wählbar',
    fr: 'Espace de travail IA local-first qui garde échanges et outils en arbre de tâches ; fournisseur hébergé par défaut, serveur local au choix',
    es: 'Espacio de trabajo de IA local-first que guarda chats y herramientas como árbol de tareas; el proveedor predefinido es alojado y puedes elegir uno local',
    pt: 'Espaço de trabalho de IA local-first que guarda conversas e ferramentas em árvore de tarefas; o provedor padrão é hospedado e dá para escolher um local',
    ja: '対話とツール実行をタスクの木で残すローカルファーストのAI作業環境。初期設定はホスト型で、ローカルのモデルサーバーも選べます',
    zh: '本地优先的 AI 工作区，把对话和工具运行保存为任务树；默认服务商为托管服务，也可改用本地模型服务器',
    ar: 'مساحة عمل ذكاء اصطناعي محلية أولًا تحفظ المحادثات وتشغيل الأدوات كشجرة مهام؛ المزوّد الافتراضي مستضاف ويمكن اختيار خادم محلي',
    ko: '대화와 도구 실행을 작업 트리로 남기는 로컬 우선 AI 작업 공간. 기본 제공자는 호스팅이며 로컬 모델 서버를 고를 수 있습니다',
  },
  reviewSlug: 'taskyon-review',
  lastVerifiedDate: '2026-12-25',
}
