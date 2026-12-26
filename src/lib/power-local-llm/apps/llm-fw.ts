// Local AI App Directory — llm-fw by Deversity AB (layer: local prompt-injection firewall for LLM API traffic)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/PIsberg/llm-fw (README, LICENSE.md, docs, releases), deversity.se/llmfw,
// deversity.se/privacy.html and /terms.html. HQ: privacy notice and terms: Deversity AB (Org.nr 559303-2278), Sweden.
// Licence prices in EUR, billed by the vendor: from €450/year (1-9 developers); the same page says commercial licences are
// not being sold at the moment. Last upstream update: v0.9.11, 2026-12-23 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llm-fw',
  name: 'llm-fw',
  categories: ['guardrails', 'privacy-pii'],
  interfaces: ['cli', 'web'],
  locality: 'local', // inspection runs on the user's machine; screened requests still go to the chosen model provider
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'LocalAI', 'OpenAI', 'Anthropic'],
  engine: 'both', // built-in ONNX embedding model; optional Ollama judge
  license: 'PolyForm Noncommercial 1.0.0',
  price: 'freemium', // free for noncommercial use; commercial use needs a paid licence
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // "Detection models run on your CPU"
  stars: 10,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'code'],
  url: 'deversity.se/llmfw',
  storeLinks: {
    web: 'https://deversity.se/llmfw/',
    github: 'https://github.com/PIsberg/llm-fw',
  },
  installEffort: 'one-command',
  installEvidence: 'README: `npm install -g llm-fw` or install.sh / install.ps1 one-liner (Node.js 22+); release v0.9.11; checked 2026-12-25',
  hqCountry: 'SE',
  hqCountrySource: 'https://deversity.se/privacy.html',
  mcpSupport: true,
  tagline: {
    en: 'Local proxy that screens LLM API requests for prompt injection and leaked secrets; free for noncommercial use',
    de: 'Lokaler Proxy, der LLM-API-Anfragen auf Prompt Injection und Geheimnisse prüft; nicht kommerziell kostenlos',
    fr: 'Proxy local qui filtre les requêtes LLM contre l’injection de prompt et les fuites de secrets ; gratuit hors commerce',
    es: 'Proxy local que revisa las peticiones a LLM contra inyección de prompts y fugas de secretos; gratis sin fin comercial',
    pt: 'Proxy local que verifica requisições a LLMs contra injeção de prompt e vazamento de segredos; grátis sem fins comerciais',
    ja: 'LLM APIへの通信をプロンプトインジェクションや機密漏れから点検するローカルプロキシ。非営利は無料',
    zh: '本地代理，检查 LLM API 请求中的提示词注入和密钥泄露；非商业使用免费',
    ar: 'وكيل محلي يفحص طلبات LLM بحثًا عن حقن الأوامر وتسرب الأسرار، ومجاني للاستخدام غير التجاري',
    ko: 'LLM API 요청의 프롬프트 인젝션과 비밀정보 유출을 검사하는 로컬 프록시. 비상업적 사용은 무료',
  },
  reviewSlug: 'llm-fw-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.9.11',
    versionSourceUrl: 'https://github.com/PIsberg/llm-fw/releases',
  },
  verdict: 'Best for developers who want a local filter and log in front of agent traffic and will run it in observe mode first; limited by probabilistic detection, a local root certificate and a noncommercial licence; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, promptInjection: true, secretDetection: true, proxyMode: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // GitHub release v0.9.11
  lastUpstreamUpdateSource: 'https://github.com/PIsberg/llm-fw/releases',
}
