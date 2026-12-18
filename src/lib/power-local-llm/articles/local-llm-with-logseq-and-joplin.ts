// Power Local LLM — Logseq and Joplin With Local LLMs: Smart Notes Without Cloud Sync (2026)
// Slug: local-llm-with-logseq-and-joplin
// All 9 languages (en/de/fr/ja/zh/es/pt/ar/ko) are fully translated.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-en.webp',
    title: 'Logseq and Joplin With Local LLMs: Smart Notes Without Cloud Sync (2026)',
    seoTitle: 'Logseq LLM vs Joplin LLM: Local AI Setup Guide 2026',
    intro:
      '[Logseq](https://logseq.com) and [Joplin](https://joplinapp.org) are the two open-source notes apps in 2026 that pair cleanly with a local LLM and never need a cloud round-trip. Logseq runs the logseq-copilot plugin against [Ollama](https://ollama.com) for outliner-native chat and daily-journal AI; Joplin runs the Jarvis plugin against Ollama for note-aware chat, summaries, and embedding-backed retrieval — the closer of the two to a true local RAG knowledge base. Both are GDPR-friendlier than Notion AI by default architecture — Notion sends page content to third-party model providers; Logseq and Joplin send nothing unless you wire it up that way. The catch in 2026 is mobile: neither Logseq nor Joplin supports plugins on iOS or Android, so AI features run only on desktop. This guide ranks both tools on Ollama plugin setup, RAG/embedding support, sync-without-cloud paths (including iOS/cloud sync options), mobile compatibility, how each stacks up against Obsidian, and the migration path from Notion.',
    metaDescription:
      'Logseq LLM (logseq-copilot) vs Joplin LLM (Jarvis) with Ollama: RAG support, cloud-free sync, mobile gaps, and Notion AI migration compared. 2026.',
    twitterDescription:
      'Open-source notes + local AI without cloud: Logseq (Ollama, no RAG) vs Joplin + Jarvis (RAG-backed knowledge base). Sync, mobile gap, Notion migration. 2026.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB unified memory)',
      'PC with RTX 3060 12 GB or RTX 4060 8 GB',
      'PC with 16 GB RAM (CPU-only fallback)',
    ],
    audience:
      'Open-source notes users, privacy-conscious knowledge workers, EU/DACH professionals subject to GDPR, Notion AI defectors, and daily-journalers who want AI features without sending notes to OpenAI or Anthropic.',
    readTime: '14 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin local LLM plugin',
    targetKeywords: [
      'logseq local llm',
      'joplin local ai',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq ollama integration',
      'logseq local knowledge base',
      'open source notes ai privacy',
      'notion ai alternative gdpr',
    ],
    leadAnswerBlock:
      '**For most readers in 2026, Logseq + logseq-copilot or Joplin + Jarvis paired with Ollama is the right private alternative to Notion AI.** Pick Logseq if you live in a daily-journal + outliner workflow; pick Joplin if you want plain Markdown notes with end-to-end encrypted sync. Both connect to Ollama at `http://localhost:11434/v1`, both support chat-with-current-note out of the box, and both are open-source under permissive licences (Logseq AGPL 3.0, Joplin AGPL 3.0 — same family). If you need a searchable local knowledge base with retrieval-augmented generation (RAG) across your whole notebook, pick Joplin + Jarvis — Logseq has no vault-wide embedding index in 2026, so it is not a RAG-based knowledge base out of the box. Neither sends note content to a cloud unless you explicitly configure a cloud provider in the plugin. The hard limit in 2026: neither tool supports plugins on iOS or Android, so AI features are desktop-only — mobile becomes a manual capture surface that you process with AI back at the desktop. For migration from Notion AI, Logseq has the cleaner import path via Notion\'s native Markdown export; Joplin\'s Notion import is functional but loses block-level structure.',
    quickAnswerTop: {
      en: {
        question: 'What is the best Logseq or Joplin plugin combo for a private local LLM in 2026?',
        answer:
          'Logseq + logseq-copilot or Joplin + Jarvis plugin, both pointed at Ollama at `http://localhost:11434/v1`. logseq-copilot adds chat blocks and slash commands inside Logseq; Jarvis adds chat, summarisation, and embedding-backed Q&A inside Joplin. Both are open-source AGPL plugins, both default to local-only, and both support Ollama natively. The recommended chat model in 2026 is Llama 3.2 3B (default) or Phi-4 Mini for 8 GB RAM systems. For embedding-backed retrieval (Joplin Jarvis only — Logseq does not currently expose a vault-wide embedding plugin in 2026), use nomic-embed-text or mxbai-embed-large. Mobile plugin support: not available on either tool in 2026 — AI features run only on desktop.',
        bullets: [
          'Logseq + logseq-copilot — slash-command chat blocks inside the outliner. Best for daily-journal and graph workflows.',
          'Joplin + Jarvis plugin — chat sidebar, summarisation, embedding-backed semantic search. Best for plain-Markdown notes with strong sync.',
          'Both plugins point at Ollama via `http://localhost:11434/v1` — no cloud calls by default.',
          'Logseq sync without cloud: Git (built-in) or local file sync via Syncthing/iCloud Drive. Joplin sync: end-to-end encrypted Joplin Cloud, or self-hosted Joplin Server, or Nextcloud / WebDAV / Dropbox / OneDrive with E2EE.',
          'Mobile plugin gap (2026): neither Logseq Mobile nor Joplin Mobile supports plugins. AI features are desktop-only — mobile is for capture, desktop is for processing.',
          'Notion AI migration: Logseq has the cleaner Markdown import path; Joplin loses block-level structure but preserves content. Both stop sending page content to Notion\'s AI providers the moment you switch.',
          'Recommended Ollama models: chat — Llama 3.2 3B or Phi-4 Mini; embeddings (Joplin Jarvis only) — nomic-embed-text or mxbai-embed-large.',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Logseq or Joplin: Which Should You Pick?', anchor: '#which-tool' },
      { label: 'Tool Comparison Table', anchor: '#comparison-table' },
      { label: 'Logseq AI Plugins With Ollama', anchor: '#logseq-ai' },
      { label: 'Joplin AI Plugins With Ollama', anchor: '#joplin-ai' },
      { label: 'The Privacy Case Against Notion AI', anchor: '#vs-notion' },
      { label: 'Sync Without Cloud: Git, Syncthing, Joplin Server', anchor: '#sync' },
      { label: 'Mobile Plugin Gap: What Works and What Does Not', anchor: '#mobile' },
      { label: 'GDPR and EU Data Residency', anchor: '#gdpr' },
      { label: 'Migrating From Notion AI to Logseq or Joplin', anchor: '#notion-migration' },
      { label: 'Sample Workflows: Daily Journal, Meeting Notes, Research', anchor: '#workflows' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot is the recommended combo for outliner / daily-journal users.** logseq-copilot adds chat blocks and slash commands inside Logseq, configured against Ollama at `http://localhost:11434/v1`. Best for users who already live in Logseq\'s daily-journal page model.',
          '**Joplin + Jarvis is the recommended combo for plain-Markdown notes users.** Jarvis adds a chat sidebar, summarisation commands, and embedding-backed semantic search across the notebook. Best for users who want a Notion-style notebook with strong end-to-end encrypted sync.',
          '**Both tools are open-source under AGPL 3.0** — the licence is permissive for personal and commercial use; the only constraint is source disclosure if you modify and host them publicly.',
          '**Privacy posture beats Notion AI by architecture.** Notion AI sends page content to third-party model providers by design; Logseq and Joplin send nothing unless you explicitly configure a cloud provider. This is a meaningful distinction for healthcare, legal, journalism, and any GDPR-regulated context.',
          '**Mobile plugin gap is the biggest constraint in 2026.** Neither Logseq Mobile nor Joplin Mobile supports plugins. AI features run only on desktop — mobile becomes a capture surface (write notes), and processing (summarise, chat, retrieve) happens later on desktop.',
          '**Sync without cloud is straightforward but each tool takes a different approach.** Logseq has built-in Git sync and works cleanly with Syncthing or iCloud Drive. Joplin has end-to-end encrypted Joplin Cloud, self-hosted Joplin Server, or any WebDAV / Nextcloud / Dropbox backend with E2EE on top. This applies to Markdown file graphs, now maintained separately as Logseq OG; since version 2.0, Logseq stores graphs in a database, so check sync and plugin support for your version.',
          '**Notion AI migration is a one-way trip both tools handle.** Logseq imports Notion\'s Markdown export with cleaner block fidelity; Joplin imports content but flattens nested blocks. Once migrated, no notes leave your machine unless you choose to.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Tools covered:** Logseq (outliner, daily-journal-first) and Joplin (plain-Markdown notebook). [Obsidian](https://obsidian.md) is referenced for context — its dedicated guide is linked at the end.',
          '**Primary AI plugins:** logseq-copilot for Logseq; Jarvis (and similar Ollama-aware plugins) for Joplin.',
          '**LLM backend:** Ollama (recommended) at `http://localhost:11434/v1`, or any OpenAI-compatible local endpoint ([LM Studio](https://lmstudio.ai), llama.cpp server, vLLM).',
          '**Recommended chat models:** Llama 3.2 3B, Phi-4 Mini, Gemma 3 4B (16 GB RAM systems); Qwen3 1.7B (8 GB RAM).',
          '**Recommended embedding models (Joplin Jarvis only):** nomic-embed-text (768-dim, fast), mxbai-embed-large (1024-dim, more accurate).',
          '**Licences:** Logseq AGPL 3.0; Joplin AGPL 3.0; logseq-copilot has no stated licence (community plugin by jarodise, last update 10 January 2025); Jarvis (Joplin) AGPL 3.0.',
          '**Sync paths:** Logseq — built-in Git, Syncthing, iCloud Drive, Logseq Sync (paid). Joplin — Joplin Cloud (paid, E2EE), self-hosted Joplin Server, WebDAV, Nextcloud, Dropbox, OneDrive (all support E2EE).',
          '**Mobile plugins:** not supported on either tool in 2026 — desktop-only AI.',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq or Joplin: Which Should You Pick?',
        content:
          '**Pick Logseq if your note workflow is daily-journal-first or graph-shaped; pick Joplin if your notes are plain-Markdown documents with strong sync needs.** The two tools have different mental models — Logseq is an outliner with bidirectional links and a daily journal as the default capture surface; Joplin is a notebook of Markdown files with tags, search, and end-to-end encrypted sync. The AI plugin ecosystem in 2026 reflects this: logseq-copilot fits inside outliner blocks; Jarvis fits inside the Joplin sidebar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot suits outliner / daily-journal workflows; Joplin + Jarvis suits plain-Markdown notebook workflows with strong end-to-end encrypted sync.',
          },
          {
            type: 'plain-terms',
            text: 'Both tools are private alternatives to Notion AI. The choice is mostly about how you write notes. Logseq treats notes as nested bullet points and gives you a daily journal page automatically — good for thinking-in-public, time-stamped capture, and graph-style cross-referencing. Joplin treats notes as full Markdown documents in notebooks — good for longer-form writing, structured documentation, and devices that need encrypted sync. Both work with a local LLM via Ollama, both are open-source, both stop sending data to anyone the moment you switch from Notion.',
          },
        ],
        decisionBlock: {
          title: 'Decision: Logseq or Joplin?',
          localIf: [
            'You write a daily journal and want AI to summarise / cluster / link days → Logseq + logseq-copilot',
            'You want graph-style backlinks and outliner blocks with chat in-line → Logseq + logseq-copilot',
            'You write longer-form Markdown notes (research, documentation, drafts) → Joplin + Jarvis',
            'You need end-to-end encrypted sync across devices → Joplin (better E2EE story)',
            'You want embedding-backed semantic search across the whole notebook → Joplin + Jarvis (Logseq has no equivalent in 2026)',
            'You are migrating from Notion and want the cleanest block-level fidelity → Logseq',
          ],
          cloudIf: [
            'You need AI features on iOS or Android (not just capture) → neither tool supports plugins on mobile in 2026; consider Obsidian Mobile + LAN Ollama with Tailscale',
            'You need real-time multi-user collaboration on the same vault → both Logseq and Joplin are single-user-by-design; collaborative editing is not in their model',
            'You need GPT-5.5 quality on every chat response → cloud equivalents (the local stack is ~70% as capable)',
          ],
          quick: [
            'Daily journal + outliner: Logseq + logseq-copilot',
            'Plain-Markdown notebook + E2EE sync: Joplin + Jarvis',
            'Mobile AI features: not feasible in 2026 — capture on mobile, process on desktop',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'A common pattern is to run both: Logseq for daily journal and rapid capture (everything time-stamped), Joplin for permanent reference notes (longer-form, tagged, encrypted-synced). The two tools do not share a database, but neither is heavy — running both adds about 200–400 MB combined RAM. Use Logseq for "thinking" and Joplin for "knowledge", with the local LLM available in both.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tool Comparison Table',
        content:
          '**The four axes that matter most: AI plugin depth, sync without cloud, mobile plugin support, and best-fit workflow.** Obsidian is included as a reference — readers comparing all three should also read the dedicated Obsidian guide linked at the end.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq leads on outliner-native AI and Git sync; Joplin leads on end-to-end encrypted sync and embedding-backed retrieval; Obsidian leads on plugin breadth at the cost of paid sync and a non-OSI licence.',
          },
        ],
        columns: ['Tool', 'AI plugins', 'Sync (no cloud)', 'Mobile', 'Best for'],
        rows: [
          { 'Tool': '[Logseq](https://logseq.com)', 'AI plugins': 'logseq-copilot (chat blocks, slash commands), GPT-3 Plugin variants', 'Sync (no cloud)': 'Built-in Git, Syncthing, iCloud Drive, Logseq Sync (paid E2EE)', 'Mobile': 'Mobile app available; plugins not supported on mobile (2026)', 'Best for': 'Daily-journal + outliner workflow' },
          { 'Tool': '[Joplin](https://joplinapp.org)', 'AI plugins': 'Jarvis (chat, summarise, embedding-backed Q&A), [Ollama](https://ollama.com)-aware integrations', 'Sync (no cloud)': 'Joplin Cloud (paid E2EE), self-hosted Joplin Server, WebDAV, Nextcloud, Dropbox, OneDrive (all E2EE-capable)', 'Mobile': 'Mobile app available; plugins not supported on mobile (2026)', 'Best for': 'Markdown notebook + E2EE sync' },
          { 'Tool': '[Obsidian](https://obsidian.md) (reference)', 'AI plugins': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot', 'Sync (no cloud)': 'Git, Syncthing, iCloud Drive, Obsidian Sync (paid E2EE)', 'Mobile': 'Mobile app supports most plugins; LAN access to Ollama required', 'Best for': 'Power users with paid plugins / paid sync' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot vs Joplin + Jarvis: Joplin is the only one with RAG-backed embedding search (nomic-embed-text, mxbai-embed-large), while both lack mobile AI plugin support in 2026.',
        callouts: [
          {
            type: 'tip',
            text: 'The mobile plugin column is the single biggest 2026 differentiator. Obsidian Mobile runs most plugins (including Smart Connections and Copilot) when Ollama is reachable on the LAN or via Tailscale. Logseq Mobile and Joplin Mobile do not run plugins at all — AI features are strictly desktop. If mobile AI matters, plan for capture-on-mobile + process-on-desktop, or look at Obsidian Mobile.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Logseq AI Plugins With Ollama',
        content:
          '**The recommended Logseq AI plugin in 2026 is logseq-copilot — same author as Copilot for Obsidian, configured to point at Ollama.** It adds chat blocks (`/copilot` slash command), inline rewriting, and journal-aware prompts directly inside Logseq\'s outliner. Logseq does not currently have an equivalent of Smart Connections (vault-wide embedding index), so semantic linking across the graph is not yet a solved problem in 2026.',
        items: [
          '**What it does:** chat blocks via slash commands, inline content generation, journal-aware prompts that pull the active page or selected blocks as context.',
          '**Install:** Settings → Plugins → Marketplace → search "logseq-copilot" → Install + Enable. Author: jarodise. It has had no update since 10 January 2025.',
          '**Configure for Ollama:** Settings → logseq-copilot → API Provider → "Custom OpenAI" or "Ollama" → API base URL `http://localhost:11434/v1` → model `llama3.2:3b` (or any Ollama model name).',
          '**Slash commands:** type `/copilot` in any block to start a chat. Output appears as nested blocks under the prompt — outliner-native, so responses become first-class outline content.',
          '**Selection-based prompts:** select blocks → run a custom prompt template ("Summarise these into three bullets") → result appended below the selection.',
          '**Daily-journal integration:** point a template at the daily journal page → end-of-day summarisation, weekly review questions, or backlink expansion become single-keystroke actions.',
          '**Is Logseq a RAG-based local knowledge base? No — not out of the box.** There is no graph-wide embedding index in 2026. Logseq backlinks remain explicit; semantic (RAG-style) discovery across pages is not yet supported by any open-source Logseq plugin. For a local knowledge base with retrieval-augmented generation, use Joplin + Jarvis instead.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Logseq-copilot output is just blocks — the same primitive as everything else in Logseq. This is the key advantage over Obsidian: AI responses are not floating sidebar text; they are graph nodes you can backlink, tag, query, and re-edit. Make heavy use of `/copilot` for capture, then refactor the response blocks the way you would any other note.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Joplin AI Plugins With Ollama',
        content:
          '**The recommended Joplin AI plugin in 2026 is Jarvis — it provides chat, summarisation, and embedding-backed semantic search across the entire notebook, all configurable to use Ollama.** Jarvis is the closest Joplin equivalent to Smart Connections + Copilot for Obsidian combined: one plugin, one config, two jobs.',
        items: [
          '**What it does:** chat sidebar, "Ask Jarvis" command across the whole notebook (embedding-backed retrieval), summarise selected note, generate notes from prompts, custom prompts on selections.',
          '**Install:** Tools → Options → Plugins → search "Jarvis" → Install + Enable. Author: Alon Bukai.',
          '**Configure for Ollama (chat):** Options → Jarvis → Model Provider → "OpenAI" with custom base URL → URL `http://localhost:11434/v1` → model `llama3.2:3b` → API key any non-empty string (Ollama ignores it).',
          '**Configure for Ollama (embeddings):** Options → Jarvis → Notes Database → enable Database → Embedding Model → "OpenAI" with custom base URL → URL `http://localhost:11434/v1` → model `nomic-embed-text`.',
          '**Initial indexing:** Jarvis embeds every note in the database when first enabled. Time on Mac M3 Pro with nomic-embed-text: 1K notes ~3 min, 5K notes ~15 min, 10K notes ~35 min. Re-embedding is incremental on save.',
          '**"Ask Jarvis" workflow:** Tools → Jarvis → Ask Jarvis → type a question → Jarvis retrieves relevant notes via embedding similarity and sends the chunks plus your question to the chat model. Equivalent to Copilot for Obsidian\'s vault QA.',
          '**Best for:** users who want a single plugin covering chat + retrieval inside Joplin without managing two separate plugins.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis stores its embedding database inside Joplin\'s SQLite database. The database file grows ~150–250 MB per 5,000 notes embedded with nomic-embed-text. If you sync the Joplin profile via Joplin Cloud or WebDAV, the embedding database is included in sync — plan for the bandwidth and sync-time cost. The embedding database itself is encrypted in transit when using Joplin\'s E2EE.',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'The Privacy Case Against Notion AI',
        content:
          '**Notion AI sends page content to third-party model providers by design — that is the architecture, not a configuration choice.** When you use Notion AI features on a page, Notion sends the page content to the model provider that handles the request and returns the response through Notion. Notion states that by default neither it nor its AI providers use customer data to train models, and that on its Enterprise plan most models offer zero data retention (on other plans, providers retain data for up to 30 days). The data still leaves your machine and sits under Notion\'s and its providers\' terms, not under your local file system. For users in regulated contexts (healthcare, legal, financial advice, journalism, GDPR-covered EU data) that is a structural difference that no setting removes.',
        items: [
          '**Notion AI architecture:** notes leave your machine to be processed by the model providers Notion uses (the current list is on Notion\'s subprocessor page), under Notion\'s data-processing terms — but still off your infrastructure.',
          '**Logseq + logseq-copilot architecture:** Logseq runs as a local app, the plugin sends prompts to your local Ollama, no note content reaches a third party unless you explicitly configure a cloud provider in the plugin.',
          '**Joplin + Jarvis architecture:** Joplin runs as a local app, Jarvis sends prompts to your local Ollama, embedding generation runs locally, no note content reaches a third party unless you explicitly configure a cloud provider in Jarvis.',
          '**Data residency:** with Logseq or Joplin + Ollama, every byte of note content stays on your machine. With Notion AI, note content is sent to Notion\'s servers and model providers; check Notion\'s subprocessor list for where they operate.',
          '**Audit trail:** with local LLMs, you can run a packet capture (Wireshark, Little Snitch, etc.) once after install and verify that the plugins make zero outbound calls during AI use. With Notion AI, outbound calls are inherent — there is nothing to verify.',
          '**Subprocessor risk:** Notion AI relies on the model providers listed on Notion\'s subprocessor page, each of which is a further party to review. Logseq and Joplin + Ollama have no subprocessors for the AI layer.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Notion AI sends note content to Notion\'s cloud and its model providers on every request; Logseq + logseq-copilot and Joplin + Jarvis route the same request to Ollama at localhost:11434/v1, so content never leaves the device.',
        callouts: [
          {
            type: 'tip',
            text: 'The clearest test of "is my notes app actually private?" is to disconnect the network and try AI features. Logseq + logseq-copilot + Ollama: works fully offline. Joplin + Jarvis + Ollama: works fully offline. Notion AI: returns an error. Run this test once after setup to confirm your stack does what you think it does.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Sync Without Cloud: Git, Syncthing, Joplin Server',
        content:
          '**Both Logseq and Joplin have multiple sync paths that never require trusting a third-party cloud with note content.** The right choice depends on whether you want zero-config (paid sync), Git-tracked history (developer-friendly), or peer-to-peer (no server).',
        items: [
          '**Logseq — built-in Git sync:** Settings → Sync → enable Git auto-commit. Logseq commits the graph to a configured Git remote on a schedule. Works with GitHub / GitLab / self-hosted Gitea. Plain-Markdown commits make history readable by humans.',
          '**Logseq — Syncthing (peer-to-peer):** install Syncthing on each device, point it at the Logseq graph folder. End-to-end encrypted, no central server, no third party. Excellent for desktop-to-desktop sync; works on Logseq Mobile when Syncthing-Fork (Android) or Möbius Sync (iOS) keeps the folder current.',
          '**Logseq — iCloud Drive:** keep the graph folder inside iCloud Drive on macOS / iOS. Cleanest path on Apple devices; data is at-rest encrypted by Apple but Apple holds the keys (not zero-knowledge).',
          '**Logseq Sync (paid E2EE):** the Logseq team\'s end-to-end encrypted sync. Trade-off: pay (~ to /year for the Pro tier including sync; pricing varies — check logseq.com), but get zero-config E2EE across devices including mobile.',
          '**Joplin — Joplin Cloud (paid E2EE):** the Joplin team\'s hosted sync with end-to-end encryption. Free for small note counts; paid tiers scale up. Hosted in the EU. Convenient and audit-friendly.',
          '**Joplin — self-hosted Joplin Server:** run the Joplin Server Docker image on a NAS / VPS / home server. End-to-end encryption from client to client; the server stores ciphertext. Best path for organisations wanting full ownership of the sync infrastructure.',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive:** Joplin supports any WebDAV endpoint, plus first-class support for Nextcloud, Dropbox, OneDrive. Always enable Joplin\'s built-in E2EE on top — these providers see only ciphertext.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Self-hosted Joplin Server is the answer for organisations that want auditable, on-premises sync without trusting a third-party cloud. Run it on a small VPS or home server, point all clients at it, enable E2EE — the server holds only ciphertext, and you control the host. This is significantly easier than self-hosting Notion (which is not officially supported) or Obsidian Sync infrastructure.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Mobile Plugin Gap: What Works and What Does Not',
        content:
          '**Neither Logseq Mobile nor Joplin Mobile supports plugins in 2026 — this is the single biggest constraint compared to Obsidian.** The mobile apps are functional capture and reading surfaces, but logseq-copilot and Jarvis run only on desktop. Any AI workflow has to assume mobile is for capture, desktop is for processing.',
        items: [
          '**Logseq Mobile (iOS / Android):** view, edit, and capture notes; backlinks and graph view work; sync works. Plugins do not run — including logseq-copilot. AI features are unavailable on mobile.',
          '**Joplin Mobile (iOS / Android):** view, edit, and capture notes; tags and search work; sync works (including E2EE). Plugins do not run — including Jarvis. AI features are unavailable on mobile.',
          '**Workaround pattern: capture on mobile, process on desktop.** Write notes freely on mobile. When you reach a desktop, run logseq-copilot or Jarvis to summarise, expand, link, or query the captured content.',
          '**Workaround pattern: home server + remote desktop.** Run logseq-copilot or Jarvis on a desktop in your home, access that desktop via Tailscale + a remote desktop / SSH tunnel from mobile when AI is needed. Adds setup cost; rarely worth it for casual users.',
          '**Workaround pattern: switch to Obsidian Mobile for AI use cases.** Obsidian Mobile runs most plugins. If mobile AI is critical, this is the simplest answer — at the cost of switching tools.',
          '**Why the gap exists:** both Logseq and Joplin run their plugin engines as desktop-only Node.js / Electron contexts. Mobile apps are native (Logseq Capacitor, Joplin React Native) and do not embed the plugin runtime. Removing the gap requires rewriting the plugin architecture — neither team has signalled this for 2026.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'If your AI use case is mobile-first (e.g., dictating notes on the go and wanting AI to summarise them immediately), Logseq and Joplin are not currently the right tools — Obsidian Mobile + LAN Ollama is. If your AI use case is desktop-first with mobile capture (the more common pattern), Logseq and Joplin both work well and the mobile gap is a minor inconvenience rather than a blocker.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'GDPR and EU Data Residency',
        content:
          '**For EU and DACH users, Logseq + logseq-copilot + Ollama and Joplin + Jarvis + Ollama are GDPR-friendlier than Notion AI by default architecture.** Note content never leaves the data controller\'s machine, so the data flows that GDPR Article 28 (processor agreements), Article 44 (international transfers), and BSI IT-Grundschutz require to be documented for SaaS tools simply do not exist for the local stack.',
        items: [
          '**Article 28 (Processor agreements):** with Notion AI, Notion acts as processor under its Data Processing Addendum and relies on sub-processors for AI, so the DPA and its sub-processor list need review. With Logseq / Joplin + Ollama, there is no third-party processor — just the data controller running local software.',
          '**Article 44 (International transfers):** depending on which providers Notion uses for a request, Notion AI may involve transfers outside the EU that need Standard Contractual Clauses and a transfer assessment — check Notion\'s DPA and subprocessor list. Local Ollama processing avoids the transfer for the AI step.',
          '**BSI IT-Grundschutz (DACH):** the German federal IT security guidance generally treats cloud services as outsourcing that needs a formal risk assessment. Local AI processing falls under the simpler in-house IT measures.',
          '**Right to erasure (Article 17):** with Notion AI, deleted content may remain with AI providers for a retention period (Notion states up to 30 days on non-Enterprise plans). With local Ollama, deletion is deletion on your own filesystem, including any backups and sync copies you control.',
          '**Auditability:** local stacks are easier to audit. Run a packet capture once, verify zero outbound traffic during AI use, document the result. Cloud AI services require relying on the vendor\'s SOC 2 / ISO 27001 reports.',
          '**EU-friendly hosting (when sync involves a server):** Joplin Cloud is hosted in the EU; self-hosted Joplin Server can be hosted on EU infrastructure (Hetzner, OVH, IONOS). Logseq Sync is operated by Logseq Inc. (US-based) — for strict EU residency, prefer Git or Syncthing for Logseq sync.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For organisations needing a defensible AI-features story under GDPR, the local-LLM-on-Logseq-or-Joplin stack is the simplest answer. The DPA discussion goes from "we use Notion and its AI sub-processors with these clauses" to "we use local software running on the controller\'s endpoint, no processor involved". The compliance team\'s job becomes much easier.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrating From Notion AI to Logseq or Joplin',
        content:
          '**Notion offers a native Markdown export that both Logseq and Joplin can import — Logseq preserves block-level structure better, Joplin preserves content but flattens nested blocks.** Either way, the migration is a one-time export-import, not an ongoing sync, and it stops sending page content to Notion\'s AI providers immediately.',
        numberedItems: [
          '**Export from Notion:** Settings → Settings & members → Settings → "Export all workspace content" → choose "Markdown & CSV" → download the ZIP. The export contains one .md file per page plus folders for nested pages.',
          '**Unzip and clean up:** Notion\'s export uses long page-ID suffixes in filenames (e.g., `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Run a quick rename script to drop the IDs if filenames matter for your new tool.',
          '**Logseq import path:** open Logseq → File → New Graph → point at a new folder → copy the unzipped Notion files into the graph\'s `pages/` folder. Logseq picks them up; backlinks (Notion\'s `[[Page]]` style) survive when files match. Block-level nesting is preserved because both Notion and Logseq use list-style block indentation.',
          '**Joplin import path:** Tools → Import → "MD - Markdown directory" → select the unzipped Notion folder. Joplin creates one note per .md file inside a notebook structure mirroring Notion\'s page hierarchy. Block-level nesting flattens — Notion\'s nested toggle lists become flat Markdown lists.',
          '**Verify the migration:** spot-check 10–20 pages — confirm content, links, and tags survived. If you used Notion databases extensively, the CSV export is separate; both Logseq and Joplin treat it as a flat file rather than a structured database, so plan for some manual restructuring.',
          '**Stop Notion AI:** disable the Notion AI subscription in account settings. Future AI work happens via logseq-copilot or Jarvis on your local machine.',
          '**Verify privacy posture:** disconnect the network → run AI features in your new tool → confirm they work. This is the test that proves the migration achieved its goal.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If you used Notion databases as structured data (project trackers, CRMs, etc.), the migration is more involved than for prose pages. Consider keeping those specific databases in Notion (without AI) while moving prose-heavy content to Logseq or Joplin — or migrate the databases to [AnythingLLM](https://anythingllm.com)\'s structured RAG, where the local LLM can query them as documents.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Sample Workflows: Daily Journal, Meeting Notes, Research',
        content:
          '**Three concrete workflows that show the local stack in action.** The first two are Logseq-centric (outliner / journal native); the third is Joplin-centric (longer-form notes).',
        items: [
          '**Logseq daily-journal summarisation:** end of day → open today\'s journal page → `/copilot Summarise this day in three bullets focused on decisions, blockers, and tomorrow\'s actions` → response appears as nested blocks. Save the prompt as a logseq-copilot template for one-keystroke runs.',
          '**Logseq weekly review:** Sunday evening → open a fresh page named `Week 19 review` → `/copilot Summarise the past 7 daily journal pages into 3 bullets per category: progress, blockers, themes` → logseq-copilot retrieves recent journal pages via the page link mechanism. Result becomes the seed of next week\'s planning.',
          '**Joplin meeting-note expansion:** during the meeting, capture rough bullets in a note → after the meeting, select all → Tools → Jarvis → "Expand and structure these notes" → output replaces or appends below. Save the prompt as a Jarvis preset.',
          '**Joplin research Q&A:** add 50–500 source notes (papers, articles, web clippings) into a single notebook → enable Jarvis Notes Database → wait for embedding → Tools → Jarvis → "Ask Jarvis" → ask cross-source questions ("Which sources discuss X?"). Equivalent to Obsidian Copilot vault QA but inside Joplin.',
          '**Logseq + Joplin combined:** capture in Logseq (fast, journal-native) → curate the durable items into Joplin (permanent reference). Run AI on each tool for its native strengths — quick chat / outline generation in Logseq, embedding-backed research Q&A in Joplin.',
          '**Mobile capture, desktop processing:** during the day, capture notes freely on Logseq Mobile or Joplin Mobile (no AI). At end-of-day on desktop, run logseq-copilot or Jarvis to summarise, link, and query — the AI catches up with what you captured offline.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The "mobile capture, desktop processing" pattern is the right way to think about Logseq + Joplin in 2026 given the mobile plugin gap. It is not a workaround — it matches how knowledge work actually happens. Mobile is for inputs (you have an idea, you capture it). Desktop is for synthesis (you process the captured material). The local LLM joins at synthesis time, which is exactly where its quality matters most.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Configuring logseq-copilot or Jarvis with a cloud provider by accident.** Both plugins offer "OpenAI" as a default provider. The local-only setup requires switching to a custom base URL pointing at `http://localhost:11434/v1`. Forgetting this means the plugin silently sends notes to OpenAI — exactly the failure mode you migrated away from. Verify with a packet capture.',
          '**Expecting plugin support on mobile.** Neither Logseq Mobile nor Joplin Mobile runs plugins in 2026. If you assume AI works everywhere your notes do, you will hit the wall the first time you try to summarise on the train. Plan for capture-on-mobile, process-on-desktop from day one.',
          '**Pointing the plugin at `http://localhost:11434/v1` from a different machine.** Localhost is per-machine. If you run Ollama on a desktop and Logseq on a laptop, you need the desktop\'s LAN IP (`http://192.168.1.20:11434/v1`) plus Ollama bound to `0.0.0.0:11434`.',
          '**Syncing the Joplin Jarvis embedding database to a free WebDAV tier with a small quota.** Embedding databases grow ~150–250 MB per 5,000 notes. Free tiers (Dropbox 2 GB) hit the limit fast at notebook scale. Plan for self-hosted Joplin Server or a paid tier when notebooks pass ~5,000 notes.',
          '**Not running an audit packet capture once.** Both plugins are open-source and well-behaved, but the only definitive proof that your stack is local-only is to run Wireshark / Little Snitch / equivalent during AI use and verify zero outbound traffic. Do this once after setup, document the result, move on.',
          '**Trying to use Logseq + logseq-copilot for embedding-backed retrieval.** logseq-copilot does not have a vault-wide embedding index in 2026. If you need "ask my whole graph", switch to Joplin + Jarvis or use Obsidian + Smart Connections. Logseq excels at outliner-native AI, not at semantic search.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Logseq — [logseq.com](https://logseq.com) and [github.com/logseq/logseq](https://github.com/logseq/logseq) (open-source outliner; AGPL 3.0).',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot) (community Logseq plugin; no licence stated).',
          'Joplin — [joplinapp.org](https://joplinapp.org) and [github.com/laurent22/joplin](https://github.com/laurent22/joplin) (open-source notebook; AGPL 3.0).',
          'Jarvis (Joplin) — [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) (open-source Joplin plugin; AGPL 3.0).',
          'Ollama — [ollama.com](https://ollama.com) and [github.com/ollama/ollama](https://github.com/ollama/ollama) (local LLM runtime; MIT).',
          'Notion AI security practices (providers, training, retention) — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices) (vendor documentation for the comparison context).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Logseq replace Notion for AI users?',
            a: 'Yes for prose pages and daily-journal workflows. Install logseq-copilot, point it at Ollama, and you have chat, summarisation, and template-based generation inside Logseq — no data leaving your machine. The gap is structured databases: Notion\'s database views (project trackers, CRMs) do not have a clean Logseq equivalent. Prose-heavy users replace Notion fully; database-heavy users either accept manual restructuring or keep specific databases in Notion (without AI) while moving prose to Logseq.',
          },
          {
            q: 'Does Joplin support local AI plugins?',
            a: 'Yes. The recommended plugin in 2026 is Jarvis, which provides chat, summarisation, and embedding-backed semantic search across the notebook. Configure Jarvis to use Ollama at `http://localhost:11434/v1` for chat and `http://localhost:11434/v1` with `nomic-embed-text` for embeddings. Other Ollama-aware Joplin plugins exist but Jarvis is the most actively maintained and feature-complete.',
          },
          {
            q: 'Which has better sync without cloud — Logseq or Joplin?',
            a: 'Joplin has the broader and more polished cloud-free sync story. Joplin supports self-hosted Joplin Server, WebDAV, Nextcloud, plus first-class E2EE on top of any backend. Logseq has built-in Git sync (excellent for developers) and works with Syncthing or iCloud Drive, but lacks a self-hosted equivalent of Joplin Server. For teams that want auditable on-premises sync, Joplin Server is the better path; for developers who want Git-tracked history, Logseq Git sync is the better path.',
          },
          {
            q: 'Can I migrate from Notion to Logseq with AI features intact?',
            a: 'Migration moves content, not the Notion AI subscription. Export from Notion as Markdown, import into Logseq, then install logseq-copilot and configure it with Ollama — the AI layer is rebuilt locally. Logseq preserves Notion\'s block-level nesting better than Joplin does because both tools use list-indented blocks as their primitive. Notion AI features (auto-fill, smart properties on databases) do not have direct Logseq equivalents — those workflows need to be rebuilt with logseq-copilot prompts or scripts.',
          },
          {
            q: 'Does Logseq work fully offline?',
            a: 'Yes. Logseq is a local desktop app with no required cloud component. The graph is a folder of Markdown files; the app reads and writes them locally. Network access is needed only for syncing to a remote (Git push, Syncthing peer discovery, Logseq Sync) and for running logseq-copilot against a cloud LLM provider — the latter is optional. With Ollama as the LLM provider, the entire stack runs offline.',
          },
          {
            q: 'Are Joplin AI plugins as mature as Obsidian\'s?',
            a: 'Obsidian has more AI plugins and more concurrent maintainers. Joplin has fewer plugins but Jarvis is feature-complete and actively maintained — covering chat, summarisation, and embedding-backed retrieval in a single plugin. For most users, Jarvis matches or exceeds the Obsidian Copilot + Smart Connections combination on Joplin\'s plain-Markdown notebooks; for power users wanting plugin variety (template engines, character chat, MOC generators), Obsidian still has more options.',
          },
          {
            q: 'Which is better for daily journaling with AI — Logseq or Joplin?',
            a: 'Logseq. The daily journal is a built-in primitive in Logseq — every day automatically gets a journal page, blocks become first-class, and logseq-copilot output becomes nested blocks under the prompt. Daily-journal AI workflows (end-of-day summary, weekly review, mood tagging) feel native. Joplin can replicate this with notebooks-per-month and Jarvis prompts, but the friction is higher.',
          },
          {
            q: 'Can I use the same vault on multiple devices?',
            a: 'Yes — both tools support multi-device use via their sync layer. Logseq: Git, Syncthing, iCloud Drive, or Logseq Sync. Joplin: Joplin Cloud, self-hosted Joplin Server, WebDAV, Nextcloud, Dropbox, or OneDrive. Caveat: AI plugins run only on desktop. The vault content syncs to mobile, but logseq-copilot and Jarvis do not run there. Plan for desktop-AI, mobile-capture.',
          },
          {
            q: 'Do AI plugins work with Joplin Mobile or Logseq Mobile?',
            a: 'No — neither tool supports plugins on mobile in 2026. Logseq Mobile and Joplin Mobile are read/write surfaces for the synced vault, but the plugin runtime (Node.js / Electron) does not exist on the mobile apps. AI features (logseq-copilot, Jarvis) run only on desktop. If mobile AI matters, the alternatives are Obsidian Mobile + LAN Ollama, or capture-on-mobile + process-on-desktop.',
          },
          {
            q: 'Is open-source local AI integration safer than Notion AI?',
            a: 'The architecture differs. Notion AI sends note content to third-party model providers by design; Notion states that by default neither it nor its providers train on customer data, and that Enterprise offers zero data retention. Logseq + logseq-copilot + Ollama and Joplin + Jarvis + Ollama send nothing to a third party unless you explicitly configure a cloud LLM provider. For GDPR-covered EU data, healthcare, legal, and journalism contexts, that difference matters: local stacks have no processor, no international transfer, and no subprocessor for the AI layer. Auditability is also simpler — a one-time packet capture shows whether any outbound traffic happens during AI use.',
          },
          {
            q: 'Does Logseq support RAG or work as a local knowledge base?',
            a: 'Not out of the box in 2026. Logseq has no vault-wide embedding index, so logseq-copilot cannot do retrieval-augmented generation (RAG) — semantic search across your whole graph. Its AI relies on explicit backlinks and the active page or selected blocks passed as context, not embeddings. If you need a searchable local knowledge base with RAG, use Joplin + Jarvis, which embeds every note with nomic-embed-text or mxbai-embed-large and retrieves the relevant chunks for chat. Logseq stays the stronger pick for outliner-native AI (chat blocks, daily-journal summarisation) — just not for cross-graph semantic Q&A.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Obsidian + Local LLM: 5 Plugins That Turn Your Vault Into a Second Brain (2026)](/power-local-llm/local-llm-with-obsidian-2026) — sister article for Obsidian users; the power-user alternative these readers are typically choosing against.',
          '[AI Note-Taking Plugins for Obsidian and Logseq, Compared](/power-local-llm/obsidian-logseq-ai-plugins) — a feature-by-feature look at logseq-copilot alongside four Obsidian-side AI plugins, framed around what each is actually built for.',
          '[Local LLM Personal Knowledge Base 2026](/power-local-llm/local-llm-personal-knowledge-base-2026) — broader PKB architecture that Logseq and Joplin feed into; covers the RAG layer, capture pipelines, and 10K+ item workflows.',
          '[Replace Grammarly and Notion AI With a Local LLM (2026)](/power-local-llm/replace-grammarly-notion-ai-with-local) — adjacent SaaS replacement guide focused specifically on the Notion AI exit path.',
          '[Replace Zapier With Local AI Agents: 5 Workflows That Save /Month (2026)](/power-local-llm/replace-zapier-with-local-ai-agents) — adjacent productivity-stack replacement for readers consolidating SaaS dependencies.',
          '[Khoj Review 2026: Self-Hosted AI Second Brain](/power-local-llm/khoj-ai-second-brain-review) — an AGPL-licensed AI second brain with native Obsidian and Notion sync, an alternative worth comparing to a Logseq/Joplin setup.',
          '[Best Local LLMs in 2026](/local-llms/best-local-llms-2026) — model authority for picking the chat and embedding models behind logseq-copilot and Jarvis.',
          '[Local LLM Software Directory 2026](/directory) — directory listings for Logseq, Joplin, Ollama, logseq-copilot, and Jarvis with licences and links.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-es.webp',
    title: 'Logseq y Joplin con LLMs locales: notas inteligentes sin sincronización en la nube (2026)',
    seoTitle: 'Logseq + Ollama: LLM local, RAG y Joplin (2026)',
    intro:
      '[Logseq](https://logseq.com) y [Joplin](https://joplinapp.org) son las dos aplicaciones de notas open source que en 2026 se integran limpiamente con un LLM local y nunca necesitan una conexión a la nube. Logseq ejecuta el plugin logseq-copilot contra [Ollama](https://ollama.com) para chat nativo del outliner e IA en el diario diario; Joplin ejecuta el plugin Jarvis contra Ollama para chat consciente de notas, resúmenes y búsqueda respaldada por embeddings — la opción más cercana a una verdadera base de conocimiento local con RAG. Ambas son más compatibles con el RGPD que Notion AI por arquitectura predeterminada: Notion envía el contenido de las páginas a proveedores de modelos de terceros; Logseq y Joplin no envían nada a menos que tú lo configures así. El inconveniente en 2026 es el móvil: ni Logseq ni Joplin admiten plugins en iOS o Android, por lo que las funciones de IA solo se ejecutan en el escritorio. Esta guía clasifica ambas herramientas según la configuración con Ollama, el soporte de RAG/embeddings, las rutas de sincronización sin nube (incluyendo iOS), la compatibilidad móvil, la comparación con Obsidian y el camino de migración desde Notion.',
    metaDescription:
      'Logseq + Ollama en LLM local: plugin logseq-copilot, límites de RAG frente a Joplin + Jarvis, sync sin nube y comparación con Obsidian. 2026.',
    twitterDescription:
      'Notas open source + IA local sin nube: Logseq (Ollama, sin RAG) vs Joplin + Jarvis (base de conocimiento con RAG). Sync, brecha móvil y migración desde Notion. 2026.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB de memoria unificada)',
      'PC con RTX 3060 12 GB o RTX 4060 8 GB',
      'PC con 16 GB de RAM (modo solo CPU como alternativa)',
    ],
    audience:
      'Usuarios de aplicaciones de notas open source, trabajadores del conocimiento con conciencia sobre la privacidad, profesionales de la UE/DACH sujetos al RGPD, usuarios que abandonan Notion AI, y personas que llevan un diario diario y quieren funciones de IA sin enviar sus notas a OpenAI o Anthropic.',
    readTime: '14 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin LLM local plugin',
    targetKeywords: [
      'logseq llm local',
      'joplin ia local',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq integración ollama',
      'logseq base de conocimiento local',
      'notas open source ia privacidad',
      'alternativa notion ai rgpd',
    ],
    leadAnswerBlock:
      '**Para la mayoría de los lectores en 2026, Logseq + logseq-copilot o Joplin + Jarvis combinados con Ollama es la alternativa privada correcta a Notion AI.** Elige Logseq si tu flujo de trabajo es diario diario + outliner; elige Joplin si quieres notas Markdown puras con sincronización cifrada de extremo a extremo. Ambos se conectan a Ollama en `http://localhost:11434/v1`, ambos admiten chat con la nota actual de forma predeterminada, y ambos son open source bajo licencias permisivas (Logseq AGPL 3.0, Joplin AGPL 3.0 — misma familia). Si necesitas una base de conocimiento local con búsqueda RAG (generación aumentada por recuperación) en todo tu cuaderno, elige Joplin + Jarvis: Logseq no tiene un índice de embeddings a nivel de vault en 2026, por lo que no es una base de conocimiento con RAG de fábrica. Ninguno envía contenido de notas a la nube a menos que configures explícitamente un proveedor en la nube en el plugin. El límite estricto en 2026: ninguna herramienta admite plugins en iOS o Android — las funciones de IA son exclusivamente de escritorio; el móvil se convierte en una superficie de captura manual que procesas con IA de vuelta en el escritorio. Para la migración desde Notion AI, Logseq tiene la ruta de importación más limpia a través del exportador nativo de Markdown de Notion; la importación de Notion en Joplin es funcional pero pierde la estructura a nivel de bloque.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor combinación de plugins de Logseq o Joplin para un LLM local privado en 2026?',
        answer:
          'Logseq + logseq-copilot o Joplin + plugin Jarvis, ambos apuntando a Ollama en `http://localhost:11434/v1`. logseq-copilot añade bloques de chat y comandos slash dentro de Logseq; Jarvis añade chat, resumen y Q&A respaldada por embeddings dentro de Joplin. Ambos son plugins open source AGPL, ambos se ejecutan solo localmente por defecto, y ambos admiten Ollama de forma nativa. El modelo de chat recomendado en 2026 es Llama 3.2 3B (predeterminado) o Phi-4 Mini para sistemas con 8 GB de RAM. Para búsqueda respaldada por embeddings (solo Joplin Jarvis — Logseq no expone actualmente un plugin de embeddings para todo el vault en 2026), usa nomic-embed-text o mxbai-embed-large. Soporte de plugins móviles: no disponible en ninguna herramienta en 2026 — las funciones de IA solo se ejecutan en el escritorio.',
        bullets: [
          'Logseq + logseq-copilot — bloques de chat mediante comandos slash dentro del outliner. Ideal para flujos de trabajo de diario diario y grafos.',
          'Joplin + plugin Jarvis — barra lateral de chat, resumen, búsqueda semántica respaldada por embeddings. Ideal para notas Markdown puras con sincronización robusta.',
          'Ambos plugins apuntan a Ollama via `http://localhost:11434/v1` — sin llamadas a la nube por defecto.',
          'Sync de Logseq sin nube: Git (integrado) o sincronización de archivos local mediante Syncthing/iCloud Drive. Sync de Joplin: Joplin Cloud cifrado de extremo a extremo, Joplin Server auto-alojado, o Nextcloud / WebDAV / Dropbox / OneDrive con E2EE.',
          'Brecha de plugins móviles (2026): ni Logseq Mobile ni Joplin Mobile admiten plugins. Las funciones de IA son solo de escritorio — el móvil es para captura, el escritorio para procesamiento.',
          'Migración desde Notion AI: Logseq tiene la ruta de importación Markdown más limpia; Joplin pierde la estructura a nivel de bloque pero preserva el contenido. Ambos dejan de enviar el contenido de las páginas a los proveedores de IA de Notion en el momento en que cambias.',
          'Modelos de Ollama recomendados: chat — Llama 3.2 3B o Phi-4 Mini; embeddings (solo Joplin Jarvis) — nomic-embed-text o mxbai-embed-large.',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Logseq o Joplin: ¿cuál deberías elegir?', anchor: '#which-tool' },
      { label: 'Tabla comparativa de herramientas', anchor: '#comparison-table' },
      { label: 'Plugins de IA de Logseq con Ollama', anchor: '#logseq-ai' },
      { label: 'Plugins de IA de Joplin con Ollama', anchor: '#joplin-ai' },
      { label: 'El caso de privacidad contra Notion AI', anchor: '#vs-notion' },
      { label: 'Sync sin nube: Git, Syncthing, Joplin Server', anchor: '#sync' },
      { label: 'Brecha de plugins móviles: qué funciona y qué no', anchor: '#mobile' },
      { label: 'RGPD y residencia de datos en la UE', anchor: '#gdpr' },
      { label: 'Migrar de Notion AI a Logseq o Joplin', anchor: '#notion-migration' },
      { label: 'Flujos de trabajo de ejemplo: diario diario, notas de reunión, investigación', anchor: '#workflows' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot es la combinación recomendada para usuarios de outliner / diario diario.** logseq-copilot añade bloques de chat y comandos slash dentro de Logseq, configurado contra Ollama en `http://localhost:11434/v1`. Ideal para usuarios que ya viven en el modelo de página de diario diario de Logseq.',
          '**Joplin + Jarvis es la combinación recomendada para usuarios de notas Markdown puras.** Jarvis añade una barra lateral de chat, comandos de resumen y búsqueda semántica respaldada por embeddings en todo el cuaderno. Ideal para usuarios que quieren un cuaderno estilo Notion con sincronización cifrada de extremo a extremo robusta.',
          '**Ambas herramientas son open source bajo AGPL 3.0** — la licencia es permisiva para uso personal y comercial; la única restricción es la divulgación del código fuente si las modificas y las alojas públicamente.',
          '**La postura de privacidad supera a Notion AI por arquitectura.** Notion AI envía el contenido de las páginas a proveedores de modelos de terceros por diseño; Logseq y Joplin no envían nada a menos que configures explícitamente un proveedor en la nube. Esta distinción es significativa para sanidad, derecho, periodismo y cualquier contexto regulado por el RGPD.',
          '**La brecha de plugins móviles es la mayor restricción en 2026.** Ni Logseq Mobile ni Joplin Mobile admiten plugins. Las funciones de IA solo se ejecutan en el escritorio — el móvil se convierte en una superficie de captura (escribir notas), y el procesamiento (resumir, chatear, recuperar) ocurre más tarde en el escritorio.',
          '**La sync sin nube es sencilla, pero cada herramienta toma un enfoque diferente.** Logseq tiene sincronización Git integrada y funciona limpiamente con Syncthing o iCloud Drive. Joplin tiene Joplin Cloud cifrado de extremo a extremo, Joplin Server auto-alojado, o cualquier backend WebDAV / Nextcloud / Dropbox con E2EE encima. Esto se aplica a los grafos en archivos Markdown, que ahora se mantienen aparte como Logseq OG; desde la versión 2.0, Logseq guarda los grafos en una base de datos, así que comprueba la sincronización y los plugins de tu versión.',
          '**La migración desde Notion AI es un viaje de ida que ambas herramientas gestionan.** Logseq importa el exportador Markdown de Notion con mayor fidelidad a nivel de bloque; Joplin importa el contenido pero aplana los bloques anidados. Una vez migrado, ninguna nota sale de tu máquina a menos que lo decidas.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Herramientas cubiertas:** Logseq (outliner, con el diario diario como primera opción) y Joplin (cuaderno Markdown puro). [Obsidian](https://obsidian.md) se menciona como referencia — su guía dedicada está enlazada al final.',
          '**Plugins de IA principales:** logseq-copilot para Logseq; Jarvis (y plugins similares compatibles con Ollama) para Joplin.',
          '**Backend LLM:** Ollama (recomendado) en `http://localhost:11434/v1`, o cualquier endpoint local compatible con OpenAI ([LM Studio](https://lmstudio.ai), servidor llama.cpp, vLLM).',
          '**Modelos de chat recomendados:** Llama 3.2 3B, Phi-4 Mini, Gemma 3 4B (sistemas con 16 GB de RAM); Qwen3 1.7B (8 GB de RAM).',
          '**Modelos de embedding recomendados (solo Joplin Jarvis):** nomic-embed-text (768 dimensiones, rápido), mxbai-embed-large (1024 dimensiones, más preciso).',
          '**Licencias:** Logseq AGPL 3.0; Joplin AGPL 3.0; logseq-copilot no indica licencia (plugin comunitario de jarodise, última actualización el 10 de enero de 2025); Jarvis (Joplin) AGPL 3.0.',
          '**Rutas de sync:** Logseq — Git integrado, Syncthing, iCloud Drive, Logseq Sync (de pago). Joplin — Joplin Cloud (de pago, E2EE), Joplin Server auto-alojado, WebDAV, Nextcloud, Dropbox, OneDrive (todos admiten E2EE).',
          '**Plugins móviles:** no admitidos en ninguna herramienta en 2026 — IA solo en escritorio.',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq o Joplin: ¿cuál deberías elegir?',
        content:
          '**Elige Logseq si tu flujo de trabajo de notas es principalmente diario diario o en forma de grafo; elige Joplin si tus notas son documentos Markdown puros con fuertes necesidades de sincronización.** Las dos herramientas tienen modelos mentales diferentes: Logseq es un outliner con enlaces bidireccionales y un diario diario como superficie de captura predeterminada; Joplin es un cuaderno de archivos Markdown con etiquetas, búsqueda y sincronización cifrada de extremo a extremo. El ecosistema de plugins de IA en 2026 refleja esto: logseq-copilot se integra en los bloques del outliner; Jarvis se integra en la barra lateral de Joplin.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot es adecuado para flujos de trabajo de outliner / diario diario; Joplin + Jarvis es adecuado para flujos de trabajo de cuaderno Markdown puro con sincronización cifrada de extremo a extremo robusta.',
          },
          {
            type: 'plain-terms',
            text: 'Ambas herramientas son alternativas privadas a Notion AI. La elección depende principalmente de cómo escribes notas. Logseq trata las notas como viñetas anidadas y te da una página de diario diario automáticamente — bueno para pensar en voz alta, capturar con marca de tiempo y referenciar en modo grafo. Joplin trata las notas como documentos Markdown completos en cuadernos — bueno para escritura de formato largo, documentación estructurada y dispositivos que necesitan sincronización cifrada. Ambos funcionan con un LLM local via Ollama, ambos son open source, y ambos dejan de enviar datos a nadie en el momento en que cambias desde Notion.',
          },
        ],
        decisionBlock: {
          title: 'Decisión: ¿Logseq o Joplin?',
          localIf: [
            'Llevas un diario diario y quieres que la IA resuma / agrupe / enlace días → Logseq + logseq-copilot',
            'Quieres backlinks estilo grafo y bloques del outliner con chat en línea → Logseq + logseq-copilot',
            'Escribes notas Markdown de formato largo (investigación, documentación, borradores) → Joplin + Jarvis',
            'Necesitas sincronización cifrada de extremo a extremo entre dispositivos → Joplin (mejor propuesta E2EE)',
            'Quieres búsqueda semántica respaldada por embeddings en todo el cuaderno → Joplin + Jarvis (Logseq no tiene equivalente en 2026)',
            'Estás migrando desde Notion y quieres la mayor fidelidad a nivel de bloque → Logseq',
          ],
          cloudIf: [
            'Necesitas funciones de IA en iOS o Android (no solo captura) → ninguna herramienta admite plugins en móvil en 2026; considera Obsidian Mobile + Ollama en LAN con Tailscale',
            'Necesitas colaboración multiusuario en tiempo real en el mismo vault → tanto Logseq como Joplin son de un solo usuario por diseño; la edición colaborativa no está en su modelo',
            'Necesitas calidad GPT-5.5 en cada respuesta de chat → equivalentes en la nube (la pila local alcanza ~70% de capacidad)',
          ],
          quick: [
            'Diario diario + outliner: Logseq + logseq-copilot',
            'Cuaderno Markdown puro + sync E2EE: Joplin + Jarvis',
            'Funciones de IA en móvil: no viable en 2026 — captura en móvil, procesamiento en escritorio',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Un patrón común es ejecutar ambos: Logseq para el diario diario y captura rápida (todo con marca de tiempo), Joplin para notas de referencia permanentes (más largas, etiquetadas, sincronizadas cifradas). Las dos herramientas no comparten una base de datos, pero ninguna es pesada — ejecutar ambas añade unos 200–400 MB de RAM combinados. Usa Logseq para "pensar" y Joplin para "saber", con el LLM local disponible en ambos.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tabla comparativa de herramientas',
        content:
          '**Los cuatro ejes que más importan: profundidad de plugins de IA, sync sin nube, soporte de plugins móviles y flujo de trabajo más adecuado.** Obsidian se incluye como referencia — los lectores que comparan las tres herramientas también deberían leer la guía dedicada de Obsidian enlazada al final.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq lidera en IA nativa del outliner y sync con Git; Joplin lidera en sync cifrada de extremo a extremo y recuperación respaldada por embeddings; Obsidian lidera en amplitud de plugins al costo de sync de pago y una licencia no OSI.',
          },
        ],
        columns: ['Herramienta', 'Plugins de IA', 'Sync (sin nube)', 'Móvil', 'Ideal para'],
        rows: [
          { 'Herramienta': '[Logseq](https://logseq.com)', 'Plugins de IA': 'logseq-copilot (bloques de chat, comandos slash), variantes del plugin GPT-3', 'Sync (sin nube)': 'Git integrado, Syncthing, iCloud Drive, Logseq Sync (de pago E2EE)', 'Móvil': 'App móvil disponible; plugins no admitidos en móvil (2026)', 'Ideal para': 'Flujo de trabajo de diario diario + outliner' },
          { 'Herramienta': '[Joplin](https://joplinapp.org)', 'Plugins de IA': 'Jarvis (chat, resumen, Q&A respaldada por embeddings), integraciones compatibles con [Ollama](https://ollama.com)', 'Sync (sin nube)': 'Joplin Cloud (de pago E2EE), Joplin Server auto-alojado, WebDAV, Nextcloud, Dropbox, OneDrive (todos compatibles con E2EE)', 'Móvil': 'App móvil disponible; plugins no admitidos en móvil (2026)', 'Ideal para': 'Cuaderno Markdown + sync E2EE' },
          { 'Herramienta': '[Obsidian](https://obsidian.md) (referencia)', 'Plugins de IA': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot', 'Sync (sin nube)': 'Git, Syncthing, iCloud Drive, Obsidian Sync (de pago E2EE)', 'Móvil': 'La app móvil admite la mayoría de plugins; se requiere acceso LAN a Ollama', 'Ideal para': 'Usuarios avanzados con plugins de pago / sync de pago' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot frente a Joplin + Jarvis: Joplin es el único con búsqueda semántica respaldada por embeddings (nomic-embed-text, mxbai-embed-large), mientras que ninguno de los dos admite plugins de IA en móvil en 2026.',
        callouts: [
          {
            type: 'tip',
            text: 'La columna de móvil es el mayor diferenciador de 2026. Obsidian Mobile ejecuta la mayoría de plugins (incluidos Smart Connections y Copilot) cuando Ollama es accesible en la LAN o via Tailscale. Logseq Mobile y Joplin Mobile no ejecutan ningún plugin — las funciones de IA son estrictamente de escritorio. Si la IA en móvil importa, planifica captura en móvil + procesamiento en escritorio, o echa un vistazo a Obsidian Mobile.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Plugins de IA de Logseq con Ollama',
        content:
          '**El plugin de IA de Logseq recomendado en 2026 es logseq-copilot — mismo autor que Copilot for Obsidian, configurado para apuntar a Ollama.** Añade bloques de chat (comando slash `/copilot`), reescritura en línea y prompts conscientes del diario directamente dentro del outliner de Logseq. Logseq actualmente no tiene un equivalente a Smart Connections (índice de embeddings para todo el vault), por lo que el enlace semántico a través del grafo aún no es un problema resuelto en 2026.',
        items: [
          '**Qué hace:** bloques de chat mediante comandos slash, generación de contenido en línea, prompts conscientes del diario que toman la página activa o los bloques seleccionados como contexto.',
          '**Instalación:** Configuración → Plugins → Marketplace → busca "logseq-copilot" → Instalar + Habilitar. Autor: jarodise. No se actualiza desde el 10 de enero de 2025.',
          '**Configurar para Ollama:** Configuración → logseq-copilot → API Provider → "Custom OpenAI" u "Ollama" → URL base de API `http://localhost:11434/v1` → modelo `llama3.2:3b` (o cualquier nombre de modelo de Ollama).',
          '**Comandos slash:** escribe `/copilot` en cualquier bloque para iniciar un chat. La salida aparece como bloques anidados bajo el prompt — nativo del outliner, por lo que las respuestas se convierten en contenido de esquema de primera clase.',
          '**Prompts basados en selección:** selecciona bloques → ejecuta una plantilla de prompt personalizada ("Resume estos en tres puntos") → el resultado se añade debajo de la selección.',
          '**Integración con el diario diario:** apunta una plantilla a la página del diario diario → el resumen de fin de día, las preguntas de revisión semanal o la expansión de backlinks se convierten en acciones con una sola tecla.',
          '**¿Es Logseq una base de conocimiento local basada en RAG? No, no de fábrica.** No existe un índice de embeddings para todo el grafo en 2026. Los backlinks de Logseq siguen siendo explícitos; el descubrimiento semántico (estilo RAG) entre páginas aún no está soportado por ningún plugin open source de Logseq. Para una base de conocimiento local con RAG, usa Joplin + Jarvis.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La salida de logseq-copilot son solo bloques — el mismo primitivo que todo lo demás en Logseq. Esta es la ventaja clave sobre Obsidian: las respuestas de IA no son texto flotante en la barra lateral; son nodos del grafo que puedes enlazar, etiquetar, consultar y reeditar. Usa `/copilot` intensivamente para la captura, luego refactoriza los bloques de respuesta como harías con cualquier otra nota.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Plugins de IA de Joplin con Ollama',
        content:
          '**El plugin de IA de Joplin recomendado en 2026 es Jarvis — proporciona chat, resumen y búsqueda semántica respaldada por embeddings en todo el cuaderno, todo configurable para usar Ollama.** Jarvis es el equivalente de Joplin más cercano a Smart Connections + Copilot for Obsidian combinados: un plugin, una configuración, dos trabajos.',
        items: [
          '**Qué hace:** barra lateral de chat, comando "Ask Jarvis" en todo el cuaderno (recuperación respaldada por embeddings), resumir nota seleccionada, generar notas a partir de prompts, prompts personalizados en selecciones.',
          '**Instalación:** Herramientas → Opciones → Plugins → busca "Jarvis" → Instalar + Habilitar. Autor: Alon Bukai.',
          '**Configurar para Ollama (chat):** Opciones → Jarvis → Model Provider → "OpenAI" con URL base personalizada → URL `http://localhost:11434/v1` → modelo `llama3.2:3b` → clave API cualquier cadena no vacía (Ollama la ignora).',
          '**Configurar para Ollama (embeddings):** Opciones → Jarvis → Notes Database → habilitar Database → Embedding Model → "OpenAI" con URL base personalizada → URL `http://localhost:11434/v1` → modelo `nomic-embed-text`.',
          '**Indexación inicial:** Jarvis integra cada nota en la base de datos cuando se habilita por primera vez. Tiempo en Mac M3 Pro con nomic-embed-text: 1K notas ~3 min, 5K notas ~15 min, 10K notas ~35 min. La reintegración al guardar es incremental.',
          '**Flujo de trabajo "Ask Jarvis":** Herramientas → Jarvis → Ask Jarvis → escribe una pregunta → Jarvis recupera notas relevantes por similitud de embedding y envía los fragmentos más tu pregunta al modelo de chat. Equivalente al QA del vault de Copilot for Obsidian.',
          '**Ideal para:** usuarios que quieren un único plugin que cubra chat + recuperación dentro de Joplin sin gestionar dos plugins separados.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis almacena su base de datos de embeddings dentro de la base de datos SQLite de Joplin. El archivo de base de datos crece ~150–250 MB por cada 5.000 notas integradas con nomic-embed-text. Si sincronizas el perfil de Joplin via Joplin Cloud o WebDAV, la base de datos de embeddings se incluye en la sync — planifica el costo de ancho de banda y tiempo de sincronización. La base de datos de embeddings en sí está cifrada en tránsito cuando se usa el E2EE de Joplin.',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'El caso de privacidad contra Notion AI',
        content:
          '**Notion AI envía el contenido de las páginas a proveedores de modelos de terceros por diseño — eso es la arquitectura, no una elección de configuración.** Cuando usas las funciones de Notion AI en una página, Notion envía el contenido de la página al proveedor de modelos que gestiona la solicitud y devuelve la respuesta a través de Notion. Notion afirma que, por defecto, ni Notion ni sus proveedores de IA usan los datos de los clientes para entrenar modelos, y que en su plan Enterprise la mayoría de los modelos ofrecen retención cero de datos (en los demás planes, los proveedores conservan los datos hasta 30 días). Aun así, los datos salen de tu máquina y quedan bajo los términos de Notion y de sus proveedores, no bajo tu sistema de archivos local. Para usuarios en contextos regulados (sanidad, derecho, asesoramiento financiero, periodismo, datos de la UE cubiertos por el RGPD) es una diferencia estructural que ninguna configuración elimina.',
        items: [
          '**Arquitectura de Notion AI:** las notas salen de tu máquina para ser procesadas por los proveedores de modelos que usa Notion (la lista actual está en la página de subencargados de Notion), bajo los términos de tratamiento de datos de Notion — pero aún fuera de tu infraestructura.',
          '**Arquitectura de Logseq + logseq-copilot:** Logseq se ejecuta como una aplicación local, el plugin envía los prompts a tu Ollama local, ningún contenido de nota llega a un tercero a menos que configures explícitamente un proveedor en la nube en el plugin.',
          '**Arquitectura de Joplin + Jarvis:** Joplin se ejecuta como una aplicación local, Jarvis envía los prompts a tu Ollama local, la generación de embeddings se ejecuta localmente, ningún contenido de nota llega a un tercero a menos que configures explícitamente un proveedor en la nube en Jarvis.',
          '**Residencia de datos:** con Logseq o Joplin + Ollama, cada byte de contenido de nota permanece en tu máquina. Con Notion AI, el contenido de las notas se envía a los servidores de Notion y a sus proveedores de modelos; consulta la lista de subencargados de Notion para saber dónde operan.',
          '**Pista de auditoría:** con LLMs locales, puedes ejecutar una captura de paquetes (Wireshark, Little Snitch, etc.) una vez después de la instalación y verificar que los plugins realizan cero llamadas salientes durante el uso de IA. Con Notion AI, las llamadas salientes son inherentes — no hay nada que verificar.',
          '**Riesgo de subprocesadores:** Notion AI depende de los proveedores de modelos que figuran en la página de subencargados de Notion, cada uno de los cuales es un tercero adicional que debe revisarse. Logseq y Joplin + Ollama no tienen subprocesadores para la capa de IA.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Notion AI envía el contenido de las notas a la nube de Notion y a sus proveedores de modelos en cada solicitud; Logseq + logseq-copilot y Joplin + Jarvis dirigen la misma solicitud a Ollama en localhost:11434/v1, por lo que el contenido nunca sale del dispositivo.',
        callouts: [
          {
            type: 'tip',
            text: 'La prueba más clara de "¿es mi aplicación de notas realmente privada?" es desconectar la red e intentar usar las funciones de IA. Logseq + logseq-copilot + Ollama: funciona completamente sin conexión. Joplin + Jarvis + Ollama: funciona completamente sin conexión. Notion AI: devuelve un error. Haz esta prueba una vez después de la configuración para confirmar que tu stack hace lo que crees.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Sync sin nube: Git, Syncthing, Joplin Server',
        content:
          '**Tanto Logseq como Joplin tienen múltiples rutas de sync que nunca requieren confiar el contenido de las notas a una nube de terceros.** La elección correcta depende de si quieres cero configuración (sync de pago), historial rastreado por Git (amigable para desarrolladores) o par a par (sin servidor).',
        items: [
          '**Logseq — sync Git integrada:** Configuración → Sync → habilitar auto-commit de Git. Logseq confirma el grafo en un remoto Git configurado según un calendario. Funciona con GitHub / GitLab / Gitea auto-alojado. Los commits de Markdown puro hacen que el historial sea legible para humanos.',
          '**Logseq — Syncthing (par a par):** instala Syncthing en cada dispositivo, apúntalo a la carpeta del grafo de Logseq. Cifrado de extremo a extremo, sin servidor central, sin terceros. Excelente para sync de escritorio a escritorio; funciona en Logseq Mobile cuando Syncthing-Fork (Android) o Möbius Sync (iOS) mantiene la carpeta actualizada.',
          '**Logseq — iCloud Drive:** mantén la carpeta del grafo dentro de iCloud Drive en macOS / iOS. La ruta más limpia en dispositivos Apple; los datos están cifrados en reposo por Apple, pero Apple guarda las claves (no es zero-knowledge).',
          '**Logseq Sync (de pago E2EE):** la sync cifrada de extremo a extremo del equipo de Logseq. Desventaja: de pago (el nivel Pro incluye sync; los precios varían — consulta logseq.com), pero ofrece E2EE sin configuración en todos los dispositivos incluido el móvil.',
          '**Joplin — Joplin Cloud (de pago E2EE):** la sync alojada del equipo de Joplin con cifrado de extremo a extremo. Gratis para cantidades pequeñas de notas; los niveles de pago escalan. Alojado en la UE. Conveniente y amigable para auditorías.',
          '**Joplin — Joplin Server auto-alojado:** ejecuta la imagen Docker de Joplin Server en un NAS / VPS / servidor doméstico. Cifrado de extremo a extremo de cliente a cliente; el servidor almacena texto cifrado. La mejor opción para organizaciones que quieren propiedad total de la infraestructura de sync.',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive:** Joplin admite cualquier endpoint WebDAV, más soporte de primera clase para Nextcloud, Dropbox, OneDrive. Siempre habilita el E2EE integrado de Joplin encima — estos proveedores solo ven texto cifrado.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Joplin Server auto-alojado es la respuesta para organizaciones que quieren sync auditable en las instalaciones sin confiar en una nube de terceros. Ejecútalo en un pequeño VPS o servidor doméstico, apunta todos los clientes a él, habilita E2EE — el servidor solo guarda texto cifrado y tú controlas el host. Esto es significativamente más fácil que auto-alojar Notion (no admitido oficialmente) o la infraestructura de Obsidian Sync.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Brecha de plugins móviles: qué funciona y qué no',
        content:
          '**Ni Logseq Mobile ni Joplin Mobile admiten plugins en 2026 — esta es la mayor restricción en comparación con Obsidian.** Las apps móviles son superficies funcionales de captura y lectura, pero logseq-copilot y Jarvis solo se ejecutan en el escritorio. Cualquier flujo de trabajo de IA debe asumir que el móvil es para captura y el escritorio para procesamiento.',
        items: [
          '**Logseq Mobile (iOS / Android):** ver, editar y capturar notas; los backlinks y la vista de grafo funcionan; la sync funciona. Los plugins no se ejecutan — incluido logseq-copilot. Las funciones de IA no están disponibles en móvil.',
          '**Joplin Mobile (iOS / Android):** ver, editar y capturar notas; las etiquetas y la búsqueda funcionan; la sync funciona (incluido E2EE). Los plugins no se ejecutan — incluido Jarvis. Las funciones de IA no están disponibles en móvil.',
          '**Patrón alternativo: captura en móvil, procesamiento en escritorio.** Escribe notas libremente en móvil. Cuando llegas al escritorio, ejecuta logseq-copilot o Jarvis para resumir, expandir, enlazar o consultar el contenido capturado.',
          '**Patrón alternativo: servidor doméstico + escritorio remoto.** Ejecuta logseq-copilot o Jarvis en un escritorio en tu casa, accede a ese escritorio via Tailscale + un escritorio remoto / túnel SSH desde el móvil cuando se necesita IA. Añade costo de configuración; rara vez vale la pena para usuarios ocasionales.',
          '**Patrón alternativo: cambiar a Obsidian Mobile para casos de uso de IA.** Obsidian Mobile ejecuta la mayoría de plugins. Si la IA en móvil es crítica, esta es la respuesta más sencilla — al costo de cambiar de herramienta.',
          '**Por qué existe la brecha:** tanto Logseq como Joplin ejecutan sus motores de plugins como contextos Node.js / Electron exclusivos del escritorio. Las apps móviles son nativas (Logseq Capacitor, Joplin React Native) y no incorporan el runtime de plugins. Eliminar la brecha requiere reescribir la arquitectura de plugins — ningún equipo ha señalado esto para 2026.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Si tu caso de uso de IA es principalmente móvil (p. ej., dictar notas en movimiento y querer que la IA las resuma inmediatamente), Logseq y Joplin no son las herramientas correctas actualmente — Obsidian Mobile + Ollama en LAN lo es. Si tu caso de uso de IA es principalmente de escritorio con captura móvil (el patrón más común), Logseq y Joplin funcionan bien y la brecha móvil es una inconveniencia menor en lugar de un bloqueador.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'RGPD y residencia de datos en la UE',
        content:
          '**Para usuarios de la UE y DACH, Logseq + logseq-copilot + Ollama y Joplin + Jarvis + Ollama son más compatibles con el RGPD que Notion AI por arquitectura predeterminada.** El contenido de las notas nunca sale de la máquina del responsable del tratamiento, por lo que los flujos de datos que el artículo 28 del RGPD (acuerdos con encargados del tratamiento), el artículo 44 (transferencias internacionales) y BSI IT-Grundschutz requieren documentar para herramientas SaaS simplemente no existen para la pila local.',
        items: [
          '**Artículo 28 (Acuerdos con encargados del tratamiento):** con Notion AI, Notion actúa como encargado del tratamiento bajo su Adenda de Procesamiento de Datos y recurre a subencargados para la IA, por lo que hay que revisar el APD y su lista de subencargados. Con Logseq / Joplin + Ollama, no hay ningún encargado del tratamiento de terceros — solo el responsable ejecutando software local.',
          '**Artículo 44 (Transferencias internacionales):** según los proveedores que Notion use para una solicitud, Notion AI puede implicar transferencias fuera de la UE que requieren Cláusulas Contractuales Estándar y una evaluación de la transferencia — consulta el APD y la lista de subencargados de Notion. El procesamiento local de Ollama evita la transferencia en el paso de IA.',
          '**BSI IT-Grundschutz (DACH):** las directrices federales de seguridad informática de Alemania suelen tratar los servicios en la nube como subcontratación que requiere una evaluación formal de riesgos. El procesamiento de IA local cae bajo las medidas más sencillas de TI interna.',
          '**Derecho de supresión (Artículo 17):** con Notion AI, el contenido eliminado puede permanecer en los proveedores de IA durante un periodo de retención (Notion indica hasta 30 días en los planes que no son Enterprise). Con Ollama local, la eliminación es la eliminación en tu propio sistema de archivos, incluidas las copias de seguridad y de sincronización que controlas.',
          '**Auditabilidad:** las pilas locales son más fáciles de auditar. Ejecuta una captura de paquetes una vez, verifica cero tráfico saliente durante el uso de IA, documenta el resultado. Los servicios de IA en la nube requieren confiar en los informes SOC 2 / ISO 27001 del proveedor.',
          '**Alojamiento compatible con la UE (cuando la sync implica un servidor):** Joplin Cloud está alojado en la UE; Joplin Server auto-alojado puede alojarse en infraestructura de la UE (Hetzner, OVH, IONOS). Logseq Sync está operado por Logseq Inc. (con sede en EE. UU.) — para residencia estricta en la UE, prefiere Git o Syncthing para la sync de Logseq.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para organizaciones que necesitan una historia defendible de funciones de IA bajo el RGPD, la pila de LLM local en Logseq o Joplin es la respuesta más sencilla. La discusión sobre el APD pasa de "usamos Notion y sus subencargados de IA con estas cláusulas" a "usamos software local ejecutándose en el endpoint del responsable, sin ningún encargado del tratamiento implicado". El trabajo del equipo de cumplimiento se vuelve mucho más sencillo.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrar de Notion AI a Logseq o Joplin',
        content:
          '**Notion ofrece una exportación nativa de Markdown que tanto Logseq como Joplin pueden importar — Logseq preserva mejor la estructura a nivel de bloque, Joplin preserva el contenido pero aplana los bloques anidados.** De cualquier manera, la migración es una exportación-importación única, no una sync continua, y detiene de inmediato el envío del contenido de las páginas a los proveedores de IA de Notion.',
        numberedItems: [
          '**Exportar desde Notion:** Configuración → Configuración y miembros → Configuración → "Exportar todo el contenido del espacio de trabajo" → elige "Markdown & CSV" → descarga el ZIP. La exportación contiene un archivo .md por página más carpetas para páginas anidadas.',
          '**Descomprimir y limpiar:** la exportación de Notion usa sufijos largos de ID de página en los nombres de archivo (p. ej., `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Ejecuta un script rápido de renombrado para eliminar los IDs si los nombres de archivo importan para tu nueva herramienta.',
          '**Ruta de importación de Logseq:** abre Logseq → Archivo → Nuevo grafo → apunta a una nueva carpeta → copia los archivos de Notion descomprimidos en la carpeta `pages/` del grafo. Logseq los reconoce; los backlinks (estilo `[[Página]]` de Notion) sobreviven cuando los archivos coinciden. El anidamiento a nivel de bloque se preserva porque tanto Notion como Logseq usan sangría de bloques estilo lista.',
          '**Ruta de importación de Joplin:** Herramientas → Importar → "MD - Markdown directory" → selecciona la carpeta de Notion descomprimida. Joplin crea una nota por archivo .md dentro de una estructura de cuaderno que refleja la jerarquía de páginas de Notion. El anidamiento a nivel de bloque se aplana — las listas desplegables anidadas de Notion se convierten en listas Markdown planas.',
          '**Verificar la migración:** comprueba al azar 10–20 páginas — confirma que el contenido, los enlaces y las etiquetas sobrevivieron. Si usaste bases de datos de Notion extensivamente, la exportación CSV es separada; tanto Logseq como Joplin la tratan como un archivo plano en lugar de una base de datos estructurada, así que planifica alguna reestructuración manual.',
          '**Detener Notion AI:** desactiva la suscripción a Notion AI en la configuración de la cuenta. El trabajo de IA futuro ocurre via logseq-copilot o Jarvis en tu máquina local.',
          '**Verificar la postura de privacidad:** desconecta la red → ejecuta las funciones de IA en tu nueva herramienta → confirma que funcionan. Esta es la prueba que demuestra que la migración logró su objetivo.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si usaste bases de datos de Notion como datos estructurados (rastreadores de proyectos, CRMs, etc.), la migración es más compleja que para páginas de prosa. Considera mantener esas bases de datos específicas en Notion (sin IA) mientras mueves el contenido con mucho texto a Logseq o Joplin — o migra las bases de datos al RAG estructurado de [AnythingLLM](https://anythingllm.com), donde el LLM local puede consultarlas como documentos.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Flujos de trabajo de ejemplo: diario diario, notas de reunión, investigación',
        content:
          '**Tres flujos de trabajo concretos que muestran la pila local en acción.** Los dos primeros son centrados en Logseq (nativos del outliner / diario); el tercero es centrado en Joplin (notas de formato más largo).',
        items: [
          '**Resumen del diario diario de Logseq:** al final del día → abre la página del diario de hoy → `/copilot Resume este día en tres puntos centrados en decisiones, bloqueos y acciones para mañana` → la respuesta aparece como bloques anidados. Guarda el prompt como plantilla de logseq-copilot para ejecuciones con una sola tecla.',
          '**Revisión semanal de Logseq:** domingo por la tarde → abre una página nueva llamada `Revisión semana 19` → `/copilot Resume las últimas 7 páginas del diario diario en 3 puntos por categoría: progreso, bloqueos, temas` → logseq-copilot recupera páginas del diario recientes via el mecanismo de enlace de páginas. El resultado se convierte en la semilla de la planificación de la próxima semana.',
          '**Expansión de notas de reunión de Joplin:** durante la reunión, captura viñetas aproximadas en una nota → después de la reunión, selecciona todo → Herramientas → Jarvis → "Expande y estructura estas notas" → la salida reemplaza o se añade a continuación. Guarda el prompt como preset de Jarvis.',
          '**Q&A de investigación de Joplin:** añade 50–500 notas de fuentes (artículos, documentos, recortes web) en un solo cuaderno → habilita Jarvis Notes Database → espera a la integración → Herramientas → Jarvis → "Ask Jarvis" → haz preguntas entre fuentes ("¿Qué fuentes hablan de X?"). Equivalente al QA del vault de Obsidian Copilot pero dentro de Joplin.',
          '**Logseq + Joplin combinados:** captura en Logseq (rápido, nativo del diario) → cura los elementos duraderos en Joplin (referencia permanente). Ejecuta IA en cada herramienta para sus puntos fuertes nativos — chat rápido / generación de esquemas en Logseq, Q&A de investigación respaldada por embeddings en Joplin.',
          '**Captura en móvil, procesamiento en escritorio:** durante el día, captura notas libremente en Logseq Mobile o Joplin Mobile (sin IA). Al final del día en el escritorio, ejecuta logseq-copilot o Jarvis para resumir, enlazar y consultar — la IA se pone al día con lo que capturaste sin conexión.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'El patrón de "captura en móvil, procesamiento en escritorio" es la forma correcta de pensar en Logseq + Joplin en 2026 dada la brecha de plugins móviles. No es una solución alternativa — corresponde a cómo funciona realmente el trabajo del conocimiento. El móvil es para las entradas (tienes una idea, la capturas). El escritorio es para la síntesis (procesas el material capturado). El LLM local se une en el momento de la síntesis, que es exactamente donde más importa su calidad.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Configurar logseq-copilot o Jarvis con un proveedor en la nube por accidente.** Ambos plugins ofrecen "OpenAI" como proveedor predeterminado. La configuración solo local requiere cambiar a una URL base personalizada que apunte a `http://localhost:11434/v1`. Olvidar esto significa que el plugin envía notas silenciosamente a OpenAI — exactamente el modo de fallo del que migraste. Verifica con una captura de paquetes.',
          '**Esperar soporte de plugins en móvil.** Ni Logseq Mobile ni Joplin Mobile ejecuta plugins en 2026. Si asumes que la IA funciona en cualquier lugar donde estén tus notas, te toparás con el límite la primera vez que intentes resumir en el tren. Planifica captura en móvil, procesamiento en escritorio desde el primer día.',
          '**Apuntar el plugin a `http://localhost:11434/v1` desde una máquina diferente.** Localhost es por máquina. Si ejecutas Ollama en un escritorio y Logseq en un portátil, necesitas la IP de LAN del escritorio (`http://192.168.1.20:11434/v1`) más Ollama enlazado a `0.0.0.0:11434`.',
          '**Sincronizar la base de datos de embeddings de Joplin Jarvis con un nivel WebDAV gratuito con cuota pequeña.** Las bases de datos de embeddings crecen ~150–250 MB por cada 5.000 notas. Los niveles gratuitos (Dropbox 2 GB) alcanzan el límite rápidamente a escala de cuaderno. Planifica Joplin Server auto-alojado o un nivel de pago cuando los cuadernos superen ~5.000 notas.',
          '**No ejecutar una captura de paquetes de auditoría una vez.** Ambos plugins son open source y se comportan bien, pero la única prueba definitiva de que tu pila es solo local es ejecutar Wireshark / Little Snitch / equivalente durante el uso de IA y verificar cero tráfico saliente. Hazlo una vez después de la configuración, documenta el resultado, sigue adelante.',
          '**Intentar usar Logseq + logseq-copilot para recuperación respaldada por embeddings.** logseq-copilot no tiene un índice de embeddings para todo el grafo en 2026. Si necesitas "pregunta a todo mi grafo", cambia a Joplin + Jarvis o usa Obsidian + Smart Connections. Logseq sobresale en IA nativa del outliner, no en búsqueda semántica.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Logseq — [logseq.com](https://logseq.com) y [github.com/logseq/logseq](https://github.com/logseq/logseq) (outliner open source; AGPL 3.0).',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot) (plugin comunitario de Logseq; sin licencia indicada).',
          'Joplin — [joplinapp.org](https://joplinapp.org) y [github.com/laurent22/joplin](https://github.com/laurent22/joplin) (cuaderno open source; AGPL 3.0).',
          'Jarvis (Joplin) — [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) (plugin open source de Joplin; AGPL 3.0).',
          'Ollama — [ollama.com](https://ollama.com) y [github.com/ollama/ollama](https://github.com/ollama/ollama) (runtime de LLM local; MIT).',
          'Prácticas de seguridad de Notion AI (proveedores, entrenamiento, retención) — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices) (documentación del proveedor para el contexto comparativo).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Logseq reemplazar a Notion para usuarios de IA?',
            a: 'Sí para páginas de prosa y flujos de trabajo de diario diario. Instala logseq-copilot, apúntalo a Ollama, y tendrás chat, resumen y generación basada en plantillas dentro de Logseq — sin que los datos salgan de tu máquina. La brecha son las bases de datos estructuradas: las vistas de base de datos de Notion (rastreadores de proyectos, CRMs) no tienen un equivalente limpio en Logseq. Los usuarios con mucho texto reemplazan Notion completamente; los usuarios con muchas bases de datos aceptan reestructuración manual o mantienen bases de datos específicas en Notion (sin IA) mientras mueven el texto a Logseq.',
          },
          {
            q: '¿Admite Joplin plugins de IA locales?',
            a: 'Sí. El plugin recomendado en 2026 es Jarvis, que proporciona chat, resumen y búsqueda semántica respaldada por embeddings en todo el cuaderno. Configura Jarvis para usar Ollama en `http://localhost:11434/v1` para chat y `http://localhost:11434/v1` con `nomic-embed-text` para embeddings. Existen otros plugins de Joplin compatibles con Ollama, pero Jarvis es el más mantenido activamente y con más funciones.',
          },
          {
            q: '¿Cuál tiene mejor sync sin nube — Logseq o Joplin?',
            a: 'Joplin tiene la historia de sync sin nube más amplia y pulida. Joplin admite Joplin Server auto-alojado, WebDAV, Nextcloud, más E2EE de primera clase sobre cualquier backend. Logseq tiene sync Git integrada (excelente para desarrolladores) y funciona con Syncthing o iCloud Drive, pero carece de un equivalente auto-alojado a Joplin Server. Para equipos que quieren sync auditable en las instalaciones, Joplin Server es la mejor opción; para desarrolladores que quieren historial rastreado por Git, la sync Git de Logseq es la mejor opción.',
          },
          {
            q: '¿Puedo migrar de Notion a Logseq con las funciones de IA intactas?',
            a: 'La migración mueve el contenido, no la suscripción a Notion AI. Exporta desde Notion como Markdown, importa a Logseq, luego instala logseq-copilot y configúralo con Ollama — la capa de IA se reconstruye localmente. Logseq preserva mejor el anidamiento a nivel de bloque de Notion que Joplin porque ambas herramientas usan bloques con sangría de lista como primitivo. Las funciones de Notion AI (auto-rellenado, propiedades inteligentes en bases de datos) no tienen equivalentes directos en Logseq — esos flujos de trabajo deben reconstruirse con prompts de logseq-copilot o scripts.',
          },
          {
            q: '¿Funciona Logseq completamente sin conexión?',
            a: 'Sí. Logseq es una aplicación de escritorio local sin ningún componente de nube requerido. El grafo es una carpeta de archivos Markdown; la app los lee y escribe localmente. El acceso a la red solo es necesario para sincronizar con un remoto (Git push, descubrimiento de pares de Syncthing, Logseq Sync) y para ejecutar logseq-copilot contra un proveedor de LLM en la nube — esto último es opcional. Con Ollama como proveedor de LLM, toda la pila funciona sin conexión.',
          },
          {
            q: '¿Son los plugins de IA de Joplin tan maduros como los de Obsidian?',
            a: 'Obsidian tiene más plugins de IA y más mantenedores concurrentes. Joplin tiene menos plugins, pero Jarvis tiene funciones completas y está mantenido activamente — cubre chat, resumen y recuperación respaldada por embeddings en un solo plugin. Para la mayoría de los usuarios, Jarvis iguala o supera la combinación de Obsidian Copilot + Smart Connections en los cuadernos Markdown puros de Joplin; para usuarios avanzados que quieren variedad de plugins (motores de plantillas, chat de personajes, generadores de MOC), Obsidian sigue teniendo más opciones.',
          },
          {
            q: '¿Cuál es mejor para el diario diario con IA — Logseq o Joplin?',
            a: 'Logseq. El diario diario es un primitivo integrado en Logseq — cada día obtiene automáticamente una página de diario, los bloques son de primera clase, y la salida de logseq-copilot se convierte en bloques anidados bajo el prompt. Los flujos de trabajo de IA del diario diario (resumen de fin de día, revisión semanal, etiquetado de estado de ánimo) se sienten nativos. Joplin puede replicar esto con cuadernos por mes y prompts de Jarvis, pero la fricción es mayor.',
          },
          {
            q: '¿Puedo usar el mismo vault en múltiples dispositivos?',
            a: 'Sí — ambas herramientas admiten uso en múltiples dispositivos via su capa de sync. Logseq: Git, Syncthing, iCloud Drive o Logseq Sync. Joplin: Joplin Cloud, Joplin Server auto-alojado, WebDAV, Nextcloud, Dropbox u OneDrive. Advertencia: los plugins de IA solo se ejecutan en el escritorio. El contenido del vault se sincroniza con el móvil, pero logseq-copilot y Jarvis no se ejecutan allí. Planifica IA en escritorio, captura en móvil.',
          },
          {
            q: '¿Funcionan los plugins de IA con Joplin Mobile o Logseq Mobile?',
            a: 'No — ninguna herramienta admite plugins en móvil en 2026. Logseq Mobile y Joplin Mobile son superficies de lectura/escritura para el vault sincronizado, pero el runtime de plugins (Node.js / Electron) no existe en las apps móviles. Las funciones de IA (logseq-copilot, Jarvis) solo se ejecutan en el escritorio. Si la IA en móvil importa, las alternativas son Obsidian Mobile + Ollama en LAN, o captura en móvil + procesamiento en escritorio.',
          },
          {
            q: '¿Es la integración de IA local open source más segura que Notion AI?',
            a: 'La arquitectura es distinta. Notion AI envía el contenido de las notas a proveedores de modelos de terceros por diseño; Notion afirma que, por defecto, ni Notion ni sus proveedores entrenan con los datos de los clientes, y que Enterprise ofrece retención cero de datos. Logseq + logseq-copilot + Ollama y Joplin + Jarvis + Ollama no envían nada a un tercero a menos que configures explícitamente un proveedor de LLM en la nube. Para datos de la UE cubiertos por el RGPD, sanidad, derecho y periodismo, esa diferencia importa: las pilas locales no tienen encargado del tratamiento, ni transferencia internacional, ni subprocesadores para la capa de IA. La auditabilidad también es más sencilla — una captura de paquetes única muestra si hay tráfico saliente durante el uso de IA.',
          },
          {
            q: '¿Logseq admite RAG o funciona como base de conocimiento local?',
            a: 'No de fábrica en 2026. Logseq no tiene un índice de embeddings para todo el vault, por lo que logseq-copilot no puede hacer generación aumentada por recuperación (RAG) — búsqueda semántica en todo tu grafo. Su IA se basa en backlinks explícitos y en la página activa o los bloques seleccionados como contexto, no en embeddings. Si necesitas una base de conocimiento local con RAG, usa Joplin + Jarvis, que embebe cada nota con nomic-embed-text o mxbai-embed-large y recupera los fragmentos relevantes para el chat. Logseq sigue siendo la mejor opción para IA nativa del outliner (bloques de chat, resumen del diario) — solo que no para preguntas semánticas sobre todo el grafo.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Obsidian + LLM local: 5 plugins que convierten tu vault en un segundo cerebro (2026)](/es/power-local-llm/local-llm-with-obsidian-2026) — artículo hermano para usuarios de Obsidian; la alternativa de usuario avanzado contra la que estos lectores típicamente se están decidiendo.',
          '[Base de conocimiento personal con LLM local 2026](/es/power-local-llm/local-llm-personal-knowledge-base-2026) — arquitectura PKB más amplia que Logseq y Joplin alimentan; cubre la capa RAG, pipelines de captura y flujos de trabajo de más de 10K elementos.',
          '[Reemplaza Grammarly y Notion AI con un LLM local (2026)](/es/power-local-llm/replace-grammarly-notion-ai-with-local) — guía adyacente de reemplazo SaaS centrada específicamente en la salida de Notion AI.',
          '[Reemplaza Zapier con agentes de IA locales: 5 flujos de trabajo que ahorran /mes (2026)](/es/power-local-llm/replace-zapier-with-local-ai-agents) — reemplazo adyacente de pila de productividad para lectores que consolidan dependencias SaaS.',
          '[Khoj en 2026: el segundo cerebro de IA autoalojado](/es/power-local-llm/khoj-ai-second-brain-review) — un segundo cerebro de IA con licencia AGPL y sincronización nativa con Obsidian y Notion, una alternativa que vale la pena comparar con una configuración de Logseq/Joplin.',
          '[Los mejores LLMs locales en 2026](/es/local-llms/best-local-llms-2026) — autoridad en modelos para elegir los modelos de chat y embeddings detrás de logseq-copilot y Jarvis.',
          '[Directorio de software de LLM local 2026](/es/directory) — entradas del directorio para Logseq, Joplin, Ollama, logseq-copilot y Jarvis con licencias y enlaces.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Logseq y Joplin con LLMs locales: notas inteligentes sin sincronización en la nube (2026)',
      description: 'Logseq + Ollama en LLM local: plugin logseq-copilot, límites de RAG frente a Joplin + Jarvis, sync sin nube y comparación con Obsidian. 2026.',
      url: 'https://www.promptquorum.com/es/power-local-llm/local-llm-with-logseq-and-joplin',
      inLanguage: 'es',
      datePublished: '2026-05-24',
      dateModified: '2026-12-18',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
},

  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-pt.webp',
    title: 'Logseq e Joplin com LLMs locais: notas inteligentes sem sincronização na nuvem (2026)',
    seoTitle: 'Logseq + Ollama: LLM local, RAG e Joplin (2026)',
    intro:
      '[Logseq](https://logseq.com) e [Joplin](https://joplinapp.org) são os dois aplicativos de notas de código aberto que em 2026 se integram de forma limpa com um LLM local e nunca precisam de uma ida e volta à nuvem. O Logseq roda o plugin logseq-copilot contra o [Ollama](https://ollama.com) para chat nativo do outliner e IA no diário diário; o Joplin roda o plugin Jarvis contra o Ollama para chat consciente das notas, resumos e recuperação respaldada por embeddings — a opção mais próxima de uma verdadeira base de conhecimento local com RAG. Ambos são mais compatíveis com o GDPR que o Notion AI por arquitetura padrão — o Notion envia o conteúdo das páginas para provedores de modelos de terceiros; o Logseq e o Joplin não enviam nada a menos que você configure assim. O obstáculo em 2026 é o celular: nem o Logseq nem o Joplin suportam plugins no iOS ou Android, então os recursos de IA rodam apenas no desktop. Este guia classifica ambas as ferramentas pela configuração com o Ollama, pelo suporte a RAG/embeddings, pelas rotas de sincronização sem nuvem (incluindo iOS), pela compatibilidade móvel, pela comparação com o Obsidian e pelo caminho de migração a partir do Notion.',
    metaDescription:
      'Logseq + Ollama em LLM local: plugin logseq-copilot, limites de RAG vs. Joplin + Jarvis, sync sem nuvem e comparação com o Obsidian. 2026.',
    twitterDescription:
      'Notas de código aberto + IA local sem nuvem: Logseq (Ollama, sem RAG) vs Joplin + Jarvis (base de conhecimento com RAG). Sync, lacuna mobile e migração do Notion. 2026.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB de memória unificada)',
      'PC com RTX 3060 12 GB ou RTX 4060 8 GB',
      'PC com 16 GB de RAM (modo somente CPU como alternativa)',
    ],
    audience:
      'Usuários de aplicativos de notas de código aberto, trabalhadores do conhecimento preocupados com privacidade, profissionais da UE/DACH sujeitos ao GDPR, usuários que abandonam o Notion AI e pessoas que mantêm um diário diário e querem recursos de IA sem enviar suas notas para a OpenAI ou a Anthropic.',
    readTime: '14 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin LLM local plugin',
    targetKeywords: [
      'logseq llm local',
      'joplin ia local',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq integração ollama',
      'logseq base de conhecimento local',
      'notas código aberto ia privacidade',
      'alternativa notion ai gdpr',
    ],
    leadAnswerBlock:
      '**Para a maioria dos leitores em 2026, Logseq + logseq-copilot ou Joplin + Jarvis combinados com o Ollama é a alternativa privada certa ao Notion AI.** Escolha o Logseq se seu fluxo de trabalho é diário diário + outliner; escolha o Joplin se você quer notas Markdown puras com sincronização criptografada de ponta a ponta. Ambos se conectam ao Ollama em `http://localhost:11434/v1`, ambos suportam chat com a nota atual de imediato, e ambos são de código aberto sob licenças permissivas (Logseq AGPL 3.0, Joplin AGPL 3.0 — mesma família). Se você precisa de uma base de conhecimento local com busca RAG (geração aumentada por recuperação) em todo o caderno, escolha Joplin + Jarvis: o Logseq não tem um índice de embeddings de todo o vault em 2026, então não é uma base de conhecimento com RAG de fábrica. Nenhum envia conteúdo de notas para a nuvem a menos que você configure explicitamente um provedor de nuvem no plugin. O limite rígido em 2026: nenhuma ferramenta suporta plugins no iOS ou Android — os recursos de IA são exclusivos do desktop; o celular se torna uma superfície de captura manual que você processa com IA de volta no desktop. Para a migração a partir do Notion AI, o Logseq tem o caminho de importação mais limpo via o exportador nativo de Markdown do Notion; a importação do Notion no Joplin é funcional, mas perde a estrutura no nível de bloco.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor combinação de plugins do Logseq ou Joplin para um LLM local privado em 2026?',
        answer:
          'Logseq + logseq-copilot ou Joplin + plugin Jarvis, ambos apontando para o Ollama em `http://localhost:11434/v1`. O logseq-copilot adiciona blocos de chat e comandos de barra dentro do Logseq; o Jarvis adiciona chat, resumo e perguntas e respostas respaldadas por embeddings dentro do Joplin. Ambos são plugins de código aberto AGPL, ambos rodam apenas localmente por padrão, e ambos suportam o Ollama nativamente. O modelo de chat recomendado em 2026 é o Llama 3.2 3B (padrão) ou o Phi-4 Mini para sistemas com 8 GB de RAM. Para recuperação respaldada por embeddings (apenas Joplin Jarvis — o Logseq não expõe atualmente um plugin de embeddings para todo o vault em 2026), use nomic-embed-text ou mxbai-embed-large. Suporte a plugins móveis: não disponível em nenhuma ferramenta em 2026 — os recursos de IA rodam apenas no desktop.',
        bullets: [
          'Logseq + logseq-copilot — blocos de chat por comandos de barra dentro do outliner. Ideal para fluxos de trabalho de diário diário e grafos.',
          'Joplin + plugin Jarvis — barra lateral de chat, resumo, busca semântica respaldada por embeddings. Ideal para notas Markdown puras com sincronização robusta.',
          'Ambos os plugins apontam para o Ollama via `http://localhost:11434/v1` — sem chamadas à nuvem por padrão.',
          'Sync do Logseq sem nuvem: Git (integrado) ou sincronização de arquivos local via Syncthing/iCloud Drive. Sync do Joplin: Joplin Cloud criptografado de ponta a ponta, Joplin Server auto-hospedado, ou Nextcloud / WebDAV / Dropbox / OneDrive com E2EE.',
          'Lacuna de plugins móveis (2026): nem o Logseq Mobile nem o Joplin Mobile suportam plugins. Os recursos de IA são apenas de desktop — o celular é para captura, o desktop para processamento.',
          'Migração a partir do Notion AI: o Logseq tem o caminho de importação Markdown mais limpo; o Joplin perde a estrutura no nível de bloco, mas preserva o conteúdo. Ambos param de enviar o conteúdo das páginas aos provedores de IA do Notion no momento em que você muda.',
          'Modelos do Ollama recomendados: chat — Llama 3.2 3B ou Phi-4 Mini; embeddings (apenas Joplin Jarvis) — nomic-embed-text ou mxbai-embed-large.',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: 'Pontos-chave', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'Logseq ou Joplin: qual você deve escolher?', anchor: '#which-tool' },
      { label: 'Tabela comparativa de ferramentas', anchor: '#comparison-table' },
      { label: 'Plugins de IA do Logseq com Ollama', anchor: '#logseq-ai' },
      { label: 'Plugins de IA do Joplin com Ollama', anchor: '#joplin-ai' },
      { label: 'O argumento de privacidade contra o Notion AI', anchor: '#vs-notion' },
      { label: 'Sync sem nuvem: Git, Syncthing, Joplin Server', anchor: '#sync' },
      { label: 'Lacuna de plugins móveis: o que funciona e o que não', anchor: '#mobile' },
      { label: 'GDPR e residência de dados na UE', anchor: '#gdpr' },
      { label: 'Migrar do Notion AI para o Logseq ou Joplin', anchor: '#notion-migration' },
      { label: 'Fluxos de trabalho de exemplo: diário diário, notas de reunião, pesquisa', anchor: '#workflows' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot é a combinação recomendada para usuários de outliner / diário diário.** O logseq-copilot adiciona blocos de chat e comandos de barra dentro do Logseq, configurado contra o Ollama em `http://localhost:11434/v1`. Ideal para usuários que já vivem no modelo de página de diário diário do Logseq.',
          '**Joplin + Jarvis é a combinação recomendada para usuários de notas Markdown puras.** O Jarvis adiciona uma barra lateral de chat, comandos de resumo e busca semântica respaldada por embeddings em todo o caderno. Ideal para usuários que querem um caderno estilo Notion com sincronização criptografada de ponta a ponta robusta.',
          '**Ambas as ferramentas são de código aberto sob AGPL 3.0** — a licença é permissiva para uso pessoal e comercial; a única restrição é a divulgação do código-fonte se você as modificar e hospedar publicamente.',
          '**A postura de privacidade supera o Notion AI por arquitetura.** O Notion AI envia o conteúdo das páginas para provedores de modelos de terceiros por design; o Logseq e o Joplin não enviam nada a menos que você configure explicitamente um provedor de nuvem. Essa distinção é significativa para saúde, jurídico, jornalismo e qualquer contexto regulado pelo GDPR.',
          '**A lacuna de plugins móveis é a maior restrição em 2026.** Nem o Logseq Mobile nem o Joplin Mobile suportam plugins. Os recursos de IA rodam apenas no desktop — o celular se torna uma superfície de captura (escrever notas), e o processamento (resumir, conversar, recuperar) acontece depois no desktop.',
          '**A sync sem nuvem é simples, mas cada ferramenta adota uma abordagem diferente.** O Logseq tem sincronização Git integrada e funciona de forma limpa com Syncthing ou iCloud Drive. O Joplin tem Joplin Cloud criptografado de ponta a ponta, Joplin Server auto-hospedado, ou qualquer backend WebDAV / Nextcloud / Dropbox com E2EE por cima. Isso vale para grafos em arquivos Markdown, hoje mantidos à parte como Logseq OG; desde a versão 2.0, o Logseq armazena os grafos em um banco de dados, então confira a sincronização e os plugins da sua versão.',
          '**A migração a partir do Notion AI é uma viagem só de ida que ambas as ferramentas gerenciam.** O Logseq importa o exportador Markdown do Notion com maior fidelidade no nível de bloco; o Joplin importa o conteúdo, mas achata os blocos aninhados. Uma vez migrado, nenhuma nota sai da sua máquina a menos que você decida.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Ferramentas cobertas:** Logseq (outliner, com o diário diário em primeiro lugar) e Joplin (caderno Markdown puro). O [Obsidian](https://obsidian.md) é mencionado como referência — seu guia dedicado está vinculado no final.',
          '**Plugins de IA principais:** logseq-copilot para o Logseq; Jarvis (e plugins similares compatíveis com Ollama) para o Joplin.',
          '**Backend de LLM:** Ollama (recomendado) em `http://localhost:11434/v1`, ou qualquer endpoint local compatível com OpenAI ([LM Studio](https://lmstudio.ai), servidor llama.cpp, vLLM).',
          '**Modelos de chat recomendados:** Llama 3.2 3B, Phi-4 Mini, Gemma 3 4B (sistemas com 16 GB de RAM); Qwen3 1.7B (8 GB de RAM).',
          '**Modelos de embedding recomendados (apenas Joplin Jarvis):** nomic-embed-text (768 dimensões, rápido), mxbai-embed-large (1024 dimensões, mais preciso).',
          '**Licenças:** Logseq AGPL 3.0; Joplin AGPL 3.0; o logseq-copilot não informa licença (plugin comunitário de jarodise, última atualização em 10 de janeiro de 2025); Jarvis (Joplin) AGPL 3.0.',
          '**Rotas de sync:** Logseq — Git integrado, Syncthing, iCloud Drive, Logseq Sync (pago). Joplin — Joplin Cloud (pago, E2EE), Joplin Server auto-hospedado, WebDAV, Nextcloud, Dropbox, OneDrive (todos suportam E2EE).',
          '**Plugins móveis:** não suportados em nenhuma ferramenta em 2026 — IA apenas no desktop.',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq ou Joplin: qual você deve escolher?',
        content:
          '**Escolha o Logseq se seu fluxo de trabalho de notas é principalmente diário diário ou em formato de grafo; escolha o Joplin se suas notas são documentos Markdown puros com fortes necessidades de sincronização.** As duas ferramentas têm modelos mentais diferentes — o Logseq é um outliner com links bidirecionais e um diário diário como superfície de captura padrão; o Joplin é um caderno de arquivos Markdown com tags, busca e sincronização criptografada de ponta a ponta. O ecossistema de plugins de IA em 2026 reflete isso: o logseq-copilot se integra dentro dos blocos do outliner; o Jarvis se integra dentro da barra lateral do Joplin.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot serve para fluxos de trabalho de outliner / diário diário; Joplin + Jarvis serve para fluxos de trabalho de caderno Markdown puro com sincronização criptografada de ponta a ponta robusta.',
          },
          {
            type: 'plain-terms',
            text: 'Ambas as ferramentas são alternativas privadas ao Notion AI. A escolha depende principalmente de como você escreve notas. O Logseq trata as notas como marcadores aninhados e dá a você uma página de diário diário automaticamente — bom para pensar em voz alta, captura com marca de tempo e referência cruzada em estilo grafo. O Joplin trata as notas como documentos Markdown completos em cadernos — bom para escrita de formato longo, documentação estruturada e dispositivos que precisam de sincronização criptografada. Ambos funcionam com um LLM local via Ollama, ambos são de código aberto, e ambos param de enviar dados para qualquer um no momento em que você muda do Notion.',
          },
        ],
        decisionBlock: {
          title: 'Decisão: Logseq ou Joplin?',
          localIf: [
            'Você mantém um diário diário e quer que a IA resuma / agrupe / vincule dias → Logseq + logseq-copilot',
            'Você quer backlinks em estilo grafo e blocos do outliner com chat em linha → Logseq + logseq-copilot',
            'Você escreve notas Markdown de formato longo (pesquisa, documentação, rascunhos) → Joplin + Jarvis',
            'Você precisa de sincronização criptografada de ponta a ponta entre dispositivos → Joplin (melhor proposta E2EE)',
            'Você quer busca semântica respaldada por embeddings em todo o caderno → Joplin + Jarvis (o Logseq não tem equivalente em 2026)',
            'Você está migrando do Notion e quer a maior fidelidade no nível de bloco → Logseq',
          ],
          cloudIf: [
            'Você precisa de recursos de IA no iOS ou Android (não apenas captura) → nenhuma ferramenta suporta plugins no celular em 2026; considere Obsidian Mobile + Ollama na LAN com Tailscale',
            'Você precisa de colaboração multiusuário em tempo real no mesmo vault → tanto o Logseq quanto o Joplin são de usuário único por design; a edição colaborativa não está no modelo deles',
            'Você precisa de qualidade GPT-5.5 em cada resposta de chat → equivalentes na nuvem (a pilha local atinge ~70% da capacidade)',
          ],
          quick: [
            'Diário diário + outliner: Logseq + logseq-copilot',
            'Caderno Markdown puro + sync E2EE: Joplin + Jarvis',
            'Recursos de IA no celular: não viável em 2026 — captura no celular, processamento no desktop',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Um padrão comum é rodar ambos: o Logseq para o diário diário e captura rápida (tudo com marca de tempo), o Joplin para notas de referência permanentes (mais longas, com tags, sincronizadas criptografadas). As duas ferramentas não compartilham um banco de dados, mas nenhuma é pesada — rodar ambas adiciona cerca de 200–400 MB de RAM combinados. Use o Logseq para "pensar" e o Joplin para "saber", com o LLM local disponível em ambos.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tabela comparativa de ferramentas',
        content:
          '**Os quatro eixos que mais importam: profundidade dos plugins de IA, sync sem nuvem, suporte a plugins móveis e fluxo de trabalho mais adequado.** O Obsidian é incluído como referência — os leitores que comparam as três ferramentas também deveriam ler o guia dedicado do Obsidian vinculado no final.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Logseq lidera em IA nativa do outliner e sync com Git; o Joplin lidera em sync criptografada de ponta a ponta e recuperação respaldada por embeddings; o Obsidian lidera em amplitude de plugins ao custo de sync paga e uma licença não OSI.',
          },
        ],
        columns: ['Ferramenta', 'Plugins de IA', 'Sync (sem nuvem)', 'Móvel', 'Ideal para'],
        rows: [
          { 'Ferramenta': '[Logseq](https://logseq.com)', 'Plugins de IA': 'logseq-copilot (blocos de chat, comandos de barra), variantes do plugin GPT-3', 'Sync (sem nuvem)': 'Git integrado, Syncthing, iCloud Drive, Logseq Sync (pago E2EE)', 'Móvel': 'App móvel disponível; plugins não suportados no celular (2026)', 'Ideal para': 'Fluxo de trabalho de diário diário + outliner' },
          { 'Ferramenta': '[Joplin](https://joplinapp.org)', 'Plugins de IA': 'Jarvis (chat, resumo, Q&A respaldada por embeddings), integrações compatíveis com [Ollama](https://ollama.com)', 'Sync (sem nuvem)': 'Joplin Cloud (pago E2EE), Joplin Server auto-hospedado, WebDAV, Nextcloud, Dropbox, OneDrive (todos compatíveis com E2EE)', 'Móvel': 'App móvel disponível; plugins não suportados no celular (2026)', 'Ideal para': 'Caderno Markdown + sync E2EE' },
          { 'Ferramenta': '[Obsidian](https://obsidian.md) (referência)', 'Plugins de IA': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot', 'Sync (sem nuvem)': 'Git, Syncthing, iCloud Drive, Obsidian Sync (pago E2EE)', 'Móvel': 'O app móvel suporta a maioria dos plugins; acesso LAN ao Ollama necessário', 'Ideal para': 'Usuários avançados com plugins pagos / sync paga' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot vs. Joplin + Jarvis: o Joplin é o único com busca semântica baseada em embeddings (nomic-embed-text, mxbai-embed-large), enquanto nenhum dos dois tem suporte a plugins de IA no celular em 2026.',
        callouts: [
          {
            type: 'tip',
            text: 'A coluna de móvel é o maior diferenciador de 2026. O Obsidian Mobile roda a maioria dos plugins (incluindo Smart Connections e Copilot) quando o Ollama é acessível na LAN ou via Tailscale. O Logseq Mobile e o Joplin Mobile não rodam nenhum plugin — os recursos de IA são estritamente de desktop. Se a IA no celular importa, planeje captura no celular + processamento no desktop, ou dê uma olhada no Obsidian Mobile.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Plugins de IA do Logseq com Ollama',
        content:
          '**O plugin de IA do Logseq recomendado em 2026 é o logseq-copilot — mesmo autor que o Copilot for Obsidian, configurado para apontar para o Ollama.** Ele adiciona blocos de chat (comando de barra `/copilot`), reescrita em linha e prompts conscientes do diário diretamente dentro do outliner do Logseq. O Logseq atualmente não tem um equivalente ao Smart Connections (índice de embeddings para todo o vault), então o vínculo semântico através do grafo ainda não é um problema resolvido em 2026.',
        items: [
          '**O que faz:** blocos de chat por comandos de barra, geração de conteúdo em linha, prompts conscientes do diário que puxam a página ativa ou os blocos selecionados como contexto.',
          '**Instalação:** Configurações → Plugins → Marketplace → busque "logseq-copilot" → Instalar + Habilitar. Autor: jarodise. Sem atualizações desde 10 de janeiro de 2025.',
          '**Configurar para o Ollama:** Configurações → logseq-copilot → API Provider → "Custom OpenAI" ou "Ollama" → URL base da API `http://localhost:11434/v1` → modelo `llama3.2:3b` (ou qualquer nome de modelo do Ollama).',
          '**Comandos de barra:** digite `/copilot` em qualquer bloco para iniciar um chat. A saída aparece como blocos aninhados sob o prompt — nativa do outliner, então as respostas se tornam conteúdo de esboço de primeira classe.',
          '**Prompts baseados em seleção:** selecione blocos → execute um modelo de prompt personalizado ("Resuma estes em três marcadores") → o resultado é anexado abaixo da seleção.',
          '**Integração com o diário diário:** aponte um modelo para a página do diário diário → o resumo de fim de dia, as perguntas de revisão semanal ou a expansão de backlinks se tornam ações de uma única tecla.',
          '**O Logseq é uma base de conhecimento local baseada em RAG? Não, não de fábrica.** Não existe um índice de embeddings para todo o grafo em 2026. Os backlinks do Logseq permanecem explícitos; a descoberta semântica (estilo RAG) entre páginas ainda não é suportada por nenhum plugin de código aberto do Logseq. Para uma base de conhecimento local com RAG, use o Joplin + Jarvis.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A saída do logseq-copilot são apenas blocos — o mesmo primitivo que tudo o mais no Logseq. Essa é a vantagem-chave sobre o Obsidian: as respostas de IA não são texto flutuante na barra lateral; são nós do grafo que você pode vincular, marcar com tags, consultar e reeditar. Use `/copilot` intensamente para a captura, depois refatore os blocos de resposta como faria com qualquer outra nota.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Plugins de IA do Joplin com Ollama',
        content:
          '**O plugin de IA do Joplin recomendado em 2026 é o Jarvis — ele fornece chat, resumo e busca semântica respaldada por embeddings em todo o caderno, tudo configurável para usar o Ollama.** O Jarvis é o equivalente do Joplin mais próximo do Smart Connections + Copilot for Obsidian combinados: um plugin, uma configuração, dois trabalhos.',
        items: [
          '**O que faz:** barra lateral de chat, comando "Ask Jarvis" em todo o caderno (recuperação respaldada por embeddings), resumir nota selecionada, gerar notas a partir de prompts, prompts personalizados em seleções.',
          '**Instalação:** Ferramentas → Opções → Plugins → busque "Jarvis" → Instalar + Habilitar. Autor: Alon Bukai.',
          '**Configurar para o Ollama (chat):** Opções → Jarvis → Model Provider → "OpenAI" com URL base personalizada → URL `http://localhost:11434/v1` → modelo `llama3.2:3b` → chave de API qualquer string não vazia (o Ollama a ignora).',
          '**Configurar para o Ollama (embeddings):** Opções → Jarvis → Notes Database → habilitar Database → Embedding Model → "OpenAI" com URL base personalizada → URL `http://localhost:11434/v1` → modelo `nomic-embed-text`.',
          '**Indexação inicial:** o Jarvis incorpora cada nota no banco de dados quando habilitado pela primeira vez. Tempo em Mac M3 Pro com nomic-embed-text: 1K notas ~3 min, 5K notas ~15 min, 10K notas ~35 min. A reincorporação ao salvar é incremental.',
          '**Fluxo de trabalho "Ask Jarvis":** Ferramentas → Jarvis → Ask Jarvis → digite uma pergunta → o Jarvis recupera notas relevantes por similaridade de embedding e envia os trechos mais sua pergunta ao modelo de chat. Equivalente ao QA do vault do Copilot for Obsidian.',
          '**Ideal para:** usuários que querem um único plugin cobrindo chat + recuperação dentro do Joplin sem gerenciar dois plugins separados.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'O Jarvis armazena seu banco de dados de embeddings dentro do banco de dados SQLite do Joplin. O arquivo do banco de dados cresce ~150–250 MB a cada 5.000 notas incorporadas com nomic-embed-text. Se você sincronizar o perfil do Joplin via Joplin Cloud ou WebDAV, o banco de dados de embeddings é incluído na sync — planeje o custo de largura de banda e tempo de sincronização. O próprio banco de dados de embeddings é criptografado em trânsito ao usar o E2EE do Joplin.',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'O argumento de privacidade contra o Notion AI',
        content:
          '**O Notion AI envia o conteúdo das páginas para provedores de modelos de terceiros por design — isso é a arquitetura, não uma escolha de configuração.** Quando você usa os recursos do Notion AI em uma página, o Notion envia o conteúdo da página ao provedor de modelo que atende a solicitação e devolve a resposta através do Notion. O Notion afirma que, por padrão, nem ele nem seus provedores de IA usam dados de clientes para treinar modelos, e que no plano Enterprise a maioria dos modelos oferece retenção zero de dados (nos demais planos, os provedores retêm os dados por até 30 dias). Mesmo assim, os dados saem da sua máquina e ficam sujeitos aos termos do Notion e de seus provedores, não ao seu sistema de arquivos local. Para usuários em contextos regulados (saúde, jurídico, aconselhamento financeiro, jornalismo, dados da UE cobertos pelo GDPR) isso é uma diferença estrutural que nenhuma configuração elimina.',
        items: [
          '**Arquitetura do Notion AI:** as notas saem da sua máquina para serem processadas pelos provedores de modelos que o Notion usa (a lista atual está na página de subprocessadores do Notion), sob os termos de tratamento de dados do Notion — mas ainda fora da sua infraestrutura.',
          '**Arquitetura do Logseq + logseq-copilot:** o Logseq roda como um aplicativo local, o plugin envia os prompts para o seu Ollama local, nenhum conteúdo de nota chega a um terceiro a menos que você configure explicitamente um provedor de nuvem no plugin.',
          '**Arquitetura do Joplin + Jarvis:** o Joplin roda como um aplicativo local, o Jarvis envia os prompts para o seu Ollama local, a geração de embeddings roda localmente, nenhum conteúdo de nota chega a um terceiro a menos que você configure explicitamente um provedor de nuvem no Jarvis.',
          '**Residência de dados:** com Logseq ou Joplin + Ollama, cada byte de conteúdo de nota permanece na sua máquina. Com o Notion AI, o conteúdo das notas é enviado aos servidores do Notion e a seus provedores de modelos; consulte a lista de subprocessadores do Notion para saber onde eles operam.',
          '**Trilha de auditoria:** com LLMs locais, você pode executar uma captura de pacotes (Wireshark, Little Snitch, etc.) uma vez após a instalação e verificar que os plugins fazem zero chamadas de saída durante o uso de IA. Com o Notion AI, as chamadas de saída são inerentes — não há nada a verificar.',
          '**Risco de subprocessadores:** o Notion AI depende dos provedores de modelos listados na página de subprocessadores do Notion, e cada um deles é mais uma parte a ser avaliada. O Logseq e o Joplin + Ollama não têm subprocessadores para a camada de IA.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'O Notion AI envia o conteúdo das notas para a nuvem do Notion e seus provedores de modelos em cada solicitação; Logseq + logseq-copilot e Joplin + Jarvis direcionam a mesma solicitação para o Ollama em localhost:11434/v1, então o conteúdo nunca sai do dispositivo.',
        callouts: [
          {
            type: 'tip',
            text: 'O teste mais claro de "meu aplicativo de notas é realmente privado?" é desconectar a rede e tentar usar os recursos de IA. Logseq + logseq-copilot + Ollama: funciona completamente offline. Joplin + Jarvis + Ollama: funciona completamente offline. Notion AI: retorna um erro. Faça este teste uma vez após a configuração para confirmar que sua pilha faz o que você pensa.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Sync sem nuvem: Git, Syncthing, Joplin Server',
        content:
          '**Tanto o Logseq quanto o Joplin têm múltiplas rotas de sync que nunca exigem confiar o conteúdo das notas a uma nuvem de terceiros.** A escolha certa depende de você querer zero configuração (sync paga), histórico rastreado por Git (amigável para desenvolvedores) ou ponto a ponto (sem servidor).',
        items: [
          '**Logseq — sync Git integrada:** Configurações → Sync → habilitar auto-commit do Git. O Logseq faz commit do grafo em um remoto Git configurado conforme um cronograma. Funciona com GitHub / GitLab / Gitea auto-hospedado. Os commits de Markdown puro tornam o histórico legível para humanos.',
          '**Logseq — Syncthing (ponto a ponto):** instale o Syncthing em cada dispositivo, aponte-o para a pasta do grafo do Logseq. Criptografado de ponta a ponta, sem servidor central, sem terceiros. Excelente para sync de desktop para desktop; funciona no Logseq Mobile quando o Syncthing-Fork (Android) ou o Möbius Sync (iOS) mantém a pasta atualizada.',
          '**Logseq — iCloud Drive:** mantenha a pasta do grafo dentro do iCloud Drive no macOS / iOS. O caminho mais limpo em dispositivos Apple; os dados são criptografados em repouso pela Apple, mas a Apple guarda as chaves (não é zero-knowledge).',
          '**Logseq Sync (pago E2EE):** a sync criptografada de ponta a ponta da equipe do Logseq. Desvantagem: pago (o nível Pro inclui sync; os preços variam — consulte logseq.com), mas oferece E2EE sem configuração em todos os dispositivos, incluindo o celular.',
          '**Joplin — Joplin Cloud (pago E2EE):** a sync hospedada da equipe do Joplin com criptografia de ponta a ponta. Gratuita para quantidades pequenas de notas; os níveis pagos escalam. Hospedado na UE. Conveniente e amigável para auditorias.',
          '**Joplin — Joplin Server auto-hospedado:** rode a imagem Docker do Joplin Server em um NAS / VPS / servidor doméstico. Criptografia de ponta a ponta de cliente para cliente; o servidor armazena texto cifrado. A melhor opção para organizações que querem propriedade total da infraestrutura de sync.',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive:** o Joplin suporta qualquer endpoint WebDAV, mais suporte de primeira classe para Nextcloud, Dropbox, OneDrive. Sempre habilite o E2EE integrado do Joplin por cima — esses provedores só veem texto cifrado.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O Joplin Server auto-hospedado é a resposta para organizações que querem sync auditável on-premises sem confiar em uma nuvem de terceiros. Rode-o em um pequeno VPS ou servidor doméstico, aponte todos os clientes para ele, habilite E2EE — o servidor guarda apenas texto cifrado e você controla o host. Isso é significativamente mais fácil do que auto-hospedar o Notion (não suportado oficialmente) ou a infraestrutura do Obsidian Sync.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Lacuna de plugins móveis: o que funciona e o que não',
        content:
          '**Nem o Logseq Mobile nem o Joplin Mobile suportam plugins em 2026 — esta é a maior restrição em comparação com o Obsidian.** Os apps móveis são superfícies funcionais de captura e leitura, mas o logseq-copilot e o Jarvis rodam apenas no desktop. Qualquer fluxo de trabalho de IA tem que assumir que o celular é para captura e o desktop para processamento.',
        items: [
          '**Logseq Mobile (iOS / Android):** ver, editar e capturar notas; os backlinks e a visualização de grafo funcionam; a sync funciona. Os plugins não rodam — incluindo o logseq-copilot. Os recursos de IA não estão disponíveis no celular.',
          '**Joplin Mobile (iOS / Android):** ver, editar e capturar notas; as tags e a busca funcionam; a sync funciona (incluindo E2EE). Os plugins não rodam — incluindo o Jarvis. Os recursos de IA não estão disponíveis no celular.',
          '**Padrão alternativo: captura no celular, processamento no desktop.** Escreva notas livremente no celular. Quando chegar a um desktop, execute o logseq-copilot ou o Jarvis para resumir, expandir, vincular ou consultar o conteúdo capturado.',
          '**Padrão alternativo: servidor doméstico + desktop remoto.** Rode o logseq-copilot ou o Jarvis em um desktop na sua casa, acesse esse desktop via Tailscale + um desktop remoto / túnel SSH a partir do celular quando precisar de IA. Adiciona custo de configuração; raramente vale a pena para usuários ocasionais.',
          '**Padrão alternativo: mudar para o Obsidian Mobile para casos de uso de IA.** O Obsidian Mobile roda a maioria dos plugins. Se a IA no celular é crítica, esta é a resposta mais simples — ao custo de mudar de ferramenta.',
          '**Por que a lacuna existe:** tanto o Logseq quanto o Joplin rodam seus motores de plugins como contextos Node.js / Electron exclusivos do desktop. Os apps móveis são nativos (Logseq Capacitor, Joplin React Native) e não incorporam o runtime de plugins. Eliminar a lacuna exige reescrever a arquitetura de plugins — nenhuma equipe sinalizou isso para 2026.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Se o seu caso de uso de IA é principalmente móvel (por exemplo, ditar notas em movimento e querer que a IA as resuma imediatamente), o Logseq e o Joplin não são as ferramentas certas atualmente — o Obsidian Mobile + Ollama na LAN é. Se o seu caso de uso de IA é principalmente de desktop com captura móvel (o padrão mais comum), o Logseq e o Joplin funcionam bem e a lacuna móvel é um inconveniente menor em vez de um impedimento.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'GDPR e residência de dados na UE',
        content:
          '**Para usuários da UE e DACH, Logseq + logseq-copilot + Ollama e Joplin + Jarvis + Ollama são mais compatíveis com o GDPR que o Notion AI por arquitetura padrão.** O conteúdo das notas nunca sai da máquina do controlador de dados, então os fluxos de dados que o Artigo 28 do GDPR (acordos de operador), o Artigo 44 (transferências internacionais) e o BSI IT-Grundschutz exigem documentar para ferramentas SaaS simplesmente não existem para a pilha local.',
        items: [
          '**Artigo 28 (Acordos de operador):** com o Notion AI, o Notion atua como operador sob seu Adendo de Tratamento de Dados e recorre a subprocessadores para a IA, então o DPA e a lista de subprocessadores precisam ser revisados. Com Logseq / Joplin + Ollama, não há nenhum operador terceiro — apenas o controlador de dados rodando software local.',
          '**Artigo 44 (Transferências internacionais):** dependendo dos provedores que o Notion usa em cada solicitação, o Notion AI pode envolver transferências para fora da UE que exigem Cláusulas Contratuais Padrão e uma avaliação da transferência — consulte o DPA e a lista de subprocessadores do Notion. O processamento local do Ollama evita a transferência na etapa de IA.',
          '**BSI IT-Grundschutz (DACH):** as orientações federais alemãs de segurança de TI geralmente tratam os serviços em nuvem como terceirização que exige avaliação formal de risco. O processamento de IA local cai sob as medidas mais simples de TI interna.',
          '**Direito ao apagamento (Artigo 17):** com o Notion AI, o conteúdo apagado pode permanecer com os provedores de IA durante um período de retenção (o Notion afirma até 30 dias nos planos que não são Enterprise). Com o Ollama local, o apagamento é o apagamento no seu próprio sistema de arquivos, incluindo quaisquer backups e cópias de sincronização que você controla.',
          '**Auditabilidade:** as pilhas locais são mais fáceis de auditar. Execute uma captura de pacotes uma vez, verifique zero tráfego de saída durante o uso de IA, documente o resultado. Os serviços de IA na nuvem exigem confiar nos relatórios SOC 2 / ISO 27001 do fornecedor.',
          '**Hospedagem compatível com a UE (quando a sync envolve um servidor):** o Joplin Cloud é hospedado na UE; o Joplin Server auto-hospedado pode ser hospedado em infraestrutura da UE (Hetzner, OVH, IONOS). O Logseq Sync é operado pela Logseq Inc. (sediada nos EUA) — para residência estrita na UE, prefira Git ou Syncthing para a sync do Logseq.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para organizações que precisam de um argumento defensável de recursos de IA sob o GDPR, a pilha de LLM local no Logseq ou Joplin é a resposta mais simples. A discussão sobre o DPA passa de "usamos o Notion e seus subprocessadores de IA com estas cláusulas" para "usamos software local rodando no endpoint do controlador, sem nenhum operador envolvido". O trabalho da equipe de conformidade se torna muito mais fácil.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrar do Notion AI para o Logseq ou Joplin',
        content:
          '**O Notion oferece uma exportação nativa de Markdown que tanto o Logseq quanto o Joplin podem importar — o Logseq preserva melhor a estrutura no nível de bloco, o Joplin preserva o conteúdo, mas achata os blocos aninhados.** De qualquer forma, a migração é uma exportação-importação única, não uma sync contínua, e interrompe imediatamente o envio do conteúdo das páginas aos provedores de IA do Notion.',
        numberedItems: [
          '**Exportar do Notion:** Configurações → Configurações e membros → Configurações → "Exportar todo o conteúdo do espaço de trabalho" → escolha "Markdown & CSV" → baixe o ZIP. A exportação contém um arquivo .md por página mais pastas para páginas aninhadas.',
          '**Descompactar e limpar:** a exportação do Notion usa sufixos longos de ID de página nos nomes de arquivo (por exemplo, `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Execute um script rápido de renomeação para remover os IDs se os nomes de arquivo importarem para a sua nova ferramenta.',
          '**Caminho de importação do Logseq:** abra o Logseq → Arquivo → Novo grafo → aponte para uma nova pasta → copie os arquivos do Notion descompactados para a pasta `pages/` do grafo. O Logseq os reconhece; os backlinks (estilo `[[Página]]` do Notion) sobrevivem quando os arquivos coincidem. O aninhamento no nível de bloco é preservado porque tanto o Notion quanto o Logseq usam indentação de blocos em estilo lista.',
          '**Caminho de importação do Joplin:** Ferramentas → Importar → "MD - Markdown directory" → selecione a pasta do Notion descompactada. O Joplin cria uma nota por arquivo .md dentro de uma estrutura de caderno que espelha a hierarquia de páginas do Notion. O aninhamento no nível de bloco é achatado — as listas suspensas aninhadas do Notion se tornam listas Markdown planas.',
          '**Verificar a migração:** confira aleatoriamente 10–20 páginas — confirme que o conteúdo, os links e as tags sobreviveram. Se você usou bancos de dados do Notion extensivamente, a exportação CSV é separada; tanto o Logseq quanto o Joplin a tratam como um arquivo plano em vez de um banco de dados estruturado, então planeje alguma reestruturação manual.',
          '**Parar o Notion AI:** desative a assinatura do Notion AI nas configurações da conta. O trabalho de IA futuro acontece via logseq-copilot ou Jarvis na sua máquina local.',
          '**Verificar a postura de privacidade:** desconecte a rede → execute os recursos de IA na sua nova ferramenta → confirme que funcionam. Este é o teste que prova que a migração alcançou seu objetivo.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se você usou bancos de dados do Notion como dados estruturados (rastreadores de projetos, CRMs, etc.), a migração é mais complexa do que para páginas de prosa. Considere manter esses bancos de dados específicos no Notion (sem IA) enquanto move o conteúdo com muito texto para o Logseq ou Joplin — ou migre os bancos de dados para o RAG estruturado do [AnythingLLM](https://anythingllm.com), onde o LLM local pode consultá-los como documentos.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Fluxos de trabalho de exemplo: diário diário, notas de reunião, pesquisa',
        content:
          '**Três fluxos de trabalho concretos que mostram a pilha local em ação.** Os dois primeiros são centrados no Logseq (nativos do outliner / diário); o terceiro é centrado no Joplin (notas de formato mais longo).',
        items: [
          '**Resumo do diário diário do Logseq:** ao final do dia → abra a página do diário de hoje → `/copilot Resuma este dia em três marcadores focados em decisões, bloqueios e ações para amanhã` → a resposta aparece como blocos aninhados. Salve o prompt como modelo do logseq-copilot para execuções de uma única tecla.',
          '**Revisão semanal do Logseq:** domingo à noite → abra uma página nova chamada `Revisão semana 19` → `/copilot Resuma as últimas 7 páginas do diário diário em 3 marcadores por categoria: progresso, bloqueios, temas` → o logseq-copilot recupera páginas recentes do diário via o mecanismo de link de páginas. O resultado se torna a semente do planejamento da próxima semana.',
          '**Expansão de notas de reunião do Joplin:** durante a reunião, capture marcadores aproximados em uma nota → após a reunião, selecione tudo → Ferramentas → Jarvis → "Expanda e estruture estas notas" → a saída substitui ou é anexada abaixo. Salve o prompt como preset do Jarvis.',
          '**Q&A de pesquisa do Joplin:** adicione 50–500 notas de fontes (artigos, documentos, recortes da web) em um único caderno → habilite o Jarvis Notes Database → aguarde a incorporação → Ferramentas → Jarvis → "Ask Jarvis" → faça perguntas entre fontes ("Quais fontes falam de X?"). Equivalente ao QA do vault do Obsidian Copilot, mas dentro do Joplin.',
          '**Logseq + Joplin combinados:** capture no Logseq (rápido, nativo do diário) → faça a curadoria dos itens duradouros no Joplin (referência permanente). Execute IA em cada ferramenta para seus pontos fortes nativos — chat rápido / geração de esboços no Logseq, Q&A de pesquisa respaldada por embeddings no Joplin.',
          '**Captura no celular, processamento no desktop:** durante o dia, capture notas livremente no Logseq Mobile ou Joplin Mobile (sem IA). Ao final do dia no desktop, execute o logseq-copilot ou o Jarvis para resumir, vincular e consultar — a IA se atualiza com o que você capturou offline.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O padrão de "captura no celular, processamento no desktop" é a forma certa de pensar no Logseq + Joplin em 2026 dada a lacuna de plugins móveis. Não é uma solução alternativa — corresponde a como o trabalho do conhecimento realmente acontece. O celular é para as entradas (você tem uma ideia, você a captura). O desktop é para a síntese (você processa o material capturado). O LLM local entra no momento da síntese, que é exatamente onde sua qualidade mais importa.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Configurar o logseq-copilot ou o Jarvis com um provedor de nuvem por acidente.** Ambos os plugins oferecem "OpenAI" como provedor padrão. A configuração somente local exige mudar para uma URL base personalizada apontando para `http://localhost:11434/v1`. Esquecer isso significa que o plugin envia notas silenciosamente para a OpenAI — exatamente o modo de falha do qual você migrou. Verifique com uma captura de pacotes.',
          '**Esperar suporte a plugins no celular.** Nem o Logseq Mobile nem o Joplin Mobile roda plugins em 2026. Se você assumir que a IA funciona em qualquer lugar onde estejam suas notas, vai bater na parede na primeira vez que tentar resumir no trem. Planeje captura no celular, processamento no desktop desde o primeiro dia.',
          '**Apontar o plugin para `http://localhost:11434/v1` a partir de uma máquina diferente.** O localhost é por máquina. Se você roda o Ollama em um desktop e o Logseq em um laptop, você precisa do IP de LAN do desktop (`http://192.168.1.20:11434/v1`) mais o Ollama vinculado a `0.0.0.0:11434`.',
          '**Sincronizar o banco de dados de embeddings do Joplin Jarvis com um nível WebDAV gratuito de cota pequena.** Os bancos de dados de embeddings crescem ~150–250 MB a cada 5.000 notas. Os níveis gratuitos (Dropbox 2 GB) atingem o limite rapidamente em escala de caderno. Planeje o Joplin Server auto-hospedado ou um nível pago quando os cadernos ultrapassarem ~5.000 notas.',
          '**Não executar uma captura de pacotes de auditoria uma vez.** Ambos os plugins são de código aberto e se comportam bem, mas a única prova definitiva de que sua pilha é somente local é executar Wireshark / Little Snitch / equivalente durante o uso de IA e verificar zero tráfego de saída. Faça isso uma vez após a configuração, documente o resultado, siga em frente.',
          '**Tentar usar o Logseq + logseq-copilot para recuperação respaldada por embeddings.** O logseq-copilot não tem um índice de embeddings para todo o grafo em 2026. Se você precisa de "pergunte a todo o meu grafo", mude para o Joplin + Jarvis ou use o Obsidian + Smart Connections. O Logseq se destaca em IA nativa do outliner, não em busca semântica.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Logseq — [logseq.com](https://logseq.com) e [github.com/logseq/logseq](https://github.com/logseq/logseq) (outliner de código aberto; AGPL 3.0).',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot) (plugin comunitário do Logseq; sem licença informada).',
          'Joplin — [joplinapp.org](https://joplinapp.org) e [github.com/laurent22/joplin](https://github.com/laurent22/joplin) (caderno de código aberto; AGPL 3.0).',
          'Jarvis (Joplin) — [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) (plugin de código aberto do Joplin; AGPL 3.0).',
          'Ollama — [ollama.com](https://ollama.com) e [github.com/ollama/ollama](https://github.com/ollama/ollama) (runtime de LLM local; MIT).',
          'Práticas de segurança do Notion AI (provedores, treinamento, retenção) — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices) (documentação do fornecedor para o contexto comparativo).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Logseq pode substituir o Notion para usuários de IA?',
            a: 'Sim para páginas de prosa e fluxos de trabalho de diário diário. Instale o logseq-copilot, aponte-o para o Ollama, e você terá chat, resumo e geração baseada em modelos dentro do Logseq — sem que os dados saiam da sua máquina. A lacuna são os bancos de dados estruturados: as visualizações de banco de dados do Notion (rastreadores de projetos, CRMs) não têm um equivalente limpo no Logseq. Os usuários com muito texto substituem o Notion completamente; os usuários com muitos bancos de dados aceitam reestruturação manual ou mantêm bancos de dados específicos no Notion (sem IA) enquanto movem o texto para o Logseq.',
          },
          {
            q: 'O Joplin suporta plugins de IA locais?',
            a: 'Sim. O plugin recomendado em 2026 é o Jarvis, que fornece chat, resumo e busca semântica respaldada por embeddings em todo o caderno. Configure o Jarvis para usar o Ollama em `http://localhost:11434/v1` para chat e `http://localhost:11434/v1` com `nomic-embed-text` para embeddings. Existem outros plugins do Joplin compatíveis com Ollama, mas o Jarvis é o mais ativamente mantido e completo em recursos.',
          },
          {
            q: 'Qual tem melhor sync sem nuvem — Logseq ou Joplin?',
            a: 'O Joplin tem a história de sync sem nuvem mais ampla e polida. O Joplin suporta o Joplin Server auto-hospedado, WebDAV, Nextcloud, mais E2EE de primeira classe sobre qualquer backend. O Logseq tem sync Git integrada (excelente para desenvolvedores) e funciona com Syncthing ou iCloud Drive, mas não tem um equivalente auto-hospedado ao Joplin Server. Para equipes que querem sync auditável on-premises, o Joplin Server é a melhor opção; para desenvolvedores que querem histórico rastreado por Git, a sync Git do Logseq é a melhor opção.',
          },
          {
            q: 'Posso migrar do Notion para o Logseq com os recursos de IA intactos?',
            a: 'A migração move o conteúdo, não a assinatura do Notion AI. Exporte do Notion como Markdown, importe para o Logseq, depois instale o logseq-copilot e configure-o com o Ollama — a camada de IA é reconstruída localmente. O Logseq preserva melhor o aninhamento no nível de bloco do Notion do que o Joplin porque ambas as ferramentas usam blocos com indentação de lista como primitivo. Os recursos do Notion AI (preenchimento automático, propriedades inteligentes em bancos de dados) não têm equivalentes diretos no Logseq — esses fluxos de trabalho precisam ser reconstruídos com prompts do logseq-copilot ou scripts.',
          },
          {
            q: 'O Logseq funciona completamente offline?',
            a: 'Sim. O Logseq é um aplicativo de desktop local sem nenhum componente de nuvem necessário. O grafo é uma pasta de arquivos Markdown; o app os lê e escreve localmente. O acesso à rede só é necessário para sincronizar com um remoto (Git push, descoberta de pares do Syncthing, Logseq Sync) e para executar o logseq-copilot contra um provedor de LLM na nuvem — este último é opcional. Com o Ollama como provedor de LLM, toda a pilha roda offline.',
          },
          {
            q: 'Os plugins de IA do Joplin são tão maduros quanto os do Obsidian?',
            a: 'O Obsidian tem mais plugins de IA e mais mantenedores simultâneos. O Joplin tem menos plugins, mas o Jarvis é completo em recursos e ativamente mantido — cobrindo chat, resumo e recuperação respaldada por embeddings em um único plugin. Para a maioria dos usuários, o Jarvis iguala ou supera a combinação de Obsidian Copilot + Smart Connections nos cadernos Markdown puros do Joplin; para usuários avançados que querem variedade de plugins (motores de modelos, chat de personagens, geradores de MOC), o Obsidian ainda tem mais opções.',
          },
          {
            q: 'Qual é melhor para o diário diário com IA — Logseq ou Joplin?',
            a: 'Logseq. O diário diário é um primitivo integrado no Logseq — cada dia obtém automaticamente uma página de diário, os blocos são de primeira classe, e a saída do logseq-copilot se torna blocos aninhados sob o prompt. Os fluxos de trabalho de IA do diário diário (resumo de fim de dia, revisão semanal, marcação de humor) parecem nativos. O Joplin pode replicar isso com cadernos por mês e prompts do Jarvis, mas o atrito é maior.',
          },
          {
            q: 'Posso usar o mesmo vault em vários dispositivos?',
            a: 'Sim — ambas as ferramentas suportam uso em vários dispositivos via sua camada de sync. Logseq: Git, Syncthing, iCloud Drive ou Logseq Sync. Joplin: Joplin Cloud, Joplin Server auto-hospedado, WebDAV, Nextcloud, Dropbox ou OneDrive. Advertência: os plugins de IA rodam apenas no desktop. O conteúdo do vault sincroniza com o celular, mas o logseq-copilot e o Jarvis não rodam lá. Planeje IA no desktop, captura no celular.',
          },
          {
            q: 'Os plugins de IA funcionam com o Joplin Mobile ou o Logseq Mobile?',
            a: 'Não — nenhuma ferramenta suporta plugins no celular em 2026. O Logseq Mobile e o Joplin Mobile são superfícies de leitura/escrita para o vault sincronizado, mas o runtime de plugins (Node.js / Electron) não existe nos apps móveis. Os recursos de IA (logseq-copilot, Jarvis) rodam apenas no desktop. Se a IA no celular importa, as alternativas são Obsidian Mobile + Ollama na LAN, ou captura no celular + processamento no desktop.',
          },
          {
            q: 'A integração de IA local de código aberto é mais segura que o Notion AI?',
            a: 'A arquitetura é diferente. O Notion AI envia o conteúdo das notas para provedores de modelos de terceiros por design; o Notion afirma que, por padrão, nem ele nem seus provedores treinam com dados de clientes, e que o plano Enterprise oferece retenção zero de dados. O Logseq + logseq-copilot + Ollama e o Joplin + Jarvis + Ollama não enviam nada a um terceiro a menos que você configure explicitamente um provedor de LLM na nuvem. Para dados da UE cobertos pelo GDPR, saúde, jurídico e jornalismo, essa diferença importa: as pilhas locais não têm operador, não há transferência internacional e não há subprocessador para a camada de IA. A auditabilidade também é mais simples — uma captura de pacotes única mostra se há algum tráfego de saída durante o uso de IA.',
          },
          {
            q: 'O Logseq suporta RAG ou funciona como base de conhecimento local?',
            a: 'Não de fábrica em 2026. O Logseq não tem um índice de embeddings para todo o vault, então o logseq-copilot não consegue fazer geração aumentada por recuperação (RAG) — busca semântica em todo o grafo. Sua IA depende de backlinks explícitos e da página ativa ou dos blocos selecionados como contexto, não de embeddings. Se você precisa de uma base de conhecimento local com RAG, use o Joplin + Jarvis, que faz embedding de cada nota com nomic-embed-text ou mxbai-embed-large e recupera os trechos relevantes para o chat. O Logseq continua sendo a melhor escolha para IA nativa do outliner (blocos de chat, resumo do diário) — só não para perguntas semânticas em todo o grafo.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Obsidian + LLM local: 5 plugins que transformam seu vault em um segundo cérebro (2026)](/pt/power-local-llm/local-llm-with-obsidian-2026) — artigo irmão para usuários do Obsidian; a alternativa de usuário avançado contra a qual esses leitores tipicamente estão se decidindo.',
          '[Base de conhecimento pessoal com LLM local 2026](/pt/power-local-llm/local-llm-personal-knowledge-base-2026) — arquitetura PKB mais ampla que o Logseq e o Joplin alimentam; cobre a camada RAG, pipelines de captura e fluxos de trabalho de mais de 10K itens.',
          '[Substitua o Grammarly e o Notion AI por um LLM local (2026)](/pt/power-local-llm/replace-grammarly-notion-ai-with-local) — guia adjacente de substituição de SaaS focado especificamente na saída do Notion AI.',
          '[Substitua o Zapier por agentes de IA locais: 5 fluxos de trabalho que economizam /mês (2026)](/pt/power-local-llm/replace-zapier-with-local-ai-agents) — substituição adjacente de pilha de produtividade para leitores que consolidam dependências de SaaS.',
          '[Khoj em 2026: o segundo cérebro de IA autogerenciado](/pt/power-local-llm/khoj-ai-second-brain-review) — um segundo cérebro de IA com licença AGPL e sincronização nativa com Obsidian e Notion, uma alternativa que vale comparar com uma configuração Logseq/Joplin.',
          '[Os melhores LLMs locais em 2026](/pt/local-llms/best-local-llms-2026) — autoridade em modelos para escolher os modelos de chat e embeddings por trás do logseq-copilot e do Jarvis.',
          '[Diretório de software de LLM local 2026](/pt/directory) — entradas do diretório para Logseq, Joplin, Ollama, logseq-copilot e Jarvis com licenças e links.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Logseq e Joplin com LLMs locais: notas inteligentes sem sincronização na nuvem (2026)',
      description: 'Logseq + Ollama em LLM local: plugin logseq-copilot, limites de RAG vs. Joplin + Jarvis, sync sem nuvem e comparação com o Obsidian. 2026.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/local-llm-with-logseq-and-joplin',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-24',
      dateModified: '2026-12-18',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
},
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-de.webp',
    title: 'Logseq und Joplin mit lokalen LLMs: Intelligente Notizen ohne Cloud-Synchronisierung (2026)',
    seoTitle: 'Logseq + Ollama: Lokales LLM, RAG & Joplin (2026)',
    intro:
      '[Logseq](https://logseq.com) und [Joplin](https://joplinapp.org) sind die beiden Open-Source-Notiz-Apps, die sich 2026 sauber mit einem lokalen LLM kombinieren lassen und niemals eine Cloud-Verbindung benötigen. Logseq nutzt das logseq-copilot-Plugin gegen [Ollama](https://ollama.com) für Outliner-natives Chatten und KI im Tagesjournal; Joplin nutzt das Jarvis-Plugin gegen Ollama für notizbewussten Chat, Zusammenfassungen und Embedding-gestützte Suche — die Option, die einer echten lokalen RAG-Wissensdatenbank am nächsten kommt. Beide sind durch ihre Standardarchitektur DSGVO-freundlicher als Notion AI — Notion sendet Seiteninhalte an Drittanbieter von KI-Modellen; Logseq und Joplin senden nichts, sofern Sie es nicht entsprechend konfigurieren. Der Haken in 2026 ist mobil: Weder Logseq noch Joplin unterstützen Plugins unter iOS oder Android, KI-Funktionen laufen also ausschließlich am Desktop. Dieser Leitfaden bewertet beide Tools nach Ollama-Konfiguration, RAG-/Embedding-Unterstützung, Synchronisierungspfaden ohne Cloud (inklusive iOS), mobiler Kompatibilität, dem Vergleich mit Obsidian und dem Migrationspfad von Notion.',
    metaDescription:
      'Logseq + Ollama als lokales LLM: logseq-copilot-Plugin, RAG-Grenzen vs. Joplin + Jarvis, cloudfreie Synchronisierung und Vergleich mit Obsidian. 2026.',
    twitterDescription:
      'Open-Source-Notizen + lokale KI ohne Cloud: Logseq (Ollama, ohne RAG) vs. Joplin + Jarvis (RAG-gestützte Wissensdatenbank). Sync, Mobile-Lücke, Notion-Migration. 2026.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB Unified Memory)',
      'PC mit RTX 3060 12 GB oder RTX 4060 8 GB',
      'PC mit 16 GB RAM (Nur-CPU-Fallback)',
    ],
    audience:
      'Open-Source-Notiz-Nutzer, datenschutzbewusste Wissensarbeiter, EU-/DACH-Fachkräfte mit DSGVO-Pflichten, Notion-AI-Aussteiger und Tagesjournal-Schreiber, die KI-Funktionen wünschen, ohne ihre Notizen an OpenAI oder Anthropic zu senden.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin lokales LLM Plugin',
    targetKeywords: [
      'logseq lokales llm',
      'joplin lokale ki',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq ollama integration',
      'logseq lokale wissensdatenbank',
      'open source notizen ki datenschutz',
      'notion ai alternative dsgvo',
    ],
    leadAnswerBlock:
      '**Für die meisten Leser ist 2026 Logseq + logseq-copilot oder Joplin + Jarvis kombiniert mit Ollama die richtige private Alternative zu Notion AI.** Wählen Sie Logseq, wenn Sie in einem Tagesjournal- + Outliner-Workflow leben; wählen Sie Joplin, wenn Sie reine Markdown-Notizen mit Ende-zu-Ende-verschlüsselter Synchronisierung möchten. Beide verbinden sich mit Ollama unter `http://localhost:11434/v1`, beide unterstützen ab Werk Chat mit der aktuellen Notiz, und beide sind Open Source unter permissiven Lizenzen (Logseq AGPL 3.0, Joplin AGPL 3.0 — selbe Familie). Wer eine durchsuchbare lokale Wissensdatenbank mit RAG (Retrieval-Augmented Generation) über das gesamte Notizbuch benötigt, sollte Joplin + Jarvis wählen — Logseq hat 2026 keinen vault-weiten Embedding-Index und ist daher von Haus aus keine RAG-Wissensdatenbank. Keines sendet Notizinhalte an eine Cloud, sofern Sie nicht ausdrücklich einen Cloud-Anbieter im Plugin konfigurieren. Die harte Grenze in 2026: Keines der Tools unterstützt Plugins unter iOS oder Android — KI-Funktionen sind ausschließlich am Desktop verfügbar; Mobile wird zu einer manuellen Erfassungsfläche, die Sie zurück am Desktop mit KI verarbeiten. Für die Migration von Notion AI hat Logseq den saubereren Importpfad über Notions nativen Markdown-Export; Joplins Notion-Import funktioniert, verliert aber die Block-Struktur.',
    quickAnswerTop: {
      de: {
        question: 'Welche Logseq- oder Joplin-Plugin-Kombination eignet sich 2026 am besten für ein privates lokales LLM?',
        answer:
          'Logseq + logseq-copilot oder Joplin + Jarvis-Plugin, beide auf Ollama unter `http://localhost:11434/v1` ausgerichtet. logseq-copilot fügt Chat-Blöcke und Slash-Befehle innerhalb von Logseq hinzu; Jarvis fügt Chat, Zusammenfassung und Embedding-gestützte Q&A innerhalb von Joplin hinzu. Beide sind Open-Source-Plugins unter AGPL, beide laufen standardmäßig nur lokal, und beide unterstützen Ollama nativ. Empfohlenes Chat-Modell 2026 ist Llama 3.2 3B (Standard) oder Phi-4 Mini für 8-GB-RAM-Systeme. Für Embedding-gestützte Suche (nur Joplin Jarvis — Logseq bietet 2026 derzeit kein Plugin für graphweites Embedding) verwenden Sie nomic-embed-text oder mxbai-embed-large. Mobile Plugin-Unterstützung: 2026 in keinem der beiden Tools verfügbar — KI-Funktionen laufen nur am Desktop.',
        bullets: [
          'Logseq + logseq-copilot — Chat-Blöcke per Slash-Befehl direkt im Outliner. Optimal für Tagesjournal- und Graph-Workflows.',
          'Joplin + Jarvis-Plugin — Chat-Sidebar, Zusammenfassung, Embedding-gestützte semantische Suche. Optimal für reine Markdown-Notizen mit starker Synchronisierung.',
          'Beide Plugins verbinden sich mit Ollama unter `http://localhost:11434/v1` — keine Cloud-Aufrufe in der Standardkonfiguration.',
          'Logseq-Sync ohne Cloud: Git (eingebaut) oder lokale Datei-Synchronisierung über Syncthing/iCloud Drive. Joplin-Sync: Ende-zu-Ende-verschlüsselte Joplin Cloud, selbstgehosteter Joplin Server oder Nextcloud / WebDAV / Dropbox / OneDrive mit E2EE.',
          'Mobile Plugin-Lücke (2026): Weder Logseq Mobile noch Joplin Mobile unterstützt Plugins. KI-Funktionen laufen nur am Desktop — Mobile dient der Erfassung, der Desktop der Verarbeitung.',
          'Notion-AI-Migration: Logseq hat den saubereren Markdown-Importpfad; Joplin verliert die Block-Struktur, behält aber den Inhalt. Beide hören beim Wechsel sofort auf, Seiteninhalte an die KI-Anbieter von Notion zu senden.',
          'Empfohlene Ollama-Modelle: Chat — Llama 3.2 3B oder Phi-4 Mini; Embeddings (nur Joplin Jarvis) — nomic-embed-text oder mxbai-embed-large.',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Auf einen Blick', anchor: '#quick-facts' },
      { label: 'Logseq oder Joplin: Welches Tool sollten Sie wählen?', anchor: '#which-tool' },
      { label: 'Tool-Vergleichstabelle', anchor: '#comparison-table' },
      { label: 'Logseq-KI-Plugins mit Ollama', anchor: '#logseq-ai' },
      { label: 'Joplin-KI-Plugins mit Ollama', anchor: '#joplin-ai' },
      { label: 'Der Datenschutz-Fall gegen Notion AI', anchor: '#vs-notion' },
      { label: 'Synchronisierung ohne Cloud: Git, Syncthing, Joplin Server', anchor: '#sync' },
      { label: 'Mobile Plugin-Lücke: Was funktioniert und was nicht', anchor: '#mobile' },
      { label: 'DSGVO und EU-Datenresidenz', anchor: '#gdpr' },
      { label: 'Migration von Notion AI zu Logseq oder Joplin', anchor: '#notion-migration' },
      { label: 'Beispiel-Workflows: Tagesjournal, Meeting-Notizen, Recherche', anchor: '#workflows' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Lektüre', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot ist die empfohlene Kombination für Outliner- / Tagesjournal-Nutzer.** logseq-copilot fügt Chat-Blöcke und Slash-Befehle innerhalb von Logseq hinzu, konfiguriert gegen Ollama unter `http://localhost:11434/v1`. Optimal für Nutzer, die bereits im Tagesjournal-Seitenmodell von Logseq arbeiten.',
          '**Joplin + Jarvis ist die empfohlene Kombination für Nutzer reiner Markdown-Notizen.** Jarvis fügt eine Chat-Sidebar, Zusammenfassungs-Befehle und Embedding-gestützte semantische Suche über das gesamte Notizbuch hinzu. Optimal für Nutzer, die ein Notion-ähnliches Notizbuch mit starker Ende-zu-Ende-verschlüsselter Synchronisierung möchten.',
          '**Beide Tools sind Open Source unter AGPL 3.0** — die Lizenz ist permissiv für private und kommerzielle Nutzung; die einzige Auflage ist die Quelloffenlegung, falls Sie sie modifizieren und öffentlich hosten.',
          '**Datenschutzhaltung schlägt Notion AI architektonisch.** Notion AI sendet Seiteninhalte per Design an Drittanbieter von KI-Modellen; Logseq und Joplin senden nichts, sofern Sie nicht ausdrücklich einen Cloud-Anbieter konfigurieren. Diese Unterscheidung ist relevant für Gesundheitswesen, Recht, Journalismus und jeden DSGVO-regulierten Kontext.',
          '**Die mobile Plugin-Lücke ist die größte Einschränkung 2026.** Weder Logseq Mobile noch Joplin Mobile unterstützt Plugins. KI-Funktionen laufen nur am Desktop — Mobile wird zur Erfassungsfläche (Notizen schreiben), und die Verarbeitung (Zusammenfassung, Chat, Abruf) erfolgt später am Desktop.',
          '**Synchronisierung ohne Cloud ist unkompliziert, jedes Tool geht jedoch einen anderen Weg.** Logseq verfügt über eingebaute Git-Synchronisierung und arbeitet sauber mit Syncthing oder iCloud Drive. Joplin bietet Ende-zu-Ende-verschlüsselte Joplin Cloud, selbstgehosteten Joplin Server oder beliebiges WebDAV / Nextcloud / Dropbox / OneDrive mit E2EE-Aufsatz. Das gilt für Graphen aus Markdown-Dateien, die inzwischen separat als Logseq OG gepflegt werden; seit Version 2.0 speichert Logseq Graphen in einer Datenbank, prüfen Sie daher Synchronisierung und Plugins für Ihre Version.',
          '**Die Migration von Notion AI ist eine Einbahnstraße, die beide Tools beherrschen.** Logseq importiert Notions Markdown-Export mit besserer Block-Treue; Joplin importiert Inhalte, flacht aber verschachtelte Blöcke ab. Nach der Migration verlassen keine Notizen Ihren Rechner mehr, sofern Sie es nicht selbst entscheiden.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Auf einen Blick',
        items: [
          '**Behandelte Tools:** Logseq (Outliner, Tagesjournal-zentriert) und Joplin (reines Markdown-Notizbuch). [Obsidian](https://obsidian.md) wird zur Einordnung erwähnt — der dedizierte Leitfaden ist am Ende verlinkt.',
          '**Primäre KI-Plugins:** logseq-copilot für Logseq; Jarvis (und ähnliche Ollama-fähige Plugins) für Joplin.',
          '**LLM-Backend:** Ollama (empfohlen) unter `http://localhost:11434/v1` oder beliebiger OpenAI-kompatibler lokaler Endpunkt ([LM Studio](https://lmstudio.ai), llama.cpp Server, vLLM).',
          '**Empfohlene Chat-Modelle:** Llama 3.2 3B, Phi-4 Mini, Gemma 3 4B (16-GB-RAM-Systeme); Qwen3 1.7B (8 GB RAM).',
          '**Empfohlene Embedding-Modelle (nur Joplin Jarvis):** nomic-embed-text (768-dim, schnell), mxbai-embed-large (1024-dim, präziser).',
          '**Lizenzen:** Logseq AGPL 3.0; Joplin AGPL 3.0; logseq-copilot nennt keine Lizenz (Community-Plugin von jarodise, letztes Update am 10. Januar 2025); Jarvis (Joplin) AGPL 3.0.',
          '**Sync-Pfade:** Logseq — eingebautes Git, Syncthing, iCloud Drive, Logseq Sync (kostenpflichtig). Joplin — Joplin Cloud (kostenpflichtig, E2EE), selbstgehosteter Joplin Server, WebDAV, Nextcloud, Dropbox, OneDrive (alle unterstützen E2EE).',
          '**Mobile Plugins:** 2026 in keinem der Tools unterstützt — KI nur am Desktop.',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq oder Joplin: Welches Tool sollten Sie wählen?',
        content:
          '**Wählen Sie Logseq, wenn Ihr Notiz-Workflow Tagesjournal- oder graph-orientiert ist; wählen Sie Joplin, wenn Ihre Notizen reine Markdown-Dokumente mit hohen Sync-Anforderungen sind.** Die beiden Tools haben unterschiedliche mentale Modelle — Logseq ist ein Outliner mit bidirektionalen Links und einem Tagesjournal als Standard-Erfassungsfläche; Joplin ist ein Notizbuch aus Markdown-Dateien mit Tags, Suche und Ende-zu-Ende-verschlüsselter Synchronisierung. Das KI-Plugin-Ökosystem 2026 spiegelt das wider: logseq-copilot integriert sich in Outliner-Blöcke; Jarvis integriert sich in die Joplin-Sidebar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot eignet sich für Outliner- / Tagesjournal-Workflows; Joplin + Jarvis eignet sich für reine Markdown-Notizbuch-Workflows mit starker Ende-zu-Ende-verschlüsselter Synchronisierung.',
          },
          {
            type: 'plain-terms',
            text: 'Beide Tools sind private Alternativen zu Notion AI. Die Wahl hängt vor allem davon ab, wie Sie Notizen schreiben. Logseq behandelt Notizen als verschachtelte Stichpunkte und stellt Ihnen automatisch eine Tagesjournal-Seite bereit — gut für lautes Denken, zeitgestempelte Erfassung und graphartiges Querverweisen. Joplin behandelt Notizen als vollständige Markdown-Dokumente in Notizbüchern — gut für längere Texte, strukturierte Dokumentation und Geräte, die verschlüsselte Synchronisierung benötigen. Beide arbeiten mit einem lokalen LLM über Ollama, beide sind Open Source, und beide stoppen den Datenfluss zu Dritten in dem Moment, in dem Sie von Notion wechseln.',
          },
        ],
        decisionBlock: {
          title: 'Entscheidung: Logseq oder Joplin?',
          localIf: [
            'Sie schreiben ein Tagesjournal und möchten, dass die KI Tage zusammenfasst / clustert / verlinkt → Logseq + logseq-copilot',
            'Sie wollen graph-artige Backlinks und Outliner-Blöcke mit Inline-Chat → Logseq + logseq-copilot',
            'Sie schreiben längere Markdown-Notizen (Recherche, Dokumentation, Entwürfe) → Joplin + Jarvis',
            'Sie benötigen Ende-zu-Ende-verschlüsselte Synchronisierung über Geräte hinweg → Joplin (bessere E2EE-Story)',
            'Sie möchten Embedding-gestützte semantische Suche über das gesamte Notizbuch → Joplin + Jarvis (Logseq hat 2026 keine Entsprechung)',
            'Sie migrieren von Notion und möchten die sauberste Block-Treue → Logseq',
          ],
          cloudIf: [
            'Sie benötigen KI-Funktionen unter iOS oder Android (nicht nur Erfassung) → keines der Tools unterstützt Plugins auf Mobile in 2026; ziehen Sie Obsidian Mobile + LAN-Ollama mit Tailscale in Betracht',
            'Sie benötigen Echtzeit-Mehrbenutzer-Zusammenarbeit am selben Vault → sowohl Logseq als auch Joplin sind per Design Single-User; kollaborative Bearbeitung ist nicht ihr Modell',
            'Sie benötigen GPT-5.5-Qualität bei jeder Chat-Antwort → Cloud-Pendants (der lokale Stack erreicht ~70 % der Leistungsfähigkeit)',
          ],
          quick: [
            'Tagesjournal + Outliner: Logseq + logseq-copilot',
            'Reines Markdown-Notizbuch + E2EE-Sync: Joplin + Jarvis',
            'Mobile KI-Funktionen: 2026 nicht praktikabel — Erfassung am Mobilgerät, Verarbeitung am Desktop',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Ein verbreitetes Muster ist, beide parallel zu betreiben: Logseq für Tagesjournal und schnelle Erfassung (alles zeitgestempelt), Joplin für dauerhafte Referenznotizen (länger, getaggt, verschlüsselt synchronisiert). Die beiden Tools teilen keine Datenbank, aber keines ist schwergewichtig — der Betrieb beider erhöht den RAM-Verbrauch um etwa 200–400 MB. Nutzen Sie Logseq fürs „Denken" und Joplin fürs „Wissen", mit dem lokalen LLM in beiden verfügbar.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tool-Vergleichstabelle',
        content:
          '**Die vier wichtigsten Achsen: Tiefe der KI-Plugins, Synchronisierung ohne Cloud, mobile Plugin-Unterstützung und idealer Workflow.** Obsidian ist als Referenz enthalten — Leser, die alle drei vergleichen, sollten auch den dedizierten Obsidian-Leitfaden am Ende lesen.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq führt bei Outliner-nativer KI und Git-Synchronisierung; Joplin führt bei Ende-zu-Ende-verschlüsselter Synchronisierung und Embedding-gestütztem Abruf; Obsidian führt bei Plugin-Vielfalt zum Preis von kostenpflichtiger Synchronisierung und einer Nicht-OSI-Lizenz.',
          },
        ],
        columns: ['Tool', 'KI-Plugins', 'Sync (ohne Cloud)', 'Mobile', 'Optimal für'],
        rows: [
          { 'Tool': '[Logseq](https://logseq.com)', 'KI-Plugins': 'logseq-copilot (Chat-Blöcke, Slash-Befehle), GPT-3-Plugin-Varianten', 'Sync (ohne Cloud)': 'Eingebautes Git, Syncthing, iCloud Drive, Logseq Sync (kostenpflichtig E2EE)', 'Mobile': 'Mobile App verfügbar; Plugins auf Mobile nicht unterstützt (2026)', 'Optimal für': 'Tagesjournal- + Outliner-Workflow' },
          { 'Tool': '[Joplin](https://joplinapp.org)', 'KI-Plugins': 'Jarvis (Chat, Zusammenfassung, Embedding-gestützte Q&A), [Ollama](https://ollama.com)-fähige Integrationen', 'Sync (ohne Cloud)': 'Joplin Cloud (kostenpflichtig E2EE), selbstgehosteter Joplin Server, WebDAV, Nextcloud, Dropbox, OneDrive (alle E2EE-fähig)', 'Mobile': 'Mobile App verfügbar; Plugins auf Mobile nicht unterstützt (2026)', 'Optimal für': 'Markdown-Notizbuch + E2EE-Sync' },
          { 'Tool': '[Obsidian](https://obsidian.md) (Referenz)', 'KI-Plugins': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot', 'Sync (ohne Cloud)': 'Git, Syncthing, iCloud Drive, Obsidian Sync (kostenpflichtig E2EE)', 'Mobile': 'Mobile App unterstützt die meisten Plugins; LAN-Zugriff auf Ollama erforderlich', 'Optimal für': 'Power-User mit kostenpflichtigen Plugins / kostenpflichtiger Synchronisierung' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot vs. Joplin + Jarvis: Nur Joplin bietet RAG-gestützte Embedding-Suche (nomic-embed-text, mxbai-embed-large); mobile KI-Plugins fehlen 2026 bei beiden.',
        callouts: [
          {
            type: 'tip',
            text: 'Die Spalte „Mobile" ist 2026 das größte Unterscheidungsmerkmal. Obsidian Mobile führt die meisten Plugins aus (einschließlich Smart Connections und Copilot), wenn Ollama im LAN oder über Tailscale erreichbar ist. Logseq Mobile und Joplin Mobile führen überhaupt keine Plugins aus — KI-Funktionen sind strikt auf den Desktop beschränkt. Wenn mobile KI wichtig ist, planen Sie für Erfassung am Mobilgerät + Verarbeitung am Desktop, oder schauen Sie sich Obsidian Mobile an.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Logseq-KI-Plugins mit Ollama',
        content:
          '**Das empfohlene Logseq-KI-Plugin 2026 ist logseq-copilot — gleicher Autor wie Copilot for Obsidian, konfiguriert auf Ollama gerichtet.** Es fügt Chat-Blöcke (`/copilot` Slash-Befehl), Inline-Umschreibung und journalbewusste Prompts direkt im Outliner von Logseq hinzu. Logseq verfügt 2026 derzeit nicht über ein Äquivalent zu Smart Connections (graphweiter Embedding-Index), sodass semantisches Verlinken im Graph noch kein gelöstes Problem ist.',
        items: [
          '**Was es leistet:** Chat-Blöcke per Slash-Befehl, Inline-Inhaltsgenerierung, journalbewusste Prompts, die die aktive Seite oder ausgewählte Blöcke als Kontext einziehen.',
          '**Installation:** Einstellungen → Plugins → Marketplace → nach „logseq-copilot" suchen → Installieren + Aktivieren. Autor: jarodise. Seit dem 10. Januar 2025 ohne Update.',
          '**Konfiguration für Ollama:** Einstellungen → logseq-copilot → API Provider → „Custom OpenAI" oder „Ollama" → API-Basis-URL `http://localhost:11434/v1` → Modell `llama3.2:3b` (oder beliebiger Ollama-Modellname).',
          '**Slash-Befehle:** Tippen Sie `/copilot` in einen beliebigen Block, um einen Chat zu starten. Die Ausgabe erscheint als verschachtelte Blöcke unter dem Prompt — Outliner-nativ, sodass Antworten zu erstklassigen Outline-Inhalten werden.',
          '**Auswahlbasierte Prompts:** Blöcke auswählen → eine benutzerdefinierte Prompt-Vorlage ausführen („Fasse diese in drei Stichpunkte zusammen") → Ergebnis wird unter der Auswahl angehängt.',
          '**Tagesjournal-Integration:** Eine Vorlage auf die Tagesjournal-Seite richten → Tagesabschluss-Zusammenfassung, Wochenrückblick-Fragen oder Backlink-Erweiterung werden zu Aktionen mit einem Tastendruck.',
          '**Ist Logseq eine RAG-basierte lokale Wissensdatenbank? Nein — nicht von Haus aus.** Es gibt 2026 keinen graphweiten Embedding-Index. Logseq-Backlinks bleiben explizit; semantische (RAG-artige) Entdeckung über Seiten hinweg wird derzeit von keinem Open-Source-Logseq-Plugin unterstützt. Für eine lokale RAG-Wissensdatenbank nutzen Sie stattdessen Joplin + Jarvis.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'logseq-copilot-Ausgabe ist einfach Blöcke — dasselbe Primitiv wie alles andere in Logseq. Das ist der entscheidende Vorteil gegenüber Obsidian: KI-Antworten sind kein schwebender Sidebar-Text, sondern Graph-Knoten, die Sie verlinken, taggen, abfragen und bearbeiten können. Nutzen Sie `/copilot` intensiv für die Erfassung und refaktorieren Sie die Antwort-Blöcke anschließend wie jede andere Notiz.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Joplin-KI-Plugins mit Ollama',
        content:
          '**Das empfohlene Joplin-KI-Plugin 2026 ist Jarvis — es bietet Chat, Zusammenfassung und Embedding-gestützte semantische Suche über das gesamte Notizbuch, alles konfigurierbar mit Ollama.** Jarvis ist die nächste Joplin-Entsprechung zu Smart Connections + Copilot for Obsidian zusammen: ein Plugin, eine Konfiguration, zwei Aufgaben.',
        items: [
          '**Was es leistet:** Chat-Sidebar, „Ask Jarvis"-Befehl über das gesamte Notizbuch (Embedding-gestützter Abruf), ausgewählte Notiz zusammenfassen, Notizen aus Prompts generieren, benutzerdefinierte Prompts auf Auswahlen.',
          '**Installation:** Werkzeuge → Optionen → Plugins → nach „Jarvis" suchen → Installieren + Aktivieren. Autor: Alon Bukai.',
          '**Konfiguration für Ollama (Chat):** Optionen → Jarvis → Model Provider → „OpenAI" mit benutzerdefinierter Basis-URL → URL `http://localhost:11434/v1` → Modell `llama3.2:3b` → API-Schlüssel beliebiger nicht leerer String (Ollama ignoriert ihn).',
          '**Konfiguration für Ollama (Embeddings):** Optionen → Jarvis → Notes Database → Datenbank aktivieren → Embedding Model → „OpenAI" mit benutzerdefinierter Basis-URL → URL `http://localhost:11434/v1` → Modell `nomic-embed-text`.',
          '**Initiale Indexierung:** Jarvis bettet jede Notiz in der Datenbank ein, wenn sie zum ersten Mal aktiviert wird. Zeit auf Mac M3 Pro mit nomic-embed-text: 1.000 Notizen ~3 Min., 5.000 Notizen ~15 Min., 10.000 Notizen ~35 Min. Die Neueinbettung beim Speichern erfolgt inkrementell.',
          '**„Ask Jarvis"-Workflow:** Werkzeuge → Jarvis → Ask Jarvis → eine Frage eingeben → Jarvis ruft relevante Notizen über Embedding-Ähnlichkeit ab und sendet die Chunks plus Ihre Frage an das Chat-Modell. Entspricht Copilot-for-Obsidians Vault-QA.',
          '**Optimal für:** Nutzer, die ein einzelnes Plugin für Chat + Abruf in Joplin möchten, ohne zwei separate Plugins verwalten zu müssen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis speichert seine Embedding-Datenbank innerhalb von Joplins SQLite-Datenbank. Die Datenbankdatei wächst um ~150–250 MB pro 5.000 mit nomic-embed-text eingebetteten Notizen. Wenn Sie das Joplin-Profil über Joplin Cloud oder WebDAV synchronisieren, ist die Embedding-Datenbank in der Synchronisierung enthalten — planen Sie für die Bandbreiten- und Synchronisierungszeitkosten ein. Die Embedding-Datenbank selbst ist während der Übertragung verschlüsselt, wenn Joplins E2EE verwendet wird.',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'Der Datenschutz-Fall gegen Notion AI',
        content:
          '**Notion AI sendet Seiteninhalte per Design an Drittanbieter von KI-Modellen — das ist Architektur, keine Konfigurationsentscheidung.** Wenn Sie Notion-AI-Funktionen auf einer Seite nutzen, sendet Notion den Seiteninhalt an den Modellanbieter, der die Anfrage bearbeitet, und liefert die Antwort über Notion zurück. Notion gibt an, dass weder Notion noch seine KI-Anbieter Kundendaten standardmäßig zum Training von Modellen verwenden und dass die meisten Modelle im Enterprise-Tarif keine Daten speichern (Zero Data Retention); in anderen Tarifen speichern die Anbieter Daten bis zu 30 Tage. Die Daten verlassen dennoch Ihren Rechner und unterliegen den Bedingungen von Notion und seinen Anbietern, nicht Ihrem lokalen Dateisystem. Für Nutzer in regulierten Kontexten (Gesundheitswesen, Recht, Finanzberatung, Journalismus, DSGVO-pflichtige EU-Daten) ist das ein struktureller Unterschied, den keine Einstellung beseitigen kann.',
        items: [
          '**Notion-AI-Architektur:** Notizen verlassen Ihren Rechner zur Verarbeitung durch die von Notion genutzten Modellanbieter (die aktuelle Liste steht auf der Subprozessor-Seite von Notion), unter den Datenverarbeitungsbedingungen von Notion — aber dennoch außerhalb Ihrer Infrastruktur.',
          '**Logseq + logseq-copilot-Architektur:** Logseq läuft als lokale App, das Plugin sendet Prompts an Ihr lokales Ollama, kein Notizinhalt erreicht einen Dritten, sofern Sie nicht ausdrücklich einen Cloud-Anbieter im Plugin konfigurieren.',
          '**Joplin + Jarvis-Architektur:** Joplin läuft als lokale App, Jarvis sendet Prompts an Ihr lokales Ollama, die Embedding-Generierung läuft lokal, kein Notizinhalt erreicht einen Dritten, sofern Sie nicht ausdrücklich einen Cloud-Anbieter in Jarvis konfigurieren.',
          '**Datenresidenz:** Mit Logseq oder Joplin + Ollama bleibt jedes Byte Notizinhalt auf Ihrem Rechner. Bei Notion AI werden Notizinhalte an die Server von Notion und an dessen Modellanbieter gesendet; wo diese arbeiten, entnehmen Sie der Subprozessor-Liste von Notion.',
          '**Audit-Spur:** Mit lokalen LLMs können Sie nach der Installation einmalig eine Paketmitschnitt-Aufnahme (Wireshark, Little Snitch, etc.) durchführen und verifizieren, dass die Plugins während der KI-Nutzung null ausgehende Anfragen machen. Bei Notion AI sind ausgehende Anfragen inhärent — es gibt nichts zu verifizieren.',
          '**Unterauftragsverarbeiter-Risiko:** Notion AI stützt sich auf die Modellanbieter, die auf der Subprozessor-Seite von Notion aufgeführt sind; jeder von ihnen ist eine weitere Partei, die geprüft werden muss. Logseq und Joplin + Ollama haben keine Unterauftragsverarbeiter für die KI-Schicht.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Notion AI sendet Notizinhalte bei jeder Anfrage an die Cloud von Notion und dessen Modellanbieter; Logseq + logseq-copilot und Joplin + Jarvis leiten dieselbe Anfrage an Ollama unter localhost:11434/v1 — der Inhalt verlässt das Gerät nie.',
        callouts: [
          {
            type: 'tip',
            text: 'Der klarste Test für „ist meine Notiz-App tatsächlich privat?" ist, das Netzwerk zu trennen und KI-Funktionen auszuprobieren. Logseq + logseq-copilot + Ollama: funktioniert vollständig offline. Joplin + Jarvis + Ollama: funktioniert vollständig offline. Notion AI: gibt einen Fehler zurück. Führen Sie diesen Test einmal nach der Einrichtung durch, um zu bestätigen, dass Ihr Stack das tut, was Sie erwarten.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Synchronisierung ohne Cloud: Git, Syncthing, Joplin Server',
        content:
          '**Sowohl Logseq als auch Joplin verfügen über mehrere Synchronisierungspfade, die niemals erfordern, einer Drittanbieter-Cloud Notizinhalte anzuvertrauen.** Die richtige Wahl hängt davon ab, ob Sie Null-Konfiguration (kostenpflichtige Synchronisierung), Git-verfolgte Historie (entwicklerfreundlich) oder Peer-to-Peer (kein Server) wünschen.',
        items: [
          '**Logseq — eingebaute Git-Synchronisierung:** Einstellungen → Sync → Git-Auto-Commit aktivieren. Logseq committet den Graph nach einem konfigurierten Git-Remote nach Zeitplan. Funktioniert mit GitHub / GitLab / selbstgehostetem Gitea. Reine Markdown-Commits machen die Historie für Menschen lesbar.',
          '**Logseq — Syncthing (Peer-to-Peer):** Syncthing auf jedem Gerät installieren und auf den Logseq-Graph-Ordner zeigen. Ende-zu-Ende-verschlüsselt, kein zentraler Server, kein Dritter. Hervorragend für Desktop-zu-Desktop-Synchronisierung; funktioniert auf Logseq Mobile, wenn Syncthing-Fork (Android) oder Möbius Sync (iOS) den Ordner aktuell hält.',
          '**Logseq — iCloud Drive:** Den Graph-Ordner unter macOS / iOS in iCloud Drive halten. Sauberster Pfad auf Apple-Geräten; Daten sind ruhend von Apple verschlüsselt, aber Apple hält die Schlüssel (kein Zero-Knowledge).',
          '**Logseq Sync (kostenpflichtig E2EE):** Die Ende-zu-Ende-verschlüsselte Synchronisierung des Logseq-Teams. Kompromiss: kostenpflichtig (Pro-Tier inklusive Sync, Preisgestaltung variiert — siehe logseq.com), dafür aber gerätenübergreifende E2EE ohne Konfiguration, einschließlich Mobile.',
          '**Joplin — Joplin Cloud (kostenpflichtig E2EE):** Die gehostete Synchronisierung des Joplin-Teams mit Ende-zu-Ende-Verschlüsselung. Kostenlos für kleine Notizmengen; bezahlte Tarife skalieren. Gehostet in der EU. Komfortabel und audit-freundlich.',
          '**Joplin — selbstgehosteter Joplin Server:** Das Joplin-Server-Docker-Image auf einem NAS / VPS / Heimserver betreiben. Ende-zu-Ende-Verschlüsselung von Client zu Client; der Server speichert Chiffretext. Bester Pfad für Organisationen, die volle Eigentümerschaft an der Synchronisierungsinfrastruktur möchten.',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive:** Joplin unterstützt jeden WebDAV-Endpunkt sowie erstklassige Unterstützung für Nextcloud, Dropbox, OneDrive. Aktivieren Sie immer Joplins eingebautes E2EE darüber — diese Anbieter sehen nur Chiffretext.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Selbstgehosteter Joplin Server ist die Antwort für Organisationen, die auditierbare On-Premises-Synchronisierung wollen, ohne einer Drittanbieter-Cloud zu vertrauen. Betreiben Sie ihn auf einem kleinen VPS oder Heimserver, richten Sie alle Clients darauf, aktivieren Sie E2EE — der Server hält nur Chiffretext, und Sie kontrollieren den Host. Das ist deutlich einfacher als das Selbsthosten von Notion (offiziell nicht unterstützt) oder Obsidian-Sync-Infrastruktur.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Mobile Plugin-Lücke: Was funktioniert und was nicht',
        content:
          '**Weder Logseq Mobile noch Joplin Mobile unterstützt Plugins in 2026 — das ist die größte Einschränkung gegenüber Obsidian.** Die mobilen Apps sind funktionale Erfassungs- und Leseflächen, aber logseq-copilot und Jarvis laufen nur am Desktop. Jeder KI-Workflow muss davon ausgehen, dass Mobile zur Erfassung dient und der Desktop zur Verarbeitung.',
        items: [
          '**Logseq Mobile (iOS / Android):** Notizen ansehen, bearbeiten und erfassen; Backlinks und Graph-Ansicht funktionieren; Synchronisierung funktioniert. Plugins laufen nicht — einschließlich logseq-copilot. KI-Funktionen sind auf Mobile nicht verfügbar.',
          '**Joplin Mobile (iOS / Android):** Notizen ansehen, bearbeiten und erfassen; Tags und Suche funktionieren; Synchronisierung funktioniert (einschließlich E2EE). Plugins laufen nicht — einschließlich Jarvis. KI-Funktionen sind auf Mobile nicht verfügbar.',
          '**Workaround-Muster: Erfassung am Mobilgerät, Verarbeitung am Desktop.** Schreiben Sie auf Mobile frei Notizen. Wenn Sie einen Desktop erreichen, führen Sie logseq-copilot oder Jarvis aus, um den erfassten Inhalt zusammenzufassen, zu erweitern, zu verlinken oder abzufragen.',
          '**Workaround-Muster: Heimserver + Remote-Desktop.** Betreiben Sie logseq-copilot oder Jarvis auf einem Desktop zu Hause, greifen Sie auf diesen Desktop über Tailscale + einen Remote-Desktop / SSH-Tunnel vom Mobilgerät zu, wenn KI benötigt wird. Erhöht die Einrichtungskosten; lohnt sich für Gelegenheitsnutzer selten.',
          '**Workaround-Muster: Wechsel zu Obsidian Mobile für KI-Anwendungsfälle.** Obsidian Mobile führt die meisten Plugins aus. Wenn mobile KI kritisch ist, ist das die einfachste Antwort — zum Preis eines Tool-Wechsels.',
          '**Warum die Lücke existiert:** Sowohl Logseq als auch Joplin betreiben ihre Plugin-Engines als Desktop-only Node.js / Electron-Kontexte. Mobile Apps sind nativ (Logseq Capacitor, Joplin React Native) und betten die Plugin-Laufzeitumgebung nicht ein. Die Beseitigung der Lücke erfordert die Neugestaltung der Plugin-Architektur — kein Team hat das für 2026 signalisiert.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Wenn Ihr KI-Anwendungsfall mobile-first ist (z. B. Notizen unterwegs diktieren und sofort von der KI zusammenfassen lassen), sind Logseq und Joplin derzeit nicht die richtigen Tools — Obsidian Mobile + LAN-Ollama ist es. Wenn Ihr KI-Anwendungsfall Desktop-first mit mobiler Erfassung ist (das verbreitetere Muster), funktionieren Logseq und Joplin beide gut, und die mobile Lücke ist eine geringfügige Unannehmlichkeit statt eines Hindernisses.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'DSGVO und EU-Datenresidenz',
        content:
          '**Für EU- und DACH-Nutzer sind Logseq + logseq-copilot + Ollama und Joplin + Jarvis + Ollama durch ihre Standardarchitektur DSGVO-freundlicher als Notion AI.** Notizinhalte verlassen niemals den Rechner des Verantwortlichen, sodass die Datenflüsse, deren Dokumentation DSGVO-Artikel 28 (Auftragsverarbeitungsverträge), Artikel 44 (Internationale Übermittlungen) und BSI IT-Grundschutz für SaaS-Tools verlangen, beim lokalen Stack schlicht nicht existieren.',
        items: [
          '**Artikel 28 (Auftragsverarbeitungsverträge):** Bei Notion AI handelt Notion als Auftragsverarbeiter auf Grundlage seines Data Processing Addendum und setzt für KI Unterauftragsverarbeiter ein, sodass der AVV und dessen Unterauftragsverarbeiter-Liste geprüft werden müssen. Bei Logseq / Joplin + Ollama gibt es keinen Drittauftragsverarbeiter — nur den Verantwortlichen, der lokale Software ausführt.',
          '**Artikel 44 (Internationale Übermittlungen):** Je nachdem, welche Anbieter Notion für eine Anfrage einsetzt, kann Notion AI Übermittlungen außerhalb der EU umfassen, die Standardvertragsklauseln und eine Transfer-Bewertung erfordern — prüfen Sie den AVV und die Subprozessor-Liste von Notion. Lokale Ollama-Verarbeitung vermeidet die Übermittlung für den KI-Schritt.',
          '**BSI IT-Grundschutz (DACH):** Die Vorgaben des Bundesamts für Sicherheit in der Informationstechnik zum IT-Grundschutz behandeln Cloud-Dienste in der Regel als Outsourcing, das eine formelle Risikobewertung erfordert. Lokale KI-Verarbeitung fällt unter die einfacheren Maßnahmen für die eigene IT und ist für Mittelstand und öffentliche Verwaltung prüfungstechnisch deutlich leichter zu vertreten.',
          '**Recht auf Löschung (Artikel 17):** Bei Notion AI können gelöschte Inhalte für einen Aufbewahrungszeitraum bei KI-Anbietern verbleiben (laut Notion bis zu 30 Tage in Nicht-Enterprise-Tarifen). Bei lokalem Ollama ist Löschung eine Löschung auf Ihrem eigenen Dateisystem, einschließlich aller Backups und Sync-Kopien, die Sie kontrollieren.',
          '**Auditierbarkeit:** Lokale Stacks sind einfacher zu auditieren. Führen Sie einmal eine Paketmitschnitt-Aufnahme durch, verifizieren Sie null ausgehenden Verkehr während der KI-Nutzung, dokumentieren Sie das Ergebnis. Cloud-KI-Dienste erfordern den Verlass auf die SOC-2- / ISO-27001-Berichte des Anbieters.',
          '**EU-freundliches Hosting (wenn Synchronisierung einen Server erfordert):** Joplin Cloud wird in der EU gehostet; selbstgehosteter Joplin Server kann auf EU-Infrastruktur (Hetzner, OVH, IONOS) gehostet werden. Logseq Sync wird von Logseq Inc. (US-basiert) betrieben — für strikte EU-Datenresidenz bevorzugen Sie Git oder Syncthing für die Logseq-Synchronisierung.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für Organisationen, die eine vertretbare KI-Funktionen-Story unter der DSGVO benötigen, ist der Stack mit lokalem LLM auf Logseq oder Joplin die einfachste Antwort. Die AVV-Diskussion verschiebt sich von „wir nutzen Notion und dessen KI-Unterauftragsverarbeiter mit folgenden Klauseln" zu „wir nutzen lokale Software, die auf dem Endgerät des Verantwortlichen läuft, ohne beteiligten Auftragsverarbeiter". Die Arbeit des Compliance-Teams wird deutlich einfacher.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migration von Notion AI zu Logseq oder Joplin',
        content:
          '**Notion bietet einen nativen Markdown-Export, den sowohl Logseq als auch Joplin importieren können — Logseq erhält die Block-Struktur besser, Joplin erhält den Inhalt, flacht aber verschachtelte Blöcke ab.** So oder so ist die Migration ein einmaliger Export-Import, kein laufender Sync, und sie beendet sofort das Senden von Seiteninhalten an die KI-Anbieter von Notion.',
        numberedItems: [
          '**Aus Notion exportieren:** Einstellungen → Einstellungen & Mitglieder → Einstellungen → „Gesamten Workspace-Inhalt exportieren" → „Markdown & CSV" wählen → ZIP herunterladen. Der Export enthält eine .md-Datei pro Seite plus Ordner für verschachtelte Seiten.',
          '**Entpacken und aufräumen:** Notions Export verwendet lange Seiten-ID-Suffixe in Dateinamen (z. B. `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Führen Sie ein schnelles Umbenennungs-Skript aus, um die IDs zu entfernen, falls Dateinamen für Ihr neues Tool wichtig sind.',
          '**Logseq-Importpfad:** Logseq öffnen → Datei → Neuer Graph → auf einen neuen Ordner zeigen → die entpackten Notion-Dateien in den `pages/`-Ordner des Graphs kopieren. Logseq erkennt sie; Backlinks (Notions `[[Page]]`-Stil) bleiben erhalten, wenn die Dateien übereinstimmen. Die Block-Verschachtelung bleibt erhalten, weil sowohl Notion als auch Logseq listenartige Block-Einrückung verwenden.',
          '**Joplin-Importpfad:** Werkzeuge → Importieren → „MD - Markdown directory" → den entpackten Notion-Ordner wählen. Joplin erstellt eine Notiz pro .md-Datei innerhalb einer Notizbuchstruktur, die Notions Seitenhierarchie spiegelt. Block-Verschachtelung wird flach — Notions verschachtelte Toggle-Listen werden zu flachen Markdown-Listen.',
          '**Migration verifizieren:** 10–20 Seiten stichprobenartig prüfen — bestätigen, dass Inhalt, Links und Tags überlebt haben. Wenn Sie Notion-Datenbanken intensiv genutzt haben, ist der CSV-Export separat; sowohl Logseq als auch Joplin behandeln ihn als flache Datei statt als strukturierte Datenbank, also planen Sie für etwas manuelle Restrukturierung ein.',
          '**Notion AI stoppen:** Das Notion-AI-Abo in den Kontoeinstellungen deaktivieren. Zukünftige KI-Arbeit erfolgt über logseq-copilot oder Jarvis auf Ihrem lokalen Rechner.',
          '**Datenschutzhaltung verifizieren:** Netzwerk trennen → KI-Funktionen im neuen Tool ausführen → bestätigen, dass sie funktionieren. Das ist der Test, der beweist, dass die Migration ihr Ziel erreicht hat.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Sie Notion-Datenbanken als strukturierte Daten genutzt haben (Projekt-Tracker, CRMs etc.), ist die Migration aufwändiger als bei reinen Prosa-Seiten. Erwägen Sie, diese spezifischen Datenbanken in Notion zu behalten (ohne KI), während Sie prosa-lastige Inhalte zu Logseq oder Joplin verschieben — oder migrieren Sie die Datenbanken zu [AnythingLLM](https://anythingllm.com)s strukturiertem RAG, wo das lokale LLM sie als Dokumente abfragen kann.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Beispiel-Workflows: Tagesjournal, Meeting-Notizen, Recherche',
        content:
          '**Drei konkrete Workflows, die den lokalen Stack in Aktion zeigen.** Die ersten beiden sind Logseq-zentriert (Outliner- / Journal-nativ); der dritte ist Joplin-zentriert (längere Notizen).',
        items: [
          '**Logseq-Tagesjournal-Zusammenfassung:** Tagesende → heutige Journalseite öffnen → `/copilot Fasse diesen Tag in drei Stichpunkten zusammen, fokussiert auf Entscheidungen, Blocker und Aktionen für morgen` → Antwort erscheint als verschachtelte Blöcke. Speichern Sie den Prompt als logseq-copilot-Vorlage für Ein-Tasten-Läufe.',
          '**Logseq-Wochenrückblick:** Sonntagabend → eine frische Seite namens `Woche 19 Rückblick` öffnen → `/copilot Fasse die letzten 7 Tagesjournal-Seiten in 3 Stichpunkten pro Kategorie zusammen: Fortschritt, Blocker, Themen` → logseq-copilot ruft aktuelle Journalseiten über den Seitenlink-Mechanismus ab. Das Ergebnis wird zur Saat der Planung der nächsten Woche.',
          '**Joplin-Meeting-Notizen-Erweiterung:** Während des Meetings grobe Stichpunkte in einer Notiz erfassen → nach dem Meeting alles auswählen → Werkzeuge → Jarvis → „Erweitere und strukturiere diese Notizen" → Ausgabe ersetzt oder hängt unten an. Speichern Sie den Prompt als Jarvis-Preset.',
          '**Joplin-Recherche-Q&A:** 50–500 Quellnotizen (Papers, Artikel, Web-Clippings) in ein einzelnes Notizbuch geben → Jarvis Notes Database aktivieren → auf Embedding warten → Werkzeuge → Jarvis → „Ask Jarvis" → quellenübergreifende Fragen stellen („Welche Quellen behandeln X?"). Entspricht Obsidian-Copilot-Vault-QA, aber innerhalb von Joplin.',
          '**Logseq + Joplin kombiniert:** Erfassen in Logseq (schnell, journal-nativ) → die dauerhaften Inhalte in Joplin kuratieren (permanente Referenz). KI auf jedem Tool für seine nativen Stärken einsetzen — schneller Chat / Outline-Generierung in Logseq, Embedding-gestütztes Recherche-Q&A in Joplin.',
          '**Mobile Erfassung, Desktop-Verarbeitung:** Erfassen Sie tagsüber Notizen frei in Logseq Mobile oder Joplin Mobile (ohne KI). Am Tagesende führen Sie am Desktop logseq-copilot oder Jarvis aus, um zusammenzufassen, zu verlinken und abzufragen — die KI holt das Erfasste offline auf.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Das Muster „mobile Erfassung, Desktop-Verarbeitung" ist 2026 die richtige Denkweise für Logseq + Joplin angesichts der mobilen Plugin-Lücke. Es ist kein Workaround — es entspricht dem tatsächlichen Ablauf von Wissensarbeit. Mobile dient den Eingaben (Sie haben einen Gedanken, Sie erfassen ihn). Desktop dient der Synthese (Sie verarbeiten das erfasste Material). Das lokale LLM kommt zur Synthese-Zeit dazu, genau dort, wo seine Qualität am meisten zählt.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**logseq-copilot oder Jarvis versehentlich mit einem Cloud-Anbieter konfigurieren.** Beide Plugins bieten „OpenAI" als Standardanbieter an. Die rein lokale Einrichtung erfordert den Wechsel zu einer benutzerdefinierten Basis-URL, die auf `http://localhost:11434/v1` zeigt. Wer das vergisst, riskiert, dass das Plugin Notizen still an OpenAI sendet — genau der Fehlermodus, von dem Sie weggewandert sind. Mit einem Paketmitschnitt verifizieren.',
          '**Plugin-Unterstützung auf Mobile erwarten.** Weder Logseq Mobile noch Joplin Mobile führt 2026 Plugins aus. Wenn Sie annehmen, dass KI überall funktioniert, wo Ihre Notizen sind, stoßen Sie an die Wand, sobald Sie das erste Mal im Zug zusammenfassen wollen. Planen Sie ab Tag eins für Erfassung am Mobilgerät, Verarbeitung am Desktop.',
          '**Das Plugin von einer anderen Maschine aus auf `http://localhost:11434/v1` zeigen.** Localhost ist pro Maschine. Wenn Sie Ollama auf einem Desktop und Logseq auf einem Laptop betreiben, brauchen Sie die LAN-IP des Desktops (`http://192.168.1.20:11434/v1`) plus Ollama gebunden an `0.0.0.0:11434`.',
          '**Die Joplin-Jarvis-Embedding-Datenbank auf einem kostenlosen WebDAV-Tier mit kleinem Kontingent synchronisieren.** Embedding-Datenbanken wachsen um ~150–250 MB pro 5.000 Notizen. Kostenlose Tarife (Dropbox 2 GB) erreichen das Limit bei Notizbuch-Skala schnell. Planen Sie für selbstgehosteten Joplin Server oder einen kostenpflichtigen Tarif, wenn Notizbücher ~5.000 Notizen überschreiten.',
          '**Keine einmalige Audit-Paketmitschnitt-Aufnahme durchführen.** Beide Plugins sind Open Source und korrekt konstruiert, aber der einzige definitive Beweis, dass Ihr Stack rein lokal ist, besteht darin, Wireshark / Little Snitch / Äquivalent während der KI-Nutzung laufen zu lassen und null ausgehenden Verkehr zu verifizieren. Tun Sie das einmal nach der Einrichtung, dokumentieren Sie das Ergebnis, gehen Sie weiter.',
          '**Versuchen, Logseq + logseq-copilot für Embedding-gestützten Abruf zu verwenden.** logseq-copilot hat 2026 keinen graphweiten Embedding-Index. Wenn Sie „frag meinen ganzen Graph" benötigen, wechseln Sie zu Joplin + Jarvis oder verwenden Sie Obsidian + Smart Connections. Logseq glänzt bei Outliner-nativer KI, nicht bei semantischer Suche.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Logseq — [logseq.com](https://logseq.com) und [github.com/logseq/logseq](https://github.com/logseq/logseq) (Open-Source-Outliner; AGPL 3.0).',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot) (Community-Plugin für Logseq; keine Lizenz angegeben).',
          'Joplin — [joplinapp.org](https://joplinapp.org) und [github.com/laurent22/joplin](https://github.com/laurent22/joplin) (Open-Source-Notizbuch; AGPL 3.0).',
          'Jarvis (Joplin) — [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) (Open-Source-Joplin-Plugin; AGPL 3.0).',
          'Ollama — [ollama.com](https://ollama.com) und [github.com/ollama/ollama](https://github.com/ollama/ollama) (lokale LLM-Laufzeitumgebung; MIT).',
          'Notion AI Sicherheitspraktiken (Anbieter, Training, Aufbewahrung) — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices) (Anbieter-Dokumentation für den Vergleichskontext).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann Logseq Notion für KI-Nutzer ersetzen?',
            a: 'Ja, für Prosa-Seiten und Tagesjournal-Workflows. Installieren Sie logseq-copilot, richten Sie es auf Ollama, und Sie haben Chat, Zusammenfassung und vorlagenbasierte Generierung innerhalb von Logseq — ohne dass Daten Ihren Rechner verlassen. Die Lücke sind strukturierte Datenbanken: Notions Datenbankansichten (Projekt-Tracker, CRMs) haben kein sauberes Logseq-Pendant. Prosa-lastige Nutzer ersetzen Notion vollständig; datenbank-lastige Nutzer akzeptieren entweder manuelle Restrukturierung oder behalten spezifische Datenbanken in Notion (ohne KI), während sie Prosa zu Logseq verschieben.',
          },
          {
            q: 'Unterstützt Joplin lokale KI-Plugins?',
            a: 'Ja. Das empfohlene Plugin 2026 ist Jarvis, das Chat, Zusammenfassung und Embedding-gestützte semantische Suche über das Notizbuch hinweg bietet. Konfigurieren Sie Jarvis auf Ollama unter `http://localhost:11434/v1` für Chat und `http://localhost:11434/v1` mit `nomic-embed-text` für Embeddings. Andere Ollama-fähige Joplin-Plugins existieren, aber Jarvis wird am aktivsten gepflegt und ist am funktionsreichsten.',
          },
          {
            q: 'Welches hat die bessere Synchronisierung ohne Cloud — Logseq oder Joplin?',
            a: 'Joplin hat die breitere und ausgereiftere Cloud-freie Synchronisierungs-Story. Joplin unterstützt selbstgehosteten Joplin Server, WebDAV, Nextcloud sowie erstklassiges E2EE über jedem Backend. Logseq bietet eingebaute Git-Synchronisierung (hervorragend für Entwickler) und arbeitet mit Syncthing oder iCloud Drive, hat aber kein selbstgehostetes Pendant zu Joplin Server. Für Teams, die auditierbare On-Premises-Synchronisierung wollen, ist Joplin Server der bessere Pfad; für Entwickler, die Git-verfolgte Historie wollen, ist Logseqs Git-Synchronisierung der bessere Pfad.',
          },
          {
            q: 'Kann ich von Notion zu Logseq mit erhaltenen KI-Funktionen migrieren?',
            a: 'Die Migration verschiebt Inhalte, nicht das Notion-AI-Abonnement. Aus Notion als Markdown exportieren, in Logseq importieren, dann logseq-copilot installieren und mit Ollama konfigurieren — die KI-Schicht wird lokal neu aufgebaut. Logseq erhält Notions Block-Verschachtelung besser als Joplin, weil beide Tools listen-eingerückte Blöcke als Primitiv verwenden. Notion-AI-Funktionen (Auto-Fill, Smart Properties auf Datenbanken) haben keine direkten Logseq-Pendants — diese Workflows müssen mit logseq-copilot-Prompts oder Skripten neu aufgebaut werden.',
          },
          {
            q: 'Funktioniert Logseq vollständig offline?',
            a: 'Ja. Logseq ist eine lokale Desktop-App ohne erforderliche Cloud-Komponente. Der Graph ist ein Ordner aus Markdown-Dateien; die App liest und schreibt sie lokal. Netzwerkzugang wird nur für die Synchronisierung mit einem Remote benötigt (Git Push, Syncthing-Peer-Discovery, Logseq Sync) und für die Ausführung von logseq-copilot gegen einen Cloud-LLM-Anbieter — letzteres ist optional. Mit Ollama als LLM-Anbieter läuft der gesamte Stack offline.',
          },
          {
            q: 'Sind Joplin-KI-Plugins so ausgereift wie die von Obsidian?',
            a: 'Obsidian hat mehr KI-Plugins und mehr gleichzeitige Pflegende. Joplin hat weniger Plugins, aber Jarvis ist funktionsreich und wird aktiv gepflegt — es deckt Chat, Zusammenfassung und Embedding-gestützten Abruf in einem einzigen Plugin ab. Für die meisten Nutzer entspricht Jarvis der Kombination aus Obsidian Copilot + Smart Connections auf Joplins reinen Markdown-Notizbüchern oder übertrifft sie sogar; für Power-User, die Plugin-Vielfalt suchen (Vorlagen-Engines, Charakter-Chat, MOC-Generatoren), bietet Obsidian weiterhin mehr Optionen.',
          },
          {
            q: 'Welches eignet sich besser zum Tagesjournaling mit KI — Logseq oder Joplin?',
            a: 'Logseq. Das Tagesjournal ist ein eingebautes Primitiv in Logseq — jeder Tag erhält automatisch eine Journalseite, Blöcke werden erstklassig, und logseq-copilot-Ausgabe wird zu verschachtelten Blöcken unter dem Prompt. Tagesjournal-KI-Workflows (Tagesabschluss-Zusammenfassung, Wochenrückblick, Stimmungs-Tagging) wirken nativ. Joplin kann das mit Notizbüchern-pro-Monat und Jarvis-Prompts replizieren, aber die Reibung ist höher.',
          },
          {
            q: 'Kann ich denselben Vault auf mehreren Geräten nutzen?',
            a: 'Ja — beide Tools unterstützen Mehrgeräte-Nutzung über ihre Synchronisierungsschicht. Logseq: Git, Syncthing, iCloud Drive oder Logseq Sync. Joplin: Joplin Cloud, selbstgehosteter Joplin Server, WebDAV, Nextcloud, Dropbox oder OneDrive. Einschränkung: KI-Plugins laufen nur am Desktop. Der Vault-Inhalt wird auf Mobile synchronisiert, aber logseq-copilot und Jarvis laufen dort nicht. Planen Sie für Desktop-KI, Mobile-Erfassung.',
          },
          {
            q: 'Funktionieren KI-Plugins mit Joplin Mobile oder Logseq Mobile?',
            a: 'Nein — keines der Tools unterstützt 2026 Plugins auf Mobile. Logseq Mobile und Joplin Mobile sind Lese-/Schreibflächen für den synchronisierten Vault, aber die Plugin-Laufzeitumgebung (Node.js / Electron) existiert in den mobilen Apps nicht. KI-Funktionen (logseq-copilot, Jarvis) laufen nur am Desktop. Wenn mobile KI wichtig ist, sind die Alternativen Obsidian Mobile + LAN-Ollama oder Erfassung am Mobilgerät + Verarbeitung am Desktop.',
          },
          {
            q: 'Ist Open-Source-lokale-KI-Integration sicherer als Notion AI?',
            a: 'Die Architektur unterscheidet sich. Notion AI sendet Notizinhalte per Design an Drittanbieter von KI-Modellen; Notion gibt an, dass weder Notion noch seine Anbieter standardmäßig mit Kundendaten trainieren und dass Enterprise keine Datenspeicherung (Zero Data Retention) bietet. Logseq + logseq-copilot + Ollama und Joplin + Jarvis + Ollama senden nichts an Dritte, sofern Sie nicht ausdrücklich einen Cloud-LLM-Anbieter konfigurieren. Für DSGVO-pflichtige EU-Daten, Gesundheitswesen, Recht und Journalismus ist dieser Unterschied relevant: Lokale Stacks haben keinen Auftragsverarbeiter, keine internationale Übermittlung und keinen Unterauftragsverarbeiter für die KI-Schicht. Die Auditierbarkeit ist ebenfalls einfacher — eine einmalige Paketmitschnitt-Aufnahme zeigt, ob während der KI-Nutzung ausgehender Verkehr stattfindet.',
          },
          {
            q: 'Unterstützt Logseq RAG oder funktioniert es als lokale Wissensdatenbank?',
            a: 'Nicht von Haus aus in 2026. Logseq hat keinen vault-weiten Embedding-Index, sodass logseq-copilot keine Retrieval-Augmented Generation (RAG) — semantische Suche über den gesamten Graph — leisten kann. Die KI stützt sich auf explizite Backlinks und die aktive Seite oder ausgewählte Blöcke als Kontext, nicht auf Embeddings. Wer eine durchsuchbare lokale Wissensdatenbank mit RAG benötigt, nutzt Joplin + Jarvis, das jede Notiz mit nomic-embed-text oder mxbai-embed-large einbettet und die relevanten Abschnitte für den Chat abruft. Logseq bleibt die stärkere Wahl für Outliner-native KI (Chat-Blöcke, Tagesjournal-Zusammenfassung) — nur nicht für graphweite semantische Q&A.',
          },
          {
            q: 'Muss ich bei der Verwendung von Logseq + logseq-copilot oder Joplin + Jarvis die DSGVO beachten?',
            a: 'Ja, aber die Compliance-Last wird durch die lokale Architektur deutlich reduziert. Da Notizinhalte den Rechner des Verantwortlichen niemals verlassen, entfallen DSGVO-Artikel 28 (Auftragsverarbeitungsverträge) und Artikel 44 (internationale Übermittlungen) für die KI-Schicht — es gibt schlicht keinen Auftragsverarbeiter und keine Übermittlung in ein Drittland. Im Vergleich zu Notion AI, das einen AVV mit Notion samt Prüfung dessen KI-Unterauftragsverarbeiter und gegebenenfalls Standardvertragsklauseln erfordert, vereinfacht sich das DSGVO-Verzeichnis von Verarbeitungstätigkeiten erheblich. Für die DACH-Region erfüllen lokale Stacks die BSI-IT-Grundschutz-Anforderungen an die „eigene IT" einfacher als Cloud-KI-Outsourcing-Bausteine. Halten Sie weiterhin Datenschutz-Folgenabschätzungen (Artikel 35) für sensible Notizinhalte vor, wo erforderlich.',
          },
          {
            q: 'Sind Logseq und Joplin für den deutschen Mittelstand geeignet?',
            a: 'Ja, beide eignen sich gut für den deutschen Mittelstand und österreichische / Schweizer KMU mit ähnlichen Anforderungen. Mittelständische Unternehmen profitieren von drei Aspekten: Erstens senken die AGPL-3.0-Lizenzen Beschaffungsbarrieren (keine Lizenzkosten, keine Vendor-Lock-in-Risiken), zweitens vereinfachen lokale KI-Plugins die IT-Grundschutz-Anforderungen für IT-Sicherheitsverantwortliche (kein externes Cloud-Outsourcing zu prüfen), drittens lässt sich der selbstgehostete Joplin Server in vorhandene NAS-, VPS- oder On-Premises-Infrastruktur integrieren — typisch für mittelständische IT-Landschaften. Für regulierte Branchen (Steuerberater, Rechtsanwälte, Arztpraxen, Berater mit Mandantengeheimnissen) ist die Kombination lokale Verarbeitung + selbstgehostete Synchronisierung ein gangbarer Weg, der gegenüber Wirtschaftsprüfern und Datenschutzbeauftragten einfacher zu vertreten ist als SaaS-KI mit Drittland-Übermittlung.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Obsidian + lokales LLM: 5 Plugins, die Ihren Vault in ein zweites Gehirn verwandeln (2026)](/de/power-local-llm/local-llm-with-obsidian-2026) — Schwester-Artikel für Obsidian-Nutzer; die Power-User-Alternative, gegen die diese Leser typischerweise abwägen.',
          '[Lokale-LLM-Persönliche-Wissensbasis 2026](/de/power-local-llm/local-llm-personal-knowledge-base-2026) — breitere PKB-Architektur, in die Logseq und Joplin einspeisen; behandelt die RAG-Schicht, Erfassungs-Pipelines und 10K+-Item-Workflows.',
          '[Grammarly und Notion AI durch ein lokales LLM ersetzen (2026)](/de/power-local-llm/replace-grammarly-notion-ai-with-local) — angrenzender SaaS-Ersatz-Leitfaden, fokussiert speziell auf den Notion-AI-Ausstieg.',
          '[Zapier durch lokale KI-Agenten ersetzen: 5 Workflows, die /Monat sparen (2026)](/de/power-local-llm/replace-zapier-with-local-ai-agents) — angrenzender Produktivitäts-Stack-Ersatz für Leser, die SaaS-Abhängigkeiten konsolidieren.',
          '[Khoj Test 2026: Selbst gehostetes KI-Zweitgehirn](/de/power-local-llm/khoj-ai-second-brain-review) — ein AGPL-lizenziertes KI-Zweitgehirn mit nativer Obsidian- und Notion-Synchronisierung, eine Alternative, die sich mit einem Logseq/Joplin-Setup zu vergleichen lohnt.',
          '[Beste lokale LLMs in 2026](/de/local-llms/best-local-llms-2026) — Modell-Autorität für die Auswahl der Chat- und Embedding-Modelle hinter logseq-copilot und Jarvis.',
          '[Lokale-LLM-Software-Verzeichnis 2026](/de/directory) — Verzeichnis-Einträge für Logseq, Joplin, Ollama, logseq-copilot und Jarvis mit Lizenzen und Links.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-fr.webp',
    title: 'Logseq et Joplin avec LLM locaux : notes intelligentes sans synchronisation cloud (2026)',
    seoTitle: 'Logseq + Ollama : LLM local, RAG et Joplin (2026)',
    intro:
      '[Logseq](https://logseq.com) et [Joplin](https://joplinapp.org) sont les deux applications de prise de notes open source qui se combinent proprement avec un LLM local en 2026 sans jamais nécessiter d\'aller-retour cloud. Logseq exécute le plugin logseq-copilot contre [Ollama](https://ollama.com) pour un chat natif outliner et de l\'IA dans le journal quotidien ; Joplin exécute le plugin Jarvis contre Ollama pour un chat conscient des notes, des résumés et une recherche basée sur les embeddings — l\'option la plus proche d\'une véritable base de connaissances locale avec RAG. Les deux sont plus respectueux du RGPD que Notion AI par architecture par défaut — Notion envoie le contenu des pages à des fournisseurs de modèles tiers ; Logseq et Joplin n\'envoient rien sauf si vous le configurez ainsi. Le hic en 2026 est mobile : ni Logseq ni Joplin ne prennent en charge les plugins sur iOS ou Android, donc les fonctionnalités IA s\'exécutent uniquement sur ordinateur de bureau. Ce guide classe les deux outils selon la configuration avec Ollama, la prise en charge du RAG/des embeddings, les chemins de synchronisation sans cloud (y compris iOS), la compatibilité mobile, la comparaison avec Obsidian et le chemin de migration depuis Notion.',
    metaDescription:
      'Logseq + Ollama en LLM local : plugin logseq-copilot, limites RAG face à Joplin + Jarvis, synchronisation sans cloud et comparaison avec Obsidian. 2026.',
    twitterDescription:
      'Notes open source + IA locale sans cloud : Logseq (Ollama, sans RAG) vs Joplin + Jarvis (base de connaissances RAG). Synchronisation, lacune mobile, migration Notion. 2026.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ Go de mémoire unifiée)',
      'PC avec RTX 3060 12 Go ou RTX 4060 8 Go',
      'PC avec 16 Go de RAM (repli CPU uniquement)',
    ],
    audience:
      'Utilisateurs de notes open source, travailleurs du savoir soucieux de la vie privée, professionnels UE/DACH soumis au RGPD, transfuges de Notion AI et journaliers quotidiens souhaitant des fonctionnalités IA sans envoyer leurs notes à OpenAI ou Anthropic.',
    readTime: '14 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin LLM local plugin',
    targetKeywords: [
      'logseq llm local',
      'joplin ia locale',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq intégration ollama',
      'logseq base de connaissances locale',
      'notes open source ia confidentialité',
      'alternative notion ai rgpd',
    ],
    leadAnswerBlock:
      '**Pour la plupart des lecteurs en 2026, Logseq + logseq-copilot ou Joplin + Jarvis associés à Ollama est la bonne alternative privée à Notion AI.** Choisissez Logseq si vous vivez dans un workflow journal quotidien + outliner ; choisissez Joplin si vous voulez des notes Markdown pures avec une synchronisation chiffrée de bout en bout. Les deux se connectent à Ollama sur `http://localhost:11434/v1`, les deux prennent en charge le chat-avec-note-courante en standard, et les deux sont open source sous des licences permissives (Logseq AGPL 3.0, Joplin AGPL 3.0 — même famille). Si vous avez besoin d\'une base de connaissances locale avec RAG (génération augmentée par récupération) sur tout votre carnet, choisissez Joplin + Jarvis : Logseq n\'a pas d\'index d\'embeddings à l\'échelle du vault en 2026, ce n\'est donc pas une base de connaissances RAG par défaut. Aucun n\'envoie de contenu de note vers le cloud sauf si vous configurez explicitement un fournisseur cloud dans le plugin. La limite stricte en 2026 : ni l\'un ni l\'autre ne prend en charge les plugins sur iOS ou Android — les fonctionnalités IA sont exclusivement sur ordinateur de bureau ; le mobile devient une surface de capture manuelle que vous traitez avec l\'IA de retour sur ordinateur. Pour la migration depuis Notion AI, Logseq a le chemin d\'import le plus propre via l\'export Markdown natif de Notion ; l\'import Notion de Joplin est fonctionnel mais perd la structure au niveau des blocs.',
    quickAnswerTop: {
      fr: {
        question: 'Quelle combinaison de plugins Logseq ou Joplin convient le mieux à un LLM local privé en 2026 ?',
        answer:
          'Logseq + logseq-copilot ou Joplin + plugin Jarvis, tous deux pointés vers Ollama sur `http://localhost:11434/v1`. logseq-copilot ajoute des blocs de chat et des commandes slash dans Logseq ; Jarvis ajoute chat, résumé et Q&R basée sur les embeddings dans Joplin. Les deux sont des plugins open source sous AGPL, les deux sont locaux par défaut, et les deux prennent en charge Ollama nativement. Le modèle de chat recommandé en 2026 est Llama 3.2 3B (par défaut) ou Phi-4 Mini pour les systèmes à 8 Go de RAM. Pour la recherche basée sur les embeddings (Joplin Jarvis uniquement — Logseq n\'expose actuellement aucun plugin d\'embedding à l\'échelle du graphe en 2026), utilisez nomic-embed-text ou mxbai-embed-large. Prise en charge des plugins mobiles : indisponible sur les deux outils en 2026 — les fonctionnalités IA s\'exécutent uniquement sur ordinateur de bureau.',
        bullets: [
          'Logseq + logseq-copilot — blocs de chat par commande slash dans l\'outliner. Idéal pour les workflows journal quotidien et graphe.',
          'Joplin + plugin Jarvis — barre latérale de chat, résumé, recherche sémantique basée sur les embeddings. Idéal pour les notes Markdown pures avec sync robuste.',
          'Les deux plugins pointent vers Ollama via `http://localhost:11434/v1` — aucun appel cloud par défaut.',
          'Sync Logseq sans cloud : Git (intégré) ou sync de fichiers locale via Syncthing/iCloud Drive. Sync Joplin : Joplin Cloud chiffré de bout en bout, Joplin Server auto-hébergé, ou Nextcloud / WebDAV / Dropbox / OneDrive avec E2EE.',
          'Lacune des plugins mobiles (2026) : ni Logseq Mobile ni Joplin Mobile ne prend en charge les plugins. Les fonctionnalités IA sont uniquement sur bureau — le mobile pour la capture, le bureau pour le traitement.',
          'Migration Notion AI : Logseq a le chemin d\'import Markdown le plus propre ; Joplin perd la structure au niveau des blocs mais préserve le contenu. Les deux cessent immédiatement d\'envoyer le contenu des pages aux fournisseurs d\'IA de Notion dès le passage.',
          'Modèles Ollama recommandés : chat — Llama 3.2 3B ou Phi-4 Mini ; embeddings (Joplin Jarvis uniquement) — nomic-embed-text ou mxbai-embed-large.',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Aperçu rapide', anchor: '#quick-facts' },
      { label: 'Logseq ou Joplin : lequel choisir ?', anchor: '#which-tool' },
      { label: 'Tableau comparatif des outils', anchor: '#comparison-table' },
      { label: 'Plugins IA Logseq avec Ollama', anchor: '#logseq-ai' },
      { label: 'Plugins IA Joplin avec Ollama', anchor: '#joplin-ai' },
      { label: 'Le dossier confidentialité contre Notion AI', anchor: '#vs-notion' },
      { label: 'Sync sans cloud : Git, Syncthing, Joplin Server', anchor: '#sync' },
      { label: 'Lacune des plugins mobiles : ce qui marche et ce qui ne marche pas', anchor: '#mobile' },
      { label: 'RGPD et résidence des données UE', anchor: '#gdpr' },
      { label: 'Migrer de Notion AI vers Logseq ou Joplin', anchor: '#notion-migration' },
      { label: 'Workflows types : journal quotidien, notes de réunion, recherche', anchor: '#workflows' },
      { label: 'Erreurs fréquentes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot est la combinaison recommandée pour les utilisateurs outliner / journal quotidien.** logseq-copilot ajoute des blocs de chat et des commandes slash dans Logseq, configuré contre Ollama sur `http://localhost:11434/v1`. Idéal pour les utilisateurs qui vivent déjà dans le modèle de page journal quotidien de Logseq.',
          '**Joplin + Jarvis est la combinaison recommandée pour les utilisateurs de notes Markdown pures.** Jarvis ajoute une barre latérale de chat, des commandes de résumé et une recherche sémantique basée sur les embeddings sur l\'ensemble du carnet. Idéal pour les utilisateurs qui veulent un carnet façon Notion avec une synchronisation chiffrée de bout en bout robuste.',
          '**Les deux outils sont open source sous AGPL 3.0** — la licence est permissive pour usage personnel et commercial ; la seule contrainte est la divulgation des sources si vous les modifiez et les hébergez publiquement.',
          '**La posture de confidentialité bat Notion AI par architecture.** Notion AI envoie le contenu des pages à des fournisseurs de modèles tiers par conception ; Logseq et Joplin n\'envoient rien sauf si vous configurez explicitement un fournisseur cloud. Cette distinction est significative pour la santé, le droit, le journalisme et tout contexte régulé par le RGPD.',
          '**La lacune des plugins mobiles est la plus grande contrainte en 2026.** Ni Logseq Mobile ni Joplin Mobile ne prend en charge les plugins. Les fonctionnalités IA s\'exécutent uniquement sur bureau — le mobile devient une surface de capture (écrire des notes), et le traitement (résumé, chat, recherche) se fait plus tard sur bureau.',
          '**La sync sans cloud est simple, mais chaque outil prend une approche différente.** Logseq dispose d\'une sync Git intégrée et fonctionne proprement avec Syncthing ou iCloud Drive. Joplin propose Joplin Cloud chiffré de bout en bout, Joplin Server auto-hébergé, ou tout backend WebDAV / Nextcloud / Dropbox / OneDrive avec couche E2EE. Cela vaut pour les graphes en fichiers Markdown, désormais maintenus à part sous le nom Logseq OG ; depuis la version 2.0, Logseq stocke les graphes dans une base de données, vérifiez donc la synchronisation et les plugins de votre version.',
          '**La migration depuis Notion AI est un aller simple que les deux outils gèrent.** Logseq importe l\'export Markdown de Notion avec une meilleure fidélité au niveau des blocs ; Joplin importe le contenu mais aplatit les blocs imbriqués. Une fois migré, aucune note ne quitte votre machine sauf si vous le décidez.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Aperçu rapide',
        items: [
          '**Outils traités :** Logseq (outliner, journal quotidien en premier) et Joplin (carnet Markdown pur). [Obsidian](https://obsidian.md) est mentionné pour le contexte — son guide dédié est lié à la fin.',
          '**Plugins IA principaux :** logseq-copilot pour Logseq ; Jarvis (et plugins Ollama-compatibles similaires) pour Joplin.',
          '**Backend LLM :** Ollama (recommandé) sur `http://localhost:11434/v1`, ou tout endpoint local compatible OpenAI ([LM Studio](https://lmstudio.ai), llama.cpp server, vLLM).',
          '**Modèles de chat recommandés :** Llama 3.2 3B, Phi-4 Mini, Gemma 3 4B (systèmes 16 Go de RAM) ; Qwen3 1.7B (8 Go de RAM).',
          '**Modèles d\'embedding recommandés (Joplin Jarvis uniquement) :** nomic-embed-text (768-dim, rapide), mxbai-embed-large (1024-dim, plus précis).',
          '**Licences :** Logseq AGPL 3.0 ; Joplin AGPL 3.0 ; logseq-copilot n’indique aucune licence (plugin communautaire de jarodise, dernière mise à jour le 10 janvier 2025) ; Jarvis (Joplin) AGPL 3.0.',
          '**Chemins de sync :** Logseq — Git intégré, Syncthing, iCloud Drive, Logseq Sync (payant). Joplin — Joplin Cloud (payant, E2EE), Joplin Server auto-hébergé, WebDAV, Nextcloud, Dropbox, OneDrive (tous prennent en charge E2EE).',
          '**Plugins mobiles :** non pris en charge sur l\'un ou l\'autre des outils en 2026 — IA uniquement sur bureau.',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq ou Joplin : lequel choisir ?',
        content:
          '**Choisissez Logseq si votre workflow de notes est journal quotidien d\'abord ou en forme de graphe ; choisissez Joplin si vos notes sont des documents Markdown purs avec de forts besoins de sync.** Les deux outils ont des modèles mentaux différents — Logseq est un outliner avec des liens bidirectionnels et un journal quotidien comme surface de capture par défaut ; Joplin est un carnet de fichiers Markdown avec tags, recherche et sync chiffrée de bout en bout. L\'écosystème de plugins IA en 2026 reflète cela : logseq-copilot s\'intègre dans les blocs outliner ; Jarvis s\'intègre dans la barre latérale Joplin.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot convient aux workflows outliner / journal quotidien ; Joplin + Jarvis convient aux workflows de carnet Markdown pur avec sync chiffrée de bout en bout robuste.',
          },
          {
            type: 'plain-terms',
            text: 'Les deux outils sont des alternatives privées à Notion AI. Le choix dépend surtout de la façon dont vous écrivez les notes. Logseq traite les notes comme des puces imbriquées et vous donne une page de journal quotidien automatiquement — bon pour penser à voix haute, capturer avec horodatage et croiser les références en mode graphe. Joplin traite les notes comme des documents Markdown complets dans des carnets — bon pour l\'écriture longue, la documentation structurée et les appareils ayant besoin de sync chiffrée. Les deux fonctionnent avec un LLM local via Ollama, les deux sont open source, et les deux arrêtent d\'envoyer des données à des tiers dès que vous quittez Notion.',
          },
        ],
        decisionBlock: {
          title: 'Décision : Logseq ou Joplin ?',
          localIf: [
            'Vous écrivez un journal quotidien et voulez que l\'IA résume / regroupe / lie les jours → Logseq + logseq-copilot',
            'Vous voulez des backlinks en graphe et des blocs outliner avec chat en ligne → Logseq + logseq-copilot',
            'Vous écrivez des notes Markdown longues (recherche, documentation, brouillons) → Joplin + Jarvis',
            'Vous avez besoin de sync chiffrée de bout en bout entre appareils → Joplin (meilleure histoire E2EE)',
            'Vous voulez une recherche sémantique basée sur les embeddings sur tout le carnet → Joplin + Jarvis (Logseq n\'a pas d\'équivalent en 2026)',
            'Vous migrez depuis Notion et voulez la meilleure fidélité au niveau des blocs → Logseq',
          ],
          cloudIf: [
            'Vous avez besoin de fonctionnalités IA sur iOS ou Android (pas seulement la capture) → aucun des outils ne prend en charge les plugins sur mobile en 2026 ; envisagez Obsidian Mobile + Ollama LAN avec Tailscale',
            'Vous avez besoin de collaboration multi-utilisateurs en temps réel sur le même vault → Logseq comme Joplin sont mono-utilisateur par conception ; l\'édition collaborative n\'est pas dans leur modèle',
            'Vous avez besoin de la qualité GPT-5.5 sur chaque réponse de chat → équivalents cloud (la pile locale atteint ~70 % des capacités)',
          ],
          quick: [
            'Journal quotidien + outliner : Logseq + logseq-copilot',
            'Carnet Markdown pur + sync E2EE : Joplin + Jarvis',
            'Fonctionnalités IA mobiles : non réalisable en 2026 — capture sur mobile, traitement sur bureau',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Un schéma courant consiste à exécuter les deux : Logseq pour le journal quotidien et la capture rapide (tout horodaté), Joplin pour les notes de référence durables (longues, étiquetées, sync chiffrée). Les deux outils ne partagent pas de base de données, mais aucun n\'est lourd — exécuter les deux ajoute environ 200–400 Mo de RAM combinés. Utilisez Logseq pour « penser » et Joplin pour « savoir », avec le LLM local disponible dans les deux.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tableau comparatif des outils',
        content:
          '**Les quatre axes qui comptent le plus : profondeur des plugins IA, sync sans cloud, prise en charge des plugins mobiles et workflow le mieux adapté.** Obsidian est inclus comme référence — les lecteurs comparant les trois devraient également lire le guide Obsidian dédié lié à la fin.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq mène sur l\'IA native outliner et la sync Git ; Joplin mène sur la sync chiffrée de bout en bout et la recherche basée sur les embeddings ; Obsidian mène sur l\'étendue des plugins au prix de la sync payante et d\'une licence non OSI.',
          },
        ],
        columns: ['Outil', 'Plugins IA', 'Sync (sans cloud)', 'Mobile', 'Idéal pour'],
        rows: [
          { 'Outil': '[Logseq](https://logseq.com)', 'Plugins IA': 'logseq-copilot (blocs de chat, commandes slash), variantes du plugin GPT-3', 'Sync (sans cloud)': 'Git intégré, Syncthing, iCloud Drive, Logseq Sync (payant E2EE)', 'Mobile': 'App mobile disponible ; plugins non pris en charge sur mobile (2026)', 'Idéal pour': 'Workflow journal quotidien + outliner' },
          { 'Outil': '[Joplin](https://joplinapp.org)', 'Plugins IA': 'Jarvis (chat, résumé, Q&R basée sur les embeddings), intégrations [Ollama](https://ollama.com)-compatibles', 'Sync (sans cloud)': 'Joplin Cloud (payant E2EE), Joplin Server auto-hébergé, WebDAV, Nextcloud, Dropbox, OneDrive (tous compatibles E2EE)', 'Mobile': 'App mobile disponible ; plugins non pris en charge sur mobile (2026)', 'Idéal pour': 'Carnet Markdown + sync E2EE' },
          { 'Outil': '[Obsidian](https://obsidian.md) (référence)', 'Plugins IA': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot', 'Sync (sans cloud)': 'Git, Syncthing, iCloud Drive, Obsidian Sync (payant E2EE)', 'Mobile': 'L\'app mobile prend en charge la plupart des plugins ; accès LAN à Ollama requis', 'Idéal pour': 'Power-users avec plugins payants / sync payante' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot vs Joplin + Jarvis : seul Joplin propose une recherche sémantique par embeddings (nomic-embed-text, mxbai-embed-large) ; aucun des deux ne prend en charge les plugins IA mobiles en 2026.',
        callouts: [
          {
            type: 'tip',
            text: 'La colonne « Mobile » est le plus grand différenciateur de 2026. Obsidian Mobile exécute la plupart des plugins (y compris Smart Connections et Copilot) lorsque Ollama est joignable sur le LAN ou via Tailscale. Logseq Mobile et Joplin Mobile n\'exécutent aucun plugin — les fonctionnalités IA sont strictement sur bureau. Si l\'IA mobile compte, planifiez une capture-sur-mobile + traitement-sur-bureau, ou regardez Obsidian Mobile.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Plugins IA Logseq avec Ollama',
        content:
          '**Le plugin IA Logseq recommandé en 2026 est logseq-copilot — même auteur que Copilot for Obsidian, configuré pour pointer vers Ollama.** Il ajoute des blocs de chat (commande slash `/copilot`), de la réécriture en ligne et des prompts conscients du journal directement dans l\'outliner de Logseq. Logseq n\'a actuellement pas d\'équivalent à Smart Connections (index d\'embeddings à l\'échelle du vault), donc le lien sémantique à travers le graphe n\'est pas encore un problème résolu en 2026.',
        items: [
          '**Ce qu\'il fait :** blocs de chat via commandes slash, génération de contenu en ligne, prompts conscients du journal qui tirent la page active ou les blocs sélectionnés comme contexte.',
          '**Installation :** Paramètres → Plugins → Marketplace → rechercher « logseq-copilot » → Installer + Activer. Auteur : jarodise. Aucune mise à jour depuis le 10 janvier 2025.',
          '**Configuration pour Ollama :** Paramètres → logseq-copilot → API Provider → « Custom OpenAI » ou « Ollama » → URL de base API `http://localhost:11434/v1` → modèle `llama3.2:3b` (ou tout nom de modèle Ollama).',
          '**Commandes slash :** tapez `/copilot` dans n\'importe quel bloc pour démarrer un chat. La sortie apparaît comme blocs imbriqués sous le prompt — natif outliner, donc les réponses deviennent du contenu de plan de première classe.',
          '**Prompts basés sur la sélection :** sélectionner des blocs → exécuter un modèle de prompt personnalisé (« Résume ces points en trois puces ») → résultat ajouté sous la sélection.',
          '**Intégration journal quotidien :** pointer un modèle vers la page de journal quotidien → résumé de fin de journée, questions de revue hebdomadaire ou expansion des backlinks deviennent des actions à une touche.',
          '**Logseq est-il une base de connaissances locale basée sur le RAG ? Non, pas par défaut.** Il n\'y a pas d\'index d\'embeddings à l\'échelle du graphe en 2026. Les backlinks Logseq restent explicites ; la découverte sémantique (façon RAG) entre pages n\'est pas encore prise en charge par aucun plugin Logseq open source. Pour une base de connaissances locale avec RAG, utilisez plutôt Joplin + Jarvis.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La sortie de logseq-copilot n\'est que des blocs — le même primitif que tout le reste dans Logseq. C\'est l\'avantage clé sur Obsidian : les réponses IA ne sont pas du texte flottant en barre latérale ; ce sont des nœuds de graphe que vous pouvez backlinker, étiqueter, interroger et rééditer. Utilisez intensivement `/copilot` pour la capture, puis refactorisez les blocs de réponse comme n\'importe quelle autre note.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Plugins IA Joplin avec Ollama',
        content:
          '**Le plugin IA Joplin recommandé en 2026 est Jarvis — il fournit chat, résumé et recherche sémantique basée sur les embeddings sur tout le carnet, le tout configurable pour utiliser Ollama.** Jarvis est l\'équivalent Joplin le plus proche de Smart Connections + Copilot for Obsidian combinés : un plugin, une configuration, deux jobs.',
        items: [
          '**Ce qu\'il fait :** barre latérale de chat, commande « Ask Jarvis » sur tout le carnet (récupération basée sur les embeddings), résumé de la note sélectionnée, génération de notes à partir de prompts, prompts personnalisés sur sélections.',
          '**Installation :** Outils → Options → Plugins → rechercher « Jarvis » → Installer + Activer. Auteur : Alon Bukai.',
          '**Configuration pour Ollama (chat) :** Options → Jarvis → Model Provider → « OpenAI » avec URL de base personnalisée → URL `http://localhost:11434/v1` → modèle `llama3.2:3b` → clé API toute chaîne non vide (Ollama l\'ignore).',
          '**Configuration pour Ollama (embeddings) :** Options → Jarvis → Notes Database → activer Database → Embedding Model → « OpenAI » avec URL de base personnalisée → URL `http://localhost:11434/v1` → modèle `nomic-embed-text`.',
          '**Indexation initiale :** Jarvis intègre chaque note dans la base de données lors de la première activation. Temps sur Mac M3 Pro avec nomic-embed-text : 1K notes ~3 min, 5K notes ~15 min, 10K notes ~35 min. La ré-intégration est incrémentale lors de l\'enregistrement.',
          '**Workflow « Ask Jarvis » :** Outils → Jarvis → Ask Jarvis → tapez une question → Jarvis récupère les notes pertinentes par similarité d\'embedding et envoie les chunks plus votre question au modèle de chat. Équivalent au QA de vault de Copilot for Obsidian.',
          '**Idéal pour :** utilisateurs qui veulent un seul plugin couvrant chat + récupération dans Joplin sans gérer deux plugins distincts.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis stocke sa base de données d\'embeddings à l\'intérieur de la base SQLite de Joplin. Le fichier de base de données croît de ~150–250 Mo par 5 000 notes intégrées avec nomic-embed-text. Si vous synchronisez le profil Joplin via Joplin Cloud ou WebDAV, la base d\'embeddings est incluse dans la sync — planifiez le coût de bande passante et de temps de sync. La base d\'embeddings elle-même est chiffrée en transit lorsque l\'E2EE de Joplin est utilisé.',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'Le dossier confidentialité contre Notion AI',
        content:
          '**Notion AI envoie le contenu des pages à des fournisseurs de modèles tiers par conception — c\'est l\'architecture, pas un choix de configuration.** Lorsque vous utilisez les fonctionnalités Notion AI sur une page, Notion envoie le contenu de la page au fournisseur de modèles qui traite la requête et renvoie la réponse via Notion. Notion indique que, par défaut, ni Notion ni ses fournisseurs d\'IA n\'utilisent les données des clients pour entraîner des modèles, et que, sur son offre Enterprise, la plupart des modèles offrent une rétention zéro des données (sur les autres offres, les fournisseurs conservent les données jusqu\'à 30 jours). Les données quittent néanmoins votre machine et relèvent des conditions de Notion et de ses fournisseurs, et non de votre système de fichiers local. Pour les utilisateurs en contexte régulé (santé, droit, conseil financier, journalisme, données UE couvertes par le RGPD), c\'est une différence structurelle qu\'aucun paramètre ne supprime.',
        items: [
          '**Architecture Notion AI :** les notes quittent votre machine pour être traitées par les fournisseurs de modèles qu\'utilise Notion (la liste actuelle figure sur la page des sous-traitants de Notion), selon les conditions de traitement des données de Notion — mais toujours en dehors de votre infrastructure.',
          '**Architecture Logseq + logseq-copilot :** Logseq s\'exécute en application locale, le plugin envoie les prompts à votre Ollama local, aucun contenu de note n\'atteint un tiers sauf si vous configurez explicitement un fournisseur cloud dans le plugin.',
          '**Architecture Joplin + Jarvis :** Joplin s\'exécute en application locale, Jarvis envoie les prompts à votre Ollama local, la génération d\'embeddings s\'exécute localement, aucun contenu de note n\'atteint un tiers sauf si vous configurez explicitement un fournisseur cloud dans Jarvis.',
          '**Résidence des données :** avec Logseq ou Joplin + Ollama, chaque octet de contenu de note reste sur votre machine. Avec Notion AI, le contenu des notes est envoyé aux serveurs de Notion et à ses fournisseurs de modèles ; consultez la liste des sous-traitants de Notion pour savoir où ils opèrent.',
          '**Piste d\'audit :** avec les LLM locaux, vous pouvez exécuter une capture de paquets (Wireshark, Little Snitch, etc.) une fois après installation et vérifier que les plugins ne font aucun appel sortant pendant l\'usage IA. Avec Notion AI, les appels sortants sont inhérents — il n\'y a rien à vérifier.',
          '**Risque sous-traitant :** Notion AI s\'appuie sur les fournisseurs de modèles listés sur la page des sous-traitants de Notion, chacun constituant une partie supplémentaire à examiner. Logseq et Joplin + Ollama n\'ont aucun sous-traitant pour la couche IA.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Notion AI envoie le contenu des notes au cloud de Notion et à ses fournisseurs de modèles à chaque requête ; Logseq + logseq-copilot et Joplin + Jarvis acheminent la même requête vers Ollama sur localhost:11434/v1, si bien que le contenu ne quitte jamais l\'appareil.',
        callouts: [
          {
            type: 'tip',
            text: 'Le test le plus clair de « mon app de notes est-elle réellement privée ? » est de déconnecter le réseau et d\'essayer les fonctionnalités IA. Logseq + logseq-copilot + Ollama : fonctionne entièrement hors ligne. Joplin + Jarvis + Ollama : fonctionne entièrement hors ligne. Notion AI : retourne une erreur. Faites ce test une fois après configuration pour confirmer que votre pile fait ce que vous pensez.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Sync sans cloud : Git, Syncthing, Joplin Server',
        content:
          '**Logseq comme Joplin disposent de plusieurs chemins de sync qui ne nécessitent jamais de confier le contenu des notes à un cloud tiers.** Le bon choix dépend de si vous voulez zéro configuration (sync payante), historique suivi par Git (compatible développeur) ou pair-à-pair (sans serveur).',
        items: [
          '**Logseq — sync Git intégrée :** Paramètres → Sync → activer auto-commit Git. Logseq commit le graphe vers un remote Git configuré selon un planning. Fonctionne avec GitHub / GitLab / Gitea auto-hébergé. Les commits Markdown purs rendent l\'historique lisible par les humains.',
          '**Logseq — Syncthing (pair-à-pair) :** installer Syncthing sur chaque appareil, le pointer vers le dossier du graphe Logseq. Chiffré de bout en bout, sans serveur central, sans tiers. Excellent pour la sync bureau-à-bureau ; fonctionne sur Logseq Mobile lorsque Syncthing-Fork (Android) ou Möbius Sync (iOS) maintient le dossier à jour.',
          '**Logseq — iCloud Drive :** garder le dossier du graphe dans iCloud Drive sur macOS / iOS. Chemin le plus propre sur appareils Apple ; les données sont chiffrées au repos par Apple mais Apple détient les clés (pas zero-knowledge).',
          '**Logseq Sync (payant E2EE) :** la sync chiffrée de bout en bout de l\'équipe Logseq. Compromis : payer (offre Pro incluant la sync, tarification variable — voir logseq.com), mais obtenir une E2EE multi-appareils sans configuration, mobile inclus.',
          '**Joplin — Joplin Cloud (payant E2EE) :** la sync hébergée de l\'équipe Joplin avec chiffrement de bout en bout. Gratuit pour de petits volumes de notes ; les offres payantes montent en charge. Hébergé en UE. Pratique et compatible audit.',
          '**Joplin — Joplin Server auto-hébergé :** exécuter l\'image Docker Joplin Server sur un NAS / VPS / serveur domestique. Chiffrement de bout en bout client à client ; le serveur stocke du chiffré. Meilleur chemin pour les organisations voulant la pleine propriété de l\'infrastructure de sync.',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive :** Joplin prend en charge tout endpoint WebDAV, plus une prise en charge de première classe pour Nextcloud, Dropbox, OneDrive. Activez toujours l\'E2EE intégré de Joplin par-dessus — ces fournisseurs ne voient que du chiffré.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Joplin Server auto-hébergé est la réponse pour les organisations voulant une sync auditable sur site sans confiance dans un cloud tiers. Exécutez-le sur un petit VPS ou un serveur domestique, pointez tous les clients vers lui, activez l\'E2EE — le serveur ne contient que du chiffré, et vous contrôlez l\'hôte. C\'est nettement plus simple que d\'auto-héberger Notion (non officiellement pris en charge) ou l\'infrastructure Obsidian Sync.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Lacune des plugins mobiles : ce qui marche et ce qui ne marche pas',
        content:
          '**Ni Logseq Mobile ni Joplin Mobile ne prend en charge les plugins en 2026 — c\'est la plus grande contrainte par rapport à Obsidian.** Les apps mobiles sont des surfaces fonctionnelles de capture et de lecture, mais logseq-copilot et Jarvis ne s\'exécutent que sur bureau. Tout workflow IA doit supposer que le mobile sert à la capture, le bureau au traitement.',
        items: [
          '**Logseq Mobile (iOS / Android) :** consulter, éditer et capturer des notes ; les backlinks et la vue graphe fonctionnent ; la sync fonctionne. Les plugins ne s\'exécutent pas — y compris logseq-copilot. Les fonctionnalités IA sont indisponibles sur mobile.',
          '**Joplin Mobile (iOS / Android) :** consulter, éditer et capturer des notes ; les tags et la recherche fonctionnent ; la sync fonctionne (E2EE inclus). Les plugins ne s\'exécutent pas — y compris Jarvis. Les fonctionnalités IA sont indisponibles sur mobile.',
          '**Schéma de contournement : capture sur mobile, traitement sur bureau.** Écrivez librement des notes sur mobile. Lorsque vous arrivez sur un bureau, exécutez logseq-copilot ou Jarvis pour résumer, étendre, lier ou interroger le contenu capturé.',
          '**Schéma de contournement : serveur domestique + bureau distant.** Exécutez logseq-copilot ou Jarvis sur un bureau chez vous, accédez à ce bureau via Tailscale + un bureau distant / tunnel SSH depuis le mobile lorsque l\'IA est nécessaire. Ajoute du coût de configuration ; rarement justifié pour les usages occasionnels.',
          '**Schéma de contournement : passer à Obsidian Mobile pour les usages IA.** Obsidian Mobile exécute la plupart des plugins. Si l\'IA mobile est critique, c\'est la réponse la plus simple — au prix d\'un changement d\'outil.',
          '**Pourquoi la lacune existe :** Logseq comme Joplin exécutent leurs moteurs de plugins comme contextes Node.js / Electron uniquement bureau. Les apps mobiles sont natives (Logseq Capacitor, Joplin React Native) et n\'embarquent pas le runtime de plugin. Combler la lacune nécessite de réécrire l\'architecture de plugin — aucune équipe ne l\'a signalé pour 2026.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Si votre cas d\'usage IA est mobile-d\'abord (par exemple, dicter des notes en déplacement et vouloir que l\'IA les résume immédiatement), Logseq et Joplin ne sont pas actuellement les bons outils — Obsidian Mobile + Ollama LAN l\'est. Si votre cas d\'usage IA est bureau-d\'abord avec capture mobile (le schéma le plus courant), Logseq comme Joplin fonctionnent bien, et la lacune mobile est une gêne mineure plutôt qu\'un blocage.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'RGPD et résidence des données UE',
        content:
          '**Pour les utilisateurs UE et DACH, Logseq + logseq-copilot + Ollama et Joplin + Jarvis + Ollama sont plus respectueux du RGPD que Notion AI par architecture par défaut.** Le contenu des notes ne quitte jamais la machine du responsable de traitement, donc les flux de données que l\'article 28 du RGPD (contrats de sous-traitance), l\'article 44 (transferts internationaux) et le BSI IT-Grundschutz exigent de documenter pour les outils SaaS n\'existent simplement pas pour la pile locale. La CNIL recommande explicitement le traitement IA local lorsqu\'on manipule des données professionnelles sensibles (financières, médicales, juridiques) — la pile Logseq ou Joplin avec Ollama répond directement à cette recommandation.',
        items: [
          '**Article 28 (contrats de sous-traitance) :** avec Notion AI, Notion agit en tant que sous-traitant au titre de son Data Processing Addendum et s\'appuie sur des sous-traitants ultérieurs pour l\'IA ; le DPA et sa liste de sous-traitants ultérieurs doivent donc être examinés. Avec Logseq / Joplin + Ollama, il n\'y a pas de sous-traitant tiers — juste le responsable de traitement exécutant un logiciel local.',
          '**Article 44 (transferts internationaux) :** selon les fournisseurs que Notion utilise pour une requête, Notion AI peut impliquer des transferts hors de l\'UE nécessitant des Clauses Contractuelles Types et une évaluation du transfert — consultez le DPA et la liste des sous-traitants de Notion. Le traitement Ollama local évite le transfert pour l\'étape IA.',
          '**BSI IT-Grundschutz (DACH) :** les recommandations fédérales allemandes de sécurité IT considèrent généralement les services cloud comme de l\'externalisation nécessitant une évaluation formelle des risques. Le traitement IA local relève des mesures plus simples de l\'IT interne.',
          '**Droit à l\'effacement (article 17) :** avec Notion AI, le contenu supprimé peut rester chez les fournisseurs d\'IA pendant une durée de rétention (Notion indique jusqu\'à 30 jours sur les offres hors Enterprise). Avec Ollama local, la suppression est une suppression sur votre propre système de fichiers, y compris les sauvegardes et copies de synchronisation que vous contrôlez.',
          '**Auditabilité :** les piles locales sont plus faciles à auditer. Exécutez une capture de paquets une fois, vérifiez aucun trafic sortant pendant l\'usage IA, documentez le résultat. Les services IA cloud nécessitent de s\'appuyer sur les rapports SOC 2 / ISO 27001 du fournisseur.',
          '**Hébergement compatible UE (lorsque la sync implique un serveur) :** Joplin Cloud est hébergé en UE ; Joplin Server auto-hébergé peut l\'être sur infrastructure UE (Hetzner, OVH, IONOS). Logseq Sync est opéré par Logseq Inc. (basé aux États-Unis) — pour une stricte résidence UE, préférez Git ou Syncthing pour la sync Logseq.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour les organisations ayant besoin d\'une histoire défendable de fonctionnalités IA sous le RGPD, la pile LLM-local-sur-Logseq-ou-Joplin est la réponse la plus simple. La discussion DPA passe de « nous utilisons Notion et ses sous-traitants ultérieurs pour l\'IA avec ces clauses » à « nous utilisons un logiciel local s\'exécutant sur le terminal du responsable, sans sous-traitant impliqué ». Le travail de l\'équipe conformité devient bien plus facile.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrer de Notion AI vers Logseq ou Joplin',
        content:
          '**Notion offre un export Markdown natif que Logseq comme Joplin peuvent importer — Logseq préserve mieux la structure au niveau des blocs, Joplin préserve le contenu mais aplatit les blocs imbriqués.** Quoi qu\'il en soit, la migration est un export-import unique, pas une sync continue, et elle cesse immédiatement d\'envoyer le contenu des pages aux fournisseurs d\'IA de Notion.',
        numberedItems: [
          '**Exporter depuis Notion :** Paramètres → Paramètres & membres → Paramètres → « Exporter tout le contenu de l\'espace de travail » → choisir « Markdown & CSV » → télécharger le ZIP. L\'export contient un fichier .md par page plus des dossiers pour les pages imbriquées.',
          '**Décompresser et nettoyer :** l\'export de Notion utilise de longs suffixes d\'ID de page dans les noms de fichiers (par ex. `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Exécutez un script de renommage rapide pour supprimer les ID si les noms de fichiers comptent pour votre nouvel outil.',
          '**Chemin d\'import Logseq :** ouvrir Logseq → Fichier → Nouveau Graphe → pointer vers un nouveau dossier → copier les fichiers Notion décompressés dans le dossier `pages/` du graphe. Logseq les détecte ; les backlinks (style Notion `[[Page]]`) survivent quand les fichiers correspondent. L\'imbrication au niveau des blocs est préservée car Notion comme Logseq utilisent l\'indentation de blocs en style liste.',
          '**Chemin d\'import Joplin :** Outils → Importer → « MD - Markdown directory » → sélectionner le dossier Notion décompressé. Joplin crée une note par fichier .md à l\'intérieur d\'une structure de carnet reflétant la hiérarchie de pages de Notion. L\'imbrication au niveau des blocs s\'aplatit — les listes à bascule imbriquées de Notion deviennent des listes Markdown plates.',
          '**Vérifier la migration :** vérifier 10–20 pages au hasard — confirmer que contenu, liens et tags ont survécu. Si vous avez beaucoup utilisé les bases de données Notion, l\'export CSV est séparé ; Logseq comme Joplin le traitent comme un fichier plat plutôt qu\'une base structurée, donc planifiez une certaine restructuration manuelle.',
          '**Arrêter Notion AI :** désactiver l\'abonnement Notion AI dans les paramètres du compte. Le travail IA futur passe par logseq-copilot ou Jarvis sur votre machine locale.',
          '**Vérifier la posture de confidentialité :** déconnecter le réseau → exécuter les fonctionnalités IA dans votre nouvel outil → confirmer qu\'elles fonctionnent. C\'est le test qui prouve que la migration a atteint son objectif.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si vous avez utilisé les bases de données Notion comme données structurées (trackers de projet, CRM, etc.), la migration est plus complexe que pour les pages prose. Envisagez de garder ces bases spécifiques dans Notion (sans IA) tout en déplaçant le contenu prose vers Logseq ou Joplin — ou migrez les bases vers le RAG structuré d\'[AnythingLLM](https://anythingllm.com), où le LLM local peut les interroger comme des documents.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'Workflows types : journal quotidien, notes de réunion, recherche',
        content:
          '**Trois workflows concrets qui montrent la pile locale en action.** Les deux premiers sont centrés Logseq (outliner / journal natif) ; le troisième est centré Joplin (notes plus longues).',
        items: [
          '**Résumé du journal quotidien Logseq :** fin de journée → ouvrir la page de journal du jour → `/copilot Résume cette journée en trois puces axées sur décisions, blocages et actions de demain` → la réponse apparaît comme blocs imbriqués. Sauvegardez le prompt comme modèle logseq-copilot pour des exécutions à une touche.',
          '**Revue hebdomadaire Logseq :** dimanche soir → ouvrir une page fraîche nommée `Revue Semaine 19` → `/copilot Résume les 7 dernières pages de journal quotidien en 3 puces par catégorie : progrès, blocages, thèmes` → logseq-copilot récupère les pages de journal récentes via le mécanisme de lien de page. Le résultat devient la graine de la planification de la semaine suivante.',
          '**Expansion des notes de réunion Joplin :** pendant la réunion, capturer des puces brutes dans une note → après la réunion, tout sélectionner → Outils → Jarvis → « Étendre et structurer ces notes » → la sortie remplace ou s\'ajoute en dessous. Sauvegardez le prompt comme préréglage Jarvis.',
          '**Q&R recherche Joplin :** ajouter 50–500 notes sources (articles, papiers, clips web) dans un seul carnet → activer Jarvis Notes Database → attendre l\'embedding → Outils → Jarvis → « Ask Jarvis » → poser des questions cross-sources (« Quelles sources discutent de X ? »). Équivalent au QA de vault d\'Obsidian Copilot mais dans Joplin.',
          '**Logseq + Joplin combinés :** capturer dans Logseq (rapide, journal-natif) → curer les éléments durables dans Joplin (référence permanente). Exécutez l\'IA sur chaque outil pour ses forces natives — chat rapide / génération de plan dans Logseq, Q&R recherche basée sur les embeddings dans Joplin.',
          '**Capture mobile, traitement bureau :** pendant la journée, capturez librement des notes sur Logseq Mobile ou Joplin Mobile (sans IA). En fin de journée sur bureau, exécutez logseq-copilot ou Jarvis pour résumer, lier et interroger — l\'IA rattrape ce que vous avez capturé hors ligne.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Le schéma « capture mobile, traitement bureau » est la bonne façon de penser Logseq + Joplin en 2026 étant donné la lacune des plugins mobiles. Ce n\'est pas un contournement — il correspond à la façon dont le travail de la connaissance se passe réellement. Le mobile est pour les entrées (vous avez une idée, vous la capturez). Le bureau est pour la synthèse (vous traitez le matériel capturé). Le LLM local rejoint au moment de la synthèse, exactement là où sa qualité compte le plus.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes',
        items: [
          '**Configurer logseq-copilot ou Jarvis avec un fournisseur cloud par accident.** Les deux plugins offrent « OpenAI » comme fournisseur par défaut. La configuration purement locale exige de basculer vers une URL de base personnalisée pointant vers `http://localhost:11434/v1`. L\'oublier signifie que le plugin envoie silencieusement les notes à OpenAI — exactement le mode de défaillance que vous avez quitté. Vérifiez avec une capture de paquets.',
          '**S\'attendre à la prise en charge des plugins sur mobile.** Ni Logseq Mobile ni Joplin Mobile n\'exécute de plugins en 2026. Si vous supposez que l\'IA fonctionne partout où vos notes vont, vous heurterez le mur la première fois que vous essaierez de résumer dans le train. Planifiez la capture-sur-mobile, traitement-sur-bureau dès le premier jour.',
          '**Pointer le plugin vers `http://localhost:11434/v1` depuis une autre machine.** Localhost est par machine. Si vous exécutez Ollama sur un bureau et Logseq sur un portable, vous avez besoin de l\'IP LAN du bureau (`http://192.168.1.20:11434/v1`) plus Ollama lié à `0.0.0.0:11434`.',
          '**Synchroniser la base d\'embeddings Joplin Jarvis vers un palier WebDAV gratuit avec petit quota.** Les bases d\'embeddings croissent de ~150–250 Mo par 5 000 notes. Les paliers gratuits (Dropbox 2 Go) atteignent vite la limite à l\'échelle de carnet. Planifiez Joplin Server auto-hébergé ou un palier payant lorsque les carnets dépassent ~5 000 notes.',
          '**Ne pas exécuter une capture de paquets d\'audit une fois.** Les deux plugins sont open source et bien comportés, mais la seule preuve définitive que votre pile est purement locale est d\'exécuter Wireshark / Little Snitch / équivalent pendant l\'usage IA et de vérifier aucun trafic sortant. Faites-le une fois après configuration, documentez le résultat, passez à autre chose.',
          '**Essayer d\'utiliser Logseq + logseq-copilot pour la récupération basée sur les embeddings.** logseq-copilot n\'a pas d\'index d\'embeddings à l\'échelle du graphe en 2026. Si vous avez besoin de « interroger tout mon graphe », passez à Joplin + Jarvis ou utilisez Obsidian + Smart Connections. Logseq excelle à l\'IA native outliner, pas à la recherche sémantique.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Logseq — [logseq.com](https://logseq.com) et [github.com/logseq/logseq](https://github.com/logseq/logseq) (outliner open source ; AGPL 3.0).',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot) (plugin Logseq communautaire ; aucune licence indiquée).',
          'Joplin — [joplinapp.org](https://joplinapp.org) et [github.com/laurent22/joplin](https://github.com/laurent22/joplin) (carnet open source ; AGPL 3.0).',
          'Jarvis (Joplin) — [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) (plugin Joplin open source ; AGPL 3.0).',
          'Ollama — [ollama.com](https://ollama.com) et [github.com/ollama/ollama](https://github.com/ollama/ollama) (runtime LLM local ; MIT).',
          'Pratiques de sécurité de Notion AI (fournisseurs, entraînement, rétention) — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices) (documentation fournisseur pour le contexte de comparaison).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Logseq peut-il remplacer Notion pour les utilisateurs IA ?',
            a: 'Oui pour les pages prose et les workflows journal quotidien. Installez logseq-copilot, pointez-le vers Ollama, et vous avez chat, résumé et génération basée sur des modèles dans Logseq — sans données quittant votre machine. La lacune : les bases de données structurées. Les vues de base de Notion (trackers de projet, CRM) n\'ont pas d\'équivalent Logseq propre. Les utilisateurs prose remplacent Notion entièrement ; les utilisateurs orientés base de données acceptent une restructuration manuelle ou gardent des bases spécifiques dans Notion (sans IA) tout en déplaçant le prose vers Logseq.',
          },
          {
            q: 'Joplin prend-il en charge les plugins IA locaux ?',
            a: 'Oui. Le plugin recommandé en 2026 est Jarvis, qui fournit chat, résumé et recherche sémantique basée sur les embeddings sur tout le carnet. Configurez Jarvis pour utiliser Ollama sur `http://localhost:11434/v1` pour le chat et `http://localhost:11434/v1` avec `nomic-embed-text` pour les embeddings. D\'autres plugins Joplin Ollama-compatibles existent mais Jarvis est le plus activement maintenu et le plus complet.',
          },
          {
            q: 'Lequel a la meilleure sync sans cloud — Logseq ou Joplin ?',
            a: 'Joplin a l\'histoire de sync sans cloud la plus large et la plus aboutie. Joplin prend en charge Joplin Server auto-hébergé, WebDAV, Nextcloud, plus E2EE de première classe par-dessus tout backend. Logseq a la sync Git intégrée (excellente pour les développeurs) et fonctionne avec Syncthing ou iCloud Drive, mais manque d\'un équivalent auto-hébergé à Joplin Server. Pour les équipes voulant une sync sur site auditable, Joplin Server est le meilleur chemin ; pour les développeurs voulant un historique suivi par Git, la sync Git de Logseq est le meilleur chemin.',
          },
          {
            q: 'Puis-je migrer de Notion vers Logseq avec les fonctionnalités IA intactes ?',
            a: 'La migration déplace le contenu, pas l\'abonnement Notion AI. Exportez depuis Notion en Markdown, importez dans Logseq, puis installez logseq-copilot et configurez-le avec Ollama — la couche IA est reconstruite localement. Logseq préserve mieux l\'imbrication au niveau des blocs de Notion que Joplin, car les deux outils utilisent les blocs indentés en liste comme primitif. Les fonctionnalités Notion AI (auto-remplissage, propriétés intelligentes sur les bases) n\'ont pas d\'équivalents directs dans Logseq — ces workflows doivent être reconstruits avec des prompts logseq-copilot ou des scripts.',
          },
          {
            q: 'Logseq fonctionne-t-il entièrement hors ligne ?',
            a: 'Oui. Logseq est une app de bureau locale sans composant cloud requis. Le graphe est un dossier de fichiers Markdown ; l\'app les lit et les écrit localement. L\'accès réseau n\'est nécessaire que pour la sync vers un remote (push Git, découverte de pairs Syncthing, Logseq Sync) et pour exécuter logseq-copilot contre un fournisseur LLM cloud — ce dernier est optionnel. Avec Ollama comme fournisseur LLM, toute la pile s\'exécute hors ligne.',
          },
          {
            q: 'Les plugins IA Joplin sont-ils aussi matures que ceux d\'Obsidian ?',
            a: 'Obsidian a plus de plugins IA et plus de mainteneurs simultanés. Joplin a moins de plugins mais Jarvis est complet et activement maintenu — couvrant chat, résumé et récupération basée sur les embeddings dans un seul plugin. Pour la plupart des utilisateurs, Jarvis égale ou dépasse la combinaison Obsidian Copilot + Smart Connections sur les carnets Markdown purs de Joplin ; pour les power-users voulant la variété de plugins (moteurs de modèle, chat de personnage, générateurs MOC), Obsidian a encore plus d\'options.',
          },
          {
            q: 'Lequel est meilleur pour le journal quotidien avec IA — Logseq ou Joplin ?',
            a: 'Logseq. Le journal quotidien est un primitif intégré dans Logseq — chaque jour reçoit automatiquement une page de journal, les blocs deviennent de première classe, et la sortie de logseq-copilot devient des blocs imbriqués sous le prompt. Les workflows IA de journal quotidien (résumé de fin de journée, revue hebdomadaire, étiquetage d\'humeur) sont natifs. Joplin peut répliquer cela avec des carnets-par-mois et des prompts Jarvis, mais la friction est plus élevée.',
          },
          {
            q: 'Puis-je utiliser le même vault sur plusieurs appareils ?',
            a: 'Oui — les deux outils prennent en charge l\'usage multi-appareils via leur couche de sync. Logseq : Git, Syncthing, iCloud Drive ou Logseq Sync. Joplin : Joplin Cloud, Joplin Server auto-hébergé, WebDAV, Nextcloud, Dropbox ou OneDrive. Réserve : les plugins IA ne s\'exécutent que sur bureau. Le contenu du vault se synchronise sur mobile, mais logseq-copilot et Jarvis ne s\'y exécutent pas. Planifiez IA-bureau, capture-mobile.',
          },
          {
            q: 'Les plugins IA fonctionnent-ils avec Joplin Mobile ou Logseq Mobile ?',
            a: 'Non — aucun des outils ne prend en charge les plugins sur mobile en 2026. Logseq Mobile et Joplin Mobile sont des surfaces lecture/écriture pour le vault synchronisé, mais le runtime de plugin (Node.js / Electron) n\'existe pas sur les apps mobiles. Les fonctionnalités IA (logseq-copilot, Jarvis) ne s\'exécutent que sur bureau. Si l\'IA mobile compte, les alternatives sont Obsidian Mobile + Ollama LAN, ou capture-sur-mobile + traitement-sur-bureau.',
          },
          {
            q: 'L\'intégration IA locale open source est-elle plus sûre que Notion AI ?',
            a: 'L\'architecture diffère. Notion AI envoie le contenu des notes à des fournisseurs de modèles tiers par conception ; Notion indique que, par défaut, ni Notion ni ses fournisseurs n\'entraînent de modèles sur les données des clients, et que l\'offre Enterprise offre une rétention zéro des données. Logseq + logseq-copilot + Ollama et Joplin + Jarvis + Ollama n\'envoient rien à un tiers sauf si vous configurez explicitement un fournisseur LLM cloud. Pour les données UE couvertes par le RGPD, la santé, le droit et le journalisme, cette différence compte : les piles locales n\'ont pas de sous-traitant, pas de transfert international et pas de sous-traitant pour la couche IA. L\'auditabilité est aussi plus simple — une capture de paquets unique montre si du trafic sortant a lieu pendant l\'usage IA.',
          },
          {
            q: 'Logseq prend-il en charge le RAG ou fonctionne-t-il comme base de connaissances locale ?',
            a: 'Pas par défaut en 2026. Logseq n\'a pas d\'index d\'embeddings à l\'échelle du vault, donc logseq-copilot ne peut pas faire de génération augmentée par récupération (RAG) — recherche sémantique sur tout le graphe. Son IA s\'appuie sur des backlinks explicites et la page active ou les blocs sélectionnés comme contexte, pas sur des embeddings. Si vous avez besoin d\'une base de connaissances locale avec RAG, utilisez Joplin + Jarvis, qui vectorise chaque note avec nomic-embed-text ou mxbai-embed-large et récupère les extraits pertinents pour le chat. Logseq reste le meilleur choix pour l\'IA native outliner (blocs de chat, résumé du journal quotidien) — mais pas pour les questions-réponses sémantiques sur tout le graphe.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Obsidian + LLM local : 5 plugins qui transforment votre vault en deuxième cerveau (2026)](/fr/power-local-llm/local-llm-with-obsidian-2026) — article frère pour les utilisateurs Obsidian ; l\'alternative power-user contre laquelle ces lecteurs choisissent typiquement.',
          '[Base de connaissances personnelle LLM local 2026](/fr/power-local-llm/local-llm-personal-knowledge-base-2026) — architecture PKB plus large dans laquelle Logseq et Joplin alimentent ; couvre la couche RAG, les pipelines de capture et les workflows 10K+ items.',
          '[Remplacer Grammarly et Notion AI par un LLM local (2026)](/fr/power-local-llm/replace-grammarly-notion-ai-with-local) — guide adjacent de remplacement SaaS axé spécifiquement sur le chemin de sortie de Notion AI.',
          '[Remplacer Zapier par des agents IA locaux : 5 workflows qui économisent /mois (2026)](/fr/power-local-llm/replace-zapier-with-local-ai-agents) — remplacement adjacent de pile productivité pour les lecteurs consolidant les dépendances SaaS.',
          '[Khoj en 2026 : le second cerveau IA autohébergé](/fr/power-local-llm/khoj-ai-second-brain-review) — un second cerveau IA sous licence AGPL avec synchronisation native Obsidian et Notion, une alternative à comparer à une configuration Logseq/Joplin.',
          '[Meilleurs LLM locaux en 2026](/fr/local-llms/best-local-llms-2026) — autorité de modèle pour choisir les modèles de chat et d\'embedding derrière logseq-copilot et Jarvis.',
          '[Annuaire logiciels LLM local 2026](/fr/directory) — entrées d\'annuaire pour Logseq, Joplin, Ollama, logseq-copilot et Jarvis avec licences et liens.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-ja.webp',
    title: 'Logseq と Joplin でローカル LLM：クラウド同期なしのスマートノート（2026）',
    seoTitle: 'Logseq + Ollamaローカル LLM：RAGとJoplin比較 2026',
    intro:
      '[Logseq](https://logseq.com) と [Joplin](https://joplinapp.org) は、2026年にローカル LLM とクリーンに統合でき、クラウド往復が不要な2つのオープンソースのノートアプリです。Logseq は logseq-copilot プラグインを [Ollama](https://ollama.com) に対して実行し、アウトライナーネイティブなチャットと日々のジャーナル AI を提供します。Joplin は Jarvis プラグインを Ollama に対して実行し、ノート対応チャット、要約、埋め込みベースの検索を提供します — 真のローカル RAG ナレッジベースに最も近い選択肢です。両者ともデフォルトアーキテクチャの観点から Notion AI より日本の APPI（個人情報保護法）への適合性が高い構成です — Notion はページ内容をサードパーティのモデルプロバイダーに送信しますが、Logseq と Joplin は設定しない限り何も送信しません。2026年の落とし穴はモバイル：Logseq も Joplin も iOS や Android でプラグインをサポートしていないため、AI 機能はデスクトップでのみ動作します。本ガイドでは両ツールを Ollama 設定、RAG/埋め込み対応、クラウドなし同期（iOS 含む）、モバイル互換性、Obsidian との比較、Notion からの移行パスで評価します。',
    metaDescription:
      'Logseq + Ollamaでローカル LLM：logseq-copilotとRAGの限界、Joplin + Jarvis比較、クラウド不要同期。Obsidianとの比較も。2026年版。',
    twitterDescription:
      'オープンソースノート＋クラウドなしローカルAI：Logseq（Ollama、RAGなし）vs Joplin + Jarvis（RAG対応ナレッジベース）。同期、モバイル制約、Notion移行。2026年。',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4（16GB 以上のユニファイドメモリ）',
      'RTX 3060 12GB または RTX 4060 8GB 搭載 PC',
      '16GB RAM の PC（CPU のみフォールバック）',
    ],
    audience:
      'オープンソースノートユーザー、プライバシー重視のナレッジワーカー、日本の APPI に基づくコンプライアンス要件のあるエンタープライズ、Notion AI 移行検討者、ノートを OpenAI や Anthropic に送信せずに AI 機能を利用したいデイリージャーナル利用者向け。',
    readTime: '14分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin ローカルLLM プラグイン',
    targetKeywords: [
      'logseq ローカル llm',
      'joplin ローカル ai',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq ollama 連携',
      'logseq ローカル ナレッジベース',
      'オープンソース ノート ai プライバシー',
      'notion ai 代替 appi',
    ],
    leadAnswerBlock:
      '**2026年、ほとんどの読者にとって Logseq + logseq-copilot または Joplin + Jarvis を Ollama と組み合わせるのが、Notion AI の正しいプライベート代替です。** デイリージャーナル + アウトライナーワークフローで生活している場合は Logseq を選択してください。エンドツーエンド暗号化同期付きのプレーンな Markdown ノートが欲しい場合は Joplin を選択してください。両者とも `http://localhost:11434/v1` で Ollama に接続し、両者とも現在のノートとのチャットを標準でサポートし、両者とも寛容なライセンス下のオープンソース（Logseq AGPL 3.0、Joplin AGPL 3.0 — 同じ系統）です。ノート全体を対象に RAG（検索拡張生成）で検索可能なローカルナレッジベースが必要な場合は Joplin + Jarvis を選んでください — Logseq には2026年時点でvault全体の埋め込みインデックスがなく、標準では RAG ナレッジベースではありません。プラグイン内で明示的にクラウドプロバイダを設定しない限り、どちらもノート内容をクラウドに送信しません。2026年の厳しい制限：iOS や Android でプラグインをサポートしているツールはありません — AI 機能はデスクトップ専用です。モバイルは、デスクトップに戻ってから AI で処理するための手動キャプチャ面になります。Notion AI からの移行については、Logseq が Notion ネイティブの Markdown エクスポート経由でよりクリーンなインポートパスを持っています。Joplin の Notion インポートは機能しますが、ブロックレベルの構造を失います。',
    quickAnswerTop: {
      ja: {
        question: '2026年、プライベートなローカル LLM に最適な Logseq または Joplin プラグインの組み合わせは何ですか？',
        answer:
          'Logseq + logseq-copilot または Joplin + Jarvis プラグイン、両者とも `http://localhost:11434/v1` の Ollama を指します。logseq-copilot は Logseq 内にチャットブロックとスラッシュコマンドを追加します。Jarvis は Joplin 内にチャット、要約、埋め込みベースの Q&A を追加します。両者とも AGPL のオープンソースプラグイン、両者ともデフォルトでローカルのみ、両者とも Ollama をネイティブにサポートします。2026年の推奨チャットモデルは Llama 3.2 3B（デフォルト）または 8GB RAM システムには Phi-4 Mini です。埋め込みベース検索には（Joplin Jarvis のみ — Logseq は2026年時点でグラフ全体の埋め込みプラグインを公開していません）、nomic-embed-text または mxbai-embed-large を使用してください。モバイルプラグインサポート：2026年時点でどちらのツールでも利用不可 — AI 機能はデスクトップでのみ動作します。',
        bullets: [
          'Logseq + logseq-copilot — アウトライナー内のスラッシュコマンドによるチャットブロック。デイリージャーナルおよびグラフワークフローに最適。',
          'Joplin + Jarvis プラグイン — チャットサイドバー、要約、埋め込みベースのセマンティック検索。強力な同期付きプレーン Markdown ノートに最適。',
          '両プラグインとも `http://localhost:11434/v1` 経由で Ollama を指します — デフォルトでクラウド呼び出しなし。',
          'Logseq のクラウドなし同期：Git（組み込み）または Syncthing / iCloud Drive 経由のローカルファイル同期。Joplin の同期：エンドツーエンド暗号化された Joplin Cloud、自己ホスト型 Joplin Server、または E2EE 付きの Nextcloud / WebDAV / Dropbox / OneDrive。',
          'モバイルプラグイン制約（2026）：Logseq Mobile も Joplin Mobile もプラグインをサポートしていません。AI 機能はデスクトップ専用 — モバイルはキャプチャ用、デスクトップは処理用。',
          'Notion AI 移行：Logseq はよりクリーンな Markdown インポートパス。Joplin はブロック構造を失いますが内容は保持。両者とも切り替えた時点で Notion の AI プロバイダーへのページ内容の送信を停止。',
          '推奨 Ollama モデル：チャット — Llama 3.2 3B または Phi-4 Mini。埋め込み（Joplin Jarvis のみ）— nomic-embed-text または mxbai-embed-large。',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: 'Logseq か Joplin か：どちらを選ぶべきか', anchor: '#which-tool' },
      { label: 'ツール比較表', anchor: '#comparison-table' },
      { label: 'Ollama と動作する Logseq AI プラグイン', anchor: '#logseq-ai' },
      { label: 'Ollama と動作する Joplin AI プラグイン', anchor: '#joplin-ai' },
      { label: 'Notion AI に対するプライバシーの論点', anchor: '#vs-notion' },
      { label: 'クラウドなし同期：Git、Syncthing、Joplin Server', anchor: '#sync' },
      { label: 'モバイルプラグインの制約：何が動き、何が動かないか', anchor: '#mobile' },
      { label: 'AI ガバナンスとデータ主権', anchor: '#gdpr' },
      { label: 'Notion AI から Logseq または Joplin への移行', anchor: '#notion-migration' },
      { label: 'ワークフロー例：デイリージャーナル、ミーティングノート、リサーチ', anchor: '#workflows' },
      { label: 'よくある失敗', anchor: '#common-mistakes' },
      { label: '出典', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連記事', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot は、アウトライナー / デイリージャーナルユーザーへの推奨構成。** logseq-copilot は Logseq 内にチャットブロックとスラッシュコマンドを追加し、`http://localhost:11434/v1` の Ollama に対して設定します。すでに Logseq のデイリージャーナルページモデルで生活しているユーザーに最適。',
          '**Joplin + Jarvis は、プレーン Markdown ノートユーザーへの推奨構成。** Jarvis は Joplin 内にチャットサイドバー、要約コマンド、ノートブック全体への埋め込みベースのセマンティック検索を追加します。強力なエンドツーエンド暗号化同期付きの Notion 風ノートブックが欲しいユーザーに最適。',
          '**両ツールとも AGPL 3.0 のオープンソース。** 個人および商用利用に寛容なライセンス。唯一の制約は、変更して公開ホストする場合のソース開示要件のみ。',
          '**プライバシー姿勢はアーキテクチャ的に Notion AI を上回ります。** Notion AI は設計上ページ内容をサードパーティのモデルプロバイダーに送信します。Logseq と Joplin は、明示的にクラウドプロバイダを設定しない限り何も送信しません。医療、法務、ジャーナリズム、APPI 規制下の文脈で意味のある差です。',
          '**モバイルプラグイン制約は、2026年の最大の制限。** Logseq Mobile も Joplin Mobile もプラグインをサポートしません。AI 機能はデスクトップでのみ動作 — モバイルはキャプチャ面（ノートを書く）、処理（要約、チャット、検索）は後でデスクトップで実施。',
          '**クラウドなし同期はシンプルですが、各ツールが異なるアプローチを取ります。** Logseq は組み込み Git 同期があり、Syncthing や iCloud Drive とクリーンに動作します。Joplin はエンドツーエンド暗号化された Joplin Cloud、自己ホスト型 Joplin Server、または E2EE を重ねた WebDAV / Nextcloud / Dropbox / OneDrive バックエンドを提供します。これはMarkdownファイル形式のグラフ（現在はLogseq OGとして別に保守）の場合です。Logseqはバージョン2.0以降グラフをデータベースに保存するため、お使いの版の同期とプラグイン対応を確認してください。',
          '**Notion AI からの移行は、両ツールが処理する一方向の旅。** Logseq は Notion の Markdown エクスポートを、ブロックレベルの忠実度を保ったままインポートします。Joplin は内容をインポートしますが、ネストされたブロックを平坦化します。移行後、選択しない限りノートはマシンを離れません。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**対象ツール：** Logseq（アウトライナー、デイリージャーナル中心）と Joplin（プレーン Markdown ノートブック）。[Obsidian](https://obsidian.md) は文脈用に言及 — 専用ガイドは末尾でリンク。',
          '**主要 AI プラグイン：** Logseq 用は logseq-copilot。Joplin 用は Jarvis（および同様の Ollama 対応プラグイン）。',
          '**LLM バックエンド：** `http://localhost:11434/v1` の Ollama（推奨）、または OpenAI 互換のローカルエンドポイント（[LM Studio](https://lmstudio.ai)、llama.cpp server、vLLM）。',
          '**推奨チャットモデル：** Llama 3.2 3B、Phi-4 Mini、Gemma 3 4B（16GB RAM システム）。Qwen3 1.7B（8GB RAM）。',
          '**推奨埋め込みモデル（Joplin Jarvis のみ）：** nomic-embed-text（768次元、高速）、mxbai-embed-large（1024次元、より精度高）。',
          '**ライセンス：** Logseq AGPL 3.0。Joplin AGPL 3.0。logseq-copilotはライセンス表記なし（jarodiseによるコミュニティプラグイン、最終更新は2025年1月10日）。Jarvis（Joplin）AGPL 3.0。',
          '**同期パス：** Logseq — 組み込み Git、Syncthing、iCloud Drive、Logseq Sync（有料）。Joplin — Joplin Cloud（有料、E2EE）、自己ホスト型 Joplin Server、WebDAV、Nextcloud、Dropbox、OneDrive（全て E2EE 対応）。',
          '**モバイルプラグイン：** 2026年時点でどちらのツールでもサポートなし — AI はデスクトップ専用。',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq か Joplin か：どちらを選ぶべきか',
        content:
          '**ノートワークフローがデイリージャーナル中心またはグラフ型なら Logseq を選択。ノートがプレーン Markdown ドキュメントで強い同期ニーズがあるなら Joplin を選択。** 2つのツールは異なるメンタルモデルを持ちます — Logseq は双方向リンクとデフォルトキャプチャ面としてのデイリージャーナルを持つアウトライナー。Joplin はタグ、検索、エンドツーエンド暗号化同期を持つ Markdown ファイルのノートブック。2026年の AI プラグインエコシステムはこれを反映：logseq-copilot はアウトライナーブロック内に収まり、Jarvis は Joplin サイドバー内に収まります。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot はアウトライナー / デイリージャーナルワークフローに適し、Joplin + Jarvis は強力なエンドツーエンド暗号化同期付きのプレーン Markdown ノートブックワークフローに適しています。',
          },
          {
            type: 'plain-terms',
            text: 'このセクションでは両ツールを Notion AI のプライベート代替として位置づけます。選択は主にノートの書き方次第。Logseq はノートをネストされた箇条書きとして扱い、デイリージャーナルページを自動で提供します — 思考の公開、タイムスタンプ付きキャプチャ、グラフ型のクロスリファレンスに適します。Joplin はノートをノートブック内の完全な Markdown ドキュメントとして扱います — 長文の執筆、構造化されたドキュメント、暗号化同期が必要なデバイスに適します。両者とも Ollama 経由でローカル LLM と動作し、両者ともオープンソースで、両者とも Notion から切り替えた瞬間に第三者へのデータ送信を停止します。',
          },
        ],
        decisionBlock: {
          title: '決定：Logseq か Joplin か',
          localIf: [
            'デイリージャーナルを書き、AI に日々の要約 / クラスタリング / リンクをさせたい → Logseq + logseq-copilot',
            'グラフ型バックリンクとインラインチャット付きアウトライナーブロックが欲しい → Logseq + logseq-copilot',
            '長文の Markdown ノート（リサーチ、ドキュメント、下書き）を書く → Joplin + Jarvis',
            'デバイス間でエンドツーエンド暗号化同期が必要 → Joplin（E2EE ストーリーが優れる）',
            'ノートブック全体に対する埋め込みベースのセマンティック検索が欲しい → Joplin + Jarvis（Logseq には2026年時点で同等品なし）',
            'Notion から移行し、ブロックレベルの最もクリーンな忠実度が欲しい → Logseq',
          ],
          cloudIf: [
            'iOS や Android で AI 機能が必要（キャプチャだけでなく） → 2026年時点でどちらのツールもモバイルでプラグインをサポートしません。Tailscale 経由の Obsidian Mobile + LAN Ollama を検討',
            '同じ vault での実時間マルチユーザー協業が必要 → Logseq も Joplin も設計上シングルユーザー。協業編集はモデルにない',
            'すべてのチャット応答に GPT-5.5 品質が必要 → クラウド版（ローカルスタックは約70%の能力）',
          ],
          quick: [
            'デイリージャーナル + アウトライナー：Logseq + logseq-copilot',
            'プレーン Markdown ノートブック + E2EE 同期：Joplin + Jarvis',
            'モバイル AI 機能：2026年実用不可 — モバイルでキャプチャ、デスクトップで処理',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '一般的なパターンは両方を実行すること：Logseq でデイリージャーナルと高速キャプチャ（全てタイムスタンプ付き）、Joplin で恒久参照ノート（長文、タグ付き、暗号化同期）。2つのツールはデータベースを共有しませんが、どちらも重くなく — 両方実行しても RAM 使用量は合計約 200–400 MB 増加するのみ。Logseq を「考える」用、Joplin を「知識」用に使い、両方でローカル LLM を利用可能にします。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'ツール比較表',
        content:
          '**最も重要な4軸：AI プラグインの深さ、クラウドなし同期、モバイルプラグインサポート、最適ワークフロー。** Obsidian は参照として含まれます — 3つすべてを比較する読者は、末尾でリンクされる Obsidian の専用ガイドも読むべきです。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq はアウトライナーネイティブ AI と Git 同期でリード。Joplin はエンドツーエンド暗号化同期と埋め込みベース検索でリード。Obsidian は有料同期と非 OSI ライセンスを代償にプラグインの幅でリード。',
          },
        ],
        columns: ['ツール', 'AI プラグイン', '同期（クラウドなし）', 'モバイル', '最適な用途'],
        rows: [
          { 'ツール': '[Logseq](https://logseq.com)', 'AI プラグイン': 'logseq-copilot（チャットブロック、スラッシュコマンド）、GPT-3 プラグイン亜種', '同期（クラウドなし）': '組み込み Git、Syncthing、iCloud Drive、Logseq Sync（有料 E2EE）', 'モバイル': 'モバイルアプリあり。モバイルではプラグイン未サポート（2026）', '最適な用途': 'デイリージャーナル + アウトライナーワークフロー' },
          { 'ツール': '[Joplin](https://joplinapp.org)', 'AI プラグイン': 'Jarvis（チャット、要約、埋め込みベース Q&A）、[Ollama](https://ollama.com) 対応統合', '同期（クラウドなし）': 'Joplin Cloud（有料 E2EE）、自己ホスト型 Joplin Server、WebDAV、Nextcloud、Dropbox、OneDrive（全て E2EE 対応可能）', 'モバイル': 'モバイルアプリあり。モバイルではプラグイン未サポート（2026）', '最適な用途': 'Markdown ノートブック + E2EE 同期' },
          { 'ツール': '[Obsidian](https://obsidian.md)（参照）', 'AI プラグイン': 'Smart Connections、Copilot、Text Generator、Local GPT、BMO Chatbot', '同期（クラウドなし）': 'Git、Syncthing、iCloud Drive、Obsidian Sync（有料 E2EE）', 'モバイル': 'モバイルアプリはほとんどのプラグインをサポート。Ollama への LAN アクセスが必要', '最適な用途': '有料プラグイン / 有料同期を使うパワーユーザー' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot と Joplin + Jarvis の比較：RAGベースのエンベディング検索（nomic-embed-text、mxbai-embed-large）に対応するのは Joplin のみ。両者とも2026年時点でモバイルAIプラグインには非対応。',
        callouts: [
          {
            type: 'tip',
            text: 'モバイルプラグイン列が2026年最大の差別化要因です。Obsidian Mobile は Ollama が LAN または Tailscale 経由で到達可能な場合、ほとんどのプラグイン（Smart Connections や Copilot を含む）を実行します。Logseq Mobile と Joplin Mobile はプラグインを一切実行しません — AI 機能は厳密にデスクトップのみ。モバイル AI が重要なら、モバイルキャプチャ + デスクトップ処理を計画するか、Obsidian Mobile を検討してください。',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Ollama と動作する Logseq AI プラグイン',
        content:
          '**2026年の推奨 Logseq AI プラグインは logseq-copilot です — Copilot for Obsidian と同じ作者、Ollama を指すように設定されます。** Logseq のアウトライナー内に直接、チャットブロック（`/copilot` スラッシュコマンド）、インラインリライト、ジャーナル対応プロンプトを追加します。Logseq は2026年時点で Smart Connections（vault 全体の埋め込みインデックス）に相当するものを持たないため、グラフ全体のセマンティックリンクはまだ解決された問題ではありません。',
        items: [
          '**機能：** スラッシュコマンドによるチャットブロック、インラインコンテンツ生成、アクティブページまたは選択ブロックを文脈として取り込むジャーナル対応プロンプト。',
          '**インストール：** Settings → Plugins → Marketplace → 「logseq-copilot」を検索 → Install + Enable。 作者：jarodise。2025年1月10日以降更新されていません。',
          '**Ollama 用の設定：** Settings → logseq-copilot → API Provider → 「Custom OpenAI」または「Ollama」→ API base URL `http://localhost:11434/v1` → モデル `llama3.2:3b`（または任意の Ollama モデル名）。',
          '**スラッシュコマンド：** 任意のブロックで `/copilot` を入力してチャットを開始。出力はプロンプトの下にネストされたブロックとして表示 — アウトライナーネイティブなので、応答が第一級のアウトラインコンテンツになります。',
          '**選択ベースのプロンプト：** ブロックを選択 → カスタムプロンプトテンプレートを実行（「これを3つの箇条書きに要約して」）→ 結果は選択の下に追加されます。',
          '**デイリージャーナル統合：** テンプレートをデイリージャーナルページに向ける → 終日要約、週次レビュー質問、バックリンク展開がワンキーストロークアクションになります。',
          '**Logseq は RAG ベースのローカルナレッジベースか？ いいえ、標準では違います。** 2026年時点でグラフ全体の埋め込みインデックスはありません。Logseq のバックリンクは明示的なまま。ページ間のセマンティック（RAG的な）発見は、現時点でどのオープンソース Logseq プラグインでもサポートされていません。RAG 対応のローカルナレッジベースが必要な場合は Joplin + Jarvis を使用してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'logseq-copilot の出力は単なるブロック — Logseq の他のすべてのものと同じプリミティブです。これが Obsidian に対する主な利点：AI 応答は浮遊するサイドバーテキストではなく、バックリンク、タグ付け、クエリ、再編集可能なグラフノードです。`/copilot` をキャプチャに積極的に使用し、応答ブロックを他のノートと同じようにリファクタしてください。',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Ollama と動作する Joplin AI プラグイン',
        content:
          '**2026年の推奨 Joplin AI プラグインは Jarvis です — チャット、要約、ノートブック全体への埋め込みベースのセマンティック検索を提供し、すべて Ollama を使うように設定可能。** Jarvis は Smart Connections + Copilot for Obsidian の組み合わせに最も近い Joplin 版：1プラグイン、1設定、2機能。',
        items: [
          '**機能：** チャットサイドバー、ノートブック全体への「Ask Jarvis」コマンド（埋め込みベースの検索）、選択ノートの要約、プロンプトからノート生成、選択へのカスタムプロンプト。',
          '**インストール：** Tools → Options → Plugins → 「Jarvis」を検索 → Install + Enable。作者：Alon Bukai。',
          '**Ollama 用の設定（チャット）：** Options → Jarvis → Model Provider → 「OpenAI」+ カスタム base URL → URL `http://localhost:11434/v1` → モデル `llama3.2:3b` → API key は任意の空でない文字列（Ollama は無視します）。',
          '**Ollama 用の設定（埋め込み）：** Options → Jarvis → Notes Database → Database を有効化 → Embedding Model → 「OpenAI」+ カスタム base URL → URL `http://localhost:11434/v1` → モデル `nomic-embed-text`。',
          '**初期インデックス作成：** Jarvis は初回有効化時にデータベース内のすべてのノートを埋め込みます。Mac M3 Pro での nomic-embed-text の時間：1K ノート約3分、5K ノート約15分、10K ノート約35分。保存時の再埋め込みはインクリメンタル。',
          '**「Ask Jarvis」ワークフロー：** Tools → Jarvis → Ask Jarvis → 質問を入力 → Jarvis が埋め込み類似度で関連ノートを検索し、チャンクと質問をチャットモデルに送信。Copilot for Obsidian の vault QA に相当。',
          '**最適な用途：** 2つの別プラグインを管理せず、Joplin 内でチャット + 検索をカバーする単一プラグインが欲しいユーザー。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis は埋め込みデータベースを Joplin の SQLite データベース内に保存します。データベースファイルは nomic-embed-text で埋め込んだ5,000ノートあたり約150–250 MB 成長します。Joplin プロファイルを Joplin Cloud または WebDAV 経由で同期する場合、埋め込みデータベースは同期に含まれます — 帯域幅と同期時間のコストを計画してください。埋め込みデータベース自体は、Joplin の E2EE 使用時には転送中に暗号化されます。',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'Notion AI に対するプライバシーの論点',
        content:
          '**Notion AI は設計上ページ内容をサードパーティのモデルプロバイダーに送信します — これはアーキテクチャであり、設定の選択ではありません。** ページで Notion AI 機能を使用すると、Notion はそのリクエストを処理するモデルプロバイダーにページコンテンツを送信し、応答を Notion 経由で返します。Notion は、デフォルトでは Notion 自身もその AI プロバイダーも顧客データをモデルの学習に使用しないこと、また Enterprise プランでは大半のモデルでゼロデータ保持が提供されること（その他のプランではプロバイダーによる保持は最大30日）を明示しています。それでもデータはあなたのマシンの外に出て、あなたのローカルファイルシステムではなく、Notion とそのプロバイダーの規約の下に置かれます。規制された文脈のユーザー（医療、法務、金融アドバイス、ジャーナリズム、APPI 対象データ）にとって、これは設定では取り除けない構造的な違いです。',
        items: [
          '**Notion AI のアーキテクチャ：** ノートがマシンを離れ、Notion が利用するモデルプロバイダー（最新の一覧は Notion のサブプロセッサーページに掲載）で、Notion のデータ処理条件の下に処理されます — ただし依然としてあなたのインフラ外。',
          '**Logseq + logseq-copilot のアーキテクチャ：** Logseq はローカルアプリとして動作し、プラグインはローカル Ollama にプロンプトを送信。プラグイン内でクラウドプロバイダを明示的に設定しない限り、ノート内容が第三者に到達することはありません。',
          '**Joplin + Jarvis のアーキテクチャ：** Joplin はローカルアプリとして動作し、Jarvis はローカル Ollama にプロンプトを送信。埋め込み生成もローカル。Jarvis 内でクラウドプロバイダを明示的に設定しない限り、ノート内容が第三者に到達することはありません。',
          '**データ主権：** Logseq または Joplin + Ollama では、ノート内容の全バイトがマシン上に留まります。Notion AI では、ノート内容が Notion のサーバーとモデルプロバイダーに送信されます。それらの所在地は Notion のサブプロセッサー一覧で確認してください。',
          '**監査証跡：** ローカル LLM では、インストール後にパケットキャプチャ（Wireshark、Little Snitch 等）を一度実行し、AI 使用中にプラグインがアウトバウンド通信ゼロであることを検証できます。Notion AI ではアウトバウンド通信が本質的に発生 — 検証する対象がありません。',
          '**副処理者リスク：** Notion AI は Notion のサブプロセッサーページに掲載されたモデルプロバイダーに依存しており、それぞれが追加で確認すべき当事者となります。Logseq と Joplin + Ollama は、AI 層に副処理者がありません。',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Notion AI はリクエストのたびにノート内容を Notion のクラウドとそのモデルプロバイダーへ送信する。Logseq + logseq-copilot と Joplin + Jarvis は同じリクエストを localhost:11434/v1 の Ollama へ送るため、内容が端末の外に出ることはない。',
        callouts: [
          {
            type: 'tip',
            text: '「ノートアプリが実際にプライベートか？」の最も明確なテストは、ネットワークを切断して AI 機能を試すことです。Logseq + logseq-copilot + Ollama：完全オフライン動作。Joplin + Jarvis + Ollama：完全オフライン動作。Notion AI：エラーを返します。セットアップ後にこのテストを一度実行して、スタックが期待通りに動作することを確認してください。',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'クラウドなし同期：Git、Syncthing、Joplin Server',
        content:
          '**Logseq と Joplin の両者とも、ノート内容を第三者クラウドに預ける必要のない複数の同期パスを持ちます。** 正しい選択は、ゼロ設定（有料同期）、Git 追跡履歴（開発者向け）、ピアツーピア（サーバーなし）のどれを望むかに依存します。',
        items: [
          '**Logseq — 組み込み Git 同期：** Settings → Sync → Git auto-commit を有効化。Logseq はスケジュールで設定された Git リモートにグラフをコミット。GitHub / GitLab / 自己ホスト型 Gitea で動作。プレーン Markdown コミットにより、履歴が人間に読みやすくなります。',
          '**Logseq — Syncthing（ピアツーピア）：** 各デバイスに Syncthing をインストールし、Logseq グラフフォルダを指します。エンドツーエンド暗号化、中央サーバーなし、第三者なし。デスクトップ間同期に最適。Syncthing-Fork（Android）または Möbius Sync（iOS）がフォルダを最新に保つ場合、Logseq Mobile でも動作。',
          '**Logseq — iCloud Drive：** macOS / iOS で iCloud Drive 内にグラフフォルダを保持。Apple デバイスでの最もクリーンなパス。データは Apple によって保管時暗号化されますが、Apple がキーを保持（ゼロ知識ではない）。',
          '**Logseq Sync（有料 E2EE）：** Logseq チームのエンドツーエンド暗号化同期。トレードオフ：有料（同期込みの Pro プラン、価格は変動 — logseq.com を参照）ですが、モバイルを含むデバイス間で設定不要の E2EE を取得。',
          '**Joplin — Joplin Cloud（有料 E2EE）：** Joplin チームのエンドツーエンド暗号化付きホスト型同期。少ないノート数では無料。有料プランでスケール。EU でホスト。便利で監査向き。',
          '**Joplin — 自己ホスト型 Joplin Server：** NAS / VPS / ホームサーバー上で Joplin Server Docker イメージを実行。クライアント間でエンドツーエンド暗号化、サーバーは暗号文を保存。同期インフラの完全所有を望む組織への最適パス。',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive：** Joplin は任意の WebDAV エンドポイントをサポート、加えて Nextcloud、Dropbox、OneDrive を第一級サポート。常に Joplin の組み込み E2EE を上に有効化 — これらのプロバイダは暗号文のみを見ます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '自己ホスト型 Joplin Server は、第三者クラウドを信頼せずに監査可能なオンプレミス同期を望む組織への答えです。小さな VPS またはホームサーバーで実行し、すべてのクライアントを指し、E2EE を有効化 — サーバーは暗号文のみを保持し、あなたがホストを制御します。これは Notion の自己ホスト（公式にサポートされていない）や Obsidian Sync インフラより大幅に容易です。',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'モバイルプラグインの制約：何が動き、何が動かないか',
        content:
          '**Logseq Mobile も Joplin Mobile も2026年にプラグインをサポートしていません — これは Obsidian と比較して最大の制約です。** モバイルアプリは機能的なキャプチャと読書面ですが、logseq-copilot と Jarvis はデスクトップでのみ動作します。AI ワークフローは、モバイルをキャプチャ用、デスクトップを処理用と仮定する必要があります。',
        items: [
          '**Logseq Mobile（iOS / Android）：** ノートの閲覧、編集、キャプチャ。バックリンクとグラフビューが動作。同期が動作。プラグインは動作しません — logseq-copilot を含む。AI 機能はモバイルで利用不可。',
          '**Joplin Mobile（iOS / Android）：** ノートの閲覧、編集、キャプチャ。タグと検索が動作。同期が動作（E2EE 含む）。プラグインは動作しません — Jarvis を含む。AI 機能はモバイルで利用不可。',
          '**回避策パターン：モバイルでキャプチャ、デスクトップで処理。** モバイルで自由にノートを書く。デスクトップに到達したら、logseq-copilot または Jarvis を実行してキャプチャしたコンテンツを要約、拡張、リンク、クエリ。',
          '**回避策パターン：ホームサーバー + リモートデスクトップ。** 自宅のデスクトップで logseq-copilot または Jarvis を実行し、AI が必要なときに Tailscale + リモートデスクトップ / SSH トンネル経由でモバイルからアクセス。設定コストが追加されます。カジュアルユーザーには稀にしか割に合いません。',
          '**回避策パターン：AI ユースケース用に Obsidian Mobile に切り替える。** Obsidian Mobile はほとんどのプラグインを実行。モバイル AI が重要なら最もシンプルな答え — ツール切り替えのコストで。',
          '**ギャップが存在する理由：** Logseq と Joplin の両者ともプラグインエンジンをデスクトップ専用の Node.js / Electron 文脈で実行しています。モバイルアプリはネイティブ（Logseq Capacitor、Joplin React Native）でプラグインランタイムを組み込んでいません。ギャップを除去するにはプラグインアーキテクチャの書き換えが必要 — どちらのチームも2026年に向けてこれを示唆していません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AI ユースケースがモバイル優先（例：移動中にノートを口述し、すぐに AI に要約してほしい）なら、Logseq と Joplin は現在適切なツールではありません — Obsidian Mobile + LAN Ollama が適切。AI ユースケースがデスクトップ優先でモバイルキャプチャ（より一般的なパターン）なら、Logseq と Joplin は両方とも良く動作し、モバイルの制約は阻害要因ではなく軽微な不便です。',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'AI ガバナンスとデータ主権',
        content:
          '**日本のエンタープライズおよび規制業界のユーザーにとって、Logseq + logseq-copilot + Ollama と Joplin + Jarvis + Ollama は、METI の AI ガバナンスガイドライン2024 に整合する数少ないアーキテクチャの一つです。** ノート内容が責任者のマシンを離れることがないため、クラウド AI 利用時に必要となる委託先管理、データ越境制御、副処理者リスクの議論が、ローカルスタックでは発生しません。このセクションでは、日本固有のコンプライアンス文脈から始め、東アジアおよび APAC、エンタープライズセクター、技術監査の順に整理します。',
        items: [
          '**METI AI ガバナンスガイドライン2024（日本）：** AI システムのデータフローの追跡可能性が求められます。ローカル推論はデータが内部ネットワーク内に留まるため、最も追跡しやすいパターン。エンタープライズ導入時、追加コンプライアンス資料は最小限で済みます。',
          '**APPI（個人情報保護法）：** 第三者提供および委託に関する厳格な要件があります。ローカル LLM 処理は第三者提供にも委託にも該当しないため、これらの要件が AI 層では発生しません。Notion AI を使用する場合、Notion が委託先となり、AI 処理のために再委託先（サブプロセッサー）を利用するため、Notion のデータ処理条件とその再委託先一覧を確認する必要があります。',
          '**データ主権・東アジア：** 日本と韓国の双方とも、機密企業データのクラウド AI 処理に関する規制が強化されつつあります。ローカル LLM は、データ越境のリスクを完全に回避します。',
          '**APAC コンプライアンスパターン：** シンガポール、台湾、香港の金融・医療・法務セクターは、データ越境制限のため多くの SaaS AI サービスを採用できません。Logseq / Joplin + Ollama は、これらの制約下で機能する数少ない構成です。',
          '**規制業界（金融・医療・法務）：** 日本の金融機関、医療機関、法律事務所は、顧客機密データの第三者送信に厳しい制約があります。ローカル LLM スタックは、これらの業界での AI 導入を実現可能にし、内部監査・外部監査の双方で説明しやすい構成です。',
          '**削除の検証可能性：** Notion AI では、削除した内容が保持期間中 AI プロバイダー側に残る場合があります（Notion によれば Enterprise 以外のプランでは最大30日）。ローカル Ollama では、削除は自分のファイルシステム上の削除であり、自分で管理するバックアップや同期コピーも含めて検証できます。',
          '**監査性：** ローカルスタックは監査が容易。Wireshark 等のパケットキャプチャを一度実行し、AI 使用中のアウトバウンド通信がゼロであることを確認・記録します。クラウド AI サービスでは、ベンダーの SOC 2 / ISO 27001 レポートに依存する必要があります。',
          '**日本国内ホスティング（同期サーバーが必要な場合）：** 自己ホスト型 Joplin Server は、AWS Tokyo、Sakura Internet、IDC Frontier、Z.com 等の日本国内インフラ上で実行可能。データ主権が厳しく要求される場合、Logseq には Git または Syncthing が推奨されます（Logseq Sync は米国運営のため）。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '弁解可能な AI 機能ストーリーを必要とする日本のエンタープライズにとって、Logseq または Joplin 上のローカル LLM スタックが最もシンプルな答えです。委託の議論は「Notion とその AI 再委託先を使用、これらの条項で」から「責任者のエンドポイントで動作するローカルソフトウェアを使用、処理者は介在せず」に変わります。コンプライアンスチームの作業は格段に楽になります。',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Notion AI から Logseq または Joplin への移行',
        content:
          '**Notion はネイティブの Markdown エクスポートを提供し、Logseq と Joplin の両者がインポート可能です — Logseq はブロックレベルの構造をよりよく保ち、Joplin は内容を保つがネストされたブロックを平坦化します。** いずれの場合も、移行は一度きりのエクスポート・インポートであり、継続的な同期ではありません。Notion の AI プロバイダーへのページ内容の送信を即座に停止します。',
        numberedItems: [
          '**Notion からエクスポート：** Settings → Settings & members → Settings → 「Export all workspace content」→ 「Markdown & CSV」を選択 → ZIP をダウンロード。エクスポートは1ページあたり1つの .md ファイルと、ネストされたページ用のフォルダを含みます。',
          '**解凍してクリーンアップ：** Notion のエクスポートはファイル名に長いページ ID サフィックスを使用（例：`My Page 1f8b2a3c4d5e6f7g8h9i.md`）。新ツールでファイル名が重要なら、ID を削除する簡単なリネームスクリプトを実行します。',
          '**Logseq インポートパス：** Logseq を開く → File → New Graph → 新しいフォルダを指す → 解凍した Notion ファイルをグラフの `pages/` フォルダにコピー。Logseq が検出します。バックリンク（Notion の `[[Page]]` スタイル）はファイルが一致する場合に維持。Notion と Logseq の両者ともリストスタイルのブロックインデントを使用するため、ブロックレベルのネストが保持されます。',
          '**Joplin インポートパス：** Tools → Import → 「MD - Markdown directory」→ 解凍した Notion フォルダを選択。Joplin は Notion のページ階層を反映したノートブック構造内に、.md ファイルごとに1ノートを作成します。ブロックレベルのネストは平坦化 — Notion のネストされたトグルリストは平坦な Markdown リストになります。',
          '**移行を検証：** 10–20ページをスポットチェック — 内容、リンク、タグが保たれているか確認。Notion データベースを多用していた場合、CSV エクスポートは別。Logseq と Joplin の両者ともこれを構造化データベースではなく平坦ファイルとして扱うため、手動再構成を計画してください。',
          '**Notion AI を停止：** アカウント設定で Notion AI サブスクリプションを無効化。今後の AI 作業はローカルマシン上の logseq-copilot または Jarvis 経由になります。',
          '**プライバシー姿勢を検証：** ネットワークを切断 → 新ツールで AI 機能を実行 → 動作することを確認。これが、移行が目標を達成したことを証明するテストです。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Notion データベースを構造化データとして使用していた場合（プロジェクトトラッカー、CRM 等）、移行は文章ページよりも複雑です。それらの特定のデータベースを Notion に残し（AI なし）、文章中心のコンテンツを Logseq または Joplin に移動することを検討するか、データベースを [AnythingLLM](https://anythingllm.com) の構造化 RAG に移行することを検討してください — そこでローカル LLM がそれらをドキュメントとして照会できます。',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'ワークフロー例：デイリージャーナル、ミーティングノート、リサーチ',
        content:
          '**ローカルスタックを実際に動作させる3つの具体的なワークフロー。** 最初の2つは Logseq 中心（アウトライナー / ジャーナルネイティブ）。3つ目は Joplin 中心（長文ノート）です。',
        items: [
          '**Logseq デイリージャーナル要約：** 終日 → 今日のジャーナルページを開く → `/copilot この日を3つの箇条書きで、決定事項、ブロッカー、明日のアクションに焦点を当てて要約` → 応答がネストされたブロックとして表示。プロンプトを logseq-copilot テンプレートとして保存し、ワンキーストロークで実行できるようにします。',
          '**Logseq 週次レビュー：** 日曜夕方 → `Week 19 review` という名前の新しいページを開く → `/copilot 過去7日間のデイリージャーナルページを、カテゴリごとに3つの箇条書きで要約：進捗、ブロッカー、テーマ` → logseq-copilot はページリンクメカニズム経由で最近のジャーナルページを取得。結果が翌週の計画の種になります。',
          '**Joplin ミーティングノート拡張：** ミーティング中、ノートに大まかな箇条書きをキャプチャ → ミーティング後、全選択 → Tools → Jarvis → 「これらのノートを拡張して構造化」→ 出力が下に置き換えまたは追加。プロンプトを Jarvis プリセットとして保存。',
          '**Joplin リサーチ Q&A：** 50–500件のソースノート（論文、記事、ウェブクリッピング）を1つのノートブックに追加 → Jarvis Notes Database を有効化 → 埋め込みを待つ → Tools → Jarvis → 「Ask Jarvis」→ ソース横断の質問（「どのソースが X を議論しているか？」）。Obsidian Copilot の vault QA に相当しますが Joplin 内です。',
          '**Logseq + Joplin の組み合わせ：** Logseq でキャプチャ（高速、ジャーナルネイティブ）→ 持続的な項目を Joplin にキュレート（恒久参照）。各ツールのネイティブな強みで AI を実行 — Logseq で高速チャット / アウトライン生成、Joplin で埋め込みベースのリサーチ Q&A。',
          '**モバイルキャプチャ、デスクトップ処理：** 日中、Logseq Mobile または Joplin Mobile で自由にノートをキャプチャ（AI なし）。終日デスクトップで、logseq-copilot または Jarvis を実行して要約、リンク、クエリ — AI がオフラインでキャプチャした内容に追いつきます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '「モバイルキャプチャ、デスクトップ処理」パターンは、モバイルプラグインの制約を考えると、2026年の Logseq + Joplin について考える正しい方法です。これは回避策ではなく — ナレッジワークが実際に行われる方法に一致します。モバイルは入力用（アイデアがあり、キャプチャする）。デスクトップは合成用（キャプチャした素材を処理）。ローカル LLM は合成時に参加し、その品質が最も重要な場所です。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある失敗',
        items: [
          '**logseq-copilot または Jarvis を誤ってクラウドプロバイダで設定する。** どちらのプラグインも「OpenAI」をデフォルトプロバイダとして提供します。ローカルのみのセットアップには、カスタム base URL を `http://localhost:11434/v1` に切り替える必要があります。忘れると、プラグインがノートを静かに OpenAI に送信 — 移行した先の失敗モードそのもの。パケットキャプチャで検証してください。',
          '**モバイルでのプラグインサポートを期待する。** Logseq Mobile も Joplin Mobile も2026年にプラグインを実行しません。AI がノートのあるすべての場所で動作すると仮定すると、電車内で初めて要約しようとしたときに壁にぶつかります。1日目からモバイルキャプチャ、デスクトップ処理を計画してください。',
          '**別マシンから `http://localhost:11434/v1` にプラグインを向ける。** localhost はマシンごと。Ollama をデスクトップで実行し Logseq をラップトップで実行する場合、デスクトップの LAN IP（`http://192.168.1.20:11434/v1`）と、`0.0.0.0:11434` にバインドされた Ollama が必要です。',
          '**Joplin Jarvis 埋め込みデータベースを、小さなクォータの無料 WebDAV ティアに同期する。** 埋め込みデータベースは5,000ノートあたり約150–250 MB 成長します。無料ティア（Dropbox 2 GB）はノートブック規模で素早く制限に達します。ノートブックが約5,000ノートを超えたら、自己ホスト型 Joplin Server または有料ティアを計画してください。',
          '**監査パケットキャプチャを一度も実行しない。** 両プラグインともオープンソースで挙動が良いですが、スタックがローカルのみであることの確定的な証明は、Wireshark / Little Snitch / 同等を AI 使用中に実行し、アウトバウンド通信ゼロを検証することのみです。セットアップ後に一度実行し、結果を記録し、先に進んでください。',
          '**Logseq + logseq-copilot を埋め込みベースの検索に使おうとする。** logseq-copilot は2026年時点でグラフ全体の埋め込みインデックスを持ちません。「グラフ全体に質問」が必要なら、Joplin + Jarvis に切り替えるか Obsidian + Smart Connections を使用してください。Logseq はアウトライナーネイティブ AI に優れますが、セマンティック検索には優れません。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          'Logseq — [logseq.com](https://logseq.com) および [github.com/logseq/logseq](https://github.com/logseq/logseq)（オープンソースアウトライナー；AGPL 3.0）。',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot)（コミュニティ製Logseqプラグイン、ライセンス表記なし）。',
          'Joplin — [joplinapp.org](https://joplinapp.org) および [github.com/laurent22/joplin](https://github.com/laurent22/joplin)（オープンソースノートブック；AGPL 3.0）。',
          'Jarvis（Joplin）— [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis)（オープンソース Joplin プラグイン；AGPL 3.0）。',
          'Ollama — [ollama.com](https://ollama.com) および [github.com/ollama/ollama](https://github.com/ollama/ollama)（ローカル LLM ランタイム；MIT）。',
          'Notion AI のセキュリティ対策（プロバイダー、学習、データ保持） — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices)（比較文脈のためのベンダードキュメント）。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Logseq は AI ユーザーにとって Notion を置き換えられますか？',
            a: '文章ページとデイリージャーナルワークフローについては「はい」です。logseq-copilot をインストールし、Ollama を指すように設定すると、Logseq 内でチャット、要約、テンプレートベースの生成が利用可能 — データがマシンを離れることはありません。ギャップは構造化データベース：Notion のデータベースビュー（プロジェクトトラッカー、CRM）にはクリーンな Logseq 等価物がありません。文章中心のユーザーは Notion を完全に置き換え、データベース中心のユーザーは手動再構成を受け入れるか、特定のデータベースを Notion に残しつつ（AI なし）文章を Logseq に移動します。',
          },
          {
            q: 'Joplin はローカル AI プラグインをサポートしていますか？',
            a: 'はい。2026年の推奨プラグインは Jarvis で、ノートブック全体でチャット、要約、埋め込みベースのセマンティック検索を提供します。Jarvis を `http://localhost:11434/v1` の Ollama でチャット用に、`http://localhost:11434/v1` + `nomic-embed-text` で埋め込み用に設定してください。他の Ollama 対応 Joplin プラグインも存在しますが、Jarvis が最も活発に保守され、機能が完成しています。',
          },
          {
            q: 'クラウドなし同期は Logseq と Joplin のどちらが優れていますか？',
            a: 'Joplin の方が広範でより洗練されたクラウドなし同期ストーリーを持ちます。Joplin は自己ホスト型 Joplin Server、WebDAV、Nextcloud、加えて任意のバックエンド上の第一級 E2EE をサポート。Logseq は組み込み Git 同期（開発者向けに優れる）と Syncthing / iCloud Drive で動作しますが、Joplin Server に相当する自己ホスト版がありません。監査可能なオンプレミス同期を望むチームには Joplin Server が良い選択。Git 追跡履歴を望む開発者には Logseq Git 同期が良い選択です。',
          },
          {
            q: 'AI 機能を維持したまま Notion から Logseq に移行できますか？',
            a: '移行は内容を移動しますが、Notion AI サブスクリプションは移動しません。Notion から Markdown としてエクスポートし、Logseq にインポートし、その後 logseq-copilot をインストールして Ollama で設定します — AI 層がローカルで再構築されます。Logseq は Notion のブロックレベルのネストを Joplin よりよく保持します。両ツールともリスト形式のブロックをプリミティブとして使用するためです。Notion AI 機能（自動入力、データベース上のスマートプロパティ）には直接の Logseq 等価物がありません — これらのワークフローは logseq-copilot プロンプトまたはスクリプトで再構築する必要があります。',
          },
          {
            q: 'Logseq は完全にオフラインで動作しますか？',
            a: 'はい。Logseq はクラウドコンポーネントを必須としないローカルデスクトップアプリ。グラフは Markdown ファイルのフォルダ。アプリはローカルでそれらを読み書きします。ネットワークアクセスはリモートへの同期（Git プッシュ、Syncthing ピア検出、Logseq Sync）と、logseq-copilot をクラウド LLM プロバイダに対して実行する場合にのみ必要 — 後者はオプション。Ollama を LLM プロバイダとして使用すると、スタック全体がオフラインで動作します。',
          },
          {
            q: 'Joplin の AI プラグインは Obsidian のものと同じくらい成熟していますか？',
            a: 'Obsidian の方が AI プラグイン数と同時メンテナ数が多い。Joplin はプラグイン数が少ないですが、Jarvis は機能が完成し活発に保守されています — チャット、要約、埋め込みベースの検索を単一プラグインでカバー。ほとんどのユーザーにとって、Jarvis は Joplin のプレーン Markdown ノートブック上で Obsidian Copilot + Smart Connections の組み合わせと同等以上。プラグインの多様性（テンプレートエンジン、キャラクターチャット、MOC ジェネレータ）を求めるパワーユーザーには、Obsidian の方が多くの選択肢があります。',
          },
          {
            q: 'AI 付きのデイリージャーナリングには Logseq と Joplin のどちらが適していますか？',
            a: 'Logseq です。デイリージャーナルは Logseq の組み込みプリミティブ — 毎日自動的にジャーナルページが作成され、ブロックが第一級になり、logseq-copilot 出力がプロンプトの下のネストされたブロックになります。デイリージャーナル AI ワークフロー（終日要約、週次レビュー、気分タグ付け）がネイティブに感じられます。Joplin は月ごとのノートブックと Jarvis プロンプトで再現可能ですが、摩擦が高くなります。',
          },
          {
            q: '同じ vault を複数のデバイスで使用できますか？',
            a: 'はい — 両ツールとも同期層経由でマルチデバイス使用をサポート。Logseq：Git、Syncthing、iCloud Drive、または Logseq Sync。Joplin：Joplin Cloud、自己ホスト型 Joplin Server、WebDAV、Nextcloud、Dropbox、または OneDrive。注意：AI プラグインはデスクトップでのみ動作します。vault 内容はモバイルに同期しますが、logseq-copilot と Jarvis はそこで動作しません。デスクトップ AI、モバイルキャプチャを計画してください。',
          },
          {
            q: 'AI プラグインは Joplin Mobile または Logseq Mobile で動作しますか？',
            a: 'いいえ — どちらのツールも2026年にモバイルでプラグインをサポートしません。Logseq Mobile と Joplin Mobile は同期された vault の読み書き面ですが、プラグインランタイム（Node.js / Electron）がモバイルアプリに存在しません。AI 機能（logseq-copilot、Jarvis）はデスクトップでのみ動作します。モバイル AI が重要なら、選択肢は Obsidian Mobile + LAN Ollama、またはモバイルキャプチャ + デスクトップ処理です。',
          },
          {
            q: 'オープンソースのローカル AI 統合は Notion AI より安全ですか？',
            a: 'アーキテクチャが異なります。Notion AI は設計上ノート内容をサードパーティのモデルプロバイダーに送信します。Notion は、デフォルトでは Notion 自身もそのプロバイダーも顧客データを学習に使用せず、Enterprise ではゼロデータ保持を提供すると説明しています。Logseq + logseq-copilot + Ollama と Joplin + Jarvis + Ollama は、明示的にクラウド LLM プロバイダを設定しない限り、第三者に何も送信しません。APPI 対象データ、医療、法務、ジャーナリズム文脈では、この違いが重要です：ローカルスタックには委託先がなく、国際移転がなく、AI 層の副処理者もありません。監査性もシンプル — 一度のパケットキャプチャで、AI 使用中にアウトバウンド通信が発生するかどうかを確認できます。',
          },
          {
            q: 'Logseq は RAG に対応していますか？ローカルナレッジベースとして機能しますか？',
            a: '2026年時点で標準では非対応です。Logseq には vault 全体の埋め込みインデックスがないため、logseq-copilot はグラフ全体を対象とした検索拡張生成（RAG）を行えません。そのAIは埋め込みではなく、明示的なバックリンクとアクティブページまたは選択ブロックのコンテキストに依存しています。RAG対応の検索可能なローカルナレッジベースが必要な場合は、各ノートを nomic-embed-text または mxbai-embed-large で埋め込み、関連チャンクをチャットに取り込む Joplin + Jarvis を使用してください。Logseq はアウトライナーネイティブな AI（チャットブロック、デイリージャーナル要約）では引き続き強みがありますが、グラフ全体のセマンティックQ&Aには向きません。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Obsidian + ローカル LLM：vault を第二の脳に変える5つのプラグイン（2026）](/ja/power-local-llm/local-llm-with-obsidian-2026) — Obsidian ユーザー向け姉妹記事。これらの読者が典型的に対抗候補として検討するパワーユーザー向け代替。',
          '[ローカル LLM 個人ナレッジベース 2026](/ja/power-local-llm/local-llm-personal-knowledge-base-2026) — Logseq と Joplin が供給する、より広範な PKB アーキテクチャ。RAG 層、キャプチャパイプライン、10K以上のアイテムワークフローをカバー。',
          '[Grammarly と Notion AI をローカル LLM で置き換える（2026）](/ja/power-local-llm/replace-grammarly-notion-ai-with-local) — Notion AI 移行パスに特化した隣接 SaaS 置換ガイド。',
          '[Zapier をローカル AI エージェントで置き換える：月額/月を節約する5つのワークフロー（2026）](/ja/power-local-llm/replace-zapier-with-local-ai-agents) — SaaS 依存を統合する読者向けの隣接生産性スタック置換。',
          '[Khoj レビュー 2026:セルフホスト型AIセカンドブレイン](/ja/power-local-llm/khoj-ai-second-brain-review) — Obsidian と Notion にネイティブ同期する AGPL ライセンスの AI セカンドブレイン。Logseq/Joplin 構成と比較する価値がある代替案。',
          '[2026年最高のローカル LLM](/ja/local-llms/best-local-llms-2026) — logseq-copilot と Jarvis の背後にあるチャットおよび埋め込みモデルを選ぶためのモデル権威。',
          '[ローカル LLM ソフトウェアディレクトリ 2026](/ja/directory) — Logseq、Joplin、Ollama、logseq-copilot、Jarvis のディレクトリエントリ、ライセンスとリンク付き。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-zh.webp',
    title: 'Logseq 与 Joplin 配合本地 LLM：无云同步的智能笔记（2026）',
    seoTitle: 'Logseq + Ollama 本地LLM：RAG与Joplin对比 2026',
    intro:
      '[Logseq](https://logseq.com) 和 [Joplin](https://joplinapp.org) 是 2026 年两款可与本地 LLM 完美集成、无需任何云端往返的开源笔记应用。Logseq 通过 logseq-copilot 插件对接 [Ollama](https://ollama.com)，提供大纲器原生的聊天和每日日志 AI；Joplin 通过 Jarvis 插件对接 Ollama，提供笔记感知聊天、摘要和基于嵌入的检索——这是最接近真正本地 RAG 知识库的方案。两者的默认架构都比 Notion AI 更符合数据安全法和跨境合规要求——Notion 会将页面内容发送至第三方模型提供商；Logseq 和 Joplin 除非您主动配置，否则不发送任何数据。2026 年的硬限制是移动端：Logseq 和 Joplin 都不支持 iOS 或 Android 插件，因此 AI 功能仅在桌面端运行。本指南从 Ollama 配置、RAG/嵌入支持、无云同步路径（含 iOS）、移动兼容性、与 Obsidian 的对比以及从 Notion 的迁移路径对两款工具进行评分。',
    metaDescription:
      'Logseq + Ollama 本地LLM指南：logseq-copilot 插件、RAG 局限对比 Joplin + Jarvis、无云同步及与 Obsidian 的对比。2026 年。',
    twitterDescription:
      '开源笔记 + 无云本地 AI：Logseq（Ollama，无 RAG）对比 Joplin + Jarvis（RAG 知识库）。同步方式、移动端限制、Notion 迁移路径。2026 年。',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4（16GB 以上统一内存）',
      '搭载 RTX 3060 12GB 或 RTX 4060 8GB 的 PC',
      '16GB RAM 的 PC（仅 CPU 回退）',
    ],
    audience:
      '开源笔记用户、注重隐私的知识工作者、受数据安全法或跨境合规要求约束的中国及亚太企业用户、Notion AI 离开者、希望使用 AI 功能但不将笔记发送至 OpenAI 或 Anthropic 的每日日志撰写者。',
    readTime: '阅读约14分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin 本地 LLM 插件',
    targetKeywords: [
      'logseq 本地 llm',
      'joplin 本地 ai',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq ollama 集成',
      'logseq 本地知识库',
      '开源笔记 ai 隐私',
      'notion ai 替代 数据安全法',
    ],
    leadAnswerBlock:
      '**2026 年，对于大多数读者，Logseq + logseq-copilot 或 Joplin + Jarvis 配合 Ollama 是合适的私密 Notion AI 替代方案。** 如果您的工作流以每日日志 + 大纲器为主，选择 Logseq；如果您需要带端到端加密同步的纯 Markdown 笔记，选择 Joplin。两者都通过 `http://localhost:11434/v1` 连接 Ollama，都开箱支持与当前笔记的对话，且都在宽松许可下开源（Logseq AGPL 3.0，Joplin AGPL 3.0——同一系列）。如果您需要在整个笔记本范围内进行 RAG（检索增强生成）驱动的可搜索本地知识库，请选择 Joplin + Jarvis——Logseq 在 2026 年没有全库级嵌入索引，因此默认并非基于 RAG 的知识库。除非您在插件中明确配置云端提供商，否则均不会将笔记内容发送至云端。2026 年的硬限制：iOS 或 Android 上都无插件支持——AI 功能仅在桌面端可用；移动端成为手动捕获面，您将在桌面端用 AI 处理。从 Notion AI 迁移时，Logseq 通过 Notion 原生 Markdown 导出提供更干净的导入路径；Joplin 的 Notion 导入可用但会丢失块级结构。',
    quickAnswerTop: {
      zh: {
        question: '2026 年用于私密本地 LLM 的最佳 Logseq 或 Joplin 插件组合是什么？',
        answer:
          'Logseq + logseq-copilot 或 Joplin + Jarvis 插件，均指向 `http://localhost:11434/v1` 的 Ollama。logseq-copilot 在 Logseq 中添加聊天块和斜杠命令；Jarvis 在 Joplin 中添加聊天、摘要和基于嵌入的问答。两者都是 AGPL 开源插件，都默认仅本地运行，都原生支持 Ollama。2026 年推荐的聊天模型是 Llama 3.2 3B（默认）或 Phi-4 Mini（8GB RAM 系统）。基于嵌入的检索（仅 Joplin Jarvis——Logseq 在 2026 年暂未公开图谱级嵌入插件）使用 nomic-embed-text 或 mxbai-embed-large。移动端插件支持：2026 年两款工具均不可用——AI 功能仅在桌面端运行。',
        bullets: [
          'Logseq + logseq-copilot——大纲器内基于斜杠命令的聊天块。最适合每日日志和图谱工作流。',
          'Joplin + Jarvis 插件——聊天侧边栏、摘要、基于嵌入的语义检索。最适合带强同步的纯 Markdown 笔记。',
          '两款插件都通过 `http://localhost:11434/v1` 对接 Ollama——默认无云端调用。',
          'Logseq 无云同步：内置 Git 或通过 Syncthing/iCloud Drive 的本地文件同步。Joplin 同步：端到端加密的 Joplin Cloud、自托管 Joplin Server，或带 E2EE 的 Nextcloud / WebDAV / Dropbox / OneDrive。',
          '移动端插件限制（2026）：Logseq Mobile 和 Joplin Mobile 都不支持插件。AI 功能仅在桌面端——移动用于捕获，桌面用于处理。',
          'Notion AI 迁移：Logseq 提供更干净的 Markdown 导入路径；Joplin 丢失块级结构但保留内容。两者都在切换瞬间停止向 Notion 的 AI 提供商发送页面内容。',
          '推荐 Ollama 模型：聊天——Llama 3.2 3B 或 Phi-4 Mini；嵌入（仅 Joplin Jarvis）——nomic-embed-text 或 mxbai-embed-large。',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '速览', anchor: '#quick-facts' },
      { label: 'Logseq 还是 Joplin：如何选择？', anchor: '#which-tool' },
      { label: '工具对比表', anchor: '#comparison-table' },
      { label: '与 Ollama 协作的 Logseq AI 插件', anchor: '#logseq-ai' },
      { label: '与 Ollama 协作的 Joplin AI 插件', anchor: '#joplin-ai' },
      { label: '反对 Notion AI 的隐私论据', anchor: '#vs-notion' },
      { label: '无云同步：Git、Syncthing、Joplin Server', anchor: '#sync' },
      { label: '移动端插件限制：哪些可用、哪些不可用', anchor: '#mobile' },
      { label: 'AI 治理与数据主权', anchor: '#gdpr' },
      { label: '从 Notion AI 迁移到 Logseq 或 Joplin', anchor: '#notion-migration' },
      { label: '示例工作流：每日日志、会议记录、研究', anchor: '#workflows' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '来源', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '延伸阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot 是大纲器 / 每日日志用户的推荐组合。** logseq-copilot 在 Logseq 中添加聊天块和斜杠命令，配置对接 `http://localhost:11434/v1` 的 Ollama。最适合已在 Logseq 每日日志页面模型中工作的用户。',
          '**Joplin + Jarvis 是纯 Markdown 笔记用户的推荐组合。** Jarvis 在 Joplin 中添加聊天侧边栏、摘要命令和跨整个笔记本的基于嵌入的语义检索。最适合需要带强端到端加密同步的 Notion 风格笔记本的用户。',
          '**两款工具都在 AGPL 3.0 下开源**——许可对个人和商业使用宽松；唯一限制是若您修改并公开托管时需开源。',
          '**隐私态势在架构层面优于 Notion AI。** Notion AI 按设计将页面内容发送至第三方模型提供商；Logseq 和 Joplin 除非您明确配置云端提供商，否则不发送任何数据。在医疗、法律、新闻和数据安全法监管场景中，这是有意义的区别。',
          '**移动端插件限制是 2026 年最大的约束。** Logseq Mobile 和 Joplin Mobile 都不支持插件。AI 功能仅在桌面端运行——移动端成为捕获面（写笔记），处理（摘要、对话、检索）稍后在桌面端进行。',
          '**无云同步简单直接，但每款工具方式不同。** Logseq 内置 Git 同步，与 Syncthing 或 iCloud Drive 协作顺畅。Joplin 提供端到端加密的 Joplin Cloud、自托管 Joplin Server，或叠加 E2EE 的任何 WebDAV / Nextcloud / Dropbox / OneDrive 后端。以上适用于 Markdown 文件图谱（现作为 Logseq OG 单独维护）；Logseq 自 2.0 版起将图谱存储在数据库中，请确认您所用版本的同步与插件支持。',
          '**Notion AI 迁移是两款工具都能处理的单向操作。** Logseq 导入 Notion Markdown 导出时块级结构保真度更高；Joplin 导入内容但展平嵌套块。迁移后，除非您主动选择，否则笔记不再离开您的设备。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '速览',
        items: [
          '**涉及工具：** Logseq（大纲器，每日日志为主）和 Joplin（纯 Markdown 笔记本）。[Obsidian](https://obsidian.md) 作为参照提及——其专用指南在文末链接。',
          '**主要 AI 插件：** Logseq 用 logseq-copilot；Joplin 用 Jarvis（以及类似的 Ollama 兼容插件）。',
          '**LLM 后端：** Ollama（推荐）位于 `http://localhost:11434/v1`，或任何 OpenAI 兼容的本地端点（[LM Studio](https://lmstudio.ai)、llama.cpp server、vLLM）。',
          '**推荐聊天模型：** Llama 3.2 3B、Phi-4 Mini、Gemma 3 4B（16GB RAM 系统）；Qwen3 1.7B（8GB RAM）。',
          '**推荐嵌入模型（仅 Joplin Jarvis）：** nomic-embed-text（768 维，速度快）、mxbai-embed-large（1024 维，更精确）。',
          '**许可：** Logseq AGPL 3.0；Joplin AGPL 3.0；logseq-copilot 未注明许可证（jarodise 开发的社区插件，最后更新于 2025 年 1 月 10 日）；Jarvis（Joplin）AGPL 3.0。',
          '**同步路径：** Logseq——内置 Git、Syncthing、iCloud Drive、Logseq Sync（付费）。Joplin——Joplin Cloud（付费，E2EE）、自托管 Joplin Server、WebDAV、Nextcloud、Dropbox、OneDrive（全部支持 E2EE）。',
          '**移动端插件：** 2026 年两款工具都不支持——AI 仅在桌面端。',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq 还是 Joplin：如何选择？',
        content:
          '**如果您的笔记工作流以每日日志或图谱为主，选 Logseq；如果您的笔记是带强同步需求的纯 Markdown 文档，选 Joplin。** 两款工具的心智模型不同——Logseq 是带双向链接和默认每日日志捕获面的大纲器；Joplin 是带标签、搜索和端到端加密同步的 Markdown 文件笔记本。2026 年的 AI 插件生态反映了这一点：logseq-copilot 嵌入大纲器块；Jarvis 嵌入 Joplin 侧边栏。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot 适合大纲器 / 每日日志工作流；Joplin + Jarvis 适合带强端到端加密同步的纯 Markdown 笔记本工作流。',
          },
          {
            type: 'plain-terms',
            text: '两款工具都是 Notion AI 的私密替代品。选择主要取决于您如何写笔记。Logseq 把笔记当作嵌套要点处理，自动给您一个每日日志页面——适合公开思考、带时间戳的捕获和图谱式交叉引用。Joplin 把笔记当作笔记本中的完整 Markdown 文档处理——适合长文写作、结构化文档和需要加密同步的设备。两者都通过 Ollama 与本地 LLM 协作，都开源，都在您从 Notion 切换的瞬间停止向第三方发送数据。',
          },
        ],
        decisionBlock: {
          title: '决定：Logseq 还是 Joplin？',
          localIf: [
            '您撰写每日日志，希望 AI 摘要 / 聚类 / 链接每日内容 → Logseq + logseq-copilot',
            '您需要图谱风格反向链接和大纲器块与内联聊天 → Logseq + logseq-copilot',
            '您撰写较长的 Markdown 笔记（研究、文档、草稿）→ Joplin + Jarvis',
            '您需要跨设备的端到端加密同步 → Joplin（E2EE 体验更好）',
            '您需要跨整个笔记本的基于嵌入的语义检索 → Joplin + Jarvis（Logseq 在 2026 年无对应方案）',
            '您从 Notion 迁移且需要最干净的块级保真度 → Logseq',
          ],
          cloudIf: [
            '您需要在 iOS 或 Android 上使用 AI 功能（不只是捕获）→ 2026 年两款工具均不支持移动端插件；考虑 Obsidian Mobile + 通过 Tailscale 的 LAN Ollama',
            '您需要同一 vault 的实时多用户协作 → Logseq 和 Joplin 都设计为单用户；协作编辑不在其模型中',
            '您需要每次聊天回复都达到 GPT-5.5 质量 → 云端等同方案（本地堆栈约为 70% 的能力）',
          ],
          quick: [
            '每日日志 + 大纲器：Logseq + logseq-copilot',
            '纯 Markdown 笔记本 + E2EE 同步：Joplin + Jarvis',
            '移动端 AI 功能：2026 年不可行——移动端捕获，桌面端处理',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '一种常见模式是同时运行两款：Logseq 用于每日日志和快速捕获（全部时间戳化），Joplin 用于持久参考笔记（较长、带标签、加密同步）。两款工具不共享数据库，但都不重——同时运行总共增加约 200–400 MB RAM。Logseq 用于"思考"，Joplin 用于"知识"，本地 LLM 在两者中均可用。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: '工具对比表',
        content:
          '**最重要的四个维度：AI 插件深度、无云同步、移动端插件支持、最佳工作流。** Obsidian 作为参照纳入——比较三款的读者也应阅读文末链接的 Obsidian 专属指南。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq 在大纲器原生 AI 和 Git 同步领先；Joplin 在端到端加密同步和基于嵌入的检索领先；Obsidian 在插件广度领先，代价是付费同步和非 OSI 许可。',
          },
        ],
        columns: ['工具', 'AI 插件', '同步（无云）', '移动端', '最适合'],
        rows: [
          { '工具': '[Logseq](https://logseq.com)', 'AI 插件': 'logseq-copilot（聊天块、斜杠命令）、GPT-3 插件变体', '同步（无云）': '内置 Git、Syncthing、iCloud Drive、Logseq Sync（付费 E2EE）', '移动端': '提供移动应用；移动端不支持插件（2026）', '最适合': '每日日志 + 大纲器工作流' },
          { '工具': '[Joplin](https://joplinapp.org)', 'AI 插件': 'Jarvis（聊天、摘要、基于嵌入的问答）、[Ollama](https://ollama.com) 兼容集成', '同步（无云）': 'Joplin Cloud（付费 E2EE）、自托管 Joplin Server、WebDAV、Nextcloud、Dropbox、OneDrive（全部支持 E2EE）', '移动端': '提供移动应用；移动端不支持插件（2026）', '最适合': 'Markdown 笔记本 + E2EE 同步' },
          { '工具': '[Obsidian](https://obsidian.md)（参照）', 'AI 插件': 'Smart Connections、Copilot、Text Generator、Local GPT、BMO Chatbot', '同步（无云）': 'Git、Syncthing、iCloud Drive、Obsidian Sync（付费 E2EE）', '移动端': '移动应用支持大多数插件；需 LAN 访问 Ollama', '最适合': '使用付费插件 / 付费同步的高级用户' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot 与 Joplin + Jarvis 对比：只有 Joplin 支持基于嵌入的 RAG 语义搜索（nomic-embed-text、mxbai-embed-large）；两者在 2026 年均不支持移动端 AI 插件。',
        callouts: [
          {
            type: 'tip',
            text: '移动端插件列是 2026 年最大的差异化要素。Obsidian Mobile 在 Ollama 可通过 LAN 或 Tailscale 访问时运行大多数插件（含 Smart Connections 和 Copilot）。Logseq Mobile 和 Joplin Mobile 完全不运行插件——AI 功能严格限于桌面端。如果移动 AI 重要，请规划移动端捕获 + 桌面端处理，或考虑 Obsidian Mobile。',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: '与 Ollama 协作的 Logseq AI 插件',
        content:
          '**2026 年推荐的 Logseq AI 插件是 logseq-copilot——与 Copilot for Obsidian 同一作者，配置指向 Ollama。** 它在 Logseq 大纲器内直接添加聊天块（`/copilot` 斜杠命令）、内联重写和日志感知提示词。Logseq 在 2026 年暂未提供 Smart Connections（vault 级嵌入索引）的等价方案，因此图谱级语义链接仍不是已解决的问题。',
        items: [
          '**功能：** 通过斜杠命令的聊天块、内联内容生成、能将当前页面或所选块作为上下文的日志感知提示词。',
          '**安装：** 设置 → 插件 → Marketplace → 搜索 "logseq-copilot" → 安装 + 启用。 作者：jarodise。自 2025 年 1 月 10 日起未再更新。',
          '**Ollama 配置：** 设置 → logseq-copilot → API Provider → "Custom OpenAI" 或 "Ollama" → API base URL `http://localhost:11434/v1` → 模型 `llama3.2:3b`（或任何 Ollama 模型名）。',
          '**斜杠命令：** 在任何块中输入 `/copilot` 启动对话。输出以嵌套块形式出现在提示词下方——大纲器原生，因此回复成为一等大纲内容。',
          '**基于选择的提示词：** 选中块 → 运行自定义提示词模板（"将这些总结为三个要点"）→ 结果附加到所选内容下方。',
          '**每日日志集成：** 将模板指向每日日志页面 → 日终摘要、周回顾问题或反向链接扩展成为单击操作。',
          '**Logseq 是基于 RAG 的本地知识库吗？不是——默认并非如此。** 2026 年没有图谱级嵌入索引。Logseq 反向链接保持显式；跨页面的语义（RAG 式）发现尚不被任何开源 Logseq 插件支持。若需要支持 RAG 的本地知识库，请改用 Joplin + Jarvis。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'logseq-copilot 输出就是块——与 Logseq 中所有其他内容相同的原语。这是相对于 Obsidian 的关键优势：AI 回复不是浮动的侧边栏文本，而是您可以反向链接、标签、查询和重新编辑的图谱节点。大量使用 `/copilot` 进行捕获，然后像处理其他笔记一样重构回复块。',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: '与 Ollama 协作的 Joplin AI 插件',
        content:
          '**2026 年推荐的 Joplin AI 插件是 Jarvis——它在整个笔记本上提供聊天、摘要和基于嵌入的语义检索，全部可配置使用 Ollama。** Jarvis 是 Joplin 最接近 Smart Connections + Copilot for Obsidian 组合的方案：一个插件、一份配置、两个职能。',
        items: [
          '**功能：** 聊天侧边栏、跨整个笔记本的 "Ask Jarvis" 命令（基于嵌入的检索）、摘要所选笔记、从提示词生成笔记、对选择应用自定义提示词。',
          '**安装：** 工具 → 选项 → 插件 → 搜索 "Jarvis" → 安装 + 启用。作者：Alon Bukai。',
          '**Ollama 配置（聊天）：** 选项 → Jarvis → Model Provider → "OpenAI" 带自定义 base URL → URL `http://localhost:11434/v1` → 模型 `llama3.2:3b` → API key 为任意非空字符串（Ollama 忽略）。',
          '**Ollama 配置（嵌入）：** 选项 → Jarvis → Notes Database → 启用 Database → Embedding Model → "OpenAI" 带自定义 base URL → URL `http://localhost:11434/v1` → 模型 `nomic-embed-text`。',
          '**初始索引：** Jarvis 首次启用时嵌入数据库中的每条笔记。Mac M3 Pro + nomic-embed-text 时间：1K 笔记约 3 分钟、5K 笔记约 15 分钟、10K 笔记约 35 分钟。保存时重新嵌入为增量。',
          '**"Ask Jarvis" 工作流：** 工具 → Jarvis → Ask Jarvis → 输入问题 → Jarvis 通过嵌入相似度检索相关笔记并将块加上您的问题发送给聊天模型。等同于 Copilot for Obsidian 的 vault QA。',
          '**最适合：** 希望在 Joplin 中用单个插件覆盖聊天 + 检索、无需管理两个独立插件的用户。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis 将嵌入数据库存储在 Joplin 的 SQLite 数据库中。数据库文件每嵌入 5,000 条笔记（使用 nomic-embed-text）增长约 150–250 MB。如果通过 Joplin Cloud 或 WebDAV 同步 Joplin 配置文件，嵌入数据库包含在同步内——请规划带宽和同步时间成本。使用 Joplin 的 E2EE 时，嵌入数据库本身在传输中加密。',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: '反对 Notion AI 的隐私论据',
        content:
          '**Notion AI 按设计将页面内容发送至第三方模型提供商——这是架构而非配置选择。** 当您在页面上使用 Notion AI 功能时，Notion 会将页面内容发送给处理该请求的模型提供商，并通过 Notion 返回响应。Notion 声明，默认情况下 Notion 及其 AI 提供商均不会使用客户数据训练模型，且在其 Enterprise 方案中大多数模型提供零数据留存（其他方案中，提供商最多留存数据 30 天）。但数据仍会离开您的设备，受 Notion 及其提供商的条款约束，而非您的本地文件系统。对于受监管场景中的用户（医疗、法律、金融咨询、新闻、数据安全法覆盖的中国数据），这是任何设置都无法消除的结构性差异。',
        items: [
          '**Notion AI 架构：** 笔记离开您的设备，由 Notion 使用的模型提供商处理（当前名单见 Notion 的子处理方页面），受 Notion 数据处理条款约束——但仍在您的基础设施之外。',
          '**Logseq + logseq-copilot 架构：** Logseq 作为本地应用运行，插件将提示词发送至您的本地 Ollama，除非您在插件中明确配置云端提供商，否则没有笔记内容到达第三方。',
          '**Joplin + Jarvis 架构：** Joplin 作为本地应用运行，Jarvis 将提示词发送至您的本地 Ollama，嵌入生成本地运行，除非您在 Jarvis 中明确配置云端提供商，否则没有笔记内容到达第三方。',
          '**数据驻留：** 使用 Logseq 或 Joplin + Ollama，笔记内容的每一字节都留在您的设备上。使用 Notion AI 时，笔记内容会发送至 Notion 的服务器和模型提供商；其运营地点请查阅 Notion 的子处理方名单。',
          '**审计跟踪：** 使用本地 LLM，您可以在安装后运行一次抓包（Wireshark、Little Snitch 等）并验证插件在 AI 使用期间零出站调用。使用 Notion AI 时，出站调用是必然的——没什么可验证的。',
          '**子处理方风险：** Notion AI 依赖 Notion 子处理方页面列出的模型提供商，每一家都是需要额外审查的第三方。Logseq 和 Joplin + Ollama 在 AI 层没有子处理方。',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Notion AI 在每次请求时都会将笔记内容发送到 Notion 的云端及其模型提供商；Logseq + logseq-copilot 和 Joplin + Jarvis 将同样的请求发送到 localhost:11434/v1 上的 Ollama，内容永远不会离开设备。',
        callouts: [
          {
            type: 'tip',
            text: '"我的笔记应用真的私密吗？" 最清晰的测试是断开网络后试用 AI 功能。Logseq + logseq-copilot + Ollama：完全离线工作。Joplin + Jarvis + Ollama：完全离线工作。Notion AI：返回错误。设置后执行一次这个测试，确认您的堆栈如预期工作。',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: '无云同步：Git、Syncthing、Joplin Server',
        content:
          '**Logseq 和 Joplin 都拥有多条无需信任第三方云端处理笔记内容的同步路径。** 正确选择取决于您是想零配置（付费同步）、Git 跟踪历史（对开发者友好）还是点对点（无服务器）。',
        items: [
          '**Logseq——内置 Git 同步：** 设置 → Sync → 启用 Git auto-commit。Logseq 按时间表将图谱提交至配置的 Git 远程。可与 GitHub / GitLab / 自托管 Gitea 协作。纯 Markdown 提交使历史对人类可读。',
          '**Logseq——Syncthing（点对点）：** 在每台设备上安装 Syncthing 并指向 Logseq 图谱文件夹。端到端加密、无中央服务器、无第三方。桌面间同步极佳；当 Syncthing-Fork（Android）或 Möbius Sync（iOS）保持文件夹同步时，可在 Logseq Mobile 上工作。',
          '**Logseq——iCloud Drive：** 将图谱文件夹保留在 macOS / iOS 的 iCloud Drive 中。Apple 设备上最干净的路径；数据由 Apple 静态加密但 Apple 持有密钥（非零知识）。',
          '**Logseq Sync（付费 E2EE）：** Logseq 团队的端到端加密同步。权衡：付费（含同步的 Pro 等级，定价变动——查看 logseq.com），但获得跨设备零配置 E2EE，含移动端。',
          '**Joplin——Joplin Cloud（付费 E2EE）：** Joplin 团队的带端到端加密的托管同步。少量笔记免费；付费等级按规模扩展。托管在欧盟。便利且对审计友好。',
          '**Joplin——自托管 Joplin Server：** 在 NAS / VPS / 家庭服务器上运行 Joplin Server Docker 镜像。客户端到客户端的端到端加密；服务器存储密文。组织希望完全拥有同步基础设施时的最佳路径。',
          '**Joplin——WebDAV / Nextcloud / Dropbox / OneDrive：** Joplin 支持任何 WebDAV 端点，加上对 Nextcloud、Dropbox、OneDrive 的一等支持。始终在其上启用 Joplin 内置 E2EE——这些提供商只能看到密文。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '自托管 Joplin Server 是组织希望可审计的本地同步而不信任第三方云端时的答案。在小型 VPS 或家庭服务器上运行，将所有客户端指向它，启用 E2EE——服务器只持有密文，您控制主机。这比自托管 Notion（未官方支持）或 Obsidian Sync 基础设施简单得多。',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: '移动端插件限制：哪些可用、哪些不可用',
        content:
          '**Logseq Mobile 和 Joplin Mobile 在 2026 年都不支持插件——这是相对于 Obsidian 的最大限制。** 移动应用是功能性的捕获和阅读面，但 logseq-copilot 和 Jarvis 仅在桌面端运行。任何 AI 工作流都必须假设移动用于捕获、桌面用于处理。',
        items: [
          '**Logseq Mobile（iOS / Android）：** 查看、编辑和捕获笔记；反向链接和图谱视图可用；同步可用。插件不运行——含 logseq-copilot。移动端 AI 功能不可用。',
          '**Joplin Mobile（iOS / Android）：** 查看、编辑和捕获笔记；标签和搜索可用；同步可用（含 E2EE）。插件不运行——含 Jarvis。移动端 AI 功能不可用。',
          '**应对模式：移动端捕获、桌面端处理。** 在移动端自由地写笔记。当您到达桌面端时，运行 logseq-copilot 或 Jarvis 来摘要、扩展、链接或查询捕获的内容。',
          '**应对模式：家庭服务器 + 远程桌面。** 在家用桌面端运行 logseq-copilot 或 Jarvis，需要 AI 时通过 Tailscale + 远程桌面 / SSH 隧道从移动端访问该桌面。增加配置成本；对休闲用户很少值得。',
          '**应对模式：切换到 Obsidian Mobile 用于 AI 用例。** Obsidian Mobile 运行大多数插件。如果移动 AI 关键，这是最简答案——代价是更换工具。',
          '**为何存在这一限制：** Logseq 和 Joplin 都将插件引擎作为仅桌面的 Node.js / Electron 上下文运行。移动应用为原生（Logseq Capacitor、Joplin React Native），不嵌入插件运行时。移除限制需要重写插件架构——两个团队都未在 2026 年表明此意向。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '如果您的 AI 用例以移动为先（例如，在移动中口述笔记并希望 AI 立即摘要），Logseq 和 Joplin 目前不是合适工具——Obsidian Mobile + LAN Ollama 才是。如果您的 AI 用例以桌面为先且伴随移动捕获（更常见模式），Logseq 和 Joplin 都工作良好，移动限制只是轻微不便而非阻碍。',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'AI 治理与数据主权',
        content:
          '**对于中国及亚太区域的企业用户，Logseq + logseq-copilot + Ollama 与 Joplin + Jarvis + Ollama 是少数与数据安全法和跨境合规要求保持一致的架构之一。** 笔记内容从不离开数据控制方的设备，因此在使用云端 AI 时所需的处理方管理、跨境数据控制、子处理方风险讨论，在本地堆栈中完全不存在。本节按中国监管、亚太框架和大型企业部署的顺序整理。',
        items: [
          '**中国（《数据安全法》）：** 2021 年《数据安全法》要求企业对涉及国家安全和关键基础设施的数据实施严格的存储和传输控制。本地 LLM 推理完全符合数据本地化要求——笔记数据始终保留在用户设备上，不进行跨境传输。Qwen3 1.7B（阿里巴巴出品）作为本地默认模型时，特别适合处理中文内容的中国企业，无需依赖境外推理服务。',
          '**亚太地区（数据跨境）：** 新加坡、香港、台湾的金融和医疗机构受到严格的数据跨境限制。Logseq / Joplin + Ollama 是符合这些跨境框架的少数 SaaS AI 替代方案之一。日韩的合规要求也类似——对云端 AI 处理机密数据的限制日益严格，本地推理完全规避此类风险。',
          '**企业部署：** 中国大型银行、医院、律师事务所对客户机密数据的第三方传输有严格限制。本地 LLM 堆栈使这些行业能够采用 AI 工具，同时符合内部审计和外部监管要求。自托管 Joplin Server 可在阿里云、腾讯云、华为云等中国境内基础设施上运行——为强制要求境内托管的部署提供清晰路径。',
          '**数据本地化合规：** 跨境数据流是云端 AI 服务的核心合规挑战。本地推理完全消除跨境流——所有数据处理在用户设备内完成。无需签署跨境传输协议、无需进行传输影响评估。',
          '**删除可验证性：** 使用 Notion AI 时，已删除的内容可能在保留期内仍存在于 AI 提供商处（Notion 声明非 Enterprise 方案最多 30 天）。使用本地 Ollama 时，删除即您自己文件系统上的删除，包括您所控制的任何备份和同步副本。',
          '**可审计性：** 本地堆栈更易审计。运行一次抓包，验证 AI 使用期间零出站流量，记录结果。云端 AI 服务需要依赖供应商的 SOC 2 / ISO 27001 报告。',
          '**境内托管选项（当同步涉及服务器时）：** 自托管 Joplin Server 可运行在阿里云、腾讯云、华为云等中国境内基础设施上。对于受跨境数据流限制的部署，避免使用 Logseq Sync（美国运营），优先选择 Git 或 Syncthing。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '对于在数据安全法或行业监管框架下需要可辩护 AI 功能策略的组织，Logseq 或 Joplin 上的本地 LLM 堆栈是最简答案。讨论从"使用 Notion 及其 AI 子处理方，包含以下条款"转变为"使用在数据控制方端点上运行的本地软件，无第三方处理方涉及"。合规团队的工作变得显著容易。',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: '从 Notion AI 迁移到 Logseq 或 Joplin',
        content:
          '**Notion 提供原生 Markdown 导出，Logseq 和 Joplin 都可导入——Logseq 块级结构保留更好，Joplin 保留内容但展平嵌套块。** 无论哪种方式，迁移都是一次性导出 - 导入，而非持续同步，且立即停止向 Notion 的 AI 提供商发送页面内容。',
        numberedItems: [
          '**从 Notion 导出：** 设置 → 设置和成员 → 设置 → "导出所有工作区内容" → 选择 "Markdown & CSV" → 下载 ZIP。导出包含每页一个 .md 文件加上嵌套页面的文件夹。',
          '**解压和清理：** Notion 的导出在文件名中使用长页面 ID 后缀（例如，`My Page 1f8b2a3c4d5e6f7g8h9i.md`）。如果文件名对您的新工具重要，运行快速重命名脚本删除 ID。',
          '**Logseq 导入路径：** 打开 Logseq → 文件 → 新图谱 → 指向新文件夹 → 将解压的 Notion 文件复制到图谱的 `pages/` 文件夹。Logseq 识别它们；当文件匹配时反向链接（Notion 的 `[[Page]]` 风格）保留。块级嵌套保留，因为 Notion 和 Logseq 都使用列表风格的块缩进。',
          '**Joplin 导入路径：** 工具 → 导入 → "MD - Markdown directory" → 选择解压的 Notion 文件夹。Joplin 在反映 Notion 页面层级的笔记本结构内为每个 .md 文件创建一条笔记。块级嵌套展平——Notion 的嵌套切换列表变为扁平 Markdown 列表。',
          '**验证迁移：** 抽查 10–20 页——确认内容、链接和标签保留。如果您大量使用过 Notion 数据库，CSV 导出是单独的；Logseq 和 Joplin 都将其作为扁平文件而非结构化数据库处理，因此请规划一些手动重构。',
          '**停止 Notion AI：** 在账户设置中禁用 Notion AI 订阅。未来的 AI 工作通过本地设备上的 logseq-copilot 或 Jarvis 进行。',
          '**验证隐私态势：** 断开网络 → 在新工具中运行 AI 功能 → 确认它们工作。这是证明迁移已达成目标的测试。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果您将 Notion 数据库用作结构化数据（项目跟踪器、CRM 等），迁移比纯散文页面更复杂。考虑将这些特定数据库保留在 Notion 中（无 AI），同时将散文内容移至 Logseq 或 Joplin——或将数据库迁移至 [AnythingLLM](https://anythingllm.com) 的结构化 RAG，本地 LLM 可作为文档查询它们。',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: '示例工作流：每日日志、会议记录、研究',
        content:
          '**展示本地堆栈实际运作的三个具体工作流。** 前两个以 Logseq 为中心（大纲器 / 日志原生）；第三个以 Joplin 为中心（较长笔记）。',
        items: [
          '**Logseq 每日日志摘要：** 日终 → 打开今天的日志页面 → `/copilot 用三个要点总结这一天，聚焦于决定、阻碍和明天的行动` → 回复以嵌套块形式出现。将提示词保存为 logseq-copilot 模板，实现单击运行。',
          '**Logseq 周回顾：** 周日傍晚 → 打开名为 `第 19 周回顾` 的新页面 → `/copilot 将过去 7 天的每日日志页面按类别用 3 个要点总结：进展、阻碍、主题` → logseq-copilot 通过页面链接机制检索最近的日志页面。结果成为下周计划的起点。',
          '**Joplin 会议记录扩展：** 会议期间，在一条笔记中捕获粗略要点 → 会议后，全选 → 工具 → Jarvis → "扩展并构建这些笔记" → 输出替换或附加在下方。将提示词保存为 Jarvis 预设。',
          '**Joplin 研究问答：** 将 50–500 条来源笔记（论文、文章、网络剪辑）放入单个笔记本 → 启用 Jarvis Notes Database → 等待嵌入 → 工具 → Jarvis → "Ask Jarvis" → 提问跨来源问题（"哪些来源讨论 X？"）。等同于 Obsidian Copilot vault QA，但在 Joplin 内。',
          '**Logseq + Joplin 组合：** 在 Logseq 中捕获（快速、日志原生）→ 将持久项目整理到 Joplin（永久参考）。在每款工具上为其原生优势运行 AI——在 Logseq 中快速聊天 / 大纲生成，在 Joplin 中基于嵌入的研究问答。',
          '**移动捕获、桌面处理：** 白天，在 Logseq Mobile 或 Joplin Mobile 上自由地捕获笔记（无 AI）。日终在桌面端，运行 logseq-copilot 或 Jarvis 来摘要、链接和查询——AI 赶上您离线捕获的内容。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '"移动捕获、桌面处理" 模式在 2026 年是考虑 Logseq + Joplin 的正确方式，考虑到移动端插件限制。这不是应对——而是知识工作实际发生的方式。移动用于输入（您有想法，您捕获它）。桌面用于综合（您处理捕获的素材）。本地 LLM 在综合时加入，正是其质量最重要的位置。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**意外用云端提供商配置 logseq-copilot 或 Jarvis。** 两款插件都将 "OpenAI" 作为默认提供商。仅本地设置需要切换到指向 `http://localhost:11434/v1` 的自定义 base URL。忘记意味着插件静默向 OpenAI 发送笔记——正是您从中迁移的失败模式。用抓包验证。',
          '**期望移动端有插件支持。** Logseq Mobile 和 Joplin Mobile 在 2026 年都不运行插件。如果您假设 AI 可在笔记到达的任何地方工作，那么第一次在火车上尝试摘要时就会撞墙。从第一天起规划移动端捕获、桌面端处理。',
          '**从另一台机器指向 `http://localhost:11434/v1`。** localhost 是按机器算的。如果在桌面端运行 Ollama 而在笔记本上运行 Logseq，您需要桌面端的局域网 IP（`http://192.168.1.20:11434/v1`）加上绑定到 `0.0.0.0:11434` 的 Ollama。',
          '**将 Joplin Jarvis 嵌入数据库同步到配额小的免费 WebDAV 等级。** 嵌入数据库每 5,000 条笔记增长约 150–250 MB。免费等级（Dropbox 2 GB）在笔记本规模下很快达到限制。当笔记本超过约 5,000 条时，规划自托管 Joplin Server 或付费等级。',
          '**不运行一次审计抓包。** 两款插件都开源且表现良好，但您的堆栈仅在本地的最终证明是在 AI 使用期间运行 Wireshark / Little Snitch / 等同工具，验证零出站流量。设置后执行一次，记录结果，继续前进。',
          '**尝试将 Logseq + logseq-copilot 用于基于嵌入的检索。** logseq-copilot 在 2026 年没有图谱级嵌入索引。如果您需要 "询问我的整个图谱"，切换到 Joplin + Jarvis 或使用 Obsidian + Smart Connections。Logseq 在大纲器原生 AI 上出色，而非语义检索。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Logseq——[logseq.com](https://logseq.com) 和 [github.com/logseq/logseq](https://github.com/logseq/logseq)（开源大纲器；AGPL 3.0）。',
          'logseq-copilot——[github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot)（社区 Logseq 插件，未注明许可证）。',
          'Joplin——[joplinapp.org](https://joplinapp.org) 和 [github.com/laurent22/joplin](https://github.com/laurent22/joplin)（开源笔记本；AGPL 3.0）。',
          'Jarvis（Joplin）——[github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis)（开源 Joplin 插件；AGPL 3.0）。',
          'Ollama——[ollama.com](https://ollama.com) 和 [github.com/ollama/ollama](https://github.com/ollama/ollama)（本地 LLM 运行时；MIT）。',
          'Notion AI 安全实践（提供商、训练、留存）——[notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices)（用于比较上下文的供应商文档）。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Logseq 能为 AI 用户替代 Notion 吗？',
            a: '散文页面和每日日志工作流可以。安装 logseq-copilot，指向 Ollama，您就在 Logseq 中拥有聊天、摘要和基于模板的生成——没有数据离开您的设备。差距是结构化数据库：Notion 的数据库视图（项目跟踪器、CRM）没有干净的 Logseq 对应。散文为主的用户完全替代 Notion；数据库为主的用户要么接受手动重构，要么将特定数据库保留在 Notion 中（无 AI），同时将散文移至 Logseq。',
          },
          {
            q: 'Joplin 支持本地 AI 插件吗？',
            a: '是。2026 年推荐的插件是 Jarvis，它在整个笔记本上提供聊天、摘要和基于嵌入的语义检索。配置 Jarvis 使用 `http://localhost:11434/v1` 的 Ollama 作为聊天，使用 `http://localhost:11434/v1` 加 `nomic-embed-text` 作为嵌入。其他 Ollama 兼容的 Joplin 插件存在但 Jarvis 维护最活跃且最完整。',
          },
          {
            q: '哪个无云同步更好——Logseq 还是 Joplin？',
            a: 'Joplin 拥有更广和更精致的无云同步故事。Joplin 支持自托管 Joplin Server、WebDAV、Nextcloud，加上任何后端之上的一等 E2EE。Logseq 内置 Git 同步（对开发者优秀）并与 Syncthing 或 iCloud Drive 协作，但缺少 Joplin Server 的自托管对应方案。对于希望可审计本地同步的团队，Joplin Server 是更好路径；对于希望 Git 跟踪历史的开发者，Logseq Git 同步是更好路径。',
          },
          {
            q: '我能从 Notion 迁移到 Logseq 并保留 AI 功能吗？',
            a: '迁移移动内容，而非 Notion AI 订阅。从 Notion 导出为 Markdown，导入 Logseq，然后安装 logseq-copilot 并用 Ollama 配置——AI 层在本地重建。Logseq 比 Joplin 更好地保留 Notion 的块级嵌套，因为两款工具都使用列表缩进的块作为原语。Notion AI 功能（自动填充、数据库的智能属性）没有直接的 Logseq 对应——这些工作流需要用 logseq-copilot 提示词或脚本重建。',
          },
          {
            q: 'Logseq 完全离线工作吗？',
            a: '是。Logseq 是无需云端组件的本地桌面应用。图谱是 Markdown 文件的文件夹；应用在本地读写。仅在同步到远程（Git push、Syncthing 对等发现、Logseq Sync）和将 logseq-copilot 对接云端 LLM 提供商时需要网络——后者可选。使用 Ollama 作为 LLM 提供商时，整个堆栈在离线下运行。',
          },
          {
            q: 'Joplin 的 AI 插件和 Obsidian 一样成熟吗？',
            a: 'Obsidian 有更多 AI 插件和更多并发维护者。Joplin 插件较少但 Jarvis 功能完整且活跃维护——在单插件中覆盖聊天、摘要和基于嵌入的检索。对于多数用户，Jarvis 在 Joplin 的纯 Markdown 笔记本上等于或超过 Obsidian Copilot + Smart Connections 组合；对于希望插件多样性（模板引擎、角色聊天、MOC 生成器）的高级用户，Obsidian 仍有更多选项。',
          },
          {
            q: 'AI 加每日日志哪个更好——Logseq 还是 Joplin？',
            a: 'Logseq。每日日志是 Logseq 中的内置原语——每天自动获得日志页面、块成为一等公民、logseq-copilot 输出成为提示词下方的嵌套块。每日日志 AI 工作流（日终摘要、周回顾、心情标签）感觉原生。Joplin 能用按月笔记本和 Jarvis 提示词复制，但摩擦更高。',
          },
          {
            q: '我能在多个设备上使用同一 vault 吗？',
            a: '是——两款工具都通过同步层支持多设备使用。Logseq：Git、Syncthing、iCloud Drive 或 Logseq Sync。Joplin：Joplin Cloud、自托管 Joplin Server、WebDAV、Nextcloud、Dropbox 或 OneDrive。注意：AI 插件仅在桌面端运行。vault 内容同步到移动端，但 logseq-copilot 和 Jarvis 不在那里运行。规划桌面 AI、移动捕获。',
          },
          {
            q: 'AI 插件能与 Joplin Mobile 或 Logseq Mobile 协作吗？',
            a: '不能——两款工具在 2026 年都不支持移动端插件。Logseq Mobile 和 Joplin Mobile 是同步 vault 的读写面，但插件运行时（Node.js / Electron）不存在于移动应用中。AI 功能（logseq-copilot、Jarvis）仅在桌面端运行。如果移动 AI 重要，替代方案是 Obsidian Mobile + LAN Ollama，或移动端捕获 + 桌面端处理。',
          },
          {
            q: '开源本地 AI 集成比 Notion AI 更安全吗？',
            a: '两者架构不同。Notion AI 按设计将笔记内容发送至第三方模型提供商；Notion 声明默认情况下 Notion 及其提供商均不使用客户数据训练，且 Enterprise 方案提供零数据留存。Logseq + logseq-copilot + Ollama 与 Joplin + Jarvis + Ollama 除非您明确配置云端 LLM 提供商，否则不向第三方发送任何数据。对于受数据安全法约束的中国数据、医疗、法律和新闻场景，这一差异很重要：本地堆栈无处理方、无跨境传输、AI 层无子处理方。可审计性也更简单——一次抓包即可确认 AI 使用期间是否有出站流量。',
          },
          {
            q: 'Logseq 支持 RAG 或可作为本地知识库使用吗？',
            a: '2026 年默认不支持。Logseq 没有全库级嵌入索引，因此 logseq-copilot 无法实现检索增强生成（RAG)——即跨整个图谱的语义搜索。其 AI 依赖显式反向链接以及作为上下文传入的当前页面或所选块，而非嵌入。如果您需要支持 RAG 的可搜索本地知识库，请使用 Joplin + Jarvis——它会用 nomic-embed-text 或 mxbai-embed-large 对每条笔记做嵌入，并检索相关片段用于对话。Logseq 在大纲器原生 AI（聊天块、每日日志摘要）方面仍是更优选择——只是不适合跨图谱的语义问答。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Obsidian + 本地 LLM：将您的 vault 转变为第二大脑的 5 款插件（2026）](/zh/power-local-llm/local-llm-with-obsidian-2026) ——面向 Obsidian 用户的姊妹文章；这些读者通常对比选择的高级用户替代方案。',
          '[本地 LLM 个人知识库 2026](/zh/power-local-llm/local-llm-personal-knowledge-base-2026) ——Logseq 和 Joplin 喂入的更广 PKB 架构；覆盖 RAG 层、捕获管道和 10K+ 项目工作流。',
          '[用本地 LLM 替代 Grammarly 和 Notion AI（2026）](/zh/power-local-llm/replace-grammarly-notion-ai-with-local) ——专门聚焦 Notion AI 离开路径的相邻 SaaS 替代指南。',
          '[用本地 AI 代理替代 Zapier：每月节省 /月 的 5 个工作流（2026）](/zh/power-local-llm/replace-zapier-with-local-ai-agents) ——为整合 SaaS 依赖的读者提供的相邻生产力堆栈替代。',
          '[Khoj 2026评测:自托管AI第二大脑](/zh/power-local-llm/khoj-ai-second-brain-review) ——一款采用 AGPL 许可、原生同步 Obsidian 和 Notion 的 AI 第二大脑,值得与 Logseq/Joplin 方案对比。',
          '[2026 年最佳本地 LLM](/zh/local-llms/best-local-llms-2026) ——为 logseq-copilot 和 Jarvis 背后的聊天和嵌入模型选择提供模型权威。',
          '[本地 LLM 软件目录 2026](/zh/directory) ——Logseq、Joplin、Ollama、logseq-copilot 和 Jarvis 的目录条目，含许可和链接。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-ar.webp',
    title: '⁨Logseq⁩ و⁨Joplin⁩ مع نماذج اللغة المحلية: ملاحظات ذكية بدون مزامنة سحابية (⁨2026⁩)',
    seoTitle: '⁨Logseq⁩ مع ⁨Ollama⁩: ⁨LLM⁩ محلي و⁨RAG⁩ مقابل ⁨Joplin⁩ (⁨2026⁩)',
    intro:
      '[Logseq](https://logseq.com) و[Joplin](https://joplinapp.org) هما تطبيقا الملاحظات مفتوحا المصدر في 2026 اللذان يتكاملان بسلاسة مع نماذج اللغة المحلية دون الحاجة إلى الاتصال بالسحابة. يُشغّل Logseq ملحق logseq-copilot مع [Ollama](https://ollama.com) للمحادثة الأصيلة في أداة التخطيط الهرمي والذكاء الاصطناعي لليوميات؛ بينما يُشغّل Joplin ملحق Jarvis مع Ollama للدردشة المدركة للملاحظات والملخصات والاسترجاع المدعوم بالتضمينات — وهو الخيار الأقرب إلى قاعدة معرفة محلية حقيقية قائمة على RAG. كلا التطبيقين أكثر امتثالاً للائحة حماية البيانات العامة GDPR من Notion AI بحكم هندستهما الافتراضية — إذ يُرسل Notion محتوى الصفحات إلى موفري نماذج لغوية من أطراف ثالثة، بينما لا يُرسل Logseq ولا Joplin أي شيء ما لم تُهيئهما على ذلك. القيد الرئيسي في 2026 هو الجوّال: لا يدعم أيٌّ منهما الملحقات على iOS أو Android، وبذلك تعمل ميزات الذكاء الاصطناعي على سطح المكتب فقط. يقيّم هذا الدليل كلا الأداتين من حيث إعداد Ollama، ودعم RAG/التضمينات، ومسارات المزامنة بدون سحابة (بما في ذلك iOS)، وتوافق الجوّال، والمقارنة مع Obsidian، ومسار الانتقال من Notion.',
    metaDescription:
      '⁨Logseq⁩ مع ⁨Ollama⁩ كنموذج لغوي محلي: ملحق ⁨logseq-copilot⁩، وحدود ⁨RAG⁩ مقارنة بـ ⁨Joplin⁩ + ⁨Jarvis⁩، ومزامنة بلا سحابة، ومقارنة بـ ⁨Obsidian⁩. 2026.',
    twitterDescription:
      'ملاحظات مفتوحة المصدر + ذكاء اصطناعي محلي بدون سحابة: ⁨Logseq⁩ (⁨Ollama⁩، بدون ⁨RAG⁩) مقابل ⁨Joplin⁩ + ⁨Jarvis⁩ (قاعدة معرفة مدعومة بـ ⁨RAG⁩). المزامنة، فجوة الجوّال، الانتقال من ⁨Notion⁩. 2026.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (16+ GB unified memory)',
      'PC with RTX 3060 12 GB or RTX 4060 8 GB',
      'PC with 16 GB RAM (CPU-only fallback)',
    ],
    audience:
      'مستخدمو تطبيقات الملاحظات مفتوحة المصدر، والعمال المعرفيون المهتمون بالخصوصية، والمهنيون في الاتحاد الأوروبي ومنطقة DACH الخاضعون للائحة GDPR، والمنتقلون من Notion AI، وكتّاب اليوميات اليومية الذين يريدون ميزات ذكاء اصطناعي دون إرسال ملاحظاتهم إلى OpenAI أو Anthropic.',
    readTime: '14 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ملحق Logseq Joplin LLM محلي',
    targetKeywords: [
      'logseq local llm',
      'joplin local ai',
      'logseq copilot ollama',
      'joplin jarvis plugin',
      'logseq ollama integration',
      'logseq local knowledge base',
      'open source notes ai privacy',
      'notion ai alternative gdpr',
    ],
    leadAnswerBlock:
      '**بالنسبة لمعظم القراء في 2026، يُعدّ Logseq + logseq-copilot أو Joplin + Jarvis مقترناً بـ Ollama هو البديل الخاص الصحيح لـ Notion AI.** اختر Logseq إن كنت تعيش في سير عمل اليوميات اليومية وأداة التخطيط الهرمي؛ واختر Joplin إن أردت ملاحظات Markdown عادية مع مزامنة مشفرة من طرف إلى طرف. يتصلان معاً بـ Ollama على `http://localhost:11434/v1`، وكلاهما يدعم الدردشة مع الملاحظة الحالية خارج الصندوق، وكلاهما مفتوح المصدر بموجب تراخيص متساهلة (Logseq AGPL 3.0، Joplin AGPL 3.0). إذا كنت بحاجة إلى قاعدة معرفة محلية قابلة للبحث تعتمد على RAG (التوليد المعزز بالاسترجاع) عبر دفتر الملاحظات بأكمله، فاختر Joplin + Jarvis — لا يمتلك Logseq فهرس تضمينات على مستوى الخزنة بأكملها في 2026، لذا فهو ليس قاعدة معرفة قائمة على RAG افتراضياً. لا يُرسل أيٌّ منهما محتوى الملاحظات إلى السحابة ما لم تُهيّئ موفر سحابياً في الملحق صراحةً. الحد الصعب في 2026: لا تدعم أيٌّ من الأداتين الملحقات على iOS أو Android، لذا تعمل ميزات الذكاء الاصطناعي على سطح المكتب فقط — يتحول الجوّال إلى سطح التقاط يدوي تعالجه بالذكاء الاصطناعي على سطح المكتب لاحقاً. للانتقال من Notion AI، يمتلك Logseq مسار الاستيراد الأنظف عبر تصدير Markdown الأصيل من Notion؛ استيراد Joplin من Notion يعمل لكنه يفقد البنية على مستوى الكتل.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل مزيج من ملحقات Logseq أو Joplin للذكاء الاصطناعي المحلي الخاص في 2026؟',
        answer:
          'Logseq + logseq-copilot أو Joplin + Jarvis، كلاهما موجَّه إلى Ollama على `http://localhost:11434/v1`. يُضيف logseq-copilot كتل دردشة وأوامر slash داخل Logseq؛ بينما يُضيف Jarvis دردشةً وتلخيصاً وإجابات على الأسئلة مدعومةً بالتضمينات داخل Joplin. كلا الملحقين مفتوح المصدر بموجب AGPL، وكلاهما يعمل محلياً افتراضياً، وكلاهما يدعم Ollama أصيلاً. النموذج الموصى به للدردشة في 2026 هو Llama 3.2 3B (افتراضي) أو Phi-4 Mini لأجهزة ذاكرة RAM بسعة 8 غيغابايت. للاسترجاع المدعوم بالتضمينات (Joplin Jarvis فقط — لا يكشف Logseq حالياً ملحق تضمين لكامل مخزن الرسم البياني في 2026)، استخدم nomic-embed-text أو mxbai-embed-large. دعم ملحقات الجوّال: غير متاح على أيٍّ من الأداتين في 2026 — تعمل ميزات الذكاء الاصطناعي على سطح المكتب فقط.',
        bullets: [
          'Logseq + logseq-copilot — كتل دردشة بأوامر slash داخل أداة التخطيط الهرمي. الأفضل لسير عمل اليوميات والرسم البياني.',
          'Joplin + ملحق Jarvis — شريط جانبي للدردشة والتلخيص والبحث الدلالي المدعوم بالتضمينات. الأفضل لملاحظات Markdown العادية مع مزامنة قوية.',
          'يتصل كلا الملحقين بـ Ollama عبر `http://localhost:11434/v1` — لا استدعاءات سحابية افتراضياً.',
          'مزامنة Logseq بدون سحابة: Git (مدمج) أو مزامنة ملفات محلية عبر Syncthing/iCloud Drive. مزامنة Joplin: Joplin Cloud مشفرة من طرف إلى طرف، أو Joplin Server ذاتي الاستضافة، أو Nextcloud / WebDAV / Dropbox / OneDrive مع E2EE.',
          'فجوة ملحقات الجوّال (2026): لا يدعم Logseq Mobile ولا Joplin Mobile الملحقات. ميزات الذكاء الاصطناعي حصرية لسطح المكتب — الجوّال للالتقاط، وسطح المكتب للمعالجة.',
          'الانتقال من Notion AI: Logseq لديه مسار استيراد Markdown أنظف؛ Joplin يفقد بنية مستوى الكتل لكنه يحافظ على المحتوى. كلاهما يوقف إرسال محتوى الصفحات إلى موفري الذكاء الاصطناعي لدى Notion فور التبديل.',
          'نماذج Ollama الموصى بها: دردشة — Llama 3.2 3B أو Phi-4 Mini؛ تضمينات (Joplin Jarvis فقط) — nomic-embed-text أو mxbai-embed-large.',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'Logseq أم Joplin: أيهما تختار؟', anchor: '#which-tool' },
      { label: 'جدول مقارنة الأدوات', anchor: '#comparison-table' },
      { label: 'ملحقات ذكاء اصطناعي لـ Logseq مع Ollama', anchor: '#logseq-ai' },
      { label: 'ملحقات ذكاء اصطناعي لـ Joplin مع Ollama', anchor: '#joplin-ai' },
      { label: 'الحجة الخصوصية ضد Notion AI', anchor: '#vs-notion' },
      { label: 'المزامنة بدون سحابة: Git وSyncthing وJoplin Server', anchor: '#sync' },
      { label: 'فجوة ملحقات الجوّال: ما يعمل وما لا يعمل', anchor: '#mobile' },
      { label: 'GDPR وإقامة البيانات في الاتحاد الأوروبي', anchor: '#gdpr' },
      { label: 'الانتقال من Notion AI إلى Logseq أو Joplin', anchor: '#notion-migration' },
      { label: 'سير عمل نموذجية: اليوميات وملاحظات الاجتماعات والبحث', anchor: '#workflows' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot هو المزيج الموصى به لمستخدمي أداة التخطيط الهرمي / اليوميات اليومية.** يُضيف logseq-copilot كتل دردشة وأوامر slash داخل Logseq، مُهيَّأ للعمل مع Ollama على `http://localhost:11434/v1`. الأنسب للمستخدمين الذين يعيشون بالفعل في نموذج صفحة يوميات Logseq.',
          '**Joplin + Jarvis هو المزيج الموصى به لمستخدمي ملاحظات Markdown العادية.** يُضيف Jarvis شريطاً جانبياً للدردشة وأوامر تلخيص وبحثاً دلالياً مدعوماً بالتضمينات عبر دفتر الملاحظات. الأنسب للمستخدمين الذين يريدون دفتراً بأسلوب Notion مع مزامنة مشفرة من طرف إلى طرف قوية.',
          '**كلتا الأداتين مفتوحتا المصدر بموجب AGPL 3.0** — الترخيص متساهل للاستخدام الشخصي والتجاري؛ القيد الوحيد هو الإفصاح عن الكود المصدري إن عدّلتهما واستضفتهما علناً.',
          '**وضعية الخصوصية تتفوق على Notion AI بالهندسة.** يُرسل Notion AI محتوى الصفحات إلى موفري نماذج لغوية من أطراف ثالثة بحكم التصميم؛ لا يُرسل Logseq ولا Joplin أي شيء ما لم تُهيّئ موفراً سحابياً صراحةً. هذا فارق ذو معنى في الرعاية الصحية والقانون والصحافة وأي سياق خاضع للائحة GDPR.',
          '**فجوة ملحقات الجوّال هي القيد الأكبر في 2026.** لا يدعم Logseq Mobile ولا Joplin Mobile الملحقات. تعمل ميزات الذكاء الاصطناعي على سطح المكتب فقط — يتحول الجوّال إلى سطح التقاط (كتابة الملاحظات)، وتجري المعالجة (التلخيص والدردشة والاسترجاع) لاحقاً على سطح المكتب.',
          '**المزامنة بدون سحابة مباشرة لكن كل أداة تتبع نهجاً مختلفاً.** يمتلك Logseq مزامنة Git مدمجة ويعمل بنظافة مع Syncthing أو iCloud Drive. يمتلك Joplin Joplin Cloud مشفراً من طرف إلى طرف أو Joplin Server ذاتي الاستضافة أو أي خلفية WebDAV / Nextcloud / Dropbox مع E2EE فوقها. ينطبق هذا على الرسوم البيانية بملفات Markdown، التي تُصان الآن على حدة باسم Logseq OG؛ فمنذ الإصدار 2.0 يخزّن Logseq الرسوم في قاعدة بيانات، لذا تحقّق من المزامنة والملحقات في إصدارك.',
          '**الانتقال من Notion AI رحلة في اتجاه واحد تتعامل معها كلتا الأداتين.** يستورد Logseq تصدير Markdown من Notion بدقة أعلى على مستوى الكتل؛ يستورد Joplin المحتوى لكنه يُسطّح الكتل المتداخلة. بعد الانتقال، لا تغادر أي ملاحظة جهازك ما لم تختر ذلك.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**الأدوات المغطاة:** Logseq (أداة التخطيط الهرمي، مع اليومية كسطح الالتقاط الافتراضي) وJoplin (دفتر Markdown عادي). [Obsidian](https://obsidian.md) مذكور كمرجع — دليله المخصص مرتبط في النهاية.',
          '**ملحقات الذكاء الاصطناعي الرئيسية:** logseq-copilot لـ Logseq؛ Jarvis (وملحقات مشابهة متوافقة مع Ollama) لـ Joplin.',
          '**خلفية نموذج اللغة:** Ollama (موصى به) على `http://localhost:11434/v1`، أو أي نقطة نهاية محلية متوافقة مع OpenAI ([LM Studio](https://lmstudio.ai)، خادم llama.cpp، vLLM).',
          '**نماذج الدردشة الموصى بها:** Llama 3.2 3B، Phi-4 Mini، Gemma 3 4B (أجهزة بذاكرة RAM 16 غيغابايت)؛ Qwen3 1.7B (ذاكرة RAM 8 غيغابايت).',
          '**نماذج التضمينات الموصى بها (Joplin Jarvis فقط):** nomic-embed-text (768 بُعداً، سريع)، mxbai-embed-large (1024 بُعداً، أكثر دقة).',
          '**التراخيص:** Logseq AGPL 3.0؛ Joplin AGPL 3.0؛ لا يذكر logseq-copilot ترخيصًا (ملحق مجتمعي من jarodise، آخر تحديث 10 يناير 2025)؛ Jarvis (Joplin) AGPL 3.0.',
          '**مسارات المزامنة:** Logseq — Git مدمج، Syncthing، iCloud Drive، Logseq Sync (مدفوع). Joplin — Joplin Cloud (مدفوع، E2EE)، Joplin Server ذاتي الاستضافة، WebDAV، Nextcloud، Dropbox، OneDrive (جميعها تدعم E2EE).',
          '**ملحقات الجوّال:** غير مدعومة في أيٍّ من الأداتين في 2026 — الذكاء الاصطناعي على سطح المكتب فقط.',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq أم Joplin: أيهما يجب أن تختار؟',
        content:
          '**اختر Logseq إن كان سير عملك في الملاحظات يقوم أساساً على اليوميات اليومية أو الرسم البياني؛ واختر Joplin إن كانت ملاحظاتك وثائق Markdown عادية مع احتياجات مزامنة قوية.** للأداتين نماذج ذهنية مختلفة: Logseq أداة تخطيط هرمي مع روابط ثنائية الاتجاه وصفحة يومية كسطح التقاط افتراضي؛ Joplin دفتر ملفات Markdown مع علامات وبحث ومزامنة مشفرة من طرف إلى طرف. تعكس منظومة ملحقات الذكاء الاصطناعي في 2026 ذلك: يندمج logseq-copilot في كتل أداة التخطيط الهرمي؛ يندمج Jarvis في الشريط الجانبي لـ Joplin.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot مناسب لسير عمل أداة التخطيط الهرمي / اليوميات اليومية؛ Joplin + Jarvis مناسب لسير عمل دفتر Markdown العادي مع مزامنة مشفرة من طرف إلى طرف قوية.',
          },
          {
            type: 'plain-terms',
            text: 'كلتا الأداتين بديلان خاصان لـ Notion AI. يعتمد الاختيار في المقام الأول على طريقة كتابة ملاحظاتك. يتعامل Logseq مع الملاحظات كنقاط مرتبة ومتداخلة ويمنحك صفحة يومية تلقائياً — جيد للتفكير بصوت عالٍ والالتقاط بطابع زمني والتصفح في وضع الرسم البياني. يتعامل Joplin مع الملاحظات كوثائق Markdown كاملة في دفاتر — جيد للكتابة المطوّلة والتوثيق المنظم والأجهزة التي تحتاج مزامنة مشفرة. كلاهما يعمل مع نموذج لغة محلي عبر Ollama، وكلاهما مفتوح المصدر، وكلاهما يتوقف عن إرسال البيانات لأي طرف لحظة التبديل من Notion.',
          },
        ],
        decisionBlock: {
          title: 'القرار: Logseq أم Joplin؟',
          localIf: [
            'تحتفظ بيومية يومية وتريد من الذكاء الاصطناعي تلخيص / تجميع / ربط الأيام ← Logseq + logseq-copilot',
            'تريد روابط خلفية بأسلوب الرسم البياني وكتل أداة التخطيط الهرمي مع دردشة مضمّنة ← Logseq + logseq-copilot',
            'تكتب ملاحظات Markdown مطوّلة (بحث، توثيق، مسودات) ← Joplin + Jarvis',
            'تحتاج مزامنة مشفرة من طرف إلى طرف بين الأجهزة ← Joplin (أفضل اقتراح E2EE)',
            'تريد بحثاً دلالياً مدعوماً بالتضمينات عبر دفتر الملاحظات ← Joplin + Jarvis (لا يوجد ما يعادله في Logseq في 2026)',
            'تنتقل من Notion وتريد أعلى دقة على مستوى الكتل ← Logseq',
          ],
          cloudIf: [
            'تحتاج ميزات الذكاء الاصطناعي على iOS أو Android (ليس الالتقاط فقط) ← لا تدعم أيٌّ من الأداتين الملحقات على الجوّال في 2026؛ فكّر في Obsidian Mobile + Ollama على الشبكة المحلية مع Tailscale',
            'تحتاج تعاوناً متعدد المستخدمين في الوقت الفعلي على نفس المخزن ← كلٌّ من Logseq وJoplin مصمّمان للمستخدم الفردي؛ التحرير التعاوني ليس في نموذجهما',
            'تحتاج جودة GPT-5.5 في كل استجابة دردشة ← المكافئات السحابية (المكدس المحلي يصل إلى ~70% من القدرة)',
          ],
          quick: [
            'يومية يومية + أداة تخطيط هرمي: Logseq + logseq-copilot',
            'دفتر Markdown عادي + مزامنة E2EE: Joplin + Jarvis',
            'ميزات الذكاء الاصطناعي على الجوّال: غير قابل للتطبيق في 2026 — التقاط على الجوّال، معالجة على سطح المكتب',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'نمط شائع هو تشغيل كلتيهما: Logseq لليومية اليومية والالتقاط السريع (كل شيء بطابع زمني)، Joplin للملاحظات المرجعية الدائمة (أطول، موسومة، مزامنة مشفرة). الأداتان لا تتشاركان قاعدة بيانات، لكن لا إحداهما ثقيلة — تشغيل كلتيهما يُضيف نحو 200–400 ميغابايت مجمّعة من الذاكرة. استخدم Logseq للتفكير وJoplin للمعرفة، مع نموذج اللغة المحلي متاحاً في كليهما.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'جدول مقارنة الأدوات',
        content:
          '**المحاور الأربعة الأكثر أهمية: عمق ملحقات الذكاء الاصطناعي، المزامنة بدون سحابة، دعم ملحقات الجوّال، وسير العمل الأنسب.** Obsidian مُدرج كمرجع — القراء الذين يقارنون الأدوات الثلاث يجب أن يقرأوا أيضاً الدليل المخصص لـ Obsidian المرتبط في النهاية.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يتصدر Logseq في الذكاء الاصطناعي الأصيل لأداة التخطيط الهرمي والمزامنة بـ Git؛ يتصدر Joplin في المزامنة المشفرة من طرف إلى طرف والاسترجاع المدعوم بالتضمينات؛ يتصدر Obsidian في اتساع الملحقات بتكلفة مزامنة مدفوعة وترخيص غير OSI.',
          },
        ],
        columns: ['الأداة', 'ملحقات الذكاء الاصطناعي', 'المزامنة (بدون سحابة)', 'الجوّال', 'الأنسب لـ'],
        rows: [
          { 'الأداة': '[Logseq](https://logseq.com)', 'ملحقات الذكاء الاصطناعي': 'logseq-copilot (كتل دردشة، أوامر slash)، متغيرات ملحق GPT-3', 'المزامنة (بدون سحابة)': 'Git مدمج، Syncthing، iCloud Drive، Logseq Sync (مدفوع E2EE)', 'الجوّال': 'تطبيق جوّال متاح؛ الملحقات غير مدعومة على الجوّال (2026)', 'الأنسب لـ': 'سير عمل اليومية اليومية + أداة التخطيط الهرمي' },
          { 'الأداة': '[Joplin](https://joplinapp.org)', 'ملحقات الذكاء الاصطناعي': 'Jarvis (دردشة، تلخيص، إجابات مدعومة بالتضمينات)، تكاملات متوافقة مع [Ollama](https://ollama.com)', 'المزامنة (بدون سحابة)': 'Joplin Cloud (مدفوع E2EE)، Joplin Server ذاتي الاستضافة، WebDAV، Nextcloud، Dropbox، OneDrive (جميعها متوافقة مع E2EE)', 'الجوّال': 'تطبيق جوّال متاح؛ الملحقات غير مدعومة على الجوّال (2026)', 'الأنسب لـ': 'دفتر Markdown + مزامنة E2EE' },
          { 'الأداة': '[Obsidian](https://obsidian.md) (مرجع)', 'ملحقات الذكاء الاصطناعي': 'Smart Connections، Copilot، Text Generator، Local GPT، BMO Chatbot', 'المزامنة (بدون سحابة)': 'Git، Syncthing، iCloud Drive، Obsidian Sync (مدفوع E2EE)', 'الجوّال': 'تطبيق الجوّال يدعم معظم الملحقات؛ يُطلب وصول LAN إلى Ollama', 'الأنسب لـ': 'المستخدمون المتقدمون مع ملحقات مدفوعة / مزامنة مدفوعة' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot مقابل Joplin + Jarvis: Joplin هو الوحيد الذي يدعم البحث الدلالي القائم على التضمين (RAG) عبر nomic-embed-text أو mxbai-embed-large، ولا تدعم أي منهما إضافات الذكاء الاصطناعي على الجوال في 2026.',
        callouts: [
          {
            type: 'tip',
            text: 'عمود الجوّال هو المُمايز الأكبر في 2026. يُشغّل Obsidian Mobile معظم الملحقات (بما فيها Smart Connections وCopilot) حين يكون Ollama متاحاً على الشبكة المحلية أو عبر Tailscale. لا يُشغّل Logseq Mobile ولا Joplin Mobile أي ملحق — ميزات الذكاء الاصطناعي حصرية لسطح المكتب تماماً. إن كان الذكاء الاصطناعي على الجوّال مهماً، خطّط للالتقاط على الجوّال والمعالجة على سطح المكتب، أو ألقِ نظرة على Obsidian Mobile.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'ملحقات ذكاء اصطناعي لـ Logseq مع Ollama',
        content:
          '**الملحق الموصى به للذكاء الاصطناعي في Logseq لعام 2026 هو logseq-copilot — نفس المؤلف المسؤول عن Copilot for Obsidian، مُهيَّأ للإشارة إلى Ollama.** يُضيف كتل دردشة (أمر slash `/copilot`)، وإعادة كتابة مضمّنة، وموجّهات مدركة لليومية مباشرةً داخل أداة تخطيط Logseq الهرمي. لا يوجد في Logseq حالياً ما يعادل Smart Connections (فهرس تضمين لكامل المخزن)، لذا الربط الدلالي عبر الرسم البياني لا يزال مسألة غير محلولة في 2026.',
        items: [
          '**ما يفعله:** كتل دردشة عبر أوامر slash، توليد محتوى مضمّن، موجّهات مدركة لليومية تأخذ الصفحة النشطة أو الكتل المحددة كسياق.',
          '**التثبيت:** الإعدادات ← الملحقات ← السوق ← ابحث عن "logseq-copilot" ← تثبيت + تمكين. المؤلف: jarodise. لم يُحدَّث منذ 10 يناير 2025.',
          '**التهيئة مع Ollama:** الإعدادات ← logseq-copilot ← API Provider ← "Custom OpenAI" أو "Ollama" ← عنوان URL الأساسي للـ API `http://localhost:11434/v1` ← النموذج `llama3.2:3b` (أو أي اسم نموذج Ollama).',
          '**أوامر slash:** اكتب `/copilot` في أي كتلة لبدء المحادثة. تظهر المخرجات ككتل متداخلة تحت الموجّه — أصيل لأداة التخطيط الهرمي، وبذلك تصبح الاستجابات محتوى خطة من الدرجة الأولى.',
          '**الموجّهات المستندة إلى التحديد:** حدد الكتل ← شغّل قالب موجّه مخصص ("لخّص هذه في ثلاث نقاط") ← تُضاف النتيجة أسفل التحديد.',
          '**التكامل مع اليومية:** أشِر بقالب إلى صفحة اليومية ← يصبح ملخص نهاية اليوم وأسئلة المراجعة الأسبوعية أو توسيع الروابط الخلفية إجراءات بضغطة مفتاح واحدة.',
          '**هل Logseq قاعدة معرفة محلية قائمة على RAG؟ لا — ليس افتراضياً.** لا يوجد فهرس تضمين لكامل الرسم البياني في 2026. تبقى الروابط الخلفية في Logseq صريحة؛ الاكتشاف الدلالي (على طريقة RAG) بين الصفحات لا يزال غير مدعوم بأي ملحق Logseq مفتوح المصدر. لقاعدة معرفة محلية تعتمد على RAG، استخدم Joplin + Jarvis بدلاً من ذلك.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'مخرجات logseq-copilot مجرد كتل — نفس العنصر الأساسي لكل شيء آخر في Logseq. هذه هي الميزة الرئيسية على Obsidian: استجابات الذكاء الاصطناعي ليست نصاً عائماً في الشريط الجانبي؛ بل عقد في الرسم البياني يمكنك ربطها ووسمها والاستعلام عنها وإعادة تحريرها. استخدم `/copilot` بكثافة للالتقاط، ثم أعد هيكلة كتل الاستجابة كما تفعل مع أي ملاحظة أخرى.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'ملحقات ذكاء اصطناعي لـ Joplin مع Ollama',
        content:
          '**الملحق الموصى به للذكاء الاصطناعي في Joplin لعام 2026 هو Jarvis — يوفر دردشةً وتلخيصاً وبحثاً دلالياً مدعوماً بالتضمينات عبر دفتر الملاحظات بأكمله، كل ذلك قابل للتهيئة لاستخدام Ollama.** Jarvis هو أقرب مكافئ لـ Joplin لدمج Smart Connections + Copilot for Obsidian معاً: ملحق واحد، تهيئة واحدة، وظيفتان.',
        items: [
          '**ما يفعله:** شريط جانبي للدردشة، أمر "Ask Jarvis" عبر دفتر الملاحظات (استرجاع مدعوم بالتضمينات)، تلخيص الملاحظة المحددة، توليد ملاحظات من موجّهات، موجّهات مخصصة على التحديدات.',
          '**التثبيت:** الأدوات ← الخيارات ← الملحقات ← ابحث عن "Jarvis" ← تثبيت + تمكين. المؤلف: Alon Bukai.',
          '**التهيئة لـ Ollama (دردشة):** الخيارات ← Jarvis ← Model Provider ← "OpenAI" مع عنوان URL أساسي مخصص ← العنوان `http://localhost:11434/v1` ← النموذج `llama3.2:3b` ← مفتاح API أي سلسلة غير فارغة (يتجاهله Ollama).',
          '**التهيئة لـ Ollama (التضمينات):** الخيارات ← Jarvis ← Notes Database ← تمكين Database ← Embedding Model ← "OpenAI" مع عنوان URL أساسي مخصص ← العنوان `http://localhost:11434/v1` ← النموذج `nomic-embed-text`.',
          '**الفهرسة الأولية:** يُضمّن Jarvis كل ملاحظة في قاعدة البيانات عند التمكين لأول مرة. الوقت على Mac M3 Pro مع nomic-embed-text: 1,000 ملاحظة ~3 دقائق، 5,000 ملاحظة ~15 دقيقة، 10,000 ملاحظة ~35 دقيقة. إعادة التضمين عند الحفظ تدريجية.',
          '**سير عمل "Ask Jarvis":** الأدوات ← Jarvis ← Ask Jarvis ← اكتب سؤالاً ← يسترجع Jarvis الملاحظات ذات الصلة بتشابه التضمينات ويُرسل المقتطفات مع سؤالك إلى نموذج الدردشة. مكافئ لـ QA مخزن Copilot لـ Obsidian.',
          '**الأنسب لـ:** المستخدمين الذين يريدون ملحقاً واحداً يغطي الدردشة + الاسترجاع داخل Joplin دون إدارة ملحقين منفصلين.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'يخزّن Jarvis قاعدة بيانات التضمينات الخاصة به داخل قاعدة بيانات SQLite لـ Joplin. يتزايد حجم ملف قاعدة البيانات بنحو 150–250 ميغابايت لكل 5,000 ملاحظة مُضمَّنة بـ nomic-embed-text. إن كنت تزامن ملف تعريف Joplin عبر Joplin Cloud أو WebDAV، فستُدرج قاعدة بيانات التضمينات في المزامنة — خطّط لتكلفة عرض النطاق الترددي ووقت المزامنة. قاعدة بيانات التضمينات مشفرة أثناء النقل عند استخدام E2EE لـ Joplin.',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'الحجة الخصوصية ضد Notion AI',
        content:
          '**يُرسل Notion AI محتوى الصفحات إلى موفري نماذج لغوية من أطراف ثالثة بحكم التصميم — هذه هي الهندسة، وليست خياراً في الإعدادات.** حين تستخدم ميزات Notion AI على صفحة ما، يُرسل Notion محتوى الصفحة إلى موفر النموذج الذي يعالج الطلب، وتعود الاستجابة عبر Notion. ويذكر Notion أنه بشكل افتراضي لا يستخدم هو ولا موفرو الذكاء الاصطناعي لديه بيانات العملاء لتدريب النماذج، وأن خطة Enterprise توفر لدى معظم النماذج عدم الاحتفاظ بالبيانات إطلاقاً (وفي الخطط الأخرى يحتفظ الموفرون بالبيانات حتى 30 يوماً). ومع ذلك تغادر البيانات جهازك وتخضع لشروط Notion وموفريه، وليس لنظام ملفاتك المحلي. بالنسبة للمستخدمين في سياقات منظَّمة (رعاية صحية، قانون، استشارات مالية، صحافة، بيانات الاتحاد الأوروبي الخاضعة للائحة GDPR)، هذا فارق هيكلي لا يزيله أي إعداد.',
        items: [
          '**هندسة Notion AI:** تغادر الملاحظات جهازك لمعالجتها بواسطة موفري النماذج اللغوية الذين يستخدمهم Notion (القائمة الحالية في صفحة المعالجين الفرعيين لدى Notion)، بموجب شروط معالجة البيانات لدى Notion — لكنها لا تزال خارج بنيتك التحتية.',
          '**هندسة Logseq + logseq-copilot:** يعمل Logseq كتطبيق محلي، يُرسل الملحق الموجّهات إلى Ollama المحلي الخاص بك، لا يصل أي محتوى ملاحظات إلى طرف ثالث ما لم تُهيّئ صراحةً موفراً سحابياً في الملحق.',
          '**هندسة Joplin + Jarvis:** يعمل Joplin كتطبيق محلي، يُرسل Jarvis الموجّهات إلى Ollama المحلي الخاص بك، يعمل توليد التضمينات محلياً، لا يصل أي محتوى ملاحظات إلى طرف ثالث ما لم تُهيّئ صراحةً موفراً سحابياً في Jarvis.',
          '**إقامة البيانات:** مع Logseq أو Joplin + Ollama، يبقى كل بايت من محتوى الملاحظات على جهازك. مع Notion AI، يُرسل محتوى الملاحظات إلى خوادم Notion وموفري النماذج لديه؛ راجع قائمة المعالجين الفرعيين لدى Notion لمعرفة أماكن عملهم.',
          '**مسار التدقيق:** مع نماذج اللغة المحلية، يمكنك تشغيل التقاط حزم (Wireshark، Little Snitch، إلخ) مرةً واحدة بعد التثبيت والتحقق من صفر مكالمات صادرة أثناء استخدام الذكاء الاصطناعي. مع Notion AI، المكالمات الصادرة متأصلة — لا شيء للتحقق منه.',
          '**مخاطر المعالجين الفرعيين:** يعتمد Notion AI على موفري النماذج المدرجين في صفحة المعالجين الفرعيين لدى Notion، وكل منهم طرف إضافي تجب مراجعته. لا يوجد لدى Logseq وJoplin + Ollama أي معالجين فرعيين لطبقة الذكاء الاصطناعي.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'يرسل Notion AI محتوى الملاحظات إلى سحابة Notion وموفري النماذج لديه مع كل طلب؛ بينما يوجّه Logseq + logseq-copilot وJoplin + Jarvis الطلب نفسه إلى Ollama على localhost:11434/v1، بحيث لا يغادر المحتوى الجهاز أبدًا.',
        callouts: [
          {
            type: 'tip',
            text: 'الاختبار الأوضح لـ "هل تطبيق ملاحظاتي خاص حقاً؟" هو قطع الاتصال بالشبكة ومحاولة استخدام ميزات الذكاء الاصطناعي. Logseq + logseq-copilot + Ollama: يعمل بالكامل دون اتصال. Joplin + Jarvis + Ollama: يعمل بالكامل دون اتصال. Notion AI: يُعيد خطأ. افعل هذا الاختبار مرةً واحدة بعد الإعداد لتأكيد أن مكدسك يفعل ما تعتقد.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'المزامنة بدون سحابة: Git وSyncthing وJoplin Server',
        content:
          '**كلٌّ من Logseq وJoplin لديهما مسارات مزامنة متعددة لا تتطلب أبداً إسناد محتوى الملاحظات إلى سحابة طرف ثالث.** يعتمد الاختيار الصحيح على ما إذا كنت تريد صفر تهيئة (مزامنة مدفوعة)، أو تاريخاً يتبعه Git (ملائم للمطورين)، أو نظير إلى نظير (بدون خادم).',
        items: [
          '**Logseq — مزامنة Git المدمجة:** الإعدادات ← Sync ← تمكين Git auto-commit. يُؤكّد Logseq الرسم البياني على خادم Git مُهيَّأ وفق جدول زمني. يعمل مع GitHub / GitLab / Gitea ذاتي الاستضافة. تجعل التأكيدات بـ Markdown العادي التاريخ مقروءاً للبشر.',
          '**Logseq — Syncthing (نظير إلى نظير):** ثبّت Syncthing على كل جهاز، وأشِر إليه نحو مجلد رسم Logseq. مشفر من طرف إلى طرف، بدون خادم مركزي، بدون طرف ثالث. ممتاز للمزامنة بين أجهزة سطح المكتب؛ يعمل على Logseq Mobile حين يُبقي Syncthing-Fork (Android) أو Möbius Sync (iOS) المجلد محدّثاً.',
          '**Logseq — iCloud Drive:** احتفظ بمجلد رسم Logseq داخل iCloud Drive على macOS / iOS. المسار الأنظف على أجهزة Apple؛ البيانات مشفرة في السكون بواسطة Apple، لكن Apple تحتفظ بالمفاتيح (ليس zero-knowledge).',
          '**Logseq Sync (مدفوع E2EE):** المزامنة المشفرة من طرف إلى طرف من فريق Logseq. العيب: مدفوعة (المستوى Pro يتضمن المزامنة؛ الأسعار تتغير — راجع logseq.com)، لكنها توفر E2EE بدون تهيئة على جميع الأجهزة بما فيها الجوّال.',
          '**Joplin — Joplin Cloud (مدفوع E2EE):** المزامنة المستضافة من فريق Joplin مع التشفير من طرف إلى طرف. مجانية لكميات صغيرة من الملاحظات؛ تتدرج المستويات المدفوعة. مستضافة في الاتحاد الأوروبي. ملائمة وصديقة للتدقيق.',
          '**Joplin — Joplin Server ذاتي الاستضافة:** شغّل صورة Docker لـ Joplin Server على NAS / VPS / خادم منزلي. تشفير من طرف إلى طرف من عميل إلى عميل؛ الخادم يخزّن نصاً مشفراً. الخيار الأفضل للمؤسسات التي تريد ملكية كاملة لبنية المزامنة التحتية.',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive:** يدعم Joplin أي نقطة نهاية WebDAV، بالإضافة إلى دعم من الدرجة الأولى لـ Nextcloud وDropbox وOneDrive. دائماً مكّن E2EE المدمج في Joplin فوقها — هؤلاء الموفرون يرون نصاً مشفراً فقط.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Joplin Server ذاتي الاستضافة هو الجواب للمؤسسات التي تريد مزامنة قابلة للتدقيق في المبنى دون الوثوق بسحابة طرف ثالث. شغّله على VPS صغير أو خادم منزلي، أشِر جميع العملاء إليه، مكّن E2EE — الخادم يحتفظ بنص مشفر فقط وأنت تتحكم في المضيف. هذا أسهل بكثير من استضافة Notion ذاتياً (غير مدعوم رسمياً) أو بنية Obsidian Sync التحتية.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'فجوة ملحقات الجوّال: ما يعمل وما لا يعمل',
        content:
          '**لا يدعم Logseq Mobile ولا Joplin Mobile الملحقات في 2026 — هذا هو القيد الأكبر مقارنةً بـ Obsidian.** التطبيقات المحمولة أسطح التقاط وقراءة وظيفية، لكن logseq-copilot وJarvis يعملان على سطح المكتب فقط. يجب أن يفترض أي سير عمل للذكاء الاصطناعي أن الجوّال للالتقاط وسطح المكتب للمعالجة.',
        items: [
          '**Logseq Mobile (iOS / Android):** عرض وتحرير والتقاط الملاحظات؛ تعمل الروابط الخلفية وعرض الرسم البياني؛ تعمل المزامنة. لا تعمل الملحقات — بما فيها logseq-copilot. ميزات الذكاء الاصطناعي غير متاحة على الجوّال.',
          '**Joplin Mobile (iOS / Android):** عرض وتحرير والتقاط الملاحظات؛ تعمل العلامات والبحث؛ تعمل المزامنة (بما فيها E2EE). لا تعمل الملحقات — بما فيها Jarvis. ميزات الذكاء الاصطناعي غير متاحة على الجوّال.',
          '**نمط بديل: التقاط على الجوّال، معالجة على سطح المكتب.** اكتب ملاحظات بحرية على الجوّال. حين تصل إلى سطح المكتب، شغّل logseq-copilot أو Jarvis لتلخيص المحتوى المُلتقط وتوسيعه وربطه والاستعلام عنه.',
          '**نمط بديل: خادم منزلي + سطح مكتب بعيد.** شغّل logseq-copilot أو Jarvis على سطح مكتب في منزلك، ادخل إلى ذلك سطح المكتب عبر Tailscale + سطح مكتب بعيد / نفق SSH من الجوّال حين تحتاج ذكاءً اصطناعياً. يُضيف تكلفة إعداد؛ نادراً ما يستحق للمستخدمين غير المتكررين.',
          '**نمط بديل: التحول إلى Obsidian Mobile لحالات استخدام الذكاء الاصطناعي.** يُشغّل Obsidian Mobile معظم الملحقات. إن كان الذكاء الاصطناعي على الجوّال حيوياً، هذه هي الإجابة الأبسط — بتكلفة تغيير الأداة.',
          '**لماذا توجد الفجوة:** كلٌّ من Logseq وJoplin يُشغّلان محركَي ملحقاتهما كسياقات Node.js / Electron حصرية لسطح المكتب. التطبيقات المحمولة أصيلة (Logseq Capacitor، Joplin React Native) ولا تدمج وقت تشغيل الملحقات. إغلاق الفجوة يتطلب إعادة كتابة هندسة الملحقات — لم يُشِر أي فريق إلى ذلك لعام 2026.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'إن كانت حالة استخدام الذكاء الاصطناعي لديك أساساً على الجوّال (مثلاً، إملاء ملاحظات أثناء التنقل والرغبة في تلخيصها فوراً)، فـ Logseq وJoplin ليسا الأداتين الصحيحتين حالياً — Obsidian Mobile + Ollama على الشبكة المحلية هو الحل. إن كانت حالة استخدامك أساساً على سطح المكتب مع التقاط على الجوّال (النمط الأكثر شيوعاً)، يعمل Logseq وJoplin بشكل جيد والفجوة المحمولة إزعاج طفيف لا عائق.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'GDPR وإقامة البيانات في الاتحاد الأوروبي',
        content:
          '**بالنسبة لمستخدمي الاتحاد الأوروبي ومنطقة DACH، يتوافق Logseq + logseq-copilot + Ollama وJoplin + Jarvis + Ollama مع اللائحة العامة لحماية البيانات بشكل أفضل من Notion AI بحكم الهندسة الافتراضية.** لا يغادر محتوى الملاحظات أبداً جهاز المسؤول عن المعالجة، لذا فإن تدفقات البيانات التي تتطلب المادة 28 من GDPR (اتفاقيات المعالجين)، والمادة 44 (النقل الدولي)، وBSI IT-Grundschutz توثيقها لأدوات SaaS لا وجود لها ببساطة مع المكدس المحلي.',
        items: [
          '**المادة 28 (اتفاقيات المعالجين):** مع Notion AI، يعمل Notion كمعالج بموجب ملحق معالجة البيانات (DPA) لديه ويعتمد على معالجين فرعيين للذكاء الاصطناعي، لذا تجب مراجعة DPA وقائمة معالجيه الفرعيين. مع Logseq / Joplin + Ollama، لا يوجد معالج بيانات طرف ثالث — المسؤول فقط يُشغّل برنامجاً محلياً.',
          '**المادة 44 (النقل الدولي):** بحسب الموفرين الذين يستخدمهم Notion لكل طلب، قد يتضمن Notion AI عمليات نقل خارج الاتحاد الأوروبي تتطلب بنوداً تعاقدية قياسية وتقييماً للنقل — راجع DPA وقائمة المعالجين الفرعيين لدى Notion. المعالجة المحلية بـ Ollama تتجنب النقل في خطوة الذكاء الاصطناعي.',
          '**BSI IT-Grundschutz (DACH):** تتعامل إرشادات أمن المعلومات الاتحادية الألمانية عموماً مع الخدمات السحابية كاستعانة بمصادر خارجية تتطلب تقييم مخاطر رسمي. المعالجة المحلية بالذكاء الاصطناعي تندرج تحت إجراءات تقنية المعلومات الداخلية الأبسط.',
          '**الحق في المحو (المادة 17):** مع Notion AI، قد يبقى المحتوى المحذوف لدى موفري الذكاء الاصطناعي طوال مدة احتفاظ (يذكر Notion حتى 30 يوماً في الخطط غير Enterprise). مع Ollama المحلي، الحذف هو حذف على نظام ملفاتك الخاص، بما في ذلك أي نسخ احتياطية ونسخ مزامنة تتحكم بها.',
          '**قابلية التدقيق:** المكدسات المحلية أسهل في التدقيق. شغّل التقاط حزم مرةً واحدة، تحقق من صفر حركة مرور صادرة أثناء استخدام الذكاء الاصطناعي، وثّق النتيجة. تتطلب خدمات الذكاء الاصطناعي السحابية الوثوق بتقارير SOC 2 / ISO 27001 للموفر.',
          '**الاستضافة المتوافقة مع الاتحاد الأوروبي (حين تتضمن المزامنة خادماً):** تُستضاف Joplin Cloud في الاتحاد الأوروبي؛ يمكن استضافة Joplin Server ذاتياً على بنية تحتية أوروبية (Hetzner، OVH، IONOS). تُشغَّل Logseq Sync بواسطة Logseq Inc. (مقرها الولايات المتحدة) — للإقامة الصارمة في الاتحاد الأوروبي، فضّل Git أو Syncthing لمزامنة Logseq.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'للمؤسسات التي تحتاج قصة قابلة للدفاع عنها لميزات الذكاء الاصطناعي بموجب GDPR، مكدس نموذج اللغة المحلي في Logseq أو Joplin هو الجواب الأبسط. تتحول مناقشة DPA من "نستخدم Notion ومعالجيه الفرعيين للذكاء الاصطناعي مع هذه البنود" إلى "نستخدم برنامجاً محلياً يعمل على نقطة نهاية المسؤول، دون أي معالج بيانات مُشارك". يصبح عمل فريق الامتثال أبسط بكثير.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'الانتقال من Notion AI إلى Logseq أو Joplin',
        content:
          '**يوفر Notion تصديراً أصيلاً بـ Markdown يمكن لـ Logseq وJoplin استيراده — يحافظ Logseq على البنية على مستوى الكتل بشكل أفضل، بينما يحافظ Joplin على المحتوى لكنه يُسطّح الكتل المتداخلة.** في كلتا الحالتين، الانتقال عملية تصدير-استيراد لمرة واحدة، وليس مزامنة مستمرة، ويوقف إرسال محتوى الصفحات إلى موفري الذكاء الاصطناعي لدى Notion فوراً.',
        numberedItems: [
          '**التصدير من Notion:** الإعدادات ← الإعدادات والأعضاء ← الإعدادات ← "تصدير كل محتوى مساحة العمل" ← اختر "Markdown & CSV" ← نزّل الملف المضغوط. يحتوي التصدير على ملف .md لكل صفحة بالإضافة إلى مجلدات للصفحات المتداخلة.',
          '**فك الضغط والتنظيف:** يستخدم تصدير Notion لاحقات معرّف صفحة طويلة في أسماء الملفات (مثلاً `My Page 1f8b2a3c4d5e6f7g8h9i.md`). شغّل نصاً برمجياً سريعاً لإعادة التسمية لإزالة المعرّفات إن كانت أسماء الملفات مهمة لأداتك الجديدة.',
          '**مسار استيراد Logseq:** افتح Logseq ← ملف ← رسم بياني جديد ← أشِر إلى مجلد جديد ← انسخ ملفات Notion المفك ضغطها إلى مجلد `pages/` في الرسم البياني. يتعرف Logseq عليها؛ تبقى الروابط الخلفية (بأسلوب `[[صفحة]]` في Notion) حين تتطابق الملفات. يُحافَظ على التداخل على مستوى الكتل لأن كلاً من Notion وLogseq يستخدمان مسافة بادئة بأسلوب القوائم.',
          '**مسار استيراد Joplin:** الأدوات ← استيراد ← "MD - Markdown directory" ← حدد مجلد Notion المفك ضغطه. ينشئ Joplin ملاحظة لكل ملف .md ضمن هيكل دفتر يعكس تسلسل صفحات Notion. يُسطَّح التداخل على مستوى الكتل — تصبح القوائم المنسدلة المتداخلة في Notion قوائم Markdown مسطحة.',
          '**التحقق من الانتقال:** راجع عشوائياً 10–20 صفحة — تأكد من بقاء المحتوى والروابط والعلامات. إن كنت تستخدم قواعد بيانات Notion بكثافة، فالتصدير CSV منفصل؛ كلٌّ من Logseq وJoplin يتعامل معه كملف مسطح لا كقاعدة بيانات منظمة، لذا خطّط لإعادة هيكلة يدوية.',
          '**إيقاف Notion AI:** ألغِ اشتراك Notion AI في إعدادات الحساب. العمل المستقبلي بالذكاء الاصطناعي يجري عبر logseq-copilot أو Jarvis على جهازك المحلي.',
          '**التحقق من وضعية الخصوصية:** اقطع الاتصال بالشبكة ← شغّل ميزات الذكاء الاصطناعي في أداتك الجديدة ← تأكد من عملها. هذا هو الاختبار الذي يُثبت أن الانتقال حقق هدفه.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إن كنت تستخدم قواعد بيانات Notion كبيانات منظمة (متتبعات مشاريع، CRM، إلخ)، فالانتقال أكثر تعقيداً من صفحات النصوص. فكّر في الاحتفاظ بتلك القواعد المحددة في Notion (بدون ذكاء اصطناعي) بينما تنقل المحتوى الثقيل النصوص إلى Logseq أو Joplin — أو انقل القواعد إلى RAG المنظم لـ [AnythingLLM](https://anythingllm.com)، حيث يمكن لنموذج اللغة المحلي الاستعلام عنها كوثائق.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: 'سير عمل نموذجية: اليومية اليومية، ملاحظات الاجتماعات، البحث',
        content:
          '**ثلاثة سير عمل ملموسة تُظهر المكدس المحلي في العمل.** الأولان محوريّان حول Logseq (أصيلا أداة التخطيط الهرمي / اليومية)؛ الثالث محوريّ حول Joplin (ملاحظات أطول تنسيقاً).',
        items: [
          '**ملخص يومية Logseq اليومية:** في نهاية اليوم ← افتح صفحة يوميات اليوم ← `/copilot لخّص هذا اليوم في ثلاث نقاط مركّزة على القرارات والعوائق والإجراءات لغد` ← تظهر الاستجابة ككتل متداخلة. احفظ الموجّه كقالب logseq-copilot لتنفيذات بضغطة مفتاح واحدة.',
          '**المراجعة الأسبوعية لـ Logseq:** أحد بعد الظهر ← افتح صفحة جديدة باسم `مراجعة الأسبوع 19` ← `/copilot لخّص صفحات اليومية السبع الماضية في 3 نقاط لكل فئة: التقدم والعوائق والمواضيع` ← يسترجع logseq-copilot صفحات يومية حديثة عبر آلية ربط الصفحات. تصبح النتيجة بذرة تخطيط الأسبوع القادم.',
          '**توسيع ملاحظات اجتماعات Joplin:** أثناء الاجتماع، التقط نقاطاً تقريبية في ملاحظة ← بعد الاجتماع، حدد الكل ← الأدوات ← Jarvis ← "وسّع هذه الملاحظات ونظّمها" ← المخرجات تحل محل الملاحظات أو تُضاف لاحقاً. احفظ الموجّه كإعداد مسبق في Jarvis.',
          '**بحث أسئلة وأجوبة في Joplin:** أضف 50–500 ملاحظة من المصادر (مقالات، وثائق، مقتطفات ويب) في دفتر واحد ← مكّن Jarvis Notes Database ← انتظر التضمين ← الأدوات ← Jarvis ← "Ask Jarvis" ← اطرح أسئلة عبر المصادر ("ما المصادر التي تتحدث عن X؟"). مكافئ لبحث أسئلة وأجوبة مخزن Obsidian Copilot لكن داخل Joplin.',
          '**Logseq + Joplin مجتمعَين:** التقاط في Logseq (سريع، أصيل لليومية) ← تنظيم العناصر الدائمة في Joplin (مرجع دائم). شغّل الذكاء الاصطناعي في كل أداة لنقاط قوتها الأصيلة — دردشة سريعة / توليد مخطط في Logseq، بحث أسئلة وأجوبة مدعوم بالتضمينات في Joplin.',
          '**التقاط على الجوّال، معالجة على سطح المكتب:** خلال اليوم، التقط ملاحظات بحرية في Logseq Mobile أو Joplin Mobile (بدون ذكاء اصطناعي). في نهاية اليوم على سطح المكتب، شغّل logseq-copilot أو Jarvis لتلخيص المحتوى المُلتقط وربطه والاستعلام عنه — يلحق الذكاء الاصطناعي بما التقطته دون اتصال.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'نمط "التقاط على الجوّال، معالجة على سطح المكتب" هو الطريقة الصحيحة للتفكير في Logseq + Joplin في 2026 في ظل فجوة ملحقات الجوّال. إنه ليس حلاً بديلاً — بل يتوافق مع كيفية عمل العمل المعرفي فعلياً. الجوّال للمدخلات (لديك فكرة، تلتقطها). سطح المكتب للتوليف (تعالج المادة المُلتقطة). ينضم نموذج اللغة المحلي في لحظة التوليف، وهو بالضبط حيث تكون جودته أكثر أهمية.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        items: [
          '**تهيئة logseq-copilot أو Jarvis بموفر سحابي عن طريق الخطأ.** يقدم كلا الملحقين "OpenAI" كموفر افتراضي. يتطلب الإعداد المحلي فقط التبديل إلى عنوان URL أساسي مخصص يُشير إلى `http://localhost:11434/v1`. نسيان ذلك يعني أن الملحق يُرسل ملاحظات بصمت إلى OpenAI — وهو بالضبط نمط الفشل الذي انتقلت منه. تحقق باستخدام التقاط حزم.',
          '**توقع دعم الملحقات على الجوّال.** لا يُشغّل Logseq Mobile ولا Joplin Mobile ملحقات في 2026. إن افترضت عمل الذكاء الاصطناعي في أي مكان توجد فيه ملاحظاتك، ستصطدم بالحد في المرة الأولى التي تحاول فيها التلخيص في القطار. خطّط للالتقاط على الجوّال والمعالجة على سطح المكتب من اليوم الأول.',
          '**الإشارة إلى `http://localhost:11434/v1` من جهاز مختلف.** Localhost خاص بكل جهاز. إن كنت تُشغّل Ollama على جهاز سطح مكتب وLogseq على كمبيوتر محمول، تحتاج عنوان IP الشبكة المحلية لسطح المكتب (`http://192.168.1.20:11434/v1`) بالإضافة إلى ربط Ollama بـ `0.0.0.0:11434`.',
          '**مزامنة قاعدة بيانات تضمينات Joplin Jarvis مع مستوى WebDAV مجاني بحصة صغيرة.** تتزايد قواعد بيانات التضمينات بنحو 150–250 ميغابايت لكل 5,000 ملاحظة. المستويات المجانية (Dropbox 2 غيغابايت) تصل إلى الحد بسرعة بحجم دفتر الملاحظات. خطّط لـ Joplin Server ذاتي الاستضافة أو مستوى مدفوع حين تتجاوز دفاتر الملاحظات ~5,000 ملاحظة.',
          '**عدم إجراء التقاط حزم للتدقيق مرةً واحدة.** كلا الملحقين مفتوح المصدر ويعملان بشكل سليم، لكن الاختبار الوحيد الحاسم لأن مكدسك محلي فقط هو تشغيل Wireshark / Little Snitch / ما يعادلهما أثناء استخدام الذكاء الاصطناعي والتحقق من صفر حركة مرور صادرة. افعل ذلك مرةً واحدة بعد الإعداد، وثّق النتيجة، وتقدّم.',
          '**محاولة استخدام Logseq + logseq-copilot للاسترجاع المدعوم بالتضمينات.** لا يمتلك logseq-copilot فهرس تضمين لكامل الرسم البياني في 2026. إن كنت تحتاج "اسأل كل رسمي البياني"، انتقل إلى Joplin + Jarvis أو استخدم Obsidian + Smart Connections. يتميز Logseq في الذكاء الاصطناعي الأصيل لأداة التخطيط الهرمي، لا في البحث الدلالي.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Logseq — [logseq.com](https://logseq.com) و[github.com/logseq/logseq](https://github.com/logseq/logseq) (أداة تخطيط هرمي مفتوحة المصدر؛ AGPL 3.0).',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot) (ملحق Logseq مجتمعي؛ دون ترخيص مذكور).',
          'Joplin — [joplinapp.org](https://joplinapp.org) و[github.com/laurent22/joplin](https://github.com/laurent22/joplin) (دفتر ملاحظات مفتوح المصدر؛ AGPL 3.0).',
          'Jarvis (Joplin) — [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) (ملحق Joplin مفتوح المصدر؛ AGPL 3.0).',
          'Ollama — [ollama.com](https://ollama.com) و[github.com/ollama/ollama](https://github.com/ollama/ollama) (وقت تشغيل LLM محلي؛ MIT).',
          'ممارسات الأمان في Notion AI (الموفرون والتدريب والاحتفاظ) — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices) (وثائق الموفر للسياق المقارن).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن لـ Logseq أن يحل محل Notion لمستخدمي الذكاء الاصطناعي؟',
            a: 'نعم لصفحات النثر وسير عمل اليوميات اليومية. ثبّت logseq-copilot وأشِر إليه نحو Ollama، وستحصل على دردشة وتلخيص وتوليد قائم على القوالب داخل Logseq — دون خروج البيانات من جهازك. الفجوة هي قواعد البيانات المنظمة: طرق عرض قاعدة بيانات Notion (متتبعات المشاريع، CRM) ليس لها مكافئ نظيف في Logseq. المستخدمون الثقيلون في النصوص يستبدلون Notion كلياً؛ المستخدمون الثقيلون في قواعد البيانات يقبلون إعادة الهيكلة اليدوية أو يُبقون قواعد بيانات محددة في Notion (بدون ذكاء اصطناعي) بينما ينقلون النصوص إلى Logseq.',
          },
          {
            q: 'هل يدعم Joplin ملحقات الذكاء الاصطناعي المحلية؟',
            a: 'نعم. الملحق الموصى به في 2026 هو Jarvis، الذي يوفر دردشةً وتلخيصاً وبحثاً دلالياً مدعوماً بالتضمينات عبر دفتر الملاحظات. هيّئ Jarvis لاستخدام Ollama على `http://localhost:11434/v1` للدردشة و`http://localhost:11434/v1` مع `nomic-embed-text` للتضمينات. توجد ملحقات Joplin أخرى متوافقة مع Ollama، لكن Jarvis هو الأكثر صيانةً نشطةً وميزات.',
          },
          {
            q: 'أيهما لديه مزامنة أفضل بدون سحابة — Logseq أم Joplin؟',
            a: 'لدى Joplin أوسع وأكثر تجربة مصقولة للمزامنة بدون سحابة. يدعم Joplin Joplin Server ذاتي الاستضافة وWebDAV وNextcloud بالإضافة إلى E2EE من الدرجة الأولى فوق أي خلفية. لدى Logseq مزامنة Git مدمجة (ممتازة للمطورين) ويعمل مع Syncthing أو iCloud Drive، لكنه يفتقر إلى مكافئ ذاتي الاستضافة لـ Joplin Server. للفرق التي تريد مزامنة قابلة للتدقيق في المبنى، Joplin Server هو الخيار الأفضل؛ للمطورين الذين يريدون تاريخاً يتتبعه Git، مزامنة Git في Logseq هي الخيار الأفضل.',
          },
          {
            q: 'هل يمكنني الانتقال من Notion إلى Logseq مع الحفاظ على ميزات الذكاء الاصطناعي؟',
            a: 'ينقل الانتقال المحتوى، وليس اشتراك Notion AI. صدّر من Notion بـ Markdown، استورد إلى Logseq، ثم ثبّت logseq-copilot وهيّئه مع Ollama — تُعاد بناء طبقة الذكاء الاصطناعي محلياً. يُحافظ Logseq على التداخل على مستوى الكتل من Notion بشكل أفضل من Joplin لأن كلا الأداتين تستخدمان الكتل ذات المسافة البادئة للقوائم كعنصر أساسي. ميزات Notion AI (الإكمال التلقائي، الخصائص الذكية في قواعد البيانات) ليس لها مكافئات مباشرة في Logseq — يجب إعادة بناء تلك سير العمل بموجّهات logseq-copilot أو نصوص برمجية.',
          },
          {
            q: 'هل يعمل Logseq بالكامل دون اتصال؟',
            a: 'نعم. Logseq تطبيق سطح مكتب محلي بدون أي مكوّن سحابي مطلوب. الرسم البياني مجلد من ملفات Markdown؛ التطبيق يقرأها ويكتبها محلياً. الوصول إلى الشبكة ضروري فقط للمزامنة مع خادم بعيد (git push، اكتشاف أقران Syncthing، Logseq Sync) ولتشغيل logseq-copilot مع موفر LLM سحابي — هذا الأخير اختياري. مع Ollama كموفر LLM، يعمل المكدس بأكمله دون اتصال.',
          },
          {
            q: 'هل ملحقات الذكاء الاصطناعي في Joplin بنفس نضج ملحقات Obsidian؟',
            a: 'لدى Obsidian ملحقات ذكاء اصطناعي أكثر وعدد أكبر من المطورين المتزامنين. لدى Joplin ملحقات أقل، لكن Jarvis كامل الميزات ويُصان بشكل نشط — يغطي الدردشة والتلخيص والاسترجاع المدعوم بالتضمينات في ملحق واحد. بالنسبة لمعظم المستخدمين، يُضاهي Jarvis أو يتفوق على مزيج Obsidian Copilot + Smart Connections في دفاتر Joplin لـ Markdown العادي؛ للمستخدمين المتقدمين الذين يريدون تنوع الملحقات (محركات قوالب، دردشة شخصيات، منشئو MOC)، لا يزال Obsidian يمتلك خيارات أكثر.',
          },
          {
            q: 'أيهما أفضل لليوميات اليومية مع الذكاء الاصطناعي — Logseq أم Joplin؟',
            a: 'Logseq. اليومية اليومية عنصر أساسي مدمج في Logseq — كل يوم يحصل تلقائياً على صفحة يومية، الكتل من الدرجة الأولى، ومخرجات logseq-copilot تصبح كتلاً متداخلة تحت الموجّه. سير عمل ذكاء اصطناعي اليومية (ملخص نهاية اليوم، المراجعة الأسبوعية، وسم الحالة المزاجية) تبدو أصيلة. يمكن لـ Joplin تكرار ذلك بدفاتر شهرية وموجّهات Jarvis، لكن الاحتكاك أكبر.',
          },
          {
            q: 'هل يمكنني استخدام نفس المخزن على أجهزة متعددة؟',
            a: 'نعم — كلتا الأداتين تدعمان الاستخدام متعدد الأجهزة عبر طبقة المزامنة. Logseq: Git وSyncthing وiCloud Drive أو Logseq Sync. Joplin: Joplin Cloud وJoplin Server ذاتي الاستضافة وWebDAV وNextcloud وDropbox أو OneDrive. تحذير: تعمل ملحقات الذكاء الاصطناعي على سطح المكتب فقط. تتزامن محتويات المخزن مع الجوّال، لكن logseq-copilot وJarvis لا يعملان هناك. خطّط للذكاء الاصطناعي على سطح المكتب والالتقاط على الجوّال.',
          },
          {
            q: 'هل تعمل ملحقات الذكاء الاصطناعي مع Joplin Mobile أو Logseq Mobile؟',
            a: 'لا — لا تدعم أيٌّ من الأداتين الملحقات على الجوّال في 2026. Logseq Mobile وJoplin Mobile سطحا قراءة/كتابة للمخزن المزامَن، لكن وقت تشغيل الملحقات (Node.js / Electron) غير موجود في التطبيقات المحمولة. ميزات الذكاء الاصطناعي (logseq-copilot، Jarvis) تعمل على سطح المكتب فقط. إن كان الذكاء الاصطناعي على الجوّال مهماً، البدائل هي Obsidian Mobile + Ollama على الشبكة المحلية، أو التقاط على الجوّال والمعالجة على سطح المكتب.',
          },
          {
            q: 'هل تكامل الذكاء الاصطناعي المحلي مفتوح المصدر أكثر أماناً من Notion AI؟',
            a: 'الهندسة مختلفة. يُرسل Notion AI محتوى الملاحظات إلى موفري نماذج لغوية من أطراف ثالثة بحكم التصميم؛ ويذكر Notion أنه بشكل افتراضي لا يدرّب هو ولا موفروه على بيانات العملاء، وأن Enterprise توفر عدم الاحتفاظ بالبيانات. Logseq + logseq-copilot + Ollama وJoplin + Jarvis + Ollama لا يُرسلان أي شيء إلى طرف ثالث ما لم تُهيّئ صراحةً موفر LLM سحابي. بالنسبة لبيانات الاتحاد الأوروبي الخاضعة للائحة GDPR والرعاية الصحية والقانون والصحافة، هذا الفارق مهم: المكدسات المحلية بلا معالج بيانات، وبلا نقل دولي، وبلا معالج فرعي لطبقة الذكاء الاصطناعي. قابلية التدقيق أيضاً أبسط — التقاط حزم واحد يُظهر ما إذا كانت هناك حركة مرور صادرة أثناء استخدام الذكاء الاصطناعي.',
          },
          {
            q: 'هل يدعم Logseq تقنية RAG أو يعمل كقاعدة معرفة محلية؟',
            a: 'ليس افتراضياً في 2026. لا يمتلك Logseq فهرس تضمينات على مستوى الخزنة بأكملها، لذا لا يستطيع logseq-copilot تنفيذ التوليد المعزز بالاسترجاع (RAG) — أي البحث الدلالي عبر الرسم البياني بأكمله. يعتمد الذكاء الاصطناعي فيه على الروابط الخلفية الصريحة والصفحة النشطة أو الكتل المحددة كسياق، وليس على التضمينات. إذا كنت بحاجة إلى قاعدة معرفة محلية قابلة للبحث تعتمد على RAG، استخدم Joplin + Jarvis، الذي يُضمّن كل ملاحظة باستخدام nomic-embed-text أو mxbai-embed-large ويسترجع المقاطع ذات الصلة للمحادثة. يظل Logseq الخيار الأقوى للذكاء الاصطناعي الأصيل لأداة التخطيط الهرمي (كتل الدردشة، ملخص اليومية) — لكن ليس للأسئلة والأجوبة الدلالية عبر كامل الرسم البياني.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Obsidian + LLM محلي: 5 ملحقات تحوّل مخزنك إلى دماغ ثانٍ (2026)](/ar/power-local-llm/local-llm-with-obsidian-2026) — مقال شقيق لمستخدمي Obsidian؛ البديل المتقدم الذي يقارنه هؤلاء القراء عادةً.',
          '[قاعدة المعرفة الشخصية مع LLM محلي 2026](/ar/power-local-llm/local-llm-personal-knowledge-base-2026) — هندسة PKB الأشمل التي يُغذّيها Logseq وJoplin؛ يغطي طبقة RAG وخطوط أنابيب الالتقاط وسير عمل أكثر من 10 آلاف عنصر.',
          '[استبدل Grammarly وNotion AI بـ LLM محلي (2026)](/ar/power-local-llm/replace-grammarly-notion-ai-with-local) — دليل استبدال SaaS المجاور المركّز تحديداً على مسار الخروج من Notion AI.',
          '[استبدل Zapier بوكلاء ذكاء اصطناعي محليين: 5 سير عمل توفر /شهر (2026)](/ar/power-local-llm/replace-zapier-with-local-ai-agents) — استبدال مكدس إنتاجية مجاور للقراء الذين يدمجون التبعيات على SaaS.',
          '[مراجعة Khoj 2026: دماغ ثانٍ بالذكاء الاصطناعي مستضاف ذاتيًا](/ar/power-local-llm/khoj-ai-second-brain-review) — دماغ ثانٍ بالذكاء الاصطناعي مرخّص بـ AGPL مع مزامنة أصلية مع Obsidian وNotion، بديل يستحق المقارنة بإعداد Logseq/Joplin.',
          '[أفضل نماذج LLM المحلية في 2026](/ar/local-llms/best-local-llms-2026) — مرجع النماذج لاختيار نماذج الدردشة والتضمينات التي تعمل خلف logseq-copilot وJarvis.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — إدخالات الدليل لـ Logseq وJoplin وOllama وlogseq-copilot وJarvis مع التراخيص والروابط.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Logseq وJoplin مع نماذج اللغة المحلية: ملاحظات ذكية بدون مزامنة سحابية (2026)',
      description: '⁨Logseq⁩ مع ⁨Ollama⁩ كنموذج لغوي محلي: ملحق ⁨logseq-copilot⁩، وحدود ⁨RAG⁩ مقارنة بـ ⁨Joplin⁩ + ⁨Jarvis⁩، ومزامنة بلا سحابة، ومقارنة بـ ⁨Obsidian⁩. 2026.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/local-llm-with-logseq-and-joplin',
      inLanguage: 'ar',
      datePublished: '2026-05-08',
      dateModified: '2026-12-18',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-18',
    next_refresh_due: '2026-11-08',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-ko.webp',
    title: 'Logseq와 Joplin으로 로컬 LLM 활용하기: 클라우드 동기화 없는 스마트 노트 (2026)',
    seoTitle: 'Logseq + Ollama 로컬 LLM: RAG와 Joplin 비교 2026',
    intro:
      '[Logseq](https://logseq.com)와 [Joplin](https://joplinapp.org)은 2026년 현재 로컬 LLM과 깔끔하게 연동되며 클라우드 왕복을 전혀 필요로 하지 않는 두 가지 오픈소스 노트 앱입니다. Logseq는 logseq-copilot 플러그인을 [Ollama](https://ollama.com)에 연결하여 아웃라이너 네이티브 채팅과 일일 저널 AI를 제공하고, Joplin은 Jarvis 플러그인을 Ollama에 연결하여 노트 인식 채팅, 요약, 임베딩 기반 검색을 지원합니다 — 진정한 로컬 RAG 지식 베이스에 가장 가까운 조합입니다. 두 도구 모두 기본 아키텍처 측면에서 Notion AI보다 GDPR에 더 친화적입니다. Notion은 페이지 내용을 제3자 모델 공급자에 전송하지만, Logseq와 Joplin은 별도로 설정하지 않는 한 아무것도 전송하지 않습니다. 2026년의 주요 제약은 모바일입니다. Logseq와 Joplin 모두 iOS 또는 Android에서 플러그인을 지원하지 않으므로 AI 기능은 데스크톱에서만 실행됩니다. 이 가이드는 Ollama 설정, RAG/임베딩 지원, 클라우드 없는 동기화 경로(iOS 포함), 모바일 호환성, Obsidian과의 비교, Notion에서의 마이그레이션 경로를 기준으로 두 도구를 비교합니다.',
    metaDescription:
      'Logseq + Ollama 로컬 LLM 가이드: logseq-copilot 플러그인, RAG 한계 대비 Joplin + Jarvis, 클라우드 없는 동기화, Obsidian과의 비교를 다룹니다. 2026년.',
    twitterDescription:
      '오픈소스 노트 + 클라우드 없는 로컬 AI: Logseq(Ollama, RAG 미지원) vs Joplin + Jarvis(RAG 기반 지식 베이스). 동기화, 모바일 격차, Notion 마이그레이션을 다룹니다. 2026.',
    current_models_mentioned: [
      'Llama 3.2 3B',
      'Phi-4 Mini',
      'Gemma 3 4B',
      'Qwen3 1.7B',
      'nomic-embed-text',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
      'Mac M3 Pro / M4 (통합 메모리 16GB 이상)',
      'RTX 3060 12GB 또는 RTX 4060 8GB 장착 PC',
      '16GB RAM 장착 PC (CPU 전용 폴백)',
    ],
    audience:
      '오픈소스 노트 앱 사용자, 프라이버시를 중시하는 지식 근로자, GDPR 적용을 받는 EU/DACH 전문가, Notion AI 이탈 사용자, OpenAI나 Anthropic에 노트를 전송하지 않으면서 AI 기능을 원하는 일일 저널 사용자.',
    readTime: '14분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin 로컬 LLM 플러그인',
    targetKeywords: [
      '로컬 llm 설치 방법',
      'logseq 로컬 llm 설정',
      'joplin 로컬 ai 플러그인',
      'logseq copilot ollama 연동',
      'logseq 로컬 지식 베이스',
      '오픈소스 노트 ai 프라이버시',
      'notion ai 대안 gdpr',
    ],
    leadAnswerBlock:
      '**2026년 대부분의 독자에게 Ollama와 조합한 Logseq + logseq-copilot 또는 Joplin + Jarvis가 Notion AI의 올바른 프라이빗 대안입니다.** 일일 저널 + 아웃라이너 워크플로우에서 생활하신다면 Logseq를, 종단 간 암호화 동기화를 갖춘 순수 Markdown 노트를 원하신다면 Joplin을 선택하십시오. 두 앱 모두 `http://localhost:11434/v1`에서 Ollama에 연결하고, 기본적으로 현재 노트와의 채팅을 지원하며, 허용적인 라이선스(Logseq AGPL 3.0, Joplin AGPL 3.0 — 동일 계열) 하에 오픈소스입니다. 노트북 전체를 대상으로 검색 가능한 RAG(검색 증강 생성) 기반 로컬 지식 베이스가 필요하다면 Joplin + Jarvis를 선택하십시오 — Logseq는 2026년 기준 저장소 전체 임베딩 인덱스가 없어 기본적으로는 RAG 기반 지식 베이스가 아닙니다. 플러그인에서 클라우드 공급자를 명시적으로 설정하지 않는 한 어느 쪽도 노트 내용을 클라우드에 전송하지 않습니다. 2026년의 엄격한 한계: 두 도구 모두 iOS나 Android에서 플러그인을 지원하지 않으므로 AI 기능은 데스크톱 전용입니다. 모바일은 수동 캡처 화면이 되고, AI 처리는 데스크톱에서 이루어집니다. Notion AI에서의 마이그레이션의 경우, Logseq는 Notion의 네이티브 Markdown 내보내기를 통한 가져오기 경로가 더 깔끔하고, Joplin의 Notion 가져오기는 기능하지만 블록 수준 구조를 잃습니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 프라이빗 로컬 LLM을 위한 Logseq 또는 Joplin의 최적 플러그인 조합은 무엇입니까?',
        answer:
          'Logseq + logseq-copilot 또는 Joplin + Jarvis 플러그인으로, 둘 다 `http://localhost:11434/v1`의 Ollama를 가리킵니다. logseq-copilot은 Logseq 내에 채팅 블록과 슬래시 명령어를 추가하고, Jarvis는 Joplin 내에 채팅, 요약, 임베딩 기반 Q&A를 추가합니다. 두 플러그인 모두 AGPL 오픈소스이며, 기본적으로 로컬에서만 실행되고, Ollama를 기본 지원합니다. 2026년 권장 채팅 모델은 Llama 3.2 3B(기본값) 또는 RAM 8GB 시스템용 Phi-4 Mini입니다. 임베딩 기반 검색(Joplin Jarvis 전용 — 2026년 Logseq는 현재 전체 볼트 임베딩 플러그인 없음)에는 nomic-embed-text 또는 mxbai-embed-large를 사용하십시오. 모바일 플러그인 지원: 2026년 어느 도구에서도 제공되지 않음 — AI 기능은 데스크톱에서만 실행됩니다.',
        bullets: [
          'Logseq + logseq-copilot — 아웃라이너 내 슬래시 명령어를 통한 채팅 블록. 일일 저널 및 그래프 워크플로우에 이상적입니다.',
          'Joplin + Jarvis 플러그인 — 채팅 사이드바, 요약, 임베딩 기반 시맨틱 검색. 강력한 동기화를 갖춘 순수 Markdown 노트에 이상적입니다.',
          '두 플러그인 모두 `http://localhost:11434/v1`을 통해 Ollama를 가리킴 — 기본적으로 클라우드 호출 없음.',
          'Logseq 클라우드 없는 동기화: Git(내장) 또는 Syncthing/iCloud Drive를 통한 로컬 파일 동기화. Joplin 동기화: 종단 간 암호화 Joplin Cloud, 자체 호스팅 Joplin Server, 또는 E2EE를 갖춘 Nextcloud / WebDAV / Dropbox / OneDrive.',
          '모바일 플러그인 격차(2026): Logseq Mobile도 Joplin Mobile도 플러그인을 지원하지 않음. AI 기능은 데스크톱 전용 — 모바일은 캡처, 데스크톱은 처리.',
          'Notion AI에서의 마이그레이션: Logseq는 가장 깔끔한 Markdown 가져오기 경로를 제공하고, Joplin은 블록 수준 구조를 잃지만 내용을 보존합니다. 전환하는 즉시 두 앱 모두 페이지 내용을 Notion의 AI 공급자에게 전송하는 일이 중단됩니다.',
          '권장 Ollama 모델: 채팅 — Llama 3.2 3B 또는 Phi-4 Mini; 임베딩(Joplin Jarvis 전용) — nomic-embed-text 또는 mxbai-embed-large.',
        ],
        updatedDate: '2026-05-08',
      },
    },
    toc: [
      { label: '핵심 요점', anchor: '#key-takeaways' },
      { label: '빠른 정보', anchor: '#quick-facts' },
      { label: 'Logseq 또는 Joplin: 어느 것을 선택해야 합니까?', anchor: '#which-tool' },
      { label: '도구 비교표', anchor: '#comparison-table' },
      { label: 'Ollama와 함께하는 Logseq AI 플러그인', anchor: '#logseq-ai' },
      { label: 'Ollama와 함께하는 Joplin AI 플러그인', anchor: '#joplin-ai' },
      { label: 'Notion AI에 반대하는 프라이버시 논거', anchor: '#vs-notion' },
      { label: '클라우드 없는 동기화: Git, Syncthing, Joplin Server', anchor: '#sync' },
      { label: '모바일 플러그인 격차: 작동하는 것과 그렇지 않은 것', anchor: '#mobile' },
      { label: 'GDPR 및 EU 데이터 거주', anchor: '#gdpr' },
      { label: 'Notion AI에서 Logseq 또는 Joplin으로 마이그레이션', anchor: '#notion-migration' },
      { label: '워크플로우 예시: 일일 저널, 회의 노트, 리서치', anchor: '#workflows' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 글', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Logseq + logseq-copilot은 아웃라이너 / 일일 저널 사용자에게 권장되는 조합입니다.** logseq-copilot은 `http://localhost:11434/v1`의 Ollama에 연결하여 Logseq 내에 채팅 블록과 슬래시 명령어를 추가합니다. 이미 Logseq의 일일 저널 페이지 모델에서 생활하는 사용자에게 이상적입니다.',
          '**Joplin + Jarvis는 순수 Markdown 노트 사용자에게 권장되는 조합입니다.** Jarvis는 전체 노트북에 채팅 사이드바, 요약 명령어, 임베딩 기반 시맨틱 검색을 추가합니다. 강력한 종단 간 암호화 동기화를 갖춘 Notion 스타일 노트북을 원하는 사용자에게 이상적입니다.',
          '**두 도구 모두 AGPL 3.0 하에 오픈소스입니다** — 라이선스는 개인 및 상업적 사용에 허용적이며, 수정하여 공개적으로 호스팅하는 경우 소스 코드를 공개해야 하는 제약만 있습니다.',
          '**프라이버시 자세는 아키텍처 측면에서 Notion AI를 능가합니다.** Notion AI는 설계상 페이지 내용을 제3자 모델 공급자에 전송하지만, Logseq와 Joplin은 클라우드 공급자를 명시적으로 설정하지 않는 한 아무것도 전송하지 않습니다. 이 차이는 의료, 법률, 저널리즘, GDPR 적용 맥락에서 중요합니다.',
          '**모바일 플러그인 격차가 2026년 최대 제약입니다.** Logseq Mobile도 Joplin Mobile도 플러그인을 지원하지 않습니다. AI 기능은 데스크톱에서만 실행되며, 모바일은 캡처(노트 작성) 화면이 되고, 처리(요약, 채팅, 검색)는 나중에 데스크톱에서 이루어집니다.',
          '**클라우드 없는 동기화는 간단하지만 각 도구가 서로 다른 접근 방식을 취합니다.** Logseq는 내장 Git 동기화를 갖추고 있으며 Syncthing 또는 iCloud Drive와 깔끔하게 작동합니다. Joplin은 종단 간 암호화 Joplin Cloud, 자체 호스팅 Joplin Server, 또는 E2EE를 갖춘 WebDAV / Nextcloud / Dropbox 백엔드를 제공합니다. 이는 Markdown 파일 그래프(현재 Logseq OG로 별도 유지)에 해당합니다. Logseq는 2.0 버전부터 그래프를 데이터베이스에 저장하므로 사용 중인 버전의 동기화와 플러그인 지원을 확인하세요.',
          '**Notion AI에서의 마이그레이션은 두 도구 모두 처리하는 일방향 이동입니다.** Logseq는 블록 수준 충실도가 높은 Notion Markdown 내보내기를 가져오고, Joplin은 내용을 가져오지만 중첩된 블록을 평탄화합니다. 마이그레이션 후에는 결정하지 않는 한 어떤 노트도 귀하의 컴퓨터를 떠나지 않습니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 정보',
        items: [
          '**다루는 도구:** Logseq(아웃라이너, 일일 저널 우선)와 Joplin(순수 Markdown 노트북). [Obsidian](https://obsidian.md)은 참조용으로 언급되며 전용 가이드는 맨 아래에 링크되어 있습니다.',
          '**주요 AI 플러그인:** Logseq용 logseq-copilot; Joplin용 Jarvis(및 유사한 Ollama 호환 플러그인).',
          '**LLM 백엔드:** `http://localhost:11434/v1`의 Ollama(권장), 또는 OpenAI 호환 로컬 엔드포인트([LM Studio](https://lmstudio.ai), llama.cpp 서버, vLLM).',
          '**권장 채팅 모델:** Llama 3.2 3B, Phi-4 Mini, Gemma 3 4B (RAM 16GB 시스템); Qwen3 1.7B (RAM 8GB).',
          '**권장 임베딩 모델(Joplin Jarvis 전용):** nomic-embed-text (768차원, 빠름), mxbai-embed-large (1024차원, 더 정확).',
          '**라이선스:** Logseq AGPL 3.0; Joplin AGPL 3.0; logseq-copilot은 라이선스를 명시하지 않습니다(jarodise의 커뮤니티 플러그인, 마지막 업데이트 2025년 1월 10일); Jarvis(Joplin) AGPL 3.0.',
          '**동기화 경로:** Logseq — 내장 Git, Syncthing, iCloud Drive, Logseq Sync(유료). Joplin — Joplin Cloud(유료, E2EE), 자체 호스팅 Joplin Server, WebDAV, Nextcloud, Dropbox, OneDrive(모두 E2EE 지원).',
          '**모바일 플러그인:** 2026년 어느 도구에서도 지원되지 않음 — AI는 데스크톱 전용.',
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq 또는 Joplin: 어느 것을 선택해야 합니까?',
        content:
          '**노트 워크플로우가 주로 일일 저널 또는 그래프 형식이라면 Logseq를, 강력한 동기화 요구를 갖춘 순수 Markdown 문서라면 Joplin을 선택하십시오.** 두 도구는 서로 다른 정신 모델을 가지고 있습니다. Logseq는 양방향 링크와 기본 캡처 화면으로서의 일일 저널 페이지를 갖춘 아웃라이너이고, Joplin은 태그, 검색, 종단 간 암호화 동기화를 갖춘 Markdown 파일 노트북입니다. 2026년 AI 플러그인 생태계는 이를 반영합니다. logseq-copilot은 아웃라이너 블록 내에 통합되고, Jarvis는 Joplin 사이드바 내에 통합됩니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq + logseq-copilot은 아웃라이너 / 일일 저널 워크플로우에 적합하고, Joplin + Jarvis는 강력한 종단 간 암호화 동기화를 갖춘 순수 Markdown 노트북 워크플로우에 적합합니다.',
          },
          {
            type: 'plain-terms',
            text: '두 도구 모두 Notion AI의 프라이빗 대안입니다. 선택은 주로 어떻게 노트를 작성하느냐에 달려 있습니다. Logseq는 노트를 중첩된 글머리 기호로 처리하고 자동으로 일일 저널 페이지를 제공합니다. 소리 내어 생각하기, 타임스탬프 캡처, 그래프 스타일 상호 참조에 적합합니다. Joplin은 노트를 노트북의 완전한 Markdown 문서로 처리합니다. 긴 형식의 글쓰기, 구조화된 문서화, 암호화 동기화가 필요한 장치에 적합합니다. 두 앱 모두 Ollama를 통한 로컬 LLM으로 작동하고, 오픈소스이며, Notion에서 전환하는 즉시 누구에게도 데이터를 전송하지 않습니다.',
          },
        ],
        decisionBlock: {
          title: '결정: Logseq 또는 Joplin?',
          localIf: [
            '일일 저널을 작성하며 AI가 날짜를 요약 / 그룹화 / 연결하기를 원함 → Logseq + logseq-copilot',
            '그래프 스타일 백링크와 인라인 채팅이 있는 아웃라이너 블록을 원함 → Logseq + logseq-copilot',
            '긴 형식 Markdown 노트(리서치, 문서화, 초고) 작성 → Joplin + Jarvis',
            '장치 간 종단 간 암호화 동기화가 필요함 → Joplin(더 나은 E2EE 제안)',
            '전체 노트북에 걸친 임베딩 기반 시맨틱 검색을 원함 → Joplin + Jarvis(2026년 Logseq에 동등한 기능 없음)',
            'Notion에서 마이그레이션하며 블록 수준 충실도를 최대화하고 싶음 → Logseq',
          ],
          cloudIf: [
            'iOS 또는 Android에서 AI 기능이 필요함(캡처만이 아닌) → 2026년 어느 도구도 모바일에서 플러그인을 지원하지 않음; Tailscale과 함께 Obsidian Mobile + Ollama(LAN) 고려',
            '동일 볼트에서 실시간 다중 사용자 협업이 필요함 → Logseq와 Joplin 모두 설계상 단일 사용자용; 협업 편집은 이들의 모델에 없음',
            '각 채팅 응답에 GPT-5.5급 품질이 필요함 → 클라우드 동등 제품(로컬 스택은 약 70% 수준에 도달)',
          ],
          quick: [
            '일일 저널 + 아웃라이너: Logseq + logseq-copilot',
            '순수 Markdown 노트북 + E2EE 동기화: Joplin + Jarvis',
            '모바일 AI 기능: 2026년 실현 불가 — 모바일은 캡처, 데스크톱은 처리',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '일반적인 패턴은 두 앱을 모두 실행하는 것입니다. Logseq는 일일 저널과 빠른 캡처(모두 타임스탬프)에, Joplin은 영구 참조 노트(더 길고, 태그가 달리고, 암호화되어 동기화됨)에 사용합니다. 두 도구는 데이터베이스를 공유하지 않지만 무겁지 않습니다. 두 앱을 모두 실행하면 합산 약 200–400MB의 RAM이 추가됩니다. 두 앱에서 로컬 LLM을 사용하여 "생각"에는 Logseq를, "지식"에는 Joplin을 활용하십시오.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: '도구 비교표',
        content:
          '**가장 중요한 네 가지 축: AI 플러그인 깊이, 클라우드 없는 동기화, 모바일 플러그인 지원, 가장 적합한 워크플로우.** Obsidian은 참조용으로 포함됩니다. 세 가지 도구를 비교하는 독자는 맨 아래에 링크된 Obsidian 전용 가이드도 읽어야 합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Logseq는 아웃라이너 네이티브 AI와 Git 동기화에서, Joplin은 종단 간 암호화 동기화와 임베딩 기반 검색에서, Obsidian은 유료 동기화와 비OSI 라이선스 비용으로 플러그인 폭에서 선두입니다.',
          },
        ],
        columns: ['도구', 'AI 플러그인', '동기화(클라우드 없음)', '모바일', '이상적인 용도'],
        rows: [
          { '도구': '[Logseq](https://logseq.com)', 'AI 플러그인': 'logseq-copilot(채팅 블록, 슬래시 명령어), GPT-3 플러그인 변형', '동기화(클라우드 없음)': '내장 Git, Syncthing, iCloud Drive, Logseq Sync(유료 E2EE)', '모바일': '모바일 앱 제공; 모바일에서 플러그인 미지원(2026)', '이상적인 용도': '일일 저널 + 아웃라이너 워크플로우' },
          { '도구': '[Joplin](https://joplinapp.org)', 'AI 플러그인': 'Jarvis(채팅, 요약, 임베딩 기반 Q&A), [Ollama](https://ollama.com) 호환 통합', '동기화(클라우드 없음)': 'Joplin Cloud(유료 E2EE), 자체 호스팅 Joplin Server, WebDAV, Nextcloud, Dropbox, OneDrive(모두 E2EE 지원)', '모바일': '모바일 앱 제공; 모바일에서 플러그인 미지원(2026)', '이상적인 용도': 'Markdown 노트북 + E2EE 동기화' },
          { '도구': '[Obsidian](https://obsidian.md)(참조)', 'AI 플러그인': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot (주요 AI 플러그인)', '동기화(클라우드 없음)': 'Git, Syncthing, iCloud Drive, Obsidian Sync(유료 E2EE)', '모바일': '모바일 앱이 대부분의 플러그인 지원; Ollama에 대한 LAN 접근 필요', '이상적인 용도': '유료 플러그인 / 유료 동기화를 갖춘 고급 사용자' },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq + logseq-copilot 대 Joplin + Jarvis 비교: RAG 기반 임베딩 검색(nomic-embed-text, mxbai-embed-large)을 지원하는 것은 Joplin뿐이며, 2026년 기준 두 도구 모두 모바일 AI 플러그인을 지원하지 않습니다.',
        callouts: [
          {
            type: 'tip',
            text: '모바일 열이 2026년 최대 차별화 요소입니다. Obsidian Mobile은 Ollama가 LAN 또는 Tailscale을 통해 접근 가능할 때 대부분의 플러그인(Smart Connections와 Copilot 포함)을 실행합니다. Logseq Mobile과 Joplin Mobile은 어떤 플러그인도 실행하지 않습니다. AI 기능은 엄격히 데스크톱 전용입니다. 모바일 AI가 중요하다면 모바일 캡처 + 데스크톱 처리를 계획하거나 Obsidian Mobile을 살펴보십시오.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Ollama와 함께하는 Logseq AI 플러그인',
        content:
          '**2026년 권장 Logseq AI 플러그인은 logseq-copilot입니다 — Copilot for Obsidian과 동일한 저자가 만들었으며 Ollama를 가리키도록 설정됩니다.** 이 플러그인은 Logseq 아웃라이너 내에 채팅 블록(`/copilot` 슬래시 명령어), 인라인 재작성, 저널 인식 프롬프트를 추가합니다. Logseq는 현재 Smart Connections에 해당하는 기능(전체 볼트 임베딩 인덱스)을 갖추고 있지 않으므로, 그래프 전체의 시맨틱 링크는 2026년에 아직 해결된 문제가 아닙니다.',
        items: [
          '**기능:** 슬래시 명령어를 통한 채팅 블록, 인라인 콘텐츠 생성, 활성 페이지 또는 선택한 블록을 컨텍스트로 사용하는 저널 인식 프롬프트.',
          '**설치:** 설정 → 플러그인 → 마켓플레이스 → "logseq-copilot" 검색 → 설치 + 활성화. 저자: jarodise. 2025년 1월 10일 이후 업데이트가 없습니다.',
          '**Ollama 설정:** 설정 → logseq-copilot → API Provider → "Custom OpenAI" 또는 "Ollama" → API 기본 URL `http://localhost:11434/v1` → 모델 `llama3.2:3b`(또는 Ollama 모델 이름).',
          '**슬래시 명령어:** 임의의 블록에서 `/copilot`을 입력하여 채팅을 시작합니다. 출력이 프롬프트 아래 중첩된 블록으로 나타납니다 — 아웃라이너 네이티브이므로 응답이 일급 아웃라인 콘텐츠가 됩니다.',
          '**선택 기반 프롬프트:** 블록을 선택 → 사용자 지정 프롬프트 템플릿 실행("이것을 세 가지 요점으로 요약하시오") → 결과가 선택 항목 아래에 추가됩니다.',
          '**일일 저널 통합:** 일일 저널 페이지를 가리키는 템플릿 → 일과 마무리 요약, 주간 리뷰 질문, 또는 백링크 확장이 원터치 액션이 됩니다.',
          '**Logseq는 RAG 기반 로컬 지식 베이스입니까? 아니요, 기본적으로는 아닙니다.** 2026년 기준 그래프 전체 임베딩 인덱스가 없습니다. Logseq 백링크는 여전히 명시적이며, 페이지 간 시맨틱(RAG 방식) 검색은 2026년 어떤 오픈소스 Logseq 플러그인으로도 지원되지 않습니다. RAG를 지원하는 로컬 지식 베이스가 필요하다면 대신 Joplin + Jarvis를 사용하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'logseq-copilot의 출력은 단순한 블록입니다 — Logseq의 다른 모든 것과 동일한 기본 요소입니다. 이것이 Obsidian에 대한 핵심 장점입니다. AI 응답은 사이드바에 떠 있는 텍스트가 아니라 링크, 태그, 쿼리, 재편집이 가능한 그래프 노드입니다. 캡처를 위해 `/copilot`을 적극 활용한 다음, 다른 노트처럼 응답 블록을 리팩토링하십시오.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Ollama와 함께하는 Joplin AI 플러그인',
        content:
          '**2026년 권장 Joplin AI 플러그인은 Jarvis입니다 — 전체 노트북에 걸쳐 채팅, 요약, 임베딩 기반 시맨틱 검색을 제공하며, 모두 Ollama 사용으로 설정 가능합니다.** Jarvis는 Smart Connections + Copilot for Obsidian을 결합한 것에 가장 가까운 Joplin 동등 기능입니다. 하나의 플러그인, 하나의 설정, 두 가지 역할.',
        items: [
          '**기능:** 채팅 사이드바, 전체 노트북 "Ask Jarvis" 명령어(임베딩 기반 검색), 선택한 노트 요약, 프롬프트에서 노트 생성, 선택 항목에 대한 사용자 지정 프롬프트.',
          '**설치:** 도구 → 옵션 → 플러그인 → "Jarvis" 검색 → 설치 + 활성화. 저자: Alon Bukai.',
          '**Ollama(채팅) 설정:** 옵션 → Jarvis → Model Provider → 사용자 지정 기본 URL이 있는 "OpenAI" → URL `http://localhost:11434/v1` → 모델 `llama3.2:3b` → API 키 임의의 비어있지 않은 문자열(Ollama는 무시함).',
          '**Ollama(임베딩) 설정:** 옵션 → Jarvis → Notes Database → Database 활성화 → Embedding Model → 사용자 지정 기본 URL이 있는 "OpenAI" → URL `http://localhost:11434/v1` → 모델 `nomic-embed-text`.',
          '**초기 인덱싱:** Jarvis는 처음 활성화될 때 각 노트를 데이터베이스에 임베딩합니다. Mac M3 Pro에서 nomic-embed-text 기준 소요 시간: 1천 개 노트 약 3분, 5천 개 노트 약 15분, 1만 개 노트 약 35분. 저장 시 재임베딩은 증분적입니다.',
          '**"Ask Jarvis" 워크플로우:** 도구 → Jarvis → Ask Jarvis → 질문 입력 → Jarvis가 임베딩 유사도로 관련 노트를 검색하고 스니펫과 질문을 채팅 모델에 전송합니다. Copilot for Obsidian의 볼트 QA에 해당합니다.',
          '**이상적인 용도:** 두 개의 별도 플러그인을 관리하지 않고 Joplin 내에서 채팅 + 검색을 모두 처리하는 단일 플러그인을 원하는 사용자.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis는 임베딩 데이터베이스를 Joplin의 SQLite 데이터베이스 내에 저장합니다. nomic-embed-text로 임베딩된 5천 개의 노트마다 데이터베이스 파일이 약 150–250MB 증가합니다. Joplin Cloud 또는 WebDAV를 통해 Joplin 프로필을 동기화하는 경우 임베딩 데이터베이스가 동기화에 포함됩니다. 대역폭 비용과 동기화 시간을 계획하십시오. Joplin의 E2EE를 사용하는 경우 임베딩 데이터베이스 자체는 전송 중에 암호화됩니다.',
          },
        ],
      },
      vsNotion: {
        id: 'vs-notion',
        title: 'Notion AI에 반대하는 프라이버시 논거',
        content:
          '**Notion AI는 설계상 페이지 내용을 제3자 모델 공급자에 전송합니다 — 이것은 아키텍처이지 설정 선택이 아닙니다.** Notion AI 기능을 페이지에서 사용하면 Notion이 페이지 내용을 해당 요청을 처리하는 모델 공급자에 전송하고, 응답은 Notion을 통해 돌아옵니다. Notion은 기본적으로 Notion과 AI 공급자 모두 고객 데이터를 모델 학습에 사용하지 않으며, Enterprise 요금제에서는 대부분의 모델이 데이터 제로 보존을 제공한다고(다른 요금제에서는 공급자가 최대 30일간 데이터를 보존) 밝히고 있습니다. 그래도 데이터는 귀하의 컴퓨터를 떠나며, 귀하의 로컬 파일 시스템이 아닌 Notion과 해당 공급자의 약관에 따라 관리됩니다. 규제 맥락(의료, 법률, 재무 자문, 저널리즘, GDPR 적용 EU 데이터)의 사용자에게 이것은 어떤 설정으로도 없앨 수 없는 구조적 차이입니다.',
        items: [
          '**Notion AI 아키텍처:** 노트가 Notion이 사용하는 모델 공급자(현재 목록은 Notion의 하위 처리자 페이지에 있음)에 의해 처리되기 위해 귀하의 컴퓨터를 떠나며, Notion의 데이터 처리 조건을 따르지만 여전히 귀하의 인프라 밖에 있습니다.',
          '**Logseq + logseq-copilot 아키텍처:** Logseq는 로컬 앱으로 실행되고, 플러그인이 로컬 Ollama로 프롬프트를 전송하며, 플러그인에서 클라우드 공급자를 명시적으로 설정하지 않는 한 어떤 노트 내용도 제3자에게 도달하지 않습니다.',
          '**Joplin + Jarvis 아키텍처:** Joplin은 로컬 앱으로 실행되고, Jarvis가 로컬 Ollama로 프롬프트를 전송하며, 임베딩 생성이 로컬에서 실행되고, Jarvis에서 클라우드 공급자를 명시적으로 설정하지 않는 한 어떤 노트 내용도 제3자에게 도달하지 않습니다.',
          '**데이터 거주:** Logseq 또는 Joplin + Ollama를 사용하면 모든 노트 내용 바이트가 귀하의 컴퓨터에 남습니다. Notion AI를 사용하면 노트 내용이 Notion의 서버와 모델 공급자에 전송되며, 이들이 어디서 운영되는지는 Notion의 하위 처리자 목록에서 확인하십시오.',
          '**감사 추적:** 로컬 LLM을 사용하면 설치 후 한 번 패킷 캡처(Wireshark, Little Snitch 등)를 실행하여 AI 사용 중 플러그인이 발신 호출을 전혀 하지 않는지 확인할 수 있습니다. Notion AI의 경우 발신 호출이 본질적입니다 — 확인할 것이 없습니다.',
          '**하위 처리자 위험:** Notion AI는 Notion의 하위 처리자 페이지에 나열된 모델 공급자에 의존하며, 각 공급자는 추가로 검토해야 할 당사자입니다. Logseq와 Joplin + Ollama는 AI 계층에 대한 하위 처리자가 없습니다.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Notion AI는 요청마다 노트 내용을 Notion의 클라우드와 모델 공급자로 전송합니다. Logseq + logseq-copilot과 Joplin + Jarvis는 동일한 요청을 localhost:11434/v1의 Ollama로 전달하므로 콘텐츠가 기기를 벗어나지 않습니다.',
        callouts: [
          {
            type: 'tip',
            text: '"내 노트 앱이 정말 프라이빗한가?"에 대한 가장 명확한 테스트는 네트워크를 끊고 AI 기능을 사용해 보는 것입니다. Logseq + logseq-copilot + Ollama: 완전히 오프라인으로 작동합니다. Joplin + Jarvis + Ollama: 완전히 오프라인으로 작동합니다. Notion AI: 오류를 반환합니다. 설정 후 한 번 이 테스트를 수행하여 스택이 의도한 대로 작동하는지 확인하십시오.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: '클라우드 없는 동기화: Git, Syncthing, Joplin Server',
        content:
          '**Logseq와 Joplin 모두 노트 내용을 제3자 클라우드에 맡기지 않아도 되는 여러 동기화 경로를 갖추고 있습니다.** 올바른 선택은 설정 없음(유료 동기화), Git으로 추적되는 기록(개발자 친화적), 또는 피어 투 피어(서버 없음) 중 어느 것을 원하느냐에 달려 있습니다.',
        items: [
          '**Logseq — 내장 Git 동기화:** 설정 → 동기화 → Git 자동 커밋 활성화. Logseq는 일정에 따라 구성된 Git 원격 저장소에 그래프를 커밋합니다. GitHub / GitLab / 자체 호스팅 Gitea와 작동합니다. 순수 Markdown 커밋으로 기록이 사람이 읽을 수 있습니다.',
          '**Logseq — Syncthing(피어 투 피어):** 각 장치에 Syncthing을 설치하고 Logseq 그래프 폴더를 가리킵니다. 종단 간 암호화, 중앙 서버 없음, 제3자 없음. 데스크톱 간 동기화에 탁월하며, Syncthing-Fork(Android) 또는 Möbius Sync(iOS)가 폴더를 최신 상태로 유지할 때 Logseq Mobile에서도 작동합니다.',
          '**Logseq — iCloud Drive:** macOS / iOS에서 iCloud Drive 내에 그래프 폴더를 유지합니다. Apple 장치에서 가장 깔끔한 경로이며, 데이터는 Apple에 의해 저장 시 암호화되지만 Apple이 키를 보유합니다(제로 지식이 아님).',
          '**Logseq Sync(유료 E2EE):** Logseq 팀의 종단 간 암호화 동기화. 단점: 유료(Pro 티어에 동기화 포함; 가격은 변동 가능 — logseq.com 참조), 하지만 모바일 포함 모든 장치에서 설정 없이 E2EE를 제공합니다.',
          '**Joplin — Joplin Cloud(유료 E2EE):** 종단 간 암호화를 갖춘 Joplin 팀의 호스팅 동기화. 소량의 노트는 무료; 유료 티어는 확장됩니다. EU에서 호스팅됩니다. 편리하고 감사 친화적입니다.',
          '**Joplin — 자체 호스팅 Joplin Server:** NAS / VPS / 홈 서버에서 Joplin Server Docker 이미지를 실행합니다. 클라이언트 간 종단 간 암호화; 서버는 암호화된 텍스트를 저장합니다. 전체 동기화 인프라 소유권을 원하는 조직에 최적입니다.',
          '**Joplin — WebDAV / Nextcloud / Dropbox / OneDrive:** Joplin은 모든 WebDAV 엔드포인트를 지원하며, Nextcloud, Dropbox, OneDrive에 대한 일급 지원도 제공합니다. 항상 그 위에 Joplin 내장 E2EE를 활성화하십시오 — 이러한 공급자들은 암호화된 텍스트만 볼 수 있습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '자체 호스팅 Joplin Server는 제3자 클라우드를 신뢰하지 않고 감사 가능한 온프레미스 동기화를 원하는 조직에 대한 답입니다. 소형 VPS 또는 홈 서버에서 실행하고, 모든 클라이언트를 가리키고, E2EE를 활성화하면 — 서버는 암호화된 텍스트만 저장하고 귀하가 호스트를 제어합니다. 이것은 Notion을 자체 호스팅(공식적으로 지원되지 않음)하거나 Obsidian Sync 인프라를 자체 호스팅하는 것보다 훨씬 쉽습니다.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: '모바일 플러그인 격차: 작동하는 것과 그렇지 않은 것',
        content:
          '**2026년 Logseq Mobile도 Joplin Mobile도 플러그인을 지원하지 않습니다 — 이것이 Obsidian에 비한 가장 큰 제약입니다.** 모바일 앱은 기능적인 캡처 및 읽기 화면이지만, logseq-copilot과 Jarvis는 데스크톱에서만 실행됩니다. 모든 AI 워크플로우는 모바일이 캡처용이고 데스크톱이 처리용이라고 가정해야 합니다.',
        items: [
          '**Logseq Mobile(iOS / Android):** 노트 보기, 편집, 캡처; 백링크와 그래프 뷰 작동; 동기화 작동. 플러그인은 실행되지 않음 — logseq-copilot 포함. AI 기능은 모바일에서 사용할 수 없습니다.',
          '**Joplin Mobile(iOS / Android):** 노트 보기, 편집, 캡처; 태그와 검색 작동; 동기화 작동(E2EE 포함). 플러그인은 실행되지 않음 — Jarvis 포함. AI 기능은 모바일에서 사용할 수 없습니다.',
          '**대체 패턴: 모바일에서 캡처, 데스크톱에서 처리.** 모바일에서 자유롭게 노트를 작성합니다. 데스크톱에 도착하면 logseq-copilot 또는 Jarvis를 실행하여 캡처된 내용을 요약, 확장, 링크, 쿼리합니다.',
          '**대체 패턴: 홈 서버 + 원격 데스크톱.** 집의 데스크톱에서 logseq-copilot 또는 Jarvis를 실행하고, AI가 필요할 때 모바일에서 Tailscale + 원격 데스크톱 / SSH 터널을 통해 해당 데스크톱에 접근합니다. 설정 비용이 추가됩니다; 가끔 사용자에게는 거의 가치가 없습니다.',
          '**대체 패턴: AI 사용 사례를 위해 Obsidian Mobile로 전환.** Obsidian Mobile은 대부분의 플러그인을 실행합니다. 모바일 AI가 중요하다면 이것이 가장 간단한 답입니다 — 도구를 바꾸는 비용으로.',
          '**격차가 존재하는 이유:** Logseq와 Joplin 모두 플러그인 엔진을 데스크톱 전용 Node.js / Electron 컨텍스트로 실행합니다. 모바일 앱은 네이티브(Logseq Capacitor, Joplin React Native)이며 플러그인 런타임을 포함하지 않습니다. 격차를 해소하려면 플러그인 아키텍처를 다시 작성해야 합니다 — 2026년에 이것을 계획한 팀은 없습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AI 사용 사례가 주로 모바일(예: 이동 중 노트를 받아쓰고 즉시 AI가 요약하기를 원함)이라면, 현재 Logseq와 Joplin은 적합한 도구가 아닙니다 — Obsidian Mobile + Ollama(LAN)가 맞습니다. AI 사용 사례가 주로 데스크톱이고 모바일 캡처(가장 일반적인 패턴)가 포함된다면, Logseq와 Joplin은 잘 작동하며 모바일 격차는 장애물이 아닌 사소한 불편함입니다.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'GDPR 및 EU 데이터 거주',
        content:
          '**EU 및 DACH 사용자에게 Logseq + logseq-copilot + Ollama와 Joplin + Jarvis + Ollama는 기본 아키텍처 측면에서 Notion AI보다 GDPR에 더 준수적입니다.** 노트 내용이 데이터 컨트롤러의 컴퓨터를 절대 떠나지 않으므로, SaaS 도구에 대해 GDPR 제28조(처리자 계약), 제44조(국제 이전), BSI IT-Grundschutz가 문서화를 요구하는 데이터 흐름이 로컬 스택에서는 단순히 존재하지 않습니다.',
        items: [
          '**제28조(처리자 계약):** Notion AI를 사용하면 Notion은 데이터 처리 부속서(DPA)에 따라 처리자로 활동하며 AI를 위해 하위 처리자에 의존하므로, DPA와 하위 처리자 목록을 검토해야 합니다. Logseq / Joplin + Ollama를 사용하면 제3자 처리자가 없습니다 — 로컬 소프트웨어를 실행하는 컨트롤러만 있습니다.',
          '**제44조(국제 이전):** Notion이 요청에 어떤 공급자를 사용하느냐에 따라 Notion AI에는 표준 계약 조항(SCC)과 이전 평가가 필요한 EU 외부로의 이전이 수반될 수 있습니다 — Notion의 DPA와 하위 처리자 목록을 확인하십시오. Ollama의 로컬 처리는 AI 단계에서 이전을 피할 수 있게 해 줍니다.',
          '**BSI IT-Grundschutz(DACH):** 독일의 연방 IT 보안 지침은 일반적으로 클라우드 서비스를 공식적인 위험 평가가 필요한 아웃소싱으로 취급합니다. 로컬 AI 처리는 더 간단한 내부 IT 조치에 해당합니다.',
          '**삭제권(제17조):** Notion AI를 사용하면 삭제된 내용이 보존 기간 동안 AI 공급자에게 남아 있을 수 있습니다(Notion은 Enterprise가 아닌 요금제에서 최대 30일이라고 밝히고 있음). 로컬 Ollama를 사용하면 삭제는 귀하의 파일 시스템에서의 삭제이며, 귀하가 관리하는 백업과 동기화 사본도 포함됩니다.',
          '**감사 가능성:** 로컬 스택은 감사하기 더 쉽습니다. 한 번 패킷 캡처를 실행하고, AI 사용 중 발신 트래픽이 없음을 확인하고, 결과를 문서화합니다. 클라우드 AI 서비스는 공급자의 SOC 2 / ISO 27001 보고서를 신뢰해야 합니다.',
          '**EU 호환 호스팅(동기화에 서버가 포함될 때):** Joplin Cloud는 EU에서 호스팅됩니다; 자체 호스팅 Joplin Server는 EU 인프라(Hetzner, OVH, IONOS)에서 호스팅 가능합니다. Logseq Sync는 Logseq Inc.(미국 소재)에 의해 운영됩니다 — EU 엄격한 거주를 위해서는 Logseq 동기화에 Git 또는 Syncthing을 선호하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'GDPR 하에서 AI 기능에 대한 방어 가능한 입장이 필요한 조직에게 Logseq 또는 Joplin의 로컬 LLM 스택이 가장 간단한 답입니다. DPA 논의는 "이러한 조항을 통해 Notion과 그 AI 하위 처리자를 사용합니다"에서 "컨트롤러 엔드포인트에서 실행되는 로컬 소프트웨어를 사용하며 관련된 처리자가 없습니다"로 바뀝니다. 규정 준수 팀의 작업이 훨씬 간단해집니다.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Notion AI에서 Logseq 또는 Joplin으로 마이그레이션',
        content:
          '**Notion은 Logseq와 Joplin 모두 가져올 수 있는 네이티브 Markdown 내보내기를 제공합니다 — Logseq는 블록 수준 구조를 더 잘 보존하고, Joplin은 내용을 보존하지만 중첩된 블록을 평탄화합니다.** 어느 쪽이든 마이그레이션은 지속적인 동기화가 아닌 일회성 내보내기-가져오기이며, 페이지 내용을 Notion의 AI 공급자에게 전송하는 일을 즉시 중단합니다.',
        numberedItems: [
          '**Notion에서 내보내기:** 설정 → 설정 및 구성원 → 설정 → "전체 워크스페이스 콘텐츠 내보내기" → "Markdown & CSV" 선택 → ZIP 다운로드. 내보내기에는 페이지당 하나의 .md 파일과 중첩 페이지용 폴더가 포함됩니다.',
          '**압축 해제 및 정리:** Notion 내보내기는 파일 이름에 긴 페이지 ID 접미사를 사용합니다(예: `My Page 1f8b2a3c4d5e6f7g8h9i.md`). 파일 이름이 새 도구에서 중요하다면 빠른 이름 바꾸기 스크립트를 실행하여 ID를 제거하십시오.',
          '**Logseq 가져오기 경로:** Logseq 열기 → 파일 → 새 그래프 → 새 폴더 가리키기 → 압축 해제된 Notion 파일을 그래프의 `pages/` 폴더에 복사합니다. Logseq가 이를 인식합니다. 백링크(Notion의 `[[페이지]]` 스타일)는 파일 이름이 일치할 때 살아남습니다. 블록 수준 중첩은 Notion과 Logseq 모두 목록 스타일 블록 들여쓰기를 사용하므로 보존됩니다.',
          '**Joplin 가져오기 경로:** 도구 → 가져오기 → "MD - Markdown directory" → 압축 해제된 Notion 폴더 선택. Joplin은 Notion 페이지 계층 구조를 반영하는 노트북 구조 내에 .md 파일당 하나의 노트를 생성합니다. 블록 수준 중첩이 평탄화됩니다 — Notion의 중첩된 토글 목록이 일반 Markdown 목록이 됩니다.',
          '**마이그레이션 확인:** 10–20개 페이지를 무작위로 확인합니다 — 내용, 링크, 태그가 살아남았는지 확인합니다. Notion 데이터베이스를 많이 사용한 경우 CSV 내보내기는 별도입니다. Logseq와 Joplin 모두 이를 구조화된 데이터베이스가 아닌 일반 파일로 처리하므로 일부 수동 재구성을 계획하십시오.',
          '**Notion AI 중단:** 계정 설정에서 Notion AI 구독을 비활성화합니다. 향후 AI 작업은 로컬 컴퓨터에서 logseq-copilot 또는 Jarvis를 통해 이루어집니다.',
          '**프라이버시 자세 확인:** 네트워크 끊기 → 새 도구에서 AI 기능 실행 → 작동 확인. 이것이 마이그레이션이 목표를 달성했음을 증명하는 테스트입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Notion 데이터베이스를 구조화된 데이터(프로젝트 추적기, CRM 등)로 사용했다면 마이그레이션이 순수 산문 페이지보다 더 복잡합니다. Notion에서 텍스트가 많은 내용을 Logseq 또는 Joplin으로 이동하면서 해당 특정 데이터베이스를 Notion에(AI 없이) 유지하는 것을 고려하십시오 — 또는 데이터베이스를 [AnythingLLM](https://anythingllm.com)의 구조화된 RAG로 마이그레이션하여 로컬 LLM이 문서로 쿼리할 수 있게 하십시오.',
          },
        ],
      },
      workflows: {
        id: 'workflows',
        title: '워크플로우 예시: 일일 저널, 회의 노트, 리서치',
        content:
          '**로컬 스택의 실제 작동을 보여주는 세 가지 구체적인 워크플로우입니다.** 처음 두 가지는 Logseq 중심(아웃라이너 / 저널 네이티브)이고, 세 번째는 Joplin 중심(더 긴 형식 노트)입니다.',
        items: [
          '**Logseq 일일 저널 요약:** 하루가 끝날 때 → 오늘의 저널 페이지 열기 → `/copilot 이 날을 결정, 장애, 내일의 행동에 집중한 세 가지 요점으로 요약하시오` → 응답이 중첩된 블록으로 나타납니다. 프롬프트를 logseq-copilot 템플릿으로 저장하여 원터치 실행이 가능합니다.',
          '**Logseq 주간 리뷰:** 일요일 오후 → `19주차 리뷰`라는 새 페이지 열기 → `/copilot 지난 7개의 일일 저널 페이지를 진행 상황, 장애, 주제 별 3가지 요점으로 요약하시오` → logseq-copilot이 페이지 링크 메커니즘을 통해 최근 저널 페이지를 검색합니다. 결과가 다음 주 계획의 씨앗이 됩니다.',
          '**Joplin 회의 노트 확장:** 회의 중 대략적인 글머리 기호를 노트에 캡처 → 회의 후 전체 선택 → 도구 → Jarvis → "이 노트를 확장하고 구조화하시오" → 출력이 교체되거나 아래에 추가됩니다. 프롬프트를 Jarvis 프리셋으로 저장합니다.',
          '**Joplin 리서치 Q&A:** 50–500개의 소스 노트(기사, 문서, 웹 클리핑)를 단일 노트북에 추가 → Jarvis Notes Database 활성화 → 임베딩 대기 → 도구 → Jarvis → "Ask Jarvis" → 소스 전체에 걸쳐 질문("X에 대해 논의하는 소스는 무엇입니까?"). Joplin 내에서의 Obsidian Copilot 볼트 QA에 해당합니다.',
          '**Logseq + Joplin 결합:** Logseq에서 캡처(빠름, 저널 네이티브) → 영구적인 항목을 Joplin으로 큐레이션(영구 참조). 각 도구의 네이티브 강점에 대해 각 도구에서 AI를 실행합니다 — Logseq에서 빠른 채팅 / 아웃라인 생성, Joplin에서 임베딩 기반 리서치 Q&A.',
          '**모바일 캡처, 데스크톱 처리:** 하루 종일 Logseq Mobile 또는 Joplin Mobile에서 노트를 자유롭게 캡처합니다(AI 없음). 데스크톱에서 하루가 끝날 때 logseq-copilot 또는 Jarvis를 실행하여 요약, 링크, 캡처된 내용을 쿼리합니다 — AI가 오프라인으로 캡처한 내용을 따라잡습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '"모바일 캡처, 데스크톱 처리" 패턴은 모바일 플러그인 격차를 고려할 때 2026년 Logseq + Joplin에 대해 올바르게 생각하는 방식입니다. 이것은 해결책이 아닙니다 — 지식 작업이 실제로 어떻게 이루어지는지에 해당합니다. 모바일은 입력을 위한 것입니다(아이디어가 생기면 캡처합니다). 데스크톱은 합성을 위한 것입니다(캡처된 자료를 처리합니다). 로컬 LLM은 합성 순간에 참여하는데, 이것이 정확히 품질이 가장 중요한 곳입니다.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**실수로 logseq-copilot 또는 Jarvis를 클라우드 공급자로 설정.** 두 플러그인 모두 기본 공급자로 "OpenAI"를 제공합니다. 로컬 전용 설정은 `http://localhost:11434/v1`을 가리키는 사용자 지정 기본 URL로 전환해야 합니다. 이것을 잊으면 플러그인이 조용히 노트를 OpenAI에 전송합니다 — 마이그레이션한 바로 그 실패 모드입니다. 패킷 캡처로 확인하십시오.',
          '**모바일 플러그인 지원을 기다림.** Logseq Mobile도 Joplin Mobile도 2026년에 플러그인을 실행하지 않습니다. 노트가 있는 곳 어디에서나 AI가 작동한다고 가정한다면, 기차에서 처음 요약하려고 할 때 한계에 부딪힐 것입니다. 처음부터 모바일 캡처, 데스크톱 처리를 계획하십시오.',
          '**다른 컴퓨터에서 플러그인을 `http://localhost:11434/v1`로 가리킴.** localhost는 컴퓨터별입니다. 데스크톱에서 Ollama를 실행하고 노트북에서 Logseq를 실행한다면, 데스크톱의 LAN IP(`http://192.168.1.20:11434/v1`)와 `0.0.0.0:11434`에 바인딩된 Ollama가 필요합니다.',
          '**소용량 할당을 갖춘 무료 WebDAV 티어와 Joplin Jarvis 임베딩 데이터베이스 동기화.** 임베딩 데이터베이스는 5천 개 노트마다 약 150–250MB 증가합니다. 무료 티어(Dropbox 2GB)는 노트북 규모에서 빠르게 한계에 도달합니다. 노트북이 약 5천 개 이상의 노트를 초과할 때를 위해 자체 호스팅 Joplin Server 또는 유료 티어를 계획하십시오.',
          '**한 번의 감사 패킷 캡처를 실행하지 않음.** 두 플러그인 모두 오픈소스이며 올바르게 작동하지만, 스택이 로컬 전용이라는 유일한 확실한 증거는 AI 사용 중 Wireshark / Little Snitch / 동등한 것을 실행하여 발신 트래픽이 없음을 확인하는 것입니다. 설정 후 한 번 하고, 결과를 문서화하고, 계속 진행하십시오.',
          '**임베딩 기반 검색을 위해 Logseq + logseq-copilot 사용 시도.** logseq-copilot은 2026년에 전체 그래프 임베딩 인덱스를 갖추고 있지 않습니다. "전체 그래프에 질문"이 필요하다면 Joplin + Jarvis 또는 Obsidian + Smart Connections로 전환하십시오. Logseq는 아웃라이너 네이티브 AI에서 뛰어나지만 시맨틱 검색에서는 그렇지 않습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Logseq — [logseq.com](https://logseq.com) 및 [github.com/logseq/logseq](https://github.com/logseq/logseq) (오픈소스 아웃라이너; AGPL 3.0).',
          'logseq-copilot — [github.com/jarodise/logseq-copilot](https://github.com/jarodise/logseq-copilot) (커뮤니티 Logseq 플러그인, 라이선스 표기 없음).',
          'Joplin — [joplinapp.org](https://joplinapp.org) 및 [github.com/laurent22/joplin](https://github.com/laurent22/joplin) (오픈소스 노트북; AGPL 3.0).',
          'Jarvis(Joplin) — [github.com/alondmnt/joplin-plugin-jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) (오픈소스 Joplin 플러그인; AGPL 3.0).',
          'Ollama — [ollama.com](https://ollama.com) 및 [github.com/ollama/ollama](https://github.com/ollama/ollama) (로컬 LLM 런타임; MIT).',
          'Notion AI 보안 관행(공급자, 학습, 보존) — [notion.com/help/notion-ai-security-practices](https://www.notion.com/help/notion-ai-security-practices) (비교 맥락을 위한 공급자 문서).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Logseq가 AI 사용자에게 Notion을 대체할 수 있습니까?',
            a: '산문 페이지와 일일 저널 워크플로우에는 그렇습니다. logseq-copilot을 설치하고 Ollama를 가리키면 데이터가 컴퓨터를 떠나지 않고 Logseq 내에서 채팅, 요약, 템플릿 기반 생성이 가능합니다. 격차는 구조화된 데이터베이스입니다. Notion의 데이터베이스 뷰(프로젝트 추적기, CRM)는 Logseq에 깔끔한 동등 기능이 없습니다. 텍스트가 많은 사용자는 Notion을 완전히 대체하고, 데이터베이스가 많은 사용자는 수동 재구성을 수락하거나 텍스트를 Logseq로 이동하면서 특정 데이터베이스를 Notion에(AI 없이) 유지합니다.',
          },
          {
            q: 'Joplin은 로컬 AI 플러그인을 지원합니까?',
            a: '그렇습니다. 2026년 권장 플러그인은 Jarvis로, 전체 노트북에 걸쳐 채팅, 요약, 임베딩 기반 시맨틱 검색을 제공합니다. 채팅에는 `http://localhost:11434/v1`에서 Ollama를, 임베딩에는 `nomic-embed-text`와 함께 `http://localhost:11434/v1`을 사용하도록 Jarvis를 설정하십시오. 다른 Ollama 호환 Joplin 플러그인도 있지만 Jarvis가 가장 활발히 유지 관리되고 기능이 풍부합니다.',
          },
          {
            q: '클라우드 없는 동기화가 더 나은 것은 Logseq입니까, Joplin입니까?',
            a: 'Joplin은 더 넓고 세련된 클라우드 없는 동기화 이야기를 가지고 있습니다. Joplin은 자체 호스팅 Joplin Server, WebDAV, Nextcloud를 지원하며 모든 백엔드에 대해 일급 E2EE를 제공합니다. Logseq는 내장 Git 동기화(개발자에게 탁월함)를 갖추고 있으며 Syncthing 또는 iCloud Drive와 작동하지만 Joplin Server에 해당하는 자체 호스팅 기능이 없습니다. 온프레미스 감사 가능한 동기화를 원하는 팀에게는 Joplin Server가 최선이고, Git으로 추적된 기록을 원하는 개발자에게는 Logseq의 Git 동기화가 최선입니다.',
          },
          {
            q: 'AI 기능을 유지하면서 Notion에서 Logseq로 마이그레이션할 수 있습니까?',
            a: '마이그레이션은 내용을 이동하며 Notion AI 구독은 이동하지 않습니다. Notion에서 Markdown으로 내보내고, Logseq로 가져온 다음, logseq-copilot을 설치하고 Ollama로 설정합니다 — AI 계층이 로컬로 재구축됩니다. Logseq는 Joplin보다 Notion의 블록 수준 중첩을 더 잘 보존합니다. 두 도구 모두 같은 기본 요소로 목록 스타일 들여쓰기 블록을 사용하기 때문입니다. Notion AI 기능(자동 완성, 데이터베이스의 스마트 속성)은 Logseq에 직접 동등 기능이 없습니다 — 이러한 워크플로우는 logseq-copilot 프롬프트나 스크립트로 재구축해야 합니다.',
          },
          {
            q: 'Logseq가 완전히 오프라인으로 작동합니까?',
            a: '그렇습니다. Logseq는 클라우드 컴포넌트가 필요 없는 로컬 데스크톱 앱입니다. 그래프는 Markdown 파일 폴더이며, 앱이 로컬에서 읽고 씁니다. 네트워크 접근은 원격 저장소와 동기화(Git push, Syncthing 피어 검색, Logseq Sync)하고 logseq-copilot을 클라우드 LLM 공급자에 실행하는 데만 필요합니다 — 후자는 선택 사항입니다. Ollama를 LLM 공급자로 사용하면 전체 스택이 오프라인으로 작동합니다.',
          },
          {
            q: 'Joplin AI 플러그인이 Obsidian만큼 성숙합니까?',
            a: 'Obsidian은 더 많은 AI 플러그인과 더 많은 동시 유지 관리자를 보유하고 있습니다. Joplin은 플러그인이 적지만 Jarvis는 풀 기능이며 활발히 유지 관리됩니다 — 채팅, 요약, 단일 플러그인에서 임베딩 기반 검색을 다룹니다. 대부분의 사용자에게 Jarvis는 Joplin의 순수 Markdown 노트북에서 Obsidian Copilot + Smart Connections 결합에 상응하거나 능가합니다. 다양한 플러그인을 원하는 고급 사용자(템플릿 엔진, 캐릭터 채팅, MOC 생성기)에게는 Obsidian이 여전히 더 많은 옵션을 가지고 있습니다.',
          },
          {
            q: '일일 저널 AI에 더 나은 것은 Logseq입니까, Joplin입니까?',
            a: 'Logseq입니다. 일일 저널은 Logseq의 내장 기본 요소입니다 — 매일 자동으로 저널 페이지가 생성되고, 블록이 일급이며, logseq-copilot 출력이 프롬프트 아래 중첩된 블록이 됩니다. 일일 저널 AI 워크플로우(하루 마무리 요약, 주간 리뷰, 기분 태그)가 네이티브하게 느껴집니다. Joplin은 월별 노트북과 Jarvis 프롬프트로 이를 복제할 수 있지만 마찰이 더 큽니다.',
          },
          {
            q: '여러 장치에서 동일한 볼트를 사용할 수 있습니까?',
            a: '그렇습니다 — 두 도구 모두 동기화 레이어를 통한 다중 장치 사용을 지원합니다. Logseq: Git, Syncthing, iCloud Drive 또는 Logseq Sync. Joplin: Joplin Cloud, 자체 호스팅 Joplin Server, WebDAV, Nextcloud, Dropbox 또는 OneDrive. 주의: AI 플러그인은 데스크톱에서만 실행됩니다. 볼트 내용은 모바일에 동기화되지만 logseq-copilot과 Jarvis는 거기서 실행되지 않습니다. 데스크톱 AI, 모바일 캡처를 계획하십시오.',
          },
          {
            q: 'Joplin Mobile 또는 Logseq Mobile에서 AI 플러그인이 작동합니까?',
            a: '아니요 — 2026년 어느 도구도 모바일에서 플러그인을 지원하지 않습니다. Logseq Mobile과 Joplin Mobile은 동기화된 볼트를 위한 읽기/쓰기 화면이지만, 플러그인 런타임(Node.js / Electron)은 모바일 앱에 존재하지 않습니다. AI 기능(logseq-copilot, Jarvis)은 데스크톱에서만 실행됩니다. 모바일 AI가 중요하다면 대안은 Obsidian Mobile + Ollama(LAN), 또는 모바일 캡처 + 데스크톱 처리입니다.',
          },
          {
            q: '로컬 AI 통합이 Notion AI보다 더 안전합니까?',
            a: '아키텍처가 다릅니다. Notion AI는 설계상 노트 내용을 제3자 모델 공급자에 전송하며, Notion은 기본적으로 Notion과 공급자 모두 고객 데이터로 학습하지 않고 Enterprise는 데이터 제로 보존을 제공한다고 밝히고 있습니다. Logseq + logseq-copilot + Ollama와 Joplin + Jarvis + Ollama는 클라우드 LLM 공급자를 명시적으로 설정하지 않는 한 제3자에게 아무것도 전송하지 않습니다. GDPR 적용 EU 데이터, 의료, 법률, 저널리즘의 경우 이 차이가 중요합니다. 로컬 스택은 처리자가 없고, 국제 이전이 없으며, AI 계층에 대한 하위 처리자가 없습니다. 감사 가능성도 더 간단합니다 — 한 번의 패킷 캡처로 AI 사용 중 발신 트래픽이 있는지 확인할 수 있습니다.',
          },
          {
            q: 'Logseq는 RAG를 지원하거나 로컬 지식 베이스로 작동합니까?',
            a: '2026년 기준 기본적으로는 지원하지 않습니다. Logseq에는 저장소 전체 임베딩 인덱스가 없으므로 logseq-copilot은 검색 증강 생성(RAG) — 그래프 전체에 걸친 시맨틱 검색 — 을 수행할 수 없습니다. 이 AI는 임베딩이 아니라 명시적 백링크와 컨텍스트로 전달되는 활성 페이지 또는 선택한 블록에 의존합니다. RAG를 지원하는 검색 가능한 로컬 지식 베이스가 필요하다면, nomic-embed-text 또는 mxbai-embed-large로 모든 노트를 임베딩하고 채팅에 관련 청크를 검색해오는 Joplin + Jarvis를 사용하십시오. Logseq는 아웃라이너 네이티브 AI(채팅 블록, 일일 저널 요약)에서는 여전히 더 강력한 선택이지만, 그래프 전체의 시맨틱 Q&A에는 적합하지 않습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Obsidian + 로컬 LLM: 볼트를 두 번째 뇌로 만드는 5개 플러그인 (2026)](/ko/power-local-llm/local-llm-with-obsidian-2026) — Obsidian 사용자를 위한 형제 글; 이 독자들이 일반적으로 비교하는 고급 대안.',
          '[로컬 LLM으로 개인 지식 베이스 구축 2026](/ko/power-local-llm/local-llm-personal-knowledge-base-2026) — Logseq와 Joplin이 기여하는 더 넓은 PKB 아키텍처; RAG 레이어, 캡처 파이프라인, 1만 개 이상 항목 워크플로우 다룸.',
          '[로컬 LLM으로 Grammarly와 Notion AI 대체하기 (2026)](/ko/power-local-llm/replace-grammarly-notion-ai-with-local) — 특히 Notion AI 탈출 경로에 집중한 인접 SaaS 대체 가이드.',
          '[로컬 AI 에이전트로 Zapier 대체하기: 월 절감 5가지 워크플로우 (2026)](/ko/power-local-llm/replace-zapier-with-local-ai-agents) — SaaS 의존성을 통합하는 독자를 위한 인접 생산성 스택 대체.',
          '[Khoj 2026 리뷰: 셀프 호스팅 AI 세컨드 브레인](/ko/power-local-llm/khoj-ai-second-brain-review) — Obsidian과 Notion에 네이티브로 동기화되는 AGPL 라이선스 AI 세컨드 브레인. Logseq/Joplin 구성과 비교해볼 가치가 있는 대안.',
          '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms-2026) — logseq-copilot과 Jarvis 뒤에 있는 채팅 및 임베딩 모델 선택을 위한 모델 권위.',
          '[로컬 LLM 소프트웨어 디렉터리 2026](/ko/directory) — 라이선스 및 링크와 함께 Logseq, Joplin, Ollama, logseq-copilot, Jarvis 디렉터리 항목.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Logseq와 Joplin으로 로컬 LLM 활용하기: 클라우드 동기화 없는 스마트 노트 (2026)',
      description: 'Logseq + Ollama 로컬 LLM 가이드: logseq-copilot 플러그인, RAG 한계 대비 Joplin + Jarvis, 클라우드 없는 동기화, Obsidian과의 비교를 다룹니다. 2026년.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/local-llm-with-logseq-and-joplin',
      inLanguage: 'ko',
      datePublished: '2026-05-08',
      dateModified: '2026-12-18',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: '[www.promptquorum.com/ko](https://www.promptquorum.com/ko)' },
        { '@type': 'ListItem', position: 2, name: '로컬 LLM 파워 활용', item: '[www.promptquorum.com/ko/power-local-llm](https://www.promptquorum.com/ko/power-local-llm)' },
        { '@type': 'ListItem', position: 3, name: 'Logseq와 Joplin으로 로컬 LLM 활용하기', item: '[www.promptquorum.com/ko/power-local-llm/local-llm-with-logseq-and-joplin](https://www.promptquorum.com/ko/power-local-llm/local-llm-with-logseq-and-joplin)' },
      ],
    },
  },
}
