import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-speech-to-text-apps-for-windows/de'
import { copy as fr } from './best-offline-speech-to-text-apps-for-windows/fr'
import { copy as ja } from './best-offline-speech-to-text-apps-for-windows/ja'
import { copy as zh } from './best-offline-speech-to-text-apps-for-windows/zh'
import { copy as es } from './best-offline-speech-to-text-apps-for-windows/es'
import { copy as pt } from './best-offline-speech-to-text-apps-for-windows/pt'
import { copy as ar } from './best-offline-speech-to-text-apps-for-windows/ar'
import { copy as ko } from './best-offline-speech-to-text-apps-for-windows/ko'

// Sub-list (wave 1): speech to text on a Windows PC. Question answered: "which app should I install on Windows to turn a recording,
// a file or live audio into text?" Dictation (typing by voice) and meeting notes have their own lists. The 8 picks are chosen for
// Windows: how each one installs, which graphics cards its maker names, what it outputs, and live captions of audio the PC plays.
// TranscribeIt pick added 2027-01-01 (softorbits.net product page, maker roundup and winget description read that day).
export const en: ListCopy = {
  title: 'Best Offline Speech-to-Text Apps for Windows: 14 Picks for Files and Live Captions',
  seoTitle: 'Best Offline Speech-to-Text Apps for Windows: 14 Picks',
  metaDescription: 'Fourteen offline speech-to-text apps for a Windows PC: Vibe, Buzz, Subtitle Edit, OpenASR, AudioScript, Whispy and more. Installers, GPUs, live captions.',
  twitterDescription: 'Which speech-to-text app should you install on Windows? Fourteen picks for files, subtitles and live captions, with price and licence from the app records.',
  intro: 'Fourteen apps cover the main ways to turn audio into text on a Windows PC: {app:braina}, {app:fully-local-transcribe}, {app:kea-voice}, {app:local-transcriber}, {app:huiyi}, {app:vibe-transcribe}, {app:transcribeit}, {app:buzz-captions}, {app:subtitle-edit}, {app:openasr}, {app:audioscript}, {app:whispy}, {app:whisper-cpp} and {app:faster-whisper}. This list tells you which one to install for files, subtitle files, live captions or your own scripts, and what each maker says about installing it and using your graphics card. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged speech-to-text that name Windows.',
  audience: 'People with a Windows PC who want to turn recordings, videos and live audio into text without uploading the audio to a transcription service',
  readTime: '7 min read',
  primaryTerm: 'offline speech to text windows',
  targetKeywords: ['offline speech to text windows', 'speech to text windows offline', 'transcribe audio offline windows', 'whisper app windows', 'local transcription software windows', 'free transcription software windows', 'live captions windows offline', 'subtitle generator windows offline'],
  leadAnswerBlock: '**For most Windows PCs, install Vibe: it is free, comes as a Windows setup file and transcribes audio and video files on your own computer. Pick Buzz or Subtitle Edit for subtitle files, AudioScript for live captions of what the PC plays, and Whisper.cpp or faster-whisper for code.**',
  quickAnswer: {
    question: 'What is the best offline speech-to-text app for Windows?',
    answer: 'It depends on the job. Vibe is the free all-round pick with a Windows setup file. Buzz and Subtitle Edit produce subtitle files, AudioScript shows live captions of audio the PC plays, OpenASR combines files, microphone and a caption overlay, and Whisper.cpp or faster-whisper serve scripts.',
    bullets: [
      'Free app with a Windows installer: Vibe (MIT licence, exports SRT, VTT, TXT and more).',
      'Subtitle files: Buzz (TXT, SRT, VTT) or Subtitle Edit (subtitle editor with Whisper engines).',
      'Live captions of a call or video the PC plays: AudioScript. Files plus a caption overlay: OpenASR.',
      'Code: Whisper.cpp (CPU, CUDA and Vulkan builds) or faster-whisper (Python, NVIDIA libraries).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Fourteen speech-to-text apps are picked for a Windows PC by how they install, which graphics cards their makers name and what they output, with price, platforms and licence read from each app’s directory record.',
    plain: 'Speech-to-text turns spoken audio into written text. “Local” means the app does the work on your own PC instead of sending the audio to a web service. Some apps also offer online engines, so check the Runs column.',
    items: [
      'Free all-round app with a Windows installer: {app:vibe-transcribe}.',
      'Subtitle files: {app:buzz-captions}, or {app:subtitle-edit} when you also want to edit them.',
      'Live captions of audio the PC plays: {app:audioscript}. Files, microphone and an overlay in one app: {app:openasr}.',
      'Paid tier with batch jobs: {app:whispy}. For your own code: {app:whisper-cpp} or {app:faster-whisper}.',
      'Folders of recordings with SRT files, three free a day: {app:transcribeit}.',
      'Typing by voice and meeting notes are different jobs and have their own lists.',
      'Files and live captions with speaker labels: {app:huiyi}.',
      'File transcription next to voice commands on Windows: {app:braina}.',
      'Recordings on Windows without an installer: {app:fully-local-transcribe}.',
      'Japanese minutes checked against the audio: {app:kea-voice} (Mac and Windows).',
      'Free, open-source transcripts with a term list: {app:local-transcriber}.',
    ],
  },
  which: {
    title: 'Which App for Which Situation on Windows',
    text: '**Pick by how the audio reaches the PC first, then by your graphics card.** [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps) covers all devices, and the same job has its own lists for [iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone) and [Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac).',
    items: [
      '**A free app with a Windows installer, whatever graphics card you have:** {app:vibe-transcribe}, whose README names Vulkan for NVIDIA, AMD and Intel cards.',
      '**Subtitle files from a video:** {app:buzz-captions} to generate TXT, SRT and VTT, {app:subtitle-edit} to pick a Whisper engine and edit the subtitles.',
      '**Live captions of a call, stream or video the PC is playing:** {app:audioscript}. **Captions of your own microphone:** {app:openasr}.',
      '**A folder of recordings or one app for files and live speech:** {app:openasr}. **A free core with paid batch jobs and speaker detection:** {app:whispy}.',
      '**An NVIDIA card and your own scripts:** {app:faster-whisper}. **A build with CPU, CUDA or Vulkan and a local server:** {app:whisper-cpp}.',
      '**A folder of interviews or lectures turned into text and SRT files, in a window:** {app:transcribeit}, free for three files a day.',
      '**A Windows on ARM PC:** read the download list first. Subtitle Edit lists an ARM64 zip, while Vibe, OpenASR, AudioScript and Whispy name x64.',
      '**Recordings with speaker names, in a window:** {app:huiyi}.',
      '**Audio files on a Windows PC that you also control by voice:** {app:braina}.',
      '**Windows PC where you cannot install software:** {app:fully-local-transcribe}, unzipped and started from a folder.',
      '**Meetings that need minutes in Japanese:** {app:kea-voice}, free for personal use up to 45 minutes per meeting.',
      '**Recordings full of names and specialist terms, free:** {app:local-transcriber}.',
    ],
  },
  picks: [
    {
      slug: 'vibe-transcribe',
      role: 'Free All-Round App With a Windows Installer',
      bestFor: 'Free Windows transcription',
      why: '**Vibe is a free desktop app that transcribes audio and video files on a Windows PC.** The [GitHub release page](https://github.com/thewh1teagle/vibe/releases/latest) lists a Windows x64 setup file, and the [README](https://github.com/thewh1teagle/vibe) describes GPU optimisation for NVIDIA, AMD and Intel cards through Vulkan, batch transcription of several files, a command-line interface and exports to SRT, VTT, TXT, DOCX, PDF and more.',
      skip: 'Skip it if you need live captions of sound the PC is playing or a full subtitle editor; AudioScript and Subtitle Edit cover those.',
    },
    {
      slug: 'buzz-captions',
      role: 'Subtitle Exports With Optional CUDA',
      bestFor: 'SRT and VTT files, NVIDIA cards',
      why: '**Buzz transcribes and translates audio on a Windows PC and exports TXT, SRT and VTT.** Its [README](https://github.com/chidiwilliams/buzz) points Windows users to an installer on SourceForge, says the app is unsigned so Windows shows a warning, and describes live transcription from the microphone, an optional CUDA acceleration install for NVIDIA cards and Vulkan acceleration for Whisper.cpp on most GPUs. The [preferences documentation](https://chidiwilliams.github.io/buzz/docs/preferences) also describes an OpenAI API setting, so check the engine choice if the audio must stay on your PC.',
      skip: 'Skip it if you want captions of sound that a call or stream plays: the README names microphone input for live use, and AudioScript captures system audio.',
    },
    {
      slug: 'subtitle-edit',
      role: 'Windows Subtitle Editor With a Choice of Whisper Engines',
      bestFor: 'Editing subtitles, picking an engine',
      why: '**Subtitle Edit is a free subtitle editor for Windows that can transcribe a video with a Whisper engine you choose.** The [speech-to-text documentation](https://niksedk.github.io/subtitleedit-avalonia/features/speech-to-text.html) lists Whisper.cpp for the processor, Whisper.cpp with cuBLAS and Purfview’s Faster Whisper XXL for NVIDIA cards, Whisper.cpp with Vulkan and more, and says engines and models download on first use. The [release page](https://github.com/SubtitleEdit/subtitleedit/releases/latest) lists a Windows x64 installer plus x64 and ARM64 zip files, and the [README](https://github.com/SubtitleEdit/subtitleedit) names Windows 10 version 22H2 or newer as the minimum.',
      skip: 'Skip it if you only want a plain text transcript, or if the audio must stay on your PC and you will not check each engine: the README also lists optional online services for translation, speech-to-text and OCR.',
    },
    {
      slug: 'openasr',
      role: 'Files, Microphone and a Caption Overlay in One App',
      bestFor: 'Folders of recordings, live captions',
      why: '**OpenASR transcribes files and microphone speech on a Windows PC and can show live captions in a floating overlay.** The [README](https://github.com/QuintinShaw/openasr) lists Windows (x64, Windows 10+) for the desktop app, the processor as the baseline with optional CUDA, Vulkan and ROCm/HIP GPU support, single files or whole folders as input, and plain text, SRT, VTT or JSON with word timestamps as output. The [maker’s site](https://openasr.org) describes the overlay and says transcription works without an internet connection once the models are installed.',
      skip: 'Skip it if you need the desktop app itself to be open source: the README calls the repository the Apache-2.0 open core behind the desktop app and gives no licence for the apps.',
    },
    {
      slug: 'audioscript',
      role: 'Live Subtitles for Audio the PC Plays',
      bestFor: 'Live captions of calls and videos',
      why: '**AudioScript shows live subtitles for the sound a Windows PC is playing, for a single app or for the microphone.** [The maker’s page](https://audioscript.looplooptech.com) lists Windows 10 or newer on x64 with NSIS and MSI installers, system-audio capture through WASAPI loopback without a virtual audio device, and Windows build 20348 or newer for per-app capture. It says recognition and translation run locally with models bundled in the installer, and that the Chinese and English models work out of the box while other languages are optional downloads.',
      skip: 'Skip it if you need SRT or VTT files from a finished recording or cannot allow an unsigned installer: the maker’s page describes Markdown export and warns that SmartScreen or Smart App Control may block the installer.',
    },
    {
      slug: 'whispy',
      role: 'Free Core With Paid Batch Jobs',
      bestFor: 'A simple app for files, paid batch mode',
      why: '**Whispy is a Windows x64 transcription app with a free core and a paid Pro plan.** [The maker’s download page](https://usewhispy.com/download) lists a Windows x64 .exe, says you sign in with a free Whispy account before downloading a speech model, and says transcription works without an internet connection afterwards. [The maker’s site](https://usewhispy.com) lists TXT, SRT, Word and PDF export in the free core, while batch processing, speaker detection and auto-export need the paid desktop Pro plan.',
      skip: 'Skip it if you do not want to sign in with an account, or if you need batch jobs and speaker detection without paying.',
    },
    {
      slug: 'whisper-cpp',
      role: 'Command-Line Engine With CPU, CUDA and Vulkan Builds',
      bestFor: 'Developers, local server',
      why: '**Whisper.cpp is a free MIT-licensed speech-recognition engine for developers, with CPU-only, NVIDIA CUDA and Vulkan builds.** The [README](https://github.com/ggml-org/whisper.cpp) lists Windows (MSVC and MinGW) as supported, gives CMake build commands, says the Vulkan build needs a graphics driver with Vulkan support, and describes a real-time microphone example and a server example with an OpenAI-like HTTP API. It also says whisper-cli currently runs only with 16-bit WAV files, so convert other formats first, for example with ffmpeg.',
      skip: 'Skip it if you do not want a terminal or a build step: Subtitle Edit lists Whisper.cpp as an engine and Buzz’s README mentions it as a backend, both with a window.',
    },
    {
      slug: 'faster-whisper',
      role: 'Python Library for NVIDIA Cards and Scripts',
      bestFor: 'Developers, NVIDIA GPUs',
      why: '**faster-whisper is a free MIT-licensed Python library that runs Whisper models through CTranslate2, for people who write their own scripts.** The [README](https://github.com/SYSTRAN/faster-whisper) says GPU use needs NVIDIA’s cuBLAS and cuDNN libraries for CUDA 12 and, because the pip route for those libraries is marked Linux only, points Windows users to Purfview’s whisper-standalone-win archive. It needs Python 3.9 or newer, shows an int8 example for the processor and says FFmpeg does not need to be installed separately.',
      skip: 'Skip it if you do not write Python, or if you have an AMD or Intel graphics card and want GPU acceleration: its README lists only NVIDIA libraries, while Vibe’s README names Vulkan for AMD and Intel.',
    },
    {
      slug: 'transcribeit',
      role: 'Batch Transcription With SRT Files on Windows',
      bestFor: 'Folders of recordings, SRT files',
      why: '**TranscribeIt turns a queue or a whole folder of audio and video files into text on a Windows PC.** [SoftOrbits](https://www.softorbits.net/audio-video-to-text-transcriber/) says it works offline with a local model, needs no GPU and exports .txt and timed .srt files; the maker’s [winget description](https://github.com/microsoft/winget-pkgs/pull/517048) names the Parakeet V3 model (about 400 MB, downloaded once), and the maker’s [software roundup](https://www.softorbits.net/how-to/best-audio-transcription-software.html) describes speaker labels and 25 languages.',
      skip: 'Skip it if you need live dictation, open source or unlimited free use: it transcribes recorded files, is closed source, and the maker’s free mode stops at three files a day. Check your language first: the product page names Japanese among the 25, but the roundup’s list of 25 does not include it.',
    },
    {
      slug: 'huiyi',
      role: 'Free File Import, Speaker Labels and Subtitle Export',
      bestFor: 'Files with speaker labels',
      why: '**HuiYi is a free, Apache-2.0 app that, according to its [README](https://github.com/LingyiChen-AI/huiyi), imports audio and video files and transcribes them on the device with SenseVoice or Whisper, and also captions meetings live.** It labels speakers and exports text, Word, Markdown and SRT or VTT subtitle files. The README lists Windows 10 or 11, a setup file and 1 to 8 processor threads for recognition, and names no graphics card.',
      skip: 'Skip it if you only need a plain transcript with the least setup; Vibe is the more direct choice. The maker says the Mac build is not notarised, and with a Soniox or cloud engine selected the audio is sent to that service.',
    },
    {
      slug: 'braina',
      role: 'File Transcription Inside a Windows Voice Assistant',
      bestFor: 'Audio files, plus voice control',
      why: '**Braina is a closed-source program that, according to [its site](https://www.brainasoft.com/braina/), transcribes audio and video files and also takes voice commands and dictation.** The maker says audio file transcription works offline and runs on the processor or the graphics card.',
      skip: 'Skip it if you want open source or free video transcription: the maker says video files need the paid Pro plan. Its terms allow non-commercial use only unless you buy a commercial licence. PromptQuorum could not confirm which of these features the Mac version includes.',
    },
    {
      slug: 'fully-local-transcribe',
      role: 'Unzip-and-Run File Transcription on Windows',
      bestFor: 'Windows files, no installer',
      why: '**Fully Local Transcribe is a Windows app that, according to [its site](https://fullylocaltranscribe.com), records or opens a file and transcribes it on the PC.** The maker describes a ZIP you unzip and start, Whisper large-v3-turbo with speaker separation, ten languages and export to TXT, Word, SRT, VTT and more, with summaries by a local Gemma model.',
      skip: 'Skip it if you use a Mac or Linux, or if your recordings switch between languages, because one language is detected per file. Read the licence terms first: the Japanese and English pages differ, and the Japanese pages limit free private use of speaker separation and AI summaries to two weeks. It is closed source.',
    },
    {
      slug: 'kea-voice',
      role: 'Japanese Minutes You Can Check Against the Audio',
      bestFor: 'Japanese minutes, Mac and Windows',
      why: '**Kea Voice is a Mac and Windows app that, according to [its product page](https://www.elysai.io/keavoice), records meetings or takes audio and video files and transcribes them on your computer.** No bot joins the call. It writes minutes in Japanese that you can check against the audio, and exports TXT, SRT and PDF.',
      skip: 'Skip it if you need minutes in another language, an Intel Mac or Linux app, or free business use. Personal use is free up to 45 minutes per meeting, companies need a licence after a 30-day trial, and the maker names 16 GB of memory for minutes. It is closed source.',
    },
    {
      slug: 'local-transcriber',
      role: 'Free Open-Source Transcripts With a Glossary for Names',
      bestFor: 'Free, with a name glossary',
      why: '**Local Transcriber is a free, AGPL-3.0 app that, according to [its maker](https://koiyal.com/tools/local-transcriber), transcribes and summarizes recordings on your computer.** It records in the app, uses faster-whisper, takes a glossary of names and terms and adds speaker labels, which the maker marks as experimental.',
      skip: 'Skip it if you want a signed Mac app or an Intel Mac build: the Mac download is unsigned and for Apple silicon. The maker calls the Linux build a test build, and says local-model summaries of very long recordings trim the middle, so read the transcript too.',
    },
  ],
  table: {
    title: 'Comparison of the 14 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with how the audio reaches the PC.** A file, a folder, the microphone and sound the PC is playing are different jobs; the lines above name the app for each.',
      '**Match the app to your graphics card.** Vibe’s README names Vulkan for NVIDIA, AMD and Intel, faster-whisper lists NVIDIA libraries, and OpenASR and Subtitle Edit list both processor and GPU options, so read the maker’s note before you install.',
      '**Look at how it installs.** A setup file, a zip, a build from source and a Python library are different amounts of work, and Buzz’s README says the app is unsigned while AudioScript’s page says its installer is, so Windows may show a warning.',
      '**Decide what you need back.** TXT, SRT, VTT, Markdown, word timestamps and speaker labels are not the same feature, so read each pick’s line.',
      '**Check the Runs column and the update date.** Hybrid apps can also use online services, and an app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Speech-to-Text Apps for Windows in the Directory',
    text: 'The table is long because the directory tags many apps speech-to-text. It lists every app with a PromptQuorum review whose record names Windows, including dictation, meeting-notes and video-translation apps whose main job is a different one, so use the Best for column to narrow it down. Platform and licence cells come from the directory records, not from PromptQuorum tests, and the table fills itself, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'The fourteen picks were chosen from the {N} apps in the table for Windows needs: how each one installs, which graphics cards its maker names and what it outputs. Each pick’s Windows details come from the maker’s README, release page or website, linked in its line. PromptQuorum did not run these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation app to transcribe a recording.** Dictation apps type what you say into another Windows app and are built around live speech, so use the [Windows dictation list](/power-local-llm/best-offline-dictation-apps-for-windows) for that job.',
      '**Reading “Windows” as “every Windows PC”.** Makers name x64 builds, Windows 10 or newer, or a build number such as 20348 for AudioScript’s per-app capture, and Subtitle Edit’s README names Windows 10 version 22H2 as its minimum.',
      '**Clicking through a Windows warning without checking.** Buzz’s README says the app is unsigned and AudioScript’s page says its installer is, so SmartScreen or another prompt may appear; download only from the maker’s own link and decide for yourself whether to continue.',
      '**Assuming “local” means no network use.** Check the Runs column and the engine setting: Buzz’s [preferences documentation](https://chidiwilliams.github.io/buzz/docs/preferences) describes an OpenAI API setting, and Subtitle Edit’s README lists optional online services.',
      '**Expecting GPU acceleration without the right drivers or libraries.** faster-whisper needs NVIDIA’s cuBLAS and cuDNN, the Vulkan build of Whisper.cpp needs a graphics driver with Vulkan support, and each maker’s note says what to install.',
      '**Transcribing other people without telling them.** Rules on recording calls and interviews differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline speech-to-text app for Windows?', a: 'For most people, Vibe: it is free, MIT-licensed and comes as a Windows x64 setup file. The right pick depends on the job: Buzz or Subtitle Edit for subtitle files, AudioScript for live captions of what the PC plays, Whisper.cpp or faster-whisper for scripts.' },
      { q: 'Which of these apps need an NVIDIA graphics card?', a: 'Only faster-whisper’s documented GPU route is NVIDIA-specific. OpenASR’s README names the processor as the baseline, Whisper.cpp’s README lists CPU-only inference, Vibe’s README names Vulkan for NVIDIA, AMD and Intel cards, and Subtitle Edit’s documentation lists processor engines. How fast each one runs on your PC was not measured for this list.' },
      { q: 'Which apps show live captions on Windows?', a: 'AudioScript captions system audio, one app’s audio or the microphone, according to its maker. OpenASR describes a live-caption overlay, and Buzz’s README describes live transcription from the microphone. The other picks work on files.' },
      { q: 'Which apps export subtitle files?', a: 'Buzz exports TXT, SRT and VTT. Vibe’s README lists SRT, VTT, TXT, HTML, PDF, JSON and DOCX, OpenASR’s README lists plain text, SRT, VTT and JSON, and Whispy’s site lists TXT, SRT, Word and PDF in its free core. Subtitle Edit is a subtitle editor, and AudioScript’s page describes Markdown export.' },
      { q: 'Which of these apps are free?', a: 'Vibe, Buzz, Subtitle Edit, OpenASR, AudioScript, Whisper.cpp and faster-whisper are listed as free. Whispy has a free core and a paid Pro plan, and its maker puts batch processing and speaker detection in Pro. Check each review for limits and optional paid parts. TranscribeIt is listed as freemium: three files a day are free, and a paid licence removes that cap. HuiYi is also listed as free.' },
      { q: 'What is the difference between speech to text and dictation on Windows?', a: 'Speech to text turns a recording or a live stream into a transcript, while dictation types what you say into the Windows app you are using. Many apps do both, but each is built mainly for one. The [Windows dictation list](/power-local-llm/best-offline-dictation-apps-for-windows) covers the second job.' },
      { q: 'Does local transcription send my audio anywhere?', a: 'It depends on the app and the engine setting: the Runs column shows Local or Hybrid, and Buzz and Subtitle Edit describe optional online engines. Whispy’s download page asks for a free-account sign-in before the model download, and AudioScript’s page says recognition runs locally with bundled models. Read the data section of an app’s review before you process sensitive recordings.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, release page or store listing, linked in its pick above and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the parent list for every device.',
      '[Best Offline Speech-to-Text Apps for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone): the same job on a phone.',
      '[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac): the same job on a Mac.',
      '[Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): typing by voice into other Windows apps, a different job.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the dictation list for every device.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): one pick per job for a Windows PC, speech to text included.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): for finished subtitles, translation and dubbed video.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): recorders that write meeting notes, a different job.',
      '[Whisper.cpp vs faster-whisper](/power-local-llm/local-whisper-stt-comparison): the developer comparison of the two engines picked here.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Speech-to-text', 'Transcription', 'Windows'],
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
  slug: 'best-offline-speech-to-text-apps-for-windows',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-speech-to-text-apps',
  roundup: { cats: ['speech-to-text'], plat: 'win', exclude: ['audiototext', 'speechbrain', 'funasr', 'voz', 'willow-inference-server', 'izwi', 'text-grab', 'voicebox', 'voicestudio', 'pandrator', 'exprism', 'ultrajournal', 'baocut', 'rescript', 'sokuji', 'vexa', 'diariz', 'shiyin', 'openscribe'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
