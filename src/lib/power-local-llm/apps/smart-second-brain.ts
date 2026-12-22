// Local AI App Directory — Smart Second Brain (layer: notes / Obsidian plugin; desktop and mobile).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: smart-second-brain-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/s2b-dev/smart-second-brain (README, LICENSE MIT, manifest.json, GitHub API, Releases 2.7.1-2.8.0 + 2.8.1 betas),
// smartsecondbrain.dev (home, installation, providers, privacy model, trusted providers, FAQ), Obsidian community-plugins.json (id smart-second-brain).
// Notes:
// - Obsidian plugin, desktop AND mobile (manifest isDesktopOnly false). Search and Smart Graph run locally with no provider; the agent needs a chat
//   provider: local (Ollama, oMLX, LM Studio) or cloud (OpenAI, Anthropic, Gemini, Mistral, OpenRouter, Hugging Face, custom OpenAI-compatible).
//   Per the project: no telemetry, daily update check to GitHub only. -> locality 'local' (same as the sibling copilot-for-obsidian tile).
// - Platform roundups (intake 4b): not applicable, it is an Obsidian note plugin, not a standalone iOS/Android chat app.
// - HQ: authors are two individuals (LICENSE: Leo310, nicobrauchtgit); site and privacy pages name no company, address or country -> hqCountry left UNSET.
// Last upstream update: 2026-12-16 (latest commit on main; stable release 2.8.0 on 2026-12-08, 2.8.1 betas) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'smart-second-brain',
  name: 'Smart Second Brain',
  categories: ['notes-integrations'],
  interfaces: ['plugin'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: ['Obsidian', 'Ollama', 'LM Studio', 'oMLX', 'OpenAI', 'Anthropic', 'Gemini', 'Mistral', 'OpenRouter'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1368, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'smartsecondbrain.dev',
  storeLinks: {
    web: 'https://smartsecondbrain.dev',
    github: 'https://github.com/s2b-dev/smart-second-brain',
  },
  installEffort: 'installer',
  installEvidence: 'Listed in the Obsidian community plugins directory (id smart-second-brain) and installed from Settings > Community plugins (smartsecondbrain.dev/start/installation); GitHub Releases 2.8.0 (2026-12-08) ships main.js, manifest.json and styles.css only. Manifest isDesktopOnly: false (desktop and mobile Obsidian). Checked 2026-12-22.',
  compare: { noteApp: 'Obsidian', localLlm: true, semanticSearch: true, chatNotes: true }, // README + manifest + smartsecondbrain.dev/start/providers, 2026-12-22
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/s2b-dev/smart-second-brain/commits/main',
  pqReview: { date: '2026-12-22', version: '2.8.0', versionSourceUrl: 'https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.0' },
  tagline: {
    en: 'Obsidian plugin with search, a topic graph and an AI agent for your notes; works with Ollama, LM Studio, oMLX and cloud providers, on desktop and mobile',
    de: 'Obsidian-Plugin mit Suche, Themengraph und KI-Agent für Ihre Notizen; arbeitet mit Ollama, LM Studio, oMLX und Cloud-Anbietern, auf Desktop und Mobilgerät',
    fr: 'Plugin Obsidian avec recherche, graphe de thèmes et agent d’IA pour vos notes ; compatible Ollama, LM Studio, oMLX et fournisseurs cloud, sur ordinateur et mobile',
    ja: 'ノート向けの検索、トピックグラフ、AI エージェントを備えた Obsidian プラグイン。Ollama・LM Studio・oMLX とクラウド事業者に対応し、デスクトップとモバイルで使えます',
    zh: '为笔记提供搜索、主题图谱和 AI 智能体的 Obsidian 插件；支持 Ollama、LM Studio、oMLX 和云服务商，桌面端与移动端均可使用',
    es: 'Plugin de Obsidian con búsqueda, grafo de temas y agente de IA para tus notas; funciona con Ollama, LM Studio, oMLX y proveedores en la nube, en escritorio y móvil',
    pt: 'Plugin do Obsidian com busca, grafo de tópicos e agente de IA para suas notas; funciona com Ollama, LM Studio, oMLX e provedores na nuvem, no desktop e no celular',
    ar: 'إضافة Obsidian للبحث ورسم بياني للمواضيع ووكيل ذكاء اصطناعي لملاحظاتك؛ تعمل مع Ollama وLM Studio وoMLX ومزودي السحابة، على سطح المكتب والجوال',
    ko: '노트를 위한 검색, 주제 그래프, AI 에이전트를 갖춘 Obsidian 플러그인. Ollama, LM Studio, oMLX와 클라우드 제공자를 지원하며 데스크톱과 모바일에서 쓸 수 있습니다',
  },
  reviewSlug: 'smart-second-brain-review',
  lastVerifiedDate: '2026-12-22',
}
