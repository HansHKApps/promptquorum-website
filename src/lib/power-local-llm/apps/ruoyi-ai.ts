// Local AI App Directory — RuoYi AI (ageerle/ruoyi-ai) (layer: self-hosted AI application platform)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Sources (read 2026-12-25): doc.ruoyiai.chat, GitHub README, LICENSE (MIT), docker-compose-all.yaml, Ollama provider code,
// release v3.1.0 (2026-08-04), commits on main.
// Last upstream update: 2026-11-19 (substantive commit on main) -> NOT stale (3-month rule).
// HQ: unset — no privacy policy or impressum found (doc.ruoyiai.chat/privacy is a 404).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ruoyi-ai',
  name: 'RuoYi AI',
  categories: ['rag-frameworks', 'agent-frameworks', 'workflow-node-builders'],
  interfaces: ['web'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted; models can be local (Ollama) or cloud
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'DeepSeek', 'Milvus', 'Weaviate', 'Qdrant', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 5879, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'doc.ruoyiai.chat',
  storeLinks: {
    web: 'https://doc.ruoyiai.chat',
    github: 'https://github.com/ageerle/ruoyi-ai',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: clone the v3.1.0 tag, copy the .env example, docker compose pull and up -d with pre-built GHCR images; needs Docker Engine or Docker Desktop with Compose V2; checked 2026-12-25 (not run)',
  tagline: {
    en: 'MIT-licensed Java platform for self-hosted AI assistants with knowledge bases, agents and visual workflows',
    de: 'Java-Plattform unter MIT-Lizenz für selbst gehostete KI-Assistenten mit Wissensdatenbanken, Agenten und Workflows',
    fr: 'Plateforme Java sous licence MIT pour des assistants IA auto-hébergés avec bases de connaissances, agents et workflows',
    ja: 'ナレッジベース、エージェント、ワークフローを備えた自前運用AIアシスタント向けのMITライセンスJava基盤',
    zh: 'MIT 许可的 Java 平台，可自托管带知识库、智能体和可视化工作流的 AI 助手',
    es: 'Plataforma Java con licencia MIT para asistentes de IA autoalojados con bases de conocimiento, agentes y flujos visuales',
    pt: 'Plataforma Java com licença MIT para assistentes de IA auto-hospedados com bases de conhecimento, agentes e fluxos',
    ar: 'منصة Java برخصة MIT لمساعدين ذكيين تستضيفهم بنفسك بقواعد معرفة ووكلاء ومسارات عمل',
    ko: '지식 베이스, 에이전트, 워크플로를 갖춘 자체 호스팅 AI 어시스턴트용 MIT 라이선스 Java 플랫폼',
  },
  reviewSlug: 'ruoyi-ai-review',
  pqReview: { date: '2026-12-25', version: 'v3.1.0', versionSourceUrl: 'https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0' },
  // Comparison attributes from the README and documentation on 2026-12-25; a missing key = not stated there, never false.
  compare: { visualBuilder: true, localLlm: true, agents: true, dockerDeploy: true, ollama: true, mcp: true },
  verdict: 'Best for Java teams that want to host a knowledge-base and agent platform themselves; limited by a multi-service setup, default passwords in the quick Docker setup and a commercial edition for billing and department permissions. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-19',
  lastUpstreamUpdateSource: 'https://github.com/ageerle/ruoyi-ai/commits/main',
}
