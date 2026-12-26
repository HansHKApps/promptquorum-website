// Private Transcriber Offline Review: website vs App Store differences, requirements and data flow (FeatureAppPost)
// Slug: private-transcriber-review
// Companion to: whisper-notes-review, macwhisper-review, transcribe-offline-review
// Sources (all read 2026-12-26, no hands-on testing): private-transcriber.com (home; robots.txt returns 404, no bar), privacy policy (effective 2025-11-16),
// terms of use (effective 2026-01-15, governing law England and Wales), the App Store listing id6758046252 (US storefront: free, iOS 15.1+, Mac macOS 15.1+ M1,
// visionOS 1.0+, 41.5 MB) and Apple's lookup API (version 1.0.11, currentVersionReleaseDate 2026-12-02, first release 2026-01-27, languages EN DE JA PT ZH ES).
// No company, address or country in the policy or terms (email only; governing law alone does not count): no HQ flag. Free app, no currency figures.
// geo-translation: APPLIED (8 locales). ja/ko local example: JP and KR App Store storefronts also show the app as free (lookup jp/kr read 2026-12-26); ko: Korean is not in the store language list.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.private-transcriber.com',
    nugget: {
      angle: 'site and App Store differ',
      fact: 'The website names PDF export and an Android download button but its download buttons carry no store link in the page source, while the App Store listing names TXT, SRT, VTT and CSV export for iPhone, iPad, Apple-silicon Mac and Apple Vision.',
      sourceUrl: 'https://apps.apple.com/us/app/private-transcriber-offline/id6758046252',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Private Transcriber Offline Review: Where the Site and the App Store Differ',
    seoTitle: 'Private Transcriber Review: Site and App Store Differ',
    intro: 'Private Transcriber Offline is an iPhone and iPad app that, per its maker, turns audio and video into text with a Whisper model on the device. This review reflects its App Store listing, website, privacy policy and terms read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Private Transcriber Offline is a free iPhone app for on-device Whisper transcription. The site names PDF export and Android; the App Store, TXT, SRT, VTT.',
    twitterDescription: 'Private Transcriber Offline is a free iPhone app for on-device Whisper transcription. The site names PDF export and Android; the App Store, TXT, SRT, VTT.',
    audience: 'People who want to know whether Private Transcriber Offline transcribes on the device, which devices and exports the App Store lists, what the website says differently, and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Private Transcriber Offline review',
    targetKeywords: [
      'private transcriber offline review',
      'private transcriber app',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'offline transcription iphone app',
      'private transcriber export srt vtt',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline (version 1.0.11, updated 2 December 2026) is a free local AI transcription app for iPhone and iPad, and the App Store lists TXT, SRT, VTT and CSV export while its website names PDF export and an Android button instead.** Per its privacy policy the Whisper model runs on your device, and every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Does Private Transcriber Offline transcribe on the device?',
        answer: 'Per its privacy policy, yes: transcription runs locally with the Whisper model you select, and no recordings or transcripts are uploaded to the maker. The models themselves are downloaded over the internet first, and PromptQuorum has not tested the app with the network off.',
        bullets: [
          'Free download in the US App Store, with no in-app purchases listed there; the terms say fees may be introduced later.',
          'Four Whisper sizes are named on the website, from 39 MB (Tiny) to 769 MB (Medium).',
          'The listing names TXT, SRT, VTT and CSV export; the website names text and PDF.',
          'The maker is not identified by a company name, address or country.',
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
        label: 'Before You Install Private Transcriber Offline',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Private Transcriber Offline?',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offline is a free iPhone and iPad app that transcribes audio and video files with a Whisper model chosen and downloaded on the device.',
          },
          {
            type: 'plain-terms',
            text: 'You pick a model, import a recording or record one, and read the text with timestamps, without sending the audio to the maker, according to its privacy policy.',
          },
        ],
        items: [
          'Maintenance: version 1.0.11 was updated on 2 December 2026 per Apple’s lookup data, and the app was first released on 27 January 2026; no stale-project warning applies.',
          'Price: free, with no in-app purchases listed; the terms of use say any later fees would be shown in the app before purchase.',
          'Models: Whisper Tiny, Base, Small and Medium are named on the website; the privacy policy says models come from a public host such as Hugging Face.',
          'Maker: the policy and terms give only an email address; no company, address or country, so the directory shows no headquarters flag.',
          'Basis: App Store listing, website, privacy policy and terms read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked this app. Speed and accuracy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Private Transcriber Offline',
        content: '**The App Store listing and the website do not describe the same product, so rely on the listing for export formats and devices, and read the terms before recording other people.**',
        items: [
          'What the website does not lead with: its download buttons for iOS and Android carry no store link in the page source read, and its copy names PDF export, while the [App Store listing](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) names TXT, SRT, VTT and CSV export.',
          'Known limit: the app itself is 41.5 MB per the listing, so the Whisper models (39 to 769 MB per the website) have to be downloaded before the first transcription; no minimum RAM is published.',
          'Be careful: the [terms of use](https://www.private-transcriber.com/terms-of-use.html) make you responsible for the consent of people you record and for call-recording laws, and say fees may be introduced later.',
          'Alternatives: [Whisper Notes](/power-local-llm/whisper-notes-review) for iPhone, iPad and Mac, [MacWhisper](/power-local-llm/macwhisper-review) on the Mac or [Transcribe Offline](/power-local-llm/transcribe-offline-review) on Linux.',
          'What this page adds: website, listing, policy and terms compared in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested the app.',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'What Is Private Transcriber Offline?',
        content: [
          '**Private Transcriber Offline is an offline transcription app that, per its description, lets you choose a Whisper model, import an audio or video file and get a searchable transcript.** The listing adds timestamps with audio playback, a choice of model and spoken language for each transcription, and import from Files, Photos or a direct audio URL.',
          'The app is published on the App Store and on [private-transcriber.com](https://www.private-transcriber.com), a one-page site whose pricing, about, blog, careers, contact and security footer links point only to “#” in the page source read. Per the terms of use, it includes open-source components such as React Native, Expo and whisper.rn. The App Store seller line shows a personal name, which this review does not repeat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The verified way to get it is the App Store listing; the website has no working download link in the page source read.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) (iOS 15.1 or later, also listed for iPod touch)',
          },
          {
            Option: 'Mac',
            'How to get it': 'Same listing: macOS 15.1 or later on a Mac with an M1 chip or later',
          },
          {
            Option: 'Apple Vision',
            'How to get it': 'Same listing: visionOS 1.0 or later',
          },
          {
            Option: 'Website',
            'How to get it': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Privacy policy](https://www.private-transcriber.com/privacy-policy.html), effective 16 November 2025',
          },
          {
            Option: 'Terms',
            'How to get it': '[Terms of use](https://www.private-transcriber.com/terms-of-use.html), effective 15 January 2026',
          },
        ],
        note: 'Version reviewed: 1.0.11, updated on 2 December 2026 per Apple’s lookup data for the listing, which is the latest upstream update at the time of checking. The release note reads “Bug fixes and performance improvements.” PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The listing publishes operating system versions but no RAM, chip or storage minimum for the models.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS 15.1 or later per the listing',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 15.1 or later, M1 chip or later (listing)',
          },
          {
            Item: 'App size',
            'What the sources say': '41.5 MB per the listing, without models',
          },
          {
            Item: 'Model storage',
            'What the sources say': 'Tiny 39 MB, Base 74 MB, Small 244 MB, Medium 769 MB per the website',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Needed once to download a model and for URL import, per the privacy policy',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free in the US App Store, no in-app purchases listed',
          },
        ],
        note: 'No minimum memory is published, so speed on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listing, website, policy or terms; none has been tested.**',
        ],
        items: [
          '**On-device Whisper.** Choose a model and spoken language for each transcription; the website names 99 or more languages.',
          '**Import.** Audio and video from Files and Photos, or an audio file from a direct URL; the site also names recording in the app, and the policy lists a microphone permission.',
          '**Review.** Transcripts with timestamps and audio playback, and an editing interface per the website.',
          '**Export.** TXT, SRT, VTT and CSV per the listing; text and PDF per the website.',
          '**Storage.** Audio, transcripts and models stay in the app’s storage on the device, per the privacy policy; uninstalling removes them.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, the app has no account, no ads and no analytics, runs Whisper on the device, and sends no recordings or transcripts to the maker or any third party.** It names two network uses: downloading a model you request from a public host such as Hugging Face over HTTPS, and importing audio from a URL you supply.',
          'The policy reports developer data collection and tracking as none, matching the listing’s privacy summary. Exporting uses the system share sheet, so the app or service you choose then applies its own policy. The terms state that you must obtain consent from participants in recorded conversations and follow call-recording and data protection laws.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic or the source code.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone and iPad owners** who want a free app to turn interviews, lectures or voice memos into text with Whisper models.',
          '**People who need subtitles** and read in the listing that SRT and VTT export is offered.',
          '**Users who value on-device processing** and accept that the maker is not identified and has published little.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The website’s “lightning fast” and “incredibly accurate” claims are unmeasured here; no benchmark is published.',
          '**Offline use.** The policy says transcription is local, but we did not test the app without a network.',
          '**Export and platform details.** PDF export and Android are on the website only; PromptQuorum found no Android listing.',
          '**Maker and support.** No company, address or country is given, and the site’s about, blog and contact links have no target in the page source read.',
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
            App: '[Whisper Notes](/power-local-llm/whisper-notes-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid, one-time purchase on the App Store',
            'Key difference': 'Offline speech-to-text with speaker labels and a dedicated review here',
          },
          {
            App: '[MacWhisper](/power-local-llm/macwhisper-review)',
            Platforms: 'Mac, iPhone, iPad',
            'Price / license': 'Freemium, closed source',
            'Key difference': 'Local Whisper and Parakeet transcription from the Mac side',
          },
          {
            App: '[Transcribe Offline](/power-local-llm/transcribe-offline-review)',
            Platforms: 'Linux',
            'Price / license': 'Free, MIT',
            'Key difference': 'Desktop file and live transcription with speaker labels and subtitles',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price and platforms on its own listing. None was tested against Private Transcriber Offline.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Private Transcriber Offline free?',
            a: 'The US App Store listing shows it as free with no in-app purchases listed. The terms of use say that if paid features are added later, they will be shown in the app before purchase.',
          },
          {
            q: 'Does it work without internet?',
            a: 'Per the privacy policy, transcription uses a model stored on the device, but a model must be downloaded first and URL import needs a connection. PromptQuorum has not tested it offline.',
          },
          {
            q: 'Which export formats does it offer?',
            a: 'The App Store listing names TXT, SRT, VTT and CSV. The website names text and PDF, so check the app before relying on one format.',
          },
          {
            q: 'Who makes it?',
            a: 'The privacy policy and terms give only the email address info@private-transcriber.com; no company, address or country is named, and the terms’ governing-law clause (England and Wales) is not treated as a headquarters.',
          },
          {
            q: 'What is the latest version?',
            a: 'Version 1.0.11, updated on 2 December 2026 per Apple’s lookup data. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Private Transcriber Offline is a young, free app that, per its privacy policy, transcribes with Whisper models on the device and exports subtitle formats. Against that, its website disagrees with the listing on exports and platforms, the maker is not identified, models must be downloaded first, and none of its speed, accuracy or privacy claims was tested here. Try it with a short non-sensitive recording first, and get consent before recording anyone.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[App Store listing](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) — description, platforms and requirements, checked 26 December 2026.',
          '[Apple lookup data](https://itunes.apple.com/lookup?id=6758046252) — version 1.0.11, release dates and size.',
          '[Website](https://www.private-transcriber.com) — feature copy and model sizes.',
          '[Privacy policy](https://www.private-transcriber.com/privacy-policy.html) — effective 16 November 2025.',
          '[Terms of use](https://www.private-transcriber.com/terms-of-use.html) — effective 15 January 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — an offline speech-to-text app for iPhone, iPad and Mac.',
          '[MacWhisper Review](/power-local-llm/macwhisper-review) — local Whisper transcription for Mac, iPhone and iPad.',
          '[Transcribe Offline Review](/power-local-llm/transcribe-offline-review) — a free Linux transcription app.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Private Transcriber Offline Review: Where the Site and the App Store Differ',
      description: 'Private Transcriber Offline review: free iPhone and iPad app for on-device Whisper transcription. Where the website and the App Store differ, requirements, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/private-transcriber-review',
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
        audienceType: 'People evaluating an on-device transcription app for iPhone and iPad',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Private Transcriber Offline',
          url: 'https://www.private-transcriber.com',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'iOS, iPadOS',
          softwareVersion: '1.0.11',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/private-transcriber-review',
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
          name: 'Private Transcriber Offline Review',
          item: 'https://www.promptquorum.com/power-local-llm/private-transcriber-review',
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
    title: 'Private Transcriber Offline Rezension: Wo Website und App Store abweichen',
    seoTitle: 'Private Transcriber Rezension: Website und App Store',
    intro: 'Private Transcriber Offline ist eine iPhone- und iPad-App, die laut Hersteller Audio und Video mit einem Whisper-Modell auf dem Gerät in Text umwandelt. Diese Rezension gibt App-Store-Eintrag, Website, Datenschutzerklärung und Nutzungsbedingungen wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Private Transcriber Offline: kostenlose iPhone-App für lokale Whisper-Transkription. Die Website nennt PDF und Android, der App Store TXT, SRT, VTT.',
    twitterDescription: 'Private Transcriber Offline: kostenlose iPhone-App für lokale Whisper-Transkription. Die Website nennt PDF und Android, der App Store TXT, SRT, VTT.',
    audience: 'Menschen, die wissen möchten, ob Private Transcriber Offline auf dem Gerät transkribiert, welche Geräte und Exporte der App Store nennt, was die Website anders sagt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Private Transcriber Offline Rezension',
    targetKeywords: [
      'private transcriber offline rezension',
      'private transcriber app',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'offline transkription iphone app',
      'private transcriber export srt vtt',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline (Version 1.0.11, aktualisiert am 2. Dezember 2026) ist eine kostenlose Transkriptions-App mit lokaler KI für iPhone und iPad; der App Store nennt TXT-, SRT-, VTT- und CSV-Export, die Website dagegen PDF-Export und eine Android-Schaltfläche.** Laut Datenschutzerklärung läuft das Whisper-Modell auf dem Gerät, und alle hier beschriebenen Verhaltensweisen sind Aussagen des Herstellers selbst.',
    quickAnswerTop: {
      de: {
        question: 'Transkribiert Private Transcriber Offline auf dem Gerät?',
        answer: 'Laut Datenschutzerklärung ja: Die Transkription läuft lokal mit dem gewählten Whisper-Modell, und es werden keine Aufnahmen oder Transkripte an den Hersteller hochgeladen. Die Modelle selbst werden zuvor über das Internet geladen, und PromptQuorum hat die App nicht ohne Netzwerk getestet.',
        bullets: [
          'Kostenloser Download im US-App-Store, dort sind keine In-App-Käufe aufgeführt; laut Bedingungen können später Gebühren eingeführt werden.',
          'Die Website nennt vier Whisper-Größen, von 39 MB (Tiny) bis 769 MB (Medium).',
          'Der Store-Eintrag nennt TXT-, SRT-, VTT- und CSV-Export, die Website Text und PDF.',
          'Der Hersteller wird nicht mit Firmenname, Adresse oder Land genannt.',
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
        label: 'Bevor Sie Private Transcriber Offline installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Private Transcriber Offline?',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offline ist eine kostenlose iPhone- und iPad-App, die Audio- und Videodateien mit einem auf dem Gerät gewählten und geladenen Whisper-Modell transkribiert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen ein Modell, importieren eine Aufnahme oder nehmen eine auf und lesen den Text mit Zeitstempeln, ohne dass das Audio laut Datenschutzerklärung an den Hersteller geht.',
          },
        ],
        items: [
          'Pflege: Version 1.0.11 wurde laut Apples Abfragedaten am 2. Dezember 2026 aktualisiert, die erste Veröffentlichung war am 27. Januar 2026; es gilt keine Warnung vor einem veralteten Projekt.',
          'Preis: kostenlos, keine In-App-Käufe aufgeführt; laut Nutzungsbedingungen würden spätere Gebühren vor dem Kauf in der App angezeigt.',
          'Modelle: Whisper Tiny, Base, Small und Medium nennt die Website; laut Datenschutzerklärung stammen Modelle von einem öffentlichen Host wie Hugging Face.',
          'Hersteller: Erklärung und Bedingungen nennen nur eine E-Mail-Adresse; kein Unternehmen, keine Adresse, kein Land, daher zeigt das Verzeichnis keine Länderflagge.',
          'Grundlage: App-Store-Eintrag, Website, Datenschutzerklärung und Bedingungen, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat die App weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo und Genauigkeit unten stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Private Transcriber Offline installieren',
        content: '**App-Store-Eintrag und Website beschreiben nicht dasselbe Produkt: Verlassen Sie sich bei Exportformaten und Geräten auf den Eintrag und lesen Sie die Bedingungen, bevor Sie andere Menschen aufnehmen.**',
        items: [
          'Was die Website nicht vorn nennt: Ihre Download-Schaltflächen für iOS und Android tragen im gelesenen Seitenquelltext keinen Store-Link, und der Text nennt PDF-Export, während der [App-Store-Eintrag](https://apps.apple.com/de/app/private-transcriber-offline/id6758046252) TXT-, SRT-, VTT- und CSV-Export nennt.',
          'Bekannte Grenze: Die App selbst ist laut Eintrag 41,5 MB groß, die Whisper-Modelle (laut Website 39 bis 769 MB) müssen also vor der ersten Transkription geladen werden; ein Mindestarbeitsspeicher ist nicht veröffentlicht.',
          'Vorsicht: Die [Nutzungsbedingungen](https://www.private-transcriber.com/terms-of-use.html) machen Sie für die Einwilligung aufgenommener Personen und für Aufnahmegesetze verantwortlich und nennen mögliche spätere Gebühren.',
          'Alternativen: [Whisper Notes](/de/power-local-llm/whisper-notes-review) für iPhone, iPad und Mac, [MacWhisper](/de/power-local-llm/macwhisper-review) auf dem Mac oder [Transcribe Offline](/de/power-local-llm/transcribe-offline-review) unter Linux.',
          'Was diese Seite ergänzt: Website, Eintrag, Erklärung und Bedingungen an einem Ort verglichen.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'Was ist Private Transcriber Offline?',
        content: [
          '**Private Transcriber Offline ist laut Beschreibung eine Offline-Transkriptions-App: Sie wählen ein Whisper-Modell, importieren eine Audio- oder Videodatei und erhalten ein durchsuchbares Transkript.** Der Eintrag nennt zusätzlich Zeitstempel mit Audiowiedergabe, Modell- und Sprachwahl pro Transkription sowie Import aus Dateien, Fotos oder einer direkten Audio-URL.',
          'Die App ist im App Store und auf [private-transcriber.com](https://www.private-transcriber.com) veröffentlicht, einer einseitigen Website, deren Fußzeilenlinks zu Preisen, Über uns, Blog, Karriere, Kontakt und Sicherheit im gelesenen Quelltext nur auf „#“ zeigen. Laut Nutzungsbedingungen enthält die App Open-Source-Komponenten wie React Native, Expo und whisper.rn. Die Verkäuferzeile im App Store zeigt einen Personennamen, den diese Rezension nicht wiederholt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Der geprüfte Bezugsweg ist der App-Store-Eintrag; die Website hat im gelesenen Quelltext keinen funktionierenden Download-Link.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie sie': '[App-Store-Eintrag](https://apps.apple.com/de/app/private-transcriber-offline/id6758046252) (iOS 15.1 oder neuer, auch für iPod touch aufgeführt)',
          },
          {
            Option: 'Mac',
            'So erhalten Sie sie': 'Derselbe Eintrag: macOS 15.1 oder neuer auf einem Mac mit M1-Chip oder neuer',
          },
          {
            Option: 'Apple Vision',
            'So erhalten Sie sie': 'Derselbe Eintrag: visionOS 1.0 oder neuer',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[Datenschutzerklärung](https://www.private-transcriber.com/privacy-policy.html), gültig ab 16. November 2025',
          },
          {
            Option: 'Bedingungen',
            'So erhalten Sie sie': '[Nutzungsbedingungen](https://www.private-transcriber.com/terms-of-use.html), gültig ab 15. Januar 2026',
          },
        ],
        note: 'Geprüfte Version: 1.0.11, laut Apples Abfragedaten zum Eintrag am 2. Dezember 2026 aktualisiert; das ist die jüngste Aktualisierung des Herstellers zum Prüfzeitpunkt. Die Versionsnotiz lautet „Bug fixes and performance improvements.“ PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Eintrag nennt Betriebssystemversionen, aber keinen Mindestwert für Arbeitsspeicher, Chip oder Speicher der Modelle.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Was die Quellen sagen': 'iOS 15.1 oder neuer laut Eintrag',
          },
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'macOS 15.1 oder neuer, M1-Chip oder neuer (Eintrag)',
          },
          {
            Punkt: 'App-Größe',
            'Was die Quellen sagen': '41,5 MB laut Eintrag, ohne Modelle',
          },
          {
            Punkt: 'Modellspeicher',
            'Was die Quellen sagen': 'Tiny 39 MB, Base 74 MB, Small 244 MB, Medium 769 MB laut Website',
          },
          {
            Punkt: 'Internet',
            'Was die Quellen sagen': 'Einmalig für den Modell-Download und für den URL-Import, laut Datenschutzerklärung',
          },
          {
            Punkt: 'Preis',
            'Was die Quellen sagen': 'Kostenlos im US-App-Store, keine In-App-Käufe aufgeführt',
          },
        ],
        note: 'Ein Mindestarbeitsspeicher ist nicht veröffentlicht, daher ist das Tempo auf Ihrem Gerät unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus Eintrag, Website, Erklärung oder Bedingungen; nichts davon wurde getestet.**',
        ],
        items: [
          '**Whisper auf dem Gerät.** Modell und gesprochene Sprache wählen Sie pro Transkription; die Website nennt 99 oder mehr Sprachen.',
          '**Import.** Audio und Video aus Dateien und Fotos oder eine Audiodatei von einer direkten URL; die Website nennt auch Aufnahmen in der App, und die Erklärung führt eine Mikrofonberechtigung auf.',
          '**Prüfen.** Transkripte mit Zeitstempeln und Audiowiedergabe sowie laut Website eine Bearbeitungsoberfläche.',
          '**Export.** TXT, SRT, VTT und CSV laut Eintrag; Text und PDF laut Website.',
          '**Speicherung.** Audio, Transkripte und Modelle bleiben laut Datenschutzerklärung im App-Speicher des Geräts; Deinstallieren entfernt sie.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung hat die App kein Konto, keine Werbung und keine Analyse, führt Whisper auf dem Gerät aus und sendet weder Aufnahmen noch Transkripte an den Hersteller oder Dritte.** Sie nennt zwei Netzwerknutzungen: das Laden eines von Ihnen angeforderten Modells von einem öffentlichen Host wie Hugging Face über HTTPS und den Import von Audio aus einer von Ihnen angegebenen URL.',
          'Die Erklärung nennt Datenerhebung und Tracking des Entwicklers „keine“, passend zur Datenschutzangabe im Eintrag. Der Export nutzt das Systemmenü zum Teilen, danach gilt die Richtlinie der gewählten App oder des Dienstes. Die Bedingungen legen fest, dass Sie die Einwilligung der Gesprächsteilnehmer einholen und Gesetze zu Gesprächsaufzeichnung und Datenschutz beachten müssen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone- und iPad-Nutzer**, die mit einer kostenlosen App Interviews, Vorlesungen oder Sprachmemos mit Whisper-Modellen in Text umwandeln möchten.',
          '**Menschen, die Untertitel brauchen** und im Eintrag lesen, dass SRT- und VTT-Export angeboten wird.',
          '**Nutzer, denen Verarbeitung auf dem Gerät wichtig ist** und die in Kauf nehmen, dass der Hersteller nicht benannt ist und wenig veröffentlicht hat.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Die Website-Aussagen „lightning fast“ und „incredibly accurate“ sind hier nicht gemessen; es gibt keinen veröffentlichten Benchmark.',
          '**Offline-Nutzung.** Die Erklärung nennt die Transkription lokal, wir haben die App aber nicht ohne Netzwerk getestet.',
          '**Export und Plattformen.** PDF-Export und Android stehen nur auf der Website; PromptQuorum fand keinen Android-Eintrag.',
          '**Hersteller und Support.** Weder Unternehmen noch Adresse oder Land sind genannt, und die Links zu Über uns, Blog und Kontakt haben im gelesenen Quelltext kein Ziel.',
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
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig, einmaliger Kauf im App Store',
            'Wichtigster Unterschied': 'Offline-Spracherkennung mit Sprecherlabels und eigener Rezension hier',
          },
          {
            App: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            Plattformen: 'Mac, iPhone, iPad',
            'Preis / Lizenz': 'Freemium, Closed Source',
            'Wichtigster Unterschied': 'Lokale Whisper- und Parakeet-Transkription mit Schwerpunkt Mac',
          },
          {
            App: '[Transcribe Offline](/de/power-local-llm/transcribe-offline-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos, MIT',
            'Wichtigster Unterschied': 'Desktop-Transkription von Dateien und Live-Sprache mit Sprecherlabels und Untertiteln',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis und Plattformen im jeweiligen Eintrag. Keine der Apps wurde mit Private Transcriber Offline verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Private Transcriber Offline kostenlos?',
            a: 'Der US-App-Store-Eintrag zeigt die App als kostenlos, ohne aufgeführte In-App-Käufe. Laut Nutzungsbedingungen würden spätere kostenpflichtige Funktionen vor dem Kauf in der App angezeigt.',
          },
          {
            q: 'Funktioniert sie ohne Internet?',
            a: 'Laut Datenschutzerklärung nutzt die Transkription ein auf dem Gerät gespeichertes Modell, doch ein Modell muss zuerst geladen werden, und der URL-Import braucht eine Verbindung. PromptQuorum hat sie nicht offline getestet.',
          },
          {
            q: 'Welche Exportformate gibt es?',
            a: 'Der App-Store-Eintrag nennt TXT, SRT, VTT und CSV. Die Website nennt Text und PDF; prüfen Sie daher in der App, bevor Sie sich auf ein Format verlassen.',
          },
          {
            q: 'Wer steckt dahinter?',
            a: 'Datenschutzerklärung und Bedingungen nennen nur die E-Mail-Adresse info@private-transcriber.com; weder Unternehmen noch Adresse oder Land sind genannt, und die Rechtswahl der Bedingungen (England und Wales) gilt nicht als Firmensitz.',
          },
          {
            q: 'Welche Version ist aktuell?',
            a: 'Version 1.0.11, laut Apples Abfragedaten am 2. Dezember 2026 aktualisiert. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Private Transcriber Offline ist eine junge, kostenlose App, die laut Datenschutzerklärung mit Whisper-Modellen auf dem Gerät transkribiert und Untertitelformate exportiert. Dagegen weicht die Website beim Export und bei den Plattformen vom Eintrag ab, der Hersteller ist nicht benannt, Modelle müssen zuerst geladen werden, und keine Aussage zu Tempo, Genauigkeit oder Datenschutz wurde hier getestet. Probieren Sie sie zuerst mit einer kurzen, unkritischen Aufnahme aus und holen Sie vor jeder Aufnahme anderer Personen deren Einwilligung ein.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[App-Store-Eintrag](https://apps.apple.com/de/app/private-transcriber-offline/id6758046252) — Beschreibung, Plattformen und Voraussetzungen, geprüft am 26. Dezember 2026.',
          '[Apple-Abfragedaten](https://itunes.apple.com/lookup?id=6758046252) — Version 1.0.11, Veröffentlichungsdaten und Größe.',
          '[Website](https://www.private-transcriber.com) — Funktionstexte und Modellgrößen.',
          '[Datenschutzerklärung](https://www.private-transcriber.com/privacy-policy.html) — gültig ab 16. November 2025.',
          '[Nutzungsbedingungen](https://www.private-transcriber.com/terms-of-use.html) — gültig ab 15. Januar 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Whisper-Notes-Rezension](/de/power-local-llm/whisper-notes-review) — eine Offline-Spracherkennung für iPhone, iPad und Mac.',
          '[MacWhisper-Rezension](/de/power-local-llm/macwhisper-review) — lokale Whisper-Transkription für Mac, iPhone und iPad.',
          '[Transcribe-Offline-Rezension](/de/power-local-llm/transcribe-offline-review) — eine kostenlose Transkriptions-App für Linux.',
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
    title: 'Reseña de Private Transcriber Offline: en qué difieren la web y la App Store',
    seoTitle: 'Reseña de Private Transcriber: la web y la tienda difieren',
    intro: 'Private Transcriber Offline es una app para iPhone y iPad que, según su desarrollador, convierte audio y vídeo en texto con un modelo Whisper en el propio dispositivo. Esta reseña recoge su ficha de la App Store, su web, su política de privacidad y sus condiciones, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Private Transcriber Offline es una app gratuita de iPhone para transcribir con Whisper en local. La web cita PDF y Android; la tienda, TXT, SRT y VTT.',
    twitterDescription: 'Private Transcriber Offline es una app gratuita de iPhone para transcribir con Whisper en local. La web cita PDF y Android; la tienda, TXT, SRT y VTT.',
    audience: 'Personas que quieren saber si Private Transcriber Offline transcribe en el dispositivo, qué dispositivos y exportaciones indica la App Store, qué dice distinto la web y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Private Transcriber Offline',
    targetKeywords: [
      'reseña private transcriber offline',
      'app private transcriber',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'transcripción sin conexión iphone',
      'private transcriber exportar srt vtt',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline (versión 1.0.11, actualizada el 2 de diciembre de 2026) es una app gratuita de transcripción con IA local para iPhone y iPad; la App Store indica exportación a TXT, SRT, VTT y CSV, mientras que su web cita exportar a PDF y un botón de Android.** Según su política de privacidad, el modelo Whisper se ejecuta en el dispositivo, y todo lo descrito aquí son afirmaciones del propio desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿Transcribe Private Transcriber Offline en el propio dispositivo?',
        answer: 'Según su política de privacidad, sí: la transcripción se hace en local con el modelo Whisper que elijas y no se suben grabaciones ni transcripciones al desarrollador. Los modelos se descargan antes por internet, y PromptQuorum no ha probado la app sin red.',
        bullets: [
          'Descarga gratuita en la App Store de EE. UU., sin compras dentro de la app indicadas; las condiciones dicen que podrían introducirse tarifas más adelante.',
          'La web cita cuatro tamaños de Whisper, de 39 MB (Tiny) a 769 MB (Medium).',
          'La ficha indica exportación a TXT, SRT, VTT y CSV; la web, a texto y PDF.',
          'El desarrollador no se identifica con nombre de empresa, dirección ni país.',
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
        label: 'Antes de instalar Private Transcriber Offline',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Private Transcriber Offline?',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offline es una app gratuita para iPhone y iPad que transcribe archivos de audio y vídeo con un modelo Whisper elegido y descargado en el dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Eliges un modelo, importas una grabación o grabas una y lees el texto con marcas de tiempo, sin que el audio vaya al desarrollador, según su política de privacidad.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.11 se actualizó el 2 de diciembre de 2026 según los datos de consulta de Apple y la app se publicó por primera vez el 27 de enero de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Precio: gratis, sin compras dentro de la app indicadas; según las condiciones, cualquier tarifa futura se mostraría en la app antes de comprar.',
          'Modelos: la web cita Whisper Tiny, Base, Small y Medium; según la política, los modelos vienen de un servidor público como Hugging Face.',
          'Desarrollador: la política y las condiciones solo dan un correo electrónico; sin empresa, dirección ni país, por lo que el directorio no muestra bandera de sede.',
          'Base: ficha de la App Store, web, política de privacidad y condiciones leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido esta app. Las afirmaciones sobre velocidad y precisión de abajo son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Private Transcriber Offline',
        content: '**La ficha de la App Store y la web no describen el mismo producto: fíate de la ficha para los formatos de exportación y los dispositivos, y lee las condiciones antes de grabar a otras personas.**',
        items: [
          'Lo que la web no destaca: sus botones de descarga para iOS y Android no llevan enlace a ninguna tienda en el código leído, y su texto cita exportar a PDF, mientras que la [ficha de la App Store](https://apps.apple.com/es/app/private-transcriber-offline/id6758046252) cita TXT, SRT, VTT y CSV.',
          'Límite conocido: la app ocupa 41,5 MB según la ficha, así que los modelos Whisper (de 39 a 769 MB según la web) hay que descargarlos antes de la primera transcripción; no se publica memoria mínima.',
          'Precaución: las [condiciones de uso](https://www.private-transcriber.com/terms-of-use.html) te hacen responsable del consentimiento de las personas grabadas y de las leyes sobre grabación de llamadas, y añaden que podrían introducirse tarifas.',
          'Alternativas: [Whisper Notes](/es/power-local-llm/whisper-notes-review) para iPhone, iPad y Mac, [MacWhisper](/es/power-local-llm/macwhisper-review) en Mac o [Transcribe Offline](/es/power-local-llm/transcribe-offline-review) en Linux.',
          'Qué aporta esta página: web, ficha, política y condiciones comparadas en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: '¿Qué es Private Transcriber Offline?',
        content: [
          '**Private Transcriber Offline es, según su descripción, una app de transcripción sin conexión: eliges un modelo Whisper, importas un archivo de audio o vídeo y obtienes una transcripción en la que se puede buscar.** La ficha añade marcas de tiempo con reproducción del audio, elección de modelo e idioma hablado en cada transcripción e importación desde Archivos, Fotos o una URL directa de audio.',
          'La app se publica en la App Store y en [private-transcriber.com](https://www.private-transcriber.com), una web de una sola página cuyos enlaces del pie (precios, acerca de, blog, empleo, contacto y seguridad) apuntan solo a «#» en el código leído. Según las condiciones de uso, incluye componentes de código abierto como React Native, Expo y whisper.rn. La línea de vendedor de la App Store muestra un nombre de persona que esta reseña no repite.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**La vía comprobada para obtenerla es la ficha de la App Store; la web no tiene un enlace de descarga funcional en el código leído.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/es/app/private-transcriber-offline/id6758046252) (iOS 15.1 o posterior, también indicada para iPod touch)',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': 'La misma ficha: macOS 15.1 o posterior en un Mac con chip M1 o posterior',
          },
          {
            'Opción': 'Apple Vision',
            'Cómo conseguirla': 'La misma ficha: visionOS 1.0 o posterior',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[Política de privacidad](https://www.private-transcriber.com/privacy-policy.html), en vigor desde el 16 de noviembre de 2025',
          },
          {
            'Opción': 'Condiciones',
            'Cómo conseguirla': '[Condiciones de uso](https://www.private-transcriber.com/terms-of-use.html), en vigor desde el 15 de enero de 2026',
          },
        ],
        note: 'Versión revisada: 1.0.11, actualizada el 2 de diciembre de 2026 según los datos de consulta de Apple sobre la ficha, la última actualización del desarrollador en el momento de la comprobación. La nota de versión dice «Bug fixes and performance improvements.». PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La ficha publica versiones del sistema operativo, pero ningún mínimo de memoria RAM, chip o almacenamiento para los modelos.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS 15.1 o posterior según la ficha',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 15.1 o posterior, chip M1 o posterior (ficha)',
          },
          {
            Elemento: 'Tamaño de la app',
            'Qué dicen las fuentes': '41,5 MB según la ficha, sin modelos',
          },
          {
            Elemento: 'Espacio de los modelos',
            'Qué dicen las fuentes': 'Tiny 39 MB, Base 74 MB, Small 244 MB, Medium 769 MB según la web',
          },
          {
            Elemento: 'Internet',
            'Qué dicen las fuentes': 'Necesario una vez para descargar un modelo y para importar por URL, según la política de privacidad',
          },
          {
            Elemento: 'Precio',
            'Qué dicen las fuentes': 'Gratis en la App Store de EE. UU., sin compras dentro de la app indicadas',
          },
        ],
        note: 'No se publica memoria mínima, así que se desconoce la velocidad en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la ficha, la web, la política o las condiciones; nada se ha probado.**',
        ],
        items: [
          '**Whisper en el dispositivo.** Eliges modelo e idioma hablado en cada transcripción; la web cita 99 o más idiomas.',
          '**Importación.** Audio y vídeo desde Archivos y Fotos, o un archivo de audio desde una URL directa; la web también cita grabar en la app y la política enumera un permiso de micrófono.',
          '**Revisión.** Transcripciones con marcas de tiempo y reproducción del audio, y una interfaz de edición según la web.',
          '**Exportación.** TXT, SRT, VTT y CSV según la ficha; texto y PDF según la web.',
          '**Almacenamiento.** Audio, transcripciones y modelos permanecen en el almacenamiento de la app en el dispositivo, según la política de privacidad; al desinstalarla se eliminan.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, la app no tiene cuenta, anuncios ni analítica, ejecuta Whisper en el dispositivo y no envía grabaciones ni transcripciones al desarrollador ni a terceros.** Cita dos usos de red: descargar por HTTPS un modelo que solicitas desde un servidor público como Hugging Face e importar audio desde una URL que indicas.',
          'La política declara que no hay recopilación de datos ni seguimiento por parte del desarrollador, en línea con el resumen de privacidad de la ficha. La exportación usa el menú de compartir del sistema, y después rige la política de la app o el servicio que elijas. Las condiciones establecen que debes obtener el consentimiento de los participantes en conversaciones grabadas y cumplir las leyes sobre grabación y protección de datos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes tienen iPhone o iPad** y quieren una app gratuita para convertir entrevistas, clases o notas de voz en texto con modelos Whisper.',
          '**Personas que necesitan subtítulos** y leen en la ficha que se ofrece exportar a SRT y VTT.',
          '**Usuarios que valoran el procesamiento en el dispositivo** y aceptan que el desarrollador no está identificado y ha publicado poco.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** Las afirmaciones de la web «lightning fast» e «incredibly accurate» no se han medido aquí; no hay ningún benchmark publicado.',
          '**Uso sin conexión.** La política dice que la transcripción es local, pero no probamos la app sin red.',
          '**Exportación y plataformas.** Exportar a PDF y Android solo aparecen en la web; PromptQuorum no encontró ninguna ficha para Android.',
          '**Desarrollador y soporte.** No se indica empresa, dirección ni país, y los enlaces de acerca de, blog y contacto no tienen destino en el código leído.',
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
            App: '[Whisper Notes](/es/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago, compra única en la App Store',
            'Diferencia clave': 'Voz a texto sin conexión con etiquetas de hablante y reseña propia aquí',
          },
          {
            App: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Precio / licencia': 'Freemium, código cerrado',
            'Diferencia clave': 'Transcripción local con Whisper y Parakeet desde el lado del Mac',
          },
          {
            App: '[Transcribe Offline](/es/power-local-llm/transcribe-offline-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis, MIT',
            'Diferencia clave': 'Transcripción de escritorio de archivos y voz en directo con etiquetas de hablante y subtítulos',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Private Transcriber Offline.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Private Transcriber Offline?',
            a: 'La ficha de la App Store de EE. UU. la muestra como gratuita, sin compras dentro de la app indicadas. Según las condiciones de uso, si se añadieran funciones de pago se mostrarían en la app antes de comprar.',
          },
          {
            q: '¿Funciona sin internet?',
            a: 'Según la política de privacidad, la transcripción usa un modelo guardado en el dispositivo, pero antes hay que descargarlo y la importación por URL necesita conexión. PromptQuorum no la ha probado sin conexión.',
          },
          {
            q: '¿Qué formatos de exportación ofrece?',
            a: 'La ficha de la App Store cita TXT, SRT, VTT y CSV. La web cita texto y PDF, así que comprueba la app antes de confiar en un formato.',
          },
          {
            q: '¿Quién la hace?',
            a: 'La política de privacidad y las condiciones solo dan el correo info@private-transcriber.com; no se nombra empresa, dirección ni país, y la cláusula de ley aplicable de las condiciones (Inglaterra y Gales) no se toma como sede.',
          },
          {
            q: '¿Cuál es la última versión?',
            a: 'La versión 1.0.11, actualizada el 2 de diciembre de 2026 según los datos de consulta de Apple. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Private Transcriber Offline es una app joven y gratuita que, según su política de privacidad, transcribe con modelos Whisper en el dispositivo y exporta formatos de subtítulos. En contra, su web discrepa de la ficha en exportaciones y plataformas, el desarrollador no está identificado, los modelos hay que descargarlos antes y ninguna afirmación sobre velocidad, precisión o privacidad se probó aquí. Pruébala primero con una grabación corta y no sensible, y consigue el consentimiento antes de grabar a nadie.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ficha de la App Store](https://apps.apple.com/es/app/private-transcriber-offline/id6758046252) — descripción, plataformas y requisitos, comprobados el 26 de diciembre de 2026.',
          '[Datos de consulta de Apple](https://itunes.apple.com/lookup?id=6758046252) — versión 1.0.11, fechas de publicación y tamaño.',
          '[Sitio web](https://www.private-transcriber.com) — textos de funciones y tamaños de modelo.',
          '[Política de privacidad](https://www.private-transcriber.com/privacy-policy.html) — en vigor desde el 16 de noviembre de 2025.',
          '[Condiciones de uso](https://www.private-transcriber.com/terms-of-use.html) — en vigor desde el 15 de enero de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — una app de voz a texto sin conexión para iPhone, iPad y Mac.',
          '[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción local con Whisper para Mac, iPhone y iPad.',
          '[Reseña de Transcribe Offline](/es/power-local-llm/transcribe-offline-review) — una app gratuita de transcripción para Linux.',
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
    title: 'Avis sur Private Transcriber Offline : où le site et l’App Store divergent',
    seoTitle: 'Avis Private Transcriber : le site et le Store divergent',
    intro: 'Private Transcriber Offline est une appli pour iPhone et iPad qui, selon son éditeur, transforme l’audio et la vidéo en texte avec un modèle Whisper sur l’appareil. Cet avis reprend sa fiche App Store, son site, sa politique de confidentialité et ses conditions, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Private Transcriber Offline est une appli iPhone gratuite de transcription Whisper locale. Le site cite l’export PDF et Android, le Store TXT, SRT, VTT.',
    twitterDescription: 'Private Transcriber Offline est une appli iPhone gratuite de transcription Whisper locale. Le site cite l’export PDF et Android, le Store TXT, SRT, VTT.',
    audience: 'Personnes qui veulent savoir si Private Transcriber Offline transcrit sur l’appareil, quels appareils et exports l’App Store indique, ce que le site dit autrement et quelles affirmations les sources laissent non confirmées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Private Transcriber Offline',
    targetKeywords: [
      'avis private transcriber offline',
      'appli private transcriber',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'transcription hors ligne iphone',
      'private transcriber export srt vtt',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline (version 1.0.11, mise à jour le 2 décembre 2026) est une appli gratuite de transcription par IA locale pour iPhone et iPad ; l’App Store indique l’export en TXT, SRT, VTT et CSV, alors que son site cite l’export PDF et un bouton Android.** Selon sa politique de confidentialité, le modèle Whisper s’exécute sur l’appareil, et tout ce qui est décrit ici relève des déclarations de l’éditeur lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'Private Transcriber Offline transcrit-elle sur l’appareil ?',
        answer: 'Selon sa politique de confidentialité, oui : la transcription se fait en local avec le modèle Whisper que vous choisissez, et aucun enregistrement ni transcription n’est envoyé à l’éditeur. Les modèles eux-mêmes sont d’abord téléchargés via internet, et PromptQuorum n’a pas testé l’appli sans réseau.',
        bullets: [
          'Téléchargement gratuit sur l’App Store américain, sans achat intégré indiqué ; les conditions disent que des frais pourraient être introduits plus tard.',
          'Le site cite quatre tailles de Whisper, de 39 Mo (Tiny) à 769 Mo (Medium).',
          'La fiche cite l’export TXT, SRT, VTT et CSV ; le site, le texte et le PDF.',
          'L’éditeur n’est identifié ni par un nom d’entreprise, ni par une adresse, ni par un pays.',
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
        label: 'Avant d’installer Private Transcriber Offline',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Private Transcriber Offline ?',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offline est une appli gratuite pour iPhone et iPad qui transcrit des fichiers audio et vidéo avec un modèle Whisper choisi et téléchargé sur l’appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez un modèle, importez un enregistrement ou en faites un, et lisez le texte avec horodatage, sans que l’audio parte chez l’éditeur, d’après sa politique de confidentialité.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.11 a été mise à jour le 2 décembre 2026 d’après les données de consultation d’Apple, et l’appli est sortie le 27 janvier 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : gratuit, aucun achat intégré indiqué ; selon les conditions d’utilisation, d’éventuels frais futurs seraient affichés dans l’appli avant l’achat.',
          'Modèles : le site cite Whisper Tiny, Base, Small et Medium ; selon la politique, les modèles viennent d’un hébergeur public comme Hugging Face.',
          'Éditeur : la politique et les conditions ne donnent qu’une adresse e-mail ; ni entreprise, ni adresse, ni pays, donc l’annuaire n’affiche pas de drapeau de siège.',
          'Base : fiche App Store, site, politique de confidentialité et conditions lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré cette appli. Les affirmations sur la vitesse et la précision ci-dessous viennent de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Private Transcriber Offline',
        content: '**La fiche App Store et le site ne décrivent pas le même produit : fiez-vous à la fiche pour les formats d’export et les appareils, et lisez les conditions avant d’enregistrer d’autres personnes.**',
        items: [
          'Ce que le site ne met pas en avant : ses boutons de téléchargement iOS et Android ne portent aucun lien vers un store dans le code source lu, et son texte cite l’export PDF, alors que la [fiche App Store](https://apps.apple.com/fr/app/private-transcriber-offline/id6758046252) cite l’export TXT, SRT, VTT et CSV.',
          'Limite connue : l’appli pèse 41,5 Mo d’après la fiche, donc les modèles Whisper (de 39 à 769 Mo selon le site) doivent être téléchargés avant la première transcription ; aucune mémoire minimale n’est publiée.',
          'Prudence : les [conditions d’utilisation](https://www.private-transcriber.com/terms-of-use.html) vous rendent responsable du consentement des personnes enregistrées et des lois sur l’enregistrement des appels, et ajoutent que des frais pourraient apparaître.',
          'Alternatives : [Whisper Notes](/fr/power-local-llm/whisper-notes-review) pour iPhone, iPad et Mac, [MacWhisper](/fr/power-local-llm/macwhisper-review) sur Mac ou [Transcribe Offline](/fr/power-local-llm/transcribe-offline-review) sous Linux.',
          'Ce que cette page apporte : site, fiche, politique et conditions comparés au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé l’appli.',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'Qu’est-ce que Private Transcriber Offline ?',
        content: [
          '**Private Transcriber Offline est, d’après sa description, une appli de transcription hors ligne : vous choisissez un modèle Whisper, importez un fichier audio ou vidéo et obtenez une transcription consultable.** La fiche ajoute l’horodatage avec lecture audio, le choix du modèle et de la langue parlée à chaque transcription, et l’import depuis Fichiers, Photos ou une URL audio directe.',
          'L’appli est publiée sur l’App Store et sur [private-transcriber.com](https://www.private-transcriber.com), un site d’une seule page dont les liens de pied de page (tarifs, à propos, blog, carrières, contact et sécurité) ne pointent que vers « # » dans le code lu. Selon les conditions d’utilisation, elle inclut des composants open source comme React Native, Expo et whisper.rn. La ligne vendeur de l’App Store montre un nom de personne que cet avis ne reprend pas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**La voie vérifiée pour l’obtenir est la fiche App Store ; le site n’a aucun lien de téléchargement fonctionnel dans le code lu.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/fr/app/private-transcriber-offline/id6758046252) (iOS 15.1 ou plus récent, aussi indiquée pour iPod touch)',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Même fiche : macOS 15.1 ou plus récent sur un Mac avec puce M1 ou plus récente',
          },
          {
            Option: 'Apple Vision',
            'Comment l’obtenir': 'Même fiche : visionOS 1.0 ou plus récent',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[Politique de confidentialité](https://www.private-transcriber.com/privacy-policy.html), en vigueur depuis le 16 novembre 2025',
          },
          {
            Option: 'Conditions',
            'Comment l’obtenir': '[Conditions d’utilisation](https://www.private-transcriber.com/terms-of-use.html), en vigueur depuis le 15 janvier 2026',
          },
        ],
        note: 'Version examinée : 1.0.11, mise à jour le 2 décembre 2026 d’après les données de consultation d’Apple pour la fiche, soit la dernière mise à jour de l’éditeur au moment de la vérification. La note de version indique « Bug fixes and performance improvements. ». PromptQuorum n’a pas installé l’appli.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La fiche publie des versions de système, mais aucun minimum de mémoire, de puce ou de stockage pour les modèles.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS 15.1 ou plus récent d’après la fiche',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 15.1 ou plus récent, puce M1 ou plus récente (fiche)',
          },
          {
            'Élément': 'Taille de l’appli',
            'Ce que disent les sources': '41,5 Mo d’après la fiche, hors modèles',
          },
          {
            'Élément': 'Stockage des modèles',
            'Ce que disent les sources': 'Tiny 39 Mo, Base 74 Mo, Small 244 Mo, Medium 769 Mo d’après le site',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Nécessaire une fois pour télécharger un modèle et pour l’import par URL, d’après la politique de confidentialité',
          },
          {
            'Élément': 'Prix',
            'Ce que disent les sources': 'Gratuit sur l’App Store américain, aucun achat intégré indiqué',
          },
        ],
        note: 'Aucune mémoire minimale n’est publiée : la vitesse sur votre appareil est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient de la fiche, du site, de la politique ou des conditions ; rien n’a été testé.**',
        ],
        items: [
          '**Whisper sur l’appareil.** Vous choisissez le modèle et la langue parlée à chaque transcription ; le site cite 99 langues ou plus.',
          '**Import.** Audio et vidéo depuis Fichiers et Photos, ou un fichier audio depuis une URL directe ; le site cite aussi l’enregistrement dans l’appli, et la politique énumère une autorisation du micro.',
          '**Relecture.** Transcriptions avec horodatage et lecture audio, et une interface d’édition d’après le site.',
          '**Export.** TXT, SRT, VTT et CSV d’après la fiche ; texte et PDF d’après le site.',
          '**Stockage.** Audio, transcriptions et modèles restent dans le stockage de l’appli sur l’appareil, d’après la politique de confidentialité ; la désinstallation les supprime.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, l’appli n’a ni compte, ni publicité, ni analyse, exécute Whisper sur l’appareil et n’envoie ni enregistrements ni transcriptions à l’éditeur ou à des tiers.** Elle cite deux usages du réseau : télécharger en HTTPS un modèle que vous demandez depuis un hébergeur public comme Hugging Face, et importer de l’audio depuis une URL que vous fournissez.',
          'La politique indique aucune collecte de données ni suivi par le développeur, conformément au résumé de confidentialité de la fiche. L’export passe par le menu de partage du système, puis la politique de l’appli ou du service choisi s’applique. Les conditions précisent que vous devez obtenir le consentement des participants aux conversations enregistrées et respecter les lois sur l’enregistrement et la protection des données.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code source.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les utilisateurs d’iPhone et d’iPad** qui veulent une appli gratuite pour transformer entretiens, cours ou mémos vocaux en texte avec des modèles Whisper.',
          '**Les personnes qui ont besoin de sous-titres** et lisent dans la fiche que l’export SRT et VTT est proposé.',
          '**Les utilisateurs attachés au traitement sur l’appareil** et prêts à accepter que l’éditeur ne soit pas identifié et ait peu publié.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Les affirmations du site « lightning fast » et « incredibly accurate » n’ont pas été mesurées ici ; aucun benchmark n’est publié.',
          '**Usage hors ligne.** La politique dit que la transcription est locale, mais nous n’avons pas testé l’appli sans réseau.',
          '**Export et plateformes.** L’export PDF et Android ne figurent que sur le site ; PromptQuorum n’a trouvé aucune fiche Android.',
          '**Éditeur et support.** Aucune entreprise, adresse ni pays n’est donné, et les liens à propos, blog et contact n’ont pas de cible dans le code lu.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            Appli: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant, achat unique sur l’App Store',
            'Différence clé': 'Reconnaissance vocale hors ligne avec étiquettes d’intervenants et un avis dédié ici',
          },
          {
            Appli: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            Plateformes: 'Mac, iPhone, iPad',
            'Prix / licence': 'Freemium, code fermé',
            'Différence clé': 'Transcription locale Whisper et Parakeet côté Mac',
          },
          {
            Appli: '[Transcribe Offline](/fr/power-local-llm/transcribe-offline-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit, MIT',
            'Différence clé': 'Transcription de bureau de fichiers et de parole en direct avec étiquettes d’intervenants et sous-titres',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez le prix et les plateformes actuels sur la fiche de chaque appli. Aucune n’a été testée face à Private Transcriber Offline.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Private Transcriber Offline est-elle gratuite ?',
            a: 'La fiche de l’App Store américain la montre comme gratuite, sans achat intégré indiqué. Selon les conditions d’utilisation, d’éventuelles fonctions payantes ajoutées plus tard seraient affichées dans l’appli avant l’achat.',
          },
          {
            q: 'Fonctionne-t-elle sans internet ?',
            a: 'Selon la politique de confidentialité, la transcription utilise un modèle stocké sur l’appareil, mais un modèle doit d’abord être téléchargé et l’import par URL exige une connexion. PromptQuorum ne l’a pas testée hors ligne.',
          },
          {
            q: 'Quels formats d’export propose-t-elle ?',
            a: 'La fiche App Store cite TXT, SRT, VTT et CSV. Le site cite le texte et le PDF ; vérifiez donc dans l’appli avant de compter sur un format.',
          },
          {
            q: 'Qui la fabrique ?',
            a: 'La politique de confidentialité et les conditions ne donnent que l’adresse info@private-transcriber.com ; aucune entreprise, adresse ni pays n’est nommé, et la clause de droit applicable des conditions (Angleterre et pays de Galles) n’est pas prise pour un siège.',
          },
          {
            q: 'Quelle est la dernière version ?',
            a: 'La version 1.0.11, mise à jour le 2 décembre 2026 d’après les données de consultation d’Apple. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Private Transcriber Offline est une appli jeune et gratuite qui, selon sa politique de confidentialité, transcrit avec des modèles Whisper sur l’appareil et exporte des formats de sous-titres. En revanche, son site diverge de la fiche sur les exports et les plateformes, l’éditeur n’est pas identifié, les modèles doivent d’abord être téléchargés, et aucune affirmation sur la vitesse, la précision ou la confidentialité n’a été testée ici. Essayez-la d’abord avec un court enregistrement non sensible, et obtenez un consentement avant d’enregistrer quelqu’un.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Fiche App Store](https://apps.apple.com/fr/app/private-transcriber-offline/id6758046252) — description, plateformes et prérequis, vérifiés le 26 décembre 2026.',
          '[Données de consultation d’Apple](https://itunes.apple.com/lookup?id=6758046252) — version 1.0.11, dates de sortie et taille.',
          '[Site web](https://www.private-transcriber.com) — textes sur les fonctions et tailles des modèles.',
          '[Politique de confidentialité](https://www.private-transcriber.com/privacy-policy.html) — en vigueur depuis le 16 novembre 2025.',
          '[Conditions d’utilisation](https://www.private-transcriber.com/terms-of-use.html) — en vigueur depuis le 15 janvier 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Whisper Notes](/fr/power-local-llm/whisper-notes-review) — une appli de reconnaissance vocale hors ligne pour iPhone, iPad et Mac.',
          '[Avis sur MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription Whisper locale pour Mac, iPhone et iPad.',
          '[Avis sur Transcribe Offline](/fr/power-local-llm/transcribe-offline-review) — une appli de transcription gratuite pour Linux.',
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
    title: 'Private Transcriber Offline レビュー:公式サイトとApp Storeの食い違い',
    seoTitle: 'Private Transcriber レビュー:サイトとStoreの差',
    intro: 'Private Transcriber Offlineは、メーカーによると、端末上のWhisperモデルで音声や動画をテキストにするiPhone・iPad向けアプリです。本レビューは2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシー、利用規約に基づくもので、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Private Transcriber OfflineはWhisperでローカル文字起こしを行う無料のiPhoneアプリ。サイトはPDF出力とAndroidを記載し、ストアはTXT・SRT・VTT・CSVを記載。',
    twitterDescription: 'Private Transcriber OfflineはWhisperでローカル文字起こしを行う無料のiPhoneアプリ。サイトはPDF出力とAndroidを記載し、ストアはTXT・SRT・VTT・CSVを記載。',
    audience: 'Private Transcriber Offlineが端末内で文字起こしするのか、App Storeがどの端末と出力形式を挙げているのか、サイトの記載との違い、情報源で確認できない点を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Private Transcriber Offline レビュー',
    targetKeywords: [
      'private transcriber offline レビュー',
      'private transcriber アプリ',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'iphone オフライン 文字起こし',
      'private transcriber srt vtt 出力',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline(バージョン1.0.11、2026年12月2日更新)は、iPhoneとiPad向けのローカルAIによる無料の文字起こしアプリで、App StoreにはTXT・SRT・VTT・CSV出力が記載されている一方、公式サイトにはPDF出力とAndroidのボタンが記載されています。** プライバシーポリシーによれば、Whisperモデルは端末上で動作し、ここで説明する挙動はすべてメーカー自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Private Transcriber Offlineは端末内で文字起こしをしますか?',
        answer: 'プライバシーポリシーによれば、はい。選択したWhisperモデルで端末内の文字起こしを行い、録音や文字起こしはメーカーにアップロードされません。ただしモデル自体は先にインターネットからダウンロードする必要があり、PromptQuorumはネットワークなしの動作を試していません。',
        bullets: [
          '米国App Storeでは無料で、アプリ内課金の記載はありません。利用規約には、将来料金を導入する可能性があると書かれています。',
          '公式サイトは4種類のWhisperサイズを挙げています(Tiny 39 MBからMedium 769 MBまで)。',
          'ストアはTXT・SRT・VTT・CSV出力を、サイトはテキストとPDFを挙げています。',
          'メーカーは会社名・住所・国のいずれでも特定されていません。',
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
        label: 'Private Transcriber Offlineを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Private Transcriber Offlineとは',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offlineは、端末で選んでダウンロードしたWhisperモデルで音声・動画ファイルを文字起こしする無料のiPhone・iPad向けアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルを選び、録音を取り込むか録音して、タイムスタンプ付きのテキストを読めます。プライバシーポリシーによれば、音声はメーカーに送られません。',
          },
        ],
        items: [
          '保守状況:Appleの照会データでは、バージョン1.0.11は2026年12月2日に更新され、初公開は2026年1月27日です。更新停止の警告は該当しません。',
          '価格:無料で、アプリ内課金の記載はありません。利用規約では、今後の料金は購入前にアプリ内で表示されるとされています。日本のApp Storeの掲載でも「無料」と表示されます。',
          'モデル:公式サイトはWhisperのTiny・Base・Small・Mediumを挙げ、ポリシーによればモデルはHugging Faceなどの公開ホストから取得します。',
          'メーカー:ポリシーと規約にはメールアドレスしかなく、会社・住所・国が分からないため、ディレクトリに本社の国旗は表示しません。',
          '根拠:2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシー、利用規約です。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはこのアプリをインストール・実行・計測していません。以下の速度や精度に関する記述はメーカー自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Private Transcriber Offlineを入れる前に',
        content: '**App Storeの掲載と公式サイトは同じ製品を同じように説明していません。出力形式と対応端末は掲載情報を信頼し、他人を録音する前に規約を読んでください。**',
        items: [
          '公式サイトが前面に出さない点:iOSとAndroidのダウンロードボタンは、確認したページのソースにストアへのリンクがなく、本文はPDF出力を挙げています。一方、[App Storeの掲載](https://apps.apple.com/jp/app/private-transcriber-offline/id6758046252)はTXT・SRT・VTT・CSV出力を挙げています。',
          '既知の制約:掲載情報ではアプリ本体は41.5 MBです。Whisperモデル(サイトによれば39〜769 MB)は最初の文字起こしの前にダウンロードする必要があり、最小メモリは公開されていません。',
          '注意点:[利用規約](https://www.private-transcriber.com/terms-of-use.html)は、録音される人の同意と通話録音に関する法令の順守を利用者の責任とし、後日料金を導入する可能性も述べています。',
          '代替:iPhone・iPad・Mac向けの[Whisper Notes](/ja/power-local-llm/whisper-notes-review)、Macの[MacWhisper](/ja/power-local-llm/macwhisper-review)、Linuxの[Transcribe Offline](/ja/power-local-llm/transcribe-offline-review)。',
          'このページの付加価値:サイト、掲載情報、ポリシー、規約を一か所で比較しています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはこのアプリをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'Private Transcriber Offlineとは',
        content: [
          '**Private Transcriber Offlineは、説明によれば、Whisperモデルを選び、音声や動画ファイルを取り込んで検索できる文字起こしを得るオフライン文字起こしアプリです。** 掲載情報には、音声再生付きのタイムスタンプ、文字起こしごとのモデルと話す言語の選択、ファイル・写真・音声ファイルの直接URLからの取り込みも挙げられています。',
          'アプリはApp Storeと[private-transcriber.com](https://www.private-transcriber.com)で公開されています。後者は1ページのサイトで、料金、会社情報、ブログ、採用、お問い合わせ、セキュリティのフッターリンクは、確認したソースでは「#」を指すだけでした。利用規約によれば、React Native、Expo、whisper.rnなどのオープンソース部品を含みます。App Storeの販売元欄には個人名が表示されていますが、本レビューでは繰り返しません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**確認できた入手経路はApp Storeの掲載ページで、公式サイトには確認したソース上で機能するダウンロードリンクがありません。**',
        ],
        columns: [
          '選択肢',
          '入手方法',
        ],
        rows: [
          {
            '選択肢': 'iPhone・iPad',
            '入手方法': '[App Storeの掲載](https://apps.apple.com/jp/app/private-transcriber-offline/id6758046252)(iOS 15.1以降、iPod touchも記載)',
          },
          {
            '選択肢': 'Mac',
            '入手方法': '同じ掲載ページ:M1チップ以降のMacでmacOS 15.1以降',
          },
          {
            '選択肢': 'Apple Vision',
            '入手方法': '同じ掲載ページ:visionOS 1.0以降',
          },
          {
            '選択肢': '公式サイト',
            '入手方法': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            '選択肢': 'プライバシーポリシー',
            '入手方法': '[プライバシーポリシー](https://www.private-transcriber.com/privacy-policy.html)(2025年11月16日施行)',
          },
          {
            '選択肢': '利用規約',
            '入手方法': '[利用規約](https://www.private-transcriber.com/terms-of-use.html)(2026年1月15日施行)',
          },
        ],
        note: '確認したバージョン:1.0.11。掲載ページに関するAppleの照会データでは2026年12月2日に更新されており、確認時点で最新の更新です。リリースノートは「Bug fixes and performance improvements.」です。PromptQuorumはアプリをインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**掲載情報にはOSのバージョンはありますが、メモリ、チップ、モデル用ストレージの最小値はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '情報源の記載': '掲載情報ではiOS 15.1以降',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'macOS 15.1以降、M1チップ以降(掲載情報)',
          },
          {
            '項目': 'アプリのサイズ',
            '情報源の記載': '掲載情報では41.5 MB(モデルを除く)',
          },
          {
            '項目': 'モデルの容量',
            '情報源の記載': 'サイトによればTiny 39 MB、Base 74 MB、Small 244 MB、Medium 769 MB',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': 'プライバシーポリシーによれば、モデルのダウンロードとURL取り込みの際に必要',
          },
          {
            '項目': '価格',
            '情報源の記載': '米国App Storeで無料、アプリ内課金の記載なし',
          },
        ],
        note: '最小メモリは公開されていないため、お使いの端末での速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報、公式サイト、ポリシー、規約に基づく内容で、テストはしていません。**',
        ],
        items: [
          '**端末上のWhisper。** 文字起こしごとにモデルと話す言語を選びます。サイトは99以上の言語を挙げています。',
          '**取り込み。** ファイルと写真の音声・動画、または直接URLの音声ファイル。サイトはアプリ内での録音も挙げ、ポリシーにはマイクの権限が記載されています。',
          '**確認。** タイムスタンプと音声再生付きの文字起こしと、サイトによれば編集画面。',
          '**出力。** 掲載情報ではTXT・SRT・VTT・CSV、サイトではテキストとPDF。',
          '**保存。** プライバシーポリシーによれば、音声・文字起こし・モデルは端末内のアプリ領域に保存され、アンインストールで削除されます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、このアプリにはアカウント、広告、分析がなく、Whisperを端末上で実行し、録音も文字起こしもメーカーや第三者に送りません。** ネットワークの用途は二つで、要求したモデルをHugging Faceなどの公開ホストからHTTPSでダウンロードすることと、指定したURLから音声を取り込むことです。',
          'ポリシーは開発者によるデータ収集とトラッキングを「なし」としており、掲載情報のプライバシー概要と一致します。書き出しはシステムの共有シートを使うため、選んだアプリやサービスの方針が適用されます。規約は、録音した会話の参加者の同意を得ること、通話録音とデータ保護の法令を守ることを利用者に求めています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはメーカーの説明であり、監査結果ではありません。PromptQuorumはネットワーク通信もソースコードも検証していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhoneやiPadを使う人**で、無料のアプリでインタビュー、講義、ボイスメモをWhisperモデルでテキストにしたい人。',
          '**字幕が必要な人**で、掲載情報にSRTとVTTの出力があると書かれていることを確認した人。',
          '**端末内処理を重視する人**で、メーカーが特定されず情報が少ない点を許容できる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** サイトの「lightning fast」「incredibly accurate」という主張はここでは計測しておらず、ベンチマークも公開されていません。',
          '**オフライン動作。** ポリシーは文字起こしがローカルだとしていますが、ネットワークなしでは試していません。',
          '**出力形式と対応OS。** PDF出力とAndroidはサイトにのみ記載があり、PromptQuorumはAndroid版の掲載を見つけられませんでした。',
          '**メーカーとサポート。** 会社、住所、国が示されておらず、会社情報、ブログ、お問い合わせのリンクは確認したソースでは行き先がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '価格・ライセンス': '有料、App Storeでの買い切り',
            '主な違い': '話者ラベル付きのオフライン音声認識。本サイトに専用レビューあり',
          },
          {
            'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '対応OS': 'Mac、iPhone、iPad',
            '価格・ライセンス': 'フリーミアム、クローズドソース',
            '主な違い': 'Macを軸にしたWhisperとParakeetのローカル文字起こし',
          },
          {
            'アプリ': '[Transcribe Offline](/ja/power-local-llm/transcribe-offline-review)',
            '対応OS': 'Linux',
            '価格・ライセンス': '無料、MIT',
            '主な違い': '話者ラベルと字幕付きで、ファイルとライブ音声を文字起こしするデスクトップアプリ',
          },
        ],
        note: '競合の情報は変わりやすいため、価格と対応OSは各アプリの掲載で確認してください。いずれもPrivate Transcriber Offlineとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Private Transcriber Offlineは無料ですか?',
            a: '米国App Storeの掲載では無料で、アプリ内課金の記載はありません。日本のApp Storeでも「無料」と表示されます。利用規約によれば、将来有料機能を追加する場合は購入前にアプリ内で表示されます。',
          },
          {
            q: 'インターネットなしで動きますか?',
            a: 'プライバシーポリシーによれば文字起こしは端末内のモデルを使いますが、先にモデルのダウンロードが必要で、URL取り込みには接続が必要です。PromptQuorumはオフラインでは試していません。',
          },
          {
            q: 'どの出力形式に対応していますか?',
            a: 'App StoreはTXT・SRT・VTT・CSVを挙げています。サイトはテキストとPDFを挙げているため、特定の形式に頼る前にアプリで確認してください。',
          },
          {
            q: '誰が作っていますか?',
            a: 'プライバシーポリシーと規約にはメールアドレスinfo@private-transcriber.comしかなく、会社・住所・国は示されていません。規約の準拠法(イングランドおよびウェールズ)は本社所在地とは扱いません。',
          },
          {
            q: '最新バージョンは?',
            a: 'Appleの照会データでは、2026年12月2日更新のバージョン1.0.11です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Private Transcriber Offlineは、プライバシーポリシーによれば端末上のWhisperモデルで文字起こしし、字幕形式で書き出せる新しい無料アプリです。一方で、サイトは出力形式と対応OSで掲載情報と食い違い、メーカーは特定されず、モデルは先にダウンロードが必要で、速度・精度・プライバシーの主張はここでは検証していません。まず短くて機密性のない録音で試し、他人を録音する前には同意を得てください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App Storeの掲載](https://apps.apple.com/jp/app/private-transcriber-offline/id6758046252) — 説明、対応OS、必要環境。2026年12月26日に確認。',
          '[Appleの照会データ](https://itunes.apple.com/lookup?id=6758046252) — バージョン1.0.11、公開日、サイズ。',
          '[公式サイト](https://www.private-transcriber.com) — 機能の説明とモデルサイズ。',
          '[プライバシーポリシー](https://www.private-transcriber.com/privacy-policy.html) — 2025年11月16日施行。',
          '[利用規約](https://www.private-transcriber.com/terms-of-use.html) — 2026年1月15日施行。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhone・iPad・Mac向けのオフライン音声認識アプリ。',
          '[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Mac・iPhone・iPad向けのローカルWhisper文字起こし。',
          '[Transcribe Offlineレビュー](/ja/power-local-llm/transcribe-offline-review) — Linux向けの無料文字起こしアプリ。',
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
    title: 'Análise do Private Transcriber Offline: onde o site e a App Store divergem',
    seoTitle: 'Análise Private Transcriber: site e App Store divergem',
    intro: 'O Private Transcriber Offline é um app para iPhone e iPad que, segundo o desenvolvedor, converte áudio e vídeo em texto com um modelo Whisper no próprio aparelho. Esta análise reflete a página da App Store, o site, a política de privacidade e os termos, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O Private Transcriber Offline é um app gratuito de iPhone para transcrever com Whisper localmente. O site cita PDF e Android; a loja, TXT, SRT e VTT.',
    twitterDescription: 'O Private Transcriber Offline é um app gratuito de iPhone para transcrever com Whisper localmente. O site cita PDF e Android; a loja, TXT, SRT e VTT.',
    audience: 'Pessoas que querem saber se o Private Transcriber Offline transcreve no aparelho, quais dispositivos e exportações a App Store lista, o que o site diz de diferente e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Private Transcriber Offline',
    targetKeywords: [
      'análise private transcriber offline',
      'app private transcriber',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'transcrição offline iphone',
      'private transcriber exportar srt vtt',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Private Transcriber Offline (versão 1.0.11, atualizada em 2 de dezembro de 2026) é um app gratuito de transcrição com IA local para iPhone e iPad; a App Store lista exportação em TXT, SRT, VTT e CSV, enquanto o site cita exportação em PDF e um botão para Android.** Segundo a política de privacidade, o modelo Whisper roda no aparelho, e tudo o que é descrito aqui são afirmações do próprio desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'O Private Transcriber Offline transcreve no próprio aparelho?',
        answer: 'Segundo a política de privacidade, sim: a transcrição roda localmente com o modelo Whisper escolhido e nenhuma gravação ou transcrição é enviada ao desenvolvedor. Os modelos em si são baixados antes pela internet, e a PromptQuorum não testou o app sem rede.',
        bullets: [
          'Download gratuito na App Store dos EUA, sem compras dentro do app listadas; os termos dizem que taxas podem ser criadas depois.',
          'O site cita quatro tamanhos de Whisper, de 39 MB (Tiny) a 769 MB (Medium).',
          'A página da loja cita exportação em TXT, SRT, VTT e CSV; o site, texto e PDF.',
          'O desenvolvedor não é identificado por nome de empresa, endereço ou país.',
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
        label: 'Antes de instalar o Private Transcriber Offline',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Private Transcriber Offline?',
        anchor: 'what-is-private-transcriber',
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
            text: 'O Private Transcriber Offline é um app gratuito para iPhone e iPad que transcreve arquivos de áudio e vídeo com um modelo Whisper escolhido e baixado no aparelho.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe um modelo, importa uma gravação ou grava uma e lê o texto com marcações de tempo, sem que o áudio vá ao desenvolvedor, segundo a política de privacidade.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.11 foi atualizada em 2 de dezembro de 2026 segundo os dados de consulta da Apple, e o app foi lançado em 27 de janeiro de 2026; nenhum aviso de projeto abandonado se aplica.',
          'Preço: gratuito, sem compras dentro do app listadas; segundo os termos de uso, eventuais taxas futuras seriam mostradas no app antes da compra.',
          'Modelos: o site cita Whisper Tiny, Base, Small e Medium; segundo a política, os modelos vêm de um servidor público como o Hugging Face.',
          'Desenvolvedor: a política e os termos dão apenas um e-mail; sem empresa, endereço ou país, por isso o diretório não mostra bandeira de sede.',
          'Base: página da App Store, site, política de privacidade e termos lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu este app. As afirmações sobre velocidade e precisão abaixo são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Private Transcriber Offline',
        content: '**A página da App Store e o site não descrevem o mesmo produto: confie na página da loja para formatos de exportação e dispositivos, e leia os termos antes de gravar outras pessoas.**',
        items: [
          'O que o site não destaca: seus botões de download para iOS e Android não têm link para nenhuma loja no código-fonte lido, e o texto cita exportação em PDF, enquanto a [página da App Store](https://apps.apple.com/br/app/private-transcriber-offline/id6758046252) cita TXT, SRT, VTT e CSV.',
          'Limite conhecido: o app tem 41,5 MB segundo a página da loja, então os modelos Whisper (de 39 a 769 MB segundo o site) precisam ser baixados antes da primeira transcrição; não há memória mínima publicada.',
          'Cuidado: os [termos de uso](https://www.private-transcriber.com/terms-of-use.html) tornam você responsável pelo consentimento das pessoas gravadas e pelas leis de gravação de chamadas, e dizem que taxas podem ser criadas depois.',
          'Alternativas: [Whisper Notes](/pt/power-local-llm/whisper-notes-review) para iPhone, iPad e Mac, [MacWhisper](/pt/power-local-llm/macwhisper-review) no Mac ou [Transcribe Offline](/pt/power-local-llm/transcribe-offline-review) no Linux.',
          'O que esta página acrescenta: site, página da loja, política e termos comparados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'O que é o Private Transcriber Offline?',
        content: [
          '**O Private Transcriber Offline é, segundo a descrição, um app de transcrição offline: você escolhe um modelo Whisper, importa um arquivo de áudio ou vídeo e recebe uma transcrição pesquisável.** A página da loja acrescenta marcações de tempo com reprodução do áudio, escolha de modelo e idioma falado a cada transcrição e importação de Arquivos, Fotos ou de uma URL direta de áudio.',
          'O app é publicado na App Store e em [private-transcriber.com](https://www.private-transcriber.com), um site de uma única página cujos links do rodapé (preços, sobre, blog, carreiras, contato e segurança) apontam apenas para “#” no código-fonte lido. Segundo os termos de uso, ele inclui componentes de código aberto como React Native, Expo e whisper.rn. A linha de vendedor da App Store mostra um nome de pessoa que esta análise não repete.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O caminho verificado para obtê-lo é a página da App Store; o site não tem link de download funcional no código-fonte lido.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Página da App Store](https://apps.apple.com/br/app/private-transcriber-offline/id6758046252) (iOS 15.1 ou posterior, também listada para iPod touch)',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'A mesma página: macOS 15.1 ou posterior em um Mac com chip M1 ou posterior',
          },
          {
            'Opção': 'Apple Vision',
            'Como obter': 'A mesma página: visionOS 1.0 ou posterior',
          },
          {
            'Opção': 'Site',
            'Como obter': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[Política de privacidade](https://www.private-transcriber.com/privacy-policy.html), em vigor desde 16 de novembro de 2025',
          },
          {
            'Opção': 'Termos',
            'Como obter': '[Termos de uso](https://www.private-transcriber.com/terms-of-use.html), em vigor desde 15 de janeiro de 2026',
          },
        ],
        note: 'Versão analisada: 1.0.11, atualizada em 2 de dezembro de 2026 segundo os dados de consulta da Apple sobre a página, a atualização mais recente do desenvolvedor no momento da verificação. A nota de versão diz “Bug fixes and performance improvements.”. A PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A página da loja publica versões do sistema, mas nenhum mínimo de memória, chip ou armazenamento para os modelos.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que dizem as fontes': 'iOS 15.1 ou posterior segundo a página da loja',
          },
          {
            Item: 'Mac',
            'O que dizem as fontes': 'macOS 15.1 ou posterior, chip M1 ou posterior (página da loja)',
          },
          {
            Item: 'Tamanho do app',
            'O que dizem as fontes': '41,5 MB segundo a página da loja, sem modelos',
          },
          {
            Item: 'Espaço dos modelos',
            'O que dizem as fontes': 'Tiny 39 MB, Base 74 MB, Small 244 MB, Medium 769 MB segundo o site',
          },
          {
            Item: 'Internet',
            'O que dizem as fontes': 'Necessária uma vez para baixar um modelo e para importar por URL, segundo a política de privacidade',
          },
          {
            Item: 'Preço',
            'O que dizem as fontes': 'Gratuito na App Store dos EUA, sem compras dentro do app listadas',
          },
        ],
        note: 'Nenhuma memória mínima é publicada, então a velocidade no seu aparelho é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem da página da loja, do site, da política ou dos termos; nada foi testado.**',
        ],
        items: [
          '**Whisper no aparelho.** Você escolhe modelo e idioma falado a cada transcrição; o site cita 99 ou mais idiomas.',
          '**Importação.** Áudio e vídeo de Arquivos e Fotos, ou um arquivo de áudio de uma URL direta; o site também cita gravar no app, e a política lista uma permissão de microfone.',
          '**Revisão.** Transcrições com marcações de tempo e reprodução do áudio, e uma interface de edição segundo o site.',
          '**Exportação.** TXT, SRT, VTT e CSV segundo a página da loja; texto e PDF segundo o site.',
          '**Armazenamento.** Áudio, transcrições e modelos ficam no armazenamento do app no aparelho, segundo a política de privacidade; desinstalar os remove.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o app não tem conta, anúncios nem análise, executa o Whisper no aparelho e não envia gravações nem transcrições ao desenvolvedor ou a terceiros.** Ela cita dois usos de rede: baixar por HTTPS um modelo que você solicita de um servidor público como o Hugging Face e importar áudio de uma URL que você informa.',
          'A política declara nenhuma coleta de dados nem rastreamento pelo desenvolvedor, em linha com o resumo de privacidade da página da loja. A exportação usa o menu de compartilhamento do sistema, e depois vale a política do app ou serviço escolhido. Os termos estabelecem que você deve obter o consentimento dos participantes de conversas gravadas e cumprir as leis de gravação e proteção de dados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem tem iPhone ou iPad** e quer um app gratuito para transformar entrevistas, aulas ou notas de voz em texto com modelos Whisper.',
          '**Pessoas que precisam de legendas** e leem na página da loja que a exportação em SRT e VTT é oferecida.',
          '**Usuários que valorizam o processamento no aparelho** e aceitam que o desenvolvedor não é identificado e publicou pouco.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** As afirmações do site “lightning fast” e “incredibly accurate” não foram medidas aqui; não há benchmark publicado.',
          '**Uso offline.** A política diz que a transcrição é local, mas não testamos o app sem rede.',
          '**Exportação e plataformas.** Exportação em PDF e Android aparecem apenas no site; a PromptQuorum não encontrou página para Android.',
          '**Desenvolvedor e suporte.** Nenhuma empresa, endereço ou país é informado, e os links de sobre, blog e contato não têm destino no código-fonte lido.',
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
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago, compra única na App Store',
            'Principal diferença': 'Fala em texto offline com rótulos de falantes e análise própria aqui',
          },
          {
            App: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Preço / licença': 'Freemium, código fechado',
            'Principal diferença': 'Transcrição local com Whisper e Parakeet, com foco no Mac',
          },
          {
            App: '[Transcribe Offline](/pt/power-local-llm/transcribe-offline-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Gratuito, MIT',
            'Principal diferença': 'Transcrição de arquivos e fala ao vivo no desktop, com rótulos de falantes e legendas',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço e plataformas atuais na página de cada app. Nenhum foi testado frente ao Private Transcriber Offline.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Private Transcriber Offline é gratuito?',
            a: 'A página da App Store dos EUA o mostra como gratuito, sem compras dentro do app listadas. Segundo os termos de uso, se funções pagas forem adicionadas depois, serão mostradas no app antes da compra.',
          },
          {
            q: 'Funciona sem internet?',
            a: 'Segundo a política de privacidade, a transcrição usa um modelo guardado no aparelho, mas um modelo precisa ser baixado antes e a importação por URL exige conexão. A PromptQuorum não o testou offline.',
          },
          {
            q: 'Quais formatos de exportação oferece?',
            a: 'A página da App Store cita TXT, SRT, VTT e CSV. O site cita texto e PDF, então confira no app antes de depender de um formato.',
          },
          {
            q: 'Quem o desenvolve?',
            a: 'A política de privacidade e os termos dão apenas o e-mail info@private-transcriber.com; nenhuma empresa, endereço ou país é citado, e a cláusula de lei aplicável dos termos (Inglaterra e País de Gales) não é tratada como sede.',
          },
          {
            q: 'Qual é a versão mais recente?',
            a: 'A versão 1.0.11, atualizada em 2 de dezembro de 2026 segundo os dados de consulta da Apple. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Private Transcriber Offline é um app jovem e gratuito que, segundo a política de privacidade, transcreve com modelos Whisper no aparelho e exporta formatos de legenda. Em contrapartida, o site discorda da página da loja sobre exportações e plataformas, o desenvolvedor não é identificado, os modelos precisam ser baixados antes e nenhuma afirmação de velocidade, precisão ou privacidade foi testada aqui. Experimente primeiro com uma gravação curta e não sensível, e obtenha consentimento antes de gravar alguém.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página da App Store](https://apps.apple.com/br/app/private-transcriber-offline/id6758046252) — descrição, plataformas e requisitos, verificados em 26 de dezembro de 2026.',
          '[Dados de consulta da Apple](https://itunes.apple.com/lookup?id=6758046252) — versão 1.0.11, datas de lançamento e tamanho.',
          '[Site](https://www.private-transcriber.com) — textos de recursos e tamanhos de modelo.',
          '[Política de privacidade](https://www.private-transcriber.com/privacy-policy.html) — em vigor desde 16 de novembro de 2025.',
          '[Termos de uso](https://www.private-transcriber.com/terms-of-use.html) — em vigor desde 15 de janeiro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — um app de fala em texto offline para iPhone, iPad e Mac.',
          '[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição local com Whisper para Mac, iPhone e iPad.',
          '[Análise do Transcribe Offline](/pt/power-local-llm/transcribe-offline-review) — um app gratuito de transcrição para Linux.',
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
    title: 'مراجعة Private Transcriber Offline: أين يختلف الموقع عن App Store',
    seoTitle: 'مراجعة Private Transcriber: اختلاف الموقع عن المتجر',
    intro: 'Private Transcriber Offline تطبيق لهاتف iPhone وجهاز iPad يحوّل الصوت والفيديو إلى نص بنموذج Whisper على الجهاز نفسه، بحسب مطوّره. تعكس هذه المراجعة صفحة App Store والموقع وسياسة الخصوصية وشروط الاستخدام التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Private Transcriber Offline تطبيق iPhone مجاني للنسخ المحلي بنموذج Whisper. يذكر الموقع تصدير PDF وAndroid، وتذكر صفحة المتجر TXT وSRT وVTT.',
    twitterDescription: 'Private Transcriber Offline تطبيق iPhone مجاني للنسخ المحلي بنموذج Whisper. يذكر الموقع تصدير PDF وAndroid، وتذكر صفحة المتجر TXT وSRT وVTT.',
    audience: 'من يريد معرفة هل يفرّغ Private Transcriber Offline الصوت على الجهاز، وما الأجهزة وصيغ التصدير التي يذكرها App Store، وبماذا يختلف الموقع، وما الادعاءات التي تتركها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Private Transcriber Offline',
    targetKeywords: [
      'مراجعة private transcriber offline',
      'تطبيق private transcriber',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'تفريغ صوتي دون اتصال iphone',
      'private transcriber تصدير srt vtt',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline (الإصدار 1.0.11، حُدّث في 2 ديسمبر 2026) تطبيق مجاني للتفريغ النصي بالذكاء الاصطناعي المحلي على iPhone وiPad؛ يذكر App Store التصدير بصيغ TXT وSRT وVTT وCSV، بينما يذكر موقعه التصدير بصيغة PDF وزر Android.** وبحسب سياسة الخصوصية يعمل نموذج Whisper على الجهاز، وكل ما يُوصف هنا هو أقوال المطوّر نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل يفرّغ Private Transcriber Offline الصوت على الجهاز؟',
        answer: 'بحسب سياسة الخصوصية، نعم: يعمل التفريغ محليًا بنموذج Whisper الذي تختاره، ولا تُرفع التسجيلات أو النصوص إلى المطوّر. أما النماذج نفسها فتُنزَّل أولًا عبر الإنترنت، ولم تختبر PromptQuorum التطبيق دون شبكة.',
        bullets: [
          'تنزيل مجاني في App Store الأمريكي دون مشتريات داخل التطبيق مذكورة؛ وتقول الشروط إنه قد تُضاف رسوم لاحقًا.',
          'يذكر الموقع أربعة أحجام من Whisper، من 39 ميغابايت (Tiny) إلى 769 ميغابايت (Medium).',
          'تذكر صفحة المتجر التصدير بصيغ TXT وSRT وVTT وCSV، ويذكر الموقع النص وPDF.',
          'لا يُعرَّف المطوّر باسم شركة أو عنوان أو بلد.',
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
        label: 'قبل تثبيت Private Transcriber Offline',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Private Transcriber Offline؟',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offline تطبيق مجاني لـ iPhone وiPad يفرّغ ملفات الصوت والفيديو بنموذج Whisper يُختار ويُنزَّل على الجهاز.',
          },
          {
            type: 'plain-terms',
            text: 'تختار نموذجًا، وتستورد تسجيلًا أو تسجّل واحدًا، فتقرأ النص مع الطوابع الزمنية دون إرسال الصوت إلى المطوّر، بحسب سياسة الخصوصية.',
          },
        ],
        items: [
          'الصيانة: حُدّث الإصدار 1.0.11 في 2 ديسمبر 2026 بحسب بيانات استعلام Apple، وصدر التطبيق أول مرة في 27 يناير 2026؛ ولا ينطبق تحذير المشروع المهجور.',
          'السعر: مجاني دون مشتريات داخل التطبيق مذكورة؛ وبحسب شروط الاستخدام ستُعرض أي رسوم لاحقة داخل التطبيق قبل الشراء.',
          'النماذج: يذكر الموقع Whisper بأحجام Tiny وBase وSmall وMedium؛ وبحسب السياسة تأتي النماذج من مضيف عام مثل Hugging Face.',
          'المطوّر: لا تذكر السياسة والشروط سوى بريد إلكتروني؛ دون شركة أو عنوان أو بلد، لذلك لا يعرض الدليل علم مقر.',
          'الأساس: صفحة App Store والموقع وسياسة الخصوصية والشروط، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum هذا التطبيق ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والدقة هو من أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Private Transcriber Offline',
        content: '**صفحة App Store والموقع لا يصفان المنتج نفسه: اعتمد على صفحة المتجر لصيغ التصدير والأجهزة، واقرأ الشروط قبل تسجيل أشخاص آخرين.**',
        items: [
          'ما لا يبرزه الموقع: زرّا التنزيل لـ iOS وAndroid لا يحملان رابط متجر في مصدر الصفحة المقروء، ويذكر النص التصدير بصيغة PDF، بينما تذكر [صفحة App Store](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) التصدير بصيغ TXT وSRT وVTT وCSV.',
          'حد معروف: حجم التطبيق نفسه 41.5 ميغابايت بحسب صفحة المتجر، لذا يجب تنزيل نماذج Whisper (من 39 إلى 769 ميغابايت بحسب الموقع) قبل أول تفريغ؛ ولم يُنشر حد أدنى للذاكرة.',
          'احذر: تجعلك [شروط الاستخدام](https://www.private-transcriber.com/terms-of-use.html) مسؤولًا عن موافقة من تسجّلهم وعن قوانين تسجيل المكالمات، وتذكر أن رسومًا قد تُضاف لاحقًا.',
          'البدائل: [Whisper Notes](/ar/power-local-llm/whisper-notes-review) لـ iPhone وiPad وMac، و[MacWhisper](/ar/power-local-llm/macwhisper-review) على Mac، و[Transcribe Offline](/ar/power-local-llm/transcribe-offline-review) على Linux.',
          'ما تضيفه هذه الصفحة: مقارنة الموقع وصفحة المتجر والسياسة والشروط في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'ما هو Private Transcriber Offline؟',
        content: [
          '**Private Transcriber Offline تطبيق تفريغ نصي دون اتصال بحسب وصفه: تختار نموذج Whisper وتستورد ملف صوت أو فيديو فتحصل على نص قابل للبحث.** وتضيف صفحة المتجر طوابع زمنية مع تشغيل الصوت، واختيار النموذج ولغة الكلام لكل تفريغ، والاستيراد من «الملفات» أو «الصور» أو من رابط مباشر لملف صوتي.',
          'يُنشر التطبيق على App Store وعلى [private-transcriber.com](https://www.private-transcriber.com)، وهو موقع من صفحة واحدة تشير روابط تذييله (الأسعار، حول، المدونة، الوظائف، التواصل، الأمان) إلى «#» فقط في المصدر المقروء. وبحسب شروط الاستخدام يتضمن مكوّنات مفتوحة المصدر مثل React Native وExpo وwhisper.rn. يعرض سطر البائع في App Store اسم شخص لا تكرره هذه المراجعة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**الطريق الموثَّق للحصول عليه هو صفحة App Store؛ فلا يحتوي الموقع على رابط تنزيل فعّال في المصدر المقروء.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[صفحة App Store](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) (iOS 15.1 أو أحدث، ومذكور أيضًا iPod touch)',
          },
          {
            'الخيار': 'Mac',
            'كيف تحصل عليه': 'الصفحة نفسها: macOS 15.1 أو أحدث على جهاز Mac بشريحة M1 أو أحدث',
          },
          {
            'الخيار': 'Apple Vision',
            'كيف تحصل عليه': 'الصفحة نفسها: visionOS 1.0 أو أحدث',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[سياسة الخصوصية](https://www.private-transcriber.com/privacy-policy.html)، سارية منذ 16 نوفمبر 2025',
          },
          {
            'الخيار': 'الشروط',
            'كيف تحصل عليه': '[شروط الاستخدام](https://www.private-transcriber.com/terms-of-use.html)، سارية منذ 15 يناير 2026',
          },
        ],
        note: 'الإصدار المراجَع: 1.0.11، حُدّث في 2 ديسمبر 2026 بحسب بيانات استعلام Apple عن الصفحة، وهو آخر تحديث للمطوّر وقت التحقق. ملاحظة الإصدار: «Bug fixes and performance improvements.». لم تثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تنشر صفحة المتجر إصدارات نظام التشغيل لكن دون حد أدنى للذاكرة أو الشريحة أو مساحة تخزين النماذج.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS 15.1 أو أحدث بحسب صفحة المتجر',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 15.1 أو أحدث، شريحة M1 أو أحدث (صفحة المتجر)',
          },
          {
            'البند': 'حجم التطبيق',
            'ما تقوله المصادر': '41.5 ميغابايت بحسب صفحة المتجر، دون النماذج',
          },
          {
            'البند': 'مساحة النماذج',
            'ما تقوله المصادر': 'Tiny 39 ميغابايت وBase 74 وSmall 244 وMedium 769 بحسب الموقع',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'مطلوب لتنزيل النموذج وللاستيراد عبر الرابط، بحسب سياسة الخصوصية',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني في App Store الأمريكي، دون مشتريات داخل التطبيق مذكورة',
          },
        ],
        note: 'لم يُنشر حد أدنى للذاكرة، لذا فسرعة التطبيق على جهازك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحة المتجر أو الموقع أو السياسة أو الشروط؛ ولم يُختبر شيء منه.**',
        ],
        items: [
          '**Whisper على الجهاز.** تختار النموذج ولغة الكلام لكل تفريغ؛ ويذكر الموقع 99 لغة أو أكثر.',
          '**الاستيراد.** صوت وفيديو من «الملفات» و«الصور»، أو ملف صوتي من رابط مباشر؛ ويذكر الموقع أيضًا التسجيل داخل التطبيق، وتذكر السياسة إذن الميكروفون.',
          '**المراجعة.** نصوص مع طوابع زمنية وتشغيل للصوت، وواجهة تحرير بحسب الموقع.',
          '**التصدير.** TXT وSRT وVTT وCSV بحسب صفحة المتجر؛ والنص وPDF بحسب الموقع.',
          '**التخزين.** يبقى الصوت والنصوص والنماذج في مساحة التطبيق على الجهاز بحسب سياسة الخصوصية، وتُحذف بإزالة التطبيق.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية لا يملك التطبيق حسابات ولا إعلانات ولا تحليلات، ويشغّل Whisper على الجهاز، ولا يرسل تسجيلات أو نصوصًا إلى المطوّر أو أي طرف ثالث.** وتذكر استخدامين للشبكة: تنزيل نموذج تطلبه من مضيف عام مثل Hugging Face عبر HTTPS، واستيراد صوت من رابط تقدّمه أنت.',
          'تصرّح السياسة بعدم جمع المطوّر للبيانات أو تتبّعه، بما يتفق مع ملخص الخصوصية في صفحة المتجر. ويستخدم التصدير قائمة المشاركة في النظام، وعندها تسري سياسة التطبيق أو الخدمة التي تختارها. وتنص الشروط على أن عليك الحصول على موافقة المشاركين في المحادثات المسجَّلة والالتزام بقوانين تسجيل المكالمات وحماية البيانات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة المصدرية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو iPhone وiPad** الذين يريدون تطبيقًا مجانيًا لتحويل المقابلات أو المحاضرات أو المذكرات الصوتية إلى نص بنماذج Whisper.',
          '**من يحتاجون إلى ترجمات مصاحبة** ويقرؤون في صفحة المتجر أن تصدير SRT وVTT متاح.',
          '**من يقدّرون المعالجة على الجهاز** ويقبلون أن المطوّر غير معرَّف وأنه نشر القليل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لم نقِس ادعاءي الموقع «lightning fast» و«incredibly accurate»، ولا يوجد اختبار أداء منشور.',
          '**الاستخدام دون اتصال.** تقول السياسة إن التفريغ محلي، لكننا لم نختبر التطبيق دون شبكة.',
          '**التصدير والمنصات.** التصدير بصيغة PDF وAndroid مذكوران في الموقع فقط؛ ولم تجد PromptQuorum صفحة لنسخة Android.',
          '**المطوّر والدعم.** لا يُذكر اسم شركة ولا عنوان ولا بلد، وروابط «حول» والمدونة والتواصل لا وجهة لها في المصدر المقروء.',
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
            'التطبيق': '[Whisper Notes](/ar/power-local-llm/whisper-notes-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع، شراء لمرة واحدة من App Store',
            'الفرق الرئيسي': 'تحويل كلام إلى نص دون اتصال مع تمييز المتحدثين ومراجعة مخصصة هنا',
          },
          {
            'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'المنصات': 'Mac وiPhone وiPad',
            'السعر / الترخيص': 'مجاني جزئيًا، مغلق المصدر',
            'الفرق الرئيسي': 'تفريغ محلي بـ Whisper وParakeet يتركز على Mac',
          },
          {
            'التطبيق': '[Transcribe Offline](/ar/power-local-llm/transcribe-offline-review)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني، MIT',
            'الفرق الرئيسي': 'تفريغ مكتبي للملفات والكلام المباشر مع تمييز المتحدثين وترجمات مصاحبة',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Private Transcriber Offline.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Private Transcriber Offline مجاني؟',
            a: 'تعرضه صفحة App Store الأمريكي مجانًا دون مشتريات داخل التطبيق مذكورة. وبحسب شروط الاستخدام ستُعرض أي ميزات مدفوعة تُضاف لاحقًا داخل التطبيق قبل الشراء.',
          },
          {
            q: 'هل يعمل دون إنترنت؟',
            a: 'بحسب سياسة الخصوصية يستخدم التفريغ نموذجًا مخزنًا على الجهاز، لكن لا بد من تنزيل النموذج أولًا، ويحتاج الاستيراد عبر الرابط إلى اتصال. لم تختبره PromptQuorum دون اتصال.',
          },
          {
            q: 'ما صيغ التصدير التي يقدمها؟',
            a: 'تذكر صفحة App Store الصيغ TXT وSRT وVTT وCSV. ويذكر الموقع النص وPDF، لذا تحقق داخل التطبيق قبل الاعتماد على صيغة معينة.',
          },
          {
            q: 'من يصنعه؟',
            a: 'لا تذكر سياسة الخصوصية والشروط سوى البريد info@private-transcriber.com؛ فلا شركة ولا عنوان ولا بلد، ولا يُعدّ بند القانون الواجب التطبيق في الشروط (إنجلترا وويلز) مقرًّا للشركة.',
          },
          {
            q: 'ما أحدث إصدار؟',
            a: 'الإصدار 1.0.11، حُدّث في 2 ديسمبر 2026 بحسب بيانات استعلام Apple. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Private Transcriber Offline تطبيق مجاني حديث يفرّغ الصوت، بحسب سياسة الخصوصية، بنماذج Whisper على الجهاز ويصدّر صيغ الترجمة المصاحبة. في المقابل يختلف موقعه عن صفحة المتجر في التصدير والمنصات، والمطوّر غير معرَّف، ويجب تنزيل النماذج أولًا، ولم يُختبر هنا أي ادعاء عن السرعة أو الدقة أو الخصوصية. جرّبه أولًا بتسجيل قصير غير حساس، واحصل على موافقة الآخرين قبل تسجيلهم.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة App Store](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) — الوصف والمنصات والمتطلبات، جرى التحقق منها في 26 ديسمبر 2026.',
          '[بيانات استعلام Apple](https://itunes.apple.com/lookup?id=6758046252) — الإصدار 1.0.11 وتواريخ الإصدار والحجم.',
          '[الموقع](https://www.private-transcriber.com) — نصوص الميزات وأحجام النماذج.',
          '[سياسة الخصوصية](https://www.private-transcriber.com/privacy-policy.html) — سارية منذ 16 نوفمبر 2025.',
          '[شروط الاستخدام](https://www.private-transcriber.com/terms-of-use.html) — سارية منذ 15 يناير 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تطبيق تحويل كلام إلى نص دون اتصال لأجهزة iPhone وiPad وMac.',
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ محلي بـ Whisper لأجهزة Mac وiPhone وiPad.',
          '[مراجعة Transcribe Offline](/ar/power-local-llm/transcribe-offline-review) — تطبيق تفريغ مجاني لنظام Linux.',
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
    title: 'Private Transcriber Offline 评测:官网与 App Store 的差异',
    seoTitle: 'Private Transcriber 评测:官网与商店有出入',
    intro: 'Private Transcriber Offline 是一款 iPhone 和 iPad 应用,据开发者称,它用设备上的 Whisper 模型把音频和视频转成文字。本评测依据 2026 年 12 月 26 日读取的 App Store 页面、官网、隐私政策和使用条款;PromptQuorum 没有安装或运行过它。',
    metaDescription: 'Private Transcriber Offline 是免费的 iPhone 本地 Whisper 转写应用。官网提到 PDF 导出和 Android,商店页列出 TXT、SRT、VTT 和 CSV。',
    twitterDescription: 'Private Transcriber Offline 是免费的 iPhone 本地 Whisper 转写应用。官网提到 PDF 导出和 Android,商店页列出 TXT、SRT、VTT 和 CSV。',
    audience: '想知道 Private Transcriber Offline 是否在设备上转写、App Store 列出哪些设备和导出格式、官网说法有何不同,以及哪些说法来源无法证实的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Private Transcriber Offline 评测',
    targetKeywords: [
      'private transcriber offline 评测',
      'private transcriber 应用',
      'private-transcriber.com',
      'private transcriber whisper ios',
      'iphone 离线转写',
      'private transcriber 导出 srt vtt',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline(版本 1.0.11,2026 年 12 月 2 日更新)是一款面向 iPhone 和 iPad 的免费本地 AI 转写应用;App Store 列出 TXT、SRT、VTT 和 CSV 导出,而它的官网提到的是 PDF 导出和一个 Android 按钮。** 据其隐私政策,Whisper 模型在设备上运行,这里描述的所有行为都是开发者自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'Private Transcriber Offline 会在设备上转写吗?',
        answer: '据其隐私政策,会:转写使用你所选的 Whisper 模型在本地运行,录音和转写稿不会上传给开发者。模型本身需要先通过互联网下载,PromptQuorum 没有测试过断网使用。',
        bullets: [
          '在美国 App Store 免费下载,未列出应用内购买;使用条款称以后可能引入收费。',
          '官网列出四种 Whisper 大小,从 39 MB(Tiny)到 769 MB(Medium)。',
          '商店页列出 TXT、SRT、VTT 和 CSV 导出;官网列出文本和 PDF。',
          '开发者没有以公司名称、地址或国家被标明。',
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
        label: '安装 Private Transcriber Offline 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Private Transcriber Offline 是什么?',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offline 是一款免费的 iPhone 和 iPad 应用,用在设备上选择并下载的 Whisper 模型转写音频和视频文件。',
          },
          {
            type: 'plain-terms',
            text: '你选择模型,导入或录制一段音频,即可阅读带时间戳的文字;据隐私政策,音频不会发给开发者。',
          },
        ],
        items: [
          '维护情况:据 Apple 的查询数据,版本 1.0.11 于 2026 年 12 月 2 日更新,首次发布于 2026 年 1 月 27 日;不适用停止维护警告。',
          '价格:免费,未列出应用内购买;使用条款称今后若收费,会在购买前于应用内显示。',
          '模型:官网列出 Whisper 的 Tiny、Base、Small 和 Medium;据隐私政策,模型来自 Hugging Face 等公共托管平台。',
          '开发者:隐私政策和使用条款只给出一个电子邮箱,没有公司、地址或国家,因此目录不显示总部国旗。',
          '依据:2026 年 12 月 26 日读取的 App Store 页面、官网、隐私政策和使用条款,未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评过这款应用。下文关于速度和准确度的说法均为开发者自己的说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Private Transcriber Offline 之前',
        content: '**App Store 页面和官网描述的并非同一个产品:导出格式和设备请以商店页面为准,录制他人之前请先阅读使用条款。**',
        items: [
          '官网没有突出的一点:所读页面源码中,iOS 和 Android 下载按钮都没有商店链接,正文提到 PDF 导出,而 [App Store 页面](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252)列出的是 TXT、SRT、VTT 和 CSV 导出。',
          '已知限制:据商店页面,应用本身为 41.5 MB,因此 Whisper 模型(据官网为 39 到 769 MB)需要在首次转写前下载;未公布最低内存要求。',
          '需要留意:[使用条款](https://www.private-transcriber.com/terms-of-use.html)要求你自行负责取得被录音者的同意并遵守通话录音法规,并称以后可能引入收费。',
          '替代方案:适用于 iPhone、iPad 和 Mac 的 [Whisper Notes](/zh/power-local-llm/whisper-notes-review),Mac 上的 [MacWhisper](/zh/power-local-llm/macwhisper-review),Linux 上的 [Transcribe Offline](/zh/power-local-llm/transcribe-offline-review)。',
          '本页的价值:把官网、商店页面、隐私政策和使用条款放在一处对照。',
        ],
        note: '读取于 2026 年 12 月 26 日;PromptQuorum 没有安装或测试这款应用。',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'Private Transcriber Offline 是什么?',
        content: [
          '**据其描述,Private Transcriber Offline 是一款离线转写应用:你选择一个 Whisper 模型,导入音频或视频文件,得到可搜索的转写稿。** 商店页面还列出带音频回放的时间戳、每次转写可选择模型和口语语言,以及从“文件”、“照片”或音频直链导入。',
          '该应用发布在 App Store 和 [private-transcriber.com](https://www.private-transcriber.com) 上,后者是单页网站,其页脚的定价、关于、博客、招聘、联系和安全链接在所读源码中都只指向“#”。据使用条款,应用包含 React Native、Expo 和 whisper.rn 等开源组件。App Store 的卖家栏显示的是个人姓名,本评测不予重复。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**已核实的获取途径是 App Store 页面;官网在所读源码中没有可用的下载链接。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 页面](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252)(iOS 15.1 或更高,同时列出 iPod touch)',
          },
          {
            '选项': 'Mac',
            '获取方式': '同一页面:搭载 M1 或更新芯片的 Mac,macOS 15.1 或更高',
          },
          {
            '选项': 'Apple Vision',
            '获取方式': '同一页面:visionOS 1.0 或更高',
          },
          {
            '选项': '官网',
            '获取方式': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[隐私政策](https://www.private-transcriber.com/privacy-policy.html),2025 年 11 月 16 日生效',
          },
          {
            '选项': '使用条款',
            '获取方式': '[使用条款](https://www.private-transcriber.com/terms-of-use.html),2026 年 1 月 15 日生效',
          },
        ],
        note: '评测版本:1.0.11,据 Apple 对该页面的查询数据,于 2026 年 12 月 2 日更新,这是核查时开发者的最新更新。更新说明为“Bug fixes and performance improvements.”。PromptQuorum 没有安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**商店页面列出了系统版本,但没有给出内存、芯片或模型存储的最低要求。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源所述': '据商店页面,iOS 15.1 或更高',
          },
          {
            '项目': 'Mac',
            '来源所述': 'macOS 15.1 或更高,M1 或更新芯片(商店页面)',
          },
          {
            '项目': '应用大小',
            '来源所述': '据商店页面为 41.5 MB,不含模型',
          },
          {
            '项目': '模型存储',
            '来源所述': '据官网:Tiny 39 MB、Base 74 MB、Small 244 MB、Medium 769 MB',
          },
          {
            '项目': '互联网',
            '来源所述': '据隐私政策,下载模型和通过 URL 导入时需要',
          },
          {
            '项目': '价格',
            '来源所述': '美国 App Store 免费,未列出应用内购买',
          },
        ],
        note: '未公布最低内存,因此在你的设备上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自商店页面、官网、隐私政策或使用条款;均未经测试。**',
        ],
        items: [
          '**设备上的 Whisper。** 每次转写可选择模型和口语语言;官网提到 99 种或更多语言。',
          '**导入。** 从“文件”和“照片”导入音频和视频,或从直链导入音频文件;官网还提到应用内录音,隐私政策列出了麦克风权限。',
          '**查看。** 带时间戳和音频回放的转写稿,以及据官网所述的编辑界面。',
          '**导出。** 据商店页面为 TXT、SRT、VTT 和 CSV;据官网为文本和 PDF。',
          '**存储。** 据隐私政策,音频、转写稿和模型保存在设备上的应用存储中,卸载应用即删除。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策,该应用没有账户、广告和分析,在设备上运行 Whisper,不会把录音或转写稿发给开发者或任何第三方。** 它提到两种网络用途:通过 HTTPS 从 Hugging Face 等公共托管平台下载你请求的模型,以及从你提供的 URL 导入音频。',
          '隐私政策称开发者不收集数据也不进行跟踪,与商店页面的隐私摘要一致。导出使用系统共享面板,之后适用你所选应用或服务的政策。使用条款规定,你必须取得被录音对话参与者的同意,并遵守通话录音和数据保护方面的法律。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法,不是审计结果。PromptQuorum 没有检查网络流量或源代码。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**iPhone 和 iPad 用户**,想用免费应用借助 Whisper 模型把采访、讲座或语音备忘录转成文字。',
          '**需要字幕的人**,并在商店页面上看到提供 SRT 和 VTT 导出。',
          '**看重设备端处理的用户**,并能接受开发者身份不明、公开信息很少。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度和速度。** 官网的“lightning fast”和“incredibly accurate”说法在此未经测量,也没有公布基准测试。',
          '**离线使用。** 隐私政策称转写在本地进行,但我们没有在断网状态下测试。',
          '**导出和平台。** PDF 导出和 Android 只出现在官网上;PromptQuorum 没有找到 Android 版页面。',
          '**开发者与支持。** 没有给出公司、地址或国家,关于、博客和联系链接在所读源码中没有目标地址。',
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
            '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格 / 许可': '付费,App Store 一次性购买',
            '主要区别': '带说话人标签的离线语音转文字,本站有专门评测',
          },
          {
            '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '平台': 'Mac、iPhone、iPad',
            '价格 / 许可': '免费增值,闭源',
            '主要区别': '以 Mac 为主的本地 Whisper 和 Parakeet 转写',
          },
          {
            '应用': '[Transcribe Offline](/zh/power-local-llm/transcribe-offline-review)',
            '平台': 'Linux',
            '价格 / 许可': '免费,MIT',
            '主要区别': '带说话人标签和字幕的桌面文件及实时语音转写',
          },
        ],
        note: '竞品信息经常变化;请在各应用页面上确认当前价格和平台。以上应用均未与 Private Transcriber Offline 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Private Transcriber Offline 免费吗?',
            a: '美国 App Store 页面显示为免费,未列出应用内购买。据使用条款,今后若增加付费功能,会在购买前于应用内显示。',
          },
          {
            q: '没有网络能用吗?',
            a: '据隐私政策,转写使用保存在设备上的模型,但需要先下载模型,通过 URL 导入也需要联网。PromptQuorum 没有离线测试过。',
          },
          {
            q: '支持哪些导出格式?',
            a: 'App Store 页面列出 TXT、SRT、VTT 和 CSV。官网列出的是文本和 PDF,所以在依赖某种格式前请先在应用中确认。',
          },
          {
            q: '谁开发的?',
            a: '隐私政策和使用条款只给出邮箱 info@private-transcriber.com,没有公司、地址或国家;使用条款中的适用法律条款(英格兰和威尔士)不被视为总部所在地。',
          },
          {
            q: '最新版本是哪个?',
            a: '据 Apple 的查询数据,为 2026 年 12 月 2 日更新的 1.0.11 版。核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Private Transcriber Offline 是一款新的免费应用,据其隐私政策,它用设备上的 Whisper 模型转写并可导出字幕格式。但官网在导出和平台上与商店页面不一致,开发者身份不明,模型需要先下载,速度、准确度和隐私方面的说法在此都未经测试。请先用一段简短且不敏感的录音试用,并在录制任何人之前取得其同意。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 页面](https://apps.apple.com/us/app/private-transcriber-offline/id6758046252) — 描述、平台和要求,核查于 2026 年 12 月 26 日。',
          '[Apple 查询数据](https://itunes.apple.com/lookup?id=6758046252) — 版本 1.0.11、发布日期和大小。',
          '[官网](https://www.private-transcriber.com) — 功能文案和模型大小。',
          '[隐私政策](https://www.private-transcriber.com/privacy-policy.html) — 2025 年 11 月 16 日生效。',
          '[使用条款](https://www.private-transcriber.com/terms-of-use.html) — 2026 年 1 月 15 日生效。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Whisper Notes 评测](/zh/power-local-llm/whisper-notes-review) — 适用于 iPhone、iPad 和 Mac 的离线语音转文字应用。',
          '[MacWhisper 评测](/zh/power-local-llm/macwhisper-review) — 适用于 Mac、iPhone 和 iPad 的本地 Whisper 转写。',
          '[Transcribe Offline 评测](/zh/power-local-llm/transcribe-offline-review) — 面向 Linux 的免费转写应用。',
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
    title: 'Private Transcriber Offline 리뷰: 공식 사이트와 앱스토어의 차이',
    seoTitle: 'Private Transcriber 리뷰: 사이트와 스토어 차이',
    intro: 'Private Transcriber Offline은 제작사에 따르면 기기 안의 Whisper 모델로 오디오와 영상을 텍스트로 바꾸는 iPhone·iPad 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 앱스토어 소개, 공식 사이트, 개인정보 처리방침, 이용약관을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Private Transcriber Offline은 Whisper로 기기에서 받아 적는 무료 iPhone 앱. 사이트는 PDF와 Android를, 스토어는 TXT·SRT·VTT를 안내합니다.',
    twitterDescription: 'Private Transcriber Offline은 Whisper로 기기에서 받아 적는 무료 iPhone 앱. 사이트는 PDF와 Android를, 스토어는 TXT·SRT·VTT를 안내합니다.',
    audience: 'Private Transcriber Offline이 기기 안에서 받아 적는지, 앱스토어가 어떤 기기와 내보내기 형식을 안내하는지, 사이트의 설명이 어떻게 다른지, 출처로 확인되지 않는 내용이 무엇인지 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Private Transcriber Offline 리뷰',
    targetKeywords: [
      'private transcriber offline 리뷰',
      'private transcriber 앱',
      'private-transcriber.com',
      'private transcriber whisper ios',
      '아이폰 오프라인 받아쓰기',
      'private transcriber srt vtt 내보내기',
      'private transcriber android',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Private Transcriber Offline(버전 1.0.11, 2026년 12월 2일 업데이트)은 iPhone과 iPad용 무료 로컬 AI 받아쓰기 앱으로, 앱스토어에는 TXT·SRT·VTT·CSV 내보내기가 안내되어 있지만 공식 사이트에는 PDF 내보내기와 Android 버튼이 적혀 있습니다.** 개인정보 처리방침에 따르면 Whisper 모델은 기기에서 실행되며, 여기에 적은 동작은 모두 제작사 자신의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Private Transcriber Offline은 기기 안에서 받아 적나요?',
        answer: '개인정보 처리방침에 따르면 그렇습니다. 선택한 Whisper 모델로 기기에서 받아쓰기를 하고, 녹음이나 텍스트는 제작사에 업로드되지 않습니다. 다만 모델 자체는 먼저 인터넷으로 내려받아야 하며, PromptQuorum은 네트워크 없이 앱을 시험하지 않았습니다.',
        bullets: [
          '미국 앱스토어에서 무료이고 인앱 구매는 표시되지 않으며, 이용약관에는 나중에 요금이 도입될 수 있다고 적혀 있습니다.',
          '공식 사이트는 Tiny 39 MB부터 Medium 769 MB까지 네 가지 Whisper 크기를 안내합니다.',
          '스토어는 TXT·SRT·VTT·CSV 내보내기를, 사이트는 텍스트와 PDF를 안내합니다.',
          '제작사는 회사 이름, 주소, 국가로 확인되지 않습니다.',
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
        label: 'Private Transcriber Offline을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Private Transcriber Offline이란?',
        anchor: 'what-is-private-transcriber',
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
            text: 'Private Transcriber Offline은 기기에서 고르고 내려받은 Whisper 모델로 오디오와 영상 파일을 받아 적는 무료 iPhone·iPad 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델을 고르고 녹음을 가져오거나 직접 녹음하면 타임스탬프가 붙은 텍스트를 읽을 수 있으며, 개인정보 처리방침에 따르면 오디오는 제작사로 전송되지 않습니다.',
          },
        ],
        items: [
          '유지보수: Apple 조회 데이터에 따르면 버전 1.0.11은 2026년 12월 2일에 업데이트되었고 최초 출시는 2026년 1월 27일입니다. 방치 경고는 해당되지 않습니다.',
          '가격: 무료이며 인앱 구매는 표시되지 않습니다. 이용약관에 따르면 앞으로 요금이 생기면 구매 전에 앱에서 안내합니다. 한국 앱스토어 소개에서도 「무료」로 표시됩니다.',
          '모델: 공식 사이트는 Whisper의 Tiny, Base, Small, Medium을 안내하며, 방침에 따르면 모델은 Hugging Face 같은 공개 호스트에서 받습니다.',
          '제작사: 방침과 약관에는 이메일 주소만 있고 회사·주소·국가가 없어 디렉터리에 본사 국기를 표시하지 않습니다.',
          '근거: 2026년 12월 26일에 확인한 앱스토어 소개, 공식 사이트, 개인정보 처리방침, 이용약관이며 직접 시험은 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 이 앱을 설치, 실행, 측정하지 않았습니다. 아래의 속도와 정확도에 관한 내용은 제작사 자신의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Private Transcriber Offline을 설치하기 전에',
        content: '**앱스토어 소개와 공식 사이트는 같은 제품을 같게 설명하지 않습니다. 내보내기 형식과 지원 기기는 스토어 소개를 기준으로 삼고, 다른 사람을 녹음하기 전에 약관을 읽으세요.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: 확인한 페이지 소스에서 iOS와 Android 다운로드 버튼에 스토어 링크가 없고, 본문은 PDF 내보내기를 말하지만 [앱스토어 소개](https://apps.apple.com/kr/app/private-transcriber-offline/id6758046252)는 TXT·SRT·VTT·CSV 내보내기를 안내합니다.',
          '알려진 한계: 소개에 따르면 앱 자체는 41.5 MB이므로 Whisper 모델(사이트 기준 39~769 MB)은 첫 받아쓰기 전에 내려받아야 하며, 최소 메모리는 공개되어 있지 않습니다.',
          '주의할 점: [이용약관](https://www.private-transcriber.com/terms-of-use.html)은 녹음 대상자의 동의와 통화 녹음 관련 법 준수를 이용자 책임으로 두고, 나중에 요금이 도입될 수 있다고 밝힙니다.',
          '대안: iPhone·iPad·Mac용 [Whisper Notes](/ko/power-local-llm/whisper-notes-review), Mac의 [MacWhisper](/ko/power-local-llm/macwhisper-review), Linux의 [Transcribe Offline](/ko/power-local-llm/transcribe-offline-review).',
          '이 페이지가 더하는 것: 사이트, 스토어 소개, 방침, 약관을 한곳에서 비교했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 이 앱을 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-private-transcriber',
        title: 'Private Transcriber Offline이란?',
        content: [
          '**Private Transcriber Offline은 소개에 따르면 Whisper 모델을 고르고 오디오나 영상 파일을 가져와 검색 가능한 텍스트를 얻는 오프라인 받아쓰기 앱입니다.** 소개에는 오디오 재생이 붙는 타임스탬프, 받아쓰기마다 모델과 말하는 언어 선택, 파일·사진·오디오 직접 URL에서 가져오기도 적혀 있습니다.',
          '앱은 앱스토어와 [private-transcriber.com](https://www.private-transcriber.com)에서 공개됩니다. 후자는 한 페이지짜리 사이트로, 가격·회사 소개·블로그·채용·문의·보안 푸터 링크가 확인한 소스에서는 모두 「#」만 가리켰습니다. 이용약관에 따르면 React Native, Expo, whisper.rn 같은 오픈소스 구성 요소를 포함합니다. 앱스토어 판매자 줄에는 개인 이름이 표시되지만 이 리뷰는 반복하지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**확인된 입수 경로는 앱스토어 소개 페이지이며, 공식 사이트에는 확인한 소스에서 작동하는 다운로드 링크가 없습니다.**',
        ],
        columns: [
          '선택지',
          '입수 방법',
        ],
        rows: [
          {
            '선택지': 'iPhone·iPad',
            '입수 방법': '[앱스토어 소개](https://apps.apple.com/kr/app/private-transcriber-offline/id6758046252)(iOS 15.1 이상, iPod touch도 표시)',
          },
          {
            '선택지': 'Mac',
            '입수 방법': '같은 소개 페이지: M1 칩 이상의 Mac에서 macOS 15.1 이상',
          },
          {
            '선택지': 'Apple Vision',
            '입수 방법': '같은 소개 페이지: visionOS 1.0 이상',
          },
          {
            '선택지': '공식 사이트',
            '입수 방법': '[private-transcriber.com](https://www.private-transcriber.com)',
          },
          {
            '선택지': '개인정보 처리방침',
            '입수 방법': '[개인정보 처리방침](https://www.private-transcriber.com/privacy-policy.html), 2025년 11월 16일 시행',
          },
          {
            '선택지': '이용약관',
            '입수 방법': '[이용약관](https://www.private-transcriber.com/terms-of-use.html), 2026년 1월 15일 시행',
          },
        ],
        note: '확인한 버전: 1.0.11. 소개 페이지에 대한 Apple 조회 데이터상 2026년 12월 2일에 업데이트되었으며, 확인 시점의 최신 업데이트입니다. 릴리스 노트는 「Bug fixes and performance improvements.」입니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**소개에는 운영체제 버전은 있지만 메모리, 칩, 모델 저장 공간의 최소 사양은 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '출처의 설명': '소개 기준 iOS 15.1 이상',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 15.1 이상, M1 칩 이상(소개)',
          },
          {
            '항목': '앱 크기',
            '출처의 설명': '소개 기준 41.5 MB(모델 제외)',
          },
          {
            '항목': '모델 저장 공간',
            '출처의 설명': '사이트 기준 Tiny 39 MB, Base 74 MB, Small 244 MB, Medium 769 MB',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '개인정보 처리방침에 따르면 모델 다운로드와 URL 가져오기에 필요',
          },
          {
            '항목': '가격',
            '출처의 설명': '미국 앱스토어에서 무료, 인앱 구매 표시 없음',
          },
        ],
        note: '최소 메모리가 공개되어 있지 않아 내 기기에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래는 모두 스토어 소개, 공식 사이트, 방침, 약관에 근거한 내용이며 시험하지 않았습니다.**',
        ],
        items: [
          '**기기의 Whisper.** 받아쓰기마다 모델과 말하는 언어를 고르며, 사이트는 99개 이상의 언어를 안내합니다.',
          '**가져오기.** 파일과 사진의 오디오·영상 또는 직접 URL의 오디오 파일. 사이트는 앱 안의 녹음도 안내하고, 방침에는 마이크 권한이 적혀 있습니다.',
          '**검토.** 타임스탬프와 오디오 재생이 있는 텍스트와, 사이트에 따르면 편집 화면.',
          '**내보내기.** 스토어 소개 기준 TXT·SRT·VTT·CSV, 사이트 기준 텍스트와 PDF.',
          '**저장.** 개인정보 처리방침에 따르면 오디오, 텍스트, 모델은 기기의 앱 저장 공간에 보관되며 앱을 삭제하면 지워집니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 이 앱에는 계정, 광고, 분석이 없고 Whisper를 기기에서 실행하며, 녹음과 텍스트를 제작사나 제3자에게 보내지 않습니다.** 네트워크 사용은 두 가지로, 요청한 모델을 Hugging Face 같은 공개 호스트에서 HTTPS로 내려받는 것과 사용자가 입력한 URL에서 오디오를 가져오는 것입니다.',
          '방침은 개발자의 데이터 수집과 추적이 없다고 밝히며, 스토어 소개의 개인정보 요약과 일치합니다. 내보내기는 시스템 공유 시트를 쓰므로 이후에는 선택한 앱이나 서비스의 방침이 적용됩니다. 약관은 녹음된 대화 참여자의 동의를 받고 통화 녹음과 개인정보 보호 관련 법을 지킬 책임이 이용자에게 있다고 규정합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 소스 코드를 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone이나 iPad 사용자**로, 무료 앱으로 인터뷰, 강의, 음성 메모를 Whisper 모델로 텍스트로 바꾸고 싶은 분.',
          '**자막이 필요한 분**으로, 스토어 소개에서 SRT와 VTT 내보내기가 제공된다고 확인한 분.',
          '**기기 내 처리를 중시하는 분**으로, 제작사가 확인되지 않고 공개 정보가 적은 점을 감수할 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 사이트의 「lightning fast」「incredibly accurate」 주장은 여기서 측정하지 않았고 공개된 벤치마크도 없습니다.',
          '**오프라인 사용.** 방침은 받아쓰기가 로컬이라고 하지만 네트워크 없이는 시험하지 않았습니다.',
          '**내보내기와 플랫폼.** PDF 내보내기와 Android는 사이트에만 있으며 PromptQuorum은 Android용 소개 페이지를 찾지 못했습니다.',
          '**제작사와 지원.** 회사, 주소, 국가가 제시되지 않았고 회사 소개, 블로그, 문의 링크는 확인한 소스에서 이동할 곳이 없습니다.',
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
            '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료, 앱스토어 1회 구매',
            '핵심 차이': '화자 구분이 있는 오프라인 음성 인식이며 이 사이트에 전용 리뷰가 있음',
          },
          {
            '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '플랫폼': 'Mac, iPhone, iPad',
            '가격 / 라이선스': '프리미엄, 비공개 소스',
            '핵심 차이': 'Mac 중심의 Whisper·Parakeet 로컬 받아쓰기',
          },
          {
            '앱': '[Transcribe Offline](/ko/power-local-llm/transcribe-offline-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료, MIT',
            '핵심 차이': '화자 구분과 자막이 있는 파일 및 실시간 음성 데스크톱 받아쓰기',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격과 플랫폼은 각 앱의 소개에서 확인하세요. 어느 것도 Private Transcriber Offline과 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Private Transcriber Offline은 무료인가요?',
            a: '미국 앱스토어 소개에는 무료이고 인앱 구매는 표시되지 않으며, 한국 앱스토어에서도 「무료」로 표시됩니다. 이용약관에 따르면 나중에 유료 기능이 생기면 구매 전에 앱에서 안내합니다.',
          },
          {
            q: '인터넷 없이 작동하나요?',
            a: '개인정보 처리방침에 따르면 받아쓰기는 기기에 저장된 모델을 쓰지만, 모델을 먼저 내려받아야 하고 URL 가져오기에는 연결이 필요합니다. PromptQuorum은 오프라인에서 시험하지 않았습니다.',
          },
          {
            q: '어떤 내보내기 형식을 지원하나요?',
            a: '앱스토어 소개는 TXT·SRT·VTT·CSV를 안내합니다. 사이트는 텍스트와 PDF를 안내하므로 특정 형식에 의존하기 전에 앱에서 확인하세요. 한국어는 앱스토어가 안내하는 앱 언어 목록(영어, 독일어, 일본어, 포르투갈어, 중국어, 스페인어)에 들어 있지 않습니다.',
          },
          {
            q: '누가 만들었나요?',
            a: '개인정보 처리방침과 약관에는 이메일 info@private-transcriber.com만 있고 회사·주소·국가는 없으며, 약관의 준거법(잉글랜드 및 웨일스)은 본사 소재지로 보지 않습니다.',
          },
          {
            q: '최신 버전은 무엇인가요?',
            a: 'Apple 조회 데이터상 2026년 12월 2일에 업데이트된 버전 1.0.11입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Private Transcriber Offline은 개인정보 처리방침에 따르면 기기의 Whisper 모델로 받아쓰고 자막 형식으로 내보낼 수 있는 새로운 무료 앱입니다. 반면 사이트는 내보내기와 플랫폼에서 스토어 소개와 다르고, 제작사는 확인되지 않으며, 모델을 먼저 내려받아야 하고, 속도·정확도·개인정보 주장은 여기서 시험하지 않았습니다. 먼저 짧고 민감하지 않은 녹음으로 써 보고, 다른 사람을 녹음하기 전에 동의를 받으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[앱스토어 소개](https://apps.apple.com/kr/app/private-transcriber-offline/id6758046252) — 설명, 플랫폼, 요구 사항. 2026년 12월 26일 확인.',
          '[Apple 조회 데이터](https://itunes.apple.com/lookup?id=6758046252) — 버전 1.0.11, 출시일, 크기.',
          '[공식 사이트](https://www.private-transcriber.com) — 기능 설명과 모델 크기.',
          '[개인정보 처리방침](https://www.private-transcriber.com/privacy-policy.html) — 2025년 11월 16일 시행.',
          '[이용약관](https://www.private-transcriber.com/terms-of-use.html) — 2026년 1월 15일 시행.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone·iPad·Mac용 오프라인 음성 인식 앱.',
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Mac·iPhone·iPad용 로컬 Whisper 받아쓰기.',
          '[Transcribe Offline 리뷰](/ko/power-local-llm/transcribe-offline-review) — Linux용 무료 받아쓰기 앱.',
        ],
      },
    },
  },
}
