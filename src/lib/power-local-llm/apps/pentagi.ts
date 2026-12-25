// Local AI App Directory — PentAGI by VXControl (layer: self-hosted multi-agent platform for authorised penetration testing)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against pentagi.com (robots.txt allows all), /privacy/, /terms/, vxcontrol/pentagi (README, LICENSE, EULA.md,
// NOTICE, installer troubleshooting, release v2.3.0, issue 477).
// Authorised use (EULA + terms): lawful penetration testing with explicit permission only.
// Last upstream update: release v2.3.0 2026-12-08 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pentagi',
  name: 'PentAGI',
  categories: ['autonomous-agents'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted; local models via Ollama / vLLM or hosted providers
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // installer downloads + Docker Compose
  worksWith: ['Ollama', 'vLLM', 'OpenAI API', 'OpenRouter'],
  engine: 'external',
  license: 'MIT + EULA', // MIT source; EULA applies to Docker images and web UI; separate proprietary Enterprise edition
  price: 'freemium',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null, variesByModel: true }, // README platform minimum, without the model
  stars: 36911, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'pentagi.com',
  storeLinks: {
    web: 'https://pentagi.com',
    github: 'https://github.com/vxcontrol/pentagi',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: download installer zip from pentagi.com, run ./installer in a terminal; it deploys with Docker Compose; checked 2026-12-25',
  hqCountry: 'AE', // VXControl L.L.C-FZ, Meydan Free Zone, Dubai (privacy policy, terms)
  hqCountrySource: 'https://pentagi.com/privacy/',
  pqReview: { date: '2026-12-25', version: '2.3.0', versionSourceUrl: 'https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0' },
  // Comparison attributes: README, 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, sandbox: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-08',
  lastUpstreamUpdateSource: 'https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0',
  tagline: {
    en: 'Self-hosted web platform where AI agents run authorised penetration tests in Docker, with cloud or local models',
    de: 'Selbst gehostete Web-Plattform, auf der KI-Agenten genehmigte Penetrationstests in Docker ausführen, mit Cloud- oder lokalem Modell',
    es: 'Plataforma web autoalojada donde agentes de IA ejecutan pruebas de penetración autorizadas en Docker, con modelos en la nube o locales',
    fr: 'Plateforme web auto-hébergée où des agents IA mènent des tests d’intrusion autorisés dans Docker, avec modèles cloud ou locaux',
    ja: 'AIエージェントが許可されたペネトレーションテストをDockerで実行する、自前ホスト型のWeb基盤（クラウドまたはローカルモデル）',
    pt: 'Plataforma web auto-hospedada em que agentes de IA fazem testes de intrusão autorizados no Docker, com modelos na nuvem ou locais',
    ar: 'منصة ويب تستضيفها بنفسك تنفّذ فيها وكلاء ذكاء اصطناعي اختبارات اختراق مصرّحا بها داخل Docker بنماذج سحابية أو محلية',
    zh: '由 AI 智能体在 Docker 中执行授权渗透测试的自托管 Web 平台，可用云端或本地模型',
    ko: 'AI 에이전트가 Docker에서 허가된 침투 테스트를 수행하는 자체 호스팅 웹 플랫폼(클라우드 또는 로컬 모델)',
  },
  reviewSlug: 'pentagi-review',
  verdict: 'Best for teams that want to host a full agent platform for authorised testing and can run Docker safely; local models need a very large context.',
}
