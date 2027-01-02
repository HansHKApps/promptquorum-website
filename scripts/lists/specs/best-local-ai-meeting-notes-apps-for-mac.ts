import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-meeting-notes-apps-for-mac/de'
import { copy as fr } from './best-local-ai-meeting-notes-apps-for-mac/fr'
import { copy as ja } from './best-local-ai-meeting-notes-apps-for-mac/ja'
import { copy as zh } from './best-local-ai-meeting-notes-apps-for-mac/zh'
import { copy as es } from './best-local-ai-meeting-notes-apps-for-mac/es'
import { copy as pt } from './best-local-ai-meeting-notes-apps-for-mac/pt'
import { copy as ar } from './best-local-ai-meeting-notes-apps-for-mac/ar'
import { copy as ko } from './best-local-ai-meeting-notes-apps-for-mac/ko'

// Sub-list of best-local-ai-meeting-notes-apps (wave 3): "which meeting notes app should I install on a Mac?"
// Meeting notes = record a call or a room, get a transcript and a summary back. Typing by voice is the dictation list, plain recordings the speech-to-text list.
// Picks chosen for the Mac: macOS version and Apple silicon, how the call audio is captured without a bot, calendar and menu bar, price type; each verified on the maker's own page on 2026-12-26.
// Not picked but in the table: Yogurt, Meetily, Clearminutes (picks of the all-devices or Windows list), StenoAI, Anarlog, LocalBrief, Basil, Vocatim, Scrieb, Wafflenote, Doodlenote, Minutes, Note67, AutoDoc and others.
// Excluded from the table as not Mac meeting-notes apps (dictation, subtitles, STT tooling, server/bot hosting, medical scribe, screen memory): blitztext, hovor, enviouswispr, speakoflow, loyal-ai, openscribe, audioscript, cicada, transcriptionsuite, diariz, vexa, memo-ai, perfect-memory.
export const en: ListCopy = {
  title: 'Best Local AI Meeting Notes Apps for Mac: 15 Picks for Calls and Summaries',
  seoTitle: 'Best Local AI Meeting Notes Apps for Mac: 15 Picks',
  metaDescription: 'Fifteen Mac apps that record calls without a bot and write transcripts and summaries: talat, Biscotti, Humla and more. macOS version, price and licence.',
  twitterDescription: 'Which meeting notes app should you install on a Mac? Fifteen picks that record calls without a bot, by macOS version, calendar, menu bar and price type, with facts from the app records.',
  intro: 'Fifteen apps cover the main ways to record a call and get a transcript and notes on a Mac: {app:kea-voice}, {app:local-transcriber}, {app:oats}, {app:huiyi}, {app:talat}, {app:meeting-transcriber}, {app:biscotti}, {app:humla}, {app:dicta-actnow}, {app:muesli}, {app:openoats}, {app:aloe-scribe}, {app:ghosty-notes} and {app:prokoll}. This list is picked for the Mac: which macOS version and chip each app needs, how it captures the audio of a call, and whether it offers calendar integration or a menu bar item, as the makers describe it. For every device see the [meeting notes list for all devices](/power-local-llm/best-local-ai-meeting-notes-apps), for typing by voice the [dictation list for Mac](/power-local-llm/best-offline-dictation-apps-for-mac), and for turning a recording into text the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac). Price type, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed meeting-notes apps whose record names Mac. Also picked: {app:voxstudio}.',
  audience: 'Mac users who want to record calls, interviews and lectures and get a transcript and notes without a recorder bot joining the call',
  readTime: '9 min read',
  primaryTerm: 'local AI meeting notes apps for Mac',
  targetKeywords: ['meeting notes app mac offline', 'ai meeting notes mac no bot', 'record zoom call mac transcribe locally', 'mac meeting transcription app on-device', 'private meeting notes app mac', 'best ai note taker mac', 'meeting recorder mac menu bar', 'apple silicon meeting notes app'],
  leadAnswerBlock: '**Start with talat for calendar reminders and a lifetime option, or Biscotti for a free app: according to their makers, both record a call on an Apple silicon Mac without a bot.** For recording on a phone, use the [iPhone list](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone).',
  quickAnswer: {
    question: 'What is the best local AI meeting notes app for Mac?',
    answer: 'It depends on your macOS version and on what you need around the recording. talat suits people who want calendar reminders and a lifetime option, Biscotti is a free app with calendar-based speaker matching, and Meeting Transcriber and OpenOats offer a menu bar item. Humla is an open-source option that can work offline with Ollama, Muesli adds dictation, and Dicta and Aloe Scribe sell a one-time licence.',
    bullets: [
      'Calendar reminders and meeting names: talat (Apple, Google and Outlook calendars), Biscotti (calendars in Apple Calendar), Muesli (macOS Calendar or Google Calendar).',
      'A menu bar item: Meeting Transcriber and OpenOats; Dicta lets you show or hide its menu bar icon.',
      'Free: Meeting Transcriber, Biscotti, Humla, Muesli and OpenOats. One-time licence: Dicta and Aloe Scribe. talat lists a lifetime option.',
      'Older Macs: Aloe Scribe and Humla list macOS 13, Meeting Transcriber, Muesli, OpenOats and HuiYi list macOS 14.2, and talat, Biscotti, Dicta and Prokoll list macOS 15; apart from HuiYi, which also lists Intel, the makers list Apple silicon only.',
      'A recorder on a phone is an iPhone job: see the [meeting notes list for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone). Typing by voice and plain recordings are different jobs: see the [dictation list for Mac](/power-local-llm/best-offline-dictation-apps-for-mac) and the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Fifteen Mac meeting-notes apps are picked by macOS version, call capture, calendar, menu bar and price type, with platforms, price type and licence read from each app’s directory record.',
    plain: 'A meeting-notes app records a call, writes a transcript and then a summary with decisions or action items. “Local” means the app does that work on your own Mac instead of a web service, and “bot-free” only means that no recorder joins the call. Some apps also offer optional online features, so check the Runs column.',
    items: [
      'Calendar reminders and a lifetime option: {app:talat}. Free with calendar-based speaker matching: {app:biscotti}.',
      'A menu bar item: {app:meeting-transcriber} and {app:openoats}. Open source with an offline mode: {app:humla}.',
      'Notes your coding agent can search through MCP: {app:ghosty-notes}.',
      'Notes in nine languages, Nordic ones included, written on the Mac: {app:prokoll}.',
      'One-time licence: {app:dicta-actnow} and {app:aloe-scribe}. Free, with dictation in the same app: {app:muesli}.',
      'A recorder on a phone is an iPhone job and has its own list: see the [meeting notes list for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone).',
      'Typing by voice and plain recordings are different jobs and have their own lists: see the [dictation list for Mac](/power-local-llm/best-offline-dictation-apps-for-mac) and the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac).',
      'Captions with speaker names on Mac, Windows and Android: {app:huiyi} (free, Apache-2.0).',
      'Japanese minutes checked against the audio: {app:kea-voice} (Mac and Windows).',
      'Free, open-source transcripts with a term list: {app:local-transcriber}.',
      'Menu bar recorder with a Local mode you switch on: {app:oats} (MIT).',
      '{app:voxstudio}: bot-free recording on the Mac; summaries need a local or cloud AI model.',
  ],
  },
  which: {
    title: 'Check macOS and Apple Silicon First, Then Pick by Calendar, Menu Bar and Price',
    text: '**Check your macOS version and chip first, then choose by calendar, menu bar item and how you want to pay.** This page covers the Mac; the [list for all devices](/power-local-llm/best-local-ai-meeting-notes-apps) has the full spread, and the lists for [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone), [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows) and [open source](/power-local-llm/best-local-ai-meeting-notes-apps-open-source) cover the rest. Each line below names the app to try first.',
    items: [
      '**An older Mac:** {app:aloe-scribe} and {app:humla} list macOS 13 or later (Humla needs macOS 14 for call detection), {app:meeting-transcriber}, {app:muesli} and {app:openoats} list macOS 14.2 or later, and {app:talat}, {app:biscotti}, {app:dicta-actnow} and {app:prokoll} list macOS 15 or later.',
      '**Calendar reminders or meeting names:** {app:talat} lists Apple, Google and Outlook calendars, {app:biscotti} uses the calendars in Apple Calendar, {app:muesli} reads macOS Calendar or Google Calendar, and {app:dicta-actnow} and {app:openoats} can name a meeting after its calendar event.',
      '**Meeting notes your coding agent can search:** {app:ghosty-notes} describes a built-in MCP server, free on every plan, for Claude Code, Cursor (now Grok Build) or Codex.',
      '**Meetings in Swedish, Norwegian, Danish or Finnish on a Mac:** {app:prokoll} lists nine meeting languages, macOS 15 or later on Apple silicon and a yearly licence after the first free meeting.',
      '**A menu bar item:** {app:meeting-transcriber} sits in the menu bar, {app:openoats} starts from a menu bar icon or a shortcut, and {app:dicta-actnow} lets you show or hide its menu bar icon.',
      '**Free and open source:** {app:meeting-transcriber}, {app:humla} and {app:openoats} are MIT licensed according to their sites, {app:muesli} links its source on GitHub, and {app:biscotti} is free but source-available rather than open source.',
      '**Pay once:** {app:dicta-actnow} and {app:aloe-scribe} sell a one-time licence after a free trial, and {app:talat} lists a lifetime option next to monthly and yearly plans.',
      '**Summaries the makers say stay on the Mac by default:** {app:talat}, {app:biscotti}, {app:dicta-actnow}, {app:aloe-scribe} and {app:humla} in its on-device mode; according to its site, a new install of {app:meeting-transcriber} writes no summary until you choose a local model or a cloud service.',
      '**Free live captions with speaker names, on Intel Macs too:** {app:huiyi}.',
      '**Meetings that need minutes in Japanese:** {app:kea-voice}, free for personal use up to 45 minutes per meeting.',
      '**Recordings full of names and specialist terms, free:** {app:local-transcriber}.',
      '**Open-source menu bar recorder on Apple silicon:** {app:oats}, with Local mode selected.',
      '**Meetings recorded without a bot that you later cut into video:** {app:voxstudio}.',
  ],
  },
  picks: [
    {
      slug: 'talat',
      role: 'Calendar-Aware Call Recorder With a Lifetime Option',
      bestFor: 'Calendars, remembered voices, trial',
      why: '**talat is a Mac and Windows note-taker that, according to [its site](https://talat.app), records both sides of a call without a meeting bot and transcribes and identifies speakers on your computer.** The site lists macOS 15 or later on Apple silicon, names Zoom, Google Meet, Microsoft Teams and FaceTime, says it reminds you before calls and uses Apple, Google or Outlook calendar events to name meetings and attendees, and describes summaries from a built-in model by default, with a cloud model on your own key or a local tool such as Ollama as options.',
      skip: 'Skip it if you want free software after the trial or an Intel Mac: the [site](https://talat.app) describes a free trial followed by monthly, yearly or lifetime plans and lists macOS 15 or later on Apple silicon. It does not describe a menu bar item.',
    },
    {
      slug: 'meeting-transcriber',
      role: 'Free Menu Bar Recorder With On-Device Transcription',
      bestFor: 'Menu bar, free, MIT licence',
      why: '**Meeting Transcriber is a free, MIT-licensed Mac menu bar app that, according to [its site](https://meetingtranscriber.app), captures the audio of Teams, Zoom or Webex calls as a track separate from your microphone, with no bot.** The site lists macOS 14.2 or later on Apple silicon (M1 or newer), says transcription with WhisperKit or Parakeet and speaker separation run on the Mac, says it remembers voices across meetings, and says it needs no account.',
      skip: 'Skip it if you want summaries on the Mac without setup, or calendar integration: the [site](https://meetingtranscriber.app) says a new install writes no summary until you choose a provider, and a local model needs an OpenAI-compatible endpoint. The site does not mention a calendar, says Google Meet in a browser is off until you enable it and says speaker separation on noisy calls with many speakers is still hit and miss.',
    },
    {
      slug: 'biscotti',
      role: 'Free Recorder With Calendar-Based Speaker Matching',
      bestFor: 'Free, Apple Calendar, speaker names',
      why: '**Biscotti is a free Mac meeting recorder that, according to [its site](https://biscottiapp.com), records your microphone and the Mac’s system audio from any meeting app, so nothing joins the call.** The site lists Apple silicon and macOS 15 or later with 16 GB of memory recommended, says recording, transcription and AI run on the Mac and work offline after the models are downloaded, and says it uses the calendars in Apple Calendar for meeting-start notifications and to match speakers to names.',
      skip: 'Skip it if you want open source or an older Mac: the [site](https://biscottiapp.com) calls its PolyForm Perimeter licence source available, not open source, and lists macOS 15. The site also says that a cloud assistant you connect through its optional MCP setting, which is off by default, sends what it reads to its own model provider.',
    },
    {
      slug: 'humla',
      role: 'Open-Source Notepad With Call Detection and Optional Ollama',
      bestFor: 'Open source, offline with Ollama',
      why: '**Humla is a free, MIT-licensed Mac notepad that, according to [its site](https://humla.team), records your microphone and the call’s audio as two streams on the Mac, with no bot.** The site lists Apple silicon with macOS 13 or later, says call detection needs macOS 14, says it offers to take notes when a Zoom, Teams, FaceTime or browser call starts using the microphone, and says its fully on-device mode runs transcription, speaker labels and summaries locally, with offline chat through Ollama.',
      skip: 'Skip it if you want calendar integration, an Intel Mac or Windows: the [site](https://humla.team) does not mention a calendar and lists Windows and Intel as not yet supported. It says cloud engines are optional with your own keys, and that speaker labels are most reliable up to about six voices.',
    },
    {
      slug: 'dicta-actnow',
      role: 'One-Time Licence With Models Running on Apple Silicon',
      bestFor: 'Pay once, seven export formats',
      why: '**Dicta is a one-time-licence Mac app that, according to [its site](https://actnow.dev/dicta), records a meeting app’s audio and your microphone and runs every model on the Mac with MLX.** The site lists macOS 15 or later on Apple silicon, says recording starts shortly after Zoom, Teams, Slack, Discord or Webex begin using the microphone and asks first for browser calls, says the Dock and menu bar icons can be shown or hidden separately, and says an optional calendar connection names the meeting after its event. It lists seven export formats, including SRT, Markdown and PDF.',
      skip: 'Skip it if you want a free or open-source app: the [site](https://actnow.dev/dicta) describes a free trial and then a one-time licence priced by the number of Macs, and the app is closed source. It also recommends 16 GB of memory, with 8 GB working for lighter models.',
    },
    {
      slug: 'muesli',
      role: 'Free Open-Source Recorder With Google and Mac Calendars',
      bestFor: 'Free, calendars, dictation too',
      why: '**Muesli is a free Mac app for dictation and meeting transcription that, according to [its site](https://muesli.works), captures your computer’s audio with no meeting bot and defaults to on-device transcription.** The site lists an Apple silicon Mac with macOS 14.2 or later, says meeting capture needs the Screen and System Audio Recording permission, says upcoming meetings come from macOS Calendar or Google Calendar, and says transcripts and notes are stored locally by default.',
      skip: 'Skip it if you need speaker names or a summary that never leaves the Mac: the [site](https://muesli.works) does not mention speaker labels, and says optional hosted dictation sends audio while optional hosted cleanup and summaries send text to the provider you select.',
    },
    {
      slug: 'openoats',
      role: 'Menu Bar Recorder That Writes One Markdown File',
      bestFor: 'Menu bar, shortcut, Markdown file',
      why: '**OpenOats is a free, MIT-licensed Mac meeting recorder that, according to [its site](https://openoats.com), records your microphone and the Mac’s audio as two separate tracks with Zoom, Google Meet, Teams, FaceTime and anything else that plays sound.** The site lists macOS 14.2 or later on Apple silicon, says you can start from the menu bar icon or a keyboard shortcut, says transcription runs on the Mac by default after you press Stop, and says each meeting becomes a Markdown file in a folder you choose.',
      skip: 'Skip it if you want live transcription or named remote speakers: the [site](https://openoats.com) says version 2.0 removed live transcription and that transcript labels are only You and Them. Notes use a model you choose, local through Ollama, LM Studio, MLX or llama.cpp, or cloud on your own key.',
    },
    {
      slug: 'aloe-scribe',
      role: 'Trial, Then a One-Time Licence, With Notes as Markdown Files',
      bestFor: 'Pay once, no account, Markdown',
      why: '**Aloe Scribe is a Mac and Windows note-taker that, according to [its site](https://aloescribe.ai), captures your microphone and the call on separate channels from any app that plays sound, with no bot.** The site lists Apple silicon (M1 or later) with macOS 13 or newer and 16 GB of memory recommended, says transcription, speaker naming and the summary from a language model run on your computer, says notes are Markdown files in a folder you choose, and says there is no account and no telemetry.',
      skip: 'Skip it if you want calendar integration or a free app after the trial: the [site](https://aloescribe.ai) does not mention a calendar and describes a free trial, then a one-time licence that includes a year of updates, with paid yearly renewals for later ones. The site says the app goes online only to download models, check for updates or reach a server you add.',
    },
    {
      slug: 'ghosty-notes',
      role: 'Free Recorder With a Built-In MCP Server for Coding Agents',
      bestFor: 'Markdown notes, MCP, free plan',
      why: '**Ghosty Notes is a Mac note-taker that, according to [its site](https://ghostynotes.app), records the call’s audio and your microphone with no bot and transcribes on the Mac with a built-in Parakeet model.** The site lists Apple silicon (M1 or later), says notes are plain Markdown files in a folder you choose, and describes a built-in MCP server, free on every plan, that lets Claude Code, Cursor (now Grok Build) or Codex search your meetings.',
      skip: 'Skip it if you want summaries without setup, open source or a Windows PC: the [site](https://ghostynotes.app) says summaries need a model you connect, such as LM Studio, Ollama or your own API key, it shows no source code or licence, and its pricing page says there is no Windows build yet. It lists a free plan with no account and a paid Pro plan that adds Google and Outlook calendar sync.',
    },
    {
      slug: 'prokoll',
      role: 'Nine-Language Notes Written on the Mac, First Meeting Free',
      bestFor: 'Nine languages, Nordic ones, no account',
      why: '**Prokoll is a Mac meeting notes app that, according to [its site](https://prokoll.com/en/), records your microphone and the sound your Mac plays, transcribes with who said what and writes the summary, decisions and action points on the Mac, with no bot in the call and no account.** The site lists Apple silicon (M1 or later) with 16 GB of memory and macOS 15 or later, nine meeting languages including Swedish, Norwegian, Danish and Finnish, and says your first meeting is free.',
      skip: 'Skip it if you want a one-time price, open source or a meeting that switches languages: the [site](https://prokoll.com/en/pricing/) describes a yearly licence per Mac after the first meeting, it shows no source code, and each meeting is transcribed in one language. The maker says the transcript appears as people talk, but speaker names and notes come only after you stop the recording.',
    },
    {
      slug: 'huiyi',
      role: 'Free Bot-Free Captions With Speaker Names, Apple Silicon and Intel',
      bestFor: 'Speaker names, Intel too',
      why: '**HuiYi is a free, Apache-2.0 meeting assistant that, according to its [README](https://github.com/LingyiChen-AI/huiyi), captures your microphone and the computer’s sound with no bot and runs speech recognition and speaker separation on the device by default.** It shows live captions and writes notes through an AI service you connect, which can be a local Ollama server. The README lists macOS 14.2 or later on Apple silicon and Intel and says no virtual audio driver is needed to capture the call.',
      skip: 'Skip it if you want an iPhone or Linux app, which the [README](https://github.com/LingyiChen-AI/huiyi) does not list, or no security prompt on a Mac: the maker says the Mac build is not notarised. Check the settings too, because remote recognition, translation and AI notes send audio or text to the service you choose.',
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
      slug: 'oats',
      role: 'Open-Source Menu Bar Recorder With a Local Mode',
      bestFor: 'Menu bar, local mode',
      why: '**OATS is a free, MIT-licensed menu bar app that, according to its [README](https://github.com/ariso-ai/oats), records meetings without a bot and returns a transcript with speaker names, a summary and action items.** In its Local mode, recording, transcription, speaker labels and notes run offline.',
      skip: 'Skip it unless you are ready to choose the mode yourself: the default backend is Ariso’s cloud, which receives your audio. Local mode is not multi-language according to the README, the Mac app needs Apple silicon and macOS 14 or newer, and the Windows version is a release preview.',
    },
    {
      slug: 'voxstudio',
      role: 'Bot-Free Recording With Live Notes',
      bestFor: 'Meetings plus video editing',
      why: '**VoxStudio records Zoom, Meet and Teams calls on your Mac without a bot, according to [its maker](https://voxstudio.me/features/meeting-recorder-mac), and shows live text and notes.** Transcription and speaker labels run on the Mac; summaries use the AI model you configure.',
      skip: 'Skip it if you want unlimited free live text or an open-source app: the free tier shows live transcript for the first 15 minutes of each recording, and with a cloud AI service the transcript text goes to that provider. The visible Meet Bot is a paid cloud feature.',
    },
  ],
  table: {
    title: 'Comparison of the 15 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by macOS Version, Call Capture and Where the Work Runs',
    items: [
      '**Check macOS and the chip first.** The makers list Apple silicon for all fifteen picks, and only HuiYi also names Intel Macs: Aloe Scribe and Humla list macOS 13, Meeting Transcriber, Muesli, OpenOats and HuiYi list macOS 14.2, and talat, Biscotti, Dicta and Prokoll list macOS 15. The Apple menu, About This Mac, shows yours.',
      '**Expect a permission prompt for system audio.** Capturing the other side of a call without a bot needs a macOS permission: Meeting Transcriber asks for microphone and system audio recording, Muesli for Screen and System Audio Recording, and Biscotti for microphone, system audio and calendar access. Grant them in System Settings, Privacy and Security.',
      '**Separate the four jobs.** Capture, transcription, summary and storage can each run in a different place: Meeting Transcriber transcribes on the Mac and sends the transcript to a cloud service only if you choose one for the summary, Humla and Muesli list optional hosted engines, and an assistant you connect through MCP, which Biscotti and Dicta describe, sends what it reads to its own provider. The Runs column shows Local or Hybrid.',
      '**Test with Wi-Fi off before the first real call.** Download the models while you are online, switch Wi-Fi off, record a short test and check that a transcript and summary still appear; Biscotti and talat say theirs work offline, and Aloe Scribe and Dicta say they go online only for a few listed tasks such as model downloads and update checks.',
      '**Decide whether calendar and menu bar matter.** talat, Biscotti, Muesli and Dicta list calendar support, Meeting Transcriber and OpenOats a menu bar item; if neither matters to you, choose by price type.',
      '**Check speakers and exports.** talat and Aloe Scribe let you name voices and recognise them later, Meeting Transcriber says it remembers voices across meetings, and OpenOats labels only You and Them; exports range from OpenOats’ single Markdown file to Dicta’s seven formats. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Meeting-Notes Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged meeting notes and whose record lists Mac under platforms, except tools that are mainly for dictation, subtitles, server hosting or medical notes. It can still contain apps that mix meeting notes with dictation and apps with optional online modes, so read the Runs column and the review before you pick from it. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price type, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself, and the speech models an app downloads carry their own licences.',
      'The picks follow each maker’s website, linked in the picks, including the macOS version, chip, calendar and menu bar details as the maker describes them. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, speed or summary quality.',
      'An app is only listed with its own PromptQuorum review, and the built-in Voice Memos app and notetakers inside video-call software are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming “no bot” means “nothing leaves the Mac”.** Capture without a bot says only that no recorder joins the call; [Meeting Transcriber’s site](https://meetingtranscriber.app) says choosing the Claude CLI for summaries sends the transcript text to a cloud model, and [Muesli’s site](https://muesli.works) lists optional hosted engines. Check the Runs column and each pick’s line.',
      '**Installing on an Intel Mac or an old macOS.** Apart from HuiYi, which also lists Intel, the makers list Apple silicon, and the macOS minimums run from 13 to 15, so open the Apple menu, About This Mac before you install.',
      '**Skipping the system-audio permission.** Capturing the other side of a call needs it: [Meeting Transcriber’s site](https://meetingtranscriber.app) lists it as required, and [Muesli’s site](https://muesli.works) names the Screen and System Audio Recording permission. Grant it in System Settings, Privacy and Security.',
      '**Trusting the offline claim without a test.** Download the models while you are online, switch Wi-Fi off and record a short test meeting before you depend on the app.',
      '**Connecting an AI assistant without reading what it sends.** [Biscotti’s site](https://biscottiapp.com) and [Dicta’s site](https://actnow.dev/dicta) say a cloud assistant you connect sends what it reads to its own model provider, so connect one only for notes you are happy to share.',
      '**Recording without telling people.** An app that joins no call shows nobody that it is recording, so tell participants and get consent where the law requires it, because rules on recording differ by country and some require everyone to agree. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI meeting notes app for Mac?', a: 'It depends on your macOS version and on what you need around the recording. talat suits people who want calendar reminders and a lifetime option, Biscotti is a free app with calendar-based speaker matching, and Meeting Transcriber and OpenOats offer a menu bar item. Humla is the open-source option with an offline mode, Muesli adds dictation, and Dicta and Aloe Scribe sell a one-time licence; the picks above give the reason for each.' },
      { q: 'Do these meeting notes apps run on an Intel Mac?', a: 'According to its README, HuiYi runs on Intel Macs as well as Apple silicon; the other thirteen picks name no Intel support: Meeting Transcriber says Intel Macs are not supported because transcription runs on the Neural Engine, and Humla lists Intel as not yet supported. The macOS minimums run from macOS 13 for Aloe Scribe and Humla to macOS 15 for talat, Biscotti, Dicta and Prokoll.' },
      { q: 'How do these apps record a call without a bot?', a: 'They capture the Mac’s own audio instead of joining the meeting as a participant. Meeting Transcriber names the audio-capture interface that shipped with macOS 14.2, and talat, Humla, Aloe Scribe and OpenOats describe recording the microphone and the call audio as separate streams, channels or tracks. That needs a macOS permission, and because no recorder appears in the call, you should tell the participants.' },
      { q: 'Which of these Mac apps are free or a one-time purchase?', a: 'Meeting Transcriber, Biscotti, Humla, Muesli and OpenOats are free according to their sites. Dicta and Aloe Scribe sell a one-time licence after a free trial, and talat lists a lifetime option next to monthly and yearly plans; the Price column shows free, freemium or paid. HuiYi is also listed as free.' },
      { q: 'Do these meeting notes apps work without internet?', a: 'Usually after a download: the apps fetch speech and AI models on first use. Biscotti and talat say theirs work offline, and Aloe Scribe and Dicta say they go online only for a few listed tasks such as downloading models and checking for updates. The Runs column shows Local or Hybrid; to check your own setup, switch Wi-Fi off after the download and record a short test.' },
      { q: 'Do the iPhone meeting apps also run on a Mac?', a: 'Some do. The makers of Basil, LocalBrief and Vocatim describe Mac apps that capture the audio of calls on the Mac without a bot, and the three appear in the table below; for a recorder on the phone see the [meeting notes list for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone).' },
      { q: 'Do I need to tell people I am recording?', a: 'Often, but it depends on where you and the participants are: rules on recording differ by country, and some require everyone to agree. An app that joins no call shows nobody that it is recording, so tell participants and get consent where the law requires it. PromptQuorum gives no legal advice; check the rules that apply to you.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): the parent list with picks for Mac, Windows, Linux, phones and a server.',
      '[Best Local AI Meeting Notes Apps for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone), [for Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows) and [open source](/power-local-llm/best-local-ai-meeting-notes-apps-open-source): the sibling lists for other devices and for open-source code.',
      '[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) and [Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac): the neighbour lists for turning a recording into text and for typing by voice.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): where to keep and search the notes once the call is written up.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): for live captions of system audio and video translation instead of meeting notes.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Meeting notes', 'Mac', 'Speech recognition'],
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
  slug: 'best-local-ai-meeting-notes-apps-for-mac',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-meeting-notes-apps',
  roundup: { cats: ['meeting-notes'], plat: 'mac', exclude: ['blitztext', 'hovor', 'enviouswispr', 'speakoflow', 'loyal-ai', 'openscribe', 'audioscript', 'cicada', 'transcriptionsuite', 'diariz', 'vexa', 'memo-ai', 'perfect-memory'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
