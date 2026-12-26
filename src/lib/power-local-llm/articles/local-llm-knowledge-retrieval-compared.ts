// Local Knowledge & Retrieval Tools Compared: RAG frameworks, document chat, vector databases, notes and search
// Slug: local-llm-knowledge-retrieval-compared
// Category comparison guide for the `knowledge-retrieval` group. The comparison table is NOT written here:
// it is generated from the tool records (src/lib/power-local-llm/apps/*.ts) by the section whose
// `component` is 'CategoryCompareTable', so this article can never contradict the tool data.
// The per-attribute lists below were generated from those records (each value verified against the
// project's official README/site) and must also hold in each tool's own review (see docs/PAGE_UPDATER.md
// Step 4.5, category<->review rule). Keep the locale blocks structurally identical to `en`.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { buildCategoryCompareData, compareGroupTotal, compareSegmentAttrCounts, compareSegmentCounts } from '@/lib/power-local-llm/compare-data'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'
import { formatDisplayDate } from '@/lib/formatDisplayDate'

// Tool names come from the English tile records; the only English parenthesis in them ("formerly Perplexica") is localized per locale.
const FORMERLY: Record<string, string> = {
  en: 'formerly Perplexica', de: 'früher Perplexica', fr: 'anciennement Perplexica', es: 'antes Perplexica', pt: 'antigo Perplexica',
  ja: '旧Perplexica', zh: '原名 Perplexica', ar: 'سابقًا Perplexica', ko: '이전 이름: Perplexica',
}
const localName = (name: string, lang: string): string => name.replace('(formerly Perplexica)', `(${FORMERLY[lang] ?? FORMERLY.en})`)

// Live per-segment tool counts: the number of rows each comparison table tab actually renders, so these bullets can never drift from the table.
const SEG = compareSegmentCounts('knowledge-retrieval')
// Tools of one comparison tab (same rows as the table) whose record documents an attribute (true), as a localized "A, B and C" list that links each review.
// The "What differs" lists use this so they always equal the table's "Yes" cells; pass links = false for a plain list of names.
const WITH = (segment: string, attr: string, lang: string, links = true): string => {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const rows = buildCategoryCompareData('knowledge-retrieval', 'en').segments.find((s) => s.key === segment)?.rows ?? []
  const parts = rows
    .filter((r) => bySlug.get(r.slug)?.compare?.[attr] === true)
    .map((r) => (links && r.reviewPath ? `[${localName(r.name, lang)}](${lang === 'en' ? '' : `/${lang}`}${r.reviewPath})` : localName(r.name, lang)))
  return new Intl.ListFormat(lang === 'pt' ? 'pt-BR' : lang === 'en' ? 'en-GB' : lang, { style: 'long', type: 'conjunction' }).format(parts)
}
// Live attribute tallies (rows documenting an attribute as true), straight from the table's rows.
const ATTR = compareSegmentAttrCounts('knowledge-retrieval')
const VEC = ATTR['vector-databases']
const RAGF = ATTR['rag-frameworks']

// Live counts derived from the same rows the CategoryCompareTable renders (src/lib/power-local-llm/compare-data.ts),
// so this article never drifts from the table as the directory grows.
const TOTAL_APP_COUNT = localAiApps.length
const KR_RAG_FRAMEWORKS = SEG['rag-frameworks']
const KR_DOCUMENT_PDF_CHAT = SEG['document-chat']
const KR_NOTES_INTEGRATIONS = SEG['notes-integrations']
const KR_LOCAL_SEARCH = SEG['local-search']
const KR_VECTOR_DATABASES = SEG['vector-databases']
const KR_TOTAL = compareGroupTotal('knowledge-retrieval')

// Quiet-tool list (owner rule: App Maintenance Recency). Built from the same tool records as the table rows:
// every tool whose last upstream update (tile field `lastUpstreamUpdate`) lies more than 90 days before 23 December 2026.
// One method for all tiles: the later of the latest release and the latest push to any branch (bots count) for GitHub-hosted
// tools (GitHub pages and API read on 2026-12-23); for tools hosted elsewhere the date and source are the ones stored in the tile
// (store listing or changelog), not re-read on that date.
const QUIET_CUTOFF = '2026-09-24'
const GH_ARCHIVED_READ_2026_12_23 = ['flowise', 'h2ogpt']
type QuietSource = 'github' | 'play' | 'changelog' | 'archive'
const quietSource = (url: string): QuietSource =>
  url.includes('github.com') ? 'github' : url.includes('play.google.com') ? 'play' : url.includes('web.archive.org') ? 'archive' : 'changelog'
