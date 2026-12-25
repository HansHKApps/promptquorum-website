// Local AI App Directory — SourceWeft
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not tested hands-on.
// Facts read 2026-12-25 from sourceweft.com (home, /download, /privacy dated 2026-12-17, /terms, /about; robots.txt allows), the SourceWeft/SourceWeft README, LICENSE, docker/README.md, docker/.env.example and releases.
// Release v0.3.0-rc.14 (2026-12-16, preview channel); last substantive commit 2026-12-18 -> not stale.
// License: Apache-2.0 except the enterprise/ directory (separate license). Desktop client signs into a SourceWeft account; the local path is Docker self-hosting.
// HQ: privacy policy and terms name no company address or country, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sourceweft',
  name: 'SourceWeft',
  categories: ['document-pdf-chat'],
  interfaces: ['web', 'desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web', 'selfhosted'],
  worksWith: ['OpenRouter', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
  },
  stars: 785,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat', 'agent'],
  url: 'sourceweft.com',
  storeLinks: {
    web: 'https://sourceweft.com/',
    github: 'https://github.com/SourceWeft/SourceWeft',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'sourceweft.com/download (read 2026-12-25): DMG, EXE and AppImage for v0.3.0-rc.14, stated as not code-signed; the desktop app signs in to a SourceWeft account; self-hosting uses the Docker Compose bundle from Releases',
  tagline: {
    en: 'Source-cited AI research workspace, hosted or self-hosted with Docker, with desktop clients and bring-your-own-key model endpoints',
    de: 'KI-Recherche-Arbeitsplatz mit Quellenbelegen, gehostet oder per Docker selbst betrieben, mit Desktop-Clients und eigenen Modell-Endpunkten',
    fr: 'Espace de recherche IA avec citations, hébergé ou auto-hébergé avec Docker, avec clients de bureau et vos propres accès aux modèles',
    es: 'Espacio de investigación con IA y citas, alojado o autoalojado con Docker, con clientes de escritorio y tus propios endpoints de modelos',
    pt: 'Espaço de pesquisa com IA e citações, hospedado ou auto-hospedado com Docker, com clientes de desktop e seus próprios endpoints de modelos',
    ja: '出典付きのAIリサーチ作業環境。ホスト版かDockerでのセルフホストを選べ、デスクトップ版と独自モデル接続に対応',
    zh: '带来源引用的 AI 研究工作台，可用托管版或用 Docker 自托管，提供桌面客户端并支持自带模型端点',
    ar: 'مساحة بحث بالذكاء الاصطناعي مع استشهادات، مستضافة أو ذاتية الاستضافة عبر Docker، مع تطبيقات سطح مكتب ونقاط نماذج من اختيارك',
    ko: '출처를 인용하는 AI 리서치 작업 공간. 호스팅 또는 Docker 자체 호스팅, 데스크톱 클라이언트와 직접 지정하는 모델 엔드포인트 지원',
  },
  reviewSlug: 'sourceweft-review',
  pqReview: {
    date: '2026-12-25',
    version: 'v0.3.0-rc.14',
    versionSourceUrl: 'https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14',
  },
  compare: {
    localLlm: true,
    multiFormat: true,
    citations: true,
    desktopApp: true,
    dockerDeploy: true,
  },
  verdict: 'Best for people who want a cited research workspace and can either use the hosted service or run a Docker stack; still a release candidate, desktop installers are not code-signed, and local models need self-hosting and an allowed endpoint.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/SourceWeft/SourceWeft/commits/main',
}
