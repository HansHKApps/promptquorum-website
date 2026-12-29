import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-video-editing-apps-for-windows/de'
import { copy as fr } from './best-local-ai-video-editing-apps-for-windows/fr'
import { copy as ja } from './best-local-ai-video-editing-apps-for-windows/ja'
import { copy as zh } from './best-local-ai-video-editing-apps-for-windows/zh'
import { copy as es } from './best-local-ai-video-editing-apps-for-windows/es'
import { copy as pt } from './best-local-ai-video-editing-apps-for-windows/pt'
import { copy as ar } from './best-local-ai-video-editing-apps-for-windows/ar'
import { copy as ko } from './best-local-ai-video-editing-apps-for-windows/ko'

// Sub-list of best-local-ai-video-editing-apps (wave 2): "which local AI video editing app should I pick on Windows?"
// Picks chosen for Windows: installer and signing, Windows version, GPU backend (CUDA, DirectML, TensorRT, Vulkan), Arm support, price model and where the AI runs; each checked on the maker's own page on 2026-12-26.
// Mac-only apps are left out; OpenScreen, BaoCut, VideoProc Converter AI and The Anime Scripter appear in "which" or in the table only. Generators, a render framework and a Docker-hosted service are excluded from the table.
export const en: ListCopy = {
  title: 'Best Local AI Video Editing Apps for Windows: 9 Picks for Captions, Clips and Upscaling',
  seoTitle: 'Best Local AI Video Editing Apps for Windows: 9 Picks',
  metaDescription: 'Nine Windows video editing apps with local AI for captions, clips and upscaling: Shotcut, Kdenlive, DaVinci Resolve Studio. GPU, price, licence.',
  twitterDescription: 'Which video editing app should you pick on Windows? Nine apps for captions, short clips and upscaling with local AI, by GPU, Windows version and price, with facts from the app records.',
  intro: 'Nine apps cover the main ways to cut, caption and enhance video with local AI on Windows: {app:shotcut}, {app:kdenlive}, {app:davinci-resolve-studio}, {app:autoclip}, {app:concat}, {app:frameshift}, {app:vapourkit}, {app:topaz-video} and {app:crisp-video}. This list is for Windows only, so it looks at installers, Windows versions, GPU backends and whether a build is signed; for every operating system see the [video editing list for all devices](/power-local-llm/best-local-ai-video-editing-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged video editing.',
  audience: 'Windows users who want to cut, caption, clip or upscale video with local AI and need an app that fits their GPU, Windows version and budget',
  readTime: '8 min read',
  primaryTerm: 'local ai video editing apps for windows',
  targetKeywords: ['ai video editor windows offline', 'best video editor for windows with ai', 'free ai video editor windows', 'windows video editor auto subtitles', 'video upscaler windows', 'open source video editor windows', 'video editor nvidia gpu ai', 'local ai video editor windows'],
  leadAnswerBlock: '**Start with Shotcut or Kdenlive: both are free, open-source editors with Windows installers and speech-to-text subtitles. Pick DaVinci Resolve Studio for a paid suite with Neural Engine tools, AutoClip for short clips, and Vapourkit or Topaz Video for upscaling.**',
  quickAnswer: {
    question: 'Which video editing app should I pick on Windows for local AI?',
    answer: 'It depends on your GPU, your Windows version and the job. Shotcut and Kdenlive are the free editors with speech-to-text subtitles, DaVinci Resolve Studio is the paid suite, AutoClip and Concat cut and caption clips, FrameShift and Vapourkit upscale on your own GPU, and Topaz Video and Crisp Video enhance footage.',
    bullets: [
      'Free editor with an installer, a portable zip and an Arm build: Shotcut. Free editor with installable and standalone builds: Kdenlive.',
      'Paid suite with Neural Engine tools: DaVinci Resolve Studio.',
      'Long video into captioned clips: AutoClip. Free beta editor with on-device captions: Concat. Both say their Windows builds are unsigned.',
      'Free upscalers that use your GPU: FrameShift (DirectML with a CPU fallback) and Vapourkit (TensorRT or DirectML).',
      'Paid enhancer with a stated GPU minimum: Topaz Video; for every operating system see the [parent list](/power-local-llm/best-local-ai-video-editing-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Windows video editing apps are picked by installer, Windows version, GPU backend, price and job, with platforms, price and licence read from each app’s directory record.',
    plain: 'Video editing here means cutting footage, adding captions, making short clips and enhancing quality. “Local” means the app does that work on your own PC instead of a web service. Some apps also offer cloud models or cloud rendering, so check the Runs column.',
    items: [
      'Free editors with speech-to-text subtitles: {app:shotcut} (installer, portable zip and Arm build) and {app:kdenlive} (installable and standalone builds).',
      'Paid suite: {app:davinci-resolve-studio}. Paid enhancer: {app:topaz-video}.',
      'Restoring old video for a one-time price: {app:crisp-video} (free copy to try).',
      'Long video into clips: {app:autoclip}. Free beta editor with on-device captions: {app:concat}.',
      'Free upscalers that use your GPU: {app:frameshift} and {app:vapourkit}.',
      'Check your GPU and the signing status first: AutoClip and Concat say their Windows builds are unsigned, and Topaz Video lists a dedicated GPU with 6 GB of VRAM as its minimum.',
      'Making a new video from a text prompt is a different job; see the generation list under Related Reading.',
    ],
  },
  which: {
    title: 'Pick by Job First, Then by GPU and Windows Version',
    text: '**Choose the job first, then check that the app’s Windows build matches your GPU and Windows version.** This page covers Windows only; the [video editing list for all devices](/power-local-llm/best-local-ai-video-editing-apps) has the wider spread, and each line below names the app to try first.',
    items: [
      '**A free editor for everyday cutting with subtitles from speech:** {app:shotcut}, or {app:kdenlive}, whose documentation says GPU speech recognition needs a GPU supporting CUDA. {app:concat} is a free beta editor with captions made on your own PC.',
      '**A paid suite for colour, audio and AI tools:** {app:davinci-resolve-studio}.',
      '**Long recordings cut into captioned clips:** {app:autoclip}.',
      '**Upscaling and restoring video on your own GPU:** {app:frameshift} or {app:vapourkit}, and {app:the-anime-scripter} for anime footage, whose desktop app is free on DirectML, NCNN and CPU and asks for a sponsorship to unlock its other GPU backends, while its open-source command-line tool has all of them.',
      '**A paid enhancer with a stated GPU requirement:** {app:topaz-video} lists a dedicated GPU with 6 GB of VRAM, or {app:videoproc-converter-ai}, whose maker lists Intel QSV, NVIDIA CUDA and NVENC, AMD and Vulkan acceleration and a minimum of an integrated or dedicated GPU with OpenGL 3.3 support.',
      '**Restoring old or low-resolution video for a one-time price:** {app:crisp-video} (free copy to try; the AI upscaler needs graphics that support Vulkan).',
      '**An editor that Claude Code or Codex CLI operates for you:** {app:baocut}, which needs a signed-in agent engine such as one of them and your own ffmpeg, and whose README lists unsigned CPU, CUDA and Vulkan packages for Windows and says GPU inference has not been tested on hardware.',
      '**Another operating system or condition:** the [Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [open-source](/power-local-llm/best-local-ai-video-editing-apps-open-source) video editing lists.',
    ],
  },
  picks: [
    {
      slug: 'shotcut',
      role: 'Free Editor With Installer, Portable and Arm Builds',
      bestFor: 'Free everyday editing on Windows',
      why: '**Shotcut is a free, open-source video editor whose [download page](https://www.shotcut.org/download/) lists a free installer and a free portable zip, plus a Microsoft Store copy that the lead developer says in a [forum thread](https://forum.shotcut.org/t/microsoft-paid-version/24819) is a paid option with a one-week trial, for Windows 10 or 11 on Intel or AMD, and an installer and a zip for Arm.** Its [release notes](https://www.shotcut.org/download/releasenotes/) describe a Subtitles > Speech to Text feature built on whisper.cpp, a Vulkan GPU option for Windows and Linux, and a model downloader because no speech model comes with the installation.',
      skip: 'Skip it if you run a Windows 10 older than build 1809, which the download page gives as the minimum, or if you need captions on the first launch without a download: the release notes say you fetch a speech model first.',
    },
    {
      slug: 'kdenlive',
      role: 'Free Timeline Editor With Installable and Standalone Builds',
      bestFor: 'Timeline editing with local subtitles',
      why: '**Kdenlive is a free, open-source timeline editor, and its [download page](https://kdenlive.org/download/) lists an installable and a standalone Windows version for Windows 10 or newer.** [The maker’s site](https://kdenlive.org) lists automatic transcription for subtitles, and the [speech recognition documentation](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) names the VOSK and Whisper engines and says GPU recognition needs a GPU supporting CUDA.',
      skip: 'Skip it if you want captions without setup: the documentation asks you to install Python, and Kdenlive offers about 2 GB of dependencies the first time you switch to Whisper, which the documentation describes as slower on the CPU.',
    },
    {
      slug: 'davinci-resolve-studio',
      role: 'Paid Suite With Neural Engine Tools',
      bestFor: 'Colour, audio and AI tools in one suite',
      why: '**DaVinci Resolve Studio is the paid edition of Blackmagic Design’s editing, colour and audio suite, and [the maker’s Studio page](https://www.blackmagicdesign.com/products/davinciresolve/studio) says it is fully optimized for OpenCL and CUDA on Windows and Linux.** [The maker’s AI page](https://www.blackmagicdesign.com/products/davinciresolve/ai) lists Neural Engine tools such as smart reframing, Super Scale and magic mask, calls the engine cross-platform, and adds voice isolation in the Fairlight audio tools.',
      skip: 'Skip it if you want a free app: Studio is paid, and the AI page ties the Neural Engine to Studio. The [maker’s readme](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964) lists Windows 10 Creators Update, 16 GB of memory (32 GB with Fusion), a GPU with at least 4 GB of VRAM and at least 16 GB of VRAM for advanced AI tools, so check them before you buy, and read the maker’s notes on where each tool runs, because the Runs column shows Hybrid.',
    },
    {
      slug: 'autoclip',
      role: 'Long Videos Into Captioned Clips on Windows',
      bestFor: 'Short clips from long recordings',
      why: '**AutoClip is a free, MIT-licensed app that turns a long video into short captioned clips.** Its [README](https://github.com/zhouxiaoka/autoclip) lists a desktop app for Windows 10 or 11 x64 with Python and FFmpeg bundled, and says you can run it offline with Ollama or LM Studio plus Whisper or SenseVoice while cutting and rendering run on your computer. The [v1.8.3 release notes](https://github.com/zhouxiaoka/autoclip/releases/tag/v1.8.3) say videos without subtitles download a local transcription component of about 220 MB on first use.',
      skip: 'Skip it if you want a signed installer: the README says the Windows x64 build is unsigned. It also says cloud analysis sends transcript text and cloud speech recognition uploads audio, and its [privacy page](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), which the maker marks as a draft, adds that cloud vision models receive sampled frames and that anonymous usage analytics are enabled and crash reports are on by default, both switchable off in Settings, so keep local models selected for private footage.',
    },
    {
      slug: 'concat',
      role: 'Free Beta Editor With On-Device Captions',
      bestFor: 'Free editing with on-device captions',
      why: '**Concat is a free video editor whose code is under the AGPL-3.0-or-later.** Its [README](https://github.com/jub0t/Concat) lists Windows x86_64 builds as a setup file and an .msi, says the caption models download once from Settings and then work offline, and lists a free local voice, voice cloning and a built-in MCP server.',
      skip: 'Skip it if you want a finished product or an Arm build: the README calls Concat a beta and says Arm builds are paused. The Windows builds are unsigned, so use only the official sources it names, [concatapp.com](https://concatapp.com) and GitHub Releases, and note that the README’s earnings limit applies only to closed-source products built on Concat’s code, while its [LICENSING.md](https://github.com/jub0t/Concat/blob/main/LICENSING.md) says using the app is free under the AGPL.',
    },
    {
      slug: 'frameshift',
      role: 'Free Toolkit With Local Upscaling and Subtitles',
      bestFor: 'Upscaling, subtitles and image background removal',
      why: '**FrameShift is a free Windows app under GPL v3 that adds FFmpeg tools, local AI upscaling, Whisper subtitles and image background removal.** Its [README](https://github.com/Gaurox/FrameShift) lists Windows 10 and 11 x64 as a self-contained download, says upscaling runs on the GPU through DirectML with a CPU fallback, and says models are downloaded on demand.',
      skip: 'Skip it if you need the optional BRIA background-removal models for commercial work: the README says their public weights are CC BY-NC 4.0, for non-commercial use only, and that BRIA 3.0 needs NVIDIA CUDA and recommends 32 GB or more of VRAM.',
    },
    {
      slug: 'vapourkit',
      role: 'Free GPU Upscaler With TensorRT and DirectML',
      bestFor: 'Upscaling on your own GPU',
      why: '**Vapourkit is a free, GPL-3.0 application for upscaling and enhancing video with VapourSynth and AI models on Windows 10 or 11 x64, with Linux available as nightly test builds.** Its [README](https://github.com/Kim2091/vapourkit) lists TensorRT for NVIDIA 16-series or newer, DirectML for AMD, Intel or NVIDIA GPUs with DirectX 12 support, and MIGraphX for some AMD cards, and it recommends 8 GB or more of RAM and 6 GB or more of VRAM.',
      skip: 'Skip it if disk space is tight or you want a one-click install: the README asks for 15 GB free on NVIDIA and 10 GB on other GPUs, and the first launch downloads dependencies through a Start Setup step. The Vapourkit [documentation](https://www.vapourkit.app/models/licensing/) says most included models are CC BY-NC-SA 4.0, a non-commercial licence, so check each model before commercial use.',
    },
    {
      slug: 'topaz-video',
      role: 'Paid Upscaling With a Stated GPU Minimum',
      bestFor: 'Upscaling, denoising, extra frames',
      why: '**Topaz Video is a paid enhancer for Windows and Mac.** [The maker’s page](https://www.topazlabs.com/topaz-video) lists upscaling, denoising, frame interpolation and stabilization, describes local rendering in which files stay on your computer and a cloud rendering option that uses credits, and shows subscription plans billed monthly or annually; the maker’s [1.8.0 release post](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) marks some models as cloud-only. The [system requirements](https://docs.topazlabs.com/topaz-video/system-requirements) list Windows 10, 16 GB of RAM and a dedicated NVIDIA, AMD or Intel GPU with 6 GB of VRAM as the minimum, and say the app needs internet access for activation, model downloads, updates and cloud rendering.',
      skip: 'Skip it if you want a free tool, do not want a subscription or have only integrated graphics: the requirements page says very few processes run at a usable speed without a dedicated graphics card.',
    },
    {
      slug: 'crisp-video',
      role: 'Pay-Once Video Upscaler and Restorer for Windows',
      bestFor: 'Restoring old video, one-time price',
      why: '**Crisp Video is a desktop app that upscales, denoises and restores video with AI models on your Windows PC, and edits clips on a timeline.** [The maker’s site](https://crispvideo.app/) lists upscaling with Real-ESRGAN, slow motion and smooth motion with RIFE, dust repair and a free copy that needs no account, and its [pricing page](https://crispvideo.app/pricing/) describes Pro as a one-time purchase.',
      skip: 'Skip it if you need a fully free tool or have graphics without Vulkan: the maker’s [Windows page](https://crispvideo.app/windows/) says the AI upscaler needs graphics that support Vulkan and that without it Crisp makes a standard upscale, not AI, and its [free vs Pro page](https://crispvideo.app/free-vs-pro/) says the free copy stops AI-enhanced video at 15 seconds per export and adds a small mark.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Job, GPU, Windows Version and Where the AI Runs',
    items: [
      '**Name the job first.** Editing on a timeline, making short clips and enhancing footage are different jobs, and most picks cover one or two of them.',
      '**Check your GPU and Windows version.** The makers state their own limits: Shotcut’s download page gives Windows 10 build 1809 as the minimum, Kdenlive’s GPU speech recognition needs a GPU supporting CUDA, Vapourkit’s DirectML needs DirectX 12 support, and Topaz Video lists a dedicated GPU with 6 GB of VRAM.',
      '**Check where each AI step runs.** The Runs column shows Local or Hybrid. A cloud mode or a cloud provider is usually an optional setting, so read the setup page before you paste an API key or buy credits.',
      '**Plan for the first downloads.** Shotcut’s release notes say the speech model is not bundled, Kdenlive offers about 2 GB of Whisper dependencies, and Vapourkit’s first launch downloads dependencies, so fetch them while you are online.',
      '**Look at the signing status.** AutoClip’s and Concat’s READMEs say their Windows builds are unsigned, so download them only from the maker’s page or GitHub Releases and read the SmartScreen prompt before you continue.',
      '**Test one job with Wi-Fi off.** After the downloads, switch the network off and caption a short clip; if the app stops, it needs a connection for that step.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Video Editing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged video editing and whose record lists Windows under platforms. It leaves out apps that mainly generate a new video from a topic or prompt, render videos from code or run as a Docker-hosted web service, because they do not edit footage you already have. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the Windows version, GPU and signing details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about quality or speed.',
      'An app is only listed with its own PromptQuorum review. Adobe’s and Microsoft’s editors and other mainstream tools without a review in the directory are not covered here, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing before you check the GPU line.** [Topaz Video’s requirements](https://docs.topazlabs.com/topaz-video/system-requirements) list a dedicated GPU with 6 GB of VRAM as the minimum, and the [Vapourkit README](https://github.com/Kim2091/vapourkit) lists NVIDIA 16-series or newer with driver 580 or newer for TensorRT, so compare both with your card first.',
      '**Treating “local” as a promise about every setting.** Check the Runs column and the AI settings: AutoClip’s [README](https://github.com/zhouxiaoka/autoclip) says cloud analysis sends transcript text and cloud speech recognition uploads audio, its privacy page adds that anonymous usage analytics are enabled by default, and [Topaz Video’s page](https://www.topazlabs.com/topaz-video) describes a cloud rendering option that uses credits while its 1.8.0 release post marks some models as cloud-only.',
      '**Going offline before the speech model is downloaded.** [Shotcut’s release notes](https://www.shotcut.org/download/releasenotes/) say no model is included in the installation, so download it while you are online and then test one clip with the network off.',
      '**Running an unsigned installer from an unknown source.** AutoClip’s and Concat’s READMEs say their Windows builds are unsigned, so download them only from the maker’s own page or GitHub Releases and read the SmartScreen prompt before you continue.',
      '**Editing without a backup.** Keep the original footage and a copy of the project before any batch job, and check where an app saves its output before you delete a source file.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
      '**Using models, footage or music without checking the licence.** FrameShift’s [README](https://github.com/Gaurox/FrameShift) gives its optional BRIA weights non-commercial terms, and stock clips, music tracks and generated media each come with their own terms. This page is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI video editing app for Windows?', a: 'It depends on your GPU and the job. Shotcut and Kdenlive are the free editors with speech-to-text subtitles, DaVinci Resolve Studio is the paid suite, AutoClip makes captioned clips, FrameShift and Vapourkit upscale on your own GPU, and Topaz Video and Crisp Video enhance footage. The picks above give the reason for each.' },
      { q: 'Do I need an NVIDIA GPU for these video editing apps?', a: 'Not for all of them. According to the makers, Kdenlive’s GPU speech recognition needs a GPU supporting CUDA, Vapourkit lists TensorRT for NVIDIA 16-series or newer and DirectML for AMD, Intel or NVIDIA GPUs with DirectX 12 support, FrameShift upscales through DirectML with a CPU fallback, Shotcut’s release notes describe a Vulkan GPU option for speech to text, and Topaz Video lists a dedicated NVIDIA, AMD or Intel GPU with 6 GB of VRAM. Crisp Video’s Windows page lists graphics that support Vulkan for its AI upscaler.' },
      { q: 'Which of these Windows video editing apps are free?', a: 'Shotcut’s website download, Kdenlive, AutoClip, Concat, FrameShift and Vapourkit are listed as free, while Shotcut’s Microsoft Store copy is a paid option, according to its lead developer. Concat’s README sets an earnings limit only for closed-source products built on its code, not for using the app, the FrameShift README gives its optional BRIA weights non-commercial terms, and the Vapourkit documentation says most included models are CC BY-NC-SA 4.0, a non-commercial licence. DaVinci Resolve Studio and Topaz Video are paid, and Topaz Video is sold by subscription. Crisp Video has a free copy and a one-time paid Pro.' },
      { q: 'Which of these apps run on Windows on Arm?', a: 'Shotcut’s download page lists an Arm installer and a zip. Concat’s README says Arm builds are paused, and the AutoClip, FrameShift and Vapourkit READMEs list x64 only. For Kdenlive, DaVinci Resolve Studio and Topaz Video, open the maker’s page and check.' },
      { q: 'Does local AI video editing on Windows need the internet?', a: 'Usually once: the apps download speech models, and some download extra files, on first use, and after that the local steps can run without a connection. The Runs column shows Local or Hybrid, and a Hybrid app can also use online services. To check your own setup, switch Wi-Fi off after the download and run one job.' },
      { q: 'Are Premiere Pro, Clipchamp or CapCut on this list?', a: 'No. This list covers apps that have a PromptQuorum review in the directory, and Adobe’s and Microsoft’s editors and CapCut do not have one, so PromptQuorum has no facts on them and makes no comparison.' },
      { q: 'How can I tell whether an editor’s AI runs on my PC or in the cloud?', a: 'Read the maker’s page and the Runs column, then test it. A credit meter or an account sign-in for an AI step is a hint to check, as [Topaz Video’s page](https://www.topazlabs.com/topaz-video) describes credits for its cloud rendering, and a step that stops with Wi-Fi off needs a connection.' },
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
      '[Local AI Video Editing Apps Compared](/power-local-llm/local-ai-video-editing-compared): the guide with the side-by-side feature table for timeline, captions, voice-over, auto clips and upscaling, with price and licence.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the wider guide that compares image and video generation tools with vision and OCR tools.',
      '[Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps): the parent list for every operating system.',
      '[Best Local AI Video Editing Apps for Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac) and [Open-Source](/power-local-llm/best-local-ai-video-editing-apps-open-source): the sibling lists for the other platform and for open-source code.',
      '[Best Local Subtitle and Dubbing Apps for Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows) and [Best Local Photo Editing and Upscaling Apps for Windows](/power-local-llm/best-local-photo-editing-upscaling-apps-for-windows): the neighbour lists for subtitle files and for still photos on Windows.',
      '[Best Local AI Video Generation Apps](/power-local-llm/best-local-video-generation-apps): the other direction, making new clips from text or images instead of editing footage you already have.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Video editing', 'Windows', 'GPU'],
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
  slug: 'best-local-ai-video-editing-apps-for-windows',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-video-editing-apps',
  // Table: reviewed video-editing apps whose record lists Windows, minus tools that do not edit footage (generators from a topic or prompt, an HTML render framework, a Docker-hosted web service).
  roundup: { cats: ['video-editing'], plat: 'win', exclude: ['moneyprinterturbo', 'short-video-factory', 'hyperframes', 'reelsaw'] },
  guideSlug: 'local-ai-video-editing-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
