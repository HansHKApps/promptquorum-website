// Local AI App Directory — llama-swap by Benson Wong (mostlygeek) (layer: model-swapping proxy for local inference servers)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Sources (read 2026-12-25): llama-swap.ai, github.com/mostlygeek/llama-swap (README, docs/config.example.yaml, llama-swap.go,
// internal/config, release v286 of 2026-12-23, commits on main up to 2026-12-24, MIT LICENSE.md).
// Re-read 2027-01-01: release v287 (2026-12-29), latest commit on main 2026-12-30.
// Last upstream update: 2026-12-30 (commit on main) -> NOT stale (3-month rule).
// HQ: unset — no privacy policy or impressum (llama-swap.ai/privacy is a 404).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llama-swap',
  name: 'llama-swap',
  categories: ['routers-gateways', 'runtimes-managers'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'local', // self-hosted proxy that starts local inference servers; remote peers are optional
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['llama.cpp', 'vLLM', 'ComfyUI', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6606, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'llama-swap.ai',
  storeLinks: {
    web: 'https://llama-swap.ai',
    github: 'https://github.com/mostlygeek/llama-swap',
  },
  installEffort: 'one-command',
  installEvidence: 'README: brew tap + brew install, winget install llama-swap (community), Docker images; release v286 ships tar.gz/zip binaries for macOS, Linux, Windows, FreeBSD; a YAML config is still needed; checked 2026-12-25 (not downloaded or run)',
  tagline: {
    en: 'MIT proxy that loads and swaps local AI model servers on demand behind one OpenAI- and Anthropic-compatible API',
    de: 'MIT-Proxy, der lokale KI-Modellserver nach Bedarf lädt und wechselt, hinter einer OpenAI- und Anthropic-kompatiblen API',
    fr: 'Proxy sous licence MIT qui charge et permute à la demande des serveurs de modèles d’IA locale derrière une API compatible OpenAI et Anthropic',
    ja: 'ローカルAIのモデルサーバーを必要に応じて切り替えるMITライセンスのプロキシ。OpenAI・Anthropic互換API',
    zh: '按需加载和切换本地 AI 模型服务的 MIT 许可代理，提供兼容 OpenAI 和 Anthropic 的单一 API',
    es: 'Proxy MIT que carga y cambia servidores de modelos de IA local bajo demanda tras una API compatible con OpenAI y Anthropic',
    pt: 'Proxy MIT que carrega e alterna servidores de modelos de IA local sob demanda atrás de uma API compatível com OpenAI e Anthropic',
    ar: 'وكيل برخصة MIT يحمّل خوادم نماذج الذكاء الاصطناعي المحلي ويبدّلها عند الطلب خلف واجهة متوافقة مع OpenAI وAnthropic',
    ko: '로컬 AI 모델 서버를 필요할 때 불러오고 교체하는 MIT 라이선스 프록시. OpenAI·Anthropic 호환 API',
  },
  reviewSlug: 'llama-swap-review',
  pqReview: { date: '2027-01-01', version: 'v287', versionSourceUrl: 'https://github.com/mostlygeek/llama-swap/releases/tag/v287' },
  // Comparison attributes from the README on 2026-12-25; a missing key = not stated there, never false.
  compare: { openaiApi: true, localModels: true, headless: true },
  verdict: 'Best for people who run several local models on one machine and want to keep their own server commands; limited by manual YAML setup, a wait while models load and default settings with no API key on all network interfaces.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/mostlygeek/llama-swap/commits/main',
}
