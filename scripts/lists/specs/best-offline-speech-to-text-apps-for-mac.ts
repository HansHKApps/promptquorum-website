import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-offline-speech-to-text-apps-for-mac/de'
import { copy as fr } from './best-offline-speech-to-text-apps-for-mac/fr'
import { copy as ja } from './best-offline-speech-to-text-apps-for-mac/ja'
import { copy as zh } from './best-offline-speech-to-text-apps-for-mac/zh'
import { copy as es } from './best-offline-speech-to-text-apps-for-mac/es'
import { copy as pt } from './best-offline-speech-to-text-apps-for-mac/pt'
import { copy as ar } from './best-offline-speech-to-text-apps-for-mac/ar'
import { copy as ko } from './best-offline-speech-to-text-apps-for-mac/ko'

// Sub-list of best-offline-speech-to-text-apps (wave 1). Question answered: "which app should I pick to turn recordings, files and live audio into text on a Mac?"
// Own picks for the Mac (install route, Apple silicon vs Intel, App Store vs download, app-audio capture, developer engines); dictation lives in best-offline-dictation-apps-for-mac.
// Table: every reviewed speech-to-text app whose record lists macOS (long on purpose; see the report for proposed excludes).
export const en: ListCopy = {
  title: 'Best Offline Speech-to-Text Apps for Mac: 13 Picks for Files, Subtitles and Live Captions',
  seoTitle: 'Best Offline Speech-to-Text Apps for Mac: 13 Picks',
  metaDescription: 'Thirteen speech-to-text apps for Mac that transcribe on your own device: Vibe, Aiko, MacParakeet, AudioScript, Whisper.cpp and more. Price, chip, licence.',
  twitterDescription: 'Which speech-to-text app should you pick on a Mac? Thirteen apps for files, subtitles and live captions, by chip and need, with price and licence from the app records.',
  intro: 'Thirteen apps cover most ways to turn a recording into text on a Mac: {app:kea-voice}, {app:local-transcriber}, {app:huiyi}, {app:ostt}, {app:vibe-transcribe}, {app:aiko}, {app:weesper-transcribe}, {app:whisper-mate}, {app:macparakeet}, {app:audioscript}, {app:mlx-audio} and {app:whisper-cpp}. This is the Mac edition of the [offline speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps), with picks chosen for how apps install and run on macOS. Price, platforms, licence and last update come from each app’s directory record, and the long table at the end lists all {N} reviewed apps whose record lists macOS. Also picked: {app:voxstudio}.',
  audience: 'Mac users who want to turn interviews, lectures, calls and videos into text, or to caption the audio their Mac plays, without uploading it to a transcription service',
  readTime: '7 min read',
  primaryTerm: 'offline speech-to-text apps for Mac',
  targetKeywords: ['speech to text mac offline', 'offline transcription app mac', 'transcribe audio on mac', 'mac transcription app', 'whisper app for mac', 'live captions mac app', 'audio to text mac free', 'mac subtitle generator offline'],
  leadAnswerBlock: '**For most Mac users, install Vibe: it is free, MIT-licensed and transcribes audio and video files on your Mac. Pick Aiko for an App Store app with a one-time price, AudioScript for live captions, and mlx-audio or Whisper.cpp for code on Apple silicon.**',
  quickAnswer: {
    question: 'What is the best offline speech-to-text app for Mac?',
    answer: 'It depends on the job and on your chip. Vibe is the free all-round pick for files, and Aiko, Weesper Transcribe and Whisper Mate install from the App Store. MacParakeet, AudioScript and mlx-audio need an Apple silicon Mac, according to their makers.',
    bullets: [
      'Free app for files: Vibe (MIT licence). Free and Apple silicon only: MacParakeet (GPL-3.0 licence).',
      'App Store apps: Aiko (paid, one-time price), Weesper Transcribe and Whisper Mate (free with in-app purchases).',
      'Subtitle files: Whisper Mate (subtitle editor) or Weesper Transcribe, which both list SRT and VTT exports.',
      'Live captions of audio your Mac plays: AudioScript. Developers on Apple silicon: mlx-audio or Whisper.cpp.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Thirteen speech-to-text apps are picked for the Mac by chip and need, with price, platforms and licence read from each app’s directory record.',
    plain: 'Speech-to-text turns spoken audio into written text. “Local” means the app does the work on your own Mac instead of sending the audio to a web service. Some apps also offer optional online engines or translation services, so check the Runs column.',
    items: [
      '{app:vibe-transcribe}: free direct download for files and system audio. {app:macparakeet}: free, Apple silicon only, for files, links and meetings.',
      '{app:aiko}, {app:weesper-transcribe} and {app:whisper-mate}: App Store apps for files, exports and subtitles.',
      '{app:audioscript}: live bilingual captions for system audio, selected apps or the microphone.',
      '{app:mlx-audio} and {app:whisper-cpp}: a Python library and a command-line engine for Apple silicon, both with a local server.',
      'Typing by voice into other Mac apps is a different job with its own list: [offline dictation apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac).',
      'Files and live captions with speaker labels: {app:huiyi}.',
      'Files from the terminal or a script: {app:ostt} (Linux, macOS).',
      'Japanese minutes checked against the audio: {app:kea-voice} (Mac and Windows).',
      'Free, open-source transcripts with a term list: {app:local-transcriber}.',
      '{app:voxstudio}: files and recordings with a choice of four local models; free with limits, Apple silicon only.',
  ],
  },
  which: {
    title: 'Which App for Which Situation on a Mac',
    text: '**Pick by the job first, then by your Mac’s chip.** This is the Mac edition of the [offline speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps); for other devices see the [iPhone list](/power-local-llm/best-offline-speech-to-text-apps-for-iphone) and the [Windows list](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
    items: [
      '**Free app for recordings, downloaded from the maker’s site:** {app:vibe-transcribe}.',
      '**Simplest App Store app, with Shortcuts and a Finder right-click action, for a one-time price:** {app:aiko}.',
      '**Long interviews, many export formats and a folder queue, also on an Intel Mac:** {app:weesper-transcribe}.',
      '**Subtitles you edit before export, or the audio of a call or video app:** {app:whisper-mate}.',
      '**Free app for files, video links and meetings on an Apple silicon Mac:** {app:macparakeet}. **Live captions of what your Mac plays:** {app:audioscript}.',
      '**Scripts and local servers on Apple silicon:** {app:mlx-audio} for Python, {app:whisper-cpp} for the command line and an HTTP server.',
      '**Recordings with speaker names, in a window:** {app:huiyi}.',
      '**Transcribe files from the terminal on Linux or a Mac:** {app:ostt}.',
      '**Meetings that need minutes in Japanese:** {app:kea-voice}, free for personal use up to 45 minutes per meeting.',
      '**Recordings full of names and specialist terms, free:** {app:local-transcriber}.',
      '**A choice of speech models and speaker labels in one window:** {app:voxstudio}.',
  ],
  },
  picks: [
    {
      slug: 'vibe-transcribe',
      role: 'Free Download for Files and System Audio',
      bestFor: 'Free app for recordings',
      why: '**Vibe is a free MIT-licensed app that transcribes audio and video files on your Mac.** Its [README](https://github.com/thewh1teagle/vibe) lists macOS among its platforms, batch transcription of several files, a realtime preview, system-audio and microphone input, speaker diarization, a command-line interface, an HTTP API and exports such as SRT, VTT, TXT and DOCX. The README also describes summaries through the Claude API, so check that setting if the text must stay on your Mac.',
      skip: 'Skip it if you want an App Store install or an app built only for the Mac: the README does not say whether it runs on an Intel Mac, so check the maker’s site first.',
    },
    {
      slug: 'aiko',
      role: 'App Store App With a One-Time Price',
      bestFor: 'Simple file transcription',
      why: '**Aiko runs OpenAI’s Whisper model on your Mac and is sold for a one-time price instead of a subscription.** [The maker’s page](https://sindresorhus.com/aiko) lists 100 languages, Shortcuts support, a right-click action in Finder and exports such as SRT, WebVTT, text with timestamps and JSON. Its FAQ says the large model needs an Apple silicon Mac and that transcription on an Intel Mac is very slow.',
      skip: 'Skip it if you need speaker labels or live transcription: [the maker’s page](https://sindresorhus.com/aiko) says speaker identification is not supported yet and that you record first and transcribe afterwards.',
    },
    {
      slug: 'weesper-transcribe',
      role: 'Mac-Only App With Many Export Formats',
      bestFor: 'Interviews and long files',
      why: '**Weesper Transcribe is a Mac-only app that turns audio and video files into transcripts and subtitles on your Mac.** [The maker’s page](https://www.weesperneonflow.ai/en/transcribe) describes local processing with Metal acceleration on Apple silicon, nine export formats including SRT and VTT, and a universal build that also runs on Intel Macs with AVX2 support. The free version limits file length, and the page lists the folder queue under the Pro version, a one-time purchase through the App Store.',
      skip: 'Skip it if you need speaker labels, live captions or Windows: the maker’s page mentions no speaker labels or live captions and says there is no Windows version.',
    },
    {
      slug: 'whisper-mate',
      role: 'Subtitle Editor With App-Audio Capture',
      bestFor: 'Subtitles and call audio',
      why: '**Whisper Mate transcribes files, microphone input and the audio of another app, and lets you edit the subtitles in the same app.** [Its App Store listing](https://apps.apple.com/us/app/whisper-mate/id6450404233) describes batch transcription of files, an embedded subtitle editor, exports as SRT, VTT, CSV and JSON, a speaker you can set for each subtitle, and app-audio capture from tools such as Zoom or Teams that needs the Screen Recording permission. The [maker’s site](https://whisper.marksdo.com/en) links the Mac App Store and a universal direct download.',
      skip: 'Skip it if all audio must stay on your Mac in every mode: the listing says transcription runs locally but names DeepL and Google Translate for translation, and its release notes mention a Deepgram engine, so check each setting.',
    },
    {
      slug: 'macparakeet',
      role: 'Free Apple Silicon App for Files and Links',
      bestFor: 'Free app for files and meetings',
      why: '**MacParakeet is a free GPL-3.0-licensed Mac app that transcribes files, links and meetings with speech models on your Mac.** [The maker’s site](https://www.macparakeet.com) names Parakeet as the default engine and WhisperKit as an option, lists exports as TXT, Markdown, SRT, VTT, DOCX, PDF and JSON, describes speaker diarization and offers a DMG download or a Homebrew cask. Fetching the audio of a link needs a connection, and the site says the transcription then runs locally.',
      skip: 'Skip it if you use an Intel Mac or want a Mac App Store install: the maker’s site says Intel Macs are not supported and does not list the Mac App Store. The site also describes optional anonymous usage statistics with an opt-out in Settings.',
    },
    {
      slug: 'audioscript',
      role: 'Live Bilingual Captions for Mac Audio',
      bestFor: 'Live captions of calls and videos',
      why: '**AudioScript shows live bilingual subtitles for the audio your Mac plays or hears, using speech-recognition and translation models on the device.** [The maker’s page](https://audioscript.looplooptech.com) lists system audio, selected apps and the microphone as sources, local file transcription, speaker separation in meeting mode and Markdown export, and calls the app free and MIT-licensed. It names Apple silicon as required and offers a DMG or PKG download from GitHub Releases.',
      skip: 'Skip it if you need SRT or VTT subtitle files or an Intel Mac: the page mentions Markdown export only and no Intel build, and some of its models carry their own licences, one of them for non-commercial use only.',
    },
    {
      slug: 'mlx-audio',
      role: 'Python Library and Server for Apple Silicon',
      bestFor: 'Developers on Apple silicon',
      why: '**mlx-audio is a free MIT-licensed Python library that runs speech-to-text and text-to-speech models on Apple silicon through MLX.** Its [README](https://github.com/Blaizzy/mlx-audio) lists Whisper, Parakeet and Qwen3-ASR among the speech-to-text models, a command-line generator, streaming output and an OpenAI-compatible REST server with a transcriptions endpoint. The README describes the project as macOS and Apple silicon only.',
      skip: 'Skip it if you want a window with buttons or you use an Intel Mac, Windows or Linux: it is a Python library that you install with pip.',
    },
    {
      slug: 'whisper-cpp',
      role: 'Command-Line Engine With Metal and Core ML',
      bestFor: 'Developers, local server',
      why: '**Whisper.cpp is a free MIT-licensed local speech-recognition engine whose README calls Apple silicon a first-class citizen.** The [README](https://github.com/ggml-org/whisper.cpp) lists Metal and Core ML support, a command-line tool, a real-time microphone example and an HTTP transcription server that other tools can call. It also says the command-line tool reads 16-bit WAV, so other audio formats need converting first, for example with ffmpeg.',
      skip: 'Skip it if you do not want to use a terminal: Vibe or Aiko give you a window for the same kind of models.',
    },
    {
      slug: 'huiyi',
      role: 'Free File Import, Speaker Labels and Subtitle Export',
      bestFor: 'Files with speaker labels',
      why: '**HuiYi is a free, Apache-2.0 app that, according to its [README](https://github.com/LingyiChen-AI/huiyi), imports audio and video files and transcribes them on the device with SenseVoice or Whisper, and also captions meetings live.** It labels speakers and exports text, Word, Markdown and SRT or VTT subtitle files. The README lists macOS 14.2 or later on Apple silicon and Intel.',
      skip: 'Skip it if you only need a plain transcript with the least setup; Vibe is the more direct choice. The maker says the Mac build is not notarised, and with a Soniox or cloud engine selected the audio is sent to that service.',
    },
    {
      slug: 'ostt',
      role: 'Terminal Tool for Transcribing Files and Scripting',
      bestFor: 'Scripted file transcription',
      why: '**OSTT is a free, MIT-licensed command-line tool that, according to its [README](https://github.com/kristoferlund/ostt), transcribes audio files with local Parakeet, Whisper, Moonshine or Voxtral models.** It reads WAV, MP3, M4A and other formats without ffmpeg, can retry a recording with another model and prints JSON for scripts. On a Mac it uses the GPU through Metal, and release 0.0.40 has files for Apple silicon and Intel.',
      skip: 'Skip it if you want a window with buttons, a phone app or Windows: it is used from the terminal on Linux and macOS. With a cloud model selected, the audio is sent to that provider.',
    },
    {
      slug: 'kea-voice',
      role: 'Japanese Minutes You Can Check Against the Audio',
      bestFor: 'Japanese minutes, Mac and Windows',
      why: '**Kea Voice is a Mac and Windows app that, according to [its product page](https://www.elysai.io/keavoice), records meetings or takes audio and video files and transcribes them on your computer.** No bot joins the call. It writes minutes in Japanese that you can check against the audio, and exports TXT, SRT and PDF.',
      skip: 'Skip it if you need minutes in another language, an Intel Mac or Linux app, or free business use. Personal use is free up to 45 minutes per meeting, companies need a licence after a 30-day trial, and the maker names 16 GB of memory for minutes. It is closed source.',
    },
    {
      slug: 'local-transcriber',
      role: 'Free Open-Source Transcripts With a Glossary for Names',
      bestFor: 'Free, with a name glossary',
      why: '**Local Transcriber is a free, AGPL-3.0 app that, according to [its maker](https://koiyal.com/tools/local-transcriber), transcribes and summarizes recordings on your computer.** It records in the app, uses faster-whisper, takes a glossary of names and terms and adds speaker labels, which the maker marks as experimental.',
      skip: 'Skip it if you want a signed Mac app or an Intel Mac build: the Mac download is unsigned and for Apple silicon. The maker calls the Linux build a test build, and says local-model summaries of very long recordings trim the middle, so read the transcript too.',
    },
    {
      slug: 'voxstudio',
      role: 'Four Local Speech Models in One Mac App',
      bestFor: 'Transcripts with a model choice',
      why: '**VoxStudio is a Mac app that, according to [its maker](https://voxstudio.me/mac), transcribes files and recordings on your Mac with speaker labels.** Its [help page](https://voxstudio.me/help/mac/speech-models) lists four local models, Qwen3-ASR, Parakeet v3, Cohere Transcribe and Whisper v3 turbo, and it exports SRT, VTT, TXT, CSV and XLSX.',
      skip: 'Skip it if you need an Intel Mac, open source or long free transcripts: it is closed source, asks for Apple silicon and stops at 15 minutes per file in the free tier. Lifetime is 49 US dollars once.',
    },
  ],
  table: {
    title: 'Comparison of the 13 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with your chip.** The makers of MacParakeet, AudioScript and mlx-audio say Apple silicon only, Aiko’s page calls Intel Macs very slow and Weesper Transcribe lists Intel support; Apple menu, About This Mac shows which chip you have.',
      '**Decide the job.** Transcribing recordings, captioning audio your Mac plays and calling a local engine from code are different features, and each pick’s line above says which one it offers.',
      '**Check how it installs.** Some picks come from the App Store, some are direct downloads or Homebrew casks, and the developer tools install with pip or a build, which also affects how you update them.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and Hybrid apps can also use online services; try a new app on a short, harmless recording with the network off before you trust it with a sensitive file.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Speech-to-Text Apps for Mac in the Directory',
    text: 'This is a long table: it lists all {N} reviewed apps tagged speech-to-text whose record lists macOS, so use your browser’s find to jump to an app. It also contains dictation, meeting-notes and subtitle apps whose main job is a different one. The directory records, not PromptQuorum tests, give the platform and licence, and the table fills itself, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the speech models an app downloads carry their own licences.',
      'The thirteen picks were chosen for the Mac and follow each maker’s website, README or App Store listing, linked in the pick. PromptQuorum did not run or benchmark these apps on a Mac for this list, so it makes no claim about accuracy or speed.',
      'An app is only listed with its own PromptQuorum review, and only made a pick when its record shows a dated update. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an Apple-silicon-only app on an Intel Mac.** MacParakeet, AudioScript and mlx-audio say Apple silicon only on their maker pages, so check your chip before you download.',
      '**Using a dictation app to transcribe a recording.** Dictation apps type what you say into another app and are built around live speech; for that job use the [Mac dictation list](/power-local-llm/best-offline-dictation-apps-for-mac).',
      '**Skipping the macOS permissions.** Capturing the audio of another app can need a permission such as Screen Recording, as Whisper Mate’s App Store listing describes. AudioScript’s page says per-app capture needs a newer macOS than its base requirement, so read the maker’s page before a call.',
      '**Assuming “local” means nothing leaves the Mac.** Check the Runs column and the engine setting: Whisper Mate’s listing names DeepL and Google Translate for translation, and Vibe’s README describes summaries through the Claude API.',
      '**Overriding a Gatekeeper warning without checking the source.** Some direct downloads are not signed, and AudioScript’s page describes the warning macOS may show; download only from the maker’s own page, GitHub Releases or the App Store, and read the warning first.',
      '**Transcribing other people without telling them.** Rules on recording calls and interviews differ by country, and some require everyone to agree, so get consent where the law requires it. This page is not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline speech-to-text app for Mac?', a: 'For most Mac users, Vibe: it is free, MIT-licensed and transcribes audio and video files on your Mac. Aiko is the App Store pick with a one-time price, and AudioScript covers live captions. The right pick depends on your chip, on whether you need subtitles or captions, and on whether you want code access.' },
      { q: 'Does macOS have built-in speech to text?', a: 'Yes. Apple’s guide says [Live Captions](https://support.apple.com/guide/mac-help/get-captions-of-spoken-and-computer-audio-mchldd11f4fd/mac) is available only on Mac computers with Apple silicon and that audio is processed on device, and the [Voice Memos guide](https://support.apple.com/guide/voice-memos/view-a-transcription-of-a-recording-vm4a03609f0d/mac) describes viewing a transcription of a recording, which is not available in all countries or regions. If you need file queues, subtitle files or a choice of models, compare the picks above.' },
      { q: 'Which of these apps work on an Intel Mac?', a: 'Weesper Transcribe’s page lists a universal app that also runs on Intel Macs with AVX2 support, and Aiko’s page says transcription on an Intel Mac is very slow. MacParakeet’s site says Intel Macs are not supported, AudioScript’s page says there is no Intel build at the moment, and mlx-audio’s README describes Apple silicon only. For Vibe, Whisper Mate and Whisper.cpp, check the maker’s page for your Mac before you install.' },
      { q: 'Which apps can caption the audio my Mac is playing?', a: 'AudioScript shows live bilingual subtitles for system audio, selected apps or the microphone. Whisper Mate captures the audio of another app such as a call or video, Vibe’s README lists system-audio input and a realtime preview, and MacParakeet’s site describes meeting recording of system audio and microphone with a live transcript. Apple’s Live Captions, described above, also transcribes computer audio on Apple silicon Macs.' },
      { q: 'Which apps export subtitle files such as SRT and VTT?', a: 'Aiko, Weesper Transcribe, Whisper Mate, MacParakeet and Vibe name SRT and VTT exports on their makers’ pages, listings or READMEs. AudioScript’s page mentions Markdown export only. For mlx-audio and Whisper.cpp, which are developer tools, read the README before you rely on a subtitle format.' },
      { q: 'Which of these apps are free?', a: 'Vibe, MacParakeet, AudioScript, mlx-audio and Whisper.cpp are listed as free. Aiko is paid with a one-time price. Weesper Transcribe and Whisper Mate are free to install with in-app purchases, so read their App Store listings for the limits. HuiYi and OSTT are also listed as free.' },
      { q: 'Which apps label different speakers?', a: 'Vibe’s README and MacParakeet’s site describe speaker diarization. Whisper Mate’s listing describes setting a speaker for each subtitle, and AudioScript’s page describes speaker separation in meeting mode. Aiko’s maker says speaker identification is not supported yet, and Weesper Transcribe’s page does not mention speaker labels.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or App Store listing, linked in its pick above and in its PromptQuorum review.',
      'Apple Support: [Get captions of spoken and computer audio on Mac](https://support.apple.com/guide/mac-help/get-captions-of-spoken-and-computer-audio-mchldd11f4fd/mac) and [View a Voice Memos transcription on Mac](https://support.apple.com/guide/voice-memos/view-a-transcription-of-a-recording-vm4a03609f0d/mac).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the main list for every device, with the [iPhone list](/power-local-llm/best-offline-speech-to-text-apps-for-iphone) and the [Windows list](/power-local-llm/best-offline-speech-to-text-apps-for-windows).',
      '[Best Offline Dictation Apps](/power-local-llm/best-offline-dictation-apps) and [Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac): typing by voice into other apps.',
      '[Best Local TTS Apps for Mac](/power-local-llm/best-local-tts-mac): the opposite direction, from text to speech.',
      '[Whisper on Apple Silicon](/local-llms/apple-silicon-whisper-metal-benchmark): the Metal and Core ML guide for readers who run Whisper engines themselves.',
      '[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps) and [Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the neighbouring jobs.',
      '[MacWhisper review](/power-local-llm/macwhisper-review): a Mac and iPhone app for local Whisper and Parakeet transcription that appears in the table above.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Speech-to-text', 'Transcription', 'Whisper', 'macOS'],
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
  slug: 'best-offline-speech-to-text-apps-for-mac',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-offline-speech-to-text-apps',
  roundup: { cats: ['speech-to-text'], plat: 'mac', exclude: ['diariz', 'vexa', 'voz', 'ultrajournal', 'exprism', 'perfect-memory', 'baocut', 'audiototext', 'transub', 'openscribe', 'voicebox', 'voicestudio', 'audiosmith', 'izwi', 'univocal'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
