import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-dictation-apps/de'
import { copy as fr } from './best-offline-dictation-apps/fr'
import { copy as ja } from './best-offline-dictation-apps/ja'
import { copy as zh } from './best-offline-dictation-apps/zh'
import { copy as es } from './best-offline-dictation-apps/es'
import { copy as pt } from './best-offline-dictation-apps/pt'
import { copy as ar } from './best-offline-dictation-apps/ar'
import { copy as ko } from './best-offline-dictation-apps/ko'

// List #6 (wave 1): dictation. Question answered: "which app should I pick to type by voice into any other app?"
// Recordings and video files belong to the speech-to-text list (best-offline-speech-to-text-apps); this page is live typing by voice.
// Picks cover Mac, Windows, Linux, iPhone and Android so the page stands alone; the all-apps table is the `dictation` tag only.
// HeyNixi pick added 2026-12-30 (heynixi.app, release notes v0.6.4, privacy page and EULA read that day).
export const en: ListCopy = {
  title: 'Best Offline Dictation Apps: 14 Picks for Mac, Windows, Linux and Phone',
  seoTitle: 'Best Offline Dictation Apps for Mac, Windows and Phone',
  metaDescription: 'Fourteen dictation apps that type your voice into any app on your own device: Handy, VoiceInk, Murmure, Hex and more. Price, platforms and licence.',
  twitterDescription: 'Which dictation app should you pick? Fourteen apps that turn your voice into typed text on your own device, by platform and need, with price and licence from the app records.',
  intro: 'Fourteen apps cover the main ways to type by voice on your own device: {app:braina}, {app:voiceflow}, {app:vocaldi}, {app:ostt}, {app:handy}, {app:voiceink}, {app:murmure}, {app:speechpulse}, {app:hyprwhspr}, {app:blitztext}, {app:futo-voice-input}, {app:hex} and {app:heynixi}. This list is for dictation, which means speaking into any app on a computer or phone; to turn recordings into text, use the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged dictation. Also picked: {app:voxstudio}.',
  audience: 'People who want to dictate into any app on a computer or phone and prefer a speech model that runs on their own device',
  readTime: '7 min read',
  primaryTerm: 'offline dictation apps',
  targetKeywords: ['offline dictation app', 'best dictation app', 'local dictation app', 'open source dictation app', 'free dictation app', 'voice typing app', 'dictation app for mac', 'dictation app for windows'],
  leadAnswerBlock: '**For most people, install Handy: it is free, MIT-licensed and types what you say into any app on Windows, macOS and Linux. iPhone: Blitztext (free). Android: FUTO Voice Input. Mac with a one-time price: VoiceInk.** This list is for typing by voice; for recordings, use the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
  quickAnswer: {
    question: 'What is the best offline dictation app?',
    answer: 'It depends on the device. Handy is the free all-round pick for Windows, macOS and Linux. VoiceInk is the Mac pick with a one-time price, Blitztext covers Mac and iPhone for free, and FUTO Voice Input adds dictation to Android keyboards.',
    bullets: [
      'Windows, macOS, Linux: Handy (free, MIT licence). Windows PC without a graphics card: Murmure.',
      'Mac: VoiceInk (paid, one-time price) or Blitztext (free, with an iPhone keyboard).',
      'Phones: Blitztext on iPhone, FUTO Voice Input on Android, Hex on both.',
      'Linux: hyprwhspr. Windows with a one-time price: SpeechPulse.',
      'Recordings and video files are a different job: see the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Fourteen dictation apps are picked by device and need, with price, platforms and licence read from each app’s directory record.',
    plain: 'Dictation means speaking and having the text typed into whatever app you are using. “Local” means the app does the work on your own computer or phone instead of sending your voice to a web service. Some apps also offer optional online engines, so check the Runs column.',
    items: [
      'Free desktop app for most people: {app:handy} (Windows, macOS, Linux).',
      'Mac: {app:voiceink} (one-time price) or {app:blitztext} (free, with an iPhone keyboard).',
      'Windows: {app:murmure} (no graphics card needed) or {app:speechpulse} (one-time price). Linux: {app:hyprwhspr}.',
      'Phones: {app:blitztext} on iPhone, {app:futo-voice-input} on Android, {app:hex} on both.',
      'Free dictation with voice commands on Windows or Mac: {app:heynixi}.',
      'Recordings and video files are a different job and have their own list: see the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
      'Scriptable hotkey dictation from the terminal: {app:ostt} (Linux, macOS).',
      'Paid dictation with voice commands on Windows: {app:braina}.',
      'Free dictation that records where each text went: {app:voiceflow} (Windows and Linux).',
      'Paid Mac dictation with replay: {app:vocaldi}.',
      '{app:voxstudio}: dictation and file transcription in one Mac app; free dictation is limited to 2 minutes.',
  ],
  },
  which: {
    title: 'Pick by Device First, Then by Price and Need',
    text: '**Pick by device first, then by how you want to pay and what the app has to do.** Each line names the app to try first.',
    items: [
      '**Free app on a Windows, Mac or Linux computer:** {app:handy}.',
      '**Mac, one-time price:** {app:voiceink}. **Mac and iPhone, free:** {app:blitztext}.',
      '**Windows PC without a graphics card:** {app:murmure}. **Windows, one-time price:** {app:speechpulse}.',
      '**Linux on Wayland or X11:** {app:hyprwhspr}.',
      '**Android keyboard or voice input:** {app:futo-voice-input}.',
      '**The same app on computer and phone:** {app:hex}, whose Android build is a preview.',
      '**Free dictation plus voice commands on Windows or Mac, in beta:** {app:heynixi}.',
      '**Dictate from the terminal and pipe the text into your own commands:** {app:ostt}.',
      '**Windows, dictation and voice control together, paid:** {app:braina}.',
      '**Long dictations on Windows or Hyprland, free:** {app:voiceflow}.',
      '**Mac, replaying a dictation that came out wrong:** {app:vocaldi}.',
      '**One device only:** a separate list with its own picks exists for [Android](/power-local-llm/best-offline-dictation-apps-for-android), [iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone), [Mac](/power-local-llm/best-offline-dictation-apps-for-mac) and [Windows](/power-local-llm/best-offline-dictation-apps-for-windows).',
      '**Dictation and file transcripts in one app:** {app:voxstudio}.',
  ],
  },
  picks: [
    {
      slug: 'handy',
      role: 'Free Desktop Dictation for Most People',
      bestFor: 'Free desktop dictation',
      why: '**Handy is a free, MIT-licensed desktop app: you hold a shortcut, speak, and it pastes the text into the app you are using.** It runs on Windows, macOS and Linux and uses Whisper or Parakeet models on your own computer after a one-time model download.',
      skip: 'Skip it if you want a phone app, because it is desktop only. On Linux its README says Wayland support is limited, so look at {app:hyprwhspr} there.',
    },
    {
      slug: 'voiceink',
      role: 'Mac App With a One-Time Price',
      bestFor: 'Mac, one-time price',
      why: '**VoiceInk is a native Mac dictation app that pastes your speech as text at the cursor in any app.** Its [README](https://github.com/Beingpax/VoiceInk) names local Whisper and Parakeet models and the GPL-3.0 licence; according to [the maker’s site](https://tryvoiceink.com) you can choose a cloud provider with your own API key, and the signed app is sold for a one-time price, not a subscription.',
      skip: 'Skip it if you use Windows or Linux, or want a free app: it is paid, and [the maker’s site](https://tryvoiceink.com) says a Mac licence covers Macs only. The same site says a cloud speech model sends your audio to that provider, so check the engine setting if your voice must stay on the Mac.',
    },
    {
      slug: 'murmure',
      role: 'Windows, Mac and Linux Without a Graphics Card',
      bestFor: 'PCs without a GPU',
      why: '**Murmure is a free dictation app that transcribes on the CPU with a Parakeet model, so it needs no graphics card.** Its [README](https://github.com/Kieirra/murmure) names Windows, macOS and Linux and 25 European languages, and lists AGPL-3.0 for the source and CC BY 4.0 for the model.',
      skip: 'Skip it if you dictate in a language outside its 25 European ones, or if you need a phone app: it is desktop only.',
    },
    {
      slug: 'speechpulse',
      role: 'Paid Windows and Mac App With a One-Time Price',
      bestFor: 'Windows, one-time price',
      why: '**SpeechPulse is a paid voice-typing app for Windows and Apple Silicon Macs that, according to its maker, runs Whisper speech recognition offline.** [The maker’s site](https://speechpulse.com) lists 99 languages, push-to-talk with custom hotkeys and file transcription with speaker labels, and its [buy page](https://speechpulse.com/buy) describes a one-time purchase, not a subscription.',
      skip: 'Skip it if you want a free app, or if you use Linux or an Intel Mac: it is paid, and its [download page](https://speechpulse.com/download/) lists Windows 10 or 11 and macOS on Apple silicon and says Intel Macs are not supported.',
    },
    {
      slug: 'hyprwhspr',
      role: 'Linux Dictation on Wayland and X11',
      bestFor: 'Linux desktops',
      why: '**hyprwhspr is an MIT-licensed dictation tool that types your speech into any app on Linux, on Wayland or X11.** Its [README](https://github.com/goodroot/hyprwhspr) lists local Whisper, Parakeet, Cohere Transcribe and Qwen3-ASR engines and names Qwen3-ASR for Chinese, Japanese and Korean.',
      skip: 'Skip it if you are not on Linux: it is Linux only. Its [README](https://github.com/goodroot/hyprwhspr) says cloud is optional, so check which engine you select if your voice must stay on your computer.',
    },
    {
      slug: 'blitztext',
      role: 'Free Mac and iPhone App With a Dictation Keyboard',
      bestFor: 'Mac and iPhone',
      why: '**Blitztext is a free dictation app for Mac and iPhone: you hold a shortcut, speak, and the text appears at the cursor.** According to [the maker’s site](https://blitztext.de), the iPhone version has its own dictation keyboard, the Mac app is MIT-licensed, and the Windows beta can only dictate so far.',
      skip: 'Skip it if you need Android or Linux: it covers Mac, iPhone and a Windows beta only. Its writing modes run locally only with Apple Intelligence on macOS 26 or later, according to [the maker’s site](https://blitztext.de).',
    },
    {
      slug: 'futo-voice-input',
      role: 'Android Voice Input for Other Keyboards',
      bestFor: 'Android',
      why: '**FUTO Voice Input is an Android app that adds speech-to-text to other keyboards.** According to [the maker’s site](https://voiceinput.futo.tech) it is designed to work entirely on the device, and its [README](https://github.com/futo-org/voice-input) lists 17 languages and Whisper, Parakeet and asr4all models. The maker’s site also offers a one-time licence purchase, which also covers FUTO Keyboard.',
      skip: 'Skip it if you need an iPhone app, or if your use is commercial: its [FUTO Source First License](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) is source-available and allows non-commercial use only, so read it first.',
    },
    {
      slug: 'hex',
      role: 'One App on Desktop and Phones',
      bestFor: 'Same app on every device',
      why: '**Hex is a free, MIT-licensed push-to-talk dictation app for Mac, Windows, Linux, iPhone and Android.** Per [its website](https://anoma.ly/hex) it transcribes on your device with Parakeet or Whisper models after a one-time model download, and it also offers meeting transcripts.',
      skip: 'Skip it if you want a finished Android app, because [its website](https://anoma.ly/hex) lists the Android build as a preview APK. Its project [security file](https://github.com/anomalyco/hex/blob/main/SECURITY.md) also says custom command handlers are not sandboxed, so check what a handler does before you add it.',
    },
    {
      slug: 'heynixi',
      role: 'Free Dictation Plus Voice Commands on Windows and Mac',
      bestFor: 'Free dictation with voice commands',
      why: '**HeyNixi is a free beta voice assistant for Windows and Mac that types what you say into the focused field and can also open apps, set timers and find files.** According to [the maker’s site](https://heynixi.app), speech recognition and the built-in AI run on your computer, dictation is free with no word limit, and core features work offline after setup.',
      skip: 'Skip it if you use Linux or a phone, or want open source or a signed installer: it covers Windows and Mac only, is closed source with a [licence agreement](https://heynixi.app/eula), and the maker confirms neither installer is code-signed yet. The [privacy page](https://heynixi.app/privacy) says a daily check-in always runs and sends the version and system, with no ID.',
    },
    {
      slug: 'ostt',
      role: 'Hotkey Dictation From the Terminal on Linux and Mac',
      bestFor: 'Scriptable, terminal',
      why: '**OSTT is a free, MIT-licensed tool that, according to its [README](https://github.com/kristoferlund/ostt), records when you press a hotkey, transcribes with a model on your machine and pastes the text into the app you were using.** You can also send the text to a file, a shell command or an AI agent before it is delivered. It runs on Linux and macOS.',
      skip: 'Skip it if you do not want to use a terminal or set up a global shortcut yourself, or if you need Windows or a phone. If you add a cloud model or a cloud agent, your audio or text is sent there.',
    },
    {
      slug: 'braina',
      role: 'Dictation and Voice Commands in One Windows Program',
      bestFor: 'Dictation plus voice commands',
      why: '**Braina is a closed-source program that, according to [its site](https://www.brainasoft.com/braina/), types your speech into other programs in about 90 languages and also runs voice commands and keyboard macros.** The maker advertises dictation both online and offline.',
      skip: 'Skip it if you want free dictation, because dictation is in the paid, time-limited plans. Check which speech engine is selected before you dictate private text, since the terms name third-party voice recognition systems. PromptQuorum could not confirm which features the Mac version includes.',
    },
    {
      slug: 'voiceflow',
      role: 'Free Dictation That Shows Where Your Text Went',
      bestFor: 'Free, long dictations',
      why: '**VoiceFlow is a free, MIT-licensed dictation app for Windows and Linux that, according to its [README](https://github.com/infiniV/VoiceFlow), runs speech recognition on your computer.** You hold Ctrl and the Windows or Super key, speak and let go; each dictation is saved while you talk and says whether it stayed on the computer.',
      skip: 'Skip it if you want a finished Mac app, which the maker calls experimental, or a signed installer. Several Linux desktops are covered only by automatic tests. Rewriting is off at first, and a cloud service you connect for it receives your text.',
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
    title: 'Comparison of the 14 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Device, Price and Where the Work Runs',
    items: [
      '**Start with your device.** Most picks are desktop apps that you trigger with a shortcut; phone apps work as a keyboard or a voice-input service, and the picks that cover phones are Blitztext, FUTO Voice Input and Hex.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid, and the three picks with a price, VoiceInk, SpeechPulse and Vocaldi, are one-time purchases rather than subscriptions.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid apps can also use online services.',
      '**Plan for the first model download.** Local apps usually download a speech model once, so do that while you are online and test one dictation with the network off.',
      '**Read the language count and the update date with care.** A language count is the maker’s claim, not a quality score, and an app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Dictation Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged dictation. It also contains meeting-notes and voice-studio apps where dictation is one feature among several, while apps tagged only speech-to-text are on the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps). It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review, and dictation built into an operating system is not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation app to transcribe a recording.** Dictation apps type what you say into another app and are built around live speech; for interviews, lectures and video files use the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
      '**Assuming “local” means nothing leaves the device.** Check the Runs column and the engine setting: [VoiceInk’s site](https://tryvoiceink.com) says a cloud speech model sends your audio to that provider, and the [hyprwhspr README](https://github.com/goodroot/hyprwhspr) says cloud is optional.',
      '**Going offline before the model is downloaded.** Local apps usually fetch a speech model on first use, so download it while you are online.',
      '**Treating a beta or preview as a finished app.** The makers list Blitztext for Windows as a beta and the Hex build for Android as a preview.',
      '**Skipping the licence.** FUTO Voice Input is source-available and allows non-commercial use only, and VoiceInk’s source is GPL-3.0 while its maker sells the signed app with a paid licence; read the licence terms before you use either at work.',
      '**Recording other people without telling them.** Rules on recording calls and interviews differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline dictation app?', a: 'For most people on a computer, Handy: it is free, MIT-licensed and runs on Windows, macOS and Linux. On a Mac with a one-time price, VoiceInk; on an iPhone, Blitztext; on Android, FUTO Voice Input; on Linux, hyprwhspr. The right pick depends on your device and on whether you want a free app or a one-time purchase.' },
      { q: 'What is the difference between dictation and speech-to-text?', a: 'Dictation types what you say into whatever app you are using, as you speak. Speech-to-text turns an existing recording or a live stream into a transcript. Many apps do both, so for recordings and video files see the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).' },
      { q: 'Which dictation apps work on an iPhone or an Android phone?', a: 'According to [the maker’s site](https://blitztext.de), Blitztext has an iPhone dictation keyboard, and [Hex’s website](https://anoma.ly/hex) lists iOS and an Android preview APK. On Android, FUTO Voice Input adds speech-to-text to other keyboards, according to its [README](https://github.com/futo-org/voice-input). The table at the end lists every tagged app that shows iOS or Android under Platforms.' },
      { q: 'Which of these dictation apps are free?', a: 'Handy, Murmure, hyprwhspr, Blitztext, FUTO Voice Input and Hex are listed as free, although the maker of FUTO Voice Input also sells a one-time licence. VoiceInk and SpeechPulse are paid with a one-time price. Check each review for limits and optional paid parts. HeyNixi is also listed as free; it is a beta. OSTT is also listed as free.' },
      { q: 'Does offline dictation need the internet at all?', a: 'Usually once: local apps download a speech model on first use, and after that dictation can run without a connection. The Runs column shows Local or Hybrid, and a Hybrid app can also use online services. To check your own setup, switch the network off after the download and dictate once.' },
      { q: 'Which dictation apps work on Linux?', a: 'The [hyprwhspr README](https://github.com/goodroot/hyprwhspr) says it is built for Linux and supports Wayland and X11. The READMEs of Handy, Murmure and Hex also list Linux; [Handy’s README](https://github.com/cjpais/Handy) says Wayland support is limited and text input may need extra tools such as wtype or dotool.' },
      { q: 'Do I need a graphics card for local dictation?', a: 'Not necessarily: [Murmure’s README](https://github.com/Kieirra/murmure) says it runs on the CPU and needs no graphics card, and [Handy’s README](https://github.com/cjpais/Handy) calls its Parakeet model CPU-optimized. For the other picks, check the maker’s page; PromptQuorum did not benchmark any of them.' },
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
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the sibling list for recordings and video files; this page is for typing by voice.',
      '[Best Offline Dictation Apps for Android](/power-local-llm/best-offline-dictation-apps-for-android): a separate list for Android with its own picks.',
      '[Best Offline Dictation Apps for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone): a separate list for iPhone with its own picks.',
      '[Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Dictation', 'Voice typing', 'Speech recognition'],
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
  slug: 'best-offline-dictation-apps',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['dictation'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
