import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-text-to-speech-apps-for-windows/de'
import { copy as fr } from './best-local-text-to-speech-apps-for-windows/fr'
import { copy as ja } from './best-local-text-to-speech-apps-for-windows/ja'
import { copy as zh } from './best-local-text-to-speech-apps-for-windows/zh'
import { copy as es } from './best-local-text-to-speech-apps-for-windows/es'
import { copy as pt } from './best-local-text-to-speech-apps-for-windows/pt'
import { copy as ar } from './best-local-text-to-speech-apps-for-windows/ar'
import { copy as ko } from './best-local-text-to-speech-apps-for-windows/ko'

// Sub-list of best-local-text-to-speech-apps (wave 2): "which text-to-speech app should I pick on a Windows PC?"
// Job = turn text into speech on the PC (read-aloud shortcut, long texts to audio files, audiobooks, voice studios, a runtime with an API).
// Picks chosen for Windows: install route (installer, winget, .cmd launcher), CPU or GPU, output formats; each verified on the maker's own page on 2026-12-26.
// Siblings: best-local-text-to-speech-apps-open-source (licence angle) and the EXISTING page best-local-tts-mac (never edited).
export const en: ListCopy = {
  title: 'Best Local Text-to-Speech Apps for Windows: 8 Picks for Reading Aloud and Making Audio Files',
  seoTitle: 'Best Local Text-to-Speech Apps for Windows: 8 Picks',
  metaDescription: 'Eight Windows text-to-speech apps that read text aloud or make audio files: Parrot, LocalText2Voice, Pandrator and more, with install route and licence.',
  twitterDescription: 'Which text-to-speech app should you pick on a Windows PC? Eight apps that read text aloud or make audio files on your own computer, by install route and job, with facts from the app records.',
  intro: 'Eight apps cover the main ways to turn text into speech on a Windows PC: {app:parrot}, {app:localtext2voice}, {app:pandrator}, {app:ebook2audiobook}, {app:tts-webui}, {app:voicebox}, {app:mirli} and {app:izwi}. This list is for Windows; for other devices see the [Mac guide](/power-local-llm/best-local-tts-mac) and the [list for every device](/power-local-llm/best-local-text-to-speech-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged text to speech.',
  audience: 'Windows users who want text read aloud or turned into audio files by a speech model that runs on their own PC',
  readTime: '8 min read',
  primaryTerm: 'text to speech for Windows offline',
  targetKeywords: ['text to speech windows offline', 'local text to speech windows', 'free text to speech software for windows', 'offline text to speech pc', 'text to speech windows 11 free', 'read aloud app windows offline', 'windows tts app local', 'ebook to audiobook windows'],
  leadAnswerBlock: '**Start with Parrot to read selected text aloud on Windows: it is free and uses Ctrl+Space. For audio files from long texts pick LocalText2Voice, for audiobooks Pandrator or ebook2audiobook, and for many voice models in one place TTS WebUI.**',
  quickAnswer: {
    question: 'What is the best local text-to-speech app for Windows?',
    answer: 'It depends on what you do with the voice. Parrot is the free pick for reading selected text aloud, LocalText2Voice makes MP3 files from long texts, Pandrator and ebook2audiobook make audiobooks, and TTS WebUI installs with winget and runs many voice models. Voicebox, Mirli and Izwi are the picks if you want a voice studio or a local speech API.',
    bullets: [
      'Read selected text aloud with Ctrl+Space: Parrot (free, MIT licence).',
      'Long texts to MP3 files: LocalText2Voice. Audiobooks from documents and e-books: Pandrator or ebook2audiobook.',
      'Many voice models, installed with winget: TTS WebUI.',
      'Voice studio with an MSI installer: Voicebox. Speech, music and sound effects: Mirli. Speech API on your own PC: Izwi.',
      'Windows already has Narrator, but this list covers separate apps with their own voice models; see the FAQ.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Windows text-to-speech apps are picked by install route and job, with platforms, price and licence read from each app’s directory record.',
    plain: 'Text to speech turns written text into spoken audio. “Local” means the app generates the voice on your own PC instead of sending the text to a web service, although most apps download a voice model once and some offer optional online engines, so check the Runs column. The app and the voice model are two different things, and each model carries its own licence.',
    items: [
      'Read selected text aloud: {app:parrot}. Long texts to MP3 files: {app:localtext2voice}.',
      'Audiobooks from documents, subtitles and voiceovers: {app:pandrator}. E-books to audiobook files: {app:ebook2audiobook}.',
      'Many voice models in one place, installed with winget: {app:tts-webui}.',
      'Voice studios: {app:voicebox} (MSI installer) and {app:mirli} (speech, music and sound effects). A speech API on your own PC: {app:izwi}.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about voice quality or speed.',
    ],
  },
  which: {
    title: 'Which App for Which Job on Windows',
    text: '**Pick by the job first, then check the install route and whether your PC has a graphics card.** Each line names the app to try first.',
    items: [
      '**Read selected text aloud in any app:** {app:parrot}, with Ctrl+Space as its Windows shortcut.',
      '**Long texts to MP3 files with background music:** {app:localtext2voice}. **Audiobooks, subtitles and voiceovers from one app:** {app:pandrator}. **E-books to audiobook files:** {app:ebook2audiobook}.',
      '**Many voice models in one web interface, installed with winget:** {app:tts-webui}.',
      '**A voice studio with cloning and dictation:** {app:voicebox}. **Speech, music and sound effects in one app:** {app:mirli}.',
      '**A speech runtime with an API for your own tools:** {app:izwi}. The table also lists the engines {app:piper-tts}, which publishes a Windows wheel on PyPI, and {app:coqui-tts}, for people who write Python.',
      '**Another device or angle:** the [Mac guide](/power-local-llm/best-local-tts-mac), the [open-source list](/power-local-llm/best-local-text-to-speech-apps-open-source), the [engine guide for an NVIDIA GPU](/power-local-llm/best-local-tts-nvidia-gpu) and the [list for every device](/power-local-llm/best-local-text-to-speech-apps).',
    ],
  },
  picks: [
    {
      slug: 'parrot',
      role: 'Read Selected Text Aloud With Ctrl+Space',
      bestFor: 'Read-aloud shortcut on Windows',
      why: '**Parrot is a free, MIT-licensed app that reads the text you select in any app aloud when you press a shortcut, which is Ctrl+Space on Windows.** Its [README](https://github.com/rishiskhare/parrot) says it downloads the Kokoro-82M speech model on first launch and then works offline, and lists English, Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese and Mandarin Chinese voices.',
      skip: 'Skip it if Smart App Control is on or you want audio files: the [README](https://github.com/rishiskhare/parrot) says its installer is not code-signed yet, so Windows may stop it, and Smart App Control blocks it. It describes reading a selection aloud and does not mention saving audio files.',
    },
    {
      slug: 'localtext2voice',
      role: 'Windows App That Turns Long Texts Into MP3 Files',
      bestFor: 'Long texts to MP3 files',
      why: '**LocalText2Voice is a free, MIT-licensed Windows app that turns long texts such as books, lessons and scripts into MP3 narration.** [Its page](https://andromedanova.com/localtext2voice.html) lists Windows 10 and 11 on x64, a setup choice between a light CPU profile and a GPU profile, pasted text and TXT, Markdown and DOCX files, local engines such as Piper, Kokoro and Chatterbox, and background music with fades.',
      skip: 'Skip it if you need a format other than MP3 or want a quick read-aloud shortcut. The page also mentions optional cloud APIs, so leave them off if the text must stay on your PC, and says Chatterbox, Qwen3 TTS and OmniVoice benefit from an NVIDIA graphics card.',
    },
    {
      slug: 'pandrator',
      role: 'Audiobooks, Subtitles and Voiceovers From One App',
      bestFor: 'Audiobooks plus subtitles and dubbing',
      why: '**Pandrator is a free, MIT-licensed app that turns documents into audiobooks and also makes subtitles and dubbed voiceovers.** Its [README](https://github.com/lukaszliniewicz/Pandrator) lists Windows 10 and 11, installs with a PandratorManager .exe that fetches the engines you choose, says Docker, WSL and a separate Python are not required, and describes CPU, Vulkan and CUDA builds.',
      skip: 'Skip it if you want a one-shortcut reader. The [README](https://github.com/lukaszliniewicz/Pandrator) says the Windows launcher is unsigned, so Windows may show an unknown-publisher warning, and it lists optional cloud language and speech services that send the inputs you select to those providers.',
    },
    {
      slug: 'ebook2audiobook',
      role: 'E-Books to Audiobooks With Chapters',
      bestFor: 'E-books and long documents to audiobooks',
      why: '**ebook2audiobook is a free, Apache-2.0 tool that converts e-books into audiobooks.** Its [README](https://github.com/DrewThomasson/ebook2audiobook) says you start it on Windows with ebook2audiobook.cmd, use a browser interface or a headless command line, read formats such as EPUB, MOBI, PDF, TXT and DOCX, and write M4B, MP3, FLAC or WAV.',
      skip: 'Skip it if you have no graphics card, an ARM Windows PC or a long folder path: the [README](https://github.com/DrewThomasson/ebook2audiobook) calls modern engines very slow on a CPU, lists ARM Windows as not supported and asks for Windows paths of 179 characters or fewer. It is meant for non-DRM, legally acquired e-books. The README marks the Reverb-TTS weights as CC BY-NC 4.0 (non-commercial use only), so check each voice’s licence before you publish or sell an audiobook.',
    },
    {
      slug: 'tts-webui',
      role: 'Winget Install and Many Voice Models in One Place',
      bestFor: 'Trying many local voice models',
      why: '**TTS WebUI is a free, MIT-licensed web interface that installs and runs many text-to-speech models from one place.** Its [README](https://github.com/rsxdalv/TTS-WebUI) gives winget install tts-webui or a zip with tts-webui.exe, says Python, uv and ffmpeg are fetched into its own folder, and lists engines such as XTTSv2, Kokoro, Piper and Chatterbox plus an OpenAI-compatible speech API on your PC.',
      skip: 'Skip it if you want one finished app with one voice. Each engine is a separate download, the [README](https://github.com/rsxdalv/TTS-WebUI) says model weights have different licences, and it lists a MiniMax Cloud TTS option, so check which engine you use if the text must stay on your PC.',
    },
    {
      slug: 'voicebox',
      role: 'Voice Studio With a Windows MSI Installer',
      bestFor: 'Voice cloning, TTS engines and dictation',
      why: '**Voicebox is a free, MIT-licensed voice studio that speaks text with several local engines and clones a voice from a short sample.** [The maker’s site](https://voicebox.sh) offers a Windows 64-bit MSI that needs no other dependencies, lists engines such as Qwen3-TTS, Chatterbox and Kokoro, GPU options including CUDA and DirectML, dictation with Whisper and an MCP server.',
      skip: 'Skip it if you only want to read text aloud: it is a studio with many parts. [The site](https://voicebox.sh) also mentions a Remote option and a Cloud link, so check which mode you use if the text must stay on your PC.',
    },
    {
      slug: 'mirli',
      role: 'Speech, Music and Sound Effects Studio',
      bestFor: 'Speech plus music and sound effects',
      why: '**Mirli is a free studio for speech, voice cloning, music and sound effects, and its app is MIT licensed.** [The maker’s site](https://mirli.app) offers a Windows installer for Windows 10 and 11 on x64, names Kokoro and Phonon for speech, and says generation runs locally and works offline once the model weights are downloaded.',
      skip: 'Skip it if you plan to publish the audio without reading the model licences: the site says the model weights are not MIT licensed and several forbid commercial use. It also says the builds are unsigned, so the first launch asks you to confirm.',
    },
    {
      slug: 'izwi',
      role: 'Local Speech Runtime With a Windows Installer and an API',
      bestFor: 'A speech API on your own PC',
      why: '**Izwi is a free, Apache-2.0 licensed voice runtime for transcription, speech output and voice cloning.** Its [README](https://github.com/izwi-ai/izwi) offers a Windows x64 desktop installer or terminal tools as a zip, an OpenAI-compatible API on localhost, a web interface and a command line, and says inference runs on your machine after the models are downloaded from Hugging Face.',
      skip: 'Skip it if you only want text to speech in a small app: Izwi also covers transcription, voice chat and dictation. The [README](https://github.com/izwi-ai/izwi) says the Windows release builds run on the CPU and are not code-signed yet, and points to a Docker image or a source build for NVIDIA CUDA.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose on Windows',
    items: [
      '**Start with the job.** Reading a selection aloud (Parrot), making audio files (LocalText2Voice, Pandrator, ebook2audiobook), trying many voices (TTS WebUI), a voice studio (Voicebox, Mirli) and a speech API (Izwi) are different tools.',
      '**Check the Windows version and the install route.** LocalText2Voice, Pandrator and Mirli list Windows 10 and 11 on x64, TTS WebUI installs with winget, ebook2audiobook starts from a .cmd file, and ARM Windows is not supported by ebook2audiobook according to its README.',
      '**Decide whether you have a graphics card.** Pandrator, LocalText2Voice and Izwi describe CPU paths, while ebook2audiobook says modern engines are very slow on a CPU; the engine you pick matters as much as the app.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Even local apps download a voice model first, and LocalText2Voice, Pandrator and TTS WebUI mention optional online services.',
      '**Expect an unsigned-installer warning.** Parrot, Pandrator, Mirli and Izwi say their Windows builds are not code-signed, so Windows may ask you to confirm; download only from the maker’s own page.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Text-to-Speech Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged text to speech and whose record lists Windows under platforms. It also contains older engines, toolkits and voice studios whose main job is a different one, so use the Runs, Last update and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the voice models an app uses carry their own licences.',
      'The picks follow each maker’s website or README, linked in the picks, including the Windows version, installer and hardware notes they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about voice quality, naturalness or speed.',
      'An app is only listed with its own PromptQuorum review, and Windows’ built-in Narrator is not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Ignoring the unsigned-installer warning.** Parrot’s README says Smart App Control blocks its installer until it is signed, and the Pandrator, Mirli and Izwi pages say their Windows builds are unsigned; download only from the maker’s own page and read what Windows asks before you confirm.',
      '**Choosing a heavy engine on a PC without a graphics card.** [ebook2audiobook’s README](https://github.com/DrewThomasson/ebook2audiobook) says modern engines are very slow on a CPU, and [LocalText2Voice’s page](https://andromedanova.com/localtext2voice.html) says some engines benefit from an NVIDIA card; check which engine an app uses by default.',
      '**Assuming “local” means no network use at all.** Check the Runs column and the settings: Parrot downloads its voice model on first launch, and the pages of LocalText2Voice, Pandrator and TTS WebUI mention optional cloud services.',
      '**Publishing audio without reading the voice licence.** The app licence and the voice or model licence are separate: [Mirli’s site](https://mirli.app) says several model weights forbid commercial use, and [TTS WebUI’s README](https://github.com/rsxdalv/TTS-WebUI) says weights have different licences.',
      '**Imitating a real person’s voice without consent.** Voicebox, Mirli and Izwi list voice cloning; laws on voice, likeness and synthetic audio differ by country, so get the person’s consent and check the law where you live. This is general information, not legal advice.',
      '**Converting books you have no right to use.** [ebook2audiobook’s README](https://github.com/DrewThomasson/ebook2audiobook) says it is meant for non-DRM, legally acquired e-books, and copyright rules for audio versions differ by country. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local text-to-speech app for Windows?', a: 'There is no single best one, because it depends on the job. Parrot is the free pick for reading selected text aloud with Ctrl+Space, LocalText2Voice makes MP3 files from long texts, Pandrator and ebook2audiobook make audiobooks, and TTS WebUI runs many voice models. This list compares install routes, price and licence, not voice quality.' },
      { q: 'Does Windows already read text aloud?', a: 'Yes. Microsoft’s [Narrator guide](https://support.microsoft.com/en-us/windows/complete-guide-to-narrator-e4397a0d-ef4f-b386-d8ae-c172f109bdb1) describes Narrator as a screen reader built into Windows 10 and 11, and says its natural voices need a download and then work on the device without an internet connection. This list covers separate apps that bring their own voice models; PromptQuorum did not compare them with Narrator.' },
      { q: 'Which of these apps save audio files, and in which formats?', a: 'According to their pages, LocalText2Voice writes MP3 files, and ebook2audiobook writes M4B, MP3, FLAC or WAV. Pandrator lists WAV, MP3, Opus, FLAC and M4B. Parrot’s README describes reading aloud and does not mention saving files, so check the other pages for the format you need.' },
      { q: 'Can I use these apps without a graphics card?', a: 'Some of them describe a CPU path. LocalText2Voice says Piper and some other options run on normal CPUs, Pandrator says Kokoro through its audio.cpp engine needs no graphics card on Windows, and Izwi says its Windows release builds run on the CPU. ebook2audiobook warns that modern engines are very slow on a CPU.' },
      { q: 'Which of these apps are free?', a: 'Parrot, LocalText2Voice, Pandrator, ebook2audiobook, TTS WebUI, Voicebox, Mirli and Izwi are listed as free. Free describes the app, not every voice or model, so read the voice licence before you publish audio. Some apps also mention optional paid online services.' },
      { q: 'Do these apps work without an internet connection?', a: 'They are built to generate the voice on your own PC, but the details differ. Parrot downloads its voice model on first launch and then works offline according to its README, and Mirli says it works offline once the model weights are downloaded. LocalText2Voice, Pandrator, TTS WebUI and Voicebox mention optional cloud or remote options, so check the Runs column and the settings.' },
      { q: 'Which apps speak my language?', a: 'It depends on the app and on the engine inside it. Parrot’s README lists English, Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese and Mandarin Chinese for its Kokoro voices, and LocalText2Voice’s page says voice availability depends on the engine. Check the engine’s own language list before you choose.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website or README, linked from its pick and from its PromptQuorum review.',
      '[Parrot README](https://github.com/rishiskhare/parrot), [LocalText2Voice page](https://andromedanova.com/localtext2voice.html), [Pandrator README](https://github.com/lukaszliniewicz/Pandrator) and [ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook): Windows install routes, formats, hardware notes and licences.',
      '[TTS WebUI README](https://github.com/rsxdalv/TTS-WebUI), [Voicebox](https://voicebox.sh), [Mirli](https://mirli.app) and [Izwi README](https://github.com/izwi-ai/izwi): install routes, engines, licences and network notes.',
      '[Piper on PyPI](https://pypi.org/project/piper-tts/): the file list that includes a Windows x86-64 wheel.',
      '[Microsoft’s Narrator guide](https://support.microsoft.com/en-us/windows/complete-guide-to-narrator-e4397a0d-ef4f-b386-d8ae-c172f109bdb1): the built-in feature mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps): the parent list with picks for Windows, Mac, Linux and phones.',
      '[Best Local TTS Engine for Mac](/power-local-llm/best-local-tts-mac) and [Best Open-Source Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps-open-source): the sibling pages for the Mac and for open-source licences.',
      '[Best Local TTS Engine for an NVIDIA GPU Setup](/power-local-llm/best-local-tts-nvidia-gpu): the narrower page for a PC with an NVIDIA graphics card.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): the Windows list for local AI apps across other jobs.',
      '[Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows) and [Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): the opposite job, turning speech into text.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Text to speech', 'Windows', 'Speech synthesis'],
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
  slug: 'best-local-text-to-speech-apps-for-windows',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-text-to-speech-apps',
  roundup: { cats: ['text-to-speech'], plat: 'win', exclude: ['baocut', 'applio', 'willow-inference-server', 'openai-edge-tts'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
