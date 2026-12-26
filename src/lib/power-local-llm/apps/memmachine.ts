// Local AI App Directory — MemMachine (self-hosted memory server for AI agents)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: memmachine-review.
// Facts read 2026-12-25 from memmachine.ai (home, pricing, privacy policy), docs.memmachine.ai and github.com/MemMachine/MemMachine.
// HQ US: privacy policy names MemVerge, Inc., Milpitas, California.
// Last upstream update: 2026-12-23 (commits on main) -> NOT stale. No compare segment for agent-memory / MCP tools.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'memmachine',
  name: 'MemMachine',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ["LangChain", "LangGraph", "CrewAI", "LlamaIndex", "n8n", "Dify", "Ollama"],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: {"ramGb": null, "vramGb": null, "cpuOnly": null},
  stars: 3101,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ["code", "build"],
  url: 'memmachine.ai',
  storeLinks: {"web": "https://memmachine.ai", "github": "https://github.com/MemMachine/MemMachine"},
  installEffort: 'terminal-setup',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-25: docs Quickstart: Docker and Docker Compose with ./memmachine-compose.sh; language and embedding model access required.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, vectorSearch: true, managedCloud: true, cliTool: true, dockerDeploy: true, mcpServer: true },
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/MemMachine/MemMachine/commits/main',
  pqReview: {"date": "2026-12-25", "version": "0.4.0", "versionSourceUrl": "https://github.com/MemMachine/MemMachine/releases/tag/v0.4.0"},
  mcpSupport: true,
  verdict: 'Best for developers who want a self-hosted memory server with REST, SDK and MCP access; limited by default database passwords and broadly published ports in the compose file.',
  reviewSlug: 'memmachine-review',
  lastVerifiedDate: '2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://memmachine.ai/privacy-policy/',
  tagline: {
    en: 'Self-hosted memory server for AI agents; change the default database passwords before use',
    de: 'Selbst gehosteter Gedächtnisserver für KI-Agenten; Standard-Datenbankpasswörter vor der Nutzung ändern',
    fr: 'Serveur de mémoire auto-hébergé pour agents IA ; changez les mots de passe par défaut avant usage',
    es: 'Servidor de memoria autoalojado para agentes de IA; cambia las contraseñas por defecto antes de usarlo',
    pt: 'Servidor de memória auto-hospedado para agentes de IA; troque as senhas padrão antes de usar',
    ja: '自前で運用するAIエージェント向け記憶サーバー。利用前に既定のDBパスワードを変更',
    zh: '可自托管的 AI 智能体记忆服务器；使用前请修改默认数据库密码',
    ar: 'خادم ذاكرة مستضاف ذاتيًا لوكلاء الذكاء الاصطناعي؛ غيّر كلمات المرور الافتراضية قبل الاستخدام',
    ko: '직접 운영하는 AI 에이전트용 메모리 서버. 사용 전에 기본 DB 비밀번호 변경',
  },
}
