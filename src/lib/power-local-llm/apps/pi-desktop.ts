// Local AI App Directory — PI-Desktop / Pi Desktop (layer: desktop workspace for AI agents, maintainer vastsa + contributors)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: docs.aiuo.net (home, guide, privacy policy effective 2026-10-16, plugin guide; pi-docs.aiuo.net
// redirects there), aiuo.net, github.com/vastsa/PI-Desktop (README, releases, release.yml, issue 2743). Not installed or tested.
// Last upstream update: commits on 2026-12-25; latest stable release v0.25.1 on 2026-12-21 (GitHub API) -> NOT stale.
// HQ: privacy policy names no company or country and no impressum page was found -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pi-desktop',
  name: 'PI-Desktop',
  categories: ['code-assistants-ide-plugins', 'multi-agent-orchestration'],
  interfaces: ['desktop'],
  locality: 'hybrid', // workspace and sessions are local; the model is whichever local or remote provider the user connects
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic'],
  engine: 'external',
  license: 'LGPL-3.0', // GitHub license field + README
  price: 'free', // no paid tier found; remote model providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 8738, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'aiuo.net',
  storeLinks: { web: 'https://aiuo.net', github: 'https://github.com/vastsa/PI-Desktop' },
  installEffort: 'installer',
  installEvidence: 'github.com/vastsa/PI-Desktop/releases/tag/v0.25.1, checked 2026-12-25: assets include arm64 and x64 .dmg (macOS), PI-Desktop-Setup-0.25.1.exe and portable .exe/.zip (Windows x64) and AppImage/.deb/.rpm (Linux x64/arm64).',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/vastsa/PI-Desktop/commits/main',
  mcpSupport: true, // README lists MCP servers; not tested
  pqReview: { date: '2026-12-25', version: '0.25.1', versionSourceUrl: 'https://github.com/vastsa/PI-Desktop/releases/tag/v0.25.1' },
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true, desktopApp: true },
  tagline: {
    en: 'Free, open-source (LGPL-3.0) desktop workspace for AI agents on macOS, Windows and Linux with local or cloud models; plugins are not fully sandboxed',
    de: 'Kostenloser Open-Source-Arbeitsplatz (LGPL-3.0) für KI-Agenten unter macOS, Windows und Linux mit lokalen oder Cloud-Modellen; Plugins sind nicht voll abgeschottet',
    fr: 'Espace de travail gratuit et open source (LGPL-3.0) pour agents IA sous macOS, Windows et Linux, avec modèles locaux ou cloud ; plugins pas totalement isolés',
    ja: '無料・オープンソース（LGPL-3.0）のAIエージェント用デスクトップ環境（macOS・Windows・Linux）。ローカルもクラウドのモデルも利用可能。プラグインは完全には隔離されない',
    zh: '免费开源（LGPL-3.0）的 AI 智能体桌面工作区，支持 macOS、Windows 和 Linux 及本地或云端模型；插件并未完全隔离',
    es: 'Espacio de trabajo gratuito y de código abierto (LGPL-3.0) para agentes de IA en macOS, Windows y Linux con modelos locales o en la nube; plugins sin aislamiento completo',
    pt: 'Ambiente gratuito e de código aberto (LGPL-3.0) para agentes de IA no macOS, Windows e Linux com modelos locais ou em nuvem; plugins sem isolamento total',
    ar: 'بيئة عمل مجانية ومفتوحة المصدر (LGPL-3.0) لوكلاء الذكاء الاصطناعي على macOS وWindows وLinux بنماذج محلية أو سحابية؛ والإضافات ليست معزولة بالكامل',
    ko: 'macOS, Windows, Linux용 무료 오픈 소스(LGPL-3.0) AI 에이전트 데스크톱 환경. 로컬 또는 클라우드 모델 지원, 플러그인은 완전히 격리되지 않음',
  },
  reviewSlug: 'pi-desktop-review',
  verdict: 'Best for developers who want a free desktop agent workspace with their own local or cloud models and like plugins; plugin code runs with the user\'s own privileges, Windows signing is unclear from the sources, no company is named, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
