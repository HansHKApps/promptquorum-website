// Local Chat Apps & Assistants Compared: desktop, mobile, self-hosted web, assistants and roleplay
// Slug: local-llm-chat-assistants-compared
// Category comparison guide for the `chat-assistants` group. The comparison table is NOT written here:
// it is generated from the tool records (src/lib/power-local-llm/apps/*.ts) by the section whose
// `component` is 'CategoryCompareTable', so this article can never contradict the tool data.
// The per-attribute lists below were generated from those records (each value verified against the
// project's official README/site) and must also hold in each tool's own review (see docs/PAGE_UPDATER.md
// Step 4.5, category<->review rule). Keep the locale blocks structurally identical to `en`.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { compareGroupTotal, compareSegmentAttrCounts, compareSegmentCounts, compareSegmentFacts, compareToolsByAttr } from '@/lib/power-local-llm/compare-data'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'

// Live per-segment tool counts: the number of rows each comparison table tab actually renders, so these bullets can never drift from the table.
const SEG = compareSegmentCounts('chat-assistants')
const CHAT_FACTS = compareSegmentFacts('chat-assistants')
// Live attribute tallies (rows documenting an attribute as true), straight from the table's rows.
const CATA = compareSegmentAttrCounts('chat-assistants')
const DESK = CHAT_FACTS['desktop-chat']
const MOBILE = CHAT_FACTS['mobile-chat']

