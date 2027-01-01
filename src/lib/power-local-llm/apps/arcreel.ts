// Local AI App Directory — ArcReel (layer: self-run AI video creation workspace)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: arc-reel.com, arc-reel.com/en/privacy, GitHub README/releases/NOTICE/SECURITY.md and docs sources.
// Re-checked 2027-01-01: version 1.2.0 (released 2026-12-29); main commit 2027-01-01 -> not stale. No company or country named in the privacy policy; no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'arcreel',
  name: 'ArcReel',
  categories: ['video-generation'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['ComfyUI'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 7823,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'agent'],
  mcpSupport: true,
  url: 'arc-reel.com',
  storeLinks: {
    web: 'https://arc-reel.com',
    github: 'https://github.com/ArcReel/ArcReel',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Docker: git clone, copy deploy/.env.example, docker compose up (README). Release v1.2.0 ships ArcReel-1.2.0-arm64.dmg and -x64-setup.exe, labelled beta by the project (Windows build unsigned); checked 2027-01-01',
  tagline: {
    en: 'Open-source AI video workspace with an agent; you run the app, but by default the models are remote APIs that can bill you',
    de: 'Quelloffene KI-Videowerkstatt mit Agent; die App betreiben Sie selbst, die Modelle sind standardmäßig externe, ggf. kostenpflichtige APIs',
    es: 'Estudio de vídeo con IA de código abierto y con agente; tú ejecutas la app, pero por defecto los modelos son APIs remotas que pueden cobrar',
    fr: 'Atelier vidéo IA open source avec agent ; vous faites tourner l’application, mais les modèles sont par défaut des API distantes pouvant facturer',
    ja: 'エージェント搭載のオープンソースAI動画制作環境。アプリは自分で動かせるが、標準ではモデルは課金され得る外部API',
    pt: 'Estúdio de vídeo com IA de código aberto e com agente; você roda o app, mas por padrão os modelos são APIs remotas que podem cobrar',
    ar: 'استوديو فيديو مفتوح المصدر بوكيل ذكاء اصطناعي؛ تشغّل التطبيق بنفسك، لكن النماذج افتراضيًا واجهات بعيدة قد تُحاسبك',
    zh: '带智能体的开源 AI 视频工作台：应用由你运行，但默认模型是可能收费的远程接口',
    ko: '에이전트가 포함된 오픈소스 AI 영상 작업 공간. 앱은 직접 실행하지만 기본 모델은 요금이 들 수 있는 원격 API',
  },
  reviewSlug: 'arcreel-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.2.0',
    versionSourceUrl: 'https://github.com/ArcReel/ArcReel/releases',
  },
  compare: { videoGeneration: true, extensions: true, },
  verdict: 'Best for creators who want an agent-assisted, reviewable path from story to short video; limited by remote model APIs that can bill as the default, a beta desktop app and an unsigned Windows installer.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/ArcReel/ArcReel/commits/main',
}
