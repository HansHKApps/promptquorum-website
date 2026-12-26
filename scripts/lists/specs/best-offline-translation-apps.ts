import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-translation-apps/de'
import { copy as fr } from './best-offline-translation-apps/fr'
import { copy as ja } from './best-offline-translation-apps/ja'
import { copy as zh } from './best-offline-translation-apps/zh'
import { copy as es } from './best-offline-translation-apps/es'
import { copy as pt } from './best-offline-translation-apps/pt'
import { copy as ar } from './best-offline-translation-apps/ar'
import { copy as ko } from './best-offline-translation-apps/ko'

// List #11 (wave 1): translation. Question answered: "which translation app should I pick to translate text, documents or speech on my own device without a cloud service?"
// Apps that mainly make video subtitles or dubbing, and plain speech-to-text apps, have their own lists; models for translation are covered by the Prompt Bites page on local LLMs for translation.
export const en: ListCopy = {
  title: 'Best Offline Translation Apps: 8 Picks for Text, Documents and Speech',
  seoTitle: 'Best Offline Translation Apps for Text, Documents, Speech',
  metaDescription: 'Eight apps that translate text, documents and speech on your own device: Linguist, Ratica, Sokuji, LibreTranslate and more. Platforms, price, licence.',
  twitterDescription: 'Which translation app should you pick to translate on your own device? Eight apps for web pages, screens, books, speech and code, with price, platforms and licence from the app records.',
  intro: 'Eight apps cover most ways to translate on your own device: {app:linguister}, {app:click-n-translate}, {app:ratica}, {app:translate-books-with-llms}, {app:on-device-ai-translator}, {app:sokuji}, {app:libretranslate} and {app:argos-translate}. This list tells you which one to pick for web pages, text on your screen, documents, an iPhone, live speech or your own code. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged translation.',
  audience: 'People who want to translate web pages, screen text, books, PDFs or speech on their own computer, phone or server instead of sending the text to a cloud translation service',
  readTime: '8 min read',
  primaryTerm: 'offline translation apps',
  targetKeywords: ['offline translation app', 'offline translator app', 'offline ai translator', 'offline translator for windows', 'translate pdf offline', 'self hosted translation', 'local translation app', 'offline translation software'],
  leadAnswerBlock: '**Pick by what you translate: Linguist for web pages in your browser, Click\'n\'Translate for text on your screen, Ratica or TranslateBooksWithLLMs for books and PDFs, Sokuji for live speech and On-Device AI Translator on an iPhone.** According to their makers, all eight can translate on your own device with a downloaded model, but some use an online engine until you switch, so check the setting before you translate anything private.',
  quickAnswer: {
    question: 'What is the best offline translation app?',
    answer: 'It depends on what you translate and on which device. Linguist is the pick for web pages, Click\'n\'Translate for text on your screen, Ratica and TranslateBooksWithLLMs for books and PDFs, and Sokuji for live speech. On-Device AI Translator covers the iPhone, and LibreTranslate and Argos Translate are for your own server or code.',
    bullets: [
      'Web pages in Chrome or Firefox: Linguist (free, open source; the offline translator is opt-in).',
      'Text on your screen, on desktop and Android: Click\'n\'Translate (free, GPL-3.0; offline translation needs a model download).',
      'PDF books: Ratica (free, AGPL-3.0). EPUB, DOCX, TXT and SRT files: TranslateBooksWithLLMs (free, AGPL-3.0).',
      'Live speech: Sokuji (free, AGPL-3.0). iPhone: On-Device AI Translator (freemium).',
      'Your own server or code: LibreTranslate (free, AGPL-3.0) or Argos Translate (free, MIT).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight translation apps are picked by what you translate and where it should run, with price, platforms and licence read from each app’s directory record.',
    plain: 'A translation app turns text, documents or speech into another language. “Offline” here means the translation step runs on your own computer, phone or server with a model you download first. Several apps use an online engine by default, so check the Runs column and the engine setting.',
    items: [
      'Web pages: {app:linguister} (Chrome and Firefox). Text on your screen: {app:click-n-translate} (Windows, macOS, Linux, Android).',
      'Documents: {app:ratica} for PDF books, {app:translate-books-with-llms} for EPUB, DOCX, TXT and SRT files.',
      'Speech: {app:sokuji} for live meetings. iPhone: {app:on-device-ai-translator}.',
      'Your own server or code: {app:libretranslate} or {app:argos-translate}.',
      'Video subtitle and dubbing tools and plain transcription apps are different jobs; this list covers text, documents and speech.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by what you translate first, then by the device it should run on.** Each line names the app to try first.',
    items: [
      '**Web pages and selected text in a browser:** {app:linguister}.',
      '**Text on your screen, in games, images or files:** {app:click-n-translate}. **On a Mac, with a dictionary and screenshot OCR:** {app:easydict}.',
      '**PDF books that keep their page layout:** {app:ratica}. **EPUB, DOCX, TXT and subtitle files:** {app:translate-books-with-llms}. **Scientific PDFs with formulas:** {app:pdfmathtranslate-next}.',
      '**Live speech in a meeting:** {app:sokuji}. **Live subtitles for whatever your computer plays:** {app:tomoru}.',
      '**An iPhone:** {app:on-device-ai-translator}.',
      '**Your own translation server or scripts:** {app:libretranslate} for a web interface and API, {app:argos-translate} for Python and the command line.',
      '**Manga, visual novels or subtitle files for a media library:** these are narrower jobs, for example {app:koharu} for manga, {app:lunatranslator} for visual novels and {app:lingarr} for subtitle files; the table lists more.',
    ],
  },
  picks: [
    {
      slug: 'linguister',
      role: 'Browser Translator With an Opt-In Offline Mode',
      bestFor: 'Web pages in the browser',
      why: '**Linguist is a free, open-source browser extension for Chrome and Firefox that translates whole pages, selected text and subtitles.** Its built-in Bergamot translator runs on your device once you select it, and you can also connect a local LibreTranslate or Ollama server. It installs from the browser stores, so no terminal is needed.',
      skip: 'Skip it if you want offline translation without changing a setting: a fresh install translates in the cloud by default, and its built-in offline translator lists a short set of languages. Check your language pair in its review before you rely on it.',
    },
    {
      slug: 'click-n-translate',
      role: 'Screen Translator With On-Device Text Recognition',
      bestFor: 'Text on your screen',
      why: '**Click\'n\'Translate is a free, GPL-3.0 screen translator for Windows, macOS, Linux and Android: you draw a box around text on your screen and it translates it.** Text recognition runs on your device, and it also translates TXT, Markdown, DOCX, PDF, HTML and RTF files. For offline translation you download an Argos Translate or Hy-MT model first.',
      skip: 'Skip it if you want offline translation from the first click: Google Translate works without a key and online engines receive the text, and its product page gives no sizes for the offline models. Per its product page, Windows and Mac builds use a self-signed certificate, so security warnings are expected.',
    },
    {
      slug: 'ratica',
      role: 'PDF Book Translator That Keeps the Page Layout',
      bestFor: 'PDF books',
      why: '**Ratica is a free, AGPL-3.0 desktop app that translates PDF books on your own computer with a local Gemma model and keeps the original page layout.** It writes a translated PDF and an EPUB next to the original, can pause and resume a book, and runs on Windows, macOS and Linux.',
      skip: 'Skip it for scanned PDFs: its README says pages that are images are not translated yet. The first start downloads about 5 to 6 GB, and according to the maker the app is a beta and translation takes many hours without a suitable graphics card.',
    },
    {
      slug: 'translate-books-with-llms',
      role: 'Book and Subtitle Translator for Ollama',
      bestFor: 'EPUB, DOCX, TXT and SRT files',
      why: '**TranslateBooksWithLLMs is a free, AGPL-3.0 app that translates whole books and long documents (EPUB, DOCX, TXT, SRT) with a local Ollama model or a cloud LLM provider.** It keeps the formatting and resumes an interrupted job. It comes as a desktop app for Windows and macOS, a web interface and a command-line tool, and Linux runs it from source.',
      skip: 'Skip it if you want nothing online in the setup: it also works with cloud providers, so choose Ollama and check the Runs column. According to its review it comes from a single developer with no company behind it.',
    },
    {
      slug: 'on-device-ai-translator',
      role: 'On-Device Translator for the iPhone',
      bestFor: 'iPhone',
      why: '**On-Device AI Translator is a closed-source iPhone app that translates with models running on the phone, such as Tencent Hy-MT2, TranslateGemma and Qwen, after a one-time model download.** Its record lists 20 languages, and the app can replace the system translate sheet and adds two-way voice conversations. System Translation, which uses Apple’s built-in engine, is the free option, and in-app purchases unlock the AI models.',
      skip: 'Skip it on Android or Windows, since it is iPhone-only, or if you want open source code: the app is closed source from an individual developer. It needs iOS 18.4 or later, and the models it names carry their own licences.',
    },
    {
      slug: 'sokuji',
      role: 'Live Speech Translator for Meetings',
      bestFor: 'Live speech',
      why: '**Sokuji is an open-source (AGPL-3.0) app that translates speech live in both directions for bilingual meetings, as a translated voice or as subtitles.** It runs as a desktop app on Windows, macOS and Linux and as a Chrome and Edge extension. It works with cloud AI providers or, according to its maker, with on-device models that run without a network once downloaded.',
      skip: 'Skip it if you need a finished Android app: according to the maker’s download page, Android comes as an APK or a Google Play closed test, and PromptQuorum did not install any mobile app. Cloud providers are billed separately and receive what is said, and according to its review the current privacy policy says usage statistics and error reports are sent and the apps have no in-app switch to turn them off.',
    },
    {
      slug: 'libretranslate',
      role: 'Self-Hosted Translation Server With a Web UI and API',
      bestFor: 'Your own translation server',
      why: '**LibreTranslate is a free, AGPL-3.0 translation server you host yourself, with a web interface and a REST API for text, file and language-detection requests.** It translates with the Argos Translate engine and models you download. You install it with pip or Docker.',
      skip: 'Skip it if you want a double-click app: it needs a terminal and Python or Docker, and its docs list no hardware requirements. Its public website and paid API are a hosted service where text leaves your machine, and the AGPL-3.0 carries obligations if you modify it and offer it over a network.',
    },
    {
      slug: 'argos-translate',
      role: 'Offline Translation Library for Python and the Command Line',
      bestFor: 'Scripts and the command line',
      why: '**Argos Translate is a free, MIT-licensed translation library for Python and the command line that translates on your own computer with downloadable language packages.** You install one package per language direction, and where no direct pair exists it pivots through an intermediate language, which its documentation says costs some quality. LibreTranslate is built on it.',
      skip: 'Skip it if you want an app with a window: there is no installer, and the desktop GUI is a separate project that its review lists as last released in 2023. The first translation may still download sentence-splitting data, so prepare it while you are online.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with what you translate.** Web pages, screen text, books, speech and your own code are different tools; each pick’s line says which job it fits.',
      '**Check what “offline” covers.** Some apps translate on your device only after you select an offline engine and download its model, and until then they use an online service; read each skip line and the Runs column, which shows Local or Hybrid.',
      '**Check your language pair.** Each app lists its own languages, some offline engines cover only a short list, and Argos Translate, for example, installs one package per language direction; PromptQuorum has not compared translation quality, so try a sample of your own text.',
      '**Download the models while you are online.** Offline models are downloads, in some cases several gigabytes; fetch them first and then translate once with the network switched off.',
      '**Check the update date and the licence.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; licences range from MIT to AGPL-3.0, and models carry their own.',
    ],
  },
  all: {
    title: 'All {N} Translation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged translation. Many are narrower tools for manga, games, subtitles or one book format, or apps whose main job is another, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about translation quality, language-pair coverage or speed.',
      'An app is only listed with its own PromptQuorum review, and apps that work only through a cloud service are not listed. Apps with no dated update are shown without a date, never as “no update”. The tag also holds narrow tools for manga, games and subtitle files; this list picks apps for text, documents and speech.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming offline from the first start.** {app:linguister}, {app:click-n-translate} and {app:easydict} use an online engine by default according to their records; switch to an offline engine and translate once with the network off before you handle anything private.',
      '**Sending text to a hosted service by accident.** The public LibreTranslate website and its paid API are a hosted service, unlike a server you run yourself; point your apps at your own address.',
      '**Expecting the same languages offline as online.** Each app lists its own languages, and where no direct pair exists, Argos Translate pivots through an intermediate language, which its documentation says costs some quality.',
      '**Trusting machine translation for official documents.** Have a qualified person check legal, medical or contract text; PromptQuorum has not compared translation quality between these apps.',
      '**Starting a big job without checking format and disk space.** Ratica’s README says scanned PDFs are not translated yet and the first start downloads about 5 to 6 GB, so check both before you begin a book.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline translation app?', a: 'It depends on what you translate. Linguist fits web pages in Chrome or Firefox, Click\'n\'Translate text on your screen, Ratica and TranslateBooksWithLLMs books and PDFs, Sokuji live speech, and On-Device AI Translator an iPhone. For your own server or scripts, use LibreTranslate or Argos Translate.' },
      { q: 'Which translation apps work without an internet connection?', a: 'Apps with an offline mode translate on your device once you have downloaded a model: Ratica, On-Device AI Translator, LibreTranslate and Argos Translate are listed as Local, and TranslateBooksWithLLMs, Linguist, Click\'n\'Translate and Sokuji are Hybrid with offline engines you switch on. A Hybrid app can also use online services, and installing it and downloading models still needs the internet, so read the Runs column and the engine setting.' },
      { q: 'Which app translates PDFs and books?', a: 'Ratica translates text-based PDF books with a local model and keeps the page layout, but not scanned PDFs yet. TranslateBooksWithLLMs handles EPUB, DOCX, TXT and SRT files with Ollama or a cloud provider, and {app:pdfmathtranslate-next} targets scientific PDFs, although its default free engine is online. {app:dodari} also translates whole books with a local Gemma model or a cloud plan.' },
      { q: 'Which apps translate speech or conversations?', a: 'Sokuji translates speech live in both directions for bilingual meetings, as a translated voice or as subtitles. {app:tomoru} shows live bilingual subtitles for whatever your computer plays, and On-Device AI Translator adds two-way voice conversations on the iPhone. Each can use on-device models, but check its Runs column and engine setting.' },
      { q: 'Which translation apps work on a phone?', a: 'On-Device AI Translator runs its models on an iPhone. Click\'n\'Translate has an Android app that does text recognition on the phone and needs a downloaded model for offline translation. The table lists every tagged app that shows iOS or Android under Platforms.' },
      { q: 'Do I need to download models or language packs first?', a: 'Yes, for every offline engine. Argos Translate installs one language package per direction, Click\'n\'Translate needs an Argos Translate or Hy-MT model, and Ratica downloads an engine and model of about 5 to 6 GB on its first start, according to its README. Download them while you are online and translate once with the network switched off.' },
      { q: 'How accurate are these translations?', a: 'PromptQuorum did not run or benchmark these apps, so this page makes no accuracy claim, and quality depends on the model and the language pair. Try a sample of your own text, and have a qualified person check legal, medical or contract text.' },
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
      '[Local AI Translation Apps Compared](/power-local-llm/local-ai-translation-apps-compared): the guide that compares translation apps by documented features, price and licence, from web pages to subtitle files and games.',
      '[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared): for extracting text from documents before you translate them.',
      '[Best Local LLM for Translation Tasks](/prompt-bites/best-local-llm-for-translation): which local models translate by language pair and licence, the next step if you run a model yourself.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Machine translation', 'Local AI', 'Offline translation'],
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
  slug: 'best-offline-translation-apps',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['translation'] },
  guideSlug: 'local-ai-translation-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
