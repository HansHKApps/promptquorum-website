// Local AI App Directory — Idefics (layer: vision)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'idefics',
  name: 'Idefics',
  categories: ['vision-ocr'],
  interfaces: ['library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'library',
  license: 'Apache 2.0 (Idefics2/3 cards; Idefics3 backbone: Llama 3.1 terms)', // Idefics3-8B-Llama3 card says Apache 2.0, backbone under Meta's Llama 3.1 Community License; original Idefics-9b/80b: non-commercial research licence for LLaMA(1) weights. Read 2026-12-22, see /power-local-llm/idefics-review
  price: 'free',
  hardware: { ramGb: null, vramGb: 18, cpuOnly: false }, // per huggingface.co/HuggingFaceM4/idefics-9b-instruct model card + HF's automated model-memory estimate (~16.4GB for float16/bfloat16 inference of the 9B variant, rounded up for overhead); the 80B variant needs far more — no official RAM figure published, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['image'],
  url: 'huggingface.co/HuggingFaceM4/Idefics3-8B-Llama3', // repointed 2026-10-19 from the 2023 original to Idefics3, the newest generation the review recommends
  tagline: {
    en: 'Open-source multimodal model for vision and language',
    de: 'Open-Source-Multimodalmodell für Vision und Sprache',
    fr: 'Modèle multimodal open source pour vision et langage',
    ja: 'ビジョンと言語のためのオープンソースマルチモーダルモデル',
    zh: '支持视觉与语言的开源多模态模型',
    es: 'Modelo multimodal open-source para visión y lenguaje',
    pt: 'Modelo multimodal open-source para visão e linguagem',
    ar: 'نموذج وسائط متعددة مفتوح المصدر للرؤية واللغة',
    ko: '비전과 언어를 위한 오픈소스 멀티모달 모델',
  },
  reviewSlug: 'idefics-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { multiImage: true },
  lastVerifiedDate: '2026-12-22', // HuggingFace model cards for idefics-80b, idefics2-8b and Idefics3-8B-Llama3 read 2026-12-22 — see /power-local-llm/idefics-review. lastUpstreamUpdate stays unset on purpose (model-weight repo; Idefics3 repo last changed 2024-12-02, a model-card edit).
}
