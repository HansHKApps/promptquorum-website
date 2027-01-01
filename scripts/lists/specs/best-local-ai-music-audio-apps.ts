import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-music-audio-apps/de'
import { copy as fr } from './best-local-ai-music-audio-apps/fr'
import { copy as ja } from './best-local-ai-music-audio-apps/ja'
import { copy as zh } from './best-local-ai-music-audio-apps/zh'
import { copy as es } from './best-local-ai-music-audio-apps/es'
import { copy as pt } from './best-local-ai-music-audio-apps/pt'
import { copy as ar } from './best-local-ai-music-audio-apps/ar'
import { copy as ko } from './best-local-ai-music-audio-apps/ko'

// List #26 (wave 1): music and audio. Question answered: "which local app do I pick to generate music, clean up audio or separate stems?"
// Speech to text and text to speech have their own lists (best-offline-speech-to-text-apps, best-local-text-to-speech-apps); voice cloning is a later list.
export const en: ListCopy = {
  title: 'Best Local AI Music and Audio Apps: 11 Picks for Songs, Stems and Cleanup',
  seoTitle: 'Best Local AI Music and Audio Apps for Songs and Stems',
  metaDescription: 'Eleven local AI apps that make music, split stems or clean up audio on your own device: Remiqora, Mirli, Murmur and more. Price, platforms and licence.',
  twitterDescription: 'Which local AI app should you pick for music, stems or audio cleanup? Eleven apps that run on your own device, by job and platform, with price and licence from the app records.',
  intro: 'Eleven apps cover most ways to make music, split stems or clean up audio with local AI on your own device: {app:remiqora}, {app:vocal2midi}, {app:mirli}, {app:waveprompt}, {app:murmur}, {app:ultimate-vocal-remover}, {app:separatevocals}, {app:audioghost-ai}, {app:izotope-rx}, {app:nextgenup} and {app:openutau}. This list tells you which one to pick for songs, for stems or for repair work. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged music-audio or stem-separation-cleanup.',
  audience: 'Musicians, podcasters and video makers who want to generate music, separate stems or clean up recordings on their own computer or phone',
  readTime: '7 min read',
  primaryTerm: 'local AI music apps',
  targetKeywords: ['local ai music generator', 'best local ai music generator', 'offline ai music generator', 'stem separation software free', 'offline vocal remover', 'ai audio cleanup software', 'open source ai music generator', 'local ai audio tools'],
  leadAnswerBlock: '**Pick by job. Remiqora generates songs and splits stems on Windows and macOS, Murmur makes instrumentals on an iPhone, Ultimate Vocal Remover separates stems for free, iZotope RX (paid) repairs noise and reverb, and AudioGhost removes a sound you describe.**',
  quickAnswer: {
    question: 'What is the best local AI app for music and audio?',
    answer: 'It depends on the job. Remiqora and Mirli generate music on your computer, Murmur does it on an iPhone, Ultimate Vocal Remover separates stems, and AudioGhost, iZotope RX and NextGenUp clean up audio. OpenUtau is the pick when you want a sung voice from notes you write.',
    bullets: [
      'Songs and stems on Windows and macOS: Remiqora (free, MIT-licensed app; each model has its own licence).',
      'Music, sound effects and speech in one app: Mirli (free, MIT-licensed app).',
      'iPhone: Murmur (free to download, one-time Pro unlock). Android: NextGenUp (free).',
      'Stem separation: Ultimate Vocal Remover (free). Noise and reverb repair: iZotope RX (paid).',
      'Remove or keep one sound you describe in words: AudioGhost.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven local AI music and audio apps are picked by job, from generating music to splitting stems and cleaning up recordings, with price, platforms and licence read from each app’s directory record.',
    plain: 'These apps do their work on your own computer or phone instead of on a web service. Stem separation splits a finished song into parts such as vocals and drums. Some apps also offer online options, so check the Runs column.',
    items: [
      'Generate music: {app:remiqora} or {app:mirli} on a computer, {app:murmur} on an iPhone. {app:waveprompt} adds loops and vocal phrases on a Mac or Windows PC.',
      'Separate stems: {app:ultimate-vocal-remover}, a free desktop app.',
      'Separate stems in a browser tab: {app:separatevocals}, a web app with a free Standard mode up to 5 minutes.',
      'Clean up audio: {app:izotope-rx} (paid), {app:audioghost-ai}, or {app:nextgenup} on Android.',
      'A sung voice from notes you write: {app:openutau}.',
      'Speech apps (text to speech, transcription) are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by the job you need done first, then by platform.** Each line names the app to try first.',
    items: [
      '**Songs, with vocals or instrumentals, on a Windows or Mac computer:** {app:remiqora}. **Loops and vocal phrases as well as songs, on a Mac or Windows PC:** {app:waveprompt}.',
      '**Music, sound effects and speech in one app:** {app:mirli}.',
      '**Instrumental music on an iPhone:** {app:murmur}.',
      '**Splitting a song into stems for free:** {app:ultimate-vocal-remover}.',
      '**Splitting a song into vocals and instrumental in a browser, with nothing to install:** {app:separatevocals}.',
      '**Removing or keeping one sound you describe in words:** {app:audioghost-ai}.',
      '**Noise, reverb and dialogue repair in an editor or plug-in:** {app:izotope-rx}.',
      '**Vocal splitter and audio cleaning on an Android phone:** {app:nextgenup}.',
      '**A sung voice from notes you write:** {app:openutau}.',
      '**Other jobs in the table:** {app:neuralnote} turns audio into MIDI, {app:neural-amp-modeler} models guitar amps, {app:minuspod} cuts ads from podcast feeds, and {app:izotope-ozone} and {app:sonible-smarteq} are mastering and equalizer plug-ins.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-music-audio-apps-for-mac), [Windows](/power-local-llm/best-local-ai-music-audio-apps-for-windows) and [open-source apps](/power-local-llm/best-local-ai-music-audio-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'remiqora',
      role: 'Free Local Song Studio With Stems',
      bestFor: 'Songs and stems on your computer',
      why: '**Remiqora is a free, MIT-licensed music studio that generates songs on your own computer and can split them into stems.** The [maker’s site](https://remiqora.com) and the [README](https://github.com/inikolax/remiqora) list several song engines, Demucs stem splitting into vocals, drums, bass and other, and a built-in multitrack editor that exports to Reaper or DAWproject. The README names desktop apps for Windows and Apple-silicon Macs and setup scripts for Linux.',
      skip: 'Skip it if your Windows PC has no NVIDIA RTX graphics card, or if you want a finished, stable product: the README names the RTX 20 series or newer for Windows and describes the project as in active development. The README says a generated track is covered by the licence of the model that made it, so read that licence before you sell anything.',
    },
    {
      slug: 'mirli',
      role: 'Free Studio for Music, Sound Effects and Speech',
      bestFor: 'One app for several audio jobs',
      why: '**Mirli, formerly Soundbox, is a free app that makes music, sound effects and speech with open-weight models on your own computer.** Its [README](https://github.com/mirli-ai/soundbox) lists Windows, macOS and Linux builds, music models such as ACE-Step 1.5 Turbo, stem separation, voice cloning, a local HTTP API and an MCP server. The README says the MIT licence covers the app and that every model carries its own licence.',
      skip: 'Skip it if you only want music, or if you do not want to check model licences one by one: the README marks some models as limited by revenue or as non-commercial. It also says optional hosted services need your own ElevenLabs or fal key.',
    },
    {
      slug: 'waveprompt',
      role: 'Free Text-to-Music App for Mac and Windows',
      bestFor: 'Loops, vocal phrases and songs on a desktop',
      why: '**WavePrompt is a free desktop app that makes loops, vocal phrases and songs from a text prompt on an Apple silicon Mac or a Windows PC.** [The maker’s site](https://www.discodsp.com/waveprompt/) asks for 16 GB of memory and about 10 GB of free disk on both systems, lists an NVIDIA RTX 30 series card or an Intel Arc GPU for Windows, and says it works offline after the first model download.',
      skip: 'Skip it if you want a phone app, an Intel Mac or a Linux version, because the maker lists only Apple silicon Macs and Windows PCs. The maker says the default YuE2 weights are CC BY-NC 4.0, the optional models have their own licences and no licence for the app itself is stated, so read them before you sell a song.',
    },
    {
      slug: 'murmur',
      role: 'iPhone App for Instrumental Music',
      bestFor: 'Instrumentals on an iPhone',
      why: '**Murmur is an iPhone app that composes instrumental music for photos, videos and games on the phone.** Its [App Store listing](https://apps.apple.com/us/app/id6776807467) shows a free download with a one-time Pro unlock instead of a subscription and describes a Score mode that matches a soundtrack to a video’s length. [The maker’s site](https://murmurapps.com) says the music is written on the iPhone and lists WAV export.',
      skip: 'Skip it if you want vocals or lyrics: the maker’s site describes instrumental tracks only and links no source code for the app.',
    },
    {
      slug: 'ultimate-vocal-remover',
      role: 'Free Desktop App for Stem Separation',
      bestFor: 'Stem separation',
      why: '**Ultimate Vocal Remover is a free, open-source desktop app that separates a song into parts such as vocals, instrumental, drums and bass.** Its [README](https://github.com/Anjok07/ultimatevocalremovergui) lists MDX-Net, VR and Demucs models plus newer networks, builds for Windows and macOS, and an offline start option.',
      skip: 'Skip it if you want to generate new music instead of splitting an existing recording, or if you plan to publish stems without checking licences: the README says the MIT licence covers the app code only and that each community model keeps its own licence.',
    },
    {
      slug: 'separatevocals',
      role: 'Free Browser Tool for Vocal Removal',
      bestFor: 'Vocal removal with nothing to install',
      why: '**SeparateVocals is a web app that splits a song or video into vocals and instrumental, and the maker says its free Standard mode runs in your browser tab without uploading the audio.** [The maker’s site](https://separatevocals.com) lists free Standard tracks up to 5 minutes, an optional paid Enhanced HD cloud mode with 4 stems, and a changelog with v1.5 dated 17 December 2026.',
      skip: 'Skip it if you want an installable app or free splitting of tracks longer than 5 minutes: longer tracks need a subscription, 4 stems need the paid cloud mode that uploads your file, and the pages name no company or country.',
    },
    {
      slug: 'audioghost-ai',
      role: 'Remove or Keep a Sound You Describe',
      bestFor: 'Isolating or removing one sound',
      why: '**AudioGhost isolates a sound you describe in words from audio or video, or removes it.** The [maker’s site](https://audioghost.suixu.ai) says it uses Meta’s SAM-Audio, offers a free Windows app (beta) that runs on your computer, and points Mac and Linux users to [GitHub](https://github.com/0x0funky/audioghost-ai); the app is MIT-licensed and the SAM-Audio models are under Meta’s SAM License.',
      skip: 'Skip it if your Windows PC has no NVIDIA graphics card or you want a one-click Mac app: the site lists an NVIDIA GPU for the Windows app and says Mac and Linux are installed from GitHub. The maker also runs a browser-based AudioGhost Cloud on its own servers, which is not the local route.',
    },
    {
      slug: 'izotope-rx',
      role: 'Paid Audio Repair for Noise, Reverb and Dialogue',
      bestFor: 'Audio repair in an editor',
      why: '**iZotope RX is paid audio-repair software with its own audio editor and plug-ins.** [iZotope’s documentation](https://docs.izotope.com/rx12/en/dialogue-isolate.html) describes Dialogue Isolate, which uses a machine learning algorithm to split audio into voice, noise and reverb, as a module in the RX Audio Editor and as a plug-in. iZotope sells RX in several editions, so check [its RX page](https://izotope.com/collections/rx) for what each includes.',
      skip: 'Skip it if you want a free tool or only need to split a song into stems: it is paid, its editions include different tools, and the Dialogue Isolate module targets spoken voice rather than music.',
    },
    {
      slug: 'nextgenup',
      role: 'Free Android App With Vocal Splitter and Audio Cleaning',
      bestFor: 'Android audio cleanup',
      why: '**NextGenUp is a free toolbox that upscales images and video and also offers audio tools.** [The maker’s page](https://matily.org/nextgenup) names a Vocal splitter and a Clean audio tool on Android and audio mastering on desktop, calls the desktop app MIT-licensed, and says the AI tools process files on your device after a model download.',
      skip: 'Skip it if audio is your main job: NextGenUp is built around image and video upscaling, and the audio tools are one part of a larger toolbox.',
    },
    {
      slug: 'openutau',
      role: 'Free Editor for Sung Voices',
      bestFor: 'Singing voice synthesis',
      why: '**OpenUtau is a free, MIT-licensed editor that synthesises singing from the notes you write.** Its [README](https://github.com/stakira/OpenUtau) describes an open singing synthesis platform and UTAU successor for Windows, macOS and Linux, with phonemizers, a built-in resampler and support for ENUNU AI singers, and [the maker’s site](https://openutau.com) lists DiffSinger support.',
      skip: 'Skip it if you want finished music from a text prompt or a full mixing program: the README says it offers minimal mixing and is not a DAW replacement. Voicebanks come with their own terms, so read them before you publish a song.',
    },
    {
      slug: 'vocal2midi',
      role: 'Sung Vocals to MIDI With Lyrics',
      bestFor: 'Turning a sung take into notes with lyrics',
      why: '**Vocal2Midi is a free desktop tool that turns a vocal recording into MIDI or a singing synthesis project with the lyrics aligned to the notes.** Its [README](https://github.com/Xiantaidu/Vocal2Midi) lists Chinese, Japanese, English and Cantonese lyrics, local models and exports including USTX, VSQX and SVP.',
      skip: 'Skip it if you want a double-click installer: you set up Python and place the models yourself, and it expects a vocal recording, not a full mix.',
    },
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with the job.** Generating music, splitting stems, repairing a recording and writing sung vocals are different tools; the lines above say which pick does which.',
      '**Read the hardware notes.** Several picks name an NVIDIA graphics card or an Apple-silicon Mac in their README or on the maker’s site, so check the requirements before you download a music model.',
      '**Check where the work happens.** The Runs column in the table shows Local or Hybrid, and some local apps also offer optional online services, so read the README or the maker’s site.',
      '**Read the model licence.** An app licence such as MIT does not cover the models the app downloads; read the model’s licence before you publish or sell the output.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Music and Audio Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged music-audio or stem-separation-cleanup. It also contains speech, voice-cloning and mixing-plug-in apps whose main job is a different one. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README, documentation or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about sound quality, accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming a free app means free rights to the result.** Model licences differ from the app licence (the READMEs of [Remiqora](https://github.com/inikolax/remiqora) and [Mirli](https://github.com/mirli-ai/soundbox) both say so), and a recording you separate or clean up may belong to someone else, so check both before you publish or sell anything. This is general information, not legal advice.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the app’s own notes: the AudioGhost site, for example, also describes a browser-based cloud service, and the Mirli README mentions optional hosted services.',
      '**Using a speech tool on music, or the reverse.** Dialogue Isolate targets spoken voice in noise, while stem splitters such as Ultimate Vocal Remover work on finished songs; pick the tool built for your material.',
      '**Starting a large download before checking hardware.** The Remiqora README, for example, names an NVIDIA RTX card for Windows, so read the requirements first.',
      '**Expecting a quality ranking.** PromptQuorum did not listen-test or benchmark these apps, so nothing here says which one sounds best.',
      '**Ignoring the update date.** An app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI music generator?', a: 'It depends on your device. Remiqora generates songs on Windows and Apple-silicon Macs, Mirli adds sound effects and speech and also lists Linux, and Murmur composes instrumentals on an iPhone. Each music model carries its own licence, so check it before you sell a track.' },
      { q: 'Which app separates a song into stems for free?', a: 'Ultimate Vocal Remover is a free, open-source desktop app built for it. Remiqora and Mirli also list stem splitting inside larger music apps. Check the licence of each model you use.' },
      { q: 'Which apps clean up noise or reverb?', a: 'iZotope RX is the paid pick: its documentation describes Dialogue Isolate for splitting voice, noise and reverb. AudioGhost removes or keeps a sound you describe, and NextGenUp lists a Clean audio tool on Android.' },
      { q: 'Which apps work on a phone?', a: 'Murmur runs on an iPhone, and its App Store listing also names the iPad. NextGenUp lists an Android app on Google Play. The table at the end shows every tagged app with iOS or Android under Platforms.' },
      { q: 'Can I sell music made with these apps?', a: 'That depends on the model, not only on the app. The READMEs of Remiqora and Mirli say each model has its own licence, and some are limited by revenue or marked non-commercial. Check the licence of the model that made the track; this is general information, not legal advice.' },
      { q: 'Do these apps need a graphics card?', a: 'Some do. Remiqora’s README names an NVIDIA RTX card for Windows, and AudioGhost’s site lists an NVIDIA GPU for its Windows app. Ultimate Vocal Remover’s README says it uses a supported graphics card when available and otherwise runs on the processor.' },
      { q: 'How is this list different from the speech lists?', a: 'This list covers music, stems and audio repair. Turning recordings into text and text into speech have their own lists, linked under Related Reading.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, documentation or store listing, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares voice, speech and audio tools side by side.',
      '[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the list for turning recordings into text.',
      '[Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps): the list for turning text into speech.',
      '[Best Local AI Music and Audio Apps for Mac](/power-local-llm/best-local-ai-music-audio-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Music and Audio Apps for Windows](/power-local-llm/best-local-ai-music-audio-apps-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps-open-source): a separate list for open-source apps with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['AI music generation', 'Stem separation', 'Audio restoration'],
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
  slug: 'best-local-ai-music-audio-apps',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['music-audio', 'stem-separation-cleanup'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
