import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-meeting-notes-apps/de'
import { copy as fr } from './best-local-ai-meeting-notes-apps/fr'
import { copy as ja } from './best-local-ai-meeting-notes-apps/ja'
import { copy as zh } from './best-local-ai-meeting-notes-apps/zh'
import { copy as es } from './best-local-ai-meeting-notes-apps/es'
import { copy as pt } from './best-local-ai-meeting-notes-apps/pt'
import { copy as ar } from './best-local-ai-meeting-notes-apps/ar'
import { copy as ko } from './best-local-ai-meeting-notes-apps/ko'

// List #10 (wave 1): meeting notes. Question answered: "which app should I pick to record a meeting and get a transcript and summary on my own device?"
// Typing by voice belongs to the dictation list and plain recordings to the speech-to-text list; this page is for capturing a call or a meeting.
// Picks cover Mac, Windows, Linux, iPhone, Android and a self-hosted server; the all-apps table is the `meeting-notes` tag only.
export const en: ListCopy = {
  title: 'Best Local AI Meeting Notes Apps: 11 Picks for Mac, Windows, Phone and Server',
  seoTitle: 'Best Local AI Meeting Notes Apps for Mac, Windows, Phone',
  metaDescription: 'Eleven local AI meeting notes apps that record, transcribe and summarize on your own device: Yogurt, Meetily, StenoAI and more. Price, platforms, licence.',
  twitterDescription: 'Which meeting notes app should you pick? Eleven apps that record, transcribe and summarize meetings on your own device, by platform and need, with price and licence from the app records.',
  intro: 'Eleven apps cover the main ways to record a meeting and get a transcript and summary on your own computer or phone instead of in a cloud service: {app:huiyi}, {app:yogurt}, {app:meetily}, {app:stenoai}, {app:anarlog}, {app:talat}, {app:clearminutes}, {app:viska}, {app:diariz}, {app:ghosty-notes} and {app:prokoll}. This list is for meetings, which means capturing a call or a room and getting notes back; for typing by voice see the [dictation list](/power-local-llm/best-offline-dictation-apps), and for turning any recording into text see the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged meeting notes.',
  audience: 'People who want to record meetings, calls and interviews and get a transcript and a summary without sending the audio to a cloud notetaker',
  readTime: '8 min read',
  primaryTerm: 'local AI meeting notes apps',
  targetKeywords: ['local ai meeting notes', 'offline meeting transcription app', 'ai meeting notes without bot', 'open source ai meeting notes', 'private meeting transcription', 'meeting notes app for mac', 'meeting transcription app for windows', 'on-device meeting notes'],
  leadAnswerBlock: '**For most people, install Yogurt: it is free, MIT-licensed and, according to its maker, records, transcribes and summarizes meetings on your own Mac, Windows PC or Linux computer with no bot in the call.** On an iPhone pick Clearminutes, on Android Viska, for a shared server Diariz.',
  quickAnswer: {
    question: 'What is the best local AI meeting notes app?',
    answer: 'It depends on your device and on whether you want your own notes or an automatic summary. Yogurt is the free all-round pick for Mac, Windows and Linux, Meetily and StenoAI write summaries with a local Ollama model, and Anarlog suits people who type their own notes during the call. Clearminutes and Viska cover phones, and Diariz is the self-hosted server.',
    bullets: [
      'Mac, Windows, Linux, free: Yogurt (MIT licence, no account according to its README).',
      'Windows, Mac or Linux with Ollama summaries: Meetily (free edition, paid Pro tier). Apple Silicon Mac: StenoAI (free).',
      'Your own notes plus an AI summary: Anarlog (open source, local or cloud for each step).',
      'Paid, with a one-time option: talat (Mac and Windows). Phones: Clearminutes (iPhone, Mac, Windows) or Viska (iPhone and Android).',
      'Teams with their own server: Diariz (self-hosted, speaker labels). Typing by voice and plain recordings are different jobs: see the [dictation list](/power-local-llm/best-offline-dictation-apps) and the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven meeting-notes apps are picked by device and need, with price, platforms and licence read from each app’s directory record.',
    plain: 'A meeting-notes app records a call or a meeting, writes a transcript and then a summary with notes or action items. “Local” means the app does that work on your own computer or phone instead of a web service, while “bot-free” only means that no recorder joins the call. Some apps also offer optional online engines, so check the Runs column.',
    items: [
      'Free app for most people: {app:yogurt} (Mac, Windows, Linux).',
      'Summaries with a local Ollama model: {app:meetily} (Windows, Mac, Linux) or {app:stenoai} (Apple Silicon Mac). Your own notes plus a summary: {app:anarlog}.',
      'Notes your coding agent can search through MCP: {app:ghosty-notes}.',
      'Notes in nine languages, Nordic ones included, written on the Mac: {app:prokoll}.',
      'Paid: {app:talat} (Mac and Windows, one-time option) and {app:viska} (iPhone and Android, one-time purchase). Mixed: {app:clearminutes} (iPhone, Mac, Windows, free plan with a monthly cap on AI summaries).',
      'Self-hosted for a team: {app:diariz} (Docker, speaker labels).',
      'Dictation (typing by voice) and plain recordings are different jobs and have their own lists: see the [dictation list](/power-local-llm/best-offline-dictation-apps) and the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
      'Captions with speaker names on Mac, Windows and Android: {app:huiyi} (free, Apache-2.0).',
    ],
  },
  which: {
    title: 'Pick by Device First, Then by Price and Who Writes the Notes',
    text: '**Pick by device first, then by how you want to pay and who writes the notes.** Each line names the app to try first.',
    items: [
      '**Free app on a Mac, Windows PC or Linux computer:** {app:yogurt}.',
      '**Windows, Mac or Linux with a local Ollama model for summaries:** {app:meetily}. **Apple Silicon Mac, free:** {app:stenoai}.',
      '**Meeting notes your coding agent can search:** {app:ghosty-notes} describes a built-in MCP server, free on every plan, for Claude Code, Cursor (now Grok Build) or Codex.',
      '**Meetings in Swedish, Norwegian, Danish or Finnish on a Mac:** {app:prokoll} lists nine meeting languages, macOS 15 or later on Apple silicon and a yearly licence after the first free meeting.',
      '**You type your own notes during the call:** {app:anarlog}.',
      '**Mac or Windows, paid with a one-time option:** {app:talat}.',
      '**iPhone with a Mac or Windows app:** {app:clearminutes}. **iPhone or Android, one-time purchase:** {app:viska}.',
      '**A shared server for a team, with speaker labels:** {app:diariz}.',
      '**Live captions with speaker names on desktop and Android, free:** {app:huiyi}.',
      '**A narrower list:** a separate list with its own picks exists for [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone), [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac), [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows) and [open-source apps](/power-local-llm/best-local-ai-meeting-notes-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'yogurt',
      role: 'Free All-Round App for Mac, Windows and Linux',
      bestFor: 'Free, no account',
      why: '**Yogurt is a free, MIT-licensed meeting notes app that records your microphone and the sound playing on your computer, with no bot in the call.** According to its maker it transcribes with Parakeet or Whisper and writes summaries with a local open-weight model, and its [README](https://github.com/FrigadeHQ/yogurt) says no account is needed. It runs on Mac, Windows and Linux, and the maker’s [site](https://yogurt.so) says its iPhone app is in public beta.',
      skip: 'Skip it if your computer has less than 8 GB of memory, which its README names as the minimum, or if you need a finished iPhone app, because that version is a public beta. Its optional AI-app access is off by default, and the [README](https://github.com/FrigadeHQ/yogurt) says there is no per-app token, so any app running under your account can read while access is on.',
    },
    {
      slug: 'meetily',
      role: 'Open-Source App With Local Summaries Through Ollama',
      bestFor: 'Ollama summaries on Windows, Mac, Linux',
      why: '**Meetily is an MIT-licensed meeting assistant for Windows, Apple Silicon Macs and Linux that captures system audio with no meeting bot.** It transcribes with Whisper or Parakeet and, according to its [README](https://github.com/Zackriya-Solutions/meetily), writes the summary with a local model through Ollama, with cloud providers as an optional alternative for that step.',
      skip: 'Skip it if you want speaker identification without paying, because the maker’s [site](https://meetily.ai) lists it in the paid Pro tier. The recommended summary path also needs Ollama installed, and the Mac build is for Apple Silicon only.',
    },
    {
      slug: 'stenoai',
      role: 'Free App for Apple Silicon Macs With Local Summaries',
      bestFor: 'Mac with local summaries',
      why: '**StenoAI is a free, MIT-licensed notes app for Apple Silicon Macs that records microphone and system audio, transcribes with Parakeet or Whisper and writes the summary with a local Ollama model.** No bot joins the call, and its [README](https://github.com/ruzin/stenoai) says the default setup runs these steps on the Mac. Windows and Linux builds exist as alpha releases.',
      skip: 'Skip it if you use Windows or Linux and want a finished app, because those builds are alpha, or an Intel Mac, which current versions do not support. The [privacy policy](https://stenoai.co/privacy/) says anonymous usage analytics are enabled by default and can be turned off in Settings.',
    },
    {
      slug: 'anarlog',
      role: 'Open-Source Notepad With a Local or Cloud Choice for Each Step',
      bestFor: 'Your own notes plus a summary',
      why: '**Anarlog is an open-source meeting notepad, formerly Hyprnote: you type notes during the call, it records your computer’s audio without joining as a bot, and afterwards it writes an editable summary.** Per its [README](https://github.com/fastrepl/anarlog), transcription and summaries can each run on your device, through a provider you choose or through optional Anarlog Cloud, and notes and transcripts are kept in a local database.',
      skip: 'Skip it if you want every step on your own computer without checking settings: the [README](https://github.com/fastrepl/anarlog) says transcription is your choice of on-device models, a local server, your own API key or optional Anarlog Cloud, and live on-device transcription needs a supported Apple Silicon Mac. The Windows and Linux builds are marked beta.',
    },
    {
      slug: 'talat',
      role: 'Paid Bot-Free App for Mac and Windows With a One-Time Option',
      bestFor: 'Mac and Windows, one-time option',
      why: '**talat records both sides of a call on a Mac or Windows PC without a bot, and per its [site](https://talat.app) it transcribes, labels speakers and writes summaries on the same computer.** It starts with a free trial and then needs a licence, which is a subscription or a one-time purchase.',
      skip: 'Skip it if you want a free app or open-source code: the [site](https://talat.app) sells it as a subscription or a one-time purchase after a free trial and names no open-source licence, and the Mac app needs Apple silicon. The [privacy policy](https://talat.app/privacy) lists a diagnostic ping and three optional features that stay off until you enable them, a cloud summary model, sync and remote MCP access, which can send data off the device.',
    },
    {
      slug: 'clearminutes',
      role: 'iPhone and iPad Recorder With Mac and Windows Apps',
      bestFor: 'iPhone, with Mac and Windows',
      why: '**Clearminutes is a meeting recorder for iPhone and iPad with Mac and Windows apps, and per its [site](https://clearminutes.app) it transcribes and summarizes on the device with no bot in the call.** The free plan has unlimited transcription and caps AI summaries each month, while Pro is a subscription and the website also lists a one-time desktop purchase.',
      skip: 'Skip it if you want open source or a Linux app, because the [site](https://clearminutes.app) names no open-source licence and lists Linux only as coming soon. If you rely on AI summaries every day you will meet the free-plan cap and need Pro.',
    },
    {
      slug: 'viska',
      role: 'Paid iPhone and Android App With a One-Time Price',
      bestFor: 'iPhone and Android',
      why: '**Viska is a paid voice-notes and meeting-transcription app for iPhone, iPad and Android that, per its [site](https://viskalocal.com), transcribes with Whisper and answers questions about the transcript with a local language model on the phone.** It is a one-time purchase with no subscription, the models are downloaded once, and the maker says it works offline afterwards.',
      skip: 'Skip it if you want a computer app or a free trial, because the [site](https://viskalocal.com) lists phone apps only and says there is no trial. The maker advises an iPhone 14 or newer, or an Android phone with 8 GB of RAM or more, and calls the Android edition slower.',
    },
    {
      slug: 'diariz',
      role: 'Self-Hosted Server for Teams With Speaker Labels',
      bestFor: 'Self-hosted, shared server',
      why: '**Diariz is a self-hosted, multi-user meeting transcription server that you run yourself with Docker.** It transcribes with WhisperX, labels speakers with pyannote and writes minutes and chat answers through any OpenAI-compatible model endpoint you set, such as a local Ollama server. Its source is AGPL-3.0, and the [site](https://diariz.app) offers a commercial licence.',
      skip: 'Skip it if you want a one-click desktop app, because setup is a Docker Compose install, the [README](https://github.com/kenhayward/Diariz) lists the NVIDIA Container Toolkit for the transcription worker and the [site](https://diariz.app) says it runs on a GPU or CPU. Summary text goes to whichever model endpoint you configure, so a hosted one would receive it.',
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
      role: 'Free Captions and Speaker Names on Mac, Windows and Android',
      bestFor: 'Free captions, three systems',
      why: '**HuiYi is a free, Apache-2.0 meeting assistant that, according to its [README](https://github.com/LingyiChen-AI/huiyi), captures your microphone and the computer’s sound with no bot and runs speech recognition and speaker separation on the device by default.** It shows live captions and writes notes through an AI service you connect, which can be a local Ollama server. The README lists macOS 14.2 or later, Windows 10 or 11 and Android 8 or later; on Android it records through the microphone only.',
      skip: 'Skip it if you want an iPhone or Linux app, which the [README](https://github.com/LingyiChen-AI/huiyi) does not list, or no security prompt on a Mac: the maker says the Mac build is not notarised. Check the settings too, because remote recognition, translation and AI notes send audio or text to the service you choose.',
    },
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Device, Where the Work Runs and What You Get Back',
    items: [
      '**Start with your device and its memory.** Most picks are desktop apps that listen to your microphone and the sound of the call; Yogurt names 8 GB of memory as the minimum and says it needs no graphics card, Clearminutes and Viska cover phones, and Diariz runs on a server you host with Docker.',
      '**Keep three ideas apart.** “Bot-free” means no recorder joins the call, “local” means the work runs on your own device, and “offline” means it needs no connection once the models are downloaded. An app can be bot-free and still send the transcript to a cloud model for the summary, so check the Runs column and each pick’s line.',
      '**Check where the summary is written.** Transcription and summary can run in different places: Meetily, StenoAI and Diariz use a model you choose through Ollama or another endpoint, and Anarlog lets you pick local, your own key or its cloud for each step.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; talat and Viska are paid with a one-time option, while Meetily and Clearminutes keep some features in a paid tier.',
      '**Plan for consent, model downloads and the update date.** A bot-free app shows nobody that it is recording, so tell participants and get consent where the law requires it, and download the models while you are online. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Meeting-Notes Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged meeting notes. It also contains dictation and speech-to-text apps that offer meeting transcripts as one feature, a medical scribe and a self-hosted meeting bot, so read the review before you pick from it. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, speed or summary quality.',
      'An app is only listed with its own PromptQuorum review, and notetakers built into video-call software are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating “bot-free” as “local”.** A bot-free app records on your own device but can still send the transcript to a cloud model for the summary; Anarlog lets you choose for each step, and Meetily, StenoAI and talat offer cloud summary providers as an option.',
      '**Recording without telling people.** A bot-free app shows nobody that it is recording, so tell participants and get consent where the law requires it. This page is not legal advice.',
      '**Skipping the free-plan limits.** Meetily lists speaker identification in its paid Pro tier and the Clearminutes free plan caps AI summaries each month; read the review before you rely on either for a regular meeting.',
      '**Choosing by the longest platform list.** Phone versions can be betas or companions: the Yogurt iPhone app is a public beta, and talat’s phone apps need a licence. Check each pick’s line before you plan around a phone.',
      '**Skipping the fine print on privacy and updates.** Some apps list online parts: the StenoAI [privacy policy](https://stenoai.co/privacy/) says anonymous usage analytics are enabled by default, and the talat privacy policy lists a diagnostic ping. Check the update date too, because an app with no update for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI meeting notes app?', a: 'For most people, Yogurt: it is free, MIT-licensed and runs on Mac, Windows and Linux. Meetily and StenoAI write summaries with a local Ollama model, Anarlog suits people who type their own notes and talat is the paid option with a one-time purchase; on phones pick Clearminutes or Viska, and for a shared server Diariz. The right pick depends on your device and on whether you want a free app or a paid one.' },
      { q: 'Which meeting notes apps do not join the call as a bot?', a: 'HuiYi, Yogurt, Meetily, StenoAI, Anarlog, talat and Clearminutes record on your own device with no bot in the call, according to their makers. {app:vexa} is the opposite: it sends a bot into Google Meet, Microsoft Teams or Zoom and you host it yourself, and its [README](https://github.com/Vexa-ai/vexa) says the quickstart uses a hosted speech-to-text token unless you point it at your own service.' },
      { q: 'Which meeting notes apps work on an iPhone or an Android phone?', a: 'Clearminutes covers iPhone and iPad with Mac and Windows apps, and Viska covers iPhone, iPad and Android. Yogurt has an iPhone app in public beta, and talat’s phone apps need a licence. The table at the end lists every tagged app that shows iOS or Android under Platforms.' },
      { q: 'Which of these meeting notes apps are free?', a: 'Yogurt and StenoAI are free and MIT-licensed according to their makers, and Diariz is free to self-host under AGPL-3.0 with a commercial licence offered. Meetily, Anarlog and Clearminutes are freemium, with a free edition or plan and a paid tier. talat and Viska are paid, and talat starts with a free trial; check each review for limits. HuiYi is also listed as free.' },
      { q: 'Do local meeting notes apps need the internet?', a: 'Usually once: local apps download speech and summary models on first use, and after that the main steps can run without a connection, according to the makers. The Runs column shows Local or Hybrid, and a Hybrid app such as Anarlog can send audio or text to a provider you choose. To check your own setup, switch the network off after the download and record a short test meeting.' },
      { q: 'Do I need to tell people I am recording?', a: 'Often, but it depends on where you and the participants are: rules on recording calls differ by country, and some require everyone to agree. A bot-free app shows nobody that it is recording, so tell participants and get consent where the law requires it. PromptQuorum gives no legal advice; check the rules that apply to you.' },
      { q: 'What is the difference between meeting notes, dictation and speech-to-text?', a: 'A meeting-notes app records a call or a room and returns a transcript plus a summary, notes or action items. Dictation types what you say into another app as you speak, and speech-to-text turns an existing recording into a transcript. Many apps do more than one, so see the [dictation list](/power-local-llm/best-offline-dictation-apps) and the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps) for those jobs.' },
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
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the sibling list for turning recordings and video files into text.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the sibling list for typing by voice into any app.',
      '[Minutes Review](/power-local-llm/minutes-review): one meeting-notes app whose Markdown files AI assistants can search, reviewed on its own page.',
      '[Local AI Meeting Notes Apps Compared: Kinds, Capture and Platforms](/power-local-llm/local-ai-meeting-notes-apps-compared): the topic guide that compares the kinds, capture and platforms of local AI meeting notes apps side by side.',
      '[Best Local AI Meeting Notes Apps for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone): a separate list for iPhone with its own picks.',
      '[Best Local AI Meeting Notes Apps for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Meeting Notes Apps for Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps-open-source): a separate list for open-source apps with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Meeting notes', 'Meeting transcription', 'Speech recognition'],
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
  slug: 'best-local-ai-meeting-notes-apps',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['meeting-notes'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
