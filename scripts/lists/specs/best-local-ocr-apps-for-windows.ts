import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ocr-apps-for-windows/de'
import { copy as fr } from './best-local-ocr-apps-for-windows/fr'
import { copy as ja } from './best-local-ocr-apps-for-windows/ja'
import { copy as zh } from './best-local-ocr-apps-for-windows/zh'
import { copy as es } from './best-local-ocr-apps-for-windows/es'
import { copy as pt } from './best-local-ocr-apps-for-windows/pt'
import { copy as ar } from './best-local-ocr-apps-for-windows/ar'
import { copy as ko } from './best-local-ocr-apps-for-windows/ko'

// Sub-list of best-local-ocr-apps (wave 2): "which local OCR app should I pick on a Windows PC?"
// Picks chosen for Windows: Windows version, processor (x64 vs ARM64), install route (Microsoft Store, installer, portable ZIP, winget, Scoop, Chocolatey, pip, uv), Windows OCR language packs, SmartScreen note; each verified on the maker's own page on 2026-12-26.
// Table: both parent tags on Windows; photo libraries, photo managers and image models tagged vision-ocr are excluded because they do not answer "which OCR app on Windows".
export const en: ListCopy = {
  title: 'Best Local OCR Apps for Windows: 9 Picks for Screenshots, Scans and PDFs',
  seoTitle: 'Best Local OCR Apps for Windows: 9 Picks for PCs and PDFs',
  metaDescription: 'Nine local OCR apps for Windows: Text Grab, Snow Shot, eSearch, OCRmyPDF, PaddleOCR and more, with Windows versions, install route and licence for each.',
  twitterDescription: 'Which OCR app should you pick on a Windows PC? Nine apps that turn screenshots, scans and PDFs into text on your own PC, by Windows version, processor and install route, with facts from the app records.',
  intro: 'Nine apps cover the main ways to get text out of screenshots, scans and PDFs on a Windows PC: {app:text-grab}, {app:snow-shot}, {app:esearch}, {app:click-n-translate}, {app:ocrmypdf}, {app:docling}, {app:paddleocr} and {app:mineru}. This list is for Windows only; the [OCR list for every device](/power-local-llm/best-local-ocr-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed Windows apps that read text from images and documents. {app:escriptorium} is also a pick, for transcribing historical manuscripts.',
  audience: 'Windows users who want to turn screenshots, scanned pages and PDFs into text with software that runs on their own PC',
  readTime: '8 min read',
  primaryTerm: 'local OCR apps for Windows',
  targetKeywords: ['ocr app windows', 'ocr windows offline', 'best ocr for windows', 'screenshot to text windows', 'free ocr software windows', 'scanned pdf ocr windows', 'copy text from image windows', 'windows ocr open source'],
  leadAnswerBlock: '**Start with Text Grab, a Windows app whose README names the Windows OCR API as its default capture method. Use Snow Shot or eSearch for screenshots, OCRmyPDF for scanned PDFs, and Docling, PaddleOCR or MinerU if you work in code.**',
  quickAnswer: {
    question: 'What is the best local OCR app for Windows?',
    answer: 'It depends on what you start from and on your PC. Text Grab copies text from your screen and its README names the Windows OCR API as its default capture method, Snow Shot and eSearch are screenshot tools with local OCR, OCRmyPDF makes scanned PDFs searchable from the command line, and Docling, PaddleOCR and MinerU are for your own code.',
    bullets: [
      'Text on your screen: Text Grab (Windows only; MIT-licensed, with a free GitHub build and a paid Microsoft Store version), Snow Shot (x64 and ARM64) or eSearch (Windows 10 and 11).',
      'Screen text plus translation: Click’n’Translate.',
      'Scanned PDFs: OCRmyPDF, which needs Tesseract and Ghostscript or runs in WSL or Docker.',
      'Your own code: Docling (PDF to Markdown or JSON), PaddleOCR (images and PDFs) or MinerU (GPU acceleration on compatible hardware).',
      'Built into Windows: PowerToys Text Extractor and, on Windows 11, Text actions in Snipping Tool; see the FAQ.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Windows OCR apps are picked by what you start from (screen, scanned PDF, your own code), Windows version, processor and install route, with price, platforms and licence read from each app’s directory record.',
    plain: 'OCR (optical character recognition) turns the picture of text in a screenshot, scan or photo into text you can search and copy. “Local” means the app does this on your own PC instead of sending the page to a web service. Several apps also offer optional online features, so check the Runs column.',
    items: [
      'Text on your screen: {app:text-grab}, {app:snow-shot} and {app:esearch}. Screen text with translation: {app:click-n-translate}.',
      'Scanned PDFs: {app:ocrmypdf}, which needs Tesseract and Ghostscript or runs in WSL or Docker.',
      'For your own code: {app:docling} and {app:mineru} for documents, {app:paddleocr} for images and PDFs.',
      'Check your Windows version and processor first: {app:snow-shot} lists x64 and ARM64, {app:click-n-translate} lists x64, and {app:esearch} lists Windows 10 and 11 but not Windows 7 or 8.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about accuracy or speed.',
      'Historical manuscripts, transcribed and trained in the browser: {app:escriptorium}.',
    ],
  },
  which: {
    title: 'Pick by What You Start From, Then by Windows Version and Install Route',
    text: '**Decide first whether you start from your screen, a scanned PDF or your own code, then check each app’s Windows version, processor and setup steps.** This page covers Windows only; the [OCR list for every device](/power-local-llm/best-local-ocr-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**Text on your Windows screen with the Windows OCR API:** {app:text-grab}. **A screenshot and recording tool with local OCR for x64 and ARM64:** {app:snow-shot}. **A screenshot tool with an offline OCR engine, for Windows 10 and 11:** {app:esearch}.',
      '**Screen text plus translation:** {app:click-n-translate}, which lists Windows 10 and 11 on x64. Windows also has its own tools, PowerToys Text Extractor and, on Windows 11, Text actions in Snipping Tool; see the FAQ.',
      '**Scanned PDFs, from the command line:** {app:ocrmypdf}, which needs Tesseract and Ghostscript or runs in WSL or Docker. {app:stirling-pdf} lists Windows, but [its documentation on where desktop tools run](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/) lists OCR among the tools that usually need Stirling Cloud or a server, so check the Runs column.',
      '**Transcribing historical manuscripts and training your own models:** {app:escriptorium}.',
      '**PDF and Office files to Markdown or JSON for your own code:** {app:docling} and {app:mineru}, which lists GPU acceleration on compatible hardware on Windows. {app:paddleocr} reads images and PDFs, and {app:rapidocr} and {app:marker} are two more libraries; [Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared) puts the parsers side by side.',
      '**An older Windows or Windows on ARM:** check each maker’s page, because only {app:snow-shot} and {app:docling} list ARM64 in the sources used here, and {app:esearch} says Windows 7 and 8 are not supported.',
      '**Another device or job:** the [Mac OCR list](/power-local-llm/best-local-ocr-apps-for-mac), [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) to search what you captured, [Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) to ask your PDFs questions, and [Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps) for the next step.',
    ],
  },
  picks: [
    {
      slug: 'text-grab',
      role: 'Windows App for Text on Screen With the Windows OCR API',
      bestFor: 'Screen text, Windows OCR',
      why: '**Text Grab is a Windows-only app that copies text from any region of your screen.** Its [README](https://github.com/TheJoeFin/Text-Grab) names the Windows OCR API as its default capture method for most users, lists Tesseract as an optional alternative and says the languages it recognises depend on the language packs installed in Windows. It also lists a Fullscreen Grab, a movable Grab Frame window, an Edit Text window, OCR of the images and PDFs in a folder and the MIT licence, with the Microsoft Store, GitHub Releases, Scoop and Chocolatey as install routes.',
      skip: 'Skip it if you are not on Windows, or if you expect every feature in the free build: [the maker’s site](https://textgrab.net) says the Microsoft Store version is paid, and that Windows AI recognition, translation, local AI tools and auto-updates are only in that version, while the GitHub build has no AI features and no auto-updates.',
    },
    {
      slug: 'snow-shot',
      role: 'Cross-Platform Screenshot Tool With Local OCR',
      bestFor: 'x64 or ARM64, installer or portable ZIP',
      why: '**Snow Shot is an open-source screenshot and screen-recording tool for Windows and macOS with local text recognition.** Its [README](https://github.com/mg-chao/snow-shot) lists Windows on x64 and ARM64 as an installer or a portable ZIP, says the offline installer and the WinGet package include the default OCR resources and names the GPL-3.0-or-later licence. A Snow Shot Mini edition for Windows and Apple silicon Macs downloads its OCR models on demand.',
      skip: 'Skip it if the page must stay on your PC or if you want a fixed price: the README says optional online services add translation, table recognition and AI conversion, and [the maker’s site](https://snowshot.top) links a credits and pricing page and says table and QR recognition are in the full edition. The README names no minimum Windows version.',
    },
    {
      slug: 'esearch',
      role: 'Screenshot Tool With an Offline OCR Engine',
      bestFor: 'Windows 10 and 11, winget install',
      why: '**eSearch is a GPL-3.0 screenshot tool whose README describes an offline OCR engine, based on PaddleOCR, that works out of the box.** The [README](https://github.com/xushengfeng/eSearch) names Windows 10 and 11 as supported and Windows 7 and 8 as not supported, lists winget install esearch as an install route next to the installer on the maker’s site and names Alt+C as the default shortcut. It also describes search by image with Google, Baidu or Yandex and several translation options.',
      skip: 'Skip it if the text must stay on your PC until you have checked the settings: the README also lists online OCR from Baidu and Youdao, online search-by-image engines and online translation engines, and it does not say which are on by default. The README says most Windows users are asked to download a dependency library after installing.',
    },
    {
      slug: 'click-n-translate',
      role: 'Screen Translator With OCR',
      bestFor: 'Screen text plus translation',
      why: '**Click’n’Translate is a free screen translator with a mode that copies text from a selected area.** According to [the maker’s site](https://translate.clickn.dev/en/), OCR reads text on your computer with Windows OCR, Apple Vision, Tesseract or optional engines, Ctrl+Alt+C copies the recognised text from a box you draw, and Windows 10 and 11 on x64 come as an installer or a portable ZIP. The site names the GPL-3.0 licence.',
      skip: 'Skip it if you only want plain OCR or use Windows on ARM: translation is its main job, the site says online translation providers need an internet connection while offline translation needs a downloaded Argos Translate or Hy-MT model, and it lists x64 without mentioning ARM. The site also says its Windows builds use a self-signed certificate, so SmartScreen can show a warning on first launch.',
    },
    {
      slug: 'ocrmypdf',
      role: 'Searchable PDFs From the Command Line',
      bestFor: 'Scanned PDFs, Tesseract and Ghostscript',
      why: '**OCRmyPDF adds a searchable text layer to scanned PDFs so you can search and copy from them.** [Its installation page](https://ocrmypdf.readthedocs.io/en/latest/installation.html) lists Tesseract 64-bit, Ghostscript 64-bit and uv for native Windows, with winget commands for Tesseract and uv and Chocolatey as an alternative, and also describes running it in WSL with Ubuntu or in Docker. [Its introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) says it uses the Tesseract engine and writes archival PDF/A files by default, and it is free and MPL-2.0 licensed.',
      skip: 'Skip it if you want a window with buttons or do not want to install several parts: the installation page says Ghostscript is not available from winget, that some steps need administrator rights and that 32-bit Windows is not supported. It does not mention Windows on ARM, and the introduction warns that results may be subpar for languages you do not list with the language option.',
    },
    {
      slug: 'docling',
      role: 'PDF to Markdown or JSON for Your Own Code',
      bestFor: 'Python users, x86_64 or arm64',
      why: '**Docling is a free MIT-licensed document parser that converts PDFs, Office files and images into Markdown, HTML or JSON, with OCR for scans.** [The install guide](https://docling-project.github.io/docling/getting_started/installation/) says it works on macOS, Linux and Windows on x86_64 and arm64, installs with pip, always includes the RapidOCR engine and lists Tesseract and EasyOCR as other OCR engines.',
      skip: 'Skip it if you do not use Python or the command line, or if you want an app with a window: it is a library and command-line tool, and it returns Markdown, HTML or JSON instead of a searchable PDF.',
    },
    {
      slug: 'paddleocr',
      role: 'OCR and Document Parsing Toolkit for Your Own Code',
      bestFor: 'Many languages, images and PDFs',
      why: '**PaddleOCR is an Apache-2.0 toolkit that turns images and PDFs into structured data such as Markdown or JSON.** Its [README](https://github.com/PaddlePaddle/PaddleOCR) lists Windows among the platforms, mentions C++ local deployment on Linux and Windows and support for NVIDIA RTX 50 series graphics cards on Windows, lists Intel CPU among the supported hardware backends and describes support for more than 100 languages.',
      skip: 'Skip it if you want an app with a window or a one-line install: the README sends you to separate installation documentation for local setup, and the paddleocr.com address leads to a hosted service, not to the toolkit you run on your own PC.',
    },
    {
      slug: 'mineru',
      role: 'Document Parser With GPU Support on Windows',
      bestFor: 'PDFs to Markdown, compatible GPUs',
      why: '**MinerU is a document parser that converts PDFs, Office files and images into Markdown and other formats, with OCR for scans.** Its [README](https://github.com/opendatalab/MinerU) says GPU acceleration is available on compatible Intel, AMD and NVIDIA hardware on Windows, that the base package supports local CPU inference, that it needs Python 3.11 to 3.14 and installs with uv, and that it downloads the models it needs on first use.',
      skip: 'Skip it if you need a plain Apache-2.0 licence or want an app with a window: the README says its licence is based on Apache 2.0 with additional conditions, so read the conditions before commercial use, and NVIDIA CUDA acceleration needs CUDA and a CUDA-enabled PyTorch build installed separately.',
    },
      {
      slug: 'escriptorium',
      role: 'Web Platform for Historical Manuscripts',
      bestFor: 'Manuscript projects',
      why: '**eScriptorium is a free, MIT-licensed web platform for transcribing historical manuscripts; on Windows it runs through WSL, not as a native Windows app.** Its [README](https://gitlab.com/scripta/escriptorium) lists Windows with WSL, and the [project page](https://escriptorium.eu/about/) describes segmentation, transcription and training of Kraken models in the browser.',
      skip: 'Skip it for a few one-off scans: it is a multi-service Docker setup, and the [Docker guide](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) starts from a placeholder secret and an admin/admin account that you should change.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Starting Point, Windows Version, Processor and Install Route',
    items: [
      '**Start with what you have.** A visible screen, a scanned PDF, a folder of images and a stack of reports need different apps, and the lines above start from that.',
      '**Check your Windows version and processor.** The makers state their own limits: Text Grab lists Windows 10 or later, eSearch names Windows 10 and 11 and not Windows 7 or 8, Click’n’Translate lists Windows 10 and 11 on x64, Snow Shot lists x64 and ARM64, and OCRmyPDF supports only 64-bit software.',
      '**Choose an install route you are comfortable with.** Text Grab lists the Microsoft Store, GitHub, Scoop and Chocolatey, Snow Shot and Click’n’Translate an installer or portable ZIP, eSearch winget or an installer, OCRmyPDF winget or Chocolatey plus a manual Ghostscript install, or WSL or Docker, Docling pip, MinerU uv and PaddleOCR its own installation documentation. eScriptorium runs through WSL, set up from its GitLab repository.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid apps can also use online services, and several picks have optional online features such as translation, table recognition or online OCR engines.',
      '**Check languages and models.** Text Grab’s README says its Windows OCR languages depend on the language packs installed in Windows, OCRmyPDF takes its languages from an option, and MinerU downloads its models on first use. Try an app on a few of your own pages before you rely on it.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and in the table.',
    ],
  },
  all: {
    title: 'All {N} OCR and Document-Reading Apps for Windows in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged OCR and document parsing or vision and OCR and whose record lists Windows under platforms. Photo libraries, photo managers and image models from the vision and OCR tag are left out because they do not answer this question. Some entries, such as translators, document managers and PDF toolkits, have a different main job, and apps that use an online service are marked Hybrid, so read the Runs column. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads can carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the Windows versions and processors they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. The tools built into Windows and commercial OCR suites that are not in the directory are not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a screenshot tool for a long scanned PDF.** Screen OCR copies a region of your screen, while OCRmyPDF and Docling are built for whole files.',
      '**Installing OCRmyPDF without its helpers.** [Its installation page](https://ocrmypdf.readthedocs.io/en/latest/installation.html) lists Tesseract 64-bit and Ghostscript 64-bit, says Ghostscript is not available from winget and says 32-bit Windows is not supported, so install the 64-bit versions or use WSL or Docker.',
      '**Forgetting the OCR language pack.** [Microsoft’s PowerToys page](https://learn.microsoft.com/en-us/windows/powertoys/text-extractor) says Text Extractor can only recognise languages whose OCR language pack is installed, and [Text Grab’s README](https://github.com/TheJoeFin/Text-Grab) says its Windows OCR languages depend on the language packs installed in Windows, so install the pack for your language first.',
      '**Assuming “local” covers every feature.** [eSearch’s README](https://github.com/xushengfeng/eSearch) lists online OCR from Baidu and Youdao and online search-by-image engines, [Snow Shot’s README](https://github.com/mg-chao/snow-shot) lists optional online services for translation, table recognition and AI conversion, and [Click’n’Translate’s site](https://translate.clickn.dev/en/) says online translation providers need an internet connection. Check the Runs column and each app’s settings before you process sensitive pages.',
      '**Clicking through a SmartScreen warning without checking the file.** [Click’n’Translate’s site](https://translate.clickn.dev/en/) says its Windows builds use a self-signed certificate, so SmartScreen can warn on first launch; download only from the maker’s own page, a store or a package manager you trust, and continue only for a file you trust.',
      '**Capturing screens that show personal data without checking the app.** A screen can show passwords, messages, IDs or medical papers, so check the Runs column and the app’s settings first. This page is general information, not legal advice; ask a professional if data-protection rules apply to your documents.',
      '**Expecting a perfect copy.** OCR reads a picture of text, so poor scans, small print or unusual layouts can cause errors; proofread names and numbers before you rely on the result.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local OCR app for Windows?', a: 'There is no single best one; it depends on what you start from and on your PC. Text Grab copies text from your screen and its README names the Windows OCR API as its default capture method, Snow Shot and eSearch are screenshot tools with local OCR, OCRmyPDF makes scanned PDFs searchable from the command line, and Docling, PaddleOCR and MinerU are for your own code.' },
      { q: 'Does Windows have built-in OCR?', a: 'Microsoft’s [PowerToys page](https://learn.microsoft.com/en-us/windows/powertoys/text-extractor) describes Text Extractor, which copies text from anywhere on your screen with the default shortcut Win+Shift+T and recognises only languages whose OCR language pack is installed. Microsoft’s [Snipping Tool page](https://support.microsoft.com/en-us/windows/apps/use-snipping-tool-to-capture-screenshots) describes Text actions on Windows 11 and says all text recognition happens on your device, while its Windows 10 instructions do not describe Text actions. PromptQuorum did not compare these tools with the apps on this list.' },
      { q: 'Which of these apps use the Windows OCR engine?', a: 'According to its README, Text Grab uses the Windows OCR API as its default capture method for most users and offers Tesseract as an alternative, and Click’n’Translate lists Windows OCR among its OCR engines. eSearch’s README describes an offline engine based on PaddleOCR, and OCRmyPDF’s introduction says it uses Tesseract.' },
      { q: 'Which of these OCR apps work on Windows on ARM?', a: 'Snow Shot’s README lists Windows on x64 and ARM64, and Docling’s install guide lists arm64. Click’n’Translate’s site lists x64 and does not mention ARM, and OCRmyPDF’s installation page does not mention ARM, so check each maker’s page for the others.' },
      { q: 'How do I make a scanned PDF searchable on Windows?', a: 'OCRmyPDF adds a text layer to scanned PDFs from the command line, and its installation page lists Tesseract, Ghostscript and uv for native Windows, or WSL or Docker. Docling returns Markdown, HTML or JSON instead of a searchable PDF, and Text Grab’s README says it can scan the images and PDFs in a folder.' },
      { q: 'Where do I download these Windows OCR apps?', a: 'It depends on the app. Text Grab lists the Microsoft Store, GitHub Releases, Scoop and Chocolatey, Snow Shot and Click’n’Translate an installer or portable ZIP, eSearch winget or an installer from the maker’s site, OCRmyPDF winget or Chocolatey plus Ghostscript, Docling pip, MinerU uv and PaddleOCR its own installation documentation. Store listings and package names change, so open the maker’s page linked in each pick for the current way to install. eScriptorium runs through WSL, set up from its GitLab repository.' },
      { q: 'Why does Windows warn me when I install some of these apps?', a: '[Click’n’Translate’s site](https://translate.clickn.dev/en/) says its Windows builds use a self-signed certificate, so SmartScreen can warn on first launch, calls that a reputation warning rather than an antivirus detection and suggests More info and then Run anyway only for a file you trust. eSearch’s README says most Windows users are asked to download a dependency library after installing. Download only from the maker’s own page and read each prompt before you continue.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Text Grab: [GitHub README](https://github.com/TheJoeFin/Text-Grab) and [maker’s site](https://textgrab.net).',
      'Snow Shot: [GitHub README](https://github.com/mg-chao/snow-shot) and [maker’s site](https://snowshot.top).',
      'eSearch: [GitHub README](https://github.com/xushengfeng/eSearch).',
      'Click’n’Translate: [maker’s site](https://translate.clickn.dev/en/).',
      'OCRmyPDF: [installation page](https://ocrmypdf.readthedocs.io/en/latest/installation.html) and [introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html).',
      'Docling: [install guide](https://docling-project.github.io/docling/getting_started/installation/).',
      'PaddleOCR: [GitHub README](https://github.com/PaddlePaddle/PaddleOCR).',
      'MinerU: [GitHub README](https://github.com/opendatalab/MinerU).',
      'Stirling PDF: [documentation on where desktop tools run](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/).',
      '[Microsoft’s PowerToys Text Extractor page](https://learn.microsoft.com/en-us/windows/powertoys/text-extractor) and [Microsoft’s Snipping Tool page](https://support.microsoft.com/en-us/windows/apps/use-snipping-tool-to-capture-screenshots): the built-in tools mentioned in the FAQ.',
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
      '[Best Local OCR Apps for Mac](/power-local-llm/best-local-ocr-apps-for-mac): the sibling list for Macs.',
      '[Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps) and [Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows): what to do with the text once your files are readable.',
      '[Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps) and [Best Local Subtitle & Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the neighbour lists for translating captured text and for video or audio instead of pages.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): the device list for other local AI apps on a Windows PC.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['OCR', 'Windows', 'Optical character recognition'],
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
  slug: 'best-local-ocr-apps-for-windows',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ocr-apps',
  roundup: { cats: ['vision-ocr', 'ocr-document-parsing'], plat: 'win', exclude: ['acdsee-photo-studio-ultimate', 'ai-file-sorter', 'digikam', 'ente-photos', 'excire-foto', 'facet', 'home-gallery', 'idefics', 'librephotos', 'llava', 'local-lens', 'mylio-photos', 'photoprism', 'pictopy', 'pixlstash', 'roboflow-inference', 'tonfotos', 'trailsnap'] },
  guideSlug: 'local-pdf-parsers-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
