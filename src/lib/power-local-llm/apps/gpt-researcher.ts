// Local AI App Directory — GPT Researcher (layer: research agent)
// Added 2026-12-18. Facts from the GitHub repo, docs.gptr.dev (LLMs, search engines) and gptr.dev/pricing.md, read 2026-12-18; no hands-on testing.
// hybrid: cloud providers by default, Ollama documented. hqCountry unset: no country or company stated on any page read (individual maintainer).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'gpt-researcher',
  name: 'GPT Researcher',
  categories: ['search-deep-research', 'autonomous-agents'],
  interfaces: ['web', 'library', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: null, // depends on the chosen model; none published
  stars: 31229, // GitHub API, 2026-12-18
  addedDate: '2026-12-18',
  status: 'listed',
  uses: ['docs'],
  url: 'gptr.dev',
  storeLinks: { web: 'https://gptr.dev', github: 'https://github.com/assafelovic/gpt-researcher' },
  installEffort: 'terminal-setup',
  installEvidence: 'README: git clone + pip, or docker compose; no desktop installer. checked 2026-12-18',
  compare: { localLlm: true, ollama: true, webSearch: true, privateDocs: true, citations: true },
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/assafelovic/gpt-researcher/releases',
  pqReview: { date: '2026-12-18', version: 'v3.8.1', versionSourceUrl: 'https://github.com/assafelovic/gpt-researcher/releases' },
  tagline: {"en":"Open-source agent that writes cited research reports; cloud by default, can use a local model with Ollama","de":"Open-Source-Agent für belegte Recherche-Berichte; standardmäßig Cloud, auch mit lokalem Modell über Ollama","fr":"Agent open source qui rédige des rapports sourcés ; cloud par défaut, modèle local possible avec Ollama","ja":"出典付きの調査レポートを書くオープンソースエージェント。既定はクラウド、Ollamaでローカルモデルも可","zh":"撰写带引用研究报告的开源智能体；默认云端，也可用Ollama本地模型","es":"Agente de código abierto que redacta informes con citas; nube por defecto y modelo local con Ollama","pt":"Agente de código aberto que escreve relatórios com citações; nuvem por padrão, modelo local com Ollama","ar":"وكيل مفتوح المصدر يكتب تقارير موثقة؛ سحابي افتراضيًا ويمكنه استخدام نموذج محلي عبر Ollama","ko":"출처 있는 조사 보고서를 작성하는 오픈소스 에이전트. 기본은 클라우드, Ollama로 로컬 모델 가능"},
  reviewSlug: 'gpt-researcher-review',
  lastVerifiedDate: '2026-12-18',
}
