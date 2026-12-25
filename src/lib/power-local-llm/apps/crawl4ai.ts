// Local AI App Directory — Crawl4AI (layer: web crawler / scraping library for LLM pipelines)
// Added 2026-12-25. Facts read 2026-12-25 from github.com/unclecode/crawl4ai (README, LICENSE, releases, advisories, API),
// docs.crawl4ai.com (installation, self-hosting, LLM strategies) and crawl4ai.com (site, privacy, terms). Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'crawl4ai',
  name: 'Crawl4AI',
  categories: ['web-scraping-for-ai', 'sdks-libraries'],
  interfaces: ['library', 'cli', 'web'],
  locality: 'hybrid', // library and Docker server run locally; Crawl4AI Cloud is a separate hosted service
  platforms: ['mac', 'linux', 'win', 'selfhosted'], // Python >=3.10 package and official Docker image
  worksWith: ['Ollama', 'OpenAI API', 'MCP', 'Docker'],
  engine: 'external', // LLM extraction uses any LiteLLM provider; crawling needs no model
  license: 'Apache-2.0 with added attribution requirement', // LICENSE file, read 2026-12-25
  price: 'freemium', // library free; cloud free tier and paid plans (crawl4ai.com 2026-12-25)
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // self-hosting guide: at least 4 GB RAM for the container
  stars: 89407, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent', 'docs'],
  url: 'crawl4ai.com',
  storeLinks: {
    web: 'https://crawl4ai.com',
    github: 'https://github.com/unclecode/crawl4ai',
  },
  installEffort: 'one-command',
  installEvidence: 'README (read 2026-12-25): "pip install -U crawl4ai" plus "crawl4ai-setup", or one "docker run ... unclecode/crawl4ai:latest" with an API token.',
  tagline: {
    en: 'Open-source crawler that turns web pages into Markdown or structured data for LLMs, as a Python library or Docker server; its LICENSE adds a credit requirement',
    de: 'Quelloffener Crawler, der Webseiten in Markdown oder strukturierte Daten für LLMs wandelt, als Python-Bibliothek oder Docker-Server; die LICENSE verlangt eine Namensnennung',
    fr: 'Robot d’exploration open source qui transforme des pages web en Markdown ou données structurées pour LLM, en bibliothèque Python ou serveur Docker ; la LICENSE exige une mention',
    ja: 'WebページをLLM向けのMarkdownや構造化データに変換するオープンソースのクローラー。Pythonライブラリ／Dockerサーバー。LICENSEに表示要件あり',
    zh: '开源爬虫，把网页转成供大模型使用的 Markdown 或结构化数据，支持 Python 库和 Docker 服务；LICENSE 附加署名要求',
    es: 'Rastreador de código abierto que convierte páginas web en Markdown o datos estructurados para LLM, como biblioteca Python o servidor Docker; su LICENSE exige una mención',
    pt: 'Rastreador de código aberto que transforma páginas web em Markdown ou dados estruturados para LLMs, como biblioteca Python ou servidor Docker; a LICENSE exige crédito',
    ar: 'زاحف مفتوح المصدر يحوّل صفحات الويب إلى Markdown أو بيانات منظمة للنماذج اللغوية، كمكتبة Python أو خادم Docker، مع شرط إسناد في رخصته',
    ko: '웹 페이지를 LLM용 Markdown이나 구조화 데이터로 바꾸는 오픈소스 크롤러. Python 라이브러리와 Docker 서버 제공, LICENSE에 표시 요건 있음',
  },
  reviewSlug: 'crawl4ai-review',
  hqCountry: 'SG', // privacy policy and terms: CONTEXT4AI PTE LTD, Singapore (no impressum published)
  hqCountrySource: 'https://crawl4ai.com/privacy',
  pqReview: { date: '2026-12-25', version: '0.9.7', versionSourceUrl: 'https://github.com/unclecode/crawl4ai/releases/tag/v0.9.7' },
  mcpSupport: true, // Docker deployment README documents MCP connections
  compare: { localLlm: true, ollama: true, mcp: true }, // verified 2026-12-25
  verdict: 'Best for developers who want a local, scriptable crawler for RAG data; limited by the added attribution requirement in the LICENSE file and frequent security fixes to apply on the server.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // release v0.9.7 and merge on main, GitHub API
  lastUpstreamUpdateSource: 'https://github.com/unclecode/crawl4ai/releases/tag/v0.9.7',
}
