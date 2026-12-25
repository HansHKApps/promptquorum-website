// Local AI App Directory — 1Panel (layer: open-source Linux server panel with local AI management, by FIT2CLOUD / LXware).
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from the 1Panel-dev/1Panel README, releases and security advisories, 1panel.pro, the 1panel.pro/docs/v2
// pages (installation, AI model / vLLM / AI gateway / skills hub / agent / MCP / GPU) and the LXware privacy policy and terms.
// HQ flag: not set. LXware's terms apply Hong Kong law to its store; the project names FIT2CLOUD as author (no country stated on
// the pages read). Conflicting / not clear -> no flag, owner to decide.
// Last upstream update: release v2.6.2, 2026-12-25 (GitHub) -> NOT stale.
// Category compare: workstation-appliance-software and gpu-monitoring have no compare segment, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: '1panel',
  name: '1Panel',
  categories: ['workstation-appliance-software', 'gpu-monitoring'],
  interfaces: ['web'],
  locality: 'hybrid', // Ollama / vLLM models run on your own server; agents can also use cloud model accounts (the agent guide uses DeepSeek)
  platforms: ['linux', 'selfhosted'],
  worksWith: null,
  engine: 'external', // installs and manages Ollama and vLLM; no inference engine of its own
  license: 'GPL-3.0',
  price: 'freemium', // open-source edition free; Pro and Enterprise licences ($80/year from, per the docs)
  hardware: { ramGb: 1, vramGb: null, cpuOnly: true, variesByModel: true }, // panel: 1 GB available recommended; models need more
  stars: 37699,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'agent'],
  url: '1panel.pro',
  storeLinks: {
    web: 'https://1panel.pro',
    github: 'https://github.com/1Panel-dev/1Panel',
  },
  installEffort: 'one-command',
  installEvidence: '1panel.pro/docs/v2/installation/online_installation: one script `bash -c "$(curl -sSL https://resource.1panel.pro/v2/quick_start.sh)"` on a Linux server; README Quick Start shows the same; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Open-source Linux server panel that installs Ollama and AI agents from a browser; some AI features need a paid edition',
    de: 'Quelloffenes Linux-Serverpanel, das Ollama und KI-Agenten per Browser installiert; einige KI-Funktionen kosten Lizenz',
    fr: "Panneau de serveur Linux open source qui installe Ollama et des agents IA depuis le navigateur ; certaines fonctions d'IA sont payantes",
    es: 'Panel de servidor Linux de código abierto que instala Ollama y agentes de IA desde el navegador; algunas funciones de IA son de pago',
    pt: 'Painel de servidor Linux de código aberto que instala Ollama e agentes de IA pelo navegador; alguns recursos de IA são pagos',
    ja: 'ブラウザからOllamaとAIエージェントを導入できるオープンソースのLinuxサーバーパネル。一部のAI機能は有料版',
    zh: '可在浏览器中安装 Ollama 和 AI 智能体的开源 Linux 服务器面板，部分 AI 功能需付费版本',
    ar: 'لوحة خوادم Linux مفتوحة المصدر تثبّت Ollama ووكلاء الذكاء الاصطناعي من المتصفح، وبعض ميزاتها تتطلب إصدارًا مدفوعًا',
    ko: '브라우저에서 Ollama와 AI 에이전트를 설치하는 오픈 소스 Linux 서버 패널. 일부 AI 기능은 유료',
  },
  reviewSlug: '1panel-review',
  pqReview: { date: '2026-12-25', version: '2.6.2', versionSourceUrl: 'https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2' },
  verdict: 'Best for Linux self-hosters who want one browser panel for server chores plus Ollama and a few agents; limited by AI Gateway and Skills Hub being Enterprise-only, vLLM management needing Pro or Enterprise, Linux-only servers and claims PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // release v2.6.2
  lastUpstreamUpdateSource: 'https://github.com/1Panel-dev/1Panel/releases/tag/v2.6.2',
}
