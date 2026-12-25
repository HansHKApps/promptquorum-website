// Local AI App Directory — RemiAI by CrickDevs (layer: self-hosted personal assistant)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against remiai.crickdevs.com, github.com/Houloude9IOfficial/RemiAI (README, SECURITY.md, LICENSE MIT,
// release v2.10.0 of 2026-11-13 and assets, default-branch commit 7722e57 of 2026-11-15) and crickdevs.com/privacy (developer in Cyprus).
// v2.10.0 assets: .deb, .AppImage, mac arm64 .dmg/.zip (ad-hoc signed, not notarized per README), win x64 .exe; no mac x64.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'remiai',
  name: 'RemiAI',
  categories: ['personal-assistants'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // self-hosted; Ollama for local models, hosted providers optional with the user's own key
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI-compatible', 'MCP', 'SearXNG'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 3, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'remiai.crickdevs.com',
  storeLinks: {
    github: 'https://github.com/Houloude9IOfficial/RemiAI',
    web: 'https://remiai.crickdevs.com',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v2.10.0 (2026-11-13) checked 2026-12-25: RemiAI-2.10.0-win-x64.exe, -mac-arm64.dmg, -linux-x86_64.AppImage, -linux-amd64.deb; macOS build not notarized per README',
  hqCountry: 'CY',
  hqCountrySource: 'https://crickdevs.com/privacy',
  tagline: {
    en: 'Self-hosted assistant with file tools, memory and MCP support that runs on Ollama or on hosted models',
    de: 'Selbst gehosteter Assistent mit Dateiwerkzeugen, Gedächtnis und MCP-Unterstützung für Ollama oder gehostete Modelle',
    fr: 'Assistant auto-hébergé avec outils de fichiers, mémoire et MCP, sur Ollama ou des modèles hébergés',
    ja: 'ファイル操作、記憶、MCPに対応し、Ollamaや外部モデルで動く自己ホスト型アシスタント',
    zh: '支持文件工具、记忆和 MCP 的自托管助手，可用 Ollama 或托管模型运行',
    es: 'Asistente autoalojado con herramientas de archivos, memoria y MCP, con Ollama o modelos alojados',
    pt: 'Assistente auto-hospedado com ferramentas de arquivos, memória e MCP, com Ollama ou modelos hospedados',
    ar: 'مساعد ذاتي الاستضافة بأدوات للملفات وذاكرة ودعم MCP، يعمل مع Ollama أو النماذج المستضافة',
    ko: '파일 도구, 메모리, MCP를 지원하며 Ollama나 호스팅 모델로 동작하는 자체 호스팅 어시스턴트',
  },
  reviewSlug: 'remiai-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.10.0',
    versionSourceUrl: 'https://github.com/Houloude9IOfficial/RemiAI/releases/tag/v2.10.0',
  },
  // Comparison attributes from the README, read 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, voice: true, memory: true, toolUse: true }, // Ollama provider; Talk Mode; remember/search_memories; tool system
  verdict: 'Best for people who want a self-hosted assistant with file tools and will manage permissions themselves; limited by a code sandbox the project itself calls no security isolation, macOS builds that are not notarized and no Intel Mac build in 2.10.0.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-15', // GitHub last commit 7722e57 (release v2.10.0 2026-11-13), read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/Houloude9IOfficial/RemiAI/commits/main',
}
