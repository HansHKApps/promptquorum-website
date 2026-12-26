import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-meeting-notes-apps-compared/de'
import { copy as fr } from './local-ai-meeting-notes-apps-compared/fr'
import { copy as ja } from './local-ai-meeting-notes-apps-compared/ja'
import { copy as zh } from './local-ai-meeting-notes-apps-compared/zh'
import { copy as es } from './local-ai-meeting-notes-apps-compared/es'
import { copy as pt } from './local-ai-meeting-notes-apps-compared/pt'
import { copy as ar } from './local-ai-meeting-notes-apps-compared/ar'
import { copy as ko } from './local-ai-meeting-notes-apps-compared/ko'

// Guide: meeting notes apps. Question answered: "what kinds of local meeting notes apps exist and how do they differ?"
// The list page best-local-ai-meeting-notes-apps answers "which one should I pick?" (and has four sub-lists); this guide has no picks and no ranking.
// Overlap: the speech-to-text guide treats meeting recorders as one of seven kinds, and the dictation guide covers apps that also have a meeting mode.
// This guide is the dedicated overview of meeting apps: capture method (bot or device audio), where each step runs, speaker labels,
// summaries, where the transcript is stored, platforms. The directory tag meeting-notes is broad (dictation, caption, transcription and
// memory apps also carry it), so the table matches the list page's table (all apps with the tag, no excludes) and the kinds section is the map.
export const en: GuideCopy = {
  title: 'Local AI Meeting Notes Apps Compared: Kinds, Capture and Platforms',
  seoTitle: 'Local AI Meeting Notes Apps Compared: Kinds, Capture',
  metaDescription: 'Local AI meeting notes apps compared by kind: bot-free recorders, phone apps, dictation apps, servers. Capture, platforms, price, licence, where they run.',
  twitterDescription: 'Six kinds of local meeting notes apps and how they differ: how they capture a call, where each step runs, platforms, price and licence, in one table.',
  intro: 'Meeting notes apps are not one kind of product: some record the sound on your computer, some record a room or a call on your phone, some are dictation apps that also record meetings, and some run on a server you control. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the meeting-notes tag into six kinds and shows how they differ in how they capture a call, where each step runs, where the transcript is stored, which platforms they support and what they cost. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local meeting notes apps who first need to know which kind fits their meetings: a bot-free recorder on a computer, a phone app, a dictation app that also records, or a server they run themselves',
  readTime: '9 min read',
  primaryTerm: 'meeting notes apps compared',
  targetKeywords: ['meeting notes apps compared', 'local ai meeting notes comparison', 'offline meeting transcription apps', 'bot-free meeting recorder', 'ai notetaker without a bot', 'types of meeting notes apps', 'open source meeting notes apps', 'meeting notes app alternatives'],
  leadAnswerBlock: '**The {N} meeting notes apps in the directory fall into six kinds: bot-free desktop recorders, phone recorders, dictation apps with a meeting mode, transcription and caption tools, memory and workflow apps, and self-hosted servers. They differ in capture, where each step runs, platforms and licence.**',
  quickAnswer: {
    question: 'What kinds of local meeting notes apps exist, and how do they differ?',
    answer: 'This guide sorts the apps into six kinds, and your setting decides the kind: calls on a computer, a room or call on a phone, dictation that also records meetings, captions and file transcription, a searchable meeting memory, or a server you run. Within a kind, apps differ in how they capture the call, where each step runs, where the transcript is stored, platforms, price and licence.',
    bullets: [
      'Calls on your computer: bot-free desktop recorders. Rooms and calls on a phone: iPhone, iPad and Android recorders.',
      'One app for several jobs: dictation apps with a meeting mode, and transcription or caption tools that also take meeting audio.',
      'Meetings as input for other tools: memory and workflow apps; for teams that run the system themselves: self-hosted servers and bots.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local meeting notes apps record a call or a room and return a transcript and a summary in six different ways, so the useful comparison is first by kind and then by how they capture the call, where each step runs, platform, price and licence.',
    plain: 'A meeting notes app turns a recorded conversation into a transcript and a summary. “Bot-free” means the app records the sound on your own device instead of sending a participant into the call. “Local” means the work runs on your own computer or phone; “Hybrid” means parts can use a cloud service or a remote model server.',
    items: [
      'Six kinds: bot-free desktop recorders, phone and tablet recorders, dictation apps with a meeting mode, transcription and caption tools, memory and workflow apps, and self-hosted servers and bots.',
      'The directory’s meeting-notes tag is broad: many apps in the table are dictation or transcription apps that also record meetings, and those jobs have their own guides.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local AI meeting notes apps](/power-local-llm/best-local-ai-meeting-notes-apps).',
    ],
  },
  kinds: {
    title: 'Six Kinds of Meeting Notes Apps',
    text: 'The kinds below follow what each maker says its product is. One app can fit more than one kind, and the example apps are clear cases, not a ranking. The tag also reaches a few narrow tools, such as {app:openscribe}, an open-source scribe that drafts clinical notes from patient conversations; they appear in the table but have no kind of their own.',
    items: [
      '**Bot-free desktop recorders.** They run on Mac, Windows or Linux, record your microphone and the sound your computer plays so that no bot joins the call, and then write a transcript and a summary. Typical extras are speaker labels and a choice of summary model. Examples: {app:yogurt}, {app:meetily}, {app:stenoai}, {app:talat}.',
      '**Phone and tablet recorders.** iPhone, iPad and Android apps that record a room or a call through the device, and whose makers describe transcription and summaries on the device. Several also have a Mac or Windows app, and the iPhone apps often add an Apple Watch recorder. Examples: {app:clearminutes}, {app:basil}, {app:viska}, {app:vocatim}.',
      '**Dictation apps with a meeting mode.** They are built to type your speech at the cursor, and they add recording of system audio and microphone for meetings, usually as a second feature. Examples: {app:hex}, {app:macparakeet}, {app:openwhispr}, {app:voibe}. The [dictation comparison](/power-local-llm/local-ai-dictation-apps-compared) goes deeper.',
      '**Transcription and caption tools that also take meeting audio.** They start from file transcription, live subtitles or interpreting and add system-audio capture, speaker labels or meeting notes. Examples: {app:audioscript}, {app:cicada}, {app:memo-ai}, {app:transcriptionsuite}. The [speech-to-text comparison](/power-local-llm/local-ai-speech-to-text-apps-compared) covers this kind in more depth.',
      '**Memory and workflow apps.** Meetings are one input for a larger tool: Markdown files that AI assistants can search through MCP, a searchable memory of your screen and meetings, or workflow actions for call teams. Examples: {app:minutes}, {app:perfect-memory}, {app:thunai-edge}.',
      '**Self-hosted servers and bots.** You run them on a server you control and use them through a browser, a desktop client or an API; one sends a bot into Google Meet, Microsoft Teams or Zoom, and others take uploads, recordings or synced voice-recorder files. Examples: {app:vexa}, {app:diariz}, {app:riffado}.',
    ],
  },
  differ: {
    title: 'How Meeting Notes Apps Differ',
    items: [
      '**How the call is captured.** Many apps describe recording your microphone and the sound your computer plays, so no bot appears in the call; phone apps record through the device microphone, and a few tools, such as {app:vexa}, send a bot into the call through an API. The table has no column for this, so check the maker’s page.',
      '**Where each step runs.** The Runs column gives one label per app, but a meeting app has several steps: recording, transcription, summary and storage. Bot-free says how the audio is captured, not where it is processed, so some apps run every step on your computer while others write summaries through a local model server such as Ollama or a cloud provider with your own key. The [Cicada](https://cicada.indaloop.app) page describes on-device recognition only on Apple silicon Macs and iPhone, with other platforms using an AI service.',
      '**What you get back.** The apps return a transcript, many add a summary with action items, and some label who spoke. Labels range from generic names such as Speaker 1 to names taken from the call app, and some makers include them only in a paid plan; exports range from Markdown files to Word documents and subtitle files.',
      '**Where the transcript is stored.** The maker pages describe a local database ([Talat](https://talat.app)), Markdown files on your disk ([Minutes](https://useminutes.app)), or a database and file storage you run yourself, on local disk or an object-storage service ([Riffado](https://riffado.com)). Some apps offer optional sync, such as encrypted sync, your own iCloud account or a hosted plan, so read the maker’s privacy information.',
      '**Platforms and chips.** Mac, Windows, Linux, iPhone and iPad, Android, web and self-hosted all appear in the table. Many Mac apps need an Apple silicon chip, some Windows versions are marked alpha or beta, and some desktop apps have phone or watch companions. The maker’s page states the exact requirements.',
      '**Price and licence.** Each app is labelled Free, Freemium or Paid, and free plans often cap minutes, summaries or features, so read the plan. Open-source licences such as MIT, GPL-3.0 or AGPL-3.0 let you read the code, closed-source apps do not, and a free app is not always open source; the models an app downloads can carry their own licences.',
      '**Connections to other tools and last update.** Some makers describe an MCP server so that AI assistants can read your meetings ([Minutes](https://useminutes.app), [Vexa](https://vexa.ai)), a local model server such as Ollama for summaries ([Meetily](https://meetily.ai)) or workflow actions ([Thunai Edge](https://thunai.ai/edge)). The table has no column for these, so check the maker’s page. Reviews state the last update date where one is recorded; a date shows that a project has changed, not how well it records your calls.',
    ],
  },
  table: {
    title: 'All {N} Meeting Notes Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the meeting-notes tag, including dictation, caption and transcription apps that also record meetings. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review and read down a column to compare one fact; PromptQuorum has not run speed or accuracy comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, GPL-3.0, AGPL-3.0 or Proprietary. A label can carry a note such as “models carry their own licences”, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the model runs on your own device. Hybrid means parts can use a cloud service, a remote model server or a hosted plan; the label is one per app, so the review says which steps and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Command-line interface, Web UI, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of local AI meeting notes apps](/power-local-llm/best-local-ai-meeting-notes-apps).',
      'It makes no claim about transcript accuracy, summary quality, the accuracy of speaker labels or speed. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or accuracy comparisons on these apps.',
      'Facts change. Prices, licences, platforms, plans and models change with new releases, so check the maker’s page before you install or pay.',
      'Local does not mean private by default, and bot-free does not mean local. Hybrid apps can use a cloud service, optional sync can copy data elsewhere, and model downloads and updates need a connection; read the app’s privacy information before you record sensitive meetings.',
      'Recording other people can need their consent, the rules differ by country, and some professions carry confidentiality duties. Generated notes can contain mistakes, so check them before you rely on them; this guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or store listing. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record, and the table reads them from there. How a call is captured, where a transcript is stored and what an app connects to come from the maker pages, not from the table. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'PromptQuorum has not run speed or accuracy comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of local meeting notes apps?', a: 'There are six kinds in the directory: bot-free desktop recorders, phone and tablet recorders, dictation apps with a meeting mode, transcription and caption tools, memory and workflow apps, and self-hosted servers and bots. Many apps cover more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What does bot-free mean, and is it the same as local?', a: 'Bot-free means no participant joins the call: the app records the sound on your own device instead. It is not the same as local, because a bot-free app can still send audio or transcripts to a cloud service for transcription or summaries. The Runs column and the review show which parts can leave your device.' },
      { q: 'Do these apps work with Zoom, Teams and Google Meet, or in a room?', a: 'An app that records your computer’s sound is not tied to one call app, and several makers list Zoom, Microsoft Teams and Google Meet on their pages; check the list for the app you use. For a room, use an app that records through the microphone, which includes the phone and tablet recorders and several desktop apps. A bot is different: the [Vexa](https://vexa.ai) page describes a bot that joins Google Meet, Microsoft Teams or Zoom through an API.' },
      { q: 'Where are my recordings and transcripts stored?', a: 'It depends on the app, and the maker’s page states it: some describe a local database or local files on your device, one describes Markdown files on your disk, and servers keep them in a database and storage that you run. Optional sync, a hosted plan or a cloud summary service can send data elsewhere, so read the maker’s privacy information.' },
      { q: 'Can these apps tell who said what?', a: 'Many list speaker labels, but the table has no column for it, so check each maker’s page. Labels can be generic, such as Speaker 1 and Speaker 2, or can use names from the call app, and some makers include them only in a paid plan. PromptQuorum has not compared how accurate the labels are.' },
      { q: 'Which meeting notes apps are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source, and some open-source apps have paid tiers or paid builds. A free plan can cap minutes or summaries, and the models an app downloads can carry their own licences.' },
      { q: 'Do these apps support my language?', a: 'It depends on the speech model an app uses, and the maker’s page states the languages, not this table. Check the language list and try a short sample of your own meeting audio, because a language count says which languages are offered, not how well each one is transcribed.' },
      { q: 'Do I have to tell people that I am recording a meeting?', a: 'Recording rules differ by country and sometimes by state, and in many places the participants have to agree. Asking everyone for their agreement before you record is the safe habit, and a bot-free app does not change that. Check the rules that apply to you; this guide is general information, not legal advice.' },
      { q: 'Which meeting notes app should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local AI meeting notes apps](/power-local-llm/best-local-ai-meeting-notes-apps), or use the list for one device or condition: [iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone), [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac), [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows) or [open source](/power-local-llm/best-local-ai-meeting-notes-apps-open-source).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for bot-free desktop recorders: [Yogurt](https://yogurt.so), [Meetily](https://meetily.ai), [StenoAI](https://stenoai.co), [Talat](https://talat.app).',
      'Maker pages checked for phone and tablet recorders: [Clearminutes](https://clearminutes.app), [Basil](https://basilai.app), [Viska](https://viskalocal.com), [Vocatim](https://vocatim.app).',
      'Maker pages checked for dictation apps with a meeting mode: [Hex](https://anoma.ly/hex), [MacParakeet](https://www.macparakeet.com), [OpenWhispr](https://openwhispr.com), [Voibe](https://getvoibe.com).',
      'Maker pages checked for transcription and caption tools: [AudioScript](https://audioscript.looplooptech.com), [Cicada](https://cicada.indaloop.app), [Memo AI](https://memo.ac), [TranscriptionSuite](https://transcriptionsuite.app).',
      'Maker pages checked for memory and workflow apps: [Minutes](https://useminutes.app), [Perfect Memory AI](https://perfectmemory.ai), [Thunai Edge](https://thunai.ai/edge).',
      'Maker pages checked for self-hosted servers and bots: [Vexa](https://vexa.ai), [Diariz](https://diariz.app), [Riffado](https://riffado.com).',
      'Maker page checked for the narrow scribe tool named in the kinds section: [OpenScribe](https://www.openscribe.org).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local AI Meeting Notes Apps for iPhone](/power-local-llm/best-local-ai-meeting-notes-apps-for-iphone): a separate list with its own picks for one device.',
      '[Best Local AI Meeting Notes Apps for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac): a separate list with its own picks for one device.',
      '[Best Local AI Meeting Notes Apps for Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows): a separate list with its own picks for one device.',
      '[Best Open-Source Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps-open-source): a separate list with its own picks for open-source apps.',
      '[Local AI Speech-to-Text Apps Compared](/power-local-llm/local-ai-speech-to-text-apps-compared): the wider comparison; it treats meeting recorders as one of seven kinds, while this guide covers meeting apps only.',
      '[Local AI Dictation Apps Compared](/power-local-llm/local-ai-dictation-apps-compared): the comparison for apps that type your speech into other apps; several of them have a meeting mode and appear in both tables.',
      '[Local AI Notes Apps Compared](/power-local-llm/local-ai-notes-apps-compared): the comparison for notes apps, a next step once a meeting has been transcribed.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the umbrella guide that compares speech-to-text, text-to-speech and voice agents by attribute.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps), [Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps) and [Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): the picks lists for the neighbouring jobs.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Meeting notes', 'Transcription', 'Speaker diarization'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-meeting-notes-apps-compared',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-ai-meeting-notes-apps',
  roundup: { cats: ['meeting-notes'], columns: ['interfaces'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
