import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-dictation-apps-for-mac/de'
import { copy as fr } from './best-offline-dictation-apps-for-mac/fr'
import { copy as ja } from './best-offline-dictation-apps-for-mac/ja'
import { copy as zh } from './best-offline-dictation-apps-for-mac/zh'
import { copy as es } from './best-offline-dictation-apps-for-mac/es'
import { copy as pt } from './best-offline-dictation-apps-for-mac/pt'
import { copy as ar } from './best-offline-dictation-apps-for-mac/ar'
import { copy as ko } from './best-offline-dictation-apps-for-mac/ko'

// Sub-list of best-offline-dictation-apps (wave 1): "which dictation app should I pick on a Mac?"
// Dictation = typing by voice into other apps (hotkey or push-to-talk, menu bar, system-wide insertion). Recordings belong to the Mac speech-to-text sub-list.
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route, price model; each verified on the maker's own page on 2026-12-26.
// HeyNixi pick added 2026-12-30 (heynixi.app, release notes v0.6.4, privacy page and EULA read that day).
export const en: ListCopy = {
  title: 'Best Offline Dictation Apps for Mac: 12 Picks for Typing by Voice in Any Mac App',
  seoTitle: 'Best Offline Dictation Apps for Mac: 12 Picks to Try',
  metaDescription: 'Twelve Mac dictation apps that type your voice into any app: VocaMac, VoiceInk, Handy, Blitztext and more. Chip, macOS, price and licence per app.',
  twitterDescription: 'Which dictation app should you pick on a Mac? Twelve apps that type your voice into any app on your own Mac, by chip, macOS version and price, with facts from the app records.',
  intro: 'Twelve apps cover the main ways to type by voice on a Mac: {app:vocaldi}, {app:ostt}, {app:vocamac}, {app:voiceink}, {app:handy}, {app:blitztext}, {app:talkify}, {app:open-wispr}, {app:muesli}, {app:superwhisper} and {app:heynixi}. This list is for dictation, which means speaking into any app on your Mac; to turn recordings into text, use the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac), and for other devices see the [dictation list for every device](/power-local-llm/best-offline-dictation-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged dictation. Also picked: {app:voxstudio}.',
  audience: 'Mac users who want to dictate into any app and prefer a speech model that runs on their own Mac',
  readTime: '7 min read',
  primaryTerm: 'offline dictation apps for Mac',
  targetKeywords: ['dictation app mac offline', 'offline dictation mac', 'best dictation app for mac', 'free dictation app mac', 'local dictation app mac', 'voice typing mac', 'mac dictation alternative', 'open source dictation app mac'],
  leadAnswerBlock: '**Start with VocaMac, a free menu-bar app for Apple silicon Macs that types what you say into any app with speech models on your Mac. Pick VoiceInk if you would rather pay once.** Recordings belong on the [Mac speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps-for-mac).',
  quickAnswer: {
    question: 'What is the best offline dictation app for Mac?',
    answer: 'It depends on your Mac’s chip, your macOS version and how you want to pay. VocaMac is the free menu-bar pick for Apple silicon, VoiceInk the Mac-only app with a one-time price, Talkify the free app that uses Apple’s own speech engine on macOS 26, and Blitztext the one whose maker says a model runs on any Mac.',
    bullets: [
      'Free menu-bar app on Apple silicon: VocaMac. A free app that also runs on Windows and Linux: Handy.',
      'One-time price with per-app modes and a custom dictionary: VoiceInk.',
      'Intel Mac, or Mac plus iPhone: Blitztext. Apple’s own speech engine on macOS 26: Talkify.',
      'Homebrew and a config file: open-wispr. Dictation plus meeting notes: Muesli. A free plan with modes: Superwhisper.',
      'Recordings and video files are a different job: see the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Twelve Mac dictation apps are picked by chip, macOS version, price and extras, with platforms, price and licence read from each app’s directory record.',
    plain: 'Dictation means speaking and having the text typed into whatever app you are using. “Local” means the app does the work on your own Mac instead of sending your voice to a web service. Some apps also offer optional online engines, so check the Runs column.',
    items: [
      'Free menu-bar app for Apple silicon Macs: {app:vocamac}. A free app that also runs on Windows and Linux: {app:handy}.',
      'One-time price: {app:voiceink}. An Intel Mac or an iPhone as well: {app:blitztext}.',
      'Apple’s own speech engine on macOS 26: {app:talkify}. A Homebrew install: {app:open-wispr}.',
      'Dictation plus meeting notes: {app:muesli}. A free plan with modes and phone apps: {app:superwhisper}.',
      'Free dictation with voice commands on Mac: {app:heynixi}.',
      'Recordings and video files are a different job and have their own list: see the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac).',
      'Scriptable hotkey dictation from the terminal: {app:ostt} (Linux, macOS).',
      'Paid Mac dictation with replay: {app:vocaldi}.',
      '{app:voxstudio}: dictation and file transcription in one Mac app; free dictation is limited to 2 minutes.',
  ],
  },
  which: {
    title: 'Pick by Chip and macOS Version First, Then by Price and Extras',
    text: '**Check your Mac’s chip and macOS version first, then choose by how you want to pay and what the app has to do.** This page covers the Mac only; the [dictation list for every device](/power-local-llm/best-offline-dictation-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**A free menu-bar app on an Apple silicon Mac:** {app:vocamac}. **A free app you can also run on Windows or Linux:** {app:handy}.',
      '**One-time price, per-app modes and a custom dictionary:** {app:voiceink}.',
      '**An Intel Mac, or a Mac and an iPhone together:** {app:blitztext}, whose maker says its Parakeet Ultra model runs on any Mac.',
      '**macOS 26 and Apple’s own speech engine:** {app:talkify}. **A Homebrew install and a config file:** {app:open-wispr}.',
      '**Dictation and meeting notes in one app:** {app:muesli}. **A free plan with modes and phone apps:** {app:superwhisper}.',
      '**Free dictation plus voice commands on Mac, in beta:** {app:heynixi}.',
      '**Dictate from the terminal and pipe the text into your own commands:** {app:ostt}.',
      '**German dictation with a local Mac mode:** {app:sprich}. **Another device:** the [iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone), [Windows](/power-local-llm/best-offline-dictation-apps-for-windows) and [Android](/power-local-llm/best-offline-dictation-apps-for-android) dictation lists.',
      '**Mac, replaying a dictation that came out wrong:** {app:vocaldi}.',
      '**Dictation and file transcripts in one app:** {app:voxstudio}.',
  ],
  },
  picks: [
    {
      slug: 'vocamac',
      role: 'Free Menu-Bar Dictation for Apple Silicon Macs',
      bestFor: 'Free menu-bar dictation',
      why: '**VocaMac is a free menu-bar app: you hold a key, speak, and it types the text at the cursor in any app.** According to [the maker’s site](https://vocamac.com) it needs macOS 14 or later on an Apple silicon Mac, offers Whisper, Parakeet and Apple Speech engines, installs from a DMG or with Homebrew, and works offline once a model is downloaded.',
      skip: 'Skip it if you have an Intel Mac, because [the maker’s site](https://vocamac.com) says there is no supported Intel build. The same site says an optional custom endpoint can send recordings to a server you set up, so leave it unset if the audio must stay on your Mac.',
    },
    {
      slug: 'voiceink',
      role: 'Mac-Only App With a One-Time Price',
      bestFor: 'One-time price, per-app modes',
      why: '**VoiceInk is a Mac-only dictation app that types your speech at the cursor, with a held key or with tap to start and stop.** [The maker’s site](https://tryvoiceink.com) describes per-app modes with their own model and prompt, a custom dictionary, local Whisper and Parakeet models and a one-time purchase with no subscription, and says the source is GPL-3.0 while the paid licence covers the signed app.',
      skip: 'Skip it if you want a free app or run an older macOS: the site says VoiceInk needs macOS 15 or later and that local models are not reliable on Intel Macs. It also says a cloud speech model sends your audio to that provider, so keep a local model selected if the audio must stay on your Mac.',
    },
    {
      slug: 'handy',
      role: 'Free App That Also Runs on Windows and Linux',
      bestFor: 'Same free app on other computers',
      why: '**Handy is a free, open-source app that records while you hold a shortcut and then types the text into the app you are using.** Its [README](https://github.com/cjpais/Handy) names macOS, Windows and Linux, Whisper and Parakeet models, a tap-to-toggle mode and an MIT licence, and describes the processing as local.',
      skip: 'Skip it if you want Mac-specific extras: the README mentions a Homebrew cask that the Handy developers do not maintain, and it does not say which Mac chips are supported. [The maker’s site](https://handy.computer) shows an Apple silicon download, so check that it matches your Mac.',
    },
    {
      slug: 'blitztext',
      role: 'Free Mac and iPhone App With a Model for Any Mac',
      bestFor: 'Intel Macs, Mac and iPhone',
      why: '**Blitztext is a free menu-bar app for Mac and iPhone: you hold fn and Shift, speak, and the text appears at the cursor.** [The maker’s site](https://blitztext.de) says it is MIT-licensed, needs macOS 14 or newer, and that its Parakeet Ultra model runs on any Mac while Whisper needs Apple silicon; the iPhone version has its own dictation keyboard.',
      skip: 'Skip it if you want its four writing modes on an older macOS: according to the site they run locally with Apple Intelligence and need macOS 26, and otherwise you enter your own model provider or use plain dictation.',
    },
    {
      slug: 'talkify',
      role: 'Free App on Apple’s Own Speech Engine',
      bestFor: 'macOS 26, Apple’s engine',
      why: '**Talkify is a free, open-source app that types what you say with Apple’s own SpeechAnalyzer engine and shows its status in the notch.** [The maker’s site](https://usetalkify.app) describes recognition as on-device, says it works in airplane mode and keeps no transcripts, and offers installation with Homebrew or as a DMG from GitHub.',
      skip: 'Skip it if your Mac cannot run macOS 26 or has an Intel chip, because [the maker’s site](https://usetalkify.app) lists macOS 26 on Apple silicon as the requirement. Check the same page for your language, since the maker lists a fixed set of languages.',
    },
    {
      slug: 'open-wispr',
      role: 'Free Push-to-Talk App Installed With Homebrew',
      bestFor: 'Terminal-friendly Macs',
      why: '**open-wispr is a free, MIT-licensed push-to-talk app that records while you hold a key and types the text at the cursor.** Its [README](https://github.com/human37/open-wispr) says it installs with Homebrew, uses whisper.cpp with Metal on Apple silicon, defaults to the Globe key and shows a menu-bar icon.',
      skip: 'Skip it if you want to avoid a config file or need languages beyond English out of the box: the README says the default model is English-only and that you edit a JSON file to choose a multilingual model.',
    },
    {
      slug: 'muesli',
      role: 'Free Dictation Plus Meeting Transcription',
      bestFor: 'Dictation plus meetings',
      why: '**Muesli is a free, open-source Mac app for dictation and meeting transcription: you hold a hotkey, speak and release.** [The maker’s site](https://muesli.works) says it runs Parakeet and Whisper models on Apple silicon Macs with macOS 14.2 or later and keeps dictations, transcripts and notes on the Mac by default.',
      skip: 'Skip it if you only want dictation, or if the audio must never reach a server: the site says hosted dictation, cleanup and summaries are optional and send audio or text to the provider you choose.',
    },
    {
      slug: 'superwhisper',
      role: 'Free Plan, Modes and Phone Apps',
      bestFor: 'Modes and custom words',
      why: '**Superwhisper is a dictation app for Mac, Windows, Linux, iPhone and Android that, according to [its website](https://superwhisper.com), works offline with local models.** The site also lists modes that set tone and formatting, a list of your own words and a free plan, with paid plans billed monthly, yearly or as a lifetime purchase.',
      skip: 'Skip it if you need open-source code or an Intel Mac: the site’s FAQ says offline models run well only on Apple silicon Macs and that Intel Macs work best with cloud models, so check the Runs column and the model you select.',
    },
    {
      slug: 'heynixi',
      role: 'Free Dictation Plus Voice Commands on Apple Silicon Macs',
      bestFor: 'Free dictation with voice commands',
      why: '**HeyNixi is a free beta voice assistant for Windows and Mac, and its Mac version is a beta for Apple silicon (M1 or later).** According to [the maker’s site](https://heynixi.app), speech recognition and the built-in AI run on your computer, dictation is free with no word limit, and core features work offline after setup. The [release notes](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.6.4) list a .dmg download for Apple silicon Macs (M1 or later).',
      skip: 'Skip it if you have an Intel Mac or want open source or a signed app: the Mac beta needs Apple silicon, it is closed source with a [licence agreement](https://heynixi.app/eula), and the release notes say it is unsigned, so you open it through System Settings, Privacy & Security, Open Anyway. The [privacy page](https://heynixi.app/privacy) says a daily check-in always runs and sends the version and system, with no ID.',
    },
    {
      slug: 'ostt',
      role: 'Scriptable Hotkey Dictation for Terminal Users',
      bestFor: 'Scriptable, terminal',
      why: '**OSTT is a free, MIT-licensed tool that, according to its [README](https://github.com/kristoferlund/ostt), records when you press a hotkey, transcribes with a model on your machine and pastes the text into the app you were using.** You can also send the text to a file, a shell command or an AI agent before it is delivered. Release 0.0.40 has files for Apple silicon and Intel, and a separate beta menu bar app for macOS 15 or later is offered at [ostt.ai/macos](https://ostt.ai/macos).',
      skip: 'Skip it if you do not want to use a terminal or set up a global shortcut yourself, or if you need Windows or a phone. If you add a cloud model or a cloud agent, your audio or text is sent there.',
    },
    {
      slug: 'vocaldi',
      role: 'Mac Dictation You Can Replay and Transcribe Again',
      bestFor: 'Replay a dictation, one-time price',
      why: '**Vocaldi is a Mac menu bar app that, according to [its site](https://vocaldi.com), types your speech at the cursor with a Parakeet model on the Mac.** Its history can play the original recording and transcribe it again, and it is sold with a one-time licence after a free trial.',
      skip: 'Skip it if you want open source or a finished 1.0 release: it is closed source and sold as a paid beta. It needs Apple silicon and macOS 14 or newer. The privacy policy says keeping original recordings is on by default, so check that setting.',
    },
    {
      slug: 'voxstudio',
      role: 'Dictation Beside Transcription and Video',
      bestFor: 'Dictation plus file transcripts',
      why: '**VoxStudio types what you say into the app in front and, according to [its maker](https://voxstudio.me/features/dictation-mac), recognises the speech on your Mac.** The same app also transcribes files and records meetings.',
      skip: 'Skip it if you want long free dictations or an untouched transcript by default: the free tier stops at 2 minutes per dictation, and [AI text cleanup is on by default](https://voxstudio.me/help/mac/dictation-permissions) and can send the text to your configured model. The Mac App Store edition does not type into other apps.',
    },
  ],
  table: {
    title: 'Comparison of the 12 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Price and Where the Work Runs',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: VocaMac, Muesli and Talkify list Apple silicon, Talkify needs macOS 26, and VoiceInk needs macOS 15 or later.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; VoiceInk is a one-time purchase according to its site, and Superwhisper’s pricing page lists monthly, yearly and lifetime plans.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid apps can also use online services, so look at the engine setting before you rely on it.',
      '**Plan for the first model download and the permission prompts.** Local apps usually download a speech model once, and the VocaMac and Talkify sites list Microphone, Accessibility and Input Monitoring access so the app can hear you and type into other apps.',
      '**Choose how you trigger it.** Most picks work by holding a key, and several also offer tap to start and stop; check that the default key does not clash with a shortcut you already use.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Dictation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged dictation and whose record lists Mac under platforms. It also contains meeting-notes and voice-studio apps where dictation is one feature among several, and apps that use an online engine by default, so read the Runs column. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the chip and macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review, and the dictation built into macOS is not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation app to transcribe a recording.** Dictation apps type what you say into another app and are built around live speech; for interviews, lectures and video files use the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac).',
      '**Installing an Apple silicon app on an Intel Mac.** [VocaMac’s site](https://vocamac.com) says it has no supported Intel build, [Talkify’s site](https://usetalkify.app) lists Apple silicon, and [VoiceInk’s site](https://tryvoiceink.com) says local models are not reliable on Intel Macs, so check your chip under About This Mac first.',
      '**Assuming “local” applies to every setting.** Check the Runs column and the engine setting: [VoiceInk’s site](https://tryvoiceink.com) says a cloud speech model sends your audio to that provider, and [Muesli’s site](https://muesli.works) says hosted dictation is optional.',
      '**Allowing permissions without reading the prompt.** Dictation apps ask for Microphone and Accessibility access, and some also for Input Monitoring, so they can hear you and type into other apps; install only from the maker’s own page or a Homebrew entry you trust, since [Handy’s README](https://github.com/cjpais/Handy) says its Homebrew cask is not maintained by the Handy developers.',
      '**Going offline before the model is downloaded.** Local apps usually fetch a speech model on first use, so download it while you are online and test one dictation with the network off.',
      '**Recording other people without telling them.** Muesli and similar apps can also transcribe meetings, and rules on recording calls differ by country, with some requiring everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline dictation app for Mac?', a: 'It depends on your Mac and how you want to pay. VocaMac is the free menu-bar pick for Apple silicon Macs, VoiceInk is the one with a one-time price, Blitztext is the one whose maker says a model runs on any Mac, and Talkify uses Apple’s own speech engine on macOS 26. The picks above give the reason for each.' },
      { q: 'Does the Mac not already have built-in dictation?', a: 'It does: Apple’s [Mac guide](https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac) says you turn it on under System Settings > Keyboard > Dictation, and that you can check there whether general text dictation is processed on your device. This list covers separate apps, which their makers describe with extras such as a choice of speech models, per-app modes and custom dictionaries; PromptQuorum did not compare them with the built-in feature.' },
      { q: 'Which of these dictation apps work on an Intel Mac?', a: 'It depends on the app. According to the makers, VocaMac has no supported Intel build, Talkify and Muesli list Apple silicon, VoiceInk says local models are not reliable on Intel Macs, and Superwhisper says offline models run well only on Apple silicon. [Blitztext’s site](https://blitztext.de) says its Parakeet Ultra model runs on any Mac, so it is the first one to try on an Intel Mac.' },
      { q: 'Which of these Mac dictation apps are free?', a: 'VocaMac, Handy, Blitztext, Talkify, open-wispr and Muesli are listed as free. Superwhisper has a free plan and paid plans, and VoiceInk is paid with a one-time price according to its site. Check each review for limits and optional paid parts. HeyNixi is also listed as free; it is a beta. OSTT is also listed as free.' },
      { q: 'Does offline dictation on a Mac need the internet at all?', a: 'Usually once: local apps download a speech model on first use, and after that dictation can run without a connection. The Runs column shows Local or Hybrid, and a Hybrid app can also use online services. To check your own setup, switch Wi-Fi off after the download and dictate once.' },
      { q: 'Are these dictation apps in the Mac App Store?', a: 'The maker pages read for this list describe a direct download, a DMG from GitHub or a Homebrew install and do not mention the Mac App Store. Store listings change, so open the maker’s page linked in each pick for the current way to install.' },
      { q: 'Which macOS permissions do Mac dictation apps ask for?', a: 'The makers list Microphone and Accessibility access, and the [VocaMac](https://vocamac.com) and [Talkify](https://usetalkify.app) sites also list Input Monitoring; Talkify adds Speech Recognition. Read each prompt before you allow it, and grant access only to an app you installed from the maker’s own page.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Apple’s Mac guide to Dictation](https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac): the built-in feature mentioned in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the parent list with picks for Mac, Windows, Linux and phones.',
      '[Best Offline Dictation Apps for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone), [for Windows](/power-local-llm/best-offline-dictation-apps-for-windows) and [for Android](/power-local-llm/best-offline-dictation-apps-for-android): the sibling lists for the other devices.',
      '[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) and [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the neighbour lists for recordings and video files; this page is for typing by voice.',
      '[Best Local Text-to-Speech Apps for Mac](/power-local-llm/best-local-tts-mac): the opposite job, reading text aloud on a Mac.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Dictation', 'macOS', 'Speech recognition'],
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
  slug: 'best-offline-dictation-apps-for-mac',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-dictation-apps',
  roundup: { cats: ['dictation'], plat: 'mac', exclude: ['doodlenote', 'yogurt', 'minutes', 'mediachef', 'voicebox', 'voicestudio', 'nativ', 'loyal-ai'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
