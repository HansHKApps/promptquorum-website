// Local AI App Directory — FableCut (layer: browser video editor driven by AI agents via MCP)
// Added 2026-11-18 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-11-18 and again 2026-12-23: fablecut.space (home page, install commands, FAQ), fablecut.space/start/ (per-agent
// setup commands for Claude Desktop/Code, Codex, Gemini CLI, Cursor, opencode, Amp), fablecut.space/docs/
// (project.json timeline format, MCP tool names, REST API description), GitHub repository
// github.com/ronak-create/FableCut (API metadata: description, license, stars, pushed_at, created_at; tags
// list; latest commit), and the npm registry entry for the "fablecut" package.
// Notes:
// - License: MIT, confirmed via GitHub API license field and the repo LICENSE file.
// - Stars: GitHub API 865 on 2026-12-23 (803 on 2026-11-18); forks 125.
// - Maintainer: the repo owner is the individual GitHub account "ronak-create" (user, not an organization).
//   No company name, address, or HQ is stated anywhere checked — hqCountry left unset per the owner rule.
// - No formal privacy policy exists; the footer links only to SECURITY.md and a contact email. The closest
//   privacy-relevant statements are on the home page FAQ ("your media sits in a local folder and never goes
//   near anyone's cloud", "no account, no telemetry and no paid tier") and a caveat that the optional
//   AI-background-removal feature "fetches its model from a CDN the first time you use it" — a real network
//   call, not fully offline for that one feature.
// - Categories: video-editing first (its core function), then mcp-servers-skills (the MCP server for AI
//   agents is the product's defining differentiator, not a bolt-on).
// - locality 'hybrid': the editor's own data (clips, project.json) stays on the user's disk per the FAQ
//   claims above and is never uploaded in either the local install or the hosted Studio at
//   studio.fablecut.space; but the hosted Studio page itself is served from a cloud domain, and the optional
//   AI background-removal feature fetches a model from a CDN — so this is not an unqualified "local" claim.
// - engine 'external': FableCut runs no LLM itself. It exposes an MCP server and REST API so an external
//   agent (Claude, Codex, Gemini CLI, Cursor, opencode, Amp) can read/edit the project.json timeline; the
//   editing engine (cuts, tracks, effects) is FableCut's own deterministic code, not an AI model.
// - hardware: no GPU requirement stated; runs as a Node.js server with a browser UI. Node 22 or newer per fablecut.space/start (read 2026-12-23);
//   ffmpeg on PATH is optional but recommended per the home page. No RAM figure published.
// - Install: `npx -y fablecut` is the officially documented local-install command (fablecut.space and
//   fablecut.space/start/, both checked 2026-11-18) — one command, no build step, zero npm dependencies per
//   the home page. The hosted Studio at studio.fablecut.space needs no install at all.
// Last upstream update: 2026-12-20 (GitHub API pushed_at 2026-12-20T12:38:31Z, latest commit 5def4945; latest
// release v1.24.0 published 2026-12-12, matching npm latest 1.24.0 and the MCP registry) → NOT stale (3-month
// rule), read 2026-12-23. Privacy policy, terms, imprint and company pages: none found 2026-12-23 (/privacy,
// /terms, /imprint, /about, /contact return 404); hqCountry stays unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fablecut',
  name: 'FableCut',
  categories: ['video-editing', 'mcp-servers-skills'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // clips/project.json stay on the user's disk (local install or hosted Studio alike), but Studio itself is served from a cloud domain and optional AI background removal fetches a model from a CDN
  platforms: ['web'], // browser-based editor (local Node server or studio.fablecut.space); no OS-specific installer stated, though Node runs on mac/win/linux
  worksWith: ['Claude Desktop', 'Claude Code', 'Codex', 'Gemini CLI', 'Cursor', 'opencode', 'Amp'], // AI agent clients with documented MCP setup commands on fablecut.space/start/
  engine: 'external', // FableCut runs no LLM itself; AI agents (Claude, Codex, etc.) drive edits over its MCP server/REST API
  license: 'MIT',
  price: 'free', // home page FAQ: "no account, no telemetry and no paid tier waiting for you later"
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: false }, // no GPU requirement stated; Node 22+ server with a browser UI, ffmpeg optional
  stars: 865, // GitHub API, github.com/ronak-create/FableCut, read 2026-12-23
  addedDate: '2026-11-18',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'fablecut.space',
  storeLinks: {
    github: 'https://github.com/ronak-create/FableCut',
    web: 'https://fablecut.space',
  },
  mcpSupport: true,
  installEffort: 'one-command',
  installEvidence: '`npx -y fablecut` is the documented one-command local install (fablecut.space and fablecut.space/start/, read 2026-12-23), opening the editor at localhost:7777. No build step; the project states zero npm dependencies. The hosted Studio at studio.fablecut.space needs no install at all.',
  tagline: {
    en: 'Browser video editor that AI agents can drive over MCP or REST by editing a single project.json timeline; according to its site: MIT-licensed, free, no npm dependencies, and clips stay in a local folder rather than being uploaded',
    de: 'Browser-Videoeditor, den KI-Agenten über MCP oder REST steuern können, indem sie eine einzige project.json-Timeline bearbeiten; laut Website MIT-lizenziert, kostenlos, ohne npm-Abhängigkeiten, Clips bleiben in einem lokalen Ordner und werden nicht hochgeladen',
    fr: 'Éditeur vidéo dans le navigateur que des agents IA peuvent piloter via MCP ou REST en modifiant une seule timeline project.json ; selon son site : licence MIT, gratuit, sans dépendance npm, clips conservés dans un dossier local et non envoyés en ligne',
    ja: 'AIエージェントがMCPまたはRESTで単一のproject.jsonタイムラインを編集して操作できるブラウザ動画エディタ。公式サイトによると、MITライセンスで無料、npm依存関係なし、クリップはアップロードされずローカルフォルダに保存されます',
    zh: '浏览器视频编辑器，AI 智能体可通过 MCP 或 REST 编辑单一的 project.json 时间线来驱动；据其官网，采用 MIT 许可证、免费、无 npm 依赖，片段保存在本地文件夹中且不会上传',
    es: 'Editor de vídeo en el navegador que los agentes de IA pueden manejar por MCP o REST editando una única línea de tiempo project.json; según su web: licencia MIT, gratuito, sin dependencias npm, los clips permanecen en una carpeta local y no se suben',
    pt: 'Editor de vídeo no navegador que agentes de IA podem controlar via MCP ou REST editando uma única linha do tempo project.json; segundo o site: licença MIT, gratuito, sem dependências npm, os clipes ficam em uma pasta local e não são enviados',
    ar: 'محرر فيديو في المتصفح يمكن لوكلاء الذكاء الاصطناعي التحكم به عبر MCP أو REST بتعديل خط زمني واحد بصيغة project.json؛ بحسب موقعه: رخصة MIT ومجاني وبلا تبعيات npm، وتبقى المقاطع في مجلد محلي ولا تُرفع',
    ko: '브라우저 기반 영상 편집기로, AI 에이전트가 MCP나 REST로 단일 project.json 타임라인을 편집해 제어할 수 있습니다. 공식 사이트에 따르면 MIT 라이선스, 무료, npm 의존성 없음이며 클립은 업로드되지 않고 로컬 폴더에 남습니다',
  },
  reviewSlug: 'fablecut-review',
  pqReview: {
    date: '2026-12-23',
    version: '1.24.0',
    versionSourceUrl: 'https://github.com/ronak-create/FableCut/releases',
  },
  verdict: 'Best for developers and video editors who want an AI agent (Claude, Codex, Gemini CLI, Cursor, opencode, or Amp) to cut video directly from a prompt, with clips and the project.json timeline kept in a local folder according to its site; limited because PromptQuorum found no privacy policy, terms or company page on fablecut.space when it read the site on 23 December 2026, the repository is owned by an individual GitHub account, and PromptQuorum did not test it.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { timeline: true, captions: true, autoClips: true, mcp: true, webUi: true, cliTool: true },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-20', // GitHub API: repo pushed_at 2026-12-20T12:38:31Z, latest commit 5def4945; latest release v1.24.0 (2026-12-12); read 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/ronak-create/FableCut',
}
