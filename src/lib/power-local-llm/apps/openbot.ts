// Local AI App Directory — OpenBot (openbot-hub/openbot): desktop workspace for a team of AI agents.
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: openbot.run (home, /privacy, /pricing, downloads, robots.txt), the GitHub README, PRIVACY.md, LICENSE
// (PolyForm Noncommercial 1.0.0), docs/architecture/providers.md, releases (v0.96.4, 2026-12-25).
// Last upstream update: 2026-12-25 (release v0.96.4) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openbot',
  name: 'OpenBot',
  categories: ['multi-agent-orchestration', 'personal-assistants'],
  interfaces: ['desktop', 'mobile', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'selfhosted'],
  worksWith: ['Codex', 'Claude Code', 'Ollama', 'LM Studio'],
  engine: 'external',
  license: 'PolyForm Noncommercial 1.0.0',
  price: 'freemium',
  hardware: null,
  stars: 19369,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'chat'],
  url: 'openbot.run',
  storeLinks: { web: 'https://openbot.run', github: 'https://github.com/openbot-hub/openbot', appStore: 'https://apps.apple.com/us/app/openbot-run/id6807024266', googlePlay: 'https://play.google.com/store/apps/details?id=run.openbot.mobile' },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases ship a macOS DMG, a Windows x64 installer and Linux AppImages; README documents them; checked 2026-12-25',
  tagline: {
    en: 'Desktop workspace for a team of AI agents; agents start with full access and commercial use needs a paid licence',
    de: 'Desktop-Arbeitsumgebung für ein Team von KI-Agenten; Vollzugriff ab Werk, gewerbliche Nutzung nur mit kostenpflichtiger Lizenz',
    fr: 'Espace de bureau pour une équipe d’agents d’IA ; accès total par défaut et licence payante pour l’usage commercial',
    es: 'Espacio de escritorio para un equipo de agentes de IA; empiezan con acceso total y el uso comercial exige licencia de pago',
    pt: 'Ambiente de desktop para uma equipe de agentes de IA; começam com acesso total e o uso comercial exige licença paga',
    ja: 'AIエージェントのチーム向けデスクトップ環境。初期状態はフルアクセスで、商用利用には有料ライセンスが必要です',
    zh: '面向 AI 智能体团队的桌面工作区；默认完全访问权限，商业用途需购买许可证',
    ar: 'بيئة مكتبية لفريق من وكلاء الذكاء الاصطناعي، بوصول كامل افتراضيًا ورخصة مدفوعة للاستخدام التجاري',
    ko: 'AI 에이전트 팀을 위한 데스크톱 작업 공간. 기본 전체 권한이며 상업적 사용에는 유료 라이선스가 필요',
  },
  reviewSlug: 'openbot-review',
  pqReview: { date: '2026-12-25', version: '0.96.4', versionSourceUrl: 'https://github.com/openbot-hub/openbot/releases/tag/v0.96.4' },
  compare: { localLlm: true, toolUse: true, ollama: true, desktopApp: true, webUi: true },
  verdict: 'Best for noncommercial users who want several agents in one desktop app and will restrict the default full access; commercial use needs a paid licence.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/openbot-hub/openbot/releases',
  hqCountry: 'PL',
  hqCountrySource: 'https://openbot.run/privacy',
}
