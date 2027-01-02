import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ocr-apps-for-mac/de'
import { copy as fr } from './best-local-ocr-apps-for-mac/fr'
import { copy as ja } from './best-local-ocr-apps-for-mac/ja'
import { copy as zh } from './best-local-ocr-apps-for-mac/zh'
import { copy as es } from './best-local-ocr-apps-for-mac/es'
import { copy as pt } from './best-local-ocr-apps-for-mac/pt'
import { copy as ar } from './best-local-ocr-apps-for-mac/ar'
import { copy as ko } from './best-local-ocr-apps-for-mac/ko'

// Sub-list of best-local-ocr-apps (wave 2): "which local OCR app should I pick on a Mac?"
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route (Mac App Store, DMG, Homebrew, pip), Apple Vision only where the maker states it; each verified on the maker's own page on 2026-12-26.
// Table: both parent tags on Mac; photo libraries, photo managers and image models tagged vision-ocr are excluded because they do not answer "which OCR app on a Mac".
export const en: ListCopy = {
  title: 'Best Local OCR Apps for Mac: 9 Picks for Screenshots, Scans and PDFs',
  seoTitle: 'Best Local OCR Apps for Mac: 9 Picks for Text on Screen',
  metaDescription: 'Nine local OCR apps for Mac: TRex, OhMyShot, Snow Shot, OCRmyPDF, Docling and more, with chip, macOS version, install route and licence for each.',
  twitterDescription: 'Which OCR app should you pick on a Mac? Nine apps that turn screenshots, scans and PDFs into text on your own Mac, by chip, macOS version and install route, with facts from the app records.',
  intro: 'Nine apps cover the main ways to get text out of screenshots, scans and PDFs on a Mac: {app:trex}, {app:ohmyshot}, {app:snow-shot}, {app:click-n-translate}, {app:ocrmypdf}, {app:docling}, {app:kraken} and {app:rapidocr}. This list is for the Mac only; the [OCR list for every device](/power-local-llm/best-local-ocr-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed Mac apps that read text from images and documents. {app:escriptorium} is also a pick, for transcribing historical manuscripts.',
  audience: 'Mac users who want to turn screenshots, scanned pages and PDFs into text with software that runs on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'local OCR apps for Mac',
  targetKeywords: ['ocr app mac', 'ocr mac offline', 'best ocr for mac', 'screenshot to text mac', 'free ocr software mac', 'scanned pdf ocr mac', 'copy text from image mac', 'mac ocr open source'],
  leadAnswerBlock: '**Start with TRex, a Mac menu bar app whose maker says it reads your screen with Apple’s Vision framework. Use OhMyShot for screenshots on Apple silicon, OCRmyPDF for scanned PDFs, and Docling or Kraken if you work in code.**',
  quickAnswer: {
    question: 'What is the best local OCR app for Mac?',
    answer: 'It depends on what you start from and on your Mac. TRex copies text from your screen and its maker says it uses Apple’s Vision framework, OhMyShot adds a Capture Text command to a screenshot app for Apple silicon, OCRmyPDF makes scanned PDFs searchable from the Terminal, and Docling, Kraken and RapidOCR are for your own code.',
    bullets: [
      'Text on your screen: TRex (Mac only; MIT-licensed on GitHub, one-time purchase on the Mac App Store) or OhMyShot (Apple silicon, GPL-3.0).',
      'A screenshot tool for Intel and Apple silicon: Snow Shot. Screen text plus translation: Click’n’Translate.',
      'Scanned PDFs: OCRmyPDF, installed with Homebrew.',
      'Your own code: Docling (PDF to Markdown or JSON), Kraken (historical and non-Latin scripts) or RapidOCR (text in images).',
      'Built into macOS: Live Text in Apple’s Preview copies text from a photo or image; see the FAQ.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Mac OCR apps are picked by what you start from (screen, scanned PDF, your own code), chip, macOS version and install route, with price, platforms and licence read from each app’s directory record.',
    plain: 'OCR (optical character recognition) turns the picture of text in a screenshot, scan or photo into text you can search and copy. “Local” means the app does this on your own Mac instead of sending the page to a web service. Several apps also offer optional online features, so check the Runs column.',
    items: [
      'Text on your screen: {app:trex} and {app:ohmyshot}. A screenshot tool that also runs on Windows: {app:snow-shot}.',
      'Screen text with translation: {app:click-n-translate}. Scanned PDFs: {app:ocrmypdf}.',
      'For your own code: {app:docling} for documents, {app:kraken} for historical and non-Latin scripts, {app:rapidocr} for images.',
      'Check your chip first: {app:ohmyshot} targets Apple silicon, while {app:trex}, {app:snow-shot} and {app:click-n-translate} list Intel Macs too.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about accuracy or speed.',
      'Historical manuscripts, transcribed and trained in the browser: {app:escriptorium}.',
    ],
  },
  which: {
    title: 'Pick by What You Start From, Then by Chip and Install Route',
    text: '**Decide first whether you start from your screen, a scanned PDF or your own code, then check each app’s chip and macOS limits.** This page covers the Mac only; the [OCR list for every device](/power-local-llm/best-local-ocr-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**Text on your Mac screen with Apple’s Vision framework:** {app:trex}. **A screenshot and recording app with a Capture Text command, for Apple silicon:** {app:ohmyshot}. **A screenshot tool that also runs on Windows, on Apple silicon or Intel:** {app:snow-shot}.',
      '**Screen text plus translation:** {app:click-n-translate}. {app:esearch} is another screenshot tool whose README describes an offline OCR engine, but the README names no Mac chips and says it was tested on macOS Catalina, so check it before you rely on it.',
      '**Scanned PDFs, from the Terminal:** {app:ocrmypdf}, installed with Homebrew. {app:stirling-pdf} has a Mac desktop app, but [its documentation](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/) lists OCR among the tools that usually need Stirling Cloud or a server, so check the Runs column.',
      '**Transcribing historical manuscripts and training your own models:** {app:escriptorium}.',
      '**PDF and Office files to Markdown or JSON for your own code:** {app:docling}, with {app:mineru} and {app:marker} as two more parsers. [Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared) puts them side by side.',
      '**Historical or non-Latin scripts:** {app:kraken}. **A Python library for text in images:** {app:rapidocr}.',
      '**Another device or job:** the [Windows OCR list](/power-local-llm/best-local-ocr-apps-for-windows), [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) to search what you captured, [Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) to ask your PDFs questions, and [Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps) for the next step.',
    ],
  },
  picks: [
    {
      slug: 'trex',
      role: 'Mac Menu Bar App for Text on Screen',
      bestFor: 'Screen text, Vision framework',
      why: '**TRex is a Mac-only menu bar app that copies text from anything visible on your screen.** [The maker’s page](https://ameba.co/trex) says its text recognition uses Apple’s Vision framework, runs on your Mac and works on Apple silicon and Intel Macs with macOS Big Sur or later. Its [README](https://github.com/amebalabs/TRex) lists global shortcuts, a Shortcuts action that can run after a capture, a command-line tool and a Homebrew cask; the maker sells the Mac App Store version as a one-time purchase, and the GitHub version is free and MIT-licensed.',
      skip: 'Skip it if you need a whole scanned PDF made searchable, because it copies what is on the screen. [The maker’s page](https://ameba.co/trex) says its optional language-model features connect to the provider you configure, so leave them off if the text must stay on your Mac.',
    },
    {
      slug: 'ohmyshot',
      role: 'Free Screenshot App With Capture Text for Apple Silicon',
      bestFor: 'Screenshots, Apple silicon',
      why: '**OhMyShot is a free, GPL-3.0 Mac screenshot and screen-recording app whose Capture Text command copies the words in a selected area.** Its [README](https://github.com/MMFoundation/OhMyShot) says it targets Apple silicon, offers Shortcuts and Spotlight actions, lets you edit recognised tables and export them as CSV or TSV, and has no subscription or paid upgrades. The README also says its Vision document table recognition needs macOS 26 or later and mentions optional on-device model packs for Chinese, Japanese and Korean text.',
      skip: 'Skip it if you have an Intel Mac or are unsure about your macOS version: the README lists only an experimental Intel source build and names macOS 15 for the DMG, while [the maker’s site](https://ohmyshot.org) names macOS 26, so check both. The README also says release builds send anonymous daily usage counts unless you switch them off in Settings.',
    },
    {
      slug: 'snow-shot',
      role: 'Cross-Platform Screenshot Tool With Local OCR',
      bestFor: 'Intel or Apple silicon, DMG or Homebrew',
      why: '**Snow Shot is an open-source screenshot and screen-recording tool for Windows and macOS with local text recognition.** Its [README](https://github.com/mg-chao/snow-shot) lists macOS 15 or later on Apple silicon or Intel, a DMG from GitHub Releases or a Homebrew cask, configurable global shortcuts and scrolling screenshots, and names the GPL-3.0-or-later licence.',
      skip: 'Skip it if the page must stay on your Mac or if you want a fixed price: the README says optional online services add translation, table recognition and AI conversion, and [the maker’s site](https://snowshot.top) links a credits and pricing page and says table and QR recognition are in the full edition.',
    },
    {
      slug: 'click-n-translate',
      role: 'Screen Translator With OCR and Apple Vision',
      bestFor: 'Screen text plus translation',
      why: '**Click’n’Translate is a free screen translator with a mode that copies text from a selected area.** According to [the maker’s site](https://translate.clickn.dev/en/), OCR reads text on your computer with Windows OCR, Apple Vision, Tesseract or optional engines; the site lists macOS 13.4 or later with separate Apple silicon and Intel DMG files and names the GPL-3.0 licence.',
      skip: 'Skip it if you only want plain OCR: translation is its main job, and the site says online translation providers need an internet connection while offline translation needs a downloaded Argos Translate or Hy-MT model. The site also says the Mac app is not notarized by Apple, so macOS asks you to approve it, and that OCR needs Screen Recording permission.',
    },
    {
      slug: 'ocrmypdf',
      role: 'Searchable PDFs From the Terminal',
      bestFor: 'Scanned PDFs, Homebrew',
      why: '**OCRmyPDF adds a searchable text layer to scanned PDFs so you can search and copy from them.** [Its installation page](https://ocrmypdf.readthedocs.io/en/latest/installation.html) recommends Homebrew on macOS and lists MacPorts and a uv install as alternatives, and [its introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) says it uses the Tesseract engine and writes archival PDF/A files by default. It is free and MPL-2.0 licensed.',
      skip: 'Skip it if you want a window with buttons, because it runs from the Terminal or Python. The installation page does not mention Apple silicon, and the introduction warns that results may be subpar for languages you do not list with the language option.',
    },
    {
      slug: 'docling',
      role: 'PDF to Markdown or JSON for Your Own Code',
      bestFor: 'Developers on Apple silicon',
      why: '**Docling is a free MIT-licensed document parser that converts PDFs, Office files and images into Markdown, HTML or JSON, with OCR for scans.** [The install guide](https://docling-project.github.io/docling/getting_started/installation/) says it works on macOS, Linux and Windows on x86_64 and arm64, installs with pip, always includes the RapidOCR engine and lists an OcrMac engine option for macOS next to Tesseract and EasyOCR.',
      skip: 'Skip it if you do not use the Terminal or Python, or if you have an Intel Mac: the install guide says newer PyTorch versions no longer provide wheels for Intel-based Macs and suggests an older version.',
    },
    {
      slug: 'kraken',
      role: 'OCR for Historical and Non-Latin Scripts',
      bestFor: 'Manuscripts, non-Latin scripts',
      why: '**Kraken is an open-source OCR system built for historical and non-Latin scripts, run from the command line or Python.** Its [README](https://github.com/mittagessen/kraken) says it runs on Linux and macOS on x64 and ARM, installs with pip (it recommends pipx) and needs a recognition model fetched with a separate command; it lists right-to-left, bidirectional and top-to-bottom scripts and names the Apache-2.0 licence.',
      skip: 'Skip it if you read modern printed text in Latin script and want a quick result, or if you want an app with a window: it is a command-line and Python tool, and PDF input needs the pdf extra.',
    },
    {
      slug: 'rapidocr',
      role: 'Python Library for Text in Images',
      bestFor: 'Scripts that read images',
      why: '**RapidOCR is an Apache-2.0 OCR library for Python that reads text in images.** Its [README](https://github.com/RapidAI/RapidOCR) lists Mac among the platforms, installs with pip together with ONNX Runtime and describes offline deployment, and its [usage docs](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/) list a command that pre-downloads the models for offline use.',
      skip: 'Skip it if you want an app with a window or need whole PDFs: the usage docs show images as input and do not mention PDFs, the README does not mention Apple silicon, and Chinese and English are the default languages.',
    },
      {
      slug: 'escriptorium',
      role: 'Web Platform for Historical Manuscripts',
      bestFor: 'Manuscript projects',
      why: '**eScriptorium is a free, MIT-licensed web platform for transcribing historical manuscripts that its [README](https://gitlab.com/scripta/escriptorium) lists for macOS, Linux and Windows with WSL.** It runs on your own machine with Docker and is used in the browser, with training of Kraken models on your corrections.',
      skip: 'Skip it for a few one-off scans: it is a multi-service Docker setup, and the [Docker guide](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) starts from a placeholder secret and an admin/admin account that you should change.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Starting Point, Chip, macOS Version and Install Route',
    items: [
      '**Start with what you have.** A visible screen, a scanned PDF, a folder of images and a historical manuscript need different apps, and the lines above start from that.',
      '**Check your chip and macOS version.** The makers state their own limits: OhMyShot targets Apple silicon, Click’n’Translate lists macOS 13.4 or later, Snow Shot lists macOS 15 or later and TRex lists macOS Big Sur or later.',
      '**Choose an install route you are comfortable with.** TRex lists the Mac App Store, GitHub and Homebrew, Snow Shot a DMG or Homebrew cask, Click’n’Translate and OhMyShot a DMG, OCRmyPDF Homebrew, and Docling, Kraken and RapidOCR pip. eScriptorium installs with Docker.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid apps can also use online services, and several picks have optional online features such as translation or language models.',
      '**Check languages and models.** Engines differ in the languages they read and some need extra downloads: OCRmyPDF takes its languages from an option, Kraken needs a model fetched first and RapidOCR lists Chinese and English by default. Try an app on a few of your own pages before you rely on it.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and in the table.',
    ],
  },
  all: {
    title: 'All {N} OCR and Document-Reading Apps for Mac in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged OCR and document parsing or vision and OCR and whose record lists Mac under platforms. Photo libraries, photo managers and image models from the vision and OCR tag are left out because they do not answer this question. Some entries, such as translators, document managers and PDF toolkits, have a different main job, and apps that use an online service are marked Hybrid, so read the Runs column. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads can carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the chip and macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. The built-in Live Text of macOS and commercial OCR suites that are not in the directory are not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a screenshot tool for a long scanned PDF.** Screen OCR copies a region of your screen, while OCRmyPDF and Docling are built for whole files.',
      '**Installing an Apple silicon app on an Intel Mac.** [OhMyShot’s README](https://github.com/MMFoundation/OhMyShot) lists Apple silicon and only an experimental Intel source build, and [Docling’s install guide](https://docling-project.github.io/docling/getting_started/installation/) says newer PyTorch versions no longer provide wheels for Intel-based Macs, so check your chip under About This Mac first.',
      '**Assuming “local” covers every feature.** [TRex’s page](https://ameba.co/trex) says its optional language-model features connect to the provider you configure, [Snow Shot’s README](https://github.com/mg-chao/snow-shot) lists optional online services for translation, table recognition and AI conversion, and [Click’n’Translate’s site](https://translate.clickn.dev/en/) says online translation providers need an internet connection. Check the Runs column and each app’s settings before you process sensitive pages.',
      '**Allowing screen access without reading the prompt.** [Click’n’Translate’s site](https://translate.clickn.dev/en/) lists Screen Recording permission for OCR and says its Mac app is not notarized by Apple, so macOS asks you to approve it under Privacy & Security; install only from the maker’s own page or a Homebrew entry you trust.',
      '**Capturing screens that show personal data without checking the app.** A screen can show passwords, messages, IDs or medical papers, so check the Runs column and the app’s settings first. This page is general information, not legal advice; ask a professional if data-protection rules apply to your documents.',
      '**Expecting a perfect copy.** OCR reads a picture of text, so poor scans, small print or unusual layouts can cause errors; proofread names and numbers before you rely on the result.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local OCR app for Mac?', a: 'There is no single best one; it depends on what you start from and on your Mac. TRex copies text from your screen and its maker says it uses Apple’s Vision framework, OhMyShot adds a Capture Text command for Apple silicon, OCRmyPDF makes scanned PDFs searchable from the Terminal, and Docling, Kraken and RapidOCR are for your own code.' },
      { q: 'Does a Mac have built-in OCR?', a: 'Apple’s [Preview guide](https://support.apple.com/guide/preview/interact-with-text-in-a-photo-prvw625a5b2c/mac) describes Live Text, which lets you select text in a photo or image and copy it, and says Live Text is not available in all regions or languages. This list covers separate apps, which their makers describe with extras such as table export, shortcuts or command-line use; PromptQuorum did not compare them with Live Text.' },
      { q: 'Which of these apps use Apple’s Vision framework?', a: 'According to its maker, TRex uses it for text recognition, and Click’n’Translate lists Apple Vision among its OCR engines. OhMyShot’s README says its Vision document table recognition needs macOS 26 or later, and Docling’s install guide lists an OcrMac engine option.' },
      { q: 'Which of these OCR apps work on an Intel Mac?', a: 'TRex and Click’n’Translate list Intel Macs, Snow Shot’s README lists Apple silicon or Intel with macOS 15 or later, and Kraken’s README lists macOS on x64 and ARM. OhMyShot lists only an experimental Intel source build, and Docling’s install guide warns about PyTorch wheels on Intel Macs, so check each maker’s page for your macOS version.' },
      { q: 'How do I make a scanned PDF searchable on a Mac?', a: 'OCRmyPDF adds a text layer to scanned PDFs from the Terminal, and its installation page recommends installing it with Homebrew. Docling returns Markdown, HTML or JSON instead of a searchable PDF, and its install guide says it works on macOS on x86_64 and arm64.' },
      { q: 'Where do I download these Mac OCR apps?', a: 'It depends on the app. TRex’s maker lists the Mac App Store, GitHub Releases and a Homebrew cask, Snow Shot a DMG or Homebrew cask, Click’n’Translate and OhMyShot a DMG from the maker’s site, OCRmyPDF Homebrew, and Docling, Kraken and RapidOCR pip. Store listings change, so open the maker’s page linked in each pick for the current way to install. eScriptorium installs with Docker.' },
      { q: 'Which macOS permissions do screen OCR apps ask for?', a: '[Click’n’Translate’s site](https://translate.clickn.dev/en/) lists Screen Recording permission for OCR and Accessibility permission for selected-text actions. Other apps that read your screen can ask for similar access, so read each prompt in System Settings before you allow it and grant access only to an app you installed from the maker’s own page.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'TRex: [maker’s page](https://ameba.co/trex) and [GitHub README](https://github.com/amebalabs/TRex).',
      'OhMyShot: [maker’s site](https://ohmyshot.org) and [GitHub README](https://github.com/MMFoundation/OhMyShot).',
      'Snow Shot: [GitHub README](https://github.com/mg-chao/snow-shot) and [maker’s site](https://snowshot.top).',
      'Click’n’Translate: [maker’s site](https://translate.clickn.dev/en/).',
      'OCRmyPDF: [installation page](https://ocrmypdf.readthedocs.io/en/latest/installation.html) and [introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html).',
      'Docling: [install guide](https://docling-project.github.io/docling/getting_started/installation/).',
      'Kraken: [GitHub README](https://github.com/mittagessen/kraken).',
      'RapidOCR: [GitHub README](https://github.com/RapidAI/RapidOCR) and [usage docs](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/).',
      'Stirling PDF: [documentation on where desktop tools run](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/).',
      '[Apple’s guide to Live Text in Preview](https://support.apple.com/guide/preview/interact-with-text-in-a-photo-prvw625a5b2c/mac): the built-in feature mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'eScriptorium: [README](https://gitlab.com/scripta/escriptorium), [Docker guide](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install), [About](https://escriptorium.eu/about/).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared): the guide that compares PDF parsers such as Docling, Marker and MinerU by formats, OCR and licence.',
      '[Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the parent list with picks for Mac, Windows, servers, code and phones.',
      '[Best Local OCR Apps for Windows](/power-local-llm/best-local-ocr-apps-for-windows): the sibling list for Windows PCs.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) and [Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac): what to do with the text once your files are readable.',
      '[Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps) and [Best Local Subtitle & Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the neighbour lists for translating captured text and for video or audio instead of pages.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): the device list for other local AI apps on a Mac.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['OCR', 'macOS', 'Optical character recognition'],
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
  slug: 'best-local-ocr-apps-for-mac',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ocr-apps',
  roundup: { cats: ['vision-ocr', 'ocr-document-parsing'], plat: 'mac', exclude: ['ai-file-sorter', 'digikam', 'ente-photos', 'excire-foto', 'facet', 'home-gallery', 'idefics', 'librephotos', 'llava', 'local-lens', 'mylio-photos', 'orcah-studio', 'photoprism', 'pictaria-server', 'pictopy', 'pixlstash', 'roboflow-inference', 'tonfotos', 'trailsnap'] },
  guideSlug: 'local-pdf-parsers-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
