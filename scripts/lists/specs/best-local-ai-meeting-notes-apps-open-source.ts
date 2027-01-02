import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-meeting-notes-apps-open-source/de'
import { copy as fr } from './best-local-ai-meeting-notes-apps-open-source/fr'
import { copy as ja } from './best-local-ai-meeting-notes-apps-open-source/ja'
import { copy as zh } from './best-local-ai-meeting-notes-apps-open-source/zh'
import { copy as es } from './best-local-ai-meeting-notes-apps-open-source/es'
import { copy as pt } from './best-local-ai-meeting-notes-apps-open-source/pt'
import { copy as ar } from './best-local-ai-meeting-notes-apps-open-source/ar'
import { copy as ko } from './best-local-ai-meeting-notes-apps-open-source/ko'

// Sub-list of best-local-ai-meeting-notes-apps (wave 3): "which open-source meeting notes app should I pick?"
// Question: meeting notes apps whose maker publishes the code under a standard open-source licence, chosen by system, licence family and how the notes are saved.
// Meetings only (record a call or a room, get a transcript and a summary); typing by voice and plain recordings belong to the dictation and speech-to-text lists.
// Each licence was read on the maker's own repository (sidebar label and README) on 2026-12-26; apps with a source-available or non-commercial licence are never picks.
// Meetily and Anarlog (open source, freemium) are in the parent list and in the table through the include list, not in this list's picks.
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Meeting Notes Apps: 12 Picks With the Licence Named',
  seoTitle: 'Best Open-Source Local AI Meeting Notes Apps: 12 Picks',
  metaDescription: 'Twelve open-source meeting notes apps that record on your computer, with the licence read from each repository: Yogurt, Note67, AutoDoc, Minutes and more.',
  twitterDescription: 'Which open-source meeting notes app should you pick? Twelve apps by system and licence family (MIT, Apache-2.0 or AGPL-3.0), each licence read from the maker’s own repository.',
  intro: 'Twelve apps publish their code under a standard open-source licence and record meetings on your own computer: {app:local-transcriber}, {app:oats}, {app:voiceflow}, {app:huiyi}, {app:yogurt}, {app:note67}, {app:autodoc}, {app:minutes}, {app:stenoai}, {app:openoats}, {app:muesli} and {app:phorminx}. This list is about the licence and the form each app takes, so every pick names the licence its maker’s repository states, the systems it lists and where the notes end up; for one device use the [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows), [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) or [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone) list. Price, platforms, licence label and last update come from each app’s directory record, and the table at the end lists all {N} open-source meeting notes apps in the directory.',
  audience: 'People who want to record meetings and get a transcript and a summary from an app whose code is published under an open-source licence, and want to know which licence, system and storage format each app has',
  readTime: '8 min read',
  primaryTerm: 'open-source local AI meeting notes apps',
  targetKeywords: ['open source meeting notes app', 'open source ai meeting notes', 'open source meeting transcription', 'self hosted meeting notes app', 'open source otter alternative', 'open source notetaker no bot', 'free open source meeting recorder', 'open source meeting minutes software'],
  leadAnswerBlock: '**Start with Yogurt: its README says it is free and open source under the MIT licence, and it lists Mac, Windows and Linux.** Choose Note67 or AutoDoc if AGPL-3.0 suits you, and OpenOats if you want one Markdown file per meeting on an Apple silicon Mac.',
  quickAnswer: {
    question: 'What is the best open-source local AI meeting notes app?',
    answer: 'It depends on your system and on the licence family you accept. Yogurt (MIT) lists Mac, Windows and Linux, Note67 and AutoDoc (AGPL-3.0) cover Mac and Windows, and Minutes (MIT) saves meetings as Markdown files. OpenOats and Muesli (MIT) are Apple silicon Mac apps, StenoAI (MIT) lists Windows and Linux as alpha, and Phorminx (MIT) is a Windows app in alpha. HuiYi (Apache-2.0) lists Mac, Windows and Android.',
    bullets: [
      'Permissive licence (MIT): Yogurt, Minutes, StenoAI, OpenOats, Muesli and Phorminx. Copyleft licence (AGPL-3.0): Note67 and AutoDoc. Permissive licence with a patent grant (Apache-2.0): HuiYi.',
      'Mac, Windows and Linux in one app: Yogurt. Mac and Windows: Note67 and AutoDoc, which also records the screen.',
      'Meetings saved as Markdown files: Minutes and OpenOats. Apple silicon Macs only: OpenOats and Muesli.',
      'A Windows-only app in alpha: Phorminx. Windows and Linux builds in alpha next to the Mac app: StenoAI.',
      'Other devices: the [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows), [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) and [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone) meeting notes lists.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Twelve open-source meeting notes apps are picked by system, licence family and how the notes are saved, with each licence read from the maker’s own repository and price, platforms and update date from the app records.',
    plain: '“Open source” means the maker publishes the code under a standard licence. MIT is permissive, while AGPL-3.0 is copyleft and asks for the complete source of a modified version, including one that users reach over a network. A licence says nothing about whether the code was audited or where the work runs, and the models an app downloads carry their own licences. Apache-2.0 is also permissive and adds a patent grant.',
    items: [
      'MIT on Mac, Windows and Linux: {app:yogurt}. MIT on Apple silicon Macs: {app:openoats} and {app:muesli}.',
      'AGPL-3.0 on Mac and Windows: {app:note67}, and {app:autodoc}, which also records the screen.',
      'Meetings as Markdown files that AI assistants can search: {app:minutes} (MIT). Local AI by default, with Windows and Linux in alpha: {app:stenoai} (MIT).',
      'A Windows-only app in alpha: {app:phorminx} (MIT).',
      'Other devices and jobs: the [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows), [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) and [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone) meeting notes lists, and the [dictation list](/power-local-llm/best-offline-dictation-apps) for typing by voice.',
      'Captions with speaker names on Mac, Windows and Android: {app:huiyi} (free, Apache-2.0).',
      'Free, open-source transcripts with a term list: {app:local-transcriber}.',
      'Menu bar recorder with a Local mode you switch on: {app:oats} (MIT).',
      'Free meeting transcripts on Windows and Linux: {app:voiceflow}.',
    ],
  },
  which: {
    title: 'Pick by System First, Then by Licence Family and How the Notes Are Saved',
    text: '**Pick your system first, then the licence family you can accept, then how you want the notes saved.** This page is about open-source apps only; the [meeting notes list for every device](/power-local-llm/best-local-ai-meeting-notes-apps) also covers closed-source apps, and each line below names the app to try first.',
    items: [
      '**Mac, Windows and Linux under a permissive licence:** {app:yogurt} (MIT).',
      '**Mac and Windows under AGPL-3.0:** {app:note67} for Whisper transcripts and Ollama summaries, {app:autodoc} if you also want the screen recorded.',
      '**Meetings as Markdown files an AI assistant can search:** {app:minutes} (MIT). **One Markdown file per meeting on a Mac:** {app:openoats} (MIT).',
      '**A Mac app that also types by voice and has a command-line tool:** {app:muesli} (MIT). **A Mac app with Windows and Linux builds in alpha:** {app:stenoai} (MIT).',
      '**A Windows-only app, in alpha:** {app:phorminx} (MIT).',
      '**Open source with a paid option:** {app:meetily} and {app:anarlog} are open-source apps whose records list a freemium price; the [parent list](/power-local-llm/best-local-ai-meeting-notes-apps) compares them.',
      '**Mac, Windows and Android under Apache-2.0:** {app:huiyi}.',
      '**Recordings full of names and specialist terms, free:** {app:local-transcriber}.',
      '**Open-source menu bar recorder on Apple silicon:** {app:oats}, with Local mode selected.',
      '**Free meeting transcripts on Windows or Linux:** {app:voiceflow}, with a summary through a model you connect.',
      '**Another device or job:** the [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows), [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) and [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone) lists, the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps) for recordings and the [dictation list](/power-local-llm/best-offline-dictation-apps) for typing by voice.',
    ],
  },
  picks: [
    {
      slug: 'yogurt',
      role: 'MIT Licence on Mac, Windows and Linux',
      bestFor: 'MIT, Mac, Windows, Linux',
      why: '**Yogurt is a meeting notes app that its [README](https://github.com/FrigadeHQ/yogurt) says is free and open source under the MIT licence, and it records your microphone and the sound playing on your computer with no bot in the call.** The README lists Apple silicon Macs with macOS 14.4 or newer, 64-bit Windows 10 (version 2004) or newer and, in its FAQ, 64-bit Ubuntu 22.04 or newer, and it lists a local open-weight model for summaries.',
      skip: 'Skip it if your computer has less than 8 GB of memory, the README’s minimum on every system. The README says Yogurt goes online for model downloads, update checks, calendar links you add and share links you create, and that its optional AI-app access, off by default, has no per-app token, so any app under your account can read while it is on.',
    },
    {
      slug: 'note67',
      role: 'AGPL-3.0 App for Mac and Windows With Whisper and Ollama',
      bestFor: 'AGPL-3.0, Windows and Mac',
      why: '**Note67 is an open-source meeting notes app whose [repository](https://github.com/ZapYap-com/note67) names the AGPL-3.0 licence and lists Windows 10 or later and macOS 13 or later.** The README says it records the microphone and system audio, with WASAPI loopback on Windows and ScreenCaptureKit on macOS, transcribes locally with Whisper, and writes summaries, titles and tasks through Ollama when Ollama is running.',
      skip: 'Skip it if you want a one-click install from the README: its instructions run or build the app from source with Node.js, Rust and the Tauri tools, while [the maker’s site](https://note67.com) links a download page. It names no call apps and no memory requirement, and AGPL-3.0 is a copyleft licence.',
    },
    {
      slug: 'autodoc',
      role: 'AGPL-3.0 App That Also Records the Screen',
      bestFor: 'AGPL-3.0, screen recording',
      why: '**AutoDoc is an open-source meeting notes app whose [repository](https://github.com/DuetDisplay/AutoDoc) names the GNU Affero General Public License v3.0, and it records screen video, your microphone and system audio with no bot in the call.** The README lists Apple silicon Macs with macOS 14 or later and 64-bit Windows 10 or later, and [the maker’s site](https://getautodoc.com) says transcription, notes and Ask AI run on your computer, offline after setup, and names Zoom, Google Meet, Microsoft Teams, Webex, Slack and Discord.',
      skip: 'Skip it if you use an Intel Mac or a Windows on ARM laptop, which the README says are not supported, or if your PC has less than 8 GB of memory, the README’s minimum with 16 GB or more recommended. It needs about 10 GB of free space for the first-run downloads, and the README says analytics and crash reporting are opt-in.',
    },
    {
      slug: 'minutes',
      role: 'MIT App That Saves Meetings as Markdown Files',
      bestFor: 'MIT, Markdown, AI assistants',
      why: '**Minutes is a meeting recorder that its [repository](https://github.com/silverstein/minutes) and [site](https://useminutes.app) license under MIT, and it saves each meeting as a Markdown file you own that an AI assistant can search through MCP.** The README says recording and transcription run on your device and that text leaves it only when you send context to a cloud agent or summarizer, and the site lists installers for Apple silicon Macs and Windows.',
      skip: 'Skip it if you need a Windows desktop app confirmed in the README: it describes the desktop app and automatic call recording for Teams and Zoom on macOS and a command-line version for Linux, and it does not mention Windows. The site says that a cloud model for summaries receives the context you share, and that you can skip summaries or use a local model.',
    },
    {
      slug: 'stenoai',
      role: 'MIT App With Local AI by Default and Alpha Builds for Windows and Linux',
      bestFor: 'MIT, local by default, Mac',
      why: '**StenoAI is a meeting notes app whose [repository](https://github.com/stenolabs/stenoai) names the MIT licence, and [its site](https://stenoai.co) says it records your microphone and system audio with no meeting bot and names Teams, Zoom, Google Meet and Slack.** The site says transcription uses Whisper on the device by default, that in local mode it sends no meeting content, and that other modes send only to the endpoint you configure.',
      skip: 'Skip it if you need Windows or Linux in a finished release: the README says Windows 10 and 11 on x64 is alpha, with summaries on the processor only and an unsigned installer that makes SmartScreen warn, and it calls Linux alpha too. The Mac app needs Apple silicon with macOS 14.4 or later, and the site says usage analytics are anonymous, hold no meeting content and can be switched off in Settings.',
    },
    {
      slug: 'openoats',
      role: 'MIT Mac App That Writes One Markdown File per Meeting',
      bestFor: 'MIT, Mac, Markdown file',
      why: '**OpenOats is a Mac meeting recorder whose [README](https://github.com/yazinsai/OpenOats) names the MIT licence, records your microphone and the Mac’s sound as two separate tracks with no bot, and says it works with apps such as Zoom, Google Meet, Teams and FaceTime.** [The maker’s site](https://openoats.com) says transcription runs on the Mac by default, notes are optional and can use a local model such as Ollama, and each meeting becomes one Markdown file in a folder you choose.',
      skip: 'Skip it unless you have an Apple silicon Mac with macOS 14.2 or later, the only system it lists. The README says cloud transcription and cloud notes are opt-in, and it mentions an anonymous usage stats setting under Settings, then Advanced.',
    },
    {
      slug: 'muesli',
      role: 'MIT Mac App for Dictation and Meetings With a Command-Line Tool',
      bestFor: 'MIT, Mac, dictation too',
      why: '**Muesli is a Mac app that its [README](https://github.com/Muesli-HQ/muesli) licenses under MIT and that, per [its site](https://muesli.works), offers free dictation and meeting transcription from your computer’s audio with no meeting bot.** The README says it needs an Apple silicon Mac with macOS 14.2 or later, captures the microphone and system audio, and runs speech recognition on the device by default with Parakeet, Whisper and other models; the site names Zoom, Google Meet, Microsoft Teams and Slack.',
      skip: 'Skip it if you want summaries to stay on the Mac by default: the README says summaries can use Ollama or LM Studio but also OpenAI, Anthropic and other hosted providers, which receive the transcript for the task. The README links a privacy policy for details, and some models need a newer macOS.',
    },
    {
      slug: 'phorminx',
      role: 'MIT Windows App for Live Meeting Transcription, in Alpha',
      bestFor: 'MIT, Windows only, alpha',
      why: '**Phorminx is a Windows app whose [README](https://github.com/impossibleG/phorminx) says its original source is licensed under the MIT License, with third-party components and downloaded models keeping their own terms.** The README lists Windows 10 and 11 on x64 and says the computer’s audio and the microphone are captured together, and [the maker’s site](https://phorminx.net) says Vosk gives live text, Whisper a more accurate final transcript and a local Ollama model handles formatting and translation.',
      skip: 'Skip it if you need a finished release: the README calls Phorminx alpha software, says accuracy, latency and compatibility vary by device, and says alpha builds are not yet signed, so Windows SmartScreen may warn. It names no call apps, and the site says audio and text leave the PC when you send them to a remote assistant or action you connect, or as feedback.',
    },
    {
      slug: 'huiyi',
      role: 'Apache-2.0 App for Mac, Windows and Android',
      bestFor: 'Apache-2.0, three systems',
      why: '**HuiYi is a free, Apache-2.0 meeting assistant that, according to its [README](https://github.com/LingyiChen-AI/huiyi), captures your microphone and the computer’s sound with no bot and runs speech recognition and speaker separation on the device by default.** It shows live captions and writes notes through an AI service you connect, which can be a local Ollama server. Its [repository](https://github.com/LingyiChen-AI/huiyi) names the Apache-2.0 licence and lists macOS, Windows and Android.',
      skip: 'Skip it if you want an iPhone or Linux app, which the [README](https://github.com/LingyiChen-AI/huiyi) does not list, or no security prompt on a Mac: the maker says the Mac build is not notarised. Check the settings too, because remote recognition, translation and AI notes send audio or text to the service you choose.',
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
      slug: 'voiceflow',
      role: 'Free Meeting Transcripts on Windows and Linux',
      bestFor: 'Free, MIT, Windows and Linux',
      why: '**VoiceFlow is a free, MIT-licensed app that, according to its [README](https://github.com/infiniV/VoiceFlow), records your microphone and the call sound apart and transcribes on your computer.** No account is needed. It is also a dictation app, and it can write a meeting summary through an AI service you connect, such as a local Ollama server.',
      skip: 'Skip it if you want summaries without connecting a model, or a finished Mac app: the maker calls macOS experimental and marks Windows and Linux with Hyprland as working. The installers are unsigned, and a cloud summary service receives the transcript.',
    },
  ],
  table: {
    title: 'Comparison of the 12 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by System, Licence Family, Where the Work Runs and How Notes Are Saved',
    items: [
      '**Start with your system.** Yogurt lists Mac, Windows and Linux; Note67 and AutoDoc list Mac and Windows; OpenOats and Muesli list Apple silicon Macs only; Phorminx lists Windows only. StenoAI’s README calls its Windows and Linux builds alpha. HuiYi’s README lists Mac, Windows and Android.',
      '**Know what the licence family asks.** According to [choosealicense.com](https://choosealicense.com/licenses/mit/), the MIT licence is permissive and only asks you to keep the copyright and licence notice, while [AGPL-3.0](https://choosealicense.com/licenses/agpl-3.0/) is copyleft, asks for the complete source of a modified version and treats network use as distribution. Read the licence text before you modify an app or offer it to other people; this is not legal advice. [choosealicense.com](https://choosealicense.com/licenses/apache-2.0/) describes Apache-2.0 as permissive too, with an express patent grant from contributors and a duty to state changes.',
      '**Check where the work runs.** Open source says nothing about where processing happens. OpenOats, Muesli, Minutes and StenoAI describe optional cloud engines for transcripts or summaries, so read each pick and the Runs column. OATS goes further: according to its README, its default backend is Ariso’s cloud, which receives your audio.',
      '**Decide how you want the notes saved.** OpenOats and Minutes write each meeting as a Markdown file, Minutes also lets AI assistants search them through MCP, and Muesli comes with a command-line tool.',
      '**Expect rough edges in alpha builds.** Phorminx and the Windows and Linux builds of StenoAI are alpha according to their READMEs, and an unsigned installer makes Windows SmartScreen warn, so download only from the maker’s own page.',
      '**Plan disk space, memory and the update date.** AutoDoc names about 10 GB of free space for the first run and Yogurt names 8 GB of memory. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Meeting Notes Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged meeting notes and whose record shows a free price and a standard open-source licence label such as MIT, Apache 2.0, GPL or AGPL, plus Meetily, Anarlog, Humla, DoodleNote and Shiyin, which are open source with a freemium price. Some of these apps are dictation or speech-to-text tools that also offer meeting transcripts, and some use an online engine by default, so read the Platforms and Runs columns and the review before you pick from it. The records, not PromptQuorum tests, give licence and platforms, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the speech and summary models an app downloads carry their own licences.',
      'An app counts as open source here when its maker’s own repository or README names a standard open-source licence, and each pick links the page that states it. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, speed or summary quality.',
      'An app is only listed with its own PromptQuorum review, and the picks are chosen by system, licence family and how notes are saved instead of ranking every app in the table. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating “the code is visible” as “open source”.** Some licences publish the source but add conditions, so open the maker’s licence page before you rely on a label. The table shows the label from the directory record.',
      '**Reading “open source” as “audited” or “private”.** A licence says what you may do with the code, not that anyone reviewed it and not where the work runs: OpenOats, Muesli, Minutes and StenoAI describe optional cloud engines. OATS goes further: according to its README, its default backend is Ariso’s cloud, which receives your audio. Install from the maker’s official page and read what an app can access; this is general information, not a security guarantee.',
      '**Mixing up the app licence and the model licence.** An app’s licence covers the app. The models it downloads or calls carry their own terms, and Phorminx’s README says downloaded models keep theirs, so check the model’s page too.',
      '**Skipping the copyleft conditions.** AGPL-3.0, used by Note67 and AutoDoc, asks for the complete source of a modified version, including one that users reach over a network. Read the licence text if you plan to change an app or offer it to others; this is not legal advice.',
      '**Installing an alpha build without reading the warning.** Phorminx and the Windows build of StenoAI are alpha, and their READMEs say unsigned installers make SmartScreen warn. Download only from the maker’s own page and read the README’s note on the warning.',
      '**Letting an AI assistant read your meetings without a look.** Minutes’ README describes an MCP server that lets assistants search your meetings, and Yogurt’s README says its optional AI-app access has no per-app token. Keep such switches off until you need them and read what the maker says about them.',
      '**Recording other people without telling them.** A bot-free app shows nobody that it is recording, and AutoDoc records the screen as well, so tell participants and get consent where the law requires it, because rules on recording calls differ by country. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source local AI meeting notes app?', a: 'It depends on your system and licence family. Yogurt (MIT) lists Mac, Windows and Linux, Note67 and AutoDoc (AGPL-3.0) cover Mac and Windows, Minutes (MIT) saves meetings as Markdown files, and OpenOats and Muesli (MIT) are Apple silicon Mac apps. The picks above give the reason for each.' },
      { q: 'Which licences do these apps use?', a: 'According to their repositories, Yogurt, Minutes, StenoAI, OpenOats, Muesli and Phorminx use MIT, and Note67 and AutoDoc use AGPL-3.0. MIT is permissive, while AGPL-3.0 is copyleft and asks for the complete source of a modified version, per [choosealicense.com](https://choosealicense.com/licenses/agpl-3.0/). The models an app downloads carry their own licences. HuiYi uses Apache-2.0, which is permissive and includes a patent grant.' },
      { q: 'Is open source the same as private?', a: 'No. A licence covers the code, not where the work runs. OpenOats, Muesli, Minutes and StenoAI describe optional cloud engines, and Yogurt and AutoDoc name network use for model downloads, updates or calendars, so check each pick and the Runs column. OATS goes further: according to its README, its default backend is Ariso’s cloud, which receives your audio.' },
      { q: 'Which of these apps name Zoom, Teams and Google Meet?', a: 'According to their makers, Yogurt detects Zoom, Teams and Google Meet calls, and AutoDoc, StenoAI, OpenOats and Muesli name those three too, several with Slack or Webex. Minutes’ README names Teams and Zoom for automatic call recording on macOS, and Note67 and Phorminx name no call apps, so test one call before you rely on them.' },
      { q: 'Do I need Ollama for the summaries?', a: 'Not for every app. Note67 writes summaries through Ollama, Phorminx lists a local Ollama model, AutoDoc downloads local models on first run, and OpenOats, Muesli and StenoAI list Ollama among their summary options. Yogurt lists a local open-weight model, and Ollama is set up from its own site.' },
      { q: 'Do I need to tell people I am recording?', a: 'Often, but it depends on where you and the participants are: rules on recording calls differ by country, and some require everyone to agree. A bot-free app shows nobody that it is recording, so tell participants and get consent where the law requires it. PromptQuorum gives no legal advice; check the rules that apply to you.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
      { q: 'Where are the lists for Mac, Windows and iPhone?', a: 'Each device has its own list with picks chosen for it: [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows), [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) and [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone). The [parent list](/power-local-llm/best-local-ai-meeting-notes-apps) also covers closed-source apps.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each pick’s repository, README and website, linked from its pick and from its PromptQuorum review.',
      '[choosealicense.com: MIT License](https://choosealicense.com/licenses/mit/) and [AGPL-3.0](https://choosealicense.com/licenses/agpl-3.0/): what the two licence families ask for.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): the parent list with picks for Mac, Windows, phones and a server.',
      '[Best Local AI Meeting Notes Apps for Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows), [for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) and [for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone): the sibling lists with picks chosen for one device.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps) and [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the neighbour lists for recordings and for typing by voice.',
      '[Best Free and Open Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): open-source apps for every job; this page is only about meeting notes.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): notes apps that work with local models, a different job from recording a call.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Meeting notes', 'Open-source software', 'Speech recognition'],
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
  slug: 'best-local-ai-meeting-notes-apps-open-source',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-meeting-notes-apps',
  roundup: { cats: ['meeting-notes'], openSource: true, include: ['meetily', 'anarlog', 'humla', 'doodlenote', 'shiyin'], exclude: ['audioscript', 'cicada', 'openscribe', 'hex', 'blitztext', 'enviouswispr', 'transcriptionsuite'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
