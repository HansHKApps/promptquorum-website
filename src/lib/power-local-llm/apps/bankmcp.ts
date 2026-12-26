// Local AI App Directory — BankMCP by Nils Smed and contributors (layer: self-hosted read-only MCP server for bank accounts)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. Not installed or tested.
// Facts verified 2026-12-25 against: bankmcp.dk (home, security, questions, banks), github.com/noskillish/bankmcp (README, LICENSE,
// SECURITY.md, package.json, scripts/local-chat.ts, releases, commits, issues) and the npm registry entry for `bankmcp`.
// Last upstream update: 2026-12-02 (release v0.1.16 and commits of that day) -> NOT stale.
// HQ: not stated anywhere read (no maker privacy policy or impressum; /privacy and /terms on bankmcp.dk are 404; the .dk domain is not
// used as evidence) -> no flag.
// platforms: Node 24+ package and Claude Desktop bundle (README names a MacBook Air and the changelog names Windows) plus linux/amd64 and
// linux/arm64 container images for self-hosting.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bankmcp',
  name: 'BankMCP',
  categories: ['finance', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin'],
  locality: 'hybrid', // server runs on your machine or host; every bank request passes Enable Banking, and the AI model is whichever you connect
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['MCP', 'Claude', 'Claude Code', 'Ollama', 'Enable Banking', 'Docker'],
  engine: 'external', // no model bundled; the MCP client or a local Ollama model does the reasoning
  license: 'MIT',
  price: 'free', // software is free; Enable Banking registration free for own accounts per the README; hosting costs are yours
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 357,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'bankmcp.dk',
  storeLinks: {
    web: 'https://bankmcp.dk',
    github: 'https://github.com/noskillish/bankmcp',
  },
  installEffort: 'one-command',
  installEvidence: 'README: `claude mcp add bankmcp -- npx -y bankmcp` (Node 24+), a bankmcp.mcpb bundle on GitHub releases for Claude Desktop, or `docker run ghcr.io/noskillish/bankmcp`; an Enable Banking account and about ten minutes of setup are also needed; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Self-hosted, read-only MCP server that lets an AI assistant or a local Ollama model query your European bank accounts via Enable Banking',
    de: 'Selbst gehosteter, rein lesender MCP-Server: KI-Assistent oder lokales Ollama-Modell fragt europäische Bankkonten über Enable Banking ab',
    fr: "Serveur MCP auto-hébergé en lecture seule : un assistant IA ou un modèle Ollama local consulte vos comptes européens via Enable Banking",
    ja: '自前運用の読み取り専用MCPサーバー。AIアシスタントやローカルのOllamaモデルが、Enable Banking経由で欧州の銀行口座を参照',
    zh: '自托管的只读 MCP 服务器，让 AI 助手或本地 Ollama 模型通过 Enable Banking 查询你的欧洲银行账户',
    es: 'Servidor MCP autoalojado de solo lectura: un asistente de IA o un modelo local en Ollama consulta tus cuentas europeas vía Enable Banking',
    pt: 'Servidor MCP auto-hospedado somente leitura: um assistente de IA ou modelo local no Ollama consulta contas europeias via Enable Banking',
    ar: 'خادم MCP ذاتي الاستضافة للقراءة فقط يتيح لمساعد ذكاء اصطناعي أو نموذج Ollama محلي الاستعلام عن حساباتك المصرفية الأوروبية عبر Enable Banking',
    ko: '직접 호스팅하는 읽기 전용 MCP 서버. AI 어시스턴트나 로컬 Ollama 모델이 Enable Banking으로 유럽 은행 계좌를 조회',
  },
  reviewSlug: 'bankmcp-review',
  pqReview: { date: '2026-12-25', version: '0.1.16', versionSourceUrl: 'https://github.com/noskillish/bankmcp/releases' },
  verdict: 'Best for people with European bank accounts who already run an MCP client and can manage a small server or a Node package; read-only and open source, but every bank request passes Enable Banking and the maker calls local-model use experimental.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, cliTool: true, dockerDeploy: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-02',
  lastUpstreamUpdateSource: 'https://github.com/noskillish/bankmcp/releases',
}
