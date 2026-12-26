import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-text-to-speech-apps-open-source/de'
import { copy as fr } from './best-local-text-to-speech-apps-open-source/fr'
import { copy as ja } from './best-local-text-to-speech-apps-open-source/ja'
import { copy as zh } from './best-local-text-to-speech-apps-open-source/zh'
import { copy as es } from './best-local-text-to-speech-apps-open-source/es'
import { copy as pt } from './best-local-text-to-speech-apps-open-source/pt'
import { copy as ar } from './best-local-text-to-speech-apps-open-source/ar'
import { copy as ko } from './best-local-text-to-speech-apps-open-source/ko'

// Sub-list of best-local-text-to-speech-apps (wave 2): "which open-source text-to-speech app, and what does its licence cover?"
// Job = pick a text-to-speech app by licence family (MIT, Apache-2.0, MPL-2.0, GPL-3.0, AGPL-3.0) and keep app licence and voice/model licence apart.
// Picks run from the most permissive to the strongest copyleft licence; every licence name was read on the maker's own page on 2026-12-26.
// Siblings: best-local-text-to-speech-apps-for-windows (device angle) and the EXISTING page best-local-tts-mac (never edited).
export const en: ListCopy = {
  title: 'Best Open-Source Text-to-Speech Apps: 8 Picks by Licence, From MIT to AGPL',
  seoTitle: 'Best Open-Source Text-to-Speech Apps: 8 Picks by Licence',
  metaDescription: 'Eight open-source text-to-speech apps by licence: Parrot, MLX-Audio, YoVoice, Piper, Coqui TTS, AudioSmith and more, with install route and licence notes.',
  twitterDescription: 'Which open-source text-to-speech app fits the licence you need? Eight free apps from MIT to AGPL, with install route and what the makers say about voice and model licences.',
  intro: 'Eight apps cover the open-source licences you meet in text to speech, from the most permissive to the strongest copyleft: {app:parrot}, {app:mlx-audio}, {app:yovoice}, {app:izwi}, {app:ebook2audiobook}, {app:coqui-tts}, {app:piper-tts} and {app:audiosmith}. The licence of an app and the licence of its voice models are two separate things, so each pick says what the maker states about both. Price, platforms, licence label and last update come from each app’s directory record, and the table at the end lists all {N} free apps with an open-source licence in the text-to-speech category.',
  audience: 'People who want a free text-to-speech app they can inspect and who need to know which licence applies before they use the audio or the code',
  readTime: '8 min read',
  primaryTerm: 'open-source text to speech apps',
  targetKeywords: ['open source text to speech', 'free open source tts software', 'best open source tts', 'open source text to speech offline', 'mit licensed text to speech', 'gpl text to speech engine', 'local tts open source apps', 'open source voice synthesis'],
  leadAnswerBlock: '**Pick by licence first: Parrot and MLX-Audio use MIT, YoVoice, Izwi and ebook2audiobook use Apache-2.0, Coqui TTS uses MPL-2.0, Piper uses GPL-3.0 and AudioSmith uses AGPL-3.0. All eight are free, and each voice model has its own licence.**',
  quickAnswer: {
    question: 'What are the best open-source text-to-speech apps?',
    answer: 'There is no single best one, because the licence you need depends on what you do with the audio and the code. Parrot and MLX-Audio use MIT, YoVoice, Izwi and ebook2audiobook use Apache-2.0, Coqui TTS uses MPL-2.0, Piper uses GPL-3.0 and AudioSmith uses AGPL-3.0. Voice models carry their own licences, so read them before you publish audio.',
    bullets: [
      'MIT: Parrot (reads selected text aloud) and MLX-Audio (Python package for Apple silicon Macs).',
      'Apache-2.0: YoVoice (desktop studio with an API), Izwi (voice runtime) and ebook2audiobook (e-books to audiobooks).',
      'MPL-2.0: Coqui TTS (Python toolkit). GPL-3.0: Piper (fast local engine).',
      'AGPL-3.0: AudioSmith (Mac voice studio).',
      'The app licence does not settle the voice licence: several makers say some models are non-commercial.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight free text-to-speech apps are picked by open-source licence, from MIT to AGPL, with the licence names read on each maker’s own page.',
    plain: 'Open source means the code is published under a licence that lets you read, run and often change it. The licence of the app is not the licence of the voice models it downloads, and each model has its own terms. Licence summaries on this page are general information, not legal advice.',
    items: [
      'Permissive licences: {app:parrot} and {app:mlx-audio} (MIT), {app:yovoice}, {app:izwi} and {app:ebook2audiobook} (Apache-2.0).',
      'Copyleft licences: {app:coqui-tts} (MPL-2.0), {app:piper-tts} (GPL-3.0) and {app:audiosmith} (AGPL-3.0).',
      'Voice and model licences are separate, and several makers say some of their models are non-commercial.',
      'Open source does not promise security, support or that nothing is sent online, so check the Runs column and the update date.',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about voice quality or speed.',
    ],
  },
  which: {
    title: 'Which App for Which Licence',
    text: '**Choose the licence family first, then check the install route and the voice licence.** Each line names the apps to look at first.',
    items: [
      '**MIT, the most permissive family:** {app:parrot} for a desktop reader and {app:mlx-audio} for a Python package on Apple silicon Macs.',
      '**Apache-2.0:** {app:yovoice} for a desktop studio with an API, {app:izwi} for a voice runtime with an API and {app:ebook2audiobook} for e-books to audiobooks.',
      '**MPL-2.0, a file-level copyleft licence:** {app:coqui-tts}, a Python toolkit with several model architectures.',
      '**GPL-3.0, a copyleft licence:** {app:piper-tts}, a fast local engine you install with pip.',
      '**AGPL-3.0, a copyleft licence with conditions for network use:** {app:audiosmith}, a voice studio for Macs. The table also lists {app:tts-webui}, {app:pandrator} and {app:voicebox}, which are MIT-licensed.',
      '**Another angle:** the [Windows list](/power-local-llm/best-local-text-to-speech-apps-for-windows), the [Mac guide](/power-local-llm/best-local-tts-mac), the [engine guide for an NVIDIA GPU](/power-local-llm/best-local-tts-nvidia-gpu) and the [list for every device](/power-local-llm/best-local-text-to-speech-apps).',
    ],
  },
  picks: [
    {
      slug: 'parrot',
      role: 'MIT-Licensed App That Reads Selected Text Aloud',
      bestFor: 'A permissive licence and a simple reader',
      why: '**Parrot is a free app under the MIT licence that reads the text you select in any app aloud when you press a shortcut.** Its [README](https://github.com/rishiskhare/parrot) says it downloads the Kokoro-82M speech model on first launch and then works offline, and lists English, Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese and Mandarin Chinese voices.',
      skip: 'Skip it if you want audio files or need the voice model’s licence settled by the app licence: the README describes reading a selection aloud and does not mention saving files, and the MIT licence covers the app, so read the Kokoro-82M model card for the model.',
    },
    {
      slug: 'mlx-audio',
      role: 'MIT-Licensed Speech Package for Apple Silicon Macs',
      bestFor: 'Mac developers who want an MIT package',
      why: '**MLX-Audio is a free Python package under the MIT licence for text to speech, speech to text and speech-to-speech on Apple silicon Macs.** Its [README](https://github.com/Blaizzy/mlx-audio) installs it with pip, asks for Python 3.11 or newer and describes an OpenAI-compatible server.',
      skip: 'Skip it if you use Windows or Linux or want a desktop app: the README targets Apple silicon Macs and the package is used from the command line and from Python. The MIT licence covers the package, so check the licence of each model you run.',
    },
    {
      slug: 'yovoice',
      role: 'Apache-2.0 Desktop Studio With a CLI, an HTTP API and MCP',
      bestFor: 'An Apache-2.0 studio with an API',
      why: '**YoVoice is a free desktop studio under the Apache-2.0 licence that comes with a command line, an HTTP API and an MCP server.** [Its site](https://yovoice.leemysw.com), written in Chinese, says the software is Apache-2.0 licensed and lists Windows 10 and 11 on x64.',
      skip: 'Skip it if you plan to sell the audio or need English documentation: the site says commercial use of the output depends on the licence of the model you use and that several models are non-commercial. It also mentions optional AI providers, so check which are switched on if the text must stay on your PC.',
    },
    {
      slug: 'izwi',
      role: 'Apache-2.0 Voice Runtime With a Local API',
      bestFor: 'An Apache-2.0 runtime for your own tools',
      why: '**Izwi is a free voice runtime under the Apache-2.0 licence for transcription, speech output and voice cloning.** Its [README](https://github.com/izwi-ai/izwi) offers a Windows x64 desktop installer or terminal tools as a zip, an OpenAI-compatible API on localhost, a web interface and a command line, and says inference runs on your machine after the models are downloaded from Hugging Face.',
      skip: 'Skip it if you only want text to speech in a small app: Izwi also covers transcription, voice chat and dictation, and its Apache-2.0 licence is for the runtime, not for each model. The [README](https://github.com/izwi-ai/izwi) says the Windows builds are not code-signed yet.',
    },
    {
      slug: 'ebook2audiobook',
      role: 'Apache-2.0 Tool for Turning E-Books Into Audiobooks',
      bestFor: 'Audiobooks, with a licence lesson on voices',
      why: '**ebook2audiobook is a free tool under the Apache-2.0 licence that converts e-books into audiobooks.** Its [README](https://github.com/DrewThomasson/ebook2audiobook) says you start it on Windows with ebook2audiobook.cmd, use a browser interface or a headless command line, read formats such as EPUB, MOBI, PDF, TXT and DOCX, and write M4B, MP3, FLAC or WAV.',
      skip: 'Skip it if you plan to publish or sell an audiobook without checking each voice: the README marks the Reverb-TTS weights as CC BY-NC 4.0 (non-commercial use only), so the Apache-2.0 licence of the tool is not the whole story. It is meant for non-DRM, legally acquired e-books.',
    },
    {
      slug: 'coqui-tts',
      role: 'MPL-2.0 Python Toolkit With Several Model Architectures',
      bestFor: 'Python developers who want MPL-2.0',
      why: '**Coqui TTS is a free Python toolkit under the MPL-2.0 licence that offers several text-to-speech model architectures.** Its [README](https://github.com/idiap/coqui-ai-TTS) describes it as a fork of the original coqui-ai/TTS project, installs it with uv pip install coqui-tts, and says it is tested on Ubuntu, should also work on Mac and Windows and ships wheels for macOS and Windows since version 0.24.2.',
      skip: 'Skip it if you want a finished app: it is a library for people who write Python. The MPL-2.0 licence covers the code, and the licences of the pretrained models you download are separate, so read each model’s page before commercial use.',
    },
    {
      slug: 'piper-tts',
      role: 'GPL-3.0 Engine That Runs Fast on a CPU',
      bestFor: 'A GPL-3.0 engine for scripts and tools',
      why: '**Piper is a free local text-to-speech engine under the GPL-3.0 licence.** Its [README](https://github.com/OHF-voice/piper1-gpl) describes a fast engine that embeds espeak-ng, installs with pip install piper-tts and links documents for the command line, the Python API and a web server, and [PyPI](https://pypi.org/project/piper-tts/) shows the licence as GPL-3.0-or-later.',
      skip: 'Skip it if you want a desktop app, or if you plan to build it into software you distribute without reading the licence: GPL-3.0 is a copyleft licence, and the README links separate documents on voice licensing and commercial use.',
    },
    {
      slug: 'audiosmith',
      role: 'AGPL-3.0 Voice Studio for Macs',
      bestFor: 'A Mac studio under the strongest copyleft',
      why: '**AudioSmith is a free Mac voice studio under the AGPL-3.0 licence for text to speech, voice cloning, dubbing, transcription and music models.** [The maker’s page](https://actnow.dev/audiosmith) lists macOS 15 or newer on Apple silicon and says the models keep their own licences.',
      skip: 'Skip it if you use Windows or Linux, or want to use the OmniVoice model commercially: the page marks OmniVoice as non-commercial, and the download on the maker’s site asks for a free ActNow account, with a GitHub release as the alternative. AGPL-3.0 is a copyleft licence with conditions for software offered over a network, so read it before you run the code as a service.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose by Licence',
    items: [
      '**Start with what you do with the output.** Listening for yourself is a different case from publishing audio, selling an audiobook or building the code into a product, and the licence questions differ.',
      '**Read two licences, not one.** The app licence covers the code, and the voice or model licence covers what the voice may be used for; YoVoice, AudioSmith and ebook2audiobook each say some voices are non-commercial.',
      '**Know the licence family.** MIT and Apache-2.0 are permissive, MPL-2.0 is a file-level copyleft licence, and GPL-3.0 and AGPL-3.0 are copyleft licences whose texts add conditions when you distribute the code, and for the AGPL when you offer it over a network. Read the licence text, linked in the sources, and ask a lawyer when money or a product is involved.',
      '**Match the install route to your skills.** Piper, Coqui TTS and MLX-Audio install with pip and are used from a command line or Python, YoVoice, Izwi and AudioSmith offer installers, Parrot is a shortcut app and ebook2audiobook starts from a launcher.',
      '**Check platforms.** MLX-Audio and AudioSmith are for Apple silicon Macs, while Parrot, YoVoice, Izwi, ebook2audiobook, Coqui TTS and Piper list more systems in their records.',
      '**Do not read open source as a promise.** Published code lets you inspect it, but it does not guarantee security, support or that no text leaves your PC; check the Runs column and the last update date.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Text-to-Speech Apps in the Directory',
    text: 'This table lists every free app with a PromptQuorum review in the text-to-speech category whose record shows a standard open-source licence label, plus Mirli and LocalText2Voice, which are MIT licensed but carry a note about model weights. Freemium apps and source-available licences are not in it. It also contains older engines, toolkits and voice studios whose main job is a different one, so use the Licence, Last update and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence label, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the voice models an app uses carry their own licences.',
      'The picks follow each maker’s website, README or package page, linked in the picks, including the licence name and the notes on models. They run from the most permissive licence to the strongest copyleft. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about voice quality, naturalness or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. Licence summaries are general information, not legal advice.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming open source means the voices are free to publish.** The app licence and the voice or model licence are separate: [ebook2audiobook’s README](https://github.com/DrewThomasson/ebook2audiobook) marks the Reverb-TTS weights as non-commercial, and [AudioSmith’s page](https://actnow.dev/audiosmith) marks OmniVoice as non-commercial.',
      '**Reading the licence label and stopping there.** Piper’s [README](https://github.com/OHF-voice/piper1-gpl) links separate documents on voice licensing and commercial use, and [YoVoice’s site](https://yovoice.leemysw.com) says commercial use of the output depends on the model licence.',
      '**Ignoring copyleft conditions when you build something to share.** GPL-3.0, AGPL-3.0 and MPL-2.0 add conditions to distribution, and the AGPL to use over a network; read the licence texts and ask a lawyer before you ship a product. This page is general information, not legal advice.',
      '**Reading open source as safe or supported.** Public code can be inspected, but it is no guarantee of security, support or that nothing is sent online; YoVoice and Izwi mention optional online services or model downloads, so check the Runs column and the update date.',
      '**Imitating a real person’s voice without consent.** YoVoice, Izwi and AudioSmith list voice cloning; laws on voice, likeness and synthetic audio differ by country, so get the person’s consent and check the law where you live.',
      '**Assuming “local” means no network use at all.** Parrot downloads its voice model on first launch, and Izwi downloads models from Hugging Face; check the settings before you rely on offline use.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the best open-source text-to-speech apps?', a: 'There is no single best one, because it depends on the licence and the job. Parrot and MLX-Audio use MIT, YoVoice, Izwi and ebook2audiobook use Apache-2.0, Coqui TTS uses MPL-2.0, Piper uses GPL-3.0 and AudioSmith uses AGPL-3.0. This list compares licences, install routes and platforms, not voice quality.' },
      { q: 'What does open source mean in this list?', a: 'The table lists free apps whose directory record shows a standard open-source licence label. Two MIT-licensed apps with a note about model weights, Mirli and LocalText2Voice, were added by hand. Freemium apps and source-available licences are left out.' },
      { q: 'Can I use the audio from these apps commercially?', a: 'It depends on the voice or model, not only on the app. [ebook2audiobook’s README](https://github.com/DrewThomasson/ebook2audiobook) marks the Reverb-TTS weights as non-commercial, [AudioSmith’s page](https://actnow.dev/audiosmith) does the same for OmniVoice, and [YoVoice’s site](https://yovoice.leemysw.com) says commercial use of the output depends on the model. This is general information, not legal advice.' },
      { q: 'What is the difference between MIT, Apache-2.0, MPL-2.0, GPL-3.0 and AGPL-3.0?', a: 'The [MIT](https://opensource.org/license/mit) and [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) licences are permissive, the [MPL-2.0](https://www.mozilla.org/en-US/MPL/2.0/) is a file-level copyleft licence, and the [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) and [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) are copyleft licences, the AGPL with conditions for network use. Read the texts, because this is a summary and not legal advice.' },
      { q: 'Which of these apps need the command line or Python?', a: 'Piper and Coqui TTS install with pip or uv and are used from a command line or Python, and MLX-Audio installs with pip. Parrot, YoVoice, Izwi and AudioSmith offer app installers or shortcuts, and ebook2audiobook starts from a launcher with a browser interface.' },
      { q: 'Which of these apps run on a Mac?', a: 'MLX-Audio and AudioSmith are for Apple silicon Macs, and the records list Mac for Parrot, YoVoice, Izwi, ebook2audiobook, Coqui TTS and Piper as well. Check each maker’s page for the macOS version. For Mac engines see the [Mac guide](/power-local-llm/best-local-tts-mac).' },
      { q: 'Do these apps work without an internet connection?', a: 'They are built to generate the voice on your own PC or Mac, but the details differ. Parrot downloads its voice model on first launch and then works offline according to its README, and Izwi says inference runs on your machine after the models are downloaded. YoVoice mentions optional AI providers, so check the Runs column and the settings.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or package page, linked from its pick and from its PromptQuorum review.',
      '[Parrot README](https://github.com/rishiskhare/parrot), [MLX-Audio README](https://github.com/Blaizzy/mlx-audio), [YoVoice](https://yovoice.leemysw.com) and [Izwi README](https://github.com/izwi-ai/izwi): licence names, platforms and install routes.',
      '[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook), [Coqui TTS README](https://github.com/idiap/coqui-ai-TTS), [Piper README](https://github.com/OHF-voice/piper1-gpl), [Piper on PyPI](https://pypi.org/project/piper-tts/) and [AudioSmith](https://actnow.dev/audiosmith): licence names, install routes and model notes.',
      'Licence texts: [MIT](https://opensource.org/license/mit), [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0), [MPL-2.0](https://www.mozilla.org/en-US/MPL/2.0/), [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) and [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps): the parent list with picks for Windows, Mac, Linux and phones.',
      '[Best Local Text-to-Speech Apps for Windows](/power-local-llm/best-local-text-to-speech-apps-for-windows) and [Best Local TTS Engine for Mac](/power-local-llm/best-local-tts-mac): the sibling pages for the two desktop systems.',
      '[Best Local TTS Engine for an NVIDIA GPU Setup](/power-local-llm/best-local-tts-nvidia-gpu): the narrower page for a PC with an NVIDIA graphics card.',
      '[Best Free Open-Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): the open-source list for local AI apps across all jobs.',
      '[Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps): the list for apps that copy a voice from a sample.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Text to speech', 'Open-source software', 'Software licence'],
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
  slug: 'best-local-text-to-speech-apps-open-source',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-text-to-speech-apps',
  roundup: { cats: ['text-to-speech'], openSource: true, include: ['mirli', 'localtext2voice'], exclude: ['applio', 'willow-inference-server', 'openai-edge-tts', 'speechbrain'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
