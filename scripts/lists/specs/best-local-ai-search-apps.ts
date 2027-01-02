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
  title: 'Best Local AI Search Apps: 10 Picks for Files, Notes and the Web',
  seoTitle: 'Best Local AI Search Apps for Files, Notes and the Web',
  metaDescription: 'Ten local AI search apps for files, notes and the web: GNO, Omni, PixaFind, QMD, Smart Connections, Vane and more. Platforms, price and licence.',
  twitterDescription: 'Which local AI search app should you pick? Ten apps that search your files, notes, phone or the web, with price, platforms and licence from the app records.',
  intro: 'Ten apps cover most ways to search your own files, notes and documents with local AI, or to get cited answers from the web: {app:gno}, {app:omni}, {app:pixafind}, {app:qmd}, {app:smart-connections}, {app:vane}, {app:onyx}, {app:ai-agent-vision}, {app:refto} and {app:media-search}. This list tells you which one to pick for your computer, your notes or your phone. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged local search.',
  audience: 'People who want to find things in their own files, notes and documents, or get cited answers from the web, with an app that runs on their own computer, phone or server',
  readTime: '8 min read',
  primaryTerm: 'local ai search apps',
  targetKeywords: ['local ai search', 'local ai search app', 'ai file search', 'semantic file search', 'self-hosted ai search engine', 'open source ai search engine', 'local ai document search'],
  leadAnswerBlock: '**Pick by what you search and where: Omni on a Mac, PixaFind on Windows, GNO or QMD in a terminal, Smart Connections in Obsidian, Vane for cited web answers and Media Search on Android.** GNO, QMD, Vane and Media Search are open source; PixaFind is closed source.',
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
    one: 'Ten local AI search apps are picked by what you search and where they run, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI search app builds an index of your files, notes or sources and finds things by meaning as well as by exact words, sometimes with an answer that names its sources. “Local” means the app and its index run on your own computer, phone or server and can use a model you host. Some also use hosted models or web search, so check the Runs column.',
    items: [
      'Files by meaning: {app:omni} on a Mac, {app:pixafind} on Windows, Mac or Linux, {app:media-search} on Android.',
      'From a terminal: {app:gno} for notes, code and documents with cited answers, {app:qmd} for Markdown notes and coding agents.',
      'Inside Obsidian: {app:smart-connections}. Cited web answers from your own server: {app:vane}.',
      'A team that searches Slack, Drive and similar work apps: {app:onyx}.',
      'Saved images, PDFs and web pages in one library, on Mac or Windows (beta): {app:refto}.',
      "Searching video files for objects and actions on Windows with an NVIDIA card: {app:ai-agent-vision}.",
      'Chatting with a few documents is a different job; the chat-with-your-data page covers it.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by what you want to search first, then by the system you use.** Each line names the app to try first.',
    items: [
      '**Files and documents on a Mac:** {app:omni}. **On Windows, Mac or Linux with a normal installer:** {app:pixafind}; {app:digup} is a free, MIT-licensed alternative that its [site](https://digup.arahim.dev/) lists for Mac, Windows and Linux, with Windows and Linux in beta.',
      '**Notes, code, PDFs and Office files from a terminal:** {app:gno}. **Markdown notes and a coding agent:** {app:qmd}; {app:xerj} is a single-binary search engine for code and logs with MCP support, per its [site](https://xerj.org/).',
      '**An Obsidian vault:** {app:smart-connections}.',
      '**Cited answers from the web, hosted by you:** {app:vane}; {app:morphic} is another AI search engine with cited answers that you can host yourself, and {app:searxng} is a metasearch engine you can host that Vane and Morphic can use for web search.',
      '**Files, mail and chats through one search agent:** {app:autorag}; its [site](https://dazziapp.com/) says your query and the retrieved excerpts go to the model provider you choose, which can be a local Ollama endpoint.',
      '**A team’s work apps such as Slack and Drive:** {app:onyx}. **An Android phone:** {app:media-search}.',
      '**Saved images, PDFs and web pages in one library:** {app:refto}, a paid app for Mac and, in beta, Windows.',
      "**Finding a moment inside video files, on Windows with an NVIDIA card:** {app:ai-agent-vision}.",
      '**Chatting with a few documents, not searching a whole library:** see [Local AI Chat With Your Data: Apps Compared](/power-local-llm/local-ai-chat-with-data-compared). **Searching your screen history:** {app:screenpipe} and {app:screenmind} keep a searchable history of your screen, which is a different job.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-search-apps-for-mac), [Windows](/power-local-llm/best-local-ai-search-apps-for-windows) and [open-source apps](/power-local-llm/best-local-ai-search-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'gno',
      role: 'Search and Cited Answers Over Notes, Code and Documents',
      bestFor: 'Notes, code and documents from a terminal',
      why: '**GNO is a free, MIT-licensed local search engine for notes, code, PDFs and Office files, with keyword, meaning-based and combined search and answers that cite your own documents.** Its [README](https://github.com/gmickel/gno) lists a command line, a web UI and an MCP server, says GNO supports macOS, Linux and Windows, and describes offloading inference to a GPU server on your network.',
      skip: 'Skip it if you want a double-click installer: the README installs it with the Bun runtime, and its [Windows page](https://github.com/gmickel/gno/blob/main/docs/WINDOWS.md) describes a desktop beta zip and calls an installer follow-up work. The README says models download on first use and describes an optional hosted publishing service at [gno.sh](https://gno.sh/).',
    },
    {
      slug: 'omni',
      role: 'Search by Meaning Across Your Mac',
      bestFor: 'Mixed files on a Mac',
      why: '**Omni is a free Mac app that finds documents, code, PDFs, photos, recordings and videos by what they mean, with models that run on your Mac.** Its [page](https://hanxiao.io/omni) says results point to the place in the file, such as a page, line or slide, and that the same index is open to a command line, MCP and a local API for assistants. It needs a Mac with Apple silicon.',
      skip: 'Skip it if you use Windows, Linux or a Mac without Apple silicon, or if you plan to use it for paid work: its page says the code is Apache-2.0 but the model weights are CC BY-NC 4.0, which covers non-commercial use. The page also lists the network uses: model downloads, a daily update check and direct encrypted links between your Macs.',
    },
    {
      slug: 'pixafind',
      role: 'Installer App for Windows, Mac and Linux',
      bestFor: 'Documents and photos on Windows',
      why: '**PixaFind is a desktop app for Windows, Mac and Linux that finds documents, photos and code by meaning, and its [page](https://pixafind.com/) says the AI models run on your hardware.** The page lists PDF, Word, PowerPoint, Excel, EPUB, source code, emails and images, and it installs like any desktop app. The free tier limits folders and files and, the page says, needs no account; paid plans lift the limits.',
      skip: 'Skip it if you want open-source software: the page says the desktop app is closed source. It also says anonymous usage counts, crash reports and masked screen recordings of the app can be switched off in Settings, that the optional Pro feature of asking with a cloud model sends your question, file names and matching passages to the AI company you choose, and that the Mac app is not yet notarized by Apple.',
    },
    {
      slug: 'qmd',
      role: 'Command-Line Search for Markdown Notes and Agents',
      bestFor: 'Markdown notes and coding agents',
      why: '**QMD is a free, MIT-licensed command-line search engine for Markdown notes, transcripts and documentation, with keyword, meaning-based and re-ranked search on your own machine.** Its [README](https://github.com/tobi/qmd) also describes an MCP server, so an AI agent can query the same index, and it needs Node.js or Bun.',
      skip: 'Skip it if you want a graphical app, because it is a terminal tool. The README says its models download on first use and that the endpoints of its optional HTTP server are unauthenticated, so put your own authentication in front of any server that others can reach.',
    },
    {
      slug: 'smart-connections',
      role: 'Semantic Search Inside Obsidian',
      bestFor: 'Obsidian notes',
      why: '**Smart Connections is an Obsidian plugin with a free core that shows notes related to the one you are writing and lets you search your vault by meaning.** Its [README](https://github.com/brianpetro/obsidian-smart-connections) says embeddings are created locally by default with no API key, and that it works on mobile devices.',
      skip: 'Skip it if you do not use Obsidian, or if you need a standard open-source licence: the README calls it source available under the Smart Plugins License. Chat is a separate plugin, and the README describes Pro plugins for project supporters.',
    },
    {
      slug: 'vane',
      role: 'Self-Hosted Answer Engine With Cited Web Results',
      bestFor: 'Cited answers from the web',
      why: '**Vane is a free, MIT-licensed answer engine you host yourself: it searches the web through SearXNG and writes a cited answer with a model you choose.** Its [README](https://github.com/ItzCrazyKns/Vane) lists local models through Ollama and cloud providers such as OpenAI, Anthropic Claude, Google Gemini and Groq, document upload for PDFs and text files, and Docker as the recommended install. The project’s [rename commit](https://github.com/ItzCrazyKns/Vane/commit/39c0f19) shows that Vane was called Perplexica before.',
      skip: 'Skip it if you only want to search your own files, because it is built around web search, and a hosted model, if you pick one, receives the text you send it. Skip it also if you want a desktop installer: it runs as a server, and the README recommends starting it with Docker.',
    },
    {
      slug: 'onyx',
      role: 'Self-Hosted Search Across a Team’s Work Apps',
      bestFor: 'Team knowledge search',
      why: '**Onyx is a self-hosted search and chat platform that connects to many business apps, such as Slack, Google Drive and Confluence, so a team can ask questions across them.** Its [connector documentation](https://docs.onyx.app/admin/connectors/overview) lists all three, and its [README](https://github.com/onyx-dot-app/onyx) lists self-hosted models such as Ollama, LiteLLM and vLLM as well as hosted providers, deployment with Docker, Kubernetes or Helm, and a Community Edition under the MIT license.',
      skip: 'Skip it if you only want to search your own laptop, because it is a server product for teams. The [LICENSE](https://github.com/onyx-dot-app/onyx/blob/main/LICENSE) puts content in its ee directories under a separate Onyx Enterprise License, and the Runs column lists Onyx as Hybrid.',
    },
    {
      slug: 'media-search',
      role: 'Search by Meaning on an Android Phone',
      bestFor: 'Android phones',
      why: '**Media Search is a free, Apache-2.0 Android app that finds photos, videos, audio and documents by meaning with a model that runs on the phone.** Its [README](https://github.com/sohamw03/media-search) lists PDF, Word, Excel, text and Markdown files among the documents, and says the app does not use the network after a one-time model download.',
      skip: 'Skip it if you use an iPhone, since the README lists only Android. It offers GitHub Releases and Obtainium as install routes and mentions no app store, and the app asks for all-files access.',
    },
    {
      slug: 'refto',
      role: 'One Library for Saved Media, PDFs and Web Pages',
      bestFor: 'Saved references on Mac or Windows',
      why: '**Refto is a paid, closed-source app that keeps images, videos, audio, PDFs, documents and web pages in one library and finds them by what they show and say.** The [download page](https://refto.one/app/download) lists macOS 15 or later on Apple silicon and, as a beta, Windows 10 (2004 or later) or 11, 64-bit. According to the [maker’s site](https://refto.one), the AI runs on your computer by default and the library stays there. Its [documentation](https://refto.one/app/docs/for-agents) describes a built-in local MCP server that is off by default. The [pricing page](https://refto.one/app/pricing) lists a 15-day free trial on each computer, then a one-time purchase with updates included.',
      skip: 'Skip it if you want a free or open-source app, Linux or an Intel Mac: the Windows version is a beta, without speech-to-text yet and without some Mac features. The maker says the Windows installer is not code-signed yet, so Windows may warn you, and the download needs a free account. Its [privacy policy](https://refto.one/privacy) describes an optional Cloud AI (beta) that is off until you turn it on and then sends scaled-down copies of the items you choose to a cloud service. Read the privacy policy before you index sensitive files.',
    },
    {
      slug: 'ai-agent-vision',
      role: "Search Inside Video Files on an NVIDIA PC",
      bestFor: "Finding objects and actions in your own footage",
      why: "**AI Agent Vision is a Windows app that searches video files by description, reference image or a sequence of actions with a vision model on your PC.** [Its page](https://oxsionsoft.com/ai-agent-vision.html) lists Windows 10 or 11, 64-bit, and an NVIDIA RTX 20 to 50 series card with at least 6 GB of video memory. The free edition searches one video of up to 5 minutes at a time; Pro adds folders and reports.",
      skip: "Skip it if you search documents or have no suitable NVIDIA card: it reads video only and does not recognise speech. It is closed source, the Pro price showed as unavailable on 2 January 2027, and the [user guide](https://oxsionsoft.com/ai-agent-vision-docs.html) says licence checks need an internet connection.",
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with what you search.** Files on one computer, notes in one app, a team’s work apps and the web are different jobs; each pick’s line says which one it is for.',
      '**Check the search type.** Keyword search finds exact words, meaning-based (vector) search finds related ideas, and hybrid search combines them; GNO and QMD document all three.',
      '**Check which file types it reads.** PDF, Office files, code, images, audio and video are not covered equally by every app, so read the review before you index a folder.',
      '**Treat the index as a copy of your files.** It sits on your disk and holds text read from them; {app:digup}, for one, says in its [privacy documentation](https://digup.arahim.dev/docs/privacy/) that it does not encrypt the index itself.',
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
      '**Exposing a server without a login layer.** QMD’s [README](https://github.com/tobi/qmd) says the endpoints of its optional HTTP server are unauthenticated; keep any such server on localhost or put your own authentication in front of it.',
      '**Ignoring the model licence.** An app can be open source while its model weights are not; Omni’s [page](https://hanxiao.io/omni) says its code is Apache-2.0 and its model weights are CC BY-NC 4.0, for non-commercial use.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI search app?', a: 'It depends on what you search and on which system. On a Mac it is Omni, on Windows PixaFind, from a terminal GNO or QMD, in Obsidian Smart Connections, for cited web answers Vane and on Android Media Search.' },
      { q: 'What is the difference between local AI search and chatting with documents?', a: 'A search app builds an index over many files and finds the right file or passage, sometimes with an answer that cites its sources. A document chat is built around asking questions of one or a few documents you load. The [chat-with-your-data page](/power-local-llm/local-ai-chat-with-data-compared) covers chat, and the [knowledge-retrieval guide](/power-local-llm/local-llm-knowledge-retrieval-compared) covers both.' },
      { q: 'Which apps search by meaning and not only by exact words?', a: 'Omni, PixaFind, GNO, QMD, Smart Connections and Media Search describe meaning-based search over your files, and {app:digup} finds files from a description. GNO and QMD also offer plain keyword search and a hybrid of both. PixaFind lists PDF, Word, PowerPoint, Excel, EPUB, source code, emails and images, so read each review for the file types it reads. Refto says it finds saved files and web pages by what they show and say.' },
      { q: 'Can I get answers with sources from my own files?', a: 'GNO’s [README](https://github.com/gmickel/gno) lists answers with citations from your own documents. {app:autorag}, {app:vow-ask-your-files} and {app:compunity} say on their own sites that answers show their sources ([Dazzi](https://dazziapp.com/), [Vow](https://vowapps.com/ask-your-files), [Compunity](https://compunity.ai/)), and Vane’s [README](https://github.com/ItzCrazyKns/Vane) describes cited sources for web answers. Check each review for how sources are shown before you rely on an answer.' },
      { q: 'Which apps can search the web with a local model?', a: 'Vane’s [README](https://github.com/ItzCrazyKns/Vane) says its web search is powered by SearXNG and lists local models through Ollama as well as cloud providers. {app:morphic}’s [README](https://github.com/miurla/morphic) lists SearXNG among its search providers and Ollama among its model providers, and {app:searxng} is a metasearch engine you can host yourself. The Runs column lists all three as Hybrid, so a question can leave your computer.' },
      { q: 'Which apps work with a coding agent or MCP?', a: 'GNO and QMD offer an MCP server, Omni offers a command line, MCP and a local API, and {app:xerj} and {app:autorag} mention MCP as well. An assistant can then search your index instead of opening files one by one. If the assistant is hosted, what it reads through the index goes to its own service. Refto’s documentation describes a built-in local MCP server that is off by default.' },
      { q: 'What hardware does a local AI search app need?', a: 'Requirements differ: Omni needs a Mac with Apple silicon, Media Search runs on an Android phone, and PixaFind’s [page](https://pixafind.com/) lists a memory and disk requirement and says a GPU is not required. The models an app downloads and the size of your index also matter, so check the maker’s page before you index a large library. Hosted models or web search move part of the work off your computer.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'Maker pages used for the picks: [GNO](https://github.com/gmickel/gno), [Omni](https://hanxiao.io/omni), [PixaFind](https://pixafind.com/), [QMD](https://github.com/tobi/qmd), [Smart Connections](https://github.com/brianpetro/obsidian-smart-connections), [Vane](https://github.com/ItzCrazyKns/Vane), [Onyx](https://github.com/onyx-dot-app/onyx) and [Media Search](https://github.com/sohamw03/media-search). Also used: [Refto](https://refto.one) and its [download page](https://refto.one/app/download).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat, vector databases, notes and search side by side.',
      '[Local AI Chat With Your Data: Apps Compared](/power-local-llm/local-ai-chat-with-data-compared): the page for chatting with a few documents.',
      '[Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): local AI apps with built-in document chat: AnythingLLM, LM Studio and Jan compared.',
      '[Build a Personal Knowledge Base With Local AI](/power-local-llm/local-llm-personal-knowledge-base): a stack guide for notes and documents.',
      '[Local AI Search Apps Compared: Kinds, Platforms and Licences](/power-local-llm/local-ai-search-apps-compared): the topic guide that compares the kinds, platforms and licences of local AI search apps side by side.',
      '[Best Local AI Search Apps for Mac](/power-local-llm/best-local-ai-search-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Search Apps for Windows](/power-local-llm/best-local-ai-search-apps-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Local AI Search Apps](/power-local-llm/best-local-ai-search-apps-open-source): a separate list for open-source apps with its own picks.',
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
