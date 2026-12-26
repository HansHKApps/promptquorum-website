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
export const en: ListCopy = {
  title: 'Best Offline Speech-to-Text Apps: 8 Picks for Audio and Video',
  seoTitle: 'Best Offline Speech-to-Text Apps for Audio and Video',
  metaDescription: 'Eight speech-to-text apps that transcribe audio and video on your own device: Vibe, Buzz, OpenASR, Aiko, WhisperX and more. Price, platforms, licence.',
  twitterDescription: 'Which speech-to-text app should you pick? Eight apps that transcribe on your own device, by platform and need, with price and licence from the app records.',
  intro: 'Eight apps cover most ways to turn a recording into text on your own device: {app:vibe-transcribe}, {app:buzz-captions}, {app:openasr}, {app:aiko}, {app:private-transcriber}, {app:transcribe-offline}, {app:whisperx} and {app:whisper-cpp}. This list tells you which one to pick for your computer, your phone or your own code. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged speech-to-text.',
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
    one: 'Eight speech-to-text apps are picked by device and need, with price, platforms and licence read from each app’s directory record.',
    plain: 'Speech-to-text turns spoken audio into written text. “Local” means the app does the work on your own computer or phone instead of sending the audio to a web service. Some apps also offer optional online engines, so check the Runs column.',
    items: [
      'Free desktop app for most people: {app:vibe-transcribe} (Windows, macOS, Linux).',
      'iPhone and iPad: {app:aiko} (paid) or {app:private-transcriber} (free).',
      'Subtitle files: {app:buzz-captions}. Linux with speaker labels and a transcript editor: {app:transcribe-offline}.',
      'For your own code: {app:whisperx} or {app:whisper-cpp}.',
      'Dictation (typing by voice) and meeting notes are different jobs and have their own lists.',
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
    ],
  },
  picks: [
    {
      slug: 'vibe-transcribe',
      role: 'Free Desktop App for Most People',
      bestFor: 'Free desktop transcription',
      why: '**Vibe is a free desktop app that transcribes audio and video files on your own computer.** It uses Whisper, Parakeet and Nemotron models, and its record lists 100 languages, speaker labels, live transcription and a local API server. It runs on Windows, macOS and Linux.',
      skip: 'Skip it if you only use a phone, or if you want a library to call from your own code; the iPhone picks and WhisperX cover those.',
    },
    {
      slug: 'buzz-captions',
      role: 'Open-Source App for Subtitle Files',
      bestFor: 'Subtitles from recordings',
      why: '**Buzz transcribes and translates audio and video offline with Whisper and exports subtitles.** It is a free open-source desktop app for Windows, macOS and Linux. Its record lists several engines, including the OpenAI API, so check the engine setting if the audio must stay on your computer.',
      skip: 'Skip it if you need a phone app, or if you only want a plain transcript with the least setup; Vibe is the more direct choice for that.',
    },
    {
      slug: 'openasr',
      role: 'Files, Live Captions and Dictation in One App',
      bestFor: 'One app for several jobs',
      why: '**OpenASR transcribes files, types dictation and shows live captions on your own computer.** Its engine is open source; the record lists 98 languages, speaker labels and a local API server.',
      skip: 'Skip it if you want every part of the app to be open source: its desktop apps are closed source, only the engine is open.',
    },
    {
      slug: 'aiko',
      role: 'Paid Apple App With a One-Time Price',
      bestFor: 'iPhone, iPad and Mac',
      why: '**Aiko runs Whisper on the device on iPhone, iPad and Mac.** The maker lists 100 languages and Shortcuts support, and the app is sold for a one-time price instead of a subscription.',
      skip: 'Skip it if you want a free app, a Windows or Android version, or speaker labels: it is paid, runs on Apple devices only and its record says no speaker labels.',
    },
    {
      slug: 'private-transcriber',
      role: 'Free iPhone App With Subtitle Export',
      bestFor: 'Free iPhone transcription',
      why: '**Private Transcriber Offline is a free iPhone and iPad app that transcribes audio and video with Whisper models on the device.** It exports TXT, SRT, VTT and CSV files and lists 99 languages.',
      skip: 'Skip it if you need speaker labels or live transcription: its record does not state them. The source code is closed.',
    },
    {
      slug: 'transcribe-offline',
      role: 'Linux App With Speaker Labels and an Editor',
      bestFor: 'Linux transcription',
      why: '**Transcribe Offline is a free MIT-licensed Linux app for files and live speech.** It adds speaker labels, subtitle output and a transcript editor, and works with Whisper, Voxtral and other models.',
      skip: 'Skip it if you are on Windows or macOS: it is Linux only.',
    },
    {
      slug: 'whisperx',
      role: 'Word Timestamps and Speaker Labels in Code',
      bestFor: 'Developers, speaker labels',
      why: '**WhisperX is a free BSD-licensed tool that adds word timestamps and speaker labels to Whisper transcription.** You run it from the command line or from Python, so it suits scripts and batch jobs rather than one-off use.',
      skip: 'Skip it if you want a window with buttons: it is a command-line and Python tool.',
    },
    {
      slug: 'whisper-cpp',
      role: 'Local Engine and Server for Developers',
      bestFor: 'Developers, local server',
      why: '**Whisper.cpp is a free MIT-licensed local speech-recognition engine, optimized for CPU and GPU.** Its record lists live transcription and a local server option that other tools can call; Buzz lists it among its engines.',
      skip: 'Skip it if you are not comfortable with a terminal; use Vibe or Buzz for the same models with a window.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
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
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation app to transcribe a recording.** Dictation apps type what you say into another app and are usually built around live speech, not around long recordings.',
      '**Assuming “local” means nothing leaves the device.** Check the Runs column and the engine setting: Buzz, for example, lists the OpenAI API as an optional engine.',
      '**Paying before checking the limits.** Some free tiers cap use per month or per recording; read the app’s review first.',
      '**Reading a language count as a quality score.** It only says which languages an app supports.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline speech-to-text app?', a: 'For most people on a computer, Vibe: it is free, MIT-licensed and runs on Windows, macOS and Linux. On an iPhone, Aiko (paid, one-time price) or Private Transcriber Offline (free). The right pick depends on your device and on whether you need subtitles, speaker labels or code access.' },
      { q: 'Which of these apps are free?', a: 'Vibe, Buzz, OpenASR, Private Transcriber Offline, Transcribe Offline, WhisperX and Whisper.cpp are listed as free. Aiko is paid with a one-time price. Check each review for limits and optional paid parts.' },
      { q: 'Which apps work on an iPhone?', a: 'Aiko and Private Transcriber Offline are the two iPhone picks on this page. The table at the end lists every tagged app that shows iOS under Platforms.' },
      { q: 'Which apps label different speakers?', a: 'Vibe, Buzz, OpenASR, Transcribe Offline and WhisperX list speaker labels. For the other picks the record does not list them, and Aiko’s record says it has none.' },
      { q: 'What is the difference between speech-to-text and dictation?', a: 'Speech-to-text turns an existing recording or a live stream into a transcript. Dictation types what you say into whatever app you are using. Many apps do both, but each is built mainly for one.' },
      { q: 'Does local transcription send my audio anywhere?', a: 'Not by default in the local apps, but it can: the Runs column shows Local or Hybrid, and some apps offer optional online engines. Read the data section of the app’s review before you process sensitive recordings.' },
      { q: 'How many languages do these apps support?', a: 'The records list 100 languages for Vibe and Aiko, 99 for Private Transcriber Offline and 98 for OpenASR. These are the makers’ numbers, not a measured quality.' },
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
