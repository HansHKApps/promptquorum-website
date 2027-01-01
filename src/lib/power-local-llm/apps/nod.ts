// Local AI App Directory — Nod (layer: personal agent with its own Linux workspace and browser, by n8n GmbH)
// Added 2026-12-25 in the 158-app intake. Facts read 2026-12-25 from github.com/n8n-io/nod (README, Apache-2.0, nod-v0.11.4 release 2026-12-24 and assets) and
// nod.n8n.io/docs (what-is-nod, install-desktop, trust/privacy, connect/local-models, connect/models, use/browser, trust/approvals); n8n.io/imprint, /legal/privacy
// and /legal/nod-terms-of-use. No hands-on testing. Repository created 2026-09-25; README and docs call it a research / early preview.
// HQ: imprint and privacy policy name n8n GmbH, Berlin, Germany; the Nod terms of use name England and Wales as governing law: conflicting countries, so no hqCountry set (owner decision; Berlin is the company address).
// Freshness: release nod-v0.11.4 published 2026-12-24 plus daily commits; not stale.
// Open owner items: docs list an experimental "Sign in with Claude" plan connection (docs say Anthropic has not approved it) and a ChatGPT plan sign-in as optional model routes; the browser tries CAPTCHAs up to three times before handing over.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nod',
  name: 'Nod',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // runs on the user's machine; with a local OpenAI-compatible server (Ollama etc.) chat requests stay local, but app calls go via n8n's connection service/Composio and usage sharing to n8n is on by default
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp', 'OpenAI', 'Anthropic', 'Gemini', 'MCP', 'Telegram', 'WhatsApp'],
  engine: 'external', // models come from the user's provider or a local OpenAI-compatible server; no built-in model
  license: 'Apache-2.0', // LICENSE per README and GitHub API, read 2026-12-25
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 8036, // github.com/n8n-io/nod via GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  mcpSupport: true, // docs: MCP servers, HTTP APIs and CLIs can be connected as apps
  url: 'nod.n8n.io',
  storeLinks: {
    github: 'https://github.com/n8n-io/nod',
    web: 'https://nod.n8n.io',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases nod-v0.11.4 ships installers (nod-arm64.dmg, nod-x64.dmg, nod-Setup-x64.exe, nod-linux-x64.flatpak) and the install guide says macOS 14+, Windows 11 x64 with WSL 2 and 20 GB free disk for the local workspace, Linux as a Flatpak preview; the app and runtime are about 1.8 GB to download and a model (API key, plan sign-in, or a local server with tool calls and 64,000 tokens of context) must be connected',
  tagline: {
    en: 'Open-source personal agent with its own Linux workspace and browser that connects to your apps and asks before it acts',
    de: 'Open-Source-Personal-Agent mit eigenem Linux-Arbeitsbereich und Browser, der sich mit Ihren Apps verbindet und vor dem Handeln fragt',
    fr: 'Agent personnel open source avec son propre espace Linux et navigateur, qui se connecte à vos applications et demande avant d’agir',
    ja: '専用のLinux作業環境とブラウザを持ち、アプリに接続して実行前に確認するオープンソースのパーソナルエージェント',
    zh: '拥有自己的 Linux 工作区和浏览器的开源个人智能体，连接你的应用并在行动前征求同意',
    es: 'Agente personal de código abierto con su propio espacio Linux y navegador, que se conecta a tus aplicaciones y pregunta antes de actuar',
    pt: 'Agente pessoal de código aberto com espaço Linux e navegador próprios, que se conecta aos seus aplicativos e pergunta antes de agir',
    ar: 'وكيل شخصي مفتوح المصدر بمساحة Linux ومتصفح خاصين به، يتصل بتطبيقاتك ويسأل قبل أن يتصرف',
    ko: '자체 Linux 작업 공간과 브라우저를 갖추고 앱에 연결하며 행동하기 전에 묻는 오픈소스 개인 에이전트',
  },
  reviewSlug: 'nod-review',
  // Comparison attributes (autonomous-agents segment) from README and docs on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, sandbox: true },
  pqReview: {
    date: '2026-12-25',
    version: '0.11.4',
    versionSourceUrl: 'https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4',
  },
  verdict: 'Best for people who want to try a self-run personal agent that asks before consequential actions and will read each approval; limited by usage sharing to n8n being on by default, app calls through an n8n-hosted service, local models needing tool calls and 64,000 tokens of context, preview Windows and Linux builds and behavior PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31', // newest commit on main, read 2027-01-01 (release nod-v0.11.4: 2026-12-24)
  lastUpstreamUpdateSource: 'https://github.com/n8n-io/nod/commits/main',
}
