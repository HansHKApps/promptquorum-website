import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-speech-to-text-apps-compared/de'
import { copy as fr } from './local-ai-speech-to-text-apps-compared/fr'
import { copy as ja } from './local-ai-speech-to-text-apps-compared/ja'
import { copy as zh } from './local-ai-speech-to-text-apps-compared/zh'
import { copy as es } from './local-ai-speech-to-text-apps-compared/es'
import { copy as pt } from './local-ai-speech-to-text-apps-compared/pt'
import { copy as ar } from './local-ai-speech-to-text-apps-compared/ar'
import { copy as ko } from './local-ai-speech-to-text-apps-compared/ko'

// Guide (pilot): speech-to-text apps. Question answered: "what kinds of speech-to-text apps exist and how do they differ?"
// The list page best-offline-speech-to-text-apps answers "which one should I pick?"; this guide has no picks and no ranking.
// The directory tag speech-to-text is broad (dictation, meeting, subtitle and developer tools also carry it), so the kinds section
// is the map and the dictation / meeting-notes guides are linked as the deeper per-kind comparisons.
export const en: GuideCopy = {
  title: 'Local AI Speech-to-Text Apps Compared: Kinds, Platforms and Licences',
  seoTitle: 'Local AI Speech-to-Text Apps Compared: Kinds, Licences',
  metaDescription: 'Local speech-to-text apps compared by kind: transcribers, dictation, meetings, subtitles and libraries. Platforms, price, licence and where they run.',
  twitterDescription: 'Seven kinds of local speech-to-text apps and how they differ: where they run, how you use them, platforms, price and licence, in one table.',
  intro: 'Speech-to-text apps are not one kind of product: some transcribe recordings, some type what you say into other apps, some record meetings, and some are libraries for developers. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the speech-to-text tag into seven kinds and shows how they differ in where they run, how you use them, which platforms they support and what they cost. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local speech-to-text apps who first need to know which kind of app fits their job: transcribing recordings, dictating, recording meetings, making subtitles or building with code',
  readTime: '8 min read',
  primaryTerm: 'speech-to-text apps compared',
  targetKeywords: ['speech to text apps compared', 'local speech to text comparison', 'types of speech to text apps', 'offline transcription apps comparison', 'speech to text alternatives', 'dictation vs transcription app', 'open source speech to text apps', 'local speech recognition apps'],
  leadAnswerBlock: '**The {N} speech-to-text apps in the directory fall into seven kinds: recording transcribers, dictation apps, meeting recorders, subtitle and caption tools, developer libraries, self-hosted servers and multi-purpose apps. They differ in where they run, how you use them, platforms, price and licence.**',
  quickAnswer: {
    question: 'What kinds of speech-to-text apps exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds, and the job decides the kind: a finished recording, live speech typed into another app, a meeting, subtitles, or your own code. Within a kind, apps differ in where they run (Local or Hybrid), how you use them, which platforms they support, and their price and licence.',
    bullets: [
      'Recordings and files: recording transcribers and subtitle tools. Live speech in other apps: dictation apps.',
      'Calls and meetings: meeting recorders and notetakers, or self-hosted servers if you run the system yourself.',
      'Your own code: command-line tools, libraries and servers. One feature among many: multi-purpose apps.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Speech-to-text apps turn voice into text in seven different ways, so the useful comparison is first by kind and then by where they run, interface, platform, price and licence.',
    plain: 'Speech-to-text means software that writes down what is said. Some apps do it for a finished recording, some while you speak, some for a whole meeting, and some are building blocks for developers. “Local” means the work runs on your own computer or phone; “Hybrid” means parts can use a cloud service.',
    items: [
      'Seven kinds: recording transcribers, dictation apps, meeting recorders, subtitle and caption tools, command-line tools and libraries, self-hosted servers, and multi-purpose apps.',
      'The directory’s speech-to-text tag is broad: many apps in the table are dictation or meeting apps that also transcribe, and those jobs have their own guides.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of offline speech-to-text apps](/power-local-llm/best-offline-speech-to-text-apps).',
    ],
  },
  kinds: {
    title: 'Seven Kinds of Speech-to-Text Apps',
    text: 'The kinds below follow what each maker says its product is. One app can sit in more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Recording and file transcribers.** You give the app a recording or an audio or video file and get a transcript back, and some also export subtitle files. They run as desktop or phone apps and suit interviews, lectures and voice memos. Examples: {app:vibe-transcribe}, {app:aiko}, {app:private-transcriber}, {app:whisper-notes}.',
      '**Dictation apps.** You speak, and the app types the text at the cursor in whichever app has focus, usually after a keyboard shortcut. They are built for live speech instead of long recordings, and some also transcribe files. Examples: {app:handy}, {app:voiceink}, {app:superwhisper}, {app:hyprwhspr}. The [dictation comparison](/power-local-llm/local-ai-dictation-apps-compared) goes deeper.',
      '**Meeting recorders and notetakers.** They capture a call as it happens, often from your computer’s own audio so that no bot joins, and turn it into a transcript. Typical extras are speaker labels and written summaries. Tell the people on the call that you are recording; consent rules differ by country. Examples: {app:meetily}, {app:aloe-scribe}, {app:openoats}. The [meeting notes comparison](/power-local-llm/local-ai-meeting-notes-apps-compared) goes deeper.',
      '**Subtitle, caption and translation tools.** They turn video or live audio into timed text: subtitle files for video editors, live captions of what your computer plays, or translated speech for conversations. Examples: {app:autosubs}, {app:audioscript}, {app:sokuji}.',
      '**Command-line tools, libraries and toolkits.** They have no window: you call them from a terminal or from code, so they suit scripts, batch jobs and apps you build yourself. Examples: {app:whisper-cpp}, {app:whisperx}, {app:speechbrain}, {app:voz}. For the two Whisper engines, see [whisper.cpp vs faster-whisper](/power-local-llm/local-whisper-stt-comparison).',
      '**Self-hosted servers and web apps.** You run them on a computer you control and use them from a browser or over an API; some join online meetings as a bot, and some also offer a hosted service. Examples: {app:vexa}, {app:riffado}, {app:diariz}.',
      '**Multi-purpose apps with speech to text as one feature.** Voice studios, journals and video editors that include transcription next to other jobs, so speech to text is part of the product and not its whole purpose. Examples: {app:voicebox}, {app:ultrajournal}, {app:baocut}.',
    ],
  },
  differ: {
    title: 'How Speech-to-Text Apps Differ',
    items: [
      '**Where the work runs.** The Runs column shows Local or Hybrid. Local means the model runs on your own device; Hybrid means parts can use a cloud service or a remote model server, so check the review before you process sensitive audio.',
      '**How you use it.** The Interface column shows a desktop app, mobile app, command-line interface, web UI, library or SDK, or plugin. Dictation apps usually start from a hotkey, transcribers have a window for files, and libraries have no window at all.',
      '**Platforms and chips.** Mac, Windows, Linux, iPhone and iPad, Android, web and self-hosted all appear in the table. Some apps support only one system, and some Mac apps need an Apple silicon chip; the maker’s page states the exact requirements.',
      '**Price and licence.** Each app is labelled Free, Freemium or Paid and has a licence label. Open-source licences such as MIT or GPL-3.0 let you read the code, closed-source apps do not, and the speech models an app downloads can carry their own licences.',
      '**What goes in and what comes out.** Some apps take a finished file and return a transcript or subtitle file, some take live speech and type it at the cursor, and some take a call and return a transcript with speaker labels and a summary. The maker’s page and the review say which of these an app offers.',
      '**Connections to other tools.** Some apps and libraries describe an HTTP or OpenAI-compatible API, a plugin for video editors, or summaries through a local model server such as Ollama. The table has no column for these, so check the maker’s page: the READMEs of [Vibe](https://github.com/thewh1teagle/vibe) and [whisper.cpp](https://github.com/ggml-org/whisper.cpp) describe an HTTP API and an HTTP server example.',
      '**Last update.** Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months. A date shows that a project has changed, not how well it handles your audio.',
    ],
  },
  table: {
    title: 'All {N} Speech-to-Text Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the speech-to-text tag, including dictation and meeting apps that also transcribe. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review, and read down a column to compare one fact; PromptQuorum has not run speed or accuracy comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, GPL-3.0 or Proprietary. A label can carry a note such as “models carry their own licences”, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the model runs on your own device. Hybrid means parts can use a cloud service or a remote model server; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Command-line interface, Web UI, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of offline speech-to-text apps](/power-local-llm/best-offline-speech-to-text-apps).',
      'It makes no claim about accuracy, speed or language quality. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or accuracy comparisons on these apps.',
      'Facts change. Prices, licences, platforms and models change with new releases, so check the maker’s page before you install or pay.',
      'Local does not mean private by default. Hybrid apps can use a cloud service, and model downloads and updates need a connection; read the app’s privacy information before you process sensitive audio.',
      'Recording or transcribing other people can need their consent, and the rules differ by country. This guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or store listing. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'PromptQuorum has not run speed or accuracy comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of speech-to-text apps?', a: 'There are seven kinds in the directory: recording transcribers, dictation apps, meeting recorders and notetakers, subtitle and caption tools, command-line tools and libraries, self-hosted servers, and multi-purpose apps such as voice studios or video editors. Many apps cover more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What is the difference between speech-to-text and dictation?', a: 'Speech-to-text is the general job of turning speech into text, and it covers recordings, live speech and meetings. Dictation is the live kind: you speak and the app types the text at the cursor in the app you are using. Some dictation apps also transcribe files and some transcribers also offer dictation, so check the app’s page; see the [dictation comparison](/power-local-llm/local-ai-dictation-apps-compared).' },
      { q: 'What is the difference between a meeting recorder and a transcription app?', a: 'A transcription app works on a file you already have, while a meeting recorder captures a call as it happens, often from your computer’s own audio, and usually adds speaker labels or a summary. Several meeting recorders also import files, so the line is blurry; see the [meeting notes comparison](/power-local-llm/local-ai-meeting-notes-apps-compared).' },
      { q: 'Do these apps run on my device or in the cloud?', a: 'The Runs column answers it per app: Local means the model runs on your own device, and Hybrid means parts can use a cloud service or a remote model server. In a Hybrid app the cloud part can be the default or an option, and even Local apps need a connection to download models, so read the review before you process sensitive audio.' },
      { q: 'Which speech-to-text apps are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source: some free apps are closed source, and some open-source apps have paid builds or paid tiers. The speech models an app downloads can carry their own licences.' },
      { q: 'Can I use a speech-to-text app from my own code?', a: 'Yes, if it belongs to the command-line, library or server kinds: those are called from a terminal, a script or over an HTTP API. The [whisper.cpp README](https://github.com/ggml-org/whisper.cpp) describes an HTTP server example and the [WhisperX README](https://github.com/m-bain/whisperX) describes use from the command line or from Python.' },
      { q: 'Do these apps support my language?', a: 'It depends on the speech model an app uses, and the maker’s page states it, not this table. Check the app’s language list and try a short sample of your own audio, because a language count says which languages are offered, not how well each one is transcribed.' },
      { q: 'Which speech-to-text app should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of offline speech-to-text apps](/power-local-llm/best-offline-speech-to-text-apps), or use the list for one device: [iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone), [Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) or [Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for recording transcribers: [Vibe](https://github.com/thewh1teagle/vibe), [Aiko](https://sindresorhus.com/aiko), [Private Transcriber Offline](https://private-transcriber.com), [Whisper Notes](https://whispernotes.app).',
      'Maker pages checked for dictation apps: [Handy](https://handy.computer), [VoiceInk](https://tryvoiceink.com), [Superwhisper](https://superwhisper.com), [hyprwhspr](https://hyprwhspr.com).',
      'Maker pages checked for meeting recorders: [Meetily](https://meetily.ai), [Aloe Scribe](https://aloescribe.ai), [OpenOats](https://openoats.com).',
      'Maker pages checked for subtitle, caption and translation tools: [AutoSubs](https://tom-moroney.com/auto-subs), [AudioScript](https://audioscript.looplooptech.com), [Sokuji](https://sokuji.kizuna.ai).',
      'Maker pages checked for command-line tools, libraries and toolkits: [whisper.cpp](https://github.com/ggml-org/whisper.cpp), [WhisperX](https://github.com/m-bain/whisperX), [SpeechBrain](https://speechbrain.github.io), [Voz](https://desertant.com).',
      'Maker pages checked for self-hosted servers and web apps: [Vexa](https://vexa.ai), [Riffado](https://riffado.com), [Diariz](https://diariz.app).',
      'Maker pages checked for multi-purpose apps: [Voicebox](https://voicebox.sh), [UltraJournal](https://ultrajournal.app), [BaoCut](https://baocut.com).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Offline Speech-to-Text Apps for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone): a separate list with its own picks for one device.',
      '[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac): a separate list with its own picks for one device.',
      '[Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows): a separate list with its own picks for one device.',
      '[Local AI Dictation Apps Compared](/power-local-llm/local-ai-dictation-apps-compared): the same kind of comparison for apps that type your speech into other apps.',
      '[Local AI Meeting Notes Apps Compared](/power-local-llm/local-ai-meeting-notes-apps-compared): the same kind of comparison for meeting recorders and notetakers.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the umbrella guide that compares speech-to-text, text-to-speech and voice agents by attribute.',
      '[whisper.cpp vs faster-whisper](/power-local-llm/local-whisper-stt-comparison): a close comparison of two Whisper engines from the library kind.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps), [Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps) and [Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the picks lists for the neighbouring jobs.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Speech-to-text', 'Transcription', 'Dictation'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-speech-to-text-apps-compared',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-offline-speech-to-text-apps',
  roundup: { cats: ['speech-to-text'], columns: ['interfaces'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
