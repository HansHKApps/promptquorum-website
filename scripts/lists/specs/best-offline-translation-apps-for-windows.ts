import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-translation-apps-for-windows/de'
import { copy as fr } from './best-offline-translation-apps-for-windows/fr'
import { copy as ja } from './best-offline-translation-apps-for-windows/ja'
import { copy as zh } from './best-offline-translation-apps-for-windows/zh'
import { copy as es } from './best-offline-translation-apps-for-windows/es'
import { copy as pt } from './best-offline-translation-apps-for-windows/pt'
import { copy as ar } from './best-offline-translation-apps-for-windows/ar'
import { copy as ko } from './best-offline-translation-apps-for-windows/ko'

// Sub-list of best-offline-translation-apps (wave 3): "which translation app should I pick on a Windows PC?"
// Translation = text, screen text, web pages, books, games and live speech. Video subtitles and dubbing, OCR and plain speech-to-text have their own lists.
// Picks chosen for Windows: Windows version and bitness, install route (installer, portable ZIP, browser store), code signing and SmartScreen as the makers state it, GPU need; each verified on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Offline Translation Apps for Windows: 8 Picks for Text, Screens and Books',
  seoTitle: 'Offline Translation Apps for Windows: 8 Picks to Try',
  metaDescription: 'Eight Windows apps that translate selected text, screenshots, browser pages, books, games and live speech: STranslate, QTranslate, Ratica, Sokuji and more.',
  twitterDescription: 'Which translation app should you pick on a Windows PC? Eight apps for selected text, screenshots, browser pages, books, games and live speech, by Windows version and install route, with facts from the app records.',
  intro: 'Eight apps cover the main ways to translate on a Windows PC: {app:stranslate}, {app:qtranslate}, {app:click-n-translate}, {app:kiss-translator}, {app:ratica}, {app:translate-books-with-llms}, {app:sokuji} and {app:lunatranslator}. This list tells you which one to pick for selected text, screen text, browser pages, books, live speech and games, with the Windows version, install route and code-signing details each maker states, and the [translation list for every device](/power-local-llm/best-offline-translation-apps) covers servers and code. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged translation.',
  audience: 'Windows users who want to translate selected text, screen text, web pages, books, games or live speech and prefer a translation model that runs on their own PC',
  readTime: '8 min read',
  primaryTerm: 'offline translation apps for Windows',
  targetKeywords: ['offline translation app windows', 'offline translator windows 11', 'best translation app for windows', 'translate selected text windows', 'screenshot translator windows', 'translate pdf book windows offline', 'free translation software windows', 'visual novel translator windows'],
  leadAnswerBlock: '**Start with STranslate, a free Windows-only tool for selected text and screenshots whose built-in OCR can read text offline and whose translation services are plugins, Ollama among them. Pick KISS Translator for Chrome, Edge and Firefox pages and Ratica for PDF books.**',
  quickAnswer: {
    question: 'What is the best offline translation app for Windows?',
    answer: 'It depends on what you translate and on your PC. STranslate is the pick for selected text and screenshots, QTranslate for a hotkey pop-up, Click\'n\'Translate for text in apps, games and files, and KISS Translator for browser pages. Ratica and TranslateBooksWithLLMs handle books, Sokuji handles live meetings and LunaTranslator handles visual novels.',
    bullets: [
      'Selected text and screenshots: STranslate (free, MIT; the OCR is built in and the translation services are plugins). A hotkey pop-up: QTranslate (free, MPL 2.0; AI services can point at Ollama or LM Studio).',
      'Text on your screen, in games and in files: Click\'n\'Translate (free, GPL-3.0; its maker says the Windows build uses a self-signed certificate).',
      'Pages in Chrome, Edge or Firefox: KISS Translator (free, GPL-3.0; the on-device models need the full version, not the Lite build).',
      'Books: Ratica for PDFs (free, AGPL-3.0; an NVIDIA GPU is recommended) and TranslateBooksWithLLMs for EPUB, DOCX, PDF, TXT and subtitle files (free, AGPL-3.0).',
      'Live meetings: Sokuji (AGPL-3.0, Windows 10 or 11). Visual novels and emulator games: LunaTranslator (GPL-3.0, 64-bit Windows 10 or 11).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Windows translation apps are picked by what you translate, Windows version, install route and GPU need, with price, platforms and licence read from each app’s directory record.',
    plain: 'A translation app turns text, documents or speech into another language. “Offline” here means the translation step runs on your own PC with a model you download first. Several apps do not name an offline engine as their default, so check the Runs column and the engine setting.',
    items: [
      'Selected text and screenshots: {app:stranslate}. A pop-up translator on a hotkey: {app:qtranslate}.',
      'Text on your screen and in files: {app:click-n-translate}. Visual novels and emulator games: {app:lunatranslator}.',
      'Web pages in Chrome, Edge or Firefox: {app:kiss-translator}.',
      'PDF books: {app:ratica}. Books, documents and subtitle files in a browser window: {app:translate-books-with-llms}. Live speech in meetings: {app:sokuji}.',
      'Video subtitle and dubbing tools and plain transcription apps are different jobs and have their own lists; this list covers text, books, games and speech.',
    ],
  },
  which: {
    title: 'Pick by Windows Version, Install Route and GPU First, Then by What You Translate',
    text: '**Check your Windows version, how you want to install the app and whether the PC has a GPU, then choose the app for the thing you translate.** This page covers Windows only; the [translation list for every device](/power-local-llm/best-offline-translation-apps) covers the rest, and each line below names the app to try first.',
    items: [
      '**Selected text, typed text or a screenshot in any app:** {app:stranslate}. **A pop-up on a hotkey, with screen OCR:** {app:qtranslate}.',
      '**Text in games, apps and images, or a file such as DOCX or PDF:** {app:click-n-translate}. **Visual novels and emulator games:** {app:lunatranslator}.',
      '**Pages in Chrome, Edge or Firefox:** {app:kiss-translator}.',
      '**A PDF book:** {app:ratica}. **EPUB, DOCX, PDF, TXT and subtitle files through a browser window:** {app:translate-books-with-llms}.',
      '**Live translation in a Zoom, Meet or Teams call:** {app:sokuji}. **Live bilingual subtitles for whatever the PC plays, on Windows 10 or 11:** {app:tomoru}.',
      '**Libraries and servers for your own scripts, another device or another job:** the [translation list for every device](/power-local-llm/best-offline-translation-apps) with {app:argos-translate} and {app:libretranslate}, the [Mac](/power-local-llm/best-offline-translation-apps-for-mac) and [open-source](/power-local-llm/best-offline-translation-apps-open-source) translation lists, and the [subtitle and dubbing list](/power-local-llm/best-local-subtitle-dubbing-apps) for video.',
    ],
  },
  picks: [
    {
      slug: 'stranslate',
      role: 'Windows-Only Translator for Selected Text and Screenshots',
      bestFor: 'Selected text and screenshots',
      why: '**STranslate is a free, MIT-licensed tool built for Windows that translates text you type or select and text in screenshots.** Its [site](https://stranslate.zggsong.com) says it translates text as you select it, shows the translation in place on a screenshot, and adds translation, OCR and speech services through plugins, with DeepL, Gemini and Ollama as examples. Its [OCR page](https://stranslate.zggsong.com/docs/ocr/) says the built-in WeChat OCR engine can recognize text offline, and its [install page](https://stranslate.zggsong.com/docs/install/) offers an installer or a portable ZIP and says you need the .NET Desktop Runtime 10.',
      skip: 'Skip it if you do not read Chinese, because the site and docs linked here are in Chinese, and if you want a stated Windows version or default engine: the pages name neither a minimum Windows version nor a default translation service. Check which services are on, and add a local one such as the Ollama plugin, before you translate anything private.',
    },
    {
      slug: 'qtranslate',
      role: 'Pop-Up Translator With a Hotkey and a Portable Download',
      bestFor: 'Pop-up translation on a hotkey',
      why: '**QTranslate is a free, open-source pop-up translator: you select text anywhere, press Ctrl + Q and the translation appears, and Ctrl + I draws a box for screen OCR.** According to its [site](https://qtranslate-app.web.app/), the Windows download is a portable ZIP with 64-bit Java included, you run QTranslate.exe, and its AI services can point at Ollama or LM Studio on your own PC. The site says version 1.5.0 uses the MPL 2.0 licence and earlier releases keep their original licences.',
      skip: 'Skip it if you want a ready-made offline setup: the [site](https://qtranslate-app.web.app/) lists Google first among its bundled services and names no default, so switch to the AI service you run yourself and check the Runs column before you translate anything private. The licence line covers version 1.5.0 only.',
    },
    {
      slug: 'click-n-translate',
      role: 'Screen Translator With an Installer, a Portable ZIP and Store Editions',
      bestFor: 'Text in apps, games and files',
      why: '**Click\'n\'Translate is a free, GPL-3.0 screen translator: you draw a box around text on your screen and it translates it, and it also translates TXT, Markdown, DOCX, PDF, HTML and RTF files.** According to its [product page](https://translate.clickn.dev/), the Windows build targets Windows 10 or 11 on x64, comes as an installer or a portable ZIP (Microsoft Store editions also exist), and uses Ctrl + Alt shortcuts such as Ctrl + Alt + T to translate an area. Argos Translate and Hy-MT models run offline after you download them, and the page says text on screen can be read with Windows OCR among other engines.',
      skip: 'Skip it if you want a publicly trusted code-signing certificate: its [product page](https://translate.clickn.dev/) says the Windows and Mac builds use a self-signed certificate that is not publicly trusted on Windows, and that a SmartScreen warning is a reputation warning, not an antivirus detection. The page does not name a default online engine, so choose an offline model before you translate anything private.',
    },
    {
      slug: 'kiss-translator',
      role: 'Bilingual Page Translator for Chrome, Edge and Firefox',
      bestFor: 'Pages in Chrome, Edge and Firefox',
      why: '**KISS Translator is a free, GPL-3.0 extension that shows web pages with the translation next to the original, and it also translates subtitles, input boxes and files such as TXT, Markdown, PDF and EPUB.** According to its [README](https://github.com/fishjar/kiss-translator), it installs from the Chrome Web Store, Edge Add-ons or Firefox Add-ons, supports Chrome’s built-in AI and an on-device AI module, and reaches Ollama through the OpenAI-compatible protocol.',
      skip: 'Skip it if you installed a Lite build and want local models: the [README](https://github.com/fishjar/kiss-translator) says Lite builds leave out the on-device runtime and use online translation, OCR and speech recognition, so local models need the full version. The README does not name a default translation service, so choose one before you translate anything private.',
    },
    {
      slug: 'ratica',
      role: 'PDF Book Translator With a Local Gemma Model',
      bestFor: 'PDF books',
      why: '**Ratica is a free, AGPL-3.0 app that translates PDF books with a local Gemma model on your PC and keeps the page layout.** Its [README](https://github.com/kaanncavdar/ratica) lists a Windows setup file for Windows 10 and 11, recommends an NVIDIA GPU with 6 GB or more (CUDA), says AMD and Intel GPUs should work through Vulkan but are untested, and says the app works offline after a first download of about 5 to 6 GB.',
      skip: 'Skip it if the PC has no GPU or you need scanned PDFs: the README says translation without a GPU works but takes many hours, and scanned pages are not translated yet. It also says the installer is not code-signed yet, so Windows may show “Windows protected your PC” and ask you to confirm under More info.',
    },
    {
      slug: 'translate-books-with-llms',
      role: 'Book and Subtitle Translator in a Browser Window',
      bestFor: 'Books, documents and subtitle files',
      why: '**TranslateBooksWithLLMs is a free, AGPL-3.0 translator for whole books and documents in EPUB, SRT, DOCX, PDF, TXT, Markdown, PGN and FB2 formats.** Its [README](https://github.com/hydropix/TranslateBooksWithLLMs) offers a Windows ZIP: you extract it, run TranslateBook.exe, open the page it serves in your browser on port 5000 and choose a provider at the first launch. It needs Ollama only for the free local option, and cloud providers need an API key.',
      skip: 'Skip it for scanned PDFs, which the README says are not supported because there is no OCR, and if you want a setup file: the README’s Windows download is a ZIP. With a cloud provider selected your text goes to that provider, and the Runs column shows Hybrid.',
    },
    {
      slug: 'sokuji',
      role: 'Live Speech Translator for Bilingual Meetings',
      bestFor: 'Zoom, Meet and Teams calls',
      why: '**Sokuji is an open-source (AGPL-3.0) app that translates speech live in both directions for bilingual meetings, as a translated voice or as subtitles.** According to its [Windows guide](https://sokuji.kizuna.ai/docs/install/windows), it installs from an .exe installer that is code-signed through SignPath Foundation, needs Windows 10 (version 1903 or later) or Windows 11 on a 64-bit processor with at least 4 GB of RAM, and uses the free VB-CABLE virtual audio driver so that meeting apps can hear the translated voice. Its [README](https://github.com/kizuna-ai-lab/sokuji) says local inference runs on your device without a network once models are downloaded, with cloud providers as the alternative.',
      skip: 'Skip it if you only translate text, or if what is said must not reach a cloud provider: with a cloud provider selected, its [privacy page](https://sokuji.kizuna.ai/privacy) says audio, transcripts and translations go from your device to the provider you picked. The same page says usage statistics and error reports go to PostHog, that they never include meeting content, and that there is currently no switch in the app to turn them off.',
    },
    {
      slug: 'lunatranslator',
      role: 'Visual Novel and Game Translator With Text Hooks and OCR',
      bestFor: 'Visual novels and games',
      why: '**LunaTranslator is a free, GPL-3.0 translator for visual novels and games on Windows that mainly extracts game text with a hook and offers OCR as the alternative.** Its [docs](https://docs.lunatranslator.org/en/) say it supports almost all translation engines, including large language model and offline translation, and can hook emulators for most Switch, PSP, PSV and PS2 games. Its [download notes](https://github.com/HIllya51/LunaTranslator/blob/main/docs/en/README.md) list a 64-bit build for Windows 11 and Windows 10 (1803 or later) that you extract to any folder.',
      skip: 'Skip it if you do not translate games or visual novels, because it is built around text hooks and emulator support. The [download notes](https://github.com/HIllya51/LunaTranslator/blob/main/docs/en/README.md) also list legacy builds for older Windows versions and say they run less stably and lack some features; the Runs column shows Hybrid, so online engines are available too.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Windows Version, Install Route, GPU and Where the Work Runs',
    items: [
      '**Check your Windows version first.** The makers state their own limits: Click\'n\'Translate lists Windows 10 or 11 on x64, Ratica lists Windows 10 and 11, Sokuji lists Windows 10 (1903 or later) or 11 on a 64-bit processor, LunaTranslator lists 64-bit Windows 11 and 10 (1803 or later), and STranslate needs the .NET Desktop Runtime 10.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. STranslate, Click\'n\'Translate and KISS Translator name no default engine on the pages linked here and QTranslate lists Google first, so choose a local engine and translate once with the network off.',
      '**Choose how you want to install it, and expect SmartScreen.** STranslate offers an installer or a portable ZIP, QTranslate, TranslateBooksWithLLMs and LunaTranslator are ZIPs you extract, Click\'n\'Translate has an installer, a ZIP and Store editions, and Ratica and Sokuji have setup files. Click\'n\'Translate uses a self-signed certificate and Ratica’s installer is not code-signed yet, according to their makers.',
      '**Download the models and check the GPU while you are online.** Offline translation needs a downloaded model or language pack, in some cases several gigabytes; Ratica names about 5 to 6 GB and recommends an NVIDIA GPU with 6 GB or more.',
      '**Match the tool to the job.** Selected text, a screenshot, a web page, a book, a game and a live call are different workflows, and an app built for one handles the others poorly or not at all.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Translation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged translation and whose record lists Windows under platforms. It also holds narrower tools for manga, video subtitles and games, plus extensions, libraries and server tools that the record lists for Windows, so use the Best-for and Runs columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the Windows version, install route and code-signing details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about translation quality, language-pair coverage or speed.',
      'An app is only listed with its own PromptQuorum review, and the translation built into Windows and Microsoft Edge is not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming offline from the first start.** [QTranslate’s site](https://qtranslate-app.web.app/) lists Google first among its bundled services, and the pages of [STranslate](https://stranslate.zggsong.com), [Click\'n\'Translate](https://translate.clickn.dev/) and [KISS Translator](https://github.com/fishjar/kiss-translator) name no default engine; switch to a local engine and translate once with the network off.',
      '**Clicking through a SmartScreen warning without checking the source.** [Click\'n\'Translate](https://translate.clickn.dev/) says its Windows build uses a self-signed certificate and the [Ratica README](https://github.com/kaanncavdar/ratica) says its installer is not code-signed yet, so download them only from the maker’s own page; PromptQuorum has not scanned these downloads.',
      '**Starting a big book job without checking GPU, format and disk space.** The [Ratica README](https://github.com/kaanncavdar/ratica) says translation without a GPU takes many hours, scanned PDFs are not translated yet and the first start downloads about 5 to 6 GB, so check all three before you begin a book.',
      '**Picking a legacy build on a current PC.** [LunaTranslator’s download notes](https://github.com/HIllya51/LunaTranslator/blob/main/docs/en/README.md) list the 64-bit build for Windows 11 and 10 (1803 or later) and say the legacy builds run less stably and lack some features.',
      '**Translating other people’s calls without telling them.** Sokuji processes meeting audio, and rules on recording and processing calls differ by country, with some requiring everyone to agree; this page is general information, not legal advice.',
      '**Trusting machine translation for official documents.** Have a qualified person check legal, medical or contract text; PromptQuorum has not compared translation quality between these apps.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline translation app for Windows?', a: 'It depends on what you translate and on your PC. STranslate is the pick for selected text and screenshots, QTranslate for a hotkey pop-up, Click\'n\'Translate for text in apps, games and files, KISS Translator for browser pages, Ratica and TranslateBooksWithLLMs for books, Sokuji for live meetings and LunaTranslator for visual novels.' },
      { q: 'Which of these translation apps come as a portable download?', a: 'STranslate, QTranslate and Click\'n\'Translate list a portable ZIP, and TranslateBooksWithLLMs and LunaTranslator are ZIPs you extract and run. Ratica and Sokuji list setup files, and KISS Translator installs from the browser stores. Check each maker’s page for the current download.' },
      { q: 'Why does Windows show a SmartScreen warning for some of these apps?', a: 'The makers give reasons: Click\'n\'Translate says its builds use a self-signed certificate, Ratica says its installer is not code-signed yet, and Sokuji says SmartScreen can warn about a signed installer it has not seen often. Download only from the maker’s own page, because PromptQuorum has not scanned these files and this answer is not a security guarantee.' },
      { q: 'Which of these translation apps need a GPU?', a: 'Ratica’s README recommends an NVIDIA GPU with 6 GB or more and says translation without a GPU works but takes many hours. The pages linked for the other picks do not state a GPU requirement, and KISS Translator’s README says on-device performance depends on your hardware.' },
      { q: 'Which Windows versions do these translation apps support?', a: 'The makers name some: Click\'n\'Translate lists Windows 10 or 11 on x64, Ratica Windows 10 and 11, Sokuji Windows 10 (1903 or later) or 11 on a 64-bit processor, and LunaTranslator 64-bit Windows 11 and 10 (1803 or later). STranslate names the .NET Desktop Runtime 10 but no Windows version, so check its download before you rely on it.' },
      { q: 'Which of these Windows translation apps are free?', a: 'All eight picks are listed as free: STranslate, QTranslate, Click\'n\'Translate, KISS Translator, Ratica, TranslateBooksWithLLMs, Sokuji and LunaTranslator. Cloud engines you connect, such as an online translation service, are billed separately by their providers. Check each review for limits and optional paid parts.' },
      { q: 'Do I need the internet to translate offline on Windows?', a: 'Usually once: offline engines need a downloaded model or language pack, and after that translation can run without a connection. The Runs column shows Local or Hybrid, and a Hybrid app can also use online services, so switch off Wi-Fi after the download and translate once to check your own setup.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Translation Apps Compared](/power-local-llm/local-ai-translation-apps-compared): the guide that compares translation apps by documented features, price and licence, from web pages to subtitle files and games.',
      '[Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps): the parent list with picks for every device, servers and code.',
      '[Best Offline Translation Apps for Mac](/power-local-llm/best-offline-translation-apps-for-mac) and [Best Open-Source Offline Translation Apps](/power-local-llm/best-offline-translation-apps-open-source): the sibling lists for the Mac and for open-source code.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps), [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps) and [Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows): the neighbour lists for video subtitles, text recognition and recordings.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): general local AI apps on a Windows PC, and [Best Local LLM for Translation Tasks](/prompt-bites/best-local-llm-for-translation): which models translate, if you run one yourself.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Machine translation', 'Microsoft Windows', 'Offline translation'],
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
  slug: 'best-offline-translation-apps-for-windows',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-translation-apps',
  roundup: { cats: ['translation'], plat: 'win', exclude: ['rikai-translate'] },
  guideSlug: 'local-ai-translation-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
