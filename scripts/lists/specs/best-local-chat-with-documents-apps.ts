import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-chat-with-documents-apps/de'
import { copy as fr } from './best-local-chat-with-documents-apps/fr'
import { copy as ja } from './best-local-chat-with-documents-apps/ja'
import { copy as zh } from './best-local-chat-with-documents-apps/zh'
import { copy as es } from './best-local-chat-with-documents-apps/es'
import { copy as pt } from './best-local-chat-with-documents-apps/pt'
import { copy as ar } from './best-local-chat-with-documents-apps/ar'
import { copy as ko } from './best-local-chat-with-documents-apps/ko'
import { spec as mac } from './best-local-chat-with-documents-apps-for-mac'

// All-platform main page over the Windows, Mac and Android chat-with-documents lists: "which ready-made app lets me chat with my files?"
// Install facts per pick come from those lists, read on the makers' own pages on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local Chat With Documents Apps: 13 Picks for Computer and Phone',
  seoTitle: 'Best Local Chat With Documents Apps: PC, Mac, Phone',
  metaDescription: 'Chat with your PDFs and files on your own device: 13 apps for Windows, Mac, Linux, iPhone and Android, compared by platform, price and where they run.',
  twitterDescription: 'Thirteen ready-made apps that answer questions about your own files, on Windows, Mac, Linux, iPhone and Android, with platform, price and licence for each.',
  intro: 'Thirteen ready-made apps let you ask questions about your own files on your own device: {app:anythingllm}, {app:erudi}, {app:qube}, {app:hilbertraum}, {app:dognugget}, {app:compunity}, {app:mortise}, {app:knovum}, {app:surfsense}, {app:private-mind}, {app:anythingllm-mobile} and {app:off-grid-ai}. This page covers every platform at once; each computer and Android also has its own list with install details: [Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows), [Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [Android](/power-local-llm/best-local-chat-with-documents-apps-for-android). If you want code libraries and servers to build on, see [local RAG frameworks](/power-local-llm/best-local-rag-frameworks). The table at the end lists all {N} apps in the directory that are tagged for document chat. {app:elephas} is a further pick, a paid app with page citations whose default mode uses the maker’s cloud.',
  audience: 'People who want to ask questions about their own files without writing code, on a computer or a phone',
  readTime: '9 min read',
  primaryTerm: 'local chat with documents apps',
  targetKeywords: ['chat with documents local', 'local chat with pdf app', 'chat with your files offline', 'private document chat app', 'chat with documents app windows mac linux', 'offline pdf chat android iphone', 'local ai document assistant'],
  leadAnswerBlock: '**On a computer, start with AnythingLLM, which runs on Windows, Mac and Linux. On a phone, start with Private Mind for Android and iPhone.** Check file types, memory and whether the app can also use cloud models before you add private files.',
  quickAnswer: {
    question: 'What is the best local app to chat with your documents?',
    answer: 'AnythingLLM is the broad starting point on a computer: free, MIT-licensed, for Windows, Mac and Linux. On a phone, Private Mind links each answer back to the passage on Android and iPhone.',
    bullets: [
      'A whole folder with cited excerpts: Erudi. Scanned PDFs: HilbertRaum.',
      'A paid app with no subscription on iPhone, iPad and Mac: Mortise. A one-time office licence for Windows and Mac: DogNugget.',
      'Same app on phone and computer: Off Grid AI. Android only, with an optional desktop link: AnythingLLM Mobile.',
      'Check the Runs column: a Hybrid app can also call online models.',
      'Code libraries and servers instead of an app: see [local RAG frameworks](/power-local-llm/best-local-rag-frameworks).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Thirteen apps that answer questions about your own files are picked by platform, file types, price and where the work runs.',
    plain: '“Chat with documents” means you give an app your files, it finds the passages that match your question and a model answers from them. “Local” means the model runs on your own computer or phone. Some apps can also call online models, and then the text you send leaves your device.',
    items: [
      'Computer, free and open source: {app:anythingllm}, {app:erudi}, {app:hilbertraum} and {app:surfsense}.',
      'Notes and research workspaces: {app:knovum} and {app:qube}. Paid or paid-tier apps: {app:dognugget}, {app:compunity} and {app:mortise}.',
      'Phone: {app:private-mind}, {app:anythingllm-mobile} and {app:off-grid-ai}; {app:mortise} also runs on iPhone and iPad.',
      'Check the platform, memory and file types of a pick before you install, because they differ between the apps.',
      'Paid app with page citations; cloud AI by default, local AI by choice: {app:elephas}.',
    ],
  },
  which: {
    title: 'Which App Fits Your Device and Files',
    text: 'Start from the device you will use, then from the kind of file you have.',
    items: [
      'Windows, Mac and Linux computer: {app:anythingllm}, {app:erudi}, {app:qube}, {app:hilbertraum}, {app:compunity} or {app:surfsense}.',
      'Android phone: {app:private-mind}, {app:anythingllm-mobile} or {app:off-grid-ai}.',
      'iPhone or iPad: {app:private-mind}, {app:mortise} or {app:off-grid-ai}.',
      'Scanned PDFs and photos of pages: {app:hilbertraum}, {app:knovum} or {app:surfsense}, which list OCR or image reading.',
      '**A paid app with page citations, on Mac or Windows:** {app:elephas}; switch it to Local AI, because the maker’s cloud is the default.',
    ],
  },
  picks: [
    { slug: 'anythingllm', role: 'Free Workspace App for Windows, Mac and Linux', bestFor: 'A first app on any computer',
      why: '**AnythingLLM is a free, MIT-licensed desktop app for Windows, Mac and Linux where you add documents to a workspace and chat with them.** Its [README](https://github.com/Mintplex-Labs/anything-llm) lists a built-in local model engine and a native embedder, with Ollama and LM Studio as options, and [the desktop page](https://anythingllm.com/desktop) says the app does not phone home.',
      skip: 'Skip it if you want to point an app at one folder and ask, because you create and fill workspaces first. It can also connect cloud model providers, so check which model you select.' },
    { slug: 'erudi', role: 'Free App That Reads a Whole Folder', bestFor: 'Folders with cited excerpts',
      why: '**Erudi is a free, MIT-licensed desktop app that downloads open models, runs them on your computer and answers from your documents.** [The maker’s page](https://www.erudi.app/open-source/desktop) lists .pdf, .docx, .xlsx, .csv, .txt and .md files or a whole folder and says each answer cites the excerpt it came from.',
      skip: 'Skip it on an Intel Mac, which the maker says is not supported. On Windows, the maker’s page lists an NVIDIA GPU with 8 GB of video memory or, without a GPU, 16 GB of RAM. The page also says an update check and a fetch of generation defaults leave the machine.' },
    { slug: 'qube', role: 'Open-Source Assistant With Numbered Citations', bestFor: 'Answers you can inspect',
      why: '**Qube is an open-source desktop assistant with a Library that takes in PDFs, EPUBs and text files and gives numbered, cited answers.** Its [README](https://github.com/dagaza/Qube) describes a built-in GGUF engine or a connection to LM Studio or Ollama, and a view of what was retrieved.',
      skip: 'Skip it if your computer has less than 16 GB of memory, which the README lists as the minimum. [The maker’s site](https://www.qubeapp.eu/) mentions Free and Pro tiers.' },
    { slug: 'hilbertraum', role: 'Portable App With OCR for Scanned PDFs', bestFor: 'Scanned PDFs, 8 GB computers',
      why: '**HilbertRaum is a free, GPL-licensed portable app where you import PDFs, Word and text files and ask questions with cited answers.** Its [README](https://github.com/HilbertraumAI/HilbertRaum) lists OCR for scanned PDFs and photos, a minimum of 8 GB of RAM, and says the app can run offline after setup and has no telemetry.',
      skip: 'Skip it if you do not want unsigned software, because the README says the builds are not signed, or if you have an Intel Mac, because the only macOS build listed is for Apple silicon.' },
    { slug: 'dognugget', role: 'Office App That Opens the Page Behind an Answer', bestFor: 'Small offices, page checks',
      why: '**DogNugget is a closed-source app for property management, contractor and accounting offices that answers from your files and opens the page behind an answer.** [The maker’s site](https://dognugget.app/) lists Windows 10 or 11 and macOS 14 or later, says the AI runs on your computer and sells a one-time office licence.',
      skip: 'Skip it if you want a free or open-source app or a trial copy. [The setup docs](https://dognugget.app/docs) say the app checks its licence code online at first start and now and then.' },
    { slug: 'compunity', role: 'Desktop App With Bundled Models and Page Numbers', bestFor: 'Sources with page numbers',
      why: '**Compunity is a desktop app that answers questions about your own files with sources, using open-weight models on your computer.** [The maker’s site](https://compunity.ai/en/) lists Windows, Linux and macOS on Apple silicon, says answers name the file and page, and says the models are a one-time download of a few gigabytes that then run offline.',
      skip: 'Skip it on an Intel Mac, or if you need a language other than English and German, which are the two the maker names. It has a free tier and a paid Pro tier.' },
    { slug: 'mortise', role: 'One-Time Purchase for iPhone, iPad and Mac', bestFor: 'Apple devices, no subscription',
      why: '**Mortise is a one-time-purchase app for iPhone, iPad and Mac that answers questions about PDF, Word, PowerPoint, Excel and CSV files with models on the device.** Its [App Store page](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148) says answers cite the page or slide, and the Mac app needs macOS 14 or later and an M1 chip or newer.',
      skip: 'Skip it if you want a free app or use Windows or Android. The page also lists optional Wikipedia and Wikidata lookups, off by default.' },
    { slug: 'knovum', role: 'Open-Source Workspace for PDFs, Scans and Recordings', bestFor: 'Research notes with sources',
      why: '**Knovum is a free, MIT-licensed desktop workspace for notes, PDFs and recordings where answers cite their source location.** [The maker’s site](https://knovum.app) lists page numbers for PDFs and timestamps for audio, and OCR for scanned PDFs and whiteboard photos.',
      skip: 'Skip it if you want a plain chat window. It offers cloud providers with your own key, and the site says current builds are not signed, so your system asks you to approve the app.' },
    { slug: 'surfsense', role: 'Open-Source Research App With Your Choice of Model', bestFor: 'Many file types',
      why: '**SurfSense is a free, Apache-2.0-licensed desktop app that answers from your documents and lets you choose the model.** Its [README](https://github.com/MODSetter/SurfSense) lists PDF, Word, Excel, PowerPoint, CSV, Markdown, HTML and EPUB files and images with OCR.',
      skip: 'Skip it if you want a small single-purpose app, because it is a wider research workspace. If you pick a remote model, that provider receives the text you send it.' },
    { slug: 'private-mind', role: 'Open-Source Document Q&A on Android and iPhone', bestFor: 'Passage links on a phone',
      why: '**Private Mind is an open-source app for Android and iPhone where you attach a file, ask about it and get an answer that links back to the passage.** [The maker’s site](https://privatemind.swmansion.com) lists PDF, TXT, Markdown, HTML and CSV files, retrieval on the phone and no account.',
      skip: 'Skip it if you need Word, Excel or PowerPoint files, which the site does not list. The [GitHub page](https://github.com/software-mansion-labs/private-mind) adds that each downloadable model has its own licence.' },
    { slug: 'anythingllm-mobile', role: 'Android App With an Optional Desktop Link', bestFor: 'Phone plus desktop workspace',
      why: '**AnythingLLM Mobile is an Android app that can run a small model on the phone and take PDF, Word, Excel, PowerPoint and text files into a chat.** [The maker’s docs](https://docs.anythingllm.com/mobile/overview) describe an optional pairing with AnythingLLM Desktop or a self-hosted instance.',
      skip: 'Skip it if you need to know that documents are parsed on the phone: [the app page](https://anythingllm.com/mobile) does not say where. It also names cloud providers as an option.' },
    { slug: 'off-grid-ai', role: 'One App for Phones and Computers', bestFor: 'Same app everywhere',
      why: '**Off Grid AI is a local AI app for Android, iPhone, Mac, Windows and Linux where you upload PDFs and text documents to a project’s knowledge base.** Its [README](https://github.com/alichherawalla/off-grid-mobile-ai) says the mobile app chunks and embeds documents on the device.',
      skip: 'Skip it if you want no paid tier, because [the maker’s site](https://getoffgridai.co) lists paid Pro options. Check in the app which document features your platform has.' },
      {
      slug: 'elephas',
      role: 'Paid App With Page Citations, Cloud by Default',
      bestFor: 'Cited answers, paid app',
      why: '**Elephas is a closed-source, paid app for Mac and Windows that answers questions about your files and quotes the passage with its page, slide or sheet, according to [its maker](https://elephas.app).** Its [documentation](https://elephas.app/docs/ai-options/choose-a-local-model) describes a local AI mode with Qwen models that you select in settings.',
      skip: 'The maker’s cloud AI is the default: in that mode your question and the relevant passages are sent to it, so select Local AI under Settings > AI before adding private files if they must stay on your computer. Skip it if you want a free or open-source app, or one that never needs the internet: sign-in and the plan check require a connection.',
    },
  ],
  table: { title: 'The 13 Picks Side by Side', text: 'Platforms, price, licence and last update, read from each app’s directory record.' },
  how: {
    title: 'How to Choose',
    items: [
      '**Device first.** An app that does not run on your system is no choice, so check the platforms line of each pick.',
      '**File types next.** PDF is common; Word, Excel, scans and EPUB are not in every app.',
      '**Memory.** The stated minimums run from 8 GB to 16 GB on computers among the picks that give one.',
      '**Where the text goes.** Pick a Local app, or keep a local model selected in a Hybrid one.',
    ],
  },
  all: { title: 'All {N} Document Chat Apps in the Directory', text: 'Every reviewed app tagged for document and PDF chat, on any platform. Apps with no recent update carry a warning.' },
  method: {
    title: 'How We Chose',
    content: [
      'A pick needs its own PromptQuorum review, a way to add your own files, local model use and an upstream update within the last three months. Picks are editorial choices for different devices and file types, not a ranking by measurement. Price, licence, platforms and last update are read from each app’s directory record.',
      'Install facts come from each maker’s website, README, documentation or App Store page, linked in the picks and read on 26 December 2026. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about answer quality or speed. Elephas pages were read on 2 January 2027.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming “local app” means nothing leaves the device.** A Hybrid app can also call online models, and some local apps still check for updates or licences online.',
      '**Adding scans without OCR.** A scanned page is a picture; pick an app that lists OCR.',
      '**Trusting an answer without opening the source.** Use the citation and read the passage, above all for contracts, health or money questions.',
      '**Ignoring model licences.** The app’s licence does not cover the models you download into it.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      { q: 'Can I chat with my PDFs without the internet?', a: 'Yes, with a local model. You need the internet to download the app and the model, and some apps also check for updates or a licence, so read the pick’s note. Elephas needs a connection for sign-in and plan checks, and its default mode uses the maker’s cloud.' },
      { q: 'Which of these apps are free?', a: 'AnythingLLM, Erudi, HilbertRaum, Knovum, SurfSense, Private Mind and AnythingLLM Mobile are listed as free. Qube, Compunity and Off Grid AI have a paid tier, and DogNugget and Mortise are paid. Elephas is a paid app.' },
      { q: 'Which apps work on Android or iPhone?', a: 'Private Mind and Off Grid AI run on Android and iPhone, AnythingLLM Mobile on Android, and Mortise on iPhone, iPad and Mac.' },
      { q: 'How much memory do I need?', a: 'HilbertRaum lists 8 GB as its minimum and Qube 16 GB. Larger models need more, and a phone runs smaller models than a computer.' },
      { q: 'What is the difference from a RAG framework?', a: 'These are finished apps with a window. A [RAG framework](/power-local-llm/best-local-rag-frameworks) is a library or server you build on. For three desktop apps with retrieval included, see [Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s website, README, documentation or App Store page, linked in its pick, read on 26 December 2026. Elephas pages were read on 2 January 2027.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'Elephas: [elephas.app](https://elephas.app), [Local models](https://elephas.app/docs/ai-options/choose-a-local-model), [Release notes](https://elephas.app/docs/resources/release-notes).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Chat with documents apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows), [for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [for Android](/power-local-llm/best-local-chat-with-documents-apps-for-android): the platform lists.',
      '[Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): three desktop picks in detail.',
      '[Best Local RAG Frameworks](/power-local-llm/best-local-rag-frameworks): libraries and servers to build on.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): document chat, vector databases, notes and search side by side.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Retrieval-augmented generation', 'PDF', 'Local AI'],
  labels: mac.copy.en.labels,
}

export const spec: ListSpec = {
  slug: 'best-local-chat-with-documents-apps',
  theme: 'RAG & Document Chat',
  publishDate: '2027-01-01',
  nextRefreshDue: '2027-07-01',
  hero: true,
  parentSlug: 'local-ai-app-with-built-in-rag',
  roundup: {
    cats: ['document-pdf-chat'],
    include: ['off-grid-ai', 'kernelai'],
    exclude: ['presenton', 'genoffice', 'guaardvark', 'stratosort', 'rag-assistant-for-zotero', 'synthadoc', 'stella', 'return-editor', 'solomd', 'synaplan', 'morphik-core', 'openrag', 'quivr'],
  },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
