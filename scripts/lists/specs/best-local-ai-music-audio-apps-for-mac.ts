import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-music-audio-apps-for-mac/de'
import { copy as fr } from './best-local-ai-music-audio-apps-for-mac/fr'
import { copy as ja } from './best-local-ai-music-audio-apps-for-mac/ja'
import { copy as zh } from './best-local-ai-music-audio-apps-for-mac/zh'
import { copy as es } from './best-local-ai-music-audio-apps-for-mac/es'
import { copy as pt } from './best-local-ai-music-audio-apps-for-mac/pt'
import { copy as ar } from './best-local-ai-music-audio-apps-for-mac/ar'
import { copy as ko } from './best-local-ai-music-audio-apps-for-mac/ko'

// Sub-list of best-local-ai-music-audio-apps (wave 2): "which local music or audio app should I pick on a Mac?"
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, app or AU/VST3 plug-in, signing notes; each read on the maker's own page on 2026-12-26.
// Speech apps (text to speech, voice cloning, dictation) have their own lists; this page stays on music, stems, audio repair and sung voices.
export const en: ListCopy = {
  title: 'Best Local AI Music and Audio Apps for Mac: 10 Picks for Songs, Stems and Plug-Ins',
  seoTitle: 'Best Local AI Music and Audio Apps for Mac: 10 Picks',
  metaDescription: 'Ten local AI music and audio apps for your Mac: Remiqora, AudioSmith, Ultimate Vocal Remover and more. Chip, macOS, plug-in format, price and licence.',
  twitterDescription: 'Which local AI app should you pick for music, stems or audio repair on a Mac? Ten apps by chip, macOS version and plug-in format, with price and licence from the app records.',
  intro: 'Ten apps cover the main ways to make music, split stems or repair audio with local AI on a Mac: {app:remiqora}, {app:vocal2midi}, {app:audiosmith}, {app:ultimate-vocal-remover}, {app:mirli}, {app:waveprompt}, {app:neuralnote}, {app:neural-amp-modeler}, {app:izotope-rx} and {app:openutau}. This list is for the Mac, so it sorts by chip, macOS version and whether an app has its own window or runs as a plug-in in your music software; the [list for every device](/power-local-llm/best-local-ai-music-audio-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged music-audio or stem-separation-cleanup.',
  audience: 'Mac users who want to generate music, split stems or repair recordings with models that run on their own Mac',
  readTime: '7 min read',
  primaryTerm: 'local AI music apps for Mac',
  targetKeywords: ['ai music generator mac offline', 'local ai music generator mac', 'stem separation mac free', 'vocal remover mac offline', 'ai music apple silicon', 'audio cleanup software mac', 'free ai music app mac', 'open source ai music mac'],
  leadAnswerBlock: '**Start with Remiqora, a free app that generates songs and splits stems on Apple silicon Macs. Ultimate Vocal Remover also covers Intel Macs, AudioSmith is the Mac-only studio, and NeuralNote and Neural Amp Modeler run as plug-ins in your music software.**',
  quickAnswer: {
    question: 'What is the best local AI music app for a Mac?',
    answer: 'It depends on your Mac’s chip and the job. Remiqora and AudioSmith generate music on Apple silicon Macs, Mirli and Ultimate Vocal Remover also list Intel builds, NeuralNote and Neural Amp Modeler are plug-ins, iZotope RX repairs noise (paid), and OpenUtau writes sung voices.',
    bullets: [
      'Songs and stems on an Apple silicon Mac: Remiqora (free, MIT-licensed app; each model has its own licence).',
      'A Mac-only studio with music and a voice isolator: AudioSmith (free, AGPL-3.0).',
      'An Intel Mac: Mirli for music and Ultimate Vocal Remover for stems, both free and both listing an Intel build.',
      'Plug-ins for your music software: NeuralNote (audio to MIDI) and Neural Amp Modeler (guitar amps), both free.',
      'Noise and reverb repair: iZotope RX (paid). A sung voice from notes you write: OpenUtau (free).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten local AI music and audio apps are picked for the Mac by chip, macOS version and job, with price, platforms and licence read from each app’s directory record.',
    plain: 'These apps do their work on your own Mac instead of on a web service. Stem separation splits a finished song into parts such as vocals and drums, and a plug-in runs inside your music software. Some apps also offer online options, so check the Runs column.',
    items: [
      'Generate songs on Apple silicon: {app:remiqora}, or {app:audiosmith} as a Mac-only studio. On an Intel Mac: {app:mirli}. {app:waveprompt} adds loops and vocal phrases on Apple silicon.',
      'Split stems: {app:ultimate-vocal-remover}, which lists Apple silicon and Intel builds.',
      'Plug-ins for your music software: {app:neuralnote} (audio to MIDI), {app:neural-amp-modeler} (guitar amps) and {app:izotope-rx} (paid repair).',
      'A sung voice from notes you write: {app:openutau}.',
      'Speech apps for the Mac (text to speech, dictation) are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Which App for Which Mac and Which Job',
    text: '**Check your Mac’s chip first, then pick by job.** The makers state their own limits, each line below names the app to try first, and the [list for every device](/power-local-llm/best-local-ai-music-audio-apps) covers phones and other computers.',
    items: [
      '**Songs from a text prompt on an Apple silicon Mac:** {app:remiqora}. **A Mac-only studio that also makes speech and separates voices from music:** {app:audiosmith}. **Loops and vocal phrases as well as songs, on Apple silicon:** {app:waveprompt}.',
      '**An Intel Mac:** {app:mirli} for music and {app:ultimate-vocal-remover} for stems, which both list an Intel build; {app:neuralnote} also has an Intel installer, but its README says it runs on the processor there.',
      '**Splitting a song into stems:** {app:ultimate-vocal-remover}. {app:remiqora} splits tracks into four stems inside its own studio.',
      '**Plug-ins inside your music software:** {app:neuralnote} turns a recording into MIDI, {app:neural-amp-modeler} models guitar amps, and {app:izotope-rx} (paid) repairs noise and reverb.',
      '**A sung voice from notes you write:** {app:openutau}.',
      '**Other Mac jobs in the table:** {app:audioghost-ai} removes a sound you describe but installs from GitHub and, according to its site, runs on the processor on a Mac; {app:yovoice} lists macOS 14 or later on Apple silicon; {app:sonible-smarteq} is a paid equalizer plug-in that lists AU.',
      '**Another computer or another rule:** the [Windows list](/power-local-llm/best-local-ai-music-audio-apps-for-windows) and the [open-source list](/power-local-llm/best-local-ai-music-audio-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'remiqora',
      role: 'Free Song Studio With Stems for Apple Silicon Macs',
      bestFor: 'Songs and stems on Apple silicon',
      why: '**Remiqora is a free, MIT-licensed music studio that generates songs and splits tracks into four stems on an Apple silicon Mac.** [The maker’s site](https://remiqora.com) says Macs with Apple silicon get a desktop installer, lists engines such as ACE-Step 1.5 and Stable Audio 3, and says the internet is needed only for the one-time model download; the [README](https://github.com/inikolax/remiqora) describes the desktop app as experimental and says the ACE Music engine runs on MLX with one 4-bit model on a Mac.',
      skip: 'Skip it if you have an Intel Mac, because [the maker’s site](https://remiqora.com) says Intel Macs are not supported, or if you want a signed app: the README says the installers are not signed yet, so macOS asks you to confirm the first launch. It also says a generated track is covered by the licence of the model that made it, so read that licence before you sell anything.',
    },
    {
      slug: 'audiosmith',
      role: 'Free Mac-Only Studio With Music and a Voice Isolator',
      bestFor: 'Music plus voice tools, Mac only',
      why: '**AudioSmith is a free, open-source studio built only for Apple silicon Macs that composes music with ACE-Step 1.5 and separates voices from music.** [The maker’s site](https://actnow.dev/audiosmith) lists macOS 15 or later on an M1 or newer and says every model runs on your Mac’s GPU and works offline once downloaded; the [README](https://github.com/hehehai/AudioSmith) names HTDemucs for the voice isolator and says releases are signed with a Developer ID and notarized.',
      skip: 'Skip it if music is all you need, because speech, voice cloning, dubbing and transcription are also part of the app, or if your Mac is an Intel model or runs macOS 14 or older. The README says its AGPL-3.0 licence covers the app, that model weights keep their own licences (one is non-commercial) and that the app checks the maker’s site for updates once a day. The maker’s site asks for a free account to download; the GitHub release does not.',
    },
    {
      slug: 'ultimate-vocal-remover',
      role: 'Free Stem Splitter With Apple Silicon and Intel Builds',
      bestFor: 'Stems on Apple silicon or Intel',
      why: '**Ultimate Vocal Remover is a free, open-source desktop app that separates a song into parts such as vocals, instrumental, drums and bass.** Its [README](https://github.com/Anjok07/ultimatevocalremovergui) lists one Mac build for an M1 chip or newer (macOS Ventura 13.4 or later) and one for Intel Macs (macOS Monterey 12 or later), plus a start option for running offline.',
      skip: 'Skip it if you want a signed, one-click install: the README says macOS blocks the first launch because the app is not signed with Apple yet and links to an install guide. It also says the MIT licence covers the app code and that each community model keeps its own licence, so check it before you publish stems.',
    },
    {
      slug: 'mirli',
      role: 'Free Studio With Apple Silicon and Intel Installers',
      bestFor: 'Music on an Intel Mac',
      why: '**Mirli is a free app that makes music, sound effects and speech with open-weight models on your own Mac.** Its [README](https://github.com/mirli-ai/soundbox) lists a DMG for Apple silicon and one for Intel Macs, Metal acceleration on Apple silicon and music models such as ACE-Step 1.5 Turbo, and [the maker’s site](https://mirli.app) says it works offline after setup.',
      skip: 'Skip it if you only want music or do not want to read model licences one by one: the README marks some models as limited by revenue or as non-commercial and treats a model whose licence it cannot establish as non-commercial. The site also says the app makes a daily update check that you can turn off in Settings.',
    },
    {
      slug: 'waveprompt',
      role: 'Free Text-to-Music App for Apple Silicon Macs',
      bestFor: 'Loops, vocal phrases and songs from text',
      why: '**WavePrompt is a free app that makes loops, vocal phrases and songs from a text prompt on an Apple silicon Mac.** [The maker’s site](https://www.discodsp.com/waveprompt/) lists macOS 14 or later on an M1 or newer, 16 GB of memory and about 10 GB of free disk, says it works offline after the first model download, and lists WAV, AAC and MIDI files.',
      skip: 'Skip it if you have an Intel Mac or less than 16 GB of memory, because [the maker’s site](https://www.discodsp.com/waveprompt/) says Intel Macs are not supported and asks for 16 GB. The maker says the default YuE2 model’s weights are CC BY-NC 4.0 and the optional models have their own licences, and no licence for the app itself is stated, so read them before you sell a song.',
    },
    {
      slug: 'neuralnote',
      role: 'Free Audio-to-MIDI Plug-In in AU and VST3',
      bestFor: 'Recordings to MIDI in your music software',
      why: '**NeuralNote is a free plug-in that turns a recording into MIDI notes you drag into your music software.** Its [README](https://github.com/DamRsn/NeuralNote) lists AU, VST3 and a standalone app for macOS 11 or later, with separate installers for Apple silicon and Intel Macs that it says are signed and notarized, and Apache-2.0 code.',
      skip: 'Skip it if you want finished sound, because it outputs MIDI notes and not audio. The README says the MuScriptor model weights are CC BY-NC 4.0 and may only be used non-commercially, that Intel Macs use the processor only, and that it goes online only to download models and check for updates.',
    },
    {
      slug: 'neural-amp-modeler',
      role: 'Free Guitar Amp Plug-In in AU and VST3',
      bestFor: 'Guitar amp and pedal models',
      why: '**Neural Amp Modeler is a free, open-source plug-in that uses neural networks to model guitar amps and pedals.** [The maker’s site](https://www.neuralampmodeler.com) calls it a free and open-source amp modeling plugin, and the [plug-in README](https://github.com/sdatkinson/NeuralAmpModelerPlugin) describes a VST3/AudioUnit plug-in for macOS 10.15 or later under the MIT licence.',
      skip: 'Skip it if you do not play an instrument through your Mac: it processes a guitar and does not create music. The README does not name chips, so check the project page for Apple-silicon support before you install.',
    },
    {
      slug: 'izotope-rx',
      role: 'Paid Audio Repair With an Editor and Plug-Ins',
      bestFor: 'Noise and reverb repair',
      why: '**iZotope RX is paid audio-repair software with its own editor and plug-ins.** [iZotope’s documentation](https://docs.izotope.com/rx12/en/dialogue-isolate.html) describes Dialogue Isolate, which separates dialogue from background noise and reverb, as a module in the editor and as a plug-in, and the [RX Advanced release notes](https://izotope.com/pages/release-notes/rx-advanced) list Intel and Apple silicon Macs and the AU, VST3 and AAX plug-in formats.',
      skip: 'Skip it if you want a free tool or need to split a song into stems for remixing: RX is paid, its editions include different tools, and Dialogue Isolate is designed for spoken dialogue. The documentation also lists online, offline and iLok authorization, so check which one you need.',
    },
    {
      slug: 'openutau',
      role: 'Free Editor for Sung Voices on Apple Silicon',
      bestFor: 'Singing voice synthesis',
      why: '**OpenUtau is a free, MIT-licensed editor that makes singing voices from the notes you write.** [The maker’s site](https://www.openutau.com) offers a macOS arm64 DMG and lists DiffSinger support, and the [README](https://github.com/stakira/OpenUtau) describes an open UTAU successor for Windows, macOS and Linux that supports ENUNU AI singers.',
      skip: 'Skip it if you have an Intel Mac, because the site lists only an arm64 build for macOS, or if you want music from a text prompt: you add voicebanks yourself, so read each voicebank’s own terms before you publish a song.',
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
    title: 'Choose by Chip, App or Plug-In, macOS Version and Licence',
    items: [
      '**Check your chip first.** Open About This Mac. The makers state their own limits: Remiqora and AudioSmith list Apple silicon, OpenUtau’s site lists only an arm64 Mac build, and Mirli, Ultimate Vocal Remover and NeuralNote list Intel builds.',
      '**Decide between an app and a plug-in.** Remiqora, AudioSmith, Mirli, Ultimate Vocal Remover and OpenUtau have their own windows; NeuralNote and Neural Amp Modeler run as AU or VST3 plug-ins, and iZotope RX comes as an editor and plug-ins.',
      '**Read the macOS version and signing notes.** AudioSmith lists macOS 15 or later, and the Remiqora and Ultimate Vocal Remover READMEs say macOS asks you to confirm the first launch because the app is not signed yet.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and some local apps also offer optional online services or a daily update check, so read the maker’s page.',
      '**Read the model licence.** An app licence such as MIT does not cover the models the app downloads; read the model’s licence before you publish or sell the output.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Music and Audio Apps for Mac in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged music-audio or stem-separation-cleanup and whose record lists Mac under platforms. It also contains speech, voice-cloning and mixing-plug-in apps whose main job is a different one. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the chip, macOS and plug-in details they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about sound quality, accuracy or speed.',
      'An app is only listed with its own PromptQuorum review, and music software that ships with macOS is not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming a free app means free rights to the result.** The [Remiqora README](https://github.com/inikolax/remiqora) says a generated track is covered by the licence of the model that made it and reports the ACE-Step 1.5 authors’ warning about unintentional copyright infringement through stylistic similarity, [Mirli’s README](https://github.com/mirli-ai/soundbox) marks some models as limited by revenue or non-commercial, and [NeuralNote’s README](https://github.com/DamRsn/NeuralNote) says its MuScriptor weights are non-commercial. A recording you split or repair may also belong to someone else, so check both before you publish or sell anything. This is general information, not legal advice.',
      '**Copying a real person’s voice or an artist’s sound without permission.** [AudioSmith’s site](https://actnow.dev/audiosmith) says to clone a voice only with the person’s consent. Voice, name and likeness rights can differ by country. The pages read for this list describe model licences, and PromptQuorum did not look into what data any model was trained on; the Remiqora README says the licence of the Demucs weights it uses for stems is unclear because part of their training data was research-only. This is general information, not legal advice.',
      '**Installing an Apple silicon app on an Intel Mac.** [Remiqora’s site](https://remiqora.com) says Intel Macs are not supported, [AudioSmith’s site](https://actnow.dev/audiosmith) lists Apple silicon, and [OpenUtau’s site](https://www.openutau.com) lists only an arm64 Mac build, so check your chip under About This Mac first.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the app’s own notes: the [AudioSmith README](https://github.com/hehehai/AudioSmith) lists model downloads, a daily update check and optional cloud providers, and [Mirli’s site](https://mirli.app) mentions a daily update check you can turn off.',
      '**Expecting a plug-in to make sound by itself.** NeuralNote outputs MIDI notes and Neural Amp Modeler processes a guitar you play; for finished music from a prompt, use a generator such as Remiqora.',
      '**Starting a large download before checking memory.** [AudioSmith’s site](https://actnow.dev/audiosmith) lists memory tiers from 8 GB to 24 GB for its model packs, so read each app’s requirements before you download a music model.',
      '**Expecting a quality ranking.** PromptQuorum did not listen-test or benchmark these apps, so nothing here says which one sounds best.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI music generator for a Mac?', a: 'It depends on your chip. Remiqora generates songs on Apple silicon Macs, AudioSmith is a Mac-only studio that composes music with ACE-Step 1.5, and Mirli lists an installer for Intel Macs. Each music model carries its own licence, so check it before you sell a track.' },
      { q: 'Which of these apps work on an Intel Mac?', a: 'Mirli, Ultimate Vocal Remover and NeuralNote list Intel builds. Remiqora’s site says Intel Macs are not supported, AudioSmith lists Apple silicon, and OpenUtau’s site lists only an arm64 Mac build. NeuralNote’s README says it runs on the processor only on Intel Macs.' },
      { q: 'Which Mac apps separate a song into stems?', a: 'Ultimate Vocal Remover is a free, open-source app built for it. Remiqora splits tracks into four stems inside its studio, and AudioSmith’s voice isolator separates voices from music. Check the licence of each model you use.' },
      { q: 'Which of these apps run as plug-ins in my music software?', a: 'NeuralNote lists AU and VST3, Neural Amp Modeler describes a VST3/AudioUnit plug-in, and iZotope RX comes with plug-ins in AU, VST3 and AAX formats. [sonible’s page](https://www.sonible.com/smarteq4) lists AU for its smart:EQ 4 equalizer plug-in, which is paid. Check that your music software supports the format.' },
      { q: 'Can I sell music made with these apps?', a: 'That depends on the model, not only on the app. The READMEs of Remiqora and Mirli say each model has its own licence, and some are limited by revenue or marked non-commercial. Check the licence of the model that made the track; this is general information, not legal advice.' },
      { q: 'Do these apps need a lot of memory or a graphics card on a Mac?', a: 'Some list their needs. AudioSmith’s site names memory tiers for its model packs, NeuralNote’s site says a graphics card only makes transcription faster and names Metal on macOS, and Remiqora’s README says a Mac shows a memory note in place of video memory. Read each maker’s requirements before you download a model.' },
      { q: 'How is this list different from the Mac speech lists?', a: 'This list covers music, stems, audio repair and sung voices. Reading text aloud, dictation and transcription have their own lists, linked under Related Reading.' },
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
      '[Best Local AI Music and Audio Apps for Windows](/power-local-llm/best-local-ai-music-audio-apps-for-windows) and [Best Open-Source Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps-open-source): the sibling lists for Windows and for open-source code.',
      '[Best Local Text-to-Speech Apps for Mac](/power-local-llm/best-local-tts-mac), [Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps) and [Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac): the neighbour lists for speech jobs on the Mac.',
      '[Best Local Subtitle and Dubbing Apps for Mac](/power-local-llm/best-local-subtitle-dubbing-apps-for-mac) and [Best Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps): the neighbour lists for video work.',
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
  slug: 'best-local-ai-music-audio-apps-for-mac',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-music-audio-apps',
  roundup: { cats: ['music-audio', 'stem-separation-cleanup'], plat: 'mac', exclude: ['minuspod', 'subwave'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
