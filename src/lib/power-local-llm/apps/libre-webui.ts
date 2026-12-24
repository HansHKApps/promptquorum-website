// Local AI App Directory — Libre WebUI (layer: web chat client / self-hosted AI workspace, Apache 2.0, by Kroonen AI, Inc.).
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: libre-webui-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: librewebui.org (home, privacy, terms), docs.librewebui.org (Quick Start), kroonen.ai (about, legal register),
// github.com/libre-webui/libre-webui (README, LICENSE, SECURITY.md, CHARTER.md, GitHub API, release v0.47.0, docs/22-ELECTRON_DESKTOP_APP.md,
// docs/25-HARDWARE_REQUIREMENTS.md).
// Notes:
// - Dedup 2026-12-24: no existing tile, review or branch for Libre WebUI by name, domain (librewebui.org) or repo (libre-webui/libre-webui).
//   Not Open WebUI (open-webui/open-webui, tile 'open-webui') and not LibreChat (tile 'librechat'); the project docs themselves carry an "Open WebUI vs Libre WebUI" comparison page.
// - Locality 'hybrid': self-hosted web app; local inference via Ollama (and llama.cpp / MLX LM providers), remote providers are optional and
//   configured by the operator. README: "When using a local provider such as Ollama, prompts and responses remain on the infrastructure where that
//   provider runs. When using a remote provider, prompts, responses, documents, and tool results may be sent to that provider."
// - License: Apache 2.0 (LICENSE file; GitHub API reports Apache-2.0). Price: free to use; Kroonen AI sells optional services (README "License and stewardship").
// - Install: `npx libre-webui@latest` (Node.js 22.22+, opens at http://localhost:8080) -> 'one-command'; Docker Compose, Helm, desktop installers (client for a server) also documented.
// - HQ flag: US, from kroonen.ai/legal (Kroonen AI, Inc., Delaware C-corporation, registered address Dover, DE; governing law State of Delaware).
//   The librewebui.org privacy policy and terms name "Kroonen AI, Inc." but no country.
// Last upstream update: 2026-12-22 (release v0.47.0 published 2026-12-22, last commit on main 2026-12-22T16:35Z) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'libre-webui',
  name: 'Libre WebUI',
  categories: ['general-chat-clients'],
  interfaces: ['web', 'desktop'],
  exposesApi: true, // README: OpenAI-compatible /v1 endpoints on scoped API tokens; checked 2026-12-24
  mcpSupport: true, // README/site: OpenAPI and HTTP MCP tool servers; checked 2026-12-24
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web', 'selfhosted'],
  worksWith: ['Ollama', 'llama.cpp', 'MLX LM', 'OpenAI API', 'Anthropic API', 'OpenRouter', 'MCP', 'Docker'],
  engine: 'external', // Libre WebUI bundles no model; it drives Ollama or other providers the operator configures
  license: 'Apache 2.0', // LICENSE file on main (read 2026-12-24); GitHub API: Apache-2.0
  price: 'free', // site and README: free, no vendor account, hosted seat or trial; Kroonen AI sells optional services
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // docs Quick Start: 8 GB RAM minimum, 16 GB+ recommended, GPU optional; model size sets the real need
  stars: 123, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'docs', 'agent'],
  url: 'librewebui.org',
  storeLinks: { web: 'https://librewebui.org', github: 'https://github.com/libre-webui/libre-webui' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-24: docs.librewebui.org Quick Start and the README give one command, `npx libre-webui@latest` (Node.js 22.22 or newer; opens at http://localhost:8080, first account becomes administrator; Ollama installed separately for local models). Docker Compose and Helm are documented too. GitHub Releases v0.47.0 also ships desktop installers (macOS Apple Silicon .dmg/.zip, Windows .exe, Linux .AppImage/.deb); per docs/22-ELECTRON_DESKTOP_APP.md the desktop app is a client that needs a Libre WebUI server, and macOS builds carry an ad-hoc signature that is not notarized.',
  hqCountry: 'US',
  hqCountrySource: 'https://kroonen.ai/legal/', // Kroonen AI, Inc., Delaware C-corporation, 8 The Green, Ste B, Dover, DE 19901; governing law State of Delaware
  tagline: {
    en: 'Self-hosted web workspace for chat, document answers and tools; connects to Ollama and optional cloud providers, Apache 2.0',
    de: 'Selbst gehosteter Web-Arbeitsbereich für Chat, Dokumentantworten und Tools; verbindet sich mit Ollama und optionalen Cloud-Anbietern, Apache 2.0',
    fr: 'Espace de travail web auto-hébergé pour le chat, les réponses sur documents et les outils ; se connecte à Ollama et à des fournisseurs cloud optionnels, Apache 2.0',
    ja: 'チャット、文書への回答、ツールを備えたセルフホスト型のWebワークスペース。Ollamaと任意のクラウドプロバイダーに接続、Apache 2.0',
    zh: '自托管的网页工作区，提供聊天、文档问答和工具；可连接 Ollama 和可选的云端提供商，Apache 2.0',
    es: 'Espacio de trabajo web autoalojado para chat, respuestas sobre documentos y herramientas; se conecta a Ollama y a proveedores en la nube opcionales, Apache 2.0',
    pt: 'Espaço de trabalho web auto-hospedado para chat, respostas sobre documentos e ferramentas; conecta-se ao Ollama e a provedores de nuvem opcionais, Apache 2.0',
    ar: 'مساحة عمل ويب مستضافة ذاتياً للدردشة والإجابات عن المستندات والأدوات؛ تتصل بـ Ollama وبمزوّدي سحابة اختياريين، Apache 2.0',
    ko: '채팅, 문서 답변, 도구를 갖춘 셀프 호스팅 웹 작업 공간. Ollama와 선택형 클라우드 제공업체에 연결, Apache 2.0',
  },
  // Comparison attributes: each value verified against the project's README, docs and site on 2026-12-24; a missing key = not stated there, never false.
  compare: { dockerDeploy: true, multiUser: true, ollama: true, customEndpoint: true, fileChat: true, mcp: true, voice: true },
  reviewSlug: 'libre-webui-review',
  pqReview: {
    date: '2026-12-24',
    version: '0.47.0',
    versionSourceUrl: 'https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0',
  },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-22', // GitHub API: release v0.47.0 published 2026-12-22; newest commit on main 2026-12-22 (a dev-branch push on 12-23 is not counted)
  lastUpstreamUpdateSource: 'https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0',
}
