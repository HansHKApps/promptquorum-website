// Local AI App Directory — LMCache (layer: KV cache management for LLM inference)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: lmcache.ai, README, docs (installation, quickstart, usage stats, MP configuration), release v0.5.9 (2026-12-02),
// security advisories, GitHub API. Last substantive commit on the default branch (dev) 2026-12-23 -> NOT stale.
// No HQ flag: no privacy policy or impressum found. Usage telemetry is on by default (docs).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lmcache',
  name: 'LMCache',
  categories: ['inference-engines', 'distributed-inference'],
  interfaces: ['cli', 'library'],
  locality: 'local', // runs on the operator's servers; anonymous usage statistics are sent by default unless disabled
  platforms: ['linux', 'selfhosted'],
  worksWith: ['vLLM', 'SGLang', 'Redis'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 12695,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'lmcache.ai',
  storeLinks: {
    web: 'https://lmcache.ai',
    github: 'https://github.com/LMCache/LMCache',
  },
  installEffort: 'one-command',
  installEvidence: 'docs.lmcache.ai installation page: uv pip install lmcache (Linux, NVIDIA GPU, CUDA 12.1+); checked 2026-12-25',
  tagline: {
    en: 'Open source KV cache layer that stores and reuses cache across vLLM and SGLang requests; usage statistics are on by default',
    de: 'Open-Source-KV-Cache-Schicht, die Cache über vLLM- und SGLang-Anfragen speichert und wiederverwendet; Nutzungsstatistik standardmäßig an',
    fr: 'Couche de cache KV open source qui stocke et réutilise le cache entre requêtes vLLM et SGLang ; statistiques d’usage actives par défaut',
    ja: 'vLLMやSGLangのリクエスト間でKVキャッシュを保存・再利用するオープンソース層。利用統計は初期状態で有効',
    zh: '在 vLLM 和 SGLang 请求间保存并复用 KV 缓存的开源中间层；使用统计默认开启',
    es: 'Capa de caché KV de código abierto que guarda y reutiliza caché entre peticiones de vLLM y SGLang; estadísticas activadas por defecto',
    pt: 'Camada de cache KV de código aberto que guarda e reutiliza cache entre solicitações do vLLM e SGLang; estatísticas ligadas por padrão',
    ar: 'طبقة مفتوحة المصدر لذاكرة KV تخزّنها وتعيد استخدامها بين طلبات vLLM وSGLang؛ وإحصاءات الاستخدام مفعّلة افتراضيًا',
    ko: 'vLLM·SGLang 요청 간 KV 캐시를 저장·재사용하는 오픈소스 계층. 사용 통계가 기본으로 켜져 있음',
  },
  reviewSlug: 'lmcache-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.5.9',
    versionSourceUrl: 'https://github.com/LMCache/LMCache/releases/tag/v0.5.9',
  },
  compare: {
    nvidiaGpu: true,
    amdGpu: true,
    distributed: true,
  },
  verdict: 'Best for operators already serving models with vLLM or SGLang who want to reuse prompt cache; limited by usage statistics that are on by default and server authentication that is off without an API key.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/LMCache/LMCache/commits/dev',
}
