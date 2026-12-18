// Local AI App Directory — DocsGPT (layer: document Q&A / agent platform)
// Added 2026-12-18. Facts from the GitHub repo and API, docs.docsgpt.cloud and docsgpt.cloud (pricing, privacy), read 2026-12-18; no hands-on testing.
// hybrid: local engines supported, but the installer default is the hosted DocsGPT public API and a version check is on by default.
// HQ: ARC53 LTD, registered in Scotland (privacy policy).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'docsgpt',
  name: 'DocsGPT',
  categories: ['document-pdf-chat', 'rag-frameworks'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Ollama', 'OpenAI API'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // free to self-host; DocsGPT Cloud $20/seat/month (docsgpt.cloud/pricing, 2026-12-18)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 18420, // GitHub API, 2026-12-18
  addedDate: '2026-12-18',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'docsgpt.cloud',
  hqCountry: 'GB',
  hqCountrySource: 'https://www.docsgpt.cloud/privacy',
  storeLinks: { web: 'https://www.docsgpt.cloud', github: 'https://github.com/arc53/DocsGPT' },
  installEffort: 'one-command',
  installEvidence: 'docs.docsgpt.cloud/quickstart: curl -fsSL https://docs.ac/install | bash (macOS/Linux), install.ps1 (Windows), then docsgpt up. checked 2026-12-18',
  mcpSupport: true,
  compare: { localLlm: true, agents: true, visualBuilder: true, dockerDeploy: true, apiServer: true, multiFormat: true, citations: true },
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/arc53/DocsGPT',
  pqReview: { date: '2026-12-18', version: '1.3.0', versionSourceUrl: 'https://github.com/arc53/DocsGPT/releases' },
  tagline: {"en":"Self-hosted document answers with citations and agents; works with local models such as Ollama or with cloud APIs","de":"Selbst gehostete Dokumentenantworten mit Quellen und Agenten; mit lokalen Modellen wie Ollama oder Cloud-APIs","fr":"Réponses sur vos documents avec citations et agents, auto-hébergées ; modèles locaux comme Ollama ou API cloud","ja":"出典付きの文書回答とエージェントを自分で運用。Ollamaなどのローカルモデルやクラウドに対応","zh":"自托管的文档问答与智能体，带引用；支持 Ollama 等本地模型或云端 API","es":"Respuestas sobre documentos con citas y agentes, autoalojadas; con modelos locales como Ollama o APIs en la nube","pt":"Respostas sobre documentos com citações e agentes, auto-hospedadas; com modelos locais como Ollama ou APIs na nuvem","ar":"إجابات من مستنداتك مع المصادر ووكلاء على خادمك، بنماذج محلية مثل Ollama أو واجهات سحابية","ko":"출처가 달린 문서 답변과 에이전트를 직접 호스팅. Ollama 같은 로컬 모델이나 클라우드 API 지원"},
  reviewSlug: 'docsgpt-review',
  lastVerifiedDate: '2026-12-18',
}
