import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-search-apps-for-mac/de'
import { copy as fr } from './best-local-ai-search-apps-for-mac/fr'
import { copy as ja } from './best-local-ai-search-apps-for-mac/ja'
import { copy as zh } from './best-local-ai-search-apps-for-mac/zh'
import { copy as es } from './best-local-ai-search-apps-for-mac/es'
import { copy as pt } from './best-local-ai-search-apps-for-mac/pt'
import { copy as ar } from './best-local-ai-search-apps-for-mac/ar'
import { copy as ko } from './best-local-ai-search-apps-for-mac/ko'

// Sub-list of best-local-ai-search-apps (wave 3): "which local AI search app should I pick on a Mac?"
// Search = finding files, notes, mail and saved references by meaning on the Mac. Chatting with a few documents is a different job (best-local-chat-with-documents-apps-for-mac).
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route (DMG, Homebrew, Mac App Store, npm/Bun); each checked on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Search Apps for Mac: 8 Picks for Finding Files, Notes and Mail on a Mac',
  seoTitle: 'Best Local AI Search Apps for Mac: 8 Picks to Try',
  metaDescription: 'Eight local AI search apps for Mac that find files, notes and mail by meaning: Omni, DigUp, PixaFind, Refto and more. Chip, macOS, price and licence.',
  twitterDescription: 'Which local AI search app should you pick on a Mac? Eight apps that find files, saved references and Apple mail data by meaning, by chip, macOS version and install route, with facts from the app records.',
  intro: 'Eight apps cover the main ways to search your own files on a Mac with local AI: {app:omni}, {app:digup}, {app:pixafind}, {app:refto}, {app:autorag}, {app:localmcp}, {app:gno} and {app:qmd}. This list is for finding things on a Mac, from files to saved references and Apple’s own Mail, Calendar and Notes; for the same job on other systems see the [list for every system](/power-local-llm/best-local-ai-search-apps), and to ask questions of a few documents see the [Mac list for chatting with documents](/power-local-llm/best-local-chat-with-documents-apps-for-mac). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged local search.',
  audience: 'Mac users who want to find files, notes, saved references or Apple mail data by meaning with an app that runs on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'local ai search apps for mac',
  targetKeywords: ['ai file search mac', 'local ai search mac', 'semantic search mac', 'spotlight alternative mac ai', 'search files by meaning mac', 'offline file search mac', 'free ai search app mac', 'mac document search ai'],
  leadAnswerBlock: '**Start with Omni if your Mac has Apple silicon: it is free and finds documents, photos, audio and video by meaning. Pick PixaFind on an Intel Mac, DigUp for a free menu-bar app, and LocalMCP to let an AI assistant search Mail, Calendar and Notes.**',
  quickAnswer: {
    question: 'What is the best local AI search app for Mac?',
    answer: 'It depends on your Mac’s chip, your macOS version and what you search. Omni is the first app to try on Apple silicon, PixaFind is the one whose maker lists Intel Macs, DigUp is the free menu-bar app with a global shortcut, and LocalMCP lets an AI assistant search Apple’s Mail, Calendar and Notes. GNO and QMD are for people who work in Terminal.',
    bullets: [
      'Files of every kind on Apple silicon: Omni (free; Apache-2.0 code, non-commercial model weights). A free, MIT-licensed menu-bar app: DigUp.',
      'An Intel Mac, or an installer with a free tier: PixaFind (freemium, closed source).',
      'Saved images, PDFs and web pages in one library: Refto (a trial, then a one-time purchase).',
      'Files, mail and chat archives through one search agent: AutoRAG. Apple Mail, Calendar and Notes for an AI assistant: LocalMCP, from the Mac App Store.',
      'In Terminal: GNO for notes, code and documents, QMD for Markdown notes.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI search apps for Mac are picked by chip, macOS version, install route and what they search, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI search app builds an index of your files, notes or mail and finds things by meaning as well as by exact words. “Local” means the app and its index run on your own Mac and can use a model that runs there. Some apps also use a hosted model or pass results to an AI assistant, so check the Runs column.',
    items: [
      'Apple silicon: {app:omni} for mixed files, {app:digup} for a free menu-bar app, {app:refto} for saved references.',
      'An Intel Mac, or an installer with a free tier: {app:pixafind}.',
      'Files, mail and chat archives in one agent: {app:autorag}. Apple Mail, Calendar and Notes for an AI assistant: {app:localmcp}.',
      'In Terminal: {app:gno} for notes, code and documents, {app:qmd} for Markdown notes.',
      'Chatting with a few documents is a different job; the Mac chat-with-documents list covers it.',
    ],
  },
  which: {
    title: 'Pick by Your Mac’s Chip First, Then by What You Search',
    text: '**Check your Mac’s chip and macOS version first, then choose by what you want to find.** The [parent list](/power-local-llm/best-local-ai-search-apps) also names Omni for a Mac, and it is still the first app to try on Apple silicon; this page adds the chip, the macOS version and the install route.',
    items: [
      '**Files of every kind on an Apple silicon Mac:** {app:omni}. **A free menu-bar app opened with a global shortcut:** {app:digup}.',
      '**An Intel Mac, or a normal installer with a free tier:** {app:pixafind}, whose site lists macOS 13.4 or later on Apple silicon or Intel.',
      '**Saved images, PDFs and web pages in one library:** {app:refto}.',
      '**Files, mail and chat archives through one agent:** {app:autorag}. **A coding agent or assistant that reads Apple Mail, Calendar and Notes:** {app:localmcp}; {app:keeploop} adds Messages and Slack, and its [site](https://keeploop.app) lists macOS 26 on Apple silicon.',
      '**Terminal, Homebrew and notes in folders:** {app:gno} for notes, code and documents, {app:qmd} for Markdown notes, and {app:xerj} as a single binary for code, documents and logs, which its [site](https://xerj.org/) says installs on macOS with one command.',
      '**Notes inside Obsidian:** {app:smart-connections}. **Files organised and searched together:** {app:stratosort}, which its [site](https://stratosort.com) lists for macOS 13 or later.',
      '**Chatting with a few documents:** the [Mac list for chatting with documents](/power-local-llm/best-local-chat-with-documents-apps-for-mac). **Another system:** the [Windows](/power-local-llm/best-local-ai-search-apps-for-windows) and [open-source](/power-local-llm/best-local-ai-search-apps-open-source) search lists.',
    ],
  },
  picks: [
    {
      slug: 'omni',
      role: 'Search by Meaning Across an Apple Silicon Mac',
      bestFor: 'Mixed files on Apple silicon',
      why: '**Omni is a free Mac app that finds documents, photos, audio and video by what they mean, with models that run on your Mac.** [The maker’s page](https://hanxiao.io/omni) says it needs an Apple silicon Mac with macOS 14 or later, installs from a signed and notarized DMG or with Homebrew, and can be started from a shortcut, by voice or on text selected in any app. It also lists a command line, an MCP server and a local API that you switch on in Settings, so an assistant can search the same index.',
      skip: 'Skip it if your Mac has an Intel chip, or if you want to use it for paid work: the page says the code is Apache 2.0 but the model weights are CC BY-NC 4.0, which covers non-commercial use. It lists the network uses as model downloads, a daily check for a new version, direct links between your own Macs and sharing of performance data that is off by default.',
    },
    {
      slug: 'digup',
      role: 'Free Menu-Bar App With a Global Shortcut',
      bestFor: 'Photos, PDFs and recordings from a description',
      why: '**DigUp is a free, MIT-licensed menu-bar app that finds photos, PDFs, recordings and videos from a description, opened with Shift+Command+Space from any app.** [Its site](https://digup.arahim.dev/) says the Mac version needs an Apple silicon Mac with macOS 14 or later, installs from a DMG, downloads one model once, and after the first pass reads only new or changed files.',
      skip: 'Skip it if your Mac has an Intel chip, or if code is your main job: the site says code search is optional and uses its own separate index. It also says DigUp goes online to download the model and for a daily update check that you can turn off in Settings.',
    },
    {
      slug: 'pixafind',
      role: 'Installer App That Lists Intel Macs',
      bestFor: 'Intel Macs, documents and code',
      why: '**PixaFind is a desktop app that finds documents, photos and code by meaning, and [its site](https://pixafind.com/) lists macOS 13.4 or later on Apple silicon or Intel.** The site says the AI models run on your own hardware, lists PDF, Word, Excel, EPUB, emails and source code among many formats, and describes a free tier that needs no account.',
      skip: 'Skip it if you want open-source code: the site says the desktop app is closed source. It also says the Mac app is not notarized by Apple yet, so macOS may call it damaged until you run a Terminal command that the site gives, and that the optional Pro feature of asking a cloud model sends your question, file names and matching passages to the AI company you choose.',
    },
    {
      slug: 'refto',
      role: 'A Mac Library for Saved References',
      bestFor: 'Images, PDFs and web pages in one library',
      why: '**Refto keeps images, videos, audio, PDFs, documents and web pages in one library on your Mac and finds them by what they show and say.** [The maker’s site](https://refto.one) lists macOS 15 or later on Apple silicon, says the AI runs on the Mac by default, and publishes an MCP endpoint, an API and a browser extension for saving pages.',
      skip: 'Skip it if you want a free app or run an older macOS: the site says Refto is free for a trial period on each Mac and then a one-time purchase. The start page states no licence, and the maker’s [privacy policy](https://refto.one/privacy) describes an optional Cloud AI (beta) that, once you turn it on, sends scaled-down copies of the items you choose to a cloud service, so read it before you index sensitive files.',
    },
    {
      slug: 'autorag',
      role: 'One Search Agent for Files, Mail and Chats',
      bestFor: 'Files plus mail and chat archives',
      why: '**AutoRAG is an Apache-2.0 search agent that answers questions over your files, mail and chats with cited sources, and its Dazzi desktop app runs on Macs.** [Dazzi’s site](https://dazziapp.com/) lists macOS 13 or later on Apple silicon, reads PDFs with local OCR, Office files, Markdown, Apple Mail and Thunderbird mail and archives from tools such as Slack, and lets you use Dazzi’s models, your own API key or a local Ollama or OpenAI-compatible endpoint.',
      skip: 'Skip it if you want everything to stay on the Mac with no setup: the site says your query and the retrieved excerpts go to the model provider you choose, and the Runs column lists AutoRAG as Hybrid. [The repository](https://github.com/Marker-Inc-Korea/AutoRAG) installs the command-line version with npm or Bun and states no licence for the Dazzi app itself.',
    },
    {
      slug: 'localmcp',
      role: 'Apple Mail, Calendar and Notes for an AI Assistant',
      bestFor: 'Mac data for an MCP assistant',
      why: '**LocalMCP is a Mac App Store app that runs a local MCP server, so an MCP-capable AI assistant can search Mail, Calendar, Contacts, Reminders and Notes on your Mac.** [The maker’s page](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp) lists macOS 15 or later, describes a one-time purchase, and says macOS permissions and the app’s own settings decide which sources an assistant can reach.',
      skip: 'Skip it if you want a search window of your own: it feeds an assistant and does not search files for you. The page says shared content can flow to the client you connect and that a cloud-based client may process it further, so connect only a client you trust.',
    },
    {
      slug: 'gno',
      role: 'Terminal Search for Notes, Code and Documents',
      bestFor: 'Terminal users with notes and code',
      why: '**GNO is a free, MIT-licensed search engine for notes, code, PDFs and Office files that you run from Terminal, with keyword, meaning-based and combined search and answers that cite your documents.** Its [README](https://github.com/gmickel/gno) says GNO supports macOS, installs with the Bun runtime, can run a background indexing daemon on macOS and Linux, and can register an MCP server for Claude Desktop, Cursor and Zed.',
      skip: 'Skip it if you want a Mac app with a DMG: the README describes no macOS desktop build, and it says vector search on macOS needs Homebrew SQLite. The README also says models download on first use.',
    },
    {
      slug: 'qmd',
      role: 'Markdown Notes and Agents, Installed With npm or Bun',
      bestFor: 'Markdown notes and coding agents',
      why: '**QMD is a free, MIT-licensed command-line search engine for Markdown notes, transcripts and documentation, with keyword, meaning-based and re-ranked search.** Its [README](https://github.com/tobi/qmd) installs it with npm or Bun, tells macOS users to add Homebrew SQLite for extension support, lets you set the GPU backend to Metal, and describes an MCP server for agents.',
      skip: 'Skip it if you want a graphical app, because it is a terminal tool. The README says three models download on first use and that the endpoints of its optional HTTP server are unauthenticated, so keep that server on localhost or put your own authentication in front of it.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Job and Install Route',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: Omni, DigUp, Refto and the Dazzi app list Apple silicon, PixaFind lists Apple silicon or Intel, and the macOS minimums run from 13 for the Dazzi app to 15 for Refto and LocalMCP. You find both under About This Mac.',
      '**Decide what you search.** Files of every kind, saved references, Apple’s Mail, Calendar and Notes, and notes in a folder are different jobs; each pick’s line names one.',
      '**Look at how it installs.** The picks range from a DMG or Homebrew (Omni, DigUp) through a download with a Terminal step (PixaFind) and the Mac App Store (LocalMCP) to npm or Bun (GNO, QMD).',
      '**Expect a model download and a first index.** Omni and DigUp download a model once, and GNO and QMD fetch their models on first use; DigUp’s site says it reads only new or changed files after the first pass.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid; a hybrid app, or an assistant you connect over MCP, can pass text to a hosted model.',
      '**Check the update date and both licences.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page; the app and its models can carry different licences, as with Omni.',
    ],
  },
  all: {
    title: 'All {N} Mac Search Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged local search and whose record lists Mac under platforms. Photo-library managers and apps whose main job is something else, such as file sorting or screen-time tracking, are left out; the photo libraries have their own list. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the chip and macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about search quality, answer accuracy or indexing speed.',
      'An app is only listed with its own PromptQuorum review, and the search built into macOS is not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an Apple silicon app on an Intel Mac.** The sites of Omni, DigUp, Refto and Dazzi list Apple silicon, while [PixaFind’s site](https://pixafind.com/) lists Intel as well, so check your chip under About This Mac first.',
      '**Running a Terminal command from anywhere but the maker’s page.** [PixaFind’s site](https://pixafind.com/) says its Mac app is not notarized yet and gives a command to clear the warning; read any command before you run it and take it only from the maker’s own page.',
      '**Indexing more than you meant to.** The index holds text read from your files, so add only the folders you want searched, keep out folders with secrets, and remember that a shared Mac shares the index.',
      '**Assuming “local” applies to every setting.** Check the Runs column and the model setting: [Dazzi’s site](https://dazziapp.com/) says the query and excerpts go to the model provider you choose, and [LocalMCP’s page](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp) says shared content can flow to the client you connect.',
      '**Letting an assistant act on your mail, calendar or files without reading the prompt.** LocalMCP’s page says write actions such as calendar changes are off by default and each one needs your confirmation; leave them off unless you need them, and keep an eye on what any connected assistant is allowed to do. This is general information, not security or legal advice.',
      '**Ignoring the model licence or an open server.** Omni’s [page](https://hanxiao.io/omni) gives its model weights a non-commercial licence, and QMD’s [README](https://github.com/tobi/qmd) says its optional HTTP server is unauthenticated, so keep it on localhost.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI search app for Mac?', a: 'It depends on your Mac and on what you search. Omni is the first app to try on Apple silicon, PixaFind is the one whose maker lists Intel Macs, DigUp is a free menu-bar app, Refto keeps saved references, and LocalMCP lets an AI assistant search Apple’s Mail, Calendar and Notes. The picks above give the reason for each.' },
      { q: 'Does the Mac not already have Spotlight?', a: 'It does: Apple’s [Spotlight guide](https://support.apple.com/guide/mac-help/search-with-spotlight-mchlp1008/mac) says Spotlight finds apps, files, emails, messages and more and opens with Command-Space bar. The apps on this list describe extras such as search by meaning across photos, audio and video, or an MCP server for assistants; PromptQuorum did not compare them with Spotlight.' },
      { q: 'Which of these search apps work on an Intel Mac?', a: 'According to the makers, Omni, DigUp, Refto and the Dazzi app list Apple silicon, and [PixaFind’s site](https://pixafind.com/) lists macOS 13.4 or later on Apple silicon or Intel, so it is the first one to try. GNO and QMD run from Terminal, and their READMEs do not name a chip.' },
      { q: 'Which of these Mac search apps are free?', a: 'Omni, DigUp, GNO and QMD are listed as free. AutoRAG’s engine is Apache-2.0, and its Dazzi desktop app lists a free plan and paid plans for Dazzi’s own models; your own API key costs nothing at Dazzi. PixaFind has a free tier and paid plans, Refto is free for a trial period and then a one-time purchase according to its site, and LocalMCP is a one-time purchase in the Mac App Store. Check each review for limits and optional paid parts.' },
      { q: 'What happens the first time I open one of these apps?', a: 'Most download a model once and then build an index of the folders you choose. Omni downloads its search model on first launch, DigUp downloads one model and later reads only new or changed files, and GNO and QMD fetch their models on first use. Expect the first index of a large folder to take a while, and keep the Mac awake for it.' },
      { q: 'Can these apps work with an AI assistant such as Claude?', a: 'Several can. Omni, GNO, QMD and AutoRAG describe an MCP server, LocalMCP is one for Apple’s Mail, Calendar and Notes, and Refto’s site publishes an MCP endpoint. If the assistant is hosted, what it reads through the index goes to its own service.' },
      { q: 'Are these apps in the Mac App Store?', a: 'Of the picks, the maker pages describe the Mac App Store only for LocalMCP; the others are downloads, Homebrew or npm and Bun installs. Store listings change, so open the maker’s page linked in each pick for the current way to install.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Apple’s Spotlight guide for Mac](https://support.apple.com/guide/mac-help/search-with-spotlight-mchlp1008/mac): the built-in search mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat, vector databases, notes and search side by side.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps): the parent list with picks for every system, including the web and phones.',
      '[Best Local AI Search Apps for Windows](/power-local-llm/best-local-ai-search-apps-for-windows) and [Open-Source Local AI Search Apps](/power-local-llm/best-local-ai-search-apps-open-source): the sibling lists for another system and for open-source code.',
      '[Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac): the neighbour list for asking questions of a few documents.',
      '[Best Local AI Notes Apps for Mac](/power-local-llm/best-local-ai-notes-apps-for-mac) and [Best Local MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac): the neighbour lists for notes and for MCP servers.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): the device list for running local models on a Mac.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local search', 'macOS', 'Semantic search'],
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
  slug: 'best-local-ai-search-apps-for-mac',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-search-apps',
  roundup: { cats: ['local-search'], plat: 'mac', exclude: ['ai-file-sorter', 'backglance', 'dayflow', 'inboxly', 'hyperlink-nexa', 'excire-foto', 'facet', 'home-gallery', 'librephotos', 'mylio-photos', 'photoprism', 'pictopy', 'pixlstash', 'tonfotos', 'trailsnap', 'orcah-studio'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
