import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-subtitle-dubbing-apps-open-source/de'
import { copy as fr } from './best-local-subtitle-dubbing-apps-open-source/fr'
import { copy as ja } from './best-local-subtitle-dubbing-apps-open-source/ja'
import { copy as zh } from './best-local-subtitle-dubbing-apps-open-source/zh'
import { copy as es } from './best-local-subtitle-dubbing-apps-open-source/es'
import { copy as pt } from './best-local-subtitle-dubbing-apps-open-source/pt'
import { copy as ar } from './best-local-subtitle-dubbing-apps-open-source/ar'
import { copy as ko } from './best-local-subtitle-dubbing-apps-open-source/ko'

// Sub-list of best-local-subtitle-dubbing-apps (wave 2): "which open-source subtitle or dubbing app should I pick?"
// Picks are grouped by licence family: permissive (MIT, Apache-2.0), GPL-3.0, AGPL-3.0 and weak copyleft (MPL-2.0). Each pick's licence was read on the maker's repository licence file on 2026-12-26; the AGPL "or later" wording comes from the maker's site.
// Open source here = free + a plain standard licence label (the roundup filter). OpenCreator (Apache-2.0, freemium credits for official model services) and Buzz (MIT, tagged speech-to-text only) are added with roundup.include.
// Live-subtitle apps, short-video clip makers and the other off-topic apps are left out of the table with roundup.exclude. Sablate, Transub, Mimvox and Rescript are not plain open source and are named only as "not counted". No frozen title-test app is a pick.
export const en: ListCopy = {
  title: 'Best Open-Source Subtitle and Dubbing Apps: 8 Picks by Licence',
  seoTitle: 'Best Open-Source Subtitle and Dubbing Apps: 8 Picks',
  metaDescription: 'Eight subtitle and dubbing apps with an open-source licence: SmartSub, Subtitle Edit, Pandrator, pyVideoTrans and more, grouped by MIT, GPL, AGPL and MPL.',
  twitterDescription: 'Which open-source app should you pick to subtitle or dub a video? Eight apps by licence family and job, with licences read from the makers’ repositories and facts from the app records.',
  intro: 'Eight apps cover the open-source ways to subtitle or dub a video: {app:smartsub}, {app:subtitle-edit}, {app:pandrator}, {app:videolingo}, {app:pyvideotrans}, {app:captionshaper}, {app:opensubs} and {app:tero-subtitler}. Open source here means the maker’s repository carries a standard licence file; the licence covers the app’s code, not the speech models, voices or online services it uses. The picks run from permissive licences (MIT, Apache-2.0) to copyleft ones (GPL-3.0, AGPL-3.0, MPL-2.0); for every device and every licence see the [subtitle and dubbing list](/power-local-llm/best-local-subtitle-dubbing-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} open-source apps that fit.',
  audience: 'People who want to subtitle a video or dub it into another language with an app whose source code is published under an open-source licence',
  readTime: '8 min read',
  primaryTerm: 'open-source subtitle and dubbing apps',
  targetKeywords: ['open source subtitle generator', 'open source video dubbing', 'free open source subtitle editor', 'open source whisper subtitle app', 'open source ai dubbing tool', 'open source video translator', 'open source subtitle app for video', 'foss subtitle and dubbing tools'],
  leadAnswerBlock: '**For open-source subtitles and dubbing, start with SmartSub (MIT) to subtitle, translate and dub in one app, or Subtitle Edit (MIT) to fix subtitle files. For copyleft, pick pyVideoTrans or Captionshaper (GPL-3.0), OpenSubs (AGPL-3.0) or Tero Subtitler (MPL-2.0).** All devices: [subtitle and dubbing list](/power-local-llm/best-local-subtitle-dubbing-apps).',
  quickAnswer: {
    question: 'Which subtitle and dubbing apps are open source?',
    answer: 'The ones whose maker publishes the code under a standard licence: SmartSub, Subtitle Edit and Pandrator use MIT, VideoLingo uses Apache-2.0, pyVideoTrans and Captionshaper use GPL-3.0, OpenSubs uses AGPL-3.0 and Tero Subtitler uses MPL-2.0.',
    bullets: [
      'Permissive licences (MIT, Apache-2.0): SmartSub, Subtitle Edit, Pandrator and VideoLingo.',
      'Copyleft licences: pyVideoTrans and Captionshaper (GPL-3.0), OpenSubs (AGPL-3.0) and Tero Subtitler (MPL-2.0).',
      'Translate and dub a video: SmartSub, pyVideoTrans, VideoLingo or Pandrator.',
      'Correct or convert a subtitle file: Subtitle Edit or Tero Subtitler. Free captions burned into a video: Captionshaper or OpenSubs.',
      'The licence covers the app’s code; speech models, voices and online services have their own terms.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight subtitle and dubbing apps with a standard open-source licence, grouped by licence family and read against each maker’s repository licence file, with price, platforms and last update from each app’s directory record.',
    plain: 'Open source means the maker publishes the source code under a licence anyone can read. Permissive licences (MIT, Apache-2.0) set few conditions on reuse, while copyleft licences (GPL, AGPL, MPL) add conditions when you share changed versions of the code. The licence covers the app, not the models or online services it connects to; this is general information, not legal advice.',
    items: [
      'MIT and Apache-2.0: {app:smartsub} for subtitles, translation and dubbing in one app, {app:subtitle-edit} for correcting files, {app:pandrator} for dubbing from subtitle files and {app:videolingo} for translation through an LLM API you set up.',
      'GPL-3.0: {app:pyvideotrans} translates and dubs a whole video, {app:captionshaper} makes free subtitles with captions burned in.',
      'AGPL-3.0: {app:opensubs} works in a browser tab or a desktop app. MPL-2.0: {app:tero-subtitler} is a subtitle editor with optional Whisper engines.',
      'Freemium, source-available and proprietary apps are not counted as open source here, even when they are free to download.',
      'Plain transcripts and text translation are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Pick by Licence Family First, Then by the Job You Need Done',
    text: '**Decide which licence conditions you can work with, then choose by the job: a subtitle file, burned-in captions or a dubbed voice.** The picks below run from permissive to copyleft licences. A free download is not the same as open source, so the licence of each of the eight picks was read on the maker’s repository; the [subtitle and dubbing list for every device](/power-local-llm/best-local-subtitle-dubbing-apps) also covers apps without an open-source licence.',
    items: [
      '**MIT, permissive:** {app:smartsub} for the full subtitle, translate and dub pipeline, {app:subtitle-edit} for correcting and converting subtitle files and {app:pandrator} for dubbing from subtitle files. {app:autosubs} and {app:buzz-captions} also carry an MIT licence file; AutoSubs works inside DaVinci Resolve and Premiere Pro, and Buzz exports transcripts as subtitle files.',
      '**Apache-2.0, permissive:** {app:videolingo}, whose README says you configure an LLM API before it runs. {app:opencreator} is a desktop studio whose site names Apache-2.0 and a free app with paid credits for its official model services.',
      '**GPL-3.0, copyleft:** {app:pyvideotrans} to translate and dub a whole video and {app:captionshaper} for free subtitles with captions burned in. {app:mediachef}, whose site says GPL-3.0, makes transcripts and subtitle files with whisper.cpp.',
      '**AGPL-3.0:** {app:opensubs} in a browser tab or desktop app. {app:audiosmith} also carries an AGPL-3.0 licence file; it is a Mac-only voice studio that dubs with cloned voices, and its README says a recorded consent statement marks a cloned voice as your own.',
      '**MPL-2.0, weak copyleft:** {app:tero-subtitler}, a subtitle editor whose README lists whisper.cpp or Faster-Whisper for transcription, Google Translate for automatic translation and ElevenLabs for voices; its handbook adds OpenAI and local Ollama or OpenAI-compatible servers as translation engines.',
      '**Not counted as open source here:** {app:sablate} (the record lists a proprietary licence), {app:transub} (MIT core next to a proprietary Pro tier), {app:mimvox} (PolyForm Noncommercial), {app:rescript} (source-available) and {app:voicestudio} (freemium: a free AGPL-3.0 app next to a separate closed-source Pro build). {app:sablate}, {app:mimvox} and {app:voicestudio} appear in the [Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows) and [Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac) lists, {app:transub} (Windows only) in the Windows list; {app:rescript} is in neither table.',
      '**Another computer or a different job:** the [subtitle and dubbing list for every device](/power-local-llm/best-local-subtitle-dubbing-apps), the [offline speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps) and the [open-source translation list](/power-local-llm/best-offline-translation-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'smartsub',
      role: 'MIT-Licensed App for Subtitles, Translation and Dubbing',
      bestFor: 'All steps in one MIT app',
      why: '**SmartSub is a desktop app that generates, translates, dubs and burns subtitles for a video, and its repository licence file is the MIT License.** Its [README](https://github.com/buxuku/SmartSub) lists Windows x64 packages for NVIDIA cards (CUDA) and for AMD and Intel graphics (Vulkan), which the app downloads, and a Homebrew cask for macOS with Core ML and Metal on Apple silicon and CPU only on Intel. It lists local engines such as whisper.cpp and faster-whisper for transcription, local voices such as Kokoro, and text-to-speech dubbing with voice cloning. [The licence file](https://github.com/buxuku/SmartSub/blob/main/LICENSE) covers the app’s code.',
      skip: 'Skip it if you want every step to stay on your PC without checking settings: the README also lists cloud transcription providers and paid translation and voice services as options, and says audio goes to the endpoint you configure. Its README lists the local voices (Kokoro, VITS, ZipVoice) for Chinese and English only, so dubbing into other languages needs an online voice service.',
    },
    {
      slug: 'subtitle-edit',
      role: 'MIT-Licensed Editor for Correcting and Converting Subtitle Files',
      bestFor: 'Correcting and converting subtitle files',
      why: '**Subtitle Edit is a free subtitle editor for correcting, timing and converting subtitle files, and its repository licence file is the MIT License.** Its [README](https://github.com/SubtitleEdit/subtitleedit) lists Windows 10 version 22H2 or newer, fully updated, and a Mac app that needs macOS 13 or later on Apple silicon and macOS 12 or later on Intel, whose standalone DMG it says has been signed and notarized by Apple since version 5.2.0. The [speech-to-text documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/speech-to-text.md) lists Whisper engines that run on your computer, including Whisper CPP and Purfview’s Faster Whisper XXL, with models downloaded on first use, next to online services. [The licence file](https://github.com/SubtitleEdit/subtitleedit/blob/main/LICENSE) is the MIT text.',
      skip: 'Skip it if you want a one-click dubbing workflow: it is built around subtitle files, and its [text-to-speech documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/text-to-speech.md) describes dubbing as a separate Text to speech step on the finished subtitles. The speech-to-text documentation also lists online services next to the local engines, so check which engine you select.',
    },
    {
      slug: 'pandrator',
      role: 'MIT-Licensed Dubbing From Subtitle Files With Local Voices',
      bestFor: 'Voiceovers with cloned voices',
      why: '**Pandrator is an app that turns subtitles and scripts into speech and can export a dubbed video, and its repository licence file is the MIT License.** Its [README](https://github.com/lukaszliniewicz/Pandrator) lists Windows 10 and 11 and Linux (x86-64), with a Pandrator Manager .exe on Windows and no Docker, WSL or separate Python install, imports SRT, WebVTT, ASS and SSA files, transcribes audio or video, lets you correct, translate, split and retime cues, and exports a video with selectable audio and subtitle tracks, including burned-in subtitles. It lists local speech engines such as Kokoro and XTTS v2, voice cloning from a reference sample in several engines, and CPU, Vulkan and CUDA builds. [The licence file](https://github.com/lukaszliniewicz/Pandrator/blob/main/LICENSE) covers the app.',
      skip: 'Skip it if you want a short setup or one licence for everything: the README lists many engines to choose among, and says some models, XTTS v2 and Breeze among them, are limited to non-commercial use, which the app’s MIT licence does not change. It also says the Windows launcher is unsigned, so Windows may show an unknown-publisher warning, and that cloud engines you select receive the inputs you send.',
    },
    {
      slug: 'videolingo',
      role: 'Apache-2.0 Video Translation With Bilingual Subtitles and Optional Dubbing',
      bestFor: 'Translation through an LLM API you choose',
      why: '**VideoLingo is a Streamlit app that combines speech recognition, subtitle translation, subtitle segmentation and dubbing, and its repository carries the Apache License 2.0.** Its [README](https://github.com/Huanshere/VideoLingo) lists a one-click OneKeyStart.bat for Windows and a source install with uv run start.py on Windows, macOS and Linux, with Apple silicon using MLX and Intel Macs CPU recognition. It names local Qwen3-ASR as the default speech recognition and says you enter an OpenAI-compatible LLM API URL, key and model in the sidebar. [The licence file](https://github.com/Huanshere/VideoLingo/blob/main/LICENSE) is the Apache 2.0 text.',
      skip: 'Skip it if you want every step to stay on your PC: translation goes through the LLM API you configure, the optional cloud recognition options send audio to the provider you select, and the README does not say which of its text-to-speech options run locally.',
    },
    {
      slug: 'pyvideotrans',
      role: 'GPL-3.0 Pipeline That Translates and Dubs a Whole Video',
      bestFor: 'Translate and dub a whole video',
      why: '**pyVideoTrans translates a video into another language in one pipeline: speech recognition, subtitle translation, speech synthesis and video synthesis, and its repository licence file is the GNU General Public License version 3.** Its [README](https://github.com/jianchang512/pyvideotrans) offers a pre-packaged .exe for Windows 10 and 11 with no Python setup and describes a source install for Mac. It describes speaker labels, multi-voice dubbing, voice cloning and a pause for manual proofreading at each stage, and lists local engines such as Faster-Whisper, Ollama and GPT-SoVITS. [The licence file](https://github.com/jianchang512/pyvideotrans/blob/main/LICENSE) is the GPL-3.0 text.',
      skip: 'Skip it if you want every step to stay on your PC without checking settings, or if you have an Intel card and want acceleration: the README lists online engines next to local ones, describes CUDA 12.8 and cuDNN 9.11 for NVIDIA cards and links a [manual Whisper.NET (Vulkan) guide](https://github.com/jianchang512/pyvideotrans/blob/main/docs/whisper_net_setup.md) for AMD cards that its author says was tested on one Windows 11 setup; it does not mention Intel graphics. The licence covers the project code, not the models or online services it connects to.',
    },
    {
      slug: 'captionshaper',
      role: 'GPL-3.0 Subtitle App With Burned-In Captions',
      bestFor: 'Free subtitles, burned-in captions',
      why: '**Captionshaper is a free subtitle app: you add a video, edit the words it finds, pick a caption style and export, and its repository licence file is the GNU General Public License version 3.** [The maker’s site](https://hollowbit.dev/captionshaper) lists a Windows 10 or 11 (64-bit) installer and a Mac build for Apple silicon, SRT, VTT, ASS or plain text export or an MP4 with the captions burned in, and says the app works without the internet after a one-time speech-model download. [The licence file](https://github.com/hollowbit-dev/captionshaper/blob/main/LICENSE) is the GPL-3.0 text.',
      skip: 'Skip it if you want a dubbed voice track, since the pages describe captions only, or if you have an Intel Mac, because the site says the Mac build needs Apple silicon. The [README](https://github.com/hollowbit-dev/captionshaper) says the app is not signed yet, so your system may ask you to confirm the first launch.',
    },
    {
      slug: 'opensubs',
      role: 'AGPL-3.0 Subtitles in a Browser Tab or a Desktop App',
      bestFor: 'Nothing to install, free burn-in',
      why: '**OpenSubs makes subtitles in a browser tab or in a desktop app, and its site names the AGPL-3.0-or-later licence.** [The maker’s site](https://opensubs.app) says Whisper runs in the tab in Chrome, Edge, Safari or Firefox, lists desktop builds for Windows (Microsoft Store and GitHub, the GitHub builds being unsigned) and macOS, an installer that includes ffmpeg, SRT, VTT, ASS and TXT export, and an MP4 with the subtitles burned in (a free sign-in is needed for burn-in). [The licence file](https://github.com/open-subs/opensubs/blob/main/LICENSE) in the repository is the GNU Affero General Public License version 3.',
      skip: 'Skip it if you want a dubbed track, free translation in every browser or the source of every part: the site says Chrome’s built-in translator needs desktop Chrome 138 or later and the cloud option is paid, and the [README](https://github.com/open-subs/opensubs) says its vendored accounts and credits packages are provided in compiled form with their source not published, under their own MIT OR Apache-2.0 licence, while everything else in the repository is AGPL-3.0-or-later.',
    },
    {
      slug: 'tero-subtitler',
      role: 'MPL-2.0 Subtitle Editor With Optional Whisper Engines',
      bestFor: 'Editing with optional Whisper engines',
      why: '**Tero Subtitler is a free subtitle editor for Windows, macOS and Linux, and its repository licence file is the Mozilla Public License 2.0.** Its [README](https://github.com/URUWorks/TeroSubtitler) lists a Windows installer or portable version plus macOS and Linux builds, support for more than 45 subtitle formats, whisper.cpp or Faster-Whisper for automatic transcription of audio to subtitles, Google Translate for automatic translation and ElevenLabs for text to speech and video dubbing. [The licence file](https://github.com/URUWorks/TeroSubtitler/blob/master/LICENSE) is the MPL-2.0 text.',
      skip: 'Skip it if you want every step to stay on your PC: Google Translate and ElevenLabs are online services, the handbook says dubbing needs your own ElevenLabs API key and counts against your ElevenLabs quota, and the Whisper engines are optional helper programs that its setup wizard offers to download, so check which engine you select for each step. The newest numbered release listed is 1.0.2.3 from September 2026, marked as a pre-release, and newer builds come only as nightlies.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Licence Family, Job, Install Route and Where Each Step Runs',
    items: [
      '**Read the licence file, not only the label.** The repository licence files name MIT (SmartSub, Subtitle Edit, Pandrator), Apache-2.0 (VideoLingo), GPL-3.0 (pyVideoTrans, Captionshaper), AGPL-3.0 (OpenSubs, whose site adds “or later”) and MPL-2.0 (Tero Subtitler); the Licence column shows what the directory record says.',
      '**Know what the licence covers.** It covers the app’s code. Speech models, voices and online services carry their own terms: Pandrator’s README names non-commercial models, and pyVideoTrans, SmartSub and Tero Subtitler list online engines next to local ones. Licences differ in what they ask when you share changed versions, so read the text of the one you plan to build on; this is general information, not legal advice.',
      '**Decide on the output first.** A subtitle file (SRT, VTT, ASS), captions burned into a new MP4 and a dubbed audio track are different results; check which one the app makes and which formats your video editor imports.',
      '**Choose an install route you can keep up.** The picks use an installer, a pre-packaged archive, a Homebrew cask, a source install with Python or a browser tab, and some builds are not signed, so your system may ask you to confirm the first launch.',
      '**Check where each step runs.** Subtitling and dubbing chain recognition, translation and voice synthesis, and each step can run on your PC or at an online service; the Runs column shows Local or Hybrid.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Subtitle and Dubbing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged subtitles and dubbing, is listed as free and carries a plain open-source licence label in its record, plus OpenCreator (Apache-2.0; its translation and dubbing steps use an online model service you connect or its own paid credits, and its README says projects and media outputs stay local by default) and Buzz (MIT, filed under speech to text but exporting subtitle files). Lingarr, a Docker server in the table, is described by its README as an application that automatically translates subtitle files; the README does not describe creating subtitles from audio or dubbing a video. It leaves out apps whose main job is different, such as live subtitles and short-video clip makers. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it should match the app’s review. A licence named here covers the app itself; the models and voices an app downloads or calls carry their own terms.',
      'The picks follow the licence file in each maker’s repository and the maker’s own README or website, linked in the picks. An app counts as open source here when that licence is a standard open-source licence; freemium, source-available and proprietary apps are left out. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, dubbing quality or speed.',
      'An app is only listed with its own PromptQuorum review, and command-line or Python wrappers that are not in the directory are not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a free download as open source.** A free app can still carry a proprietary or source-available licence, and some freemium apps keep only a core open; this page counts only apps whose repository licence file or maker site names a standard open-source licence, and the Licence column shows each directory record.',
      '**Assuming the licence covers the models and voices.** The licence covers the app’s code. [Pandrator’s README](https://github.com/lukaszliniewicz/Pandrator) says some models, XTTS v2 and Breeze among them, are limited to non-commercial use, and [pyVideoTrans’s README](https://github.com/jianchang512/pyvideotrans) lists online engines next to local ones, so read the terms of each engine and voice model you select.',
      '**Assuming a local app keeps every step local.** [VideoLingo’s README](https://github.com/Huanshere/VideoLingo) says you configure an LLM API URL, key and model, pyVideoTrans lists online engines next to local ones, and SmartSub lists cloud providers as options. Check the Runs column and each step’s engine setting.',
      '**Mixing up burned-in and separate subtitles.** Captions burned into the picture cannot be switched off or fixed later, while a separate SRT or VTT file can be edited in {app:subtitle-edit}; {app:opensubs} and {app:captionshaper} describe both options.',
      '**Publishing machine output unchecked.** Speech recognition and translation both make mistakes, so read the subtitles against the audio, for example in {app:subtitle-edit}, before you publish.',
      '**Dubbing with a voice you have no right to use.** {app:pyvideotrans}, {app:smartsub}, {app:pandrator} and {app:audiosmith} describe voice cloning, and AudioSmith’s README says a recorded consent statement marks a cloned voice as your own. Copyright and local law also decide what you may publish; this page is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'Which subtitle and dubbing apps are open source?', a: 'According to their repositories, SmartSub, Subtitle Edit and Pandrator use the MIT License, VideoLingo uses Apache-2.0, pyVideoTrans and Captionshaper use GPL-3.0, OpenSubs uses AGPL-3.0 (its site says “or later”) and Tero Subtitler uses MPL-2.0. The picks above give the reason for each.' },
      { q: 'What is the difference between MIT, GPL and AGPL for these apps?', a: 'In general terms, MIT and Apache-2.0 are permissive licences with few conditions on reuse. GPL-3.0 and AGPL-3.0 are copyleft licences that add conditions when you share changed versions, and the AGPL also covers changed versions offered over a network. MPL-2.0 applies its conditions file by file. Read the licence text before you build on an app; this is general information, not legal advice.' },
      { q: 'Can an open-source app dub a video into another language?', a: 'Several describe it. pyVideoTrans’s README lists speech recognition, subtitle translation, speech synthesis and video synthesis with multi-voice dubbing and voice cloning, SmartSub’s README lists text-to-speech dubbing with voice cloning, with local voices for Chinese and English only, Pandrator’s README says it exports a dubbed video with selectable audio and subtitle tracks, and VideoLingo’s README lists dubbing with several text-to-speech options. PromptQuorum did not test how any dubbed voice sounds.' },
      { q: 'Does open source mean the whole app runs offline?', a: 'No. A licence says how the code may be used, not where a step runs. VideoLingo’s README says you configure an LLM API, pyVideoTrans and SmartSub list online engines next to local ones, and Tero Subtitler’s README names Google Translate and ElevenLabs. The Runs column shows Local or Hybrid for each app.' },
      { q: 'Are all eight picks free?', a: 'All eight are listed as free in the directory. Free describes the price in the record, not the terms of every model: Pandrator’s README says some models are limited to non-commercial use, and online engines you connect can have their own prices.' },
      { q: 'Why does my system warn me when I open some of these apps?', a: 'Some builds are not signed. The [Captionshaper README](https://github.com/hollowbit-dev/captionshaper) says the app is not signed yet, the [Pandrator README](https://github.com/lukaszliniewicz/Pandrator) says its Windows launcher is unsigned, and [OpenSubs’s site](https://opensubs.app) says its GitHub builds are unsigned, while the Subtitle Edit README says its Mac app has been signed and notarized by Apple since version 5.2.0. Download only from the maker’s own page and read the prompt before you confirm.' },
      { q: 'Do I need permission to dub or subtitle someone else’s video?', a: 'It depends on whose video and voice it is and which country’s law applies. Dubbing uses synthetic voices and other people’s recordings, so get consent from the people whose voices you copy and check copyright and local rules before you publish. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s repository licence file, README or official website, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image, video and vision tools side by side.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the parent list with picks for every device and licence.',
      '[Best Local Subtitle and Dubbing Apps for Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac) and [Best Local Subtitle and Dubbing Apps for Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows): the sibling lists for a specific computer.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps) and [Best Open-Source Offline Translation Apps](/power-local-llm/best-offline-translation-apps-open-source): the neighbour lists for plain transcripts and for translating text.',
      '[Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps) and [Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps): the neighbour lists for cutting video and for the voices used in dubbing.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Open source', 'Subtitles', 'Dubbing'],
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
  slug: 'best-local-subtitle-dubbing-apps-open-source',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-subtitle-dubbing-apps',
  roundup: {
    cats: ['subtitles-dubbing'],
    openSource: true,
    include: ['opencreator', 'buzz-captions'],
    exclude: ['short-video-factory', 'autoclip', 'cutawan', 'moneyprinterturbo', 'audioscript', 'tomoru', 'sokuji'],
  },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
