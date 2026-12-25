// Local AI App Directory — Bionic (Bionic GPT), self-hosted agent and RAG platform
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no founder badge. Not installed or tested.
// Facts read 2026-12-25: github.com/bionic-gpt/bionic-gpt (README, LICENCE, infra-as-code/docker-compose.yml, releases, commits),
// bionic-gpt.com (home, contact, go-bionic, privacy, docs: docker-compose, ollama, private-cloud, encryption-at-rest, api).
// Last upstream update: 2026-12-16 (commit "keep catalog integrations in sync with their API spec", #1081); latest release v1.13.8 (2026-11-17).
// HQ: GB — bionic-gpt.com/privacy names the controller at 71-75 Shelton Street, London, UK.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bionic-gpt',
  name: 'Bionic',
  categories: ['general-chat-clients', 'rag-frameworks'],
  interfaces: ['web'],
  exposesApi: true,
  locality: 'hybrid', // self-hostable with local models; hosted models and a hosted demo also exist
  platforms: ['linux', 'mac', 'win', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI-compatible API'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // open source; paid support and deployment help, no public price (read 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2434,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'serve'],
  url: 'bionic-gpt.com',
  storeLinks: {
    web: 'https://bionic-gpt.com',
    github: 'https://github.com/bionic-gpt/bionic-gpt',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'docs/running-locally/docker-compose: download docker-compose.yml, docker-compose up; production via Kubernetes and Stack CLI; checked 2026-12-25',
  hqCountry: 'GB',
  hqCountrySource: 'https://bionic-gpt.com/privacy/',
  tagline: {
    en: 'Open-source agent and document-search platform that teams host themselves, with local or hosted models',
    de: 'Quelloffene Agenten- und Dokumentensuch-Plattform zum Selbsthosten, mit lokalen oder gehosteten Modellen',
    fr: 'Plateforme open source d’agents et de recherche documentaire à héberger soi-même, modèles locaux ou distants',
    es: 'Plataforma de código abierto de agentes y búsqueda documental que alojas tú, con modelos locales o remotos',
    pt: 'Plataforma de código aberto de agentes e busca em documentos para hospedar, com modelos locais ou remotos',
    ja: '自前でホストするオープンソースのエージェント・文書検索基盤。ローカルモデルにも対応',
    zh: '可自行托管的开源智能体与文档检索平台，支持本地或托管模型',
    ar: 'منصة مفتوحة المصدر للوكلاء والبحث في المستندات تستضيفها بنفسك، بنماذج محلية أو مستضافة',
    ko: '직접 호스팅하는 오픈소스 에이전트·문서 검색 플랫폼. 로컬 모델과 호스팅 모델 지원',
  },
  reviewSlug: 'bionic-gpt-review',
  pqReview: { date: '2026-12-25', version: '1.13.8', versionSourceUrl: 'https://github.com/bionic-gpt/bionic-gpt/releases' },
  compare: { localLlm: true, dockerDeploy: true, apiServer: true, ollama: true, customEndpoint: true, fileChat: true, multiUser: true },
  verdict: 'Best for internal platform teams that want to self-host an agent workspace under Apache 2.0; treat the Docker Compose setup as a trial only and plan a Kubernetes install for real use.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/bionic-gpt/bionic-gpt/commits/main',
}
