// Local AI App Directory — Grimoire bookmark manager (goniszewski/grimoire). Not the unrelated Obsidian plugin of the same name.
// Added 2026-12-25. No maker outreach; no founder badge.
// Facts read 2026-12-25 from goniszewski.com/grimoire/, the GitHub README, SECURITY.md, docs/faq.md, install docs and release v1.6.2.
// No privacy-policy page or company found, so no HQ flag. No hands-on testing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'grimoire',
  name: 'Grimoire',
  categories: ['notes-integrations'],
  interfaces: ['web'],
  locality: 'hybrid', // library stays on the machine; optional AI is a local Ollama or a cloud provider you configure
  platforms: ['mac', 'linux', 'win', 'selfhosted'], // Windows only through Docker with WSL2, per docs/faq.md
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic', 'OpenRouter', 'LiteLLM', 'MCP'],
  engine: 'external', // no model bundled
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no minimum stated
  stars: 2909, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'goniszewski.com/grimoire',
  storeLinks: {
    web: 'https://goniszewski.com/grimoire/',
    github: 'https://github.com/goniszewski/grimoire',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Quick start: git clone then docker compose up -d; also Homebrew (trust + tap + install) and a native installer needing Bun 1.x (checked 2026-12-25)',
  mcpSupport: true,
  tagline: {
    en: 'Local-first bookmark manager that saves page text and searches it by keyword or meaning, with optional summaries from Ollama or other providers',
    de: 'Lokaler Lesezeichen-Manager, der Seitentext speichert und per Stichwort oder Bedeutung durchsucht, mit optionalen Zusammenfassungen über Ollama oder andere Anbieter',
    fr: 'Gestionnaire de signets local qui conserve le texte des pages et le cherche par mots ou par le sens, avec résumés facultatifs via Ollama ou d’autres fournisseurs',
    ja: 'ページ本文を保存し、キーワードや意味で検索できるローカル優先のブックマーク管理。Ollamaなどによる要約は任意',
    zh: '本地优先的书签管理器，保存网页正文并按关键词或语义搜索，可选用 Ollama 等生成摘要',
    es: 'Gestor de marcadores local que guarda el texto de las páginas y lo busca por palabras o significado, con resúmenes opcionales mediante Ollama u otros proveedores',
    pt: 'Gerenciador de favoritos local que guarda o texto das páginas e o busca por palavra ou significado, com resumos opcionais via Ollama ou outros provedores',
    ar: 'مدير إشارات محلي يحفظ نص الصفحات ويبحث فيه بالكلمات أو بالمعنى، مع تلخيص اختياري عبر Ollama أو مزوّدين آخرين',
    ko: '페이지 본문을 저장해 키워드나 의미로 검색하는 로컬 우선 북마크 관리자. Ollama 등을 통한 요약은 선택 사항',
  },
  reviewSlug: 'grimoire-review',
  pqReview: { date: '2026-12-25', version: '1.6.2', versionSourceUrl: 'https://github.com/goniszewski/grimoire/releases/tag/v1.6.2' },
  compare: { localLlm: true, semanticSearch: true },
  verdict: 'Best for a private, searchable bookmark library on one machine with optional Ollama support; limited by no multi-device sync, no native Windows installer and a terminal-based setup.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/goniszewski/grimoire/releases/tag/v1.6.2',
}
