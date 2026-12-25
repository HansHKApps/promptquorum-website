// Local AI App Directory — LocalMiniDrama (layer: self-run AI short-drama production desktop app)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from 83zi.com and github.com/xuanyustudio/LocalMiniDrama (README, docs, releases, commits, upload/video/image service code).
// Runs locally with a local database; text can use Ollama, pictures and video normally need cloud APIs, so locality is hybrid.
// Code default for reference-image upload: imageproxy.zhongzhuan.chat (uploadService.js). HQ: no privacy policy or imprint -> no flag.
// Last upstream update: 2026-12-24 (commits on main); release v1.2.10 (2026-12-15) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localminidrama',
  name: 'LocalMiniDrama',
  categories: ['video-generation'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['win', 'mac'],
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2735,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: '83zi.com',
  storeLinks: {
    web: 'https://83zi.com',
    github: 'https://github.com/xuanyustudio/LocalMiniDrama',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'GitHub release v1.2.10 assets: LocalMiniDrama Setup and portable .exe, mac arm64 and x64 .dmg; checked 2026-12-25',
  tagline: {
    en: 'Free desktop app for AI short dramas; the project stays on your PC, pictures and video come from AI services you connect',
    de: 'Kostenlose Desktop-App für KI-Kurzdramen; das Projekt bleibt lokal, Bild und Video liefern die verbundenen KI-Dienste',
    fr: 'Appli gratuite de courts drames IA ; le projet reste chez vous, images et vidéos viennent des services reliés',
    ja: 'AI短編ドラマ制作の無料アプリ。プロジェクトは手元に、画像と動画は接続したAIサービスが生成',
    zh: '免费的 AI 短剧桌面应用：项目保存在本机，图片和视频由你接入的 AI 服务生成',
    es: 'App gratuita para microdramas con IA; el proyecto queda en tu PC y las imágenes y vídeos vienen de servicios conectados',
    pt: 'App gratuito para dramas curtos com IA; o projeto fica no PC e imagens e vídeos vêm de serviços conectados',
    ar: 'تطبيق مجاني للدراما القصيرة: يبقى المشروع على حاسوبك وتأتي الصور والفيديو من خدمات تربطها',
    ko: 'AI 숏드라마 무료 데스크톱 앱. 프로젝트는 PC에 남고 이미지·영상은 연결한 AI 서비스가 생성',
  },
  reviewSlug: 'localminidrama-review',
  pqReview: { date: '2026-12-25', version: '1.2.10', versionSourceUrl: 'https://github.com/xuanyustudio/LocalMiniDrama/releases/tag/v1.2.10' },
  compare: { videoGeneration: true, nodeWorkflow: true },
  verdict: 'For short-drama makers who accept paid cloud generation; some reference images can go to a default relay host unless changed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/xuanyustudio/LocalMiniDrama/commits/main',
}
