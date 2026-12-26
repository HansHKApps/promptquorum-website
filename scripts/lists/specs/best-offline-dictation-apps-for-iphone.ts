import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-dictation-apps-for-iphone/de'
import { copy as fr } from './best-offline-dictation-apps-for-iphone/fr'
import { copy as ja } from './best-offline-dictation-apps-for-iphone/ja'
import { copy as zh } from './best-offline-dictation-apps-for-iphone/zh'
import { copy as es } from './best-offline-dictation-apps-for-iphone/es'
import { copy as pt } from './best-offline-dictation-apps-for-iphone/pt'
import { copy as ar } from './best-offline-dictation-apps-for-iphone/ar'
import { copy as ko } from './best-offline-dictation-apps-for-iphone/ko'

// Sub-list (wave 1): dictation on an iPhone. Question answered: "which dictation app should I pick to type by voice into other iPhone apps?"
// Parent: best-offline-dictation-apps. Recordings and files belong to the speech-to-text lists; this page is voice keyboards and live typing.
// Picks were checked on each maker's own page or App Store listing (keyboard, on-device mode); the all-apps table is dictation + platform ios.
export const en: ListCopy = {
  title: 'Best Offline Dictation Apps for iPhone: 8 Picks for Voice Keyboards and Voice Notes',
  seoTitle: 'Best Offline Dictation Apps for iPhone: 8 Voice Keyboards',
  metaDescription: 'Eight iPhone voice keyboards that type your speech into other apps on the phone: Hex, SpeakUp, Blitztext, KeySay and more, with price and licence.',
  twitterDescription: 'Which dictation app should you pick on an iPhone? Eight voice keyboards and voice-notes apps, by language, price and where the speech is processed, with facts from the app records.',
  intro: 'Eight apps cover the main ways to type by voice on an iPhone: {app:hex}, {app:speakup}, {app:blitztext}, {app:keysay}, {app:diction}, {app:typewhisper}, {app:spokenly} and {app:notely-voice}. This list is for dictation, which means speaking into other iPhone apps through a voice keyboard; to turn recordings and files into text, use the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone). Price, platforms, licence and last update in the table come from each app’s directory record, and the table at the end lists all {N} dictation apps whose record lists iOS.',
  audience: 'iPhone owners who want to dictate into other apps with a speech model that runs on the phone',
  readTime: '7 min read',
  primaryTerm: 'offline dictation app iPhone',
  targetKeywords: ['offline dictation app iphone', 'best dictation app for iphone', 'iphone voice keyboard offline', 'dictation app iphone offline', 'on-device dictation iphone', 'free dictation app iphone', 'voice to text keyboard iphone', 'iphone dictation alternative'],
  leadAnswerBlock: '**For most iPhone users, install Hex: it is free, open source and has a voice keyboard that, per its privacy page, transcribes on the phone. SpeakUp covers European languages and KeySay is the pay-once option.** For recordings, use the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).',
  quickAnswer: {
    question: 'What is the best offline dictation app for iPhone?',
    answer: 'It depends on your language, your price limit and where you want the speech processed. Hex is the free, open-source all-round pick, SpeakUp is an on-device keyboard for European languages, and KeySay is the pay-once option with a free daily allowance.',
    bullets: [
      'Free and open source: Hex, which also runs on Mac, Windows and Linux. Free with a German interface and a Mac companion: Blitztext.',
      'European languages: SpeakUp. English with a one-time purchase: KeySay.',
      'Choose where the voice goes: Diction (phone, its cloud or your own server), TypeWhisper (Local Only switch) or Spokenly (download a local model).',
      'Voice notes plus a keyboard in one app: Notely Voice.',
      'Recordings and files are a different job: see the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight iPhone dictation apps are picked by language, price and where the speech is processed, with price, platforms and licence read from each app’s directory record.',
    plain: 'Dictation means speaking and having the text typed into the app you are using; on an iPhone this is done by a voice keyboard. “Local” means the app transcribes on the phone instead of sending your voice to a web service. Some apps also offer cloud engines or modes, so check the Runs column.',
    items: [
      'Free for most people: {app:hex} (also Mac, Windows and Linux).',
      'European languages: {app:speakup}. German interface with a Mac app: {app:blitztext}. English, pay once: {app:keysay}.',
      'Choose where the voice goes: {app:diction}, {app:typewhisper} or {app:spokenly}.',
      'Voice notes plus a keyboard: {app:notely-voice}.',
      'Recordings and files are a different job and have their own list: see the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).',
    ],
  },
  which: {
    title: 'Pick by Language and Price First, Then by Where the Voice Is Processed',
    text: '**Pick by language and price first, then by where you want the speech processed.** Each line names the app to try first; for other devices use the [dictation list](/power-local-llm/best-offline-dictation-apps) or its [Android](/power-local-llm/best-offline-dictation-apps-for-android), [Mac](/power-local-llm/best-offline-dictation-apps-for-mac) and [Windows](/power-local-llm/best-offline-dictation-apps-for-windows) versions.',
    items: [
      '**Free keyboard with a published iPhone privacy page:** {app:hex}.',
      '**European languages and no account:** {app:speakup}. **German interface, with a Mac app too:** {app:blitztext}.',
      '**English only, pay once:** {app:keysay}.',
      '**Voice on the phone, in a cloud or on your own server:** {app:diction}.',
      '**Choose the engine yourself:** {app:typewhisper} (Local Only switch) or {app:spokenly} (download a local model first).',
      '**Voice notes plus a keyboard:** {app:notely-voice}.',
    ],
  },
  picks: [
    {
      slug: 'hex',
      role: 'Free Open-Source Keyboard With an iPhone Privacy Page',
      bestFor: 'Free, one app on every device',
      why: '**Hex is a free, MIT-licensed dictation app whose iPhone version has its own keyboard.** [Its website](https://anoma.ly/hex) lists the iPhone app on the App Store, and its [iPhone privacy page](https://anoma.ly/hex/privacy) says transcription happens on the phone, the keyboard makes no network requests and your audio is not uploaded.',
      skip: 'Skip it if you dictate in a language other than English on an older iOS: the [privacy page](https://anoma.ly/hex/privacy) describes Apple’s speech model through iOS, or an English model of its own on iOS versions before 26. Its keyboard asks for Full Access, which the same page says is used for the microphone permission and to share settings and dictations with the Hex app.',
    },
    {
      slug: 'speakup',
      role: 'On-Device Keyboard for European Languages',
      bestFor: 'European languages, no account',
      why: '**SpeakUp installs an iPhone keyboard with a microphone button that types into any app, and its iOS page says transcription runs on the iPhone.** [The maker’s iOS page](https://getspeakup.app/ios/) names a Parakeet-based speech model with a one-time download and says the iPhone app is free, with no subscription, account or in-app purchases.',
      skip: 'Skip it if you dictate outside the European languages on its [iOS page](https://getspeakup.app/ios/), or want long takes without a tap: the page says each recording segment is capped at 60 seconds. The table shows Paid because the maker sells the Mac app separately for a one-time price.',
    },
    {
      slug: 'blitztext',
      role: 'Free Keyboard With a German Interface and a Mac Companion',
      bestFor: 'German speakers with a Mac',
      why: '**Blitztext is a free dictation app for iPhone and Mac with a keyboard of its own on the iPhone.** [The maker’s site](https://blitztext.de) says speech recognition runs on the iPhone and lists the app on the App Store with no subscription, account or Pro version.',
      skip: 'Skip it if you need an English interface: [the maker’s FAQ](https://blitztext.de) says the interface is German so far. The site describes offline use for the Mac app, not for the iPhone app, so dictate once with the network off before you rely on it.',
    },
    {
      slug: 'keysay',
      role: 'English Offline Keyboard With a One-Time Purchase',
      bestFor: 'English, pay once',
      why: '**KeySay is an iPhone voice keyboard that works in other apps and, per its maker, runs Whisper models on the phone.** [The maker’s site](https://keysay.app) says it works offline and offers a one-time purchase, and the [App Store listing](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) describes a free daily dictation allowance that one purchase lifts.',
      skip: 'Skip it if you dictate mostly in other languages: [the maker’s site](https://keysay.app) calls its Phonon-2 model an English specialist and does not list supported languages. The free allowance is daily, so heavy dictation needs the purchase.',
    },
    {
      slug: 'diction',
      role: 'Keyboard With Your Own Speech Server',
      bestFor: 'Choosing phone, cloud or own server',
      why: '**Diction is a free iPhone voice keyboard that lets you choose where your speech is transcribed: on the phone, in Diction’s cloud or on a server you run yourself.** [The maker’s site](https://diction.one) says the on-device mode works offline after a one-time speech-model download and that the self-hosted server is open source and runs with Docker.',
      skip: 'Skip it if you want one fixed setup: [the maker’s site](https://diction.one) says Diction Cloud and self-hosted mode need a connection, and Diction Cloud is a paid subscription. The table shows Hybrid because of these modes, so select the on-device mode on purpose.',
    },
    {
      slug: 'typewhisper',
      role: 'Local Engines With a Local Only Switch',
      bestFor: 'Engine choice, cloud off',
      why: '**TypeWhisper is a dictation app for iPhone, Mac, Windows and Android with a voice keyboard on the iPhone.** [Its iOS docs](https://www.typewhisper.com/en/docs/ios) mention local engines and a Local Only switch that turns off cloud speech recognition, and its [App Store listing](https://apps.apple.com/us/app/typewhisper-app/id6759319267) names WhisperKit, Apple Speech and Parakeet as on-device models.',
      skip: 'Skip it if you want every feature free: [the iOS docs](https://www.typewhisper.com/en/docs/ios) list some features under Premium, while the App Store listing says core local dictation works without an account or subscription. Cloud engines are optional, so check the Local Only setting.',
    },
    {
      slug: 'spokenly',
      role: 'Local Models You Download Yourself',
      bestFor: 'Choosing a local model',
      why: '**Spokenly is a dictation app with an iPhone keyboard that can use on-device Whisper and Parakeet models.** The maker’s [llms.txt](https://spokenly.app/llms.txt) lists Parakeet Ultra as offline on every app platform and a free Local plan with unlimited on-device transcription, and says to download a local model before offline use.',
      skip: 'Skip it if you want local processing out of the box: the same file names ElevenLabs Scribe, a cloud model, as the default dictation model, so choose and download a local one first. It is freemium, so read its plan list before you rely on a feature.',
    },
    {
      slug: 'notely-voice',
      role: 'Voice Notes and a Keyboard in One App',
      bestFor: 'Voice notes plus dictation',
      why: '**Notely Voice is an iPhone voice-notes app that also offers a voice keyboard for dictating into other apps.** Its [privacy policy](https://notelyvoice.ai/privacy) says Whisper can run on the device and that dictation can run on the device or in the cloud, and its [App Store listing](https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691) describes full functionality offline.',
      skip: 'Skip it if you only want a plain keyboard: it is a notes and meeting app first, and the [privacy policy](https://notelyvoice.ai/privacy) says its live-translator conference mode and cloud transcription send speech to online services. The listing shows in-app subscriptions, so check what the free tier covers.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Language, Price and Where the Voice Is Processed',
    items: [
      '**Start with the keyboard.** All eight picks describe a voice keyboard that types into the app you are in, so the real choice is language, price and where the speech is processed.',
      '**Read why a keyboard asks for Full Access.** [Hex’s privacy page](https://anoma.ly/hex/privacy) and [SpeakUp’s iOS page](https://getspeakup.app/ios/) each give a reason and say their keyboard does not use the network, so read the maker’s explanation before you switch it on.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; freemium apps such as KeySay, Spokenly and TypeWhisper have a free part with limits or optional paid features.',
      '**Check where the speech is processed.** The Runs column shows Local or Hybrid, and Hybrid apps such as Diction, TypeWhisper, Spokenly and Notely Voice offer cloud engines or modes, so choose the on-device mode in the settings before the first use.',
      '**Download the model while you are online, then test once in airplane mode.** Local apps usually fetch a speech model on first use, and a test with the network off shows whether your setup works offline.',
      '**Check the language list and the iOS version in the App Store listing.** Makers set their own minimum iOS version, and [TypeWhisper’s iOS docs](https://www.typewhisper.com/en/docs/ios) say some features need a newer iOS than the app itself.',
    ],
  },
  all: {
    title: 'All {N} iPhone Dictation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged dictation and whose record lists iOS as a platform. It can include apps where the iPhone version is a beta or only one of several platforms, so read the Platforms and Runs columns; platform and licence come from the directory records, not from PromptQuorum tests. It fills itself from the directory, so new apps appear without a manual edit; recordings-only apps are on the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and the table reads them from there. The iPhone details in the picks (keyboard, on-device mode, install route) come from each maker’s website, privacy page or App Store listing, linked in the text. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed. Statements about on-device processing are the makers’ own statements.',
      'An app is only picked if it has its own PromptQuorum review and the maker describes an iPhone version with an on-device mode. Dictation built into iOS is not in the directory and is not reviewed here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation keyboard to transcribe a recording.** A voice keyboard types what you say into another app as you speak; for interviews, lectures and audio files use the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).',
      '**Treating “local” as a promise for every mode.** Check the Runs column and the mode you selected: [Spokenly’s llms.txt](https://spokenly.app/llms.txt) names a cloud model as the default, and [Diction’s site](https://diction.one) lists cloud and self-hosted modes next to the on-device one.',
      '**Going offline before the model is downloaded.** Local apps usually fetch a speech model on first use, so download it while you are online.',
      '**Switching on Full Access without reading why.** Makers give app-specific reasons, such as sharing dictations with the main app; read the explanation first. This is general information, not a security assessment.',
      '**Treating a beta as a finished app.** The table can include apps such as {app:vocaphone}, whose [website](https://vocaphone.vocahq.com) lists the iPhone version as a public TestFlight beta without an App Store release.',
      '**Mixing up the Mac and the iPhone price.** SpeakUp’s iPhone app is free per its iOS page, while its Mac app is a separate paid purchase, and the table shows Paid for that reason.',
      '**Recording other people without telling them.** Rules on recording conversations differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline dictation app for iPhone?', a: 'For most iPhone users, Hex: it is free, MIT-licensed, has its own iPhone keyboard and publishes an iPhone privacy page that describes on-device transcription. SpeakUp covers European languages, KeySay is the pay-once option, and Diction lets you choose between the phone, its cloud and your own server. The right pick depends on your language, on price and on whether you want the speech processed on the phone.' },
      { q: 'Does Apple’s built-in iPhone dictation work offline?', a: 'Apple’s [iPhone User Guide](https://support.apple.com/guide/iphone/dictate-text-iph2c0651d2/ios) says dictation is processed on the iPhone in many languages and needs no internet connection, with an exception for search fields, where the text may be sent to the search engine. It is part of the operating system, so it is not in the directory and this page does not review it. The picks differ in their own speech models, keyboards and price terms, so compare them with the built-in option for your language.' },
      { q: 'Why does a dictation keyboard ask for Full Access?', a: 'Makers give app-specific reasons. [Hex’s privacy page](https://anoma.ly/hex/privacy) says its keyboard requests Full Access to use the microphone permission you gave the Hex app and to share settings and dictations with it, and [SpeakUp’s iOS page](https://getspeakup.app/ios/) says its keyboard needs it to share data with the main app and does not use the network. Read the maker’s explanation for any keyboard you enable; this is general information, not a security assessment.' },
      { q: 'Which of these iPhone dictation apps are free?', a: 'Hex, Blitztext and Diction are listed as free, although [Diction’s site](https://diction.one) also sells an optional cloud subscription. SpeakUp is shown as paid in the table because its Mac app is a separate one-time purchase, while its [iOS page](https://getspeakup.app/ios/) says the iPhone app is free. KeySay, TypeWhisper, Spokenly and Notely Voice are freemium, so a free part works and some features or limits sit behind a purchase.' },
      { q: 'Does dictation on an iPhone need the internet at all?', a: 'Usually once, to download a speech model; after that an on-device mode can dictate without a connection. [Spokenly’s llms.txt](https://spokenly.app/llms.txt) names a cloud model as the default dictation model, and [Diction’s site](https://diction.one) says its cloud and self-hosted modes need a connection. To check your own setup, put the iPhone in airplane mode after the download and dictate once.' },
      { q: 'Can I use the same dictation app on my iPhone and my Mac?', a: 'Several picks list Mac next to iOS under Platforms: Hex, SpeakUp, Blitztext, Spokenly and TypeWhisper. SpeakUp sells its Mac app separately from the free iPhone app, so check each maker’s page for how the two versions are priced. For Mac picks, see the [Mac dictation list](/power-local-llm/best-offline-dictation-apps-for-mac).' },
      { q: 'What is the difference between dictation and speech-to-text on an iPhone?', a: 'Dictation types what you say into the app you are using, as you speak; on an iPhone this is done by a voice keyboard. Speech-to-text turns an existing recording or file into a transcript. Many apps do both, so for recordings and files see the [speech-to-text list for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, privacy page or App Store listing, linked in the picks and in its PromptQuorum review.',
      '[Apple iPhone User Guide: Dictate text](https://support.apple.com/guide/iphone/dictate-text-iph2c0651d2/ios): Apple’s description of the built-in dictation.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the parent list for Mac, Windows, Linux and phones.',
      '[Best Offline Dictation Apps for Android](/power-local-llm/best-offline-dictation-apps-for-android), [for Mac](/power-local-llm/best-offline-dictation-apps-for-mac) and [for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): the sibling lists for other devices.',
      '[Best Offline Speech-to-Text Apps for iPhone](/power-local-llm/best-offline-speech-to-text-apps-for-iphone): for recordings and files on the same phone; see also the [general speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
      '[Local AI on iPhone](/power-local-llm/local-ai-on-iphone-guide): what an iPhone can and cannot run, including dictation and voice, and [Best Local AI Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone): the chat and language-model apps, which this dictation list does not cover.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Dictation', 'Voice typing', 'iPhone'],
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
  slug: 'best-offline-dictation-apps-for-iphone',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-dictation-apps',
  roundup: { cats: ['dictation'], plat: 'ios', exclude: ['openless', 'yogurt', 'voquill'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
