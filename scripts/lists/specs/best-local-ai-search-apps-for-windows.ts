import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-search-apps-for-windows/de'
import { copy as fr } from './best-local-ai-search-apps-for-windows/fr'
import { copy as ja } from './best-local-ai-search-apps-for-windows/ja'
import { copy as zh } from './best-local-ai-search-apps-for-windows/zh'
import { copy as es } from './best-local-ai-search-apps-for-windows/es'
import { copy as pt } from './best-local-ai-search-apps-for-windows/pt'
import { copy as ar } from './best-local-ai-search-apps-for-windows/ar'
import { copy as ko } from './best-local-ai-search-apps-for-windows/ko'

// Sub-list of best-local-ai-search-apps (wave 3): "which local AI search app should I pick on a Windows PC?"
// Search = finding files and documents by meaning on the PC. Chatting with a few documents is a different job (best-local-chat-with-documents-apps-for-windows).
// Picks chosen for Windows: Windows version and bitness, install route (installer, portable zip, winget, Bun, PowerShell), beta/release-candidate labels; each checked on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Search Apps for Windows: 10 Picks for Finding Files and Documents on a PC',
  seoTitle: 'Best Local AI Search Apps for Windows: 10 Picks to Try',
  metaDescription: 'Ten local AI search apps for Windows that find files and documents by meaning: PixaFind, Vow, DigUp, StratoSort and more. Version, price and licence.',
  twitterDescription: 'Which local AI search app should you pick on a Windows PC? Ten apps that find files and documents by meaning, by Windows version, install route and licence, with facts from the app records.',
  intro: 'Ten apps cover the main ways to search your own files on a Windows PC with local AI: {app:pixafind}, {app:vow-ask-your-files}, {app:digup}, {app:stratosort}, {app:autorag}, {app:rag-assistant-for-zotero}, {app:gno}, {app:ai-agent-vision}, {app:refto} and {app:xerj}. This list is for finding things on a Windows PC, from folders of documents to a Zotero library; for the same job on other systems see the [list for every system](/power-local-llm/best-local-ai-search-apps), and to ask questions of a few documents see the [Windows list for chatting with documents](/power-local-llm/best-local-chat-with-documents-apps-for-windows). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged local search.',
  audience: 'Windows users who want to find files and documents by meaning with an app that runs on their own PC',
  readTime: '8 min read',
  primaryTerm: 'local ai search apps for windows',
  targetKeywords: ['ai file search windows', 'local ai search windows', 'semantic search windows', 'windows search alternative ai', 'search files by meaning windows', 'offline file search windows', 'free ai search app windows', 'windows document search ai'],
  leadAnswerBlock: '**Start with PixaFind for a regular Windows installer with a free tier, or Vow Ask Your Files for answers that quote the file and page. Pick DigUp for a free tray app, and GNO or XERJ if you work in a terminal.**',
  quickAnswer: {
    question: 'What is the best local AI search app for Windows?',
    answer: 'It depends on your Windows version, whether you want an installer or a terminal tool, and what you search. PixaFind is the regular installer with a free tier, Vow Ask Your Files quotes the file and page, DigUp is the free tray app with a global shortcut, and StratoSort organises files and searches them together. GNO and XERJ are for people who work in a terminal.',
    bullets: [
      'A regular installer with a free tier: PixaFind (freemium, closed source). Answers that quote the file and page: Vow Ask Your Files (freemium, Windows only).',
      'A free, MIT-licensed tray app with a global shortcut: DigUp (a beta on Windows).',
      'Files organised and searched together: StratoSort (source-available; free for noncommercial use according to its site).',
      'A Zotero library searched by meaning: RAG Assistant for Zotero (free, GPL-3.0). Files, mail and chat archives through one agent: AutoRAG, with the Dazzi desktop app.',
      'In a terminal: GNO for notes, code and documents, XERJ for code, documents and logs.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten local AI search apps for Windows are picked by Windows version, install route, licence and what they search, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI search app builds an index of your files and documents and finds things by meaning as well as by exact words. “Local” means the app and its index run on your own PC and can use a model that runs there. Some apps also use a hosted model, so check the Runs column.',
    items: [
      'Regular installers: {app:pixafind} with a free tier, {app:vow-ask-your-files} with answers that quote the file and page, {app:stratosort} for organising and searching together.',
      'A free tray app with a global shortcut: {app:digup}, a beta on Windows.',
      'A Zotero library: {app:rag-assistant-for-zotero}. Files, mail and chat archives in one agent: {app:autorag}.',
      'In a terminal: {app:gno} for notes, code and documents, {app:xerj} for code, documents and logs.',
      'Saved images, PDFs and web pages in one library, a beta on Windows: {app:refto}.',
      "Searching video files for objects and actions on Windows with an NVIDIA card: {app:ai-agent-vision}.",
      'Chatting with a few documents is a different job; the Windows chat-with-documents list covers it.',
    ],
  },
  which: {
    title: 'Pick by What You Search First, Then by How You Want to Install It',
    text: '**Check your Windows version first, then choose by what you want to find and how you want to install it.** The [parent list](/power-local-llm/best-local-ai-search-apps) also names PixaFind for Windows, and it is still the regular installer to try first; this page adds the Windows versions, install routes and beta labels the makers state.',
    items: [
      '**A regular installer with a free tier:** {app:pixafind}, whose site lists Windows 10 or later. **Answers that quote the file and page, on Windows only:** {app:vow-ask-your-files}.',
      '**A free tray app opened with a global shortcut:** {app:digup}, which its [site](https://digup.arahim.dev/) calls a beta on Windows.',
      '**Files renamed, sorted and searched together:** {app:stratosort}, which its [site](https://stratosort.com) lists for Windows 10 (22H2) or 11.',
      '**A Zotero library searched by meaning:** {app:rag-assistant-for-zotero}. **Files, mail and chat archives through one agent:** {app:autorag}, whose Dazzi desktop app lists Windows 10 or 11.',
      '**A terminal and a script install:** {app:gno} for notes, code and documents, and {app:xerj} as a single binary for code, documents and logs.',
      '**Saved images, PDFs and web pages in one library, a beta on Windows:** {app:refto}.',
      "**Finding a moment inside video files, on Windows with an NVIDIA card:** {app:ai-agent-vision}.",
      '**Left out of the picks:** {app:qmd} does not state Windows support in its README, {app:compunity} is covered by the Windows list for chatting with documents, {app:smart-connections} is an Obsidian plugin, and {app:screenpipe} and {app:perfect-memory} search a recording of your screen, which is a different job.',
      '**Chatting with a few documents:** the [Windows list for chatting with documents](/power-local-llm/best-local-chat-with-documents-apps-for-windows). **Another system:** the [Mac](/power-local-llm/best-local-ai-search-apps-for-mac) and [open-source](/power-local-llm/best-local-ai-search-apps-open-source) search lists.',
    ],
  },
  picks: [
    {
      slug: 'pixafind',
      role: 'Installer App With a Free Tier',
      bestFor: 'A regular installer, documents and code',
      why: '**PixaFind is a desktop app that finds documents, photos and code by meaning, and [its site](https://pixafind.com/) lists Windows 10 or later with a downloadable Setup.exe.** The site says the AI models run on your own hardware, lists PDF, Word, Excel, EPUB, emails and source code among many formats, and describes a free plan that needs no account and covers one folder and a limited number of files. It also publishes a SHA-256 hash so you can check the installer.',
      skip: 'Skip it if you want open-source code: the site says the desktop app is closed source. It also says Windows may show a warning box when you open the installer, which you clear with “More info” and then “Run anyway”, so compare the published hash first. The site lists usage counts, crash reports and masked screen recordings of the app among its internet uses, which you can switch off in Settings, and says the optional Pro feature of asking a cloud model sends your question, file names and matching passages to the AI company you choose.',
    },
    {
      slug: 'vow-ask-your-files',
      role: 'Answers That Quote the File and Place',
      bestFor: 'Folders of documents on Windows 10 or 11',
      why: '**Vow Ask Your Files is a Windows app that searches a folder of documents by meaning and quotes the passage with its file and place.** [Its page](https://vowapps.com/ask-your-files) lists Windows 10 (1809 or later) or Windows 11, 64-bit, offers an installer that needs no administrator rights or a portable zip, and says two small built-in models run on the processor and that searching needs no internet connection. The free version covers one folder with a daily limit on questions, and the one-time Unlimited unlock adds email search, scanned-text recognition and written answers from a local Ollama model.',
      skip: 'Skip it if you need a Mac or an app with a licence you can read: it runs on Windows only, and the page states no licence. The Unlimited unlock is a one-time payment made in your browser.',
    },
    {
      slug: 'digup',
      role: 'Free Tray App With a Global Shortcut, a Beta on Windows',
      bestFor: 'Photos, PDFs and recordings from a description',
      why: '**DigUp is a free, MIT-licensed app that finds photos, PDFs, recordings and videos from a description, opened with Ctrl+Shift+Space from any app and kept in the system tray.** [Its site](https://digup.arahim.dev/) calls the Windows version a beta that needs 64-bit Windows 10 or 11, installs from an .exe setup for your user only with no admin rights, downloads one model once, and uses the graphics card through Vulkan when that is faster, otherwise the processor.',
      skip: 'Skip it if you need the full feature set on Windows: the site says text inside screenshots, old .doc files, RAW photos and SVG pictures are not supported there yet. It also says DigUp goes online to download the model and for a daily update check that you can turn off in Settings.',
    },
    {
      slug: 'stratosort',
      role: 'Files Organised and Searched Together',
      bestFor: 'People who also want files renamed and sorted',
      why: '**StratoSort is a desktop app that reads your files, suggests names and folders, and finds files by meaning instead of exact text.** [Its site](https://stratosort.com) lists one installer for Windows 10 (22H2) or 11 from GitHub Releases, says it needs no Python, Docker, API keys or command line, and says there is no account, no sync service and no telemetry.',
      skip: 'Skip it if you want open-source code or a small download: the code is source-available under the PolyForm Noncommercial licence, which is not an open-source licence, and the site says it downloads its models once, about 7 to 10 GB. The site says personal and other noncommercial use is free and that larger organisations need an Organization licence.',
    },
    {
      slug: 'autorag',
      role: 'One Search Agent for Files, Mail and Chats',
      bestFor: 'Files plus Thunderbird mail and chat archives',
      why: '**AutoRAG is an Apache-2.0 search agent that answers questions over your files, mail and chats with cited sources, and its Dazzi desktop app lists Windows 10 or 11.** [Dazzi’s site](https://dazziapp.com/) says it needs 64-bit Windows and at least 8 GB of RAM, reads PDFs with local OCR, Office files, Markdown, CSV, source code, email archives and Thunderbird or IMAP accounts, and lets you use Dazzi’s models, your own API key or a local Ollama or OpenAI-compatible endpoint.',
      skip: 'Skip it if you want everything to stay on the PC with no setup: the site says your query and the retrieved excerpts go to the model provider you choose, and the Runs column lists AutoRAG as Hybrid. Dazzi lists a free plan and paid plans for its own models, and [the repository](https://github.com/Marker-Inc-Korea/AutoRAG) states no licence for the Dazzi app itself.',
    },
    {
      slug: 'rag-assistant-for-zotero',
      role: 'Search the PDFs in a Zotero Library',
      bestFor: 'Zotero users with many PDFs',
      why: '**RAG Assistant for Zotero is a free, GPL-3.0 desktop app that searches the PDFs in your Zotero library by meaning and by keyword.** Its [README](https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero) says Windows is supported through an installer from Releases or winget, that Zotero desktop must be installed and synced because the app reads the local zotero.sqlite file, and that a language model is optional: Ollama, LM Studio or a cloud provider with your own key.',
      skip: 'Skip it if you do not use Zotero. The README says the app is not notarised on Windows and may trigger a safety warning, that Zotero should be closed while it indexes, and that with no model or a local one your documents and queries stay on the machine; it does not list what a cloud provider receives.',
    },
    {
      slug: 'gno',
      role: 'Terminal Search With a Desktop Beta for Windows x64',
      bestFor: 'Terminal users with notes and code',
      why: '**GNO is a free, MIT-licensed search engine for notes, code, PDFs and Office files, with keyword, meaning-based and combined search and answers that cite your documents.** Its [Windows guide](https://github.com/gmickel/gno/blob/main/docs/WINDOWS.md) targets x64 only, recommends installing with Bun and running a check command, and describes a desktop beta as a portable zip on qualifying GitHub releases.',
      skip: 'Skip it if you want a regular installer: the guide treats an MSI as follow-up work, lists no Arm64 support and says the Windows desktop builds have no auto-update. The [README](https://github.com/gmickel/gno) says models download on first use.',
    },
    {
      slug: 'xerj',
      role: 'Single Binary With a PowerShell Installer',
      bestFor: 'Code, documents and logs from a terminal',
      why: '**XERJ is a free, Apache-2.0 single-binary search engine and MCP server for code, documents and logs.** Its [install page](https://xerj.org/docs/install) lists Windows 10 or later on x64 or Arm64, installs with a PowerShell command into your user profile and adds the folder to your PATH, and says the installer checks the download’s SHA-256 and stops if it cannot.',
      skip: 'Skip it if you want a graphical app or a stable release: it is a command-line tool, and the install page lists the latest release as a release candidate. The PowerShell command downloads and runs a script, so read it before you run it; the optional model bundle is off by default.',
    },
    {
      slug: 'refto',
      role: 'Search Pictures, PDFs and Saved Web Pages, in Beta on Windows',
      bestFor: 'Saved references, PDFs and media',
      why: '**Refto is a paid, closed-source app that keeps images, videos, audio, PDFs, documents and web pages in one library and finds them by what they show and say.** The [download page](https://refto.one/app/download) lists a Windows beta for Windows 10 (2004 or later) or 11, 64-bit (x64 or Arm64), as an installer or a portable zip. According to the [maker’s site](https://refto.one), the AI runs on your computer by default and the library stays there. Its [documentation](https://refto.one/app/docs/for-agents) describes a built-in local MCP server that is off by default. The [pricing page](https://refto.one/app/pricing) lists a 15-day free trial on each computer, then a one-time purchase with updates included.',
      skip: 'Skip it if you want a free or open-source app, or a stable release on Windows: the Windows beta has no speech-to-text yet and lacks some Mac features. The maker says the Windows installer is not code-signed yet, so Windows may warn you, and the download needs a free account. Its [privacy policy](https://refto.one/privacy) describes an optional Cloud AI (beta) that is off until you turn it on and then sends scaled-down copies of the items you choose to a cloud service. Read the privacy policy before you index sensitive files.',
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
    title: 'Choose by Windows Version, Job and Install Route',
    items: [
      '**Check your Windows version and bitness first.** The makers state their own limits: PixaFind lists Windows 10 or later, Vow Windows 10 (1809 or later) or 11 on 64-bit, DigUp 64-bit Windows 10 or 11, StratoSort Windows 10 (22H2) or 11, XERJ Windows 10 or later on x64 or Arm64, and GNO x64 only. You find yours under Settings, System, About. Refto lists 64-bit Windows 10 (2004 or later) or 11.',
      '**Decide what you search.** A folder of documents, a Zotero library, files you also want sorted, and code or logs are different jobs; each pick’s line names one.',
      '**Look at how it installs.** The picks range from a regular installer (PixaFind, Vow, StratoSort, Refto) and a per-user setup (DigUp) to winget or an installer (RAG Assistant for Zotero), Bun (GNO) and a PowerShell script (XERJ).',
      '**Expect a model download and a first index.** DigUp and StratoSort download their models once, GNO fetches its models on first use, and Vow ships two small models that run on the processor. Refto downloads its model pack once, about 0.9 GB on Windows according to its documentation.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid; a hybrid app, or one you connect to a cloud model, can pass text to a hosted model.',
      '**Check the update date, the beta label and the licence.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page; DigUp calls its Windows version a beta, XERJ lists a release candidate, and StratoSort’s licence is not an open-source one. Refto’s Windows version is a beta too.',
    ],
  },
  all: {
    title: 'All {N} Windows Search Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged local search and whose record lists Windows under platforms. Photo-library managers and apps whose main job is something else, such as file sorting alone or screen-time tracking, are left out; the photo libraries have their own list. Screen-history recorders and web answer engines carry the tag and stay in the table, but they search something other than your files, so read their reviews first. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or install guide, linked in the picks, including the Windows version and architecture limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about search quality, answer accuracy or indexing speed.',
      'An app is only listed with its own PromptQuorum review, and the search built into Windows is not in the directory and not covered here beyond one FAQ. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an app on a Windows version or chip it does not list.** Vow, DigUp, Dazzi and Refto list 64-bit Windows, and GNO lists x64 only, so check your version and system type under Settings, System, About first.',
      '**Clicking through a warning without checking the file.** [PixaFind’s site](https://pixafind.com/) says Windows may show a warning box when you open its installer and publishes a hash for the download, and the [README of RAG Assistant for Zotero](https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero) says its Windows app is not notarised; compare a published hash and take installers only from the maker’s own page. Refto’s site says its Windows installer is not code-signed yet.',
      '**Running a PowerShell command without reading it.** [XERJ’s install page](https://xerj.org/docs/install) gives a command that downloads and runs a script; read any command before you run it and take it only from the maker’s own page.',
      '**Indexing more than you meant to.** The index holds text read from your files, so add only the folders you want searched, keep out folders with secrets, and remember that a shared PC shares the index.',
      '**Letting an organiser rename or move files without a copy.** StratoSort suggests names and folders for your files, so try it on copies first and keep a backup of anything you cannot replace. This is general information, not legal advice.',
      '**Assuming “local” applies to every setting, or treating a beta as stable.** Check the Runs column and the model setting: [Dazzi’s site](https://dazziapp.com/) says the query and excerpts go to the model provider you choose, DigUp calls its Windows version a beta, and XERJ’s install page lists a release candidate. Refto’s Windows version is a beta, and its optional Cloud AI sends scaled-down copies of chosen items to a cloud service once you turn it on.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI search app for Windows?', a: 'It depends on your Windows version and on what you search. PixaFind is the regular installer with a free tier, Vow Ask Your Files quotes the file and page, DigUp is a free tray app, StratoSort organises and searches files together, and GNO and XERJ are for the terminal. The picks above give the reason for each.' },
      { q: 'Does Windows not already have a search?', a: 'It does: Microsoft’s [Learning Center page](https://www.microsoft.com/en-us/windows/learning-center/find-files-fast-with-improved-search) presents a search that you can describe in your own words as a feature of Copilot+ PCs and ties it to the PC’s neural processing unit, and it does not state whether other Windows 11 PCs get it. The apps on this list are separate programs; PromptQuorum did not compare them with Windows search.' },
      { q: 'Which of these search apps work on Windows 10?', a: 'According to the makers, PixaFind and XERJ list Windows 10 or later, Vow Ask Your Files lists Windows 10 (1809 or later), DigUp lists 64-bit Windows 10 or 11, StratoSort lists Windows 10 (22H2), and the Dazzi app lists Windows 10 or 11. GNO’s Windows guide names x64 but no version, and the README of RAG Assistant for Zotero names no Windows versions. Refto lists 64-bit Windows 10 (2004 or later) or 11. AI Agent Vision lists 64-bit Windows 10 or 11 and needs a supported NVIDIA card.' },
      { q: 'Which of these Windows search apps are free?', a: 'DigUp, GNO, XERJ and RAG Assistant for Zotero are listed as free. PixaFind has a free plan and paid plans, Vow Ask Your Files has a free version with a daily question limit and a one-time paid unlock, StratoSort says personal and other noncommercial use is free, and AutoRAG’s engine is Apache-2.0 while its Dazzi app lists a free plan and paid plans for Dazzi’s own models. Check each review for limits and optional paid parts. Refto is paid too, with a 15-day free trial and then a one-time purchase, according to its site. AI Agent Vision has a free edition limited to one video of up to 5 minutes per search.' },
      { q: 'What happens the first time I open one of these apps?', a: 'Most build an index of the folders you choose, and some download a model first. DigUp downloads one model once, StratoSort downloads its models once and its site sizes them at about 7 to 10 GB, Vow ships two small models that run on the processor, and GNO fetches its models on first use. Expect the first index of a large folder to take a while, and keep the PC plugged in and awake for it. Refto downloads its model pack once, about 0.9 GB on Windows according to its documentation.' },
      { q: 'Can these apps work with an AI assistant such as Claude?', a: 'Several can. GNO and AutoRAG describe an MCP server, and XERJ is a search engine and MCP server in one binary. If the assistant is hosted, what it reads through the index goes to its own service. Refto’s documentation describes a built-in local MCP server that is off by default.' },
      { q: 'How do I install these apps on Windows?', a: 'The picks use different routes: an installer (PixaFind, Vow, StratoSort, and RAG Assistant for Zotero from its releases or with winget), a per-user setup (DigUp), Bun (GNO) and a PowerShell script (XERJ), and Vow also offers a portable zip. Open the maker’s page linked in each pick for the current way to install. Refto offers an installer or a portable zip. AI Agent Vision installs from an .exe setup and then downloads its engine and a model.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or install guide, linked from its pick and from its PromptQuorum review.',
      '[Microsoft’s Learning Center page on improved Windows search](https://www.microsoft.com/en-us/windows/learning-center/find-files-fast-with-improved-search): the built-in search mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat, vector databases, notes and search side by side.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps): the parent list with picks for every system, including the web and phones.',
      '[Best Local AI Search Apps for Mac](/power-local-llm/best-local-ai-search-apps-for-mac) and [Open-Source Local AI Search Apps](/power-local-llm/best-local-ai-search-apps-open-source): the sibling lists for another system and for open-source code.',
      '[Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows): the neighbour list for asking questions of a few documents.',
      '[Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour list for reading text from scans and screenshots.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): the device list for local AI apps on a Windows PC.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local search', 'Windows', 'Semantic search'],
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
  slug: 'best-local-ai-search-apps-for-windows',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-search-apps',
  roundup: { cats: ['local-search'], plat: 'win', exclude: ['ai-file-sorter', 'backglance', 'excire-foto', 'facet', 'home-gallery', 'hyperlink-nexa', 'librephotos', 'mylio-photos', 'photoprism', 'pictopy', 'pixlstash', 'tonfotos', 'trailsnap'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
