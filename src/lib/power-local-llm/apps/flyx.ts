// Local AI App Directory — Flyx (layer: local LLM inference engine, NVIDIA only)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: enwove.ai/product/flyx (product page, home), github.com/enwove/flyx (README, Apache-2.0 LICENSE,
// docs/server.md, docs/models.md, SECURITY.md, release v0.4.2 of 2026-12-22, release feed).
// The product page is older than the README (binary ~50 MB vs ~77 MB, tuning tables for 11 vs 23 GPUs, shorter model list); the article says so.
// No privacy policy, imprint or postal address found on enwove.ai, so no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'flyx',
  name: 'Flyx',
  categories: ['inference-engines'],
  interfaces: ['cli', 'web', 'library'],
  exposesApi: true,
  locality: 'local',
  platforms: ['win', 'linux'], // Windows native; Linux and WSL2
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // NVIDIA GeForce RTX 30/40/50, L4, L40S, A100, H100; driver 580 or newer; no single VRAM figure
  stars: 434, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'enwove.ai/product/flyx',
  storeLinks: {
    web: 'https://enwove.ai/product/flyx',
    github: 'https://github.com/enwove/flyx',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the README says to double-click the single .exe on Windows (dashboard opens) or extract a tarball and run ./bin/flyx serve on Linux or WSL2; only an NVIDIA driver 580 or newer is required',
  tagline: {
    en: 'Free single-file local LLM engine for NVIDIA GPUs only; its product page is older than its README on size, GPUs and models',
    de: 'Kostenlose lokale LLM-Engine in einer Datei, nur für NVIDIA-GPUs; die Produktseite ist bei Größe, GPUs und Modellen älter als die README',
    fr: 'Moteur LLM local gratuit en un seul fichier, pour GPU NVIDIA seulement ; sa page produit est plus ancienne que le README',
    es: 'Motor de LLM local gratuito en un solo archivo, solo para GPU NVIDIA; su página de producto es más antigua que el README',
    pt: 'Motor de LLM local gratuito em um só arquivo, só para GPUs NVIDIA; a página do produto é mais antiga que o README',
    ja: 'NVIDIA GPU専用の無料の単一ファイルのローカルLLMエンジン。製品ページはサイズ、GPU、モデルの点でREADMEより古い',
    zh: '仅限 NVIDIA 显卡的免费单文件本地 LLM 引擎；产品页在大小、显卡和模型上比 README 更旧',
    ar: 'محرك نماذج لغة محلي مجاني بملف واحد لبطاقات NVIDIA فقط؛ وصفحة منتجه أقدم من README في الحجم والبطاقات والنماذج',
    ko: 'NVIDIA GPU 전용 무료 단일 파일 로컬 LLM 엔진. 제품 페이지는 크기, GPU, 모델에서 README보다 오래됨',
  },
  reviewSlug: 'flyx-review',
  pqReview: { date: '2026-12-25', version: '0.4.2', versionSourceUrl: 'https://github.com/enwove/flyx/releases/tag/v0.4.2' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not set, never false.
  compare: { openaiApi: true, nvidiaGpu: true },
  verdict: 'Best for developers with an RTX 30 series or newer NVIDIA card who want a single-file server; it runs on NVIDIA hardware only and its product page is older than its README.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/enwove/flyx/releases/tag/v0.4.2',
}
