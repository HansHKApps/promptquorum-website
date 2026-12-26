// ScribeKit Review: free-tier limits, no speaker labels, on-device claims (FeatureAppPost)
// Slug: scribekit-review
// Companion to: whisper-notes-review, aiko-review, localbrief-review
// Sources (all read 2026-12-26, no hands-on testing): trulyoffline.app/scribekit (home page, FAQ), trulyoffline.app/scribekit/privacy (last updated 2026-11-30),
// the App Store listing id6761380564 and the iTunes lookup API (version 1.0.3, currentVersionReleaseDate 2026-12-05, first release 2026-10-15, iOS 18.0+).
// The privacy policy names only "trulyoffline" with a contact email: no company, address or country, so no HQ flag.
// Prices are US dollars shown by the maker (in-app purchases billed by Apple): the canonical fallback note sits in the de/fr/es/ja/pt/ko price answer.
// geo-translation: APPLIED (8 locales). ja/ko local example: the site's example list of the 25 built-in languages names no Japanese or Korean (stated in notv + FAQ).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.trulyoffline.app/scribekit',
    nugget: {
      angle: 'free-tier limits',
      fact: 'Free allows 10 new transcriptions a month of up to 30 minutes each, and Whisper models, recordings up to 3 hours, folders and ZIP export need Pro; the FAQ adds that ScribeKit does not label speakers.',
      sourceUrl: 'https://www.trulyoffline.app/scribekit',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'ScribeKit Review: Free Tier Limits and No Speaker Labels',
    seoTitle: 'ScribeKit Review: Free Limits, No Speaker Labels',
    intro: 'ScribeKit is an iPhone and iPad app that, per its maker, transcribes recordings on the device with no upload and no account. This review reflects its website, privacy policy and App Store listing read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'ScribeKit transcribes on iPhone with no upload, but Free allows 10 new transcripts a month and no speaker labels. Models, languages, prices, privacy.',
    twitterDescription: 'ScribeKit transcribes on iPhone with no upload, but Free allows 10 new transcripts a month and no speaker labels. Models, languages, prices, privacy.',
    audience: 'People who want to know what ScribeKit’s free tier covers, which models and languages it uses, what it sends off the device, and what its sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ScribeKit review',
    targetKeywords: [
      'scribekit review',
      'scribekit offline transcribe',
      'scribekit app',
      'trulyoffline scribekit',
      'scribekit pro price',
      'scribekit speaker labels',
      'offline transcription iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit (version 1.0.3, updated on 5 December 2026) is a free iPhone and iPad app that transcribes audio with a speech model built into the app, but its free tier allows 10 new transcriptions a month and, per its FAQ, the app does not label speakers.** Per its maker, audio never leaves the device; the optional Pro upgrade adds Whisper models, longer recordings and folders.',
    quickAnswerTop: {
      en: {
        question: 'What does ScribeKit’s free tier cover?',
        answer: 'Per the maker, Free allows 10 new transcriptions a month of up to 30 minutes each, in the 25 languages of the built-in Parakeet model, with no account and no ads. Whisper models, recordings of up to 3 hours, folders, widgets and ZIP export need Pro.',
        bullets: [
          'Platforms: iPhone and iPad on iOS 18 or later; no Mac, Windows or Android version is listed.',
          'Models: NVIDIA Parakeet is built in; Pro adds five downloadable Whisper models.',
          'Speakers: the maker’s FAQ says ScribeKit does not label speakers.',
          'Audio only: imports of audio files, not video.',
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
        label: 'Before You Install ScribeKit',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is ScribeKit?',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKit is an iPhone and iPad app that turns recordings and audio files into timestamped text using a speech model that ships inside the app.',
          },
          {
            type: 'plain-terms',
            text: 'You record or share a voice note into the app and read a transcript you can search, edit and share; according to the maker, no account is needed and nothing is uploaded.',
          },
        ],
        items: [
          'Maintenance: version 1.0.3 was updated on 5 December 2026 per the App Store lookup, and the app was first released on 15 October 2026; no stale-project warning applies.',
          'Models: NVIDIA Parakeet (25 languages) built in; five optional Whisper models (100+ languages) with Pro.',
          'Limits: Free is capped at 10 new transcriptions a month, 30 minutes each; no speaker labels.',
          'Maker: trulyoffline; the privacy policy names no company, address or country, so no headquarters flag is shown.',
          'Basis: website, privacy policy and App Store listing read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked ScribeKit. Accuracy, speed and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install ScribeKit',
        content: '**ScribeKit’s home page leads with “Free”, but the free tier is capped and the app has no speaker labels, so check both against your use before installing.**',
        items: [
          'What the home page does not lead with: the [website](https://www.trulyoffline.app/scribekit) says Free allows 10 new transcriptions a month of up to 30 minutes each, while Whisper models, recordings of up to 3 hours, folders, widgets and ZIP export need Pro; with a Whisper model active the limit is 90 minutes.',
          'Known limit: its FAQ says ScribeKit does not label speakers and imports audio only, not video.',
          'Be careful: per its [privacy policy](https://www.trulyoffline.app/scribekit/privacy), anonymous crash reports go to Sentry in the United States and an anonymous purchase record goes to RevenueCat; the maker says your audio and transcripts do not leave the device.',
          'Size and devices: the app is about half a gigabyte because the speech model ships inside it, and the website and App Store text give different device minimums (see requirements).',
          'Alternatives: [Whisper Notes](/power-local-llm/whisper-notes-review) with speaker labels per its review, [Aiko](/power-local-llm/aiko-review) or [LocalBrief](/power-local-llm/localbrief-review).',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested ScribeKit.',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'What Is ScribeKit?',
        content: [
          '**ScribeKit is an offline transcription app for iPhone and iPad from the developer trulyoffline, built around NVIDIA’s Parakeet speech model.** Per the website you record in the app, import an audio file or share a voice note into it, then read a timestamped transcript where tapping a line plays the matching audio.',
          'The App Store lists it in Productivity, first released on 15 October 2026. The same developer site lists two other apps, Nashi (offline AI chat) and Caravan (walking adventure); this review covers only ScribeKit. The privacy policy says “ScribeKit is built by trulyoffline” and names no legal entity, address or country.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**ScribeKit is downloaded from the App Store; the website links to the same listing.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[ScribeKit on the App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            Option: 'Website',
            'How to get it': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            Option: 'Mac, Windows, Android',
            'How to get it': 'No version listed',
          },
        ],
        note: 'Version reviewed: 1.0.3, updated on 5 December 2026 per the App Store lookup, which is the latest upstream update at the time of checking. Free to download with in-app Pro; PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources agree on iOS 18 or later but differ on the oldest supported device.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 18 or later (website and App Store)',
          },
          {
            Item: 'Devices (website)',
            'What the sources say': 'Any iPhone or iPad that runs iOS 18, including iPhone 11',
          },
          {
            Item: 'Devices (App Store text)',
            'What the sources say': 'iPhone 12 or newer, or an iPad with an A14 chip, M1 chip or newer',
          },
          {
            Item: 'Storage',
            'What the sources say': 'About half a gigabyte (the speech model is inside the app); each Whisper model is an extra download',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Not needed for the built-in model; Whisper models need it once to download',
          },
        ],
        note: 'Because the two sources differ, check the App Store compatibility line for your device before buying Pro.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, privacy policy or App Store text; none has been tested.**',
        ],
        items: [
          '**Input.** Record in the app (up to 30 minutes, 3 hours with Pro), import audio from Files or iCloud Drive, or share from Voice Memos; a Live Activity shows the timer on the Lock Screen.',
          '**Transcripts.** Timestamped lines that play the matching audio, plus editing, search across transcripts, copy and share.',
          '**Models.** Parakeet (25 languages, automatic detection) built in; five Whisper models run with WhisperKit for 100+ languages with Pro.',
          '**Organizing.** Favorites, recents and a 30-day recycle bin; folders, widgets and export of all transcripts and audio need Pro.',
          '**Not offered.** Speaker labels, video import and any Mac, Windows or Android version.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy (last updated 30 November 2026), all transcription happens on your device and audio you record or import is never uploaded by the app.** Optional Whisper models are downloaded from Hugging Face, and that request carries no recording data.',
          'What does leave the device, per the same policy: anonymous crash reports, session records and performance measurements go to Sentry and are stored in the United States, and RevenueCat receives an anonymous installation identifier and purchase history for Pro. The policy adds that regulated work involves more than one app and advises consulting a compliance officer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People with short recordings** who want text from voice memos or lectures on an iPhone without an account.',
          '**Privacy-minded users** who accept the maker’s on-device statements and the anonymous crash reports.',
          '**Travelers and offline users** who want a built-in model that works in Airplane Mode, per the maker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The maker publishes no word-error figures here and PromptQuorum ran no recordings.',
          '**Privacy statements.** The on-device claims were not checked against the app’s network traffic.',
          '**Language quality.** The site’s examples of the 25 built-in languages name European languages only.',
          '**Maker identity.** No company, address or country is stated.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price model',
          'Key difference',
        ],
        rows: [
          {
            App: '[Whisper Notes](/power-local-llm/whisper-notes-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price model': 'One-time purchase (see its review)',
            'Key difference': 'Offline transcription with speaker labels, per its review',
          },
          {
            App: '[Aiko](/power-local-llm/aiko-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price model': 'One-time purchase (see its review)',
            'Key difference': 'On-device Whisper transcription with Shortcuts support',
          },
          {
            App: '[LocalBrief](/power-local-llm/localbrief-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price model': 'Free start, one-time Pro (see its review)',
            'Key difference': 'Meeting recorder with briefs and cross-meeting search',
          },
        ],
        note: 'Competitor prices change; confirm them in each app’s listing. None was tested against ScribeKit.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is ScribeKit free?',
            a: 'Per the maker, it is free to download and use with 10 new transcriptions a month. Pro costs $1.99 a month, $9.99 a year with a 7-day free trial, or $19.99 once, and prices vary by country. The website shows the prices in US dollars.',
          },
          {
            q: 'Which languages does ScribeKit support?',
            a: 'The built-in Parakeet model covers 25 languages with automatic detection; the site names English, German, French, Spanish, Italian, Portuguese, Dutch, Polish, Swedish, Russian and Ukrainian as examples. Whisper models with Pro extend it to 100+ languages after a one-time download.',
          },
          {
            q: 'Can ScribeKit tell who is speaking?',
            a: 'No. Its FAQ says it does not label speakers; you get one timestamped transcript.',
          },
          {
            q: 'Does ScribeKit work without internet?',
            a: 'Per the maker, the built-in model works in Airplane Mode from the first launch, and downloaded Whisper models run offline too. PromptQuorum has not tested this.',
          },
          {
            q: 'What is the latest version of ScribeKit?',
            a: 'Version 1.0.3, updated on 5 December 2026 per the App Store lookup, checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ScribeKit is a young, single-purpose transcription app that, per its maker, keeps audio on the iPhone and ships with a built-in speech model. Against that, the free tier is limited to 10 new transcriptions a month, speaker labels are missing, the site and the App Store disagree on the oldest supported device, and none of the privacy or accuracy claims was tested here. Try it with the free tier on a short recording first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[ScribeKit website](https://www.trulyoffline.app/scribekit) — features, pricing and FAQ, read 26 December 2026.',
          '[ScribeKit privacy policy](https://www.trulyoffline.app/scribekit/privacy) — last updated 30 November 2026.',
          '[ScribeKit on the App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — description, version 1.0.3 and release notes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — offline transcription for iPhone and Mac with speaker labels.',
          '[Aiko Review](/power-local-llm/aiko-review) — on-device Whisper transcription for Apple devices.',
          '[LocalBrief Review](/power-local-llm/localbrief-review) — an offline meeting recorder for iPhone, iPad and Mac.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ScribeKit Review: Free Tier Limits and No Speaker Labels',
      description: 'ScribeKit review: iPhone and iPad transcription app with a built-in speech model. Free-tier limits, models, languages, prices, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/scribekit-review',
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
        audienceType: 'People evaluating an offline transcription app for iPhone and iPad',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'ScribeKit',
          url: 'https://www.trulyoffline.app/scribekit',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS',
          softwareVersion: '1.0.3',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/scribekit-review',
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
          name: 'ScribeKit Review',
          item: 'https://www.promptquorum.com/power-local-llm/scribekit-review',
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
    title: 'ScribeKit-Rezension: Grenzen des Gratis-Tarifs, keine Sprecherzuordnung',
    seoTitle: 'ScribeKit-Rezension: Gratis-Grenzen, keine Sprecher',
    intro: 'ScribeKit ist eine App für iPhone und iPad, die laut Hersteller Aufnahmen auf dem Gerät transkribiert, ohne Upload und ohne Konto. Diese Rezension gibt Website, Datenschutzerklärung und App-Store-Eintrag wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'ScribeKit transkribiert auf dem iPhone ohne Upload, doch gratis sind 10 neue Transkripte im Monat und keine Sprecherzuordnung. Modelle, Sprachen, Preise.',
    twitterDescription: 'ScribeKit transkribiert auf dem iPhone ohne Upload, doch gratis sind 10 neue Transkripte im Monat und keine Sprecherzuordnung. Modelle, Sprachen, Preise.',
    audience: 'Menschen, die wissen möchten, was der Gratis-Tarif von ScribeKit abdeckt, welche Modelle und Sprachen die App nutzt, was das Gerät verlässt und was die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ScribeKit Rezension',
    targetKeywords: [
      'scribekit rezension',
      'scribekit offline transcribe',
      'scribekit app',
      'trulyoffline scribekit',
      'scribekit pro preis',
      'scribekit sprecher',
      'offline transkription iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit (Version 1.0.3, aktualisiert am 5. Dezember 2026) ist eine kostenlose App für iPhone und iPad, die Audio mit einem in die App eingebauten Sprachmodell transkribiert; der Gratis-Tarif erlaubt jedoch nur 10 neue Transkriptionen im Monat, und laut FAQ werden Sprecher nicht zugeordnet.** Laut Hersteller verlässt das Audio das Gerät nie; das optionale Pro-Upgrade bringt Whisper-Modelle, längere Aufnahmen und Ordner.',
    quickAnswerTop: {
      de: {
        question: 'Was deckt der Gratis-Tarif von ScribeKit ab?',
        answer: 'Laut Hersteller erlaubt Free 10 neue Transkriptionen im Monat mit jeweils bis zu 30 Minuten, in den 25 Sprachen des eingebauten Parakeet-Modells, ohne Konto und ohne Werbung. Whisper-Modelle, Aufnahmen bis 3 Stunden, Ordner, Widgets und ZIP-Export erfordern Pro.',
        bullets: [
          'Plattformen: iPhone und iPad mit iOS 18 oder neuer; eine Version für Mac, Windows oder Android ist nicht aufgeführt.',
          'Modelle: NVIDIA Parakeet ist eingebaut; Pro ergänzt fünf ladbare Whisper-Modelle.',
          'Sprecher: Laut FAQ des Herstellers ordnet ScribeKit keine Sprecher zu.',
          'Nur Audio: Import von Audiodateien, nicht von Video.',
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
        label: 'Vor der Installation von ScribeKit',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist ScribeKit?',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKit ist eine App für iPhone und iPad, die Aufnahmen und Audiodateien mit einem in der App enthaltenen Sprachmodell in Text mit Zeitmarken umwandelt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nehmen auf oder teilen eine Sprachnotiz in die App und lesen ein durchsuchbares, bearbeitbares Transkript; laut Hersteller ist kein Konto nötig und nichts wird hochgeladen.',
          },
        ],
        items: [
          'Pflege: Version 1.0.3 wurde laut App-Store-Abfrage am 5. Dezember 2026 aktualisiert, die erste Veröffentlichung war am 15. Oktober 2026; keine Warnung für ruhende Projekte.',
          'Modelle: NVIDIA Parakeet (25 Sprachen) eingebaut; fünf optionale Whisper-Modelle (über 100 Sprachen) mit Pro.',
          'Grenzen: Free ist auf 10 neue Transkriptionen im Monat mit je 30 Minuten begrenzt; keine Sprecherzuordnung.',
          'Hersteller: trulyoffline; die Datenschutzerklärung nennt weder Firma noch Adresse oder Land, daher gibt es keine Länderflagge.',
          'Grundlage: Website, Datenschutzerklärung und App-Store-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat ScribeKit weder installiert noch ausgeführt oder gemessen. Angaben zu Genauigkeit, Tempo und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von ScribeKit',
        content: '**Die Startseite von ScribeKit wirbt mit „Free“, doch der Gratis-Tarif ist begrenzt und die App ordnet keine Sprecher zu; prüfen Sie beides vor der Installation.**',
        items: [
          'Was die Startseite nicht vorn nennt: Laut [Website](https://www.trulyoffline.app/scribekit) erlaubt Free 10 neue Transkriptionen im Monat mit je bis zu 30 Minuten, während Whisper-Modelle, Aufnahmen bis 3 Stunden, Ordner, Widgets und ZIP-Export Pro erfordern; bei aktivem Whisper-Modell gelten 90 Minuten.',
          'Bekannte Grenze: Laut FAQ ordnet ScribeKit keine Sprecher zu und importiert nur Audio, kein Video.',
          'Zur Vorsicht: Laut [Datenschutzerklärung](https://www.trulyoffline.app/scribekit/privacy) gehen anonyme Absturzberichte an Sentry in den USA und ein anonymer Kaufdatensatz an RevenueCat; nach Angaben des Herstellers verlassen Audio und Transkripte das Gerät nicht.',
          'Größe und Geräte: Die App ist etwa ein halbes Gigabyte groß, weil das Sprachmodell enthalten ist; Website und App-Store-Text nennen unterschiedliche Mindestgeräte (siehe Voraussetzungen).',
          'Alternativen: [Whisper Notes](/de/power-local-llm/whisper-notes-review) mit Sprecherzuordnung laut eigener Rezension, [Aiko](/de/power-local-llm/aiko-review) oder [LocalBrief](/de/power-local-llm/localbrief-review).',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat ScribeKit weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'Was ist ScribeKit?',
        content: [
          '**ScribeKit ist eine Offline-Transkriptions-App für iPhone und iPad des Entwicklers trulyoffline, die auf NVIDIAs Sprachmodell Parakeet aufbaut.** Laut Website nehmen Sie in der App auf, importieren eine Audiodatei oder teilen eine Sprachnotiz hinein und lesen dann ein Transkript mit Zeitmarken, in dem ein Tipp auf eine Zeile das passende Audio abspielt.',
          'Der App Store führt sie unter Produktivität, erstmals veröffentlicht am 15. Oktober 2026. Die Entwickler-Website nennt zwei weitere Apps, Nashi (Offline-KI-Chat) und Caravan (Wanderabenteuer); diese Rezension behandelt nur ScribeKit. Die Datenschutzerklärung sagt „ScribeKit is built by trulyoffline“ und nennt keine juristische Person, Adresse oder Land.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**ScribeKit wird aus dem App Store geladen; die Website verlinkt denselben Eintrag.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So bekommen Sie sie': '[ScribeKit im App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            Option: 'Website',
            'So bekommen Sie sie': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie sie': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            Option: 'Mac, Windows, Android',
            'So bekommen Sie sie': 'Keine Version aufgeführt',
          },
        ],
        note: 'Geprüfte Version: 1.0.3, laut App-Store-Abfrage am 5. Dezember 2026 aktualisiert; das ist das letzte Upstream-Update zum Prüfzeitpunkt. Kostenloser Download mit optionalem Pro-Kauf in der App; PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen stimmen bei iOS 18 oder neuer überein, nennen aber unterschiedliche älteste Geräte.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'iOS 18 oder neuer (Website und App Store)',
          },
          {
            Punkt: 'Geräte (Website)',
            'Was die Quellen sagen': 'Jedes iPhone oder iPad mit iOS 18, auch das iPhone 11',
          },
          {
            Punkt: 'Geräte (App-Store-Text)',
            'Was die Quellen sagen': 'iPhone 12 oder neuer oder ein iPad mit A14-Chip, M1-Chip oder neuer',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Etwa ein halbes Gigabyte (das Sprachmodell steckt in der App); jedes Whisper-Modell ist ein zusätzlicher Download',
          },
          {
            Punkt: 'Internet',
            'Was die Quellen sagen': 'Für das eingebaute Modell nicht nötig; Whisper-Modelle brauchen es einmalig zum Laden',
          },
        ],
        note: 'Da die Quellen abweichen, prüfen Sie vor dem Pro-Kauf die Kompatibilitätsangabe im App Store für Ihr Gerät.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus Website, Datenschutzerklärung oder App-Store-Text; keiner wurde getestet.**',
        ],
        items: [
          '**Eingabe.** In der App aufnehmen (bis 30 Minuten, mit Pro 3 Stunden), Audio aus Dateien oder iCloud Drive importieren oder aus Sprachmemos teilen; eine Live-Aktivität zeigt den Timer auf dem Sperrbildschirm.',
          '**Transkripte.** Zeilen mit Zeitmarken, die das passende Audio abspielen, dazu Bearbeiten, Suche über alle Transkripte, Kopieren und Teilen.',
          '**Modelle.** Parakeet (25 Sprachen, automatische Erkennung) eingebaut; fünf Whisper-Modelle laufen mit WhisperKit für über 100 Sprachen mit Pro.',
          '**Ordnung.** Favoriten, zuletzt verwendet und ein Papierkorb mit 30 Tagen; Ordner, Widgets und Export aller Transkripte und Audios erfordern Pro.',
          '**Nicht vorhanden.** Sprecherzuordnung, Videoimport und eine Version für Mac, Windows oder Android.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung (zuletzt aktualisiert am 30. November 2026) geschieht die gesamte Transkription auf Ihrem Gerät, und aufgenommenes oder importiertes Audio wird von der App nie hochgeladen.** Optionale Whisper-Modelle werden von Hugging Face geladen; diese Anfrage enthält keine Aufnahmedaten.',
          'Was laut derselben Erklärung das Gerät verlässt: Anonyme Absturzberichte, Sitzungsdatensätze und Leistungsmessungen gehen an Sentry und werden in den USA gespeichert; RevenueCat erhält für Pro eine anonyme Installationskennung und den Kaufverlauf. Die Erklärung ergänzt, dass regulierte Arbeit mehr als eine App betrifft, und rät, vorab eine Compliance-Stelle zu fragen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen mit kurzen Aufnahmen**, die Text aus Sprachmemos oder Vorlesungen auf dem iPhone ohne Konto wollen.',
          '**Datenschutzbewusste Nutzer**, die die Aussagen des Herstellers zur Verarbeitung auf dem Gerät und die anonymen Absturzberichte akzeptieren.',
          '**Reisende und Offline-Nutzer**, die laut Hersteller ein eingebautes Modell wollen, das im Flugmodus funktioniert.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Der Hersteller nennt hier keine Fehlerraten, und PromptQuorum hat keine Aufnahmen getestet.',
          '**Datenschutzangaben.** Die Aussagen zur Verarbeitung auf dem Gerät wurden nicht am Netzwerkverkehr der App geprüft.',
          '**Sprachqualität.** Die Beispiele der Website für die 25 eingebauten Sprachen nennen nur europäische Sprachen.',
          '**Identität des Herstellers.** Firma, Adresse und Land sind nicht angegeben.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preismodell',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preismodell: 'Einmalkauf (siehe dortige Rezension)',
            'Wichtigster Unterschied': 'Offline-Transkription mit Sprecherzuordnung laut eigener Rezension',
          },
          {
            App: '[Aiko](/de/power-local-llm/aiko-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preismodell: 'Einmalkauf (siehe dortige Rezension)',
            'Wichtigster Unterschied': 'Whisper-Transkription auf dem Gerät mit Kurzbefehle-Unterstützung',
          },
          {
            App: '[LocalBrief](/de/power-local-llm/localbrief-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preismodell: 'Gratis-Start, Pro einmalig (siehe dortige Rezension)',
            'Wichtigster Unterschied': 'Meeting-Recorder mit Zusammenfassungen und meetingübergreifender Suche',
          },
        ],
        note: 'Preise der Wettbewerber ändern sich; prüfen Sie sie im jeweiligen Eintrag. Keine App wurde gegen ScribeKit getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist ScribeKit kostenlos?',
            a: 'Laut Hersteller ist die App kostenlos ladbar und nutzbar mit 10 neuen Transkriptionen im Monat. Pro kostet 1,99 $ im Monat, 9,99 $ im Jahr mit 7 Tagen Probezeit oder einmalig 19,99 $; die Preise hängen vom Land ab. Die Website nennt die Preise in US-Dollar. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          },
          {
            q: 'Welche Sprachen unterstützt ScribeKit?',
            a: 'Das eingebaute Parakeet-Modell deckt 25 Sprachen mit automatischer Erkennung ab; die Website nennt als Beispiele Englisch, Deutsch, Französisch, Spanisch, Italienisch, Portugiesisch, Niederländisch, Polnisch, Schwedisch, Russisch und Ukrainisch. Whisper-Modelle mit Pro erweitern das nach einmaligem Download auf über 100 Sprachen.',
          },
          {
            q: 'Erkennt ScribeKit, wer spricht?',
            a: 'Nein. Laut FAQ ordnet die App keine Sprecher zu; Sie erhalten ein einziges Transkript mit Zeitmarken.',
          },
          {
            q: 'Funktioniert ScribeKit ohne Internet?',
            a: 'Laut Hersteller läuft das eingebaute Modell ab dem ersten Start im Flugmodus, und geladene Whisper-Modelle laufen ebenfalls offline. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Was ist die aktuelle Version von ScribeKit?',
            a: 'Version 1.0.3, laut App-Store-Abfrage am 5. Dezember 2026 aktualisiert, geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'ScribeKit ist eine junge App für einen Zweck, die laut Hersteller das Audio auf dem iPhone hält und ein Sprachmodell mitbringt. Dagegen ist der Gratis-Tarif auf 10 neue Transkriptionen im Monat begrenzt, es gibt keine Sprecherzuordnung, Website und App Store nennen unterschiedliche älteste Geräte, und keine Angabe zu Datenschutz oder Genauigkeit wurde hier getestet. Probieren Sie sie zuerst mit dem Gratis-Tarif an einer kurzen Aufnahme aus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[ScribeKit-Website](https://www.trulyoffline.app/scribekit) — Funktionen, Preise und FAQ, gelesen am 26. Dezember 2026.',
          '[ScribeKit-Datenschutzerklärung](https://www.trulyoffline.app/scribekit/privacy) — zuletzt aktualisiert am 30. November 2026.',
          '[ScribeKit im App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — Beschreibung, Version 1.0.3 und Versionshinweise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Whisper-Notes-Rezension](/de/power-local-llm/whisper-notes-review) — Offline-Transkription für iPhone und Mac mit Sprecherzuordnung.',
          '[Aiko-Rezension](/de/power-local-llm/aiko-review) — Whisper-Transkription auf dem Gerät für Apple-Geräte.',
          '[LocalBrief-Rezension](/de/power-local-llm/localbrief-review) — ein Offline-Meeting-Recorder für iPhone, iPad und Mac.',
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
    title: 'Reseña de ScribeKit: límites del plan gratis y sin etiquetas de hablante',
    seoTitle: 'Reseña de ScribeKit: límites gratis, sin hablantes',
    intro: 'ScribeKit es una app para iPhone y iPad que, según su creador, transcribe grabaciones en el dispositivo, sin subida de archivos ni cuenta. Esta reseña recoge su sitio web, su política de privacidad y su ficha de la App Store, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'ScribeKit transcribe en el iPhone sin subir audio, pero el plan gratis da 10 transcripciones nuevas al mes y no etiqueta hablantes. Modelos e idiomas.',
    twitterDescription: 'ScribeKit transcribe en el iPhone sin subir audio, pero el plan gratis da 10 transcripciones nuevas al mes y no etiqueta hablantes. Modelos e idiomas.',
    audience: 'Personas que quieren saber qué cubre el plan gratis de ScribeKit, qué modelos e idiomas usa, qué sale del dispositivo y qué dejan sin confirmar sus fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de ScribeKit',
    targetKeywords: [
      'reseña scribekit',
      'scribekit offline transcribe',
      'app scribekit',
      'trulyoffline scribekit',
      'precio scribekit pro',
      'scribekit hablantes',
      'transcripción sin conexión iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit (versión 1.0.3, actualizada el 5 de diciembre de 2026) es una app gratuita para iPhone y iPad que transcribe audio con un modelo de voz integrado, pero su plan gratis permite solo 10 transcripciones nuevas al mes y, según sus preguntas frecuentes, la app no etiqueta a los hablantes.** Según su creador, el audio nunca sale del dispositivo; la mejora opcional Pro añade modelos Whisper, grabaciones más largas y carpetas.',
    quickAnswerTop: {
      es: {
        question: '¿Qué cubre el plan gratis de ScribeKit?',
        answer: 'Según el creador, Free permite 10 transcripciones nuevas al mes de hasta 30 minutos cada una, en los 25 idiomas del modelo Parakeet integrado, sin cuenta ni anuncios. Los modelos Whisper, las grabaciones de hasta 3 horas, las carpetas, los widgets y la exportación en ZIP requieren Pro.',
        bullets: [
          'Plataformas: iPhone y iPad con iOS 18 o posterior; no figura ninguna versión para Mac, Windows ni Android.',
          'Modelos: NVIDIA Parakeet viene integrado; Pro añade cinco modelos Whisper descargables.',
          'Hablantes: según las preguntas frecuentes del creador, ScribeKit no etiqueta hablantes.',
          'Solo audio: importa archivos de audio, no vídeo.',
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
        label: 'Antes de instalar ScribeKit',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es ScribeKit?',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKit es una app para iPhone y iPad que convierte grabaciones y archivos de audio en texto con marcas de tiempo usando un modelo de voz incluido en la app.',
          },
          {
            type: 'plain-terms',
            text: 'Grabas o compartes una nota de voz con la app y lees una transcripción que puedes buscar, editar y compartir; según el creador, no hace falta cuenta y no se sube nada.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.3 se actualizó el 5 de diciembre de 2026 según la consulta a la App Store, y la app salió por primera vez el 15 de octubre de 2026; no se aplica aviso de proyecto inactivo.',
          'Modelos: NVIDIA Parakeet (25 idiomas) integrado; cinco modelos Whisper opcionales (más de 100 idiomas) con Pro.',
          'Límites: Free se limita a 10 transcripciones nuevas al mes de 30 minutos cada una; sin etiquetas de hablante.',
          'Creador: trulyoffline; la política de privacidad no indica empresa, dirección ni país, por lo que no se muestra bandera de sede.',
          'Base: sitio web, política de privacidad y ficha de la App Store leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido ScribeKit. Las afirmaciones sobre precisión, velocidad y privacidad son del creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar ScribeKit',
        content: '**La página de inicio de ScribeKit destaca “Free”, pero el plan gratis tiene un tope y la app no etiqueta hablantes; comprueba ambas cosas antes de instalarla.**',
        items: [
          'Lo que la página de inicio no destaca: según el [sitio web](https://www.trulyoffline.app/scribekit), Free permite 10 transcripciones nuevas al mes de hasta 30 minutos, mientras que los modelos Whisper, las grabaciones de hasta 3 horas, las carpetas, los widgets y la exportación en ZIP requieren Pro; con un modelo Whisper activo el límite es de 90 minutos.',
          'Límite conocido: sus preguntas frecuentes dicen que ScribeKit no etiqueta hablantes y que solo importa audio, no vídeo.',
          'Ten cuidado: según su [política de privacidad](https://www.trulyoffline.app/scribekit/privacy), informes de fallos anónimos van a Sentry en Estados Unidos y un registro de compra anónimo va a RevenueCat; el creador afirma que el audio y las transcripciones no salen del dispositivo.',
          'Tamaño y dispositivos: la app ocupa aproximadamente medio gigabyte porque incluye el modelo de voz, y el sitio web y el texto de la App Store indican mínimos de dispositivo distintos (consulta los requisitos).',
          'Alternativas: [Whisper Notes](/es/power-local-llm/whisper-notes-review), con etiquetas de hablante según su reseña, [Aiko](/es/power-local-llm/aiko-review) o [LocalBrief](/es/power-local-llm/localbrief-review).',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado ScribeKit.',
      },
      overview: {
        id: 'what-is-scribekit',
        title: '¿Qué es ScribeKit?',
        content: [
          '**ScribeKit es una app de transcripción sin conexión para iPhone y iPad del desarrollador trulyoffline, construida en torno al modelo de voz Parakeet de NVIDIA.** Según el sitio web, grabas en la app, importas un archivo de audio o compartes una nota de voz con ella, y lees una transcripción con marcas de tiempo en la que tocar una línea reproduce el audio correspondiente.',
          'La App Store la clasifica en Productividad y su primera publicación fue el 15 de octubre de 2026. El sitio del desarrollador enumera otras dos apps, Nashi (chat de IA sin conexión) y Caravan (aventura a pie); esta reseña trata solo ScribeKit. La política de privacidad dice “ScribeKit is built by trulyoffline” y no indica entidad legal, dirección ni país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**ScribeKit se descarga desde la App Store; el sitio web enlaza a la misma ficha.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[ScribeKit en la App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            'Opción': 'Mac, Windows, Android',
            'Cómo conseguirla': 'No figura ninguna versión',
          },
        ],
        note: 'Versión revisada: 1.0.3, actualizada el 5 de diciembre de 2026 según la consulta a la App Store, la última actualización del proyecto en el momento de la comprobación. Descarga gratuita con compra Pro opcional dentro de la app; PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes coinciden en iOS 18 o posterior, pero difieren en el dispositivo más antiguo admitido.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'iOS 18 o posterior (sitio web y App Store)',
          },
          {
            Elemento: 'Dispositivos (sitio web)',
            'Qué dicen las fuentes': 'Cualquier iPhone o iPad con iOS 18, incluido el iPhone 11',
          },
          {
            Elemento: 'Dispositivos (texto de la App Store)',
            'Qué dicen las fuentes': 'iPhone 12 o posterior, o un iPad con chip A14, M1 o posterior',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'Aproximadamente medio gigabyte (el modelo de voz va dentro de la app); cada modelo Whisper es una descarga adicional',
          },
          {
            Elemento: 'Internet',
            'Qué dicen las fuentes': 'No hace falta para el modelo integrado; los modelos Whisper la necesitan una vez para descargarse',
          },
        ],
        note: 'Como las dos fuentes difieren, comprueba la línea de compatibilidad de la App Store para tu dispositivo antes de comprar Pro.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del sitio web, la política de privacidad o el texto de la App Store; nada se ha probado.**',
        ],
        items: [
          '**Entrada.** Graba en la app (hasta 30 minutos, 3 horas con Pro), importa audio desde Archivos o iCloud Drive, o compártelo desde Notas de voz; una Live Activity muestra el temporizador en la pantalla de bloqueo.',
          '**Transcripciones.** Líneas con marcas de tiempo que reproducen el audio correspondiente, además de edición, búsqueda en todas las transcripciones, copiar y compartir.',
          '**Modelos.** Parakeet (25 idiomas, detección automática) integrado; cinco modelos Whisper se ejecutan con WhisperKit para más de 100 idiomas con Pro.',
          '**Organización.** Favoritos, recientes y una papelera de 30 días; las carpetas, los widgets y la exportación de todas las transcripciones y audios requieren Pro.',
          '**No incluye.** Etiquetas de hablante, importación de vídeo ni versión para Mac, Windows o Android.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad (última actualización el 30 de noviembre de 2026), toda la transcripción ocurre en tu dispositivo y la app nunca sube el audio que grabas o importas.** Los modelos Whisper opcionales se descargan de Hugging Face, y esa petición no lleva datos de tus grabaciones.',
          'Lo que sí sale del dispositivo, según la misma política: informes de fallos, registros de sesión y mediciones de rendimiento anónimos van a Sentry y se almacenan en Estados Unidos, y RevenueCat recibe un identificador de instalación anónimo y el historial de compras de Pro. La política añade que el trabajo regulado involucra más de una app y aconseja consultar a un responsable de cumplimiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas con grabaciones cortas** que quieren texto de notas de voz o clases en el iPhone sin cuenta.',
          '**Usuarios atentos a la privacidad** que aceptan las declaraciones del creador sobre el procesamiento en el dispositivo y los informes de fallos anónimos.',
          '**Viajeros y usuarios sin conexión** que, según el creador, quieren un modelo integrado que funcione en modo avión.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** El creador no publica aquí cifras de errores y PromptQuorum no probó grabaciones.',
          '**Declaraciones de privacidad.** Las afirmaciones sobre el procesamiento en el dispositivo no se contrastaron con el tráfico de red de la app.',
          '**Calidad por idioma.** Los ejemplos del sitio para los 25 idiomas integrados solo nombran idiomas europeos.',
          '**Identidad del creador.** No se indican empresa, dirección ni país.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Modelo de precio',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Whisper Notes](/es/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de precio': 'Compra única (consulta su reseña)',
            'Diferencia clave': 'Transcripción sin conexión con etiquetas de hablante, según su reseña',
          },
          {
            App: '[Aiko](/es/power-local-llm/aiko-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de precio': 'Compra única (consulta su reseña)',
            'Diferencia clave': 'Transcripción Whisper en el dispositivo con compatibilidad con Atajos',
          },
          {
            App: '[LocalBrief](/es/power-local-llm/localbrief-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de precio': 'Inicio gratis, Pro de pago único (consulta su reseña)',
            'Diferencia clave': 'Grabadora de reuniones con resúmenes y búsqueda entre reuniones',
          },
        ],
        note: 'Los precios de la competencia cambian; confírmalos en la ficha de cada app. Ninguna se probó frente a ScribeKit.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis ScribeKit?',
            a: 'Según el creador, se descarga y usa gratis con 10 transcripciones nuevas al mes. Pro cuesta 1,99 $ al mes, 9,99 $ al año con 7 días de prueba o 19,99 $ de una vez, y los precios varían según el país. El sitio web muestra los precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.',
          },
          {
            q: '¿Qué idiomas admite ScribeKit?',
            a: 'El modelo Parakeet integrado cubre 25 idiomas con detección automática; el sitio cita como ejemplos inglés, alemán, francés, español, italiano, portugués, neerlandés, polaco, sueco, ruso y ucraniano. Los modelos Whisper con Pro lo amplían a más de 100 idiomas tras una descarga única.',
          },
          {
            q: '¿ScribeKit distingue quién habla?',
            a: 'No. Sus preguntas frecuentes dicen que no etiqueta hablantes; obtienes una sola transcripción con marcas de tiempo.',
          },
          {
            q: '¿Funciona ScribeKit sin internet?',
            a: 'Según el creador, el modelo integrado funciona en modo avión desde el primer inicio, y los modelos Whisper descargados también funcionan sin conexión. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Cuál es la última versión de ScribeKit?',
            a: 'La versión 1.0.3, actualizada el 5 de diciembre de 2026 según la consulta a la App Store, comprobada el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'ScribeKit es una app joven y de un solo propósito que, según su creador, mantiene el audio en el iPhone e incluye un modelo de voz. En contra, el plan gratis se limita a 10 transcripciones nuevas al mes, faltan las etiquetas de hablante, el sitio y la App Store discrepan sobre el dispositivo más antiguo admitido y ninguna afirmación de privacidad o precisión se probó aquí. Pruébala primero con el plan gratis en una grabación corta.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de ScribeKit](https://www.trulyoffline.app/scribekit) — funciones, precios y preguntas frecuentes, leído el 26 de diciembre de 2026.',
          '[Política de privacidad de ScribeKit](https://www.trulyoffline.app/scribekit/privacy) — última actualización el 30 de noviembre de 2026.',
          '[ScribeKit en la App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — descripción, versión 1.0.3 y notas de la versión.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — transcripción sin conexión para iPhone y Mac con etiquetas de hablante.',
          '[Reseña de Aiko](/es/power-local-llm/aiko-review) — transcripción Whisper en el dispositivo para equipos Apple.',
          '[Reseña de LocalBrief](/es/power-local-llm/localbrief-review) — una grabadora de reuniones sin conexión para iPhone, iPad y Mac.',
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
    title: 'Avis sur ScribeKit : limites de l’offre gratuite, pas de locuteurs identifiés',
    seoTitle: 'ScribeKit : limites de l’offre gratuite, pas de locuteurs',
    intro: 'ScribeKit est une application pour iPhone et iPad qui, selon son éditeur, transcrit les enregistrements sur l’appareil, sans envoi de fichiers ni compte. Cet avis reprend son site, sa politique de confidentialité et sa fiche App Store, consultés le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'ScribeKit transcrit sur iPhone sans envoi, mais l’offre gratuite se limite à 10 nouvelles transcriptions par mois et n’identifie pas les locuteurs.',
    twitterDescription: 'ScribeKit transcrit sur iPhone sans envoi, mais l’offre gratuite se limite à 10 nouvelles transcriptions par mois et n’identifie pas les locuteurs.',
    audience: 'Les personnes qui veulent savoir ce que couvre l’offre gratuite de ScribeKit, quels modèles et langues elle utilise, ce qui quitte l’appareil et ce que ses sources laissent sans confirmation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis ScribeKit',
    targetKeywords: [
      'avis scribekit',
      'scribekit offline transcribe',
      'application scribekit',
      'trulyoffline scribekit',
      'prix scribekit pro',
      'scribekit locuteurs',
      'transcription hors ligne iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit (version 1.0.3, mise à jour le 5 décembre 2026) est une application gratuite pour iPhone et iPad qui transcrit l’audio avec un modèle vocal intégré, mais son offre gratuite se limite à 10 nouvelles transcriptions par mois et, selon sa FAQ, elle n’identifie pas les locuteurs.** Selon son éditeur, l’audio ne quitte jamais l’appareil ; la formule Pro, facultative, ajoute des modèles Whisper, des enregistrements plus longs et des dossiers.',
    quickAnswerTop: {
      fr: {
        question: 'Que couvre l’offre gratuite de ScribeKit ?',
        answer: 'Selon l’éditeur, Free permet 10 nouvelles transcriptions par mois, de 30 minutes maximum chacune, dans les 25 langues du modèle Parakeet intégré, sans compte ni publicité. Les modèles Whisper, les enregistrements jusqu’à 3 heures, les dossiers, les widgets et l’export ZIP nécessitent Pro.',
        bullets: [
          'Plateformes : iPhone et iPad sous iOS 18 ou plus récent ; aucune version Mac, Windows ou Android n’est indiquée.',
          'Modèles : NVIDIA Parakeet est intégré ; Pro ajoute cinq modèles Whisper téléchargeables.',
          'Locuteurs : selon la FAQ de l’éditeur, ScribeKit n’identifie pas les locuteurs.',
          'Audio seulement : import de fichiers audio, pas de vidéo.',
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
        label: 'Avant d’installer ScribeKit',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que ScribeKit ?',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKit est une application pour iPhone et iPad qui transforme des enregistrements et des fichiers audio en texte horodaté grâce à un modèle vocal inclus dans l’application.',
          },
          {
            type: 'plain-terms',
            text: 'Vous enregistrez ou partagez une note vocale vers l’application et vous lisez une transcription que vous pouvez rechercher, modifier et partager ; selon l’éditeur, aucun compte n’est requis et rien n’est envoyé.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.3 a été mise à jour le 5 décembre 2026 selon la requête App Store, et l’application est sortie le 15 octobre 2026 ; aucun avertissement de projet inactif ne s’applique.',
          'Modèles : NVIDIA Parakeet (25 langues) intégré ; cinq modèles Whisper facultatifs (plus de 100 langues) avec Pro.',
          'Limites : Free est plafonné à 10 nouvelles transcriptions par mois de 30 minutes chacune ; pas d’identification des locuteurs.',
          'Éditeur : trulyoffline ; la politique de confidentialité n’indique ni société, ni adresse, ni pays, donc aucun drapeau de siège n’est affiché.',
          'Base : site, politique de confidentialité et fiche App Store consultés le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré ScribeKit. Les affirmations sur la précision, la vitesse et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer ScribeKit',
        content: '**La page d’accueil de ScribeKit met en avant « Free », mais l’offre gratuite est plafonnée et l’application n’identifie pas les locuteurs ; vérifiez les deux avant de l’installer.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : selon le [site](https://www.trulyoffline.app/scribekit), Free permet 10 nouvelles transcriptions par mois de 30 minutes maximum, tandis que les modèles Whisper, les enregistrements jusqu’à 3 heures, les dossiers, les widgets et l’export ZIP nécessitent Pro ; avec un modèle Whisper actif, la limite est de 90 minutes.',
          'Limite connue : sa FAQ indique que ScribeKit n’identifie pas les locuteurs et n’importe que de l’audio, pas de vidéo.',
          'À noter : selon sa [politique de confidentialité](https://www.trulyoffline.app/scribekit/privacy), des rapports de plantage anonymes vont à Sentry aux États-Unis et un enregistrement d’achat anonyme à RevenueCat ; l’éditeur affirme que l’audio et les transcriptions ne quittent pas l’appareil.',
          'Taille et appareils : l’application pèse environ un demi-gigaoctet car le modèle vocal est inclus, et le site et le texte de l’App Store indiquent des appareils minimaux différents (voir la configuration requise).',
          'Alternatives : [Whisper Notes](/fr/power-local-llm/whisper-notes-review), avec identification des locuteurs selon sa fiche, [Aiko](/fr/power-local-llm/aiko-review) ou [LocalBrief](/fr/power-local-llm/localbrief-review).',
        ],
        note: 'Consulté le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé ScribeKit.',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'Qu’est-ce que ScribeKit ?',
        content: [
          '**ScribeKit est une application de transcription hors ligne pour iPhone et iPad, éditée par trulyoffline et construite autour du modèle vocal Parakeet de NVIDIA.** Selon le site, vous enregistrez dans l’application, importez un fichier audio ou partagez une note vocale vers elle, puis lisez une transcription horodatée où toucher une ligne lit l’audio correspondant.',
          'L’App Store la classe dans Productivité, avec une première sortie le 15 octobre 2026. Le site de l’éditeur présente deux autres applications, Nashi (chat IA hors ligne) et Caravan (aventure à pied) ; cet avis ne traite que ScribeKit. La politique de confidentialité indique « ScribeKit is built by trulyoffline » sans nommer d’entité juridique, d’adresse ni de pays.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**ScribeKit se télécharge depuis l’App Store ; le site renvoie vers la même fiche.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[ScribeKit sur l’App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            Option: 'Mac, Windows, Android',
            'Comment l’obtenir': 'Aucune version indiquée',
          },
        ],
        note: 'Version examinée : 1.0.3, mise à jour le 5 décembre 2026 selon la requête App Store, soit la dernière mise à jour amont au moment de la vérification. Téléchargement gratuit avec achat Pro facultatif dans l’application ; PromptQuorum n’a pas installé l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources s’accordent sur iOS 18 ou plus récent, mais diffèrent sur l’appareil le plus ancien pris en charge.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS 18 ou plus récent (site et App Store)',
          },
          {
            'Élément': 'Appareils (site)',
            'Ce que disent les sources': 'Tout iPhone ou iPad sous iOS 18, y compris l’iPhone 11',
          },
          {
            'Élément': 'Appareils (texte de l’App Store)',
            'Ce que disent les sources': 'iPhone 12 ou plus récent, ou iPad avec puce A14, M1 ou plus récente',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'Environ un demi-gigaoctet (le modèle vocal est dans l’application) ; chaque modèle Whisper est un téléchargement supplémentaire',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Inutile pour le modèle intégré ; les modèles Whisper en ont besoin une fois pour le téléchargement',
          },
        ],
        note: 'Les deux sources divergeant, vérifiez la ligne de compatibilité de l’App Store pour votre appareil avant d’acheter Pro.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, de la politique de confidentialité ou du texte de l’App Store ; rien n’a été testé.**',
        ],
        items: [
          '**Entrée.** Enregistrer dans l’application (jusqu’à 30 minutes, 3 heures avec Pro), importer de l’audio depuis Fichiers ou iCloud Drive, ou partager depuis Dictaphone ; une Live Activity affiche le minuteur sur l’écran verrouillé.',
          '**Transcriptions.** Lignes horodatées qui lisent l’audio correspondant, avec modification, recherche dans toutes les transcriptions, copie et partage.',
          '**Modèles.** Parakeet (25 langues, détection automatique) intégré ; cinq modèles Whisper fonctionnent avec WhisperKit pour plus de 100 langues avec Pro.',
          '**Organisation.** Favoris, récents et corbeille de 30 jours ; les dossiers, les widgets et l’export de toutes les transcriptions et de l’audio nécessitent Pro.',
          '**Non proposé.** Identification des locuteurs, import vidéo et version Mac, Windows ou Android.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité (dernière mise à jour le 30 novembre 2026), toute la transcription a lieu sur votre appareil et l’audio enregistré ou importé n’est jamais envoyé par l’application.** Les modèles Whisper facultatifs sont téléchargés depuis Hugging Face, et cette requête ne contient aucune donnée d’enregistrement.',
          'Ce qui quitte l’appareil, selon la même politique : des rapports de plantage, enregistrements de session et mesures de performance anonymes vont à Sentry et sont stockés aux États-Unis, et RevenueCat reçoit un identifiant d’installation anonyme et l’historique d’achat pour Pro. La politique ajoute que le travail réglementé implique plus d’une application et conseille de consulter un responsable conformité.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes avec des enregistrements courts** qui veulent du texte à partir de notes vocales ou de cours sur iPhone, sans compte.',
          '**Les utilisateurs soucieux de confidentialité** qui acceptent les déclarations de l’éditeur sur le traitement sur l’appareil et les rapports de plantage anonymes.',
          '**Les voyageurs et utilisateurs hors ligne** qui, selon l’éditeur, veulent un modèle intégré fonctionnant en mode avion.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** L’éditeur ne publie pas ici de taux d’erreur et PromptQuorum n’a testé aucun enregistrement.',
          '**Déclarations de confidentialité.** Les affirmations de traitement sur l’appareil n’ont pas été vérifiées sur le trafic réseau de l’application.',
          '**Qualité par langue.** Les exemples du site pour les 25 langues intégrées ne citent que des langues européennes.',
          '**Identité de l’éditeur.** Aucune société, adresse ni pays n’est indiqué.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Modèle de prix',
          'Différence clé',
        ],
        rows: [
          {
            App: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Modèle de prix': 'Achat unique (voir sa fiche)',
            'Différence clé': 'Transcription hors ligne avec identification des locuteurs, selon sa fiche',
          },
          {
            App: '[Aiko](/fr/power-local-llm/aiko-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Modèle de prix': 'Achat unique (voir sa fiche)',
            'Différence clé': 'Transcription Whisper sur l’appareil avec prise en charge de Raccourcis',
          },
          {
            App: '[LocalBrief](/fr/power-local-llm/localbrief-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Modèle de prix': 'Départ gratuit, Pro à achat unique (voir sa fiche)',
            'Différence clé': 'Enregistreur de réunions avec synthèses et recherche entre réunions',
          },
        ],
        note: 'Les prix des concurrents changent ; vérifiez-les sur la fiche de chaque application. Aucune n’a été testée face à ScribeKit.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'ScribeKit est-il gratuit ?',
            a: 'Selon l’éditeur, l’application se télécharge et s’utilise gratuitement avec 10 nouvelles transcriptions par mois. Pro coûte 1,99 $ par mois, 9,99 $ par an avec 7 jours d’essai, ou 19,99 $ en une fois, et les prix varient selon le pays. Le site affiche les prix en dollars américains. Prix en dollars US ; les prix en France peuvent varier.',
          },
          {
            q: 'Quelles langues ScribeKit prend-il en charge ?',
            a: 'Le modèle Parakeet intégré couvre 25 langues avec détection automatique ; le site cite en exemples l’anglais, l’allemand, le français, l’espagnol, l’italien, le portugais, le néerlandais, le polonais, le suédois, le russe et l’ukrainien. Les modèles Whisper avec Pro étendent la prise en charge à plus de 100 langues après un téléchargement unique.',
          },
          {
            q: 'ScribeKit sait-il qui parle ?',
            a: 'Non. Sa FAQ indique qu’il n’identifie pas les locuteurs ; vous obtenez une seule transcription horodatée.',
          },
          {
            q: 'ScribeKit fonctionne-t-il sans internet ?',
            a: 'Selon l’éditeur, le modèle intégré fonctionne en mode avion dès le premier lancement, et les modèles Whisper téléchargés fonctionnent aussi hors ligne. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Quelle est la dernière version de ScribeKit ?',
            a: 'La version 1.0.3, mise à jour le 5 décembre 2026 selon la requête App Store, vérifiée le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ScribeKit est une application jeune et à usage unique qui, selon son éditeur, garde l’audio sur l’iPhone et embarque un modèle vocal. En contrepartie, l’offre gratuite se limite à 10 nouvelles transcriptions par mois, l’identification des locuteurs manque, le site et l’App Store divergent sur l’appareil le plus ancien pris en charge, et aucune affirmation de confidentialité ou de précision n’a été testée ici. Essayez-la d’abord avec l’offre gratuite sur un enregistrement court.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de ScribeKit](https://www.trulyoffline.app/scribekit) — fonctions, prix et FAQ, consultés le 26 décembre 2026.',
          '[Politique de confidentialité de ScribeKit](https://www.trulyoffline.app/scribekit/privacy) — dernière mise à jour le 30 novembre 2026.',
          '[ScribeKit sur l’App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — description, version 1.0.3 et notes de version.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Whisper Notes](/fr/power-local-llm/whisper-notes-review) — transcription hors ligne pour iPhone et Mac avec identification des locuteurs.',
          '[Avis sur Aiko](/fr/power-local-llm/aiko-review) — transcription Whisper sur l’appareil pour les appareils Apple.',
          '[Avis sur LocalBrief](/fr/power-local-llm/localbrief-review) — un enregistreur de réunions hors ligne pour iPhone, iPad et Mac.',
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
    title: 'ScribeKitレビュー：無料枠の上限と話者ラベルなし',
    seoTitle: 'ScribeKitレビュー：無料枠の上限と話者ラベルなし',
    intro: 'ScribeKitはiPhoneとiPad向けのアプリで、開発元によれば録音を端末内で文字起こしし、アップロードもアカウントも不要です。このレビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeの掲載内容に基づきます。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'ScribeKitはiPhoneでアップロードなしに文字起こしできますが、無料は月10件まで、話者ラベルはなし。モデル、対応言語、料金、プライバシーを解説します。',
    twitterDescription: 'ScribeKitはiPhoneでアップロードなしに文字起こしできますが、無料は月10件まで、話者ラベルはなし。モデル、対応言語、料金、プライバシーを解説します。',
    audience: 'ScribeKitの無料枠で何ができるか、どのモデルと言語を使うか、端末の外に何が送られるか、情報源が未確認のままにしている点は何かを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ScribeKit レビュー',
    targetKeywords: [
      'scribekit レビュー',
      'scribekit offline transcribe',
      'scribekit アプリ',
      'trulyoffline scribekit',
      'scribekit pro 料金',
      'scribekit 話者',
      'iphone オフライン 文字起こし',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit（バージョン1.0.3、2026年12月5日更新）は、アプリに内蔵された音声認識モデルで音声を文字起こしする無料のiPhone・iPad向けアプリですが、無料枠は新規の文字起こしが月10件までで、FAQによれば話者ラベルは付きません。** 開発元によれば音声は端末の外に出ません。任意のProにすると、Whisperモデル、長い録音、フォルダが加わります。',
    quickAnswerTop: {
      ja: {
        question: 'ScribeKitの無料枠では何ができますか？',
        answer: '開発元によれば、Freeでは1件あたり最大30分の文字起こしを月10件まで、内蔵Parakeetモデルの25言語で、アカウントや広告なしで利用できます。Whisperモデル、最長3時間の録音、フォルダ、ウィジェット、ZIP書き出しにはProが必要です。',
        bullets: [
          '対応機種：iOS 18以降のiPhoneとiPad。Mac、Windows、Android版は掲載されていません。',
          'モデル：NVIDIA Parakeetを内蔵。Proでは5つのWhisperモデルをダウンロードできます。',
          '話者：開発元のFAQによれば、ScribeKitは話者を区別しません。',
          '音声のみ：音声ファイルは取り込めますが、動画は取り込めません。',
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
        label: 'ScribeKitをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'ScribeKitとは？',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKitは、アプリに同梱された音声認識モデルで録音や音声ファイルをタイムスタンプ付きのテキストに変換するiPhone・iPad向けアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリで録音するか、ボイスメモを共有すると、検索・編集・共有できる文字起こしが表示されます。開発元によれば、アカウントは不要で何もアップロードされません。',
          },
        ],
        items: [
          '保守状況：App Storeの照会ではバージョン1.0.3が2026年12月5日に更新され、初回公開は2026年10月15日です。放置プロジェクトの警告は該当しません。',
          'モデル：NVIDIA Parakeet（25言語）を内蔵。Proでは5つの任意のWhisperモデル（100以上の言語）が使えます。',
          '制限：Freeは新規の文字起こしが月10件、1件30分まで。話者ラベルはなし。',
          '開発元：trulyoffline。プライバシーポリシーに会社名・住所・国の記載がないため、本社所在地の国旗は表示しません。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeの掲載内容。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはScribeKitをインストール、実行、計測していません。精度、速度、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ScribeKitをインストールする前に',
        content: '**ScribeKitのトップページは「Free」を前面に出していますが、無料枠には上限があり、話者ラベルもありません。インストール前に両方を確認してください。**',
        items: [
          'トップページで強調されていない点：[公式サイト](https://www.trulyoffline.app/scribekit)によれば、Freeは1件30分までの新規文字起こしが月10件で、Whisperモデル、最長3時間の録音、フォルダ、ウィジェット、ZIP書き出しにはProが必要です。Whisperモデル使用中の上限は90分です。',
          '既知の制限：FAQによれば、ScribeKitは話者を区別せず、取り込めるのは音声のみで動画は対象外です。',
          '注意点：[プライバシーポリシー](https://www.trulyoffline.app/scribekit/privacy)によれば、匿名のクラッシュレポートが米国のSentryへ、匿名の購入記録がRevenueCatへ送られます。開発元は、音声と文字起こしが端末の外に出ないとしています。',
          'サイズと機種：音声認識モデルが同梱されているためアプリは約0.5GBで、公式サイトとApp Storeの説明では最低限の機種の記載が異なります（動作環境を参照）。',
          '代替：[Whisper Notes](/ja/power-local-llm/whisper-notes-review)（同レビューによれば話者ラベルあり）、[Aiko](/ja/power-local-llm/aiko-review)、[LocalBrief](/ja/power-local-llm/localbrief-review)。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはScribeKitをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'ScribeKitとは？',
        content: [
          '**ScribeKitは、開発者trulyofflineによるiPhone・iPad向けのオフライン文字起こしアプリで、NVIDIAの音声認識モデルParakeetを中心に作られています。** 公式サイトによれば、アプリ内で録音するか、音声ファイルを取り込むか、ボイスメモを共有すると、タイムスタンプ付きの文字起こしが表示され、行をタップすると該当部分の音声が再生されます。',
          'App Storeでは仕事効率化カテゴリで、初回公開は2026年10月15日です。開発元のサイトには、ほかにNashi（オフラインAIチャット）とCaravan（ウォーキングの冒険）が載っていますが、このレビューが扱うのはScribeKitだけです。プライバシーポリシーには「ScribeKit is built by trulyoffline」とあり、法人名・住所・国は記載されていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ScribeKitはApp Storeから入手します。公式サイトも同じ掲載ページにリンクしています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '入手方法': '[App StoreのScribeKit](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            '項目': 'Mac・Windows・Android',
            '入手方法': '掲載なし',
          },
        ],
        note: '確認したバージョン：1.0.3。App Storeの照会によれば2026年12月5日に更新されており、確認時点での最新の更新です。無料でダウンロードでき、アプリ内でProを任意購入できます。PromptQuorumはインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源はiOS 18以降で一致していますが、対応する最も古い機種の記載が異なります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'iOS 18以降（公式サイトとApp Store）',
          },
          {
            '項目': '機種（公式サイト）',
            '情報源の記載': 'iOS 18が動くiPhoneまたはiPad（iPhone 11を含む）',
          },
          {
            '項目': '機種（App Storeの説明）',
            '情報源の記載': 'iPhone 12以降、またはA14チップ、M1チップ以降のiPad',
          },
          {
            '項目': 'ストレージ',
            '情報源の記載': '約0.5GB（音声認識モデルがアプリ内に入っています）。Whisperモデルは1つごとに追加ダウンロードが必要',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': '内蔵モデルでは不要。Whisperモデルはダウンロード時に1回必要',
          },
        ],
        note: '情報源が食い違うため、Proを購入する前にApp Storeの互換性表示で自分の機種を確認してください。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、プライバシーポリシー、App Storeの説明に基づくもので、テストはしていません。**',
        ],
        items: [
          '**入力。** アプリ内で録音（30分まで、Proは3時間）、ファイルやiCloud Driveから音声を取り込み、またはボイスメモから共有。Live Activityでロック画面にタイマーが表示されます。',
          '**文字起こし。** タイムスタンプ付きの行をタップすると該当の音声が再生され、編集、全文字起こしの検索、コピー、共有ができます。',
          '**モデル。** Parakeet（25言語、自動検出）を内蔵。ProではWhisperモデル5種がWhisperKitで動作し、100以上の言語に対応します。',
          '**整理。** お気に入り、最近、30日間のごみ箱。フォルダ、ウィジェット、全文字起こしと音声の書き出しにはProが必要です。',
          '**非対応。** 話者ラベル、動画の取り込み、Mac・Windows・Android版。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシー（2026年11月30日最終更新）によれば、文字起こしはすべて端末上で行われ、録音または取り込んだ音声がアプリからアップロードされることはありません。** 任意のWhisperモデルはHugging Faceからダウンロードされ、そのリクエストに録音データは含まれません。',
          '同じポリシーによれば、端末の外に出るのは次のものです。匿名のクラッシュレポート、セッション記録、パフォーマンス計測はSentryに送られ米国に保存されます。RevenueCatはProのために匿名のインストール識別子と購入履歴を受け取ります。ポリシーは、規制対象の業務ではアプリ1つでは足りないとして、コンプライアンス担当者への相談を勧めています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**短い録音が中心の方**：アカウントなしで、iPhoneのボイスメモや講義をテキスト化したい方。',
          '**プライバシーを重視する方**：端末内処理に関する開発元の説明と匿名のクラッシュレポートを許容できる方。',
          '**出張や機内などオフラインで使う方**：開発元によれば機内モードで動く内蔵モデルを求める方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** 開発元はここで誤り率を公表しておらず、PromptQuorumも録音を試していません。',
          '**プライバシーに関する説明。** 端末内処理の主張は、アプリのネットワーク通信では確認していません。',
          '**言語ごとの品質。** 内蔵25言語の例として公式サイトが挙げているのはヨーロッパの言語だけで、日本語は例に含まれていません。日本語の精度は無料枠の短い録音で先に試してください。',
          '**開発元の素性。** 会社名、住所、国の記載がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '料金体系',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '料金体系': '買い切り（同レビュー参照）',
            '主な違い': '同レビューによれば話者ラベル付きのオフライン文字起こし',
          },
          {
            'アプリ': '[Aiko](/ja/power-local-llm/aiko-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '料金体系': '買い切り（同レビュー参照）',
            '主な違い': 'ショートカット対応の端末内Whisper文字起こし',
          },
          {
            'アプリ': '[LocalBrief](/ja/power-local-llm/localbrief-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '料金体系': '無料で開始、Proは買い切り（同レビュー参照）',
            '主な違い': '要約と会議横断検索を備えた会議レコーダー',
          },
        ],
        note: '競合の料金は変わります。各アプリの掲載ページで確認してください。ScribeKitとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ScribeKitは無料ですか？',
            a: '開発元によれば、ダウンロードと利用は無料で、新規の文字起こしは月10件までです。Proは月額1.99ドル、年額9.99ドル（7日間の無料体験付き）、買い切り19.99ドルで、価格は国によって異なります。公式サイトは価格を米ドルで表示しています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
          {
            q: 'ScribeKitはどの言語に対応していますか？',
            a: '内蔵のParakeetモデルは自動検出で25言語に対応します。公式サイトは例として英語、ドイツ語、フランス語、スペイン語、イタリア語、ポルトガル語、オランダ語、ポーランド語、スウェーデン語、ロシア語、ウクライナ語を挙げており、日本語は例に含まれていません。ProのWhisperモデルは、1回のダウンロード後に100以上の言語へ広がります。',
          },
          {
            q: 'ScribeKitは誰が話しているか判別できますか？',
            a: 'いいえ。FAQによれば話者ラベルは付かず、タイムスタンプ付きの文字起こしが1本得られます。',
          },
          {
            q: 'ScribeKitはインターネットなしで使えますか？',
            a: '開発元によれば、内蔵モデルは初回起動から機内モードで動き、ダウンロード済みのWhisperモデルもオフラインで動きます。PromptQuorumは検証していません。',
          },
          {
            q: 'ScribeKitの最新バージョンは？',
            a: 'App Storeの照会によれば、2026年12月5日更新のバージョン1.0.3です（2026年12月26日確認）。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'ScribeKitは目的が1つに絞られた新しいアプリで、開発元によれば音声をiPhoneの中にとどめ、音声認識モデルを同梱しています。一方で、無料枠は新規の文字起こしが月10件まで、話者ラベルはなく、公式サイトとApp Storeで対応する最も古い機種の記載が異なり、プライバシーや精度に関する主張はここでは検証していません。まず無料枠で短い録音を試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[ScribeKit公式サイト](https://www.trulyoffline.app/scribekit) — 機能、料金、FAQ。2026年12月26日確認。',
          '[ScribeKitプライバシーポリシー](https://www.trulyoffline.app/scribekit/privacy) — 2026年11月30日最終更新。',
          '[App StoreのScribeKit](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — 説明、バージョン1.0.3、リリースノート。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — 話者ラベル付きのiPhone・Mac向けオフライン文字起こし。',
          '[Aikoレビュー](/ja/power-local-llm/aiko-review) — Apple製品向けの端末内Whisper文字起こし。',
          '[LocalBriefレビュー](/ja/power-local-llm/localbrief-review) — iPhone、iPad、Mac向けのオフライン会議レコーダー。',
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
    title: 'Análise do ScribeKit: limites do plano grátis e sem identificação de falantes',
    seoTitle: 'Análise do ScribeKit: limites grátis, sem falantes',
    intro: 'O ScribeKit é um app para iPhone e iPad que, segundo o desenvolvedor, transcreve gravações no próprio aparelho, sem envio de arquivos e sem conta. Esta análise reflete o site, a política de privacidade e a página da App Store, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O ScribeKit transcreve no iPhone sem enviar áudio, mas o plano grátis dá 10 transcrições novas por mês e não identifica falantes. Modelos e idiomas.',
    twitterDescription: 'O ScribeKit transcreve no iPhone sem enviar áudio, mas o plano grátis dá 10 transcrições novas por mês e não identifica falantes. Modelos e idiomas.',
    audience: 'Pessoas que querem saber o que o plano grátis do ScribeKit cobre, quais modelos e idiomas ele usa, o que sai do aparelho e o que as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do ScribeKit',
    targetKeywords: [
      'análise scribekit',
      'scribekit offline transcribe',
      'app scribekit',
      'trulyoffline scribekit',
      'preço scribekit pro',
      'scribekit falantes',
      'transcrição offline iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**O ScribeKit (versão 1.0.3, atualizada em 5 de dezembro de 2026) é um app gratuito para iPhone e iPad que transcreve áudio com um modelo de voz embutido, mas o plano grátis permite apenas 10 transcrições novas por mês e, segundo o FAQ, o app não identifica os falantes.** Segundo o desenvolvedor, o áudio nunca sai do aparelho; o upgrade opcional Pro acrescenta modelos Whisper, gravações mais longas e pastas.',
    quickAnswerTop: {
      pt: {
        question: 'O que o plano grátis do ScribeKit cobre?',
        answer: 'Segundo o desenvolvedor, o Free permite 10 transcrições novas por mês de até 30 minutos cada, nos 25 idiomas do modelo Parakeet embutido, sem conta e sem anúncios. Modelos Whisper, gravações de até 3 horas, pastas, widgets e exportação em ZIP exigem o Pro.',
        bullets: [
          'Plataformas: iPhone e iPad com iOS 18 ou posterior; nenhuma versão para Mac, Windows ou Android é listada.',
          'Modelos: o NVIDIA Parakeet vem embutido; o Pro acrescenta cinco modelos Whisper baixáveis.',
          'Falantes: segundo o FAQ do desenvolvedor, o ScribeKit não identifica falantes.',
          'Somente áudio: importa arquivos de áudio, não vídeo.',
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
        label: 'Antes de instalar o ScribeKit',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o ScribeKit?',
        anchor: 'what-is-scribekit',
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
            text: 'O ScribeKit é um app para iPhone e iPad que transforma gravações e arquivos de áudio em texto com marcação de tempo, usando um modelo de voz incluído no app.',
          },
          {
            type: 'plain-terms',
            text: 'Você grava ou compartilha uma nota de voz com o app e lê uma transcrição que pode pesquisar, editar e compartilhar; segundo o desenvolvedor, não é preciso conta e nada é enviado.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.3 foi atualizada em 5 de dezembro de 2026 segundo a consulta à App Store, e o app foi lançado em 15 de outubro de 2026; nenhum aviso de projeto parado se aplica.',
          'Modelos: NVIDIA Parakeet (25 idiomas) embutido; cinco modelos Whisper opcionais (mais de 100 idiomas) com o Pro.',
          'Limites: o Free é limitado a 10 transcrições novas por mês de 30 minutos cada; sem identificação de falantes.',
          'Desenvolvedor: trulyoffline; a política de privacidade não informa empresa, endereço nem país, então não há bandeira de sede.',
          'Base: site, política de privacidade e página da App Store lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o ScribeKit. As afirmações sobre precisão, velocidade e privacidade são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o ScribeKit',
        content: '**A página inicial do ScribeKit destaca “Free”, mas o plano grátis tem limite e o app não identifica falantes; confira os dois pontos antes de instalar.**',
        items: [
          'O que a página inicial não destaca: segundo o [site](https://www.trulyoffline.app/scribekit), o Free permite 10 transcrições novas por mês de até 30 minutos, enquanto modelos Whisper, gravações de até 3 horas, pastas, widgets e exportação em ZIP exigem o Pro; com um modelo Whisper ativo, o limite é de 90 minutos.',
          'Limite conhecido: o FAQ diz que o ScribeKit não identifica falantes e importa só áudio, não vídeo.',
          'Cuidado: segundo a [política de privacidade](https://www.trulyoffline.app/scribekit/privacy), relatórios de falha anônimos vão para o Sentry nos Estados Unidos e um registro de compra anônimo vai para o RevenueCat; o desenvolvedor afirma que áudio e transcrições não saem do aparelho.',
          'Tamanho e aparelhos: o app tem cerca de meio gigabyte porque o modelo de voz vem dentro dele, e o site e o texto da App Store indicam aparelhos mínimos diferentes (veja os requisitos).',
          'Alternativas: [Whisper Notes](/pt/power-local-llm/whisper-notes-review), com identificação de falantes segundo a análise dele, [Aiko](/pt/power-local-llm/aiko-review) ou [LocalBrief](/pt/power-local-llm/localbrief-review).',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o ScribeKit.',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'O que é o ScribeKit?',
        content: [
          '**O ScribeKit é um app de transcrição offline para iPhone e iPad do desenvolvedor trulyoffline, construído em torno do modelo de voz Parakeet da NVIDIA.** Segundo o site, você grava no app, importa um arquivo de áudio ou compartilha uma nota de voz com ele e lê uma transcrição com marcação de tempo, em que tocar numa linha reproduz o áudio correspondente.',
          'A App Store o lista em Produtividade, com primeiro lançamento em 15 de outubro de 2026. O site do desenvolvedor mostra outros dois apps, Nashi (chat de IA offline) e Caravan (aventura a pé); esta análise trata apenas do ScribeKit. A política de privacidade diz “ScribeKit is built by trulyoffline” e não informa pessoa jurídica, endereço nem país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O ScribeKit é baixado pela App Store; o site aponta para a mesma página.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[ScribeKit na App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            'Opção': 'Mac, Windows, Android',
            'Como obter': 'Nenhuma versão listada',
          },
        ],
        note: 'Versão analisada: 1.0.3, atualizada em 5 de dezembro de 2026 segundo a consulta à App Store, a atualização mais recente do projeto na hora da checagem. Download gratuito com compra Pro opcional dentro do app; a PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes concordam em iOS 18 ou posterior, mas divergem sobre o aparelho mais antigo compatível.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'iOS 18 ou posterior (site e App Store)',
          },
          {
            Item: 'Aparelhos (site)',
            'O que as fontes dizem': 'Qualquer iPhone ou iPad com iOS 18, incluindo o iPhone 11',
          },
          {
            Item: 'Aparelhos (texto da App Store)',
            'O que as fontes dizem': 'iPhone 12 ou mais novo, ou iPad com chip A14, M1 ou mais novo',
          },
          {
            Item: 'Armazenamento',
            'O que as fontes dizem': 'Cerca de meio gigabyte (o modelo de voz está dentro do app); cada modelo Whisper é um download extra',
          },
          {
            Item: 'Internet',
            'O que as fontes dizem': 'Não é necessária para o modelo embutido; os modelos Whisper precisam dela uma vez para baixar',
          },
        ],
        note: 'Como as duas fontes divergem, confira a linha de compatibilidade da App Store para o seu aparelho antes de comprar o Pro.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site, da política de privacidade ou do texto da App Store; nada foi testado.**',
        ],
        items: [
          '**Entrada.** Gravar no app (até 30 minutos, 3 horas com o Pro), importar áudio de Arquivos ou do iCloud Drive, ou compartilhar de Gravações de Voz; uma Live Activity mostra o cronômetro na tela de bloqueio.',
          '**Transcrições.** Linhas com marcação de tempo que reproduzem o áudio correspondente, além de edição, busca em todas as transcrições, copiar e compartilhar.',
          '**Modelos.** Parakeet (25 idiomas, detecção automática) embutido; cinco modelos Whisper rodam com WhisperKit para mais de 100 idiomas com o Pro.',
          '**Organização.** Favoritos, recentes e uma lixeira de 30 dias; pastas, widgets e exportação de todas as transcrições e áudios exigem o Pro.',
          '**Não oferece.** Identificação de falantes, importação de vídeo e versão para Mac, Windows ou Android.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade (última atualização em 30 de novembro de 2026), toda a transcrição acontece no seu aparelho e o áudio gravado ou importado nunca é enviado pelo app.** Os modelos Whisper opcionais são baixados do Hugging Face, e essa requisição não leva dados das gravações.',
          'O que sai do aparelho, segundo a mesma política: relatórios de falha, registros de sessão e medições de desempenho anônimos vão para o Sentry e ficam armazenados nos Estados Unidos, e o RevenueCat recebe um identificador de instalação anônimo e o histórico de compras do Pro. A política acrescenta que trabalho regulado envolve mais de um app e aconselha consultar um responsável de conformidade.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas com gravações curtas** que querem texto de notas de voz ou aulas no iPhone, sem conta.',
          '**Usuários atentos à privacidade** que aceitam as declarações do desenvolvedor sobre o processamento no aparelho e os relatórios de falha anônimos.',
          '**Viajantes e usuários offline** que, segundo o desenvolvedor, querem um modelo embutido que funcione no modo avião.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O desenvolvedor não publica aqui taxas de erro e a PromptQuorum não testou gravações.',
          '**Declarações de privacidade.** As afirmações de processamento no aparelho não foram conferidas com o tráfego de rede do app.',
          '**Qualidade por idioma.** Os exemplos do site para os 25 idiomas embutidos citam apenas idiomas europeus.',
          '**Identidade do desenvolvedor.** Não há empresa, endereço nem país informados.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Modelo de preço',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de preço': 'Compra única (veja a análise dele)',
            'Diferença principal': 'Transcrição offline com identificação de falantes, segundo a análise dele',
          },
          {
            App: '[Aiko](/pt/power-local-llm/aiko-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de preço': 'Compra única (veja a análise dele)',
            'Diferença principal': 'Transcrição Whisper no aparelho com suporte a Atalhos',
          },
          {
            App: '[LocalBrief](/pt/power-local-llm/localbrief-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de preço': 'Início grátis, Pro em compra única (veja a análise dele)',
            'Diferença principal': 'Gravador de reuniões com resumos e busca entre reuniões',
          },
        ],
        note: 'Os preços dos concorrentes mudam; confirme na página de cada app. Nenhum foi testado contra o ScribeKit.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O ScribeKit é grátis?',
            a: 'Segundo o desenvolvedor, o app é gratuito para baixar e usar, com 10 transcrições novas por mês. O Pro custa US$ 1,99 por mês, US$ 9,99 por ano com 7 dias de teste ou US$ 19,99 uma única vez, e os preços variam por país. O site mostra os preços em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação.',
          },
          {
            q: 'Quais idiomas o ScribeKit aceita?',
            a: 'O modelo Parakeet embutido cobre 25 idiomas com detecção automática; o site cita como exemplos inglês, alemão, francês, espanhol, italiano, português, holandês, polonês, sueco, russo e ucraniano. Os modelos Whisper com o Pro ampliam isso para mais de 100 idiomas após um download único.',
          },
          {
            q: 'O ScribeKit sabe quem está falando?',
            a: 'Não. O FAQ diz que ele não identifica falantes; você recebe uma única transcrição com marcação de tempo.',
          },
          {
            q: 'O ScribeKit funciona sem internet?',
            a: 'Segundo o desenvolvedor, o modelo embutido funciona no modo avião desde a primeira abertura, e os modelos Whisper baixados também rodam offline. A PromptQuorum não testou isso.',
          },
          {
            q: 'Qual é a versão mais recente do ScribeKit?',
            a: 'A versão 1.0.3, atualizada em 5 de dezembro de 2026 segundo a consulta à App Store, conferida em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O ScribeKit é um app jovem e de propósito único que, segundo o desenvolvedor, mantém o áudio no iPhone e traz um modelo de voz embutido. Em contrapartida, o plano grátis se limita a 10 transcrições novas por mês, não há identificação de falantes, o site e a App Store divergem sobre o aparelho mais antigo compatível e nenhuma afirmação de privacidade ou precisão foi testada aqui. Experimente primeiro o plano grátis com uma gravação curta.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do ScribeKit](https://www.trulyoffline.app/scribekit) — recursos, preços e FAQ, lidos em 26 de dezembro de 2026.',
          '[Política de privacidade do ScribeKit](https://www.trulyoffline.app/scribekit/privacy) — última atualização em 30 de novembro de 2026.',
          '[ScribeKit na App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — descrição, versão 1.0.3 e notas da versão.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — transcrição offline para iPhone e Mac com identificação de falantes.',
          '[Análise do Aiko](/pt/power-local-llm/aiko-review) — transcrição Whisper no aparelho para dispositivos Apple.',
          '[Análise do LocalBrief](/pt/power-local-llm/localbrief-review) — um gravador de reuniões offline para iPhone, iPad e Mac.',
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
    title: 'مراجعة ScribeKit: حدود الخطة المجانية وغياب تمييز المتحدثين',
    seoTitle: 'مراجعة ScribeKit: حدود مجانية وبلا تمييز للمتحدثين',
    intro: 'ScribeKit تطبيق لأجهزة iPhone وiPad يفرّغ التسجيلات على الجهاز نفسه، بحسب مطوّره، دون رفع ملفات ودون حساب. تعتمد هذه المراجعة على موقعه وسياسة الخصوصية وصفحة App Store التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يفرّغ ScribeKit الصوت على iPhone دون رفعه، لكن الخطة المجانية تتيح 10 عمليات تفريغ جديدة شهريًا ولا تميّز المتحدثين. النماذج واللغات والأسعار.',
    twitterDescription: 'يفرّغ ScribeKit الصوت على iPhone دون رفعه، لكن الخطة المجانية تتيح 10 عمليات تفريغ جديدة شهريًا ولا تميّز المتحدثين. النماذج واللغات والأسعار.',
    audience: 'من يريد معرفة ما تغطيه الخطة المجانية في ScribeKit، وأي النماذج واللغات يستخدم، وما الذي يغادر الجهاز، وما الذي تركته المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة ScribeKit',
    targetKeywords: [
      'مراجعة scribekit',
      'scribekit offline transcribe',
      'تطبيق scribekit',
      'trulyoffline scribekit',
      'سعر scribekit pro',
      'scribekit المتحدثين',
      'التفريغ النصي دون اتصال iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit (الإصدار 1.0.3، حُدّث في 5 ديسمبر 2026) تطبيق مجاني لأجهزة iPhone وiPad يفرّغ الصوت بنموذج كلام مدمج فيه، لكن خطته المجانية تتيح 10 عمليات تفريغ جديدة شهريًا فقط وبحسب أسئلته الشائعة لا يميّز المتحدثين.** وبحسب مطوّره، لا يغادر الصوت الجهاز؛ وتضيف ترقية Pro الاختيارية نماذج Whisper وتسجيلات أطول ومجلدات.',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي تغطيه الخطة المجانية في ScribeKit؟',
        answer: 'بحسب المطوّر، تتيح Free عشر عمليات تفريغ جديدة شهريًا بمدة تصل إلى 30 دقيقة لكل منها، بلغات نموذج Parakeet المدمج الخمس والعشرين، دون حساب ودون إعلانات. أما نماذج Whisper وتسجيلات تصل إلى 3 ساعات والمجلدات والودجات والتصدير بصيغة ZIP فتتطلب Pro.',
        bullets: [
          'المنصات: iPhone وiPad بنظام iOS 18 أو أحدث؛ ولا يُذكر إصدار لأجهزة Mac أو Windows أو Android.',
          'النماذج: NVIDIA Parakeet مدمج؛ وتضيف Pro خمسة نماذج Whisper قابلة للتنزيل.',
          'المتحدثون: بحسب الأسئلة الشائعة لدى المطوّر، لا يميّز ScribeKit المتحدثين.',
          'الصوت فقط: يستورد ملفات صوتية لا فيديو.',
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
        label: 'قبل تثبيت ScribeKit',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو ScribeKit؟',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKit تطبيق لأجهزة iPhone وiPad يحوّل التسجيلات والملفات الصوتية إلى نص بعلامات زمنية باستخدام نموذج كلام مضمّن في التطبيق.',
          },
          {
            type: 'plain-terms',
            text: 'تسجّل أو تشارك مذكرة صوتية مع التطبيق وتقرأ نصًا يمكنك البحث فيه وتحريره ومشاركته؛ وبحسب المطوّر لا حاجة إلى حساب ولا يُرفع شيء.',
          },
        ],
        items: [
          'الصيانة: حُدّث الإصدار 1.0.3 في 5 ديسمبر 2026 بحسب استعلام App Store، وصدر التطبيق أول مرة في 15 أكتوبر 2026؛ فلا ينطبق تحذير المشروع المتوقف.',
          'النماذج: NVIDIA Parakeet (25 لغة) مدمج؛ وخمسة نماذج Whisper اختيارية (أكثر من 100 لغة) مع Pro.',
          'الحدود: Free محدودة بعشر عمليات تفريغ جديدة شهريًا بمدة 30 دقيقة لكل منها؛ ولا تمييز للمتحدثين.',
          'المطوّر: trulyoffline؛ لا تذكر سياسة الخصوصية شركة ولا عنوانًا ولا بلدًا، لذا لا يُعرض علم للمقر.',
          'الأساس: الموقع وسياسة الخصوصية وصفحة App Store التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق ScribeKit ولم تشغّله ولم تقِس أداءه. العبارات الواردة أدناه عن الدقة والسرعة والخصوصية هي من المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت ScribeKit',
        content: '**تبرز الصفحة الرئيسية لـ ScribeKit كلمة «Free»، لكن الخطة المجانية محدودة والتطبيق لا يميّز المتحدثين؛ فتحقق من الأمرين قبل التثبيت.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: بحسب [الموقع](https://www.trulyoffline.app/scribekit) تتيح Free عشر عمليات تفريغ جديدة شهريًا بمدة تصل إلى 30 دقيقة، بينما تتطلب نماذج Whisper وتسجيلات حتى 3 ساعات والمجلدات والودجات والتصدير بصيغة ZIP اشتراك Pro؛ ومع تفعيل نموذج Whisper يكون الحد 90 دقيقة.',
          'حد معروف: تقول أسئلته الشائعة إن ScribeKit لا يميّز المتحدثين ويستورد الصوت فقط لا الفيديو.',
          'تنبيه: بحسب [سياسة الخصوصية](https://www.trulyoffline.app/scribekit/privacy) تُرسل تقارير الأعطال المجهولة إلى Sentry في الولايات المتحدة ويُرسل سجل شراء مجهول إلى RevenueCat؛ ويقول المطوّر إن الصوت والنصوص لا تغادر الجهاز.',
          'الحجم والأجهزة: حجم التطبيق نحو نصف غيغابايت لأن نموذج الكلام مضمّن فيه، ويذكر الموقع ونص App Store حدين أدنى مختلفين للأجهزة (انظر المتطلبات).',
          'البدائل: [Whisper Notes](/ar/power-local-llm/whisper-notes-review) مع تمييز المتحدثين بحسب مراجعته، أو [Aiko](/ar/power-local-llm/aiko-review) أو [LocalBrief](/ar/power-local-llm/localbrief-review).',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق ScribeKit ولم تختبره.',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'ما هو ScribeKit؟',
        content: [
          '**ScribeKit تطبيق تفريغ نصي دون اتصال لأجهزة iPhone وiPad من المطوّر trulyoffline، مبني حول نموذج الكلام Parakeet من NVIDIA.** وبحسب الموقع تسجّل داخل التطبيق أو تستورد ملفًا صوتيًا أو تشارك مذكرة صوتية معه، ثم تقرأ نصًا بعلامات زمنية يشغّل فيه النقر على سطر المقطع الصوتي المقابل.',
          'يصنّفه App Store ضمن الإنتاجية، وكان إصداره الأول في 15 أكتوبر 2026. ويعرض موقع المطوّر تطبيقين آخرين هما Nashi (دردشة ذكاء اصطناعي دون اتصال) وCaravan (مغامرة مشي)؛ وتتناول هذه المراجعة ScribeKit وحده. وتقول سياسة الخصوصية «ScribeKit is built by trulyoffline» ولا تذكر كيانًا قانونيًا ولا عنوانًا ولا بلدًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل ScribeKit من App Store، ويشير الموقع إلى الصفحة نفسها.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[ScribeKit على App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            'الخيار': 'Mac وWindows وAndroid',
            'كيف تحصل عليه': 'لا يوجد إصدار مذكور',
          },
        ],
        note: 'الإصدار الذي رُوجع: 1.0.3، حُدّث في 5 ديسمبر 2026 بحسب استعلام App Store، وهو آخر تحديث من المصدر وقت الفحص. التنزيل مجاني مع شراء Pro اختياري داخل التطبيق؛ ولم تثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تتفق المصادر على iOS 18 أو أحدث، لكنها تختلف في أقدم جهاز مدعوم.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 18 أو أحدث (الموقع وApp Store)',
          },
          {
            'البند': 'الأجهزة (الموقع)',
            'ما تقوله المصادر': 'أي iPhone أو iPad يعمل بنظام iOS 18 بما فيه iPhone 11',
          },
          {
            'البند': 'الأجهزة (نص App Store)',
            'ما تقوله المصادر': 'iPhone 12 أو أحدث، أو iPad بمعالج A14 أو M1 أو أحدث',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'نحو نصف غيغابايت (نموذج الكلام داخل التطبيق)؛ وكل نموذج Whisper تنزيل إضافي',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'غير لازم للنموذج المدمج؛ وتحتاجه نماذج Whisper مرة واحدة للتنزيل',
          },
        ],
        note: 'لأن المصدرين يختلفان، تحقق من سطر التوافق في App Store لجهازك قبل شراء Pro.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من الموقع أو سياسة الخصوصية أو نص App Store، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**الإدخال.** التسجيل داخل التطبيق (حتى 30 دقيقة، و3 ساعات مع Pro)، أو استيراد الصوت من الملفات أو iCloud Drive، أو المشاركة من المذكرات الصوتية؛ ويعرض Live Activity المؤقّت على شاشة القفل.',
          '**النصوص.** أسطر بعلامات زمنية تشغّل الصوت المقابل، مع التحرير والبحث في كل النصوص والنسخ والمشاركة.',
          '**النماذج.** Parakeet (25 لغة، كشف تلقائي) مدمج؛ وخمسة نماذج Whisper تعمل عبر WhisperKit لأكثر من 100 لغة مع Pro.',
          '**التنظيم.** المفضلة والأحدث وسلة محذوفات لمدة 30 يومًا؛ أما المجلدات والودجات وتصدير كل النصوص والصوت فتتطلب Pro.',
          '**غير متوفر.** تمييز المتحدثين واستيراد الفيديو وإصدارات Mac أو Windows أو Android.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية (آخر تحديث 30 نوفمبر 2026) يتم كل التفريغ على جهازك ولا يرفع التطبيق الصوت الذي تسجّله أو تستورده.** وتُنزَّل نماذج Whisper الاختيارية من Hugging Face، ولا يحمل هذا الطلب أي بيانات من تسجيلاتك.',
          'أما ما يغادر الجهاز بحسب السياسة نفسها: تقارير الأعطال وسجلات الجلسات وقياسات الأداء المجهولة تُرسل إلى Sentry وتُخزَّن في الولايات المتحدة، ويتلقى RevenueCat معرّف تثبيت مجهولًا وسجل المشتريات لخدمة Pro. وتضيف السياسة أن العمل الخاضع للتنظيم يشمل أكثر من تطبيق واحد، وتنصح باستشارة مسؤول الامتثال.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه عبارات المطوّر وليست نتائج تدقيق. ولم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب التسجيلات القصيرة** الذين يريدون نصًا من مذكرات صوتية أو محاضرات على iPhone دون حساب.',
          '**المهتمون بالخصوصية** الذين يقبلون عبارات المطوّر عن المعالجة على الجهاز وتقارير الأعطال المجهولة.',
          '**المسافرون ومستخدمو الوضع دون اتصال** الذين يريدون، بحسب المطوّر، نموذجًا مدمجًا يعمل في وضع الطيران.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا ينشر المطوّر هنا معدلات أخطاء، ولم تجرّب PromptQuorum أي تسجيل.',
          '**عبارات الخصوصية.** لم يُتحقق من ادعاءات المعالجة على الجهاز عبر حركة شبكة التطبيق.',
          '**جودة كل لغة.** الأمثلة التي يذكرها الموقع للغات الخمس والعشرين المدمجة أوروبية فقط.',
          '**هوية المطوّر.** لا تُذكر شركة ولا عنوان ولا بلد.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'نموذج السعر',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Whisper Notes](/ar/power-local-llm/whisper-notes-review)',
            'المنصات': 'iPhone وiPad وMac',
            'نموذج السعر': 'شراء لمرة واحدة (انظر مراجعته)',
            'الفرق الرئيسي': 'تفريغ دون اتصال مع تمييز المتحدثين بحسب مراجعته',
          },
          {
            'التطبيق': '[Aiko](/ar/power-local-llm/aiko-review)',
            'المنصات': 'iPhone وiPad وMac',
            'نموذج السعر': 'شراء لمرة واحدة (انظر مراجعته)',
            'الفرق الرئيسي': 'تفريغ Whisper على الجهاز مع دعم الاختصارات',
          },
          {
            'التطبيق': '[LocalBrief](/ar/power-local-llm/localbrief-review)',
            'المنصات': 'iPhone وiPad وMac',
            'نموذج السعر': 'بداية مجانية وPro بشراء لمرة واحدة (انظر مراجعته)',
            'الفرق الرئيسي': 'مسجّل اجتماعات مع ملخصات وبحث عبر الاجتماعات',
          },
        ],
        note: 'أسعار المنافسين تتغير؛ تأكد منها في صفحة كل تطبيق. ولم يُختبر أي منها مقابل ScribeKit.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ScribeKit مجاني؟',
            a: 'بحسب المطوّر، التنزيل والاستخدام مجانيان مع 10 عمليات تفريغ جديدة شهريًا. وتكلّف Pro ‏1.99 دولارًا شهريًا أو 9.99 دولارًا سنويًا مع تجربة 7 أيام أو 19.99 دولارًا لمرة واحدة، وتختلف الأسعار حسب البلد. ويعرض الموقع الأسعار بالدولار الأمريكي.',
          },
          {
            q: 'ما اللغات التي يدعمها ScribeKit؟',
            a: 'يغطي نموذج Parakeet المدمج 25 لغة مع كشف تلقائي؛ ويذكر الموقع أمثلة منها الإنجليزية والألمانية والفرنسية والإسبانية والإيطالية والبرتغالية والهولندية والبولندية والسويدية والروسية والأوكرانية. وتوسّع نماذج Whisper مع Pro ذلك إلى أكثر من 100 لغة بعد تنزيل لمرة واحدة.',
          },
          {
            q: 'هل يعرف ScribeKit من يتحدث؟',
            a: 'لا. تقول أسئلته الشائعة إنه لا يميّز المتحدثين؛ وتحصل على نص واحد بعلامات زمنية.',
          },
          {
            q: 'هل يعمل ScribeKit دون إنترنت؟',
            a: 'بحسب المطوّر يعمل النموذج المدمج في وضع الطيران منذ أول تشغيل، وتعمل نماذج Whisper التي نُزّلت دون اتصال أيضًا. ولم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'ما أحدث إصدار من ScribeKit؟',
            a: 'الإصدار 1.0.3 الذي حُدّث في 5 ديسمبر 2026 بحسب استعلام App Store، وقد فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'ScribeKit تطبيق حديث بغرض واحد، يُبقي الصوت على iPhone بحسب مطوّره ويضم نموذج كلام مدمجًا. في المقابل، الخطة المجانية محدودة بعشر عمليات تفريغ جديدة شهريًا، ولا يوجد تمييز للمتحدثين، ويختلف الموقع وApp Store في أقدم جهاز مدعوم، ولم يُختبر هنا أي من ادعاءات الخصوصية أو الدقة. جرّبه أولًا بالخطة المجانية على تسجيل قصير.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع ScribeKit](https://www.trulyoffline.app/scribekit) — الميزات والأسعار والأسئلة الشائعة، قُرئت في 26 ديسمبر 2026.',
          '[سياسة خصوصية ScribeKit](https://www.trulyoffline.app/scribekit/privacy) — آخر تحديث 30 نوفمبر 2026.',
          '[ScribeKit على App Store](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — الوصف والإصدار 1.0.3 وملاحظات الإصدار.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تفريغ دون اتصال لأجهزة iPhone وMac مع تمييز المتحدثين.',
          '[مراجعة Aiko](/ar/power-local-llm/aiko-review) — تفريغ Whisper على الجهاز لأجهزة Apple.',
          '[مراجعة LocalBrief](/ar/power-local-llm/localbrief-review) — مسجّل اجتماعات دون اتصال لأجهزة iPhone وiPad وMac.',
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
    title: 'ScribeKit 点评：免费版有额度上限，不区分说话人',
    seoTitle: 'ScribeKit 点评：免费版每月限 10 次，不区分说话人',
    intro: 'ScribeKit 是一款 iPhone 和 iPad 应用，据其开发者介绍，它在设备上转写录音，无需上传，也无需账号。本点评依据 2026 年 12 月 26 日阅读的官网、隐私政策和 App Store 页面；PromptQuorum 没有安装或运行它。',
    metaDescription: 'ScribeKit 在 iPhone 上本地转写、不上传音频，但免费版每月仅 10 次新转写，且不区分说话人。含模型、语言、价格与隐私说明。',
    twitterDescription: 'ScribeKit 在 iPhone 上本地转写、不上传音频，但免费版每月仅 10 次新转写，且不区分说话人。含模型、语言、价格与隐私说明。',
    audience: '想了解 ScribeKit 免费版涵盖什么、使用哪些模型和语言、哪些数据会离开设备，以及哪些信息来源未能确认的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ScribeKit 点评',
    targetKeywords: [
      'scribekit 点评',
      'scribekit offline transcribe',
      'scribekit 应用',
      'trulyoffline scribekit',
      'scribekit pro 价格',
      'scribekit 说话人',
      'iphone 离线转写',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit（版本 1.0.3，2026 年 12 月 5 日更新）是一款免费的 iPhone 和 iPad 应用，使用内置语音模型转写音频，但免费版每月只允许 10 次新转写，并且据其常见问题，不区分说话人。** 据开发者介绍，音频不会离开设备；可选的 Pro 升级增加 Whisper 模型、更长录音和文件夹。',
    quickAnswerTop: {
      zh: {
        question: 'ScribeKit 免费版包含什么？',
        answer: '据开发者介绍，Free 每月允许 10 次新转写，每次最长 30 分钟，覆盖内置 Parakeet 模型的 25 种语言，无需账号，也没有广告。Whisper 模型、最长 3 小时的录音、文件夹、小组件和 ZIP 导出需要 Pro。',
        bullets: [
          '平台：iOS 18 或更高版本的 iPhone 和 iPad；未列出 Mac、Windows 或 Android 版本。',
          '模型：内置 NVIDIA Parakeet；Pro 增加五个可下载的 Whisper 模型。',
          '说话人：据开发者的常见问题，ScribeKit 不标注说话人。',
          '仅限音频：可导入音频文件，不能导入视频。',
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
        label: '安装 ScribeKit 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'ScribeKit 是什么？',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKit 是一款 iPhone 和 iPad 应用，用应用内置的语音模型把录音和音频文件转成带时间戳的文字。',
          },
          {
            type: 'plain-terms',
            text: '你在应用里录音，或把语音备忘录分享给它，就能得到可搜索、可编辑、可分享的转写文本；据开发者介绍，无需账号，也不会上传任何内容。',
          },
        ],
        items: [
          '维护情况：据 App Store 查询，1.0.3 版本于 2026 年 12 月 5 日更新，应用首次发布于 2026 年 10 月 15 日；不适用停更项目警告。',
          '模型：内置 NVIDIA Parakeet（25 种语言）；Pro 提供五个可选 Whisper 模型（100 多种语言）。',
          '限制：Free 每月限 10 次新转写，每次 30 分钟；不区分说话人。',
          '开发者：trulyoffline；隐私政策没有写明公司、地址或国家，因此不显示总部旗帜。',
          '依据：2026 年 12 月 26 日阅读的官网、隐私政策和 App Store 页面，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评 ScribeKit。下文关于准确度、速度和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 ScribeKit 之前',
        content: '**ScribeKit 首页强调“Free”，但免费版有额度上限，应用也不区分说话人；安装前请对照你的用途确认这两点。**',
        items: [
          '首页没有突出的内容：据[官网](https://www.trulyoffline.app/scribekit)，Free 每月允许 10 次新转写，每次最长 30 分钟，而 Whisper 模型、最长 3 小时的录音、文件夹、小组件和 ZIP 导出需要 Pro；启用 Whisper 模型时上限为 90 分钟。',
          '已知限制：其常见问题称 ScribeKit 不标注说话人，且只导入音频，不导入视频。',
          '需要留意：据其[隐私政策](https://www.trulyoffline.app/scribekit/privacy)，匿名崩溃报告发送到美国的 Sentry，匿名购买记录发送到 RevenueCat；开发者称音频和转写文本不会离开设备。',
          '体积与设备：应用约半个 GB，因为语音模型随应用一起提供；官网与 App Store 文字给出的最低设备要求不同（见配置要求）。',
          '替代方案：[Whisper Notes](/zh/power-local-llm/whisper-notes-review)（其点评称支持说话人标注）、[Aiko](/zh/power-local-llm/aiko-review) 或 [LocalBrief](/zh/power-local-llm/localbrief-review)。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 ScribeKit。',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'ScribeKit 是什么？',
        content: [
          '**ScribeKit 是开发者 trulyoffline 推出的 iPhone 和 iPad 离线转写应用，围绕 NVIDIA 的 Parakeet 语音模型构建。** 据官网介绍，你可以在应用内录音、导入音频文件，或把语音备忘录分享给它，然后查看带时间戳的转写文本，点击某一行即可播放对应音频。',
          'App Store 将其归入“效率”类，首次发布于 2026 年 10 月 15 日。开发者网站还列出另外两款应用：Nashi（离线 AI 聊天）和 Caravan（步行探险）；本点评只涉及 ScribeKit。隐私政策写的是“ScribeKit is built by trulyoffline”，没有给出法律实体、地址或国家。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**ScribeKit 通过 App Store 下载；官网链接到同一页面。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 上的 ScribeKit](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            '选项': '官网',
            '获取方式': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            '选项': 'Mac、Windows、Android',
            '获取方式': '未列出版本',
          },
        ],
        note: '核对的版本：1.0.3，据 App Store 查询于 2026 年 12 月 5 日更新，是核对时的最新上游更新。可免费下载，应用内可选购 Pro；PromptQuorum 没有安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**各来源都要求 iOS 18 或更高版本，但对最旧支持设备的说法不一致。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'iOS 18 或更高版本（官网和 App Store）',
          },
          {
            '项目': '设备（官网）',
            '来源的说法': '任何运行 iOS 18 的 iPhone 或 iPad，包括 iPhone 11',
          },
          {
            '项目': '设备（App Store 文字）',
            '来源的说法': 'iPhone 12 或更新机型，或搭载 A14、M1 及更新芯片的 iPad',
          },
          {
            '项目': '存储空间',
            '来源的说法': '约半个 GB（语音模型在应用内）；每个 Whisper 模型需另外下载',
          },
          {
            '项目': '网络',
            '来源的说法': '内置模型不需要；Whisper 模型需联网下载一次',
          },
        ],
        note: '由于两个来源不一致，购买 Pro 前请在 App Store 的兼容性说明中确认你的设备。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网、隐私政策或 App Store 文字，均未经测试。**',
        ],
        items: [
          '**输入。** 在应用内录音（最长 30 分钟，Pro 为 3 小时），从“文件”或 iCloud Drive 导入音频，或从“语音备忘录”分享；录音时实时活动会在锁屏显示计时。',
          '**转写文本。** 带时间戳的行，点击即可播放对应音频，还支持编辑、跨转写搜索、复制和分享。',
          '**模型。** 内置 Parakeet（25 种语言，自动识别）；Pro 提供五个通过 WhisperKit 运行的 Whisper 模型，覆盖 100 多种语言。',
          '**整理。** 收藏、最近和保留 30 天的回收站；文件夹、小组件以及导出全部转写和音频需要 Pro。',
          '**不提供。** 说话人标注、视频导入，以及 Mac、Windows 或 Android 版本。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策（最后更新于 2026 年 11 月 30 日），所有转写都在你的设备上进行，应用不会上传你录制或导入的音频。** 可选的 Whisper 模型从 Hugging Face 下载，该请求不包含任何录音数据。',
          '据同一份政策，离开设备的内容有：匿名的崩溃报告、会话记录和性能测量发送给 Sentry，并存储在美国；RevenueCat 为 Pro 接收匿名的安装标识符和购买历史。政策还补充说，受监管的工作涉及的不止一个应用，建议先咨询合规负责人。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**录音较短的人**：想在 iPhone 上不用账号就把语音备忘录或课堂录音转成文字。',
          '**注重隐私的用户**：能接受开发者关于设备端处理的说法和匿名崩溃报告。',
          '**出行和离线使用者**：想要据开发者称可在飞行模式下使用的内置模型。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 开发者在此没有公布错误率，PromptQuorum 也没有测试录音。',
          '**隐私说法。** 设备端处理的说法没有用应用的网络流量验证。',
          '**各语言质量。** 官网为 25 种内置语言举的例子只有欧洲语言。',
          '**开发者身份。** 没有写明公司、地址或国家。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '定价方式',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)',
            '平台': 'iPhone、iPad、Mac',
            '定价方式': '一次性购买（见其点评）',
            '主要区别': '离线转写，其点评称支持说话人标注',
          },
          {
            '应用': '[Aiko](/zh/power-local-llm/aiko-review)',
            '平台': 'iPhone、iPad、Mac',
            '定价方式': '一次性购买（见其点评）',
            '主要区别': '设备端 Whisper 转写，支持快捷指令',
          },
          {
            '应用': '[LocalBrief](/zh/power-local-llm/localbrief-review)',
            '平台': 'iPhone、iPad、Mac',
            '定价方式': '免费起步，Pro 一次性购买（见其点评）',
            '主要区别': '带摘要和跨会议搜索的会议录音应用',
          },
        ],
        note: '竞品价格会变化；请在各应用页面确认。均未与 ScribeKit 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'ScribeKit 免费吗？',
            a: '据开发者介绍，可免费下载使用，每月 10 次新转写。Pro 每月 $1.99，每年 $9.99（含 7 天免费试用），或一次性 $19.99，价格因国家而异。官网以美元标价。',
          },
          {
            q: 'ScribeKit 支持哪些语言？',
            a: '内置 Parakeet 模型支持 25 种语言并可自动识别；官网举例包括英语、德语、法语、西班牙语、意大利语、葡萄牙语、荷兰语、波兰语、瑞典语、俄语和乌克兰语。Pro 的 Whisper 模型在一次性下载后可扩展到 100 多种语言。',
          },
          {
            q: 'ScribeKit 能分辨谁在说话吗？',
            a: '不能。其常见问题称不标注说话人；你得到的是一份带时间戳的转写文本。',
          },
          {
            q: 'ScribeKit 没有网络也能用吗？',
            a: '据开发者介绍，内置模型从首次启动起即可在飞行模式下工作，已下载的 Whisper 模型也能离线运行。PromptQuorum 没有测试过。',
          },
          {
            q: 'ScribeKit 的最新版本是什么？',
            a: '据 App Store 查询为 1.0.3，于 2026 年 12 月 5 日更新，核对日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'ScribeKit 是一款年轻、功能单一的应用，据开发者介绍，它把音频留在 iPhone 上，并自带语音模型。另一方面，免费版每月限 10 次新转写，没有说话人标注，官网与 App Store 对最旧支持设备的说法不一，关于隐私和准确度的说法也都没有在这里测试过。建议先用免费版转写一段短录音试试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[ScribeKit 官网](https://www.trulyoffline.app/scribekit) — 功能、价格和常见问题，阅读于 2026 年 12 月 26 日。',
          '[ScribeKit 隐私政策](https://www.trulyoffline.app/scribekit/privacy) — 最后更新于 2026 年 11 月 30 日。',
          '[App Store 上的 ScribeKit](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — 说明、1.0.3 版本和更新说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Whisper Notes 点评](/zh/power-local-llm/whisper-notes-review) — 适用于 iPhone 和 Mac、支持说话人标注的离线转写。',
          '[Aiko 点评](/zh/power-local-llm/aiko-review) — 面向苹果设备的设备端 Whisper 转写。',
          '[LocalBrief 点评](/zh/power-local-llm/localbrief-review) — 适用于 iPhone、iPad 和 Mac 的离线会议录音应用。',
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
    title: 'ScribeKit 리뷰: 무료 한도와 화자 구분 없음',
    seoTitle: 'ScribeKit 리뷰: 무료 한도, 화자 구분 없음',
    intro: 'ScribeKit은 iPhone과 iPad용 앱으로, 개발사에 따르면 녹음을 기기 안에서 텍스트로 변환하며 업로드도 계정도 필요 없습니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, App Store 설명을 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'ScribeKit은 iPhone에서 업로드 없이 변환하지만 무료는 월 10건까지이며 화자 구분이 없습니다. 모델, 언어, 가격, 개인정보를 정리했습니다.',
    twitterDescription: 'ScribeKit은 iPhone에서 업로드 없이 변환하지만 무료는 월 10건까지이며 화자 구분이 없습니다. 모델, 언어, 가격, 개인정보를 정리했습니다.',
    audience: 'ScribeKit 무료 플랜이 무엇을 포함하는지, 어떤 모델과 언어를 쓰는지, 기기 밖으로 무엇이 나가는지, 출처가 확인하지 못한 점이 무엇인지 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ScribeKit 리뷰',
    targetKeywords: [
      'scribekit 리뷰',
      'scribekit offline transcribe',
      'scribekit 앱',
      'trulyoffline scribekit',
      'scribekit pro 가격',
      'scribekit 화자',
      'iphone 오프라인 녹음 변환',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**ScribeKit(버전 1.0.3, 2026년 12월 5일 업데이트)은 앱에 내장된 음성 모델로 오디오를 텍스트로 바꾸는 무료 iPhone·iPad 앱이지만, 무료 플랜은 새 변환이 월 10건으로 제한되고 FAQ에 따르면 화자를 구분하지 않습니다.** 개발사에 따르면 오디오는 기기 밖으로 나가지 않으며, 선택 사항인 Pro는 Whisper 모델, 더 긴 녹음, 폴더를 추가합니다.',
    quickAnswerTop: {
      ko: {
        question: 'ScribeKit 무료 플랜은 무엇을 포함합니까?',
        answer: '개발사에 따르면 Free는 건당 최대 30분의 새 변환을 월 10건까지, 내장 Parakeet 모델의 25개 언어로, 계정이나 광고 없이 사용할 수 있습니다. Whisper 모델, 최대 3시간 녹음, 폴더, 위젯, ZIP 내보내기는 Pro가 필요합니다.',
        bullets: [
          '플랫폼: iOS 18 이상의 iPhone과 iPad이며 Mac, Windows, Android 버전은 표시되어 있지 않습니다.',
          '모델: NVIDIA Parakeet이 내장되어 있으며 Pro에서 내려받는 Whisper 모델 5개가 추가됩니다.',
          '화자: 개발사 FAQ에 따르면 ScribeKit은 화자를 구분하지 않습니다.',
          '오디오만: 오디오 파일은 가져올 수 있지만 동영상은 가져올 수 없습니다.',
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
        label: 'ScribeKit 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'ScribeKit이란?',
        anchor: 'what-is-scribekit',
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
            text: 'ScribeKit은 앱에 포함된 음성 모델로 녹음과 오디오 파일을 타임스탬프가 붙은 텍스트로 바꾸는 iPhone·iPad용 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱에서 녹음하거나 음성 메모를 공유하면 검색, 편집, 공유할 수 있는 텍스트가 나타납니다. 개발사에 따르면 계정이 필요 없고 아무것도 업로드되지 않습니다.',
          },
        ],
        items: [
          '유지보수: App Store 조회에 따르면 버전 1.0.3은 2026년 12월 5일에 업데이트되었고 앱은 2026년 10월 15일에 처음 출시되었습니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '모델: NVIDIA Parakeet(25개 언어) 내장, Pro에서 선택 가능한 Whisper 모델 5개(100개 이상 언어).',
          '제한: Free는 새 변환 월 10건, 건당 30분까지이며 화자 구분이 없습니다.',
          '개발사: trulyoffline. 개인정보 처리방침에 회사명, 주소, 국가가 없어 본사 국기는 표시하지 않습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, App Store 설명이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 ScribeKit을 설치, 실행, 측정하지 않았습니다. 정확도, 속도, 개인정보에 관한 아래 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ScribeKit 설치 전에',
        content: '**ScribeKit 첫 화면은 “Free”를 앞세우지만 무료 플랜에는 한도가 있고 화자 구분도 없으므로, 설치 전에 두 가지를 확인하십시오.**',
        items: [
          '첫 화면이 앞세우지 않는 점: [공식 사이트](https://www.trulyoffline.app/scribekit)에 따르면 Free는 건당 최대 30분의 새 변환을 월 10건까지 허용하며, Whisper 모델, 최대 3시간 녹음, 폴더, 위젯, ZIP 내보내기는 Pro가 필요합니다. Whisper 모델을 사용 중이면 한도는 90분입니다.',
          '알려진 제한: FAQ에 따르면 ScribeKit은 화자를 구분하지 않고 오디오만 가져오며 동영상은 가져오지 않습니다.',
          '주의할 점: [개인정보 처리방침](https://www.trulyoffline.app/scribekit/privacy)에 따르면 익명 충돌 보고서는 미국의 Sentry로, 익명 구매 기록은 RevenueCat으로 전송됩니다. 개발사는 오디오와 변환 텍스트가 기기 밖으로 나가지 않는다고 밝힙니다.',
          '용량과 기기: 음성 모델이 포함되어 앱 크기가 약 0.5GB이며, 공식 사이트와 App Store 설명이 제시하는 최소 기기가 서로 다릅니다(필요 사양 참조).',
          '대안: [Whisper Notes](/ko/power-local-llm/whisper-notes-review)(해당 리뷰에 따르면 화자 구분 지원), [Aiko](/ko/power-local-llm/aiko-review), [LocalBrief](/ko/power-local-llm/localbrief-review).',
        ],
        note: '2026년 12월 26일에 확인했습니다. PromptQuorum은 ScribeKit을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-scribekit',
        title: 'ScribeKit이란?',
        content: [
          '**ScribeKit은 개발사 trulyoffline이 만든 iPhone·iPad용 오프라인 변환 앱으로, NVIDIA의 음성 모델 Parakeet을 중심으로 구성되어 있습니다.** 공식 사이트에 따르면 앱에서 녹음하거나 오디오 파일을 가져오거나 음성 메모를 공유하면 타임스탬프가 붙은 텍스트가 나타나며, 줄을 탭하면 해당 구간의 오디오가 재생됩니다.',
          'App Store에서는 생산성 카테고리이고 첫 출시는 2026년 10월 15일입니다. 개발사 사이트에는 Nashi(오프라인 AI 채팅)와 Caravan(걷기 모험) 두 앱이 더 있으나 이 리뷰는 ScribeKit만 다룹니다. 개인정보 처리방침에는 “ScribeKit is built by trulyoffline”이라고만 되어 있으며 법인명, 주소, 국가는 없습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**ScribeKit은 App Store에서 내려받으며, 공식 사이트도 같은 페이지로 연결됩니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone, iPad',
            '입수 방법': '[App Store의 ScribeKit](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564)',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[trulyoffline.app/scribekit](https://www.trulyoffline.app/scribekit)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[trulyoffline.app/scribekit/privacy](https://www.trulyoffline.app/scribekit/privacy)',
          },
          {
            '항목': 'Mac, Windows, Android',
            '입수 방법': '표시된 버전 없음',
          },
        ],
        note: '확인한 버전: 1.0.3. App Store 조회에 따르면 2026년 12월 5일에 업데이트되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 무료로 내려받고 앱 안에서 Pro를 선택 구매할 수 있습니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처들은 iOS 18 이상이라는 점에서는 일치하지만 지원하는 가장 오래된 기기에서는 서로 다릅니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iOS 18 이상(공식 사이트와 App Store)',
          },
          {
            '항목': '기기(공식 사이트)',
            '출처의 설명': 'iOS 18이 동작하는 모든 iPhone 또는 iPad, iPhone 11 포함',
          },
          {
            '항목': '기기(App Store 설명)',
            '출처의 설명': 'iPhone 12 이상, 또는 A14 칩, M1 칩 이상의 iPad',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '약 0.5GB(음성 모델이 앱에 포함됨). Whisper 모델은 모델마다 추가로 내려받아야 함',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '내장 모델에는 필요 없음. Whisper 모델은 내려받을 때 한 번 필요',
          },
        ],
        note: '두 출처가 다르므로 Pro를 구매하기 전에 App Store의 호환성 표시에서 본인 기기를 확인하십시오.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트, 개인정보 처리방침, App Store 설명에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**입력.** 앱에서 녹음(최대 30분, Pro는 3시간), 파일이나 iCloud Drive에서 오디오 가져오기, 음성 메모에서 공유. Live Activity가 잠금 화면에 타이머를 표시합니다.',
          '**변환 텍스트.** 타임스탬프가 붙은 줄을 탭하면 해당 오디오가 재생되며, 편집, 전체 텍스트 검색, 복사, 공유가 가능합니다.',
          '**모델.** Parakeet(25개 언어, 자동 감지) 내장. Pro에서는 WhisperKit으로 실행되는 Whisper 모델 5개로 100개 이상의 언어를 지원합니다.',
          '**정리.** 즐겨찾기, 최근 항목, 30일 휴지통. 폴더, 위젯, 전체 텍스트와 오디오 내보내기는 Pro가 필요합니다.',
          '**제공하지 않음.** 화자 구분, 동영상 가져오기, Mac·Windows·Android 버전.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침(2026년 11월 30일 최종 업데이트)에 따르면 모든 변환은 기기에서 이루어지며 녹음하거나 가져온 오디오를 앱이 업로드하지 않습니다.** 선택 사항인 Whisper 모델은 Hugging Face에서 내려받으며 그 요청에는 녹음 데이터가 포함되지 않습니다.',
          '같은 방침에 따르면 기기 밖으로 나가는 것은 다음과 같습니다. 익명의 충돌 보고서, 세션 기록, 성능 측정은 Sentry로 전송되어 미국에 저장되고, RevenueCat은 Pro를 위해 익명 설치 식별자와 구매 내역을 받습니다. 방침은 규제 대상 업무에는 앱 하나 이상이 관련되므로 컴플라이언스 담당자와 상의하라고 덧붙입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**짧은 녹음이 많은 분**: 계정 없이 iPhone의 음성 메모나 강의를 텍스트로 바꾸고 싶은 분.',
          '**개인정보를 중시하는 사용자**: 기기 내 처리에 대한 개발사의 설명과 익명 충돌 보고서를 받아들일 수 있는 분.',
          '**여행 중이거나 오프라인으로 쓰는 분**: 개발사에 따르면 비행기 모드에서 동작하는 내장 모델을 원하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 개발사는 여기서 오류율을 공개하지 않았고 PromptQuorum도 녹음을 시험하지 않았습니다.',
          '**개인정보 관련 주장.** 기기 내 처리 주장은 앱의 네트워크 트래픽으로 확인하지 않았습니다.',
          '**언어별 품질.** 공식 사이트가 내장 25개 언어의 예로 든 것은 유럽 언어뿐이며 한국어는 예에 없습니다. 한국어 정확도는 무료 플랜의 짧은 녹음으로 먼저 확인하십시오.',
          '**개발사 신원.** 회사명, 주소, 국가가 명시되어 있지 않습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 방식',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 방식': '1회 구매(해당 리뷰 참조)',
            '주요 차이': '해당 리뷰에 따르면 화자 구분이 있는 오프라인 변환',
          },
          {
            '앱': '[Aiko](/ko/power-local-llm/aiko-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 방식': '1회 구매(해당 리뷰 참조)',
            '주요 차이': '단축어를 지원하는 기기 내 Whisper 변환',
          },
          {
            '앱': '[LocalBrief](/ko/power-local-llm/localbrief-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 방식': '무료 시작, Pro 1회 구매(해당 리뷰 참조)',
            '주요 차이': '요약과 회의 간 검색을 갖춘 회의 녹음 앱',
          },
        ],
        note: '경쟁 앱의 가격은 바뀝니다. 각 앱의 상세 페이지에서 확인하십시오. ScribeKit과 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'ScribeKit은 무료입니까?',
            a: '개발사에 따르면 무료로 내려받아 쓸 수 있으며 새 변환은 월 10건입니다. Pro는 월 1.99달러, 연 9.99달러(7일 무료 체험 포함), 또는 1회 19.99달러이며 가격은 국가에 따라 다릅니다. 공식 사이트는 가격을 미국 달러로 표시합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
          {
            q: 'ScribeKit은 어떤 언어를 지원합니까?',
            a: '내장 Parakeet 모델은 자동 감지로 25개 언어를 지원하며, 공식 사이트는 영어, 독일어, 프랑스어, 스페인어, 이탈리아어, 포르투갈어, 네덜란드어, 폴란드어, 스웨덴어, 러시아어, 우크라이나어를 예로 들고 한국어는 예에 없습니다. Pro의 Whisper 모델은 한 번 내려받은 뒤 100개 이상의 언어로 범위를 넓힙니다.',
          },
          {
            q: 'ScribeKit은 누가 말하는지 구분합니까?',
            a: '아니요. FAQ에 따르면 화자를 구분하지 않으며 타임스탬프가 붙은 변환 텍스트 하나를 받게 됩니다.',
          },
          {
            q: 'ScribeKit은 인터넷 없이 동작합니까?',
            a: '개발사에 따르면 내장 모델은 처음 실행할 때부터 비행기 모드에서 동작하고, 내려받은 Whisper 모델도 오프라인에서 실행됩니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          },
          {
            q: 'ScribeKit의 최신 버전은 무엇입니까?',
            a: 'App Store 조회에 따르면 2026년 12월 5일에 업데이트된 버전 1.0.3이며, 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'ScribeKit은 한 가지 목적에 집중한 신생 앱으로, 개발사에 따르면 오디오를 iPhone 안에 두고 음성 모델을 함께 제공합니다. 반면 무료 플랜은 새 변환 월 10건으로 제한되고 화자 구분이 없으며, 공식 사이트와 App Store가 지원하는 가장 오래된 기기를 다르게 적고 있고, 개인정보나 정확도에 관한 주장은 여기서 검증하지 않았습니다. 먼저 무료 플랜으로 짧은 녹음을 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[ScribeKit 공식 사이트](https://www.trulyoffline.app/scribekit) — 기능, 가격, FAQ. 2026년 12월 26일 확인.',
          '[ScribeKit 개인정보 처리방침](https://www.trulyoffline.app/scribekit/privacy) — 2026년 11월 30일 최종 업데이트.',
          '[App Store의 ScribeKit](https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564) — 설명, 버전 1.0.3, 릴리스 노트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — 화자 구분이 있는 iPhone·Mac용 오프라인 변환.',
          '[Aiko 리뷰](/ko/power-local-llm/aiko-review) — 애플 기기용 기기 내 Whisper 변환.',
          '[LocalBrief 리뷰](/ko/power-local-llm/localbrief-review) — iPhone, iPad, Mac용 오프라인 회의 녹음 앱.',
        ],
      },
    },
  },
}
