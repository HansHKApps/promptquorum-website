// Local AI App Directory — iFixAi by iFixAi Inc. (layer: behaviour audit of AI agents)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against www.ifixai.ai (robots.txt disallows /api/ only), /privacy, /terms, ifixai-ai/iFixAi
// (README, docs/testing-your-agent.md, SECURITY.md, LICENSE Apache-2.0, release v4.4.0, commits), pypi.org.
// Authorised use (terms): connect only agents you are allowed to test; prefer a staging copy.
// Last upstream update: commit on main 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ifixai',
  name: 'iFixAi',
  categories: ['evaluation-benchmarking', 'guardrails'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs locally; agent may be local; judge is by default a second (hosted) provider
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'OpenRouter', 'LiteLLM'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // open-source engine; paid hosted platform (terms of service)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 47336, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'ifixai.ai',
  storeLinks: {
    web: 'https://www.ifixai.ai',
    github: 'https://github.com/ifixai-ai/iFixAi',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: pip install ifixai in a Python 3.10+ virtual environment, then CLI setup; checked 2026-12-25',
  hqCountry: 'US', // iFixAi Inc., Delaware corporation, Wilmington (privacy policy, terms)
  hqCountrySource: 'https://www.ifixai.ai/privacy',
  pqReview: { date: '2026-12-25', version: '4.4.0', versionSourceUrl: 'https://github.com/ifixai-ai/iFixAi/releases/tag/v4.4.0' },
  // Comparison attributes: README + testing guide, 2026-12-25; a missing key = not stated, never false.
  compare: { evaluations: true, localLlm: true, cliTool: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/ifixai-ai/iFixAi/commits/main',
  tagline: {
    en: 'Open-source command-line audit that sends an AI agent test requests in a simulated business and grades its replies',
    de: 'Open-Source-Audit in der Kommandozeile: testet einen KI-Agenten in einem simulierten Unternehmen und benotet die Antworten',
    es: 'Auditoría de código abierto en la terminal que prueba un agente de IA en una empresa simulada y califica sus respuestas',
    fr: 'Audit open source en ligne de commande qui teste un agent IA dans une entreprise simulée et note ses réponses',
    ja: '模擬した企業環境でAIエージェントに依頼を送り、返答を採点するオープンソースのコマンドライン監査ツール',
    pt: 'Auditoria de código aberto no terminal que testa um agente de IA em uma empresa simulada e avalia as respostas',
    ar: 'تدقيق مفتوح المصدر من سطر الأوامر يختبر وكيل ذكاء اصطناعي داخل شركة محاكاة ويقيّم ردوده',
    zh: '开源命令行审计工具：在模拟企业环境中测试 AI 智能体并为回复打分',
    ko: '모의 기업 환경에서 AI 에이전트를 시험하고 답변을 채점하는 오픈소스 명령줄 감사 도구',
  },
  reviewSlug: 'ifixai-review',
  verdict: 'Best for developers who want a repeatable behaviour audit of an agent and can use a second model provider as judge.',
}
