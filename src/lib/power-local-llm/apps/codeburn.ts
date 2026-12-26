// Local AI App Directory — CodeBurn by AgentSeal (layer: local AI coding cost and token tracker)
// Added 2026-12-25 (batch intake). No maker outreach; no founder badge.
// Facts read 2026-12-25 from github.com/getagentseal/codeburn (README, SECURITY.md, docs/configuration.md, releases, commits).
// codeburn.app pages were not fetched: its robots.txt lists ClaudeBot under Disallow (the site is the official website).
// Not tested by PromptQuorum. Last upstream update: commit 2026-12-24; release v0.9.29 2026-12-14 -> not stale.
// HQ: not set (no privacy policy or impressum read). README: not affiliated with CodeBurn Bt. or codeburn.hu.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codeburn',
  name: 'CodeBurn',
  categories: ['observability', 'dev-tools-testing-docs'],
  interfaces: ['desktop', 'cli', 'web', 'plugin'],
  locality: 'local', // reads session files on disk; network for price list, exchange rates, plan quota and app telemetry
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'external', // runs no model; reads logs written by coding tools
  license: 'MIT',
  price: 'free', // README: no paid tier
  hardware: null,
  stars: 12186,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'build'],
  url: 'codeburn.app',
  storeLinks: {
    web: 'https://codeburn.app/',
    github: 'https://github.com/getagentseal/codeburn',
  },
  installEffort: 'installer',
  installEvidence: 'desktop-v0.9.29 release assets CodeBurn-0.9.29.dmg, CodeBurn-Setup-0.9.29.exe, AppImage/.deb/.rpm; Microsoft Store link in README; checked 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed tracker that reads AI coding session files and shows token use and estimated cost by tool, model and project',
    de: 'Kostenloser MIT-Tracker, der Sitzungsdateien von KI-Coding-Tools liest und Token sowie geschätzte Kosten je Tool, Modell und Projekt zeigt',
    fr: 'Suivi gratuit sous licence MIT qui lit les sessions de code IA et affiche tokens et coût estimé par outil, modèle et projet',
    es: 'Medidor gratuito con licencia MIT que lee las sesiones de IA para programar y muestra tokens y coste estimado por herramienta y modelo',
    pt: 'Medidor gratuito com licença MIT que lê sessões de programação com IA e mostra tokens e custo estimado por ferramenta e modelo',
    ja: 'AIコーディングのセッション記録を読み、ツール・モデル別のトークン量と推定費用を表示する無料のMITツール',
    zh: '免费的 MIT 许可工具，读取 AI 编程会话文件，按工具和模型显示令牌用量与估算费用',
    ar: 'أداة مجانية برخصة MIT تقرأ جلسات البرمجة بالذكاء الاصطناعي وتعرض الرموز والتكلفة التقديرية',
    ko: 'AI 코딩 세션 파일을 읽어 도구·모델별 토큰과 예상 비용을 보여 주는 MIT 라이선스 무료 도구',
  },
  reviewSlug: 'codeburn-review',
  pqReview: { date: '2026-12-25', version: '0.9.29', versionSourceUrl: 'https://github.com/getagentseal/codeburn/releases' },
  // observability segment: localLlm = local models are tracked as savings (docs/configuration.md model-savings).
  compare: { localLlm: true, mcp: true, desktopApp: true, webUi: true, cliTool: true },
  mcpSupport: true, // README: local MCP server over stdio
  verdict: 'Best for developers who want a free local view of AI coding spend across several tools; limited by cost figures that are estimates at API list prices and by app telemetry that is on by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/getagentseal/codeburn/commits/main',
}
