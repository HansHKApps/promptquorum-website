// Local AI App Directory — SQLBot by the DataEase team, FIT2CLOUD (dataease/SQLBot) (layer: self-hosted text-to-SQL chat)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Sources (read 2026-12-25): GitHub README, LICENSE, docker-compose.yaml, installer files, db type list and model supplier list,
// release v1.10.4 (2026-11-26), commits up to 2026-12-25. sqlbot.org answered 403 to the automated request and was not read.
// Last upstream update: 2026-12-31 (release v1.10.5) -> NOT stale (3-month rule).
// HQ: unset — no privacy policy or impressum could be read.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sqlbot',
  name: 'SQLBot',
  categories: ['chat-with-data'],
  interfaces: ['web'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted; the model can be a local OpenAI-compatible server or a cloud provider
  platforms: ['selfhosted', 'linux'],
  worksWith: ['OpenAI-compatible APIs', 'MySQL', 'PostgreSQL', 'SQL Server', 'Oracle', 'ClickHouse', 'Excel/CSV', 'MCP'],
  engine: 'external',
  license: 'FIT2CLOUD Open Source License (modified GPLv3)', // LICENSE file, read 2026-12-25
  price: 'freemium', // source free under its licence; commercial licensing on request (README)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 7371, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'sqlbot.org',
  storeLinks: {
    web: 'https://sqlbot.org',
    github: 'https://github.com/dataease/SQLBot',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: one docker run command on a Linux server with Docker (privileged, ports 8000 and 8001), Docker Compose, 1Panel app store or offline package; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Self-hosted chat that turns questions about your databases into SQL and charts with a model you choose',
    de: 'Selbst gehosteter Chat, der Fragen zu Ihren Datenbanken mit einem Modell Ihrer Wahl in SQL und Diagramme übersetzt',
    fr: 'Chat auto-hébergé qui transforme vos questions sur les bases de données en SQL et graphiques avec le modèle choisi',
    ja: '選んだモデルでデータベースへの質問をSQLとグラフに変換する、自前運用のチャット',
    zh: '可自托管的智能问数工具，用您选择的模型把数据库问题转成 SQL 和图表',
    es: 'Chat autoalojado que convierte preguntas sobre tus bases de datos en SQL y gráficos con el modelo que elijas',
    pt: 'Chat auto-hospedado que transforma perguntas sobre seus bancos de dados em SQL e gráficos com o modelo escolhido',
    ar: 'محادثة تستضيفها بنفسك تحوّل أسئلة قواعد البيانات إلى SQL ورسوم بيانية بالنموذج الذي تختاره',
    ko: '선택한 모델로 데이터베이스 질문을 SQL과 차트로 바꾸는 자체 호스팅 채팅',
  },
  reviewSlug: 'sqlbot-review',
  pqReview: { date: '2027-01-01', version: 'v1.10.5', versionSourceUrl: 'https://github.com/dataease/SQLBot/releases/tag/v1.10.5' },
  // Comparison attributes from the repository on 2026-12-25; a missing key = not stated there, never false.
  compare: { naturalQuery: true, localLlm: true, databases: true, dataFiles: true, charts: true, mcp: true },
  verdict: 'Best for teams that want a shared, self-hosted web screen for asking databases questions; limited by a quick install that runs privileged with a default password, and by generated SQL that needs checking. Not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/dataease/SQLBot/releases/tag/v1.10.5',
}
