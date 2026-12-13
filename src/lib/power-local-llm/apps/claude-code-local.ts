// Local AI App Directory — claude-code-local (layer: run-serve — MLX Anthropic-API server)
// Added 2026-09-18 per the queued Friday batch from the 2026-09-14 cross-check.
// Disambiguation: many repos share this exact name; this is
// github.com/nicedreamzapp/claude-code-local (the
// original — jinzaizhichi/claude-code-local is a zero-star fork of it, not a
// separate project). Runs Claude Code entirely on-device against local MLX
// models on Apple Silicon via an MLX-native Anthropic-API-compatible server —
// verified 2026-09-18.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'claude-code-local',
  name: 'claude-code-local',
  categories: ['inference-engines'],
  interfaces: ['cli'],
  exposesApi: true, // seeded 2026-11-01 from the former `api-servers` category (taxonomy v2: API serving is a facet, not a category)
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  // 2026-12-13: Linux and Windows added upstream in v0.5.0 (llama.cpp).
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // Apple Silicon unified memory, MLX-native — README offers several bundled model options from smaller 30B-class up to a 122B-class model, so the real floor depends entirely on which one is loaded, verified 2026-09-18
  stars: 3656, // verified via GitHub API 2026-09-18
  addedDate: '2026-09-18',
  status: 'listed',
  uses: ['code', 'serve'],
  url: 'github.com/nicedreamzapp/claude-code-local',
  tagline: {
    en: 'Local server that lets Claude Code run on open models on Mac (MLX), Linux or Windows (llama.cpp), with no API fees',
    de: 'Lokaler Server, mit dem Claude Code auf Mac (MLX), Linux oder Windows (llama.cpp) mit offenen Modellen läuft, ohne API-Gebühren',
    fr: 'Serveur local qui fait tourner Claude Code avec des modèles ouverts sur Mac (MLX), Linux ou Windows (llama.cpp), sans frais d’API',
    ja: 'Claude CodeをMac（MLX）、Linux、Windows（llama.cpp）のオープンモデルで動かせるローカルサーバー。API料金は不要',
    zh: '让Claude Code在Mac（MLX）、Linux或Windows（llama.cpp）上使用开放模型的本地服务器，无需API费用',
    es: 'Servidor local para usar Claude Code con modelos abiertos en Mac (MLX), Linux o Windows (llama.cpp), sin tarifas de API',
    pt: 'Servidor local para rodar o Claude Code com modelos abertos em Mac (MLX), Linux ou Windows (llama.cpp), sem taxas de API',
    ar: 'خادم محلي يشغّل Claude Code مع نماذج مفتوحة على Mac (MLX) أو Linux أو Windows (llama.cpp) دون رسوم API',
    ko: 'Claude Code를 Mac(MLX), Linux, Windows(llama.cpp)에서 오픈 모델로 실행하는 로컬 서버. API 비용 없음',
  },
  reviewSlug: 'claude-code-local-review', // dedicated PromptQuorum review — added 2026-09-19
  pqReview: { date: '2026-12-13', version: 'v1.0.0', versionSourceUrl: 'https://github.com/nicedreamzapp/claude-code-local/releases/tag/v1.0.0' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { appleSilicon: true },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-12-10', // last substantive commit (README); later commits are automated stat updates; latest release v1.0.0 2026-11-03; read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/nicedreamzapp/claude-code-local',
}
