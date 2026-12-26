import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-search-apps-compared/de'
import { copy as fr } from './local-ai-search-apps-compared/fr'
import { copy as ja } from './local-ai-search-apps-compared/ja'
import { copy as zh } from './local-ai-search-apps-compared/zh'
import { copy as es } from './local-ai-search-apps-compared/es'
import { copy as pt } from './local-ai-search-apps-compared/pt'
import { copy as ar } from './local-ai-search-apps-compared/ar'
import { copy as ko } from './local-ai-search-apps-compared/ko'

// Guide: local AI search apps. Question answered: "what kinds of local AI search apps exist and how do they differ?"
// The list page best-local-ai-search-apps answers "which one should I pick?"; this guide has no picks and no ranking.
// The directory tag local-search is broad (photo libraries, document archives, web answer engines, screen recorders and
// connectors also carry it), so the kinds section is the map. Photo libraries and agent memory have their own guides.
// AI File Sorter carries the tag but its maker describes sorting and renaming files, not searching them, so it is excluded from the table.
export const en: GuideCopy = {
  title: 'Local AI Search Apps Compared: Kinds, Platforms and Licences',
  seoTitle: 'Local AI Search Apps Compared: Kinds, Platforms, Licences',
  metaDescription: 'Local AI search apps compared by kind: file search, notes, photo libraries, document archives, web answers and code search. Platforms, price and licence.',
  twitterDescription: 'Eight kinds of local AI search apps and how they differ: what they search, where they run, platforms, price and licence, in one table.',
  intro: 'Local AI search apps are not one kind of product: some search the files on your computer, some search a notes vault or a photo library, some archive scanned documents, and some search the web or a team’s work apps. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the local-search tag into eight kinds and shows how they differ in what they search, where they run, how you use them, which platforms they support and what they cost. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local AI search apps who first need to know which kind fits what they want to search: files, notes, photos, scanned documents, the web, a team’s apps or their own screen history',
  readTime: '9 min read',
  primaryTerm: 'local ai search apps compared',
  targetKeywords: ['local ai search apps compared', 'local ai search comparison', 'types of local ai search apps', 'semantic file search apps', 'offline ai file search alternatives', 'self-hosted ai search engines', 'open source ai search apps', 'local ai document search comparison'],
  leadAnswerBlock: '**The {N} local AI search apps in the directory fall into eight kinds: file search apps, command-line engines, notes and reference tools, photo libraries, document archives, web answer engines, team and code servers, and screen-history apps. They differ in what they search, where they run, platforms, price and licence.**',
  quickAnswer: {
    question: 'What kinds of local AI search apps exist, and how do they differ?',
    answer: 'This guide sorts the apps into eight kinds, and what you want to search decides the kind: files, one collection such as notes or photos, the web or a team’s apps, or your own activity. Within a kind, apps differ in where they run (Local or Hybrid), how you use them, which platforms they support, and their price and licence.',
    bullets: [
      'Files on your own computer or phone: file search apps, or command-line engines and libraries if you work from a terminal.',
      'One collection: notes, bookmarks and reference libraries, photo and media libraries, or document archives with OCR.',
      'The web, a team or a codebase: web answer engines, or self-hosted servers for teams and code.',
      'Your own activity: screen-history apps and connectors for AI clients. The table lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local AI search apps differ most by what they search, so the useful comparison is first by kind (eight exist) and then by where they run, interface, platform, price and licence.',
    plain: 'A local AI search app builds an index of something you own, such as files, notes, photos, scans or your screen history, and finds things in it by meaning as well as by exact words. “Local” means the work runs on your own computer, phone or server; “Hybrid” means parts can use a cloud service, a remote model or web search.',
    items: [
      'Eight kinds: file search apps, command-line engines and libraries, notes and reference tools, photo and media libraries, document archives, web answer engines, team and code servers, and screen-history and connector apps.',
      'The directory’s local-search tag is broad: photo libraries, document archives and screen recorders are in the table because search is one of their features, and photo libraries and agent memory have their own guides.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local AI search apps](/power-local-llm/best-local-ai-search-apps).',
    ],
  },
  kinds: {
    title: 'Eight Kinds of Local AI Search Apps',
    text: 'The kinds below follow what each maker says its product is. One app can sit in more than one kind, a few fit none cleanly (for example, {app:commonplace} answers from a copy of Wikipedia stored on an Android phone), and the example apps are clear cases, not a ranking.',
    items: [
      '**File search apps for desktop and phone.** You point the app at folders, it builds an index on your own device, and you search with a description instead of a file name. Some return matches that open at the right page or timestamp, others write an answer that names its source file. Examples: {app:omni} (Mac), {app:pixafind} (Windows, Mac, Linux), {app:vow-ask-your-files} (Windows), {app:media-search} (Android).',
      '**Command-line tools, libraries and local search engines.** You run them from a terminal or call them from code, and several also run as an MCP server so an AI client can search the same index. They suit Markdown notes, source code and documents, and people who script their tools. Examples: {app:gno}, {app:qmd}, {app:xerj}, {app:autorag}.',
      '**Search inside notes, bookmarks and reference libraries.** These tools are built around one collection: an Obsidian vault, a Zotero library, saved links or starred GitHub repositories. Some are plugins or companions to another app, some are self-hosted web apps and some are Mac apps. Examples: {app:smart-connections}, {app:rag-assistant-for-zotero}, {app:karakeep}, {app:starcat}. The [notes apps comparison](/power-local-llm/local-ai-notes-apps-compared) goes deeper.',
      '**Photo and media libraries.** Photo managers that add search by content, faces, places or visible text, either as a self-hosted server you open in a browser or phone app, or as a desktop photo manager. Examples: {app:immich}, {app:photoprism}, {app:librephotos}, {app:excire-foto}. The [photo libraries comparison](/power-local-llm/local-ai-photo-libraries-compared) goes deeper.',
      '**Self-hosted document archives.** You scan or import paper and PDFs, the app extracts the text with OCR and files the documents, and you find them again by full-text search. Some can also add suggestions or chat through a local model server such as Ollama. Examples: {app:paperless-ngx}, {app:docspell}, {app:papra}.',
      '**Web answer engines and metasearch for local models.** They search the web and write a cited answer with a model you choose, or they serve as the web-search backend for such tools. Because they query the web, the directory marks them Hybrid. Examples: {app:vane}, {app:morphic}, {app:searxng}, {app:local-deep-research}.',
      '**Self-hosted search for teams and code.** Servers that index work apps such as Slack and Google Drive, or the repositories of a software team, and answer questions about them; several describe permission-aware search or cited answers. Their makers aim them at companies and software teams, and someone has to run the server. Examples: {app:onyx}, {app:pipeshub}, {app:sourcebot}.',
      '**Screen-history apps and connectors for AI clients.** Some record your screen, audio or calls so you can search them later; others give an AI client controlled access to Mail, Calendar and Notes on your Mac. Recording or exposing other people’s messages can need their consent, and the rules differ by country. Examples: {app:screenpipe}, {app:remynd}, {app:keeploop}, {app:localmcp}. The [AI agent memory comparison](/power-local-llm/local-ai-agent-memory-compared) goes deeper.',
    ],
  },
  differ: {
    title: 'How Local AI Search Apps Differ',
    items: [
      '**What they search.** A file search app indexes folders on your device, a photo library indexes pictures, a document archive indexes scans, and a web answer engine queries the web. Team and code servers connect to work apps and repositories, and screen-history apps index what was on your screen. The kind tells you which of these an app does.',
      '**How they find things and what you get back.** Some apps match the words you type, some match by meaning, and some combine both: the [QMD README](https://github.com/tobi/qmd) describes keyword search, vector search and LLM re-ranking, and [Karakeep](https://karakeep.com) lists keyword, hybrid and semantic modes. Some return a list of matches that open at the right page or timestamp, as [Omni](https://hanxiao.io/omni) describes, and others write an answer with citations, as [Vane](https://github.com/ItzCrazyKns/Vane) does.',
      '**Where the work runs and how you use it.** The Runs column shows Local or Hybrid: Local means the model runs on your own device, and Hybrid means parts can use a cloud service, a remote model server or web search. The Interface column shows a desktop app, mobile app, command-line interface, web UI, library or SDK, or plugin, and a self-hosted server is usually used through a browser.',
      '**Platforms and chips.** Mac, Windows, Linux, iPhone, Android, web and self-hosted all appear in the table. Some apps support only one system, some Mac apps need an Apple silicon chip, and some list a platform as beta; the maker’s page states the exact requirements.',
      '**Price and licence.** Each app is labelled Free, Freemium or Paid and has a licence label. Open-source licences such as MIT or Apache-2.0 let you read the code, closed-source apps do not, and a label can cover only part of a product: for example, the code of Omni is Apache-2.0 while its model weights are limited to non-commercial use, according to its [maker](https://hanxiao.io/omni).',
      '**Connections to other tools.** Some apps describe an MCP server for AI clients, a REST API, or a choice of model servers such as Ollama. The [GNO](https://gno.sh), [QMD](https://github.com/tobi/qmd) and [Screenpipe](https://screenpipe.com) pages describe an MCP server; the table has no column for this, so check the maker’s page.',
      '**Last update.** Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months. A date shows that a project has changed, not how well it searches your files.',
    ],
  },
  table: {
    title: 'All {N} Local AI Search Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the local-search tag, including photo libraries, document archives and screen recorders whose search is one feature among others. [AI File Sorter](/power-local-llm/ai-file-sorter-review) also carries the tag but is left out, because its maker describes sorting and renaming files, not searching them. The rows come from the directory records and fill themselves, so new apps appear without a manual edit; PromptQuorum has not run speed or accuracy comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, AGPL-3.0 or Proprietary. A label can carry a note such as “models carry their own licences”, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the model runs on your own device or server. Hybrid means parts can use a cloud service, a remote model server or web search; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Command-line interface, Web UI, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of local AI search apps](/power-local-llm/best-local-ai-search-apps).',
      'It makes no claim about search quality, speed or accuracy. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or accuracy comparisons on these apps.',
      'Facts change. Prices, licences, platforms and models change with new releases, and some apps label parts of their product beta or release candidate, so check the maker’s page before you install or pay.',
      'Local does not mean private by default. Hybrid apps can use a cloud service or web search, model downloads and updates need a connection, and an index or a recording is a second copy of your content on your own disk; read the app’s privacy information and check what it stores and where.',
      'Indexing mail, messages, calls or a screen can involve other people’s data and can need their consent, and the rules differ by country. This guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; the models an app downloads or uses carry their own licences.',
      'PromptQuorum has not run speed or accuracy comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of local AI search apps?', a: 'There are eight kinds in the directory: file search apps, command-line tools and local search engines, notes and reference-library tools, photo and media libraries, self-hosted document archives, web answer engines, self-hosted search for teams and code, and screen-history or connector apps. Many apps cover more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What is the difference between a local AI search app and chatting with documents?', a: 'A search app indexes many files or sources and finds things in them, usually with the source file or page named. A chat-with-documents app is built around asking questions of the files you load, and several apps do both. See the [chat with your data comparison](/power-local-llm/local-ai-chat-with-data-compared) for that job.' },
      { q: 'What is the difference between keyword search and search by meaning?', a: 'Keyword search finds the words you typed. Search by meaning uses a model that turns text into vectors, so a description such as “contract about the office move” can find a document that never uses those words. Many apps combine both: the [QMD README](https://github.com/tobi/qmd) and the [GNO site](https://gno.sh) describe keyword and vector search together.' },
      { q: 'Do these apps run on my device or in the cloud?', a: 'The Runs column answers it per app: Local means the model runs on your own device or server, and Hybrid means parts can use a cloud service, a remote model server or web search. Web answer engines are Hybrid because they query the web, and even Local apps need a connection to download models, so read the review before you index sensitive files.' },
      { q: 'Which local AI search apps are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source: some free apps are closed source or source-available, and a label can cover only part of an app, for example code under Apache-2.0 with model weights limited to non-commercial use.' },
      { q: 'Can an AI assistant or coding agent use these search apps?', a: 'Some of them say so: the [GNO](https://gno.sh), [QMD](https://github.com/tobi/qmd), [XERJ](https://xerj.org) and [Screenpipe](https://screenpipe.com) pages describe an MCP server for AI clients. Check the maker’s page for the interface and for what the client is allowed to read, because giving an agent access to your files, mail or messages is a security decision.' },
      { q: 'Can I search photos and scanned documents?', a: 'Yes, if the app says it supports them. Photo libraries such as [Immich](https://docs.immich.app/features/smart-search) describe search by meaning over pictures, and document archives such as [Paperless-ngx](https://docs.paperless-ngx.com) describe OCR with full-text search. See the [photo libraries comparison](/power-local-llm/local-ai-photo-libraries-compared) for the photo kind.' },
      { q: 'Which local AI search app should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local AI search apps](/power-local-llm/best-local-ai-search-apps), or use the list for one system: [Mac](/power-local-llm/best-local-ai-search-apps-for-mac), [Windows](/power-local-llm/best-local-ai-search-apps-for-windows) or [open source](/power-local-llm/best-local-ai-search-apps-open-source).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for file search apps: [Omni](https://hanxiao.io/omni), [PixaFind](https://pixafind.com), [Vow Ask Your Files](https://vowapps.com/ask-your-files), [Media Search](https://github.com/sohamw03/media-search).',
      'Maker pages checked for command-line tools and search engines: [GNO](https://gno.sh), [QMD](https://github.com/tobi/qmd), [XERJ](https://xerj.org), [AutoRAG and Dazzi](https://dazziapp.com).',
      'Maker pages checked for notes and reference tools: [Smart Connections](https://github.com/brianpetro/obsidian-smart-connections), [RAG Assistant for Zotero](https://quietsignalslab.com/rag-assistant), [Karakeep](https://karakeep.com), [Starcat](https://starcat.ink).',
      'Maker pages checked for photo libraries: [Immich smart search](https://docs.immich.app/features/smart-search), [PhotoPrism](https://www.photoprism.app), [LibrePhotos](https://docs.librephotos.com), [Excire Foto](https://excire.com/en/).',
      'Maker pages checked for document archives: [Paperless-ngx](https://docs.paperless-ngx.com), [Docspell](https://github.com/eikek/docspell), [Papra](https://docs.papra.app).',
      'Maker pages checked for web answer engines: [Vane](https://github.com/ItzCrazyKns/Vane), [Morphic](https://github.com/miurla/morphic), [SearXNG](https://docs.searxng.org), [Local Deep Research](https://github.com/LearningCircuit/local-deep-research).',
      'Maker pages checked for team and code search: [Onyx](https://onyx.app), [PipesHub](https://pipeshub.com), [Sourcebot](https://www.sourcebot.dev).',
      'Maker pages checked for screen-history apps and connectors: [Screenpipe](https://screenpipe.com), [ReMynd](https://remyndai.com), [Keeploop](https://keeploop.app), [LocalMCP](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp).',
      'Other maker pages checked: [Commonplace](https://askcommonplace.app), [AI File Sorter](https://filesorter.app).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local AI Search Apps for Mac](/power-local-llm/best-local-ai-search-apps-for-mac): a separate list with its own picks for one system.',
      '[Best Local AI Search Apps for Windows](/power-local-llm/best-local-ai-search-apps-for-windows): a separate list with its own picks for one system.',
      '[Best Open-Source Local AI Search Apps](/power-local-llm/best-local-ai-search-apps-open-source): a separate list with its own picks among open-source apps.',
      '[Local AI Chat With Your Data: Apps Compared](/power-local-llm/local-ai-chat-with-data-compared): the comparison for apps built around asking questions of files you load; this guide covers apps that index and search many sources.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the umbrella guide that compares RAG tools, document chat, vector databases, notes and search by attribute.',
      '[Best Local RAG Tools](/local-llms/best-local-rag-tools) and [Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): the developer frameworks and the chat-with-your-files apps, a different question from comparing search apps.',
      '[Local AI Notes Apps Compared](/power-local-llm/local-ai-notes-apps-compared), [Local AI Photo Libraries Compared](/power-local-llm/local-ai-photo-libraries-compared), [Local AI Agent Memory Compared](/power-local-llm/local-ai-agent-memory-compared) and [Local AI Personal Assistants Compared](/power-local-llm/local-ai-personal-assistants-compared): the same kind of comparison for the neighbouring kinds of apps.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local AI search', 'Semantic search', 'Document search'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-search-apps-compared',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-ai-search-apps',
  roundup: { cats: ['local-search'], columns: ['interfaces'], exclude: ['ai-file-sorter'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
