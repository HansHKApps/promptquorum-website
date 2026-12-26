import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-translation-apps-open-source/de'
import { copy as fr } from './best-offline-translation-apps-open-source/fr'
import { copy as ja } from './best-offline-translation-apps-open-source/ja'
import { copy as zh } from './best-offline-translation-apps-open-source/zh'
import { copy as es } from './best-offline-translation-apps-open-source/es'
import { copy as pt } from './best-offline-translation-apps-open-source/pt'
import { copy as ar } from './best-offline-translation-apps-open-source/ar'
import { copy as ko } from './best-offline-translation-apps-open-source/ko'

// Sub-list of best-offline-translation-apps (wave 3, open-source kind): "which open-source translation app should I pick, and under which licence?"
// Pattern of the other "-open-source" lists: picks run from the most permissive licence (MIT) to copyleft (GPL-3.0, AGPL-3.0); each licence was checked on the maker's own repository or documentation on 2026-12-26.
// Open source here = free + a plain standard licence label (the roundup filter). Picks are chosen by job (script, browser, screen, game, manga, server, PDF, book), not copied from the parent list.
// Table excludes: rikai-translate is a model, not an app; dodari's README footer says "All rights reserved" while the repository lists Apache-2.0 (conflicting licence evidence).
export const en: ListCopy = {
  title: 'Best Open-Source Offline Translation Apps: 8 Picks by Job and Licence',
  seoTitle: 'Open-Source Offline Translation Apps: 8 Picks by Licence',
  metaDescription: 'Eight open-source translation apps for your own computer: Argos Translate, Translate It, LibreTranslate, Koharu and more, with licence and install notes.',
  twitterDescription: 'Which open-source translation app should you pick? Eight apps for scripts, browser pages, screen text, PDFs, books, manga and games, with each licence checked on the maker’s repository.',
  intro: 'Eight apps cover the open-source ways to translate on your own computer or server: {app:argos-translate}, {app:koharu}, {app:translate-it}, {app:click-n-translate}, {app:lunatranslator}, {app:libretranslate}, {app:pdfmathtranslate-next} and {app:translate-books-with-llms}. This list tells you which one to pick for scripts, manga, browser pages, screen text, games, your own server, scientific PDFs and books, and which licence each one uses. The [translation list for every device](/power-local-llm/best-offline-translation-apps) is the parent list; this page keeps to apps whose code you can read. Price, platforms, licence label and last update come from each app’s directory record, and the table at the end lists all {N} free apps with an open-source licence in the translation category.',
  audience: 'People who want a translation app whose code they can read and whose licence they can check, for scripts, browser pages, screen text, documents or their own server',
  readTime: '8 min read',
  primaryTerm: 'open source offline translation apps',
  targetKeywords: ['open source offline translator', 'open source translation software', 'free open source translation app', 'self hosted open source translation', 'open source pdf translator', 'open source manga translator', 'open source browser translation extension', 'offline translation github'],
  leadAnswerBlock: '**Pick by job, then check the licence: Argos Translate (MIT) for scripts, Translate It (Apache-2.0) for browser pages, Click\'n\'Translate (GPL-3.0) for screen text and LibreTranslate (AGPL-3.0) for your own server. All eight are listed as free, and the models an app downloads carry their own licences.**',
  quickAnswer: {
    question: 'What are the best open-source offline translation apps?',
    answer: 'There is no single best one, because it depends on what you translate and on the licence. Argos Translate and Translate It fit scripts and browser pages, Click\'n\'Translate screen text and LibreTranslate your own server. Koharu, LunaTranslator, PDFMathTranslate-next and TranslateBooksWithLLMs cover manga, games, scientific PDFs and books.',
    bullets: [
      'MIT and Apache-2.0, the permissive licences: Argos Translate (library and command line), Koharu (manga, dual MIT or Apache-2.0) and Translate It (browser extension).',
      'GPL-3.0, a copyleft licence: Click\'n\'Translate (screen text on Windows, macOS, Linux and Android) and LunaTranslator (visual novels and games on Windows).',
      'AGPL-3.0, a copyleft licence with extra conditions for software offered over a network: LibreTranslate (your own translation server), PDFMathTranslate-next (scientific PDFs) and TranslateBooksWithLLMs (books and documents).',
      'Open source covers the code, not the translation models: the language packs and models an app downloads carry their own licences, and several of these apps can also send text to an online engine.',
      'Free to read but not open source: apps with source-available or closed licences are neither picks nor in the table.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight open-source translation apps are picked by job and sorted by licence, from MIT to AGPL-3.0, with price, platforms and licence label read from each app’s directory record and each licence confirmed on the maker’s repository.',
    plain: 'An open-source licence lets you read the code and, under the licence terms, use and change it; it does not promise translation quality, security, support or that nothing goes online. “Offline” here means the translation step can run on your own computer or server with a model you download first. Models an app downloads carry their own licences, so check both.',
    items: [
      'MIT, MIT or Apache-2.0 and Apache-2.0: {app:argos-translate} for scripts and the command line, {app:koharu} for manga and {app:translate-it} for browser pages.',
      'GPL-3.0: {app:click-n-translate} for text on your screen and {app:lunatranslator} for visual novels and games.',
      'AGPL-3.0: {app:libretranslate} for your own server, {app:pdfmathtranslate-next} for scientific PDFs and {app:translate-books-with-llms} for books and documents.',
      'Several picks can also send text to an online engine: check the Runs column and the engine setting before you translate anything private.',
      'Video subtitle and dubbing tools and live speech apps are different jobs and have their own lists; this list covers scripts, pages, screens, documents, manga and games.',
    ],
  },
  which: {
    title: 'Which App for Which Job and Which Licence',
    text: '**Pick the job first, then read the licence family.** Each line names the app to try first and its licence.',
    items: [
      '**Scripts, a command line or your own code:** {app:argos-translate} (MIT), an offline library. **A translation server you host yourself:** {app:libretranslate} (AGPL-3.0).',
      '**Pages and selected text in a browser:** {app:translate-it} (Apache-2.0) for Chrome, Firefox and the other browsers its site lists.',
      '**Text on your screen, in apps and in games:** {app:click-n-translate} (GPL-3.0). **Visual novels and emulator games on Windows:** {app:lunatranslator} (GPL-3.0).',
      '**Manga pages on a GPU:** {app:koharu} (MIT or Apache-2.0). **Scientific PDFs with formulas:** {app:pdfmathtranslate-next} (AGPL-3.0). **EPUB, DOCX, PDF and subtitle files:** {app:translate-books-with-llms} (AGPL-3.0).',
      '**Other apps with an open-source label in the table:** {app:ratica} for PDF books, {app:kiss-translator} for browser pages, {app:easydict} on a Mac, {app:stranslate} on Windows and {app:lingarr} for subtitle files on a media server; read each licence in the Licence column.',
      '**Another angle:** the [translation list for every device](/power-local-llm/best-offline-translation-apps), the [Mac list](/power-local-llm/best-offline-translation-apps-for-mac), the [Windows list](/power-local-llm/best-offline-translation-apps-for-windows), the [local AI apps for Linux](/power-local-llm/best-local-ai-apps-for-linux) and the [open-source list for other categories](/power-local-llm/best-free-open-source-local-ai-apps).',
    ],
  },
  picks: [
    {
      slug: 'argos-translate',
      role: 'Offline Translation Library for Python and the Command Line (MIT)',
      bestFor: 'Scripts and the command line',
      why: '**Argos Translate is a free, open-source translation library for Python and the command line that translates on your own computer with downloadable language packages.** Its [README](https://github.com/argosopentech/argos-translate) says it is dual licensed under the MIT License or Creative Commons CC0, installs with pip and keeps language packages as separate archives for each translation direction. Where no direct pair is installed it pivots through an intermediate language, and LibreTranslate’s [README](https://github.com/LibreTranslate/LibreTranslate) names it as its engine.',
      skip: 'Skip it if you want an app with a window: the GUI code is in a separate repository, so check that project’s state first. The README says first use may download sentence-splitting resources, that its test workflow runs on Ubuntu and that other platforms depend on whether native dependency wheels exist.',
    },
    {
      slug: 'koharu',
      role: 'Manga Translator With a Dual Licence (MIT or Apache-2.0)',
      bestFor: 'Manga pages on a GPU',
      why: '**Koharu is a free manga translator that combines text detection, OCR, inpainting and LLM translation, under your choice of the MIT or Apache-2.0 licence.** Its [README](https://github.com/koharu-rs/koharu) states the dual licence, lists builds for Windows, macOS on Apple silicon and Linux, and installs from the releases page, WinGet or Homebrew. It says translation runs as local GGUF inference or through hosted providers, with Ollama and LM Studio as self-hosted options.',
      skip: 'Skip it if you do not want error reports leaving your computer: in [issue #1961](https://github.com/koharu-rs/koharu/issues/1961) on 9 December 2026 the maintainer wrote that official builds send full crash and error reports to Sentry, with a window screenshot on errors and no consent prompt or toggle, and suggested building from source without a Sentry DSN. The [privacy page](https://koharu.rs/privacy) describes the Sentry reports, and the README says Vulkan falls back to the CPU for some models, which is slower.',
    },
    {
      slug: 'translate-it',
      role: 'Browser Extension for Pages, PDFs and Subtitles (Apache-2.0)',
      bestFor: 'Pages and selected text in the browser',
      why: '**Translate It is a free browser extension under the Apache License 2.0 that translates selected text, whole pages, PDFs, SRT subtitle files and text in images.** Its [README](https://github.com/Translate-It-App/Translate-It) states the licence and installs from the Chrome Web Store or Firefox Add-ons, and its [site](https://translate-it.app/en/) also lists Edge, Brave, Opera and Firefox for Android. The site says it offers more than ten translation providers, including traditional, AI and local or offline options.',
      skip: 'Skip it if you want a stated offline default: neither the README nor the site names a default provider, and the provider list includes online services such as Google Translate and DeepL. The README does not say what each provider receives, so choose a local or offline option, such as the OpenAI-compatible one pointed at a model you run yourself, before you translate anything private.',
    },
    {
      slug: 'click-n-translate',
      role: 'Screen Translator for Four Systems (GPL-3.0)',
      bestFor: 'Text on your screen',
      why: '**Click\'n\'Translate is a free screen translator under the GPL-3.0 where you draw a box around text on your screen and get the translation.** Its [README](https://github.com/jabrailkhalil/clickntranslate) states the GPLv3 licence and lists a Windows installer or portable ZIP, a macOS DMG or ZIP for Apple silicon and Intel, a Linux AppImage or tar.gz and an Android APK. For offline translation you download a language model in its settings.',
      skip: 'Skip it if you want offline translation from the first click: the README says Google works without a key, so check which engine is selected before you translate anything private. The [product page](https://translate.clickn.dev/) says the Windows and Mac builds use a self-signed certificate, so security warnings are expected.',
    },
    {
      slug: 'lunatranslator',
      role: 'Visual Novel and Game Translator for Windows (GPL-3.0)',
      bestFor: 'Visual novels and emulator games',
      why: '**LunaTranslator is a free translator for visual novels and games on Windows, released under the GPLv3 licence.** Its [documentation](https://docs.lunatranslator.org/en/) says it mainly extracts game text with a hook, offers a built-in OCR model as the alternative and supports almost all translation engines, including large language model and offline translation. It can also hook emulators to read most Switch, PSP, PSV and PS2 games.',
      skip: 'Skip it if you do not translate games, because it is built around text hooks and emulator support. The [download notes](https://github.com/HIllya51/LunaTranslator/blob/main/docs/en/README.md) list a 64-bit build for Windows 11 and Windows 10 (1803 or later) and say legacy builds run less stably, and the Runs column shows Hybrid, so online engines are available too.',
    },
    {
      slug: 'libretranslate',
      role: 'Self-Hosted Translation API (AGPL-3.0)',
      bestFor: 'Your own translation server',
      why: '**LibreTranslate is a free, open-source machine translation API that you host yourself, under the GNU Affero General Public License v3.** Its [README](https://github.com/LibreTranslate/LibreTranslate) calls it entirely self-hosted and offline capable and names Argos Translate as its engine. Its [docs](https://docs.libretranslate.com/) show a pip install and endpoints for text, file and language-detection requests.',
      skip: 'Skip it if you want a double-click app or do not want to read the AGPL: it needs a terminal, and the AGPL-3.0 adds conditions when you offer a modified version to others over a network. Its public site, [libretranslate.com](https://libretranslate.com), is a paid hosted service, and the [Argos Translate README](https://github.com/argosopentech/argos-translate) notes that hosted APIs send text to a remote server.',
    },
    {
      slug: 'pdfmathtranslate-next',
      role: 'Scientific PDF Translator That Keeps Formulas (AGPL-3.0)',
      bestFor: 'Scientific papers as PDF',
      why: '**PDFMathTranslate-next is a free translator for scientific PDF papers that, according to its README, preserves formulas, charts, the table of contents and annotations, under the AGPL v3 licence.** Its [repository](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next) offers a Windows EXE, Docker for Linux and uv for macOS, and you can use it through a web interface, a command line or a third-party Zotero plugin.',
      skip: 'Skip it if you want a stated local engine by default: the README and the [site](https://pdf2zh-next.com) name no default service, and the site says SiliconFlow provides a free online translation service for the project. The repository description lists Ollama among the supported services, so choose a local one and check the Runs column before you translate private papers.',
    },
    {
      slug: 'translate-books-with-llms',
      role: 'Book and Subtitle File Translator for Ollama (AGPL-3.0)',
      bestFor: 'EPUB, DOCX, PDF and subtitle files',
      why: '**TranslateBooksWithLLMs is a free translator for whole books and documents in EPUB, SRT, DOCX, PDF, TXT, Markdown, PGN and FB2 formats, under the AGPL-3.0 licence.** Its [README](https://github.com/hydropix/TranslateBooksWithLLMs) states the licence, offers a Windows ZIP, macOS ZIPs for Intel and Apple silicon and a Docker build, runs from source on Python 3.11 to 3.14 and serves a page in your browser on port 5000. It lists Ollama as the local option and several cloud providers that need an API key.',
      skip: 'Skip it for scanned PDFs, which the README says are not supported because there is no OCR, and for multi-column layouts, which it calls best effort. With a cloud provider selected your text goes to that provider, and the Runs column shows Hybrid.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose by Job and Licence',
    items: [
      '**Start with the job, then the licence.** A script, a browser page, a screen, a game, a manga page and a book need different tools, and each pick’s line says which job it fits.',
      '**Know the licence family.** MIT and Apache-2.0 are permissive, GPL-3.0 is a copyleft licence that adds conditions when you distribute the code, and AGPL-3.0 adds conditions when you offer modified software over a network. Read the licence text, linked in the sources, and ask a lawyer when money or a product is involved; this page is general information, not legal advice.',
      '**Read two licences, not one.** The app licence covers the code, and the models or language packs an app downloads carry their own licences, so check both before you use the output in a product.',
      '**Check what “offline” covers.** Offline translation needs a downloaded model or language pack, and several picks can also use an online engine: Click\'n\'Translate offers Google without a key, and Translate It and PDFMathTranslate-next name no default. Choose a local engine and translate once with the network off.',
      '**Match the install route to your skills.** Argos Translate and LibreTranslate are installed with pip and used from a terminal, Translate It installs from the browser stores, and Click\'n\'Translate, Koharu and LunaTranslator are desktop apps.',
      '**Do not read open source as a promise.** Public code can be inspected, but it does not guarantee security, support, translation quality or that nothing goes online; check each README and the last update date.',
    ],
  },
  all: {
    title: 'All {N} Free Open-Source Translation Apps in the Directory',
    text: 'This table lists every free app with a PromptQuorum review that is tagged translation and whose record shows a standard open-source licence label. Freemium apps, source-available licences and closed-source apps are not in it, and neither are a language model file and an app whose own licence statements conflict. It also holds narrower tools for video subtitles, live speech, RSS feeds and screenshots, so use the Best-for and Runs columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence label, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models and language packs an app downloads carry their own licences.',
      'Each pick’s licence is confirmed on the maker’s own repository or documentation, linked in the pick, and the picks run from the most permissive licence to copyleft. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about translation quality, language-pair coverage or speed.',
      'An app is only listed with its own PromptQuorum review, and apps that work only through a cloud service or that are closed source are not picks. Apps with no dated update are shown without a date, never as “no update”. Licence summaries are general information, not legal advice.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming open source means offline from the first start.** [Click\'n\'Translate’s README](https://github.com/jabrailkhalil/clickntranslate) says Google works without a key, [Translate It’s README](https://github.com/Translate-It-App/Translate-It) names no default provider and [PDFMathTranslate-next’s site](https://pdf2zh-next.com) names no default service; switch to a local engine and translate once with the network off.',
      '**Treating the code licence as a statement about the models.** The licence of an app and the licence of the language packs or models it downloads are separate, and a model carries the terms its publisher gave it; read both before you use the output in a product.',
      '**Ignoring copyleft conditions when you build something to share.** GPL-3.0 adds conditions when you distribute the code, and AGPL-3.0, used by LibreTranslate, PDFMathTranslate-next and TranslateBooksWithLLMs, also adds them when you offer a modified version over a network; read the licence text and ask a lawyer before you ship a product. This page is general information, not legal advice.',
      '**Reading open source as safe or private.** Public code can be inspected, but it is no guarantee of security or privacy: [Koharu’s maintainer wrote](https://github.com/koharu-rs/koharu/issues/1961) on 9 December 2026 that official builds send crash and error reports to Sentry with no toggle, and a public LibreTranslate site is not a server you run yourself.',
      '**Pointing a screen, game or page translator at private content with an online engine switched on.** Click\'n\'Translate, LunaTranslator and Translate It read what is on your screen or page, and an online engine receives that text; check the engine first, and check a game’s or service’s terms before you hook it or read it automatically. This page is general information, not legal advice.',
      '**Trusting machine translation for official documents.** Have a qualified person check legal, medical or contract text; PromptQuorum has not compared translation quality between these apps.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the best open-source offline translation apps?', a: 'There is no single best one, because it depends on what you translate and on the licence. Argos Translate and Translate It fit scripts and browser pages, Click\'n\'Translate screen text and LibreTranslate your own server, and Koharu, LunaTranslator, PDFMathTranslate-next and TranslateBooksWithLLMs manga, games, scientific PDFs and books.' },
      { q: 'What does open source mean in this list?', a: 'The table lists free apps whose directory record shows a standard open-source licence label, and each pick’s licence was confirmed on the maker’s own repository or documentation. Freemium apps, source-available licences and closed-source apps are left out.' },
      { q: 'Is open source the same as private or safe?', a: 'No. Published code lets you read what an app does, but it does not guarantee security, support, translation quality or that nothing goes online. Check the Runs column, the engine setting and the last update date.' },
      { q: 'What is the difference between MIT, Apache-2.0, GPL-3.0 and AGPL-3.0?', a: 'The [MIT](https://opensource.org/license/mit) and [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) licences are permissive, the [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) is a copyleft licence that adds conditions when you distribute the code, and the [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) adds conditions when you offer modified software over a network. Read the texts, because this is a summary and not legal advice.' },
      { q: 'Which of these apps run on my system?', a: 'Click\'n\'Translate lists Windows, macOS, Linux and Android, Koharu lists Windows, macOS on Apple silicon and Linux, PDFMathTranslate-next lists a Windows EXE, Docker and uv for macOS, and TranslateBooksWithLLMs lists Windows and macOS ZIPs, Docker and a source install. Argos Translate and LibreTranslate install with pip, Translate It runs in the browsers its site lists, and LunaTranslator is a Windows app.' },
      { q: 'Do these apps work without an internet connection?', a: 'They can translate on your own computer or server once you have downloaded a model or language pack, but the details differ. Argos Translate and LibreTranslate are built for local use, Click\'n\'Translate needs a model download for offline translation, and several picks can also use an online engine, so read the Runs column and switch off the network once to check your own setup.' },
      { q: 'Can I use these apps at work or in a product?', a: 'It depends on the licence of the app and of the models it uses. MIT and Apache-2.0 place few conditions on use, GPL-3.0 and AGPL-3.0 add conditions when you distribute or, for AGPL-3.0, offer modified software over a network, and a model can carry its own terms. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s repository licence statement, README or documentation, linked from its pick and from its PromptQuorum review.',
      '[Open Source Initiative: licences](https://opensource.org/licenses): the standard texts behind the licence names on this page.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Translation Apps Compared](/power-local-llm/local-ai-translation-apps-compared): the guide that compares translation apps by documented features, price and licence, from web pages to subtitle files and games.',
      '[Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps): the parent list with picks for every device, speech and servers.',
      '[Best Offline Translation Apps for Mac](/power-local-llm/best-offline-translation-apps-for-mac) and [for Windows](/power-local-llm/best-offline-translation-apps-for-windows): the sibling lists for each system.',
      '[Best Free Open-Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): the neighbour list for open-source apps in other categories.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps) and [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps): the neighbour lists for video subtitles and for reading text from images.',
      '[Best Local LLM for Translation Tasks](/prompt-bites/best-local-llm-for-translation): which models translate, and under which licence, if you run one yourself.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Machine translation', 'Open source', 'Offline translation'],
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
  slug: 'best-offline-translation-apps-open-source',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-translation-apps',
  roundup: { cats: ['translation'], openSource: true, exclude: ['rikai-translate', 'dodari'] },
  guideSlug: 'local-ai-translation-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
