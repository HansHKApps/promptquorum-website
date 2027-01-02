// Local AI App Directory — Darkmoon (ASCIT31/Dark-Moon, ASC-IT): autonomous penetration testing agents for authorised targets.
// Added 2027-01-02. No maker outreach, no founder badge. NOT hands-on tested. Dual-use tool: described factually, no usage how-to.
// Facts read 2027-01-02: README, docs/full.md (models and hardware), docker-compose.yml, release v1.7.0, dark-moon.org.
// Community edition AGPL-3.0 since v1.7.0; paid Pro listed at EUR 149 per month billed annually.
// HQ FR: site footer and structured data, ASC-IT, Toulouse.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'darkmoon',
  name: 'Darkmoon',
  categories: ['autonomous-agents'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Ollama', 'llama.cpp', 'Anthropic', 'OpenAI', 'Docker'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'freemium',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 1672,
  uses: ['agent'],
  url: 'dark-moon.org',
  storeLinks: {
    web: 'https://dark-moon.org',
    github: 'https://github.com/ASCIT31/Dark-Moon',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: git clone, ./install.sh builds the Docker Compose stack, then ./darkmoon.sh; needs Docker and an LLM API key or local model; checked 2027-01-02 (not run)',
  pqReview: {
    date: '2027-01-02',
    version: '1.7.0',
    versionSourceUrl: 'https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0',
  },
  compare: {
    localLlm: true,
    ollama: true,
    codeExecution: true,
  },
  verdict: 'For security staff testing systems they are authorised to test, on a dedicated machine; the default setup grants broad host access, there is no independent benchmark, and PromptQuorum has not tested it.',
  smallestLlm: {
    basis: 'smallest-named',
    model: 'Qwen3-Coder-30B-A3B-Instruct',
    paramSize: '30B',
    memoryNeed: '24 GB GPU',
    externalServers: ['Ollama', 'llama.cpp'],
    sourceUrl: 'https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md',
    readDate: '2027-01-02',
  },
  lastUpstreamUpdate: '2026-12-29',
  lastUpstreamUpdateSource: 'https://github.com/ASCIT31/Dark-Moon/commits/master',
  hqCountry: 'FR',
  hqCountrySource: 'https://dark-moon.org',
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'darkmoon-review',
  lastVerifiedDate: '2027-01-02',
  tagline: {
    en: 'Open-source agents that run authorised penetration tests, on a local or a cloud model',
    de: 'Open-Source-Agenten für autorisierte Penetrationstests, mit lokalem oder Cloud-Modell',
    fr: 'Agents open source pour des tests d’intrusion autorisés, avec un modèle local ou cloud',
    es: 'Agentes de código abierto para pruebas de intrusión autorizadas, con modelo local o en la nube',
    pt: 'Agentes de código aberto para testes de intrusão autorizados, com modelo local ou na nuvem',
    ja: '許可を得た対象向けの侵入テストを行うオープンソースのAIエージェント。ローカルモデルにも対応',
    zh: '面向授权目标的开源渗透测试智能体，可用本地或云端模型',
    ar: 'وكلاء مفتوحو المصدر لاختبارات اختراق مصرّح بها بنموذج محلي أو سحابي',
    ko: '허가된 대상의 침투 테스트를 수행하는 오픈 소스 AI 에이전트, 로컬·클라우드 모델 지원',
  },
}
