// Local AI App Directory — Omni
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not tested hands-on.
// Facts read 2026-12-25 from hanxiao.io/omni (page, /help/, /llms.txt), the github.com/hanxiao/omni-macos README and the GitHub releases API.
// Latest release v0.24.3 published 2026-12-25 -> not stale. License Apache-2.0 (code); model weights CC BY-NC 4.0 (stated in README, help and site).
// Re-read 2027-01-01: latest release v0.26.1 (2026-12-31), model download 0.4 GB or 1.3 GB.
// HQ: no privacy policy or impressum found, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'omni',
  name: 'Omni',
  categories: ['local-search'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true,
  mcpSupport: true,
  locality: 'local',
  platforms: ['mac'],
  worksWith: ['Claude Code', 'Claude Desktop', 'Codex'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
  },
  stars: 387,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'serve'],
  url: 'hanxiao.io/omni',
  storeLinks: {
    web: 'https://hanxiao.io/omni/',
    github: 'https://github.com/hanxiao/omni-macos',
  },
  installEffort: 'installer',
  installEvidence: 'hanxiao.io/omni "Download for Mac" serves Omni-0.24.3.dmg (signed and notarized per llms.txt); README also gives brew install omni; release asset Omni-0.24.3.dmg seen via GitHub API 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Free Mac app that searches documents, photos, audio and video by meaning with on-device models; the model weights are for non-commercial use',
    de: 'Kostenlose Mac-App, die Dokumente, Fotos, Audio und Video nach Bedeutung durchsucht, mit Modellen auf dem Gerät; die Modellgewichte sind nur nicht-kommerziell nutzbar',
    fr: 'Application Mac gratuite qui cherche documents, photos, audio et vidéo par le sens avec des modèles sur l\'appareil ; les poids des modèles sont réservés à l\'usage non commercial',
    es: 'Aplicación gratuita para Mac que busca documentos, fotos, audio y vídeo por significado con modelos en el dispositivo; los pesos de los modelos son de uso no comercial',
    pt: 'Aplicativo gratuito para Mac que busca documentos, fotos, áudio e vídeo pelo significado com modelos no aparelho; os pesos dos modelos são para uso não comercial',
    ja: '文書・写真・音声・動画を意味で検索する無料のMacアプリ。モデルは端末内で動作し、モデルの重みは非商用向け',
    zh: '按含义搜索文档、照片、音频和视频的免费 Mac 应用，模型在本机运行；模型权重仅限非商业用途',
    ar: 'تطبيق Mac مجاني يبحث في المستندات والصور والصوت والفيديو حسب المعنى بنماذج على الجهاز؛ أوزان النماذج للاستخدام غير التجاري',
    ko: '기기 내 모델로 문서·사진·오디오·동영상을 의미로 검색하는 무료 Mac 앱. 모델 가중치는 비상업적 용도',
  },
  reviewSlug: 'omni-review',
  pqReview: {
    date: '2027-01-01',
    version: 'v0.26.1',
    versionSourceUrl: 'https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1',
  },
  compare: { privateDocs: true, },
  verdict: 'Best for Apple silicon Mac owners who want to find their own files by meaning on the device; limited to macOS 14 or later, needs a model download of 0.4 GB or more, and the model weights are licensed for non-commercial use only.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/hanxiao/omni-macos/releases/tag/v0.26.1',
}
