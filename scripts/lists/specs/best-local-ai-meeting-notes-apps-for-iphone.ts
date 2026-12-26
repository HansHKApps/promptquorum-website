import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-meeting-notes-apps-for-iphone/de'
import { copy as fr } from './best-local-ai-meeting-notes-apps-for-iphone/fr'
import { copy as ja } from './best-local-ai-meeting-notes-apps-for-iphone/ja'
import { copy as zh } from './best-local-ai-meeting-notes-apps-for-iphone/zh'
import { copy as es } from './best-local-ai-meeting-notes-apps-for-iphone/es'
import { copy as pt } from './best-local-ai-meeting-notes-apps-for-iphone/pt'
import { copy as ar } from './best-local-ai-meeting-notes-apps-for-iphone/ar'
import { copy as ko } from './best-local-ai-meeting-notes-apps-for-iphone/ko'

// Sub-list of best-local-ai-meeting-notes-apps (wave 3): "which meeting notes app should I install on an iPhone?"
// Meeting notes = record a meeting or a room, get a transcript and a summary back. Typing by voice is the dictation list, plain recordings the speech-to-text list.
// Picks chosen for the iPhone: iOS version, price type, extras; each verified on the maker's own page or App Store listing on 2026-12-26.
// Checked and rejected (not a meeting recorder on the iPhone, or no finished iPhone app): Yogurt (iPhone version is a TestFlight public beta, on-device summaries not stated), Cicada (TestFlight beta, iOS 26, imports only),
// Shiyin (iPhone transcription runs on servers), OpenWhispr (iPhone meeting features not stated), Hex and Blitztext (iPhone is a dictation keyboard), Hovor (dictation, cloud by default), Nomily (companion for a hardware recorder), Notely Voice (hybrid voice-note app; pricing page and homepage disagree on what the free plan includes).
export const en: ListCopy = {
  title: 'Best Local AI Meeting Notes Apps for iPhone: 8 Picks for Recording and Summaries',
  seoTitle: 'Best Local AI Meeting Notes Apps for iPhone: 8 Picks',
  metaDescription: 'Eight iPhone apps that record, transcribe and summarize meetings on the phone: LocalBrief, Clearminutes, Basil and more. iOS version, price type, licence.',
  twitterDescription: 'Which meeting notes app should you install on an iPhone? Eight picks that record, transcribe and summarize on the phone, by iOS version, price type and extras, with facts from the app records.',
  intro: 'Eight apps cover the main ways to record a meeting and get a transcript and notes on an iPhone: {app:localbrief}, {app:clearminutes}, {app:basil}, {app:lyonesse}, {app:thoth-ai-scribe}, {app:vocatim}, {app:viska} and {app:ondia}. This list is picked for the phone: which iOS version each app needs, how you pay and what you get back after the meeting. For every device see the [meeting notes list for all devices](/power-local-llm/best-local-ai-meeting-notes-apps), for typing by voice the [dictation list for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone), and for turning a recording into text the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone). Price type, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed meeting-notes apps whose record names iOS.',
  audience: 'iPhone owners who want to record meetings, interviews and lectures and get a transcript and notes without sending the audio to a cloud notetaker',
  readTime: '8 min read',
  primaryTerm: 'local AI meeting notes apps for iPhone',
  targetKeywords: ['meeting notes app iphone offline', 'ai meeting notes iphone', 'offline meeting transcription iphone', 'record meeting iphone transcribe summarize', 'private meeting notes app iphone', 'on-device meeting notes iphone', 'best ai note taker iphone', 'meeting recorder app iphone no bot'],
  leadAnswerBlock: '**Start with LocalBrief: according to its maker it records, transcribes and writes briefs on the iPhone, is free to start and sells Pro as a one-time upgrade. Pick Clearminutes if you also use a Mac or Windows PC.** Calls on a computer belong on the [Mac list](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac).',
  quickAnswer: {
    question: 'What is the best local AI meeting notes app for iPhone?',
    answer: 'It depends on your iOS version and how you want to pay. LocalBrief is the free-to-start pick with a one-time upgrade, Clearminutes suits people who also use a Mac or Windows PC, and Basil, Lyonesse and Thoth write summaries on iPhones that run iOS 26. Vocatim adds Apple Watch recording, Viska is a one-time purchase that also runs on Android, and Ondia is an iPhone and iPad transcriber.',
    bullets: [
      'Free to start with a one-time upgrade: LocalBrief. Notes that continue on a Mac or Windows PC: Clearminutes.',
      'iPhones on iOS 26: Basil (Apple Intelligence summaries), Lyonesse (chat across your notes) or Thoth (speaker labels, optional cloud with your own key).',
      'Apple Watch recording: Vocatim. One-time purchase on iPhone and Android: Viska. iPhone and iPad only: Ondia.',
      'A call on a computer, with no bot, is a Mac job: see the [meeting notes list for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac).',
      'Typing by voice and plain recordings are different jobs: see the [dictation list for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone) and the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight iPhone meeting-notes apps are picked by iOS version, price type and extras, with platforms, price type and licence read from each app’s directory record.',
    plain: 'A meeting-notes app records a meeting, writes a transcript and then a summary with decisions or action items. “Local” means the app does that work on your own iPhone instead of a web service, and “bot-free” only means that no recorder joins a call. Some apps also offer optional online features, so check the Runs column.',
    items: [
      'Free to start with a one-time upgrade: {app:localbrief}. Notes that continue on a Mac or Windows PC: {app:clearminutes}.',
      'iPhones on iOS 26: {app:basil}, {app:lyonesse} and {app:thoth-ai-scribe}.',
      'Apple Watch recording: {app:vocatim}. One-time purchase on iPhone and Android: {app:viska}. iPhone and iPad only: {app:ondia}.',
      'A call on a computer, with no bot, is a Mac job and has its own list: see the [meeting notes list for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac).',
      'Typing by voice and plain recordings are different jobs and have their own lists: see the [dictation list for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone) and the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).',
    ],
  },
  which: {
    title: 'Check the iOS Version First, Then Pick by Price and What You Need Back',
    text: '**Check which iOS version your iPhone runs first, then choose by how you want to pay and what the notes must do.** This page covers the iPhone; the [list for all devices](/power-local-llm/best-local-ai-meeting-notes-apps) has the full spread, and the lists for [Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac), [Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows) and [open source](/power-local-llm/best-local-ai-meeting-notes-apps-open-source) cover the rest. Each line below names the app to try first.',
    items: [
      '**An iPhone that cannot run iOS 26:** {app:localbrief}, {app:clearminutes} and {app:vocatim} list iOS 17 or later, and {app:viska} and {app:ondia} list iOS 18 or later. {app:basil}, {app:lyonesse} and {app:thoth-ai-scribe} list iOS 26.',
      '**Free to start, with a one-time upgrade:** {app:localbrief}. **A free iPhone plan that caps AI summaries:** {app:clearminutes}.',
      '**Pay once and keep it:** {app:viska} and {app:vocatim} are one-time purchases according to their sites, and {app:lyonesse} lists a lifetime option.',
      '**The same notes on a Mac or Windows PC:** {app:clearminutes} has Mac and Windows apps, and {app:basil} and {app:thoth-ai-scribe} have Mac apps.',
      '**Summaries from Apple Intelligence on a newer iPhone:** {app:basil}, or {app:ondia} with its Pro plan. **Chat with your notes afterwards:** {app:lyonesse}.',
      '**Recording from your wrist, or on an Android phone too:** {app:vocatim} for Apple Watch, {app:viska} for Android. **A call on a computer:** the [Mac list](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'localbrief',
      role: 'Free-to-Start Recorder With a One-Time Upgrade',
      bestFor: 'Free start, one-time Pro, iOS 17',
      why: '**LocalBrief is an offline meeting recorder for iPhone, iPad and Mac that is free to start and sells Pro as a one-time upgrade.** Its [App Store listing](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) says it requires iOS 17 or later and that recording, transcription and AI briefs run on the device, with live captions while you record and sharing from Voice Memos; [the maker’s site](https://localbrief.codecocoa.com) says no account is needed and that recording continues with the screen locked.',
      skip: 'Skip it if you want speaker labels or iCloud sync without paying: the [listing](https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380) places both in the Pro upgrade.',
    },
    {
      slug: 'clearminutes',
      role: 'iPhone Recorder With Mac and Windows Apps',
      bestFor: 'iPhone plus a computer',
      why: '**Clearminutes is a meeting recorder for iPhone with Mac and Windows apps, and [the maker’s site](https://clearminutes.app) says the iPhone app records and transcribes on the phone with no bot and no account.** The site lists iOS 17 or later, shows a summary with key decisions and action items, describes the finished note waiting on your Mac afterwards, and says the iPhone app is free with a monthly cap on AI summaries.',
      skip: 'Skip it if you want open source or rely on AI summaries every day: the [site](https://clearminutes.app) names no open-source licence, and the free iPhone plan caps AI summaries each month, with Pro bought through the App Store.',
    },
    {
      slug: 'basil',
      role: 'iOS 26 Recorder With Apple Intelligence Summaries',
      bestFor: 'Newer iPhones, Apple Intelligence',
      why: '**Basil is a meeting recorder for iPhone, iPad and Mac that, according to [its site](https://basilai.app), records through the iPhone microphone and runs transcription and summaries on the device by default.** The [App Store listing](https://apps.apple.com/us/app/basil-private-ai-note-taker/id6749776500?platform=iphone) says it requires iOS 26 or later, writes summaries, action items and decisions with Apple Intelligence on devices that support it, and can import audio and video files.',
      skip: 'Skip it if your iPhone cannot run iOS 26 or Apple Intelligence, or if you need every language to work offline: the [site](https://basilai.app) says offline use depends on your language and settings, and some languages use Apple’s online speech recognition. Check the plan screen in the app for what the free plan includes.',
    },
    {
      slug: 'lyonesse',
      role: 'Meeting Notes Plus Chat Across Your Notes',
      bestFor: 'Chat with notes, lifetime option',
      why: '**Lyonesse is an offline transcription and meeting-notes app for iPhone, iPad and Mac that records meetings or lectures, shows live captions and writes summaries on the device.** [The maker’s site](https://lyonesse.app) says no account is needed, that it works in airplane mode after the speech and AI models are downloaded once, and that you can chat across your notes; the [App Store listing](https://apps.apple.com/app/id6754086711) adds on-device speaker labels and a lifetime purchase next to monthly and yearly plans.',
      skip: 'Skip it if your iPhone runs an older iOS: the listing says iOS 26 or later, and the site says the on-device AI works best on Apple Intelligence hardware, iPhone 15 Pro or later. The listing says optional iCloud sync is on by default, so switch it off if notes should stay on the phone.',
    },
    {
      slug: 'thoth-ai-scribe',
      role: 'Scribe With Speaker Labels and Optional Own-Key Cloud',
      bestFor: 'Speaker labels, many export formats',
      why: '**Thoth is a scribe app for iPhone, iPad and Mac that, per [its site](https://www.thoth-app.com), records, transcribes, identifies speakers and summarizes on the phone.** The [App Store listing](https://apps.apple.com/app/thoth-your-private-ai-scribe/id6756965313) says it requires iOS 26 or later, writes summaries with decisions and action items, and exports to PDF, Markdown, SRT and other formats.',
      skip: 'Skip it if you want no cloud option in the app: the [site](https://www.thoth-app.com) says cloud AI from OpenAI, Anthropic or Google is optional, needs your own API key and receives only the transcript text. The listing says the free tier limits AI actions each month and the length of a recording.',
    },
    {
      slug: 'vocatim',
      role: 'One-Time Purchase With Apple Watch Recording',
      bestFor: 'Apple Watch, named speakers',
      why: '**Vocatim is a one-time-purchase transcription and meeting-notes app for iPhone, iPad, Mac and Apple Watch.** [The maker’s site](https://vocatim.app) says it requires iOS 17 or later, records with the microphone or takes imported files and Voice Memos, labels speakers by name and recognizes them in later recordings, writes summaries, decisions and tasks with a local model, and works offline once the models are downloaded; the watch records on its own microphone and the iPhone does the transcription.',
      skip: 'Skip it if you want a free app or a bot-free call recorder on the iPhone: the free tier covers only the first stretch of each recording, and the [site](https://vocatim.app) describes call capture without a bot for the Mac, with macOS 15.2 or later.',
    },
    {
      slug: 'viska',
      role: 'One-Time Purchase on iPhone and Android',
      bestFor: 'iPhone and Android, pay once',
      why: '**Viska is a paid meeting-notes app for iPhone, iPad and Android that records or imports meetings and transcribes them with Whisper on the phone.** [The maker’s site](https://viskalocal.com) says you ask a local language model for summaries and action items, that it is a one-time purchase with no subscription and that it works offline once the models are downloaded; the [App Store listing](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) says it requires iOS 18 or later and can separate speakers.',
      skip: 'Skip it if you want a trial or a one-tap summary template: the [site](https://viskalocal.com) says there is no trial, advises an iPhone 14 or newer and describes summaries as questions you put to its on-device chat. It lists phone apps and no desktop app.',
    },
    {
      slug: 'ondia',
      role: 'iPhone and iPad Transcriber With On-Device Whisper',
      bestFor: 'iPhone only, Whisper on the device',
      why: '**Ondia is an iPhone and iPad app that turns meetings, lectures and interviews into text with Whisper on the device.** [The maker’s site](https://getondia.com) says it separates and labels speakers on the device, works in airplane mode after a one-time model download, requires iOS 18 or later and works best on an iPhone 13 or newer; summaries, key points and action items need Apple Intelligence and the Pro plan.',
      skip: 'Skip it if you want a recorder that also runs on a Mac or an Android phone, or summaries on an iPhone without Apple Intelligence: Ondia is iPhone and iPad only, and its free plan covers only the first stretch of each recording.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by iOS Version, Price Type and Where the Work Runs',
    items: [
      '**Check your iOS version first.** The makers state their own limits: LocalBrief, Clearminutes and Vocatim list iOS 17 or later, Viska and Ondia list iOS 18 or later, and Basil, Lyonesse and Thoth list iOS 26; the summaries of Basil and Ondia use Apple Intelligence, which only some iPhones support.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; Viska and Vocatim are one-time purchases according to their sites, LocalBrief sells Pro once, and Lyonesse, Thoth and Basil list a lifetime option next to subscriptions. In-app prices change, so open the App Store listing for the current ones.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Thoth offers optional cloud AI with your own key, and Basil’s site says some languages use Apple’s online speech recognition when on-device live transcription is off, so look at the settings before you rely on them.',
      '**Test the app offline before the meeting.** Download the speech and AI models while you are online, switch on airplane mode and record one short test; the makers of Lyonesse, Ondia and Viska say their apps work without a connection after the models are downloaded.',
      '**Decide about sync and exports.** Lyonesse, LocalBrief Pro and Thoth use iCloud for sync, and Thoth exports to formats such as PDF and Markdown; choose an app whose sync and export settings match where your notes are allowed to go.',
      '**Remember what the iPhone records.** The picks record through the microphone or import a file, and the makers describe bot-free capture of Zoom, Teams or Meet calls for their Mac apps, so use the [Mac list](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac) for calls on a computer. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} iPhone Meeting-Notes Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged meeting notes and whose record lists iOS under platforms. It can also contain voice-note apps with optional online modes and apps whose iPhone version is a beta, so read the Runs column and the review before you pick from it. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price type, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself, and the speech models an app downloads carry their own licences.',
      'The picks follow each maker’s website or App Store listing, linked in the picks, including the iOS version they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, speed or summary quality.',
      'An app is only listed with its own PromptQuorum review, and the built-in Voice Memos app and notetakers inside video-call software are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Expecting an iPhone app to join a call.** Basil, LocalBrief and Vocatim describe bot-free capture of call audio for their Mac apps, while the iPhone apps record through the microphone or import a file; for a call on a computer use the [Mac list](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac).',
      '**Installing before checking the iOS version.** The [Basil](https://apps.apple.com/us/app/basil-private-ai-note-taker/id6749776500?platform=iphone), [Lyonesse](https://apps.apple.com/app/id6754086711) and [Thoth](https://apps.apple.com/app/thoth-your-private-ai-scribe/id6756965313) listings require iOS 26 or later, and summaries from Apple Intelligence need a supported iPhone, so open Settings, General, About first.',
      '**Assuming “on the device” means “offline in every setting”.** [Basil’s site](https://basilai.app) says offline use depends on your language and settings, and [Thoth’s site](https://www.thoth-app.com) says cloud AI is optional with your own key; check the Runs column and each pick’s line.',
      '**Trusting the offline claim without a test.** Download the models while you are online, switch on airplane mode and record a short test meeting before you depend on the app.',
      '**Leaving sync on without noticing.** The [Lyonesse listing](https://apps.apple.com/app/id6754086711) says optional iCloud sync is on by default, and LocalBrief and Thoth also offer iCloud sync, so check where your notes are stored.',
      '**Recording without telling people.** A recorder on a phone shows nobody that it is recording, so tell participants and get consent where the law requires it, because rules on recording differ by country and some require everyone to agree. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI meeting notes app for iPhone?', a: 'It depends on your iOS version and how you want to pay. LocalBrief is the free-to-start pick with a one-time upgrade, Clearminutes suits people who also use a Mac or Windows PC, and Basil, Lyonesse and Thoth are the options on iOS 26. Vocatim, Viska and Ondia are the one-time or iPhone-only choices; the picks above give the reason for each.' },
      { q: 'Which of these meeting notes apps work on an older iPhone?', a: 'It depends on the iOS version. According to the makers’ pages and listings, LocalBrief, Clearminutes and Vocatim list iOS 17 or later, Viska and Ondia list iOS 18 or later, and Basil, Lyonesse and Thoth list iOS 26 or later. Summaries from Apple Intelligence, which Basil and Ondia use, also need a supported iPhone.' },
      { q: 'Which of these iPhone apps are free or a one-time purchase?', a: 'LocalBrief and Clearminutes are free to start, and LocalBrief sells Pro as a one-time upgrade. Viska and Vocatim are one-time purchases according to their sites, and Lyonesse, Thoth and Basil list a lifetime option next to subscriptions; the Price column shows free, freemium or paid, so check each listing for what the free plan includes.' },
      { q: 'Can an iPhone app record a Zoom or Teams call without a bot?', a: 'The makers of Basil, LocalBrief and Vocatim describe bot-free call capture for their Mac apps and describe the iPhone apps as recording through the microphone or importing a file, so for a call on a computer use the [meeting notes list for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac).' },
      { q: 'Do these meeting notes apps work without internet?', a: 'Usually after a download: local apps fetch speech and AI models on first use, and the makers of Lyonesse, Ondia and Viska say their apps then work without a connection. The Runs column shows Local or Hybrid, and Basil’s site says some languages use online speech recognition in some settings; to check your own setup, switch on airplane mode after the download and record a short test.' },
      { q: 'Does the iPhone not already transcribe voice memos?', a: 'Apple’s [iPhone User Guide](https://support.apple.com/guide/iphone/record-a-voice-memo-iph0dd9e7c9f/ios) lists a topic called View a transcription under Voice Memos; check it for the iPhone models and languages it supports. This list covers separate meeting apps, which their makers describe with extras such as speaker labels, summaries and chat over your notes; PromptQuorum did not compare them with the built-in app.' },
      { q: 'Do I need to tell people I am recording?', a: 'Often, but it depends on where you and the participants are: rules on recording differ by country, and some require everyone to agree. A phone recorder shows nobody that it is recording, so tell participants and get consent where the law requires it. PromptQuorum gives no legal advice; check the rules that apply to you.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website or App Store listing, linked from its pick and from its PromptQuorum review.',
      '[Apple’s iPhone User Guide, Voice Memos](https://support.apple.com/guide/iphone/record-a-voice-memo-iph0dd9e7c9f/ios): the built-in feature mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): the parent list with picks for Mac, Windows, Linux, phones and a server.',
      '[Best Local AI Meeting Notes Apps for Mac](/power-local-llm/best-local-ai-meeting-notes-apps-for-mac), [for Windows](/power-local-llm/best-local-ai-meeting-notes-apps-for-windows) and [open source](/power-local-llm/best-local-ai-meeting-notes-apps-open-source): the sibling lists for other devices and for open-source code.',
      '[Best Offline Speech-to-Text Apps for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone) and [Best Offline Dictation Apps for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone): the neighbour lists for turning a recording into text and for typing by voice.',
      '[Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): where to keep and search the notes once the meeting is written up.',
      '[Best Local AI Apps for iPad](/power-local-llm/best-local-ai-apps-for-ipad): most of these picks also run on an iPad.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Meeting notes', 'iPhone', 'Speech recognition'],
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
  slug: 'best-local-ai-meeting-notes-apps-for-iphone',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-meeting-notes-apps',
  roundup: { cats: ['meeting-notes'], plat: 'ios', exclude: ['blitztext', 'hex', 'hovor', 'openwhispr', 'cicada', 'shiyin', 'nomily'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
