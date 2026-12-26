import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-speech-to-text-apps-for-iphone/de'
import { copy as fr } from './best-offline-speech-to-text-apps-for-iphone/fr'
import { copy as ja } from './best-offline-speech-to-text-apps-for-iphone/ja'
import { copy as zh } from './best-offline-speech-to-text-apps-for-iphone/zh'
import { copy as es } from './best-offline-speech-to-text-apps-for-iphone/es'
import { copy as pt } from './best-offline-speech-to-text-apps-for-iphone/pt'
import { copy as ar } from './best-offline-speech-to-text-apps-for-iphone/ar'
import { copy as ko } from './best-offline-speech-to-text-apps-for-iphone/ko'

// Sub-list (wave 1): speech to text on an iPhone. Question answered: "which app should I install on my iPhone to turn a recording into text?"
// Parent: best-offline-speech-to-text-apps. Siblings: -for-mac, -for-windows. Neighbour job (typing by voice): best-offline-dictation-apps(-for-iphone).
// Picks were checked on each maker's own page or App Store listing on 2026-12-26 (platform, on-device transcription of recordings).
export const en: ListCopy = {
  title: 'Best Offline Speech-to-Text Apps for iPhone: 8 Picks for Recordings and Captions',
  seoTitle: 'Best Offline Speech-to-Text Apps for iPhone: 8 Picks',
  metaDescription: 'Eight iPhone apps that turn recordings into text on the device: Aiko, Whisper Notes, Ondia, ScribeKit, Vocatim and more. Price type, platforms, licence.',
  twitterDescription: 'Which speech-to-text app should you install on an iPhone? Eight picks for Voice Memos, video files and live text, with price type, platforms and licence from the app records.',
  intro: 'Eight apps cover most ways to turn a recording into text on an iPhone: {app:aiko}, {app:private-transcriber}, {app:whisper-notes}, {app:ondia}, {app:scribekit}, {app:vocatim}, {app:lyonesse} and {app:viska}. This list picks them for the phone: how they take a Voice Memos recording or a video, whether they show live text, and what the free version limits. Price type, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed speech-to-text apps whose record names iOS.',
  audience: 'iPhone owners who want to turn Voice Memos, interviews, lectures and video files into text without sending the audio to a transcription service',
  readTime: '7 min read',
  primaryTerm: 'offline speech to text iPhone',
  targetKeywords: ['offline speech to text iphone', 'iphone transcription app offline', 'transcribe audio on iphone', 'voice memos transcription offline', 'whisper app iphone', 'on-device transcription iphone', 'transcribe video on iphone', 'speech to text app iphone'],
  leadAnswerBlock: '**Pick Aiko (paid, one-time price) when you share recordings from Voice Memos, or Private Transcriber Offline (free) for subtitle files. Whisper Notes, Ondia, Vocatim, Lyonesse and Viska label speakers; Whisper Notes, Vocatim and Lyonesse also show live text while you record.**',
  quickAnswer: {
    question: 'What is the best offline speech-to-text app for iPhone?',
    answer: 'It depends on what you record. Aiko suits Voice Memos and Shortcuts, Private Transcriber Offline is the free pick with subtitle export, and Whisper Notes adds speaker labels and live text for a one-time price. Ondia and ScribeKit are free to start with limits, Vocatim and Lyonesse add live text, and Viska also runs on Android.',
    bullets: [
      'Voice Memos and Shortcuts: Aiko (paid, one-time price).',
      'Free app with TXT, SRT and VTT export: Private Transcriber Offline.',
      'Speaker labels: Whisper Notes, Ondia, Vocatim, Lyonesse or Viska. Live text: Whisper Notes, Vocatim or Lyonesse.',
      'Free to start, with limits: Ondia (per recording) and ScribeKit (per month). The same app on iPhone and Android: Viska.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight iPhone speech-to-text apps are picked by what you record and what you need back, with price type, platforms and licence read from each app’s directory record.',
    plain: 'Speech-to-text turns spoken audio into written text. “Offline” here means the app does the transcription on the iPhone itself, usually after a speech model has been downloaded once, instead of sending the audio to a web service. Check the Runs column, because some apps also offer optional online features.',
    items: [
      'One-time price with Voice Memos and Shortcuts: {app:aiko}. Free, with subtitle export: {app:private-transcriber}.',
      'Speaker labels: {app:whisper-notes}, {app:ondia}, {app:vocatim}, {app:lyonesse} and {app:viska}.',
      'Live text while you record: {app:whisper-notes}, {app:vocatim} and {app:lyonesse}.',
      'Free to start: {app:ondia} (limit per recording) and {app:scribekit} (limit per month).',
      'The same app on iPhone and Android: {app:viska}. Typing by voice into other apps and meeting notes are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Which App for Which Situation on an iPhone',
    text: '**Start with what you have on the phone: a Voice Memos recording, a video, or a person talking right now.** Each line names the app to try first. The [overview for all devices](/power-local-llm/best-offline-speech-to-text-apps) also covers developers, and the lists for [Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) and [Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows) cover computers.',
    items: [
      '**A Voice Memos recording shared straight into the app:** {app:aiko}, {app:whisper-notes}, {app:vocatim} or {app:scribekit}.',
      '**A video from Photos or Files:** {app:private-transcriber}, {app:ondia} or {app:whisper-notes}. {app:scribekit}’s maker says video is not supported.',
      '**Live text while someone speaks:** {app:whisper-notes} (its listing names iPhone 12 or newer), {app:vocatim} or {app:lyonesse}.',
      '**An interview with several speakers:** {app:whisper-notes}, {app:ondia}, {app:vocatim}, {app:lyonesse} or {app:viska}. The makers of {app:aiko} and {app:scribekit} say their apps do not label speakers.',
      '**Subtitle files (SRT, VTT) from a recording:** {app:private-transcriber} or {app:vocatim}.',
      '**One app for an iPhone and an Android phone:** {app:viska}.',
    ],
  },
  picks: [
    {
      slug: 'aiko',
      role: 'Paid Whisper App for Voice Memos and Shortcuts',
      bestFor: 'Voice Memos and Shortcuts',
      why: '**Aiko transcribes on the iPhone with Whisper and takes audio shared from other apps.** [The maker’s page](https://sindresorhus.com/aiko) says it transcribes audio directly on the device, supports 100 languages and Shortcuts, and accepts audio shared from Voice Memos or Files; it is sold as a one-time purchase for all platforms and installed from the [App Store](https://apps.apple.com/app/id1672085276).',
      skip: 'Skip it if you want live text, speaker labels or a free app: [the maker’s page](https://sindresorhus.com/aiko) says live transcription is not available (record first, then transcribe) and speaker identification is not supported yet.',
    },
    {
      slug: 'private-transcriber',
      role: 'Free iPhone App With TXT, SRT and VTT Export',
      bestFor: 'Free app, subtitle files',
      why: '**Private Transcriber Offline is a free iPhone app that transcribes audio and video with Whisper models on the device.** Its [App Store listing](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) says it imports audio and video from Files and Photos, works offline after the model is downloaded and exports TXT, SRT, VTT or CSV; the [maker’s site](https://private-transcriber.com) names 99+ languages and four Whisper model sizes.',
      skip: 'Skip it if you need speaker labels or live text: neither the listing nor the maker’s site mentions them.',
    },
    {
      slug: 'whisper-notes',
      role: 'Speaker Labels and Live Text for a One-Time Price',
      bestFor: 'Speaker labels, Voice Memos',
      why: '**Whisper Notes combines speaker labels, live text and Voice Memos import in one paid iPhone app.** [The maker’s site](https://whispernotes.app) says everything runs on the iPhone, that you can share from Voice Memos or import audio and video files, and that speaker detection runs on the device. The [App Store listing](https://apps.apple.com/us/app/whisper-notes-speech-to-text/id6447090616) says live transcription needs an iPhone 12 or newer and describes a one-time purchase.',
      skip: 'Skip it if you want a free app or need Android or Windows: it is paid, and [the maker’s site](https://whispernotes.app) lists iPhone, iPad and Mac only.',
    },
    {
      slug: 'ondia',
      role: 'Free-to-Start App With Speaker Labels and Apple Watch Recording',
      bestFor: 'Short clips, speaker labels',
      why: '**Ondia transcribes with Whisper on the iPhone and iPad and separates speakers.** [The maker’s site](https://getondia.com) says the free plan transcribes only the first part of each recording, that you can import from Files, the photo library or the share menu, that a recording can be started from an Apple Watch, and that the speech model is downloaded once from Hugging Face.',
      skip: 'Skip it if you transcribe long recordings on the free plan: [the maker’s site](https://getondia.com) says the Pro plan removes the length limit, and the free plan exports plain text only.',
    },
    {
      slug: 'scribekit',
      role: 'Built-In Speech Model and a Monthly Free Allowance',
      bestFor: 'Voice Memos, no model download',
      why: '**ScribeKit transcribes recordings on the iPhone with a speech model that is already built in.** [The maker’s page](https://www.trulyoffline.app/scribekit) says the Parakeet model needs no download and covers 25 languages, that you can share a Voice Memo to the app or import audio from Files, and that the free tier needs no account and caps new transcriptions per month.',
      skip: 'Skip it if you need speaker labels or want to transcribe video: [the maker’s page](https://www.trulyoffline.app/scribekit) says speakers are not labeled and video is not supported.',
    },
    {
      slug: 'vocatim',
      role: 'iPhone, Apple Watch and Mac With Live Text and Named Speakers',
      bestFor: 'Live text, speaker names, exports',
      why: '**Vocatim transcribes on the device, shows text line by line while you record and labels speakers by name.** [The maker’s site](https://vocatim.app) says the models download once, that you can share a memo from Voice Memos or pick an audio file, and that exports include Word, TXT, SRT, VTT, Markdown and JSON. The same site lists iPad, Mac and Apple Watch versions, and the [App Store listing](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) is the iPhone version.',
      skip: 'Skip it if you need to import video files or a free app without a length limit: [the maker’s site](https://vocatim.app) does not mention video import, and the free allowance covers only the first part of each recording.',
    },
    {
      slug: 'lyonesse',
      role: 'Live Text, Notes and Document Chat Without an Account',
      bestFor: 'Live text plus notes and document questions',
      why: '**Lyonesse transcribes, summarizes and answers questions about your files on the iPhone, with no account.** [The maker’s site](https://lyonesse.app) says transcription, summaries and Q&A run on the device after the models download once, that it works in airplane mode, shows words as you speak, labels speakers and imports audio, video and documents.',
      skip: 'Skip it if you need many transcription languages or only a one-time price: [the maker’s site](https://lyonesse.app) lists 15 transcription languages and offers subscriptions as well as a lifetime purchase.',
    },
    {
      slug: 'viska',
      role: 'Paid App for an iPhone and an Android Phone',
      bestFor: 'One app on iPhone and Android',
      why: '**Viska transcribes imported audio files on an iPhone or an Android phone and is sold as a one-time purchase.** [The maker’s site](https://viskalocal.com) describes transcription on the device, recommends an iPhone 14 or newer and offers plain-text export, with other formats marked as coming soon. The iPhone version is installed from the [App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705), whose listing says it separates speakers and names 11 languages; the site names ten.',
      skip: 'Skip it if you need live text or an export format other than plain text: [the maker’s site](https://viskalocal.com) describes recording first and transcribing afterward and marks other export formats as coming soon.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. Price type, platforms, licence, where it runs and last update come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the file you have.** {app:aiko}, {app:whisper-notes}, {app:vocatim} and {app:scribekit} name Voice Memos, and not every app takes video.',
      '**Decide what you need back.** Speaker labels, live text and subtitle files are separate features; the pick lines above say which app offers which.',
      '**Read the free-plan limit before you install.** {app:ondia} limits each recording, {app:scribekit} limits new transcriptions per month and {app:lyonesse}’s free version covers one recording to try; the maker’s page gives the current limit.',
      '**Check where the work happens, then try airplane mode.** The Runs column shows Local or Hybrid, and several makers say the speech model downloads once. A short clip that transcribes in airplane mode shows the transcription step needs no connection; sync and other extras are separate.',
      '**Try one long recording first.** Keep the app open while it works until you know how it behaves in the background.',
      '**Look at the update date, and treat language counts as claims.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; a language count is the maker’s claim, not a quality score.',
    ],
  },
  all: {
    title: 'All {N} Speech-to-Text Apps With an iPhone Version in the Directory',
    text: 'This table lists every reviewed app tagged speech-to-text whose record names iOS as a platform. It also holds dictation keyboards and meeting-notes apps whose main job is a different one, and the records, not PromptQuorum tests, give the platform and licence. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price type, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named in the table covers the app itself; the speech models an app downloads can carry their own licences.',
      'The eight picks are apps whose maker’s site or App Store listing names the iPhone and describes transcribing recordings on the device. Their descriptions follow those pages, linked in each pick. PromptQuorum did not install, run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”, and Apple’s own built-in apps are outside this list.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation keyboard for a recording.** Voice keyboards type what you say into another app and are built around live speech, not around files or long recordings.',
      '**Expecting every app to take every file.** [ScribeKit’s page](https://www.trulyoffline.app/scribekit) says video is not supported, and [Aiko’s page](https://sindresorhus.com/aiko) says .ogg audio is not; check the import line before you install.',
      '**Assuming “offline” means no network use at all.** Check the Runs column and the first launch: [Ondia’s site](https://getondia.com) says its speech model is downloaded once from Hugging Face, and optional features of an app can use online services.',
      '**Judging a free plan by the word “free”.** {app:ondia} limits each recording, {app:scribekit} limits new transcriptions per month and {app:lyonesse} gives one recording to try; read the maker’s page before you plan around it.',
      '**Expecting speaker labels everywhere.** [Aiko’s page](https://sindresorhus.com/aiko) says speaker identification is not supported yet, and [ScribeKit’s page](https://www.trulyoffline.app/scribekit) says speakers are not labeled.',
      '**Reading a language count as a quality score.** It only says which languages an app supports.',
      '**Transcribing other people without telling them.** Rules on recording calls and interviews differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline speech-to-text app for iPhone?', a: 'It depends on what you record. Aiko (paid, one-time price) suits Voice Memos and Shortcuts, Private Transcriber Offline (free) exports subtitle files, and Whisper Notes adds speaker labels and live text. Pick by the file you have and by whether you need speaker labels or live text.' },
      { q: 'Which of these iPhone apps are free?', a: 'Private Transcriber Offline is listed as free. Ondia, ScribeKit, Vocatim and Lyonesse are free to start with limits: per recording for Ondia and Vocatim, per month for ScribeKit, and one recording to try for Lyonesse. Aiko, Whisper Notes and Viska are paid; their makers describe one-time purchases.' },
      { q: 'Can I transcribe a Voice Memos recording?', a: 'Yes in several apps: the makers of Aiko, Whisper Notes, Vocatim and ScribeKit say you can share or import a Voice Memos recording. The other picks import files from Files or Photos instead; check each maker’s page for the formats.' },
      { q: 'Which apps show live text while I record?', a: 'The makers of Whisper Notes, Vocatim and Lyonesse describe live text during recording, and Whisper Notes’ listing names iPhone 12 or newer for it. Aiko’s maker says live transcription is not available; the pages of ScribeKit, Private Transcriber Offline and Viska do not describe live text.' },
      { q: 'Which apps label different speakers?', a: 'Whisper Notes, Ondia, Vocatim, Lyonesse and Viska describe speaker labels on the device. Aiko’s maker says speaker identification is not supported yet, and ScribeKit’s maker says it does not label speakers. The pages of Private Transcriber Offline do not mention speaker labels, so check before you rely on them.' },
      { q: 'Does it work in airplane mode?', a: 'Makers of Ondia, Lyonesse and Whisper Notes say it does, and Private Transcriber Offline’s listing says it works offline after the model is downloaded. You can check it yourself: download the model, switch on airplane mode and transcribe a short clip. The Runs column in the table shows Local or Hybrid for every app.' },
      { q: 'How many languages do these apps support?', a: 'Aiko’s maker lists 100 languages and Private Transcriber Offline’s site 99+. ScribeKit’s built-in model covers 25, Lyonesse lists 15, and Viska names ten on its site and 11 in its App Store listing. These are the makers’ claims, not a measured quality; check that your language is on the maker’s list.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'No. PromptQuorum has no affiliate relationship with the apps on this page, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website or App Store listing, linked in its pick above and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the overview for all devices, including the picks for developers.',
      '[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) and [for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows): the same job on a computer.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps) and [Best Offline Dictation Apps for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone): typing by voice into other apps, the neighbouring job.',
      '[Local AI on iPhone Guide](/power-local-llm/local-ai-on-iphone-guide): what runs on an iPhone and what does not.',
      '[Best Local AI Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone): chat and language-model apps on an iPhone, a different job.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): when the recording is a meeting and you want notes, not only text.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Speech-to-text', 'Transcription', 'iPhone'],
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
  slug: 'best-offline-speech-to-text-apps-for-iphone',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-speech-to-text-apps',
  roundup: { cats: ['speech-to-text'], plat: 'ios', exclude: ['shiyin', 'yogurt', 'voz', 'voquill', 'sokuji'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
