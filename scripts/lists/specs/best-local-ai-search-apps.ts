import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-search-apps/de'
import { copy as fr } from './best-local-ai-search-apps/fr'
import { copy as ja } from './best-local-ai-search-apps/ja'
import { copy as zh } from './best-local-ai-search-apps/zh'
import { copy as es } from './best-local-ai-search-apps/es'
import { copy as pt } from './best-local-ai-search-apps/pt'
import { copy as ar } from './best-local-ai-search-apps/ar'
import { copy as ko } from './best-local-ai-search-apps/ko'

// List #8 (wave 1): local search. Question answered: "which local AI search app should I pick to search my own files, notes and documents, or the web, on my own computer?"
// Chatting with a few documents (the chat-with-your-data page), RAG frameworks and notes apps are different jobs; this list is for apps that index many sources and find things in them.
export const en: ListCopy = {
  title: 'Best Local AI Search Apps: 8 Picks for Files, Notes and the Web',
  seoTitle: 'Best Local AI Search Apps for Files, Notes and the Web',
  metaDescription: 'Eight local AI search apps for files, notes and the web: GNO, Omni, PixaFind, QMD, Smart Connections, Vane and more. Platforms, price and licence.',
  twitterDescription: 'Which local AI search app should you pick? Eight apps that search your files, notes, phone or the web, with price, platforms and licence from the app records.',
  intro: 'Eight apps cover most ways to search your own files, notes and documents with local AI, or to get cited answers from the web: {app:gno}, {app:omni}, {app:pixafind}, {app:qmd}, {app:smart-connections}, {app:vane}, {app:onyx} and {app:media-search}. This list tells you which one to pick for your computer, your notes or your phone. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged local search.',
  audience: 'People who want to find things in their own files, notes and documents, or get cited answers from the web, with an app that runs on their own computer, phone or server',
  readTime: '8 min read',
  primaryTerm: 'local ai search apps',
  targetKeywords: ['local ai search', 'local ai search app', 'ai file search', 'semantic file search', 'self-hosted ai search engine', 'open source ai search engine', 'local ai document search'],
  leadAnswerBlock: '**Pick by what you want to search and on which system: Omni on a Mac, PixaFind on a Windows PC, GNO or QMD if you work in a terminal, Smart Connections inside Obsidian, Vane for cited web answers and Media Search on an Android phone.** GNO, QMD, Vane and Media Search are free and open source; PixaFind is closed source with a free tier.',
  quickAnswer: {
    question: 'What is the best local AI search app?',
    answer: 'It depends on what you search and on which system. Omni fits a Mac, PixaFind a Windows PC, GNO and QMD fit people who use a terminal, and Smart Connections fits an Obsidian vault. Vane gives cited web answers from a server you host, Media Search runs on an Android phone and Onyx searches a team’s work apps.',
    bullets: [
      'Files on a Mac: Omni (free; Apache-2.0 code, non-commercial model weights). Files on Windows, Mac or Linux with an installer: PixaFind (freemium, closed source).',
      'Notes, code and documents from a terminal: GNO (free, MIT). Markdown notes and coding agents: QMD (free, MIT).',
      'An Obsidian vault: Smart Connections (free core, source-available). Cited web answers: Vane (free, MIT).',
      'An Android phone: Media Search (free, Apache-2.0). A team’s work apps: Onyx (MIT core, separate Enterprise Edition).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI search apps are picked by what you search and where they run, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI search app builds an index of your files, notes or sources and finds things by meaning as well as by exact words, sometimes with an answer that names its sources. “Local” means the app and its index run on your own computer, phone or server and can use a model you host. Some also use hosted models or web search, so check the Runs column.',
    items: [
      'Files by meaning: {app:omni} on a Mac, {app:pixafind} on Windows, Mac or Linux, {app:media-search} on Android.',
      'From a terminal: {app:gno} for notes, code and documents with cited answers, {app:qmd} for Markdown notes and coding agents.',
      'Inside Obsidian: {app:smart-connections}. Cited web answers from your own server: {app:vane}.',
      'A team that searches Slack, Drive and similar work apps: {app:onyx}.',
      'Chatting with a few documents is a different job; the chat-with-your-data page covers it.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by what you want to search first, then by the system you use.** Each line names the app to try first.',
    items: [
      '**Files and documents on a Mac:** {app:omni}. **On Windows, Mac or Linux with a normal installer:** {app:pixafind}; {app:digup} is a free, MIT-licensed alternative on all three systems.',
      '**Notes, code, PDFs and Office files from a terminal:** {app:gno}. **Markdown notes and a coding agent:** {app:qmd}; {app:xerj} is a search engine and MCP server for code, documents and logs.',
      '**An Obsidian vault:** {app:smart-connections}.',
      '**Cited answers from the web, hosted by you:** {app:vane}; {app:morphic} is another self-hosted answer engine, and {app:searxng} is the web search backend that front ends call.',
      '**Files, mail and chats through one search agent:** {app:autorag}; according to its review, its decision model is hosted until you change the configuration.',
      '**A team’s work apps such as Slack and Drive:** {app:onyx}. **An Android phone:** {app:media-search}.',
      '**Chatting with a few documents, not searching a whole library:** see [Local AI Chat With Your Data: Apps Compared](/power-local-llm/local-ai-chat-with-data-compared). **Searching your screen history:** {app:screenpipe} and {app:screenmind} record the screen, which is a different job.',
    ],
  },
  picks: [
    {
      slug: 'gno',
      role: 'Search and Cited Answers Over Notes, Code and Documents',
      bestFor: 'Notes, code and documents from a terminal',
      why: '**GNO is a free, MIT-licensed local search engine for notes, code, PDFs and Office files, with keyword, meaning-based and combined search and answers that cite your own documents.** It has a command line, a web interface and an MCP server, and it can use a model server you run yourself. It runs on Mac, Linux and Windows.',
      skip: 'Skip it if you want a double-click installer: it installs with the Bun runtime, and according to its review the Windows desktop is a beta zip without an installer. Models download on first use, and its optional publishing service is hosted.',
    },
    {
      slug: 'omni',
      role: 'Search by Meaning Across Your Mac',
      bestFor: 'Mixed files on a Mac',
      why: '**Omni is a free Mac app that finds documents, code, PDFs, photos, recordings and videos by what they mean, with models that run on your Mac.** Text results point to the page, line or slide that matched, and the same index is open to a command line, MCP and a local API for assistants. It needs an Apple silicon Mac.',
      skip: 'Skip it if you use Windows, Linux or an Intel Mac, or if you plan to use it for paid work: the app code is Apache-2.0, but the model weights are licensed for non-commercial use. It downloads its search model on first launch.',
    },
    {
      slug: 'pixafind',
      role: 'Installer App for Windows, Mac and Linux',
      bestFor: 'Documents and photos on Windows',
      why: '**PixaFind is a desktop app for Windows, Mac and Linux that finds documents, photos and code by meaning, with models that, per the maker, run on your computer.** It reads many formats, including PDF, Word, PowerPoint, Excel, EPUB, source code, emails and images, and it installs like any desktop app. The free tier limits folders and files and needs no account, and paid plans lift the limits.',
      skip: 'Skip it if you want open-source software: the desktop app is closed source. According to its review, usage analytics and crash reports are on by default unless you switch them off, and the Mac build is called a beta that Apple has not notarized.',
    },
    {
      slug: 'qmd',
      role: 'Command-Line Search for Markdown Notes and Agents',
      bestFor: 'Markdown notes and coding agents',
      why: '**QMD is a free, MIT-licensed command-line search engine for Markdown notes, transcripts and documentation, with keyword, meaning-based and re-ranked search on your own machine.** It also offers an MCP server, so an AI agent can query the same index. It runs with Node.js or Bun on Mac, Windows and Linux.',
      skip: 'Skip it if you want a graphical app, because it is a terminal tool. According to its review, hybrid search first downloads several local models, and its optional HTTP server has no authentication of its own.',
    },
    {
      slug: 'smart-connections',
      role: 'Semantic Search Inside Obsidian',
      bestFor: 'Obsidian notes',
      why: '**Smart Connections is a free Obsidian plugin that shows notes related to the one you are writing and lets you search your vault by meaning.** According to its repository, embeddings are created on your own computer by default and need no API key. The repository describes it as mobile friendly as well as desktop.',
      skip: 'Skip it if you do not use Obsidian, or if you need a standard open-source licence: it is source-available under its own Smart Plugins License, which the review notes is not OSI-approved. Chat is a separate plugin, and a Pro tier for supporters exists.',
    },
    {
      slug: 'vane',
      role: 'Self-Hosted Answer Engine With Cited Web Results',
      bestFor: 'Cited answers from the web',
      why: '**Vane, formerly Perplexica, is a free, MIT-licensed answer engine you host yourself: it searches the web through SearXNG and writes a cited answer with a model you choose.** It works with local model servers such as Ollama or with hosted providers, and you can upload PDFs and text files and ask about them. The recommended install is Docker.',
      skip: 'Skip it if you only want to search your own files, because it is built around web search, and a hosted model, if you pick one, receives the text you send it. Skip it also if you want a desktop installer: it runs as a server you start with Docker.',
    },
    {
      slug: 'onyx',
      role: 'Self-Hosted Search Across a Team’s Work Apps',
      bestFor: 'Team knowledge search',
      why: '**Onyx is a self-hosted search and chat platform that connects to many business apps, such as Slack, Google Drive and Confluence, so a team can ask questions across them.** It works with local model servers such as Ollama, vLLM and LiteLLM or with hosted providers, and you deploy it with Docker or Kubernetes. The Community Edition is MIT-licensed.',
      skip: 'Skip it if you only want to search your own laptop, because it is a server product for teams. Features for larger organizations sit in a separate proprietary Enterprise Edition, and the Runs column lists it as Hybrid.',
    },
    {
      slug: 'media-search',
      role: 'Search by Meaning on an Android Phone',
      bestFor: 'Android phones',
      why: '**Media Search is a free, Apache-2.0 Android app that finds photos, videos, audio and documents by meaning with a model that runs on the phone.** The documents it reads include PDF, Word, Excel, text and Markdown files. According to the project, it does not use the network after the one-time model download.',
      skip: 'Skip it if you use an iPhone, since the project is Android only. The project lists GitHub Releases and Obtainium as install routes rather than an app store, and the app asks for all-files access.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with what you search.** Files on one computer, notes in one app, a team’s work apps and the web are different jobs; each pick’s line says which one it is for.',
      '**Check the search type.** Keyword search finds exact words, meaning-based (vector) search finds related ideas, and hybrid search combines them; GNO and QMD document all three.',
      '**Check which file types it reads.** PDF, Office files, code, images, audio and video are not covered equally by every app, so read the review before you index a folder.',
      '**Treat the index as a copy of your files.** It sits on your disk and holds text read from them; {app:digup}, for one, says in its documentation that its index is not encrypted.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a hybrid app can send your text to a hosted model or to web search.',
      '**Check the update date and both licences.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; the app and its models can carry different licences, as with Omni.',
    ],
  },
  all: {
    title: 'All {N} Local Search Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged local search. The tag is wide: besides search for files, notes and the web it holds photo libraries, screen-history recorders and document archives, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about search quality, answer accuracy or indexing speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. The category also holds photo libraries and screen recorders; this list picks apps that search files, notes, documents or the web.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a search app as a document chat.** Search finds the right file or passage and may answer with sources; chatting with one PDF is a different job, covered in [Local AI Chat With Your Data: Apps Compared](/power-local-llm/local-ai-chat-with-data-compared).',
      '**Indexing folders you did not mean to share.** The index holds text read from your files, so leave out folders with secrets and keep a shared computer in mind.',
      '**Assuming “local” means no data goes online.** Check the Runs column and the model setting: a hosted model or web search receives the text you send it, and many apps also download models or check for updates over the internet.',
      '**Exposing a server without a login layer.** Some tools say in their documentation that an optional HTTP server has no authentication; keep it on localhost or behind a VPN.',
      '**Ignoring the model licence.** An app can be open source while its model weights are not; Omni’s code is Apache-2.0, but its model weights are for non-commercial use.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI search app?', a: 'It depends on what you search and on which system. On a Mac it is Omni, on Windows PixaFind, from a terminal GNO or QMD, in Obsidian Smart Connections, for cited web answers Vane and on Android Media Search.' },
      { q: 'What is the difference between local AI search and chatting with documents?', a: 'A search app builds an index over many files and finds the right file or passage, sometimes with an answer that cites its sources. A document chat is built around asking questions of one or a few documents you load. The [chat-with-your-data page](/power-local-llm/local-ai-chat-with-data-compared) covers chat, and the [knowledge-retrieval guide](/power-local-llm/local-llm-knowledge-retrieval-compared) covers both.' },
      { q: 'Which apps search by meaning and not only by exact words?', a: 'Omni, PixaFind, GNO, QMD, Smart Connections and Media Search describe meaning-based search over your files, and {app:digup} finds files from a description. GNO and QMD also offer plain keyword search and a hybrid of both. PixaFind lists PDF, Word, PowerPoint, Excel, EPUB, source code, emails and images, so read each review for the file types it reads.' },
      { q: 'Can I get answers with sources from my own files?', a: 'GNO answers with citations that point to your own documents, according to its repository. {app:autorag}, {app:vow-ask-your-files} and {app:compunity} are also described as answering with sources, and Vane cites its web sources. Check each review for how sources are shown before you rely on an answer.' },
      { q: 'Which apps can search the web with a local model?', a: 'Vane searches the web through SearXNG and works with local model servers such as Ollama or with hosted providers. {app:morphic} is a similar self-hosted answer engine, and {app:searxng} is the metasearch engine that front ends such as Open WebUI call. The Runs column lists all three as Hybrid, so a question can leave your computer.' },
      { q: 'Which apps work with a coding agent or MCP?', a: 'GNO and QMD offer an MCP server, Omni offers a command line, MCP and a local API, and {app:xerj} and {app:autorag} are built around MCP as well. An assistant can then search your index instead of opening files one by one. If the assistant is hosted, what it reads through the index goes to its own service.' },
      { q: 'What hardware does a local AI search app need?', a: 'Most picks state no fixed minimum, because the models they download and the size of your index decide it. Omni needs an Apple silicon Mac, Media Search runs on an Android phone, and PixaFind lists a modest memory and disk need. Hosted models or web search move part of the work off your computer.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat, vector databases, notes and search side by side.',
      '[Local AI Chat With Your Data: Apps Compared](/power-local-llm/local-ai-chat-with-data-compared): the page for chatting with a few documents.',
      '[Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): apps that let you chat with your files with no setup.',
      '[Build a Personal Knowledge Base With Local AI](/power-local-llm/local-llm-personal-knowledge-base): a stack guide for notes and documents.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local search', 'Local AI', 'Semantic search'],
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
  slug: 'best-local-ai-search-apps',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['local-search'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
