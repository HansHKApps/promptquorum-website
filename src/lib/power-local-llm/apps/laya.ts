// Local AI App Directory — Laya (layer: open-source, local-first AI notification command center for work tools: Slack, Gmail, GitHub, Jira, Linear, Notion, Outlook, Calendar, Bitbucket, Trello; Ollama and LM Studio or cloud models).
// Added 2026-12-23 on an owner request (laya.aay.sh). Project chosen: aayushch/laya (desktop app, site laya.aay.sh). NOT the other projects called "laya" (e.g. the NandhaKishorM/laya model family; the README warns that the PyPI package "laya" is unrelated).
// Facts read 2026-12-23 from the aayushch/laya README, the GitHub API (Apache-2.0, 862 stars, latest release v3.2.1 published 2026-12-22 with .dmg aarch64 + x64, .exe, .msi, .deb, .rpm, .AppImage; last push 2026-12-22),
// laya.aay.sh, its privacy policy (https://laya.aay.sh/privacy.html) and terms (https://laya.aay.sh/terms.html). README install: prebuilt installers, first run checks for a compatible Python or provisions its own, n8n runs on its own Node.js 24 in ~/.laya/node.
// HQ: privacy policy says there is no company, hosted service or data controller behind Laya; terms name no governing law, country or operator address; site names the maintainer Aayush Chawla (aay.sh) with no location; GitHub profile location is empty, so hqCountry is left unset.
// Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'laya',
  name: 'Laya',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // Ollama / LM Studio keep inference local; cloud models via your own API keys; the connected work tools are cloud services
  platforms: ['win', 'mac', 'linux'], // .msi/.exe, .dmg, .deb/.rpm/.AppImage
  worksWith: ['Ollama', 'LM Studio', 'LiteLLM', 'n8n', 'MCP'],
  engine: 'external', // no built-in inference: local engines (Ollama, LM Studio) or cloud models through LiteLLM
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README gives no minimum figures; the chosen model decides
  stars: 862, // github.com/aayushch/laya, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'docs', 'chat'],
  url: 'laya.aay.sh',
  storeLinks: {
    web: 'https://laya.aay.sh',
    github: 'https://github.com/aayushch/laya',
  },
  installEffort: 'installer',
  installOn: ['win', 'mac', 'linux'],
  installEvidence: 'GitHub Releases v3.2.1 (read 2026-12-23): macOS .dmg (aarch64 and x64), Windows .msi and .exe, Linux .deb, .rpm and .AppImage; README: no Python, Node or Rust needed to run a release build, first run provisions Python if no compatible one is found and downloads Node.js 24 for n8n',
  mcpSupport: true, // README: the Corpus read tools are exposed over MCP
  tagline: {
    en: 'Open-source, local-first AI command center that gathers notifications from Slack, Gmail, GitHub, Jira and other work tools and stages actions you approve, with Ollama, LM Studio or cloud models',
    de: 'Quelloffene, lokal ausgerichtete KI-Zentrale, die Benachrichtigungen aus Slack, Gmail, GitHub, Jira und anderen Arbeitswerkzeugen bündelt und Aktionen zur Freigabe vorbereitet, mit Ollama, LM Studio oder Cloud-Modellen',
    fr: 'Centre de commande d\'IA open source, orienté local, qui regroupe les notifications de Slack, Gmail, GitHub, Jira et d\'autres outils de travail et prépare des actions à valider, avec Ollama, LM Studio ou des modèles cloud',
    ja: 'Slack、Gmail、GitHub、Jiraなどの仕事用ツールの通知をまとめ、承認する前提でアクションを準備する、オープンソースのローカルファーストなAIコマンドセンター。Ollama、LM Studio、クラウドモデルに対応します',
    zh: '开源、本地优先的 AI 指挥中心，汇总 Slack、Gmail、GitHub、Jira 等工作工具的通知并准备待你批准的操作，可用 Ollama、LM Studio 或云端模型',
    es: 'Centro de mando de IA de código abierto y con enfoque local que reúne las notificaciones de Slack, Gmail, GitHub, Jira y otras herramientas de trabajo y prepara acciones que usted aprueba, con Ollama, LM Studio o modelos en la nube',
    pt: 'Central de comando de IA de código aberto e com foco local que reúne as notificações de Slack, Gmail, GitHub, Jira e outras ferramentas de trabalho e prepara ações para você aprovar, com Ollama, LM Studio ou modelos na nuvem',
    ar: 'مركز قيادة بالذكاء الاصطناعي مفتوح المصدر بتوجه محلي، يجمع إشعارات Slack وGmail وGitHub وJira وأدوات عمل أخرى ويجهّز إجراءات تعتمدها بنفسك، مع Ollama أو LM Studio أو نماذج سحابية',
    ko: 'Slack, Gmail, GitHub, Jira 등 업무 도구의 알림을 모아 승인할 작업을 준비해 주는 오픈소스 로컬 우선 AI 커맨드 센터. Ollama, LM Studio 또는 클라우드 모델을 쓸 수 있습니다',
  },
  // Comparison attributes: each value read from the project README on 2026-12-23; a missing key = not stated there, never false.
  // Not set: voice (not stated), webBrowsing / codeExecution / sandbox (card research uses a coding agent with web search and sandboxed file access, but no general browser or code-execution feature is stated).
  compare: { localLlm: true, ollama: true, memory: true, toolUse: true },
  reviewSlug: 'laya-review',
  pqReview: {
    date: '2026-12-23',
    version: '3.2.1',
    versionSourceUrl: 'https://github.com/aayushch/laya/releases/tag/v3.2.1',
  },
  verdict: 'Best for professionals who want one desktop inbox for work notifications that stages replies and actions for approval, with local models through Ollama or LM Studio; it needs connections to your work accounts, its privacy policy says bundled components may send anonymous telemetry, PromptQuorum found no company or country and did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-22', // GitHub API: release v3.2.1 published 2026-12-22 and last push 2026-12-22; 1 day before 2026-12-23, so no stale warning
  lastUpstreamUpdateSource: 'https://github.com/aayushch/laya/releases/tag/v3.2.1',
}
