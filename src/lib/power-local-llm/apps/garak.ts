// Local AI App Directory — garak by NVIDIA (layer: LLM vulnerability scanner for testing your own systems)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against garak.ai, NVIDIA/garak (README, FAQ.md, SECURITY.md, pyproject, release v0.18.0, issues 2451/2136),
// reference.garak.ai and the NVIDIA privacy policy (HQ; garak.ai has none of its own).
// Last upstream update: commit 2026-12-22 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'garak',
  name: 'garak',
  categories: ['evaluation-benchmarking', 'guardrails'],
  interfaces: ['cli'],
  locality: 'local', // runs on your machine; hosted targets are optional
  platforms: ['mac', 'win', 'linux'], // README
  worksWith: ['Ollama', 'Hugging Face', 'llama.cpp', 'OpenAI API', 'LiteLLM', 'LangChain'],
  engine: 'external', // tests a model you point it at
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 13181, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'garak.ai',
  storeLinks: {
    web: 'https://garak.ai',
    github: 'https://github.com/NVIDIA/garak',
  },
  installEffort: 'one-command',
  installEvidence: 'README: python -m pip install -U garak; checked 2026-12-25 (FAQ: dependencies about 9 GB)',
  hqCountry: 'US', // NVIDIA Corporation, Santa Clara (NVIDIA privacy policy); the FAQ names NVIDIA as official contributor
  hqCountrySource: 'https://www.nvidia.com/en-us/about-nvidia/privacy-policy/',
  pqReview: { date: '2026-12-25', version: '0.18.0', versionSourceUrl: 'https://github.com/NVIDIA/garak/releases/tag/v0.18.0' },
  // Comparison attributes: README, 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, evaluations: true, cliTool: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/NVIDIA/garak/commits/main',
  tagline: {
    en: "Apache-2.0 scanner that tests your own LLM for prompt injection, jailbreaks and data leakage",
    de: "Scanner unter Apache 2.0, der das eigene LLM auf Prompt Injection, Jailbreaks und Datenabfluss prüft",
    es: "Escáner Apache 2.0 que prueba tu propio LLM ante inyección de prompts, jailbreaks y fuga de datos",
    fr: "Scanner Apache 2.0 qui teste votre propre LLM contre l’injection de prompt, les jailbreaks et les fuites",
    ja: "自分のLLMをプロンプトインジェクションやジェイルブレイク、情報漏えいについて検査するApache 2.0のスキャナー",
    pt: "Scanner Apache 2.0 que testa o seu LLM contra injeção de prompt, jailbreaks e vazamento de dados",
    ar: "أداة برخصة Apache 2.0 تفحص نموذجك ضد حقن الأوامر وتجاوز القيود وتسرّب البيانات",
    zh: "检查自有 LLM 是否存在提示注入、越狱和数据泄露问题的 Apache 2.0 扫描器",
    ko: "자체 LLM의 프롬프트 인젝션, 탈옥, 데이터 유출을 점검하는 Apache 2.0 스캐너",
  },
  reviewSlug: 'garak-review',
  verdict: "Best as a first pass for finding known weaknesses in a model or app you are allowed to test; not a security rating, and hits need checking by hand.",
}
