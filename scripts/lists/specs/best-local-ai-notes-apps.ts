import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-notes-apps/de'
import { copy as fr } from './best-local-ai-notes-apps/fr'
import { copy as ja } from './best-local-ai-notes-apps/ja'
import { copy as zh } from './best-local-ai-notes-apps/zh'
import { copy as es } from './best-local-ai-notes-apps/es'
import { copy as pt } from './best-local-ai-notes-apps/pt'
import { copy as ar } from './best-local-ai-notes-apps/ar'
import { copy as ko } from './best-local-ai-notes-apps/ko'

// List #12 (wave 1): notes apps and plugins. Question answered: "which notes app or plugin should I pick to add local AI to my notes?"
// The existing pages on Obsidian and Logseq are step-by-step setup guides and a five-plugin comparison for those two apps; this list is the pick across plugins AND notes apps
// (Obsidian plugins, notes apps with AI built in, self-hosted notes, an outliner with MCP). Local file search, meeting recording and PDF parsing have their own pages.
// The all-apps table is the `notes-integrations` tag only. Copilot for Obsidian is not a pick: its README now describes agents (OpenCode, Claude Code, Codex) and its record update date is older than its latest release.
export const en: ListCopy = {
  title: 'Best Local AI Notes Apps and Plugins: 8 Picks for Obsidian and More',
  seoTitle: 'Best Local AI Notes Apps and Obsidian Plugins: 8 Picks',
  metaDescription: 'Eight local AI notes apps and plugins for Obsidian, Logseq and Markdown vaults: Smart Second Brain, SoloMD, Trilium. Price, platforms, licence.',
  twitterDescription: 'Which notes app or plugin should you pick for local AI? Eight picks for Obsidian, Logseq and Markdown vaults, by platform and need, with price and licence from the app records.',
  intro: 'Eight apps and plugins cover the main ways to add local AI to your notes instead of sending them to a cloud service: {app:smart-connections}, {app:smart-second-brain}, {app:logseq}, {app:trilium-notes}, {app:solomd}, {app:hillnote}, {app:local-ai-notes} and {app:notediscovery}. This list answers which notes app or plugin to pick; for setting up Ollama inside Obsidian step by step see [Local LLM With Obsidian](/power-local-llm/local-llm-with-obsidian), and for a side-by-side of five Obsidian and Logseq plugins see [Obsidian and Logseq AI Plugins, Compared](/power-local-llm/obsidian-logseq-ai-plugins). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged notes and integrations.',
  audience: 'People who keep notes in Obsidian, Logseq or Markdown files, or who are choosing a new notes app, and want AI that runs on their own computer, phone or server',
  readTime: '8 min read',
  primaryTerm: 'local AI notes apps',
  targetKeywords: ['local ai notes app', 'obsidian local ai plugin', 'best ai plugins for obsidian', 'obsidian ollama plugin', 'private ai note taking app', 'offline ai note taking app', 'logseq ai plugin', 'markdown notes app with local ai'],
  leadAnswerBlock: '**If your notes are in Obsidian, add Smart Second Brain: a free, MIT-licensed plugin with search, a topic graph and an AI agent for Ollama, LM Studio or oMLX. For a notes app, pick SoloMD (free, MIT, five platforms) or Local AI Notes (iPhone, iPad, Mac).**',
  quickAnswer: {
    question: 'What is the best local AI notes app or plugin?',
    answer: 'It depends on where your notes live. For Obsidian, Smart Connections finds related notes by meaning with a local embedding model, and Smart Second Brain adds chat and an agent that use Ollama, LM Studio or oMLX. Outside Obsidian, SoloMD, Hillnote and Local AI Notes are notes apps with AI built in, Trilium Notes and NoteDiscovery suit a server you host, and Logseq has no built-in AI.',
    bullets: [
      'Obsidian, related notes by meaning: Smart Connections (free; its licence is source-available, not open source).',
      'Obsidian, chat and an agent with a local provider: Smart Second Brain (free, MIT licence).',
      'A notes app on Mac, Windows, Linux, iPhone and Android: SoloMD (free, MIT). Mac, Windows and phones with a free plan and paid tiers: Hillnote.',
      'iPhone, iPad and Mac, with AI that runs on the device per its maker: Local AI Notes (free, no sync between devices).',
      'Your own server: Trilium Notes (free, AGPL-3.0) or NoteDiscovery (free, MIT). Outliner users: Logseq (open source; AI only through an optional MCP server).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight notes apps and plugins are picked by where your notes live and where the AI runs, with price, platforms and licence read from each app’s directory record.',
    plain: 'A notes plugin adds AI to a notes app you already use, such as Obsidian, while a notes app with built-in AI brings its own. “Local” means the model runs on your own computer, phone or server, but many of these apps also offer cloud providers as an option, so check the Runs column and each pick’s line. Where your notes are stored is a separate question from where the AI reads them.',
    items: [
      'Obsidian plugins: {app:smart-connections} (related notes by meaning) and {app:smart-second-brain} (search, topic graph and agent with a provider you add).',
      'Notes apps with AI built in: {app:solomd} (five platforms, free), {app:hillnote} (Mac, Windows and phones, freemium) and {app:local-ai-notes} (iPhone, iPad and Mac, free).',
      'Self-hosted: {app:trilium-notes} (notes tree with optional AI) and {app:notediscovery} (Markdown notes, an MCP server and an Ollama stack).',
      'No built-in AI: {app:logseq}, an open-source outliner that, per [its website](https://logseq.com), lets you own your data locally and offers an optional MCP server for the AI tools you connect.',
      'Setup walk-throughs and plugin side-by-sides have their own pages: [Local LLM With Obsidian](/power-local-llm/local-llm-with-obsidian) and [Obsidian and Logseq AI Plugins, Compared](/power-local-llm/obsidian-logseq-ai-plugins).',
    ],
  },
  which: {
    title: 'Pick by Where Your Notes Live First, Then by Where the AI Runs',
    text: '**Pick by where your notes live first, then by where you want the AI to run.** Each line names the app to try first.',
    items: [
      '**Your notes are in Obsidian and you want related notes found by meaning with no setup:** {app:smart-connections}.',
      '**Your notes are in Obsidian and you want chat and an agent with a model you run:** {app:smart-second-brain}.',
      '**A free notes app on Mac, Windows, Linux, iPhone and Android:** {app:solomd}. **An app on Mac, Windows and phones with a free plan:** {app:hillnote}.',
      '**iPhone, iPad or Mac, with the AI on the device and no account, per its maker:** {app:local-ai-notes}.',
      '**Your own server for notes, with optional AI:** {app:trilium-notes} (notes tree) or {app:notediscovery} (Markdown files and an Ollama stack).',
      '**An outliner for linked notes, with AI through MCP only:** {app:logseq}.',
      '**On a Mac:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-notes-apps-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'smart-connections',
      role: 'Obsidian Plugin That Finds Related Notes by Meaning',
      bestFor: 'Obsidian, related notes, no setup',
      why: '**Smart Connections is an Obsidian plugin that shows notes related to what you are writing and lets you search your vault by meaning.** Its [README](https://github.com/brianpetro/obsidian-smart-connections) says the embeddings are created locally by default and no API key is needed, and it works on Obsidian desktop and mobile. The core plugin is free, and a separate paid tier adds extras such as a visual graph.',
      skip: 'Skip it if you want a chat window in your notes, because the README says chat moved to its own plugin, or if you need an open-source licence: the README calls the licence source-available, with a restriction on general-purpose competing Obsidian offerings. It is an Obsidian plugin, so it does not help notes kept in another app.',
    },
    {
      slug: 'smart-second-brain',
      role: 'Obsidian Plugin With Search, a Topic Graph and an AI Agent',
      bestFor: 'Obsidian, chat and agent, Ollama or LM Studio',
      why: '**Smart Second Brain is a free, MIT-licensed Obsidian plugin that combines search, a topic graph and an AI agent, and it runs on Obsidian desktop and mobile.** It brings no model of its own: you add a provider, with Ollama, oMLX and LM Studio as the local options and several cloud services as the alternative. Per [its privacy page](https://smartsecondbrain.dev/privacy/model/), notes can be marked private so that cloud providers, which default to untrusted, cannot read them.',
      skip: 'Skip it if you want a plugin that bundles its own model, because you must set up a provider first and meaning-based search needs an embedding model. Indexing a large vault is slower on a phone, and the pages read name two individual authors rather than a company. Its interface follows Obsidian’s language setting in eleven languages, including Japanese and Korean, but the [FAQ](https://smartsecondbrain.dev/help/faq/) says the translations are machine-written so far.',
    },
    {
      slug: 'logseq',
      role: 'Open-Source Outliner With AI Only Through an Optional MCP Server',
      bestFor: 'Outliner users, AI through MCP',
      why: '**Logseq is an open-source (AGPL-3.0) outliner and knowledge base that, according to [its website](https://logseq.com), lets you own your data locally.** It has no built-in AI: [the 2.0 documentation](https://github.com/logseq/docs/blob/master/db-version.md) describes an optional MCP server that runs on localhost, and the AI client you connect, such as LM Studio, decides where your notes go. Sync is a paid add-on that can also be self-hosted.',
      skip: 'Skip it if you want AI inside the app without connecting another client, because Logseq has none built in. Version 2.0 is a beta whose [README](https://github.com/logseq/logseq) warns that data loss is possible and recommends automated backups, and the earlier Markdown-file app continues separately as [Logseq OG](https://github.com/logseq/og).',
    },
    {
      slug: 'trilium-notes',
      role: 'Free Notes Tree for Desktop or Your Own Server With Optional AI',
      bestFor: 'Own server, notes tree, optional AI',
      why: '**Trilium Notes is a free, AGPL-3.0 note-taking app and personal knowledge base that keeps notes in a hierarchical tree, on a desktop app or on a server you host.** Its AI integration is off until you enable it, and [the documentation](https://docs.triliumnotes.org/user-guide/llm) lists Ollama and LM Studio as local providers next to cloud ones. An Android app and browser access through the self-hosted server are available.',
      skip: 'Skip it if you want plain Markdown files or an iPhone app: notes are stored in a SQLite database, and the [website](https://triliumnotes.org) lists no iPhone app yet. The AI works on your real notes, so the provider you choose decides where note content goes, and the approval setting decides what runs without asking you.',
    },
    {
      slug: 'solomd',
      role: 'Free Markdown Notes App for Five Platforms With Local-Model Detection',
      bestFor: 'Free, every platform, plain files',
      why: '**SoloMD is a free, MIT-licensed Markdown notes app that stores notes as plain files on Mac, Windows, Linux, iPhone, iPad and Android.** According to its [README](https://github.com/zhitongblog/solomd) it adds a multi-model agent panel for your notes, detects local servers such as Ollama and LM Studio and bundles an MCP server, with cloud providers available through your own key. The README lists sync through services you choose, such as iCloud, WebDAV, S3 or Git hosts.',
      skip: 'Skip it if you need a company behind the app: the README describes a single maintainer, and the site and README name no company or country. Its [security page](https://solomd.app/security/) describes anonymous usage event counters that a settings switch turns off (App Store builds default to off), which the README does not mention, so check both before you move notes in.',
    },
    {
      slug: 'hillnote',
      role: 'Markdown Notes Workspace for Mac, Windows and Phones With a Free Plan',
      bestFor: 'Mac, Windows and phones, free plan',
      why: '**Hillnote is a Markdown notes workspace for Mac, Windows, iPhone and Android that stores your files on your own disk and, according to [its website](https://hillnote.com), runs local AI through Ollama models and Apple Intelligence.** Cloud models and sync are optional, and per the maker sync stays off until you turn it on. It has a free plan and paid tiers.',
      skip: 'Skip it if you want open-source code to read, because its website and [privacy policy](https://hillnote.com/privacy) name no open-source licence, or if you want no analytics by default: the privacy policy says the desktop and web apps send anonymous usage analytics unless you switch them off. Its [0.47.1 release](https://github.com/Rajathbail/hillnote/releases/tag/v0.47.1) lists an Apple-silicon Mac build and a Windows installer, with no Linux file.',
    },
    {
      slug: 'local-ai-notes',
      role: 'Free iPhone, iPad and Mac Notes App With AI on the Device',
      bestFor: 'iPhone, iPad, Mac, on-device AI',
      why: '**Local AI Notes is a free notes app for iPhone, iPad and Mac that, per its maker, runs every model on your device and needs no account.** You can type, speak or record notes or add PDFs, and it sorts, searches and answers from them. An optional Smart Mode model is downloaded once; the [site](https://local-ai-notes.app) says that is the only time the app goes online, and its [privacy policy](https://local-ai-notes.app/privacy-policy) also lists Apple’s speech model for recordings.',
      skip: 'Skip it if you need the same notes on an iPhone and a Mac, because the site says there is no sync, so moving notes takes a backup or an export. It needs iOS or iPadOS 26.2 or macOS 26 and its interface text is in English. Its on-device claims come from the maker’s site and privacy policy, not from an audit, and its [terms](https://local-ai-notes.app/terms-of-use) say its LFM2.5 model needs a licence from Liquid AI above an annual revenue threshold.',
    },
    {
      slug: 'notediscovery',
      role: 'Self-Hosted Markdown Notes With an MCP Server and an Ollama Stack',
      bestFor: 'Self-hosted, MCP and Ollama',
      why: '**NoteDiscovery is a free, MIT-licensed, self-hosted Markdown notes app that you start with one Docker command and that keeps notes as plain files on your server.** It has no built-in model: its MCP server lets assistants such as Claude Desktop or Cursor search and edit your notes, and a Docker Compose stack in its repository starts NoteDiscovery, Ollama and Open WebUI together. The website states there are no accounts.',
      skip: 'Skip it if you want a native desktop or phone app, because it is a web app that you host (the [website](https://www.notediscovery.com) says it can be installed as a PWA). According to its [README](https://github.com/gamosoft/NoteDiscovery), password protection is off by default and the default password is admin, so turn on authentication and keep it off the open internet. A cloud assistant connected through MCP sees the notes it reads.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Where Notes Are Stored, Where the AI Runs and What Can Still Leave',
    items: [
      '**Start with where your notes are stored.** Plain Markdown files, as in {app:solomd}, {app:hillnote} and {app:notediscovery}, work with other tools and are easy to back up, while {app:trilium-notes} keeps notes in a SQLite database and Logseq 2.0 stores graphs in a database.',
      '**Keep the notes app, the plugin and the model apart.** A plugin such as {app:smart-connections} or {app:smart-second-brain} works inside Obsidian, a notes app such as {app:solomd} or {app:hillnote} has AI built in, and {app:logseq} and {app:notediscovery} offer AI through an MCP server or a separate stack, so the model runs wherever the AI client or provider runs.',
      '**Check where the model runs.** Smart Connections creates its embeddings locally by default, and Smart Second Brain, Trilium Notes and SoloMD can use a local server such as Ollama or LM Studio while also allowing cloud providers. The Runs column shows Local or Hybrid for every app, and memory needs depend on the model you load, not on the notes app.',
      '**Map every place data can still leave.** Sync services, a cloud AI provider, analytics, backups and exports are the usual exits: the Hillnote privacy policy says anonymous analytics are on by default, the Local AI Notes privacy policy names iCloud Drive backups and shared exports, and a cloud client connected through MCP sees the notes it reads.',
      '**Plan for platforms, requirements and the update date.** Phone support differs: Smart Second Brain follows Obsidian mobile, Hillnote and SoloMD have phone apps, Local AI Notes needs iOS 26.2 or macOS 26, Trilium Notes has an Android app and Logseq’s mobile apps are not open to everyone yet, per its documentation. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Notes and Integrations Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged notes and integrations. It also contains bookmark managers, a news reader, wiki builders, journaling apps, an AI-memory server and a Zotero plugin, so read the review before you pick from it. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so the table and the facts lines match the record.',
      'The picks follow each maker’s website, README, documentation or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about answer quality, speed or accuracy.',
      'An app is only listed with its own PromptQuorum review. Obsidian itself is not an app in the directory, so its plugins are listed by name, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating “local-first notes” as “local AI”.** Logseq says you own your data locally but has no built-in AI, and the Trilium Notes AI integration does nothing until you enable it and choose a provider; where the model runs depends on that choice.',
      '**Pointing a cloud provider at a whole vault.** Smart Second Brain marks cloud providers untrusted by default and lets you mark notes or folders private, and a cloud client connected to Logseq or NoteDiscovery through MCP sees the notes it reads. Decide which notes may leave before you add a provider.',
      '**Moving everything into a beta or single-maintainer app without a copy.** The Logseq project warns that data loss is possible in its 2.0 beta and recommends backups, and the SoloMD README describes a single maintainer. Copy a small folder first, keep a backup because an AI agent or MCP client that can edit notes can also change or delete them, and check the export you need.',
      '**Expecting every feature on every platform.** Local AI Notes does not sync between devices, Trilium Notes lists no iPhone app yet, and Smart Second Brain indexes a large vault more slowly on a phone. Check each pick’s line before you plan around a phone.',
      '**Skipping licence, analytics and update-date details.** Smart Connections is source-available rather than open source, Hillnote and Local AI Notes name no open-source licence on their websites, the Hillnote privacy policy says anonymous usage analytics are on by default, and the Local AI Notes terms say its LFM2.5 model needs a licence from Liquid AI above an annual revenue threshold. Check the update date too, because an app with no update for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI notes app or plugin?', a: 'It depends on where your notes live. For Obsidian, Smart Second Brain adds search, a topic graph and an agent that use Ollama, LM Studio or oMLX, and Smart Connections finds related notes with a local embedding model; outside Obsidian, SoloMD is the free pick for five platforms. Local AI Notes suits an iPhone, iPad or Mac, Hillnote suits Mac, Windows and phones, and Trilium Notes and NoteDiscovery suit a server you host.' },
      { q: 'Which Obsidian plugin should I pick for local AI?', a: 'Pick Smart Connections to find related notes by meaning with no setup, because its README says the embeddings are created locally by default, and Smart Second Brain for chat and an agent, which needs a provider such as Ollama or LM Studio. {app:copilot-for-obsidian} and {app:note-companion} are in the table: the [Copilot README](https://github.com/logancyang/obsidian-copilot) describes agents for your vault with hosted, own-key or local models as routes, and the [Note Companion README](https://github.com/Nexus-JPF/note-companion) lists a cloud subscription or a self-hosted backend. See [Obsidian and Logseq AI Plugins, Compared](/power-local-llm/obsidian-logseq-ai-plugins) for a side-by-side.' },
      { q: 'Which notes apps have local AI built in, without Obsidian?', a: 'SoloMD, Hillnote and Local AI Notes bring their own AI features, and Trilium Notes has an optional AI integration that is off until you enable it. SoloMD detects local servers such as Ollama and LM Studio, Hillnote says it runs Ollama models and Apple Intelligence on the device, and Local AI Notes says its models run on the device. Logseq and NoteDiscovery have no built-in model: they offer an MCP server for the AI client you connect.' },
      { q: 'Does Logseq or Joplin have local AI?', a: 'Logseq has no built-in AI; [its 2.0 documentation](https://github.com/logseq/docs/blob/master/db-version.md) describes an optional MCP server that runs on localhost, and the AI client you connect decides where your notes go. {app:joplin-ai} is an AI chat agent for Joplin notes that, per its [README](https://github.com/HugoValim/joplin-ai-plugin), works with Ollama and compatible endpoints; it is not one of the eight picks, so check its last update date in the table before relying on it. For setup steps see [Logseq and Joplin With Local LLMs](/power-local-llm/local-llm-with-logseq-and-joplin).' },
      { q: 'Can I use local AI for my notes on a phone?', a: 'Yes, with limits. Local AI Notes runs on iPhone and iPad but needs iOS or iPadOS 26.2, Hillnote and SoloMD have iPhone and Android apps, Smart Second Brain follows Obsidian mobile, and Trilium Notes has an Android app. Check each pick’s line, because phone versions can need a recent operating system, cannot sync or are not open to everyone yet, as Logseq’s mobile apps are.' },
      { q: 'Do these apps keep my notes on my own device?', a: 'Mostly, but the AI step is separate. SoloMD, Hillnote and NoteDiscovery store notes as plain files and Trilium Notes uses a database, and the makers describe sync, a cloud AI provider and an MCP client that runs in the cloud as optional ways for note text to leave. The Runs column shows Local or Hybrid, and a Hybrid app can send note text to a provider you choose, so check each pick’s line.' },
      { q: 'How is this list different from the search, meeting and PDF pages?', a: 'This list is for choosing the app or plugin where your notes live and the AI that works on them. Finding files by meaning across your computer is a different job and has its own [local search list](/power-local-llm/best-local-ai-search-apps), recording meetings has the [meeting notes list](/power-local-llm/best-local-ai-meeting-notes-apps), and turning PDFs into text for your notes is covered in the [PDF parsers guide](/power-local-llm/local-pdf-parsers-compared).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or store listing, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared): the guide for turning PDFs and scans into Markdown and text before they go into your notes.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG, document chat, vector databases, notes and search tools.',
      '[Local AI Notes Apps Compared](/power-local-llm/local-ai-notes-apps-compared): the guide that sorts local AI notes apps by kind and compares where notes are stored, where the AI runs and which platforms they support.',
      '[Local LLM With Obsidian](/power-local-llm/local-llm-with-obsidian): the step-by-step guide to running Ollama and plugins in an Obsidian vault.',
      '[Obsidian and Logseq AI Plugins, Compared](/power-local-llm/obsidian-logseq-ai-plugins): five plugins for those two apps, side by side.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps): the sibling list for finding files and documents by meaning.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): the sibling list for recording and summarizing meetings.',
      '[Best Local AI Notes Apps for Mac](/power-local-llm/best-local-ai-notes-apps-for-mac): a separate list for Mac with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Note-taking software', 'Personal knowledge management', 'Local AI'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'App',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-ai-notes-apps',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['notes-integrations'] },
  guideSlug: 'local-pdf-parsers-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
