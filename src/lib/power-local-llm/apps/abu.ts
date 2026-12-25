// Local AI App Directory — Abu by PM-Shawn (desktop AI agent).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Sources read 2026-12-25: abuwork.com (home, enterprise), github.com/PM-Shawn/Abu-Cowork (README, DISCLAIMER, SECURITY, release v0.62.0).
// Not installed or tested.
// Last upstream update: 2026-11-29 (release v0.62.0 and commits the same day).
// HQ: no privacy policy, imprint or terms page found -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'abu',
  name: 'Abu',
  categories: ['autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // app and data local; the model can be local (Ollama) or a cloud API
  platforms: ['mac', 'win'],
  worksWith: ['Ollama', 'OpenAI-compatible APIs', 'MCP servers'],
  engine: 'external',
  license: 'Apache 2.0',
  price: 'freemium', // free desktop app; seat-licensed Enterprise edition without public price
  hardware: null,
  stars: 429,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'abuwork.com',
  storeLinks: {
    web: 'https://abuwork.com/',
    github: 'https://github.com/PM-Shawn/Abu-Cowork',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.62.0 assets: Abu-0.62.0-mac-arm64.dmg, Abu-0.62.0-mac-x64.dmg, Abu-0.62.0-windows-x64-setup.exe; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free Apache-2.0 desktop agent for macOS and Windows that works with Ollama or cloud models; no OS sandbox for commands on Windows',
    de: 'Kostenloser Apache-2.0-Desktop-Agent für macOS und Windows mit Ollama oder Cloud-Modellen; unter Windows keine OS-Sandbox für Befehle',
    fr: 'Agent de bureau Apache-2.0 gratuit pour macOS et Windows avec Ollama ou modèles cloud ; pas de sandbox système sous Windows',
    es: 'Agente de escritorio Apache-2.0 gratuito para macOS y Windows con Ollama o modelos en la nube; sin sandbox del sistema en Windows',
    pt: 'Agente de desktop Apache-2.0 gratuito para macOS e Windows com Ollama ou modelos na nuvem; sem sandbox do sistema no Windows',
    ja: 'Ollamaやクラウドモデルで動くmacOS・Windows向けApache 2.0の無料エージェント。WindowsにはOSサンドボックスなし',
    zh: '适用于 macOS 和 Windows 的 Apache 2.0 免费桌面智能体，支持 Ollama 或云端模型；Windows 上没有系统级沙箱',
    ar: 'وكيل سطح مكتب مجاني بترخيص Apache 2.0 لنظامي macOS وWindows مع Ollama أو نماذج سحابية؛ دون عزل من النظام على Windows',
    ko: 'Ollama 또는 클라우드 모델과 쓰는 macOS·Windows용 Apache 2.0 무료 에이전트. Windows에는 OS 샌드박스 없음',
  },
  reviewSlug: 'abu-review',
  pqReview: { date: '2026-12-25', version: '0.62.0', versionSourceUrl: 'https://github.com/PM-Shawn/Abu-Cowork/releases' },
  // README on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true },
  verdict: 'Best for someone who wants a free desktop agent for office tasks and will keep the default approval mode; Windows has no OS-enforced sandbox for commands, per the README, and no Linux build is listed.',
  mcpSupport: true,
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-29',
  lastUpstreamUpdateSource: 'https://github.com/PM-Shawn/Abu-Cowork/releases',
}
