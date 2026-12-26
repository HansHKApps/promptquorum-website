// Local AI App Directory — ComfyUI (layer: image)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'comfyui',
  name: 'ComfyUI',
  categories: ['workflow-node-builders', 'image-generation'],
  interfaces: ['web', 'desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'GPL 3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // github.com/comfyanonymous/ComfyUI README: no fixed minimum VRAM/RAM published (see wiki "Which GPU should I buy for ComfyUI"), but the official portable Windows build explicitly "should work for running on your CPU only", verified 2026-09-13
  stars: 144600,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['image'],
  url: 'comfy.org',
  storeLinks: {
    web: 'https://www.comfy.org',
    github: 'https://github.com/comfyanonymous/ComfyUI',
  },
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installEvidence: 'comfy.org/download.md: "Desktop: one-click installer with auto-updates. Portable: self-contained build"; README "We highly recommend using the desktop app" and ships a Windows portable 7z. checked 2026-10-09',
  tagline: {
    en: 'Node-based UI for advanced image generation workflows — active, release 1wk ago',
    de: 'Node-basiertes UI für fortgeschrittene Bildgenerierungs-Workflows — aktiv, Release vor 1 Woche',
    fr: 'Interface à base de nœuds pour workflows de génération d\'images avancés',
    ja: '高度な画像生成ワークフロー向けノードベースUI — アクティブ、1週間前にリリース',
    zh: '基于节点的高级图像生成工作流UI——活跃维护，1周前发布新版本',
    es: 'Interfaz basada en nodos para generación avanzada de imágenes — activo, lanzamiento hace 1 sem',
    pt: 'Interface baseada em nós para fluxos avançados de geração de imagens — ativo, lançamento há 1 semana',
    ar: 'واجهة قائمة على العُقد لسير عمل توليد صور متقدم — نشط، آخر إصدار قبل أسبوع',
    ko: '고급 이미지 생성 워크플로용 노드 기반 UI — 활발히 유지 관리, 릴리스 1주 전',
  },
  reviewSlug: 'comfyui-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-11-02', version: 'v0.43.0', versionSourceUrl: 'https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.43.0' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-11-20; a missing key = not stated there, never false.
  // Source github.com/comfyanonymous/ComfyUI README (read 2026-11-20): "visual node graph" (nodeWorkflow), "custom nodes, installed and updated through ComfyUI-Manager" (extensions),
  // "Built-in tools for inpainting, outpainting" (inpainting), "Video generation: Wan 2.1 and 2.2, LTX-Video ..." (videoGeneration), "as low as 4GB vram" + "model offloading" (lowVram), "local API" (apiServer).
  compare: { visualBuilder: true, apiServer: true, nodeWorkflow: true, extensions: true, inpainting: true, videoGeneration: true, lowVram: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-25', // GitHub master: last substantive commit 2026-12-25 (RAVU upscaling method, #18674); latest release v0.50.0 2026-12-23; read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/Comfy-Org/ComfyUI',
}
