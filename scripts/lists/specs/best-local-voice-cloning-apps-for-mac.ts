import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-voice-cloning-apps-for-mac/de'
import { copy as fr } from './best-local-voice-cloning-apps-for-mac/fr'
import { copy as ja } from './best-local-voice-cloning-apps-for-mac/ja'
import { copy as zh } from './best-local-voice-cloning-apps-for-mac/zh'
import { copy as es } from './best-local-voice-cloning-apps-for-mac/es'
import { copy as pt } from './best-local-voice-cloning-apps-for-mac/pt'
import { copy as ar } from './best-local-voice-cloning-apps-for-mac/ar'
import { copy as ko } from './best-local-voice-cloning-apps-for-mac/ko'

// Sub-list of best-local-voice-cloning-apps (wave 3): "which voice cloning app should I pick on a Mac?"
// Picks chosen for the Mac: chip (Apple silicon vs Intel), macOS version, install route, consent and watermark wording of the maker; each verified on the maker's own page on 2026-12-26.
// Voice cloning safety: every locale carries the neutral consent / personality rights / deepfake sentence (general information, not legal advice); no step-by-step help for impersonation or fraud.
export const en: ListCopy = {
  title: 'Best Local Voice Cloning Apps for Mac: 8 Picks for Cloning a Voice on Your Own Mac',
  seoTitle: 'Best Voice Cloning Apps for Mac: 8 Local Picks to Try',
  metaDescription: 'Eight voice cloning apps that run on a Mac: AudioSmith, Vocello, Voicebox, VoiceStudio, Mimvox and more. Chip, macOS, price, licence and consent notes.',
  twitterDescription: 'Which voice cloning app should you pick on a Mac? Eight apps that clone a voice and speak in it on your own Mac, by chip, macOS version and job, with facts from the app records.',
  intro: 'Eight apps cover the main ways to clone a voice on a Mac: {app:audiosmith}, {app:vocello}, {app:voicebox}, {app:voicestudio}, {app:mimvox}, {app:mirli}, {app:applio} and {app:ebook2audiobook}. This page is for Mac owners, so it sorts them by chip, macOS version and install route; the [voice cloning list for every device](/power-local-llm/best-local-voice-cloning-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged voice cloning.',
  audience: 'Mac owners who want to clone their own voice, or a voice whose owner has given permission, and generate speech in it on the Mac instead of in an online cloning service',
  readTime: '8 min read',
  primaryTerm: 'voice cloning apps for Mac',
  targetKeywords: ['voice cloning app mac', 'voice cloning software mac', 'local voice cloning mac', 'clone my voice on mac', 'free voice cloning mac', 'voice cloning apple silicon', 'offline voice cloning mac', 'open source voice cloning mac'],
  leadAnswerBlock: '**AudioSmith is a free voice studio built only for Macs (macOS 15 or later, Apple silicon), and Vocello covers Apple silicon Macs and iPhones. Mirli and ebook2audiobook list Intel Mac builds. Clone only a voice you own or have permission to use.**',
  quickAnswer: {
    question: 'Which voice cloning app should I pick on a Mac?',
    answer: 'Check your chip and macOS version first, then what you start with. AudioSmith is the Mac-only studio for macOS 15 or later on Apple silicon, Vocello is the native pick for macOS 26 and the iPhone, and Voicebox and VoiceStudio are studios that also run on a PC. Mirli and ebook2audiobook list Intel Mac builds, Mimvox is built for cloning your own voice, and Applio changes a recording into another voice. Clone only a voice you own or have permission to use.',
    bullets: [
      'Mac-only studio on Apple silicon, macOS 15 or later: AudioSmith (free, AGPL-3.0).',
      'Apple silicon on macOS 26, plus an iPhone: Vocello (freemium, MIT licence).',
      'An Intel Mac: Mirli or ebook2audiobook (both free); Voicebox only in older releases.',
      'Your own voice for audiobooks and dubbing: Mimvox. Recorded audio into another voice: Applio.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Mac voice cloning apps are picked by chip, macOS version, install route and job, with price, platforms and licence read from each app’s directory record.',
    plain: 'Voice cloning learns a voice from a reference recording so that an app can speak new text in it. On a Mac, “local” means the app generates the voice on your own Mac, although most apps download their voice models once and some can use online engines, so check the Runs column. Cloning a real person’s voice needs that person’s consent, and laws on voice, personality rights and deepfakes differ by country; this is general information, not legal advice.',
    items: [
      'Mac-only studio for Apple silicon: {app:audiosmith} (free). Native pick for macOS 26 and the iPhone: {app:vocello} (freemium).',
      'Studios that also run on a PC: {app:voicebox} (free) and {app:voicestudio} (freemium, adds video dubbing and voice design).',
      'An Intel Mac: {app:mirli} or {app:ebook2audiobook} (both free). Your own voice: {app:mimvox} (free for personal use, paid for commercial work).',
      'Recorded audio into another voice: {app:applio} (free).',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about how closely a cloned voice matches the original or how fast it is made.',
    ],
  },
  which: {
    title: 'Pick by Chip and macOS Version First, Then by What You Start With',
    text: '**Check your Mac’s chip and macOS version first, then choose by what you start with: typed text, a recording or a book.** This page covers the Mac only; the [voice cloning list for every device](/power-local-llm/best-local-voice-cloning-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**An Apple silicon Mac on macOS 15 or later, with a studio built only for the Mac:** {app:audiosmith}. **macOS 26, or a Mac and an iPhone together:** {app:vocello}.',
      '**One studio you can also install on a PC:** {app:voicebox} (free) or {app:voicestudio} (freemium, adds video dubbing and voice design).',
      '**An Intel Mac:** {app:mirli}, whose README lists a separate Intel DMG, or {app:ebook2audiobook}, whose README lists Intel and Apple silicon Macs. The table also lists {app:izwi} and {app:yovoice}, which their READMEs describe for Apple silicon.',
      '**Your own voice for audiobooks and dubbed video:** {app:mimvox}.',
      '**Turning a recording into another voice:** {app:applio}.',
      '**Another device or condition:** the [Windows](/power-local-llm/best-local-voice-cloning-apps-for-windows) and [open-source](/power-local-llm/best-local-voice-cloning-apps-open-source) voice cloning lists. To read text aloud in a stock voice on a Mac, see [Best Local Text-to-Speech Apps for Mac](/power-local-llm/best-local-tts-mac).',
    ],
  },
  picks: [
    {
      slug: 'audiosmith',
      role: 'Free Mac-Only Voice Studio With a Consent Step',
      bestFor: 'Mac-only studio, macOS 15 or later',
      why: '**AudioSmith is a free, open-source voice studio built only for the Mac: it speaks text, clones a voice from a recording and dubs video.** According to its [README](https://github.com/hehehai/AudioSmith) it needs macOS 15 or later on Apple silicon, installs from a DMG and works offline once its models are downloaded. The README also says cloning needs consent, that a recorded consent statement marks a voice as your own, and that an AudioSeal watermark is on by default.',
      skip: 'Skip it if you use Windows or Linux, because the README describes only a macOS app, or if you want a permissive licence: the app is AGPL-3.0, and the README says model weights keep their own licences, one of them non-commercial. It also says 8 GB runs the Fast pack and recommends 16 GB.',
    },
    {
      slug: 'vocello',
      role: 'Native Voice Studio for Apple Silicon Macs and iPhones',
      bestFor: 'macOS 26, Mac and iPhone',
      why: '**Vocello is an MIT-licensed voice studio for Apple silicon Macs and iPhones that speaks scripts, designs voices and clones a voice from a short clip.** Its [README](https://github.com/PowerBeef/Vocello) says the Mac app installs from a DMG and the iPhone app from the App Store, and that it asks you once to confirm you have permission and marks every take with an inaudible AudioSeal watermark.',
      skip: 'Skip it if your Mac runs an older macOS: [the maker’s website](https://vocello.vercel.app) says it needs macOS 26 on Apple silicon with 8 GB of memory, and that exporting cloned-voice audio on the iPhone needs an optional one-time purchase.',
    },
    {
      slug: 'voicebox',
      role: 'Free Studio With Several Engines, Also for a PC',
      bestFor: 'Apple silicon Mac that shares a studio with a PC',
      why: '**Voicebox is a free voice studio that clones a voice from a short sample with several speech engines and runs on Mac, Windows and Linux.** Its [README](https://github.com/jamiepine/voicebox) lists a DMG for Apple silicon that uses MLX on the Mac’s GPU, and a global-hotkey dictation mode with auto-paste that uses the macOS accessibility permission.',
      skip: 'Skip it if you have an Intel Mac: the README says version 0.7 is the last release with an Intel macOS build, and that the optional OmniVoice engine is non-commercial and not available on Intel Macs. It also says the source is MIT while the desktop binaries are GPL-3.0.',
    },
    {
      slug: 'voicestudio',
      role: 'Studio With Dubbing, Voice Design and a Homebrew Install',
      bestFor: 'Cloning plus video dubbing',
      why: '**VoiceStudio is a voice studio that clones a voice from a clean reference recording, designs a voice from a description and dubs video, all on the Mac.** Its [README](https://github.com/debpalash/voicestudio) names macOS 13.3 or later on Apple silicon, installation with Homebrew, a DMG or a one-command installer, and a core app that needs no account.',
      skip: 'Skip it if you have an Intel Mac and want local engines: the README gives Intel Macs only a limited remote backend. The app is AGPL-3.0, the README calls the default OmniVoice weights non-commercial, and a separate Pro build carries a commercial licence.',
    },
    {
      slug: 'mimvox',
      role: 'Clone Your Own Voice for Speech, Audiobooks and Dubbing',
      bestFor: 'Your own voice on Apple silicon',
      why: '**Mimvox is a desktop app built to clone your own voice and use it for speech, audiobooks and video dubbing, free for personal use.** [Its page](https://hevlich.com/mimvox) lists macOS on Apple silicon with a DMG, says the first start downloads the speech engine and your chosen models, which it sizes in tens of gigabytes, and says the app runs on your computer and needs no account.',
      skip: 'Skip it if you have an Intel Mac or need free commercial work: the page says Intel Macs are not supported and that commercial use needs a one-time commercial licence. It says to record only yourself or someone who has clearly agreed.',
    },
    {
      slug: 'mirli',
      role: 'Studio for Voices, Music and Sound Effects With an Intel Mac Build',
      bestFor: 'Intel Macs, voices plus music',
      why: '**Mirli is a free studio that speaks text, clones a voice from up to five clips of one speaker and also makes music and sound effects.** Its [README](https://github.com/mirli-ai/soundbox) lists separate DMG builds for Apple silicon and Intel Macs, says it works offline once model weights are downloaded, and tells users to clone only voices they have permission to use.',
      skip: 'Skip it if you want a studio built only for cloning, because music and sound effects are a large part of it. The README says the app is MIT but each model weight carries its own licence, and that without a dedicated GPU it works slowly.',
    },
    {
      slug: 'applio',
      role: 'Voice Conversion and Custom Voice Models',
      bestFor: 'Turning a recording into another voice',
      why: '**Applio is a free, MIT-licensed voice conversion tool that turns recorded audio into another voice and lets you train your own voice model from a dataset.** [Its website](https://applio.org) lists Windows, macOS and Linux, a standalone desktop app or a web interface, and a realtime workspace for changing your voice as you speak.',
      skip: 'Skip it if you only want to type text and hear it in a voice cloned from a short clip, because Applio converts audio. Its [README](https://github.com/IAHispano/Applio) does not state Mac chips or macOS versions, and says users must respect copyright, intellectual property and privacy rights. The README also points to a [Terms of Use file](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) that you should read before commercial use.',
    },
    {
      slug: 'ebook2audiobook',
      role: 'E-Books Read in a Voice From Your Own Audio File',
      bestFor: 'Audiobooks on an Intel or Apple silicon Mac',
      why: '**ebook2audiobook is a free, Apache-2.0 tool that turns e-books into audiobooks and can use your own voice file as the reference.** Its [README](https://github.com/DrewThomasson/ebook2audiobook) lists macOS on both Intel and Apple silicon, a launcher script, a web interface or a headless command line, and about 1 to 5 minutes as the ideal length of the voice file.',
      skip: 'Skip it if you want a quick studio for short scripts: it is built around books, and the README says modern speech engines are very slow on a CPU. The README’s legal notice covers e-books, so consent for a cloned voice is your own responsibility.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Install Route and Consent',
    items: [
      '**Decide whose voice you clone before you pick an app.** Your own voice is the simple case; for anyone else, get their permission first. The pages of AudioSmith, Vocello, VoiceStudio, Mimvox and Mirli all ask for consent or permission before you clone a voice.',
      '**Check your chip and macOS version.** AudioSmith lists macOS 15 or later on Apple silicon, VoiceStudio macOS 13.3 or later on Apple silicon and Vocello macOS 26 on Apple silicon; only Mirli and ebook2audiobook name an Intel Mac build without a version limit.',
      '**Check memory and the first download.** AudioSmith’s README says 8 GB runs its Fast pack and recommends 16 GB, Vocello lists 8 GB with 16 GB advised for long projects, and Mimvox’s page says its first start downloads the speech engine and your chosen models; these are the makers’ statements, not a measure of speed.',
      '**Decide what you start with.** Cloning learns a voice from a clip and speaks typed text (AudioSmith, Vocello, Voicebox, Mimvox), conversion changes an existing recording (Applio), and voice design builds a voice from a description (VoiceStudio, Vocello).',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and local apps still download models first; AudioSmith’s README lists its update check, model downloads and any cloud provider you set up as the cases that need a connection.',
      '**Read the licence of the voice model, not only the app.** An app can be open source while a model is not: AudioSmith’s README says model weights keep their own licences, and Mirli’s README says the app is MIT but each model carries its own. An app with no update for more than three months also carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Mac Voice Cloning Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged voice cloning and whose record lists Mac under platforms. It also contains apps whose main job is a different one, such as studios that add music or dubbing, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the voice models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the chip and macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how closely a cloned voice matches the original, how natural it sounds or how fast it is made.',
      'An app is only listed with its own PromptQuorum review, and the Mac’s built-in speech features are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Cloning a real person’s voice without that person’s consent.** Clone only your own voice or one whose owner has agreed; laws on voice, personality rights and deepfakes differ by country, and platforms have their own rules for synthetic voices, so check both before you publish. This is general information, not legal advice, and PromptQuorum makes no claim that any app on this list prevents misuse.',
      '**Installing an app for a newer macOS or another chip.** Vocello’s README asks for macOS 26 on Apple silicon, AudioSmith’s for macOS 15 or later on Apple silicon, and Izwi’s README and Mimvox’s page say there is no Intel Mac build; check Apple menu > About This Mac first.',
      '**Treating a watermark as a safeguard.** AudioSmith’s and Vocello’s READMEs say their output carries an AudioSeal watermark, but that describes a feature, not a guarantee, so you stay responsible for labelling synthetic audio where the law or a platform requires it.',
      '**Assuming a free app means free commercial use.** App licence and model licence are separate: AudioSmith’s and VoiceStudio’s READMEs name model weights that are non-commercial, and Mimvox’s page says commercial work needs a commercial licence.',
      '**Picking a cloning app when you need conversion, or the other way round.** Applio changes a recording into another voice, while AudioSmith, Vocello, Voicebox and Mimvox speak text you type in a cloned voice.',
      '**Assuming “local” means no network use at all.** Check the Runs column: models are downloaded once, AudioSmith lists an update check and optional cloud providers as the cases that need a connection, and apps with optional online engines are marked Hybrid.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best voice cloning app for Mac?', a: 'It depends on your chip, your macOS version and what you start with. AudioSmith is the Mac-only studio for macOS 15 or later on Apple silicon, Vocello is the native pick for macOS 26 and the iPhone, and Voicebox is the free studio that also runs on a PC. This list compares chips, macOS versions, price and licence, not how closely a clone sounds like the original.' },
      { q: 'Which of these voice cloning apps work on an Intel Mac?', a: 'Fewer than on Apple silicon. Mirli’s README lists a separate Intel DMG, and ebook2audiobook’s README lists macOS on both Intel and Apple silicon. Voicebox’s README says version 0.7 is the last release with an Intel macOS build, VoiceStudio’s README gives Intel Macs a limited remote backend, and Vocello, AudioSmith, Izwi and Mimvox name Apple silicon.' },
      { q: 'Is it legal to clone someone else’s voice?', a: 'It depends on the country, the purpose and whether the person agreed, so get permission first and check the law where you live. Voice, personality rights and deepfakes are treated differently from place to place, and platforms may have their own rules for synthetic voices. AudioSmith’s README says cloning needs consent, VoiceStudio’s README says to clone a voice only with its owner’s permission, and [Voicebox’s responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md) puts the legal responsibility on the user. This is general information, not legal advice, and PromptQuorum does not claim that any app prevents misuse.' },
      { q: 'Which macOS version and how much memory do I need?', a: 'It depends on the app, and the makers state their own limits. Vocello’s website asks for macOS 26 on Apple silicon with 8 GB of memory, AudioSmith’s README asks for macOS 15 or later on Apple silicon and says 8 GB runs its Fast pack, and VoiceStudio’s README names macOS 13.3 or later. Check each page before you download large models.' },
      { q: 'Which of these apps are free, and can I use the audio commercially?', a: 'AudioSmith, Voicebox, Mirli, Applio and ebook2audiobook are listed as free; Vocello, VoiceStudio and Mimvox are freemium. Commercial use depends on the licence of each voice model as well as the app: AudioSmith’s and VoiceStudio’s READMEs name non-commercial weights, and Mimvox’s page says paid work needs a commercial licence. Read them before you publish; this is general information, not legal advice.' },
      { q: 'Do these Mac apps ask for consent or mark the audio?', a: 'Some say so, and they differ. AudioSmith’s README describes a recorded consent statement and an AudioSeal watermark that is on by default, Vocello’s README says it asks you once to confirm permission and marks every take with an inaudible AudioSeal watermark, and Mimvox’s page asks you to record only yourself or someone who has clearly agreed. These are the makers’ statements; PromptQuorum did not check how they work.' },
      { q: 'How do I install these apps, and are they in the Mac App Store?', a: 'The maker pages read for this list describe a DMG download for AudioSmith, Vocello, Mimvox, Mirli and Voicebox, Homebrew, a DMG or a one-command installer for VoiceStudio, and a launcher script for ebook2audiobook. Vocello’s README names the App Store for the iPhone app only, and none of the pages mentions the Mac App Store for the Mac app. Store listings change, so open the page linked in each pick.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[AudioSmith README](https://github.com/hehehai/AudioSmith): macOS requirement, licence, consent statement, watermark and install route.',
      '[Vocello README](https://github.com/PowerBeef/Vocello) and [Vocello website](https://vocello.vercel.app): macOS and iPhone requirements, permission prompt, watermark and purchase.',
      '[Voicebox README](https://github.com/jamiepine/voicebox) and [Voicebox responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md): Mac builds, licences and user responsibility.',
      '[VoiceStudio README](https://github.com/debpalash/voicestudio): macOS requirement, Intel Mac note, install routes, licence and consent note.',
      '[Mimvox page](https://hevlich.com/mimvox): platforms, Intel Mac note, personal and commercial licence, first-start download and consent note.',
      '[Mirli README](https://github.com/mirli-ai/soundbox), [Applio website](https://applio.org), [Applio README](https://github.com/IAHispano/Applio) and [ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook): Mac builds, licences and notices.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps): the parent list with picks for every device and job.',
      '[Best Local Voice Cloning Apps for Windows](/power-local-llm/best-local-voice-cloning-apps-for-windows) and [Open-Source Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps-open-source): the sibling lists for a PC and for open-source licences.',
      '[Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps) and [Best Local TTS Engine for Mac](/power-local-llm/best-local-tts-mac): the pages for reading text aloud in a stock voice.',
      '[Local TTS and Voice Cloning Licences](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts): which engines allow commercial use.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the page for subtitles and dubbed video.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Voice cloning', 'macOS', 'Speech synthesis'],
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
  slug: 'best-local-voice-cloning-apps-for-mac',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-voice-cloning-apps',
  roundup: { cats: ['voice-cloning'], plat: 'mac', exclude: ['xtts-v2', 'vieneu-tts'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
