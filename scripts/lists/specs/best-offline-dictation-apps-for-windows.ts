import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-dictation-apps-for-windows/de'
import { copy as fr } from './best-offline-dictation-apps-for-windows/fr'
import { copy as ja } from './best-offline-dictation-apps-for-windows/ja'
import { copy as zh } from './best-offline-dictation-apps-for-windows/zh'
import { copy as es } from './best-offline-dictation-apps-for-windows/es'
import { copy as pt } from './best-offline-dictation-apps-for-windows/pt'
import { copy as ar } from './best-offline-dictation-apps-for-windows/ar'
import { copy as ko } from './best-offline-dictation-apps-for-windows/ko'

// Sub-list (wave 1): dictation on Windows. Question answered: "which dictation app should I install on a Windows PC to type by voice into other apps?"
// Own picks, chosen for Windows (install route, hold-to-talk shortcut, administrator-app limits, signed installers, store listing, custom words);
// the parent list (best-offline-dictation-apps) covers every device. Recordings and video files belong to the speech-to-text lists.
// Picks verified 2026-12-26 on each maker's own page (site, README or download page); Windows built-in tools are cited from Microsoft Support in the FAQ only.
// HeyNixi pick added 2026-12-30 (heynixi.app, release notes v0.6.4, privacy page and EULA read that day).
export const en: ListCopy = {
  title: 'Best Offline Dictation Apps for Windows: 11 Picks for Typing by Voice on a PC',
  seoTitle: 'Best Offline Dictation Apps for a Windows PC: 11 Picks',
  metaDescription: 'Eleven dictation apps that type your voice into any Windows app: Handy, Murmure, AudioBud, Talk DAT!, SpeechPulse and more. Install route, price, licence.',
  twitterDescription: 'Which dictation app should you install on a Windows PC? Eleven picks that type your voice into other apps, by install route, price and licence.',
  intro: 'Eleven apps cover the main ways to type by voice on a Windows PC: {app:braina}, {app:voiceflow}, {app:handy}, {app:murmure}, {app:audiobud}, {app:talk-dat}, {app:speechpulse}, {app:weesper-neon-flow}, {app:amical}, {app:writher} and {app:heynixi}. This list is only for dictation on Windows, which means speaking into whatever app has the cursor; for recordings and video files use the [speech-to-text list for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows), and for other devices the [all-device dictation list](/power-local-llm/best-offline-dictation-apps). The table at the end lists all {N} reviewed dictation apps whose record names Windows.',
  audience: 'People with a Windows PC who want to type by voice into any app and prefer a speech model that runs on their own computer',
  readTime: '8 min read',
  primaryTerm: 'offline dictation apps for Windows',
  targetKeywords: ['offline dictation app windows', 'dictation software for windows offline', 'voice typing windows offline', 'free dictation app windows', 'local dictation app windows', 'hold to talk dictation windows', 'open source dictation windows', 'windows voice typing alternative'],
  leadAnswerBlock: '**For most Windows PCs, start with Handy: it is free, MIT-licensed and pastes what you say into the app you are using. Pick Murmure for a PC without a graphics card, Talk DAT! to install from the Microsoft Store, or SpeechPulse to pay once.**',
  quickAnswer: {
    question: 'What is the best offline dictation app for Windows?',
    answer: 'Handy is the free all-round choice: hold a shortcut, speak, and the text is pasted where your cursor is. Murmure is for a PC without a graphics card, Talk DAT! installs through the Microsoft Store, and SpeechPulse is the paid app you buy once.',
    bullets: [
      'Free, any Windows PC: Handy. No graphics card: Murmure. A list of names and jargon: Amical or AudioBud.',
      'Microsoft Store install: Talk DAT!. Signed installer: AudioBud or Weesper Neon Flow.',
      'Pay once: SpeechPulse. Paid with a free trial and monthly, annual or lifetime plans: Weesper Neon Flow.',
      'Portable zip with a local voice assistant for notes: WritHer.',
      'Recordings and video files are a different job: see the [speech-to-text list for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven dictation apps for a Windows PC, picked by install route and price model, each checked against the maker’s own Windows page.',
    plain: 'Dictation means speaking and having the text typed into whatever app has the cursor. “Offline” here means the speech model runs on your own PC after a one-time model download, and some apps can also use online services, so check the Runs column.',
    items: [
      'Free for most PCs: {app:handy}. No graphics card: {app:murmure}. Windows only: {app:audiobud} and {app:writher}.',
      'Microsoft Store: {app:talk-dat}. Signed installer: {app:audiobud} and {app:weesper-neon-flow}.',
      'Pay once: {app:speechpulse}. Plans by month, year or lifetime: {app:weesper-neon-flow}.',
      'Free and open source with a vocabulary list: {app:amical}.',
      'Free dictation with voice commands on Windows: {app:heynixi}.',
      'Recordings and video files have their own list: see the [speech-to-text list for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
      'Paid dictation with voice commands on Windows: {app:braina}.',
      'Free dictation that records where each text went: {app:voiceflow} (Windows and Linux).',
    ],
  },
  which: {
    title: 'Which Dictation App for Which Situation on Windows',
    text: '**Pick by how you want to install the app, then by how you want to pay.** The same question across Mac, Windows, Linux and phones is answered in the [all-device dictation list](/power-local-llm/best-offline-dictation-apps).',
    items: [
      '**A free app for any Windows PC:** {app:handy}.',
      '**A PC without a dedicated graphics card:** {app:murmure}, whose homepage says no GPU is needed.',
      '**Install and update through the Microsoft Store:** {app:talk-dat}.',
      '**A signed installer for a work PC:** {app:audiobud} or {app:weesper-neon-flow}; AudioBud also offers an MSI for deployment tools.',
      '**Pay once instead of renting:** {app:speechpulse}.',
      '**A free app with your own list of names and jargon:** {app:amical} or {app:audiobud}.',
      '**Dictation plus notes and reminders through a local model server:** {app:writher}.',
      '**Free dictation plus voice commands on Windows, in beta:** {app:heynixi}.',
      '**Windows, dictation and voice control together, paid:** {app:braina}.',
      '**Long dictations on Windows or Hyprland, free:** {app:voiceflow}.',
      '**Another device or job:** dictation has its own lists for [Mac](/power-local-llm/best-offline-dictation-apps-for-mac), [iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone) and [Android](/power-local-llm/best-offline-dictation-apps-for-android), and recordings are on the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
    ],
  },
  picks: [
    {
      slug: 'handy',
      role: 'Free Hold-to-Talk Dictation for Any Windows PC',
      bestFor: 'Free all-round dictation',
      why: '**Handy is a free, MIT-licensed app: you hold a shortcut that you set, speak and release, and the text is pasted into the app you are using.** Its [README](https://github.com/cjpais/Handy) names Whisper and Parakeet models, describes transcription as local once a model is downloaded, and points to the release page or [handy.computer](https://handy.computer) for the Windows download; it also mentions a winget package that its developers do not maintain.',
      skip: 'Skip it if you dictate into apps that run as administrator: the README says Handy cannot paste into them unless Handy runs as administrator too. It is desktop only, so a phone needs a different app.',
    },
    {
      slug: 'murmure',
      role: 'Windows Dictation Without a Graphics Card',
      bestFor: 'PCs without a graphics card',
      why: '**Murmure is a free dictation app that runs a Parakeet model on the CPU, and [its homepage](https://murmure.app) says no GPU is needed.** The [README](https://github.com/Kieirra/murmure) names Windows 10 or later, an .msi, a setup.exe or a winget command for the install, and 25 European languages; the homepage adds global shortcuts and a dictionary for the words and names you use most.',
      skip: 'Skip it if you dictate in a language outside its 25 European ones, or if you need a phone app. The README also says it needs the Microsoft Visual C++ Redistributable on Windows.',
    },
    {
      slug: 'audiobud',
      role: 'Windows-Only Handy Fork With a Signed Installer',
      bestFor: 'Signed installer and custom words',
      why: '**AudioBud is a free, MIT-licensed dictation app for Windows, a detached fork of Handy, with a configurable hotkey that works as hold-to-talk or toggle and inserts the transcript into the focused field.** [The maker’s site](https://audiobud.amditis.tech) says its GitHub installers are signed, lists custom words and replacements, and names Parakeet V3 as the Windows default model; the [README](https://github.com/jamditis/audiobud) also lists an MSI for deployment tools.',
      skip: 'Skip it if you use a Mac or Linux: the README names Windows x64 as the validated target and says Linux builds are no longer supported. The site says new builds can trigger a SmartScreen warning and labels its Microsoft Store link “U.S.”, and the README says the Store can serve an older version than the GitHub installers, so check which version you get.',
    },
    {
      slug: 'talk-dat',
      role: 'Microsoft Store Install With Hold-to-Talk',
      bestFor: 'Store install and a free weekly allowance',
      why: '**Talk DAT! is a dictation app for Windows 10 and 11 that you install and update through the Microsoft Store: you hold a shortcut, talk and release.** According to [the maker’s site](https://www.talkdat.app), the Windows shortcut is Ctrl + Win and can be changed, the text goes into the app where your cursor is, and a downloaded speech model can run offline.',
      skip: 'Skip it if you want a free app without a limit: the site describes a free weekly word allowance and paid monthly and lifetime plans. Its [download page](https://www.talkdat.app/download.html) labels the builds beta, so treat it as an early release.',
    },
    {
      slug: 'speechpulse',
      role: 'Paid Windows App You Buy Once',
      bestFor: 'Pay once, custom hotkeys',
      why: '**SpeechPulse is a paid dictation app for Windows and Apple Silicon Macs that, per its maker, runs speech recognition offline.** [The maker’s site](https://speechpulse.com) lists push-to-talk with customizable hotkeys and typing into any text input area, and its [buy page](https://speechpulse.com/buy) calls the purchase one-time, not a subscription.',
      skip: 'Skip it if you want a free app, because it is paid, with a trial named on its [download page](https://speechpulse.com/download/). That page lists Windows 10 64-bit version 1809 or later or Windows 11, says the app may fail to type into apps running as administrator, and says real-time and Type modes do not work in Windows 11 Notepad, where Paste mode is the workaround.',
    },
    {
      slug: 'weesper-neon-flow',
      role: 'Paid App With a Signed MSI and Custom Dictionaries',
      bestFor: 'Paid, with a custom dictionary',
      why: '**Weesper Neon Flow is a paid Windows and Mac app: you hold a keyboard shortcut, speak and release, and the text is inserted at the cursor.** [The maker’s site](https://weesperneonflow.ai) says it runs Whisper on your PC, that you can dictate offline once the model is installed, and that it offers custom dictionaries for technical terms; it lists Windows 10 build 19041 or later or Windows 11 and a signed MSI installer.',
      skip: 'Skip it if you want a free app without limits: the site shows a free trial, then paid monthly, annual and lifetime plans, plus a limited free plan. It also says the internet is needed to download the app and the models and for licence checks.',
    },
    {
      slug: 'amical',
      role: 'Free Open-Source App With Local Whisper and a Vocabulary List',
      bestFor: 'Free app with a vocabulary list',
      why: '**Amical is an MIT-licensed dictation app for Windows and Mac that, per [its site](https://amical.ai), runs Whisper or Parakeet on your device and works offline.** The [README](https://github.com/amicalhq/amical) lists x64 and ARM installers for Windows and says you can add names, terms and spellings to a vocabulary and set replacements.',
      skip: 'Skip it if you want the Windows shortcut spelled out: the README names no key, and the quick-start page describes the Fn key as the Mac default. The site says Premium adds cloud dictation, so check the Runs column and your settings before you rely on local use.',
    },
    {
      slug: 'writher',
      role: 'Portable Windows App With a Local Voice Assistant',
      bestFor: 'Portable zip and voice notes',
      why: '**WritHer is a free, MIT-licensed Windows app: you extract a zip, run WritHer.exe, hold a hotkey, speak, and the text is pasted into the app you are using.** [The maker’s site](https://getwrither.com) says speech recognition runs locally with faster-whisper after a one-time model download, and the [README](https://github.com/benmaster82/writher) describes a custom vocabulary and an optional voice assistant for notes and reminders that needs a local model server such as Ollama.',
      skip: 'Skip it if you want a setup wizard, because the maker offers a zip that you extract to any folder. The default dictation key is AltGr, so check it against your keyboard layout; the README says both hotkeys can be changed in Settings.',
    },
    {
      slug: 'heynixi',
      role: 'Free Dictation Plus Voice Commands on Windows',
      bestFor: 'Free dictation with voice commands',
      why: '**HeyNixi is a free beta voice assistant for Windows and Mac: you press Right Alt and speak to dictate, and it can also open apps, set timers and find files.** According to [the maker’s site](https://heynixi.app), speech recognition and the built-in AI run on your computer, dictation is free with no word limit, and core features work offline after setup. The [release notes](https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.6.4) say the Windows agent can use a model on the PC, your own AI server, ChatGPT or Claude.',
      skip: 'Skip it if you want open source or a signed installer: it is closed source with a [licence agreement](https://heynixi.app/eula), and the maker confirms the beta installer is not code-signed, so Windows may show a SmartScreen warning. The [privacy page](https://heynixi.app/privacy) says a daily check-in always runs and sends the version and system, with no ID.',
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
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. The facts line and the table come from the directory records, not from PromptQuorum tests.',
  },
  how: {
    title: 'Choose by Install Route, Price Model and Windows Version',
    items: [
      '**Start with how you want to install it.** The picks use a plain download ({app:handy}, {app:amical}), a winget command ({app:murmure}), a Microsoft Store listing ({app:talk-dat}), a signed installer or MSI ({app:audiobud}, {app:weesper-neon-flow}) or a zip ({app:writher}).',
      '**Check your Windows version on the maker’s page.** [Murmure’s README](https://github.com/Kieirra/murmure) names Windows 10 or later, [SpeechPulse](https://speechpulse.com/download/) lists Windows 10 64-bit version 1809 or later or Windows 11, [Weesper Neon Flow](https://weesperneonflow.ai) lists Windows 10 build 19041 or later or Windows 11, and [Talk DAT!](https://www.talkdat.app/download.html) lists Windows 10 and 11.',
      '**Decide how you want to pay.** The Price column shows free, freemium or paid; SpeechPulse is described as a one-time purchase on its buy page, while Weesper Neon Flow and Talk DAT! also offer monthly or lifetime plans according to their sites.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and a Hybrid app can also use online services; ten of the eleven picks are listed as Local and Braina as Hybrid, and some still offer optional online parts.',
      '**Plan for the first model download.** Most local apps fetch a speech model before the first dictation, so do that while you are online and test one dictation with the network off.',
      '**Try the shortcut in the apps you really use.** Hold-to-talk and toggle shortcuts differ between apps, and apps that run as administrator can block pasted text, so test your own editor, browser and chat app first.',
    ],
  },
  all: {
    title: 'All {N} Dictation Apps for Windows in the Directory',
    text: 'This table lists every PromptQuorum-reviewed app tagged dictation whose record names Windows as a platform. The platform, price and licence columns come from those records, not from PromptQuorum tests, and some rows are apps where dictation is one feature among several or that use online services by default, so check the Runs column. It fills itself from the directory, and apps tagged only speech-to-text are on the [speech-to-text list for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and this page reads them from there. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'Each pick had to name Windows on the maker’s own website, README or download page and had to describe speech recognition that runs on the PC. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Dictation built into Windows is not in the directory and appears only in the FAQ, from Microsoft’s own pages, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Dictating into an app that runs as administrator.** [Handy’s README](https://github.com/cjpais/Handy) and [SpeechPulse’s download page](https://speechpulse.com/download/) both say typing can fail there, and the fix they name is to run the dictation app as administrator too, which gives that app administrator rights, so do it only for an app you trust.',
      '**Expecting Win + H to work offline.** [Microsoft’s support page](https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f) says Windows voice typing needs an internet connection, whereas the makers of the apps on this page describe speech recognition that runs on the PC.',
      '**Treating “local” as a promise about every feature.** Check the Runs column and each app’s settings: [AudioBud’s README](https://github.com/jamditis/audiobud) says audio stays on your machine unless you turn on optional LLM post-processing, and [WritHer’s site](https://getwrither.com) says choosing a remote server for its assistant changes where requests are sent.',
      '**Going offline before the model is downloaded.** [WritHer’s README](https://github.com/benmaster82/writher) says the speech model downloads on first launch, and [Talk DAT!’s download page](https://www.talkdat.app/download.html) says model setup needs an internet connection; test one dictation with the network off before you rely on it.',
      '**Clicking through an installer warning without a check.** A Windows SmartScreen warning can appear for new or less common builds; [AudioBud’s site](https://audiobud.amditis.tech) lists the publisher name and a checksum file, and [Weesper Neon Flow’s site](https://weesperneonflow.ai) says its installer is signed, so compare what the maker lists before you choose Run anyway.',
      '**Recording other people without telling them.** If you dictate during a call or a meeting, rules on recording differ by country and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline dictation app for Windows?', a: 'For most Windows PCs it is Handy: free, MIT-licensed and pasting what you say into the app you are using. Murmure suits a PC without a graphics card, Talk DAT! installs from the Microsoft Store, and SpeechPulse is the one to buy once. The right pick depends on how you want to install the app, how you want to pay and which language you dictate in.' },
      { q: 'Does Windows have built-in dictation, and does it work offline?', a: 'It has two tools. [Microsoft’s voice typing page](https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f) says Win + H starts voice typing and that it needs an internet connection, while [Microsoft’s voice access page](https://support.microsoft.com/en-us/topic/use-voice-access-to-control-your-pc-author-text-with-your-voice-4dcd23ee-f1b9-4fd1-bacc-862ab611f55d) says voice access works without the internet and is available in Windows 11, version 22H2 and later. Built-in tools are not in the PromptQuorum directory, so this page compares downloadable apps.' },
      { q: 'Which of these dictation apps are free?', a: 'Handy, Murmure, AudioBud and WritHer are listed as free. Amical and Talk DAT! are freemium: [Amical’s site](https://amical.ai) says local models are free and Premium adds cloud dictation, and [Talk DAT!’s site](https://www.talkdat.app) describes a free weekly word allowance with paid monthly and lifetime plans. SpeechPulse and Weesper Neon Flow are paid, so read each review for limits and optional paid parts. HeyNixi is also listed as free; it is a beta.' },
      { q: 'Do I need a graphics card for offline dictation on Windows?', a: 'Not necessarily. [Murmure’s homepage](https://murmure.app) says no GPU is needed, [Handy’s README](https://github.com/cjpais/Handy) calls its Parakeet model CPU-optimized and says Whisper uses GPU acceleration when available, and [WritHer’s README](https://github.com/benmaster82/writher) lets you choose CPU or CUDA in Settings. PromptQuorum did not benchmark any of them, so check each maker’s page for your hardware.' },
      { q: 'Why does dictation not type into some Windows apps?', a: 'The usual cause is an app that runs as administrator. [Handy’s README](https://github.com/cjpais/Handy) says Handy cannot paste into such apps unless it runs as administrator too, and [SpeechPulse’s download page](https://speechpulse.com/download/) says it may fail to type into apps running as administrator and that its real-time and Type modes do not work in Windows 11 Notepad. [Weesper Neon Flow’s site](https://weesperneonflow.ai) adds that target-app permissions or unusual editors can affect insertion.' },
      { q: 'Which of these apps let me add my own words or names?', a: 'Several describe it: [AudioBud’s site](https://audiobud.amditis.tech) lists custom words and replacements, [Weesper Neon Flow’s site](https://weesperneonflow.ai) lists custom dictionaries, [Amical’s README](https://github.com/amicalhq/amical) describes a vocabulary with replacements, and [WritHer’s README](https://github.com/benmaster82/writher) describes a custom vocabulary. [Murmure’s homepage](https://murmure.app) describes teaching it the words and names you use most, and [SpeechPulse’s site](https://speechpulse.com) mentions training new words.' },
      { q: 'Does offline dictation on Windows need the internet at all?', a: 'Usually once: most of the apps download a speech model before the first dictation, and after that dictation can run without a connection. [Weesper Neon Flow’s site](https://weesperneonflow.ai) also says the internet is needed to activate a licence and for billing checks. To check your own setup, switch the network off after the download and dictate once.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with any app on this page, and none of the links earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or download page, linked in the picks above and in its PromptQuorum review.',
      'Microsoft Support: [voice typing](https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f) and [voice access](https://support.microsoft.com/en-us/topic/use-voice-access-to-control-your-pc-author-text-with-your-voice-4dcd23ee-f1b9-4fd1-bacc-862ab611f55d), for the built-in Windows tools named in the FAQ.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the parent list for Mac, Windows, Linux and phones.',
      '[Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac), [for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone) and [for Android](/power-local-llm/best-offline-dictation-apps-for-android): the same question on other devices.',
      '[Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows) and [Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the lists for recordings and video files.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): one pick per job for chat, images, voice, code and more on a Windows PC.',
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
  slug: 'best-offline-dictation-apps-for-windows',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-dictation-apps',
  roundup: { cats: ['dictation'], plat: 'win', exclude: ['quobi', 'voibe', 'sprich', 'loyal-ai', 'hovor', 'doodlenote', 'yogurt', 'mediachef', 'minutes', 'voicebox', 'voicestudio'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
