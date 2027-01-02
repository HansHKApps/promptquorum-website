// Local AI App Directory — Synthadoc by Axoviq (layer: LLM wiki compiler / notes and document knowledge base)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against axoviq.com/resources/synthadoc (product page, pip or Docker), github.com/axoviq-ai/synthadoc
// (README, LICENSE AGPL-3.0, release v1.6.0 of 2026-12-22; re-read 2027-01-01: v1.6.1, issues 679-681 closed), PyPI synthadoc 1.6.0 (2026-12-22) and axoviq.com/privacy
// (states the company "is based in Toronto, Canada"). No imprint or terms page exists (404). README defaults to Gemini Flash (cloud);
// Ollama documented, needs a GPU per the README. No category-compare block: no compare segment lists the app by name.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'synthadoc',
  name: 'Synthadoc',
  categories: ['notes-integrations', 'document-pdf-chat'],
  interfaces: ['cli', 'web', 'plugin'],
  locality: 'hybrid', // README default is Gemini Flash (cloud); Ollama runs fully local; wiki itself is Markdown on disk
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Obsidian', 'Ollama', 'Gemini', 'Anthropic', 'OpenAI', 'DeepSeek', 'MCP'],
  engine: 'external',
  license: 'AGPL-3.0', // GitHub LICENSE; README labels v1.6.0 "Community Edition", no paid edition described
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README: local Ollama model needs a GPU; cloud providers need none
  stars: 2366, // GitHub API read 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'axoviq.com/resources/synthadoc',
  storeLinks: {
    github: 'https://github.com/axoviq-ai/synthadoc',
    web: 'https://axoviq.com/resources/synthadoc',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README and product page give pip install "synthadoc[vectors]" (Python 3.11+) and a Docker image chenp/synthadoc; no installer file in the GitHub release v1.6.0 (no assets), PyPI 1.6.0 uploaded 2026-12-22',
  tagline: {
    en: 'Self-hosted LLM wiki engine that compiles documents into a cited Markdown wiki; cloud model by default, Ollama needs a GPU',
    de: 'Selbst gehostete LLM-Wiki-Engine, die Dokumente zu einem Markdown-Wiki mit Quellenangaben verarbeitet; standardmäßig Cloud-Modell, Ollama braucht eine GPU',
    fr: 'Moteur de wiki LLM auto-hébergé qui compile des documents en wiki Markdown cité ; modèle cloud par défaut, Ollama exige un GPU',
    ja: '文書を出典付きのMarkdown Wikiに変換する自己ホスト型LLM Wikiエンジン。標準はクラウドモデルで、OllamaにはGPUが必要',
    zh: '自托管的 LLM 维基引擎，把文档编译成带引用的 Markdown 维基；默认云端模型，Ollama 需要 GPU',
    es: 'Motor de wiki con LLM autoalojado que compila documentos en una wiki Markdown con citas; modelo en la nube por defecto, Ollama necesita GPU',
    pt: 'Motor de wiki com LLM auto-hospedado que compila documentos em uma wiki Markdown com citações; nuvem por padrão, o Ollama exige GPU',
    ar: 'محرك ويكي ذاتي الاستضافة يحوّل المستندات إلى ويكي Markdown بمصادر؛ نموذج سحابي افتراضياً ويحتاج Ollama إلى GPU',
    ko: '문서를 출처가 달린 Markdown 위키로 만드는 자체 호스팅 LLM 위키 엔진. 기본은 클라우드 모델이며 Ollama는 GPU가 필요',
  },
  hqCountry: 'CA',
  hqCountrySource: 'https://axoviq.com/privacy', // privacy policy: Axoviq "is based in Toronto, Canada" (no imprint page exists)
  mcpSupport: true, // README: 12-tool MCP server
  compare: { localLlm: true, multiFormat: true, citations: true, dockerDeploy: true, apiServer: true, noteApp: 'Obsidian', semanticSearch: true, chatNotes: true, },
  reviewSlug: 'synthadoc-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.6.1',
    versionSourceUrl: 'https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1',
  },
  verdict: 'Best for people comfortable with a terminal who want a cited Markdown wiki that maintains itself from their documents; limited by a cloud model as the README default, a GPU requirement for local Ollama models, no statement on telemetry in the software.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31', // last commit 2026-12-31; GitHub release v1.6.1 published 2026-12-30, read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/axoviq-ai/synthadoc/commits/main',
}
