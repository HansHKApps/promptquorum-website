// Local AI App Directory — fx by Vercel Labs (layer: terminal coding agent)
// Added 2027-01-02 (app intake). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from github.com/vercel-labs/fx and fx.sh (docs, privacy page).
// HQ US: fx.sh/privacy names Vercel Inc. with a Covina, CA postal address.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fx',
  name: 'fx (Vercel Labs)',
  categories: ['terminal-coding-agents'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'OpenRouter', 'Vercel AI Gateway', 'MCP', 'ACP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 4500,
  uses: ['code', 'agent'],
  url: 'fx.sh',
  storeLinks: { web: 'https://fx.sh/', github: 'https://github.com/vercel-labs/fx' },
  installEffort: 'one-command',
  installEvidence: 'README on 2027-01-02: curl -fsSL https://fx.sh/setup.sh | bash; release assets are tar.gz for macOS and Linux.',
  hqCountry: 'US',
  hqCountrySource: 'https://fx.sh/privacy',
  mcpSupport: true,
  pqReview: { date: '2027-01-02', version: '0.0.21', versionSourceUrl: 'https://github.com/vercel-labs/fx/releases' },
  verdict: 'Fits terminal users who want a small native coding agent; marked experimental, auto permission mode by default, and PromptQuorum has not tested it.',
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true },
  smallestLlm: { basis: 'smallest-named', model: 'qwen2.5:1.5b', paramSize: '1.5B', externalServers: ['Ollama', 'vLLM'], sourceUrl: 'https://fx.sh/docs/configure-fx/custom-model-connections', readDate: '2027-01-02' },
  tagline: {
    en: "Small open-source coding agent for the terminal, one native binary that can use Ollama",
    de: "Kleiner quelloffener Coding-Agent fürs Terminal: eine native Binärdatei, auch mit Ollama",
    fr: "Petit agent de code libre pour le terminal : un seul binaire natif, compatible Ollama",
    es: "Pequeño agente de código abierto para terminal: un solo binario nativo, compatible con Ollama",
    pt: "Pequeno agente de código aberto para terminal: um único binário nativo, compatível com Ollama",
    ja: "単一ネイティブバイナリでOllamaにも対応する端末向け小型コーディングエージェント",
    zh: "小巧的开源终端编程智能体：单一原生二进制，可连接Ollama",
    ar: "وكيل برمجة صغير مفتوح المصدر للطرفية، ملف أصلي واحد يعمل مع Ollama",
    ko: "네이티브 바이너리 하나로 Ollama까지 쓰는 작은 오픈 소스 터미널 코딩 에이전트",
  },
  reviewSlug: 'fx-review',
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-02',
  lastUpstreamUpdateSource: 'https://github.com/vercel-labs/fx/commits/main',
  addedDate: '2027-01-02',
  status: 'listed',
}
