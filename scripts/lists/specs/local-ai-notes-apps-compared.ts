import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-notes-apps-compared/de'
import { copy as fr } from './local-ai-notes-apps-compared/fr'
import { copy as ja } from './local-ai-notes-apps-compared/ja'
import { copy as zh } from './local-ai-notes-apps-compared/zh'
import { copy as es } from './local-ai-notes-apps-compared/es'
import { copy as pt } from './local-ai-notes-apps-compared/pt'
import { copy as ar } from './local-ai-notes-apps-compared/ar'
import { copy as ko } from './local-ai-notes-apps-compared/ko'

// Guide: notes apps and plugins. Question answered: "what kinds of local AI notes apps and note-tool integrations exist and how do they differ?"
// The list page best-local-ai-notes-apps answers "which one should I pick?" (one sub-list: Mac; the iPhone and Android sub-lists were skipped); this guide has no picks and no ranking.
// Overlap: the existing pages local-llm-with-obsidian (setup steps), obsidian-logseq-ai-plugins (five plugins side by side), local-llm-with-logseq-and-joplin (setup steps)
// and local-llm-personal-knowledge-base cover single apps or one host app; this guide is the cross-app overview by kind (plugins for several host apps, Markdown apps, outliners
// and workspaces, phone journals, self-hosted servers and wikis, bookmark managers, AI notebooks and memory tools) with one table of every reviewed app, and has no picks.
// The directory tag notes-integrations is broad (bookmark managers, a news reader, wiki builders, an AI-memory server and a Zotero plugin also carry it), so the table matches
// the list page's table (all apps with the tag, no excludes) and the kinds section is the map. Obsidian itself is not a directory app; its plugins are.
export const en: GuideCopy = {
  title: 'Local AI Notes Apps Compared: Kinds, Storage and Platforms',
  seoTitle: 'Local AI Notes Apps Compared: Kinds, Storage, Platforms',
  metaDescription: 'Local AI notes apps compared by kind: Obsidian plugins, Markdown apps, outliners, phone journals, self-hosted wikis. Storage, platforms, price, licence.',
  twitterDescription: 'Seven kinds of local AI notes apps and how they differ: where notes are stored, where the AI runs, platforms, price and licence, in one table.',
  intro: 'Notes apps with AI are not one kind of product: some are plugins for an app such as Obsidian, some keep plain Markdown files, some are outliners or workspaces with their own structure, some are journals for your phone, some are servers you host, and some save bookmarks. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the notes-and-integrations tag into seven kinds and shows how they differ in where notes are stored, where the AI runs, which platforms they support and what they cost. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing notes apps and notes plugins that add local AI, who first need to know which kind fits how they work: a plugin for an app they already use, a Markdown app with plain files, a phone journal, a server they host or a team wiki',
  readTime: '9 min read',
  primaryTerm: 'local AI notes apps compared',
  targetKeywords: ['local ai notes apps compared', 'ai note taking app comparison', 'obsidian alternatives with local ai', 'types of ai notes apps', 'offline ai note taking apps', 'markdown notes apps with ai', 'self-hosted notes apps with ai', 'obsidian ai plugins comparison'],
  leadAnswerBlock: '**The {N} notes apps and plugins in the directory fall into seven kinds: plugins for tools such as Obsidian, Markdown apps, outliners and workspaces, phone journals, self-hosted servers, bookmark managers and AI notebooks. They differ in storage, where the AI runs, platforms and licence.**',
  quickAnswer: {
    question: 'What kinds of local AI notes apps exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds, and how you work decides the kind: a plugin for a notes app you already use, a Markdown app with plain files, an outliner or workspace with its own structure, a phone journal, a server you host, a bookmark manager, or an AI notebook for files and memory. Within a kind, apps differ in where the notes are stored, where the AI runs, platforms, price and licence.',
    bullets: [
      'A notes app you already use: plugins for Obsidian, Joplin, Logseq and Zotero. A new app with plain files on your disk: Markdown notes apps.',
      'Linked or structured notes: outliners, notes trees and workspaces. Notes captured on a phone: journals and capture apps with voice input.',
      'Notes on a server you control, or for a team: self-hosted servers and wikis. Saved pages and feeds: bookmark managers and readers.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local AI notes apps come in seven kinds, so the useful comparison is first by kind and then by where the notes are stored, where the AI runs, platform, price and licence.',
    plain: 'A notes plugin adds AI to a notes app you already use, while a notes app with AI brings its own. “Local” means the model runs on your own computer, phone or server; “Hybrid” means parts can use a cloud service or a remote model server, which is common because many of these apps also accept a cloud provider. Where the notes are stored is a separate question from where the AI reads them.',
    items: [
      'Seven kinds: plugins, Markdown notes apps, outliners and workspaces, phone journals, self-hosted servers and wikis, bookmark managers and readers, and AI notebooks and memory tools.',
      'Obsidian itself is not a directory app, but its plugins are, and the other kinds do not need it.',
      'The directory’s notes-and-integrations tag is broad: it also holds bookmark managers, a news reader and an AI-memory server, and each has its place in the kinds below.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local AI notes apps](/power-local-llm/best-local-ai-notes-apps).',
    ],
  },
  kinds: {
    title: 'Seven Kinds of Local AI Notes Apps',
    text: 'The kinds below follow what each maker says its product is. One app can fit more than one kind, and the example apps are clear cases, not a ranking. Obsidian itself is not an app in the directory, so its plugins appear by name.',
    items: [
      '**Plugins for notes tools you already use.** They add AI inside Obsidian, Joplin, Logseq or Zotero, so your notes stay where that app keeps them, and the host app decides where the plugin can run. The AI route differs: embeddings built on the device, a model server you add, a vendor subscription or your own key. Examples: {app:smart-connections}, {app:smart-second-brain}, {app:note-companion}, {app:papersgpt}.',
      '**Markdown notes apps with AI.** They keep your notes as plain Markdown files in a folder on your disk and add AI chat or edits through a local model server, a cloud key or an agent you connect. Several have phone apps or sync options. Examples: {app:solomd}, {app:hillnote}, {app:markra}, {app:tolaria}.',
      '**Outliners, notes trees and workspaces.** They give notes their own structure: linked blocks, a tree of notes, or docs with databases and whiteboards. Storage and AI vary widely, and some have no built-in AI or keep it off until you turn it on. Examples: {app:logseq}, {app:trilium-notes}, {app:siyuan}, {app:affine}.',
      '**Phone journals and capture apps.** They are built for notes you capture on a phone or tablet by typing, speaking or recording, and some add photos. Their makers describe models that run on the device or a model you bring. Examples: {app:local-ai-notes}, {app:ultrajournal}, {app:memex}.',
      '**Self-hosted notes servers and wikis.** You run them on a server you control and use them through a browser, and some add desktop or phone clients; they range from a single-user notes app to a team wiki. AI comes through a model service you connect or an MCP client. Examples: {app:blinko}, {app:notediscovery}, {app:docmost}, {app:pandawiki}.',
      '**Bookmark managers, read-later apps and feed readers.** They save pages, links or articles and use AI to tag, summarize or search them rather than to write notes, and some can be self-hosted. Examples: {app:karakeep}, {app:linkwarden}, {app:grimoire}, {app:feeds-fun}.',
      '**AI notebooks, memory tools and workspaces with a narrower job.** Notes are one part of a tool built around something else: cited answers over notes, PDFs and recordings, an AI assistant’s memory kept as Markdown, or a developer workspace for code snippets. Examples: {app:knovum}, {app:basic-memory}, {app:masscode}.',
    ],
  },
  differ: {
    title: 'How Local AI Notes Apps Differ',
    items: [
      '**Where the notes are stored.** The maker pages describe plain Markdown files in a folder ([SilverBullet](https://silverbullet.md) says any editor can open them, and [Tolaria](https://github.com/refactoringhq/tolaria) also makes the folder a Git repository), an SQLite database ([Trilium Notes](https://triliumnotes.org)) or a server you run ([Docmost](https://docmost.com)). The table has no column for this, so check the maker’s page.',
      '**How the AI is provided.** Some makers say the models run on the device ([Local AI Notes](https://local-ai-notes.app), [UltraJournal](https://www.ultrajournal.app)), some detect a local model server such as Ollama or LM Studio ([SoloMD](https://github.com/zhitongblog/solomd)), some use a cloud subscription or your own key ([Note Companion](https://github.com/Nexus-JPF/note-companion), [PapersGPT](https://papersgpt.com)), and one lists setups for coding agents such as Claude Code, Codex CLI and Gemini CLI ([Tolaria](https://github.com/refactoringhq/tolaria)). {app:logseq} has no built-in AI, only an optional MCP server, per its [2.0 documentation](https://github.com/logseq/docs/blob/master/db-version.md).',
      '**What Local or Hybrid does not show.** The Runs column gives one label per app, and many apps here are Hybrid, often because they accept a cloud provider next to a local one. Sync, backups, analytics and add-ons can also send data elsewhere, and the [SiYuan](https://b3log.org/siyuan) page says that external providers receive your prompts and related note content, so read the maker’s privacy information.',
      '**How you use it, and on which platforms.** The Interface column separates plugins, desktop apps, mobile apps and web apps. A plugin runs where its host app runs, and some are desktop-only, such as [Joplin AI](https://github.com/HugoValim/joplin-ai-plugin); phone apps include {app:solomd}, {app:hillnote}, {app:notegen}, {app:memex}, {app:local-ai-notes} and {app:ultrajournal}, and of these, Local AI Notes and UltraJournal describe models that run on the phone itself.',
      '**One person or a team.** Some apps are built for one person and a few for shared work: [Docmost](https://docmost.com) describes real-time collaboration, [AppFlowy](https://appflowy.com) describes a workspace for teams that you can host yourself, with single sign-on options, and [AFFiNE](https://www.affine.pro) says individuals are free while team use has fees. Check each maker’s page for sharing and permissions.',
      '**Hosting and sync.** Some apps run only on your computer, some can be self-hosted with Docker ([Karakeep](https://karakeep.com), [Docmost](https://docmost.com)), and some offer a vendor-hosted cloud next to a self-hosted option ([Blinko](https://blinko.space), [Atomic](https://atomicapp.ai)). Sync choices named by makers include iCloud, WebDAV, Git, Syncthing and the maker’s own cloud, as for [massCode](https://masscode.io) and [SoloMD](https://github.com/zhitongblog/solomd).',
      '**Price, licence, connections and last update.** Each app is labelled Free, Freemium or Paid, and a free app is not always open source: [Smart Connections](https://github.com/brianpetro/obsidian-smart-connections) calls its licence source-available. Several makers describe an MCP server so that AI assistants can read your notes ([Basic Memory](https://basicmemory.com), [NoteDiscovery](https://www.notediscovery.com), [massCode](https://masscode.io)); the table has no column for this. Reviews state the last update date where one is recorded, which shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Notes Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the notes-and-integrations tag, including bookmark managers, a news reader and an AI-memory server. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review and read down a column to compare one fact; PromptQuorum has not run speed or accuracy comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, GPL-3.0, AGPL-3.0 or Proprietary. A label can name two licences, such as one for an editor and one for a server, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted. A plugin is listed for the systems its host app runs on.',
      '**Runs:** Local means the model runs on your own device or server. Hybrid means parts can use a cloud service, a remote model server or a hosted plan; the label is one per app, so the review says which steps and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Web UI, Command-line interface, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of local AI notes apps](/power-local-llm/best-local-ai-notes-apps).',
      'It makes no claim about answer quality, search quality or speed. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or accuracy comparisons on these apps.',
      'Facts change. Prices, licences, platforms, plans and models change with new releases, so check the maker’s page before you install or pay.',
      'A Local or Hybrid label says where the model runs, not what else leaves your device. Sync, cloud providers, analytics, backups and a cloud assistant connected through MCP can all move note text elsewhere, so read the app’s privacy information before you move private notes in.',
      'An AI agent or MCP client that can edit notes can also change or delete them, so keep a backup, try a small folder first and check the export you need. This guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or store listing. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record, and the table reads them from there. Where notes are stored, how the AI is provided and what an app connects to come from the maker pages, not from the table. A licence named here covers the app itself; the models an app uses can carry their own licences.',
      'PromptQuorum has not run speed or accuracy comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, Obsidian itself is not a directory app, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of local AI notes apps?', a: 'There are seven kinds in the directory: plugins for notes tools you already use, Markdown notes apps, outliners and workspaces, phone journals, self-hosted servers and wikis, bookmark managers and readers, and AI notebooks and memory tools. Many apps fit more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'Do I need Obsidian to use these apps?', a: 'No. Obsidian is not a directory app; its plugins, such as Smart Connections and Smart Second Brain, only work inside it. Most other kinds are standalone apps or servers, and plugins also exist for [Joplin](https://github.com/HugoValim/joplin-ai-plugin), [Logseq](https://github.com/jarodise/logseq-copilot) and [Zotero](https://papersgpt.com).' },
      { q: 'Where are my notes stored?', a: 'It depends on the app, and the maker’s page states it. [SilverBullet](https://silverbullet.md), [Markra](https://github.com/markrahq/markra) and [Tolaria](https://github.com/refactoringhq/tolaria) describe Markdown files in a folder, [Trilium Notes](https://triliumnotes.org) an SQLite database, and servers such as [Docmost](https://docmost.com) keep notes on a server you run. Optional sync can copy notes elsewhere, so read the maker’s privacy information.' },
      { q: 'Does local AI mean my notes stay on my device?', a: 'Not by itself. The Runs column says where the model runs: Local means on your own device or server, and Hybrid means parts can use a cloud service or a remote model server. Sync, backups, analytics and a cloud assistant connected through MCP can also move note text, so check the maker’s privacy information and the review.' },
      { q: 'Which of these apps work on a phone?', a: 'Phone apps include SoloMD, Hillnote, NoteGen, Memex, Local AI Notes and UltraJournal, and the bookmark managers Karakeep and Linkwarden have iPhone and Android apps. Of the phone notes apps named here, Local AI Notes and UltraJournal say the models run on the device, while Memex uses a model you bring; check each maker’s page for the operating system version it needs.' },
      { q: 'Which apps are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source, Smart Connections is source-available, and some apps are proprietary. A free plan can limit features, and the models an app uses can carry their own licences.' },
      { q: 'Do these apps work with MCP and coding agents?', a: 'Several makers describe it: SoloMD bundles an MCP server, Basic Memory serves your notes over MCP, NoteDiscovery has a built-in MCP server, massCode lists MCP support, and Tolaria lists Claude Code, Codex CLI and Gemini CLI setups. The table has no column for this, so check the maker’s page, and remember that a cloud assistant connected through MCP sees the notes it reads.' },
      { q: 'Can a team use these apps?', a: 'Some can. Docmost describes real-time collaboration, AppFlowy describes a workspace for teams that you can host yourself, and AFFiNE says team use has fees. Many other apps are built around one person’s notes, so check the maker’s page for sharing, permissions and sign-in.' },
      { q: 'Which local AI notes app should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local AI notes apps](/power-local-llm/best-local-ai-notes-apps), or the [list for the Mac](/power-local-llm/best-local-ai-notes-apps-for-mac). For Obsidian setup steps, see [Local LLM With Obsidian](/power-local-llm/local-llm-with-obsidian).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for plugins: [Smart Connections](https://github.com/brianpetro/obsidian-smart-connections), [Smart Second Brain](https://smartsecondbrain.dev), [Note Companion](https://github.com/Nexus-JPF/note-companion), [PapersGPT](https://papersgpt.com), [Joplin AI](https://github.com/HugoValim/joplin-ai-plugin), [logseq-copilot](https://github.com/jarodise/logseq-copilot).',
      'Maker pages checked for Markdown notes apps: [SoloMD](https://github.com/zhitongblog/solomd), [Hillnote](https://hillnote.com), [Markra](https://github.com/markrahq/markra), [Tolaria](https://github.com/refactoringhq/tolaria).',
      'Maker pages checked for outliners and workspaces: [Logseq](https://logseq.com), [Trilium Notes](https://triliumnotes.org), [SiYuan](https://b3log.org/siyuan), [AFFiNE](https://www.affine.pro), [AppFlowy](https://appflowy.com), [SilverBullet](https://silverbullet.md).',
      'Maker pages checked for phone journals: [Local AI Notes](https://local-ai-notes.app), [UltraJournal](https://www.ultrajournal.app), [Memex](https://memexlab.ai).',
      'Maker pages checked for self-hosted servers and wikis: [Blinko](https://blinko.space), [NoteDiscovery](https://www.notediscovery.com), [Docmost](https://docmost.com), [PandaWiki](https://pandawiki.docs.baizhi.cloud), [Atomic](https://atomicapp.ai).',
      'Maker pages checked for bookmark managers and readers: [Karakeep](https://karakeep.com), [Linkwarden](https://linkwarden.app), [Grimoire](https://goniszewski.com/grimoire), [Feeds Fun](https://github.com/Tiendil/feeds.fun).',
      'Maker pages checked for AI notebooks and memory tools: [Knovum](https://knovum.app), [Basic Memory](https://basicmemory.com), [massCode](https://masscode.io).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local AI Notes Apps for Mac](/power-local-llm/best-local-ai-notes-apps-for-mac): a separate list with its own picks for the Mac.',
      '[Local LLM With Obsidian](/power-local-llm/local-llm-with-obsidian) and [Obsidian and Logseq AI Plugins, Compared](/power-local-llm/obsidian-logseq-ai-plugins): the setup steps and a five-plugin comparison for one host app; this guide covers all kinds of notes apps.',
      '[Local LLM With Logseq and Joplin](/power-local-llm/local-llm-with-logseq-and-joplin): the setup steps for two of the host apps named here.',
      '[Local AI Meeting Notes Apps Compared](/power-local-llm/local-ai-meeting-notes-apps-compared): the comparison for apps that turn a recorded meeting into notes, the step before a notes app.',
      '[Local AI Search Apps Compared](/power-local-llm/local-ai-search-apps-compared): the comparison for apps that find files and documents by meaning across your computer.',
      '[Local AI Personal Assistants Compared](/power-local-llm/local-ai-personal-assistants-compared): the comparison for assistants that keep memory and some notes alongside other jobs.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the umbrella guide that compares RAG, document chat, vector databases, notes and search tools by attribute.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Note-taking software', 'Personal knowledge management', 'Markdown'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-notes-apps-compared',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-ai-notes-apps',
  roundup: { cats: ['notes-integrations'], columns: ['interfaces'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
