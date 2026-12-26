import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-dictation-apps-compared/de'
import { copy as fr } from './local-ai-dictation-apps-compared/fr'
import { copy as ja } from './local-ai-dictation-apps-compared/ja'
import { copy as zh } from './local-ai-dictation-apps-compared/zh'
import { copy as es } from './local-ai-dictation-apps-compared/es'
import { copy as pt } from './local-ai-dictation-apps-compared/pt'
import { copy as ar } from './local-ai-dictation-apps-compared/ar'
import { copy as ko } from './local-ai-dictation-apps-compared/ko'

// Guide: dictation apps. Question answered: "which dictation apps exist and how do they differ?" (type-at-cursor apps, triggers, platforms, speech models).
// The list page best-offline-dictation-apps answers "which one should I pick?"; this guide has no picks and no ranking.
// Overlap: the speech-to-text guide (local-ai-speech-to-text-apps-compared) maps dictation as one of seven kinds of speech-to-text apps;
// this guide is the dedicated overview of the dictation tag only, sorted by product shape (desktop, Linux, phone, desktop plus phone, with meetings, choice of engines, multi-purpose).
// Table = every reviewed app with the dictation tag (same set as the list page); no include/exclude: apps where dictation is one feature are covered by the last kind.
export const en: GuideCopy = {
  title: 'Local AI Dictation Apps Compared: Kinds, Platforms and Hotkeys',
  seoTitle: 'Local AI Dictation Apps Compared: Kinds and Platforms',
  metaDescription: 'Local dictation apps compared by kind: desktop hotkey apps, Linux tools, phone keyboards and more. Platforms, price, licence and where each one runs.',
  twitterDescription: 'Seven kinds of local dictation apps and how they differ: hotkeys, platforms, speech models, price and licence, with every app in one table.',
  intro: 'Dictation apps type what you say at the cursor of whichever app is open, but they are not one kind of product: some are desktop hotkey tools, some are Linux services, some are phone keyboards, and some are one feature of a bigger app. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the dictation tag into seven kinds and shows how they differ in where they run, how you trigger them, which platforms they support, which speech models they use and what they cost. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local dictation apps who first need to know which kind of app fits their devices and habits: a desktop hotkey tool, a Linux service, a phone keyboard or a wider app',
  readTime: '9 min read',
  primaryTerm: 'dictation apps compared',
  targetKeywords: ['dictation apps compared', 'local dictation app comparison', 'types of dictation apps', 'offline dictation apps comparison', 'voice typing apps comparison', 'dictation app alternatives', 'open source dictation apps', 'hotkey dictation apps'],
  leadAnswerBlock: '**The {N} dictation apps in the directory fall into seven kinds: desktop hotkey apps, Linux tools, phone keyboards, desktop-and-phone apps, dictation with meeting notes, apps with a choice of engines and multi-purpose apps. They differ in platform, trigger, speech model and where the work runs.**',
  quickAnswer: {
    question: 'What kinds of dictation apps exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds by what the product is: a desktop hotkey app, a Linux tool, a phone keyboard, a desktop-and-phone app, a dictation app with meeting notes, an app with a choice of engines, or a wider app with dictation as one feature. Within a kind, apps differ in platform, how you trigger them, which speech model they use, where the work runs (Local or Hybrid), and in price and licence.',
    bullets: [
      'Computer: desktop hotkey apps for Mac, Windows and Linux, plus Linux tools built around a background service.',
      'Phone: voice keyboards and voice-input apps, and apps that offer both a desktop and a phone version.',
      'Beyond dictation: apps that also record meetings or transcribe files, apps with a choice of engines, and multi-purpose apps.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Dictation apps differ first by kind, from desktop hotkey tools to phone keyboards and multi-purpose apps, and then by trigger, platform, speech model, where they run, price and licence.',
    plain: 'Dictation means speaking and having the app type the text where your cursor is, in whatever app you are using. Most desktop apps start when you hold or press a shortcut, and a phone app uses a button on its keyboard instead. “Local” means the work runs on your own computer or phone; “Hybrid” means parts can use a cloud service or a remote model server.',
    items: [
      'Seven kinds: desktop hotkey apps, Linux tools, phone voice keyboards, desktop-and-phone apps, dictation with meetings and files, apps with a choice of engines, and multi-purpose apps.',
      'Apps differ in how you trigger them (hold, toggle or a keyboard button), where the text goes, which speech model they run, and whether optional text cleanup uses a cloud service.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of offline dictation apps](/power-local-llm/best-offline-dictation-apps).',
    ],
  },
  kinds: {
    title: 'Seven Kinds of Dictation Apps',
    text: 'The kinds follow what each maker says its product is. One app can fit more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Desktop hotkey apps.** You trigger them with a keyboard shortcut and the text is inserted at the cursor of the app that has focus; the makers’ pages describe holding the key to talk, pressing it to start and stop, or both. This is the most common kind, and the apps differ in the systems they support, since some cover Mac only and some also Windows or Linux. Examples: {app:handy}, {app:amical}, {app:voiceink}, {app:weesper-neon-flow}.',
      '**Linux dictation tools.** They are built for Linux desktops on Wayland and X11: some run as a background service with command-line controls, others as a tray app. The makers’ pages list the distributions, package formats and desktop environments they support. Examples: {app:hyprwhspr}, {app:vocalinux}, {app:tuxtalk}.',
      '**Phone voice keyboards and voice-input apps.** You dictate with a microphone button on a keyboard or with a floating button, and the text goes into the field you were using. Some are for one system only, such as an Android keyboard or an iPhone keyboard, and some cover both. Examples: {app:dictate-keyboard}, {app:keysay}, {app:vocaphone}, {app:futo-voice-input}.',
      '**Desktop-and-phone apps.** One product with a desktop app and an iPhone or Android version, and some makers state that one account works on all devices. They suit people who dictate on more than one device. Examples: {app:superwhisper}, {app:spokenly}, {app:dictaflow}, {app:openwhispr}.',
      '**Dictation with meetings and file transcription.** Besides typing at the cursor, these apps record meetings or transcribe audio files you already have, so one app covers live and recorded speech. Tell the people on the call that you are recording; consent rules differ by country. Examples: {app:macparakeet}, {app:muesli}, {app:openwhisper}, {app:whisperstream}. The [meeting notes comparison](/power-local-llm/local-ai-meeting-notes-apps-compared) goes deeper.',
      '**Apps with a choice of engines.** They are built around picking the speech and text providers yourself: a local model, your own server, or a cloud service with your own key. Some name a cloud service as the default, so check which engine is switched on at the start. Examples: {app:opentypeless}, {app:freeflow}, {app:voltip}, {app:whispering}.',
      '**Multi-purpose apps with dictation as one feature.** Voice studios, meeting recorders and read-aloud apps that include dictation next to other jobs, so dictation is part of the product and not its whole purpose. Examples: {app:voicebox}, {app:voicestudio}, {app:minutes}, {app:univocal}.',
    ],
  },
  differ: {
    title: 'How Dictation Apps Differ',
    items: [
      '**How you trigger it.** Desktop apps start from a shortcut: [Handy](https://handy.computer) says you hold the key to talk by default or switch to press-to-start and press-to-stop, and [TuxTalk](https://tuxtalk.app) describes one key for short phrases and a separate key for longer, hands-free dictation. Phone apps use a microphone button on a keyboard or a floating button, as [Dictate Keyboard](https://dictatekeyboard.com) describes.',
      '**Where the text goes.** Most apps insert the text at the cursor of the focused app, by pasting it or typing it. [DictaFlow](https://dictaflow.io) describes a typing mode that enters text character by character for remote-desktop and clipboard-restricted setups and says secure fields and restricted apps can block insertion, and [Minutes](https://useminutes.app) describes copying dictation to the clipboard on Windows and Linux.',
      '**Where the work runs.** The Runs column shows Local or Hybrid. Local means the speech model runs on your own device; Hybrid means parts can use a cloud service or a remote model server, and the default can be local or cloud, so check the review before you dictate sensitive text. [FreeFlow](https://freeflow.zachlatta.com) names Groq as its default and [Voltip](https://voltip.firlab.app) names a free built-in service, while [Weesper Neon Flow](https://weesperneonflow.ai) describes Whisper running on your computer.',
      '**Platforms and chips.** Mac, Windows, Linux, iPhone and iPad, Android and self-hosted all appear in the table, and the Platforms column shows what the record lists. Some Mac apps need an Apple silicon chip, such as [MacParakeet](https://macparakeet.com), and Linux tools state whether they work on Wayland, X11 or both; the maker’s page gives the exact requirements.',
      '**Speech models.** Apps name the model they run, most often a Whisper or Parakeet model, and the model decides which languages an app can transcribe. [Spokenly](https://spokenly.app) lists Whisper, Parakeet and Apple’s Speech Analyzer as on-device options, and [TuxTalk](https://tuxtalk.app) describes Parakeet for English and other European languages with Whisper for the rest. The table has no model column, so read the maker’s page.',
      '**Text cleanup and connections.** Many apps can also clean up or reword the transcript, and that step can run on a local model or send text to a provider you configure, separately from the speech recognition. [Whisperstream](https://whisperstream.io) says its cloud cleanup sends the transcript text, not the audio, to a provider you configure, [Amical](https://amical.ai) lists Ollama and OpenAI-compatible providers as options, and [OpenTypeless](https://www.opentypeless.com) lists Ollama for text polishing.',
      '**Price, licence and last update.** Each app is labelled Free, Freemium or Paid, and the review says whether paid means a one-time price or a subscription. Open-source licences such as MIT, GPL-3.0 or AGPL-3.0 let you read the code, closed-source apps do not, and the speech models an app downloads can carry their own licences. Reviews state the last update date where one is recorded; a date shows that a project has changed, not how well it handles your voice.',
    ],
  },
  table: {
    title: 'All {N} Dictation Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the dictation tag, including meeting and voice-studio apps where dictation is one feature. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review and read down a column to compare one fact; PromptQuorum has not run speed or accuracy comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras, and the review says what the limits are.',
      '**Licence:** the licence label of the app itself, such as MIT, GPL-3.0 or Proprietary. A label can carry a note that the models have their own licences, and long labels end in an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the record lists, such as macOS, Windows, Linux, iOS, Android or Self-hosted. One app can list several.',
      '**Runs:** Local means the speech model runs on your own device. Hybrid means parts can use a cloud service or a remote model server; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app or Command-line interface. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of offline dictation apps](/power-local-llm/best-offline-dictation-apps).',
      'It makes no claim about accuracy, speed or language quality. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or accuracy comparisons on these apps.',
      'Facts change. Prices, licences, platforms, models and defaults change with new releases, so check the maker’s page before you install or pay.',
      'Local does not mean private by default. Hybrid apps can use a cloud service, optional text cleanup can send the transcript to a provider, and model downloads need a connection; read the app’s privacy information before you dictate sensitive text.',
      'Apps that type into other apps usually ask for system permissions such as microphone access, so check what an app asks for. Recording other people can need their consent, and the rules differ by country; this guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or store listing. Every example app was checked against its maker’s page, and the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record, and the table reads them from there. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'PromptQuorum has not run speed or accuracy comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of dictation apps?', a: 'The directory has seven kinds: desktop hotkey apps, Linux dictation tools, phone voice keyboards and voice-input apps, desktop-and-phone apps, dictation with meeting notes and file transcription, apps with a choice of engines, and multi-purpose apps where dictation is one feature. Many apps fit more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What is the difference between dictation and transcription?', a: 'Dictation is the live kind of speech to text: you speak, and the app types the text at the cursor of the app you are using. Transcription works on a recording you already have. Some dictation apps also transcribe files and some transcribers also offer dictation, so see the [speech-to-text comparison](/power-local-llm/local-ai-speech-to-text-apps-compared) for the wider map.' },
      { q: 'How do dictation apps start and stop listening?', a: 'Most desktop apps use a shortcut that you hold while you talk, a shortcut that you press to start and press again to stop, or both, and the key can often be changed. Phone apps use a microphone button on a keyboard or a floating button. The maker’s page and the review say which modes an app offers.' },
      { q: 'Do dictation apps run on my device or in the cloud?', a: 'The Runs column answers it per app: Local means the speech model runs on your own device, and Hybrid means parts can use a cloud service or a remote model server. In a Hybrid app the cloud part can be the default or an option, optional text cleanup can be a separate cloud step, and even Local apps need a connection to download models, so read the review before you dictate sensitive text.' },
      { q: 'Which dictation apps are free or open source?', a: 'Read down the Price and Licence columns: every app has a Free, Freemium or Paid label and a licence label. Free does not always mean open source, because some free apps are closed source and some open-source apps have paid builds or paid tiers. The speech models an app downloads can carry their own licences.' },
      { q: 'Is there a dictation app for my phone or my operating system?', a: 'The table has apps for Mac, Windows, Linux, iPhone and Android, and the Platforms column shows what each app lists. For one device, use the list for [Android](/power-local-llm/best-offline-dictation-apps-for-android), [iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone), [Mac](/power-local-llm/best-offline-dictation-apps-for-mac) or [Windows](/power-local-llm/best-offline-dictation-apps-for-windows), each with its own picks.' },
      { q: 'How do these apps differ from the dictation built into Windows or macOS?', a: 'Windows and macOS include a built-in dictation feature, and the apps here add choices such as the speech model, the shortcut, text cleanup and where the work runs. The built-in features differ too: [Microsoft’s support page](https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f) describes Windows voice typing as online speech recognition, while [Apple’s support page](https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac) says the Keyboard settings show whether Dictation is processed on your device.' },
      { q: 'Do dictation apps support my language?', a: 'It depends on the speech model an app uses, and the maker’s page states it, not this table. Check the app’s language list and try a short sample of your own voice, because a language count says which languages are offered, not how well each one is recognised.' },
      { q: 'Which dictation app should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of offline dictation apps](/power-local-llm/best-offline-dictation-apps), or use the list for one device: [Android](/power-local-llm/best-offline-dictation-apps-for-android), [iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone), [Mac](/power-local-llm/best-offline-dictation-apps-for-mac) or [Windows](/power-local-llm/best-offline-dictation-apps-for-windows).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for desktop hotkey apps: [Handy](https://handy.computer), [Amical](https://amical.ai), [VoiceInk](https://tryvoiceink.com), [Weesper Neon Flow](https://weesperneonflow.ai).',
      'Maker pages checked for Linux dictation tools: [hyprwhspr](https://hyprwhspr.com), [Vocalinux](https://vocalinux.com), [TuxTalk](https://tuxtalk.app).',
      'Maker pages checked for phone voice keyboards and voice-input apps: [Dictate Keyboard](https://dictatekeyboard.com), [KeySay](https://keysay.app), [VocaPhone](https://vocaphone.vocahq.com), [FUTO Voice Input](https://voiceinput.futo.tech).',
      'Maker pages checked for desktop-and-phone apps: [Superwhisper](https://superwhisper.com), [Spokenly](https://spokenly.app), [DictaFlow](https://dictaflow.io), [OpenWhispr](https://openwhispr.com).',
      'Maker pages checked for dictation with meetings and file transcription: [MacParakeet](https://macparakeet.com), [muesli](https://muesli.works), [OpenWhisper](https://openwhisper.app), [Whisperstream](https://whisperstream.io).',
      'Maker pages checked for apps with a choice of engines: [OpenTypeless](https://www.opentypeless.com), [FreeFlow](https://freeflow.zachlatta.com), [Voltip](https://voltip.firlab.app), [Whispering](https://epicenter.so/whispering).',
      'Maker pages checked for multi-purpose apps: [Voicebox](https://voicebox.sh), [VoiceStudio](https://voicestudio.sh), [Minutes](https://useminutes.app), [Univocal](https://univocalapp.com).',
      'Built-in dictation: [Microsoft support, voice typing in Windows](https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f) and [Apple support, Dictation on Mac](https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Offline Dictation Apps for Android](/power-local-llm/best-offline-dictation-apps-for-android): a separate list with its own picks for one device.',
      '[Best Offline Dictation Apps for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone): a separate list with its own picks for one device.',
      '[Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac): a separate list with its own picks for one device.',
      '[Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): a separate list with its own picks for one device.',
      '[Local AI Speech-to-Text Apps Compared](/power-local-llm/local-ai-speech-to-text-apps-compared): the wider comparison that treats dictation as one of seven kinds; this guide looks only at the dictation apps and how they differ.',
      '[Local AI Meeting Notes Apps Compared](/power-local-llm/local-ai-meeting-notes-apps-compared): the same kind of comparison for meeting recorders and notetakers.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the umbrella guide that compares speech-to-text, text-to-speech and voice agents by attribute.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps) and [Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps): the picks lists for the neighbouring jobs.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Dictation', 'Speech-to-text', 'Voice typing'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-dictation-apps-compared',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-offline-dictation-apps',
  roundup: { cats: ['dictation'], columns: ['interfaces'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
