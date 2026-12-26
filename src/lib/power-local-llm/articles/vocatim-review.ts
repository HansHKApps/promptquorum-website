// Vocatim Review: 10-minute free limit, model downloads and data flow (FeatureAppPost)
// Slug: vocatim-review
// Companion to: aiko-review, whisper-notes-review, macwhisper-review, notely-voice-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6761047706 and iTunes lookup (version 1.9.0, currentVersionReleaseDate
// 2026-12-04, first release 2026-08-19, iOS 17.0 / macOS 14.0 M1+ / watchOS 10.0), vocatim.app (home, /support/, /support/licenses/, /whats-new/,
// /privacy/ last updated 2026-12-04, localized price pages ja/ko/pt/de/fr/es). robots.txt allows all. No imprint, address or country anywhere -> no HQ flag.
// Currency: maker's own regional price pages (de/fr/es 39,99 EUR, ja 6,000 JPY, ko 55,000 KRW, pt-BR 129,90 BRL); the time-limited NEWYEAR promotion is not quoted.
// geo-translation: APPLIED (8 locales). ja/ko local example: Nemotron fast-transcription model for Japanese and Korean (support page) plus the maker's local-currency price.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://vocatim.app',
    nugget: {
      angle: 'free limit and model downloads',
      fact: 'Only the first 10 minutes of each recording are free, a one-time purchase removes the limit, and speech and language models are downloaded from a Cloudflare mirror and Hugging Face before the app works offline.',
      sourceUrl: 'https://vocatim.app/privacy/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Vocatim Review: 10-Minute Limit and Model Downloads',
    seoTitle: 'Vocatim Review: 10-Minute Limit, Model Downloads',
    intro: 'Vocatim is an App Store transcription app for iPhone, iPad, Mac and Apple Watch that, per its maker, transcribes, labels speakers and summarizes with local AI on the device. This review reflects its App Store listing, website, support pages and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Vocatim says it transcribes on iPhone and Mac without a cloud, but only 10 minutes per recording are free and models download first. Price, limits.',
    twitterDescription: 'Vocatim says it transcribes on iPhone and Mac without a cloud, but only 10 minutes per recording are free and models download first. Price, limits.',
    audience: 'People who want to know what Vocatim does on the device, what the free version limits, what has to be downloaded, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vocatim review',
    targetKeywords: [
      'vocatim review',
      'vocatim app',
      'vocatim offline transcription',
      'vocatim.app',
      'vocatim price',
      'vocatim privacy',
      'offline transcription iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim (version 1.9.0, listed on the App Store as updated on 4 December 2026) is a free download that, per its listing, transcribes the first 10 minutes of each recording for free and charges a one-time unlock for longer ones.** Per the maker, recording, transcription, speaker labels and summaries run locally on the device, after speech and language models have been downloaded.',
    quickAnswerTop: {
      en: {
        question: 'Does Vocatim work offline?',
        answer: 'Per its maker, yes, once the speech and language models are downloaded: the first run needs a connection, then recording, transcription and summaries run without one. Translation also works offline after Apple downloads each language once.',
        bullets: [
          'Free download; the first 10 minutes of every recording are free, a one-time purchase removes the limit.',
          'Runs on iPhone and iPad (iOS 17.0 or later), Mac (macOS 14.0 or later, Apple M1 or newer) and Apple Watch (watchOS 10.0 or later).',
          'The maker says it has no account, no analytics and no server for recordings.',
          'PromptQuorum has not run it; all behavior below is the maker’s statement.',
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
        label: 'Before You Install Vocatim',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Vocatim?',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatim is an App Store app that records or imports audio and, per its maker, turns it into a speaker-labeled transcript and summary on the device.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, let it download its speech and language models once, record or import a conversation, and read, search or export the text; the first 10 minutes of each recording cost nothing.',
          },
        ],
        items: [
          'Maintenance: the App Store lists version 1.9.0, updated on 4 December 2026, first released on 19 August 2026; no stale-project warning applies.',
          'Price: free download; the maker’s site lists a one-time unlock at $39.99 in the US, with no subscription.',
          'Local AI: Whisper, Parakeet and Qwen3.5 models named on the maker’s support page run on the device after a one-time download, per the maker.',
          'Maker: the seller is an individual developer; neither the privacy policy nor the site names a company address or country.',
          'Basis: App Store listing, website, support pages and privacy policy, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Vocatim. Speed, accuracy and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Vocatim',
        content: '**Vocatim’s free version stops at 10 minutes per recording, and the speech and language models are downloaded from the internet before it can work offline.**',
        items: [
          'What the store title does not lead with: per the [maker’s site](https://vocatim.app/support/), only the first 10 minutes of each recording are free; a one-time purchase unlocks unlimited length, and the site lists $39.99 in the US.',
          'Known limits: translation needs iOS, iPadOS or macOS 26.4 or later, conversation mode covers eight languages, and live captions need a live transcription model that does not exist for every language, for example Chinese or Norwegian, per the [support page](https://vocatim.app/support/).',
          'Be careful: the [privacy policy](https://vocatim.app/privacy/) says models come from the maker’s Cloudflare mirror and Hugging Face, which see your IP address; on a Mac, optional AI-app access can pass transcripts to an online provider you set up. The support page asks you to get consent before recording other people.',
          'Alternatives: [Aiko](/power-local-llm/aiko-review), [Whisper Notes](/power-local-llm/whisper-notes-review) or [MacWhisper](/power-local-llm/macwhisper-review).',
          'What this page adds: limits, downloads and data flow in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Vocatim.',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'What Is Vocatim?',
        content: [
          '**Vocatim is a transcription app that, per its maker, records or imports audio and produces text, speaker labels, a summary and answers to questions about a recording on the device.** The [App Store listing](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) is a universal app for iPhone, iPad and Mac with an Apple Watch companion; its seller is an individual developer and its category is Utilities.',
          'The maker’s [website](https://vocatim.app) lists features such as folders, translation with Apple’s on-device translation, a conversation mode for two people, Shortcuts actions and hand-off of a recording from iPhone to Mac. Its [support page](https://vocatim.app/support/) names the models used: Whisper for accurate transcription, Parakeet v3 and Nemotron for fast transcription, and Qwen3.5 for summaries and questions.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Vocatim is downloaded from the App Store; the listing covers iPhone, iPad, Mac and Apple Watch.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) (iOS 17.0 or later)',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same listing (macOS 14.0 or later, Apple M1 or newer)',
          },
          {
            Option: 'Apple Watch',
            'How to get it': 'Companion app (watchOS 10.0 or later)',
          },
          {
            Option: 'Website',
            'How to get it': '[vocatim.app](https://vocatim.app)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            Option: 'Support and model licenses',
            'How to get it': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: 'Version reviewed: 1.9.0, listed as updated on 4 December 2026 (App Store lookup), which is the latest upstream update at the time of checking. The app itself is about 90 MB; models are downloaded separately and their sizes were not stated on the pages read. The free download includes in-app purchases. PromptQuorum did not install or run it.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**You need a recent Apple device, and the models you choose decide how much memory is used.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS or iPadOS 17.0 or later',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.0 or later, Apple M1 or newer',
          },
          {
            Item: 'Apple Watch',
            'What the sources say': 'watchOS 10.0 or later',
          },
          {
            Item: 'Summary model',
            'What the sources say': 'Qwen3.5 4B needs 8 GB of memory on iPhone or iPad; 9B needs 16 GB on a Mac',
          },
          {
            Item: 'Translation',
            'What the sources say': 'iOS, iPadOS or macOS 26.4 or later',
          },
          {
            Item: 'Meeting audio on Mac',
            'What the sources say': 'macOS 15.2 or later',
          },
          {
            Item: 'Internet',
            'What the sources say': 'First model and language downloads',
          },
        ],
        note: 'No speed or battery figures are published, so performance on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website, support pages or store listing; none has been tested.**',
        ],
        items: [
          '**Record or import.** Microphone recording, audio files and Voice Memos shares; text appears while recording and a live note picks out decisions and tasks.',
          '**Speakers.** Voices are separated, can be named, and are recognized in later recordings; transcripts export as Word, TXT, SRT, VTT, Markdown or JSON.',
          '**Summaries and questions.** A local AI model writes a summary and answers questions about one recording or the whole library.',
          '**Translation.** Apple’s on-device translation for recordings, summaries and live captions; conversation mode works between two of eight languages.',
          '**Apple Watch and Mac.** The watch records on its own for up to 3 hours and sends the audio to the iPhone; on a Mac, meeting audio from other apps can be recorded without a bot.',
          '**Automation.** Shortcuts and Siri actions; optional Mac access for AI apps such as Claude Desktop, off by default.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, Vocatim collects no data, and the content of recordings is never sent to the maker or to a transcription service.** The only server the maker runs hands out model files; downloads also come from Hugging Face, and both see your IP address and the file requested.',
          'The policy, last updated on 4 December 2026, adds that iCloud sync is optional, a place name goes to Apple’s map service if you save locations, and Apple may collect usage metrics for its translation framework without the text. The site says the App Store privacy label is “Data Not Collected”.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic. The support page asks you to inform everyone and get consent before recording a conversation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who record interviews or meetings on an iPhone** and want text without uploading audio, if the maker’s statements hold.',
          '**Mac users in online calls** who want system audio recorded without a bot in the meeting (macOS 15.2 or later).',
          '**Buyers who dislike subscriptions** and accept a one-time unlock after the free 10 minutes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The maker publishes no benchmark and PromptQuorum ran no recordings.',
          '**On-device claim.** Network behavior was not inspected; the claims come from the policy and site.',
          '**Model sizes.** Download sizes were not stated on the pages read.',
          '**Operator and country.** The site names an individual as seller but no address, imprint or country, so no headquarters flag is shown.',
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
            App: '[Aiko](/power-local-llm/aiko-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'One-time purchase / closed source',
            'Key difference': 'Whisper transcription on the device, per its maker',
          },
          {
            App: '[Whisper Notes](/power-local-llm/whisper-notes-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'One-time purchase / closed source',
            'Key difference': 'On-device transcription that works in airplane mode, per its maker',
          },
          {
            App: '[MacWhisper](/power-local-llm/macwhisper-review)',
            Platforms: 'Mac, iPhone',
            'Price / license': 'Free tier and paid upgrade / proprietary',
            'Key difference': 'Mac-first Whisper app with an iPhone edition',
          },
          {
            App: '[Notely Voice](/power-local-llm/notely-voice-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free tier and paid plans / proprietary',
            'Key difference': 'Voice notes with private and cloud AI options',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Vocatim.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Vocatim free?',
            a: 'The download is free and the first 10 minutes of each recording are free, with speaker labels and summaries included. A one-time purchase removes the time limits; the maker’s site lists $39.99 in the US and says there is no subscription.',
          },
          {
            q: 'Does Vocatim upload my recordings?',
            a: 'Per its privacy policy, no: recording content is never sent to the maker or to any transcription service. Model downloads and optional iCloud sync do use the internet.',
          },
          {
            q: 'Can Vocatim record a Zoom or Teams call on a Mac?',
            a: 'Per the maker, on macOS 15.2 or later it can mix other apps’ audio with your microphone without a bot joining; FaceTime calls and calls handed over from an iPhone are not captured.',
          },
          {
            q: 'Does it run on Apple Watch?',
            a: 'Yes, per the support page: the watch can record with its own microphone, up to 3 hours, and sends the recording to the iPhone, which transcribes it; the watch does not transcribe.',
          },
          {
            q: 'What is the latest version of Vocatim?',
            a: 'The App Store lists [version 1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706), updated on 4 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vocatim is a recently updated App Store app that, per its maker, keeps recording, transcription, speaker labels and summaries on the device and charges once for unlimited length. Against that, the free tier ends at 10 minutes per recording, models must be downloaded first, translation needs the newest operating systems, and none of its accuracy or privacy claims was tested here. Try the free 10 minutes on a non-sensitive recording before paying.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vocatim website](https://vocatim.app) — product summary and pricing, checked 26 December 2026.',
          '[Vocatim on the App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — version, requirements and listing text.',
          '[Vocatim support](https://vocatim.app/support/) — models, languages, Mac and Apple Watch details.',
          '[Vocatim privacy policy](https://vocatim.app/privacy/) — last updated 4 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Aiko Review](/power-local-llm/aiko-review) — a Whisper transcription app for Apple devices.',
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — an on-device transcription app for iPhone and Mac.',
          '[MacWhisper Review](/power-local-llm/macwhisper-review) — a Mac-first Whisper transcription app.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Vocatim Review: 10-Minute Limit and Model Downloads',
      description: 'Vocatim review: App Store transcription app for iPhone, iPad, Mac and Apple Watch with on-device local AI. Free limit, price, requirements, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/vocatim-review',
      inLanguage: 'en',
      datePublished: '2026-12-26',
      dateModified: '2026-12-26',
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
        audienceType: 'People evaluating an on-device transcription app for Apple devices',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Vocatim',
          url: 'https://vocatim.app',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'iOS, iPadOS, macOS, watchOS',
          softwareVersion: '1.9.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vocatim-review',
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
          name: 'Vocatim Review',
          item: 'https://www.promptquorum.com/power-local-llm/vocatim-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Vocatim-Rezension: 10-Minuten-Limit und Modell-Downloads',
    seoTitle: 'Vocatim-Rezension: 10-Minuten-Limit, Modell-Downloads',
    intro: 'Vocatim ist eine Transkriptions-App aus dem App Store für iPhone, iPad, Mac und Apple Watch, die laut Hersteller auf dem Gerät mit lokaler KI transkribiert, Sprecher kennzeichnet und zusammenfasst. Diese Rezension gibt App-Store-Eintrag, Website, Support-Seiten und Datenschutzerklärung wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Laut Hersteller transkribiert Vocatim auf iPhone und Mac ohne Cloud, doch nur 10 Minuten je Aufnahme sind gratis und Modelle werden zuerst geladen.',
    twitterDescription: 'Laut Hersteller transkribiert Vocatim auf iPhone und Mac ohne Cloud, doch nur 10 Minuten je Aufnahme sind gratis und Modelle werden zuerst geladen.',
    audience: 'Menschen, die wissen möchten, was Vocatim auf dem Gerät leistet, was die kostenlose Version begrenzt, was heruntergeladen werden muss und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vocatim Rezension',
    targetKeywords: [
      'vocatim rezension',
      'vocatim app',
      'vocatim offline transkription',
      'vocatim.app',
      'vocatim preis',
      'vocatim datenschutz',
      'offline transkription iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim (Version 1.9.0, laut App Store am 4. Dezember 2026 aktualisiert) ist ein kostenloser Download, der laut Eintrag die ersten 10 Minuten jeder Aufnahme gratis transkribiert und für längere Aufnahmen einen einmaligen Kauf verlangt.** Laut Hersteller laufen Aufnahme, Transkription, Sprecherkennzeichnung und Zusammenfassung lokal auf dem Gerät, nachdem Sprach- und Sprachmodelle geladen wurden.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Vocatim offline?',
        answer: 'Laut Hersteller ja, sobald die Sprach- und Sprachmodelle geladen sind: Beim ersten Start braucht es eine Verbindung, danach laufen Aufnahme, Transkription und Zusammenfassung ohne. Auch die Übersetzung funktioniert offline, nachdem Apple jede Sprache einmal geladen hat.',
        bullets: [
          'Kostenloser Download; die ersten 10 Minuten jeder Aufnahme sind gratis, ein einmaliger Kauf hebt die Grenze auf.',
          'Läuft auf iPhone und iPad (iOS 17.0 oder neuer), Mac (macOS 14.0 oder neuer, Apple M1 oder neuer) und Apple Watch (watchOS 10.0 oder neuer).',
          'Laut Hersteller gibt es kein Konto, keine Analyse und keinen Server für Aufnahmen.',
          'PromptQuorum hat die App nicht ausgeführt; alle Angaben unten sind Aussagen des Herstellers.',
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
        label: 'Bevor Sie Vocatim installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Vocatim?',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatim ist eine App-Store-App, die Audio aufnimmt oder importiert und laut Hersteller auf dem Gerät in ein Transkript mit Sprecherkennzeichnung und eine Zusammenfassung verwandelt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, lassen sie ihre Sprach- und Sprachmodelle einmal laden, nehmen ein Gespräch auf oder importieren es und lesen, durchsuchen oder exportieren den Text; die ersten 10 Minuten jeder Aufnahme kosten nichts.',
          },
        ],
        items: [
          'Pflege: Der App Store nennt Version 1.9.0, aktualisiert am 4. Dezember 2026 und erstmals am 19. August 2026 veröffentlicht; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Preis: kostenloser Download; die Website des Herstellers nennt einen einmaligen Kauf für 39,99 € auf seiner deutschen Seite, ohne Abo.',
          'Lokale KI: Die auf der Support-Seite genannten Modelle Whisper, Parakeet und Qwen3.5 laufen laut Hersteller nach einmaligem Download auf dem Gerät.',
          'Hersteller: Verkäufer ist ein Einzelentwickler; weder Datenschutzerklärung noch Website nennen eine Firmenadresse oder ein Land.',
          'Grundlage: App-Store-Eintrag, Website, Support-Seiten und Datenschutzerklärung, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Vocatim weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Genauigkeit und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Vocatim installieren',
        content: '**Die kostenlose Version von Vocatim endet bei 10 Minuten je Aufnahme, und die Sprach- und Sprachmodelle werden aus dem Internet geladen, bevor die App offline arbeiten kann.**',
        items: [
          'Was der Store-Titel nicht in den Vordergrund stellt: Laut [Website des Herstellers](https://vocatim.app/de/) sind nur die ersten 10 Minuten jeder Aufnahme gratis; ein einmaliger Kauf schaltet unbegrenzte Länge frei und kostet dort 39,99 €.',
          'Bekannte Grenzen: Die Übersetzung braucht iOS, iPadOS oder macOS 26.4 oder neuer, der Gesprächsmodus deckt acht Sprachen ab, und Live-Untertitel brauchen ein Live-Transkriptionsmodell, das es nicht für jede Sprache gibt, etwa Chinesisch oder Norwegisch, laut [Support-Seite](https://vocatim.app/support/).',
          'Vorsicht: Laut [Datenschutzerklärung](https://vocatim.app/privacy/) stammen die Modelle von der Cloudflare-Spiegelung des Herstellers und von Hugging Face, die Ihre IP-Adresse sehen; auf dem Mac kann der optionale Zugriff für KI-Apps Transkripte an einen von Ihnen eingerichteten Online-Anbieter weitergeben. Die Support-Seite bittet darum, vor Aufnahmen anderer Personen deren Einwilligung einzuholen.',
          'Alternativen: [Aiko](/de/power-local-llm/aiko-review), [Whisper Notes](/de/power-local-llm/whisper-notes-review) oder [MacWhisper](/de/power-local-llm/macwhisper-review).',
          'Was diese Seite ergänzt: Grenzen, Downloads und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Vocatim nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'Was ist Vocatim?',
        content: [
          '**Vocatim ist eine Transkriptions-App, die laut Hersteller Audio aufnimmt oder importiert und auf dem Gerät Text, Sprecherkennzeichnung, eine Zusammenfassung und Antworten auf Fragen zur Aufnahme liefert.** Der [App-Store-Eintrag](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) beschreibt eine universelle App für iPhone, iPad und Mac mit Apple-Watch-Begleiter; Verkäufer ist ein Einzelentwickler, die Kategorie lautet Dienstprogramme.',
          'Die [Website](https://vocatim.app/de/) des Herstellers nennt Funktionen wie Ordner, Übersetzung mit Apples Übersetzung auf dem Gerät, einen Gesprächsmodus für zwei Personen, Kurzbefehle-Aktionen und die Übergabe einer Aufnahme vom iPhone an den Mac. Die [Support-Seite](https://vocatim.app/support/) nennt die verwendeten Modelle: Whisper für genaue Transkription, Parakeet v3 und Nemotron für schnelle Transkription und Qwen3.5 für Zusammenfassungen und Fragen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Vocatim wird über den App Store geladen; der Eintrag umfasst iPhone, iPad, Mac und Apple Watch.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) (iOS 17.0 oder neuer)',
          },
          {
            Option: 'Mac',
            'So erhalten Sie es': 'Derselbe Eintrag (macOS 14.0 oder neuer, Apple M1 oder neuer)',
          },
          {
            Option: 'Apple Watch',
            'So erhalten Sie es': 'Begleit-App (watchOS 10.0 oder neuer)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[vocatim.app](https://vocatim.app/de/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            Option: 'Support und Modelllizenzen',
            'So erhalten Sie es': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: 'Geprüfte Version: 1.9.0, laut App-Store-Abfrage am 4. Dezember 2026 aktualisiert und damit das neueste Upstream-Update zum Prüfzeitpunkt. Die App selbst ist etwa 90 MB groß; Modelle werden separat geladen, ihre Größen standen auf den gelesenen Seiten nicht. Der kostenlose Download enthält In-App-Käufe. PromptQuorum hat die App weder installiert noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Sie brauchen ein aktuelles Apple-Gerät, und die gewählten Modelle bestimmen den Speicherbedarf.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'iOS oder iPadOS 17.0 oder neuer',
          },
          {
            Punkt: 'Mac',
            'Das sagen die Quellen': 'macOS 14.0 oder neuer, Apple M1 oder neuer',
          },
          {
            Punkt: 'Apple Watch',
            'Das sagen die Quellen': 'watchOS 10.0 oder neuer',
          },
          {
            Punkt: 'Zusammenfassungsmodell',
            'Das sagen die Quellen': 'Qwen3.5 4B braucht 8 GB Speicher auf iPhone oder iPad; 9B braucht 16 GB auf dem Mac',
          },
          {
            Punkt: 'Übersetzung',
            'Das sagen die Quellen': 'iOS, iPadOS oder macOS 26.4 oder neuer',
          },
          {
            Punkt: 'Meeting-Audio am Mac',
            'Das sagen die Quellen': 'macOS 15.2 oder neuer',
          },
          {
            Punkt: 'Internet',
            'Das sagen die Quellen': 'Erste Modell- und Sprach-Downloads',
          },
        ],
        note: 'Es gibt keine veröffentlichten Angaben zu Geschwindigkeit oder Akkuverbrauch, daher ist die Leistung auf Ihrem Gerät unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von Website, Support-Seiten oder Store-Eintrag des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Aufnehmen oder importieren.** Mikrofonaufnahme, Audiodateien und Sprachmemos; der Text erscheint während der Aufnahme, und eine Live-Notiz hebt Entscheidungen und Aufgaben hervor.',
          '**Sprecher.** Stimmen werden getrennt, lassen sich benennen und werden in späteren Aufnahmen wiedererkannt; Transkripte lassen sich als Word, TXT, SRT, VTT, Markdown oder JSON exportieren.',
          '**Zusammenfassungen und Fragen.** Ein lokales KI-Modell schreibt eine Zusammenfassung und beantwortet Fragen zu einer Aufnahme oder zur ganzen Bibliothek.',
          '**Übersetzung.** Apples Übersetzung auf dem Gerät für Aufnahmen, Zusammenfassungen und Live-Untertitel; der Gesprächsmodus arbeitet zwischen zwei von acht Sprachen.',
          '**Apple Watch und Mac.** Die Uhr nimmt bis zu 3 Stunden selbst auf und sendet das Audio ans iPhone; auf dem Mac lässt sich Meeting-Audio anderer Apps ohne Bot aufnehmen.',
          '**Automatisierung.** Kurzbefehle- und Siri-Aktionen; optionaler Mac-Zugriff für KI-Apps wie Claude Desktop, standardmäßig aus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung erhebt Vocatim keine Daten, und der Inhalt von Aufnahmen wird weder an den Hersteller noch an einen Transkriptionsdienst gesendet.** Der einzige Server des Herstellers verteilt Modelldateien; Downloads kommen auch von Hugging Face, und beide sehen Ihre IP-Adresse und die angeforderte Datei.',
          'Die Erklärung, zuletzt am 4. Dezember 2026 aktualisiert, ergänzt: iCloud-Synchronisierung ist optional, ein Ortsname geht an Apples Kartendienst, wenn Sie Orte speichern, und Apple kann Nutzungskennzahlen zum Übersetzungs-Framework ohne den Text erfassen. Die Website nennt das App-Store-Datenschutzlabel „Data Not Collected“.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Auditergebnisse. PromptQuorum hat den Netzwerkverkehr nicht geprüft. Die Support-Seite bittet darum, vor einer Aufnahme alle Beteiligten zu informieren und ihre Einwilligung einzuholen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die Interviews oder Besprechungen mit dem iPhone aufnehmen** und Text ohne Audio-Upload möchten, sofern die Aussagen des Herstellers zutreffen.',
          '**Mac-Nutzer in Online-Calls,** die Systemton ohne Bot im Meeting aufnehmen möchten (macOS 15.2 oder neuer).',
          '**Käufer, die Abos meiden** und nach den freien 10 Minuten einen einmaligen Kauf akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Geschwindigkeit.** Der Hersteller veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufnahmen verarbeitet.',
          '**Lokale Verarbeitung.** Der Netzwerkverkehr wurde nicht geprüft; die Angaben stammen aus Erklärung und Website.',
          '**Modellgrößen.** Die Download-Größen standen auf den gelesenen Seiten nicht.',
          '**Betreiber und Land.** Die Website nennt eine Einzelperson als Verkäufer, aber keine Adresse, kein Impressum und kein Land; deshalb wird keine Länderflagge gezeigt.',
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
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Aiko](/de/power-local-llm/aiko-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Einmalkauf / Closed Source',
            'Wichtigster Unterschied': 'Whisper-Transkription auf dem Gerät, laut Hersteller',
          },
          {
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Einmalkauf / Closed Source',
            'Wichtigster Unterschied': 'Transkription auf dem Gerät, die im Flugmodus funktioniert, laut Hersteller',
          },
          {
            App: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            Plattformen: 'Mac, iPhone',
            'Preis / Lizenz': 'Gratis-Stufe und Bezahl-Upgrade / proprietär',
            'Wichtigster Unterschied': 'Whisper-App mit Mac-Schwerpunkt und iPhone-Ausgabe',
          },
          {
            App: '[Notely Voice](/de/power-local-llm/notely-voice-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Gratis-Stufe und Bezahltarife / proprietär',
            'Wichtigster Unterschied': 'Sprachnotizen mit privaten und Cloud-KI-Optionen',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde mit Vocatim verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Vocatim kostenlos?',
            a: 'Der Download ist kostenlos, und die ersten 10 Minuten jeder Aufnahme sind gratis, inklusive Sprecherkennzeichnung und Zusammenfassung. Ein einmaliger Kauf hebt die Zeitgrenzen auf; die Website des Herstellers nennt 39,99 € und sagt, es gebe kein Abo. Der Preis kann je nach Land abweichen.',
          },
          {
            q: 'Lädt Vocatim meine Aufnahmen hoch?',
            a: 'Laut Datenschutzerklärung nein: Aufnahmeinhalte gehen weder an den Hersteller noch an einen Transkriptionsdienst. Modell-Downloads und die optionale iCloud-Synchronisierung nutzen das Internet.',
          },
          {
            q: 'Kann Vocatim am Mac einen Zoom- oder Teams-Call aufnehmen?',
            a: 'Laut Hersteller mischt es ab macOS 15.2 den Ton anderer Apps mit Ihrem Mikrofon, ohne dass ein Bot beitritt; FaceTime-Anrufe und vom iPhone übergebene Anrufe werden nicht erfasst.',
          },
          {
            q: 'Läuft es auf der Apple Watch?',
            a: 'Ja, laut Support-Seite: Die Uhr kann mit ihrem eigenen Mikrofon bis zu 3 Stunden aufnehmen und sendet die Aufnahme ans iPhone, das sie transkribiert; die Uhr transkribiert nicht.',
          },
          {
            q: 'Was ist die neueste Version von Vocatim?',
            a: 'Der App Store nennt [Version 1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706), aktualisiert am 4. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Vocatim ist eine kürzlich aktualisierte App-Store-App, die laut Hersteller Aufnahme, Transkription, Sprecherkennzeichnung und Zusammenfassung auf dem Gerät hält und für unbegrenzte Länge einmalig kostet. Dagegen endet die kostenlose Stufe bei 10 Minuten je Aufnahme, Modelle müssen zuerst geladen werden, die Übersetzung braucht die neuesten Betriebssysteme, und keine Aussage zu Genauigkeit oder Datenschutz wurde hier getestet. Probieren Sie die freien 10 Minuten an einer unkritischen Aufnahme, bevor Sie zahlen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Vocatim-Website](https://vocatim.app/de/) — Produktübersicht und Preis, geprüft am 26. Dezember 2026.',
          '[Vocatim im App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — Version, Voraussetzungen und Eintragstext.',
          '[Vocatim-Support](https://vocatim.app/support/) — Modelle, Sprachen, Details zu Mac und Apple Watch.',
          '[Vocatim-Datenschutzerklärung](https://vocatim.app/privacy/) — zuletzt aktualisiert am 4. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Aiko-Rezension](/de/power-local-llm/aiko-review) — eine Whisper-Transkriptions-App für Apple-Geräte.',
          '[Whisper-Notes-Rezension](/de/power-local-llm/whisper-notes-review) — eine Transkriptions-App auf dem Gerät für iPhone und Mac.',
          '[MacWhisper-Rezension](/de/power-local-llm/macwhisper-review) — eine Whisper-Transkriptions-App mit Mac-Schwerpunkt.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Reseña de Vocatim: límite de 10 minutos y descarga de modelos',
    seoTitle: 'Reseña de Vocatim: límite de 10 min y descarga de modelos',
    intro: 'Vocatim es una app de transcripción de la App Store para iPhone, iPad, Mac y Apple Watch que, según su fabricante, transcribe, etiqueta a los hablantes y resume en el dispositivo con IA local. Esta reseña refleja su ficha de la App Store, su web, sus páginas de ayuda y su política de privacidad, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Según su fabricante, Vocatim transcribe en iPhone y Mac sin nube, pero solo 10 minutos por grabación son gratis y los modelos se descargan antes.',
    twitterDescription: 'Según su fabricante, Vocatim transcribe en iPhone y Mac sin nube, pero solo 10 minutos por grabación son gratis y los modelos se descargan antes.',
    audience: 'Personas que quieren saber qué hace Vocatim en el dispositivo, qué limita la versión gratuita, qué hay que descargar y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Vocatim',
    targetKeywords: [
      'reseña vocatim',
      'app vocatim',
      'vocatim transcripción sin conexión',
      'vocatim.app',
      'precio vocatim',
      'vocatim privacidad',
      'transcripción sin conexión iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim (versión 1.9.0, actualizada el 4 de diciembre de 2026 según la App Store) es una descarga gratuita que, según su ficha, transcribe gratis los primeros 10 minutos de cada grabación y cobra un desbloqueo único para las más largas.** Según el fabricante, la grabación, la transcripción, las etiquetas de hablante y los resúmenes se ejecutan en local en el dispositivo, una vez descargados los modelos de voz y de lenguaje.',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Vocatim sin conexión?',
        answer: 'Según su fabricante, sí, una vez descargados los modelos de voz y de lenguaje: el primer arranque necesita conexión y después la grabación, la transcripción y los resúmenes funcionan sin ella. La traducción también funciona sin conexión cuando Apple ha descargado cada idioma una vez.',
        bullets: [
          'Descarga gratuita; los primeros 10 minutos de cada grabación son gratis y una compra única quita el límite.',
          'Funciona en iPhone y iPad (iOS 17.0 o posterior), Mac (macOS 14.0 o posterior, Apple M1 o posterior) y Apple Watch (watchOS 10.0 o posterior).',
          'El fabricante dice que no hay cuenta, ni analítica, ni servidor para las grabaciones.',
          'PromptQuorum no la ha ejecutado; todo el comportamiento descrito abajo es una afirmación del fabricante.',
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
        label: 'Antes de instalar Vocatim',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Vocatim?',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatim es una app de la App Store que graba o importa audio y, según su fabricante, lo convierte en el dispositivo en una transcripción con hablantes etiquetados y un resumen.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, dejas que descargue una vez sus modelos de voz y de lenguaje, grabas o importas una conversación y lees, buscas o exportas el texto; los primeros 10 minutos de cada grabación no cuestan nada.',
          },
        ],
        items: [
          'Mantenimiento: la App Store indica la versión 1.9.0, actualizada el 4 de diciembre de 2026 y publicada por primera vez el 19 de agosto de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Precio: descarga gratuita; la web del fabricante indica un desbloqueo único de 39,99 € en España, sin suscripción.',
          'IA local: los modelos Whisper, Parakeet y Qwen3.5 citados en su página de ayuda se ejecutan en el dispositivo tras una descarga única, según el fabricante.',
          'Fabricante: el vendedor es un desarrollador individual; ni la política de privacidad ni la web indican dirección de empresa ni país.',
          'Base: ficha de la App Store, web, páginas de ayuda y política de privacidad, leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Vocatim. Las afirmaciones de abajo sobre velocidad, precisión y privacidad son del fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Vocatim',
        content: '**La versión gratuita de Vocatim termina a los 10 minutos por grabación, y los modelos de voz y de lenguaje se descargan de internet antes de que la app pueda funcionar sin conexión.**',
        items: [
          'Lo que el título de la tienda no destaca: según la [web del fabricante](https://vocatim.app/es/), solo los primeros 10 minutos de cada grabación son gratis; una compra única desbloquea la duración ilimitada y allí cuesta 39,99 €.',
          'Límites conocidos: la traducción necesita iOS, iPadOS o macOS 26.4 o posterior, el modo conversación cubre ocho idiomas y los subtítulos en vivo requieren un modelo de transcripción en directo que no existe para todos los idiomas, por ejemplo chino o noruego, según su [página de ayuda](https://vocatim.app/support/).',
          'Precaución: según la [política de privacidad](https://vocatim.app/privacy/), los modelos vienen del espejo de Cloudflare del fabricante y de Hugging Face, que ven tu dirección IP; en Mac, el acceso opcional para apps de IA puede pasar transcripciones a un proveedor en línea que configures tú. La página de ayuda pide obtener el consentimiento antes de grabar a otras personas.',
          'Alternativas: [Aiko](/es/power-local-llm/aiko-review), [Whisper Notes](/es/power-local-llm/whisper-notes-review) o [MacWhisper](/es/power-local-llm/macwhisper-review).',
          'Lo que añade esta página: límites, descargas y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Vocatim.',
      },
      overview: {
        id: 'what-is-vocatim',
        title: '¿Qué es Vocatim?',
        content: [
          '**Vocatim es una app de transcripción que, según su fabricante, graba o importa audio y produce en el dispositivo texto, etiquetas de hablante, un resumen y respuestas a preguntas sobre la grabación.** La [ficha de la App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) describe una app universal para iPhone, iPad y Mac con una app complementaria para Apple Watch; el vendedor es un desarrollador individual y la categoría es Utilidades.',
          'La [web](https://vocatim.app/es/) del fabricante menciona funciones como carpetas, traducción con la traducción en el dispositivo de Apple, un modo conversación para dos personas, acciones de Atajos y el traspaso de una grabación del iPhone al Mac. Su [página de ayuda](https://vocatim.app/support/) nombra los modelos usados: Whisper para la transcripción precisa, Parakeet v3 y Nemotron para la rápida, y Qwen3.5 para resúmenes y preguntas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Vocatim se descarga desde la App Store; la ficha cubre iPhone, iPad, Mac y Apple Watch.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) (iOS 17.0 o posterior)',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha (macOS 14.0 o posterior, Apple M1 o posterior)',
          },
          {
            'Opción': 'Apple Watch',
            'Cómo conseguirla': 'App complementaria (watchOS 10.0 o posterior)',
          },
          {
            'Opción': 'Web',
            'Cómo conseguirla': '[vocatim.app](https://vocatim.app/es/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            'Opción': 'Ayuda y licencias de modelos',
            'Cómo conseguirla': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: 'Versión revisada: 1.9.0, actualizada el 4 de diciembre de 2026 según la consulta a la App Store, la última actualización del proyecto en el momento de la revisión. La app pesa unos 90 MB; los modelos se descargan aparte y sus tamaños no figuraban en las páginas leídas. La descarga gratuita incluye compras dentro de la app. PromptQuorum no la instaló ni la ejecutó.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Necesitas un dispositivo Apple reciente, y los modelos que elijas determinan la memoria que se usa.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS o iPadOS 17.0 o posterior',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 14.0 o posterior, Apple M1 o posterior',
          },
          {
            Elemento: 'Apple Watch',
            'Qué dicen las fuentes': 'watchOS 10.0 o posterior',
          },
          {
            Elemento: 'Modelo de resumen',
            'Qué dicen las fuentes': 'Qwen3.5 4B necesita 8 GB de memoria en iPhone o iPad; 9B necesita 16 GB en Mac',
          },
          {
            Elemento: 'Traducción',
            'Qué dicen las fuentes': 'iOS, iPadOS o macOS 26.4 o posterior',
          },
          {
            Elemento: 'Audio de reuniones en Mac',
            'Qué dicen las fuentes': 'macOS 15.2 o posterior',
          },
          {
            Elemento: 'Internet',
            'Qué dicen las fuentes': 'Primeras descargas de modelos e idiomas',
          },
        ],
        note: 'No se publican cifras de velocidad ni de batería, así que el rendimiento en tu dispositivo es desconocido.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web, las páginas de ayuda o la ficha de la tienda del fabricante; nada se ha probado.**',
        ],
        items: [
          '**Grabar o importar.** Grabación con micrófono, archivos de audio y envíos desde Notas de voz; el texto aparece mientras grabas y una nota en vivo destaca decisiones y tareas.',
          '**Hablantes.** Las voces se separan, se pueden nombrar y se reconocen en grabaciones posteriores; las transcripciones se exportan a Word, TXT, SRT, VTT, Markdown o JSON.',
          '**Resúmenes y preguntas.** Un modelo de IA local escribe un resumen y responde preguntas sobre una grabación o toda la biblioteca.',
          '**Traducción.** Traducción en el dispositivo de Apple para grabaciones, resúmenes y subtítulos en vivo; el modo conversación funciona entre dos de ocho idiomas.',
          '**Apple Watch y Mac.** El reloj graba por sí solo hasta 3 horas y envía el audio al iPhone; en Mac se puede grabar el audio de reuniones de otras apps sin bot.',
          '**Automatización.** Acciones de Atajos y Siri; acceso opcional en Mac para apps de IA como Claude Desktop, desactivado por defecto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, Vocatim no recopila datos y el contenido de las grabaciones nunca se envía al fabricante ni a un servicio de transcripción.** El único servidor del fabricante reparte archivos de modelos; las descargas también vienen de Hugging Face, y ambos ven tu dirección IP y el archivo solicitado.',
          'La política, actualizada por última vez el 4 de diciembre de 2026, añade que la sincronización con iCloud es opcional, que un nombre de lugar va al servicio de mapas de Apple si guardas ubicaciones, y que Apple puede recoger métricas de uso de su framework de traducción, sin el texto. La web afirma que la etiqueta de privacidad de la App Store es «Data Not Collected».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del fabricante, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red. La página de ayuda pide avisar a todos y obtener su consentimiento antes de grabar una conversación.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que graban entrevistas o reuniones con un iPhone** y quieren texto sin subir el audio, si las afirmaciones del fabricante se cumplen.',
          '**Usuarios de Mac en llamadas en línea** que quieren grabar el sonido del sistema sin un bot en la reunión (macOS 15.2 o posterior).',
          '**Compradores que rehúyen las suscripciones** y aceptan una compra única tras los 10 minutos gratis.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** El fabricante no publica ningún benchmark y PromptQuorum no procesó grabaciones.',
          '**Procesamiento en el dispositivo.** No se inspeccionó el tráfico de red; las afirmaciones proceden de la política y la web.',
          '**Tamaño de los modelos.** Los tamaños de descarga no figuraban en las páginas leídas.',
          '**Responsable y país.** La web nombra a una persona individual como vendedor, pero no da dirección, aviso legal ni país, así que no se muestra bandera de sede.',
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
            App: '[Aiko](/es/power-local-llm/aiko-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Compra única / código cerrado',
            'Diferencia clave': 'Transcripción Whisper en el dispositivo, según su fabricante',
          },
          {
            App: '[Whisper Notes](/es/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Compra única / código cerrado',
            'Diferencia clave': 'Transcripción en el dispositivo que funciona en modo avión, según su fabricante',
          },
          {
            App: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone',
            'Precio / licencia': 'Nivel gratis y mejora de pago / propietaria',
            'Diferencia clave': 'App Whisper centrada en Mac con edición para iPhone',
          },
          {
            App: '[Notely Voice](/es/power-local-llm/notely-voice-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Nivel gratis y planes de pago / propietaria',
            'Diferencia clave': 'Notas de voz con opciones de IA privada y en la nube',
          },
        ],
        note: 'Los datos de los competidores cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app. Ninguna se probó frente a Vocatim.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Vocatim?',
            a: 'La descarga es gratuita y los primeros 10 minutos de cada grabación también, con etiquetas de hablante y resumen incluidos. Una compra única quita los límites de tiempo; la web del fabricante indica 39,99 € y dice que no hay suscripción. El precio puede variar según el país.',
          },
          {
            q: '¿Sube Vocatim mis grabaciones?',
            a: 'Según su política de privacidad, no: el contenido de las grabaciones no se envía ni al fabricante ni a ningún servicio de transcripción. Las descargas de modelos y la sincronización opcional con iCloud sí usan internet.',
          },
          {
            q: '¿Puede Vocatim grabar una llamada de Zoom o Teams en Mac?',
            a: 'Según el fabricante, desde macOS 15.2 mezcla el audio de otras apps con tu micrófono sin que un bot se una a la llamada; las llamadas de FaceTime y las traspasadas desde un iPhone no se capturan.',
          },
          {
            q: '¿Funciona en Apple Watch?',
            a: 'Sí, según la página de ayuda: el reloj puede grabar con su propio micrófono hasta 3 horas y envía la grabación al iPhone, que la transcribe; el reloj no transcribe.',
          },
          {
            q: '¿Cuál es la última versión de Vocatim?',
            a: 'La App Store indica la [versión 1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706), actualizada el 4 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Vocatim es una app de la App Store actualizada hace poco que, según su fabricante, mantiene en el dispositivo la grabación, la transcripción, las etiquetas de hablante y los resúmenes, y cobra una sola vez por la duración ilimitada. En contra, el nivel gratuito termina a los 10 minutos por grabación, los modelos deben descargarse antes, la traducción exige los sistemas más recientes y ninguna de sus afirmaciones de precisión o privacidad se probó aquí. Prueba los 10 minutos gratis con una grabación no sensible antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Vocatim](https://vocatim.app/es/) — resumen del producto y precio, comprobados el 26 de diciembre de 2026.',
          '[Vocatim en la App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — versión, requisitos y texto de la ficha.',
          '[Ayuda de Vocatim](https://vocatim.app/support/) — modelos, idiomas, detalles de Mac y Apple Watch.',
          '[Política de privacidad de Vocatim](https://vocatim.app/privacy/) — actualizada por última vez el 4 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Aiko](/es/power-local-llm/aiko-review) — una app de transcripción Whisper para dispositivos Apple.',
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — una app de transcripción en el dispositivo para iPhone y Mac.',
          '[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — una app de transcripción Whisper centrada en Mac.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Avis Vocatim : limite de 10 minutes et modèles à télécharger',
    seoTitle: 'Avis Vocatim : limite de 10 min et modèles à télécharger',
    intro: 'Vocatim est une application de transcription de l’App Store pour iPhone, iPad, Mac et Apple Watch qui, selon son éditeur, transcrit, identifie les locuteurs et résume sur l’appareil avec une IA locale. Cet avis reflète la fiche App Store, le site, les pages d’aide et la politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Selon son éditeur, Vocatim transcrit sur iPhone et Mac sans cloud, mais seules 10 minutes par enregistrement sont gratuites ; modèles à télécharger.',
    twitterDescription: 'Selon son éditeur, Vocatim transcrit sur iPhone et Mac sans cloud, mais seules 10 minutes par enregistrement sont gratuites ; modèles à télécharger.',
    audience: 'Les personnes qui veulent savoir ce que Vocatim fait sur l’appareil, ce que limite la version gratuite, ce qu’il faut télécharger et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Vocatim',
    targetKeywords: [
      'avis vocatim',
      'application vocatim',
      'vocatim transcription hors ligne',
      'vocatim.app',
      'prix vocatim',
      'vocatim confidentialité',
      'transcription hors ligne iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim (version 1.9.0, mise à jour le 4 décembre 2026 d’après l’App Store) se télécharge gratuitement et, selon sa fiche, transcrit gratuitement les 10 premières minutes de chaque enregistrement, puis demande un achat unique pour les enregistrements plus longs.** Selon l’éditeur, l’enregistrement, la transcription, l’identification des locuteurs et les résumés s’exécutent localement sur l’appareil, une fois les modèles de parole et de langage téléchargés.',
    quickAnswerTop: {
      fr: {
        question: 'Vocatim fonctionne-t-il hors ligne ?',
        answer: 'Selon son éditeur, oui, une fois les modèles de parole et de langage téléchargés : le premier lancement exige une connexion, puis l’enregistrement, la transcription et les résumés fonctionnent sans. La traduction fonctionne aussi hors ligne après qu’Apple a téléchargé chaque langue une fois.',
        bullets: [
          'Téléchargement gratuit ; les 10 premières minutes de chaque enregistrement sont gratuites, un achat unique lève la limite.',
          'Fonctionne sur iPhone et iPad (iOS 17.0 ou plus récent), Mac (macOS 14.0 ou plus récent, Apple M1 ou plus récent) et Apple Watch (watchOS 10.0 ou plus récent).',
          'L’éditeur affirme qu’il n’y a ni compte, ni outil d’analyse, ni serveur pour les enregistrements.',
          'PromptQuorum ne l’a pas exécutée ; tout le comportement décrit ci-dessous est une déclaration de l’éditeur.',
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
        label: 'Avant d’installer Vocatim',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Vocatim ?',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatim est une application de l’App Store qui enregistre ou importe de l’audio et, selon son éditeur, le transforme sur l’appareil en transcription avec locuteurs identifiés et en résumé.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’application, la laissez télécharger une fois ses modèles de parole et de langage, enregistrez ou importez une conversation, puis lisez, recherchez ou exportez le texte ; les 10 premières minutes de chaque enregistrement ne coûtent rien.',
          },
        ],
        items: [
          'Maintenance : l’App Store indique la version 1.9.0, mise à jour le 4 décembre 2026 et publiée pour la première fois le 19 août 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : téléchargement gratuit ; le site de l’éditeur indique un achat unique à 39,99 € sur sa page française, sans abonnement.',
          'IA locale : les modèles Whisper, Parakeet et Qwen3.5 cités sur la page d’aide s’exécutent, selon l’éditeur, sur l’appareil après un téléchargement unique.',
          'Éditeur : le vendeur est un développeur individuel ; ni la politique de confidentialité ni le site n’indiquent d’adresse d’entreprise ou de pays.',
          'Base : fiche App Store, site, pages d’aide et politique de confidentialité, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Vocatim. Les affirmations ci-dessous sur la vitesse, la précision et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Vocatim',
        content: '**La version gratuite de Vocatim s’arrête à 10 minutes par enregistrement, et les modèles de parole et de langage se téléchargent sur Internet avant que l’application puisse fonctionner hors ligne.**',
        items: [
          'Ce que le titre du store ne met pas en avant : d’après le [site de l’éditeur](https://vocatim.app/fr/), seules les 10 premières minutes de chaque enregistrement sont gratuites ; un achat unique débloque la durée illimitée et y est affiché à 39,99 €.',
          'Limites connues : la traduction exige iOS, iPadOS ou macOS 26.4 ou plus récent, le mode conversation couvre huit langues, et les sous-titres en direct demandent un modèle de transcription en direct qui n’existe pas pour toutes les langues, par exemple le chinois ou le norvégien, d’après la [page d’aide](https://vocatim.app/support/).',
          'Prudence : selon la [politique de confidentialité](https://vocatim.app/privacy/), les modèles viennent du miroir Cloudflare de l’éditeur et de Hugging Face, qui voient votre adresse IP ; sur Mac, l’accès optionnel des applications d’IA peut transmettre des transcriptions à un fournisseur en ligne que vous configurez. La page d’aide demande d’obtenir le consentement avant d’enregistrer d’autres personnes.',
          'Alternatives : [Aiko](/fr/power-local-llm/aiko-review), [Whisper Notes](/fr/power-local-llm/whisper-notes-review) ou [MacWhisper](/fr/power-local-llm/macwhisper-review).',
          'Ce que cette page ajoute : limites, téléchargements et circulation des données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Vocatim.',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'Qu’est-ce que Vocatim ?',
        content: [
          '**Vocatim est une application de transcription qui, selon son éditeur, enregistre ou importe de l’audio et produit sur l’appareil du texte, des locuteurs identifiés, un résumé et des réponses à des questions sur l’enregistrement.** La [fiche App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) décrit une application universelle pour iPhone, iPad et Mac avec une application compagnon pour Apple Watch ; le vendeur est un développeur individuel et la catégorie est Utilitaires.',
          'Le [site](https://vocatim.app/fr/) de l’éditeur cite des fonctions comme les dossiers, la traduction avec la traduction sur l’appareil d’Apple, un mode conversation pour deux personnes, des actions Raccourcis et le transfert d’un enregistrement de l’iPhone vers le Mac. Sa [page d’aide](https://vocatim.app/support/) nomme les modèles utilisés : Whisper pour la transcription précise, Parakeet v3 et Nemotron pour la transcription rapide, et Qwen3.5 pour les résumés et les questions.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Vocatim se télécharge depuis l’App Store ; la fiche couvre iPhone, iPad, Mac et Apple Watch.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) (iOS 17.0 ou plus récent)',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Même fiche (macOS 14.0 ou plus récent, Apple M1 ou plus récent)',
          },
          {
            Option: 'Apple Watch',
            'Comment l’obtenir': 'Application compagnon (watchOS 10.0 ou plus récent)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[vocatim.app](https://vocatim.app/fr/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            Option: 'Aide et licences des modèles',
            'Comment l’obtenir': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: 'Version examinée : 1.9.0, mise à jour le 4 décembre 2026 d’après la requête App Store, soit la dernière mise à jour en amont au moment de la vérification. L’application pèse environ 90 Mo ; les modèles se téléchargent séparément et leur taille n’était pas indiquée sur les pages lues. Le téléchargement gratuit comprend des achats intégrés. PromptQuorum ne l’a ni installée ni exécutée.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Il faut un appareil Apple récent, et les modèles choisis déterminent la mémoire utilisée.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS ou iPadOS 17.0 ou plus récent',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.0 ou plus récent, Apple M1 ou plus récent',
          },
          {
            'Élément': 'Apple Watch',
            'Ce que disent les sources': 'watchOS 10.0 ou plus récent',
          },
          {
            'Élément': 'Modèle de résumé',
            'Ce que disent les sources': 'Qwen3.5 4B exige 8 Go de mémoire sur iPhone ou iPad ; 9B exige 16 Go sur Mac',
          },
          {
            'Élément': 'Traduction',
            'Ce que disent les sources': 'iOS, iPadOS ou macOS 26.4 ou plus récent',
          },
          {
            'Élément': 'Audio de réunion sur Mac',
            'Ce que disent les sources': 'macOS 15.2 ou plus récent',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Premiers téléchargements de modèles et de langues',
          },
        ],
        note: 'Aucun chiffre de vitesse ou d’autonomie n’est publié ; les performances sur votre appareil sont donc inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site, des pages d’aide ou de la fiche du store de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Enregistrer ou importer.** Enregistrement au micro, fichiers audio et partages depuis Dictaphone ; le texte apparaît pendant l’enregistrement et une note en direct relève les décisions et les tâches.',
          '**Locuteurs.** Les voix sont séparées, peuvent être nommées et sont reconnues dans les enregistrements suivants ; les transcriptions s’exportent en Word, TXT, SRT, VTT, Markdown ou JSON.',
          '**Résumés et questions.** Un modèle d’IA locale rédige un résumé et répond à des questions sur un enregistrement ou sur toute la bibliothèque.',
          '**Traduction.** Traduction sur l’appareil d’Apple pour les enregistrements, les résumés et les sous-titres en direct ; le mode conversation fonctionne entre deux langues parmi huit.',
          '**Apple Watch et Mac.** La montre enregistre seule jusqu’à 3 heures et envoie l’audio à l’iPhone ; sur Mac, l’audio de réunion d’autres applications peut être enregistré sans robot.',
          '**Automatisation.** Actions Raccourcis et Siri ; accès optionnel sur Mac pour des applications d’IA comme Claude Desktop, désactivé par défaut.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**D’après sa politique de confidentialité, Vocatim ne collecte aucune donnée, et le contenu des enregistrements n’est jamais envoyé à l’éditeur ni à un service de transcription.** Le seul serveur de l’éditeur distribue les fichiers de modèles ; des téléchargements viennent aussi de Hugging Face, et les deux voient votre adresse IP et le fichier demandé.',
          'La politique, mise à jour le 4 décembre 2026, ajoute que la synchronisation iCloud est facultative, qu’un nom de lieu part vers le service de cartes d’Apple si vous enregistrez des lieux, et qu’Apple peut recueillir des statistiques d’usage de son framework de traduction, sans le texte. Le site indique que l’étiquette de confidentialité de l’App Store est « Data Not Collected ».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau. La page d’aide demande de prévenir tous les participants et d’obtenir leur consentement avant d’enregistrer une conversation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui enregistrent des entretiens ou des réunions avec un iPhone** et veulent du texte sans envoi de l’audio, si les déclarations de l’éditeur se vérifient.',
          '**Les utilisateurs de Mac en appel en ligne** qui veulent enregistrer le son du système sans robot dans la réunion (macOS 15.2 ou plus récent).',
          '**Les acheteurs qui n’aiment pas les abonnements** et acceptent un achat unique après les 10 minutes gratuites.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** L’éditeur ne publie aucun benchmark et PromptQuorum n’a traité aucun enregistrement.',
          '**Traitement sur l’appareil.** Le trafic réseau n’a pas été inspecté ; les affirmations viennent de la politique et du site.',
          '**Taille des modèles.** Les tailles de téléchargement n’étaient pas indiquées sur les pages lues.',
          '**Exploitant et pays.** Le site nomme une personne physique comme vendeur, mais ni adresse, ni mentions légales, ni pays ; aucun drapeau de siège n’est donc affiché.',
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
            App: '[Aiko](/fr/power-local-llm/aiko-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Achat unique / code fermé',
            'Différence clé': 'Transcription Whisper sur l’appareil, selon son éditeur',
          },
          {
            App: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Achat unique / code fermé',
            'Différence clé': 'Transcription sur l’appareil qui marche en mode avion, selon son éditeur',
          },
          {
            App: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            Plateformes: 'Mac, iPhone',
            'Prix / licence': 'Niveau gratuit et mise à niveau payante / propriétaire',
            'Différence clé': 'Application Whisper centrée sur le Mac, avec une édition iPhone',
          },
          {
            App: '[Notely Voice](/fr/power-local-llm/notely-voice-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Niveau gratuit et forfaits payants / propriétaire',
            'Différence clé': 'Notes vocales avec options d’IA privée et d’IA cloud',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application. Aucune n’a été testée face à Vocatim.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Vocatim est-il gratuit ?',
            a: 'Le téléchargement est gratuit et les 10 premières minutes de chaque enregistrement le sont aussi, avec identification des locuteurs et résumé inclus. Un achat unique lève les limites de durée ; le site de l’éditeur indique 39,99 € et précise qu’il n’y a pas d’abonnement. Le prix peut varier selon le pays.',
          },
          {
            q: 'Vocatim envoie-t-il mes enregistrements en ligne ?',
            a: 'D’après sa politique de confidentialité, non : le contenu des enregistrements n’est envoyé ni à l’éditeur ni à un service de transcription. Les téléchargements de modèles et la synchronisation iCloud facultative utilisent Internet.',
          },
          {
            q: 'Vocatim peut-il enregistrer un appel Zoom ou Teams sur Mac ?',
            a: 'Selon l’éditeur, à partir de macOS 15.2 il mélange le son d’autres applications avec votre micro sans qu’un robot rejoigne l’appel ; les appels FaceTime et ceux transférés depuis un iPhone ne sont pas capturés.',
          },
          {
            q: 'Fonctionne-t-il sur Apple Watch ?',
            a: 'Oui, d’après la page d’aide : la montre peut enregistrer avec son propre micro jusqu’à 3 heures et envoie l’enregistrement à l’iPhone, qui le transcrit ; la montre ne transcrit pas.',
          },
          {
            q: 'Quelle est la dernière version de Vocatim ?',
            a: 'L’App Store indique la [version 1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706), mise à jour le 4 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vocatim est une application de l’App Store mise à jour récemment qui, selon son éditeur, garde l’enregistrement, la transcription, les locuteurs et les résumés sur l’appareil et se paie une seule fois pour la durée illimitée. En contrepartie, le niveau gratuit s’arrête à 10 minutes par enregistrement, les modèles doivent d’abord être téléchargés, la traduction exige les systèmes les plus récents, et aucune affirmation de précision ou de confidentialité n’a été testée ici. Essayez les 10 minutes gratuites sur un enregistrement non sensible avant de payer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Vocatim](https://vocatim.app/fr/) — présentation et prix, vérifiés le 26 décembre 2026.',
          '[Vocatim sur l’App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — version, prérequis et texte de la fiche.',
          '[Aide Vocatim](https://vocatim.app/support/) — modèles, langues, détails sur Mac et Apple Watch.',
          '[Politique de confidentialité de Vocatim](https://vocatim.app/privacy/) — mise à jour le 4 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Aiko](/fr/power-local-llm/aiko-review) — une application de transcription Whisper pour les appareils Apple.',
          '[Avis Whisper Notes](/fr/power-local-llm/whisper-notes-review) — une application de transcription sur l’appareil pour iPhone et Mac.',
          '[Avis MacWhisper](/fr/power-local-llm/macwhisper-review) — une application de transcription Whisper centrée sur le Mac.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Vocatimレビュー：無料は10分まで、モデルの取得が必要',
    seoTitle: 'Vocatimレビュー：無料10分の制限とモデル取得',
    intro: 'Vocatimは、iPhone、iPad、Mac、Apple Watch向けのApp Store文字起こしアプリで、開発元によると、端末上のローカルAIで文字起こし、話者の識別、要約を行います。このレビューは2026年12月26日に確認したApp Storeの掲載内容、公式サイト、サポートページ、プライバシーポリシーに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Vocatimは開発元によればクラウドなしで文字起こしできますが、無料は1録音10分までで、事前にモデルの取得が必要です。価格とプライバシーを解説します。',
    twitterDescription: 'Vocatimは開発元によればクラウドなしで文字起こしできますが、無料は1録音10分までで、事前にモデルの取得が必要です。価格とプライバシーを解説します。',
    audience: 'Vocatimが端末上で何をするのか、無料版の制限は何か、何を事前に取得する必要があるのか、情報源が確認していない主張は何かを知りたい方向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vocatim レビュー',
    targetKeywords: [
      'vocatim レビュー',
      'vocatim アプリ',
      'vocatim オフライン 文字起こし',
      'vocatim.app',
      'vocatim 価格',
      'vocatim プライバシー',
      'iphone オフライン 文字起こし',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim（バージョン1.9.0、App Storeでは2026年12月4日に更新）は無料でダウンロードでき、掲載内容によれば各録音の最初の10分は無料で文字起こしし、それより長い録音には買い切りのアンロックが必要です。** 開発元によると、録音、文字起こし、話者ラベル、要約は、音声モデルと言語モデルを取得したあとは端末上でローカルに動作します。',
    quickAnswerTop: {
      ja: {
        question: 'Vocatimはオフラインで使えますか？',
        answer: '開発元によると、音声モデルと言語モデルを取得したあとは使えます。初回は接続が必要ですが、その後は録音、文字起こし、要約を接続なしで行えます。翻訳も、Appleが各言語を一度取得したあとはオフラインで動作します。',
        bullets: [
          'ダウンロードは無料で、各録音の最初の10分は無料、買い切りの購入で制限が外れます。',
          'iPhoneとiPad（iOS 17.0以降）、Mac（macOS 14.0以降、Apple M1以降）、Apple Watch（watchOS 10.0以降）で動作します。',
          '開発元は、アカウント、解析、録音用サーバーはないとしています。',
          'PromptQuorumは実行しておらず、以下の動作はすべて開発元の説明です。',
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
        label: 'Vocatimをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Vocatimとは？',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatimは音声を録音または取り込み、開発元によると端末上で話者ラベル付きの文字起こしと要約にするApp Storeアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをインストールし、音声モデルと言語モデルを一度取得させ、会話を録音または取り込んで、テキストを読む、検索する、書き出すという流れです。各録音の最初の10分は無料です。',
          },
        ],
        items: [
          'メンテナンス：App Storeではバージョン1.9.0が2026年12月4日に更新され、初公開は2026年8月19日です。更新停止の警告は該当しません。',
          '価格：ダウンロードは無料で、開発元の日本語サイトには買い切りのアンロックが¥6,000と表示され、サブスクリプションはありません。',
          'ローカルAI：サポートページが挙げるWhisper、Parakeet、Qwen3.5は、開発元によれば一度取得すれば端末上で動作します。',
          '開発元：販売者は個人開発者で、プライバシーポリシーにもサイトにも会社の住所や国は示されていません。',
          '根拠：2026年12月26日に確認したApp Storeの掲載内容、サイト、サポートページ、プライバシーポリシーで、実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはVocatimをインストールも実行も計測もしていません。以下の速度、精度、プライバシーに関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vocatimをインストールする前に',
        content: '**Vocatimの無料版は1録音10分までで、オフラインで使えるようになる前に音声モデルと言語モデルをインターネットから取得する必要があります。**',
        items: [
          'ストアのタイトルが前面に出していない点：[開発元のサイト](https://vocatim.app/ja/)によると、無料なのは各録音の最初の10分だけで、買い切りの購入で無制限になり、そこでは¥6,000と表示されています。',
          '既知の制限：[サポートページ](https://vocatim.app/support/)によると、翻訳にはiOS、iPadOS、macOS 26.4以降が必要で、会話モードは8言語に対応し、ライブ字幕は中国語やノルウェー語など、リアルタイム文字起こしモデルがない言語では使えません。',
          '注意点：[プライバシーポリシー](https://vocatim.app/privacy/)によると、モデルは開発元のCloudflareミラーとHugging Faceから取得され、両者にIPアドレスが見えます。Macでは、AIアプリ向けの任意のアクセスにより、文字起こしがご自身で設定したオンライン事業者に渡る場合があります。サポートページは、他の人を録音する前に同意を得るよう求めています。',
          '代替：[Aiko](/ja/power-local-llm/aiko-review)、[Whisper Notes](/ja/power-local-llm/whisper-notes-review)、[MacWhisper](/ja/power-local-llm/macwhisper-review)。',
          'このページが加えるもの：制限、取得物、データの流れを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはVocatimをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'Vocatimとは？',
        content: [
          '**Vocatimは、開発元によると音声を録音または取り込み、端末上でテキスト、話者ラベル、要約、録音に関する質問への回答を作成する文字起こしアプリです。** [App Storeの掲載](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)はiPhone、iPad、Mac向けのユニバーサルアプリで、Apple Watchのコンパニオンアプリが付きます。販売者は個人開発者、カテゴリはユーティリティです。',
          '開発元の[サイト](https://vocatim.app/ja/)には、フォルダ、Appleのオンデバイス翻訳による翻訳、2人向けの会話モード、ショートカットのアクション、iPhoneからMacへ録音を渡す機能などが挙げられています。[サポートページ](https://vocatim.app/support/)には使用モデルが書かれており、高精度の文字起こしにWhisper、高速の文字起こしには欧州言語にParakeet v3、日本語と韓国語にNemotron、要約と質問にQwen3.5を使います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**VocatimはApp Storeから入手します。掲載内容はiPhone、iPad、Mac、Apple Watchを対象としています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '入手方法': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)（iOS 17.0以降）',
          },
          {
            '項目': 'Mac',
            '入手方法': '同じ掲載内容（macOS 14.0以降、Apple M1以降）',
          },
          {
            '項目': 'Apple Watch',
            '入手方法': 'コンパニオンアプリ（watchOS 10.0以降）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[vocatim.app](https://vocatim.app/ja/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            '項目': 'サポートとモデルのライセンス',
            '入手方法': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: '確認したバージョン：1.9.0で、App Storeの照会では2026年12月4日に更新されており、確認時点で最新のアップストリーム更新です。アプリ本体は約90 MBで、モデルは別に取得され、そのサイズは確認したページに記載がありませんでした。無料のダウンロードにはアプリ内課金が含まれます。PromptQuorumはインストールも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**比較的新しいAppleデバイスが必要で、選ぶモデルによって使用メモリが決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '情報源の記載': 'iOSまたはiPadOS 17.0以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 14.0以降、Apple M1以降',
          },
          {
            '項目': 'Apple Watch',
            '情報源の記載': 'watchOS 10.0以降',
          },
          {
            '項目': '要約モデル',
            '情報源の記載': 'Qwen3.5 4BはiPhone/iPadで8 GBのメモリ、9BはMacで16 GBが必要',
          },
          {
            '項目': '翻訳',
            '情報源の記載': 'iOS、iPadOS、macOS 26.4以降',
          },
          {
            '項目': 'Macの会議音声',
            '情報源の記載': 'macOS 15.2以降',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': '初回のモデルと言語の取得時',
          },
        ],
        note: '速度やバッテリーに関する数値は公開されていないため、お使いの端末での性能は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元のサイト、サポートページ、ストア掲載に基づく内容で、検証はしていません。**',
        ],
        items: [
          '**録音と取り込み。** マイク録音、音声ファイル、ボイスメモからの共有に対応し、録音中にテキストが表示され、ライブノートが決定事項やタスクを拾います。',
          '**話者。** 声を分離して名前を付けられ、以後の録音でも認識されます。文字起こしはWord、TXT、SRT、VTT、Markdown、JSONで書き出せます。',
          '**要約と質問。** ローカルAIモデルが要約を作り、1つの録音またはライブラリ全体に関する質問に答えます。',
          '**翻訳。** Appleのオンデバイス翻訳を録音、要約、ライブ字幕に使え、会話モードは8言語のうち2言語の間で動作します。',
          '**Apple WatchとMac。** 腕時計は最長3時間単体で録音してiPhoneへ音声を送り、Macでは他のアプリの会議音声をボットなしで録音できます。',
          '**自動化。** ショートカットとSiriのアクションに対応し、Claude Desktopなどに向けたMacの任意のアクセスは初期状態でオフです。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、Vocatimはデータを収集せず、録音の内容が開発元や文字起こしサービスに送られることはありません。** 開発元が運用する唯一のサーバーはモデルファイルを配布するもので、ダウンロードはHugging Faceからも行われ、どちらにもIPアドレスと要求したファイルが見えます。',
          '2026年12月4日更新のポリシーは、iCloud同期は任意であること、場所を保存すると地名がAppleの地図サービスに送られること、Appleが翻訳フレームワークの利用指標をテキストなしで収集する場合があることも述べています。サイトは、App Storeのプライバシーラベルは「Data Not Collected」だとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。サポートページは、会話を録音する前に全員に知らせて同意を得るよう求めています。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhoneでインタビューや会議を録音する人**で、開発元の説明どおりなら音声をアップロードせずにテキストにしたい方。',
          '**オンライン会議をMacで行う人**で、会議にボットを入れずにシステム音声を録音したい方（macOS 15.2以降）。',
          '**サブスクリプションを避けたい人**で、無料の10分のあとに買い切りの購入を受け入れられる方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** 開発元はベンチマークを公開しておらず、PromptQuorumも録音を処理していません。',
          '**端末上での処理。** ネットワーク通信は検査しておらず、記述はポリシーとサイトに基づきます。',
          '**モデルのサイズ。** 確認したページにダウンロードサイズの記載がありませんでした。',
          '**運営者と国。** サイトは販売者として個人名を挙げるだけで、住所、運営者情報、国の記載がないため、本社の国旗は表示しません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Aiko](/ja/power-local-llm/aiko-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '買い切り／クローズドソース',
            '主な違い': '開発元によると端末上でWhisperによる文字起こし',
          },
          {
            'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '買い切り／クローズドソース',
            '主な違い': '開発元によると機内モードでも動く端末上の文字起こし',
          },
          {
            'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '対応OS': 'Mac、iPhone',
            '料金／ライセンス': '無料枠と有料アップグレード／プロプライエタリ',
            '主な違い': 'Mac中心のWhisperアプリでiPhone版もある',
          },
          {
            'アプリ': '[Notely Voice](/ja/power-local-llm/notely-voice-review)',
            '対応OS': 'iPhone、Android',
            '料金／ライセンス': '無料枠と有料プラン／プロプライエタリ',
            '主な違い': 'プライベートAIとクラウドAIを選べる音声メモ',
          },
        ],
        note: '競合の情報は頻繁に変わります。各アプリの最新の料金、ライセンス、対応OSは各掲載ページでご確認ください。Vocatimと比較して検証したものはありません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Vocatimは無料ですか？',
            a: 'ダウンロードは無料で、各録音の最初の10分も無料で、話者ラベルと要約も含まれます。買い切りの購入で時間制限が外れ、開発元の日本語サイトでは¥6,000と表示され、サブスクリプションはないとしています。価格は国によって異なる場合があります。',
          },
          {
            q: 'Vocatimは録音をアップロードしますか？',
            a: 'プライバシーポリシーによれば、いいえ。録音の内容は開発元にも文字起こしサービスにも送られません。モデルの取得と任意のiCloud同期ではインターネットを使います。',
          },
          {
            q: 'MacでZoomやTeamsの通話を録音できますか？',
            a: '開発元によると、macOS 15.2以降では他のアプリの音声とマイクを混ぜて録音でき、ボットは参加しません。FaceTimeの通話や、iPhoneから引き継いだ通話は録音できません。',
          },
          {
            q: 'Apple Watchで動きますか？',
            a: 'はい、サポートページによると、腕時計は内蔵マイクで最長3時間録音し、録音をiPhoneへ送って文字起こしします。腕時計自体は文字起こしをしません。',
          },
          {
            q: 'Vocatimの最新バージョンは？',
            a: 'App Storeには[バージョン1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)が2026年12月4日に更新と表示されています。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Vocatimは最近更新されたApp Storeアプリで、開発元によると録音、文字起こし、話者ラベル、要約を端末上にとどめ、無制限の長さには一度だけ支払います。一方で、無料枠は1録音10分で終わり、先にモデルの取得が必要で、翻訳には最新のOSが必要で、精度やプライバシーの主張はここでは検証していません。支払う前に、機密性のない録音で無料の10分を試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Vocatim公式サイト](https://vocatim.app/ja/) — 製品概要と価格、2026年12月26日に確認。',
          '[App StoreのVocatim](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — バージョン、要件、掲載文。',
          '[Vocatimサポート](https://vocatim.app/support/) — モデル、言語、MacとApple Watchの詳細。',
          '[Vocatimプライバシーポリシー](https://vocatim.app/privacy/) — 2026年12月4日更新。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Aikoレビュー](/ja/power-local-llm/aiko-review) — Apple向けのWhisper文字起こしアプリ。',
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhoneとMac向けの端末上の文字起こしアプリ。',
          '[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Mac中心のWhisper文字起こしアプリ。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Análise do Vocatim: limite de 10 minutos e download de modelos',
    seoTitle: 'Análise do Vocatim: limite de 10 min e download de modelos',
    intro: 'O Vocatim é um app de transcrição da App Store para iPhone, iPad, Mac e Apple Watch que, segundo o fabricante, transcreve, identifica quem fala e resume no próprio dispositivo com IA local. Esta análise reflete a página da App Store, o site, as páginas de suporte e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'Segundo o fabricante, o Vocatim transcreve no iPhone e no Mac sem nuvem, mas só 10 minutos por gravação são grátis e os modelos são baixados antes.',
    twitterDescription: 'Segundo o fabricante, o Vocatim transcreve no iPhone e no Mac sem nuvem, mas só 10 minutos por gravação são grátis e os modelos são baixados antes.',
    audience: 'Pessoas que querem saber o que o Vocatim faz no dispositivo, o que a versão gratuita limita, o que precisa ser baixado e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Vocatim',
    targetKeywords: [
      'análise vocatim',
      'app vocatim',
      'vocatim transcrição offline',
      'vocatim.app',
      'preço vocatim',
      'vocatim privacidade',
      'transcrição offline iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**O Vocatim (versão 1.9.0, atualizada em 4 de dezembro de 2026 segundo a App Store) é um download gratuito que, segundo a página do app, transcreve de graça os primeiros 10 minutos de cada gravação e cobra um desbloqueio único para as mais longas.** Segundo o fabricante, gravação, transcrição, identificação de quem fala e resumos rodam localmente no dispositivo, depois que os modelos de voz e de linguagem são baixados.',
    quickAnswerTop: {
      pt: {
        question: 'O Vocatim funciona offline?',
        answer: 'Segundo o fabricante, sim, depois que os modelos de voz e de linguagem são baixados: a primeira execução precisa de conexão e, depois, gravação, transcrição e resumos funcionam sem ela. A tradução também funciona offline depois que a Apple baixa cada idioma uma vez.',
        bullets: [
          'Download gratuito; os primeiros 10 minutos de cada gravação são grátis e uma compra única remove o limite.',
          'Roda em iPhone e iPad (iOS 17.0 ou mais recente), Mac (macOS 14.0 ou mais recente, Apple M1 ou mais recente) e Apple Watch (watchOS 10.0 ou mais recente).',
          'O fabricante diz que não há conta, análise de uso nem servidor para as gravações.',
          'A PromptQuorum não o executou; todo o comportamento descrito abaixo é declaração do fabricante.',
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
        label: 'Antes de instalar o Vocatim',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Vocatim?',
        anchor: 'what-is-vocatim',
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
            text: 'O Vocatim é um app da App Store que grava ou importa áudio e, segundo o fabricante, o transforma no dispositivo em uma transcrição com quem fala identificado e em um resumo.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, deixa que ele baixe uma vez seus modelos de voz e de linguagem, grava ou importa uma conversa e lê, pesquisa ou exporta o texto; os primeiros 10 minutos de cada gravação não custam nada.',
          },
        ],
        items: [
          'Manutenção: a App Store mostra a versão 1.9.0, atualizada em 4 de dezembro de 2026 e lançada pela primeira vez em 19 de agosto de 2026; nenhum aviso de projeto abandonado se aplica.',
          'Preço: download gratuito; o site em português do fabricante mostra um desbloqueio único por R$ 129,90, sem assinatura.',
          'IA local: os modelos Whisper, Parakeet e Qwen3.5 citados na página de suporte rodam no dispositivo depois de um download único, segundo o fabricante.',
          'Fabricante: o vendedor é um desenvolvedor individual; nem a política de privacidade nem o site informam endereço de empresa ou país.',
          'Base: página da App Store, site, páginas de suporte e política de privacidade, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Vocatim. As afirmações abaixo sobre velocidade, precisão e privacidade são do fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Vocatim',
        content: '**A versão gratuita do Vocatim termina em 10 minutos por gravação, e os modelos de voz e de linguagem são baixados da internet antes de o app funcionar offline.**',
        items: [
          'O que o título da loja não destaca: segundo o [site do fabricante](https://vocatim.app/pt/), só os primeiros 10 minutos de cada gravação são grátis; uma compra única libera duração ilimitada e custa ali R$ 129,90.',
          'Limites conhecidos: a tradução exige iOS, iPadOS ou macOS 26.4 ou mais recente, o modo conversa cobre oito idiomas e as legendas ao vivo precisam de um modelo de transcrição ao vivo que não existe para todos os idiomas, como chinês ou norueguês, segundo a [página de suporte](https://vocatim.app/support/).',
          'Cuidado: segundo a [política de privacidade](https://vocatim.app/privacy/), os modelos vêm do espelho da Cloudflare do fabricante e do Hugging Face, que veem seu endereço IP; no Mac, o acesso opcional para apps de IA pode repassar transcrições a um provedor online que você configure. A página de suporte pede o consentimento antes de gravar outras pessoas.',
          'Alternativas: [Aiko](/pt/power-local-llm/aiko-review), [Whisper Notes](/pt/power-local-llm/whisper-notes-review) ou [MacWhisper](/pt/power-local-llm/macwhisper-review).',
          'O que esta página acrescenta: limites, downloads e fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Vocatim.',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'O que é o Vocatim?',
        content: [
          '**O Vocatim é um app de transcrição que, segundo o fabricante, grava ou importa áudio e produz no dispositivo texto, identificação de quem fala, um resumo e respostas a perguntas sobre a gravação.** A [página da App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) descreve um app universal para iPhone, iPad e Mac com um app complementar para Apple Watch; o vendedor é um desenvolvedor individual e a categoria é Utilitários.',
          'O [site](https://vocatim.app/pt/) do fabricante cita recursos como pastas, tradução com a tradução no dispositivo da Apple, um modo conversa para duas pessoas, ações de Atalhos e o envio de uma gravação do iPhone para o Mac. A [página de suporte](https://vocatim.app/support/) nomeia os modelos usados: Whisper para transcrição precisa, Parakeet v3 e Nemotron para transcrição rápida e Qwen3.5 para resumos e perguntas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Vocatim é baixado pela App Store; a página cobre iPhone, iPad, Mac e Apple Watch.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) (iOS 17.0 ou mais recente)',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'Mesma página (macOS 14.0 ou mais recente, Apple M1 ou mais recente)',
          },
          {
            'Opção': 'Apple Watch',
            'Como obter': 'App complementar (watchOS 10.0 ou mais recente)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[vocatim.app](https://vocatim.app/pt/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            'Opção': 'Suporte e licenças dos modelos',
            'Como obter': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: 'Versão analisada: 1.9.0, atualizada em 4 de dezembro de 2026 segundo a consulta à App Store, a atualização mais recente do projeto no momento da verificação. O app em si tem cerca de 90 MB; os modelos são baixados à parte e seus tamanhos não constavam nas páginas lidas. O download gratuito inclui compras no app. A PromptQuorum não o instalou nem executou.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**Você precisa de um dispositivo Apple recente, e os modelos escolhidos definem a memória usada.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS ou iPadOS 17.0 ou mais recente',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS 14.0 ou mais recente, Apple M1 ou mais recente',
          },
          {
            Item: 'Apple Watch',
            'O que as fontes dizem': 'watchOS 10.0 ou mais recente',
          },
          {
            Item: 'Modelo de resumo',
            'O que as fontes dizem': 'Qwen3.5 4B exige 8 GB de memória no iPhone ou iPad; 9B exige 16 GB no Mac',
          },
          {
            Item: 'Tradução',
            'O que as fontes dizem': 'iOS, iPadOS ou macOS 26.4 ou mais recente',
          },
          {
            Item: 'Áudio de reuniões no Mac',
            'O que as fontes dizem': 'macOS 15.2 ou mais recente',
          },
          {
            Item: 'Internet',
            'O que as fontes dizem': 'Primeiros downloads de modelos e idiomas',
          },
        ],
        note: 'Não há números publicados de velocidade ou bateria, então o desempenho no seu dispositivo é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site, das páginas de suporte ou da página da loja do fabricante; nenhum foi testado.**',
        ],
        items: [
          '**Gravar ou importar.** Gravação pelo microfone, arquivos de áudio e compartilhamento do app Gravador; o texto aparece enquanto você grava e uma nota ao vivo destaca decisões e tarefas.',
          '**Quem fala.** As vozes são separadas, podem receber nomes e são reconhecidas em gravações seguintes; as transcrições são exportadas em Word, TXT, SRT, VTT, Markdown ou JSON.',
          '**Resumos e perguntas.** Um modelo de IA local escreve um resumo e responde perguntas sobre uma gravação ou sobre toda a biblioteca.',
          '**Tradução.** Tradução no dispositivo da Apple para gravações, resumos e legendas ao vivo; o modo conversa funciona entre dois de oito idiomas.',
          '**Apple Watch e Mac.** O relógio grava sozinho por até 3 horas e envia o áudio ao iPhone; no Mac, o áudio de reuniões de outros apps pode ser gravado sem bot.',
          '**Automação.** Ações de Atalhos e da Siri; acesso opcional no Mac para apps de IA como o Claude Desktop, desativado por padrão.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o Vocatim não coleta dados, e o conteúdo das gravações nunca é enviado ao fabricante nem a um serviço de transcrição.** O único servidor do fabricante distribui arquivos de modelos; os downloads também vêm do Hugging Face, e ambos veem seu endereço IP e o arquivo pedido.',
          'A política, atualizada pela última vez em 4 de dezembro de 2026, acrescenta que a sincronização com o iCloud é opcional, que um nome de lugar vai ao serviço de mapas da Apple se você salvar locais e que a Apple pode coletar métricas de uso do framework de tradução, sem o texto. O site diz que o rótulo de privacidade da App Store é “Data Not Collected”.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede. A página de suporte pede avisar todos os participantes e obter o consentimento antes de gravar uma conversa.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que gravam entrevistas ou reuniões no iPhone** e querem texto sem enviar o áudio, se as declarações do fabricante se confirmarem.',
          '**Usuários de Mac em chamadas online** que querem gravar o som do sistema sem um bot na reunião (macOS 15.2 ou mais recente).',
          '**Compradores que evitam assinaturas** e aceitam uma compra única depois dos 10 minutos grátis.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O fabricante não publica benchmark e a PromptQuorum não processou gravações.',
          '**Processamento no dispositivo.** O tráfego de rede não foi inspecionado; as afirmações vêm da política e do site.',
          '**Tamanho dos modelos.** Os tamanhos de download não constavam nas páginas lidas.',
          '**Responsável e país.** O site nomeia uma pessoa física como vendedor, mas não traz endereço, aviso legal nem país, por isso nenhuma bandeira de sede é exibida.',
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
            App: '[Aiko](/pt/power-local-llm/aiko-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Compra única / código fechado',
            'Diferença principal': 'Transcrição Whisper no dispositivo, segundo o fabricante',
          },
          {
            App: '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Compra única / código fechado',
            'Diferença principal': 'Transcrição no dispositivo que funciona em modo avião, segundo o fabricante',
          },
          {
            App: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone',
            'Preço / licença': 'Nível grátis e upgrade pago / proprietário',
            'Diferença principal': 'App Whisper focado no Mac, com edição para iPhone',
          },
          {
            App: '[Notely Voice](/pt/power-local-llm/notely-voice-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Nível grátis e planos pagos / proprietário',
            'Diferença principal': 'Notas de voz com opções de IA privada e na nuvem',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado contra o Vocatim.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Vocatim é gratuito?',
            a: 'O download é gratuito e os primeiros 10 minutos de cada gravação também, com identificação de quem fala e resumo incluídos. Uma compra única remove os limites de tempo; o site do fabricante mostra R$ 129,90 e diz que não há assinatura. O preço pode variar conforme o país.',
          },
          {
            q: 'O Vocatim envia minhas gravações para a internet?',
            a: 'Segundo a política de privacidade, não: o conteúdo das gravações não é enviado ao fabricante nem a nenhum serviço de transcrição. Os downloads de modelos e a sincronização opcional com o iCloud usam a internet.',
          },
          {
            q: 'O Vocatim grava uma chamada do Zoom ou do Teams no Mac?',
            a: 'Segundo o fabricante, a partir do macOS 15.2 ele mistura o áudio de outros apps com o seu microfone sem que um bot entre na chamada; chamadas do FaceTime e chamadas transferidas do iPhone não são capturadas.',
          },
          {
            q: 'Ele funciona no Apple Watch?',
            a: 'Sim, segundo a página de suporte: o relógio grava com o próprio microfone por até 3 horas e envia a gravação ao iPhone, que a transcreve; o relógio não transcreve.',
          },
          {
            q: 'Qual é a versão mais recente do Vocatim?',
            a: 'A App Store mostra a [versão 1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706), atualizada em 4 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Vocatim é um app da App Store atualizado há pouco que, segundo o fabricante, mantém gravação, transcrição, identificação de quem fala e resumos no dispositivo e cobra uma vez pela duração ilimitada. Em contrapartida, o nível gratuito termina em 10 minutos por gravação, os modelos precisam ser baixados antes, a tradução exige os sistemas mais novos e nenhuma afirmação de precisão ou privacidade foi testada aqui. Experimente os 10 minutos grátis com uma gravação sem dados sensíveis antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Vocatim](https://vocatim.app/pt/) — resumo do produto e preço, verificados em 26 de dezembro de 2026.',
          '[Vocatim na App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — versão, requisitos e texto da página.',
          '[Suporte do Vocatim](https://vocatim.app/support/) — modelos, idiomas, detalhes de Mac e Apple Watch.',
          '[Política de privacidade do Vocatim](https://vocatim.app/privacy/) — atualizada pela última vez em 4 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Aiko](/pt/power-local-llm/aiko-review) — um app de transcrição Whisper para dispositivos Apple.',
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — um app de transcrição no dispositivo para iPhone e Mac.',
          '[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — um app de transcrição Whisper focado no Mac.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة Vocatim: حد 10 دقائق وتنزيل النماذج',
    seoTitle: 'مراجعة Vocatim: حد 10 دقائق مجانية وتنزيل النماذج أولًا',
    intro: 'Vocatim تطبيق نسخ صوتي في App Store لأجهزة iPhone وiPad وMac وApple Watch، يقول مطوّره إنه ينسخ ويميّز المتحدثين ويلخّص على الجهاز بذكاء اصطناعي محلي. تعكس هذه المراجعة صفحة التطبيق في App Store وموقعه وصفحات الدعم وسياسة الخصوصية كما قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'بحسب مطوّره، ينسخ Vocatim على iPhone وMac دون سحابة، لكن أول 10 دقائق من كل تسجيل فقط مجانية وتُنزَّل النماذج أولًا. السعر والخصوصية والحدود.',
    twitterDescription: 'بحسب مطوّره، ينسخ Vocatim على iPhone وMac دون سحابة، لكن أول 10 دقائق من كل تسجيل فقط مجانية وتُنزَّل النماذج أولًا. السعر والخصوصية والحدود.',
    audience: 'من يريد معرفة ما يفعله Vocatim على الجهاز، وما تقيّده النسخة المجانية، وما يجب تنزيله، وأي ادعاءات تتركها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Vocatim',
    targetKeywords: [
      'مراجعة vocatim',
      'تطبيق vocatim',
      'vocatim نسخ صوتي بدون إنترنت',
      'vocatim.app',
      'سعر vocatim',
      'خصوصية vocatim',
      'نسخ صوتي بدون إنترنت iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim (الإصدار 1.9.0، المعروض في App Store كمحدَّث في 4 ديسمبر 2026) تنزيل مجاني ينسخ، بحسب صفحته، أول 10 دقائق من كل تسجيل مجانًا ويطلب فتحًا لمرة واحدة للتسجيلات الأطول.** وبحسب المطوّر، تعمل عمليات التسجيل والنسخ ووسم المتحدثين والتلخيص محليًا على الجهاز بعد تنزيل نماذج الصوت واللغة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Vocatim دون اتصال بالإنترنت؟',
        answer: 'بحسب المطوّر نعم، بعد تنزيل نماذج الصوت واللغة: التشغيل الأول يحتاج إلى اتصال، ثم تعمل عمليات التسجيل والنسخ والتلخيص بدونه. وتعمل الترجمة أيضًا دون اتصال بعد أن تنزّل Apple كل لغة مرة واحدة.',
        bullets: [
          'تنزيل مجاني؛ أول 10 دقائق من كل تسجيل مجانية، وشراء لمرة واحدة يزيل الحد.',
          'يعمل على iPhone وiPad (iOS 17.0 أو أحدث) وMac (macOS 14.0 أو أحدث، وApple M1 أو أحدث) وApple Watch (watchOS 10.0 أو أحدث).',
          'يقول المطوّر إنه لا يوجد حساب ولا تحليلات ولا خادم للتسجيلات.',
          'لم تشغّله PromptQuorum؛ وكل سلوك موصوف أدناه هو ادعاء المطوّر.',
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
        label: 'قبل تثبيت Vocatim',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Vocatim؟',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatim تطبيق في App Store يسجّل الصوت أو يستورده ويحوّله، بحسب مطوّره، على الجهاز إلى نص موسوم بالمتحدثين وملخص.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتتركه ينزّل نماذج الصوت واللغة مرة واحدة، ثم تسجّل محادثة أو تستوردها وتقرأ النص أو تبحث فيه أو تصدّره؛ وأول 10 دقائق من كل تسجيل لا تكلّف شيئًا.',
          },
        ],
        items: [
          'الصيانة: يعرض App Store الإصدار 1.9.0 المحدَّث في 4 ديسمبر 2026 والذي صدر أول مرة في 19 أغسطس 2026؛ ولا ينطبق تحذير المشروع القديم.',
          'السعر: تنزيل مجاني؛ ويذكر موقع المطوّر فتحًا لمرة واحدة بسعر $39.99 في الولايات المتحدة دون اشتراك.',
          'الذكاء الاصطناعي المحلي: النماذج Whisper وParakeet وQwen3.5 المذكورة في صفحة الدعم تعمل على الجهاز بعد تنزيل لمرة واحدة، بحسب المطوّر.',
          'المطوّر: البائع هو مطوّر فرد؛ ولا تذكر سياسة الخصوصية ولا الموقع عنوان شركة أو دولة.',
          'الأساس: صفحة App Store والموقع وصفحات الدعم وسياسة الخصوصية كما قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Vocatim ولم تشغّله ولم تقِسه. والعبارات الواردة أدناه عن السرعة والدقة والخصوصية هي عبارات المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Vocatim',
        content: '**تنتهي النسخة المجانية من Vocatim عند 10 دقائق لكل تسجيل، وتُنزَّل نماذج الصوت واللغة من الإنترنت قبل أن يعمل التطبيق دون اتصال.**',
        items: [
          'ما لا يبرزه عنوان المتجر: بحسب [موقع المطوّر](https://vocatim.app/)، أول 10 دقائق فقط من كل تسجيل مجانية؛ والشراء لمرة واحدة يفتح المدة غير المحدودة، وسعره المعلن في الولايات المتحدة $39.99.',
          'حدود معروفة: بحسب [صفحة الدعم](https://vocatim.app/support/)، تتطلب الترجمة iOS أو iPadOS أو macOS 26.4 أو أحدث، ويغطي وضع المحادثة ثماني لغات، وتحتاج الترجمات الفورية إلى نموذج نسخ فوري غير متوفر لكل لغة، مثل الصينية أو النرويجية.',
          'تنبيه: بحسب [سياسة الخصوصية](https://vocatim.app/privacy/)، تأتي النماذج من مرآة Cloudflare الخاصة بالمطوّر ومن Hugging Face، وكلاهما يرى عنوان IP الخاص بك؛ وعلى Mac قد يمرّر الوصول الاختياري لتطبيقات الذكاء الاصطناعي النصوص إلى مزوّد عبر الإنترنت تعدّه أنت. وتطلب صفحة الدعم الحصول على موافقة الآخرين قبل تسجيلهم.',
          'بدائل: [Aiko](/ar/power-local-llm/aiko-review) أو [Whisper Notes](/ar/power-local-llm/whisper-notes-review) أو [MacWhisper](/ar/power-local-llm/macwhisper-review).',
          'ما تضيفه هذه الصفحة: الحدود والتنزيلات وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Vocatim ولم تختبره.',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'ما هو Vocatim؟',
        content: [
          '**Vocatim تطبيق نسخ صوتي يسجّل الصوت أو يستورده، بحسب مطوّره، وينتج على الجهاز نصًا ووسومًا للمتحدثين وملخصًا وإجابات عن أسئلة حول التسجيل.** وتصف [صفحة App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) تطبيقًا شاملًا لأجهزة iPhone وiPad وMac مع تطبيق مرافق لـ Apple Watch؛ والبائع هو مطوّر فرد والفئة هي الأدوات.',
          'يذكر [موقع](https://vocatim.app/) المطوّر ميزات مثل المجلدات والترجمة عبر ترجمة Apple على الجهاز ووضع محادثة لشخصين وإجراءات الاختصارات ونقل التسجيل من iPhone إلى Mac. وتسمّي [صفحة الدعم](https://vocatim.app/support/) النماذج المستخدمة: Whisper للنسخ الدقيق وParakeet v3 وNemotron للنسخ السريع وQwen3.5 للملخصات والأسئلة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Vocatim من App Store؛ وتشمل الصفحة iPhone وiPad وMac وApple Watch.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'طريقة الحصول عليه': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) (iOS 17.0 أو أحدث)',
          },
          {
            'الخيار': 'Mac',
            'طريقة الحصول عليه': 'الصفحة نفسها (macOS 14.0 أو أحدث، وApple M1 أو أحدث)',
          },
          {
            'الخيار': 'Apple Watch',
            'طريقة الحصول عليه': 'تطبيق مرافق (watchOS 10.0 أو أحدث)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[vocatim.app](https://vocatim.app/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            'الخيار': 'الدعم وتراخيص النماذج',
            'طريقة الحصول عليه': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: 'الإصدار المراجَع: 1.9.0، المعروض كمحدَّث في 4 ديسمبر 2026 بحسب استعلام App Store، وهو آخر تحديث للمشروع وقت الفحص. حجم التطبيق نفسه نحو 90 ميغابايت؛ وتُنزَّل النماذج منفصلة ولم تُذكر أحجامها في الصفحات المقروءة. ويتضمن التنزيل المجاني عمليات شراء داخل التطبيق. لم تثبّته PromptQuorum ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تحتاج إلى جهاز Apple حديث، وتحدد النماذج التي تختارها حجم الذاكرة المستخدمة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS أو iPadOS 17.0 أو أحدث',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.0 أو أحدث، وApple M1 أو أحدث',
          },
          {
            'البند': 'Apple Watch',
            'ما تقوله المصادر': 'watchOS 10.0 أو أحدث',
          },
          {
            'البند': 'نموذج التلخيص',
            'ما تقوله المصادر': 'يحتاج Qwen3.5 4B إلى 8 GB من الذاكرة على iPhone أو iPad؛ و9B إلى 16 GB على Mac',
          },
          {
            'البند': 'الترجمة',
            'ما تقوله المصادر': 'iOS أو iPadOS أو macOS 26.4 أو أحدث',
          },
          {
            'البند': 'صوت الاجتماعات على Mac',
            'ما تقوله المصادر': 'macOS 15.2 أو أحدث',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'أول تنزيل للنماذج واللغات',
          },
        ],
        note: 'لا تُنشر أرقام للسرعة أو البطارية، لذا فأداؤه على جهازك غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من موقع المطوّر أو صفحات الدعم أو صفحة المتجر؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**التسجيل أو الاستيراد.** تسجيل بالميكروفون وملفات صوتية ومشاركة من المذكرات الصوتية؛ يظهر النص أثناء التسجيل وتلتقط ملاحظة حية القرارات والمهام.',
          '**المتحدثون.** تُفصل الأصوات ويمكن تسميتها ويُتعرَّف عليها في تسجيلات لاحقة؛ وتُصدَّر النصوص بصيغ Word وTXT وSRT وVTT وMarkdown وJSON.',
          '**الملخصات والأسئلة.** يكتب نموذج ذكاء اصطناعي محلي ملخصًا ويجيب عن أسئلة حول تسجيل واحد أو المكتبة كلها.',
          '**الترجمة.** ترجمة Apple على الجهاز للتسجيلات والملخصات والترجمات الفورية؛ ويعمل وضع المحادثة بين لغتين من ثماني لغات.',
          '**Apple Watch وMac.** تسجّل الساعة بمفردها حتى 3 ساعات وترسل الصوت إلى iPhone؛ وعلى Mac يمكن تسجيل صوت اجتماعات التطبيقات الأخرى دون روبوت.',
          '**الأتمتة.** إجراءات الاختصارات وSiri؛ ووصول اختياري على Mac لتطبيقات الذكاء الاصطناعي مثل Claude Desktop، وهو معطّل افتراضيًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، لا يجمع Vocatim أي بيانات، ولا يُرسل محتوى التسجيلات إلى المطوّر ولا إلى أي خدمة نسخ.** والخادم الوحيد الذي يشغّله المطوّر يوزّع ملفات النماذج؛ وتأتي التنزيلات أيضًا من Hugging Face، وكلاهما يرى عنوان IP الخاص بك والملف المطلوب.',
          'وتضيف السياسة، المحدَّثة آخر مرة في 4 ديسمبر 2026، أن مزامنة iCloud اختيارية، وأن اسم المكان يذهب إلى خدمة خرائط Apple إذا حفظت المواقع، وأن Apple قد تجمع مقاييس استخدام لإطار الترجمة دون النص. ويقول الموقع إن ملصق الخصوصية في App Store هو «Data Not Collected».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه ادعاءات المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة. وتطلب صفحة الدعم إبلاغ الجميع والحصول على موافقتهم قبل تسجيل أي محادثة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يسجّلون مقابلات أو اجتماعات بهاتف iPhone** ويريدون نصًا دون رفع الصوت، إذا صحّت ادعاءات المطوّر.',
          '**مستخدمو Mac في الاجتماعات عبر الإنترنت** ممن يريدون تسجيل صوت النظام دون روبوت في الاجتماع (macOS 15.2 أو أحدث).',
          '**المشترون الذين يتجنبون الاشتراكات** ويقبلون شراءً لمرة واحدة بعد الدقائق العشر المجانية.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا ينشر المطوّر أي اختبار مرجعي، ولم تعالج PromptQuorum أي تسجيل.',
          '**المعالجة على الجهاز.** لم تُفحص حركة الشبكة؛ والادعاءات مأخوذة من السياسة والموقع.',
          '**أحجام النماذج.** لم تُذكر أحجام التنزيل في الصفحات المقروءة.',
          '**الجهة المشغّلة والدولة.** يذكر الموقع فردًا بائعًا دون عنوان أو بيانات قانونية أو دولة، لذلك لا يُعرض علم للمقر.',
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
            'التطبيق': '[Aiko](/ar/power-local-llm/aiko-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'شراء لمرة واحدة / مغلق المصدر',
            'الفرق الرئيسي': 'نسخ Whisper على الجهاز بحسب مطوّره',
          },
          {
            'التطبيق': '[Whisper Notes](/ar/power-local-llm/whisper-notes-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'شراء لمرة واحدة / مغلق المصدر',
            'الفرق الرئيسي': 'نسخ على الجهاز يعمل في وضع الطيران بحسب مطوّره',
          },
          {
            'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'المنصات': 'Mac وiPhone',
            'السعر / الترخيص': 'فئة مجانية وترقية مدفوعة / ملكي',
            'الفرق الرئيسي': 'تطبيق Whisper يركّز على Mac مع إصدار لـ iPhone',
          },
          {
            'التطبيق': '[Notely Voice](/ar/power-local-llm/notely-voice-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'فئة مجانية وخطط مدفوعة / ملكي',
            'الفرق الرئيسي': 'ملاحظات صوتية بخيارات ذكاء اصطناعي خاص وسحابي',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Vocatim.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Vocatim مجاني؟',
            a: 'التنزيل مجاني وأول 10 دقائق من كل تسجيل مجانية أيضًا، مع وسوم المتحدثين والملخص. ويزيل شراء لمرة واحدة حدود الوقت؛ ويذكر موقع المطوّر $39.99 في الولايات المتحدة ويقول إنه لا يوجد اشتراك. وقد يختلف السعر بحسب البلد.',
          },
          {
            q: 'هل يرفع Vocatim تسجيلاتي؟',
            a: 'بحسب سياسة الخصوصية لا: لا يُرسل محتوى التسجيلات إلى المطوّر ولا إلى أي خدمة نسخ. أما تنزيل النماذج ومزامنة iCloud الاختيارية فتستخدمان الإنترنت.',
          },
          {
            q: 'هل يسجّل Vocatim مكالمة Zoom أو Teams على Mac؟',
            a: 'بحسب المطوّر، على macOS 15.2 أو أحدث يمزج صوت التطبيقات الأخرى مع الميكروفون دون أن ينضم روبوت إلى المكالمة؛ ولا تُلتقط مكالمات FaceTime ولا المكالمات المحوَّلة من iPhone.',
          },
          {
            q: 'هل يعمل على Apple Watch؟',
            a: 'نعم بحسب صفحة الدعم: تسجّل الساعة بميكروفونها حتى 3 ساعات وترسل التسجيل إلى iPhone الذي ينسخه؛ والساعة لا تنسخ.',
          },
          {
            q: 'ما أحدث إصدار من Vocatim؟',
            a: 'يعرض App Store [الإصدار 1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) المحدَّث في 4 ديسمبر 2026. جرى الفحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Vocatim تطبيق حديث التحديث في App Store يُبقي، بحسب مطوّره، التسجيل والنسخ ووسوم المتحدثين والملخصات على الجهاز ويُحاسَب عليه مرة واحدة للمدة غير المحدودة. في المقابل تنتهي الفئة المجانية عند 10 دقائق لكل تسجيل، ويجب تنزيل النماذج أولًا، وتتطلب الترجمة أحدث أنظمة التشغيل، ولم يُختبر هنا أي من ادعاءات الدقة أو الخصوصية. جرّب الدقائق العشر المجانية على تسجيل غير حساس قبل أن تدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Vocatim](https://vocatim.app/) — نظرة عامة على المنتج والسعر، فُحصت في 26 ديسمبر 2026.',
          '[Vocatim في App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — الإصدار والمتطلبات ونص الصفحة.',
          '[دعم Vocatim](https://vocatim.app/support/) — النماذج واللغات وتفاصيل Mac وApple Watch.',
          '[سياسة خصوصية Vocatim](https://vocatim.app/privacy/) — المحدَّثة آخر مرة في 4 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Aiko](/ar/power-local-llm/aiko-review) — تطبيق نسخ Whisper لأجهزة Apple.',
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تطبيق نسخ على الجهاز لـ iPhone وMac.',
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تطبيق نسخ Whisper يركّز على Mac.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Vocatim 点评：10 分钟免费限制与模型下载',
    seoTitle: 'Vocatim 点评：10 分钟免费限制与模型下载',
    intro: 'Vocatim 是面向 iPhone、iPad、Mac 和 Apple Watch 的 App Store 转写应用，据开发者称，它在设备上用本地 AI 完成转写、区分说话人和生成摘要。本点评基于 2026 年 12 月 26 日读取的 App Store 页面、官网、支持页面和隐私政策；PromptQuorum 没有安装或运行过它。',
    metaDescription: '据开发者称，Vocatim 可在 iPhone 和 Mac 上不依赖云端转写，但每段录音仅前 10 分钟免费，且需先下载模型。本文说明价格、隐私和已知限制。',
    twitterDescription: '据开发者称，Vocatim 可在 iPhone 和 Mac 上不依赖云端转写，但每段录音仅前 10 分钟免费，且需先下载模型。本文说明价格、隐私和已知限制。',
    audience: '想了解 Vocatim 在设备上做什么、免费版限制什么、需要先下载什么，以及哪些说法来源尚未证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vocatim 点评',
    targetKeywords: [
      'vocatim 点评',
      'vocatim 应用',
      'vocatim 离线转写',
      'vocatim.app',
      'vocatim 价格',
      'vocatim 隐私',
      'iphone 离线转写',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim（1.9.0 版，App Store 显示 2026 年 12 月 4 日更新）可免费下载，据其页面说明，每段录音前 10 分钟免费转写，更长的录音需要一次性解锁。** 据开发者称，在下载语音和语言模型之后，录音、转写、说话人标注和摘要都在设备本地运行。',
    quickAnswerTop: {
      zh: {
        question: 'Vocatim 能离线使用吗？',
        answer: '据开发者称可以，前提是已下载语音和语言模型：首次运行需要联网，之后录音、转写和摘要无需联网。翻译在苹果下载好每种语言后也能离线使用。',
        bullets: [
          '免费下载；每段录音前 10 分钟免费，一次性购买可取消限制。',
          '可在 iPhone 和 iPad（iOS 17.0 或更高）、Mac（macOS 14.0 或更高，Apple M1 或更新）以及 Apple Watch（watchOS 10.0 或更高）上运行。',
          '开发者称没有账号、没有分析统计，也没有接收录音的服务器。',
          'PromptQuorum 没有运行过它；下文所有行为描述均为开发者的说法。',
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
        label: '安装 Vocatim 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Vocatim 是什么？',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatim 是一款 App Store 应用，可录音或导入音频，据开发者称，会在设备上把音频变成带说话人标注的转写稿和摘要。',
          },
          {
            type: 'plain-terms',
            text: '你安装应用，让它一次性下载语音和语言模型，录制或导入一段对话，然后阅读、搜索或导出文本；每段录音的前 10 分钟不收费。',
          },
        ],
        items: [
          '维护情况：App Store 显示 1.9.0 版，2026 年 12 月 4 日更新，首次发布于 2026 年 8 月 19 日；不适用停止维护警告。',
          '价格：免费下载；开发者官网列出一次性解锁价格为美国 $39.99，没有订阅。',
          '本地 AI：支持页面列出的 Whisper、Parakeet 和 Qwen3.5 模型在一次性下载后于设备上运行（据开发者称）。',
          '开发者：卖家为个人开发者；隐私政策和官网都没有给出公司地址或国家。',
          '依据：2026 年 12 月 26 日读取的 App Store 页面、官网、支持页面和隐私政策，没有实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量 Vocatim。下文关于速度、准确度和隐私的说法均为开发者自述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Vocatim 之前',
        content: '**Vocatim 免费版每段录音只到 10 分钟，且需要先从互联网下载语音和语言模型，才能离线工作。**',
        items: [
          '商店标题没有突出的一点：据[开发者官网](https://vocatim.app/)，只有每段录音的前 10 分钟免费；一次性购买可解锁不限时长，美国标价 $39.99。',
          '已知限制：据[支持页面](https://vocatim.app/support/)，翻译需要 iOS、iPadOS 或 macOS 26.4 或更高版本，对话模式覆盖八种语言，实时字幕需要实时转写模型，并非所有语言都有，例如中文和挪威语。',
          '需要留意：据[隐私政策](https://vocatim.app/privacy/)，模型来自开发者的 Cloudflare 镜像和 Hugging Face，二者会看到你的 IP 地址；在 Mac 上，可选的 AI 应用访问可能把转写稿交给你自己设置的在线服务商。支持页面要求在录制他人之前先征得同意。',
          '替代方案：[Aiko](/zh/power-local-llm/aiko-review)、[Whisper Notes](/zh/power-local-llm/whisper-notes-review) 或 [MacWhisper](/zh/power-local-llm/macwhisper-review)。',
          '本页补充的内容：把限制、下载项和数据流向放在一处。',
        ],
        note: '读取于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Vocatim。',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'Vocatim 是什么？',
        content: [
          '**Vocatim 是一款转写应用，据开发者称，它录制或导入音频，并在设备上生成文本、说话人标注、摘要，以及对录音提问的回答。** [App Store 页面](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)显示这是面向 iPhone、iPad 和 Mac 的通用应用，附带 Apple Watch 配套应用；卖家为个人开发者，类别为“工具”。',
          '开发者[官网](https://vocatim.app/)列出了文件夹、借助苹果设备端翻译的翻译、双人对话模式、快捷指令操作以及把录音从 iPhone 交给 Mac 等功能。其[支持页面](https://vocatim.app/support/)写明了所用模型：精确转写用 Whisper，快速转写用 Parakeet v3 和 Nemotron，摘要和提问用 Qwen3.5。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Vocatim 从 App Store 下载；该页面涵盖 iPhone、iPad、Mac 和 Apple Watch。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)（iOS 17.0 或更高）',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一页面（macOS 14.0 或更高，Apple M1 或更新）',
          },
          {
            '选项': 'Apple Watch',
            '获取方式': '配套应用（watchOS 10.0 或更高）',
          },
          {
            '选项': '官网',
            '获取方式': '[vocatim.app](https://vocatim.app/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            '选项': '支持与模型许可',
            '获取方式': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: '评测版本：1.9.0，App Store 查询显示 2026 年 12 月 4 日更新，是检查时的最新上游更新。应用本体约 90 MB；模型另行下载，已读取页面未给出其大小。免费下载包含应用内购买。PromptQuorum 没有安装或运行它。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**你需要较新的苹果设备，所选模型决定占用的内存。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源所述': 'iOS 或 iPadOS 17.0 或更高',
          },
          {
            '项目': 'Mac',
            '来源所述': 'macOS 14.0 或更高，Apple M1 或更新',
          },
          {
            '项目': 'Apple Watch',
            '来源所述': 'watchOS 10.0 或更高',
          },
          {
            '项目': '摘要模型',
            '来源所述': 'Qwen3.5 4B 在 iPhone/iPad 上需 8 GB 内存；9B 在 Mac 上需 16 GB',
          },
          {
            '项目': '翻译',
            '来源所述': 'iOS、iPadOS 或 macOS 26.4 或更高',
          },
          {
            '项目': 'Mac 上的会议音频',
            '来源所述': 'macOS 15.2 或更高',
          },
          {
            '项目': '互联网',
            '来源所述': '首次下载模型和语言时',
          },
        ],
        note: '没有公布速度或电池数据，因此在你设备上的表现未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自开发者的官网、支持页面或商店页面；均未经测试。**',
        ],
        items: [
          '**录制或导入。** 麦克风录音、音频文件和“语音备忘录”分享；录音时文本逐行出现，实时笔记会挑出决定和任务。',
          '**说话人。** 区分不同声音，可命名，并在之后的录音中被识别；转写稿可导出为 Word、TXT、SRT、VTT、Markdown 或 JSON。',
          '**摘要与提问。** 本地 AI 模型生成摘要，并回答关于单段录音或整个资料库的问题。',
          '**翻译。** 对录音、摘要和实时字幕使用苹果设备端翻译；对话模式在八种语言中的两种之间工作。',
          '**Apple Watch 与 Mac。** 手表可独立录音最长 3 小时并把音频发到 iPhone；在 Mac 上可录制其他应用的会议音频，无需机器人入会。',
          '**自动化。** 提供快捷指令和 Siri 操作；面向 Claude Desktop 等 AI 应用的 Mac 可选访问默认关闭。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，Vocatim 不收集数据，录音内容不会发送给开发者或任何转写服务。** 开发者运行的唯一服务器用于分发模型文件；下载也来自 Hugging Face，二者都能看到你的 IP 地址和所请求的文件。',
          '该政策最后更新于 2026 年 12 月 4 日，并补充说：iCloud 同步是可选的；若保存位置，地名会发送给苹果的地图服务；苹果可能收集其翻译框架的使用指标，但不含文本。官网称 App Store 隐私标签为“Data Not Collected”。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量。支持页面要求在录制对话前告知所有人并征得同意。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**用 iPhone 录制采访或会议的人，** 如果开发者的说法属实，可在不上传音频的情况下得到文本。',
          '**在 Mac 上开线上会议的人，** 想在没有机器人入会的情况下录制系统声音（macOS 15.2 或更高）。',
          '**不喜欢订阅的买家，** 愿意在免费 10 分钟之后一次性购买。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 开发者没有公布基准测试，PromptQuorum 也没有处理过录音。',
          '**设备端处理。** 没有检查网络流量；说法来自政策和官网。',
          '**模型大小。** 已读取页面没有给出下载大小。',
          '**运营方与国家。** 官网只写出卖家是个人，没有地址、法律声明或国家，因此不显示总部旗帜。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Aiko](/zh/power-local-llm/aiko-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '一次性购买 / 闭源',
            '主要区别': '据开发者称，在设备上用 Whisper 转写',
          },
          {
            '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '一次性购买 / 闭源',
            '主要区别': '据开发者称，设备端转写，飞行模式下也可用',
          },
          {
            '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '平台': 'Mac、iPhone',
            '价格 / 许可': '免费档加付费升级 / 专有',
            '主要区别': '以 Mac 为主的 Whisper 应用，另有 iPhone 版',
          },
          {
            '应用': '[Notely Voice](/zh/power-local-llm/notely-voice-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可': '免费档加付费方案 / 专有',
            '主要区别': '提供私有 AI 与云端 AI 选项的语音笔记',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面确认当前价格、许可和平台。其中没有任何一款与 Vocatim 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Vocatim 免费吗？',
            a: '下载免费，每段录音的前 10 分钟也免费，且包含说话人标注和摘要。一次性购买可取消时间限制；开发者官网标价美国 $39.99，并称没有订阅。价格可能因国家而异。',
          },
          {
            q: 'Vocatim 会上传我的录音吗？',
            a: '据其隐私政策，不会：录音内容既不发送给开发者，也不发送给任何转写服务。模型下载和可选的 iCloud 同步会使用互联网。',
          },
          {
            q: 'Vocatim 能在 Mac 上录制 Zoom 或 Teams 通话吗？',
            a: '据开发者称，在 macOS 15.2 或更高版本上，它可把其他应用的声音与麦克风混在一起录制，无需机器人加入；FaceTime 通话和从 iPhone 转接的通话不会被录到。',
          },
          {
            q: '它能在 Apple Watch 上运行吗？',
            a: '可以，据支持页面：手表可用自带麦克风录音最长 3 小时，并把录音发到 iPhone 转写；手表本身不转写。',
          },
          {
            q: 'Vocatim 的最新版本是什么？',
            a: 'App Store 显示[1.9.0 版](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)，更新于 2026 年 12 月 4 日。检查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Vocatim 是一款近期更新的 App Store 应用，据开发者称，它把录音、转写、说话人标注和摘要留在设备上，并对不限时长只收一次费用。但免费档每段录音只到 10 分钟，模型要先下载，翻译需要最新的操作系统，其准确度和隐私说法在这里都没有测试。付费之前，请先用一段不敏感的录音试用免费的 10 分钟。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Vocatim 官网](https://vocatim.app/) — 产品概述与价格，检查于 2026 年 12 月 26 日。',
          '[App Store 上的 Vocatim](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — 版本、要求和页面文字。',
          '[Vocatim 支持](https://vocatim.app/support/) — 模型、语言、Mac 与 Apple Watch 的细节。',
          '[Vocatim 隐私政策](https://vocatim.app/privacy/) — 最后更新于 2026 年 12 月 4 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Aiko 点评](/zh/power-local-llm/aiko-review) — 面向苹果设备的 Whisper 转写应用。',
          '[Whisper Notes 点评](/zh/power-local-llm/whisper-notes-review) — 面向 iPhone 和 Mac 的设备端转写应用。',
          '[MacWhisper 点评](/zh/power-local-llm/macwhisper-review) — 以 Mac 为主的 Whisper 转写应用。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Vocatim 리뷰: 10분 무료 제한과 모델 내려받기',
    seoTitle: 'Vocatim 리뷰: 무료 10분 제한과 모델 내려받기',
    intro: 'Vocatim은 iPhone, iPad, Mac, Apple Watch용 App Store 전사 앱으로, 개발사에 따르면 기기에서 로컬 AI로 전사하고 화자를 구분하며 요약합니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 소개, 공식 웹사이트, 지원 페이지, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Vocatim은 개발사에 따르면 클라우드 없이 iPhone과 Mac에서 전사하지만, 무료는 녹음당 10분까지이고 모델을 먼저 내려받아야 합니다. 가격과 개인정보를 정리했습니다.',
    twitterDescription: 'Vocatim은 개발사에 따르면 클라우드 없이 iPhone과 Mac에서 전사하지만, 무료는 녹음당 10분까지이고 모델을 먼저 내려받아야 합니다. 가격과 개인정보를 정리했습니다.',
    audience: 'Vocatim이 기기에서 무엇을 하는지, 무료 버전이 무엇을 제한하는지, 무엇을 내려받아야 하는지, 출처가 확인하지 못한 주장은 무엇인지 알고 싶은 분을 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vocatim 리뷰',
    targetKeywords: [
      'vocatim 리뷰',
      'vocatim 앱',
      'vocatim 오프라인 전사',
      'vocatim.app',
      'vocatim 가격',
      'vocatim 개인정보',
      '아이폰 오프라인 전사',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
      'Apple Watch',
    ],
    leadAnswerBlock: '**Vocatim(버전 1.9.0, App Store 기준 2026년 12월 4일 업데이트)은 무료로 내려받을 수 있으며, 소개에 따르면 녹음마다 처음 10분은 무료로 전사하고 더 긴 녹음은 일회성 구매로 잠금을 해제합니다.** 개발사에 따르면 음성·언어 모델을 내려받은 뒤에는 녹음, 전사, 화자 표시, 요약이 기기에서 로컬로 실행됩니다.',
    quickAnswerTop: {
      ko: {
        question: 'Vocatim은 오프라인에서 작동하나요?',
        answer: '개발사에 따르면 음성·언어 모델을 내려받은 뒤에는 작동합니다. 처음 실행할 때는 연결이 필요하고, 이후에는 녹음, 전사, 요약이 연결 없이 실행됩니다. 번역도 Apple이 언어를 한 번 내려받으면 오프라인에서 작동합니다.',
        bullets: [
          '내려받기는 무료이며 녹음마다 처음 10분은 무료이고, 일회성 구매로 제한이 풀립니다.',
          'iPhone과 iPad(iOS 17.0 이상), Mac(macOS 14.0 이상, Apple M1 이상), Apple Watch(watchOS 10.0 이상)에서 실행됩니다.',
          '개발사는 계정, 분석, 녹음용 서버가 없다고 밝힙니다.',
          'PromptQuorum은 실행하지 않았으며, 아래의 모든 동작 설명은 개발사의 주장입니다.',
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
        label: 'Vocatim을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Vocatim이란?',
        anchor: 'what-is-vocatim',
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
            text: 'Vocatim은 오디오를 녹음하거나 가져와, 개발사에 따르면 기기에서 화자가 표시된 전사본과 요약으로 바꾸는 App Store 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 음성·언어 모델을 한 번 내려받게 한 뒤, 대화를 녹음하거나 가져와 텍스트를 읽고 검색하고 내보냅니다. 녹음마다 처음 10분은 비용이 들지 않습니다.',
          },
        ],
        items: [
          '유지보수: App Store에는 버전 1.9.0이 2026년 12월 4일에 업데이트된 것으로 표시되며 첫 출시는 2026년 8월 19일입니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '가격: 내려받기는 무료이며, 개발사의 한국어 사이트에는 일회성 잠금 해제가 ₩55,000으로 표시되고 구독은 없습니다.',
          '로컬 AI: 지원 페이지에 나온 Whisper, Parakeet, Qwen3.5 모델은 개발사에 따르면 한 번 내려받은 뒤 기기에서 실행됩니다.',
          '개발사: 판매자는 개인 개발자이며, 개인정보 처리방침과 사이트 어디에도 회사 주소나 국가가 없습니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 소개, 사이트, 지원 페이지, 개인정보 처리방침이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Vocatim을 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 정확도, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vocatim을 설치하기 전에',
        content: '**Vocatim의 무료 버전은 녹음당 10분까지이며, 오프라인에서 쓰려면 먼저 음성·언어 모델을 인터넷에서 내려받아야 합니다.**',
        items: [
          '스토어 제목이 앞세우지 않는 점: [개발사 사이트](https://vocatim.app/ko/)에 따르면 녹음마다 처음 10분만 무료이고, 일회성 구매로 무제한이 되며 그곳에는 ₩55,000으로 표시됩니다.',
          '알려진 제한: [지원 페이지](https://vocatim.app/support/)에 따르면 번역에는 iOS, iPadOS, macOS 26.4 이상이 필요하고, 대화 모드는 8개 언어를 지원하며, 실시간 자막은 중국어나 노르웨이어처럼 실시간 전사 모델이 없는 언어에서는 쓸 수 없습니다.',
          '주의할 점: [개인정보 처리방침](https://vocatim.app/privacy/)에 따르면 모델은 개발사의 Cloudflare 미러와 Hugging Face에서 내려받으며 두 곳 모두 IP 주소를 봅니다. Mac에서는 AI 앱용 선택 접근으로 전사본이 직접 설정한 온라인 제공업체로 전달될 수 있습니다. 지원 페이지는 다른 사람을 녹음하기 전에 동의를 구하라고 합니다.',
          '대안: [Aiko](/ko/power-local-llm/aiko-review), [Whisper Notes](/ko/power-local-llm/whisper-notes-review), [MacWhisper](/ko/power-local-llm/macwhisper-review).',
          '이 페이지가 더하는 것: 제한, 내려받기, 데이터 흐름을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Vocatim을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-vocatim',
        title: 'Vocatim이란?',
        content: [
          '**Vocatim은 개발사에 따르면 오디오를 녹음하거나 가져와 기기에서 텍스트, 화자 표시, 요약, 녹음에 대한 질문의 답을 만들어 주는 전사 앱입니다.** [App Store 소개](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)는 iPhone, iPad, Mac용 유니버설 앱에 Apple Watch 보조 앱이 딸린 형태이며, 판매자는 개인 개발자, 카테고리는 유틸리티입니다.',
          '개발사의 [사이트](https://vocatim.app/ko/)에는 폴더, Apple의 온디바이스 번역을 쓰는 번역, 두 사람용 대화 모드, 단축어 동작, iPhone에서 Mac으로 녹음을 넘기는 기능 등이 나와 있습니다. [지원 페이지](https://vocatim.app/support/)에는 사용하는 모델이 적혀 있으며, 정확한 전사에는 Whisper, 빠른 전사에는 유럽 언어에 Parakeet v3, 일본어와 한국어에 Nemotron, 요약과 질문에는 Qwen3.5를 씁니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Vocatim은 App Store에서 내려받으며, 소개 페이지는 iPhone, iPad, Mac, Apple Watch를 모두 다룹니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '입수 방법': '[App Store](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) (iOS 17.0 이상)',
          },
          {
            '항목': 'Mac',
            '입수 방법': '같은 소개 페이지 (macOS 14.0 이상, Apple M1 이상)',
          },
          {
            '항목': 'Apple Watch',
            '입수 방법': '보조 앱 (watchOS 10.0 이상)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[vocatim.app](https://vocatim.app/ko/)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[vocatim.app/privacy](https://vocatim.app/privacy/)',
          },
          {
            '항목': '지원과 모델 라이선스',
            '입수 방법': '[vocatim.app/support](https://vocatim.app/support/)',
          },
        ],
        note: '확인한 버전: 1.9.0으로 App Store 조회에서 2026년 12월 4일 업데이트로 표시되며, 확인 시점의 최신 업스트림 업데이트입니다. 앱 자체는 약 90MB이고 모델은 따로 내려받으며, 확인한 페이지에는 모델 크기가 나와 있지 않았습니다. 무료 내려받기에는 앱 내 구입이 포함됩니다. PromptQuorum은 설치하거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**비교적 최신 Apple 기기가 필요하며, 선택한 모델에 따라 사용하는 메모리가 정해집니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '출처의 설명': 'iOS 또는 iPadOS 17.0 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.0 이상, Apple M1 이상',
          },
          {
            '항목': 'Apple Watch',
            '출처의 설명': 'watchOS 10.0 이상',
          },
          {
            '항목': '요약 모델',
            '출처의 설명': 'Qwen3.5 4B는 iPhone/iPad에서 메모리 8GB, 9B는 Mac에서 16GB 필요',
          },
          {
            '항목': '번역',
            '출처의 설명': 'iOS, iPadOS, macOS 26.4 이상',
          },
          {
            '항목': 'Mac의 회의 오디오',
            '출처의 설명': 'macOS 15.2 이상',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '처음 모델과 언어를 내려받을 때',
          },
        ],
        note: '속도나 배터리 수치는 공개되어 있지 않아 사용 중인 기기에서의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사의 사이트, 지원 페이지, 스토어 소개에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹음 또는 가져오기.** 마이크 녹음, 오디오 파일, 음성 메모 공유를 지원하며 녹음 중에 텍스트가 나타나고 실시간 노트가 결정 사항과 할 일을 짚어 줍니다.',
          '**화자.** 목소리를 분리해 이름을 붙일 수 있고 이후 녹음에서도 알아봅니다. 전사본은 Word, TXT, SRT, VTT, Markdown, JSON으로 내보낼 수 있습니다.',
          '**요약과 질문.** 로컬 AI 모델이 요약을 쓰고 한 녹음 또는 전체 보관함에 대한 질문에 답합니다.',
          '**번역.** 녹음, 요약, 실시간 자막에 Apple의 온디바이스 번역을 쓰며, 대화 모드는 8개 언어 중 두 언어 사이에서 작동합니다.',
          '**Apple Watch와 Mac.** 시계는 단독으로 최대 3시간 녹음해 iPhone으로 오디오를 보내고, Mac에서는 다른 앱의 회의 오디오를 봇 없이 녹음할 수 있습니다.',
          '**자동화.** 단축어와 Siri 동작을 지원하며, Claude Desktop 같은 AI 앱을 위한 Mac의 선택 접근은 기본적으로 꺼져 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Vocatim은 데이터를 수집하지 않으며 녹음 내용은 개발사나 전사 서비스로 전송되지 않습니다.** 개발사가 운영하는 유일한 서버는 모델 파일을 배포하며, 내려받기는 Hugging Face에서도 이루어지고 두 곳 모두 IP 주소와 요청한 파일을 봅니다.',
          '2026년 12월 4일에 갱신된 방침은 iCloud 동기화가 선택 사항이고, 위치를 저장하면 지명이 Apple 지도 서비스로 전송되며, Apple이 번역 프레임워크의 사용 지표를 텍스트 없이 수집할 수 있다고도 밝힙니다. 사이트는 App Store 개인정보 라벨이 “Data Not Collected”라고 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 지원 페이지는 대화를 녹음하기 전에 모두에게 알리고 동의를 구하라고 합니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone으로 인터뷰나 회의를 녹음하는 분**으로, 개발사의 설명이 맞다면 오디오를 올리지 않고 텍스트를 얻고 싶은 경우.',
          '**Mac으로 온라인 통화를 하는 분**으로, 회의에 봇 없이 시스템 소리를 녹음하고 싶은 경우(macOS 15.2 이상).',
          '**구독을 꺼리는 구매자**로, 무료 10분 뒤 일회성 구매를 받아들일 수 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 개발사는 벤치마크를 공개하지 않았고 PromptQuorum도 녹음을 처리하지 않았습니다.',
          '**기기 내 처리.** 네트워크 트래픽은 검사하지 않았으며 설명은 방침과 사이트에 근거합니다.',
          '**모델 크기.** 확인한 페이지에는 내려받기 크기가 나와 있지 않았습니다.',
          '**운영자와 국가.** 사이트는 판매자로 개인을 밝힐 뿐 주소, 사업자 정보, 국가가 없어 본사 국기는 표시하지 않습니다.',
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
            '앱': '[Aiko](/ko/power-local-llm/aiko-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '일회성 구매 / 비공개 소스',
            '핵심 차이': '개발사에 따르면 기기에서 Whisper로 전사',
          },
          {
            '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '일회성 구매 / 비공개 소스',
            '핵심 차이': '개발사에 따르면 비행기 모드에서도 되는 기기 내 전사',
          },
          {
            '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '플랫폼': 'Mac, iPhone',
            '가격 / 라이선스': '무료 등급과 유료 업그레이드 / 독점',
            '핵심 차이': 'Mac 중심의 Whisper 앱, iPhone 버전도 있음',
          },
          {
            '앱': '[Notely Voice](/ko/power-local-llm/notely-voice-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 등급과 유료 요금제 / 독점',
            '핵심 차이': '비공개 AI와 클라우드 AI 선택이 있는 음성 메모',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱 소개 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하세요. Vocatim과 비교해 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Vocatim은 무료인가요?',
            a: '내려받기는 무료이고 녹음마다 처음 10분도 무료이며 화자 표시와 요약이 포함됩니다. 일회성 구매로 시간 제한이 풀리며, 개발사의 한국어 사이트에는 ₩55,000으로 표시되고 구독은 없다고 합니다. 가격은 국가에 따라 다를 수 있습니다.',
          },
          {
            q: 'Vocatim이 녹음을 업로드하나요?',
            a: '개인정보 처리방침에 따르면 아니요. 녹음 내용은 개발사로도 전사 서비스로도 전송되지 않습니다. 모델 내려받기와 선택 사항인 iCloud 동기화는 인터넷을 사용합니다.',
          },
          {
            q: 'Mac에서 Zoom이나 Teams 통화를 녹음할 수 있나요?',
            a: '개발사에 따르면 macOS 15.2 이상에서 다른 앱의 소리와 마이크를 섞어 봇 없이 녹음할 수 있으며, FaceTime 통화와 iPhone에서 넘겨받은 통화는 녹음되지 않습니다.',
          },
          {
            q: 'Apple Watch에서 작동하나요?',
            a: '네, 지원 페이지에 따르면 시계는 자체 마이크로 최대 3시간 녹음해 iPhone으로 보내고 iPhone이 전사합니다. 시계는 전사하지 않습니다.',
          },
          {
            q: 'Vocatim의 최신 버전은 무엇인가요?',
            a: 'App Store에는 [버전 1.9.0](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706)이 2026년 12월 4일 업데이트로 표시됩니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Vocatim은 최근 업데이트된 App Store 앱으로, 개발사에 따르면 녹음, 전사, 화자 표시, 요약을 기기에 두고 무제한 길이에 대해 한 번만 결제합니다. 반면 무료 등급은 녹음당 10분에서 끝나고, 모델을 먼저 내려받아야 하며, 번역에는 최신 운영체제가 필요하고, 정확도와 개인정보 주장은 여기서 테스트하지 않았습니다. 결제하기 전에 민감하지 않은 녹음으로 무료 10분을 먼저 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Vocatim 공식 사이트](https://vocatim.app/ko/) — 제품 개요와 가격, 2026년 12월 26일 확인.',
          '[App Store의 Vocatim](https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706) — 버전, 요구 사항, 소개 문구.',
          '[Vocatim 지원](https://vocatim.app/support/) — 모델, 언어, Mac과 Apple Watch 세부 사항.',
          '[Vocatim 개인정보 처리방침](https://vocatim.app/privacy/) — 2026년 12월 4일 갱신.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Aiko 리뷰](/ko/power-local-llm/aiko-review) — Apple 기기용 Whisper 전사 앱.',
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone과 Mac용 기기 내 전사 앱.',
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Mac 중심의 Whisper 전사 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
