// Local AI App Directory — Open Accountant (CLI "Wilson"; layer: terminal AI bookkeeping with a local Ollama option; Finance)
// Added 2027-01-02 from the owner's candidate list. No maker outreach; no founder-review badge; not hands-on tested. Review: open-accountant-review.
// Facts read 2027-01-02 from openaccountant.ai (home, /pricing, /privacy, /terms, /about, /security, /integrations/ollama, /integrations/transformers-js, /install.sh),
//   docs.openaccountant.ai and github.com/openaccountant/wilson (README, CHANGELOG, package.json; GitHub API: MIT, 59 stars, not archived, release v0.11.1 on 2026-11-08).
// Locality 'hybrid': Ollama or in-process Transformers.js locally; cloud model providers, web search and bank sync are also offered.
// HQ: no company, address or country on any page read (about page still shows placeholders) -> no flag.
// Last upstream update: release 2026-11-08; later commits (to 2026-11-29) are CI and dependency bumps -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-accountant',
  name: 'Open Accountant',
  categories: ['finance'],
  interfaces: ['cli', 'web'], // terminal app plus a local web dashboard
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'win', 'selfhosted'], // install.sh (macOS/Linux), docs install.ps1 (Windows), docker-compose.yml
  worksWith: ['Ollama', 'Transformers.js', 'OpenAI API', 'Anthropic', 'Google Gemini', 'OpenRouter', 'LiteLLM', 'MCP'],
  engine: 'both', // Ollama or cloud providers; Transformers.js runs in process (beta)
  license: 'MIT',
  price: 'freemium', // CLI free; Pro $99/yr or $20/mo; paid skills per use
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 59,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'openaccountant.ai',
  storeLinks: { web: 'https://openaccountant.ai', github: 'https://github.com/openaccountant/wilson' },
  installEffort: 'one-command',
  installEvidence: 'openaccountant.ai/install.sh (read 2027-01-02): `curl -fsSL https://openaccountant.ai/install.sh | sh` downloads the wilson binary from GitHub Releases and checks SHA256SUMS; docs give a PowerShell line for Windows. A wilson.mcpb file for Claude Desktop is also published.',
  lastUpstreamUpdate: '2026-11-08',
  lastUpstreamUpdateSource: 'https://github.com/openaccountant/wilson/releases/tag/v0.11.1',
  pqReview: { date: '2027-01-02', version: '0.11.1', versionSourceUrl: 'https://github.com/openaccountant/wilson/releases/tag/v0.11.1' },
  mcpSupport: true, // README: MCP client (external servers); docs/claude-desktop.md: MCP server mode
  smallestLlm: {
    basis: 'smallest-named',
    model: 'Qwen2.5 0.5B (in-process Transformers.js, beta)',
    paramSize: '0.5B',
    externalServers: ['Ollama'],
    sourceUrl: 'https://openaccountant.ai/integrations/transformers-js',
    readDate: '2027-01-02',
  },
  tagline: {
    en: 'Open-source AI bookkeeper for the terminal that imports bank statements, categorises spending and works with local Ollama models',
    de: 'Quelloffener KI-Buchhalter fürs Terminal: importiert Kontoauszüge, ordnet Ausgaben Kategorien zu und arbeitet mit lokalen Ollama-Modellen',
    fr: 'Comptable IA open source en terminal : importe les relevés bancaires, classe les dépenses et fonctionne avec des modèles Ollama locaux',
    ja: '銀行明細を取り込み支出を分類する、ターミナル向けのオープンソースAI記帳ツール。ローカルのOllamaモデルに対応',
    zh: '终端里的开源 AI 记账工具：导入银行流水、为支出分类，支持本地 Ollama 模型',
    es: 'Contable con IA de código abierto para la terminal: importa extractos, clasifica gastos y funciona con modelos locales de Ollama',
    pt: 'Contador com IA de código aberto no terminal: importa extratos, categoriza gastos e funciona com modelos locais do Ollama',
    ar: 'محاسب ذكاء اصطناعي مفتوح المصدر للطرفية: يستورد كشوف البنك ويصنّف المصروفات ويعمل مع نماذج Ollama المحلية',
    ko: '은행 명세서를 가져와 지출을 분류하고 로컬 Ollama 모델로 작동하는 터미널용 오픈소스 AI 장부 도구',
  },
  reviewSlug: 'open-accountant-review',
  verdict: 'For people comfortable in a terminal who want bank statements categorised with a local model; check every figure and read what the paid tier processes online.',
  lastVerifiedDate: '2027-01-02',
}
