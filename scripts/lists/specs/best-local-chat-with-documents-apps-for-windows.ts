import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-chat-with-documents-apps-for-windows/de'
import { copy as fr } from './best-local-chat-with-documents-apps-for-windows/fr'
import { copy as ja } from './best-local-chat-with-documents-apps-for-windows/ja'
import { copy as zh } from './best-local-chat-with-documents-apps-for-windows/zh'
import { copy as es } from './best-local-chat-with-documents-apps-for-windows/es'
import { copy as pt } from './best-local-chat-with-documents-apps-for-windows/pt'
import { copy as ar } from './best-local-chat-with-documents-apps-for-windows/ar'
import { copy as ko } from './best-local-chat-with-documents-apps-for-windows/ko'

// Sub-list of local-ai-app-with-built-in-rag (chat with your documents), wave 3: "which app should I pick to ask my own files on a Windows PC?"
// The parent is an existing hand-written 3-app desktop comparison (AnythingLLM, LM Studio, Jan); this list is about Windows PCs only and picks apps that state a Windows build.
// Picks checked on the maker's own page, README or store listing on 2026-12-26. AI Notebook (last update 2026-10-14) is table-only: it crosses the 90-day line on 2027-01-12.
// Knovum (Mac and Windows) is table-only here so that this list has its own picks, not a filtered copy of the Mac list.
export const en: ListCopy = {
  title: 'Best Local Chat With Documents Apps for Windows: 10 Picks for Asking Your Files on a PC',
  seoTitle: 'Best Local Chat With Documents Apps for Windows: 10 Picks',
  metaDescription: 'Ten Windows apps that answer questions about your PDFs and files on your PC: Vow Ask Your Files, AnythingLLM, Erudi and more. File types and memory.',
  twitterDescription: 'Which Windows app should you pick to chat with your own PDFs and files? Ten apps compared by file types, memory needs and price, with facts from the maker pages and app records.',
  intro: 'Ten apps cover the main ways to ask questions about your own files on a Windows PC: {app:vow-ask-your-files}, {app:anythingllm}, {app:erudi}, {app:compunity}, {app:surfsense}, {app:better-vault}, {app:qube} and {app:hilbertraum}. This list is about Windows PCs; for the same idea on other devices, see [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag) and the [Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [Android](/power-local-llm/best-local-chat-with-documents-apps-for-android) lists. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged document chat. {app:dognugget} is the ninth, for small offices that want the page behind each answer. {app:elephas} is a further pick, a paid app with page citations whose default mode uses the maker’s cloud.',
  audience: 'Windows users who want to ask questions about their own PDFs and files and prefer a model that runs on the PC',
  readTime: '8 min read',
  primaryTerm: 'chat with documents apps for Windows',
  targetKeywords: ['chat with pdf windows offline', 'chat with documents windows', 'local ai pdf chat app windows', 'ask questions about files windows ai', 'private ai chat with documents windows', 'rag app windows 11', 'offline document q&a windows', 'local ai knowledge base windows'],
  leadAnswerBlock: '**Start with Vow Ask Your Files for a Windows app that searches a folder and shows the best-matching sentence with its file and page, which its maker says needs no extra model download. Pick AnythingLLM for a free, open-source workspace app, or Erudi for whole folders.**',
  quickAnswer: {
    question: 'What is the best Windows app to chat with your documents locally?',
    answer: 'It depends on your file types, your memory and how you want to pay. Vow Ask Your Files is the Windows-only pick that searches a folder without a model download, AnythingLLM is the free all-in-one workspace app, Erudi reads whole folders, and SurfSense and better-vault let you choose your own models.',
    bullets: [
      'A folder on your PC with no model to set up: Vow Ask Your Files. A free open-source workspace: AnythingLLM.',
      'Whole folders with cited excerpts: Erudi. Sources with page numbers from bundled models: Compunity.',
      'Your own model, local or remote: SurfSense and better-vault. Inspectable numbered answers: Qube.',
      'Scanned PDFs and photos: HilbertRaum and SurfSense list OCR, and Vow Ask Your Files lists it in its paid version.',
      'A Mac or a phone instead: see the [Mac list](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and the [Android list](/power-local-llm/best-local-chat-with-documents-apps-for-android).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten Windows apps are picked by file types, memory needs, price and where the work runs, with platforms, price and licence read from each app’s directory record.',
    plain: 'Chatting with documents means you add a PDF or another file and ask questions that the app answers from its text. “Local” means the app does that work on your own PC with a downloaded model instead of sending your files to a web service. Some apps also connect to remote model providers, so check the Runs column.',
    items: [
      'Search a folder and see the matching sentence with file and page, no extra model download: {app:vow-ask-your-files}. A free all-in-one workspace app: {app:anythingllm}.',
      'Whole folders with cited excerpts: {app:erudi}. Sources with page numbers from bundled models: {app:compunity}.',
      'Pick your own model, local or remote: {app:surfsense} and {app:better-vault}. Inspectable numbered answers: {app:qube}.',
      'Scanned PDFs and photos with OCR, on a PC with 8 GB of memory: {app:hilbertraum}.',
      'Another device: see the [Mac list](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and the [Android list](/power-local-llm/best-local-chat-with-documents-apps-for-android).',
      'Paid app with page citations; cloud AI by default, local AI by choice: {app:elephas}.',
    ],
  },
  which: {
    title: 'Pick by File Type and Memory First, Then by Price and Extras',
    text: '**Check which file types you need and how much memory your PC has, then choose by how you want to pay.** The parent page, [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag), compares three desktop apps; each line below names the app on this page to try first.',
    items: [
      '**A folder on your PC, with no model to set up:** {app:vow-ask-your-files}, which lists its search models inside the installer.',
      '**A free, open-source app:** {app:anythingllm}, {app:erudi}, {app:surfsense}, {app:better-vault} or {app:hilbertraum}. **Windows on Arm:** {app:anythingllm} lists Arm installers.',
      '**Your own model, local or remote:** {app:surfsense} and {app:better-vault} let you choose; a remote model receives the text you send it.',
      '**Scanned PDFs and photos:** {app:hilbertraum} and {app:surfsense} list OCR, and {app:vow-ask-your-files} lists it in its paid version; check any other app with one scanned file.',
      '**A PC with little memory:** {app:hilbertraum} lists 8 GB as the minimum, while {app:erudi}, {app:compunity} and {app:qube} list 16 GB.',
      '**A paid app with page citations, on Mac or Windows:** {app:elephas}; switch it to Local AI, because the maker’s cloud is the default.',
      '**General chat on Windows, where documents are one feature among many:** the [Windows app list](/power-local-llm/best-local-ai-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'vow-ask-your-files',
      role: 'Windows-Only App That Quotes the Passage With Its File and Page',
      bestFor: 'A folder, no model to set up',
      why: '**Vow Ask Your Files is a closed-source Windows app that searches a folder of documents on your PC and shows the best-matching sentence with its file and page, slide, sheet or line.** [The maker’s page](https://vowapps.com/ask-your-files) lists Windows 10 (1809 or later) and Windows 11 in 64-bit, an installer or a portable zip, PDF, Word, Excel, PowerPoint, OpenDocument, text, Markdown, CSV and EPUB files, and says both search models are included and run on the CPU.',
      skip: 'Skip it if you want written answers from a local model without paying: [the maker’s page](https://vowapps.com/ask-your-files) lists those, which use Ollama, plus OCR for scans and email files as parts of a one-time paid version, and the free version limits folders and questions per day. The page also says the meaning search works best with English documents.',
    },
    {
      slug: 'anythingllm',
      role: 'Free Open-Source Workspace App for Windows on x64 and Arm',
      bestFor: 'Workspaces, Windows on Arm',
      why: '**AnythingLLM is a free, MIT-licensed desktop app for Windows, Mac and Linux where you add documents to a workspace and chat with them.** [The maker’s desktop page](https://anythingllm.com/desktop) lists Windows installers for x64 and Arm and says the app does not phone home, and the [README](https://github.com/Mintplex-Labs/anything-llm) lists a built-in local model engine and a native embedder, with Ollama and LM Studio as options.',
      skip: 'Skip it if you want to point an app at one folder and ask, because AnythingLLM organises documents into workspaces that you create and fill first. The app can also connect cloud model providers, which the Runs column shows as Hybrid, so check which model you select.',
    },
    {
      slug: 'erudi',
      role: 'Free Open-Source App That Reads a Whole Folder',
      bestFor: 'Folders with cited excerpts',
      why: '**Erudi is a free, MIT-licensed desktop app that downloads open models, runs them on your computer and answers from your documents.** [The maker’s page](https://www.erudi.app/open-source/desktop) lists .pdf, .docx, .xlsx, .csv, .txt and .md files or a whole folder, says each answer cites the excerpt it came from, and lists Windows 10 or 11 in 64-bit.',
      skip: 'Skip it if your PC has neither a recent NVIDIA graphics card nor much memory, because [the maker’s page](https://www.erudi.app/open-source/desktop) lists an NVIDIA GPU with 8 GB of VRAM or, without a GPU, 16 GB of RAM. The page also says an update check and a fetch of generation defaults leave the machine.',
    },
    {
      slug: 'compunity',
      role: 'Desktop App With Bundled Models and Page-Number Sources',
      bestFor: 'Sources with page numbers',
      why: '**Compunity is a desktop app that answers questions about your own files with sources, using open-weight models on your computer.** [The maker’s site](https://compunity.ai/en/) lists Windows 10 or 11, macOS on Apple silicon and Linux, says answers name the file and the page number, and says the models are a one-time download of a few gigabytes that then run offline.',
      skip: 'Skip it if you need languages other than English and German, which [the maker’s site](https://compunity.ai/en/) names, or if you want an app with no paid tier, because it has a free tier and a paid Pro tier. The site recommends 16 GB of memory, so check your PC first.',
    },
    {
      slug: 'surfsense',
      role: 'Open-Source Research App Where You Pick Local or Remote Models',
      bestFor: 'Many file types, your own model',
      why: '**SurfSense is a free, Apache-2.0-licensed desktop app that answers from your documents and lets you choose the model.** Its [README](https://github.com/MODSetter/SurfSense) lists a Windows x64 installer, PDF, Word, Excel, PowerPoint, CSV, Markdown, HTML and EPUB files, images with OCR, and says you pick a local or a remote model.',
      skip: 'Skip it if you want a small single-purpose app, because the [README](https://github.com/MODSetter/SurfSense) describes a wider research workspace. If you pick a remote model, that provider receives the text you send it, so choose the model with that in mind.',
    },
    {
      slug: 'better-vault',
      role: 'Open-Source Notebook Where You Bring Your Own Model',
      bestFor: 'Numbered citations, your own keys',
      why: '**better-vault is an MIT-licensed notebook with a desktop app for Windows, Mac and Linux where you add sources, chat with them and get answers that cite numbered passages.** [The maker’s site](https://better-vault.dev) lists PDF, Word, Excel, PowerPoint, EPUB, Markdown, CSV, text, web pages and YouTube transcripts, and local models through Ollama or LM Studio.',
      skip: 'Skip it if you want a strictly local app, because [the maker’s site](https://better-vault.dev) also lists cloud providers that use your own API key and an optional paid plan with cloud storage and sync. The site does not state which Windows versions it supports, so check the download page.',
    },
    {
      slug: 'qube',
      role: 'Open-Source App With a Document Library and Inspectable Retrieval',
      bestFor: 'Numbered answers you can inspect',
      why: '**Qube is an open-source desktop assistant with a Library that takes in PDFs, EPUBs and text files and gives numbered, cited answers.** Its [README](https://github.com/dagaza/Qube) lists Windows 10 or later in x64, installation through WinGet, Chocolatey or a Setup.exe, a built-in GGUF engine or a connection to LM Studio or Ollama, and a view of what was retrieved.',
      skip: 'Skip it if your PC has less than 16 GB of memory, because the README lists 16 GB as the minimum. [The maker’s site](https://www.qubeapp.eu/) also mentions Free and Pro tiers.',
    },
    {
      slug: 'hilbertraum',
      role: 'Portable App With OCR for Scanned PDFs',
      bestFor: 'Scanned PDFs, 8 GB PCs',
      why: '**HilbertRaum is a free, GPL-licensed portable app where you import PDFs, Word and text files and ask questions with cited answers.** Its [README](https://github.com/HilbertraumAI/HilbertRaum) lists a portable Windows .exe, OCR for scanned PDFs and photos, a minimum of 8 GB of RAM, and says the app can run offline after setup and has no telemetry.',
      skip: 'Skip it if you do not want unsigned software: the README says the builds are not signed, so Windows SmartScreen may warn on first launch, and it lists the Microsoft Visual C++ 2015–2022 x64 runtime as a requirement. Each model you download also carries its own licence.',
    },
    {
      slug: 'dognugget',
      role: 'Office App That Opens the Page Behind an Answer',
      bestFor: 'Small office files, page check',
      why: '**DogNugget is a closed-source app for property management, contractor and accounting offices that answers from your files and opens the page behind an answer.** [The maker’s site](https://dognugget.app/) lists Windows 10 or 11 and 8 GB of memory, says the AI runs on your computer and prices an office pack at $199 once for up to 10 computers.',
      skip: 'Skip it if you want a free or open-source app or a trial copy. [The setup docs](https://dognugget.app/docs) say the app checks its licence code online at first start and now and then.',
    },
      {
      slug: 'elephas',
      role: 'Paid App With Page Citations, Cloud by Default',
      bestFor: 'Cited answers, paid app',
      why: '**Elephas is a closed-source, paid app for 64-bit (x64) Windows 10 22H2 or 11, installed from the Microsoft Store, that quotes the passage behind each answer with its page, slide or sheet, according to [its maker](https://elephas.app).** Its [documentation](https://elephas.app/docs/ai-options/choose-a-local-model) describes a local AI mode with Qwen models that you select in settings.',
      skip: 'The maker’s cloud AI is the default: in that mode your question and the relevant passages are sent to it, so select Local AI under Settings > AI before adding private files if they must stay on your computer. Skip it if you want a free or open-source app, or one that never needs the internet: sign-in and the plan check require a connection.',
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by File Type, Memory, Price and Where the Work Runs',
    items: [
      '**Check your Windows version and processor first.** Vow Ask Your Files lists Windows 10 (1809 or later) and 11 in 64-bit, Erudi lists Windows 10 or 11 in 64-bit, and AnythingLLM lists installers for x64 and Arm. Elephas lists 64-bit (x64) Windows 10 22H2 or 11.',
      '**Match the app to your file types.** Vow Ask Your Files, SurfSense and better-vault list Word, Excel and PowerPoint files, Erudi lists .pdf, .docx, .xlsx, .csv, .txt and .md, and Qube lists PDFs, EPUBs and text.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; Vow Ask Your Files lists its paid version as a one-time payment, according to its page.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid; AnythingLLM, SurfSense and better-vault can also use remote models, so look at the model you select before you rely on it. Elephas uses the maker’s cloud by default, so select Local AI there.',
      '**Plan for the first model download and your memory.** HilbertRaum lists 8 GB as the minimum, Qube lists 16 GB, and Erudi and Compunity recommend 16 GB, so check the page for your app.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Chat-With-Documents Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged document chat and whose record lists Windows under platforms. It leaves out apps whose main job is something else, such as presentations, office suites, legal review, file organising or notes, and developer frameworks and servers. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or docs, linked in the picks, including the Windows versions and file types they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”, and an app whose maker page does not state a Windows build is not a pick.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming every Windows app runs on Windows on Arm.** AnythingLLM lists Arm installers, while Vow Ask Your Files, Erudi and Qube list 64-bit or x64, so check your processor before you download.',
      '**Expecting a large model to run in little memory.** HilbertRaum lists 8 GB as the minimum and Qube lists 16 GB, and Erudi lists a graphics card with 8 GB of VRAM or 16 GB of RAM, so compare your PC with the page of the app.',
      '**Assuming scanned PDFs work like text PDFs.** A scanned page is an image, and only some makers list OCR: HilbertRaum and SurfSense do, and Vow Ask Your Files lists it in its paid version, so test one scanned file before you rely on an app for scans.',
      '**Assuming “local” applies to every setting.** Check the Runs column and the model setting: AnythingLLM, SurfSense and better-vault can also use remote models, and a remote model receives the text you send it. Elephas uses the maker’s cloud by default, so select Local AI there.',
      '**Trusting an answer without opening the source file.** Even apps that show a page can misread a table or a passage, so check important numbers and quotes against the original, and be careful with documents that contain other people’s personal data. This page is general information, not legal advice.',
      '**Skipping the maker’s steps for unsigned apps.** HilbertRaum says its builds are not signed, so Windows may warn on first launch; download only from the maker’s own page or repository and follow its instructions.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best Windows app to chat with your documents locally?', a: 'It depends on your file types, your memory and how you want to pay. Vow Ask Your Files is the Windows-only pick that searches a folder without a model download, AnythingLLM is the free all-in-one workspace app, Erudi reads whole folders, and SurfSense and better-vault let you choose your model. The picks above give the reason for each.' },
      { q: 'Do these apps work without internet?', a: 'The maker of Vow Ask Your Files says reading files, the search index and both models run locally and the app works offline. The makers of Erudi, Compunity and HilbertRaum say the app works offline once the models are downloaded. A model download, an update check or an optional remote model needs a connection, and the Runs column shows Local or Hybrid. Elephas needs a connection for sign-in and plan checks, and its default mode uses the maker’s cloud.' },
      { q: 'Which of these Windows apps are free?', a: 'AnythingLLM, Erudi, SurfSense and HilbertRaum are listed as free. Vow Ask Your Files, Compunity, Qube and better-vault are listed as freemium, with paid options next to a free version according to their makers. Check each review for limits and optional paid parts. Elephas is a paid app.' },
      { q: 'Which file types can I ask questions about?', a: 'It depends on the app. Vow Ask Your Files lists PDF, Word, Excel, PowerPoint, OpenDocument, text, Markdown, CSV and EPUB, Erudi lists .pdf, .docx, .xlsx, .csv, .txt and .md, Qube lists PDFs, EPUBs and text, and better-vault lists PDF, Word, Excel, PowerPoint, EPUB, Markdown and CSV. Check the maker page linked in each pick for your own files. Elephas lists PDF, Office files, Markdown, text, CSV, HTML, EPUB and images of text.' },
      { q: 'Do these apps run on Windows on Arm?', a: 'AnythingLLM lists Windows installers for x64 and Arm. Vow Ask Your Files, Erudi and Qube list 64-bit or x64 Windows, and the other apps name no Arm build on the pages read for this list. Check the maker page again before you download, because support can change. Elephas lists 64-bit (x64) Windows 10 22H2 or 11.' },
      { q: 'How much memory do I need?', a: 'It depends on the app and the model. HilbertRaum lists 8 GB as the minimum, Qube lists 16 GB, and Erudi and Compunity recommend 16 GB, with Erudi also listing a graphics card with 8 GB of VRAM. The maker pages linked in each pick give the figures.' },
      { q: 'How is this different from the desktop apps on the parent page?', a: 'The parent page, [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag), compares AnythingLLM, LM Studio and Jan on desktops in general. This page lists apps that state a Windows build, and AnythingLLM is the one app on both.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or docs, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'Elephas: [elephas.app](https://elephas.app), [Local models](https://elephas.app/docs/ai-options/choose-a-local-model), [Release notes](https://elephas.app/docs/resources/release-notes).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local Chat With Documents Apps](/power-local-llm/best-local-chat-with-documents-apps): the main list for computer and phone.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat apps and vector databases side by side.',
      '[Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): the parent page, a comparison of three desktop apps for chatting with your files.',
      '[Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [for Android](/power-local-llm/best-local-chat-with-documents-apps-for-android): the sibling lists for other devices.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour lists for finding things in files and reading scans.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps), [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps) and [Best Local RAG Tools](/local-llms/best-local-rag-tools): notes, general chat and developer tools.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): general local AI apps for Windows, where document chat is one feature among many.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Document chat', 'Windows', 'Retrieval-augmented generation'],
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
  slug: 'best-local-chat-with-documents-apps-for-windows',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'local-ai-app-with-built-in-rag',
  roundup: {
    cats: ['document-pdf-chat'],
    plat: 'win',
    exclude: ['presenton', 'genoffice', 'guaardvark', 'stratosort', 'rag-assistant-for-zotero', 'synthadoc', 'stella', 'return-editor', 'solomd', 'morphik-core', 'openrag'],
  },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
