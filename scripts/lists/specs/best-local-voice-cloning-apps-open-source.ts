import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-voice-cloning-apps-open-source/de'
import { copy as fr } from './best-local-voice-cloning-apps-open-source/fr'
import { copy as ja } from './best-local-voice-cloning-apps-open-source/ja'
import { copy as zh } from './best-local-voice-cloning-apps-open-source/zh'
import { copy as es } from './best-local-voice-cloning-apps-open-source/es'
import { copy as pt } from './best-local-voice-cloning-apps-open-source/pt'
import { copy as ar } from './best-local-voice-cloning-apps-open-source/ar'
import { copy as ko } from './best-local-voice-cloning-apps-open-source/ko'

// Sub-list of best-local-voice-cloning-apps (wave 3): "which open-source voice cloning app should I pick?"
// Open-source page: every pick has a LICENSE file naming a standard open-source licence for the app code (checked via the GitHub licence API and the maker's README on 2026-12-26):
// MIT (Applio, Pandrator, Voicebox source), Apache-2.0 (YoVoice, ebook2audiobook, Izwi), AGPL-3.0 (VoiceStudio, AudioSmith). Voicebox desktop/server binaries are GPL-3.0 per its README.
// Not open source (left out): Mimvox (record: PolyForm Noncommercial 1.0.0), Fish Speech (Fish Audio community/research licence), XTTS v2 (CPML, a model); VieNeu-TTS (record: v4 cloud-only).
// Table-only (named in `which`): Vocello (MIT, freemium record), Mirli (MIT, model licences own), LocalText2Voice (MIT, hybrid).
// Voice cloning safety: every locale carries the neutral consent / personality rights / deepfake sentence (general information, not legal advice); no step-by-step help for impersonation or fraud.
export const en: ListCopy = {
  title: 'Best Open-Source Voice Cloning Apps: 8 Picks for Cloning a Voice on Your Own Computer',
  seoTitle: 'Best Open-Source Voice Cloning Apps: 8 Picks by Licence',
  metaDescription: 'Eight open-source voice cloning apps: Voicebox, Applio, Pandrator, YoVoice, VoiceStudio and more. App licence, model licence, price and consent notes.',
  twitterDescription: 'Which open-source voice cloning app should you pick? Eight apps whose code you can read, sorted by licence, with the model-licence catch and facts from the app records.',
  intro: 'Eight apps cover the open-source ways to clone a voice on your own computer: {app:voicebox}, {app:applio}, {app:pandrator}, {app:yovoice}, {app:ebook2audiobook}, {app:izwi}, {app:voicestudio} and {app:audiosmith}. Each one has a licence file you can read, so this page sorts them by the licence of the app code and flags the separate licences of the voice models; the [voice cloning list for every device](/power-local-llm/best-local-voice-cloning-apps) has the wider spread. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed apps that match.',
  audience: 'People who want to clone their own voice, or a voice whose owner has given permission, with an app whose code they can read, and who need to know what the app licence and the voice-model licences allow',
  readTime: '8 min read',
  primaryTerm: 'open-source voice cloning apps',
  targetKeywords: ['open source voice cloning', 'open source voice cloning software', 'free open source voice cloning app', 'local open source voice cloning', 'voice cloning github', 'open source voice cloning commercial use', 'open source voice studio', 'self hosted voice cloning'],
  leadAnswerBlock: '**Applio and Pandrator use MIT, YoVoice, ebook2audiobook and Izwi use Apache-2.0, VoiceStudio and AudioSmith use AGPL-3.0, and Voicebox pairs MIT source with GPL-3.0 programs. Voice models carry separate licences. Clone only a voice you own or have permission to use.**',
  quickAnswer: {
    question: 'Which open-source voice cloning app should I pick?',
    answer: 'Pick by licence and job. Applio and Pandrator are MIT, YoVoice, ebook2audiobook and Izwi are Apache-2.0, VoiceStudio and AudioSmith are AGPL-3.0, and Voicebox has MIT source with GPL-3.0 programs. The voice models they download carry separate licences, some non-commercial. Clone only a voice you own or have permission to use.',
    bullets: [
      'A studio with several speech engines: Voicebox (MIT source, GPL-3.0 programs), YoVoice (Apache-2.0) or Izwi (Apache-2.0, adds transcription and a local API).',
      'Recorded audio into another voice: Applio (MIT).',
      'Audiobooks and long texts: Pandrator (MIT) or ebook2audiobook (Apache-2.0).',
      'Copyleft studios: VoiceStudio (AGPL-3.0, with a closed-source Pro build) or AudioSmith (AGPL-3.0, Mac only).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight open-source voice cloning apps are picked by the licence of their code, with price, platforms and licence read from each app’s directory record.',
    plain: 'Open source means the licence lets you read the code and, under its terms, change and share it. Voice cloning learns a voice from a reference recording so that an app can speak new text in it, and the voice models an app downloads usually carry licences of their own. Cloning a real person’s voice needs that person’s consent, and laws on voice, personality rights and deepfakes differ by country; this is general information, not legal advice.',
    items: [
      'MIT: {app:applio}, {app:pandrator} and {app:voicebox} (its source; its desktop and server programs are GPL-3.0). Apache-2.0: {app:yovoice}, {app:ebook2audiobook} and {app:izwi}.',
      'AGPL-3.0: {app:voicestudio} (its Pro build is closed source) and {app:audiosmith} (Mac only).',
      'The table also lists {app:vocello}, {app:mirli} and {app:localtext2voice}, whose READMEs say MIT.',
      'Voice models carry their own licences, and several are non-commercial, so the app licence alone does not tell you whether the audio may be used commercially.',
      'PromptQuorum did not run or benchmark these apps or audit their code, so the list says nothing about how closely a cloned voice matches the original, how fast it is made or how secure the code is.',
    ],
  },
  which: {
    title: 'Pick by Licence First, Then by What You Start With',
    text: '**Decide first what you need from the licence, then choose by what you start with: typed text, a recording or a book.** Open source means the licence lets you read the code and, under its terms, change and share it; it promises no security, support or updates, and the voice models an app downloads carry licences of their own. The [voice cloning list for every device](/power-local-llm/best-local-voice-cloning-apps) has the full spread.',
    items: [
      '**A permissive licence for the app code (MIT or Apache-2.0):** {app:applio} and {app:pandrator} (MIT), {app:yovoice}, {app:ebook2audiobook} and {app:izwi} (Apache-2.0), and {app:voicebox}, whose README says the source is MIT.',
      '**A copyleft licence (GPL-3.0 or AGPL-3.0):** {app:voicestudio} and {app:audiosmith} (AGPL-3.0), and the Voicebox desktop and server programs, which its README says are GPL-3.0.',
      '**A studio that speaks typed text in a cloned voice:** {app:voicebox}, {app:yovoice}, {app:izwi}, {app:voicestudio} or {app:audiosmith}. **Recorded audio into another voice:** {app:applio}. **Audiobooks and long texts:** {app:pandrator} or {app:ebook2audiobook}.',
      '**Also in the table:** {app:vocello} (Mac and iPhone; its README says MIT, and the record shows freemium because an optional purchase unlocks exports), {app:mirli} and {app:localtext2voice}, whose READMEs say MIT with model licences of their own. {app:audiosmith} is the pick built only for the Mac.',
      '**Apps left out:** the records of {app:mimvox} (PolyForm Noncommercial 1.0.0), {app:fish-speech} (Fish Audio community and research licences) and {app:xtts-v2} (CPML) list licences that are not plain open source, so they are not picks; see [Local TTS and Voice Cloning Licences](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) for the commercial-use side.',
      '**Another device or job:** the [Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac) and [Windows](/power-local-llm/best-local-voice-cloning-apps-for-windows) voice cloning lists. For open-source apps that read text aloud in a stock voice, see [Best Open-Source Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps-open-source), and for open-source apps across other jobs, see [Best Free and Open Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps).',
    ],
  },
  picks: [
    {
      slug: 'voicebox',
      role: 'Free Studio With MIT Source and GPL-3.0 Programs',
      bestFor: 'A studio for Mac, Windows and Linux',
      why: '**Voicebox is a free voice studio that clones a voice from a short sample with several speech engines and runs on Mac, Windows and Linux.** Its [README](https://github.com/jamiepine/voicebox) says the source code is MIT licensed, while the distributed desktop and server binaries bundle GPL-3.0 components and ship under GPL-3.0; the repository’s [LICENSE file](https://github.com/jamiepine/voicebox/blob/main/LICENSE) is MIT.',
      skip: 'Skip it if you want one licence for everything or commercial audio from every engine: the README says each model’s weights carry their own licence and that the optional OmniVoice engine is non-commercial. Its [responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md) asks for your own voice or explicit permission and prohibits impersonation.',
    },
    {
      slug: 'applio',
      role: 'MIT Voice Conversion and Custom Voice Models',
      bestFor: 'Turning a recording into another voice',
      why: '**Applio is a free, MIT-licensed voice conversion tool that turns recorded audio into another voice and lets you train your own voice model from a dataset.** Its [LICENSE file](https://github.com/IAHispano/Applio/blob/main/LICENSE) is MIT, and [its website](https://applio.org) lists Windows, macOS and Linux, a standalone desktop app or a web interface, and a realtime workspace for changing your voice as you speak.',
      skip: 'Skip it if you only want to type text and hear it in a voice cloned from a short clip, because Applio converts audio. Its [README](https://github.com/IAHispano/Applio) says users must respect copyrights, intellectual property and privacy rights. The README also points to a [Terms of Use file](https://github.com/IAHispano/Applio/blob/main/TERMS_OF_USE.md) that you should read before commercial use.',
    },
    {
      slug: 'pandrator',
      role: 'MIT App for Audiobooks, Subtitles and Voiceovers',
      bestFor: 'Long texts on Windows or Linux',
      why: '**Pandrator is a free, MIT-licensed app that turns texts into audiobooks, subtitles and voiceovers, with several engines that can clone a voice.** Its [README](https://github.com/lukaszliniewicz/Pandrator) lists Windows 10 and 11 and Linux on x86-64 (no macOS) and engines such as Qwen3 TTS Base, Fish Audio S2 Pro, Chatterbox and XTTS v2.',
      skip: 'Skip it if you use a Mac or want commercial audio from every engine: the README says XTTS v2 and Reverb-TTS are non-commercial, that XTTS training benefits from an NVIDIA GPU and that its launcher is unsigned. It only asks you to use source media and voice references you have the rights to use.',
    },
    {
      slug: 'yovoice',
      role: 'Apache-2.0 Studio for Speech, Voice Design, Songs and Scores',
      bestFor: 'An Apache-2.0 studio with an API',
      why: '**YoVoice is an Apache-2.0 desktop studio that generates speech, clones and designs voices and writes songs and scores with local models.** Its [README](https://github.com/leemysw/yovoice) lists a Windows 10 and 11 x64 installer with optional CUDA builds, and a command line, an HTTP API and an MCP server.',
      skip: 'Skip it if you want commercial audio from the default models: the README names several non-commercial models, among them OmniVoice, Voxtral 4B TTS and Fish Audio S2 Pro. The README sections read for this list do not mention consent or watermarking, so confirm permission for any voice yourself.',
    },
    {
      slug: 'ebook2audiobook',
      role: 'Apache-2.0 Tool for E-Books in Your Own Voice',
      bestFor: 'Audiobooks from e-books',
      why: '**ebook2audiobook is a free, Apache-2.0 tool that turns e-books into audiobooks and can use your own voice file as the reference.** Its [README](https://github.com/DrewThomasson/ebook2audiobook) lists Windows and macOS on Intel and Apple silicon, Docker or pip, a web interface or a headless command line, and about 1 to 5 minutes as the ideal length of the voice file.',
      skip: 'Skip it if you want a quick studio for short scripts: the README says modern speech engines are very slow on a CPU and that Reverb-TTS weights are CC BY-NC 4.0 (non-commercial use only). Its legal notice covers e-books, so consent for a cloned voice is your own responsibility.',
    },
    {
      slug: 'izwi',
      role: 'Apache-2.0 Voice Runtime With Desktop App, CLI and Local API',
      bestFor: 'Speech, transcription and cloning behind one local API',
      why: '**Izwi is an Apache-2.0 local voice runtime for speech recognition, text-to-speech and voice cloning, with a desktop app, a web UI, a command line and an OpenAI-compatible local server.** Its [README](https://github.com/izwi-ai/izwi) lists a DMG for Apple silicon Macs, a Windows x64 installer and Linux .deb and AppImage packages, and says the Windows and Linux release builds run on the CPU.',
      skip: 'Skip it if you have an Intel Mac, because the README says there is no Intel Mac build, or want commercial audio from every model: the README says model weights have their own licences, Voxtral 4B TTS is CC BY-NC 4.0 and the Fish Audio models carry the Fish Audio licences. It also says the builds are not code-signed yet, and the README sections read for this list do not mention consent or watermarks for cloned voices.',
    },
    {
      slug: 'voicestudio',
      role: 'AGPL-3.0 Studio With Dubbing, Voice Design and a Closed-Source Pro Build',
      bestFor: 'Cloning with video dubbing under AGPL-3.0',
      why: '**VoiceStudio is a voice studio that clones a voice from a clean reference recording, designs a voice from a description and dubs video, and its app is licensed AGPL-3.0.** Its [README](https://github.com/debpalash/voicestudio) says the AGPL-3.0 licence covers the app, and lists desktop installers for Windows, macOS and Linux, Docker images and a core app that needs no account.',
      skip: 'Skip it if you want a permissive licence or only open-source code: the README says the separate Pro build is closed source, needs an account and comes with a commercial licence for the code, and that neither licence covers model weights, with the default OmniVoice weights non-commercial (CC-BY-NC). It also says to clone a voice only with its owner’s permission.',
    },
    {
      slug: 'audiosmith',
      role: 'AGPL-3.0 Mac-Only Studio With a Consent Step',
      bestFor: 'A Mac-only studio under AGPL-3.0',
      why: '**AudioSmith is a free voice studio built only for the Mac that speaks text, clones a voice from a recording and dubs video, under AGPL-3.0.** According to its [README](https://github.com/hehehai/AudioSmith) it needs macOS 15 or later on Apple silicon, installs from a DMG on GitHub Releases and works offline once its models are downloaded. The README also says cloning needs consent and that an AudioSeal watermark is on by default.',
      skip: 'Skip it if you use Windows or Linux, because the README describes only a macOS app, or want commercial audio from every model: the README says model weights keep their own licences and that OmniVoice’s is non-commercial (CC BY-NC 4.0).',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Licence, Model Terms, Platform and Consent',
    items: [
      '**Decide whose voice you clone before you pick an app.** Your own voice is the simple case; for anyone else, get their permission first. The pages of AudioSmith, VoiceStudio and Voicebox ask for consent or permission before you clone a voice, and Pandrator’s README asks only that voice references be ones you have the rights to use.',
      '**Read the licence of the app code.** MIT and Apache-2.0 are permissive: in general you may use, change and share the code, including in commercial work, if you keep the licence notices. GPL-3.0 and AGPL-3.0 are copyleft: in general, a changed version you share must offer its source under the same licence, and AGPL-3.0 extends this to a changed version that people use over a network; this is general information, not legal advice, and the exact terms are in each LICENSE file.',
      '**Read the licence of the voice models, not only the app.** An app licence covers the code, not the model weights it downloads: Voicebox’s README says each model carries its own licence, VoiceStudio’s README says neither of its licences covers model weights, and the READMEs of AudioSmith, Izwi, YoVoice, Pandrator and ebook2audiobook name non-commercial models.',
      '**Look for closed or paid parts.** VoiceStudio’s README calls its Pro build closed source, and the Voicebox programs are GPL-3.0 while its source is MIT. The Price column can read freemium for an app whose code is open, as with Vocello, where an optional purchase unlocks exporting cloned-voice audio.',
      '**Check platform and installer.** AudioSmith lists only macOS 15 or later on Apple silicon, Izwi has no Intel Mac build and Pandrator lists Windows and Linux only; Izwi’s README says its builds are not code-signed yet and Pandrator’s says its launcher is unsigned, so your system may show a warning on the first start.',
      '**Do not read “open source” as a promise.** The licence lets you read the code; it does not promise that anyone audited it, maintains it or supports you, and PromptQuorum has not audited any of these apps. Each pick shows its last update from the record, and an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Voice Cloning Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged voice cloning and whose record shows price free and a plain open-source licence label, plus Vocello, VoiceStudio, Mirli and LocalText2Voice, which are added by hand because their repositories carry an MIT or AGPL-3.0 licence file although their records show freemium or a licence label with extra wording. It also contains apps whose main job is a different one, such as studios that add music or dubbing, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app code; the voice models an app downloads carry their own licences.',
      'A pick counts as open source only if its own licence file or README names a standard open-source licence for the app code: MIT, Apache-2.0, AGPL-3.0 or GPL-3.0, linked in the picks and in Sources. Apps whose records list a source-available, non-commercial or custom licence are not picks. PromptQuorum did not run or benchmark these apps or audit their code, so the list makes no claim about how closely a cloned voice matches the original, how fast it is made or how secure the code is.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Cloning a real person’s voice without that person’s consent.** Clone only your own voice or one whose owner has agreed; laws on voice, personality rights and deepfakes differ by country, and platforms have their own rules for synthetic voices, so check both before you publish. This is general information, not legal advice, and PromptQuorum makes no claim that any app on this list prevents misuse.',
      '**Treating “open source” as a promise of safety or support.** The licence lets you read the code and, under its terms, change and share it; it does not promise that anyone audited it, maintains it or answers questions, and PromptQuorum makes no security claim about any app on this list.',
      '**Assuming open-source code means open voice models.** App licence and model licence are separate: Voicebox’s README names OmniVoice as non-commercial, VoiceStudio’s README names the default OmniVoice weights as CC-BY-NC, Pandrator’s README names XTTS v2 and Reverb-TTS as non-commercial and ebook2audiobook’s README names Reverb-TTS.',
      '**Overlooking the copyleft duty.** If you plan to share or host a changed version of a GPL-3.0 or AGPL-3.0 app (VoiceStudio, AudioSmith or the Voicebox programs), read the licence for its source-sharing duty first; this is general information, not legal advice.',
      '**Calling an app open source because it is free or its code is public.** A public repository without a standard licence file is not open source, and a free app can be closed; look for a LICENSE file that names the licence, as for the picks here, and note that VoiceStudio’s README calls its Pro build closed source.',
      '**Assuming “local” means no network use at all.** Check the Runs column: models are downloaded once, AudioSmith’s README lists model downloads, the daily update check and any cloud provider you set up as the cases that need a connection, and Izwi’s README says its optional desktop analytics are off unless you opt in.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source voice cloning app?', a: 'It depends on the licence you need and what you start with. Voicebox and YoVoice are studios with several speech engines, Applio converts recordings, Pandrator and ebook2audiobook read long texts and books, and VoiceStudio and AudioSmith are AGPL-3.0 studios. This list compares licences, platforms and price, not how closely a clone sounds like the original.' },
      { q: 'Which of these voice cloning apps are open source, and under which licence?', a: 'Applio and Pandrator are MIT, YoVoice, ebook2audiobook and Izwi are Apache-2.0, and VoiceStudio and AudioSmith are AGPL-3.0; Voicebox’s README says its source is MIT while its desktop and server programs are GPL-3.0. Each licence is read from the app’s own LICENSE file or README, linked in Sources. The voice models these apps download carry separate licences.' },
      { q: 'Can I use the cloned audio commercially?', a: 'It depends on the licence of each voice model as well as the app. Pandrator’s README names XTTS v2 and Reverb-TTS as non-commercial, ebook2audiobook’s README names Reverb-TTS, Voicebox’s README says OmniVoice is non-commercial, Izwi’s README says Voxtral 4B TTS is CC BY-NC 4.0, and AudioSmith’s and VoiceStudio’s READMEs name OmniVoice weights as non-commercial. Read them before you publish; this is general information, not legal advice.' },
      { q: 'Is it legal to clone someone else’s voice?', a: 'It depends on the country, the purpose and whether the person agreed, so get permission first and check the law where you live. Voice, personality rights and deepfakes are treated differently from place to place, and platforms may have their own rules for synthetic voices. AudioSmith’s README says cloning needs consent, VoiceStudio’s README says to clone a voice only with its owner’s permission, and [Voicebox’s responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md) puts the legal responsibility on the user. This is general information, not legal advice, and PromptQuorum does not claim that any app prevents misuse.' },
      { q: 'What is the difference between MIT, Apache-2.0, AGPL-3.0 and GPL-3.0?', a: 'MIT and Apache-2.0 are permissive licences: in general you may use, change and share the code, including in commercial work, if you keep the licence notices. GPL-3.0 and AGPL-3.0 are copyleft licences: in general, a changed version you share must offer its source under the same licence, and AGPL-3.0 extends this to a changed version that people use over a network. The exact terms are in each LICENSE file, and this is general information, not legal advice.' },
      { q: 'Is open-source voice cloning software safer than closed software?', a: 'Not by itself. Open source lets you read the code, but it does not promise that anyone audited it, maintains it or offers support, and PromptQuorum makes no security claim about these apps. Check the last update date in the table, read each maker’s page and, because the voice models are downloaded separately, check where they come from.' },
      { q: 'Which of these open-source apps work on a Mac, Windows or Linux?', a: 'It depends on the app, and the makers state their own limits. Voicebox’s README lists macOS, Windows and Linux, Applio’s website lists Windows, macOS and Linux, VoiceStudio’s README lists desktop installers for all three, and Izwi’s README lists Apple silicon Macs, Windows x64 and Linux x86_64. AudioSmith’s README describes only a macOS app, Pandrator’s README lists Windows and Linux, and the [Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac) and [Windows](/power-local-llm/best-local-voice-cloning-apps-for-windows) lists sort the same apps by device.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s LICENSE file, README or website, linked from its pick and from its PromptQuorum review.',
      'Licence files read for the picks: [Voicebox](https://github.com/jamiepine/voicebox/blob/main/LICENSE), [Applio](https://github.com/IAHispano/Applio/blob/main/LICENSE), [Pandrator](https://github.com/lukaszliniewicz/Pandrator/blob/main/LICENSE), [YoVoice](https://github.com/leemysw/yovoice/blob/main/LICENSE), [ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook/blob/main/LICENSE), [Izwi](https://github.com/izwi-ai/izwi/blob/main/LICENSE), [VoiceStudio](https://github.com/debpalash/VoiceStudio/blob/main/LICENSE) and [AudioSmith](https://github.com/hehehai/AudioSmith/blob/main/LICENSE).',
      'Licence files of the three apps named in the table: [Vocello](https://github.com/PowerBeef/Vocello/blob/main/LICENSE), [Mirli](https://github.com/mirli-ai/soundbox/blob/main/LICENSE) and [LocalText2Voice](https://github.com/estebanstifli/LocalText2Voice/blob/main/LICENSE).',
      '[Voicebox README](https://github.com/jamiepine/voicebox) and [Voicebox responsible-use page](https://github.com/jamiepine/voicebox/blob/main/RESPONSIBLE_USE.md): source and binary licences, model licences and user responsibility.',
      '[VoiceStudio README](https://github.com/debpalash/voicestudio), [AudioSmith README](https://github.com/hehehai/AudioSmith) and [Izwi README](https://github.com/izwi-ai/izwi): licences, model-weight terms, platforms, signing and consent notes.',
      '[Applio website](https://applio.org), [Applio README](https://github.com/IAHispano/Applio), [Pandrator README](https://github.com/lukaszliniewicz/Pandrator), [YoVoice README](https://github.com/leemysw/yovoice) and [ebook2audiobook README](https://github.com/DrewThomasson/ebook2audiobook): licences, platforms and notices.',
      '[Vocello README](https://github.com/PowerBeef/Vocello), [Mirli README](https://github.com/mirli-ai/soundbox) and [LocalText2Voice README](https://github.com/estebanstifli/LocalText2Voice): the MIT statements and optional purchase named in the table notes.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local AI Voice & Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared): the guide that compares speech-to-text, text-to-speech and voice tools side by side.',
      '[Best Local Voice Cloning Apps](/power-local-llm/best-local-voice-cloning-apps): the parent list with picks for every device and job.',
      '[Best Local Voice Cloning Apps for Mac](/power-local-llm/best-local-voice-cloning-apps-for-mac) and [for Windows](/power-local-llm/best-local-voice-cloning-apps-for-windows): the sibling lists for a Mac and for a PC.',
      '[Best Open-Source Text-to-Speech Apps](/power-local-llm/best-local-text-to-speech-apps-open-source) and [Best Free and Open Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): the open-source lists for reading text aloud and for other jobs.',
      '[Local TTS and Voice Cloning Licences](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts): which engines allow commercial use.',
      '[Best Local Subtitle and Dubbing Apps](/power-local-llm/best-local-subtitle-dubbing-apps): the page for subtitles and dubbed video.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Voice cloning', 'Open-source software', 'Speech synthesis'],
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
  slug: 'best-local-voice-cloning-apps-open-source',
  theme: 'Voice, Speech & Multimodal',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-voice-cloning-apps',
  roundup: { cats: ['voice-cloning'], openSource: true, include: ['vocello', 'voicestudio', 'mirli', 'localtext2voice'] },
  guideSlug: 'local-llm-voice-audio-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
