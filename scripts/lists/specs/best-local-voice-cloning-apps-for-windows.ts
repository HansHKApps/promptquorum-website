import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-voice-cloning-apps-for-windows/de'
import { copy as fr } from './best-local-voice-cloning-apps-for-windows/fr'
import { copy as ja } from './best-local-voice-cloning-apps-for-windows/ja'
import { copy as zh } from './best-local-voice-cloning-apps-for-windows/zh'
import { copy as es } from './best-local-voice-cloning-apps-for-windows/es'
import { copy as pt } from './best-local-voice-cloning-apps-for-windows/pt'
import { copy as ar } from './best-local-voice-cloning-apps-for-windows/ar'
import { copy as ko } from './best-local-voice-cloning-apps-for-windows/ko'

// Sub-list of best-local-voice-cloning-apps (wave 3): "which voice cloning app should I pick on a Windows PC?"
// Picks chosen for Windows: graphics card (NVIDIA / AMD / Intel / CPU), installer, consent and licence wording of the maker; each verified on the maker's own page on 2026-12-26.
// Voice cloning safety: every locale carries the neutral consent / personality rights / deepfake sentence (general information, not legal advice); no step-by-step help for impersonation or fraud.
export const en: ListCopy = {
  title: 'Best Local Voice Cloning Apps for Windows: 8 Picks for Cloning a Voice on Your Own PC',
  seoTitle: 'Best Voice Cloning Apps for Windows: 8 Local Picks',
  metaDescription: 'Eight voice cloning apps that run on a Windows PC: Voicebox, VoiceStudio, Mimvox, YoVoice, Applio and more. GPU, installer, price, licence and consent.',
  twitterDescription: 'Which voice cloning app should you pick on a Windows PC? Eight apps that clone a voice and speak in it on your own computer, by graphics card, installer and job, with facts from the app records.',
  intro: 'Eight apps cover the main ways to clone a voice on a Windows PC: {app:voicebox}, {app:voicestudio}, {app:mimvox}, {app:yovoice}, {app:applio}, {app:pandrator}, {app:localtext2voice} and {app:ebook2audiobook}. This page is for Windows users, so it sorts them by graphics card, installer and job; the [voice cloning list for every device](/power-local-llm/best-local-voice-cloning-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged voice cloning.',
  audience: 'Windows users who want to clone their own voice, or a voice whose owner has given permission, and generate speech in it on their own PC instead of in an online cloning service',
  readTime: '8 min read',
  primaryTerm: 'voice cloning apps for Windows',
  targetKeywords: ['voice cloning software windows', 'voice cloning app windows', 'local voice cloning windows', 'clone my voice on pc', 'free voice cloning windows', 'voice cloning nvidia gpu', 'offline voice cloning windows', 'open source voice cloning windows'],
  leadAnswerBlock: '**Voicebox and VoiceStudio are voice studios for Windows with GPU or CPU options, Mimvox is built for cloning your own voice, and Pandrator and LocalText2Voice turn long texts into audiobooks. Clone only a voice you own or have permission to use.**',
  quickAnswer: {
    question: 'Which voice cloning app should I pick on Windows?',
    answer: 'Check your graphics card first, then what you start with. Voicebox and VoiceStudio are studios that also run on a Mac, Mimvox is built for cloning your own voice, and YoVoice adds songs and scores. Applio changes a recording into another voice, and Pandrator, LocalText2Voice and ebook2audiobook are built around long texts and books. Clone only a voice you own or have permission to use.',
    bullets: [
      'A studio with several speech engines: Voicebox (free) or VoiceStudio (freemium, adds video dubbing and voice design).',
      'Your own voice for audiobooks and dubbing: Mimvox (free for personal use, paid for commercial work).',
      'Audiobooks, subtitles and long texts: Pandrator, ebook2audiobook (both free) or LocalText2Voice (free, Hybrid).',
      'Recorded audio into another voice: Applio (free). Speech, songs and scores in one studio: YoVoice (free, Apache-2.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Windows voice cloning apps are picked by graphics card, installer and job, with price, platforms and licence read from each app’s directory record.',
    plain: 'Voice cloning learns a voice from a reference recording so that an app can speak new text in it. On a PC, “local” means the app generates the voice on your own computer, although most apps download their voice models once and some can use online engines, so check the Runs column. Cloning a real person’s voice needs that person’s consent, and laws on voice, personality rights and deepfakes differ by country; this is general information, not legal advice.',
    items: [
      'Studios with several speech engines: {app:voicebox} (free) and {app:voicestudio} (freemium, adds video dubbing and voice design).',
      'Your own voice: {app:mimvox} (free for personal use, paid for commercial work). Speech, songs and scores in one studio: {app:yovoice} (free).',
      'Audiobooks and long texts: {app:pandrator} and {app:ebook2audiobook} (both free), and {app:localtext2voice} (free, Hybrid, Windows-first).',
      'Recorded audio into another voice: {app:applio} (free).',
      'PromptQuorum did not run or benchmark these apps, so the list says nothing about how closely a cloned voice matches the original or how fast it is made.',
    ],
  },
  which: {
    title: 'Pick by Graphics Card and Installer First, Then by What You Start With',
    text: '**Check your graphics card first, then choose by what you start with: typed text, a recording or a book.** This page covers Windows only; the [voice cloning list for every device](/power-local-llm/best-local-voice-cloning-apps) has the full spread, and each line below names the app to try first.',
    items: [
      '**A studio with several speech engines:** {app:voicebox} (free) or {app:voicestudio} (freemium, adds video dubbing and voice design). Their READMEs list NVIDIA CUDA and a CPU option on Windows, and VoiceStudio also lists AMD ROCm.',
      '**Your own voice for audiobooks and dubbed video:** {app:mimvox}, whose page lists NVIDIA, AMD and Intel graphics and a CPU option.',
      '**Speech, songs and scores in one Apache-2.0 studio:** {app:yovoice}, whose README lists a Windows installer with optional CUDA builds.',
      '**Turning a recording into another voice:** {app:applio}.',
      '**Long texts, subtitles and audiobooks:** {app:pandrator} (Windows and Linux only), {app:localtext2voice} (Windows-first, Hybrid) or {app:ebook2audiobook}. The table also lists {app:izwi}, {app:mirli} and {app:vieneu-tts}, whose pages describe Windows installers.',
      '**Another device or condition:** the [Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac) and [open-source](/power-local-llm/best-local-voice-cloning-apps-open-source) voice cloning lists. To read text aloud in a stock voice on Windows, see [Best Local Text-to-Speech Apps for Windows](/power-local-llm/best-local-text-to-speech-apps-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'voicebox',
      role: 'Free studio with several engines for Windows, Mac and Linux',
      bestFor: 'A studio that also runs on a Mac',
      why: '**Voicebox is a free voice studio that clones a voice from a short sample with several speech engines and runs on Windows, Mac and Linux.** Its [README](https://github.com/jamiepine/voicebox) lists a Windows MSI installer that fetches the CUDA files automatically, and a CPU fallback.',
      skip: 'Skip it if you want one licence for everything: the README says the source is MIT while the desktop programs are GPL-3.0, that each model keeps its own licence and that the optional OmniVoice engine is non-commercial. Its [responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md) asks for your own voice or explicit permission and prohibits impersonation.',
    },
    {
      slug: 'voicestudio',
      role: 'Studio with dubbing, voice design and an installer script',
      bestFor: 'Cloning with video dubbing',
      why: '**VoiceStudio is a voice studio that clones a voice from a clean reference recording, designs a voice from a description and dubs video.** Its [README](https://github.com/debpalash/voicestudio) names Windows 10 and 11 on x64 with NVIDIA CUDA, AMD ROCm (opt-in) or a CPU, a PowerShell installer or an EXE, and a core app that needs no account.',
      skip: 'Skip it if you run Windows on ARM, which the README calls experimental, or want a permissive licence: the app is AGPL-3.0, the README calls the default OmniVoice weights non-commercial and a separate Pro build carries a commercial licence. The README says to clone a voice only with its owner’s permission.',
    },
    {
      slug: 'mimvox',
      role: 'Clone your own voice for speech, audiobooks and dubbing',
      bestFor: 'Your own voice on an NVIDIA, AMD or Intel GPU',
      why: '**Mimvox is a desktop app built to clone your own voice and use it for speech, audiobooks and video dubbing, free for personal use.** [Its page](https://hevlich.com/mimvox) lists a Windows x64 installer, NVIDIA CUDA, AMD ROCm and Intel XPU graphics, a CPU option and 8 GB of video memory as recommended, and says the first start downloads the speech engine and your chosen models, which it sizes in tens of gigabytes.',
      skip: 'Skip it if you need free commercial work: the page says commercial use needs a one-time commercial licence. It says to record only yourself or someone who has clearly agreed, and that impersonation, deception and harassment are prohibited.',
    },
    {
      slug: 'yovoice',
      role: 'Apache-2.0 studio for speech, voice design, songs and scores',
      bestFor: 'An open-licence studio with an API',
      why: '**YoVoice is an Apache-2.0 desktop studio that generates speech, clones and designs voices and writes songs and scores with local models.** Its [README](https://github.com/leemysw/yovoice) lists a Windows 10 and 11 x64 installer with optional CUDA builds, and a command line, an HTTP API and an MCP server.',
      skip: 'Skip it if you want commercial audio from the default models: the README names several non-commercial models, among them OmniVoice, Voxtral 4B TTS and Fish Audio S2 Pro. The README sections read for this list do not mention consent or watermarking, so confirm permission for any voice yourself.',
    },
    {
      slug: 'applio',
      role: 'Voice conversion and custom voice models',
      bestFor: 'Turning a recording into another voice',
      why: '**Applio is a free, MIT-licensed voice conversion tool that turns recorded audio into another voice and lets you train your own voice model from a dataset.** [Its website](https://applio.org) lists Windows, macOS and Linux, a standalone desktop app or a web interface, and a realtime workspace for changing your voice as you speak; its [README](https://github.com/IAHispano/Applio) starts it on Windows with run-applio.bat.',
      skip: 'Skip it if you only want to type text and hear it in a voice cloned from a short clip, because Applio converts audio. The README says users must respect copyright, intellectual property and privacy rights. The README also points to a [Terms of Use file](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) that you should read before commercial use.',
    },
    {
      slug: 'pandrator',
      role: 'Audiobooks, subtitles and voiceovers with many cloning engines',
      bestFor: 'Long texts and dubbing on Windows',
      why: '**Pandrator is a free, MIT-licensed app that turns texts into audiobooks, subtitles and voiceovers, with several engines that can clone a voice.** Its [README](https://github.com/lukaszliniewicz/Pandrator) lists Windows 10 and 11 and Linux on x86-64 (no macOS), a Pandrator Manager installer, and engines such as Qwen3 TTS Base, Fish Audio S2 Pro, Chatterbox and XTTS v2.',
      skip: 'Skip it if you want a quick studio for short clips: it is built around long texts. The README says XTTS v2 and Reverb-TTS are non-commercial, that XTTS training benefits from an NVIDIA GPU and that its launcher is unsigned; it only asks you to use source media and voice references you have the rights to use.',
    },
    {
      slug: 'localtext2voice',
      role: 'Windows app for long texts and podcasts with local and optional online engines',
      bestFor: 'Audiobooks and podcasts, Windows-first',
      why: '**LocalText2Voice is a free Windows app that turns long texts into audiobooks and podcasts with speech engines that include voice cloning.** Its [README](https://github.com/estebanstifli/LocalText2Voice) recommends the Windows 10 and 11 installer, lists optional NVIDIA CUDA with 8 GB of video memory suggested and engines such as Chatterbox, Qwen3 TTS Base and OmniVoice, and says it can run locally with Piper, Kokoro or Chatterbox.',
      skip: 'Skip it if you want an app that never uses online services: it is marked Hybrid because the README also lists optional online engines (OpenAI, ElevenLabs, Gemini, Azure). The README says each engine and model has its own licence and gives no consent guidance for cloning, and macOS is not officially supported.',
    },
    {
      slug: 'ebook2audiobook',
      role: 'E-books read in a voice from your own audio file',
      bestFor: 'Audiobooks from e-books',
      why: '**ebook2audiobook is a free, Apache-2.0 tool that turns e-books into audiobooks and can use your own voice file as the reference.** Its [README](https://github.com/DrewThomasson/ebook2audiobook) lists Windows with a .cmd launcher, Docker or pip, a web interface or a headless command line, and about 1 to 5 minutes as the ideal length of the voice file.',
      skip: 'Skip it if you run Windows on ARM, which the README says is not supported, or want a quick studio for short scripts: the README says modern speech engines are very slow on a CPU and that Reverb-TTS weights are non-commercial. Its legal notice covers e-books, so consent for a cloned voice is your own responsibility.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Graphics Card, Installer, Licence and Consent',
    items: [
      '**Decide whose voice you clone before you pick an app.** Your own voice is the simple case; for anyone else, get their permission first. The pages of Voicebox, VoiceStudio and Mimvox all ask for consent or permission before you clone a voice, and Pandrator’s README asks only that voice references be ones you have the rights to use.',
      '**Check your graphics card.** Voicebox lists NVIDIA CUDA with a CPU fallback, VoiceStudio and Mimvox also list AMD ROCm and Mimvox adds Intel XPU, and Pandrator’s README says XTTS training benefits from an NVIDIA GPU; the pages differ, so open each one before you download.',
      '**Check memory and the first download.** Mimvox’s page recommends 8 GB of video memory and says its first start downloads the speech engine and your chosen models, and LocalText2Voice’s README suggests 8 GB of video memory for CUDA; these are the makers’ statements, not a measure of speed.',
      '**Decide what you start with.** Cloning learns a voice from a clip and speaks typed text (Voicebox, VoiceStudio, Mimvox, YoVoice), conversion changes an existing recording (Applio), and the book tools read long texts in a voice (Pandrator, LocalText2Voice, ebook2audiobook).',
      '**Check where the work happens.** The Runs column shows Local or Hybrid, and local apps still download models first; LocalText2Voice is marked Hybrid because it can also call online services, and Pandrator’s README lists optional cloud services.',
      '**Read the licence of the voice model, not only the app.** An app can be open source while a model is not: Pandrator’s README says XTTS v2 and Reverb-TTS are non-commercial, and YoVoice’s README names several non-commercial models. An app with no update for more than three months also carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Windows Voice Cloning Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged voice cloning and whose record lists Windows under platforms. It also contains apps whose main job is a different one, such as studios that add music or dubbing, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the voice models an app downloads carry their own licences.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the graphics and Windows requirements they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how closely a cloned voice matches the original, how natural it sounds or how fast it is made.',
      'An app is only listed with its own PromptQuorum review, and the speech features built into Windows are not in the directory and not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Cloning a real person’s voice without that person’s consent.** Clone only your own voice or one whose owner has agreed; laws on voice, personality rights and deepfakes differ by country, and platforms have their own rules for synthetic voices, so check both before you publish. This is general information, not legal advice, and PromptQuorum makes no claim that any app on this list prevents misuse.',
      '**Installing a build for the wrong processor.** Pandrator’s README lists Windows 10 and 11 and Linux on x86-64, ebook2audiobook’s README says Windows on ARM is not supported and VoiceStudio’s README calls it experimental; check Settings > System > About for your processor first.',
      '**Treating a consent note as a safeguard.** The pages of Voicebox, VoiceStudio and Mimvox ask you to use only your own voice or one you have permission for, but a note on a page is not a guarantee and PromptQuorum has not checked whether any app enforces it, so you stay responsible for labelling synthetic audio where the law or a platform requires it.',
      '**Assuming a free app means free commercial use.** App licence and model licence are separate: Pandrator’s README names XTTS v2 and Reverb-TTS as non-commercial, YoVoice’s and VoiceStudio’s READMEs name non-commercial models, and Mimvox’s page says commercial work needs a commercial licence.',
      '**Picking a cloning app when you need conversion, or the other way round.** Applio changes a recording into another voice, while Voicebox, VoiceStudio, Mimvox and YoVoice speak text you type in a cloned voice.',
      '**Assuming “local” means no network use at all.** Check the Runs column: models are downloaded once, LocalText2Voice is marked Hybrid because it can use online engines, and Pandrator’s README lists optional cloud services.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best voice cloning app for Windows?', a: 'It depends on your graphics card and what you start with. Voicebox and VoiceStudio are the studios with several speech engines, Mimvox is built for cloning your own voice, and Pandrator, LocalText2Voice and ebook2audiobook are built around long texts. This list compares hardware options, price and licence, not how closely a clone sounds like the original.' },
      { q: 'Do these voice cloning apps need an NVIDIA graphics card?', a: 'It depends on the app, and the makers state their own options. Voicebox’s README lists NVIDIA CUDA with a CPU fallback, VoiceStudio’s README lists NVIDIA CUDA, AMD ROCm (opt-in) and a CPU, Mimvox’s page lists NVIDIA, AMD and Intel graphics with 8 GB of video memory recommended, and LocalText2Voice’s README lists CUDA as optional. Check each page before you download large models.' },
      { q: 'Is it legal to clone someone else’s voice?', a: 'It depends on the country, the purpose and whether the person agreed, so get permission first and check the law where you live. Voice, personality rights and deepfakes are treated differently from place to place, and platforms may have their own rules for synthetic voices. VoiceStudio’s README says to clone a voice only with its owner’s permission, Mimvox’s page says to record only yourself or someone who has clearly agreed, and [Voicebox’s responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md) puts the legal responsibility on the user. This is general information, not legal advice, and PromptQuorum does not claim that any app prevents misuse.' },
      { q: 'Which Windows versions and processors are supported?', a: 'The makers state their own limits. VoiceStudio’s README names Windows 10 and 11 on x64 and calls Windows on ARM experimental, YoVoice’s and Pandrator’s READMEs name Windows 10 and 11, ebook2audiobook’s README says Windows on ARM is not supported, and Mimvox’s page lists a Windows x64 installer. Check the page linked in each pick before you download.' },
      { q: 'Which of these apps are free, and can I use the audio commercially?', a: 'Voicebox, YoVoice, Applio, Pandrator, LocalText2Voice and ebook2audiobook are listed as free; VoiceStudio and Mimvox are freemium. Commercial use depends on the licence of each voice model as well as the app: Pandrator’s README names XTTS v2 and Reverb-TTS as non-commercial, YoVoice’s and VoiceStudio’s READMEs name non-commercial models, and Mimvox’s page says paid work needs a commercial licence. Read them before you publish; this is general information, not legal advice.' },
      { q: 'Do these Windows apps ask for consent?', a: 'Some say so, and they differ. Voicebox’s responsible-use page asks for your own voice or explicit permission and prohibits impersonation, VoiceStudio’s README says to clone a voice only with its owner’s permission, and Mimvox’s page asks you to record only yourself or someone who has clearly agreed. Pandrator’s README asks only that you use voice references you have the rights to use. These are the makers’ statements; PromptQuorum did not check how they work.' },
      { q: 'How do I install these apps on Windows?', a: 'The maker pages read for this list describe an MSI installer for Voicebox, a PowerShell installer or an EXE for VoiceStudio, an installer for Mimvox, YoVoice and LocalText2Voice, Pandrator Manager for Pandrator, a batch file for Applio and a .cmd launcher for ebook2audiobook. Download pages change, so open the page linked in each pick.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
      '[Voicebox README](https://github.com/jamiepine/voicebox) and [Voicebox responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md): Windows installer, licences and user responsibility.',
      '[VoiceStudio README](https://github.com/debpalash/voicestudio): Windows requirements, graphics options, installers, licence and consent note.',
      '[Mimvox page](https://hevlich.com/mimvox): platforms, graphics options, personal and commercial licence, first-start download and consent note.',
      '[YoVoice README](https://github.com/leemysw/yovoice), [Applio website](https://applio.org) and [Applio README](https://github.com/IAHispano/Applio): Windows installers, licences and notices.',
      '[Pandrator README](https://github.com/lukaszliniewicz/Pandrator), [LocalText2Voice README](https://github.com/estebanstifli/LocalText2Voice) and [ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook): Windows support, engines, licences and notices.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps): the parent list with picks for every device and job.',
      '[Best Local Voice Cloning Apps for Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac) and [Open-Source Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps-open-source): the sibling lists for a Mac and for open-source licences.',
      '[Best Local Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps), [for Windows](/power-local-llm/best-local-text-to-speech-apps-for-windows) and [for an NVIDIA GPU](/power-local-llm/best-local-tts-nvidia-gpu): the pages for reading text aloud in a stock voice.',
      '[Local TTS and Voice Cloning Licences](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts): which engines allow commercial use.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the page for subtitles and dubbed video.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Voice cloning', 'Windows', 'Speech synthesis'],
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
  slug: 'best-local-voice-cloning-apps-for-windows',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-voice-cloning-apps',
  roundup: { cats: ['voice-cloning'], plat: 'win', exclude: ['xtts-v2'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
