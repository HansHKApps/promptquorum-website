import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-subtitle-dubbing-apps/de'
import { copy as fr } from './best-local-subtitle-dubbing-apps/fr'
import { copy as ja } from './best-local-subtitle-dubbing-apps/ja'
import { copy as zh } from './best-local-subtitle-dubbing-apps/zh'
import { copy as es } from './best-local-subtitle-dubbing-apps/es'
import { copy as pt } from './best-local-subtitle-dubbing-apps/pt'
import { copy as ar } from './best-local-subtitle-dubbing-apps/ar'
import { copy as ko } from './best-local-subtitle-dubbing-apps/ko'

// List #21 (wave 1): subtitles and dubbing. Question answered: "which local app do I pick to create subtitles or dub a video into another language on my own computer?"
// Plain transcripts are best-offline-speech-to-text-apps; text translation is best-offline-translation-apps; this list is about video: subtitle files, burned-in subtitles and dubbed voice tracks.
// openshorts is a frozen title-test app: it appears in the table only, never as a pick.
export const en: ListCopy = {
  title: 'Best Local Subtitle and Dubbing Apps: 8 Picks for Video Translation',
  seoTitle: 'Best Local Subtitle and Dubbing Apps for Your Videos',
  metaDescription: 'Eight apps that create subtitles or dub a video into another language on your computer: pyVideoTrans, OpenSubs and more. Price, platforms, licence.',
  twitterDescription: 'Which app creates subtitles or dubs a video into another language? Eight picks that run on your own computer, with price, platforms and licence from the app records.',
  intro: 'Eight apps cover the main ways to subtitle or dub a video on your own computer: {app:pyvideotrans}, {app:smartsub}, {app:videolingo}, {app:subtitle-edit}, {app:autosubs}, {app:opensubs}, {app:lingarr} and {app:voicestudio}. This list tells you which one to pick for a subtitle file, a translated video with a new voice, or a folder of subtitle files you want translated; for plain transcripts see the [speech-to-text list](/power-local-llm/best-offline-speech-to-text-apps), and for translating text the [translation list](/power-local-llm/best-offline-translation-apps). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged subtitles and dubbing.',
  audience: 'People who want to subtitle a video or dub it into another language on their own computer instead of using an online video service',
  readTime: '8 min read',
  primaryTerm: 'local subtitle and dubbing apps',
  targetKeywords: ['offline subtitle generator', 'ai video dubbing offline', 'translate video subtitles', 'auto subtitle generator free', 'open source subtitle generator', 'video translation app', 'whisper subtitle app', 'local video dubbing'],
  leadAnswerBlock: '**To subtitle or dub a video into another language on your own computer, start with pyVideoTrans: it is free and runs on Windows, macOS and Linux. For subtitles only, pick OpenSubs (also on iPhone) or AutoSubs inside your video editor, then correct the result in Subtitle Edit.**',
  quickAnswer: {
    question: 'What is the best app to subtitle or dub a video on my own computer?',
    answer: 'It depends on the job. pyVideoTrans, SmartSub and VideoLingo chain recognition, translation and dubbing; OpenSubs and AutoSubs make subtitles only. Subtitle Edit edits subtitle files, Lingarr translates subtitle files you already have, and VoiceStudio is a voice studio that also dubs video.',
    bullets: [
      'Translate and dub a whole video: pyVideoTrans, SmartSub or VideoLingo (all free).',
      'Subtitles only: OpenSubs (browser, desktop, iPhone) or AutoSubs (DaVinci Resolve, Premiere Pro, After Effects).',
      'Edit or convert a subtitle file: Subtitle Edit (free, MIT licence).',
      'Translate subtitle files on a server you run: Lingarr (Docker).',
      'Dub with a cloned or designed voice: VoiceStudio (freemium).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight apps for subtitles and dubbing are picked by job and platform, with price, platforms and licence read from each app’s directory record.',
    plain: 'Subtitles are timed text shown on a video; dubbing replaces the spoken audio with a new voice, often in another language. “Local” means the app does the work on your own computer instead of at a web service. Most apps here chain several steps, and some steps can go online, so check the Runs column.',
    items: [
      'Translate and dub a video: {app:pyvideotrans}, {app:smartsub} or {app:videolingo}.',
      'Subtitles only: {app:opensubs} (also on iPhone) or {app:autosubs} (inside video editors).',
      'Edit a subtitle file: {app:subtitle-edit}. Translate subtitle files you already have: {app:lingarr}.',
      'Dub with a cloned or designed voice: {app:voicestudio}.',
      'Plain transcripts and text translation are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by the result you need first, then by your platform.** Each line names the app to try first.',
    items: [
      '**Translate a video and give it a new voice track:** {app:pyvideotrans} for a pipeline with many engine choices, {app:smartsub} for one desktop app with an MIT licence.',
      '**Bilingual subtitles for a video, with optional dubbing:** {app:videolingo}.',
      '**Subtitles from a recording, in a browser, on a desktop or on an iPhone:** {app:opensubs}.',
      '**Subtitles inside DaVinci Resolve, Premiere Pro or After Effects:** {app:autosubs}.',
      '**Edit, time or convert a subtitle file:** {app:subtitle-edit}.',
      '**Automatically translate subtitle files you already have, on a server you run:** {app:lingarr}.',
      '**Dub with a cloned or designed voice:** {app:voicestudio}. **Live bilingual subtitles for whatever your computer plays:** {app:tomoru} or {app:audioscript}; they are in the table, not among the eight picks.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac), [Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows) and [open-source apps](/power-local-llm/best-local-subtitle-dubbing-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'pyvideotrans',
      role: 'Free Pipeline From Speech to Dubbed Video',
      bestFor: 'Translating and dubbing a video',
      why: '**pyVideoTrans converts a video into another language: speech recognition, subtitle translation, dubbing and syncing audio with video.** Its [README](https://github.com/jianchang512/pyvideotrans) names Windows, macOS and Linux and lists local engines for recognition (such as Faster-Whisper), translation (such as Ollama) and voice synthesis next to online services, and it describes voice cloning with several speech models. The GPL v3 licence covers the project code; the README says it does not cover local models, third-party APIs or their outputs.',
      skip: 'Skip it if you want one fixed local setup: it supports local models and online APIs, so you choose each engine yourself. Skip it too if you only need a subtitle file; OpenSubs and AutoSubs cover that.',
    },
    {
      slug: 'smartsub',
      role: 'MIT-Licensed Desktop App With Dubbing',
      bestFor: 'Subtitles, translation and dubbing in one app',
      why: '**SmartSub is a desktop app that generates subtitles from video or audio, translates them and synthesizes a dubbed voice.** Its [README](https://github.com/buxuku/SmartSub) names Windows, macOS and Linux and an MIT licence, lists whisper.cpp and faster-whisper for transcription, Ollama for translation and Kokoro among the local voice options, and describes burning subtitles into the video or adding them as selectable tracks.',
      skip: 'Skip it if you want every step to stay on your computer without checking settings: the README also lists cloud transcription, translation and voice services, so check which one each step uses.',
    },
    {
      slug: 'videolingo',
      role: 'Bilingual Subtitles With Optional Dubbing',
      bestFor: 'Bilingual subtitles for a video',
      why: '**VideoLingo combines speech recognition, subtitle translation and optional dubbing in a web interface that you start on your own computer.** Its [README](https://github.com/Huanshere/VideoLingo) names Windows, macOS and Linux and an Apache 2.0 licence, and says recognition runs locally by default with Qwen3-ASR. Dubbing offers voice options that include Edge TTS, GPT-SoVITS and F5-TTS.',
      skip: 'Skip it if you want the translation step to stay on your computer without extra setup: the README says translation needs an OpenAI-compatible LLM provider that you configure with an API URL and key.',
    },
    {
      slug: 'subtitle-edit',
      role: 'Subtitle Editor for Windows, macOS and Linux',
      bestFor: 'Editing and converting subtitle files',
      why: '**Subtitle Edit is a free, open-source subtitle editor for Windows, macOS and Linux.** Its [README](https://github.com/SubtitleEdit/subtitleedit) calls it an offline editor with editing, converting and video playback. The [speech-to-text documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/speech-to-text.md) lists local Whisper engines that download on first use next to online services, and the [auto-translate documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/auto-translate.md) lists local options such as Ollama, LM Studio and llama.cpp next to online translators.',
      skip: 'Skip it if you want a finished dubbed video from one button: it is built around subtitle files, and the README mentions text to speech only as an optional online service.',
    },
    {
      slug: 'autosubs',
      role: 'Subtitles Inside Your Video Editor',
      bestFor: 'DaVinci Resolve, Premiere Pro, After Effects',
      why: '**AutoSubs generates timestamped subtitles from audio or video and sends them into DaVinci Resolve, Adobe Premiere Pro or After Effects.** Its [README](https://github.com/tmoroney/auto-subs) also describes a standalone app and a command-line version for Windows, macOS and Linux, lists Whisper and other speech models that download on demand, and describes speaker labels. The code is MIT-licensed; the README notes that some optional model weights are licensed for noncommercial use only.',
      skip: 'Skip it if you need a new voice track: the README describes subtitles, speaker labels and editor integration, and does not mention dubbing.',
    },
    {
      slug: 'opensubs',
      role: 'Browser, Desktop and iPhone Subtitle Generator',
      bestFor: 'Subtitles in a browser or on an iPhone',
      why: '**OpenSubs transcribes a video into subtitles, translates them and can burn them into the picture, in a browser, on a desktop or on an iPhone and iPad.** [The maker’s site](https://opensubs.app) says Whisper runs in your browser and lists export as SRT, VTT, ASS or TXT, or an MP4 with the subtitles burned in (which needs a free sign-in). It names an AGPL-3.0-or-later licence and says translation uses Chrome’s built-in translator or a paid cloud option.',
      skip: 'Skip it if you need a dubbed voice track, since it makes subtitles, or if your iPhone is on iOS 17: the maker’s site says Safari on iOS 17 cannot run the recognizer.',
    },
    {
      slug: 'lingarr',
      role: 'Self-Hosted Subtitle Translation',
      bestFor: 'Translating subtitle files on a server',
      why: '**Lingarr automatically translates subtitle files into a target language you choose, as a Docker app you host yourself.** Its [README](https://github.com/lingarr-translate/lingarr) names LibreTranslate, Ollama or another OpenAI-compatible model, DeepL and several AI and web translation services as providers. It publishes Docker images for amd64 and arm64, which covers Raspberry Pi and Apple Silicon, and shows an AGPL-3.0 licence badge.',
      skip: 'Skip it if you have no subtitle files yet or no server to run Docker on: it translates subtitle files you already have, so create them first with OpenSubs, AutoSubs or Subtitle Edit.',
    },
    {
      slug: 'voicestudio',
      role: 'Voice Studio That Also Dubs Video',
      bestFor: 'Dubbing with cloned or designed voices',
      why: '**VoiceStudio is a voice studio that clones or designs voices and dubs video.** [The maker’s site](https://voicestudio.sh) says dubbing transcribes, translates and re-voices a video with each speaker kept separate, lists desktop apps for macOS, Windows and Linux, and says the free desktop app is open source under AGPL-3.0 and works without an account. A separate paid Pro build carries a commercial licence.',
      skip: 'Skip it if you only need subtitle files; the subtitle apps above are built for that. Skip it too if you cannot get consent for the voice you would clone.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the result you need.** A subtitle file, subtitles burned into the picture, a translated subtitle file and a new voice track are different outputs; each pick’s line above says which one it makes.',
      '**Check each step, not only the app.** Subtitling and dubbing chain recognition, translation and voice synthesis in that order, and each step can run on your computer or at an online service; the Runs column shows Local or Hybrid.',
      '**Match the platform to where the video lives.** Most picks are desktop apps; OpenSubs also has an iPhone app, AutoSubs plugs into video editors and Lingarr runs in Docker on a server.',
      '**Check the language pair on the maker’s page.** A language list says which languages an app supports, not how well it transcribes or translates each of them.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Subtitle and Dubbing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged subtitles and dubbing. It also contains live-subtitle apps, short-video makers and voice studios whose main job is a different one. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, dubbing quality or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. Apps whose main job is different, such as live subtitles or short-video clips, stay in the table but are not picks.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating subtitles and dubbing as one job.** A subtitle file is timed text, while dubbing adds a synthetic voice and a new audio track, so the apps that do both chain several steps, each with its own engine.',
      '**Assuming a local app keeps every step local.** [VideoLingo’s README](https://github.com/Huanshere/VideoLingo) says translation needs an LLM provider you configure, and [Subtitle Edit’s documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/auto-translate.md) lists online translators next to local ones. Check the Runs column and each step’s engine setting.',
      '**Publishing machine output unchecked.** Speech recognition and translation both make mistakes, so read the subtitles against the audio, for example in {app:subtitle-edit}, before you publish.',
      '**Mixing up burned-in and separate subtitles.** Subtitles burned into the picture cannot be switched off or fixed later, while a separate SRT or VTT file or a selectable track can. {app:smartsub} and {app:opensubs} describe both options.',
      '**Dubbing with voices or footage you have no right to use.** Dubbing uses synthetic voices and other people’s recordings, so consent, copyright and local law decide what you may make and publish. This page is general information, not legal advice.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best app to subtitle a video on my own computer?', a: 'For a subtitle file, OpenSubs (free, in a browser, on a desktop or on an iPhone) or AutoSubs (free, inside DaVinci Resolve, Premiere Pro and After Effects). Subtitle Edit is the tool for correcting the file afterwards. The right pick depends on your platform and on whether you work in a video editor.' },
      { q: 'Can a local app dub a video into another language?', a: 'Several describe it: the makers of pyVideoTrans, SmartSub and VideoLingo describe recognition, translation and voice synthesis in one pipeline, and VoiceStudio’s maker says it transcribes, translates and re-voices video. The voice step can use local models or online services depending on the app and your settings, and PromptQuorum did not test how any dubbed voice sounds.' },
      { q: 'Which of these apps are free?', a: 'pyVideoTrans, SmartSub, VideoLingo, Subtitle Edit, AutoSubs, OpenSubs and Lingarr are listed as free. VoiceStudio is freemium: its desktop app is open source and a separate paid Pro build adds a commercial licence. Online engines you connect, such as a translation or voice service, can have their own prices.' },
      { q: 'Which apps work on an iPhone?', a: 'OpenSubs is the iPhone pick: the maker’s site lists an App Store app for iPhone and iPad next to its web app and desktop apps. The other picks are desktop apps, editor plugins or a Docker app. The table at the end lists every tagged app that shows iOS under Platforms.' },
      { q: 'What is the difference between subtitles and closed captions?', a: 'Subtitles show the dialogue as text, often translated, for viewers who can hear the audio. Closed captions are made for viewers who cannot hear it and usually add speaker names and sound descriptions. The makers’ pages describe transcribing speech, not sound descriptions, so add those by hand in an editor if you need captions.' },
      { q: 'Which subtitle formats and burn-in options do the apps offer?', a: 'OpenSubs’ site lists SRT, VTT, ASS and TXT export and an MP4 with the subtitles burned in. SmartSub’s README describes burning subtitles into the video or adding them as selectable tracks. For other formats, check the maker’s page, and open the file in Subtitle Edit to edit or convert it.' },
      { q: 'Do I need permission to dub or subtitle someone else’s video?', a: 'It depends on whose video and voice it is and which country’s law applies. Dubbing uses synthetic voices and other people’s recordings, so get consent from the people whose voices you copy and check copyright and local rules before you publish. This is general information, not legal advice.' },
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
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image, video and vision tools side by side.',
      '[Local AI Subtitle and Dubbing Apps Compared: Kinds, Platforms and Licences](/power-local-llm/local-ai-subtitles-dubbing-compared): the guide that sorts local AI subtitle and dubbing apps into kinds and compares where recognition, translation and voices run, what comes out, and the platforms, price and licence.',
      '[Local AI Video Editing Apps Compared](/power-local-llm/local-ai-video-editing-compared): the comparison for apps that cut, caption and edit video on a timeline.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the list for plain transcripts of audio and video, without translation or dubbing.',
      '[Best Offline Translation Apps](/power-local-llm/best-offline-translation-apps): the list for translating text, documents and speech.',
      '[Best Local Subtitle and Dubbing Apps for Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local Subtitle and Dubbing Apps for Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps-open-source): a separate list for open-source apps with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Subtitles', 'Dubbing', 'Video translation'],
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
  slug: 'best-local-subtitle-dubbing-apps',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['subtitles-dubbing'] },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
