import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-chat-with-documents-apps-for-android/de'
import { copy as fr } from './best-local-chat-with-documents-apps-for-android/fr'
import { copy as ja } from './best-local-chat-with-documents-apps-for-android/ja'
import { copy as zh } from './best-local-chat-with-documents-apps-for-android/zh'
import { copy as es } from './best-local-chat-with-documents-apps-for-android/es'
import { copy as pt } from './best-local-chat-with-documents-apps-for-android/pt'
import { copy as ar } from './best-local-chat-with-documents-apps-for-android/ar'
import { copy as ko } from './best-local-chat-with-documents-apps-for-android/ko'

// Sub-list of local-ai-app-with-built-in-rag (chat with your documents), wave 3: "which app should I pick to ask my own files on an Android phone?"
// The parent is an existing hand-written 3-app desktop comparison (AnythingLLM, LM Studio, Jan); this list is about phone apps only.
// Picks checked on the maker's own page, README or store listing on 2026-12-26. Not picks: Honey LLM (Play listing could not be opened, policy silent on documents),
// SoloMD (Android document chat not stated), Synaplan (Android app is a client for a Synaplan server), Caelum (no update since 2025-08-14).
export const en: ListCopy = {
  title: 'Best Local Chat With Documents Apps for Android: 8 Picks for Asking Your Files on a Phone',
  seoTitle: 'Best Chat With Documents Apps for Android: 8 Picks',
  metaDescription: 'Eight Android apps that answer questions about your PDFs and files on the phone: Private Mind, ToolNeuron, LM Playground and more. File types, versions.',
  twitterDescription: 'Which Android app should you pick to chat with your own PDFs and files? Eight apps compared by file types, Android version and price, with facts from the maker pages and app records.',
  intro: 'Eight apps cover the main ways to ask questions about your own files on an Android phone: {app:private-mind}, {app:toolneuron}, {app:lm-playground}, {app:memoryai}, {app:anythingllm-mobile}, {app:off-grid-ai}, {app:kernelai} and {app:localai-apexcreator}. This list is about phones; for the desktop apps behind the same idea, see [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag) and the [Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) lists. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Android apps tagged document chat.',
  audience: 'Android users who want to ask questions about their own PDFs and files and prefer a model that runs on the phone',
  readTime: '7 min read',
  primaryTerm: 'chat with documents apps for Android',
  targetKeywords: ['chat with pdf android offline', 'chat with documents android', 'offline pdf chat app android', 'local ai pdf reader android', 'on-device document q&a android', 'ask questions about files android ai', 'private ai chat with files android', 'rag app android'],
  leadAnswerBlock: '**Start with Private Mind, an open-source app whose maker says document questions and embeddings run on the phone and every answer links back to its passage. Pick ToolNeuron if you need Word, Excel or PowerPoint files.** For big libraries, see the [Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) lists.',
  quickAnswer: {
    question: 'What is the best Android app to chat with your documents locally?',
    answer: 'It depends on your file types and your Android version. Private Mind is the open-source pick with passage links, ToolNeuron the one with the longest file list, MemoryAI and KernelAI the free apps for older Android versions, and AnythingLLM Mobile the one that can pair with a desktop AnythingLLM workspace.',
    bullets: [
      'Open source with passage links: Private Mind. Word, Excel and PowerPoint files: ToolNeuron.',
      'On-device passage search with Android 11 or newer: LM Playground. Android 9 or newer, no subscription: MemoryAI.',
      'Android 7 or newer: KernelAI. A phone model that can pair with desktop AnythingLLM: AnythingLLM Mobile.',
      'The same app on phone and computer: Off Grid AI. Excel and CSV files with an optional paid upgrade: LocalAI.',
      'Long PDFs and big folders are easier on a computer: see the [Mac list](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and the [Windows list](/power-local-llm/best-local-chat-with-documents-apps-for-windows).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Android apps are picked by file types, minimum Android version, price and where the work runs, with platforms, price and licence read from each app’s directory record.',
    plain: 'Chatting with documents means you add a PDF or another file and ask questions that the app answers from its text. “Local” means the app does that work on your own phone with a downloaded model instead of sending your files to a web service. Some apps also offer optional cloud providers, so check the Runs column.',
    items: [
      'Open source with passage links: {app:private-mind}. The longest file list, including Word, Excel and PowerPoint: {app:toolneuron}.',
      'Document questions with an on-device embedding model: {app:lm-playground}. Older Android versions: {app:memoryai} and {app:kernelai}.',
      'A phone model that can pair with desktop AnythingLLM: {app:anythingllm-mobile}. The same app on phone and computer: {app:off-grid-ai}.',
      'Excel and CSV files from an app with an optional paid upgrade: {app:localai-apexcreator}.',
      'Big libraries and long PDFs are easier on a computer: see the [Mac list](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and the [Windows list](/power-local-llm/best-local-chat-with-documents-apps-for-windows).',
    ],
  },
  which: {
    title: 'Pick by File Type and Android Version First, Then by Price and Extras',
    text: '**Check which file types you need and which Android version your phone runs, then choose by how you want to pay.** This page covers Android phones only; the parent page, [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag), compares three desktop apps, and each line below names the app to try first.',
    items: [
      '**Open source, with answers that link back to the passage:** {app:private-mind}. **The longest file list, with Word, Excel and PowerPoint:** {app:toolneuron}.',
      '**An older phone:** the makers list Android 7.0 or later for {app:kernelai} and Android 9 or later for {app:memoryai}, while {app:lm-playground} lists Android 11 and {app:toolneuron} Android 12.',
      '**Your phone together with a desktop AnythingLLM workspace:** {app:anythingllm-mobile}. **The same app on phone and computer:** {app:off-grid-ai}.',
      '**Excel and CSV files from an app with an optional paid upgrade:** {app:localai-apexcreator}.',
      '**Many documents or long PDFs:** use a computer: the [Mac list](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and the [Windows list](/power-local-llm/best-local-chat-with-documents-apps-for-windows) are the siblings of this page.',
      '**General chat on Android, where documents are one feature among many:** the [Android app list](/power-local-llm/best-local-llm-apps-android).',
    ],
  },
  picks: [
    {
      slug: 'private-mind',
      role: 'Open-Source Document Q&A With Passage Links',
      bestFor: 'Passage links, open source',
      why: '**Private Mind is an open-source app for Android and iPhone where you attach a file, ask about it and get an answer that links back to the passage it came from.** According to [the maker’s site](https://privatemind.swmansion.com) it reads PDF, TXT, Markdown, HTML and CSV files, runs retrieval and embeddings on the phone, downloads open-weight models once, and needs no account.',
      skip: 'Skip it if you need Word, Excel or PowerPoint files, because [the maker’s site](https://privatemind.swmansion.com) lists PDF, TXT, Markdown, HTML and CSV. The [GitHub page](https://github.com/software-mansion-labs/private-mind) adds that each downloadable model has its own licence.',
    },
    {
      slug: 'toolneuron',
      role: 'Open-Source App With the Longest File List',
      bestFor: 'Word, Excel and PowerPoint files',
      why: '**ToolNeuron is an open-source Android app that chats with local models and runs retrieval over your own files.** Its [README](https://github.com/Siddhesh2377/ToolNeuron) lists PDF, DOCX, XLSX, PPTX, ODT, EPUB, RTF, Markdown, HTML, JSON, XML, CSV and TXT, says models, chats and documents stay on the phone, and links Google Play and GitHub Releases as install routes.',
      skip: 'Skip it if your phone runs Android 11 or older, because the README sets Android 12 (API level 31) as the minimum. The README does not describe how retrieval and embeddings run, so test a large file before you rely on it.',
    },
    {
      slug: 'lm-playground',
      role: 'Open-Source App With On-Device Passage Search',
      bestFor: 'Search by meaning on the phone',
      why: '**LM Playground is an open-source app for Android, iPhone and iPad that runs GGUF models and can answer from files you attach.** Its [README](https://github.com/andriydruk/LMPlayground) lists document Q&A for PDF, Word, EPUB, HTML, Markdown and plain-text files and says on-device semantic search with EmbeddingGemma passes the most relevant passages to the chat model you choose.',
      skip: 'Skip it if your phone runs Android 10 or older, because [the maker’s site](https://lmplayground.app) lists Android 11 or newer. The pages read for this list do not say whether answers show the source page, so test it on a file you know.',
    },
    {
      slug: 'memoryai',
      role: 'Free App for PDF, Text and Markdown Files and Photos',
      bestFor: 'Older phones, no subscription',
      why: '**MemoryAI is a free app where you add PDF, TXT and MD files or photos and ask questions about them.** [The maker’s site](https://alessandrofacchini.github.io/memoryai/) says the files are read on the phone, that chat and document questions work without a connection once a model is downloaded, that Android 9 or later is needed, and that there is no subscription, in-app purchase or advertising.',
      skip: 'Skip it if you need Word or Excel files, because the site names PDF, TXT and MD, and photo questions need a model that supports images. The site also says models need a few gigabytes of storage to start, so check your free space first.',
    },
    {
      slug: 'anythingllm-mobile',
      role: 'Phone Model With an Optional Link to Desktop AnythingLLM',
      bestFor: 'Phone plus desktop workspace',
      why: '**AnythingLLM Mobile is an Android-only app that can run a small model on the phone and take PDF, Word, Excel, PowerPoint and text files into a chat.** [The maker’s docs](https://docs.anythingllm.com/mobile/overview) describe an optional pairing with AnythingLLM Desktop or a self-hosted instance for full workspaces and document chat, and [the app page](https://anythingllm.com/mobile) lists Google Play or a direct APK as install routes.',
      skip: 'Skip it if you need to know that documents are parsed on the phone: [the app page](https://anythingllm.com/mobile) says documents get parsed when shared into a chat but not where. It also names cloud providers as an option, so check which model you select.',
    },
    {
      slug: 'off-grid-ai',
      role: 'Cross-Platform App With a Knowledge Base per Project',
      bestFor: 'Same app on phone and computer',
      why: '**Off Grid AI is a local AI app for Android, iPhone, Mac, Windows and Linux that lets you upload PDFs and text documents to a project’s knowledge base.** Its [README](https://github.com/alichherawalla/off-grid-mobile-ai) says documents are chunked and embedded on the device with a bundled MiniLM model and that PDFs, code files and CSVs can be attached to a conversation; [the maker’s site](https://getoffgridai.co) lists Google Play for Android.',
      skip: 'Skip it if you want an app with no paid tier, because [the maker’s site](https://getoffgridai.co) lists paid Pro options next to the free app. The README does not say which document features the Android app has, so check the app.',
    },
    {
      slug: 'kernelai',
      role: 'Free App That Takes PDF, Word and Spreadsheet Files',
      bestFor: 'Android 7 and newer',
      why: '**KernelAI is a free chat app for Android with a Documents feature: attach a PDF, a Word file or a spreadsheet and ask about it.** [The maker’s site](https://kernelai.app) says nothing is uploaded, that it works without a connection once a model is downloaded, that it runs on Android 7.0 or later, and that current features are free with no subscription, usage cap or account.',
      skip: 'Skip it if you need to know how documents work on Android: the page describes the Documents feature for the app as a whole and does not break it out by platform. It also names no source citations, so check answers against the file.',
    },
    {
      slug: 'localai-apexcreator',
      role: 'Free App With Document Chat and an Optional Upgrade',
      bestFor: 'Excel and CSV files',
      why: '**LocalAI: Offline AI Chat LLM is an Android app from Apex Creators with chat over PDF, Word, Excel, CSV and text files.** The maker’s [privacy policy](https://weareapexcreators.github.io/policies/llm-pp.txt) says document parsing and inference happen on the device and that files are not uploaded to its servers, and the [Google Play listing](https://play.google.com/store/apps/details?id=com.ApexCreator.localaiapp) is the install route.',
      skip: 'Skip it if you want no paid tier and no cloud option: the listing describes an optional Supporter upgrade, and the privacy policy says prompts go straight to a cloud provider if you add one.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by File Type, Android Version, Price and Where the Work Runs',
    items: [
      '**Check your Android version first.** The makers state their own limits: KernelAI lists Android 7.0, MemoryAI Android 9, LM Playground Android 11 and ToolNeuron Android 12.',
      '**Match the app to your file types.** Private Mind lists PDF, TXT, Markdown, HTML and CSV, MemoryAI lists PDF, TXT and MD, and ToolNeuron’s README adds DOCX, XLSX, PPTX and EPUB.',
      '**Decide how you want to pay.** The Price column shows free or freemium; Off Grid AI and LocalAI list paid options next to a free app, according to their makers.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and several makers name optional cloud providers, so look at the model you select before you rely on it.',
      '**Plan for the first model download and the storage it needs.** Local apps download a model once, and MemoryAI says models take a few gigabytes to start, so download on Wi-Fi and check your free space.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Android Chat-With-Documents Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged document chat and whose record lists Android under platforms, plus KernelAI and Off Grid AI, which have document features but a different main tag. It leaves out apps whose Android app only connects to a server or does not state document chat on Android. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, docs or store listing, linked in the picks, including the file types and Android versions they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”, and an app whose maker page does not state document chat on Android is not a pick.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting a large model to run on any phone.** Models run in the phone’s memory and take storage, and the makers state Android minimums, so check the version and free space before you download a model.',
      '**Assuming scanned PDFs work like text PDFs.** A scanned page is an image, and the file lists on the maker pages name document formats, so test one scanned file before you rely on an app for scans.',
      '**Assuming “local” applies to every setting.** Check the Runs column and the model setting: [AnythingLLM Mobile’s page](https://anythingllm.com/mobile) names cloud providers as an option, and [LocalAI’s privacy policy](https://weareapexcreators.github.io/policies/llm-pp.txt) says prompts go to a cloud provider you add.',
      '**Treating a server client as a phone app.** Some Android apps only connect to a server you run, as [Synaplan’s docs](https://docs.synaplan.com/) say of its apps; this list is about apps whose maker describes document questions on the phone.',
      '**Trusting an answer without opening the source file.** Even apps that link to a passage can misread a table or a page, so check important numbers and quotes against the original, and be careful with documents that contain other people’s personal data. This page is general information, not legal advice.',
      '**Downloading the first model on mobile data.** Local apps fetch a model on first use, so download it on Wi-Fi and test one question with the network off.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best Android app to chat with your documents locally?', a: 'It depends on your file types and your Android version. Private Mind is the open-source pick with passage links, ToolNeuron has the longest file list, MemoryAI and KernelAI list older Android versions, and AnythingLLM Mobile can pair with a desktop workspace. The picks above give the reason for each.' },
      { q: 'Do these apps work without internet?', a: 'The makers of Private Mind, MemoryAI, KernelAI and LM Playground say the app works without a connection once a model is downloaded. A model download, an app update or an optional cloud provider needs a connection, and the Runs column shows Local or Hybrid. To check your own setup, switch the network off after the download and ask one question.' },
      { q: 'Which of these Android apps are free?', a: 'Private Mind, ToolNeuron, LM Playground, MemoryAI, AnythingLLM Mobile and KernelAI are listed as free. Off Grid AI and LocalAI are listed as freemium, with paid options next to a free app according to their makers. Check each review for limits and optional paid parts.' },
      { q: 'Which file types can I ask questions about?', a: 'It depends on the app. Private Mind lists PDF, TXT, Markdown, HTML and CSV, MemoryAI lists PDF, TXT and MD plus photos, LM Playground lists PDF, Word, EPUB, HTML, Markdown and plain text, and ToolNeuron’s README lists the longest set, including DOCX, XLSX and PPTX. Check the maker page linked in each pick for your own files.' },
      { q: 'Can a phone handle long PDFs?', a: 'The maker pages read for this list do not state document size limits, so try your own file. Long documents depend on the model you download and on your phone’s memory, and a computer is easier for big libraries; see the [Mac list](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and the [Windows list](/power-local-llm/best-local-chat-with-documents-apps-for-windows).' },
      { q: 'Is there an iPhone version of these apps?', a: 'Private Mind’s site lists the App Store and Google Play, LM Playground’s README names Android, iPhone and iPad, and Off Grid AI’s site lists both stores. AnythingLLM Mobile is Android-only according to its docs. For general iPhone apps, see the [iPhone app list](/power-local-llm/best-local-llm-apps-iphone).' },
      { q: 'How is this different from the desktop apps for chatting with documents?', a: 'Desktop apps can use larger models and index whole folders, while phone apps are limited by the phone’s memory and storage. The parent page, [local AI apps with built-in RAG](/power-local-llm/local-ai-app-with-built-in-rag), compares AnythingLLM, LM Studio and Jan on a computer.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, docs, privacy policy or store listing, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local Chat With Documents Apps](/power-local-llm/best-local-chat-with-documents-apps): the main list for computer and phone.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat apps and vector databases side by side.',
      '[Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): the parent page, a comparison of three desktop apps for chatting with your files.',
      '[Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows): the sibling lists for computers.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour lists for finding things in files and reading scans.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps), [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps) and [Best Local RAG Tools](/local-llms/best-local-rag-tools): notes, general chat and developer tools.',
      '[Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android): general chat apps for Android, where document chat is one feature among many.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Document chat', 'Android', 'Retrieval-augmented generation'],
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
  slug: 'best-local-chat-with-documents-apps-for-android',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'local-ai-app-with-built-in-rag',
  roundup: { cats: ['document-pdf-chat'], plat: 'android', include: ['kernelai', 'off-grid-ai'], exclude: ['solomd', 'synaplan'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
