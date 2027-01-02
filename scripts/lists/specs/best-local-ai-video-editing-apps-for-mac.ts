import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-video-editing-apps-for-mac/de'
import { copy as fr } from './best-local-ai-video-editing-apps-for-mac/fr'
import { copy as ja } from './best-local-ai-video-editing-apps-for-mac/ja'
import { copy as zh } from './best-local-ai-video-editing-apps-for-mac/zh'
import { copy as es } from './best-local-ai-video-editing-apps-for-mac/es'
import { copy as pt } from './best-local-ai-video-editing-apps-for-mac/pt'
import { copy as ar } from './best-local-ai-video-editing-apps-for-mac/ar'
import { copy as ko } from './best-local-ai-video-editing-apps-for-mac/ko'

// Sub-list of best-local-ai-video-editing-apps (wave 2): "which local AI video editing app should I pick on a Mac?"
// Picks chosen for the Mac: macOS build and chip (Apple silicon, Intel, universal), install route, price model and where the AI runs; each checked on the maker's own page on 2026-12-26.
// Windows-only and Windows/Linux-only apps (FrameShift, Vapourkit) are left out; Concat and The Anime Scripter appear in "which" only. Generators and render frameworks are excluded from the table.
export const en: ListCopy = {
  title: 'Best Local AI Video Editing Apps for Mac: 10 Picks for Captions, Clips and Upscaling',
  seoTitle: 'Best Local AI Video Editing Apps for Mac: 10 Picks to Try',
  metaDescription: 'Ten Mac video editing apps with local AI for captions, clips and upscaling: Shotcut, Kdenlive, DaVinci Resolve Studio, BaoCut. Chip, price, licence.',
  twitterDescription: 'Which video editing app should you pick on a Mac? Ten apps for captions, short clips and upscaling with local AI, by macOS build, chip and price, with facts from the app records.',
  intro: 'Ten apps cover the main ways to cut, caption and enhance video with local AI on a Mac: {app:shotcut}, {app:kdenlive}, {app:davinci-resolve-studio}, {app:autoclip}, {app:baocut}, {app:openscreen}, {app:topaz-video}, {app:crisp-video} and {app:videoproc-converter-ai}. This list is for the Mac only, so it looks at macOS builds, Apple silicon and Intel, and the way each app installs; for every operating system see the [video editing list for all devices](/power-local-llm/best-local-ai-video-editing-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged video editing. Also picked: {app:voxstudio}.',
  audience: 'Mac users who want to cut, caption, clip or upscale video with local AI and need an app that fits their chip, macOS version and budget',
  readTime: '8 min read',
  primaryTerm: 'local ai video editing apps for mac',
  targetKeywords: ['ai video editor mac offline', 'best video editor for mac with ai', 'free ai video editor mac', 'mac video editor auto subtitles', 'video upscaler mac', 'open source video editor mac', 'video editor apple silicon', 'local ai video editor macos'],
  leadAnswerBlock: '**Start with Shotcut or Kdenlive: both are free, open-source editors with macOS builds and automatic subtitles from speech models. Pick DaVinci Resolve Studio for a paid suite its maker describes as optimized for Apple silicon, AutoClip for short clips and Topaz Video for upscaling.**',
  quickAnswer: {
    question: 'Which video editing app should I pick on a Mac for local AI?',
    answer: 'It depends on your chip, your macOS version and the job. Shotcut and Kdenlive are the free editors with speech-to-text subtitles, DaVinci Resolve Studio is the paid suite the maker says is optimized for Apple silicon, AutoClip makes short clips, and Topaz Video and VideoProc Converter AI enhance footage.',
    bullets: [
      'Free editor with a universal macOS build: Shotcut. Free editor with separate Apple silicon and Intel installers: Kdenlive.',
      'Paid suite with DaVinci Neural Engine AI tools that its maker describes as optimized for Apple silicon: DaVinci Resolve Studio.',
      'Long video into captioned clips on an Apple silicon Mac: AutoClip. Screen recordings with local captions: OpenScreen.',
      'An editor that works with a cloud coding agent you sign in to yourself, with local transcription options, Apple silicon only: BaoCut.',
      'Upscaling and clean-up: Topaz Video or VideoProc Converter AI, both paid; for every operating system see the [parent list](/power-local-llm/best-local-ai-video-editing-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten Mac video editing apps are picked by macOS build, chip, price and job, with platforms, price and licence read from each app’s directory record.',
    plain: 'Video editing here means cutting footage, adding captions, making short clips and enhancing quality. “Local” means the app does that work on your own Mac instead of a web service. Some apps also offer cloud models or cloud rendering, so check the Runs column.',
    items: [
      'Free editors with speech-to-text subtitles: {app:shotcut} (universal macOS build) and {app:kdenlive} (Apple silicon and Intel installers).',
      'Paid suite its maker describes as optimized for Apple silicon: {app:davinci-resolve-studio}. Paid enhancers: {app:topaz-video} and {app:videoproc-converter-ai}.',
      'Restoring old video for a one-time price: {app:crisp-video} (Apple silicon, free copy to try).',
      'Long video into clips: {app:autoclip}. Screen recordings: {app:openscreen}. An editor that works with a cloud coding agent you sign in to yourself: {app:baocut}.',
      'Check your chip first: AutoClip’s desktop app and BaoCut’s packages target Apple silicon.',
      'Making a new video from a text prompt is a different job; see the generation list under Related Reading.',
      '{app:voxstudio}: captions and multi-track editing on Apple silicon, free with export limits.',
  ],
  },
  which: {
    title: 'Pick by Job First, Then by Chip and macOS Version',
    text: '**Choose the job first, then check that the app’s Mac build matches your chip and macOS version.** This page covers the Mac only; the [video editing list for all devices](/power-local-llm/best-local-ai-video-editing-apps) has the wider spread, and each line below names the app to try first.',
    items: [
      '**A free editor for everyday cutting with subtitles from speech:** {app:shotcut}, or {app:kdenlive} if you want separate Apple silicon and Intel installers. {app:concat} is a free editor whose README lists both Intel and Apple silicon builds.',
      '**A paid suite for colour, audio and AI tools, which its maker describes as optimized for Apple silicon:** {app:davinci-resolve-studio}.',
      '**Long recordings cut into captioned clips on an Apple silicon Mac:** {app:autoclip}.',
      '**Tutorials and product demos recorded on your Mac:** {app:openscreen}.',
      '**An editor that works with a cloud coding agent you sign in to yourself (Claude Code or Codex CLI), with local transcription options:** {app:baocut}.',
      '**Sharper, larger or smoother footage:** {app:topaz-video} or {app:videoproc-converter-ai}, and {app:the-anime-scripter} for anime footage on Apple silicon.',
      '**Restoring old or low-resolution video for a one-time price:** {app:crisp-video} (Apple silicon with macOS 14 or later, free copy to try).',
      '**Another operating system or condition:** the [Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) and [open-source](/power-local-llm/best-local-ai-video-editing-apps-open-source) video editing lists.',
      '**Talks and meetings that need captions:** {app:voxstudio}.',
  ],
  },
  picks: [
    {
      slug: 'shotcut',
      role: 'Free Editor With a Universal Mac Build',
      bestFor: 'Free everyday editing on a Mac',
      why: '**Shotcut is a free, open-source video editor whose [download page](https://www.shotcut.org/download/) lists a universal macOS build as a DMG.** Its [release notes](https://www.shotcut.org/download/releasenotes/) describe a Subtitles > Speech to Text feature built on whisper.cpp, with GPU support that started on Apple silicon, and a model downloader because no speech model comes with the installation.',
      skip: 'Skip it if you need captions on the first launch without a download: the release notes say you fetch a speech model first. Check your macOS version on the download page too, because it lists older releases for older systems.',
    },
    {
      slug: 'kdenlive',
      role: 'Free Timeline Editor With Separate Chip Installers',
      bestFor: 'Timeline editing with local subtitles',
      why: '**Kdenlive is a free, open-source timeline editor, and its [download page](https://kdenlive.org/download/) offers one macOS DMG for Apple silicon and one for Intel.** [The maker’s site](https://kdenlive.org) lists automatic transcription for subtitles, and the [speech recognition documentation](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) names the VOSK and Whisper engines, whose models you download before use.',
      skip: 'Skip it if your Mac runs an older macOS, because the download page says the current build needs macOS 14.4 or newer. That documentation page gives setup steps for Linux and Windows and names CUDA for GPU recognition, so test speech recognition on your own Mac before you plan a project around it.',
    },
    {
      slug: 'davinci-resolve-studio',
      role: 'Paid Editing, Colour and Audio Suite',
      bestFor: 'Colour, audio and AI tools in one suite',
      why: '**DaVinci Resolve Studio is the paid edition of Blackmagic Design’s editing, colour and audio suite, and [the maker’s Studio page](https://www.blackmagicdesign.com/products/davinciresolve/studio) says it is fully optimized for Metal and Apple silicon unified memory GPUs on a Mac.** [The maker’s AI page](https://www.blackmagicdesign.com/products/davinciresolve/ai) lists DaVinci Neural Engine AI tools such as smart reframing, Super Scale, magic mask and AI region tracking, plus voice isolation and tracking in the Fairlight audio tools.',
      skip: 'Skip it if you want a free app: Studio is paid, and the AI page puts several tools under Studio only. The Runs column shows Hybrid, so read the maker’s notes on where each tool runs before you process private footage.',
    },
    {
      slug: 'autoclip',
      role: 'Long Videos Into Captioned Clips on Apple Silicon',
      bestFor: 'Short clips from long recordings',
      why: '**AutoClip is a free, MIT-licensed app that turns a long video into short captioned clips.** Its [README](https://github.com/zhouxiaoka/autoclip) lists a desktop app for Apple silicon Macs, installed with Homebrew or from the maker’s website, and says the macOS build is signed and notarized. The README says you can run it offline with Ollama or LM Studio plus Whisper or SenseVoice, and that cutting and rendering run on your computer.',
      skip: 'Skip it if you have an Intel Mac or want a timeline editor: the README lists the desktop app for Apple silicon only and points Intel Macs to a Docker route. It also says cloud analysis sends transcript text and cloud speech recognition uploads audio, so keep local models selected for private footage. The README also says analytics and crash reports can be turned off in Settings.',
    },
    {
      slug: 'baocut',
      role: 'Editor That AI Agents Operate, for Apple Silicon',
      bestFor: 'Agent-driven editing with local transcription',
      why: '**BaoCut is a timeline editor with live captions that a coding agent you already use can operate.** [The maker’s site](https://baocut.com) lists macOS 14 or later on Apple silicon, a signed and notarized DMG, and local transcription with Whisper, Qwen3-ASR or MOSS through MLX or Core ML. The [README](https://github.com/jimliu/baocut) names Claude Code and Codex CLI as the validated agents and calls the code source-available under the BaoCut Community License, which is not open source.',
      skip: 'Skip it if you have an Intel Mac: the README says the published macOS packages target Apple silicon. Skip it too if you do not use a coding agent, because the agent is external and needs its own sign-in, and note that the README says transcription can also use online providers.',
    },
    {
      slug: 'openscreen',
      role: 'Screen Recorder With Local Captions for the Mac',
      bestFor: 'Screen recordings and demos',
      why: '**OpenScreen is a free, MIT-licensed screen recorder and demo editor that [the maker’s site](https://getopenscreen.com) offers as a signed and notarized DMG for the Mac.** The site says capture uses ScreenCaptureKit, cursor effects need Accessibility access, and captions are made locally with whisper.cpp after a one-time model download. The [AI editing documentation](https://getopenscreen.com/docs/ai-editing/) says the built-in agent stays off until you connect a provider.',
      skip: 'Skip it if you mainly edit camera footage: the maker presents it as a screen recorder and demo editor. The maker’s installation page lists macOS 13 (Ventura) or later, so check your macOS version first.',
    },
    {
      slug: 'topaz-video',
      role: 'Paid Upscaling and Clean-Up for Mac and Windows',
      bestFor: 'Upscaling, denoising, extra frames',
      why: '**Topaz Video is a paid enhancer for Mac and Windows.** [The maker’s page](https://www.topazlabs.com/topaz-video) lists upscaling, denoising, frame interpolation and stabilization, describes local rendering in which files stay on your computer and an optional cloud mode that uses credits, and shows plans billed monthly or annually.',
      skip: 'Skip it if you want a free tool or do not want a subscription. The maker’s [system requirements page](https://docs.topazlabs.com/topaz-video/system-requirements) lists macOS 13, an M-series processor and 16 GB RAM as the Mac minimum and says Intel-based Macs are not currently supported.',
    },
    {
      slug: 'crisp-video',
      role: 'Pay-Once Video Upscaler and Restorer for Mac',
      bestFor: 'Restoring old video, one-time price',
      why: '**Crisp Video is a desktop app that upscales, denoises and restores video with AI models on your Mac, and edits clips on a timeline.** [The maker’s site](https://crispvideo.app/) lists Apple silicon (M1 or later) with macOS 14 or later, upscaling with Real-ESRGAN, slow motion and smooth motion with RIFE, dust repair, a generative Max mode and a free copy that needs no account, and its [pricing page](https://crispvideo.app/pricing/) describes Pro as a one-time purchase.',
      skip: 'Skip it if you have an Intel Mac or need a fully free tool: the maker lists Apple silicon as required, and its [free vs Pro page](https://crispvideo.app/free-vs-pro/) says the free copy stops AI-enhanced video at 15 seconds per export and adds a small mark. The maker lists Max as needing 48 GB of memory for video and 16 GB for photos.',
    },
    {
      slug: 'videoproc-converter-ai',
      role: 'Paid Enhancer and Converter With a Free Trial',
      bestFor: 'Upscaling, smoother frames, conversion',
      why: '**VideoProc Converter AI is a paid video, image and audio enhancer and converter for Mac and Windows.** [The maker’s page](https://www.videoproc.com/video-converting-software/) lists AI super resolution, frame interpolation, stabilization and denoising, says files are processed on your computer, names Apple silicon from M1 to M5 and offers a free trial.',
      skip: 'Skip it if you want a timeline editor, because the maker presents it as a converter and enhancer. The page says a paid licence unlocks the full version, so use the trial on your own footage first; the Runs column shows Hybrid.',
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
    title: 'Choose by Job, Chip, macOS Version and Where the AI Runs',
    items: [
      '**Name the job first.** Editing on a timeline, making short clips, recording the screen and enhancing footage are different jobs, and most picks cover one or two of them.',
      '**Check your chip and macOS version.** The makers state their own limits: Kdenlive’s current build needs macOS 14.4 or newer, AutoClip’s desktop app and BaoCut’s packages target Apple silicon, and Shotcut lists a universal build.',
      '**Check where each AI step runs.** The Runs column shows Local or Hybrid. A cloud mode or a cloud provider is usually an optional setting, so read the setup page before you paste an API key or buy credits.',
      '**Plan for the first model download.** Shotcut’s release notes say the speech model is not bundled, and Kdenlive’s documentation says you download Whisper or VOSK models, so fetch them while you are online.',
      '**Test one job with Wi-Fi off.** After the downloads, switch the network off and caption a short clip; if the app stops, it needs a connection for that step.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Video Editing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged video editing and whose record lists Mac under platforms. It leaves out apps that mainly generate a new video from a topic or prompt, render videos from code, search a footage library or run only as a web service, because they do not edit footage you already have. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the chip and macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about quality or speed.',
      'An app is only listed with its own PromptQuorum review. Apple’s own editors and other mainstream tools without a review in the directory are not covered here, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an Apple silicon app on an Intel Mac.** AutoClip’s [README](https://github.com/zhouxiaoka/autoclip) lists its desktop app for Apple silicon only, and BaoCut’s [README](https://github.com/jimliu/baocut) says its published macOS packages target Apple silicon, so check your chip under About This Mac first.',
      '**Treating “local” as a promise about every setting.** Check the Runs column and the AI settings: AutoClip’s README says cloud analysis sends transcript text and cloud speech recognition uploads audio, and [Topaz Video’s page](https://www.topazlabs.com/topaz-video) describes an optional cloud mode that uses credits.',
      '**Going offline before the speech model is downloaded.** [Shotcut’s release notes](https://www.shotcut.org/download/releasenotes/) say no model is included in the installation, so download it while you are online and then test one clip with the network off.',
      '**Letting an agent edit without a backup.** BaoCut and OpenScreen can work with AI agents, so keep the original footage and a copy of the project, and review changes before you export.',
      '**Downloading from a third-party site.** Use the maker’s own page, such as the [Kdenlive](https://kdenlive.org/download/) or [Shotcut](https://www.shotcut.org/download/) download page, and read any macOS security prompt before you allow an app.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
      '**Using footage, music or generated media without checking its licence.** Stock clips, music tracks and media from generation models each come with their own terms, and some limit commercial use or require credit. This page is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI video editing app for Mac?', a: 'It depends on your chip and the job. Shotcut and Kdenlive are the free editors with speech-to-text subtitles, DaVinci Resolve Studio is the paid suite the maker says is optimized for Apple silicon, AutoClip makes captioned clips on Apple silicon, and Topaz Video or VideoProc Converter AI enhance footage. The picks above give the reason for each.' },
      { q: 'Which of these video editing apps run on an Intel Mac?', a: 'According to the makers, Kdenlive has an Intel installer, Shotcut lists a universal macOS build and the Concat README lists Intel builds. AutoClip’s desktop app and BaoCut’s packages target Apple silicon, so open the maker’s page for the other picks and check your chip.' },
      { q: 'Which of these Mac video editing apps are free?', a: 'Shotcut, Kdenlive, AutoClip, BaoCut and OpenScreen are listed as free; BaoCut’s licence is source-available, not open source. DaVinci Resolve Studio, Topaz Video and VideoProc Converter AI are paid, and VideoProc offers a free trial. Check each review for optional paid parts. Crisp Video has a free copy and a one-time paid Pro.' },
      { q: 'Does local AI video editing on a Mac need the internet?', a: 'Usually once: the apps download speech models, and some download extra files, on first use, and after that the local steps can run without a connection. The Runs column shows Local or Hybrid, and a Hybrid app can also use online services. To check your own setup, switch Wi-Fi off after the download and run one job.' },
      { q: 'Are Final Cut Pro, iMovie or CapCut on this list?', a: 'No. This list covers apps that have a PromptQuorum review in the directory, and Apple’s own editors and CapCut do not have one, so PromptQuorum has no facts on them and makes no comparison.' },
      { q: 'How can I tell whether an editor’s AI runs on my Mac or in the cloud?', a: 'Read the maker’s page and the Runs column, then test it. A credit meter or an account sign-in for an AI step is a hint to check, as [Topaz Video’s page](https://www.topazlabs.com/topaz-video) describes credits for its cloud mode, and a step that stops with Wi-Fi off needs a connection.' },
      { q: 'Which of these apps add captions to a video?', a: 'Shotcut’s release notes describe Speech to Text, Kdenlive’s documentation names VOSK and Whisper, BaoCut’s site describes live captions with local transcription, OpenScreen’s site describes captions made with whisper.cpp, and AutoClip burns captions into its clips. Each app’s review has the details.' },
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
      '[Best Local AI Video Editing Apps for Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows) and [Open-Source](/power-local-llm/best-local-ai-video-editing-apps-open-source): the sibling lists for the other platform and for open-source code.',
      '[Best Local Subtitle and Dubbing Apps for Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac) and [Best Local Photo Editing and Upscaling Apps for Mac](/power-local-llm/best-local-photo-editing-upscaling-apps-for-mac): the neighbour lists for subtitle files and for still photos on a Mac.',
      '[Best Local AI Video Generation Apps](/power-local-llm/best-local-video-generation-apps): the other direction, making new clips from text or images instead of editing footage you already have.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Video editing', 'macOS', 'Apple silicon'],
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
  slug: 'best-local-ai-video-editing-apps-for-mac',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-video-editing-apps',
  // Table: reviewed video-editing apps whose record lists Mac, minus tools that do not edit footage (generators from a topic or prompt, an HTML render framework, a footage search library, Docker-hosted web services, and Exprism, a creator workspace for notes, transcription and publishing rather than a video editor).
  roundup: { cats: ['video-editing'], plat: 'mac', exclude: ['moneyprinterturbo', 'short-video-factory', 'hyperframes', 'orcah-studio', 'reelsaw', 'exprism'] },
  guideSlug: 'local-ai-video-editing-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
