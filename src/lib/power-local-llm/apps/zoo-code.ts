// Local AI App Directory — Zoo Code by Zoo Technologies Inc. (open-source VS Code / JetBrains coding agent continuing Roo Code).
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: zoocode.dev (home, pricing, legal/privacy, legal/terms), docs.zoocode.dev, github.com/Zoo-Code-Org/Zoo-Code (README, PRIVACY.md, PR 3185, releases).
// HQ: CA from the privacy policy (Edmonton, Alberta) and terms (Alberta law).
// Last upstream update: 2026-12-24 (commits on main; latest release v3.104.1 of 2026-12-21) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zoo-code',
  name: 'Zoo Code',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'VS Code', 'JetBrains', 'OpenRouter', 'Anthropic', 'OpenAI', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // extension free with own keys; gateway credits and Team plan paid (zoocode.dev/pricing, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2216, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'www.zoocode.dev',
  storeLinks: {
    web: 'https://www.zoocode.dev',
    github: 'https://github.com/Zoo-Code-Org/Zoo-Code',
  },
  installEffort: 'installer',
  installEvidence: 'docs.zoocode.dev/getting-started/installing (read 2026-12-25): one-click install from VS Code Marketplace or Open VSX, or .vsix from GitHub Releases; JetBrains plugin linked from zoocode.dev',
  hqCountry: 'CA',
  hqCountrySource: 'https://www.zoocode.dev/legal/privacy',
  tagline: {
    en: 'Open-source coding agent for VS Code and JetBrains that continues Roo Code, with custom modes, MCP, local models via Ollama or LM Studio, or cloud providers',
    de: 'Open-Source-Coding-Agent für VS Code und JetBrains, der Roo Code fortführt: eigene Modi, MCP, lokale Modelle über Ollama oder LM Studio oder Cloud-Anbieter',
    fr: 'Agent de code open source pour VS Code et JetBrains qui poursuit Roo Code : modes personnalisés, MCP, modèles locaux via Ollama ou LM Studio, ou cloud',
    es: 'Agente de programación de código abierto para VS Code y JetBrains que continúa Roo Code: modos propios, MCP, modelos locales con Ollama o LM Studio, o en la nube',
    pt: 'Agente de programação de código aberto para VS Code e JetBrains que continua o Roo Code: modos próprios, MCP, modelos locais via Ollama ou LM Studio, ou nuvem',
    ja: 'Roo Codeを引き継ぐVS CodeとJetBrains向けオープンソースエージェント。独自モード、MCP、Ollama・LM Studioのローカルモデルやクラウドに対応',
    zh: '延续 Roo Code 的 VS Code 与 JetBrains 开源编程智能体：自定义模式、MCP，支持 Ollama 或 LM Studio 本地模型及云端服务商',
    ar: 'وكيل برمجة مفتوح المصدر لـ VS Code وJetBrains يواصل Roo Code: أوضاع مخصّصة وMCP ونماذج محلية عبر Ollama أو LM Studio أو سحابية',
    ko: 'Roo Code를 잇는 VS Code·JetBrains용 오픈소스 코딩 에이전트. 사용자 모드, MCP, Ollama·LM Studio 로컬 모델이나 클라우드 지원',
  },
  compare: { localLlm: true, ollama: true, vscode: true, jetbrains: true, agentMode: true, mcp: true }, // README, docs, website; missing key = not stated
  mcpSupport: true,
  reviewSlug: 'zoo-code-review',
  pqReview: { date: '2026-12-25', version: '3.104.1', versionSourceUrl: 'https://github.com/Zoo-Code-Org/Zoo-Code/releases/tag/v3.104.1' },
  verdict: 'Best for editor users who want an open-source Roo Code successor with local models; telemetry is on by default in v3.104.1 and auto-approve needs care.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/Zoo-Code-Org/Zoo-Code/commits/main',
}
