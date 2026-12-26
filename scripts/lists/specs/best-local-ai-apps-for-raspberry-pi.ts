import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-apps-for-raspberry-pi/de'
import { copy as fr } from './best-local-ai-apps-for-raspberry-pi/fr'
import { copy as ja } from './best-local-ai-apps-for-raspberry-pi/ja'
import { copy as zh } from './best-local-ai-apps-for-raspberry-pi/zh'
import { copy as es } from './best-local-ai-apps-for-raspberry-pi/es'
import { copy as pt } from './best-local-ai-apps-for-raspberry-pi/pt'
import { copy as ar } from './best-local-ai-apps-for-raspberry-pi/ar'
import { copy as ko } from './best-local-ai-apps-for-raspberry-pi/ko'

// Device list (wave 1): Raspberry Pi. Question answered: "which local AI apps can I run on a Raspberry Pi?"
// One pick per job (model runtime, agent, voice assistant, speech to text, documents, photos, image tools, cameras); the job lists hold the detail.
// Every pick names Raspberry Pi (or a 64-bit Raspberry Pi OS package) on the maker's own README, site, docs or developer blog (read 2026-12-26).
// Whisper.cpp is a pick although its directory record lists no Raspberry Pi platform (record gap): its README lists Raspberry Pi under supported platforms, so it is added through roundup.include.
// Hardware and system notes are only the makers' own words; no RAM, model-size or speed claim is made by this page.
export const en: ListCopy = {
  title: 'Best Local AI Apps for Raspberry Pi: 8 Picks for Voice, Agents, Documents and Cameras',
  seoTitle: 'Best Local AI Apps for Raspberry Pi: Voice, Agents, Photos',
  metaDescription: 'Eight local AI apps that name Raspberry Pi, one per job: LiteRT-LM, ZeroClaw, Open Voice OS, Whisper.cpp, Paperless-ngx and more, with each maker’s notes.',
  twitterDescription: 'Which local AI apps can you run on a Raspberry Pi? Eight picks, one per job, each with what the maker says about the board, plus price and licence from the app records.',
  intro: 'Eight local AI apps name Raspberry Pi in their own README, site or docs, and together they cover the main jobs: {app:litert-lm}, {app:zeroclaw}, {app:openvoiceos}, {app:whisper-cpp}, {app:paperless-ngx}, {app:photonix}, {app:snapotter} and {app:ambersight}. This list tells you which one to try for running models, an agent, voice, documents, photos, image tools and cameras, and what each maker says about the board. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps it covers.',
  audience: 'People with a Raspberry Pi who want to know which local AI apps run on it, one app per job, from voice and agents to documents, photos and cameras',
  readTime: '8 min read',
  primaryTerm: 'local AI apps for Raspberry Pi',
  targetKeywords: ['best local ai apps for raspberry pi', 'local ai raspberry pi', 'raspberry pi ai apps', 'raspberry pi local llm apps', 'local ai on raspberry pi 5', 'raspberry pi voice assistant local', 'self-hosted ai raspberry pi', 'offline ai raspberry pi'],
  leadAnswerBlock: '**Eight local AI apps name Raspberry Pi in their own docs: LiteRT-LM for running models, ZeroClaw for an agent, Open Voice OS and Whisper.cpp for voice, Paperless-ngx for documents, Photonix for photos, SnapOtter for image tools and AmberSight for cameras.**',
  quickAnswer: {
    question: 'Which local AI apps can I run on a Raspberry Pi?',
    answer: 'Pick by job, because no single app covers them all. LiteRT-LM runs a model on the board, ZeroClaw is an agent runtime that says it fits hardware as small as a Raspberry Pi, and Open Voice OS and Whisper.cpp handle voice. Paperless-ngx, Photonix, SnapOtter and AmberSight cover documents, photos, image tools and cameras.',
    bullets: [
      'Model runtime: LiteRT-LM (free). Agent: ZeroClaw (free).',
      'Voice: Open Voice OS as an assistant (free), Whisper.cpp for speech to text (free).',
      'Documents: Paperless-ngx (free). Photos: Photonix (free). Image tools: SnapOtter (freemium).',
      'Cameras: AmberSight (free for noncommercial use only).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight local AI apps cover the main jobs on a Raspberry Pi, one per job, and each maker names Raspberry Pi in its own README, site or docs.',
    plain: 'A local AI app runs the model on your own hardware instead of a web service. On a Raspberry Pi the question is where the model runs: on the board itself, on another machine you connect, or at an online provider. Each pick says which, and the Runs column in the table shows Local or Hybrid.',
    items: [
      '{app:litert-lm} runs models on the board, and {app:zeroclaw} is an agent runtime that works with local or hosted models.',
      '{app:openvoiceos} is a voice assistant and {app:whisper-cpp} is speech to text; the first says some recordings go to public servers when local recognition fails.',
      '{app:paperless-ngx} for documents, {app:photonix} for photos, {app:snapotter} for image tools and {app:ambersight} for cameras.',
      'The picks quote each maker’s own board notes, such as 64-bit only or a Raspberry Pi 5 with 8 GB for local speech; this page sets no minimums.',
      'Text to speech, translation, subtitles and other jobs have their own pages, linked in the next section.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by job first, then read what the maker says about the board.** Each line names the app to try first and links the page for that job.',
    items: [
      '**Running a model on the board:** {app:litert-lm}. More engines: [Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines). Running models with Ollama on a Raspberry Pi 5: [Can You Run a Local LLM on a Raspberry Pi 5?](/prompt-bites/local-llm-raspberry-pi-5).',
      '**An assistant that acts for you:** {app:zeroclaw}. More apps: [Best Local AI Agents](/power-local-llm/best-local-ai-agents) and [Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants).',
      '**A voice assistant:** {app:openvoiceos}. Speech to text for recordings and commands: {app:whisper-cpp}; more apps: [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps).',
      '**Reading text aloud:** no pick here, because it has its own page: [Best Local TTS Engine for Raspberry Pi](/power-local-llm/best-local-tts-raspberry-pi). Apps for other devices: [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps).',
      '**Filing scanned documents:** {app:paperless-ngx}. More apps: [Best Local OCR Apps](/power-local-llm/best-local-ocr-apps) and [Best Local AI Search Apps](/power-local-llm/best-local-ai-search-apps).',
      '**Organizing photos:** {app:photonix}. More apps: [Best Local AI Photo Library Apps](/power-local-llm/best-local-ai-photo-libraries).',
      '**Editing and upscaling images:** {app:snapotter}. More apps: [Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps).',
      '**Watching cameras:** {app:ambersight}. More apps: [Best Local AI Security Camera Apps](/power-local-llm/best-local-ai-security-camera-apps).',
      '**Other jobs:** [translation](/power-local-llm/best-offline-translation-apps) and [subtitles and dubbing](/power-local-llm/best-local-subtitle-dubbing-apps) have their own pages; check the Platforms column in each table for Raspberry Pi. Linux desktop apps are on [Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux).',
    ],
  },
  picks: [
    {
      slug: 'litert-lm',
      role: 'Model Runtime With a Raspberry Pi Target',
      bestFor: 'Running a model on the board',
      why: '**LiteRT-LM is Google’s free, Apache-2.0-licensed runtime for running language models on your own device, and its README names Raspberry Pi as a target.** The [README](https://github.com/google-ai-edge/LiteRT-LM) lists Android, iOS, web, desktop and IoT such as Raspberry Pi, suggests trying a Gemma 4 model with its CLI on Linux, macOS, Windows or Raspberry Pi, and installs the CLI with `uv tool install litert-lm`. Google’s [developer blog](https://developers.googleblog.com/en/mastering-edge-ai-on-raspberry-pi-with-litert-and-gemma/) walks through running Gemma on a Raspberry Pi 5.',
      skip: 'Skip it if you want a finished chat window: the README describes a CLI and language bindings for Python, Kotlin, Swift, JavaScript, Flutter and C++, and models run in the `.litertlm` format. The [inference engine list](/power-local-llm/best-local-inference-engines) covers other ways to run models.',
    },
    {
      slug: 'zeroclaw',
      role: 'Agent Runtime Built for Small Hardware',
      bestFor: 'An assistant that acts for you',
      why: '**ZeroClaw is a free personal AI agent runtime in a single Rust binary, and its website says it runs on hardware as small as a Raspberry Pi.** The [website](https://zeroclaw.com) describes one binary-first workflow across ARM and x86 and names Ollama, LM Studio, llama.cpp and vLLM as local model options. The [README](https://github.com/zeroclaw-labs/zeroclaw) says the default autonomy is supervised, so medium-risk operations need approval and high-risk ones are blocked.',
      skip: 'Skip it if you expect the model itself to run on the board: the website says hosted providers also work, with your prompts going to the provider you choose, and it names no model size for a Raspberry Pi. The Runs column shows Hybrid for that reason.',
    },
    {
      slug: 'openvoiceos',
      role: 'Open-Source Voice Assistant With a Pi Installer',
      bestFor: 'A voice assistant on your own board',
      why: '**Open Voice OS is an open-source voice assistant that you install on a Raspberry Pi, a Linux box or a Mac.** Its [installer README](https://github.com/OpenVoiceOS/ovos-installer) lists Raspberry Pi OS among the systems its maker says were tested, mentions a prebuilt Raspberry Pi image, and says that on a Raspberry Pi 5 with 8 GB, or anything at least as capable, recognition and the assistant’s voice can run locally on the alpha channel.',
      skip: 'Skip it if audio must stay on the board: the README says failed or empty recognition sends the recording to public servers, that a part uses public speech when a local model cannot run, and that the setup is not an offline-only mode. Check the speech settings before you rely on it.',
    },
    {
      slug: 'whisper-cpp',
      role: 'Speech Recognition That Lists Raspberry Pi',
      bestFor: 'Transcribing speech on the board',
      why: '**Whisper.cpp is a free, MIT-licensed C/C++ port of OpenAI’s Whisper speech model, and its README lists Raspberry Pi among its supported platforms.** The [README](https://github.com/ggml-org/whisper.cpp) shows a quick start that downloads a model, builds with CMake and runs `whisper-cli`, plus a `whisper-stream` example for microphone input. A [maintainer discussion](https://github.com/ggml-org/whisper.cpp/discussions/166) about real-time transcription on a Raspberry Pi 4 also covers build problems such as 32-bit versus 64-bit systems.',
      skip: 'Skip it if you want an app with a window: whisper.cpp is a command-line project that you build and run yourself. The [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps) covers apps for end users.',
    },
    {
      slug: 'paperless-ngx',
      role: 'Document Archive With On-Device OCR',
      bestFor: 'Scanning and filing paper documents',
      why: '**Paperless-ngx is a free document archive, and its setup guide says it runs on a Raspberry Pi.** The [setup guide](https://docs.paperless-ngx.com/setup/) warns that some tasks can be slow on lower-powered hardware and suggests settings that save memory, such as one web server worker and fewer OCR pages. Its [configuration docs](https://docs.paperless-ngx.com/configuration/) describe optional AI features that are off by default and can use Ollama or an OpenAI-compatible endpoint.',
      skip: 'Skip it if you want AI chat over your documents on the board alone: the docs say the AI features need a backend you configure, and that document data goes to whichever provider you set up. The pages read for this list give no Raspberry Pi guidance for those features.',
    },
    {
      slug: 'photonix',
      role: 'Photo Library With Face and Object Models',
      bestFor: 'Organizing photos on a home server',
      why: '**Photonix is a free self-hosted photo manager whose install page says its Docker setup works on arm32, arm64 and Raspberry Pi.** The [install page](https://photonix.org/docs/installing/) says it loads machine-learning models for faces, objects and style while it analyses photos, and describes an optional setup that runs the analysis on a different machine.',
      skip: 'Skip it if your board has little memory: the page lists RAM minimums from 1 GB with no classifiers to more than 6 GB for the default layout, and gives no separate figures for Raspberry Pi. Analysis can also run on another machine, as the page describes.',
    },
    {
      slug: 'snapotter',
      role: 'Image Tools With AI That Run on the CPU',
      bestFor: 'Editing, OCR and upscaling images',
      why: '**SnapOtter is a self-hosted image toolbox with AI tools, and its deployment page says the arm64 image runs on ARM devices like the Raspberry Pi 4 and 5.** The [deployment page](https://docs.snapotter.com/guide/deployment) calls face detection, noise removal, OCR, transcription and subtitles usable on CPU, says AI upscaling is marginal on CPU, and says photo restoration needs a GPU or a fast many-core CPU.',
      skip: 'Skip it on a 32-bit system: the page says it is 64-bit only and builds no armv7 or armhf image. It also lists 2 GB of RAM as the smallest configuration for non-AI batches and 4 GB as the recommendation once the larger AI bundles are installed.',
    },
    {
      slug: 'ambersight',
      role: 'Camera Recorder With Built-In Detection',
      bestFor: 'Recording and detecting on home cameras',
      why: '**AmberSight is a self-hosted camera recorder with built-in object detection, and its site says it also runs on a Raspberry Pi 5.** The [README](https://github.com/HuskerMinion/AmberSight) lists 64-bit Raspberry Pi OS with an arm64 .deb package and arm64 Docker images, and describes built-in YOLOX object detection on CPU or GPU. It gives no CPU or RAM minimums for any platform, Raspberry Pi included.',
      skip: 'Skip it for business use: the [site](https://ambersight.app) says it is free for personal and other noncommercial use under the PolyForm Noncommercial licence. The README also says the packages need Debian 13, Ubuntu 25.04, Fedora 42 or newer, or 64-bit Raspberry Pi OS trixie or newer.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the job, then read what the maker says about the board.** The picks quote their makers on Raspberry Pi support, such as 64-bit only, arm64 images or a Raspberry Pi 5 with 8 GB for local speech, and this page sets no minimums.',
      '**Ask where the model runs.** An agent, assistant or document app can run on the board while the model runs on another machine or at an online provider; the Runs column shows Local or Hybrid, and each pick says which.',
      '**Use a 64-bit system.** SnapOtter says it is 64-bit only and AmberSight lists 64-bit Raspberry Pi OS, so check each pick’s system notes before you install an operating system on the board.',
      '**Expect slower runs on lower-powered hardware.** The Paperless-ngx and SnapOtter docs warn that some tasks are slow or marginal on a CPU, so start with the smallest setup and add features one at a time.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Local AI Apps for Raspberry Pi in the Directory',
    text: 'This table lists every reviewed app whose directory record includes Raspberry Pi as a platform in these jobs: model runtimes, voice assistants, personal assistants, multi-agent tools, document OCR, photo libraries, security cameras and translation, plus Whisper.cpp, a pick because its README names Raspberry Pi. The set is small because a record carries Raspberry Pi only when a primary source documents it, and some apps are missing for that reason. For some listed apps the board runs the server or dashboard while the model runs elsewhere, so read each review and the Runs column.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, documentation or developer blog, read for a named Raspberry Pi or 64-bit Raspberry Pi OS target and for where the AI part runs. PromptQuorum did not run or benchmark these apps on a Raspberry Pi for this list, so it makes no claim about speed, model size or quality, and every memory or system note is the maker’s own wording.',
      'An app is only listed with its own PromptQuorum review. Apps whose maker pages do not show the AI part running on the board were not made picks, and they stay in the table when their record lists Raspberry Pi. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting a desktop model on a small board.** The picks give no model sizes or speeds for Raspberry Pi, and PromptQuorum measured none; read the maker’s notes and the [Raspberry Pi 5 guide](/prompt-bites/local-llm-raspberry-pi-5) before you choose a model.',
      '**Assuming “local” settles the privacy question.** Check the Runs column and each app’s settings: Open Voice OS’s README says failed recognition can send recordings to public servers, ZeroClaw’s website describes hosted providers that receive your prompts, and the Paperless-ngx docs say document data goes to the provider you configure for AI features.',
      '**Giving an agent more access than it needs.** ZeroClaw’s README describes approval and sandbox settings for risky operations, and an agent that can run commands or change files can do damage, so review what you approve. This is general information, not security advice.',
      '**Pointing a camera or microphone at people without telling them.** AmberSight records video and Open Voice OS listens for speech; rules on recording people differ by country and some require consent, so check them before you install either. This page is not legal advice.',
      '**Installing a 32-bit system.** SnapOtter says it is 64-bit only, AmberSight lists 64-bit Raspberry Pi OS, and the Whisper.cpp discussion covers 32-bit versus 64-bit build problems; check each pick’s system notes first.',
      '**Opening a self-hosted web app to the internet without protection.** Apps such as Paperless-ngx, Photonix and AmberSight have web interfaces, so read each maker’s security notes before you open a port. This is general information, not security advice.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which local AI apps can I run on a Raspberry Pi?', a: 'This page picks eight whose makers name Raspberry Pi: LiteRT-LM for models, ZeroClaw for an agent, Open Voice OS and Whisper.cpp for voice, Paperless-ngx for documents, Photonix for photos, SnapOtter for image tools and AmberSight for cameras. Start with the job you have, then read that pick’s notes on the board.' },
      { q: 'Can a Raspberry Pi run a local language model?', a: 'LiteRT-LM’s README names Raspberry Pi as a target and suggests trying a Gemma 4 model with its CLI there, and Google’s developer blog describes Gemma on a Raspberry Pi 5. Ollama’s Linux docs describe an ARM64 package but do not name Raspberry Pi. PromptQuorum’s [Raspberry Pi 5 guide](/prompt-bites/local-llm-raspberry-pi-5) covers running models on that board.' },
      { q: 'Which Raspberry Pi models do the makers name?', a: 'They differ: SnapOtter names the Raspberry Pi 4 and 5, AmberSight and Google’s LiteRT-LM blog name the Raspberry Pi 5, Open Voice OS names a Raspberry Pi 5 with 8 GB for local speech, and the Whisper.cpp discussion covers a Raspberry Pi 4. Paperless-ngx, Photonix and ZeroClaw name Raspberry Pi without a model, so check the maker’s page for your board; this page sets no minimums.' },
      { q: 'Do I need an AI accelerator board?', a: 'It depends on the app and the model, and this page sets no minimums. AmberSight describes built-in detection on CPU or GPU, and SnapOtter says most of its AI tools are usable on CPU. For accelerator hardware, see the [edge AI hardware guide](/power-local-llm/edge-ai-hardware-for-local-llms) and the [Raspberry Pi 5 guide](/prompt-bites/local-llm-raspberry-pi-5).' },
      { q: 'Which of these run the AI model on the Raspberry Pi itself?', a: 'It depends on the app and its settings. Whisper.cpp, LiteRT-LM, SnapOtter, Photonix and AmberSight describe AI that runs on the machine they are installed on, ZeroClaw and Paperless-ngx let you choose a local server or a hosted provider, and Open Voice OS’s README says speech can run locally on capable hardware, with public servers as a fallback. The Runs column in the table shows Local or Hybrid.' },
      { q: 'Are these apps free?', a: 'LiteRT-LM, ZeroClaw, Open Voice OS, Whisper.cpp, Paperless-ngx and Photonix are listed as free, SnapOtter as freemium, and AmberSight as free for noncommercial use only. The table shows each licence, and the models an app downloads carry their own licences. Check each review for optional paid parts.' },
      { q: 'Where do I find a text-to-speech engine for a Raspberry Pi?', a: 'PromptQuorum has a separate page for that job: [Best Local TTS Engine for Raspberry Pi](/power-local-llm/best-local-tts-raspberry-pi) compares engines for a CPU-only board. The [text-to-speech list](/power-local-llm/best-local-text-to-speech-apps) covers apps for other devices.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or developer blog, linked from its PromptQuorum review.',
      'Pages read for this list: the [LiteRT-LM README](https://github.com/google-ai-edge/LiteRT-LM) and [Google developer blog](https://developers.googleblog.com/en/mastering-edge-ai-on-raspberry-pi-with-litert-and-gemma/), [ZeroClaw website](https://zeroclaw.com) and [README](https://github.com/zeroclaw-labs/zeroclaw), [Open Voice OS installer README](https://github.com/OpenVoiceOS/ovos-installer), [Whisper.cpp README](https://github.com/ggml-org/whisper.cpp) and [Raspberry Pi 4 discussion](https://github.com/ggml-org/whisper.cpp/discussions/166), [Paperless-ngx setup guide](https://docs.paperless-ngx.com/setup/) and [configuration docs](https://docs.paperless-ngx.com/configuration/), [Photonix install page](https://photonix.org/docs/installing/), [SnapOtter deployment page](https://docs.snapotter.com/guide/deployment), [AmberSight README](https://github.com/HuskerMinion/AmberSight) and [site](https://ambersight.app), and the [Ollama Linux docs](https://docs.ollama.com/linux).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the guide that compares chat apps, personal assistants and roleplay apps side by side.',
      '[Local Inference Engines, Runtimes & Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide to the engines that run and serve models.',
      '[Can You Run a Local LLM on a Raspberry Pi 5?](/prompt-bites/local-llm-raspberry-pi-5): a narrower guide to running language models on one board.',
      '[Best Local TTS Engine for Raspberry Pi](/power-local-llm/best-local-tts-raspberry-pi): the page for text to speech on this board.',
      '[Edge AI Silicon for Local LLMs](/power-local-llm/edge-ai-hardware-for-local-llms): accelerator and edge hardware from the product side.',
      '[Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux): the Linux desktop version of this list.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Raspberry Pi', 'Local AI apps', 'Local LLM'],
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
  slug: 'best-local-ai-apps-for-raspberry-pi',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: {
    cats: ['inference-engines', 'voice-assistants', 'personal-assistants', 'multi-agent-orchestration', 'ocr-document-parsing', 'photo-libraries', 'security-cameras-nvr', 'translation'],
    plat: 'rpi',
    include: ['whisper-cpp'],
  },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
