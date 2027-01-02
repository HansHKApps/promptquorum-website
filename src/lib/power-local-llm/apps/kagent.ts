// Local AI App Directory — kagent (kagent-dev/kagent): Kubernetes-native framework for AI agents, CNCF Sandbox.
// Added 2027-01-02. No maker outreach, no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, releases, kagent.dev, installation and Ollama provider documentation.
// Latest 1.x release v1.1.1 (2026-12-23); the 0.10.x line is still patched (v0.10.8, 2026-12-30).
// No HQ flag: CNCF project, no clear single company HQ stated.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kagent',
  name: 'kagent',
  categories: ['agent-frameworks', 'kubernetes-cloud-native'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'win', 'selfhosted'],
  worksWith: ['Kubernetes', 'Ollama', 'OpenAI', 'Anthropic', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 4890,
  uses: ['agent', 'build'],
  url: 'kagent.dev',
  storeLinks: {
    web: 'https://kagent.dev',
    github: 'https://github.com/kagent-dev/kagent',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Installation docs 1.x: Kubernetes 1.37+, kubectl, Helm 3, curl install script then kagent install; checked 2027-01-02 (not run)',
  pqReview: {
    date: '2027-01-02',
    version: '1.1.1',
    versionSourceUrl: 'https://github.com/kagent-dev/kagent/releases/tag/v1.1.1',
  },
  compare: {
    localLlm: true,
    ollama: true,
    multiAgent: true,
    mcp: true,
    toolCalling: true,
  },
  verdict: 'Best for platform teams that already run Kubernetes and want agents managed like other workloads; version 1.x needs a very recent cluster, and PromptQuorum has not tested it.',
  smallestLlm: {
    basis: 'not-stated',
    externalServers: ['Ollama'],
    sourceUrl: 'https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/',
    readDate: '2027-01-02',
  },
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/kagent-dev/kagent/commits/main',
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'kagent-review',
  lastVerifiedDate: '2027-01-02',
  tagline: {
    en: 'Open-source framework that runs AI agents as Kubernetes resources, with a local Ollama option',
    de: 'Open-Source-Framework, das KI-Agenten als Kubernetes-Ressourcen betreibt, auch mit lokalem Ollama',
    fr: 'Framework libre qui exécute des agents IA comme ressources Kubernetes, avec option Ollama local',
    es: 'Framework libre que ejecuta agentes de IA como recursos de Kubernetes, con opción de Ollama local',
    pt: 'Framework de código aberto que roda agentes de IA como recursos do Kubernetes, com opção de Ollama local',
    ja: 'AIエージェントをKubernetesリソースとして動かすオープンソース基盤。ローカルのOllamaにも対応',
    zh: '把 AI 智能体作为 Kubernetes 资源运行的开源框架，支持本地 Ollama',
    ar: 'إطار مفتوح المصدر يشغّل الوكلاء كموارد Kubernetes مع خيار Ollama المحلي',
    ko: 'AI 에이전트를 Kubernetes 리소스로 실행하는 오픈 소스 프레임워크, 로컬 Ollama 지원',
  },
}
