import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-subtitle-dubbing-apps-for-mac/de'
import { copy as fr } from './best-local-subtitle-dubbing-apps-for-mac/fr'
import { copy as ja } from './best-local-subtitle-dubbing-apps-for-mac/ja'
import { copy as zh } from './best-local-subtitle-dubbing-apps-for-mac/zh'
import { copy as es } from './best-local-subtitle-dubbing-apps-for-mac/es'
import { copy as pt } from './best-local-subtitle-dubbing-apps-for-mac/pt'
import { copy as ar } from './best-local-subtitle-dubbing-apps-for-mac/ar'
import { copy as ko } from './best-local-subtitle-dubbing-apps-for-mac/ko'

// Sub-list of best-local-subtitle-dubbing-apps (wave 2): "which subtitle or dubbing app should I pick on a Mac?"
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route (DMG, pkg, Homebrew, Mac App Store, browser) and the output (subtitle file, burned-in captions, dubbed voice).
// Each pick was read on the maker's own page, README or store listing on 2026-12-26. Whisper Mate and Buzz are tagged speech-to-text only in the directory but make subtitles, so they are added to the table with roundup.include.
// Live-subtitle apps, short-video clip makers, video editors and a Windows-only subtitle workbench are left out of the table with roundup.exclude. No frozen title-test app is a pick.
export const en: ListCopy = {
  title: 'Best Local Subtitle and Dubbing Apps for Mac: 8 Picks for Apple Silicon and Intel',
  seoTitle: 'Best Subtitle and Dubbing Apps for Mac: 8 Picks to Try',
  metaDescription: 'Eight Mac apps that subtitle or dub a video: Captionshaper, Sablate, Whisper Mate, SmartSub and more. Chip, macOS, price and licence for each app.',
  twitterDescription: 'Which app should you pick to subtitle or dub a video on a Mac? Eight apps by chip, macOS version and price, with facts from the app records and the makers’ own pages.',
  intro: 'Eight apps cover the main ways to subtitle or dub a video on a Mac: {app:captionshaper}, {app:whisper-mate}, {app:sablate}, {app:subtitle-edit}, {app:smartsub}, {app:audiosmith}, {app:autosubs} and {app:opensubs}. On a Mac the chip, the macOS version and the install route decide a lot, so each pick below names them; for other computers see the [subtitle and dubbing list for every device](/power-local-llm/best-local-subtitle-dubbing-apps), and for plain transcripts the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps that fit.',
  audience: 'Mac users who want to subtitle a video or dub it into another language and prefer an app that runs on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'subtitle and dubbing apps for Mac',
  targetKeywords: ['subtitle generator mac', 'auto subtitle app mac offline', 'whisper subtitles mac', 'free subtitle app mac', 'burn in subtitles mac', 'ai video dubbing mac', 'translate video subtitles mac', 'dub a video on mac'],
  leadAnswerBlock: '**On a Mac, start with Captionshaper for free subtitles on an Apple silicon Mac, or Sablate if yours has an Intel chip. To dub a video, pick SmartSub, or AudioSmith on Apple silicon with macOS 15.** Other computers: see the [subtitle and dubbing list](/power-local-llm/best-local-subtitle-dubbing-apps).',
  quickAnswer: {
    question: 'What is the best subtitle app for Mac?',
    answer: 'It depends on your Mac’s chip, your macOS version and the result you need. Captionshaper is a free subtitle app for Apple silicon, Sablate also lists Intel Macs, Whisper Mate installs from the Mac App Store, SmartSub and AudioSmith dub videos, and Subtitle Edit corrects the result.',
    bullets: [
      'Free subtitles with captions burned in, on Apple silicon: Captionshaper. An Intel Mac, or styled burned-in captions (a small mark on the free export): Sablate.',
      'Mac App Store install, bilingual SRT files and burned-in subtitles: Whisper Mate.',
      'Translate and dub a video: SmartSub (Homebrew, Apple silicon or Intel) or AudioSmith (Apple silicon, macOS 15 or later).',
      'Correct or convert a subtitle file: Subtitle Edit. Subtitles inside DaVinci Resolve or Premiere Pro: AutoSubs.',
      'Nothing to install: OpenSubs in a browser tab (its Mac desktop app is an optional install).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Mac apps for subtitles and dubbing are picked by chip, macOS version, install route and result, with price, platforms and licence read from each app’s directory record.',
    plain: 'Subtitles are timed text shown on a video; dubbing replaces the spoken audio with a new voice, often in another language. “Local” means the app does the work on your own Mac instead of at a web service. Some apps use online engines for translation or voices, so check the Runs column.',
    items: [
      'Free subtitles on Apple silicon: {app:captionshaper}. An Intel Mac, or styled burned-in captions (a small mark on the free export): {app:sablate}.',
      'Mac App Store install: {app:whisper-mate}. A subtitle editor for correcting files: {app:subtitle-edit}.',
      'Translate and dub a video: {app:smartsub} (Homebrew) or {app:audiosmith} (Apple silicon, macOS 15 or later).',
      'Inside a video editor: {app:autosubs}. Nothing to install: {app:opensubs}.',
      'Plain transcripts and text translation are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Pick by Chip and macOS Version First, Then by the Result You Need',
    text: '**Check your Mac’s chip and macOS version first, then choose by the result you need: a subtitle file, burned-in captions or a dubbed voice.** This page covers the Mac only; the [subtitle and dubbing list for every device](/power-local-llm/best-local-subtitle-dubbing-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**Free subtitles on an Apple silicon Mac:** {app:captionshaper}. **An Intel Mac:** {app:sablate}, {app:smartsub} or {app:autosubs}, whose makers list Intel support.',
      '**The Mac App Store, bilingual SRT files and burned-in subtitles:** {app:whisper-mate}.',
      '**Translate a video and give it a new voice:** {app:smartsub}, installed with Homebrew, or {app:audiosmith} on Apple silicon. {app:pyvideotrans} also dubs, but its README describes only a source install on a Mac, with Python and Homebrew.',
      '**Correct or convert a subtitle file, or work inside DaVinci Resolve or Premiere Pro:** {app:subtitle-edit} or {app:autosubs}. {app:tero-subtitler} is another subtitle editor with a macOS build.',
      '**Nothing to install:** {app:opensubs} in a browser tab. **Transcripts and SRT files from a converter app:** {app:mediachef}, for Apple silicon.',
      '**Dubbing into your own cloned voice:** {app:mimvox}, for Apple silicon; its README makes personal and other non-commercial use free and asks for a commercial licence for paid work.',
      '**Another computer, a licence question or a different job:** the [Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows) and [open-source](/power-local-llm/best-local-subtitle-dubbing-apps-open-source) lists, the [speech-to-text list for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) and the [translation list for Mac](/power-local-llm/best-offline-translation-apps-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'captionshaper',
      role: 'Free Subtitle App for Apple Silicon Macs',
      bestFor: 'Free subtitles, Apple silicon',
      why: '**Captionshaper is a free subtitle app: you add a video, edit the words it finds, pick a caption style and export.** [The maker’s site](https://hollowbit.dev/captionshaper) says the Mac version needs macOS 12 or later on Apple silicon, installs from a DMG, exports SRT, VTT, ASS or plain text or an MP4 with the captions burned in, and works without the internet after a one-time speech-model download. The site names the GPL-3.0 licence.',
      skip: 'Skip it if you have an Intel Mac, because the site says the Mac version needs Apple silicon, or if you want a dubbed voice track, since the pages describe captions only. The [README](https://github.com/hollowbit-dev/captionshaper) says the app is not signed yet, so macOS asks you to right-click it and choose Open the first time.',
    },
    {
      slug: 'whisper-mate',
      role: 'Mac App Store Subtitle App With Burn-In',
      bestFor: 'Mac App Store, bilingual SRT',
      why: '**Whisper Mate is a Mac-only app that transcribes files and app audio and exports subtitles.** [The maker’s site](https://whisper.marksdo.com/en) lists SRT files for the source, the translation or both languages, burned-in subtitles with a preview, a voice track for each subtitle line, macOS 13.3 or later, and installation from the Mac App Store or a direct download. The [App Store listing](https://apps.apple.com/us/app/whisper-mate/id6450404233) shows a free download with an in-app lifetime plan.',
      skip: 'Skip it if you want open-source code or need every step to stay on your Mac: the listing says transcription is processed on the local machine, but it also names Deepgram as an engine and DeepL and Google Translate for subtitle translation. The maker’s site does not say whether it supports Intel Macs.',
    },
    {
      slug: 'sablate',
      role: 'Subtitle App for Apple Silicon and Intel Macs',
      bestFor: 'Intel Macs, styled burned-in captions',
      why: '**Sablate is a desktop app that transcribes a video, translates it and burns styled captions into it.** [The maker’s site](https://sablate.com) lists macOS 12 or later on Apple silicon or Intel, Whisper transcription on your computer, and offline translation with Argos. It lists SRT, VTT and TXT export and a burned-in MP4 in the free tier, where the MP4 carries a small corner mark, and in the paid Pro tier ASS export, an MKV file with one subtitle track per language and cloud transcription and translation on your own API key (the site names DeepL, OpenAI and Claude).',
      skip: 'Skip it if you want unlimited free use or a dubbed voice: the site describes a free tier limited to videos up to 10 minutes and 3 transcription jobs a month, with a small mark on burned-in video, and lists dubbing, text to speech and voice cloning among the things Sablate does not do.',
    },
    {
      slug: 'subtitle-edit',
      role: 'Subtitle Editor With a Signed Mac App',
      bestFor: 'Correcting and converting subtitle files',
      why: '**Subtitle Edit is a free, open-source subtitle editor with a Mac app for correcting, timing and converting subtitle files.** Its [README](https://github.com/SubtitleEdit/subtitleedit) lists macOS 13 or later on Apple silicon and macOS 12 or later on Intel, says the self-contained DMG has been signed and notarized by Apple since version 5.2.0, and its repository licence file is the MIT License. The [speech-to-text documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/speech-to-text.md) lists Whisper engines that run on your computer, with models downloaded on first use, next to online services.',
      skip: 'Skip it if you want a one-click dubbing workflow: it is built around subtitle files, and its [text-to-speech documentation](https://github.com/SubtitleEdit/subtitleedit/blob/main/docs/features/text-to-speech.md) describes dubbing as a separate Text to speech step on the finished subtitles. The speech-to-text documentation also lists online services next to the local engines, so check which engine you select.',
    },
    {
      slug: 'smartsub',
      role: 'Homebrew App for Translating and Dubbing',
      bestFor: 'Subtitles, translation and dubbing in one app',
      why: '**SmartSub is an open-source desktop app that generates, translates, dubs and burns subtitles for a video.** Its [README](https://github.com/buxuku/SmartSub) recommends a Homebrew cask on macOS, says Apple silicon builds use Core ML and Metal while Intel Macs run on the CPU only, names an MIT licence, and lists local engines such as whisper.cpp and faster-whisper for transcription and local voices such as Kokoro.',
      skip: 'Skip it if you want every step to stay on your Mac without checking settings: the README also lists cloud transcription providers and paid translation and voice services as options, and says audio goes to the endpoint you configure. Its README lists the local voices (Kokoro, VITS, ZipVoice) for Chinese and English only, so dubbing into other languages needs an online voice service. The README gives no minimum macOS version, its FAQ says that if macOS reports the app as damaged you remove the quarantine flag with a Terminal command, and its [code-signing policy](https://smartsub.linxiaodong.com/code-signing-policy) covers only the Windows installer.',
    },
    {
      slug: 'audiosmith',
      role: 'Mac-Only Studio for Dubbing With Cloned Voices',
      bestFor: 'Dubbing on Apple silicon',
      why: '**AudioSmith is a free, open-source Mac voice studio that dubs a video: it separates voices from background sound, transcribes, translates and speaks each line.** Its [README](https://github.com/hehehai/AudioSmith) names macOS 15 or later on Apple silicon, MLX speech models, an AGPL-3.0 licence, an MP4 export with one audio track per language plus soft subtitles, and a DMG on GitHub Releases that needs no account.',
      skip: 'Skip it if you have an Intel Mac, an older macOS or only need a subtitle file. The README lists dubbing in its Quality model pack, sized at 24 GB of memory with a download of 13.4 to 14.9 GB (the site recommends 16 GB for cloning and dubbing). It says a recorded consent statement marks a cloned voice as your own, that model weights keep their own licences (one is non-commercial) and that some downloads need a connection, so read the licence of the voice model you select.',
    },
    {
      slug: 'autosubs',
      role: 'Subtitles Inside DaVinci Resolve and Premiere Pro',
      bestFor: 'Resolve and Premiere Pro on a Mac',
      why: '**AutoSubs generates timestamped subtitles and sends them into DaVinci Resolve, Premiere Pro or After Effects, or runs as a standalone app.** Its [README](https://github.com/tmoroney/auto-subs) lists separate Apple silicon and Intel .pkg installers and a Homebrew cask, says models download on demand in an in-app manager, and calls the code MIT-licensed. The app’s build settings give macOS 13.3 as the minimum version.',
      skip: 'Skip it if you use the Mac App Store version of DaVinci Resolve, because the README says that version is not supported, or if you need a dubbed track: the README describes subtitles and does not mention dubbing. Transcription runs on your computer, but the app’s own README lists the Google Translate API for translation, which sends text online, even though the main README says everything runs offline. The main README also notes that the optional MMS forced-alignment weights are licensed for noncommercial use only.',
    },
    {
      slug: 'opensubs',
      role: 'Subtitles in a Browser Tab or a Mac Desktop App',
      bestFor: 'Nothing to install, free burn-in',
      why: '**OpenSubs makes subtitles in a browser tab or in a desktop app.** [The maker’s site](https://opensubs.app) says Whisper runs in the tab in Chrome, Edge, Safari or Firefox, lists a macOS desktop app whose installer includes ffmpeg, SRT, VTT, ASS and TXT export, an MP4 with the subtitles burned in (a free sign-in is needed for burn-in) and an AGPL-3.0-or-later licence.',
      skip: 'Skip it if you want a dubbed track or free translation in every browser: the site says Chrome’s built-in translator needs desktop Chrome 138 or later and the cloud option is paid. The [install guide](https://github.com/open-subs/opensubs/blob/main/docs/install.md) lists only an Apple-silicon (aarch64) macOS build and says the desktop builds are unsigned, so macOS asks you to confirm opening it once; on an Intel Mac use the browser tab.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Install Route and the Result You Need',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: Captionshaper and AudioSmith need Apple silicon, AudioSmith needs macOS 15 or later, and Subtitle Edit lists macOS 13 on Apple silicon and macOS 12 on Intel.',
      '**Choose an install route you are comfortable with.** The picks use a DMG, a .pkg installer, a Homebrew cask, the Mac App Store or a browser tab, and some builds are not signed, so macOS asks you to confirm the first launch.',
      '**Decide on the output first.** A subtitle file (SRT, VTT, ASS), captions burned into a new MP4 and a dubbed audio track are different results; check which one the app makes and which formats your video editor imports.',
      '**Check where each step runs.** Subtitling and dubbing chain recognition, translation and voice synthesis, and each step can run on your Mac or at an online service; the Runs column shows Local or Hybrid.',
      '**Compare the price model.** The Price column shows free, freemium or paid; Sablate and Whisper Mate are freemium, with limits or a lifetime plan inside the app, and online engines you connect can have their own prices.',
      '**Read the update date with care.** An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Subtitle and Dubbing Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged subtitles and dubbing and whose record lists Mac under platforms, plus Whisper Mate and Buzz, which are filed under speech to text but make subtitles (Buzz’s README says current versions need Apple silicon). It leaves out apps whose main job is different, such as live subtitles, short-video clip makers and video editors, a Docker server that only translates existing subtitle files, and an app whose Mac build does not make subtitles. OpenCreator, one of the rows, uses an online model service you connect or its own paid credits for its translation and dubbing steps, so check what is sent to that service; its README says projects and media outputs stay local by default. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the chip and macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about accuracy, dubbing quality or speed.',
      'An app is only listed with its own PromptQuorum review, and the speech and subtitle features built into macOS are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing an Apple silicon app on an Intel Mac.** [Captionshaper’s site](https://hollowbit.dev/captionshaper) and [AudioSmith’s README](https://github.com/hehehai/AudioSmith) name Apple silicon, so check your chip under About This Mac before you download.',
      '**Mixing up burned-in and separate subtitles.** Captions burned into the picture cannot be switched off or fixed later, while a separate SRT or VTT file can be edited in {app:subtitle-edit}; {app:opensubs} and {app:sablate} describe both options.',
      '**Assuming a local app keeps every step local.** [Whisper Mate’s App Store listing](https://apps.apple.com/us/app/whisper-mate/id6450404233) names online services for translation and one transcription engine, and [SmartSub’s README](https://github.com/buxuku/SmartSub) lists cloud providers as options. Check the Runs column and each step’s engine setting.',
      '**Opening an unsigned app without reading the prompt.** [Captionshaper’s README](https://github.com/hollowbit-dev/captionshaper) says its app is not signed yet, and [SmartSub’s README](https://github.com/buxuku/SmartSub) gives a Terminal command that removes the quarantine flag if macOS says the app is damaged, so install only from the maker’s own page or a Homebrew entry you trust, and read what macOS asks before you confirm.',
      '**Publishing machine output unchecked.** Speech recognition and translation both make mistakes, so read the subtitles against the audio, for example in {app:subtitle-edit}, before you publish.',
      '**Dubbing with a voice you have no right to use.** {app:audiosmith} and {app:mimvox} can clone voices, and the makers’ pages ask for consent: AudioSmith’s README mentions a recorded consent statement, and Mimvox’s README says to clone only your own voice or one whose owner has agreed. Copyright and local law also decide what you may publish; this page is general information, not legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best subtitle app for Mac?', a: 'It depends on your Mac and the result you need. Captionshaper is a free subtitle app for Apple silicon, Sablate also lists Intel Macs, Whisper Mate installs from the Mac App Store, and SmartSub and AudioSmith add dubbing. The picks above give the reason for each.' },
      { q: 'Which of these subtitle apps work on an Intel Mac?', a: 'According to the makers, Sablate lists Apple silicon or Intel, Subtitle Edit lists macOS 12 on Intel, AutoSubs offers an Intel installer, and SmartSub runs on the CPU only on Intel. Captionshaper and AudioSmith need Apple silicon, and the Whisper Mate pages do not say which chips it supports, so check before you install.' },
      { q: 'Can a Mac app dub a video into another language?', a: 'Several describe it. SmartSub’s README lists text-to-speech dubbing with voice cloning, with local voices for Chinese and English only, AudioSmith’s README says it separates voices from background sound, transcribes, translates and speaks each line in a cloned voice, and Whisper Mate’s site lists a voice track for each subtitle line. PromptQuorum did not test how any dubbed voice sounds.' },
      { q: 'Which of these Mac apps are free?', a: 'Captionshaper, Subtitle Edit, SmartSub, AutoSubs, OpenSubs and AudioSmith are listed as free. Sablate and Whisper Mate are freemium: Sablate’s site describes a free tier with limits and a Pro tier, and Whisper Mate’s App Store listing shows a free download with an in-app lifetime plan. Online engines you connect can have their own prices.' },
      { q: 'Why does macOS warn me when I open some of these apps?', a: 'Some builds are not signed. The [Captionshaper README](https://github.com/hollowbit-dev/captionshaper) says its app is not signed yet, so you right-click it and choose Open the first time, and [MediaChef’s site](https://mediachef.app) says its builds are not yet signed by Apple or Microsoft. Subtitle Edit’s README says its Mac app has been signed and notarized by Apple since version 5.2.0. SmartSub’s README FAQ tells you to remove the quarantine flag in Terminal if macOS says the app is damaged, and its code-signing policy covers only the Windows installer.' },
      { q: 'Are these subtitle apps in the Mac App Store?', a: 'The maker pages read for this list show a Mac App Store listing only for Whisper Mate. The others describe a DMG, a .pkg installer, a Homebrew cask or a browser app. Store listings change, so open the maker’s page linked in each pick for the current way to install.' },
      { q: 'Do I need permission to dub or subtitle someone else’s video?', a: 'It depends on whose video and voice it is and which country’s law applies. Dubbing uses synthetic voices and other people’s recordings, so get consent from the people whose voices you copy and check copyright and local rules before you publish. This is general information, not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Image, Video & Vision Tools Compared](/power-local-llm/local-llm-images-video-compared): the guide that compares image, video and vision tools side by side.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the parent list with picks for every device.',
      '[Best Local Subtitle and Dubbing Apps for Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows) and [Best Open-Source Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps-open-source): the sibling lists for another computer and for licence-first readers.',
      '[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac) and [Best Offline Translation Apps for Mac](/power-local-llm/best-offline-translation-apps-for-mac): the neighbour lists for plain transcripts and for translating text.',
      '[Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps) and [Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps): the neighbour lists for cutting video and for the voices used in dubbing.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Subtitles', 'Dubbing', 'macOS'],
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
  slug: 'best-local-subtitle-dubbing-apps-for-mac',
  theme: 'Image & Video Generation',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-subtitle-dubbing-apps',
  roundup: {
    cats: ['subtitles-dubbing'],
    plat: 'mac',
    include: ['whisper-mate', 'buzz-captions'],
    exclude: ['short-video-factory', 'autoclip', 'cutawan', 'moneyprinterturbo', 'openchatcut', 'baocut', 'audioscript', 'tomoru', 'sokuji', 'rescript', 'vidbee', 'transub', 'lingarr'],
  },
  guideSlug: 'local-llm-images-video-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
