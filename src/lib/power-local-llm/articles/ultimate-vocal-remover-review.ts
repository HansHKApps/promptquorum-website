// Ultimate Vocal Remover 6 Review: Free Local Stem Separation
// Slug: ultimate-vocal-remover-review
// Companion to: local-llm-voice-audio-compared, aiko-review, whisper-cpp-review (no stem-separation review exists yet; this is the first in its category)
// Sources (all read 2026-12-23, no hands-on testing): official website, GitHub repository, README, installation guide, GitHub releases v6.0.0 and v6.0.3 (and their asset lists),
// the maker's development update in GitHub issue 2399, MusicRadar test of 11 stem tools (2026-01-07), AlternativeTo alternatives page. The request came from the site owner, not from the maker.
// Last upstream update 2026-12-18 (release v6.0.3 and last push; first UVR 6 release v6.0.0 on 2026-12-11) => no stale warning (5 days).
// Theme: 'Voice, Speech & Multimodal' (canonical theme used by the other audio reviews).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-en.webp',
    title:
      'Ultimate Vocal Remover 6 Review: Free Local Stem Separation',
    seoTitle:
      'Ultimate Vocal Remover 6 Review: Free Stem Splitter',
    intro:
      'Ultimate Vocal Remover (UVR) is a free desktop app that splits a song into vocals, instruments and other stems with neural-network models that run on your own computer. This review covers UVR 6, which the maker released on 11 December 2026, and is based on the maker\'s website, the GitHub repository, README and installation guide, and the release notes up to version 6.0.3. PromptQuorum has not tested the app.',
    metaDescription:
      'Ultimate Vocal Remover 6 (UVR6) splits songs into vocals and stems on your PC for free. Windows/Mac installers, GPU choice, license, privacy, open points.',
    twitterDescription:
      'Ultimate Vocal Remover 6 is a free desktop app with MIT-licensed code that separates vocals and stems locally. Installers, GPU choice, privacy and open points.',
    audience:
      'Musicians, producers, DJs and hobbyists who want to separate vocals and instruments from songs on their own computer',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'Ultimate Vocal Remover review',
      'Ultimate Vocal Remover download',
      'UVR5',
      'UVR Linux',
      'stem separation software',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6 is a free desktop app with MIT-licensed code that separates vocals, instruments and stems on your own computer;** the maker released UVR 6 on 11 December 2026 and version 6.0.3 on 18 December, with Windows and Mac builds and Linux still to come.',
    quickAnswerTop: {
      en: {
        question: 'What is Ultimate Vocal Remover and who is it for?',
        answer:
          'Ultimate Vocal Remover is a desktop app that removes vocals from songs and splits audio into stems with MDX-Net, VR, Demucs, Roformer and other models. It suits people who want a free separation tool that runs on their own computer and are comfortable choosing between models and settings.',
        bullets: [
          'Platforms: Windows 10 and 11, macOS 12+ (Intel), 13.4+ (Apple Silicon); Linux not yet in UVR 6.',
          'Price: free; the maker accepts donations.',
          'License: MIT for the UVR code; each model has its own license.',
          'GPU: separate installers for NVIDIA, RTX 50, AMD Radeon and DirectML; a CPU-only run is possible.',
          'Maker: Anjok07 (a GitHub handle) writes the main code; no company is named.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Overview', anchor: 'overview' },
      { label: 'How to Get It', anchor: 'get-it' },
      { label: 'Requirements', anchor: 'requirements' },
      { label: 'Features', anchor: 'features' },
      { label: 'Privacy and Data Flow', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Remover is a free desktop app that separates a song into vocals, instruments and other stems using neural-network models that run on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a karaoke and remixing tool you install yourself. You load an audio file, pick a model, and the app writes separate audio files for each part. The README describes it as running entirely on your computer.',
          },
        ],
        items: [
          'UVR 6, a complete rebuild, was released for Windows on 11 December 2026; version 6.0.3 of 18 December added macOS builds for Apple Silicon and Intel.',
          'Windows has four installers by graphics card (NVIDIA, RTX 50, AMD Radeon, DirectML); the standard one also runs on the CPU.',
          'Linux is not in UVR 6 yet; the maker points Linux users to UVR 5.6 (September 2023), which needs a manual setup.',
          'The Windows and Mac installers are not signed, so both systems may show a warning on first start; the maker lists checksums and three official websites.',
          'PromptQuorum has not tested the app, so no claim here covers separation quality or speed.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Songs and recordings are usually protected by copyright. Whether separating a recording is allowed, even for private use, depends on the country and the rights holders\' terms; publishing, sampling or selling the result generally needs permission. Check the rights before you share anything. This is general information, not legal advice.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Overview',
        content: [
          '**Ultimate Vocal Remover is a free graphical app that removes vocals from audio files and separates instruments into stems.**',
          'The README lists Anjok07 as core developer and credits aufr33, who co-developed UVR 5 and trained many of its models; both are GitHub handles and no company is named. The maker\'s website says one person works on the main UVR code.',
          'UVR 6 is, in the maker\'s words, a complete rewrite of UVR 5. The GitHub release page shows version 6.0.0 for Windows on 11 December 2026, patch releases 6.0.1 on 12 December and 6.0.2 on 14 December, and 6.0.3 on 18 December, which added the Mac apps, four more interface languages and in-app updates on Windows. The older UVR 5.6 from 26 September 2023 stays available, and the maker says both can be installed side by side.',
          'UVR 6 keeps the MDX-Net, VR and Demucs model families and adds newer ones such as BS-Roformer, Mel-Band Roformer, SCNet, Bandit, Apollo, SpatialFormer and DeFormer, plus an ensemble mode, a model Download Center and fourteen audio tools. It also ships a command-line version for Windows.',
          'All descriptions here are maker statements. PromptQuorum has not run the app and has not compared its output with other tools.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'How to Get It',
        content: [
          '**Windows users pick one of four installers by graphics card, and Mac users pick one of two .dmg files by chip; Linux is not yet supported in UVR 6.**',
          'The maker names three official websites, [uvr6.ai](https://uvr6.ai), [ultimatevocalremover.com](https://ultimatevocalremover.com) and [ultimatevocalremover.ai](https://ultimatevocalremover.ai), and says that other sites using the UVR name are not official. Each release lists SHA-256 checksums. Installers that come in several files must be saved into one folder before running the .exe. The maker says one model, UVR-MDX-NET Inst HQ 5, comes with every installer; others are downloaded inside the app.',
        ],
        columns: ['Platform', 'How to get it'],
        rows: [
          { 'Platform': '[Windows: NVIDIA GTX 900 to RTX 40, or CPU only](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'How to get it': 'UVR_v6.0.3_setup.exe, about 1.8 GB' },
          { 'Platform': '[Windows: NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'How to get it': 'RTX50_setup.exe plus one .bin file, about 1.9 GB' },
          { 'Platform': '[Windows: AMD Radeon RX 7000 and 9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'How to get it': 'AMD_setup.exe plus two .bin files, about 3.1 GB' },
          { 'Platform': '[Windows: older Radeon, Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'How to get it': 'DirectML_setup.exe, about 350 MB' },
          { 'Platform': '[macOS: Apple Silicon or Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'How to get it': '.dmg per chip; unsigned, so use Open Anyway' },
          { 'Platform': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', 'How to get it': 'UVR 5.6 with manual Python setup; UVR 6 follows' },
          { 'Platform': '[Source code](https://github.com/Anjok07/ultimatevocalremovergui)', 'How to get it': 'GitHub repository (MIT license for the code)' },
        ],
        note: 'On a Mac, the maker\'s guide says to open the .dmg, drag the app into Applications, open it once, then choose Open Anyway under System Settings, Privacy & Security. The maker\'s guide advises comparing each file with the checksums on the release page. PromptQuorum cannot judge whether unsigned software is safe.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        content: [
          '**The UVR 6 pages PromptQuorum read name supported graphics cards and operating systems but give no figure for system RAM or video memory.**',
          'The maker says that if a song does not fit on the graphics card, UVR 6 makes room or moves the job to the processor, which is slower. The AMD Radeon build is slower than the NVIDIA build for processor-only work, according to the release notes.',
        ],
        columns: ['Item', 'Stated figure'],
        rows: [
          { 'Item': 'Operating system', 'Stated figure': 'Windows 10 or 11 (64-bit); macOS 12+ (Intel), 13.4+ (M1)' },
          { 'Item': 'NVIDIA GPU', 'Stated figure': 'GTX 900 series to RTX 50 series; RTX 50 has its own installer' },
          { 'Item': 'AMD / Intel GPU', 'Stated figure': 'RX 7000/9000: AMD build; older Radeon, Arc: DirectML' },
          { 'Item': 'Apple Silicon', 'Stated figure': 'GPU use needs macOS 14; macOS 13.4 runs without GPU' },
          { 'Item': 'CPU-only use', 'Stated figure': 'Supported; the standard installer falls back to the CPU' },
          { 'Item': 'System RAM and disk', 'Stated figure': 'RAM not stated; installers 0.35 to 3.1 GB plus models' },
          { 'Item': 'Models', 'Stated figure': 'Download Center; some need a free Hugging Face login' },
        ],
        note: 'UVR 5\'s README named a GTX 1060 with 6 GB as the minimum and 8 GB of VRAM as recommended; the UVR 6 pages read give no such figure. The maker says DeFormer models need a graphics card and, on the CPU alone, are very slow and can use 8 GB of memory or more.',
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**UVR 6 offers three workflows: Separation, Ensemble and Audio Tools.** The items below are maker statements from the README, the feature guide and the release notes.',
        ],
        items: [
          'Separation runs one model on a song, a batch or a folder; models include MDX-Net, VR, MDX23C, Demucs, BS-Roformer, Mel-Band Roformer, SCNet and Bandit.',
          'The Download Center lists community models in one table that can be sorted and searched; some models need a free Hugging Face login.',
          'The Finished Results window plays the stems, with mute, solo and pan, before anything is saved; Practice mode loops a part and shifts the key.',
          'Ensemble mode blends several models on one song, and model weights from 1 to 10 let one model count more in an Average algorithm.',
          'Fourteen Audio Tools include Time Stretch, Matchering, Apollo Restore and Audio to MIDI; the Audio to MIDI model is one users bring themselves.',
          'UVR_CLI.exe runs Separation and Ensemble from a script on Windows, with the same models and settings as the app.',
          'The app has seven languages, including Japanese, Korean, Simplified Chinese and Brazilian Portuguese; Windows can install updates from inside UVR.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**The README says UVR 6 runs on your computer and uses no account, tracking, analytics or advertising, and it lists what the app fetches online.**',
          'According to the README, audio, file names, settings and hardware details are not sent. At start, UVR checks the connection to github.com, loads a bulletin, an update check and model tables. Once a day it downloads one small file from GitHub so that GitHub counts how many copies were opened; the Count this copy option turns that off, and starting UVR with --offline stops all start-up requests. Models come from GitHub, Hugging Face, Google Drive, Zenodo and Meta\'s file server, and the README notes that those sites can see your IP address. PromptQuorum did not capture network traffic, so these are maker statements.',
          'The website footer links only a Contact address; PromptQuorum found no privacy policy, terms page or imprint there on 23 December 2026.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        content: [
          '**Ultimate Vocal Remover fits people who want free stem separation on their own machine and can handle some setup.**',
        ],
        items: [
          'Musicians and producers who want vocal-free practice tracks or stems for private use.',
          'DJs and hobbyists with an NVIDIA or AMD graphics card who are happy to try several models.',
          'Windows and Mac users who prefer a downloaded app over a hosted web service.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        content: [
          '**Ultimate Vocal Remover is a weaker fit in some cases, and several details remain unverified.**',
        ],
        items: [
          'Not a fit: Linux users who want UVR 6 now. The maker says Linux follows the Mac version without giving a date.',
          'Not a fit: people who need signed installers. The maker says the Windows and Mac installers are not signed yet.',
          'Unverified: separation quality and speed. PromptQuorum ran no tests. MusicRadar\'s test of 11 stem tools, published on 7 January 2026 before UVR 6, placed UVR fifth of its top five (13/20); it called the MDX-Net vocal separation "exceptional and entirely lossless" and the Demucs mode "decent for a free tool but not a threat to paid-for tools".',
          'Unverified: system RAM, video memory and disk needs for UVR 6, beyond the installer sizes.',
          'Unverified: network behaviour. The README\'s list of online requests is the maker\'s statement; PromptQuorum did not capture traffic.',
          'Unverified: the maker\'s location or legal entity. The developers are listed by GitHub handles and no page read names a company, so the directory shows no headquarters flag.',
          'Unverified: the license of each model. The maker says each model keeps its own license, shown in the Download Center, which PromptQuorum did not open; the release notes describe DeFormer and DrumSep 5 stem as for non-commercial use.',
          'Unverified: the experimental Radeon RX 5000 and RX 6000 support, and the RTX 50 and Intel Arc builds. The release notes say the maker had not yet tested them on real RTX 50, older Radeon or Arc cards at launch.',
          'Unverified: when Linux support for UVR 6 arrives.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover vs Alternatives',
        itemHeadings: true,
        content: [
          '**UVR is a local desktop app, while several alternatives run in the browser or as hosted services. PromptQuorum has not compared them hands-on.** The notes below come from the AlternativeTo listing and the UVR README, both read on 23 December 2026.',
        ],
        columns: ['Tool', 'Noted in sources'],
        rows: [
          { 'Tool': 'Ultimate Vocal Remover', 'Noted in sources': 'Free; MIT code; Windows and Mac in UVR 6, Linux in UVR 5' },
          { 'Tool': 'Demucs', 'Noted in sources': 'Model family run inside UVR; the README credits its authors' },
          { 'Tool': 'Spleeter', 'Noted in sources': 'Open-source (MIT) Python and TensorFlow tool (AlternativeTo)' },
          { 'Tool': 'moseca', 'Noted in sources': 'Free open-source (MIT) web app, self-hostable (AlternativeTo)' },
          { 'Tool': 'LALAL.AI', 'Noted in sources': 'Proprietary freemium separation service (AlternativeTo)' },
          { 'Tool': 'Fadr', 'Noted in sources': 'Proprietary freemium online stem tool (AlternativeTo)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Is Ultimate Vocal Remover free?',
            a: 'The README calls the app free and open source, and the website and README link a donation page for people who want to support the project. The sources describe no paid tier. The README says other sites that use the UVR name or charge for it are not the maker\'s, and names one independent exception, UVR Online.',
          },
          {
            q: 'Is UVR 6 released, and which version is current?',
            a: 'Yes. The GitHub release page shows UVR 6.0.0 for Windows on 11 December 2026 and version 6.0.3 on 18 December 2026, which added the Mac builds. UVR 5.6 from September 2023 remains available.',
          },
          {
            q: 'Which installer do I pick on Windows?',
            a: 'The maker\'s guide says: the standard installer for NVIDIA GTX 900 to RTX 40 cards or no supported card, a separate one for RTX 50, the AMD build for Radeon RX 7000 and 9000, and DirectML for older Radeon cards and Intel Arc. If the choice is wrong, Setup names the right one before installing.',
          },
          {
            q: 'Does Ultimate Vocal Remover run on Linux?',
            a: 'Not UVR 6 yet. The README says Linux comes after the Mac version without a date. UVR 5.6 lists a manual setup in a Python environment. PromptQuorum found no UVR 6 Linux download on 23 December 2026.',
          },
          {
            q: 'Is Ultimate Vocal Remover safe to download?',
            a: 'PromptQuorum cannot judge safety. The maker names three official websites and the GitHub release page, publishes SHA-256 checksums for each file, and warns that other sites using the name are not the maker\'s. Windows and macOS can warn on first start because the installers are not signed.',
          },
          {
            q: 'Do I need a graphics card?',
            a: 'No, according to the maker: the standard installer runs on the processor if no supported card is found, though more slowly. Some models, such as DeFormer, are very slow on the CPU alone. PromptQuorum has not measured speeds.',
          },
          {
            q: 'Is the MIT license enough to use the output commercially?',
            a: 'Not on its own. The README says the MIT license covers the UVR code only, and that each model and library keeps its own license. The rights to the songs you separate are a separate question that the README does not address.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Ultimate Vocal Remover 6 is worth trying if you want free, local stem separation on Windows or Mac and can accept unsigned installers and a technical interface.**',
          'On paper it covers a lot: classic and newer model families, ensembles, a model Download Center, a results player, a command-line tool and four installers matched to graphics cards. The GitHub release page shows four releases in the first week, and the README lists in detail what the app fetches online.',
          'The trade-offs are clear. UVR 6 was released on 11 December 2026, Linux users must stay on UVR 5, no privacy policy page or company is named, and hardware needs beyond the graphics-card list are unstated. PromptQuorum has not tested separation quality. Try it on a few songs you have the rights to use, and read the release notes before you update.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ultimate Vocal Remover website](https://ultimatevocalremover.com) — UVR 6 description, platform status, developer note, donation and contact links, read on 23 December 2026.',
          '[GitHub repository](https://github.com/Anjok07/ultimatevocalremovergui) — repository, last release on 18 December 2026, read on 23 December 2026.',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — downloads, privacy list, license and trademark note, credits, read on 23 December 2026.',
          '[Release v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — installers, file sizes, checksums, Mac opening steps, new features and fixes, read on 23 December 2026.',
          '[Release v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — first UVR 6 release of 11 December 2026 and its known limits, read on 23 December 2026.',
          '[Installation guide](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — which installer to choose, Mac steps, UVR 5 side by side, read on 23 December 2026.',
          '[Maker\'s development update (issue 2399)](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — the release plan before launch and the platform order, read on 23 December 2026.',
          '[MusicRadar test of 11 stem tools](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — third-party ranking of 7 January 2026, read on 23 December 2026.',
          '[AlternativeTo listing](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — alternative tools and their license and platform notes, read on 23 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — text-to-speech, speech-to-text and voice agents side by side.',
          '[Aiko Review](/power-local-llm/aiko-review) — an on-device audio app for Mac and iPhone.',
          '[Whisper.cpp Review](/power-local-llm/whisper-cpp-review) — the open engine behind many local speech tools.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-de.webp',
    title:
      'Ultimate Vocal Remover 6 – Rezension: kostenlose lokale Stem-Trennung',
    seoTitle:
      'Ultimate Vocal Remover 6: Rezension zum Stem-Trenner',
    intro:
      'Ultimate Vocal Remover (UVR) ist eine kostenlose Desktop-App, die einen Song mit neuronalen Modellen, die auf Ihrem eigenen Computer laufen, in Gesang, Instrumente und weitere Stems zerlegt. Diese Rezension behandelt UVR 6, das der Hersteller am 11. Dezember 2026 veröffentlicht hat. Sie stützt sich auf die Website des Herstellers, das GitHub-Repository mit README und Installationsanleitung sowie die Release-Notes bis Version 6.0.3. PromptQuorum hat die App nicht getestet.',
    metaDescription:
      'Ultimate Vocal Remover 6 (UVR6) trennt Songs kostenlos am PC in Gesang und Stems. Installer für Windows/Mac, GPU-Wahl, Lizenz, Datenschutz, offene Punkte.',
    twitterDescription:
      'Ultimate Vocal Remover 6 ist eine kostenlose Desktop-App mit MIT-lizenziertem Code, die Gesang und Stems lokal trennt. Installer, GPU-Wahl, Datenschutz und offene Punkte.',
    audience:
      'Musiker, Produzenten, DJs und Hobbyanwender, die Gesang und Instrumente von Songs auf dem eigenen Computer trennen möchten',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'Ultimate Vocal Remover Rezension',
      'Ultimate Vocal Remover Download',
      'UVR5',
      'UVR Linux',
      'Stem-Trennung Software',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6 ist eine kostenlose Desktop-App mit MIT-lizenziertem Code, die Gesang, Instrumente und Stems auf Ihrem eigenen Computer trennt;** der Hersteller hat UVR 6 am 11. Dezember 2026 und Version 6.0.3 am 18. Dezember veröffentlicht, mit Builds für Windows und Mac, Linux folgt noch.',
    quickAnswerTop: {
      de: {
        question: 'Was ist Ultimate Vocal Remover, und für wen ist es gedacht?',
        answer:
          'Ultimate Vocal Remover ist eine Desktop-App, die Gesang aus Songs entfernt und Audio mit MDX-Net-, VR-, Demucs-, Roformer- und weiteren Modellen in Stems trennt. Sie eignet sich für Menschen, die ein kostenloses Trennwerkzeug suchen, das auf dem eigenen Computer läuft, und die Modelle und Einstellungen selbst wählen möchten.',
        bullets: [
          'Plattformen: Windows 10 und 11, macOS 12+ (Intel), 13.4+ (Apple Silicon); Linux noch nicht in UVR 6.',
          'Preis: kostenlos; der Hersteller nimmt Spenden an.',
          'Lizenz: MIT für den UVR-Code; jedes Modell hat eine eigene Lizenz.',
          'GPU: eigene Installer für NVIDIA, RTX 50, AMD Radeon und DirectML; ein Lauf nur mit der CPU ist möglich.',
          'Hersteller: Anjok07 (ein GitHub-Name) schreibt den Hauptcode; keine Firma genannt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Überblick', anchor: 'overview' },
      { label: 'So bekommen Sie die App', anchor: 'get-it' },
      { label: 'Anforderungen', anchor: 'requirements' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Alternativen', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Remover ist eine kostenlose Desktop-App, die einen Song mit neuronalen Modellen, die auf Ihrem eigenen Computer laufen, in Gesang, Instrumente und weitere Stems trennt.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich ein Karaoke- und Remix-Werkzeug vor, das Sie selbst installieren. Sie laden eine Audiodatei, wählen ein Modell, und die App schreibt für jeden Teil eine eigene Audiodatei. Laut README läuft sie vollständig auf Ihrem Computer.',
          },
        ],
        items: [
          'UVR 6, eine komplette Neuentwicklung, erschien am 11. Dezember 2026 für Windows; Version 6.0.3 vom 18. Dezember brachte macOS-Builds für Apple Silicon und Intel.',
          'Windows hat vier Installer je nach Grafikkarte (NVIDIA, RTX 50, AMD Radeon, DirectML); der Standard-Installer läuft auch auf der CPU.',
          'Linux ist in UVR 6 noch nicht enthalten; der Hersteller verweist Linux-Nutzer auf UVR 5.6 (September 2023), das eine manuelle Einrichtung braucht.',
          'Die Installer für Windows und Mac sind nicht signiert, daher können beide Systeme beim ersten Start warnen; der Hersteller nennt Prüfsummen und drei offizielle Websites.',
          'PromptQuorum hat die App nicht getestet; keine Aussage hier betrifft Trennqualität oder Geschwindigkeit.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Songs und Aufnahmen sind in der Regel urheberrechtlich geschützt. Ob das Trennen einer Aufnahme erlaubt ist, auch für den privaten Gebrauch, hängt vom Land und von den Bedingungen der Rechteinhaber ab; das Veröffentlichen, Samplen oder Verkaufen des Ergebnisses braucht in der Regel eine Erlaubnis. Klären Sie die Rechte, bevor Sie etwas weitergeben. Dies ist eine allgemeine Information, keine Rechtsberatung.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Überblick',
        content: [
          '**Ultimate Vocal Remover ist eine kostenlose grafische App, die Gesang aus Audiodateien entfernt und Instrumente in Stems trennt.**',
          'Das README nennt Anjok07 als Kernentwickler und würdigt aufr33, der UVR 5 mitentwickelt und viele seiner Modelle trainiert hat; beides sind GitHub-Namen, eine Firma wird nicht genannt. Laut der Website des Herstellers arbeitet eine einzelne Person am Hauptcode von UVR.',
          'UVR 6 ist nach Angaben des Herstellers eine komplette Neuentwicklung von UVR 5. Die GitHub-Release-Seite zeigt Version 6.0.0 für Windows am 11. Dezember 2026, Patch-Releases 6.0.1 am 12. Dezember und 6.0.2 am 14. Dezember sowie 6.0.3 am 18. Dezember, die die Mac-Apps, vier weitere Oberflächensprachen und Updates in der App unter Windows brachte. Das ältere UVR 5.6 vom 26. September 2023 bleibt verfügbar; laut Hersteller lassen sich beide nebeneinander installieren.',
          'UVR 6 behält die Modellfamilien MDX-Net, VR und Demucs und ergänzt neuere wie BS-Roformer, Mel-Band Roformer, SCNet, Bandit, Apollo, SpatialFormer und DeFormer, dazu einen Ensemble-Modus, ein Download-Center für Modelle und vierzehn Audiowerkzeuge. Für Windows gibt es außerdem eine Kommandozeilenversion.',
          'Alle Beschreibungen hier sind Aussagen des Herstellers. PromptQuorum hat die App nicht ausgeführt und ihre Ergebnisse nicht mit anderen Werkzeugen verglichen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'So bekommen Sie die App',
        content: [
          '**Unter Windows wählen Sie je nach Grafikkarte einen von vier Installern, am Mac je nach Chip eine von zwei .dmg-Dateien; Linux wird in UVR 6 noch nicht unterstützt.**',
          'Der Hersteller nennt drei offizielle Websites, [uvr6.ai](https://uvr6.ai), [ultimatevocalremover.com](https://ultimatevocalremover.com) und [ultimatevocalremover.ai](https://ultimatevocalremover.ai), und sagt, dass andere Seiten, die den Namen UVR verwenden, nicht offiziell sind. Jedes Release listet SHA-256-Prüfsummen. Installer, die aus mehreren Dateien bestehen, müssen vor dem Start der .exe in denselben Ordner geladen werden. Laut Hersteller liegt jedem Installer ein Modell bei, UVR-MDX-NET Inst HQ 5; weitere lädt man in der App herunter.',
        ],
        columns: ['Plattform', 'So bekommen Sie die App'],
        rows: [
          { 'Plattform': '[Windows: NVIDIA GTX 900 bis RTX 40 oder nur CPU](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'So bekommen Sie die App': 'UVR_v6.0.3_setup.exe, rund 1,8 GB' },
          { 'Plattform': '[Windows: NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'So bekommen Sie die App': 'RTX50_setup.exe plus eine .bin-Datei, rund 1,9 GB' },
          { 'Plattform': '[Windows: AMD Radeon RX 7000 und 9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'So bekommen Sie die App': 'AMD_setup.exe plus zwei .bin-Dateien, rund 3,1 GB' },
          { 'Plattform': '[Windows: ältere Radeon, Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'So bekommen Sie die App': 'DirectML_setup.exe, rund 350 MB' },
          { 'Plattform': '[macOS: Apple Silicon oder Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'So bekommen Sie die App': '.dmg je Chip; unsigniert, daher „Dennoch öffnen“' },
          { 'Plattform': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', 'So bekommen Sie die App': 'UVR 5.6 mit manueller Python-Einrichtung; UVR 6 folgt' },
          { 'Plattform': '[Quellcode](https://github.com/Anjok07/ultimatevocalremovergui)', 'So bekommen Sie die App': 'GitHub-Repository (MIT-Lizenz für den Code)' },
        ],
        note: 'Am Mac gilt laut Anleitung des Herstellers: die .dmg öffnen, die App in „Programme“ ziehen, einmal öffnen und dann unter Systemeinstellungen, Datenschutz & Sicherheit „Dennoch öffnen“ wählen. Die Anleitung des Herstellers rät, jede Datei mit den Prüfsummen auf der Release-Seite zu vergleichen. PromptQuorum kann nicht beurteilen, ob unsignierte Software sicher ist.',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen',
        content: [
          '**Die von PromptQuorum gelesenen UVR-6-Seiten nennen unterstützte Grafikkarten und Betriebssysteme, aber keine Angabe zu Arbeitsspeicher oder Grafikspeicher.**',
          'Laut Hersteller schafft UVR 6 Platz oder verlagert die Aufgabe auf den Prozessor, wenn ein Song nicht auf die Grafikkarte passt; das ist langsamer. Der AMD-Radeon-Build ist laut Release-Notes bei reiner Prozessor-Arbeit langsamer als der NVIDIA-Build.',
        ],
        columns: ['Element', 'Angegebener Wert'],
        rows: [
          { 'Element': 'Betriebssystem', 'Angegebener Wert': 'Windows 10 oder 11 (64 Bit); macOS 12+ (Intel), 13.4+ (M1)' },
          { 'Element': 'NVIDIA-GPU', 'Angegebener Wert': 'GTX 900 bis RTX 50; RTX 50 hat einen eigenen Installer' },
          { 'Element': 'AMD- / Intel-GPU', 'Angegebener Wert': 'RX 7000/9000: AMD-Build; ältere Radeon, Arc: DirectML' },
          { 'Element': 'Apple Silicon', 'Angegebener Wert': 'GPU-Nutzung braucht macOS 14; macOS 13.4 läuft ohne GPU' },
          { 'Element': 'Nur CPU', 'Angegebener Wert': 'Möglich; der Standard-Installer weicht auf die CPU aus' },
          { 'Element': 'Arbeitsspeicher, Platz', 'Angegebener Wert': 'RAM nicht genannt; Installer 0,35 bis 3,1 GB plus Modelle' },
          { 'Element': 'Modelle', 'Angegebener Wert': 'Download-Center; einige brauchen ein kostenloses Hugging-Face-Konto' },
        ],
        note: 'Das README von UVR 5 nannte als Minimum eine GTX 1060 mit 6 GB und 8 GB VRAM als Empfehlung; die gelesenen UVR-6-Seiten nennen keine solche Angabe. Laut Hersteller brauchen DeFormer-Modelle eine Grafikkarte und sind allein auf der CPU sehr langsam und können 8 GB Speicher oder mehr belegen.',
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**UVR 6 bietet drei Arbeitsabläufe: Separation, Ensemble und Audio Tools.** Die Punkte unten sind Aussagen des Herstellers aus README, Funktionsübersicht und Release-Notes.',
        ],
        items: [
          'Separation lässt ein Modell auf einen Song, einen Stapel oder einen Ordner laufen; zu den Modellen zählen MDX-Net, VR, MDX23C, Demucs, BS-Roformer, Mel-Band Roformer, SCNet und Bandit.',
          'Das Download-Center listet Community-Modelle in einer sortier- und durchsuchbaren Tabelle; einige Modelle brauchen ein kostenloses Hugging-Face-Konto.',
          'Das Fenster Finished Results spielt die Stems vor dem Speichern ab, mit Stummschaltung, Solo und Panorama; der Übungsmodus wiederholt eine Stelle und verschiebt die Tonart.',
          'Der Ensemble-Modus mischt mehrere Modelle für einen Song, und Modellgewichte von 1 bis 10 lassen ein Modell bei einem Average-Algorithmus stärker zählen.',
          'Vierzehn Audio Tools umfassen Time Stretch, Matchering, Apollo Restore und Audio to MIDI; das Modell für Audio to MIDI bringen Nutzer selbst mit.',
          'UVR_CLI.exe führt Separation und Ensemble unter Windows aus einem Skript aus, mit denselben Modellen und Einstellungen wie die App.',
          'Die App gibt es in sieben Sprachen, darunter Japanisch, Koreanisch, vereinfachtes Chinesisch und brasilianisches Portugiesisch; Windows kann Updates aus UVR heraus installieren.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**Laut README läuft UVR 6 auf Ihrem Computer und nutzt kein Konto, kein Tracking, keine Analyse und keine Werbung; es listet auf, was die App online abruft.**',
          'Nach dem README werden Audio, Dateinamen, Einstellungen und Hardwaredaten nicht gesendet. Beim Start prüft UVR die Verbindung zu github.com und lädt eine Mitteilung, eine Update-Prüfung und Modelltabellen. Einmal täglich lädt es eine kleine Datei von GitHub, damit GitHub zählt, wie viele Kopien geöffnet wurden; die Option „Count this copy“ schaltet das ab, und ein Start mit --offline stoppt alle Anfragen beim Start. Modelle kommen von GitHub, Hugging Face, Google Drive, Zenodo und Metas Dateiserver, und das README weist darauf hin, dass diese Seiten Ihre IP-Adresse sehen können. PromptQuorum hat keinen Netzwerkverkehr mitgeschnitten; dies sind Aussagen des Herstellers.',
          'Die Fußzeile der Website verlinkt nur eine Kontaktadresse; PromptQuorum fand dort am 23. Dezember 2026 keine Datenschutzerklärung, keine Nutzungsbedingungen und kein Impressum.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        content: [
          '**Ultimate Vocal Remover passt zu Menschen, die kostenlose Stem-Trennung auf dem eigenen Rechner wollen und etwas Einrichtung bewältigen.**',
        ],
        items: [
          'Musiker und Produzenten, die gesangsfreie Übungsspuren oder Stems für den privaten Gebrauch möchten.',
          'DJs und Hobbyanwender mit NVIDIA- oder AMD-Grafikkarte, die gern mehrere Modelle ausprobieren.',
          'Windows- und Mac-Nutzer, die eine heruntergeladene App einem gehosteten Webdienst vorziehen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        content: [
          '**Ultimate Vocal Remover passt in manchen Fällen weniger gut, und mehrere Details sind nicht überprüft.**',
        ],
        items: [
          'Nicht geeignet: Linux-Nutzer, die UVR 6 jetzt wollen. Laut Hersteller folgt Linux auf die Mac-Version, ohne Datum.',
          'Nicht geeignet: Menschen, die signierte Installer brauchen. Laut Hersteller sind die Installer für Windows und Mac noch nicht signiert.',
          'Nicht überprüft: Trennqualität und Geschwindigkeit. PromptQuorum hat keine Tests durchgeführt. Der Test von MusicRadar mit 11 Stem-Werkzeugen, veröffentlicht am 7. Januar 2026 vor UVR 6, setzte UVR auf Platz fünf seiner Top Five (13/20); die Trennung des Gesangs mit MDX-Net nannte er „exceptional and entirely lossless“ und den Demucs-Modus „decent for a free tool but not a threat to paid-for tools“.',
          'Nicht überprüft: Arbeitsspeicher-, Grafikspeicher- und Platzbedarf von UVR 6 über die Größe der Installer hinaus.',
          'Nicht überprüft: das Netzwerkverhalten. Die Liste der Online-Anfragen im README ist eine Aussage des Herstellers; PromptQuorum hat keinen Datenverkehr mitgeschnitten.',
          'Nicht überprüft: Standort oder Rechtsträger des Herstellers. Die Entwickler sind mit GitHub-Namen aufgeführt, und keine gelesene Seite nennt eine Firma; daher zeigt das Verzeichnis keine Länderflagge.',
          'Nicht überprüft: die Lizenz jedes Modells. Laut Hersteller behält jedes Modell seine eigene Lizenz, die im Download-Center steht und die PromptQuorum nicht geöffnet hat; die Release-Notes beschreiben DeFormer und DrumSep 5 stem als nur für nicht kommerzielle Nutzung.',
          'Nicht überprüft: die experimentelle Unterstützung für Radeon RX 5000 und RX 6000 sowie die Builds für RTX 50 und Intel Arc. Laut Release-Notes hatte der Hersteller sie zum Start nicht auf echten RTX-50-, älteren Radeon- oder Arc-Karten getestet.',
          'Nicht überprüft: wann die Linux-Unterstützung für UVR 6 erscheint.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover im Vergleich zu Alternativen',
        itemHeadings: true,
        content: [
          '**UVR ist eine lokale Desktop-App, während mehrere Alternativen im Browser oder als gehostete Dienste laufen. PromptQuorum hat sie nicht praktisch verglichen.** Die Hinweise unten stammen aus dem AlternativeTo-Eintrag und dem UVR-README, beide gelesen am 23. Dezember 2026.',
        ],
        columns: ['Werkzeug', 'In den Quellen vermerkt'],
        rows: [
          { 'Werkzeug': 'Ultimate Vocal Remover', 'In den Quellen vermerkt': 'Kostenlos; MIT-Code; Windows und Mac in UVR 6, Linux in UVR 5' },
          { 'Werkzeug': 'Demucs', 'In den Quellen vermerkt': 'Modellfamilie, die in UVR läuft; das README nennt die Autoren' },
          { 'Werkzeug': 'Spleeter', 'In den Quellen vermerkt': 'Open-Source-Werkzeug (MIT) mit Python und TensorFlow (AlternativeTo)' },
          { 'Werkzeug': 'moseca', 'In den Quellen vermerkt': 'Kostenlose Open-Source-Web-App (MIT), selbst hostbar (AlternativeTo)' },
          { 'Werkzeug': 'LALAL.AI', 'In den Quellen vermerkt': 'Proprietärer Freemium-Trenndienst (AlternativeTo)' },
          { 'Werkzeug': 'Fadr', 'In den Quellen vermerkt': 'Proprietäres Freemium-Online-Werkzeug für Stems (AlternativeTo)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Ist Ultimate Vocal Remover kostenlos?',
            a: 'Laut README ist die App kostenlos und quelloffen, und Website und README verlinken eine Spendenseite für alle, die das Projekt unterstützen möchten. Die Quellen beschreiben keine Bezahlstufe. Laut README gehören andere Seiten, die den Namen UVR verwenden oder dafür Geld verlangen, nicht zum Hersteller; eine unabhängige Ausnahme, UVR Online, wird genannt.',
          },
          {
            q: 'Ist UVR6 erschienen, und welche Version ist aktuell?',
            a: 'Ja. Die GitHub-Release-Seite zeigt UVR 6.0.0 für Windows am 11. Dezember 2026 und Version 6.0.3 am 18. Dezember 2026, die die Mac-Builds brachte. UVR 5.6 vom September 2023 bleibt verfügbar.',
          },
          {
            q: 'Welchen Installer nehme ich unter Windows?',
            a: 'Laut Anleitung des Herstellers: den Standard-Installer für NVIDIA-Karten von GTX 900 bis RTX 40 oder wenn keine unterstützte Karte vorhanden ist, einen eigenen für RTX 50, den AMD-Build für Radeon RX 7000 und 9000 sowie DirectML für ältere Radeon-Karten und Intel Arc. Bei falscher Wahl nennt das Setup vor der Installation den richtigen.',
          },
          {
            q: 'Läuft Ultimate Vocal Remover unter Linux?',
            a: 'UVR 6 noch nicht. Laut README folgt Linux nach der Mac-Version, ohne Datum. UVR 5.6 nennt eine manuelle Einrichtung in einer Python-Umgebung. PromptQuorum fand am 23. Dezember 2026 keinen Linux-Download für UVR 6.',
          },
          {
            q: 'Ist Ultimate Vocal Remover sicher herunterzuladen?',
            a: 'PromptQuorum kann die Sicherheit nicht beurteilen. Der Hersteller nennt drei offizielle Websites und die GitHub-Release-Seite, veröffentlicht SHA-256-Prüfsummen für jede Datei und warnt, dass andere Seiten mit dem Namen nicht vom Hersteller stammen. Windows und macOS können beim ersten Start warnen, weil die Installer nicht signiert sind.',
          },
          {
            q: 'Brauche ich eine Grafikkarte?',
            a: 'Laut Hersteller nein: Der Standard-Installer läuft auf dem Prozessor, wenn keine unterstützte Karte gefunden wird, allerdings langsamer. Manche Modelle, etwa DeFormer, sind allein auf der CPU sehr langsam. PromptQuorum hat keine Geschwindigkeiten gemessen.',
          },
          {
            q: 'Reicht die MIT-Lizenz, um die Ergebnisse kommerziell zu nutzen?',
            a: 'Nicht allein. Laut README deckt die MIT-Lizenz nur den UVR-Code ab; jedes Modell und jede Bibliothek behält eine eigene Lizenz. Die Rechte an den getrennten Songs sind eine eigene Frage, die das README nicht behandelt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          '**Ultimate Vocal Remover 6 lohnt einen Versuch, wenn Sie kostenlose lokale Stem-Trennung unter Windows oder Mac wollen und unsignierte Installer sowie eine technische Oberfläche in Kauf nehmen.**',
          'Auf dem Papier deckt es viel ab: klassische und neuere Modellfamilien, Ensembles, ein Download-Center für Modelle, einen Ergebnis-Player, ein Kommandozeilenwerkzeug und vier auf Grafikkarten abgestimmte Installer. Die GitHub-Release-Seite zeigt vier Releases in der ersten Woche, und das README listet genau auf, was die App online abruft.',
          'Die Abstriche sind klar. UVR 6 wurde am 11. Dezember 2026 veröffentlicht, Linux-Nutzer müssen bei UVR 5 bleiben, eine Datenschutzerklärung und eine Firma sind nicht genannt, und der Hardwarebedarf jenseits der Grafikkartenliste ist offen. PromptQuorum hat die Trennqualität nicht getestet. Probieren Sie es an einigen Songs, deren Rechte Sie besitzen, und lesen Sie vor einem Update die Release-Notes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Ultimate Vocal Remover](https://ultimatevocalremover.com) — Beschreibung von UVR 6, Plattformstand, Hinweis des Entwicklers, Spenden- und Kontaktlinks, gelesen am 23. Dezember 2026.',
          '[GitHub-Repository](https://github.com/Anjok07/ultimatevocalremovergui) — Repository, letztes Release am 18. Dezember 2026, gelesen am 23. Dezember 2026.',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — Downloads, Datenschutzliste, Lizenz- und Markenhinweis, Danksagungen, gelesen am 23. Dezember 2026.',
          '[Release v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — Installer, Dateigrößen, Prüfsummen, Schritte zum Öffnen am Mac, neue Funktionen und Korrekturen, gelesen am 23. Dezember 2026.',
          '[Release v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — erstes UVR-6-Release vom 11. Dezember 2026 und seine bekannten Grenzen, gelesen am 23. Dezember 2026.',
          '[Installationsanleitung](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — Installerwahl, Schritte am Mac, UVR 5 parallel, gelesen am 23. Dezember 2026.',
          '[Entwicklungsupdate des Herstellers (Issue 2399)](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — Veröffentlichungsplan vor dem Start und Reihenfolge der Plattformen, gelesen am 23. Dezember 2026.',
          '[MusicRadar-Test von 11 Stem-Werkzeugen](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — Drittanbieter-Ranking vom 7. Januar 2026, gelesen am 23. Dezember 2026.',
          '[AlternativeTo-Eintrag](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — Alternativen mit Hinweisen zu Lizenz und Plattformen, gelesen am 23. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Lokale Sprach- und Audiowerkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Text-to-Speech, Speech-to-Text und Sprachagenten nebeneinander.',
          '[Aiko-Rezension](/de/power-local-llm/aiko-review) — eine Audio-App auf dem Gerät für Mac und iPhone.',
          '[Whisper.cpp-Rezension](/de/power-local-llm/whisper-cpp-review) — die offene Engine hinter vielen lokalen Sprachwerkzeugen.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-es.webp',
    title:
      'Reseña de Ultimate Vocal Remover 6: separación local de stems gratis',
    seoTitle:
      'Reseña de Ultimate Vocal Remover 6: separador de stems',
    intro:
      'Ultimate Vocal Remover (UVR) es una app de escritorio gratuita que separa una canción en voz, instrumentos y otros stems con modelos de redes neuronales que se ejecutan en tu propio ordenador. Esta reseña trata UVR 6, que el desarrollador publicó el 11 de diciembre de 2026, y se basa en el sitio web del desarrollador, el repositorio de GitHub con su README y la guía de instalación, y las notas de versión hasta la 6.0.3. PromptQuorum no ha probado la app.',
    metaDescription:
      'Ultimate Vocal Remover 6 (UVR6) separa canciones en voz y stems en tu PC gratis. Instaladores Windows/Mac, elección de GPU, licencia, privacidad y dudas.',
    twitterDescription:
      'Ultimate Vocal Remover 6 es una app de escritorio gratuita con código bajo licencia MIT que separa voz y stems en local. Instaladores, GPU, privacidad y dudas abiertas.',
    audience:
      'Músicos, productores, DJ y aficionados que quieren separar voz e instrumentos de canciones en su propio ordenador',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'reseña Ultimate Vocal Remover',
      'descargar Ultimate Vocal Remover',
      'UVR5',
      'UVR Linux',
      'software de separación de stems',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6 es una app de escritorio gratuita, con código bajo licencia MIT, que separa voz, instrumentos y stems en tu PC;** UVR 6 salió el 11 de diciembre de 2026 y la 6.0.3 el 18 de diciembre, con Windows y Mac; Linux sigue pendiente.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es Ultimate Vocal Remover y para quién es?',
        answer:
          'Ultimate Vocal Remover es una app de escritorio que quita la voz de las canciones y separa el audio en stems con modelos MDX-Net, VR, Demucs, Roformer y otros. Encaja con quien quiere una herramienta de separación gratuita que se ejecute en su propio ordenador y le da igual elegir entre modelos y ajustes.',
        bullets: [
          'Plataformas: Windows 10 y 11, macOS 12+ (Intel), 13.4+ (Apple Silicon); Linux aún no está en UVR 6.',
          'Precio: gratis; el desarrollador acepta donaciones.',
          'Licencia: MIT para el código de UVR; cada modelo tiene su propia licencia.',
          'GPU: instaladores distintos para NVIDIA, RTX 50, AMD Radeon y DirectML; es posible ejecutarlo solo con la CPU.',
          'Desarrollador: Anjok07 (un usuario de GitHub) escribe el código principal; no se nombra ninguna empresa.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Resumen', anchor: 'overview' },
      { label: 'Cómo conseguirla', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Remover es una app de escritorio gratuita que separa una canción en voz, instrumentos y otros stems con modelos de redes neuronales que se ejecutan en tu propio ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en una herramienta de karaoke y remezclas que instalas tú mismo. Cargas un archivo de audio, eliges un modelo y la app escribe un archivo de audio para cada parte. El README dice que se ejecuta por completo en tu ordenador.',
          },
        ],
        items: [
          'UVR 6, una reconstrucción completa, salió para Windows el 11 de diciembre de 2026; la versión 6.0.3 del 18 de diciembre añadió compilaciones para macOS con Apple Silicon e Intel.',
          'Windows tiene cuatro instaladores según la tarjeta gráfica (NVIDIA, RTX 50, AMD Radeon, DirectML); el estándar también funciona con la CPU.',
          'Linux aún no está en UVR 6; el desarrollador remite a los usuarios de Linux a UVR 5.6 (septiembre de 2023), que requiere una configuración manual.',
          'Los instaladores de Windows y Mac no están firmados, así que ambos sistemas pueden mostrar un aviso en el primer arranque; el desarrollador publica sumas de comprobación y tres sitios oficiales.',
          'PromptQuorum no ha probado la app, así que ninguna afirmación de aquí se refiere a la calidad ni a la velocidad de la separación.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Las canciones y grabaciones suelen estar protegidas por derechos de autor. Si se permite separar una grabación, incluso para uso privado, depende del país y de las condiciones de los titulares de los derechos; publicar, samplear o vender el resultado suele requerir permiso. Comprueba los derechos antes de compartir nada. Es información general, no asesoramiento jurídico.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Resumen',
        content: [
          '**Ultimate Vocal Remover es una app gráfica gratuita que quita la voz de archivos de audio y separa los instrumentos en stems.**',
          'El README nombra a Anjok07 como desarrollador principal y reconoce a aufr33, que codesarrolló UVR 5 y entrenó muchos de sus modelos; ambos son usuarios de GitHub y no se nombra ninguna empresa. El sitio web del desarrollador dice que una sola persona trabaja en el código principal de UVR.',
          'Según el desarrollador, UVR 6 es una reescritura completa de UVR 5. La página de versiones de GitHub muestra la 6.0.0 para Windows el 11 de diciembre de 2026, las revisiones 6.0.1 el 12 de diciembre y 6.0.2 el 14 de diciembre, y la 6.0.3 el 18 de diciembre, que añadió las apps para Mac, cuatro idiomas más de interfaz y actualizaciones dentro de la app en Windows. UVR 5.6, del 26 de septiembre de 2023, sigue disponible, y el desarrollador dice que ambas pueden instalarse a la vez.',
          'UVR 6 mantiene las familias de modelos MDX-Net, VR y Demucs y añade otras más nuevas, como BS-Roformer, Mel-Band Roformer, SCNet, Bandit, Apollo, SpatialFormer y DeFormer, además de un modo ensemble, un Download Center de modelos y catorce herramientas de audio. También incluye una versión de línea de comandos para Windows.',
          'Todas las descripciones de aquí son afirmaciones del desarrollador. PromptQuorum no ha ejecutado la app ni ha comparado sus resultados con los de otras herramientas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirla',
        content: [
          '**En Windows eliges uno de cuatro instaladores según la tarjeta gráfica y en Mac uno de dos archivos .dmg según el chip; Linux aún no es compatible en UVR 6.**',
          'El desarrollador nombra tres sitios oficiales, [uvr6.ai](https://uvr6.ai), [ultimatevocalremover.com](https://ultimatevocalremover.com) y [ultimatevocalremover.ai](https://ultimatevocalremover.ai), y dice que otros sitios que usan el nombre UVR no son oficiales. Cada versión lista sumas de comprobación SHA-256. Los instaladores que vienen en varios archivos deben guardarse en una misma carpeta antes de ejecutar el .exe. El desarrollador dice que todos los instaladores incluyen un modelo, UVR-MDX-NET Inst HQ 5; los demás se descargan dentro de la app.',
        ],
        columns: ['Plataforma', 'Cómo conseguirla'],
        rows: [
          { 'Plataforma': '[Windows: NVIDIA GTX 900 a RTX 40, o solo CPU](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Cómo conseguirla': 'UVR_v6.0.3_setup.exe, unos 1,8 GB' },
          { 'Plataforma': '[Windows: NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Cómo conseguirla': 'RTX50_setup.exe más un archivo .bin, unos 1,9 GB' },
          { 'Plataforma': '[Windows: AMD Radeon RX 7000 y 9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Cómo conseguirla': 'AMD_setup.exe más dos archivos .bin, unos 3,1 GB' },
          { 'Plataforma': '[Windows: Radeon antiguas, Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Cómo conseguirla': 'DirectML_setup.exe, unos 350 MB' },
          { 'Plataforma': '[macOS: Apple Silicon o Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Cómo conseguirla': '.dmg por chip; sin firmar, usa «Abrir igualmente»' },
          { 'Plataforma': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', 'Cómo conseguirla': 'UVR 5.6 con configuración manual en Python; UVR 6 llegará' },
          { 'Plataforma': '[Código fuente](https://github.com/Anjok07/ultimatevocalremovergui)', 'Cómo conseguirla': 'Repositorio de GitHub (licencia MIT para el código)' },
        ],
        note: 'En Mac, la guía del desarrollador indica abrir el .dmg, arrastrar la app a Aplicaciones, abrirla una vez y elegir «Abrir igualmente» en Ajustes del Sistema, Privacidad y seguridad. La guía del desarrollador aconseja comparar cada archivo con las sumas de comprobación de la página de versiones. PromptQuorum no puede juzgar si el software sin firmar es seguro.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**Las páginas de UVR 6 que leyó PromptQuorum indican las tarjetas gráficas y los sistemas operativos compatibles, pero no dan ninguna cifra de RAM ni de memoria de vídeo.**',
          'El desarrollador dice que, si una canción no cabe en la tarjeta gráfica, UVR 6 libera espacio o pasa el trabajo al procesador, que es más lento. Según las notas de versión, la compilación para AMD Radeon es más lenta que la de NVIDIA cuando el trabajo va solo por procesador.',
        ],
        columns: ['Elemento', 'Cifra indicada'],
        rows: [
          { 'Elemento': 'Sistema operativo', 'Cifra indicada': 'Windows 10 u 11 (64 bits); macOS 12+ (Intel), 13.4+ (M1)' },
          { 'Elemento': 'GPU NVIDIA', 'Cifra indicada': 'De GTX 900 a RTX 50; RTX 50 tiene instalador propio' },
          { 'Elemento': 'GPU AMD / Intel', 'Cifra indicada': 'RX 7000/9000: AMD; Radeon antiguas, Arc: DirectML' },
          { 'Elemento': 'Apple Silicon', 'Cifra indicada': 'La GPU requiere macOS 14; macOS 13.4 funciona sin GPU' },
          { 'Elemento': 'Solo CPU', 'Cifra indicada': 'Posible; el instalador estándar recurre a la CPU' },
          { 'Elemento': 'RAM y disco', 'Cifra indicada': 'RAM no indicada; instaladores de 0,35 a 3,1 GB más modelos' },
          { 'Elemento': 'Modelos', 'Cifra indicada': 'Download Center; algunos piden cuenta gratis de Hugging Face' },
        ],
        note: 'El README de UVR 5 indicaba como mínimo una GTX 1060 de 6 GB y recomendaba 8 GB de VRAM; las páginas de UVR 6 leídas no dan esa cifra. Según el desarrollador, los modelos DeFormer necesitan una tarjeta gráfica y, solo con la CPU, son muy lentos y pueden usar 8 GB de memoria o más.',
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**UVR 6 ofrece tres flujos de trabajo: Separation, Ensemble y Audio Tools.** Los puntos siguientes son afirmaciones del desarrollador tomadas del README, la guía de funciones y las notas de versión.',
        ],
        items: [
          'Separation ejecuta un modelo sobre una canción, un lote o una carpeta; entre los modelos están MDX-Net, VR, MDX23C, Demucs, BS-Roformer, Mel-Band Roformer, SCNet y Bandit.',
          'El Download Center lista modelos de la comunidad en una tabla que se puede ordenar y buscar; algunos modelos piden una cuenta gratuita de Hugging Face.',
          'La ventana Finished Results reproduce los stems antes de guardar nada, con silencio, solo y balance; el modo Practice repite un fragmento y cambia la tonalidad.',
          'El modo Ensemble combina varios modelos sobre una canción, y los pesos de modelo de 1 a 10 hacen que un modelo cuente más en un algoritmo Average.',
          'Las catorce Audio Tools incluyen Time Stretch, Matchering, Apollo Restore y Audio to MIDI; el modelo de Audio to MIDI lo aportan los propios usuarios.',
          'UVR_CLI.exe ejecuta Separation y Ensemble desde un script en Windows, con los mismos modelos y ajustes que la app.',
          'La app tiene siete idiomas, entre ellos japonés, coreano, chino simplificado y portugués de Brasil; Windows puede instalar actualizaciones desde dentro de UVR.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**El README dice que UVR 6 se ejecuta en tu ordenador y no usa cuenta, rastreo, analítica ni publicidad, y lista lo que la app descarga en línea.**',
          'Según el README, no se envían el audio, los nombres de archivo, los ajustes ni los datos del equipo. Al arrancar, UVR comprueba la conexión con github.com y carga un boletín, una comprobación de actualizaciones y tablas de modelos. Una vez al día descarga un archivo pequeño de GitHub para que GitHub cuente cuántas copias se abrieron; la opción Count this copy lo desactiva, y arrancar UVR con --offline detiene todas las peticiones del arranque. Los modelos vienen de GitHub, Hugging Face, Google Drive, Zenodo y el servidor de archivos de Meta, y el README advierte de que esos sitios pueden ver tu dirección IP. PromptQuorum no capturó tráfico de red, así que son afirmaciones del desarrollador.',
          'El pie de página del sitio web solo enlaza una dirección de contacto; PromptQuorum no encontró allí ninguna política de privacidad, términos ni aviso legal el 23 de diciembre de 2026.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        content: [
          '**Ultimate Vocal Remover encaja con quien quiere separar stems gratis en su propio equipo y puede encargarse de una pequeña configuración.**',
        ],
        items: [
          'Músicos y productores que quieren pistas de práctica sin voz o stems para uso privado.',
          'DJ y aficionados con una tarjeta gráfica NVIDIA o AMD a quienes les gusta probar varios modelos.',
          'Usuarios de Windows y Mac que prefieren una app descargada a un servicio web alojado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        content: [
          '**Ultimate Vocal Remover encaja peor en algunos casos, y varios detalles siguen sin verificarse.**',
        ],
        items: [
          'No encaja: usuarios de Linux que quieren UVR 6 ya. El desarrollador dice que Linux llegará después de la versión para Mac, sin fecha.',
          'No encaja: quien necesita instaladores firmados. El desarrollador dice que los instaladores de Windows y Mac aún no están firmados.',
          'Sin verificar: calidad y velocidad de la separación. PromptQuorum no hizo pruebas. La prueba de MusicRadar con 11 herramientas de stems, publicada el 7 de enero de 2026, antes de UVR 6, situó a UVR quinto de sus cinco primeros (13/20); calificó la separación de voz con MDX-Net de «exceptional and entirely lossless» y el modo Demucs de «decent for a free tool but not a threat to paid-for tools».',
          'Sin verificar: necesidades de RAM, memoria de vídeo y disco de UVR 6, más allá del tamaño de los instaladores.',
          'Sin verificar: el comportamiento de red. La lista de peticiones en línea del README es una afirmación del desarrollador; PromptQuorum no capturó tráfico.',
          'Sin verificar: la ubicación o la entidad legal del desarrollador. Los desarrolladores aparecen con usuarios de GitHub y ninguna página leída nombra una empresa, por eso el directorio no muestra bandera de sede.',
          'Sin verificar: la licencia de cada modelo. El desarrollador dice que cada modelo conserva su propia licencia, indicada en el Download Center, que PromptQuorum no abrió; las notas de versión describen DeFormer y DrumSep 5 stem como de uso no comercial.',
          'Sin verificar: la compatibilidad experimental con Radeon RX 5000 y RX 6000 y las compilaciones para RTX 50 e Intel Arc. Según las notas de versión, al lanzamiento el desarrollador no las había probado en tarjetas RTX 50, Radeon antiguas o Arc reales.',
          'Sin verificar: cuándo llegará la compatibilidad con Linux de UVR 6.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover frente a las alternativas',
        itemHeadings: true,
        content: [
          '**UVR es una app de escritorio local, mientras que varias alternativas funcionan en el navegador o como servicios alojados. PromptQuorum no las ha comparado en la práctica.** Las notas de abajo proceden del listado de AlternativeTo y del README de UVR, leídos el 23 de diciembre de 2026.',
        ],
        columns: ['Herramienta', 'Indicado en las fuentes'],
        rows: [
          { 'Herramienta': 'Ultimate Vocal Remover', 'Indicado en las fuentes': 'Gratis; código MIT; Windows y Mac en UVR 6, Linux en UVR 5' },
          { 'Herramienta': 'Demucs', 'Indicado en las fuentes': 'Familia de modelos que se ejecuta dentro de UVR; el README cita a sus autores' },
          { 'Herramienta': 'Spleeter', 'Indicado en las fuentes': 'Herramienta de código abierto (MIT) con Python y TensorFlow (AlternativeTo)' },
          { 'Herramienta': 'moseca', 'Indicado en las fuentes': 'App web gratuita de código abierto (MIT), autoalojable (AlternativeTo)' },
          { 'Herramienta': 'LALAL.AI', 'Indicado en las fuentes': 'Servicio de separación propietario freemium (AlternativeTo)' },
          { 'Herramienta': 'Fadr', 'Indicado en las fuentes': 'Herramienta de stems en línea propietaria freemium (AlternativeTo)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Ultimate Vocal Remover?',
            a: 'Según el README, la app es gratuita y de código abierto, y el sitio web y el README enlazan una página de donaciones para quien quiera apoyar el proyecto. Las fuentes no describen ningún nivel de pago. El README dice que otros sitios que usan el nombre UVR o cobran por él no son del desarrollador, y nombra una excepción independiente, UVR Online.',
          },
          {
            q: '¿Ya se publicó UVR 6 y cuál es la versión actual?',
            a: 'Sí. La página de versiones de GitHub muestra UVR 6.0.0 para Windows el 11 de diciembre de 2026 y la versión 6.0.3 el 18 de diciembre de 2026, que añadió las compilaciones para Mac. UVR 5.6, de septiembre de 2023, sigue disponible.',
          },
          {
            q: '¿Qué instalador elijo en Windows?',
            a: 'Según la guía del desarrollador: el instalador estándar para tarjetas NVIDIA de GTX 900 a RTX 40 o si no hay tarjeta compatible, uno propio para RTX 50, la compilación AMD para Radeon RX 7000 y 9000, y DirectML para Radeon antiguas e Intel Arc. Si la elección es errónea, el Setup indica el correcto antes de instalar.',
          },
          {
            q: '¿Funciona Ultimate Vocal Remover en Linux?',
            a: 'UVR 6 todavía no. El README dice que Linux llegará después de la versión para Mac, sin fecha. UVR 5.6 indica una configuración manual en un entorno de Python. PromptQuorum no encontró ninguna descarga de UVR 6 para Linux el 23 de diciembre de 2026.',
          },
          {
            q: '¿Es seguro descargar Ultimate Vocal Remover?',
            a: 'PromptQuorum no puede juzgar la seguridad. El desarrollador nombra tres sitios oficiales y la página de versiones de GitHub, publica sumas de comprobación SHA-256 de cada archivo y advierte de que otros sitios con el nombre no son del desarrollador. Windows y macOS pueden avisar en el primer arranque porque los instaladores no están firmados.',
          },
          {
            q: '¿Necesito tarjeta gráfica?',
            a: 'No, según el desarrollador: el instalador estándar funciona con el procesador si no encuentra una tarjeta compatible, aunque más despacio. Algunos modelos, como DeFormer, son muy lentos solo con la CPU. PromptQuorum no ha medido velocidades.',
          },
          {
            q: '¿Basta la licencia MIT para usar el resultado comercialmente?',
            a: 'No por sí sola. El README dice que la licencia MIT cubre solo el código de UVR y que cada modelo y biblioteca conserva su propia licencia. Los derechos de las canciones que separas son otra cuestión que el README no trata.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          '**Ultimate Vocal Remover 6 merece la pena si quieres separar stems en local y gratis en Windows o Mac y aceptas instaladores sin firmar y una interfaz técnica.**',
          'Sobre el papel cubre mucho: familias de modelos clásicas y nuevas, ensembles, un Download Center de modelos, un reproductor de resultados, una herramienta de línea de comandos y cuatro instaladores adaptados a las tarjetas gráficas. La página de versiones de GitHub muestra cuatro versiones en la primera semana, y el README detalla lo que la app descarga en línea.',
          'Las contrapartidas son claras. UVR 6 salió el 11 de diciembre de 2026, los usuarios de Linux deben seguir con UVR 5, no se nombra ninguna política de privacidad ni empresa, y los requisitos de hardware más allá de la lista de tarjetas gráficas no se indican. PromptQuorum no ha probado la calidad de la separación. Pruébalo con unas pocas canciones cuyos derechos tengas y lee las notas de versión antes de actualizar.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Ultimate Vocal Remover](https://ultimatevocalremover.com) — descripción de UVR 6, estado de las plataformas, nota del desarrollador, enlaces de donación y contacto, leído el 23 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/Anjok07/ultimatevocalremovergui) — repositorio, última versión del 18 de diciembre de 2026, leído el 23 de diciembre de 2026.',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — descargas, lista de privacidad, nota de licencia y marca, créditos, leído el 23 de diciembre de 2026.',
          '[Versión v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — instaladores, tamaños de archivo, sumas de comprobación, pasos para abrir en Mac, novedades y correcciones, leído el 23 de diciembre de 2026.',
          '[Versión v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — primera versión de UVR 6 del 11 de diciembre de 2026 y sus límites conocidos, leído el 23 de diciembre de 2026.',
          '[Guía de instalación](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — qué instalador elegir, pasos en Mac, UVR 5 en paralelo, leído el 23 de diciembre de 2026.',
          '[Actualización de desarrollo del desarrollador (issue 2399)](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — plan de lanzamiento previo y orden de las plataformas, leído el 23 de diciembre de 2026.',
          '[Prueba de MusicRadar con 11 herramientas de stems](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — clasificación de terceros del 7 de enero de 2026, leído el 23 de diciembre de 2026.',
          '[Listado de AlternativeTo](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — herramientas alternativas con notas de licencia y plataformas, leído el 23 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — texto a voz, voz a texto y agentes de voz, lado a lado.',
          '[Reseña de Aiko](/es/power-local-llm/aiko-review) — una app de audio en el dispositivo para Mac y iPhone.',
          '[Reseña de Whisper.cpp](/es/power-local-llm/whisper-cpp-review) — el motor abierto detrás de muchas herramientas de voz locales.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA locales.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-fr.webp',
    title:
      'Avis sur Ultimate Vocal Remover 6 : séparation locale et gratuite des stems',
    seoTitle:
      'Avis sur Ultimate Vocal Remover 6 : séparateur de stems',
    intro:
      'Ultimate Vocal Remover (UVR) est une application de bureau gratuite qui sépare un morceau en voix, instruments et autres stems grâce à des modèles de réseaux de neurones exécutés sur votre propre ordinateur. Cet avis porte sur UVR 6, que le développeur a publié le 11 décembre 2026, et s\'appuie sur le site du développeur, le dépôt GitHub avec son README et le guide d\'installation, ainsi que les notes de version jusqu\'à la 6.0.3. PromptQuorum n\'a pas testé l\'application.',
    metaDescription:
      'Ultimate Vocal Remover 6 (UVR6) sépare voix et stems de vos morceaux sur PC, gratuitement. Installeurs Windows/Mac, GPU, licence, confidentialité, doutes.',
    twitterDescription:
      'Ultimate Vocal Remover 6 est une application de bureau gratuite, au code sous licence MIT, qui sépare voix et stems en local. Installeurs, GPU, confidentialité, points ouverts.',
    audience:
      'Musiciens, producteurs, DJ et amateurs qui veulent séparer la voix et les instruments de morceaux sur leur propre ordinateur',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'avis Ultimate Vocal Remover',
      'télécharger Ultimate Vocal Remover',
      'UVR5',
      'UVR Linux',
      'logiciel de séparation de stems',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6 est une application de bureau gratuite, au code sous licence MIT, qui sépare voix, instruments et stems sur votre PC ;** UVR 6 est sorti le 11 décembre 2026, la 6.0.3 le 18 décembre, avec Windows et Mac ; Linux reste à venir.',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce qu\'Ultimate Vocal Remover et à qui s\'adresse-t-il ?',
        answer:
          'Ultimate Vocal Remover est une application de bureau qui retire la voix des morceaux et sépare l\'audio en stems avec des modèles MDX-Net, VR, Demucs, Roformer et d\'autres. Elle convient à ceux qui veulent un outil de séparation gratuit exécuté sur leur propre ordinateur et qui ne craignent pas de choisir entre modèles et réglages.',
        bullets: [
          'Plateformes : Windows 10 et 11, macOS 12+ (Intel), 13.4+ (Apple Silicon) ; Linux pas encore dans UVR 6.',
          'Prix : gratuit ; le développeur accepte les dons.',
          'Licence : MIT pour le code d\'UVR ; chaque modèle a sa propre licence.',
          'GPU : installeurs distincts pour NVIDIA, RTX 50, AMD Radeon et DirectML ; une exécution sur le seul processeur est possible.',
          'Développeur : Anjok07 (un pseudo GitHub) écrit le code principal ; aucune société n\'est nommée.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Présentation', anchor: 'overview' },
      { label: 'Comment l\'obtenir', anchor: 'get-it' },
      { label: 'Configuration requise', anchor: 'requirements' },
      { label: 'Fonctionnalités', anchor: 'features' },
      { label: 'Confidentialité et flux de données', anchor: 'privacy' },
      { label: 'Pour qui', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Alternatives', anchor: 'alternatives' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Remover est une application de bureau gratuite qui sépare un morceau en voix, instruments et autres stems grâce à des modèles de réseaux de neurones exécutés sur votre propre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez-y un outil de karaoké et de remix que vous installez vous-même. Vous chargez un fichier audio, choisissez un modèle, et l\'application écrit un fichier audio séparé pour chaque partie. Le README indique qu\'elle s\'exécute entièrement sur votre ordinateur.',
          },
        ],
        items: [
          'UVR 6, une refonte complète, est sorti pour Windows le 11 décembre 2026 ; la version 6.0.3 du 18 décembre a ajouté des versions macOS pour Apple Silicon et Intel.',
          'Windows propose quatre installeurs selon la carte graphique (NVIDIA, RTX 50, AMD Radeon, DirectML) ; l\'installeur standard fonctionne aussi sur le processeur.',
          'Linux n\'est pas encore dans UVR 6 ; le développeur renvoie les utilisateurs Linux vers UVR 5.6 (septembre 2023), qui demande une installation manuelle.',
          'Les installeurs Windows et Mac ne sont pas signés, donc les deux systèmes peuvent afficher un avertissement au premier lancement ; le développeur publie des sommes de contrôle et trois sites officiels.',
          'PromptQuorum n\'a pas testé l\'application : aucune affirmation ici ne porte sur la qualité ou la vitesse de séparation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Les morceaux et enregistrements sont généralement protégés par le droit d\'auteur. La possibilité de séparer un enregistrement, même pour un usage privé, dépend du pays et des conditions des ayants droit ; publier, échantillonner ou vendre le résultat nécessite généralement une autorisation. Vérifiez les droits avant de partager quoi que ce soit. Il s\'agit d\'une information générale, pas d\'un conseil juridique.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Présentation',
        content: [
          '**Ultimate Vocal Remover est une application graphique gratuite qui retire la voix de fichiers audio et sépare les instruments en stems.**',
          'Le README cite Anjok07 comme développeur principal et remercie aufr33, qui a codéveloppé UVR 5 et entraîné bon nombre de ses modèles ; ce sont deux pseudos GitHub et aucune société n\'est nommée. Le site du développeur indique qu\'une seule personne travaille sur le code principal d\'UVR.',
          'Selon le développeur, UVR 6 est une réécriture complète d\'UVR 5. La page des versions GitHub montre la 6.0.0 pour Windows le 11 décembre 2026, les correctifs 6.0.1 le 12 décembre et 6.0.2 le 14 décembre, puis la 6.0.3 le 18 décembre, qui a ajouté les applications Mac, quatre langues d\'interface et les mises à jour intégrées sous Windows. UVR 5.6, du 26 septembre 2023, reste disponible, et le développeur précise que les deux peuvent être installés côte à côte.',
          'UVR 6 conserve les familles de modèles MDX-Net, VR et Demucs et en ajoute de plus récentes, comme BS-Roformer, Mel-Band Roformer, SCNet, Bandit, Apollo, SpatialFormer et DeFormer, ainsi qu\'un mode ensemble, un Download Center de modèles et quatorze outils audio. Une version en ligne de commande est aussi fournie pour Windows.',
          'Toutes les descriptions ici sont des déclarations du développeur. PromptQuorum n\'a pas exécuté l\'application et n\'a pas comparé ses résultats à ceux d\'autres outils.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Comment l\'obtenir',
        content: [
          '**Sous Windows, vous choisissez un des quatre installeurs selon la carte graphique ; sur Mac, un des deux fichiers .dmg selon la puce ; Linux n\'est pas encore pris en charge dans UVR 6.**',
          'Le développeur cite trois sites officiels, [uvr6.ai](https://uvr6.ai), [ultimatevocalremover.com](https://ultimatevocalremover.com) et [ultimatevocalremover.ai](https://ultimatevocalremover.ai), et indique que les autres sites utilisant le nom UVR ne sont pas officiels. Chaque version liste des sommes de contrôle SHA-256. Les installeurs en plusieurs fichiers doivent être enregistrés dans un même dossier avant de lancer le .exe. Le développeur indique qu\'un modèle, UVR-MDX-NET Inst HQ 5, accompagne chaque installeur ; les autres se téléchargent dans l\'application.',
        ],
        columns: ['Plateforme', 'Comment l\'obtenir'],
        rows: [
          { 'Plateforme': '[Windows : NVIDIA GTX 900 à RTX 40, ou processeur seul](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Comment l\'obtenir': 'UVR_v6.0.3_setup.exe, environ 1,8 GB' },
          { 'Plateforme': '[Windows : NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Comment l\'obtenir': 'RTX50_setup.exe plus un fichier .bin, environ 1,9 GB' },
          { 'Plateforme': '[Windows : AMD Radeon RX 7000 et 9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Comment l\'obtenir': 'AMD_setup.exe plus deux fichiers .bin, environ 3,1 GB' },
          { 'Plateforme': '[Windows : anciennes Radeon, Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Comment l\'obtenir': 'DirectML_setup.exe, environ 350 MB' },
          { 'Plateforme': '[macOS : Apple Silicon ou Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Comment l\'obtenir': '.dmg par puce ; non signé, d\'où « Ouvrir quand même »' },
          { 'Plateforme': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', 'Comment l\'obtenir': 'UVR 5.6 avec installation Python manuelle ; UVR 6 suivra' },
          { 'Plateforme': '[Code source](https://github.com/Anjok07/ultimatevocalremovergui)', 'Comment l\'obtenir': 'Dépôt GitHub (licence MIT pour le code)' },
        ],
        note: 'Sur Mac, le guide du développeur indique d\'ouvrir le .dmg, de glisser l\'application dans Applications, de l\'ouvrir une fois, puis de choisir « Ouvrir quand même » dans Réglages Système, Confidentialité et sécurité. Le guide du développeur conseille de comparer chaque fichier aux sommes de contrôle de la page des versions. PromptQuorum ne peut pas juger si un logiciel non signé est sûr.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        content: [
          '**Les pages UVR 6 lues par PromptQuorum citent les cartes graphiques et systèmes pris en charge, mais ne donnent aucun chiffre de mémoire vive ni de mémoire vidéo.**',
          'Le développeur indique que, si un morceau ne tient pas sur la carte graphique, UVR 6 libère de la place ou confie le travail au processeur, ce qui est plus lent. D\'après les notes de version, la version AMD Radeon est plus lente que la version NVIDIA pour le travail sur processeur seul.',
        ],
        columns: ['Élément', 'Chiffre indiqué'],
        rows: [
          { 'Élément': 'Système', 'Chiffre indiqué': 'Windows 10 ou 11 (64 bits) ; macOS 12+ (Intel), 13.4+ (M1)' },
          { 'Élément': 'GPU NVIDIA', 'Chiffre indiqué': 'De GTX 900 à RTX 50 ; RTX 50 a son propre installeur' },
          { 'Élément': 'GPU AMD / Intel', 'Chiffre indiqué': 'RX 7000/9000 : version AMD ; anciennes Radeon, Arc : DirectML' },
          { 'Élément': 'Apple Silicon', 'Chiffre indiqué': 'Le GPU exige macOS 14 ; macOS 13.4 fonctionne sans GPU' },
          { 'Élément': 'Processeur seul', 'Chiffre indiqué': 'Possible ; l\'installeur standard bascule sur le processeur' },
          { 'Élément': 'RAM et disque', 'Chiffre indiqué': 'RAM non indiquée ; installeurs de 0,35 à 3,1 GB plus modèles' },
          { 'Élément': 'Modèles', 'Chiffre indiqué': 'Download Center ; certains exigent un compte Hugging Face gratuit' },
        ],
        note: 'Le README d\'UVR 5 donnait comme minimum une GTX 1060 de 6 GB et recommandait 8 GB de VRAM ; les pages UVR 6 lues ne donnent pas ce chiffre. Selon le développeur, les modèles DeFormer exigent une carte graphique et, sur le seul processeur, sont très lents et peuvent utiliser 8 GB de mémoire ou plus.',
      },
      features: {
        id: 'features',
        title: 'Fonctionnalités',
        content: [
          '**UVR 6 propose trois modes de travail : Separation, Ensemble et Audio Tools.** Les points ci-dessous sont des déclarations du développeur tirées du README, du guide des fonctions et des notes de version.',
        ],
        items: [
          'Separation applique un modèle à un morceau, un lot ou un dossier ; les modèles comprennent MDX-Net, VR, MDX23C, Demucs, BS-Roformer, Mel-Band Roformer, SCNet et Bandit.',
          'Le Download Center présente les modèles de la communauté dans un tableau triable et consultable ; certains modèles exigent un compte Hugging Face gratuit.',
          'La fenêtre Finished Results lit les stems avant tout enregistrement, avec muet, solo et panoramique ; le mode Practice répète un passage et change la tonalité.',
          'Le mode Ensemble fusionne plusieurs modèles sur un morceau, et des poids de 1 à 10 permettent de donner plus d\'importance à un modèle dans un algorithme Average.',
          'Les quatorze Audio Tools comprennent Time Stretch, Matchering, Apollo Restore et Audio to MIDI ; le modèle d\'Audio to MIDI est à fournir par l\'utilisateur.',
          'UVR_CLI.exe exécute Separation et Ensemble depuis un script sous Windows, avec les mêmes modèles et réglages que l\'application.',
          'L\'application existe en sept langues, dont le japonais, le coréen, le chinois simplifié et le portugais brésilien ; Windows peut installer les mises à jour depuis UVR.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**Selon le README, UVR 6 s\'exécute sur votre ordinateur et n\'utilise ni compte, ni suivi, ni analyse, ni publicité ; il liste ce que l\'application récupère en ligne.**',
          'D\'après le README, l\'audio, les noms de fichiers, les réglages et les données matérielles ne sont pas envoyés. Au démarrage, UVR vérifie la connexion à github.com et charge un bulletin, une vérification de mise à jour et des tables de modèles. Une fois par jour, il télécharge un petit fichier depuis GitHub afin que GitHub compte combien de copies ont été ouvertes ; l\'option Count this copy le désactive, et lancer UVR avec --offline arrête toutes les requêtes du démarrage. Les modèles viennent de GitHub, Hugging Face, Google Drive, Zenodo et du serveur de fichiers de Meta, et le README précise que ces sites peuvent voir votre adresse IP. PromptQuorum n\'a pas capturé de trafic réseau ; ce sont des déclarations du développeur.',
          'Le pied de page du site ne renvoie qu\'à une adresse de contact ; PromptQuorum n\'y a trouvé ni politique de confidentialité, ni conditions d\'utilisation, ni mentions légales le 23 décembre 2026.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        content: [
          '**Ultimate Vocal Remover convient à ceux qui veulent séparer des stems gratuitement sur leur propre machine et acceptent un peu de configuration.**',
        ],
        items: [
          'Musiciens et producteurs qui veulent des pistes d\'entraînement sans voix ou des stems pour un usage privé.',
          'DJ et amateurs dotés d\'une carte graphique NVIDIA ou AMD qui aiment essayer plusieurs modèles.',
          'Utilisateurs de Windows et de Mac qui préfèrent une application téléchargée à un service web hébergé.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        content: [
          '**Ultimate Vocal Remover convient moins bien dans certains cas, et plusieurs points restent non vérifiés.**',
        ],
        items: [
          'Ne convient pas : les utilisateurs Linux qui veulent UVR 6 tout de suite. Le développeur indique que Linux suivra la version Mac, sans date.',
          'Ne convient pas : ceux qui ont besoin d\'installeurs signés. Le développeur indique que les installeurs Windows et Mac ne sont pas encore signés.',
          'Non vérifié : qualité et vitesse de séparation. PromptQuorum n\'a mené aucun test. Le test de MusicRadar sur 11 outils de stems, publié le 7 janvier 2026 avant UVR 6, a classé UVR cinquième de son top cinq (13/20) ; il a qualifié la séparation vocale MDX-Net de « exceptional and entirely lossless » et le mode Demucs de « decent for a free tool but not a threat to paid-for tools ».',
          'Non vérifié : besoins en RAM, en mémoire vidéo et en disque d\'UVR 6, au-delà de la taille des installeurs.',
          'Non vérifié : le comportement réseau. La liste des requêtes en ligne du README est une déclaration du développeur ; PromptQuorum n\'a pas capturé de trafic.',
          'Non vérifié : la localisation ou l\'entité juridique du développeur. Les développeurs sont cités par pseudos GitHub et aucune page lue ne nomme de société, d\'où l\'absence de drapeau de siège dans l\'annuaire.',
          'Non vérifié : la licence de chaque modèle. Le développeur indique que chaque modèle garde sa propre licence, affichée dans le Download Center, que PromptQuorum n\'a pas ouvert ; les notes de version décrivent DeFormer et DrumSep 5 stem comme réservés à un usage non commercial.',
          'Non vérifié : la prise en charge expérimentale des Radeon RX 5000 et RX 6000, ainsi que les versions RTX 50 et Intel Arc. Selon les notes de version, le développeur ne les avait pas encore testées sur de vraies cartes RTX 50, Radeon anciennes ou Arc au lancement.',
          'Non vérifié : la date d\'arrivée de la prise en charge de Linux dans UVR 6.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover face aux alternatives',
        itemHeadings: true,
        content: [
          '**UVR est une application de bureau locale, alors que plusieurs alternatives fonctionnent dans le navigateur ou comme services hébergés. PromptQuorum ne les a pas comparées en pratique.** Les notes ci-dessous proviennent de la fiche AlternativeTo et du README d\'UVR, lus le 23 décembre 2026.',
        ],
        columns: ['Outil', 'Noté dans les sources'],
        rows: [
          { 'Outil': 'Ultimate Vocal Remover', 'Noté dans les sources': 'Gratuit ; code MIT ; Windows et Mac dans UVR 6, Linux dans UVR 5' },
          { 'Outil': 'Demucs', 'Noté dans les sources': 'Famille de modèles exécutée dans UVR ; le README cite ses auteurs' },
          { 'Outil': 'Spleeter', 'Noté dans les sources': 'Outil open source (MIT) en Python et TensorFlow (AlternativeTo)' },
          { 'Outil': 'moseca', 'Noté dans les sources': 'Application web libre (MIT), gratuite, auto-hébergeable (AlternativeTo)' },
          { 'Outil': 'LALAL.AI', 'Noté dans les sources': 'Service de séparation propriétaire freemium (AlternativeTo)' },
          { 'Outil': 'Fadr', 'Noté dans les sources': 'Outil de stems en ligne propriétaire freemium (AlternativeTo)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Ultimate Vocal Remover est-il gratuit ?',
            a: 'Selon le README, l\'application est gratuite et open source, et le site et le README renvoient vers une page de dons pour ceux qui veulent soutenir le projet. Les sources ne décrivent aucune offre payante. Le README indique que les autres sites qui utilisent le nom UVR ou le font payer ne sont pas ceux du développeur, et cite une exception indépendante, UVR Online.',
          },
          {
            q: 'UVR 6 est-il sorti, et quelle est la version actuelle ?',
            a: 'Oui. La page des versions GitHub montre UVR 6.0.0 pour Windows le 11 décembre 2026 et la version 6.0.3 le 18 décembre 2026, qui a ajouté les versions Mac. UVR 5.6, de septembre 2023, reste disponible.',
          },
          {
            q: 'Quel installeur choisir sous Windows ?',
            a: 'Selon le guide du développeur : l\'installeur standard pour les cartes NVIDIA de la GTX 900 à la RTX 40 ou sans carte compatible, un installeur à part pour la RTX 50, la version AMD pour les Radeon RX 7000 et 9000, et DirectML pour les anciennes Radeon et Intel Arc. En cas de mauvais choix, Setup indique le bon avant l\'installation.',
          },
          {
            q: 'Ultimate Vocal Remover fonctionne-t-il sous Linux ?',
            a: 'Pas encore avec UVR 6. Le README indique que Linux viendra après la version Mac, sans date. UVR 5.6 décrit une installation manuelle dans un environnement Python. PromptQuorum n\'a trouvé aucun téléchargement Linux d\'UVR 6 le 23 décembre 2026.',
          },
          {
            q: 'Peut-on télécharger Ultimate Vocal Remover en sécurité ?',
            a: 'PromptQuorum ne peut pas juger de la sécurité. Le développeur cite trois sites officiels et la page des versions GitHub, publie des sommes de contrôle SHA-256 pour chaque fichier et prévient que les autres sites portant le nom ne sont pas ceux du développeur. Windows et macOS peuvent avertir au premier lancement parce que les installeurs ne sont pas signés.',
          },
          {
            q: 'Faut-il une carte graphique ?',
            a: 'Non, selon le développeur : l\'installeur standard fonctionne sur le processeur si aucune carte compatible n\'est trouvée, mais plus lentement. Certains modèles, comme DeFormer, sont très lents sur le seul processeur. PromptQuorum n\'a pas mesuré de vitesses.',
          },
          {
            q: 'La licence MIT suffit-elle pour utiliser le résultat commercialement ?',
            a: 'Pas à elle seule. Le README indique que la licence MIT ne couvre que le code d\'UVR et que chaque modèle et bibliothèque garde sa propre licence. Les droits sur les morceaux que vous séparez sont une autre question que le README n\'aborde pas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**Ultimate Vocal Remover 6 vaut l\'essai si vous voulez séparer des stems en local et gratuitement sous Windows ou Mac et acceptez des installeurs non signés et une interface technique.**',
          'Sur le papier, il couvre beaucoup : familles de modèles classiques et récentes, ensembles, un Download Center de modèles, un lecteur de résultats, un outil en ligne de commande et quatre installeurs adaptés aux cartes graphiques. La page des versions GitHub montre quatre versions la première semaine, et le README détaille ce que l\'application récupère en ligne.',
          'Les compromis sont clairs. UVR 6 est sorti le 11 décembre 2026, les utilisateurs Linux doivent rester sur UVR 5, aucune politique de confidentialité ni société n\'est nommée, et les besoins matériels au-delà de la liste des cartes graphiques ne sont pas indiqués. PromptQuorum n\'a pas testé la qualité de séparation. Essayez-le sur quelques morceaux dont vous détenez les droits et lisez les notes de version avant de mettre à jour.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d\'Ultimate Vocal Remover](https://ultimatevocalremover.com) — description d\'UVR 6, état des plateformes, note du développeur, liens de don et de contact, lu le 23 décembre 2026.',
          '[Dépôt GitHub](https://github.com/Anjok07/ultimatevocalremovergui) — dépôt, dernière version du 18 décembre 2026, lu le 23 décembre 2026.',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — téléchargements, liste de confidentialité, note de licence et de marque, remerciements, lu le 23 décembre 2026.',
          '[Version v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — installeurs, tailles de fichiers, sommes de contrôle, étapes d\'ouverture sur Mac, nouveautés et corrections, lu le 23 décembre 2026.',
          '[Version v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — première version d\'UVR 6 du 11 décembre 2026 et ses limites connues, lu le 23 décembre 2026.',
          '[Guide d\'installation](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — choix de l\'installeur, étapes sur Mac, UVR 5 en parallèle, lu le 23 décembre 2026.',
          '[Point d\'étape du développeur (issue 2399)](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — plan de sortie avant le lancement et ordre des plateformes, lu le 23 décembre 2026.',
          '[Test de MusicRadar sur 11 outils de stems](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — classement tiers du 7 janvier 2026, lu le 23 décembre 2026.',
          '[Fiche AlternativeTo](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — outils alternatifs avec notes de licence et de plateformes, lu le 23 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Outils locaux de voix et d\'audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — synthèse vocale, reconnaissance vocale et agents vocaux côte à côte.',
          '[Test d\'Aiko](/fr/power-local-llm/aiko-review) — une application audio sur l\'appareil pour Mac et iPhone.',
          '[Test de Whisper.cpp](/fr/power-local-llm/whisper-cpp-review) — le moteur ouvert derrière de nombreux outils vocaux locaux.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d\'IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-ja.webp',
    title:
      'Ultimate Vocal Remover 6 レビュー：無料のローカルステム分離',
    seoTitle:
      'Ultimate Vocal Remover 6 レビュー',
    intro:
      'Ultimate Vocal Remover（UVR）は、自分のPC上で動くニューラルネットワークのモデルを使い、曲をボーカル、楽器、その他のステムに分離する無料のデスクトップアプリです。このレビューは、開発者が2026年12月11日に公開したUVR 6を対象に、開発者のウェブサイト、GitHubリポジトリとREADME、インストールガイド、バージョン6.0.3までのリリースノートを基にしています。PromptQuorumはこのアプリを試していません。',
    metaDescription:
      'Ultimate Vocal Remover 6（UVR6）は曲のボーカルとステムをPC上で無料で分離します。Windows・Mac版、GPUの選び方、ライセンス、プライバシー、未確認点。',
    twitterDescription:
      'Ultimate Vocal Remover 6は、コードがMITライセンスの無料デスクトップアプリで、ボーカルとステムをローカルで分離します。インストーラー、GPU、プライバシー、未確認点。',
    audience:
      '自分のコンピューターで曲からボーカルと楽器を分離したいミュージシャン、プロデューサー、DJ、愛好家',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'Ultimate Vocal Remover レビュー',
      'Ultimate Vocal Remover ダウンロード',
      'UVR5',
      'UVR Linux',
      'ステム分離ソフト',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6は、コードがMITライセンスの無料デスクトップアプリで、ボーカル、楽器、ステムを自分のコンピューター上で分離します。**開発者は2026年12月11日にUVR 6を、12月18日にバージョン6.0.3を公開しており、WindowsとMac向けのビルドがあり、Linux版はこれからです。',
    quickAnswerTop: {
      ja: {
        question: 'Ultimate Vocal Removerとは何で、誰に向いていますか？',
        answer:
          'Ultimate Vocal Removerは、MDX-Net、VR、Demucs、Roformerなどのモデルで曲からボーカルを取り除き、音声をステムに分けるデスクトップアプリです。自分のコンピューターで動く無料の分離ツールが欲しく、モデルや設定を選ぶことに抵抗がない人に向いています。',
        bullets: [
          '対応プラットフォーム：Windows 10と11、macOS 12以降（Intel）、13.4以降（Apple Silicon）。UVR 6のLinux版はまだありません。',
          '価格：無料。開発者は寄付を受け付けています。',
          'ライセンス：UVRのコードはMIT。各モデルには個別のライセンスがあります。',
          'GPU：NVIDIA、RTX 50、AMD Radeon、DirectMLごとに別のインストーラー。CPUのみでの実行も可能です。',
          '開発者：主なコードはAnjok07（GitHubのアカウント名）が書いており、会社名は示されていません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: '概要', anchor: 'overview' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件', anchor: 'requirements' },
      { label: '機能', anchor: 'features' },
      { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかったこと', anchor: 'who-should-not-use' },
      { label: '代替ツール', anchor: 'alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Removerは、自分のコンピューター上で動くニューラルネットワークのモデルを使い、曲をボーカル、楽器、その他のステムに分離する無料のデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: '自分でインストールするカラオケ・リミックス用ツールと考えてください。音声ファイルを読み込み、モデルを選ぶと、アプリが各パートごとの音声ファイルを書き出します。READMEによると、すべてあなたのコンピューター上で動作します。',
          },
        ],
        items: [
          '全面的に作り直したUVR 6は、2026年12月11日にWindows向けに公開されました。12月18日のバージョン6.0.3でApple SiliconとIntel向けのmacOSビルドが加わりました。',
          'Windowsにはグラフィックスカードごとに4種類のインストーラーがあります（NVIDIA、RTX 50、AMD Radeon、DirectML）。標準のインストーラーはCPUでも動作します。',
          'UVR 6のLinux版はまだありません。開発者はLinux利用者にUVR 5.6（2023年9月）を案内しており、手動セットアップが必要です。',
          'WindowsとMacのインストーラーは署名されていないため、初回起動時にどちらのOSも警告を表示することがあります。開発者はチェックサムと3つの公式サイトを示しています。',
          'PromptQuorumはこのアプリを試していないため、ここでの記述は分離の品質や速度には触れていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '曲や録音は通常、著作権で保護されています。録音を分離してよいかどうかは、私的利用であっても、国や権利者の条件によって異なります。結果を公開、サンプリング、販売する場合は、一般に許可が必要です。共有する前に権利を確認してください。これは一般的な情報であり、法的助言ではありません。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概要',
        content: [
          '**Ultimate Vocal Removerは、音声ファイルからボーカルを取り除き、楽器をステムに分ける無料のGUIアプリです。**',
          'READMEはAnjok07をコア開発者として挙げ、UVR 5を共同開発して多くのモデルを学習したaufr33に謝辞を述べています。どちらもGitHubのアカウント名で、会社名は示されていません。開発者のウェブサイトによると、UVRのメインコードに取り組んでいるのは1人です。',
          '開発者によれば、UVR 6はUVR 5の完全な書き直しです。GitHubのリリースページには、2026年12月11日のWindows向けバージョン6.0.0、12月12日の6.0.1、12月14日の6.0.2のパッチ、そして12月18日の6.0.3が載っています。6.0.3ではMac版アプリ、インターフェース言語4つ、Windowsでのアプリ内更新が加わりました。2023年9月26日のUVR 5.6も引き続き入手でき、開発者は両方を並べてインストールできると述べています。',
          'UVR 6はMDX-Net、VR、Demucsのモデルファミリーを引き継ぎ、BS-Roformer、Mel-Band Roformer、SCNet、Bandit、Apollo、SpatialFormer、DeFormerといった新しいものを加えています。アンサンブルモード、モデルのDownload Center、14のオーディオツールもあり、Windows向けにはコマンドライン版も付属します。',
          'ここでの説明はすべて開発者の記述です。PromptQuorumはアプリを実行しておらず、他のツールと出力を比較していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Windowsではグラフィックスカードに合わせて4つのインストーラーから、Macではチップに合わせて2つの.dmgファイルから選びます。UVR 6のLinux版はまだ対応していません。**',
          '開発者は公式サイトとして[uvr6.ai](https://uvr6.ai)、[ultimatevocalremover.com](https://ultimatevocalremover.com)、[ultimatevocalremover.ai](https://ultimatevocalremover.ai)の3つを挙げ、UVRの名前を使う他のサイトは公式ではないと述べています。各リリースにはSHA-256チェックサムが載っています。複数のファイルに分かれたインストーラーは、.exeを実行する前に同じフォルダーへ保存する必要があります。開発者によると、すべてのインストーラーにモデル1つ（UVR-MDX-NET Inst HQ 5）が付属し、他のモデルはアプリ内でダウンロードします。',
        ],
        columns: ['プラットフォーム', '入手方法'],
        rows: [
          { 'プラットフォーム': '[Windows：NVIDIA GTX 900〜RTX 40、またはCPUのみ](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '入手方法': 'UVR_v6.0.3_setup.exe（約1.8 GB）' },
          { 'プラットフォーム': '[Windows：NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '入手方法': 'RTX50_setup.exeと.binファイル1つ（約1.9 GB）' },
          { 'プラットフォーム': '[Windows：AMD Radeon RX 7000・9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '入手方法': 'AMD_setup.exeと.binファイル2つ（約3.1 GB）' },
          { 'プラットフォーム': '[Windows：旧Radeon、Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '入手方法': 'DirectML_setup.exe（約350 MB）' },
          { 'プラットフォーム': '[macOS：Apple SiliconまたはIntel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '入手方法': 'チップごとの.dmg。未署名のため「このまま開く」が必要' },
          { 'プラットフォーム': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', '入手方法': 'UVR 5.6をPythonで手動セットアップ。UVR 6は後日' },
          { 'プラットフォーム': '[ソースコード](https://github.com/Anjok07/ultimatevocalremovergui)', '入手方法': 'GitHubリポジトリ（コードはMITライセンス）' },
        ],
        note: 'Macでは、開発者のガイドによると、.dmgを開いてアプリを「アプリケーション」へドラッグし、一度開いてから、システム設定の「プライバシーとセキュリティ」で「このまま開く」を選びます。開発者のガイドは、各ファイルをリリースページのチェックサムと照合するよう勧めています。PromptQuorumは、署名のないソフトウェアが安全かどうかを判断できません。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        content: [
          '**PromptQuorumが読んだUVR 6のページには、対応するグラフィックスカードとOSは書かれていますが、メインメモリやビデオメモリの数値はありません。**',
          '開発者によると、曲がグラフィックスカードに収まらない場合、UVR 6は空きを作るか、処理をプロセッサーに移します。その場合は遅くなります。リリースノートによれば、AMD RadeonビルドはプロセッサーのみでNVIDIAビルドより遅くなります。',
        ],
        columns: ['項目', '記載されている数値'],
        rows: [
          { '項目': 'OS', '記載されている数値': 'Windows 10または11（64ビット）、macOS 12以降（Intel）、13.4以降（M1）' },
          { '項目': 'NVIDIA GPU', '記載されている数値': 'GTX 900〜RTX 50シリーズ。RTX 50は専用インストーラー' },
          { '項目': 'AMD・Intel GPU', '記載されている数値': 'RX 7000/9000はAMD版、旧RadeonとArcはDirectML' },
          { '項目': 'Apple Silicon', '記載されている数値': 'GPU利用にはmacOS 14が必要。13.4はGPUなしで動作' },
          { '項目': 'CPUのみ', '記載されている数値': '可能。標準インストーラーはCPUに切り替わる' },
          { '項目': 'メモリ・ディスク', '記載されている数値': 'RAMの記載なし。インストーラー0.35〜3.1 GBとモデル' },
          { '項目': 'モデル', '記載されている数値': 'Download Centerから。無料のHugging Faceログインが必要なものも' },
        ],
        note: 'UVR 5のREADMEは最低条件としてGTX 1060（6 GB）、推奨としてVRAM 8 GBを挙げていましたが、今回読んだUVR 6のページにそのような数値はありません。開発者によると、DeFormerモデルにはグラフィックスカードが必要で、CPUのみでは非常に遅く、8 GB以上のメモリを使うことがあります。',
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**UVR 6には、Separation、Ensemble、Audio Toolsの3つのワークフローがあります。**以下は、README、機能ガイド、リリースノートにある開発者の記述です。',
        ],
        items: [
          'Separationは、1曲、複数曲、フォルダー単位で1つのモデルを実行します。モデルにはMDX-Net、VR、MDX23C、Demucs、BS-Roformer、Mel-Band Roformer、SCNet、Banditなどがあります。',
          'Download Centerには、コミュニティのモデルが並べ替えと検索のできる1つの表にまとまっています。無料のHugging Faceログインが必要なモデルもあります。',
          'Finished Resultsウィンドウでは、保存の前にミュート、ソロ、パンを使ってステムを再生できます。Practiceモードでは一部をループし、キーを変えられます。',
          'Ensembleモードは1曲に複数のモデルを組み合わせます。1〜10のモデルの重みで、Average系のアルゴリズムでの比重を変えられます。',
          '14のAudio Toolsには、Time Stretch、Matchering、Apollo Restore、Audio to MIDIなどがあります。Audio to MIDIのモデルは利用者が各自で用意します。',
          'UVR_CLI.exeは、WindowsでスクリプトからSeparationとEnsembleを実行します。モデルと設定はアプリと同じです。',
          'アプリは日本語を含む7言語（ヘルプガイドも）に対応します。ほかに韓国語、簡体字中国語、ブラジルポルトガル語など。Windowsでは、UVR内から更新をインストールできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**READMEによると、UVR 6はあなたのコンピューター上で動作し、アカウント、トラッキング、分析、広告は使いません。READMEにはアプリがオンラインで取得するものの一覧もあります。**',
          'READMEによれば、音声、ファイル名、設定、ハードウェア情報は送信されません。起動時にUVRはgithub.comへの接続を確認し、お知らせ、更新の確認、モデルの表を読み込みます。1日1回、GitHubから小さなファイルを1つダウンロードし、GitHubが開かれたコピーの数を数えます。「Count this copy」で無効にでき、--offlineで起動すると起動時のリクエストはすべて止まります。モデルはGitHub、Hugging Face、Google Drive、Zenodo、Metaのファイルサーバーから取得され、これらのサイトからはIPアドレスが見えるとREADMEは述べています。PromptQuorumはネットワーク通信を取得していないため、これらは開発者の記述です。',
          'ウェブサイトのフッターにはお問い合わせ先しかリンクされておらず、PromptQuorumは2026年12月23日にプライバシーポリシー、利用規約、運営者情報を見つけられませんでした。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        content: [
          '**Ultimate Vocal Removerは、自分のマシンで無料のステム分離をしたく、多少のセットアップをこなせる人に向いています。**',
        ],
        items: [
          '個人利用のために、ボーカルなしの練習用トラックやステムが欲しいミュージシャンやプロデューサー。',
          'NVIDIAまたはAMDのグラフィックスカードを持ち、いくつかのモデルを試すのが苦にならないDJや愛好家。',
          'ホスト型のウェブサービスよりも、ダウンロードしたアプリを好むWindowsとMacの利用者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        content: [
          '**Ultimate Vocal Removerは向かない場合もあり、いくつかの点は確認できていません。**',
        ],
        items: [
          '向かない人：今すぐUVR 6をLinuxで使いたい人。開発者は、LinuxはMac版の後になると述べていますが、日付は示していません。',
          '向かない人：署名済みのインストーラーが必要な人。開発者は、WindowsとMacのインストーラーはまだ署名されていないと述べています。',
          '未確認：分離の品質と速度。PromptQuorumはテストをしていません。UVR 6より前の2026年1月7日にMusicRadarが公開した11種類のステム分離ツールのテストでは、UVRは上位5つの5位（13/20）で、MDX-Netでのボーカル分離を「exceptional and entirely lossless」、Demucsモードを「decent for a free tool but not a threat to paid-for tools」と評しました。',
          '未確認：インストーラーのサイズ以外の、UVR 6に必要なメインメモリ、ビデオメモリ、ディスク容量。',
          '未確認：ネットワークの挙動。READMEにあるオンラインリクエストの一覧は開発者の記述であり、PromptQuorumは通信を取得していません。',
          '未確認：開発者の所在地や法人。開発者はGitHubのアカウント名で示され、読んだどのページにも会社名がないため、ディレクトリには本社の国旗を表示していません。',
          '未確認：各モデルのライセンス。開発者によると各モデルは個別のライセンスを持ち、Download Centerに表示されますが、PromptQuorumはそこを開いていません。リリースノートはDeFormerとDrumSep 5 stemを非商用向けとしています。',
          '未確認：Radeon RX 5000・RX 6000の実験的な対応と、RTX 50およびIntel Arc向けビルド。リリースノートによれば、公開時に開発者は実際のRTX 50、旧Radeon、Arcのカードで試していませんでした。',
          '未確認：UVR 6のLinux対応がいつ届くか。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Removerと代替ツールの比較',
        itemHeadings: true,
        content: [
          '**UVRはローカルで動くデスクトップアプリですが、代替ツールの多くはブラウザーやホスト型サービスで動作します。PromptQuorumは実際に比較していません。**以下のメモは、2026年12月23日に読んだAlternativeToの掲載内容とUVRのREADMEによります。',
        ],
        columns: ['ツール', '情報源での記載'],
        rows: [
          { 'ツール': 'Ultimate Vocal Remover', '情報源での記載': '無料、コードはMIT。UVR 6はWindowsとMac、UVR 5はLinux' },
          { 'ツール': 'Demucs', '情報源での記載': 'UVR内で動くモデルファミリー。READMEが作者を明記' },
          { 'ツール': 'Spleeter', '情報源での記載': 'PythonとTensorFlowのオープンソース（MIT）ツール（AlternativeTo）' },
          { 'ツール': 'moseca', '情報源での記載': '無料のオープンソース（MIT）ウェブアプリ。自己ホスト可（AlternativeTo）' },
          { 'ツール': 'LALAL.AI', '情報源での記載': 'プロプライエタリなフリーミアムの分離サービス（AlternativeTo）' },
          { 'ツール': 'Fadr', '情報源での記載': 'プロプライエタリなフリーミアムのオンラインステムツール（AlternativeTo）' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ultimate Vocal Removerは無料ですか？',
            a: 'READMEはアプリを無料のオープンソースとしており、ウェブサイトとREADMEには支援したい人向けの寄付ページへのリンクがあります。情報源に有料プランの記載はありません。READMEは、UVRの名前を使う、または料金を取る他のサイトは開発者のものではないと述べ、独立した例外としてUVR Onlineを挙げています。',
          },
          {
            q: 'UVR6は公開されていますか。現在のバージョンは？',
            a: 'はい。GitHubのリリースページには、2026年12月11日のWindows向けUVR 6.0.0と、Mac版を加えた2026年12月18日のバージョン6.0.3が載っています。2023年9月のUVR 5.6も引き続き入手できます。',
          },
          {
            q: 'Windowsではどのインストーラーを選びますか？',
            a: '開発者のガイドによると、NVIDIAのGTX 900〜RTX 40または対応カードがない場合は標準インストーラー、RTX 50は専用、Radeon RX 7000・9000はAMD版、旧RadeonとIntel ArcはDirectMLです。選び間違えた場合は、インストール前にSetupが正しいものを知らせます。',
          },
          {
            q: 'Ultimate Vocal RemoverはLinuxで動きますか？',
            a: 'UVR 6はまだです。READMEは、LinuxはMac版の後になると述べていますが、日付はありません。UVR 5.6にはPython環境での手動セットアップが記載されています。PromptQuorumは2026年12月23日に、UVR 6のLinux向けダウンロードを見つけられませんでした。',
          },
          {
            q: 'Ultimate Vocal Removerは安全にダウンロードできますか？',
            a: 'PromptQuorumは安全性を判断できません。開発者は3つの公式サイトとGitHubのリリースページを示し、各ファイルのSHA-256チェックサムを公開し、同じ名前を使う他のサイトは開発者のものではないと注意しています。インストーラーが署名されていないため、WindowsとmacOSは初回起動時に警告することがあります。',
          },
          {
            q: 'グラフィックスカードは必要ですか？',
            a: '開発者によれば不要です。対応カードが見つからない場合、標準インストーラーはプロセッサーで動きますが、遅くなります。DeFormerなど一部のモデルはCPUのみでは非常に遅くなります。PromptQuorumは速度を測定していません。',
          },
          {
            q: 'MITライセンスだけで出力を商用利用できますか？',
            a: 'それだけでは足りません。READMEは、MITライセンスはUVRのコードのみに適用され、各モデルとライブラリはそれぞれ別のライセンスを持つと述べています。分離する曲の権利は別の問題で、READMEでは扱われていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: [
          '**Ultimate Vocal Remover 6は、WindowsまたはMacで無料のローカルステム分離をしたく、署名のないインストーラーや技術的な画面を受け入れられる人なら、試す価値があります。**',
          '紙面上は幅広くそろっています。従来と新しいモデルファミリー、アンサンブル、モデルのDownload Center、結果プレーヤー、コマンドラインツール、グラフィックスカードに合わせた4つのインストーラーです。GitHubのリリースページには最初の1週間で4つのリリースが載っており、READMEにはアプリがオンラインで取得するものが詳しく書かれています。',
          'トレードオフははっきりしています。UVR 6は2026年12月11日に公開されたもので、Linuxの利用者はUVR 5にとどまる必要があり、プライバシーポリシーのページも会社名もなく、グラフィックスカードの一覧以外のハードウェア要件は示されていません。PromptQuorumは分離の品質を試していません。権利を持つ曲で何曲か試し、更新の前にリリースノートを読んでください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Ultimate Vocal Removerのウェブサイト](https://ultimatevocalremover.com) — UVR 6の説明、プラットフォームの状況、開発者のメモ、寄付と連絡先のリンク。2026年12月23日に読み取った。',
          '[GitHubリポジトリ](https://github.com/Anjok07/ultimatevocalremovergui) — リポジトリと2026年12月18日の最新リリース。2026年12月23日に読み取った。',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — ダウンロード、プライバシーの一覧、ライセンスと商標の注記、謝辞。2026年12月23日に読み取った。',
          '[リリースv6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — インストーラー、ファイルサイズ、チェックサム、Macでの開き方、新機能と修正。2026年12月23日に読み取った。',
          '[リリースv6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — 2026年12月11日の最初のUVR 6リリースと既知の制限。2026年12月23日に読み取った。',
          '[インストールガイド](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — インストーラーの選び方、Macでの手順、UVR 5との併用。2026年12月23日に読み取った。',
          '[開発者の開発状況の更新（issue 2399）](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — 公開前のリリース計画とプラットフォームの順序。2026年12月23日に読み取った。',
          '[MusicRadarによる11種類のステム分離ツールのテスト](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — 2026年1月7日の第三者によるランキング。2026年12月23日に読み取った。',
          '[AlternativeToの掲載ページ](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — 代替ツールとそのライセンス・プラットフォームの注記。2026年12月23日に読み取った。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカル音声ツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声合成、音声認識、音声エージェントを並べて比較。',
          '[Aikoレビュー](/ja/power-local-llm/aiko-review) — MacとiPhone向けの端末内オーディオアプリ。',
          '[Whisper.cppレビュー](/ja/power-local-llm/whisper-cpp-review) — 多くのローカル音声ツールの基盤となるオープンなエンジン。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-pt.webp',
    title:
      'Análise do Ultimate Vocal Remover 6: separação local de stems grátis',
    seoTitle:
      'Análise do Ultimate Vocal Remover 6: separador de stems',
    intro:
      'O Ultimate Vocal Remover (UVR) é um app de desktop gratuito que separa uma música em vocais, instrumentos e outros stems com modelos de redes neurais executados no seu próprio computador. Esta análise trata do UVR 6, que o desenvolvedor lançou em 11 de dezembro de 2026, e se baseia no site do desenvolvedor, no repositório do GitHub com o README e o guia de instalação e nas notas de versão até a 6.0.3. A PromptQuorum não testou o app.',
    metaDescription:
      'O Ultimate Vocal Remover 6 (UVR6) separa vocais e stems no seu PC, de graça. Instaladores Windows/Mac, escolha de GPU, licença, privacidade e dúvidas.',
    twitterDescription:
      'O Ultimate Vocal Remover 6 é um app de desktop gratuito, com código sob licença MIT, que separa vocais e stems localmente. Instaladores, GPU, privacidade e dúvidas abertas.',
    audience:
      'Músicos, produtores, DJs e entusiastas que querem separar vocais e instrumentos de músicas no próprio computador',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'análise do Ultimate Vocal Remover',
      'baixar Ultimate Vocal Remover',
      'UVR5',
      'UVR Linux',
      'software de separação de stems',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**O Ultimate Vocal Remover 6 é um app de desktop gratuito, com código sob licença MIT, que separa vocais, instrumentos e stems localmente;** o UVR 6 saiu em 11 de dezembro de 2026, a 6.0.3 em 18 de dezembro, com Windows e Mac; Linux ainda por vir.',
    quickAnswerTop: {
      pt: {
        question: 'O que é o Ultimate Vocal Remover e para quem ele serve?',
        answer:
          'O Ultimate Vocal Remover é um app de desktop que remove vocais de músicas e separa o áudio em stems com modelos MDX-Net, VR, Demucs, Roformer e outros. Serve para quem quer uma ferramenta de separação gratuita que rode no próprio computador e não se incomoda de escolher entre modelos e configurações.',
        bullets: [
          'Plataformas: Windows 10 e 11, macOS 12+ (Intel), 13.4+ (Apple Silicon); Linux ainda não está no UVR 6.',
          'Preço: grátis; o desenvolvedor aceita doações.',
          'Licença: MIT para o código do UVR; cada modelo tem a própria licença.',
          'GPU: instaladores separados para NVIDIA, RTX 50, AMD Radeon e DirectML; dá para rodar só na CPU.',
          'Desenvolvedor: Anjok07 (um nome do GitHub) escreve o código principal; nenhuma empresa é citada.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Visão geral', anchor: 'overview' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos', anchor: 'requirements' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
      { label: 'Para quem serve', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Alternativas', anchor: 'alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Ultimate Vocal Remover é um app de desktop gratuito que separa uma música em vocais, instrumentos e outros stems com modelos de redes neurais executados no seu próprio computador.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nele como uma ferramenta de karaokê e remix que você mesmo instala. Você carrega um arquivo de áudio, escolhe um modelo e o app grava um arquivo de áudio separado para cada parte. O README diz que ele roda inteiramente no seu computador.',
          },
        ],
        items: [
          'O UVR 6, uma reconstrução completa, saiu para Windows em 11 de dezembro de 2026; a versão 6.0.3, de 18 de dezembro, trouxe builds para macOS em Apple Silicon e Intel.',
          'O Windows tem quatro instaladores conforme a placa de vídeo (NVIDIA, RTX 50, AMD Radeon, DirectML); o instalador padrão também roda na CPU.',
          'O Linux ainda não está no UVR 6; o desenvolvedor indica o UVR 5.6 (setembro de 2023) para usuários de Linux, que exige configuração manual.',
          'Os instaladores de Windows e Mac não são assinados, então os dois sistemas podem mostrar um aviso na primeira abertura; o desenvolvedor publica checksums e três sites oficiais.',
          'A PromptQuorum não testou o app, então nenhuma afirmação aqui trata de qualidade ou velocidade de separação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Músicas e gravações costumam ser protegidas por direitos autorais. Se é permitido separar uma gravação, mesmo para uso privado, depende do país e dos termos dos titulares dos direitos; publicar, samplear ou vender o resultado geralmente exige permissão. Confira os direitos antes de compartilhar qualquer coisa. Esta é uma informação geral, não aconselhamento jurídico.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'Visão geral',
        content: [
          '**O Ultimate Vocal Remover é um app gráfico gratuito que remove vocais de arquivos de áudio e separa instrumentos em stems.**',
          'O README cita Anjok07 como desenvolvedor principal e reconhece aufr33, que codesenvolveu o UVR 5 e treinou muitos de seus modelos; ambos são nomes do GitHub e nenhuma empresa é citada. O site do desenvolvedor diz que uma única pessoa trabalha no código principal do UVR.',
          'Segundo o desenvolvedor, o UVR 6 é uma reescrita completa do UVR 5. A página de versões do GitHub mostra a 6.0.0 para Windows em 11 de dezembro de 2026, os patches 6.0.1 em 12 de dezembro e 6.0.2 em 14 de dezembro, e a 6.0.3 em 18 de dezembro, que trouxe os apps para Mac, mais quatro idiomas de interface e atualizações dentro do app no Windows. O UVR 5.6, de 26 de setembro de 2023, continua disponível, e o desenvolvedor diz que os dois podem ser instalados lado a lado.',
          'O UVR 6 mantém as famílias de modelos MDX-Net, VR e Demucs e acrescenta outras mais novas, como BS-Roformer, Mel-Band Roformer, SCNet, Bandit, Apollo, SpatialFormer e DeFormer, além de um modo ensemble, um Download Center de modelos e quatorze ferramentas de áudio. Também traz uma versão de linha de comando para Windows.',
          'Todas as descrições aqui são afirmações do desenvolvedor. A PromptQuorum não executou o app e não comparou os resultados dele com os de outras ferramentas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**No Windows você escolhe um de quatro instaladores conforme a placa de vídeo, e no Mac um de dois arquivos .dmg conforme o chip; o Linux ainda não é compatível no UVR 6.**',
          'O desenvolvedor cita três sites oficiais, [uvr6.ai](https://uvr6.ai), [ultimatevocalremover.com](https://ultimatevocalremover.com) e [ultimatevocalremover.ai](https://ultimatevocalremover.ai), e diz que outros sites que usam o nome UVR não são oficiais. Cada versão lista checksums SHA-256. Instaladores que vêm em vários arquivos precisam ser salvos na mesma pasta antes de executar o .exe. O desenvolvedor diz que um modelo, o UVR-MDX-NET Inst HQ 5, vem com todos os instaladores; os demais são baixados dentro do app.',
        ],
        columns: ['Plataforma', 'Como obter'],
        rows: [
          { 'Plataforma': '[Windows: NVIDIA GTX 900 a RTX 40, ou só CPU](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Como obter': 'UVR_v6.0.3_setup.exe, cerca de 1,8 GB' },
          { 'Plataforma': '[Windows: NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Como obter': 'RTX50_setup.exe mais um arquivo .bin, cerca de 1,9 GB' },
          { 'Plataforma': '[Windows: AMD Radeon RX 7000 e 9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Como obter': 'AMD_setup.exe mais dois arquivos .bin, cerca de 3,1 GB' },
          { 'Plataforma': '[Windows: Radeon antigas, Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Como obter': 'DirectML_setup.exe, cerca de 350 MB' },
          { 'Plataforma': '[macOS: Apple Silicon ou Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'Como obter': '.dmg por chip; sem assinatura, use «Abrir Mesmo Assim»' },
          { 'Plataforma': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', 'Como obter': 'UVR 5.6 com configuração manual em Python; UVR 6 virá' },
          { 'Plataforma': '[Código-fonte](https://github.com/Anjok07/ultimatevocalremovergui)', 'Como obter': 'Repositório do GitHub (licença MIT para o código)' },
        ],
        note: 'No Mac, o guia do desenvolvedor manda abrir o .dmg, arrastar o app para Aplicativos, abri-lo uma vez e escolher «Abrir Mesmo Assim» em Ajustes do Sistema, Privacidade e Segurança. O guia do desenvolvedor aconselha comparar cada arquivo com os checksums da página de versões. A PromptQuorum não pode avaliar se um software sem assinatura é seguro.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        content: [
          '**As páginas do UVR 6 lidas pela PromptQuorum citam as placas de vídeo e os sistemas compatíveis, mas não dão nenhum número de memória RAM nem de memória de vídeo.**',
          'O desenvolvedor diz que, se uma música não cabe na placa de vídeo, o UVR 6 abre espaço ou passa o trabalho para o processador, que é mais lento. Segundo as notas de versão, o build para AMD Radeon é mais lento que o da NVIDIA no trabalho feito só no processador.',
        ],
        columns: ['Item', 'Valor informado'],
        rows: [
          { 'Item': 'Sistema operacional', 'Valor informado': 'Windows 10 ou 11 (64 bits); macOS 12+ (Intel), 13.4+ (M1)' },
          { 'Item': 'GPU NVIDIA', 'Valor informado': 'De GTX 900 a RTX 50; a RTX 50 tem instalador próprio' },
          { 'Item': 'GPU AMD / Intel', 'Valor informado': 'RX 7000/9000: build AMD; Radeon antigas, Arc: DirectML' },
          { 'Item': 'Apple Silicon', 'Valor informado': 'GPU exige macOS 14; o macOS 13.4 roda sem GPU' },
          { 'Item': 'Só CPU', 'Valor informado': 'Possível; o instalador padrão recorre à CPU' },
          { 'Item': 'RAM e disco', 'Valor informado': 'RAM não informada; instaladores de 0,35 a 3,1 GB mais modelos' },
          { 'Item': 'Modelos', 'Valor informado': 'Download Center; alguns pedem conta grátis do Hugging Face' },
        ],
        note: 'O README do UVR 5 citava uma GTX 1060 de 6 GB como mínimo e recomendava 8 GB de VRAM; as páginas do UVR 6 lidas não trazem esse número. Segundo o desenvolvedor, os modelos DeFormer exigem placa de vídeo e, só na CPU, são muito lentos e podem usar 8 GB de memória ou mais.',
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O UVR 6 oferece três fluxos de trabalho: Separation, Ensemble e Audio Tools.** Os itens abaixo são afirmações do desenvolvedor tiradas do README, do guia de recursos e das notas de versão.',
        ],
        items: [
          'Separation roda um modelo em uma música, em um lote ou em uma pasta; entre os modelos estão MDX-Net, VR, MDX23C, Demucs, BS-Roformer, Mel-Band Roformer, SCNet e Bandit.',
          'O Download Center lista modelos da comunidade numa tabela que pode ser ordenada e pesquisada; alguns modelos pedem uma conta gratuita do Hugging Face.',
          'A janela Finished Results toca os stems antes de qualquer gravação, com mudo, solo e panorama; o modo Practice repete um trecho e muda o tom.',
          'O modo Ensemble combina vários modelos numa música, e pesos de 1 a 10 fazem um modelo valer mais num algoritmo Average.',
          'As quatorze Audio Tools incluem Time Stretch, Matchering, Apollo Restore e Audio to MIDI; o modelo do Audio to MIDI é trazido pelo próprio usuário.',
          'O UVR_CLI.exe executa Separation e Ensemble a partir de um script no Windows, com os mesmos modelos e configurações do app.',
          'O app tem sete idiomas, entre eles japonês, coreano, chinês simplificado e português do Brasil; o Windows pode instalar atualizações de dentro do UVR.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**O README diz que o UVR 6 roda no seu computador e não usa conta, rastreamento, análise nem publicidade, e lista o que o app busca on-line.**',
          'Segundo o README, áudio, nomes de arquivo, configurações e dados de hardware não são enviados. Ao iniciar, o UVR verifica a conexão com github.com e carrega um boletim, uma verificação de atualização e tabelas de modelos. Uma vez por dia, baixa um arquivo pequeno do GitHub para que o GitHub conte quantas cópias foram abertas; a opção Count this copy desativa isso, e iniciar o UVR com --offline interrompe todas as requisições da inicialização. Os modelos vêm do GitHub, Hugging Face, Google Drive, Zenodo e do servidor de arquivos da Meta, e o README observa que esses sites podem ver o seu endereço IP. A PromptQuorum não capturou tráfego de rede; são afirmações do desenvolvedor.',
          'O rodapé do site só liga a um endereço de contato; a PromptQuorum não encontrou ali política de privacidade, termos nem aviso legal em 23 de dezembro de 2026.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        content: [
          '**O Ultimate Vocal Remover combina com quem quer separar stems de graça na própria máquina e dá conta de um pouco de configuração.**',
        ],
        items: [
          'Músicos e produtores que querem faixas de estudo sem vocal ou stems para uso privado.',
          'DJs e entusiastas com placa de vídeo NVIDIA ou AMD que gostam de testar vários modelos.',
          'Usuários de Windows e Mac que preferem um app baixado a um serviço web hospedado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        content: [
          '**O Ultimate Vocal Remover combina menos em alguns casos, e vários detalhes continuam sem verificação.**',
        ],
        items: [
          'Não combina: usuários de Linux que querem o UVR 6 agora. O desenvolvedor diz que o Linux vem depois da versão para Mac, sem data.',
          'Não combina: quem precisa de instaladores assinados. O desenvolvedor diz que os instaladores de Windows e Mac ainda não são assinados.',
          'Não verificado: qualidade e velocidade da separação. A PromptQuorum não fez testes. O teste da MusicRadar com 11 ferramentas de stems, publicado em 7 de janeiro de 2026, antes do UVR 6, colocou o UVR em quinto entre os cinco primeiros (13/20); chamou a separação de vocais com MDX-Net de «exceptional and entirely lossless» e o modo Demucs de «decent for a free tool but not a threat to paid-for tools».',
          'Não verificado: necessidades de RAM, memória de vídeo e disco do UVR 6, além do tamanho dos instaladores.',
          'Não verificado: o comportamento de rede. A lista de requisições on-line do README é uma afirmação do desenvolvedor; a PromptQuorum não capturou tráfego.',
          'Não verificado: a localização ou a entidade jurídica do desenvolvedor. Os desenvolvedores aparecem por nomes do GitHub e nenhuma página lida cita uma empresa, por isso o diretório não mostra bandeira de sede.',
          'Não verificado: a licença de cada modelo. O desenvolvedor diz que cada modelo mantém a própria licença, exibida no Download Center, que a PromptQuorum não abriu; as notas de versão descrevem DeFormer e DrumSep 5 stem como de uso não comercial.',
          'Não verificado: o suporte experimental a Radeon RX 5000 e RX 6000 e os builds para RTX 50 e Intel Arc. Segundo as notas de versão, no lançamento o desenvolvedor ainda não os havia testado em placas RTX 50, Radeon antigas ou Arc reais.',
          'Não verificado: quando chega o suporte a Linux do UVR 6.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover versus alternativas',
        itemHeadings: true,
        content: [
          '**O UVR é um app de desktop local, enquanto várias alternativas rodam no navegador ou como serviços hospedados. A PromptQuorum não as comparou na prática.** As notas abaixo vêm da página do AlternativeTo e do README do UVR, lidos em 23 de dezembro de 2026.',
        ],
        columns: ['Ferramenta', 'Registrado nas fontes'],
        rows: [
          { 'Ferramenta': 'Ultimate Vocal Remover', 'Registrado nas fontes': 'Grátis; código MIT; Windows e Mac no UVR 6, Linux no UVR 5' },
          { 'Ferramenta': 'Demucs', 'Registrado nas fontes': 'Família de modelos executada no UVR; o README cita seus autores' },
          { 'Ferramenta': 'Spleeter', 'Registrado nas fontes': 'Ferramenta de código aberto (MIT) em Python e TensorFlow (AlternativeTo)' },
          { 'Ferramenta': 'moseca', 'Registrado nas fontes': 'App web gratuito de código aberto (MIT), hospedável (AlternativeTo)' },
          { 'Ferramenta': 'LALAL.AI', 'Registrado nas fontes': 'Serviço de separação proprietário freemium (AlternativeTo)' },
          { 'Ferramenta': 'Fadr', 'Registrado nas fontes': 'Ferramenta de stems on-line proprietária freemium (AlternativeTo)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Ultimate Vocal Remover é grátis?',
            a: 'Segundo o README, o app é gratuito e de código aberto, e o site e o README ligam a uma página de doações para quem quiser apoiar o projeto. As fontes não descrevem nenhum plano pago. O README diz que outros sites que usam o nome UVR ou cobram por ele não são do desenvolvedor e cita uma exceção independente, o UVR Online.',
          },
          {
            q: 'O UVR 6 já foi lançado e qual é a versão atual?',
            a: 'Sim. A página de versões do GitHub mostra o UVR 6.0.0 para Windows em 11 de dezembro de 2026 e a versão 6.0.3 em 18 de dezembro de 2026, que trouxe os builds para Mac. O UVR 5.6, de setembro de 2023, continua disponível.',
          },
          {
            q: 'Qual instalador escolho no Windows?',
            a: 'Segundo o guia do desenvolvedor: o instalador padrão para placas NVIDIA da GTX 900 à RTX 40 ou sem placa compatível, um próprio para RTX 50, o build AMD para Radeon RX 7000 e 9000 e o DirectML para Radeon antigas e Intel Arc. Se a escolha estiver errada, o Setup indica o correto antes de instalar.',
          },
          {
            q: 'O Ultimate Vocal Remover roda no Linux?',
            a: 'O UVR 6 ainda não. O README diz que o Linux vem depois da versão para Mac, sem data. O UVR 5.6 descreve uma configuração manual em um ambiente Python. A PromptQuorum não encontrou download de UVR 6 para Linux em 23 de dezembro de 2026.',
          },
          {
            q: 'É seguro baixar o Ultimate Vocal Remover?',
            a: 'A PromptQuorum não pode avaliar a segurança. O desenvolvedor cita três sites oficiais e a página de versões do GitHub, publica checksums SHA-256 de cada arquivo e avisa que outros sites com o nome não são do desenvolvedor. Windows e macOS podem avisar na primeira abertura porque os instaladores não são assinados.',
          },
          {
            q: 'Preciso de placa de vídeo?',
            a: 'Não, segundo o desenvolvedor: o instalador padrão roda no processador se não achar uma placa compatível, só que mais devagar. Alguns modelos, como o DeFormer, são muito lentos só na CPU. A PromptQuorum não mediu velocidades.',
          },
          {
            q: 'A licença MIT basta para usar o resultado comercialmente?',
            a: 'Sozinha, não. O README diz que a licença MIT cobre apenas o código do UVR e que cada modelo e biblioteca mantém a própria licença. Os direitos das músicas que você separa são outra questão, que o README não aborda.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          '**O Ultimate Vocal Remover 6 vale a tentativa se você quer separar stems localmente e de graça no Windows ou no Mac e aceita instaladores sem assinatura e uma interface técnica.**',
          'No papel ele cobre muito: famílias de modelos clássicas e novas, ensembles, um Download Center de modelos, um player de resultados, uma ferramenta de linha de comando e quatro instaladores adequados às placas de vídeo. A página de versões do GitHub mostra quatro versões na primeira semana, e o README detalha o que o app busca on-line.',
          'As contrapartidas são claras. O UVR 6 saiu em 11 de dezembro de 2026, usuários de Linux precisam ficar no UVR 5, nenhuma política de privacidade nem empresa é citada, e as necessidades de hardware além da lista de placas de vídeo não são informadas. A PromptQuorum não testou a qualidade da separação. Experimente com algumas músicas cujos direitos você tenha e leia as notas de versão antes de atualizar.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Ultimate Vocal Remover](https://ultimatevocalremover.com) — descrição do UVR 6, situação das plataformas, nota do desenvolvedor, links de doação e contato, lido em 23 de dezembro de 2026.',
          '[Repositório do GitHub](https://github.com/Anjok07/ultimatevocalremovergui) — repositório, última versão de 18 de dezembro de 2026, lido em 23 de dezembro de 2026.',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — downloads, lista de privacidade, nota de licença e marca, créditos, lido em 23 de dezembro de 2026.',
          '[Versão v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — instaladores, tamanhos de arquivo, checksums, passos para abrir no Mac, novidades e correções, lido em 23 de dezembro de 2026.',
          '[Versão v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — primeira versão do UVR 6, de 11 de dezembro de 2026, e seus limites conhecidos, lido em 23 de dezembro de 2026.',
          '[Guia de instalação](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — qual instalador escolher, passos no Mac, UVR 5 em paralelo, lido em 23 de dezembro de 2026.',
          '[Atualização de desenvolvimento do desenvolvedor (issue 2399)](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — plano de lançamento antes da estreia e ordem das plataformas, lido em 23 de dezembro de 2026.',
          '[Teste da MusicRadar com 11 ferramentas de stems](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — ranking de terceiros de 7 de janeiro de 2026, lido em 23 de dezembro de 2026.',
          '[Página do AlternativeTo](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — ferramentas alternativas com notas de licença e plataformas, lido em 23 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — texto para fala, fala para texto e agentes de voz lado a lado.',
          '[Análise do Aiko](/pt/power-local-llm/aiko-review) — um app de áudio no dispositivo para Mac e iPhone.',
          '[Análise do Whisper.cpp](/pt/power-local-llm/whisper-cpp-review) — o motor aberto por trás de muitas ferramentas de voz locais.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-zh.webp',
    title:
      'Ultimate Vocal Remover 6 评测：免费本地音轨分离',
    seoTitle:
      'Ultimate Vocal Remover 6 评测：免费分离',
    intro:
      'Ultimate Vocal Remover（UVR）是一款免费桌面应用，使用在您自己电脑上运行的神经网络模型，把歌曲分离为人声、乐器和其他音轨。本评测针对开发者于 2026 年 12 月 11 日发布的 UVR 6，依据开发者的网站、GitHub 仓库及 README、安装指南，以及截至 6.0.3 版本的发布说明。PromptQuorum 没有测试过该应用。',
    metaDescription:
      'Ultimate Vocal Remover 6（UVR6）可在电脑上免费把歌曲分离为人声和音轨。Windows 与 Mac 安装包、显卡选择、许可证、隐私与未核实事项。',
    twitterDescription:
      'Ultimate Vocal Remover 6 是代码采用 MIT 许可证的免费桌面应用，可在本地分离人声和音轨。安装包、显卡选择、隐私与未核实事项。',
    audience:
      '希望在自己电脑上从歌曲中分离人声和乐器的音乐人、制作人、DJ 和爱好者',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'Ultimate Vocal Remover 评测',
      'Ultimate Vocal Remover 下载',
      'UVR5',
      'UVR Linux',
      '音轨分离软件',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6 是代码采用 MIT 许可证的免费桌面应用，可在您自己的电脑上分离人声、乐器和音轨。**开发者于 2026 年 12 月 11 日发布 UVR 6，12 月 18 日发布 6.0.3 版，目前有 Windows 和 Mac 版本，Linux 版尚未发布。',
    quickAnswerTop: {
      zh: {
        question: 'Ultimate Vocal Remover 是什么，适合谁用？',
        answer:
          'Ultimate Vocal Remover 是一款桌面应用，使用 MDX-Net、VR、Demucs、Roformer 等模型去除歌曲人声并把音频分离为音轨。适合想要一款在自己电脑上运行的免费分离工具、并且不介意自行选择模型和设置的人。',
        bullets: [
          '平台：Windows 10 和 11、macOS 12+（Intel）、13.4+（Apple Silicon）；UVR 6 暂无 Linux 版。',
          '价格：免费；开发者接受捐赠。',
          '许可证：UVR 代码为 MIT；每个模型有各自的许可证。',
          '显卡：NVIDIA、RTX 50、AMD Radeon 和 DirectML 各有独立安装包；也可只用 CPU 运行。',
          '开发者：主要代码由 Anjok07（GitHub 用户名）编写，未提及公司。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '概览', anchor: 'overview' },
      { label: '如何获取', anchor: 'get-it' },
      { label: '系统要求', anchor: 'requirements' },
      { label: '功能', anchor: 'features' },
      { label: '隐私与数据流向', anchor: 'privacy' },
      { label: '适合谁用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '替代方案', anchor: 'alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Remover 是一款免费桌面应用，使用在您自己电脑上运行的神经网络模型，把歌曲分离为人声、乐器和其他音轨。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作自己安装的卡拉 OK 和混音工具：载入音频文件，选择模型，应用会为每个部分生成单独的音频文件。README 称它完全在您的电脑上运行。',
          },
        ],
        items: [
          '全面重写的 UVR 6 于 2026 年 12 月 11 日发布 Windows 版；12 月 18 日的 6.0.3 版增加了适用于 Apple Silicon 和 Intel 的 macOS 版本。',
          'Windows 按显卡分为四个安装包（NVIDIA、RTX 50、AMD Radeon、DirectML）；标准安装包也可只用 CPU 运行。',
          'UVR 6 暂无 Linux 版；开发者建议 Linux 用户使用 UVR 5.6（2023 年 9 月），需要手动设置。',
          'Windows 和 Mac 安装包均未签名，因此两个系统首次启动时都可能弹出警告；开发者提供校验和以及三个官方网站。',
          'PromptQuorum 没有测试该应用，因此这里的内容不涉及分离质量或速度。',
        ],
        callouts: [
          {
            type: 'note',
            text: '歌曲和录音通常受版权保护。是否允许分离一段录音，即使是个人使用，也取决于所在国家和权利人的条款；发布、采样或出售分离结果通常需要获得许可。分享任何内容之前请先确认权利。以上为一般性信息，不构成法律意见。',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '概览',
        content: [
          '**Ultimate Vocal Remover 是一款免费的图形界面应用，可去除音频文件中的人声并把乐器分离为音轨。**',
          'README 将 Anjok07 列为核心开发者，并感谢共同开发 UVR 5 并训练了许多模型的 aufr33；二者均为 GitHub 用户名，未提及公司。开发者网站称，只有一个人在编写 UVR 的主要代码。',
          '据开发者介绍，UVR 6 是对 UVR 5 的完全重写。GitHub 发布页显示：2026 年 12 月 11 日发布 Windows 版 6.0.0，12 月 12 日发布补丁 6.0.1，12 月 14 日发布 6.0.2，12 月 18 日发布 6.0.3。6.0.3 增加了 Mac 版应用、四种新的界面语言以及 Windows 上的应用内更新。2023 年 9 月 26 日的 UVR 5.6 仍可下载，开发者称两者可以并排安装。',
          'UVR 6 保留了 MDX-Net、VR 和 Demucs 模型系列，并新增 BS-Roformer、Mel-Band Roformer、SCNet、Bandit、Apollo、SpatialFormer 和 DeFormer 等较新的模型，另有集成模式、模型 Download Center 和十四个音频工具。Windows 版还附带命令行版本。',
          '此处所有描述均为开发者的说法。PromptQuorum 没有运行该应用，也没有把它的输出与其他工具比较。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**Windows 用户按显卡从四个安装包中选择，Mac 用户按芯片从两个 .dmg 文件中选择；UVR 6 尚不支持 Linux。**',
          '开发者列出三个官方网站：[uvr6.ai](https://uvr6.ai)、[ultimatevocalremover.com](https://ultimatevocalremover.com) 和 [ultimatevocalremover.ai](https://ultimatevocalremover.ai)，并称其他使用 UVR 名称的网站不是官方网站。每个发布版本都列有 SHA-256 校验和。由多个文件组成的安装包，需要先把所有文件保存到同一个文件夹，再运行 .exe。开发者称每个安装包都附带一个模型 UVR-MDX-NET Inst HQ 5，其他模型在应用内下载。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          { '平台': '[Windows：NVIDIA GTX 900 至 RTX 40，或仅 CPU](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '获取方式': 'UVR_v6.0.3_setup.exe，约 1.8 GB' },
          { '平台': '[Windows：NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '获取方式': 'RTX50_setup.exe 加一个 .bin 文件，约 1.9 GB' },
          { '平台': '[Windows：AMD Radeon RX 7000 和 9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '获取方式': 'AMD_setup.exe 加两个 .bin 文件，约 3.1 GB' },
          { '平台': '[Windows：较旧的 Radeon、Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '获取方式': 'DirectML_setup.exe，约 350 MB' },
          { '平台': '[macOS：Apple Silicon 或 Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '获取方式': '按芯片选 .dmg；未签名，需选“仍要打开”' },
          { '平台': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', '获取方式': 'UVR 5.6，手动配置 Python；UVR 6 稍后' },
          { '平台': '[源代码](https://github.com/Anjok07/ultimatevocalremovergui)', '获取方式': 'GitHub 仓库（代码为 MIT 许可证）' },
        ],
        note: '在 Mac 上，开发者的指南是：打开 .dmg，把应用拖入“应用程序”，先打开一次，再在“系统设置”的“隐私与安全性”中选择“仍要打开”。开发者的指南建议把每个文件与发布页上的校验和对照。PromptQuorum 无法判断未签名软件是否安全。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        content: [
          '**PromptQuorum 读到的 UVR 6 页面列出了支持的显卡和操作系统，但没有给出内存或显存的数字。**',
          '开发者称，如果歌曲放不进显卡，UVR 6 会腾出空间，或把任务交给处理器，速度会更慢。据发布说明，仅靠处理器运算时，AMD Radeon 版比 NVIDIA 版更慢。',
        ],
        columns: ['项目', '给出的数字'],
        rows: [
          { '项目': '操作系统', '给出的数字': 'Windows 10 或 11（64 位）；macOS 12+（Intel）、13.4+（M1）' },
          { '项目': 'NVIDIA 显卡', '给出的数字': 'GTX 900 至 RTX 50 系列；RTX 50 有专用安装包' },
          { '项目': 'AMD / Intel 显卡', '给出的数字': 'RX 7000/9000 用 AMD 版；旧 Radeon、Arc 用 DirectML' },
          { '项目': 'Apple Silicon', '给出的数字': '使用 GPU 需 macOS 14；macOS 13.4 无 GPU 运行' },
          { '项目': '仅 CPU', '给出的数字': '可以；标准安装包会退回到 CPU' },
          { '项目': '内存与磁盘', '给出的数字': '内存未说明；安装包 0.35 至 3.1 GB，另加模型' },
          { '项目': '模型', '给出的数字': 'Download Center；部分需免费 Hugging Face 账号' },
        ],
        note: 'UVR 5 的 README 把 6 GB 显存的 GTX 1060 列为最低要求，并建议 8 GB 显存；读到的 UVR 6 页面没有给出此类数字。开发者称，DeFormer 模型需要显卡，只用 CPU 时非常慢，可能占用 8 GB 或更多内存。',
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**UVR 6 提供三种工作流程：Separation、Ensemble 和 Audio Tools。**以下各项来自 README、功能指南和发布说明中开发者的说法。',
        ],
        items: [
          'Separation 对一首歌、一批歌曲或一个文件夹运行一个模型；模型包括 MDX-Net、VR、MDX23C、Demucs、BS-Roformer、Mel-Band Roformer、SCNet 和 Bandit。',
          'Download Center 把社区模型列在一张可排序、可搜索的表中；部分模型需要免费的 Hugging Face 账号。',
          'Finished Results 窗口在保存之前播放各音轨，可静音、独奏和调整声像；Practice 模式可循环一段并调整调性。',
          'Ensemble 模式在一首歌上混合多个模型，模型权重可设为 1 到 10，使某个模型在 Average 算法中占更大比重。',
          '十四个 Audio Tools 包括 Time Stretch、Matchering、Apollo Restore 和 Audio to MIDI；Audio to MIDI 的模型需用户自备。',
          'UVR_CLI.exe 可在 Windows 上通过脚本运行 Separation 和 Ensemble，使用与应用相同的模型和设置。',
          '应用有七种语言，包括日语、韩语、简体中文和巴西葡萄牙语；Windows 上可以在 UVR 内安装更新。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**README 称 UVR 6 在您的电脑上运行，不使用账号、跟踪、分析或广告，并列出了应用在线获取的内容。**',
          '据 README，音频、文件名、设置和硬件信息不会被发送。启动时，UVR 会检查与 github.com 的连接，并加载一条公告、更新检查和模型表。每天一次，它会从 GitHub 下载一个小文件，让 GitHub 统计有多少副本被打开；“Count this copy”选项可关闭此项，用 --offline 启动则会停止所有启动时的请求。模型来自 GitHub、Hugging Face、Google Drive、Zenodo 和 Meta 的文件服务器，README 提示这些网站可以看到您的 IP 地址。PromptQuorum 没有抓取网络流量，因此这些都是开发者的说法。',
          '网站页脚只链接了一个联系邮箱；PromptQuorum 于 2026 年 12 月 23 日在那里没有找到隐私政策、条款页面或法律声明。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁用',
        content: [
          '**Ultimate Vocal Remover 适合想在自己的电脑上免费分离音轨、并能应付一些设置的人。**',
        ],
        items: [
          '想要无人声练习音轨或用于个人用途音轨的音乐人和制作人。',
          '拥有 NVIDIA 或 AMD 显卡、乐于尝试多个模型的 DJ 和爱好者。',
          '更喜欢下载应用、而不是托管网络服务的 Windows 和 Mac 用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        content: [
          '**Ultimate Vocal Remover 在某些情况下不太合适，还有几处细节尚未核实。**',
        ],
        items: [
          '不适合：现在就想在 Linux 上用 UVR 6 的人。开发者称 Linux 版排在 Mac 版之后，没有给出日期。',
          '不适合：需要已签名安装包的人。开发者称 Windows 和 Mac 安装包尚未签名。',
          '未核实：分离质量和速度。PromptQuorum 没有做测试。MusicRadar 在 UVR 6 之前的 2026 年 1 月 7 日发布了对 11 款音轨分离工具的测试，把 UVR 排在其前五名的第五位（13/20）；文章称 MDX-Net 的人声分离“exceptional and entirely lossless”，Demucs 模式“decent for a free tool but not a threat to paid-for tools”。',
          '未核实：除安装包大小之外，UVR 6 对内存、显存和磁盘空间的需求。',
          '未核实：网络行为。README 中列出的在线请求是开发者的说法；PromptQuorum 没有抓取流量。',
          '未核实：开发者所在地或法律实体。开发者以 GitHub 用户名列出，读到的页面均未提及公司，因此目录中不显示总部旗帜。',
          '未核实：每个模型的许可证。开发者称每个模型保留各自的许可证，显示在 Download Center 中，PromptQuorum 没有打开；发布说明称 DeFormer 和 DrumSep 5 stem 仅限非商业用途。',
          '未核实：对 Radeon RX 5000 和 RX 6000 的实验性支持，以及 RTX 50 和 Intel Arc 版本。据发布说明，发布时开发者尚未在真实的 RTX 50、旧款 Radeon 或 Arc 显卡上测试。',
          '未核实：UVR 6 的 Linux 支持何时推出。',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover 与替代方案对比',
        itemHeadings: true,
        content: [
          '**UVR 是本地桌面应用，而不少替代品在浏览器中运行或作为托管服务。PromptQuorum 没有实际比较过它们。**以下说明来自 AlternativeTo 的条目和 UVR 的 README，均于 2026 年 12 月 23 日阅读。',
        ],
        columns: ['工具', '来源中的记载'],
        rows: [
          { '工具': 'Ultimate Vocal Remover', '来源中的记载': '免费；代码 MIT；UVR 6 支持 Windows 和 Mac，UVR 5 支持 Linux' },
          { '工具': 'Demucs', '来源中的记载': '在 UVR 内运行的模型系列；README 注明了作者' },
          { '工具': 'Spleeter', '来源中的记载': '基于 Python 和 TensorFlow 的开源（MIT）工具（AlternativeTo）' },
          { '工具': 'moseca', '来源中的记载': '免费开源（MIT）网页应用，可自行托管（AlternativeTo）' },
          { '工具': 'LALAL.AI', '来源中的记载': '专有的免费增值分离服务（AlternativeTo）' },
          { '工具': 'Fadr', '来源中的记载': '专有的免费增值在线音轨工具（AlternativeTo）' },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ultimate Vocal Remover 免费吗？',
            a: '根据 README，应用免费且开源，网站和 README 为想支持项目的人提供了捐赠页面链接。资料中没有提到付费档位。README 称，其他使用 UVR 名称或为此收费的网站并非开发者所有，并列出了一个独立例外：UVR Online。',
          },
          {
            q: 'UVR 6 发布了吗，当前是哪个版本？',
            a: '发布了。GitHub 发布页显示，2026 年 12 月 11 日发布了适用于 Windows 的 UVR 6.0.0，2026 年 12 月 18 日发布了增加 Mac 版本的 6.0.3。2023 年 9 月的 UVR 5.6 仍可下载。',
          },
          {
            q: 'Windows 上应选哪个安装包？',
            a: '按开发者的指南：NVIDIA GTX 900 至 RTX 40 或没有受支持显卡的用标准安装包，RTX 50 用专用安装包，Radeon RX 7000 和 9000 用 AMD 版，较旧的 Radeon 和 Intel Arc 用 DirectML。选错时，Setup 会在安装前告诉您正确的那个。',
          },
          {
            q: 'Ultimate Vocal Remover 能在 Linux 上运行吗？',
            a: 'UVR 6 暂时不能。README 称 Linux 版排在 Mac 版之后，没有日期。UVR 5.6 列出了在 Python 环境中的手动设置方法。PromptQuorum 于 2026 年 12 月 23 日没有找到 UVR 6 的 Linux 下载。',
          },
          {
            q: '下载 Ultimate Vocal Remover 安全吗？',
            a: 'PromptQuorum 无法判断安全性。开发者列出三个官方网站和 GitHub 发布页，为每个文件公布 SHA-256 校验和，并提醒其他使用该名称的网站并非开发者所有。由于安装包未签名，Windows 和 macOS 首次启动时可能会发出警告。',
          },
          {
            q: '需要显卡吗？',
            a: '据开发者称不需要：找不到受支持的显卡时，标准安装包会在处理器上运行，只是更慢。DeFormer 等部分模型只用 CPU 时非常慢。PromptQuorum 没有测量过速度。',
          },
          {
            q: 'MIT 许可证足以把输出用于商业用途吗？',
            a: '仅凭它不够。README 称 MIT 许可证只涵盖 UVR 的代码，每个模型和库保留各自的许可证。您所分离歌曲的权利是另一个问题，README 没有涉及。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '**如果您想在 Windows 或 Mac 上免费进行本地音轨分离，并能接受未签名的安装包和偏技术的界面，Ultimate Vocal Remover 6 值得一试。**',
          '从纸面上看，它涵盖很多：经典和较新的模型系列、集成、模型 Download Center、结果播放器、命令行工具，以及四个按显卡划分的安装包。GitHub 发布页显示第一周发布了四个版本，README 详细列出了应用在线获取的内容。',
          '取舍也很明确。UVR 6 于 2026 年 12 月 11 日发布，Linux 用户只能继续用 UVR 5，没有隐私政策页面，也没有提及公司，显卡列表之外的硬件需求未说明。PromptQuorum 没有测试分离质量。请用几首您拥有使用权的歌曲试用，并在更新前阅读发布说明。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ultimate Vocal Remover 网站](https://ultimatevocalremover.com) — UVR 6 介绍、平台状态、开发者留言、捐赠与联系链接，于 2026 年 12 月 23 日阅读。',
          '[GitHub 仓库](https://github.com/Anjok07/ultimatevocalremovergui) — 仓库与 2026 年 12 月 18 日的最新发布，于 2026 年 12 月 23 日阅读。',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — 下载、隐私列表、许可证与商标说明、致谢，于 2026 年 12 月 23 日阅读。',
          '[发布 v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — 安装包、文件大小、校验和、Mac 打开步骤、新功能与修复，于 2026 年 12 月 23 日阅读。',
          '[发布 v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — 2026 年 12 月 11 日的首个 UVR 6 版本及其已知限制，于 2026 年 12 月 23 日阅读。',
          '[安装指南](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — 如何选择安装包、Mac 步骤、与 UVR 5 并排安装，于 2026 年 12 月 23 日阅读。',
          '[开发者的开发更新（issue 2399）](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — 发布前的计划和平台顺序，于 2026 年 12 月 23 日阅读。',
          '[MusicRadar 对 11 款音轨分离工具的测试](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — 第三方 2026 年 1 月 7 日的排名，于 2026 年 12 月 23 日阅读。',
          '[AlternativeTo 条目](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — 替代工具及其许可证和平台说明，于 2026 年 12 月 23 日阅读。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 文字转语音、语音转文字和语音智能体并排对比。',
          '[Aiko 评测](/zh/power-local-llm/aiko-review) — 适用于 Mac 和 iPhone 的设备端音频应用。',
          '[Whisper.cpp 评测](/zh/power-local-llm/whisper-cpp-review) — 许多本地语音工具背后的开源引擎。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-ar.webp',
    title:
      'مراجعة Ultimate Vocal Remover 6: فصل مسارات الأغاني محليًا ومجانًا',
    seoTitle:
      'مراجعة Ultimate Vocal Remover 6: فصل مسارات مجاني',
    intro:
      'Ultimate Vocal Remover (UVR) تطبيق مكتبي مجاني يفصل الأغنية إلى صوت غنائي وآلات ومسارات أخرى باستخدام نماذج شبكات عصبية تعمل على جهازك. تتناول هذه المراجعة UVR 6 الذي أصدره المطوّر في 11 ديسمبر 2026، وتعتمد على موقع المطوّر ومستودع GitHub وملف README ودليل التثبيت وملاحظات الإصدار حتى النسخة 6.0.3. لم تختبر PromptQuorum التطبيق.',
    metaDescription:
      'يفصل Ultimate Vocal Remover 6 (UVR6) الصوت الغنائي والمسارات على جهازك مجانًا. مثبّتات Windows وMac، اختيار البطاقة، الترخيص، الخصوصية، نقاط مفتوحة.',
    twitterDescription:
      'Ultimate Vocal Remover 6 تطبيق مكتبي مجاني بترخيص MIT للشيفرة يفصل الصوت الغنائي والمسارات محليًا. المثبّتات وبطاقات الرسوميات والخصوصية ونقاط غير مؤكدة.',
    audience:
      'الموسيقيون والمنتجون وDJ والهواة الذين يريدون فصل الصوت الغنائي والآلات عن الأغاني على أجهزتهم',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'مراجعة Ultimate Vocal Remover',
      'تنزيل Ultimate Vocal Remover',
      'UVR5',
      'UVR Linux',
      'برنامج فصل المسارات',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6 تطبيق مكتبي مجاني بترخيص MIT للشيفرة يفصل الصوت الغنائي والآلات والمسارات على جهازك؛** أصدر المطوّر UVR 6 في 11 ديسمبر 2026 والنسخة 6.0.3 في 18 ديسمبر، مع إصدارات لنظامي Windows وMac، ولا يزال إصدار Linux قادمًا.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو Ultimate Vocal Remover ولمن هو؟',
        answer:
          'Ultimate Vocal Remover تطبيق مكتبي يزيل الصوت الغنائي من الأغاني ويفصل الصوت إلى مسارات بنماذج MDX-Net وVR وDemucs وRoformer وغيرها. يناسب من يريد أداة فصل مجانية تعمل على جهازه ولا يمانع اختيار النماذج والإعدادات بنفسه.',
        bullets: [
          'المنصات: Windows 10 و11 وmacOS 12+ (Intel) و13.4+ (Apple Silicon)؛ لا يتوفر Linux في UVR 6 بعد.',
          'السعر: مجاني؛ ويقبل المطوّر التبرعات.',
          'الترخيص: MIT لشيفرة UVR؛ ولكل نموذج ترخيصه الخاص.',
          'بطاقة الرسوميات: مثبّتات منفصلة لـ NVIDIA وRTX 50 وAMD Radeon وDirectML؛ ويمكن التشغيل على المعالج فقط.',
          'المطوّر: Anjok07 (اسم مستخدم على GitHub) يكتب الشيفرة الرئيسية؛ ولا تُذكر أي شركة.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'نظرة عامة', anchor: 'overview' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'المتطلبات', anchor: 'requirements' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'البدائل', anchor: 'alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Remover تطبيق مكتبي مجاني يفصل الأغنية إلى صوت غنائي وآلات ومسارات أخرى باستخدام نماذج شبكات عصبية تعمل على جهازك.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّله أداة كاريوكي وريمكس تثبّتها بنفسك. تحمّل ملفًا صوتيًا وتختار نموذجًا، فيكتب التطبيق ملفًا صوتيًا منفصلًا لكل جزء. يقول ملف README إنه يعمل بالكامل على جهازك.',
          },
        ],
        items: [
          'صدر UVR 6، وهو إعادة بناء كاملة، لنظام Windows في 11 ديسمبر 2026؛ وأضافت النسخة 6.0.3 في 18 ديسمبر إصدارات macOS لمعالجات Apple Silicon وIntel.',
          'لنظام Windows أربعة مثبّتات بحسب بطاقة الرسوميات (NVIDIA وRTX 50 وAMD Radeon وDirectML)؛ ويعمل المثبّت القياسي أيضًا على المعالج.',
          'لا يتوفر Linux في UVR 6 بعد؛ ويحيل المطوّر مستخدمي Linux إلى UVR 5.6 (سبتمبر 2023) الذي يحتاج إلى إعداد يدوي.',
          'مثبّتات Windows وMac غير موقّعة، لذلك قد يعرض النظامان تحذيرًا عند أول تشغيل؛ وينشر المطوّر مجاميع تحقق وثلاثة مواقع رسمية.',
          'لم تختبر PromptQuorum التطبيق، لذا لا يتعلق أي ادعاء هنا بجودة الفصل أو سرعته.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'الأغاني والتسجيلات محمية عادةً بحقوق النشر. يعتمد جواز فصل تسجيل ما، حتى للاستخدام الخاص، على البلد وعلى شروط أصحاب الحقوق؛ أما نشر النتيجة أو أخذ عينات منها أو بيعها فيحتاج عادةً إلى إذن. فتحقق من الحقوق قبل مشاركة أي شيء. هذه معلومات عامة وليست استشارة قانونية.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: 'نظرة عامة',
        content: [
          '**Ultimate Vocal Remover تطبيق رسومي مجاني يزيل الصوت الغنائي من الملفات الصوتية ويفصل الآلات إلى مسارات.**',
          'يذكر ملف README أن Anjok07 هو المطوّر الأساسي ويشكر aufr33 الذي شارك في تطوير UVR 5 ودرّب كثيرًا من نماذجه؛ وكلاهما اسم مستخدم على GitHub ولا تُذكر شركة. ويقول موقع المطوّر إن شخصًا واحدًا يعمل على الشيفرة الرئيسية لـ UVR.',
          'بحسب المطوّر، UVR 6 إعادة كتابة كاملة لـ UVR 5. تعرض صفحة الإصدارات على GitHub النسخة 6.0.0 لنظام Windows في 11 ديسمبر 2026، وإصلاحين هما 6.0.1 في 12 ديسمبر و6.0.2 في 14 ديسمبر، ثم 6.0.3 في 18 ديسمبر التي أضافت تطبيقات Mac وأربع لغات واجهة أخرى والتحديث من داخل التطبيق على Windows. ولا يزال UVR 5.6 الصادر في 26 سبتمبر 2023 متاحًا، ويقول المطوّر إنه يمكن تثبيت النسختين جنبًا إلى جنب.',
          'يحتفظ UVR 6 بعائلات النماذج MDX-Net وVR وDemucs ويضيف نماذج أحدث مثل BS-Roformer وMel-Band Roformer وSCNet وBandit وApollo وSpatialFormer وDeFormer، مع وضع التجميع (Ensemble) ومركز تنزيل للنماذج (Download Center) وأربع عشرة أداة صوتية. ويأتي أيضًا بنسخة سطر أوامر لنظام Windows.',
          'كل الأوصاف هنا هي أقوال المطوّر. لم تشغّل PromptQuorum التطبيق ولم تقارن مخرجاته بأدوات أخرى.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**على Windows تختار أحد أربعة مثبّتات بحسب بطاقة الرسوميات، وعلى Mac أحد ملفَي .dmg بحسب المعالج؛ ولا يدعم UVR 6 نظام Linux بعد.**',
          'يذكر المطوّر ثلاثة مواقع رسمية هي [uvr6.ai](https://uvr6.ai) و[ultimatevocalremover.com](https://ultimatevocalremover.com) و[ultimatevocalremover.ai](https://ultimatevocalremover.ai)، ويقول إن المواقع الأخرى التي تستخدم اسم UVR ليست رسمية. يسرد كل إصدار مجاميع تحقق SHA-256. وعلى المثبّتات المؤلفة من عدة ملفات أن تُحفظ في مجلد واحد قبل تشغيل ملف .exe. يقول المطوّر إن نموذجًا واحدًا، UVR-MDX-NET Inst HQ 5، يأتي مع كل مثبّت، وتُنزَّل بقية النماذج من داخل التطبيق.',
        ],
        columns: ['المنصة', 'كيفية الحصول عليه'],
        rows: [
          { 'المنصة': '[Windows: NVIDIA من GTX 900 إلى RTX 40، أو المعالج فقط](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'كيفية الحصول عليه': 'UVR_v6.0.3_setup.exe، نحو 1.8 GB' },
          { 'المنصة': '[Windows: NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'كيفية الحصول عليه': 'RTX50_setup.exe مع ملف .bin، نحو 1.9 GB' },
          { 'المنصة': '[Windows: AMD Radeon RX 7000 و9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'كيفية الحصول عليه': 'AMD_setup.exe مع ملفَي .bin، نحو 3.1 GB' },
          { 'المنصة': '[Windows: Radeon الأقدم وIntel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'كيفية الحصول عليه': 'DirectML_setup.exe، نحو 350 MB' },
          { 'المنصة': '[macOS: Apple Silicon أو Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', 'كيفية الحصول عليه': 'ملف .dmg لكل معالج؛ غير موقّع، اختر Open Anyway' },
          { 'المنصة': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', 'كيفية الحصول عليه': 'UVR 5.6 بإعداد Python يدوي؛ وUVR 6 لاحقًا' },
          { 'المنصة': '[الشيفرة المصدرية](https://github.com/Anjok07/ultimatevocalremovergui)', 'كيفية الحصول عليه': 'مستودع GitHub (ترخيص MIT للشيفرة)' },
        ],
        note: 'على Mac يقول دليل المطوّر: افتح ملف .dmg واسحب التطبيق إلى Applications وافتحه مرة واحدة، ثم اختر Open Anyway من إعدادات النظام ثم Privacy & Security. يوصي دليل المطوّر بمقارنة كل ملف بمجاميع التحقق في صفحة الإصدارات. ولا تستطيع PromptQuorum الحكم على أمان البرامج غير الموقّعة.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        content: [
          '**تذكر صفحات UVR 6 التي قرأتها PromptQuorum بطاقات الرسوميات وأنظمة التشغيل المدعومة، لكنها لا تعطي رقمًا للذاكرة العشوائية أو لذاكرة الفيديو.**',
          'يقول المطوّر إنه إذا لم تتسع الأغنية على بطاقة الرسوميات، يوفّر UVR 6 مساحة أو ينقل العمل إلى المعالج، وهو أبطأ. وبحسب ملاحظات الإصدار، فإن إصدار AMD Radeon أبطأ من إصدار NVIDIA في العمل الذي يتم على المعالج فقط.',
        ],
        columns: ['البند', 'القيمة المذكورة'],
        rows: [
          { 'البند': 'نظام التشغيل', 'القيمة المذكورة': 'Windows 10 أو 11 (64 بت)؛ macOS 12+ (Intel)، 13.4+ (M1)' },
          { 'البند': 'بطاقة NVIDIA', 'القيمة المذكورة': 'من GTX 900 إلى RTX 50؛ ولـ RTX 50 مثبّت خاص' },
          { 'البند': 'بطاقة AMD / Intel', 'القيمة المذكورة': 'RX 7000/9000: إصدار AMD؛ Radeon الأقدم وArc: DirectML' },
          { 'البند': 'Apple Silicon', 'القيمة المذكورة': 'استخدام GPU يتطلب macOS 14؛ و13.4 يعمل بدونه' },
          { 'البند': 'المعالج فقط', 'القيمة المذكورة': 'ممكن؛ المثبّت القياسي يعود إلى المعالج' },
          { 'البند': 'الذاكرة والقرص', 'القيمة المذكورة': 'الذاكرة غير مذكورة؛ المثبّتات 0.35 إلى 3.1 GB مع النماذج' },
          { 'البند': 'النماذج', 'القيمة المذكورة': 'Download Center؛ بعضها يحتاج حساب Hugging Face مجانيًا' },
        ],
        note: 'ذكر ملف README الخاص بـ UVR 5 بطاقة GTX 1060 بسعة 6 GB حدًّا أدنى ونصح بذاكرة فيديو 8 GB؛ أما صفحات UVR 6 التي قُرئت فلا تذكر مثل هذا الرقم. ويقول المطوّر إن نماذج DeFormer تحتاج إلى بطاقة رسوميات، وإنها بطيئة جدًا على المعالج وحده وقد تستخدم 8 GB من الذاكرة أو أكثر.',
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**يقدّم UVR 6 ثلاثة مسارات عمل: Separation وEnsemble وAudio Tools.** البنود التالية أقوال المطوّر من README ودليل الميزات وملاحظات الإصدار.',
        ],
        items: [
          'يشغّل Separation نموذجًا واحدًا على أغنية أو دفعة أو مجلد؛ ومن النماذج MDX-Net وVR وMDX23C وDemucs وBS-Roformer وMel-Band Roformer وSCNet وBandit.',
          'يسرد Download Center نماذج المجتمع في جدول يمكن ترتيبه والبحث فيه؛ وبعض النماذج يحتاج حساب Hugging Face مجانيًا.',
          'تشغّل نافذة Finished Results المسارات قبل الحفظ، مع كتم وانفراد وتوزيع صوتي؛ ويكرّر وضع Practice مقطعًا ويغيّر المقام.',
          'يمزج وضع Ensemble عدة نماذج على أغنية واحدة، وتتيح أوزان النماذج من 1 إلى 10 أن يُحتسب نموذج أكثر من غيره في خوارزمية Average.',
          'تشمل أدوات Audio Tools الأربع عشرة Time Stretch وMatchering وApollo Restore وAudio to MIDI؛ ونموذج Audio to MIDI يجلبه المستخدم بنفسه.',
          'يشغّل UVR_CLI.exe عمليتَي Separation وEnsemble من سكربت على Windows، بالنماذج والإعدادات نفسها في التطبيق.',
          'للتطبيق سبع لغات، منها اليابانية والكورية والصينية المبسطة والبرتغالية البرازيلية؛ ويمكن لنظام Windows تثبيت التحديثات من داخل UVR.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**يقول ملف README إن UVR 6 يعمل على جهازك ولا يستخدم حسابًا ولا تتبعًا ولا تحليلات ولا إعلانات، ويسرد ما يجلبه التطبيق عبر الإنترنت.**',
          'بحسب README، لا تُرسل الملفات الصوتية ولا أسماء الملفات ولا الإعدادات ولا بيانات العتاد. عند البدء يتحقق UVR من الاتصال بـ github.com ويحمّل نشرة وفحص تحديث وجداول نماذج. ومرة في اليوم ينزّل ملفًا صغيرًا من GitHub ليحسب GitHub عدد النسخ التي فُتحت؛ ويوقف خيار Count this copy ذلك، ويوقف تشغيل UVR بالخيار --offline كل الطلبات عند البدء. تأتي النماذج من GitHub وHugging Face وGoogle Drive وZenodo وخادم ملفات Meta، وينبّه README إلى أن هذه المواقع قد ترى عنوان IP الخاص بك. لم تلتقط PromptQuorum حركة الشبكة، فهذه أقوال المطوّر.',
          'يربط تذييل الموقع بعنوان تواصل فقط؛ ولم تجد PromptQuorum هناك سياسة خصوصية أو شروطًا أو بيانًا قانونيًا في 23 ديسمبر 2026.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        content: [
          '**يناسب Ultimate Vocal Remover من يريد فصل المسارات مجانًا على جهازه ويستطيع التعامل مع بعض الإعداد.**',
        ],
        items: [
          'الموسيقيون والمنتجون الذين يريدون مسارات تدريب بلا صوت غنائي أو مسارات للاستخدام الخاص.',
          'الـ DJ والهواة الذين لديهم بطاقة رسوميات من NVIDIA أو AMD ولا يمانعون تجربة عدة نماذج.',
          'مستخدمو Windows وMac الذين يفضّلون تطبيقًا يُنزَّل على خدمة ويب مستضافة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        content: [
          '**يكون Ultimate Vocal Remover أقل ملاءمة في بعض الحالات، وما زالت عدة تفاصيل غير مؤكدة.**',
        ],
        items: [
          'غير مناسب: مستخدمو Linux الذين يريدون UVR 6 الآن. يقول المطوّر إن Linux يأتي بعد نسخة Mac، دون تحديد موعد.',
          'غير مناسب: من يحتاج إلى مثبّتات موقّعة. يقول المطوّر إن مثبّتات Windows وMac غير موقّعة بعد.',
          'غير مؤكد: جودة الفصل وسرعته. لم تُجرِ PromptQuorum أي اختبار. اختبار MusicRadar لـ 11 أداة فصل مسارات، المنشور في 7 يناير 2026 قبل UVR 6، وضع UVR في المركز الخامس من أفضل خمس أدوات (13/20)؛ ووصف فصل الصوت الغنائي بـ MDX-Net بأنه "exceptional and entirely lossless" ووصف وضع Demucs بأنه "decent for a free tool but not a threat to paid-for tools".',
          'غير مؤكد: احتياجات UVR 6 من الذاكرة العشوائية وذاكرة الفيديو والقرص بعد أحجام المثبّتات.',
          'غير مؤكد: سلوك الشبكة. قائمة الطلبات عبر الإنترنت في README هي أقوال المطوّر؛ ولم تلتقط PromptQuorum حركة الشبكة.',
          'غير مؤكد: موقع المطوّر أو كيانه القانوني. يُذكر المطوّرون بأسماء GitHub ولا تذكر أي صفحة قُرئت شركة، لذلك لا يعرض الدليل علمًا للمقر.',
          'غير مؤكد: ترخيص كل نموذج. يقول المطوّر إن لكل نموذج ترخيصه الذي يظهر في Download Center، ولم تفتحه PromptQuorum؛ وتصف ملاحظات الإصدار DeFormer وDrumSep 5 stem بأنهما للاستخدام غير التجاري.',
          'غير مؤكد: الدعم التجريبي لبطاقات Radeon RX 5000 وRX 6000، وإصدارا RTX 50 وIntel Arc. تقول ملاحظات الإصدار إن المطوّر لم يجرّبها عند الإطلاق على بطاقات RTX 50 أو Radeon أقدم أو Arc حقيقية.',
          'غير مؤكد: موعد وصول دعم Linux إلى UVR 6.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover مقابل البدائل',
        itemHeadings: true,
        content: [
          '**UVR تطبيق مكتبي محلي، بينما تعمل عدة بدائل في المتصفح أو كخدمات مستضافة. لم تقارنها PromptQuorum عمليًا.** الملاحظات أدناه من صفحة AlternativeTo وملف README الخاص بـ UVR، وقد قُرئا في 23 ديسمبر 2026.',
        ],
        columns: ['الأداة', 'المذكور في المصادر'],
        rows: [
          { 'الأداة': 'Ultimate Vocal Remover', 'المذكور في المصادر': 'مجاني؛ شيفرة MIT؛ Windows وMac في UVR 6، وLinux في UVR 5' },
          { 'الأداة': 'Demucs', 'المذكور في المصادر': 'عائلة نماذج تعمل داخل UVR؛ يذكر README مؤلفيها' },
          { 'الأداة': 'Spleeter', 'المذكور في المصادر': 'أداة مفتوحة المصدر (MIT) بـ Python وTensorFlow (AlternativeTo)' },
          { 'الأداة': 'moseca', 'المذكور في المصادر': 'تطبيق ويب مجاني مفتوح المصدر (MIT) يمكن استضافته ذاتيًا (AlternativeTo)' },
          { 'الأداة': 'LALAL.AI', 'المذكور في المصادر': 'خدمة فصل مملوكة بنموذج freemium (AlternativeTo)' },
          { 'الأداة': 'Fadr', 'المذكور في المصادر': 'أداة مسارات مملوكة عبر الإنترنت بنموذج freemium (AlternativeTo)' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Ultimate Vocal Remover مجاني؟',
            a: 'يصف README التطبيق بأنه مجاني ومفتوح المصدر، ويربط الموقع وREADME بصفحة تبرعات لمن يريد دعم المشروع. ولا تصف المصادر أي مستوى مدفوع. ويقول README إن المواقع الأخرى التي تستخدم اسم UVR أو تتقاضى مالًا عليه ليست للمطوّر، ويذكر استثناءً مستقلًا واحدًا هو UVR Online.',
          },
          {
            q: 'هل صدر UVR 6 وما النسخة الحالية؟',
            a: 'نعم. تعرض صفحة الإصدارات على GitHub النسخة UVR 6.0.0 لنظام Windows في 11 ديسمبر 2026 والنسخة 6.0.3 في 18 ديسمبر 2026 التي أضافت إصدارات Mac. ولا يزال UVR 5.6 الصادر في سبتمبر 2023 متاحًا.',
          },
          {
            q: 'أي مثبّت أختار على Windows؟',
            a: 'بحسب دليل المطوّر: المثبّت القياسي لبطاقات NVIDIA من GTX 900 إلى RTX 40 أو عند عدم وجود بطاقة مدعومة، ومثبّت خاص لـ RTX 50، وإصدار AMD لبطاقات Radeon RX 7000 و9000، وDirectML لبطاقات Radeon الأقدم وIntel Arc. وإذا أخطأت في الاختيار يذكر Setup المثبّت الصحيح قبل التثبيت.',
          },
          {
            q: 'هل يعمل Ultimate Vocal Remover على Linux؟',
            a: 'ليس UVR 6 بعد. يقول README إن Linux يأتي بعد نسخة Mac دون موعد. ويذكر UVR 5.6 إعدادًا يدويًا داخل بيئة Python. ولم تجد PromptQuorum في 23 ديسمبر 2026 أي تنزيل لـ UVR 6 على Linux.',
          },
          {
            q: 'هل تنزيل Ultimate Vocal Remover آمن؟',
            a: 'لا تستطيع PromptQuorum الحكم على الأمان. يذكر المطوّر ثلاثة مواقع رسمية وصفحة الإصدارات على GitHub، وينشر مجاميع تحقق SHA-256 لكل ملف، ويحذّر من أن المواقع الأخرى التي تحمل الاسم ليست للمطوّر. وقد يحذّر Windows وmacOS عند أول تشغيل لأن المثبّتات غير موقّعة.',
          },
          {
            q: 'هل أحتاج إلى بطاقة رسوميات؟',
            a: 'لا، بحسب المطوّر: يعمل المثبّت القياسي على المعالج إذا لم يجد بطاقة مدعومة، لكن بشكل أبطأ. وبعض النماذج مثل DeFormer بطيئة جدًا على المعالج وحده. لم تقِس PromptQuorum السرعات.',
          },
          {
            q: 'هل يكفي ترخيص MIT لاستخدام المخرجات تجاريًا؟',
            a: 'ليس وحده. يقول README إن ترخيص MIT يغطي شيفرة UVR فقط، وإن لكل نموذج ومكتبة ترخيصه الخاص. أما حقوق الأغاني التي تفصلها فمسألة أخرى لا يتناولها README.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          '**يستحق Ultimate Vocal Remover 6 التجربة إذا أردت فصل مسارات محلي ومجاني على Windows أو Mac وتقبلت مثبّتات غير موقّعة وواجهة تقنية.**',
          'على الورق يغطي الكثير: عائلات نماذج كلاسيكية وأحدث، وتجميعات، ومركز تنزيل للنماذج، ومشغّل للنتائج، وأداة سطر أوامر، وأربعة مثبّتات مطابقة لبطاقات الرسوميات. وتعرض صفحة الإصدارات على GitHub أربعة إصدارات في الأسبوع الأول، ويفصّل README ما يجلبه التطبيق عبر الإنترنت.',
          'المقايضات واضحة. صدر UVR 6 في 11 ديسمبر 2026، ويضطر مستخدمو Linux إلى البقاء على UVR 5، ولا تُذكر صفحة سياسة خصوصية ولا شركة، ولا تُذكر احتياجات العتاد خارج قائمة بطاقات الرسوميات. لم تختبر PromptQuorum جودة الفصل. جرّبه على بضع أغانٍ تملك حقوق استخدامها، واقرأ ملاحظات الإصدار قبل التحديث.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Ultimate Vocal Remover](https://ultimatevocalremover.com) — وصف UVR 6 وحالة المنصات وملاحظة المطوّر وروابط التبرع والتواصل، قُرئ في 23 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/Anjok07/ultimatevocalremovergui) — المستودع وآخر إصدار في 18 ديسمبر 2026، قُرئ في 23 ديسمبر 2026.',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — التنزيلات وقائمة الخصوصية وملاحظة الترخيص والعلامة والشكر، قُرئ في 23 ديسمبر 2026.',
          '[الإصدار v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — المثبّتات وأحجام الملفات ومجاميع التحقق وخطوات الفتح على Mac والميزات الجديدة والإصلاحات، قُرئ في 23 ديسمبر 2026.',
          '[الإصدار v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — أول إصدار من UVR 6 في 11 ديسمبر 2026 وحدوده المعروفة، قُرئ في 23 ديسمبر 2026.',
          '[دليل التثبيت](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — اختيار المثبّت وخطوات Mac وتثبيت UVR 5 جنبًا إلى جنب، قُرئ في 23 ديسمبر 2026.',
          '[تحديث المطوّر عن التطوير (issue 2399)](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — خطة الإصدار قبل الإطلاق وترتيب المنصات، قُرئ في 23 ديسمبر 2026.',
          '[اختبار MusicRadar لـ 11 أداة فصل مسارات](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — ترتيب طرف ثالث بتاريخ 7 يناير 2026، قُرئ في 23 ديسمبر 2026.',
          '[صفحة AlternativeTo](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — أدوات بديلة مع ملاحظات الترخيص والمنصات، قُرئ في 23 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مقارنة أدوات الصوت والكلام المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — تحويل النص إلى كلام والكلام إلى نص ووكلاء الصوت جنبًا إلى جنب.',
          '[مراجعة Aiko](/ar/power-local-llm/aiko-review) — تطبيق صوتي يعمل على الجهاز لأجهزة Mac وiPhone.',
          '[مراجعة Whisper.cpp](/ar/power-local-llm/whisper-cpp-review) — المحرك المفتوح وراء كثير من أدوات الكلام المحلية.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-18',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/ultimate-vocal-remover-review-hero-ko.webp',
    title:
      'Ultimate Vocal Remover 6 리뷰: 무료 로컬 스템 분리',
    seoTitle:
      'Ultimate Vocal Remover 6 리뷰: 무료 스템 분리',
    intro:
      'Ultimate Vocal Remover(UVR)는 사용자의 컴퓨터에서 실행되는 신경망 모델로 노래를 보컬, 악기, 기타 스템으로 나누는 무료 데스크톱 앱입니다. 이 리뷰는 개발자가 2026년 12월 11일에 공개한 UVR 6를 다루며, 개발자의 웹사이트, GitHub 저장소와 README, 설치 가이드, 6.0.3 버전까지의 릴리스 노트를 바탕으로 합니다. PromptQuorum은 이 앱을 테스트하지 않았습니다.',
    metaDescription:
      'Ultimate Vocal Remover 6(UVR6)는 노래의 보컬과 스템을 PC에서 무료로 분리합니다. Windows·Mac 설치 파일, GPU 선택, 라이선스, 개인정보, 미확인 사항.',
    twitterDescription:
      'Ultimate Vocal Remover 6는 코드가 MIT 라이선스인 무료 데스크톱 앱으로 보컬과 스템을 로컬에서 분리합니다. 설치 파일, GPU, 개인정보, 미확인 사항.',
    audience:
      '자신의 컴퓨터에서 노래의 보컬과 악기를 분리하고 싶은 뮤지션, 프로듀서, DJ, 애호가',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Ultimate Vocal Remover',
    targetKeywords: [
      'Ultimate Vocal Remover 6',
      'UVR6',
      'Ultimate Vocal Remover 리뷰',
      'Ultimate Vocal Remover 다운로드',
      'UVR5',
      'UVR Linux',
      '스템 분리 소프트웨어',
    ],
    current_models_mentioned: [],
    leadAnswerBlock:
      '**Ultimate Vocal Remover 6는 코드가 MIT 라이선스인 무료 데스크톱 앱으로, 보컬, 악기, 스템을 사용자의 컴퓨터에서 분리합니다.** 개발자는 2026년 12월 11일에 UVR 6를, 12월 18일에 6.0.3 버전을 공개했으며, Windows와 Mac용 빌드가 있고 Linux는 아직 준비 중입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Ultimate Vocal Remover란 무엇이며 누구에게 적합합니까?',
        answer:
          'Ultimate Vocal Remover는 MDX-Net, VR, Demucs, Roformer 등의 모델로 노래에서 보컬을 제거하고 오디오를 스템으로 나누는 데스크톱 앱입니다. 자신의 컴퓨터에서 실행되는 무료 분리 도구를 원하고, 모델과 설정을 직접 고르는 데 부담이 없는 분께 적합합니다.',
        bullets: [
          '플랫폼: Windows 10과 11, macOS 12+(Intel), 13.4+(Apple Silicon). UVR 6의 Linux 버전은 아직 없습니다.',
          '가격: 무료이며 개발자는 후원을 받습니다.',
          '라이선스: UVR 코드는 MIT이며, 각 모델에는 별도 라이선스가 있습니다.',
          'GPU: NVIDIA, RTX 50, AMD Radeon, DirectML별로 설치 파일이 따로 있으며 CPU만으로도 실행할 수 있습니다.',
          '개발자: 주요 코드는 Anjok07(GitHub 계정 이름)이 작성하며 회사명은 나와 있지 않습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '개요', anchor: 'overview' },
      { label: '설치 방법', anchor: 'get-it' },
      { label: '요구 사항', anchor: 'requirements' },
      { label: '기능', anchor: 'features' },
      { label: '개인정보 보호와 데이터 흐름', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '대안', anchor: 'alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ultimate Vocal Remover는 사용자의 컴퓨터에서 실행되는 신경망 모델로 노래를 보컬, 악기, 기타 스템으로 나누는 무료 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '직접 설치하는 가라오케·리믹스 도구라고 생각하면 됩니다. 오디오 파일을 불러와 모델을 고르면 앱이 각 파트별 오디오 파일을 만들어 줍니다. README에 따르면 모든 처리는 사용자의 컴퓨터에서 이루어집니다.',
          },
        ],
        items: [
          '전면 재작성된 UVR 6는 2026년 12월 11일에 Windows용으로 공개되었고, 12월 18일의 6.0.3 버전에서 Apple Silicon과 Intel용 macOS 빌드가 추가되었습니다.',
          'Windows에는 그래픽 카드별로 설치 파일이 네 가지(NVIDIA, RTX 50, AMD Radeon, DirectML) 있으며, 기본 설치 파일은 CPU에서도 실행됩니다.',
          'UVR 6에는 아직 Linux 버전이 없습니다. 개발자는 Linux 사용자에게 수동 설정이 필요한 UVR 5.6(2023년 9월)을 안내합니다.',
          'Windows와 Mac 설치 파일은 서명되지 않아 두 운영체제 모두 첫 실행 때 경고를 표시할 수 있습니다. 개발자는 체크섬과 공식 웹사이트 세 곳을 제시합니다.',
          'PromptQuorum은 이 앱을 테스트하지 않았으므로 여기의 내용은 분리 품질이나 속도를 다루지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '노래와 녹음물은 대개 저작권으로 보호됩니다. 녹음물을 분리하는 것이 허용되는지는 개인적인 사용이라 하더라도 국가와 권리자의 조건에 따라 달라지며, 결과물을 공개, 샘플링, 판매하려면 일반적으로 허락이 필요합니다. 공유하기 전에 권리를 확인하십시오. 이는 일반적인 정보이며 법률 자문이 아닙니다.',
          },
        ],
      },
      overview: {
        id: 'overview',
        title: '개요',
        content: [
          '**Ultimate Vocal Remover는 오디오 파일에서 보컬을 제거하고 악기를 스템으로 분리하는 무료 그래픽 앱입니다.**',
          'README는 Anjok07을 핵심 개발자로 올리고, UVR 5를 공동 개발하며 많은 모델을 학습시킨 aufr33에게 감사를 전합니다. 둘 다 GitHub 계정 이름이며 회사명은 나와 있지 않습니다. 개발자의 웹사이트에 따르면 UVR의 메인 코드는 한 사람이 작업하고 있습니다.',
          '개발자에 따르면 UVR 6는 UVR 5를 완전히 새로 작성한 것입니다. GitHub 릴리스 페이지에는 2026년 12월 11일의 Windows용 6.0.0, 12월 12일의 6.0.1과 12월 14일의 6.0.2 패치, 12월 18일의 6.0.3이 올라와 있습니다. 6.0.3에서 Mac 앱, 인터페이스 언어 네 가지, Windows의 앱 내 업데이트가 추가되었습니다. 2023년 9월 26일의 UVR 5.6도 계속 받을 수 있으며, 개발자는 둘을 나란히 설치할 수 있다고 밝힙니다.',
          'UVR 6는 MDX-Net, VR, Demucs 모델 계열을 이어 가면서 BS-Roformer, Mel-Band Roformer, SCNet, Bandit, Apollo, SpatialFormer, DeFormer 같은 새 모델을 더했고, 앙상블 모드, 모델 Download Center, 14개의 오디오 도구도 갖추었습니다. Windows용 명령줄 버전도 함께 제공됩니다.',
          '여기의 모든 설명은 개발자의 진술입니다. PromptQuorum은 앱을 실행하지 않았고 출력물을 다른 도구와 비교하지도 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**Windows에서는 그래픽 카드에 맞춰 설치 파일 네 가지 중 하나를, Mac에서는 칩에 맞춰 .dmg 파일 두 가지 중 하나를 고릅니다. UVR 6는 아직 Linux를 지원하지 않습니다.**',
          '개발자는 공식 웹사이트로 [uvr6.ai](https://uvr6.ai), [ultimatevocalremover.com](https://ultimatevocalremover.com), [ultimatevocalremover.ai](https://ultimatevocalremover.ai) 세 곳을 밝히며, UVR 이름을 쓰는 다른 사이트는 공식이 아니라고 말합니다. 각 릴리스에는 SHA-256 체크섬이 적혀 있습니다. 여러 파일로 나뉜 설치 파일은 .exe를 실행하기 전에 같은 폴더에 저장해야 합니다. 개발자에 따르면 모든 설치 파일에 UVR-MDX-NET Inst HQ 5 모델 하나가 포함되며, 나머지 모델은 앱 안에서 내려받습니다.',
        ],
        columns: ['플랫폼', '받는 방법'],
        rows: [
          { '플랫폼': '[Windows: NVIDIA GTX 900~RTX 40, 또는 CPU 전용](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '받는 방법': 'UVR_v6.0.3_setup.exe, 약 1.8 GB' },
          { '플랫폼': '[Windows: NVIDIA RTX 50](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '받는 방법': 'RTX50_setup.exe와 .bin 파일 1개, 약 1.9 GB' },
          { '플랫폼': '[Windows: AMD Radeon RX 7000·9000](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '받는 방법': 'AMD_setup.exe와 .bin 파일 2개, 약 3.1 GB' },
          { '플랫폼': '[Windows: 구형 Radeon, Intel Arc](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '받는 방법': 'DirectML_setup.exe, 약 350 MB' },
          { '플랫폼': '[macOS: Apple Silicon 또는 Intel](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3)', '받는 방법': '칩별 .dmg, 서명 없음. Open Anyway 필요' },
          { '플랫폼': '[Linux](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v5.6)', '받는 방법': 'UVR 5.6을 Python으로 수동 설정, UVR 6는 추후' },
          { '플랫폼': '[소스 코드](https://github.com/Anjok07/ultimatevocalremovergui)', '받는 방법': 'GitHub 저장소(코드는 MIT 라이선스)' },
        ],
        note: 'Mac에서는 개발자의 가이드에 따라 .dmg를 열어 앱을 응용 프로그램 폴더로 끌어다 놓고 한 번 실행한 뒤, 시스템 설정의 개인정보 보호 및 보안에서 Open Anyway를 선택합니다. 개발자의 가이드는 각 파일을 릴리스 페이지의 체크섬과 대조하라고 안내합니다. PromptQuorum은 서명되지 않은 소프트웨어가 안전한지 판단할 수 없습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        content: [
          '**PromptQuorum이 읽은 UVR 6 페이지에는 지원하는 그래픽 카드와 운영체제는 나와 있지만 시스템 메모리나 비디오 메모리 수치는 없습니다.**',
          '개발자에 따르면 노래가 그래픽 카드에 들어가지 않으면 UVR 6는 공간을 확보하거나 작업을 프로세서로 넘기며, 이 경우 더 느려집니다. 릴리스 노트에 따르면 프로세서만으로 하는 작업에서는 AMD Radeon 빌드가 NVIDIA 빌드보다 느립니다.',
        ],
        columns: ['항목', '제시된 수치'],
        rows: [
          { '항목': '운영체제', '제시된 수치': 'Windows 10·11(64비트), macOS 12+(Intel), 13.4+(M1)' },
          { '항목': 'NVIDIA GPU', '제시된 수치': 'GTX 900~RTX 50 시리즈. RTX 50은 전용 설치 파일' },
          { '항목': 'AMD·Intel GPU', '제시된 수치': 'RX 7000/9000은 AMD판, 구형 Radeon·Arc는 DirectML' },
          { '항목': 'Apple Silicon', '제시된 수치': 'GPU 사용은 macOS 14 필요, 13.4는 GPU 없이 실행' },
          { '항목': 'CPU 전용', '제시된 수치': '가능. 기본 설치 파일은 CPU로 전환됨' },
          { '항목': '메모리·디스크', '제시된 수치': 'RAM 미기재. 설치 파일 0.35~3.1 GB와 모델' },
          { '항목': '모델', '제시된 수치': 'Download Center. 일부는 무료 Hugging Face 로그인 필요' },
        ],
        note: 'UVR 5의 README는 최소 사양으로 6 GB의 GTX 1060을, 권장으로 8 GB VRAM을 제시했지만, 읽은 UVR 6 페이지에는 그런 수치가 없습니다. 개발자에 따르면 DeFormer 모델에는 그래픽 카드가 필요하며, CPU만으로는 매우 느리고 8 GB 이상의 메모리를 쓸 수 있습니다.',
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**UVR 6는 Separation, Ensemble, Audio Tools 세 가지 작업 흐름을 제공합니다.** 아래는 README, 기능 가이드, 릴리스 노트에 나온 개발자의 진술입니다.',
        ],
        items: [
          'Separation은 한 곡, 여러 곡, 폴더에 모델 하나를 실행합니다. 모델에는 MDX-Net, VR, MDX23C, Demucs, BS-Roformer, Mel-Band Roformer, SCNet, Bandit 등이 있습니다.',
          'Download Center는 커뮤니티 모델을 정렬과 검색이 되는 하나의 표로 보여 줍니다. 일부 모델은 무료 Hugging Face 로그인이 필요합니다.',
          'Finished Results 창에서는 저장하기 전에 음소거, 솔로, 팬을 써서 스템을 재생할 수 있고, Practice 모드는 한 구간을 반복하고 키를 바꿉니다.',
          'Ensemble 모드는 한 곡에 여러 모델을 섞으며, 1~10의 모델 가중치로 Average 알고리즘에서 특정 모델의 비중을 높일 수 있습니다.',
          '14개의 Audio Tools에는 Time Stretch, Matchering, Apollo Restore, Audio to MIDI 등이 있습니다. Audio to MIDI 모델은 사용자가 직접 준비합니다.',
          'UVR_CLI.exe는 Windows에서 스크립트로 Separation과 Ensemble을 실행하며, 앱과 같은 모델과 설정을 씁니다.',
          '앱은 한국어를 포함한 7개 언어(도움말 포함)를 지원하며, 한국어 번역은 KB-FW가 맡았다고 README의 크레딧에 적혀 있습니다. Windows에서는 UVR 안에서 업데이트를 설치할 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 데이터 흐름',
        content: [
          '**README에 따르면 UVR 6는 사용자의 컴퓨터에서 실행되며 계정, 추적, 분석, 광고를 쓰지 않고, 앱이 온라인에서 가져오는 것을 목록으로 밝힙니다.**',
          'README에 따르면 오디오, 파일 이름, 설정, 하드웨어 정보는 전송되지 않습니다. 시작할 때 UVR는 github.com 연결을 확인하고 공지, 업데이트 확인, 모델 표를 불러옵니다. 하루에 한 번 GitHub에서 작은 파일 하나를 내려받아 GitHub가 열린 사본 수를 세게 하며, Count this copy 옵션으로 끌 수 있고, --offline으로 시작하면 시작 시 요청이 모두 멈춥니다. 모델은 GitHub, Hugging Face, Google Drive, Zenodo, Meta의 파일 서버에서 오며, 이 사이트들은 사용자의 IP 주소를 볼 수 있다고 README는 밝힙니다. PromptQuorum은 네트워크 트래픽을 캡처하지 않았으므로 이는 개발자의 진술입니다.',
          '웹사이트 하단에는 연락처만 링크되어 있으며, PromptQuorum은 2026년 12월 23일에 개인정보 처리방침, 이용 약관, 사업자 정보를 찾지 못했습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        content: [
          '**Ultimate Vocal Remover는 자신의 컴퓨터에서 무료로 스템을 분리하고 싶고 약간의 설정을 감당할 수 있는 분께 적합합니다.**',
        ],
        items: [
          '개인 용도로 보컬 없는 연습 트랙이나 스템이 필요한 뮤지션과 프로듀서.',
          'NVIDIA나 AMD 그래픽 카드가 있고 여러 모델을 기꺼이 시험해 보는 DJ와 애호가.',
          '호스팅되는 웹 서비스보다 내려받는 앱을 선호하는 Windows와 Mac 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        content: [
          '**Ultimate Vocal Remover는 맞지 않는 경우도 있으며, 확인하지 못한 세부 사항이 여럿 있습니다.**',
        ],
        items: [
          '적합하지 않음: 지금 바로 Linux에서 UVR 6를 쓰고 싶은 분. 개발자는 Linux가 Mac 버전 다음이라고 하면서 날짜는 밝히지 않았습니다.',
          '적합하지 않음: 서명된 설치 파일이 필요한 분. 개발자는 Windows와 Mac 설치 파일이 아직 서명되지 않았다고 밝힙니다.',
          '미확인: 분리 품질과 속도. PromptQuorum은 테스트를 하지 않았습니다. UVR 6 이전인 2026년 1월 7일에 MusicRadar가 게시한 11개 스템 분리 도구 테스트는 UVR을 상위 5개 중 5위(13/20)로 두었고, MDX-Net 보컬 분리를 "exceptional and entirely lossless", Demucs 모드를 "decent for a free tool but not a threat to paid-for tools"이라고 평했습니다.',
          '미확인: 설치 파일 크기 외에 UVR 6에 필요한 시스템 메모리, 비디오 메모리, 디스크 용량.',
          '미확인: 네트워크 동작. README의 온라인 요청 목록은 개발자의 진술이며, PromptQuorum은 트래픽을 캡처하지 않았습니다.',
          '미확인: 개발자의 소재지나 법인. 개발자는 GitHub 계정 이름으로만 표시되고 읽은 어느 페이지에도 회사명이 없어서 디렉터리에는 본사 국기를 표시하지 않습니다.',
          '미확인: 각 모델의 라이선스. 개발자에 따르면 각 모델은 자체 라이선스를 가지며 Download Center에 표시되는데, PromptQuorum은 이를 열어 보지 않았습니다. 릴리스 노트는 DeFormer와 DrumSep 5 stem을 비상업용이라고 설명합니다.',
          '미확인: Radeon RX 5000·RX 6000의 실험적 지원과 RTX 50, Intel Arc 빌드. 릴리스 노트에 따르면 출시 당시 개발자는 실제 RTX 50, 구형 Radeon, Arc 카드에서 아직 시험하지 못했습니다.',
          '미확인: UVR 6의 Linux 지원이 언제 나오는지.',
        ],
      },
      vsAlternatives: {
        id: 'alternatives',
        title: 'Ultimate Vocal Remover와 대안 비교',
        itemHeadings: true,
        content: [
          '**UVR은 로컬 데스크톱 앱이지만, 여러 대안은 브라우저나 호스팅 서비스로 동작합니다. PromptQuorum은 이들을 직접 비교하지 않았습니다.** 아래 메모는 2026년 12월 23일에 읽은 AlternativeTo 목록과 UVR README에서 가져왔습니다.',
        ],
        columns: ['도구', '출처에 기재된 내용'],
        rows: [
          { '도구': 'Ultimate Vocal Remover', '출처에 기재된 내용': '무료, 코드는 MIT. UVR 6은 Windows·Mac, UVR 5는 Linux' },
          { '도구': 'Demucs', '출처에 기재된 내용': 'UVR 안에서 실행되는 모델 계열. README가 제작자를 밝힘' },
          { '도구': 'Spleeter', '출처에 기재된 내용': 'Python·TensorFlow 기반 오픈 소스(MIT) 도구(AlternativeTo)' },
          { '도구': 'moseca', '출처에 기재된 내용': '무료 오픈 소스(MIT) 웹 앱, 자체 호스팅 가능(AlternativeTo)' },
          { '도구': 'LALAL.AI', '출처에 기재된 내용': '독점 프리미엄 분리 서비스(AlternativeTo)' },
          { '도구': 'Fadr', '출처에 기재된 내용': '독점 프리미엄 온라인 스템 도구(AlternativeTo)' },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ultimate Vocal Remover는 무료입니까?',
            a: 'README는 앱을 무료 오픈 소스라고 설명하며, 웹사이트와 README에 프로젝트를 후원하려는 분을 위한 후원 페이지 링크가 있습니다. 자료에는 유료 요금제가 나와 있지 않습니다. README는 UVR 이름을 쓰거나 그 이름으로 요금을 받는 다른 사이트는 개발자의 것이 아니라고 하며, 독립적인 예외로 UVR Online을 듭니다.',
          },
          {
            q: 'UVR 6는 출시되었고 현재 버전은 무엇입니까?',
            a: '예. GitHub 릴리스 페이지에는 2026년 12월 11일의 Windows용 UVR 6.0.0과 Mac 빌드를 추가한 2026년 12월 18일의 6.0.3 버전이 올라와 있습니다. 2023년 9월의 UVR 5.6도 계속 받을 수 있습니다.',
          },
          {
            q: 'Windows에서는 어떤 설치 파일을 골라야 합니까?',
            a: '개발자의 가이드에 따르면 NVIDIA GTX 900~RTX 40이나 지원 카드가 없는 경우에는 기본 설치 파일, RTX 50은 전용 파일, Radeon RX 7000·9000은 AMD 빌드, 구형 Radeon과 Intel Arc는 DirectML입니다. 잘못 고르면 설치 전에 Setup이 맞는 파일을 알려 줍니다.',
          },
          {
            q: 'Ultimate Vocal Remover는 Linux에서 실행됩니까?',
            a: 'UVR 6는 아직 아닙니다. README는 Linux가 Mac 버전 다음이라고 하며 날짜는 없습니다. UVR 5.6에는 Python 환경에서의 수동 설정이 안내되어 있습니다. PromptQuorum은 2026년 12월 23일에 UVR 6의 Linux용 다운로드를 찾지 못했습니다.',
          },
          {
            q: 'Ultimate Vocal Remover를 내려받아도 안전합니까?',
            a: 'PromptQuorum은 안전성을 판단할 수 없습니다. 개발자는 공식 웹사이트 세 곳과 GitHub 릴리스 페이지를 밝히고, 각 파일의 SHA-256 체크섬을 공개하며, 같은 이름을 쓰는 다른 사이트는 개발자의 것이 아니라고 경고합니다. 설치 파일이 서명되지 않아 Windows와 macOS는 첫 실행 때 경고를 표시할 수 있습니다.',
          },
          {
            q: '그래픽 카드가 필요합니까?',
            a: '개발자에 따르면 필수는 아닙니다. 지원되는 카드가 없으면 기본 설치 파일이 프로세서에서 실행되지만 더 느립니다. DeFormer 같은 일부 모델은 CPU만으로는 매우 느립니다. PromptQuorum은 속도를 측정하지 않았습니다.',
          },
          {
            q: 'MIT 라이선스만으로 결과물을 상업적으로 써도 됩니까?',
            a: '그것만으로는 충분하지 않습니다. README는 MIT 라이선스가 UVR 코드에만 적용되고 각 모델과 라이브러리는 자체 라이선스를 유지한다고 밝힙니다. 분리하는 노래의 권리는 별개의 문제이며 README는 이를 다루지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '**Ultimate Vocal Remover 6는 Windows나 Mac에서 무료 로컬 스템 분리를 원하고 서명되지 않은 설치 파일과 기술적인 화면을 받아들일 수 있다면 써 볼 만합니다.**',
          '문서상으로는 폭이 넓습니다. 기존과 새 모델 계열, 앙상블, 모델 Download Center, 결과 플레이어, 명령줄 도구, 그래픽 카드에 맞춘 설치 파일 네 가지가 있습니다. GitHub 릴리스 페이지에는 첫 주에 릴리스가 네 번 올라왔고, README에는 앱이 온라인에서 가져오는 것이 자세히 적혀 있습니다.',
          '절충점도 분명합니다. UVR 6는 2026년 12월 11일에 공개되었고, Linux 사용자는 UVR 5에 머물러야 하며, 개인정보 처리방침 페이지도 회사명도 없고, 그래픽 카드 목록 밖의 하드웨어 요건은 제시되어 있지 않습니다. PromptQuorum은 분리 품질을 테스트하지 않았습니다. 사용 권리를 가진 몇 곡으로 시험해 보시고, 업데이트하기 전에 릴리스 노트를 읽으십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ultimate Vocal Remover 웹사이트](https://ultimatevocalremover.com) — UVR 6 설명, 플랫폼 상태, 개발자 메모, 후원과 연락처 링크. 2026년 12월 23일에 읽음.',
          '[GitHub 저장소](https://github.com/Anjok07/ultimatevocalremovergui) — 저장소와 2026년 12월 18일의 최신 릴리스. 2026년 12월 23일에 읽음.',
          '[README](https://github.com/Anjok07/ultimatevocalremovergui#readme) — 다운로드, 개인정보 목록, 라이선스·상표 안내, 크레딧. 2026년 12월 23일에 읽음.',
          '[릴리스 v6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) — 설치 파일, 파일 크기, 체크섬, Mac에서 여는 방법, 새 기능과 수정. 2026년 12월 23일에 읽음.',
          '[릴리스 v6.0.0](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.0) — 2026년 12월 11일의 첫 UVR 6 릴리스와 알려진 한계. 2026년 12월 23일에 읽음.',
          '[설치 가이드](https://github.com/Anjok07/ultimatevocalremovergui/blob/master/docs/INSTALLATION.md) — 설치 파일 고르는 법, Mac 단계, UVR 5와 나란히 설치. 2026년 12월 23일에 읽음.',
          '[개발자의 개발 현황 업데이트(issue 2399)](https://github.com/Anjok07/ultimatevocalremovergui/issues/2399) — 공개 전의 출시 계획과 플랫폼 순서. 2026년 12월 23일에 읽음.',
          '[MusicRadar의 11개 스템 분리 도구 테스트](https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw) — 2026년 1월 7일자 제3자 순위. 2026년 12월 23일에 읽음.',
          '[AlternativeTo 목록](https://alternativeto.net/software/ultimate-vocal-remover-gui/) — 대안 도구와 라이선스·플랫폼 메모. 2026년 12월 23일에 읽음.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 합성, 음성 인식, 음성 에이전트를 나란히 비교.',
          '[Aiko 리뷰](/ko/power-local-llm/aiko-review) — Mac과 iPhone용 기기 내 오디오 앱.',
          '[Whisper.cpp 리뷰](/ko/power-local-llm/whisper-cpp-review) — 많은 로컬 음성 도구의 바탕이 되는 오픈 엔진.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
