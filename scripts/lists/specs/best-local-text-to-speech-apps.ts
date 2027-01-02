import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-text-to-speech-apps/de'
import { copy as fr } from './best-local-text-to-speech-apps/fr'
import { copy as ja } from './best-local-text-to-speech-apps/ja'
import { copy as zh } from './best-local-text-to-speech-apps/zh'
import { copy as es } from './best-local-text-to-speech-apps/es'
import { copy as pt } from './best-local-text-to-speech-apps/pt'
import { copy as ar } from './best-local-text-to-speech-apps/ar'
import { copy as ko } from './best-local-text-to-speech-apps/ko'

// List #19 (wave 1): text to speech. Question answered: "which local text-to-speech app do I pick to read text aloud on my own computer?"
// This is the app overview. The narrower pages (best-local-tts-mac, best-local-tts-nvidia-gpu, best-local-tts-raspberry-pi, best-tts-for-ollama)
// compare engines for one machine or setup and are linked under Related. Voice cloning gets its own list later and is not linked here.
export const en: ListCopy = {
  title: 'Best Local Text-to-Speech Apps: 9 Picks for Reading Text Aloud',
  seoTitle: 'Best Local Text-to-Speech Apps: 9 Picks to Read Aloud',
  metaDescription: 'Nine local text-to-speech apps that read text aloud on your device: Parrot, Univocal, Sandbook, Piper and more. Platforms, price and licence compared.',
  twitterDescription: 'Which local text-to-speech app should you pick? Nine apps that read text aloud on your own computer or phone, by device and job, with price and licence.',
  intro: 'Nine apps cover the main ways to read text aloud on your own device: {app:vocaldi}, {app:parrot}, {app:univocal}, {app:sandbook}, {app:localtext2voice}, {app:ebook2audiobook}, {app:tts-webui}, {app:piper-tts} and {app:mlx-audio}. This list tells you which one to pick for your computer or phone, and whether you need a read-aloud shortcut, a book reader, audio files or a speech engine for your own code. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged text to speech.',
  audience: 'People who want to hear text read aloud on their own computer or phone, or turn documents and e-books into audio, without sending the text to an online speech service',
  readTime: '8 min read',
  primaryTerm: 'local text-to-speech apps',
  targetKeywords: ['local text to speech', 'offline text to speech', 'best local text to speech app', 'text to speech app offline', 'read text aloud offline', 'open source text to speech', 'local tts app', 'ebook to audiobook offline'],
  leadAnswerBlock: '**Parrot reads selected text aloud on Windows, macOS and Linux, Univocal does it on a Mac for a one-time price, and Sandbook reads books and PDFs on iPhone, iPad and Mac. For audio files from long texts pick LocalText2Voice or ebook2audiobook; developers can start with Piper.**',
  quickAnswer: {
    question: 'Which local text-to-speech app should I pick to read text aloud?',
    answer: 'It depends on your device and on what you do with the audio. Parrot is the free pick for reading selected text aloud on a Windows, Mac or Linux computer, Univocal does the same on a Mac for a one-time price, and Sandbook reads books and PDFs on Apple devices. LocalText2Voice and ebook2audiobook make audio files from long texts, and Piper, MLX-Audio and TTS WebUI are for people who want an engine or many models.',
    bullets: [
      'Windows, macOS, Linux, read selected text aloud: Parrot (free, MIT licence).',
      'Mac, paid with dictation included: Univocal (one-time price).',
      'iPhone, iPad and Mac, books and PDFs: Sandbook (free).',
      'Audio files: LocalText2Voice (Windows, MP3) or ebook2audiobook (e-books to audiobooks, Apache-2.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine text-to-speech apps are picked by device and job, with price, platforms and licence read from each app’s directory record.',
    plain: 'Text to speech turns written text into spoken audio. “Local” means the app generates the voice on your own computer or phone instead of sending the text to a web service, although some apps download a voice model once or offer optional online engines, so check the Runs column. The app and the voice model are two different things, and each model carries its own licence.',
    items: [
      'Read selected text aloud on a desktop: {app:parrot} (free). On a Mac, with dictation too: {app:univocal} (paid, one-time price).',
      'Books, PDFs and articles on iPhone, iPad and Mac: {app:sandbook} (free).',
      'Audio files from long texts: {app:localtext2voice} on Windows, {app:ebook2audiobook} for e-books on Windows, Mac and Linux.',
      'For your own code or many models in one interface: {app:piper-tts}, {app:mlx-audio} and {app:tts-webui}.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about voice quality or speed.',
      'Read-aloud shortcut on a Mac, paid once: {app:vocaldi}.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by device first, then by what you want to do with the audio.** Each line names the app to try first.',
    items: [
      '**Read selected text aloud on Windows, Mac or Linux:** {app:parrot}. **Mac, paid, with dictation in the same app:** {app:univocal}.',
      '**Books, PDFs and web articles on iPhone, iPad or Mac:** {app:sandbook}.',
      '**Long texts to MP3 files on Windows:** {app:localtext2voice}. **E-books to audiobooks on Windows, Mac or Linux:** {app:ebook2audiobook}; the table also lists {app:pandrator} for audiobooks on Windows and Linux.',
      '**Many voice models in one web interface:** {app:tts-webui}.',
      '**A speech engine for your own scripts or server:** {app:piper-tts} (command line, Python, HTTP) or {app:mlx-audio} (Apple silicon Mac, OpenAI-compatible server); the table also lists {app:coqui-tts}.',
      '**An engine for one specific machine or setup:** the narrower guides [Best Local TTS Engine for Mac](/power-local-llm/best-local-tts-mac), [for an NVIDIA GPU](/power-local-llm/best-local-tts-nvidia-gpu), [for Raspberry Pi](/power-local-llm/best-local-tts-raspberry-pi) and [for Ollama](/power-local-llm/best-tts-for-ollama) compare engines for that hardware.',
      '**The opposite direction, speech to text:** [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps).',
      '**Selected text read aloud on a Mac, with dictation included:** {app:vocaldi}.',
      '**A narrower list:** a separate list with its own picks exists for [Windows](/power-local-llm/best-local-text-to-speech-apps-for-windows) and for [open-source apps](/power-local-llm/best-local-text-to-speech-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'parrot',
      role: 'Read Selected Text Aloud on Windows, Mac and Linux',
      bestFor: 'Read-aloud shortcut on a desktop',
      why: '**Parrot is a free, MIT-licensed app that reads any text you select aloud when you press a shortcut.** According to its README it runs on Windows, Linux and Apple silicon Macs, uses the Kokoro-82M voice model, downloads that model on first launch and then works offline.',
      skip: 'Skip it if you want audio files from long texts or a phone app: it is built to read selected text aloud, and LocalText2Voice, ebook2audiobook and Sandbook are built for those jobs.',
    },
    {
      slug: 'univocal',
      role: 'Mac App for Reading Aloud and Dictation',
      bestFor: 'Mac, paid, read aloud and dictate',
      why: '**Univocal is a Mac app that reads selected text aloud and types what you dictate, sold as a one-time purchase without a subscription.** According to its website both run on an Apple silicon Mac with macOS 14 or later, the read-aloud shortcut is ⌥⇧R, and it lists 32 languages and offers a free trial.',
      skip: 'Skip it if you want a free app or use Windows, Linux or a phone: its website lists only the Mac. The site does not name the voice model it uses.',
    },
    {
      slug: 'sandbook',
      role: 'Free Book and PDF Reader for iPhone, iPad and Mac',
      bestFor: 'Listening to books and documents on Apple devices',
      why: '**Sandbook is a free text-to-speech reader for iPhone, iPad and Mac that reads books, documents and web articles aloud.** According to its website it reads EPUB, PDF, Word, TXT, RTF, Markdown and HTML files and web pages, generates the voice on the device with the Kokoro-82M model, needs no account and has no ads or subscription.',
      skip: 'Skip it if you use Windows, Linux or Android, or need a voice outside its six languages: English, Spanish, French, Italian, Brazilian Portuguese and Hindi. Its website notes that it has no MOBI support or sync between devices and needs a connection to add a web page.',
    },
    {
      slug: 'localtext2voice',
      role: 'Windows App That Turns Long Texts Into MP3 Files',
      bestFor: 'Long texts to audio files on Windows',
      why: '**LocalText2Voice is a free, MIT-licensed Windows app that turns long texts such as books, lessons and scripts into narration and podcast-style MP3 files.** According to its page it reads pasted text and TXT, Markdown and DOCX files, runs local engines including Piper, Kokoro and Chatterbox, and can add background music and fades.',
      skip: 'Skip it if you are not on Windows or need a format other than MP3. Its page also mentions optional cloud APIs that may be paid, so leave them off if the text must stay on your computer.',
    },
    {
      slug: 'ebook2audiobook',
      role: 'E-Books to Audiobooks With Chapters',
      bestFor: 'E-books and long documents to audiobooks',
      why: '**ebook2audiobook is a free, Apache-2.0 tool that converts e-books into audiobooks with chapters and metadata.** According to its README it reads EPUB, PDF, MOBI, TXT and DOCX files, writes M4B, MP3, FLAC or WAV, runs on Windows, macOS and Linux with a browser interface or a headless command line, and supports many engines including XTTSv2, Piper and Kokoro.',
      skip: 'Skip it if you want a quick read-aloud shortcut or have no graphics card: the README warns that speech engines run slowly on a CPU. It says it is meant for legally acquired e-books without DRM, and it names model weights that are non-commercial.',
    },
    {
      slug: 'tts-webui',
      role: 'One Web Interface for Many Speech Models',
      bestFor: 'Trying many local voice models',
      why: '**TTS WebUI is a free, MIT-licensed web interface that installs and runs many text-to-speech and audio models from one place.** According to its README it runs on Windows, Linux and macOS, adds each engine as an extension (Bark, Kokoro, Piper, XTTSv2 and others) and offers an OpenAI-compatible speech API on your own computer.',
      skip: 'Skip it if you want one finished app with one voice: each engine is a separate, large download, and the README says model weights have their own licences. It also lists a MiniMax Cloud TTS option, so check which engine you use if the text must stay on your computer.',
    },
    {
      slug: 'piper-tts',
      role: 'Local Speech Engine for Scripts and Servers',
      bestFor: 'Developers, command line and server',
      why: '**Piper is a free, GPL-3.0 licensed local neural text-to-speech engine that you run from the command line, from Python or as a web server.** According to its README it has guides for the command line, a Python API, an HTTP API and a C and C++ library, and a list of voices.',
      skip: 'Skip it if you want a window with buttons or a read-aloud shortcut: Piper is an engine, and apps such as ebook2audiobook, LocalText2Voice and TTS WebUI list it as one of theirs.',
    },
    {
      slug: 'mlx-audio',
      role: 'Python Library and Local Server for Apple Silicon',
      bestFor: 'Developers on an Apple silicon Mac',
      why: '**MLX-Audio is a free, MIT-licensed Python library that runs speech models on Apple silicon Macs.** According to its README it covers text to speech, speech to text and speech-to-speech, installs with pip, includes models such as Kokoro and Qwen3-TTS and offers an OpenAI-compatible REST API through a local server.',
      skip: 'Skip it if you use Windows, Linux or an Intel Mac, or want a ready-made app: it needs an Apple silicon Mac and Python, and ffmpeg for some audio formats.',
    },
    {
      slug: 'vocaldi',
      role: 'Mac Shortcut That Reads Selected Text Aloud',
      bestFor: 'Mac read-aloud and dictation',
      why: '**Vocaldi is a Mac menu bar app that, according to [its site](https://vocaldi.com), reads the selected text or the clipboard aloud with the Kokoro model on the Mac.** A second shortcut dictates, and the licence is a one-time purchase after a free trial.',
      skip: 'Skip it if you want a free or open-source app, or audio files as output, which the pages read for this list do not describe. It is a paid beta for Apple silicon Macs with macOS 14 or newer, and the licence covers 1.x updates only.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with your device.** Parrot runs on Windows, macOS and Linux, Univocal and MLX-Audio on Apple silicon Macs, Sandbook on iPhone, iPad and Mac, and LocalText2Voice’s page lists Windows; check the Platforms column.',
      '**Decide what you want to do with the text.** Read a selection aloud (Parrot, Univocal), listen to a book or PDF (Sandbook), save audio files (LocalText2Voice, ebook2audiobook) or call an engine from code (Piper, MLX-Audio, TTS WebUI).',
      '**Check the voice languages first.** They differ a lot between apps: Sandbook’s website lists six languages, Univocal’s website lists 32, and a language on a list is the maker’s claim, not a measure of how natural the voice sounds.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Even local apps can download a voice model first, as Parrot does on first launch, and LocalText2Voice and TTS WebUI mention optional cloud engines.',
      '**Keep the app licence and the voice licence apart.** An app can be MIT or Apache-2.0 while a voice or model is non-commercial; the READMEs of ebook2audiobook and TTS WebUI both say model weights carry their own terms.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Text-to-Speech Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged text to speech. It also contains voice studios, dictation and speech-to-text apps and engines whose main job is a different one, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about voice quality, naturalness or speed.',
      'An app is only listed with its own PromptQuorum review. The picks cover different devices and jobs and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing an engine when you want an app.** Piper, MLX-Audio and the engines inside TTS WebUI and ebook2audiobook run from a terminal, Python or a browser interface; for a keystroke or a book reader start with Parrot, Univocal or Sandbook.',
      '**Assuming “local” means no network use at all.** Check the Runs column and the settings: Parrot downloads its voice model on first launch, LocalText2Voice mentions optional cloud APIs and TTS WebUI lists a MiniMax Cloud TTS option.',
      '**Publishing generated audio without reading the voice licence.** The app licence and the voice or model licence are separate: ebook2audiobook’s README names weights that are non-commercial, and TTS WebUI’s README says model weights have different licences.',
      '**Imitating a real person’s voice without consent.** Some apps in the table list voice cloning, ebook2audiobook and MLX-Audio among them; laws on voice, likeness and synthetic audio differ by country, so get the person’s consent and check the law where you live. This is general information, not legal advice.',
      '**Reading a language count as a quality score.** It only says which languages an app offers; PromptQuorum did not run or benchmark the voices.',
      '**Ignoring hardware and the update date.** ebook2audiobook’s README warns that speech engines are slow on a CPU, and an app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local text-to-speech app?', a: 'There is no single best one, because it depends on your device and on what you do with the audio. Parrot is the free pick for reading selected text aloud on Windows, macOS and Linux, Univocal (paid, one-time price) does it on a Mac, and Sandbook reads books and PDFs on iPhone, iPad and Mac. This list compares platforms, price and licence, not voice quality.' },
      { q: 'Which app reads a PDF or an e-book aloud?', a: 'According to its website, Sandbook reads EPUB, PDF, Word, TXT, RTF, Markdown and HTML files aloud on iPhone, iPad and Mac. According to their pages and READMEs, ebook2audiobook converts e-books and documents into audiobook files on Windows, macOS and Linux, and LocalText2Voice turns pasted text, TXT, Markdown and DOCX into MP3 files on Windows.' },
      { q: 'Which of these apps are free?', a: 'Parrot, Sandbook, LocalText2Voice, ebook2audiobook, TTS WebUI, Piper and MLX-Audio are listed as free. Univocal is paid with a one-time price, and its website offers a free trial. Free describes the app, not every voice or model, so read the voice licence before you publish audio.' },
      { q: 'Which apps work on an iPhone or iPad?', a: 'Sandbook is the iPhone and iPad pick on this page. The table at the end lists every tagged app that shows iOS or iPadOS under Platforms, so check it for other options.' },
      { q: 'Do local text-to-speech apps work without internet?', a: 'They are built to generate the voice on your own device, but the details differ. Parrot downloads its voice model on first launch and then works offline, Sandbook needs a connection only to add a web page or download its free classics, and LocalText2Voice and TTS WebUI mention optional cloud engines. The Runs column shows Local or Hybrid.' },
      { q: 'Which apps speak my language?', a: 'It differs by app. Sandbook’s website lists English, Spanish, French, Italian, Brazilian Portuguese and Hindi, Parrot’s README adds Japanese and Mandarin Chinese for its Kokoro voices, and Univocal’s website lists 32 languages. MLX-Audio’s README lists Korean among the languages of its Qwen3-TTS model; check each page for your language.' },
      { q: 'Can I use the audio I generate commercially?', a: 'That depends on the licence of the voice or model, not only on the app. ebook2audiobook’s README names weights that allow non-commercial use only, and TTS WebUI’s README says model weights have different licences. Read the licence of the voice you use and check local law for what you publish; this is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and none of the links to these apps earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[Parrot README](https://github.com/rishiskhare/parrot): platforms, voice model, shortcut and licence.',
      '[Univocal website](https://univocalapp.com): platforms, one-time purchase, languages and shortcut.',
      '[Sandbook website](https://sandbook.app): platforms, supported files, voices, languages and price.',
      '[LocalText2Voice page](https://andromedanova.com/localtext2voice.html): platform, engines, input and output formats and licence.',
      '[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook): formats, platforms, engines and hardware notes; the licence comes from the repository’s licence file.',
      '[TTS WebUI README](https://github.com/rsxdalv/TTS-WebUI): platforms, engines, speech API and licences.',
      '[Piper README](https://github.com/OHF-Voice/piper1-gpl): ways to run it and API guides; the licence comes from the repository’s licence file (COPYING).',
      '[MLX-Audio README](https://github.com/Blaizzy/mlx-audio): platform, licence, models and server.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local TTS Engine for Mac](/power-local-llm/best-local-tts-mac): the narrower page for Apple silicon Macs.',
      '[Best Local TTS Engine for an NVIDIA GPU Setup](/power-local-llm/best-local-tts-nvidia-gpu): the narrower page for a PC with an NVIDIA graphics card.',
      '[Best Local TTS Engine for Raspberry Pi](/power-local-llm/best-local-tts-raspberry-pi): the narrower page for a small board.',
      '[Best TTS for Ollama](/power-local-llm/best-tts-for-ollama): the narrower page for adding voice output to a local LLM setup.',
      '[Piper vs Kokoro TTS](/power-local-llm/piper-vs-kokoro-tts): two local engines compared head to head.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the opposite direction, from speech to text.',
      '[Best Local Text-to-Speech Apps for Windows](/power-local-llm/best-local-text-to-speech-apps-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps-open-source): a separate list for open-source apps with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Text to speech', 'Speech synthesis', 'Local AI'],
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
  slug: 'best-local-text-to-speech-apps',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['text-to-speech'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