const quietRows = (() => {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const seen = new Set<string>()
  const out: { slug: string; name: string; reviewPath: string | null; date: string; source: QuietSource; archived: boolean; delisted: boolean }[] = []
  for (const seg of buildCategoryCompareData('knowledge-retrieval', 'en').segments) {
    for (const r of seg.rows) {
      if (seen.has(r.slug)) continue
      seen.add(r.slug)
      const t = bySlug.get(r.slug)
      const date = t?.lastUpstreamUpdate
      if (!date || !t?.lastUpstreamUpdateSource || date >= QUIET_CUTOFF) continue
      const source = quietSource(t.lastUpstreamUpdateSource)
      out.push({
        slug: r.slug,
        name: r.name,
        reviewPath: r.reviewPath,
        date,
        source,
        archived: source === 'github' && (t.upstreamStatus?.state === 'archived' || GH_ARCHIVED_READ_2026_12_23.includes(r.slug)),
        delisted: t.upstreamStatus?.state === 'delisted',
      })
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date))
})()
const QUIET_COUNT = quietRows.length
type QuietLabels = { archived: string; delisted: string; changelog: string; archive: string }
const QUIET_LABELS: Record<string, QuietLabels> = {
  en: { archived: 'archived on GitHub', delisted: 'no longer downloadable from official channels, per its review', changelog: 'official changelog', archive: 'archived copy of the official changelog' },
  de: { archived: 'auf GitHub archiviert', delisted: 'laut Rezension nicht mehr über offizielle Kanäle erhältlich', changelog: 'offizielles Changelog', archive: 'archivierte Kopie des offiziellen Changelogs' },
  fr: { archived: 'archivé sur GitHub', delisted: 'selon son avis, n\'est plus disponible par les canaux officiels', changelog: 'journal des modifications officiel', archive: 'copie archivée du journal des modifications officiel' },
  es: { archived: 'archivado en GitHub', delisted: 'según su reseña, ya no está disponible en los canales oficiales', changelog: 'registro de cambios oficial', archive: 'copia archivada del registro de cambios oficial' },
  ja: { archived: 'GitHubでアーカイブ済み', delisted: 'レビューによると公式の経路ではもう入手できない', changelog: '公式の変更履歴', archive: '公式変更履歴のアーカイブ版' },
  zh: { archived: 'GitHub 已归档', delisted: '据其点评，已无法通过官方渠道获取', changelog: '官方更新日志', archive: '官方更新日志的存档副本' },
  pt: { archived: 'arquivado no GitHub', delisted: 'segundo a análise, não está mais disponível nos canais oficiais', changelog: 'registro de alterações oficial', archive: 'cópia arquivada do registro de alterações oficial' },
  ar: { archived: 'مؤرشف على GitHub', delisted: 'بحسب مراجعته لم يعد متاحاً عبر القنوات الرسمية', changelog: 'سجل التغييرات الرسمي', archive: 'نسخة مؤرشفة من سجل التغييرات الرسمي' },
  ko: { archived: 'GitHub에서 보관됨', delisted: '리뷰에 따르면 공식 경로에서 구할 수 없음', changelog: '공식 변경 이력', archive: '공식 변경 이력의 보관본' },
}
const QUIET = (lang: Language): string[] => {
  const L = QUIET_LABELS[lang] ?? QUIET_LABELS.en
  return quietRows.map((r) => {
    const label = r.reviewPath ? `[${localName(r.name, lang)}](${lang === 'en' ? '' : `/${lang}`}${r.reviewPath})` : localName(r.name, lang)
    const day = formatDisplayDate(r.date, lang)
    const date = lang === 'fr' ? day.replace(/^1 /, '1er ') : day
    const sep = lang === 'ar' ? '، ' : lang === 'ja' || lang === 'zh' ? '、' : ', '
    const notes = [
      r.archived ? L.archived : '',
      r.source === 'play' ? 'Google Play' : r.source === 'changelog' ? L.changelog : r.source === 'archive' ? L.archive : '',
    ].filter(Boolean).join(sep)
    // The delisted note is a whole clause, so it is separated from the source note by a semicolon.
    const semi = lang === 'ar' ? '؛ ' : lang === 'ja' || lang === 'zh' ? '；' : lang === 'fr' ? ' ; ' : '; '
    const all = [r.delisted ? L.delisted : '', notes].filter(Boolean).join(semi)
    return `${label} — ${date}${all ? ` (${all})` : ''}`
  })
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    affiliatePage: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Local Knowledge & Retrieval Tools Compared (2026): RAG, Document Chat, Vector Databases, Notes and Search',
    seoTitle: 'Local RAG, Document Chat & Vector DBs Compared 2026',
    intro:
      `Tools that let a local model work with your own documents fall into five different kinds — RAG frameworks and pipelines, document and PDF chat apps, vector databases, notes-app integrations, and local search and research tools — and no single feature list compares them fairly. This guide compares ${KR_TOTAL} free, freemium and paid tools, one kind at a time, using a comparison table generated from the same data as each tool's own PromptQuorum review, so the table and the reviews draw on one data source.`,
    metaDescription:
      `Compare ${KR_TOTAL} local RAG frameworks, document chat apps, vector databases, notes plugins and search tools by kind: licenses, Docker, API, local LLMs.`,
    twitterDescription:
      'Local RAG frameworks, document chat apps, vector databases, notes plugins and search tools compared by kind — local LLM support, Docker, API, hybrid search — from official documentation.',
    audience:
      'Developers, self-hosters and privacy-conscious users choosing tools to run retrieval-augmented generation, document chat, vector search or AI notes locally, who want the differences laid out per kind of tool, not one blended list.',
    readTime: '11 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local RAG tools compared',
    targetKeywords: [
      'local rag comparison',
      'chat with pdf locally',
      'chroma vs qdrant vs weaviate',
      'best local document chat',
      'obsidian ai plugins local',
      'self hosted rag framework',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorum's directory lists ${KR_TOTAL} local knowledge and retrieval tools in five kinds that need separate comparison: RAG frameworks, document chat apps, vector databases, notes integrations and local search.**`,
    quickAnswerTop: {
      en: {
        question: 'Which local RAG or document-chat tool should I use?',
        answer:
          'It depends on the kind of tool, so compare within one kind at a time. Pick by the constraint that matters most — working with local LLMs, Docker or self-hosting, an API, hybrid search, a visual builder, or which notes app you already use — and use the table below, which is generated from each tool\'s official documentation.',
        bullets: [
          `RAG frameworks: ${SEG['rag-frameworks']} tools compared on visual builder, local LLMs, agents, vector stores, Docker and API.`,
          `Document and PDF chat: ${SEG['document-chat']} tools compared on local LLMs, document formats, citations, desktop app, Docker and API.`,
          `Vector databases: ${SEG['vector-databases']} tools compared on hybrid search, metadata filtering, clustering, Docker and managed cloud.`,
          `Notes integrations: ${SEG['notes-integrations']} tools compared on which notes app, local LLMs, semantic search and chat with notes.`,
          `Local search and research: ${SEG['local-search']} tools compared on local LLMs, web search, your own files and citations.`,
          'A dash (—) means the project\'s documentation does not state it, not that the feature is missing.',
        ],
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Tools With No Update in 90 Days', anchor: 'quiet-projects' },
      { label: 'How PromptQuorum Compared', anchor: 'how-we-compared' },
      { label: 'Comparison Table', anchor: 'comparison-table' },
      { label: 'RAG Frameworks: What Differs', anchor: 'rag-differences' },
      { label: 'Document and PDF Chat: What Differs', anchor: 'doc-differences' },
      { label: 'Vector Databases: What Differs', anchor: 'vector-differences' },
      { label: 'Notes Integrations: What Differs', anchor: 'notes-differences' },
      { label: 'Local Search and Research: What Differs', anchor: 'search-differences' },
      { label: 'What the Table Does Not Cover: Retrieval Basics', anchor: 'beyond-table' },
      { label: 'Licenses: Read the File Before You Assume "Free"', anchor: 'licences' },
      { label: 'What This Comparison Cannot Tell You', anchor: 'limitations' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },

      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        callouts: [{ type: 'warning', text: `${QUIET_COUNT} tools in this table have had no recorded update in the 90 days before 23 December 2026 and may be unmaintained. Check each project before you rely on it; the tools, dates and sources are listed in the section "Tools With No Update in 90 Days".` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Tools that let a local model work with your own documents are five different kinds — RAG frameworks, document chat apps, vector databases, notes integrations and local search — so the ${KR_TOTAL} tools in the PromptQuorum directory are compared within each kind, using a table generated from the same tool data as each tool's own review.`,
          },
          {
            type: 'plain-terms',
            text: 'Some tools are building blocks for developers, some are ready-made apps for chatting with your files, some store the vectors that make search work, and some plug into a notes app you already use. Comparing a database with a notes plugin on the same features makes no sense, so this guide compares like with like.',
          },
        ],
        items: [
          `${KR_TOTAL} tools, five kinds: RAG frameworks and pipelines (${KR_RAG_FRAMEWORKS}), document and PDF chat apps (${KR_DOCUMENT_PDF_CHAT}), notes-app integrations (${KR_NOTES_INTEGRATIONS}), local search and research tools (${KR_LOCAL_SEARCH}) and vector databases (${KR_VECTOR_DATABASES}).`,
          `The table is generated from each tool's record, which is based on its official README or website; a dash means "not stated in the documentation", not "no".`,
          `According to GitHub, read on 23 December 2026, the Flowise and h2oGPT repositories are archived (read-only). ${QUIET_COUNT} tools in the table show no recorded update in the 90 days before that date and are listed in the next section with the date and source recorded for each.`,
          'Every tool name in the table links to its own PromptQuorum review, which is where installation steps and limits are covered.',
          `Among the vector databases, ${VEC.hybridSearch} of ${KR_VECTOR_DATABASES} document hybrid search and ${VEC.metadataFilter} of ${KR_VECTOR_DATABASES} document metadata filtering; among the RAG frameworks, ${RAGF.visualBuilder} document a visual builder and ${RAGF.localLlm} document local-LLM support.`,
          `Several tools, such as Onyx, Karakeep and Surf, belong to more than one kind and appear in each.`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: 'Tools With No Update in 90 Days',
        content: `PromptQuorum read the GitHub pages of the GitHub-hosted projects below on 23 December 2026. For these, each date is the later of the latest release and the latest push to any branch that GitHub shows; pushes by bots count. A project with no update since the date shown may be unmaintained, so check its repository before you rely on it. ${QUIET_COUNT} tools in the table have no recorded update in the 90 days before 23 December 2026. For tools hosted elsewhere, the date and source are those recorded in the PromptQuorum directory (store listing or changelog); PromptQuorum did not re-read them on that date.`,
        items: QUIET('en'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'How PromptQuorum Compared',
        content: [
          `Each tool's facts — price, license, platforms, hardware needs and category-specific attributes — are stored once, in that tool's directory record. The comparison table below is generated from those records, and the tool's own review draws on the same record, so both rest on one data source.`,
          `Category-specific attributes (for example local-LLM support or hybrid search) were read from each project's official README or website and follow the exact wording there. Where the documentation is silent, the table shows a dash rather than guessing; where a claim is qualified (roadmap only, an enterprise edition, a companion project, or a paid tier), the attribute is left out of the table and covered in the tool's review instead.`,
          'Only tools with their own PromptQuorum review are in the table. The comparison lists tools that run on your own hardware or that you self-host; it does not rank them, because the right one depends on your constraint.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparison Table',
        content: 'Choose a kind of tool below, then read across a row. Click a tool name to open its full PromptQuorum review.',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'RAG Frameworks: What Differs',
        items: [
          `**Visual builder.** ${WITH('rag-frameworks', 'visualBuilder', 'en')} document a visual or drag-and-drop workflow builder.`,
          `**Local LLMs.** ${WITH('rag-frameworks', 'localLlm', 'en')} document working with local LLMs.`,
          `**Agents.** ${WITH('rag-frameworks', 'agents', 'en')} document agent support.`,
          `**Several vector stores.** ${WITH('rag-frameworks', 'multiVector', 'en')} document integrations with several vector stores.`,
          `**Docker and self-hosting.** ${WITH('rag-frameworks', 'dockerDeploy', 'en')} document Docker or self-hosted deployment.`,
          `**API.** ${WITH('rag-frameworks', 'apiServer', 'en')} document an HTTP or REST API.`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: 'Document and PDF Chat: What Differs',
        items: [
          `**Local LLMs.** ${WITH('document-chat', 'localLlm', 'en')} document working with local LLMs.`,
          `**Document formats.** ${WITH('document-chat', 'multiFormat', 'en')} document several supported file formats.`,
          `**Citations.** ${WITH('document-chat', 'citations', 'en')} document citing sources in answers.`,
          `**Desktop app.** ${WITH('document-chat', 'desktopApp', 'en')} document an installable desktop app.`,
          `**Docker and self-hosting.** ${WITH('document-chat', 'dockerDeploy', 'en')} document Docker or self-hosted deployment.`,
          `**API.** ${WITH('document-chat', 'apiServer', 'en')} document an API.`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: 'Vector Databases: What Differs',
        items: [
          `**Hybrid search.** ${WITH('vector-databases', 'hybridSearch', 'en')} document hybrid keyword and vector search.`,
          `**Metadata filtering.** ${WITH('vector-databases', 'metadataFilter', 'en')} document filtering by metadata.`,
          `**Distributed deployment.** ${WITH('vector-databases', 'clustered', 'en')} document distributed or clustered deployment.`,
          `**Docker and self-hosting.** ${WITH('vector-databases', 'dockerDeploy', 'en')} document Docker or self-hosted deployment.`,
          `**Managed cloud.** ${WITH('vector-databases', 'managedCloud', 'en')} document a hosted cloud offering as well as self-hosting.`,
          '**License.** According to their license files, read on 23 December 2026, Chroma, Milvus and Qdrant are Apache-2.0; for Weaviate, source code outside the "wl" directory is BSD-3-Clause and code inside it is available only under a separate enterprise license.',
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: 'Notes Integrations: What Differs',
        items: [
          '**Which notes app.** [BMO Chatbot](/power-local-llm/bmo-chatbot-review), [Copilot for Obsidian](/power-local-llm/copilot-for-obsidian-review), [Smart Connections](/power-local-llm/smart-connections-review) and [Text Generator](/power-local-llm/text-generator-review) for Obsidian; [logseq-copilot](/power-local-llm/logseq-copilot-review) for Logseq; [Joplin AI](/power-local-llm/joplin-ai-agent-review) for Joplin; [Blinko](/power-local-llm/blinko-review), [SiYuan](/power-local-llm/siyuan-review) and [Surf](/power-local-llm/surf-review) are standalone notes apps with AI built in.',
          `**Local LLMs.** ${WITH('notes-integrations', 'localLlm', 'en')} document working with local LLMs.`,
          `**Semantic search.** ${WITH('notes-integrations', 'semanticSearch', 'en')} document semantic search over notes.`,
          `**Chat with your notes.** ${WITH('notes-integrations', 'chatNotes', 'en')} document chatting with your notes.`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: 'Local Search and Research: What Differs',
        items: [
          `**Local LLMs.** ${WITH('local-search', 'localLlm', 'en')} document working with local LLMs.`,
          `**Web search.** ${WITH('local-search', 'webSearch', 'en')} document searching the web.`,
          `**Your own files.** ${WITH('local-search', 'privateDocs', 'en')} document searching your own files or notes.`,
          `**Citations.** ${WITH('local-search', 'citations', 'en')} document citing sources.`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: 'What the Table Does Not Cover: Retrieval Basics',
        items: [
          '**Hybrid search and fusion.** According to their documentation, read on 23 December 2026, [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) combines a vector search with a keyword (BM25F) search, [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) describes fusing dense and sparse results with RRF or DBSF, and [Milvus](https://milvus.io/docs/multi-vector-search.md) describes multi-vector hybrid search with an RRF or weighted ranker. PromptQuorum did not compare their result quality.',
          '**Embedding model and language.** The embedding model is a separate choice from the tool. According to the [BAAI/bge-m3 model card](https://huggingface.co/BAAI/bge-m3), read on 23 December 2026, the model can support more than 100 working languages and lists the MIT license. PromptQuorum did not test retrieval quality in German, Japanese, Korean or any other language; check which embedding models a tool lets you use.',
          `**Chunking and document parsing.** How a tool parses files and splits them into chunks can change what is retrieved. According to the [RAGFlow README](https://github.com/infiniflow/ragflow), read on 23 December 2026, RAGFlow offers template-based chunking and a visualization of text chunking that allows human intervention. The table's "Document formats" attribute lists only the formats a project documents; PromptQuorum did not test parsing quality on scans or tables.`,
          '**Quality on your own documents.** The [Ragas README](https://github.com/explodinggradients/ragas), read on 23 December 2026, describes objective metrics and test-data generation for evaluating LLM applications. PromptQuorum has not run Ragas or any other evaluation on the listed tools. A small question set built from your own documents is one way to compare two candidates before you commit.',
          `**Network traffic.** "Local" describes where the model and the index run, not which connections a tool makes. Read each tool's documentation for model downloads, telemetry, hosted APIs and the network address its server listens on. PromptQuorum did not measure the network traffic of the listed tools.`,
        ],
      },
      licences: {
        id: 'licences',
        title: 'Licenses: Read the File Before You Assume "Free"',
        content: 'PromptQuorum read the LICENSE files of the four projects below on 23 December 2026. This is not legal advice; read the full file before you use a tool commercially.',
        items: [
          '**Dify.** According to its [LICENSE file](https://github.com/langgenius/dify/blob/main/LICENSE), Dify is licensed under "a modified version of the Apache License 2.0" with additional conditions. The file says a commercial license must be obtained if you operate a multi-tenant environment from the source code without written authorization from Dify, or if you remove or modify the logo or copyright information in the frontend (uses that do not involve the frontend are excluded).',
          '**FastGPT.** According to its [LICENSE file](https://github.com/labring/FastGPT/blob/main/LICENSE), FastGPT is licensed under the Apache License 2.0 with additional conditions: a commercial license from the producer is required if you operate a multi-tenant SaaS service similar to FastGPT from the source code without written authorization, or if you remove or modify the logo or copyright information in the FastGPT console.',
          '**Onyx.** According to its [LICENSE file](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE), content under the "ee" directories is licensed under the Onyx Enterprise License, and content outside those directories is available under the "MIT Expat" license.',
          '**Weaviate.** According to its [LICENSE file](https://github.com/weaviate/weaviate/blob/main/LICENSE), source code outside the "wl" directory is licensed under the BSD-3-Clause License, and code inside "wl" is available only under a separate enterprise license.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What This Comparison Cannot Tell You',
        items: [
          'It compares documented capabilities, not quality. It says nothing about how accurate the answers are, how fast indexing is, or how well a tool scales — PromptQuorum has not measured these for the listed tools.',
          'Dashes are gaps in the documentation PromptQuorum read, not negative findings. Some tools may support a feature their README does not mention.',
          `According to GitHub, read on 23 December 2026, the Flowise and h2oGPT repositories are archived (read-only), so they no longer accept changes. Check each tool's review before choosing it for a new project.`,
          `Tools change quickly. Each tool's review states the version it covers, and this guide is refreshed when a review is.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the difference between a RAG framework, a document chat app and a vector database?',
            a: 'A RAG framework is a developer toolkit for building retrieval-augmented pipelines. A document chat app is a ready-made application for asking questions about your files. A vector database stores the numeric embeddings that make similarity search work and is usually one component inside the other two. They do different jobs, so they are compared separately.',
          },
          {
            q: 'What does a dash in the comparison table mean?',
            a: 'It means the project\'s own documentation does not state that attribute. It does not mean the feature is missing; check the tool\'s review or its repository.',
          },
          {
            q: 'Why does a tool appear more than once?',
            a: 'Some tools do more than one job — for example a search tool that also plugs into a notes app — so they are listed under each kind they belong to, with the attributes that apply to that kind.',
          },
          {
            q: 'Do any of these tools have an affiliate link?',
            a: 'No. PromptQuorum has no affiliate relationship with any tool in this comparison at the time of writing, and no link here earns a commission.',
          },
          {
            q: 'How often is this comparison updated?',
            a: 'It is refreshed twice a year and whenever one of the listed tools\' reviews is updated, because the table is generated from the same data as those reviews.',
          },
          {
            q: 'Should I build my own RAG pipeline or use a packaged tool?',
            a: 'It depends on what you need to deliver. A document chat app is a ready-made application for asking questions about your files; a framework plus a vector database is one route when retrieval has to be built into your own product, and then you also take on parsing, evaluation and upkeep. PromptQuorum has not compared the cost or quality of custom pipelines with packaged tools, so test two candidates on your own documents before you commit.',
          },
          {
            q: 'Which of these tools document knowledge-graph or GraphRAG features?',
            a: 'According to their READMEs, read on 23 December 2026, [cognee](https://github.com/topoteretes/cognee) describes turning documents, code and conversations into a self-hosted knowledge graph, and [RAGFlow](https://github.com/infiniflow/ragflow) lists a "Knowledge Compilation" feature that generates structures including graphs. The RAGFlow README does not use the word GraphRAG. The [Kotaemon](/power-local-llm/kotaemon-review) README describes a GraphRAG indexing pipeline provided as an example and has a "Setup GraphRAG" section covering NanoGraphRAG and Microsoft GraphRAG. PromptQuorum found no dedicated GraphRAG project among the reviewed tools on that date, and the table does not compare graph features.',
          },
          {
            q: 'Do these tools work with German, Japanese or Korean documents?',
            a: `The table does not say, because it has no language attribute. Support depends mainly on the embedding model and the LLM you connect, not on the tool alone. According to the [BAAI/bge-m3 model card](https://huggingface.co/BAAI/bge-m3), read on 23 December 2026, that model can support more than 100 working languages; PromptQuorum did not test retrieval quality in German, Japanese, Korean or any other language. Check the tool's documentation for which embedding models it accepts.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Each tool\'s official README or website, listed in that tool\'s PromptQuorum review (linked from the comparison table).',
          '[PromptQuorum local AI app directory](/directory) — the record each row of the table is generated from.',
          'GitHub repository pages of the listed GitHub-hosted projects, read on 23 December 2026.',
          'LICENSE files of [Dify](https://github.com/langgenius/dify/blob/main/LICENSE), [FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE), [Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) and [Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE), read on 23 December 2026.',
          'Documentation on hybrid search from [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) and [Milvus](https://milvus.io/docs/multi-vector-search.md), read on 23 December 2026.',
          'Model card of [BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) and READMEs of [RAGFlow](https://github.com/infiniflow/ragflow), [cognee](https://github.com/topoteretes/cognee) and [Ragas](https://github.com/explodinggradients/ragas), read on 23 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          `[Local Software Directory](/directory) — browse all ${TOTAL_APP_COUNT} local AI apps and filter by category.`,
          '[Local Inference Engines, Runtimes & Gateways Compared](/power-local-llm/local-llm-run-serve-compared) — the same comparison for the tools that run the models.',
          '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared) — the same comparison for image generation and vision models.',
          '[Best Local RAG Tools](/local-llms/best-local-rag-tools) — Open WebUI, AnythingLLM, LlamaIndex, LangChain and vector databases in one guide.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — a head-to-head comparison of three document chat tools.',
          '[Local AI Search Apps Compared: Kinds, Platforms and Licences](/power-local-llm/local-ai-search-apps-compared) — a closer comparison of the apps that search your files, notes and the web.',
          '[Local AI Notes Apps Compared: Kinds, Storage and Platforms](/power-local-llm/local-ai-notes-apps-compared) — a closer comparison of the notes apps and plugins that use local AI.',
          '[Best Local AI Search Apps: 8 Picks for Files, Notes and the Web](/power-local-llm/best-local-ai-search-apps) — a list of picks for searching files, notes and the web.',
          '[Best Local AI Notes Apps and Plugins: 8 Picks for Obsidian and More](/power-local-llm/best-local-ai-notes-apps) — a list of picks for notes apps and plugins, including Obsidian.',
          '[Local AI Apps With Built-In RAG: Chat With Your Files](/power-local-llm/local-ai-app-with-built-in-rag) — apps with built-in RAG for chatting with your own files.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Local Knowledge & Retrieval Tools Compared (2026): RAG, Document Chat, Vector Databases, Notes and Search',
      description:
        `Compare ${KR_TOTAL} local knowledge and retrieval tools side by side: RAG frameworks, document chat, vector databases, notes integrations and search, from official documentation.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'en',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Developers and self-hosters choosing local RAG and retrieval tools' },
      about: [
        { '@type': 'Thing', name: 'Retrieval-augmented generation' },
        { '@type': 'Thing', name: 'Vector databases' },
        { '@type': 'Thing', name: 'Document chat' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Local Knowledge & Retrieval Tools Compared (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Lokale Wissens- und Retrieval-Tools im Vergleich (2026): RAG, Dokumenten-Chat, Vektordatenbanken, Notizen und Suche',
    seoTitle: 'Lokale RAG-, Dokumenten-Chat- & Vektor-DB-Tools 2026',
    intro:
      `Tools, mit denen ein lokales Modell mit den eigenen Dokumenten arbeitet, lassen sich in fünf verschiedene Arten einteilen — RAG-Frameworks und -Pipelines, Dokumenten- und PDF-Chat-Apps, Vektordatenbanken, Notiz-App-Integrationen sowie lokale Such- und Recherche-Tools — und keine einzelne Funktionsliste vergleicht sie fair. Dieser Leitfaden vergleicht ${KR_TOTAL} kostenlose, Freemium- und kostenpflichtige Tools, jeweils innerhalb einer Art, anhand einer Vergleichstabelle, die aus denselben Daten erzeugt wird wie die jeweilige PromptQuorum-Rezension des Tools — Tabelle und Rezensionen beruhen also auf einer gemeinsamen Datenquelle.`,
    metaDescription:
      `${KR_TOTAL} lokale RAG-Frameworks, Dokumenten-Chat-Apps, Vektordatenbanken, Notiz-Plugins und Suchtools nach Art verglichen: Lizenzen, Docker, API, lokale LLMs.`,
    twitterDescription:
      'Lokale RAG-Frameworks, Dokumenten-Chat-Apps, Vektordatenbanken, Notiz-Plugins und Suchtools nach Art verglichen — lokale LLMs, Docker, API, Hybridsuche — aus der offiziellen Dokumentation.',
    audience:
      'Entwickler, Self-Hoster und datenschutzbewusste Nutzer, die Tools für Retrieval-Augmented Generation, Dokumenten-Chat, Vektorsuche oder KI-Notizen lokal auswählen und die Unterschiede je Tool-Art sehen möchten statt einer einzigen gemischten Liste.',
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'lokale RAG-Tools im Vergleich',
    targetKeywords: [
      'lokale rag tools vergleich',
      'lokal mit pdf chatten',
      'chroma vs qdrant vs weaviate',
      'beste lokale dokumenten-chat-apps',
      'obsidian ki plugins lokal',
      'self-hosted rag framework',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**Im PromptQuorum-Verzeichnis gibt es ${KR_TOTAL} lokale Wissens- und Retrieval-Tools in fünf Arten, die getrennt verglichen werden müssen: RAG-Frameworks, Dokumenten-Chat-Apps, Vektordatenbanken, Notiz-Integrationen und lokale Suche. Die Tabelle unten vergleicht die Tools je Art.**`,
    quickAnswerTop: {
      en: {
        question: 'Welches lokale RAG- oder Dokumenten-Chat-Tool sollte ich verwenden?',
        answer:
          'Das hängt von der Art des Tools ab, vergleichen Sie also jeweils innerhalb einer Art. Wählen Sie nach der Anforderung, die Ihnen am wichtigsten ist — Arbeit mit lokalen LLMs, Docker oder Self-Hosting, eine API, Hybridsuche, ein visueller Builder oder die Notiz-App, die Sie ohnehin nutzen — und verwenden Sie die Tabelle unten, die aus der offiziellen Dokumentation der einzelnen Tools erzeugt wird.',
        bullets: [
          `RAG-Frameworks: ${SEG['rag-frameworks']} Tools verglichen nach visuellem Builder, lokalen LLMs, Agenten, Vektorspeichern, Docker und API.`,
          `Dokumenten- und PDF-Chat: ${SEG['document-chat']} Tools verglichen nach lokalen LLMs, Dokumentformaten, Quellenangaben, Desktop-App, Docker und API.`,
          `Vektordatenbanken: ${SEG['vector-databases']} Tools verglichen nach Hybridsuche, Metadatenfilterung, Clustering, Docker und verwalteter Cloud.`,
          `Notiz-Integrationen: ${SEG['notes-integrations']} Tools verglichen nach Notiz-App, lokalen LLMs, semantischer Suche und Chat mit Notizen.`,
          `Lokale Suche und Recherche: ${SEG['local-search']} Tools verglichen nach lokalen LLMs, Websuche, eigenen Dateien und Quellenangaben.`,
          'Ein Strich (—) bedeutet, dass die Dokumentation des Projekts die Angabe nicht nennt — nicht, dass die Funktion fehlt.',
        ],
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Tools ohne Update seit 90 Tagen', anchor: 'quiet-projects' },
      { label: 'So hat PromptQuorum verglichen', anchor: 'how-we-compared' },
      { label: 'Vergleichstabelle', anchor: 'comparison-table' },
      { label: 'RAG-Frameworks: Die Unterschiede', anchor: 'rag-differences' },
      { label: 'Dokumenten- und PDF-Chat: Die Unterschiede', anchor: 'doc-differences' },
      { label: 'Vektordatenbanken: Die Unterschiede', anchor: 'vector-differences' },
      { label: 'Notiz-Integrationen: Die Unterschiede', anchor: 'notes-differences' },
      { label: 'Lokale Suche und Recherche: Die Unterschiede', anchor: 'search-differences' },
      { label: 'Was die Tabelle nicht abdeckt: Retrieval-Grundlagen', anchor: 'beyond-table' },
      { label: 'Lizenzen: Datei lesen, bevor Sie „kostenlos“ annehmen', anchor: 'licences' },
      { label: 'Was dieser Vergleich nicht leisten kann', anchor: 'limitations' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },

      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        callouts: [{ type: 'warning', text: `${QUIET_COUNT} Tools dieser Tabelle haben in den 90 Tagen vor dem 23. Dezember 2026 kein erfasstes Update und werden möglicherweise nicht mehr gepflegt. Prüfen Sie jedes Projekt, bevor Sie sich darauf verlassen; Tools, Daten und Quellen stehen im Abschnitt „Tools ohne Update seit 90 Tagen“.` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Tools, mit denen ein lokales Modell mit den eigenen Dokumenten arbeitet, sind fünf verschiedene Arten — RAG-Frameworks, Dokumenten-Chat-Apps, Vektordatenbanken, Notiz-Integrationen und lokale Suche —, weshalb die ${KR_TOTAL} Tools im PromptQuorum-Verzeichnis jeweils innerhalb ihrer Art verglichen werden, anhand einer Tabelle, die aus denselben Tooldaten erzeugt wird wie die jeweilige Rezension des Tools.`,
          },
          {
            type: 'plain-terms',
            text: 'Manche Tools sind Bausteine für Entwickler, manche sind fertige Apps zum Chatten mit den eigenen Dateien, manche speichern die Vektoren, die die Suche möglich machen, und manche binden sich in eine Notiz-App ein, die Sie schon nutzen. Eine Datenbank und ein Notiz-Plugin anhand derselben Funktionen zu vergleichen ergibt keinen Sinn, deshalb vergleicht dieser Leitfaden Gleiches mit Gleichem.',
          },
        ],
        items: [
          `${KR_TOTAL} Tools, fünf Arten: RAG-Frameworks und -Pipelines (${KR_RAG_FRAMEWORKS}), Dokumenten- und PDF-Chat-Apps (${KR_DOCUMENT_PDF_CHAT}), Notiz-App-Integrationen (${KR_NOTES_INTEGRATIONS}), lokale Such- und Recherche-Tools (${KR_LOCAL_SEARCH}) und Vektordatenbanken (${KR_VECTOR_DATABASES}).`,
          'Die Tabelle wird aus dem Datensatz jedes Tools erzeugt, der auf dessen offizieller README oder Website beruht; ein Strich bedeutet „in der Dokumentation nicht genannt“, nicht „nein“.',
          `Laut GitHub (gelesen am 23. Dezember 2026) sind die Repositories von Flowise und h2oGPT archiviert (nur lesbar). ${QUIET_COUNT} Tools der Tabelle zeigen in den 90 Tagen vor diesem Datum kein erfasstes Update und stehen mit Datum und Quelle im nächsten Abschnitt.`,
          'Jeder Toolname in der Tabelle verlinkt auf die eigene PromptQuorum-Rezension, in der Installationsschritte und Grenzen behandelt werden.',
          `Unter den Vektordatenbanken dokumentieren ${VEC.hybridSearch} von ${KR_VECTOR_DATABASES} die Hybridsuche und ${VEC.metadataFilter} von ${KR_VECTOR_DATABASES} die Metadatenfilterung; unter den RAG-Frameworks dokumentieren ${RAGF.visualBuilder} einen visuellen Builder und ${RAGF.localLlm} die Unterstützung lokaler LLMs.`,
          `Mehrere Tools, etwa Onyx, Karakeep und Surf, gehören zu mehr als einer Art und erscheinen in jeder davon.`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: 'Tools ohne Update seit 90 Tagen',
        content: `PromptQuorum hat die GitHub-Seiten der unten aufgeführten, auf GitHub gehosteten Projekte am 23. Dezember 2026 gelesen. Bei ihnen ist das Datum jeweils das spätere von jüngster Veröffentlichung und jüngstem Push auf einen beliebigen Branch laut GitHub; Pushes von Bots zählen mit. Ein Projekt ohne Update seit dem genannten Datum wird möglicherweise nicht mehr gepflegt; prüfen Sie das Repository, bevor Sie sich darauf verlassen. ${QUIET_COUNT} Tools der Tabelle haben in den 90 Tagen vor dem 23. Dezember 2026 kein erfasstes Update. Bei anderweitig gehosteten Tools sind Datum und Quelle die im PromptQuorum-Verzeichnis erfassten (Store-Eintrag oder Changelog); PromptQuorum hat sie an diesem Datum nicht erneut gelesen.`,
        items: QUIET('de'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'So hat PromptQuorum verglichen',
        content: [
          'Die Fakten jedes Tools — Preis, Lizenz, Plattformen, Hardwareanforderungen und kategoriespezifische Merkmale — sind einmal im Verzeichnis-Datensatz des Tools gespeichert. Die Vergleichstabelle unten wird aus diesen Datensätzen erzeugt, und die Rezension des Tools stützt sich auf denselben Datensatz; beide beruhen also auf einer gemeinsamen Datenquelle.',
          'Kategoriespezifische Merkmale (zum Beispiel Unterstützung lokaler LLMs oder Hybridsuche) wurden der offiziellen README oder Website des jeweiligen Projekts entnommen und folgen dem dortigen Wortlaut. Wo die Dokumentation schweigt, zeigt die Tabelle einen Strich statt zu raten; wo eine Aussage eingeschränkt ist (nur Roadmap, eine Enterprise-Edition, ein Begleitprojekt oder eine kostenpflichtige Stufe), wird das Merkmal aus der Tabelle weggelassen und stattdessen in der Rezension des Tools behandelt.',
          'In der Tabelle stehen nur Tools mit eigener PromptQuorum-Rezension. Der Vergleich listet Tools, die auf der eigenen Hardware laufen oder selbst gehostet werden können; er bildet keine Rangfolge, weil das passende Tool von Ihrer Anforderung abhängt.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle',
        content: 'Wählen Sie unten eine Tool-Art und lesen Sie dann quer durch eine Zeile. Klicken Sie auf einen Toolnamen, um den vollständigen PromptQuorum-Rezension zu öffnen.',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'RAG-Frameworks: Die Unterschiede',
        items: [
          `**Visueller Builder.** ${WITH('rag-frameworks', 'visualBuilder', 'de')} dokumentieren einen visuellen oder Drag-and-drop-Workflow-Builder.`,
          `**Lokale LLMs.** ${WITH('rag-frameworks', 'localLlm', 'de')} dokumentieren die Arbeit mit lokalen LLMs.`,
          `**Agenten.** ${WITH('rag-frameworks', 'agents', 'de')} dokumentieren Agenten-Unterstützung.`,
          `**Mehrere Vektorspeicher.** ${WITH('rag-frameworks', 'multiVector', 'de')} dokumentieren Integrationen mit mehreren Vektorspeichern.`,
          `**Docker und Self-Hosting.** ${WITH('rag-frameworks', 'dockerDeploy', 'de')} dokumentieren die Bereitstellung per Docker oder Self-Hosting.`,
          `**API.** ${WITH('rag-frameworks', 'apiServer', 'de')} dokumentieren eine HTTP- oder REST-API.`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: 'Dokumenten- und PDF-Chat: Die Unterschiede',
        items: [
          `**Lokale LLMs.** ${WITH('document-chat', 'localLlm', 'de')} dokumentieren die Arbeit mit lokalen LLMs.`,
          `**Dokumentformate.** ${WITH('document-chat', 'multiFormat', 'de')} dokumentieren mehrere unterstützte Dateiformate.`,
          `**Quellenangaben.** ${WITH('document-chat', 'citations', 'de')} dokumentieren Quellenangaben in den Antworten.`,
          `**Desktop-App.** ${WITH('document-chat', 'desktopApp', 'de')} dokumentieren eine installierbare Desktop-App.`,
          `**Docker und Self-Hosting.** ${WITH('document-chat', 'dockerDeploy', 'de')} dokumentieren die Bereitstellung per Docker oder Self-Hosting.`,
          `**API.** ${WITH('document-chat', 'apiServer', 'de')} dokumentieren eine API.`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: 'Vektordatenbanken: Die Unterschiede',
        items: [
          `**Hybridsuche.** ${WITH('vector-databases', 'hybridSearch', 'de')} dokumentieren die hybride Schlüsselwort- und Vektorsuche.`,
          `**Metadatenfilterung.** ${WITH('vector-databases', 'metadataFilter', 'de')} dokumentieren das Filtern nach Metadaten.`,
          `**Verteilter Betrieb.** ${WITH('vector-databases', 'clustered', 'de')} dokumentieren verteilte oder geclusterte Bereitstellung.`,
          `**Docker und Self-Hosting.** ${WITH('vector-databases', 'dockerDeploy', 'de')} dokumentieren die Bereitstellung per Docker oder Self-Hosting.`,
          `**Verwaltete Cloud.** ${WITH('vector-databases', 'managedCloud', 'de')} dokumentieren neben dem Self-Hosting ein gehostetes Cloud-Angebot.`,
          '**Lizenz.** Laut den Lizenzdateien (gelesen am 23. Dezember 2026) stehen Chroma, Milvus und Qdrant unter Apache-2.0; bei Weaviate steht Quellcode außerhalb des Verzeichnisses „wl“ unter BSD-3-Clause, Code innerhalb davon nur unter einer gesonderten Enterprise-Lizenz.',
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: 'Notiz-Integrationen: Die Unterschiede',
        items: [
          '**Welche Notiz-App.** [BMO Chatbot](/de/power-local-llm/bmo-chatbot-review), [Copilot for Obsidian](/de/power-local-llm/copilot-for-obsidian-review), [Smart Connections](/de/power-local-llm/smart-connections-review) und [Text Generator](/de/power-local-llm/text-generator-review) für Obsidian; [logseq-copilot](/de/power-local-llm/logseq-copilot-review) für Logseq; [Joplin AI](/de/power-local-llm/joplin-ai-agent-review) für Joplin; [Blinko](/de/power-local-llm/blinko-review), [SiYuan](/de/power-local-llm/siyuan-review) und [Surf](/de/power-local-llm/surf-review) sind eigenständige Notiz-Apps mit integrierter KI.',
          `**Lokale LLMs.** ${WITH('notes-integrations', 'localLlm', 'de')} dokumentieren die Arbeit mit lokalen LLMs.`,
          `**Semantische Suche.** ${WITH('notes-integrations', 'semanticSearch', 'de')} dokumentieren semantische Suche über Notizen.`,
          `**Chat mit den eigenen Notizen.** ${WITH('notes-integrations', 'chatNotes', 'de')} dokumentieren das Chatten mit den eigenen Notizen.`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: 'Lokale Suche und Recherche: Die Unterschiede',
        items: [
          `**Lokale LLMs.** ${WITH('local-search', 'localLlm', 'de')} dokumentieren die Arbeit mit lokalen LLMs.`,
          `**Websuche.** ${WITH('local-search', 'webSearch', 'de')} dokumentieren die Suche im Web.`,
          `**Eigene Dateien.** ${WITH('local-search', 'privateDocs', 'de')} dokumentieren die Suche in den eigenen Dateien oder Notizen.`,
          `**Quellenangaben.** ${WITH('local-search', 'citations', 'de')} dokumentieren Quellenangaben.`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: 'Was die Tabelle nicht abdeckt: Retrieval-Grundlagen',
        items: [
          '**Hybridsuche und Fusion.** Laut ihrer Dokumentation (gelesen am 23. Dezember 2026) kombiniert [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) eine Vektorsuche mit einer Schlüsselwortsuche (BM25F), beschreibt [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) das Zusammenführen dichter und spärlicher Ergebnisse mit RRF oder DBSF und beschreibt [Milvus](https://milvus.io/docs/multi-vector-search.md) eine Multi-Vektor-Hybridsuche mit einem RRF- oder gewichteten Ranker. PromptQuorum hat die Ergebnisqualität nicht verglichen.',
          '**Embedding-Modell und Sprache.** Das Embedding-Modell ist eine eigene Entscheidung neben dem Tool. Laut der [Modellkarte von BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (gelesen am 23. Dezember 2026) kann das Modell mehr als 100 Arbeitssprachen unterstützen und nennt die MIT-Lizenz. PromptQuorum hat die Retrieval-Qualität weder auf Deutsch, Japanisch oder Koreanisch noch in einer anderen Sprache getestet; prüfen Sie, welche Embedding-Modelle ein Tool zulässt.',
          '**Chunking und Dokumentenanalyse.** Wie ein Tool Dateien analysiert und in Chunks teilt, kann verändern, was abgerufen wird. Laut der [RAGFlow-README](https://github.com/infiniflow/ragflow) (gelesen am 23. Dezember 2026) bietet RAGFlow vorlagenbasiertes Chunking und eine Visualisierung des Text-Chunkings, die menschliche Eingriffe erlaubt. Das Merkmal „Dokumentformate“ der Tabelle nennt nur die Formate, die ein Projekt dokumentiert; PromptQuorum hat die Analysequalität bei Scans oder Tabellen nicht getestet.',
          '**Qualität an den eigenen Dokumenten.** Die [Ragas-README](https://github.com/explodinggradients/ragas) (gelesen am 23. Dezember 2026) beschreibt objektive Metriken und die Erzeugung von Testdaten zur Bewertung von LLM-Anwendungen. PromptQuorum hat Ragas oder eine andere Bewertung für die aufgeführten Tools nicht ausgeführt. Ein kleiner Fragensatz aus Ihren eigenen Dokumenten ist eine Möglichkeit, zwei Kandidaten zu vergleichen, bevor Sie sich festlegen.',
          '**Netzwerkverkehr.** „Lokal“ beschreibt, wo Modell und Index laufen, nicht, welche Verbindungen ein Tool aufbaut. Lesen Sie in der Dokumentation jedes Tools nach Modell-Downloads, Telemetrie, gehosteten APIs und der Netzwerkadresse, auf der sein Server lauscht. PromptQuorum hat den Netzwerkverkehr der aufgeführten Tools nicht gemessen.',
        ],
      },
      licences: {
        id: 'licences',
        title: 'Lizenzen: Datei lesen, bevor Sie „kostenlos“ annehmen',
        content: 'PromptQuorum hat die LICENSE-Dateien der vier folgenden Projekte am 23. Dezember 2026 gelesen. Das ist keine Rechtsberatung; lesen Sie die vollständige Datei, bevor Sie ein Tool geschäftlich einsetzen.',
        items: [
          '**Dify.** Laut der [LICENSE-Datei](https://github.com/langgenius/dify/blob/main/LICENSE) steht Dify unter „a modified version of the Apache License 2.0“ mit zusätzlichen Bedingungen. Danach ist eine kommerzielle Lizenz nötig, wenn Sie ohne schriftliche Genehmigung von Dify aus dem Quellcode eine Multi-Tenant-Umgebung betreiben oder das Logo bzw. die Urheberrechtsangaben im Frontend entfernen oder ändern (Nutzungen ohne Frontend nimmt die Datei aus).',
          '**FastGPT.** Laut der [LICENSE-Datei](https://github.com/labring/FastGPT/blob/main/LICENSE) steht FastGPT unter der Apache License 2.0 mit zusätzlichen Bedingungen: Eine kommerzielle Lizenz des Herstellers ist nötig, wenn Sie ohne schriftliche Genehmigung aus dem Quellcode einen Multi-Tenant-SaaS-Dienst betreiben, der FastGPT ähnelt, oder das Logo bzw. die Urheberrechtsangaben in der FastGPT-Konsole entfernen oder ändern.',
          '**Onyx.** Laut der [LICENSE-Datei](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) steht der Inhalt der „ee“-Verzeichnisse unter der Onyx Enterprise License; der Inhalt außerhalb dieser Verzeichnisse ist unter der „MIT Expat“-Lizenz verfügbar.',
          '**Weaviate.** Laut der [LICENSE-Datei](https://github.com/weaviate/weaviate/blob/main/LICENSE) steht Quellcode außerhalb des Verzeichnisses „wl“ unter der BSD-3-Clause-Lizenz; Code innerhalb von „wl“ ist nur unter einer gesonderten Enterprise-Lizenz erhältlich.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Was dieser Vergleich nicht leisten kann',
        items: [
          'Er vergleicht dokumentierte Fähigkeiten, nicht Qualität. Er sagt nichts darüber aus, wie genau die Antworten sind, wie schnell die Indexierung ist oder wie gut ein Tool skaliert — PromptQuorum hat dies für die aufgeführten Tools nicht gemessen.',
          'Striche sind Lücken in der Dokumentation, die PromptQuorum gelesen hat, keine negativen Befunde. Manche Tools unterstützen möglicherweise eine Funktion, die ihre README nicht erwähnt.',
          'Laut GitHub (gelesen am 23. Dezember 2026) sind die Repositories von Flowise und h2oGPT archiviert (nur lesbar) und nehmen daher keine Änderungen mehr an. Prüfen Sie die Rezension des jeweiligen Tools, bevor Sie es für ein neues Projekt wählen.',
          'Tools ändern sich schnell. Die Rezension jedes Tools nennt die Version, auf die sie sich bezieht, und dieser Leitfaden wird aktualisiert, wenn eine Rezension aktualisiert wird.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist der Unterschied zwischen einem RAG-Framework, einer Dokumenten-Chat-App und einer Vektordatenbank?',
            a: 'Ein RAG-Framework ist ein Entwickler-Toolkit zum Bau von Retrieval-Augmented-Pipelines. Eine Dokumenten-Chat-App ist eine fertige Anwendung, mit der Sie Fragen zu Ihren Dateien stellen. Eine Vektordatenbank speichert die numerischen Embeddings, die die Ähnlichkeitssuche ermöglichen, und ist meist eine Komponente innerhalb der beiden anderen. Sie erfüllen unterschiedliche Aufgaben und werden daher getrennt verglichen.',
          },
          {
            q: 'Was bedeutet ein Strich in der Vergleichstabelle?',
            a: 'Er bedeutet, dass die eigene Dokumentation des Projekts diese Angabe nicht nennt. Er bedeutet nicht, dass die Funktion fehlt; prüfen Sie die Rezension des Tools oder dessen Repository.',
          },
          {
            q: 'Warum erscheint ein Tool mehrfach?',
            a: 'Manche Tools erfüllen mehr als eine Aufgabe — zum Beispiel ein Suchtool, das sich auch in eine Notiz-App einbindet —, daher werden sie unter jeder Art aufgeführt, zu der sie gehören, mit den Merkmalen, die für diese Art gelten.',
          },
          {
            q: 'Haben diese Tools einen Affiliate-Link?',
            a: 'Nein. PromptQuorum hat zum Zeitpunkt des Schreibens keine Affiliate-Beziehung zu einem Tool in diesem Vergleich, und kein Link hier bringt eine Provision.',
          },
          {
            q: 'Wie oft wird dieser Vergleich aktualisiert?',
            a: 'Er wird zweimal im Jahr aktualisiert sowie immer dann, wenn die Rezension eines der aufgeführten Tools aktualisiert wird, weil die Tabelle aus denselben Daten wie diese Rezensionen erzeugt wird.',
          },
          {
            q: 'Sollte ich eine eigene RAG-Pipeline bauen oder ein fertiges Tool nutzen?',
            a: 'Das hängt davon ab, was Sie liefern müssen. Eine Dokumenten-Chat-App ist eine fertige Anwendung, mit der Sie Fragen zu Ihren Dateien stellen; ein Framework plus Vektordatenbank ist ein Weg, wenn Retrieval in Ihr eigenes Produkt eingebaut werden muss — dann übernehmen Sie auch Parsing, Bewertung und Pflege. PromptQuorum hat Kosten oder Qualität eigener Pipelines nicht mit fertigen Tools verglichen; testen Sie daher zwei Kandidaten an Ihren eigenen Dokumenten, bevor Sie sich festlegen.',
          },
          {
            q: 'Welche dieser Tools dokumentieren Wissensgraphen oder GraphRAG?',
            a: 'Laut ihren READMEs (gelesen am 23. Dezember 2026) beschreibt [cognee](https://github.com/topoteretes/cognee), wie aus Dokumenten, Code und Gesprächen ein selbst gehosteter Wissensgraph entsteht, und [RAGFlow](https://github.com/infiniflow/ragflow) nennt eine Funktion „Knowledge Compilation“, die unter anderem Graphen erzeugt. Die RAGFlow-README verwendet das Wort GraphRAG nicht. Die README von [Kotaemon](/de/power-local-llm/kotaemon-review) beschreibt eine GraphRAG-Indexierungspipeline als Beispiel und enthält einen Abschnitt „Setup GraphRAG“ zu NanoGraphRAG und Microsoft GraphRAG. PromptQuorum hat an diesem Datum kein eigenständiges GraphRAG-Projekt unter den rezensierten Tools gefunden; die Tabelle vergleicht keine Graph-Funktionen.',
          },
          {
            q: 'Funktionieren diese Tools mit deutschen Dokumenten?',
            a: 'Die Tabelle gibt das nicht an, weil sie kein Sprachmerkmal enthält. Die Unterstützung hängt vor allem vom Embedding-Modell und vom angebundenen LLM ab, nicht allein vom Tool. Laut der [Modellkarte von BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (gelesen am 23. Dezember 2026) kann das Modell mehr als 100 Arbeitssprachen unterstützen; PromptQuorum hat die Retrieval-Qualität weder auf Deutsch noch in einer anderen Sprache getestet. Prüfen Sie in der Dokumentation des Tools, welche Embedding-Modelle es zulässt.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Die offizielle README oder Website jedes Tools, aufgeführt in der PromptQuorum-Rezension des jeweiligen Tools (verlinkt aus der Vergleichstabelle).',
          '[PromptQuorum-Verzeichnis für lokale KI-Apps](/de/directory) — der Datensatz, aus dem jede Zeile der Tabelle erzeugt wird.',
          'GitHub-Repository-Seiten der aufgeführten, auf GitHub gehosteten Projekte, gelesen am 23. Dezember 2026.',
          'LICENSE-Dateien von [Dify](https://github.com/langgenius/dify/blob/main/LICENSE), [FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE), [Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) und [Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE), gelesen am 23. Dezember 2026.',
          'Dokumentation zur Hybridsuche von [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) und [Milvus](https://milvus.io/docs/multi-vector-search.md), gelesen am 23. Dezember 2026.',
          'Modellkarte von [BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) sowie READMEs von [RAGFlow](https://github.com/infiniflow/ragflow), [cognee](https://github.com/topoteretes/cognee) und [Ragas](https://github.com/explodinggradients/ragas), gelesen am 23. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          `[Verzeichnis lokaler Software](/de/directory) — alle ${TOTAL_APP_COUNT} lokalen KI-Apps durchsuchen und nach Kategorie filtern.`,
          '[Lokale Inferenz-Engines, Runtimes & Gateways im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — derselbe Vergleich für die Tools, die die Modelle ausführen.',
          '[Lokale Bild-, Video- & Vision-Tools im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — derselbe Vergleich für Bildgenerierung und Vision-Modelle.',
          '[Beste lokale RAG-Tools](/de/local-llms/best-local-rag-tools) — Open WebUI, AnythingLLM, LlamaIndex, LangChain und Vektordatenbanken in einem Leitfaden.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — ein direkter Vergleich von drei Dokumenten-Chat-Tools.',
          '[Lokale KI-Suchapps im Vergleich: Arten, Plattformen und Lizenzen](/de/power-local-llm/local-ai-search-apps-compared) — ein genauerer Vergleich der Apps, die Dateien, Notizen und das Web durchsuchen.',
          '[Lokale KI-Notiz-Apps im Vergleich: Arten, Speicherung und Plattformen](/de/power-local-llm/local-ai-notes-apps-compared) — ein genauerer Vergleich der Notiz-Apps, die lokale KI nutzen.',
          '[Beste lokale KI-Suchapps: 8 Empfehlungen für Dateien, Notizen und das Web](/de/power-local-llm/best-local-ai-search-apps) — eine Liste mit Empfehlungen zum Durchsuchen von Dateien, Notizen und dem Web.',
          '[Beste lokale KI-Notiz-Apps und Plugins: 8 Empfehlungen für Obsidian und mehr](/de/power-local-llm/best-local-ai-notes-apps) — eine Liste mit Empfehlungen für Notiz-Apps und Plugins, auch für Obsidian.',
          '[Lokale KI-Apps mit integriertem RAG: Chat mit Ihren Dateien](/de/power-local-llm/local-ai-app-with-built-in-rag) — Apps mit integriertem RAG zum Chatten mit den eigenen Dateien.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Lokale Wissens- und Retrieval-Tools im Vergleich (2026): RAG, Dokumenten-Chat, Vektordatenbanken, Notizen und Suche',
      description:
        `${KR_TOTAL} lokale Wissens- und Retrieval-Tools im direkten Vergleich: RAG-Frameworks, Dokumenten-Chat, Vektordatenbanken, Notiz-Integrationen und Suche, aus der offiziellen Dokumentation.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'de',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Entwickler und Self-Hoster, die lokale RAG- und Retrieval-Tools auswählen' },
      about: [
        { '@type': 'Thing', name: 'Retrieval-Augmented Generation' },
        { '@type': 'Thing', name: 'Vektordatenbanken' },
        { '@type': 'Thing', name: 'Dokumenten-Chat' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Lokale Wissens- und Retrieval-Tools im Vergleich (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Outils locaux de connaissance et de recherche comparés (2026) : RAG, chat avec documents, bases vectorielles, notes et recherche',
    seoTitle: 'RAG local, chat de documents et bases vectorielles 2026',
    intro:
      `Les outils qui permettent à un modèle local de travailler avec vos propres documents se répartissent en cinq types différents — frameworks et pipelines RAG, applications de chat avec documents et PDF, bases de données vectorielles, intégrations aux applications de notes, et outils de recherche locale — et aucune liste de fonctionnalités unique ne permet de les comparer équitablement. Ce guide compare ${KR_TOTAL} outils gratuits, freemium et payants, un type à la fois, à l'aide d'un tableau comparatif généré à partir des mêmes données que l'avis PromptQuorum de chaque outil : le tableau et les avis reposent donc sur une même source de données.`,
    metaDescription:
      `Comparez ${KR_TOTAL} frameworks RAG, chats avec documents, bases vectorielles, plugins de notes et outils de recherche locaux : licences, Docker, API, LLM locaux.`,
    twitterDescription:
      'Frameworks RAG locaux, applications de chat de documents, bases vectorielles, plugins de notes et outils de recherche comparés par type — LLM locaux, Docker, API, recherche hybride — d\'après la documentation officielle.',
    audience:
      'Développeurs, auto-hébergeurs et utilisateurs soucieux de la confidentialité qui choisissent des outils pour exécuter en local la génération augmentée par récupération, le chat avec documents, la recherche vectorielle ou des notes assistées par IA, et qui veulent voir les différences type d\'outil par type d\'outil, et non dans une liste unique mélangée.',
    readTime: '11 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'comparatif outils RAG locaux',
    targetKeywords: [
      'comparatif rag local',
      'discuter avec un pdf en local',
      'chroma vs qdrant vs weaviate',
      'meilleur chat de documents local',
      'plugins ia obsidian locaux',
      'framework rag auto-hébergé',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**L'annuaire PromptQuorum recense ${KR_TOTAL} outils locaux de connaissance et de recherche en cinq types à comparer séparément : frameworks RAG, chat avec documents, bases vectorielles, intégrations de notes et recherche locale.**`,
    quickAnswerTop: {
      en: {
        question: 'Quel outil de RAG local ou de chat avec documents dois-je utiliser ?',
        answer:
          'Cela dépend du type d\'outil : comparez donc un seul type à la fois. Choisissez selon la contrainte qui compte le plus — fonctionner avec des LLM locaux, Docker ou l\'auto-hébergement, une API, la recherche hybride, un constructeur visuel, ou l\'application de notes que vous utilisez déjà — et appuyez-vous sur le tableau ci-dessous, généré à partir de la documentation officielle de chaque outil.',
        bullets: [
          `Frameworks RAG : ${SEG['rag-frameworks']} outils comparés sur le constructeur visuel, les LLM locaux, les agents, les bases vectorielles, Docker et l'API.`,
          `Chat avec documents et PDF : ${SEG['document-chat']} outils comparés sur les LLM locaux, les formats de documents, les citations, l'application de bureau, Docker et l'API.`,
          `Bases de données vectorielles : ${SEG['vector-databases']} outils comparés sur la recherche hybride, le filtrage par métadonnées, le déploiement en cluster, Docker et le cloud géré.`,
          `Intégrations de notes : ${SEG['notes-integrations']} outils comparés sur l'application de notes concernée, les LLM locaux, la recherche sémantique et le chat avec vos notes.`,
          `Recherche et veille locales : ${SEG['local-search']} outils comparés sur les LLM locaux, la recherche web, vos propres fichiers et les citations.`,
          'Un tiret (—) signifie que la documentation du projet ne le mentionne pas, et non que la fonctionnalité est absente.',
        ],
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Outils sans mise à jour depuis 90 jours', anchor: 'quiet-projects' },
      { label: 'Méthode de comparaison de PromptQuorum', anchor: 'how-we-compared' },
      { label: 'Tableau comparatif', anchor: 'comparison-table' },
      { label: 'Frameworks RAG : ce qui les distingue', anchor: 'rag-differences' },
      { label: 'Chat avec documents et PDF : ce qui les distingue', anchor: 'doc-differences' },
      { label: 'Bases vectorielles : ce qui les distingue', anchor: 'vector-differences' },
      { label: 'Intégrations de notes : ce qui les distingue', anchor: 'notes-differences' },
      { label: 'Recherche et veille locales : ce qui les distingue', anchor: 'search-differences' },
      { label: 'Ce que le tableau ne couvre pas : bases de la recherche', anchor: 'beyond-table' },
      { label: 'Licences : lisez le fichier avant de supposer « gratuit »', anchor: 'licences' },
      { label: 'Ce que cette comparaison ne peut pas vous dire', anchor: 'limitations' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },

      { label: 'À lire aussi', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        callouts: [{ type: 'warning', text: `${QUIET_COUNT} outils de ce tableau n'ont enregistré aucune mise à jour dans les 90 jours précédant le 23 décembre 2026 et peuvent ne plus être maintenus. Consultez chaque projet avant de vous y fier ; les outils, dates et sources figurent dans la section « Outils sans mise à jour depuis 90 jours ».` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Les outils qui permettent à un modèle local de travailler avec vos propres documents sont de cinq types différents — frameworks RAG, applications de chat avec documents, bases vectorielles, intégrations de notes et recherche locale — c'est pourquoi les ${KR_TOTAL} outils de l'annuaire PromptQuorum sont comparés au sein de chaque type, à l'aide d'un tableau généré à partir des mêmes données que l'avis de chaque outil.`,
          },
          {
            type: 'plain-terms',
            text: 'Certains outils sont des briques pour les développeurs, d\'autres sont des applications prêtes à l\'emploi pour discuter avec vos fichiers, d\'autres stockent les vecteurs qui font fonctionner la recherche, et d\'autres encore se branchent sur une application de notes que vous utilisez déjà. Comparer une base de données et un plugin de notes sur les mêmes fonctionnalités n\'a aucun sens : ce guide compare donc ce qui est comparable.',
          },
        ],
        items: [
          `${KR_TOTAL} outils, cinq types : frameworks et pipelines RAG (${KR_RAG_FRAMEWORKS}), applications de chat avec documents et PDF (${KR_DOCUMENT_PDF_CHAT}), intégrations aux applications de notes (${KR_NOTES_INTEGRATIONS}), outils de recherche locale (${KR_LOCAL_SEARCH}) et bases de données vectorielles (${KR_VECTOR_DATABASES}).`,
          `Le tableau est généré à partir de la fiche de chaque outil, établie d'après son README ou son site officiel ; un tiret signifie « non mentionné dans la documentation », et non « non ».`,
          `Selon GitHub (lu le 23 décembre 2026), les dépôts Flowise et h2oGPT sont archivés (en lecture seule). ${QUIET_COUNT} outils du tableau n'affichent aucune mise à jour enregistrée dans les 90 jours précédant cette date ; ils sont listés dans la section suivante, avec la date et la source de chacun.`,
          `Chaque nom d'outil du tableau renvoie vers son propre avis PromptQuorum, où sont traités les étapes d'installation et les limites.`,
          `Parmi les bases vectorielles, ${VEC.hybridSearch} sur ${KR_VECTOR_DATABASES} documentent la recherche hybride et ${VEC.metadataFilter} sur ${KR_VECTOR_DATABASES} le filtrage par métadonnées ; parmi les frameworks RAG, ${RAGF.visualBuilder} documentent un constructeur visuel et ${RAGF.localLlm} la prise en charge des LLM locaux.`,
          `Plusieurs outils, comme Onyx, Karakeep et Surf, relèvent de plusieurs types et apparaissent dans chacun.`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: 'Outils sans mise à jour depuis 90 jours',
        content: `PromptQuorum a lu le 23 décembre 2026 les pages GitHub des projets hébergés sur GitHub listés ci-dessous. Pour eux, chaque date est la plus récente entre la dernière version publiée et le dernier push sur n'importe quelle branche affiché par GitHub ; les push de bots comptent. Un projet sans mise à jour depuis la date indiquée peut ne plus être maintenu : consultez son dépôt avant de vous y fier. ${QUIET_COUNT} outils du tableau n'ont enregistré aucune mise à jour dans les 90 jours précédant le 23 décembre 2026. Pour les outils hébergés ailleurs, la date et la source sont celles enregistrées dans l'annuaire PromptQuorum (fiche de boutique ou journal des modifications) ; PromptQuorum ne les a pas relues à cette date.`,
        items: QUIET('fr'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Méthode de comparaison de PromptQuorum',
        content: [
          `Les informations de chaque outil — prix, licence, plateformes, besoins matériels et attributs propres à sa catégorie — sont stockées une seule fois, dans la fiche de l'outil dans l'annuaire. Le tableau comparatif ci-dessous est généré à partir de ces fiches, et l'avis de l'outil s'appuie sur la même fiche : les deux reposent donc sur une même source de données.`,
          `Les attributs propres à chaque catégorie (par exemple la prise en charge des LLM locaux ou la recherche hybride) ont été repris du README ou du site officiel de chaque projet, en suivant la formulation exacte qui s'y trouve. Lorsque la documentation est muette, le tableau affiche un tiret plutôt que de deviner ; lorsqu'une affirmation est nuancée (feuille de route uniquement, édition entreprise, projet compagnon ou offre payante), l'attribut est omis du tableau et traité dans l'avis de l'outil.`,
          `Seuls les outils qui ont leur propre avis PromptQuorum figurent dans le tableau. La comparaison recense des outils qui s'exécutent sur votre propre matériel ou que vous auto-hébergez ; elle ne les classe pas, car le bon choix dépend de votre contrainte.`,
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau comparatif',
        content: 'Choisissez ci-dessous un type d\'outil, puis lisez la ligne de gauche à droite. Cliquez sur le nom d\'un outil pour ouvrir son avis PromptQuorum complet.',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'Frameworks RAG : ce qui les distingue',
        items: [
          `**Constructeur visuel.** ${WITH('rag-frameworks', 'visualBuilder', 'fr')} documentent un constructeur de workflows visuel ou par glisser-déposer.`,
          `**LLM locaux.** ${WITH('rag-frameworks', 'localLlm', 'fr')} documentent le fonctionnement avec des LLM locaux.`,
          `**Agents.** ${WITH('rag-frameworks', 'agents', 'fr')} documentent la prise en charge des agents.`,
          `**Plusieurs bases vectorielles.** ${WITH('rag-frameworks', 'multiVector', 'fr')} documentent des intégrations avec plusieurs bases vectorielles.`,
          `**Docker et auto-hébergement.** ${WITH('rag-frameworks', 'dockerDeploy', 'fr')} documentent un déploiement Docker ou auto-hébergé.`,
          `**API.** ${WITH('rag-frameworks', 'apiServer', 'fr')} documentent une API HTTP ou REST.`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: 'Chat avec documents et PDF : ce qui les distingue',
        items: [
          `**LLM locaux.** ${WITH('document-chat', 'localLlm', 'fr')} documentent le fonctionnement avec des LLM locaux.`,
          `**Formats de documents.** ${WITH('document-chat', 'multiFormat', 'fr')} documentent plusieurs formats de fichiers pris en charge.`,
          `**Citations.** ${WITH('document-chat', 'citations', 'fr')} documentent la citation des sources dans les réponses.`,
          `**Application de bureau.** ${WITH('document-chat', 'desktopApp', 'fr')} documentent une application de bureau installable.`,
          `**Docker et auto-hébergement.** ${WITH('document-chat', 'dockerDeploy', 'fr')} documentent un déploiement Docker ou auto-hébergé.`,
          `**API.** ${WITH('document-chat', 'apiServer', 'fr')} documentent une API.`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: 'Bases vectorielles : ce qui les distingue',
        items: [
          `**Recherche hybride.** ${WITH('vector-databases', 'hybridSearch', 'fr')} documentent la recherche hybride par mots-clés et par vecteurs.`,
          `**Filtrage par métadonnées.** ${WITH('vector-databases', 'metadataFilter', 'fr')} documentent le filtrage par métadonnées.`,
          `**Déploiement distribué.** ${WITH('vector-databases', 'clustered', 'fr')} documentent un déploiement distribué ou en cluster.`,
          `**Docker et auto-hébergement.** ${WITH('vector-databases', 'dockerDeploy', 'fr')} documentent un déploiement Docker ou auto-hébergé.`,
          `**Cloud géré.** ${WITH('vector-databases', 'managedCloud', 'fr')} documentent une offre cloud hébergée en plus de l'auto-hébergement.`,
          `**Licence.** Selon leurs fichiers de licence (lus le 23 décembre 2026), Chroma, Milvus et Qdrant sont sous Apache-2.0 ; pour Weaviate, le code source situé en dehors du répertoire « wl » est sous BSD-3-Clause et le code à l'intérieur n'est disponible que sous une licence entreprise distincte.`,
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: 'Intégrations de notes : ce qui les distingue',
        items: [
          '**Application de notes concernée.** [BMO Chatbot](/fr/power-local-llm/bmo-chatbot-review), [Copilot for Obsidian](/fr/power-local-llm/copilot-for-obsidian-review), [Smart Connections](/fr/power-local-llm/smart-connections-review) et [Text Generator](/fr/power-local-llm/text-generator-review) pour Obsidian ; [logseq-copilot](/fr/power-local-llm/logseq-copilot-review) pour Logseq ; [Joplin AI](/fr/power-local-llm/joplin-ai-agent-review) pour Joplin ; [Blinko](/fr/power-local-llm/blinko-review), [SiYuan](/fr/power-local-llm/siyuan-review) et [Surf](/fr/power-local-llm/surf-review) sont des applications de notes autonomes avec IA intégrée.',
          `**LLM locaux.** ${WITH('notes-integrations', 'localLlm', 'fr')} documentent le fonctionnement avec des LLM locaux.`,
          `**Recherche sémantique.** ${WITH('notes-integrations', 'semanticSearch', 'fr')} documentent la recherche sémantique dans les notes.`,
          `**Discuter avec vos notes.** ${WITH('notes-integrations', 'chatNotes', 'fr')} documentent la possibilité de discuter avec vos notes.`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: 'Recherche et veille locales : ce qui les distingue',
        items: [
          `**LLM locaux.** ${WITH('local-search', 'localLlm', 'fr')} documentent le fonctionnement avec des LLM locaux.`,
          `**Recherche web.** ${WITH('local-search', 'webSearch', 'fr')} documentent la recherche sur le web.`,
          `**Vos propres fichiers.** ${WITH('local-search', 'privateDocs', 'fr')} documentent la recherche dans vos propres fichiers ou notes.`,
          `**Citations.** ${WITH('local-search', 'citations', 'fr')} documentent la citation des sources.`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: 'Ce que le tableau ne couvre pas : bases de la recherche',
        items: [
          `**Recherche hybride et fusion.** Selon leur documentation (lue le 23 décembre 2026), [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) combine une recherche vectorielle et une recherche par mots-clés (BM25F), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) décrit la fusion de résultats denses et épars avec RRF ou DBSF, et [Milvus](https://milvus.io/docs/multi-vector-search.md) décrit une recherche hybride multi-vecteurs avec un classeur RRF ou pondéré. PromptQuorum n'a pas comparé la qualité de leurs résultats.`,
          `**Modèle d'embedding et langue.** Le modèle d'embedding est un choix distinct de l'outil. Selon la [fiche du modèle BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (lue le 23 décembre 2026), ce modèle peut prendre en charge plus de 100 langues de travail et indique la licence MIT. PromptQuorum n'a testé la qualité de la recherche ni en français ni dans une autre langue ; vérifiez quels modèles d'embedding un outil permet d'utiliser.`,
          `**Découpage et analyse des documents.** La façon dont un outil analyse les fichiers et les découpe en segments peut modifier ce qui est retrouvé. Selon le [README de RAGFlow](https://github.com/infiniflow/ragflow) (lu le 23 décembre 2026), RAGFlow propose un découpage par modèles et une visualisation du découpage du texte permettant une intervention humaine. L'attribut « Formats de documents » du tableau ne liste que les formats documentés par un projet ; PromptQuorum n'a pas testé la qualité d'analyse sur des scans ou des tableaux.`,
          `**Qualité sur vos propres documents.** Le [README de Ragas](https://github.com/explodinggradients/ragas) (lu le 23 décembre 2026) décrit des métriques objectives et la génération de données de test pour évaluer des applications LLM. PromptQuorum n'a exécuté ni Ragas ni aucune autre évaluation sur les outils listés. Un petit jeu de questions construit à partir de vos propres documents est une façon de comparer deux candidats avant de vous engager.`,
          `**Trafic réseau.** « Local » décrit l'endroit où tournent le modèle et l'index, pas les connexions qu'un outil établit. Consultez la documentation de chaque outil pour les téléchargements de modèles, la télémétrie, les API hébergées et l'adresse réseau sur laquelle son serveur écoute. PromptQuorum n'a pas mesuré le trafic réseau des outils listés.`,
        ],
      },
      licences: {
        id: 'licences',
        title: 'Licences : lisez le fichier avant de supposer « gratuit »',
        content: `PromptQuorum a lu les fichiers LICENSE des quatre projets ci-dessous le 23 décembre 2026. Il ne s'agit pas d'un conseil juridique ; lisez le fichier complet avant d'utiliser un outil à titre commercial.`,
        items: [
          `**Dify.** Selon son [fichier LICENSE](https://github.com/langgenius/dify/blob/main/LICENSE), Dify est placé sous « a modified version of the Apache License 2.0 » avec des conditions supplémentaires. Le fichier indique qu'une licence commerciale est nécessaire si vous exploitez un environnement multi-locataire à partir du code source sans autorisation écrite de Dify, ou si vous supprimez ou modifiez le logo ou les mentions de droits d'auteur dans le frontend (les usages qui n'impliquent pas le frontend sont exclus).`,
          `**FastGPT.** Selon son [fichier LICENSE](https://github.com/labring/FastGPT/blob/main/LICENSE), FastGPT est placé sous Apache License 2.0 avec des conditions supplémentaires : une licence commerciale du producteur est requise si vous exploitez, à partir du code source et sans autorisation écrite, un service SaaS multi-locataire similaire à FastGPT, ou si vous supprimez ou modifiez le logo ou les mentions de droits d'auteur dans la console FastGPT.`,
          `**Onyx.** Selon son [fichier LICENSE](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE), le contenu des répertoires « ee » relève de l'Onyx Enterprise License, et le contenu situé en dehors de ces répertoires est disponible sous la licence « MIT Expat ».`,
          `**Weaviate.** Selon son [fichier LICENSE](https://github.com/weaviate/weaviate/blob/main/LICENSE), le code source situé en dehors du répertoire « wl » est sous licence BSD-3-Clause, et le code à l'intérieur de « wl » n'est disponible que sous une licence entreprise distincte.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ce que cette comparaison ne peut pas vous dire',
        items: [
          'Elle compare des capacités documentées, pas la qualité. Elle ne dit rien de la précision des réponses, de la rapidité de l\'indexation ni de la capacité de montée en charge d\'un outil — PromptQuorum n\'a pas mesuré ces points pour les outils listés.',
          'Les tirets correspondent à des lacunes dans la documentation lue par PromptQuorum, pas à des constats négatifs. Certains outils peuvent prendre en charge une fonctionnalité que leur README ne mentionne pas.',
          `Selon GitHub (lu le 23 décembre 2026), les dépôts Flowise et h2oGPT sont archivés (en lecture seule) et n'acceptent donc plus de modifications. Consultez l'avis de chaque outil avant de le choisir pour un nouveau projet.`,
          `Les outils évoluent vite. L'avis de chaque outil indique la version qu'il couvre, et ce guide est actualisé lorsqu'un avis l'est.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelle est la différence entre un framework RAG, une application de chat avec documents et une base de données vectorielle ?',
            a: 'Un framework RAG est une boîte à outils pour développeurs destinée à construire des pipelines de génération augmentée par récupération. Une application de chat avec documents est une application prête à l\'emploi pour poser des questions sur vos fichiers. Une base de données vectorielle stocke les embeddings numériques qui font fonctionner la recherche par similarité et constitue généralement un composant des deux autres. Ils remplissent des rôles différents, c\'est pourquoi ils sont comparés séparément.',
          },
          {
            q: 'Que signifie un tiret dans le tableau comparatif ?',
            a: 'Cela signifie que la documentation du projet ne mentionne pas cet attribut. Cela ne veut pas dire que la fonctionnalité est absente ; consultez l\'avis de l\'outil ou son dépôt.',
          },
          {
            q: 'Pourquoi un outil apparaît-il plusieurs fois ?',
            a: 'Certains outils remplissent plusieurs rôles — par exemple un outil de recherche qui se branche aussi sur une application de notes — et sont donc listés dans chaque type auquel ils appartiennent, avec les attributs qui s\'appliquent à ce type.',
          },
          {
            q: 'Certains de ces outils ont-ils un lien d\'affiliation ?',
            a: 'Non. PromptQuorum n\'a de relation d\'affiliation avec aucun outil de cette comparaison au moment de la rédaction, et aucun lien ici ne rapporte de commission.',
          },
          {
            q: 'À quelle fréquence cette comparaison est-elle mise à jour ?',
            a: 'Elle est actualisée deux fois par an, ainsi qu\'à chaque mise à jour de l\'avis d\'un des outils listés, car le tableau est généré à partir des mêmes données que ces avis.',
          },
          {
            q: `Dois-je construire mon propre pipeline RAG ou utiliser un outil prêt à l'emploi ?`,
            a: `Cela dépend de ce que vous devez livrer. Une application de chat avec documents est une application prête à l'emploi pour poser des questions sur vos fichiers ; un framework associé à une base vectorielle est une voie possible lorsque la recherche doit être intégrée à votre propre produit, et vous prenez alors aussi en charge l'analyse des documents, l'évaluation et la maintenance. PromptQuorum n'a pas comparé le coût ni la qualité de pipelines sur mesure avec ceux d'outils prêts à l'emploi : testez donc deux candidats sur vos propres documents avant de vous engager.`,
          },
          {
            q: 'Lesquels de ces outils documentent des graphes de connaissances ou GraphRAG ?',
            a: `Selon leurs README (lus le 23 décembre 2026), [cognee](https://github.com/topoteretes/cognee) décrit la transformation de documents, de code et de conversations en un graphe de connaissances auto-hébergé, et [RAGFlow](https://github.com/infiniflow/ragflow) présente une fonction « Knowledge Compilation » qui génère notamment des graphes. Le README de RAGFlow n'emploie pas le terme GraphRAG. Le README de [Kotaemon](/fr/power-local-llm/kotaemon-review) décrit un pipeline d'indexation GraphRAG fourni à titre d'exemple et contient une section « Setup GraphRAG » consacrée à NanoGraphRAG et à Microsoft GraphRAG. À cette date, PromptQuorum n'a trouvé aucun projet GraphRAG dédié parmi les outils ayant un avis, et le tableau ne compare pas les fonctions de graphe.`,
          },
          {
            q: 'Ces outils fonctionnent-ils avec des documents en français ?',
            a: `Le tableau ne l'indique pas, car il n'a pas d'attribut de langue. La prise en charge dépend surtout du modèle d'embedding et du LLM que vous connectez, pas seulement de l'outil. Selon la [fiche du modèle BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (lue le 23 décembre 2026), ce modèle peut prendre en charge plus de 100 langues de travail ; PromptQuorum n'a testé la qualité de la recherche ni en français ni dans une autre langue. Consultez la documentation de l'outil pour savoir quels modèles d'embedding il accepte.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Le README ou le site officiel de chaque outil, indiqués dans l\'avis PromptQuorum de l\'outil (accessible depuis le tableau comparatif).',
          '[Annuaire PromptQuorum des applications d\'IA locale](/fr/directory) — la fiche à partir de laquelle chaque ligne du tableau est générée.',
          'Pages GitHub des projets listés hébergés sur GitHub, lues le 23 décembre 2026.',
          'Fichiers LICENSE de [Dify](https://github.com/langgenius/dify/blob/main/LICENSE), [FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE), [Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) et [Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE), lus le 23 décembre 2026.',
          'Documentation sur la recherche hybride de [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) et [Milvus](https://milvus.io/docs/multi-vector-search.md), lue le 23 décembre 2026.',
          'Fiche du modèle [BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) et README de [RAGFlow](https://github.com/infiniflow/ragflow), [cognee](https://github.com/topoteretes/cognee) et [Ragas](https://github.com/explodinggradients/ragas), lus le 23 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          `[Annuaire des logiciels locaux](/fr/directory) — parcourez ${TOTAL_APP_COUNT} applications d'IA locale et filtrez par catégorie.`,
          '[Moteurs d\'inférence, runtimes et passerelles locaux comparés](/fr/power-local-llm/local-llm-run-serve-compared) — la même comparaison pour les outils qui exécutent les modèles.',
          '[Outils locaux d\'image, de vidéo et de vision comparés](/fr/power-local-llm/local-llm-images-video-compared) — la même comparaison pour la génération d\'images et les modèles de vision.',
          '[Meilleurs outils RAG locaux](/fr/local-llms/best-local-rag-tools) — Open WebUI, AnythingLLM, LlamaIndex, LangChain et bases vectorielles dans un seul guide.',
          '[AnythingLLM, PrivateGPT et Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — une comparaison directe de trois outils de chat avec documents.',
          '[Applications de recherche IA locales comparées : types, plateformes et licences](/fr/power-local-llm/local-ai-search-apps-compared) — une comparaison plus détaillée des applications qui recherchent dans vos fichiers, vos notes et sur le web.',
          '[Applications de notes avec IA locale comparées : types, stockage et plateformes](/fr/power-local-llm/local-ai-notes-apps-compared) — une comparaison plus détaillée des applications de notes qui utilisent une IA locale.',
          '[Meilleures applications de recherche IA locale : 8 choix pour vos fichiers, notes et le web](/fr/power-local-llm/best-local-ai-search-apps) — une liste de choix pour rechercher dans vos fichiers, vos notes et sur le web.',
          '[Meilleures applications de notes et plugins d’IA locale : 8 choix pour Obsidian et plus](/fr/power-local-llm/best-local-ai-notes-apps) — une liste de choix pour les applications de notes et les plugins, dont Obsidian.',
          '[Applications IA locales avec RAG intégré : Discutez avec vos fichiers](/fr/power-local-llm/local-ai-app-with-built-in-rag) — des applications avec RAG intégré pour discuter avec vos propres fichiers.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Outils locaux de connaissance et de recherche comparés (2026) : RAG, chat avec documents, bases vectorielles, notes et recherche',
      description:
        `Comparez ${KR_TOTAL} outils locaux de connaissance et de recherche : frameworks RAG, chat de documents, bases vectorielles, intégrations de notes et recherche, d'après la documentation officielle.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'fr',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Développeurs et auto-hébergeurs qui choisissent des outils locaux de RAG et de recherche documentaire' },
      about: [
        { '@type': 'Thing', name: 'Génération augmentée par récupération' },
        { '@type': 'Thing', name: 'Bases de données vectorielles' },
        { '@type': 'Thing', name: 'Chat avec documents' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Outils locaux de connaissance et de recherche comparés (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Herramientas locales de recuperación comparadas (2026): RAG, documentos, bases vectoriales, notas y búsqueda',
    seoTitle: 'RAG local, chat con documentos y BD vectoriales 2026',
    intro:
      `Las herramientas que permiten a un modelo local trabajar con tus propios documentos son de cinco tipos distintos — frameworks y pipelines RAG, apps de chat con documentos y PDF, bases de datos vectoriales, integraciones con apps de notas y herramientas locales de búsqueda e investigación — y ninguna lista de funciones única las compara de forma justa. Esta guía compara ${KR_TOTAL} herramientas gratuitas, freemium y de pago, un tipo cada vez, con una tabla comparativa generada a partir de los mismos datos que la reseña propia de cada herramienta en PromptQuorum, de modo que la tabla y las reseñas se basan en una sola fuente de datos.`,
    metaDescription:
      `Compara ${KR_TOTAL} frameworks RAG, chats con documentos, bases vectoriales, plugins de notas y búsqueda locales por tipo: licencias, Docker, API y LLM locales.`,
    twitterDescription:
      'Frameworks RAG locales, apps de chat con documentos, bases de datos vectoriales, plugins de notas y herramientas de búsqueda comparados por tipo — LLM locales, Docker, API, búsqueda híbrida — según la documentación oficial.',
    audience:
      'Desarrolladores, usuarios de autoalojamiento y personas atentas a la privacidad que eligen herramientas para ejecutar en local generación aumentada por recuperación, chat con documentos, búsqueda vectorial o notas con IA, y que quieren ver las diferencias por tipo de herramienta, no en una lista mezclada.',
    readTime: '11 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'comparativa de herramientas RAG locales',
    targetKeywords: [
      'comparativa rag local',
      'chat con pdf en local',
      'chroma vs qdrant vs weaviate',
      'mejor chat con documentos local',
      'plugins de ia para obsidian en local',
      'framework rag autoalojado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**El directorio de PromptQuorum recoge ${KR_TOTAL} herramientas locales de conocimiento y recuperación en cinco tipos que se comparan por separado: frameworks RAG, chat con documentos, bases vectoriales, notas y búsqueda local.**`,
    quickAnswerTop: {
      en: {
        question: '¿Qué herramienta local de RAG o de chat con documentos debería usar?',
        answer:
          'Depende del tipo de herramienta, así que compara dentro de un mismo tipo. Elige según la restricción que más te importe — trabajar con LLM locales, Docker o autoalojamiento, una API, búsqueda híbrida, un constructor visual o la app de notas que ya usas — y apóyate en la tabla de abajo, generada a partir de la documentación oficial de cada herramienta.',
        bullets: [
          `Frameworks RAG: ${SEG['rag-frameworks']} herramientas comparadas en constructor visual, LLM locales, agentes, almacenes vectoriales, Docker y API.`,
          `Chat con documentos y PDF: ${SEG['document-chat']} herramientas comparadas en LLM locales, formatos de documento, citas, app de escritorio, Docker y API.`,
          `Bases de datos vectoriales: ${SEG['vector-databases']} herramientas comparadas en búsqueda híbrida, filtrado por metadatos, clústeres, Docker y nube gestionada.`,
          `Integraciones con notas: ${SEG['notes-integrations']} herramientas comparadas en app de notas, LLM locales, búsqueda semántica y chat con las notas.`,
          `Búsqueda e investigación locales: ${SEG['local-search']} herramientas comparadas en LLM locales, búsqueda web, tus propios archivos y citas.`,
          'Un guion (—) significa que la documentación del proyecto no lo indica, no que la función no exista.',
        ],
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Herramientas sin actualización en 90 días', anchor: 'quiet-projects' },
      { label: 'Cómo comparó PromptQuorum', anchor: 'how-we-compared' },
      { label: 'Tabla comparativa', anchor: 'comparison-table' },
      { label: 'Frameworks RAG: en qué se diferencian', anchor: 'rag-differences' },
      { label: 'Chat con documentos y PDF: en qué se diferencian', anchor: 'doc-differences' },
      { label: 'Bases de datos vectoriales: en qué se diferencian', anchor: 'vector-differences' },
      { label: 'Integraciones con notas: en qué se diferencian', anchor: 'notes-differences' },
      { label: 'Búsqueda e investigación locales: en qué se diferencian', anchor: 'search-differences' },
      { label: 'Lo que la tabla no cubre: fundamentos de la recuperación', anchor: 'beyond-table' },
      { label: 'Licencias: lee el archivo antes de suponer «gratis»', anchor: 'licences' },
      { label: 'Lo que esta comparativa no puede decirte', anchor: 'limitations' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },

      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        callouts: [{ type: 'warning', text: `${QUIET_COUNT} herramientas de esta tabla no tienen ninguna actualización registrada en los 90 días anteriores al 23 de diciembre de 2026 y pueden no recibir ya mantenimiento. Revisa cada proyecto antes de depender de él; las herramientas, fechas y fuentes figuran en la sección «Herramientas sin actualización en 90 días».` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Las herramientas que permiten a un modelo local trabajar con tus propios documentos son de cinco tipos distintos — frameworks RAG, apps de chat con documentos, bases de datos vectoriales, integraciones con notas y búsqueda local — por eso las ${KR_TOTAL} herramientas del directorio de PromptQuorum se comparan dentro de cada tipo, con una tabla generada a partir de los mismos datos que la reseña propia de cada herramienta.`,
          },
          {
            type: 'plain-terms',
            text: 'Algunas herramientas son piezas para desarrolladores, otras son apps listas para chatear con tus archivos, otras almacenan los vectores que hacen posible la búsqueda y otras se integran en una app de notas que ya usas. Comparar una base de datos con un plugin de notas según las mismas funciones no tiene sentido, así que esta guía compara solo lo comparable.',
          },
        ],
        items: [
          `${KR_TOTAL} herramientas, cinco tipos: frameworks y pipelines RAG (${KR_RAG_FRAMEWORKS}), apps de chat con documentos y PDF (${KR_DOCUMENT_PDF_CHAT}), integraciones con apps de notas (${KR_NOTES_INTEGRATIONS}), herramientas locales de búsqueda e investigación (${KR_LOCAL_SEARCH}) y bases de datos vectoriales (${KR_VECTOR_DATABASES}).`,
          'La tabla se genera a partir del registro de cada herramienta, basado en su README o sitio oficial; un guion significa «no indicado en la documentación», no «no».',
          `Según GitHub (leído el 23 de diciembre de 2026), los repositorios de Flowise y h2oGPT están archivados (solo lectura). ${QUIET_COUNT} herramientas de la tabla no muestran ninguna actualización registrada en los 90 días anteriores a esa fecha y se listan en la sección siguiente, con la fecha y la fuente de cada una.`,
          'Cada nombre de herramienta de la tabla enlaza con su propia reseña en PromptQuorum, donde se explican la instalación y los límites.',
          `Entre las bases de datos vectoriales, ${VEC.hybridSearch} de ${KR_VECTOR_DATABASES} documentan búsqueda híbrida y ${VEC.metadataFilter} de ${KR_VECTOR_DATABASES} filtrado por metadatos; entre los frameworks RAG, ${RAGF.visualBuilder} documentan un constructor visual y ${RAGF.localLlm} compatibilidad con LLM locales.`,
          `Varias herramientas, como Onyx, Karakeep y Surf, pertenecen a más de un tipo y aparecen en cada uno.`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: 'Herramientas sin actualización en 90 días',
        content: `PromptQuorum leyó el 23 de diciembre de 2026 las páginas de GitHub de los proyectos alojados en GitHub que se listan abajo. En ellos, cada fecha es la más reciente entre la última versión publicada y el último push a cualquier rama que muestra GitHub; los push de bots cuentan. Un proyecto sin actualizaciones desde la fecha indicada puede no recibir ya mantenimiento: revisa su repositorio antes de depender de él. ${QUIET_COUNT} herramientas de la tabla no tienen ninguna actualización registrada en los 90 días anteriores al 23 de diciembre de 2026. En las herramientas alojadas en otros sitios, la fecha y la fuente son las registradas en el directorio de PromptQuorum (ficha de tienda o registro de cambios); PromptQuorum no las volvió a leer en esa fecha.`,
        items: QUIET('es'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Cómo comparó PromptQuorum',
        content: [
          'Los datos de cada herramienta — precio, licencia, plataformas, requisitos de hardware y atributos específicos de su categoría — se guardan una sola vez, en el registro de esa herramienta en el directorio. La tabla comparativa de abajo se genera a partir de esos registros, y la reseña de la herramienta se basa en el mismo registro, así que ambas se apoyan en una sola fuente de datos.',
          'Los atributos específicos de cada categoría (por ejemplo, la compatibilidad con LLM locales o la búsqueda híbrida) se leyeron en el README o en el sitio web oficial de cada proyecto y siguen la redacción exacta de allí. Cuando la documentación no dice nada, la tabla muestra un guion en lugar de adivinar; cuando una afirmación tiene salvedades (solo en la hoja de ruta, una edición empresarial, un proyecto complementario o un nivel de pago), el atributo se deja fuera de la tabla y se trata en la reseña de la herramienta.',
          'En la tabla solo figuran herramientas con reseña propia en PromptQuorum. La comparativa incluye herramientas que se ejecutan en tu propio hardware o que puedes autoalojar; no las clasifica en un ranking, porque la adecuada depende de tu restricción.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa',
        content: 'Elige abajo un tipo de herramienta y lee la fila de izquierda a derecha. Haz clic en el nombre de una herramienta para abrir su reseña completa en PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'Frameworks RAG: en qué se diferencian',
        items: [
          `**Constructor visual.** ${WITH('rag-frameworks', 'visualBuilder', 'es')} documentan un constructor de flujos visual o de arrastrar y soltar.`,
          `**LLM locales.** ${WITH('rag-frameworks', 'localLlm', 'es')} documentan el trabajo con LLM locales.`,
          `**Agentes.** ${WITH('rag-frameworks', 'agents', 'es')} documentan compatibilidad con agentes.`,
          `**Varios almacenes vectoriales.** ${WITH('rag-frameworks', 'multiVector', 'es')} documentan integraciones con varios almacenes vectoriales.`,
          `**Docker y autoalojamiento.** ${WITH('rag-frameworks', 'dockerDeploy', 'es')} documentan el despliegue con Docker o autoalojado.`,
          `**API.** ${WITH('rag-frameworks', 'apiServer', 'es')} documentan una API HTTP o REST.`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: 'Chat con documentos y PDF: en qué se diferencian',
        items: [
          `**LLM locales.** ${WITH('document-chat', 'localLlm', 'es')} documentan el trabajo con LLM locales.`,
          `**Formatos de documento.** ${WITH('document-chat', 'multiFormat', 'es')} documentan varios formatos de archivo compatibles.`,
          `**Citas.** ${WITH('document-chat', 'citations', 'es')} documentan la cita de fuentes en las respuestas.`,
          `**App de escritorio.** ${WITH('document-chat', 'desktopApp', 'es')} documentan una app de escritorio instalable.`,
          `**Docker y autoalojamiento.** ${WITH('document-chat', 'dockerDeploy', 'es')} documentan el despliegue con Docker o autoalojado.`,
          `**API.** ${WITH('document-chat', 'apiServer', 'es')} documentan una API.`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: 'Bases de datos vectoriales: en qué se diferencian',
        items: [
          `**Búsqueda híbrida.** ${WITH('vector-databases', 'hybridSearch', 'es')} documentan la búsqueda híbrida por palabras clave y vectores.`,
          `**Filtrado por metadatos.** ${WITH('vector-databases', 'metadataFilter', 'es')} documentan el filtrado por metadatos.`,
          `**Despliegue distribuido.** ${WITH('vector-databases', 'clustered', 'es')} documentan el despliegue distribuido o en clúster.`,
          `**Docker y autoalojamiento.** ${WITH('vector-databases', 'dockerDeploy', 'es')} documentan el despliegue con Docker o autoalojado.`,
          `**Nube gestionada.** ${WITH('vector-databases', 'managedCloud', 'es')} documentan una oferta alojada en la nube además del autoalojamiento.`,
          '**Licencia.** Según sus archivos de licencia (leídos el 23 de diciembre de 2026), Chroma, Milvus y Qdrant son Apache-2.0; en Weaviate, el código fuente fuera del directorio «wl» es BSD-3-Clause y el código dentro solo está disponible con una licencia empresarial aparte.',
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: 'Integraciones con notas: en qué se diferencian',
        items: [
          '**App de notas.** [BMO Chatbot](/es/power-local-llm/bmo-chatbot-review), [Copilot for Obsidian](/es/power-local-llm/copilot-for-obsidian-review), [Smart Connections](/es/power-local-llm/smart-connections-review) y [Text Generator](/es/power-local-llm/text-generator-review) para Obsidian; [logseq-copilot](/es/power-local-llm/logseq-copilot-review) para Logseq; [Joplin AI](/es/power-local-llm/joplin-ai-agent-review) para Joplin; [Blinko](/es/power-local-llm/blinko-review), [SiYuan](/es/power-local-llm/siyuan-review) y [Surf](/es/power-local-llm/surf-review) son apps de notas independientes con IA integrada.',
          `**LLM locales.** ${WITH('notes-integrations', 'localLlm', 'es')} documentan el trabajo con LLM locales.`,
          `**Búsqueda semántica.** ${WITH('notes-integrations', 'semanticSearch', 'es')} documentan la búsqueda semántica en las notas.`,
          `**Chat con tus notas.** ${WITH('notes-integrations', 'chatNotes', 'es')} documentan el chat con tus notas.`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: 'Búsqueda e investigación locales: en qué se diferencian',
        items: [
          `**LLM locales.** ${WITH('local-search', 'localLlm', 'es')} documentan el trabajo con LLM locales.`,
          `**Búsqueda web.** ${WITH('local-search', 'webSearch', 'es')} documentan la búsqueda en la web.`,
          `**Tus propios archivos.** ${WITH('local-search', 'privateDocs', 'es')} documentan la búsqueda en tus propios archivos o notas.`,
          `**Citas.** ${WITH('local-search', 'citations', 'es')} documentan la cita de fuentes.`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: 'Lo que la tabla no cubre: fundamentos de la recuperación',
        items: [
          '**Búsqueda híbrida y fusión.** Según su documentación (leída el 23 de diciembre de 2026), [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) combina una búsqueda vectorial con una búsqueda por palabras clave (BM25F), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) describe la fusión de resultados densos y dispersos con RRF o DBSF, y [Milvus](https://milvus.io/docs/multi-vector-search.md) describe una búsqueda híbrida multivector con un ranker RRF o ponderado. PromptQuorum no comparó la calidad de sus resultados.',
          '**Modelo de embeddings e idioma.** El modelo de embeddings es una decisión distinta de la herramienta. Según la [ficha del modelo BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (leída el 23 de diciembre de 2026), el modelo puede admitir más de 100 idiomas de trabajo e indica la licencia MIT. PromptQuorum no probó la calidad de la recuperación en español ni en ningún otro idioma; comprueba qué modelos de embeddings permite usar cada herramienta.',
          '**Fragmentación y análisis de documentos.** La forma en que una herramienta analiza los archivos y los divide en fragmentos puede cambiar lo que se recupera. Según el [README de RAGFlow](https://github.com/infiniflow/ragflow) (leído el 23 de diciembre de 2026), RAGFlow ofrece fragmentación basada en plantillas y una visualización de la fragmentación del texto que permite la intervención humana. El atributo «Formatos de documento» de la tabla solo lista los formatos que documenta un proyecto; PromptQuorum no probó la calidad del análisis con escaneos o tablas.',
          '**Calidad con tus propios documentos.** El [README de Ragas](https://github.com/explodinggradients/ragas) (leído el 23 de diciembre de 2026) describe métricas objetivas y la generación de datos de prueba para evaluar aplicaciones LLM. PromptQuorum no ha ejecutado Ragas ni ninguna otra evaluación en las herramientas listadas. Un pequeño conjunto de preguntas creado a partir de tus propios documentos es una forma de comparar dos candidatas antes de decidirte.',
          '**Tráfico de red.** «Local» describe dónde se ejecutan el modelo y el índice, no las conexiones que establece una herramienta. Consulta la documentación de cada herramienta sobre descargas de modelos, telemetría, API alojadas y la dirección de red en la que escucha su servidor. PromptQuorum no midió el tráfico de red de las herramientas listadas.',
        ],
      },
      licences: {
        id: 'licences',
        title: 'Licencias: lee el archivo antes de suponer «gratis»',
        content: 'PromptQuorum leyó los archivos LICENSE de los cuatro proyectos siguientes el 23 de diciembre de 2026. Esto no es asesoramiento jurídico; lee el archivo completo antes de usar una herramienta con fines comerciales.',
        items: [
          '**Dify.** Según su [archivo LICENSE](https://github.com/langgenius/dify/blob/main/LICENSE), Dify tiene licencia «a modified version of the Apache License 2.0» con condiciones adicionales. El archivo indica que se necesita una licencia comercial si operas un entorno multiinquilino a partir del código fuente sin autorización escrita de Dify, o si eliminas o modificas el logotipo o la información de derechos de autor del frontend (los usos que no implican el frontend quedan excluidos).',
          '**FastGPT.** Según su [archivo LICENSE](https://github.com/labring/FastGPT/blob/main/LICENSE), FastGPT tiene licencia Apache License 2.0 con condiciones adicionales: se requiere una licencia comercial del productor si operas, a partir del código fuente y sin autorización escrita, un servicio SaaS multiinquilino similar a FastGPT, o si eliminas o modificas el logotipo o la información de derechos de autor de la consola de FastGPT.',
          '**Onyx.** Según su [archivo LICENSE](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE), el contenido de los directorios «ee» tiene licencia Onyx Enterprise License, y el contenido fuera de esos directorios está disponible con la licencia «MIT Expat».',
          '**Weaviate.** Según su [archivo LICENSE](https://github.com/weaviate/weaviate/blob/main/LICENSE), el código fuente fuera del directorio «wl» tiene licencia BSD-3-Clause, y el código dentro de «wl» solo está disponible con una licencia empresarial aparte.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Lo que esta comparativa no puede decirte',
        items: [
          'Compara capacidades documentadas, no calidad. No dice nada sobre la precisión de las respuestas, la velocidad de indexación ni lo bien que escala una herramienta — PromptQuorum no ha medido estos aspectos en las herramientas listadas.',
          'Los guiones son lagunas en la documentación que leyó PromptQuorum, no hallazgos negativos. Algunas herramientas pueden admitir una función que su README no menciona.',
          'Según GitHub (leído el 23 de diciembre de 2026), los repositorios de Flowise y h2oGPT están archivados (solo lectura), por lo que ya no aceptan cambios. Consulta la reseña de cada herramienta antes de elegirla para un proyecto nuevo.',
          'Las herramientas cambian rápido. La reseña de cada herramienta indica la versión que cubre, y esta guía se actualiza cuando se actualiza una reseña.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es la diferencia entre un framework RAG, una app de chat con documentos y una base de datos vectorial?',
            a: 'Un framework RAG es un kit para desarrolladores que sirve para construir pipelines de generación aumentada por recuperación. Una app de chat con documentos es una aplicación ya hecha para hacer preguntas sobre tus archivos. Una base de datos vectorial almacena los embeddings numéricos que hacen posible la búsqueda por similitud y suele ser un componente dentro de las otras dos. Hacen trabajos distintos, por eso se comparan por separado.',
          },
          {
            q: '¿Qué significa un guion en la tabla comparativa?',
            a: 'Significa que la documentación del propio proyecto no indica ese atributo. No significa que la función no exista; consulta la reseña de la herramienta o su repositorio.',
          },
          {
            q: '¿Por qué una herramienta aparece más de una vez?',
            a: 'Algunas herramientas hacen más de un trabajo — por ejemplo, una herramienta de búsqueda que además se integra en una app de notas — por eso figuran en cada tipo al que pertenecen, con los atributos que corresponden a ese tipo.',
          },
          {
            q: '¿Alguna de estas herramientas tiene un enlace de afiliado?',
            a: 'No. PromptQuorum no tiene ninguna relación de afiliación con ninguna herramienta de esta comparativa en el momento de redactarla, y ningún enlace de aquí genera comisión.',
          },
          {
            q: '¿Con qué frecuencia se actualiza esta comparativa?',
            a: 'Se actualiza dos veces al año y cada vez que se actualiza la reseña de alguna de las herramientas listadas, porque la tabla se genera a partir de los mismos datos que esas reseñas.',
          },
          {
            q: '¿Debería construir mi propio pipeline RAG o usar una herramienta ya hecha?',
            a: 'Depende de lo que necesites entregar. Una app de chat con documentos es una aplicación ya hecha para hacer preguntas sobre tus archivos; un framework junto con una base de datos vectorial es una vía cuando la recuperación debe integrarse en tu propio producto, y entonces también asumes el análisis de documentos, la evaluación y el mantenimiento. PromptQuorum no ha comparado el coste ni la calidad de los pipelines a medida con los de las herramientas ya hechas, así que prueba dos candidatas con tus propios documentos antes de decidirte.',
          },
          {
            q: '¿Cuáles de estas herramientas documentan grafos de conocimiento o GraphRAG?',
            a: 'Según sus README (leídos el 23 de diciembre de 2026), [cognee](https://github.com/topoteretes/cognee) describe cómo convertir documentos, código y conversaciones en un grafo de conocimiento autoalojado, y [RAGFlow](https://github.com/infiniflow/ragflow) incluye una función «Knowledge Compilation» que genera estructuras como grafos. El README de RAGFlow no usa la palabra GraphRAG. El README de [Kotaemon](/es/power-local-llm/kotaemon-review) describe una canalización de indexación GraphRAG que se ofrece como ejemplo e incluye una sección «Setup GraphRAG» sobre NanoGraphRAG y Microsoft GraphRAG. En esa fecha, PromptQuorum no encontró un proyecto GraphRAG específico entre las herramientas con reseña, y la tabla no compara funciones de grafos.',
          },
          {
            q: '¿Funcionan estas herramientas con documentos en español?',
            a: 'La tabla no lo indica, porque no tiene un atributo de idioma. La compatibilidad depende sobre todo del modelo de embeddings y del LLM que conectes, no solo de la herramienta. Según la [ficha del modelo BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (leída el 23 de diciembre de 2026), ese modelo puede admitir más de 100 idiomas de trabajo; PromptQuorum no probó la calidad de la recuperación en español ni en ningún otro idioma. Consulta la documentación de la herramienta para saber qué modelos de embeddings acepta.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'El README o sitio web oficial de cada herramienta, indicado en la reseña de esa herramienta en PromptQuorum (enlazado desde la tabla comparativa).',
          '[Directorio de apps de IA local de PromptQuorum](/es/directory) — el registro a partir del cual se genera cada fila de la tabla.',
          'Páginas de GitHub de los proyectos listados alojados en GitHub, leídas el 23 de diciembre de 2026.',
          'Archivos LICENSE de [Dify](https://github.com/langgenius/dify/blob/main/LICENSE), [FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE), [Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) y [Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE), leídos el 23 de diciembre de 2026.',
          'Documentación sobre búsqueda híbrida de [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) y [Milvus](https://milvus.io/docs/multi-vector-search.md), leída el 23 de diciembre de 2026.',
          'Ficha del modelo [BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) y README de [RAGFlow](https://github.com/infiniflow/ragflow), [cognee](https://github.com/topoteretes/cognee) y [Ragas](https://github.com/explodinggradients/ragas), leídos el 23 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          `[Directorio de software local](/es/directory) — explora ${TOTAL_APP_COUNT} apps de IA local y filtra por categoría.`,
          '[Motores de inferencia, runtimes y pasarelas locales comparados](/es/power-local-llm/local-llm-run-serve-compared) — la misma comparación para las herramientas que ejecutan los modelos.',
          '[Herramientas locales de imagen, vídeo y visión comparadas](/es/power-local-llm/local-llm-images-video-compared) — la misma comparación para la generación de imágenes y los modelos de visión.',
          '[Mejores herramientas RAG locales](/es/local-llms/best-local-rag-tools) — Open WebUI, AnythingLLM, LlamaIndex, LangChain y bases de datos vectoriales en una sola guía.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — una comparación directa de tres herramientas de chat con documentos.',
          '[Apps de búsqueda con IA local comparadas: tipos, plataformas y licencias](/es/power-local-llm/local-ai-search-apps-compared) — una comparación más detallada de las apps que buscan en tus archivos, tus notas y la web.',
          '[Apps de notas con IA local comparadas: tipos, almacenamiento y plataformas](/es/power-local-llm/local-ai-notes-apps-compared) — una comparación más detallada de las apps de notas que usan IA local.',
          '[Mejores apps de búsqueda con IA local: 8 opciones para archivos, notas y la web](/es/power-local-llm/best-local-ai-search-apps) — una lista de opciones para buscar en archivos, notas y la web.',
          '[Mejores apps de notas y plugins de IA local: 8 opciones para Obsidian y más](/es/power-local-llm/best-local-ai-notes-apps) — una lista de opciones para apps de notas y plugins, incluido Obsidian.',
          '[Apps de IA local con RAG integrado: Chatea con tus archivos](/es/power-local-llm/local-ai-app-with-built-in-rag) — apps con RAG integrado para chatear con tus propios archivos.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Herramientas locales de recuperación comparadas (2026): RAG, documentos, bases vectoriales, notas y búsqueda',
      description:
        `Compara ${KR_TOTAL} herramientas locales de conocimiento y recuperación: frameworks RAG, chat con documentos, bases de datos vectoriales, integraciones con notas y búsqueda, según la documentación oficial.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'es',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desarrolladores y usuarios de autoalojamiento que eligen herramientas locales de RAG y recuperación' },
      about: [
        { '@type': 'Thing', name: 'Generación aumentada por recuperación' },
        { '@type': 'Thing', name: 'Bases de datos vectoriales' },
        { '@type': 'Thing', name: 'Chat con documentos' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Herramientas locales de conocimiento y recuperación comparadas (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'ローカル知識・検索ツール比較(2026):RAG、ドキュメントチャット、ベクトルデータベース、ノート、検索',
    seoTitle: 'ローカルRAG・ドキュメントチャット・ベクトルDB比較2026',
    intro:
      `ローカルモデルに自分のドキュメントを扱わせるツールは、RAGフレームワーク・パイプライン、ドキュメント/PDFチャットアプリ、ベクトルデータベース、ノートアプリ連携、ローカル検索・リサーチツールという5つの異なる種類に分かれ、単一の機能一覧ではどれも公平に比較できません。このガイドでは、無料・フリーミアム・有料の${KR_TOTAL}ツールを種類ごとに比較します。比較表は各ツールのPromptQuorumレビューと同じデータから生成されるため、表とレビューは1つのデータソースに基づいています。`,
    metaDescription:
      `ローカルのRAGフレームワーク、ドキュメントチャット、ベクトルDB、ノート連携、検索ツール${KR_TOTAL}件を種類別に比較。ライセンス、Docker、API、ローカルLLM対応を整理しました。`,
    twitterDescription:
      'ローカルRAGフレームワーク、ドキュメントチャット、ベクトルDB、ノートプラグイン、検索ツールを種類別に比較。ローカルLLM対応、Docker、API、ハイブリッド検索を公式ドキュメントから整理。',
    audience:
      '検索拡張生成(RAG)、ドキュメントチャット、ベクトル検索、AIノートをローカルで動かすツールを選びたい開発者、セルフホスト派、プライバシー重視のユーザーで、1つにまとめた一覧ではなくツールの種類ごとに違いを整理して見たい方。',
    readTime: '11分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ローカルRAGツール比較',
    targetKeywords: [
      'ローカル rag 比較',
      'ローカル pdf チャット',
      'chroma qdrant weaviate 比較',
      'ローカル ドキュメントチャット おすすめ',
      'obsidian ai プラグイン ローカル',
      'セルフホスト rag フレームワーク',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorumのディレクトリには、別々に比較すべき5つの種類のローカル知識・検索ツールが${KR_TOTAL}件あります。RAGフレームワーク、ドキュメントチャットアプリ、ベクトルデータベース、ノート連携、ローカル検索です。** まず種類を選び、下の表でその種類のツールを比較してください。`,
    quickAnswerTop: {
      en: {
        question: 'どのローカルRAGまたはドキュメントチャットツールを使うべきか',
        answer:
          'ツールの種類によって異なるため、一度に1つの種類の中で比較してください。ローカルLLMでの利用、Dockerやセルフホスト、API、ハイブリッド検索、ビジュアルビルダー、すでに使っているノートアプリなど、最も重要な条件で選び、各ツールの公式ドキュメントから生成された下の表を活用してください。',
        bullets: [
          `RAGフレームワーク:${SEG['rag-frameworks']}ツールを、ビジュアルビルダー、ローカルLLM、エージェント、ベクトルストア、Docker、APIで比較。`,
          `ドキュメント/PDFチャット:${SEG['document-chat']}ツールを、ローカルLLM、ドキュメント形式、引用、デスクトップアプリ、Docker、APIで比較。`,
          `ベクトルデータベース:${SEG['vector-databases']}ツールを、ハイブリッド検索、メタデータフィルタリング、クラスタリング、Docker、マネージドクラウドで比較。`,
          `ノート連携:${SEG['notes-integrations']}ツールを、対応ノートアプリ、ローカルLLM、セマンティック検索、ノートとのチャットで比較。`,
          `ローカル検索・リサーチ:${SEG['local-search']}ツールを、ローカルLLM、Web検索、自分のファイル、引用で比較。`,
          'ダッシュ(—)は、プロジェクトのドキュメントに記載がないという意味であり、機能がないという意味ではありません。',
        ],
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: '90日間更新のないツール', anchor: 'quiet-projects' },
      { label: 'PromptQuorumの比較方法', anchor: 'how-we-compared' },
      { label: '比較表', anchor: 'comparison-table' },
      { label: 'RAGフレームワーク:違い', anchor: 'rag-differences' },
      { label: 'ドキュメント/PDFチャット:違い', anchor: 'doc-differences' },
      { label: 'ベクトルデータベース:違い', anchor: 'vector-differences' },
      { label: 'ノート連携:違い', anchor: 'notes-differences' },
      { label: 'ローカル検索・リサーチ:違い', anchor: 'search-differences' },
      { label: '表が扱わないこと:検索の基礎', anchor: 'beyond-table' },
      { label: 'ライセンス:「無料」と決めつける前にファイルを読む', anchor: 'licences' },
      { label: 'この比較で分からないこと', anchor: 'limitations' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '出典', anchor: 'sources' },

      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        callouts: [{ type: 'warning', text: `この表の${QUIET_COUNT}ツールは、2026年12月23日までの90日間に記録された更新がなく、保守されていない可能性があります。頼る前に各プロジェクトをご自身で調べてください。ツール・日付・情報源は「90日間更新のないツール」のセクションに一覧しています。` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `ローカルモデルに自分のドキュメントを扱わせるツールは、RAGフレームワーク、ドキュメントチャットアプリ、ベクトルデータベース、ノート連携、ローカル検索という5つの異なる種類があるため、PromptQuorumディレクトリの${KR_TOTAL}ツールは、各ツール自身のレビューと同じツールデータから生成した表を使って、種類ごとに比較します。`,
          },
          {
            type: 'plain-terms',
            text: '開発者向けの部品にあたるツール、ファイルとチャットするための完成したアプリ、検索を成り立たせるベクトルを保存するツール、すでに使っているノートアプリに組み込むツールがあります。データベースとノートプラグインを同じ機能で比べても意味がないため、このガイドでは同じ種類どうしを比較します。',
          },
        ],
        items: [
          `${KR_TOTAL}ツール、5つの種類:RAGフレームワーク・パイプライン(${KR_RAG_FRAMEWORKS})、ドキュメント/PDFチャットアプリ(${KR_DOCUMENT_PDF_CHAT})、ノートアプリ連携(${KR_NOTES_INTEGRATIONS})、ローカル検索・リサーチツール(${KR_LOCAL_SEARCH})、ベクトルデータベース(${KR_VECTOR_DATABASES})。`,
          '表は各ツールのレコードから生成され、レコードは公式のREADMEまたはサイトに基づいています。ダッシュは「ドキュメントに記載なし」の意味であり、「非対応」ではありません。',
          `GitHubによると(2026年12月23日に読み取った内容)、Flowiseとh2oGPTのリポジトリはアーカイブ済み(読み取り専用)です。表のうち${QUIET_COUNT}ツールは、この日付までの90日間に記録された更新がなく、各ツールの日付と情報源とともに次のセクションに一覧しています。`,
          '表のツール名はそれぞれPromptQuorum内の個別レビューにリンクしており、インストール手順や制限事項はそちらで扱っています。',
          `ベクトルデータベースでは${KR_VECTOR_DATABASES}件中${VEC.hybridSearch}件がハイブリッド検索を、${VEC.metadataFilter}件がメタデータフィルタリングを記載しています。RAGフレームワークでは${RAGF.visualBuilder}件がビジュアルビルダーを、${RAGF.localLlm}件がローカルLLM対応を記載しています。`,
          `Onyx、Karakeep、Surfのように複数の種類にまたがるツールもあり、該当する種類のそれぞれに掲載されています。`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: '90日間更新のないツール',
        content: `PromptQuorumは2026年12月23日に、以下のGitHub上のプロジェクトのGitHubページを読み取りました。これらの日付は、GitHubに表示される最新のリリースと、いずれかのブランチへの最新のプッシュのうち、新しい方です。ボットによるプッシュも含みます。表示した日付以降に更新がないプロジェクトは保守されていない可能性があるため、頼る前にリポジトリをご自身で調べてください。表のうち${QUIET_COUNT}ツールには、2026年12月23日までの90日間に記録された更新がありません。GitHub以外で公開されているツールの日付と情報源は、PromptQuorumのディレクトリに記録されたもの(ストアページまたは変更履歴)で、この日付には読み直していません。`,
        items: QUIET('ja'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'PromptQuorumの比較方法',
        content: [
          '各ツールの事実(価格、ライセンス、対応プラットフォーム、ハードウェア要件、種類ごとの属性)は、そのツールのディレクトリレコードに一度だけ保存されます。下の比較表はこのレコードから生成され、ツール自身のレビューも同じレコードを参照するため、両者は1つのデータソースに基づいています。',
          '種類ごとの属性(たとえばローカルLLM対応やハイブリッド検索)は、各プロジェクトの公式READMEまたはサイトから読み取り、そこにある表現どおりに記載しています。ドキュメントに記載がない場合、表は推測せずダッシュを表示します。条件付きの記述(ロードマップのみ、エンタープライズ版、関連プロジェクト、有料プラン)は表から外し、ツールのレビューで扱います。',
          '表に載るのは、PromptQuorumに個別レビューがあるツールだけです。この比較は、自分のハードウェアで動かせるツールやセルフホストできるツールを並べるもので、順位は付けません。適したツールは制約によって変わるためです。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content: '下からツールの種類を選び、行に沿って横に読んでください。ツール名をクリックすると、PromptQuorumの詳細レビューが開きます。',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'RAGフレームワーク:違い',
        items: [
          `**ビジュアルビルダー。** ${WITH('rag-frameworks', 'visualBuilder', 'ja')}は、ビジュアルまたはドラッグ&ドロップ式のワークフロービルダーをドキュメントに記載しています。`,
          `**ローカルLLM。** ${WITH('rag-frameworks', 'localLlm', 'ja')}は、ローカルLLMでの利用をドキュメントに記載しています。`,
          `**エージェント。** ${WITH('rag-frameworks', 'agents', 'ja')}は、エージェント対応をドキュメントに記載しています。`,
          `**複数のベクトルストア。** ${WITH('rag-frameworks', 'multiVector', 'ja')}は、複数のベクトルストアとの連携をドキュメントに記載しています。`,
          `**Dockerとセルフホスト。** ${WITH('rag-frameworks', 'dockerDeploy', 'ja')}は、Dockerまたはセルフホストでのデプロイをドキュメントに記載しています。`,
          `**API。** ${WITH('rag-frameworks', 'apiServer', 'ja')}は、HTTPまたはREST APIをドキュメントに記載しています。`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: 'ドキュメント/PDFチャット:違い',
        items: [
          `**ローカルLLM。** ${WITH('document-chat', 'localLlm', 'ja')}は、ローカルLLMでの利用をドキュメントに記載しています。`,
          `**ドキュメント形式。** ${WITH('document-chat', 'multiFormat', 'ja')}は、複数の対応ファイル形式をドキュメントに記載しています。`,
          `**引用。** ${WITH('document-chat', 'citations', 'ja')}は、回答での情報源の引用をドキュメントに記載しています。`,
          `**デスクトップアプリ。** ${WITH('document-chat', 'desktopApp', 'ja')}は、インストール型のデスクトップアプリをドキュメントに記載しています。`,
          `**Dockerとセルフホスト。** ${WITH('document-chat', 'dockerDeploy', 'ja')}は、Dockerまたはセルフホストでのデプロイをドキュメントに記載しています。`,
          `**API。** ${WITH('document-chat', 'apiServer', 'ja')}は、APIをドキュメントに記載しています。`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: 'ベクトルデータベース:違い',
        items: [
          `**ハイブリッド検索。** ${WITH('vector-databases', 'hybridSearch', 'ja')}は、キーワード検索とベクトル検索を組み合わせたハイブリッド検索をドキュメントに記載しています。`,
          `**メタデータフィルタリング。** ${WITH('vector-databases', 'metadataFilter', 'ja')}は、メタデータによる絞り込みをドキュメントに記載しています。`,
          `**分散デプロイ。** ${WITH('vector-databases', 'clustered', 'ja')}は、分散またはクラスタ構成でのデプロイをドキュメントに記載しています。`,
          `**Dockerとセルフホスト。** ${WITH('vector-databases', 'dockerDeploy', 'ja')}は、Dockerまたはセルフホストでのデプロイをドキュメントに記載しています。`,
          `**マネージドクラウド。** ${WITH('vector-databases', 'managedCloud', 'ja')}は、セルフホストに加えて、ホスト型のクラウド提供をドキュメントに記載しています。`,
          '**ライセンス。** 各ライセンスファイル(2026年12月23日に読み取った内容)によると、Chroma、Milvus、QdrantはApache-2.0です。Weaviateは「wl」ディレクトリ以外のソースコードがBSD-3-Clause、「wl」内のコードは別のエンタープライズライセンスでのみ提供されています。',
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: 'ノート連携:違い',
        items: [
          '**対応ノートアプリ。** Obsidian向けは[BMO Chatbot](/ja/power-local-llm/bmo-chatbot-review)、[Copilot for Obsidian](/ja/power-local-llm/copilot-for-obsidian-review)、[Smart Connections](/ja/power-local-llm/smart-connections-review)および[Text Generator](/ja/power-local-llm/text-generator-review)、Logseq向けは[logseq-copilot](/ja/power-local-llm/logseq-copilot-review)、Joplin向けは[Joplin AI](/ja/power-local-llm/joplin-ai-agent-review)です。[Blinko](/ja/power-local-llm/blinko-review)、[SiYuan](/ja/power-local-llm/siyuan-review)および[Surf](/ja/power-local-llm/surf-review)は、AIを内蔵した独立型のノートアプリです。',
          `**ローカルLLM。** ${WITH('notes-integrations', 'localLlm', 'ja')}は、ローカルLLMでの利用をドキュメントに記載しています。`,
          `**セマンティック検索。** ${WITH('notes-integrations', 'semanticSearch', 'ja')}は、ノートに対するセマンティック検索をドキュメントに記載しています。`,
          `**ノートとのチャット。** ${WITH('notes-integrations', 'chatNotes', 'ja')}は、ノートとのチャットをドキュメントに記載しています。`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: 'ローカル検索・リサーチ:違い',
        items: [
          `**ローカルLLM。** ${WITH('local-search', 'localLlm', 'ja')}は、ローカルLLMでの利用をドキュメントに記載しています。`,
          `**Web検索。** ${WITH('local-search', 'webSearch', 'ja')}は、Web検索をドキュメントに記載しています。`,
          `**自分のファイル。** ${WITH('local-search', 'privateDocs', 'ja')}は、自分のファイルやノートの検索をドキュメントに記載しています。`,
          `**引用。** ${WITH('local-search', 'citations', 'ja')}は、情報源の引用をドキュメントに記載しています。`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: '表が扱わないこと:検索の基礎',
        items: [
          '**ハイブリッド検索と結果の統合。** 各ドキュメント(2026年12月23日に読み取った内容)によると、[Weaviate](https://docs.weaviate.io/weaviate/search/hybrid)はベクトル検索とキーワード(BM25F)検索を組み合わせ、[Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/)は密ベクトルと疎ベクトルの結果をRRFまたはDBSFで統合する方法を説明し、[Milvus](https://milvus.io/docs/multi-vector-search.md)はRRFまたは重み付きランカーによるマルチベクトルのハイブリッド検索を説明しています。PromptQuorumは結果の品質を比較していません。',
          '**埋め込みモデルと言語。** 埋め込みモデルはツールとは別に選ぶものです。[BAAI/bge-m3のモデルカード](https://huggingface.co/BAAI/bge-m3)(2026年12月23日に読み取った内容)によると、このモデルは100を超える作業言語に対応でき、ライセンスはMITと記載されています。PromptQuorumは日本語を含むどの言語でも検索品質を試していません。各ツールがどの埋め込みモデルを使えるかを調べてください。',
          '**チャンク分割とドキュメント解析。** ツールがファイルをどう解析してチャンクに分けるかで、取得される内容が変わることがあります。[RAGFlowのREADME](https://github.com/infiniflow/ragflow)(2026年12月23日に読み取った内容)によると、RAGFlowはテンプレートベースのチャンク分割と、人が介入できるチャンク分割の可視化を備えています。表の「ドキュメント形式」はプロジェクトが記載する形式だけを示しており、スキャン文書や表の解析品質はPromptQuorumでは試していません。',
          '**自分のドキュメントでの品質。** [RagasのREADME](https://github.com/explodinggradients/ragas)(2026年12月23日に読み取った内容)には、LLMアプリケーションを評価するための客観的な指標とテストデータの生成が説明されています。PromptQuorumは、掲載ツールに対してRagasなどの評価を実施していません。自分のドキュメントから作った少数の質問セットは、2つの候補を決める前に比べる一つの方法です。',
          '**ネットワーク通信。** 「ローカル」はモデルとインデックスが動く場所を指し、ツールがどんな接続を行うかを示すものではありません。モデルのダウンロード、テレメトリ、ホスト型API、サーバーが待ち受けるネットワークアドレスについては、各ツールのドキュメントを読んでください。PromptQuorumは掲載ツールのネットワーク通信を測定していません。',
        ],
      },
      licences: {
        id: 'licences',
        title: 'ライセンス:「無料」と決めつける前にファイルを読む',
        content: 'PromptQuorumは2026年12月23日に、以下の4プロジェクトのLICENSEファイルを読み取りました。これは法的助言ではありません。業務で使う前に、ファイル全文を読んでください。',
        items: [
          '**Dify。** [LICENSEファイル](https://github.com/langgenius/dify/blob/main/LICENSE)によると、Difyは追加条件付きの「a modified version of the Apache License 2.0」でライセンスされています。ファイルには、Difyの書面による許可なくソースコードからマルチテナント環境を運用する場合、またはフロントエンドのロゴや著作権表示を削除・変更する場合は商用ライセンスが必要と書かれています(フロントエンドを伴わない利用は対象外)。',
          '**FastGPT。** [LICENSEファイル](https://github.com/labring/FastGPT/blob/main/LICENSE)によると、FastGPTは追加条件付きのApache License 2.0でライセンスされています。書面による許可なくソースコードからFastGPTに類似したマルチテナントSaaSを運用する場合、またはFastGPTのコンソールのロゴや著作権表示を削除・変更する場合は、提供元の商用ライセンスが必要です。',
          '**Onyx。** [LICENSEファイル](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE)によると、「ee」ディレクトリ内のコンテンツはOnyx Enterprise Licenseの下にあり、それ以外のコンテンツは「MIT Expat」ライセンスで提供されています。',
          '**Weaviate。** [LICENSEファイル](https://github.com/weaviate/weaviate/blob/main/LICENSE)によると、「wl」ディレクトリ以外のソースコードはBSD-3-Clauseライセンス、「wl」内のコードは別のエンタープライズライセンスでのみ提供されています。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'この比較で分からないこと',
        items: [
          'この比較が扱うのはドキュメントに記載された機能であり、品質ではありません。回答の精度、インデックス作成の速度、スケーラビリティについては何も示していません。PromptQuorumは、掲載ツールについてこれらを測定していません。',
          'ダッシュは、PromptQuorumが読み取ったドキュメントにある記載の空白であり、否定的な結果ではありません。READMEに書かれていなくても、その機能に対応しているツールがあるかもしれません。',
          'GitHubによると(2026年12月23日に読み取った内容)、Flowiseとh2oGPTのリポジトリはアーカイブ済み(読み取り専用)で、変更を受け付けていません。新しいプロジェクトで選ぶ前に、各ツールのレビューをご覧ください。',
          'ツールの変化は速いです。各ツールのレビューには対象バージョンが書かれており、このガイドはレビューが更新されるたびに更新します。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'RAGフレームワーク、ドキュメントチャットアプリ、ベクトルデータベースの違いは何ですか?',
            a: 'RAGフレームワークは、検索拡張パイプラインを構築するための開発者向けツールキットです。ドキュメントチャットアプリは、ファイルについて質問するための完成したアプリケーションです。ベクトルデータベースは、類似検索を成り立たせる数値の埋め込みを保存するもので、通常は前の2つの内部の部品として使われます。それぞれ役割が異なるため、別々に比較しています。',
          },
          {
            q: '比較表のダッシュは何を意味しますか?',
            a: 'プロジェクト自身のドキュメントにその属性の記載がないという意味です。機能がないという意味ではありません。ツールのレビューやリポジトリを調べてください。',
          },
          {
            q: 'なぜ同じツールが複数回登場するのですか?',
            a: '一部のツールは、ノートアプリに組み込めて検索もできるツールのように、複数の役割を持ちます。そのため、該当する種類のそれぞれに、その種類に当てはまる属性とともに掲載しています。',
          },
          {
            q: 'これらのツールにアフィリエイトリンクはありますか?',
            a: 'いいえ。執筆時点で、PromptQuorumはこの比較に掲載されているどのツールともアフィリエイト関係がなく、ここにあるリンクから手数料が発生することもありません。',
          },
          {
            q: 'この比較はどのくらいの頻度で更新されますか?',
            a: '年に2回、および掲載ツールのレビューが更新されるたびに更新されます。表がそれらのレビューと同じデータから生成されているためです。',
          },
          {
            q: '自分でRAGパイプラインを組むべきですか、それとも完成したツールを使うべきですか。',
            a: '何を届けたいかによります。ドキュメントチャットアプリは、ファイルについて質問できる完成したアプリです。フレームワークとベクトルデータベースの組み合わせは、検索を自社の製品に組み込む必要がある場合の選択肢で、その場合は解析、評価、保守も自分で担います。PromptQuorumは、自作パイプラインと完成したツールのコストや品質を比較していません。決める前に、自分のドキュメントで2つの候補を試してください。',
          },
          {
            q: 'これらのツールのうち、ナレッジグラフやGraphRAGを記載しているのはどれですか。',
            a: '各READMEによると(2026年12月23日に読み取った内容)、[cognee](https://github.com/topoteretes/cognee)はドキュメント、コード、会話をセルフホストのナレッジグラフにする機能を説明し、[RAGFlow](https://github.com/infiniflow/ragflow)はグラフなどの構造を生成する「Knowledge Compilation」機能を挙げています。RAGFlowのREADMEにGraphRAGという語は使われていません。 [Kotaemon](/ja/power-local-llm/kotaemon-review)のREADMEは、例として提供されるGraphRAGインデックス作成パイプラインを説明しており、NanoGraphRAGとMicrosoft GraphRAGを扱う「Setup GraphRAG」の節があります。PromptQuorumは、この日付の時点でレビュー済みツールの中にGraphRAG専用のプロジェクトを見つけておらず、表はグラフ機能を比較していません。',
          },
          {
            q: 'これらのツールは日本語のドキュメントでも使えますか。',
            a: '表には言語の属性がないため、記載はありません。対応状況は、ツール単体よりも、接続する埋め込みモデルとLLMに左右されます。[BAAI/bge-m3のモデルカード](https://huggingface.co/BAAI/bge-m3)(2026年12月23日に読み取った内容)によると、このモデルは100を超える作業言語に対応できます。PromptQuorumは、日本語を含むどの言語でも検索品質を試していません。どの埋め込みモデルを使えるかは、各ツールのドキュメントで調べてください。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '各ツールの公式READMEまたはウェブサイト(そのツールのPromptQuorumレビューに記載。比較表からリンク)。',
          '[PromptQuorumローカルAIアプリディレクトリ](/ja/directory) — 表の各行の生成元となるレコード。',
          '掲載したGitHub公開プロジェクトのGitHubページ(2026年12月23日に読み取った内容)。',
          '[Dify](https://github.com/langgenius/dify/blob/main/LICENSE)、[FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE)、[Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE)、[Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE)のLICENSEファイル(2026年12月23日に読み取った内容)。',
          '[Weaviate](https://docs.weaviate.io/weaviate/search/hybrid)、[Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/)、[Milvus](https://milvus.io/docs/multi-vector-search.md)のハイブリッド検索に関するドキュメント(2026年12月23日に読み取った内容)。',
          '[BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3)のモデルカード、[RAGFlow](https://github.com/infiniflow/ragflow)、[cognee](https://github.com/topoteretes/cognee)、[Ragas](https://github.com/explodinggradients/ragas)のREADME(2026年12月23日に読み取った内容)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          `[ローカルソフトウェアディレクトリ](/ja/directory) — ${TOTAL_APP_COUNT}件のローカルAIアプリを一覧し、カテゴリで絞り込めます。`,
          '[ローカル推論エンジン・ランタイム・ゲートウェイ比較](/ja/power-local-llm/local-llm-run-serve-compared) — モデルを動かすツールについての同様の比較。',
          '[ローカル画像・動画・ビジョンツール比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像生成とビジョンモデルについての同様の比較。',
          '[ローカルRAGツールのおすすめ](/ja/local-llms/best-local-rag-tools) — Open WebUI、AnythingLLM、LlamaIndex、LangChain、ベクトルデータベースを1本のガイドで。',
          '[AnythingLLM・PrivateGPT・Open WebUI比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 3つのドキュメントチャットツールの直接比較。',
          '[ローカルAI検索アプリ比較：種類・対応環境・ライセンスの違い](/ja/power-local-llm/local-ai-search-apps-compared) — ファイル・ノート・Webを検索するアプリを、より詳しく比較したガイド。',
          '[ローカルAIノートアプリの比較：種類・保存場所・対応プラットフォーム](/ja/power-local-llm/local-ai-notes-apps-compared) — ローカルAIを使うノートアプリを、より詳しく比較したガイド。',
          '[ローカルAI検索アプリおすすめ8選：ファイル・ノート・Webを検索](/ja/power-local-llm/best-local-ai-search-apps) — ファイル・ノート・Web検索向けのおすすめリスト。',
          '[ローカルAIノートアプリとプラグインのおすすめ8選：Obsidianほか](/ja/power-local-llm/best-local-ai-notes-apps) — Obsidianを含むノートアプリとプラグイン向けのおすすめリスト。',
          '[ローカルAIアプリ（内蔵RAG対応）：ファイルとチャット](/ja/power-local-llm/local-ai-app-with-built-in-rag) — 内蔵RAGでファイルとチャットできるアプリ。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ローカル知識・検索ツール比較(2026):RAG、ドキュメントチャット、ベクトルデータベース、ノート、検索',
      description:
        `ローカルの知識・検索ツール${KR_TOTAL}種を比較:RAGフレームワーク、ドキュメントチャット、ベクトルデータベース、ノート連携、検索を公式ドキュメントから整理。`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'ja',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'ローカルRAG・検索ツールを選ぶ開発者とセルフホスト派' },
      about: [
        { '@type': 'Thing', name: '検索拡張生成(RAG)' },
        { '@type': 'Thing', name: 'ベクトルデータベース' },
        { '@type': 'Thing', name: 'ドキュメントチャット' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'ローカル知識・検索ツール比較(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: '本地知识与检索工具对比(2026):RAG、文档对话、向量数据库、笔记与搜索',
    seoTitle: '本地RAG、文档对话与向量数据库工具对比2026',
    intro:
      `让本地模型处理你自己文档的工具分为五种不同类型——RAG框架与流水线、文档与PDF对话应用、向量数据库、笔记应用集成,以及本地搜索与研究工具——没有任何单一的功能清单能公平地比较它们。本指南逐类对比${KR_TOTAL}款免费、免费增值及付费工具,所用对比表与每款工具各自的PromptQuorum点评生成自同一份数据,因此表格与点评依据同一个数据来源。`,
    metaDescription:
      `按类型对比${KR_TOTAL}款本地RAG框架、文档对话应用、向量数据库、笔记插件与搜索工具,涵盖许可证、Docker、API、本地LLM支持,数据取自各工具官方文档。`,
    twitterDescription:
      '按类型对比本地RAG框架、文档对话应用、向量数据库、笔记插件与搜索工具——本地LLM支持、Docker、API、混合搜索——均取自官方文档。',
    audience:
      '选择工具在本地运行检索增强生成、文档对话、向量搜索或AI笔记的开发者、自托管用户和注重隐私的用户,他们希望按工具类型逐一了解差异,而不是一份混杂的清单。',
    readTime: '阅读约11分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '本地RAG工具对比',
    targetKeywords: [
      '本地rag对比',
      '本地与pdf对话',
      'chroma vs qdrant vs weaviate',
      '最佳本地文档对话',
      'obsidian本地ai插件',
      '自托管rag框架',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorum目录收录了${KR_TOTAL}款本地知识与检索工具,分为五种需要分别对比的类型:RAG框架、文档对话应用、向量数据库、笔记集成和本地搜索。** 请先选定类型,再在下方表格中对比该类型的工具。`,
    quickAnswerTop: {
      en: {
        question: '我应该使用哪款本地RAG或文档对话工具?',
        answer:
          '这取决于工具的类型,因此请一次只在同一类型内比较。按对你最重要的限制条件来选择——是否支持本地LLM、Docker或自托管、API、混合搜索、可视化构建器,或者你已在使用的笔记应用——并使用下方由各工具官方文档生成的表格。',
        bullets: [
          `RAG框架:对${SEG['rag-frameworks']}款工具在可视化构建器、本地LLM、智能体、向量存储、Docker和API方面进行对比。`,
          `文档与PDF对话:对${SEG['document-chat']}款工具在本地LLM、文档格式、引用来源、桌面应用、Docker和API方面进行对比。`,
          `向量数据库:对${SEG['vector-databases']}款工具在混合搜索、元数据过滤、集群部署、Docker和托管云方面进行对比。`,
          `笔记集成:对${SEG['notes-integrations']}款工具在所支持的笔记应用、本地LLM、语义搜索和与笔记对话方面进行对比。`,
          `本地搜索与研究:对${SEG['local-search']}款工具在本地LLM、网络搜索、你自己的文件和引用来源方面进行对比。`,
          '破折号(—)表示项目文档未说明该项,而不是表示缺少该功能。',
        ],
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '90天内无更新的工具', anchor: 'quiet-projects' },
      { label: 'PromptQuorum如何对比', anchor: 'how-we-compared' },
      { label: '对比表', anchor: 'comparison-table' },
      { label: 'RAG框架:差异所在', anchor: 'rag-differences' },
      { label: '文档与PDF对话:差异所在', anchor: 'doc-differences' },
      { label: '向量数据库:差异所在', anchor: 'vector-differences' },
      { label: '笔记集成:差异所在', anchor: 'notes-differences' },
      { label: '本地搜索与研究:差异所在', anchor: 'search-differences' },
      { label: '表格未涵盖的内容:检索基础', anchor: 'beyond-table' },
      { label: '许可证:先读文件,再判断是否“免费”', anchor: 'licences' },
      { label: '本对比无法告诉你的事', anchor: 'limitations' },
      { label: '常见问题', anchor: 'faq' },
      { label: '资料来源', anchor: 'sources' },

      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        callouts: [{ type: 'warning', text: `本表中有${QUIET_COUNT}款工具在2026年12月23日之前的90天内没有记录到更新,可能已不再维护。依赖之前请自行查看各项目;工具、日期和来源列在“90天内无更新的工具”一节。` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `让本地模型处理你自己文档的工具有五种不同类型——RAG框架、文档对话应用、向量数据库、笔记集成和本地搜索——因此PromptQuorum目录中的${KR_TOTAL}款工具按类型分别比较,所用表格与每款工具各自的点评生成自同一份工具数据。`,
          },
          {
            type: 'plain-terms',
            text: '有些工具是面向开发者的构建模块,有些是与你的文件对话的现成应用,有些负责存储让搜索得以运作的向量,还有些则接入你已在使用的笔记应用。把数据库与笔记插件放在同样的功能上比较毫无意义,所以本指南只在同类之间比较。',
          },
        ],
        items: [
          `${KR_TOTAL}款工具,五种类型:RAG框架与流水线(${KR_RAG_FRAMEWORKS}款)、文档与PDF对话应用(${KR_DOCUMENT_PDF_CHAT}款)、笔记应用集成(${KR_NOTES_INTEGRATIONS}款)、本地搜索与研究工具(${KR_LOCAL_SEARCH}款)以及向量数据库(${KR_VECTOR_DATABASES}款)。`,
          '表格由每款工具的记录生成,记录依据其官方README或网站;短横线表示“文档中未说明”,而不是“不支持”。',
          `据GitHub(2026年12月23日读取),Flowise与h2oGPT的仓库已归档(只读)。表格中有${QUIET_COUNT}款工具在该日期之前的90天内没有记录到更新,连同各自的日期和来源列在下一节。`,
          '表格中的每个工具名都链接到PromptQuorum上该工具自己的点评,安装步骤和限制都在点评中说明。',
          `向量数据库中,${KR_VECTOR_DATABASES}款里有${VEC.hybridSearch}款记载了混合搜索,${VEC.metadataFilter}款记载了元数据过滤;RAG框架中,${RAGF.visualBuilder}款记载了可视化构建器,${RAGF.localLlm}款记载了对本地LLM的支持。`,
          `Onyx、Karakeep和Surf等若干工具属于不止一种类型,并在每种类型中都会出现。`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: '90天内无更新的工具',
        content: `PromptQuorum于2026年12月23日读取了下列托管在GitHub上的项目的GitHub页面。对这些项目,每个日期取GitHub显示的最近一次发布与最近一次向任意分支推送中较晚的一个;机器人的推送也计入。自所示日期以来没有更新的项目可能已不再维护,依赖它之前请自行查看其仓库。表格中有${QUIET_COUNT}款工具在2026年12月23日之前的90天内没有记录到更新。对托管在其他平台的工具,日期和来源取自PromptQuorum目录中的记录(商店页面或更新日志),在该日期没有重新读取。`,
        items: QUIET('zh'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'PromptQuorum如何对比',
        content: [
          '每款工具的事实——价格、许可证、平台、硬件需求以及所属类别的专属属性——只在该工具的目录记录中保存一次。下方的对比表由这些记录生成,工具自己的点评也依据同一条记录,因此两者依据同一个数据来源。',
          '各类别的专属属性(例如本地LLM支持或混合搜索)读取自各项目的官方README或网站,并沿用其中的原话。文档没有说明时,表格显示短横线而不是猜测;当某项说法附有限定条件(仅在路线图中、企业版、配套项目或付费档),该属性不放入表格,而在该工具的点评中说明。',
          '表格中只有在PromptQuorum上有自己点评的工具。这份对比列出的是可在你自己的硬件上运行或可自托管的工具,不做排名,因为合适的工具取决于你的限制条件。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content: '请先在下方选择一种工具类型,然后横向阅读一行。点击工具名称即可打开其完整的PromptQuorum点评。',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'RAG框架:差异所在',
        items: [
          `**可视化构建器。**${WITH('rag-frameworks', 'visualBuilder', 'zh')}记载了可视化或拖拽式工作流构建器。`,
          `**本地LLM。**${WITH('rag-frameworks', 'localLlm', 'zh')}记载了对本地LLM的支持。`,
          `**智能体。**${WITH('rag-frameworks', 'agents', 'zh')}记载了对智能体的支持。`,
          `**多种向量存储。**${WITH('rag-frameworks', 'multiVector', 'zh')}记载了与多种向量存储的集成。`,
          `**Docker与自托管。**${WITH('rag-frameworks', 'dockerDeploy', 'zh')}记载了Docker或自托管部署。`,
          `**API。**${WITH('rag-frameworks', 'apiServer', 'zh')}记载了HTTP或REST API。`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: '文档与PDF对话:差异所在',
        items: [
          `**本地LLM。**${WITH('document-chat', 'localLlm', 'zh')}记载了对本地LLM的支持。`,
          `**文档格式。**${WITH('document-chat', 'multiFormat', 'zh')}记载了对多种文件格式的支持。`,
          `**引用来源。**${WITH('document-chat', 'citations', 'zh')}记载了在回答中引用来源。`,
          `**桌面应用。**${WITH('document-chat', 'desktopApp', 'zh')}记载了可安装的桌面应用。`,
          `**Docker与自托管。**${WITH('document-chat', 'dockerDeploy', 'zh')}记载了Docker或自托管部署。`,
          `**API。**${WITH('document-chat', 'apiServer', 'zh')}记载了API。`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: '向量数据库:差异所在',
        items: [
          `**混合搜索。**${WITH('vector-databases', 'hybridSearch', 'zh')}记载了关键词与向量的混合搜索。`,
          `**元数据过滤。**${WITH('vector-databases', 'metadataFilter', 'zh')}记载了按元数据过滤。`,
          `**分布式部署。**${WITH('vector-databases', 'clustered', 'zh')}记载了分布式或集群部署。`,
          `**Docker与自托管。**${WITH('vector-databases', 'dockerDeploy', 'zh')}记载了Docker或自托管部署。`,
          `**托管云。**${WITH('vector-databases', 'managedCloud', 'zh')}除自托管外还记载了托管云服务。`,
          '**许可证。** 据各自的许可证文件(2026年12月23日读取),Chroma、Milvus和Qdrant为Apache-2.0;Weaviate在“wl”目录之外的源代码为BSD-3-Clause,目录内的代码仅以单独的企业许可提供。',
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: '笔记集成:差异所在',
        items: [
          '**所支持的笔记应用。**[BMO Chatbot](/zh/power-local-llm/bmo-chatbot-review)、[Copilot for Obsidian](/zh/power-local-llm/copilot-for-obsidian-review)、[Smart Connections](/zh/power-local-llm/smart-connections-review)和[Text Generator](/zh/power-local-llm/text-generator-review)适用于Obsidian;[logseq-copilot](/zh/power-local-llm/logseq-copilot-review)适用于Logseq;[Joplin AI](/zh/power-local-llm/joplin-ai-agent-review)适用于Joplin;[Blinko](/zh/power-local-llm/blinko-review)、[SiYuan](/zh/power-local-llm/siyuan-review)和[Surf](/zh/power-local-llm/surf-review)是内置AI的独立笔记应用。',
          `**本地LLM。**${WITH('notes-integrations', 'localLlm', 'zh')}记载了对本地LLM的支持。`,
          `**语义搜索。**${WITH('notes-integrations', 'semanticSearch', 'zh')}记载了对笔记的语义搜索。`,
          `**与你的笔记对话。**${WITH('notes-integrations', 'chatNotes', 'zh')}记载了与你的笔记对话。`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: '本地搜索与研究:差异所在',
        items: [
          `**本地LLM。**${WITH('local-search', 'localLlm', 'zh')}记载了对本地LLM的支持。`,
          `**网络搜索。**${WITH('local-search', 'webSearch', 'zh')}记载了搜索网络。`,
          `**你自己的文件。**${WITH('local-search', 'privateDocs', 'zh')}记载了搜索你自己的文件或笔记。`,
          `**引用来源。**${WITH('local-search', 'citations', 'zh')}记载了引用来源。`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: '表格未涵盖的内容:检索基础',
        items: [
          '**混合搜索与结果融合。** 据各自文档(2026年12月23日读取),[Weaviate](https://docs.weaviate.io/weaviate/search/hybrid)把向量搜索与关键词(BM25F)搜索结合起来,[Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/)说明了用RRF或DBSF融合稠密与稀疏结果,[Milvus](https://milvus.io/docs/multi-vector-search.md)说明了使用RRF或加权排序器的多向量混合搜索。PromptQuorum没有对比它们的结果质量。',
          '**嵌入模型与语言。** 嵌入模型是独立于工具之外的选择。据[BAAI/bge-m3模型卡](https://huggingface.co/BAAI/bge-m3)(2026年12月23日读取),该模型可支持100多种工作语言,许可证为MIT。PromptQuorum没有测试中文或其他任何语言的检索质量;请查看各工具允许使用哪些嵌入模型。',
          '**分块与文档解析。** 工具如何解析文件并切分成块,会影响检索到的内容。据[RAGFlow的README](https://github.com/infiniflow/ragflow)(2026年12月23日读取),RAGFlow提供基于模板的分块,以及允许人工干预的文本分块可视化。表格中的“文档格式”属性只列出项目文档中写明的格式;PromptQuorum没有测试扫描件或表格的解析质量。',
          '**在你自己文档上的质量。** [Ragas的README](https://github.com/explodinggradients/ragas)(2026年12月23日读取)说明了用于评估LLM应用的客观指标和测试数据生成。PromptQuorum没有对所列工具运行Ragas或其他评估。用你自己的文档整理一小组问题,是在定下之前比较两个候选工具的一种办法。',
          '**网络流量。** “本地”指模型和索引运行的位置,而不是工具会建立哪些连接。关于模型下载、遥测、托管API以及服务器监听的网络地址,请阅读各工具的文档。PromptQuorum没有测量所列工具的网络流量。',
        ],
      },
      licences: {
        id: 'licences',
        title: '许可证:先读文件,再判断是否“免费”',
        content: 'PromptQuorum于2026年12月23日读取了下列四个项目的LICENSE文件。这不是法律意见;在商业使用某款工具之前,请阅读完整文件。',
        items: [
          '**Dify。** 据其[LICENSE文件](https://github.com/langgenius/dify/blob/main/LICENSE),Dify采用附加条件的“a modified version of the Apache License 2.0”许可。文件写明:未经Dify书面授权,基于源代码运营多租户环境,或删除、修改前端中的徽标或版权信息,需要获得商业许可(不涉及前端的使用不在此限)。',
          '**FastGPT。** 据其[LICENSE文件](https://github.com/labring/FastGPT/blob/main/LICENSE),FastGPT采用附加条件的Apache License 2.0许可:未经书面授权,基于源代码运营类似FastGPT的多租户SaaS服务,或删除、修改FastGPT控制台中的徽标或版权信息,需要获得出品方的商业许可。',
          '**Onyx。** 据其[LICENSE文件](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE),“ee”目录下的内容采用Onyx Enterprise License,这些目录之外的内容采用“MIT Expat”许可。',
          '**Weaviate。** 据其[LICENSE文件](https://github.com/weaviate/weaviate/blob/main/LICENSE),“wl”目录之外的源代码采用BSD-3-Clause许可,“wl”目录内的代码仅以单独的企业许可提供。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '本对比无法告诉你的事',
        items: [
          '它比较的是文档中记载的功能,而不是质量。它无法说明回答有多准确、索引速度有多快,或者某款工具的扩展性如何——PromptQuorum并未对所列工具测量过这些方面。',
          '短横线表示PromptQuorum所读文档中的空白,而不是否定性的结论。有些工具可能支持其README没有提到的功能。',
          '据GitHub(2026年12月23日读取),Flowise与h2oGPT的仓库已归档(只读),不再接受更改。为新项目选用之前,请先查看各工具的点评。',
          '工具变化很快。每款工具的点评都写明其所涵盖的版本,点评更新时本指南也会随之更新。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'RAG框架、文档对话应用和向量数据库有什么区别?',
            a: 'RAG框架是用于构建检索增强流水线的开发者工具包。文档对话应用是用于就你的文件提问的现成应用。向量数据库存储让相似度搜索得以运作的数值嵌入,通常是前两者内部的一个组件。它们承担不同的工作,因此分别进行比较。',
          },
          {
            q: '对比表中的破折号是什么意思?',
            a: '它表示项目自己的文档没有说明该属性。这并不表示缺少该功能;请查看该工具的点评或其代码仓库。',
          },
          {
            q: '为什么有的工具会出现不止一次?',
            a: '有些工具承担不止一种工作——例如同时也能接入笔记应用的搜索工具——因此它们会列在所属的每个类型下,并附上适用于该类型的属性。',
          },
          {
            q: '这些工具有联盟链接吗?',
            a: '没有。在撰写本文时,PromptQuorum与本对比中的任何工具都没有联盟关系,这里的任何链接也都不会带来佣金。',
          },
          {
            q: '这份对比多久更新一次?',
            a: '每年更新两次,并且每当所列工具之一的点评更新时也会更新,因为表格与这些点评生成自同一份数据。',
          },
          {
            q: '我应该自己搭建RAG流水线,还是使用现成工具?',
            a: '这取决于你要交付什么。文档对话应用是可直接就文件提问的现成应用;框架加向量数据库则适用于需要把检索嵌入你自己产品的情形,这时解析、评估和维护也要由你承担。PromptQuorum没有对比自建流水线与现成工具的成本或质量,因此在定下之前,请用你自己的文档试用两个候选工具。',
          },
          {
            q: '这些工具中哪些记载了知识图谱或GraphRAG功能?',
            a: '据各自README(2026年12月23日读取),[cognee](https://github.com/topoteretes/cognee)说明可把文档、代码和对话转为自托管的知识图谱,[RAGFlow](https://github.com/infiniflow/ragflow)列出了可生成图谱等结构的“Knowledge Compilation”功能。RAGFlow的README没有使用GraphRAG一词。 [Kotaemon](/zh/power-local-llm/kotaemon-review)的README介绍了作为示例提供的GraphRAG索引流程,并有一节“Setup GraphRAG”,涵盖NanoGraphRAG和Microsoft GraphRAG。截至该日期,PromptQuorum在已点评的工具中没有找到专门的GraphRAG项目,表格也没有对比图谱功能。',
          },
          {
            q: '这些工具能处理中文文档吗?',
            a: '表格没有语言属性,因此没有说明。支持情况主要取决于你连接的嵌入模型和LLM,而不只是工具本身。据[BAAI/bge-m3模型卡](https://huggingface.co/BAAI/bge-m3)(2026年12月23日读取),该模型可支持100多种工作语言;PromptQuorum没有测试中文或其他任何语言的检索质量。请查阅工具文档,了解它允许使用哪些嵌入模型。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '每款工具的官方README或网站,列于该工具的PromptQuorum点评中(可从对比表链接进入)。',
          '[PromptQuorum本地AI应用目录](/zh/directory)——表格每一行所生成自的记录。',
          '所列托管在GitHub上的项目的GitHub页面,2026年12月23日读取。',
          '[Dify](https://github.com/langgenius/dify/blob/main/LICENSE)、[FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE)、[Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE)和[Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE)的LICENSE文件,2026年12月23日读取。',
          '[Weaviate](https://docs.weaviate.io/weaviate/search/hybrid)、[Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/)和[Milvus](https://milvus.io/docs/multi-vector-search.md)关于混合搜索的文档,2026年12月23日读取。',
          '[BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3)的模型卡,以及[RAGFlow](https://github.com/infiniflow/ragflow)、[cognee](https://github.com/topoteretes/cognee)和[Ragas](https://github.com/explodinggradients/ragas)的README,2026年12月23日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          `[本地软件目录](/zh/directory)——浏览全部${TOTAL_APP_COUNT}款本地AI应用,并按类别筛选。`,
          '[本地推理引擎、运行时与网关对比](/zh/power-local-llm/local-llm-run-serve-compared)——针对运行模型的工具所做的同类对比。',
          '[本地图像、视频与视觉工具对比](/zh/power-local-llm/local-llm-images-video-compared)——针对图像生成与视觉模型所做的同类对比。',
          '[最佳本地RAG工具](/zh/local-llms/best-local-rag-tools)——Open WebUI、AnythingLLM、LlamaIndex、LangChain和向量数据库合在一份指南里。',
          '[AnythingLLM、PrivateGPT与Open WebUI对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag)——三款文档对话工具的直接对比。',
          '[本地 AI 搜索应用对比：类型、平台与许可证](/zh/power-local-llm/local-ai-search-apps-compared)——对用于搜索文件、笔记和网页的应用做更细致的对比。',
          '[本地AI笔记应用对比：类型、存储位置与平台](/zh/power-local-llm/local-ai-notes-apps-compared)——对使用本地AI的笔记应用做更细致的对比。',
          '[最佳本地 AI 搜索应用：8款适合搜索文件、笔记和网页的推荐](/zh/power-local-llm/best-local-ai-search-apps)——适合搜索文件、笔记和网页的应用推荐清单。',
          '[本地AI笔记应用与插件推荐：Obsidian等8款精选](/zh/power-local-llm/best-local-ai-notes-apps)——适合笔记应用和插件（含Obsidian）的推荐清单。',
          '[内置RAG的本地AI应用：与文件聊天](/zh/power-local-llm/local-ai-app-with-built-in-rag)——内置RAG、可与自己文件对话的应用。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '本地知识与检索工具对比(2026):RAG、文档对话、向量数据库、笔记与搜索',
      description:
        `并排对比${KR_TOTAL}款本地知识与检索工具:RAG框架、文档对话、向量数据库、笔记集成与搜索,均取自官方文档。`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'zh',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '选择本地RAG与检索工具的开发者和自托管用户' },
      about: [
        { '@type': 'Thing', name: '检索增强生成' },
        { '@type': 'Thing', name: '向量数据库' },
        { '@type': 'Thing', name: '文档对话' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: '本地知识与检索工具对比(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'Ferramentas locais de conhecimento e recuperação comparadas (2026): RAG, documentos, bancos vetoriais, notas e busca',
    seoTitle: 'RAG local, chat com documentos e bancos vetoriais 2026',
    intro:
      `As ferramentas que permitem a um modelo local trabalhar com os seus próprios documentos são de cinco tipos diferentes — frameworks e pipelines RAG, apps de chat com documentos e PDF, bancos de dados vetoriais, integrações com apps de notas e ferramentas locais de busca e pesquisa — e nenhuma lista de recursos única as compara de forma justa. Este guia compara ${KR_TOTAL} ferramentas gratuitas, freemium e pagas, um tipo de cada vez, com uma tabela comparativa gerada a partir dos mesmos dados que a análise própria de cada ferramenta na PromptQuorum, de modo que a tabela e as análises se baseiam em uma única fonte de dados.`,
    metaDescription:
      `Compare ${KR_TOTAL} frameworks RAG, apps de chat com documentos, bancos vetoriais, plugins de notas e busca locais por tipo: licenças, Docker, API e LLMs locais.`,
    twitterDescription:
      'Frameworks RAG locais, apps de chat com documentos, bancos vetoriais, plugins de notas e ferramentas de busca comparados por tipo — suporte a LLMs locais, Docker, API, busca híbrida — segundo a documentação oficial.',
    audience:
      'Desenvolvedores, usuários que hospedam os próprios serviços e pessoas atentas à privacidade que escolhem ferramentas para executar localmente geração aumentada por recuperação, chat com documentos, busca vetorial ou notas com IA, e que querem as diferenças apresentadas por tipo de ferramenta, e não em uma lista única misturada.',
    readTime: '11 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ferramentas RAG locais comparadas',
    targetKeywords: [
      'comparação de rag local',
      'conversar com pdf localmente',
      'chroma vs qdrant vs weaviate',
      'melhor chat com documentos local',
      'plugins de ia para obsidian locais',
      'framework rag auto-hospedado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**O diretório da PromptQuorum reúne ${KR_TOTAL} ferramentas locais de conhecimento e recuperação em cinco tipos comparados separadamente: frameworks RAG, chat com documentos, bancos vetoriais, integrações com notas e busca local.**`,
    quickAnswerTop: {
      en: {
        question: 'Qual ferramenta local de RAG ou chat com documentos devo usar?',
        answer:
          'Depende do tipo de ferramenta, então compare um tipo de cada vez. Escolha pela restrição que mais importa — trabalhar com LLMs locais, Docker ou auto-hospedagem, uma API, busca híbrida, um construtor visual ou qual app de notas você já usa — e use a tabela abaixo, gerada a partir da documentação oficial de cada ferramenta.',
        bullets: [
          `Frameworks RAG: ${SEG['rag-frameworks']} ferramentas comparadas em construtor visual, LLMs locais, agentes, bancos vetoriais, Docker e API.`,
          `Chat com documentos e PDFs: ${SEG['document-chat']} ferramentas comparadas em LLMs locais, formatos de documento, citações, app de desktop, Docker e API.`,
          `Bancos de dados vetoriais: ${SEG['vector-databases']} ferramentas comparadas em busca híbrida, filtragem por metadados, clusterização, Docker e nuvem gerenciada.`,
          `Integrações com notas: ${SEG['notes-integrations']} ferramentas comparadas em qual app de notas, LLMs locais, busca semântica e chat com as notas.`,
          `Busca e pesquisa locais: ${SEG['local-search']} ferramentas comparadas em LLMs locais, busca na web, seus próprios arquivos e citações.`,
          'Um traço (—) significa que a documentação do projeto não informa esse item, e não que o recurso não exista.',
        ],
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Ferramentas sem atualização em 90 dias', anchor: 'quiet-projects' },
      { label: 'Como a PromptQuorum comparou', anchor: 'how-we-compared' },
      { label: 'Tabela comparativa', anchor: 'comparison-table' },
      { label: 'Frameworks RAG: o que muda', anchor: 'rag-differences' },
      { label: 'Chat com documentos e PDFs: o que muda', anchor: 'doc-differences' },
      { label: 'Bancos de dados vetoriais: o que muda', anchor: 'vector-differences' },
      { label: 'Integrações com notas: o que muda', anchor: 'notes-differences' },
      { label: 'Busca e pesquisa locais: o que muda', anchor: 'search-differences' },
      { label: 'O que a tabela não cobre: fundamentos da recuperação', anchor: 'beyond-table' },
      { label: 'Licenças: leia o arquivo antes de supor «grátis»', anchor: 'licences' },
      { label: 'O que esta comparação não pode dizer', anchor: 'limitations' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },

      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        callouts: [{ type: 'warning', text: `${QUIET_COUNT} ferramentas desta tabela não têm nenhuma atualização registrada nos 90 dias anteriores a 23 de dezembro de 2026 e podem estar sem manutenção. Confira cada projeto antes de depender dele; as ferramentas, datas e fontes estão na seção «Ferramentas sem atualização em 90 dias».` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `As ferramentas que permitem a um modelo local trabalhar com os seus próprios documentos são de cinco tipos — frameworks RAG, apps de chat com documentos, bancos de dados vetoriais, integrações com notas e busca local — por isso as ${KR_TOTAL} ferramentas do diretório PromptQuorum são comparadas dentro de cada tipo, com uma tabela gerada a partir dos mesmos dados de ferramenta da análise própria de cada uma.`,
          },
          {
            type: 'plain-terms',
            text: 'Algumas ferramentas são blocos de construção para desenvolvedores, outras são apps prontos para conversar com os seus arquivos, outras armazenam os vetores que fazem a busca funcionar e outras se conectam a um app de notas que você já usa. Comparar um banco de dados com um plugin de notas nos mesmos recursos não faz sentido, então este guia compara o que é comparável.',
          },
        ],
        items: [
          `${KR_TOTAL} ferramentas, cinco tipos: frameworks e pipelines de RAG (${KR_RAG_FRAMEWORKS}), apps de chat com documentos e PDFs (${KR_DOCUMENT_PDF_CHAT}), integrações com apps de notas (${KR_NOTES_INTEGRATIONS}), ferramentas locais de busca e pesquisa (${KR_LOCAL_SEARCH}) e bancos de dados vetoriais (${KR_VECTOR_DATABASES}).`,
          'A tabela é gerada a partir do registro de cada ferramenta, baseado no README ou no site oficial dela; um traço significa «não informado na documentação», e não «não».',
          `Segundo o GitHub (lido em 23 de dezembro de 2026), os repositórios do Flowise e do h2oGPT estão arquivados (somente leitura). ${QUIET_COUNT} ferramentas da tabela não mostram nenhuma atualização registrada nos 90 dias anteriores a essa data e estão listadas na seção seguinte, com a data e a fonte de cada uma.`,
          'Cada nome de ferramenta na tabela leva à sua própria análise na PromptQuorum, onde são tratados os passos de instalação e os limites.',
          `Entre os bancos de dados vetoriais, ${VEC.hybridSearch} de ${KR_VECTOR_DATABASES} documentam busca híbrida e ${VEC.metadataFilter} de ${KR_VECTOR_DATABASES} filtragem por metadados; entre os frameworks RAG, ${RAGF.visualBuilder} documentam um construtor visual e ${RAGF.localLlm} suporte a LLMs locais.`,
          `Várias ferramentas, como Onyx, Karakeep e Surf, pertencem a mais de um tipo e aparecem em cada um deles.`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: 'Ferramentas sem atualização em 90 dias',
        content: `A PromptQuorum leu em 23 de dezembro de 2026 as páginas do GitHub dos projetos hospedados no GitHub listados abaixo. Nesses projetos, cada data é a mais recente entre a última versão publicada e o último push em qualquer branch exibido pelo GitHub; pushes de bots contam. Um projeto sem atualização desde a data indicada pode estar sem manutenção: confira o repositório antes de depender dele. ${QUIET_COUNT} ferramentas da tabela não têm nenhuma atualização registrada nos 90 dias anteriores a 23 de dezembro de 2026. Nas ferramentas hospedadas em outros lugares, a data e a fonte são as registradas no diretório da PromptQuorum (página de loja ou registro de alterações); a PromptQuorum não as leu novamente nessa data.`,
        items: QUIET('pt'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Como a PromptQuorum comparou',
        content: [
          'Os dados de cada ferramenta — preço, licença, plataformas, requisitos de hardware e atributos específicos da categoria — são guardados uma única vez, no registro dessa ferramenta no diretório. A tabela comparativa abaixo é gerada a partir desses registros, e a análise da ferramenta se baseia no mesmo registro, de modo que ambas partem de uma única fonte de dados.',
          'Os atributos específicos de cada categoria (por exemplo, suporte a LLMs locais ou busca híbrida) foram lidos no README ou no site oficial de cada projeto e seguem a redação exata de lá. Quando a documentação é omissa, a tabela mostra um traço em vez de adivinhar; quando uma afirmação tem ressalvas (apenas no roteiro de desenvolvimento, uma edição empresarial, um projeto complementar ou um plano pago), o atributo fica fora da tabela e é tratado na análise da ferramenta.',
          'Somente ferramentas com análise própria na PromptQuorum constam na tabela. A comparação lista ferramentas que rodam no seu próprio hardware ou que você pode hospedar por conta própria; ela não as classifica em um ranking, porque a adequada depende da sua restrição.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa',
        content: 'Escolha abaixo um tipo de ferramenta e leia ao longo de uma linha. Clique no nome de uma ferramenta para abrir a análise completa dela na PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'Frameworks RAG: o que muda',
        items: [
          `**Construtor visual.** ${WITH('rag-frameworks', 'visualBuilder', 'pt')} documentam um construtor de fluxos visual ou de arrastar e soltar.`,
          `**LLMs locais.** ${WITH('rag-frameworks', 'localLlm', 'pt')} documentam o trabalho com LLMs locais.`,
          `**Agentes.** ${WITH('rag-frameworks', 'agents', 'pt')} documentam suporte a agentes.`,
          `**Vários bancos vetoriais.** ${WITH('rag-frameworks', 'multiVector', 'pt')} documentam integrações com vários bancos vetoriais.`,
          `**Docker e auto-hospedagem.** ${WITH('rag-frameworks', 'dockerDeploy', 'pt')} documentam implantação com Docker ou auto-hospedada.`,
          `**API.** ${WITH('rag-frameworks', 'apiServer', 'pt')} documentam uma API HTTP ou REST.`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: 'Chat com documentos e PDFs: o que muda',
        items: [
          `**LLMs locais.** ${WITH('document-chat', 'localLlm', 'pt')} documentam o trabalho com LLMs locais.`,
          `**Formatos de documento.** ${WITH('document-chat', 'multiFormat', 'pt')} documentam vários formatos de arquivo compatíveis.`,
          `**Citações.** ${WITH('document-chat', 'citations', 'pt')} documentam a citação de fontes nas respostas.`,
          `**App de desktop.** ${WITH('document-chat', 'desktopApp', 'pt')} documentam um app de desktop instalável.`,
          `**Docker e auto-hospedagem.** ${WITH('document-chat', 'dockerDeploy', 'pt')} documentam implantação com Docker ou auto-hospedada.`,
          `**API.** ${WITH('document-chat', 'apiServer', 'pt')} documentam uma API.`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: 'Bancos de dados vetoriais: o que muda',
        items: [
          `**Busca híbrida.** ${WITH('vector-databases', 'hybridSearch', 'pt')} documentam busca híbrida por palavras-chave e vetores.`,
          `**Filtragem por metadados.** ${WITH('vector-databases', 'metadataFilter', 'pt')} documentam a filtragem por metadados.`,
          `**Implantação distribuída.** ${WITH('vector-databases', 'clustered', 'pt')} documentam implantação distribuída ou em cluster.`,
          `**Docker e auto-hospedagem.** ${WITH('vector-databases', 'dockerDeploy', 'pt')} documentam implantação com Docker ou auto-hospedada.`,
          `**Nuvem gerenciada.** ${WITH('vector-databases', 'managedCloud', 'pt')} documentam uma oferta de nuvem hospedada além da auto-hospedagem.`,
          '**Licença.** Segundo os arquivos de licença (lidos em 23 de dezembro de 2026), Chroma, Milvus e Qdrant são Apache-2.0; no Weaviate, o código-fonte fora do diretório «wl» é BSD-3-Clause e o código dentro dele está disponível apenas sob uma licença empresarial separada.',
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: 'Integrações com notas: o que muda',
        items: [
          '**Qual app de notas.** [BMO Chatbot](/pt/power-local-llm/bmo-chatbot-review), [Copilot for Obsidian](/pt/power-local-llm/copilot-for-obsidian-review), [Smart Connections](/pt/power-local-llm/smart-connections-review) e [Text Generator](/pt/power-local-llm/text-generator-review) para o Obsidian; [logseq-copilot](/pt/power-local-llm/logseq-copilot-review) para o Logseq; [Joplin AI](/pt/power-local-llm/joplin-ai-agent-review) para o Joplin; [Blinko](/pt/power-local-llm/blinko-review), [SiYuan](/pt/power-local-llm/siyuan-review) e [Surf](/pt/power-local-llm/surf-review) são apps de notas independentes com IA integrada.',
          `**LLMs locais.** ${WITH('notes-integrations', 'localLlm', 'pt')} documentam o trabalho com LLMs locais.`,
          `**Busca semântica.** ${WITH('notes-integrations', 'semanticSearch', 'pt')} documentam busca semântica nas notas.`,
          `**Chat com as suas notas.** ${WITH('notes-integrations', 'chatNotes', 'pt')} documentam a conversa com as suas notas.`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: 'Busca e pesquisa locais: o que muda',
        items: [
          `**LLMs locais.** ${WITH('local-search', 'localLlm', 'pt')} documentam o trabalho com LLMs locais.`,
          `**Busca na web.** ${WITH('local-search', 'webSearch', 'pt')} documentam a busca na web.`,
          `**Seus próprios arquivos.** ${WITH('local-search', 'privateDocs', 'pt')} documentam a busca nos seus próprios arquivos ou notas.`,
          `**Citações.** ${WITH('local-search', 'citations', 'pt')} documentam a citação de fontes.`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: 'O que a tabela não cobre: fundamentos da recuperação',
        items: [
          '**Busca híbrida e fusão.** Segundo a documentação deles (lida em 23 de dezembro de 2026), o [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) combina uma busca vetorial com uma busca por palavras-chave (BM25F), o [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) descreve a fusão de resultados densos e esparsos com RRF ou DBSF, e o [Milvus](https://milvus.io/docs/multi-vector-search.md) descreve uma busca híbrida multivetorial com um ranker RRF ou ponderado. A PromptQuorum não comparou a qualidade dos resultados.',
          '**Modelo de embeddings e idioma.** O modelo de embeddings é uma escolha separada da ferramenta. Segundo o [cartão do modelo BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (lido em 23 de dezembro de 2026), o modelo pode oferecer suporte a mais de 100 idiomas de trabalho e indica a licença MIT. A PromptQuorum não testou a qualidade da recuperação em português nem em outro idioma; verifique quais modelos de embeddings cada ferramenta permite usar.',
          '**Divisão em trechos e análise de documentos.** A forma como uma ferramenta analisa os arquivos e os divide em trechos pode alterar o que é recuperado. Segundo o [README do RAGFlow](https://github.com/infiniflow/ragflow) (lido em 23 de dezembro de 2026), o RAGFlow oferece divisão em trechos baseada em modelos e uma visualização dessa divisão que permite intervenção humana. O atributo «Formatos de documento» da tabela lista apenas os formatos que um projeto documenta; a PromptQuorum não testou a qualidade da análise em digitalizações ou tabelas.',
          '**Qualidade nos seus próprios documentos.** O [README do Ragas](https://github.com/explodinggradients/ragas) (lido em 23 de dezembro de 2026) descreve métricas objetivas e a geração de dados de teste para avaliar aplicações com LLM. A PromptQuorum não executou o Ragas nem qualquer outra avaliação nas ferramentas listadas. Um pequeno conjunto de perguntas montado a partir dos seus próprios documentos é uma forma de comparar dois candidatos antes de se decidir.',
          '**Tráfego de rede.** «Local» descreve onde o modelo e o índice rodam, não quais conexões uma ferramenta faz. Consulte a documentação de cada ferramenta sobre downloads de modelos, telemetria, APIs hospedadas e o endereço de rede em que o servidor escuta. A PromptQuorum não mediu o tráfego de rede das ferramentas listadas.',
        ],
      },
      licences: {
        id: 'licences',
        title: 'Licenças: leia o arquivo antes de supor «grátis»',
        content: 'A PromptQuorum leu os arquivos LICENSE dos quatro projetos abaixo em 23 de dezembro de 2026. Isto não é aconselhamento jurídico; leia o arquivo completo antes de usar uma ferramenta comercialmente.',
        items: [
          '**Dify.** Segundo o [arquivo LICENSE](https://github.com/langgenius/dify/blob/main/LICENSE), o Dify é licenciado sob «a modified version of the Apache License 2.0» com condições adicionais. O arquivo diz que é necessária uma licença comercial se você operar um ambiente multilocatário a partir do código-fonte sem autorização por escrito da Dify, ou se remover ou modificar o logotipo ou as informações de direitos autorais no frontend (usos que não envolvem o frontend ficam de fora).',
          '**FastGPT.** Segundo o [arquivo LICENSE](https://github.com/labring/FastGPT/blob/main/LICENSE), o FastGPT é licenciado sob a Apache License 2.0 com condições adicionais: é necessária uma licença comercial do produtor se você operar, a partir do código-fonte e sem autorização por escrito, um serviço SaaS multilocatário semelhante ao FastGPT, ou se remover ou modificar o logotipo ou as informações de direitos autorais no console do FastGPT.',
          '**Onyx.** Segundo o [arquivo LICENSE](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE), o conteúdo dos diretórios «ee» é licenciado sob a Onyx Enterprise License, e o conteúdo fora desses diretórios está disponível sob a licença «MIT Expat».',
          '**Weaviate.** Segundo o [arquivo LICENSE](https://github.com/weaviate/weaviate/blob/main/LICENSE), o código-fonte fora do diretório «wl» é licenciado sob a BSD-3-Clause, e o código dentro de «wl» está disponível apenas sob uma licença empresarial separada.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'O que esta comparação não pode dizer',
        items: [
          'Ela compara capacidades documentadas, não qualidade. Não diz nada sobre a precisão das respostas, a velocidade da indexação ou o quanto uma ferramenta escala — a PromptQuorum não mediu isso nas ferramentas listadas.',
          'Os traços são lacunas na documentação que a PromptQuorum leu, não constatações negativas. Algumas ferramentas podem oferecer um recurso que o README delas não menciona.',
          'Segundo o GitHub (lido em 23 de dezembro de 2026), os repositórios do Flowise e do h2oGPT estão arquivados (somente leitura) e, por isso, não aceitam mais alterações. Consulte a análise de cada ferramenta antes de escolhê-la para um projeto novo.',
          'As ferramentas mudam rápido. A análise de cada ferramenta informa a versão que cobre, e este guia é atualizado quando uma análise é atualizada.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é a diferença entre um framework RAG, um app de chat com documentos e um banco de dados vetorial?',
            a: 'Um framework RAG é um kit de ferramentas para desenvolvedores construírem pipelines de geração aumentada por recuperação. Um app de chat com documentos é uma aplicação pronta para fazer perguntas sobre os seus arquivos. Um banco de dados vetorial armazena os embeddings numéricos que fazem a busca por similaridade funcionar e costuma ser um componente dentro dos outros dois. Eles têm funções diferentes, por isso são comparados separadamente.',
          },
          {
            q: 'O que significa um traço na tabela comparativa?',
            a: 'Significa que a documentação do próprio projeto não informa esse atributo. Não significa que o recurso não exista; consulte a análise da ferramenta ou o repositório dela.',
          },
          {
            q: 'Por que uma ferramenta aparece mais de uma vez?',
            a: 'Algumas ferramentas têm mais de uma função — por exemplo, uma ferramenta de busca que também se conecta a um app de notas — por isso são listadas em cada tipo a que pertencem, com os atributos que se aplicam a esse tipo.',
          },
          {
            q: 'Alguma destas ferramentas tem link de afiliado?',
            a: 'Não. A PromptQuorum não tem relação de afiliado com nenhuma ferramenta desta comparação no momento da redação, e nenhum link aqui gera comissão.',
          },
          {
            q: 'Com que frequência esta comparação é atualizada?',
            a: 'Ela é atualizada duas vezes por ano e sempre que a análise de uma das ferramentas listadas é atualizada, porque a tabela é gerada a partir dos mesmos dados dessas análises.',
          },
          {
            q: 'Devo montar meu próprio pipeline RAG ou usar uma ferramenta pronta?',
            a: 'Depende do que você precisa entregar. Um app de chat com documentos é uma aplicação pronta para fazer perguntas sobre os seus arquivos; um framework com um banco de dados vetorial é um caminho quando a recuperação precisa ser integrada ao seu próprio produto, e então você também assume a análise de documentos, a avaliação e a manutenção. A PromptQuorum não comparou o custo nem a qualidade de pipelines sob medida com os de ferramentas prontas; por isso, teste dois candidatos nos seus próprios documentos antes de se decidir.',
          },
          {
            q: 'Quais destas ferramentas documentam grafos de conhecimento ou GraphRAG?',
            a: 'Segundo os README (lidos em 23 de dezembro de 2026), o [cognee](https://github.com/topoteretes/cognee) descreve a transformação de documentos, código e conversas em um grafo de conhecimento hospedado por conta própria, e o [RAGFlow](https://github.com/infiniflow/ragflow) traz um recurso «Knowledge Compilation» que gera estruturas, incluindo grafos. O README do RAGFlow não usa a palavra GraphRAG. O README do [Kotaemon](/pt/power-local-llm/kotaemon-review) descreve um pipeline de indexação GraphRAG fornecido como exemplo e traz uma seção «Setup GraphRAG» sobre NanoGraphRAG e Microsoft GraphRAG. Nessa data, a PromptQuorum não encontrou um projeto GraphRAG específico entre as ferramentas com análise, e a tabela não compara recursos de grafo.',
          },
          {
            q: 'Estas ferramentas funcionam com documentos em português?',
            a: 'A tabela não informa, porque não tem um atributo de idioma. O suporte depende principalmente do modelo de embeddings e do LLM que você conecta, e não só da ferramenta. Segundo o [cartão do modelo BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (lido em 23 de dezembro de 2026), esse modelo pode oferecer suporte a mais de 100 idiomas de trabalho; a PromptQuorum não testou a qualidade da recuperação em português nem em outro idioma. Consulte a documentação da ferramenta para saber quais modelos de embeddings ela aceita.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'O README ou o site oficial de cada ferramenta, listados na análise dela na PromptQuorum (com link a partir da tabela comparativa).',
          '[Diretório de apps de IA local da PromptQuorum](/pt/directory) — o registro a partir do qual cada linha da tabela é gerada.',
          'Páginas do GitHub dos projetos listados hospedados no GitHub, lidas em 23 de dezembro de 2026.',
          'Arquivos LICENSE de [Dify](https://github.com/langgenius/dify/blob/main/LICENSE), [FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE), [Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) e [Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE), lidos em 23 de dezembro de 2026.',
          'Documentação sobre busca híbrida de [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) e [Milvus](https://milvus.io/docs/multi-vector-search.md), lida em 23 de dezembro de 2026.',
          'Cartão do modelo [BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) e README de [RAGFlow](https://github.com/infiniflow/ragflow), [cognee](https://github.com/topoteretes/cognee) e [Ragas](https://github.com/explodinggradients/ragas), lidos em 23 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          `[Diretório de software local](/pt/directory) — navegue por todos os ${TOTAL_APP_COUNT} apps de IA local e filtre por categoria.`,
          '[Motores de inferência, runtimes e gateways locais comparados](/pt/power-local-llm/local-llm-run-serve-compared) — a mesma comparação para as ferramentas que executam os modelos.',
          '[Ferramentas locais de imagem, vídeo e visão comparadas](/pt/power-local-llm/local-llm-images-video-compared) — a mesma comparação para geração de imagens e modelos de visão.',
          '[Melhores ferramentas RAG locais](/pt/local-llms/best-local-rag-tools) — Open WebUI, AnythingLLM, LlamaIndex, LangChain e bancos de dados vetoriais em um só guia.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — uma comparação direta de três ferramentas de chat com documentos.',
          '[Apps de busca com IA local comparados: tipos, plataformas e licenças](/pt/power-local-llm/local-ai-search-apps-compared) — uma comparação mais detalhada dos apps que buscam em seus arquivos, notas e na web.',
          '[Apps de notas com IA local comparados: tipos, armazenamento e plataformas](/pt/power-local-llm/local-ai-notes-apps-compared) — uma comparação mais detalhada dos apps de notas que usam IA local.',
          '[Melhores apps de busca com IA local: 8 opções para arquivos, notas e a web](/pt/power-local-llm/best-local-ai-search-apps) — uma lista de opções para buscar em arquivos, notas e na web.',
          '[Melhores apps de notas e plugins de IA local: 8 opções para Obsidian e mais](/pt/power-local-llm/best-local-ai-notes-apps) — uma lista de opções para apps de notas e plugins, incluindo o Obsidian.',
          '[Apps de IA local com RAG integrado: Converse com seus arquivos](/pt/power-local-llm/local-ai-app-with-built-in-rag) — apps com RAG integrado para conversar com seus próprios arquivos.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ferramentas locais de conhecimento e recuperação comparadas (2026): RAG, documentos, bancos vetoriais, notas e busca',
      description:
        `Compare ${KR_TOTAL} ferramentas locais de conhecimento e recuperação lado a lado: frameworks RAG, chat com documentos, bancos de dados vetoriais, integrações com notas e busca, segundo a documentação oficial.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Desenvolvedores e usuários que hospedam os próprios serviços e escolhem ferramentas locais de RAG e recuperação' },
      about: [
        { '@type': 'Thing', name: 'Geração aumentada por recuperação' },
        { '@type': 'Thing', name: 'Bancos de dados vetoriais' },
        { '@type': 'Thing', name: 'Chat com documentos' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Ferramentas locais de conhecimento e recuperação comparadas (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'مقارنة أدوات المعرفة والاسترجاع المحلية (2026): RAG ومحادثة المستندات وقواعد البيانات المتجهية والملاحظات والبحث',
    seoTitle: 'مقارنة أدوات RAG ومحادثة المستندات المحلية 2026',
    intro:
      `تنقسم الأدوات التي تتيح لنموذج محلي العمل مع مستنداتك الخاصة إلى خمسة أنواع مختلفة — أطر RAG وخطوط المعالجة، وتطبيقات محادثة المستندات وملفات PDF، وقواعد البيانات المتجهية، وتكاملات تطبيقات الملاحظات، وأدوات البحث المحلي والاستقصاء — ولا توجد قائمة ميزات واحدة تقارن بينها بإنصاف. يقارن هذا الدليل ${KR_TOTAL} أداة مجانية ومجانية جزئيًا ومدفوعة، نوعًا بعد نوع، بجدول مقارنة يُولَّد من البيانات نفسها التي تعتمد عليها مراجعة PromptQuorum الخاصة بكل أداة، فيستند الجدول والمراجعات إلى مصدر بيانات واحد.`,
    metaDescription:
      `قارن ${KR_TOTAL} أداة محلية من أطر RAG ومحادثة المستندات وقواعد البيانات المتجهية وإضافات الملاحظات والبحث حسب النوع: التراخيص وDocker وAPI والنماذج المحلية.`,
    twitterDescription:
      'أطر RAG وتطبيقات محادثة المستندات وقواعد البيانات المتجهية وإضافات الملاحظات وأدوات البحث المحلية، مقارنة حسب النوع — دعم النماذج المحلية وDocker وAPI والبحث الهجين — من الوثائق الرسمية.',
    audience:
      'المطورون والمستضيفون الذاتيون والمستخدمون المهتمون بالخصوصية الذين يختارون أدوات لتشغيل التوليد المعزَّز بالاسترجاع أو محادثة المستندات أو البحث المتجهي أو الملاحظات الذكية محليًا، ويريدون عرض الفروق لكل نوع من الأدوات بدلًا من قائمة واحدة مختلطة.',
    readTime: '11 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'مقارنة أدوات RAG المحلية',
    targetKeywords: [
      'مقارنة rag محلي',
      'محادثة مع pdf محليًا',
      'chroma مقابل qdrant مقابل weaviate',
      'أفضل أداة محادثة مستندات محلية',
      'إضافات obsidian للذكاء الاصطناعي المحلي',
      'إطار rag للاستضافة الذاتية',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**يضم دليل PromptQuorum ${KR_TOTAL} أداة محلية للمعرفة والاسترجاع في خمسة أنواع تحتاج كلٌّ منها إلى مقارنة منفصلة: أطر RAG، وتطبيقات محادثة المستندات، وقواعد البيانات المتجهية، وتكاملات الملاحظات، والبحث المحلي.** اختر النوع أولًا، ثم قارن أدوات هذا النوع في الجدول أدناه.`,
    quickAnswerTop: {
      en: {
        question: 'أي أداة RAG أو محادثة مستندات محلية ينبغي أن أستخدم؟',
        answer:
          'يعتمد ذلك على نوع الأداة، لذا قارن داخل نوع واحد في كل مرة. اختر بحسب القيد الأهم لديك — العمل مع نماذج LLM محلية، أو Docker والاستضافة الذاتية، أو واجهة API، أو البحث الهجين، أو المنشئ المرئي، أو تطبيق الملاحظات الذي تستخدمه أصلًا — واستعن بالجدول أدناه، وهو مُولَّد من الوثائق الرسمية لكل أداة.',
        bullets: [
          `أطر RAG: مقارنة ${SEG['rag-frameworks']} أداة من حيث المنشئ المرئي ونماذج LLM المحلية والوكلاء ومخازن المتجهات وDocker وAPI.`,
          `محادثة المستندات وملفات PDF: مقارنة ${SEG['document-chat']} أداة من حيث نماذج LLM المحلية وصيغ المستندات والاستشهادات وتطبيق سطح المكتب وDocker وAPI.`,
          `قواعد البيانات المتجهية: مقارنة ${SEG['vector-databases']} ${SEG['vector-databases'] > 10 ? 'أداة' : 'أدوات'} من حيث البحث الهجين والتصفية حسب البيانات الوصفية والتجميع في عنقود وDocker والسحابة المُدارة.`,
          `تكاملات الملاحظات: مقارنة ${SEG['notes-integrations']} ${SEG['notes-integrations'] > 10 ? 'أداة' : 'أدوات'} من حيث تطبيق الملاحظات المدعوم ونماذج LLM المحلية والبحث الدلالي والمحادثة مع الملاحظات.`,
          `البحث المحلي والاستقصاء: مقارنة ${SEG['local-search']} ${SEG['local-search'] > 10 ? 'أداة' : 'أدوات'} من حيث نماذج LLM المحلية والبحث على الويب وملفاتك الخاصة والاستشهادات.`,
          'الشرطة (—) تعني أن وثائق المشروع لا تذكر هذه الخاصية، وليس أن الميزة غير موجودة.',
        ],
      },
    },
    toc: [
      { label: 'الخلاصة السريعة', anchor: 'tldr' },
      { label: 'أدوات بلا تحديث منذ 90 يومًا', anchor: 'quiet-projects' },
      { label: 'طريقة مقارنة PromptQuorum', anchor: 'how-we-compared' },
      { label: 'جدول المقارنة', anchor: 'comparison-table' },
      { label: 'أطر RAG: ما الذي يختلف', anchor: 'rag-differences' },
      { label: 'محادثة المستندات وملفات PDF: ما الذي يختلف', anchor: 'doc-differences' },
      { label: 'قواعد البيانات المتجهية: ما الذي يختلف', anchor: 'vector-differences' },
      { label: 'تكاملات الملاحظات: ما الذي يختلف', anchor: 'notes-differences' },
      { label: 'البحث المحلي والاستقصاء: ما الذي يختلف', anchor: 'search-differences' },
      { label: 'ما لا يغطيه الجدول: أساسيات الاسترجاع', anchor: 'beyond-table' },
      { label: 'التراخيص: اقرأ الملف قبل افتراض أن الأداة «مجانية»', anchor: 'licences' },
      { label: 'ما لا تستطيع هذه المقارنة إخبارك به', anchor: 'limitations' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },

      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'الخلاصة السريعة',
        isTldr: true,
        callouts: [{ type: 'warning', text: `لا تملك ${QUIET_COUNT} أداة في هذا الجدول أي تحديث مسجَّل خلال 90 يومًا قبل 23 ديسمبر 2026، وقد لا تكون مُصانة. تحقق من كل مشروع بنفسك قبل الاعتماد عليه؛ الأدوات والتواريخ والمصادر مدرجة في قسم «أدوات بلا تحديث منذ 90 يومًا».` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `الأدوات التي تتيح لنموذج محلي العمل مع مستنداتك الخاصة خمسة أنواع مختلفة — أطر RAG، وتطبيقات محادثة المستندات، وقواعد البيانات المتجهية، وتكاملات الملاحظات، وأدوات البحث المحلي — ولذلك تُقارَن الأدوات الـ${KR_TOTAL} في دليل PromptQuorum داخل كل نوع على حدة، باستخدام جدول مُولَّد من بيانات الأدوات نفسها التي تعتمد عليها مراجعة كل أداة.`,
          },
          {
            type: 'plain-terms',
            text: 'بعض الأدوات لبنات بناء للمطورين، وبعضها تطبيقات جاهزة للدردشة مع ملفاتك، وبعضها يخزّن المتجهات التي يقوم عليها البحث، وبعضها يُضاف إلى تطبيق ملاحظات تستخدمه أصلًا. ومقارنة قاعدة بيانات بإضافة ملاحظات على الميزات نفسها لا معنى لها، ولذلك يقارن هذا الدليل بين أدوات من النوع نفسه.',
          },
        ],
        items: [
          `${KR_TOTAL} أداة في خمسة أنواع: أطر RAG وخطوط المعالجة (${KR_RAG_FRAMEWORKS})، وتطبيقات محادثة المستندات وملفات PDF (${KR_DOCUMENT_PDF_CHAT})، وتكاملات تطبيقات الملاحظات (${KR_NOTES_INTEGRATIONS})، وأدوات البحث المحلي والاستقصاء (${KR_LOCAL_SEARCH})، وقواعد البيانات المتجهية (${KR_VECTOR_DATABASES}).`,
          'يُولَّد الجدول من سجل كل أداة المبني على ملف README الرسمي أو موقعها؛ والشرطة تعني «غير مذكور في الوثائق» وليس «غير مدعوم».',
          `بحسب GitHub (قُرئ في 23 ديسمبر 2026)، مستودعا Flowise وh2oGPT مؤرشفان (للقراءة فقط). ولا تُظهر ${QUIET_COUNT} أداة من أدوات الجدول أي تحديث مسجَّل خلال 90 يومًا قبل هذا التاريخ، وهي مدرجة في القسم التالي مع تاريخ كل منها ومصدره.`,
          'كل اسم أداة في الجدول يرتبط بمراجعتها الخاصة في PromptQuorum، حيث تُشرح خطوات التثبيت والحدود.',
          `من بين قواعد البيانات المتجهية، توثّق ${VEC.hybridSearch} من ${KR_VECTOR_DATABASES} البحث الهجين، وتوثّق ${VEC.metadataFilter} من ${KR_VECTOR_DATABASES} التصفية بالبيانات الوصفية؛ ومن بين أطر RAG، توثّق ${RAGF.visualBuilder} أداة بناء مرئية وتوثّق ${RAGF.localLlm} دعم النماذج المحلية.`,
          `وتنتمي أدوات عدة، مثل Onyx وKarakeep وSurf، إلى أكثر من نوع وتظهر في كل نوع منها.`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: 'أدوات بلا تحديث منذ 90 يومًا',
        content: `قرأت PromptQuorum في 23 ديسمبر 2026 صفحات GitHub للمشاريع المستضافة على GitHub المدرجة أدناه. في هذه المشاريع، كل تاريخ هو الأحدث بين آخر إصدار وآخر دفع إلى أي فرع كما يعرضه GitHub، ويُحتسب الدفع الصادر عن الروبوتات أيضًا. المشروع الذي لم يُحدَّث منذ التاريخ المعروض قد لا يكون مُصانًا، فتحقق من مستودعه بنفسك قبل الاعتماد عليه. لا تملك ${QUIET_COUNT} أداة من أدوات الجدول أي تحديث مسجَّل خلال 90 يومًا قبل 23 ديسمبر 2026. أما الأدوات المستضافة في مكان آخر فالتاريخ والمصدر هما المسجَّلان في دليل PromptQuorum (صفحة المتجر أو سجل التغييرات)، ولم تُعد PromptQuorum قراءتهما في ذلك التاريخ.`,
        items: QUIET('ar'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'طريقة مقارنة PromptQuorum',
        content: [
          'تُحفَظ حقائق كل أداة — السعر والترخيص والمنصات ومتطلبات العتاد والسمات الخاصة بفئتها — مرة واحدة في سجل الأداة بالدليل. يُولَّد جدول المقارنة أدناه من هذه السجلات، وتعتمد مراجعة الأداة على السجل نفسه، فيستند الاثنان إلى مصدر بيانات واحد.',
          'قُرئت السمات الخاصة بكل فئة (مثل دعم النماذج المحلية أو البحث الهجين) من ملف README الرسمي لكل مشروع أو من موقعه، وتتبع صياغته الحرفية. وحين تسكت الوثائق يعرض الجدول شرطة بدل التخمين؛ وحين تكون العبارة مقيّدة (خارطة طريق فقط، أو إصدار للمؤسسات، أو مشروع مرافق، أو باقة مدفوعة) تُترك السمة خارج الجدول وتُعالَج في مراجعة الأداة.',
          'لا يضم الجدول إلا الأدوات التي لها مراجعتها الخاصة في PromptQuorum. تسرد المقارنة أدوات تعمل على عتادك أو يمكنك استضافتها بنفسك، ولا ترتّبها، لأن الأداة المناسبة تعتمد على قيدك.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content: 'اختر نوعًا من الأدوات أدناه، ثم اقرأ عبر الصف. انقر على اسم أداة لفتح مراجعتها الكاملة في PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'أطر RAG: ما الذي يختلف',
        items: [
          `**المنشئ المرئي.** توثّق ${WITH('rag-frameworks', 'visualBuilder', 'ar')} منشئ سير عمل مرئيًا أو بالسحب والإفلات.`,
          `**نماذج LLM المحلية.** توثّق ${WITH('rag-frameworks', 'localLlm', 'ar')} العمل مع نماذج LLM محلية.`,
          `**الوكلاء.** توثّق ${WITH('rag-frameworks', 'agents', 'ar')} دعم الوكلاء.`,
          `**مخازن متجهات متعددة.** توثّق ${WITH('rag-frameworks', 'multiVector', 'ar')} التكامل مع عدة مخازن متجهات.`,
          `**Docker والاستضافة الذاتية.** توثّق ${WITH('rag-frameworks', 'dockerDeploy', 'ar')} النشر عبر Docker أو الاستضافة الذاتية.`,
          `**API.** توثّق ${WITH('rag-frameworks', 'apiServer', 'ar')} واجهة HTTP أو REST API.`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: 'محادثة المستندات وملفات PDF: ما الذي يختلف',
        items: [
          `**نماذج LLM المحلية.** توثّق ${WITH('document-chat', 'localLlm', 'ar')} العمل مع نماذج LLM محلية.`,
          `**صيغ المستندات.** توثّق ${WITH('document-chat', 'multiFormat', 'ar')} عدة صيغ ملفات مدعومة.`,
          `**الاستشهادات.** توثّق ${WITH('document-chat', 'citations', 'ar')} الاستشهاد بالمصادر في الإجابات.`,
          `**تطبيق سطح المكتب.** توثّق ${WITH('document-chat', 'desktopApp', 'ar')} تطبيق سطح مكتب قابلًا للتثبيت.`,
          `**Docker والاستضافة الذاتية.** توثّق ${WITH('document-chat', 'dockerDeploy', 'ar')} النشر عبر Docker أو الاستضافة الذاتية.`,
          `**API.** توثّق ${WITH('document-chat', 'apiServer', 'ar')} واجهة API.`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: 'قواعد البيانات المتجهية: ما الذي يختلف',
        items: [
          `**البحث الهجين.** توثّق ${WITH('vector-databases', 'hybridSearch', 'ar')} البحث الهجين بالكلمات المفتاحية والمتجهات.`,
          `**التصفية حسب البيانات الوصفية.** توثّق ${WITH('vector-databases', 'metadataFilter', 'ar')} التصفية حسب البيانات الوصفية.`,
          `**النشر الموزَّع.** توثّق ${WITH('vector-databases', 'clustered', 'ar')} النشر الموزَّع أو في عنقود.`,
          `**Docker والاستضافة الذاتية.** توثّق ${WITH('vector-databases', 'dockerDeploy', 'ar')} النشر عبر Docker أو الاستضافة الذاتية.`,
          `**السحابة المُدارة.** توثّق ${WITH('vector-databases', 'managedCloud', 'ar')} عرضًا سحابيًا مستضافًا إلى جانب الاستضافة الذاتية.`,
          '**الترخيص.** بحسب ملفات الترخيص (قُرئت في 23 ديسمبر 2026)، تستخدم Chroma وMilvus وQdrant ترخيص Apache-2.0؛ أما في Weaviate فالشيفرة المصدرية خارج مجلد «wl» بترخيص BSD-3-Clause، والشيفرة داخله متاحة فقط بترخيص مؤسسي منفصل.',
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: 'تكاملات الملاحظات: ما الذي يختلف',
        items: [
          '**تطبيق الملاحظات.** [BMO Chatbot](/ar/power-local-llm/bmo-chatbot-review)، [Copilot for Obsidian](/ar/power-local-llm/copilot-for-obsidian-review)، [Smart Connections](/ar/power-local-llm/smart-connections-review) و[Text Generator](/ar/power-local-llm/text-generator-review) لتطبيق Obsidian؛ و[logseq-copilot](/ar/power-local-llm/logseq-copilot-review) لتطبيق Logseq؛ و[Joplin AI](/ar/power-local-llm/joplin-ai-agent-review) لتطبيق Joplin؛ أما [Blinko](/ar/power-local-llm/blinko-review)، [SiYuan](/ar/power-local-llm/siyuan-review) و[Surf](/ar/power-local-llm/surf-review) فهي تطبيقات ملاحظات مستقلة تتضمن ذكاءً اصطناعيًا مدمجًا.',
          `**نماذج LLM المحلية.** توثّق ${WITH('notes-integrations', 'localLlm', 'ar')} العمل مع نماذج LLM محلية.`,
          `**البحث الدلالي.** توثّق ${WITH('notes-integrations', 'semanticSearch', 'ar')} البحث الدلالي في الملاحظات.`,
          `**المحادثة مع ملاحظاتك.** توثّق ${WITH('notes-integrations', 'chatNotes', 'ar')} المحادثة مع ملاحظاتك.`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: 'البحث المحلي والاستقصاء: ما الذي يختلف',
        items: [
          `**نماذج LLM المحلية.** توثّق ${WITH('local-search', 'localLlm', 'ar')} العمل مع نماذج LLM محلية.`,
          `**البحث على الويب.** توثّق ${WITH('local-search', 'webSearch', 'ar')} البحث على الويب.`,
          `**ملفاتك الخاصة.** توثّق ${WITH('local-search', 'privateDocs', 'ar')} البحث في ملفاتك أو ملاحظاتك الخاصة.`,
          `**الاستشهادات.** توثّق ${WITH('local-search', 'citations', 'ar')} الاستشهاد بالمصادر.`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: 'ما لا يغطيه الجدول: أساسيات الاسترجاع',
        items: [
          '**البحث الهجين ودمج النتائج.** بحسب وثائقها (قُرئت في 23 ديسمبر 2026)، تجمع [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) بين البحث المتجهي والبحث بالكلمات المفتاحية (BM25F)، وتصف [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) دمج النتائج الكثيفة والمتناثرة باستخدام RRF أو DBSF، وتصف [Milvus](https://milvus.io/docs/multi-vector-search.md) بحثًا هجينًا متعدد المتجهات باستخدام مُرتِّب RRF أو مُرتِّب موزون. لم تقارن PromptQuorum جودة نتائجها.',
          '**نموذج التضمين واللغة.** نموذج التضمين اختيار منفصل عن الأداة. بحسب [بطاقة نموذج BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (قُرئت في 23 ديسمبر 2026)، يمكن للنموذج دعم أكثر من 100 لغة عمل، ويُذكر ترخيصه MIT. لم تختبر PromptQuorum جودة الاسترجاع بالعربية ولا بأي لغة أخرى؛ تحقق من نماذج التضمين التي تتيح الأداة استخدامها.',
          '**التقطيع وتحليل المستندات.** قد تتغير النتائج المسترجعة بحسب طريقة تحليل الأداة للملفات وتقطيعها إلى أجزاء. بحسب [ملف README الخاص بـ RAGFlow](https://github.com/infiniflow/ragflow) (قُرئ في 23 ديسمبر 2026)، توفر RAGFlow تقطيعًا قائمًا على القوالب وعرضًا مرئيًا لتقطيع النص يتيح التدخل البشري. تسرد سمة «صيغ المستندات» في الجدول الصيغ التي يوثّقها المشروع فقط؛ ولم تختبر PromptQuorum جودة التحليل على المستندات الممسوحة ضوئيًا أو الجداول.',
          '**الجودة على مستنداتك الخاصة.** يصف [ملف README الخاص بـ Ragas](https://github.com/explodinggradients/ragas) (قُرئ في 23 ديسمبر 2026) مقاييس موضوعية وتوليد بيانات اختبار لتقييم تطبيقات النماذج اللغوية. لم تشغّل PromptQuorum أداة Ragas ولا أي تقييم آخر على الأدوات المدرجة. ومجموعة صغيرة من الأسئلة من مستنداتك طريقة واحدة للمقارنة بين مرشحين قبل الحسم.',
          '**حركة الشبكة.** «محلي» يصف مكان تشغيل النموذج والفهرس، لا الاتصالات التي تجريها الأداة. اقرأ وثائق كل أداة بشأن تنزيل النماذج والقياس عن بُعد وواجهات API المستضافة وعنوان الشبكة الذي يستمع إليه خادمها. لم تقِس PromptQuorum حركة الشبكة للأدوات المدرجة.',
        ],
      },
      licences: {
        id: 'licences',
        title: 'التراخيص: اقرأ الملف قبل افتراض أن الأداة «مجانية»',
        content: 'قرأت PromptQuorum ملفات LICENSE للمشاريع الأربعة أدناه في 23 ديسمبر 2026. هذه ليست استشارة قانونية؛ اقرأ الملف كاملًا قبل استخدام أي أداة تجاريًا.',
        items: [
          '**Dify.** بحسب [ملف LICENSE](https://github.com/langgenius/dify/blob/main/LICENSE)، تُرخَّص Dify بموجب «a modified version of the Apache License 2.0» مع شروط إضافية. ينص الملف على ضرورة الحصول على ترخيص تجاري إذا شغّلت بيئة متعددة المستأجرين من الشيفرة المصدرية دون إذن كتابي من Dify، أو إذا أزلت الشعار أو معلومات حقوق النشر في الواجهة الأمامية أو عدّلتها (الاستخدامات التي لا تشمل الواجهة الأمامية مستثناة).',
          '**FastGPT.** بحسب [ملف LICENSE](https://github.com/labring/FastGPT/blob/main/LICENSE)، تُرخَّص FastGPT بموجب Apache License 2.0 مع شروط إضافية: يلزم ترخيص تجاري من الجهة المنتجة إذا شغّلت من الشيفرة المصدرية ودون إذن كتابي خدمة SaaS متعددة المستأجرين مشابهة لـ FastGPT، أو إذا أزلت الشعار أو معلومات حقوق النشر في لوحة تحكم FastGPT أو عدّلتها.',
          '**Onyx.** بحسب [ملف LICENSE](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE)، يخضع المحتوى الموجود تحت مجلدات «ee» لترخيص Onyx Enterprise License، ويتاح المحتوى خارج تلك المجلدات بترخيص «MIT Expat».',
          '**Weaviate.** بحسب [ملف LICENSE](https://github.com/weaviate/weaviate/blob/main/LICENSE)، تخضع الشيفرة المصدرية خارج مجلد «wl» لترخيص BSD-3-Clause، أما الشيفرة داخل «wl» فمتاحة فقط بترخيص مؤسسي منفصل.',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا تستطيع هذه المقارنة إخبارك به',
        items: [
          'تقارن هذه المقارنة القدرات الموثّقة، لا الجودة. فهي لا تقول شيئًا عن دقة الإجابات أو سرعة الفهرسة أو مدى قدرة الأداة على التوسع — ولم تقس PromptQuorum هذه الجوانب للأدوات المدرجة.',
          'الشرطات فجوات في الوثائق التي قرأتها PromptQuorum وليست نتائج سلبية. وقد تدعم بعض الأدوات ميزة لا يذكرها ملف README الخاص بها.',
          'بحسب GitHub (قُرئ في 23 ديسمبر 2026)، مستودعا Flowise وh2oGPT مؤرشفان (للقراءة فقط)، فلا يقبلان تغييرات بعد الآن. راجع مراجعة كل أداة قبل اختيارها لمشروع جديد.',
          'الأدوات تتغير بسرعة. تذكر مراجعة كل أداة الإصدار الذي تغطيه، ويُحدَّث هذا الدليل عند تحديث أي مراجعة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما الفرق بين إطار RAG وتطبيق محادثة المستندات وقاعدة البيانات المتجهية؟',
            a: 'إطار RAG هو مجموعة أدوات للمطورين لبناء خطوط معالجة قائمة على التوليد المعزَّز بالاسترجاع. وتطبيق محادثة المستندات هو تطبيق جاهز لطرح الأسئلة عن ملفاتك. أما قاعدة البيانات المتجهية فتخزّن التضمينات الرقمية التي يقوم عليها البحث بالتشابه، وتكون عادةً مكوّنًا داخل النوعين الآخرين. لكلٍّ منها وظيفة مختلفة، ولذلك تُقارَن على حدة.',
          },
          {
            q: 'ماذا تعني الشرطة في جدول المقارنة؟',
            a: 'تعني أن وثائق المشروع نفسه لا تذكر تلك الخاصية. ولا تعني أن الميزة غير موجودة؛ راجع مراجعة الأداة أو مستودعها.',
          },
          {
            q: 'لماذا تظهر أداة أكثر من مرة؟',
            a: 'بعض الأدوات تؤدي أكثر من وظيفة — مثل أداة بحث تُضاف أيضًا إلى تطبيق ملاحظات — ولذلك تُدرج تحت كل نوع تنتمي إليه، مع الخصائص التي تنطبق على ذلك النوع.',
          },
          {
            q: 'هل لأي من هذه الأدوات رابط أفلييت؟',
            a: 'لا. لا تربط PromptQuorum أي علاقة أفلييت بأي أداة في هذه المقارنة وقت الكتابة، ولا يحقق أي رابط هنا عمولة.',
          },
          {
            q: 'كم مرة تُحدَّث هذه المقارنة؟',
            a: 'تُحدَّث مرتين في السنة، وكلما حُدِّثت مراجعة إحدى الأدوات المدرجة، لأن الجدول مُولَّد من البيانات نفسها التي تعتمد عليها تلك المراجعات.',
          },
          {
            q: 'هل أبني خط RAG خاصًا بي أم أستخدم أداة جاهزة؟',
            a: 'يعتمد ذلك على ما تحتاج إلى تسليمه. تطبيق محادثة المستندات تطبيق جاهز لطرح الأسئلة عن ملفاتك؛ أما الإطار مع قاعدة بيانات متجهية فهو طريق مناسب حين يجب دمج الاسترجاع في منتجك الخاص، وعندها تتولى أيضًا تحليل المستندات والتقييم والصيانة. لم تقارن PromptQuorum تكلفة الخطوط المخصصة أو جودتها بالأدوات الجاهزة، فاختبر مرشحَين على مستنداتك قبل الحسم.',
          },
          {
            q: 'أي هذه الأدوات توثّق الرسوم المعرفية أو ميزات GraphRAG؟',
            a: 'بحسب ملفات README الخاصة بها (قُرئت في 23 ديسمبر 2026)، تصف [cognee](https://github.com/topoteretes/cognee) تحويل المستندات والشيفرة والمحادثات إلى رسم معرفي مستضاف ذاتيًا، وتذكر [RAGFlow](https://github.com/infiniflow/ragflow) ميزة «Knowledge Compilation» التي تولّد بنى منها الرسوم. لا يستخدم ملف README الخاص بـ RAGFlow كلمة GraphRAG. يصف ملف README الخاص بـ [Kotaemon](/ar/power-local-llm/kotaemon-review) مسار فهرسة GraphRAG مقدَّمًا كمثال، ويتضمن قسمًا بعنوان «Setup GraphRAG» عن NanoGraphRAG وMicrosoft GraphRAG. ولم تجد PromptQuorum في ذلك التاريخ مشروع GraphRAG مخصصًا بين الأدوات التي لها مراجعات، ولا يقارن الجدول ميزات الرسوم.',
          },
          {
            q: 'هل تعمل هذه الأدوات مع المستندات العربية؟',
            a: 'لا يذكر الجدول ذلك لأنه لا يتضمن سمة للّغة. يعتمد الدعم أساسًا على نموذج التضمين والنموذج اللغوي اللذين تربطهما، لا على الأداة وحدها. بحسب [بطاقة نموذج BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) (قُرئت في 23 ديسمبر 2026)، يمكن لهذا النموذج دعم أكثر من 100 لغة عمل؛ ولم تختبر PromptQuorum جودة الاسترجاع بالعربية ولا بأي لغة أخرى. راجع وثائق الأداة لمعرفة نماذج التضمين التي تقبلها.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'ملف README الرسمي لكل أداة أو موقعها، المذكور في مراجعة PromptQuorum الخاصة بتلك الأداة (مرتبط من جدول المقارنة).',
          '[دليل PromptQuorum لتطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — السجل الذي يُولَّد منه كل صف في الجدول.',
          'صفحات GitHub للمشاريع المدرجة المستضافة على GitHub، قُرئت في 23 ديسمبر 2026.',
          'ملفات LICENSE لكل من [Dify](https://github.com/langgenius/dify/blob/main/LICENSE) و[FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE) و[Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) و[Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE)، قُرئت في 23 ديسمبر 2026.',
          'وثائق البحث الهجين لدى [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid) و[Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/) و[Milvus](https://milvus.io/docs/multi-vector-search.md)، قُرئت في 23 ديسمبر 2026.',
          'بطاقة نموذج [BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) وملفات README الخاصة بـ [RAGFlow](https://github.com/infiniflow/ragflow) و[cognee](https://github.com/topoteretes/cognee) و[Ragas](https://github.com/explodinggradients/ragas)، قُرئت في 23 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          `[دليل البرمجيات المحلية](/ar/directory) — تصفح ${TOTAL_APP_COUNT} تطبيق ذكاء اصطناعي محلي وصفِّها حسب الفئة.`,
          '[مقارنة محركات الاستدلال المحلية وبيئات التشغيل والبوابات](/ar/power-local-llm/local-llm-run-serve-compared) — المقارنة نفسها للأدوات التي تشغّل النماذج.',
          '[مقارنة أدوات الصور والفيديو والرؤية المحلية](/ar/power-local-llm/local-llm-images-video-compared) — المقارنة نفسها لتوليد الصور ونماذج الرؤية.',
          '[أفضل أدوات RAG المحلية](/ar/local-llms/best-local-rag-tools) — Open WebUI وAnythingLLM وLlamaIndex وLangChain وقواعد البيانات المتجهية في دليل واحد.',
          '[AnythingLLM مقابل PrivateGPT مقابل Open WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة مباشرة بين ثلاث أدوات لمحادثة المستندات.',
          '[مقارنة تطبيقات البحث بالذكاء الاصطناعي المحلي: الأنواع والمنصات والتراخيص](/ar/power-local-llm/local-ai-search-apps-compared) — مقارنة أكثر تفصيلًا للتطبيقات التي تبحث في الملفات والملاحظات والويب.',
          '[مقارنة تطبيقات الملاحظات بالذكاء الاصطناعي المحلي: الأنواع ومكان التخزين والمنصات](/ar/power-local-llm/local-ai-notes-apps-compared) — مقارنة أكثر تفصيلًا لتطبيقات الملاحظات التي تستخدم الذكاء الاصطناعي المحلي.',
          '[أفضل تطبيقات البحث بالذكاء الاصطناعي المحلي: 8 خيارات للملفات والملاحظات والويب](/ar/power-local-llm/best-local-ai-search-apps) — قائمة خيارات للبحث في الملفات والملاحظات والويب.',
          '[أفضل تطبيقات الملاحظات وإضافاتها بالذكاء الاصطناعي المحلي: 8 خيارات لـ Obsidian وغيره](/ar/power-local-llm/best-local-ai-notes-apps) — قائمة خيارات لتطبيقات الملاحظات والإضافات، بما فيها Obsidian.',
          '[تطبيقات الذكاء الاصطناعي المحلي مع ⁨RAG⁩ مدمج: تحدّث مع ملفاتك](/ar/power-local-llm/local-ai-app-with-built-in-rag) — تطبيقات مزوّدة بـ RAG مدمج للتحدث مع ملفاتك الخاصة.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'مقارنة أدوات المعرفة والاسترجاع المحلية (2026): RAG ومحادثة المستندات وقواعد البيانات المتجهية والملاحظات والبحث',
      description:
        `قارن ${KR_TOTAL} أداة معرفة واسترجاع محلية: أطر RAG ومحادثة المستندات وقواعد البيانات المتجهية وتكاملات الملاحظات والبحث، من الوثائق الرسمية.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'ar',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'المطورون والمستضيفون الذاتيون الذين يختارون أدوات RAG والاسترجاع المحلية' },
      about: [
        { '@type': 'Thing', name: 'التوليد المعزَّز بالاسترجاع' },
        { '@type': 'Thing', name: 'قواعد البيانات المتجهية' },
        { '@type': 'Thing', name: 'محادثة المستندات' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'مقارنة أدوات المعرفة والاسترجاع المحلية (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: '로컬 지식·검색 도구 비교(2026): RAG, 문서 채팅, 벡터 데이터베이스, 노트, 검색',
    seoTitle: '로컬 RAG·문서 채팅·벡터 DB 도구 비교 2026',
    intro:
      `로컬 모델이 내 문서를 다루게 해 주는 도구는 RAG 프레임워크와 파이프라인, 문서·PDF 채팅 앱, 벡터 데이터베이스, 노트 앱 통합, 로컬 검색·리서치 도구의 다섯 가지 종류로 나뉘며, 하나의 기능 목록으로는 이들을 공정하게 비교할 수 없습니다. 이 가이드는 무료, 프리미엄 및 유료 도구 ${KR_TOTAL}개를 종류별로 하나씩 비교하며, 비교표는 각 도구의 PromptQuorum 리뷰와 같은 데이터로 생성되므로 표와 리뷰는 하나의 데이터 출처에 기반합니다.`,
    metaDescription:
      `로컬 RAG 프레임워크, 문서 채팅 앱, 벡터 DB, 노트 플러그인, 검색 도구 ${KR_TOTAL}개를 종류별로 비교합니다. 라이선스, Docker, API, 로컬 LLM 지원을 정리했습니다.`,
    twitterDescription:
      '로컬 RAG 프레임워크, 문서 채팅 앱, 벡터 데이터베이스, 노트 플러그인, 검색 도구를 종류별로 비교했습니다. 로컬 LLM 지원, Docker, API, 하이브리드 검색을 공식 문서 기준으로 정리했습니다.',
    audience:
      '검색 증강 생성(RAG), 문서 채팅, 벡터 검색, AI 노트를 로컬에서 실행할 도구를 고르는 개발자, 셀프 호스팅 사용자, 개인정보를 중시하는 사용자로, 하나로 뭉뚱그린 목록이 아니라 도구 종류별 차이를 확인하려는 분들입니다.',
    readTime: '11분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 RAG 도구 비교',
    targetKeywords: [
      '로컬 rag 비교',
      'pdf 로컬 채팅',
      'chroma vs qdrant vs weaviate',
      '로컬 문서 채팅 추천',
      'obsidian ai 플러그인 로컬',
      '셀프 호스팅 rag 프레임워크',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorum 디렉터리에는 따로 비교해야 하는 다섯 종류의 로컬 지식·검색 도구가 ${KR_TOTAL}개 있습니다. RAG 프레임워크, 문서 채팅 앱, 벡터 데이터베이스, 노트 연동, 로컬 검색입니다.** 먼저 종류를 고른 뒤, 아래 표에서 그 종류의 도구를 비교하세요.`,
    quickAnswerTop: {
      en: {
        question: '어떤 로컬 RAG 또는 문서 채팅 도구를 써야 합니까?',
        answer:
          '도구의 종류에 따라 다르므로 한 번에 한 종류 안에서 비교하십시오. 로컬 LLM 사용, Docker 또는 셀프 호스팅, API, 하이브리드 검색, 시각적 빌더, 이미 쓰고 있는 노트 앱 등 가장 중요한 조건을 기준으로 고르고, 각 도구의 공식 문서를 바탕으로 생성한 아래 표를 활용하십시오.',
        bullets: [
          `RAG 프레임워크: 시각적 빌더, 로컬 LLM, 에이전트, 벡터 저장소, Docker, API를 기준으로 ${SEG['rag-frameworks']}개 도구를 비교했습니다.`,
          `문서·PDF 채팅: 로컬 LLM, 문서 형식, 출처 인용, 데스크톱 앱, Docker, API를 기준으로 ${SEG['document-chat']}개 도구를 비교했습니다.`,
          `벡터 데이터베이스: 하이브리드 검색, 메타데이터 필터링, 클러스터링, Docker, 관리형 클라우드를 기준으로 ${SEG['vector-databases']}개 도구를 비교했습니다.`,
          `노트 통합: 지원하는 노트 앱, 로컬 LLM, 시맨틱 검색, 노트와의 대화를 기준으로 ${SEG['notes-integrations']}개 도구를 비교했습니다.`,
          `로컬 검색·리서치: 로컬 LLM, 웹 검색, 내 파일, 출처 인용을 기준으로 ${SEG['local-search']}개 도구를 비교했습니다.`,
          '대시(—)는 프로젝트 문서에 해당 내용이 명시되어 있지 않다는 뜻이며, 기능이 없다는 뜻이 아닙니다.',
        ],
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '90일간 업데이트가 없는 도구', anchor: 'quiet-projects' },
      { label: 'PromptQuorum의 비교 방법', anchor: 'how-we-compared' },
      { label: '비교표', anchor: 'comparison-table' },
      { label: 'RAG 프레임워크: 차이점', anchor: 'rag-differences' },
      { label: '문서 및 PDF 채팅: 차이점', anchor: 'doc-differences' },
      { label: '벡터 데이터베이스: 차이점', anchor: 'vector-differences' },
      { label: '노트 통합: 차이점', anchor: 'notes-differences' },
      { label: '로컬 검색 및 리서치: 차이점', anchor: 'search-differences' },
      { label: '표가 다루지 않는 것: 검색의 기초', anchor: 'beyond-table' },
      { label: '라이선스: "무료"라고 단정하기 전에 파일을 읽으세요', anchor: 'licences' },
      { label: '이 비교가 알려 주지 못하는 것', anchor: 'limitations' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },

      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        callouts: [{ type: 'warning', text: `이 표의 ${QUIET_COUNT}개 도구는 2026년 12월 23일 이전 90일 동안 기록된 업데이트가 없으며, 유지보수가 중단되었을 수 있습니다. 의존하기 전에 각 프로젝트를 직접 살펴보세요. 도구, 날짜, 출처는 '90일간 업데이트가 없는 도구' 섹션에 나열했습니다.` }],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `로컬 모델이 내 문서를 다루게 해 주는 도구는 RAG 프레임워크, 문서 채팅 앱, 벡터 데이터베이스, 노트 통합, 로컬 검색의 다섯 가지 종류이므로, PromptQuorum 디렉터리의 ${KR_TOTAL}개 도구를 종류별로 비교하며, 비교표는 각 도구의 리뷰와 같은 도구 데이터로 생성됩니다.`,
          },
          {
            type: 'plain-terms',
            text: '어떤 도구는 개발자를 위한 구성 요소이고, 어떤 도구는 내 파일과 대화할 수 있는 완성형 앱이며, 어떤 도구는 검색이 동작하게 하는 벡터를 저장하고, 어떤 도구는 이미 쓰고 있는 노트 앱에 연결됩니다. 데이터베이스와 노트 플러그인을 같은 기능으로 비교하는 것은 의미가 없으므로, 이 가이드는 같은 종류끼리 비교합니다.',
          },
        ],
        items: [
          `도구 ${KR_TOTAL}개, 다섯 종류: RAG 프레임워크와 파이프라인(${KR_RAG_FRAMEWORKS}개), 문서·PDF 채팅 앱(${KR_DOCUMENT_PDF_CHAT}개), 노트 앱 통합(${KR_NOTES_INTEGRATIONS}개), 로컬 검색·리서치 도구(${KR_LOCAL_SEARCH}개), 벡터 데이터베이스(${KR_VECTOR_DATABASES}개).`,
          `표는 각 도구의 레코드로 생성되며, 레코드는 공식 README 또는 사이트를 바탕으로 합니다. 대시는 '문서에 명시되지 않음'을 뜻하며 '지원 안 함'이 아닙니다.`,
          `GitHub에 따르면(2026년 12월 23일에 읽은 내용) Flowise와 h2oGPT 저장소는 보관 처리되어 있습니다(읽기 전용). 표에서 ${QUIET_COUNT}개 도구는 이 날짜 이전 90일 동안 기록된 업데이트가 없으며, 각 도구의 날짜와 출처와 함께 다음 섹션에 나열했습니다.`,
          '표의 모든 도구 이름은 PromptQuorum의 해당 도구 리뷰로 연결되며, 설치 방법과 한계는 리뷰에서 다룹니다.',
          `벡터 데이터베이스는 ${KR_VECTOR_DATABASES}개 중 ${VEC.hybridSearch}개가 하이브리드 검색을, ${VEC.metadataFilter}개가 메타데이터 필터링을 문서에 명시합니다. RAG 프레임워크는 ${RAGF.visualBuilder}개가 비주얼 빌더를, ${RAGF.localLlm}개가 로컬 LLM 지원을 명시합니다.`,
          `Onyx, Karakeep, Surf처럼 여러 종류에 속하는 도구는 각 종류에 모두 나타납니다.`,
        ],
      },
      quietProjects: {
        id: 'quiet-projects',
        title: '90일간 업데이트가 없는 도구',
        content: `PromptQuorum은 2026년 12월 23일에 아래 GitHub 호스팅 프로젝트들의 GitHub 페이지를 읽었습니다. 이 프로젝트들의 날짜는 GitHub에 표시되는 최신 릴리스와 모든 브랜치에 대한 최신 푸시 중 더 나중인 날짜이며, 봇의 푸시도 포함됩니다. 표시된 날짜 이후 업데이트가 없는 프로젝트는 유지보수가 중단되었을 수 있으므로, 의존하기 전에 저장소를 직접 살펴보세요. 표에서 ${QUIET_COUNT}개 도구는 2026년 12월 23일 이전 90일 동안 기록된 업데이트가 없습니다. 다른 곳에서 호스팅되는 도구의 날짜와 출처는 PromptQuorum 디렉터리에 기록된 값(스토어 페이지 또는 변경 이력)이며, 해당 날짜에 다시 읽지 않았습니다.`,
        items: QUIET('ko'),
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'PromptQuorum의 비교 방법',
        content: [
          '각 도구의 사실 정보(가격, 라이선스, 플랫폼, 하드웨어 요구 사항, 종류별 속성)는 해당 도구의 디렉터리 레코드에 한 번만 저장됩니다. 아래 비교표는 이 레코드로 생성되고 도구 자체의 리뷰도 같은 레코드를 참조하므로, 둘은 하나의 데이터 출처에 기반합니다.',
          '종류별 속성(예: 로컬 LLM 지원, 하이브리드 검색)은 각 프로젝트의 공식 README 또는 사이트에서 읽은 문구를 그대로 따릅니다. 문서에 언급이 없으면 표는 추측하지 않고 대시를 표시하며, 조건이 붙은 주장(로드맵에만 있음, 엔터프라이즈 에디션, 별도 프로젝트, 유료 플랜)은 표에서 빼고 해당 도구의 리뷰에서 다룹니다.',
          '표에는 PromptQuorum에 자체 리뷰가 있는 도구만 포함됩니다. 이 비교는 내 하드웨어에서 실행하거나 직접 호스팅할 수 있는 도구를 나열할 뿐 순위를 매기지 않습니다. 알맞은 도구는 제약 조건에 따라 달라지기 때문입니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교표',
        content: '아래에서 도구 종류를 선택한 다음 행을 따라 읽으십시오. 도구 이름을 클릭하면 PromptQuorum의 전체 리뷰가 열립니다.',
        component: 'CategoryCompareTable',
      },
      ragDifferences: {
        id: 'rag-differences',
        title: 'RAG 프레임워크: 차이점',
        items: [
          `**시각적 빌더.** 시각적 또는 드래그 앤 드롭 워크플로 빌더를 문서에 명시한 도구: ${WITH('rag-frameworks', 'visualBuilder', 'ko')}.`,
          `**로컬 LLM.** 로컬 LLM 사용을 문서에 명시한 도구: ${WITH('rag-frameworks', 'localLlm', 'ko')}.`,
          `**에이전트.** 에이전트 지원을 문서에 명시한 도구: ${WITH('rag-frameworks', 'agents', 'ko')}.`,
          `**여러 벡터 저장소.** 여러 벡터 저장소와의 통합을 문서에 명시한 도구: ${WITH('rag-frameworks', 'multiVector', 'ko')}.`,
          `**Docker 및 셀프 호스팅.** Docker 또는 셀프 호스팅 배포를 문서에 명시한 도구: ${WITH('rag-frameworks', 'dockerDeploy', 'ko')}.`,
          `**API.** HTTP 또는 REST API를 문서에 명시한 도구: ${WITH('rag-frameworks', 'apiServer', 'ko')}.`,
        ],
      },
      docDifferences: {
        id: 'doc-differences',
        title: '문서 및 PDF 채팅: 차이점',
        items: [
          `**로컬 LLM.** 로컬 LLM 사용을 문서에 명시한 도구: ${WITH('document-chat', 'localLlm', 'ko')}.`,
          `**문서 형식.** 여러 지원 파일 형식을 문서에 명시한 도구: ${WITH('document-chat', 'multiFormat', 'ko')}.`,
          `**출처 인용.** 답변에 출처를 인용한다고 문서에 명시한 도구: ${WITH('document-chat', 'citations', 'ko')}.`,
          `**데스크톱 앱.** 설치형 데스크톱 앱을 문서에 명시한 도구: ${WITH('document-chat', 'desktopApp', 'ko')}.`,
          `**Docker 및 셀프 호스팅.** Docker 또는 셀프 호스팅 배포를 문서에 명시한 도구: ${WITH('document-chat', 'dockerDeploy', 'ko')}.`,
          `**API.** API를 문서에 명시한 도구: ${WITH('document-chat', 'apiServer', 'ko')}.`,
        ],
      },
      vectorDifferences: {
        id: 'vector-differences',
        title: '벡터 데이터베이스: 차이점',
        items: [
          `**하이브리드 검색.** 키워드와 벡터를 결합한 하이브리드 검색을 문서에 명시한 도구: ${WITH('vector-databases', 'hybridSearch', 'ko')}.`,
          `**메타데이터 필터링.** 메타데이터 기준 필터링을 문서에 명시한 도구: ${WITH('vector-databases', 'metadataFilter', 'ko')}.`,
          `**분산 배포.** 분산 또는 클러스터 배포를 문서에 명시한 도구: ${WITH('vector-databases', 'clustered', 'ko')}.`,
          `**Docker 및 셀프 호스팅.** Docker 또는 셀프 호스팅 배포를 문서에 명시한 도구: ${WITH('vector-databases', 'dockerDeploy', 'ko')}.`,
          `**관리형 클라우드.** 셀프 호스팅과 함께 호스팅 클라우드 서비스도 문서에 명시한 도구: ${WITH('vector-databases', 'managedCloud', 'ko')}.`,
          `**라이선스.** 각 라이선스 파일(2026년 12월 23일에 읽은 내용)에 따르면 Chroma, Milvus, Qdrant는 Apache-2.0입니다. Weaviate는 'wl' 디렉터리 밖의 소스 코드가 BSD-3-Clause이고, 그 안의 코드는 별도의 엔터프라이즈 라이선스로만 제공됩니다.`,
        ],
      },
      notesDifferences: {
        id: 'notes-differences',
        title: '노트 통합: 차이점',
        items: [
          '**노트 앱.** Obsidian용: [BMO Chatbot](/ko/power-local-llm/bmo-chatbot-review), [Copilot for Obsidian](/ko/power-local-llm/copilot-for-obsidian-review), [Smart Connections](/ko/power-local-llm/smart-connections-review) 및 [Text Generator](/ko/power-local-llm/text-generator-review); Logseq용: [logseq-copilot](/ko/power-local-llm/logseq-copilot-review); Joplin용: [Joplin AI](/ko/power-local-llm/joplin-ai-agent-review); [Blinko](/ko/power-local-llm/blinko-review), [SiYuan](/ko/power-local-llm/siyuan-review) 및 [Surf](/ko/power-local-llm/surf-review)는 AI가 내장된 독립형 노트 앱입니다.',
          `**로컬 LLM.** 로컬 LLM 사용을 문서에 명시한 도구: ${WITH('notes-integrations', 'localLlm', 'ko')}.`,
          `**시맨틱 검색.** 노트에 대한 시맨틱 검색을 문서에 명시한 도구: ${WITH('notes-integrations', 'semanticSearch', 'ko')}.`,
          `**노트와 대화.** 노트와의 대화를 문서에 명시한 도구: ${WITH('notes-integrations', 'chatNotes', 'ko')}.`,
        ],
      },
      searchDifferences: {
        id: 'search-differences',
        title: '로컬 검색 및 리서치: 차이점',
        items: [
          `**로컬 LLM.** 로컬 LLM 사용을 문서에 명시한 도구: ${WITH('local-search', 'localLlm', 'ko')}.`,
          `**웹 검색.** 웹 검색을 문서에 명시한 도구: ${WITH('local-search', 'webSearch', 'ko')}.`,
          `**내 파일.** 내 파일이나 노트 검색을 문서에 명시한 도구: ${WITH('local-search', 'privateDocs', 'ko')}.`,
          `**출처 인용.** 출처 인용을 문서에 명시한 도구: ${WITH('local-search', 'citations', 'ko')}.`,
        ],
      },
      beyondTable: {
        id: 'beyond-table',
        title: '표가 다루지 않는 것: 검색의 기초',
        items: [
          '**하이브리드 검색과 결과 융합.** 각 문서(2026년 12월 23일에 읽은 내용)에 따르면 [Weaviate](https://docs.weaviate.io/weaviate/search/hybrid)는 벡터 검색과 키워드(BM25F) 검색을 결합하고, [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/)는 밀집 결과와 희소 결과를 RRF 또는 DBSF로 융합하는 방법을 설명하며, [Milvus](https://milvus.io/docs/multi-vector-search.md)는 RRF 또는 가중 랭커를 쓰는 멀티 벡터 하이브리드 검색을 설명합니다. PromptQuorum은 결과 품질을 비교하지 않았습니다.',
          '**임베딩 모델과 언어.** 임베딩 모델은 도구와 별개로 고르는 것입니다. [BAAI/bge-m3 모델 카드](https://huggingface.co/BAAI/bge-m3)(2026년 12월 23일에 읽은 내용)에 따르면 이 모델은 100개가 넘는 작업 언어를 지원할 수 있고 라이선스는 MIT입니다. PromptQuorum은 한국어를 포함한 어떤 언어에서도 검색 품질을 테스트하지 않았습니다. 각 도구가 어떤 임베딩 모델을 쓸 수 있는지 살펴보세요.',
          `**청킹과 문서 파싱.** 도구가 파일을 어떻게 파싱해 청크로 나누는지에 따라 검색되는 내용이 달라질 수 있습니다. [RAGFlow README](https://github.com/infiniflow/ragflow)(2026년 12월 23일에 읽은 내용)에 따르면 RAGFlow는 템플릿 기반 청킹과 사람이 개입할 수 있는 텍스트 청킹 시각화를 제공합니다. 표의 '문서 형식' 속성은 프로젝트가 명시한 형식만 보여 주며, 스캔 문서나 표의 파싱 품질은 PromptQuorum이 테스트하지 않았습니다.`,
          '**내 문서에서의 품질.** [Ragas README](https://github.com/explodinggradients/ragas)(2026년 12월 23일에 읽은 내용)는 LLM 애플리케이션을 평가하기 위한 객관적 지표와 테스트 데이터 생성을 설명합니다. PromptQuorum은 나열된 도구에 대해 Ragas나 다른 평가를 실행하지 않았습니다. 내 문서로 만든 작은 질문 세트는 두 후보를 정하기 전에 비교하는 한 가지 방법입니다.',
          `**네트워크 트래픽.** '로컬'은 모델과 인덱스가 실행되는 위치를 뜻하며, 도구가 어떤 연결을 만드는지를 뜻하지 않습니다. 모델 다운로드, 텔레메트리, 호스팅 API, 서버가 대기하는 네트워크 주소는 각 도구의 문서를 읽어 보세요. PromptQuorum은 나열된 도구의 네트워크 트래픽을 측정하지 않았습니다.`,
        ],
      },
      licences: {
        id: 'licences',
        title: '라이선스: "무료"라고 단정하기 전에 파일을 읽으세요',
        content: 'PromptQuorum은 2026년 12월 23일에 아래 네 프로젝트의 LICENSE 파일을 읽었습니다. 법률 자문이 아닙니다. 상업적으로 사용하기 전에 파일 전체를 읽으세요.',
        items: [
          `**Dify.** [LICENSE 파일](https://github.com/langgenius/dify/blob/main/LICENSE)에 따르면 Dify는 추가 조건이 붙은 'a modified version of the Apache License 2.0'로 제공됩니다. 파일에는 Dify의 서면 허가 없이 소스 코드로 멀티 테넌트 환경을 운영하거나 프런트엔드의 로고 또는 저작권 표시를 제거·수정하려면 상업용 라이선스가 필요하다고 적혀 있습니다(프런트엔드를 쓰지 않는 사용은 제외).`,
          '**FastGPT.** [LICENSE 파일](https://github.com/labring/FastGPT/blob/main/LICENSE)에 따르면 FastGPT는 추가 조건이 붙은 Apache License 2.0로 제공됩니다. 서면 허가 없이 소스 코드로 FastGPT와 유사한 멀티 테넌트 SaaS를 운영하거나 FastGPT 콘솔의 로고 또는 저작권 표시를 제거·수정하려면 제작사의 상업용 라이선스가 필요합니다.',
          `**Onyx.** [LICENSE 파일](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE)에 따르면 'ee' 디렉터리의 콘텐츠는 Onyx Enterprise License를 따르고, 그 밖의 콘텐츠는 'MIT Expat' 라이선스로 제공됩니다.`,
          `**Weaviate.** [LICENSE 파일](https://github.com/weaviate/weaviate/blob/main/LICENSE)에 따르면 'wl' 디렉터리 밖의 소스 코드는 BSD-3-Clause 라이선스이고, 'wl' 안의 코드는 별도의 엔터프라이즈 라이선스로만 제공됩니다.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: '이 비교가 알려 주지 못하는 것',
        items: [
          '이 비교는 품질이 아니라 문서에 명시된 기능을 비교합니다. 답변이 얼마나 정확한지, 인덱싱이 얼마나 빠른지, 도구가 얼마나 잘 확장되는지는 알려 주지 않으며, PromptQuorum은 나열된 도구에 대해 이를 측정하지 않았습니다.',
          '대시는 PromptQuorum이 읽은 문서에 기록이 없다는 뜻이며, 부정적인 결과가 아닙니다. README에 언급이 없어도 해당 기능을 지원하는 도구가 있을 수 있습니다.',
          'GitHub에 따르면(2026년 12월 23일에 읽은 내용) Flowise와 h2oGPT 저장소는 보관 처리되어(읽기 전용) 더 이상 변경을 받지 않습니다. 새 프로젝트에 고르기 전에 각 도구의 리뷰를 살펴보세요.',
          '도구는 빠르게 바뀝니다. 각 도구의 리뷰에는 다루는 버전이 적혀 있으며, 이 가이드는 리뷰가 갱신될 때 함께 갱신됩니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'RAG 프레임워크, 문서 채팅 앱, 벡터 데이터베이스는 어떻게 다릅니까?',
            a: 'RAG 프레임워크는 검색 증강 파이프라인을 만들기 위한 개발자용 툴킷입니다. 문서 채팅 앱은 내 파일에 대해 질문할 수 있는 완성형 애플리케이션입니다. 벡터 데이터베이스는 유사도 검색이 동작하게 하는 숫자 임베딩을 저장하며, 보통 앞의 두 가지 안에 들어가는 구성 요소 중 하나입니다. 서로 하는 일이 다르기 때문에 따로 비교합니다.',
          },
          {
            q: '비교표의 대시는 무엇을 뜻합니까?',
            a: '프로젝트 자체 문서에 해당 속성이 명시되어 있지 않다는 뜻입니다. 기능이 없다는 뜻이 아니므로, 도구의 리뷰나 저장소를 살펴보세요.',
          },
          {
            q: '왜 하나의 도구가 여러 번 나타납니까?',
            a: '일부 도구는 두 가지 이상의 역할을 합니다. 예를 들어 노트 앱에도 연결되는 검색 도구가 그렇습니다. 이런 도구는 속한 종류마다 나열되며, 해당 종류에 적용되는 속성이 함께 표시됩니다.',
          },
          {
            q: '이 도구들 중에 제휴 링크가 있는 것이 있습니까?',
            a: '아니요. 작성 시점에 PromptQuorum은 이 비교에 포함된 어떤 도구와도 제휴 관계가 없으며, 여기에 있는 어떤 링크도 수수료를 발생시키지 않습니다.',
          },
          {
            q: '이 비교는 얼마나 자주 갱신됩니까?',
            a: '표가 각 도구 리뷰와 같은 데이터로 생성되기 때문에, 1년에 두 번, 그리고 나열된 도구의 리뷰가 갱신될 때마다 함께 갱신됩니다.',
          },
          {
            q: 'RAG 파이프라인을 직접 만들어야 하나요, 아니면 완성된 도구를 써야 하나요?',
            a: '무엇을 만들어야 하는지에 따라 다릅니다. 문서 채팅 앱은 파일에 대해 질문할 수 있는 완성된 앱이고, 프레임워크와 벡터 데이터베이스 조합은 검색을 내 제품에 넣어야 할 때 쓰는 방법이며 이 경우 파싱, 평가, 유지보수도 직접 맡게 됩니다. PromptQuorum은 직접 만든 파이프라인과 완성된 도구의 비용이나 품질을 비교하지 않았습니다. 정하기 전에 내 문서로 후보 두 개를 시험해 보세요.',
          },
          {
            q: '이 도구 중 지식 그래프나 GraphRAG 기능을 문서에 명시한 것은 무엇인가요?',
            a: `각 README(2026년 12월 23일에 읽은 내용)에 따르면 [cognee](https://github.com/topoteretes/cognee)는 문서, 코드, 대화를 직접 호스팅하는 지식 그래프로 바꾸는 기능을 설명하고, [RAGFlow](https://github.com/infiniflow/ragflow)는 그래프 같은 구조를 생성하는 'Knowledge Compilation' 기능을 나열합니다. RAGFlow README는 GraphRAG라는 단어를 쓰지 않습니다. [Kotaemon](/ko/power-local-llm/kotaemon-review)의 README는 예시로 제공되는 GraphRAG 인덱싱 파이프라인을 설명하고, NanoGraphRAG와 Microsoft GraphRAG를 다루는 'Setup GraphRAG' 섹션이 있습니다. PromptQuorum은 그 날짜 기준으로 리뷰한 도구 중에서 GraphRAG 전용 프로젝트를 찾지 못했으며, 표는 그래프 기능을 비교하지 않습니다.`,
          },
          {
            q: '이 도구들은 한국어 문서에서도 작동하나요?',
            a: '표에는 언어 속성이 없어서 명시되어 있지 않습니다. 지원 여부는 도구 자체보다 연결하는 임베딩 모델과 LLM에 크게 좌우됩니다. [BAAI/bge-m3 모델 카드](https://huggingface.co/BAAI/bge-m3)(2026년 12월 23일에 읽은 내용)에 따르면 이 모델은 100개가 넘는 작업 언어를 지원할 수 있습니다. PromptQuorum은 한국어를 포함한 어떤 언어에서도 검색 품질을 테스트하지 않았습니다. 어떤 임베딩 모델을 쓸 수 있는지는 도구의 문서에서 살펴보세요.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '각 도구의 공식 README 또는 웹사이트. 해당 도구의 PromptQuorum 리뷰(비교표에서 연결됨)에 정리되어 있습니다.',
          '[PromptQuorum 로컬 AI 앱 디렉터리](/ko/directory) — 표의 각 행이 생성되는 기반 레코드입니다.',
          '나열된 GitHub 호스팅 프로젝트의 GitHub 페이지(2026년 12월 23일에 읽은 내용).',
          '[Dify](https://github.com/langgenius/dify/blob/main/LICENSE), [FastGPT](https://github.com/labring/FastGPT/blob/main/LICENSE), [Onyx](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE), [Weaviate](https://github.com/weaviate/weaviate/blob/main/LICENSE)의 LICENSE 파일(2026년 12월 23일에 읽은 내용).',
          '[Weaviate](https://docs.weaviate.io/weaviate/search/hybrid), [Qdrant](https://qdrant.tech/documentation/concepts/hybrid-queries/), [Milvus](https://milvus.io/docs/multi-vector-search.md)의 하이브리드 검색 문서(2026년 12월 23일에 읽은 내용).',
          '[BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) 모델 카드와 [RAGFlow](https://github.com/infiniflow/ragflow), [cognee](https://github.com/topoteretes/cognee), [Ragas](https://github.com/explodinggradients/ragas)의 README(2026년 12월 23일에 읽은 내용).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          `[로컬 소프트웨어 디렉터리](/ko/directory) — ${TOTAL_APP_COUNT}개의 로컬 AI 앱을 둘러보고 카테고리별로 필터링할 수 있습니다.`,
          '[로컬 추론 엔진, 런타임, 게이트웨이 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 모델을 실행하는 도구에 대한 같은 방식의 비교입니다.',
          '[로컬 이미지, 영상, 비전 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지 생성과 비전 모델에 대한 같은 방식의 비교입니다.',
          '[로컬 RAG 도구 추천](/ko/local-llms/best-local-rag-tools) — Open WebUI, AnythingLLM, LlamaIndex, LangChain, 벡터 데이터베이스를 한 가이드에 담았습니다.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 세 가지 문서 채팅 도구의 직접 비교입니다.',
          '[로컬 AI 검색 앱 비교: 종류, 플랫폼, 라이선스](/ko/power-local-llm/local-ai-search-apps-compared) — 파일·노트·웹을 검색하는 앱을 더 자세히 비교한 글.',
          '[로컬 AI 노트 앱 비교: 종류, 저장 위치, 플랫폼](/ko/power-local-llm/local-ai-notes-apps-compared) — 로컬 AI를 쓰는 노트 앱을 더 자세히 비교한 글.',
          '[로컬 AI 검색 앱 추천 8선: 파일·노트·웹 검색용](/ko/power-local-llm/best-local-ai-search-apps) — 파일·노트·웹 검색에 알맞은 추천 목록.',
          '[로컬 AI 노트 앱과 플러그인 추천: Obsidian 등 8선](/ko/power-local-llm/best-local-ai-notes-apps) — Obsidian을 포함한 노트 앱과 플러그인에 알맞은 추천 목록.',
          '[내장 RAG가 있는 로컬 AI 앱: 파일과 대화하기](/ko/power-local-llm/local-ai-app-with-built-in-rag) — 내장 RAG로 내 파일과 대화하는 앱.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '로컬 지식·검색 도구 비교(2026): RAG, 문서 채팅, 벡터 데이터베이스, 노트, 검색',
      description:
        `로컬 지식·검색 도구 ${KR_TOTAL}개 비교: RAG 프레임워크, 문서 채팅, 벡터 데이터베이스, 노트 통합, 검색을 공식 문서 기준으로 정리했습니다.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
      inLanguage: 'ko',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '로컬 RAG 및 검색 도구를 고르는 개발자와 셀프 호스팅 사용자' },
      about: [
        { '@type': 'Thing', name: '검색 증강 생성' },
        { '@type': 'Thing', name: '벡터 데이터베이스' },
        { '@type': 'Thing', name: '문서 채팅' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: '로컬 지식·검색 도구 비교(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-knowledge-retrieval-compared',
        },
      ],
    },
  },
}

