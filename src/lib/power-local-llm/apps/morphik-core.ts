// Local AI App Directory — Morphik Core by Morphik, Inc. (layer: self-hosted multimodal retrieval engine)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no founder badge. Not installed or tested.
// Facts read 2026-12-25: github.com/morphik-org/morphik-core (README, LICENSE, ee/LICENSE, DOCKER.md, docs/telemetry.md, install_docker.sh,
// docker-compose.run.yml, morphik.toml, commit history) and dev.morphik.ai (home, docs self-hosting / local-inference / configuration, pricing,
// privacy, terms). morphik.ai now markets back-office AI workers; the README names Morphik Core as the retrieval engine behind it and
// dev.morphik.ai as its developer platform, so dev.morphik.ai is the official website here.
// Last upstream update: 2026-12-14 (newest default-branch commit, #483). No GitHub release is published, so no pqReview version.
// HQ: US — privacy policy lists Morphik, Inc. and says "Morphik is based in the United States".

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'morphik-core',
  name: 'Morphik Core',
  categories: ['rag-frameworks', 'document-pdf-chat'],
  interfaces: ['web', 'library'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted with Ollama/Lemonade it can run locally; a hosted cloud service and cloud model providers are also supported
  platforms: ['linux', 'mac', 'win', 'selfhosted'],
  worksWith: ['Ollama', 'Lemonade'],
  engine: 'external',
  license: 'BSL 1.1 (source-available)',
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // DOCKER.md: 8GB+ RAM recommended, 10GB free disk
  stars: 3724,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build', 'serve'],
  url: 'dev.morphik.ai',
  storeLinks: {
    web: 'https://dev.morphik.ai',
    github: 'https://github.com/morphik-org/morphik-core',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'DOCKER.md: git clone, then ./install_docker.sh (Docker Compose); docs/self-hosting: direct install needs Python 3.12, Rust, PostgreSQL with pgvector; checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'US',
  hqCountrySource: 'https://dev.morphik.ai/privacy',
  tagline: {
    en: 'Source-available retrieval engine for documents, images and video that you can self-host with local models through Ollama',
    de: 'Retrieval-Engine mit einsehbarem Quellcode für Dokumente, Bilder und Videos, selbst hostbar mit lokalen Modellen über Ollama',
    fr: 'Moteur de recherche documentaire à code source disponible pour documents, images et vidéos, auto-hébergeable avec Ollama',
    es: 'Motor de recuperación con código disponible para documentos, imágenes y vídeo, autoalojable con modelos locales vía Ollama',
    pt: 'Motor de recuperação com código disponível para documentos, imagens e vídeo, auto-hospedável com modelos locais via Ollama',
    ja: '文書・画像・動画向けのソース公開型検索エンジン。Ollama経由のローカルモデルでセルフホストできます',
    zh: '面向文档、图像和视频的源码可见检索引擎，可通过 Ollama 使用本地模型自托管',
    ar: 'محرك استرجاع متاح المصدر للمستندات والصور والفيديو، يمكن استضافته ذاتياً مع نماذج محلية عبر Ollama',
    ko: '문서·이미지·영상용 소스 공개 검색 엔진. Ollama의 로컬 모델로 직접 호스팅할 수 있습니다',
  },
  reviewSlug: 'morphik-core-review',
  compare: { localLlm: true, dockerDeploy: true, apiServer: true },
  verdict: 'Best for developers who need retrieval over visually rich documents and can run a Docker stack; check the telemetry setting, the authentication bypass and the BSL 1.1 licence terms before using real data.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://github.com/morphik-org/morphik-core/commits/main',
}
