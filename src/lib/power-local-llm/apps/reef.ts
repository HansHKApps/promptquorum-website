// Local AI App Directory — Reef by Human-Agent-Society (layer: server for agents that improve from feedback)
// Added 2027-01-02 (app intake). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from github.com/Human-Agent-Society/reef (README, installation and production guides, releases, commits).
// HQ: no country stated by a primary source, so no flag.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'reef',
  name: 'Reef',
  categories: ['training-frameworks', 'agent-frameworks'],
  interfaces: ['cli', 'library'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['linux', 'mac'],
  worksWith: ['Ollama', 'SGLang', 'Slime', 'Tinker', 'OpenAI', 'Docker'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 7600,
  uses: ['agent', 'build', 'serve'],
  url: 'reefinfra.ai',
  storeLinks: { web: 'https://reefinfra.ai/', github: 'https://github.com/Human-Agent-Society/reef' },
  installEffort: 'terminal-setup',
  installEvidence: 'README on 2027-01-02: source install with uv and Git LFS; GPU image built with Docker for weight training.',
  pqReview: { date: '2027-01-02', version: '0.1.3', versionSourceUrl: 'https://github.com/Human-Agent-Society/reef/releases' },
  verdict: 'Fits developers who want agents to improve from feedback; young project under refactoring, source install, and PromptQuorum has not tested it.',
  compare: { multiGpu: true, pythonLibrary: true, cliTool: true },
  smallestLlm: { basis: 'smallest-named', model: 'Qwen2.5-1.5B-Instruct', paramSize: '1.5B', externalServers: ['Ollama', 'SGLang'], sourceUrl: 'https://github.com/Human-Agent-Society/reef', readDate: '2027-01-02' },
  tagline: {
    en: "Open-source server that improves AI agents from feedback by training weights or rewriting their harness",
    de: "Open-Source-Server, der KI-Agenten aus Feedback verbessert: Gewichte trainieren oder Harness überarbeiten",
    fr: "Serveur libre qui améliore les agents d’IA grâce aux retours, via les poids ou le harnais",
    es: "Servidor de código abierto que mejora agentes de IA con feedback: pesos o harness",
    pt: "Servidor de código aberto que melhora agentes de IA com feedback: pesos ou harness",
    ja: "評価をもとに重みやハーネスを改善するAIエージェント向けオープンソースサーバー",
    zh: "根据反馈训练权重或改写harness、持续改进AI智能体的开源服务器",
    ar: "خادم مفتوح المصدر يحسّن وكلاء الذكاء الاصطناعي من التقييمات بتدريب الأوزان أو تعديل التعليمات",
    ko: "피드백으로 가중치를 학습하거나 하네스를 고쳐 AI 에이전트를 개선하는 오픈 소스 서버",
  },
  reviewSlug: 'reef-review',
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-02',
  lastUpstreamUpdateSource: 'https://github.com/Human-Agent-Society/reef/commits/main',
  addedDate: '2027-01-02',
  status: 'listed',
}
