// Local AI App Directory — SynapseOrch (layer: self-hosted AI workflow and agent builder; its assistant is called Synapse AI)
// Added 2027-01-02 (owner's intake list, listed there as "Synapse AI"). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from synapseorch.com (home, about, contact, privacy, terms, pricing), docs.synapseorch.com,
// the synapseorch-ai/synapse-ai README and release v2.2.14.
// No HQ flag: sources conflict (contact page: "Founder-run, based in India"; Cloud terms: law of Delaware). Owner to decide.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'synapseorch',
  name: 'SynapseOrch',
  categories: ['workflow-node-builders', 'multi-agent-orchestration'],
  interfaces: ['web', 'cli'],
  exposesApi: true, // OpenAI-compatible endpoint where every agent answers as a model (README)
  locality: 'hybrid', // self-hosted; hosted model keys or local Ollama models
  platforms: ['mac', 'linux', 'win', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'Gemini', 'MCP'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'freemium', // engine free to self-host; SynapseOrch Cloud has a free plan and paid plans
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 345, // GitHub API 2027-01-02
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'synapseorch.com',
  storeLinks: {
    web: 'https://synapseorch.com',
    github: 'https://github.com/synapseorch-ai/synapse-ai',
  },
  installEffort: 'one-command',
  installEvidence: 'README: one-line installer for macOS/Linux and Windows PowerShell, also npm, pip and Docker; release v2.2.14 has setup.sh, setup.ps1 and synapse-install.pyz; checked 2027-01-02 (not run).',
  tagline: {
    en: 'Self-hosted AI workflows that follow the plan you approved, with sign-off steps, spending limits and local models through Ollama',
    de: 'Selbst gehostete KI-Workflows nach freigegebenem Plan: Freigabeschritte, Kostenlimits und lokale Modelle über Ollama',
    fr: 'Workflows IA auto-hébergés qui suivent le plan validé : étapes d’approbation, plafonds de dépense et modèles locaux via Ollama',
    ja: '承認した計画どおりに動くセルフホストのAIワークフロー。承認ステップ、費用上限、Ollamaのローカルモデルに対応',
    zh: '自托管 AI 工作流，按你批准的计划执行：含人工确认、花费上限，支持经 Ollama 使用本地模型',
    es: 'Flujos de IA autoalojados que siguen el plan aprobado, con pasos de aprobación, límites de gasto y modelos locales vía Ollama',
    pt: 'Fluxos de IA auto-hospedados que seguem o plano aprovado, com etapas de aprovação, limite de gastos e modelos locais via Ollama',
    ar: 'مسارات عمل ذكاء اصطناعي مستضافة ذاتيًا تتبع الخطة المعتمدة، مع خطوات موافقة وحدود إنفاق ونماذج محلية عبر Ollama',
    ko: '승인한 계획대로 실행되는 자체 호스팅 AI 워크플로: 승인 단계, 지출 한도, Ollama 로컬 모델 지원',
  },
  reviewSlug: 'synapseorch-review',
  compare: {
    visualBuilder: true, // per README, workflow steps on a canvas
    localLlm: true,
    ollama: true,
    dockerDeploy: true,
    apiServer: true, // REST API and OpenAI-compatible endpoint
    mcp: true,
    desktopApp: false, // browser interface and command line
    webUi: true,
    cliTool: true,
    approvals: true, // sign-off steps
  },
  pqReview: { date: '2027-01-02', version: '2.2.14', versionSourceUrl: 'https://github.com/synapseorch-ai/synapse-ai/releases/tag/v2.2.14' },
  verdict: 'Fits people who want repeatable AI workflows with human sign-off on their own server; building from a description works best with a capable hosted model, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'LM Studio', 'vLLM'], sourceUrl: 'https://github.com/synapseorch-ai/synapse-ai', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01', // release v2.2.14
  lastUpstreamUpdateSource: 'https://github.com/synapseorch-ai/synapse-ai/releases/tag/v2.2.14',
}
