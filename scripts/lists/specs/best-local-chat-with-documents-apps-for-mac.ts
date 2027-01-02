import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-chat-with-documents-apps-for-mac/de'
import { copy as fr } from './best-local-chat-with-documents-apps-for-mac/fr'
import { copy as ja } from './best-local-chat-with-documents-apps-for-mac/ja'
import { copy as zh } from './best-local-chat-with-documents-apps-for-mac/zh'
import { copy as es } from './best-local-chat-with-documents-apps-for-mac/es'
import { copy as pt } from './best-local-chat-with-documents-apps-for-mac/pt'
import { copy as ar } from './best-local-chat-with-documents-apps-for-mac/ar'
import { copy as ko } from './best-local-chat-with-documents-apps-for-mac/ko'

// Sub-list of local-ai-app-with-built-in-rag (chat with your documents), wave 3: "which app should I pick to ask my own files on a Mac?"
// The parent is an existing hand-written 3-app desktop comparison (AnythingLLM, LM Studio, Jan); this list is about Macs only and picks apps that state a macOS build.
// Picks checked on the maker's own page, README or store listing on 2026-12-26. Sidekick (last update 2026-09-30) is table-only: it crosses the 90-day line on 2026-12-29.
// AI Notebook (last update 2026-10-14) is table-only for the same reason (90-day line on 2027-01-12).
export const en: ListCopy = {
  title: 'Best Local Chat With Documents Apps for Mac: 10 Picks for Asking Your Files on a Mac',
  seoTitle: 'Best Local Chat With Documents Apps for Mac: 10 Picks',
  metaDescription: 'Ten Mac apps that answer questions about your PDFs and files on your Mac: AnythingLLM, Erudi, Mortise and more. Intel or Apple silicon, file types.',
  twitterDescription: 'Which Mac app should you pick to chat with your own PDFs and files? Ten apps compared by Intel or Apple silicon, file types and price, with facts from the maker pages and app records.',
  intro: 'Ten apps cover the main ways to ask questions about your own files on a Mac: {app:anythingllm}, {app:erudi}, {app:mortise}, {app:compunity}, {app:qube}, {app:knovum}, {app:hilbertraum} and {app:lyonesse}. This list is about Macs; for the same idea on other devices, see [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag) and the [Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and [Android](/power-local-llm/best-local-chat-with-documents-apps-for-android) lists. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged document chat. {app:dognugget} is the ninth, for small offices that want the page behind each answer. {app:elephas} is a further pick, a paid app with page citations whose default mode uses the maker’s cloud.',
  audience: 'Mac users who want to ask questions about their own PDFs and files and prefer a model that runs on the computer',
  readTime: '8 min read',
  primaryTerm: 'chat with documents apps for Mac',
  targetKeywords: ['chat with pdf mac offline', 'chat with documents mac', 'local ai pdf chat app mac', 'ask questions about files mac ai', 'private ai chat with documents mac', 'rag app mac apple silicon', 'offline document q&a mac', 'local ai knowledge base mac'],
  leadAnswerBlock: '**Start with AnythingLLM, a free, MIT-licensed desktop app for Intel and Apple silicon Macs that its maker says includes a built-in local model engine. Pick Erudi for whole folders with cited excerpts, or Mortise if you would rather pay once than subscribe.**',
  quickAnswer: {
    question: 'What is the best Mac app to chat with your documents locally?',
    answer: 'It depends on your chip, your file types and how you want to pay. AnythingLLM is the free all-in-one pick for Intel and Apple silicon Macs, Erudi reads whole folders, Mortise is a one-time purchase, and Knovum and HilbertRaum list OCR for scanned files.',
    bullets: [
      'Intel or Apple silicon Mac: AnythingLLM, Qube, Knovum or DogNugget. Apple silicon only: Erudi, Mortise, Compunity, HilbertRaum and Lyonesse.',
      'Free and open source: AnythingLLM, Erudi, Knovum and HilbertRaum. Pay once instead of subscribing: Mortise.',
      'A whole folder with cited excerpts: Erudi. Numbered answers you can inspect: Qube.',
      'Scanned PDFs and photos: Knovum and HilbertRaum list OCR. Transcripts and PDFs together on macOS 26: Lyonesse.',
      'Windows or a phone instead: see the [Windows list](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and the [Android list](/power-local-llm/best-local-chat-with-documents-apps-for-android).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten Mac apps are picked by chip support, file types, price and where the work runs, with platforms, price and licence read from each app’s directory record.',
    plain: 'Chatting with documents means you add a PDF or another file and ask questions that the app answers from its text. “Local” means the app does that work on your own Mac with a downloaded model instead of sending your files to a web service. Some apps also connect to cloud providers, so check the Runs column.',
    items: [
      'A free all-in-one app for Intel and Apple silicon Macs: {app:anythingllm}. Intel Macs are also listed by {app:qube} and {app:knovum}.',
      'Whole folders with cited excerpts on Apple silicon: {app:erudi}. Page and slide citations with a one-time purchase: {app:mortise}.',
      'Sources with page numbers from bundled models: {app:compunity}. Scanned PDFs and photos with OCR: {app:hilbertraum} and {app:knovum}.',
      'Transcripts and documents in one app, for macOS 26: {app:lyonesse}.',
      'Another device: see the [Windows list](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and the [Android list](/power-local-llm/best-local-chat-with-documents-apps-for-android).',
      'Paid app with page citations; cloud AI by default, local AI by choice: {app:elephas}.',
    ],
  },
  which: {
    title: 'Pick by Chip and File Type First, Then by Price and Extras',
    text: '**Check whether your Mac has an Intel or an Apple silicon chip, then match the file types you need and choose by how you want to pay.** The parent page, [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag), compares three desktop apps; each line below names the app on this page to try first.',
    items: [
      '**An Intel Mac:** the makers list Intel support for {app:anythingllm}, {app:qube} and {app:knovum}, while {app:erudi}, {app:compunity}, {app:mortise} and {app:hilbertraum} list Apple silicon only.',
      '**A free, open-source app:** {app:anythingllm}, {app:erudi}, {app:knovum} or {app:hilbertraum}. **A one-time purchase with no subscription:** {app:mortise}.',
      '**Office files and spreadsheets:** {app:erudi} lists .docx, .xlsx and .csv, and {app:mortise} lists Word, PowerPoint, Excel and CSV files.',
      '**Scanned PDFs and photos:** {app:hilbertraum} and {app:knovum} list OCR; check any other app with one scanned file before you rely on it.',
      '**Transcripts and documents together:** {app:lyonesse}, which needs macOS 26 or later.',
      '**A paid app with page citations, on Mac or Windows:** {app:elephas}; switch it to Local AI, because the maker’s cloud is the default.',
      '**General chat on a Mac, where documents are one feature among many:** the [Mac app list](/power-local-llm/best-local-llm-apps-mac).',
    ],
  },
  picks: [
    {
      slug: 'anythingllm',
      role: 'Free All-in-One Desktop App for Intel and Apple Silicon',
      bestFor: 'Intel and Apple silicon Macs',
      why: '**AnythingLLM is a free, MIT-licensed desktop app for Mac, Windows and Linux where you add documents to a workspace and chat with them.** [The maker’s desktop page](https://anythingllm.com/desktop) lists installers for Apple silicon and Intel Macs and says the app does not phone home, and the [README](https://github.com/Mintplex-Labs/anything-llm) lists a built-in local model engine and a native embedder, with Ollama and LM Studio as options.',
      skip: 'Skip it if you want to point an app at one folder and ask, because AnythingLLM organises documents into workspaces that you create and fill first. The app can also connect cloud model providers, which the Runs column shows as Hybrid, so check which model you select.',
    },
    {
      slug: 'erudi',
      role: 'Free Open-Source App That Reads a Whole Folder',
      bestFor: 'Folders with cited excerpts',
      why: '**Erudi is a free, MIT-licensed desktop app that downloads open models, runs them on your computer and answers from your documents.** [The maker’s page](https://www.erudi.app/open-source/desktop) lists .pdf, .docx, .xlsx, .csv, .txt and .md files or a whole folder, says each answer cites the excerpt it came from, and lists macOS 14 or later on Apple silicon.',
      skip: 'Skip it if you have an Intel Mac, because [the maker’s page](https://www.erudi.app/open-source/desktop) says Intel is not supported. The page also says an update check and a fetch of generation defaults leave the machine, and it recommends 16 GB of unified memory.',
    },
    {
      slug: 'mortise',
      role: 'One-Time-Purchase App With Page and Slide Citations',
      bestFor: 'No subscription, Office files',
      why: '**Mortise is a one-time-purchase app for iPhone, iPad and Mac that runs curated open models on the device and answers questions about PDF, Word, PowerPoint, Excel and CSV files.** Its [App Store page](https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148) says answers cite the page or slide, that the Mac app needs macOS 14 or later and an M1 chip or newer, and “One purchase. No subscription.”',
      skip: 'Skip it if you want a free app or have an Intel Mac. The page also lists optional Wikipedia and Wikidata lookups, which it says are off by default, so leave them off if you want document questions to stay on the Mac.',
    },
    {
      slug: 'compunity',
      role: 'Desktop App With Bundled Models and Page-Number Sources',
      bestFor: 'Sources with page numbers',
      why: '**Compunity is a desktop app that answers questions about your own files with sources, using open-weight models on your computer.** [The maker’s site](https://compunity.ai/en/) lists Windows, Linux and macOS 14 or later on Apple silicon, says answers name the file and the page number, and says the models are a one-time download of a few gigabytes that then run offline.',
      skip: 'Skip it if you have an Intel Mac, because [the maker’s site](https://compunity.ai/en/) says Intel Macs are not supported. The site names English and German, and the app has a free tier and a paid Pro tier, so check the limits in the review.',
    },
    {
      slug: 'qube',
      role: 'Open-Source App With a Document Library and Inspectable Retrieval',
      bestFor: 'Numbered answers you can inspect',
      why: '**Qube is an open-source desktop assistant with a Library that takes in PDFs, EPUBs and text files and gives numbered, cited answers.** Its [README](https://github.com/dagaza/Qube) lists macOS 12 or later on Apple silicon or Intel, installation through a Homebrew tap or a .dmg, a built-in GGUF engine that uses Metal on a Mac or a connection to LM Studio or Ollama, and a view of what was retrieved.',
      skip: 'Skip it if your Mac has less than 16 GB of memory, because the README lists 16 GB as the minimum. The README says the .dmg is not signed, so macOS may ask you to approve it under Privacy & Security, and [the maker’s site](https://www.qubeapp.eu/) mentions Free and Pro tiers.',
    },
    {
      slug: 'knovum',
      role: 'Open-Source Workspace With Page-Cited Answers and OCR',
      bestFor: 'PDFs, scans and recordings together',
      why: '**Knovum is a free, MIT-licensed desktop workspace for notes, PDFs and recordings where answers cite their source location.** [The maker’s site](https://knovum.app) lists macOS 14 or later on Apple silicon and Intel, says answers carry markers such as page numbers for PDFs and timestamps for audio, and lists OCR for scanned PDFs and whiteboard photos.',
      skip: 'Skip it if you want a plain chat window, because it is a notes and research workspace. The site gives no full list of file types for document chat, mentions cloud providers as bring-your-own-key options, and says current builds are not signed or notarized, so macOS asks you to approve the app.',
    },
    {
      slug: 'hilbertraum',
      role: 'Portable App With OCR for Scanned PDFs',
      bestFor: 'Scanned PDFs, 8 GB Macs',
      why: '**HilbertRaum is a free, GPL-licensed portable app where you import PDFs, Word and text files and ask questions with cited answers.** Its [README](https://github.com/HilbertraumAI/HilbertRaum) lists a macOS build for Apple silicon, OCR for scanned PDFs and photos, a minimum of 8 GB of RAM, and says the app can run offline after setup and has no telemetry.',
      skip: 'Skip it if you have an Intel Mac, because the README lists only an Apple silicon build for macOS. The README says the builds are not signed, so macOS may show a Gatekeeper warning on first launch, and each model you download carries its own licence.',
    },
    {
      slug: 'lyonesse',
      role: 'Transcription App With Document Questions for macOS 26',
      bestFor: 'Transcripts and PDFs together',
      why: '**Lyonesse is an offline transcription and notes app for iPhone, iPad and Mac that also answers questions about PDF, Word, Excel and PowerPoint files and images.** Its [App Store page](https://apps.apple.com/us/app/id6754086711) lists search across notes, transcripts, PDFs and images with citations, and macOS 26.0 or later for the Mac app.',
      skip: 'Skip it if your Mac runs a macOS older than 26, or if you do not want iCloud sync, which the page says is on by default. It has a free tier and a subscription or lifetime purchase, according to the page.',
    },
    {
      slug: 'dognugget',
      role: 'Office App That Opens the Page Behind an Answer',
      bestFor: 'Small office files, page check',
      why: '**DogNugget is a closed-source app for property management, contractor and accounting offices that answers from your files and opens the page behind an answer.** [The maker’s site](https://dognugget.app/) lists macOS 14 or later with an Apple chip or Intel, says the AI runs on your computer and prices an office pack at $199 once for up to 10 computers.',
      skip: 'Skip it if you want a free or open-source app or a trial copy. [The setup docs](https://dognugget.app/docs) say the app checks its licence code online at first start and now and then, and an Intel Mac is slower.',
    },
      {
      slug: 'elephas',
      role: 'Paid App With Page Citations, Cloud by Default',
      bestFor: 'Cited answers, paid app',
      why: '**Elephas is a closed-source, paid app that answers questions about your files on a Mac with Apple silicon and macOS 14 or later, quoting the passage with its page, slide or sheet, according to [its maker](https://elephas.app).** Its [documentation](https://elephas.app/docs/ai-options/choose-a-local-model) describes a local AI mode with Qwen models that you select in settings.',
      skip: 'The maker’s cloud AI is the default: in that mode your question and the relevant passages are sent to it, so select Local AI under Settings > AI before adding private files if they must stay on your computer. Skip it if you want a free or open-source app, or one that never needs the internet: sign-in and the plan check require a connection.',
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, File Type, Price and Where the Work Runs',
    items: [
      '**Check your chip first.** The makers state their own limits: AnythingLLM, Qube, Knovum and DogNugget list Intel Macs, while Erudi, Compunity, Mortise and HilbertRaum list Apple silicon only, and Lyonesse needs macOS 26. Elephas lists Apple silicon with macOS 14 or later.',
      '**Match the app to your file types.** Erudi lists .pdf, .docx, .xlsx, .csv, .txt and .md files, Mortise lists PDF, Word, PowerPoint, Excel and CSV, and Qube lists PDFs, EPUBs and text.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; Mortise is a one-time purchase according to its App Store page.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid; AnythingLLM and Knovum can also connect cloud providers, so look at the model you select before you rely on it. Elephas uses the maker’s cloud by default, so select Local AI there.',
      '**Plan for the first model download and your memory.** Erudi recommends 16 GB of unified memory, Qube lists 16 GB as the minimum and HilbertRaum lists 8 GB, so check the page for your app.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Chat-With-Documents Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged document chat and whose record lists Mac under platforms. It leaves out apps whose main job is something else, such as presentations, office suites, legal review, file organising or notes, and developer frameworks and servers. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, docs or App Store page, linked in the picks, including the chips and file types they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”, and an app whose maker page does not state a Mac build is not a pick.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming every Mac app runs on an Intel Mac.** Erudi, Compunity, Mortise and HilbertRaum list Apple silicon only, so check the chip before you download.',
      '**Expecting a large model to run in little memory.** Erudi recommends 16 GB of unified memory and Qube lists 16 GB as the minimum, so check your Mac’s memory against the page of the app.',
      '**Assuming scanned PDFs work like text PDFs.** A scanned page is an image, and only some makers, such as Knovum and HilbertRaum, list OCR, so test one scanned file before you rely on an app for scans.',
      '**Assuming “local” applies to every setting.** Check the Runs column and the model setting: AnythingLLM and Knovum can also connect cloud providers, and a cloud model receives the text you send it. Elephas uses the maker’s cloud by default, so select Local AI there.',
      '**Trusting an answer without opening the source file.** Even apps that cite a page can misread a table or a passage, so check important numbers and quotes against the original, and be careful with documents that contain other people’s personal data. This page is general information, not legal advice.',
      '**Skipping the maker’s steps for unsigned apps.** Several makers say their Mac builds are not signed or notarized, so download only from the maker’s own page or repository and follow its instructions to open the app.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best Mac app to chat with your documents locally?', a: 'It depends on your chip, your file types and how you want to pay. AnythingLLM is the free all-in-one pick for Intel and Apple silicon Macs, Erudi reads whole folders, Mortise is a one-time purchase, and Knovum and HilbertRaum list OCR. The picks above give the reason for each.' },
      { q: 'Do these apps work without internet?', a: 'The makers of Erudi, Compunity and HilbertRaum say the app works offline once the models are downloaded. A model download, an update check or an optional cloud provider needs a connection, and the Runs column shows Local or Hybrid. To check your own setup, switch the network off after the download and ask one question. Elephas needs a connection for sign-in and plan checks, and its default mode uses the maker’s cloud.' },
      { q: 'Which of these Mac apps are free?', a: 'AnythingLLM, Erudi, Knovum and HilbertRaum are listed as free. Compunity, Qube and Lyonesse are listed as freemium, and Mortise is a paid one-time purchase. Check each review for limits and optional paid parts. DogNugget is paid once per office pack. Elephas is a paid app.' },
      { q: 'Which file types can I ask questions about?', a: 'It depends on the app. Erudi lists .pdf, .docx, .xlsx, .csv, .txt and .md, Mortise lists PDF, Word, PowerPoint, Excel and CSV, Qube lists PDFs, EPUBs and text, and Lyonesse lists PDF, Word, Excel, PowerPoint and images. Check the maker page linked in each pick for your own files. Elephas lists PDF, Office files, Markdown, text, CSV, HTML, EPUB and images of text.' },
      { q: 'Which of them run on an Intel Mac?', a: 'AnythingLLM, Qube, Knovum and DogNugget list Intel Macs. Erudi, Compunity, Mortise and HilbertRaum list Apple silicon only, and Lyonesse needs macOS 26 or later. Check the maker page again before you download, because support can change. Elephas lists Apple silicon with macOS 14 or later.' },
      { q: 'How much memory do I need?', a: 'It depends on the app and the model. Erudi recommends 16 GB of unified memory, Qube lists 16 GB as the minimum, and HilbertRaum lists 8 GB. The maker pages linked in each pick give the figures.' },
      { q: 'How is this different from the desktop apps on the parent page?', a: 'The parent page, [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag), compares AnythingLLM, LM Studio and Jan on desktops in general. This page lists apps that state a macOS build, and AnythingLLM is the one app on both.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, docs or App Store page, linked from its pick and from its PromptQuorum review.',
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
      '[Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and [for Android](/power-local-llm/best-local-chat-with-documents-apps-for-android): the sibling lists for other devices.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour lists for finding things in files and reading scans.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps), [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps) and [Best Local RAG Tools](/local-llms/best-local-rag-tools): notes, general chat and developer tools.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): general chat apps for Mac, where document chat is one feature among many.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Document chat', 'Mac', 'Retrieval-augmented generation'],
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
  slug: 'best-local-chat-with-documents-apps-for-mac',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'local-ai-app-with-built-in-rag',
  roundup: {
    cats: ['document-pdf-chat'],
    plat: 'mac',
    exclude: ['presenton', 'genoffice', 'guaardvark', 'stratosort', 'rag-assistant-for-zotero', 'synthadoc', 'stella', 'return-editor', 'newelle', 'solomd', 'local-ai-notes', 'morphik-core', 'openrag', 'quivr'],
  },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
