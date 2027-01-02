// Local AI App Directory — Paritok (context-compression proxy for coding agents)
// Added 2027-01-02 (owner intake). Read 2027-01-02: GitHub Paritok-official/paritok-4b-v1, PyPI, paritok.com privacy and terms. Not installed or tested.
// HQ: privacy and terms name no country (only US processing by providers) -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'paritok',
  name: 'Paritok',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenHands', 'Ollama', 'vLLM'],
  engine: 'both',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 1420,
  uses: ['code', 'agent', 'build'],
  url: 'paritok.com',
  storeLinks: { web: 'https://paritok.com', github: 'https://github.com/Paritok-official/paritok-4b-v1' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2027-01-02: README: pip install "paritok[proxy]", then paritok up.',
  exposesApi: true,
  compare: { openaiApi: true },
  smallestLlm: { basis: 'smallest-named', model: 'Paritok-4B-v1 (q4)', paramSize: '4B', downloadSize: '2.5 GB', externalServers: ['Ollama', 'vLLM'], sourceUrl: 'https://github.com/Paritok-official/paritok-4b-v1', readDate: '2027-01-02' },
  pqReview: { date: '2027-01-02', version: '1.3.16', versionSourceUrl: 'https://pypi.org/project/paritok/' },
  verdict: 'Best for long coding-agent sessions where input tokens are the cost; limited by the compressed prompt still going to the model provider and by savings figures that are the maker’s own; not tested by PromptQuorum.',
  lastUpstreamUpdate: '2026-11-17',
  lastUpstreamUpdateSource: 'https://pypi.org/project/paritok/',
  tagline: {
    en: 'Proxy that compresses what coding agents send, with its own 4B model on your machine',
    de: 'Proxy, der mit eigenem 4B-Modell auf Ihrem Rechner verkürzt, was Coding-Agenten senden',
    fr: 'Proxy qui compresse avec son modèle 4B, sur votre machine, ce qu’envoient les agents de code',
    es: 'Proxy que comprime en tu equipo, con su modelo 4B, lo que envían los agentes de código',
    pt: 'Proxy que comprime no seu computador, com modelo 4B próprio, o que agentes de código enviam',
    ja: 'コーディングエージェントの送信内容を、手元の独自4Bモデルで圧縮するプロキシ',
    zh: '用本机自带 4B 模型压缩编程智能体发送内容的代理',
    ar: 'وسيط يضغط على جهازك، بنموذجه 4B، ما ترسله وكلاء البرمجة',
    ko: '코딩 에이전트가 보내는 내용을 내 컴퓨터의 자체 4B 모델로 압축하는 프록시',
  },
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'paritok-review',
  lastVerifiedDate: '2027-01-02',
}