// Live counts derived from the same rows the CategoryCompareTable renders (src/lib/power-local-llm/compare-data.ts),
// so this article never drifts from the table as the directory grows. The desktop/mobile/
// web-and-CLI split is general-chat-clients crossed with the tool's interface(s), not a separate
// category — mirrors how the leadAnswerBlock/FAQ text describes the breakdown.
const TOTAL_APP_COUNT = localAiApps.length
const REVIEWED_CA_APPS = localAiApps.filter((a) => a.reviewSlug != null)
const CA_DESKTOP = SEG['desktop-chat']
const CA_MOBILE = SEG['mobile-chat']
const CA_WEB_CLI = SEG['web-chat']
const CA_PERSONAL_ASSISTANTS = SEG['assistants']
const CA_ROLEPLAY = SEG['roleplay']
const CA_TOTAL = compareGroupTotal('chat-assistants')

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    affiliatePage: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: 'Local Chat Apps & Assistants Compared (2026): Desktop, Mobile, Self-Hosted, Assistants and Roleplay',
    seoTitle: 'Local AI Chat Apps & Assistants Compared (2026 Guide)',
    intro:
      `Chat apps that run language models on your own hardware are not one product category: a desktop app, a phone app, a self-hosted web interface, a personal assistant and a roleplay tool solve different problems, and no single feature list compares them fairly. This guide compares ${CA_TOTAL} free and paid tools, one kind at a time, using a comparison table generated from the same data as each tool's own PromptQuorum review, so the table and the reviews cannot disagree.`,
    metaDescription:
      `Compare ${CA_TOTAL} local chat apps and assistants by kind: desktop, mobile, self-hosted web, assistants, roleplay. MCP, Ollama, offline use from official docs.`,
    twitterDescription:
      'Local chat apps and assistants compared by kind — desktop, mobile, self-hosted web, personal assistants, roleplay — with MCP, Ollama, offline use and more, from official documentation.',
    audience:
      'Developers, self-hosters and privacy-conscious users choosing a local chat app or assistant for their computer, phone or server, who want the differences laid out per kind of tool, not one blended list.',
    readTime: '12 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local chat apps compared',
    targetKeywords: [
      'best local ai chat app',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      'offline ai chat app iphone android',
      'local llm chat client comparison',
      'self hosted chatgpt alternative',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorum's directory lists ${CA_TOTAL} local chat apps and assistants, compared in five kinds: desktop (${CA_DESKTOP}), mobile (${CA_MOBILE}), web and CLI (${CA_WEB_CLI}), personal assistants (${CA_PERSONAL_ASSISTANTS}) and roleplay (${CA_ROLEPLAY}).** Some tools appear in several kinds. Pick the kind first, then read across the table and each tool's review.`,
    quickAnswerTop: {
      en: {
        question: 'Which local chat app should I use?',
        answer:
          'It depends on where you want to chat, so compare within one kind at a time. Pick by your main constraint — device, offline use, MCP, Ollama or file chat — and use the table below.',
        bullets: [
          `Desktop chat apps: ${SEG['desktop-chat']} tools, compared on own engine, Ollama, MCP, file chat and voice.`,
          `Mobile chat apps: ${SEG['mobile-chat']} tools compared on offline use, importing models, in-app downloads, image input and voice.`,
          `Web and CLI clients: ${SEG['web-chat']} tools compared on Docker, multi-user, Ollama, endpoints, file chat and MCP.`,
          `Personal assistants (${SEG['assistants']}) and roleplay apps (${SEG['roleplay']}) are compared on the features that matter for each.`,
          'A dash (—) means the project\'s documentation does not state it, not that the feature is missing.',
        ],
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'How PromptQuorum Compared', anchor: 'how-we-compared' },
      { label: 'Comparison Table', anchor: 'comparison-table' },
      { label: 'Desktop Chat Apps: What Differs', anchor: 'desktop-differences' },
      { label: 'Mobile Chat Apps: What Differs', anchor: 'mobile-differences' },
      { label: 'Web and CLI Clients: What Differs', anchor: 'web-differences' },
      { label: 'Personal Assistants: What Differs', anchor: 'assistant-differences' },
      { label: 'Roleplay and Companions: What Differs', anchor: 'roleplay-differences' },
      { label: 'Installed Locally Is Not the Same as Processed Locally', anchor: 'local-scope' },
      { label: 'What This Comparison Cannot Tell You', anchor: 'limitations' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Local chat apps are five different kinds of product — desktop apps, phone apps, self-hosted web interfaces, personal assistants and roleplay tools — so the ${CA_TOTAL} tools in the PromptQuorum directory are compared within each kind, using a table generated from the same tool data as each tool's own review.`,
          },
          {
            type: 'plain-terms',
            text: 'Some apps you install on a computer, some on a phone, some you host yourself and open in a browser, some act as an assistant that does things for you, and some are built for character roleplay. Comparing a phone app with a server-side web interface on the same features makes no sense, so this guide compares like with like.',
          },
        ],
        items: [
          `${CA_TOTAL} tools, five kinds: desktop chat apps (${CA_DESKTOP}), mobile chat apps (${CA_MOBILE}), web and CLI chat clients (${CA_WEB_CLI}), personal assistants (${CA_PERSONAL_ASSISTANTS}) and roleplay and companion apps (${CA_ROLEPLAY}).`,
          'The table is generated from each tool\'s record and based on its official README or site; a dash means "not stated in the documentation", never "no". Phone apps are documented mostly by store listings, so their cells are the sparsest.',
          `Among the desktop apps, ${CATA['desktop-chat'].mcp} document MCP support and ${CATA['desktop-chat'].ollama} document Ollama; among the phone apps, ${CATA['mobile-chat'].offline} document fully offline use; among the web clients, ${CATA['web-chat'].dockerDeploy} document Docker deployment.`,
          'Every tool name in the table links to its own PromptQuorum review, which is where installation steps and limits are covered.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'How PromptQuorum Compared',
        content: [
          'Each tool\'s facts — price, license, platforms, hardware needs and category-specific attributes — are stored once, in that tool\'s directory record. The comparison table below is generated from those records, and the tool\'s own review draws on the same record, so the two cannot state different values.',
          'Category-specific attributes (for example MCP support or offline use) were taken from each project\'s official README or website and compared with the exact wording there. Where the documentation is silent, the table shows a dash rather than guessing; where a claim is qualified (roadmap only, a paid tier, or a requirement such as a separate server), the attribute is left out of the table and covered in the tool\'s review instead.',
          'Only tools with their own PromptQuorum review are in the table. For a few apps (AI on Device, Chatty-mini and LocalAI: Offline AI Chat LLM) the directory has recorded no category-specific attributes, so their cells are dashes. The comparison does not rank the tools, because the right one depends on your constraint.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparison Table',
        content: 'Choose a kind of tool below, then read across a row. Click a tool name to open its full PromptQuorum review.',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: 'Desktop Chat Apps: What Differs',
        items: [
          `**Runs models itself.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'en')} document running models on their own, without a separate server.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'en')} document connecting to Ollama.`,
          `**OpenAI-compatible endpoints.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'en')} document connecting to OpenAI-compatible endpoints.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'en')} document MCP support.`,
          `**Chat with your files.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'en')} document chatting with your own files.`,
          `**Voice.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'en')} document voice input or output.`,
          `**Price.** Of the ${DESK.count} desktop apps, ${DESK.price.free} are free, ${DESK.price.freemium} freemium and ${DESK.price.paid} paid. Check each review for what the paid tier adds.`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: 'Mobile Chat Apps: What Differs',
        items: [
          `**Fully offline.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'en')} document running fully offline on the device.`,
          `**Import your own models.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'en')} document importing your own model files.`,
          `**In-app model downloads.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'en')} document downloading models inside the app.`,
          `**Image input.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'en')} document image input.`,
          `**Voice.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'en')} document voice input or output.`,
          `**Price.** Of the ${MOBILE.count} phone apps, ${MOBILE.price.free} are free, ${MOBILE.price.freemium} freemium and ${MOBILE.price.paid} paid.`,
          '**Documentation.** Most phone apps are documented only by their store listing or website, which states far less than a README does, so this table has more dashes than the others.',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: 'Web and CLI Clients: What Differs',
        items: [
          `**Docker and self-hosting.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'en')} document Docker or self-hosted deployment.`,
          `**Multiple users.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'en')} document multi-user support.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'en')} document connecting to Ollama.`,
          `**OpenAI-compatible endpoints.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'en')} document connecting to OpenAI-compatible endpoints.`,
          `**Chat with your files.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'en')} document chatting with your own files.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'en')} document MCP support.`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: 'Personal Assistants: What Differs',
        items: [
          `**Local LLMs.** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'en')} document working with local LLMs.`,
          `**Voice.** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'en')} document voice input or output.`,
          `**Persistent memory.** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'en')} document persistent memory.`,
          `**Tool use and actions.** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'en')} document tool use or actions.`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: 'Roleplay and Companions: What Differs',
        items: [
          `**Lorebooks.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'en')} document lorebook or world-info support.`,
          `**Group chats.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'en')} document group chats.`,
          `**Coverage.** ${CA_ROLEPLAY} tools are in this group, and several roleplay features (such as character cards) are described in ways that differ between projects, so they are covered in each tool's review and not in the table.`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: 'Installed Locally Is Not the Same as Processed Locally',
        items: [
          `**The app and the model are separate choices.** In the desktop table, the "Runs models itself" column shows which apps ship their own engine; the others connect to Ollama or to an endpoint you supply. The Open WebUI README (read on 23 December 2026) describes connecting local models through Ollama and using OpenAI-compatible APIs for local and cloud models.`,
          `**Some apps can also reach cloud providers.** The Jan README (read on 23 December 2026) lists connections to GPT models through OpenAI, Claude models through Anthropic, Mistral, Groq, MiniMax and others, and states that everything runs locally when you want it to. Where a prompt goes depends on the model you select.`,
          `**Search, sync and embeddings are separate switches.** Web search, cloud-synced folders and hosted embedding services can send text off the device even when the chat model runs locally. Read the tool's review and the maker's privacy policy for each feature you turn on.`,
          `**Language ability comes from the model.** How well an app answers in Japanese, Korean or German depends largely on the model you load, so read the model card. PromptQuorum has not measured answer quality in any language for the listed tools.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What This Comparison Cannot Tell You',
        items: [
          'It compares documented capabilities, not quality. It says nothing about how good the answers are, how fast a model runs on your device, or how polished the interface is — PromptQuorum has not measured these for the listed tools.',
          'Dashes are gaps in the documentation PromptQuorum read, not negative findings. Some tools may support a feature their README or store listing does not mention.',
          'Phone apps change often and are described mainly by their store listings, so check the current listing and the tool\'s review before you install.',
          'Tools change quickly. Each tool\'s review states the version it covers, and this guide is refreshed when a review is.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Why are desktop, mobile and self-hosted chat apps compared separately?',
            a: 'They are different products with different constraints: a phone app runs small models on the device, a desktop app can run larger ones, and a self-hosted web interface is a server you run for yourself or a team. Most attributes only make sense within one kind, so comparing them in one table would leave most cells empty or meaningless.',
          },
          {
            q: 'What does a dash in the comparison table mean?',
            a: 'It means the project\'s own documentation does not state that attribute. It does not mean the feature is missing; check the tool\'s review or its repository.',
          },
          {
            q: 'Why does a tool appear in more than one table?',
            a: 'Some tools are available on more than one kind of device — for example a desktop and a phone version — so they are listed under each kind they belong to, with the attributes that apply to that kind.',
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
            q: `Does a local chat app keep all my data on my device?`,
            a: `Not automatically. A local chat app keeps prompts on the device only while it uses a local model and no cloud feature. The Jan README (read on 23 December 2026) lists connections to cloud providers such as OpenAI and Anthropic, and the Open WebUI README (read on 23 December 2026) describes OpenAI-compatible APIs for local and cloud models. Check which model and which extra features, such as web search, a tool uses.`,
          },
          {
            q: `Can a local chat app replace ChatGPT?`,
            a: `This comparison measures documented features, not answer quality or speed, so it cannot say. Quality depends mainly on the model you run and on your hardware. Try a small real task with a local model before you rely on it.`,
          },
          {
            q: `What is the difference between a chat app and a model runner like Ollama?`,
            a: `A chat app is the interface you type into. A model runner such as Ollama loads the model and serves it to other programs. Some chat apps include their own runner, which the Runs models itself column shows in the desktop table, and others connect to Ollama or another endpoint.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Each tool\'s official README, website or store listing, listed in that tool\'s PromptQuorum review (linked from the comparison table).',
          '[PromptQuorum local AI app directory](/directory) — the record each row of the table is generated from.',
          `[Jan README on GitHub](https://github.com/janhq/jan) — cloud integration and local-run statements, read on 23 December 2026.`,
          `[Open WebUI README on GitHub](https://github.com/open-webui/open-webui) — Ollama and OpenAI-compatible API connections, read on 23 December 2026.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          `[Local Software Directory](/directory) — browse all ${TOTAL_APP_COUNT} local AI apps and filter by category.`,
          '[Local Inference Engines, Runtimes & Gateways Compared](/power-local-llm/local-llm-run-serve-compared) — the tools that run the models behind these apps.',
          '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — document chat, RAG and notes integrations.',
          '[Local AI Personal Assistants Compared: Kinds, Memory and Platforms](/power-local-llm/local-ai-personal-assistants-compared) — a closer comparison of the local AI assistants for mail, notes and daily tasks.',
          '[Best Local AI Personal Assistants: 8 Picks for Mail, Notes and Daily Tasks](/power-local-llm/best-local-ai-personal-assistants) — a list of picks for mail, notes and daily tasks.',
          '[Best Local AI Chat Apps: 8 Picks for Desktop, Phone and Browser](/power-local-llm/best-local-ai-chat-apps) — a list of picks for chat on desktop, phone and in the browser.',
          '[Best Local AI Writing Apps: 8 Picks for Rewriting and Email](/power-local-llm/best-local-ai-writing-apps) — a list of picks for rewriting text and writing email.',
          '[Best Local AI Roleplay and Companion Apps: 8 Picks for Character Chat](/power-local-llm/best-local-ai-roleplay-companion-apps) — a list of picks for character chat.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Local Chat Apps & Assistants Compared (2026): Desktop, Mobile, Self-Hosted, Assistants and Roleplay',
      description:
        `Compare ${CA_TOTAL} local chat apps and AI assistants side by side: desktop, mobile, self-hosted web, personal assistants and roleplay, from official documentation.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'en',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Users choosing local chat apps and assistants' },
      about: [
        { '@type': 'Thing', name: 'Local LLM chat apps' },
        { '@type': 'Thing', name: 'AI assistants' },
        { '@type': 'Thing', name: 'Self-hosted AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: 'Local Chat Apps & Assistants Compared (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: 'Lokale Chat-Apps und Assistenten im Vergleich (2026): Desktop, Mobil, Self-Hosted, Assistenten und Rollenspiel',
    seoTitle: 'Lokale Chat-Apps und KI-Assistenten im Vergleich 2026',
    intro:
      `Chat-Apps, die Sprachmodelle auf der eigenen Hardware ausführen, sind keine einheitliche Produktkategorie: Eine Desktop-App, eine Smartphone-App, eine selbst gehostete Weboberfläche, ein persönlicher Assistent und ein Rollenspiel-Tool lösen unterschiedliche Probleme, und keine einzelne Funktionsliste vergleicht sie fair. Dieser Leitfaden vergleicht ${CA_TOTAL} kostenlose und kostenpflichtige Tools, jeweils innerhalb einer Art, anhand einer Vergleichstabelle, die aus denselben Daten erzeugt wird wie die jeweilige PromptQuorum-Rezension des Tools – Tabelle und Rezensionen können sich also nicht widersprechen.`,
    metaDescription:
      `${CA_TOTAL} lokale Chat-Apps und KI-Assistenten nach Art verglichen: Desktop, Handy, Self-Hosted-Web, Assistenten, Rollenspiel. MCP, Ollama, Offline laut Doku.`,
    twitterDescription:
      'Lokale Chat-Apps und Assistenten nach Art verglichen – Desktop, Mobil, selbst gehostetes Web, persönliche Assistenten, Rollenspiel – mit MCP, Ollama, Offline-Nutzung und mehr, laut offizieller Dokumentation.',
    audience:
      'Entwickler, Self-Hoster und datenschutzbewusste Nutzer, die eine lokale Chat-App oder einen Assistenten für Computer, Smartphone oder Server auswählen und die Unterschiede pro Art von Tool statt in einer gemischten Liste sehen möchten.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'lokale Chat-Apps im Vergleich',
    targetKeywords: [
      'chatgpt alternative lokal',
      'beste lokale ki chat app',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      'offline ki chat app iphone android',
      'lokale llm chat clients vergleich',
      'selbst gehostete chatgpt alternative',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**Das PromptQuorum-Verzeichnis führt ${CA_TOTAL} lokale Chat-Apps und Assistenten, verglichen in fünf Arten: Desktop (${CA_DESKTOP}), Mobil (${CA_MOBILE}), Web und CLI (${CA_WEB_CLI}), persönliche Assistenten (${CA_PERSONAL_ASSISTANTS}) und Rollenspiel (${CA_ROLEPLAY}).** Manche Tools erscheinen in mehreren Arten. Wählen Sie zuerst die Art, lesen Sie dann Tabelle und Rezension des Tools.`,
    quickAnswerTop: {
      en: {
        question: 'Welche lokale Chat-App sollte ich verwenden?',
        answer:
          'Das hängt davon ab, wo Sie chatten möchten – vergleichen Sie daher jeweils innerhalb einer Art. Wählen Sie nach Ihrer wichtigsten Einschränkung – Gerät, Offline-Betrieb, MCP, Ollama oder Datei-Chat – und nutzen Sie die Tabelle unten.',
        bullets: [
          `Desktop-Chat-Apps: ${SEG['desktop-chat']} Tools, verglichen bei eigener Engine, Ollama, MCP, Datei-Chat und Sprache.`,
          `Mobile Chat-Apps: ${SEG['mobile-chat']} Tools im Vergleich bei Offline-Nutzung, Modellimport, In-App-Downloads, Bildeingabe und Sprache.`,
          `Web- und CLI-Clients: ${SEG['web-chat']} Tools im Vergleich bei Docker, Mehrbenutzerbetrieb, Ollama, Endpunkten, Datei-Chat und MCP.`,
          `Persönliche Assistenten (${SEG['assistants']}) und Rollenspiel-Apps (${SEG['roleplay']}) werden anhand der Funktionen verglichen, die für sie jeweils zählen.`,
          'Ein Strich (—) bedeutet, dass die Dokumentation des Projekts die Angabe nicht enthält – nicht, dass die Funktion fehlt.',
        ],
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'So hat PromptQuorum verglichen', anchor: 'how-we-compared' },
      { label: 'Vergleichstabelle', anchor: 'comparison-table' },
      { label: 'Desktop-Chat-Apps: Die Unterschiede', anchor: 'desktop-differences' },
      { label: 'Mobile Chat-Apps: Die Unterschiede', anchor: 'mobile-differences' },
      { label: 'Web- und CLI-Clients: Die Unterschiede', anchor: 'web-differences' },
      { label: 'Persönliche Assistenten: Die Unterschiede', anchor: 'assistant-differences' },
      { label: 'Rollenspiel und Companions: Die Unterschiede', anchor: 'roleplay-differences' },
      { label: 'Lokal installiert heißt nicht lokal verarbeitet', anchor: 'local-scope' },
      { label: 'Was dieser Vergleich nicht leisten kann', anchor: 'limitations' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Lokale Chat-Apps sind fünf verschiedene Arten von Produkten – Desktop-Apps, Smartphone-Apps, selbst gehostete Weboberflächen, persönliche Assistenten und Rollenspiel-Tools –, weshalb die ${CA_TOTAL} Tools im PromptQuorum-Verzeichnis jeweils innerhalb ihrer Art verglichen werden, anhand einer Tabelle, die aus denselben Tool-Daten erzeugt wird wie die Rezension des jeweiligen Tools.`,
          },
          {
            type: 'plain-terms',
            text: 'Manche Apps installieren Sie auf einem Computer, manche auf einem Smartphone, manche hosten Sie selbst und öffnen sie im Browser, manche arbeiten als Assistent, der Aufgaben für Sie erledigt, und manche sind für Charakter-Rollenspiele gebaut. Eine Smartphone-App und eine serverseitige Weboberfläche anhand derselben Funktionen zu vergleichen, ergibt keinen Sinn – deshalb vergleicht dieser Leitfaden Gleiches mit Gleichem.',
          },
        ],
        items: [
          `${CA_TOTAL} Tools, fünf Arten: Desktop-Chat-Apps (${CA_DESKTOP}), mobile Chat-Apps (${CA_MOBILE}), Web- und CLI-Chat-Clients (${CA_WEB_CLI}), persönliche Assistenten (${CA_PERSONAL_ASSISTANTS}) sowie Rollenspiel- und Companion-Apps (${CA_ROLEPLAY}).`,
          'Die Tabelle wird aus dem Datensatz jedes Tools erzeugt und mit dessen offizieller README oder Website abgeglichen; ein Strich bedeutet „in der Dokumentation nicht angegeben“, niemals „nein“. Smartphone-Apps sind meist nur durch Store-Einträge dokumentiert, daher sind ihre Zellen am dünnsten besetzt.',
          `Unter den Desktop-Apps dokumentieren ${CATA['desktop-chat'].mcp} MCP-Unterstützung und ${CATA['desktop-chat'].ollama} Ollama; unter den Smartphone-Apps dokumentieren ${CATA['mobile-chat'].offline} die vollständige Offline-Nutzung; unter den Web-Clients dokumentieren ${CATA['web-chat'].dockerDeploy} die Docker-Bereitstellung.`,
          'Jeder Tool-Name in der Tabelle verlinkt auf die eigene PromptQuorum-Rezension, in dem Installationsschritte und Grenzen behandelt werden.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'So hat PromptQuorum verglichen',
        content: [
          'Die Fakten jedes Tools – Preis, Lizenz, Plattformen, Hardwarebedarf und kategoriespezifische Merkmale – werden einmal im Verzeichnis-Datensatz dieses Tools gespeichert. Die Vergleichstabelle unten wird aus diesen Datensätzen erzeugt, und die Rezension des jeweiligen Tools stützt sich auf denselben Datensatz; beide können also keine unterschiedlichen Werte nennen.',
          'Kategoriespezifische Merkmale (zum Beispiel MCP-Unterstützung oder Offline-Nutzung) wurden der offiziellen README oder Website jedes Projekts entnommen und mit dem dortigen Wortlaut abgeglichen. Wo die Dokumentation schweigt, zeigt die Tabelle einen Strich statt einer Vermutung; wo eine Aussage eingeschränkt ist (nur auf der Roadmap, eine kostenpflichtige Stufe oder eine Voraussetzung wie ein separater Server), fehlt das Merkmal in der Tabelle und wird stattdessen in der Rezension des Tools behandelt.',
          'In der Tabelle stehen nur Tools mit eigener PromptQuorum-Rezension. Bei einigen Apps (AI on Device, Chatty-mini und LocalAI: Offline AI Chat LLM) hat das Verzeichnis keine kategoriespezifischen Merkmale erfasst, daher bestehen ihre Zellen aus Strichen. Der Vergleich erstellt keine Rangliste der Tools, denn das richtige Tool hängt von Ihrer Einschränkung ab.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle',
        content: 'Wählen Sie unten eine Art von Tool und lesen Sie dann quer durch eine Zeile. Klicken Sie auf einen Tool-Namen, um die vollständige PromptQuorum-Rezension zu öffnen.',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: 'Desktop-Chat-Apps: Die Unterschiede',
        items: [
          `**Führt Modelle selbst aus.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'de')} dokumentieren den eigenständigen Modellbetrieb ohne separaten Server.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'de')} dokumentieren die Anbindung an Ollama.`,
          `**OpenAI-kompatible Endpunkte.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'de')} dokumentieren die Anbindung an OpenAI-kompatible Endpunkte.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'de')} dokumentieren MCP-Unterstützung.`,
          `**Chat mit Ihren Dateien.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'de')} dokumentieren den Chat mit den eigenen Dateien.`,
          `**Sprache.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'de')} dokumentieren Spracheingabe oder -ausgabe.`,
          `**Preis.** Von den ${DESK.count} Desktop-Apps sind ${DESK.price.free} kostenlos, ${DESK.price.freemium} Freemium und ${DESK.price.paid} kostenpflichtig. Was die kostenpflichtige Stufe jeweils bietet, steht in der jeweiligen Rezension.`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: 'Mobile Chat-Apps: Die Unterschiede',
        items: [
          `**Vollständig offline.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'de')} dokumentieren den vollständigen Offline-Betrieb auf dem Gerät.`,
          `**Eigene Modelle importieren.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'de')} dokumentieren den Import eigener Modelldateien.`,
          `**Modell-Downloads in der App.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'de')} dokumentieren das Herunterladen von Modellen innerhalb der App.`,
          `**Bildeingabe.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'de')} dokumentieren die Bildeingabe.`,
          `**Sprache.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'de')} dokumentieren Spracheingabe oder -ausgabe.`,
          `**Preis.** Von den ${MOBILE.count} Smartphone-Apps sind ${MOBILE.price.free} kostenlos, ${MOBILE.price.freemium} Freemium und ${MOBILE.price.paid} kostenpflichtig.`,
          '**Dokumentation.** Die meisten Smartphone-Apps sind nur durch ihren Store-Eintrag oder ihre Website dokumentiert, die weit weniger angeben als eine README – daher enthält diese Tabelle mehr Striche als die anderen.',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: 'Web- und CLI-Clients: Die Unterschiede',
        items: [
          `**Docker und Self-Hosting.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'de')} dokumentieren den Betrieb per Docker oder Self-Hosting.`,
          `**Mehrere Benutzer.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'de')} dokumentieren Mehrbenutzerunterstützung.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'de')} dokumentieren die Anbindung an Ollama.`,
          `**OpenAI-kompatible Endpunkte.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'de')} dokumentieren die Anbindung an OpenAI-kompatible Endpunkte.`,
          `**Chat mit Ihren Dateien.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'de')} dokumentieren den Chat mit den eigenen Dateien.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'de')} dokumentieren MCP-Unterstützung.`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: 'Persönliche Assistenten: Die Unterschiede',
        items: [
          `**Lokale LLMs.** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'de')} dokumentieren die Arbeit mit lokalen LLMs.`,
          `**Sprache.** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'de')} dokumentieren Spracheingabe oder -ausgabe.`,
          `**Dauerhaftes Gedächtnis.** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'de')} dokumentieren ein dauerhaftes Gedächtnis.`,
          `**Werkzeugnutzung und Aktionen.** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'de')} dokumentieren Werkzeugnutzung oder Aktionen.`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: 'Rollenspiel und Companions: Die Unterschiede',
        items: [
          `**Lorebooks.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'de')} dokumentieren Unterstützung für Lorebooks bzw. World Info.`,
          `**Gruppenchats.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'de')} dokumentieren Gruppenchats.`,
          `**Abdeckung.** In dieser Gruppe sind ${CA_ROLEPLAY} Tools, und mehrere Rollenspiel-Funktionen (etwa Charakterkarten) werden von Projekt zu Projekt unterschiedlich beschrieben; sie werden daher in der Rezension des jeweiligen Tools behandelt und nicht in der Tabelle.`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: 'Lokal installiert heißt nicht lokal verarbeitet',
        items: [
          `**App und Modell sind getrennte Entscheidungen.** In der Desktop-Tabelle zeigt die Spalte „Führt Modelle selbst aus“, welche Apps eine eigene Engine mitbringen; andere verbinden sich mit Ollama oder einem Endpunkt, den Sie angeben. Die README von Open WebUI (gelesen am 23. Dezember 2026) beschreibt die Anbindung lokaler Modelle über Ollama und die Nutzung OpenAI-kompatibler APIs für lokale und Cloud-Modelle.`,
          `**Manche Apps erreichen auch Cloud-Anbieter.** Die Jan-README (gelesen am 23. Dezember 2026) nennt Verbindungen zu GPT-Modellen über OpenAI, zu Claude-Modellen über Anthropic sowie zu Mistral, Groq, MiniMax und weiteren und gibt an, dass alles lokal läuft, wenn Sie das wollen. Wohin ein Prompt geht, hängt vom gewählten Modell ab.`,
          `**Suche, Synchronisierung und Embeddings sind eigene Schalter.** Websuche, Cloud-synchronisierte Ordner und gehostete Embedding-Dienste können Text auch dann vom Gerät senden, wenn das Chatmodell lokal läuft. Lesen Sie für jede aktivierte Funktion die Rezension des Tools und die Datenschutzerklärung des Herstellers.`,
          `**Die Sprachfähigkeit kommt vom Modell.** Wie gut eine App auf Japanisch, Koreanisch oder Deutsch antwortet, hängt weitgehend vom geladenen Modell ab; lesen Sie deshalb die Modellkarte. PromptQuorum hat die Antwortqualität der aufgeführten Tools in keiner Sprache gemessen.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Was dieser Vergleich nicht leisten kann',
        items: [
          'Er vergleicht dokumentierte Fähigkeiten, nicht Qualität. Er sagt nichts darüber aus, wie gut die Antworten sind, wie schnell ein Modell auf Ihrem Gerät läuft oder wie ausgereift die Oberfläche ist – PromptQuorum hat dies für die aufgeführten Tools nicht gemessen.',
          'Striche sind Lücken in der von PromptQuorum gelesenen Dokumentation, keine negativen Befunde. Manche Tools unterstützen möglicherweise eine Funktion, die ihre README oder ihr Store-Eintrag nicht erwähnt.',
          'Smartphone-Apps ändern sich häufig und werden hauptsächlich durch ihre Store-Einträge beschrieben; prüfen Sie daher vor der Installation den aktuellen Eintrag und die Rezension des Tools.',
          'Tools ändern sich schnell. Die Rezension jedes Tools nennt die Version, auf die sie sich bezieht, und dieser Leitfaden wird aktualisiert, wenn eine Rezension aktualisiert wird.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Warum werden Desktop-, Mobil- und selbst gehostete Chat-Apps getrennt verglichen?',
            a: 'Es sind unterschiedliche Produkte mit unterschiedlichen Einschränkungen: Eine Smartphone-App führt kleine Modelle auf dem Gerät aus, eine Desktop-App kann größere ausführen, und eine selbst gehostete Weboberfläche ist ein Server, den Sie für sich oder ein Team betreiben. Die meisten Merkmale ergeben nur innerhalb einer Art Sinn; in einer gemeinsamen Tabelle blieben die meisten Zellen leer oder bedeutungslos.',
          },
          {
            q: 'Was bedeutet ein Strich in der Vergleichstabelle?',
            a: 'Er bedeutet, dass die eigene Dokumentation des Projekts dieses Merkmal nicht angibt. Er bedeutet nicht, dass die Funktion fehlt; prüfen Sie die Rezension des Tools oder dessen Repository.',
          },
          {
            q: 'Warum erscheint ein Tool in mehr als einer Tabelle?',
            a: 'Manche Tools sind auf mehr als einer Art von Gerät verfügbar – zum Beispiel als Desktop- und als Smartphone-Version – und werden daher unter jeder Art aufgeführt, zu der sie gehören, jeweils mit den Merkmalen, die für diese Art gelten.',
          },
          {
            q: 'Hat eines dieser Tools einen Affiliate-Link?',
            a: 'Nein. PromptQuorum hat zum Zeitpunkt der Erstellung keine Affiliate-Beziehung zu einem Tool dieses Vergleichs, und kein Link hier bringt eine Provision.',
          },
          {
            q: 'Wie oft wird dieser Vergleich aktualisiert?',
            a: 'Er wird zweimal im Jahr aktualisiert sowie immer dann, wenn die Rezension eines der aufgeführten Tools aktualisiert wird, weil die Tabelle aus denselben Daten wie diese Rezensionen erzeugt wird.',
          },
          {
            q: `Behält eine lokale Chat-App alle meine Daten auf dem Gerät?`,
            a: `Nicht automatisch. Eine lokale Chat-App behält Prompts nur dann auf dem Gerät, wenn sie ein lokales Modell nutzt und keine Cloud-Funktion aktiv ist. Die Jan-README (gelesen am 23. Dezember 2026) nennt Verbindungen zu Cloud-Anbietern wie OpenAI und Anthropic, und die Open-WebUI-README (gelesen am 23. Dezember 2026) beschreibt OpenAI-kompatible APIs für lokale und Cloud-Modelle. Prüfen Sie, welches Modell und welche Zusatzfunktionen, etwa Websuche, ein Tool verwendet.`,
          },
          {
            q: `Kann eine lokale Chat-App ChatGPT ersetzen?`,
            a: `Dieser Vergleich misst dokumentierte Funktionen, nicht Antwortqualität oder Geschwindigkeit, und kann das deshalb nicht beantworten. Die Qualität hängt vor allem vom ausgeführten Modell und Ihrer Hardware ab. Probieren Sie eine kleine echte Aufgabe mit einem lokalen Modell aus, bevor Sie sich darauf verlassen.`,
          },
          {
            q: `Was ist der Unterschied zwischen einer Chat-App und einem Modell-Runner wie Ollama?`,
            a: `Eine Chat-App ist die Oberfläche, in die Sie tippen. Ein Modell-Runner wie Ollama lädt das Modell und stellt es anderen Programmen bereit. Manche Chat-Apps bringen einen eigenen Runner mit, was die Spalte „Führt Modelle selbst aus“ in der Desktop-Tabelle zeigt; andere verbinden sich mit Ollama oder einem anderen Endpunkt.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Die offizielle README, Website oder der Store-Eintrag jedes Tools, aufgeführt in der PromptQuorum-Rezension des jeweiligen Tools (verlinkt aus der Vergleichstabelle).',
          '[PromptQuorum-Verzeichnis für lokale KI-Apps](/de/directory) – der Datensatz, aus dem jede Zeile der Tabelle erzeugt wird.',
          `[Jan-README auf GitHub](https://github.com/janhq/jan) – Aussagen zur Cloud-Anbindung und zum lokalen Betrieb, gelesen am 23. Dezember 2026.`,
          `[Open-WebUI-README auf GitHub](https://github.com/open-webui/open-webui) – Anbindung über Ollama und OpenAI-kompatible APIs, gelesen am 23. Dezember 2026.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          `[Verzeichnis für lokale Software](/de/directory) – alle ${TOTAL_APP_COUNT} lokalen KI-Apps durchsuchen und nach Kategorie filtern.`,
          '[Lokale Inferenz-Engines, Runtimes und Gateways im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) – die Tools, die die Modelle hinter diesen Apps ausführen.',
          '[Lokale Wissens- und Retrieval-Tools im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) – Dokumenten-Chat, RAG und Notiz-Integrationen.',
          '[Lokale KI-Assistenten im Vergleich: Arten, Gedächtnis und Plattformen](/de/power-local-llm/local-ai-personal-assistants-compared) – ein genauerer Vergleich der lokalen KI-Assistenten für Mail, Notizen und Alltagsaufgaben.',
          '[Beste lokale KI-Assistenten: 8 Empfehlungen für Mail, Notizen und Alltagsaufgaben](/de/power-local-llm/best-local-ai-personal-assistants) – eine Liste mit Empfehlungen für Mail, Notizen und Alltagsaufgaben.',
          '[Beste lokale KI-Chat-Apps: 8 Empfehlungen für Desktop, Smartphone und Browser](/de/power-local-llm/best-local-ai-chat-apps) – eine Liste mit Empfehlungen für Chat am Desktop, auf dem Smartphone und im Browser.',
          '[Beste lokale KI-Schreib-Apps: 8 Empfehlungen für Texte und E-Mails](/de/power-local-llm/best-local-ai-writing-apps) – eine Liste mit Empfehlungen zum Umschreiben von Texten und für E-Mails.',
          '[Beste lokale KI-Apps für Rollenspiel und Companions: 8 Empfehlungen für Charakter-Chat](/de/power-local-llm/best-local-ai-roleplay-companion-apps) – eine Liste mit Empfehlungen für Charakter-Chat.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Lokale Chat-Apps und Assistenten im Vergleich (2026): Desktop, Mobil, Self-Hosted, Assistenten und Rollenspiel',
      description:
        'Lokale Chat-Apps und KI-Assistenten im direkten Vergleich: Desktop, Mobil, selbst gehostetes Web, persönliche Assistenten und Rollenspiel, laut offizieller Dokumentation.',
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'de',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Nutzer, die lokale Chat-Apps und Assistenten auswählen' },
      about: [
        { '@type': 'Thing', name: 'Lokale LLM-Chat-Apps' },
        { '@type': 'Thing', name: 'KI-Assistenten' },
        { '@type': 'Thing', name: 'Selbst gehostete KI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: 'Lokale Chat-Apps und Assistenten im Vergleich (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: 'Applications de chat IA locales et assistants : comparatif (2026) — bureau, mobile, auto-hébergé, assistants et jeu de rôle',
    seoTitle: 'Chat IA local et assistants : comparatif par type 2026',
    intro:
      `Les applications de chat qui exécutent des modèles de langage sur votre propre matériel ne forment pas une seule catégorie de produits : une application de bureau, une application pour téléphone, une interface web auto-hébergée, un assistant personnel et un outil de jeu de rôle répondent à des besoins différents, et aucune liste de fonctionnalités unique ne permet de les comparer équitablement. Ce guide compare ${CA_TOTAL} outils gratuits et payants, un type à la fois, à l'aide d'un tableau comparatif généré à partir des mêmes données que l'avis PromptQuorum de chaque outil, de sorte que le tableau et les avis ne puissent pas se contredire.`,
    metaDescription:
      `Comparez ${CA_TOTAL} applications de chat IA locales et assistants par type : bureau, mobile, web auto-hébergé, assistants, jeu de rôle. MCP, Ollama, hors ligne.`,
    twitterDescription:
      'Applications de chat IA locales et assistants comparés par type — bureau, mobile, web auto-hébergé, assistants personnels, jeu de rôle — avec MCP, Ollama, usage hors ligne et plus, d\'après la documentation officielle.',
    audience:
      'Développeurs, auto-hébergeurs et utilisateurs soucieux de leur vie privée qui choisissent une application de chat ou un assistant local pour leur ordinateur, leur téléphone ou leur serveur, et qui veulent les différences présentées par type d\'outil, et non dans une seule liste mélangée.',
    readTime: '12 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'comparatif applications de chat IA locales',
    targetKeywords: [
      'meilleure application de chat ia locale',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      'application de chat ia hors ligne iphone android',
      'comparatif clients de chat llm locaux',
      'alternative à chatgpt auto-hébergée',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**Le répertoire PromptQuorum recense ${CA_TOTAL} applications de chat locales et assistants, en cinq types : bureau (${CA_DESKTOP}), mobile (${CA_MOBILE}), web et CLI (${CA_WEB_CLI}), assistants personnels (${CA_PERSONAL_ASSISTANTS}) et jeu de rôle (${CA_ROLEPLAY}).** Certains outils figurent dans plusieurs types. Choisissez le type, puis lisez le tableau et chaque avis.`,
    quickAnswerTop: {
      en: {
        question: 'Quelle application de chat locale dois-je utiliser ?',
        answer:
          'Cela dépend de l\'endroit où vous voulez discuter : comparez donc un seul type à la fois. Choisissez selon votre contrainte principale — appareil, usage hors ligne, MCP, Ollama ou chat avec fichiers — et appuyez-vous sur le tableau ci-dessous.',
        bullets: [
          `Applications de chat de bureau : ${SEG['desktop-chat']} outils comparés (moteur propre, Ollama, MCP, fichiers, voix).`,
          `Applications de chat mobiles : ${SEG['mobile-chat']} outils comparés sur l'usage hors ligne, l'import de modèles, les téléchargements dans l'application, la saisie d'images et la voix.`,
          `Clients web et en ligne de commande : ${SEG['web-chat']} outils comparés sur Docker, le multi-utilisateur, Ollama, les points d'accès, le chat avec des fichiers et MCP.`,
          `Les assistants personnels (${SEG['assistants']}) et les applications de jeu de rôle (${SEG['roleplay']}) sont comparés sur les fonctionnalités qui comptent pour chacun.`,
          'Un tiret (—) signifie que la documentation du projet ne le mentionne pas, et non que la fonctionnalité est absente.',
        ],
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Méthode de comparaison de PromptQuorum', anchor: 'how-we-compared' },
      { label: 'Tableau comparatif', anchor: 'comparison-table' },
      { label: 'Applications de chat de bureau : ce qui les distingue', anchor: 'desktop-differences' },
      { label: 'Applications de chat mobiles : ce qui les distingue', anchor: 'mobile-differences' },
      { label: 'Clients web et en ligne de commande : ce qui les distingue', anchor: 'web-differences' },
      { label: 'Assistants personnels : ce qui les distingue', anchor: 'assistant-differences' },
      { label: 'Jeu de rôle et compagnons : ce qui les distingue', anchor: 'roleplay-differences' },
      { label: 'Installé en local ne veut pas dire traité en local', anchor: 'local-scope' },
      { label: 'Ce que cette comparaison ne peut pas vous dire', anchor: 'limitations' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Les applications de chat locales sont cinq types de produits différents — applications de bureau, applications pour téléphone, interfaces web auto-hébergées, assistants personnels et outils de jeu de rôle — si bien que les ${CA_TOTAL} outils du répertoire PromptQuorum sont comparés au sein de chaque type, à l'aide d'un tableau généré à partir des mêmes données que l'avis de chaque outil.`,
          },
          {
            type: 'plain-terms',
            text: 'Certaines applications s\'installent sur un ordinateur, d\'autres sur un téléphone, d\'autres encore s\'hébergent soi-même et s\'ouvrent dans un navigateur ; certaines jouent le rôle d\'assistant qui fait des choses pour vous, et d\'autres sont conçues pour le jeu de rôle avec des personnages. Comparer une application pour téléphone et une interface web côté serveur sur les mêmes fonctionnalités n\'a pas de sens : ce guide compare donc ce qui est comparable.',
          },
        ],
        items: [
          `${CA_TOTAL} outils, cinq types : applications de chat de bureau (${CA_DESKTOP}), applications de chat mobiles (${CA_MOBILE}), clients de chat web et en ligne de commande (${CA_WEB_CLI}), assistants personnels (${CA_PERSONAL_ASSISTANTS}) et applications de jeu de rôle et de compagnie (${CA_ROLEPLAY}).`,
          'Le tableau est généré à partir de la fiche de chaque outil, établie d\'après son README ou son site officiel ; un tiret signifie « non mentionné dans la documentation », jamais « non ». Les applications pour téléphone sont surtout documentées par leurs pages de boutique, leurs cellules sont donc les plus clairsemées.',
          `Parmi les applications de bureau, ${CATA['desktop-chat'].mcp} documentent la prise en charge de MCP et ${CATA['desktop-chat'].ollama} celle d'Ollama ; parmi les applications pour téléphone, ${CATA['mobile-chat'].offline} documentent un usage entièrement hors ligne ; parmi les clients web, ${CATA['web-chat'].dockerDeploy} documentent un déploiement avec Docker.`,
          'Chaque nom d\'outil du tableau renvoie vers son propre avis PromptQuorum, où sont traités l\'installation et les limites.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Méthode de comparaison de PromptQuorum',
        content: [
          'Les informations de chaque outil — prix, licence, plateformes, besoins matériels et attributs propres à la catégorie — sont enregistrées une seule fois, dans la fiche du répertoire de cet outil. Le tableau comparatif ci-dessous est généré à partir de ces fiches, et l\'avis de l\'outil s\'appuie sur la même fiche : les deux ne peuvent donc pas indiquer des valeurs différentes.',
          'Les attributs propres à la catégorie (par exemple la prise en charge de MCP ou l\'usage hors ligne) ont été relevés dans le README ou le site officiel de chaque projet et comparés à la formulation exacte qui s\'y trouve. Lorsque la documentation reste muette, le tableau affiche un tiret plutôt que de deviner ; lorsqu\'une affirmation est nuancée (feuille de route uniquement, offre payante ou condition comme un serveur séparé), l\'attribut est exclu du tableau et traité dans l\'avis de l\'outil.',
          'Seuls les outils disposant de leur propre avis PromptQuorum figurent dans le tableau. Pour quelques applications (AI on Device, Chatty-mini et LocalAI: Offline AI Chat LLM), le répertoire n\'a enregistré aucun attribut propre à la catégorie : leurs cellules sont donc des tirets. La comparaison ne classe pas les outils, car le bon choix dépend de votre contrainte.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau comparatif',
        content: 'Choisissez ci-dessous un type d\'outil, puis lisez la ligne de gauche à droite. Cliquez sur le nom d\'un outil pour ouvrir son avis PromptQuorum complet.',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: 'Applications de chat de bureau : ce qui les distingue',
        items: [
          `**Exécute les modèles lui-même.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'fr')} documentent l'exécution autonome de modèles, sans serveur séparé.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'fr')} documentent la connexion à Ollama.`,
          `**Points d'accès compatibles OpenAI.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'fr')} documentent la connexion à des points d'accès compatibles OpenAI.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'fr')} documentent la prise en charge de MCP.`,
          `**Chat avec vos fichiers.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'fr')} documentent le chat avec vos propres fichiers.`,
          `**Voix.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'fr')} documentent l'entrée ou la sortie vocale.`,
          `**Prix.** Sur les ${DESK.count} applications de bureau, ${DESK.price.free} sont gratuites, ${DESK.price.freemium} freemium et ${DESK.price.paid} payante${DESK.price.paid === 1 ? '' : 's'}. Consultez chaque avis pour savoir ce qu'ajoute l'offre payante.`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: 'Applications de chat mobiles : ce qui les distingue',
        items: [
          `**Entièrement hors ligne.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'fr')} documentent un fonctionnement entièrement hors ligne sur l'appareil.`,
          `**Import de vos propres modèles.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'fr')} documentent l'import de vos propres fichiers de modèle.`,
          `**Téléchargement de modèles dans l'application.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'fr')} documentent le téléchargement de modèles directement dans l'application.`,
          `**Saisie d'images.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'fr')} documentent la saisie d'images.`,
          `**Voix.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'fr')} documentent l'entrée ou la sortie vocale.`,
          `**Prix.** Sur les ${MOBILE.count} applications pour téléphone, ${MOBILE.price.free} sont gratuites, ${MOBILE.price.freemium} freemium et ${MOBILE.price.paid} payantes.`,
          '**Documentation.** La plupart des applications pour téléphone sont documentées uniquement par leur page de boutique ou leur site, qui en dit bien moins qu\'un README : ce tableau contient donc plus de tirets que les autres.',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: 'Clients web et en ligne de commande : ce qui les distingue',
        items: [
          `**Docker et auto-hébergement.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'fr')} documentent un déploiement Docker ou auto-hébergé.`,
          `**Plusieurs utilisateurs.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'fr')} documentent la prise en charge multi-utilisateur.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'fr')} documentent la connexion à Ollama.`,
          `**Points d'accès compatibles OpenAI.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'fr')} documentent la connexion à des points d'accès compatibles OpenAI.`,
          `**Chat avec vos fichiers.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'fr')} documentent le chat avec vos propres fichiers.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'fr')} documentent la prise en charge de MCP.`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: 'Assistants personnels : ce qui les distingue',
        items: [
          `**LLM locaux.** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'fr')} documentent le fonctionnement avec des LLM locaux.`,
          `**Voix.** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'fr')} documentent l'entrée ou la sortie vocale.`,
          `**Mémoire persistante.** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'fr')} documentent une mémoire persistante.`,
          `**Utilisation d'outils et actions.** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'fr')} documentent l'utilisation d'outils ou d'actions.`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: 'Jeu de rôle et compagnons : ce qui les distingue',
        items: [
          `**Lorebooks.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'fr')} documentent la prise en charge des lorebooks ou du world info.`,
          `**Discussions de groupe.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'fr')} documentent les discussions de groupe.`,
          `**Couverture.** ${CA_ROLEPLAY} outils figurent dans ce groupe, et plusieurs fonctionnalités de jeu de rôle (comme les cartes de personnage) sont décrites différemment d'un projet à l'autre ; elles sont donc traitées dans l'avis de chaque outil et non dans le tableau.`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: 'Installé en local ne veut pas dire traité en local',
        items: [
          `**L'application et le modèle sont deux choix distincts.** Dans le tableau de bureau, la colonne « Exécute les modèles lui-même » indique quelles applications embarquent leur propre moteur ; les autres se connectent à Ollama ou à un point d'accès que vous fournissez. Le README d'Open WebUI (lu le 23 décembre 2026) décrit la connexion de modèles locaux via Ollama et l'usage d'API compatibles OpenAI pour des modèles locaux et cloud.`,
          `**Certaines applications peuvent aussi joindre des fournisseurs cloud.** Le README de Jan (lu le 23 décembre 2026) mentionne des connexions aux modèles GPT via OpenAI, aux modèles Claude via Anthropic, à Mistral, Groq, MiniMax et d'autres, et indique que tout s'exécute en local quand vous le souhaitez. La destination d'une requête dépend du modèle choisi.`,
          `**Recherche, synchronisation et embeddings sont des réglages distincts.** La recherche web, les dossiers synchronisés dans le cloud et les services d'embeddings hébergés peuvent envoyer du texte hors de l'appareil même si le modèle de chat tourne en local. Lisez l'avis de l'outil et la politique de confidentialité de l'éditeur pour chaque fonction que vous activez.`,
          `**La maîtrise des langues vient du modèle.** La qualité des réponses en japonais, en coréen ou en allemand dépend largement du modèle chargé : consultez sa fiche. PromptQuorum n'a mesuré la qualité des réponses des outils listés dans aucune langue.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ce que cette comparaison ne peut pas vous dire',
        items: [
          'Elle compare des capacités documentées, pas la qualité. Elle ne dit rien de la qualité des réponses, de la vitesse d\'un modèle sur votre appareil ni du soin apporté à l\'interface — PromptQuorum n\'a pas mesuré ces points pour les outils listés.',
          'Les tirets sont des lacunes dans la documentation que PromptQuorum a lue, pas des constats négatifs. Certains outils peuvent prendre en charge une fonctionnalité que leur README ou leur page de boutique ne mentionne pas.',
          'Les applications pour téléphone changent souvent et sont décrites surtout par leurs pages de boutique : consultez la page actuelle et l\'avis de l\'outil avant de l\'installer.',
          'Les outils évoluent rapidement. L\'avis de chaque outil indique la version qu\'il couvre, et ce guide est actualisé lorsqu\'un avis l\'est.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Pourquoi les applications de chat de bureau, mobiles et auto-hébergées sont-elles comparées séparément ?',
            a: 'Ce sont des produits différents, avec des contraintes différentes : une application pour téléphone exécute de petits modèles sur l\'appareil, une application de bureau peut en exécuter de plus grands, et une interface web auto-hébergée est un serveur que l\'on exploite pour soi ou pour une équipe. La plupart des attributs n\'ont de sens qu\'au sein d\'un même type ; les réunir dans un seul tableau laisserait la plupart des cellules vides ou dénuées de sens.',
          },
          {
            q: 'Que signifie un tiret dans le tableau comparatif ?',
            a: 'Cela signifie que la documentation du projet ne mentionne pas cet attribut. Cela ne veut pas dire que la fonctionnalité est absente ; consultez l\'avis de l\'outil ou son dépôt.',
          },
          {
            q: 'Pourquoi un outil apparaît-il dans plusieurs tableaux ?',
            a: 'Certains outils sont disponibles sur plusieurs types d\'appareils — par exemple une version de bureau et une version pour téléphone — et sont donc listés dans chaque type auquel ils appartiennent, avec les attributs qui s\'appliquent à ce type.',
          },
          {
            q: 'Un de ces outils a-t-il un lien d\'affiliation ?',
            a: 'Non. PromptQuorum n\'a aucune relation d\'affiliation avec les outils de ce comparatif au moment de la rédaction, et aucun lien ici ne rapporte de commission.',
          },
          {
            q: 'À quelle fréquence ce comparatif est-il mis à jour ?',
            a: 'Il est actualisé deux fois par an, ainsi qu\'à chaque mise à jour de l\'avis d\'un des outils listés, car le tableau est généré à partir des mêmes données que ces avis.',
          },
          {
            q: `Une application de chat locale garde-t-elle toutes mes données sur mon appareil ?`,
            a: `Pas automatiquement. Une application de chat locale garde les requêtes sur l'appareil seulement si elle utilise un modèle local et aucune fonction cloud. Le README de Jan (lu le 23 décembre 2026) mentionne des connexions à des fournisseurs cloud comme OpenAI et Anthropic, et le README d'Open WebUI (lu le 23 décembre 2026) décrit des API compatibles OpenAI pour des modèles locaux et cloud. Vérifiez quel modèle et quelles fonctions annexes, comme la recherche web, un outil utilise.`,
          },
          {
            q: `Une application de chat locale peut-elle remplacer ChatGPT ?`,
            a: `Cette comparaison mesure des fonctions documentées, pas la qualité ni la vitesse des réponses : elle ne peut donc pas le dire. La qualité dépend surtout du modèle exécuté et de votre matériel. Essayez une petite tâche réelle avec un modèle local avant de vous y fier.`,
          },
          {
            q: `Quelle différence entre une application de chat et un exécuteur de modèles comme Ollama ?`,
            a: `Une application de chat est l'interface dans laquelle vous écrivez. Un exécuteur de modèles comme Ollama charge le modèle et le met à disposition d'autres programmes. Certaines applications de chat embarquent leur propre exécuteur, ce que montre la colonne « Exécute les modèles lui-même » du tableau de bureau ; d'autres se connectent à Ollama ou à un autre point d'accès.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Le README, le site ou la page de boutique officiels de chaque outil, indiqués dans l\'avis PromptQuorum de cet outil (accessible depuis le tableau comparatif).',
          '[Répertoire PromptQuorum des applications d\'IA locales](/fr/directory) — la fiche à partir de laquelle chaque ligne du tableau est générée.',
          `[README de Jan sur GitHub](https://github.com/janhq/jan) — déclarations sur l'intégration cloud et l'exécution locale, lu le 23 décembre 2026.`,
          `[README d'Open WebUI sur GitHub](https://github.com/open-webui/open-webui) — connexions Ollama et API compatibles OpenAI, lu le 23 décembre 2026.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          `[Répertoire de logiciels locaux](/fr/directory) — parcourez ${TOTAL_APP_COUNT} applications d'IA locales et filtrez par catégorie.`,
          '[Moteurs d\'inférence, runtimes et passerelles locaux : comparatif](/fr/power-local-llm/local-llm-run-serve-compared) — les outils qui exécutent les modèles derrière ces applications.',
          '[Outils locaux de connaissance et de recherche : comparatif](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — chat avec des documents, RAG et intégrations de notes.',
          '[Assistants IA locaux comparés : types, mémoire et plateformes](/fr/power-local-llm/local-ai-personal-assistants-compared) — une comparaison plus détaillée des assistants IA locaux pour les e-mails, les notes et le quotidien.',
          '[Meilleurs assistants IA locaux : 8 choix pour les e-mails, les notes et les tâches du quotidien](/fr/power-local-llm/best-local-ai-personal-assistants) — une liste de choix pour les e-mails, les notes et les tâches du quotidien.',
          '[Meilleures applications de chat IA locale : 8 choix pour ordinateur, téléphone et navigateur](/fr/power-local-llm/best-local-ai-chat-apps) — une liste de choix pour discuter sur ordinateur, téléphone et navigateur.',
          '[Meilleures applications d’écriture avec IA locale : 8 choix pour réécrire et rédiger vos e-mails](/fr/power-local-llm/best-local-ai-writing-apps) — une liste de choix pour réécrire des textes et rédiger des e-mails.',
          '[Meilleures applications d’IA locale pour le jeu de rôle et les compagnons : 8 choix pour le chat avec personnages](/fr/power-local-llm/best-local-ai-roleplay-companion-apps) — une liste de choix pour discuter avec des personnages.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Applications de chat IA locales et assistants : comparatif (2026) — bureau, mobile, auto-hébergé, assistants et jeu de rôle',
      description:
        `Comparez ${CA_TOTAL} applications de chat IA locales et assistants côte à côte : bureau, mobile, web auto-hébergé, assistants personnels et jeu de rôle, d'après la documentation officielle.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'fr',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Utilisateurs qui choisissent des applications de chat IA locales et des assistants' },
      about: [
        { '@type': 'Thing', name: 'Applications de chat LLM locales' },
        { '@type': 'Thing', name: 'Assistants IA' },
        { '@type': 'Thing', name: 'IA auto-hébergée' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: 'Applications de chat IA locales et assistants : comparatif (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: 'Apps de chat y asistentes locales, comparados (2026): escritorio, móvil, autoalojados, asistentes y rol',
    seoTitle: 'Apps de chat y asistentes de IA locales: comparativa 2026',
    intro:
      `Las apps de chat que ejecutan modelos de lenguaje en tu propio hardware no son una única categoría de producto: una app de escritorio, una app de móvil, una interfaz web autoalojada, un asistente personal y una herramienta de rol resuelven problemas distintos, y ninguna lista de funciones única permite compararlas con justicia. Esta guía compara ${CA_TOTAL} herramientas gratuitas y de pago, un tipo cada vez, con una tabla comparativa generada a partir de los mismos datos que el análisis propio de cada herramienta en PromptQuorum, de modo que la tabla y los análisis no pueden contradecirse.`,
    metaDescription:
      `Compara ${CA_TOTAL} apps de chat y asistentes de IA locales por tipo: escritorio, móvil, web autoalojada, asistentes y rol. MCP, Ollama y offline según la doc.`,
    twitterDescription:
      'Apps de chat y asistentes locales comparados por tipo — escritorio, móvil, web autoalojada, asistentes personales, rol — con MCP, Ollama, uso offline y más, según la documentación oficial.',
    audience:
      'Desarrolladores, usuarios que se autoalojan y usuarios preocupados por la privacidad que eligen una app de chat o un asistente local para su ordenador, móvil o servidor, y quieren ver las diferencias por tipo de herramienta, no una lista mezclada.',
    readTime: '12 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'apps de chat locales comparadas',
    targetKeywords: [
      'mejor app de chat de ia local',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      'app de chat de ia offline iphone android',
      'comparativa de clientes de chat llm locales',
      'alternativa autoalojada a chatgpt',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**El directorio de PromptQuorum recoge ${CA_TOTAL} apps de chat y asistentes locales, en cinco tipos: escritorio (${CA_DESKTOP}), móvil (${CA_MOBILE}), web y CLI (${CA_WEB_CLI}), asistentes personales (${CA_PERSONAL_ASSISTANTS}) y rol (${CA_ROLEPLAY}).** Algunas herramientas aparecen en varios tipos. Elige el tipo y lee la tabla y cada análisis individual.`,
    quickAnswerTop: {
      en: {
        question: '¿Qué app de chat local debería usar?',
        answer:
          'Depende de dónde quieras chatear, así que compara dentro de un solo tipo cada vez. Elige según tu restricción principal — dispositivo, uso offline, MCP, Ollama o chat con archivos — y usa la tabla de abajo.',
        bullets: [
          `Apps de chat de escritorio: ${SEG['desktop-chat']} herramientas comparadas en motor propio, Ollama, MCP, archivos y voz.`,
          `Apps de chat para móvil: ${SEG['mobile-chat']} herramientas comparadas en uso offline, importación de modelos, descargas dentro de la app, entrada de imágenes y voz.`,
          `Clientes web y de línea de comandos: ${SEG['web-chat']} herramientas comparadas en Docker, multiusuario, Ollama, endpoints, chat con archivos y MCP.`,
          `Los asistentes personales (${SEG['assistants']}) y las apps de rol (${SEG['roleplay']}) se comparan en las funciones que importan en cada caso.`,
          'Un guion (—) significa que la documentación del proyecto no lo indica, no que la función no exista.',
        ],
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Cómo compara PromptQuorum', anchor: 'how-we-compared' },
      { label: 'Tabla comparativa', anchor: 'comparison-table' },
      { label: 'Apps de chat de escritorio: en qué se diferencian', anchor: 'desktop-differences' },
      { label: 'Apps de chat para móvil: en qué se diferencian', anchor: 'mobile-differences' },
      { label: 'Clientes web y de línea de comandos: en qué se diferencian', anchor: 'web-differences' },
      { label: 'Asistentes personales: en qué se diferencian', anchor: 'assistant-differences' },
      { label: 'Rol y compañía: en qué se diferencian', anchor: 'roleplay-differences' },
      { label: 'Instalado en local no significa procesado en local', anchor: 'local-scope' },
      { label: 'Lo que esta comparativa no puede decirte', anchor: 'limitations' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Las apps de chat locales son cinco tipos distintos de producto — apps de escritorio, apps de móvil, interfaces web autoalojadas, asistentes personales y herramientas de rol — por eso las ${CA_TOTAL} herramientas del directorio de PromptQuorum se comparan dentro de cada tipo, con una tabla generada a partir de los mismos datos que el análisis propio de cada herramienta.`,
          },
          {
            type: 'plain-terms',
            text: 'Unas apps se instalan en un ordenador, otras en un móvil, otras las alojas tú mismo y abres en el navegador, otras actúan como un asistente que hace cosas por ti y otras están pensadas para el rol con personajes. Comparar una app de móvil con una interfaz web de servidor según las mismas funciones no tiene sentido, así que esta guía compara elementos del mismo tipo.',
          },
        ],
        items: [
          `${CA_TOTAL} herramientas, cinco tipos: apps de chat de escritorio (${CA_DESKTOP}), apps de chat para móvil (${CA_MOBILE}), clientes de chat web y de línea de comandos (${CA_WEB_CLI}), asistentes personales (${CA_PERSONAL_ASSISTANTS}) y apps de rol y compañía (${CA_ROLEPLAY}).`,
          'La tabla se genera a partir del registro de cada herramienta y se basa en su README o sitio oficial; un guion significa "no indicado en la documentación", nunca "no". Las apps de móvil están documentadas sobre todo por sus fichas de la tienda, así que sus celdas son las más escasas.',
          `Entre las apps de escritorio, ${CATA['desktop-chat'].mcp} documentan compatibilidad con MCP y ${CATA['desktop-chat'].ollama} con Ollama; entre las apps de móvil, ${CATA['mobile-chat'].offline} documentan el uso totalmente offline; entre los clientes web, ${CATA['web-chat'].dockerDeploy} documentan el despliegue con Docker.`,
          'Cada nombre de herramienta de la tabla enlaza con su propio análisis en PromptQuorum, donde se cubren los pasos de instalación y los límites.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Cómo compara PromptQuorum',
        content: [
          'Los datos de cada herramienta — precio, licencia, plataformas, requisitos de hardware y atributos propios de su categoría — se guardan una sola vez, en el registro de esa herramienta en el directorio. La tabla comparativa de abajo se genera a partir de esos registros y el análisis de cada herramienta se basa en el mismo registro, así que ambos no pueden indicar valores distintos.',
          'Los atributos propios de cada categoría (por ejemplo, compatibilidad con MCP o uso offline) se tomaron del README o del sitio web oficial de cada proyecto y se compararon con la redacción exacta que aparece allí. Cuando la documentación guarda silencio, la tabla muestra un guion en lugar de suponer; cuando una afirmación viene con condiciones (solo en la hoja de ruta, un nivel de pago o un requisito como un servidor aparte), el atributo se deja fuera de la tabla y se explica en el análisis de la herramienta.',
          'Solo las herramientas con su propio análisis en PromptQuorum figuran en la tabla. En unas pocas apps (AI on Device, Chatty-mini y LocalAI: Offline AI Chat LLM) el directorio no ha registrado atributos propios de la categoría, por lo que sus celdas son guiones. La comparativa no clasifica las herramientas por calidad, porque la adecuada depende de tu restricción.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa',
        content: 'Elige abajo un tipo de herramienta y lee la fila de izquierda a derecha. Haz clic en el nombre de una herramienta para abrir su análisis completo en PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: 'Apps de chat de escritorio: en qué se diferencian',
        items: [
          `**Ejecuta los modelos por sí misma.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'es')} documentan la ejecución de modelos por sí mismas, sin un servidor aparte.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'es')} documentan la conexión con Ollama.`,
          `**Endpoints compatibles con OpenAI.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'es')} documentan la conexión con endpoints compatibles con OpenAI.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'es')} documentan compatibilidad con MCP.`,
          `**Chat con tus archivos.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'es')} documentan el chat con tus propios archivos.`,
          `**Voz.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'es')} documentan entrada o salida de voz.`,
          `**Precio.** De las ${DESK.count} apps de escritorio, ${DESK.price.free} son gratuitas, ${DESK.price.freemium} freemium y ${DESK.price.paid} de pago. Consulta cada análisis para ver qué añade el nivel de pago.`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: 'Apps de chat para móvil: en qué se diferencian',
        items: [
          `**Totalmente offline.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'es')} documentan el funcionamiento totalmente offline en el dispositivo.`,
          `**Importar tus propios modelos.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'es')} documentan la importación de tus propios archivos de modelo.`,
          `**Descarga de modelos dentro de la app.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'es')} documentan la descarga de modelos dentro de la app.`,
          `**Entrada de imágenes.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'es')} documentan la entrada de imágenes.`,
          `**Voz.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'es')} documentan entrada o salida de voz.`,
          `**Precio.** De las ${MOBILE.count} apps de móvil, ${MOBILE.price.free} son gratuitas, ${MOBILE.price.freemium} freemium y ${MOBILE.price.paid} de pago.`,
          '**Documentación.** La mayoría de las apps de móvil están documentadas solo por su ficha de la tienda o su sitio web, que indican mucho menos que un README, por lo que esta tabla tiene más guiones que las demás.',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: 'Clientes web y de línea de comandos: en qué se diferencian',
        items: [
          `**Docker y autoalojamiento.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'es')} documentan el despliegue con Docker o autoalojado.`,
          `**Varios usuarios.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'es')} documentan compatibilidad multiusuario.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'es')} documentan la conexión con Ollama.`,
          `**Endpoints compatibles con OpenAI.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'es')} documentan la conexión con endpoints compatibles con OpenAI.`,
          `**Chat con tus archivos.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'es')} documentan el chat con tus propios archivos.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'es')} documentan compatibilidad con MCP.`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: 'Asistentes personales: en qué se diferencian',
        items: [
          `**LLM locales.** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'es')} documentan el trabajo con LLM locales.`,
          `**Voz.** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'es')} documentan entrada o salida de voz.`,
          `**Memoria persistente.** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'es')} documentan la memoria persistente.`,
          `**Uso de herramientas y acciones.** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'es')} documentan el uso de herramientas o acciones.`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: 'Rol y compañía: en qué se diferencian',
        items: [
          `**Lorebooks.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'es')} documentan compatibilidad con lorebooks o world info.`,
          `**Chats grupales.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'es')} documentan los chats grupales.`,
          `**Cobertura.** Hay ${CA_ROLEPLAY} herramientas en este grupo y varias funciones de rol (como las tarjetas de personaje) se describen de forma distinta según el proyecto, por lo que se tratan en el análisis de cada herramienta y no en la tabla.`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: 'Instalado en local no significa procesado en local',
        items: [
          `**La app y el modelo son decisiones separadas.** En la tabla de escritorio, la columna «Ejecuta los modelos por sí mismo» muestra qué apps traen su propio motor; las demás se conectan a Ollama o a un endpoint que tú indicas. El README de Open WebUI (leído el 23 de diciembre de 2026) describe la conexión de modelos locales mediante Ollama y el uso de API compatibles con OpenAI para modelos locales y en la nube.`,
          `**Algunas apps también pueden llegar a proveedores en la nube.** El README de Jan (leído el 23 de diciembre de 2026) menciona conexiones con modelos GPT a través de OpenAI, con modelos Claude a través de Anthropic, y con Mistral, Groq, MiniMax y otros, e indica que todo se ejecuta en local cuando tú quieres. A dónde va un prompt depende del modelo que elijas.`,
          `**Búsqueda, sincronización y embeddings son interruptores aparte.** La búsqueda web, las carpetas sincronizadas en la nube y los servicios de embeddings alojados pueden enviar texto fuera del dispositivo aunque el modelo de chat sea local. Lee el análisis de la herramienta y la política de privacidad del fabricante para cada función que actives.`,
          `**La capacidad en cada idioma viene del modelo.** Lo bien que una app responde en japonés, coreano o alemán depende en gran medida del modelo que cargues, así que consulta su ficha. PromptQuorum no ha medido la calidad de las respuestas de las herramientas listadas en ningún idioma.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Lo que esta comparativa no puede decirte',
        items: [
          'Compara capacidades documentadas, no calidad. No dice nada sobre lo buenas que son las respuestas, la velocidad a la que se ejecuta un modelo en tu dispositivo o lo pulida que es la interfaz: PromptQuorum no ha medido estos aspectos en las herramientas listadas.',
          'Los guiones son lagunas en la documentación que PromptQuorum leyó, no hallazgos negativos. Algunas herramientas pueden admitir una función que su README o su ficha de la tienda no menciona.',
          'Las apps de móvil cambian a menudo y se describen sobre todo por sus fichas de la tienda, así que consulta la ficha actual y el análisis de la herramienta antes de instalarla.',
          'Las herramientas cambian rápido. El análisis de cada herramienta indica la versión que cubre, y esta guía se actualiza cuando se actualiza un análisis.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Por qué se comparan por separado las apps de chat de escritorio, de móvil y autoalojadas?',
            a: 'Son productos distintos con restricciones distintas: una app de móvil ejecuta modelos pequeños en el dispositivo, una app de escritorio puede ejecutar modelos mayores y una interfaz web autoalojada es un servidor que ejecutas para ti o para un equipo. La mayoría de los atributos solo tienen sentido dentro de un tipo, así que compararlos en una sola tabla dejaría la mayoría de las celdas vacías o sin sentido.',
          },
          {
            q: '¿Qué significa un guion en la tabla comparativa?',
            a: 'Significa que la propia documentación del proyecto no indica ese atributo. No significa que la función no exista; consulta el análisis de la herramienta o su repositorio.',
          },
          {
            q: '¿Por qué una herramienta aparece en más de una tabla?',
            a: 'Algunas herramientas están disponibles en más de un tipo de dispositivo — por ejemplo, una versión de escritorio y otra de móvil — por lo que aparecen en cada tipo al que pertenecen, con los atributos que corresponden a ese tipo.',
          },
          {
            q: '¿Alguna de estas herramientas tiene un enlace de afiliado?',
            a: 'No. PromptQuorum no tiene ninguna relación de afiliación con ninguna herramienta de esta comparativa en el momento de escribir esto, y ningún enlace de aquí genera una comisión.',
          },
          {
            q: '¿Con qué frecuencia se actualiza esta comparativa?',
            a: 'Se actualiza dos veces al año y cada vez que se actualiza el análisis de alguna de las herramientas listadas, porque la tabla se genera a partir de los mismos datos que esos análisis.',
          },
          {
            q: `¿Una app de chat local guarda todos mis datos en mi dispositivo?`,
            a: `No automáticamente. Una app de chat local mantiene los prompts en el dispositivo solo si usa un modelo local y ninguna función en la nube. El README de Jan (leído el 23 de diciembre de 2026) menciona conexiones con proveedores en la nube como OpenAI y Anthropic, y el README de Open WebUI (leído el 23 de diciembre de 2026) describe API compatibles con OpenAI para modelos locales y en la nube. Comprueba qué modelo y qué funciones adicionales, como la búsqueda web, usa una herramienta.`,
          },
          {
            q: `¿Puede una app de chat local sustituir a ChatGPT?`,
            a: `Esta comparativa mide funciones documentadas, no calidad ni velocidad de las respuestas, así que no puede decirlo. La calidad depende sobre todo del modelo que ejecutes y de tu hardware. Prueba una tarea real pequeña con un modelo local antes de confiar en él.`,
          },
          {
            q: `¿Qué diferencia hay entre una app de chat y un ejecutor de modelos como Ollama?`,
            a: `Una app de chat es la interfaz en la que escribes. Un ejecutor de modelos como Ollama carga el modelo y lo ofrece a otros programas. Algunas apps de chat traen su propio ejecutor, como muestra la columna «Ejecuta los modelos por sí mismo» de la tabla de escritorio; otras se conectan a Ollama o a otro endpoint.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'El README, el sitio web o la ficha de la tienda oficiales de cada herramienta, indicados en el análisis de esa herramienta en PromptQuorum (enlazado desde la tabla comparativa).',
          '[Directorio de apps de IA local de PromptQuorum](/es/directory) — el registro a partir del cual se genera cada fila de la tabla.',
          `[README de Jan en GitHub](https://github.com/janhq/jan) — declaraciones sobre integración en la nube y ejecución local, leído el 23 de diciembre de 2026.`,
          `[README de Open WebUI en GitHub](https://github.com/open-webui/open-webui) — conexiones con Ollama y API compatibles con OpenAI, leído el 23 de diciembre de 2026.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          `[Directorio de software local](/es/directory) — explora las ${TOTAL_APP_COUNT} apps de IA local y filtra por categoría.`,
          '[Motores de inferencia, runtimes y gateways locales, comparados](/es/power-local-llm/local-llm-run-serve-compared) — las herramientas que ejecutan los modelos detrás de estas apps.',
          '[Herramientas locales de conocimiento y recuperación, comparadas](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — chat con documentos, RAG e integraciones de notas.',
          '[Asistentes personales de IA local comparados: tipos, memoria y plataformas](/es/power-local-llm/local-ai-personal-assistants-compared) — una comparación más detallada de los asistentes de IA local para correo, notas y tareas diarias.',
          '[Mejores asistentes personales de IA local: 8 opciones para correo, notas y tareas diarias](/es/power-local-llm/best-local-ai-personal-assistants) — una lista de opciones para correo, notas y tareas diarias.',
          '[Mejores apps de chat con IA local: 8 opciones para PC, móvil y navegador](/es/power-local-llm/best-local-ai-chat-apps) — una lista de opciones para chatear en PC, móvil y navegador.',
          '[Mejores apps de escritura con IA local: 8 opciones para reescribir y redactar correos](/es/power-local-llm/best-local-ai-writing-apps) — una lista de opciones para reescribir textos y redactar correos.',
          '[Mejores apps de IA local para rol y compañeros: 8 opciones para chatear con personajes](/es/power-local-llm/best-local-ai-roleplay-companion-apps) — una lista de opciones para chatear con personajes.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Apps de chat y asistentes locales, comparados (2026): escritorio, móvil, autoalojados, asistentes y rol',
      description:
        `Compara ${CA_TOTAL} apps de chat y asistentes de IA locales: escritorio, móvil, web autoalojada, asistentes personales y rol, según la documentación oficial.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'es',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Usuarios que eligen apps de chat y asistentes locales' },
      about: [
        { '@type': 'Thing', name: 'Apps de chat con LLM locales' },
        { '@type': 'Thing', name: 'Asistentes de IA' },
        { '@type': 'Thing', name: 'IA autoalojada' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: 'Apps de chat y asistentes locales, comparados (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: 'ローカルチャットアプリとAIアシスタント比較(2026):デスクトップ、モバイル、セルフホスト、アシスタント、ロールプレイ',
    seoTitle: 'ローカルチャットアプリ&AIアシスタント比較2026',
    intro:
      `自分のハードウェア上で言語モデルを動かすチャットアプリは、ひとつの製品カテゴリではありません。デスクトップアプリ、スマートフォンアプリ、セルフホスト型のWebインターフェース、パーソナルアシスタント、ロールプレイツールはそれぞれ別の課題を解決するため、単一の機能一覧では公平に比較できません。このガイドでは、無料・有料の${CA_TOTAL}ツールを種類ごとに比較します。比較表は各ツールのPromptQuorumレビューと同じデータから生成しているため、表とレビューの内容が食い違うことはありません。`,
    metaDescription:
      `ローカルAIチャットアプリとアシスタント${CA_TOTAL}種を種類別に比較:デスクトップ、スマホ、セルフホストWeb、コンパニオン。MCP、Ollama、オフライン対応を公式ドキュメントで整理。`,
    twitterDescription:
      'ローカルチャットアプリとアシスタントを種類別に比較 — デスクトップ、モバイル、セルフホストWeb、パーソナルアシスタント、ロールプレイ。MCP、Ollama、オフライン対応などを公式ドキュメントに基づいて整理。',
    audience:
      'パソコン、スマートフォン、サーバー向けのローカルチャットアプリやアシスタントを選ぶ開発者、セルフホスト利用者、プライバシーを重視する利用者で、ツールを1つの混在リストではなく種類ごとの違いとして把握したい方。',
    readTime: '12分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ローカルチャットアプリ比較',
    targetKeywords: [
      'おすすめ ローカル AI チャットアプリ',
      'lm studio jan gpt4all 比較',
      'open webui librechat 比較',
      'オフライン AI チャットアプリ iphone android',
      'ローカル llm チャットクライアント 比較',
      'セルフホスト chatgpt 代替',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorumのディレクトリには、ローカルのチャットアプリとアシスタントが${CA_TOTAL}件あり、デスクトップ(${CA_DESKTOP}件)、モバイル(${CA_MOBILE}件)、WebとCLI(${CA_WEB_CLI}件)、パーソナルアシスタント(${CA_PERSONAL_ASSISTANTS}件)、ロールプレイ(${CA_ROLEPLAY}件)の5種類で比較しています。**複数の種類に載るツールもあります。まず種類を選び、次に比較表と各ツールのレビューを読んでください。`,
    quickAnswerTop: {
      en: {
        question: 'どのローカルチャットアプリを使えばよいか',
        answer:
          'どこでチャットしたいかによって変わるため、種類ごとに比較してください。最も重視する条件(デバイス、オフライン動作、MCP、Ollama、ファイルとのチャット)で選び、下の表を活用してください。',
        bullets: [
          `デスクトップチャットアプリ:${SEG['desktop-chat']}ツールを、独自エンジン、Ollama、MCP、ファイルチャット、音声で比較。`,
          `モバイルチャットアプリ:${SEG['mobile-chat']}ツールを、オフライン動作、モデルのインポート、アプリ内ダウンロード、画像入力、音声で比較。`,
          `WebおよびCLIクライアント:${SEG['web-chat']}ツールを、Docker、マルチユーザー、Ollama、エンドポイント、ファイルチャット、MCPで比較。`,
          `パーソナルアシスタント(${SEG['assistants']})とロールプレイアプリ(${SEG['roleplay']})は、それぞれで重要な機能で比較。`,
          'ダッシュ(—)は、プロジェクトのドキュメントに記載がないことを意味し、その機能がないという意味ではありません。',
        ],
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: '比較の方法', anchor: 'how-we-compared' },
      { label: '比較表', anchor: 'comparison-table' },
      { label: 'デスクトップチャットアプリ:違い', anchor: 'desktop-differences' },
      { label: 'モバイルチャットアプリ:違い', anchor: 'mobile-differences' },
      { label: 'WebおよびCLIクライアント:違い', anchor: 'web-differences' },
      { label: 'パーソナルアシスタント:違い', anchor: 'assistant-differences' },
      { label: 'ロールプレイとコンパニオン:違い', anchor: 'roleplay-differences' },
      { label: 'ローカルにインストールしても処理がローカルとは限らない', anchor: 'local-scope' },
      { label: 'この比較でわからないこと', anchor: 'limitations' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '出典', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `ローカルチャットアプリはデスクトップアプリ、スマホアプリ、セルフホスト型Webインターフェース、パーソナルアシスタント、ロールプレイツールという5つの異なる種類の製品であるため、PromptQuorumディレクトリの${CA_TOTAL}ツールは、各ツールのレビューと同じデータから生成した表を使って、種類ごとに比較します。`,
          },
          {
            type: 'plain-terms',
            text: 'パソコンにインストールするもの、スマホにインストールするもの、自分でホストしてブラウザで開くもの、代わりに作業をこなすアシスタント型のもの、キャラクターとのロールプレイ向けのものがあります。スマホアプリとサーバー側のWebインターフェースを同じ機能で比べても意味がないため、このガイドでは同じ種類どうしを比較します。',
          },
        ],
        items: [
          `${CA_TOTAL}ツール、5種類:デスクトップチャットアプリ(${CA_DESKTOP})、モバイルチャットアプリ(${CA_MOBILE})、WebおよびCLIチャットクライアント(${CA_WEB_CLI})、パーソナルアシスタント(${CA_PERSONAL_ASSISTANTS})、ロールプレイ・コンパニオンアプリ(${CA_ROLEPLAY})。`,
          '表は各ツールのレコードから生成し、公式のREADMEまたはサイトに基づいています。ダッシュは「ドキュメントに記載なし」を意味し、「非対応」を意味することはありません。スマホアプリは主にストアの掲載情報しかドキュメントがないため、セルの空白が最も多くなります。',
          `デスクトップアプリのうち${CATA['desktop-chat'].mcp}件がMCP対応、${CATA['desktop-chat'].ollama}件がOllama対応をドキュメントに記載しています。スマホアプリでは${CATA['mobile-chat'].offline}件が完全オフライン動作、Webクライアントでは${CATA['web-chat'].dockerDeploy}件がDockerでのデプロイを記載しています。`,
          '表内のツール名はそれぞれ、インストール手順や制限事項を扱う専用のPromptQuorumレビューにリンクしています。',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: '比較の方法',
        content: [
          '各ツールの事実(価格、ライセンス、対応プラットフォーム、ハードウェア要件、カテゴリ固有の属性)は、そのツールのディレクトリレコードに一度だけ保存されています。下の比較表はそのレコードから生成され、ツール個別のレビューも同じレコードを参照するため、両者が異なる値を示すことはありません。',
          'カテゴリ固有の属性(たとえばMCP対応やオフライン動作)は、各プロジェクトの公式READMEまたはWebサイトから取得し、そこに書かれた文言と比較しています。ドキュメントに記載がない場合、表は推測せずダッシュを表示します。主張に条件が付く場合(ロードマップのみ、有料プラン、別サーバーが必要などの要件)は、その属性を表から外し、ツールのレビューで扱います。',
          '表に載っているのは、専用のPromptQuorumレビューがあるツールだけです。一部のアプリ(AI on Device、Chatty-mini、LocalAI: Offline AI Chat LLM)は、ディレクトリにカテゴリ固有の属性が記録されていないため、セルはダッシュです。最適なツールは重視する条件によって変わるため、この比較ではツールに順位を付けません。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content: '下でツールの種類を選び、行に沿って読み進めてください。ツール名をクリックすると、PromptQuorumの詳細レビューが開きます。',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: 'デスクトップチャットアプリ:違い',
        items: [
          `**モデルの自力実行。**${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'ja')}は、別のサーバーなしでモデルを自力で実行できると記載しています。`,
          `**Ollama。**${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'ja')}は、Ollamaへの接続を記載しています。`,
          `**OpenAI互換エンドポイント。**${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'ja')}は、OpenAI互換エンドポイントへの接続を記載しています。`,
          `**MCP。**${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'ja')}は、MCP対応を記載しています。`,
          `**ファイルとのチャット。**${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'ja')}は、自分のファイルとのチャットを記載しています。`,
          `**音声。**${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'ja')}は、音声入力または音声出力を記載しています。`,
          `**価格。**${DESK.count}のデスクトップアプリのうち、${DESK.price.free}が無料、${DESK.price.freemium}がフリーミアム、${DESK.price.paid}が有料です。有料プランで何が追加されるかは、各レビューで確認してください。`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: 'モバイルチャットアプリ:違い',
        items: [
          `**完全オフライン。**${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'ja')}は、デバイス上での完全オフライン動作を記載しています。`,
          `**独自モデルのインポート。**${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'ja')}は、独自のモデルファイルのインポートを記載しています。`,
          `**アプリ内モデルダウンロード。**${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'ja')}は、アプリ内でのモデルのダウンロードを記載しています。`,
          `**画像入力。**${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'ja')}は、画像入力を記載しています。`,
          `**音声。**${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'ja')}は、音声入力または音声出力を記載しています。`,
          `**価格。**${MOBILE.count}のスマホアプリのうち、${MOBILE.price.free}が無料、${MOBILE.price.freemium}がフリーミアム、${MOBILE.price.paid}が有料です。`,
          '**ドキュメント。**ほとんどのスマホアプリは、ストアの掲載情報かWebサイトでしか説明されておらず、READMEよりも記載が大幅に少ないため、この表は他の表よりダッシュが多くなっています。',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: 'WebおよびCLIクライアント:違い',
        items: [
          `**Dockerとセルフホスト。**${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'ja')}は、Dockerまたはセルフホストでのデプロイを記載しています。`,
          `**複数ユーザー。**${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'ja')}は、マルチユーザー対応を記載しています。`,
          `**Ollama。**${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'ja')}は、Ollamaへの接続を記載しています。`,
          `**OpenAI互換エンドポイント。**${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'ja')}は、OpenAI互換エンドポイントへの接続を記載しています。`,
          `**ファイルとのチャット。**${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'ja')}は、自分のファイルとのチャットを記載しています。`,
          `**MCP。**${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'ja')}は、MCP対応を記載しています。`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: 'パーソナルアシスタント:違い',
        items: [
          `**ローカルLLM。**${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'ja')}は、ローカルLLMとの連携を記載しています。`,
          `**音声。**${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'ja')}は、音声入力または音声出力を記載しています。`,
          `**永続メモリ。**${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'ja')}は、永続メモリを記載しています。`,
          `**ツール利用とアクション。**${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'ja')}は、ツール利用またはアクションを記載しています。`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: 'ロールプレイとコンパニオン:違い',
        items: [
          `**ロアブック。**${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'ja')}は、ロアブックまたはワールドインフォのサポートを記載しています。`,
          `**グループチャット。**${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'ja')}は、グループチャットを記載しています。`,
          `**対象範囲。**このグループに含まれるのは${CA_ROLEPLAY}ツールで、ロールプレイ関連の機能(キャラクターカードなど)はプロジェクトごとに説明のされ方が異なるため、表ではなく各ツールのレビューで扱っています。`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: 'ローカルにインストールしても処理がローカルとは限らない',
        items: [
          `**アプリとモデルは別々の選択です。** デスクトップ表の「モデルを自前で実行」列は、独自のエンジンを内蔵するアプリを示します。それ以外のアプリはOllamaや、利用者が指定するエンドポイントに接続します。Open WebUIのREADME(2026年12月23日に読み取り)には、Ollama経由でローカルモデルに接続できること、ローカルとクラウド両方のモデルにOpenAI互換APIを使えることが記載されています。`,
          `**クラウド事業者にも接続できるアプリがあります。** JanのREADME(2026年12月23日に読み取り)には、OpenAI経由のGPTモデル、Anthropic経由のClaudeモデル、Mistral、Groq、MiniMaxなどへの接続が記載され、利用者が望むときはすべてローカルで動作するとも記載されています。プロンプトの送信先は、選んだモデルによって決まります。`,
          `**検索、同期、埋め込みは別のスイッチです。** Web検索、クラウド同期フォルダ、ホスト型の埋め込みサービスは、チャットモデルがローカルで動いていても、テキストを端末の外へ送ることがあります。有効にする機能ごとに、ツールのレビューと提供元のプライバシーポリシーを読んでください。`,
          `**日本語の力はモデルで決まります。** アプリが日本語、韓国語、ドイツ語でどれだけ自然に答えるかは、読み込むモデルに左右される部分が大きいため、モデルカードを確認してください。PromptQuorumは、掲載ツールの回答品質をどの言語でも測定していません。`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'この比較でわからないこと',
        items: [
          'これは文書に記載された機能の比較であり、品質の比較ではありません。回答の出来、お使いのデバイスでのモデルの速度、インターフェースの完成度については何も述べておらず、PromptQuorumは掲載ツールについてこれらを測定していません。',
          'ダッシュは、PromptQuorumが読んだドキュメントにある記載の空白であり、否定的な結果ではありません。READMEやストアの掲載情報に書かれていなくても、その機能に対応しているツールはあるかもしれません。',
          'スマホアプリは変更が頻繁で、主にストアの掲載情報で説明されているため、インストール前に最新の掲載情報とツールのレビューを確認してください。',
          'ツールは急速に変化します。各ツールのレビューには対象としたバージョンを明記しており、このガイドはレビューが更新されるたびに更新されます。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'デスクトップ、モバイル、セルフホストのチャットアプリを別々に比較するのはなぜですか?',
            a: 'それぞれ制約の異なる別の製品だからです。スマホアプリは小さなモデルをデバイス上で動かし、デスクトップアプリはより大きなモデルを動かせ、セルフホスト型のWebインターフェースは自分やチームのために運用するサーバーです。ほとんどの属性は1つの種類の中でしか意味を持たないため、1つの表で比較するとセルの大半が空白か無意味になってしまいます。',
          },
          {
            q: '比較表のダッシュは何を意味しますか?',
            a: 'プロジェクト自身のドキュメントにその属性の記載がないことを意味します。その機能がないという意味ではありません。ツールのレビューやリポジトリで確認してください。',
          },
          {
            q: '1つのツールが複数の表に登場するのはなぜですか?',
            a: 'デスクトップ版とスマホ版のように、複数の種類のデバイスで使えるツールがあり、該当する種類のそれぞれに、その種類に当てはまる属性とともに掲載しているためです。',
          },
          {
            q: 'これらのツールにアフィリエイトリンクはありますか?',
            a: 'いいえ。執筆時点で、PromptQuorumはこの比較に含まれるどのツールともアフィリエイト関係になく、ここにあるリンクから手数料が発生することもありません。',
          },
          {
            q: 'この比較はどのくらいの頻度で更新されますか?',
            a: '年2回、および掲載ツールのいずれかのレビューが更新されるたびに更新します。表はそれらのレビューと同じデータから生成されるためです。',
          },
          {
            q: `ローカルチャットアプリは、すべてのデータを端末内に保持しますか?`,
            a: `自動的にはそうなりません。ローカルチャットアプリがプロンプトを端末内に留めるのは、ローカルモデルを使い、クラウド機能を使わない場合に限られます。JanのREADME(2026年12月23日に読み取り)にはOpenAIやAnthropicなどクラウド事業者への接続が記載され、Open WebUIのREADME(2026年12月23日に読み取り)にはローカルとクラウド両方のモデルに使えるOpenAI互換APIが記載されています。どのモデルと、Web検索などのどの追加機能をそのツールが使うかを確認してください。`,
          },
          {
            q: `ローカルチャットアプリでChatGPTの代わりになりますか?`,
            a: `この比較が測るのは文書に記載された機能であり、回答の品質や速度ではないため、代わりになるかどうかは判断できません。品質は主に実行するモデルとお使いのハードウェアで決まります。頼る前に、ローカルモデルで小さな実作業を試してください。`,
          },
          {
            q: `チャットアプリとOllamaのようなモデル実行ツールの違いは何ですか?`,
            a: `チャットアプリは入力する画面です。Ollamaのようなモデル実行ツールはモデルを読み込み、他のプログラムに提供します。独自の実行機能を内蔵するチャットアプリもあり、デスクトップ表の「モデルを自前で実行」列で確認できます。それ以外はOllamaや別のエンドポイントに接続します。`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '各ツールの公式README、Webサイト、ストアの掲載情報。そのツールのPromptQuorumレビュー(比較表からリンク)に記載しています。',
          '[PromptQuorumローカルAIアプリディレクトリ](/ja/directory) — 表の各行の生成元となるレコード。',
          `[GitHubのJan README](https://github.com/janhq/jan) — クラウド連携とローカル動作に関する記述。2026年12月23日に読み取り。`,
          `[GitHubのOpen WebUI README](https://github.com/open-webui/open-webui) — OllamaおよびOpenAI互換APIへの接続。2026年12月23日に読み取り。`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          `[ローカルソフトウェアディレクトリ](/ja/directory) — ${TOTAL_APP_COUNT}件のローカルAIアプリをすべて閲覧し、カテゴリで絞り込めます。`,
          '[ローカル推論エンジン、ランタイム、ゲートウェイ比較](/ja/power-local-llm/local-llm-run-serve-compared) — これらのアプリの裏でモデルを動かすツール。',
          '[ローカルのナレッジ・検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — ドキュメントチャット、RAG、ノート連携。',
          '[ローカルAIアシスタント比較：種類・メモリ・対応環境の違い](/ja/power-local-llm/local-ai-personal-assistants-compared) — メール・メモ・日常タスク向けのローカルAIアシスタントを、より詳しく比較したガイド。',
          '[ローカルAIアシスタントおすすめ8選：メール・メモ・日常タスクを任せられるアプリ](/ja/power-local-llm/best-local-ai-personal-assistants) — メール・メモ・日常タスク向けのおすすめリスト。',
          '[ローカルAIチャットアプリおすすめ8選：パソコン・スマホ・ブラウザ別の選び方](/ja/power-local-llm/best-local-ai-chat-apps) — パソコン・スマホ・ブラウザでのチャット向けのおすすめリスト。',
          '[ローカルAI文章作成アプリおすすめ8選｜校正・書き換え・メール対応](/ja/power-local-llm/best-local-ai-writing-apps) — 文章の書き換えとメール作成向けのおすすめリスト。',
          '[ローカルAIのロールプレイ・コンパニオンアプリおすすめ8選：キャラクターチャット向け](/ja/power-local-llm/best-local-ai-roleplay-companion-apps) — キャラクターチャット向けのおすすめリスト。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ローカルチャットアプリとAIアシスタント比較(2026):デスクトップ、モバイル、セルフホスト、アシスタント、ロールプレイ',
      description:
        `ローカルチャットアプリとAIアシスタント${CA_TOTAL}種を並べて比較:デスクトップ、モバイル、セルフホストWeb、パーソナルアシスタント、ロールプレイ。公式ドキュメントに基づきます。`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'ja',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'ローカルチャットアプリとアシスタントを選ぶ利用者' },
      about: [
        { '@type': 'Thing', name: 'ローカルLLMチャットアプリ' },
        { '@type': 'Thing', name: 'AIアシスタント' },
        { '@type': 'Thing', name: 'セルフホストAI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: 'ローカルチャットアプリとAIアシスタント比較(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: '本地聊天应用与助手对比(2026):桌面、手机、自托管、助手与角色扮演',
    seoTitle: '本地AI聊天应用与助手对比:桌面、手机与自托管(2026)',
    intro:
      `在你自己的硬件上运行语言模型的聊天应用并不是单一的产品类别:桌面应用、手机应用、自托管的网页界面、个人助手和角色扮演工具解决的是不同的问题,没有哪一份功能清单能公平地对它们做统一比较。本指南按类型逐一比较${CA_TOTAL}款免费和付费工具,所用对比表与各工具自己的PromptQuorum点评出自同一份数据生成,因此表格与点评不会相互矛盾。`,
    metaDescription:
      `按类型对比${CA_TOTAL}款本地聊天应用与AI助手:桌面、手机、自托管网页、个人助手与角色扮演,涵盖MCP、Ollama和离线使用,依据各项目官方文档整理。`,
    twitterDescription:
      '按类型对比本地聊天应用与助手:桌面、手机、自托管网页、个人助手、角色扮演,涵盖MCP、Ollama、离线使用等,均取自官方文档。',
    audience:
      '为自己的电脑、手机或服务器挑选本地聊天应用或助手的开发者、自托管用户和注重隐私的用户;他们希望按工具类型看到差异,而不是一份混杂的清单。',
    readTime: '阅读约12分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '本地聊天应用对比',
    targetKeywords: [
      '本地ai聊天应用推荐',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      '离线ai聊天应用 iphone android',
      '本地llm聊天客户端对比',
      '自托管chatgpt替代方案',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorum目录收录了${CA_TOTAL}款本地聊天应用与助手,分五种类型比较:桌面(${CA_DESKTOP}款)、手机(${CA_MOBILE}款)、网页与CLI(${CA_WEB_CLI}款)、个人助手(${CA_PERSONAL_ASSISTANTS}款)和角色扮演(${CA_ROLEPLAY}款)。**部分工具会出现在多种类型中。请先选类型,再阅读对比表和各工具的点评。`,
    quickAnswerTop: {
      en: {
        question: '我应该使用哪款本地聊天应用?',
        answer:
          '这取决于你想在哪里聊天,所以请一次只在一种类型内比较。按最重要的限制条件来选——设备、离线使用、MCP、Ollama或文件对话——然后使用下方的表格。',
        bullets: [
          `桌面聊天应用:比较${SEG['desktop-chat']}款工具的自带引擎、Ollama、MCP、文件对话和语音。`,
          `手机聊天应用:比较${SEG['mobile-chat']}款工具在离线使用、导入模型、应用内下载、图像输入和语音方面的差异。`,
          `网页与CLI客户端:比较${SEG['web-chat']}款工具在Docker、多用户、Ollama、端点、文件对话和MCP方面的差异。`,
          `个人助手(${SEG['assistants']}款)与角色扮演应用(${SEG['roleplay']}款)按各自最重要的功能进行比较。`,
          '破折号(—)表示该项目的文档没有说明,而不是表示该功能缺失。',
        ],
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: 'PromptQuorum如何比较', anchor: 'how-we-compared' },
      { label: '对比表', anchor: 'comparison-table' },
      { label: '桌面聊天应用:差异所在', anchor: 'desktop-differences' },
      { label: '手机聊天应用:差异所在', anchor: 'mobile-differences' },
      { label: '网页与CLI客户端:差异所在', anchor: 'web-differences' },
      { label: '个人助手:差异所在', anchor: 'assistant-differences' },
      { label: '角色扮演与陪伴应用:差异所在', anchor: 'roleplay-differences' },
      { label: '本地安装不等于本地处理', anchor: 'local-scope' },
      { label: '这份对比无法告诉你的事', anchor: 'limitations' },
      { label: '常见问题', anchor: 'faq' },
      { label: '资料来源', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `本地聊天应用其实是五种不同类型的产品——桌面应用、手机应用、自托管网页界面、个人助手和角色扮演工具——因此PromptQuorum目录中的${CA_TOTAL}款工具按类型分别比较,所用表格与各工具自己的点评出自同一份工具数据生成。`,
          },
          {
            type: 'plain-terms',
            text: '有些应用安装在电脑上,有些安装在手机上,有些需要你自己托管并在浏览器中打开,有些是替你做事的助手,还有些专为角色扮演而设计。把手机应用和服务器端的网页界面放在同一组功能上比较没有意义,所以本指南只在同类之间比较。',
          },
        ],
        items: [
          `${CA_TOTAL}款工具,五种类型:桌面聊天应用(${CA_DESKTOP}款)、手机聊天应用(${CA_MOBILE}款)、网页与CLI聊天客户端(${CA_WEB_CLI}款)、个人助手(${CA_PERSONAL_ASSISTANTS}款)以及角色扮演与陪伴应用(${CA_ROLEPLAY}款)。`,
          '该表由每款工具的记录生成,并以其官方README或网站为依据;破折号表示“文档中未说明”,并不表示“没有”。手机应用主要依靠应用商店页面来说明,因此它们的单元格最为稀疏。',
          `桌面应用中,有${CATA['desktop-chat'].mcp}款在文档中说明支持MCP,${CATA['desktop-chat'].ollama}款说明支持Ollama;手机应用中,有${CATA['mobile-chat'].offline}款说明可完全离线使用;网页客户端中,有${CATA['web-chat'].dockerDeploy}款说明支持Docker部署。`,
          '表中的每个工具名称都链接到它自己的PromptQuorum点评,安装步骤和局限都在那里介绍。',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'PromptQuorum如何比较',
        content: [
          '每款工具的事实——价格、许可证、平台、硬件需求以及特定类别的属性——只在该工具的目录记录中存储一次。下方的对比表由这些记录生成,该工具自己的点评也取自同一条记录,因此两者不会给出不同的数值。',
          '特定类别的属性(例如MCP支持或离线使用)取自各项目的官方README或网站,并与其中的确切措辞比对。文档没有说明的地方,表格显示破折号而不是猜测;某项声明带有限定条件(仅在路线图中、付费方案,或需要单独的服务器等前提)时,该属性不放入表格,而在该工具的点评中介绍。',
          '只有拥有自己PromptQuorum点评的工具才会出现在表中。对于少数应用(AI on Device、Chatty-mini和LocalAI: Offline AI Chat LLM),目录中没有记录特定类别的属性,因此它们的单元格为破折号。这份对比不对工具排名,因为合适的工具取决于你的限制条件。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content: '先在下方选择一种工具类型,再横向阅读某一行。点击工具名称即可打开它完整的PromptQuorum点评。',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: '桌面聊天应用:差异所在',
        items: [
          `**自行运行模型。** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'zh')}均在文档中说明可自行运行模型,无需单独的服务器。`,
          `**Ollama。** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'zh')}均在文档中说明可连接Ollama。`,
          `**兼容OpenAI的端点。** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'zh')}均在文档中说明可连接兼容OpenAI的端点。`,
          `**MCP。** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'zh')}均在文档中说明支持MCP。`,
          `**与文件对话。** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'zh')}均在文档中说明可与你自己的文件对话。`,
          `**语音。** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'zh')}均在文档中说明支持语音输入或输出。`,
          `**价格。** 在${DESK.count}款桌面应用中,${DESK.price.free}款免费,${DESK.price.freemium}款为免费增值(freemium),${DESK.price.paid}款付费。请查看各自的点评,了解付费方案增加了什么。`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: '手机聊天应用:差异所在',
        items: [
          `**完全离线。** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'zh')}均在文档中说明可在设备上完全离线运行。`,
          `**导入自己的模型。** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'zh')}均在文档中说明可导入你自己的模型文件。`,
          `**应用内下载模型。** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'zh')}均在文档中说明可在应用内下载模型。`,
          `**图像输入。** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'zh')}均在文档中说明支持图像输入。`,
          `**语音。** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'zh')}均在文档中说明支持语音输入或输出。`,
          `**价格。** 在${MOBILE.count}款手机应用中,${MOBILE.price.free}款免费,${MOBILE.price.freemium}款为免费增值(freemium),${MOBILE.price.paid}款付费。`,
          '**文档。** 大多数手机应用仅有应用商店页面或官网作为文档,其说明远少于README,因此这张表中的破折号比其他表更多。',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: '网页与CLI客户端:差异所在',
        items: [
          `**Docker与自托管。** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'zh')}均在文档中说明支持Docker或自托管部署。`,
          `**多用户。** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'zh')}均在文档中说明支持多用户。`,
          `**Ollama。** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'zh')}均在文档中说明可连接Ollama。`,
          `**兼容OpenAI的端点。** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'zh')}均在文档中说明可连接兼容OpenAI的端点。`,
          `**与文件对话。** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'zh')}均在文档中说明可与你自己的文件对话。`,
          `**MCP。** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'zh')}均在文档中说明支持MCP。`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: '个人助手:差异所在',
        items: [
          `**本地LLM。** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'zh')}均在文档中说明可配合本地LLM使用。`,
          `**语音。** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'zh')}均在文档中说明支持语音输入或输出。`,
          `**持久记忆。** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'zh')}均在文档中说明支持持久记忆。`,
          `**工具调用与操作。** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'zh')}均在文档中说明支持工具调用或操作。`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: '角色扮演与陪伴应用:差异所在',
        items: [
          `**Lorebook。** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'zh')}均在文档中说明支持lorebook或世界设定(world info)。`,
          `**群聊。** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'zh')}均在文档中说明支持群聊。`,
          `**覆盖范围。** 这一组有${CA_ROLEPLAY}款工具,而且若干角色扮演功能(例如角色卡)在不同项目中的描述方式各不相同,因此这些内容放在各工具的点评中介绍,而不放入表格。`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: '本地安装不等于本地处理',
        items: [
          `**应用和模型是两个独立的选择。** 在桌面表中,“自带模型运行引擎”一列显示哪些应用自带引擎;其他应用则连接到Ollama或你自行指定的端点。Open WebUI的README(2026年12月23日阅读)说明可通过Ollama连接本地模型,并可用兼容OpenAI的API连接本地和云端模型。`,
          `**有些应用也能连接云服务商。** Jan的README(2026年12月23日阅读)列出了通过OpenAI连接GPT模型、通过Anthropic连接Claude模型,以及连接Mistral、Groq、MiniMax等,并说明在你希望时一切都在本地运行。提示词发往何处,取决于你选择的模型。`,
          `**搜索、同步和嵌入是各自独立的开关。** 即使聊天模型在本地运行,网页搜索、云同步文件夹和托管的嵌入服务也可能把文本发送到设备之外。请针对每个开启的功能,阅读该工具的点评和开发者的隐私政策。`,
          `**语言能力来自模型。** 应用用日语、韩语或德语回答得好不好,很大程度上取决于你加载的模型,请查看模型卡。PromptQuorum没有在任何语言中测量所列工具的回答质量。`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: '这份对比无法告诉你的事',
        items: [
          '它比较的是文档中记载的能力,而不是质量。它无法说明回答有多好、模型在你的设备上跑得多快,或界面有多精致——PromptQuorum没有对所列工具测量过这些内容。',
          '破折号是PromptQuorum读取的文档中的空白,不是否定性结论。有些工具可能支持某项功能,只是其README或应用商店页面没有提及。',
          '手机应用变化频繁,主要依靠应用商店页面来说明,因此安装前请查看当前的商店页面和该工具的点评。',
          '工具更新很快。每款工具的点评都注明了所涵盖的版本,点评更新时本指南也会随之更新。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '为什么桌面、手机和自托管聊天应用要分开比较?',
            a: '它们是不同的产品,面临不同的限制:手机应用在设备上运行小型模型,桌面应用可以运行更大的模型,而自托管网页界面是你为自己或团队运行的服务器。大多数属性只在同一类型内才有意义,如果放进同一张表,大部分单元格会是空的或没有意义。',
          },
          {
            q: '对比表中的破折号是什么意思?',
            a: '它表示该项目自己的文档没有说明这一属性,并不表示该功能缺失;请查看该工具的点评或其代码仓库。',
          },
          {
            q: '为什么同一款工具会出现在多张表中?',
            a: '有些工具提供多种设备的版本——例如桌面版和手机版——因此它们会列在所属的每一种类型下,并附上适用于该类型的属性。',
          },
          {
            q: '这些工具中有带联盟链接(affiliate link)的吗?',
            a: '没有。在撰写本文时,PromptQuorum与这份对比中的任何工具都没有联盟关系,这里的任何链接也不会带来佣金。',
          },
          {
            q: '这份对比多久更新一次?',
            a: '每年更新两次,并且每当所列工具之一的点评更新时也会更新,因为该表与这些点评出自同一份数据生成。',
          },
          {
            q: `本地聊天应用会把我的所有数据留在设备上吗?`,
            a: `不会自动如此。只有在使用本地模型且不使用任何云功能时,本地聊天应用才会把提示词留在设备上。Jan的README(2026年12月23日阅读)列出了与OpenAI、Anthropic等云服务商的连接,Open WebUI的README(2026年12月23日阅读)说明可用兼容OpenAI的API连接本地和云端模型。请确认工具使用的是哪个模型,以及网页搜索等哪些附加功能。`,
          },
          {
            q: `本地聊天应用能替代ChatGPT吗?`,
            a: `这份对比衡量的是文档中记载的功能,而不是回答质量或速度,因此无法回答这个问题。质量主要取决于你运行的模型和你的硬件。在依赖它之前,请先用本地模型试做一个小型的真实任务。`,
          },
          {
            q: `聊天应用与Ollama这类模型运行器有什么区别?`,
            a: `聊天应用是你输入文字的界面。Ollama这类模型运行器负责加载模型,并把它提供给其他程序。有些聊天应用自带运行器,桌面表中的“自带模型运行引擎”一列即显示这一点;其他应用则连接到Ollama或别的端点。`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '每款工具的官方README、网站或应用商店页面,列在该工具的PromptQuorum点评中(可从对比表链接进入)。',
          '[PromptQuorum本地AI应用目录](/zh/directory)——该表每一行所依据的记录。',
          `[GitHub上的Jan README](https://github.com/janhq/jan) — 关于云集成和本地运行的说明,2026年12月23日阅读。`,
          `[GitHub上的Open WebUI README](https://github.com/open-webui/open-webui) — 关于连接Ollama和兼容OpenAI的API,2026年12月23日阅读。`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          `[本地软件目录](/zh/directory)——浏览全部${TOTAL_APP_COUNT}款本地AI应用,并按类别筛选。`,
          '[本地推理引擎、运行时与网关对比](/zh/power-local-llm/local-llm-run-serve-compared)——运行这些应用背后模型的工具。',
          '[本地知识与检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared)——文档对话、RAG和笔记集成。',
          '[本地 AI 个人助手对比：类型、记忆与平台的区别](/zh/power-local-llm/local-ai-personal-assistants-compared)——对用于邮件、笔记和日常任务的本地AI助手做更细致的对比。',
          '[最佳本地 AI 个人助手：8款适合邮件、笔记和日常任务的应用推荐](/zh/power-local-llm/best-local-ai-personal-assistants)——适合邮件、笔记和日常任务的应用推荐清单。',
          '[最佳本地 AI 聊天应用：桌面、手机和浏览器的8款推荐](/zh/power-local-llm/best-local-ai-chat-apps)——适合在桌面、手机和浏览器上聊天的应用推荐清单。',
          '[本地 AI 写作应用推荐：8 款适合润色、改写与写邮件的选择](/zh/power-local-llm/best-local-ai-writing-apps)——适合改写文本和撰写邮件的应用推荐清单。',
          '[本地AI角色扮演与陪伴应用推荐：8款角色聊天应用](/zh/power-local-llm/best-local-ai-roleplay-companion-apps)——适合与角色聊天的应用推荐清单。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '本地聊天应用与助手对比(2026):桌面、手机、自托管、助手与角色扮演',
      description:
        `并排对比${CA_TOTAL}款本地聊天应用与AI助手:桌面、手机、自托管网页、个人助手和角色扮演,均取自官方文档。`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'zh',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '选择本地聊天应用和助手的用户' },
      about: [
        { '@type': 'Thing', name: '本地LLM聊天应用' },
        { '@type': 'Thing', name: 'AI助手' },
        { '@type': 'Thing', name: '自托管AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: '本地聊天应用与助手对比(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: 'Apps de chat locais e assistentes comparados (2026): desktop, celular, self-hosted, assistentes e roleplay',
    seoTitle: 'Apps de chat locais e assistentes de IA: comparação 2026',
    intro:
      `Apps de chat que executam modelos de linguagem no seu próprio hardware não formam uma única categoria de produto: um app de desktop, um app de celular, uma interface web self-hosted, um assistente pessoal e uma ferramenta de roleplay resolvem problemas diferentes, e nenhuma lista de recursos isolada os compara de forma justa. Este guia compara ${CA_TOTAL} ferramentas gratuitas e pagas, um tipo por vez, usando uma tabela comparativa gerada a partir dos mesmos dados da análise própria de cada ferramenta na PromptQuorum, de modo que a tabela e as análises não se contradizem.`,
    metaDescription:
      `Compare ${CA_TOTAL} apps de chat locais e assistentes de IA por tipo: desktop, celular, web self-hosted, assistentes e roleplay. MCP, Ollama e uso offline.`,
    twitterDescription:
      'Apps de chat locais e assistentes comparados por tipo — desktop, celular, web self-hosted, assistentes pessoais, roleplay — com MCP, Ollama, uso offline e mais, segundo a documentação oficial.',
    audience:
      'Desenvolvedores, entusiastas de self-hosting e usuários preocupados com privacidade que estão escolhendo um app de chat local ou um assistente para o computador, o celular ou o servidor e querem as diferenças apresentadas por tipo de ferramenta, e não em uma lista única misturada.',
    readTime: '12 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'apps de chat locais comparados',
    targetKeywords: [
      'melhor app de chat com ia local',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      'app de chat com ia offline iphone android',
      'comparação de clientes de chat para llm local',
      'alternativa self-hosted ao chatgpt',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**O diretório da PromptQuorum reúne ${CA_TOTAL} apps de chat e assistentes locais, em cinco tipos: desktop (${CA_DESKTOP}), celular (${CA_MOBILE}), web e CLI (${CA_WEB_CLI}), assistentes pessoais (${CA_PERSONAL_ASSISTANTS}) e roleplay (${CA_ROLEPLAY}).** Algumas ferramentas aparecem em vários tipos. Escolha o tipo e leia a tabela e cada análise individual.`,
    quickAnswerTop: {
      en: {
        question: 'Qual app de chat local devo usar?',
        answer:
          'Depende de onde você quer conversar, então compare um tipo por vez. Escolha pela restrição principal — dispositivo, uso offline, MCP, Ollama ou chat com arquivos — e use a tabela abaixo.',
        bullets: [
          `Apps de chat para desktop: ${SEG['desktop-chat']} ferramentas comparadas em motor próprio, Ollama, MCP, arquivos e voz.`,
          `Apps de chat para celular: ${SEG['mobile-chat']} ferramentas comparadas em uso offline, importação de modelos, downloads dentro do app, entrada de imagem e voz.`,
          `Clientes web e CLI: ${SEG['web-chat']} ferramentas comparadas em Docker, multiusuário, Ollama, endpoints, chat com arquivos e MCP.`,
          `Assistentes pessoais (${SEG['assistants']}) e apps de roleplay (${SEG['roleplay']}) são comparados nos recursos que importam para cada tipo.`,
          'Um traço (—) significa que a documentação do projeto não informa o recurso, e não que ele não exista.',
        ],
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Como a PromptQuorum compara', anchor: 'how-we-compared' },
      { label: 'Tabela comparativa', anchor: 'comparison-table' },
      { label: 'Apps de chat para desktop: o que muda', anchor: 'desktop-differences' },
      { label: 'Apps de chat para celular: o que muda', anchor: 'mobile-differences' },
      { label: 'Clientes web e CLI: o que muda', anchor: 'web-differences' },
      { label: 'Assistentes pessoais: o que muda', anchor: 'assistant-differences' },
      { label: 'Roleplay e companhia: o que muda', anchor: 'roleplay-differences' },
      { label: 'Instalado localmente não é o mesmo que processado localmente', anchor: 'local-scope' },
      { label: 'O que esta comparação não pode dizer', anchor: 'limitations' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Apps de chat locais são cinco tipos diferentes de produto — apps de desktop, apps de celular, interfaces web self-hosted, assistentes pessoais e ferramentas de roleplay — por isso as ${CA_TOTAL} ferramentas do diretório da PromptQuorum são comparadas dentro de cada tipo, com uma tabela gerada a partir dos mesmos dados de ferramenta da análise própria de cada uma.`,
          },
          {
            type: 'plain-terms',
            text: 'Alguns apps você instala no computador, outros no celular, outros você hospeda por conta própria e abre no navegador, alguns funcionam como um assistente que faz coisas por você e outros foram feitos para roleplay de personagens. Comparar um app de celular com uma interface web no servidor nos mesmos recursos não faz sentido, então este guia compara itens do mesmo tipo.',
          },
        ],
        items: [
          `${CA_TOTAL} ferramentas, cinco tipos: apps de chat para desktop (${CA_DESKTOP}), apps de chat para celular (${CA_MOBILE}), clientes de chat web e CLI (${CA_WEB_CLI}), assistentes pessoais (${CA_PERSONAL_ASSISTANTS}) e apps de roleplay e companhia (${CA_ROLEPLAY}).`,
          'A tabela é gerada a partir do registro de cada ferramenta e baseada no README ou no site oficial; um traço significa "não informado na documentação", nunca "não". Os apps de celular são documentados principalmente por páginas de loja, então suas células são as mais esparsas.',
          `Entre os apps de desktop, ${CATA['desktop-chat'].mcp} documentam suporte a MCP e ${CATA['desktop-chat'].ollama} ao Ollama; entre os apps de celular, ${CATA['mobile-chat'].offline} documentam uso totalmente offline; entre os clientes web, ${CATA['web-chat'].dockerDeploy} documentam implantação com Docker.`,
          'Cada nome de ferramenta na tabela leva à sua própria análise na PromptQuorum, onde estão as etapas de instalação e os limites.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Como a PromptQuorum compara',
        content: [
          'Os fatos de cada ferramenta — preço, licença, plataformas, requisitos de hardware e atributos específicos da categoria — são armazenados uma única vez, no registro dessa ferramenta no diretório. A tabela comparativa abaixo é gerada a partir desses registros, e a análise própria da ferramenta usa o mesmo registro, de modo que as duas não podem informar valores diferentes.',
          'Os atributos específicos da categoria (por exemplo, suporte a MCP ou uso offline) foram retirados do README ou do site oficial de cada projeto e comparados com a redação exata ali presente. Onde a documentação é omissa, a tabela mostra um traço em vez de adivinhar; onde uma afirmação vem com ressalvas (apenas no roadmap, um plano pago ou um requisito como um servidor separado), o atributo fica de fora da tabela e é tratado na análise da ferramenta.',
          'Apenas ferramentas com análise própria na PromptQuorum estão na tabela. Para alguns apps (AI on Device, Chatty-mini e LocalAI: Offline AI Chat LLM), o diretório não registrou atributos específicos da categoria, então suas células são traços. A comparação não classifica as ferramentas em ranking, porque a escolha certa depende da sua restrição.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa',
        content: 'Escolha um tipo de ferramenta abaixo e leia ao longo de uma linha. Clique no nome de uma ferramenta para abrir sua análise completa na PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: 'Apps de chat para desktop: o que muda',
        items: [
          `**Executa modelos por conta própria.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'pt')} documentam a execução de modelos por conta própria, sem um servidor separado.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'pt')} documentam a conexão com o Ollama.`,
          `**Endpoints compatíveis com OpenAI.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'pt')} documentam a conexão com endpoints compatíveis com OpenAI.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'pt')} documentam suporte a MCP.`,
          `**Chat com seus arquivos.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'pt')} documentam a conversa com seus próprios arquivos.`,
          `**Voz.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'pt')} documentam entrada ou saída de voz.`,
          `**Preço.** Dos ${DESK.count} apps de desktop, ${DESK.price.free} são gratuitos, ${DESK.price.freemium} freemium e ${DESK.price.paid} pago${DESK.price.paid === 1 ? '' : 's'}. Veja em cada análise o que o plano pago acrescenta.`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: 'Apps de chat para celular: o que muda',
        items: [
          `**Totalmente offline.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'pt')} documentam a execução totalmente offline no dispositivo.`,
          `**Importar seus próprios modelos.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'pt')} documentam a importação de seus próprios arquivos de modelo.`,
          `**Download de modelos dentro do app.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'pt')} documentam o download de modelos dentro do app.`,
          `**Entrada de imagem.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'pt')} documentam entrada de imagem.`,
          `**Voz.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'pt')} documentam entrada ou saída de voz.`,
          `**Preço.** Dos ${MOBILE.count} apps de celular, ${MOBILE.price.free} são gratuitos, ${MOBILE.price.freemium} freemium e ${MOBILE.price.paid} pagos.`,
          '**Documentação.** A maioria dos apps de celular é documentada apenas pela página da loja ou pelo site, que informa muito menos do que um README, por isso esta tabela tem mais traços que as outras.',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: 'Clientes web e CLI: o que muda',
        items: [
          `**Docker e self-hosting.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'pt')} documentam implantação com Docker ou self-hosted.`,
          `**Vários usuários.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'pt')} documentam suporte multiusuário.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'pt')} documentam a conexão com o Ollama.`,
          `**Endpoints compatíveis com OpenAI.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'pt')} documentam a conexão com endpoints compatíveis com OpenAI.`,
          `**Chat com seus arquivos.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'pt')} documentam a conversa com seus próprios arquivos.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'pt')} documentam suporte a MCP.`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: 'Assistentes pessoais: o que muda',
        items: [
          `**LLMs locais.** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'pt')} documentam o trabalho com LLMs locais.`,
          `**Voz.** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'pt')} documentam entrada ou saída de voz.`,
          `**Memória persistente.** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'pt')} documentam memória persistente.`,
          `**Uso de ferramentas e ações.** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'pt')} documentam uso de ferramentas ou ações.`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: 'Roleplay e companhia: o que muda',
        items: [
          `**Lorebooks.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'pt')} documentam suporte a lorebook ou world-info.`,
          `**Chats em grupo.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'pt')} documentam chats em grupo.`,
          `**Cobertura.** ${CA_ROLEPLAY} ferramentas estão neste grupo, e vários recursos de roleplay (como cartões de personagem) são descritos de formas diferentes entre os projetos, por isso são tratados na análise de cada ferramenta e não na tabela.`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: 'Instalado localmente não é o mesmo que processado localmente',
        items: [
          `**O app e o modelo são escolhas separadas.** Na tabela de desktop, a coluna "Executa os modelos por conta própria" mostra quais apps trazem o próprio motor; os outros se conectam ao Ollama ou a um endpoint que você informa. O README do Open WebUI (lido em 23 de dezembro de 2026) descreve a conexão de modelos locais via Ollama e o uso de APIs compatíveis com OpenAI para modelos locais e na nuvem.`,
          `**Alguns apps também podem alcançar provedores na nuvem.** O README do Jan (lido em 23 de dezembro de 2026) menciona conexões com modelos GPT via OpenAI, com modelos Claude via Anthropic, com Mistral, Groq, MiniMax e outros, e afirma que tudo roda localmente quando você quiser. Para onde vai um prompt depende do modelo que você escolhe.`,
          `**Busca, sincronização e embeddings são chaves separadas.** Busca na web, pastas sincronizadas na nuvem e serviços de embeddings hospedados podem enviar texto para fora do dispositivo mesmo quando o modelo de chat roda localmente. Leia a análise da ferramenta e a política de privacidade do fabricante para cada recurso que você ativar.`,
          `**A capacidade em cada idioma vem do modelo.** A qualidade das respostas em japonês, coreano ou alemão depende em grande parte do modelo que você carrega, então consulte o cartão do modelo. A PromptQuorum não mediu a qualidade das respostas das ferramentas listadas em nenhum idioma.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'O que esta comparação não pode dizer',
        items: [
          'Ela compara recursos documentados, não qualidade. Não diz nada sobre a qualidade das respostas, a velocidade de um modelo no seu dispositivo ou o acabamento da interface — a PromptQuorum não mediu esses pontos nas ferramentas listadas.',
          'Os traços são lacunas na documentação que a PromptQuorum leu, não constatações negativas. Algumas ferramentas podem oferecer um recurso que seu README ou página de loja não menciona.',
          'Os apps de celular mudam com frequência e são descritos principalmente por suas páginas de loja, então confira a página atual e a análise da ferramenta antes de instalar.',
          'As ferramentas mudam rápido. A análise de cada ferramenta informa a versão que ela cobre, e este guia é atualizado quando uma análise é atualizada.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Por que apps de chat para desktop, celular e self-hosted são comparados separadamente?',
            a: 'São produtos diferentes, com restrições diferentes: um app de celular executa modelos pequenos no dispositivo, um app de desktop pode executar modelos maiores, e uma interface web self-hosted é um servidor que você executa para si mesmo ou para uma equipe. A maioria dos atributos só faz sentido dentro de um tipo, então compará-los em uma única tabela deixaria a maior parte das células vazia ou sem sentido.',
          },
          {
            q: 'O que significa um traço na tabela comparativa?',
            a: 'Significa que a documentação do próprio projeto não informa esse atributo. Não significa que o recurso não exista; consulte a análise da ferramenta ou o repositório dela.',
          },
          {
            q: 'Por que uma ferramenta aparece em mais de uma tabela?',
            a: 'Algumas ferramentas estão disponíveis em mais de um tipo de dispositivo — por exemplo, uma versão para desktop e outra para celular — e por isso são listadas em cada tipo a que pertencem, com os atributos que se aplicam a esse tipo.',
          },
          {
            q: 'Alguma dessas ferramentas tem link de afiliado?',
            a: 'Não. A PromptQuorum não tem nenhuma relação de afiliação com qualquer ferramenta desta comparação até o momento da redação, e nenhum link aqui gera comissão.',
          },
          {
            q: 'Com que frequência esta comparação é atualizada?',
            a: 'Ela é atualizada duas vezes por ano e sempre que a análise de uma das ferramentas listadas é atualizada, porque a tabela é gerada a partir dos mesmos dados dessas análises.',
          },
          {
            q: `Um app de chat local mantém todos os meus dados no dispositivo?`,
            a: `Não automaticamente. Um app de chat local mantém os prompts no dispositivo apenas se usar um modelo local e nenhum recurso na nuvem. O README do Jan (lido em 23 de dezembro de 2026) menciona conexões com provedores na nuvem como OpenAI e Anthropic, e o README do Open WebUI (lido em 23 de dezembro de 2026) descreve APIs compatíveis com OpenAI para modelos locais e na nuvem. Confira qual modelo e quais recursos extras, como busca na web, uma ferramenta usa.`,
          },
          {
            q: `Um app de chat local pode substituir o ChatGPT?`,
            a: `Esta comparação mede recursos documentados, não a qualidade nem a velocidade das respostas, então não consegue dizer isso. A qualidade depende principalmente do modelo que você executa e do seu hardware. Teste uma tarefa real pequena com um modelo local antes de depender dele.`,
          },
          {
            q: `Qual é a diferença entre um app de chat e um executor de modelos como o Ollama?`,
            a: `Um app de chat é a interface em que você digita. Um executor de modelos como o Ollama carrega o modelo e o disponibiliza para outros programas. Alguns apps de chat trazem o próprio executor, como mostra a coluna "Executa os modelos por conta própria" da tabela de desktop; outros se conectam ao Ollama ou a outro endpoint.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'O README, o site ou a página de loja oficial de cada ferramenta, listados na análise da ferramenta na PromptQuorum (com link a partir da tabela comparativa).',
          '[Diretório de apps de IA local da PromptQuorum](/pt/directory) — o registro a partir do qual cada linha da tabela é gerada.',
          `[README do Jan no GitHub](https://github.com/janhq/jan) — afirmações sobre integração com a nuvem e execução local, lido em 23 de dezembro de 2026.`,
          `[README do Open WebUI no GitHub](https://github.com/open-webui/open-webui) — conexões com Ollama e APIs compatíveis com OpenAI, lido em 23 de dezembro de 2026.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          `[Diretório de software local](/pt/directory) — navegue por ${TOTAL_APP_COUNT} apps de IA local e filtre por categoria.`,
          '[Motores de inferência, runtimes e gateways locais comparados](/pt/power-local-llm/local-llm-run-serve-compared) — as ferramentas que executam os modelos por trás desses apps.',
          '[Ferramentas locais de conhecimento e recuperação comparadas](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — chat com documentos, RAG e integrações de notas.',
          '[Assistentes pessoais de IA local comparados: tipos, memória e plataformas](/pt/power-local-llm/local-ai-personal-assistants-compared) — uma comparação mais detalhada dos assistentes de IA local para e-mail, notas e tarefas do dia a dia.',
          '[Melhores assistentes pessoais de IA local: 8 opções para e-mail, notas e tarefas do dia a dia](/pt/power-local-llm/best-local-ai-personal-assistants) — uma lista de opções para e-mail, notas e tarefas do dia a dia.',
          '[Melhores apps de chat com IA local: 8 opções para computador, celular e navegador](/pt/power-local-llm/best-local-ai-chat-apps) — uma lista de opções para conversar no computador, no celular e no navegador.',
          '[Melhores apps de escrita com IA local: 8 opções para reescrever e redigir e-mails](/pt/power-local-llm/best-local-ai-writing-apps) — uma lista de opções para reescrever textos e redigir e-mails.',
          '[Melhores apps de IA local para RPG e companhia: 8 opções para conversar com personagens](/pt/power-local-llm/best-local-ai-roleplay-companion-apps) — uma lista de opções para conversar com personagens.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Apps de chat locais e assistentes comparados (2026): desktop, celular, self-hosted, assistentes e roleplay',
      description:
        `Compare ${CA_TOTAL} apps de chat locais e assistentes de IA lado a lado: desktop, celular, web self-hosted, assistentes pessoais e roleplay, segundo a documentação oficial.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Usuários que escolhem apps de chat locais e assistentes' },
      about: [
        { '@type': 'Thing', name: 'Apps de chat com LLM local' },
        { '@type': 'Thing', name: 'Assistentes de IA' },
        { '@type': 'Thing', name: 'IA self-hosted' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: 'Apps de chat locais e assistentes comparados (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: 'مقارنة تطبيقات الدردشة والمساعدات المحلية (2026): سطح المكتب والجوال والاستضافة الذاتية والمساعدات ولعب الأدوار',
    seoTitle: 'مقارنة تطبيقات الدردشة والمساعدات المحلية 2026',
    intro:
      `تطبيقات الدردشة التي تشغّل نماذج اللغة على عتادك الخاص ليست فئة منتجات واحدة: فتطبيق سطح المكتب وتطبيق الهاتف وواجهة الويب المستضافة ذاتيًا والمساعد الشخصي وأداة لعب الأدوار تحلّ مشكلات مختلفة، ولا توجد قائمة ميزات واحدة تقارن بينها بإنصاف. يقارن هذا الدليل ${CA_TOTAL} أداة مجانية ومدفوعة، نوعًا بعد نوع، عبر جدول مقارنة مُولَّد من البيانات نفسها التي تستند إليها مراجعة PromptQuorum لكل أداة، بحيث لا يتعارض الجدول مع المراجعات.`,
    metaDescription:
      `قارن ${CA_TOTAL} تطبيق دردشة محليًا ومساعدًا حسب النوع: سطح المكتب والجوال والويب المستضاف ذاتيًا والمساعدات ولعب الأدوار، مع MCP وOllama ودون اتصال.`,
    twitterDescription:
      'مقارنة تطبيقات الدردشة والمساعدات المحلية حسب النوع — سطح المكتب والجوال والويب المستضاف ذاتيًا والمساعدات الشخصية ولعب الأدوار — مع MCP وOllama والعمل دون اتصال وغيرها، من الوثائق الرسمية.',
    audience:
      'المطورون والمستخدمون الذين يستضيفون خدماتهم بأنفسهم والحريصون على الخصوصية ممن يختارون تطبيق دردشة أو مساعدًا محليًا لحاسوبهم أو هاتفهم أو خادمهم، ويريدون عرض الفروق لكل نوع من الأدوات لا قائمة واحدة ممزوجة.',
    readTime: '12 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'مقارنة تطبيقات الدردشة المحلية',
    targetKeywords: [
      'أفضل تطبيق دردشة ذكاء اصطناعي محلي',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      'تطبيق دردشة ذكاء اصطناعي دون اتصال آيفون أندرويد',
      'مقارنة عملاء دردشة النماذج اللغوية المحلية',
      'بديل ChatGPT مستضاف ذاتيًا',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**يضم دليل PromptQuorum ${CA_TOTAL} تطبيق دردشة ومساعدًا محليًا، تُقارَن في خمسة أنواع: سطح المكتب (${CA_DESKTOP})، والجوال (${CA_MOBILE})، والويب وسطر الأوامر (${CA_WEB_CLI})، والمساعدات الشخصية (${CA_PERSONAL_ASSISTANTS})، ولعب الأدوار (${CA_ROLEPLAY}).** تظهر بعض الأدوات في أكثر من نوع. اختر النوع أولًا، ثم اقرأ الجدول ومراجعة كل أداة.`,
    quickAnswerTop: {
      en: {
        question: 'أي تطبيق دردشة محلي ينبغي أن أستخدم؟',
        answer:
          'يعتمد ذلك على المكان الذي تريد الدردشة منه، لذا قارن ضمن نوع واحد في كل مرة. اختر وفق القيد الأهم لك — الجهاز أو العمل دون اتصال أو MCP أو Ollama أو الدردشة مع الملفات — واستعن بالجدول أدناه.',
        bullets: [
          `تطبيقات دردشة سطح المكتب: ${SEG['desktop-chat']} أداة تُقارَن من حيث المحرّك الخاص وOllama وMCP والدردشة مع الملفات والصوت.`,
          `تطبيقات دردشة الجوال: ${SEG['mobile-chat']} أداة تُقارَن من حيث العمل دون اتصال واستيراد النماذج والتنزيل داخل التطبيق وإدخال الصور والصوت.`,
          `عملاء الويب وسطر الأوامر: ${SEG['web-chat']} أداة تُقارَن من حيث Docker وتعدد المستخدمين وOllama ونقاط النهاية والدردشة مع الملفات وMCP.`,
          `المساعدات الشخصية (${SEG['assistants']}) وتطبيقات لعب الأدوار (${SEG['roleplay']}) تُقارَن وفق الميزات الأهم لكل منها.`,
          'الشرطة (—) تعني أن وثائق المشروع لا تذكر هذه الميزة، لا أن الميزة غير موجودة.',
        ],
      },
    },
    toc: [
      { label: 'باختصار', anchor: 'tldr' },
      { label: 'كيف تقارن PromptQuorum', anchor: 'how-we-compared' },
      { label: 'جدول المقارنة', anchor: 'comparison-table' },
      { label: 'تطبيقات دردشة سطح المكتب: ما الذي يختلف', anchor: 'desktop-differences' },
      { label: 'تطبيقات دردشة الجوال: ما الذي يختلف', anchor: 'mobile-differences' },
      { label: 'عملاء الويب وسطر الأوامر: ما الذي يختلف', anchor: 'web-differences' },
      { label: 'المساعدات الشخصية: ما الذي يختلف', anchor: 'assistant-differences' },
      { label: 'لعب الأدوار والرفقة: ما الذي يختلف', anchor: 'roleplay-differences' },
      { label: 'التثبيت محليًا لا يعني المعالجة محليًا', anchor: 'local-scope' },
      { label: 'ما لا تخبرك به هذه المقارنة', anchor: 'limitations' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'باختصار',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `تطبيقات الدردشة المحلية خمسة أنواع مختلفة من المنتجات — تطبيقات سطح المكتب وتطبيقات الهاتف وواجهات الويب المستضافة ذاتيًا والمساعدات الشخصية وأدوات لعب الأدوار — ولذلك تُقارَن الأدوات الـ${CA_TOTAL} في دليل PromptQuorum داخل كل نوع، عبر جدول مُولَّد من بيانات الأداة نفسها التي تستند إليها مراجعتها.`,
          },
          {
            type: 'plain-terms',
            text: 'بعض التطبيقات تثبّتها على حاسوب، وبعضها على هاتف، وبعضها تستضيفه بنفسك وتفتحه في المتصفح، وبعضها يعمل مساعدًا ينجز مهامًا نيابةً عنك، وبعضها مصمَّم للعب أدوار الشخصيات. ولا معنى لمقارنة تطبيق هاتف بواجهة ويب على الخادم وفق الميزات نفسها، لذا يقارن هذا الدليل الأشياء المتماثلة.',
          },
        ],
        items: [
          `${CA_TOTAL} أداة في خمسة أنواع: تطبيقات دردشة سطح المكتب (${CA_DESKTOP})، وتطبيقات دردشة الجوال (${CA_MOBILE})، وعملاء الدردشة عبر الويب وسطر الأوامر (${CA_WEB_CLI})، والمساعدات الشخصية (${CA_PERSONAL_ASSISTANTS})، وتطبيقات لعب الأدوار والرفقة (${CA_ROLEPLAY}).`,
          'يُولَّد الجدول من سجل كل أداة ويستند إلى ملف README أو الموقع الرسمي لها؛ والشرطة تعني «غير مذكور في الوثائق»، ولا تعني «لا» أبدًا. وتوثَّق تطبيقات الهاتف في الغالب عبر صفحاتها في المتاجر، لذا فخلاياها هي الأقل امتلاءً.',
          `من بين تطبيقات سطح المكتب، توثّق ${CATA['desktop-chat'].mcp} دعم MCP وتوثّق ${CATA['desktop-chat'].ollama} دعم Ollama؛ ومن بين تطبيقات الهاتف توثّق ${CATA['mobile-chat'].offline} العمل دون اتصال بالكامل؛ ومن بين عملاء الويب توثّق ${CATA['web-chat'].dockerDeploy} النشر عبر Docker.`,
          'يرتبط اسم كل أداة في الجدول بمراجعتها الخاصة في PromptQuorum، وهناك تجد خطوات التثبيت والحدود.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'كيف تقارن PromptQuorum',
        content: [
          'تُخزَّن حقائق كل أداة — السعر والرخصة والمنصات ومتطلبات العتاد والسمات الخاصة بالفئة — مرة واحدة في سجل تلك الأداة بالدليل. وجدول المقارنة أدناه مُولَّد من تلك السجلات، وتعتمد مراجعة الأداة نفسها على السجل ذاته، ولذلك لا يمكن أن يذكرا قيمًا مختلفة.',
          'أُخذت السمات الخاصة بالفئة (مثل دعم MCP أو العمل دون اتصال) من ملف README الرسمي لكل مشروع أو موقعه، وقورنت بالصياغة الدقيقة هناك. وحيث تصمت الوثائق يعرض الجدول شرطة بدل التخمين؛ وحيث يكون الادعاء مقيّدًا (خارطة طريق فقط، أو خطة مدفوعة، أو شرط مثل خادم منفصل) تُستبعد السمة من الجدول وتُعالَج في مراجعة الأداة.',
          'لا يظهر في الجدول إلا الأدوات التي لها مراجعة خاصة في PromptQuorum. وبالنسبة إلى بعض التطبيقات (AI on Device وChatty-mini وLocalAI: Offline AI Chat LLM) لم يسجّل الدليل سمات خاصة بالفئة، لذا فخلاياها شرطات. ولا تصنّف المقارنة الأدوات، لأن الأداة المناسبة تعتمد على القيد الذي يهمك.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content: 'اختر نوع الأداة أدناه، ثم اقرأ الصف بالعرض. انقر على اسم الأداة لفتح مراجعتها الكاملة في PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: 'تطبيقات دردشة سطح المكتب: ما الذي يختلف',
        items: [
          `**تشغيل النماذج بنفسها.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'ar')} توثّق تشغيل النماذج بنفسها دون خادم منفصل.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'ar')} توثّق الاتصال بـ Ollama.`,
          `**نقاط النهاية المتوافقة مع OpenAI.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'ar')} توثّق الاتصال بنقاط النهاية المتوافقة مع OpenAI.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'ar')} توثّق دعم MCP.`,
          `**الدردشة مع ملفاتك.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'ar')} توثّق الدردشة مع ملفاتك الخاصة.`,
          `**الصوت.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'ar')} توثّق الإدخال أو الإخراج الصوتي.`,
          `**السعر.** من بين تطبيقات سطح المكتب الـ${DESK.count}، ${DESK.price.free} مجانية و${DESK.price.freemium} بنموذج freemium و${DESK.price.paid} مدفوعة. راجع مراجعة كل أداة لمعرفة ما تضيفه الخطة المدفوعة.`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: 'تطبيقات دردشة الجوال: ما الذي يختلف',
        items: [
          `**دون اتصال بالكامل.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'ar')} توثّق العمل دون اتصال بالكامل على الجهاز.`,
          `**استيراد نماذجك الخاصة.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'ar')} توثّق استيراد ملفات نماذجك الخاصة.`,
          `**تنزيل النماذج داخل التطبيق.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'ar')} توثّق تنزيل النماذج داخل التطبيق.`,
          `**إدخال الصور.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'ar')} توثّق إدخال الصور.`,
          `**الصوت.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'ar')} توثّق الإدخال أو الإخراج الصوتي.`,
          `**السعر.** من بين تطبيقات الهاتف الـ${MOBILE.count}، ${MOBILE.price.free} مجانية و${MOBILE.price.freemium} بنموذج freemium و${MOBILE.price.paid} مدفوعة.`,
          '**التوثيق.** معظم تطبيقات الهاتف موثَّقة فقط عبر صفحتها في المتجر أو موقعها، وهو يذكر أقل بكثير مما يذكره ملف README، لذا يحتوي هذا الجدول شرطات أكثر من غيره.',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: 'عملاء الويب وسطر الأوامر: ما الذي يختلف',
        items: [
          `**Docker والاستضافة الذاتية.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'ar')} توثّق النشر عبر Docker أو الاستضافة الذاتية.`,
          `**تعدد المستخدمين.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'ar')} توثّقان دعم تعدد المستخدمين.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'ar')} توثّق الاتصال بـ Ollama.`,
          `**نقاط النهاية المتوافقة مع OpenAI.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'ar')} توثّق الاتصال بنقاط النهاية المتوافقة مع OpenAI.`,
          `**الدردشة مع ملفاتك.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'ar')} توثّق الدردشة مع ملفاتك الخاصة.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'ar')} توثّق دعم MCP.`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: 'المساعدات الشخصية: ما الذي يختلف',
        items: [
          `**النماذج اللغوية المحلية.** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'ar')} توثّق العمل مع النماذج اللغوية المحلية.`,
          `**الصوت.** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'ar')} توثّق الإدخال أو الإخراج الصوتي.`,
          `**الذاكرة الدائمة.** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'ar')} توثّق الذاكرة الدائمة.`,
          `**استخدام الأدوات والإجراءات.** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'ar')} توثّق استخدام الأدوات أو الإجراءات.`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: 'لعب الأدوار والرفقة: ما الذي يختلف',
        items: [
          `**دفاتر المعرفة (Lorebooks).** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'ar')} توثّق دعم دفاتر المعرفة أو معلومات العالم (world-info).`,
          `**المحادثات الجماعية.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'ar')} توثّقان المحادثات الجماعية.`,
          `**التغطية.** توجد في هذه المجموعة ${CA_ROLEPLAY} أداة، وتُوصف عدة ميزات في لعب الأدوار (مثل بطاقات الشخصيات) بطرق تختلف بين المشاريع، لذا تُعالَج في مراجعة كل أداة لا في الجدول.`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: 'التثبيت محليًا لا يعني المعالجة محليًا',
        items: [
          `**التطبيق والنموذج خياران منفصلان.** في جدول سطح المكتب يبيّن عمود «يشغّل النماذج بنفسه» أيّ التطبيقات تأتي بمحركها الخاص؛ أما الباقي فيتصل بـ Ollama أو بنقطة نهاية تحددها أنت. ويصف ملف README الخاص بـ Open WebUI (قُرئ في 23 ديسمبر 2026) الاتصال بالنماذج المحلية عبر Ollama واستخدام واجهات برمجة متوافقة مع OpenAI للنماذج المحلية والسحابية.`,
          `**بعض التطبيقات يستطيع الوصول إلى مزوّدي السحابة أيضًا.** يذكر ملف README الخاص بـ Jan (قُرئ في 23 ديسمبر 2026) اتصالات بنماذج GPT عبر OpenAI وبنماذج Claude عبر Anthropic وبـ Mistral وGroq وMiniMax وغيرها، ويذكر أن كل شيء يعمل محليًا حين ترغب في ذلك. ووجهة الطلب تتوقف على النموذج الذي تختاره.`,
          `**البحث والمزامنة والتضمينات مفاتيح منفصلة.** قد يرسل البحث على الويب والمجلدات المتزامنة سحابيًا وخدمات التضمين المستضافة نصًا خارج الجهاز حتى حين يعمل نموذج الدردشة محليًا. اقرأ مراجعة الأداة وسياسة الخصوصية لدى الجهة المطوِّرة لكل ميزة تفعّلها.`,
          `**القدرة اللغوية تأتي من النموذج.** تتوقف جودة إجابات التطبيق باليابانية أو الكورية أو الألمانية إلى حد كبير على النموذج الذي تحمّله، فراجع بطاقة النموذج. ولم تقس PromptQuorum جودة الإجابات للأدوات المدرجة بأي لغة.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا تخبرك به هذه المقارنة',
        items: [
          'تقارن القدرات الموثَّقة لا الجودة. ولا تقول شيئًا عن جودة الإجابات، أو سرعة تشغيل النموذج على جهازك، أو مدى صقل الواجهة — فلم تقس PromptQuorum هذه الجوانب للأدوات المدرجة.',
          'الشرطات فجوات في الوثائق التي قرأتها PromptQuorum، لا نتائج سلبية. فقد تدعم بعض الأدوات ميزة لا يذكرها ملف README الخاص بها أو صفحتها في المتجر.',
          'تتغير تطبيقات الهاتف كثيرًا وتُوصف أساسًا عبر صفحاتها في المتاجر، لذا تحقق من الصفحة الحالية ومن مراجعة الأداة قبل التثبيت.',
          'تتغير الأدوات بسرعة. وتذكر مراجعة كل أداة الإصدار الذي تغطيه، ويُحدَّث هذا الدليل عند تحديث أي مراجعة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'لماذا تُقارَن تطبيقات سطح المكتب والجوال والمستضافة ذاتيًا كلٌّ على حدة؟',
            a: 'لأنها منتجات مختلفة بقيود مختلفة: فتطبيق الهاتف يشغّل نماذج صغيرة على الجهاز، وتطبيق سطح المكتب يستطيع تشغيل نماذج أكبر، وواجهة الويب المستضافة ذاتيًا خادم تشغّله لنفسك أو لفريقك. ومعظم السمات لا معنى لها إلا داخل نوع واحد، ولو جُمعت في جدول واحد لبقيت معظم الخلايا فارغة أو بلا معنى.',
          },
          {
            q: 'ماذا تعني الشرطة في جدول المقارنة؟',
            a: 'تعني أن وثائق المشروع نفسها لا تذكر تلك السمة. ولا تعني أن الميزة غير موجودة؛ راجع مراجعة الأداة أو مستودعها.',
          },
          {
            q: 'لماذا تظهر أداة في أكثر من جدول؟',
            a: 'لأن بعض الأدوات متاحة على أكثر من نوع من الأجهزة — مثل نسخة لسطح المكتب ونسخة للهاتف — فتُدرج تحت كل نوع تنتمي إليه، مع السمات المنطبقة على ذلك النوع.',
          },
          {
            q: 'هل لأي من هذه الأدوات رابط أفلييت؟',
            a: 'لا. ليست لدى PromptQuorum أي علاقة أفلييت مع أي أداة في هذه المقارنة وقت كتابتها، ولا يحقق أي رابط هنا عمولة.',
          },
          {
            q: 'كم مرة تُحدَّث هذه المقارنة؟',
            a: 'تُحدَّث مرتين في السنة وكلما حُدِّثت مراجعة إحدى الأدوات المدرجة، لأن الجدول مُولَّد من البيانات نفسها التي تستند إليها تلك المراجعات.',
          },
          {
            q: `هل يُبقي تطبيق الدردشة المحلي كل بياناتي على جهازي؟`,
            a: `ليس تلقائيًا. يُبقي تطبيق الدردشة المحلي الطلبات على الجهاز فقط إذا استخدم نموذجًا محليًا ولم يستخدم أي ميزة سحابية. يذكر ملف README الخاص بـ Jan (قُرئ في 23 ديسمبر 2026) اتصالات بمزوّدي سحابة مثل OpenAI وAnthropic، ويصف ملف README الخاص بـ Open WebUI (قُرئ في 23 ديسمبر 2026) واجهات برمجة متوافقة مع OpenAI للنماذج المحلية والسحابية. تحقق من النموذج والميزات الإضافية، مثل البحث على الويب، التي تستخدمها الأداة.`,
          },
          {
            q: `هل يمكن لتطبيق دردشة محلي أن يحل محل ChatGPT؟`,
            a: `تقيس هذه المقارنة ميزات موثَّقة لا جودة الإجابات ولا سرعتها، لذا لا تستطيع الإجابة عن ذلك. وتتوقف الجودة أساسًا على النموذج الذي تشغّله وعلى عتادك. جرّب مهمة حقيقية صغيرة بنموذج محلي قبل أن تعتمد عليه.`,
          },
          {
            q: `ما الفرق بين تطبيق دردشة ومشغّل نماذج مثل Ollama؟`,
            a: `تطبيق الدردشة هو الواجهة التي تكتب فيها. أما مشغّل النماذج مثل Ollama فيحمّل النموذج ويتيحه لبرامج أخرى. وبعض تطبيقات الدردشة تأتي بمشغّلها الخاص، وهذا ما يبيّنه عمود «يشغّل النماذج بنفسه» في جدول سطح المكتب؛ وبعضها الآخر يتصل بـ Ollama أو بنقطة نهاية أخرى.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'ملف README الرسمي لكل أداة أو موقعها أو صفحتها في المتجر، المذكورة في مراجعة الأداة في PromptQuorum (المرتبطة من جدول المقارنة).',
          '[دليل PromptQuorum لتطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — السجل الذي يُولَّد منه كل صف في الجدول.',
          `[ملف README الخاص بـ Jan على GitHub](https://github.com/janhq/jan) — عبارات عن التكامل السحابي والتشغيل المحلي، قُرئ في 23 ديسمبر 2026.`,
          `[ملف README الخاص بـ Open WebUI على GitHub](https://github.com/open-webui/open-webui) — الاتصال بـ Ollama وواجهات برمجة متوافقة مع OpenAI، قُرئ في 23 ديسمبر 2026.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          `[دليل البرمجيات المحلية](/ar/directory) — تصفّح ${TOTAL_APP_COUNT} تطبيق ذكاء اصطناعي محلي وصفّها حسب الفئة.`,
          '[مقارنة محركات الاستدلال المحلية وبيئات التشغيل والبوابات](/ar/power-local-llm/local-llm-run-serve-compared) — الأدوات التي تشغّل النماذج خلف هذه التطبيقات.',
          '[مقارنة أدوات المعرفة والاسترجاع المحلية](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — الدردشة مع المستندات وRAG وتكاملات الملاحظات.',
          '[مقارنة المساعدين الشخصيين بالذكاء الاصطناعي المحلي: الأنواع والذاكرة والمنصات](/ar/power-local-llm/local-ai-personal-assistants-compared) — مقارنة أكثر تفصيلًا للمساعدين بالذكاء الاصطناعي المحلي للبريد والملاحظات والمهام اليومية.',
          '[أفضل مساعدين شخصيين بالذكاء الاصطناعي المحلي: 8 خيارات للبريد والملاحظات والمهام](/ar/power-local-llm/best-local-ai-personal-assistants) — قائمة خيارات للبريد والملاحظات والمهام اليومية.',
          '[أفضل تطبيقات الدردشة بالذكاء الاصطناعي المحلي: 8 خيارات لسطح المكتب والهاتف والمتصفح](/ar/power-local-llm/best-local-ai-chat-apps) — قائمة خيارات للدردشة على سطح المكتب والهاتف والمتصفح.',
          '[أفضل تطبيقات الكتابة بالذكاء الاصطناعي المحلي: 8 خيارات لإعادة الصياغة والبريد الإلكتروني](/ar/power-local-llm/best-local-ai-writing-apps) — قائمة خيارات لإعادة صياغة النصوص وكتابة البريد الإلكتروني.',
          '[أفضل تطبيقات الذكاء الاصطناعي المحلي للعب الأدوار والرفقة: 8 اختيارات لمحادثة الشخصيات](/ar/power-local-llm/best-local-ai-roleplay-companion-apps) — قائمة خيارات لمحادثة الشخصيات.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'مقارنة تطبيقات الدردشة والمساعدات المحلية (2026): سطح المكتب والجوال والاستضافة الذاتية والمساعدات ولعب الأدوار',
      description:
        `قارن ${CA_TOTAL} تطبيق دردشة محليًا ومساعد ذكاء اصطناعي جنبًا إلى جنب: سطح المكتب والجوال والويب المستضاف ذاتيًا والمساعدات الشخصية ولعب الأدوار، من الوثائق الرسمية.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'ar',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'مستخدمون يختارون تطبيقات دردشة ومساعدات محلية' },
      about: [
        { '@type': 'Thing', name: 'تطبيقات دردشة النماذج اللغوية المحلية' },
        { '@type': 'Thing', name: 'مساعدات الذكاء الاصطناعي' },
        { '@type': 'Thing', name: 'الذكاء الاصطناعي المستضاف ذاتيًا' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: 'مقارنة تطبيقات الدردشة والمساعدات المحلية (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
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
    theme: 'Easiest Desktop Apps',
    title: '로컬 채팅 앱·AI 어시스턴트 비교(2026): 데스크톱, 모바일, 셀프 호스팅, 어시스턴트, 롤플레이',
    seoTitle: '로컬 AI 채팅 앱·어시스턴트 종류별 비교 2026',
    intro:
      `자신의 하드웨어에서 언어 모델을 실행하는 채팅 앱은 하나의 제품 범주가 아닙니다. 데스크톱 앱, 휴대폰 앱, 셀프 호스팅 웹 인터페이스, 개인 어시스턴트, 롤플레이 도구는 각기 다른 문제를 해결하므로, 하나의 기능 목록만으로는 이들을 공정하게 비교할 수 없습니다. 이 가이드는 무료 및 유료 도구 ${CA_TOTAL}개를 종류별로 하나씩 비교하며, 각 도구의 PromptQuorum 리뷰와 동일한 데이터로 생성한 비교표를 사용하므로 표와 리뷰의 내용이 서로 어긋날 수 없습니다.`,
    metaDescription:
      `로컬 채팅 앱과 AI 어시스턴트 ${CA_TOTAL}개를 종류별로 비교합니다. 데스크톱, 모바일, 셀프 호스팅 웹, 롤플레이와 MCP, Ollama, 오프라인 사용을 공식 문서 기준으로 정리했습니다.`,
    twitterDescription:
      '로컬 채팅 앱과 어시스턴트를 종류별(데스크톱, 모바일, 셀프 호스팅 웹, 개인 어시스턴트, 롤플레이)로 비교하고, MCP, Ollama, 오프라인 사용 등을 공식 문서 기준으로 정리했습니다.',
    audience:
      '자신의 컴퓨터, 휴대폰 또는 서버에서 사용할 로컬 채팅 앱이나 어시스턴트를 고르면서, 하나로 뭉뚱그린 목록이 아니라 도구 종류별로 정리된 차이점을 보고 싶은 개발자, 셀프 호스팅 사용자, 프라이버시를 중시하는 사용자.',
    readTime: '12분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 채팅 앱 비교',
    targetKeywords: [
      '로컬 ai 채팅 앱 추천',
      'lm studio vs jan vs gpt4all',
      'open webui vs librechat',
      '오프라인 ai 채팅 앱 아이폰 안드로이드',
      '로컬 llm 채팅 클라이언트 비교',
      '셀프 호스팅 chatgpt 대안',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      `**PromptQuorum 디렉터리에는 로컬 채팅 앱과 어시스턴트 ${CA_TOTAL}개가 있으며, 데스크톱(${CA_DESKTOP}개), 모바일(${CA_MOBILE}개), 웹·CLI(${CA_WEB_CLI}개), 개인 어시스턴트(${CA_PERSONAL_ASSISTANTS}개), 롤플레이(${CA_ROLEPLAY}개)의 다섯 종류로 비교합니다.** 여러 종류에 나오는 도구도 있습니다. 먼저 종류를 고른 뒤 비교표와 각 도구의 리뷰를 읽으십시오.`,
    quickAnswerTop: {
      en: {
        question: '어떤 로컬 채팅 앱을 사용해야 합니까?',
        answer:
          '어디에서 채팅하고 싶은지에 따라 달라지므로, 한 번에 한 종류 안에서 비교하십시오. 가장 중요한 조건 — 기기, 오프라인 작동, MCP, Ollama, 파일과의 채팅 — 을 기준으로 고르고 아래 표를 활용하십시오.',
        bullets: [
          `데스크톱 채팅 앱: 도구 ${SEG['desktop-chat']}개를 자체 엔진, Ollama, MCP, 파일 채팅, 음성 기준으로 비교.`,
          `모바일 채팅 앱: 도구 ${SEG['mobile-chat']}개를 오프라인 사용, 모델 가져오기, 앱 내 다운로드, 이미지 입력, 음성 기준으로 비교.`,
          `웹 및 CLI 클라이언트: 도구 ${SEG['web-chat']}개를 Docker, 다중 사용자, Ollama, 엔드포인트, 파일 채팅, MCP 기준으로 비교.`,
          `개인 어시스턴트(${SEG['assistants']}개)와 롤플레이 앱(${SEG['roleplay']}개)은 각각에 중요한 기능을 기준으로 비교.`,
          '대시(—)는 프로젝트 문서에 해당 내용이 명시되어 있지 않다는 뜻이며, 기능이 없다는 뜻이 아닙니다.',
        ],
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '비교 방법', anchor: 'how-we-compared' },
      { label: '비교표', anchor: 'comparison-table' },
      { label: '데스크톱 채팅 앱: 무엇이 다른가', anchor: 'desktop-differences' },
      { label: '모바일 채팅 앱: 무엇이 다른가', anchor: 'mobile-differences' },
      { label: '웹 및 CLI 클라이언트: 무엇이 다른가', anchor: 'web-differences' },
      { label: '개인 어시스턴트: 무엇이 다른가', anchor: 'assistant-differences' },
      { label: '롤플레이 및 컴패니언: 무엇이 다른가', anchor: 'roleplay-differences' },
      { label: '로컬에 설치했다고 로컬에서 처리되는 것은 아닙니다', anchor: 'local-scope' },
      { label: '이 비교로 알 수 없는 것', anchor: 'limitations' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `로컬 채팅 앱은 데스크톱 앱, 휴대폰 앱, 셀프 호스팅 웹 인터페이스, 개인 어시스턴트, 롤플레이 도구라는 다섯 가지 서로 다른 종류의 제품이므로, PromptQuorum 디렉터리의 도구 ${CA_TOTAL}개를 종류별로 나누어 각 도구의 리뷰와 동일한 도구 데이터로 생성한 표로 비교합니다.`,
          },
          {
            type: 'plain-terms',
            text: '어떤 앱은 컴퓨터에 설치하고, 어떤 앱은 휴대폰에 설치하며, 어떤 앱은 직접 호스팅해 브라우저로 열고, 어떤 앱은 사용자를 대신해 작업을 처리하는 어시스턴트이며, 어떤 앱은 캐릭터 롤플레이를 위해 만들어졌습니다. 휴대폰 앱과 서버 측 웹 인터페이스를 같은 기능으로 비교하는 것은 의미가 없으므로, 이 가이드는 같은 종류끼리 비교합니다.',
          },
        ],
        items: [
          `도구 ${CA_TOTAL}개, 다섯 종류: 데스크톱 채팅 앱(${CA_DESKTOP}개), 모바일 채팅 앱(${CA_MOBILE}개), 웹 및 CLI 채팅 클라이언트(${CA_WEB_CLI}개), 개인 어시스턴트(${CA_PERSONAL_ASSISTANTS}개), 롤플레이 및 컴패니언 앱(${CA_ROLEPLAY}개).`,
          '표는 각 도구의 레코드로 생성하고 공식 README나 사이트를 바탕으로 하며, 대시는 "문서에 명시되어 있지 않음"을 뜻하고 "아니오"를 뜻하지 않습니다. 휴대폰 앱은 대부분 스토어 설명으로만 문서화되어 있어 해당 칸이 가장 듬성듬성합니다.',
          `데스크톱 앱 중 ${CATA['desktop-chat'].mcp}개가 MCP 지원을, ${CATA['desktop-chat'].ollama}개가 Ollama 지원을 문서에 명시하고, 휴대폰 앱 중 ${CATA['mobile-chat'].offline}개가 완전한 오프라인 사용을, 웹 클라이언트 중 ${CATA['web-chat'].dockerDeploy}개가 Docker 배포를 명시합니다.`,
          '표의 모든 도구 이름은 해당 도구의 PromptQuorum 리뷰로 연결되며, 설치 방법과 한계는 그 리뷰에서 다룹니다.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: '비교 방법',
        content: [
          '각 도구의 사실 정보(가격, 라이선스, 플랫폼, 하드웨어 요구 사항, 종류별 속성)는 해당 도구의 디렉터리 레코드에 한 번만 저장됩니다. 아래 비교표는 그 레코드로 생성되고 도구의 리뷰도 같은 레코드를 바탕으로 하므로, 두 곳이 서로 다른 값을 표시할 수 없습니다.',
          '종류별 속성(예: MCP 지원이나 오프라인 사용)은 각 프로젝트의 공식 README나 웹사이트에서 가져와 그곳의 정확한 표현과 비교했습니다. 문서에 언급이 없는 경우 표는 추측하지 않고 대시로 표시하며, 조건이 붙은 주장(로드맵에만 있는 경우, 유료 등급, 별도 서버 같은 요구 사항)은 표에서 해당 속성을 제외하고 도구의 리뷰에서 다룹니다.',
          '자체 PromptQuorum 리뷰가 있는 도구만 표에 포함됩니다. 일부 앱(AI on Device, Chatty-mini, LocalAI: Offline AI Chat LLM)은 디렉터리에 종류별 속성이 기록되어 있지 않아 해당 칸이 대시입니다. 어떤 도구가 맞는지는 사용자의 조건에 달려 있으므로, 이 비교는 도구의 순위를 매기지 않습니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교표',
        content: '아래에서 도구 종류를 고른 다음 행을 따라 읽으십시오. 도구 이름을 클릭하면 PromptQuorum의 전체 리뷰가 열립니다.',
        component: 'CategoryCompareTable',
      },
      desktopDifferences: {
        id: 'desktop-differences',
        title: '데스크톱 채팅 앱: 무엇이 다른가',
        items: [
          `**자체 모델 실행.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'builtInEngine', 'ko')}는 별도의 서버 없이 자체적으로 모델을 실행하는 것을 문서화하고 있습니다.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'ollama', 'ko')}는 Ollama 연결을 문서화하고 있습니다.`,
          `**OpenAI 호환 엔드포인트.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'customEndpoint', 'ko')}는 OpenAI 호환 엔드포인트 연결을 문서화하고 있습니다.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'mcp', 'ko')}는 MCP 지원을 문서화하고 있습니다.`,
          `**파일과의 채팅.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'fileChat', 'ko')}는 자신의 파일과 채팅하는 기능을 문서화하고 있습니다.`,
          `**음성.** ${compareToolsByAttr('chat-assistants', 'desktop-chat', 'voice', 'ko')}는 음성 입력 또는 출력을 문서화하고 있습니다.`,
          `**가격.** 데스크톱 앱 ${DESK.count}개 중 ${DESK.price.free}개는 무료, ${DESK.price.freemium}개는 프리미엄, ${DESK.price.paid}개는 유료입니다. 유료 등급이 추가하는 기능은 각 리뷰에서 확인하십시오.`,
        ],
      },
      mobileDifferences: {
        id: 'mobile-differences',
        title: '모바일 채팅 앱: 무엇이 다른가',
        items: [
          `**완전 오프라인.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'offline', 'ko')}는 기기에서 완전 오프라인으로 실행하는 것을 문서화하고 있습니다.`,
          `**자신의 모델 가져오기.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'importModels', 'ko')}는 자신의 모델 파일 가져오기를 문서화하고 있습니다.`,
          `**앱 내 모델 다운로드.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'modelDownloads', 'ko')}는 앱 안에서 모델을 다운로드하는 기능을 문서화하고 있습니다.`,
          `**이미지 입력.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'visionInput', 'ko')}는 이미지 입력을 문서화하고 있습니다.`,
          `**음성.** ${compareToolsByAttr('chat-assistants', 'mobile-chat', 'voice', 'ko')}는 음성 입력 또는 출력을 문서화하고 있습니다.`,
          `**가격.** 휴대폰 앱 ${MOBILE.count}개 중 ${MOBILE.price.free}개는 무료, ${MOBILE.price.freemium}개는 프리미엄, ${MOBILE.price.paid}개는 유료입니다.`,
          '**문서.** 대부분의 휴대폰 앱은 스토어 설명이나 웹사이트로만 문서화되어 있는데, 이는 README보다 훨씬 적은 내용을 밝히므로 이 표에는 다른 표보다 대시가 더 많습니다.',
        ],
      },
      webDifferences: {
        id: 'web-differences',
        title: '웹 및 CLI 클라이언트: 무엇이 다른가',
        items: [
          `**Docker와 셀프 호스팅.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'dockerDeploy', 'ko')}는 Docker 또는 셀프 호스팅 배포를 문서화하고 있습니다.`,
          `**다중 사용자.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'multiUser', 'ko')}는 다중 사용자 지원을 문서화하고 있습니다.`,
          `**Ollama.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'ollama', 'ko')}는 Ollama 연결을 문서화하고 있습니다.`,
          `**OpenAI 호환 엔드포인트.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'customEndpoint', 'ko')}는 OpenAI 호환 엔드포인트 연결을 문서화하고 있습니다.`,
          `**파일과의 채팅.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'fileChat', 'ko')}는 자신의 파일과 채팅하는 기능을 문서화하고 있습니다.`,
          `**MCP.** ${compareToolsByAttr('chat-assistants', 'web-chat', 'mcp', 'ko')}는 MCP 지원을 문서화하고 있습니다.`,
        ],
      },
      assistantDifferences: {
        id: 'assistant-differences',
        title: '개인 어시스턴트: 무엇이 다른가',
        items: [
          `**로컬 LLM.** ${compareToolsByAttr('chat-assistants', 'assistants', 'localLlm', 'ko')}는 로컬 LLM과의 연동을 문서화하고 있습니다.`,
          `**음성.** ${compareToolsByAttr('chat-assistants', 'assistants', 'voice', 'ko')}는 음성 입력 또는 출력을 문서화하고 있습니다.`,
          `**지속적 메모리.** ${compareToolsByAttr('chat-assistants', 'assistants', 'memory', 'ko')}는 지속적 메모리를 문서화하고 있습니다.`,
          `**도구 사용 및 작업 실행.** ${compareToolsByAttr('chat-assistants', 'assistants', 'toolUse', 'ko')}는 도구 사용 또는 작업 실행을 문서화하고 있습니다.`,
        ],
      },
      roleplayDifferences: {
        id: 'roleplay-differences',
        title: '롤플레이 및 컴패니언: 무엇이 다른가',
        items: [
          `**로어북.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'lorebooks', 'ko')}는 로어북 또는 월드 인포 지원을 문서화하고 있습니다.`,
          `**그룹 채팅.** ${compareToolsByAttr('chat-assistants', 'roleplay', 'groupChats', 'ko')}는 그룹 채팅을 문서화하고 있습니다.`,
          `**범위.** 이 그룹에는 도구가 ${CA_ROLEPLAY}개이고, 캐릭터 카드 같은 여러 롤플레이 기능은 프로젝트마다 다르게 설명되어 있으므로 표에 넣지 않고 각 도구의 리뷰에서 다룹니다.`,
        ],
      },
      localScope: {
        id: 'local-scope',
        title: '로컬에 설치했다고 로컬에서 처리되는 것은 아닙니다',
        items: [
          `**앱과 모델은 별개의 선택입니다.** 데스크톱 표의 "모델을 자체 실행" 열은 자체 엔진을 내장한 앱을 보여 주며, 나머지 앱은 Ollama나 사용자가 지정하는 엔드포인트에 연결합니다. Open WebUI README(2026년 12월 23일에 읽은 내용)는 Ollama를 통한 로컬 모델 연결과, 로컬 및 클라우드 모델에 OpenAI 호환 API를 사용하는 방법을 설명합니다.`,
          `**클라우드 제공업체에 연결할 수 있는 앱도 있습니다.** Jan README(2026년 12월 23일에 읽은 내용)에는 OpenAI를 통한 GPT 모델, Anthropic을 통한 Claude 모델, Mistral, Groq, MiniMax 등과의 연결이 나열되어 있으며, 사용자가 원할 때는 모든 것이 로컬에서 실행된다고 적혀 있습니다. 프롬프트가 어디로 가는지는 선택한 모델에 따라 달라집니다.`,
          `**검색, 동기화, 임베딩은 별도의 스위치입니다.** 채팅 모델이 로컬에서 실행되더라도 웹 검색, 클라우드 동기화 폴더, 호스팅 임베딩 서비스는 텍스트를 기기 밖으로 보낼 수 있습니다. 켜는 기능마다 해당 도구의 리뷰와 제작사의 개인정보 처리방침을 읽으십시오.`,
          `**언어 능력은 모델에서 나옵니다.** 앱이 일본어, 한국어, 독일어로 얼마나 잘 답하는지는 불러오는 모델의 영향을 크게 받으므로 모델 카드를 확인하십시오. PromptQuorum은 나열된 도구의 답변 품질을 어떤 언어로도 측정하지 않았습니다.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: '이 비교로 알 수 없는 것',
        items: [
          '이 비교는 품질이 아니라 문서화된 기능을 비교합니다. 답변이 얼마나 좋은지, 사용자의 기기에서 모델이 얼마나 빠르게 실행되는지, 인터페이스가 얼마나 완성도 있는지는 알려 주지 않으며, PromptQuorum은 나열된 도구에 대해 이를 측정하지 않았습니다.',
          '대시는 PromptQuorum이 읽은 문서의 공백이지 부정적인 결과가 아닙니다. 일부 도구는 README나 스토어 설명에 언급되지 않은 기능을 지원할 수도 있습니다.',
          '휴대폰 앱은 자주 바뀌고 주로 스토어 설명으로만 설명되므로, 설치하기 전에 현재 스토어 설명과 해당 도구의 리뷰를 확인하십시오.',
          '도구는 빠르게 바뀝니다. 각 도구의 리뷰에는 다루는 버전이 명시되어 있으며, 이 가이드는 리뷰가 갱신될 때 함께 갱신됩니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '데스크톱, 모바일, 셀프 호스팅 채팅 앱을 따로 비교하는 이유는 무엇입니까?',
            a: '이들은 제약 조건이 서로 다른 별개의 제품입니다. 휴대폰 앱은 기기에서 작은 모델을 실행하고, 데스크톱 앱은 더 큰 모델을 실행할 수 있으며, 셀프 호스팅 웹 인터페이스는 자신이나 팀을 위해 운영하는 서버입니다. 대부분의 속성은 한 종류 안에서만 의미가 있으므로, 하나의 표로 비교하면 대부분의 칸이 비거나 의미가 없어집니다.',
          },
          {
            q: '비교표의 대시는 무엇을 뜻합니까?',
            a: '프로젝트 자체 문서에 해당 속성이 명시되어 있지 않다는 뜻입니다. 기능이 없다는 뜻이 아니므로, 도구의 리뷰나 저장소를 확인하십시오.',
          },
          {
            q: '한 도구가 둘 이상의 표에 나타나는 이유는 무엇입니까?',
            a: '일부 도구는 데스크톱 버전과 휴대폰 버전처럼 둘 이상의 종류의 기기에서 사용할 수 있으므로, 해당하는 각 종류에 그 종류에 적용되는 속성과 함께 나열됩니다.',
          },
          {
            q: '이 도구들에 제휴 링크가 있습니까?',
            a: '아니요. 작성 시점 기준으로 PromptQuorum은 이 비교에 포함된 어떤 도구와도 제휴 관계가 없으며, 여기의 어떤 링크도 수수료를 발생시키지 않습니다.',
          },
          {
            q: '이 비교는 얼마나 자주 갱신됩니까?',
            a: '표가 각 리뷰와 동일한 데이터로 생성되므로, 연 2회 그리고 나열된 도구의 리뷰가 갱신될 때마다 함께 갱신됩니다.',
          },
          {
            q: `로컬 채팅 앱은 모든 데이터를 내 기기에만 보관합니까?`,
            a: `자동으로 그렇지는 않습니다. 로컬 채팅 앱은 로컬 모델을 쓰고 클라우드 기능을 쓰지 않을 때에 한해 프롬프트를 기기 안에 둡니다. Jan README(2026년 12월 23일에 읽은 내용)에는 OpenAI, Anthropic 같은 클라우드 제공업체와의 연결이 나열되어 있고, Open WebUI README(2026년 12월 23일에 읽은 내용)에는 로컬 및 클라우드 모델에 쓸 수 있는 OpenAI 호환 API가 설명되어 있습니다. 도구가 어떤 모델과 어떤 추가 기능(예: 웹 검색)을 쓰는지 확인하십시오.`,
          },
          {
            q: `로컬 채팅 앱이 ChatGPT를 대체할 수 있습니까?`,
            a: `이 비교가 측정하는 것은 문서화된 기능이지 답변 품질이나 속도가 아니므로 대체 가능 여부는 알 수 없습니다. 품질은 주로 실행하는 모델과 하드웨어에 달려 있습니다. 의존하기 전에 로컬 모델로 작은 실제 작업을 먼저 시험해 보십시오.`,
          },
          {
            q: `채팅 앱과 Ollama 같은 모델 실행기는 무엇이 다릅니까?`,
            a: `채팅 앱은 사용자가 입력하는 화면입니다. Ollama 같은 모델 실행기는 모델을 불러와 다른 프로그램에 제공합니다. 자체 실행기를 내장한 채팅 앱도 있으며 데스크톱 표의 "모델을 자체 실행" 열에서 확인할 수 있고, 나머지는 Ollama나 다른 엔드포인트에 연결합니다.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '각 도구의 공식 README, 웹사이트 또는 스토어 설명으로, 해당 도구의 PromptQuorum 리뷰에 나열되어 있습니다(비교표에서 연결됨).',
          '[PromptQuorum 로컬 AI 앱 디렉터리](/ko/directory) — 표의 각 행을 생성하는 기반이 되는 레코드.',
          `[GitHub의 Jan README](https://github.com/janhq/jan) — 클라우드 연동과 로컬 실행에 관한 설명, 2026년 12월 23일에 읽은 내용.`,
          `[GitHub의 Open WebUI README](https://github.com/open-webui/open-webui) — Ollama 및 OpenAI 호환 API 연결, 2026년 12월 23일에 읽은 내용.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          `[로컬 소프트웨어 디렉터리](/ko/directory) — ${TOTAL_APP_COUNT}개의 로컬 AI 앱을 둘러보고 카테고리별로 필터링하십시오.`,
          '[로컬 추론 엔진, 런타임, 게이트웨이 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 이 앱들 뒤에서 모델을 실행하는 도구.',
          '[로컬 지식 및 검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 문서 채팅, RAG, 노트 연동.',
          '[로컬 AI 개인 비서 비교: 종류, 메모리, 플랫폼](/ko/power-local-llm/local-ai-personal-assistants-compared) — 메일·메모·일상 업무용 로컬 AI 비서를 더 자세히 비교한 글.',
          '[로컬 AI 개인 비서 추천 8선: 메일·메모·일상 업무용](/ko/power-local-llm/best-local-ai-personal-assistants) — 메일·메모·일상 업무에 알맞은 추천 목록.',
          '[로컬 AI 채팅 앱 추천 8선: 데스크톱·스마트폰·브라우저별 선택 가이드](/ko/power-local-llm/best-local-ai-chat-apps) — 데스크톱·스마트폰·브라우저 채팅에 알맞은 추천 목록.',
          '[로컬 AI 글쓰기 앱 추천 8선: 교정, 문장 다듬기, 이메일 작성](/ko/power-local-llm/best-local-ai-writing-apps) — 문장 다듬기와 이메일 작성에 알맞은 추천 목록.',
          '[로컬 AI 롤플레이·컴패니언 앱 추천 8선: 캐릭터 채팅에 알맞은 앱](/ko/power-local-llm/best-local-ai-roleplay-companion-apps) — 캐릭터 채팅에 알맞은 추천 목록.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '로컬 채팅 앱·AI 어시스턴트 비교(2026): 데스크톱, 모바일, 셀프 호스팅, 어시스턴트, 롤플레이',
      description:
        `로컬 채팅 앱과 AI 어시스턴트 ${CA_TOTAL}개를 나란히 비교합니다: 데스크톱, 모바일, 셀프 호스팅 웹, 개인 어시스턴트, 롤플레이를 공식 문서 기준으로 정리했습니다.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
      inLanguage: 'ko',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '로컬 채팅 앱과 어시스턴트를 고르는 사용자' },
      about: [
        { '@type': 'Thing', name: '로컬 LLM 채팅 앱' },
        { '@type': 'Thing', name: 'AI 어시스턴트' },
        { '@type': 'Thing', name: '셀프 호스팅 AI' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared' },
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
          name: '로컬 채팅 앱·AI 어시스턴트 비교(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-chat-assistants-compared',
        },
      ],
    },
  },
}

