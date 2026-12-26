import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-translation-apps-for-mac/de'
import { copy as fr } from './best-offline-translation-apps-for-mac/fr'
import { copy as ja } from './best-offline-translation-apps-for-mac/ja'
import { copy as zh } from './best-offline-translation-apps-for-mac/zh'
import { copy as es } from './best-offline-translation-apps-for-mac/es'
import { copy as pt } from './best-offline-translation-apps-for-mac/pt'
import { copy as ar } from './best-offline-translation-apps-for-mac/ar'
import { copy as ko } from './best-offline-translation-apps-for-mac/ko'

// Sub-list of best-offline-translation-apps (wave 3): "which translation app should I pick on a Mac?"
// Translation = text, screen text, web pages, books and live speech. Video subtitles and dubbing, OCR and plain speech-to-text have their own lists.
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route (Homebrew, DMG, PKG, script, Safari via the App Store), notarization as the makers state it; each verified on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Offline Translation Apps for Mac: 8 Picks for Any App, Safari and Books',
  seoTitle: 'Offline Translation Apps for Mac: 8 Picks to Try',
  metaDescription: 'Eight Mac apps that translate selected text, screenshots, Safari pages, books and live speech: Easydict, Click\'n\'Translate, Ratica, Tomoru and more.',
  twitterDescription: 'Which translation app should you pick on a Mac? Eight apps for selected text, screenshots, Safari, books and live speech, by chip and macOS version, with facts from the app records.',
  intro: 'Eight apps cover the main ways to translate on a Mac: {app:easydict}, {app:click-n-translate}, {app:linguister}, {app:immersive-translate}, {app:ratica}, {app:dodari}, {app:tomoru} and {app:sokuji}. This list tells you which one to pick for selected text, screen text, Safari or Chrome pages, books and live speech, with the chip and macOS version each maker states, and the [translation list for every device](/power-local-llm/best-offline-translation-apps) covers servers and code. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged translation.',
  audience: 'Mac users who want to translate selected text, screen text, web pages, books or live speech and prefer a translation model that runs on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'offline translation apps for Mac',
  targetKeywords: ['offline translation app mac', 'offline translator mac', 'best translation app for mac', 'translate selected text mac', 'safari translation extension', 'screenshot translator mac', 'translate pdf book mac offline', 'free translation app mac'],
  leadAnswerBlock: '**Start with Easydict, a free Mac-only translator for selected text and screenshots that can use Apple offline translation or Ollama once you switch them on. Pick Immersive Translate for Safari and Ratica for PDF books on an Apple silicon Mac.**',
  quickAnswer: {
    question: 'What is the best offline translation app for Mac?',
    answer: 'It depends on what you translate and on your Mac’s chip. Easydict is the pick for selected text and screenshots, Click\'n\'Translate for text in games and apps, Linguist for Chrome and Firefox, and Immersive Translate for Safari. Ratica and Dodari handle books on Apple silicon, and Tomoru and Sokuji handle live speech.',
    bullets: [
      'Selected text and screenshots in any app: Easydict (free, GPL-3.0; online services are on until you switch to the local ones).',
      'Text on your screen, on an Apple silicon or an Intel Mac: Click\'n\'Translate (free, GPL-3.0; its maker says the Mac build is not notarized).',
      'Chrome or Firefox pages: Linguist (free). Safari pages: Immersive Translate (freemium, closed source).',
      'PDF books: Ratica (free, AGPL-3.0, Apple silicon). EPUB, PDF and TXT books with a browser interface: Dodari (free, Apache-2.0, Apple silicon).',
      'Live subtitles for whatever your Mac plays: Tomoru (macOS 26). Live meetings on Apple silicon or Intel: Sokuji (AGPL-3.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Mac translation apps are picked by what you translate, chip, macOS version and how you install them, with price, platforms and licence read from each app’s directory record.',
    plain: 'A translation app turns text, documents or speech into another language. “Offline” here means the translation step runs on your own Mac with a model you download first. Several apps start on an online service, so check the Runs column and the engine setting.',
    items: [
      'Selected text and screenshots: {app:easydict}. Text on your screen, on an Intel Mac too: {app:click-n-translate}.',
      'Web pages in Chrome or Firefox: {app:linguister}. Web pages in Safari: {app:immersive-translate}.',
      'PDF books on Apple silicon: {app:ratica}. EPUB, PDF and TXT books in a browser window: {app:dodari}.',
      'Live subtitles for any audio on macOS 26: {app:tomoru}. Live speech in meetings: {app:sokuji}.',
      'Video subtitle and dubbing tools and plain transcription apps are different jobs and have their own lists; this list covers text, books and speech.',
    ],
  },
  which: {
    title: 'Pick by Chip and macOS Version First, Then by What You Translate',
    text: '**Check your Mac’s chip and macOS version first, then choose the app for the thing you translate.** This page covers the Mac only; the [translation list for every device](/power-local-llm/best-offline-translation-apps) covers the rest, and each line below names the app to try first.',
    items: [
      '**Selected text, typed text or a screenshot in any app:** {app:easydict}. **Text in games, apps and images, or a file such as DOCX or PDF:** {app:click-n-translate}.',
      '**Pages in Chrome or Firefox:** {app:linguister}. **Pages in Safari:** {app:immersive-translate}.',
      '**A PDF book on an Apple silicon Mac:** {app:ratica}. **EPUB, PDF and TXT books through a browser window:** {app:dodari}. **Books and subtitle files on an Intel Mac:** {app:translate-books-with-llms}, whose maker lists a download for each chip.',
      '**Live subtitles for a video or a call on macOS 26:** {app:tomoru}. **Live translation in a Zoom, Meet or Teams call:** {app:sokuji}.',
      '**Your own scripts or a translation server on the Mac:** {app:argos-translate} for Python and the command line, {app:libretranslate} for a web interface and API.',
      '**Another device or another job:** the [translation list for every device](/power-local-llm/best-offline-translation-apps), the [Windows](/power-local-llm/best-offline-translation-apps-for-windows) and [open-source](/power-local-llm/best-offline-translation-apps-open-source) translation lists, and the [subtitle and dubbing list](/power-local-llm/best-local-subtitle-dubbing-apps) for video.',
    ],
  },
  picks: [
    {
      slug: 'easydict',
      role: 'Mac-Only Translator for Selected Text and Screenshots',
      bestFor: 'Selected text and screenshots',
      why: '**Easydict is a free, open-source Mac app that translates text you type, text you select and an area of the screen you capture.** According to [the maker’s site](https://easydict.app), it needs macOS 13 or later, installs with Homebrew or as a manual download, and uses Option-key shortcuts such as Option + S for screenshot translation. Its [services page](https://easydict.app/docs/services/) suggests Apple Dictionary, MDict, Apple offline translation or Ollama on your Mac for private or offline workflows.',
      skip: 'Skip it if you want offline translation from the first start: the [services page](https://easydict.app/docs/services/) says new installations enable Youdao, DeepL and Built-in AI, and the [Apple Translate guide](https://easydict.app/docs/apple-translate/) says Apple offline translation is off by default and needs macOS 15 or later. Switch to the local services and check the Runs column before you translate anything private.',
    },
    {
      slug: 'click-n-translate',
      role: 'Screen Translator With a Download for Each Mac Chip',
      bestFor: 'Text in apps, games and files',
      why: '**Click\'n\'Translate is a free, GPL-3.0 screen translator: you draw a box around text on your screen and it translates it, and it also translates TXT, Markdown, DOCX, PDF, HTML and RTF files.** According to its [product page](https://translate.clickn.dev/), the Mac build needs macOS 13.4 or later, comes as a separate DMG for Apple silicon and for Intel Macs, and uses Command and Option shortcuts such as Command + Option + T to translate an area. Argos Translate and Hy-MT models run offline after you download them.',
      skip: 'Skip it if you want a notarized app: its [product page](https://translate.clickn.dev/) says the Mac build is signed with a self-signed certificate and is not notarized by Apple, so macOS asks you to confirm it under Privacy & Security. The page does not name a default online engine, so choose an offline model before you translate anything private.',
    },
    {
      slug: 'linguister',
      role: 'Browser Translator for Chrome and Firefox on a Mac',
      bestFor: 'Pages in Chrome or Firefox',
      why: '**Linguist is a free, open-source browser extension that translates whole pages, selected text and subtitles in Chrome and Firefox.** According to its [website](https://linguister.io/), it installs from the Chrome Web Store or addons.mozilla.org, has a built-in offline translator that you switch on in the options page, and can use local translators such as Ollama or LibreTranslate.',
      skip: 'Skip it if you browse in Safari: its [website](https://linguister.io/) names Chrome, Firefox and other Chromium-based browsers and does not mention Safari. Offline translation is an option you enable, so check your language pair and the setting before you rely on it.',
    },
    {
      slug: 'immersive-translate',
      role: 'Bilingual Page Translator With a Safari Extension',
      bestFor: 'Pages in Safari',
      why: '**Immersive Translate is a closed-source extension that shows web pages, PDFs, subtitles and images with the translation next to the original, and it is the only pick here whose maker lists a Mac Safari download.** The [pricing page](https://immersivetranslate.com/en/pricing) lists that download, and the [installation page](https://immersivetranslate.com/en/docs/installation) links the App Store for Safari next to Chrome, Edge and Firefox. Its [docs](https://immersivetranslate.com/en/docs/services/ai) describe pointing it at an Ollama server on your own Mac.',
      skip: 'Skip it if you want open source code: the Licence column lists it as closed source, and the Price column shows freemium. The maker’s [security page](https://immersivetranslate.com/en/security) says the text that needs translating is sent to the translation API, so set up the Ollama option before you translate anything private; the [release notes](https://immersivetranslate.com/en/docs/CHANGELOG) add a Local Translation option for Pro and Max members and name no browsers for it.',
    },
    {
      slug: 'ratica',
      role: 'PDF Book Translator for Apple Silicon Macs',
      bestFor: 'PDF books on Apple silicon',
      why: '**Ratica is a free, AGPL-3.0 app that translates PDF books with a local Gemma model on your Mac and keeps the page layout.** Its [README](https://github.com/kaanncavdar/ratica) lists a macOS (Apple Silicon) DMG that it says is signed and notarized by Apple, names macOS 12 or newer, and says the app works offline after a first download of about 5 to 6 GB.',
      skip: 'Skip it on an Intel Mac, because the README lists only an Apple silicon download, and for scanned PDFs, which it says are not translated yet. The README also says translation without a GPU works but takes many hours.',
    },
    {
      slug: 'dodari',
      role: 'Book Translator in a Browser Window With a Local Gemma 4 Model',
      bestFor: 'EPUB, PDF and TXT books',
      why: '**Dodari is a free, Apache-2.0 translator for whole EPUB, PDF and TXT books that runs a local Gemma 4 model and opens in your browser.** According to its [README](https://github.com/vEduardovich/dodari), it needs an Apple silicon Mac (M1 or later) with macOS 13 or later, you start it with a script in Terminal, and the standard model needs 10 GB of free storage. PDF translations are saved as EPUB.',
      skip: 'Skip it if you do not want to use Terminal, because the README starts the app with a shell script, or if you have an Intel Mac. The README also describes translating through a Claude or ChatGPT command-line tool with a paid plan, which is not a local setup; the Runs column shows Hybrid.',
    },
    {
      slug: 'tomoru',
      role: 'Live Bilingual Subtitles for Whatever Your Mac Plays',
      bestFor: 'Subtitles for videos and calls',
      why: '**Tomoru is a free, open-source menu-bar app that captures your Mac’s system audio and shows floating bilingual subtitles in real time.** Its [install page](https://tomoru.acane.dev/en/help/install/) says it needs macOS 26 or later on an Apple silicon Mac and listens to system audio only, not the microphone. Its [offline page](https://tomoru.acane.dev/en/help/offline/) says speech recognition and translation can both run on your Mac with downloaded models, while translation defaults to a cloud service.',
      skip: 'Skip it if your Mac cannot run macOS 26, has an Intel chip, or you want a notarized installer: the [install page](https://tomoru.acane.dev/en/help/install/) says Intel Macs are not supported and that the app is not notarized by Apple yet, so macOS asks you to confirm it under Privacy & Security. Switch translation to one of the on-device models on the offline page before you rely on it.',
    },
    {
      slug: 'sokuji',
      role: 'Live Speech Translator for Bilingual Meetings',
      bestFor: 'Zoom, Meet and Teams calls',
      why: '**Sokuji is an open-source (AGPL-3.0) app that translates speech live in both directions for bilingual meetings, as a translated voice or as subtitles.** According to its [macOS guide](https://sokuji.kizuna.ai/docs/install/macos), it installs from a notarized PKG for Apple silicon or Intel, needs macOS 13 or later, and adds a virtual audio device that your meeting app can use as a microphone. Its [README](https://github.com/kizuna-ai-lab/sokuji) says local inference runs on your device without a network once models are downloaded, with cloud providers as the alternative.',
      skip: 'Skip it if you only translate text, or if what is said must not reach a cloud provider: with a cloud provider selected, its [privacy page](https://sokuji.kizuna.ai/privacy) says audio, transcripts and translations go from your device to the provider you picked. The same page says usage statistics and error reports go to PostHog, that they never include meeting content, and that there is currently no switch in the app to turn them off.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Install Route and Where the Work Runs',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: Ratica, Dodari and Tomoru list Apple silicon, Tomoru needs macOS 26, Click\'n\'Translate and Sokuji offer a download for each chip, and Easydict needs macOS 13 or later.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Easydict, Click\'n\'Translate and Tomoru start with an online service according to their makers, so switch to an offline engine and translate once with the network off.',
      '**Choose how you want to install it.** Easydict installs with Homebrew, Ratica and Sokuji say they are notarized, Click\'n\'Translate and Tomoru say they are not, Dodari starts from a Terminal script, and the browser pages come from the extension stores or the App Store.',
      '**Download the models while you are online.** Offline translation needs a downloaded model or language pack, in some cases several gigabytes; Ratica names about 5 to 6 GB and Dodari 10 GB of free storage.',
      '**Match the tool to the job.** Selected text, a screenshot, a web page, a book and a live call are different workflows, and an app built for one handles the others poorly or not at all.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Translation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged translation and whose record lists Mac under platforms. It also holds narrower tools for manga, games, subtitles and video, plus extensions and server tools that the record lists for Mac, so use the Best-for and Runs columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the chip, macOS and notarization details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about translation quality, language-pair coverage or speed.',
      'An app is only listed with its own PromptQuorum review, and the translation built into macOS is not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming offline from the first start.** [Easydict’s services page](https://easydict.app/docs/services/) says new installations enable Youdao, DeepL and Built-in AI, and [Tomoru’s offline page](https://tomoru.acane.dev/en/help/offline/) says translation defaults to a cloud service; switch to a local engine and translate once with the network off.',
      '**Installing an Apple silicon app on an Intel Mac.** The makers of Ratica, Dodari and Tomoru list Apple silicon, and [Tomoru’s install page](https://tomoru.acane.dev/en/help/install/) says Intel Macs are not supported, so check your chip under About This Mac first.',
      '**Opening an app that macOS cannot verify without checking the source.** [Click\'n\'Translate](https://translate.clickn.dev/) and [Tomoru](https://tomoru.acane.dev/en/help/install/) say their Mac builds are not notarized by Apple, so download them only from the maker’s own page.',
      '**Starting a big book job without checking format and disk space.** The [Ratica README](https://github.com/kaanncavdar/ratica) says scanned PDFs are not translated yet and the first start downloads about 5 to 6 GB, so check both before you begin a book.',
      '**Translating other people’s calls without telling them.** Sokuji and Tomoru process meeting or system audio, and rules on recording and processing calls differ by country, with some requiring everyone to agree; this page is general information, not legal advice.',
      '**Trusting machine translation for official documents.** Have a qualified person check legal, medical or contract text; PromptQuorum has not compared translation quality between these apps.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline translation app for Mac?', a: 'It depends on what you translate and on your chip. Easydict is the pick for selected text and screenshots, Click\'n\'Translate for text in games and apps, Linguist for Chrome and Firefox, Immersive Translate for Safari, Ratica and Dodari for books on Apple silicon, and Tomoru and Sokuji for live speech.' },
      { q: 'Does the Mac not already have built-in translation?', a: 'It does: Apple’s [Mac guide](https://support.apple.com/guide/mac-help/translate-text-on-mac-mchldd8b3c15/mac) says you select text, Control-click it and choose Translate in many apps, and that you download languages under System Settings > General > Language & Region > Translation Languages. The guide also says offline translations may be less accurate than translations processed using Apple servers. This list covers separate apps, which their makers describe with extras such as screenshot translation, books and local models; PromptQuorum did not compare them with the built-in feature.' },
      { q: 'Which of these translation apps work on an Intel Mac?', a: 'It depends on the app. Click\'n\'Translate and Sokuji list a download for Intel Macs, while Ratica, Dodari and Tomoru list Apple silicon and Tomoru says Intel Macs are not supported. Easydict’s pages name macOS 13 or later but no chip, so check its download before you rely on it.' },
      { q: 'Which of these Mac translation apps are free?', a: 'Easydict, Click\'n\'Translate, Linguist, Ratica, Dodari, Tomoru and Sokuji are listed as free, and Immersive Translate as freemium. Cloud engines you connect, such as an online translation service, are billed separately by their providers. Check each review for limits and optional paid parts.' },
      { q: 'Which pick works in Safari?', a: 'Immersive Translate is the one whose maker lists a Mac Safari download, through the App Store. Linguist names Chrome, Firefox and other Chromium-based browsers and does not mention Safari. Check the extension’s page for the current way to install it.' },
      { q: 'Do I need the internet to translate offline on a Mac?', a: 'Usually once: offline engines need a downloaded model or language pack, and after that translation can run without a connection. Apple’s guide describes the same download step for the built-in languages. The Runs column shows Local or Hybrid, and a Hybrid app can also use online services, so switch off Wi-Fi after the download and translate once to check your own setup.' },
      { q: 'Which macOS permissions do these translation apps ask for?', a: 'The makers list a few. Tomoru’s [install page](https://tomoru.acane.dev/en/help/install/) lists System Audio Recording and, for translating text on screen, Screen Recording; Sokuji’s [macOS guide](https://sokuji.kizuna.ai/docs/install/macos) lists Microphone access. Read each prompt before you allow it, and grant access only to an app you installed from the maker’s own page.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      '[Apple’s Mac guide to translating text](https://support.apple.com/guide/mac-help/translate-text-on-mac-mchldd8b3c15/mac): the built-in feature mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Translation Apps Compared](/power-local-llm/local-ai-translation-apps-compared): the guide that compares translation apps by documented features, price and licence, from web pages to subtitle files and games.',
      '[Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps): the parent list with picks for every device, servers and code.',
      '[Best Offline Translation Apps for Windows](/power-local-llm/best-offline-translation-apps-for-windows) and [Best Open-Source Offline Translation Apps](/power-local-llm/best-offline-translation-apps-open-source): the sibling lists for Windows and for open-source code.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps), [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps) and [Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac): the neighbour lists for video subtitles, text recognition and recordings.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): general local AI apps on a Mac, and [Best Local LLM for Translation Tasks](/prompt-bites/best-local-llm-for-translation): which models translate, if you run one yourself.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Machine translation', 'macOS', 'Offline translation'],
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
  slug: 'best-offline-translation-apps-for-mac',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-translation-apps',
  roundup: { cats: ['translation'], plat: 'mac', exclude: ['inboxly', 'transub'] },
  guideSlug: 'local-ai-translation-apps-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
