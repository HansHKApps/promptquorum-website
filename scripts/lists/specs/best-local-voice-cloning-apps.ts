import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-voice-cloning-apps/de'
import { copy as fr } from './best-local-voice-cloning-apps/fr'
import { copy as ja } from './best-local-voice-cloning-apps/ja'
import { copy as zh } from './best-local-voice-cloning-apps/zh'
import { copy as es } from './best-local-voice-cloning-apps/es'
import { copy as pt } from './best-local-voice-cloning-apps/pt'
import { copy as ar } from './best-local-voice-cloning-apps/ar'
import { copy as ko } from './best-local-voice-cloning-apps/ko'

// List #27 (wave 1): voice cloning. Question answered: "which local app do I pick to clone a voice and generate speech in it on my own computer?"
// Differs from best-local-text-to-speech-apps (read text aloud in a stock voice) and from local-tts-voice-cloning-piper-coqui-xtts (engine licences).
// Consent, impersonation and law get a neutral Common Mistakes line, an FAQ and a TL;DR line in every locale (general information, not legal advice).
export const en: ListCopy = {
  title: 'Best Local Voice Cloning Apps: 8 Picks for Cloning a Voice on Your Own Computer',
  seoTitle: 'Best Local Voice Cloning Apps: 8 Picks by Device and Job',
  metaDescription: 'Eight local voice cloning apps compared: Voicebox, VoiceStudio, Mimvox, Vocello, Applio and more. Platforms, price, licence and consent basics.',
  twitterDescription: 'Which local voice cloning app should you pick? Eight apps that clone a voice and speak in it on your own computer or phone, by device and job, with price and licence.',
  intro: 'Eight apps cover the main ways to clone a voice on your own computer: {app:voicebox}, {app:voicestudio}, {app:mimvox}, {app:vocello}, {app:applio}, {app:ebook2audiobook}, {app:izwi} and {app:mirli}. This list tells you which one to pick for your device and your job, whether you want to type text and hear it in a cloned voice, change a recorded voice, narrate a book or call a voice from your own code. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged voice cloning.',
  audience: 'People who want to clone a voice and generate speech in it on their own computer or phone, for their own voice or for a speaker who has given permission, without sending the recordings to an online cloning service',
  readTime: '9 min read',
  primaryTerm: 'local voice cloning apps',
  targetKeywords: ['local voice cloning', 'offline voice cloning', 'best voice cloning app', 'open source voice cloning', 'free voice cloning software', 'clone my voice locally', 'voice cloning app for mac', 'voice cloning on your own computer'],
  leadAnswerBlock: '**Voicebox is a free desktop studio for Mac, Windows and Linux, Vocello clones voices on a Mac and an iPhone, and Mimvox clones your own voice. Applio converts recorded audio into another voice and ebook2audiobook narrates books. Clone only voices you own or have permission to use.**',
  quickAnswer: {
    question: 'Which local app should I pick to clone a voice and generate speech in it?',
    answer: 'It depends on your device and on what you start with. Voicebox is a free desktop studio for Mac, Windows and Linux, VoiceStudio adds video dubbing and voice design, and Vocello covers Apple silicon Macs and iPhones. Mimvox is built for cloning your own voice, Applio changes a recording into another voice, and Izwi and Mirli suit people who want a local voice API or MCP server. Whichever you pick, clone only a voice you own or have permission to use.',
    bullets: [
      'Mac, Windows, Linux, desktop studio: Voicebox (free) or VoiceStudio (freemium, AGPL-3.0).',
      'Mac and iPhone: Vocello (freemium, MIT licence).',
      'Your own voice for audiobooks and dubbing: Mimvox (free for personal use, paid for commercial work).',
      'Recorded audio into another voice: Applio (free, MIT licence). E-books in a voice from your own file: ebook2audiobook (Apache-2.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight voice cloning apps are picked by device and job, with price, platforms and licence read from each app’s directory record.',
    plain: 'Voice cloning learns a voice from a reference recording so that an app can speak new text in it. “Local” means the app generates the voice on your own computer or phone, although most apps download their voice models once and some offer optional online engines, so check the Runs column. Clone only your own voice or one whose owner has given permission; laws and platform rules differ by country, and this is general information, not legal advice.',
    items: [
      'Desktop studio on Mac, Windows or Linux: {app:voicebox} (free) or {app:voicestudio} (freemium, with video dubbing and voice design).',
      'Mac and iPhone: {app:vocello} (freemium). Your own voice for audiobooks and dubbing: {app:mimvox} (free for personal use, paid for commercial work).',
      'Recorded audio into another voice: {app:applio} (free). E-books narrated in a voice from your own file: {app:ebook2audiobook} (free).',
      'A local voice API or MCP server for your own tools: {app:izwi} and {app:mirli} (both free).',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about how closely a cloned voice matches the original or how fast it is made.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by the job first: speaking typed text in a cloned voice, changing a recorded voice, narrating a book or calling a voice from code.** Each line names the app to try first.',
    items: [
      '**A desktop studio to clone a voice and type text for it to speak:** {app:voicebox} (Mac, Windows, Linux) or {app:voicestudio} (adds video dubbing and voice design). The table also lists {app:audiosmith} (Mac only) and {app:yovoice}, which also writes songs.',
      '**Mac and iPhone:** {app:vocello}. On iPhone, its website says exporting cloned-voice audio needs a one-time purchase.',
      '**Your own voice for audiobooks or a dubbed video:** {app:mimvox}. The table also lists {app:pandrator}, an app for Windows and Linux that makes audiobooks, subtitles and dubbed videos.',
      '**Turning a recording into another voice, or changing your voice live:** {app:applio}. It converts audio instead of speaking typed text from a short clip.',
      '**E-books narrated in a voice from your own audio file:** {app:ebook2audiobook}.',
      '**A voice engine behind your own tools:** {app:izwi} (OpenAI-compatible local API) or {app:mirli} (local MCP server, plus music and sound effects). The table also lists the model project {app:fish-speech}, which you run yourself.',
      '**Just reading text aloud in a stock voice:** [Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps) is the page for that.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac), [Windows](/power-local-llm/best-local-voice-cloning-apps-for-windows) and [open-source apps](/power-local-llm/best-local-voice-cloning-apps-open-source).',
    ],
  },
  picks: [
    {
      slug: 'voicebox',
      role: 'Free Desktop Studio for Cloning, Speech and Dictation',
      bestFor: 'Desktop studio on Mac, Windows or Linux',
      why: '**Voicebox is a free desktop voice studio that clones a voice from a short audio sample and speaks your text in it, on Mac, Windows and Linux.** According to its README it bundles several text-to-speech engines, adds Whisper dictation with a global hotkey, and offers a local REST API and an MCP server.',
      skip: 'Skip it if you need dictation that pastes into other apps on Windows or Linux: the README says auto-paste is verified on macOS only. Read its licence section before commercial use, because the README separates source code, installers and model weights, and one optional engine is non-commercial.',
    },
    {
      slug: 'voicestudio',
      role: 'Voice Studio With Dubbing and Voice Design',
      bestFor: 'Cloning plus video dubbing and audiobooks',
      why: '**VoiceStudio is a voice studio that clones a voice from a clean reference recording, designs a voice from a text description and dubs video.** According to its README it also does dictation, transcription and audiobook narration, runs on macOS, Windows and Linux with Android and iPhone previews, and has a local API, a command line and an MCP server.',
      skip: 'Skip it if you want a permissive licence or free commercial use: the README says the app is AGPL-3.0, describes the default OmniVoice weights as non-commercial, and sells a separate Pro build with a commercial licence. The Android and iPhone versions are previews.',
    },
    {
      slug: 'mimvox',
      role: 'Clone Your Own Voice for Speech, Audiobooks and Dubbing',
      bestFor: 'Cloning your own voice on a desktop',
      why: '**Mimvox is a desktop app built to clone your own voice and use it for speech, audiobooks and video dubbing, free for personal use.** According to its page it runs on Windows, Apple silicon Macs and Linux, turns EPUB, DOCX, PDF and other files into audiobooks, and offers a local OpenAI-compatible speech endpoint and an MCP server.',
      skip: 'Skip it if you need free commercial use or an Intel Mac: its page says paid work needs a commercial licence, sold as a one-time payment, and that Intel Macs are not supported. The page also says to clone only your own voice or one whose owner has clearly agreed.',
    },
    {
      slug: 'vocello',
      role: 'Voice Studio for Mac and iPhone',
      bestFor: 'Mac and iPhone, voices generated on the device',
      why: '**Vocello is an MIT-licensed voice studio for Apple silicon Macs and iPhones that speaks scripts, designs voices and clones a voice from a reference clip.** According to its website you record a clip or import a WAV, MP3, AIFF or M4A file, speech is generated on the device after a one-time model download, and a command line tool and MCP access are included.',
      skip: 'Skip it if you use Windows, Linux or Android. Its website says the current Mac app needs macOS 26 on Apple silicon with at least 8 GB of unified memory, and that on iPhone exporting Voice Cloning and Voice Design audio needs a one-time purchase.',
    },
    {
      slug: 'applio',
      role: 'Voice Conversion and Custom Voice Models',
      bestFor: 'Turning recorded audio into another voice',
      why: '**Applio is a free, MIT-licensed voice conversion tool that turns recorded audio into another voice and lets you train your own voice model.** According to its website it runs on Windows, macOS and Linux as a desktop app or a web interface, offers low-latency voice changing, and has text to speech that runs through the voice models.',
      skip: 'Skip it if you only want to type text and hear it in a voice cloned from a short clip: Applio converts audio, and training your own model starts from a dataset of recordings. Its README says users must respect copyright, intellectual property and privacy rights and that the developers are not liable for misuse.',
    },
    {
      slug: 'ebook2audiobook',
      role: 'E-Books Narrated in a Voice From Your Own Audio File',
      bestFor: 'Audiobooks in a cloned or chosen voice',
      why: '**ebook2audiobook is a free, Apache-2.0 tool that turns e-books into audiobooks and can use your own voice file as the reference.** According to its README it runs on Windows, macOS and Linux with a web interface or a headless command line, writes formats such as M4B, MP3 and FLAC, and gives about 1 to 5 minutes as the ideal length of the voice file.',
      skip: 'Skip it if you want to clone a voice for short scripts or need a quick studio: it is built around books. The README says modern speech engines are very slow on a CPU, names some model weights as non-commercial, and says it is meant for legally acquired e-books without DRM.',
    },
    {
      slug: 'izwi',
      role: 'Local Voice Runtime With an OpenAI-Compatible API',
      bestFor: 'Developers who want a local voice API',
      why: '**Izwi is a free, Apache-2.0 voice runtime that transcribes speech, speaks text and clones a voice from a short audio sample, with a desktop app, a web interface, a command line and a server.** According to its README the local API follows the OpenAI format for speech and transcription, so existing OpenAI SDKs work after you change the base URL.',
      skip: 'Skip it if you want a one-click cloning studio or an Intel Mac: the README says there is no Intel Mac build and that the desktop builds are not yet code-signed, so security prompts appear on first launch. It also says several model weights carry their own licences, some non-commercial.',
    },
    {
      slug: 'mirli',
      role: 'Studio for Speech, Cloned Voices, Music and Sound Effects',
      bestFor: 'Voices plus music and sound effects in one studio',
      why: '**Mirli is a free studio that generates speech, cloned or designed voices, music and sound effects with open-weight models.** According to its website it runs on Windows, macOS and Linux and also has a browser version, and a local MCP server lets tools such as Claude Code and Cursor call it.',
      skip: 'Skip it if you want a studio built only for cloning: music and sound effects are a large part of it. Its website says the app is MIT-licensed but the model weights are not, and that several models forbid commercial use.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Decide whose voice you clone before you pick an app.** Your own voice is the simple case; for anyone else, get their permission first. The pages of Mimvox, Vocello and VoiceStudio all say to clone only voices you own or have permission to use.',
      '**Decide what you start with.** Cloning learns a voice from a clip and speaks typed text (Voicebox, Vocello, Mimvox), conversion changes an existing recording (Applio), and voice design builds a voice from a description (VoiceStudio, Vocello, Izwi).',
      '**Start with your device and its hardware.** Vocello covers Apple silicon Macs and iPhones, Mimvox and VoiceStudio run on Windows, macOS and Linux, and the ebook2audiobook README says speech engines are very slow on a CPU; check the Platforms column and each page.',
      '**Check how much reference audio each app asks for.** Voicebox’s README says a few seconds, ebook2audiobook’s README gives about 1 to 5 minutes as ideal, and Mimvox’s page says training a model takes three minutes or more; these are the makers’ statements, not a measure of the result.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and even local apps download voice models first: Vocello’s website says models are a one-time download, and Mimvox’s page says its engine downloads on first start.',
      '**Read the licence of the voice model, not only the app.** An app can be MIT or Apache-2.0 while a model is non-commercial; Mirli’s website says the app is MIT but the model weights are not. Look at the update date as well, because an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Voice Cloning Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged voice cloning. It also contains audiobook tools, dubbing tools and models you run yourself whose main job is a different one, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. The fact lines and the table on this page read them from there.',
      'The picks follow each maker’s website, README or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how closely a cloned voice matches the original, how natural it sounds or how fast it is made.',
      'An app is only listed with its own PromptQuorum review. The picks cover different devices and jobs and are not ranked against each other, and apps with no dated update are shown without a date, which does not mean they have had no update.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Cloning a voice without the speaker’s permission.** Clone only your own voice or one whose owner has agreed; laws on voice, likeness, impersonation and synthetic audio differ by country, and platforms have their own rules for synthetic voices, so check both before you publish. This is general information, not legal advice, and PromptQuorum makes no claim that any app on this list prevents misuse.',
      '**Assuming a free app means free commercial use.** App licence and model licence are separate: the READMEs of VoiceStudio and ebook2audiobook name model weights that are non-commercial, and Mimvox’s page says paid work needs a commercial licence.',
      '**Picking a cloning app when you need conversion, or the other way round.** Applio changes a recording into another voice, while Voicebox, Vocello and Mimvox speak text you type in a cloned voice.',
      '**Reading a sample length or language count as a quality score.** A stated length or count only says what an app accepts or offers; PromptQuorum did not run or benchmark the voices.',
      '**Assuming “local” means no network use at all.** Check the Runs column: Mimvox downloads its engine on first start, Vocello downloads models once, and apps that offer optional online engines are marked Hybrid.',
      '**Ignoring hardware and the update date.** The ebook2audiobook README says modern speech engines are very slow on a CPU, and an app that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local voice cloning app?', a: 'There is no single best one, because it depends on your device and on whether you want to speak typed text in a cloned voice or change a recording. Voicebox is a free desktop studio for Mac, Windows and Linux, Vocello covers Mac and iPhone, and Mimvox is built for cloning your own voice with a free personal tier. This list compares platforms, price, licence and reference audio, not how closely a clone sounds like the original.' },
      { q: 'Is it legal to clone someone else’s voice?', a: 'It depends on the country, the purpose and whether the person agreed, so get permission first and check the law where you live. Voice, likeness and synthetic audio are treated differently from place to place, and platforms may have their own rules for synthetic voices. VoiceStudio’s README says to clone a voice only with its owner’s permission, Vocello’s website limits cloning to voices you own or have permission to use, and Mimvox’s page says to clone only your own voice or one that has clearly agreed. This is general information, not legal advice, and PromptQuorum does not claim that any app prevents misuse.' },
      { q: 'How much audio do I need to clone a voice?', a: 'It depends on the app, and the makers state different lengths. Voicebox’s README says a few seconds of audio, ebook2audiobook’s README gives about 1 to 5 minutes as the ideal length, and Mimvox’s page says training a model takes three minutes or more. These are statements about what the apps accept, not about how the clone sounds; PromptQuorum did not run or benchmark the voices.' },
      { q: 'What hardware do I need to run voice cloning locally?', a: 'It depends on the app and the engine, and a graphics card helps. Vocello’s website lists an Apple silicon Mac with at least 8 GB of unified memory, Mimvox’s page recommends 8 GB of video memory and says it runs several times slower on a CPU, and ebook2audiobook’s README says modern speech engines are very slow on a CPU. VoiceStudio’s README says the app also runs on a CPU, just slower. Check the Platforms and Runs columns and each page before you download large models.' },
      { q: 'What is the difference between voice cloning, voice design and voice conversion?', a: 'Voice cloning learns a voice from a reference recording and then speaks the text you type in it. Voice design creates a new voice from a text description, which VoiceStudio, Vocello and Izwi describe, and voice conversion, as in Applio, changes a recording you already have into another voice. Pick by what you start with: typed text, a description or a recording.' },
      { q: 'Which of these apps are free, and can I use the audio commercially?', a: 'Voicebox, Applio, ebook2audiobook, Izwi and Mirli are listed as free; VoiceStudio, Mimvox and Vocello are freemium. Mimvox’s page says personal use is free and paid work needs a commercial licence, Vocello’s website says exporting Voice Cloning audio on iPhone needs a one-time purchase, and VoiceStudio’s README describes a separate Pro build with a commercial licence. Commercial use also depends on the licence of each voice model, and several READMEs name non-commercial models, so read it before you publish; this is general information, not legal advice.' },
      { q: 'Which apps support my language?', a: 'It differs by app and by engine. Vocello’s website lists ten speech languages, including Japanese and Korean, Voicebox’s README says generation covers 23 languages depending on the engine, and Mimvox’s page lists speech in 70 languages, with one model covering all of them. A language on a list is the maker’s claim, not a measure of how natural the voice sounds, so check the page of the app and the engine for your language.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and none of the links to these apps earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[Voicebox README](https://github.com/jamiepine/voicebox): platforms, engines, reference audio, dictation, API and licence sections.',
      '[VoiceStudio README](https://github.com/debpalash/voicestudio): platforms, features, licence, Pro build and consent note.',
      '[Mimvox page](https://hevlich.com/mimvox): platforms, personal and commercial licence, audiobooks, dubbing, hardware and safety note.',
      '[Vocello website](https://vocello.vercel.app): platforms, voice modes, languages, model download, hardware and purchase.',
      '[Applio website](https://applio.org) and [Applio README](https://github.com/IAHispano/Applio): voice conversion, platforms, licence and terms of use.',
      '[ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook): platforms, voice file length, formats, hardware and legal notice.',
      '[Izwi README](https://github.com/izwi-ai/izwi): platforms, voice cloning, OpenAI-compatible API and model licences.',
      '[Mirli website](https://mirli.app): platforms, features, MCP server and licence.',
      'Table-only mentions: [AudioSmith page](https://actnow.dev/audiosmith), [YoVoice page](https://yovoice.leemysw.com), [Pandrator README](https://github.com/lukaszliniewicz/Pandrator) and [Fish Speech README](https://github.com/fishaudio/fish-speech).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps): the page for reading text aloud in a stock voice.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the page for subtitles and dubbed video.',
      '[Local TTS and Voice Cloning Licences](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts): which engines allow commercial use.',
      '[Local ElevenLabs Alternatives: Piper vs XTTS v2](/power-local-llm/elevenlabs-vs-local-tts-piper-xtts): two local engines compared with a hosted service.',
      '[Best Local TTS Engine for an NVIDIA GPU Setup](/power-local-llm/best-local-tts-nvidia-gpu): the narrower page for a PC with an NVIDIA graphics card.',
      '[Best Local TTS Engine for Mac](/power-local-llm/best-local-tts-mac): the narrower page for Apple silicon Macs.',
      '[Best Local Voice Cloning Apps for Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac): a separate list for Mac with its own picks.',
      '[Best Local Voice Cloning Apps for Windows](/power-local-llm/best-local-voice-cloning-apps-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps-open-source): a separate list for open-source apps with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Voice cloning', 'Speech synthesis', 'Local AI'],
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
  slug: 'best-local-voice-cloning-apps',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['voice-cloning'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
