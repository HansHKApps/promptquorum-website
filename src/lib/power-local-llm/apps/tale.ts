// Local AI App Directory — Tale by Ruler GmbH (layer: agents-automation — shared task workspace for teams and AI agents)
// Added 2026-12-25 in the app intake batch b21. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from tale.dev (home, pricing, privacy policy, terms of service), the tale-project/tale README and Releases page
// (v0.5.115 published 2026-12-24), docs.tale.dev (install quickstart, local model tutorial, provider guide, data residency, agent runtimes).
// Prices: Community free (self-hosted); Enterprise CHF 250/month + VAT billed yearly (pricing page, CHF with a CHF/EUR toggle).
// HQ: the privacy policy names Ruler GmbH, Seestrasse 4, 3700 Spiez, Switzerland and the Swiss FDPIC; the terms apply Swiss law (Canton of Bern).
// tale.dev/legal/imprint is a 404 and the footer lists no imprint page, so privacy policy + terms are the sources.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tale',
  name: 'Tale',
  categories: ['multi-agent-orchestration', 'workflow-node-builders'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // can use Ollama/LM Studio/vLLM for chat; embeddings, tools and agents have their own routes and cloud providers are the default path (README, local model tutorial)
  platforms: ['mac', 'win', 'linux'], // CLI installer for macOS/Linux (curl) and Windows (PowerShell); runs in Docker
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'Claude Code', 'Codex', 'OpenCode'],
  engine: 'external', // Tale installs no model server (local model tutorial)
  license: 'MIT', // README + tale.dev; Community and Enterprise share the same product features
  price: 'freemium', // Community free self-hosted; Enterprise paid (pricing page)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // install quickstart: no RAM or CPU minimum stated; Docker Engine 24.0+, several GB of disk
  stars: 55, // github.com/tale-project/tale page, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'tale.dev',
  storeLinks: {
    web: 'https://tale.dev',
    github: 'https://github.com/tale-project/tale',
  },
  installEffort: 'terminal-setup', // see InstallEffortKey in ./types.ts
  installEvidence: 'Checked 2026-12-25: the README and docs.tale.dev install quickstart give a curl or PowerShell script that installs the tale CLI, then tale init and tale dev start a Docker Compose stack (Docker Engine 24.0+, several GB of images, ports 443 and 8003); there is no double-click installer.',
  tagline: {
    en: 'Open-source workspace where teams and AI agents share tasks and files; self-hosted with Docker, with local model servers usable for chat',
    de: 'Quelloffener Arbeitsbereich, in dem Teams und KI-Agenten Aufgaben und Dateien teilen; selbst gehostet mit Docker, lokale Modellserver für den Chat nutzbar',
    fr: 'Espace de travail open source où équipes et agents IA partagent tâches et fichiers ; auto-hébergé avec Docker, serveurs de modèles locaux utilisables pour le chat',
    ja: 'チームとAIエージェントがタスクとファイルを共有するオープンソースのワークスペース。Dockerでセルフホストでき、チャットにはローカルモデルサーバーを利用可能',
    zh: '团队与 AI 智能体共享任务和文件的开源工作区；用 Docker 自托管，聊天可使用本地模型服务器',
    es: 'Espacio de trabajo de código abierto donde equipos y agentes de IA comparten tareas y archivos; autoalojado con Docker, con servidores de modelos locales para el chat',
    pt: 'Espaço de trabalho de código aberto em que equipes e agentes de IA compartilham tarefas e arquivos; hospedado por conta própria com Docker, com servidores de modelos locais no chat',
    ar: 'مساحة عمل مفتوحة المصدر يتشارك فيها الفرق ووكلاء الذكاء الاصطناعي المهام والملفات؛ استضافة ذاتية عبر Docker مع إمكانية استخدام خوادم نماذج محلية في الدردشة',
    ko: '팀과 AI 에이전트가 작업과 파일을 함께 쓰는 오픈소스 워크스페이스. Docker로 직접 호스팅하며 채팅에는 로컬 모델 서버를 쓸 수 있습니다',
  },
  hqCountry: 'CH',
  hqCountrySource: 'https://tale.dev/legal/privacy-policy',
  compare: { dockerDeploy: true, ollama: true, localLlm: true, webUi: true, cliTool: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'tale-review',
  // No compare block: no comparison segment in compare-schema.ts lists Tale by name yet (agents-automation has no segment of its own).
  pqReview: {
    date: '2026-12-25',
    version: '0.5.115',
    versionSourceUrl: 'https://github.com/tale-project/tale/releases/tag/v0.5.115',
  },
  verdict: 'Best for teams that already run Docker and can operate their own model server and want one MIT-licensed workspace for tasks, chat and agents; limited by a local path that covers chat only, unpublished hardware needs and agent results and a fully private setup that PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // v0.5.115 release, GitHub API published_at 2026-12-24T23:36:01Z, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/tale-project/tale/releases',
}
