import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-search-apps-open-source/de'
import { copy as fr } from './best-local-ai-search-apps-open-source/fr'
import { copy as ja } from './best-local-ai-search-apps-open-source/ja'
import { copy as zh } from './best-local-ai-search-apps-open-source/zh'
import { copy as es } from './best-local-ai-search-apps-open-source/es'
import { copy as pt } from './best-local-ai-search-apps-open-source/pt'
import { copy as ar } from './best-local-ai-search-apps-open-source/ar'
import { copy as ko } from './best-local-ai-search-apps-open-source/ko'

// Sub-list of best-local-ai-search-apps (wave 3): "which open-source local AI search app should I pick, and under which licence?"
// Pattern of the other "-open-source" lists: picks run from the most permissive licence (MIT) to copyleft (GPL-3.0); each licence checked on the maker's own repository or licence file on 2026-12-26.
// Open source here = free + a plain standard licence label (the roundup filter). A licence label can cover only part of an app (AutoRAG engine, Omni code), which the text says.
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Search Apps: 8 Picks by Licence, From MIT to GPL',
  seoTitle: 'Best Open-Source Local AI Search Apps: 8 Picks by Licence',
  metaDescription: 'Eight open-source local AI search apps sorted by licence: DigUp, GNO, QMD, Vane, XERJ, Media Search and more, with install route and licence notes.',
  twitterDescription: 'Which open-source local AI search app should you pick? Eight apps that find files, documents and web answers, sorted by licence from MIT to GPL-3.0, with install route and facts from the app records.',
  intro: 'Eight apps cover the open-source licences you meet in local AI search, from the most permissive to copyleft: {app:digup}, {app:gno}, {app:qmd}, {app:vane}, {app:xerj}, {app:media-search}, {app:rag-assistant-for-zotero} and {app:paperless-ngx}. This list is about the licence and the code you can read, not about search quality; for the same job by system see the [list for Mac](/power-local-llm/best-local-ai-search-apps-for-mac), the [list for Windows](/power-local-llm/best-local-ai-search-apps-for-windows) and the [list for every system](/power-local-llm/best-local-ai-search-apps). The licence of an app and the licence of the models it downloads are two separate things, so each pick says what the maker states. Price, platforms, licence label and last update come from each app’s directory record, and the table at the end lists all {N} free apps with an open-source licence in the local search category.',
  audience: 'People who want a local AI search app whose code they can read and whose licence they can check',
  readTime: '8 min read',
  primaryTerm: 'open source local ai search apps',
  targetKeywords: ['open source local ai search', 'open source semantic search app', 'self-hosted ai file search', 'open source ai desktop search', 'free open source ai document search', 'open source local search engine for files', 'open source rag search app', 'mit licensed local search app'],
  leadAnswerBlock: '**Pick by licence first: DigUp, GNO, QMD and Vane use MIT, XERJ and Media Search use Apache-2.0, and RAG Assistant for Zotero and Paperless-ngx use GPL-3.0. All eight are free, and the models an app downloads carry their own licences.**',
  quickAnswer: {
    question: 'What are the best open-source local AI search apps?',
    answer: 'There is no single best one, because it depends on the licence and on what you search. DigUp, GNO, QMD and Vane use MIT, XERJ and Media Search use Apache-2.0, and RAG Assistant for Zotero and Paperless-ngx use GPL-3.0. This list compares licences, install routes and platforms, not search quality.',
    bullets: [
      'MIT, the most permissive family: DigUp (desktop app with a global shortcut), GNO and QMD (terminal search for notes, code and documents) and Vane (self-hosted AI answering engine).',
      'Apache-2.0: XERJ (single-binary search engine and MCP server) and Media Search (an Android app that searches on the phone).',
      'GPL-3.0, a copyleft licence: RAG Assistant for Zotero (the PDFs in a Zotero library) and Paperless-ngx (a self-hosted document archive with opt-in AI features).',
      'Open source covers the code, not the models: Omni’s code is Apache 2.0 while its model weights are non-commercial, and AutoRAG’s engine is Apache-2.0 while its Dazzi desktop app states no licence.',
      'Readable but not open source: StratoSort is source-available under the PolyForm Noncommercial licence.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight open-source local AI search apps are sorted by licence, from MIT to GPL-3.0, with price, platforms and licence label read from each app’s directory record and each licence confirmed on the maker’s repository.',
    plain: 'An open-source licence lets you read the code and, under the licence terms, use and change it; it does not promise security, support or that nothing goes online. “Local” means the app runs on your own device or server and can use a model that runs there. Models an app downloads carry their own licences, so check both.',
    items: [
      'MIT: {app:digup} for a desktop app, {app:gno} and {app:qmd} for the terminal, {app:vane} for web answers from local or cloud models.',
      'Apache-2.0: {app:xerj} as a single binary and MCP server, {app:media-search} for an Android phone.',
      'GPL-3.0: {app:rag-assistant-for-zotero} for a Zotero library, {app:paperless-ngx} for a self-hosted document archive.',
      'A licence label can cover only part of an app: AutoRAG’s engine and Omni’s code are open, but not the Dazzi desktop app or Omni’s model weights.',
      'Open source is not a promise of safety, support or offline use; check the Runs column and the last update date.',
    ],
  },
  which: {
    title: 'Which App for Which Licence',
    text: '**Choose the licence family first, then check the install route and what each app downloads.** Each line names the apps to look at first.',
    items: [
      '**MIT, the most permissive family:** {app:digup} for a desktop app with a global shortcut, {app:gno} and {app:qmd} for notes, code and documents in a terminal, and {app:vane} for a self-hosted answering engine that searches the web.',
      '**Apache-2.0:** {app:xerj}, a single-binary search engine and MCP server, and {app:media-search}, an Android app that searches photos, videos, audio and documents on the phone.',
      '**GPL-3.0, a copyleft licence:** {app:rag-assistant-for-zotero} for the PDFs in a Zotero library and {app:paperless-ngx} for a self-hosted archive of scanned paperwork.',
      '**Readable, but not a clean open-source pick:** {app:omni} (code under Apache 2.0, model weights CC BY-NC 4.0), {app:autorag} (Apache-2.0 engine, no licence stated for the Dazzi desktop app) and {app:stratosort} (source-available under the PolyForm Noncommercial licence).',
      '**Another angle:** the [Mac list](/power-local-llm/best-local-ai-search-apps-for-mac), the [Windows list](/power-local-llm/best-local-ai-search-apps-for-windows) and the [list for every system](/power-local-llm/best-local-ai-search-apps).',
    ],
  },
  picks: [
    {
      slug: 'digup',
      role: 'Desktop App With a Global Shortcut (MIT)',
      bestFor: 'Photos, PDFs and recordings from a description',
      why: '**DigUp is a free app under the MIT licence that finds photos, PDFs, recordings and videos from a description, opened with a global shortcut from any app.** Its [repository](https://github.com/ARahim3/DigUp) carries the MIT licence file, and [its site](https://digup.arahim.dev/) says it installs from a DMG on an Apple silicon Mac with macOS 14 or later, or from an .exe setup on 64-bit Windows 10 or 11, where it is a beta, and that it downloads one model once.',
      skip: 'Skip it if you need text inside screenshots, old .doc files, RAW photos or SVG pictures on Windows: the site says they are not supported there yet. It also says DigUp goes online to download the model and for a daily update check that you can turn off in Settings.',
    },
    {
      slug: 'gno',
      role: 'Terminal Search for Notes, Code and Documents (MIT)',
      bestFor: 'Terminal users with notes and code',
      why: '**GNO is a free search engine under the MIT licence for notes, code, PDFs and Office files, with keyword, meaning-based and combined search and answers that cite your documents.** Its [repository](https://github.com/gmickel/gno) carries the MIT licence file, and the README says it installs with the Bun runtime and can register an MCP server for Claude Desktop, Cursor and Zed.',
      skip: 'Skip it if you want a graphical installer: it is a terminal tool, and its [Windows guide](https://github.com/gmickel/gno/blob/main/docs/WINDOWS.md) targets x64 only and treats an MSI as follow-up work. The README says models download on first use.',
    },
    {
      slug: 'qmd',
      role: 'Markdown Notes and Agents From the Command Line (MIT)',
      bestFor: 'Markdown notes and coding agents',
      why: '**QMD is a free command-line search engine under the MIT licence for Markdown notes, transcripts and documentation, with keyword, meaning-based and re-ranked search.** Its [repository](https://github.com/tobi/qmd) carries the MIT licence file, and the README installs it with npm or Bun and describes an MCP server for agents.',
      skip: 'Skip it if you want a graphical app or need Windows: it is a terminal tool, and the README does not state Windows support. The README says three models download on first use and that the endpoints of its optional HTTP server are unauthenticated, so keep that server on localhost or put your own authentication in front of it.',
    },
    {
      slug: 'vane',
      role: 'Self-Hosted AI Answering Engine (MIT)',
      bestFor: 'Web answers from local or cloud models',
      why: '**Vane, formerly Perplexica, is a free self-hosted AI answering engine under the MIT licence that answers questions by searching the web through SearXNG.** Its [README](https://github.com/ItzCrazyKns/Vane) calls it a privacy-focused answering engine that runs on your own hardware, installs with a Docker command that bundles SearXNG or with npm, and uses local models through Ollama or connects to cloud providers such as OpenAI, Anthropic Claude and Google Gemini.',
      skip: 'Skip it if you want to search the files on your computer: the README describes uploading documents to ask questions about them, not indexing a folder. It says it accesses multiple search engines while keeping your identity private and does not state exactly what data leaves your machine, so check what you connect.',
    },
    {
      slug: 'xerj',
      role: 'Single Binary and MCP Server (Apache-2.0)',
      bestFor: 'Code, documents and logs from a terminal',
      why: '**XERJ is a free single-binary search engine and MCP server under the Apache-2.0 licence for code, documents and logs.** Its [repository](https://github.com/xerj-org/xerj/blob/main/LICENSE) carries the Apache-2.0 licence file, and its [install page](https://xerj.org/docs/install) lists Linux, macOS on Apple silicon or Intel, and Windows 10 or later, installs with a one-line script that checks the download’s SHA-256 and stops if it cannot, and the documentation says the server binds to loopback by default.',
      skip: 'Skip it if you want a graphical app or a release without an rc label: it is a command-line tool, and the install page names v1.0.0-rc.107 as its latest release. The install command downloads and runs a script, so read it first; the optional model bundle is a separate download and off by default.',
    },
    {
      slug: 'media-search',
      role: 'On-Device Search for an Android Phone (Apache-2.0)',
      bestFor: 'Photos, audio and documents on a phone',
      why: '**Media Search is a free Android app under the Apache-2.0 licence that finds photos, videos, audio and documents by meaning, using a model on the phone.** Its [repository](https://github.com/sohamw03/media-search) carries the Apache-2.0 licence file, and the README says it needs Android 12 or newer on a 64-bit ARM phone, installs from an APK on GitHub Releases or through Obtainium, and downloads one embedding model of about 462 MiB from Hugging Face, after which it never uses the network.',
      skip: 'Skip it if you want a Mac, Windows or iPhone app, or a store listing: the README describes only the APK route and mentions no Google Play or F-Droid listing. It says PDFs are indexed up to their first 10 pages, password-protected PDFs are skipped and the audio track of a video is ignored.',
    },
    {
      slug: 'rag-assistant-for-zotero',
      role: 'Search the PDFs in a Zotero Library (GPL-3.0)',
      bestFor: 'Zotero users with many PDFs',
      why: '**RAG Assistant for Zotero is a free desktop app under the GPL, version 3 or later, that searches the PDFs in your Zotero library by meaning and by keyword.** Its [README](https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero) states the licence, adds that releases up to v0.5.1 were Apache-2.0, and says the app can run entirely on your computer with no model or a local one such as Ollama or LM Studio, with a cloud provider as an option you set up with your own key.',
      skip: 'Skip it if you do not use Zotero: Zotero desktop must be installed and synced, because the app reads the local zotero.sqlite file. The README says to close Zotero while it indexes, that the Windows app is not notarised and may trigger a safety warning, and it does not list what a cloud provider receives.',
    },
    {
      slug: 'paperless-ngx',
      role: 'Self-Hosted Document Archive With Opt-In AI (GPL-3.0)',
      bestFor: 'Scanned paperwork on your own server',
      why: '**Paperless-ngx is a free, self-hosted document archive under the GPL-3.0 that runs OCR on your scans and makes their text searchable, with AI features that are off by default.** Its [repository](https://github.com/paperless-ngx/paperless-ngx/blob/dev/LICENSE) carries the GPL-3.0 licence file, and its [documentation](https://docs.paperless-ngx.com/) calls it a community-supported open-source document management system, lists search with auto-completion, highlighting and results sorted by relevance, and says AI suggestions and chat are opt-in and can use a local model with Ollama or any OpenAI-compatible API.',
      skip: 'Skip it if you want a desktop app for one PC: it is a server you run yourself, its [setup page](https://docs.paperless-ngx.com/setup/) recommends an installation script with Docker Compose as the manual route, and it does not mention Windows. The documentation says remote OCR through Azure is opt-in and sends your documents to Azure.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose by Licence',
    items: [
      '**Start with what you do with the app.** Using it on your own PC is a different case from building it into a product or passing it on, and the licence questions differ.',
      '**Know the licence family.** MIT and Apache-2.0 are permissive, and GPL-3.0 is a copyleft licence whose text adds conditions when you distribute the code. Read the licence text, linked in the sources, and ask a lawyer when money or a product is involved; this page is general information, not legal advice.',
      '**Read two licences, not one.** The app licence covers the code, and a downloaded model has its own: Omni’s page says the code is Apache 2.0 and the model weights are CC BY-NC 4.0, and AutoRAG’s repository states no licence for its Dazzi desktop app.',
      '**Match the install route to your skills.** GNO, QMD and XERJ are installed and used from a terminal, DigUp and RAG Assistant for Zotero are desktop apps, Media Search is an APK for Android, and Vane and Paperless-ngx are servers you run yourself.',
      '**Check platforms.** Media Search is Android only, Paperless-ngx is a server whose setup page does not mention Windows, and QMD’s README does not state Windows support, while DigUp, GNO and XERJ describe Windows builds or guides.',
      '**Do not read open source as a promise.** Published code can be inspected, but it does not guarantee security, support or that nothing goes online; check the Runs column and the last update date.',
    ],
  },
  all: {
    title: 'All {N} Free Open-Source Local Search Apps in the Directory',
    text: 'This table lists every free app with a PromptQuorum review that is tagged local search and whose record shows a standard open-source licence label. Freemium apps and source-available licences are not in it. Photo-library managers and apps whose main job is something else, such as file sorting alone or screen-time tracking, are left out; the photo libraries have their own list. Screen-history recorders and web answer engines carry the tag and stay in the table, but they search something other than your files, so read their reviews first. A licence label can cover only part of an app: AutoRAG’s label belongs to its engine and Omni’s to its code. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence label, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'Each pick’s licence is confirmed on the maker’s own repository or licence file, linked in the pick, and the picks run from the most permissive licence to copyleft. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about search quality, answer accuracy or indexing speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. Licence summaries are general information, not legal advice.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming open source means the models are free for any use.** The app licence and the model licence are separate: [Omni’s page](https://hanxiao.io/omni) says its code is Apache 2.0 but its model weights are CC BY-NC 4.0, which covers non-commercial use.',
      '**Reading the licence label and stopping there.** [AutoRAG’s repository](https://github.com/Marker-Inc-Korea/AutoRAG) carries Apache-2.0 for the engine and states no licence for the Dazzi desktop app, and the [README of RAG Assistant for Zotero](https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero) says releases up to v0.5.1 were Apache-2.0 and later ones are GPLv3.',
      '**Ignoring copyleft conditions when you build something to share.** GPL-3.0 adds conditions to distribution; read the licence text and ask a lawyer before you ship a product. This page is general information, not legal advice.',
      '**Reading open source as safe or supported.** Public code can be inspected, but it is no guarantee of security, support or that nothing is sent online: [QMD’s README](https://github.com/tobi/qmd) says the endpoints of its optional HTTP server are unauthenticated, and [XERJ’s install page](https://xerj.org/docs/install) gives a command that downloads and runs a script, so read it first.',
      '**Treating “source-available” or “free” as open source.** [StratoSort’s site](https://stratosort.com) lists the PolyForm Noncommercial licence, which is not an open-source licence, so it is not a pick on this list.',
      '**Assuming “local” means no network use at all.** DigUp downloads a model and checks for updates daily, QMD downloads three models on first use, Vane’s web search reaches search engines, and the Paperless-ngx documentation says its opt-in remote OCR sends documents to Azure; check the settings before you rely on offline use.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the best open-source local AI search apps?', a: 'There is no single best one, because it depends on the licence and on what you search. DigUp, GNO, QMD and Vane use MIT, XERJ and Media Search use Apache-2.0, and RAG Assistant for Zotero and Paperless-ngx use GPL-3.0. This list compares licences, install routes and platforms, not search quality.' },
      { q: 'What does open source mean in this list?', a: 'The table lists free apps whose directory record shows a standard open-source licence label, and each pick’s licence was confirmed on the maker’s own repository. Freemium apps and source-available licences are left out, and a label can cover only part of an app, as with AutoRAG’s engine and Omni’s code.' },
      { q: 'Is open source the same as private or safe?', a: 'No. Published code lets you read what an app does, but it does not guarantee security, support or that nothing goes online. Check the Runs column, the settings that connect an app to a cloud model, and the last update date.' },
      { q: 'What is the difference between MIT, Apache-2.0 and GPL-3.0?', a: 'The [MIT](https://opensource.org/license/mit) and [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) licences are permissive, and the [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) is a copyleft licence that adds conditions when you distribute the code. Read the texts, because this is a summary and not legal advice.' },
      { q: 'Which of these apps run on my system?', a: 'DigUp lists a Mac with Apple silicon and Windows, XERJ lists Linux, macOS and Windows, GNO lists macOS and Windows (x64 only), and RAG Assistant for Zotero lists Windows through an installer or winget. Media Search is Android only, and Vane and Paperless-ngx are servers you run yourself. QMD’s README does not state Windows support, so check each maker’s page.' },
      { q: 'Do these apps work without an internet connection?', a: 'They are built to search on your own device or server, but the details differ. DigUp and Media Search download a model once, GNO and QMD download models on first use, Media Search says it never uses the network afterwards, Vane’s web search reaches search engines, and Paperless-ngx keeps its AI features and remote OCR off until you turn them on.' },
      { q: 'Can I use these apps at work or in a product?', a: 'It depends on the licence of the app and of the models it uses. Permissive licences such as MIT and Apache-2.0 place few conditions on use, the GPL-3.0 adds conditions when you distribute, and a model such as Omni’s can be non-commercial. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s repository licence file, README or documentation, linked from its pick and from its PromptQuorum review.',
      '[Open Source Initiative: licences](https://opensource.org/licenses): the standard texts behind the licence names on this page.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat, vector databases, notes and search side by side.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps): the parent list with picks for every system, including the web and phones.',
      '[Best Local AI Search Apps for Mac](/power-local-llm/best-local-ai-search-apps-for-mac) and [for Windows](/power-local-llm/best-local-ai-search-apps-for-windows): the sibling lists for each system.',
      '[Best Free Open-Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): the neighbour list for open-source apps across every category.',
      '[Best Local RAG Tools](/local-llms/best-local-rag-tools) and [Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): the neighbours for building your own retrieval setup.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour lists for notes and for reading text from scans.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local search', 'Open source', 'Semantic search'],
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
  slug: 'best-local-ai-search-apps-open-source',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-search-apps',
  roundup: { cats: ['local-search'], openSource: true, exclude: ['ai-file-sorter', 'backglance', 'facet', 'home-gallery', 'immich', 'librephotos', 'meme-search', 'photonix', 'photoview', 'pictopy', 'pixlstash', 'trailsnap'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
