// Local AI App Directory — DB-GPT (open-source agentic data assistant, eosphoros-ai organization)
// Added 2026-12-25. No maker outreach; no founder badge. No pictures (owner rule 2026-12-25).
// Verified 2026-12-25 against docs.dbgpt.cn, README, DISCKAIMER.md, configs, installer script and GitHub releases/commits.
// Release v0.8.3 (2026-11-17); substantive commit 2026-12-23 -> NOT stale.
// hqCountry unset: no privacy policy or impressum found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'db-gpt',
  name: 'DB-GPT',
  categories: ['chat-with-data', 'agent-frameworks'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // local model configs (Ollama, vLLM, llama.cpp); installer profiles use cloud API keys
  platforms: ['mac', 'linux', 'selfhosted'], // installer script is for macOS and Linux
  worksWith: ['Ollama'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 20452, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'docs.dbgpt.cn',
  storeLinks: {
    web: 'http://docs.dbgpt.cn',
    github: 'https://github.com/eosphoros-ai/DB-GPT',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: installer shell script (macOS/Linux) or pip install dbgpt-app && dbgpt start, then web UI on localhost:5670; checked 2026-12-25',
  tagline: {
    en: 'Open-source data assistant where AI agents query databases and build reports; no built-in login',
    de: 'Open-Source-Datenassistent, in dem KI-Agenten Datenbanken abfragen und Berichte erstellen; kein eingebauter Login',
    es: 'Asistente de datos de código abierto con agentes que consultan bases y crean informes; sin login integrado',
    fr: 'Assistant de données open source où des agents interrogent des bases et créent des rapports ; sans connexion intégrée',
    ja: 'AIエージェントがデータベースを照会しレポートを作るオープンソースのデータアシスタント。組み込みログインなし',
    pt: 'Assistente de dados de código aberto com agentes que consultam bancos e criam relatórios; sem login integrado',
    ar: 'مساعد بيانات مفتوح المصدر تستعلم فيه الوكلاء عن القواعد وتعد التقارير، دون تسجيل دخول مدمج',
    zh: '由 AI 智能体查询数据库并生成报告的开源数据助手；没有内置登录',
    ko: 'AI 에이전트가 데이터베이스를 조회해 보고서를 만드는 오픈소스 데이터 어시스턴트, 내장 로그인 없음',
  },
  compare: { naturalQuery: true, localLlm: true, databases: true, charts: true, ollama: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'db-gpt-review',
  pqReview: { date: '2026-12-25', version: '0.8.3', versionSourceUrl: 'https://github.com/eosphoros-ai/DB-GPT/releases/tag/v0.8.3' },
  verdict: 'Best for teams that want a broad self-hosted data-agent platform and can secure it themselves; limited by the missing built-in login and separate local-model configuration; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/eosphoros-ai/DB-GPT/commits/main',
}
