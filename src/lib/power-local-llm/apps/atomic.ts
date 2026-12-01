// Local AI App Directory — Atomic (layer: self-organizing knowledge base; desktop app, self-hosted server, iOS client).
// Added 2026-12-01 from the owner's request (not hands-on tested). Review: atomic-review. No maker outreach; no founder-review badge.
// Not related to Atomic Chat, Atomic Bot or Atomic Agent (AtomicBot-ai).
// Sources read 2026-12-01: atomicapp.ai (home, /privacy, /terms, /cloud/, /getting-started/, installation, ai-providers),
// github.com/kenforthewin/atomic (README, LICENSE, source at 04672c9, GitHub API, Releases, release workflow), Apple iTunes lookup id6759266634.
// Notes:
// - Default AI provider is OpenRouter (cloud): crates/atomic-core/src/settings.rs and the onboarding wizard. Ollama is a supported
//   alternative (default host 127.0.0.1:11434); an OpenAI-compatible endpoint is also offered -> locality 'hybrid'.
// - Privacy policy: no analytics, crash reporting or tracking in any client. A source search for common analytics/crash SDK names
//   found none (a text search, not a network test).
// - Price: desktop and self-hosted free (MIT); optional Atomic Cloud has a $0 tier and Pro $12/month.
// - macOS: the v1.46.0 macOS build job failed in both release runs, and the release lists only Windows and Linux files.
//   v1.45.0, v1.44.0 and v1.40.0 include a universal .dmg. Re-check at the next touch.
// - iOS "Atomic KB" (seller Foldspace Labs LLC, links to atomicapp.ai, free, 2.2.0, 2026-07-13): the listing says a self-hosted server is required;
//   atomicapp.ai/cloud/ says it also works with Atomic Cloud.
// - HQ: the terms name Virginia (USA) as governing law.
// Last upstream update: 2026-12-01 (v1.46.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'atomic',
  name: 'Atomic',
  categories: ['notes-integrations'],
  interfaces: ['desktop', 'web', 'mobile', 'plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI-compatible APIs', 'OpenRouter', 'MCP clients', 'Chrome'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2020, // GitHub API 2026-12-01
  addedDate: '2026-12-01',
  status: 'listed',
  uses: ['docs'],
  url: 'atomicapp.ai',
  storeLinks: {
    web: 'https://atomicapp.ai',
    github: 'https://github.com/kenforthewin/atomic',
    appStore: 'https://apps.apple.com/us/app/atomic-kb/id6759266634',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'], // the iOS app alone is only a client for an Atomic server
  installEvidence: 'GitHub Releases checked 2026-12-01: v1.46.0 has .exe, .msi, .AppImage, .deb and .rpm but no macOS file (macOS build job failed); the newest macOS file seen is the universal .dmg in v1.45.0. The AI features need a configured provider; a local one needs separate software such as Ollama.',
  tagline: {
    en: 'Open-source knowledge base that tags, links and searches your Markdown notes with AI; OpenRouter (cloud) is the default provider, so switch to Ollama to use local models.',
    de: 'Quelloffene Wissensdatenbank, die Markdown-Notizen mit KI verschlagwortet, verknüpft und durchsucht; voreingestellt ist OpenRouter (Cloud) – für lokale Modelle auf Ollama umstellen.',
    fr: 'Base de connaissances open source qui étiquette, relie et explore vos notes Markdown avec l’IA ; le fournisseur par défaut est OpenRouter (cloud), passez à Ollama pour des modèles locaux.',
    ja: 'MarkdownノートをAIでタグ付け・関連付け・検索するオープンソースのナレッジベース。初期設定はOpenRouter（クラウド）のため、ローカルモデルを使うにはOllamaに切り替えます。',
    zh: '开源知识库，用 AI 为 Markdown 笔记打标签、建立关联并搜索；默认提供商是 OpenRouter（云端），要使用本地模型请切换到 Ollama。',
    es: 'Base de conocimiento de código abierto que etiqueta, enlaza y busca tus notas Markdown con IA; el proveedor predeterminado es OpenRouter (nube), así que cambia a Ollama para usar modelos locales.',
    pt: 'Base de conhecimento de código aberto que marca, conecta e pesquisa suas notas Markdown com IA; o provedor padrão é o OpenRouter (nuvem), então troque para o Ollama para usar modelos locais.',
    ar: 'قاعدة معرفة مفتوحة المصدر تضيف الوسوم إلى ملاحظات Markdown وتربطها وتبحث فيها بالذكاء الاصطناعي؛ المزوّد الافتراضي هو OpenRouter (سحابي)، لذا انتقل إلى Ollama لاستخدام النماذج المحلية.',
    ko: 'Markdown 노트를 AI로 태그 지정·연결·검색하는 오픈소스 지식 베이스입니다. 기본 제공자는 OpenRouter(클라우드)이므로 로컬 모델을 쓰려면 Ollama로 바꾸세요.',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://atomicapp.ai/terms',
  mcpSupport: true,
  compare: { noteApp: 'Atomic (own notes)', localLlm: true, semanticSearch: true, chatNotes: true }, // verified against the README and provider docs on 2026-12-01
  reviewSlug: 'atomic-review',
  pqReview: {
    date: '2026-12-01',
    version: '1.46.0',
    versionSourceUrl: 'https://github.com/kenforthewin/atomic/releases/tag/v1.46.0',
  },
  lastVerifiedDate: '2026-12-01',
  lastUpstreamUpdate: '2026-12-01',
  lastUpstreamUpdateSource: 'https://github.com/kenforthewin/atomic/releases/tag/v1.46.0',
}
