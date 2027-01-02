import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ocr-apps/de'
import { copy as fr } from './best-local-ocr-apps/fr'
import { copy as ja } from './best-local-ocr-apps/ja'
import { copy as zh } from './best-local-ocr-apps/zh'
import { copy as es } from './best-local-ocr-apps/es'
import { copy as pt } from './best-local-ocr-apps/pt'
import { copy as ar } from './best-local-ocr-apps/ar'
import { copy as ko } from './best-local-ocr-apps/ko'

// List #18 (wave 1): OCR and vision. Question answered: "which local OCR or document-reading app do I pick to turn scans, screenshots and PDFs into text on my own computer?"
// The guide local-pdf-parsers-compared compares PDF parsers (Docling, Marker, MinerU ...) by formats, OCR and licence; this list is the choice between apps by starting point (screen, scanned PDF, archive, code, phone).
// Table: the ocr-document-parsing tag plus three apps from vision-ocr that read text from images (snow-shot, stranslate, ollama-vision-models). The rest of vision-ocr is photo libraries and image models, which do not answer this question.
export const en: ListCopy = {
  title: 'Best Local OCR Apps: 9 Picks for Scans, Screenshots and PDFs',
  seoTitle: 'Best Local OCR Apps for Scans, Screenshots and PDFs',
  metaDescription: 'Nine local OCR apps for scans, screenshots and PDFs: TRex, Text Grab, OCRmyPDF, Stirling PDF, Paperless-ngx, Docling and more, by platform and licence.',
  twitterDescription: 'Which OCR app should you pick to turn scans, screenshots and PDFs into text on your own computer? Nine picks with platforms, licence and last update from the app records.',
  intro: 'Nine apps cover most ways to turn scans, screenshots and PDFs into text on your own computer or phone: {app:trex}, {app:text-grab}, {app:ocrmypdf}, {app:stirling-pdf}, {app:paperless-ngx}, {app:docling}, {app:paddleocr} and {app:scanly}. This list tells you which one to pick for your device, your documents and the form of text you need back. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed apps that read text from images and documents. {app:escriptorium} is also a pick, for transcribing historical manuscripts.',
  audience: 'People who want to turn scanned pages, photos of documents, screenshots and PDFs into searchable or editable text with software that runs on their own computer or phone',
  readTime: '8 min read',
  primaryTerm: 'local OCR apps',
  targetKeywords: ['local ocr', 'offline ocr software', 'best ocr app offline', 'ocr scanned pdf offline', 'screenshot to text app', 'open source ocr', 'ocr for mac', 'ocr for windows'],
  leadAnswerBlock: '**Pick by what you start from: TRex on a Mac or Text Grab on Windows for text on screen, OCRmyPDF for scanned PDFs, Paperless-ngx to archive scans on a server, Docling or PaddleOCR for your own code, and Scanly on an Android phone.**',
  quickAnswer: {
    question: 'Which local OCR app should I pick?',
    answer: 'It depends on what you start from. TRex (Mac) and Text Grab (Windows) copy text from your screen, OCRmyPDF adds a searchable text layer to scanned PDFs, and Stirling PDF bundles OCR with other PDF tools in a window or browser page. Paperless-ngx archives scans on a server, Docling and PaddleOCR are for your own code, and Scanly scans on Android.',
    bullets: [
      'Text on your screen: TRex on a Mac or Text Grab on Windows (both MIT-licensed on GitHub).',
      'Scanned PDFs: OCRmyPDF from the command line (free, MPL-2.0) or Stirling PDF from a desktop app, browser page or server (open-core).',
      'A searchable archive of paper documents: Paperless-ngx on your own server (free, GPL-3.0).',
      'Your own code: Docling (MIT, PDF to Markdown or JSON) or PaddleOCR (Apache-2.0).',
      'Android phone: Scanly (Apache-2.0 source code; its AI features need a sign-in).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine OCR apps are picked by what you start from (screen, scanned PDF, archive, code, phone), with price, platforms and licence read from each app’s directory record.',
    plain: 'OCR (optical character recognition) turns the picture of text in a scan, photo or screenshot into text that a computer can search and copy. “Local” means the app does this on your own computer or phone instead of sending the page to a web service. Some apps also offer optional online features, so check the Runs column.',
    items: [
      'Text on your screen: {app:trex} on a Mac, {app:text-grab} on Windows.',
      'Scanned PDFs: {app:ocrmypdf} from the command line, {app:stirling-pdf} from a window or browser page.',
      'A searchable archive of your paper documents: {app:paperless-ngx}, run on your own server.',
      'For your own code: {app:docling} (PDF to Markdown or JSON) or {app:paddleocr}. On an Android phone: {app:scanly}.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about accuracy or speed.',
      'Historical manuscripts, transcribed and trained in the browser: {app:escriptorium}.',
    ],
  },
  which: {
    title: 'Which App for Which Starting Point',
    text: '**Pick by what you start from first, then by the form of text you need back.** Each line names the app to try first.',
    items: [
      '**Text on a Mac screen:** {app:trex}. **Text on a Windows screen:** {app:text-grab}. **A screenshot tool with OCR built in:** {app:esearch} (Windows, macOS, Linux) or {app:snow-shot} (Windows, macOS); both are marked Hybrid in the table.',
      '**Scanned PDFs, from the command line:** {app:ocrmypdf} adds a searchable text layer. **OCR and other PDF tools behind a window or browser page:** {app:stirling-pdf}.',
      '**A searchable archive for paper documents:** {app:paperless-ngx} on your own server; {app:docspell} is another self-hosted document manager that OCRs scans.',
      '**PDF to Markdown or JSON for your own code or a RAG pipeline:** {app:docling}, with {app:docling-studio} as a web app that shows what it extracted; {app:marker} and {app:mineru} are two more parsers. The guide [Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared) puts them side by side.',
      '**An OCR toolkit or library for images and PDFs:** {app:paddleocr}. {app:rapidocr} is an offline library and command-line tool for images, and {app:kraken} is an OCR engine for historical and non-Latin scripts on Linux and macOS.',
      '**Scanning with an Android phone:** {app:scanly}.',
      '**A vision model instead of an OCR app:** {app:ollama-vision-models} covers vision models you run through Ollama. PromptQuorum did not compare how well they read text.',
      '**Transcribing historical manuscripts and training your own models:** {app:escriptorium}.',
      '**One device only:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ocr-apps-for-mac) and [Windows](/power-local-llm/best-local-ocr-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'trex',
      role: 'Mac Menu Bar App for Text on Screen',
      bestFor: 'Mac screenshots',
      why: '**TRex is a Mac menu bar app that copies text from anything visible on your screen.** According to the maker’s page its built-in OCR uses Apple’s Vision framework on the Mac, and it can detect tables and export them as Markdown, CSV, TSV or JSON. The GitHub version is open source under the MIT licence; the maker also sells a Mac App Store version.',
      skip: 'Skip it if you are not on a Mac. Its optional language-model enhancement can connect to providers such as OpenAI or Anthropic, so leave that off if the text must stay on your computer.',
    },
    {
      slug: 'text-grab',
      role: 'Windows Screen OCR With a Text Editor',
      bestFor: 'Windows screenshots',
      why: '**Text Grab is a Windows tool that copies text from anywhere on your screen.** The README says its OCR runs on your PC, using the Windows OCR API by default with Tesseract as an alternative engine, and it can also read PDFs and folders of images. The developer build on GitHub is free and open source (MIT); the Microsoft Store version is the paid one and adds Windows AI recognition on Copilot+ PCs.',
      skip: 'Skip it if you are not on Windows or if you need a searchable PDF back: its folder mode writes .txt files, according to the README.',
    },
    {
      slug: 'ocrmypdf',
      role: 'Searchable PDFs From the Command Line',
      bestFor: 'Scanned PDFs, batch jobs',
      why: '**OCRmyPDF adds an OCR text layer to scanned PDFs so you can search and copy from them.** It uses the Tesseract engine, writes PDF/A by default and runs from the command line or from Python on Linux, Windows and macOS. It is free and MPL-2.0 licensed.',
      skip: 'Skip it if you want a window with buttons: it has no graphical interface, and Stirling PDF is the point-and-click route. Tesseract language packs for your languages are installed separately.',
    },
    {
      slug: 'stirling-pdf',
      role: 'PDF Toolkit With a Window, Browser Page or Server',
      bestFor: 'Point-and-click PDF work',
      why: '**Stirling PDF is an open-core PDF toolkit that lists OCR among its tools.** The README describes a desktop app, a browser page and a self-hosted server run with Docker, plus an API for scripts. It also says you can edit, sign, redact and convert PDFs without sending documents to external services; the table marks the app as Hybrid, so check the Runs column.',
      skip: 'Skip it if you only need OCR on a scan and want a small tool: OCRmyPDF does that one job. Stirling PDF is open-core, so read which features are paid before you rely on one.',
    },
    {
      slug: 'paperless-ngx',
      role: 'Self-Hosted Archive for Paper Documents',
      bestFor: 'Searchable document archive',
      why: '**Paperless-ngx is a self-hosted document management system that turns scans into a searchable archive.** Its documentation names the Tesseract OCR engine, full-text search, and tags and correspondents that it assigns from the documents you have filed. Its AI features, such as suggestions, are off by default; the source code is GPL-3.0.',
      skip: 'Skip it if you want a one-file converter or a desktop app: it is a server you set up yourself, and the README recommends Docker. Its documentation lists an optional remote OCR service through Azure AI, so leave that off if pages must stay on your server.',
    },
    {
      slug: 'docling',
      role: 'PDF to Markdown or JSON for Your Own Code',
      bestFor: 'Developers, RAG pipelines',
      why: '**Docling is a free MIT-licensed document parser that converts PDFs, Office files and images into Markdown, HTML or JSON.** Its documentation lists OCR for scanned PDFs and images, a command-line tool and local execution. You run it from Python or the command line.',
      skip: 'Skip it if you want a window with buttons or only need a scan made searchable: OCRmyPDF and Stirling PDF fit that better.',
    },
    {
      slug: 'paddleocr',
      role: 'OCR Toolkit for Developers',
      bestFor: 'Developers, mixed documents',
      why: '**PaddleOCR is an Apache-2.0 open-source OCR toolkit that turns images and PDFs into Markdown or JSON.** The README says it runs on CPU or GPU and installs as a Python package. The maker also offers an online service on its website, which is separate from the toolkit you run on your own hardware.',
      skip: 'Skip it if you do not write code: its README describes a Python package, not an app with a window, so use TRex, Text Grab or Stirling PDF instead.',
    },
    {
      slug: 'scanly',
      role: 'Android Scanner With Offline Text Recognition',
      bestFor: 'Android phone scans',
      why: '**Scanly is an Android scanner and PDF editor whose text recognition runs on the phone.** The README lists document scanning, offline OCR with script packs, PDF tools and barcode scanning that work without an account. The source code is Apache-2.0; the name and logo are not covered by that licence.',
      skip: 'Skip it if you use an iPhone or a computer, or if everything must stay on the phone: its AI Scan and Audio to Text features need a sign-in and a hosted service, according to the README.',
    },
      {
      slug: 'escriptorium',
      role: 'Web Platform for Historical Manuscripts',
      bestFor: 'Manuscript projects',
      why: '**eScriptorium is a free, MIT-licensed web platform for transcribing historical manuscripts and training Kraken models on your own corrections, according to its [project page](https://escriptorium.eu/about/).** You segment pages, correct the text in the browser and export ALTO or PAGE XML from your own installation.',
      skip: 'Skip it for a few one-off scans: it is a multi-service Docker setup, and the [Docker guide](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) starts from a placeholder secret and an admin/admin account that you should change.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with what you have.** A screenshot, a scanned PDF, a pile of paper and a photo on your phone need different apps, and the lines above start from that.',
      '**Decide what you need back.** Plain text, a searchable PDF, Markdown or JSON and a filed archive are different results, so check the pick’s line before you install.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid apps can also use online services, and several picks have optional online features.',
      '**Check your languages and your pages.** Language support and print quality differ between engines, and PromptQuorum made no claim about handwriting or complex layouts, so try an app on a few of your own pages first.',
      '**Mind the hardware.** Some toolkits run on a CPU or a graphics card, and OCR engines may need language packs as separate downloads; the app’s own page says which.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and in the table.',
    ],
  },
  all: {
    title: 'All {N} OCR and Document-Reading Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged OCR and document parsing, plus three apps from the vision and OCR tag that read text from images. Some of them, such as translators and document managers, have a different main job. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or documentation, linked under Sources. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed. Each pick has a PromptQuorum review, is not archived and shows a dated update within the three months before this page was written.',
      'An app is only listed with its own PromptQuorum review. The vision and OCR tag also holds photo libraries and image models, which this list leaves out except for three apps that read text from images. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Scanning documents with personal data before checking the app.** IDs, invoices, medical and tax papers often contain personal data, so check the Runs column and the app’s settings first. [Paperless-ngx’s README](https://github.com/paperless-ngx/paperless-ngx) says information is stored in clear text without encryption, so it should not run on an untrusted host. This page is general information, not legal advice; ask a professional if data-protection rules apply to your documents.',
      '**Assuming “local” means every feature stays on your computer.** TRex can connect to online language models, Paperless-ngx lists an optional remote OCR service and Scanly’s AI features use a hosted service. Check the optional features before you process sensitive pages.',
      '**Using a screenshot tool for a long scanned PDF.** Screen OCR copies a region of your screen, while OCRmyPDF, Stirling PDF or Paperless-ngx are built for whole documents.',
      '**Expecting a perfect copy.** OCR reads a picture of text, so poor scans, small print or unusual layouts can cause errors; proofread names and numbers before you rely on the result.',
      '**Ignoring the update date and the licence.** An app that has not changed for months may be unmaintained, and the picks range from open source to open-core and apps with a paid store version.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local OCR app?', a: 'There is no single best one; it depends on what you start from. TRex (Mac) and Text Grab (Windows) copy text from your screen, OCRmyPDF makes scanned PDFs searchable from the command line, Paperless-ngx archives scans on a server and Scanly scans on Android. Developers can use Docling or PaddleOCR.' },
      { q: 'Which of these OCR apps are free?', a: 'OCRmyPDF, Paperless-ngx, Docling and PaddleOCR are listed as free. Text Grab, Stirling PDF and Scanly are freemium. TRex has a free open-source version on GitHub and a paid Mac App Store version, according to the maker. Check each review for limits and optional paid parts. eScriptorium is free too.' },
      { q: 'How do I make a scanned PDF searchable?', a: 'OCRmyPDF adds a text layer to scanned PDFs from the command line and writes PDF/A by default. Stirling PDF lists OCR among its PDF tools and works from a desktop app, a browser page or a server. Paperless-ngx runs OCR on the scans you add to its archive.' },
      { q: 'How do I copy text from a screenshot or an image?', a: 'On a Mac use TRex, on Windows use Text Grab; both copy text from your screen. eSearch (Windows, macOS, Linux) and Snow Shot (Windows, macOS) are screenshot tools with OCR, and both are Hybrid in the table.' },
      { q: 'Which OCR apps work on a phone?', a: 'Scanly is the Android pick on this page; its offline text recognition runs on the phone, while its AI features need a sign-in and a hosted service. The table lists every tagged app that shows Android or iOS under Platforms.' },
      { q: 'Which apps can turn a PDF into Markdown or JSON?', a: 'Docling and PaddleOCR list Markdown and JSON output, and the table also contains parsers such as Marker, MinerU and OpenDataLoader PDF. The guide [Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared) puts several of them side by side.' },
      { q: 'Does local OCR send my documents anywhere?', a: 'It depends on the app and its settings. The Runs column shows Local or Hybrid; Hybrid apps can use online services, and some Local ones have optional online features, such as language-model enhancement in TRex or remote OCR in Paperless-ngx. Read each app’s settings before you process documents with personal data.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'TRex: [maker’s page](https://ameba.co/trex) and [GitHub README](https://github.com/amebalabs/TRex).',
      'Text Grab: [maker’s page](https://textgrab.net) and [GitHub README](https://github.com/TheJoeFin/Text-Grab).',
      'OCRmyPDF: [documentation](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) and [GitHub README](https://github.com/ocrmypdf/OCRmyPDF).',
      'Stirling PDF: [GitHub README](https://github.com/Stirling-Tools/Stirling-PDF).',
      'Paperless-ngx: [documentation](https://docs.paperless-ngx.com/) and [GitHub README](https://github.com/paperless-ngx/paperless-ngx).',
      'Docling: [documentation](https://docling-project.github.io/docling/).',
      'PaddleOCR: [GitHub README](https://github.com/PaddlePaddle/PaddleOCR).',
      'Scanly: [GitHub README](https://github.com/Azyrn/Scanly).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'eScriptorium: [README](https://gitlab.com/scripta/escriptorium), [Docker guide](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install), [About](https://escriptorium.eu/about/).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared): the guide that compares PDF parsers such as Docling, Marker and MinerU by formats, OCR and licence.',
      '[Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps): the next step when the text you captured needs translating.',
      '[Build Local RAG on Your PDFs](/power-local-llm/local-rag-on-your-pdfs-step-by-step): what to do with the text once your PDFs are readable.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that covers vision tools and OCR apps next to image and video generation.',
      '[Best Local OCR Apps for Mac](/power-local-llm/best-local-ocr-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local OCR Apps for Windows](/power-local-llm/best-local-ocr-apps-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['OCR', 'Optical character recognition', 'Document parsing'],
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
  slug: 'best-local-ocr-apps',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['ocr-document-parsing'], include: ['snow-shot', 'stranslate', 'ollama-vision-models'] },
  guideSlug: 'local-pdf-parsers-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
