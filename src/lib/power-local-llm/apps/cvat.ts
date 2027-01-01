// Local AI App Directory — CVAT by CVAT.ai (layer: self-hosted annotation server for image, video, audio and 3D data)
// Added 2026-12-25 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: GitHub repository, README, releases, security advisories, v2.87.0 docker-compose.yml and settings; docs.cvat.ai
// (installation, automatic annotation, AI models, analytics); cvat.ai pricing, privacy policy, terms of service, about page (no imprint: /impressum is a 404).
// Notes:
// - The tile describes CVAT Community (self-hosted, MIT). CVAT Online and Enterprise are commercial.
// - HQ country US: privacy policy names CVAT.ai Corporation, "a company based in the United States" (Wilmington, DE); Delaware governing law.
// - No compare block: the directory has no data-labeling comparison segment (compare-schema.ts).
// - Version 2.87.0 (GitHub release 2026-12-22). Latest commit seen 2026-12-24 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cvat',
  name: 'CVAT',
  categories: ['data-labeling'],
  interfaces: ['web', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: null,
  engine: 'external', // models run as separate Nuclio function containers that the operator deploys
  license: 'MIT', // Community core; some serverless assets and dependencies have separate licences
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM or GPU minimum found in the installation docs
  stars: 17356,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'image', 'audio'],
  url: 'cvat.ai',
  storeLinks: {
    github: 'https://github.com/cvat-ai/cvat',
    web: 'https://cvat.ai',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and installation guide on 2026-12-25: install Git, Docker Engine and Docker Compose, `git clone`, `docker compose up -d`, then create an admin account with `docker exec`; GitHub releases carry no assets.',
  tagline: {
    en: 'Open-source, self-hosted annotation platform for images, video, audio and 3D point clouds, with roles, review and model auto-labeling you deploy yourself.',
    de: 'Quelloffene, selbst gehostete Annotationsplattform für Bilder, Video, Audio und 3D-Punktwolken, mit Rollen, Review und selbst bereitgestelltem Auto-Labeling.',
    fr: 'Plateforme d’annotation open source et auto-hébergée pour images, vidéo, audio et nuages de points 3D, avec rôles, relecture et auto-annotation à déployer soi-même.',
    ja: '画像・動画・音声・3D点群に対応する、セルフホスト型のオープンソース注釈基盤。ロールとレビューがあり、自動ラベル付けモデルは自分で配置します。',
    zh: '开源、自托管的标注平台，支持图像、视频、音频和 3D 点云，提供角色与审核，自动标注模型需自行部署。',
    es: 'Plataforma de anotación de código abierto y autoalojada para imágenes, vídeo, audio y nubes de puntos 3D, con roles, revisión y autoetiquetado que despliegas tú.',
    pt: 'Plataforma de anotação de código aberto e auto-hospedada para imagens, vídeo, áudio e nuvens de pontos 3D, com funções, revisão e rotulagem automática que você implanta.',
    ar: 'منصة وسم مفتوحة المصدر وذاتية الاستضافة للصور والفيديو والصوت وسحب النقاط ثلاثية الأبعاد، مع أدوار ومراجعة ووسم تلقائي تنشره بنفسك.',
    ko: '이미지, 동영상, 오디오, 3D 포인트 클라우드를 위한 오픈소스 셀프 호스팅 어노테이션 플랫폼으로, 역할과 검토 기능이 있고 자동 라벨링 모델은 직접 배포합니다.',
  },
  reviewSlug: 'cvat-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.87.0',
    versionSourceUrl: 'https://github.com/cvat-ai/cvat/releases/tag/v2.87.0',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.cvat.ai/privacy',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dockerDeploy: true, labelImages: true, labelVideo: true, labelAudio: true, autoLabel: true, multiUser: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31', // last commit on develop (GitHub API, read 2027-01-01); latest release 2.87.0 on 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/cvat-ai/cvat/commits/develop',
}
