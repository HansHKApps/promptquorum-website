import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-dictation-apps-for-android/de'
import { copy as fr } from './best-offline-dictation-apps-for-android/fr'
import { copy as ja } from './best-offline-dictation-apps-for-android/ja'
import { copy as zh } from './best-offline-dictation-apps-for-android/zh'
import { copy as es } from './best-offline-dictation-apps-for-android/es'
import { copy as pt } from './best-offline-dictation-apps-for-android/pt'
import { copy as ar } from './best-offline-dictation-apps-for-android/ar'
import { copy as ko } from './best-offline-dictation-apps-for-android/ko'

// Sub-list (wave 1): dictation on Android. Question answered: "which app should I pick to type by voice into other apps on an Android phone?"
// Parent: best-offline-dictation-apps. Siblings: -for-iphone, -for-mac, -for-windows. Neighbour: best-offline-speech-to-text-apps (recordings; there is no Android STT sub-list).
// Picks checked on each maker's own Android page, README or docs (2026-12-26): a pick must dictate into other apps on Android and describe an on-device model.
// Checked and not picked: superwhisper (Android page names no on-device model), openless (Android input method and models not described), voltip (the Android app is a remote
// microphone for a paired computer), voquill (phone app offers cloud or API key only), notely-voice (voice notes app), whisperian (cloud-first, in the table and the FAQ).
export const en: ListCopy = {
  title: 'Best Offline Dictation Apps for Android: 8 Picks for Voice Typing on a Phone',
  seoTitle: 'Best Offline Dictation Apps for Android Phones: 8 Picks',
  metaDescription: 'Eight Android dictation apps that type your voice into any app: VocaPhone, EnviousWispr, Dictate Keyboard and more. Price, install route, licence.',
  twitterDescription: 'Which Android dictation app should you pick? Eight voice keyboards and floating-button apps, by install route, price and licence from the app records.',
  intro: 'Eight apps cover the main ways to type by voice on an Android phone: {app:vocaphone}, {app:enviouswispr}, {app:dictate-keyboard}, {app:futo-voice-input}, {app:typewhisper}, {app:spokenly}, {app:dictaflow} and {app:hex}. This list is for dictation, which means speaking into other apps such as messages and email; to turn recordings into text, use the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed apps that list Android.',
  audience: 'People who want to dictate into other apps on an Android phone and prefer a speech model that runs on the phone',
  readTime: '7 min read',
  primaryTerm: 'offline dictation apps for android',
  targetKeywords: ['offline dictation app android', 'android voice typing offline', 'best dictation app for android', 'offline voice keyboard android', 'speech to text keyboard android', 'free dictation app android', 'open source voice keyboard android', 'dictation floating button android'],
  leadAnswerBlock: '**Install VocaPhone for a free voice keyboard, or EnviousWispr to keep the keyboard you already use; both makers say the speech model runs on the phone. Choose Dictate Keyboard if you prefer to pay once.** This list is for typing by voice; for recordings use the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
  quickAnswer: {
    question: 'What is the best offline dictation app for Android?',
    answer: 'It depends on whether you want a new keyboard or a button over your own. VocaPhone is a free voice keyboard, EnviousWispr keeps your keyboard and adds a floating bubble, and Dictate Keyboard is the keyboard you pay for once.',
    bullets: [
      'New voice keyboard: VocaPhone (free, AGPL-3.0) or Dictate Keyboard (paid once, on Google Play).',
      'Keep your own keyboard: EnviousWispr (free), Spokenly or DictaFlow, which add a floating button.',
      'Voice input for open-source keyboards such as HeliBoard or FlorisBoard: FUTO Voice Input.',
      'Many on-device engines to choose from: TypeWhisper. The same app on a computer: Hex, whose Android build is a preview APK.',
      'Recordings are a different job: see the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Android dictation apps are picked by how they sit on your phone, as a keyboard or as a floating button, with price, platforms and licence read from each app’s directory record.',
    plain: 'Dictation means speaking and having the text typed into whatever app you are using. “Local” means the app does the work on your own phone instead of sending your voice to a web service. Some apps also offer optional online engines, so check the Runs column.',
    items: [
      'Free keyboard: {app:vocaphone} (Google Play, F-Droid or APK). One-time price: {app:dictate-keyboard}.',
      'Keep your own keyboard: {app:enviouswispr} (free), {app:spokenly} or {app:dictaflow}, which show a floating button.',
      'Open-source keyboards such as HeliBoard: {app:futo-voice-input}, whose README lists Gboard and Samsung Keyboard as incompatible.',
      'Many on-device engines to choose from: {app:typewhisper}. The same app on a computer: {app:hex}, whose Android build is a preview.',
      'Recordings and video files are a different job and have their own list: see the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
    ],
  },
  which: {
    title: 'Pick by Keyboard or Floating Button First, Then by Price and Language',
    text: '**Pick by how the app sits on your phone first, then by price, language and install route.** Each line names the app to try first; the [main dictation list](/power-local-llm/best-offline-dictation-apps) covers computers and other phones.',
    items: [
      '**You want to keep Gboard, Samsung Keyboard or another keyboard you like:** {app:enviouswispr}, {app:spokenly} or {app:dictaflow}, which show a floating button over your keyboard.',
      '**You are happy to switch keyboards:** {app:vocaphone} if you want a free one, {app:dictate-keyboard} if you prefer a one-time purchase.',
      '**You use HeliBoard, FlorisBoard or another open-source keyboard:** {app:futo-voice-input}.',
      '**You dictate in Japanese, Korean, Chinese or Arabic:** {app:dictate-keyboard}, whose maker lists SenseVoice for Chinese, Japanese and Korean and Dolphin for Arabic, or {app:enviouswispr}, whose optional second model lists all four.',
      '**You also dictate on a computer:** {app:hex}, {app:typewhisper}, {app:dictaflow} and {app:spokenly} have desktop apps too, and Spokenly can use the phone as a microphone for a computer.',
      '**You use an iPhone, a Mac or a Windows PC instead:** see the lists for [iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone), [Mac](/power-local-llm/best-offline-dictation-apps-for-mac) and [Windows](/power-local-llm/best-offline-dictation-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'vocaphone',
      role: 'Free Open-Source Voice Keyboard',
      bestFor: 'Free voice keyboard',
      why: '**VocaPhone is a free voice keyboard for Android that, according to its maker, turns speech into text on the phone itself.** [The maker’s site](https://vocaphone.vocahq.com) lists Whisper, Parakeet, Qwen3-ASR and SenseVoice models that you download once, names AGPL-3.0 as the licence, and offers Google Play, F-Droid or a signed APK for Android 13 or newer.',
      skip: 'Skip it if you want to keep your current keyboard, because VocaPhone is a keyboard you switch to. [The maker’s site](https://vocaphone.vocahq.com) says password fields use the system keyboard, that availability depends on whether an app allows custom keyboards, and that the F-Droid build includes Whisper models only.',
    },
    {
      slug: 'enviouswispr',
      role: 'Free Floating Bubble Beside Your Own Keyboard',
      bestFor: 'Keeping your keyboard, free',
      why: '**EnviousWispr adds a floating bubble beside the keyboard you already use, and the text lands in the app you were typing in.** [Its Android page](https://enviouswispr.com/android) says recognition runs on the phone with a Parakeet model by default, that the app has no subscription, account or ads, and that the app code is open source under GPLv3.',
      skip: 'Skip it if you do not want to give an app Android accessibility access, which it uses to find the text box and insert text, or if your phone is an entry-level model. The page lists Android 13 or newer, a 64-bit ARM chip and at least 6 GB of memory, and says entry-level chips and Android Go phones are not supported.',
    },
    {
      slug: 'dictate-keyboard',
      role: 'Voice Keyboard With a One-Time Price',
      bestFor: 'Keyboard, one-time price',
      why: '**Dictate Keyboard is an open-source Android voice keyboard that writes into any app and is sold on Google Play for a one-time price.** [The maker’s site](https://dictatekeyboard.com) lists offline models (Parakeet, Canary Flash, SenseVoice, Dolphin and Whisper) that you download once, and says the phone then does the listening without an account or a connection.',
      skip: 'Skip it if you want a free app or an iPhone version: it is paid, and [the maker’s site](https://dictatekeyboard.com) says there is no iPhone version. The same page says cloud use needs an API key from a supported service or your own server, so check which engine you selected if the audio must stay on the phone.',
    },
    {
      slug: 'futo-voice-input',
      role: 'Voice Input for Open-Source Keyboards',
      bestFor: 'HeliBoard or FlorisBoard users',
      why: '**FUTO Voice Input adds speech-to-text to supported keyboards instead of replacing them.** Its [README](https://github.com/futo-org/voice-input) lists HeliBoard, FlorisBoard, AnySoftKeyboard, Unexpected Keyboard and the AOSP keyboard, and [the maker’s site](https://voiceinput.futo.tech) says it is designed to work on the device and is available from Google Play, F-Droid or as a standalone APK.',
      skip: 'Skip it if you use Gboard or Samsung Keyboard, which the README lists as incompatible, or if you would use it commercially: the [FUTO Source First License](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) allows non-commercial use only, so read it first.',
    },
    {
      slug: 'typewhisper',
      role: 'Keyboard and Bubble With Many On-Device Engines',
      bestFor: 'Choice of speech engines',
      why: '**TypeWhisper gives Android a keyboard that dictates into any text field and an optional floating bubble next to the text fields of other apps.** Its [Android docs](https://www.typewhisper.com/en/docs/android/engines-and-models/) list on-device engines such as Parakeet, Cohere Transcribe 2, Whisper, SenseVoice and Moonshine that work offline once their model is downloaded, and the app installs from Google Play on [Android 10 or newer](https://www.typewhisper.com/en/docs/android/installation/).',
      skip: 'Skip it if you want every feature without paying: its [Android docs](https://www.typewhisper.com/en/docs/android/) list some features, such as Ask History and using your Mac’s models, as Premium. Cloud engines need your own API key, and the built-in Android recognizer sends audio to its provider only if you turn on online fallback, according to the [engines page](https://www.typewhisper.com/en/docs/android/engines-and-models/).',
    },
    {
      slug: 'spokenly',
      role: 'Floating Button That Works With Any Keyboard',
      bestFor: 'Keeping Gboard, phone as microphone',
      why: '**Spokenly shows a floating button over text fields in other apps and works with Gboard or any other keyboard.** [Its Android page](https://spokenly.app/android) says the Parakeet and Phonon-2 models run offline on the phone once you download them under Local Models, and that the phone can also act as the microphone for Spokenly on a Mac, Windows or Linux computer.',
      skip: 'Skip it if you want an app that is local from the first launch: the page says that staying offline means choosing an on-device model and a mode that does not send text to a cloud AI, and that Spokenly Cloud needs the free trial or Pro. The button also needs Android accessibility access and Android 13 or newer.',
    },
    {
      slug: 'dictaflow',
      role: 'Keyboard Plus an Optional Floating Microphone',
      bestFor: 'Keyboard and floating mic',
      why: '**DictaFlow offers a dedicated Android keyboard and an optional floating microphone that appears above your existing keyboard in supported text fields.** [Its Android page](https://dictaflow.io/android/) says Android can dictate offline once you download a compatible local model, and that the app is free to start with optional Pro subscriptions sold through Google Play.',
      skip: 'Skip it if you want open-source code (the Licence column shows proprietary) or a local-first default: the same page says model compatibility depends on your device and that AI editing still needs the cloud. The floating microphone needs Android accessibility permission and is hidden in sensitive fields, according to that page.',
    },
    {
      slug: 'hex',
      role: 'Android Preview of a Desktop and Phone App',
      bestFor: 'Same app on a computer',
      why: '**Hex’s Android build, Hex Preview, is a keyboard you talk to: you enable it in the keyboard list, hold the Hex key, speak and let go.** [Its Android page](https://anoma.ly/hex/android) says the speech model downloads once and dictation and typing then need no connection, and it lists Android 12 or later, no subscription and no ads.',
      skip: 'Skip it if you want a finished store app: Hex Preview is installed from a downloaded APK before the app reaches Google Play, and the page describes allowing installs from your browser or Files app and a Play Protect scan step. For a store-installed app that also runs on a computer, look at {app:typewhisper} or {app:dictaflow} above.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts in the table come from the directory records.',
  },
  how: {
    title: 'Choose by Input Method, Permissions and Install Route',
    items: [
      '**Decide between a keyboard and a floating button.** VocaPhone, Dictate Keyboard, TypeWhisper, DictaFlow and Hex Preview offer a keyboard you switch to, while EnviousWispr, Spokenly, TypeWhisper and DictaFlow can show a button over the keyboard you already have; FUTO Voice Input plugs into supported keyboards.',
      '**Check the permissions you are willing to give.** Every pick needs the microphone, and the floating-button apps ask for Android accessibility access, which you grant in Android settings and can turn off again.',
      '**Choose the install route.** The makers list Google Play for most picks, F-Droid for VocaPhone and FUTO Voice Input, and a downloaded APK for FUTO Voice Input, VocaPhone and Hex Preview.',
      '**Check the Android version and your phone.** The minimums the makers state range from Android 8 for Dictate Keyboard to Android 13 for VocaPhone, EnviousWispr and Spokenly, and EnviousWispr also lists a memory minimum and a 64-bit ARM chip.',
      '**Download the model first, then test with the network off.** On-device apps fetch a speech model once, so do that on Wi-Fi, switch the network off and dictate one message. The Runs column shows Local or Hybrid, and a Hybrid app can also use online services.',
    ],
  },
  all: {
    title: 'All {N} Dictation Apps That List Android',
    text: 'This table lists every reviewed app tagged dictation whose record lists Android as a platform. It fills itself from the directory records, so new apps appear without a manual edit, and platform and licence come from those records, not from PromptQuorum tests. Read the Runs column and the review before you install, because an app can list Android and still use a cloud service on the phone.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and this page reads them from there. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'The picks follow each maker’s Android page, README or store listing. PromptQuorum did not install, run or benchmark these apps for this list, so it makes no claim about accuracy, speed or battery use.',
      'A pick has its own PromptQuorum review, dictates into other apps on Android and, according to its maker, can run speech recognition on the phone. Apps whose makers do not describe that for Android are not picks even when they list Android, and keyboard dictation built into Android or a keyboard app is not in the directory and is not covered here.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Using a dictation app for a recording.** Dictation apps type what you say into another app as you speak; for interviews, lectures and audio files use the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps).',
      '**Granting accessibility access without knowing what it does.** [EnviousWispr’s Android page](https://enviouswispr.com/android) says it uses the access to detect the active text box, show the bubble and insert text, and the other floating-button apps work the same way. Give it only to an app you trust and turn it off in Android settings when you stop using the app; this is general information, not security advice.',
      '**Assuming “local” means nothing is sent anywhere.** Check the Runs column and the engine setting: [Dictate Keyboard’s site](https://dictatekeyboard.com) says cloud use needs an API key or your own server, and [TypeWhisper’s docs](https://www.typewhisper.com/en/docs/android/engines-and-models/) say a cloud engine receives the recording under your account. {app:whisperian}, which is in the table but not a pick, says on [its site](https://whisperian.app/) that its free built-in access runs through Groq and that offline transcription with local models is also possible.',
      '**Going offline before the model is downloaded.** On-device apps fetch a speech model once, so download it while you are online.',
      '**Treating a preview or a restrictive licence as a finished app.** [Hex’s Android page](https://anoma.ly/hex/android) calls its build a preview that installs outside Google Play, and the [FUTO Source First License](https://github.com/futo-org/voice-input/blob/master/LICENSE.md) of FUTO Voice Input allows non-commercial use only, so read it before you use the app at work.',
      '**Recording other people without telling them.** Rules on recording calls and conversations differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline dictation app for Android?', a: 'For a free voice keyboard that runs speech models on the phone, VocaPhone; to keep your own keyboard, EnviousWispr; for a one-time purchase, Dictate Keyboard; for open-source keyboards, FUTO Voice Input. The right pick depends on whether you want a keyboard or a floating button, and on your Android version and phone.' },
      { q: 'Do I have to switch keyboards to dictate on Android?', a: 'Not always. VocaPhone, Dictate Keyboard, TypeWhisper, DictaFlow and Hex Preview are keyboards you switch to, while EnviousWispr and Spokenly add a floating button over your current keyboard, according to their Android pages. FUTO Voice Input works with supported open-source keyboards, and its [README](https://github.com/futo-org/voice-input) lists Gboard and Samsung Keyboard as incompatible.' },
      { q: 'Is the microphone button on my keyboard enough?', a: 'It may be, and PromptQuorum did not compare it: dictation built into Android or a keyboard app is not in the directory. The picks here are for people who want to choose the speech model or run it on the phone, which their makers describe on their own pages.' },
      { q: 'Which of these Android dictation apps are free?', a: 'VocaPhone, EnviousWispr, FUTO Voice Input and Hex are listed as free, although the maker of FUTO Voice Input also sells a one-time licence. Dictate Keyboard is paid with a one-time price on Google Play, and TypeWhisper, Spokenly and DictaFlow are freemium with paid parts. Check each review for limits.' },
      { q: 'Does offline dictation on Android need the internet at all?', a: 'Usually once: on-device apps download a speech model, and after that dictation can run without a connection, according to [Hex’s Android page](https://anoma.ly/hex/android) and [Dictate Keyboard’s site](https://dictatekeyboard.com). The Runs column shows Local or Hybrid, and a Hybrid app can also use online services. To check your own setup, switch the network off after the download and dictate once.' },
      { q: 'Which of these apps can I install without Google Play?', a: 'According to their sites, VocaPhone and FUTO Voice Input are on F-Droid and also offer an APK download, and Hex Preview is distributed as an APK before it reaches Google Play. The other picks list Google Play. Installing an APK means allowing installs from your browser or file manager, as [Hex’s Android page](https://anoma.ly/hex/android) describes. Download an APK only from the maker’s own site or from a store listing the maker links to.' },
      { q: 'Which Android dictation apps support Japanese, Korean, Chinese or Arabic?', a: 'The site of Dictate Keyboard, which also has [Japanese](https://dictatekeyboard.com/ja/) and [Korean](https://dictatekeyboard.com/ko/) pages, lists SenseVoice for Chinese, Japanese and Korean and Dolphin for Arabic among its offline models. [EnviousWispr’s Android page](https://enviouswispr.com/android) lists Japanese, Chinese, Korean and Arabic for its optional second model. Language lists are the makers’ claims, and PromptQuorum did not test accuracy.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official Android page, README, docs or store listing, linked in its pick above and in its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps): the main dictation list for computers and phones; this page is for Android only.',
      '[Best Offline Dictation Apps for iPhone](/power-local-llm/best-offline-dictation-apps-for-iphone): the same job on an iPhone.',
      '[Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac): the same job on a Mac.',
      '[Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows): the same job on a Windows PC.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the list for recordings and video files; this page is for typing by voice.',
      '[Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android): local chat apps for Android phones, a different job from dictation.',
      '[Local AI on Android Guide](/power-local-llm/local-ai-on-android-guide): what local AI can and cannot do on an Android phone.',
      '[Best Local LLM Apps for Android: Quick Answer](/prompt-bites/best-local-llm-apps-android): a short answer to which local chat app to install on Android.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Dictation', 'Voice typing', 'Android', 'Speech recognition'],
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
  slug: 'best-offline-dictation-apps-for-android',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-dictation-apps',
  roundup: { cats: ['dictation'], plat: 'android', exclude: ['voltip', 'voquill', 'notely-voice'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
