import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-music-audio-apps-open-source/de'
import { copy as fr } from './best-local-ai-music-audio-apps-open-source/fr'
import { copy as ja } from './best-local-ai-music-audio-apps-open-source/ja'
import { copy as zh } from './best-local-ai-music-audio-apps-open-source/zh'
import { copy as es } from './best-local-ai-music-audio-apps-open-source/es'
import { copy as pt } from './best-local-ai-music-audio-apps-open-source/pt'
import { copy as ar } from './best-local-ai-music-audio-apps-open-source/ar'
import { copy as ko } from './best-local-ai-music-audio-apps-open-source/ko'

// Sub-list of best-local-ai-music-audio-apps (wave 2): "which open-source local music or audio app, and what does its licence cover?"
// Eight picks chosen by licence: each licence was read on the maker's repository on 2026-12-26 (GitHub licence file, not only the record label).
// AudioGhost (MIT app, Meta SAM License for the models) and Mirli (MIT, model weights carry their own licences) are in the table through `include` because their record labels do not match the plain-licence filter; MinusPod (podcast ad cutter) is excluded.
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Music and Audio Apps: 9 Picks by Licence and What It Covers',
  seoTitle: 'Best Open-Source Local AI Music and Audio Apps: 9 Picks',
  metaDescription: 'Nine open-source local AI music and audio apps, from Ultimate Vocal Remover to Remiqora and Mirli. Licence, what it covers, platforms and price.',
  twitterDescription: 'Which open-source local AI app should you pick for music, stems or audio repair? Nine apps by licence and what the licence covers, with platforms and price from the app records.',
  intro: 'Nine apps cover open-source local AI music and audio: {app:ultimate-vocal-remover}, {app:vocal2midi}, {app:remiqora}, {app:mirli}, {app:audiosmith}, {app:yovoice}, {app:neuralnote}, {app:neural-amp-modeler} and {app:openutau}. This list sorts by licence and by what the licence covers, because an open-source app licence usually covers the app code and not the models the app downloads. The [list for every device](/power-local-llm/best-local-ai-music-audio-apps) has the wider spread. Price, platforms and last update come from each app’s directory record, and the table at the end lists all {N} free apps tagged music-audio or stem-separation-cleanup that carry an open-source licence.',
  audience: 'Users who want music, stem and audio apps with published source code and want to know which licence covers what',
  readTime: '7 min read',
  primaryTerm: 'open-source local AI music apps',
  targetKeywords: ['open source ai music generator', 'open source stem separation', 'open source ai music app offline', 'free open source vocal remover', 'open source ai audio tools', 'open source guitar amp plugin', 'open source singing voice synthesis', 'local ai music generator licence'],
  leadAnswerBlock: '**Start with Ultimate Vocal Remover for stems: its MIT licence covers the app code, and each model keeps its own licence. Remiqora, Mirli and YoVoice generate music, and each model they download has its own terms, so read them before you sell a track.**',
  quickAnswer: {
    question: 'What is the best open-source local AI music app?',
    answer: 'It depends on the job and on the model licences. Ultimate Vocal Remover splits stems under an MIT code licence, Remiqora, Mirli and YoVoice generate music, AudioSmith is AGPL-3.0, NeuralNote and Neural Amp Modeler are plug-ins, and OpenUtau makes sung voices.',
    bullets: [
      'Stems: Ultimate Vocal Remover (free, MIT licence for the app code; each model keeps its own licence).',
      'Songs: Remiqora (MIT) and Mirli (MIT) on Windows and Mac, and YoVoice (Apache-2.0); each model they download has its own terms.',
      'A copyleft licence: AudioSmith (AGPL-3.0), for Apple silicon Macs only.',
      'Plug-ins: NeuralNote (Apache-2.0 code; its MuScriptor weights are CC BY-NC 4.0) and Neural Amp Modeler (MIT).',
      'A sung voice from notes you write: OpenUtau (MIT); each voicebank has its own terms.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine open-source local AI music and audio apps are picked by licence, with what the licence covers, platforms and price read from the makers’ repositories and the app records.',
    plain: 'Open source here means the app’s code is published under a licence such as MIT, Apache-2.0 or AGPL-3.0. That licence covers the code; the AI models an app downloads, and the music it makes, can have different terms. Some apps also offer online options, so check the Runs column.',
    items: [
      'Split stems: {app:ultimate-vocal-remover}, MIT licence for the code, with each model under its own licence.',
      'Generate songs: {app:remiqora}, {app:mirli} and {app:yovoice}; read each model’s terms before you sell a track.',
      'A copyleft choice: {app:audiosmith} (AGPL-3.0, Apple silicon Mac).',
      'Plug-ins: {app:neuralnote} (audio to MIDI) and {app:neural-amp-modeler} (guitar amps); a sung voice from notes you write: {app:openutau}.',
      'Open-source speech apps (text to speech, voice cloning) are different jobs and have their own lists.',
    ],
  },
  which: {
    title: 'Which App for Which Licence Question',
    text: '**Decide what the licence has to allow, then pick by job.** Each line below names the app to try first, and the [list for every device](/power-local-llm/best-local-ai-music-audio-apps) covers closed-source apps and phones.',
    items: [
      '**Splitting a song into stems:** {app:ultimate-vocal-remover}; its LICENSE file says the MIT licence covers the UVR code only and that each model has its own licence, shown in the Download Center.',
      '**Songs from a text prompt:** {app:remiqora} (MIT; Windows with an NVIDIA card, or Apple silicon Mac), {app:mirli} (MIT; Mac and Windows) or {app:yovoice} (Apache-2.0); each lists models under their own terms.',
      '**A copyleft licence:** {app:audiosmith} (AGPL-3.0), which runs on Apple silicon Macs only.',
      '**Plug-ins inside your music software:** {app:neuralnote} (Apache-2.0 code) turns a recording into MIDI, and {app:neural-amp-modeler} (MIT) models guitar amps.',
      '**A sung voice from notes you write:** {app:openutau} (MIT).',
      '**Other open-source apps in the table:** {app:audioghost-ai} removes a sound you describe; its app is MIT-licensed and Meta’s SAM License covers the model weights.',
      '**Another computer or another rule:** the [Mac list](/power-local-llm/best-local-ai-music-audio-apps-for-mac) and the [Windows list](/power-local-llm/best-local-ai-music-audio-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'ultimate-vocal-remover',
      role: 'Free Stem Splitter Under an MIT Code Licence',
      bestFor: 'Stems, with each model under its own licence',
      why: '**Ultimate Vocal Remover is a free desktop app that separates a song into parts such as vocals, instrumental, drums and bass.** Its [repository](https://github.com/Anjok07/ultimatevocalremovergui) carries an MIT licence, and the LICENSE file says it covers the UVR code only: the libraries UVR runs on and the models it can use belong to their authors and keep their own licences, shown in the Download Center. The README lists Windows 10 and 11 and Mac builds.',
      skip: 'Skip it if you want one licence for the app and every model: the LICENSE file keeps them apart, so check each model’s licence in the Download Center before you publish stems.',
    },
    {
      slug: 'remiqora',
      role: 'Free Song Studio With an MIT Licence and Per-Engine Terms',
      bestFor: 'Songs and stems with the engine licences listed',
      why: '**Remiqora is a free music studio that generates songs and splits tracks into four stems, and its code is MIT-licensed.** The [repository](https://github.com/inikolax/remiqora) carries the MIT licence, and its README lists the licence of each engine it uses, for example ACE-Step 1.5 with MIT code and weights, and describes an experimental desktop app for Windows (NVIDIA RTX 20-series or newer) and Apple silicon Macs.',
      skip: 'Skip it if you want one licence for everything: the README lists other engines under other terms, such as YuE2 weights under CC BY-NC 4.0 with the creator’s permission, the ACE Music Community License and Stability’s Community License for Stable Audio 3. It also says a generated track is covered by the licence of the model that made it, and that the Demucs author calls the licence of its pretrained weights unclear because part of the training data was research-only.',
    },
    {
      slug: 'mirli',
      role: 'Free Studio With an MIT Licence and Flagged Model Terms',
      bestFor: 'Music, effects and speech on Mac and Windows',
      why: '**Mirli is a free app, MIT-licensed on GitHub, that makes music, sound effects and speech with open-weight models on your own computer.** Its [README](https://github.com/mirli-ai/soundbox) lists installers for Mac and for Windows 10 and 11 (x64), and [the maker’s site](https://mirli.app) says it works offline after setup.',
      skip: 'Skip it if you need every model to allow commercial use: the README marks some models as limited by revenue or as non-commercial and treats a model whose licence it cannot establish as non-commercial. The site also says the app makes a daily update check that you can turn off in Settings.',
    },
    {
      slug: 'audiosmith',
      role: 'Free Apple Silicon Studio Under AGPL-3.0',
      bestFor: 'A copyleft-licensed music and voice studio',
      why: '**AudioSmith is a free studio for Apple silicon Macs under the AGPL-3.0, a copyleft licence.** Its [repository](https://github.com/hehehai/AudioSmith) carries the AGPL-3.0 licence, and [the maker’s site](https://actnow.dev/audiosmith) says it composes music with ACE-Step 1.5, separates voices from music and runs its models on the Mac’s GPU.',
      skip: 'Skip it if you are on Windows or an Intel Mac, or want a permissive licence: AGPL-3.0 is a copyleft licence, so read its terms before you build on the code. The README says the licence covers the app, that model weights keep their own licences (one is non-commercial), and that the app checks for updates once a day.',
    },
    {
      slug: 'yovoice',
      role: 'Free Voice and Music Studio Under Apache-2.0',
      bestFor: 'Voice, speech and music with the model terms listed',
      why: '**YoVoice is a free desktop studio for speech, voice cloning and music generation under the Apache-2.0 licence.** Its [repository](https://github.com/leemysw/yovoice) carries Apache-2.0, and [the maker’s site](https://yovoice.leemysw.com/en/) lists desktop builds for Windows, macOS and Linux (x64) and names music models such as ACE-Step 1.5, YuE2 and Stable Audio 3.',
      skip: 'Skip it if every model has to allow commercial use: the site lists several model weights as non-commercial (OmniVoice, YuE2, Voxtral, Fish Audio S2 Pro, MuScriptor and Breeze TTS 2) and puts Stable Audio 3 under Stability’s community licence. It says commercial use of the output depends on each model’s licence and on your rights to the reference audio, voice and materials.',
    },
    {
      slug: 'neuralnote',
      role: 'Free Audio-to-MIDI Plug-In With Apache-2.0 Code',
      bestFor: 'A recording turned into MIDI notes',
      why: '**NeuralNote is a free plug-in that turns a recording into MIDI notes inside your music software.** Its [repository](https://github.com/DamRsn/NeuralNote) carries the Apache-2.0 licence, and the README lists a VST3 plug-in and a standalone app for Windows, and AU, VST3 and a standalone app for macOS.',
      skip: 'Skip it if you want finished sound: the output is MIDI notes, not audio. The README says the MuScriptor model weights are CC BY-NC 4.0, which allows non-commercial use only, even though the code is Apache-2.0.',
    },
    {
      slug: 'neural-amp-modeler',
      role: 'Free Guitar Amp Plug-In Under an MIT Licence',
      bestFor: 'Guitar amp and pedal models',
      why: '**Neural Amp Modeler is a free plug-in that uses neural networks to model guitar amps and pedals.** [The maker’s site](https://www.neuralampmodeler.com) calls it a free and open-source amp modeling plugin, and the [plug-in repository](https://github.com/sdatkinson/NeuralAmpModelerPlugin) carries the MIT licence and lists VST3 for Windows 10 or later and VST3 and AudioUnit for macOS.',
      skip: 'Skip it if you want music from a prompt: the plug-in processes a guitar you play. The repository licence covers the plug-in, so check the terms of any amp model file you download from someone else before you share it. The plug-in README points to pre-built installers from Gateway, a fork on the maker’s site; this page did not check Gateway’s licence.',
    },
    {
      slug: 'openutau',
      role: 'Free Singing Voice Editor Under an MIT Licence',
      bestFor: 'Singing voice synthesis',
      why: '**OpenUtau is a free editor that makes singing voices from the notes you write.** Its [repository](https://github.com/openutau/OpenUtau) carries the MIT licence, and [the maker’s site](https://www.openutau.com) offers Windows installers (x64 and arm64) and a Mac arm64 DMG and lists DiffSinger support.',
      skip: 'Skip it if you want music from a text prompt: you add voicebanks yourself, and each voicebank has its own terms, so read them before you publish a song.',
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
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by What the Licence Covers, the Model Terms and the Platform',
    items: [
      '**Read what the licence covers.** An app licence such as MIT, Apache-2.0 or AGPL-3.0 covers the app code. The Ultimate Vocal Remover LICENSE file says so in as many words, and the models that Remiqora, Mirli, YoVoice and AudioGhost download carry their own licences.',
      '**Know the licence family.** MIT and Apache-2.0 are permissive licences and AGPL-3.0, used by AudioSmith, is a copyleft licence. Read the licence text in each repository; this page does not interpret it.',
      '**Check the model terms before you sell output.** Remiqora says a generated track is covered by the licence of the model that made it, Mirli marks some models as limited by revenue or non-commercial, YoVoice lists several weights as non-commercial, and NeuralNote’s MuScriptor weights are CC BY-NC 4.0.',
      '**Check platform and plug-in format.** AudioSmith runs on Apple silicon Macs only, Remiqora needs Windows with an NVIDIA RTX 20-series card or newer, or an Apple silicon Mac, and Neural Amp Modeler lists VST3 on Windows and VST3 and AudioUnit on macOS. Windows has no AU format.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and some local apps also offer optional online services, a daily update check or a separate cloud version, so read the maker’s page.',
      '**Look at the update date.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Music and Audio Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged music-audio or stem-separation-cleanup, is free and carries an open-source licence in its record; AudioGhost and Mirli are added by hand because their records name a separate licence for the model weights. It also contains apps whose main job is a different one. The records, not PromptQuorum tests, give licence and platform, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app downloads carry their own licences.',
      'The picks follow each maker’s repository, README or website, linked in the picks, and the licence of each pick was read on its repository page, not only in the record. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about sound quality, accuracy or speed.',
      'An app is only listed with its own PromptQuorum review. Open source here means a free app whose repository carries a plain open-source licence; freemium and source-available apps are not listed as open source. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming an open-source licence covers the models.** The [Ultimate Vocal Remover LICENSE](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/LICENSE) says it covers the UVR code only and that each model keeps its own licence, the [Remiqora README](https://github.com/inikolax/remiqora) lists the licence of each engine, and the [NeuralNote README](https://github.com/DamRsn/NeuralNote) says its MuScriptor weights are CC BY-NC 4.0 although the code is Apache-2.0.',
      '**Assuming a free app means free rights to the result.** The Remiqora README says a generated track is covered by the licence of the model that made it and reports the ACE-Step 1.5 authors’ warning about unintentional copyright infringement through stylistic similarity, [Mirli’s README](https://github.com/mirli-ai/soundbox) marks some models as limited by revenue or non-commercial, and [YoVoice’s site](https://yovoice.leemysw.com/en/) says commercial use depends on each model’s licence and on your rights to the reference audio and voice. A recording you split may also belong to someone else, so check both before you publish or sell anything. This is general information, not legal advice.',
      '**Copying a real person’s voice or an artist’s sound without permission.** YoVoice’s site says to make sure you hold the necessary rights to the reference audio, voice and materials before commercial use. Voice, name and likeness rights can differ by country. The pages read for this list describe model licences, and PromptQuorum did not look into what data any model was trained on; the Remiqora README says the licence of the Demucs weights it uses for stems is unclear because part of their training data was research-only. This is general information, not legal advice.',
      '**Treating AGPL-3.0 like MIT.** [AudioSmith’s repository](https://github.com/hehehai/AudioSmith) carries the AGPL-3.0, a copyleft licence, so read its terms before you build on the code. This is general information, not legal advice.',
      '**Assuming “local” means nothing goes online.** Check the Runs column and the app’s own notes: Mirli’s site and the AudioSmith README mention a daily update check, and the [AudioGhost README](https://github.com/0x0funky/audioghost-ai) describes a separate AudioGhost Cloud that runs in the browser on the maker’s GPUs.',
      '**Expecting a quality ranking.** PromptQuorum did not listen-test or benchmark these apps, so nothing here says which one sounds best.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source local AI music generator?', a: 'It depends on your computer and the licence you need. Remiqora (MIT) lists Windows with an NVIDIA card or an Apple silicon Mac, Mirli (MIT) lists Mac and Windows, and YoVoice (Apache-2.0) lists Windows and macOS. Each music model carries its own licence, so check it before you sell a track.' },
      { q: 'Which open-source apps separate a song into stems?', a: 'Ultimate Vocal Remover is a free app built for it, with an MIT licence for the code and a separate licence for each model. Remiqora splits tracks into four stems inside its studio, and AudioSmith separates voices from music. The Remiqora README says the licence of the Demucs weights it uses is unclear, so check the licence of each model you use.' },
      { q: 'Does an open-source licence mean I can sell the music?', a: 'No, not by itself. The licence covers the app code, and the model that made the track has its own terms: Remiqora says a generated track is covered by the licence of the model that made it, and Mirli and YoVoice list models as non-commercial or limited by revenue. This is general information, not legal advice.' },
      { q: 'Which of these apps run as plug-ins in my music software?', a: 'Neural Amp Modeler lists VST3 on Windows and VST3 and AudioUnit on macOS, and NeuralNote lists VST3 and a standalone app on Windows and AU, VST3 and a standalone app on macOS. Windows has no AU format, so check that your music software supports the format.' },
      { q: 'What is the difference between MIT, Apache-2.0 and AGPL-3.0?', a: 'MIT and Apache-2.0 are permissive licences, and AGPL-3.0 is a copyleft licence. The licence text in each repository is what applies, and this page does not interpret it; this is general information, not legal advice.' },
      { q: 'How is this list different from the Mac and Windows lists?', a: 'Those lists sort by device, this one sorts by licence and by what the licence covers. Several apps appear on more than one of them because an app can fit a device and a licence question at once.' },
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
      '[Best Local AI Music and Audio Apps for Mac](/power-local-llm/best-local-ai-music-audio-apps-for-mac) and [Best Local AI Music and Audio Apps for Windows](/power-local-llm/best-local-ai-music-audio-apps-for-windows): the sibling lists for each computer.',
      '[Best Open-Source Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps-open-source), [Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps) and [Best Free and Open-Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): the neighbour lists for speech jobs and for other open-source apps.',
      '[Best Open-Source Local AI Video Editing Apps](/power-local-llm/best-local-ai-video-editing-apps-open-source) and [Best Open-Source Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps-open-source): the neighbour lists for video work.',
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
  slug: 'best-local-ai-music-audio-apps-open-source',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-music-audio-apps',
  roundup: { cats: ['music-audio', 'stem-separation-cleanup'], openSource: true, include: ['audioghost-ai', 'mirli'], exclude: ['minuspod'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
