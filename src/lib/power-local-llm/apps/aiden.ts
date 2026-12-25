// Local AI App Directory — Aiden by Taracod (layer: autonomous computer agent)
// Added 2026-12-25 (batch 8). No maker outreach; no founder badge.
// Facts read 2026-12-25 from github.com/taracodlabs/aiden (README, release v4.22.0, docs, privacy text in installer/legal-fns.js) and npm.
// Last upstream update: release v4.22.0 and security commit, both 2026-12-07 (later commits are README/branding only) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aiden',
  name: 'Aiden',
  categories: ['autonomous-agents', 'computer-browser-agents'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid', // Ollama keeps inference local; hosted providers are equally supported
  platforms: ['win'], // v4.22.0 is qualified for Windows x64 only; native Linux/macOS are separate tracks per the release notes
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 923, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'aiden.taracod.com',
  storeLinks: {
    web: 'https://aiden.taracod.com',
    github: 'https://github.com/taracodlabs/aiden',
  },
  installEffort: 'one-command',
  installEvidence: 'README and release v4.22.0 (read 2026-12-25): `npm install -g aiden-runtime`, Node 20/22; no desktop installer attached to the release',
  hqCountry: 'IN',
  hqCountrySource: 'https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js', // the maker's privacy policy text: "Jurisdiction: India"; terms: "Governing Law: India"
  tagline: {
    en: 'Open-source agent that works with your files, terminal and browser, asks approval for risky steps and can run on local models through Ollama',
    de: 'Quelloffener Agent für Dateien, Terminal und Browser, der bei riskanten Schritten nachfragt und über Ollama mit lokalen Modellen laufen kann',
    fr: 'Agent open source qui agit sur vos fichiers, le terminal et le navigateur, demande votre accord pour les étapes risquées et peut utiliser Ollama',
    ja: 'ファイル、ターミナル、ブラウザを操作し、危険な手順では承認を求めるオープンソースのエージェント。Ollamaでローカルモデルを利用可能',
    zh: '可操作文件、终端和浏览器的开源智能体，风险步骤需批准，并能通过 Ollama 使用本地模型',
    es: 'Agente de código abierto que trabaja con tus archivos, terminal y navegador, pide aprobación en pasos de riesgo y puede usar Ollama',
    pt: 'Agente de código aberto que atua em arquivos, terminal e navegador, pede aprovação em etapas arriscadas e pode usar o Ollama',
    ar: 'وكيل مفتوح المصدر يعمل على ملفاتك والطرفية والمتصفح، ويطلب الموافقة على الخطوات الخطرة، ويمكنه استخدام Ollama',
    ko: '파일, 터미널, 브라우저를 다루고 위험한 단계에는 승인을 요청하며 Ollama로 로컬 모델을 쓸 수 있는 오픈소스 에이전트',
  },
  reviewSlug: 'aiden-review',
  pqReview: {
    date: '2026-12-25',
    version: '4.22.0',
    versionSourceUrl: 'https://github.com/taracodlabs/aiden/releases/tag/v4.22.0',
  },
  // Comparison attributes from the README (2026-12-25); a missing key = not stated, never false. Sandbox is optional Docker, so left out.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true },
  verdict: 'Best for Windows developers comfortable with npm who want an inspectable agent that can use a local model; a single-developer project with no desktop installer, broad system access and a network guard flaw fixed in 4.21.3. PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-07',
  lastUpstreamUpdateSource: 'https://github.com/taracodlabs/aiden/releases/tag/v4.22.0',
}
