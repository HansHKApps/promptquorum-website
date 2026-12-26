// Local AI App Directory — OpenViking (layer: context database / memory for AI agents)
// Added 2026-12-25. Facts read 2026-12-25 from github.com/volcengine/OpenViking (README, LICENSING.md, setup wizard,
// about-us, releases, issue 4879) and openviking.ai. Not hands-on tested.
// No HQ flag: no readable privacy policy or impressum found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openviking',
  name: 'OpenViking',
  categories: ['agent-memory', 'rag-frameworks'],
  interfaces: ['cli', 'web', 'desktop', 'library'],
  locality: 'hybrid', // self-hosted server with local or hosted models; hosted service is separate
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'Docker'],
  engine: 'external',
  license: 'AGPL-3.0 (CLI, SDKs and plugins Apache-2.0)', // LICENSING.md, read 2026-12-25
  price: 'freemium', // open source free; hosted and commercial editions offered
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // setup wizard: smallest local preset 8 GB RAM
  stars: 44096, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent', 'docs'],
  url: 'openviking.ai',
  storeLinks: {
    web: 'https://openviking.ai',
    github: 'https://github.com/volcengine/OpenViking',
  },
  installEffort: 'one-command',
  installEvidence: 'README (read 2026-12-25): "uv tool install openviking --upgrade && openviking-server init", or the ghcr.io Docker image.',
  tagline: {
    en: 'Self-hosted context database that gives AI agents one place for memory, documents and skills; can use Ollama for both required models',
    de: 'Selbst gehostete Kontextdatenbank für Gedächtnis, Dokumente und Skills von KI-Agenten; beide nötigen Modelle können über Ollama laufen',
    fr: 'Base de contexte auto-hébergée pour la mémoire, les documents et les compétences des agents IA ; les deux modèles requis peuvent passer par Ollama',
    ja: 'AIエージェントの記憶・文書・スキルをまとめる自前運用のコンテキストDB。必要な2モデルはOllamaで利用可能',
    zh: '自托管的上下文数据库，为 AI 智能体统一存放记忆、文档和技能；两个必需模型均可使用 Ollama',
    es: 'Base de contexto autoalojada para la memoria, documentos y habilidades de agentes de IA; los dos modelos necesarios pueden usar Ollama',
    pt: 'Banco de contexto auto-hospedado para memória, documentos e habilidades de agentes de IA; os dois modelos exigidos podem usar Ollama',
    ar: 'قاعدة سياق ذاتية الاستضافة لذاكرة وكلاء الذكاء الاصطناعي ومستنداتهم ومهاراتهم، ويمكن تشغيل النموذجين المطلوبين عبر Ollama',
    ko: 'AI 에이전트의 기억, 문서, 스킬을 모으는 자체 호스팅 컨텍스트 데이터베이스. 필요한 두 모델 모두 Ollama 사용 가능',
  },
  reviewSlug: 'openviking-review',
  pqReview: { date: '2026-12-25', version: '0.6.0', versionSourceUrl: 'https://github.com/volcengine/OpenViking/releases/tag/v0.6.0' },
  compare: { localLlm: true, dockerDeploy: true, apiServer: true, ollama: true }, // verified 2026-12-25, rag-frameworks segment
  verdict: 'Best for developers who want a structured, self-hosted context store for agents; limited by the need for two capable models and by extra licence conditions beyond AGPL-3.0.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commits on main
  lastUpstreamUpdateSource: 'https://github.com/volcengine/OpenViking/commits/main',
}
