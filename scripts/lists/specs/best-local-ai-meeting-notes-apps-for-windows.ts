import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-meeting-notes-apps-for-windows/de'
import { copy as fr } from './best-local-ai-meeting-notes-apps-for-windows/fr'
import { copy as ja } from './best-local-ai-meeting-notes-apps-for-windows/ja'
import { copy as zh } from './best-local-ai-meeting-notes-apps-for-windows/zh'
import { copy as es } from './best-local-ai-meeting-notes-apps-for-windows/es'
import { copy as pt } from './best-local-ai-meeting-notes-apps-for-windows/pt'
import { copy as ar } from './best-local-ai-meeting-notes-apps-for-windows/ar'
import { copy as ko } from './best-local-ai-meeting-notes-apps-for-windows/ko'

// Sub-list of best-local-ai-meeting-notes-apps (wave 3): "which meeting notes app should I pick on a Windows PC?"
// Meeting notes = record a call or a room, get a transcript and a summary. Typing by voice belongs to the Windows dictation list, plain recordings to the Windows speech-to-text list.
// Picks chosen for Windows: installer route, Windows version and hardware, sound capture, call apps the maker names, price model; each read on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Meeting Notes Apps for Windows: 13 Picks for Calls on a Windows PC',
  seoTitle: 'Best Local AI Meeting Notes Apps for Windows PCs',
  metaDescription: 'Thirteen meeting notes apps for Windows that record calls and write notes on your PC: Yogurt, AutoDoc, Meetily, Scrieb and more. Installer, price, licence.',
  twitterDescription: 'Which meeting notes app should you pick on a Windows PC? Thirteen apps that record a call and write the notes on your own PC, by installer, call apps the maker names and price, with facts from the app records.',
  intro: 'Thirteen apps cover the main ways to turn a call on a Windows PC into a transcript and notes: {app:fully-local-transcribe}, {app:kea-voice}, {app:local-transcriber}, {app:voiceflow}, {app:huiyi}, {app:yogurt}, {app:autodoc}, {app:meetily}, {app:scrieb}, {app:aloe-scribe}, {app:talat}, {app:clearminutes} and {app:wafflenote}. This list is for meetings, which means capturing a call and getting notes back; for typing by voice use the [Windows dictation list](/power-local-llm/best-offline-dictation-apps-for-windows), and for turning recordings into text the [Windows speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps-for-windows). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged meeting notes.',
  audience: 'Windows users who want to record calls and meetings and get a transcript and a summary without sending the audio to a cloud notetaker',
  readTime: '8 min read',
  primaryTerm: 'local AI meeting notes apps for Windows',
  targetKeywords: ['meeting notes app windows', 'ai meeting notes windows no bot', 'offline meeting transcription windows', 'free meeting transcription software windows', 'bot-free ai notetaker windows', 'local meeting recorder windows', 'record teams meeting transcript windows', 'open source meeting notes windows'],
  leadAnswerBlock: '**Start with Yogurt: a free, MIT-licensed app whose README lists a setup file for 64-bit Windows 10 or newer and says it records your microphone and PC sound with no bot in the call.** Pick Meetily for Ollama summaries, or Aloe Scribe if you would rather pay once.',
  quickAnswer: {
    question: 'What is the best local AI meeting notes app for Windows?',
    answer: 'It depends on how you want to install and pay, and on which call apps you use. Yogurt is the free, MIT-licensed pick, AutoDoc the free open-source app that also records the screen, Meetily writes summaries with a local Ollama model, and Scrieb has a free plan and a build for Snapdragon laptops. Aloe Scribe and talat are the paid apps with a one-time option.',
    bullets: [
      'Free and open source on Windows: Yogurt (MIT), or AutoDoc (AGPL-3.0, also records the screen).',
      'Summaries with a local Ollama model: Meetily (free edition, paid Pro tier). A free plan with a daily limit, or a Snapdragon laptop: Scrieb.',
      'Pay once instead of subscribing: Aloe Scribe (free trial, then a one-time licence) or talat (free trial, subscription or lifetime purchase).',
      'Install from the Microsoft Store without admin rights: Clearminutes. Calls in Slack, Discord or WhatsApp, with local or cloud chosen per step: Wafflenote.',
      'Typing by voice and plain recordings are different jobs: see the [Windows dictation list](/power-local-llm/best-offline-dictation-apps-for-windows) and the [Windows speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Thirteen meeting-notes apps for Windows are picked by installer, hardware needs, call apps the maker names and price, with platforms, price and licence read from each app’s directory record.',
    plain: 'A meeting-notes app records a call, writes a transcript and then a summary with notes or action items. “Local” means the app does that work on your own PC instead of a web service, while “bot-free” only means that no recorder joins the call. Some apps also offer optional online engines, so check the Runs column.',
    items: [
      'Free, open source: {app:yogurt} (MIT) and {app:autodoc} (AGPL-3.0, records the screen too). Free edition with a paid tier: {app:meetily}.',
      'Free plan with a daily limit and a Snapdragon build: {app:scrieb}.',
      'Pay once: {app:aloe-scribe} and {app:talat}, both with a free trial first.',
      'Microsoft Store listing: {app:clearminutes}. Local or cloud chosen for each step: {app:wafflenote}.',
      'Typing by voice and plain recordings are different jobs and have their own lists: see the [Windows dictation list](/power-local-llm/best-offline-dictation-apps-for-windows) and the [Windows speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
      'Captions with speaker names on Mac, Windows and Android: {app:huiyi} (free, Apache-2.0).',
      'Recordings on Windows without an installer: {app:fully-local-transcribe}.',
      'Japanese minutes checked against the audio: {app:kea-voice} (Mac and Windows).',
      'Free, open-source transcripts with a term list: {app:local-transcriber}.',
      'Free meeting transcripts on Windows and Linux: {app:voiceflow}.',
    ],
  },
  which: {
    title: 'Pick by Installer and Price First, Then by the Call Apps the Maker Names',
    text: '**Check the Windows version and hardware the maker lists, then choose by how you want to pay and which call apps you use.** This page covers Windows only; the [meeting notes list for every device](/power-local-llm/best-local-ai-meeting-notes-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**A free app with named call apps:** {app:yogurt} detects Zoom, Teams and Google Meet calls. **Free and records the screen too:** {app:autodoc}.',
      '**Summaries from a local Ollama model:** {app:meetily}, whose README lists an x64 Windows installer that needs a processor with AVX2.',
      '**A free plan with a daily limit, or a Snapdragon laptop:** {app:scrieb}. **Pay once with a free trial first:** {app:aloe-scribe} or {app:talat}.',
      '**Install from the Microsoft Store without admin rights:** {app:clearminutes}. **Calls in Slack, Discord, WhatsApp or Telegram, local or cloud for each step:** {app:wafflenote}.',
      '**Also worth a look:** {app:phorminx}, a Windows-only open-source app in early versions, {app:note67} for Whisper and Ollama notes, and {app:minutes} for meetings saved as Markdown files; the [open-source list](/power-local-llm/best-local-ai-meeting-notes-apps-open-source) compares them.',
      '**Free live captions with speaker names:** {app:huiyi}.',
      '**Windows PC where you cannot install software:** {app:fully-local-transcribe}, unzipped and started from a folder.',
      '**Meetings that need minutes in Japanese:** {app:kea-voice}, free for personal use up to 45 minutes per meeting.',
      '**Recordings full of names and specialist terms, free:** {app:local-transcriber}.',
      '**Free meeting transcripts on Windows or Linux:** {app:voiceflow}, with a summary through a model you connect.',
      '**Another device:** the [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone) and [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) meeting notes lists.',
    ],
  },
  picks: [
    {
      slug: 'yogurt',
      role: 'Free App With a Setup File for 64-Bit Windows',
      bestFor: 'Free, no bot, no graphics card',
      why: '**Yogurt is a free, MIT-licensed meeting notes app that records your microphone and the sound playing on your PC, with no bot in the call.** Its [README](https://github.com/FrigadeHQ/yogurt) names a setup .exe for 64-bit Windows 10 (version 2004) or newer, says it detects Zoom, Teams and Google Meet calls but can record calls in any app, and says it runs on the processor without a graphics card, and lists a local open-weight model for summaries.',
      skip: 'Skip it if your PC has less than 8 GB of memory, which the README names as the minimum. The README says Windows may show a “protected your PC” warning and tells you to confirm the publisher is Frigade Inc. before you choose Run anyway, and that the optional AI-app access, off by default, uses a named pipe on Windows with no per-app token, so any app under your account can read while it is on.',
    },
    {
      slug: 'autodoc',
      role: 'Free Open-Source App That Also Records the Screen',
      bestFor: 'Free, named call apps, screen',
      why: '**AutoDoc is a free, open-source meeting notes app for Windows and Mac that records screen video, your microphone and the PC’s sound, with no bot in the call.** [The maker’s site](https://getautodoc.com) says it needs 64-bit Windows 10 or later, names Zoom, Google Meet, Microsoft Teams, Webex, Slack and Discord, lists browser calls too, and runs transcription, notes and its Ask AI on your computer with no AI account or API key. The licence is AGPL-3.0.',
      skip: 'Skip it if your PC has less than 8 GB of memory, the site’s minimum with 16 GB recommended, or if you cannot spare the roughly 10 GB the site names for the first local AI setup. It does not tell remote speakers apart, because the site says it labels your microphone “Me” and the system audio “Them”, and connecting Google Calendar or Outlook needs a network connection.',
    },
    {
      slug: 'meetily',
      role: 'Open-Source App With a Windows Installer and Ollama Summaries',
      bestFor: 'Ollama summaries on Windows',
      why: '**Meetily is an MIT-licensed meeting assistant whose README lists an x64 installer for Windows and says it captures your microphone and the system audio at the same time, with no meeting bot.** According to its [README](https://github.com/Zackriya-Solutions/meetily) it transcribes with Whisper or Parakeet on the PC, recommends Ollama for local summaries, and says that choosing a cloud provider instead sends transcript text rather than audio.',
      skip: 'Skip it if your processor lacks AVX2, which the README names as the Windows requirement, or if you want speaker identification without paying, because the README lists it in the paid Pro tier. The README says the installer uses a Vulkan build of Whisper and that CUDA needs a build from source, and it names no call apps.',
    },
    {
      slug: 'scrieb',
      role: 'Free Plan, Windows 10 and 11 and a Build for Snapdragon PCs',
      bestFor: 'Free plan, Snapdragon laptops',
      why: '**Scrieb records call audio and your microphone on a Windows PC with no bot, and per [its site](https://scrieb.com) it transcribes, identifies speakers and writes summaries on the computer, offline after a one-time model download.** The site lists Windows 10 and 11, a separate native build for Snapdragon (ARM64) laptops, a free plan with a daily audio limit, and Zoom, Teams and Google Meet by name.',
      skip: 'Skip it if you want open-source code, because the site names no licence for the app. The site says the default model depends on your PC, Whisper Large v3 Turbo with a 6 GB graphics card and 16 GB of memory and Whisper Small otherwise, and that its offline mode, which blocks update and licence checks, is a Pro feature.',
    },
    {
      slug: 'aloe-scribe',
      role: 'Paid App With a One-Time Licence and Stated Windows Needs',
      bestFor: 'Pay once, clear hardware list',
      why: '**Aloe Scribe records your microphone and the PC’s sound output on separate channels with no bot, and [the maker’s site](https://aloescribe.ai) says transcription, speaker identification and summaries run on the computer.** It names Teams, Zoom and Meet, offers a signed installer for 64-bit Windows 10 or 11, and says every feature is free during a trial before a one-time licence is needed, which includes a year of updates.',
      skip: 'Skip it if you want a free app or open-source code, or if your PC is small: the site lists 8 GB of memory as the minimum, a processor with AVX2 and four or more cores, and 8 GB of free disk space. Summaries go to whichever server you add, and the site says only a localhost address keeps them on the machine.',
    },
    {
      slug: 'talat',
      role: 'Paid Bot-Free App With a Small Installer and a Lifetime Option',
      bestFor: 'Simple install, lifetime option',
      why: '**talat captures both sides of a call on a Windows PC with no bot and no browser extension, and per [its site](https://talat.app) it records, transcribes, labels speakers and summarizes on the computer.** The site lists Windows 10 or later, names Zoom, Google Meet and Microsoft Teams, and says recording starts when a call begins in any app or browser.',
      skip: 'Skip it if you want a free app or open-source code: the site sells it after a free trial as a subscription or a lifetime purchase, and a personal licence covers three of your own computers. The site says the licence is checked in the background from time to time, and that cloud summaries are sent only if you pick a cloud provider.',
    },
    {
      slug: 'clearminutes',
      role: 'Per-User Installer and Microsoft Store Listing',
      bestFor: 'Store install, no admin rights',
      why: '**Clearminutes offers a signed per-user installer that needs no admin rights, plus a Microsoft Store listing, and per [its site](https://clearminutes.app) it captures system audio instead of joining the call.** The site names Zoom, Google Meet, Microsoft Teams and Webex, and says it transcribes with Whisper on the device and writes summaries with built-in local models, with cloud AI off by default.',
      skip: 'Skip it if you want open source or unlimited summaries without paying: the site names no software licence, and its free plan caps AI summaries each month, with speaker identification in the paid Pro tier. The site lists Windows 10 or later, 64-bit, and no other requirements.',
    },
    {
      slug: 'wafflenote',
      role: 'Many Call Apps, With Local or Cloud Chosen for Each Step',
      bestFor: 'Chat apps, choose local or cloud',
      why: '**Wafflenote records the sound of a call on your PC with no bot, and [the maker’s site](https://www.wafflenote.com) says you choose “This computer” or “Cloud” separately for the transcript, the notes and Ask.** It offers a signed installer for Windows 10 and 11 and names Zoom, Google Meet, Microsoft Teams, Slack, Webex, Discord, WhatsApp and Telegram.',
      skip: 'Skip it if you want every step to stay on the PC without checking settings: the site does not state the default, and says cloud mode sends the sound for transcription. It states no software licence, and its free tier covers only the first meetings before a Pro plan is needed.',
    },
    {
      slug: 'huiyi',
      role: 'Free Bot-Free Captions With Speaker Names on Windows',
      bestFor: 'Free captions on Windows',
      why: '**HuiYi is a free, Apache-2.0 meeting assistant that, according to its [README](https://github.com/LingyiChen-AI/huiyi), captures your microphone and the computer’s sound with no bot and runs speech recognition and speaker separation on the device by default.** It shows live captions and writes notes through an AI service you connect, which can be a local Ollama server. The README lists Windows 10 or 11 on x64, with a setup file that needs no administrator rights and a portable zip.',
      skip: 'Skip it if you want an iPhone or Linux app, which the [README](https://github.com/LingyiChen-AI/huiyi) does not list, or no security prompt on a Mac: the maker says the Mac build is not notarised. Check the settings too, because remote recognition, translation and AI notes send audio or text to the service you choose.',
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
      slug: 'voiceflow',
      role: 'Free Meeting Transcripts on Windows and Linux',
      bestFor: 'Free, MIT, Windows and Linux',
      why: '**VoiceFlow is a free, MIT-licensed app that, according to its [README](https://github.com/infiniV/VoiceFlow), records your microphone and the call sound apart and transcribes on your computer.** No account is needed. It is also a dictation app, and it can write a meeting summary through an AI service you connect, such as a local Ollama server.',
      skip: 'Skip it if you want summaries without connecting a model, or a finished Mac app: the maker calls macOS experimental and marks Windows and Linux with Hyprland as working. The installers are unsigned, and a cloud summary service receives the transcript.',
    },
  ],
  table: {
    title: 'Comparison of the 13 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Windows Version, Sound Capture, Price and Where the Work Runs',
    items: [
      '**Check your Windows version and hardware first.** The makers state their own limits: Yogurt names 64-bit Windows 10 (version 2004) or newer and 8 GB of memory, Aloe Scribe and AutoDoc name 8 GB, Meetily and Aloe Scribe a processor with AVX2, and Scrieb offers a native build for Snapdragon (ARM64) laptops.',
      '**Check how the app hears the call.** Yogurt, Meetily and Aloe Scribe record the microphone and the sound your PC plays, and AutoDoc labels the first “Me” and the second “Them”, so it tells your side from the call but not individual remote speakers.',
      '**Keep three ideas apart.** “Bot-free” means no recorder joins the call, “local” means the work runs on your own PC, and “offline” means it needs no connection once the models are downloaded. Wafflenote lets you choose per step, and Meetily can send transcript text to a cloud summary provider, so check the Runs column and each pick’s line.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; Aloe Scribe and talat ask for a licence after a free trial and offer a one-time option, while the Scrieb and Clearminutes free plans carry a daily or monthly limit.',
      '**Expect installer prompts and Windows permissions.** Yogurt and Aloe Scribe say Windows SmartScreen may warn, and Microsoft’s [guide to Windows microphone privacy](https://support.microsoft.com/en-us/windows/windows-camera-microphone-and-privacy-a83257bc-e990-d54a-d212-b5e41beba857) names the Microphone switches under Privacy & security (Privacy on Windows 10) that must be on for desktop apps.',
      '**Plan for disk space, model downloads and the update date.** AutoDoc names about 10 GB for the first local AI setup and Aloe Scribe up to 20 GB with its high-quality tier, so download models while you are online. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows Meeting-Notes Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged meeting notes and whose record lists Windows under platforms. Some of these apps are dictation or speech-to-text tools that also offer meeting transcripts, some offer Windows only as a beta, and some use an online engine by default, so read the review and the Runs column before you pick from it. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the speech and summary models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the Windows version, hardware and call apps they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, speed or summary quality.',
      'An app is only listed with its own PromptQuorum review, and notetakers built into video-call software are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing without checking the processor and memory.** Meetily and Aloe Scribe name a processor with AVX2, Yogurt, AutoDoc and Aloe Scribe name 8 GB of memory as the minimum, and a Snapdragon (ARM64) laptop needs the build the maker offers for it, so read the requirements on the maker’s page first.',
      '**Treating “bot-free” as “local”.** A bot-free app records on your own PC but can still send text or sound elsewhere: [Wafflenote’s site](https://www.wafflenote.com) says cloud mode sends the sound for transcription, and [Aloe Scribe’s site](https://aloescribe.ai) says a summary server that is not on localhost receives the transcripts.',
      '**Clicking through Windows warnings without reading them.** Download only from the maker’s own page or the Microsoft Store listing, and follow the maker’s own instruction: [Yogurt’s README](https://github.com/FrigadeHQ/yogurt) tells you to confirm the publisher before you choose Run anyway.',
      '**Leaving the microphone switched off in Windows.** If an app hears nothing, open Settings > Privacy & security > Microphone (Privacy > Microphone on Windows 10) and check that microphone access and the switch for desktop apps are on, as [Microsoft’s guide](https://support.microsoft.com/en-us/windows/windows-camera-microphone-and-privacy-a83257bc-e990-d54a-d212-b5e41beba857) describes.',
      '**Expecting every app to name each speaker.** AutoDoc labels only “Me” and “Them” according to its site, and Meetily and Clearminutes list speaker identification in their paid tiers; Yogurt says its speaker names come from Zoom, Teams and Meet.',
      '**Recording other people without telling them.** A bot-free app shows nobody that it is recording, and AutoDoc records the screen as well, so tell participants and get consent where the law requires it, because rules on recording calls differ by country. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI meeting notes app for Windows?', a: 'It depends on how you want to install and pay. Yogurt is the free, MIT-licensed pick, AutoDoc the free open-source app that also records the screen, Meetily the one with local Ollama summaries, and Aloe Scribe and talat the paid apps with a one-time option. The picks above give the reason for each.' },
      { q: 'Which of these apps work with Teams, Zoom and Google Meet?', a: 'According to their makers, Yogurt detects Zoom, Teams and Google Meet calls, and AutoDoc, Scrieb, Aloe Scribe, talat, Clearminutes and Wafflenote name those three too, and several add Webex, Slack or Discord. Meetily’s README says it supports multiple meeting platforms and names none, so test one call before you rely on it.' },
      { q: 'Which of these meeting notes apps are free on Windows?', a: 'Yogurt and AutoDoc are free according to their makers, and Meetily has a free edition with a paid Pro tier. Scrieb, Clearminutes and Wafflenote have free plans or tiers with limits, Aloe Scribe and talat start with a free trial, and the Price column shows free, freemium or paid for every app. Check each review for limits. HuiYi is also listed as free.' },
      { q: 'Do I need a graphics card or a particular processor?', a: 'Not always. Yogurt’s README says it runs on the processor without a graphics card, and Aloe Scribe and Meetily name a processor with AVX2. Scrieb says its default transcription model depends on whether the PC has a 6 GB graphics card, and it offers a native build for Snapdragon laptops; for the others the makers list x64 or 64-bit Windows, so check the maker’s page for your PC.' },
      { q: 'Do these apps work without internet on Windows?', a: 'Usually once the models are downloaded, according to the makers. Aloe Scribe and Scrieb say they work offline after setup, AutoDoc calls itself offline after setup, and talat says transcription and summaries work offline while the licence is checked in the background. The Runs column shows Local or Hybrid; to check your own setup, switch the network off after the download and record a short test call.' },
      { q: 'Do I need a separate app if Teams, Zoom or Meet already offer notes?', a: 'Those features belong to the call software and its settings, and they are not in the directory, so PromptQuorum did not compare them. The apps here run on your own PC outside the call software, without a bot joining, and they work for any call app the maker supports. Typing by voice is a different job: see the [Windows dictation list](/power-local-llm/best-offline-dictation-apps-for-windows).' },
      { q: 'Do I need to tell people I am recording?', a: 'Often, but it depends on where you and the participants are: rules on recording calls differ by country, and some require everyone to agree. A bot-free app shows nobody that it is recording, so tell participants and get consent where the law requires it. PromptQuorum gives no legal advice; check the rules that apply to you.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Microsoft’s guide to Windows camera, microphone and privacy](https://support.microsoft.com/en-us/windows/windows-camera-microphone-and-privacy-a83257bc-e990-d54a-d212-b5e41beba857): the microphone switches mentioned in the how-to list.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): the parent list with picks for Mac, Windows, phones and a server.',
      '[Best Local AI Meeting Notes Apps for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone), [for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) and [open source](/power-local-llm/best-local-ai-meeting-notes-apps-open-source): the sibling lists for other devices and for open-source apps.',
      '[Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows) and [Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): the neighbour lists for recordings and for typing by voice.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): notes apps that work with local models, a different job from recording a call.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): the wider list of local AI apps for a Windows PC.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Meeting notes', 'Windows', 'Speech recognition'],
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
  slug: 'best-local-ai-meeting-notes-apps-for-windows',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-meeting-notes-apps',
  roundup: { cats: ['meeting-notes'], plat: 'win', exclude: ['audioscript', 'blitztext', 'hex', 'hovor', 'voibe', 'loyal-ai', 'openscribe', 'cicada', 'vexa', 'diariz'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
