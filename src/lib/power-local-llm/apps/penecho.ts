// Local AI App Directory — PenEcho (layer: open-source (AGPL-3.0) workspace that puts several coding agents on one "Line" with review, an orchestrator and an interactive AI canvas for handwriting, diagrams, UI and slide templates; ships agent connectors, not a model of its own)
// Added 2026-12-23 from the owner's request (wave-2 media batch). No maker outreach; no founder-review badge; not hands-on tested. Review: penecho-review.
// Facts read 2026-12-23 from penecho.ai (home, lines.html, downloads.html, models.html, privacy.html, terms.html), github.com/penecho/penecho (README, docs/architecture.md,
// docs/mcp-setup.md, LICENSE line, releases) and the GitHub API (license AGPL-3.0, 2,536 stars, not archived, latest release v1.5.1 published 2026-12-03, last commit 2026-12-03).
// locality 'hybrid': the app runs on your own computer ("free on your computer, no account needed", README) but the agents it drives call their own providers, the optional PenEcho Cloud
//   and PenEcho models run on the vendor's servers, and a local or self-hosted model is possible only through an OpenAI-compatible URL (AI_PROVIDER=api, docs/architecture.md; Codex/Claude CLI modes
//   "neither ... select a local Ollama-style provider"). Stated plainly in the review; nothing claims offline use.
// installEffort 'installer' for macOS and Windows (downloads.html: macOS 13+ and Windows 10+ installers; GitHub release v1.5.1 assets: mac arm64/x64 .dmg and .zip, PenEcho-Setup-1.5.1-win-x64.exe).
//   Linux has no installer asset: npm install -g penecho (Node 22.19+) or run from source -> not counted for installOn.
// HQ: NO flag. The privacy policy (updated 2026-11-02) and terms name no operating company, address or governing country ("the law applicable to the PenEcho service operator");
//   the policy mentions AWS and a mail provider's regions, which are infrastructure, not the company's seat. Not clear -> hqCountry left unset, listed in the report.
// Last upstream update: 2026-12-03 (release v1.5.1 and last commit on the default branch) -> NOT stale (3-month rule, 20 days).
// mcpSupport true: docs/mcp-setup.md documents a built-in HTTPS MCP service started with the application, enabled per browser in Settings.
// No compare block: category multi-agent-orchestration / presentation-generation have no comparison segment.
// Mobile apps: none listed (browser UI works on any device that can reach the server; not documented as a phone app).
// The README's Kimi link carries an affiliate-style ?aff= parameter; it is not linked or copied anywhere in this review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'penecho',
  name: 'PenEcho',
  categories: ['multi-agent-orchestration', 'presentation-generation'],
  interfaces: ['desktop', 'web', 'cli'], // desktop app (macOS/Windows), browser UI at penecho.ai or localhost:3888, `penecho` npm command
  locality: 'hybrid', // runs on your computer; agents, PenEcho models and PenEcho Cloud use external providers; local models only via an OpenAI-compatible endpoint (docs/architecture.md)
  platforms: ['mac', 'win', 'linux', 'web', 'selfhosted'], // README badge macOS/Windows/Linux; npm + run-from-source for Linux; browser at penecho.ai
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Antigravity', 'Kimi', 'Pi', 'DeepSeek Harness', 'omp', 'MCP'], // README "Works with"
  engine: 'external', // drives external agent CLIs and APIs; no bundled local model runtime
  license: 'AGPL-3.0', // GitHub API + README (commercial license available; cloud server code is not part of the repo per the project's own docs)
  price: 'freemium', // app free on your computer, no account needed (README); paid PenEcho Cloud plans with credits (terms)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // no model runs inside the app; local-endpoint use depends on the model you serve
  stars: 2536, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'code', 'image'],
  url: 'penecho.ai',
  storeLinks: { web: 'https://penecho.ai', github: 'https://github.com/penecho/penecho' },
  mcpSupport: true,
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'penecho.ai/downloads.html and github.com/penecho/penecho/releases/tag/v1.5.1, checked 2026-12-23: macOS 13+ and Windows 10+ desktop installers (assets include PenEcho mac arm64/x64 .dmg and .zip and PenEcho-Setup-1.5.1-win-x64.exe with SHA256SUMS); browser use at penecho.ai needs no install; Linux has no installer asset (npm install -g penecho with Node 22.19+, or run from source).',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, desktopApp: true, webUi: true, cliTool: true },
  lastUpstreamUpdate: '2026-12-03',
  lastUpstreamUpdateSource: 'https://github.com/penecho/penecho/releases/tag/v1.5.1',
  pqReview: { date: '2026-12-23', version: '1.5.1', versionSourceUrl: 'https://github.com/penecho/penecho/releases/tag/v1.5.1' },
  tagline: {
    en: 'Open-source (AGPL-3.0) workspace that runs several coding agents on one Line with one-click review, plus an interactive AI canvas for handwriting, diagrams, UI and slide templates; free on your computer',
    de: 'Quelloffener (AGPL-3.0) Arbeitsbereich, der mehrere Coding-Agenten auf einer Line mit Ein-Klick-Review laufen lässt, dazu eine interaktive KI-Leinwand für Handschrift, Diagramme, UI- und Folienvorlagen; auf dem eigenen Rechner kostenlos',
    fr: 'Espace de travail open source (AGPL-3.0) qui fait tourner plusieurs agents de code sur une même Line avec relecture en un clic, plus un canevas IA interactif pour l’écriture manuscrite, les schémas et des modèles d’interface et de diapositives ; gratuit sur votre ordinateur',
    ja: '複数のコーディングエージェントを1本のLineで動かしてワンクリックでレビューできる、AGPL-3.0のオープンソース作業環境。手書き、図、UI・スライドのテンプレートに使えるAIキャンバスも備え、自分のPCでは無料',
    zh: '开源（AGPL-3.0）工作区，可让多个编程 Agent 在同一条 Line 上协作并一键审查，另带用于手写、图表、界面和幻灯片模板的交互式 AI 画布；在自己的电脑上免费',
    es: 'Espacio de trabajo de código abierto (AGPL-3.0) que ejecuta varios agentes de programación en una misma Line con revisión en un clic, más un lienzo de IA interactivo para escritura a mano, diagramas y plantillas de interfaz y diapositivas; gratis en tu ordenador',
    pt: 'Espaço de trabalho de código aberto (AGPL-3.0) que roda vários agentes de programação em uma mesma Line com revisão em um clique, mais uma tela de IA interativa para escrita à mão, diagramas e modelos de interface e slides; grátis no seu computador',
    ar: 'مساحة عمل مفتوحة المصدر (AGPL-3.0) تشغّل عدة وكلاء برمجة على Line واحد مع مراجعة بنقرة واحدة، إضافة إلى لوحة ذكاء اصطناعي تفاعلية للكتابة اليدوية والمخططات وقوالب الواجهات والشرائح؛ مجانية على حاسوبك',
    ko: '여러 코딩 에이전트를 하나의 Line에서 실행하고 원클릭으로 리뷰하는 AGPL-3.0 오픈소스 작업 공간. 손글씨, 다이어그램, UI·슬라이드 템플릿용 인터랙티브 AI 캔버스도 갖췄으며, 내 컴퓨터에서는 무료',
  },
  reviewSlug: 'penecho-review',
  lastVerifiedDate: '2026-12-23',
}
