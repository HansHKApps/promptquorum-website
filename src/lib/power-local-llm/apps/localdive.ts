// Local AI App Directory — localdive by Eschatia Labs (layer: voice computer-use agent that listens, looks at the screen, points and clicks with local models; Mac, Windows, Linux; also an MCP server).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: localdive-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/EschatiaLabs/localdive (README incl. Privacy, Safety, FAQ, LICENSE/pyproject, docs/models.md, docs/safety.md, docs/install.md, ROADMAP.md, SECURITY.md,
// GitHub API, releases v0.2.5 to v0.2.1, commits), npm registry (localdive 0.2.5), localdive.info, eschatialabs.com.
// Notes:
// - Licence: Apache-2.0 (pyproject.toml, GitHub API). Model weights and voice assets have their own licences (README).
// - Locality 'local': default profiles pull Qwen + Deixis models through a local Ollama; speech via local sherpa-onnx (Moonshine, Kokoro or Piper). A remote OpenAI-compatible endpoint can be configured, which the README says changes the privacy boundary.
//   README: "No telemetry. No account." Network is used for installation and first model downloads.
// - engine 'external': the default profiles need Ollama running on the same machine (docs/install.md); Python 3.11+.
// - Hardware: models.md tiny profile "CPU, 8 GB RAM", balanced 16 GB, max 24 GB GPU or Apple silicon with 32 GB.
// - HQ: TR. eschatialabs.com footer "Based in Türkiye"; no privacy policy, terms or imprint page found (404). Source is the maker site footer.
// - README superlatives ("#1") and the comparison with a hosted product are deliberately not repeated. Repository created 2026-12-15 (very new); ROADMAP lists cross-platform verification as upcoming.
// - Compare (autonomous-agents segment): localLlm true and ollama true (README, docs/install.md). Other attributes not stated clearly -> left unset.
// Last upstream update: 2026-12-22 (newest commit; latest release v0.2.5 2026-12-19) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localdive',
  name: 'localdive',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['cli', 'desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'Qwen3.5', 'sherpa-onnx', 'MCP', 'Claude Desktop', 'Cursor', 'Codex', 'Hermes Agent'],
  engine: 'external', // default profiles pull models through a local Ollama
  license: 'Apache-2.0', // pyproject.toml and GitHub API, read 2026-12-22
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // docs/models.md: tiny profile "CPU, 8 GB RAM"; balanced 16 GB; max 24 GB GPU or Apple silicon 32 GB
  stars: 574, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent'],
  url: 'localdive.info',
  hqCountry: 'TR',
  hqCountrySource: 'https://eschatialabs.com',
  storeLinks: {
    github: 'https://github.com/EschatiaLabs/localdive',
    web: 'https://localdive.info',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and docs/install.md (read 2026-12-22): npx or npm install -g localdive (Node.js 18+ and uv or pipx), brew install eschatialabs/tap/localdive, scoop install localdive, or uv/pipx from source; then `localdive setup` and `localdive up`. The default profiles also need Python 3.11+ and Ollama running on the same machine.',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/EschatiaLabs/localdive/commits/main',
  pqReview: { date: '2026-12-22', version: '0.2.5', versionSourceUrl: 'https://github.com/EschatiaLabs/localdive/releases/tag/v0.2.5' },
  tagline: {
    en: 'Free Apache-2.0 open-source assistant for Mac, Windows and Linux that listens, looks at the screen and points, clicks or types with local models through Ollama; also an MCP server, no telemetry or account according to the project',
    de: 'Kostenloser Open-Source-Assistent unter Apache-2.0 für Mac, Windows und Linux, der mit lokalen Modellen über Ollama zuhört, auf den Bildschirm schaut und zeigt, klickt oder tippt; auch als MCP-Server nutzbar, laut Projekt ohne Telemetrie und Konto',
    fr: 'Assistant open source gratuit sous licence Apache-2.0 pour Mac, Windows et Linux qui écoute, regarde l’écran et pointe, clique ou tape avec des modèles locaux via Ollama ; aussi serveur MCP, sans télémétrie ni compte selon le projet',
    ja: 'Mac、Windows、Linux向けの無料のApache-2.0オープンソースアシスタント。Ollama経由のローカルモデルで音声を聞き、画面を見て、指し示し、クリックし、入力します。MCPサーバーとしても使え、プロジェクトによるとテレメトリもアカウントもありません',
    zh: '面向 Mac、Windows 和 Linux 的免费 Apache-2.0 开源助手，通过 Ollama 使用本地模型听你说话、查看屏幕并指示、点击或输入；也可作为 MCP 服务器，据项目介绍无遥测、无账号',
    es: 'Asistente de código abierto gratuito con licencia Apache-2.0 para Mac, Windows y Linux que escucha, mira la pantalla y señala, hace clic o escribe con modelos locales mediante Ollama; también servidor MCP, sin telemetría ni cuenta según el proyecto',
    pt: 'Assistente open source gratuito com licença Apache-2.0 para Mac, Windows e Linux que ouve, olha a tela e aponta, clica ou digita com modelos locais pelo Ollama; também servidor MCP, sem telemetria nem conta segundo o projeto',
    ar: 'مساعد مفتوح المصدر ومجاني برخصة Apache-2.0 لأنظمة Mac وWindows وLinux يستمع ويرى الشاشة ويشير وينقر ويكتب بنماذج محلية عبر Ollama؛ وهو أيضًا خادم MCP، بلا قياس عن بُعد أو حساب بحسب المشروع',
    ko: 'Mac, Windows, Linux용 무료 Apache-2.0 오픈소스 어시스턴트로, Ollama를 통한 로컬 모델로 음성을 듣고 화면을 보며 가리키고 클릭하고 입력합니다. MCP 서버로도 쓰이며, 프로젝트에 따르면 텔레메트리와 계정이 없습니다',
  },
  compare: { localLlm: true, ollama: true }, // README and docs/install.md; missing key = not stated, never false
  mcpSupport: true, // README: runs as a local MCP server (`localdive mcp`); not tested
  reviewSlug: 'localdive-review',
  lastVerifiedDate: '2026-12-22',
}
