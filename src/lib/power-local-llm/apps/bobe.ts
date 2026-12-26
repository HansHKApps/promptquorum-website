// Local AI App Directory — BoBe (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bobe',
  name: 'BoBe',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local model through Ollama or a cloud provider, per README and privacy policy, read 2026-12-13
  platforms: ['mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // macOS 26 on Apple Silicon; Ollama needs 16 GB or more per docs/using-bobe.md, read 2026-12-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'www.bobebot.com',
  tagline: {
    en: 'Free open-source Mac AI companion, local or cloud model',
    de: 'Kostenloser Open-Source-KI-Begleiter für Mac, lokales oder Cloud-Modell',
    fr: 'Compagnon IA open source gratuit pour Mac, modèle local ou cloud',
    ja: '無料オープンソースのMac向けAIコンパニオン、ローカル/クラウドモデル',
    zh: '免费开源的 Mac AI 伙伴，本地或云端模型',
    es: 'Compañero de IA abierto y gratuito para Mac, modelo local o en la nube',
    pt: 'Companheiro de IA aberto e gratuito para Mac, modelo local ou na nuvem',
    ar: 'رفيق ذكاء اصطناعي مجاني ومفتوح المصدر لـMac، بنموذج محلي أو سحابي',
    ko: '무료 오픈소스 Mac AI 동반자, 로컬 또는 클라우드 모델',
  },
  reviewSlug: 'bobe-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  compare: { builtInEngine: false, ollama: true, mcp: true, voice: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-09', // GitHub last push (latest release v0.9.3, 2026-11-27), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/Sombrace/BoBe/releases',
}
