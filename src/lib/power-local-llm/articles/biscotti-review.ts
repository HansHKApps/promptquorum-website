// Biscotti Review: macOS meeting recorder, requirements, noncompete license and data flow (FeatureAppPost)
// Slug: biscotti-review
// Companion to: meetily-review, macwhisper-review, meeting-transcriber-review
// Sources (all read 2026-12-26, no hands-on testing): biscottiapp.com (robots.txt has comments only, no Disallow; home page and FAQ),
// GitHub scosman/Biscotti (README, LICENSE.md = PolyForm Perimeter 1.0.1, release v1.2.0 published 2026-12-14 with notes and asset, App/ConnectingMCP.md, open issues list).
// Free app, no price page; no privacy policy page found (statements are in FAQ and README). Maker named only as "Steve" (site) and Steve Cosman (license notice): no HQ country, no flag.
// Accuracy figures ("46% fewer word errors", "16x faster") are the maker's own and attributed. No currency figures. geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://biscottiapp.com',
    nugget: {
      angle: 'noncompete license',
      fact: 'The license is PolyForm Perimeter 1.0.1, which the site calls source available: any purpose is allowed except providing others a product that competes with Biscotti.',
      sourceUrl: 'https://github.com/scosman/Biscotti/blob/main/LICENSE.md',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscotti Review: A Free Mac Recorder With a Noncompete License',
    seoTitle: 'Biscotti Review: Free Mac Recorder, Noncompete License',
    intro: 'Biscotti is a free meeting recorder for Apple Silicon Macs that, per its maker, transcribes and summarizes calls with local AI and no account. This review reflects its website, GitHub README, license and release notes read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Biscotti is a free Mac meeting recorder with local transcripts. It needs Apple Silicon and macOS 15, and its license has a noncompete clause.',
    twitterDescription: 'Biscotti is a free Mac meeting recorder with local transcripts. It needs Apple Silicon and macOS 15, and its license has a noncompete clause.',
    audience: 'People who want to know whether Biscotti really runs on the Mac, what it needs, what its source-available license restricts, and what the maker leaves unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti review',
    targetKeywords: [
      'biscotti review',
      'biscotti app',
      'biscotti meeting recorder',
      'biscottiapp.com',
      'biscotti mac transcription',
      'biscotti polyform perimeter license',
      'biscotti local ai meeting notes',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti (version 1.2.0, released 14 December 2026) is a free meeting recorder for Macs with Apple Silicon and macOS 15 or later; per its maker, recording, transcription and summaries all run on the Mac.** Its PolyForm Perimeter license is source-available rather than open source and bars providing a competing product.',
    quickAnswerTop: {
      en: {
        question: 'Does Biscotti run its AI on the Mac?',
        answer: 'According to its maker, yes: transcription uses on-device engines (Cohere Transcribe, Parakeet, Apple Speech or Whisper), and summaries use Google Gemma 4 models on llama.cpp, with audio and transcripts never uploaded. Models must be downloaded first, so offline use works only afterward.',
        bullets: [
          'It needs an Apple Silicon Mac, macOS 15 or later, and the maker recommends 16 GB of RAM.',
          'It is free with no account, per the website; the license is PolyForm Perimeter 1.0.1.',
          'An optional local MCP server lets apps such as Claude Desktop or LM Studio read your meetings.',
          'The website lists no privacy policy page; its privacy statements appear in the FAQ and README.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install Biscotti',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Biscotti?',
        anchor: 'what-is-biscotti',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscotti is a native Mac app that records your microphone and system audio, then produces speaker-labeled transcripts and summaries with models on your computer.',
          },
          {
            type: 'plain-terms',
            text: 'You download a disk image, grant microphone, system-audio and calendar access, pick a speech model, and Biscotti records and summarizes calls without joining them as a bot, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.2.0 was published on 14 December 2026, the newest of four releases since 1 September 2026, and the repository dates from 5 June 2026; no stale-project warning applies.',
          'Requirements: Apple Silicon (M1 or later), macOS 15 or later, 16 GB of RAM recommended; no Windows or Linux build.',
          'License: PolyForm Perimeter 1.0.1, which the site calls source available and which forbids providing a competing product.',
          'Maker: the license notice names Steve Cosman and the site names “Steve”; no company, address or country was found, so no headquarters flag is shown.',
          'Basis: website, README, license, release notes and open issues, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Biscotti. Accuracy, speed and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Biscotti',
        content: '**Biscotti runs only on newer Macs and its license limits competing products, so check the hardware and the license first.**',
        items: [
          'What the home page does not lead with: the [license](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) is PolyForm Perimeter 1.0.1, which bars providing a product that competes with Biscotti, and the README also offers a Homebrew install.',
          'Known limits: it needs Apple Silicon and macOS 15, a request to support macOS 14 is open on [GitHub](https://github.com/scosman/Biscotti/issues), and open reports include launch and permission problems that users described.',
          'Be careful: recording calls needs the other participants’ consent in many places, and the maker says no bot joins and others are not notified; this is not legal advice. An MCP-connected cloud app sends what it reads to its own provider.',
          'Alternatives: [Meetily](/power-local-llm/meetily-review), [MacWhisper](/power-local-llm/macwhisper-review) or [Meeting Transcriber](/power-local-llm/meeting-transcriber-review).',
          'What this page adds: requirements, license and data-flow facts in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Biscotti.',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'What Is Biscotti?',
        content: [
          '**Biscotti is a native macOS app that captures your microphone and the Mac’s system audio, so it can record Zoom, Teams, Meet, FaceTime or Slack calls, and in-person talks, without a bot in the meeting.** Per the website, it identifies speakers by voice, writes summaries with action items, offers calendar-aware start prompts and sends notes to Obsidian, Bear or Apple Notes.',
          'The project is published at [biscottiapp.com](https://biscottiapp.com) and as [scosman/Biscotti](https://github.com/scosman/Biscotti) on GitHub. The website names the maker only as “Steve, an ex-Apple engineer”, and the license notice names Steve Cosman; no company is named.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Biscotti is downloaded as a disk image from GitHub Releases, or installed with Homebrew.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac, direct download',
            'How to get it': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            Option: 'Mac, Homebrew',
            'How to get it': '`brew install biscotti` (per the README)',
          },
          {
            Option: 'Windows, Linux, iOS',
            'How to get it': 'No version listed',
          },
          {
            Option: 'Website',
            'How to get it': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page; see the site FAQ',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: 'Version reviewed: 1.2.0, published on 14 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The disk image is about 31 MB per the release asset; speech and summary models are downloaded separately and their sizes are not stated. The site says it is free with no account; PromptQuorum did not download or run the file.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Biscotti needs an Apple Silicon Mac with macOS 15 (Sequoia) or later, and the maker recommends 16 GB of RAM.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Computer',
            'What the sources say': 'Mac with Apple Silicon (M1 or later)',
          },
          {
            Item: 'Operating system',
            'What the sources say': 'macOS 15 or later; Apple Speech needs macOS 26',
          },
          {
            Item: 'Memory',
            'What the sources say': '16 GB recommended',
          },
          {
            Item: 'Permissions',
            'What the sources say': 'Microphone, system audio, calendar',
          },
          {
            Item: 'Models',
            'What the sources say': 'Downloaded first; sizes not stated',
          },
          {
            Item: 'Summary models',
            'What the sources say': 'Gemma 4 12B, E4B or E2B on llama.cpp',
          },
        ],
        note: 'Intel Macs are not supported per the stated requirements; speed on your Mac is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, README or release notes; none has been tested.**',
        ],
        items: [
          '**Recording.** Captures microphone and system audio as separate channels from any meeting app, and imports existing audio or video files.',
          '**Transcription.** Four engines: Cohere Transcribe 2.0 Nano, NVIDIA Parakeet TDT Ultra, Apple Speech and Whisper V3 Turbo, with the app recommending one for your Mac.',
          '**Speakers.** Speaker separation with Pyannote through SpeakerKit, matched against voiceprints from your earlier meetings.',
          '**Summaries.** Summaries, action items and titles from Google Gemma 4 models on llama.cpp.',
          '**Notes and export.** Markdown notes linked to moments, one-click send to clipboard, Obsidian, Bear or Apple Notes, and CSV export.',
          '**MCP.** An optional local server, off by default, that apps such as Claude Desktop, ChatGPT or LM Studio can use to search your meetings.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the website, recording, transcription and AI all run on your Mac, audio and transcripts are never uploaded, and the app works offline once models are downloaded.** Meeting detection watches which apps are playing audio without listening to the streams, and recording starts only when you click record.',
          'The MCP server binds to the local address only, per the MCP guide, and any app on the Mac can read your meetings while it is on. A connected cloud app sends what it reads to its own provider, and calendar data comes through Apple Calendar from whichever providers you connected there.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac users on Apple Silicon** who want meeting transcripts and summaries without a subscription or a bot.',
          '**People who keep notes in Obsidian, Bear or Apple Notes** and want a one-click hand-off.',
          '**Users of Claude Desktop or LM Studio** who want to search past meetings through a local MCP server.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The maker’s “46% fewer word errors” and “16× faster” figures come from its own tests; PromptQuorum ran none.',
          '**Privacy statements.** The local-only claims were not checked against the code or network traffic, and no privacy policy page was found.',
          '**Model sizes.** The download sizes and disk use of the speech and Gemma models are not stated.',
          '**Stability.** Open issues describe launch, permission and audio problems from users; PromptQuorum did not reproduce them.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Meetily](/power-local-llm/meetily-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Local meeting assistant with Ollama summaries',
          },
          {
            App: '[MacWhisper](/power-local-llm/macwhisper-review)',
            Platforms: 'Mac, iPhone',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Mac Whisper transcription app',
          },
          {
            App: '[Meeting Transcriber](/power-local-llm/meeting-transcriber-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Local transcription; default summary uses a cloud CLI',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Biscotti.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Biscotti free?',
            a: 'The website says it is free with no account, no subscription and no upsell, and the license is source-available, not open source.',
          },
          {
            q: 'Does Biscotti work without internet?',
            a: 'The website says it works completely offline after the models are downloaded. PromptQuorum has not tested it with the network off.',
          },
          {
            q: 'Can I use Biscotti for work?',
            a: 'The PolyForm Perimeter license allows any purpose except providing others a product that competes with Biscotti; read the license text before relying on it. This is not legal advice.',
          },
          {
            q: 'Who makes Biscotti?',
            a: 'The license notice names Steve Cosman and the site names “Steve”, an ex-Apple engineer per the site; no company, address or country was found, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of Biscotti?',
            a: 'The latest release on GitHub is [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0), published on 14 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Biscotti is an actively updated native Mac recorder that, per its maker, keeps recording, transcription and summaries on your computer and costs nothing. Against that, it needs Apple Silicon and macOS 15, its license bars competing products, no privacy policy page exists, model sizes are unstated and all accuracy and privacy claims are the maker’s own. Check consent rules for recording calls, then try it on a non-sensitive meeting.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Biscotti website](https://biscottiapp.com) — features, FAQ and requirements, read 26 December 2026.',
          '[Biscotti on GitHub](https://github.com/scosman/Biscotti) — README and release v1.2.0.',
          '[Biscotti license](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — PolyForm Perimeter 1.0.1 text.',
          '[Biscotti MCP guide](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — local server and privacy note.',
          '[Biscotti issues](https://github.com/scosman/Biscotti/issues) — open user reports.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Meetily Review](/power-local-llm/meetily-review) — a local meeting assistant for Mac, Windows and Linux.',
          '[MacWhisper Review](/power-local-llm/macwhisper-review) — a Mac transcription app built on Whisper.',
          '[Meeting Transcriber Review](/power-local-llm/meeting-transcriber-review) — a Mac meeting transcription app.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Biscotti Review: A Free Mac Recorder With a Noncompete License',
      description: 'Biscotti review: free macOS meeting recorder with on-device transcription and summaries. Apple Silicon and macOS 15 requirements, PolyForm Perimeter license, privacy statements and open issues.',
      url: 'https://www.promptquorum.com/power-local-llm/biscotti-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Mac users evaluating a local AI meeting recorder',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Biscotti',
          url: 'https://biscottiapp.com',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'macOS',
          softwareVersion: '1.2.0',
          license: 'https://polyformproject.org/licenses/perimeter/1.0.1',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/biscotti-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Biscotti Review',
          item: 'https://www.promptquorum.com/power-local-llm/biscotti-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscotti Review: Kostenloser Mac-Recorder mit Wettbewerbsverbot',
    seoTitle: 'Biscotti Review: Gratis-Recorder mit Wettbewerbsverbot',
    intro: 'Biscotti ist ein kostenloser Meeting-Recorder für Macs mit Apple Silicon, der laut Hersteller Gespräche mit lokaler KI und ohne Konto transkribiert und zusammenfasst. Dieser Test stützt sich auf Website, GitHub-README, Lizenz und Release-Notizen, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Biscotti ist ein kostenloser Mac-Recorder mit lokalen Transkripten. Er braucht Apple Silicon und macOS 15; die Lizenz enthält ein Wettbewerbsverbot.',
    twitterDescription: 'Biscotti ist ein kostenloser Mac-Recorder mit lokalen Transkripten. Er braucht Apple Silicon und macOS 15; die Lizenz enthält ein Wettbewerbsverbot.',
    audience: 'Leser, die wissen möchten, ob Biscotti wirklich auf dem Mac läuft, was es voraussetzt, was seine Source-available-Lizenz einschränkt und was der Hersteller offenlässt.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti Review',
    targetKeywords: [
      'biscotti review',
      'biscotti app',
      'biscotti meeting recorder',
      'biscottiapp.com',
      'biscotti mac transkription',
      'biscotti polyform perimeter lizenz',
      'biscotti lokale ki meeting-notizen',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti (Version 1.2.0, veröffentlicht am 14. Dezember 2026) ist ein kostenloser Meeting-Recorder für Macs mit Apple Silicon und macOS 15 oder neuer; laut Hersteller laufen Aufnahme, Transkription und Zusammenfassung auf dem Mac.** Die PolyForm-Perimeter-Lizenz ist „source-available“, nicht Open Source, und verbietet, ein Konkurrenzprodukt anzubieten.',
    quickAnswerTop: {
      de: {
        question: 'Führt Biscotti seine KI auf dem Mac aus?',
        answer: 'Laut Hersteller ja: Die Transkription nutzt Engines auf dem Gerät (Cohere Transcribe, Parakeet, Apple Speech oder Whisper), die Zusammenfassungen laufen mit Google-Gemma-4-Modellen auf llama.cpp, und Audio sowie Transkripte werden nie hochgeladen. Die Modelle müssen zuerst heruntergeladen werden, offline geht es also erst danach.',
        bullets: [
          'Voraussetzung sind ein Apple-Silicon-Mac und macOS 15 oder neuer; der Hersteller empfiehlt 16 GB RAM.',
          'Laut Website ist es kostenlos und ohne Konto; die Lizenz ist PolyForm Perimeter 1.0.1.',
          'Ein optionaler lokaler MCP-Server lässt Apps wie Claude Desktop oder LM Studio Ihre Meetings lesen.',
          'Die Website nennt keine eigene Datenschutzseite; Datenschutzaussagen stehen in FAQ und README.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation von Biscotti',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Biscotti?',
        anchor: 'what-is-biscotti',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscotti ist eine native Mac-App, die Mikrofon und Systemton aufnimmt und daraus mit Modellen auf Ihrem Rechner Transkripte mit Sprecherzuordnung und Zusammenfassungen erstellt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden ein Disk-Image, erlauben Mikrofon, Systemton und Kalender, wählen ein Sprachmodell, und Biscotti nimmt Anrufe auf und fasst sie zusammen, laut Hersteller ohne als Bot beizutreten.',
          },
        ],
        items: [
          'Pflege: Version 1.2.0 erschien am 14. Dezember 2026 und ist die neueste von vier Versionen seit dem 1. September 2026; das Repository stammt vom 5. Juni 2026; keine Warnung vor veralteten Projekten.',
          'Voraussetzungen: Apple Silicon (M1 oder neuer), macOS 15 oder neuer, 16 GB RAM empfohlen; kein Windows- oder Linux-Build.',
          'Lizenz: PolyForm Perimeter 1.0.1, von der Website „source available“ genannt; sie verbietet, ein Konkurrenzprodukt anzubieten.',
          'Hersteller: Der Lizenzhinweis nennt Steve Cosman, die Website „Steve“; Firma, Adresse oder Land wurden nicht gefunden, daher keine Landesflagge.',
          'Grundlage: Website, README, Lizenz, Release-Notizen und offene Issues, gelesen am 26. Dezember 2026, ohne eigene Praxistests.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Biscotti weder installiert, ausgeführt noch gemessen. Aussagen zu Genauigkeit, Tempo und Datenschutz sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Biscotti',
        content: '**Biscotti läuft nur auf neueren Macs und seine Lizenz schränkt Konkurrenzprodukte ein; prüfen Sie zuerst Hardware und Lizenz.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Die [Lizenz](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) ist PolyForm Perimeter 1.0.1 und verbietet, ein Produkt anzubieten, das mit Biscotti konkurriert; das README nennt zudem eine Homebrew-Installation.',
          'Bekannte Grenzen: Es braucht Apple Silicon und macOS 15, eine Anfrage für macOS 14 ist auf [GitHub](https://github.com/scosman/Biscotti/issues) offen, und offene Meldungen beschreiben Start- und Berechtigungsprobleme von Nutzern.',
          'Vorsicht: Gespräche aufzuzeichnen erfordert vielerorts die Einwilligung der anderen Teilnehmer, und laut Hersteller tritt kein Bot bei und andere werden nicht benachrichtigt; dies ist keine Rechtsberatung. Eine per MCP verbundene Cloud-App sendet, was sie liest, an ihren eigenen Anbieter.',
          'Alternativen: [Meetily](/de/power-local-llm/meetily-review), [MacWhisper](/de/power-local-llm/macwhisper-review) oder [Meeting Transcriber](/de/power-local-llm/meeting-transcriber-review).',
          'Was diese Seite ergänzt: Voraussetzungen, Lizenz und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Biscotti weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'Was ist Biscotti?',
        content: [
          '**Biscotti ist eine native macOS-App, die Ihr Mikrofon und den Systemton des Macs aufnimmt und so Zoom-, Teams-, Meet-, FaceTime- oder Slack-Anrufe und Gespräche vor Ort ohne Bot im Meeting aufzeichnen kann.** Laut Website erkennt es Sprecher an der Stimme, schreibt Zusammenfassungen mit Aufgaben, fragt kalenderbasiert nach dem Aufnahmestart und sendet Notizen an Obsidian, Bear oder Apple Notizen.',
          'Das Projekt erscheint auf [biscottiapp.com](https://biscottiapp.com) und als [scosman/Biscotti](https://github.com/scosman/Biscotti) auf GitHub. Die Website nennt den Hersteller nur „Steve, einen Ex-Apple-Ingenieur“, der Lizenzhinweis nennt Steve Cosman; eine Firma wird nicht genannt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Biscotti wird als Disk-Image von GitHub Releases geladen oder mit Homebrew installiert.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'Mac, direkter Download',
            Bezugsquelle: '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            Option: 'Mac, Homebrew',
            Bezugsquelle: '`brew install biscotti` (laut README)',
          },
          {
            Option: 'Windows, Linux, iOS',
            Bezugsquelle: 'Keine Version aufgeführt',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsquelle: 'Keine eigene Seite; siehe FAQ der Website',
          },
          {
            Option: 'Quellcode',
            Bezugsquelle: '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: 'Geprüfte Version: 1.2.0, laut GitHub-Release-Seite am 14. Dezember 2026 veröffentlicht; das ist das neueste Upstream-Update zum Prüfzeitpunkt. Das Disk-Image ist laut Release-Datei etwa 31 MB groß; Sprach- und Zusammenfassungsmodelle werden separat geladen, ihre Größen sind nicht angegeben. Laut Website ist es kostenlos und ohne Konto; PromptQuorum hat die Datei weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Biscotti braucht einen Mac mit Apple Silicon und macOS 15 (Sequoia) oder neuer; der Hersteller empfiehlt 16 GB RAM.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Rechner',
            'Das sagen die Quellen': 'Mac mit Apple Silicon (M1 oder neuer)',
          },
          {
            Punkt: 'Betriebssystem',
            'Das sagen die Quellen': 'macOS 15 oder neuer; Apple Speech braucht macOS 26',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Das sagen die Quellen': '16 GB empfohlen',
          },
          {
            Punkt: 'Berechtigungen',
            'Das sagen die Quellen': 'Mikrofon, Systemton, Kalender',
          },
          {
            Punkt: 'Modelle',
            'Das sagen die Quellen': 'Erst herunterladen; Größen nicht genannt',
          },
          {
            Punkt: 'Zusammenfassungsmodelle',
            'Das sagen die Quellen': 'Gemma 4 12B, E4B oder E2B auf llama.cpp',
          },
        ],
        note: 'Intel-Macs sind laut den genannten Voraussetzungen nicht unterstützt; das Tempo auf Ihrem Mac ist unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von Website, README oder Release-Notizen; keiner wurde getestet.**',
        ],
        items: [
          '**Aufnahme.** Nimmt Mikrofon und Systemton als getrennte Kanäle aus jeder Meeting-App auf und importiert vorhandene Audio- oder Videodateien.',
          '**Transkription.** Vier Engines: Cohere Transcribe 2.0 Nano, NVIDIA Parakeet TDT Ultra, Apple Speech und Whisper V3 Turbo, wobei die App eine für Ihren Mac empfiehlt.',
          '**Sprecher.** Sprechertrennung mit Pyannote über SpeakerKit, abgeglichen mit Stimmprofilen aus früheren Meetings.',
          '**Zusammenfassungen.** Zusammenfassungen, Aufgaben und Titel mit Google-Gemma-4-Modellen auf llama.cpp.',
          '**Notizen und Export.** Markdown-Notizen mit Zeitbezug, Senden per Klick an Zwischenablage, Obsidian, Bear oder Apple Notizen sowie CSV-Export.',
          '**MCP.** Ein optionaler lokaler Server, standardmäßig aus, über den Apps wie Claude Desktop, ChatGPT oder LM Studio Ihre Meetings durchsuchen können.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Website laufen Aufnahme, Transkription und KI auf Ihrem Mac, Audio und Transkripte werden nie hochgeladen, und die App arbeitet offline, sobald die Modelle geladen sind.** Die Meeting-Erkennung beobachtet, welche Apps Ton abspielen, ohne die Streams mitzuhören, und aufgenommen wird nur nach Klick auf Aufnahme.',
          'Der MCP-Server lauscht laut MCP-Anleitung nur lokal, und jede App auf dem Mac kann Ihre Meetings lesen, solange er an ist. Eine verbundene Cloud-App sendet, was sie liest, an ihren eigenen Anbieter, und Kalenderdaten kommen über Apple Kalender von den dort verbundenen Anbietern.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Mac-Nutzer mit Apple Silicon**, die Meeting-Transkripte und Zusammenfassungen ohne Abo und ohne Bot möchten.',
          '**Nutzer von Obsidian, Bear oder Apple Notizen**, die eine Übergabe per Klick wollen.',
          '**Nutzer von Claude Desktop oder LM Studio**, die frühere Meetings über einen lokalen MCP-Server durchsuchen möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Die Werte „46 % weniger Wortfehler“ und „16-mal schneller“ stammen aus eigenen Tests des Herstellers; PromptQuorum hat keine durchgeführt.',
          '**Datenschutzaussagen.** Die Angaben zur rein lokalen Verarbeitung wurden nicht gegen Code oder Netzwerkverkehr geprüft, und eine Datenschutzseite wurde nicht gefunden.',
          '**Modellgrößen.** Downloadgröße und Speicherbedarf der Sprach- und Gemma-Modelle sind nicht angegeben.',
          '**Stabilität.** Offene Issues beschreiben Start-, Berechtigungs- und Audioprobleme von Nutzern; PromptQuorum hat sie nicht nachgestellt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Meetily](/de/power-local-llm/meetily-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Hauptunterschied: 'Lokaler Meeting-Assistent mit Ollama-Zusammenfassungen',
          },
          {
            App: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            Plattformen: 'Mac, iPhone',
            'Preis / Lizenz': 'Freemium / proprietär',
            Hauptunterschied: 'Transkriptions-App für den Mac auf Whisper-Basis',
          },
          {
            App: '[Meeting Transcriber](/de/power-local-llm/meeting-transcriber-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Gratis / MIT',
            Hauptunterschied: 'Lokale Transkription; Standard-Zusammenfassung über Cloud-CLI',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeweils beim Anbieter. Keine App wurde gegen Biscotti getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Biscotti kostenlos?',
            a: 'Laut Website ist es kostenlos, ohne Konto, ohne Abo und ohne Upsell, und die Lizenz ist „source-available“, nicht Open Source.',
          },
          {
            q: 'Funktioniert Biscotti ohne Internet?',
            a: 'Laut Website arbeitet es vollständig offline, nachdem die Modelle geladen sind. PromptQuorum hat es nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Darf ich Biscotti beruflich nutzen?',
            a: 'Die PolyForm-Perimeter-Lizenz erlaubt jeden Zweck außer dem Angebot eines Produkts, das mit Biscotti konkurriert; lesen Sie den Lizenztext, bevor Sie sich darauf verlassen. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Wer entwickelt Biscotti?',
            a: 'Der Lizenzhinweis nennt Steve Cosman, die Website „Steve“, laut Website ein Ex-Apple-Ingenieur; Firma, Adresse oder Land wurden nicht gefunden, daher zeigt das Verzeichnis keine Landesflagge.',
          },
          {
            q: 'Was ist die neueste Version von Biscotti?',
            a: 'Das neueste GitHub-Release ist [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0), veröffentlicht am 14. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Biscotti ist ein aktiv gepflegter nativer Mac-Recorder, der laut Hersteller Aufnahme, Transkription und Zusammenfassung auf Ihrem Rechner hält und nichts kostet. Dagegen stehen: Apple Silicon und macOS 15 sind Pflicht, die Lizenz verbietet Konkurrenzprodukte, es gibt keine Datenschutzseite, Modellgrößen fehlen, und alle Aussagen zu Genauigkeit und Datenschutz stammen vom Hersteller. Prüfen Sie die Einwilligungsregeln für Gesprächsaufzeichnungen und testen Sie es dann an einem unkritischen Meeting.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Biscotti-Website](https://biscottiapp.com) — Funktionen, FAQ und Voraussetzungen, gelesen am 26. Dezember 2026.',
          '[Biscotti auf GitHub](https://github.com/scosman/Biscotti) — README und Release v1.2.0.',
          '[Biscotti-Lizenz](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — Text der PolyForm Perimeter 1.0.1.',
          '[Biscotti-MCP-Anleitung](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — lokaler Server und Datenschutzhinweis.',
          '[Biscotti-Issues](https://github.com/scosman/Biscotti/issues) — offene Nutzermeldungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Meetily Review](/de/power-local-llm/meetily-review) — ein lokaler Meeting-Assistent für Mac, Windows und Linux.',
          '[MacWhisper Review](/de/power-local-llm/macwhisper-review) — eine Mac-Transkriptions-App auf Whisper-Basis.',
          '[Meeting Transcriber Review](/de/power-local-llm/meeting-transcriber-review) — eine Mac-App zur Meeting-Transkription.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscotti Review: grabadora gratuita para Mac con licencia anticompetencia',
    seoTitle: 'Biscotti Review: grabadora Mac gratis, licencia estricta',
    intro: 'Biscotti es una grabadora de reuniones gratuita para Mac con Apple Silicon que, según su desarrollador, transcribe y resume llamadas con IA local y sin cuenta. Esta reseña se basa en su sitio web, el README de GitHub, la licencia y las notas de versión, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Biscotti es una grabadora de reuniones gratuita para Mac con transcripciones locales. Exige Apple Silicon y macOS 15, y su licencia prohíbe competir.',
    twitterDescription: 'Biscotti es una grabadora de reuniones gratuita para Mac con transcripciones locales. Exige Apple Silicon y macOS 15, y su licencia prohíbe competir.',
    audience: 'Lectores que quieren saber si Biscotti funciona de verdad en el Mac, qué requiere, qué restringe su licencia de código disponible y qué deja sin confirmar el desarrollador.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti review',
    targetKeywords: [
      'biscotti reseña',
      'biscotti app',
      'biscotti grabadora de reuniones',
      'biscottiapp.com',
      'biscotti transcripción mac',
      'biscotti licencia polyform perimeter',
      'biscotti notas de reuniones con ia local',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti (versión 1.2.0, publicada el 14 de diciembre de 2026) es una grabadora de reuniones gratuita para Mac con Apple Silicon y macOS 15 o posterior; según su desarrollador, la grabación, la transcripción y los resúmenes se ejecutan en el Mac.** Su licencia PolyForm Perimeter es de código disponible, no de código abierto, y prohíbe ofrecer un producto competidor.',
    quickAnswerTop: {
      es: {
        question: '¿Biscotti ejecuta su IA en el Mac?',
        answer: 'Según su desarrollador, sí: la transcripción usa motores en el dispositivo (Cohere Transcribe, Parakeet, Apple Speech o Whisper), los resúmenes usan modelos Google Gemma 4 con llama.cpp, y el audio y las transcripciones nunca se suben. Los modelos hay que descargarlos antes, así que el uso sin conexión solo vale después.',
        bullets: [
          'Necesita un Mac con Apple Silicon y macOS 15 o posterior; el desarrollador recomienda 16 GB de RAM.',
          'Es gratuita y sin cuenta según el sitio web; la licencia es PolyForm Perimeter 1.0.1.',
          'Un servidor MCP local opcional deja que aplicaciones como Claude Desktop o LM Studio lean tus reuniones.',
          'El sitio no indica una página de privacidad; sus declaraciones están en la FAQ y el README.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar Biscotti',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Biscotti?',
        anchor: 'what-is-biscotti',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscotti es una aplicación nativa para Mac que graba el micrófono y el audio del sistema y genera transcripciones con hablantes identificados y resúmenes con modelos de tu equipo.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas una imagen de disco, concedes permisos de micrófono, audio del sistema y calendario, eliges un modelo de voz, y Biscotti graba y resume las llamadas, según el desarrollador sin unirse como bot.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.2.0 se publicó el 14 de diciembre de 2026, la más reciente de cuatro versiones desde el 1 de septiembre de 2026; el repositorio es del 5 de junio de 2026; no hay aviso de proyecto abandonado.',
          'Requisitos: Apple Silicon (M1 o posterior), macOS 15 o posterior, 16 GB de RAM recomendados; no hay versión para Windows ni Linux.',
          'Licencia: PolyForm Perimeter 1.0.1, que el sitio llama de código disponible y que prohíbe ofrecer un producto competidor.',
          'Desarrollador: el aviso de la licencia nombra a Steve Cosman y el sitio a «Steve»; no se encontró empresa, dirección ni país, por lo que no hay bandera.',
          'Base: sitio web, README, licencia, notas de versión e incidencias abiertas, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Biscotti. Las afirmaciones de precisión, velocidad y privacidad que siguen son las del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Biscotti',
        content: '**Biscotti solo funciona en Mac recientes y su licencia limita los productos competidores; comprueba primero el hardware y la licencia.**',
        items: [
          'Lo que la página de inicio no destaca: la [licencia](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) es PolyForm Perimeter 1.0.1, que prohíbe ofrecer un producto que compita con Biscotti, y el README ofrece además una instalación con Homebrew.',
          'Límites conocidos: necesita Apple Silicon y macOS 15, hay una petición abierta para admitir macOS 14 en [GitHub](https://github.com/scosman/Biscotti/issues), y las incidencias abiertas incluyen problemas de arranque y de permisos descritos por usuarios.',
          'Cuidado: grabar llamadas exige en muchos lugares el consentimiento de los demás participantes, y según el desarrollador ningún bot se une y los demás no reciben aviso; esto no es asesoramiento legal. Una aplicación en la nube conectada por MCP envía lo que lee a su propio proveedor.',
          'Alternativas: [Meetily](/es/power-local-llm/meetily-review), [MacWhisper](/es/power-local-llm/macwhisper-review) o [Meeting Transcriber](/es/power-local-llm/meeting-transcriber-review).',
          'Lo que añade esta página: requisitos, licencia y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Biscotti.',
      },
      overview: {
        id: 'what-is-biscotti',
        title: '¿Qué es Biscotti?',
        content: [
          '**Biscotti es una aplicación nativa de macOS que captura tu micrófono y el audio del sistema del Mac, de modo que puede grabar llamadas de Zoom, Teams, Meet, FaceTime o Slack, y charlas presenciales, sin un bot en la reunión.** Según el sitio web, identifica a los hablantes por la voz, escribe resúmenes con tareas pendientes, propone iniciar la grabación según el calendario y envía las notas a Obsidian, Bear o Notas.',
          'El proyecto se publica en [biscottiapp.com](https://biscottiapp.com) y en GitHub como [scosman/Biscotti](https://github.com/scosman/Biscotti). El sitio nombra al desarrollador solo como «Steve, un ingeniero que trabajó en Apple» y el aviso de la licencia nombra a Steve Cosman; no se cita ninguna empresa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Biscotti se descarga como imagen de disco desde GitHub Releases o se instala con Homebrew.**',
        ],
        columns: [
          'Opción',
          'Dónde conseguirla',
        ],
        rows: [
          {
            'Opción': 'Mac, descarga directa',
            'Dónde conseguirla': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            'Opción': 'Mac, Homebrew',
            'Dónde conseguirla': '`brew install biscotti` (según el README)',
          },
          {
            'Opción': 'Windows, Linux, iOS',
            'Dónde conseguirla': 'No se indica ninguna versión',
          },
          {
            'Opción': 'Sitio web',
            'Dónde conseguirla': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Dónde conseguirla': 'Sin página propia; ver la FAQ del sitio',
          },
          {
            'Opción': 'Código fuente',
            'Dónde conseguirla': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: 'Versión revisada: 1.2.0, publicada el 14 de diciembre de 2026 según la página de versiones de GitHub, la última actualización del proyecto en el momento de la comprobación. La imagen de disco pesa unos 31 MB según el archivo de la versión; los modelos de voz y de resumen se descargan aparte y su tamaño no se indica. El sitio dice que es gratuita y sin cuenta; PromptQuorum no descargó ni ejecutó el archivo.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Biscotti necesita un Mac con Apple Silicon y macOS 15 (Sequoia) o posterior, y el desarrollador recomienda 16 GB de RAM.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Equipo',
            'Qué dicen las fuentes': 'Mac con Apple Silicon (M1 o posterior)',
          },
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'macOS 15 o posterior; Apple Speech exige macOS 26',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': '16 GB recomendados',
          },
          {
            Elemento: 'Permisos',
            'Qué dicen las fuentes': 'Micrófono, audio del sistema, calendario',
          },
          {
            Elemento: 'Modelos',
            'Qué dicen las fuentes': 'Se descargan antes; tamaños sin indicar',
          },
          {
            Elemento: 'Modelos de resumen',
            'Qué dicen las fuentes': 'Gemma 4 12B, E4B o E2B con llama.cpp',
          },
        ],
        note: 'Los Mac con Intel no se admiten según los requisitos indicados; la velocidad en tu Mac es desconocida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto siguiente procede del sitio web, el README o las notas de versión; ninguno se ha probado.**',
        ],
        items: [
          '**Grabación.** Captura micrófono y audio del sistema en canales separados desde cualquier aplicación de reuniones, e importa archivos de audio o vídeo existentes.',
          '**Transcripción.** Cuatro motores: Cohere Transcribe 2.0 Nano, NVIDIA Parakeet TDT Ultra, Apple Speech y Whisper V3 Turbo, y la aplicación recomienda uno para tu Mac.',
          '**Hablantes.** Separación de voces con Pyannote mediante SpeakerKit, cotejada con huellas de voz de tus reuniones anteriores.',
          '**Resúmenes.** Resúmenes, tareas y títulos con modelos Google Gemma 4 en llama.cpp.',
          '**Notas y exportación.** Notas en Markdown vinculadas a momentos, envío con un clic al portapapeles, Obsidian, Bear o Notas, y exportación a CSV.',
          '**MCP.** Un servidor local opcional, desactivado por defecto, que aplicaciones como Claude Desktop, ChatGPT o LM Studio pueden usar para buscar en tus reuniones.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el sitio web, la grabación, la transcripción y la IA se ejecutan en tu Mac, el audio y las transcripciones nunca se suben, y la aplicación funciona sin conexión una vez descargados los modelos.** La detección de reuniones observa qué aplicaciones reproducen audio sin escuchar los flujos, y solo se graba al pulsar grabar.',
          'Según la guía de MCP, el servidor MCP solo escucha en local, y cualquier aplicación del Mac puede leer tus reuniones mientras esté activo. Una aplicación en la nube conectada envía lo que lee a su propio proveedor, y los datos del calendario llegan por Calendario de Apple desde los proveedores que hayas conectado allí.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en detalle ni inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac con Apple Silicon** que quieren transcripciones y resúmenes de reuniones sin suscripción ni bot.',
          '**Quienes guardan notas en Obsidian, Bear o Notas** y quieren pasarlas con un clic.',
          '**Usuarios de Claude Desktop o LM Studio** que quieren buscar en reuniones pasadas mediante un servidor MCP local.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** Las cifras de «46 % menos errores de palabras» y «16 veces más rápido» proceden de pruebas del propio desarrollador; PromptQuorum no hizo ninguna.',
          '**Declaraciones de privacidad.** Las afirmaciones de procesamiento solo local no se contrastaron con el código ni con el tráfico de red, y no se encontró una página de privacidad.',
          '**Tamaño de los modelos.** No se indican el tamaño de descarga ni el espacio en disco de los modelos de voz y Gemma.',
          '**Estabilidad.** Las incidencias abiertas describen problemas de arranque, permisos y audio de usuarios; PromptQuorum no los reprodujo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Meetily](/es/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Asistente de reuniones local con resúmenes de Ollama',
          },
          {
            App: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone',
            'Precio / licencia': 'Freemium / propietaria',
            'Diferencia clave': 'Aplicación de transcripción para Mac basada en Whisper',
          },
          {
            App: '[Meeting Transcriber](/es/power-local-llm/meeting-transcriber-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Transcripción local; el resumen por defecto usa una CLI en la nube',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Biscotti.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Biscotti es gratis?',
            a: 'Según el sitio web es gratuita, sin cuenta, sin suscripción y sin extras de pago, y su licencia es de código disponible, no de código abierto.',
          },
          {
            q: '¿Biscotti funciona sin internet?',
            a: 'Según el sitio web funciona totalmente sin conexión después de descargar los modelos. PromptQuorum no la probó sin red.',
          },
          {
            q: '¿Puedo usar Biscotti en el trabajo?',
            a: 'La licencia PolyForm Perimeter permite cualquier fin salvo ofrecer a terceros un producto que compita con Biscotti; lee el texto de la licencia antes de confiar en ello. Esto no es asesoramiento legal.',
          },
          {
            q: '¿Quién desarrolla Biscotti?',
            a: 'El aviso de la licencia nombra a Steve Cosman y el sitio a «Steve», un exingeniero de Apple según el sitio; no se encontró empresa, dirección ni país, por lo que el directorio no muestra bandera.',
          },
          {
            q: '¿Cuál es la última versión de Biscotti?',
            a: 'La última versión en GitHub es la [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0), publicada el 14 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Biscotti es una grabadora nativa para Mac con actualizaciones recientes que, según su desarrollador, mantiene la grabación, la transcripción y los resúmenes en tu equipo y no cuesta nada. En contra: exige Apple Silicon y macOS 15, su licencia prohíbe productos competidores, no hay página de privacidad, faltan los tamaños de los modelos y todas las afirmaciones de precisión y privacidad son del desarrollador. Comprueba las normas de consentimiento para grabar llamadas y pruébala después en una reunión no sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Biscotti](https://biscottiapp.com) — funciones, FAQ y requisitos, leídos el 26 de diciembre de 2026.',
          '[Biscotti en GitHub](https://github.com/scosman/Biscotti) — README y versión v1.2.0.',
          '[Licencia de Biscotti](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — texto de la PolyForm Perimeter 1.0.1.',
          '[Guía MCP de Biscotti](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — servidor local y nota de privacidad.',
          '[Incidencias de Biscotti](https://github.com/scosman/Biscotti/issues) — informes abiertos de usuarios.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Meetily Review](/es/power-local-llm/meetily-review) — un asistente de reuniones local para Mac, Windows y Linux.',
          '[MacWhisper Review](/es/power-local-llm/macwhisper-review) — una aplicación de transcripción para Mac basada en Whisper.',
          '[Meeting Transcriber Review](/es/power-local-llm/meeting-transcriber-review) — una aplicación para Mac de transcripción de reuniones.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscotti Review : un enregistreur Mac gratuit à licence non concurrence',
    seoTitle: 'Biscotti Avis : enregistreur Mac gratuit, licence stricte',
    intro: 'Biscotti est un enregistreur de réunions gratuit pour les Mac Apple Silicon qui, selon son éditeur, transcrit et résume les appels avec une IA locale et sans compte. Cet avis repose sur son site, son README GitHub, sa licence et ses notes de version, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'Biscotti est un enregistreur Mac gratuit aux transcriptions locales. Il exige Apple Silicon et macOS 15, et sa licence interdit la concurrence.',
    twitterDescription: 'Biscotti est un enregistreur Mac gratuit aux transcriptions locales. Il exige Apple Silicon et macOS 15, et sa licence interdit la concurrence.',
    audience: 'Lecteurs qui veulent savoir si Biscotti tourne vraiment sur le Mac, ce qu’il exige, ce que sa licence à code source disponible restreint et ce que l’éditeur laisse non confirmé.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti review',
    targetKeywords: [
      'biscotti avis',
      'biscotti app',
      'biscotti enregistreur de réunion',
      'biscottiapp.com',
      'biscotti transcription mac',
      'biscotti licence polyform perimeter',
      'biscotti notes de réunion ia locale',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti (version 1.2.0, publiée le 14 décembre 2026) est un enregistreur de réunions gratuit pour les Mac Apple Silicon sous macOS 15 ou plus ; selon son éditeur, l’enregistrement, la transcription et les résumés tournent sur le Mac.** Sa licence PolyForm Perimeter est à code source disponible, pas open source, et interdit de proposer un produit concurrent.',
    quickAnswerTop: {
      fr: {
        question: 'Biscotti exécute-t-il son IA sur le Mac ?',
        answer: 'Selon son éditeur, oui : la transcription utilise des moteurs sur l’appareil (Cohere Transcribe, Parakeet, Apple Speech ou Whisper), les résumés reposent sur des modèles Google Gemma 4 avec llama.cpp, et l’audio comme les transcriptions ne sont jamais envoyés. Les modèles doivent d’abord être téléchargés, donc le mode hors ligne ne vaut qu’ensuite.',
        bullets: [
          'Il faut un Mac Apple Silicon sous macOS 15 ou plus ; l’éditeur recommande 16 Go de RAM.',
          'Gratuit et sans compte selon le site ; la licence est PolyForm Perimeter 1.0.1.',
          'Un serveur MCP local facultatif permet à des applications comme Claude Desktop ou LM Studio de lire vos réunions.',
          'Le site n’indique pas de page de confidentialité ; ses déclarations figurent dans la FAQ et le README.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer Biscotti',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Biscotti ?',
        anchor: 'what-is-biscotti',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Lectures associées',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscotti est une application Mac native qui enregistre le micro et le son système, puis produit des transcriptions avec attribution des voix et des résumés grâce à des modèles sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez une image disque, autorisez micro, son système et agenda, choisissez un modèle vocal, et Biscotti enregistre et résume les appels, selon l’éditeur sans rejoindre la réunion comme un robot.',
          },
        ],
        items: [
          'Maintenance : la version 1.2.0 a été publiée le 14 décembre 2026, la plus récente de quatre versions depuis le 1er septembre 2026 ; le dépôt date du 5 juin 2026 ; aucun avertissement de projet abandonné.',
          'Prérequis : Apple Silicon (M1 ou plus), macOS 15 ou plus, 16 Go de RAM recommandés ; pas de version Windows ni Linux.',
          'Licence : PolyForm Perimeter 1.0.1, que le site qualifie de code source disponible et qui interdit de fournir un produit concurrent.',
          'Éditeur : la notice de licence cite Steve Cosman et le site « Steve » ; aucune société, adresse ni pays n’a été trouvé, donc pas de drapeau.',
          'Base : site, README, licence, notes de version et tickets ouverts, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Biscotti. Les affirmations de précision, de vitesse et de confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Biscotti',
        content: '**Biscotti ne tourne que sur des Mac récents et sa licence limite les produits concurrents ; vérifiez d’abord le matériel et la licence.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : la [licence](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) est PolyForm Perimeter 1.0.1, qui interdit de fournir un produit concurrent de Biscotti, et le README propose aussi une installation par Homebrew.',
          'Limites connues : il faut Apple Silicon et macOS 15, une demande de prise en charge de macOS 14 est ouverte sur [GitHub](https://github.com/scosman/Biscotti/issues), et des signalements ouverts décrivent des problèmes de lancement et d’autorisations rapportés par des utilisateurs.',
          'À surveiller : enregistrer des appels exige le consentement des autres participants dans bien des pays, et selon l’éditeur aucun robot ne rejoint l’appel et les autres ne sont pas prévenus ; ce n’est pas un conseil juridique. Une application cloud reliée par MCP envoie ce qu’elle lit à son propre fournisseur.',
          'Alternatives : [Meetily](/fr/power-local-llm/meetily-review), [MacWhisper](/fr/power-local-llm/macwhisper-review) ou [Meeting Transcriber](/fr/power-local-llm/meeting-transcriber-review).',
          'Ce qu’apporte cette page : prérequis, licence et flux de données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Biscotti.',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'Qu’est-ce que Biscotti ?',
        content: [
          '**Biscotti est une application macOS native qui capte votre micro et le son système du Mac, et peut ainsi enregistrer des appels Zoom, Teams, Meet, FaceTime ou Slack, et des échanges en présentiel, sans robot dans la réunion.** Selon le site, elle identifie les intervenants à la voix, rédige des résumés avec actions à mener, propose de démarrer l’enregistrement d’après l’agenda et envoie les notes vers Obsidian, Bear ou Notes.',
          'Le projet est publié sur [biscottiapp.com](https://biscottiapp.com) et sur GitHub sous [scosman/Biscotti](https://github.com/scosman/Biscotti). Le site ne nomme l’éditeur que comme « Steve, ancien ingénieur d’Apple » et la notice de licence cite Steve Cosman ; aucune société n’est citée.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Biscotti se télécharge en image disque sur GitHub Releases ou s’installe avec Homebrew.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac, téléchargement direct',
            'Où l’obtenir': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            Option: 'Mac, Homebrew',
            'Où l’obtenir': '`brew install biscotti` (selon le README)',
          },
          {
            Option: 'Windows, Linux, iOS',
            'Où l’obtenir': 'Aucune version indiquée',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Où l’obtenir': 'Pas de page dédiée ; voir la FAQ du site',
          },
          {
            Option: 'Code source',
            'Où l’obtenir': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: 'Version examinée : 1.2.0, publiée le 14 décembre 2026 selon la page de version GitHub, dernière mise à jour amont au moment de la vérification. L’image disque pèse environ 31 Mo selon le fichier de version ; les modèles vocaux et de résumé se téléchargent à part et leur taille n’est pas indiquée. Le site dit qu’il est gratuit et sans compte ; PromptQuorum n’a ni téléchargé ni exécuté le fichier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Biscotti exige un Mac Apple Silicon sous macOS 15 (Sequoia) ou plus, et l’éditeur recommande 16 Go de RAM.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Ordinateur',
            'Ce que disent les sources': 'Mac Apple Silicon (M1 ou plus)',
          },
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'macOS 15 ou plus ; Apple Speech exige macOS 26',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': '16 Go recommandés',
          },
          {
            'Élément': 'Autorisations',
            'Ce que disent les sources': 'Micro, son système, agenda',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'À télécharger d’abord ; tailles non indiquées',
          },
          {
            'Élément': 'Modèles de résumé',
            'Ce que disent les sources': 'Gemma 4 12B, E4B ou E2B sur llama.cpp',
          },
        ],
        note: 'Les Mac Intel ne sont pas pris en charge selon les prérequis indiqués ; la vitesse sur votre Mac est inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site, du README ou des notes de version ; aucun n’a été testé.**',
        ],
        items: [
          '**Enregistrement.** Capte micro et son système sur des canaux séparés depuis n’importe quelle application de réunion, et importe des fichiers audio ou vidéo existants.',
          '**Transcription.** Quatre moteurs : Cohere Transcribe 2.0 Nano, NVIDIA Parakeet TDT Ultra, Apple Speech et Whisper V3 Turbo, l’application en recommandant un pour votre Mac.',
          '**Intervenants.** Séparation des voix avec Pyannote via SpeakerKit, rapprochée des empreintes vocales de vos réunions passées.',
          '**Résumés.** Résumés, actions et titres avec des modèles Google Gemma 4 sur llama.cpp.',
          '**Notes et export.** Notes Markdown liées aux moments, envoi en un clic vers le presse-papiers, Obsidian, Bear ou Notes, et export CSV.',
          '**MCP.** Un serveur local facultatif, désactivé par défaut, que des applications comme Claude Desktop, ChatGPT ou LM Studio peuvent utiliser pour chercher dans vos réunions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le site, l’enregistrement, la transcription et l’IA tournent sur votre Mac, l’audio et les transcriptions ne sont jamais envoyés, et l’application fonctionne hors ligne une fois les modèles téléchargés.** La détection des réunions repère les applications qui émettent du son sans écouter les flux, et l’enregistrement ne démarre qu’au clic sur enregistrer.',
          'Selon le guide MCP, le serveur MCP n’écoute qu’en local, et toute application du Mac peut lire vos réunions tant qu’il est activé. Une application cloud connectée envoie ce qu’elle lit à son propre fournisseur, et les données d’agenda passent par Calendrier d’Apple depuis les fournisseurs que vous y avez reliés.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en détail ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Utilisateurs de Mac Apple Silicon** qui veulent des transcriptions et résumés de réunion sans abonnement ni robot.',
          '**Utilisateurs d’Obsidian, Bear ou Notes** qui veulent un transfert en un clic.',
          '**Utilisateurs de Claude Desktop ou LM Studio** qui veulent chercher dans leurs anciennes réunions via un serveur MCP local.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Les chiffres « 46 % d’erreurs de mots en moins » et « 16 fois plus rapide » viennent des propres tests de l’éditeur ; PromptQuorum n’en a mené aucun.',
          '**Déclarations de confidentialité.** Les affirmations de traitement purement local n’ont pas été vérifiées par rapport au code ou au trafic réseau, et aucune page de confidentialité n’a été trouvée.',
          '**Taille des modèles.** La taille de téléchargement et l’espace disque des modèles vocaux et Gemma ne sont pas indiqués.',
          '**Stabilité.** Des tickets ouverts décrivent des problèmes de lancement, d’autorisations et d’audio signalés par des utilisateurs ; PromptQuorum ne les a pas reproduits.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            App: '[Meetily](/fr/power-local-llm/meetily-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence clé': 'Assistant de réunion local avec résumés Ollama',
          },
          {
            App: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            Plateformes: 'Mac, iPhone',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence clé': 'Application de transcription Mac basée sur Whisper',
          },
          {
            App: '[Meeting Transcriber](/fr/power-local-llm/meeting-transcriber-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Transcription locale ; résumé par défaut via une CLI cloud',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application. Aucune n’a été testée face à Biscotti.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Biscotti est-il gratuit ?',
            a: 'Selon le site, il est gratuit, sans compte, sans abonnement et sans option payante, et sa licence est à code source disponible, pas open source.',
          },
          {
            q: 'Biscotti fonctionne-t-il sans internet ?',
            a: 'Selon le site, il fonctionne entièrement hors ligne une fois les modèles téléchargés. PromptQuorum ne l’a pas testé sans réseau.',
          },
          {
            q: 'Puis-je utiliser Biscotti au travail ?',
            a: 'La licence PolyForm Perimeter autorise tout usage sauf fournir à des tiers un produit qui concurrence Biscotti ; lisez le texte de la licence avant de vous y fier. Ce n’est pas un conseil juridique.',
          },
          {
            q: 'Qui édite Biscotti ?',
            a: 'La notice de licence cite Steve Cosman et le site « Steve », ancien ingénieur d’Apple selon le site ; aucune société, adresse ni pays n’a été trouvé, donc l’annuaire n’affiche pas de drapeau.',
          },
          {
            q: 'Quelle est la dernière version de Biscotti ?',
            a: 'La dernière version sur GitHub est la [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0), publiée le 14 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Biscotti est un enregistreur Mac natif régulièrement mis à jour qui, selon son éditeur, garde enregistrement, transcription et résumés sur votre ordinateur et ne coûte rien. En face : Apple Silicon et macOS 15 sont obligatoires, la licence interdit les produits concurrents, il n’existe pas de page de confidentialité, les tailles de modèles manquent et toutes les affirmations de précision et de confidentialité viennent de l’éditeur. Vérifiez les règles de consentement pour enregistrer des appels, puis essayez-le sur une réunion non sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Biscotti](https://biscottiapp.com) — fonctions, FAQ et prérequis, lus le 26 décembre 2026.',
          '[Biscotti sur GitHub](https://github.com/scosman/Biscotti) — README et version v1.2.0.',
          '[Licence de Biscotti](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — texte de la PolyForm Perimeter 1.0.1.',
          '[Guide MCP de Biscotti](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — serveur local et note de confidentialité.',
          '[Tickets de Biscotti](https://github.com/scosman/Biscotti/issues) — signalements d’utilisateurs ouverts.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Meetily Review](/fr/power-local-llm/meetily-review) — un assistant de réunion local pour Mac, Windows et Linux.',
          '[MacWhisper Review](/fr/power-local-llm/macwhisper-review) — une application de transcription Mac basée sur Whisper.',
          '[Meeting Transcriber Review](/fr/power-local-llm/meeting-transcriber-review) — une application Mac de transcription de réunions.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscottiレビュー：競合禁止ライセンスの無料Mac録音アプリ',
    seoTitle: 'Biscottiレビュー：無料Mac録音アプリの条件を確認',
    intro: 'BiscottiはApple Silicon搭載Mac向けの無料の会議レコーダーで、開発元によれば、ローカルAIでアカウント不要のまま通話を文字起こしし要約します。このレビューは2026年12月26日に確認した公式サイト、GitHubのREADME、ライセンス、リリースノートに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Biscottiはローカルで文字起こしする無料のMac会議レコーダーですが、Apple SiliconとmacOS 15が必須で、PolyForm Perimeterライセンスには競合禁止条項があります。',
    twitterDescription: 'Biscottiはローカルで文字起こしする無料のMac会議レコーダーですが、Apple SiliconとmacOS 15が必須で、PolyForm Perimeterライセンスには競合禁止条項があります。',
    audience: 'BiscottiがMac上で実際に動くのか、必要な環境、ソース公開型ライセンスの制限、開発元が確認していない点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti レビュー',
    targetKeywords: [
      'biscotti レビュー',
      'biscotti アプリ',
      'biscotti 会議 録音',
      'biscottiapp.com',
      'biscotti mac 文字起こし',
      'biscotti polyform perimeter ライセンス',
      'biscotti ローカルAI 議事録',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti（バージョン1.2.0、2026年12月14日公開）はApple SiliconでmacOS 15以降のMac向けの無料の会議レコーダーで、開発元によれば録音、文字起こし、要約はすべてMac上で実行されます。** ライセンスのPolyForm Perimeterはオープンソースではなくソース公開型で、競合製品を提供することを禁じています。',
    quickAnswerTop: {
      ja: {
        question: 'BiscottiはAIをMac上で実行しますか？',
        answer: '開発元によれば実行します。文字起こしにはデバイス上のエンジン（Cohere Transcribe、Parakeet、Apple Speech、Whisper）を使い、要約にはllama.cpp上のGoogle Gemma 4モデルを使い、音声と文字起こしはアップロードされません。モデルは先にダウンロードする必要があるため、オフライン利用はその後です。',
        bullets: [
          'Apple SiliconのMacとmacOS 15以降が必要で、開発元はRAM 16 GBを推奨しています。',
          'サイトによると無料でアカウント不要、ライセンスはPolyForm Perimeter 1.0.1です。',
          '任意のローカルMCPサーバーで、Claude DesktopやLM Studioなどのアプリが会議を読み取れます。',
          'サイトに独立したプライバシーポリシーのページはなく、記述はFAQとREADMEにあります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Biscottiを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Biscottiとは',
        anchor: 'what-is-biscotti',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscottiはマイクとシステム音声を録音し、お使いのPC上のモデルで話者付きの文字起こしと要約を作るネイティブのMacアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'ディスクイメージをダウンロードし、マイク、システム音声、カレンダーの許可を与え、音声モデルを選ぶと、開発元によればボットとして参加せずに通話を録音して要約します。',
          },
        ],
        items: [
          'メンテナンス：バージョン1.2.0は2026年12月14日に公開され、2026年9月1日以降の4リリースの最新です。リポジトリは2026年6月5日に作成されており、更新停止の警告は出ていません。',
          '必要環境：Apple Silicon（M1以降）、macOS 15以降、RAM 16 GB推奨。WindowsやLinux向けのビルドはありません。',
          'ライセンス：PolyForm Perimeter 1.0.1で、サイトはソース公開型と説明しており、競合製品の提供を禁じています。',
          '開発元：ライセンス表記はSteve Cosman氏、サイトは「Steve」とあり、会社・住所・国は見つからなかったため国旗は表示していません。',
          '根拠：2026年12月26日に確認した公式サイト、README、ライセンス、リリースノート、公開中のissue。実機テストは行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはBiscottiをインストール・実行・計測していません。以下の精度、速度、プライバシーに関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Biscottiを入れる前に',
        content: '**Biscottiは新しいMacでしか動かず、ライセンスは競合製品を制限しているため、まずハードウェアとライセンスを確認してください。**',
        items: [
          'トップページで目立たない点：[ライセンス](https://github.com/scosman/Biscotti/blob/main/LICENSE.md)はPolyForm Perimeter 1.0.1で、Biscottiと競合する製品の提供を禁じています。READMEにはHomebrewでのインストールも記載されています。',
          '既知の制限：Apple SiliconとmacOS 15が必要で、macOS 14対応の要望が[GitHub](https://github.com/scosman/Biscotti/issues)で未対応のまま残っており、起動や権限の問題をユーザーが報告したissueも公開中です。',
          '注意点：通話の録音は多くの地域で他の参加者の同意が必要になり、開発元によればボットは参加せず他の参加者には通知されません。これは法的助言ではありません。MCPで接続したクラウドアプリは、読み取った内容をそのアプリの提供元に送ります。',
          '代替：[Meetily](/ja/power-local-llm/meetily-review)、[MacWhisper](/ja/power-local-llm/macwhisper-review)、[Meeting Transcriber](/ja/power-local-llm/meeting-transcriber-review)。',
          'このページで補う点：必要環境、ライセンス、データの流れを1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはBiscottiをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'Biscottiとは',
        content: [
          '**BiscottiはマイクとMacのシステム音声を取り込むネイティブのmacOSアプリで、会議にボットを入れずにZoom、Teams、Meet、FaceTime、Slackの通話や対面の会話を録音できます。** サイトによると、声で話者を識別し、アクション項目付きの要約を作り、カレンダーに基づいて録音開始を提案し、ノートをObsidian、Bear、メモに送れます。',
          'プロジェクトは[biscottiapp.com](https://biscottiapp.com)とGitHubの[scosman/Biscotti](https://github.com/scosman/Biscotti)で公開されています。サイトは開発者を「元Appleエンジニアのスティーブ」としか記しておらず、ライセンス表記にはSteve Cosman氏の名前があります。会社名は出ていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**BiscottiはGitHub Releasesからディスクイメージとして入手するか、Homebrewでインストールします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac、直接ダウンロード',
            '入手方法': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            '項目': 'Mac、Homebrew',
            '入手方法': '`brew install biscotti`（READMEによる）',
          },
          {
            '項目': 'Windows、Linux、iOS',
            '入手方法': '記載なし',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '独立ページなし。サイトのFAQを参照',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: '確認したバージョン：1.2.0。GitHubのリリースページによると2026年12月14日公開で、確認時点で最新のアップストリーム更新です。ディスクイメージはリリースのアセット情報で約31 MBで、音声・要約モデルは別途ダウンロードされ、そのサイズは記載されていません。サイトは無料でアカウント不要としています。PromptQuorumはファイルをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**BiscottiにはApple SiliconのMacとmacOS 15（Sequoia）以降が必要で、開発元はRAM 16 GBを推奨しています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'コンピューター',
            '情報源の記載': 'Apple Silicon（M1以降）のMac',
          },
          {
            '項目': 'OS',
            '情報源の記載': 'macOS 15以降。Apple SpeechはmacOS 26が必要',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '16 GB推奨',
          },
          {
            '項目': '権限',
            '情報源の記載': 'マイク、システム音声、カレンダー',
          },
          {
            '項目': 'モデル',
            '情報源の記載': '先にダウンロード。サイズは記載なし',
          },
          {
            '項目': '要約モデル',
            '情報源の記載': 'llama.cpp上のGemma 4 12B、E4B、E2B',
          },
        ],
        note: '記載された必要環境からIntel Macは非対応と読み取れます。お使いのMacでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてサイト、README、リリースノートの記載で、テストはしていません。**',
        ],
        items: [
          '**録音。** 任意の会議アプリからマイクとシステム音声を別チャンネルで取り込み、既存の音声・動画ファイルも取り込めます。',
          '**文字起こし。** Cohere Transcribe 2.0 Nano、NVIDIA Parakeet TDT Ultra、Apple Speech、Whisper V3 Turboの4エンジンがあり、アプリがMacに合うものを推奨します。',
          '**話者。** SpeakerKit経由のPyannoteで話者を分離し、過去の会議の声紋と照合します。',
          '**要約。** llama.cpp上のGoogle Gemma 4モデルで要約、アクション項目、タイトルを作成します。',
          '**ノートと書き出し。** 時点に紐づくMarkdownノート、クリップボード、Obsidian、Bear、メモへのワンクリック送信、CSV書き出し。',
          '**MCP。** 既定でオフの任意のローカルサーバーで、Claude Desktop、ChatGPT、LM Studioなどのアプリが会議を検索できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**サイトによると、録音、文字起こし、AIはすべてMac上で動き、音声と文字起こしはアップロードされず、モデルのダウンロード後はオフラインで動作します。** 会議の検出は、音声ストリームを聞かずにどのアプリが音を出しているかを監視するもので、録音は録音ボタンを押したときだけ始まります。',
          'MCPガイドによると、MCPサーバーはローカルアドレスにのみ待ち受け、オンの間はMac上のどのアプリでも会議を読めます。接続したクラウドアプリは読み取った内容をそのアプリの提供元に送り、カレンダーのデータはAppleカレンダーに接続したプロバイダーから届きます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査の結果ではありません。PromptQuorumはソースコードを詳細には読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple SiliconのMacユーザー**で、サブスクやボットなしで会議の文字起こしと要約が欲しい方。',
          '**Obsidian、Bear、メモにノートを保存している方**で、ワンクリックで渡したい方。',
          '**Claude DesktopやLM Studioのユーザー**で、ローカルのMCPサーバー経由で過去の会議を検索したい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** 「単語誤りが46%少ない」「16倍高速」という数値は開発元自身のテストによるもので、PromptQuorumは測定していません。',
          '**プライバシーの説明。** ローカルのみという主張は、コードやネットワーク通信と照合しておらず、プライバシーポリシーのページも見つかりませんでした。',
          '**モデルのサイズ。** 音声モデルとGemmaモデルのダウンロードサイズやディスク使用量は記載されていません。',
          '**安定性。** 公開中のissueには、起動、権限、音声の問題がユーザーから報告されていますが、PromptQuorumは再現していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格 / ライセンス': 'フリーミアム / MIT',
            '主な違い': 'Ollamaで要約するローカル会議アシスタント',
          },
          {
            'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '対応OS': 'Mac、iPhone',
            '価格 / ライセンス': 'フリーミアム / プロプライエタリ',
            '主な違い': 'Whisperベースの文字起こしMacアプリ',
          },
          {
            'アプリ': '[Meeting Transcriber](/ja/power-local-llm/meeting-transcriber-review)',
            '対応OS': 'Mac',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'ローカル文字起こし。標準の要約はクラウドCLI',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応OSは各アプリの公式ページで確認してください。いずれもBiscottiとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Biscottiは無料ですか？',
            a: 'サイトによると、無料でアカウント、サブスク、有料プランへの誘導はなく、ライセンスはオープンソースではなくソース公開型です。',
          },
          {
            q: 'Biscottiはオフラインで動きますか？',
            a: 'サイトによると、モデルのダウンロード後は完全にオフラインで動作します。PromptQuorumはネットワークなしでは試していません。',
          },
          {
            q: 'Biscottiを仕事で使えますか？',
            a: 'PolyForm Perimeterライセンスは、Biscottiと競合する製品を第三者に提供する場合を除き、あらゆる目的を認めています。頼る前にライセンス本文を読んでください。これは法的助言ではありません。',
          },
          {
            q: 'Biscottiは誰が作っていますか？',
            a: 'ライセンス表記はSteve Cosman氏、サイトは「Steve」（サイトによると元Appleエンジニア）とあり、会社・住所・国は見つからなかったため、ディレクトリには国旗を表示していません。',
          },
          {
            q: 'Biscottiの最新バージョンは？',
            a: 'GitHubの最新リリースは[v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0)で、2026年12月14日に公開されました。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Biscottiは活発に更新されているネイティブのMacレコーダーで、開発元によれば録音、文字起こし、要約をお使いのPC上に留め、無料です。一方で、Apple SiliconとmacOS 15が必須で、ライセンスは競合製品を禁じ、プライバシーポリシーのページはなく、モデルサイズも不明で、精度やプライバシーの説明はすべて開発元のものです。通話録音の同意ルールを確認したうえで、機密性の低い会議から試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Biscottiの公式サイト](https://biscottiapp.com) — 機能、FAQ、必要環境。2026年12月26日に確認。',
          '[GitHubのBiscotti](https://github.com/scosman/Biscotti) — READMEとリリースv1.2.0。',
          '[Biscottiのライセンス](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — PolyForm Perimeter 1.0.1の本文。',
          '[BiscottiのMCPガイド](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — ローカルサーバーとプライバシーの注記。',
          '[Biscottiのissue](https://github.com/scosman/Biscotti/issues) — 公開中のユーザー報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Meetilyレビュー](/ja/power-local-llm/meetily-review) — Mac、Windows、Linux向けのローカル会議アシスタント。',
          '[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — WhisperベースのMac用文字起こしアプリ。',
          '[Meeting Transcriberレビュー](/ja/power-local-llm/meeting-transcriber-review) — Mac向けの会議文字起こしアプリ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscotti Review: gravador gratuito para Mac com licença anticoncorrência',
    seoTitle: 'Biscotti Review: gravador de Mac grátis, licença rígida',
    intro: 'O Biscotti é um gravador de reuniões gratuito para Macs com Apple Silicon que, segundo o desenvolvedor, transcreve e resume chamadas com IA local e sem conta. Esta análise se baseia no site, no README do GitHub, na licença e nas notas de versão, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Biscotti é um gravador de reuniões grátis para Mac com transcrições locais. Exige Apple Silicon e macOS 15, e a licença proíbe concorrência.',
    twitterDescription: 'O Biscotti é um gravador de reuniões grátis para Mac com transcrições locais. Exige Apple Silicon e macOS 15, e a licença proíbe concorrência.',
    audience: 'Leitores que querem saber se o Biscotti roda de fato no Mac, o que ele exige, o que sua licença de código disponível restringe e o que o desenvolvedor deixa sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti review',
    targetKeywords: [
      'biscotti análise',
      'biscotti app',
      'biscotti gravador de reuniões',
      'biscottiapp.com',
      'biscotti transcrição mac',
      'biscotti licença polyform perimeter',
      'biscotti notas de reunião com ia local',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Biscotti (versão 1.2.0, lançada em 14 de dezembro de 2026) é um gravador de reuniões gratuito para Macs com Apple Silicon e macOS 15 ou posterior; segundo o desenvolvedor, gravação, transcrição e resumos rodam no Mac.** A licença PolyForm Perimeter é de código disponível, não de código aberto, e proíbe oferecer um produto concorrente.',
    quickAnswerTop: {
      pt: {
        question: 'O Biscotti roda sua IA no Mac?',
        answer: 'Segundo o desenvolvedor, sim: a transcrição usa motores no dispositivo (Cohere Transcribe, Parakeet, Apple Speech ou Whisper), os resumos usam modelos Google Gemma 4 com llama.cpp, e o áudio e as transcrições nunca são enviados. Os modelos precisam ser baixados antes, então o uso offline só vale depois disso.',
        bullets: [
          'Exige um Mac com Apple Silicon e macOS 15 ou posterior; o desenvolvedor recomenda 16 GB de RAM.',
          'É gratuito e sem conta segundo o site; a licença é PolyForm Perimeter 1.0.1.',
          'Um servidor MCP local opcional deixa aplicativos como Claude Desktop ou LM Studio lerem suas reuniões.',
          'O site não indica página de privacidade; as declarações estão no FAQ e no README.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar o Biscotti',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Biscotti?',
        anchor: 'what-is-biscotti',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Biscotti é um aplicativo nativo para Mac que grava o microfone e o áudio do sistema e gera transcrições com falantes identificados e resumos com modelos no seu computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa uma imagem de disco, concede permissões de microfone, áudio do sistema e calendário, escolhe um modelo de voz, e o Biscotti grava e resume as chamadas, segundo o desenvolvedor sem entrar na reunião como bot.',
          },
        ],
        items: [
          'Manutenção: a versão 1.2.0 foi lançada em 14 de dezembro de 2026, a mais recente de quatro versões desde 1º de setembro de 2026; o repositório é de 5 de junho de 2026; sem aviso de projeto abandonado.',
          'Requisitos: Apple Silicon (M1 ou posterior), macOS 15 ou posterior, 16 GB de RAM recomendados; não há versão para Windows nem Linux.',
          'Licença: PolyForm Perimeter 1.0.1, que o site chama de código disponível e que proíbe oferecer um produto concorrente.',
          'Desenvolvedor: o aviso da licença cita Steve Cosman e o site “Steve”; não se encontrou empresa, endereço nem país, então não há bandeira.',
          'Base: site, README, licença, notas de versão e issues abertas, lidos em 26 de dezembro de 2026, sem testes práticos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Biscotti. As afirmações de precisão, velocidade e privacidade abaixo são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Biscotti',
        content: '**O Biscotti só roda em Macs recentes e sua licença limita produtos concorrentes; confira primeiro o hardware e a licença.**',
        items: [
          'O que a página inicial não destaca: a [licença](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) é PolyForm Perimeter 1.0.1, que proíbe oferecer um produto que concorra com o Biscotti, e o README também oferece instalação pelo Homebrew.',
          'Limites conhecidos: exige Apple Silicon e macOS 15, há um pedido aberto de suporte ao macOS 14 no [GitHub](https://github.com/scosman/Biscotti/issues), e as issues abertas incluem problemas de inicialização e permissões descritos por usuários.',
          'Cuidado: gravar chamadas exige em muitos lugares o consentimento dos outros participantes, e segundo o desenvolvedor nenhum bot entra e os demais não são avisados; isto não é aconselhamento jurídico. Um aplicativo na nuvem conectado por MCP envia o que lê ao seu próprio provedor.',
          'Alternativas: [Meetily](/pt/power-local-llm/meetily-review), [MacWhisper](/pt/power-local-llm/macwhisper-review) ou [Meeting Transcriber](/pt/power-local-llm/meeting-transcriber-review).',
          'O que esta página acrescenta: requisitos, licença e fluxo de dados num só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Biscotti.',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'O que é o Biscotti?',
        content: [
          '**O Biscotti é um aplicativo nativo do macOS que captura seu microfone e o áudio do sistema do Mac, podendo gravar chamadas de Zoom, Teams, Meet, FaceTime ou Slack, e conversas presenciais, sem bot na reunião.** Segundo o site, ele identifica os falantes pela voz, escreve resumos com tarefas, sugere iniciar a gravação com base no calendário e envia as notas para Obsidian, Bear ou Notas.',
          'O projeto é publicado em [biscottiapp.com](https://biscottiapp.com) e no GitHub como [scosman/Biscotti](https://github.com/scosman/Biscotti). O site cita o desenvolvedor apenas como “Steve, um ex-engenheiro da Apple” e o aviso da licença cita Steve Cosman; nenhuma empresa é citada.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Biscotti é baixado como imagem de disco no GitHub Releases ou instalado com o Homebrew.**',
        ],
        columns: [
          'Opção',
          'Onde obter',
        ],
        rows: [
          {
            'Opção': 'Mac, download direto',
            'Onde obter': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            'Opção': 'Mac, Homebrew',
            'Onde obter': '`brew install biscotti` (segundo o README)',
          },
          {
            'Opção': 'Windows, Linux, iOS',
            'Onde obter': 'Nenhuma versão listada',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Onde obter': 'Sem página própria; veja o FAQ do site',
          },
          {
            'Opção': 'Código-fonte',
            'Onde obter': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: 'Versão analisada: 1.2.0, lançada em 14 de dezembro de 2026 segundo a página de releases do GitHub, a atualização mais recente do projeto no momento da conferência. A imagem de disco tem cerca de 31 MB segundo o arquivo da versão; os modelos de voz e de resumo são baixados à parte e seus tamanhos não são informados. O site diz que é gratuito e sem conta; a PromptQuorum não baixou nem executou o arquivo.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Biscotti exige um Mac com Apple Silicon e macOS 15 (Sequoia) ou posterior, e o desenvolvedor recomenda 16 GB de RAM.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Computador',
            'O que dizem as fontes': 'Mac com Apple Silicon (M1 ou posterior)',
          },
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'macOS 15 ou posterior; Apple Speech exige macOS 26',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': '16 GB recomendados',
          },
          {
            Item: 'Permissões',
            'O que dizem as fontes': 'Microfone, áudio do sistema, calendário',
          },
          {
            Item: 'Modelos',
            'O que dizem as fontes': 'Baixados antes; tamanhos não informados',
          },
          {
            Item: 'Modelos de resumo',
            'O que dizem as fontes': 'Gemma 4 12B, E4B ou E2B no llama.cpp',
          },
        ],
        note: 'Macs com Intel não são suportados segundo os requisitos informados; a velocidade no seu Mac é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site, do README ou das notas de versão; nenhum foi testado.**',
        ],
        items: [
          '**Gravação.** Captura microfone e áudio do sistema em canais separados de qualquer aplicativo de reunião, e importa arquivos de áudio ou vídeo existentes.',
          '**Transcrição.** Quatro motores: Cohere Transcribe 2.0 Nano, NVIDIA Parakeet TDT Ultra, Apple Speech e Whisper V3 Turbo, e o aplicativo recomenda um para o seu Mac.',
          '**Falantes.** Separação de vozes com Pyannote via SpeakerKit, comparada com impressões de voz de reuniões anteriores.',
          '**Resumos.** Resumos, tarefas e títulos com modelos Google Gemma 4 no llama.cpp.',
          '**Notas e exportação.** Notas em Markdown ligadas aos momentos, envio com um clique para a área de transferência, Obsidian, Bear ou Notas, e exportação em CSV.',
          '**MCP.** Um servidor local opcional, desligado por padrão, que aplicativos como Claude Desktop, ChatGPT ou LM Studio podem usar para buscar nas suas reuniões.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o site, gravação, transcrição e IA rodam no seu Mac, áudio e transcrições nunca são enviados, e o aplicativo funciona offline depois que os modelos são baixados.** A detecção de reuniões observa quais aplicativos tocam áudio sem escutar os fluxos, e só se grava ao clicar em gravar.',
          'Segundo o guia de MCP, o servidor MCP escuta apenas localmente, e qualquer aplicativo do Mac pode ler suas reuniões enquanto ele estiver ligado. Um aplicativo na nuvem conectado envia o que lê ao seu próprio provedor, e os dados de calendário chegam pelo Calendário da Apple a partir dos provedores que você conectou lá.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não leu o código-fonte em detalhe nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Mac com Apple Silicon** que querem transcrições e resumos de reuniões sem assinatura nem bot.',
          '**Quem guarda notas no Obsidian, Bear ou Notas** e quer enviá-las com um clique.',
          '**Usuários de Claude Desktop ou LM Studio** que querem buscar em reuniões passadas por um servidor MCP local.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** Os números “46% menos erros de palavras” e “16 vezes mais rápido” vêm de testes do próprio desenvolvedor; a PromptQuorum não fez nenhum.',
          '**Declarações de privacidade.** As afirmações de processamento somente local não foram conferidas com o código nem com o tráfego de rede, e não se encontrou página de privacidade.',
          '**Tamanho dos modelos.** O tamanho do download e o espaço em disco dos modelos de voz e Gemma não são informados.',
          '**Estabilidade.** As issues abertas descrevem problemas de inicialização, permissões e áudio de usuários; a PromptQuorum não os reproduziu.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Meetily](/pt/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença principal': 'Assistente de reuniões local com resumos do Ollama',
          },
          {
            App: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone',
            'Preço / licença': 'Freemium / proprietária',
            'Diferença principal': 'Aplicativo de transcrição para Mac baseado no Whisper',
          },
          {
            App: '[Meeting Transcriber](/pt/power-local-llm/meeting-transcriber-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Transcrição local; resumo padrão usa uma CLI na nuvem',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Biscotti.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Biscotti é gratuito?',
            a: 'Segundo o site, é gratuito, sem conta, sem assinatura e sem extras pagos, e a licença é de código disponível, não de código aberto.',
          },
          {
            q: 'O Biscotti funciona sem internet?',
            a: 'Segundo o site, funciona totalmente offline depois de baixar os modelos. A PromptQuorum não o testou sem rede.',
          },
          {
            q: 'Posso usar o Biscotti no trabalho?',
            a: 'A licença PolyForm Perimeter permite qualquer finalidade, exceto oferecer a terceiros um produto que concorra com o Biscotti; leia o texto da licença antes de confiar nisso. Isto não é aconselhamento jurídico.',
          },
          {
            q: 'Quem faz o Biscotti?',
            a: 'O aviso da licença cita Steve Cosman e o site “Steve”, ex-engenheiro da Apple segundo o site; não se encontrou empresa, endereço nem país, então o diretório não mostra bandeira.',
          },
          {
            q: 'Qual é a versão mais recente do Biscotti?',
            a: 'A versão mais recente no GitHub é a [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0), lançada em 14 de dezembro de 2026. Conferido em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Biscotti é um gravador nativo para Mac com atualizações recentes que, segundo o desenvolvedor, mantém gravação, transcrição e resumos no seu computador e não custa nada. Em contrapartida, exige Apple Silicon e macOS 15, sua licença proíbe produtos concorrentes, não há página de privacidade, faltam os tamanhos dos modelos e todas as afirmações de precisão e privacidade são do desenvolvedor. Confira as regras de consentimento para gravar chamadas e depois teste numa reunião sem dados sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Biscotti](https://biscottiapp.com) — recursos, FAQ e requisitos, lidos em 26 de dezembro de 2026.',
          '[Biscotti no GitHub](https://github.com/scosman/Biscotti) — README e versão v1.2.0.',
          '[Licença do Biscotti](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — texto da PolyForm Perimeter 1.0.1.',
          '[Guia de MCP do Biscotti](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — servidor local e nota de privacidade.',
          '[Issues do Biscotti](https://github.com/scosman/Biscotti/issues) — relatos abertos de usuários.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Meetily Review](/pt/power-local-llm/meetily-review) — um assistente de reuniões local para Mac, Windows e Linux.',
          '[MacWhisper Review](/pt/power-local-llm/macwhisper-review) — um aplicativo de transcrição para Mac baseado no Whisper.',
          '[Meeting Transcriber Review](/pt/power-local-llm/meeting-transcriber-review) — um aplicativo para Mac de transcrição de reuniões.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة Biscotti: مسجّل مجاني لنظام Mac بترخيص يمنع المنافسة',
    seoTitle: 'مراجعة Biscotti: مسجّل Mac مجاني وترخيص يمنع المنافسة',
    intro: 'Biscotti مسجّل اجتماعات مجاني لأجهزة Mac بمعالجات Apple Silicon يقوم، بحسب مطوّره، بنسخ المكالمات وتلخيصها بذكاء اصطناعي محلي ودون حساب. تعتمد هذه المراجعة على موقعه وملف README على GitHub والترخيص وملاحظات الإصدار التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'Biscotti مسجّل اجتماعات مجاني لنظام Mac ينسخ الصوت محليًا، لكنه يحتاج Apple Silicon وmacOS 15، وترخيص PolyForm Perimeter فيه بند يمنع المنافسة.',
    twitterDescription: 'Biscotti مسجّل اجتماعات مجاني لنظام Mac ينسخ الصوت محليًا، لكنه يحتاج Apple Silicon وmacOS 15، وترخيص PolyForm Perimeter فيه بند يمنع المنافسة.',
    audience: 'قراء يريدون معرفة هل يعمل Biscotti فعلًا على جهاز Mac، وما الذي يتطلبه، وما الذي يقيّده ترخيصه المتاح المصدر، وما الذي يتركه المطوّر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Biscotti',
    targetKeywords: [
      'مراجعة biscotti',
      'تطبيق biscotti',
      'biscotti تسجيل اجتماعات',
      'biscottiapp.com',
      'biscotti نسخ صوتي mac',
      'ترخيص biscotti polyform perimeter',
      'biscotti ملاحظات اجتماعات بالذكاء الاصطناعي المحلي',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti (الإصدار 1.2.0، نُشر في 14 ديسمبر 2026) مسجّل اجتماعات مجاني لأجهزة Mac بمعالج Apple Silicon ونظام macOS 15 أو أحدث؛ وبحسب مطوّره تعمل ميزات التسجيل والنسخ والتلخيص كلها على جهاز Mac.** ترخيصه PolyForm Perimeter متاح المصدر وليس مفتوح المصدر، ويمنع تقديم منتج منافس.',
    quickAnswerTop: {
      ar: {
        question: 'هل يشغّل Biscotti الذكاء الاصطناعي على جهاز Mac؟',
        answer: 'بحسب مطوّره نعم: يستخدم النسخ محركات على الجهاز (Cohere Transcribe وParakeet وApple Speech وWhisper)، وتستخدم الملخصات نماذج Google Gemma 4 على llama.cpp، ولا يُرفع الصوت ولا النصوص المنسوخة. يجب تنزيل النماذج أولًا، لذا لا يصح الاستخدام دون اتصال إلا بعد ذلك.',
        bullets: [
          'يحتاج جهاز Mac بمعالج Apple Silicon ونظام macOS 15 أو أحدث، ويوصي المطوّر بذاكرة 16 GB.',
          'بحسب الموقع هو مجاني وبلا حساب؛ والترخيص PolyForm Perimeter 1.0.1.',
          'يتيح خادم MCP محلي اختياري لتطبيقات مثل Claude Desktop أو LM Studio قراءة اجتماعاتك.',
          'لا يذكر الموقع صفحة خصوصية مستقلة؛ وتوجد تصريحاته في الأسئلة الشائعة وملف README.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت Biscotti',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Biscotti؟',
        anchor: 'what-is-biscotti',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscotti تطبيق أصلي لنظام Mac يسجّل الميكروفون وصوت النظام ثم ينتج نصوصًا منسوخة بتمييز المتحدثين وملخصات بنماذج على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل صورة قرص، وتمنح أذونات الميكروفون وصوت النظام والتقويم، وتختار نموذج صوت، فيسجّل Biscotti المكالمات ويلخّصها، وبحسب المطوّر دون الانضمام إليها كروبوت.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.2.0 في 14 ديسمبر 2026 وهو أحدث أربعة إصدارات منذ 1 سبتمبر 2026؛ وأُنشئ المستودع في 5 يونيو 2026؛ ولا ينطبق تحذير المشروع المتوقف.',
          'المتطلبات: Apple Silicon (M1 أو أحدث) وmacOS 15 أو أحدث وذاكرة 16 GB موصى بها؛ ولا توجد نسخة لـ Windows أو Linux.',
          'الترخيص: PolyForm Perimeter 1.0.1 ويصفه الموقع بأنه متاح المصدر، ويمنع تقديم منتج منافس.',
          'المطوّر: يذكر إشعار الترخيص Steve Cosman ويذكر الموقع «Steve»؛ ولم يُعثر على شركة أو عنوان أو دولة، لذا لا يُعرض علم.',
          'الأساس: الموقع وREADME والترخيص وملاحظات الإصدار والمشكلات المفتوحة التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Biscotti ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن الدقة والسرعة والخصوصية هو كلام المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Biscotti',
        content: '**يعمل Biscotti على أجهزة Mac الحديثة فقط ويقيّد ترخيصه المنتجات المنافسة، فتحقق أولًا من العتاد والترخيص.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: [الترخيص](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) هو PolyForm Perimeter 1.0.1 ويمنع تقديم منتج ينافس Biscotti، كما يذكر README التثبيت عبر Homebrew.',
          'حدود معروفة: يحتاج Apple Silicon وmacOS 15، وطلب دعم macOS 14 مفتوح على [GitHub](https://github.com/scosman/Biscotti/issues)، وتتضمن المشكلات المفتوحة مشاكل تشغيل وأذونات ذكرها مستخدمون.',
          'احذر: تسجيل المكالمات يتطلب في أماكن كثيرة موافقة بقية المشاركين، وبحسب المطوّر لا ينضم أي روبوت ولا يُبلَّغ الآخرون؛ وهذا ليس استشارة قانونية. وأي تطبيق سحابي متصل عبر MCP يرسل ما يقرأه إلى مزوّده.',
          'بدائل: [Meetily](/ar/power-local-llm/meetily-review) أو [MacWhisper](/ar/power-local-llm/macwhisper-review) أو [Meeting Transcriber](/ar/power-local-llm/meeting-transcriber-review).',
          'ما تضيفه هذه الصفحة: المتطلبات والترخيص وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Biscotti ولم تختبره.',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'ما هو Biscotti؟',
        content: [
          '**Biscotti تطبيق macOS أصلي يلتقط الميكروفون وصوت النظام في Mac، فيستطيع تسجيل مكالمات Zoom وTeams وMeet وFaceTime وSlack والحوارات الحضورية دون روبوت في الاجتماع.** بحسب الموقع يميّز المتحدثين بالصوت، ويكتب ملخصات بمهام متابعة، ويقترح بدء التسجيل اعتمادًا على التقويم، ويرسل الملاحظات إلى Obsidian أو Bear أو Notes.',
          'يُنشر المشروع على [biscottiapp.com](https://biscottiapp.com) وعلى GitHub باسم [scosman/Biscotti](https://github.com/scosman/Biscotti). يذكر الموقع المطوّر فقط بوصفه «Steve، مهندس سابق في Apple»، ويذكر إشعار الترخيص Steve Cosman؛ ولا تُذكر أي شركة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Biscotti كصورة قرص من GitHub Releases أو يُثبَّت عبر Homebrew.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac، تنزيل مباشر',
            'كيف تحصل عليه': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            'الخيار': 'Mac، Homebrew',
            'كيف تحصل عليه': '`brew install biscotti` (بحسب README)',
          },
          {
            'الخيار': 'Windows وLinux وiOS',
            'كيف تحصل عليه': 'لا توجد نسخة مذكورة',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيف تحصل عليه': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': 'لا صفحة مستقلة؛ انظر الأسئلة الشائعة في الموقع',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: 'الإصدار المراجَع: 1.2.0، نُشر في 14 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهو أحدث تحديث من المشروع وقت التحقق. حجم صورة القرص نحو 31 MB بحسب ملف الإصدار؛ وتُنزَّل نماذج الصوت والتلخيص منفصلة وأحجامها غير مذكورة. يقول الموقع إنه مجاني وبلا حساب؛ ولم تنزّل PromptQuorum الملف ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Biscotti إلى جهاز Mac بمعالج Apple Silicon ونظام macOS 15 (Sequoia) أو أحدث، ويوصي المطوّر بذاكرة 16 GB.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'الجهاز',
            'ما تقوله المصادر': 'Mac بمعالج Apple Silicon (M1 أو أحدث)',
          },
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS 15 أو أحدث؛ Apple Speech يحتاج macOS 26',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': '16 GB موصى بها',
          },
          {
            'البند': 'الأذونات',
            'ما تقوله المصادر': 'الميكروفون وصوت النظام والتقويم',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'تُنزَّل أولًا؛ الأحجام غير مذكورة',
          },
          {
            'البند': 'نماذج التلخيص',
            'ما تقوله المصادر': 'Gemma 4 12B أو E4B أو E2B على llama.cpp',
          },
        ],
        note: 'أجهزة Mac بمعالجات Intel غير مدعومة بحسب المتطلبات المذكورة؛ والسرعة على جهازك مجهولة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من الموقع أو README أو ملاحظات الإصدار؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**التسجيل.** يلتقط الميكروفون وصوت النظام في قناتين منفصلتين من أي تطبيق اجتماعات، ويستورد ملفات صوت أو فيديو موجودة.',
          '**النسخ الصوتي.** أربعة محركات: Cohere Transcribe 2.0 Nano وNVIDIA Parakeet TDT Ultra وApple Speech وWhisper V3 Turbo، ويوصي التطبيق بأحدها لجهازك.',
          '**المتحدثون.** فصل المتحدثين بـ Pyannote عبر SpeakerKit ومطابقتهم ببصمات صوت من اجتماعاتك السابقة.',
          '**الملخصات.** ملخصات ومهام وعناوين بنماذج Google Gemma 4 على llama.cpp.',
          '**الملاحظات والتصدير.** ملاحظات Markdown مرتبطة باللحظات، وإرسال بنقرة إلى الحافظة أو Obsidian أو Bear أو Notes، وتصدير CSV.',
          '**MCP.** خادم محلي اختياري مغلق افتراضيًا، تستطيع تطبيقات مثل Claude Desktop وChatGPT وLM Studio استخدامه للبحث في اجتماعاتك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب الموقع، يعمل التسجيل والنسخ والذكاء الاصطناعي على جهاز Mac، ولا يُرفع الصوت ولا النصوص المنسوخة، ويعمل التطبيق دون اتصال بعد تنزيل النماذج.** يراقب اكتشاف الاجتماعات أي التطبيقات تشغّل صوتًا دون الاستماع إلى التدفقات، ولا يبدأ التسجيل إلا بنقرك على تسجيل.',
          'بحسب دليل MCP، يستمع خادم MCP على العنوان المحلي فقط، ويستطيع أي تطبيق على Mac قراءة اجتماعاتك ما دام مفعّلًا. ويرسل أي تطبيق سحابي متصل ما يقرأه إلى مزوّده، وتصل بيانات التقويم عبر تقويم Apple من المزوّدين الذين ربطتهم هناك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بتعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac بمعالج Apple Silicon** الذين يريدون نصوصًا وملخصات اجتماعات دون اشتراك ودون روبوت.',
          '**من يحتفظون بملاحظاتهم في Obsidian أو Bear أو Notes** ويريدون نقلها بنقرة.',
          '**مستخدمو Claude Desktop أو LM Studio** الذين يريدون البحث في اجتماعات سابقة عبر خادم MCP محلي.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** أرقام «أخطاء كلمات أقل بنسبة 46%» و«أسرع 16 مرة» جاءت من اختبارات المطوّر نفسه؛ ولم تجرِ PromptQuorum أيًّا منها.',
          '**ادعاءات الخصوصية.** لم يُتحقق من ادعاء المعالجة المحلية فقط مقابل الشيفرة أو حركة الشبكة، ولم تُوجد صفحة سياسة خصوصية.',
          '**أحجام النماذج.** حجم التنزيل ومساحة القرص لنماذج الصوت وGemma غير مذكورين.',
          '**الاستقرار.** تصف المشكلات المفتوحة مشاكل تشغيل وأذونات وصوت أبلغ عنها مستخدمون؛ ولم تعيد PromptQuorum إنتاجها.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / MIT',
            'الفرق الرئيسي': 'مساعد اجتماعات محلي بملخصات Ollama',
          },
          {
            'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'المنصات': 'Mac وiPhone',
            'السعر / الترخيص': 'مجاني جزئيًا / مملوك',
            'الفرق الرئيسي': 'تطبيق نسخ صوتي لـ Mac مبني على Whisper',
          },
          {
            'التطبيق': '[Meeting Transcriber](/ar/power-local-llm/meeting-transcriber-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'نسخ محلي؛ التلخيص الافتراضي عبر CLI سحابي',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Biscotti.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Biscotti مجاني؟',
            a: 'بحسب الموقع هو مجاني بلا حساب ولا اشتراك ولا عروض مدفوعة، وترخيصه متاح المصدر وليس مفتوح المصدر.',
          },
          {
            q: 'هل يعمل Biscotti دون إنترنت؟',
            a: 'بحسب الموقع يعمل دون اتصال كليًا بعد تنزيل النماذج. لم تختبره PromptQuorum دون شبكة.',
          },
          {
            q: 'هل أستطيع استخدام Biscotti في العمل؟',
            a: 'يسمح ترخيص PolyForm Perimeter بأي غرض باستثناء تقديم منتج ينافس Biscotti للآخرين؛ اقرأ نص الترخيص قبل الاعتماد عليه. وهذا ليس استشارة قانونية.',
          },
          {
            q: 'من يطوّر Biscotti؟',
            a: 'يذكر إشعار الترخيص Steve Cosman ويذكر الموقع «Steve»، وهو مهندس سابق في Apple بحسب الموقع؛ ولم يُعثر على شركة أو عنوان أو دولة، لذا لا يعرض الدليل علمًا.',
          },
          {
            q: 'ما أحدث إصدار من Biscotti؟',
            a: 'أحدث إصدار على GitHub هو [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0)، نُشر في 14 ديسمبر 2026. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Biscotti مسجّل Mac أصلي يُحدَّث بنشاط ويُبقي، بحسب مطوّره، التسجيل والنسخ والتلخيص على حاسوبك دون تكلفة. في المقابل يتطلب Apple Silicon وmacOS 15، ويمنع ترخيصه المنتجات المنافسة، ولا توجد صفحة سياسة خصوصية، وأحجام النماذج غير معروفة، وكل ادعاءات الدقة والخصوصية من المطوّر. تحقق من قواعد الموافقة على تسجيل المكالمات، ثم جرّبه في اجتماع غير حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Biscotti](https://biscottiapp.com) — الميزات والأسئلة الشائعة والمتطلبات، قُرئت في 26 ديسمبر 2026.',
          '[Biscotti على GitHub](https://github.com/scosman/Biscotti) — README والإصدار v1.2.0.',
          '[ترخيص Biscotti](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — نص PolyForm Perimeter 1.0.1.',
          '[دليل MCP في Biscotti](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — الخادم المحلي وملاحظة الخصوصية.',
          '[مشكلات Biscotti](https://github.com/scosman/Biscotti/issues) — بلاغات المستخدمين المفتوحة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي لأنظمة Mac وWindows وLinux.',
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تطبيق نسخ صوتي لـ Mac مبني على Whisper.',
          '[مراجعة Meeting Transcriber](/ar/power-local-llm/meeting-transcriber-review) — تطبيق Mac لنسخ الاجتماعات.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscotti 评测：免费 Mac 录音工具，附带禁止竞争的许可证',
    seoTitle: 'Biscotti 评测：免费 Mac 会议录音工具与许可证限制',
    intro: 'Biscotti 是面向 Apple Silicon Mac 的免费会议录音工具，据开发者介绍，它用本地 AI 转写并总结通话，无需账号。本评测基于 2026 年 12 月 26 日读取的官网、GitHub README、许可证和发布说明；PromptQuorum 未安装也未运行该应用。',
    metaDescription: 'Biscotti 是在本机转写的免费 Mac 会议录音工具，但需要 Apple Silicon 和 macOS 15，其 PolyForm Perimeter 许可证含有禁止竞争的条款。',
    twitterDescription: 'Biscotti 是在本机转写的免费 Mac 会议录音工具，但需要 Apple Silicon 和 macOS 15，其 PolyForm Perimeter 许可证含有禁止竞争的条款。',
    audience: '想了解 Biscotti 是否真的在 Mac 上运行、需要什么环境、其源码可见许可证有哪些限制，以及开发者哪些说法尚未证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti 评测',
    targetKeywords: [
      'biscotti 评测',
      'biscotti 应用',
      'biscotti 会议录音',
      'biscottiapp.com',
      'biscotti mac 转写',
      'biscotti polyform perimeter 许可证',
      'biscotti 本地 AI 会议纪要',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti（版本 1.2.0，2026 年 12 月 14 日发布）是面向 Apple Silicon、macOS 15 及以上 Mac 的免费会议录音工具；据开发者介绍，录音、转写和摘要都在 Mac 上完成。** 其 PolyForm Perimeter 许可证属于源码可见而非开源，并禁止提供竞争产品。',
    quickAnswerTop: {
      zh: {
        question: 'Biscotti 的 AI 在 Mac 上运行吗？',
        answer: '据开发者介绍是的：转写使用设备端引擎（Cohere Transcribe、Parakeet、Apple Speech 或 Whisper），摘要使用 llama.cpp 上的 Google Gemma 4 模型，音频和转写文本不会上传。模型需先下载，因此离线使用只在下载之后成立。',
        bullets: [
          '需要 Apple Silicon Mac 和 macOS 15 及以上，开发者建议 16 GB 内存。',
          '据官网免费且无需账号；许可证为 PolyForm Perimeter 1.0.1。',
          '可选的本地 MCP 服务器允许 Claude Desktop 或 LM Studio 等应用读取你的会议。',
          '官网没有单独的隐私政策页面，隐私说明见 FAQ 和 README。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Biscotti 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Biscotti 是什么？',
        anchor: 'what-is-biscotti',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscotti 是一款原生 Mac 应用，录制麦克风和系统音频，并用你电脑上的模型生成区分说话人的转写和摘要。',
          },
          {
            type: 'plain-terms',
            text: '你下载磁盘映像，授予麦克风、系统音频和日历权限，选择语音模型，Biscotti 就会录制并总结通话；据开发者介绍，它不会以机器人身份加入会议。',
          },
        ],
        items: [
          '维护情况：1.2.0 版发布于 2026 年 12 月 14 日，是 2026 年 9 月 1 日以来四个版本中最新的；仓库创建于 2026 年 6 月 5 日，未触发停更警告。',
          '环境要求：Apple Silicon（M1 及以上）、macOS 15 及以上、建议 16 GB 内存；没有 Windows 或 Linux 版本。',
          '许可证：PolyForm Perimeter 1.0.1，官网称其为源码可见，并禁止提供竞争产品。',
          '开发者：许可证声明署名 Steve Cosman，官网署名“Steve”；未找到公司、地址或国家，因此不显示国旗。',
          '依据：2026 年 12 月 26 日读取的官网、README、许可证、发布说明和未关闭的 issue，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 Biscotti。以下关于准确度、速度和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Biscotti 之前',
        content: '**Biscotti 只能在较新的 Mac 上运行，其许可证限制竞争产品，请先确认硬件和许可证。**',
        items: [
          '首页没有突出的一点：[许可证](https://github.com/scosman/Biscotti/blob/main/LICENSE.md)是 PolyForm Perimeter 1.0.1，禁止提供与 Biscotti 竞争的产品；README 还提供 Homebrew 安装方式。',
          '已知限制：需要 Apple Silicon 和 macOS 15，支持 macOS 14 的请求在 [GitHub](https://github.com/scosman/Biscotti/issues) 上仍未解决，未关闭的 issue 中也有用户反映的启动和权限问题。',
          '需要留意：录制通话在许多地方需要其他参与者同意，据开发者说明没有机器人加入，其他人也不会收到通知；这不构成法律建议。通过 MCP 连接的云端应用会把读取的内容发送给它自己的服务商。',
          '替代方案：[Meetily](/zh/power-local-llm/meetily-review)、[MacWhisper](/zh/power-local-llm/macwhisper-review) 或 [Meeting Transcriber](/zh/power-local-llm/meeting-transcriber-review)。',
          '本页补充的内容：环境要求、许可证和数据流向集中在一处。',
        ],
        note: '读取于 2026 年 12 月 26 日；PromptQuorum 未安装或测试 Biscotti。',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'Biscotti 是什么？',
        content: [
          '**Biscotti 是一款原生 macOS 应用，捕获麦克风和 Mac 的系统音频，因此无需在会议中加入机器人即可录制 Zoom、Teams、Meet、FaceTime 或 Slack 通话以及线下交谈。** 据官网介绍，它按声音识别说话人，生成带待办事项的摘要，根据日历提示开始录音，并可把笔记发送到 Obsidian、Bear 或“备忘录”。',
          '项目发布于 [biscottiapp.com](https://biscottiapp.com)，GitHub 仓库为 [scosman/Biscotti](https://github.com/scosman/Biscotti)。官网只称开发者为“前 Apple 工程师 Steve”，许可证声明署名 Steve Cosman；未提及任何公司。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Biscotti 从 GitHub Releases 下载磁盘映像，或用 Homebrew 安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac，直接下载',
            '获取方式': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            '选项': 'Mac，Homebrew',
            '获取方式': '`brew install biscotti`（据 README）',
          },
          {
            '选项': 'Windows、Linux、iOS',
            '获取方式': '未列出版本',
          },
          {
            '选项': '官网',
            '获取方式': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '无单独页面；见官网 FAQ',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: '评测版本：1.2.0，据 GitHub 发布页发布于 2026 年 12 月 14 日，是核对时最新的上游更新。据发布文件，磁盘映像约 31 MB；语音和摘要模型需另行下载，大小未标明。官网称其免费且无需账号；PromptQuorum 未下载或运行该文件。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Biscotti 需要 Apple Silicon 的 Mac 和 macOS 15（Sequoia）及以上，开发者建议 16 GB 内存。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '电脑',
            '来源说明': 'Apple Silicon（M1 及以上）的 Mac',
          },
          {
            '项目': '操作系统',
            '来源说明': 'macOS 15 及以上；Apple Speech 需 macOS 26',
          },
          {
            '项目': '内存',
            '来源说明': '建议 16 GB',
          },
          {
            '项目': '权限',
            '来源说明': '麦克风、系统音频、日历',
          },
          {
            '项目': '模型',
            '来源说明': '需先下载；大小未标明',
          },
          {
            '项目': '摘要模型',
            '来源说明': 'llama.cpp 上的 Gemma 4 12B、E4B 或 E2B',
          },
        ],
        note: '按所列要求，Intel Mac 不受支持；在你的 Mac 上速度如何尚不清楚。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网、README 或发布说明，均未经测试。**',
        ],
        items: [
          '**录音。** 从任意会议应用分通道捕获麦克风和系统音频，也可导入现有音频或视频文件。',
          '**转写。** 四种引擎：Cohere Transcribe 2.0 Nano、NVIDIA Parakeet TDT Ultra、Apple Speech 和 Whisper V3 Turbo，由应用为你的 Mac 推荐其一。',
          '**说话人。** 通过 SpeakerKit 使用 Pyannote 区分说话人，并与以往会议中的声纹比对。',
          '**摘要。** 用 llama.cpp 上的 Google Gemma 4 模型生成摘要、待办事项和标题。',
          '**笔记与导出。** 与时间点关联的 Markdown 笔记，一键发送到剪贴板、Obsidian、Bear 或“备忘录”，以及 CSV 导出。',
          '**MCP。** 可选的本地服务器，默认关闭，Claude Desktop、ChatGPT 或 LM Studio 等应用可用它搜索你的会议。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据官网，录音、转写和 AI 都在你的 Mac 上运行，音频和转写文本不会上传，模型下载完成后可离线使用。** 会议检测只观察哪些应用在播放音频而不监听音频流，只有点击录制才会开始录音。',
          '据 MCP 指南，MCP 服务器只监听本机地址，开启期间 Mac 上的任何应用都能读取你的会议。连接的云端应用会把读取的内容发送给它自己的服务商，日历数据来自你在 Apple 日历中连接的各个服务商。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，并非审计结果。PromptQuorum 未深入阅读源代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 Apple Silicon Mac 的用户**，想要无需订阅、无需机器人的会议转写和摘要。',
          '**用 Obsidian、Bear 或“备忘录”记笔记的人**，希望一键交接。',
          '**Claude Desktop 或 LM Studio 用户**，想通过本地 MCP 服务器搜索过往会议。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** “词错误减少 46%”和“快 16 倍”来自开发者自己的测试，PromptQuorum 未做任何测试。',
          '**隐私说法。** 仅本地处理的说法未与代码或网络流量核对，也未找到隐私政策页面。',
          '**模型大小。** 语音模型和 Gemma 模型的下载大小与磁盘占用均未标明。',
          '**稳定性。** 未关闭的 issue 中有用户反映启动、权限和音频问题；PromptQuorum 未复现。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Meetily](/zh/power-local-llm/meetily-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '带 Ollama 摘要的本地会议助手',
          },
          {
            '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '平台': 'Mac、iPhone',
            '价格 / 许可证': '免费增值 / 专有',
            '主要区别': '基于 Whisper 的 Mac 转写应用',
          },
          {
            '应用': '[Meeting Transcriber](/zh/power-local-llm/meeting-transcriber-review)',
            '平台': 'Mac',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '本地转写；默认摘要使用云端 CLI',
          },
        ],
        note: '竞品信息变化较快，请在各应用官方页面确认当前价格、许可证和平台。均未与 Biscotti 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Biscotti 免费吗？',
            a: '据官网，它免费，无需账号、无订阅、无增值推销；许可证是源码可见而非开源。',
          },
          {
            q: 'Biscotti 能离线使用吗？',
            a: '据官网，下载模型后可完全离线运行。PromptQuorum 未在断网状态下测试。',
          },
          {
            q: '可以在工作中使用 Biscotti 吗？',
            a: 'PolyForm Perimeter 许可证允许任何用途，但不得向他人提供与 Biscotti 竞争的产品；依赖前请阅读许可证全文。这不构成法律建议。',
          },
          {
            q: 'Biscotti 由谁开发？',
            a: '许可证声明署名 Steve Cosman，官网署名“Steve”，据官网是前 Apple 工程师；未找到公司、地址或国家，因此目录不显示国旗。',
          },
          {
            q: 'Biscotti 的最新版本是什么？',
            a: 'GitHub 上的最新发布是 [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0)，发布于 2026 年 12 月 14 日。核对于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Biscotti 是一款更新活跃的原生 Mac 录音工具，据开发者介绍，录音、转写和摘要都留在你的电脑上，且不收费。但它要求 Apple Silicon 和 macOS 15，许可证禁止竞争产品，没有隐私政策页面，模型大小不明，所有准确度和隐私说法都来自开发者。请先了解录制通话的同意规则，再在不涉及敏感信息的会议上试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Biscotti 官网](https://biscottiapp.com) — 功能、FAQ 和要求，读取于 2026 年 12 月 26 日。',
          '[GitHub 上的 Biscotti](https://github.com/scosman/Biscotti) — README 和 v1.2.0 发布页。',
          '[Biscotti 许可证](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — PolyForm Perimeter 1.0.1 全文。',
          '[Biscotti MCP 指南](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — 本地服务器与隐私说明。',
          '[Biscotti issue 列表](https://github.com/scosman/Biscotti/issues) — 未关闭的用户反馈。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Meetily 评测](/zh/power-local-llm/meetily-review) — 适用于 Mac、Windows 和 Linux 的本地会议助手。',
          '[MacWhisper 评测](/zh/power-local-llm/macwhisper-review) — 基于 Whisper 的 Mac 转写应用。',
          '[Meeting Transcriber 评测](/zh/power-local-llm/meeting-transcriber-review) — 一款 Mac 会议转写应用。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Biscotti 리뷰: 경쟁 금지 라이선스가 붙은 무료 Mac 녹음 앱',
    seoTitle: 'Biscotti 리뷰: 무료 Mac 녹음 앱의 조건 확인',
    intro: 'Biscotti는 Apple Silicon Mac용 무료 회의 녹음 앱으로, 개발자에 따르면 로컬 AI로 계정 없이 통화를 받아쓰고 요약합니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, GitHub README, 라이선스, 릴리스 노트를 바탕으로 하며 PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Biscotti는 기기 안에서 받아쓰는 무료 Mac 회의 녹음 앱이지만 Apple Silicon과 macOS 15가 필요하며 PolyForm Perimeter 라이선스에 경쟁 금지 조항이 있습니다.',
    twitterDescription: 'Biscotti는 기기 안에서 받아쓰는 무료 Mac 회의 녹음 앱이지만 Apple Silicon과 macOS 15가 필요하며 PolyForm Perimeter 라이선스에 경쟁 금지 조항이 있습니다.',
    audience: 'Biscotti가 실제로 Mac에서 동작하는지, 필요한 환경, 소스 공개형 라이선스의 제한, 개발자가 확인해 주지 않은 내용을 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Biscotti 리뷰',
    targetKeywords: [
      'biscotti 리뷰',
      'biscotti 앱',
      'biscotti 회의 녹음',
      'biscottiapp.com',
      'biscotti mac 받아쓰기',
      'biscotti polyform perimeter 라이선스',
      'biscotti 로컬 AI 회의록',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Biscotti(버전 1.2.0, 2026년 12월 14일 공개)는 Apple Silicon에 macOS 15 이상을 쓰는 Mac용 무료 회의 녹음 앱이며, 개발자에 따르면 녹음, 받아쓰기, 요약이 모두 Mac에서 실행됩니다.** PolyForm Perimeter 라이선스는 오픈소스가 아니라 소스 공개형이며, 경쟁 제품을 제공하는 것을 금지합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Biscotti는 AI를 Mac에서 실행합니까?',
        answer: '개발자에 따르면 그렇습니다. 받아쓰기는 기기 내 엔진(Cohere Transcribe, Parakeet, Apple Speech, Whisper)을 쓰고, 요약은 llama.cpp 위의 Google Gemma 4 모델을 쓰며, 오디오와 전사본은 업로드되지 않습니다. 모델을 먼저 내려받아야 하므로 오프라인 사용은 그 이후에 가능합니다.',
        bullets: [
          'Apple Silicon Mac과 macOS 15 이상이 필요하며 개발자는 RAM 16 GB를 권장합니다.',
          '사이트에 따르면 무료이고 계정이 필요 없으며 라이선스는 PolyForm Perimeter 1.0.1입니다.',
          '선택 사항인 로컬 MCP 서버로 Claude Desktop이나 LM Studio 같은 앱이 회의 내용을 읽을 수 있습니다.',
          '사이트에 별도의 개인정보 처리방침 페이지는 없고 관련 설명은 FAQ와 README에 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Biscotti 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Biscotti란 무엇입니까?',
        anchor: 'what-is-biscotti',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Biscotti는 마이크와 시스템 오디오를 녹음해 내 컴퓨터의 모델로 화자별 전사본과 요약을 만드는 네이티브 Mac 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '디스크 이미지를 내려받아 마이크, 시스템 오디오, 캘린더 권한을 허용하고 음성 모델을 고르면 Biscotti가 통화를 녹음하고 요약하며, 개발자에 따르면 봇으로 참여하지 않습니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.2.0은 2026년 12월 14일에 공개되었고 2026년 9월 1일 이후 4개 릴리스 중 최신입니다. 저장소는 2026년 6월 5일에 만들어졌으며 방치 프로젝트 경고는 해당하지 않습니다.',
          '요구 사항: Apple Silicon(M1 이상), macOS 15 이상, RAM 16 GB 권장이며 Windows나 Linux용 빌드는 없습니다.',
          '라이선스: PolyForm Perimeter 1.0.1로 사이트는 소스 공개형이라고 설명하며 경쟁 제품 제공을 금지합니다.',
          '개발자: 라이선스 고지에는 Steve Cosman, 사이트에는 "Steve"로 나오며 회사, 주소, 국가는 찾지 못해 국기를 표시하지 않았습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, README, 라이선스, 릴리스 노트, 열린 이슈이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Biscotti를 설치, 실행, 측정하지 않았습니다. 아래의 정확도, 속도, 개인정보 관련 내용은 개발자 측 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Biscotti 설치 전에 확인할 점',
        content: '**Biscotti는 비교적 새로운 Mac에서만 실행되고 라이선스가 경쟁 제품을 제한하므로 먼저 하드웨어와 라이선스를 확인하십시오.**',
        items: [
          '홈페이지가 앞세우지 않는 점: [라이선스](https://github.com/scosman/Biscotti/blob/main/LICENSE.md)는 PolyForm Perimeter 1.0.1로 Biscotti와 경쟁하는 제품의 제공을 금지하며, README에는 Homebrew 설치도 안내되어 있습니다.',
          '알려진 한계: Apple Silicon과 macOS 15가 필요하고, macOS 14 지원 요청이 [GitHub](https://github.com/scosman/Biscotti/issues)에 열려 있으며, 사용자가 보고한 실행 및 권한 문제 이슈도 열려 있습니다.',
          '주의: 통화 녹음은 많은 곳에서 다른 참가자의 동의가 필요하며, 개발자에 따르면 봇이 참여하지 않고 다른 사람에게 알림도 가지 않습니다. 이는 법률 자문이 아닙니다. MCP로 연결한 클라우드 앱은 읽은 내용을 자체 제공업체로 보냅니다.',
          '대안: [Meetily](/ko/power-local-llm/meetily-review), [MacWhisper](/ko/power-local-llm/macwhisper-review), [Meeting Transcriber](/ko/power-local-llm/meeting-transcriber-review).',
          '이 페이지가 더하는 것: 요구 사항, 라이선스, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Biscotti를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-biscotti',
        title: 'Biscotti란 무엇입니까?',
        content: [
          '**Biscotti는 마이크와 Mac의 시스템 오디오를 캡처하는 네이티브 macOS 앱으로, 회의에 봇을 넣지 않고 Zoom, Teams, Meet, FaceTime, Slack 통화와 대면 대화를 녹음할 수 있습니다.** 사이트에 따르면 목소리로 화자를 구분하고, 할 일이 담긴 요약을 만들고, 캘린더를 바탕으로 녹음 시작을 제안하며, 노트를 Obsidian, Bear, 메모로 보낼 수 있습니다.',
          '프로젝트는 [biscottiapp.com](https://biscottiapp.com)과 GitHub의 [scosman/Biscotti](https://github.com/scosman/Biscotti)에 공개되어 있습니다. 사이트는 개발자를 "전 Apple 엔지니어 Steve"라고만 밝히고, 라이선스 고지에는 Steve Cosman이 나옵니다. 회사는 언급되지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Biscotti는 GitHub Releases에서 디스크 이미지로 내려받거나 Homebrew로 설치합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Mac, 직접 다운로드',
            '입수 방법': '[Biscotti.dmg](https://github.com/scosman/Biscotti/releases/latest/download/Biscotti.dmg)',
          },
          {
            '항목': 'Mac, Homebrew',
            '입수 방법': '`brew install biscotti`(README 기준)',
          },
          {
            '항목': 'Windows, Linux, iOS',
            '입수 방법': '표시된 버전 없음',
          },
          {
            '항목': '공식 웹사이트',
            '입수 방법': '[biscottiapp.com](https://biscottiapp.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '별도 페이지 없음, 사이트 FAQ 참고',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/scosman/Biscotti](https://github.com/scosman/Biscotti)',
          },
        ],
        note: '확인한 버전: 1.2.0. GitHub 릴리스 페이지에 따르면 2026년 12월 14일에 공개되었으며 확인 시점의 가장 최신 업스트림 업데이트입니다. 디스크 이미지는 릴리스 파일 기준 약 31 MB이고 음성·요약 모델은 따로 내려받으며 크기는 표시되어 있지 않습니다. 사이트는 무료이며 계정이 필요 없다고 밝힙니다. PromptQuorum은 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Biscotti에는 Apple Silicon Mac과 macOS 15(Sequoia) 이상이 필요하며 개발자는 RAM 16 GB를 권장합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '컴퓨터',
            '출처의 설명': 'Apple Silicon(M1 이상) Mac',
          },
          {
            '항목': '운영체제',
            '출처의 설명': 'macOS 15 이상, Apple Speech는 macOS 26',
          },
          {
            '항목': '메모리',
            '출처의 설명': '16 GB 권장',
          },
          {
            '항목': '권한',
            '출처의 설명': '마이크, 시스템 오디오, 캘린더',
          },
          {
            '항목': '모델',
            '출처의 설명': '먼저 다운로드, 크기 미표기',
          },
          {
            '항목': '요약 모델',
            '출처의 설명': 'llama.cpp의 Gemma 4 12B, E4B, E2B',
          },
        ],
        note: '명시된 요구 사항상 Intel Mac은 지원되지 않으며, 내 Mac에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 사이트, README, 릴리스 노트에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹음.** 모든 회의 앱에서 마이크와 시스템 오디오를 별도 채널로 캡처하고 기존 오디오·동영상 파일도 가져옵니다.',
          '**받아쓰기.** Cohere Transcribe 2.0 Nano, NVIDIA Parakeet TDT Ultra, Apple Speech, Whisper V3 Turbo의 네 엔진이 있으며 앱이 Mac에 맞는 것을 추천합니다.',
          '**화자.** SpeakerKit을 통한 Pyannote로 화자를 분리하고 지난 회의의 음성 특징과 대조합니다.',
          '**요약.** llama.cpp 위의 Google Gemma 4 모델로 요약, 할 일, 제목을 만듭니다.',
          '**노트와 내보내기.** 시점에 연결된 Markdown 노트, 클립보드·Obsidian·Bear·메모로 한 번에 보내기, CSV 내보내기.',
          '**MCP.** 기본으로 꺼져 있는 선택형 로컬 서버로 Claude Desktop, ChatGPT, LM Studio 같은 앱이 회의를 검색할 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**사이트에 따르면 녹음, 받아쓰기, AI가 모두 내 Mac에서 실행되고 오디오와 전사본은 업로드되지 않으며, 모델을 내려받은 뒤에는 오프라인으로 동작합니다.** 회의 감지는 오디오 스트림을 듣지 않고 어떤 앱이 소리를 내는지만 살피며, 녹음은 녹음 버튼을 눌러야 시작됩니다.',
          'MCP 안내에 따르면 MCP 서버는 로컬 주소에서만 연결을 받고, 켜져 있는 동안 Mac의 모든 앱이 회의를 읽을 수 있습니다. 연결한 클라우드 앱은 읽은 내용을 자체 제공업체로 보내며, 캘린더 데이터는 Apple 캘린더에 연결한 제공업체에서 옵니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 자세히 읽지 않았고 네트워크 트래픽도 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Apple Silicon Mac 사용자**로 구독이나 봇 없이 회의 전사와 요약을 원하는 분.',
          '**Obsidian, Bear, 메모에 노트를 두는 분**으로 한 번에 넘기고 싶은 분.',
          '**Claude Desktop이나 LM Studio 사용자**로 로컬 MCP 서버로 지난 회의를 검색하고 싶은 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** "단어 오류 46% 감소", "16배 빠름"이라는 수치는 개발자 자체 테스트에서 나온 것이며 PromptQuorum은 측정하지 않았습니다.',
          '**개인정보 관련 설명.** 로컬 전용이라는 주장은 코드나 네트워크 트래픽과 대조하지 않았고 개인정보 처리방침 페이지도 찾지 못했습니다.',
          '**모델 크기.** 음성 모델과 Gemma 모델의 다운로드 크기와 디스크 사용량은 표시되어 있지 않습니다.',
          '**안정성.** 열린 이슈에는 사용자가 보고한 실행, 권한, 오디오 문제가 있으며 PromptQuorum은 재현하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Meetily](/ko/power-local-llm/meetily-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄 / MIT',
            '핵심 차이': 'Ollama로 요약하는 로컬 회의 비서',
          },
          {
            '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '플랫폼': 'Mac, iPhone',
            '가격 / 라이선스': '프리미엄 / 독점',
            '핵심 차이': 'Whisper 기반 Mac 받아쓰기 앱',
          },
          {
            '앱': '[Meeting Transcriber](/ko/power-local-llm/meeting-transcriber-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '로컬 받아쓰기, 기본 요약은 클라우드 CLI',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오. 어느 것도 Biscotti와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Biscotti는 무료입니까?',
            a: '사이트에 따르면 무료이며 계정, 구독, 유료 유도가 없고 라이선스는 오픈소스가 아니라 소스 공개형입니다.',
          },
          {
            q: 'Biscotti는 인터넷 없이 작동합니까?',
            a: '사이트에 따르면 모델을 내려받은 뒤에는 완전히 오프라인으로 작동합니다. PromptQuorum은 네트워크 없이 테스트하지 않았습니다.',
          },
          {
            q: 'Biscotti를 업무에 써도 됩니까?',
            a: 'PolyForm Perimeter 라이선스는 Biscotti와 경쟁하는 제품을 타인에게 제공하는 경우를 제외한 모든 목적을 허용합니다. 의존하기 전에 라이선스 본문을 읽으십시오. 이는 법률 자문이 아닙니다.',
          },
          {
            q: 'Biscotti는 누가 만듭니까?',
            a: '라이선스 고지에는 Steve Cosman, 사이트에는 "Steve"(사이트에 따르면 전 Apple 엔지니어)로 나오며 회사, 주소, 국가는 찾지 못해 디렉터리에 국기를 표시하지 않았습니다.',
          },
          {
            q: 'Biscotti의 최신 버전은 무엇입니까?',
            a: 'GitHub의 최신 릴리스는 [v1.2.0](https://github.com/scosman/Biscotti/releases/tag/v1.2.0)이며 2026년 12월 14일에 공개되었습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Biscotti는 활발히 업데이트되는 네이티브 Mac 녹음 앱으로, 개발자에 따르면 녹음, 받아쓰기, 요약을 내 컴퓨터에 두고 비용이 들지 않습니다. 반면 Apple Silicon과 macOS 15가 필수이고, 라이선스가 경쟁 제품을 금지하며, 개인정보 처리방침 페이지가 없고, 모델 크기가 불명확하며, 정확도와 개인정보 관련 설명은 모두 개발자 측 주장입니다. 통화 녹음의 동의 규정을 확인한 뒤 민감하지 않은 회의에서 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Biscotti 공식 사이트](https://biscottiapp.com) — 기능, FAQ, 요구 사항, 2026년 12월 26일 확인.',
          '[GitHub의 Biscotti](https://github.com/scosman/Biscotti) — README와 릴리스 v1.2.0.',
          '[Biscotti 라이선스](https://github.com/scosman/Biscotti/blob/main/LICENSE.md) — PolyForm Perimeter 1.0.1 본문.',
          '[Biscotti MCP 안내](https://github.com/scosman/Biscotti/blob/main/App/ConnectingMCP.md) — 로컬 서버와 개인정보 안내.',
          '[Biscotti 이슈](https://github.com/scosman/Biscotti/issues) — 열린 사용자 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review) — Mac, Windows, Linux용 로컬 회의 비서.',
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Whisper 기반 Mac 받아쓰기 앱.',
          '[Meeting Transcriber 리뷰](/ko/power-local-llm/meeting-transcriber-review) — Mac용 회의 받아쓰기 앱.',
        ],
      },
    },
  },
}
