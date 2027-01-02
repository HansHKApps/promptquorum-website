import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-speech-to-text-apps/de'
import { copy as fr } from './best-offline-speech-to-text-apps/fr'
import { copy as ja } from './best-offline-speech-to-text-apps/ja'
import { copy as zh } from './best-offline-speech-to-text-apps/zh'
import { copy as es } from './best-offline-speech-to-text-apps/es'
import { copy as pt } from './best-offline-speech-to-text-apps/pt'
import { copy as ar } from './best-offline-speech-to-text-apps/ar'
import { copy as ko } from './best-offline-speech-to-text-apps/ko'

// List #2 (wave 1): speech to text. Question answered: "which app should I pick to turn a recording into text?"
// Dictation (typing by voice) and meeting notes get their own lists; this one is for audio and video files and live captions.
// TranscribeIt pick added 2027-01-01 (softorbits.net product page, maker roundup and winget description read that day).
export const en: ListCopy = {
  title: 'Best Offline Speech-to-Text Apps: 16 Picks for Audio and Video',
  seoTitle: 'Best Offline Speech-to-Text Apps for Audio and Video',
  metaDescription: 'Sixteen speech-to-text apps that transcribe audio and video on your own device: Vibe, Buzz, OpenASR, Aiko, WhisperX and more. Price, platforms, licence.',
  twitterDescription: 'Which speech-to-text app should you pick? Sixteen apps that transcribe on your own device, by platform and need, with price and licence from the app records.',
  intro: 'Sixteen apps cover most ways to turn a recording into text on your own device: {app:braina}, {app:fully-local-transcribe}, {app:kea-voice}, {app:local-transcriber}, {app:huiyi}, {app:ostt}, {app:vibe-transcribe}, {app:transcribeit}, {app:buzz-captions}, {app:openasr}, {app:aiko}, {app:private-transcriber}, {app:transcribe-offline}, {app:whisperx} and {app:whisper-cpp}. This list tells you which one to pick for your computer, your phone or your own code. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged speech-to-text. Also picked: {app:voxstudio}.',
  audience: 'People who want to turn interviews, lectures, calls and videos into text without uploading the audio to a transcription service',
  readTime: '7 min read',
  primaryTerm: 'offline speech-to-text apps',
  targetKeywords: ['offline speech to text', 'offline transcription app', 'local speech to text', 'transcribe audio offline', 'whisper app', 'speech to text app', 'open source speech to text'],
  leadAnswerBlock: '**For most people, install Vibe: it is free, runs on Windows, macOS and Linux, and transcribes audio and video files on your own computer. On an iPhone or iPad, pick Aiko (paid, one-time price) or Private Transcriber Offline (free); developers should look at WhisperX or Whisper.cpp.**',
  quickAnswer: {
    question: 'What is the best offline speech-to-text app?',
    answer: 'It depends on the device. Vibe is the free all-round pick for Windows, macOS and Linux. Aiko and Private Transcriber Offline cover iPhone and iPad. Buzz is the pick when you need subtitle files, WhisperX or Whisper.cpp when you want to call transcription from your own code.',
    bullets: [
      'Windows, macOS, Linux: Vibe (free, MIT licence).',
      'iPhone and iPad: Aiko (paid, one-time price) or Private Transcriber Offline (free).',
      'Subtitles from recordings: Buzz. Files, live captions and dictation in one app: OpenASR.',
      'Developers: WhisperX (word timestamps, speaker labels) or Whisper.cpp (local engine and server).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Sixteen speech-to-text apps are picked by device and need, with price, platforms and licence read from each app’s directory record.',
    plain: 'Speech-to-text turns spoken audio into written text. “Local” means the app does the work on your own computer or phone instead of sending the audio to a web service. Some apps also offer optional online engines, so check the Runs column.',
    items: [
      'Free desktop app for most people: {app:vibe-transcribe} (Windows, macOS, Linux).',
      'iPhone and iPad: {app:aiko} (paid) or {app:private-transcriber} (free).',
      'Subtitle files: {app:buzz-captions}. Linux with speaker labels and a transcript editor: {app:transcribe-offline}.',
      'For your own code: {app:whisperx} or {app:whisper-cpp}.',
      'Folders of recordings with SRT files, three free a day: {app:transcribeit}.',
      'Dictation (typing by voice) and meeting notes are different jobs and have their own lists.',
      'Files and live captions with speaker labels: {app:huiyi}.',
      'Files from the terminal or a script: {app:ostt} (Linux, macOS).',
      'File transcription next to voice commands on Windows: {app:braina}.',
      'Recordings on Windows without an installer: {app:fully-local-transcribe}.',
      'Japanese minutes checked against the audio: {app:kea-voice} (Mac and Windows).',
      'Free, open-source transcripts with a term list: {app:local-transcriber}.',
      '{app:voxstudio}: files and recordings with a choice of four local models; free with limits, Apple silicon only.',
  ],
  },
  which: {
    title: 'Which App for Which Need',
    text: '**Pick by device first, then by what you do with the text.** Each line names the app to try first.',
    items: [
      '**Free app on a Windows, Mac or Linux computer:** {app:vibe-transcribe}.',
      '**Subtitles (SRT, VTT) from a video or podcast:** {app:buzz-captions}.',
      '**One app for files, live captions and dictation:** {app:openasr}.',
      '**iPhone or iPad, one-time price:** {app:aiko}. **Free:** {app:private-transcriber}.',
      '**Linux, with speaker labels and a transcript editor:** {app:transcribe-offline}.',
      '**Your own scripts and pipelines:** {app:whisperx} for word timestamps and speaker labels, {app:whisper-cpp} for a local engine with a server option.',
      '**A folder of interviews or lectures turned into text and SRT files, in a window:** {app:transcribeit}, free for three files a day.',
      '**Recordings with speaker names, in a window:** {app:huiyi}.',
      '**Transcribe files from the terminal on Linux or a Mac:** {app:ostt}.',
      '**Audio files on a Windows PC that you also control by voice:** {app:braina}.',
      '**Windows PC where you cannot install software:** {app:fully-local-transcribe}, unzipped and started from a folder.',
      '**Meetings that need minutes in Japanese:** {app:kea-voice}, free for personal use up to 45 minutes per meeting.',
      '**Recordings full of names and specialist terms, free:** {app:local-transcriber}.',
      '**One device only:** a separate list with its own picks exists for [iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone), [Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) and [Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
      '**A choice of speech models and speaker labels in one window:** {app:voxstudio}.',
  ],
  },
  picks: [
    {
      slug: 'vibe-transcribe',
      role: 'Free Desktop App for Most People',
      bestFor: 'Free desktop transcription',
      why: '**Vibe is a free desktop app that transcribes audio and video files on your own computer.** Its [README](https://github.com/thewh1teagle/vibe) lists Whisper, Nemotron and Parakeet models, speaker diarization, a realtime preview and an HTTP API, and names Windows, macOS and Linux as supported platforms.',
      skip: 'Skip it if you only use a phone, or if you want a library to call from your own code; the iPhone picks and WhisperX cover those.',
    },
    {
      slug: 'buzz-captions',
      role: 'Open-Source App for Subtitle Files',
      bestFor: 'Subtitles from recordings',
      why: '**Buzz transcribes and translates audio and video offline with Whisper and exports subtitles.** [The maker’s site](https://buzzcaptions.com) calls Buzz Classic free and open source on GitHub, where the [README](https://github.com/chidiwilliams/buzz) shows an MIT licence, TXT, SRT and VTT export and downloads for Windows, macOS and Linux; the site also lists a separate macOS version on the Mac App Store, so check its price there. The maker’s site and the [preferences documentation](https://chidiwilliams.github.io/buzz/docs/preferences) mention an OpenAI API option, so check the engine setting if the audio must stay on your computer.',
      skip: 'Skip it if you need a phone app, or if you only want a plain transcript with the least setup; Vibe is the more direct choice for that.',
    },
    {
      slug: 'openasr',
      role: 'Files, Live Captions and Dictation in One App',
      bestFor: 'One app for several jobs',
      why: '**OpenASR transcribes files, types dictation and shows live captions on your own computer.** The [maker’s site](https://openasr.org) describes dictation at the cursor, a live-caption overlay, speaker separation and a local API, and the engine is an Apache-2.0 open core on [GitHub](https://github.com/QuintinShaw/openasr).',
      skip: 'Skip it if you want every part of the app to be open source: the [README](https://github.com/QuintinShaw/openasr) describes only the engine as the open core and does not say the desktop apps are open source.',
    },
    {
      slug: 'aiko',
      role: 'Paid Apple App With a One-Time Price',
      bestFor: 'iPhone, iPad and Mac',
      why: '**Aiko runs Whisper on the device on iPhone, iPad and Mac.** [The maker’s page](https://sindresorhus.com/aiko) lists 100 languages and Shortcuts support, and the app is sold as a one-time purchase instead of a subscription.',
      skip: 'Skip it if you want a free app, a Windows or Android version, or speaker labels: it is paid, runs on Apple devices only and [the maker’s page](https://sindresorhus.com/aiko) says speaker identification is not supported yet.',
    },
    {
      slug: 'private-transcriber',
      role: 'Free iPhone App With Subtitle Export',
      bestFor: 'Free iPhone transcription',
      why: '**Private Transcriber Offline is a free iPhone and iPad app that transcribes audio and video with Whisper models on the device.** Its [App Store listing](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) says it exports TXT, SRT, VTT or CSV, and the [maker’s site](https://private-transcriber.com) says it supports 99+ languages.',
      skip: 'Skip it if you need speaker labels or open-source software: neither the maker’s site nor the App Store listing mentions speaker labels or published source code.',
    },
    {
      slug: 'transcribe-offline',
      role: 'Linux App With Speaker Labels and an Editor',
      bestFor: 'Linux transcription',
      why: '**Transcribe Offline is a free MIT-licensed Linux app for files and live speech.** Its [README](https://gitlab.com/openresearchtools/transcribeoffline) lists speaker diarisation, subtitle output, a transcript editor, and Whisper and Voxtral models.',
      skip: 'Skip it if you are on Windows or macOS: it is Linux only.',
    },
    {
      slug: 'whisperx',
      role: 'Word Timestamps and Speaker Labels in Code',
      bestFor: 'Developers, speaker labels',
      why: '**WhisperX is a free BSD-licensed tool that adds word timestamps and speaker labels to Whisper transcription.** The [README](https://github.com/m-bain/whisperX) describes word-level timestamps and multispeaker transcription with speaker diarization, run from the command line or from Python, so it suits scripts and batch jobs rather than one-off use.',
      skip: 'Skip it if you want a window with buttons: it is a command-line and Python tool.',
    },
    {
      slug: 'whisper-cpp',
      role: 'Local Engine and Server for Developers',
      bestFor: 'Developers, local server',
      why: '**Whisper.cpp is a free MIT-licensed local speech-recognition engine, optimized for CPU and GPU.** Its [README](https://github.com/ggml-org/whisper.cpp) describes a microphone example for real-time transcription and an HTTP transcription server example that other tools can call; [Buzz’s README](https://github.com/chidiwilliams/buzz) mentions Whisper.cpp as a supported backend.',
      skip: 'Skip it if you are not comfortable with a terminal; use Vibe or Buzz for the same models with a window.',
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
      why: '**HuiYi is a free, Apache-2.0 app that, according to its [README](https://github.com/LingyiChen-AI/huiyi), imports audio and video files and transcribes them on the device with SenseVoice or Whisper, and also captions meetings live.** It labels speakers and exports text, Word, Markdown and SRT or VTT subtitle files. It runs on macOS, Windows and Android.',
      skip: 'Skip it if you only need a plain transcript with the least setup; Vibe is the more direct choice. The maker says the Mac build is not notarised, and with a Soniox or cloud engine selected the audio is sent to that service.',
    },
    {
      slug: 'ostt',
      role: 'Terminal Tool for Transcribing Files and Scripting',
      bestFor: 'Scripted file transcription',
      why: '**OSTT is a free, MIT-licensed command-line tool that, according to its [README](https://github.com/kristoferlund/ostt), transcribes audio files with local Parakeet, Whisper, Moonshine or Voxtral models.** It reads WAV, MP3, M4A and other formats without ffmpeg, can retry a recording with another model and prints JSON for scripts. It runs on Linux and macOS.',
      skip: 'Skip it if you want a window with buttons, a phone app or Windows: it is used from the terminal on Linux and macOS. With a cloud model selected, the audio is sent to that provider.',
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
    {
      slug: 'voxstudio',
      role: 'Four Local Speech Models in One Mac App',
      bestFor: 'Transcripts with a model choice',
      why: '**VoxStudio is a Mac app that, according to [its maker](https://voxstudio.me/mac), transcribes files and recordings on your Mac with speaker labels.** Its [help page](https://voxstudio.me/help/mac/speech-models) lists four local models, Qwen3-ASR, Parakeet v3, Cohere Transcribe and Whisper v3 turbo, and it exports SRT, VTT, TXT, CSV and XLSX.',
      skip: 'Skip it if you need an Intel Mac, open source or long free transcripts: it is closed source, asks for Apple silicon and stops at 15 minutes per file in the free tier. Lifetime is 49 US dollars once.',
    },
  ],
  table: {
    title: 'Comparison of the 16 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with your device.** Most picks are desktop apps; only Aiko and Private Transcriber Offline run on an iPhone.',
      '**Decide what you need back.** A plain transcript, subtitle files, speaker labels or word timestamps are not the same feature: check the pick’s line above.',
      '**Check where the work happens.** The Runs column in the table shows Local or Hybrid. Hybrid apps can also use online services.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
      '**Treat the language count as the maker’s claim.** It says which languages an app supports, not how well it transcribes each.',
    ],
  },
  all: {
    title: 'All {N} Speech-to-Text Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged speech-to-text. It also contains dictation and meeting-notes apps whose main job is a different one. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation app to transcribe a recording.** Dictation apps type what you say into another app and are usually built around live speech, not around long recordings.',
      '**Assuming “local” means nothing leaves the device.** Check the Runs column and the engine setting: Buzz’s [preferences documentation](https://chidiwilliams.github.io/buzz/docs/preferences), for example, describes an OpenAI API key setting.',
      '**Paying before checking the limits.** Some free tiers cap use per month or per recording; read the app’s review first.',
      '**Reading a language count as a quality score.** It only says which languages an app supports.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
      '**Transcribing other people without telling them.** Rules on recording calls and interviews differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline speech-to-text app?', a: 'For most people on a computer, Vibe: it is free, MIT-licensed and runs on Windows, macOS and Linux. On an iPhone, Aiko (paid, one-time price) or Private Transcriber Offline (free). The right pick depends on your device and on whether you need subtitles, speaker labels or code access.' },
      { q: 'Which of these apps are free?', a: 'Vibe, Buzz (the open-source version), OpenASR, Private Transcriber Offline, Transcribe Offline, WhisperX and Whisper.cpp are listed as free. Aiko is paid with a one-time price. Check each review for limits and optional paid parts. TranscribeIt is listed as freemium: three files a day are free, and a paid licence removes that cap. HuiYi and OSTT are also listed as free.' },
      { q: 'Which apps work on an iPhone?', a: 'Aiko and Private Transcriber Offline are the two iPhone picks on this page. The table at the end lists every tagged app that shows iOS under Platforms.' },
      { q: 'Which apps label different speakers?', a: 'The READMEs of Vibe, Buzz, OpenASR, Transcribe Offline and WhisperX describe speaker labels (diarization, speaker identification or speaker separation). Aiko’s maker says speaker identification is not supported yet. For Private Transcriber Offline and Whisper.cpp, check the maker’s page before you rely on it.' },
      { q: 'What is the difference between speech-to-text and dictation?', a: 'Speech-to-text turns an existing recording or a live stream into a transcript. Dictation types what you say into whatever app you are using. Many apps do both, but each is built mainly for one.' },
      { q: 'Does local transcription send my audio anywhere?', a: 'Not by default in the local apps, but it can: the Runs column shows Local or Hybrid, and some apps offer optional online engines. Read the data section of the app’s review before you process sensitive recordings.' },
      { q: 'How many languages do these apps support?', a: 'Aiko’s maker lists 100 languages and Private Transcriber Offline’s site says 99+. Vibe’s README says almost every language without a number, and OpenASR’s pages give no count. These are the makers’ claims, not a measured quality.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local TTS Apps for Mac](/power-local-llm/best-local-tts-mac): the opposite direction, from text to speech.',
      '[Best Offline Speech-to-Text Apps for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone): a separate list for iPhone with its own picks.',
      '[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Speech-to-text', 'Transcription', 'Whisper'],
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
  slug: 'best-offline-speech-to-text-apps',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['speech-to-text'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
