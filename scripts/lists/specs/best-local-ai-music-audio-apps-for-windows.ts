import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-music-audio-apps-for-windows/de'
import { copy as fr } from './best-local-ai-music-audio-apps-for-windows/fr'
import { copy as ja } from './best-local-ai-music-audio-apps-for-windows/ja'
import { copy as zh } from './best-local-ai-music-audio-apps-for-windows/zh'
import { copy as es } from './best-local-ai-music-audio-apps-for-windows/es'
import { copy as pt } from './best-local-ai-music-audio-apps-for-windows/pt'
import { copy as ar } from './best-local-ai-music-audio-apps-for-windows/ar'
import { copy as ko } from './best-local-ai-music-audio-apps-for-windows/ko'

// Sub-list of best-local-ai-music-audio-apps (wave 2): "which local music or audio app should I pick on a Windows PC?"
// Picks chosen for Windows: graphics card (NVIDIA CUDA, AMD, Intel, processor only), installer type and signing notes, VST3/AAX plug-in format (no AU on Windows); each read on the maker's own page on 2026-12-26.
// AudioSmith is Mac-only and not on this list. Speech apps (text to speech, voice cloning, dictation) have their own lists; this page stays on music, stems, audio repair and sung voices.
export const en: ListCopy = {
  title: 'Best Local AI Music and Audio Apps for Windows: 10 Picks by Graphics Card and Plug-In Format',
  seoTitle: 'Best Local AI Music and Audio Apps for Windows: 10 Picks',
  metaDescription: 'Ten local AI music and audio apps for Windows: Ultimate Vocal Remover, Remiqora, Mirli and more. Graphics card, plug-in format, price and licence.',
  twitterDescription: 'Which local AI app should you pick for music, stems or audio repair on a Windows PC? Ten apps by graphics card and plug-in format, with price and licence from the app records.',
  intro: 'Ten apps cover the main ways to make music, split stems or repair audio with local AI on a Windows PC: {app:ultimate-vocal-remover}, {app:vocal2midi}, {app:remiqora}, {app:mirli}, {app:waveprompt}, {app:yovoice}, {app:audioghost-ai}, {app:neural-amp-modeler}, {app:izotope-rx} and {app:openutau}. This list is for Windows, so it sorts by graphics card, installer and plug-in format; the [list for every device](/power-local-llm/best-local-ai-music-audio-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged music-audio or stem-separation-cleanup.',
  audience: 'Windows users who want to generate music, split stems or repair recordings with models that run on their own PC',
  readTime: '7 min read',
  primaryTerm: 'local AI music apps for Windows',
  targetKeywords: ['ai music generator windows offline', 'local ai music generator pc', 'stem separation windows free', 'vocal remover windows offline', 'ai music nvidia gpu', 'audio cleanup software windows', 'free ai music app windows', 'open source ai music windows'],
  leadAnswerBlock: '**Start with Ultimate Vocal Remover for stems: it has a Windows installer for each type of graphics card. Remiqora and Mirli generate songs and list NVIDIA cards, and Neural Amp Modeler and iZotope RX run as VST3 plug-ins in your music software.**',
  quickAnswer: {
    question: 'What is the best local AI music app for Windows?',
    answer: 'It depends on your graphics card and the job. Ultimate Vocal Remover has an installer for each card type, Remiqora lists NVIDIA RTX 20-series or newer, Mirli and YoVoice list NVIDIA CUDA, AudioGhost removes a sound you describe, and Neural Amp Modeler and iZotope RX are plug-ins.',
    bullets: [
      'Stems on almost any Windows PC: Ultimate Vocal Remover (free, MIT-licensed app), with installers for NVIDIA, AMD Radeon and Intel Arc cards and one that runs on the processor.',
      'Songs on an NVIDIA card: Remiqora (free, MIT-licensed app; each model has its own licence) and Mirli (free); YoVoice (free, Apache-2.0) adds voice and speech tools.',
      'Removing a sound you describe: AudioGhost (free MIT-licensed app with a beta Windows installer; Meta’s SAM License covers the models).',
      'Plug-ins for your music software: Neural Amp Modeler (free, VST3) and iZotope RX (paid; VST3, AAX and ARA).',
      'A sung voice from notes you write: OpenUtau (free, MIT-licensed).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten local AI music and audio apps are picked for Windows by graphics card, installer and plug-in format, with price, platforms and licence read from each app’s directory record.',
    plain: 'These apps do their work on your own PC instead of on a web service. A graphics card (GPU) makes some of them practical, a plug-in runs inside your music software, and stem separation splits a finished song into parts such as vocals and drums. Some apps also offer online options, so check the Runs column.',
    items: [
      'Split stems: {app:ultimate-vocal-remover}, with a Windows installer for each type of graphics card.',
      'Generate songs on an NVIDIA card: {app:remiqora} and {app:mirli}; {app:yovoice} adds speech and voice tools. {app:waveprompt} adds loops and vocal phrases (RTX 30 or newer, or Intel Arc).',
      'Remove a sound you describe: {app:audioghost-ai}, which has a beta Windows app.',
      'Plug-ins: {app:neural-amp-modeler} (guitar amps) and {app:izotope-rx} (paid repair); a sung voice from notes you write: {app:openutau}.',
      'Speech apps for Windows (text to speech, dictation) are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Which App for Which Graphics Card and Which Job',
    text: '**Check your graphics card first, then pick by job.** The makers state their own limits, each line below names the app to try first, and the [list for every device](/power-local-llm/best-local-ai-music-audio-apps) covers phones and other computers.',
    items: [
      '**Splitting a song into stems:** {app:ultimate-vocal-remover}, which lists Windows 10 and 11 installers for NVIDIA, AMD Radeon and Intel Arc cards and one for computers with no supported card, where it runs on the processor.',
      '**Songs from a text prompt on an NVIDIA card:** {app:remiqora} (RTX 20-series or newer) or {app:mirli}; with an AMD or Intel card, Mirli’s README says it runs on the processor unless you set a Vulkan option. **Loops and vocal phrases as well as songs, on an NVIDIA RTX 30-series or Intel Arc card:** {app:waveprompt}.',
      '**One studio for voice, speech and music:** {app:yovoice}, which lists CPU, NVIDIA CUDA and experimental Vulkan builds for Windows.',
      '**Removing a sound you describe:** {app:audioghost-ai}; its README lists an NVIDIA card with 6 GB or more of video memory for the Small model.',
      '**Plug-ins inside your music software:** {app:neural-amp-modeler} models guitar amps (VST3), {app:izotope-rx} (paid) repairs noise and reverb, {app:neuralnote} turns a recording into MIDI, and {app:sonible-smarteq} is a paid equalizer plug-in that lists VST3 and AAX.',
      '**A sung voice from notes you write:** {app:openutau}.',
      '**Another computer or another rule:** the [Mac list](/power-local-llm/best-local-ai-music-audio-apps-for-mac) and the [open-source list](/power-local-llm/best-local-ai-music-audio-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'ultimate-vocal-remover',
      role: 'Free Stem Splitter With an Installer for Each Graphics Card',
      bestFor: 'Stems on almost any Windows PC',
      why: '**Ultimate Vocal Remover is a free, open-source desktop app that separates a song into parts such as vocals, instrumental, drums and bass.** Its [README](https://github.com/Anjok07/ultimatevocalremovergui) lists 64-bit Windows 10 and 11 installers by graphics card: NVIDIA GeForce GTX 900 to RTX 40 series, RTX 50 series, AMD Radeon RX 7000 and RX 9000, and a DirectML build for older Radeon cards and Intel Arc. The first installer is also the one to pick when there is no supported card, and then it runs on the processor.',
      skip: 'Skip it if you want a signed one-click install: the README points to an install guide that covers the Windows warning and the first start, and says Setup names the right installer if you pick the wrong one. It also says the MIT licence covers the app code and that each community model keeps its own licence, so check it before you publish stems.',
    },
    {
      slug: 'remiqora',
      role: 'Free Song Studio With Stems for NVIDIA Cards',
      bestFor: 'Songs and stems on an NVIDIA card',
      why: '**Remiqora is a free, MIT-licensed music studio that generates songs and splits tracks into four stems on a Windows PC with an NVIDIA card.** Its [README](https://github.com/inikolax/remiqora) describes an experimental Windows desktop app for NVIDIA RTX 20-series or newer with driver 580 or newer, and [the maker’s site](https://remiqora.com) lists engines such as ACE-Step 1.5 and Stable Audio 3 and says the internet is needed only for the one-time model download.',
      skip: 'Skip it if your card is older than an RTX 20-series or is not NVIDIA, or if you want a signed app: the README says the installers are not signed yet, so Windows shows a SmartScreen warning, and that the first launch downloads from about 18 GB to about 90 GB depending on the engines you choose. It also says the engines do not start while Windows 11 Smart App Control is switched on, so read that note before you change a Windows security setting.',
    },
    {
      slug: 'mirli',
      role: 'Free Studio With a CUDA Path and a Processor Fallback',
      bestFor: 'Music on an NVIDIA card',
      why: '**Mirli is a free app that makes music, sound effects and speech with open-weight models on your own PC.** Its [README](https://github.com/mirli-ai/soundbox) lists a Windows 10 and 11 (x64) installer, CUDA on NVIDIA cards with a few GB of video memory for the verified models and about 10 GB for MiniMax Music 3, and the processor on AMD and Intel cards unless you set a Vulkan option; [the maker’s site](https://mirli.app) says it works offline after setup.',
      skip: 'Skip it if you want a signed installer: the README says the Windows installer is not signed yet, so the first launch asks you to confirm. It also marks some models as limited by revenue or as non-commercial and treats a model whose licence it cannot establish as non-commercial, and the site says the app makes a daily update check that you can turn off in Settings.',
    },
    {
      slug: 'waveprompt',
      role: 'Free Text-to-Music App for Windows With an RTX or Arc GPU',
      bestFor: 'Loops, vocal phrases and songs from text',
      why: '**WavePrompt is a free app that makes loops, vocal phrases and songs from a text prompt on a Windows PC.** [The maker’s site](https://www.discodsp.com/waveprompt/) lists Windows 10 (version 2004) or 11 in 64-bit, 16 GB of RAM, about 10 GB of free disk and an NVIDIA GeForce RTX 30 series or newer card with 12 GB of video memory or an Intel Arc GPU, and says it works offline after the first model download.',
      skip: 'Skip it if your PC has neither of those graphics cards, because the maker says WavePrompt then runs on the processor, which it calls much slower; its [version history](https://www.discodsp.com/changelog/waveprompt/) adds that NVIDIA cards with less than 11 GB of video memory use an Intel Arc GPU or the processor instead. The maker says the default YuE2 weights are CC BY-NC 4.0 and no licence for the app itself is stated, so read the licences before you sell a song.',
    },
    {
      slug: 'yovoice',
      role: 'Free Voice and Music Studio With CPU, CUDA and Vulkan Builds',
      bestFor: 'Voice, speech and music in one app',
      why: '**YoVoice is a free, Apache-2.0 desktop studio for speech, voice cloning and music generation on your own computer.** [The maker’s site](https://yovoice.leemysw.com/en/) lists Windows 10 and 11 (x64) installers for the processor, NVIDIA CUDA (12.4 and 13.3 builds) and an experimental Vulkan build, names music models such as ACE-Step 1.5, YuE2 and Stable Audio 3, and says generation runs on your computer and works offline.',
      skip: 'Skip it if music is all you need or you want a small download: the site recommends 12 GB or more of video memory for full songs and lists several model weights, such as YuE2, as non-commercial. It says commercial use of the output depends on each model’s licence and on your rights to the reference audio, voice and materials.',
    },
    {
      slug: 'audioghost-ai',
      role: 'Free Sound Remover With a Beta Windows App',
      bestFor: 'Removing a sound you describe',
      why: '**AudioGhost is a free app that pulls a sound you describe out of a recording.** Its [README](https://github.com/0x0funky/audioghost-ai) describes a Windows desktop app (beta) for Windows 10 and 11 (64-bit) with about 10 GB of free space and an NVIDIA card, a first-start setup of about 6 GB, and models that list 6 GB or more of video memory for Small, 8 GB for Base and 12 GB for Large.',
      skip: 'Skip it if you want a finished, signed app: the README calls the Windows app beta, says the installer is not code-signed yet so Windows may show “Windows protected your PC”, and says it runs on the CPU too, very slowly. The app is MIT-licensed, the first run shows Meta’s SAM License for the model weights, and the README also describes AudioGhost Cloud, which runs in the browser on the maker’s GPUs and is not local.',
    },
    {
      slug: 'neural-amp-modeler',
      role: 'Free Guitar Amp Plug-In in VST3',
      bestFor: 'Guitar amp and pedal models',
      why: '**Neural Amp Modeler is a free, open-source plug-in that uses neural networks to model guitar amps and pedals.** [The maker’s site](https://www.neuralampmodeler.com) calls it a free and open-source amp modeling plugin, and the [plug-in README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) lists a VST3 plug-in for 64-bit Windows 10 or later under the MIT licence.',
      skip: 'Skip it if your music software needs AAX or you do not play an instrument through your PC: the README lists VST3 only on Windows, and the plug-in processes a guitar and does not create music.',
    },
    {
      slug: 'izotope-rx',
      role: 'Paid Audio Repair With VST3, AAX and ARA Plug-Ins',
      bestFor: 'Noise and reverb repair',
      why: '**iZotope RX is paid audio-repair software with its own editor and plug-ins.** [iZotope’s documentation](https://docs.izotope.com/rx12/en/dialogue-isolate.html) describes Dialogue Isolate, which separates dialogue from background noise and reverb, as a module in the editor and as a plug-in, and the [RX Advanced release notes](https://izotope.com/pages/release-notes/rx-advanced) list Windows 10 22H2 and Windows 11 24H2 with the VST3, AAX, AAX AudioSuite and VST3 ARA formats.',
      skip: 'Skip it if you want a free tool or need to split a song into stems for remixing: RX is paid, its editions include different tools, and Dialogue Isolate is designed for spoken dialogue. The documentation also lists online, offline and iLok authorization, so check which one you need.',
    },
    {
      slug: 'openutau',
      role: 'Free Editor for Sung Voices on Windows',
      bestFor: 'Singing voice synthesis',
      why: '**OpenUtau is a free, MIT-licensed editor that makes singing voices from the notes you write.** [The maker’s site](https://www.openutau.com) offers Windows x64 and arm64 installers and a portable version and lists DiffSinger support, and the [README](https://github.com/stakira/OpenUtau) describes an open UTAU successor for Windows, macOS and Linux that supports ENUNU AI singers.',
      skip: 'Skip it if you want music from a text prompt: you add voicebanks yourself, so read each voicebank’s own terms before you publish a song.',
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
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Graphics Card, Installer, Plug-In Format and Licence',
    items: [
      '**Check your graphics card first.** Open Task Manager and look under Performance. The makers state their own limits: Ultimate Vocal Remover lists an installer per card family, Remiqora lists NVIDIA RTX 20-series or newer, and Mirli, YoVoice and AudioGhost list NVIDIA CUDA.',
      '**Know what a card that is not NVIDIA means.** Mirli’s README says AMD and Intel cards run on the processor unless you set a Vulkan option, Ultimate Vocal Remover has AMD Radeon and DirectML installers, and AudioGhost’s README says it runs on the CPU too, very slowly.',
      '**Decide between an app and a plug-in.** Ultimate Vocal Remover, Remiqora, Mirli, YoVoice, AudioGhost and OpenUtau have their own windows; Neural Amp Modeler runs as a VST3 plug-in and iZotope RX comes as an editor and plug-ins. Windows has no AU format, so check that your music software supports VST3 or AAX.',
      '**Read the installer warnings.** The Remiqora, Mirli and AudioGhost READMEs say their Windows installers are not signed yet, so Windows may show a warning on the first launch; read the maker’s note before you continue.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and some local apps also offer optional online services, a daily update check or a separate cloud version, so read the maker’s page.',
      '**Read the model licence.** An app licence such as MIT does not cover the models the app downloads; read the model’s licence before you publish or sell the output.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Music and Audio Apps for Windows in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged music-audio or stem-separation-cleanup and whose record lists Windows under platforms. It also contains speech, voice-cloning and mixing-plug-in apps whose main job is a different one. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the graphics card, Windows version and plug-in details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about sound quality, accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming a free app means free rights to the result.** The [Remiqora README](https://github.com/inikolax/remiqora) says a generated track is covered by the licence of the model that made it and reports the ACE-Step 1.5 authors’ warning about unintentional copyright infringement through stylistic similarity, [Mirli’s README](https://github.com/mirli-ai/soundbox) marks some models as limited by revenue or non-commercial, and [YoVoice’s site](https://yovoice.leemysw.com/en/) says commercial use depends on each model’s licence and on your rights to the reference audio and voice. A recording you split or repair may also belong to someone else, so check both before you publish or sell anything. This is general information, not legal advice.',
      '**Copying a real person’s voice or an artist’s sound without permission.** [YoVoice’s site](https://yovoice.leemysw.com/en/) says to make sure you hold the necessary rights to the reference audio, voice and materials before commercial use. Voice, name and likeness rights can differ by country. The pages read for this list describe model licences, and PromptQuorum did not look into what data any model was trained on; the Remiqora README says the licence of the Demucs weights it uses for stems is unclear because part of their training data was research-only. This is general information, not legal advice.',
      '**Installing an NVIDIA build on another card.** [Remiqora’s README](https://github.com/inikolax/remiqora) lists NVIDIA RTX 20-series or newer and [AudioGhost’s README](https://github.com/0x0funky/audioghost-ai) lists an NVIDIA card, so check your card under Performance in Task Manager first.',
      '**Skipping the installer warnings.** The READMEs of [Remiqora](https://github.com/inikolax/remiqora), [Mirli](https://github.com/mirli-ai/soundbox) and [AudioGhost](https://github.com/0x0funky/audioghost-ai) say their Windows installers are not signed yet, so Windows can show a SmartScreen or “Windows protected your PC” warning, and the Remiqora README adds that Windows 11 Smart App Control stops its engines from starting. These are Windows security settings, so read each maker’s note and decide for yourself before you change one.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the app’s own notes: [Mirli’s site](https://mirli.app) mentions a daily update check you can turn off, and the [AudioGhost README](https://github.com/0x0funky/audioghost-ai) describes a separate AudioGhost Cloud that runs in the browser on the maker’s GPUs.',
      '**Expecting a plug-in to make sound by itself.** Neural Amp Modeler processes a guitar you play and iZotope RX repairs a recording you already have; for finished music from a prompt, use a generator such as Remiqora.',
      '**Expecting a quality ranking.** PromptQuorum did not listen-test or benchmark these apps, so nothing here says which one sounds best.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI music generator for Windows?', a: 'It depends on your graphics card. Remiqora lists NVIDIA RTX 20-series or newer, Mirli lists CUDA on NVIDIA cards and the processor on AMD and Intel cards, and YoVoice lists CPU, NVIDIA CUDA and an experimental Vulkan build. Each music model carries its own licence, so check it before you sell a track.' },
      { q: 'Do these apps need an NVIDIA graphics card?', a: 'Not all of them. Ultimate Vocal Remover has installers for AMD Radeon and Intel Arc cards and one that runs on the processor, Mirli runs on the processor on AMD and Intel cards unless you set a Vulkan option, and YoVoice lists CPU and experimental Vulkan builds. Remiqora’s README lists NVIDIA RTX 20-series or newer, and AudioGhost’s README lists an NVIDIA card and says it runs on the CPU too, very slowly.' },
      { q: 'Which Windows apps separate a song into stems?', a: 'Ultimate Vocal Remover is a free, open-source app built for it, and Remiqora splits tracks into four stems inside its studio. AudioGhost pulls out a sound you describe. Remiqora’s README says the licence of the Demucs weights it uses is unclear because part of their training data was research-only, so check the licence of each model you use.' },
      { q: 'Which of these apps run as plug-ins in my music software?', a: 'Neural Amp Modeler lists a VST3 plug-in for Windows, iZotope RX comes with plug-ins in VST3, AAX and ARA formats, and [NeuralNote’s README](https://github.com/DamRsn/NeuralNote) lists VST3 and a standalone app. [sonible’s page](https://www.sonible.com/smarteq4) lists VST, VST3 and AAX for its smart:EQ 4 equalizer plug-in, which is paid. Windows has no AU format, so check that your music software supports the format.' },
      { q: 'Can I sell music made with these apps?', a: 'That depends on the model, not only on the app. Remiqora’s README says a generated track is covered by the licence of the model that made it, Mirli’s README marks some models as limited by revenue or non-commercial, and YoVoice’s site says commercial use depends on each model’s licence and on your rights to the reference audio and voice. Check the licence of the model that made the track; this is general information, not legal advice.' },
      { q: 'How much disk space and video memory do these apps need?', a: 'Some list it. Remiqora’s README says the first launch downloads from about 18 GB to about 90 GB depending on the engines you choose, AudioGhost’s README lists about 10 GB of free space and 6 GB or more of video memory for the Small model, and YoVoice’s site recommends 12 GB or more of video memory for full songs. Read each maker’s requirements before you download a model.' },
      { q: 'How is this list different from the Windows speech lists?', a: 'This list covers music, stems, audio repair and sung voices. Reading text aloud, dictation and transcription have their own lists, linked under Related Reading.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares voice, speech and audio tools side by side.',
      '[Best Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps): the parent list with picks for phones and every other computer.',
      '[Best Local AI Music and Audio Apps for Mac](/power-local-llm/best-local-ai-music-audio-apps-for-mac) and [Best Open-Source Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps-open-source): the sibling lists for the Mac and for open-source code.',
      '[Best Local Text-to-Speech Apps for Windows](/power-local-llm/best-local-text-to-speech-apps-for-windows), [Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps) and [Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows): the neighbour lists for speech jobs on Windows.',
      '[Best Local Subtitle and Dubbing Apps for Windows](/power-local-llm/best-local-subtitle-dubbing-apps-for-windows) and [Best Local AI Video Editing Apps for Windows](/power-local-llm/best-local-ai-video-editing-apps-for-windows): the neighbour lists for video work.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['AI music generation', 'Stem separation', 'Audio plug-ins'],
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
  slug: 'best-local-ai-music-audio-apps-for-windows',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-music-audio-apps',
  roundup: { cats: ['music-audio', 'stem-separation-cleanup'], plat: 'win', exclude: ['minuspod', 'subwave'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
