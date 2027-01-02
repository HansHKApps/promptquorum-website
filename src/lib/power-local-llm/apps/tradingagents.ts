// Local AI App Directory — TradingAgents (terminal research agent by Tauric Research)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge. Neutral: not investment advice.
// Verified 2026-12-25: GitHub repo (homepage field tauric.ai; tauric.ai links back), README, docs/, src/data/routes.ts, release v1.0.4 (2026-12-23), tauric.ai/terms + /privacy.
// HQ US: the terms are governed by California law. Last upstream update 2026-12-23 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tradingagents',
  name: 'TradingAgents',
  categories: ['finance', 'autonomous-agents', 'multi-agent-orchestration'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['mac', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'LM Studio', 'OpenAI', 'Anthropic', 'OpenRouter'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 127322,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'tauric.ai',
  storeLinks: { web: 'https://tauric.ai', github: 'https://github.com/TauricResearch/TradingAgents' },
  installEffort: 'one-command',
  installEvidence: 'README: curl -fsSL https://tauric.ai/tradingagents/install.sh | sh or npm i -g @tauric/tradingagents; release v1.0.4 assets are Linux/macOS binaries; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://tauric.ai/terms',
  tagline: {
    en: 'Terminal research agent for companies and markets that cites its sources; local models work, deeper data needs a Tauric API key. Not investment advice',
    de: 'Recherche-Agent im Terminal für Unternehmen und Märkte mit Quellenangaben; lokale Modelle möglich, tiefere Daten brauchen einen Tauric-API-Key. Keine Anlageberatung',
    fr: 'Agent de recherche en terminal sur les entreprises et les marchés, sources à l\'appui ; modèles locaux possibles, données détaillées avec clé Tauric. Pas un conseil',
    es: 'Agente de investigación en la terminal sobre empresas y mercados, con fuentes; admite modelos locales, los datos detallados piden clave de Tauric. No es asesoramiento',
    pt: 'Agente de pesquisa no terminal sobre empresas e mercados, com fontes; aceita modelos locais, dados detalhados pedem chave Tauric. Não é recomendação',
    ja: '企業と市場を出典付きで調べる端末向けエージェント。ローカルモデル対応、詳細データにはTauricのAPIキーが必要。投資助言ではありません',
    zh: '在终端研究公司和市场并标注来源的智能体；支持本地模型，详细数据需要 Tauric API 密钥。不构成投资建议',
    ar: 'وكيل بحث في الطرفية عن الشركات والأسواق مع ذكر المصادر؛ يدعم النماذج المحلية، والبيانات التفصيلية تحتاج مفتاح Tauric. ليست نصيحة استثمارية',
    ko: '기업과 시장을 출처와 함께 조사하는 터미널 에이전트. 로컬 모델 지원, 상세 데이터에는 Tauric API 키가 필요. 투자 조언 아님',
  },
  reviewSlug: 'tradingagents-review',
  pqReview: { date: '2026-12-25', version: '1.0.4', versionSourceUrl: 'https://github.com/TauricResearch/TradingAgents/releases' },
  compare: { localLlm: true, ollama: true, codeExecution: false, memory: true, cliTool: true },
  verdict: 'Best for terminal users who want sourced market research and can accept a data service behind it; a local model covers the model step only, and filings and news need a Tauric API key. Not investment advice; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-29', // newer than release v1.0.4 (2026-12-23)
  lastUpstreamUpdateSource: 'https://github.com/TauricResearch/TradingAgents/commits/main',
}
