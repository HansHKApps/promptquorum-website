// Local AI App Directory — Firecrawl (layer: web scraping / crawling API for LLM pipelines)
// Added 2026-10-17 on Hans's request (found via localhosted.com). Facts read 2026-10-17 from
// firecrawl.dev, github.com/firecrawl/firecrawl (LICENSE, SELF_HOST.md, docker-compose.yaml) and
// github.com/firecrawl/firecrawl-mcp-server. Qualifies as a hybrid tool: the AGPL-3.0 core is self-hostable
// via Docker Compose, and its AI-backed features can use Ollama or an OpenAI-compatible endpoint instead of
// a cloud provider; the hosted API is the easiest path. Refreshed 2026-12-23 from primary sources (pricing page,
// privacy policy and terms, docs incl. Firecrawl Local, GitHub API, crates.io); not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'firecrawl',
  name: 'Firecrawl',
  categories: ['web-scraping-for-ai', 'sdks-libraries'],
  interfaces: ['library', 'cli', 'web'], // REST API + Python/Node.js/Go/Rust/Java/Elixir SDKs + CLI + hosted dashboard; README read 2026-12-23 also lists Ruby, .NET and PHP SDKs
  locality: 'hybrid', // self-hostable core, but the hosted API and its Fire-engine proxy/rendering layer are cloud, read 2026-10-17
  platforms: ['web', 'linux', 'mac', 'win'], // hosted API on any OS; self-hosting via Docker Compose, read 2026-10-17
  worksWith: ['Ollama', 'OpenAI API', 'MCP'], // SELF_HOST.md: "Connect OpenAI, an OpenAI-compatible endpoint, or Ollama when a feature needs it", read 2026-10-17
  engine: 'external',
  license: 'AGPL-3.0', // GitHub API 2026-12-23; README: primarily AGPL-3.0, SDKs and some UI MIT; hosted-only features (Fire-engine, Alexandria, Agent, Interact) are not in the self-hosted stack per the self-host guide
  price: 'freemium', // firecrawl.dev/pricing read 2026-12-23 ("Effective December 21, 2026. Prices in USD"): Free 1,000 credits/month, paid Hobby/Standard/Growth/Scale plans
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // scraping/crawling server; any LLM-backed extraction runs on whichever provider (incl. local Ollama) is configured, read 2026-10-17
  stars: 223369, // github.com/firecrawl/firecrawl, GitHub API 2026-12-23
  addedDate: '2026-10-17',
  status: 'listed',
  uses: ['build', 'agent', 'docs'],
  url: 'firecrawl.dev',
  storeLinks: {
    web: 'https://www.firecrawl.dev',
    github: 'https://github.com/firecrawl/firecrawl',
  },
  installEffort: 'hosted', // see InstallEffortKey in ./types.ts
  installEvidence: 'firecrawl.dev/pricing (read 2026-12-23): hosted API with a Free plan of 1,000 credits per month; Firecrawl Local is a single binary via cargo install (docs.firecrawl.dev quickstart); self-hosting is the multi-step Docker Compose path in SELF_HOST.md.',
  tagline: {
    en: 'Knowledge infrastructure for AI agents: web data plus the Alexandria data-provider library through one API, MCP or CLI, hosted, self-hosted with Docker or as the Firecrawl Local binary',
    de: 'Wissensinfrastruktur für KI-Agenten: Web-Daten plus die Alexandria-Bibliothek mit Datenanbietern über eine API, MCP oder CLI, gehostet, per Docker selbst betreibbar oder als Firecrawl-Local-Binary',
    fr: 'Infrastructure de connaissances pour agents IA : données web et bibliothèque de fournisseurs Alexandria via une API, MCP ou CLI, en version hébergée, auto-hébergée avec Docker ou en binaire Firecrawl Local',
    ja: 'AIエージェント向けのナレッジ基盤。WebデータとデータプロバイダーのAlexandriaライブラリを、1つのAPI・MCP・CLIで提供。ホスト版、Dockerによるセルフホスト、Firecrawl Localバイナリに対応',
    zh: '面向AI智能体的知识基础设施：网页数据加上Alexandria数据提供方资料库，通过一个API、MCP或CLI使用，支持托管使用、通过Docker自托管或使用Firecrawl Local二进制文件',
    es: 'Infraestructura de conocimiento para agentes de IA: datos web y la biblioteca de proveedores Alexandria mediante una API, MCP o CLI, alojada, autoalojada con Docker o como binario Firecrawl Local',
    pt: 'Infraestrutura de conhecimento para agentes de IA: dados da web e a biblioteca de provedores Alexandria por meio de uma API, MCP ou CLI, hospedada, auto-hospedada com Docker ou como binário Firecrawl Local',
    ar: 'بنية تحتية للمعرفة لوكلاء الذكاء الاصطناعي: بيانات الويب إضافةً إلى مكتبة مزودي البيانات Alexandria عبر API أو MCP أو CLI واحدة، كخدمة مستضافة أو مستضافة ذاتيًا عبر Docker أو كملف Firecrawl Local التنفيذي',
    ko: 'AI 에이전트를 위한 지식 인프라: 웹 데이터와 Alexandria 데이터 제공자 라이브러리를 하나의 API, MCP 또는 CLI로 제공하며, 호스팅 버전, Docker 셀프호스팅, Firecrawl Local 바이너리를 지원',
  },
  reviewSlug: 'firecrawl-review', // dedicated PromptQuorum review - added 2026-10-17, refreshed 2026-12-23
  hqCountry: 'US', // privacy policy: "registered as a corporation in Delaware", servers in the US; terms: Delaware corporation, California law (read 2026-12-23)
  hqCountrySource: 'https://www.firecrawl.dev/privacy-policy',
  pqReview: { date: '2026-12-23', version: 'v2.11.0', versionSourceUrl: 'https://github.com/firecrawl/firecrawl/releases/tag/v2.11.0' },
  mcpSupport: true, // official firecrawl-mcp-server (MIT) at github.com/firecrawl/firecrawl-mcp-server, read 2026-10-17
  compare: { localLlm: true, ollama: true, mcp: true },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-23', // GitHub API (latest published release v2.11.0 on 2026-06-19; tags reach v2.11.987 on 2026-12-22; last push 2026-12-23T13:03:42Z, whichever is newer), read 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/firecrawl/firecrawl',
}
