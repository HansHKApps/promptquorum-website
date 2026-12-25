// Local AI App Directory — Memanto by Edge AI Innovations Inc. (memory agent for AI agents, Apache 2.0 core). Added 2026-12-25.
// Facts read 2026-12-25 from memanto.ai (+ /pricing, /privacy, /terms), docs.memanto.ai (on-prem/requirements, cloud/security),
// github.com/moorcheh-ai/memanto (README, releases, commits) and pypi.org/project/moorcheh-client (licence text). No hands-on testing.
// The local backend (Moorcheh server/client) is under the Moorcheh Community Edition License: single node AND non-commercial only.
// Release v0.3.4 2026-12-10, latest commit 2026-12-18 -> NOT stale.
// HQ CA: memanto.ai/terms (governing law Ontario, Canada).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'memanto',
  name: 'Memanto',
  categories: ['agent-memory', 'sdks-libraries'],
  interfaces: ['cli', 'library', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'Claude Code', 'Cursor', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true },
  stars: 2539,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'memanto.ai',
  storeLinks: { web: 'https://memanto.ai', github: 'https://github.com/moorcheh-ai/memanto' },
  installEffort: 'terminal-setup',
  installEvidence: 'pip install memanto, then a setup wizard; the fully local mode also needs Docker (docs.memanto.ai/on-prem/requirements); checked 2026-12-25',
  tagline: {
    en: 'Memory agent that gives coding agents a shared, exportable memory, hosted or local with Docker and Ollama',
    de: 'Gedächtnis-Agent, der Coding-Agenten ein gemeinsames, exportierbares Gedächtnis gibt, gehostet oder lokal mit Docker und Ollama',
    fr: 'Agent de mémoire qui donne aux agents de code une mémoire commune et exportable, hébergée ou locale avec Docker et Ollama',
    ja: 'コーディングエージェントに共有・書き出し可能な記憶を与える記憶エージェント。クラウドまたはDockerとOllamaのローカル構成',
    zh: '为编程智能体提供可共享、可导出记忆的记忆代理，可用云端服务或 Docker 与 Ollama 本地部署',
    es: 'Agente de memoria que da a los agentes de código una memoria común y exportable, alojada o local con Docker y Ollama',
    pt: 'Agente de memória que dá aos agentes de código uma memória comum e exportável, hospedada ou local com Docker e Ollama',
    ar: 'وكيل ذاكرة يمنح وكلاء البرمجة ذاكرة مشتركة قابلة للتصدير، مستضافة أو محلية عبر Docker وOllama',
    ko: '코딩 에이전트에 공유·내보내기 가능한 기억을 제공하는 메모리 에이전트. 호스팅 또는 Docker·Ollama 로컬 구성',
  },
  hqCountry: 'CA',
  hqCountrySource: 'https://memanto.ai/terms',
  reviewSlug: 'memanto-review',
  pqReview: { date: '2026-12-25', version: '0.3.4', versionSourceUrl: 'https://pypi.org/project/memanto/' },
  compare: { localLlm: true, ollama: true, memory: true, mcp: true },
  verdict: 'Best for developers who switch between coding agents and want one exportable memory; limited by a free local backend licence that covers only single-node, non-commercial use, a cloud default and a Docker setup for the fully local mode.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/moorcheh-ai/memanto',
}
