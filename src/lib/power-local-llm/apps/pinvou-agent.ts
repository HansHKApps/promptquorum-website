// Local AI App Directory — Pinvou Agent (Pinvou/pinvou-agent), desktop agent workspace.
// Added 2026-12-25. Facts read 2026-12-25: README, release v1.0.4, commits, pinvou.com product and download pages, linked H3C licence agreement.
// HQ: unset. No privacy policy or impressum names a country (site footer carries a China ICP number; owner may decide).
// Last upstream update: commit on main 2026-12-25 (latest release v1.0.4, 2026-12-01).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pinvou-agent',
  name: 'Pinvou Agent',
  categories: ['personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['vLLM', 'OpenAI-compatible APIs', 'Codex', 'Claude Code', 'Kimi', 'MCP'],
  engine: 'external',
  license: 'MIT (GitHub repository); official download page also cites the H3C software licence agreement',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2945,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'pinvou.com',
  storeLinks: { web: 'https://pinvou.com/', github: 'https://github.com/Pinvou/pinvou-agent' },
  installEffort: 'installer',
  installEvidence: 'Release v1.0.4 assets windows-x64-setup.exe, macos-universal.dmg, linux .deb (checked 2026-12-25)',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Pinvou/pinvou-agent/commits/main',
  mcpSupport: true,
  pqReview: { date: '2026-12-25', version: '1.0.4', versionSourceUrl: 'https://github.com/Pinvou/pinvou-agent/releases/tag/v1.0.4' },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true },
  tagline: {
    en: 'Open-source desktop agent for work, design and code with local models; download page cites H3C licence terms',
    de: 'Quelloffener Desktop-Agent für Arbeit, Design und Code mit lokalen Modellen; Download-Seite nennt H3C-Lizenz',
    fr: 'Agent de bureau open source pour travail, design et code avec modèles locaux ; la page cite une licence H3C',
    es: 'Agente de escritorio abierto para trabajo, diseño y código con modelos locales; la web cita una licencia H3C',
    pt: 'Agente de desktop aberto para trabalho, design e código com modelos locais; a página cita licença da H3C',
    ja: 'ローカルモデルで作業・デザイン・コードを行うOSSデスクトップエージェント。配布元はH3Cの規約も案内',
    zh: '用本地模型完成办公、设计和编程的开源桌面智能体；下载页引用新华三许可协议',
    ar: 'وكيل سطح مكتب مفتوح المصدر للعمل والتصميم والبرمجة بنماذج محلية؛ صفحة التنزيل تذكر رخصة H3C',
    ko: '로컬 모델로 업무·디자인·코딩을 하는 오픈소스 데스크톱 에이전트. 다운로드 페이지는 H3C 약관 안내',
  },
  reviewSlug: 'pinvou-agent-review',
  verdict: 'Best for people who want one desktop agent workspace against their own model server; clarify the licence first, since the MIT repository and the H3C agreement on the download page differ, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
