// Local AI App Directory — Kwant by alexsergivan (layer: self-hosted team of AI bots in one Rust binary; runs on your own AI accounts, API keys or Ollama)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against kwant.si (robots.txt allows crawling; privacy, terms, docs: install, accounts, models and routing) and
// alexsergivan/kwant (README, GitHub API: AGPL-3.0, release mac-v0.12.40 2026-12-25 with dmg/deb/AppImage/Windows beta assets, pushes 2026-12-25).
// LOCALITY = hybrid: the program, data folder and history run on your machine; bots work through your Claude, Codex or Grok CLI logins, API keys
// (Anthropic, OpenAI, xAI), a custom OpenAI/Anthropic-compatible server or local Ollama models (docs: models and routing). README quickstart lists
// "at least one AI account" and does not name Ollama there. First start downloads the Laya router (about 420 MB) unless --no-laya.
// Account failover (README, docs/accounts): when one of YOUR accounts runs out of usage the turn moves to the next one in your order; it is failover
// across one user's own accounts, not a pool shared between people, so it is not the main function. Owner note: check each provider's terms before using subscription logins in a third-party tool.
// HQ: terms of use "governed by the law of Slovenia"; privacy policy names the Slovenian Information Commissioner -> SI.
// Last upstream update: release mac-v0.12.40 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kwant',
  name: 'Kwant',
  categories: ['multi-agent-orchestration'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // runs on your machine; bots use your Claude/Codex/Grok logins, API keys, a custom server or local Ollama models
  platforms: ['mac', 'linux', 'win', 'selfhosted'], // macOS app, Linux .deb/AppImage (beta), Windows installer (beta), server binary or Docker
  worksWith: ['Claude', 'Codex', 'Grok', 'Anthropic', 'OpenAI', 'xAI', 'Ollama', 'LM Studio', 'OpenRouter', 'MCP'],
  engine: 'external',
  license: 'AGPL-3.0', // terms of use: AGPL-3.0, commercial license on request; versions up to mac-v0.1.0 stay MIT OR Apache-2.0
  price: 'free', // free and open source; you pay your AI providers; optional commercial license for selling or hosting without publishing changes
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // the site names no requirement; local models depend on the Ollama setup
  stars: 745, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'kwant.si',
  storeLinks: {
    web: 'https://kwant.si',
    github: 'https://github.com/alexsergivan/kwant',
  },
  installEffort: 'installer',
  installOn: ['mac', 'linux', 'win'],
  installEvidence: 'Checked 2026-12-25: release mac-v0.12.40 (2026-12-25) ships a universal macOS .dmg (ad hoc signed, not notarized: Open Anyway in System Settings), Linux .deb and AppImage (beta) and a Windows installer (beta, not code-signed); a server install is one curl command; at least one AI account or API key is needed',
  hqCountry: 'SI', // terms of use: governed by the law of Slovenia; privacy policy names the Slovenian Information Commissioner
  hqCountrySource: 'https://kwant.si/terms',
  pqReview: { date: '2026-12-25', version: '0.12.40', versionSourceUrl: 'https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.40' },
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, desktopApp: true, webUi: true, cliTool: true, approvals: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.40',
  tagline: {
    en: 'Self-hosted team of AI bots in one binary under AGPL-3.0; runs on your Claude, Codex or Grok logins, API keys or local Ollama models',
    de: 'Selbst gehostetes Team aus KI-Bots in einer Datei unter AGPL-3.0; läuft mit Ihren Claude-, Codex- oder Grok-Logins, API-Schlüsseln oder lokalen Ollama-Modellen',
    fr: 'Équipe de bots d’IA auto-hébergée dans un seul binaire sous AGPL-3.0 ; fonctionne avec vos connexions Claude, Codex ou Grok, des clés d’API ou des modèles Ollama locaux',
    ja: '1つのバイナリで動くセルフホスト型のAIボットチーム（AGPL-3.0）。ClaudeやCodex、Grokのログイン、APIキー、ローカルのOllamaモデルで動作',
    zh: '单一可执行文件的自托管 AI 机器人团队（AGPL-3.0）；可用你的 Claude、Codex 或 Grok 登录、API 密钥或本地 Ollama 模型运行',
    es: 'Equipo de bots de IA autoalojado en un solo binario con AGPL-3.0; funciona con tus sesiones de Claude, Codex o Grok, claves de API o modelos locales de Ollama',
    pt: 'Equipe de bots de IA auto-hospedada em um único binário sob AGPL-3.0; funciona com seus logins do Claude, Codex ou Grok, chaves de API ou modelos locais do Ollama',
    ar: 'فريق بوتات ذكاء اصطناعي مستضاف ذاتياً في ملف تنفيذي واحد بترخيص AGPL-3.0؛ يعمل بتسجيلات دخول Claude أو Codex أو Grok أو مفاتيح API أو نماذج Ollama المحلية',
    ko: '단일 바이너리로 동작하는 셀프호스팅 AI 봇 팀(AGPL-3.0). Claude·Codex·Grok 로그인, API 키 또는 로컬 Ollama 모델로 실행',
  },
  reviewSlug: 'kwant-review',
  verdict: 'Best for developers and small teams who want a self-hosted team of bots with approvals and checked results on AI accounts they already have; limited by needing at least one AI account or API key, a beta Linux and Windows app and local models that must come through Ollama.',
}
