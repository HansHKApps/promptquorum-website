// Local AI App Directory — Vespa (layer: self-hosted search, vector and ranking platform)
// Added 2026-12-25 (app intake batch). No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: vespa.ai, vespa.ai/pricing, vespa.ai/company, vespa.ai/privacy-policy (Vespa.ai AS, Norwegian data
// protection law), docs.vespa.ai (local deployment, Docker containers, security guide, local LLMs, releases) and
// github.com/vespa-engine/vespa (README, LICENSE Apache-2.0, releases, commits). Nothing installed or tested.
// Last upstream update: 2026-12-22 (code commits on master); latest GitHub release v8.804.15 on 2026-12-09 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vespa',
  name: 'Vespa',
  categories: ['vector-databases', 'rag-frameworks'],
  interfaces: ['cli', 'library'],
  locality: 'local', // self-hosted open-source engine; Vespa Cloud is a separate paid service
  platforms: ['mac', 'win', 'linux'], // local quick start: Linux, macOS or Windows 10 Pro with Docker or Podman
  worksWith: null,
  engine: 'both', // can run GGUF models itself via llama.cpp (Beta) or call external model providers
  license: 'Apache-2.0',
  price: 'free', // open-source engine; Vespa Cloud / Enclave / Enterprise are paid
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // docs: minimum 4 GB RAM for Docker/Podman; local models run on CPU or GPU
  stars: 7225,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build', 'serve'],
  url: 'vespa.ai',
  storeLinks: {
    web: 'https://vespa.ai',
    github: 'https://github.com/vespa-engine/vespa',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'docs.vespa.ai local deployment: install the Vespa CLI, run the vespaengine/vespa Docker or Podman container, then clone and deploy an application package; checked 2026-12-25',
  hqCountry: 'NO',
  hqCountrySource: 'https://vespa.ai/privacy-policy/',
  tagline: {
    en: 'Self-hosted search and vector platform that combines keyword, vector and structured queries with machine-learned ranking',
    de: 'Selbst gehostete Such- und Vektorplattform, die Stichwort-, Vektor- und strukturierte Abfragen mit gelerntem Ranking verbindet',
    fr: 'Plateforme de recherche et de vecteurs à héberger soi-même, combinant mots-clés, vecteurs et requêtes structurées avec un classement appris',
    ja: 'キーワード・ベクトル・構造化検索と学習ランキングを組み合わせる、セルフホスト型の検索・ベクトル基盤',
    zh: '可自托管的搜索与向量平台，结合关键词、向量和结构化查询与机器学习排序',
    es: 'Plataforma autoalojada de búsqueda y vectores que combina consultas por palabras, vectores y campos con un ranking aprendido',
    pt: 'Plataforma self-hosted de busca e vetores que combina palavras-chave, vetores e consultas estruturadas com ranqueamento aprendido',
    ar: 'منصة بحث ومتجهات ذاتية الاستضافة تجمع الكلمات المفتاحية والمتجهات والاستعلامات المنظمة مع ترتيب متعلَّم',
    ko: '키워드·벡터·구조화 질의를 머신러닝 랭킹과 결합하는 자체 호스팅 검색·벡터 플랫폼',
  },
  reviewSlug: 'vespa-review',
  pqReview: { date: '2026-12-25', version: '8.804.15', versionSourceUrl: 'https://github.com/vespa-engine/vespa/releases' },
  compare: { dockerDeploy: true, hybridSearch: true, metadataFilter: true, clustered: true, managedCloud: true, localLlm: true, apiServer: true },
  verdict: 'Best for developers who need search and ranking in one self-hosted system and can run a server; limited by the work of writing an application package and by a self-hosted default that accepts unauthenticated reads and writes until secured.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/vespa-engine/vespa/commits/master',
}
