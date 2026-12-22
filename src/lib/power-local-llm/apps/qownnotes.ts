// Local AI App Directory — QOwnNotes (layer: notes / knowledge; open-source plain-text Markdown notepad with opt-in AI and MCP server, GPL-2.0).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: qownnotes-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: qownnotes.org (home, installation, editor/ai.html AI support + MCP server, FAQ "Why metrics?" from webpage/src/faq/metrics.md),
// github.com/pbek/QOwnNotes (README, PRIVACY.md, GitHub API, Releases v26.12.10 and its asset list, commits).
// Notes:
// - Locality 'hybrid': the notes live as plain-text Markdown files on the user's computer (works offline). AI is opt-in: OpenRouter, Groq and OpenAI are built in (cloud; the docs say note text
//   is sent to OpenRouter and the selected model provider); Ollama and llama.cpp backends are available as scripts from the script repository, so local models are possible but not built in.
// - Built-in MCP server (HTTP+SSE, default port 22226, Bearer token) with tools search_notes and fetch_note for external AI agents.
// - Metrics (anonymised Matomo, self-hosted) are ON by default and can be switched off in the welcome dialog or settings (project FAQ, "Why metrics?"). No personal data, note text or note names per the FAQ.
// - PRIVACY.md covers only the GitHub repository; the website has no privacy or imprint page (404). Maker named on the site footer: Patrizio Bekerle. No country on any policy page, so HQ is UNSET. Owner to decide.
// Last upstream update: 2026-12-21 (newest commit on main, docs; latest release v26.12.10 on 2026-12-17) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'qownnotes',
  name: 'QOwnNotes',
  categories: ['notes-integrations'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Nextcloud', 'ownCloud', 'OpenRouter', 'Groq', 'OpenAI', 'Ollama', 'llama.cpp', 'MCP'],
  engine: 'builtin',
  license: 'GPL-2.0', // GitHub API spdx GPL-2.0, read 2026-12-22
  price: 'free', // free and open source; donations
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // the notepad itself is a small native Qt app; local AI models depend on the backend the user adds
  stars: 6010, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'qownnotes.org',
  storeLinks: {
    web: 'https://www.qownnotes.org',
    github: 'https://github.com/pbek/QOwnNotes',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'GitHub Releases v26.12.10 (2026-12-17), checked 2026-12-22: QOwnNotes.msi and .zip (Windows), QOwnNotes.dmg and QOwnNotesQt5.dmg (macOS), QOwnNotes-x86_64.AppImage and QOwnNotes-amd64.snap (Linux), plus a source tarball; qownnotes.org/installation also lists distribution packages and Flatpak.',
  compare: { noteApp: 'QOwnNotes (own app)', localLlm: true }, // Ollama and llama.cpp via scripts from the script repository (editor/ai docs); no semantic search or note chat documented
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/pbek/QOwnNotes/commits/main',
  pqReview: { date: '2026-12-22', version: '26.12.10', versionSourceUrl: 'https://github.com/pbek/QOwnNotes/releases/tag/v26.12.10' },
  tagline: {
    en: 'Free, open-source (GPL-2.0) plain-text Markdown notepad for Windows, macOS and Linux with Nextcloud sync, scripting, opt-in AI help via OpenRouter, Groq, OpenAI or local models, and a built-in MCP server',
    de: 'Kostenloser, quelloffener (GPL-2.0) Markdown-Notizblock für Windows, macOS und Linux mit Nextcloud-Sync, Skripten, optionaler KI-Hilfe über OpenRouter, Groq, OpenAI oder lokale Modelle und eingebautem MCP-Server',
    fr: 'Bloc-notes Markdown en texte brut, gratuit et open source (GPL-2.0), pour Windows, macOS et Linux, avec synchronisation Nextcloud, scripts, aide IA facultative via OpenRouter, Groq, OpenAI ou des modèles locaux, et serveur MCP intégré',
    ja: 'Windows・macOS・Linux対応の無料オープンソース（GPL-2.0）プレーンテキストMarkdownノート。Nextcloud同期、スクリプト、OpenRouter・Groq・OpenAIまたはローカルモデルによる任意のAI支援、内蔵MCPサーバーを備えます',
    zh: '免费开源（GPL-2.0）的纯文本 Markdown 笔记本，支持 Windows、macOS 和 Linux，带 Nextcloud 同步、脚本、可选的 OpenRouter、Groq、OpenAI 或本地模型 AI 辅助，以及内置 MCP 服务器',
    es: 'Bloc de notas Markdown en texto plano, gratuito y de código abierto (GPL-2.0), para Windows, macOS y Linux, con sincronización Nextcloud, scripts, ayuda de IA opcional con OpenRouter, Groq, OpenAI o modelos locales y servidor MCP integrado',
    pt: 'Bloco de notas Markdown em texto simples, gratuito e de código aberto (GPL-2.0), para Windows, macOS e Linux, com sincronização Nextcloud, scripts, ajuda de IA opcional via OpenRouter, Groq, OpenAI ou modelos locais e servidor MCP integrado',
    ar: 'دفتر ملاحظات Markdown نصي بسيط مجاني ومفتوح المصدر (GPL-2.0) لأنظمة Windows وmacOS وLinux، مع مزامنة Nextcloud وسكربتات ومساعدة اختيارية بالذكاء الاصطناعي عبر OpenRouter أو Groq أو OpenAI أو نماذج محلية وخادم MCP مدمج',
    ko: 'Windows·macOS·Linux용 무료 오픈소스(GPL-2.0) 일반 텍스트 Markdown 노트패드. Nextcloud 동기화, 스크립트, OpenRouter·Groq·OpenAI 또는 로컬 모델을 쓰는 선택형 AI 지원, 내장 MCP 서버 제공',
  },
  reviewSlug: 'qownnotes-review',
  lastVerifiedDate: '2026-12-22',
}
