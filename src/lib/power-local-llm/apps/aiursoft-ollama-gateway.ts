// Local AI App Directory — Aiursoft Ollama Gateway (layer: self-hosted gateway in front of Ollama)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/AiursoftWeb/OllamaGateway (README, LICENSE (MIT text + appended Aiursoft principles),
// install.sh, Dockerfile, ProgramExtends.cs, RequestLoggingMiddleware.cs, SettingsMap.cs, appsettings.json), ollama.aiursoft.com, aiursoft.com/privacy and /terms.
// HQ: Aiursoft privacy policy and terms name AIURSOFT LIMITED (Hong Kong), Hong Kong law -> HK. No impressum page.
// No GitHub releases or tags -> no pqReview.version.
// Last upstream update: commit 2026-12-23 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aiursoft-ollama-gateway',
  name: 'Aiursoft Ollama Gateway',
  categories: ['routers-gateways'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted; backends can be local Ollama or cloud providers
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'MIT', // LICENSE: MIT text followed by appended project principles; GitHub API reports NOASSERTION
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 11,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'ollama.aiursoft.com',
  storeLinks: {
    web: 'https://ollama.aiursoft.com',
    github: 'https://github.com/AiursoftWeb/OllamaGateway',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README: `curl -fsSL .../install.sh | sudo bash` or `docker run ... aiursoft/ollamagateway`; no releases or desktop assets; checked 2026-12-25',
  hqCountry: 'HK',
  hqCountrySource: 'https://www.aiursoft.com/privacy',
  exposesApi: true,
  tagline: {
    en: 'Self-hosted gateway that adds API keys, routing and audit options in front of Ollama; change the default admin password first',
    de: 'Selbst gehostetes Gateway mit API-Schlüsseln, Routing und Audit-Optionen vor Ollama; zuerst das Standard-Admin-Passwort ändern',
    fr: 'Passerelle auto-hébergée qui ajoute clés d\u2019API, routage et audit devant Ollama ; changez d\u2019abord le mot de passe admin',
    es: 'Pasarela autoalojada que añade claves de API, enrutado y auditoría delante de Ollama; cambia antes la contraseña de admin',
    pt: 'Gateway auto-hospedado com chaves de API, roteamento e auditoria na frente do Ollama; troque antes a senha de admin',
    ja: 'Ollamaの手前にAPIキー、振り分け、監査機能を追加するセルフホスト型ゲートウェイ。初期管理者パスワードは要変更',
    zh: '部署在 Ollama 前的自托管网关，提供 API 密钥、路由和审计选项；请先修改默认管理员密码',
    ar: 'بوابة ذاتية الاستضافة تضيف مفاتيح API وتوجيهاً وخيارات تدقيق أمام Ollama؛ غيّر كلمة مرور المدير أولاً',
    ko: 'Ollama 앞에 API 키, 라우팅, 감사 옵션을 더하는 자체 호스팅 게이트웨이. 기본 관리자 비밀번호를 먼저 변경해야 함',
  },
  reviewSlug: 'aiursoft-ollama-gateway-review',
  compare: { openaiApi: true, localModels: true, fallback: true }, // README: OpenAI dialects, Ollama backends, load balancing + tiered fallback
  verdict: 'Best for people who run one Ollama setup for several users and can manage a Linux container; change the seeded admin password, close self-registration and check the logs before exposing it; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // newest commit on master (no releases)
  lastUpstreamUpdateSource: 'https://github.com/AiursoftWeb/OllamaGateway/commits/master',
}
