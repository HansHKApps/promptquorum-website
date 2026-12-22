// Local AI App Directory — NoteDiscovery (layer: notes / personal knowledge base; self-hosted, MIT, by the individual developer behind the "gamosoft" GitHub account).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: notediscovery-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22/23: notediscovery.com (home page and FAQ), github.com/gamosoft/NoteDiscovery (README, OLLAMA-STACK.md, documentation/MCP.md and AUTHENTICATION.md,
// locales folder, GitHub API, Releases, commits).
// Notes:
// - Locality 'local': a self-hosted markdown notes app with no built-in model and no cloud component; the site says "no paid tiers, no accounts, and no telemetry". AI is optional and external:
//   a built-in MCP server (Claude Desktop, Cursor, other MCP clients) and an official docker-compose stack that adds Ollama + Open WebUI (default model qwen2.5:1.5b, ~5 GB disk, ~2 GB RAM).
//   A cloud assistant connected through MCP would see the notes it reads, which the review says.
// - Install: README quick start is one `docker run` command (port 8000, ./data volume) -> 'one-command'. Alternatives: docker compose, or pip + `python run.py` (Python 3.8+).
// - Security note from the README: password protection is OFF by default (default password `admin`), listens on 0.0.0.0:8000, "do NOT expose directly to the internet".
// - HQ flag: NOT set. The maker is an individual; the website has no imprint, privacy policy or terms page naming a country (only a Ko-fi support link).
// Last upstream update: 2026-12-18 = newest commit on the default branch and release v0.37.0 (GitHub API pushed_at 2026-12-22 comes from a non-default branch, so it is not used) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'notediscovery',
  name: 'NoteDiscovery',
  categories: ['notes-integrations'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['selfhosted', 'web'],
  worksWith: ['Docker', 'Ollama', 'Open WebUI', 'Claude Desktop', 'Cursor', 'MCP', 'Mermaid', 'PikaPods'],
  engine: 'external', // no built-in model; the optional Ollama stack or any MCP client provides the AI
  license: 'MIT',
  price: 'free', // site: "no paid tiers, no accounts, and no telemetry"; PikaPods hosting is a separate third-party service
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // the notes app needs no GPU; the optional Ollama stack lists ~5 GB disk and ~2 GB RAM with its small default model
  stars: 2913, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'notediscovery.com',
  storeLinks: { web: 'https://www.notediscovery.com', github: 'https://github.com/gamosoft/NoteDiscovery' },
  installEffort: 'one-command',
  installEvidence: 'README quick start (read 2026-12-22): docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest, then open http://localhost:8000. Also docker compose (docker-compose.ghcr.yml) or pip install -r requirements.txt and python run.py (Python 3.8+). Docker is required for the one-command route.',
  compare: { noteApp: 'NoteDiscovery', localLlm: true }, // localLlm: official OLLAMA-STACK.md runs NoteDiscovery, Ollama and Open WebUI together; the app itself has no built-in model; semantic search and chat over notes are not claimed
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/gamosoft/NoteDiscovery/releases/tag/v0.37.0',
  pqReview: { date: '2026-12-22', version: '0.37.0', versionSourceUrl: 'https://github.com/gamosoft/NoteDiscovery/releases/tag/v0.37.0' },
  tagline: {
    en: 'Free, MIT-licensed self-hosted markdown notes app with graph view, kanban boards and a built-in MCP server for AI assistants; an official stack adds Ollama for local AI',
    de: 'Kostenlose, selbst gehostete Markdown-Notiz-App (MIT) mit Graphansicht, Kanban-Boards und eingebautem MCP-Server für KI-Assistenten; ein offizielles Stack-Paket ergänzt Ollama für lokale KI',
    fr: 'Application de notes Markdown auto-hébergée, gratuite et sous licence MIT, avec vue en graphe, tableaux kanban et serveur MCP intégré pour assistants IA ; une pile officielle ajoute Ollama pour l’IA locale',
    ja: 'グラフ表示、かんばんボード、AIアシスタント向けの組み込みMCPサーバーを備えた、無料でMITライセンスのセルフホスト型Markdownノートアプリ。公式スタックでOllamaを加え、ローカルAIも使えます',
    zh: '免费、MIT 许可的自托管 Markdown 笔记应用，带图谱视图、看板和面向 AI 助手的内置 MCP 服务器；官方套件可加入 Ollama 以使用本地 AI',
    es: 'Aplicación de notas Markdown autoalojada, gratuita y con licencia MIT, con vista de grafo, tableros kanban y servidor MCP integrado para asistentes de IA; un paquete oficial añade Ollama para IA local',
    pt: 'Aplicativo de notas Markdown auto-hospedado, gratuito e com licença MIT, com visão em grafo, quadros kanban e servidor MCP integrado para assistentes de IA; um pacote oficial acrescenta o Ollama para IA local',
    ar: 'تطبيق ملاحظات Markdown مجاني ومستضاف ذاتيًا برخصة MIT مع عرض بياني ولوحات كانبان وخادم MCP مدمج لمساعدي الذكاء الاصطناعي؛ وتضيف حزمة رسمية Ollama للذكاء الاصطناعي المحلي',
    ko: '그래프 보기, 칸반 보드, AI 어시스턴트용 내장 MCP 서버를 갖춘 무료 MIT 라이선스 직접 호스팅 마크다운 노트 앱. 공식 스택으로 Ollama를 더해 로컬 AI도 쓸 수 있습니다',
  },
  reviewSlug: 'notediscovery-review',
  lastVerifiedDate: '2026-12-22',
}
