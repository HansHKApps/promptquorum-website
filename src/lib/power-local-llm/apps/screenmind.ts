// Local AI App Directory — ScreenMind (layer: screen-history app with a local Gemma 4 model and an MCP server)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: screenmind.space (home, install, features, voice-meetings, mcp, privacy), GitHub ayushh0110/ScreenMind (README, LICENSE MIT, release v0.3.0, API), PyPI.
// Release v0.3.0 published 2026-12-10; latest commit 2026-12-23 -> not stale.
// HQ: not set. Individual developer; no privacy policy naming a country, no impressum (screenmind.space has none).
// No `compare` block: no comparison segment fits (local-search keys do not describe a screen-history app).
// Currency: free app, no money amounts in the review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'screenmind',
  name: 'ScreenMind',
  categories: ['agent-memory', 'local-search', 'mcp-servers-skills'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'local', // maker states processing with Gemma 4 on your machine and no telemetry; optional integrations (Obsidian, Notion, webhooks) are separate data paths
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Gemma 4', 'llama.cpp', 'Claude', 'Cursor'],
  engine: 'external', // llama-server (llama.cpp) downloaded or your own; Gemma 4 GGUF files from the Model Hub
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: 4, cpuOnly: false, variesByModel: true }, // README: GPU recommended (4 GB+ VRAM); CPU also works
  stars: 254, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'audio'],
  mcpSupport: true,
  url: 'screenmind.space',
  storeLinks: {
    web: 'https://screenmind.space',
    github: 'https://github.com/ayushh0110/ScreenMind',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-25: the README and install page give pip install screenmind (Python 3.10+) and the screenmind command, then a first-run download of about 2.5 GB of AI packages and a model from the Model Hub; no installer was found.',
  tagline: {
    en: 'Free open-source app that records your screen and lets a local Gemma 4 model search it; versions before 0.3.0 had local security gaps',
    de: 'Kostenlose Open-Source-App, die Ihren Bildschirm aufzeichnet und von einem lokalen Gemma-4-Modell durchsuchen lässt; Versionen vor 0.3.0 hatten Sicherheitslücken',
    es: 'App gratuita de código abierto que graba tu pantalla y la busca con un modelo Gemma 4 local; las versiones anteriores a la 0.3.0 tenían fallos de seguridad',
    fr: 'Appli open source gratuite qui enregistre votre écran et le fouille avec un modèle Gemma 4 local ; les versions avant la 0.3.0 avaient des failles de sécurité',
    ja: '画面を記録しローカルのGemma 4モデルで検索できる無料のオープンソースアプリ。0.3.0より前のバージョンにはセキュリティ上の問題あり',
    pt: 'App gratuito de código aberto que grava sua tela e a pesquisa com um modelo Gemma 4 local; versões anteriores à 0.3.0 tinham falhas de segurança',
    ar: 'تطبيق مجاني مفتوح المصدر يسجّل شاشتك ويبحث فيها بنموذج Gemma 4 محلي؛ وكانت في الإصدارات قبل 0.3.0 ثغرات أمنية',
    zh: '免费开源应用，记录屏幕并用本地 Gemma 4 模型搜索；0.3.0 之前的版本存在安全漏洞',
    ko: '화면을 기록하고 로컬 Gemma 4 모델로 검색하는 무료 오픈소스 앱. 0.3.0 이전 버전에는 보안 문제가 있었음',
  },
  compare: { localLlm: true, mcp: true, webUi: true, cliTool: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'screenmind-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.3.0',
    versionSourceUrl: 'https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0',
  },
  verdict: 'Best for technical users who install 0.3.0 or newer, set a short retention and blocked apps and want a free screen history with a local Gemma 4 model and an MCP server; limited by local security gaps the maker disclosed for earlier versions, a young one-person project and no tests by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/ayushh0110/ScreenMind/commits/main (last commit 2026-12-23; latest release v0.3.0, 2026-12-10)',
}
