import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-subtitle-dubbing-apps-for-windows/de'
import { copy as fr } from './best-local-subtitle-dubbing-apps-for-windows/fr'
import { copy as ja } from './best-local-subtitle-dubbing-apps-for-windows/ja'
import { copy as zh } from './best-local-subtitle-dubbing-apps-for-windows/zh'
import { copy as es } from './best-local-subtitle-dubbing-apps-for-windows/es'
import { copy as pt } from './best-local-subtitle-dubbing-apps-for-windows/pt'
import { copy as ar } from './best-local-subtitle-dubbing-apps-for-windows/ar'
import { copy as ko } from './best-local-subtitle-dubbing-apps-for-windows/ko'

// Sub-list of best-local-subtitle-dubbing-apps (wave 2): "which subtitle or dubbing app should I pick on Windows?"
// Picks chosen for Windows: Windows version, graphics card (NVIDIA CUDA, AMD or Intel Vulkan, CPU only), install route (installer, zip, manager .exe, Microsoft Store, browser tab) and the output (subtitle file, burned-in captions, dubbed voice).
// Each pick was read on the maker's own page or README on 2026-12-26. Buzz is tagged speech-to-text only in the directory but exports subtitle files, so it is added to the table with roundup.include.
// Live-subtitle apps, short-video clip makers, video editors and a downloader are left out of the table with roundup.exclude. No frozen title-test app is a pick.
export const en: ListCopy = {
  title: 'Best Local Subtitle and Dubbing Apps for Windows: 8 Picks for Windows 10 and 11',
  seoTitle: 'Best Subtitle and Dubbing Apps for Windows: 8 Picks to Try',
  metaDescription: 'Eight Windows apps that subtitle or dub a video: Captionshaper, Subtitle Edit, Transub, pyVideoTrans and more. GPU, price and licence for each app.',
  twitterDescription: 'Which app should you pick to subtitle or dub a video on Windows? Eight apps by Windows version, graphics card and install route, with facts from the app records and the makers’ own pages.',
  intro: 'Eight apps cover the main ways to subtitle or dub a video on Windows: {app:captionshaper}, {app:subtitle-edit}, {app:transub}, {app:sablate}, {app:pyvideotrans}, {app:smartsub}, {app:pandrator} and {app:opensubs}. On Windows the Windows version, the graphics card (NVIDIA, AMD or Intel) and the install route decide a lot, so each pick below names them; for other computers see the [subtitle and dubbing list for every device](/power-local-llm/best-local-subtitle-dubbing-apps), and for plain transcripts the [speech-to-text list for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps that fit.',
  audience: 'Windows users who want to subtitle a video or dub it into another language and prefer an app that runs on their own PC',
  readTime: '8 min read',
  primaryTerm: 'subtitle and dubbing apps for Windows',
  targetKeywords: ['subtitle generator windows', 'auto subtitle app windows offline', 'whisper subtitles windows', 'free subtitle app windows 11', 'burn in subtitles windows', 'ai video dubbing windows', 'translate video subtitles windows', 'dub a video on windows'],
  leadAnswerBlock: '**On Windows, start with Captionshaper for free subtitles or Transub to check and burn in subtitles. To dub a video, pick pyVideoTrans, SmartSub or Pandrator, and check whether your graphics card is NVIDIA, AMD or Intel.** Other computers: see the [subtitle and dubbing list](/power-local-llm/best-local-subtitle-dubbing-apps).',
  quickAnswer: {
    question: 'What is the best subtitle app for Windows?',
    answer: 'It depends on your Windows version, your graphics card and the result you need. Captionshaper is a free subtitle app with a Windows installer, Subtitle Edit corrects subtitle files, Transub checks and burns in subtitles, and pyVideoTrans, SmartSub and Pandrator add dubbing.',
    bullets: [
      'Free subtitles with captions burned in, from an installer: Captionshaper. Styled burned-in captions with a free tier (a small mark on the free export): Sablate.',
      'Correct or convert a subtitle file: Subtitle Edit. Quality checks, translation and burn-in in one workbench: Transub.',
      'Translate and dub a video: pyVideoTrans (ready-to-run package), SmartSub (CUDA or Vulkan) or Pandrator (local voices).',
      'Nothing to install: OpenSubs in a browser tab (its Microsoft Store build is an optional install).',
      'Check your graphics card first: NVIDIA, AMD and Intel cards get different packages in some of these apps.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Windows apps for subtitles and dubbing are picked by Windows version, graphics card, install route and result, with price, platforms and licence read from each app’s directory record.',
    plain: 'Subtitles are timed text shown on a video; dubbing replaces the spoken audio with a new voice, often in another language. “Local” means the app does the work on your own PC instead of at a web service. Some apps use online engines for translation or voices, so check the Runs column.',
    items: [
      'Free subtitles from an installer: {app:captionshaper}. A subtitle editor for correcting files: {app:subtitle-edit}.',
      'Checks and burn-in in one workbench: {app:transub}. Styled captions with a free tier: {app:sablate}.',
      'Translate and dub a video: {app:pyvideotrans}, {app:smartsub} or {app:pandrator}.',
      'Nothing to install: {app:opensubs}.',
      'Plain transcripts and text translation are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Pick by Windows Version and Graphics Card First, Then by the Result You Need',
    text: '**Check your Windows version and your graphics card first, then choose by the result you need: a subtitle file, burned-in captions or a dubbed voice.** This page covers Windows only; the [subtitle and dubbing list for every device](/power-local-llm/best-local-subtitle-dubbing-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**Free subtitles from an installer:** {app:captionshaper}. **Styled burned-in captions with a free tier (a small mark on the free export):** {app:sablate}.',
      '**Checks, translation and burn-in in one workbench:** {app:transub}, whose README lists Windows 10 and 11 and is written mainly in Chinese.',
      '**Translate a video and give it a new voice:** {app:pyvideotrans}, {app:smartsub} or {app:pandrator}. {app:videolingo} also dubs, but its README says you configure an LLM API before it runs.',
      '**Correct or convert a subtitle file, or work inside DaVinci Resolve or Premiere Pro:** {app:subtitle-edit} or {app:autosubs}, which lists a Windows installer. {app:tero-subtitler} is another subtitle editor with a Windows installer or portable build.',
      '**Nothing to install:** {app:opensubs} in a browser tab; its desktop build from the Microsoft Store is optional. **Transcripts and SRT files from a general transcription app:** {app:buzz-captions} or {app:mediachef}, whose README or site says the Windows build is unsigned.',
      '**Dubbing into your own cloned voice:** {app:mimvox}, whose README recommends an NVIDIA card with 8 GB of video memory for Windows; it makes personal and other non-commercial use free and asks for a commercial licence for paid work.',
      '**Another computer, a licence question or a different job:** the [Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac) and [open-source](/power-local-llm/best-local-subtitle-dubbing-apps-open-source) lists, the [speech-to-text list for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows) and the [translation list for Windows](/power-local-llm/best-offline-translation-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'captionshaper',
      role: 'Free Subtitle App With a Windows Installer',
      bestFor: 'Free subtitles, burned-in captions',
      why: '**Captionshaper is a free subtitle app: you add a video, edit the words it finds, pick a caption style and export.** [The maker’s site](https://hollowbit.dev/captionshaper) lists a Windows 10 or 11 (64-bit) installer, SRT, VTT, ASS or plain text export or an MP4 with the captions burned in, and says the app works without the internet after a one-time speech-model download. The site names the GPL-3.0 licence.',
      skip: 'Skip it if you want a dubbed voice track, since the pages describe captions only, or if you want graphics-card speed on Windows, because the site says it runs on the processor there, at about one to two times real time on a recent PC. The [README](https://github.com/hollowbit-dev/captionshaper) says that if Windows SmartScreen appears you choose More info and then Run anyway.',
    },
    {
      slug: 'subtitle-edit',
      role: 'Subtitle Editor for Windows 10 22H2 or Later',
      bestFor: 'Correcting and converting subtitle files',
      why: '**Subtitle Edit is a free, open-source subtitle editor for correcting, timing and converting subtitle files.** Its [README](https://github.com/SubtitleEdit/subtitleedit) lists Windows 10 version 22H2 or newer, fully updated, and its repository licence file is the MIT License. The [speech-to-text documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/speech-to-text.md) lists Whisper engines that run on your computer, including Whisper CPP and Purfview’s Faster Whisper XXL, with models downloaded on first use, next to online services.',
      skip: 'Skip it if you want a one-click dubbing workflow: it is built around subtitle files, and its [text-to-speech documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/text-to-speech.md) describes dubbing as a separate Text to speech step on the finished subtitles. The speech-to-text documentation also lists online services next to the local engines, so check which engine you select. The README also says older Windows 10 builds may fail with a .NET runtime error.',
    },
    {
      slug: 'transub',
      role: 'Windows Subtitle Workbench With Quality Checks',
      bestFor: 'Checking, translating and burning in subtitles',
      why: '**Transub is a Windows subtitle workbench: it transcribes, translates, checks and burns in subtitles.** Its [README](https://github.com/dlsandy/Transub), which is written mainly in Chinese, lists Windows 10 and 11 (x64) with an installer or zip from GitHub Releases, batch recognition, bilingual translation tracks, quality checks for reading speed, fluency and overlaps, an SRT, VTT and LRC editor with a waveform, and burn-in or soft-subtitle muxing. It names an MIT core and says recognition and translation can run on a local graphics card, with NVIDIA CUDA speeding them up and CPU working more slowly.',
      skip: 'Skip it if you want a dubbed voice, because the README does not mention dubbing, or every feature for free: the README describes a free MIT core next to a proprietary Pro tier whose activation needs a periodic online check, and its comparison table gives the free edition two burn-in styles and keeps more styles, document ASS export and hardware encoding for Pro. It also lists external translation through Transub Station or an OpenAI-compatible API key in the free edition, and the [3.3.8 release notes](https://github.com/dlsandy/Transub/releases) say DeepL translation sends the subtitle text to DeepL’s cloud, so check the translation method before you assume everything stays on your PC. The README also says some third-party model weights can carry non-commercial terms.',
    },
    {
      slug: 'sablate',
      role: 'Subtitle App With Styled Captions and a Free Tier',
      bestFor: 'Styled burned-in captions',
      why: '**Sablate is a desktop app that transcribes a video, translates it and burns styled captions into it.** [The maker’s site](https://sablate.com) lists Windows 10 or later (64-bit), Whisper transcription on your computer with acceleration on NVIDIA graphics cards, and offline translation with Argos. It lists SRT, VTT and TXT export and a burned-in MP4 in the free tier, where the MP4 carries a small corner mark, and in the paid Pro tier ASS export, an MKV file with one subtitle track per language and cloud transcription and translation on your own API key (the site names DeepL, OpenAI and Claude).',
      skip: 'Skip it if you want unlimited free use or a dubbed voice: the site describes a free tier limited to videos up to 10 minutes and 3 transcription jobs a month, with a small mark on burned-in video, and lists dubbing, text to speech and voice cloning among the things Sablate does not do.',
    },
    {
      slug: 'pyvideotrans',
      role: 'Ready-to-Run Windows Package for Translating and Dubbing',
      bestFor: 'Translate and dub a whole video',
      why: '**pyVideoTrans translates a video into another language in one pipeline: speech recognition, subtitle translation, speech synthesis and video synthesis.** Its [README](https://github.com/jianchang512/pyvideotrans) offers a pre-packaged .exe for Windows 10 and 11 with no Python setup: you extract it to a path without Chinese characters or spaces and start sp.exe. It describes speaker labels, multi-voice dubbing, voice cloning and a pause for manual proofreading at each stage, lists local engines such as Faster-Whisper, Ollama and GPT-SoVITS, and names a GPL-3.0 licence for the project code.',
      skip: 'Skip it if you want every step to stay on your PC without checking settings, or if you have an Intel card and want acceleration: the README lists online engines next to local ones, describes CUDA 12.8 and cuDNN 9.11 for NVIDIA cards and links a [manual Whisper.NET (Vulkan) guide](https://github.com/jianchang512/pyvideotrans/blob/main/docs/whisper_net_setup.md) for AMD cards that its author says was tested on one Windows 11 setup; it does not mention Intel graphics. The licence covers the project code, not the models or online services it connects to.',
    },
    {
      slug: 'smartsub',
      role: 'Subtitles, Translation and Dubbing With CUDA or Vulkan',
      bestFor: 'NVIDIA, AMD or Intel graphics',
      why: '**SmartSub is an open-source desktop app that generates, translates, dubs and burns subtitles for a video.** Its [README](https://github.com/buxuku/SmartSub) lists Windows x64 packages for NVIDIA cards (CUDA) and for AMD and Intel graphics (Vulkan), which the app downloads, names an MIT licence, lists local engines such as whisper.cpp and faster-whisper for transcription and local voices such as Kokoro, and describes text-to-speech dubbing with voice cloning.',
      skip: 'Skip it if you want every step to stay on your PC without checking settings: the README also lists cloud transcription providers and paid translation and voice services as options, and says audio goes to the endpoint you configure. Its README lists the local voices (Kokoro, VITS, ZipVoice) for Chinese and English only, so dubbing into other languages needs an online voice service.',
    },
    {
      slug: 'pandrator',
      role: 'Dubbing From Subtitle Files With Local Voices',
      bestFor: 'Voiceovers with cloned voices',
      why: '**Pandrator is an app that turns subtitles and scripts into speech and can export a dubbed video.** Its [README](https://github.com/lukaszliniewicz/Pandrator) names an MIT licence, lists Windows 10 and 11 (x86-64) with a Pandrator Manager .exe and no Docker, WSL or separate Python install, imports SRT, WebVTT, ASS and SSA files, transcribes audio or video, lets you correct, translate, split and retime cues, and exports a video with selectable audio and subtitle tracks, including burned-in subtitles. It lists local speech engines such as Kokoro and XTTS v2, voice cloning from a reference sample in several engines, and CPU, Vulkan and CUDA builds.',
      skip: 'Skip it if you want a short setup: the README lists many engines to choose among, and says some models, XTTS v2 and Breeze among them, are limited to non-commercial use. It also says the Windows launcher is unsigned, so Windows may show an unknown-publisher warning, and that cloud engines you select receive the inputs you send.',
    },
    {
      slug: 'opensubs',
      role: 'Subtitles in a Browser Tab or From the Microsoft Store',
      bestFor: 'Nothing to install, free burn-in',
      why: '**OpenSubs makes subtitles in a browser tab or in a desktop app.** [The maker’s site](https://opensubs.app) says Whisper runs in the tab in Chrome, Edge, Safari or Firefox, lists Windows desktop builds from the Microsoft Store and from GitHub (the GitHub builds are unsigned), an installer that includes ffmpeg, SRT, VTT, ASS and TXT export, an MP4 with the subtitles burned in (a free sign-in is needed for burn-in) and an AGPL-3.0-or-later licence.',
      skip: 'Skip it if you want a dubbed track or free translation in every browser: the site says Chrome’s built-in translator needs desktop Chrome 138 or later and the cloud option is paid.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Windows Version, Graphics Card, Install Route and the Result You Need',
    items: [
      '**Check your Windows version and graphics card first.** The makers state their own limits: Subtitle Edit lists Windows 10 version 22H2 or newer, pyVideoTrans names CUDA 12.8 and cuDNN 9.11 for NVIDIA acceleration and links a Whisper.NET guide for AMD, SmartSub offers CUDA and Vulkan packages, Transub says an NVIDIA card speeds it up and a CPU still works, and Pandrator offers CPU, Vulkan and CUDA builds.',
      '**Choose an install route you are comfortable with.** The picks use an installer, a zip you extract, a manager .exe, the Microsoft Store or a browser tab, and some builds are not signed, so Windows SmartScreen may ask you to confirm the first launch.',
      '**Decide on the output first.** A subtitle file (SRT, VTT, ASS), captions burned into a new MP4 and a dubbed audio track are different results; check which one the app makes and which formats your video editor imports.',
      '**Check where each step runs.** Subtitling and dubbing chain recognition, translation and voice synthesis, and each step can run on your PC or at an online service; the Runs column shows Local or Hybrid.',
      '**Compare the price model.** The Price column shows free, freemium or paid; Sablate and Transub are freemium, with a free tier or a free core next to a paid Pro tier, and online engines you connect can have their own prices.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Subtitle and Dubbing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged subtitles and dubbing and whose record lists Windows under platforms, plus Buzz, which is filed under speech to text but exports subtitle files. It leaves out apps whose main job is different, such as live subtitles, short-video clip makers, video editors and a video downloader. OpenCreator, one of the rows, uses an online model service you connect or its own paid credits for its translation and dubbing steps, so check what is sent to that service; its README says projects and media outputs stay local by default. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website or README, linked in the picks, including the Windows and graphics-card limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, dubbing quality or speed.',
      'An app is only listed with its own PromptQuorum review, and the speech and subtitle features built into Windows are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Downloading a CUDA package without an NVIDIA card.** [pyVideoTrans’s README](https://github.com/jianchang512/pyvideotrans) describes CUDA 12.8 and cuDNN 9.11 for NVIDIA cards and links a manual Whisper.NET guide for AMD cards, and [SmartSub’s README](https://github.com/buxuku/SmartSub) lists separate Vulkan packages for AMD and Intel graphics, so check your card in the Performance tab of Task Manager before you download.',
      '**Mixing up burned-in and separate subtitles.** Captions burned into the picture cannot be switched off or fixed later, while a separate SRT or VTT file can be edited in {app:subtitle-edit}; {app:opensubs} and {app:sablate} describe both options.',
      '**Assuming a local app keeps every step local.** [VideoLingo’s README](https://github.com/Huanshere/VideoLingo) says you configure an LLM API URL, key and model, pyVideoTrans lists online engines next to local ones, and SmartSub lists cloud providers as options. Check the Runs column and each step’s engine setting.',
      '**Opening an unsigned installer without reading the prompt.** [Captionshaper’s README](https://github.com/hollowbit-dev/captionshaper) mentions the SmartScreen prompt and [Pandrator’s README](https://github.com/lukaszliniewicz/Pandrator) says its Windows launcher is unsigned, so download only from the maker’s own page and read what Windows says before you confirm.',
      '**Publishing machine output unchecked.** Speech recognition and translation both make mistakes, so read the subtitles against the audio, for example in {app:subtitle-edit}, before you publish.',
      '**Dubbing with a voice you have no right to use.** {app:pyvideotrans}, {app:smartsub}, {app:pandrator} and {app:mimvox} describe voice cloning, and Mimvox’s README says to clone only your own voice or one whose owner has agreed. Copyright and local law also decide what you may publish; this page is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best subtitle app for Windows?', a: 'It depends on your Windows version, your graphics card and the result you need. Captionshaper is a free subtitle app with a Windows installer, Subtitle Edit corrects subtitle files, Transub adds quality checks, and pyVideoTrans, SmartSub and Pandrator add dubbing. The picks above give the reason for each.' },
      { q: 'Which of these subtitle apps use an NVIDIA graphics card?', a: 'According to the makers, pyVideoTrans names CUDA 12.8 and cuDNN 9.11 for NVIDIA acceleration and a manual Whisper.NET guide for AMD, Transub says NVIDIA CUDA speeds up recognition and translation, SmartSub offers CUDA packages for NVIDIA and Vulkan packages for AMD and Intel, Sablate lists acceleration on NVIDIA cards, and Pandrator offers CPU, Vulkan and CUDA builds. Captionshaper’s site says it runs on the processor on Windows, about one to two times real time on a recent PC, and uses the GPU only on Apple silicon Macs.' },
      { q: 'Can a Windows app dub a video into another language?', a: 'Several describe it. pyVideoTrans’s README lists speech recognition, subtitle translation, speech synthesis and video synthesis with multi-voice dubbing and voice cloning, SmartSub’s README lists text-to-speech dubbing with voice cloning, with local voices for Chinese and English only, and Pandrator’s README says it exports a dubbed video with selectable audio and subtitle tracks. PromptQuorum did not test how any dubbed voice sounds.' },
      { q: 'Which of these Windows apps are free?', a: 'Captionshaper, Subtitle Edit, pyVideoTrans, SmartSub, Pandrator and OpenSubs are listed as free. Sablate and Transub are freemium: Sablate’s site describes a free tier with limits and a Pro tier, and Transub’s README describes a free MIT core next to a proprietary Pro tier. Online engines you connect can have their own prices.' },
      { q: 'Why does Windows warn me when I open some of these apps?', a: 'Some builds are not signed. The [Captionshaper README](https://github.com/hollowbit-dev/captionshaper) says that if SmartScreen appears you choose More info and then Run anyway, the [Pandrator README](https://github.com/lukaszliniewicz/Pandrator) says its Windows launcher is unsigned, and [MediaChef’s site](https://mediachef.app) says its builds are not yet signed by Apple or Microsoft. Download only from the maker’s own page and read the prompt before you confirm.' },
      { q: 'Are these subtitle apps in the Microsoft Store?', a: 'The maker pages read for this list mention a Microsoft Store listing only for OpenSubs. The others describe an installer, a zip you extract, a manager .exe or a batch file. Store listings change, so open the maker’s page linked in each pick for the current way to install.' },
      { q: 'Do I need permission to dub or subtitle someone else’s video?', a: 'It depends on whose video and voice it is and which country’s law applies. Dubbing uses synthetic voices and other people’s recordings, so get consent from the people whose voices you copy and check copyright and local rules before you publish. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website or README, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image, video and vision tools side by side.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the parent list with picks for every device.',
      '[Best Local Subtitle and Dubbing Apps for Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac) and [Best Open-Source Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps-open-source): the sibling lists for another computer and for licence-first readers.',
      '[Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows) and [Best Offline Translation Apps for Windows](/power-local-llm/best-offline-translation-apps-for-windows): the neighbour lists for plain transcripts and for translating text.',
      '[Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps) and [Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps): the neighbour lists for cutting video and for the voices used in dubbing.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Subtitles', 'Dubbing', 'Windows'],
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
  slug: 'best-local-subtitle-dubbing-apps-for-windows',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-subtitle-dubbing-apps',
  roundup: {
    cats: ['subtitles-dubbing'],
    plat: 'win',
    include: ['buzz-captions'],
    exclude: ['short-video-factory', 'autoclip', 'cutawan', 'moneyprinterturbo', 'openchatcut', 'baocut', 'audioscript', 'tomoru', 'sokuji', 'rescript', 'vidbee'],
  },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
