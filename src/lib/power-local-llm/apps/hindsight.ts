// Local AI App Directory — Hindsight by Hindsight AI (formerly Vectorize) (layer: agent memory server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: hindsight.ai/oss, hindsight.ai/terms and /privacy, /pricing, github.com/hindsightai/hindsight
// (README, docs developer/installation, models, configuration, multilingual), release v1.4.1 (published 2026-12-22).
// The repository moved from vectorize-io/hindsight (GitHub redirects); README states Vectorize is now Hindsight AI.
// HQ: US = terms give Vectorize AI, Inc. (doing business as Hindsight AI), registered in Delaware with a Dover, DE address.
// Last upstream update: 2026-12-31 = commits on main (checked 2027-01-01) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hindsight',
  name: 'Hindsight',
  categories: ['agent-memory', 'sdks-libraries'],
  interfaces: ['library', 'web', 'cli'],
  exposesApi: false, // HTTP memory API and MCP endpoint, not an OpenAI-compatible model API
  locality: 'hybrid', // self-hosted server; the LLM is external and may be a local server or a cloud provider
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'OpenAI API'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // self-hosted is free; Hindsight Cloud is a separate paid, usage-based service
  hardware: { ramGb: 2, vramGb: null, cpuOnly: true }, // docs: full image 2 GB recommended without knowledge banks (8 GB with), LLM not included
  stars: 76351, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'hindsight.ai/oss',
  storeLinks: {
    web: 'https://hindsight.ai/oss/',
    github: 'https://github.com/hindsightai/hindsight',
  },
  installEffort: 'one-command',
  installEvidence: 'README quick start: single docker run command; also pip install and Helm chart; checked 2026-12-25 (not run)',
  hqCountry: 'US',
  hqCountrySource: 'https://hindsight.ai/terms',
  tagline: {
    en: 'MIT-licensed memory server for AI agents, self-hosted, that works with Ollama, LM Studio or cloud models',
    de: 'Selbst betriebener Gedächtnisserver für KI-Agenten unter MIT-Lizenz, nutzbar mit Ollama, LM Studio oder Cloud-Modellen',
    fr: 'Serveur de mémoire pour agents IA sous licence MIT, auto-hébergé, compatible Ollama, LM Studio ou modèles cloud',
    ja: 'AIエージェント向けのMITライセンス記憶サーバー。自前運用でき、Ollama、LM Studio、クラウドモデルに対応',
    zh: '面向 AI 代理的 MIT 许可记忆服务器，可自托管，支持 Ollama、LM Studio 或云端模型',
    es: 'Servidor de memoria para agentes de IA con licencia MIT, autoalojado, compatible con Ollama, LM Studio o la nube',
    pt: 'Servidor de memória para agentes de IA com licença MIT, auto-hospedado, compatível com Ollama, LM Studio ou nuvem',
    ar: 'خادم ذاكرة لوكلاء الذكاء الاصطناعي برخصة MIT، ذاتي الاستضافة، يعمل مع Ollama أو LM Studio أو نماذج السحابة',
    ko: 'AI 에이전트용 MIT 라이선스 메모리 서버. 직접 호스팅하며 Ollama, LM Studio, 클라우드 모델과 함께 사용',
  },
  reviewSlug: 'hindsight-review',
  pqReview: { date: '2026-12-25', version: 'v1.4.1', versionSourceUrl: 'https://github.com/hindsightai/hindsight/releases/tag/v1.4.1' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, memory: true, mcp: true },
  verdict: 'Best for developers who want long-term memory for agents on their own server and can run a capable model next to it; limited by having no authentication by default, an external LLM requirement, an English-only default embedding model and roughly 8 GB of memory for the full image with knowledge banks. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31', // latest commit on main, read 2027-01-01 (release v1.4.1: 2026-12-22)
  lastUpstreamUpdateSource: 'https://github.com/hindsightai/hindsight/commits/main',
}
