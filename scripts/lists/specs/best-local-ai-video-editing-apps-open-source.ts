import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-video-editing-apps-open-source/de'
import { copy as fr } from './best-local-ai-video-editing-apps-open-source/fr'
import { copy as ja } from './best-local-ai-video-editing-apps-open-source/ja'
import { copy as zh } from './best-local-ai-video-editing-apps-open-source/zh'
import { copy as es } from './best-local-ai-video-editing-apps-open-source/es'
import { copy as pt } from './best-local-ai-video-editing-apps-open-source/pt'
import { copy as ar } from './best-local-ai-video-editing-apps-open-source/ar'
import { copy as ko } from './best-local-ai-video-editing-apps-open-source/ko'

// Sub-list of best-local-ai-video-editing-apps (wave 2): "which open-source video editing app should I pick?"
// Question: video editing apps whose maker publishes the code under a standard open-source licence, chosen by licence family, system and what runs on the device.
// Each licence was read on the maker's own repository (README, sidebar label, COPYING file) on 2026-12-26; BaoCut (source-available community licence) is never a pick, and OpenShorts (frozen title-test app) stays out of the picks.
// FrameShift, Vapourkit and OpenChatCut are open source with extra terms or a freemium price: they are in the table through the include list; Vapourkit is a pick, FrameShift and OpenChatCut are named in "which".
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Video Editing Apps: 8 Picks With the Licence Named',
  seoTitle: 'Best Open-Source Local AI Video Editing Apps: 8 Picks',
  metaDescription: 'Eight open-source video editing apps with local AI for captions, clips and upscaling, each licence read from its repository: Shotcut, Kdenlive, AutoClip.',
  twitterDescription: 'Which open-source video editing app should you pick? Eight apps by licence family (GPL-3.0, MIT or AGPL-3.0) and system, each licence read from the maker’s own repository.',
  intro: 'Eight apps publish their code under a standard open-source licence and edit video with local AI features on your own computer: {app:shotcut}, {app:kdenlive}, {app:autoclip}, {app:openscreen}, {app:funclip}, {app:cutawan}, {app:concat} and {app:vapourkit}. This list is about the licence and the form each app takes, so every pick names the licence its maker’s repository states, the systems it lists and what runs on the device; for one device use the [Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) or [Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) list. Price, platforms, licence label and last update come from each app’s directory record, and the table at the end lists all {N} open-source video editing apps in the directory.',
  audience: 'People who want to cut, caption, clip or upscale video with an app whose code is published under an open-source licence, and want to know which licence, system and local features each app has',
  readTime: '8 min read',
  primaryTerm: 'open-source local ai video editing apps',
  targetKeywords: ['open source ai video editor', 'open source video editor with ai', 'free open source video editor', 'open source video editor auto subtitles', 'open source video clipper', 'self hosted video clip tool', 'open source video upscaler', 'open source video editor windows mac linux'],
  leadAnswerBlock: '**Start with Shotcut or Kdenlive: both state GPL-3.0 on their repositories and run on Windows, Mac and Linux. Choose AutoClip, OpenScreen, FunClip or Cutawan for MIT clip and screen tools, Concat for AGPL-3.0-or-later with on-device captions, and Vapourkit for GPU upscaling.**',
  quickAnswer: {
    question: 'What is the best open-source local AI video editing app?',
    answer: 'It depends on your system, the job and the licence family you accept. Shotcut and Kdenlive (GPL-3.0) are the editors with speech-to-text subtitles on Windows, Mac and Linux, AutoClip, Cutawan and FunClip (MIT) cut clips, OpenScreen (MIT) records screens, Concat (AGPL-3.0-or-later) is a beta editor with on-device captions, and Vapourkit (GPL-3.0) upscales on your own GPU.',
    bullets: [
      'Copyleft GPL-3.0: Shotcut, Kdenlive and Vapourkit. Permissive MIT: AutoClip, OpenScreen, FunClip and Cutawan. Copyleft AGPL-3.0-or-later: Concat.',
      'Windows, Mac and Linux: Shotcut, Kdenlive and Concat. Windows, with Linux as nightly test builds: Vapourkit.',
      'Long recordings into captioned clips: AutoClip and Cutawan, or FunClip to cut by transcript text.',
      'Screen demos with on-device captions: OpenScreen.',
      'Other devices: the [Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) video editing lists.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight open-source video editing apps are picked by licence family, system and what runs on the device, with each licence read from the maker’s own repository and price, platforms and update date from the app records.',
    plain: '“Open source” means the maker publishes the code under a standard licence. MIT is permissive, while GPL-3.0 and AGPL-3.0 are copyleft and ask for the complete source of a modified version under the same licence. A licence says nothing about whether the code was audited or where the work runs, and the models an app downloads carry their own licences.',
    items: [
      'GPL-3.0 editors on Windows, Mac and Linux: {app:shotcut} and {app:kdenlive}. GPL-3.0 upscaler on Windows, with Linux nightly test builds: {app:vapourkit}.',
      'MIT clip and screen tools: {app:autoclip}, {app:cutawan}, {app:funclip} and {app:openscreen}.',
      'AGPL-3.0-or-later beta editor with on-device captions: {app:concat}.',
      'Check where the AI runs: AutoClip, Cutawan and FunClip describe optional cloud steps for finding clips.',
      'Other devices and jobs: the [Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) video editing lists, and the generation list under Related Reading for making new clips from text.',
    ],
  },
  which: {
    title: 'Pick by Job First, Then by Licence Family and System',
    text: '**Pick the job first, then the licence family you can accept, then check the systems the app lists.** This page is about open-source apps only; the [video editing list for all devices](/power-local-llm/best-local-ai-video-editing-apps) also covers closed-source apps, and each line below names the app to try first.',
    items: [
      '**A free editor under GPL-3.0 on Windows, Mac and Linux:** {app:shotcut}, or {app:kdenlive} if you want a timeline editor with speech recognition set up from its documentation.',
      '**Long recordings cut into captioned clips under MIT:** {app:autoclip} with local models, {app:cutawan} with local captions, or {app:funclip} to cut by transcript text in a local web page.',
      '**Screen recordings and demos with on-device captions:** {app:openscreen} (MIT).',
      '**A beta editor with on-device captions, voices and an MCP server:** {app:concat} (AGPL-3.0-or-later).',
      '**Upscaling video on your own GPU:** {app:vapourkit} (GPL-3.0, Windows, with Linux nightly test builds), or {app:frameshift}, a GPL v3 Windows app whose optional BRIA background-removal weights are non-commercial.',
      '**An editor that an agent operates, with an open-source edition:** {app:openchatcut} (AGPL-3.0-or-later), whose README lists local models under its separate Pro edition.',
      '**Another device or condition:** the [Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) video editing lists.',
    ],
  },
  picks: [
    {
      slug: 'shotcut',
      role: 'GPL-3.0 Editor for Windows, Mac and Linux',
      bestFor: 'GPL-3.0, three systems, local subtitles',
      why: '**Shotcut is a video editor whose [repository](https://github.com/mltframework/shotcut) states GPLv3 in its README and describes it as a free, open-source, cross-platform editor.** Its [download page](https://www.shotcut.org/download/) lists Windows, macOS and Linux versions, and its [release notes](https://www.shotcut.org/download/releasenotes/) describe a Subtitles > Speech to Text feature built on whisper.cpp and a model downloader, because no speech model comes with the installation.',
      skip: 'Skip it if you need captions on the first launch without a download: the release notes say you fetch a speech model first. The download page gives Windows 10 build 1809 as its minimum and lists older versions for older systems.',
    },
    {
      slug: 'kdenlive',
      role: 'GPL-3.0 Timeline Editor With Local Speech Recognition',
      bestFor: 'GPL-3.0, timeline editing, subtitles',
      why: '**Kdenlive is a timeline editor whose [repository](https://github.com/KDE/kdenlive) names the GPL-3.0 licence, and its [download page](https://kdenlive.org/download/) lists Windows, Linux and macOS versions for Apple silicon and Intel.** [The maker’s site](https://kdenlive.org) lists automatic transcription for subtitles, and the [speech recognition documentation](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) names the VOSK and Whisper engines and says the models are downloaded before use.',
      skip: 'Skip it if you want captions without setup: the documentation asks you to install Python on Windows, Kdenlive offers about 2 GB of dependencies when you switch to Whisper, and GPU recognition needs a GPU supporting CUDA. The download page gives macOS 14.4 as the minimum for the current Mac build.',
    },
    {
      slug: 'autoclip',
      role: 'MIT App That Cuts Long Videos Into Captioned Clips',
      bestFor: 'MIT, short clips, Docker option',
      why: '**AutoClip is a free app that turns a long video into short captioned clips, and its [repository](https://github.com/zhouxiaoka/autoclip) states the MIT licence in its README, badge and sidebar.** The README lists desktop apps for Windows 10 or 11 and Apple silicon Macs and a Docker route for Linux and Intel Macs, and says you can run it offline with Ollama or LM Studio plus Whisper or SenseVoice while cutting and rendering run on your computer. The [v1.8.3 release notes](https://github.com/zhouxiaoka/autoclip/releases/tag/v1.8.3) say videos without subtitles download a local transcription component of about 220 MB on first use.',
      skip: 'Skip it if you want a timeline editor or a signed Windows installer: the README says the Windows x64 build is unsigned. It also says cloud analysis sends transcript text and cloud speech recognition uploads audio, and its [privacy page](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), which the maker marks as a draft, adds that cloud vision models receive sampled frames and that anonymous usage analytics are enabled and crash reports are on by default, both switchable off in Settings, so keep local models selected for private footage.',
    },
    {
      slug: 'openscreen',
      role: 'MIT Screen Recorder With On-Device Captions',
      bestFor: 'MIT, screen demos, three systems',
      why: '**OpenScreen is a screen recorder and demo editor whose [README](https://github.com/getopenscreen/openscreen) says it is licensed under the MIT License and continues an archived original project under the same licence.** The README lists Windows, macOS 13 or later and Linux packages, and says captions are transcribed on the device with no upload and work offline; the [maker’s docs](https://getopenscreen.com/docs/captions/) add that the Whisper model, about 264 MB, is downloaded once on the first run.',
      skip: 'Skip it if you mainly edit camera footage, because the maker describes a screen recorder and demo editor. The README says the standalone Windows .exe is not code-signed, so SmartScreen warns, and recommends the Microsoft Store build instead; it also says the AI editing assistant needs your own provider key and is off by default.',
    },
    {
      slug: 'funclip',
      role: 'MIT Self-Hosted Tool That Clips Video by Transcript',
      bestFor: 'MIT, self-hosted, cut by text',
      why: '**FunClip is a tool that cuts video by selected transcript text or speaker, and its [README](https://github.com/modelscope/FunClip) says the source code is licensed under the MIT License while model weights follow the terms on their own model pages.** You run it as a Python project with a Gradio web page on your own computer, FunASR speech recognition runs on your machine, and clips can be exported with or without burned-in subtitles.',
      skip: 'Skip it if you want a desktop installer or a timeline: it starts from the command line, and its [install guide](https://github.com/modelscope/FunClip/blob/main/docs/installation.md) is tested on Linux (CPU) and says Windows and macOS hardware and driver combinations need separate validation. The first model download needs network access, and the optional LLM clipping sends the prompt and subtitle text to the service you select, while manual clipping works without a key.',
    },
    {
      slug: 'cutawan',
      role: 'MIT Desktop App for Captioned Vertical Clips',
      bestFor: 'MIT, vertical clips, local captions',
      why: '**Cutawan is a free desktop app that cuts long videos into captioned vertical clips, and its [repository](https://github.com/JeremySNR/cutawan) states the MIT licence in its About line, README and FAQ.** The README lists a Windows installer, a macOS build for Apple silicon and a Linux AppImage, and says editing, caption styling and export run on your computer, with transcription done locally when you use faster-whisper.',
      skip: 'Skip it if you want AI clip finding to stay on your computer by default: the README says it needs a ChatGPT sign-in through Codex or an API connection, which sends transcript text and sampled frames to the provider you choose (the FAQ says you can instead set the API base URL to a local OpenAI-compatible server such as LM Studio or Ollama), while the Local captions only mode needs no AI connection. The [install notes](https://github.com/JeremySNR/cutawan/blob/main/docs/getting-started.md) say the Windows and macOS builds are not code-signed, and there is no Intel Mac installer.',
    },
    {
      slug: 'concat',
      role: 'AGPL-3.0-or-later Beta Editor With On-Device Captions',
      bestFor: 'AGPL-3.0, on-device captions and voices',
      why: '**Concat is a free video editor in beta whose [README](https://github.com/jub0t/Concat) says its code is free software under AGPL-3.0-or-later.** The README lists builds for Windows x86_64, macOS on Intel and Apple silicon, Linux and Android, says the caption, voice and cutout models download once from Settings and then work offline, and lists a built-in MCP server for AI agents.',
      skip: 'Skip it if you need a finished product or a signed installer: the README calls Concat a beta and says the Windows builds are not signed yet, so use only the official sources it names, [concatapp.com](https://concatapp.com) and GitHub Releases. The README also describes a separate Free Licence for closed-source products below an earnings limit and a yearly commercial licence above it, so AGPL is not the only term to read.',
    },
    {
      slug: 'vapourkit',
      role: 'GPL-3.0 GPU Upscaler for Windows (Linux Test Builds)',
      bestFor: 'GPL-3.0, upscaling on your own GPU',
      why: '**Vapourkit is an application for upscaling and enhancing video with VapourSynth and AI models, and its [repository](https://github.com/Kim2091/vapourkit) names the GPL-3.0 licence for the app.** The README lists Windows 10 or 11 on x64 and, as nightly testing builds only, a Linux AppImage, TensorRT for NVIDIA 16-series or newer, DirectML for GPUs with DirectX 12 support and MIGraphX for some AMD cards, and it recommends 8 GB or more of RAM and 6 GB or more of VRAM.',
      skip: 'Skip it if you use a Mac, which the README does not list, or want a one-click install: the first launch downloads dependencies through a Start Setup step, and the README asks for 10 to 15 GB of free space. The Vapourkit [documentation](https://www.vapourkit.app/models/licensing/) says the included models keep their own licences, most of them CC BY-NC-SA 4.0 and separate from the app’s GPL-3.0, so check each model before commercial use.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Job, Licence Family, System and Where the AI Runs',
    items: [
      '**Name the job first.** Editing on a timeline, cutting clips, recording a screen and upscaling are different jobs, and most picks cover one or two of them.',
      '**Know what the licence family asks.** According to [choosealicense.com](https://choosealicense.com/licenses/mit/), the MIT licence is permissive and only asks you to preserve the copyright and licence notices, while [GPL-3.0](https://choosealicense.com/licenses/gpl-3.0/) and [AGPL-3.0](https://choosealicense.com/licenses/agpl-3.0/) are copyleft licences that ask for the complete source of a modified version under the same licence. Read the licence text before you modify an app or offer it to other people; this is not legal advice.',
      '**Check the systems each app lists.** Shotcut and Kdenlive list Windows, Mac and Linux, Concat adds Android, Cutawan lists Windows, Apple silicon Macs and Linux, Vapourkit lists Windows and, as nightly test builds, Linux, and FunClip is a Python project with a local web page whose install guide is tested on Linux (CPU) and says Windows and macOS need separate validation.',
      '**Check where the AI runs.** Open source says nothing about where processing happens. AutoClip, Cutawan and FunClip describe optional cloud steps for finding clips, and the Runs column shows Local or Hybrid.',
      '**Look at the signing status.** The READMEs and install notes say AutoClip’s Windows x64 build, OpenScreen’s standalone Windows .exe, Cutawan’s Windows and macOS builds and Concat’s Windows builds are unsigned, so download them only from the maker’s page or GitHub Releases and read the operating system’s warning before you continue.',
      '**Plan the first downloads.** Shotcut’s release notes say the speech model is not bundled, Kdenlive offers about 2 GB of Whisper dependencies, FunClip needs network access for its first model download, OpenScreen downloads a Whisper model of about 264 MB on its first run, Cutawan’s local captions need Python 3.10 or later and a speech model that its setup wizard can install, and Vapourkit downloads dependencies on first launch.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Video Editing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged video editing and whose record shows a free price and a standard open-source licence label such as MIT, GPL or AGPL, plus FrameShift, Vapourkit and OpenChatCut, whose licence label names extra terms or whose price is freemium. It leaves out apps that mainly generate a new video from a topic or prompt, because they do not edit footage you already have. Some of these apps use an online provider for certain steps, so read the Platforms and Runs columns and the review before you pick from it. The records, not PromptQuorum tests, give licence and platforms, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'An app counts as open source here when its maker’s own repository or README names a standard open-source licence, and each pick links the page that states it. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about quality or speed.',
      'An app is only listed with its own PromptQuorum review, and the picks are chosen by licence family, system and what runs on the device instead of ranking every app in the table. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating “the code is visible” as “open source”.** Some licences publish the source but add conditions: BaoCut’s [README](https://github.com/jimliu/baocut) calls its licence source-available, so it is not on this list. Open the maker’s licence page before you rely on a label; the table shows the label from the directory record.',
      '**Reading “open source” as “audited” or “private”.** A licence says what you may do with the code, not that anyone reviewed it and not where the work runs: AutoClip’s [README](https://github.com/zhouxiaoka/autoclip) says cloud analysis sends transcript text and cloud speech recognition uploads audio, its privacy page adds that anonymous usage analytics are enabled by default, and FunClip’s [README](https://github.com/modelscope/FunClip) says LLM clipping sends the prompt and subtitle text to the service you select. This is general information, not a security guarantee.',
      '**Mixing up the app licence and the model licence.** An app’s licence covers the app. FunClip’s README says model weights follow the terms on their own model pages, Vapourkit’s [documentation](https://www.vapourkit.app/models/licensing/) says most included models are CC BY-NC-SA 4.0, a non-commercial licence, and FrameShift’s [README](https://github.com/Gaurox/FrameShift) gives its optional BRIA weights non-commercial terms, so check the model’s page too.',
      '**Skipping the copyleft conditions.** GPL-3.0, used by Shotcut, Kdenlive and Vapourkit, and AGPL-3.0, which Concat uses in its AGPL-3.0-or-later form, ask for the complete source of a modified version under the same licence, according to [choosealicense.com](https://choosealicense.com/licenses/agpl-3.0/). Read the licence text if you plan to change an app or offer it to others; this is not legal advice.',
      '**Running an unsigned installer from an unknown source.** The READMEs and install notes of AutoClip, OpenScreen, Cutawan and Concat say some of their builds are unsigned, so download only from the maker’s own page or GitHub Releases and read the system’s warning before you continue.',
      '**Letting an AI agent edit without a backup.** Concat’s README lists a built-in MCP server and OpenScreen’s README an AI editing assistant, so keep the original footage and a copy of the project, switch such features on only when you need them and review the changes before you export.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source local AI video editing app?', a: 'It depends on your system, the job and the licence family. Shotcut and Kdenlive (GPL-3.0) are the editors with speech-to-text subtitles on Windows, Mac and Linux, AutoClip, Cutawan and FunClip (MIT) cut clips, OpenScreen (MIT) records screens, Concat (AGPL-3.0-or-later) is a beta editor with on-device captions, and Vapourkit (GPL-3.0) upscales. The picks above give the reason for each.' },
      { q: 'Which licences do these apps use?', a: 'According to their repositories, Shotcut, Kdenlive and Vapourkit use GPL-3.0, AutoClip, OpenScreen, FunClip and Cutawan use MIT, and Concat uses AGPL-3.0-or-later. MIT is permissive, while GPL-3.0 and AGPL-3.0 are copyleft and ask for the complete source of a modified version, per [choosealicense.com](https://choosealicense.com/licenses/gpl-3.0/). The models an app downloads carry their own licences.' },
      { q: 'Is open source the same as private?', a: 'No. A licence covers the code, not where the work runs. AutoClip, Cutawan and FunClip describe optional cloud steps for finding clips, and OpenScreen’s AI editing assistant needs your own provider key, so check each pick and the Runs column.' },
      { q: 'Which of these apps run on Windows, Mac and Linux?', a: 'According to their makers, Shotcut, Kdenlive and Concat list all three, and Concat also lists Android. OpenScreen lists packages for all three, Cutawan lists Windows, Apple silicon Macs and Linux, AutoClip lists desktop apps for Windows and Apple silicon Macs plus Docker for Linux, and Vapourkit lists Windows and, as nightly test builds, Linux. FunClip is a Python project with a local web page, and its install guide is tested on Linux (CPU) and says Windows and macOS need separate validation.' },
      { q: 'Which of these apps can caption video on my own computer?', a: 'According to their makers, Shotcut offers Speech to Text built on whisper.cpp, Kdenlive offers VOSK and Whisper, OpenScreen transcribes captions on the device, Concat makes captions on your machine, AutoClip uses Whisper or SenseVoice, Cutawan uses faster-whisper and FunClip uses FunASR. Several of them download a speech model first, and the picks above name the details.' },
      { q: 'Are DaVinci Resolve, Premiere Pro or CapCut on this list?', a: 'No. This list covers apps whose maker publishes the code under an open-source licence. DaVinci Resolve Studio is listed as proprietary in its record and is covered in the [video editing list for all devices](/power-local-llm/best-local-ai-video-editing-apps), while Adobe’s editors and CapCut have no PromptQuorum review, so PromptQuorum has no facts on them and makes no comparison.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
      { q: 'Where are the lists for Mac and Windows?', a: 'Each device has its own list with picks chosen for it: [Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows). The [parent list](/power-local-llm/best-local-ai-video-editing-apps) also covers closed-source apps.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each pick’s repository, README and website, linked from its pick and from its PromptQuorum review.',
      '[choosealicense.com: MIT License](https://choosealicense.com/licenses/mit/), [GPL-3.0](https://choosealicense.com/licenses/gpl-3.0/) and [AGPL-3.0](https://choosealicense.com/licenses/agpl-3.0/): what the licence families ask for.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Video Editing Apps Compared](/power-local-llm/local-ai-video-editing-compared): the guide with the side-by-side feature table for timeline, captions, voice-over, auto clips and upscaling, with price and licence.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the wider guide that compares image and video generation tools with vision and OCR tools.',
      '[Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps): the parent list for every operating system, with closed-source apps too.',
      '[Best Local AI Video Editing Apps for Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [for Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows): the sibling lists with picks chosen for one device.',
      '[Best Free and Open Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): open-source apps for every job; this page is only about video editing.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the neighbour list for subtitle files and dubbing.',
      '[Best Local AI Video Generation Apps](/power-local-llm/best-local-video-generation-apps): the other direction, making new clips from text or images instead of editing footage you already have.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Video editing', 'Open-source software', 'Speech recognition'],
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
  slug: 'best-local-ai-video-editing-apps-open-source',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-video-editing-apps',
  // Table: reviewed video-editing apps that are free with a plain open-source licence label, plus three open-source apps whose label names extra terms or whose price is freemium; minus two generators that do not edit footage.
  roundup: { cats: ['video-editing'], openSource: true, include: ['frameshift', 'vapourkit', 'openchatcut'], exclude: ['moneyprinterturbo', 'short-video-factory'] },
  guideSlug: 'local-ai-video-editing-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
