import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-video-editing-apps/de'
import { copy as fr } from './best-local-ai-video-editing-apps/fr'
import { copy as ja } from './best-local-ai-video-editing-apps/ja'
import { copy as zh } from './best-local-ai-video-editing-apps/zh'
import { copy as es } from './best-local-ai-video-editing-apps/es'
import { copy as pt } from './best-local-ai-video-editing-apps/pt'
import { copy as ar } from './best-local-ai-video-editing-apps/ar'
import { copy as ko } from './best-local-ai-video-editing-apps/ko'

// List #25 (wave 1): video editing. Question answered: "which local app should I pick to edit video (cut, caption, clean up, upscale) with local AI on my own computer?"
// Guide (guideSlug) = local-ai-video-editing-compared, the side-by-side feature table. Making new clips from text prompts is the generation side (local-llm-images-video-compared,
// best-local-image-generation-apps); photos are best-local-photo-editing-upscaling-apps. Subtitles and dubbing get their own list. This one is the choice between apps for footage you already have.
export const en: ListCopy = {
  title: 'Best Local AI Video Editing Apps: 10 Picks for Cutting, Captions and Upscaling',
  seoTitle: 'Best Local AI Video Editing Apps: Cut, Caption, Upscale',
  metaDescription: 'Ten apps to cut, caption and upscale video with local AI on your computer: Kdenlive, Concat, AutoClip, Vapourkit, Topaz Video and more. Price, licence.',
  twitterDescription: 'Which app should you pick to edit video with local AI? Ten picks for cutting, captions, short clips and upscaling, with price and licence from the app records.',
  intro: 'Ten apps cover most ways to cut, caption, clean up and upscale video with local AI on your own computer: {app:kdenlive}, {app:concat}, {app:autoclip}, {app:openscreen}, {app:frameshift}, {app:vapourkit}, {app:topaz-video}, {app:crisp-video} and {app:davinci-resolve-studio}. This list tells you which one to pick for your operating system, your graphics card and the job. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged video editing. Also picked: {app:voxstudio}.',
  audience: 'People who want to cut, caption, clean up or upscale video on their own computer and need an app that fits their operating system, graphics card and budget',
  readTime: '8 min read',
  primaryTerm: 'local ai video editing apps',
  targetKeywords: ['local ai video editor', 'offline ai video editor', 'free ai video editor for pc', 'open source video editor with ai', 'ai video upscaler offline', 'auto caption video offline', 'long video to short clips', 'video upscaler free'],
  leadAnswerBlock: '**Pick by the job. For cutting and captions on your computer, start with Kdenlive (free) or Concat (free, also on Android). AutoClip turns long videos into captioned clips; Vapourkit upscales for free on Windows and Linux; DaVinci Resolve Studio, Topaz Video and Crisp Video are the paid options.**',
  quickAnswer: {
    question: 'Which app should I pick to edit video with local AI on my own computer?',
    answer: 'It depends on the job and on your graphics card. Kdenlive and Concat are the free editors with local captions, AutoClip makes short clips from long videos, and Vapourkit and Topaz Video upscale and clean up footage. DaVinci Resolve Studio is the paid suite with Neural Engine tools.',
    bullets: [
      'Free editor on Windows, macOS and Linux: Kdenlive. Free editor that also runs on Android: Concat.',
      'Long video into captioned short clips: AutoClip. Screen recordings with local captions: OpenScreen.',
      'Upscale or restore footage: Vapourkit (free, Windows and Linux), FrameShift (free, Windows) or Topaz Video (paid, Windows and Mac). Restore old footage for a one-time price: Crisp Video (Windows and Mac).',
      'Colour, audio and Neural Engine tools in one suite: DaVinci Resolve Studio (paid).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten video editing apps are picked by job and platform, with price, platforms and licence read from each app’s directory record.',
    plain: 'Video editing here means cutting footage, adding captions, cleaning it up and upscaling it. “Local” means the app does that work on your own computer instead of a web service. Some apps also offer cloud models or cloud rendering, so check the Runs column.',
    items: [
      'Free timeline editors: {app:kdenlive} (Windows, macOS, Linux) and {app:concat} (also Android).',
      'Long video into captioned clips: {app:autoclip}. Screen recordings with local captions: {app:openscreen}.',
      'Upscaling and clean-up: {app:vapourkit} (free), {app:frameshift} (free, Windows) or {app:topaz-video} (paid).',
      'Restoring old or low-resolution video for a one-time price: {app:crisp-video} (Windows and Mac, free copy to try).',
      'Professional suite with Neural Engine tools: {app:davinci-resolve-studio} (paid).',
      'Making a new video from a text prompt is a different job; see the image and video guide under Related Reading.',
      '{app:voxstudio}: captions and multi-track editing on Apple silicon, free with export limits.',
  ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by the job first, then by your operating system.** Each line names the app to try first.',
    items: [
      '**A free timeline editor with speech-to-text subtitles:** {app:kdenlive}. {app:shotcut} is a similar free editor whose [release notes](https://www.shotcut.org/download/releasenotes/) list a Speech to Text feature.',
      '**A free editor that also runs on Android, or that an AI agent can drive over MCP:** {app:concat}.',
      '**Long recordings cut into captioned clips:** {app:autoclip}.',
      '**Screen recordings and product demos with local captions:** {app:openscreen}.',
      '**Upscaling and clean-up:** {app:vapourkit} (free, Windows and Linux), {app:frameshift} (free, Windows, from the right-click menu) or {app:topaz-video} (paid, Windows and Mac).',
      '**Restoring old or low-resolution video for a one-time price:** {app:crisp-video} (Windows and Mac, with a free copy to try).',
      '**A paid suite for colour, audio and editing with Neural Engine tools:** {app:davinci-resolve-studio}.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac), [Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) and [open-source apps](/power-local-llm/best-local-ai-video-editing-apps-open-source).',
      '**Talks and meetings that need captions:** {app:voxstudio}.',
  ],
  },
  picks: [
    {
      slug: 'kdenlive',
      role: 'Free Timeline Editor With Local Subtitles',
      bestFor: 'Free all-round editing',
      why: '**Kdenlive is a free, open-source timeline editor for Linux, Windows and macOS.** [The maker’s site](https://kdenlive.org) lists automatic transcription for subtitles, and the [documentation](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) names two speech engines, VOSK and Whisper, whose models you download; recognition runs on the CPU or, with CUDA, on the GPU. An [Object mask effect](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) based on SAM2 needs its models installed first.',
      skip: 'Skip it if you want AI features that work without setup: the speech and masking tools need models or dependencies installed first. If you need an Android version or an editor an agent can drive, look at Concat.',
    },
    {
      slug: 'concat',
      role: 'Free Editor for Desktop and Android',
      bestFor: 'Android, captions, agent control',
      why: '**Concat is a free, open-source video editor for Windows, macOS, Linux and Android.** Its [README](https://github.com/jub0t/Concat) says auto-captions are generated on your machine with models you download once, lists text-to-speech and voice cloning on the desktop, and describes a built-in MCP server that lets AI agents edit. It names AGPL-3.0-or-later as the code licence and calls the app beta.',
      skip: 'Skip it if you want a mature, signed installer: the README says Windows builds are not signed yet and gives steps for opening an unsigned macOS build.',
    },
    {
      slug: 'autoclip',
      role: 'Long Videos Into Captioned Short Clips',
      bestFor: 'Long video to short clips',
      why: '**AutoClip is an open-source, MIT-licensed app that turns a long video into short captioned clips.** Its [README](https://github.com/zhouxiaoka/autoclip) describes finding the best moments, tracking the speaker, burning in captions and exporting vertical or original-ratio clips for targets that include YouTube Shorts, Reels, Douyin and Bilibili. It says you can run offline with Ollama or LM Studio plus Whisper or SenseVoice, or bring a cloud API key, and lists desktop installers for Apple silicon Macs and Windows plus Docker for self-hosting.',
      skip: 'Skip it if you want to edit on a timeline: it makes clips from a long video and is not a general editor. Read the README before you pick a cloud model, because it says cloud analysis sends transcript text and cloud speech recognition uploads audio.',
    },
    {
      slug: 'openscreen',
      role: 'Screen Recorder With On-Device Captions',
      bestFor: 'Screen recordings and demos',
      why: '**OpenScreen is a free, MIT-licensed screen recorder and editor for Windows, macOS and Linux.** [The maker’s site](https://getopenscreen.com) lists automatic zooms placed from your clicks, a timeline with trims and speed ramps and transcript-based editing, and says captions are made locally with whisper.cpp after a one-time model download. The [AI editing documentation](https://getopenscreen.com/docs/ai-editing/) says the built-in agent stays off until you connect a provider.',
      skip: 'Skip it if you mainly edit camera footage: the maker presents it as a screen recorder and demo editor. Caption translation and the optional agent need a connected provider, according to the maker.',
    },
    {
      slug: 'frameshift',
      role: 'Windows Right-Click Tools With Local AI',
      bestFor: 'Windows quick fixes',
      why: '**FrameShift is a free, GPL-3.0 Windows app that adds FFmpeg tools and local AI to the Explorer right-click menu.** The [README](https://github.com/Gaurox/FrameShift) lists video upscaling with Real-ESRGAN models, subtitle files made with local Whisper and background removal, and says models download after install. It names Windows 10 and 11 (x64) as the supported systems.',
      skip: 'Skip it if you use a Mac or Linux, or want a timeline editor: the README describes an FFmpeg tool for Windows only. It also says the optional BRIA background-removal weights are CC BY-NC 4.0, for non-commercial use.',
    },
    {
      slug: 'vapourkit',
      role: 'Free Upscaler and Restorer for Windows and Linux',
      bestFor: 'Free GPU upscaling',
      why: '**Vapourkit is a free, GPL-3.0 application that upscales and enhances video with VapourSynth and AI models.** Its [README](https://github.com/Kim2091/vapourkit) lists Windows 10 and 11 (x64) and a Linux AppImage, GPU backends for NVIDIA, AMD and Intel cards, and a recommendation of 6 GB of VRAM or more. The [licensing page](https://www.vapourkit.app/models/licensing/) says the bundled models keep the licences they were published with.',
      skip: 'Skip it if you use a Mac, or if you plan commercial work without checking each model: several bundled models are under Creative Commons NonCommercial licences.',
    },
    {
      slug: 'topaz-video',
      role: 'Paid Video Enhancer for Windows and Mac',
      bestFor: 'Upscaling, denoising, extra frames',
      why: '**Topaz Video is a paid desktop enhancer for Windows and Mac.** [The maker’s page](https://www.topazlabs.com/topaz-video) lists upscaling, denoising, interpolation, stabilization and slow motion, describes local rendering on your own computer and an optional cloud rendering mode that uses credits, and shows subscription plans with monthly and annual billing.',
      skip: 'Skip it if you want a free tool or do not want a subscription: Vapourkit and FrameShift cover upscaling without a fee. Choose local rendering if footage must stay on your computer, because cloud rendering is an option on the maker’s page.',
    },
    {
      slug: 'crisp-video',
      role: 'Pay-Once Upscaler and Restorer for Mac and Windows',
      bestFor: 'Restoring old video, one-time price',
      why: '**Crisp Video is a desktop app for Mac and Windows that upscales, denoises and restores video with AI models on your own computer, and edits clips on a timeline.** [The maker’s site](https://crispvideo.app/) lists upscaling with Real-ESRGAN, slow motion and smooth motion with RIFE, dust repair, a Mac-only generative Max mode and a free copy that needs no account, and its [pricing page](https://crispvideo.app/pricing/) describes Pro as a one-time purchase.',
      skip: 'Skip it if you need a fully free tool: the maker’s [free vs Pro page](https://crispvideo.app/free-vs-pro/) says the free copy stops AI-enhanced video at 15 seconds per export and adds a small mark, and its [Windows page](https://crispvideo.app/windows/) says the AI upscaler needs graphics that support Vulkan. The maker lists Max as Mac-only, with 48 GB of memory for video.',
    },
    {
      slug: 'davinci-resolve-studio',
      role: 'Paid Suite With Neural Engine Tools',
      bestFor: 'Colour, audio and AI tools in one suite',
      why: '**DaVinci Resolve Studio is the paid edition of Blackmagic Design’s editing, colour and audio suite for Mac, Windows and Linux.** [The maker’s AI page](https://www.blackmagicdesign.com/products/davinciresolve/ai) says Studio includes everything in the free version plus the DaVinci Neural Engine and lists tools such as smart reframing, Super Scale, IntelliSearch and voice isolation. Check the maker’s notes and the Runs column to see where each tool runs before you process private footage.',
      skip: 'Skip it if you want a free app: Studio is paid, and the maker says it adds the Neural Engine to the free version of Resolve.',
    },
    {
      slug: 'voxstudio',
      role: 'Transcript-Based Editing With Captions',
      bestFor: 'Captioned talks and meetings',
      why: '**VoxStudio is a Mac app with a multi-track editor that, according to [its maker](https://voxstudio.me/mac), works from the transcript, adds captions and exports MP4 or ProRes without a watermark.** It also exports SRT, VTT and XML timelines for Premiere Pro and Final Cut Pro.',
      skip: 'Skip it if you use an Intel Mac or need many free exports: the free tier allows 10 video exports a day of up to 30 minutes each, it is closed source, and PromptQuorum has not tested the editor.',
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Name the job first.** Cutting on a timeline, adding captions, making short clips from a long video and upscaling are different jobs, and most picks cover one or two of them.',
      '**Check where each AI step runs.** The Runs column shows Local or Hybrid. Several clip makers and agent editors let you choose a cloud key or a local model, so read the setup page before you paste a key.',
      '**Look at your graphics card for upscalers.** Upscalers run AI models on the GPU, so read the app’s requirements first; Vapourkit’s README, for example, lists backends by card type.',
      '**Read the licence of the app and of its models.** An app can be open source while its bundled or optional models are non-commercial, as Vapourkit’s licensing page and FrameShift’s README describe.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Video Editing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged video editing. It also contains clip makers, agent-driven editors, short-video makers and upscalers whose main job differs from a classic editor. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads or bundles carry their own licences.',
      'The picks follow each maker’s website, README, documentation or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about quality or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Looking for one app that does every job.** Editors, clip makers and upscalers are built for different steps, so many people combine two, such as an editor and an upscaler.',
      '**Treating “local” as a promise about where your data goes.** Check the Runs column and the AI settings: AutoClip’s [README](https://github.com/zhouxiaoka/autoclip) says cloud analysis sends transcript text and cloud speech recognition uploads audio, and OpenScreen’s [documentation](https://getopenscreen.com/docs/ai-editing/) says its agent needs a provider you connect.',
      '**Ignoring model licences.** Vapourkit’s [licensing page](https://www.vapourkit.app/models/licensing/) lists bundled models under Creative Commons NonCommercial terms, so check before you use the output commercially.',
      '**Installing from an unofficial mirror.** Concat’s [README](https://github.com/jub0t/Concat) says official builds come only from its own site and GitHub Releases and that Windows builds are unsigned; download from the maker’s pages and read any system warning.',
      '**Letting an agent edit without a backup.** Concat, OpenScreen and similar apps can let an AI agent edit over MCP, so keep the original footage and a copy of the project, and review changes before you export.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
      '**Using footage, music or generated media without checking its licence.** Stock clips, music tracks and media from generation models each come with their own terms, and some limit commercial use or require credit. This page is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI video editing app?', a: 'It depends on the job. Kdenlive or Concat for free cutting and captions on a computer, AutoClip for short clips from a long video, Vapourkit (free) or Topaz Video (paid) for upscaling, and DaVinci Resolve Studio for a paid suite with Neural Engine tools.' },
      { q: 'Which of these apps are free?', a: 'Kdenlive, Concat, AutoClip, OpenScreen, FrameShift and Vapourkit are listed as free. Topaz Video and DaVinci Resolve Studio are paid. Check each review for optional paid parts and for model licences that limit commercial use. Crisp Video has a free copy and a one-time paid Pro.' },
      { q: 'Which apps work on a Mac?', a: 'Kdenlive, Concat, OpenScreen, Topaz Video and DaVinci Resolve Studio list macOS, and AutoClip’s README lists Apple silicon Macs. Vapourkit and FrameShift list no macOS version; the table at the end shows the platforms of every tagged app. Crisp Video also lists macOS, on Apple silicon with macOS 14 or later.' },
      { q: 'Which apps add captions to a video?', a: 'Kdenlive’s documentation names VOSK and Whisper, Concat’s README describes auto-captions made on your machine, AutoClip burns captions into its clips, OpenScreen’s documentation describes captions made locally with whisper.cpp, and FrameShift’s README describes subtitle files made with local Whisper. Each app’s review has the details.' },
      { q: 'Which apps upscale or clean up video?', a: 'Vapourkit and FrameShift are free and upscale video with AI models on your own computer, Topaz Video lists upscaling, denoising and interpolation, and DaVinci Resolve Studio lists Super Scale among its Neural Engine tools. The makers’ pages describe these features; PromptQuorum did not compare the results.' },
      { q: 'Is a video editor the same as a video generator?', a: 'No. An editor works on footage you already have; a generator makes new clips from a text or image prompt. The generation side has its own guide and list, linked under Related Reading.' },
      { q: 'Do I need a graphics card?', a: 'For upscalers, usually yes: Vapourkit’s README lists GPU backends and recommends 6 GB of VRAM or more. Kdenlive’s documentation says speech recognition runs on the CPU, or on a CUDA GPU if you choose it. For the other apps, read the maker’s system requirements.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or store listing, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Video Editing Apps Compared](/power-local-llm/local-ai-video-editing-compared): the guide with the side-by-side feature table for timeline, captions, voice-over, auto clips and upscaling, with price and licence.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the wider guide that compares image and video generation tools with vision and OCR tools, one job at a time.',
      '[Best Local AI Photo Editing and Upscaling Apps](/power-local-llm/best-local-photo-editing-upscaling-apps): the same choice for still photos instead of video.',
      '[Best Local AI Image Generator Apps](/power-local-llm/best-local-image-generation-apps): the other direction, making new images from text instead of editing footage you already have.',
      '[Best Local AI Video Editing Apps for Mac](/power-local-llm/best-local-ai-video-editing-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Video Editing Apps for Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps-open-source): a separate list for open-source apps with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Video editing', 'Video upscaling', 'Automatic captions'],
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
  slug: 'best-local-ai-video-editing-apps',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['video-editing'] },
  guideSlug: 'local-ai-video-editing-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
