// Local AI App Directory — OpenFlowKit (layer: local-first diagram canvas; browser web app + npm CLI + MCP server; optional bring-your-own-key AI assistant).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: openflowkit-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: openflowkit.com, docs.openflowkit.com (FAQ, AI generation, self-hosting, local-first diagramming),
// github.com/openflowkit/openflowkit (README, LICENSE, GitHub API, release v2.2.0, commits). openflowkit.com/privacy and /terms return 404; no imprint.
// Notes:
// - Licence: MIT ("Copyright (c) 2026 Varun"); GitHub API reports MIT.
// - Locality 'hybrid': documents live in browser IndexedDB, nothing synced (FAQ); the optional AI assistant sends requests from the browser to the provider the user picks
//   (Claude, OpenAI, Gemini, Groq, Mistral, Cerebras, NVIDIA, OpenRouter, Ollama or any OpenAI-compatible endpoint); encrypted share links upload a copy to the maker's Worker;
//   basic usage stats go to share.openflowkit.com (can be switched off in Settings).
// - HQ: UNSET on purpose. No privacy policy, terms or imprint exist (404), no company address or governing law; the LICENSE names only "Varun". Ask the owner.
// - Categories: no diagram category exists in the taxonomy; mcp-servers-skills (ships an MCP server) + dev-tools-testing-docs, same as next-ai-draw-io. Neither category has a
//   comparison segment in compare-schema.ts, so `compare` stays empty.
// - Install: hosted web app (app.openflowkit.com, no install); self-host with a documented Docker one-liner; npm CLI via npx. No desktop installers.
// Last upstream update: 2026-11-07 (newest commit on main and release v2.2.0, both 2026-11-07) -> NOT stale (45 days).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openflowkit',
  name: 'OpenFlowKit',
  categories: ['dev-tools-testing-docs', 'mcp-servers-skills'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // diagrams stay in the browser; the optional AI assistant calls the provider the user picks, local endpoints (Ollama, OpenAI-compatible) included
  platforms: ['web', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic', 'Gemini', 'Groq', 'Mistral', 'OpenRouter', 'Claude Code', 'Cursor', 'Codex', 'VS Code', 'Mermaid', 'D2', 'Excalidraw', 'GitHub'],
  engine: 'external', // no built-in model; the assistant calls the provider or endpoint the user configures
  license: 'MIT', // LICENSE, read 2026-12-22
  price: 'free', // README and site: free to use and to self-host; a Pro plan for teams is planned (waitlist), no prices shown
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // the canvas runs in a browser; local models depend on the server the user runs
  stars: 1066, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'openflowkit.com',
  storeLinks: {
    web: 'https://openflowkit.com',
    github: 'https://github.com/openflowkit/openflowkit',
  },
  installEffort: 'hosted',
  installEvidence: 'openflowkit.com and the README (read 2026-12-22): the hosted web app at app.openflowkit.com needs no install or account; docs.openflowkit.com/self-hosting documents docker build + docker run on port 3045 or any static host; the CLI and MCP server run via npx (Node 20.11+). The v2.2.0 release has no downloadable assets and no desktop installers exist.',
  mcpSupport: true, // README: MCP server via `npx -y openflowkit mcp` for Claude Code, Codex, Cursor, VS Code
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, webUi: true, cliTool: true, dockerDeploy: true },
  lastUpstreamUpdate: '2026-11-07',
  lastUpstreamUpdateSource: 'https://github.com/openflowkit/openflowkit/commits/main',
  pqReview: { date: '2026-12-22', version: '2.2.0', versionSourceUrl: 'https://github.com/openflowkit/openflowkit/releases/tag/v2.2.0' },
  tagline: {
    en: 'Free MIT diagram canvas in the browser with text-to-diagram, GitHub repo maps and an MCP server; diagrams stay in the browser, the optional AI assistant uses your own key, Ollama included',
    de: 'Kostenlose MIT-Diagramm-Zeichenfläche im Browser mit Text-zu-Diagramm, GitHub-Repo-Karten und MCP-Server; Diagramme bleiben im Browser, der optionale KI-Assistent nutzt Ihren eigenen Schlüssel, auch Ollama',
    fr: 'Canevas de diagrammes gratuit sous licence MIT dans le navigateur, avec texte vers diagramme, cartes de dépôts GitHub et serveur MCP ; les diagrammes restent dans le navigateur, l’assistant d’IA optionnel utilise votre propre clé, Ollama inclus',
    ja: 'ブラウザで使える無料のMIT作図キャンバス。テキストから図の生成、GitHubリポジトリマップ、MCPサーバーに対応。図はブラウザに残り、任意のAIアシスタントは自分のキー（Ollamaも可）で動作します',
    zh: '浏览器中的免费 MIT 图表画布，支持文本生成图表、GitHub 仓库地图和 MCP 服务器；图表保存在浏览器中，可选 AI 助手使用你自己的密钥，也可用 Ollama',
    es: 'Lienzo de diagramas MIT gratuito en el navegador con texto a diagrama, mapas de repositorios de GitHub y servidor MCP; los diagramas se quedan en el navegador y el asistente de IA opcional usa tu propia clave, incluido Ollama',
    pt: 'Tela de diagramas MIT gratuita no navegador com texto para diagrama, mapas de repositórios do GitHub e servidor MCP; os diagramas ficam no navegador e o assistente de IA opcional usa sua própria chave, inclusive Ollama',
    ar: 'لوحة مخططات مجانية برخصة MIT في المتصفح مع تحويل النص إلى مخطط وخرائط مستودعات GitHub وخادم MCP؛ تبقى المخططات في المتصفح ويستخدم مساعد الذكاء الاصطناعي الاختياري مفتاحك الخاص، بما في ذلك Ollama',
    ko: '브라우저에서 쓰는 무료 MIT 다이어그램 캔버스로, 텍스트로 다이어그램 생성, GitHub 저장소 맵, MCP 서버를 지원합니다. 다이어그램은 브라우저에 남고 선택형 AI 어시스턴트는 내 키(Ollama 포함)로 동작합니다',
  },
  reviewSlug: 'openflowkit-review',
  lastVerifiedDate: '2026-12-22',
}
