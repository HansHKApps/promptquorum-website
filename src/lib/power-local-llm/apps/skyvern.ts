// Local AI App Directory — Skyvern by Ikonomos Inc. (layer: computer & browser agent; self-hosted server/SDK + paid cloud)
// Added 2026-12-25 from the owner's batch intake. No maker outreach; no founder-review badge; not hands-on tested. Review: skyvern-review.
// Facts read 2026-12-25 from skyvern.com (home, pricing, privacy, terms last modified 2026-12-23, docs/self-hosted/llm-configuration),
// github.com/Skyvern-AI/skyvern (README, docker-compose.yml, Releases; GitHub API: AGPL-3.0).
// Locality 'hybrid': self-hostable and Ollama-capable, but the model is a separate choice (cloud LLM or local) and Skyvern Cloud is hosted.
// Anti-bot measures are cloud-only (README). Telemetry on by default (SKYVERN_TELEMETRY=false to opt out).
// HQ US: terms name Ikonomos Inc. (dba Skyvern), Delaware governing law and Wilmington arbitration; privacy policy names no address (US state rights only). No imprint.
// Last upstream update: 2026-12-25 (GitHub push; release v1.0.59 published 2026-12-19) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'skyvern',
  name: 'Skyvern',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['web', 'library', 'cli'],
  exposesApi: true,
  mcpSupport: true, // README: Model Context Protocol section
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'web'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'Google Gemini', 'OpenRouter', 'Docker', 'Playwright'],
  engine: 'external', // no bundled model
  license: 'AGPL-3.0',
  price: 'freemium', // self-hosted code free; Cloud Hobby $29/mo, Pro $149/mo, 14-day trial (pricing page 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 23755, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'skyvern.com',
  storeLinks: { web: 'https://www.skyvern.com', github: 'https://github.com/Skyvern-AI/skyvern' },
  installEffort: 'terminal-setup',
  installEvidence: 'README (read 2026-12-25): pip install "skyvern[server]" + skyvern quickstart (Python 3.11-3.13; Windows also Rust and C++ build tools), or git clone + docker compose up -d. No desktop installer; release v1.0.59 has no assets.',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Skyvern-AI/skyvern/commits/main',
  pqReview: { date: '2026-12-25', version: '1.0.59', versionSourceUrl: 'https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.59' },
  // Comparison attributes (autonomous-agents) from README/docs 2026-12-25; missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true },
  verdict: 'Best for developers who want a self-hosted browser agent and can run Docker; with a local model, enable vision or screenshots are not sent.',
  tagline: {
    en: 'Browser automation agent with a paid cloud and an AGPL self-hosted version; works with Ollama, where screenshot input is off by default',
    de: 'Agent zur Browser-Automatisierung mit Bezahl-Cloud und selbst hostbarer AGPL-Version; läuft mit Ollama, Screenshots sind dort standardmäßig aus',
    fr: 'Agent d’automatisation de navigateur avec cloud payant et version AGPL auto-hébergée ; compatible Ollama, où les captures sont désactivées par défaut',
    ja: '有料クラウドとAGPLの自己ホスト版があるブラウザ自動化エージェント。Ollama対応で、画像入力は初期状態でオフです',
    zh: '浏览器自动化智能体，提供付费云服务和 AGPL 自托管版；支持 Ollama，但截图输入默认关闭',
    es: 'Agente de automatización del navegador con nube de pago y versión AGPL autoalojada; funciona con Ollama, donde las capturas vienen desactivadas',
    pt: 'Agente de automação de navegador com nuvem paga e versão AGPL auto-hospedada; funciona com Ollama, onde as capturas vêm desligadas',
    ar: 'وكيل لأتمتة المتصفح بسحابة مدفوعة ونسخة AGPL مستضافة ذاتيًا؛ يعمل مع Ollama حيث تكون لقطات الشاشة معطلة افتراضيًا',
    ko: '유료 클라우드와 AGPL 셀프 호스팅 버전이 있는 브라우저 자동화 에이전트. Ollama를 지원하며 화면 캡처 입력은 기본으로 꺼져 있습니다',
  },
  reviewSlug: 'skyvern-review',
  hqCountry: 'US',
  hqCountrySource: 'https://www.skyvern.com/terms',
  lastVerifiedDate: '2026-12-25',
}
