// Local AI App Directory — Inferpal (layer: coding agent extension for Visual Studio and VS Code; works against a user-run model server)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from inferpal.estaxnet.fr (home) and the GitHub repository EstaxNet/Inferpal (README, docs/providers.md, docs/remote-inference.md,
// release v1.9.4 published 2026-11-26 with a Visual Studio .vsix, VS Code .vsix per platform and Agent Client Protocol packages, GPL-3.0). robots.txt of the site allows all. No hands-on test.
// HQ: no privacy page, imprint or address on the site (/privacy, /imprint, /about, /contact return 404); described as "an independent open-source project by EstaxNet" -> no flag.
// Last upstream update: 2026-11-26 (release v1.9.4; later default-branch activity is a dependency-bot pull request) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'inferpal',
  name: 'Inferpal',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['plugin'],
  locality: 'local', // maker: code goes only to the model server the user sets (Ollama, LM Studio, llama.cpp, vLLM, OpenAI-compatible); no Inferpal server, no account, no telemetry
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'OpenAI-compatible servers', 'MCP servers', 'Agent Client Protocol', 'Visual Studio', 'VS Code'],
  engine: 'external', // the user runs the model server; Inferpal does not bundle a model
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: 8, cpuOnly: null, variesByModel: true }, // maker's own bench measured 8 GB to 24 GB of graphics memory; nothing below 8 GB
  stars: 9, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'inferpal.estaxnet.fr',
  storeLinks: {
    web: 'https://inferpal.estaxnet.fr/',
    github: 'https://github.com/EstaxNet/Inferpal',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the site and README link the Visual Studio Marketplace and VS Code Marketplace listings; GitHub release v1.9.4 ships Inferpal-vs2026-1.9.4.vsix, per-platform VS Code .vsix files and Agent Client Protocol packages. A model server (Ollama or LM Studio) is installed separately',
  tagline: {
    en: 'Free GPL-3.0 coding agent for Visual Studio and VS Code that works against your own Ollama or LM Studio server; per its site, no account, no telemetry and every write waits for approval',
    de: 'Kostenloser GPL-3.0-Coding-Agent für Visual Studio und VS Code mit Ihrem eigenen Ollama- oder LM-Studio-Server; laut Website ohne Konto und Telemetrie, jeder Schreibvorgang wartet auf Freigabe',
    fr: 'Agent de code gratuit GPL-3.0 pour Visual Studio et VS Code, avec votre propre serveur Ollama ou LM Studio ; selon son site, sans compte ni télémétrie, chaque écriture attend votre approbation',
    ja: 'Visual StudioとVS Code向けのGPL-3.0無料コーディングエージェント。自分のOllamaやLM Studioサーバーで動き、公式サイトによるとアカウントもテレメトリもなく、書き込みはすべて承認を待ちます',
    zh: '面向 Visual Studio 和 VS Code 的免费 GPL-3.0 编码智能体，使用你自己的 Ollama 或 LM Studio 服务器；据官网，无账号、无遥测，每次写入都等待批准',
    es: 'Agente de código gratuito GPL-3.0 para Visual Studio y VS Code con tu propio servidor Ollama o LM Studio; según su sitio, sin cuenta ni telemetría y cada escritura espera aprobación',
    pt: 'Agente de código gratuito GPL-3.0 para Visual Studio e VS Code com seu próprio servidor Ollama ou LM Studio; segundo o site, sem conta nem telemetria e cada gravação espera aprovação',
    ar: 'وكيل برمجة مجاني بترخيص GPL-3.0 لـ Visual Studio وVS Code مع خادم Ollama أو LM Studio الخاص بك؛ بحسب موقعه لا حساب ولا تتبّع وكل كتابة تنتظر الموافقة',
    ko: 'Visual Studio와 VS Code용 GPL-3.0 무료 코딩 에이전트로 직접 운영하는 Ollama나 LM Studio 서버와 동작합니다. 공식 사이트에 따르면 계정과 텔레메트리가 없고 모든 쓰기는 승인을 기다립니다',
  },
  // Comparison attributes (coding-assistants segment): site and README read 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, vscode: true, agentMode: true, autocomplete: true, mcp: true },
  reviewSlug: 'inferpal-review',
  pqReview: { date: '2026-12-25', version: '1.9.4', versionSourceUrl: 'https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4' },
  verdict: 'For developers who want a coding agent in Visual Studio or VS Code against a model server they run, with approvals and undo on every write, and who have the graphics memory or a network machine to host a model; treat the privacy claims as the maker\'s and try approvals and undo on a throwaway project first.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-26',
  lastUpstreamUpdateSource: 'https://github.com/EstaxNet/Inferpal/releases/tag/v1.9.4',
}
