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
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-en.webp',
    title: 'Logseq and Joplin With Local LLMs: Smart Notes Without Cloud Sync (2026)',
    seoTitle: 'Logseq vs Joplin: Local LLM Setup With Ollama (2026)',
    intro: '[Logseq](https://logseq.com) and [Joplin](https://joplinapp.org) are open-source note apps that can both work with a local model in [Ollama](https://ollama.com), but not to the same degree. Joplin has built-in AI chat and on-device semantic search since version 3.7 (beta, desktop), plus the maintained Jarvis plugin. Logseq has no built-in AI chat that we found in its documentation: its database version offers an MCP server, and the chat plugins are built for file graphs and have not been updated recently. This guide compares the two apps, gives the exact Ollama settings, and covers sync, mobile and moving from Notion.',
    metaDescription: 'Logseq vs Joplin for local AI: Joplin\'s built-in AI chat, the Jarvis plugin, Logseq plugin limits, Ollama setup and sync without a vendor cloud.',
    twitterDescription: 'Logseq vs Joplin with a local model: Joplin has built-in AI and Jarvis, Logseq has an MCP server and ageing plugins. Setup, sync, mobile.',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: [
      'Computer with 8 GB RAM for small models',
      'Computer with 16 GB RAM for 9B-class models',
    ],
    audience: 'Open-source note users, privacy-conscious knowledge workers, EU/DACH professionals with GDPR duties, people leaving Notion AI and daily journalers who want AI features without sending notes to a cloud provider.',
    readTime: '13 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin local LLM plugin',
    targetKeywords: [
      'logseq vs joplin',
      'joplin vs logseq',
      'logseq llm',
      'logseq ai plugin',
      'joplin ollama',
      'joplin jarvis plugin',
      'joplin ai chat',
      'logseq ollama',
      'notion ai alternative gdpr',
    ],
    leadAnswerBlock: '**For local AI, Joplin is the clearer choice: it has built-in AI chat (beta, desktop) and the maintained Jarvis plugin, both able to use Ollama.** Choose Logseq for outlining and a daily journal; its chat plugin logseq-copilot has had no update since January 10, 2025.',
    quickAnswerTop: {
      en: {
        question: 'Logseq or Joplin for a private local LLM?',
        answer: 'Joplin, if AI matters most: its built-in AI chat (beta, desktop) accepts an Ollama server, and the Jarvis plugin adds chat over your note collection. Logseq fits outlining and daily journaling; its AI options are an MCP server in the database version and community plugins for file graphs.',
        bullets: [
          'Joplin built-in AI: chat on the open note, semantic search on your device, off until you enable it.',
          'Jarvis 0.15.0 (December 13, 2026): chat with your notes through Ollama.',
          'Logseq: logseq-copilot has had no update since January 10, 2025.',
          'Ollama address: http://localhost:11434/v1.',
          'Suggested chat models: qwen3.5:4b on 8 GB RAM, qwen3.5:9b or gemma4:e4b on 16 GB.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quick Facts',
        anchor: '#quick-facts',
      },
      {
        label: 'Logseq vs Joplin without AI',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: 'Which should you choose?',
        anchor: '#which-tool',
      },
      {
        label: 'AI comparison table',
        anchor: '#comparison-table',
      },
      {
        label: 'Logseq AI options',
        anchor: '#logseq-ai',
      },
      {
        label: 'Joplin AI: built-in and Jarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'Privacy compared with Notion AI',
        anchor: '#vs-notion',
      },
      {
        label: 'Sync',
        anchor: '#sync',
      },
      {
        label: 'Mobile',
        anchor: '#mobile',
      },
      {
        label: 'GDPR and data location',
        anchor: '#gdpr',
      },
      {
        label: 'Moving from Notion',
        anchor: '#notion-migration',
      },
      {
        label: 'Example workflows',
        anchor: '#workflows',
      },
      {
        label: 'Common mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Related reading',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Joplin is the clearer pick for AI.** Version 3.7 added built-in AI chat and on-device semantic search (beta, desktop), and the Jarvis plugin adds chat over your note collection.',
          '**Logseq is the pick for outlining and daily journaling.** Its database version (beta) has an MCP server for external AI tools; chat plugins such as logseq-copilot work with file graphs.',
          '**Both apps are open source under AGPL-3.0.** Joplin Server has its own personal-use licence, and organisations need the paid business edition.',
          '**A local setup keeps the AI step on your machine,** provided you point the app at Ollama and not at a cloud model. Jarvis uses a cloud chat model by default.',
          '**Mobile differs.** Android Joplin can install plugins, iOS Joplin offers only recommended plugins, and Joplin\'s built-in AI is desktop only.',
          '**Sync is separate from AI.** Joplin syncs through Joplin Cloud, WebDAV, Nextcloud, S3, Dropbox, OneDrive or a folder; turn end-to-end encryption on yourself.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**logseq-copilot has had no update since January 10, 2025.** The plugin may be unmaintained. Check that it still works with your Logseq version before relying on it.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Latest versions checked December 19, 2026:** Logseq 2.0.4 Beta (December 4; repository updated December 18); Joplin 3.7.24 stable (November 19; 3.8.6 pre-release December 18).',
          '**Plugins:** Jarvis 0.15.0 (December 13, 2026, AGPL-3.0); logseq-copilot 0.7.5 (last change January 10, 2025, MIT in its package.json).',
          '**Model runtime:** Ollama (MIT, 0.40.24 of December 17, 2026) or another OpenAI-compatible server such as [LM Studio](https://lmstudio.ai).',
          '**Chat models:** qwen3.5:4b (about 3.3 GB) for 8 GB RAM; qwen3.5:9b or gemma4:e4b (about 6.6 GB and up) for 16 GB.',
          '**Embedding models:** nomic-embed-text or mxbai-embed-large for Jarvis. Joplin\'s built-in semantic search downloads its own model of about 140 MB.',
          '**Licences:** Logseq and Joplin apps AGPL-3.0; Jarvis AGPL-3.0; Ollama MIT.',
          '**Paid sync:** Logseq Sync for database graphs needs an Open Collective contribution of $5 (backer) or $15 (sponsor) per month. Joplin Cloud starts at €2.99 per month (checked December 19, 2026).',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'Logseq vs Joplin: the differences without AI',
        content: '**Logseq is an outliner: every line is a block that you can link and reference. Joplin is a notebook app: each note is a Markdown document inside notebooks, with tags.** Logseq 2.0 moved to database graphs, which its developers label beta and warn can lose data, so keep backups. The Markdown-file version continues separately as [Logseq OG](https://github.com/logseq/og).',
        columns: ['Feature', 'Logseq', 'Joplin'],
        rows: [
          {
            Feature: 'Note model',
            Logseq: 'Outline of linked blocks',
            Joplin: 'Documents in notebooks, tags',
          },
          {
            Feature: 'Storage',
            Logseq: 'Database (2.0); Markdown in Logseq OG',
            Joplin: 'Local database; export Markdown or JEX',
          },
          {
            Feature: 'Links and graph',
            Logseq: 'Backlinks and graph built in',
            Joplin: 'Note links; graph via plugins',
          },
          {
            Feature: 'Mobile',
            Logseq: 'iOS and Android apps',
            Joplin: 'iOS and Android apps',
          },
          {
            Feature: 'Official sync',
            Logseq: 'Logseq Sync (paid)',
            Joplin: 'Joplin Cloud (paid)',
          },
          {
            Feature: 'Other sync',
            Logseq: 'Files of OG graphs: Git, Syncthing',
            Joplin: 'WebDAV, Nextcloud, S3 and more',
          },
          {
            Feature: 'Licence',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0 (Server differs)',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq or Joplin: Which Should You Choose?',
        content: '**Choose Joplin if you want AI that works with little setup and long-form notes. Choose Logseq if you think in outlines and keep a daily journal.** The AI gap is the main change: Joplin now ships AI features itself, while Logseq relies on MCP or on community plugins.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin suits local AI over document-style notes; Logseq suits outlining and journaling, with more limited AI options.',
          },
          {
            type: 'plain-terms',
            text: 'Both apps keep notes on your computer and can talk to a model that also runs on your computer. Joplin has the AI buttons built in. Logseq needs an add-on or an external AI tool, so expect more setup and check that the add-on is still maintained.',
          },
        ],
        decisionBlock: {
          title: 'Decision: Logseq or Joplin?',
          localIf: [
            'You want chat on a note with no plugin → Joplin built-in AI',
            'You want to ask questions across your notes → Joplin with Jarvis',
            'You write long notes and want end-to-end encrypted sync → Joplin',
            'You keep a daily journal in blocks → Logseq',
            'You want an MCP client to read a Logseq database graph → Logseq with its MCP server',
            'You want plain Markdown files on disk → Logseq OG',
          ],
          cloudIf: [
            'You need AI on an iPhone → neither setup here covers it well; test before you commit',
            'You need real-time co-editing of one note → use a collaborative editor',
            'You need the strongest models → a cloud service will usually do better than a small local model',
          ],
          quick: [
            'AI first: Joplin',
            'Outliner and journal first: Logseq',
            'Both: journal in Logseq, reference notes in Joplin',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Running both is possible: capture in a Logseq journal and move lasting notes into Joplin. They do not share a database, so decide which app is the master copy for each kind of note.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'AI and Sync Comparison Table',
        content: '**Compare four things: built-in AI, plugin options, sync and mobile.** Obsidian is included for reference; see the Obsidian guide linked at the end.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin has built-in AI plus Jarvis; Logseq has MCP plus community plugins; Obsidian has the widest choice of AI plugins of the three.',
          },
        ],
        columns: ['Tool', 'AI options', 'Sync (no vendor cloud)', 'Mobile', 'Best for'],
        rows: [
          {
            Tool: '[Logseq](https://logseq.com)',
            'AI options': 'MCP server (database version); community plugins (file graphs)',
            'Sync (no vendor cloud)': 'OG: Git, Syncthing, iCloud Drive. Database: self-hosted Sync',
            Mobile: 'Apps available; no documented AI plugin support',
            'Best for': 'Outliner and daily journal',
          },
          {
            Tool: '[Joplin](https://joplinapp.org)',
            'AI options': 'Built-in AI chat and semantic search (beta, desktop); Jarvis',
            'Sync (no vendor cloud)': 'WebDAV, Nextcloud, S3, Joplin Server, folder',
            Mobile: 'Plugins on Android; only recommended plugins on iOS',
            'Best for': 'Markdown notebooks and local AI',
          },
          {
            Tool: '[Obsidian](https://obsidian.md) (reference)',
            'AI options': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot',
            'Sync (no vendor cloud)': 'Git, Syncthing, iCloud Drive',
            Mobile: 'Mobile app supports most plugins; LAN access to Ollama needed',
            'Best for': 'Users who want many plugins',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Local AI in Logseq and Joplin: built-in AI and Jarvis versus an MCP server and plugins.',
        callouts: [
          {
            type: 'tip',
            text: 'Check mobile on your own phone before choosing. Plugin support is not the same on Android and iOS.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Logseq AI Integration: Plugin Setup With Ollama (and MCP)',
        content: '**Logseq has two routes to local AI: the MCP server of the database version, and community plugins made for file graphs.** We found no built-in AI chat or semantic search in the Logseq documentation. The newer database version is still beta. With Logseq OG and the semantic-search plugin below, your Markdown graph can serve as a local knowledge base.',
        items: [
          '**MCP server (database version):** enable it under Settings > AI > MCP Server. It listens at `http://127.0.0.1:12315/mcp`, and the documentation names LM Studio as one client, so a local model there can work with your graph. Create an authorization token there, start the server, and give your client the token as `Authorization: Bearer <token>`.',
          '**logseq-copilot (file graphs):** a chat plugin by jarodise with no update since January 10, 2025. It is not marked as supporting database graphs, so use it with Logseq OG.',
          '**Set up logseq-copilot:** install "Logseq Copilot" from the Marketplace, set API Endpoint to `http://localhost:11434/v1`, enter any non-empty API Key and your model name (for example `qwen3.5:4b`), then use Verify Connection.',
          '**Use it:** run `/copilot` on a block or press Ctrl+Shift+H. Three custom prompts are available as `/copilot1` to `/copilot3`. The reply is inserted as a child block. If the block contains only a `[[page link]]`, the plugin sends that page\'s content.',
          '**Semantic search (file graphs):** [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search) uses local Ollama embeddings. Its last change was March 19, 2026, more than three months ago.',
          '**Other plugins:** ollama-logseq adds an `/ollama` command (last change February 3, 2025). Check each plugin\'s endpoint: some RAG plugins send embeddings to a cloud service.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Before installing any of these plugins, back up your graph and check the date of the last release. Most of the Logseq AI plugins named here have not changed for more than three months.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Joplin AI With Ollama: Built-In and Jarvis Plugin',
        content: '**Start with Joplin\'s own AI features for a single note, and add Jarvis when you want answers drawn from many notes.** The built-in features are beta, desktop only and off until you enable them.',
        items: [
          '**Built-in [AI chat](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md):** Settings → AI → Enable AI features, choose an OpenAI-compatible provider, set `http://localhost:11434/v1` for Ollama, then use Test AI configuration. Private-network addresses need no API key; `.local` host names count as remote, and remote providers have their own switch that is off by default.',
          '**AI chat panel:** Cmd+Shift+I on macOS or Ctrl+Alt+I elsewhere. It works on the open note or a selection only, needs the Markdown editor, and does not keep history after a restart.',
          '**Built-in semantic search:** runs on your device with a model of about 140 MB. The index is not synced, and it processes about 100 notes every 5 minutes, so 10,000 notes take roughly 8 hours. Not available on Intel Macs, mobile or the command-line app.',
          '**MCP server:** off by default, with every tool off until you allow it.',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0** by Alon Bukai (December 13, 2026): chat on a note or your collection ("Chat with your notes"), related notes, research, edit selection and autocomplete. Notes tagged `jarvis-exclude` are left out. Install it via Tools → Options → Plugins (on macOS, in Joplin\'s settings): search for Jarvis and press Install, then restart Joplin. Note chat is at Tools → Jarvis → Chat with your notes.',
          '**Jarvis chat with Ollama:** set Chat: Model to "(online) OpenAI or compatible: custom model", enter any API key and your model ID, set the custom chat endpoint to `http://127.0.0.1:11434/v1/chat/completions`, mark it as a conversation model and set the timeout to 600.',
          '**Jarvis embeddings with Ollama:** set Notes: Semantic similarity model to "(offline) Ollama", the model ID to `nomic-embed-text` and the endpoint to `http://127.0.0.1:11434/api/embed`. Keep OLLAMA_MAX_LOADED_MODELS above 1 so both models stay loaded.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis starts with a cloud chat model. Change the model setting before you use it on private notes. On desktop its embeddings are kept in a local database; on mobile they must be stored in note properties, which adds roughly 10% to database size and lengthens sync.',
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
          '**Logseq OG + logseq-copilot architecture:** Logseq runs as a local app, the plugin sends prompts to your local Ollama, no note content reaches a third party unless you explicitly configure a cloud provider in the plugin.',
          '**Joplin + Jarvis architecture:** Joplin runs as a local app, Jarvis sends prompts to your local Ollama, embedding generation runs locally, no note content reaches a third party unless you explicitly configure a cloud provider in Jarvis.',
          '**Data residency:** With Logseq or Joplin + Ollama, the AI step processes note content on your machine; sync services you turn on still receive copies.',
          '**Audit trail:** with local LLMs, you can watch network traffic (Wireshark, Little Snitch, etc.) after setup and check that no request carries note content to a cloud service. Other traffic, such as update checks or Joplin\'s geolocation lookup, can still appear. With Notion AI, outbound calls are inherent — there is nothing to verify.',
          '**Subprocessor risk:** Notion AI relies on the model providers listed on Notion\'s subprocessor page, each of which is a further party to review. Logseq and Joplin + Ollama have no subprocessors for the AI layer.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'With Ollama on localhost, Logseq or Joplin keep the AI step local; Notion AI uses the cloud.',
        callouts: [
          {
            type: 'tip',
            text: 'The clearest test of "is my notes app actually private?" is to disconnect the network and try AI features. Logseq OG + logseq-copilot + Ollama: the AI request needs no internet. Joplin with its built-in AI or Jarvis + Ollama: the same, once models are downloaded. Notion AI: returns an error. Run this test once after setup to confirm your stack does what you think it does.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Sync Without a Vendor Cloud',
        content: '**Both apps can sync without the app maker holding readable notes, but the options differ.** For Logseq they depend on whether you use a database graph or a file graph.',
        items: [
          '**Logseq OG (file graphs):** sync the folder of Markdown files with Git, [Syncthing](https://syncthing.net) or iCloud Drive. Syncthing connects your devices directly. Logseq OG also has a built-in Git auto-commit setting that commits at a set interval; set up any remote push yourself.',
          '**Logseq Sync (database graphs):** a paid feature for Open Collective backers ($5 per month) and sponsors ($15 per month), protected by an encryption password. The documentation says it can also be self-hosted.',
          '**Joplin targets:** Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive or a file system folder.',
          '**Joplin Cloud prices (checked December 19, 2026):** Basic €2.99 per month (2 GB), Pro €5.99 (30 GB), Pro 100 GB €9.99, Teams €7.99 per user with at least two users. Yearly billing costs less.',
          '**Joplin Server:** self-host it under the Joplin Server Personal Use License. Organisations need Joplin Server Business, from €2.50 to €3.33 per user per month billed annually, by team size.',
          '**Encryption:** end-to-end encryption is not on by default in Joplin. Enable it before the first sync to a third-party service.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sync is not backup. Keep a separate export (for Joplin, a JEX file) so that a bad sync cannot take your only copy.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Mobile: What Works and What Does Not',
        content: '**AI on phones is limited.** Joplin\'s built-in AI is desktop only, and plugin support differs between Android and iOS.',
        items: [
          '**Joplin on Android:** plugins can be installed, including from a file. Jarvis lists mobile support and needs Joplin 3.3 or later.',
          '**Joplin on iOS:** only plugins marked as recommended are offered. Jarvis is not marked that way, so expect not to find it.',
          '**Jarvis on a phone:** the model still has to run somewhere. To use Ollama on your computer, the phone needs network access to it, and notes database settings must use note properties.',
          '**Logseq mobile:** there are iOS and Android apps, but we found no documentation that the AI plugins above work on them. Plan to use AI on the desktop.',
          '**Simple pattern:** capture on the phone, process on the desktop.',
          '**If mobile AI is essential:** test [Obsidian Mobile](https://obsidian.md) with Ollama on your network as an alternative.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Do not expose Ollama to the open internet to reach it from a phone. Use your home network or a private VPN such as Tailscale.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'GDPR and EU Data Residency',
        content:
          '**For EU and DACH users, Logseq or Joplin with Ollama can be easier to assess under the GDPR than Notion AI.** When the model runs on the controller\'s machine, the AI step adds no processor and no international transfer. Sync services, cloud models and plugins that call out need their own review. This is not legal advice.',
        items: [
          '**Article 28 (Processor agreements):** with Notion AI, Notion acts as processor under its Data Processing Addendum and relies on sub-processors for AI, so the DPA and its sub-processor list need review. With Logseq / Joplin + Ollama, there is no third-party processor — just the data controller running local software.',
          '**Article 44 (International transfers):** depending on which providers Notion uses for a request, Notion AI may involve transfers outside the EU that need Standard Contractual Clauses and a transfer assessment — check Notion\'s DPA and subprocessor list. Local Ollama processing avoids the transfer for the AI step.',
          '**BSI IT-Grundschutz (DACH):** check which modules apply to your cloud use and your local systems.',
          '**Right to erasure (Article 17):** with Notion AI, deleted content may remain with AI providers for a retention period (Notion states up to 30 days on non-Enterprise plans). With local Ollama, deletion is deletion on your own filesystem, including any backups and sync copies you control.',
          '**Auditability:** local stacks are easier to audit. Run a packet capture once, check that no request sends note content to a cloud service, and document the result. Cloud AI services require relying on the vendor\'s SOC 2 / ISO 27001 reports.',
          '**EU-friendly hosting (when sync involves a server):** a self-hosted Joplin Server can run on EU infrastructure (for example Hetzner, OVH or IONOS). Check where any hosted sync service, including Joplin Cloud and Logseq Sync, stores data before relying on it.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A local setup can shorten the data-flow description; sync and cloud services still need review.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrating From Notion AI to Logseq or Joplin',
        content:
          '**Notion offers a native Markdown export that both Logseq and Joplin can import — how much structure survives depends on your pages, so test a sample first.** Either way, the migration is a one-time export-import, not an ongoing sync. Once you stop using Notion AI, no new requests are made from those features.',
        numberedItems: [
          '**Export from Notion:** Settings → Workspace → General → "Export all workspace content" → choose "Markdown & CSV" → download the ZIP. The export contains one .md file per page plus folders for nested pages.',
          '**Unzip and clean up:** Notion\'s export uses long page-ID suffixes in filenames (e.g., `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Run a quick rename script to drop the IDs if filenames matter for your new tool.',
          '**Logseq import path:** open Logseq → File → New Graph → point at a new folder → in Logseq OG, copy the unzipped Notion files into the graph\'s `pages/` folder; in the database version, use its Markdown graph importer. Logseq picks them up; backlinks (Notion\'s `[[Page]]` style) survive when files match. Check nested lists after the import.',
          '**Joplin import path:** File → Import → "MD - Markdown (directory)" → select the unzipped Notion folder. Joplin creates one note per .md file inside a notebook structure mirroring Notion\'s page hierarchy. Check toggle lists and nested blocks, which may not look as they did in Notion.',
          '**Verify the migration:** spot-check 10–20 pages — confirm content, links, and tags survived. If you used Notion databases extensively, the CSV export is separate; both Logseq and Joplin treat it as a flat file rather than a structured database, so plan for some manual restructuring.',
          '**Stop Notion AI:** turn off Notion AI features in your workspace, and check your plan if you pay for them. Future AI work happens in your new app.',
          '**Verify privacy posture:** after models are downloaded, disconnect the network → run AI features in your new tool → confirm they work. This is the test that proves the migration achieved its goal.',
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
        title: 'Example Workflows: Journal, Meetings, Research',
        content: '**Three workflows that match what each app can do today.** Two use Joplin, one uses Logseq.',
        items: [
          '**Meeting notes (Joplin):** write rough bullets, open the AI chat panel and ask for decisions and next steps from the open note. Copy what is correct into the note.',
          '**Research (Joplin with Jarvis):** collect sources in a notebook, let Jarvis build its index, then use "Chat with your notes" to ask which notes discuss a topic. Open the cited notes to check the answer.',
          '**Daily journal (Logseq OG):** write during the day, then run `/copilot` on a block asking for a short summary of what is in it. The plugin sends the block text, so put the material in or link the page.',
          '**Weekly review:** link one journal page per prompt and combine the summaries yourself; the plugin does not collect the past week on its own.',
          '**Database graph with MCP:** connect a local MCP client such as LM Studio and ask it about your graph. Review any write action before allowing it.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Treat model output as a draft. Small local models can miss or invent details, so check summaries against the note.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Leaving Jarvis on its default cloud model.** Set the chat and embedding models to Ollama before indexing private notes.',
          '**Installing logseq-copilot on a database graph.** It is not marked as supporting database graphs; use it with Logseq OG, or use the MCP server.',
          '**Pointing Jarvis embeddings at `/v1`.** The Ollama embedding endpoint is `/api/embed`; chat uses `/v1/chat/completions`.',
          '**Pointing a second computer at `localhost`.** localhost means the machine you are on. Use the LAN address of the computer running Ollama, and only on a network you trust. To allow that, on the Ollama computer give the environment variable `OLLAMA_HOST` the value `0.0.0.0:11434`, then restart Ollama. Warning: this exposes Ollama to everyone on your local network.',
          '**Assuming encryption is on.** Turn on Joplin\'s end-to-end encryption yourself.',
          '**Never checking network traffic.** A firewall tool such as Little Snitch or Wireshark shows where requests go. Joplin also saves note locations by default and contacts a geolocation service for that; switch it off if you do not want it.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Logseq: [repository and README](https://github.com/logseq/logseq), [database version](https://github.com/logseq/docs/blob/master/db-version.md) and [Logseq OG](https://github.com/logseq/og).',
          'Joplin docs: [AI chat](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [chat panel](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [semantic search](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [plugins](https://joplinapp.org/help/apps/plugins/) and [plans](https://joplinapp.org/plans/).',
          'Jarvis: [repository, guide and mobile notes](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [repository](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [model library](https://ollama.com/library) and [releases](https://github.com/ollama/ollama/releases).',
          'Notion: [AI security practices](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the main difference between Logseq and Joplin?',
            a: 'Logseq is an outliner built around linked blocks and a daily journal. Joplin keeps Markdown documents in notebooks with tags and offers many sync targets. For AI, Joplin has built-in features plus Jarvis, while Logseq relies on MCP or community plugins.',
          },
          {
            q: 'Can Logseq replace Notion for AI users?',
            a: 'For text and journaling it can cover much of the work, but not Notion\'s databases one to one, and its AI setup takes more effort than Joplin\'s. Test with a copy of your pages before you move.',
          },
          {
            q: 'Does Joplin support a local LLM?',
            a: 'Yes. Since version 3.7 the desktop app has built-in AI chat that accepts an Ollama server, and the Jarvis plugin works with Ollama for chat and embeddings.',
          },
          {
            q: 'Which has better sync without a vendor cloud?',
            a: 'Joplin offers more ready-made targets, including Nextcloud, WebDAV, S3 and Joplin Server. Logseq OG graphs are folders of files that you can sync with Git or Syncthing.',
          },
          {
            q: 'Can I move from Notion to Logseq and keep the AI features?',
            a: 'The content can move, the Notion AI features do not. Export Markdown and CSV from Notion, import it, and set up a local model in the new app.',
          },
          {
            q: 'Does Logseq work offline?',
            a: 'The desktop app and a local model work without internet after installation and model download. Sync and any cloud model need a connection.',
          },
          {
            q: 'Are Joplin\'s AI plugins as mature as Obsidian\'s?',
            a: 'Obsidian has more AI plugins to choose from. Joplin has fewer, but Jarvis is maintained (version 0.15.0, December 13, 2026) and Joplin now ships its own AI features.',
          },
          {
            q: 'Which is better for daily journaling with AI?',
            a: 'Logseq has the journal built in. Its AI plugin logseq-copilot has had no update since January 10, 2025, so if AI matters more than the journal, choose Joplin.',
          },
          {
            q: 'Can I use the same notes on several devices?',
            a: 'Yes, both apps sync across devices. AI features do not follow everywhere: Joplin\'s built-in AI is desktop only.',
          },
          {
            q: 'Do AI plugins work on Joplin or Logseq mobile?',
            a: 'Joplin on Android can install plugins; iOS offers only recommended ones. We found no documentation that the Logseq AI plugins work on mobile.',
          },
          {
            q: 'Is a local setup safer than Notion AI?',
            a: 'It removes the model provider from the path: with Ollama the note text is processed on your machine. Notion AI sends content to model providers under Notion\'s terms. Your own device security and sync settings still matter.',
          },
          {
            q: 'Does Logseq support RAG over my whole graph?',
            a: 'Not as a built-in feature that we found. A community semantic-search plugin exists for file graphs, but its last change was March 19, 2026. Jarvis in Joplin offers chat over your note collection.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Obsidian + Local LLM: 5 Plugins That Turn Your Vault Into a Second Brain (2026)](/power-local-llm/local-llm-with-obsidian-2026) — sister article for Obsidian users; the power-user alternative these readers are typically choosing against.',
          '[AI Note-Taking Plugins for Obsidian and Logseq, Compared](/power-local-llm/obsidian-logseq-ai-plugins) — a look at logseq-copilot alongside four Obsidian-side AI plugins, framed around what each is actually built for.',
          '[Local LLM Personal Knowledge Base 2026](/power-local-llm/local-llm-personal-knowledge-base-2026) — broader PKB architecture that Logseq and Joplin feed into; covers the RAG layer, capture pipelines, and 10K+ item workflows.',
          '[Replace Grammarly and Notion AI With a Local LLM (2026)](/power-local-llm/replace-grammarly-notion-ai-with-local) — adjacent SaaS replacement guide focused specifically on the Notion AI exit path.',
          '[Replace Zapier With Local AI Agents: 5 Workflows (2026)](/power-local-llm/replace-zapier-with-local-ai-agents) — adjacent productivity-stack replacement for readers consolidating SaaS dependencies.',
          '[Khoj Review 2026: Self-Hosted AI Second Brain](/power-local-llm/khoj-ai-second-brain-review) — an AGPL-licensed AI second brain with native Obsidian and Notion sync, an alternative worth comparing to a Logseq/Joplin setup.',
          '[Best Local LLMs in 2026](/local-llms/best-local-llms-2026) — model authority for picking the chat and embedding models behind Joplin\'s AI, Jarvis and the Logseq plugins.',
          '[Local LLM Software Directory 2026](/directory) — directory listings for Logseq, Joplin, Ollama, logseq-copilot, and Jarvis with licences and links.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-es.webp',
    title: 'Logseq y Joplin con LLMs locales: notas inteligentes sin sincronización en la nube (2026)',
    seoTitle: 'Logseq vs Joplin: LLM local privado con Ollama (2026)',
    intro: '[Logseq](https://logseq.com) y [Joplin](https://joplinapp.org) son apps de notas de código abierto que pueden trabajar con un modelo local en [Ollama](https://ollama.com), pero no en el mismo grado. Joplin tiene desde la versión 3.7 chat de IA integrado y búsqueda semántica en el dispositivo (beta, escritorio), además del complemento Jarvis, que se sigue manteniendo. En la documentación de Logseq no encontramos un chat de IA integrado: su versión con base de datos ofrece un servidor MCP y los complementos de chat están hechos para grafos en archivos y llevan tiempo sin actualizarse. Esta guía compara ambas apps, da los ajustes exactos de Ollama y trata la sincronización, el móvil y el paso desde Notion.',
    metaDescription: 'Logseq vs Joplin para IA local: IA integrada de Joplin, el complemento Jarvis, límites de los plugins de Logseq, ajustes de Ollama y sincronización.',
    twitterDescription: 'Logseq vs Joplin con modelo local: Joplin tiene IA integrada y Jarvis; Logseq, servidor MCP y plugins antiguos. Ajustes, sincronización y móvil.',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: [
      'Equipo con 8 GB de RAM para modelos pequeños',
      'Equipo con 16 GB de RAM para modelos de clase 9B',
    ],
    audience: 'Usuarios de apps de notas de código abierto, profesionales preocupados por la privacidad, usuarios de la UE sujetos al RGPD, quienes dejan Notion AI y quienes llevan un diario y quieren IA sin enviar sus notas a un proveedor en la nube.',
    readTime: '13 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin LLM local plugin',
    targetKeywords: [
      'logseq vs joplin',
      'joplin vs logseq',
      'logseq ollama',
      'joplin ia local',
      'joplin jarvis plugin',
      'joplin chat ia',
      'logseq plugin ia',
      'alternativa a notion ai rgpd',
    ],
    leadAnswerBlock: '**Para IA local, Joplin es la opción más clara: tiene chat de IA integrado (beta, escritorio) y el complemento Jarvis, ambos compatibles con Ollama.** Elige Logseq para esquemas y diario; su complemento logseq-copilot no se actualiza desde el 10 de enero de 2025.',
    quickAnswerTop: {
      es: {
        question: '¿Logseq o Joplin para un LLM local privado?',
        answer: 'Joplin, si la IA es lo primero: su chat integrado (beta, escritorio) admite un servidor Ollama y Jarvis añade chat sobre tu colección de notas. Logseq encaja para esquemas y diario; en IA ofrece el servidor MCP de la versión con base de datos y complementos de la comunidad para grafos en archivos.',
        bullets: [
          'IA integrada de Joplin: chat sobre la nota abierta y búsqueda semántica en tu equipo, desactivada hasta que la actives.',
          'Jarvis 0.15.0 (13 de diciembre de 2026): chat con tus notas mediante Ollama.',
          'Logseq: logseq-copilot sin actualizar desde el 10 de enero de 2025.',
          'Dirección de Ollama: http://localhost:11434/v1.',
          'Modelos de chat: qwen3.5:4b con 8 GB de RAM; qwen3.5:9b o gemma4:e4b con 16 GB.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Datos rápidos',
        anchor: '#quick-facts',
      },
      {
        label: 'Logseq vs Joplin sin IA',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: '¿Cuál elegir?',
        anchor: '#which-tool',
      },
      {
        label: 'Tabla comparativa de IA',
        anchor: '#comparison-table',
      },
      {
        label: 'Opciones de IA en Logseq',
        anchor: '#logseq-ai',
      },
      {
        label: 'IA en Joplin: integrada y Jarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'Privacidad frente a Notion AI',
        anchor: '#vs-notion',
      },
      {
        label: 'Sincronización',
        anchor: '#sync',
      },
      {
        label: 'Móvil',
        anchor: '#mobile',
      },
      {
        label: 'RGPD y ubicación de los datos',
        anchor: '#gdpr',
      },
      {
        label: 'Migrar desde Notion',
        anchor: '#notion-migration',
      },
      {
        label: 'Flujos de trabajo de ejemplo',
        anchor: '#workflows',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Para IA, Joplin es la opción más clara.** La versión 3.7 añadió chat de IA integrado y búsqueda semántica en el dispositivo (beta, escritorio), y Jarvis añade chat sobre tu colección de notas.',
          '**Logseq es la elección para esquemas y diario.** Su versión con base de datos (beta) tiene un servidor MCP para herramientas externas de IA; complementos de chat como logseq-copilot funcionan con grafos en archivos.',
          '**Ambas apps son de código abierto con licencia AGPL-3.0.** Joplin Server tiene su propia licencia de uso personal y las organizaciones necesitan la edición Business de pago.',
          '**El paso de IA se queda en tu equipo** solo si la app apunta a Ollama y no a un modelo en la nube. Jarvis usa de fábrica un modelo de chat en la nube.',
          '**El móvil es distinto.** Joplin en Android puede instalar complementos, en iOS solo ofrece los recomendados, y su IA integrada es solo de escritorio.',
          '**La sincronización va aparte de la IA.** Joplin sincroniza con Joplin Cloud, WebDAV, Nextcloud, S3, Dropbox, OneDrive o una carpeta; el cifrado de extremo a extremo lo activas tú.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**logseq-copilot no se actualiza desde el 10 de enero de 2025.** Es posible que el complemento ya no se mantenga. Comprueba que funciona con tu versión de Logseq antes de depender de él.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Versiones comprobadas el 19 de diciembre de 2026:** Logseq 2.0.4 Beta (4 de diciembre; repositorio actualizado el 18); Joplin 3.7.24 estable (19 de noviembre; versión preliminar 3.8.6 del 18 de diciembre).',
          '**Complementos:** Jarvis 0.15.0 (13 de diciembre de 2026, AGPL-3.0); logseq-copilot 0.7.5 (último cambio el 10 de enero de 2025, MIT según su package.json).',
          '**Entorno del modelo:** Ollama (MIT, 0.40.24 del 17 de diciembre de 2026) u otro servidor compatible con OpenAI como [LM Studio](https://lmstudio.ai).',
          '**Modelos de chat:** qwen3.5:4b (unos 3,3 GB) con 8 GB de RAM; qwen3.5:9b o gemma4:e4b (desde unos 6,6 GB) con 16 GB.',
          '**Modelos de embeddings:** nomic-embed-text o mxbai-embed-large para Jarvis. La búsqueda semántica integrada de Joplin descarga su propio modelo de unos 140 MB.',
          '**Licencias:** apps de Logseq y Joplin AGPL-3.0; Jarvis AGPL-3.0; Ollama MIT.',
          '**Sincronización de pago:** Logseq Sync para grafos en base de datos requiere una aportación en Open Collective de 5 $ (backer) o 15 $ (sponsor) al mes. Joplin Cloud empieza en 2,99 € al mes (comprobado el 19 de diciembre de 2026).',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'Logseq vs Joplin: las diferencias sin IA',
        content: '**Logseq es un editor de esquemas: cada línea es un bloque que puedes enlazar y referenciar. Joplin es una app de cuadernos: cada nota es un documento Markdown dentro de cuadernos, con etiquetas.** Logseq 2.0 pasó a grafos en base de datos, que sus desarrolladores califican de beta y advierten de posible pérdida de datos, así que haz copias de seguridad. La versión con archivos Markdown continúa aparte como [Logseq OG](https://github.com/logseq/og).',
        columns: ['Característica', 'Logseq', 'Joplin'],
        rows: [
          {
            Característica: 'Modelo de notas',
            Logseq: 'Esquema de bloques enlazados',
            Joplin: 'Documentos en cuadernos, etiquetas',
          },
          {
            Característica: 'Almacenamiento',
            Logseq: 'Base de datos (2.0); Markdown en OG',
            Joplin: 'Base local; exporta Markdown o JEX',
          },
          {
            Característica: 'Enlaces y grafo',
            Logseq: 'Retroenlaces y grafo integrados',
            Joplin: 'Enlaces entre notas; grafo con plugins',
          },
          {
            Característica: 'Móvil',
            Logseq: 'Apps para iOS y Android',
            Joplin: 'Apps para iOS y Android',
          },
          {
            Característica: 'Sync oficial',
            Logseq: 'Logseq Sync (de pago)',
            Joplin: 'Joplin Cloud (de pago)',
          },
          {
            Característica: 'Otra sync',
            Logseq: 'Archivos OG: Git, Syncthing',
            Joplin: 'WebDAV, Nextcloud, S3 y más',
          },
          {
            Característica: 'Licencia',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0 (Server difiere)',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq o Joplin: ¿cuál deberías elegir?',
        content: '**Elige Joplin si quieres IA que funcione con poca configuración y escribes notas largas. Elige Logseq si piensas en esquemas y llevas un diario.** El cambio principal está en la IA: Joplin ya trae funciones propias, mientras que Logseq depende de MCP o de complementos de la comunidad.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin conviene para IA local sobre notas tipo documento; Logseq, para esquemas y diario, con opciones de IA más limitadas.',
          },
          {
            type: 'plain-terms',
            text: 'Las dos apps guardan las notas en tu ordenador y pueden hablar con un modelo que también se ejecuta en él. Joplin trae los botones de IA incorporados. Logseq necesita un complemento o una herramienta externa: cuenta con más configuración y comprueba que el complemento siga mantenido.',
          },
        ],
        decisionBlock: {
          title: 'Decisión: ¿Logseq o Joplin?',
          localIf: [
            'Chat sobre una nota sin complementos → IA integrada de Joplin',
            'Preguntas sobre muchas notas → Joplin con Jarvis',
            'Notas largas y sincronización cifrada de extremo a extremo → Joplin',
            'Diario en bloques → Logseq',
            'Que un cliente MCP lea un grafo en base de datos → Logseq con su servidor MCP',
            'Archivos Markdown planos en disco → Logseq OG',
          ],
          cloudIf: [
            'Necesitas IA en un iPhone → ninguna de las dos lo cubre bien; pruébalo antes',
            'Necesitas coeditar una nota en tiempo real → usa un editor colaborativo',
            'Necesitas los modelos más potentes → un servicio en la nube suele rendir más que un modelo local pequeño',
          ],
          quick: [
            'La IA primero: Joplin',
            'Esquemas y diario primero: Logseq',
            'Ambas: diario en Logseq, notas de referencia en Joplin',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Puedes usar las dos: capturar en el diario de Logseq y pasar lo duradero a Joplin. No comparten base de datos, así que decide qué app guarda el original de cada tipo de nota.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tabla comparativa de IA y sincronización',
        content: '**Compara cuatro cosas: IA integrada, opciones de complementos, sincronización y móvil.** Obsidian se incluye como referencia; su guía está enlazada al final.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin tiene IA integrada y Jarvis; Logseq, MCP y complementos; Obsidian ofrece la mayor variedad de complementos de IA de los tres.',
          },
        ],
        columns: ['Herramienta', 'Opciones de IA', 'Sync (sin nube del proveedor)', 'Móvil', 'Ideal para'],
        rows: [
          {
            Herramienta: '[Logseq](https://logseq.com)',
            'Opciones de IA': 'Servidor MCP (versión base de datos); plugins (grafos en archivos)',
            'Sync (sin nube del proveedor)': 'OG: Git, Syncthing, iCloud. Base de datos: Sync propio',
            Móvil: 'Hay apps; plugins de IA sin documentar',
            'Ideal para': 'Esquemas y diario',
          },
          {
            Herramienta: '[Joplin](https://joplinapp.org)',
            'Opciones de IA': 'Chat y búsqueda integrados (beta, escritorio); Jarvis',
            'Sync (sin nube del proveedor)': 'WebDAV, Nextcloud, S3, Joplin Server, carpeta',
            Móvil: 'Plugins en Android; en iOS solo los recomendados',
            'Ideal para': 'Cuadernos Markdown e IA local',
          },
          {
            Herramienta: '[Obsidian](https://obsidian.md) (referencia)',
            'Opciones de IA': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot',
            'Sync (sin nube del proveedor)': 'Git, Syncthing, iCloud Drive',
            Móvil: 'App móvil con la mayoría de plugins; requiere acceso LAN a Ollama',
            'Ideal para': 'Quien quiere muchos plugins',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'IA local en Logseq y Joplin: IA integrada y Jarvis frente a servidor MCP y complementos.',
        callouts: [
          {
            type: 'tip',
            text: 'Comprueba el móvil en tu propio teléfono antes de elegir. El soporte de complementos no es igual en Android y en iOS.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Configurar un plugin de IA de Logseq con Ollama (y MCP)',
        content: '**Logseq tiene dos vías hacia la IA local: el servidor MCP de la versión con base de datos y los complementos hechos para grafos en archivos.** No encontramos chat de IA ni búsqueda semántica integrados en la documentación de Logseq. La versión con base de datos sigue en beta. Con Logseq OG y el plugin de búsqueda semántica de abajo, tu grafo Markdown puede servir como base de conocimiento local.',
        items: [
          '**Servidor MCP (versión con base de datos):** actívalo en Settings > AI > MCP Server. Escucha en `http://127.0.0.1:12315/mcp` y la documentación cita LM Studio como cliente, así que un modelo local allí puede trabajar con tu grafo. Crea allí un token de autorización, inicia el servidor y entrega el token a tu cliente como `Authorization: Bearer <token>`.',
          '**logseq-copilot (grafos en archivos):** complemento de chat de jarodise sin actualizar desde el 10 de enero de 2025. No está marcado como compatible con grafos en base de datos: úsalo con Logseq OG.',
          '**Configuración:** instala "Logseq Copilot" desde el Marketplace, pon API Endpoint en `http://localhost:11434/v1`, escribe una API Key no vacía y el nombre del modelo (por ejemplo `qwen3.5:4b`) y pulsa Verify Connection.',
          '**Uso:** ejecuta `/copilot` sobre un bloque o pulsa Ctrl+Shift+H. Hay tres prompts propios en `/copilot1` a `/copilot3`. La respuesta se inserta como bloque hijo. Si el bloque solo contiene un `[[enlace a página]]`, el complemento envía el contenido de esa página.',
          '**Búsqueda semántica (grafos en archivos):** [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search) usa embeddings locales de Ollama. Su último cambio es del 19 de marzo de 2026, hace más de tres meses.',
          '**Otros complementos:** ollama-logseq añade el comando `/ollama` (último cambio el 3 de febrero de 2025). Revisa el destino de cada uno: algunos complementos de RAG envían embeddings a un servicio en la nube.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Antes de instalar cualquiera, haz copia de tu grafo y mira la fecha de la última versión. La mayoría de los complementos de IA para Logseq citados aquí no cambian desde hace más de tres meses.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'IA en Joplin con Ollama: integrada y plugin Jarvis',
        content: '**Empieza con la IA propia de Joplin para una sola nota y añade Jarvis cuando quieras respuestas basadas en muchas.** Las funciones integradas están en beta, son solo de escritorio y vienen desactivadas.',
        items: [
          '**[Chat de IA](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md) integrado:** Settings → AI → Enable AI features, elige un proveedor compatible con OpenAI, pon `http://localhost:11434/v1` para Ollama y usa Test AI configuration. Las direcciones de red privada no necesitan clave; los nombres `.local` cuentan como remotos y los proveedores remotos tienen su propio interruptor, desactivado.',
          '**Panel de chat:** Cmd+Shift+I en macOS o Ctrl+Alt+I en el resto. Trabaja solo con la nota abierta o una selección, necesita el editor Markdown y no conserva el historial al reiniciar.',
          '**Búsqueda semántica integrada:** se ejecuta en tu equipo con un modelo de unos 140 MB. El índice no se sincroniza y procesa unas 100 notas cada 5 minutos, así que 10.000 notas llevan unas 8 horas. No disponible en Mac con Intel, móvil ni la app de línea de comandos.',
          '**Servidor MCP:** desactivado de fábrica, con todas las herramientas apagadas hasta que las permitas.',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0**, de Alon Bukai (13 de diciembre de 2026): chat sobre una nota o tu colección ("Chat with your notes"), notas relacionadas, investigación, edición de selección y autocompletado. Las notas con la etiqueta `jarvis-exclude` quedan fuera. Instálalo en Tools → Options → Plugins (en macOS, en los ajustes de Joplin): busca Jarvis, pulsa Install y reinicia Joplin. El chat con notas está en Tools → Jarvis → Chat with your notes.',
          '**Chat de Jarvis con Ollama:** pon Chat: Model en "(online) OpenAI or compatible: custom model", escribe cualquier clave API y el ID del modelo, indica `http://127.0.0.1:11434/v1/chat/completions` como endpoint, márcalo como modelo de conversación y fija el tiempo de espera en 600.',
          '**Embeddings de Jarvis con Ollama:** pon Notes: Semantic similarity model en "(offline) Ollama", el ID `nomic-embed-text` y el endpoint `http://127.0.0.1:11434/api/embed`. Mantén OLLAMA_MAX_LOADED_MODELS por encima de 1 para que ambos modelos sigan cargados.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis arranca con un modelo de chat en la nube. Cambia el ajuste antes de usarlo con notas privadas. En escritorio guarda los embeddings en una base local; en móvil deben ir en las propiedades de las notas, lo que aumenta la base en torno a un 10 % y alarga la sincronización.',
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
          '**Arquitectura de Logseq OG + logseq-copilot:** Logseq se ejecuta como aplicación local, el complemento envía los prompts a tu Ollama local y ningún contenido llega a terceros salvo que configures un proveedor en la nube.',
          '**Arquitectura de Joplin + Jarvis:** Joplin se ejecuta como una aplicación local, Jarvis envía los prompts a tu Ollama local, la generación de embeddings se ejecuta localmente, ningún contenido de nota llega a un tercero a menos que configures explícitamente un proveedor en la nube en Jarvis.',
          '**Residencia de datos:** con Logseq o Joplin + Ollama, el paso de IA procesa el contenido de las notas en tu equipo; los servicios de sincronización que actives siguen recibiendo copias.',
          '**Pista de auditoría:** tras configurarlo, observa el tráfico de red (Wireshark, Little Snitch, etc.) y comprueba que ninguna petición lleve el contenido de las notas a un servicio en la nube. Puede haber otro tráfico, como actualizaciones o la geolocalización de Joplin.',
          '**Riesgo de subprocesadores:** Notion AI depende de los proveedores de modelos que figuran en la página de subencargados de Notion, cada uno de los cuales es un tercero adicional que debe revisarse. Logseq y Joplin + Ollama no tienen subprocesadores para la capa de IA.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Con Ollama en localhost, Logseq o Joplin procesan la IA en tu equipo; Notion AI usa la nube.',
        callouts: [
          {
            type: 'tip',
            text: 'La prueba más clara de "¿es privada mi app de notas?" es desconectar la red y usar la IA. Logseq OG + logseq-copilot + Ollama: la petición de IA no necesita internet. Joplin con su IA o Jarvis + Ollama: igual, con los modelos ya descargados. Notion AI: no funciona sin conexión.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Sincronización sin la nube del proveedor',
        content: '**Ambas apps pueden sincronizar sin que su creador tenga las notas legibles, pero las opciones difieren.** En Logseq dependen de si usas un grafo en base de datos o en archivos.',
        items: [
          '**Logseq OG (grafos en archivos):** sincroniza la carpeta de archivos Markdown con Git, [Syncthing](https://syncthing.net) o iCloud Drive. Syncthing conecta tus dispositivos directamente. Logseq OG tiene además un ajuste integrado de auto-commit de Git que confirma cambios cada cierto intervalo; el envío a un remoto lo configuras tú.',
          '**Logseq Sync (grafos en base de datos):** función de pago para backers (5 $ al mes) y sponsors (15 $ al mes) de Open Collective, protegida con contraseña de cifrado. La documentación indica que también se puede autoalojar.',
          '**Destinos de Joplin:** Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive o una carpeta del sistema de archivos.',
          '**Precios de Joplin Cloud (comprobados el 19 de diciembre de 2026):** Basic 2,99 € al mes (2 GB), Pro 5,99 € (30 GB), Pro 100 GB 9,99 €, Teams 7,99 € por usuario con un mínimo de dos. El pago anual sale más barato.',
          '**Joplin Server:** se autoaloja bajo la Joplin Server Personal Use License. Las organizaciones necesitan Joplin Server Business, de 2,50 € a 3,33 € por usuario y mes con facturación anual, según el tamaño.',
          '**Cifrado:** el cifrado de extremo a extremo no viene activado en Joplin. Actívalo antes de sincronizar por primera vez con un servicio de terceros.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sincronizar no es hacer copia de seguridad. Guarda una exportación aparte (en Joplin, un archivo JEX) para que un fallo de sincronización no afecte a tu única copia.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Móvil: qué funciona y qué no',
        content: '**La IA en el teléfono es limitada.** La IA integrada de Joplin es solo de escritorio y el soporte de complementos difiere entre Android e iOS.',
        items: [
          '**Joplin en Android:** se pueden instalar complementos, también desde un archivo. Jarvis declara soporte móvil y necesita Joplin 3.3 o posterior.',
          '**Joplin en iOS:** solo se ofrecen los complementos marcados como recomendados. Jarvis no lo está, así que cuenta con no encontrarlo.',
          '**Jarvis en el teléfono:** el modelo tiene que ejecutarse en algún sitio. Para usar Ollama en tu ordenador, el teléfono necesita acceso de red y la base de notas debe usar las propiedades de las notas.',
          '**Logseq móvil:** hay apps para iOS y Android, pero no encontramos documentación de que los complementos de IA citados funcionen en ellas. Cuenta con usar la IA en el escritorio.',
          '**Patrón sencillo:** capturar en el móvil, procesar en el escritorio.',
          '**Si la IA móvil es imprescindible:** prueba [Obsidian Mobile](https://obsidian.md) con Ollama en tu red como alternativa.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No expongas Ollama a internet abierto para usarlo desde el móvil. Usa tu red doméstica o una VPN privada como Tailscale.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'RGPD y residencia de datos en la UE',
        content:
          '**Para usuarios de la UE, Logseq o Joplin con Ollama puede ser más fácil de evaluar bajo el RGPD que Notion AI.** Si el modelo se ejecuta en el equipo del responsable, el paso de IA no añade encargado del tratamiento ni transferencia internacional. La sincronización, los modelos en la nube y los complementos que se conectan fuera requieren su propia revisión. Esto no es asesoramiento jurídico.',
        items: [
          '**Artículo 28 (Acuerdos con encargados del tratamiento):** con Notion AI, Notion actúa como encargado del tratamiento bajo su Adenda de Procesamiento de Datos y recurre a subencargados para la IA, por lo que hay que revisar el APD y su lista de subencargados. Con Logseq / Joplin + Ollama, no hay ningún encargado del tratamiento de terceros — solo el responsable ejecutando software local.',
          '**Artículo 44 (Transferencias internacionales):** según los proveedores que Notion use para una solicitud, Notion AI puede implicar transferencias fuera de la UE que requieren Cláusulas Contractuales Estándar y una evaluación de la transferencia — consulta el APD y la lista de subencargados de Notion. El procesamiento local de Ollama evita la transferencia en el paso de IA.',
          '**BSI IT-Grundschutz (DACH):** comprueba qué módulos se aplican a tu uso de la nube y a tus sistemas locales.',
          '**Derecho de supresión (Artículo 17):** con Notion AI, el contenido eliminado puede permanecer en los proveedores de IA durante un periodo de retención (Notion indica hasta 30 días en los planes que no son Enterprise). Con Ollama local, la eliminación es la eliminación en tu propio sistema de archivos, incluidas las copias de seguridad y de sincronización que controlas.',
          '**Auditabilidad:** las pilas locales se pueden comprobar por cuenta propia. Captura el tráfico una vez, verifica que ninguna petición envíe contenido de las notas a un servicio en la nube y documéntalo. Con la IA en la nube dependes de los informes SOC 2 / ISO 27001 del proveedor.',
          '**Alojamiento en la UE (si la sincronización usa un servidor):** un Joplin Server autoalojado puede funcionar en infraestructura de la UE (por ejemplo Hetzner, OVH o IONOS). Comprueba dónde guarda los datos cualquier servicio alojado, incluidos Joplin Cloud y Logseq Sync, antes de depender de él.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Una configuración local puede acortar la descripción del flujo de datos; la sincronización y los servicios en la nube siguen requiriendo revisión.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrar de Notion AI a Logseq o Joplin',
        content:
          '**Notion ofrece una exportación nativa en Markdown que Logseq y Joplin pueden importar; cuánta estructura sobrevive depende de tus páginas, así que prueba primero con una muestra.** La migración es una exportación e importación única, no una sincronización continua. Cuando dejes de usar Notion AI, esas funciones no generarán nuevas solicitudes.',
        numberedItems: [
          '**Exportar desde Notion:** Settings → Workspace → General → "Export all workspace content" → "Markdown & CSV" → descarga el ZIP. Incluye un archivo .md por página y carpetas para las subpáginas.',
          '**Descomprimir y limpiar:** la exportación de Notion usa sufijos largos de ID de página en los nombres de archivo (p. ej., `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Ejecuta un script rápido de renombrado para eliminar los IDs si los nombres de archivo importan para tu nueva herramienta.',
          '**Importar en Logseq:** en Logseq OG, copia los archivos descomprimidos en la carpeta `pages/` del grafo; en la versión con base de datos, usa su importador de grafos Markdown. Revisa las listas anidadas.',
          '**Importar en Joplin:** File → Import → "MD - Markdown (directory)" → elige la carpeta descomprimida. Joplin crea una nota por archivo .md dentro de cuadernos. Revisa las listas desplegables y los bloques anidados, que pueden verse distintos.',
          '**Verificar la migración:** comprueba al azar 10–20 páginas — confirma que el contenido, los enlaces y las etiquetas sobrevivieron. Si usaste bases de datos de Notion extensivamente, la exportación CSV es separada; tanto Logseq como Joplin la tratan como un archivo plano en lugar de una base de datos estructurada, así que planifica alguna reestructuración manual.',
          '**Detener Notion AI:** desactiva las funciones de IA en tu espacio de trabajo y revisa tu plan si pagas por ellas. La IA pasa a tu nueva app.',
          '**Comprobar la privacidad:** con los modelos descargados, desconecta la red → usa la IA en tu nueva app → confirma que funciona.',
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
        title: 'Flujos de trabajo: diario, reuniones e investigación',
        content: '**Tres flujos que encajan con lo que hoy hace cada app.** Dos usan Joplin y uno Logseq.',
        items: [
          '**Notas de reunión (Joplin):** anota viñetas, abre el panel de chat y pide las decisiones y próximos pasos de la nota abierta. Copia en la nota lo que sea correcto.',
          '**Investigación (Joplin con Jarvis):** reúne fuentes en un cuaderno, deja que Jarvis cree su índice y usa "Chat with your notes" para preguntar qué notas tratan un tema. Abre las notas citadas para comprobarlo.',
          '**Diario (Logseq OG):** escribe durante el día y ejecuta `/copilot` sobre un bloque pidiendo un resumen breve. El complemento envía el texto del bloque, así que incluye el material o enlaza la página.',
          '**Revisión semanal:** enlaza una página del diario por prompt y une tú los resúmenes; el complemento no recoge la semana por sí solo.',
          '**Grafo en base de datos con MCP:** conecta un cliente MCP local como LM Studio y pregúntale por tu grafo. Revisa cualquier escritura antes de permitirla.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Trata la salida del modelo como un borrador. Los modelos locales pequeños pueden omitir o inventar detalles: contrasta los resúmenes con la nota.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Dejar Jarvis con su modelo en la nube por defecto.** Cambia chat y embeddings a Ollama antes de indexar notas privadas.',
          '**Instalar logseq-copilot en un grafo en base de datos.** No está marcado como compatible; úsalo con Logseq OG o recurre al servidor MCP.',
          '**Apuntar los embeddings de Jarvis a `/v1`.** El endpoint de embeddings de Ollama es `/api/embed`; el chat usa `/v1/chat/completions`.',
          '**Apuntar otro ordenador a `localhost`.** localhost es la máquina en la que estás. Usa la dirección de red local del equipo con Ollama, y solo en una red de confianza. Para permitirlo, define `OLLAMA_HOST=0.0.0.0:11434` en el equipo con Ollama y reinícialo. Aviso: así Ollama queda expuesto a todos en tu red local.',
          '**Dar por hecho el cifrado.** El cifrado de extremo a extremo de Joplin lo activas tú.',
          '**No revisar nunca el tráfico de red.** Un cortafuegos como Little Snitch o Wireshark muestra a dónde van las peticiones. Joplin además guarda de fábrica la ubicación de las notas y consulta un servicio de geolocalización; desactívalo si no lo quieres.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Logseq: [repositorio](https://github.com/logseq/logseq), [versión con base de datos](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [chat de IA](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [panel de chat](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [búsqueda semántica](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [complementos](https://joplinapp.org/help/apps/plugins/), [planes](https://joplinapp.org/plans/).',
          'Jarvis: [repositorio, guía y notas sobre móvil](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [repositorio](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [biblioteca de modelos](https://ollama.com/library), [versiones](https://github.com/ollama/ollama/releases).',
          'Notion: [prácticas de seguridad de IA](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es la diferencia principal entre Logseq y Joplin?',
            a: 'Logseq es un editor de esquemas con bloques enlazados y diario. Joplin guarda documentos Markdown en cuadernos con etiquetas y ofrece muchos destinos de sincronización. En IA, Joplin tiene funciones integradas y Jarvis; Logseq depende de MCP o de complementos.',
          },
          {
            q: '¿Puede Logseq reemplazar a Notion para usuarios de IA?',
            a: 'Para texto y diario puede cubrir gran parte, pero no las bases de datos de Notion una a una, y su IA cuesta más de configurar que la de Joplin. Prueba con una copia de tus páginas antes de migrar.',
          },
          {
            q: '¿Admite Joplin un LLM local?',
            a: 'Sí. Desde la versión 3.7, la app de escritorio tiene chat de IA integrado que admite un servidor Ollama, y Jarvis funciona con Ollama para chat y embeddings.',
          },
          {
            q: '¿Cuál sincroniza mejor sin la nube del proveedor?',
            a: 'Joplin ofrece más destinos listos, como Nextcloud, WebDAV, S3 y Joplin Server. Los grafos de Logseq OG son carpetas de archivos que puedes sincronizar con Git o Syncthing.',
          },
          {
            q: '¿Puedo pasar de Notion a Logseq y conservar la IA?',
            a: 'El contenido se puede migrar; las funciones de Notion AI no. Exporta Markdown y CSV desde Notion, impórtalo y configura un modelo local en la nueva app.',
          },
          {
            q: '¿Funciona Logseq sin conexión?',
            a: 'La app de escritorio y un modelo local funcionan sin internet tras instalarlos y descargar el modelo. La sincronización y cualquier modelo en la nube necesitan conexión.',
          },
          {
            q: '¿Son los complementos de IA de Joplin tan maduros como los de Obsidian?',
            a: 'Obsidian tiene más complementos de IA. Joplin tiene menos, pero Jarvis se mantiene (versión 0.15.0, 13 de diciembre de 2026) y Joplin ya trae IA propia.',
          },
          {
            q: '¿Cuál es mejor para un diario con IA?',
            a: 'Logseq tiene el diario integrado. Pero su complemento logseq-copilot no se actualiza desde el 10 de enero de 2025; si la IA pesa más que el diario, elige Joplin.',
          },
          {
            q: '¿Puedo usar las mismas notas en varios dispositivos?',
            a: 'Sí, ambas sincronizan entre dispositivos. La IA no sigue a todas partes: la integrada de Joplin es solo de escritorio.',
          },
          {
            q: '¿Funcionan los complementos de IA en Joplin o Logseq móvil?',
            a: 'Joplin en Android puede instalar complementos; iOS solo ofrece los recomendados. No encontramos documentación de que los de IA para Logseq funcionen en móvil.',
          },
          {
            q: '¿Es más segura una configuración local que Notion AI?',
            a: 'Quita de en medio al proveedor del modelo: con Ollama el texto se procesa en tu equipo. Notion AI envía contenido a proveedores de modelos bajo los términos de Notion. La seguridad de tu equipo y la sincronización siguen importando.',
          },
          {
            q: '¿Admite Logseq RAG sobre todo el grafo?',
            a: 'No como función integrada que hayamos encontrado. Hay un complemento de búsqueda semántica para grafos en archivos, con último cambio el 19 de marzo de 2026. Jarvis en Joplin ofrece chat sobre tu colección de notas.',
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
          '[Reemplaza Zapier con agentes de IA locales: 5 flujos de trabajo (2026)](/es/power-local-llm/replace-zapier-with-local-ai-agents) — reemplazo adyacente en la pila de productividad para quienes reducen dependencias SaaS.',
          '[Khoj en 2026: el segundo cerebro de IA autoalojado](/es/power-local-llm/khoj-ai-second-brain-review) — un segundo cerebro de IA con licencia AGPL y sincronización nativa con Obsidian y Notion, una alternativa que vale la pena comparar con una configuración de Logseq/Joplin.',
          '[Los mejores LLMs locales en 2026](/es/local-llms/best-local-llms-2026) — guía de modelos para la IA de Joplin, Jarvis y los complementos de Logseq.',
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
      dateModified: '2026-12-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
},

  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-pt.webp',
    title: 'Logseq e Joplin com LLMs locais: notas inteligentes sem sincronização na nuvem (2026)',
    seoTitle: 'Logseq vs Joplin: LLM local privado com Ollama (2026)',
    intro: '[Logseq](https://logseq.com) e [Joplin](https://joplinapp.org) são apps de notas de código aberto que podem trabalhar com um modelo local no [Ollama](https://ollama.com), mas não na mesma medida. Desde a versão 3.7, o Joplin traz chat de IA integrado e busca semântica no dispositivo (beta, desktop), além do plugin Jarvis, que continua mantido. Não encontramos chat de IA integrado na documentação do Logseq: a versão com banco de dados oferece um servidor MCP, e os plugins de chat são feitos para grafos em arquivos e não recebem atualizações há algum tempo. Este guia compara os dois, mostra as configurações do Ollama e trata de sincronização, celular e migração do Notion.',
    metaDescription: 'Logseq vs Joplin para IA local: IA integrada do Joplin, plugin Jarvis, limites dos plugins do Logseq, ajustes do Ollama e formas de sincronização.',
    twitterDescription: 'Logseq vs Joplin com modelo local: Joplin tem IA integrada e Jarvis; Logseq, servidor MCP e plugins antigos. Ajustes, sincronização e celular.',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: [
      'Computador com 8 GB de RAM para modelos pequenos',
      'Computador com 16 GB de RAM para modelos da classe 9B',
    ],
    audience: 'Usuários de apps de notas de código aberto, profissionais preocupados com privacidade, usuários sujeitos à LGPD ou ao GDPR, quem está saindo do Notion AI e quem mantém diário e quer IA sem enviar notas a um provedor na nuvem.',
    readTime: '13 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin LLM local plugin',
    targetKeywords: [
      'logseq vs joplin',
      'joplin vs logseq',
      'logseq ollama',
      'joplin ia local',
      'joplin jarvis plugin',
      'joplin chat ia',
      'logseq plugin ia',
      'alternativa ao notion ai',
    ],
    leadAnswerBlock: '**Para IA local, o Joplin é a escolha mais clara: tem chat de IA integrado (beta, desktop) e o plugin Jarvis, ambos compatíveis com o Ollama.** Escolha o Logseq para tópicos e diário; o plugin logseq-copilot não é atualizado desde 10 de janeiro de 2025.',
    quickAnswerTop: {
      pt: {
        question: 'Logseq ou Joplin para um LLM local privado?',
        answer: 'Joplin, se a IA vem primeiro: o chat integrado (beta, desktop) aceita um servidor Ollama e o Jarvis acrescenta chat sobre a sua coleção de notas. O Logseq serve para tópicos e diário; em IA, oferece o servidor MCP da versão com banco de dados e plugins da comunidade para grafos em arquivos.',
        bullets: [
          'IA integrada do Joplin: chat sobre a nota aberta e busca semântica no seu computador, desativada até você ligar.',
          'Jarvis 0.15.0 (13 de dezembro de 2026): chat com suas notas via Ollama.',
          'Logseq: logseq-copilot sem atualização desde 10 de janeiro de 2025.',
          'Endereço do Ollama: http://localhost:11434/v1.',
          'Modelos de chat: qwen3.5:4b com 8 GB de RAM; qwen3.5:9b ou gemma4:e4b com 16 GB.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Dados rápidos',
        anchor: '#quick-facts',
      },
      {
        label: 'Logseq vs Joplin sem IA',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: 'Qual escolher?',
        anchor: '#which-tool',
      },
      {
        label: 'Tabela comparativa de IA',
        anchor: '#comparison-table',
      },
      {
        label: 'Opções de IA no Logseq',
        anchor: '#logseq-ai',
      },
      {
        label: 'IA no Joplin: integrada e Jarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'Privacidade frente ao Notion AI',
        anchor: '#vs-notion',
      },
      {
        label: 'Sincronização',
        anchor: '#sync',
      },
      {
        label: 'Celular',
        anchor: '#mobile',
      },
      {
        label: 'LGPD, GDPR e local dos dados',
        anchor: '#gdpr',
      },
      {
        label: 'Migrar do Notion',
        anchor: '#notion-migration',
      },
      {
        label: 'Exemplos de fluxos de trabalho',
        anchor: '#workflows',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Para IA, o Joplin é a escolha mais clara.** A versão 3.7 trouxe chat de IA integrado e busca semântica no dispositivo (beta, desktop), e o Jarvis acrescenta chat sobre a coleção de notas.',
          '**O Logseq é a escolha para tópicos e diário.** A versão com banco de dados (beta) tem um servidor MCP; plugins de chat como o logseq-copilot funcionam com grafos em arquivos.',
          '**Os dois apps são de código aberto sob AGPL-3.0.** O Joplin Server tem licença própria para uso pessoal, e organizações precisam da edição Business, paga.',
          '**A etapa de IA fica no seu computador** somente se o app apontar para o Ollama e não para um modelo na nuvem. O Jarvis usa de fábrica um modelo de chat na nuvem.',
          '**No celular é diferente.** O Joplin no Android instala plugins, no iOS oferece apenas os recomendados, e a IA integrada é só de desktop.',
          '**Sincronização é separada da IA.** O Joplin sincroniza com Joplin Cloud, WebDAV, Nextcloud, S3, Dropbox, OneDrive ou uma pasta; a criptografia de ponta a ponta você ativa.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**O logseq-copilot não recebe atualizações desde 10 de janeiro de 2025.** O plugin pode não estar mais sendo mantido. Confirme que ele funciona com a sua versão do Logseq antes de depender dele.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Versões verificadas em 19 de dezembro de 2026:** Logseq 2.0.4 Beta (4 de dezembro; repositório atualizado no dia 18); Joplin 3.7.24 estável (19 de novembro; prévia 3.8.6 de 18 de dezembro).',
          '**Plugins:** Jarvis 0.15.0 (13 de dezembro de 2026, AGPL-3.0); logseq-copilot 0.7.5 (última alteração em 10 de janeiro de 2025, MIT segundo o package.json).',
          '**Motor de modelos:** Ollama (MIT, 0.40.24 de 17 de dezembro de 2026) ou outro servidor compatível com OpenAI, como o [LM Studio](https://lmstudio.ai).',
          '**Modelos de chat:** qwen3.5:4b (cerca de 3,3 GB) com 8 GB de RAM; qwen3.5:9b ou gemma4:e4b (a partir de cerca de 6,6 GB) com 16 GB.',
          '**Modelos de embeddings:** nomic-embed-text ou mxbai-embed-large para o Jarvis. A busca semântica integrada do Joplin baixa seu próprio modelo, de cerca de 140 MB.',
          '**Licenças:** apps Logseq e Joplin AGPL-3.0; Jarvis AGPL-3.0; Ollama MIT.',
          '**Sincronização paga:** o Logseq Sync para grafos em banco de dados exige contribuição no Open Collective de US$ 5 (backer) ou US$ 15 (sponsor) por mês. O Joplin Cloud começa em € 2,99 por mês (verificado em 19 de dezembro de 2026).',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'Logseq vs Joplin: as diferenças fora da IA',
        content: '**O Logseq é um editor de tópicos: cada linha é um bloco que você pode ligar e referenciar. O Joplin é um app de cadernos: cada nota é um documento Markdown, com etiquetas.** O Logseq 2.0 passou a usar grafos em banco de dados, que os desenvolvedores classificam como beta, com risco de perda de dados; faça backups. A versão com arquivos Markdown continua à parte como [Logseq OG](https://github.com/logseq/og).',
        columns: ['Recurso', 'Logseq', 'Joplin'],
        rows: [
          {
            Recurso: 'Modelo de notas',
            Logseq: 'Tópicos em blocos ligados',
            Joplin: 'Documentos em cadernos, etiquetas',
          },
          {
            Recurso: 'Armazenamento',
            Logseq: 'Banco (2.0); Markdown no OG',
            Joplin: 'Banco local; exporta Markdown/JEX',
          },
          {
            Recurso: 'Links e grafo',
            Logseq: 'Backlinks e grafo integrados',
            Joplin: 'Links entre notas; grafo via plugin',
          },
          {
            Recurso: 'Celular',
            Logseq: 'Apps iOS e Android',
            Joplin: 'Apps iOS e Android',
          },
          {
            Recurso: 'Sync oficial',
            Logseq: 'Logseq Sync (pago)',
            Joplin: 'Joplin Cloud (pago)',
          },
          {
            Recurso: 'Outra sync',
            Logseq: 'Arquivos OG: Git, Syncthing',
            Joplin: 'WebDAV, Nextcloud, S3 e mais',
          },
          {
            Recurso: 'Licença',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0 (Server difere)',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq ou Joplin: qual escolher?',
        content: '**Escolha o Joplin se quer IA que funcione com pouca configuração e escreve notas longas. Escolha o Logseq se pensa em tópicos e mantém um diário.** A maior mudança está na IA: o Joplin já traz recursos próprios, e o Logseq depende de MCP ou de plugins da comunidade.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Joplin serve para IA local sobre notas em formato de documento; o Logseq, para tópicos e diário, com opções de IA mais limitadas.',
          },
          {
            type: 'plain-terms',
            text: 'Os dois guardam as notas no seu computador e podem conversar com um modelo que também roda nele. O Joplin traz os botões de IA prontos. O Logseq precisa de um complemento ou de uma ferramenta externa: conte com mais configuração e veja se o complemento ainda é mantido.',
          },
        ],
        decisionBlock: {
          title: 'Decisão: Logseq ou Joplin?',
          localIf: [
            'Chat sobre uma nota sem plugins → IA integrada do Joplin',
            'Perguntas sobre muitas notas → Joplin com Jarvis',
            'Notas longas e sync com criptografia de ponta a ponta → Joplin',
            'Diário em blocos → Logseq',
            'Deixar um cliente MCP ler um grafo em banco → Logseq e seu servidor MCP',
            'Arquivos Markdown simples no disco → Logseq OG',
          ],
          cloudIf: [
            'IA no iPhone é essencial → nenhum dos dois cobre bem; teste antes',
            'Coedição de uma nota em tempo real → use um editor colaborativo',
            'Precisa dos modelos mais fortes → um serviço na nuvem costuma superar um modelo local pequeno',
          ],
          quick: [
            'IA em primeiro lugar: Joplin',
            'Tópicos e diário primeiro: Logseq',
            'Os dois: diário no Logseq, notas de referência no Joplin',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Dá para usar os dois: capturar no diário do Logseq e levar o que dura para o Joplin. Não há banco em comum, então decida qual app guarda o original.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tabela comparativa de IA e sincronização',
        content: '**Compare quatro pontos: IA integrada, plugins, sincronização e celular.** O Obsidian entra como referência; o guia dele está no fim.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Joplin tem IA integrada e Jarvis; o Logseq, MCP e plugins; o Obsidian oferece a maior variedade de plugins de IA dos três.',
          },
        ],
        columns: ['Ferramenta', 'Opções de IA', 'Sync (sem nuvem do fornecedor)', 'Celular', 'Melhor para'],
        rows: [
          {
            Ferramenta: '[Logseq](https://logseq.com)',
            'Opções de IA': 'Servidor MCP (versão com banco); plugins (grafos em arquivos)',
            'Sync (sem nuvem do fornecedor)': 'OG: Git, Syncthing, iCloud. Banco: Sync próprio',
            Celular: 'Há apps; plugins de IA sem documentação',
            'Melhor para': 'Tópicos e diário',
          },
          {
            Ferramenta: '[Joplin](https://joplinapp.org)',
            'Opções de IA': 'Chat e busca integrados (beta, desktop); Jarvis',
            'Sync (sem nuvem do fornecedor)': 'WebDAV, Nextcloud, S3, Joplin Server, pasta',
            Celular: 'Plugins no Android; no iOS só recomendados',
            'Melhor para': 'Cadernos Markdown e IA local',
          },
          {
            Ferramenta: '[Obsidian](https://obsidian.md) (referência)',
            'Opções de IA': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot',
            'Sync (sem nuvem do fornecedor)': 'Git, Syncthing, iCloud Drive',
            Celular: 'App com a maioria dos plugins; exige acesso LAN ao Ollama',
            'Melhor para': 'Quem quer muitos plugins',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'IA local no Logseq e no Joplin: IA integrada e Jarvis frente a servidor MCP e plugins.',
        callouts: [
          {
            type: 'tip',
            text: 'Teste o celular no seu próprio aparelho antes de escolher. O suporte a plugins não é igual no Android e no iOS.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Configurar um plugin de IA do Logseq com Ollama (e MCP)',
        content: '**O Logseq tem dois caminhos para a IA local: o servidor MCP da versão com banco de dados e plugins feitos para grafos em arquivos.** Não encontramos chat de IA nem busca semântica integrados na documentação. A versão com banco de dados ainda está em beta. Com o Logseq OG e o plugin de busca semântica abaixo, seu grafo Markdown pode servir como base de conhecimento local.',
        items: [
          '**Servidor MCP (versão com banco):** ative em Settings > AI > MCP Server. Ele escuta em `http://127.0.0.1:12315/mcp` e a documentação cita o LM Studio como cliente, então um modelo local ali pode trabalhar com o seu grafo. Crie ali um token de autorização, inicie o servidor e informe o token ao cliente como `Authorization: Bearer <token>`.',
          '**logseq-copilot (grafos em arquivos):** plugin de chat de jarodise sem atualização desde 10 de janeiro de 2025. Ele não é marcado como compatível com grafos em banco: use com o Logseq OG.',
          '**Configuração:** instale "Logseq Copilot" pelo Marketplace, defina API Endpoint como `http://localhost:11434/v1`, informe uma API Key qualquer e o nome do modelo (por exemplo `qwen3.5:4b`) e clique em Verify Connection.',
          '**Uso:** rode `/copilot` sobre um bloco ou pressione Ctrl+Shift+H. Há três prompts próprios em `/copilot1` a `/copilot3`. A resposta entra como bloco filho. Se o bloco contém apenas um `[[link de página]]`, o plugin envia o conteúdo da página.',
          '**Busca semântica (grafos em arquivos):** o [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search) usa embeddings locais do Ollama. A última alteração é de 19 de março de 2026, há mais de três meses.',
          '**Outros plugins:** o ollama-logseq adiciona o comando `/ollama` (última alteração em 3 de fevereiro de 2025). Confira o destino de cada plugin: alguns de RAG enviam embeddings para um serviço na nuvem.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Antes de instalar qualquer um, faça backup do grafo e veja a data da última versão. A maioria dos plugins de IA do Logseq citados aqui não muda há mais de três meses.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'IA no Joplin com Ollama: integrada e plugin Jarvis',
        content: '**Comece pela IA do próprio Joplin para uma nota e acrescente o Jarvis quando quiser respostas a partir de muitas.** Os recursos integrados estão em beta, são só de desktop e vêm desligados.',
        items: [
          '**[Chat de IA](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md) integrado:** Settings → AI → Enable AI features, escolha um provedor compatível com OpenAI, defina `http://localhost:11434/v1` para o Ollama e use Test AI configuration. Endereços de rede privada não exigem chave; nomes `.local` contam como remotos, e provedores remotos têm chave própria, desligada.',
          '**Painel de chat:** Cmd+Shift+I no macOS ou Ctrl+Alt+I nos demais. Trabalha só com a nota aberta ou uma seleção, precisa do editor Markdown e não guarda o histórico ao reiniciar.',
          '**Busca semântica integrada:** roda no seu aparelho com um modelo de cerca de 140 MB. O índice não é sincronizado e processa cerca de 100 notas a cada 5 minutos, ou seja, 10.000 notas levam umas 8 horas. Indisponível em Mac com Intel, no celular e no app de linha de comando.',
          '**Servidor MCP:** desligado de fábrica, com todas as ferramentas desativadas até você permitir.',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0**, de Alon Bukai (13 de dezembro de 2026): chat sobre uma nota ou a coleção ("Chat with your notes"), notas relacionadas, pesquisa, edição de seleção e autocompletar. Notas com a etiqueta `jarvis-exclude` ficam de fora. Instale em Tools → Options → Plugins (no macOS, nas configurações do Joplin): procure Jarvis, clique em Install e reinicie o Joplin. O chat com as notas fica em Tools → Jarvis → Chat with your notes.',
          '**Chat do Jarvis com Ollama:** defina Chat: Model como "(online) OpenAI or compatible: custom model", informe uma chave de API qualquer e o ID do modelo, endpoint `http://127.0.0.1:11434/v1/chat/completions`, marque como modelo de conversa e ajuste o tempo limite para 600.',
          '**Embeddings do Jarvis com Ollama:** defina Notes: Semantic similarity model como "(offline) Ollama", o ID `nomic-embed-text` e o endpoint `http://127.0.0.1:11434/api/embed`. Mantenha OLLAMA_MAX_LOADED_MODELS acima de 1 para os dois modelos ficarem carregados.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'O Jarvis começa com um modelo de chat na nuvem. Troque essa opção antes de usá-lo em notas privadas. No desktop, os embeddings ficam em um banco local; no celular, precisam ficar nas propriedades das notas, o que aumenta o banco em cerca de 10% e torna a sincronização mais lenta.',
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
          '**Arquitetura Logseq OG + logseq-copilot:** o Logseq roda como app local, o plugin envia os prompts ao seu Ollama local e nenhum conteúdo chega a terceiros, a menos que você configure um provedor na nuvem.',
          '**Arquitetura do Joplin + Jarvis:** o Joplin roda como um aplicativo local, o Jarvis envia os prompts para o seu Ollama local, a geração de embeddings roda localmente, nenhum conteúdo de nota chega a um terceiro a menos que você configure explicitamente um provedor de nuvem no Jarvis.',
          '**Residência de dados:** com Logseq ou Joplin + Ollama, a etapa de IA processa o conteúdo das notas no seu computador; os serviços de sincronização que você ativar continuam recebendo cópias.',
          '**Trilha de auditoria:** depois de configurar, observe o tráfego de rede (Wireshark, Little Snitch etc.) e confirme que nenhuma requisição leva o conteúdo das notas a um serviço na nuvem. Pode haver outro tráfego, como atualizações ou a geolocalização do Joplin.',
          '**Risco de subprocessadores:** o Notion AI depende dos provedores de modelos listados na página de subprocessadores do Notion, e cada um deles é mais uma parte a ser avaliada. O Logseq e o Joplin + Ollama não têm subprocessadores para a camada de IA.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Com o Ollama em localhost, Logseq ou Joplin processam a IA localmente; Notion AI usa a nuvem.',
        callouts: [
          {
            type: 'tip',
            text: 'O teste mais claro de "meu app de notas é privado?" é desligar a rede e usar a IA. Logseq OG + logseq-copilot + Ollama: o pedido de IA não precisa de internet. Joplin com a IA própria ou Jarvis + Ollama: o mesmo, com os modelos já baixados. Notion AI: não funciona offline.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Sincronizar sem a nuvem do fornecedor',
        content: '**Os dois conseguem sincronizar sem que o fornecedor tenha suas notas legíveis, mas as opções diferem.** No Logseq, dependem do tipo de grafo.',
        items: [
          '**Logseq OG (grafos em arquivos):** sincronize a pasta de arquivos Markdown com Git, [Syncthing](https://syncthing.net) ou iCloud Drive. O Syncthing liga seus aparelhos diretamente. O Logseq OG também tem uma opção integrada de auto-commit do Git, que grava commits em um intervalo definido; o envio para um remoto você configura.',
          '**Logseq Sync (grafos em banco):** recurso pago para backers (US$ 5 por mês) e sponsors (US$ 15 por mês) do Open Collective, protegido por senha de criptografia. A documentação informa que também é possível hospedar por conta própria.',
          '**Destinos do Joplin:** Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive ou uma pasta do sistema de arquivos.',
          '**Preços do Joplin Cloud (verificados em 19 de dezembro de 2026):** Basic € 2,99 por mês (2 GB), Pro € 5,99 (30 GB), Pro 100 GB € 9,99, Teams € 7,99 por usuário com mínimo de dois. O pagamento anual sai mais barato.',
          '**Joplin Server:** hospedagem própria sob a Joplin Server Personal Use License. Organizações precisam do Joplin Server Business, de € 2,50 a € 3,33 por usuário por mês no plano anual, conforme o tamanho.',
          '**Criptografia:** a criptografia de ponta a ponta não vem ligada no Joplin. Ative antes da primeira sincronização com um serviço de terceiros.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sincronização não é backup. Guarde uma exportação separada (no Joplin, um arquivo JEX) para que uma sincronização com problema não atinja a sua única cópia.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Celular: o que funciona e o que não funciona',
        content: '**A IA no celular é limitada.** A IA integrada do Joplin é só de desktop, e o suporte a plugins difere entre Android e iOS.',
        items: [
          '**Joplin no Android:** dá para instalar plugins, inclusive a partir de arquivo. O Jarvis declara suporte a celular e precisa do Joplin 3.3 ou mais novo.',
          '**Joplin no iOS:** só aparecem os plugins marcados como recomendados. O Jarvis não é um deles, então não espere encontrá-lo.',
          '**Jarvis no celular:** o modelo precisa rodar em algum lugar. Para usar o Ollama do computador, o celular precisa de acesso pela rede, e o banco precisa usar as propriedades das notas.',
          '**Logseq no celular:** há apps para iOS e Android, mas não encontramos documentação de que os plugins de IA citados funcionem neles. Conte com a IA no computador.',
          '**Padrão simples:** capture no celular, processe no computador.',
          '**Se a IA no celular for essencial:** teste o [Obsidian Mobile](https://obsidian.md) com o Ollama na sua rede.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Não exponha o Ollama à internet aberta para acessá-lo do celular. Use a rede de casa ou uma VPN privada como o Tailscale.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'GDPR e residência de dados na UE',
        content:
          '**Para quem está sujeito à LGPD ou ao GDPR, Logseq ou Joplin com Ollama pode ser mais simples de avaliar que o Notion AI.** Se o modelo roda na máquina do controlador, a etapa de IA não acrescenta operador nem transferência internacional. Sincronização, modelos na nuvem e plugins que acessam a rede exigem análise própria. Isto não é aconselhamento jurídico.',
        items: [
          '**Artigo 28 (Acordos de operador):** com o Notion AI, o Notion atua como operador sob seu Adendo de Tratamento de Dados e recorre a subprocessadores para a IA, então o DPA e a lista de subprocessadores precisam ser revisados. Com Logseq / Joplin + Ollama, não há nenhum operador terceiro — apenas o controlador de dados rodando software local.',
          '**Artigo 44 (Transferências internacionais):** dependendo dos provedores que o Notion usa em cada solicitação, o Notion AI pode envolver transferências para fora da UE que exigem Cláusulas Contratuais Padrão e uma avaliação da transferência — consulte o DPA e a lista de subprocessadores do Notion. O processamento local do Ollama evita a transferência na etapa de IA.',
          '**BSI IT-Grundschutz (DACH):** verifique quais módulos se aplicam ao seu uso de nuvem e aos seus sistemas locais.',
          '**Direito ao apagamento (Artigo 17):** com o Notion AI, o conteúdo apagado pode permanecer com os provedores de IA durante um período de retenção (o Notion afirma até 30 dias nos planos que não são Enterprise). Com o Ollama local, o apagamento é o apagamento no seu próprio sistema de arquivos, incluindo quaisquer backups e cópias de sincronização que você controla.',
          '**Auditabilidade:** as pilhas locais podem ser verificadas por você. Capture o tráfego uma vez, confirme que nenhuma requisição envia o conteúdo das notas a um serviço na nuvem e registre o resultado. Com IA na nuvem, você depende dos relatórios SOC 2 / ISO 27001 do fornecedor.',
          '**Hospedagem (se a sincronização usa um servidor):** um Joplin Server próprio pode rodar em infraestrutura na UE ou no Brasil. Verifique onde qualquer serviço hospedado, inclusive Joplin Cloud e Logseq Sync, guarda os dados antes de depender dele.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Uma configuração local pode encurtar a descrição do fluxo de dados; a sincronização e os serviços na nuvem ainda exigem análise.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrar do Notion AI para o Logseq ou Joplin',
        content:
          '**O Notion oferece exportação nativa em Markdown que Logseq e Joplin conseguem importar; quanto da estrutura se preserva depende das suas páginas, então teste antes com uma amostra.** A migração é uma exportação e importação única, não uma sincronização contínua. Quando você deixar de usar o Notion AI, esses recursos não farão novas requisições.',
        numberedItems: [
          '**Exportar do Notion:** Settings → Workspace → General → "Export all workspace content" → "Markdown & CSV" → baixe o ZIP, com um arquivo .md por página e pastas para as subpáginas.',
          '**Descompactar e limpar:** a exportação do Notion usa sufixos longos de ID de página nos nomes de arquivo (por exemplo, `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Execute um script rápido de renomeação para remover os IDs se os nomes de arquivo importarem para a sua nova ferramenta.',
          '**Importar no Logseq:** no Logseq OG, copie os arquivos descompactados para a pasta `pages/` do grafo; na versão com banco, use o importador de grafos Markdown. Revise listas aninhadas.',
          '**Importar no Joplin:** File → Import → "MD - Markdown (directory)" → escolha a pasta. O Joplin cria uma nota por arquivo .md dentro de cadernos. Revise listas recolhíveis e blocos aninhados, que podem aparecer diferentes.',
          '**Verificar a migração:** confira aleatoriamente 10–20 páginas — confirme que o conteúdo, os links e as tags sobreviveram. Se você usou bancos de dados do Notion extensivamente, a exportação CSV é separada; tanto o Logseq quanto o Joplin a tratam como um arquivo plano em vez de um banco de dados estruturado, então planeje alguma reestruturação manual.',
          '**Desligar o Notion AI:** desative os recursos de IA no workspace e revise o plano se você paga por eles. A IA passa para o novo app.',
          '**Testar a privacidade:** com os modelos baixados, desligue a rede → use a IA no novo app → confirme que funciona.',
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
        title: 'Fluxos de trabalho: diário, reuniões e pesquisa',
        content: '**Três fluxos compatíveis com o que cada app faz hoje.** Dois usam o Joplin e um o Logseq.',
        items: [
          '**Notas de reunião (Joplin):** anote tópicos, abra o painel de chat e peça decisões e próximos passos da nota aberta. Copie para a nota o que estiver certo.',
          '**Pesquisa (Joplin com Jarvis):** junte fontes em um caderno, deixe o Jarvis criar o índice e use "Chat with your notes" para saber quais notas tratam de um tema. Abra as citadas para conferir.',
          '**Diário (Logseq OG):** escreva ao longo do dia e rode `/copilot` sobre um bloco pedindo um resumo curto. O plugin envia o texto do bloco, então inclua o material ou ligue a página.',
          '**Revisão semanal:** ligue uma página de diário por prompt e junte os resumos você mesmo; o plugin não reúne a semana sozinho.',
          '**Grafo em banco com MCP:** conecte um cliente MCP local como o LM Studio e pergunte sobre o seu grafo. Revise qualquer gravação antes de permitir.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Trate a saída do modelo como rascunho. Modelos locais pequenos podem omitir ou inventar detalhes; confira com a nota.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Deixar o Jarvis no modelo de nuvem padrão.** Passe chat e embeddings para o Ollama antes de indexar notas privadas.',
          '**Instalar o logseq-copilot em um grafo em banco.** Ele não é marcado como compatível; use com o Logseq OG ou o servidor MCP.',
          '**Apontar os embeddings do Jarvis para `/v1`.** O endpoint de embeddings do Ollama é `/api/embed`; o chat usa `/v1/chat/completions`.',
          '**Apontar outro computador para `localhost`.** localhost é a máquina em que você está. Use o endereço de rede local do computador com Ollama, e só em rede confiável. Para permitir isso, defina `OLLAMA_HOST=0.0.0.0:11434` no computador com Ollama e reinicie o Ollama. Atenção: isso expõe o Ollama a todos na sua rede local.',
          '**Presumir que há criptografia.** A criptografia de ponta a ponta do Joplin você precisa ativar.',
          '**Nunca olhar o tráfego de rede.** Um firewall como o Little Snitch ou o Wireshark mostra para onde vão as requisições. O Joplin também grava por padrão a localização das notas e consulta um serviço de geolocalização; desligue se não quiser.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Logseq: [repositório](https://github.com/logseq/logseq), [versão com banco de dados](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [chat de IA](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [painel de chat](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [busca semântica](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [plugins](https://joplinapp.org/help/apps/plugins/), [planos](https://joplinapp.org/plans/).',
          'Jarvis: [repositório, guia e notas sobre celular](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [repositório](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [biblioteca de modelos](https://ollama.com/library), [versões](https://github.com/ollama/ollama/releases).',
          'Notion: [práticas de segurança de IA](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é a principal diferença entre Logseq e Joplin?',
            a: 'O Logseq é um editor de tópicos com blocos ligados e diário. O Joplin guarda documentos Markdown em cadernos com etiquetas e oferece muitos destinos de sincronização. Em IA, o Joplin tem recursos integrados e o Jarvis; o Logseq depende de MCP ou de plugins.',
          },
          {
            q: 'O Logseq substitui o Notion para quem usa IA?',
            a: 'Para texto e diário, em boa parte, mas não os bancos de dados do Notion na mesma forma, e a IA dele exige mais configuração que a do Joplin. Teste com uma cópia das suas páginas.',
          },
          {
            q: 'O Joplin suporta um LLM local?',
            a: 'Sim. Desde a versão 3.7, o app de desktop tem chat de IA integrado que aceita um servidor Ollama, e o Jarvis usa o Ollama para chat e embeddings.',
          },
          {
            q: 'Qual sincroniza melhor sem a nuvem do fornecedor?',
            a: 'O Joplin oferece mais destinos prontos, como Nextcloud, WebDAV, S3 e Joplin Server. Os grafos do Logseq OG são pastas de arquivos que você sincroniza com Git ou Syncthing.',
          },
          {
            q: 'Posso migrar do Notion para o Logseq e manter a IA?',
            a: 'O conteúdo pode ser migrado; os recursos do Notion AI não. Exporte Markdown e CSV, importe e configure um modelo local no novo app.',
          },
          {
            q: 'O Logseq funciona offline?',
            a: 'O app de desktop e um modelo local funcionam sem internet depois de instalados e com o modelo baixado. Sincronização e modelos na nuvem precisam de conexão.',
          },
          {
            q: 'Os plugins de IA do Joplin são tão maduros quanto os do Obsidian?',
            a: 'O Obsidian tem mais plugins de IA. O Joplin tem menos, mas o Jarvis é mantido (versão 0.15.0, 13 de dezembro de 2026) e o Joplin já traz IA própria.',
          },
          {
            q: 'Qual é melhor para diário com IA?',
            a: 'O Logseq tem diário integrado. Mas o plugin logseq-copilot não é atualizado desde 10 de janeiro de 2025; se a IA importa mais que o diário, escolha o Joplin.',
          },
          {
            q: 'Posso usar as mesmas notas em vários aparelhos?',
            a: 'Sim, os dois sincronizam. A IA não acompanha em todo lugar: a integrada do Joplin é só de desktop.',
          },
          {
            q: 'Os plugins de IA funcionam no Joplin ou Logseq do celular?',
            a: 'O Joplin no Android instala plugins; o iOS oferece só os recomendados. Não encontramos documentação de que os de IA do Logseq funcionem no celular.',
          },
          {
            q: 'Uma configuração local é mais segura que o Notion AI?',
            a: 'Ela tira o provedor do modelo do caminho: com o Ollama, o texto é processado na sua máquina. O Notion AI envia conteúdo a provedores de modelos sob os termos do Notion. A segurança do aparelho e a sincronização continuam importando.',
          },
          {
            q: 'O Logseq suporta RAG em todo o grafo?',
            a: 'Não como recurso integrado que tenhamos encontrado. Há um plugin de busca semântica para grafos em arquivos, alterado pela última vez em 19 de março de 2026. O Jarvis no Joplin oferece chat sobre suas notas.',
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
          '[Substitua o Zapier por agentes de IA locais: 5 fluxos de trabalho (2026)](/pt/power-local-llm/replace-zapier-with-local-ai-agents) — substituição vizinha na pilha de produtividade para reduzir dependências de SaaS.',
          '[Khoj em 2026: o segundo cérebro de IA autogerenciado](/pt/power-local-llm/khoj-ai-second-brain-review) — um segundo cérebro de IA com licença AGPL e sincronização nativa com Obsidian e Notion, uma alternativa que vale comparar com uma configuração Logseq/Joplin.',
          '[Melhores LLMs locais em 2026](/pt/local-llms/best-local-llms-2026) — guia dos modelos por trás da IA do Joplin, do Jarvis e dos plugins do Logseq.',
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
      dateModified: '2026-12-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
},
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-de.webp',
    title: 'Logseq und Joplin mit lokalen LLMs: Intelligente Notizen ohne Cloud-Synchronisierung (2026)',
    seoTitle: 'Logseq vs Joplin: Lokales LLM mit Ollama nutzen (2026)',
    intro: '[Logseq](https://logseq.com) und [Joplin](https://joplinapp.org) sind quelloffene Notiz-Apps, die beide mit einem lokalen Modell in [Ollama](https://ollama.com) arbeiten können, aber nicht im gleichen Umfang. Joplin hat seit Version 3.7 einen eingebauten KI-Chat und eine semantische Suche auf dem Gerät (Beta, Desktop) und dazu das gepflegte Plugin Jarvis. Bei Logseq haben wir in der Dokumentation keinen eingebauten KI-Chat gefunden: Die Datenbankversion bietet einen MCP-Server, die Chat-Plugins sind für Dateigraphen gebaut und wurden länger nicht aktualisiert. Dieser Leitfaden vergleicht beide Apps, nennt die genauen Ollama-Einstellungen und behandelt Synchronisierung, Mobilgeräte und den Umzug von Notion.',
    metaDescription: 'Logseq vs Joplin für lokale KI: eingebaute Joplin-KI, das Jarvis-Plugin, Grenzen der Logseq-Plugins, Ollama-Einrichtung und Sync ohne Anbieter-Cloud.',
    twitterDescription: 'Logseq vs Joplin mit lokalem Modell: Joplin hat eingebaute KI und Jarvis, Logseq einen MCP-Server und ältere Plugins. Einrichtung, Sync, Mobil.',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: [
      'Rechner mit 8 GB RAM für kleine Modelle',
      'Rechner mit 16 GB RAM für Modelle der 9B-Klasse',
    ],
    audience: 'Nutzer quelloffener Notiz-Apps, datenschutzbewusste Wissensarbeiter, Fachkräfte in DACH mit DSGVO-Pflichten, Notion-Aussteiger und Tagesjournal-Schreiber, die KI nutzen wollen, ohne Notizen an einen Cloud-Anbieter zu senden.',
    readTime: '13 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin lokales LLM Plugin',
    targetKeywords: [
      'logseq vs joplin',
      'joplin vs logseq',
      'logseq ollama',
      'joplin lokale ki',
      'joplin jarvis plugin',
      'joplin ki chat',
      'logseq ki plugin',
      'notion ai alternative dsgvo',
    ],
    leadAnswerBlock: '**Für lokale KI ist Joplin die klarere Wahl: Es hat einen eingebauten KI-Chat (Beta, Desktop) und das gepflegte Plugin Jarvis, beide mit Ollama nutzbar.** Wählen Sie Logseq zum Gliedern und fürs Tagesjournal; dessen Plugin logseq-copilot hat seit dem 10. Januar 2025 kein Update.',
    quickAnswerTop: {
      de: {
        question: 'Logseq oder Joplin für ein privates lokales LLM?',
        answer: 'Joplin, wenn KI am wichtigsten ist: Der eingebaute KI-Chat (Beta, Desktop) akzeptiert einen Ollama-Server, und Jarvis ergänzt den Chat über Ihre Notizsammlung. Logseq passt zum Gliedern und Journal führen; an KI gibt es den MCP-Server der Datenbankversion und Community-Plugins für Dateigraphen.',
        bullets: [
          'Eingebaute Joplin-KI: Chat zur offenen Notiz, semantische Suche auf dem Gerät, bis zur Aktivierung ausgeschaltet.',
          'Jarvis 0.15.0 (13. Dezember 2026): Chat mit Ihren Notizen über Ollama.',
          'Logseq: logseq-copilot ohne Update seit dem 10. Januar 2025.',
          'Ollama-Adresse: http://localhost:11434/v1.',
          'Chat-Modelle: qwen3.5:4b bei 8 GB RAM, qwen3.5:9b oder gemma4:e4b bei 16 GB.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Auf einen Blick',
        anchor: '#quick-facts',
      },
      {
        label: 'Logseq vs Joplin ohne KI',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: 'Welche App wählen?',
        anchor: '#which-tool',
      },
      {
        label: 'KI-Vergleichstabelle',
        anchor: '#comparison-table',
      },
      {
        label: 'KI-Optionen in Logseq',
        anchor: '#logseq-ai',
      },
      {
        label: 'Joplin-KI: eingebaut und Jarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'Datenschutz im Vergleich zu Notion AI',
        anchor: '#vs-notion',
      },
      {
        label: 'Synchronisierung',
        anchor: '#sync',
      },
      {
        label: 'Mobilgeräte',
        anchor: '#mobile',
      },
      {
        label: 'DSGVO und Speicherort',
        anchor: '#gdpr',
      },
      {
        label: 'Umzug von Notion',
        anchor: '#notion-migration',
      },
      {
        label: 'Beispiel-Workflows',
        anchor: '#workflows',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Lektüre',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Für KI ist Joplin die klarere Wahl.** Version 3.7 brachte einen eingebauten KI-Chat und semantische Suche auf dem Gerät (Beta, Desktop); Jarvis ergänzt den Chat über die Notizsammlung.',
          '**Logseq ist die Wahl für Gliederungen und das Tagesjournal.** Die Datenbankversion (Beta) hat einen MCP-Server für externe KI-Werkzeuge; Chat-Plugins wie logseq-copilot arbeiten mit Dateigraphen.',
          '**Beide Apps sind Open Source unter AGPL-3.0.** Joplin Server hat eine eigene Lizenz für die private Nutzung, Organisationen benötigen die kostenpflichtige Business-Ausgabe.',
          '**Lokal bleibt der KI-Schritt nur, wenn die App auf Ollama zeigt** und nicht auf ein Cloud-Modell. Jarvis verwendet ab Werk ein Cloud-Chatmodell.',
          '**Mobil gibt es Unterschiede.** Joplin für Android kann Plugins installieren, Joplin für iOS bietet nur empfohlene Plugins, und die eingebaute KI läuft nur am Desktop.',
          '**Synchronisierung ist von der KI getrennt.** Joplin synchronisiert über Joplin Cloud, WebDAV, Nextcloud, S3, Dropbox, OneDrive oder einen Ordner; die Ende-zu-Ende-Verschlüsselung schalten Sie selbst ein.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**logseq-copilot hat seit dem 10. Januar 2025 kein Update erhalten.** Das Plugin wird möglicherweise nicht mehr gepflegt. Prüfen Sie, ob es mit Ihrer Logseq-Version funktioniert, bevor Sie darauf bauen.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Auf einen Blick',
        items: [
          '**Versionen, geprüft am 19. Dezember 2026:** Logseq 2.0.4 Beta (4. Dezember; Repository am 18. Dezember aktualisiert); Joplin 3.7.24 stabil (19. November; Vorabversion 3.8.6 vom 18. Dezember).',
          '**Plugins:** Jarvis 0.15.0 (13. Dezember 2026, AGPL-3.0); logseq-copilot 0.7.5 (letzte Änderung 10. Januar 2025, MIT laut package.json).',
          '**Modell-Laufzeit:** Ollama (MIT, 0.40.24 vom 17. Dezember 2026) oder ein anderer OpenAI-kompatibler Server wie [LM Studio](https://lmstudio.ai).',
          '**Chat-Modelle:** qwen3.5:4b (rund 3,3 GB) bei 8 GB RAM; qwen3.5:9b oder gemma4:e4b (ab rund 6,6 GB) bei 16 GB.',
          '**Embedding-Modelle:** nomic-embed-text oder mxbai-embed-large für Jarvis. Die eingebaute semantische Suche von Joplin lädt ein eigenes Modell von rund 140 MB.',
          '**Lizenzen:** Die Apps Logseq und Joplin AGPL-3.0; Jarvis AGPL-3.0; Ollama MIT.',
          '**Kostenpflichtige Synchronisierung:** Logseq Sync für Datenbankgraphen setzt einen Open-Collective-Beitrag von 5 $ (Backer) oder 15 $ (Sponsor) pro Monat voraus. Joplin Cloud beginnt bei 2,99 € pro Monat (geprüft am 19. Dezember 2026).',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'Logseq vs Joplin: Die Unterschiede ohne KI',
        content: '**Logseq ist ein Outliner: Jede Zeile ist ein Block, den Sie verlinken und referenzieren können. Joplin ist eine Notizbuch-App: Jede Notiz ist ein Markdown-Dokument in Notizbüchern, mit Tags.** Logseq 2.0 ist auf Datenbankgraphen umgestiegen, die die Entwickler als Beta bezeichnen und bei denen sie vor Datenverlust warnen; legen Sie also Sicherungen an. Die Version mit Markdown-Dateien läuft separat als [Logseq OG](https://github.com/logseq/og) weiter.',
        columns: ['Merkmal', 'Logseq', 'Joplin'],
        rows: [
          {
            Merkmal: 'Notizmodell',
            Logseq: 'Gliederung aus verlinkten Blöcken',
            Joplin: 'Dokumente in Notizbüchern, Tags',
          },
          {
            Merkmal: 'Speicherung',
            Logseq: 'Datenbank (2.0); Markdown in Logseq OG',
            Joplin: 'Lokale Datenbank; Export Markdown/JEX',
          },
          {
            Merkmal: 'Links und Graph',
            Logseq: 'Backlinks und Graph eingebaut',
            Joplin: 'Notizlinks; Graph über Plugins',
          },
          {
            Merkmal: 'Mobil',
            Logseq: 'Apps für iOS und Android',
            Joplin: 'Apps für iOS und Android',
          },
          {
            Merkmal: 'Offizieller Sync',
            Logseq: 'Logseq Sync (kostenpflichtig)',
            Joplin: 'Joplin Cloud (kostenpflichtig)',
          },
          {
            Merkmal: 'Anderer Sync',
            Logseq: 'OG-Dateien: Git, Syncthing',
            Joplin: 'WebDAV, Nextcloud, S3 u. a.',
          },
          {
            Merkmal: 'Lizenz',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0 (Server abweichend)',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq oder Joplin: Welches Tool sollten Sie wählen?',
        content: '**Wählen Sie Joplin, wenn KI mit wenig Einrichtung funktionieren soll und Sie längere Notizen schreiben. Wählen Sie Logseq, wenn Sie in Gliederungen denken und ein Tagesjournal führen.** Die wichtigste Veränderung betrifft die KI: Joplin liefert inzwischen eigene Funktionen, Logseq setzt auf MCP oder Community-Plugins.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin eignet sich für lokale KI über dokumentartige Notizen; Logseq eignet sich für Gliederungen und Journal, mit eingeschränkteren KI-Optionen.',
          },
          {
            type: 'plain-terms',
            text: 'Beide Apps speichern Notizen auf Ihrem Rechner und können mit einem Modell sprechen, das ebenfalls auf Ihrem Rechner läuft. Joplin hat die KI-Funktionen eingebaut. Logseq braucht eine Erweiterung oder ein externes KI-Werkzeug; rechnen Sie mit mehr Einrichtung und prüfen Sie, ob die Erweiterung noch gepflegt wird.',
          },
        ],
        decisionBlock: {
          title: 'Entscheidung: Logseq oder Joplin?',
          localIf: [
            'Chat zu einer Notiz ohne Plugin → eingebaute Joplin-KI',
            'Fragen über viele Notizen hinweg → Joplin mit Jarvis',
            'Lange Notizen und Ende-zu-Ende-verschlüsselter Sync → Joplin',
            'Tagesjournal in Blöcken → Logseq',
            'Ein MCP-Client soll einen Datenbankgraphen lesen → Logseq mit MCP-Server',
            'Reine Markdown-Dateien auf der Festplatte → Logseq OG',
          ],
          cloudIf: [
            'KI auf dem iPhone nötig → keines der beiden Setups deckt das gut ab; erst testen',
            'Gleichzeitiges Bearbeiten einer Notiz nötig → ein kollaborativer Editor',
            'Stärkste Modelle nötig → ein Cloud-Dienst liefert meist mehr als ein kleines lokales Modell',
          ],
          quick: [
            'KI zuerst: Joplin',
            'Outliner und Journal zuerst: Logseq',
            'Beides: Journal in Logseq, Referenznotizen in Joplin',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Beides parallel ist möglich: im Logseq-Journal erfassen und Dauerhaftes nach Joplin übertragen. Eine gemeinsame Datenbank gibt es nicht, legen Sie also je Notizart fest, welche App das Original führt.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Vergleichstabelle: KI und Synchronisierung',
        content: '**Vergleichen Sie vier Dinge: eingebaute KI, Plugin-Optionen, Synchronisierung und Mobilgeräte.** Obsidian ist zur Einordnung enthalten; der Obsidian-Leitfaden ist am Ende verlinkt.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin hat eingebaute KI plus Jarvis; Logseq hat MCP plus Community-Plugins; Obsidian bietet von den dreien die größte Auswahl an KI-Plugins.',
          },
        ],
        columns: ['Tool', 'KI-Optionen', 'Sync (ohne Anbieter-Cloud)', 'Mobil', 'Optimal für'],
        rows: [
          {
            Tool: '[Logseq](https://logseq.com)',
            'KI-Optionen': 'MCP-Server (Datenbankversion); Community-Plugins (Dateigraphen)',
            'Sync (ohne Anbieter-Cloud)': 'OG: Git, Syncthing, iCloud. Datenbank: eigener Sync-Server',
            Mobil: 'Apps vorhanden; KI-Plugins nicht dokumentiert',
            'Optimal für': 'Outliner und Tagesjournal',
          },
          {
            Tool: '[Joplin](https://joplinapp.org)',
            'KI-Optionen': 'Eingebauter KI-Chat und Suche (Beta, Desktop); Jarvis',
            'Sync (ohne Anbieter-Cloud)': 'WebDAV, Nextcloud, S3, Joplin Server, Ordner',
            Mobil: 'Plugins unter Android; unter iOS nur empfohlene',
            'Optimal für': 'Markdown-Notizbücher und lokale KI',
          },
          {
            Tool: '[Obsidian](https://obsidian.md) (Referenz)',
            'KI-Optionen': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot',
            'Sync (ohne Anbieter-Cloud)': 'Git, Syncthing, iCloud Drive',
            Mobil: 'Mobile App mit den meisten Plugins; LAN-Zugriff auf Ollama nötig',
            'Optimal für': 'Nutzer, die viele Plugins wollen',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Lokale KI in Logseq und Joplin: eingebaute KI und Jarvis gegenüber MCP-Server und Plugins.',
        callouts: [
          {
            type: 'tip',
            text: 'Prüfen Sie die Mobilfunktionen auf Ihrem eigenen Telefon. Plugin-Unterstützung ist unter Android und iOS nicht gleich.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Logseq-KI-Plugin mit Ollama einrichten (und MCP)',
        content: '**Logseq hat zwei Wege zu lokaler KI: den MCP-Server der Datenbankversion und Community-Plugins für Dateigraphen.** Einen eingebauten KI-Chat oder eine semantische Suche haben wir in der Logseq-Dokumentation nicht gefunden. Die neuere Datenbankversion ist noch Beta. Mit Logseq OG und dem unten genannten Plugin für semantische Suche kann Ihr Markdown-Graph als lokale Wissensdatenbank dienen.',
        items: [
          '**MCP-Server (Datenbankversion):** unter Settings > AI > MCP Server aktivieren. Er lauscht auf `http://127.0.0.1:12315/mcp`; die Dokumentation nennt LM Studio als einen Client, so kann ein lokales Modell dort mit Ihrem Graphen arbeiten. Erstellen Sie dort ein Autorisierungs-Token, starten Sie den Server und übergeben Sie das Token an Ihren Client als `Authorization: Bearer <token>`.',
          '**logseq-copilot (Dateigraphen):** ein Chat-Plugin von jarodise ohne Update seit dem 10. Januar 2025. Es ist nicht als datenbankfähig markiert, verwenden Sie es daher mit Logseq OG.',
          '**Einrichtung:** „Logseq Copilot" aus dem Marketplace installieren, API Endpoint auf `http://localhost:11434/v1` setzen, einen beliebigen nicht leeren API Key und den Modellnamen (z. B. `qwen3.5:4b`) eintragen, dann Verify Connection ausführen.',
          '**Nutzung:** `/copilot` auf einem Block ausführen oder Ctrl+Shift+H drücken. Drei eigene Prompts liegen auf `/copilot1` bis `/copilot3`. Die Antwort wird als Unterblock eingefügt. Besteht der Block nur aus einem `[[Seitenlink]]`, sendet das Plugin den Inhalt dieser Seite.',
          '**Semantische Suche (Dateigraphen):** [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search) nutzt lokale Ollama-Embeddings. Letzte Änderung am 19. März 2026, also vor mehr als drei Monaten.',
          '**Weitere Plugins:** ollama-logseq ergänzt den Befehl `/ollama` (letzte Änderung 3. Februar 2025). Prüfen Sie den Endpunkt jedes Plugins: Manche RAG-Plugins senden Embeddings an einen Cloud-Dienst.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sichern Sie Ihren Graphen vor der Installation und prüfen Sie das Datum der letzten Version. Die meisten hier genannten Logseq-KI-Plugins wurden seit mehr als drei Monaten nicht geändert.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Joplin-KI mit Ollama: eingebaut und Jarvis-Plugin',
        content: '**Beginnen Sie mit den eigenen KI-Funktionen von Joplin für einzelne Notizen und ergänzen Sie Jarvis, wenn Antworten aus vielen Notizen kommen sollen.** Die eingebauten Funktionen sind Beta, nur am Desktop und bis zur Aktivierung ausgeschaltet.',
        items: [
          '**Eingebauter [KI-Chat](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md):** Settings → AI → Enable AI features, einen OpenAI-kompatiblen Anbieter wählen, für Ollama `http://localhost:11434/v1` eintragen, dann Test AI configuration. Adressen im privaten Netz brauchen keinen API-Schlüssel; `.local`-Namen zählen als extern, und externe Anbieter haben einen eigenen Schalter, der ausgeschaltet ist.',
          '**KI-Chat-Fenster:** Cmd+Shift+I unter macOS, sonst Ctrl+Alt+I. Es arbeitet nur mit der offenen Notiz oder einer Auswahl, benötigt den Markdown-Editor und behält den Verlauf nach einem Neustart nicht.',
          '**Eingebaute semantische Suche:** läuft auf Ihrem Gerät mit einem Modell von rund 140 MB. Der Index wird nicht synchronisiert; verarbeitet werden etwa 100 Notizen in 5 Minuten, 10.000 Notizen dauern also rund 8 Stunden. Nicht auf Intel-Macs, Mobilgeräten oder in der Kommandozeilen-App.',
          '**MCP-Server:** ab Werk aus, alle Werkzeuge deaktiviert, bis Sie sie freigeben.',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0** von Alon Bukai (13. Dezember 2026): Chat zu einer Notiz oder zur Sammlung („Chat with your notes"), verwandte Notizen, Recherche, Auswahl bearbeiten und Autovervollständigung. Notizen mit dem Tag `jarvis-exclude` bleiben außen vor. Installation über Tools → Options → Plugins (unter macOS in den Joplin-Einstellungen): nach Jarvis suchen, Install klicken und Joplin neu starten. Der Notizen-Chat liegt unter Tools → Jarvis → Chat with your notes.',
          '**Jarvis-Chat mit Ollama:** Chat: Model auf „(online) OpenAI or compatible: custom model" setzen, beliebigen API-Schlüssel und Modell-ID eintragen, als eigenen Chat-Endpunkt `http://127.0.0.1:11434/v1/chat/completions` angeben, als Konversationsmodell markieren und das Timeout auf 600 setzen.',
          '**Jarvis-Embeddings mit Ollama:** Notes: Semantic similarity model auf „(offline) Ollama" setzen, Modell-ID `nomic-embed-text`, Endpunkt `http://127.0.0.1:11434/api/embed`. OLLAMA_MAX_LOADED_MODELS größer als 1 halten, damit beide Modelle geladen bleiben.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis startet mit einem Cloud-Chatmodell. Ändern Sie die Modelleinstellung, bevor Sie private Notizen damit nutzen. Am Desktop liegen die Embeddings in einer lokalen Datenbank; mobil müssen sie in den Notiz-Eigenschaften gespeichert werden, was die Datenbank um rund 10 % vergrößert und die Synchronisierung verlängert.',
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
          '**Architektur Logseq OG + logseq-copilot:** Logseq läuft als lokale App, das Plugin sendet Prompts an Ihr lokales Ollama, kein Notizinhalt erreicht einen Dritten, sofern Sie nicht ausdrücklich einen Cloud-Anbieter im Plugin konfigurieren.',
          '**Joplin + Jarvis-Architektur:** Joplin läuft als lokale App, Jarvis sendet Prompts an Ihr lokales Ollama, die Embedding-Generierung läuft lokal, kein Notizinhalt erreicht einen Dritten, sofern Sie nicht ausdrücklich einen Cloud-Anbieter in Jarvis konfigurieren.',
          '**Datenresidenz:** Mit Logseq oder Joplin + Ollama verarbeitet der KI-Schritt die Notizinhalte auf Ihrem Rechner; von Ihnen aktivierte Sync-Dienste erhalten weiterhin Kopien.',
          '**Audit-Spur:** Beobachten Sie nach der Einrichtung den Netzwerkverkehr (Wireshark, Little Snitch usw.) und prüfen Sie, dass keine Anfrage Notizinhalte an einen Cloud-Dienst trägt. Anderer Verkehr, etwa Update-Prüfungen oder die Standortabfrage von Joplin, kann weiterhin auftreten.',
          '**Unterauftragsverarbeiter-Risiko:** Notion AI stützt sich auf die Modellanbieter, die auf der Subprozessor-Seite von Notion aufgeführt sind; jeder von ihnen ist eine weitere Partei, die geprüft werden muss. Logseq und Joplin + Ollama haben keine Unterauftragsverarbeiter für die KI-Schicht.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Mit Ollama auf localhost bleibt der KI-Schritt lokal; Notion AI nutzt die Cloud.',
        callouts: [
          {
            type: 'tip',
            text: 'Der klarste Test für „ist meine Notiz-App privat?" ist, das Netzwerk zu trennen und die KI-Funktionen auszuprobieren. Logseq OG + logseq-copilot + Ollama: Die KI-Anfrage braucht kein Internet. Joplin mit eingebauter KI oder Jarvis + Ollama: ebenso, sobald die Modelle geladen sind. Notion AI: funktioniert ohne Verbindung nicht.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Synchronisierung ohne Anbieter-Cloud',
        content: '**Beide Apps können synchronisieren, ohne dass der App-Anbieter lesbare Notizen erhält, die Möglichkeiten unterscheiden sich aber.** Bei Logseq hängen sie davon ab, ob Sie einen Datenbank- oder einen Dateigraphen nutzen.',
        items: [
          '**Logseq OG (Dateigraphen):** den Ordner mit Markdown-Dateien über Git, [Syncthing](https://syncthing.net) oder iCloud Drive abgleichen. Syncthing verbindet Ihre Geräte direkt. Logseq OG hat außerdem eine eingebaute Git-Auto-Commit-Einstellung, die in festen Abständen committet; das Pushen auf ein Remote richten Sie selbst ein.',
          '**Logseq Sync (Datenbankgraphen):** kostenpflichtig für Open-Collective-Backer (5 $ pro Monat) und -Sponsoren (15 $ pro Monat), geschützt durch ein Verschlüsselungspasswort. Laut Dokumentation auch selbst zu hosten.',
          '**Joplin-Ziele:** Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive oder ein Ordner im Dateisystem.',
          '**Preise Joplin Cloud (geprüft am 19. Dezember 2026):** Basic 2,99 € pro Monat (2 GB), Pro 5,99 € (30 GB), Pro 100 GB 9,99 €, Teams 7,99 € pro Nutzer ab zwei Nutzern. Jährliche Zahlung ist günstiger.',
          '**Joplin Server:** unter der Joplin Server Personal Use License selbst hosten. Organisationen benötigen Joplin Server Business, je nach Teamgröße 2,50 bis 3,33 € pro Nutzer und Monat bei jährlicher Abrechnung.',
          '**Verschlüsselung:** Die Ende-zu-Ende-Verschlüsselung ist in Joplin nicht ab Werk aktiv. Schalten Sie sie vor dem ersten Abgleich mit einem Fremddienst ein.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Synchronisierung ist keine Sicherung. Legen Sie einen separaten Export an (bei Joplin eine JEX-Datei), damit ein fehlerhafter Abgleich nicht Ihre einzige Kopie trifft.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Mobilgeräte: Was funktioniert und was nicht',
        content: '**KI auf dem Telefon ist eingeschränkt.** Die eingebaute Joplin-KI läuft nur am Desktop, und die Plugin-Unterstützung unterscheidet sich zwischen Android und iOS.',
        items: [
          '**Joplin unter Android:** Plugins lassen sich installieren, auch aus einer Datei. Jarvis führt Mobilgeräte als unterstützt auf und benötigt Joplin 3.3 oder neuer.',
          '**Joplin unter iOS:** Angeboten werden nur als empfohlen markierte Plugins. Jarvis ist nicht so markiert, rechnen Sie also damit, es nicht zu finden.',
          '**Jarvis auf dem Telefon:** Das Modell muss irgendwo laufen. Für Ollama auf Ihrem Rechner braucht das Telefon Netzwerkzugriff darauf, und die Notiz-Datenbank muss die Notiz-Eigenschaften nutzen.',
          '**Logseq mobil:** Es gibt Apps für iOS und Android, wir haben aber keine Dokumentation gefunden, dass die genannten KI-Plugins darauf laufen. Planen Sie KI am Desktop ein.',
          '**Einfaches Muster:** am Telefon erfassen, am Desktop verarbeiten.',
          '**Wenn mobile KI unverzichtbar ist:** [Obsidian Mobile](https://obsidian.md) mit Ollama im eigenen Netz als Alternative testen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Machen Sie Ollama nicht im offenen Internet erreichbar, um es vom Telefon aus zu nutzen. Verwenden Sie Ihr Heimnetz oder ein privates VPN wie Tailscale.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'DSGVO und EU-Datenresidenz',
        content:
          '**Für Nutzer in der EU und im DACH-Raum lässt sich Logseq oder Joplin mit Ollama unter der DSGVO leichter bewerten als Notion AI.** Läuft das Modell auf dem Rechner des Verantwortlichen, kommt durch den KI-Schritt kein Auftragsverarbeiter und keine internationale Übermittlung hinzu. Sync-Dienste, Cloud-Modelle und Plugins mit externen Aufrufen müssen gesondert geprüft werden. Dies ist keine Rechtsberatung.',
        items: [
          '**Artikel 28 (Auftragsverarbeitungsverträge):** Bei Notion AI handelt Notion als Auftragsverarbeiter auf Grundlage seines Data Processing Addendum und setzt für KI Unterauftragsverarbeiter ein, sodass der AVV und dessen Unterauftragsverarbeiter-Liste geprüft werden müssen. Bei Logseq / Joplin + Ollama gibt es keinen Drittauftragsverarbeiter — nur den Verantwortlichen, der lokale Software ausführt.',
          '**Artikel 44 (Internationale Übermittlungen):** Je nachdem, welche Anbieter Notion für eine Anfrage einsetzt, kann Notion AI Übermittlungen außerhalb der EU umfassen, die Standardvertragsklauseln und eine Transfer-Bewertung erfordern — prüfen Sie den AVV und die Subprozessor-Liste von Notion. Lokale Ollama-Verarbeitung vermeidet die Übermittlung für den KI-Schritt.',
          '**BSI IT-Grundschutz (DACH):** Prüfen Sie, welche Bausteine für Ihre Cloud-Nutzung und Ihre lokalen Systeme gelten.',
          '**Recht auf Löschung (Artikel 17):** Bei Notion AI können gelöschte Inhalte für einen Aufbewahrungszeitraum bei KI-Anbietern verbleiben (laut Notion bis zu 30 Tage in Nicht-Enterprise-Tarifen). Bei lokalem Ollama ist Löschung eine Löschung auf Ihrem eigenen Dateisystem, einschließlich aller Backups und Sync-Kopien, die Sie kontrollieren.',
          '**Auditierbarkeit:** Lokale Stacks lassen sich selbst prüfen. Zeichnen Sie einmal den Netzverkehr auf, prüfen Sie, dass keine Anfrage Notizinhalte an einen Cloud-Dienst sendet, und dokumentieren Sie das Ergebnis. Bei Cloud-KI-Diensten sind Sie auf die SOC-2- oder ISO-27001-Berichte des Anbieters angewiesen.',
          '**Hosting in der EU (wenn die Synchronisierung einen Server braucht):** Ein selbstgehosteter Joplin Server kann auf EU-Infrastruktur laufen (etwa Hetzner, OVH oder IONOS). Prüfen Sie bei jedem gehosteten Sync-Dienst, auch Joplin Cloud und Logseq Sync, wo er Daten speichert, bevor Sie sich darauf verlassen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Eine lokale Einrichtung kann die Beschreibung der Datenflüsse verkürzen; Sync- und Cloud-Dienste müssen trotzdem geprüft werden.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migration von Notion AI zu Logseq oder Joplin',
        content:
          '**Notion bietet einen nativen Markdown-Export, den Logseq und Joplin importieren können; wie viel Struktur erhalten bleibt, hängt von Ihren Seiten ab, testen Sie daher zuerst eine Stichprobe.** Die Migration ist ein einmaliger Export und Import, kein laufender Abgleich. Sobald Sie Notion AI nicht mehr nutzen, gehen von diesen Funktionen keine neuen Anfragen aus.',
        numberedItems: [
          '**Aus Notion exportieren:** Settings → Workspace → General → „Export all workspace content" → „Markdown & CSV" wählen → ZIP herunterladen. Der Export enthält eine .md-Datei je Seite und Ordner für Unterseiten.',
          '**Entpacken und aufräumen:** Notions Export verwendet lange Seiten-ID-Suffixe in Dateinamen (z. B. `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Führen Sie ein schnelles Umbenennungs-Skript aus, um die IDs zu entfernen, falls Dateinamen für Ihr neues Tool wichtig sind.',
          '**Import in Logseq:** In Logseq OG die entpackten Notion-Dateien in den Ordner `pages/` des Graphen kopieren; in der Datenbankversion den Markdown-Graph-Importer verwenden. Verschachtelte Listen nach dem Import prüfen.',
          '**Import in Joplin:** File → Import → „MD - Markdown (directory)" → den entpackten Notion-Ordner wählen. Joplin erstellt je .md-Datei eine Notiz in einer Notizbuchstruktur. Prüfen Sie Toggle-Listen und verschachtelte Blöcke, sie können anders aussehen als in Notion.',
          '**Migration verifizieren:** 10–20 Seiten stichprobenartig prüfen — bestätigen, dass Inhalt, Links und Tags überlebt haben. Wenn Sie Notion-Datenbanken intensiv genutzt haben, ist der CSV-Export separat; sowohl Logseq als auch Joplin behandeln ihn als flache Datei statt als strukturierte Datenbank, also planen Sie für etwas manuelle Restrukturierung ein.',
          '**Notion AI beenden:** Die KI-Funktionen im Workspace abschalten und den Tarif prüfen, falls Sie dafür zahlen. Die KI-Arbeit findet danach in der neuen App statt.',
          '**Datenschutz prüfen:** Nach dem Modell-Download das Netzwerk trennen → KI-Funktionen in der neuen App ausführen → prüfen, ob sie arbeiten.',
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
        title: 'Beispiel-Workflows: Journal, Besprechungen, Recherche',
        content: '**Drei Abläufe, die zu dem passen, was die Apps heute können.** Zwei mit Joplin, einer mit Logseq.',
        items: [
          '**Besprechungsnotizen (Joplin):** Stichpunkte notieren, das KI-Chat-Fenster öffnen und nach Entscheidungen und nächsten Schritten aus der offenen Notiz fragen. Zutreffendes in die Notiz übernehmen.',
          '**Recherche (Joplin mit Jarvis):** Quellen in einem Notizbuch sammeln, Jarvis den Index aufbauen lassen und mit „Chat with your notes" fragen, welche Notizen ein Thema behandeln. Zur Kontrolle die genannten Notizen öffnen.',
          '**Tagesjournal (Logseq OG):** tagsüber schreiben, dann `/copilot` auf einem Block ausführen und eine kurze Zusammenfassung verlangen. Das Plugin sendet den Blocktext; fügen Sie das Material ein oder verlinken Sie die Seite.',
          '**Wochenrückblick:** je Prompt eine Journalseite verlinken und die Zusammenfassungen selbst zusammenführen; das Plugin sammelt die vergangene Woche nicht selbst ein.',
          '**Datenbankgraph mit MCP:** einen lokalen MCP-Client wie LM Studio verbinden und ihn zum Graphen befragen. Jede Schreibaktion vor der Freigabe prüfen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Behandeln Sie Modellausgaben als Entwurf. Kleine lokale Modelle können Details übersehen oder erfinden; vergleichen Sie Zusammenfassungen mit der Notiz.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**Jarvis beim voreingestellten Cloud-Modell belassen.** Chat- und Embedding-Modell auf Ollama stellen, bevor private Notizen indexiert werden.',
          '**logseq-copilot auf einem Datenbankgraphen installieren.** Es ist nicht als datenbankfähig markiert; mit Logseq OG nutzen oder den MCP-Server verwenden.',
          '**Jarvis-Embeddings auf `/v1` richten.** Der Embedding-Endpunkt von Ollama ist `/api/embed`; der Chat nutzt `/v1/chat/completions`.',
          '**Von einem zweiten Rechner auf `localhost` zeigen.** localhost meint das Gerät, an dem Sie sitzen. Nutzen Sie die LAN-Adresse des Ollama-Rechners, und nur in einem vertrauenswürdigen Netz. Dazu setzen Sie `OLLAMA_HOST=0.0.0.0:11434` auf dem Ollama-Rechner und starten Ollama neu. Achtung: Damit ist Ollama für alle in Ihrem lokalen Netz erreichbar.',
          '**Verschlüsselung voraussetzen.** Die Ende-zu-Ende-Verschlüsselung von Joplin schalten Sie selbst ein.',
          '**Nie den Netzwerkverkehr prüfen.** Ein Firewall-Werkzeug wie Little Snitch oder Wireshark zeigt, wohin Anfragen gehen. Joplin speichert außerdem ab Werk den Standort von Notizen und kontaktiert dafür einen Geolokalisierungsdienst; schalten Sie das bei Bedarf ab.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Logseq: [Repository](https://github.com/logseq/logseq), [Datenbankversion](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [KI-Chat](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [Chat-Fenster](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [semantische Suche](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [Plugins](https://joplinapp.org/help/apps/plugins/), [Tarife](https://joplinapp.org/plans/).',
          'Jarvis: [Repository, Anleitung und Mobil-Hinweise](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [Repository](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [Modellbibliothek](https://ollama.com/library), [Releases](https://github.com/ollama/ollama/releases).',
          'Notion: [KI-Sicherheitspraktiken](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist der Hauptunterschied zwischen Logseq und Joplin?',
            a: 'Logseq ist ein Outliner mit verlinkten Blöcken und Tagesjournal. Joplin führt Markdown-Dokumente in Notizbüchern mit Tags und bietet viele Sync-Ziele. Bei der KI hat Joplin eingebaute Funktionen plus Jarvis, Logseq setzt auf MCP oder Community-Plugins.',
          },
          {
            q: 'Kann Logseq Notion für KI-Nutzer ersetzen?',
            a: 'Für Texte und Journal kann es viel abdecken, Notion-Datenbanken aber nicht eins zu eins, und die KI-Einrichtung ist aufwendiger als bei Joplin. Testen Sie vor dem Umzug mit einer Kopie Ihrer Seiten.',
          },
          {
            q: 'Unterstützt Joplin ein lokales LLM?',
            a: 'Ja. Seit Version 3.7 hat die Desktop-App einen eingebauten KI-Chat, der einen Ollama-Server akzeptiert, und das Plugin Jarvis arbeitet mit Ollama für Chat und Embeddings.',
          },
          {
            q: 'Wer synchronisiert besser ohne Anbieter-Cloud?',
            a: 'Joplin bietet mehr fertige Ziele, darunter Nextcloud, WebDAV, S3 und Joplin Server. Logseq-OG-Graphen sind Dateiordner, die Sie mit Git oder Syncthing abgleichen können.',
          },
          {
            q: 'Kann ich von Notion zu Logseq wechseln und die KI-Funktionen behalten?',
            a: 'Die Inhalte lassen sich übertragen, die Notion-KI-Funktionen nicht. Aus Notion Markdown und CSV exportieren, importieren und in der neuen App ein lokales Modell einrichten.',
          },
          {
            q: 'Funktioniert Logseq offline?',
            a: 'Die Desktop-App und ein lokales Modell funktionieren nach Installation und Modell-Download ohne Internet. Synchronisierung und Cloud-Modelle brauchen eine Verbindung.',
          },
          {
            q: 'Sind die KI-Plugins von Joplin so ausgereift wie die von Obsidian?',
            a: 'Obsidian hat mehr KI-Plugins zur Auswahl. Joplin hat weniger, aber Jarvis wird gepflegt (Version 0.15.0, 13. Dezember 2026), und Joplin liefert inzwischen eigene KI-Funktionen.',
          },
          {
            q: 'Was eignet sich besser für ein Tagesjournal mit KI?',
            a: 'Logseq hat das Journal eingebaut. Das KI-Plugin logseq-copilot hat aber seit dem 10. Januar 2025 kein Update; ist KI wichtiger als das Journal, nehmen Sie Joplin.',
          },
          {
            q: 'Kann ich dieselben Notizen auf mehreren Geräten nutzen?',
            a: 'Ja, beide Apps synchronisieren zwischen Geräten. Die KI folgt nicht überall mit: Die eingebaute Joplin-KI läuft nur am Desktop.',
          },
          {
            q: 'Funktionieren KI-Plugins auf Joplin oder Logseq mobil?',
            a: 'Joplin unter Android kann Plugins installieren, iOS bietet nur empfohlene an. Für die Logseq-KI-Plugins haben wir keine Dokumentation zur mobilen Nutzung gefunden.',
          },
          {
            q: 'Ist ein lokales Setup sicherer als Notion AI?',
            a: 'Es nimmt den Modellanbieter aus dem Weg: Mit Ollama wird der Notiztext auf Ihrem Rechner verarbeitet. Notion AI sendet Inhalte unter den Notion-Bedingungen an Modellanbieter. Gerätesicherheit und Sync-Einstellungen bleiben wichtig.',
          },
          {
            q: 'Unterstützt Logseq RAG über den gesamten Graphen?',
            a: 'Als eingebaute Funktion haben wir das nicht gefunden. Für Dateigraphen gibt es ein Community-Plugin zur semantischen Suche, letzte Änderung am 19. März 2026. Jarvis in Joplin bietet Chat über Ihre Notizsammlung.',
          },
          {
            q: 'Muss ich bei Logseq oder Joplin mit lokaler KI die DSGVO beachten?',
            a: 'Ja. Läuft das Modell auf dem Rechner des Verantwortlichen, kommt für den KI-Schritt kein Auftragsverarbeiter und keine Drittlandübermittlung hinzu. Sync-Dienste, Cloud-Modelle und Plugins mit externen Aufrufen müssen Sie gesondert prüfen, ebenso gegebenenfalls eine Datenschutz-Folgenabschätzung. Das ist keine Rechtsberatung.',
          },
          {
            q: 'Sind Logseq und Joplin für den Mittelstand geeignet?',
            a: 'Sie können passen, etwa wenn Notizen auf eigenen Geräten bleiben sollen. Prüfen Sie vorher die Lizenzen (für Joplin Server benötigen Organisationen die Business-Ausgabe), den Speicherort beim Sync, die Sicherung und wer die Plugins pflegt. Die Logseq-Datenbankversion ist noch Beta.',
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
          '[Zapier durch lokale KI-Agenten ersetzen: 5 Workflows (2026)](/de/power-local-llm/replace-zapier-with-local-ai-agents) — angrenzender Ersatz im Produktivitäts-Stack für Leser, die SaaS-Abhängigkeiten abbauen.',
          '[Khoj Test 2026: Selbst gehostetes KI-Zweitgehirn](/de/power-local-llm/khoj-ai-second-brain-review) — ein AGPL-lizenziertes KI-Zweitgehirn mit nativer Obsidian- und Notion-Synchronisierung, eine Alternative, die sich mit einem Logseq/Joplin-Setup zu vergleichen lohnt.',
          '[Beste lokale LLMs in 2026](/de/local-llms/best-local-llms-2026) — Modellübersicht für die Modelle hinter der Joplin-KI, Jarvis und den Logseq-Plugins.',
          '[Lokale-LLM-Software-Verzeichnis 2026](/de/directory) — Verzeichnis-Einträge für Logseq, Joplin, Ollama, logseq-copilot und Jarvis mit Lizenzen und Links.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-fr.webp',
    title: 'Logseq et Joplin avec LLM locaux : notes intelligentes sans synchronisation cloud (2026)',
    seoTitle: 'Logseq vs Joplin : un LLM local avec Ollama (2026)',
    intro: '[Logseq](https://logseq.com) et [Joplin](https://joplinapp.org) sont des applications de notes open source qui peuvent toutes deux travailler avec un modèle local dans [Ollama](https://ollama.com), mais pas au même degré. Depuis la version 3.7, Joplin intègre un chat IA et une recherche sémantique sur l\'appareil (bêta, ordinateur), en plus du plugin maintenu Jarvis. Nous n\'avons pas trouvé de chat IA intégré dans la documentation de Logseq : sa version à base de données propose un serveur MCP, et ses plugins de chat visent les graphes en fichiers et n\'ont pas été mis à jour récemment. Ce guide compare les deux, donne les réglages Ollama et traite la synchronisation, le mobile et le départ de Notion.',
    metaDescription: 'Logseq vs Joplin pour l\'IA locale : IA intégrée de Joplin, plugin Jarvis, limites des plugins Logseq, réglages Ollama et sync sans cloud éditeur.',
    twitterDescription: 'Logseq vs Joplin avec un modèle local : Joplin a une IA intégrée et Jarvis, Logseq un serveur MCP et des plugins anciens. Réglages, sync, mobile.',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: [
      'Ordinateur avec 8 Go de RAM pour les petits modèles',
      'Ordinateur avec 16 Go de RAM pour les modèles de classe 9B',
    ],
    audience: 'Utilisateurs de notes open source, travailleurs du savoir attachés à la vie privée, professionnels soumis au RGPD, anciens utilisateurs de Notion AI et adeptes du journal qui veulent l\'IA sans envoyer leurs notes à un fournisseur cloud.',
    readTime: '13 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin LLM local plugin',
    targetKeywords: [
      'logseq vs joplin',
      'joplin vs logseq',
      'logseq ollama',
      'joplin ia locale',
      'joplin jarvis plugin',
      'joplin chat ia',
      'logseq plugin ia',
      'alternative notion ai rgpd',
    ],
    leadAnswerBlock: '**Pour l\'IA locale, Joplin est le choix le plus net : chat IA intégré (bêta, ordinateur) et plugin Jarvis, tous deux compatibles avec Ollama.** Choisissez Logseq pour le plan et le journal ; son plugin logseq-copilot n\'a plus de mise à jour depuis le 10 janvier 2025.',
    quickAnswerTop: {
      fr: {
        question: 'Logseq ou Joplin pour un LLM local privé ?',
        answer: 'Joplin si l\'IA prime : son chat intégré (bêta, ordinateur) accepte un serveur Ollama et Jarvis ajoute le chat sur votre collection de notes. Logseq convient au plan et au journal ; côté IA, un serveur MCP dans la version à base de données et des plugins communautaires pour les graphes en fichiers.',
        bullets: [
          'IA intégrée de Joplin : chat sur la note ouverte et recherche sémantique locale, désactivée par défaut.',
          'Jarvis 0.15.0 (13 décembre 2026) : discuter avec ses notes via Ollama.',
          'Logseq : logseq-copilot sans mise à jour depuis le 10 janvier 2025.',
          'Adresse Ollama : http://localhost:11434/v1.',
          'Modèles de chat : qwen3.5:4b avec 8 Go de RAM ; qwen3.5:9b ou gemma4:e4b avec 16 Go.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Aperçu rapide',
        anchor: '#quick-facts',
      },
      {
        label: 'Logseq vs Joplin sans IA',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: 'Lequel choisir ?',
        anchor: '#which-tool',
      },
      {
        label: 'Tableau comparatif IA',
        anchor: '#comparison-table',
      },
      {
        label: 'Options IA de Logseq',
        anchor: '#logseq-ai',
      },
      {
        label: 'IA de Joplin : intégrée et Jarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'Confidentialité face à Notion AI',
        anchor: '#vs-notion',
      },
      {
        label: 'Synchronisation',
        anchor: '#sync',
      },
      {
        label: 'Mobile',
        anchor: '#mobile',
      },
      {
        label: 'RGPD et lieu des données',
        anchor: '#gdpr',
      },
      {
        label: 'Quitter Notion',
        anchor: '#notion-migration',
      },
      {
        label: 'Exemples de workflows',
        anchor: '#workflows',
      },
      {
        label: 'Erreurs fréquentes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lectures complémentaires',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Pour l\'IA, Joplin est le choix le plus net.** La version 3.7 a ajouté un chat IA intégré et la recherche sémantique sur l\'appareil (bêta, ordinateur) ; Jarvis ajoute le chat sur la collection de notes.',
          '**Logseq est le choix pour le plan et le journal.** Sa version à base de données (bêta) offre un serveur MCP ; les plugins de chat comme logseq-copilot visent les graphes en fichiers.',
          '**Les deux applications sont open source sous AGPL-3.0.** Joplin Server a sa propre licence d\'usage personnel ; les organisations ont besoin de l\'édition Business payante.',
          '**L\'étape IA reste sur votre machine** seulement si l\'application pointe vers Ollama et non vers un modèle cloud. Jarvis utilise par défaut un modèle de chat cloud.',
          '**Le mobile diffère.** Joplin sur Android installe des plugins, sur iOS seuls les plugins recommandés sont proposés, et l\'IA intégrée est réservée à l\'ordinateur.',
          '**La synchronisation est distincte de l\'IA.** Joplin synchronise via Joplin Cloud, WebDAV, Nextcloud, S3, Dropbox, OneDrive ou un dossier ; le chiffrement de bout en bout s\'active à la main.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**logseq-copilot n\'a reçu aucune mise à jour depuis le 10 janvier 2025.** Le plugin n\'est peut-être plus maintenu. Vérifiez qu\'il fonctionne avec votre version de Logseq avant de vous y fier.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Aperçu rapide',
        items: [
          '**Versions vérifiées le 19 décembre 2026 :** Logseq 2.0.4 Beta (4 décembre ; dépôt mis à jour le 18) ; Joplin 3.7.24 stable (19 novembre ; préversion 3.8.6 du 18 décembre).',
          '**Plugins :** Jarvis 0.15.0 (13 décembre 2026, AGPL-3.0) ; logseq-copilot 0.7.5 (dernière modification le 10 janvier 2025, MIT selon son package.json).',
          '**Moteur de modèles :** Ollama (MIT, 0.40.24 du 17 décembre 2026) ou un autre serveur compatible OpenAI comme [LM Studio](https://lmstudio.ai).',
          '**Modèles de chat :** qwen3.5:4b (environ 3,3 Go) avec 8 Go de RAM ; qwen3.5:9b ou gemma4:e4b (à partir d\'environ 6,6 Go) avec 16 Go.',
          '**Modèles d\'embedding :** nomic-embed-text ou mxbai-embed-large pour Jarvis. La recherche sémantique intégrée de Joplin télécharge son propre modèle d\'environ 140 Mo.',
          '**Licences :** applications Logseq et Joplin AGPL-3.0 ; Jarvis AGPL-3.0 ; Ollama MIT.',
          '**Synchronisation payante :** Logseq Sync pour les graphes en base exige une contribution Open Collective de 5 $ (backer) ou 15 $ (sponsor) par mois. Joplin Cloud démarre à 2,99 € par mois (vérifié le 19 décembre 2026).',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'Logseq vs Joplin : les différences hors IA',
        content: '**Logseq est un éditeur de plan : chaque ligne est un bloc que l\'on peut lier et référencer. Joplin est une application de carnets : chaque note est un document Markdown, avec des étiquettes.** Logseq 2.0 est passé aux graphes en base de données, que ses développeurs qualifient de bêta avec un risque de perte de données : faites des sauvegardes. La version en fichiers Markdown continue à part sous le nom [Logseq OG](https://github.com/logseq/og).',
        columns: ['Fonction', 'Logseq', 'Joplin'],
        rows: [
          {
            Fonction: 'Modèle de notes',
            Logseq: 'Plan de blocs liés',
            Joplin: 'Documents en carnets, étiquettes',
          },
          {
            Fonction: 'Stockage',
            Logseq: 'Base (2.0) ; Markdown dans OG',
            Joplin: 'Base locale ; export Markdown/JEX',
          },
          {
            Fonction: 'Liens et graphe',
            Logseq: 'Rétroliens et graphe intégrés',
            Joplin: 'Liens entre notes ; graphe en plugin',
          },
          {
            Fonction: 'Mobile',
            Logseq: 'Applis iOS et Android',
            Joplin: 'Applis iOS et Android',
          },
          {
            Fonction: 'Sync officielle',
            Logseq: 'Logseq Sync (payant)',
            Joplin: 'Joplin Cloud (payant)',
          },
          {
            Fonction: 'Autre sync',
            Logseq: 'Fichiers OG : Git, Syncthing',
            Joplin: 'WebDAV, Nextcloud, S3, etc.',
          },
          {
            Fonction: 'Licence',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0 (Server à part)',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq ou Joplin : lequel choisir ?',
        content: '**Choisissez Joplin pour une IA qui marche avec peu de réglages et des notes longues. Choisissez Logseq si vous pensez en plans et tenez un journal.** Le principal changement concerne l\'IA : Joplin propose désormais ses propres fonctions, Logseq s\'appuie sur MCP ou des plugins communautaires.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin convient à l\'IA locale sur des notes-documents ; Logseq au plan et au journal, avec des options IA plus limitées.',
          },
          {
            type: 'plain-terms',
            text: 'Les deux gardent les notes sur votre ordinateur et peuvent parler à un modèle qui y tourne aussi. Joplin a les boutons IA intégrés. Logseq demande un module ou un outil externe : prévoyez plus de réglages et vérifiez qu\'il est encore maintenu.',
          },
        ],
        decisionBlock: {
          title: 'Décision : Logseq ou Joplin ?',
          localIf: [
            'Chat sur une note sans plugin → IA intégrée de Joplin',
            'Questions sur de nombreuses notes → Joplin avec Jarvis',
            'Notes longues et sync chiffrée de bout en bout → Joplin',
            'Journal en blocs → Logseq',
            'Faire lire un graphe en base par un client MCP → Logseq et son serveur MCP',
            'Fichiers Markdown simples sur le disque → Logseq OG',
          ],
          cloudIf: [
            'IA sur iPhone indispensable → aucune des deux ne le couvre bien ; testez avant',
            'Coédition en temps réel d\'une note → un éditeur collaboratif',
            'Modèles les plus puissants → un service cloud fait en général mieux qu\'un petit modèle local',
          ],
          quick: [
            'L\'IA d\'abord : Joplin',
            'Plan et journal d\'abord : Logseq',
            'Les deux : journal dans Logseq, notes de référence dans Joplin',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'On peut utiliser les deux : capturer dans le journal Logseq et déplacer le durable vers Joplin. Aucune base commune : décidez quelle application détient l\'original.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'Tableau comparatif IA et synchronisation',
        content: '**Comparez quatre points : IA intégrée, plugins, synchronisation et mobile.** Obsidian figure à titre de référence ; son guide est lié à la fin.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin a une IA intégrée et Jarvis ; Logseq a MCP et des plugins communautaires ; Obsidian offre le plus grand choix de plugins IA des trois.',
          },
        ],
        columns: ['Outil', 'Options IA', 'Sync (sans cloud éditeur)', 'Mobile', 'Idéal pour'],
        rows: [
          {
            Outil: '[Logseq](https://logseq.com)',
            'Options IA': 'Serveur MCP (version base) ; plugins (graphes en fichiers)',
            'Sync (sans cloud éditeur)': 'OG : Git, Syncthing, iCloud. Base : Sync auto-hébergé',
            Mobile: 'Applis ; plugins IA non documentés',
            'Idéal pour': 'Plan et journal',
          },
          {
            Outil: '[Joplin](https://joplinapp.org)',
            'Options IA': 'Chat et recherche intégrés (bêta, PC) ; Jarvis',
            'Sync (sans cloud éditeur)': 'WebDAV, Nextcloud, S3, Joplin Server, dossier',
            Mobile: 'Plugins sur Android ; iOS : recommandés seuls',
            'Idéal pour': 'Carnets Markdown et IA locale',
          },
          {
            Outil: '[Obsidian](https://obsidian.md) (référence)',
            'Options IA': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot',
            'Sync (sans cloud éditeur)': 'Git, Syncthing, iCloud Drive',
            Mobile: 'Appli avec la plupart des plugins ; accès LAN à Ollama requis',
            'Idéal pour': 'Ceux qui veulent beaucoup de plugins',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'IA locale dans Logseq et Joplin : IA intégrée et Jarvis face au serveur MCP et aux plugins.',
        callouts: [
          {
            type: 'tip',
            text: 'Vérifiez le mobile sur votre propre téléphone. La prise en charge des plugins n\'est pas la même sur Android et iOS.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Configurer un plugin IA Logseq avec Ollama (et MCP)',
        content: '**Deux voies vers l\'IA locale dans Logseq : le serveur MCP de la version à base de données et les plugins pour graphes en fichiers.** Nous n\'avons trouvé ni chat IA ni recherche sémantique intégrés dans la documentation. La version à base de données est encore en bêta. Avec Logseq OG et le plugin de recherche sémantique ci-dessous, votre graphe Markdown peut servir de base de connaissances locale.',
        items: [
          '**Serveur MCP (version base) :** activez-le dans Settings > AI > MCP Server. Il écoute sur `http://127.0.0.1:12315/mcp` et la documentation cite LM Studio comme client : un modèle local peut y travailler avec votre graphe. Créez-y un jeton d\'autorisation, démarrez le serveur et fournissez le jeton à votre client sous la forme `Authorization: Bearer <token>`.',
          '**logseq-copilot (graphes en fichiers) :** plugin de chat de jarodise sans mise à jour depuis le 10 janvier 2025. Il n\'est pas déclaré compatible avec les graphes en base : utilisez-le avec Logseq OG.',
          '**Réglage :** installez « Logseq Copilot » depuis le Marketplace, mettez API Endpoint à `http://localhost:11434/v1`, saisissez une API Key non vide et le nom du modèle (par exemple `qwen3.5:4b`), puis Verify Connection.',
          '**Usage :** lancez `/copilot` sur un bloc ou Ctrl+Shift+H. Trois prompts personnalisés sont disponibles de `/copilot1` à `/copilot3`. La réponse s\'insère en bloc enfant. Si le bloc ne contient qu\'un `[[lien de page]]`, le plugin envoie le contenu de cette page.',
          '**Recherche sémantique (graphes en fichiers) :** [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search) utilise des embeddings Ollama locaux. Dernière modification le 19 mars 2026, il y a plus de trois mois.',
          '**Autres plugins :** ollama-logseq ajoute la commande `/ollama` (dernière modification le 3 février 2025). Vérifiez la destination de chaque plugin : certains plugins RAG envoient les embeddings à un service cloud.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Avant toute installation, sauvegardez votre graphe et regardez la date de la dernière version. La plupart des plugins IA Logseq cités ici n\'ont pas changé depuis plus de trois mois.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'IA de Joplin avec Ollama : intégrée et plugin Jarvis',
        content: '**Commencez par l\'IA propre de Joplin pour une note, puis ajoutez Jarvis pour des réponses tirées de nombreuses notes.** Les fonctions intégrées sont en bêta, réservées à l\'ordinateur et désactivées par défaut.',
        items: [
          '**[Chat IA](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md) intégré :** Settings → AI → Enable AI features, choisissez un fournisseur compatible OpenAI, saisissez `http://localhost:11434/v1` pour Ollama puis Test AI configuration. Les adresses de réseau privé n\'exigent pas de clé ; les noms `.local` sont considérés comme distants, et les fournisseurs distants ont leur propre interrupteur, désactivé.',
          '**Panneau de chat :** Cmd+Shift+I sur macOS, Ctrl+Alt+I ailleurs. Il travaille sur la note ouverte ou une sélection seulement, nécessite l\'éditeur Markdown et ne conserve pas l\'historique après redémarrage.',
          '**Recherche sémantique intégrée :** sur votre appareil avec un modèle d\'environ 140 Mo. L\'index n\'est pas synchronisé et traite environ 100 notes toutes les 5 minutes, soit à peu près 8 heures pour 10 000 notes. Indisponible sur Mac Intel, mobile et application en ligne de commande.',
          '**Serveur MCP :** désactivé par défaut, avec tous les outils coupés tant que vous ne les autorisez pas.',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0** d\'Alon Bukai (13 décembre 2026) : chat sur une note ou la collection (« Chat with your notes »), notes liées, recherche, édition de sélection et autocomplétion. Les notes étiquetées `jarvis-exclude` sont ignorées. Installation via Tools → Options → Plugins (sur macOS, dans les réglages de Joplin) : cherchez Jarvis, cliquez sur Install puis redémarrez Joplin. Le chat sur vos notes se trouve dans Tools → Jarvis → Chat with your notes.',
          '**Chat Jarvis avec Ollama :** réglez Chat: Model sur « (online) OpenAI or compatible: custom model », saisissez une clé API quelconque et l\'ID du modèle, indiquez `http://127.0.0.1:11434/v1/chat/completions` comme endpoint, cochez modèle conversationnel et fixez le délai à 600.',
          '**Embeddings Jarvis avec Ollama :** réglez Notes: Semantic similarity model sur « (offline) Ollama », l\'ID `nomic-embed-text` et l\'endpoint `http://127.0.0.1:11434/api/embed`. Gardez OLLAMA_MAX_LOADED_MODELS au-dessus de 1 pour garder les deux modèles chargés.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis démarre avec un modèle de chat cloud. Changez ce réglage avant de l\'utiliser sur des notes privées. Sur ordinateur, les embeddings restent dans une base locale ; sur mobile, ils doivent être stockés dans les propriétés des notes, ce qui alourdit la base d\'environ 10 % et allonge la synchronisation.',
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
          '**Architecture Logseq OG + logseq-copilot :** Logseq s\'exécute en application locale, le plugin envoie les prompts à votre Ollama local et aucun contenu n\'atteint un tiers sauf si vous configurez un fournisseur cloud.',
          '**Architecture Joplin + Jarvis :** Joplin s\'exécute en application locale, Jarvis envoie les prompts à votre Ollama local, la génération d\'embeddings s\'exécute localement, aucun contenu de note n\'atteint un tiers sauf si vous configurez explicitement un fournisseur cloud dans Jarvis.',
          '**Résidence des données :** avec Logseq ou Joplin + Ollama, l\'étape IA traite le contenu des notes sur votre machine ; les services de synchronisation que vous activez en reçoivent toujours des copies.',
          '**Piste d\'audit :** après réglage, observez le trafic réseau (Wireshark, Little Snitch, etc.) et vérifiez qu\'aucune requête n\'emporte le contenu des notes vers un service cloud. D\'autres flux, comme les mises à jour ou la géolocalisation de Joplin, peuvent apparaître.',
          '**Risque sous-traitant :** Notion AI s\'appuie sur les fournisseurs de modèles listés sur la page des sous-traitants de Notion, chacun constituant une partie supplémentaire à examiner. Logseq et Joplin + Ollama n\'ont aucun sous-traitant pour la couche IA.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Avec Ollama sur localhost, l\'IA de Logseq ou Joplin reste locale ; Notion AI passe par le cloud.',
        callouts: [
          {
            type: 'tip',
            text: 'Le test le plus clair de « mon application est-elle privée ? » : couper le réseau et lancer l\'IA. Logseq OG + logseq-copilot + Ollama : la requête IA n\'a pas besoin d\'internet. Joplin avec son IA ou Jarvis + Ollama : de même, modèles téléchargés. Notion AI : ne fonctionne pas hors ligne.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'Synchroniser sans le cloud de l\'éditeur',
        content: '**Les deux peuvent synchroniser sans que l\'éditeur détienne vos notes lisibles, mais les options diffèrent.** Chez Logseq, elles dépendent du type de graphe.',
        items: [
          '**Logseq OG (graphes en fichiers) :** synchronisez le dossier de fichiers Markdown avec Git, [Syncthing](https://syncthing.net) ou iCloud Drive. Syncthing relie vos appareils directement. Logseq OG dispose aussi d\'un réglage intégré d\'auto-commit Git qui crée des commits à intervalle défini ; l\'envoi vers un dépôt distant reste à configurer.',
          '**Logseq Sync (graphes en base) :** fonction payante pour les backers (5 $ par mois) et sponsors (15 $ par mois) Open Collective, protégée par un mot de passe de chiffrement. La documentation indique qu\'un auto-hébergement est possible.',
          '**Cibles Joplin :** Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive ou un dossier local.',
          '**Tarifs Joplin Cloud (vérifiés le 19 décembre 2026) :** Basic 2,99 € par mois (2 Go), Pro 5,99 € (30 Go), Pro 100 Go 9,99 €, Teams 7,99 € par utilisateur à partir de deux. L\'abonnement annuel revient moins cher.',
          '**Joplin Server :** auto-hébergement sous la Joplin Server Personal Use License. Les organisations ont besoin de Joplin Server Business, de 2,50 à 3,33 € par utilisateur et par mois en facturation annuelle, selon la taille.',
          '**Chiffrement :** le chiffrement de bout en bout n\'est pas actif par défaut dans Joplin. Activez-le avant la première synchronisation avec un service tiers.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Synchroniser n\'est pas sauvegarder. Gardez un export séparé (pour Joplin, un fichier JEX) afin qu\'une mauvaise synchro ne touche pas votre seule copie.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'Mobile : ce qui marche et ce qui ne marche pas',
        content: '**L\'IA sur téléphone reste limitée.** L\'IA intégrée de Joplin est réservée à l\'ordinateur et la prise en charge des plugins diffère entre Android et iOS.',
        items: [
          '**Joplin sur Android :** les plugins s\'installent, y compris depuis un fichier. Jarvis déclare la prise en charge mobile et demande Joplin 3.3 ou plus.',
          '**Joplin sur iOS :** seuls les plugins marqués recommandés sont proposés. Jarvis ne l\'est pas : attendez-vous à ne pas le trouver.',
          '**Jarvis sur téléphone :** le modèle doit tourner quelque part. Pour utiliser Ollama sur votre ordinateur, le téléphone doit y accéder par le réseau et la base doit passer par les propriétés des notes.',
          '**Logseq mobile :** des applications iOS et Android existent, mais nous n\'avons trouvé aucune documentation indiquant que les plugins IA cités y fonctionnent. Prévoyez l\'IA sur ordinateur.',
          '**Schéma simple :** capturer sur le téléphone, traiter sur l\'ordinateur.',
          '**Si l\'IA mobile est essentielle :** testez [Obsidian Mobile](https://obsidian.md) avec Ollama sur votre réseau.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'N\'exposez pas Ollama à l\'internet public pour l\'atteindre depuis un téléphone. Utilisez votre réseau domestique ou un VPN privé comme Tailscale.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'RGPD et résidence des données UE',
        content:
          '**Pour les utilisateurs de l\'UE, Logseq ou Joplin avec Ollama peut être plus simple à évaluer au regard du RGPD que Notion AI.** Si le modèle tourne sur la machine du responsable de traitement, l\'étape IA n\'ajoute ni sous-traitant ni transfert international. La synchronisation, les modèles cloud et les plugins qui sortent du réseau demandent leur propre examen. Ceci ne constitue pas un conseil juridique.',
        items: [
          '**Article 28 (contrats de sous-traitance) :** avec Notion AI, Notion agit en tant que sous-traitant au titre de son Data Processing Addendum et s\'appuie sur des sous-traitants ultérieurs pour l\'IA ; le DPA et sa liste de sous-traitants ultérieurs doivent donc être examinés. Avec Logseq / Joplin + Ollama, il n\'y a pas de sous-traitant tiers — juste le responsable de traitement exécutant un logiciel local.',
          '**Article 44 (transferts internationaux) :** selon les fournisseurs que Notion utilise pour une requête, Notion AI peut impliquer des transferts hors de l\'UE nécessitant des Clauses Contractuelles Types et une évaluation du transfert — consultez le DPA et la liste des sous-traitants de Notion. Le traitement Ollama local évite le transfert pour l\'étape IA.',
          '**BSI IT-Grundschutz (DACH) :** vérifiez quels modules s\'appliquent à votre usage du cloud et à vos systèmes locaux.',
          '**Droit à l\'effacement (article 17) :** avec Notion AI, le contenu supprimé peut rester chez les fournisseurs d\'IA pendant une durée de rétention (Notion indique jusqu\'à 30 jours sur les offres hors Enterprise). Avec Ollama local, la suppression est une suppression sur votre propre système de fichiers, y compris les sauvegardes et copies de synchronisation que vous contrôlez.',
          '**Auditabilité :** les piles locales se vérifient soi-même. Capturez le trafic une fois, vérifiez qu\'aucune requête n\'envoie le contenu des notes à un service cloud et consignez le résultat. Avec une IA cloud, vous dépendez des rapports SOC 2 / ISO 27001 du fournisseur.',
          '**Hébergement dans l\'UE (si la synchro passe par un serveur) :** un Joplin Server auto-hébergé peut tourner sur une infrastructure de l\'UE (Hetzner, OVH ou IONOS, par exemple). Vérifiez où tout service hébergé, Joplin Cloud et Logseq Sync compris, stocke les données avant de vous y fier.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Une configuration locale peut raccourcir la description des flux de données ; la synchronisation et les services cloud restent à examiner.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Migrer de Notion AI vers Logseq ou Joplin',
        content:
          '**Notion propose un export Markdown natif que Logseq et Joplin peuvent importer ; la structure conservée dépend de vos pages, testez donc d\'abord un échantillon.** La migration est un export-import unique, pas une synchronisation continue. Dès que vous cessez d\'utiliser Notion AI, ces fonctions n\'émettent plus de nouvelles requêtes.',
        numberedItems: [
          '**Exporter depuis Notion :** Settings → Workspace → General → « Export all workspace content » → « Markdown & CSV » → téléchargez le ZIP, avec un fichier .md par page et des dossiers pour les sous-pages.',
          '**Décompresser et nettoyer :** l\'export de Notion utilise de longs suffixes d\'ID de page dans les noms de fichiers (par ex. `My Page 1f8b2a3c4d5e6f7g8h9i.md`). Exécutez un script de renommage rapide pour supprimer les ID si les noms de fichiers comptent pour votre nouvel outil.',
          '**Importer dans Logseq :** avec Logseq OG, copiez les fichiers décompressés dans le dossier `pages/` du graphe ; avec la version base, utilisez son importateur de graphes Markdown. Vérifiez les listes imbriquées.',
          '**Importer dans Joplin :** File → Import → « MD - Markdown (directory) » → choisissez le dossier. Joplin crée une note par fichier .md dans des carnets. Vérifiez les listes à bascule et les blocs imbriqués, qui peuvent s\'afficher autrement.',
          '**Vérifier la migration :** vérifier 10–20 pages au hasard — confirmer que contenu, liens et tags ont survécu. Si vous avez beaucoup utilisé les bases de données Notion, l\'export CSV est séparé ; Logseq comme Joplin le traitent comme un fichier plat plutôt qu\'une base structurée, donc planifiez une certaine restructuration manuelle.',
          '**Arrêter Notion AI :** désactivez les fonctions IA de votre espace et vérifiez votre offre si vous les payez. L\'IA passe dans la nouvelle application.',
          '**Vérifier la confidentialité :** modèles téléchargés, coupez le réseau → lancez l\'IA dans la nouvelle application → confirmez qu\'elle répond.',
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
        title: 'Workflows : journal, réunions, recherche',
        content: '**Trois enchaînements adaptés à ce que chaque application sait faire aujourd\'hui.** Deux avec Joplin, un avec Logseq.',
        items: [
          '**Notes de réunion (Joplin) :** notez des puces, ouvrez le panneau de chat et demandez décisions et actions à partir de la note ouverte. Reportez ce qui est juste.',
          '**Recherche (Joplin avec Jarvis) :** rassemblez les sources dans un carnet, laissez Jarvis construire son index, puis utilisez « Chat with your notes » pour savoir quelles notes traitent un sujet. Ouvrez-les pour vérifier.',
          '**Journal (Logseq OG) :** écrivez dans la journée, puis lancez `/copilot` sur un bloc en demandant un court résumé. Le plugin envoie le texte du bloc : incluez la matière ou liez la page.',
          '**Revue hebdomadaire :** liez une page de journal par prompt et assemblez vous-même les résumés ; le plugin ne collecte pas la semaine seul.',
          '**Graphe en base avec MCP :** connectez un client MCP local comme LM Studio et interrogez votre graphe. Relisez toute écriture avant de l\'autoriser.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Traitez la réponse du modèle comme un brouillon. Les petits modèles locaux peuvent omettre ou inventer des détails : comparez avec la note.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes',
        items: [
          '**Laisser Jarvis sur son modèle cloud par défaut.** Passez le chat et les embeddings sur Ollama avant d\'indexer des notes privées.',
          '**Installer logseq-copilot sur un graphe en base.** Il n\'est pas déclaré compatible ; utilisez-le avec Logseq OG ou passez par le serveur MCP.',
          '**Diriger les embeddings Jarvis vers `/v1`.** Le point d\'accès d\'embedding d\'Ollama est `/api/embed` ; le chat utilise `/v1/chat/completions`.',
          '**Pointer un second ordinateur vers `localhost`.** localhost désigne la machine en cours. Utilisez l\'adresse locale de l\'ordinateur qui fait tourner Ollama, et seulement sur un réseau de confiance. Pour l\'autoriser, définissez `OLLAMA_HOST=0.0.0.0:11434` sur l\'ordinateur Ollama et redémarrez Ollama. Attention : Ollama devient accessible à tout le réseau local.',
          '**Supposer le chiffrement actif.** C\'est à vous d\'activer le chiffrement de bout en bout de Joplin.',
          '**Ne jamais contrôler le réseau.** Un pare-feu comme Little Snitch ou Wireshark montre où vont les requêtes. Joplin enregistre aussi par défaut la position des notes et interroge un service de géolocalisation ; désactivez-le si vous n\'en voulez pas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Logseq: [dépôt](https://github.com/logseq/logseq), [version base de données](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [chat IA](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [panneau de chat](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [recherche sémantique](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [plugins](https://joplinapp.org/help/apps/plugins/), [offres](https://joplinapp.org/plans/).',
          'Jarvis: [dépôt, guide et notes mobiles](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [dépôt](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [bibliothèque de modèles](https://ollama.com/library), [versions](https://github.com/ollama/ollama/releases).',
          'Notion: [pratiques de sécurité IA](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelle est la différence principale entre Logseq et Joplin ?',
            a: 'Logseq est un éditeur de plan à blocs liés avec journal. Joplin range des documents Markdown en carnets avec étiquettes et offre de nombreuses cibles de synchronisation. Côté IA, Joplin a des fonctions intégrées et Jarvis ; Logseq dépend de MCP ou de plugins.',
          },
          {
            q: 'Logseq peut-il remplacer Notion pour les utilisateurs IA ?',
            a: 'Pour le texte et le journal, en grande partie, mais pas les bases de données de Notion à l\'identique, et son IA demande plus de réglages que celle de Joplin. Testez avec une copie de vos pages.',
          },
          {
            q: 'Joplin prend-il en charge un LLM local ?',
            a: 'Oui. Depuis la version 3.7, l\'application de bureau a un chat IA intégré qui accepte un serveur Ollama, et Jarvis utilise Ollama pour le chat et les embeddings.',
          },
          {
            q: 'Lequel synchronise le mieux sans le cloud de l\'éditeur ?',
            a: 'Joplin offre plus de cibles prêtes, dont Nextcloud, WebDAV, S3 et Joplin Server. Les graphes Logseq OG sont des dossiers de fichiers à synchroniser avec Git ou Syncthing.',
          },
          {
            q: 'Puis-je passer de Notion à Logseq en gardant l\'IA ?',
            a: 'Le contenu se déplace, pas les fonctions Notion AI. Exportez en Markdown et CSV, importez, puis configurez un modèle local dans la nouvelle application.',
          },
          {
            q: 'Logseq fonctionne-t-il hors ligne ?',
            a: 'L\'application de bureau et un modèle local fonctionnent sans internet après installation et téléchargement du modèle. La synchro et tout modèle cloud exigent une connexion.',
          },
          {
            q: 'Les plugins IA de Joplin sont-ils aussi mûrs que ceux d\'Obsidian ?',
            a: 'Obsidian en propose davantage. Joplin en a moins, mais Jarvis est maintenu (version 0.15.0, 13 décembre 2026) et Joplin a désormais sa propre IA.',
          },
          {
            q: 'Lequel pour un journal avec IA ?',
            a: 'Logseq intègre le journal. Mais son plugin logseq-copilot n\'est plus mis à jour depuis le 10 janvier 2025 ; si l\'IA compte plus que le journal, prenez Joplin.',
          },
          {
            q: 'Puis-je utiliser les mêmes notes sur plusieurs appareils ?',
            a: 'Oui, les deux synchronisent. L\'IA ne suit pas partout : celle intégrée à Joplin est réservée à l\'ordinateur.',
          },
          {
            q: 'Les plugins IA fonctionnent-ils sur Joplin ou Logseq mobile ?',
            a: 'Joplin sur Android peut installer des plugins ; iOS ne propose que les recommandés. Nous n\'avons pas trouvé de documentation pour les plugins IA de Logseq sur mobile.',
          },
          {
            q: 'Une configuration locale est-elle plus sûre que Notion AI ?',
            a: 'Elle retire le fournisseur de modèle du trajet : avec Ollama, le texte est traité chez vous. Notion AI envoie le contenu à des fournisseurs de modèles selon les conditions de Notion. La sécurité de votre appareil et la synchro comptent toujours.',
          },
          {
            q: 'Logseq gère-t-il le RAG sur tout le graphe ?',
            a: 'Pas en fonction intégrée à notre connaissance. Un plugin communautaire de recherche sémantique existe pour les graphes en fichiers, dernière modification le 19 mars 2026. Jarvis dans Joplin propose le chat sur vos notes.',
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
          '[Remplacer Zapier par des agents IA locaux : 5 workflows (2026)](/fr/power-local-llm/replace-zapier-with-local-ai-agents) — remplacement voisin dans la pile productivité pour réduire les dépendances SaaS.',
          '[Khoj en 2026 : le second cerveau IA autohébergé](/fr/power-local-llm/khoj-ai-second-brain-review) — un second cerveau IA sous licence AGPL avec synchronisation native Obsidian et Notion, une alternative à comparer à une configuration Logseq/Joplin.',
          '[Meilleurs LLM locaux en 2026](/fr/local-llms/best-local-llms-2026) — pour choisir les modèles derrière l\'IA de Joplin, Jarvis et les plugins Logseq.',
          '[Annuaire logiciels LLM local 2026](/fr/directory) — entrées d\'annuaire pour Logseq, Joplin, Ollama, logseq-copilot et Jarvis avec licences et liens.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-ja.webp',
    title: 'Logseq と Joplin でローカル LLM：クラウド同期なしのスマートノート（2026）',
    seoTitle: 'Logseq vs Joplin：ローカルLLM設定（2026）',
    intro: '[Logseq](https://logseq.com)と[Joplin](https://joplinapp.org)は、どちらも[Ollama](https://ollama.com)のローカルモデルと組み合わせられるオープンソースのノートアプリですが、対応の度合いは同じではありません。Joplinはバージョン3.7以降、AIチャットと端末内の意味検索を内蔵し（ベータ、デスクトップ版）、保守が続くJarvisプラグインも使えます。Logseqの公式ドキュメントには内蔵AIチャットが見当たりません。データベース版はMCPサーバーを備え、チャット系プラグインはファイル型グラフ向けで、しばらく更新されていません。本記事では両者を比較し、Ollamaの設定、同期、モバイル、Notionからの移行を解説します。',
    metaDescription: 'Logseq vs JoplinをローカルAIで比較。内蔵AI、Jarvis、Logseqプラグインの制限、Ollama設定、同期方法まで解説。',
    twitterDescription: 'ローカルモデルで比べるLogseqとJoplin。Joplinは内蔵AIとJarvis、LogseqはMCPサーバーと更新の止まったプラグイン。設定・同期・モバイルを解説。',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: ['小型モデル向けのメモリ8GBのPC', '9Bクラス向けのメモリ16GBのPC'],
    audience: 'オープンソースのノートアプリを使う方、プライバシーを重視するナレッジワーカー、APPI対象の情報を扱う方、Notion AIから移行したい方、ノートをクラウドに送らずにAIを使いたい日誌ユーザー。',
    readTime: '13分で読了',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin ローカルLLM プラグイン',
    targetKeywords: [
      'logseq vs joplin',
      'joplin logseq 比較',
      'logseq ollama',
      'joplin ローカルLLM',
      'joplin jarvis',
      'joplin AIチャット',
      'logseq llm',
      'notion ai 代替',
    ],
    leadAnswerBlock: '**ローカルAIならJoplinが分かりやすい選択です。内蔵AIチャット（ベータ、デスクトップ版）とJarvisプラグインがOllamaに対応します。** アウトラインと日誌にはLogseqを。ただしlogseq-copilotは2025年1月10日以降更新がありません。',
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMで使うならLogseqとJoplinのどちらですか。',
        answer: 'AIを重視するならJoplinです。内蔵チャット（ベータ、デスクトップ版）はOllamaサーバーを指定でき、Jarvisを加えるとノート全体へのチャットも可能です。Logseqはアウトラインと日誌向きで、AIはデータベース版のMCPサーバーと、ファイル型グラフ向けのコミュニティプラグインに頼ります。',
        bullets: [
          'Joplin内蔵AI：開いているノートへのチャットと端末内の意味検索。有効化するまでオフ。',
          'Jarvis 0.15.0（2026年12月13日）：Ollamaでノートとチャット。',
          'Logseq：logseq-copilotは2025年1月10日以降更新なし。',
          'OllamaのURL：http://localhost:11434/v1。',
          'チャットモデル：メモリ8GBならqwen3.5:4b、16GBならqwen3.5:9bかgemma4:e4b。',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: '要点まとめ',
        anchor: '#key-takeaways',
      },
      {
        label: '基本情報',
        anchor: '#quick-facts',
      },
      {
        label: 'AI以外で見たLogseqとJoplin',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: 'どちらを選ぶか',
        anchor: '#which-tool',
      },
      {
        label: 'AI機能の比較表',
        anchor: '#comparison-table',
      },
      {
        label: 'LogseqのAI機能',
        anchor: '#logseq-ai',
      },
      {
        label: 'JoplinのAI：内蔵機能とJarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'Notion AIとのプライバシー比較',
        anchor: '#vs-notion',
      },
      {
        label: '同期',
        anchor: '#sync',
      },
      {
        label: 'モバイル',
        anchor: '#mobile',
      },
      {
        label: 'AIガバナンスとデータ主権',
        anchor: '#gdpr',
      },
      {
        label: 'Notionからの移行',
        anchor: '#notion-migration',
      },
      {
        label: 'ワークフロー例',
        anchor: '#workflows',
      },
      {
        label: 'よくある失敗',
        anchor: '#common-mistakes',
      },
      {
        label: '参考資料',
        anchor: '#sources',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AIを重視するならJoplinが分かりやすい選択です。** 3.7でAIチャットと端末内の意味検索を内蔵し（ベータ、デスクトップ版）、Jarvisでノート全体へのチャットも追加できます。',
          '**アウトラインと日誌ならLogseqです。** データベース版（ベータ）はMCPサーバーを備え、logseq-copilotなどのチャットプラグインはファイル型グラフ向けです。',
          '**どちらもAGPL-3.0のオープンソースです。** Joplin Serverは個人利用向けの独自ライセンスで、組織には有償のBusiness版が必要です。',
          '**AI処理が端末内にとどまるのは、接続先がOllamaの場合だけです。** クラウドモデルを指定すれば送信されます。Jarvisの初期チャットモデルはクラウドです。',
          '**モバイルは別物です。** Android版Joplinはプラグインを導入でき、iOS版は推奨プラグインのみ。内蔵AIはデスクトップ版限定です。',
          '**同期はAIと別の話です。** JoplinはJoplin Cloud、WebDAV、Nextcloud、S3、Dropbox、OneDrive、フォルダーで同期でき、エンドツーエンド暗号化は自分で有効にします。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**logseq-copilotは2025年1月10日以降更新がありません。** 保守されていない可能性があります。利用前にお使いのLogseqで動作することを確認してください。',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '基本情報',
        items: [
          '**2026年12月19日に確認したバージョン：** Logseq 2.0.4 Beta（12月4日公開、リポジトリは18日に更新）、Joplin 3.7.24安定版（11月19日）と3.8.6プレリリース（12月18日）。',
          '**プラグイン：** Jarvis 0.15.0（2026年12月13日、AGPL-3.0）、logseq-copilot 0.7.5（最終更新2025年1月10日、package.json上はMIT）。',
          '**モデル実行環境：** Ollama（MIT、2026年12月17日の0.40.24）、または[LM Studio](https://lmstudio.ai)などのOpenAI互換サーバー。',
          '**チャットモデル：** メモリ8GBならqwen3.5:4b（約3.3GB）、16GBならqwen3.5:9bかgemma4:e4b（約6.6GB以上）。日本語の品質は自分のノートで確かめてください。',
          '**埋め込みモデル：** Jarvisにはnomic-embed-textかmxbai-embed-large。Joplin内蔵の意味検索は約140MBの専用モデルを取得します。',
          '**ライセンス：** LogseqとJoplinのアプリはAGPL-3.0、JarvisはAGPL-3.0、OllamaはMIT。',
          '**有料の同期：** データベース型グラフのLogseq SyncはOpen Collectiveで月5ドル（backer）か15ドル（sponsor）の支援が必要です。Joplin Cloudは月2.99ユーロから（2026年12月19日確認）。',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'AI以外で見たLogseqとJoplinの違い',
        content: '**Logseqはアウトライナーで、1行ごとがリンクや参照のできるブロックです。Joplinはノートブック型で、各ノートがタグ付きのMarkdown文書です。** Logseq 2.0はデータベース型グラフに移行しましたが、開発元はベータ版でデータ損失の可能性があるとしているため、バックアップを取ってください。Markdownファイル版は[Logseq OG](https://github.com/logseq/og)として別に継続しています。',
        columns: ['項目', 'Logseq', 'Joplin'],
        rows: [
          {
            '項目': 'ノートの形',
            Logseq: 'ブロックのアウトライン',
            Joplin: '文書とノートブック、タグ',
          },
          {
            '項目': '保存形式',
            Logseq: 'DB（2.0）、OGはMarkdown',
            Joplin: 'ローカルDB。Markdown/JEX出力',
          },
          {
            '項目': 'リンクとグラフ',
            Logseq: 'バックリンクとグラフを内蔵',
            Joplin: 'ノート間リンク。グラフはプラグイン',
          },
          {
            '項目': 'モバイル',
            Logseq: 'iOSとAndroid',
            Joplin: 'iOSとAndroid',
          },
          {
            '項目': '公式の同期',
            Logseq: 'Logseq Sync（有料）',
            Joplin: 'Joplin Cloud（有料）',
          },
          {
            '項目': 'その他の同期',
            Logseq: 'OGのファイル：Git、Syncthing',
            Joplin: 'WebDAV、Nextcloud、S3など',
          },
          {
            '項目': 'ライセンス',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0（Serverは別）',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'LogseqとJoplin、どちらを選ぶか',
        content: '**少ない設定で使えるAIと長文ノートが欲しいならJoplin、アウトラインで考えて日誌を書くならLogseqです。** 大きな違いはAIにあります。Joplinは自前の機能を備え、LogseqはMCPかコミュニティプラグインに頼ります。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '文書型ノートでのローカルAIはJoplin、アウトラインと日誌はLogseqが向いており、LogseqのAI手段は限られます。',
          },
          {
            type: 'plain-terms',
            text: 'どちらもノートをPC内に置き、同じPCで動くモデルと会話できます。JoplinはAIのボタンが最初から付いています。Logseqは追加ツールが必要なので、設定の手間と、そのツールがまだ保守されているかを確認してください。',
          },
        ],
        decisionBlock: {
          title: '判断の目安：LogseqかJoplinか',
          localIf: [
            'プラグインなしでノート1件とチャット → Joplinの内蔵AI',
            '多数のノートへの質問 → JoplinとJarvis',
            '長文ノートと暗号化同期 → Joplin',
            'ブロック型の日誌 → Logseq',
            'MCPクライアントにDBグラフを読ませる → LogseqのMCPサーバー',
            '素のMarkdownファイルで管理 → Logseq OG',
          ],
          cloudIf: [
            'iPhoneでのAIが必須 → どちらも十分ではないため先に試す',
            '1件のノートをリアルタイム共同編集 → 共同編集ツールを使う',
            '最高性能のモデルが必要 → 一般に小型ローカルモデルよりクラウドが有利',
          ],
          quick: ['AI優先：Joplin', 'アウトラインと日誌優先：Logseq', '併用：日誌はLogseq、参照ノートはJoplin'],
        },
        callouts: [
          {
            type: 'tip',
            text: '併用もできます。Logseqの日誌に書き留め、残すものをJoplinに移します。データベースは共有されないので、原本をどちらに置くか決めておきましょう。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'AI機能と同期の比較表',
        content: '**内蔵AI、プラグイン、同期、モバイルの4点を比べます。** Obsidianは参考として掲載しています。詳しい記事は末尾にあります。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplinは内蔵AIとJarvis、LogseqはMCPとプラグイン、Obsidianは3つの中でAIプラグインが最も多彩です。',
          },
        ],
        columns: ['ツール', 'AIの選択肢', '同期（提供元クラウドなし）', 'モバイル', '向いている用途'],
        rows: [
          {
            'ツール': '[Logseq](https://logseq.com)',
            AIの選択肢: 'MCPサーバー（DB版）、プラグイン（ファイル型）',
            '同期（提供元クラウドなし）': 'OG：Git、Syncthing、iCloud。DB：自前のSync',
            'モバイル': 'アプリあり。AIプラグインは記載なし',
            '向いている用途': 'アウトラインと日誌',
          },
          {
            'ツール': '[Joplin](https://joplinapp.org)',
            AIの選択肢: '内蔵チャットと検索（ベータ、PC）、Jarvis',
            '同期（提供元クラウドなし）': 'WebDAV、Nextcloud、S3、Joplin Server、フォルダー',
            'モバイル': 'Androidはプラグイン可、iOSは推奨のみ',
            '向いている用途': 'MarkdownノートとローカルAI',
          },
          {
            'ツール': '[Obsidian](https://obsidian.md)（参考）',
            AIの選択肢: 'Smart Connections、Copilot、Text Generator、Local GPT、BMO Chatbot',
            '同期（提供元クラウドなし）': 'Git、Syncthing、iCloud Drive',
            'モバイル': '多くのプラグインが動作。OllamaへのLAN接続が必要',
            '向いている用途': '多くのプラグインを使いたい人',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'LogseqとJoplinのローカルAI。内蔵AIとJarvis、MCPサーバーとプラグインの違い。',
        callouts: [
          {
            type: 'tip',
            text: '選ぶ前にご自身のスマートフォンで確認してください。プラグイン対応はAndroidとiOSで異なります。',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'OllamaでLogseqのAIプラグインを設定する（MCPも）',
        content: '**LogseqのローカルAIには、データベース版のMCPサーバーと、ファイル型グラフ向けプラグインの2つの経路があります。** 公式ドキュメントに内蔵のAIチャットや意味検索は見当たりません。データベース版はまだベータです。Logseq OGと下記の意味検索プラグインを使えば、Markdownのグラフをローカルのナレッジベースとして活用できます。',
        items: [
          '**MCPサーバー（DB版）：** Settings > AI > MCP Serverで有効化します。`http://127.0.0.1:12315/mcp`で待ち受け、ドキュメントはクライアントの例にLM Studioを挙げています。そこで動くローカルモデルがグラフを扱えます。そこで認証トークンを作成してサーバーを起動し、クライアントに`Authorization: Bearer <token>`として渡します。',
          '**logseq-copilot（ファイル型）：** jarodise作のチャットプラグインで、2025年1月10日以降更新がありません。DB型グラフ対応とは明記されていないため、Logseq OGで使ってください。',
          '**設定：** Marketplaceから「Logseq Copilot」を導入し、API Endpointを`http://localhost:11434/v1`、API Keyは任意の文字列、モデル名（例：`qwen3.5:4b`）を入力してVerify Connectionを押します。',
          '**使い方：** ブロックで`/copilot`を実行するかCtrl+Shift+Hを押します。独自プロンプトは`/copilot1`〜`/copilot3`の3つ。回答は子ブロックに入ります。ブロックが`[[ページリンク]]`だけなら、そのページの内容が送られます。',
          '**意味検索（ファイル型）：** [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search)はOllamaのローカル埋め込みを使います。最終更新は2026年3月19日で、3か月以上前です。',
          '**その他：** ollama-logseqは`/ollama`コマンドを追加します（最終更新2025年2月3日）。送信先を必ず確認してください。RAG系の一部は埋め込みをクラウドに送ります。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '導入前にグラフをバックアップし、最終リリース日を確認してください。ここで挙げるLogseq向けAIプラグインの多くは3か月以上更新されていません。',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'OllamaでJoplinのAI：内蔵機能とJarvisプラグイン',
        content: '**ノート1件ならJoplin内蔵のAIから始め、多数のノートを根拠にした回答が欲しくなったらJarvisを加えます。** 内蔵機能はベータで、デスクトップ版限定、初期状態はオフです。',
        items: [
          '**内蔵の[AIチャット](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md)：** Settings → AI → Enable AI featuresを有効にし、OpenAI互換プロバイダーを選んで`http://localhost:11434/v1`を指定、Test AI configurationで確認します。プライベートネットワークのアドレスはキー不要です。`.local`はリモート扱いで、リモート提供元は別のスイッチ（初期オフ）があります。',
          '**チャットパネル：** macOSはCmd+Shift+I、その他はCtrl+Alt+I。開いているノートか選択範囲のみが対象で、Markdownエディターが必要です。再起動すると履歴は残りません。',
          '**内蔵の意味検索：** 約140MBのモデルで端末内で動きます。インデックスは同期されず、5分あたり約100件を処理するため、1万件では約8時間かかります。Intel Mac、モバイル、CLI版では使えません。',
          '**MCPサーバー：** 初期状態はオフで、許可するまで全ツールが無効です。',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0**（Alon Bukai作、2026年12月13日）：ノート1件や全体へのチャット（「Chat with your notes」）、関連ノート、リサーチ、選択範囲の編集、自動補完。`jarvis-exclude`タグのノートは対象外です。インストールはTools → Options → Plugins（macOSではJoplinの設定画面）でJarvisを検索してInstallを押し、Joplinを再起動します。ノートとのチャットはTools → Jarvis → Chat with your notesです。',
          '**JarvisのチャットをOllamaに：** Chat: Modelを「(online) OpenAI or compatible: custom model」にし、任意のAPIキーとモデルIDを入力、エンドポイントは`http://127.0.0.1:11434/v1/chat/completions`、会話モデルに指定して、タイムアウトは600にします。',
          '**Jarvisの埋め込みをOllamaに：** Notes: Semantic similarity modelを「(offline) Ollama」にし、IDは`nomic-embed-text`、エンドポイントは`http://127.0.0.1:11434/api/embed`。両モデルを読み込んだままにするにはOLLAMA_MAX_LOADED_MODELSを2以上にします。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvisの初期チャットモデルはクラウドです。非公開のノートで使う前に必ず変更してください。デスクトップ版は埋め込みをローカルDBに保存しますが、モバイルではノートのプロパティに保存する必要があり、DBが約10%大きくなって同期も遅くなります。',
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
          '**Logseq OG + logseq-copilotの構成：** Logseqはローカルアプリで、プラグインはプロンプトをローカルのOllamaに送ります。クラウド提供元を設定しない限り、内容は第三者に届きません。',
          '**Joplin + Jarvis のアーキテクチャ：** Joplin はローカルアプリとして動作し、Jarvis はローカル Ollama にプロンプトを送信。埋め込み生成もローカル。Jarvis 内でクラウドプロバイダを明示的に設定しない限り、ノート内容が第三者に到達することはありません。',
          '**データの所在：** LogseqやJoplin + Ollamaでは、AI処理はお使いの端末内でノートを扱います。有効にした同期サービスには引き続きコピーが送られます。',
          '**監査の記録：** 設定後に通信（Wireshark、Little Snitchなど）を観察し、ノート内容がクラウドサービスに送られていないことを確認します。更新確認やJoplinの位置情報など別の通信はあり得ます。',
          '**副処理者リスク：** Notion AI は Notion のサブプロセッサーページに掲載されたモデルプロバイダーに依存しており、それぞれが追加で確認すべき当事者となります。Logseq と Joplin + Ollama は、AI 層に副処理者がありません。',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'localhostのOllamaならAI処理は端末内で完結し、Notion AIはクラウドを使います。',
        callouts: [
          {
            type: 'tip',
            text: '「このノートアプリは本当に非公開か」を確かめる分かりやすい方法は、ネットワークを切ってAIを使うことです。Logseq OG + logseq-copilot + Ollamaは、AIの要求にネットを必要としません。Joplinの内蔵AIやJarvis + Ollamaも、モデル取得後は同様です。Notion AIはオフラインでは動きません。',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: '提供元のクラウドを使わない同期',
        content: '**どちらも提供元がノートを読める状態で持たない同期が可能ですが、選択肢は異なります。** Logseqはグラフの種類で変わります。',
        items: [
          '**Logseq OG（ファイル型）：** MarkdownフォルダーをGit、[Syncthing](https://syncthing.net)、iCloud Driveで同期します。Syncthingは端末同士を直接つなぎます。Logseq OGには一定間隔でコミットするGit自動コミット設定も内蔵されています。リモートへのプッシュは自分で設定します。',
          '**Logseq Sync（DB型）：** Open Collectiveのbacker（月5ドル）とsponsor（月15ドル）向けの有料機能で、暗号化パスワードで保護します。ドキュメントによると自前ホストも可能です。',
          '**Joplinの同期先：** Joplin Cloud、Nextcloud、S3、WebDAV、Dropbox、OneDrive、ファイルシステムのフォルダー。',
          '**Joplin Cloudの料金（2026年12月19日確認）：** Basicは月2.99ユーロ（2GB）、Proは5.99ユーロ（30GB）、Pro 100GBは9.99ユーロ、Teamsは1ユーザー7.99ユーロ（2名以上）。年払いは割安です。',
          '**Joplin Server：** Joplin Server Personal Use Licenseで自前ホストします。組織はJoplin Server Businessが必要で、年払いで1ユーザー月2.50〜3.33ユーロ（規模による）。',
          '**暗号化：** Joplinのエンドツーエンド暗号化は初期状態では無効です。第三者のサービスと初めて同期する前に有効にしてください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '同期はバックアップではありません。同期の不具合で唯一の控えを失わないよう、別途エクスポート（JoplinならJEXファイル）を保管してください。',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'モバイルでできること・できないこと',
        content: '**スマートフォンでのAIは限定的です。** Joplinの内蔵AIはデスクトップ版のみで、プラグイン対応はAndroidとiOSで異なります。',
        items: [
          '**Android版Joplin：** ファイルからも含めてプラグインを導入できます。Jarvisはモバイル対応を表明しており、Joplin 3.3以降が必要です。',
          '**iOS版Joplin：** 推奨指定のプラグインのみ表示されます。Jarvisは対象外なので、使えないと考えてください。',
          '**スマートフォンでのJarvis：** モデルはどこかで動かす必要があります。PCのOllamaを使うにはネットワーク接続が必要で、DBはノートのプロパティを使う設定にします。',
          '**Logseqモバイル：** iOSとAndroidのアプリはありますが、上記AIプラグインが動くという記載は見当たりません。AIはPCで使う前提にしてください。',
          '**シンプルな型：** スマートフォンで記録し、PCで処理する。',
          '**モバイルAIが必須なら：** 自宅ネットワーク上のOllamaと[Obsidian Mobile](https://obsidian.md)を試してください。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'スマートフォンから使うためにOllamaをインターネットに公開しないでください。自宅ネットワークかTailscaleのようなプライベートVPNを使います。',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'AIガバナンスとデータ主権',
        content: '**ローカル構成では、AI処理の段階でノートがモデル提供元に渡りません。** そのため、社内で説明するデータの流れが短くなります。ただし法令への適合は構成だけでは決まりません。同期サービス、クラウドモデル、外部通信するプラグインは個別に確認し、判断は専門家に相談してください。',
        items: [
          '**AI事業者ガイドライン（総務省・経済産業省）：** 2026年3月31日に第1.2版が公表されています。自社の利用がどの立場にあたるかと、求められる対応を原文で確認してください。',
          '**APPI（個人情報保護法）：** クラウドAIに個人データを入力する場合は、第三者提供や委託の整理が必要になることがあります。端末内だけで処理すれば、AI層で外部事業者に渡す場面はありません。',
          '**越境データ：** クラウドサービスを使う場合は、データの保存先と処理先の国を確認してください。ローカル推論では、AI処理のための越境は生じません。',
          '**海外拠点：** アジア各国の規制は国ごとに異なります。拠点ごとの要件を確認してください。',
          '**規制業界（金融・医療・法務）：** ローカル構成は検討しやすい選択肢ですが、所属組織の内部規程と監督官庁の指針が優先します。',
          '**削除の確認：** Notion AIでは、削除した内容がAI提供元に保持期間中残る場合があります（NotionによればEnterprise以外は最大30日）。ローカルOllamaでは、削除は自分のファイルの削除で、バックアップや同期先も自分で管理します。',
          '**監査性：** パケットキャプチャで、AI使用中にノート内容が外部へ送られていないことを確認して記録します。クラウドAIは事業者の監査報告書などに頼ることになります。',
          '**国内ホスティング（同期サーバーを使う場合）：** 自前ホストのJoplin Serverは国内のサーバーでも運用できます。Joplin CloudやLogseq Syncなどのホスト型サービスは、保存先を確認してから利用してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '社内説明では、どの端末で処理し、どこに同期するかを1枚の図にまとめると、法務や情報システム部門との確認が進めやすくなります。',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Notion AI から Logseq または Joplin への移行',
        content:
          '**Notionは標準のMarkdownエクスポートを備え、LogseqもJoplinも取り込めます。どこまで構造が残るかはページ次第なので、まず一部で試してください。** 移行は一度きりの書き出しと取り込みで、継続的な同期ではありません。Notion AIの利用をやめれば、その機能から新たなリクエストは発生しません。',
        numberedItems: [
          '**Notionから書き出す：** Settings → Workspace → General → 「Export all workspace content」→「Markdown & CSV」→ ZIPをダウンロード。ページごとの.mdファイルと、下位ページ用フォルダーが含まれます。',
          '**解凍してクリーンアップ：** Notion のエクスポートはファイル名に長いページ ID サフィックスを使用（例：`My Page 1f8b2a3c4d5e6f7g8h9i.md`）。新ツールでファイル名が重要なら、ID を削除する簡単なリネームスクリプトを実行します。',
          '**Logseqへの取り込み：** Logseq OGは展開したファイルをグラフの`pages/`フォルダーにコピーします。DB版はMarkdownグラフの取り込み機能を使います。入れ子の箇条書きは確認してください。',
          '**Joplinへの取り込み：** File → Import → 「MD - Markdown (directory)」→ 展開したフォルダーを選択。.mdファイル1つが1ノートになります。トグルや入れ子ブロックは見え方が変わることがあるので確認します。',
          '**移行を検証：** 10–20ページをスポットチェック — 内容、リンク、タグが保たれているか確認。Notion データベースを多用していた場合、CSV エクスポートは別。Logseq と Joplin の両者ともこれを構造化データベースではなく平坦ファイルとして扱うため、手動再構成を計画してください。',
          '**Notion AIを止める：** ワークスペースでAI機能を無効にし、課金している場合はプランを見直します。今後のAIは新しいアプリで使います。',
          '**プライバシーを確認する：** モデル取得後にネットワークを切断 → 新しいアプリでAIを実行 → 動くことを確認します。',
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
        title: 'ワークフロー例：日誌、会議、調査',
        content: '**現状の機能に合った3つの流れです。** 2つはJoplin、1つはLogseqを使います。',
        items: [
          '**会議メモ（Joplin）：** 箇条書きで記録し、チャットパネルで開いているノートから決定事項と次の作業を尋ねます。正しい内容だけをノートに転記します。',
          '**調査（JoplinとJarvis）：** 資料を1つのノートブックに集め、Jarvisにインデックスを作らせて「Chat with your notes」でどのノートが話題を扱うか尋ねます。示されたノートを開いて確認します。',
          '**日誌（Logseq OG）：** 日中に書き込み、ブロックで`/copilot`を実行して短い要約を依頼します。送られるのはブロックの本文なので、材料を含めるかページをリンクします。',
          '**週次レビュー：** 1回のプロンプトで日誌ページを1つリンクし、要約は自分でまとめます。プラグインは1週間分を自動で集めません。',
          '**DB型グラフとMCP：** LM StudioなどのローカルMCPクライアントを接続してグラフについて質問します。書き込みは許可前に内容を確認してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'モデルの出力は下書きとして扱ってください。小型ローカルモデルは細部を落としたり作ったりすることがあるため、ノートと照合します。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある失敗',
        items: [
          '**Jarvisを初期のクラウドモデルのまま使う。** 非公開ノートを索引化する前に、チャットと埋め込みをOllamaに切り替えます。',
          '**logseq-copilotをDB型グラフに入れる。** 対応とは明記されていません。Logseq OGで使うか、MCPサーバーを使います。',
          '**Jarvisの埋め込み先を`/v1`にする。** Ollamaの埋め込みは`/api/embed`、チャットは`/v1/chat/completions`です。',
          '**別のPCから`localhost`を指定する。** localhostは今使っている端末です。OllamaのあるPCのLANアドレスを、信頼できるネットワーク内だけで使います。接続を許可するには、OllamaのPCで`OLLAMA_HOST=0.0.0.0:11434`を設定してOllamaを再起動します。注意：LAN内の全員がOllamaにアクセスできるようになります。',
          '**暗号化されていると思い込む。** Joplinのエンドツーエンド暗号化は自分で有効にします。',
          '**通信を一度も確認しない。** Little SnitchなどのファイアウォールやWiresharkで送信先が分かります。Joplinは初期状態でノートの位置情報を保存し、位置情報サービスに問い合わせるので、不要なら無効にします。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考資料',
        items: [
          'Logseq: [リポジトリ](https://github.com/logseq/logseq), [データベース版の説明](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [AIチャット](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [チャットパネル](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [意味検索](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [プラグイン](https://joplinapp.org/help/apps/plugins/), [料金プラン](https://joplinapp.org/plans/).',
          'Jarvis: [リポジトリ、ガイド、モバイル注記](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [リポジトリ](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [モデル一覧](https://ollama.com/library), [リリース](https://github.com/ollama/ollama/releases).',
          'Notion: [AIのセキュリティ方針](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LogseqとJoplinの主な違いは何ですか。',
            a: 'Logseqはリンクできるブロックと日誌を持つアウトライナー、JoplinはMarkdown文書をノートブックとタグで管理し、同期先が豊富です。AIはJoplinに内蔵機能とJarvisがあり、LogseqはMCPかプラグインに頼ります。',
          },
          {
            q: 'AIを使う人にとってLogseqはNotionの代わりになりますか。',
            a: '文章と日誌は多くをまかなえますが、Notionのデータベースはそのままは再現できず、AIの設定はJoplinより手間がかかります。ページのコピーで試してください。',
          },
          {
            q: 'JoplinはローカルLLMに対応していますか。',
            a: 'はい。3.7以降のデスクトップ版は内蔵AIチャットでOllamaサーバーを指定でき、Jarvisもチャットと埋め込みでOllamaを使えます。',
          },
          {
            q: '提供元クラウドなしの同期はどちらが得意ですか。',
            a: 'JoplinはNextcloud、WebDAV、S3、Joplin Serverなど選択肢が豊富です。Logseq OGのグラフはファイルフォルダーなので、GitやSyncthingで同期します。',
          },
          {
            q: 'NotionからLogseqに移してAIも引き継げますか。',
            a: '内容は移行できますが、Notion AIの機能は移りません。MarkdownとCSVで書き出して取り込み、新しいアプリでローカルモデルを設定します。',
          },
          {
            q: 'Logseqはオフラインで使えますか。',
            a: 'インストールとモデルの取得後は、デスクトップ版とローカルモデルはネットなしで動きます。同期とクラウドモデルには接続が必要です。',
          },
          {
            q: 'JoplinのAIプラグインはObsidianほど充実していますか。',
            a: '数はObsidianが上です。ただしJarvisは保守されており（0.15.0、2026年12月13日）、Joplin自体にもAIがあります。',
          },
          {
            q: 'AIつきの日誌にはどちらが向きますか。',
            a: '日誌機能はLogseqに内蔵されています。ただしlogseq-copilotは2025年1月10日以降更新がないため、AIを重視するならJoplinです。',
          },
          {
            q: '複数の端末で同じノートを使えますか。',
            a: 'はい、どちらも同期できます。ただしAIはどの端末でも使えるわけではなく、Joplinの内蔵AIはデスクトップ版のみです。',
          },
          {
            q: 'モバイル版でもAIプラグインは動きますか。',
            a: 'Android版Joplinはプラグインを導入できますが、iOS版は推奨プラグインのみです。LogseqのAIプラグインがモバイルで動くという記載は見当たりません。',
          },
          {
            q: 'ローカル構成はNotion AIより安全ですか。',
            a: 'モデル提供元が経路から外れます。Ollamaなら本文は自分の端末で処理されます。Notion AIはNotionの規約のもとでモデル提供元に内容を送ります。端末の保護と同期の設定は引き続き重要です。',
          },
          {
            q: 'Logseqはグラフ全体のRAGに対応していますか。',
            a: '内蔵機能としては見当たりません。ファイル型グラフ向けの意味検索プラグインはあります（最終更新2026年3月19日）。Joplinでは Jarvisでノート全体とチャットできます。',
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
          '[ZapierをローカルAIエージェントで置き換える：5つのワークフロー（2026）](/ja/power-local-llm/replace-zapier-with-local-ai-agents) — SaaS依存を減らしたい方向けの関連する置き換え。',
          '[Khoj レビュー 2026:セルフホスト型AIセカンドブレイン](/ja/power-local-llm/khoj-ai-second-brain-review) — Obsidian と Notion にネイティブ同期する AGPL ライセンスの AI セカンドブレイン。Logseq/Joplin 構成と比較する価値がある代替案。',
          '[2026年のおすすめローカルLLM](/ja/local-llms/best-local-llms-2026) — Joplinの内蔵AI、Jarvis、Logseqプラグインで使うモデル選び。',
          '[ローカル LLM ソフトウェアディレクトリ 2026](/ja/directory) — Logseq、Joplin、Ollama、logseq-copilot、Jarvis のディレクトリエントリ、ライセンスとリンク付き。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-zh.webp',
    title: 'Logseq 与 Joplin 配合本地 LLM：无云同步的智能笔记（2026）',
    seoTitle: 'Logseq与Joplin本地大模型配置（2026）',
    intro: '[Logseq](https://logseq.com)和[Joplin](https://joplinapp.org)都是开源笔记应用，都能配合[Ollama](https://ollama.com)中的本地模型，但支持程度并不相同。Joplin从3.7版起内置AI聊天和本机语义搜索（测试版，桌面端），另有持续维护的Jarvis插件。我们在Logseq官方文档中没有找到内置AI聊天：其数据库版提供MCP服务器，聊天类插件面向文件型图谱，且已有一段时间未更新。本文对比两者，给出Ollama设置，并介绍同步、移动端和从Notion迁移。',
    metaDescription: '对比Logseq与Joplin的本地AI：Joplin内置AI和Jarvis插件、Logseq插件的限制、Ollama设置与不依赖厂商云的同步方式。',
    twitterDescription: '用本地模型比较Logseq与Joplin：Joplin有内置AI和Jarvis，Logseq有MCP服务器和久未更新的插件。附设置、同步与移动端说明。',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: ['用于小模型的8GB内存电脑', '用于9B级模型的16GB内存电脑'],
    audience: '开源笔记应用用户、重视隐私的知识工作者、受数据安全与个人信息保护法规约束的用户、想离开Notion AI的人，以及希望不把笔记发给云端服务商就能用AI的日记用户。',
    readTime: '13分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin 本地 LLM 插件',
    targetKeywords: [
      'logseq vs joplin',
      'logseq joplin 对比',
      'logseq ollama',
      'joplin 本地大模型',
      'joplin jarvis',
      'joplin ai 聊天',
      'logseq llm',
      'notion ai 替代',
    ],
    leadAnswerBlock: '**做本地AI，Joplin是更清晰的选择：内置AI聊天（测试版，桌面端）和Jarvis插件都能连接Ollama。** 大纲和日记可选Logseq，但logseq-copilot自2025年1月10日起未再更新。',
    quickAnswerTop: {
      zh: {
        question: '本地私有大模型应该选Logseq还是Joplin？',
        answer: '看重AI就选Joplin：内置聊天（测试版，桌面端）可指向Ollama服务器，Jarvis再增加对整个笔记库的问答。Logseq适合大纲和日记；AI方面依靠数据库版的MCP服务器和面向文件型图谱的社区插件。',
        bullets: [
          'Joplin内置AI：针对当前笔记聊天，并在本机做语义搜索，默认关闭。',
          'Jarvis 0.15.0（2026年12月13日）：通过Ollama与笔记对话。',
          'Logseq：logseq-copilot自2025年1月10日起未更新。',
          'Ollama地址：http://localhost:11434/v1。',
          '聊天模型：8GB内存用qwen3.5:4b，16GB用qwen3.5:9b或gemma4:e4b。',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: '要点总结',
        anchor: '#key-takeaways',
      },
      {
        label: '基本信息',
        anchor: '#quick-facts',
      },
      {
        label: '抛开AI看Logseq与Joplin',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: '该选哪个',
        anchor: '#which-tool',
      },
      {
        label: 'AI功能对比表',
        anchor: '#comparison-table',
      },
      {
        label: 'Logseq的AI方案',
        anchor: '#logseq-ai',
      },
      {
        label: 'Joplin的AI：内置功能与Jarvis',
        anchor: '#joplin-ai',
      },
      {
        label: '与Notion AI的隐私对比',
        anchor: '#vs-notion',
      },
      {
        label: '同步',
        anchor: '#sync',
      },
      {
        label: '移动端',
        anchor: '#mobile',
      },
      {
        label: 'AI治理与数据主权',
        anchor: '#gdpr',
      },
      {
        label: '从Notion迁移',
        anchor: '#notion-migration',
      },
      {
        label: '工作流示例',
        anchor: '#workflows',
      },
      {
        label: '常见错误',
        anchor: '#common-mistakes',
      },
      {
        label: '参考资料',
        anchor: '#sources',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '延伸阅读',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**做AI，Joplin是更清晰的选择。** 3.7版加入内置AI聊天和本机语义搜索（测试版，桌面端），Jarvis再增加对笔记库的问答。',
          '**大纲和日记选Logseq。** 数据库版（测试版）提供MCP服务器；logseq-copilot等聊天插件面向文件型图谱。',
          '**两款应用都是AGPL-3.0开源。** Joplin Server另有个人使用许可，组织需要付费的Business版。',
          '**只有连接Ollama时，AI处理才留在本机。** 指向云端模型就会发送数据。Jarvis的默认聊天模型在云端。',
          '**移动端不一样。** 安卓版Joplin可装插件，iOS版只提供推荐插件，内置AI仅限桌面端。',
          '**同步与AI是两回事。** Joplin可经Joplin Cloud、WebDAV、Nextcloud、S3、Dropbox、OneDrive或文件夹同步；端到端加密需手动开启。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**logseq-copilot自2025年1月10日起未再更新。** 该插件可能已停止维护，使用前请确认它在你的Logseq版本上可用。',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '基本信息',
        items: [
          '**2026年12月19日核对的版本：** Logseq 2.0.4 Beta（12月4日发布，仓库于18日有更新）；Joplin 3.7.24稳定版（11月19日），3.8.6预发布版（12月18日）。',
          '**插件：** Jarvis 0.15.0（2026年12月13日，AGPL-3.0）；logseq-copilot 0.7.5（最后更新2025年1月10日，package.json标注MIT）。',
          '**模型运行环境：** Ollama（MIT，2026年12月17日的0.40.24），或[LM Studio](https://lmstudio.ai)等兼容OpenAI接口的服务器。',
          '**聊天模型：** 8GB内存用qwen3.5:4b（约3.3GB）；16GB用qwen3.5:9b或gemma4:e4b（约6.6GB起）。中文效果请用自己的笔记测试。',
          '**嵌入模型：** Jarvis用nomic-embed-text或mxbai-embed-large。Joplin内置语义搜索会下载约140MB的专用模型。',
          '**许可：** Logseq和Joplin应用为AGPL-3.0；Jarvis为AGPL-3.0；Ollama为MIT。',
          '**付费同步：** 数据库图谱的Logseq Sync需在Open Collective每月支持5美元（backer）或15美元（sponsor）。Joplin Cloud每月2.99欧元起（2026年12月19日核对）。',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: '抛开AI：Logseq与Joplin的区别',
        content: '**Logseq是大纲工具：每一行都是可链接、可引用的块。Joplin是笔记本工具：每条笔记是带标签的Markdown文档。** Logseq 2.0转向数据库图谱，开发者称其为测试版并提示可能丢失数据，请做好备份。Markdown文件版以[Logseq OG](https://github.com/logseq/og)单独延续。',
        columns: ['项目', 'Logseq', 'Joplin'],
        rows: [
          {
            '项目': '笔记模型',
            Logseq: '块状大纲与链接',
            Joplin: '笔记本中的文档，带标签',
          },
          {
            '项目': '存储',
            Logseq: '数据库（2.0）；OG为Markdown',
            Joplin: '本地数据库；导出Markdown/JEX',
          },
          {
            '项目': '链接与图谱',
            Logseq: '内置反向链接和图谱',
            Joplin: '笔记间链接；图谱靠插件',
          },
          {
            '项目': '移动端',
            Logseq: 'iOS与安卓应用',
            Joplin: 'iOS与安卓应用',
          },
          {
            '项目': '官方同步',
            Logseq: 'Logseq Sync（付费）',
            Joplin: 'Joplin Cloud（付费）',
          },
          {
            '项目': '其他同步',
            Logseq: 'OG文件：Git、Syncthing',
            Joplin: 'WebDAV、Nextcloud、S3等',
          },
          {
            '项目': '许可',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0（Server另计）',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq还是Joplin：该选哪个',
        content: '**想少配置就用上AI、且写长笔记，选Joplin；习惯大纲思考并写日记，选Logseq。** 主要差别在AI：Joplin自带功能，Logseq依靠MCP或社区插件。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '文档型笔记做本地AI适合Joplin；大纲和日记适合Logseq，但其AI选择更有限。',
          },
          {
            type: 'plain-terms',
            text: '两者都把笔记放在你的电脑上，也能和同一台电脑上的模型对话。Joplin自带AI按钮。Logseq需要额外的插件或工具，要多花些配置时间，还要看插件是否仍在维护。',
          },
        ],
        decisionBlock: {
          title: '决策：Logseq还是Joplin',
          localIf: [
            '不装插件，针对一条笔记聊天 → Joplin内置AI',
            '对大量笔记提问 → Joplin加Jarvis',
            '长笔记与端到端加密同步 → Joplin',
            '块状日记 → Logseq',
            '让MCP客户端读取数据库图谱 → Logseq的MCP服务器',
            '用纯Markdown文件管理 → Logseq OG',
          ],
          cloudIf: ['必须在iPhone上用AI → 两者都覆盖不足，请先试用', '多人实时编辑同一笔记 → 使用协作编辑器', '需要最强的模型 → 云服务通常优于小型本地模型'],
          quick: ['AI优先：Joplin', '大纲和日记优先：Logseq', '两者并用：Logseq记日记，Joplin存资料'],
        },
        callouts: [
          {
            type: 'tip',
            text: '也可以两个都用：先记在Logseq日记里，长期保留的内容移到Joplin。两者没有共用数据库，请确定原件放在哪里。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'AI与同步功能对比表',
        content: '**比较四点：内置AI、插件、同步和移动端。** Obsidian作为参照列出，相关指南见文末。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin有内置AI和Jarvis；Logseq有MCP和插件；三者中Obsidian的AI插件种类最多。',
          },
        ],
        columns: ['工具', 'AI选择', '同步（不经厂商云）', '移动端', '适合'],
        rows: [
          {
            '工具': '[Logseq](https://logseq.com)',
            AI选择: 'MCP服务器（数据库版）；插件（文件型）',
            '同步（不经厂商云）': 'OG：Git、Syncthing、iCloud。数据库版：自建Sync',
            '移动端': '有应用；AI插件无相关说明',
            '适合': '大纲与日记',
          },
          {
            '工具': '[Joplin](https://joplinapp.org)',
            AI选择: '内置聊天和搜索（测试版，桌面）；Jarvis',
            '同步（不经厂商云）': 'WebDAV、Nextcloud、S3、Joplin Server、文件夹',
            '移动端': '安卓可装插件；iOS仅推荐插件',
            '适合': 'Markdown笔记与本地AI',
          },
          {
            '工具': '[Obsidian](https://obsidian.md)（参照）',
            AI选择: 'Smart Connections、Copilot、Text Generator、Local GPT、BMO Chatbot',
            '同步（不经厂商云）': 'Git、Syncthing、iCloud Drive',
            '移动端': '移动版支持多数插件；需局域网访问Ollama',
            '适合': '需要大量插件的人',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq与Joplin的本地AI：内置AI和Jarvis，对比MCP服务器和插件。',
        callouts: [
          {
            type: 'tip',
            text: '选择前请在自己的手机上试一下。安卓与iOS的插件支持并不一样。',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: '用Ollama设置Logseq AI插件（以及MCP）',
        content: '**Logseq接入本地AI有两条路：数据库版的MCP服务器，以及面向文件型图谱的插件。** 官方文档中未见内置AI聊天或语义搜索。数据库版仍处于测试阶段。借助Logseq OG和下面的语义搜索插件，你的Markdown图谱可以充当本地知识库。',
        items: [
          '**MCP服务器（数据库版）：** 在Settings > AI > MCP Server中启用，监听`http://127.0.0.1:12315/mcp`。文档以LM Studio为客户端示例，因此其中的本地模型可以操作你的图谱。在那里创建授权令牌并启动服务器，然后以`Authorization: Bearer <token>`形式提供给客户端。',
          '**logseq-copilot（文件型）：** jarodise开发的聊天插件，自2025年1月10日起未更新，也未标注支持数据库图谱，请配合Logseq OG使用。',
          '**设置：** 从Marketplace安装“Logseq Copilot”，将API Endpoint设为`http://localhost:11434/v1`，API Key填任意非空内容，填写模型名（如`qwen3.5:4b`），点击Verify Connection。',
          '**用法：** 在块上执行`/copilot`或按Ctrl+Shift+H。自定义提示词有`/copilot1`到`/copilot3`三个。回答插入为子块。若块中只有一个`[[页面链接]]`，插件会发送该页面内容。',
          '**语义搜索（文件型）：** [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search)使用Ollama本地嵌入。最后更新为2026年3月19日，已超过三个月。',
          '**其他插件：** ollama-logseq增加`/ollama`命令（最后更新2025年2月3日）。请确认每个插件把数据发到哪里：部分RAG插件会把嵌入交给云服务。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '安装前请备份图谱并查看最近的发布日期。这里提到的Logseq AI插件多数已超过三个月未更新。',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: '用Ollama的Joplin AI：内置功能与Jarvis插件',
        content: '**单条笔记先用Joplin自带的AI；需要基于大量笔记回答时再加Jarvis。** 内置功能为测试版，仅限桌面端，默认关闭。',
        items: [
          '**内置[AI聊天](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md)：** Settings → AI → Enable AI features，选择兼容OpenAI的提供方，填`http://localhost:11434/v1`连接Ollama，再点Test AI configuration。私有网络地址无需密钥；`.local`名称按远程处理，远程提供方另有默认关闭的开关。',
          '**聊天面板：** macOS按Cmd+Shift+I，其他系统按Ctrl+Alt+I。只处理当前笔记或选中内容，需要Markdown编辑器，重启后不保留对话记录。',
          '**内置语义搜索：** 用约140MB的模型在本机运行。索引不同步，每5分钟约处理100条笔记，1万条约需8小时。Intel芯片Mac、移动端和命令行版不支持。',
          '**MCP服务器：** 默认关闭，所有工具在你允许之前都不可用。',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0**（作者Alon Bukai，2026年12月13日）：针对单条笔记或整个笔记库聊天（“Chat with your notes”）、相关笔记、研究、选区编辑和自动补全。带`jarvis-exclude`标签的笔记会被排除。安装方法：打开Tools → Options → Plugins（macOS在Joplin设置中），搜索Jarvis并点击Install，然后重启Joplin。笔记对话位于Tools → Jarvis → Chat with your notes。',
          '**让Jarvis聊天走Ollama：** 将Chat: Model设为“(online) OpenAI or compatible: custom model”，填任意API密钥和模型ID，端点填`http://127.0.0.1:11434/v1/chat/completions`，选择对话模型，超时设为600。',
          '**让Jarvis嵌入走Ollama：** 将Notes: Semantic similarity model设为“(offline) Ollama”，ID填`nomic-embed-text`，端点填`http://127.0.0.1:11434/api/embed`。OLLAMA_MAX_LOADED_MODELS应大于1，让两个模型保持加载。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis的默认聊天模型在云端，用于私密笔记前请先改掉。桌面端把嵌入存在本地数据库；移动端必须存在笔记属性中，数据库会增大约10%，同步也变慢。',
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
          '**Logseq OG + logseq-copilot架构：** Logseq作为本地应用运行，插件把提示词发给本地Ollama，除非你配置云端提供方，否则内容不会到达第三方。',
          '**Joplin + Jarvis 架构：** Joplin 作为本地应用运行，Jarvis 将提示词发送至您的本地 Ollama，嵌入生成本地运行，除非您在 Jarvis 中明确配置云端提供商，否则没有笔记内容到达第三方。',
          '**数据驻留：** 使用Logseq或Joplin + Ollama时，AI处理在您的设备上处理笔记内容；您开启的同步服务仍会收到副本。',
          '**审计记录：** 设置完成后观察网络流量（Wireshark、Little Snitch等），确认没有请求把笔记内容发给云服务。可能仍有其他流量，例如更新检查或Joplin的定位查询。',
          '**子处理方风险：** Notion AI 依赖 Notion 子处理方页面列出的模型提供商，每一家都是需要额外审查的第三方。Logseq 和 Joplin + Ollama 在 AI 层没有子处理方。',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'Logseq与Joplin连接本地Ollama时，AI处理留在本机；Notion AI使用云端。',
        callouts: [
          {
            type: 'tip',
            text: '检验“我的笔记应用是否私密”最直接的方法是断网后使用AI。Logseq OG + logseq-copilot + Ollama的AI请求不需要联网；Joplin内置AI或Jarvis + Ollama在模型下载后同样如此；Notion AI离线无法使用。',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: '不依赖厂商云的同步',
        content: '**两者都可以在厂商无法读取笔记的情况下同步，但选项不同。** Logseq取决于图谱类型。',
        items: [
          '**Logseq OG（文件型）：** 用Git、[Syncthing](https://syncthing.net)或iCloud Drive同步Markdown文件夹。Syncthing让设备直接互联。Logseq OG还内置Git自动提交设置，会按设定间隔提交；推送到远程仓库需自行配置。',
          '**Logseq Sync（数据库型）：** 面向Open Collective的backer（每月5美元）和sponsor（每月15美元）的付费功能，用加密密码保护。文档称也可自建。',
          '**Joplin同步目标：** Joplin Cloud、Nextcloud、S3、WebDAV、Dropbox、OneDrive或本地文件夹。',
          '**Joplin Cloud价格（2026年12月19日核对）：** Basic每月2.99欧元（2GB），Pro 5.99欧元（30GB），Pro 100GB 9.99欧元，Teams每用户7.99欧元（至少两人）。年付更便宜。',
          '**Joplin Server：** 按Joplin Server Personal Use License自建。组织需要Joplin Server Business，年付每用户每月2.50至3.33欧元，视规模而定。',
          '**加密：** Joplin默认不启用端到端加密。首次与第三方服务同步前请开启。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '同步不等于备份。另存一份导出文件（Joplin可用JEX），避免同步出错影响唯一副本。',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: '移动端：能做什么与不能做什么',
        content: '**手机上的AI功能有限。** Joplin内置AI仅限桌面端，插件支持在安卓和iOS上不同。',
        items: [
          '**安卓版Joplin：** 可以安装插件，包括从文件安装。Jarvis声明支持移动端，需要Joplin 3.3或更高版本。',
          '**iOS版Joplin：** 只提供标记为推荐的插件。Jarvis不在其中，请按无法使用考虑。',
          '**手机上的Jarvis：** 模型总要在某处运行。使用电脑上的Ollama时，手机需要能访问它，数据库需使用笔记属性方式。',
          '**Logseq移动版：** 有iOS和安卓应用，但我们没有找到上述AI插件能在其中运行的说明。请按在电脑上用AI来安排。',
          '**简单做法：** 手机记录，电脑处理。',
          '**如果必须在手机上用AI：** 试试[Obsidian Mobile](https://obsidian.md)配合家中网络里的Ollama。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '不要为了手机访问而把Ollama暴露到公网。请使用家庭网络或Tailscale等私有VPN。',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'AI治理与数据主权',
        content: '**本地方案中，AI处理这一步不会把笔记交给模型提供商，需要说明的数据流因此更短。** 但是否合规不只取决于架构：同步服务、云端模型和会联网的插件需要分别评估，具体结论请咨询专业人士。',
        items: [
          '**中国（《数据安全法》《个人信息保护法》）：** 《数据安全法》自2021年9月1日起施行。处理重要数据或个人信息时，请按数据类型判断境内存储和出境要求；仅在本机推理时，AI处理不产生数据出境。',
          '**亚太地区：** 各国家和地区的数据跨境规定不同，请按业务所在地逐一确认。',
          '**企业部署：** 银行、医院和律师事务所还须遵守内部制度和行业监管要求。自托管Joplin Server可部署在阿里云、腾讯云、华为云等境内基础设施上，组织使用需Business版。',
          '**数据本地化：** 使用云端AI时要评估跨境传输；把模型放在本机，可以避免AI环节的跨境传输。',
          '**删除可验证性：** 使用Notion AI时，已删除内容可能在保留期内仍留在AI提供商处（Notion称非Enterprise方案最多30天）。本地Ollama下，删除就是删除你自己的文件，备份和同步副本也由你管理。',
          '**可审计性：** 抓包确认AI使用期间没有发送笔记内容的外联请求并记录结果。云端AI服务则依赖供应商的审计报告。',
          '**境内同步：** 如需服务器同步，可自托管在境内。使用Joplin Cloud或Logseq Sync等托管服务前，请先确认数据存放位置。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '向合规部门说明时，用一张图标明在哪台设备处理、同步到哪里，沟通会更顺畅。',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: '从 Notion AI 迁移到 Logseq 或 Joplin',
        content:
          '**Notion提供原生Markdown导出，Logseq和Joplin都能导入；能保留多少结构取决于页面内容，请先用样本测试。** 迁移是一次性的导出和导入，不是持续同步。一旦停止使用Notion AI，这些功能就不会再发出新的请求。',
        numberedItems: [
          '**从Notion导出：** Settings → Workspace → General → “Export all workspace content” → “Markdown & CSV” → 下载ZIP。每个页面一个.md文件，子页面放在文件夹中。',
          '**解压和清理：** Notion 的导出在文件名中使用长页面 ID 后缀（例如，`My Page 1f8b2a3c4d5e6f7g8h9i.md`）。如果文件名对您的新工具重要，运行快速重命名脚本删除 ID。',
          '**导入Logseq：** Logseq OG把解压后的文件复制到图谱的`pages/`文件夹；数据库版使用其Markdown图谱导入功能。请检查嵌套列表。',
          '**导入Joplin：** File → Import → “MD - Markdown (directory)” → 选择解压文件夹。每个.md文件生成一条笔记。折叠列表和嵌套块的显示可能不同，请检查。',
          '**验证迁移：** 抽查 10–20 页——确认内容、链接和标签保留。如果您大量使用过 Notion 数据库，CSV 导出是单独的；Logseq 和 Joplin 都将其作为扁平文件而非结构化数据库处理，因此请规划一些手动重构。',
          '**停用Notion AI：** 在工作区关闭AI功能，如果为此付费请检查套餐。之后的AI在新应用中进行。',
          '**检验隐私：** 模型下载完成后断开网络 → 在新应用中运行AI → 确认可用。',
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
        title: '工作流示例：日记、会议、研究',
        content: '**三种与现有功能相符的用法。** 两种用Joplin，一种用Logseq。',
        items: [
          '**会议记录（Joplin）：** 边开会边记要点，打开聊天面板，针对当前笔记提取决定和待办，把正确的内容写回笔记。',
          '**研究（Joplin加Jarvis）：** 把资料放进一个笔记本，让Jarvis建立索引，再用“Chat with your notes”查哪些笔记涉及某个主题，并打开核对。',
          '**日记（Logseq OG）：** 白天随手记录，对某个块运行`/copilot`要求简短总结。插件发送的是块文本，所以要包含内容或链接页面。',
          '**周回顾：** 每次提示链接一个日记页，自己汇总；插件不会自动收集一周内容。',
          '**数据库图谱加MCP：** 连接LM Studio等本地MCP客户端提问。任何写入操作先检查再允许。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '把模型输出当作草稿。小型本地模型可能遗漏或编造细节，请对照笔记核实。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**让Jarvis保持默认云端模型。** 索引私密笔记前，把聊天和嵌入都改为Ollama。',
          '**在数据库图谱上装logseq-copilot。** 它未标注支持，请用于Logseq OG，或改用MCP服务器。',
          '**把Jarvis嵌入指向`/v1`。** Ollama的嵌入端点是`/api/embed`，聊天用`/v1/chat/completions`。',
          '**让另一台电脑访问`localhost`。** localhost指当前这台机器。请使用运行Ollama那台电脑的局域网地址，且仅限可信网络。要允许访问，请在运行Ollama的电脑上设置`OLLAMA_HOST=0.0.0.0:11434`并重启Ollama。注意：这会让局域网内所有人都能访问Ollama。',
          '**以为已经加密。** Joplin的端到端加密需要自己开启。',
          '**从不检查网络流量。** 防火墙或Wireshark能看出请求发往哪里。Joplin默认还会保存笔记位置并查询定位服务，不需要请关闭。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          'Logseq: [代码仓库](https://github.com/logseq/logseq), [数据库版说明](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [AI聊天](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [聊天面板](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [语义搜索](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [插件](https://joplinapp.org/help/apps/plugins/), [套餐价格](https://joplinapp.org/plans/).',
          'Jarvis: [仓库、指南与移动端说明](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [代码仓库](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [模型库](https://ollama.com/library), [版本发布](https://github.com/ollama/ollama/releases).',
          'Notion: [AI安全做法](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Logseq和Joplin的主要区别是什么？',
            a: 'Logseq是带链接块和日记的大纲工具。Joplin用笔记本和标签管理Markdown文档，同步目标很多。AI方面，Joplin有内置功能和Jarvis，Logseq依靠MCP或插件。',
          },
          {
            q: '对AI用户来说，Logseq能替代Notion吗？',
            a: '文字和日记大部分可以，但无法原样替代Notion数据库，AI配置也比Joplin麻烦。请先用页面副本试验。',
          },
          {
            q: 'Joplin支持本地大模型吗？',
            a: '支持。3.7版起桌面端内置AI聊天可指向Ollama服务器，Jarvis的聊天和嵌入也能用Ollama。',
          },
          {
            q: '不经厂商云同步，哪个更方便？',
            a: 'Joplin现成选项更多，包括Nextcloud、WebDAV、S3和Joplin Server。Logseq OG图谱是文件夹，可用Git或Syncthing同步。',
          },
          {
            q: '能从Notion迁到Logseq并保留AI吗？',
            a: '内容可以迁移，Notion AI功能不会跟着走。导出Markdown和CSV后导入，再在新应用里配置本地模型。',
          },
          {
            q: 'Logseq能离线使用吗？',
            a: '安装并下载模型后，桌面端和本地模型不需要联网。同步和任何云端模型需要网络。',
          },
          {
            q: 'Joplin的AI插件有Obsidian成熟吗？',
            a: 'Obsidian的AI插件更多。Joplin较少，但Jarvis仍在维护（0.15.0，2026年12月13日），而且Joplin自带AI。',
          },
          {
            q: '带AI的日记哪个更好？',
            a: 'Logseq内置日记。但logseq-copilot自2025年1月10日起未更新；如果AI比日记重要，选Joplin。',
          },
          {
            q: '能在多台设备上用同一批笔记吗？',
            a: '可以，两者都能同步。但AI并非处处可用，Joplin内置AI仅限桌面端。',
          },
          {
            q: '手机版Joplin或Logseq能用AI插件吗？',
            a: '安卓版Joplin可装插件，iOS只有推荐插件。我们没有找到Logseq的AI插件在手机上可用的说明。',
          },
          {
            q: '本地方案比Notion AI更安全吗？',
            a: '它让模型提供商不再经手：用Ollama时文本在本机处理。Notion AI按Notion的条款把内容发给模型提供商。设备安全和同步设置仍然重要。',
          },
          {
            q: 'Logseq支持对整个图谱做RAG吗？',
            a: '我们未发现内置功能。文件型图谱有社区语义搜索插件（最后更新2026年3月19日）。Joplin的Jarvis可对笔记库提问。',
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
          '[用本地AI代理替代Zapier：5个工作流（2026）](/zh/power-local-llm/replace-zapier-with-local-ai-agents) ——为减少SaaS依赖的读者准备的相关替代方案。',
          '[Khoj 2026评测:自托管AI第二大脑](/zh/power-local-llm/khoj-ai-second-brain-review) ——一款采用 AGPL 许可、原生同步 Obsidian 和 Notion 的 AI 第二大脑,值得与 Logseq/Joplin 方案对比。',
          '[2026年最佳本地大模型](/zh/local-llms/best-local-llms-2026) ——为Joplin内置AI、Jarvis和Logseq插件挑选模型。',
          '[本地 LLM 软件目录 2026](/zh/directory) ——Logseq、Joplin、Ollama、logseq-copilot 和 Jarvis 的目录条目，含许可和链接。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-ar.webp',
    title: '⁨Logseq⁩ و⁨Joplin⁩ مع نماذج اللغة المحلية: ملاحظات ذكية بدون مزامنة سحابية (⁨2026⁩)',
    seoTitle: '⁨Logseq⁩ أم ⁨Joplin⁩: نموذج محلي مع ⁨Ollama⁩ (⁨2026⁩)',
    intro: '[Logseq](https://logseq.com) و[Joplin](https://joplinapp.org) تطبيقا ملاحظات مفتوحا المصدر يمكن لكليهما العمل مع نموذج محلي في [Ollama](https://ollama.com)، لكن ليس بالقدر نفسه. منذ الإصدار 3.7 يتضمن Joplin دردشة ذكاء اصطناعي مدمجة وبحثاً دلالياً على الجهاز (تجريبي، على سطح المكتب)، إضافة إلى ملحق Jarvis الذي ما زال يُصان. لم نجد دردشة ذكاء اصطناعي مدمجة في توثيق Logseq: فإصدار قاعدة البيانات يوفر خادم MCP، وملحقات الدردشة موجهة لرسوم الملفات ولم تُحدَّث منذ مدة. يقارن هذا الدليل بينهما ويعرض إعدادات Ollama والمزامنة والهاتف والانتقال من Notion.',
    metaDescription: '⁨Logseq⁩ مقابل ⁨Joplin⁩ للذكاء الاصطناعي المحلي: ميزات ⁨Joplin⁩ المدمجة وملحق ⁨Jarvis⁩، حدود ملحقات ⁨Logseq⁩، إعدادات ⁨Ollama⁩ والمزامنة.',
    twitterDescription: 'Logseq وJoplin مع نموذج محلي: Joplin بميزات مدمجة وJarvis، وLogseq بخادم MCP وملحقات قديمة. الإعدادات والمزامنة والهاتف.',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: ['حاسوب بذاكرة 8 جيجابايت للنماذج الصغيرة', 'حاسوب بذاكرة 16 جيجابايت لنماذج فئة 9B'],
    audience: 'مستخدمو تطبيقات الملاحظات مفتوحة المصدر، والعاملون المهتمون بالخصوصية، والمستخدمون الخاضعون لـGDPR، ومن يغادرون Notion AI، ومحبو اليوميات الذين يريدون الذكاء الاصطناعي دون إرسال ملاحظاتهم إلى مزود سحابي.',
    readTime: '13 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ملحق Logseq Joplin LLM محلي',
    targetKeywords: [
      'logseq vs joplin',
      'logseq مقابل joplin',
      'logseq ollama',
      'joplin ذكاء اصطناعي محلي',
      'joplin jarvis',
      'دردشة joplin',
      'ملحق ذكاء اصطناعي logseq',
      'بديل notion ai',
    ],
    leadAnswerBlock: '**للذكاء الاصطناعي المحلي يُعد Joplin الخيار الأوضح: دردشة مدمجة (تجريبية، على سطح المكتب) وملحق Jarvis، وكلاهما يعمل مع Ollama.** اختر Logseq للمخططات واليوميات؛ فملحق logseq-copilot لم يُحدَّث منذ 10 يناير 2025.',
    quickAnswerTop: {
      ar: {
        question: 'Logseq أم Joplin لنموذج لغوي محلي خاص؟',
        answer: 'Joplin إذا كان الذكاء الاصطناعي أولويتك: دردشته المدمجة (تجريبية، على سطح المكتب) تقبل خادم Ollama، ويضيف Jarvis الدردشة على مجموعة ملاحظاتك. Logseq يناسب المخططات واليوميات، ويعتمد في الذكاء الاصطناعي على خادم MCP في إصدار قاعدة البيانات وعلى ملحقات المجتمع لرسوم الملفات.',
        bullets: [
          'ميزات Joplin المدمجة: دردشة حول الملاحظة المفتوحة وبحث دلالي على جهازك، وهي متوقفة حتى تفعّلها.',
          'Jarvis 0.15.0 (13 ديسمبر 2026): دردشة مع ملاحظاتك عبر Ollama.',
          'Logseq: لم يُحدَّث logseq-copilot منذ 10 يناير 2025.',
          'عنوان Ollama: http://localhost:11434/v1.',
          'نماذج الدردشة: qwen3.5:4b مع ذاكرة 8 جيجابايت، وqwen3.5:9b أو gemma4:e4b مع 16.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: 'النقاط الأساسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'حقائق سريعة',
        anchor: '#quick-facts',
      },
      {
        label: 'Logseq وJoplin دون ذكاء اصطناعي',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: 'أيهما تختار؟',
        anchor: '#which-tool',
      },
      {
        label: 'جدول مقارنة الذكاء الاصطناعي',
        anchor: '#comparison-table',
      },
      {
        label: 'خيارات الذكاء الاصطناعي في Logseq',
        anchor: '#logseq-ai',
      },
      {
        label: 'الذكاء الاصطناعي في Joplin: المدمج وJarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'الخصوصية مقارنة بـNotion AI',
        anchor: '#vs-notion',
      },
      {
        label: 'المزامنة',
        anchor: '#sync',
      },
      {
        label: 'الهاتف',
        anchor: '#mobile',
      },
      {
        label: 'GDPR وإقامة البيانات',
        anchor: '#gdpr',
      },
      {
        label: 'الانتقال من Notion',
        anchor: '#notion-migration',
      },
      {
        label: 'أمثلة على سير العمل',
        anchor: '#workflows',
      },
      {
        label: 'أخطاء شائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**للذكاء الاصطناعي، Joplin هو الخيار الأوضح.** أضاف الإصدار 3.7 دردشة مدمجة وبحثاً دلالياً على الجهاز (تجريبياً على سطح المكتب)، ويضيف Jarvis الدردشة على مجموعة الملاحظات.',
          '**Logseq هو خيار المخططات واليوميات.** إصدار قاعدة البيانات (تجريبي) فيه خادم MCP، وملحقات مثل logseq-copilot تعمل مع رسوم الملفات.',
          '**التطبيقان مفتوحا المصدر برخصة AGPL-3.0.** لـJoplin Server رخصة استخدام شخصي خاصة، وتحتاج المؤسسات إلى نسخة Business المدفوعة.',
          '**تبقى خطوة الذكاء الاصطناعي على جهازك** فقط إذا أشار التطبيق إلى Ollama لا إلى نموذج سحابي. ويستخدم Jarvis افتراضياً نموذج دردشة سحابياً.',
          '**الهاتف مختلف.** يثبّت Joplin على أندرويد الملحقات، ولا يعرض على iOS سوى الموصى بها، وميزاته المدمجة لسطح المكتب فقط.',
          '**المزامنة منفصلة عن الذكاء الاصطناعي.** يزامن Joplin عبر Joplin Cloud أو WebDAV أو Nextcloud أو S3 أو Dropbox أو OneDrive أو مجلد، والتشفير من الطرف إلى الطرف تفعّله بنفسك.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**لم يُحدَّث logseq-copilot منذ 10 يناير 2025.** قد لا يكون الملحق مُصاناً. تأكد أنه يعمل مع إصدار Logseq لديك قبل الاعتماد عليه.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**الإصدارات التي تحققنا منها في 19 ديسمبر 2026:** Logseq 2.0.4 Beta (4 ديسمبر، وحُدّث المستودع في 18)؛ Joplin 3.7.24 المستقر (19 نوفمبر) و3.8.6 التمهيدي (18 ديسمبر).',
          '**الملحقات:** Jarvis 0.15.0 (13 ديسمبر 2026، AGPL-3.0)؛ logseq-copilot 0.7.5 (آخر تغيير 10 يناير 2025، MIT وفق ملف package.json).',
          '**مشغّل النماذج:** Ollama (رخصة MIT، الإصدار 0.40.24 في 17 ديسمبر 2026) أو خادم متوافق مع OpenAI مثل [LM Studio](https://lmstudio.ai).',
          '**نماذج الدردشة:** qwen3.5:4b (نحو 3.3 جيجابايت) مع ذاكرة 8 جيجابايت؛ وqwen3.5:9b أو gemma4:e4b (من نحو 6.6 جيجابايت) مع 16. اختبر العربية على ملاحظاتك.',
          '**نماذج التضمين:** nomic-embed-text أو mxbai-embed-large لـJarvis. يحمّل البحث الدلالي المدمج في Joplin نموذجه الخاص بنحو 140 ميجابايت.',
          '**التراخيص:** تطبيقا Logseq وJoplin برخصة AGPL-3.0، وJarvis برخصة AGPL-3.0، وOllama برخصة MIT.',
          '**المزامنة المدفوعة:** تتطلب Logseq Sync لرسوم قاعدة البيانات دعماً شهرياً عبر Open Collective بقيمة 5 دولارات (backer) أو 15 دولاراً (sponsor). ويبدأ Joplin Cloud من 2.99 يورو شهرياً (تحققنا في 19 ديسمبر 2026).',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'Logseq وJoplin: الفروق خارج الذكاء الاصطناعي',
        content: '**Logseq محرر مخططات: كل سطر كتلة يمكن ربطها والإشارة إليها. أما Joplin فتطبيق دفاتر: كل ملاحظة مستند Markdown مع وسوم.** انتقل Logseq 2.0 إلى رسوم قاعدة البيانات، ويصفها مطوروه بأنها تجريبية مع خطر فقدان البيانات، فاحتفظ بنسخ احتياطية. وتستمر نسخة ملفات Markdown منفصلة باسم [Logseq OG](https://github.com/logseq/og).',
        columns: ['الميزة', 'Logseq', 'Joplin'],
        rows: [
          {
            'الميزة': 'نموذج الملاحظات',
            Logseq: 'مخطط كتل مترابطة',
            Joplin: 'مستندات ودفاتر ووسوم',
          },
          {
            'الميزة': 'التخزين',
            Logseq: 'قاعدة بيانات (2.0)؛ Markdown في OG',
            Joplin: 'قاعدة محلية؛ تصدير Markdown/JEX',
          },
          {
            'الميزة': 'الروابط والرسم',
            Logseq: 'روابط خلفية ورسم مدمجان',
            Joplin: 'روابط بين الملاحظات؛ الرسم بملحق',
          },
          {
            'الميزة': 'الهاتف',
            Logseq: 'تطبيقا iOS وأندرويد',
            Joplin: 'تطبيقا iOS وأندرويد',
          },
          {
            'الميزة': 'المزامنة الرسمية',
            Logseq: 'Logseq Sync (مدفوعة)',
            Joplin: 'Joplin Cloud (مدفوعة)',
          },
          {
            'الميزة': 'مزامنة أخرى',
            Logseq: 'ملفات OG: Git وSyncthing',
            Joplin: 'WebDAV وNextcloud وS3 وغيرها',
          },
          {
            'الميزة': 'الرخصة',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0 (الخادم يختلف)',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq أم Joplin: أيهما تختار؟',
        content: '**اختر Joplin إذا أردت ذكاءً اصطناعياً بإعداد قليل وملاحظات طويلة، واختر Logseq إذا كنت تفكر بالمخططات وتكتب يوميات.** الفرق الأكبر في الذكاء الاصطناعي: Joplin له ميزاته الخاصة، وLogseq يعتمد على MCP أو ملحقات المجتمع.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin مناسب للذكاء الاصطناعي المحلي على ملاحظات بشكل مستندات، وLogseq للمخططات واليوميات مع خيارات أضيق.',
          },
          {
            type: 'plain-terms',
            text: 'كلاهما يحفظ الملاحظات على حاسوبك ويمكنه محادثة نموذج يعمل عليه أيضاً. Joplin أزراره جاهزة. أما Logseq فيحتاج إضافة أو أداة خارجية: توقع إعداداً أطول وتأكد أن الإضافة ما زالت تُصان.',
          },
        ],
        decisionBlock: {
          title: 'القرار: Logseq أم Joplin؟',
          localIf: [
            'دردشة على ملاحظة واحدة دون ملحقات ← ميزات Joplin المدمجة',
            'أسئلة على ملاحظات كثيرة ← Joplin مع Jarvis',
            'ملاحظات طويلة ومزامنة مشفرة ← Joplin',
            'يوميات بالكتل ← Logseq',
            'قراءة رسم قاعدة بيانات بعميل MCP ← Logseq وخادم MCP',
            'ملفات Markdown عادية على القرص ← Logseq OG',
          ],
          cloudIf: [
            'تحتاج الذكاء الاصطناعي على iPhone ← لا يغطيه أيٌّ منهما جيداً؛ جرّب أولاً',
            'تحرير مشترك فوري لملاحظة ← استخدم محرراً تعاونياً',
            'تحتاج أقوى النماذج ← الخدمة السحابية تتفوق عادةً على نموذج محلي صغير',
          ],
          quick: [
            'الذكاء الاصطناعي أولاً: Joplin',
            'المخططات واليوميات أولاً: Logseq',
            'الاثنان: اليوميات في Logseq والمراجع في Joplin',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'يمكنك استخدام الاثنين: سجّل في يوميات Logseq وانقل ما يبقى إلى Joplin. لا توجد قاعدة مشتركة، فحدّد أين يبقى الأصل.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'جدول مقارنة الذكاء الاصطناعي والمزامنة',
        content: '**قارن أربعة أمور: الميزات المدمجة، والملحقات، والمزامنة، والهاتف.** أُدرج Obsidian للمقارنة، ودليله مرتبط في النهاية.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin له ميزات مدمجة وJarvis؛ وLogseq له MCP وملحقات؛ وObsidian صاحب أوسع تشكيلة ملحقات ذكاء اصطناعي بين الثلاثة.',
          },
        ],
        columns: ['الأداة', 'خيارات الذكاء الاصطناعي', 'المزامنة (دون سحابة المورد)', 'الهاتف', 'الأنسب لـ'],
        rows: [
          {
            'الأداة': '[Logseq](https://logseq.com)',
            'خيارات الذكاء الاصطناعي': 'خادم MCP (قاعدة البيانات)؛ ملحقات (رسوم الملفات)',
            'المزامنة (دون سحابة المورد)': 'OG: Git وSyncthing وiCloud. القاعدة: Sync خاص',
            'الهاتف': 'تطبيقات؛ ملحقات الذكاء غير موثقة',
            'الأنسب لـ': 'المخططات واليوميات',
          },
          {
            'الأداة': '[Joplin](https://joplinapp.org)',
            'خيارات الذكاء الاصطناعي': 'دردشة وبحث مدمجان (تجريبي، سطح المكتب)؛ Jarvis',
            'المزامنة (دون سحابة المورد)': 'WebDAV وNextcloud وS3 وJoplin Server ومجلد',
            'الهاتف': 'ملحقات على أندرويد؛ الموصى بها فقط على iOS',
            'الأنسب لـ': 'ملاحظات Markdown وذكاء محلي',
          },
          {
            'الأداة': '[Obsidian](https://obsidian.md) (للمقارنة)',
            'خيارات الذكاء الاصطناعي': 'Smart Connections وCopilot وText Generator وLocal GPT وBMO Chatbot',
            'المزامنة (دون سحابة المورد)': 'Git وSyncthing وiCloud Drive',
            'الهاتف': 'معظم الملحقات تعمل؛ يلزم وصول LAN إلى Ollama',
            'الأنسب لـ': 'من يريد ملحقات كثيرة',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'الذكاء المحلي في Logseq وJoplin: ميزات مدمجة وJarvis مقابل خادم MCP وملحقات.',
        callouts: [
          {
            type: 'tip',
            text: 'جرّب على هاتفك قبل الاختيار. دعم الملحقات ليس واحداً على أندرويد وiOS.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'إعداد ملحق الذكاء الاصطناعي في Logseq مع Ollama (وMCP)',
        content: '**في Logseq طريقان للذكاء الاصطناعي المحلي: خادم MCP في إصدار قاعدة البيانات، وملحقات رسوم الملفات.** لم نجد دردشة أو بحثاً دلالياً مدمجَين في التوثيق. وإصدار قاعدة البيانات ما زال تجريبياً. مع Logseq OG وملحق البحث الدلالي أدناه يمكن أن يعمل رسم Markdown لديك قاعدةَ معرفة محلية.',
        items: [
          '**خادم MCP (قاعدة البيانات):** فعّله من Settings > AI > MCP Server. يستمع على `http://127.0.0.1:12315/mcp`، ويذكر التوثيق LM Studio عميلاً، فيستطيع نموذج محلي هناك التعامل مع رسمك. أنشئ هناك رمز تفويض، وشغّل الخادم، ومرّر الرمز إلى العميل بالصيغة `Authorization: Bearer <token>`.',
          '**logseq-copilot (رسوم الملفات):** ملحق دردشة من jarodise لم يُحدَّث منذ 10 يناير 2025، ولا يُعلن دعمه لرسوم قاعدة البيانات؛ استخدمه مع Logseq OG.',
          '**الإعداد:** ثبّت "Logseq Copilot" من Marketplace، واضبط API Endpoint على `http://localhost:11434/v1`، وأدخل أي API Key غير فارغ واسم النموذج (مثل `qwen3.5:4b`) ثم Verify Connection.',
          '**الاستخدام:** شغّل `/copilot` على كتلة أو اضغط Ctrl+Shift+H. هناك ثلاثة أوامر مخصصة من `/copilot1` إلى `/copilot3`. يُدرج الرد ككتلة فرعية. وإذا كانت الكتلة `[[رابط صفحة]]` فقط أرسل الملحق محتوى تلك الصفحة.',
          '**البحث الدلالي (رسوم الملفات):** يستخدم [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search) تضمينات Ollama المحلية. آخر تغيير في 19 مارس 2026، أي منذ أكثر من ثلاثة أشهر.',
          '**ملحقات أخرى:** يضيف ollama-logseq الأمر `/ollama` (آخر تغيير 3 فبراير 2025). تحقق من وجهة كل ملحق، فبعض ملحقات RAG ترسل التضمينات إلى خدمة سحابية.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'قبل التثبيت انسخ رسمك احتياطياً وانظر تاريخ آخر إصدار. معظم ملحقات Logseq للذكاء الاصطناعي المذكورة هنا لم تتغير منذ أكثر من ثلاثة أشهر.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'ذكاء Joplin مع Ollama: المدمج وملحق Jarvis',
        content: '**ابدأ بميزات Joplin لملاحظة واحدة، وأضف Jarvis عندما تريد إجابات من ملاحظات كثيرة.** الميزات المدمجة تجريبية ولسطح المكتب فقط ومتوقفة افتراضياً.',
        items: [
          '**[الدردشة المدمجة](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md):** من Settings → AI → Enable AI features، اختر مزوداً متوافقاً مع OpenAI وضع `http://localhost:11434/v1` لـOllama ثم Test AI configuration. عناوين الشبكة الخاصة لا تحتاج مفتاحاً، وأسماء `.local` تُعد بعيدة، وللمزودين البعيدين مفتاح منفصل متوقف افتراضياً.',
          '**لوحة الدردشة:** Cmd+Shift+I على macOS أو Ctrl+Alt+I على غيره. تعمل على الملاحظة المفتوحة أو التحديد فقط، وتحتاج محرر Markdown، ولا تحفظ السجل بعد إعادة التشغيل.',
          '**البحث الدلالي المدمج:** على جهازك بنموذج نحو 140 ميجابايت. لا يُزامَن الفهرس، ويعالج نحو 100 ملاحظة كل 5 دقائق، أي نحو 8 ساعات لعشرة آلاف. غير متاح على ماك Intel والهاتف وسطر الأوامر.',
          '**خادم MCP:** متوقف افتراضياً، وكل أدواته معطلة حتى تسمح بها.',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0** من Alon Bukai (13 ديسمبر 2026): دردشة على ملاحظة أو المجموعة ("Chat with your notes")، وملاحظات مرتبطة، وبحث، وتحرير التحديد، والإكمال التلقائي. تُستثنى الملاحظات بوسم `jarvis-exclude`. للتثبيت: من Tools → Options → Plugins (وعلى macOS من إعدادات Joplin) ابحث عن Jarvis واضغط Install ثم أعد تشغيل Joplin. تجد الدردشة مع الملاحظات في Tools → Jarvis → Chat with your notes.',
          '**دردشة Jarvis مع Ollama:** اضبط Chat: Model على "(online) OpenAI or compatible: custom model"، وأدخل أي مفتاح API ومعرّف النموذج، والنقطة `http://127.0.0.1:11434/v1/chat/completions`، واختره نموذج محادثة، والمهلة 600.',
          '**تضمينات Jarvis مع Ollama:** اضبط Notes: Semantic similarity model على "(offline) Ollama" بالمعرّف `nomic-embed-text` والنقطة `http://127.0.0.1:11434/api/embed`. أبقِ OLLAMA_MAX_LOADED_MODELS أكبر من 1 ليبقى النموذجان محمّلين.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'يبدأ Jarvis بنموذج دردشة سحابي، فغيّر الإعداد قبل استخدامه مع ملاحظات خاصة. على سطح المكتب يخزّن التضمينات في قاعدة محلية، وعلى الهاتف يجب تخزينها في خصائص الملاحظات، فتكبر القاعدة نحو 10% وتبطؤ المزامنة.',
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
          '**بنية Logseq OG مع logseq-copilot:** يعمل Logseq محلياً ويرسل الملحق الطلبات إلى Ollama المحلي، ولا يصل المحتوى إلى طرف ثالث ما لم تضبط مزوداً سحابياً.',
          '**هندسة Joplin + Jarvis:** يعمل Joplin كتطبيق محلي، يُرسل Jarvis الموجّهات إلى Ollama المحلي الخاص بك، يعمل توليد التضمينات محلياً، لا يصل أي محتوى ملاحظات إلى طرف ثالث ما لم تُهيّئ صراحةً موفراً سحابياً في Jarvis.',
          '**إقامة البيانات:** مع Logseq أو Joplin + Ollama تعالج خطوة الذكاء الاصطناعي محتوى الملاحظات على جهازك، لكن خدمات المزامنة التي تفعّلها تظل تتلقى نسخاً.',
          '**سجل التدقيق:** بعد الإعداد راقب حركة الشبكة (Wireshark أو Little Snitch) وتأكد أن لا طلب يحمل محتوى الملاحظات إلى خدمة سحابية. قد تظهر حركة أخرى مثل التحديثات أو تحديد موقع Joplin.',
          '**مخاطر المعالجين الفرعيين:** يعتمد Notion AI على موفري النماذج المدرجين في صفحة المعالجين الفرعيين لدى Notion، وكل منهم طرف إضافي تجب مراجعته. لا يوجد لدى Logseq وJoplin + Ollama أي معالجين فرعيين لطبقة الذكاء الاصطناعي.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'مع Ollama على localhost تبقى المعالجة على جهازك، أما Notion AI فيستخدم السحابة.',
        callouts: [
          {
            type: 'tip',
            text: 'أوضح اختبار لخصوصية تطبيقك هو قطع الشبكة ثم استخدام الذكاء. Logseq OG مع logseq-copilot وOllama: لا يحتاج الطلب إنترنت. وكذلك ميزات Joplin أو Jarvis مع Ollama بعد تحميل النماذج. أما Notion AI فلا يعمل دون اتصال.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: 'المزامنة دون سحابة المورد',
        content: '**يمكن للتطبيقين المزامنة دون أن يملك المورد ملاحظاتك بشكل مقروء، لكن الخيارات تختلف.** وفي Logseq تعتمد على نوع الرسم.',
        items: [
          '**Logseq OG (ملفات):** زامن مجلد Markdown عبر Git أو [Syncthing](https://syncthing.net) أو iCloud Drive. يربط Syncthing أجهزتك مباشرة. ولدى Logseq OG أيضاً إعداد مدمج للإيداع التلقائي في Git على فترات محددة، أما الدفع إلى مستودع بعيد فتضبطه بنفسك.',
          '**Logseq Sync (قاعدة البيانات):** ميزة مدفوعة لداعمي Open Collective، backer بخمسة دولارات وsponsor بخمسة عشر شهرياً، محمية بكلمة تشفير. ويقول التوثيق إن الاستضافة الذاتية ممكنة.',
          '**وجهات Joplin:** Joplin Cloud وNextcloud وS3 وWebDAV وDropbox وOneDrive أو مجلد محلي.',
          '**أسعار Joplin Cloud (تحققنا في 19 ديسمبر 2026):** Basic بسعر 2.99 يورو شهرياً (2 جيجابايت)، وPro بسعر 5.99 يورو (30 جيجابايت)، وPro 100 GB بسعر 9.99 يورو، وTeams بسعر 7.99 يورو للمستخدم بحد أدنى اثنين. الاشتراك السنوي أرخص.',
          '**Joplin Server:** يُستضاف ذاتياً برخصة Joplin Server Personal Use License. تحتاج المؤسسات إلى Joplin Server Business، من 2.50 إلى 3.33 يورو للمستخدم شهرياً بالدفع السنوي حسب الحجم.',
          '**التشفير:** التشفير من الطرف إلى الطرف غير مفعّل افتراضياً في Joplin، ففعّله قبل أول مزامنة مع خدمة طرف ثالث.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'المزامنة ليست نسخاً احتياطياً. احتفظ بتصدير منفصل (ملف JEX في Joplin) حتى لا يصيب خلل المزامنة نسختك الوحيدة.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: 'الهاتف: ما يعمل وما لا يعمل',
        content: '**الذكاء الاصطناعي على الهاتف محدود.** ميزات Joplin المدمجة لسطح المكتب فقط، ودعم الملحقات يختلف بين أندرويد وiOS.',
        items: [
          '**Joplin على أندرويد:** يمكن تثبيت الملحقات ومنها من ملف. يعلن Jarvis دعم الهاتف ويتطلب Joplin 3.3 أو أحدث.',
          '**Joplin على iOS:** لا تظهر إلا الملحقات المعلَّمة موصى بها، وJarvis ليس منها فلا تتوقع وجوده.',
          '**Jarvis على الهاتف:** يجب أن يعمل النموذج في مكان ما. لاستخدام Ollama على حاسوبك يلزم وصول شبكي، واستخدام خصائص الملاحظات في القاعدة.',
          '**Logseq على الهاتف:** توجد تطبيقات لـiOS وأندرويد، ولم نجد توثيقاً يفيد بأن ملحقات الذكاء المذكورة تعمل فيها. اعتمد على الحاسوب.',
          '**نمط بسيط:** سجّل على الهاتف وعالج على الحاسوب.',
          '**إن كان الذكاء على الهاتف ضرورياً:** جرّب [Obsidian Mobile](https://obsidian.md) مع Ollama على شبكتك.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لا تعرّض Ollama للإنترنت المفتوح للوصول إليه من الهاتف. استخدم شبكة منزلك أو VPN خاصاً مثل Tailscale.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: 'GDPR وإقامة البيانات في الاتحاد الأوروبي',
        content:
          '**لمستخدمي الاتحاد الأوروبي قد يكون Logseq أو Joplin مع Ollama أسهل تقييماً وفق GDPR من Notion AI.** إذا عمل النموذج على جهاز المسؤول عن المعالجة فلا تضيف خطوة الذكاء معالِجاً ولا نقلاً دولياً. المزامنة والنماذج السحابية والملحقات المتصلة تحتاج مراجعة مستقلة. هذا ليس استشارة قانونية.',
        items: [
          '**المادة 28 (اتفاقيات المعالجين):** مع Notion AI، يعمل Notion كمعالج بموجب ملحق معالجة البيانات (DPA) لديه ويعتمد على معالجين فرعيين للذكاء الاصطناعي، لذا تجب مراجعة DPA وقائمة معالجيه الفرعيين. مع Logseq / Joplin + Ollama، لا يوجد معالج بيانات طرف ثالث — المسؤول فقط يُشغّل برنامجاً محلياً.',
          '**المادة 44 (النقل الدولي):** بحسب الموفرين الذين يستخدمهم Notion لكل طلب، قد يتضمن Notion AI عمليات نقل خارج الاتحاد الأوروبي تتطلب بنوداً تعاقدية قياسية وتقييماً للنقل — راجع DPA وقائمة المعالجين الفرعيين لدى Notion. المعالجة المحلية بـ Ollama تتجنب النقل في خطوة الذكاء الاصطناعي.',
          '**BSI IT-Grundschutz (DACH):** تحقق من الوحدات التي تنطبق على استخدامك للسحابة وعلى أنظمتك المحلية.',
          '**الحق في المحو (المادة 17):** مع Notion AI، قد يبقى المحتوى المحذوف لدى موفري الذكاء الاصطناعي طوال مدة احتفاظ (يذكر Notion حتى 30 يوماً في الخطط غير Enterprise). مع Ollama المحلي، الحذف هو حذف على نظام ملفاتك الخاص، بما في ذلك أي نسخ احتياطية ونسخ مزامنة تتحكم بها.',
          '**قابلية التدقيق:** يمكنك فحص المكدس المحلي بنفسك. التقط حركة الشبكة مرة، وتأكد أن لا طلب يرسل محتوى الملاحظات إلى خدمة سحابية، ووثّق النتيجة. ومع الذكاء السحابي تعتمد على تقارير SOC 2 / ISO 27001 لدى المزود.',
          '**الاستضافة في الاتحاد الأوروبي (إذا احتاجت المزامنة خادماً):** يمكن تشغيل Joplin Server ذاتياً على بنية أوروبية (مثل Hetzner أو OVH أو IONOS). تحقق من مكان تخزين البيانات في أي خدمة مستضافة، ومنها Joplin Cloud وLogseq Sync، قبل الاعتماد عليها.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'يمكن للإعداد المحلي أن يختصر وصف تدفق البيانات، لكن المزامنة والخدمات السحابية تظل بحاجة إلى مراجعة.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'الانتقال من Notion AI إلى Logseq أو Joplin',
        content:
          '**يوفر Notion تصديراً أصلياً بصيغة Markdown يستطيع Logseq وJoplin استيراده؛ ومقدار ما يبقى من البنية يتوقف على صفحاتك، فجرّب عيّنة أولاً.** الانتقال تصدير واستيراد لمرة واحدة لا مزامنة مستمرة. بمجرد توقفك عن استخدام Notion AI لن تصدر عن تلك الميزات طلبات جديدة.',
        numberedItems: [
          '**التصدير من Notion:** Settings → Workspace → General → "Export all workspace content" → "Markdown & CSV" → نزّل ملف ZIP، وفيه ملف .md لكل صفحة ومجلدات للصفحات الفرعية.',
          '**فك الضغط والتنظيف:** يستخدم تصدير Notion لاحقات معرّف صفحة طويلة في أسماء الملفات (مثلاً `My Page 1f8b2a3c4d5e6f7g8h9i.md`). شغّل نصاً برمجياً سريعاً لإعادة التسمية لإزالة المعرّفات إن كانت أسماء الملفات مهمة لأداتك الجديدة.',
          '**الاستيراد إلى Logseq:** في Logseq OG انسخ الملفات إلى مجلد `pages/`؛ وفي إصدار القاعدة استخدم مستورد رسوم Markdown. راجع القوائم المتداخلة.',
          '**الاستيراد إلى Joplin:** File → Import → "MD - Markdown (directory)" → اختر المجلد. تنشأ ملاحظة لكل ملف .md. راجع القوائم القابلة للطي والكتل المتداخلة فقد تظهر مختلفة.',
          '**التحقق من الانتقال:** راجع عشوائياً 10–20 صفحة — تأكد من بقاء المحتوى والروابط والعلامات. إن كنت تستخدم قواعد بيانات Notion بكثافة، فالتصدير CSV منفصل؛ كلٌّ من Logseq وJoplin يتعامل معه كملف مسطح لا كقاعدة بيانات منظمة، لذا خطّط لإعادة هيكلة يدوية.',
          '**إيقاف Notion AI:** عطّل ميزات الذكاء في مساحتك وراجع خطتك إن كنت تدفع لها. يصبح الذكاء في التطبيق الجديد.',
          '**اختبار الخصوصية:** بعد تحميل النماذج اقطع الشبكة ← استخدم الذكاء في التطبيق الجديد ← تأكد أنه يعمل.',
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
        title: 'أمثلة: اليوميات والاجتماعات والبحث',
        content: '**ثلاثة مسارات تتوافق مع ما يفعله كل تطبيق اليوم.** اثنان بـJoplin وواحد بـLogseq.',
        items: [
          '**ملاحظات الاجتماع (Joplin):** سجّل نقاطاً، وافتح لوحة الدردشة، واطلب القرارات والخطوات التالية من الملاحظة المفتوحة، ثم انقل الصحيح منها.',
          '**البحث (Joplin مع Jarvis):** اجمع المصادر في دفتر، ودع Jarvis يبني الفهرس، واسأل عبر "Chat with your notes" أي الملاحظات تتناول موضوعاً، ثم افتحها للتحقق.',
          '**اليوميات (Logseq OG):** اكتب خلال اليوم، وشغّل `/copilot` على كتلة طالباً ملخصاً قصيراً. يرسل الملحق نص الكتلة، فضمّن المادة أو اربط الصفحة.',
          '**مراجعة أسبوعية:** اربط صفحة يوميات واحدة في كل طلب واجمع الملخصات بنفسك؛ فالملحق لا يجمع الأسبوع تلقائياً.',
          '**رسم قاعدة البيانات مع MCP:** اربط عميل MCP محلياً مثل LM Studio واسأل عن رسمك، وراجع أي كتابة قبل السماح بها.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'تعامل مع ناتج النموذج كمسودة. قد تُسقط النماذج الصغيرة تفاصيل أو تختلقها، فقارن مع الملاحظة.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة',
        items: [
          '**ترك Jarvis على النموذج السحابي الافتراضي.** حوّل الدردشة والتضمينات إلى Ollama قبل فهرسة الملاحظات الخاصة.',
          '**تثبيت logseq-copilot على رسم قاعدة بيانات.** دعمه غير معلن؛ استخدمه مع Logseq OG أو استخدم خادم MCP.',
          '**توجيه تضمينات Jarvis إلى `/v1`.** نقطة التضمين في Ollama هي `/api/embed`، والدردشة `/v1/chat/completions`.',
          '**توجيه حاسوب ثانٍ إلى `localhost`.** localhost هو الجهاز الحالي. استخدم عنوان الشبكة المحلية للحاسوب المشغّل لـOllama، على شبكة موثوقة فقط. للسماح بذلك اضبط `OLLAMA_HOST=0.0.0.0:11434` على حاسوب Ollama وأعد تشغيله. تحذير: هذا يكشف Ollama لكل من على شبكتك المحلية.',
          '**افتراض أن التشفير مفعّل.** تشفير Joplin من الطرف إلى الطرف تفعّله أنت.',
          '**عدم فحص حركة الشبكة أبداً.** يُظهر جدار ناري أو Wireshark وجهة الطلبات. ويحفظ Joplin افتراضياً موقع الملاحظات ويستعلم من خدمة تحديد الموقع؛ عطّل ذلك إن شئت.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Logseq: [المستودع](https://github.com/logseq/logseq), [إصدار قاعدة البيانات](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [دردشة الذكاء الاصطناعي](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [لوحة الدردشة](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [البحث الدلالي](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [الملحقات](https://joplinapp.org/help/apps/plugins/), [الخطط](https://joplinapp.org/plans/).',
          'Jarvis: [المستودع والدليل وملاحظات الهاتف](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [المستودع](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [مكتبة النماذج](https://ollama.com/library), [الإصدارات](https://github.com/ollama/ollama/releases).',
          'Notion: [ممارسات أمان الذكاء الاصطناعي](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما الفرق الرئيسي بين Logseq وJoplin؟',
            a: 'Logseq محرر مخططات بكتل مترابطة ويوميات. وJoplin يحفظ مستندات Markdown في دفاتر بوسوم ووجهات مزامنة كثيرة. وفي الذكاء الاصطناعي لـJoplin ميزات مدمجة وJarvis، ويعتمد Logseq على MCP أو الملحقات.',
          },
          {
            q: 'هل يحلّ Logseq محل Notion لمستخدمي الذكاء الاصطناعي؟',
            a: 'للنصوص واليوميات إلى حد كبير، لكنه لا يعيد قواعد بيانات Notion كما هي، وإعداد الذكاء فيه أصعب من Joplin. جرّب بنسخة من صفحاتك.',
          },
          {
            q: 'هل يدعم Joplin نموذجاً محلياً؟',
            a: 'نعم. منذ الإصدار 3.7 في تطبيق سطح المكتب دردشة مدمجة تقبل خادم Ollama، ويستخدم Jarvis أيضاً Ollama للدردشة والتضمينات.',
          },
          {
            q: 'أيهما أفضل للمزامنة دون سحابة المورد؟',
            a: 'لدى Joplin خيارات أكثر مثل Nextcloud وWebDAV وS3 وJoplin Server. ورسوم Logseq OG مجلدات ملفات تُزامَن بـGit أو Syncthing.',
          },
          {
            q: 'هل أنتقل من Notion إلى Logseq مع الاحتفاظ بالذكاء الاصطناعي؟',
            a: 'ينتقل المحتوى لا ميزات Notion AI. صدّر Markdown وCSV واستورد ثم أعدّ نموذجاً محلياً في التطبيق الجديد.',
          },
          {
            q: 'هل يعمل Logseq دون اتصال؟',
            a: 'يعمل تطبيق سطح المكتب ونموذج محلي دون إنترنت بعد التثبيت وتحميل النموذج. المزامنة والنماذج السحابية تحتاج اتصالاً.',
          },
          {
            q: 'هل ملحقات Joplin ناضجة مثل ملحقات Obsidian؟',
            a: 'لدى Obsidian ملحقات ذكاء أكثر. لدى Joplin أقل، لكن Jarvis يُصان (0.15.0 في 13 ديسمبر 2026) وJoplin له ميزاته الخاصة.',
          },
          {
            q: 'أيهما أفضل ليوميات مع ذكاء اصطناعي؟',
            a: 'اليوميات مدمجة في Logseq، لكن logseq-copilot لم يُحدَّث منذ 10 يناير 2025؛ فإذا كان الذكاء أهم فاختر Joplin.',
          },
          {
            q: 'هل أستخدم الملاحظات نفسها على أجهزة متعددة؟',
            a: 'نعم، كلاهما يزامن. لكن الذكاء لا يتوفر في كل مكان، فميزات Joplin المدمجة لسطح المكتب فقط.',
          },
          {
            q: 'هل تعمل ملحقات الذكاء على الهاتف؟',
            a: 'Joplin على أندرويد يثبّت الملحقات، وiOS يعرض الموصى بها فقط. ولم نجد توثيقاً لعمل ملحقات Logseq على الهاتف.',
          },
          {
            q: 'هل الإعداد المحلي أكثر أماناً من Notion AI؟',
            a: 'يُخرج مزود النموذج من المسار: مع Ollama يُعالج النص على جهازك. ويرسل Notion AI المحتوى إلى مزودي النماذج وفق شروط Notion. ويبقى أمن الجهاز والمزامنة مهماً.',
          },
          {
            q: 'هل يدعم Logseq الاسترجاع المعزز على كامل الرسم؟',
            a: 'لم نجد ذلك مدمجاً. يوجد ملحق مجتمعي للبحث الدلالي لرسوم الملفات (آخر تغيير 19 مارس 2026). ويتيح Jarvis في Joplin الدردشة على الملاحظات.',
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
          '[استبدل Zapier بوكلاء ذكاء اصطناعي محليين: 5 سير عمل (2026)](/ar/power-local-llm/replace-zapier-with-local-ai-agents) — استبدال مجاور لمن يريد تقليل الاعتماد على SaaS.',
          '[مراجعة Khoj 2026: دماغ ثانٍ بالذكاء الاصطناعي مستضاف ذاتيًا](/ar/power-local-llm/khoj-ai-second-brain-review) — دماغ ثانٍ بالذكاء الاصطناعي مرخّص بـ AGPL مع مزامنة أصلية مع Obsidian وNotion، بديل يستحق المقارنة بإعداد Logseq/Joplin.',
          '[أفضل نماذج LLM المحلية في 2026](/ar/local-llms/best-local-llms-2026) — لاختيار النماذج خلف ميزات Joplin وJarvis وملحقات Logseq.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — إدخالات الدليل لـ Logseq وJoplin وOllama وlogseq-copilot وJarvis مع التراخيص والروابط.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '⁨Logseq⁩ و⁨Joplin⁩ مع نماذج اللغة المحلية: ملاحظات ذكية بدون مزامنة سحابية (⁨2026⁩)',
      description: '⁨Logseq⁩ مع ⁨Ollama⁩ كنموذج لغوي محلي: ملحق ⁨logseq-copilot⁩، وحدود ⁨RAG⁩ مقارنة بـ ⁨Joplin⁩ + ⁨Jarvis⁩، ومزامنة بلا سحابة، ومقارنة بـ ⁨Obsidian⁩. 2026.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/local-llm-with-logseq-and-joplin',
      inLanguage: 'ar',
      datePublished: '2026-05-08',
      dateModified: '2026-12-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/local-llm-with-logseq-and-joplin-overview-hero-ko.webp',
    title: 'Logseq와 Joplin으로 로컬 LLM 활용하기: 클라우드 동기화 없는 스마트 노트 (2026)',
    seoTitle: 'Logseq vs Joplin: Ollama 로컬 LLM (2026)',
    intro: '[Logseq](https://logseq.com)와 [Joplin](https://joplinapp.org)은 모두 [Ollama](https://ollama.com)의 로컬 모델과 함께 쓸 수 있는 오픈 소스 노트 앱이지만 지원 수준은 다릅니다. Joplin은 3.7 버전부터 AI 채팅과 기기 내 의미 검색을 내장했고(베타, 데스크톱), 계속 관리되는 Jarvis 플러그인도 있습니다. Logseq 공식 문서에서는 내장 AI 채팅을 찾지 못했습니다. 데이터베이스 버전은 MCP 서버를 제공하고, 채팅 플러그인은 파일 그래프용이며 한동안 업데이트가 없습니다. 이 글은 두 앱을 비교하고 Ollama 설정, 동기화, 모바일, Notion에서 옮기는 방법을 정리합니다.',
    metaDescription: 'Logseq와 Joplin의 로컬 AI 비교: Joplin 내장 AI와 Jarvis, Logseq 플러그인의 한계, Ollama 설정과 동기화 방법.',
    twitterDescription: '로컬 모델로 비교한 Logseq와 Joplin. Joplin은 내장 AI와 Jarvis, Logseq는 MCP 서버와 오래된 플러그인. 설정, 동기화, 모바일.',
    current_models_mentioned: ['Qwen3.5 4B', 'Qwen3.5 9B', 'Gemma 4 E4B', 'nomic-embed-text', 'mxbai-embed-large'],
    current_hardware_mentioned: ['소형 모델용 8GB 메모리 PC', '9B급 모델용 16GB 메모리 PC'],
    audience: '오픈 소스 노트 앱 사용자, 개인정보를 중시하는 지식 노동자, 개인정보 보호법 적용 대상 업무를 하는 사용자, Notion AI에서 옮기려는 사람, 노트를 클라우드에 보내지 않고 AI를 쓰려는 일지 사용자.',
    readTime: '13분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Logseq Joplin 로컬 LLM 플러그인',
    targetKeywords: [
      'logseq vs joplin',
      'logseq joplin 비교',
      'logseq ollama',
      'joplin 로컬 llm',
      'joplin jarvis',
      'joplin ai 채팅',
      'logseq llm',
      'notion ai 대안',
    ],
    leadAnswerBlock: '**로컬 AI라면 Joplin이 더 분명한 선택입니다. 내장 AI 채팅(베타, 데스크톱)과 Jarvis 플러그인 모두 Ollama를 지원합니다.** 아웃라인과 일지에는 Logseq가 맞지만, logseq-copilot은 2025년 1월 10일 이후 업데이트가 없습니다.',
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM용으로 Logseq와 Joplin 중 무엇을 골라야 합니까?',
        answer: 'AI가 우선이면 Joplin입니다. 내장 채팅(베타, 데스크톱)에 Ollama 서버를 지정할 수 있고 Jarvis를 더하면 노트 모음 전체에 질문할 수 있습니다. Logseq는 아웃라인과 일지에 맞으며, AI는 데이터베이스 버전의 MCP 서버와 파일 그래프용 커뮤니티 플러그인에 의존합니다.',
        bullets: [
          'Joplin 내장 AI: 열린 노트와 채팅하고 기기에서 의미 검색을 합니다. 켜기 전에는 꺼져 있습니다.',
          'Jarvis 0.15.0(2026년 12월 13일): Ollama로 노트와 대화합니다.',
          'Logseq: logseq-copilot은 2025년 1월 10일 이후 업데이트가 없습니다.',
          'Ollama 주소: http://localhost:11434/v1.',
          '채팅 모델: 메모리 8GB는 qwen3.5:4b, 16GB는 qwen3.5:9b 또는 gemma4:e4b.',
        ],
        updatedDate: '2026-12-19',
      },
    },
    toc: [
      {
        label: '핵심 요점',
        anchor: '#key-takeaways',
      },
      {
        label: '빠른 정보',
        anchor: '#quick-facts',
      },
      {
        label: 'AI를 뺀 Logseq와 Joplin',
        anchor: '#logseq-vs-joplin',
      },
      {
        label: '무엇을 선택할까',
        anchor: '#which-tool',
      },
      {
        label: 'AI 기능 비교표',
        anchor: '#comparison-table',
      },
      {
        label: 'Logseq의 AI 방식',
        anchor: '#logseq-ai',
      },
      {
        label: 'Joplin의 AI: 내장 기능과 Jarvis',
        anchor: '#joplin-ai',
      },
      {
        label: 'Notion AI와 비교한 프라이버시',
        anchor: '#vs-notion',
      },
      {
        label: '동기화',
        anchor: '#sync',
      },
      {
        label: '모바일',
        anchor: '#mobile',
      },
      {
        label: '개인정보 보호와 데이터 위치',
        anchor: '#gdpr',
      },
      {
        label: 'Notion에서 옮기기',
        anchor: '#notion-migration',
      },
      {
        label: '작업 흐름 예시',
        anchor: '#workflows',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: '참고 자료',
        anchor: '#sources',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AI라면 Joplin이 더 분명한 선택입니다.** 3.7에서 내장 AI 채팅과 기기 내 의미 검색(베타, 데스크톱)이 추가됐고 Jarvis로 노트 전체 채팅을 더할 수 있습니다.',
          '**아웃라인과 일지에는 Logseq입니다.** 데이터베이스 버전(베타)에는 MCP 서버가 있고, logseq-copilot 같은 채팅 플러그인은 파일 그래프용입니다.',
          '**두 앱 모두 AGPL-3.0 오픈 소스입니다.** Joplin Server는 별도의 개인 사용 라이선스이며 조직은 유료 Business 버전이 필요합니다.',
          '**Ollama에 연결할 때만 AI 처리가 내 기기에 남습니다.** 클라우드 모델을 지정하면 전송됩니다. Jarvis의 기본 채팅 모델은 클라우드입니다.',
          '**모바일은 다릅니다.** Android의 Joplin은 플러그인을 설치할 수 있고 iOS는 추천 플러그인만 제공합니다. 내장 AI는 데스크톱 전용입니다.',
          '**동기화는 AI와 별개입니다.** Joplin은 Joplin Cloud, WebDAV, Nextcloud, S3, Dropbox, OneDrive, 폴더로 동기화하며 종단간 암호화는 직접 켜야 합니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '**logseq-copilot은 2025년 1월 10일 이후 업데이트가 없습니다.** 관리가 중단됐을 수 있으니 사용 중인 Logseq 버전에서 작동하는지 확인한 뒤 쓰십시오.',
          },
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 정보',
        items: [
          '**2026년 12월 19일 확인한 버전:** Logseq 2.0.4 Beta(12월 4일 공개, 저장소는 18일 갱신), Joplin 3.7.24 안정판(11월 19일)과 3.8.6 프리릴리스(12월 18일).',
          '**플러그인:** Jarvis 0.15.0(2026년 12월 13일, AGPL-3.0), logseq-copilot 0.7.5(마지막 변경 2025년 1월 10일, package.json 기준 MIT).',
          '**모델 실행 환경:** Ollama(MIT, 2026년 12월 17일 0.40.24) 또는 [LM Studio](https://lmstudio.ai) 같은 OpenAI 호환 서버.',
          '**채팅 모델:** 메모리 8GB는 qwen3.5:4b(약 3.3GB), 16GB는 qwen3.5:9b 또는 gemma4:e4b(약 6.6GB부터). 한국어 품질은 본인 노트로 확인하십시오.',
          '**임베딩 모델:** Jarvis용 nomic-embed-text 또는 mxbai-embed-large. Joplin 내장 의미 검색은 약 140MB의 전용 모델을 내려받습니다.',
          '**라이선스:** Logseq와 Joplin 앱은 AGPL-3.0, Jarvis는 AGPL-3.0, Ollama는 MIT.',
          '**유료 동기화:** 데이터베이스 그래프의 Logseq Sync는 Open Collective에 월 5달러(backer) 또는 15달러(sponsor) 후원이 필요합니다. Joplin Cloud는 월 2.99유로부터입니다(2026년 12월 19일 확인).',
        ],
      },
      logseqVsJoplin: {
        id: 'logseq-vs-joplin',
        title: 'AI를 빼고 본 Logseq와 Joplin의 차이',
        content: '**Logseq는 아웃라이너로, 모든 줄이 연결하고 참조할 수 있는 블록입니다. Joplin은 노트북형 앱으로, 각 노트가 태그를 가진 Markdown 문서입니다.** Logseq 2.0은 데이터베이스 그래프로 옮겼고 개발진은 데이터 손실 가능성이 있는 베타라고 밝히므로 백업하십시오. Markdown 파일 버전은 [Logseq OG](https://github.com/logseq/og)로 따로 이어집니다.',
        columns: ['항목', 'Logseq', 'Joplin'],
        rows: [
          {
            '항목': '노트 방식',
            Logseq: '연결된 블록 아웃라인',
            Joplin: '노트북의 문서와 태그',
          },
          {
            '항목': '저장',
            Logseq: 'DB(2.0), OG는 Markdown',
            Joplin: '로컬 DB, Markdown/JEX 내보내기',
          },
          {
            '항목': '링크와 그래프',
            Logseq: '백링크와 그래프 내장',
            Joplin: '노트 간 링크, 그래프는 플러그인',
          },
          {
            '항목': '모바일',
            Logseq: 'iOS, Android 앱',
            Joplin: 'iOS, Android 앱',
          },
          {
            '항목': '공식 동기화',
            Logseq: 'Logseq Sync(유료)',
            Joplin: 'Joplin Cloud(유료)',
          },
          {
            '항목': '기타 동기화',
            Logseq: 'OG 파일: Git, Syncthing',
            Joplin: 'WebDAV, Nextcloud, S3 등',
          },
          {
            '항목': '라이선스',
            Logseq: 'AGPL-3.0',
            Joplin: 'AGPL-3.0(Server는 다름)',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Logseq와 Joplin, 무엇을 선택할까',
        content: '**설정을 적게 하고 바로 쓰는 AI와 긴 노트가 필요하면 Joplin, 아웃라인으로 생각하고 일지를 쓴다면 Logseq입니다.** 가장 큰 차이는 AI입니다. Joplin은 자체 기능이 있고 Logseq는 MCP나 커뮤니티 플러그인에 의존합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '문서형 노트의 로컬 AI에는 Joplin, 아웃라인과 일지에는 Logseq가 맞으며 Logseq의 AI 선택지는 더 좁습니다.',
          },
          {
            type: 'plain-terms',
            text: '두 앱 모두 노트를 내 컴퓨터에 두고 같은 컴퓨터에서 도는 모델과 대화할 수 있습니다. Joplin은 AI 버튼이 기본입니다. Logseq는 추가 도구가 필요해 설정이 더 들며 그 도구가 아직 관리되는지 확인해야 합니다.',
          },
        ],
        decisionBlock: {
          title: '판단 기준: Logseq 또는 Joplin',
          localIf: [
            '플러그인 없이 노트 하나와 채팅 → Joplin 내장 AI',
            '많은 노트에 질문 → Joplin과 Jarvis',
            '긴 노트와 암호화 동기화 → Joplin',
            '블록 방식 일지 → Logseq',
            'MCP 클라이언트로 DB 그래프 읽기 → Logseq MCP 서버',
            '일반 Markdown 파일 관리 → Logseq OG',
          ],
          cloudIf: [
            'iPhone에서 AI가 필수 → 두 앱 모두 충분하지 않으니 먼저 시험',
            '한 노트를 실시간 공동 편집 → 협업 편집기 사용',
            '가장 강력한 모델이 필요 → 클라우드 서비스가 대체로 소형 로컬 모델보다 낫습니다',
          ],
          quick: ['AI 우선: Joplin', '아웃라인과 일지 우선: Logseq', '둘 다: 일지는 Logseq, 참고 노트는 Joplin'],
        },
        callouts: [
          {
            type: 'tip',
            text: '둘을 함께 써도 됩니다. Logseq 일지에 적고 남길 내용은 Joplin으로 옮기십시오. 데이터베이스를 공유하지 않으므로 원본 위치를 정해 두십시오.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        itemHeadings: true,
        title: 'AI 기능과 동기화 비교표',
        content: '**내장 AI, 플러그인, 동기화, 모바일 네 가지를 비교합니다.** Obsidian은 참고용이며 관련 글은 끝에 있습니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Joplin은 내장 AI와 Jarvis, Logseq는 MCP와 플러그인, Obsidian은 셋 중 AI 플러그인이 가장 다양합니다.',
          },
        ],
        columns: ['도구', 'AI 선택지', '동기화(업체 클라우드 없이)', '모바일', '잘 맞는 용도'],
        rows: [
          {
            '도구': '[Logseq](https://logseq.com)',
            'AI 선택지': 'MCP 서버(DB판), 플러그인(파일 그래프)',
            '동기화(업체 클라우드 없이)': 'OG: Git, Syncthing, iCloud. DB: 자체 Sync',
            '모바일': '앱 있음, AI 플러그인 문서 없음',
            '잘 맞는 용도': '아웃라인과 일지',
          },
          {
            '도구': '[Joplin](https://joplinapp.org)',
            'AI 선택지': '내장 채팅·검색(베타, 데스크톱), Jarvis',
            '동기화(업체 클라우드 없이)': 'WebDAV, Nextcloud, S3, Joplin Server, 폴더',
            '모바일': 'Android는 플러그인 가능, iOS는 추천만',
            '잘 맞는 용도': 'Markdown 노트와 로컬 AI',
          },
          {
            '도구': '[Obsidian](https://obsidian.md) (참고)',
            'AI 선택지': 'Smart Connections, Copilot, Text Generator, Local GPT, BMO Chatbot',
            '동기화(업체 클라우드 없이)': 'Git, Syncthing, iCloud Drive',
            '모바일': '대부분의 플러그인 작동, LAN으로 Ollama 필요',
            '잘 맞는 용도': '많은 플러그인이 필요한 사용자',
          },
        ],
        image: '/images/local-llm-logseq-joplin-tool-comparison-en.svg',
        imageCaption: 'Logseq와 Joplin의 로컬 AI: 내장 AI와 Jarvis, MCP 서버와 플러그인 비교.',
        callouts: [
          {
            type: 'tip',
            text: '고르기 전에 본인 휴대전화에서 확인하십시오. 플러그인 지원은 Android와 iOS가 다릅니다.',
          },
        ],
      },
      logseqAi: {
        id: 'logseq-ai',
        title: 'Ollama로 Logseq AI 플러그인 설정(MCP 포함)',
        content: '**Logseq의 로컬 AI에는 데이터베이스 버전의 MCP 서버와 파일 그래프용 플러그인, 두 가지 경로가 있습니다.** 공식 문서에서 내장 AI 채팅이나 의미 검색은 찾지 못했습니다. 데이터베이스 버전은 아직 베타입니다. Logseq OG와 아래의 의미 검색 플러그인을 쓰면 Markdown 그래프를 로컬 지식 베이스로 활용할 수 있습니다.',
        items: [
          '**MCP 서버(DB판):** Settings > AI > MCP Server에서 켭니다. `http://127.0.0.1:12315/mcp`에서 대기하며 문서는 클라이언트 예로 LM Studio를 듭니다. 그 안의 로컬 모델이 그래프를 다룰 수 있습니다. 그곳에서 인증 토큰을 만들고 서버를 시작한 뒤 클라이언트에 `Authorization: Bearer <token>` 형식으로 전달합니다.',
          '**logseq-copilot(파일 그래프):** jarodise의 채팅 플러그인으로 2025년 1월 10일 이후 업데이트가 없고 DB 그래프 지원도 명시돼 있지 않으므로 Logseq OG에서 쓰십시오.',
          '**설정:** Marketplace에서 "Logseq Copilot"을 설치하고 API Endpoint를 `http://localhost:11434/v1`로 지정한 뒤 아무 API Key와 모델 이름(예: `qwen3.5:4b`)을 넣고 Verify Connection을 누릅니다.',
          '**사용:** 블록에서 `/copilot`을 실행하거나 Ctrl+Shift+H를 누릅니다. 사용자 프롬프트는 `/copilot1`부터 `/copilot3`까지 3개이며 답은 하위 블록으로 들어갑니다. 블록이 `[[페이지 링크]]`뿐이면 해당 페이지 내용을 보냅니다.',
          '**의미 검색(파일 그래프):** [logseq-plugin-semantic-search](https://github.com/twaugh/logseq-plugin-semantic-search)는 Ollama 로컬 임베딩을 사용합니다. 마지막 변경은 2026년 3월 19일로 3개월이 넘었습니다.',
          '**기타 플러그인:** ollama-logseq는 `/ollama` 명령을 추가합니다(마지막 변경 2025년 2월 3일). 각 플러그인이 어디로 보내는지 확인하십시오. 일부 RAG 플러그인은 임베딩을 클라우드로 보냅니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '설치 전에 그래프를 백업하고 최근 릴리스 날짜를 확인하십시오. 여기서 다룬 Logseq AI 플러그인 대부분은 3개월 넘게 바뀌지 않았습니다.',
          },
        ],
      },
      joplinAi: {
        id: 'joplin-ai',
        title: 'Ollama로 쓰는 Joplin AI: 내장 기능과 Jarvis 플러그인',
        content: '**노트 하나는 Joplin 내장 AI로 시작하고, 많은 노트를 근거로 답이 필요하면 Jarvis를 추가하십시오.** 내장 기능은 베타이며 데스크톱 전용이고 기본값은 꺼짐입니다.',
        items: [
          '**내장 [AI 채팅](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md):** Settings → AI → Enable AI features에서 OpenAI 호환 공급자를 고르고 `http://localhost:11434/v1`을 지정한 뒤 Test AI configuration으로 확인합니다. 사설망 주소는 키가 필요 없고 `.local` 이름은 원격으로 간주되며 원격 공급자에는 별도 스위치(기본 꺼짐)가 있습니다.',
          '**채팅 패널:** macOS는 Cmd+Shift+I, 그 외는 Ctrl+Alt+I. 열린 노트나 선택 영역만 다루고 Markdown 편집기가 필요하며 재시작하면 기록이 남지 않습니다.',
          '**내장 의미 검색:** 약 140MB 모델로 기기에서 실행됩니다. 색인은 동기화되지 않고 5분에 약 100개를 처리하므로 1만 개는 약 8시간 걸립니다. Intel Mac, 모바일, 명령줄 앱에서는 쓸 수 없습니다.',
          '**MCP 서버:** 기본값은 꺼짐이며 허용하기 전까지 모든 도구가 비활성화됩니다.',
          '**[Jarvis](https://github.com/alondmnt/joplin-plugin-jarvis) 0.15.0**(Alon Bukai, 2026년 12월 13일): 노트 하나나 전체와 채팅("Chat with your notes"), 관련 노트, 자료 조사, 선택 영역 편집, 자동 완성. `jarvis-exclude` 태그 노트는 제외됩니다. 설치는 Tools → Options → Plugins(macOS는 Joplin 설정)에서 Jarvis를 검색해 Install을 누른 뒤 Joplin을 다시 시작합니다. 노트 채팅은 Tools → Jarvis → Chat with your notes에 있습니다.',
          '**Jarvis 채팅을 Ollama로:** Chat: Model을 "(online) OpenAI or compatible: custom model"로 하고 아무 API 키와 모델 ID를 입력, 엔드포인트는 `http://127.0.0.1:11434/v1/chat/completions`, 대화 모델로 지정하고 시간 제한은 600으로 둡니다.',
          '**Jarvis 임베딩을 Ollama로:** Notes: Semantic similarity model을 "(offline) Ollama"로 하고 ID `nomic-embed-text`, 엔드포인트 `http://127.0.0.1:11434/api/embed`를 지정합니다. 두 모델이 계속 올라가 있도록 OLLAMA_MAX_LOADED_MODELS는 1보다 크게 두십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jarvis의 기본 채팅 모델은 클라우드입니다. 비공개 노트에 쓰기 전에 바꾸십시오. 데스크톱은 임베딩을 로컬 DB에 저장하지만 모바일은 노트 속성에 저장해야 해서 DB가 약 10% 커지고 동기화가 느려집니다.',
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
          '**Logseq OG + logseq-copilot 구조:** Logseq는 로컬 앱으로 실행되고 플러그인은 프롬프트를 로컬 Ollama로 보냅니다. 클라우드 공급자를 설정하지 않는 한 내용은 제3자에게 가지 않습니다.',
          '**Joplin + Jarvis 아키텍처:** Joplin은 로컬 앱으로 실행되고, Jarvis가 로컬 Ollama로 프롬프트를 전송하며, 임베딩 생성이 로컬에서 실행되고, Jarvis에서 클라우드 공급자를 명시적으로 설정하지 않는 한 어떤 노트 내용도 제3자에게 도달하지 않습니다.',
          '**데이터 위치:** Logseq 또는 Joplin + Ollama에서는 AI 처리가 내 기기에서 노트 내용을 다룹니다. 직접 켠 동기화 서비스에는 여전히 사본이 전송됩니다.',
          '**감사 기록:** 설정 뒤 네트워크 트래픽(Wireshark, Little Snitch 등)을 관찰해 노트 내용을 클라우드 서비스로 보내는 요청이 없는지 확인하십시오. 업데이트 확인이나 Joplin 위치 조회 같은 다른 트래픽은 있을 수 있습니다.',
          '**하위 처리자 위험:** Notion AI는 Notion의 하위 처리자 페이지에 나열된 모델 공급자에 의존하며, 각 공급자는 추가로 검토해야 할 당사자입니다. Logseq와 Joplin + Ollama는 AI 계층에 대한 하위 처리자가 없습니다.',
        ],
        image: '/images/local-llm-logseq-joplin-notion-privacy-flow-en.svg',
        imageCaption: 'localhost의 Ollama를 쓰면 AI 처리는 내 기기에 남고 Notion AI는 클라우드를 씁니다.',
        callouts: [
          {
            type: 'tip',
            text: '"내 노트 앱이 정말 비공개인가"를 확인하는 분명한 방법은 네트워크를 끊고 AI를 써 보는 것입니다. Logseq OG + logseq-copilot + Ollama의 AI 요청은 인터넷이 필요 없습니다. Joplin 내장 AI나 Jarvis + Ollama도 모델을 받은 뒤에는 같습니다. Notion AI는 오프라인에서 작동하지 않습니다.',
          },
        ],
      },
      sync: {
        id: 'sync',
        title: '업체 클라우드 없이 동기화하기',
        content: '**두 앱 모두 업체가 노트를 읽을 수 없는 방식으로 동기화할 수 있지만 선택지는 다릅니다.** Logseq는 그래프 유형에 따라 달라집니다.',
        items: [
          '**Logseq OG(파일 그래프):** Markdown 폴더를 Git, [Syncthing](https://syncthing.net), iCloud Drive로 동기화합니다. Syncthing은 기기를 직접 연결합니다. Logseq OG에는 정해진 간격으로 커밋하는 Git 자동 커밋 설정도 내장돼 있습니다. 원격 푸시는 직접 설정하십시오.',
          '**Logseq Sync(DB 그래프):** Open Collective backer(월 5달러)와 sponsor(월 15달러)용 유료 기능으로 암호화 비밀번호로 보호됩니다. 문서에 따르면 자체 호스팅도 가능합니다.',
          '**Joplin 동기화 대상:** Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive 또는 파일 시스템 폴더.',
          '**Joplin Cloud 요금(2026년 12월 19일 확인):** Basic 월 2.99유로(2GB), Pro 5.99유로(30GB), Pro 100GB 9.99유로, Teams 사용자당 7.99유로(2명 이상). 연간 결제가 더 저렴합니다.',
          '**Joplin Server:** Joplin Server Personal Use License로 자체 호스팅합니다. 조직은 Joplin Server Business가 필요하며 연간 결제 시 사용자당 월 2.50~3.33유로(규모별)입니다.',
          '**암호화:** Joplin의 종단간 암호화는 기본으로 꺼져 있습니다. 제3자 서비스와 처음 동기화하기 전에 켜십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '동기화는 백업이 아닙니다. 동기화 오류가 유일한 사본을 망치지 않도록 별도 내보내기(Joplin은 JEX 파일)를 보관하십시오.',
          },
        ],
      },
      mobile: {
        id: 'mobile',
        title: '모바일에서 되는 것과 안 되는 것',
        content: '**휴대전화의 AI는 제한적입니다.** Joplin 내장 AI는 데스크톱 전용이고 플러그인 지원은 Android와 iOS가 다릅니다.',
        items: [
          '**Android의 Joplin:** 파일 설치를 포함해 플러그인을 쓸 수 있습니다. Jarvis는 모바일 지원을 밝히며 Joplin 3.3 이상이 필요합니다.',
          '**iOS의 Joplin:** 추천 표시가 있는 플러그인만 제공됩니다. Jarvis는 해당하지 않으므로 쓸 수 없다고 보십시오.',
          '**휴대전화의 Jarvis:** 모델은 어딘가에서 실행돼야 합니다. PC의 Ollama를 쓰려면 네트워크 접속이 필요하고 DB는 노트 속성 방식을 써야 합니다.',
          '**Logseq 모바일:** iOS와 Android 앱은 있지만 위 AI 플러그인이 작동한다는 문서는 찾지 못했습니다. AI는 PC에서 쓴다고 계획하십시오.',
          '**간단한 방식:** 휴대전화로 기록하고 PC에서 처리합니다.',
          '**모바일 AI가 꼭 필요하면:** 집 네트워크의 Ollama와 [Obsidian Mobile](https://obsidian.md)을 시험해 보십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '휴대전화에서 쓰려고 Ollama를 인터넷에 공개하지 마십시오. 집 네트워크나 Tailscale 같은 사설 VPN을 사용하십시오.',
          },
        ],
      },
      gdpr: {
        id: 'gdpr',
        title: '개인정보 보호와 데이터 위치',
        content: '**로컬 구성에서는 AI 처리 단계에서 노트가 모델 공급자에게 넘어가지 않아 설명해야 할 데이터 흐름이 짧아집니다.** 다만 법 준수는 구조만으로 정해지지 않으므로 동기화 서비스, 클라우드 모델, 외부로 접속하는 플러그인은 따로 검토하고 판단은 전문가에게 확인하십시오.',
        items: [
          '**개인정보 보호법(한국):** 클라우드 AI에 개인정보를 입력하면 처리 위탁이나 국외 이전 여부를 검토해야 할 수 있습니다. 내 기기에서만 처리하면 AI 단계에서 외부 사업자에게 넘기는 일이 없습니다.',
          '**국외 이전:** 클라우드 서비스를 쓸 때는 데이터가 저장·처리되는 국가를 확인하십시오. 로컬 추론은 AI 처리를 위한 국외 이전이 없습니다.',
          '**EU 데이터(GDPR):** EU 이용자의 개인정보를 다룬다면 제28조(수탁 계약)와 제44조(국제 이전)를 함께 확인하십시오. Notion AI를 쓰면 Notion의 DPA와 하위 처리자 목록 검토가 필요합니다.',
          '**삭제 확인:** Notion AI에서는 삭제한 내용이 AI 공급자에게 보존 기간 동안 남을 수 있습니다(Notion은 Enterprise 외 요금제에서 최대 30일이라고 밝힙니다). 로컬 Ollama에서 삭제는 내 파일의 삭제이며 백업과 동기화 사본도 직접 관리합니다.',
          '**감사 가능성:** 패킷 캡처로 AI 사용 중 노트 내용을 담은 외부 요청이 없는지 확인하고 기록하십시오. 클라우드 AI는 공급자의 감사 보고서에 의존합니다.',
          '**동기화 호스팅:** 자체 호스팅 Joplin Server는 국내 서버에서도 운영할 수 있습니다(조직은 Business 버전). Joplin Cloud나 Logseq Sync 같은 호스팅 서비스는 저장 위치를 확인한 뒤 사용하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '사내 설명에는 어느 기기에서 처리하고 어디로 동기화하는지를 한 장의 그림으로 정리하면 법무·보안 부서와 확인하기 쉽습니다.',
          },
        ],
      },
      notionMigration: {
        id: 'notion-migration',
        title: 'Notion AI에서 Logseq 또는 Joplin으로 마이그레이션',
        content:
          '**Notion은 Logseq와 Joplin이 가져올 수 있는 Markdown 내보내기를 제공하지만 구조가 얼마나 남는지는 페이지에 따라 다르므로 일부로 먼저 시험하십시오.** 옮기기는 일회성 내보내기와 가져오기이며 지속 동기화가 아닙니다. Notion AI 사용을 중단하면 해당 기능에서 새 요청이 발생하지 않습니다.',
        numberedItems: [
          '**Notion에서 내보내기:** Settings → Workspace → General → "Export all workspace content" → "Markdown & CSV" → ZIP 다운로드. 페이지마다 .md 파일 하나와 하위 페이지 폴더가 들어 있습니다.',
          '**압축 해제 및 정리:** Notion 내보내기는 파일 이름에 긴 페이지 ID 접미사를 사용합니다(예: `My Page 1f8b2a3c4d5e6f7g8h9i.md`). 파일 이름이 새 도구에서 중요하다면 빠른 이름 바꾸기 스크립트를 실행하여 ID를 제거하십시오.',
          '**Logseq로 가져오기:** Logseq OG는 압축을 푼 파일을 그래프의 `pages/` 폴더에 복사합니다. DB판은 Markdown 그래프 가져오기 기능을 씁니다. 중첩 목록을 확인하십시오.',
          '**Joplin으로 가져오기:** File → Import → "MD - Markdown (directory)" → 압축을 푼 폴더 선택. .md 파일마다 노트가 만들어집니다. 토글과 중첩 블록은 다르게 보일 수 있으니 확인하십시오.',
          '**마이그레이션 확인:** 10–20개 페이지를 무작위로 확인합니다 — 내용, 링크, 태그가 살아남았는지 확인합니다. Notion 데이터베이스를 많이 사용한 경우 CSV 내보내기는 별도입니다. Logseq와 Joplin 모두 이를 구조화된 데이터베이스가 아닌 일반 파일로 처리하므로 일부 수동 재구성을 계획하십시오.',
          '**Notion AI 끄기:** 워크스페이스에서 AI 기능을 비활성화하고 유료라면 요금제를 확인합니다. 이후 AI는 새 앱에서 씁니다.',
          '**프라이버시 확인:** 모델을 받은 뒤 네트워크 끊기 → 새 앱에서 AI 실행 → 작동 확인.',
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
        title: '작업 흐름 예시: 일지, 회의, 조사',
        content: '**현재 기능에 맞는 세 가지 흐름입니다.** 두 개는 Joplin, 하나는 Logseq를 씁니다.',
        items: [
          '**회의 메모(Joplin):** 요점을 적고 채팅 패널에서 열린 노트의 결정 사항과 다음 할 일을 물은 뒤 맞는 내용만 노트에 옮깁니다.',
          '**자료 조사(Joplin과 Jarvis):** 자료를 한 노트북에 모으고 Jarvis가 색인하게 한 뒤 "Chat with your notes"로 어떤 노트가 주제를 다루는지 묻고 열어 확인합니다.',
          '**일지(Logseq OG):** 낮에 적고 블록에서 `/copilot`으로 짧은 요약을 요청합니다. 플러그인은 블록 글을 보내므로 내용을 포함하거나 페이지를 링크하십시오.',
          '**주간 검토:** 프롬프트마다 일지 페이지 하나를 링크하고 요약은 직접 모읍니다. 플러그인은 한 주를 자동으로 모으지 않습니다.',
          '**DB 그래프와 MCP:** LM Studio 같은 로컬 MCP 클라이언트를 연결해 그래프에 질문합니다. 쓰기 작업은 허용 전에 확인하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '모델 출력은 초안으로 보십시오. 소형 로컬 모델은 세부를 빠뜨리거나 지어낼 수 있으니 노트와 대조하십시오.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**Jarvis를 기본 클라우드 모델로 두기.** 비공개 노트를 색인하기 전에 채팅과 임베딩을 Ollama로 바꾸십시오.',
          '**DB 그래프에 logseq-copilot 설치하기.** 지원이 명시돼 있지 않습니다. Logseq OG에서 쓰거나 MCP 서버를 쓰십시오.',
          '**Jarvis 임베딩을 `/v1`로 지정하기.** Ollama 임베딩 엔드포인트는 `/api/embed`이고 채팅은 `/v1/chat/completions`입니다.',
          '**다른 PC에서 `localhost` 지정하기.** localhost는 지금 쓰는 기기입니다. Ollama가 도는 PC의 로컬 네트워크 주소를 신뢰하는 망에서만 쓰십시오. 허용하려면 Ollama PC에서 `OLLAMA_HOST=0.0.0.0:11434`를 설정하고 Ollama를 다시 시작하십시오. 경고: 로컬 네트워크의 모든 사용자에게 Ollama가 노출됩니다.',
          '**암호화가 돼 있다고 가정하기.** Joplin의 종단간 암호화는 직접 켜야 합니다.',
          '**네트워크 트래픽을 한 번도 확인하지 않기.** 방화벽이나 Wireshark로 요청 목적지를 볼 수 있습니다. Joplin은 기본으로 노트 위치를 저장하고 위치 서비스에 조회하므로 원치 않으면 끄십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '참고 자료',
        items: [
          'Logseq: [저장소](https://github.com/logseq/logseq), [데이터베이스 버전 설명](https://github.com/logseq/docs/blob/master/db-version.md), [Logseq OG](https://github.com/logseq/og).',
          'Joplin: [AI 채팅](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat.md), [채팅 패널](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_chat_panel.md), [의미 검색](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_semantic_search.md), [MCP](https://github.com/laurent22/joplin/blob/dev/readme/apps/ai_mcp.md), [플러그인](https://joplinapp.org/help/apps/plugins/), [요금제](https://joplinapp.org/plans/).',
          'Jarvis: [저장소, 안내서, 모바일 설명](https://github.com/alondmnt/joplin-plugin-jarvis).',
          'logseq-copilot: [저장소](https://github.com/jarodise/logseq-copilot).',
          'Ollama: [모델 목록](https://ollama.com/library), [릴리스](https://github.com/ollama/ollama/releases).',
          'Notion: [AI 보안 정책](https://www.notion.com/help/notion-ai-security-practices).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Logseq와 Joplin의 가장 큰 차이는 무엇입니까?',
            a: 'Logseq는 연결 블록과 일지가 있는 아웃라이너이고, Joplin은 Markdown 문서를 노트북과 태그로 관리하며 동기화 대상이 많습니다. AI는 Joplin에 내장 기능과 Jarvis가 있고 Logseq는 MCP나 플러그인에 의존합니다.',
          },
          {
            q: 'AI 사용자에게 Logseq가 Notion을 대신할 수 있습니까?',
            a: '글과 일지는 상당 부분 가능하지만 Notion 데이터베이스를 그대로 재현하지는 못하고 AI 설정도 Joplin보다 손이 갑니다. 페이지 사본으로 먼저 시험하십시오.',
          },
          {
            q: 'Joplin은 로컬 LLM을 지원합니까?',
            a: '예. 3.7부터 데스크톱 앱의 내장 AI 채팅이 Ollama 서버를 받으며 Jarvis도 채팅과 임베딩에 Ollama를 씁니다.',
          },
          {
            q: '업체 클라우드 없이 동기화하기에는 어느 쪽이 편합니까?',
            a: 'Joplin은 Nextcloud, WebDAV, S3, Joplin Server 등 선택지가 많습니다. Logseq OG 그래프는 파일 폴더라 Git이나 Syncthing으로 동기화합니다.',
          },
          {
            q: 'Notion에서 Logseq로 옮기며 AI도 유지할 수 있습니까?',
            a: '내용은 옮길 수 있지만 Notion AI 기능은 따라오지 않습니다. Markdown과 CSV로 내보내 가져온 뒤 새 앱에서 로컬 모델을 설정하십시오.',
          },
          {
            q: 'Logseq는 오프라인에서 작동합니까?',
            a: '설치와 모델 다운로드 뒤에는 데스크톱 앱과 로컬 모델이 인터넷 없이 작동합니다. 동기화와 클라우드 모델은 연결이 필요합니다.',
          },
          {
            q: 'Joplin의 AI 플러그인은 Obsidian만큼 성숙합니까?',
            a: 'AI 플러그인 수는 Obsidian이 많습니다. 다만 Jarvis는 계속 관리되고(0.15.0, 2026년 12월 13일) Joplin 자체에도 AI가 있습니다.',
          },
          {
            q: 'AI가 있는 일지에는 어느 쪽이 낫습니까?',
            a: '일지는 Logseq에 내장돼 있습니다. 하지만 logseq-copilot은 2025년 1월 10일 이후 업데이트가 없으므로 AI가 더 중요하면 Joplin을 고르십시오.',
          },
          {
            q: '여러 기기에서 같은 노트를 쓸 수 있습니까?',
            a: '예, 둘 다 동기화합니다. 다만 AI는 모든 기기에서 되는 것은 아니며 Joplin 내장 AI는 데스크톱 전용입니다.',
          },
          {
            q: '모바일에서도 AI 플러그인이 작동합니까?',
            a: 'Android의 Joplin은 플러그인을 설치할 수 있고 iOS는 추천 플러그인만 제공합니다. Logseq AI 플러그인의 모바일 작동 문서는 찾지 못했습니다.',
          },
          {
            q: '로컬 구성이 Notion AI보다 안전합니까?',
            a: '모델 공급자가 경로에서 빠집니다. Ollama에서는 글이 내 기기에서 처리됩니다. Notion AI는 Notion 약관에 따라 모델 공급자에게 내용을 보냅니다. 기기 보안과 동기화 설정은 여전히 중요합니다.',
          },
          {
            q: 'Logseq는 그래프 전체에 대한 RAG를 지원합니까?',
            a: '내장 기능으로는 찾지 못했습니다. 파일 그래프용 커뮤니티 의미 검색 플러그인이 있고(마지막 변경 2026년 3월 19일), Joplin의 Jarvis는 노트 전체와 채팅할 수 있습니다.',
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
          '[로컬 AI 에이전트로 Zapier 대체하기: 5가지 워크플로우 (2026)](/ko/power-local-llm/replace-zapier-with-local-ai-agents) — SaaS 의존을 줄이려는 사용자를 위한 관련 대체안.',
          '[Khoj 2026 리뷰: 셀프 호스팅 AI 세컨드 브레인](/ko/power-local-llm/khoj-ai-second-brain-review) — Obsidian과 Notion에 네이티브로 동기화되는 AGPL 라이선스 AI 세컨드 브레인. Logseq/Joplin 구성과 비교해볼 가치가 있는 대안.',
          '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms-2026) — Joplin 내장 AI, Jarvis, Logseq 플러그인에 쓸 모델 선택.',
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
      dateModified: '2026-12-19',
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
