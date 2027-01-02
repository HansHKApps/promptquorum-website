// Local AI App Directory — Harly (layer: self-hosted open-source applicant tracking system with optional bring-your-own AI)
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02 from github.com/Vytral/harly (GitHub API, README, releases, issues, i18n config at v0.7.0), docs.harly.dev and harly.dev.
// Last upstream update: 2027-01-01 (release v0.7.0 and commits on main) -> NOT stale.
// HQ CL: the maintainer organisation's own GitHub profile ("built from Chile"); harly.dev privacy and terms name no country.
// compare: 'industry-domain' has no segment for hiring software, so left empty.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'harly',
  name: 'Harly',
  categories: ['enterprise-compliance'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted; AI is optional and goes to the provider the operator configures (cloud or Ollama / OpenAI-compatible)
  platforms: ['selfhosted', 'web'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic Claude', 'Google Gemini', 'OpenRouter', 'MCP', 'Docker'],
  engine: 'external', // no model is bundled
  license: 'MIT',
  price: 'free', // README and harly.dev: every feature included; server and AI provider costs are separate
  hardware: { ramGb: 2, vramGb: null, cpuOnly: true }, // Harly server minimum (plus 1 GB swap) per docs; excludes a local model
  stars: 32, // GitHub API read 2027-01-02
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'harly.dev',
  storeLinks: {
    web: 'https://harly.dev',
    github: 'https://github.com/Vytral/harly',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and docs quickstart: 64-bit Linux host with Docker 24+, Compose 2.20+ and Node 20.12+, a DNS record, then npm install -g @harly/cli and harly init; release v0.7.0 has no installer assets; read 2027-01-02',
  mcpSupport: true,
  menuLanguages: {
    codes: ['en', 'es', 'pt-BR', 'de', 'fr', 'nl-NL'],
    sourceUrl: 'https://github.com/Vytral/harly/blob/v0.7.0/apps/web/src/i18n/config.ts',
    readDate: '2027-01-02',
  },
  smallestLlm: {
    basis: 'not-stated',
    externalServers: ['Ollama'],
    sourceUrl: 'https://docs.harly.dev/product/ai-features',
    readDate: '2027-01-02',
  },
  tagline: {
    en: 'Free, open-source applicant tracking system you host on your own server, with optional AI from your own provider key, Ollama or an OpenAI-compatible server',
    de: 'Kostenloses, quelloffenes Bewerbermanagement auf eigenem Server, mit optionaler KI über eigenen API-Schlüssel, Ollama oder einen OpenAI-kompatiblen Server',
    fr: 'Suivi des candidatures gratuit et open source à héberger chez vous, avec IA facultative via votre clé, Ollama ou un serveur compatible OpenAI',
    ja: '自社サーバーで動かす無料のオープンソース採用管理システム。AIは任意で、自分のAPIキー、Ollama、OpenAI互換サーバーを利用',
    zh: '可部署在自有服务器上的免费开源招聘管理系统，AI 可选，支持自有 API 密钥、Ollama 或兼容 OpenAI 的服务器',
    es: 'Seguimiento de candidaturas gratuito y de código abierto en tu propio servidor, con IA opcional mediante tu clave, Ollama o un servidor compatible con OpenAI',
    pt: 'Acompanhamento de candidaturas gratuito e de código aberto no seu servidor, com IA opcional via sua chave, Ollama ou servidor compatível com OpenAI',
    ar: 'نظام مجاني ومفتوح المصدر لتتبّع المتقدمين تستضيفه على خادمك، مع ذكاء اصطناعي اختياري بمفتاحك أو عبر Ollama أو خادم متوافق مع OpenAI',
    ko: '자체 서버에서 운영하는 무료 오픈소스 채용 관리 시스템. AI는 선택 사항이며 자체 API 키, Ollama, OpenAI 호환 서버를 사용',
  },
  reviewSlug: 'harly-review',
  pqReview: {
    date: '2027-01-02',
    version: '0.7.0',
    versionSourceUrl: 'https://github.com/Vytral/harly/releases/tag/v0.7.0',
  },
  verdict: 'Best for a small team that can run a Linux server and wants its hiring records and AI provider under its own control; it is in public beta and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/Vytral/harly/releases/tag/v0.7.0',
  hqCountry: 'CL',
  hqCountrySource: 'https://github.com/Vytral',
}
