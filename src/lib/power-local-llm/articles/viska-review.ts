// Viska Review: iPhone 14+ advice, slower Android edition and on-device claims (FeatureAppPost)
// Slug: viska-review
// Companion to: whisper-notes-review, notely-voice-review, memo-ai-review
// Sources (all read 2026-12-26, no hands-on testing): viskalocal.com (home incl. FAQ and privacy section, /privacy.html last updated 2025-12-30, /terms.html),
// App Store listing id6757442705 and iTunes lookup (version 1.9.0, currentVersionReleaseDate 2026-11-21, released 2026-01-29, $6.99, iOS 18.0+, about 83 MB, seller Kickstart Crew LLC),
// Google Play listing com.robkickstartcrew.ViskaNotes (Updated on Nov 23, 2026, 500+ downloads; price not read).
// Privacy policy and terms give Texas governing law only (no address or country): no HQ flag.
// Currency (R1): App Store storefront prices from iTunes lookup country=de/fr/es/jp/br/kr: de/fr 7,99 EUR, es 7,99 EUR, ja ¥1,100, pt R$ 49,90, ko ₩11,000; zh/ar keep USD $6.99.
// geo-translation: APPLIED (8 locales). ja/ko local example: local App Store price plus neither language list includes Japanese or Korean (App Store text and site).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://viskalocal.com/',
    nugget: {
      angle: 'iPhone 14 and Android speed',
      fact: 'The maker advises an iPhone 14 or newer for best performance; the Android edition runs on the processor only, is slower and cheaper, and works best with 8 GB of RAM or more.',
      sourceUrl: 'https://viskalocal.com/#faq',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Viska Review: Made for iPhone 14 and Newer, Slower on Android',
    seoTitle: 'Viska Review: iPhone 14+ Advised, Slower on Android',
    intro: 'Viska is a paid voice-notes and meeting-transcription app for iPhone, iPad and Android that, per its maker, transcribes with Whisper and answers questions about transcripts with a local language model on the device. This review reflects the App Store listing and lookup, the maker’s website with its privacy policy and terms, and the Google Play listing, read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Viska, an offline meeting-notes app for iPhone and Android, says it runs Whisper on the device; iPhone 14 or newer is advised. Platforms, privacy.',
    twitterDescription: 'Viska, an offline meeting-notes app for iPhone and Android, says it runs Whisper on the device; iPhone 14 or newer is advised. Platforms, privacy.',
    audience: 'People who want to know what Viska needs to run well, what it costs, what stays on the device per its privacy policy, and which claims the sources leave open.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Viska review',
    targetKeywords: [
      'viska',
      'viska review',
      'viska app',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska offline transcription',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska (version 1.9.0, updated 21 November 2026) is a one-time-purchase app for iPhone, iPad and Android that, per its maker, transcribes and chats with your recordings on the device, with an iPhone 14 or newer advised and a slower Android edition.** Every on-device and privacy statement below is the maker’s own; PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run Viska well?',
        answer: 'Per the maker’s FAQ, an iPhone 14 or newer, or an Android phone with 8 GB of RAM or more. On Android, older devices can still transcribe, but the chat feature may be slower. The Whisper and language models are downloaded once, after which the app works offline, per the maker.',
        bullets: [
          'The store file is about 83 MB and the FAQ says the models are downloaded once; their sizes are not published.',
          'It is a one-time purchase with no trial and no subscription, per the maker, and the Android edition is priced lower.',
          'Per the privacy policy, the maker runs no server that receives your recordings and uses no third-party analytics.',
          'The App Store lists eleven transcription languages including Italian, the website lists ten; neither list includes Japanese or Korean.',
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
        label: 'Before You Install Viska',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Viska?',
        anchor: 'what-is-viska',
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
            text: 'Viska records or imports audio, transcribes it with Whisper and lets a local language model answer questions about the transcript, per its maker.',
          },
          {
            type: 'plain-terms',
            text: 'You record a meeting or load an MP3, WAV or M4A file; the app writes the text, you can ask for action items or a summary, and all of it happens on the phone, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.9.0 was released on 21 November 2026 per the App Store lookup, Google Play shows an update on 23 November 2026, and the iPhone app first appeared on 29 January 2026; no stale-project warning applies.',
          'Platforms: iPhone and iPad (iOS 18.0 or later) and Android, per the store listings; no Mac or desktop version was found.',
          'Models: Whisper through whisper.cpp for speech, and Llama or Qwen models as chat examples named by the maker.',
          'Maker: Kickstart Crew LLC, per the privacy policy and terms, which give Texas governing law but no company address or country, so no headquarters flag is shown.',
          'Basis: App Store listing and lookup, website, privacy policy, terms and Google Play listing, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Viska. Privacy, speed and quality statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Viska',
        content: '**Viska is a paid app with no trial, it is tuned for newer phones, and its privacy claims rest on the maker’s word because no public source code was found.**',
        items: [
          'What the store page does not lead with: the maker advises an iPhone 14 or newer, and Android runs on the processor alone, so the [FAQ](https://viskalocal.com/#faq) calls it slower, prices it lower and recommends 8 GB of RAM or more.',
          'Known limit: there is no free trial, and the same FAQ says PDF and JSON export are coming soon, so plain text is the only export format named today.',
          'Be careful: the [terms](https://viskalocal.com/terms.html) make you responsible for recording laws and consent, say AI output can be wrong and is not professional advice, and bar reverse engineering; the [privacy policy](https://viskalocal.com/privacy.html) warns that deleting the app or losing the phone without a backup may make data unrecoverable.',
          'Wording to read with care: the website calls the on-device storage “end-to-end encrypted”, while the policy describes an encrypted SQL database whose keys the maker does not hold; PromptQuorum could not check either.',
          'Alternatives: [Whisper Notes](/power-local-llm/whisper-notes-review) for on-device transcription on iPhone and Mac, [Notely Voice](/power-local-llm/notely-voice-review) for iPhone and Android with optional cloud features, [Memo AI](/power-local-llm/memo-ai-review) on Mac and Windows.',
          'What this page adds: device requirements, price and limits in one place, with each statement attributed.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Viska.',
      },
      overview: {
        id: 'what-is-viska',
        title: 'What Is Viska?',
        content: [
          '**Viska is a voice-notes and meeting-transcription app for iPhone, iPad and Android that, per its maker, does all recording, transcription and AI chat on the device.** Per the website and store text, you record or import audio, get a transcript with speaker labels you can rename, edit it with find-and-replace, and ask a local language model for summaries or action items.',
          'The [website](https://viskalocal.com/) and the [App Store listing](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) describe the same app, titled “Viska: Local AI Meeting Notes”; no other product of that name was found. The publisher is Kickstart Crew LLC, per the store listing, privacy policy and terms. The iPhone app was first listed on 29 January 2026, and the website footer still shows 2025 as its copyright year.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Viska is a paid download from the App Store and Google Play, and the website links to both.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            Option: 'Android',
            'How to get it': '[Google Play listing](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            Option: 'Website',
            'How to get it': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            Option: 'Terms of use',
            'How to get it': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: 'Version reviewed: 1.9.0, released on 21 November 2026 per the App Store lookup; Google Play shows an update on 23 November 2026, which is the latest upstream update at the time of checking. The App Store price is $6.99 for the iPhone and iPad app, a one-time purchase per the maker; the Google Play price was not read, and the FAQ says the Android edition costs less. The App Store lists about 83 MB. PromptQuorum did not download or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The maker advises an iPhone 14 or newer and an Android phone with 8 GB of RAM or more; the sources give no model sizes or free-space figure.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS 18.0 or later; iPhone 14 or newer advised for best performance',
          },
          {
            Item: 'Android',
            'What the sources say': '8 GB of RAM or more advised; processor only for now, slower than iPhone',
          },
          {
            Item: 'Models',
            'What the sources say': 'Whisper for speech and Llama or Qwen models for chat, downloaded once; sizes not published',
          },
          {
            Item: 'Transcription speed',
            'What the sources say': 'About 15 minutes for a 2-hour recording on iPhone 14 or newer, per the maker',
          },
          {
            Item: 'Languages',
            'What the sources say': 'Ten on the website, eleven in the App Store text (adds Italian); neither list includes Japanese or Korean',
          },
        ],
        note: 'Model sizes and free space are not published, and the speed figure is the maker’s own, so speed on your phone is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website or App Store text; none has been tested.**',
        ],
        items: [
          '**Recording and import.** One-tap recording, plus import of MP3, WAV and M4A files made elsewhere.',
          '**Transcription.** Whisper-based speech-to-text on the device; the App Store text adds automatic speaker labels that you can rename.',
          '**Chat with your audio.** A local language model, with Llama and Qwen named as examples, answers questions and drafts summaries or action items from a transcript.',
          '**Editing and search.** Edit transcripts, use find-and-replace for recurring errors and search past recordings.',
          '**Storage and backup.** Transcripts and chats sit in an encrypted local database, with encrypted export and import to move to a new phone.',
          '**Export.** Plain-text export today; PDF and JSON are listed as coming soon.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, Viska collects, stores and sells no personal data, needs no account, runs no server that receives your data and uses no third-party analytics such as Google Analytics, Firebase or Mixpanel.** The policy, last updated on 30 December 2025, says recordings, transcripts and chats are processed and stored only on the device, in an encrypted SQL database whose keys the maker does not hold.',
          'The policy lists the permissions the app asks for: the microphone, file storage and, optionally, notifications for finished transcriptions. It adds that Apple and Google may collect crash or install data as store operators. The website says the Whisper and language models are downloaded once; neither it nor the policy names the download source.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum found no public source code, the terms bar reverse engineering, and PromptQuorum has not inspected the app’s network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People with an iPhone 14 or newer** who want meeting, lecture or interview audio turned into text without a cloud service, per the maker.',
          '**Buyers who prefer one payment to a subscription** and accept that there is no free trial.',
          '**Android users with 8 GB of RAM or more** who can wait for slower, processor-only transcription.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**On-device claims.** No public source code was found, and PromptQuorum did not watch the app’s network traffic.',
          '**Quality and speed.** The maker’s 15-minute figure for a two-hour recording is unverified, and no accuracy figures are published for any language.',
          '**Store wording.** The App Store text calls Viska the “#1 offline voice transcription app” and pitches it to doctors and lawyers for confidential notes; no ranking source is given, PromptQuorum cannot confirm that it meets professional confidentiality duties, and the terms say AI output is not professional advice.',
          '**Android details.** No Android price or file size was read, and no Mac version was found.',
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
            'Price / license': 'Paid / closed source',
            'Key difference': 'On-device transcription with a Mac version',
          },
          {
            App: '[Notely Voice](/power-local-llm/notely-voice-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Freemium / open-source Android build',
            'Key difference': 'Voice notes with on-device transcription and optional cloud features',
          },
          {
            App: '[Memo AI](/power-local-llm/memo-ai-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Desktop meeting transcription with local models and optional cloud keys',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Viska.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Viska free?',
            a: 'No. The App Store lists it at $6.99 as a one-time purchase, and the maker says there is no trial and no subscription. Checked on 26 December 2026; prices differ by country and store.',
          },
          {
            q: 'Does Viska work offline?',
            a: 'Per the maker, yes: the Whisper and language models are downloaded once, and recording, transcribing and chat then need no connection. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'Is Viska available on Android?',
            a: 'Yes, per the website and a Google Play listing that showed 500+ downloads and an update on 23 November 2026. The FAQ says the Android edition runs on the processor only for now and costs less.',
          },
          {
            q: 'Who makes Viska?',
            a: 'Kickstart Crew LLC, per the privacy policy and terms; they give Texas governing law and no company address or country.',
          },
          {
            q: 'What is the latest version of Viska?',
            a: 'Version 1.9.0, released on 21 November 2026 per the [App Store lookup](https://itunes.apple.com/lookup?id=6757442705). Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Viska is a one-time-purchase voice-notes app that, per its maker, records, transcribes with Whisper and chats with a local language model on the device, with an iPhone 14 or newer advised and a slower Android edition. Against that, there is no trial, model sizes and the download source are not published, no public source code was found, some store wording is promotional, and none of its privacy or speed claims was tested here. Try it on non-sensitive audio first, and get consent before recording other people, as the terms require.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Viska website](https://viskalocal.com/) — features, FAQ and privacy section, checked 26 December 2026.',
          '[App Store listing](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — description, price and platforms.',
          '[App Store lookup](https://itunes.apple.com/lookup?id=6757442705) — version 1.9.0 and release date 21 November 2026.',
          '[Google Play listing](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — Android edition and update date 23 November 2026.',
          '[Privacy policy](https://viskalocal.com/privacy.html) — last updated 30 December 2025.',
          '[Terms of use](https://viskalocal.com/terms.html) — license, recording laws and AI disclaimer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — an on-device transcription app for iPhone and Mac.',
          '[Notely Voice Review](/power-local-llm/notely-voice-review) — voice notes with on-device transcription for iPhone and Android.',
          '[Memo AI Review](/power-local-llm/memo-ai-review) — a desktop meeting transcription app for Mac and Windows.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Viska Review: Made for iPhone 14 and Newer, Slower on Android',
      description: 'Viska review: paid offline voice-notes and meeting-transcription app for iPhone, iPad and Android with on-device Whisper per its maker. Requirements, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/viska-review',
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
        audienceType: 'People evaluating a voice-notes app that transcribes on the device',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Viska',
          url: 'https://viskalocal.com/',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'iOS, iPadOS, Android',
          softwareVersion: '1.9.0',
          offers: {
            '@type': 'Offer',
            price: 6.99,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/viska-review',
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
          name: 'Viska Review',
          item: 'https://www.promptquorum.com/power-local-llm/viska-review',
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
    title: 'Viska im Review: Für iPhone 14 und neuer, auf Android langsamer',
    seoTitle: 'Viska im Review: iPhone 14 oder neuer, Android langsamer',
    intro: 'Viska ist eine kostenpflichtige App für Sprachnotizen und Meeting-Transkription auf iPhone, iPad und Android, die laut Hersteller mit Whisper transkribiert und Fragen zu Transkripten mit einem lokalen Sprachmodell auf dem Gerät beantwortet. Dieser Review stützt sich auf App-Store-Eintrag und -Abfrage, die Website des Herstellers mit Datenschutzerklärung und Nutzungsbedingungen sowie den Google-Play-Eintrag, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Viska, Offline-Meeting-Notizen für iPhone und Android, führt laut Hersteller Whisper auf dem Gerät aus; empfohlen ab iPhone 14. Datenschutz.',
    twitterDescription: 'Viska, Offline-Meeting-Notizen für iPhone und Android, führt laut Hersteller Whisper auf dem Gerät aus; empfohlen ab iPhone 14. Datenschutz.',
    audience: 'Menschen, die wissen wollen, was Viska für gute Leistung braucht, was es kostet, was laut Datenschutzerklärung auf dem Gerät bleibt und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Viska Review',
    targetKeywords: [
      'viska',
      'viska review',
      'viska app',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska offline Transkription',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska (Version 1.9.0, aktualisiert am 21. November 2026) ist eine App für iPhone, iPad und Android im Einmalkauf, die laut Hersteller Aufnahmen auf dem Gerät transkribiert und per Chat auswertet; empfohlen wird ein iPhone 14 oder neuer, die Android-Fassung ist langsamer.** Jede Aussage zu Verarbeitung auf dem Gerät und Datenschutz stammt vom Hersteller; PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, damit Viska gut läuft?',
        answer: 'Laut FAQ des Herstellers ein iPhone 14 oder neuer oder ein Android-Handy mit mindestens 8 GB Arbeitsspeicher. Auf Android können ältere Geräte noch transkribieren, der Chat kann aber langsamer sein. Whisper- und Sprachmodell werden einmal geladen, danach läuft die App laut Hersteller offline.',
        bullets: [
          'Die Datei im Store ist etwa 83 MB groß, und laut FAQ werden die Modelle einmal geladen; ihre Größe ist nicht veröffentlicht.',
          'Laut Hersteller ist es ein Einmalkauf ohne Testphase und ohne Abo, und die Android-Fassung ist günstiger.',
          'Laut Datenschutzerklärung betreibt der Hersteller keinen Server, der Ihre Aufnahmen empfängt, und nutzt keine Analyse-Dienste Dritter.',
          'Der App Store nennt elf Transkriptionssprachen einschließlich Italienisch, die Website zehn; Japanisch und Koreanisch stehen in keiner der Listen.',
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
        label: 'Vor der Installation von Viska',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Viska?',
        anchor: 'what-is-viska',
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
            text: 'Viska nimmt Audio auf oder importiert es, transkribiert es mit Whisper und lässt ein lokales Sprachmodell Fragen zum Transkript beantworten, laut Hersteller.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nehmen ein Meeting auf oder laden eine MP3-, WAV- oder M4A-Datei; die App schreibt den Text, Sie können nach Aufgaben oder einer Zusammenfassung fragen, und alles geschieht laut Hersteller auf dem Handy.',
          },
        ],
        items: [
          'Pflege: Version 1.9.0 erschien laut App-Store-Abfrage am 21. November 2026, Google Play zeigt ein Update vom 23. November 2026, und die iPhone-App kam erstmals am 29. Januar 2026 heraus; eine Warnung wegen fehlender Updates entfällt.',
          'Plattformen: iPhone und iPad (iOS 18.0 oder neuer) sowie Android, laut Store-Einträgen; eine Mac- oder Desktop-Version wurde nicht gefunden.',
          'Modelle: Whisper über whisper.cpp für Sprache, dazu Llama- oder Qwen-Modelle als Chat-Beispiele des Herstellers.',
          'Hersteller: Kickstart Crew LLC laut Datenschutzerklärung und Bedingungen, die texanisches Recht nennen, aber keine Firmenadresse und kein Land; daher gibt es keine Länderflagge.',
          'Grundlage: App-Store-Eintrag und -Abfrage, Website, Datenschutzerklärung, Bedingungen und Google-Play-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Viska nicht installiert, ausgeführt oder gemessen. Aussagen zu Datenschutz, Tempo und Qualität stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Viska',
        content: '**Viska ist kostenpflichtig, hat keine Testphase, ist auf neuere Handys zugeschnitten, und seine Datenschutzaussagen beruhen auf dem Wort des Herstellers, weil kein öffentlicher Quellcode gefunden wurde.**',
        items: [
          'Was die Store-Seite nicht in den Vordergrund stellt: Der Hersteller empfiehlt ein iPhone 14 oder neuer, und Android rechnet nur mit dem Prozessor; die [FAQ](https://viskalocal.com/#faq) nennt es daher langsamer, preist es günstiger und empfiehlt mindestens 8 GB Arbeitsspeicher.',
          'Bekannte Grenze: Es gibt keine Testphase, und laut derselben FAQ kommen PDF- und JSON-Export erst noch; als Exportformat ist heute nur Klartext genannt.',
          'Vorsicht: Die [Bedingungen](https://viskalocal.com/terms.html) machen Sie für Aufnahmegesetze und Einwilligungen verantwortlich, nennen KI-Ausgaben möglicherweise fehlerhaft und keine professionelle Beratung und untersagen Reverse Engineering; die [Datenschutzerklärung](https://viskalocal.com/privacy.html) warnt, dass Daten nach dem Löschen der App oder dem Verlust des Handys ohne Backup unwiederbringlich sein können.',
          'Formulierung mit Vorsicht lesen: Die Website nennt die Speicherung auf dem Gerät „Ende-zu-Ende-verschlüsselt“, die Erklärung beschreibt dagegen eine verschlüsselte SQL-Datenbank, deren Schlüssel der Hersteller nicht besitzt; PromptQuorum konnte keines von beidem prüfen.',
          'Alternativen: [Whisper Notes](/de/power-local-llm/whisper-notes-review) für Transkription auf dem Gerät auf iPhone und Mac, [Notely Voice](/de/power-local-llm/notely-voice-review) für iPhone und Android mit optionalen Cloud-Funktionen, [Memo AI](/de/power-local-llm/memo-ai-review) auf Mac und Windows.',
          'Was diese Seite ergänzt: Geräteanforderungen, Preis und Grenzen an einem Ort, jede Aussage mit Quelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Viska weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-viska',
        title: 'Was ist Viska?',
        content: [
          '**Viska ist eine App für Sprachnotizen und Meeting-Transkription auf iPhone, iPad und Android, die laut Hersteller Aufnahme, Transkription und KI-Chat vollständig auf dem Gerät erledigt.** Laut Website und Store-Text nehmen Sie Audio auf oder importieren es, erhalten ein Transkript mit umbenennbaren Sprecherlabels, bearbeiten es mit Suchen und Ersetzen und lassen ein lokales Sprachmodell Zusammenfassungen oder Aufgaben liefern.',
          '[Website](https://viskalocal.com/) und [App-Store-Eintrag](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) beschreiben dieselbe App mit dem Titel „Viska: Local AI Meeting Notes“; ein anderes Produkt dieses Namens wurde nicht gefunden. Herausgeber ist laut Store-Eintrag, Datenschutzerklärung und Bedingungen Kickstart Crew LLC. Die iPhone-App wurde erstmals am 29. Januar 2026 gelistet, und der Website-Fuß nennt noch 2025 als Copyright-Jahr.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Viska ist ein kostenpflichtiger Download aus dem App Store und von Google Play; die Website verlinkt beide.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie sie': '[App-Store-Eintrag](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            Option: 'Android',
            'So erhalten Sie sie': '[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            Option: 'Nutzungsbedingungen',
            'So erhalten Sie sie': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: 'Geprüfte Version: 1.9.0, laut App-Store-Abfrage am 21. November 2026 veröffentlicht; Google Play zeigt ein Update vom 23. November 2026, das zum Zeitpunkt der Prüfung jüngste Update des Herstellers. Der Preis im deutschen App Store beträgt 7,99 € für die iPhone- und iPad-App, laut Hersteller ein Einmalkauf; der Preis bei Google Play wurde nicht gelesen, und die FAQ nennt die Android-Fassung günstiger. Der App Store nennt etwa 83 MB. PromptQuorum hat die App nicht heruntergeladen oder ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Hersteller empfiehlt ein iPhone 14 oder neuer und ein Android-Handy mit mindestens 8 GB Arbeitsspeicher; Modellgrößen oder freien Speicher nennen die Quellen nicht.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'iOS 18.0 oder neuer; iPhone 14 oder neuer für beste Leistung empfohlen',
          },
          {
            Punkt: 'Android',
            'Das sagen die Quellen': 'Empfohlen ab 8 GB Arbeitsspeicher; vorerst nur Prozessor, langsamer als iPhone',
          },
          {
            Punkt: 'Modelle',
            'Das sagen die Quellen': 'Whisper für Sprache und Llama- oder Qwen-Modelle für den Chat, einmal geladen; Größen nicht veröffentlicht',
          },
          {
            Punkt: 'Transkriptionstempo',
            'Das sagen die Quellen': 'Laut Hersteller etwa 15 Minuten für eine 2-stündige Aufnahme auf dem iPhone 14 oder neuer',
          },
          {
            Punkt: 'Sprachen',
            'Das sagen die Quellen': 'Zehn laut Website, elf im App-Store-Text (zusätzlich Italienisch); Japanisch und Koreanisch stehen in keiner Liste',
          },
        ],
        note: 'Modellgrößen und freier Speicher sind nicht veröffentlicht, und die Tempoangabe stammt vom Hersteller; das Tempo auf Ihrem Handy ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus Website oder App-Store-Text des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Aufnahme und Import.** Aufnahme mit einem Tipp sowie Import von MP3-, WAV- und M4A-Dateien, die anderswo entstanden sind.',
          '**Transkription.** Auf Whisper beruhende Spracherkennung auf dem Gerät; der App-Store-Text nennt zusätzlich automatische Sprecherlabels, die Sie umbenennen können.',
          '**Chat mit Ihrem Audio.** Ein lokales Sprachmodell, mit Llama und Qwen als genannten Beispielen, beantwortet Fragen und entwirft Zusammenfassungen oder Aufgaben aus einem Transkript.',
          '**Bearbeiten und Suchen.** Transkripte bearbeiten, wiederkehrende Fehler per Suchen und Ersetzen beheben und frühere Aufnahmen durchsuchen.',
          '**Speicherung und Backup.** Transkripte und Chats liegen in einer verschlüsselten lokalen Datenbank, mit verschlüsseltem Export und Import für den Wechsel auf ein neues Handy.',
          '**Export.** Heute Export als Klartext; PDF und JSON sind als „bald verfügbar“ aufgeführt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung erhebt, speichert und verkauft Viska keine personenbezogenen Daten, braucht kein Konto, betreibt keinen Server, der Ihre Daten empfängt, und nutzt keine Analyse-Dienste Dritter wie Google Analytics, Firebase oder Mixpanel.** Die Erklärung, zuletzt aktualisiert am 30. Dezember 2025, sagt, Aufnahmen, Transkripte und Chats würden ausschließlich auf dem Gerät verarbeitet und gespeichert, in einer verschlüsselten SQL-Datenbank, deren Schlüssel der Hersteller nicht besitzt.',
          'Die Erklärung nennt die angeforderten Berechtigungen: Mikrofon, Dateispeicher und optional Mitteilungen über fertige Transkriptionen. Sie ergänzt, dass Apple und Google als Store-Betreiber Absturz- oder Installationsdaten erheben können. Laut Website werden Whisper- und Sprachmodell einmal geladen; weder Website noch Erklärung nennen die Quelle des Downloads.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum fand keinen öffentlichen Quellcode, die Bedingungen untersagen Reverse Engineering, und PromptQuorum hat den Netzwerkverkehr der App nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen mit einem iPhone 14 oder neuer,** die laut Hersteller Meeting-, Vorlesungs- oder Interviewaudio ohne Cloud-Dienst in Text verwandeln möchten.',
          '**Käufer, die eine einmalige Zahlung einem Abo vorziehen** und akzeptieren, dass es keine Testphase gibt.',
          '**Android-Nutzer mit mindestens 8 GB Arbeitsspeicher,** die auf langsamere Transkription nur mit dem Prozessor warten können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Aussagen zur Verarbeitung auf dem Gerät.** Es wurde kein öffentlicher Quellcode gefunden, und PromptQuorum hat den Netzwerkverkehr der App nicht beobachtet.',
          '**Qualität und Tempo.** Die Angabe des Herstellers von 15 Minuten für eine zweistündige Aufnahme ist ungeprüft, und für keine Sprache sind Genauigkeitswerte veröffentlicht.',
          '**Store-Formulierungen.** Der App-Store-Text nennt Viska die „#1 offline voice transcription app“ und empfiehlt sie Ärzten und Anwälten für vertrauliche Notizen; eine Quelle für das Ranking fehlt, PromptQuorum kann nicht bestätigen, dass die App berufliche Verschwiegenheitspflichten erfüllt, und die Bedingungen nennen KI-Ausgaben keine professionelle Beratung.',
          '**Android-Details.** Ein Android-Preis oder eine Dateigröße wurde nicht gelesen, und eine Mac-Version wurde nicht gefunden.',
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
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            Hauptunterschied: 'Transkription auf dem Gerät, mit Mac-Version',
          },
          {
            App: '[Notely Voice](/de/power-local-llm/notely-voice-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Freemium / Open-Source-Build für Android',
            Hauptunterschied: 'Sprachnotizen mit Transkription auf dem Gerät und optionalen Cloud-Funktionen',
          },
          {
            App: '[Memo AI](/de/power-local-llm/memo-ai-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Freemium / Closed Source',
            Hauptunterschied: 'Meeting-Transkription auf dem Desktop mit lokalen Modellen und optionalen Cloud-Schlüsseln',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Viska getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Viska kostenlos?',
            a: 'Nein. Der deutsche App Store führt sie für 7,99 € als Einmalkauf, und laut Hersteller gibt es keine Testphase und kein Abo. Geprüft am 26. Dezember 2026; Preise unterscheiden sich je nach Land und Store.',
          },
          {
            q: 'Funktioniert Viska offline?',
            a: 'Laut Hersteller ja: Whisper- und Sprachmodell werden einmal geladen, danach brauchen Aufnahme, Transkription und Chat keine Verbindung. PromptQuorum hat sie nicht im Flugmodus getestet.',
          },
          {
            q: 'Gibt es Viska für Android?',
            a: 'Ja, laut Website und einem Google-Play-Eintrag, der mehr als 500 Downloads und ein Update vom 23. November 2026 zeigte. Laut FAQ rechnet die Android-Fassung vorerst nur mit dem Prozessor und ist günstiger.',
          },
          {
            q: 'Wer steht hinter Viska?',
            a: 'Laut Datenschutzerklärung und Bedingungen Kickstart Crew LLC; sie nennen texanisches Recht, aber keine Firmenadresse und kein Land.',
          },
          {
            q: 'Welche Version von Viska ist aktuell?',
            a: 'Version 1.9.0, laut [App-Store-Abfrage](https://itunes.apple.com/lookup?id=6757442705) am 21. November 2026 veröffentlicht. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Viska ist eine Sprachnotiz-App im Einmalkauf, die laut Hersteller auf dem Gerät aufnimmt, mit Whisper transkribiert und per lokalem Sprachmodell chattet; empfohlen wird ein iPhone 14 oder neuer, die Android-Fassung ist langsamer. Dagegen sprechen: keine Testphase, unveröffentlichte Modellgrößen und Download-Quelle, kein gefundener öffentlicher Quellcode, teils werbliche Store-Formulierungen, und keine Aussage zu Datenschutz oder Tempo wurde hier getestet. Probieren Sie sie zuerst mit unkritischem Audio und holen Sie vor Aufnahmen anderer Personen deren Einwilligung ein, wie es die Bedingungen verlangen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Viska](https://viskalocal.com/) — Funktionen, FAQ und Datenschutzabschnitt, geprüft am 26. Dezember 2026.',
          '[App-Store-Eintrag](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — Beschreibung, Preis und Plattformen.',
          '[App-Store-Abfrage](https://itunes.apple.com/lookup?id=6757442705) — Version 1.9.0 und Veröffentlichung am 21. November 2026.',
          '[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — Android-Fassung und Update vom 23. November 2026.',
          '[Datenschutzerklärung](https://viskalocal.com/privacy.html) — zuletzt aktualisiert am 30. Dezember 2025.',
          '[Nutzungsbedingungen](https://viskalocal.com/terms.html) — Lizenz, Aufnahmegesetze und KI-Haftungsausschluss.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Whisper Notes Review](/de/power-local-llm/whisper-notes-review) — eine Transkriptions-App auf dem Gerät für iPhone und Mac.',
          '[Notely Voice Review](/de/power-local-llm/notely-voice-review) — Sprachnotizen mit Transkription auf dem Gerät für iPhone und Android.',
          '[Memo AI Review](/de/power-local-llm/memo-ai-review) — eine Meeting-Transkriptions-App für Mac und Windows.',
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
    title: 'Reseña de Viska: pensada para iPhone 14 o posterior, más lenta en Android',
    seoTitle: 'Viska: iPhone 14 o posterior, más lenta en Android',
    intro: 'Viska es una app de pago de notas de voz y transcripción de reuniones para iPhone, iPad y Android que, según su creador, transcribe con Whisper y responde preguntas sobre las transcripciones con un modelo de lenguaje local en el dispositivo. Esta reseña refleja la ficha y la consulta a la App Store, la web del creador con su política de privacidad y sus términos, y la ficha de Google Play, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Viska, notas de reuniones sin conexión para iPhone y Android, dice ejecutar Whisper en el dispositivo; se aconseja iPhone 14 o posterior. Privacidad.',
    twitterDescription: 'Viska, notas de reuniones sin conexión para iPhone y Android, dice ejecutar Whisper en el dispositivo; se aconseja iPhone 14 o posterior. Privacidad.',
    audience: 'Personas que quieren saber qué necesita Viska para funcionar bien, cuánto cuesta, qué se queda en el dispositivo según su política de privacidad y qué afirmaciones dejan abiertas las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Viska',
    targetKeywords: [
      'viska',
      'reseña de viska',
      'app viska',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska transcripción sin conexión',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska (versión 1.9.0, actualizada el 21 de noviembre de 2026) es una app de compra única para iPhone, iPad y Android que, según su creador, transcribe y conversa con tus grabaciones en el dispositivo; se aconseja un iPhone 14 o posterior y la versión de Android es más lenta.** Cada afirmación sobre el procesamiento en el dispositivo y la privacidad es del propio creador; PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para que Viska funcione bien?',
        answer: 'Según las preguntas frecuentes del creador, un iPhone 14 o posterior, o un móvil Android con 8 GB de RAM o más. En Android, los dispositivos más antiguos aún pueden transcribir, pero el chat puede ser más lento. Los modelos Whisper y de lenguaje se descargan una vez y después la app funciona sin conexión, según el creador.',
        bullets: [
          'El archivo de la tienda pesa unos 83 MB y las preguntas frecuentes dicen que los modelos se descargan una vez; no se publica su tamaño.',
          'Es una compra única sin prueba ni suscripción, según el creador, y la versión de Android es más barata.',
          'Según la política de privacidad, el creador no tiene ningún servidor que reciba tus grabaciones y no usa analítica de terceros.',
          'La App Store indica once idiomas de transcripción, incluido el italiano, y la web diez; ni japonés ni coreano figuran en ninguna lista.',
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
        label: 'Antes de instalar Viska',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Viska?',
        anchor: 'what-is-viska',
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
            text: 'Viska graba o importa audio, lo transcribe con Whisper y deja que un modelo de lenguaje local responda preguntas sobre la transcripción, según su creador.',
          },
          {
            type: 'plain-terms',
            text: 'Grabas una reunión o cargas un archivo MP3, WAV o M4A; la app escribe el texto, puedes pedir tareas o un resumen y todo ocurre en el móvil, según el creador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.9.0 salió el 21 de noviembre de 2026 según la consulta a la App Store, Google Play muestra una actualización del 23 de noviembre de 2026 y la app para iPhone apareció el 29 de enero de 2026; no se aplica aviso de proyecto abandonado.',
          'Plataformas: iPhone y iPad (iOS 18.0 o posterior) y Android, según las fichas de las tiendas; no se encontró versión para Mac ni escritorio.',
          'Modelos: Whisper mediante whisper.cpp para la voz, y modelos Llama o Qwen como ejemplos de chat que cita el creador.',
          'Creador: Kickstart Crew LLC, según la política de privacidad y los términos, que indican derecho de Texas pero ninguna dirección ni país de la empresa, así que no se muestra bandera de sede.',
          'Base: ficha y consulta a la App Store, web, política de privacidad, términos y ficha de Google Play, leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Viska. Las afirmaciones sobre privacidad, velocidad y calidad son del propio creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Viska',
        content: '**Viska es de pago, no tiene prueba, está pensada para móviles recientes y sus afirmaciones de privacidad dependen de la palabra del creador porque no se encontró código público.**',
        items: [
          'Lo que la ficha de la tienda no destaca: el creador aconseja un iPhone 14 o posterior, y Android funciona solo con el procesador, por lo que las [preguntas frecuentes](https://viskalocal.com/#faq) la llaman más lenta, la cobran más barata y recomiendan 8 GB de RAM o más.',
          'Límite conocido: no hay prueba gratuita, y las mismas preguntas frecuentes dicen que la exportación a PDF y JSON llegará pronto, así que hoy solo se menciona el texto plano como formato de exportación.',
          'Cuidado: los [términos](https://viskalocal.com/terms.html) te hacen responsable de las leyes de grabación y del consentimiento, dicen que la salida de la IA puede ser errónea y no es asesoramiento profesional, y prohíben la ingeniería inversa; la [política de privacidad](https://viskalocal.com/privacy.html) avisa de que borrar la app o perder el móvil sin copia de seguridad puede dejar los datos irrecuperables.',
          'Redacción que conviene leer con cautela: la web llama «cifrado de extremo a extremo» al almacenamiento en el dispositivo, mientras que la política describe una base de datos SQL cifrada cuyas claves no tiene el creador; PromptQuorum no pudo comprobar ninguna de las dos cosas.',
          'Alternativas: [Whisper Notes](/es/power-local-llm/whisper-notes-review) para transcribir en el dispositivo en iPhone y Mac, [Notely Voice](/es/power-local-llm/notely-voice-review) para iPhone y Android con funciones opcionales en la nube, [Memo AI](/es/power-local-llm/memo-ai-review) en Mac y Windows.',
          'Qué aporta esta página: requisitos de dispositivo, precio y límites en un solo lugar, con cada afirmación atribuida.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Viska.',
      },
      overview: {
        id: 'what-is-viska',
        title: '¿Qué es Viska?',
        content: [
          '**Viska es una app de notas de voz y transcripción de reuniones para iPhone, iPad y Android que, según su creador, hace toda la grabación, transcripción y chat con IA en el dispositivo.** Según la web y el texto de la tienda, grabas o importas audio, obtienes una transcripción con etiquetas de hablante que puedes renombrar, la editas con buscar y reemplazar y pides a un modelo de lenguaje local resúmenes o tareas.',
          'La [web](https://viskalocal.com/) y la [ficha de la App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) describen la misma app, titulada «Viska: Local AI Meeting Notes»; no se encontró otro producto con ese nombre. El editor es Kickstart Crew LLC, según la ficha, la política de privacidad y los términos. La app para iPhone se publicó el 29 de enero de 2026 y el pie de la web aún muestra 2025 como año de copyright.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Viska es una descarga de pago desde la App Store y Google Play, y la web enlaza ambas.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            'Opción': 'Android',
            'Cómo conseguirla': '[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            'Opción': 'Términos de uso',
            'Cómo conseguirla': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: 'Versión revisada: 1.9.0, publicada el 21 de noviembre de 2026 según la consulta a la App Store; Google Play muestra una actualización del 23 de noviembre de 2026, que es la última actualización del creador en el momento de la comprobación. El precio en la App Store de España es €7.99 para la app de iPhone y iPad, una compra única según el creador; no se leyó el precio en Google Play y las preguntas frecuentes dicen que la versión de Android cuesta menos. La App Store indica unos 83 MB. PromptQuorum no descargó ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**El creador aconseja un iPhone 14 o posterior y un móvil Android con 8 GB de RAM o más; las fuentes no dan tamaños de modelo ni espacio libre.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS 18.0 o posterior; iPhone 14 o posterior aconsejado para el mejor rendimiento',
          },
          {
            Elemento: 'Android',
            'Qué dicen las fuentes': 'Se aconsejan 8 GB de RAM o más; por ahora solo procesador, más lento que iPhone',
          },
          {
            Elemento: 'Modelos',
            'Qué dicen las fuentes': 'Whisper para la voz y modelos Llama o Qwen para el chat, descargados una vez; tamaños no publicados',
          },
          {
            Elemento: 'Velocidad de transcripción',
            'Qué dicen las fuentes': 'Unos 15 minutos para una grabación de 2 horas en iPhone 14 o posterior, según el creador',
          },
          {
            Elemento: 'Idiomas',
            'Qué dicen las fuentes': 'Diez en la web, once en el texto de la App Store (añade italiano); ninguna lista incluye japonés ni coreano',
          },
        ],
        note: 'No se publican tamaños de modelo ni espacio libre, y la cifra de velocidad es del creador, así que se desconoce la velocidad en tu móvil.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web o del texto de la App Store del creador; nada se ha probado.**',
        ],
        items: [
          '**Grabación e importación.** Grabación con un toque, más importación de archivos MP3, WAV y M4A hechos en otro sitio.',
          '**Transcripción.** Voz a texto basada en Whisper en el dispositivo; el texto de la App Store añade etiquetas automáticas de hablante que puedes renombrar.',
          '**Chat con tu audio.** Un modelo de lenguaje local, con Llama y Qwen como ejemplos citados, responde preguntas y redacta resúmenes o tareas a partir de una transcripción.',
          '**Edición y búsqueda.** Edita transcripciones, usa buscar y reemplazar para errores recurrentes y busca en grabaciones anteriores.',
          '**Almacenamiento y copia.** Las transcripciones y los chats están en una base de datos local cifrada, con exportación e importación cifradas para pasar a un móvil nuevo.',
          '**Exportación.** Hoy, texto plano; PDF y JSON figuran como «próximamente».',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, Viska no recoge, almacena ni vende datos personales, no necesita cuenta, no tiene ningún servidor que reciba tus datos y no usa analítica de terceros como Google Analytics, Firebase o Mixpanel.** La política, actualizada por última vez el 30 de diciembre de 2025, dice que las grabaciones, transcripciones y chats se procesan y almacenan solo en el dispositivo, en una base de datos SQL cifrada cuyas claves no tiene el creador.',
          'La política enumera los permisos que pide la app: micrófono, almacenamiento de archivos y, opcionalmente, notificaciones de transcripciones terminadas. Añade que Apple y Google pueden recoger datos de fallos o instalaciones como operadores de las tiendas. La web dice que los modelos Whisper y de lenguaje se descargan una vez; ni ella ni la política nombran el origen de la descarga.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. PromptQuorum no encontró código público, los términos prohíben la ingeniería inversa y PromptQuorum no ha inspeccionado el tráfico de red de la app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas con un iPhone 14 o posterior** que quieren convertir en texto audio de reuniones, clases o entrevistas sin un servicio en la nube, según el creador.',
          '**Compradores que prefieren un solo pago a una suscripción** y aceptan que no haya prueba gratuita.',
          '**Usuarios de Android con 8 GB de RAM o más** que pueden esperar una transcripción más lenta, solo con el procesador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Afirmaciones sobre el procesamiento en el dispositivo.** No se encontró código público y PromptQuorum no observó el tráfico de red de la app.',
          '**Calidad y velocidad.** La cifra de 15 minutos del creador para una grabación de dos horas no está verificada y no se publica precisión para ningún idioma.',
          '**Redacción de la tienda.** El texto de la App Store llama a Viska la «#1 offline voice transcription app» y la propone a médicos y abogados para notas confidenciales; no se da fuente del ranking, PromptQuorum no puede confirmar que cumpla deberes de confidencialidad profesional y los términos dicen que la salida de la IA no es asesoramiento profesional.',
          '**Detalles de Android.** No se leyó el precio ni el tamaño en Android y no se encontró versión para Mac.',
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
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'Transcripción en el dispositivo, con versión para Mac',
          },
          {
            App: '[Notely Voice](/es/power-local-llm/notely-voice-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Freemium / versión Android de código abierto',
            'Diferencia clave': 'Notas de voz con transcripción en el dispositivo y funciones opcionales en la nube',
          },
          {
            App: '[Memo AI](/es/power-local-llm/memo-ai-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Transcripción de reuniones de escritorio con modelos locales y claves en la nube opcionales',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Viska.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Viska?',
            a: 'No. La App Store de España la lista a €7.99 como compra única, y según el creador no hay prueba ni suscripción. Comprobado el 26 de diciembre de 2026; los precios varían según el país y la tienda.',
          },
          {
            q: '¿Funciona Viska sin conexión?',
            a: 'Según el creador, sí: los modelos Whisper y de lenguaje se descargan una vez y luego grabar, transcribir y chatear no requieren conexión. PromptQuorum no la ha probado en modo avión.',
          },
          {
            q: '¿Está Viska disponible en Android?',
            a: 'Sí, según la web y una ficha de Google Play que mostraba más de 500 descargas y una actualización del 23 de noviembre de 2026. Las preguntas frecuentes dicen que la versión de Android funciona por ahora solo con el procesador y cuesta menos.',
          },
          {
            q: '¿Quién crea Viska?',
            a: 'Kickstart Crew LLC, según la política de privacidad y los términos; indican derecho de Texas y ninguna dirección ni país de la empresa.',
          },
          {
            q: '¿Cuál es la última versión de Viska?',
            a: 'La 1.9.0, publicada el 21 de noviembre de 2026 según la [consulta a la App Store](https://itunes.apple.com/lookup?id=6757442705). Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Viska es una app de notas de voz de compra única que, según su creador, graba, transcribe con Whisper y conversa con un modelo de lenguaje local en el dispositivo; se aconseja un iPhone 14 o posterior y la versión de Android es más lenta. En contra: no hay prueba gratuita, no se publican los tamaños de modelo ni el origen de la descarga, no se encontró código público, parte del texto de la tienda es promocional y ninguna de sus afirmaciones de privacidad o velocidad se probó aquí. Pruébala primero con audio no sensible y obtén el consentimiento de las personas que grabes, como exigen los términos.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Viska](https://viskalocal.com/) — funciones, preguntas frecuentes y sección de privacidad, comprobadas el 26 de diciembre de 2026.',
          '[Ficha de la App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — descripción, precio y plataformas.',
          '[Consulta a la App Store](https://itunes.apple.com/lookup?id=6757442705) — versión 1.9.0 y fecha de publicación del 21 de noviembre de 2026.',
          '[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — versión de Android y actualización del 23 de noviembre de 2026.',
          '[Política de privacidad](https://viskalocal.com/privacy.html) — actualizada por última vez el 30 de diciembre de 2025.',
          '[Términos de uso](https://viskalocal.com/terms.html) — licencia, leyes de grabación y aviso sobre la IA.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — una app de transcripción en el dispositivo para iPhone y Mac.',
          '[Reseña de Notely Voice](/es/power-local-llm/notely-voice-review) — notas de voz con transcripción en el dispositivo para iPhone y Android.',
          '[Reseña de Memo AI](/es/power-local-llm/memo-ai-review) — una app de transcripción de reuniones para Mac y Windows.',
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
    title: 'Avis sur Viska : pensée pour iPhone 14 et plus, plus lente sur Android',
    seoTitle: 'Viska : iPhone 14 ou plus, plus lente sur Android',
    intro: 'Viska est une application payante de notes vocales et de transcription de réunions pour iPhone, iPad et Android qui, selon son éditeur, transcrit avec Whisper et répond aux questions sur les transcriptions avec un modèle de langage local sur l’appareil. Cet avis reflète la fiche et la requête App Store, le site de l’éditeur avec sa politique de confidentialité et ses conditions, et la fiche Google Play, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Viska, notes de réunion hors ligne pour iPhone et Android, dit exécuter Whisper sur l’appareil ; iPhone 14 ou plus conseillé. Confidentialité.',
    twitterDescription: 'Viska, notes de réunion hors ligne pour iPhone et Android, dit exécuter Whisper sur l’appareil ; iPhone 14 ou plus conseillé. Confidentialité.',
    audience: 'Les personnes qui veulent savoir ce que Viska exige pour bien fonctionner, ce qu’elle coûte, ce qui reste sur l’appareil selon sa politique de confidentialité et quelles affirmations les sources laissent ouvertes.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Viska',
    targetKeywords: [
      'viska',
      'avis viska',
      'application viska',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska transcription hors ligne',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska (version 1.9.0, mise à jour le 21 novembre 2026) est une application en achat unique pour iPhone, iPad et Android qui, selon son éditeur, transcrit vos enregistrements et dialogue avec eux sur l’appareil ; un iPhone 14 ou plus est conseillé et la version Android est plus lente.** Chaque affirmation sur le traitement sur l’appareil et la confidentialité est celle de l’éditeur ; PromptQuorum n’a pas testé l’application.',
    quickAnswerTop: {
      fr: {
        question: 'De quoi ai-je besoin pour que Viska fonctionne bien ?',
        answer: 'Selon la FAQ de l’éditeur, d’un iPhone 14 ou plus récent, ou d’un téléphone Android avec 8 Go de RAM ou plus. Sur Android, les appareils plus anciens peuvent encore transcrire, mais le chat peut être plus lent. Les modèles Whisper et de langage se téléchargent une fois, puis l’application fonctionne hors ligne, selon l’éditeur.',
        bullets: [
          'Le fichier du store pèse environ 83 Mo et la FAQ indique que les modèles sont téléchargés une fois ; leur taille n’est pas publiée.',
          'C’est un achat unique sans essai ni abonnement, selon l’éditeur, et la version Android est moins chère.',
          'Selon la politique de confidentialité, l’éditeur n’exploite aucun serveur qui reçoit vos enregistrements et n’utilise aucune analyse tierce.',
          'L’App Store indique onze langues de transcription dont l’italien, le site dix ; ni le japonais ni le coréen ne figurent dans l’une ou l’autre liste.',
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
        label: 'Avant d’installer Viska',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Viska ?',
        anchor: 'what-is-viska',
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
            text: 'Viska enregistre ou importe de l’audio, le transcrit avec Whisper et laisse un modèle de langage local répondre aux questions sur la transcription, selon son éditeur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous enregistrez une réunion ou chargez un fichier MP3, WAV ou M4A ; l’application écrit le texte, vous pouvez demander les tâches ou un résumé, et tout se passe sur le téléphone, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 1.9.0 est sortie le 21 novembre 2026 selon la requête App Store, Google Play affiche une mise à jour du 23 novembre 2026 et l’application iPhone est apparue le 29 janvier 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Plateformes : iPhone et iPad (iOS 18.0 ou plus récent) et Android, selon les fiches des stores ; aucune version Mac ou bureau n’a été trouvée.',
          'Modèles : Whisper via whisper.cpp pour la voix, et des modèles Llama ou Qwen comme exemples de chat cités par l’éditeur.',
          'Éditeur : Kickstart Crew LLC, selon la politique de confidentialité et les conditions, qui citent le droit du Texas mais aucune adresse ni pays de société ; aucun drapeau de siège n’est donc affiché.',
          'Base : fiche et requête App Store, site, politique de confidentialité, conditions et fiche Google Play, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Viska. Les affirmations sur la confidentialité, la vitesse et la qualité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Viska',
        content: '**Viska est payante, sans essai, pensée pour les téléphones récents, et ses affirmations de confidentialité reposent sur la parole de l’éditeur car aucun code source public n’a été trouvé.**',
        items: [
          'Ce que la fiche du store ne met pas en avant : l’éditeur conseille un iPhone 14 ou plus, et Android ne calcule qu’avec le processeur ; la [FAQ](https://viskalocal.com/#faq) la dit donc plus lente, la vend moins cher et recommande 8 Go de RAM ou plus.',
          'Limite connue : il n’y a pas d’essai gratuit, et la même FAQ indique que l’export PDF et JSON arrive bientôt ; le texte brut est donc le seul format d’export cité aujourd’hui.',
          'Prudence : les [conditions](https://viskalocal.com/terms.html) vous rendent responsable des lois sur l’enregistrement et du consentement, précisent que les sorties de l’IA peuvent être erronées et ne constituent pas un conseil professionnel, et interdisent la rétro-ingénierie ; la [politique de confidentialité](https://viskalocal.com/privacy.html) avertit que supprimer l’application ou perdre le téléphone sans sauvegarde peut rendre les données irrécupérables.',
          'Formulation à lire avec prudence : le site qualifie le stockage sur l’appareil de « chiffré de bout en bout », alors que la politique décrit une base SQL chiffrée dont l’éditeur ne détient pas les clés ; PromptQuorum n’a pu vérifier ni l’un ni l’autre.',
          'Alternatives : [Whisper Notes](/fr/power-local-llm/whisper-notes-review) pour la transcription sur l’appareil sur iPhone et Mac, [Notely Voice](/fr/power-local-llm/notely-voice-review) pour iPhone et Android avec des fonctions cloud optionnelles, [Memo AI](/fr/power-local-llm/memo-ai-review) sur Mac et Windows.',
          'Ce que cette page apporte : exigences d’appareil, prix et limites au même endroit, chaque affirmation étant attribuée.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Viska.',
      },
      overview: {
        id: 'what-is-viska',
        title: 'Qu’est-ce que Viska ?',
        content: [
          '**Viska est une application de notes vocales et de transcription de réunions pour iPhone, iPad et Android qui, selon son éditeur, fait tout l’enregistrement, la transcription et le chat IA sur l’appareil.** Selon le site et le texte du store, vous enregistrez ou importez de l’audio, obtenez une transcription avec des étiquettes de locuteur renommables, la modifiez par rechercher-remplacer et demandez à un modèle de langage local des résumés ou des tâches.',
          'Le [site](https://viskalocal.com/) et la [fiche App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) décrivent la même application, intitulée « Viska: Local AI Meeting Notes » ; aucun autre produit de ce nom n’a été trouvé. L’éditeur est Kickstart Crew LLC, selon la fiche, la politique de confidentialité et les conditions. L’application iPhone est référencée depuis le 29 janvier 2026 et le pied de page du site affiche encore 2025 comme année de copyright.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Viska est un téléchargement payant depuis l’App Store et Google Play, et le site renvoie vers les deux.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            Option: 'Android',
            'Comment l’obtenir': '[Fiche Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            Option: 'Conditions d’utilisation',
            'Comment l’obtenir': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: 'Version examinée : 1.9.0, publiée le 21 novembre 2026 selon la requête App Store ; Google Play affiche une mise à jour du 23 novembre 2026, la dernière mise à jour de l’éditeur au moment de la vérification. Le prix sur l’App Store français est de 7,99 € pour l’application iPhone et iPad, un achat unique selon l’éditeur ; le prix Google Play n’a pas été lu, et la FAQ dit que la version Android coûte moins cher. L’App Store indique environ 83 Mo. PromptQuorum n’a pas téléchargé ni exécuté l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**L’éditeur conseille un iPhone 14 ou plus et un téléphone Android avec 8 Go de RAM ou plus ; les sources ne donnent ni taille de modèle ni espace libre.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS 18.0 ou plus récent ; iPhone 14 ou plus conseillé pour les meilleures performances',
          },
          {
            'Élément': 'Android',
            'Ce que disent les sources': '8 Go de RAM ou plus conseillés ; processeur seul pour l’instant, plus lent que l’iPhone',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Whisper pour la voix et modèles Llama ou Qwen pour le chat, téléchargés une fois ; tailles non publiées',
          },
          {
            'Élément': 'Vitesse de transcription',
            'Ce que disent les sources': 'Environ 15 minutes pour un enregistrement de 2 heures sur iPhone 14 ou plus, selon l’éditeur',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': 'Dix sur le site, onze dans le texte de l’App Store (ajoute l’italien) ; aucune liste n’inclut le japonais ni le coréen',
          },
        ],
        note: 'Les tailles de modèle et l’espace libre ne sont pas publiés, et la vitesse indiquée est celle de l’éditeur ; la vitesse sur votre téléphone est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site ou du texte App Store de l’éditeur ; rien n’a été testé.**',
        ],
        items: [
          '**Enregistrement et import.** Enregistrement d’une touche, plus import de fichiers MP3, WAV et M4A réalisés ailleurs.',
          '**Transcription.** Reconnaissance vocale basée sur Whisper sur l’appareil ; le texte App Store ajoute des étiquettes de locuteur automatiques que vous pouvez renommer.',
          '**Chat avec votre audio.** Un modèle de langage local, avec Llama et Qwen cités en exemples, répond aux questions et rédige des résumés ou des tâches à partir d’une transcription.',
          '**Édition et recherche.** Modifier les transcriptions, utiliser rechercher-remplacer pour les erreurs récurrentes et chercher dans les enregistrements passés.',
          '**Stockage et sauvegarde.** Transcriptions et chats sont dans une base locale chiffrée, avec export et import chiffrés pour passer à un nouveau téléphone.',
          '**Export.** Texte brut aujourd’hui ; PDF et JSON sont annoncés comme « bientôt ».',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, Viska ne collecte, ne stocke ni ne vend aucune donnée personnelle, n’exige aucun compte, n’exploite aucun serveur qui reçoit vos données et n’utilise aucune analyse tierce comme Google Analytics, Firebase ou Mixpanel.** La politique, mise à jour pour la dernière fois le 30 décembre 2025, indique que les enregistrements, transcriptions et chats sont traités et stockés uniquement sur l’appareil, dans une base SQL chiffrée dont l’éditeur ne détient pas les clés.',
          'La politique énumère les autorisations demandées : micro, stockage de fichiers et, en option, notifications de fin de transcription. Elle ajoute qu’Apple et Google peuvent collecter des données de plantage ou d’installation en tant qu’exploitants de stores. Le site dit que les modèles Whisper et de langage sont téléchargés une fois ; ni lui ni la politique ne nomment la source du téléchargement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, non des résultats d’audit. PromptQuorum n’a trouvé aucun code source public, les conditions interdisent la rétro-ingénierie et PromptQuorum n’a pas inspecté le trafic réseau de l’application.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes avec un iPhone 14 ou plus** qui veulent transformer l’audio de réunions, cours ou entretiens en texte sans service cloud, selon l’éditeur.',
          '**Les acheteurs qui préfèrent un paiement unique à un abonnement** et acceptent l’absence d’essai gratuit.',
          '**Les utilisateurs d’Android avec 8 Go de RAM ou plus** qui peuvent attendre une transcription plus lente, au processeur seul.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Affirmations sur le traitement sur l’appareil.** Aucun code source public n’a été trouvé et PromptQuorum n’a pas observé le trafic réseau de l’application.',
          '**Qualité et vitesse.** Le chiffre de 15 minutes de l’éditeur pour un enregistrement de deux heures n’est pas vérifié, et aucune précision n’est publiée pour aucune langue.',
          '**Formulations du store.** Le texte App Store qualifie Viska de « #1 offline voice transcription app » et la propose aux médecins et avocats pour des notes confidentielles ; aucune source n’est donnée pour ce classement, PromptQuorum ne peut confirmer qu’elle respecte les devoirs de confidentialité professionnelle, et les conditions disent que les sorties de l’IA ne sont pas un conseil professionnel.',
          '**Détails Android.** Ni prix ni taille de fichier Android n’ont été lus, et aucune version Mac n’a été trouvée.',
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
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence principale': 'Transcription sur l’appareil, avec une version Mac',
          },
          {
            Appli: '[Notely Voice](/fr/power-local-llm/notely-voice-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Freemium / version Android open source',
            'Différence principale': 'Notes vocales avec transcription sur l’appareil et fonctions cloud optionnelles',
          },
          {
            Appli: '[Memo AI](/fr/power-local-llm/memo-ai-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Freemium / code fermé',
            'Différence principale': 'Transcription de réunions sur ordinateur avec modèles locaux et clés cloud optionnelles',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque appli. Aucune n’a été testée face à Viska.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Viska est-elle gratuite ?',
            a: 'Non. L’App Store français la propose à 7,99 € en achat unique, et selon l’éditeur il n’y a ni essai ni abonnement. Vérifié le 26 décembre 2026 ; les prix varient selon le pays et le store.',
          },
          {
            q: 'Viska fonctionne-t-elle hors ligne ?',
            a: 'Selon l’éditeur, oui : les modèles Whisper et de langage sont téléchargés une fois, puis l’enregistrement, la transcription et le chat n’ont plus besoin de connexion. PromptQuorum ne l’a pas testée en mode avion.',
          },
          {
            q: 'Viska existe-t-elle sur Android ?',
            a: 'Oui, selon le site et une fiche Google Play affichant plus de 500 téléchargements et une mise à jour du 23 novembre 2026. La FAQ dit que la version Android n’utilise pour l’instant que le processeur et coûte moins cher.',
          },
          {
            q: 'Qui édite Viska ?',
            a: 'Kickstart Crew LLC, selon la politique de confidentialité et les conditions ; elles citent le droit du Texas et aucune adresse ni pays de société.',
          },
          {
            q: 'Quelle est la dernière version de Viska ?',
            a: 'La 1.9.0, publiée le 21 novembre 2026 selon la [requête App Store](https://itunes.apple.com/lookup?id=6757442705). Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Viska est une application de notes vocales en achat unique qui, selon son éditeur, enregistre, transcrit avec Whisper et dialogue avec un modèle de langage local sur l’appareil ; un iPhone 14 ou plus est conseillé et la version Android est plus lente. En revanche, il n’y a pas d’essai, les tailles de modèle et la source du téléchargement ne sont pas publiées, aucun code source public n’a été trouvé, certaines formulations du store sont promotionnelles et aucune de ses affirmations sur la confidentialité ou la vitesse n’a été testée ici. Essayez-la d’abord avec de l’audio non sensible et obtenez le consentement des personnes enregistrées, comme l’exigent les conditions.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Viska](https://viskalocal.com/) — fonctions, FAQ et section confidentialité, vérifiés le 26 décembre 2026.',
          '[Fiche App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — description, prix et plateformes.',
          '[Requête App Store](https://itunes.apple.com/lookup?id=6757442705) — version 1.9.0 et date de publication du 21 novembre 2026.',
          '[Fiche Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — version Android et mise à jour du 23 novembre 2026.',
          '[Politique de confidentialité](https://viskalocal.com/privacy.html) — dernière mise à jour le 30 décembre 2025.',
          '[Conditions d’utilisation](https://viskalocal.com/terms.html) — licence, lois sur l’enregistrement et avertissement sur l’IA.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Whisper Notes](/fr/power-local-llm/whisper-notes-review) — une appli de transcription sur l’appareil pour iPhone et Mac.',
          '[Avis Notely Voice](/fr/power-local-llm/notely-voice-review) — notes vocales avec transcription sur l’appareil pour iPhone et Android.',
          '[Avis Memo AI](/fr/power-local-llm/memo-ai-review) — une appli de transcription de réunions pour Mac et Windows.',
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
    title: 'Viskaレビュー：iPhone 14以降向け、Androidは低速',
    seoTitle: 'Viska：iPhone 14以降推奨、Androidは低速',
    intro: 'Viskaは、iPhone・iPad・Android向けの有料の音声メモ・会議文字起こしアプリで、開発元によるとWhisperで文字起こしし、文字起こしへの質問には端末上のローカル言語モデルが答えます。このレビューは、2026年12月26日に確認したApp Storeのページと照会結果、開発元サイトのプライバシーポリシーと利用規約、Google Playのページに基づいています。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'iPhone・Android向けのオフライン会議メモアプリViskaは、開発元によるとWhisperを端末上で実行。iPhone 14以降を推奨。対応環境とプライバシーを解説。',
    twitterDescription: 'iPhone・Android向けのオフライン会議メモアプリViskaは、開発元によるとWhisperを端末上で実行。iPhone 14以降を推奨。対応環境とプライバシーを解説。',
    audience: 'Viskaが快適に動く条件、価格、プライバシーポリシー上で端末に残るもの、情報源が確認できていない点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Viskaレビュー',
    targetKeywords: [
      'viska',
      'viska レビュー',
      'viska アプリ',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska オフライン 文字起こし',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska（バージョン1.9.0、2026年11月21日更新）は、iPhone・iPad・Android向けの買い切りアプリで、開発元によると録音の文字起こしとチャットを端末上で行います。iPhone 14以降が推奨で、Android版は低速です。** 端末上での処理とプライバシーに関する記述はすべて開発元自身の主張で、PromptQuorumはアプリを検証していません。',
    quickAnswerTop: {
      ja: {
        question: 'Viskaを快適に動かすには何が必要ですか？',
        answer: '開発元のFAQによれば、iPhone 14以降、またはRAM 8GB以上のAndroidスマートフォンです。Androidでは古い端末でも文字起こしはできますが、チャットは遅くなることがあります。WhisperモデルとAIチャット用モデルは一度ダウンロードすれば、その後はオフラインで動くと開発元は説明しています。',
        bullets: [
          'ストア上のファイルサイズは約83MBで、FAQによればモデルは一度ダウンロードされます。モデルのサイズは公表されていません。',
          '開発元によると、試用なし・サブスクなしの買い切りで、Android版はより安く設定されています。',
          'プライバシーポリシーによれば、開発元は録音を受け取るサーバーを運用せず、第三者の分析も使いません。',
          'App Storeの文字起こし対応言語はイタリア語を含む11言語、サイトは10言語で、どちらの一覧にも日本語と韓国語は含まれません。',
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
        label: 'Viskaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Viskaとは',
        anchor: 'what-is-viska',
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
            text: 'Viskaは、開発元によると、音声を録音または取り込み、Whisperで文字起こしし、ローカル言語モデルが文字起こしへの質問に答えるアプリです。',
          },
          {
            type: 'plain-terms',
            text: '会議を録音するか、MP3・WAV・M4Aファイルを読み込むと、アプリがテキストにし、やるべきことや要約を尋ねられます。開発元によれば、すべてスマートフォン上で行われます。',
          },
        ],
        items: [
          '保守状況：バージョン1.9.0はApp Store照会で2026年11月21日公開、Google Playでは2026年11月23日の更新が表示され、iPhone版は2026年1月29日に初登場しました。更新停止の警告は該当しません。',
          '対応環境：iPhoneとiPad（iOS 18.0以降）とAndroid（各ストアのページによる）。MacやデスクトップのバージョンはPromptQuorumの確認では見つかりませんでした。',
          'モデル：音声にはwhisper.cpp経由のWhisper、チャットの例として開発元はLlamaやQwen系のモデルを挙げています。',
          '開発元：Kickstart Crew LLC（プライバシーポリシーと利用規約による）。準拠法としてテキサス州法の記載はありますが、会社の住所や国の記載はないため、本社国のフラグは表示しません。',
          '根拠：App Storeのページと照会、サイト、プライバシーポリシー、利用規約、Google Playのページを2026年12月26日に確認。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはViskaのインストール、実行、計測を行っていません。プライバシー、速度、品質に関する記述は開発元自身の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Viskaをインストールする前に',
        content: '**Viskaは有料で試用がなく、新しめのスマートフォン向けに作られており、公開ソースコードが見つからなかったため、プライバシーの主張は開発元の言葉に頼っています。**',
        items: [
          'ストアのページが前面に出していない点：開発元はiPhone 14以降を推奨しており、AndroidはCPUのみで動くため、[FAQ](https://viskalocal.com/#faq)は低速で価格も安く、RAM 8GB以上を推奨すると説明しています。',
          '既知の制限：無料の試用はなく、同じFAQでPDFとJSONの書き出しは近日対応とされているため、現在挙げられている書き出し形式はテキストのみです。',
          '注意：[利用規約](https://viskalocal.com/terms.html)は、録音に関する法令と同意への責任を利用者に負わせ、AIの出力は誤りを含みうるもので専門家の助言ではないとし、リバースエンジニアリングを禁じています。[プライバシーポリシー](https://viskalocal.com/privacy.html)は、バックアップなしでアプリを削除したり端末を紛失したりするとデータが復元できなくなる場合があると警告しています。',
          '読み方に注意したい表現：サイトは端末内の保存を「エンドツーエンドで暗号化」と呼ぶ一方、ポリシーは鍵を開発元が持たない暗号化SQLデータベースと説明しています。PromptQuorumはどちらも確認できませんでした。',
          '代替：iPhoneとMacの端末内文字起こしなら[Whisper Notes](/ja/power-local-llm/whisper-notes-review)、任意のクラウド機能付きでiPhoneとAndroidなら[Notely Voice](/ja/power-local-llm/notely-voice-review)、MacとWindowsなら[Memo AI](/ja/power-local-llm/memo-ai-review)。',
          'このページが加えるもの：端末の要件、価格、制限を1か所にまとめ、各記述に出典を付けています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはViskaのインストールも検証も行っていません。',
      },
      overview: {
        id: 'what-is-viska',
        title: 'Viskaとは',
        content: [
          '**Viskaは、iPhone・iPad・Android向けの音声メモ・会議文字起こしアプリで、開発元によると録音、文字起こし、AIチャットのすべてを端末上で行います。** サイトとストアの説明によれば、音声を録音または取り込み、名前を変更できる話者ラベル付きの文字起こしを得て、検索と置換で編集し、ローカル言語モデルに要約や行動項目を尋ねられます。',
          '[サイト](https://viskalocal.com/)と[App Storeのページ](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)は同じアプリを指し、名称は「Viska: Local AI Meeting Notes」です。同名の別製品は見つかりませんでした。発行元はKickstart Crew LLCです（ストアのページ、プライバシーポリシー、利用規約による）。iPhone版は2026年1月29日に公開され、サイトのフッターには著作権年として今も2025年が表示されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Viskaは、App StoreとGoogle Playから有料でダウンロードし、サイトは両方へリンクしています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '入手方法': '[App Storeのページ](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            '項目': 'Android',
            '入手方法': '[Google Playのページ](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            '項目': '利用規約',
            '入手方法': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: '確認したバージョン：1.9.0（App Store照会で2026年11月21日公開）。Google Playでは2026年11月23日の更新が表示されており、確認時点での開発元の最新更新です。日本のApp Storeでの価格はiPhone・iPad版が¥1,100で、開発元によると買い切りです。Google Playの価格は確認しておらず、FAQはAndroid版のほうが安いと説明しています。App Storeのサイズ表示は約83MBです。PromptQuorumはアプリをダウンロード・実行していません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**開発元の推奨はiPhone 14以降とRAM 8GB以上のAndroidで、情報源にモデルのサイズや空き容量の記載はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '情報源の記載': 'iOS 18.0以降。最高の性能にはiPhone 14以降を推奨',
          },
          {
            '項目': 'Android',
            '情報源の記載': 'RAM 8GB以上を推奨。現状はCPUのみで、iPhoneより低速',
          },
          {
            '項目': 'モデル',
            '情報源の記載': '音声にWhisper、チャットにLlamaまたはQwen系モデル。一度ダウンロード。サイズは非公表',
          },
          {
            '項目': '文字起こし速度',
            '情報源の記載': '開発元によると、iPhone 14以降で2時間の録音が約15分',
          },
          {
            '項目': '対応言語',
            '情報源の記載': 'サイトは10言語、App Storeの説明は11言語（イタリア語を追加）。どちらの一覧にも日本語と韓国語は含まれない',
          },
        ],
        note: 'モデルのサイズと空き容量は公表されておらず、速度の数値は開発元によるものです。お使いのスマートフォンでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元のサイトとApp Storeの説明に基づくもので、検証はしていません。**',
        ],
        items: [
          '**録音と取り込み。** ワンタップ録音と、他で作成したMP3・WAV・M4Aファイルの取り込み。',
          '**文字起こし。** 端末上のWhisperベースの音声認識。App Storeの説明では、名前を変更できる話者ラベルの自動付与も挙げられています。',
          '**音声とのチャット。** ローカル言語モデル（例としてLlamaとQwenが挙げられています）が、文字起こしへの質問に答え、要約や行動項目を作成します。',
          '**編集と検索。** 文字起こしの編集、繰り返し出る誤りの検索と置換、過去の録音の検索。',
          '**保存とバックアップ。** 文字起こしとチャットは暗号化されたローカルデータベースに保存され、新しいスマートフォンへ移すための暗号化された書き出しと取り込みがあります。',
          '**書き出し。** 現在はテキストのみ。PDFとJSONは近日対応とされています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、Viskaは個人データを収集・保存・販売せず、アカウントも不要で、データを受け取るサーバーを運用せず、Google Analytics、Firebase、Mixpanelのような第三者の分析も使いません。** 2025年12月30日に最終更新されたポリシーは、録音、文字起こし、チャットは端末上でのみ処理・保存され、開発元が鍵を持たない暗号化SQLデータベースに入ると説明しています。',
          'ポリシーはアプリが求める権限として、マイク、ファイルストレージ、そして任意で文字起こし完了の通知を挙げています。AppleとGoogleがストア運営者としてクラッシュやインストールのデータを収集する場合があるとも記しています。サイトによればWhisperと言語モデルは一度だけダウンロードされますが、サイトもポリシーもダウンロード元を明記していません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の主張であり、監査結果ではありません。PromptQuorumは公開ソースコードを見つけられず、利用規約はリバースエンジニアリングを禁じており、アプリのネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhone 14以降をお使いの方**で、開発元によればクラウドサービスなしで会議・講義・インタビューの音声をテキストにしたい方。',
          '**サブスクより1回払いを好む購入者**で、無料試用がないことを受け入れられる方。',
          '**RAM 8GB以上のAndroidユーザー**で、CPUのみの低速な文字起こしを待てる方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**端末上での処理という主張。** 公開ソースコードは見つからず、PromptQuorumはアプリのネットワーク通信を確認していません。',
          '**品質と速度。** 2時間の録音が約15分という開発元の数値は未検証で、どの言語についても精度の数値は公表されていません。',
          '**ストア上の表現。** App Storeの説明はViskaを「#1 offline voice transcription app」と呼び、医師や弁護士の機密メモ用途を挙げています。順位の根拠は示されておらず、職業上の守秘義務を満たすかをPromptQuorumは確認できず、利用規約はAIの出力を専門家の助言ではないとしています。',
          '**Androidの詳細。** Android版の価格とファイルサイズは確認しておらず、Mac版は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '価格／ライセンス': '有料／クローズドソース',
            '主な違い': 'Mac版もある端末内文字起こし',
          },
          {
            'アプリ': '[Notely Voice](/ja/power-local-llm/notely-voice-review)',
            '対応環境': 'iPhone、Android',
            '価格／ライセンス': 'フリーミアム／Android版はオープンソース',
            '主な違い': '端末内の文字起こしと任意のクラウド機能を備えた音声メモ',
          },
          {
            'アプリ': '[Memo AI](/ja/power-local-llm/memo-ai-review)',
            '対応環境': 'Mac、Windows',
            '価格／ライセンス': 'フリーミアム／クローズドソース',
            '主な違い': 'ローカルモデルと任意のクラウドキーを使うデスクトップの会議文字起こし',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの現在の価格・ライセンス・対応環境は各ページでご確認ください。Viskaとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Viskaは無料ですか？',
            a: 'いいえ。日本のApp Storeでは¥1,100の買い切りで、開発元によると試用もサブスクもありません。2026年12月26日確認。価格は国やストアによって異なります。',
          },
          {
            q: 'Viskaはオフラインで動きますか？',
            a: '開発元によれば、WhisperモデルとAIチャット用モデルを一度ダウンロードすれば、録音・文字起こし・チャットに接続は不要です。PromptQuorumは機内モードでは試していません。',
          },
          {
            q: 'ViskaにはAndroid版がありますか？',
            a: 'はい。サイトと、500以上のダウンロードと2026年11月23日の更新が表示されたGoogle Playのページによります。FAQは、Android版は現状CPUのみで動き、価格が安いと説明しています。',
          },
          {
            q: 'Viskaを作っているのは誰ですか？',
            a: 'プライバシーポリシーと利用規約によればKickstart Crew LLCです。テキサス州法の記載はありますが、会社の住所や国の記載はありません。',
          },
          {
            q: 'Viskaの最新バージョンは？',
            a: '[App Store照会](https://itunes.apple.com/lookup?id=6757442705)では、2026年11月21日公開の1.9.0です。2026年12月26日確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Viskaは、開発元によれば端末上で録音し、Whisperで文字起こしし、ローカル言語モデルとチャットできる買い切りの音声メモアプリで、iPhone 14以降が推奨、Android版は低速です。一方で、無料試用がないこと、モデルのサイズとダウンロード元が非公表であること、公開ソースコードが見つからないこと、ストアの表現に宣伝色があること、プライバシーや速度の主張を今回検証していないことは留意点です。まず機密性の低い音声で試し、録音する相手には利用規約が求めるとおり同意を得てください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Viskaのサイト](https://viskalocal.com/) — 機能、FAQ、プライバシーの項。2026年12月26日確認。',
          '[App Storeのページ](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — 説明、価格、対応環境。',
          '[App Store照会](https://itunes.apple.com/lookup?id=6757442705) — バージョン1.9.0と2026年11月21日の公開日。',
          '[Google Playのページ](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — Android版と2026年11月23日の更新。',
          '[プライバシーポリシー](https://viskalocal.com/privacy.html) — 最終更新は2025年12月30日。',
          '[利用規約](https://viskalocal.com/terms.html) — ライセンス、録音に関する法令、AIの免責。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhoneとMac向けの端末内文字起こしアプリ。',
          '[Notely Voiceレビュー](/ja/power-local-llm/notely-voice-review) — iPhoneとAndroid向けの端末内文字起こし付き音声メモ。',
          '[Memo AIレビュー](/ja/power-local-llm/memo-ai-review) — MacとWindows向けの会議文字起こしアプリ。',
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
    title: 'Análise do Viska: feito para iPhone 14 ou superior, mais lento no Android',
    seoTitle: 'Viska: iPhone 14 ou superior, mais lento no Android',
    intro: 'O Viska é um app pago de notas de voz e transcrição de reuniões para iPhone, iPad e Android que, segundo o criador, transcreve com Whisper e responde perguntas sobre as transcrições com um modelo de linguagem local no dispositivo. Esta análise reflete a página e a consulta à App Store, o site do criador com sua política de privacidade e termos, e a página do Google Play, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'Viska, notas de reunião offline para iPhone e Android, diz rodar o Whisper no dispositivo; recomenda-se iPhone 14 ou superior. Veja a privacidade.',
    twitterDescription: 'Viska, notas de reunião offline para iPhone e Android, diz rodar o Whisper no dispositivo; recomenda-se iPhone 14 ou superior. Veja a privacidade.',
    audience: 'Pessoas que querem saber o que o Viska exige para funcionar bem, quanto custa, o que fica no dispositivo segundo a política de privacidade e quais afirmações as fontes deixam em aberto.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Viska',
    targetKeywords: [
      'viska',
      'análise do viska',
      'app viska',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska transcrição offline',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**O Viska (versão 1.9.0, atualizada em 21 de novembro de 2026) é um app de compra única para iPhone, iPad e Android que, segundo o criador, transcreve e conversa com suas gravações no dispositivo; recomenda-se um iPhone 14 ou superior e a versão para Android é mais lenta.** Toda afirmação sobre processamento no dispositivo e privacidade é do próprio criador; a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para o Viska funcionar bem?',
        answer: 'Segundo o FAQ do criador, um iPhone 14 ou superior, ou um celular Android com 8 GB de RAM ou mais. No Android, aparelhos mais antigos ainda transcrevem, mas o chat pode ser mais lento. Os modelos Whisper e de linguagem são baixados uma vez e depois o app funciona offline, segundo o criador.',
        bullets: [
          'O arquivo na loja tem cerca de 83 MB e o FAQ diz que os modelos são baixados uma vez; seus tamanhos não são publicados.',
          'É uma compra única sem teste e sem assinatura, segundo o criador, e a versão para Android é mais barata.',
          'Segundo a política de privacidade, o criador não opera servidor que receba suas gravações e não usa análises de terceiros.',
          'A App Store lista onze idiomas de transcrição, incluindo italiano, e o site dez; japonês e coreano não aparecem em nenhuma das listas.',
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
        label: 'Antes de instalar o Viska',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Viska?',
        anchor: 'what-is-viska',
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
            text: 'O Viska grava ou importa áudio, transcreve com Whisper e deixa um modelo de linguagem local responder perguntas sobre a transcrição, segundo o criador.',
          },
          {
            type: 'plain-terms',
            text: 'Você grava uma reunião ou carrega um arquivo MP3, WAV ou M4A; o app escreve o texto, você pode pedir tarefas ou um resumo, e tudo acontece no celular, segundo o criador.',
          },
        ],
        items: [
          'Manutenção: a versão 1.9.0 saiu em 21 de novembro de 2026 segundo a consulta à App Store, o Google Play mostra atualização de 23 de novembro de 2026 e o app para iPhone surgiu em 29 de janeiro de 2026; não se aplica aviso de projeto parado.',
          'Plataformas: iPhone e iPad (iOS 18.0 ou superior) e Android, segundo as páginas das lojas; nenhuma versão para Mac ou desktop foi encontrada.',
          'Modelos: Whisper via whisper.cpp para voz, e modelos Llama ou Qwen como exemplos de chat citados pelo criador.',
          'Criador: Kickstart Crew LLC, segundo a política de privacidade e os termos, que citam a lei do Texas mas nenhum endereço nem país da empresa, por isso não há bandeira de sede.',
          'Base: página e consulta à App Store, site, política de privacidade, termos e página do Google Play, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, não executou nem mediu o Viska. As afirmações sobre privacidade, velocidade e qualidade são do próprio criador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Viska',
        content: '**O Viska é pago, não tem teste, é pensado para celulares recentes e suas afirmações de privacidade dependem da palavra do criador, porque nenhum código-fonte público foi encontrado.**',
        items: [
          'O que a página da loja não destaca: o criador recomenda um iPhone 14 ou superior, e o Android calcula só com o processador; o [FAQ](https://viskalocal.com/#faq) o chama de mais lento, o vende mais barato e recomenda 8 GB de RAM ou mais.',
          'Limite conhecido: não há teste gratuito, e o mesmo FAQ diz que a exportação em PDF e JSON vem em breve; por ora só o texto simples é citado como formato de exportação.',
          'Cuidado: os [termos](https://viskalocal.com/terms.html) tornam você responsável pelas leis de gravação e pelo consentimento, dizem que a saída da IA pode estar errada e não é aconselhamento profissional, e proíbem engenharia reversa; a [política de privacidade](https://viskalocal.com/privacy.html) avisa que apagar o app ou perder o celular sem backup pode tornar os dados irrecuperáveis.',
          'Redação a ler com cautela: o site chama o armazenamento no dispositivo de «criptografado de ponta a ponta», enquanto a política descreve um banco SQL criptografado cujas chaves o criador não tem; a PromptQuorum não pôde verificar nenhuma das duas coisas.',
          'Alternativas: [Whisper Notes](/pt/power-local-llm/whisper-notes-review) para transcrição no dispositivo no iPhone e no Mac, [Notely Voice](/pt/power-local-llm/notely-voice-review) para iPhone e Android com recursos opcionais em nuvem, [Memo AI](/pt/power-local-llm/memo-ai-review) no Mac e no Windows.',
          'O que esta página acrescenta: requisitos de aparelho, preço e limites num só lugar, com cada afirmação atribuída.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Viska.',
      },
      overview: {
        id: 'what-is-viska',
        title: 'O que é o Viska?',
        content: [
          '**O Viska é um app de notas de voz e transcrição de reuniões para iPhone, iPad e Android que, segundo o criador, faz toda a gravação, transcrição e conversa com IA no dispositivo.** Segundo o site e o texto da loja, você grava ou importa áudio, recebe uma transcrição com rótulos de falante renomeáveis, edita com localizar e substituir e pede a um modelo de linguagem local resumos ou tarefas.',
          'O [site](https://viskalocal.com/) e a [página da App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) descrevem o mesmo app, intitulado «Viska: Local AI Meeting Notes»; nenhum outro produto com esse nome foi encontrado. A publicadora é a Kickstart Crew LLC, segundo a página da loja, a política de privacidade e os termos. O app para iPhone foi listado em 29 de janeiro de 2026 e o rodapé do site ainda mostra 2025 como ano de copyright.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Viska é um download pago pela App Store e pelo Google Play, e o site aponta para ambos.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Página da App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            'Opção': 'Android',
            'Como obter': '[Página do Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            'Opção': 'Termos de uso',
            'Como obter': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: 'Versão analisada: 1.9.0, lançada em 21 de novembro de 2026 segundo a consulta à App Store; o Google Play mostra atualização de 23 de novembro de 2026, a mais recente do criador no momento da verificação. O preço na App Store brasileira é R$ 49,90 para o app de iPhone e iPad, uma compra única segundo o criador; o preço no Google Play não foi lido, e o FAQ diz que a versão para Android custa menos. A App Store indica cerca de 83 MB. A PromptQuorum não baixou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O criador recomenda um iPhone 14 ou superior e um celular Android com 8 GB de RAM ou mais; as fontes não dão tamanhos de modelo nem espaço livre.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS 18.0 ou superior; iPhone 14 ou superior recomendado para o melhor desempenho',
          },
          {
            Item: 'Android',
            'O que as fontes dizem': 'Recomendados 8 GB de RAM ou mais; por ora só processador, mais lento que o iPhone',
          },
          {
            Item: 'Modelos',
            'O que as fontes dizem': 'Whisper para voz e modelos Llama ou Qwen para o chat, baixados uma vez; tamanhos não publicados',
          },
          {
            Item: 'Velocidade de transcrição',
            'O que as fontes dizem': 'Cerca de 15 minutos para uma gravação de 2 horas num iPhone 14 ou superior, segundo o criador',
          },
          {
            Item: 'Idiomas',
            'O que as fontes dizem': 'Dez no site, onze no texto da App Store (inclui italiano); nenhuma lista inclui japonês nem coreano',
          },
        ],
        note: 'Tamanhos de modelo e espaço livre não são publicados, e a velocidade informada é do criador, então a velocidade no seu celular é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem do site ou do texto da App Store do criador; nada foi testado.**',
        ],
        items: [
          '**Gravação e importação.** Gravação com um toque, além da importação de arquivos MP3, WAV e M4A feitos em outro lugar.',
          '**Transcrição.** Reconhecimento de fala baseado em Whisper no dispositivo; o texto da App Store acrescenta rótulos automáticos de falante que você pode renomear.',
          '**Chat com seu áudio.** Um modelo de linguagem local, com Llama e Qwen citados como exemplos, responde perguntas e redige resumos ou tarefas a partir de uma transcrição.',
          '**Edição e busca.** Edite transcrições, use localizar e substituir para erros recorrentes e pesquise gravações antigas.',
          '**Armazenamento e backup.** Transcrições e chats ficam num banco local criptografado, com exportação e importação criptografadas para trocar de celular.',
          '**Exportação.** Hoje, texto simples; PDF e JSON aparecem como «em breve».',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o Viska não coleta, armazena nem vende dados pessoais, não exige conta, não opera servidor que receba seus dados e não usa análises de terceiros como Google Analytics, Firebase ou Mixpanel.** A política, atualizada pela última vez em 30 de dezembro de 2025, diz que gravações, transcrições e chats são processados e armazenados só no dispositivo, num banco SQL criptografado cujas chaves o criador não tem.',
          'A política lista as permissões que o app pede: microfone, armazenamento de arquivos e, opcionalmente, notificações de transcrições concluídas. Acrescenta que Apple e Google podem coletar dados de falhas ou instalações como operadoras das lojas. O site diz que os modelos Whisper e de linguagem são baixados uma vez; nem ele nem a política nomeiam a origem do download.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. A PromptQuorum não encontrou código-fonte público, os termos proíbem engenharia reversa e a PromptQuorum não inspecionou o tráfego de rede do app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas com um iPhone 14 ou superior** que querem transformar áudio de reuniões, aulas ou entrevistas em texto sem serviço em nuvem, segundo o criador.',
          '**Compradores que preferem um pagamento único a uma assinatura** e aceitam não haver teste gratuito.',
          '**Usuários de Android com 8 GB de RAM ou mais** que podem esperar uma transcrição mais lenta, só com o processador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Afirmações sobre processamento no dispositivo.** Nenhum código-fonte público foi encontrado e a PromptQuorum não observou o tráfego de rede do app.',
          '**Qualidade e velocidade.** O número de 15 minutos do criador para uma gravação de duas horas não foi verificado, e não há dados de precisão publicados para nenhum idioma.',
          '**Redação da loja.** O texto da App Store chama o Viska de «#1 offline voice transcription app» e o indica a médicos e advogados para notas confidenciais; não há fonte para o ranking, a PromptQuorum não pode confirmar que ele cumpra deveres de sigilo profissional e os termos dizem que a saída da IA não é aconselhamento profissional.',
          '**Detalhes do Android.** Nenhum preço nem tamanho de arquivo do Android foi lido, e nenhuma versão para Mac foi encontrada.',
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
            App: '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'Transcrição no dispositivo, com versão para Mac',
          },
          {
            App: '[Notely Voice](/pt/power-local-llm/notely-voice-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Freemium / versão Android de código aberto',
            'Diferença principal': 'Notas de voz com transcrição no dispositivo e recursos opcionais em nuvem',
          },
          {
            App: '[Memo AI](/pt/power-local-llm/memo-ai-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Transcrição de reuniões no desktop com modelos locais e chaves de nuvem opcionais',
          },
        ],
        note: 'Dados de concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Viska.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Viska é gratuito?',
            a: 'Não. A App Store brasileira o lista por R$ 49,90 como compra única, e segundo o criador não há teste nem assinatura. Verificado em 26 de dezembro de 2026; os preços variam conforme o país e a loja.',
          },
          {
            q: 'O Viska funciona offline?',
            a: 'Segundo o criador, sim: os modelos Whisper e de linguagem são baixados uma vez e depois gravar, transcrever e conversar não exigem conexão. A PromptQuorum não o testou no modo avião.',
          },
          {
            q: 'O Viska existe para Android?',
            a: 'Sim, segundo o site e uma página do Google Play que mostrava mais de 500 downloads e atualização de 23 de novembro de 2026. O FAQ diz que a versão para Android roda por ora só no processador e custa menos.',
          },
          {
            q: 'Quem faz o Viska?',
            a: 'A Kickstart Crew LLC, segundo a política de privacidade e os termos; eles citam a lei do Texas e nenhum endereço nem país da empresa.',
          },
          {
            q: 'Qual é a versão mais recente do Viska?',
            a: 'A 1.9.0, lançada em 21 de novembro de 2026 segundo a [consulta à App Store](https://itunes.apple.com/lookup?id=6757442705). Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Viska é um app de notas de voz de compra única que, segundo o criador, grava, transcreve com Whisper e conversa com um modelo de linguagem local no dispositivo; recomenda-se um iPhone 14 ou superior e a versão para Android é mais lenta. Em contrapartida, não há teste gratuito, tamanhos de modelo e origem do download não são publicados, nenhum código-fonte público foi encontrado, parte do texto da loja é promocional e nenhuma afirmação sobre privacidade ou velocidade foi testada aqui. Experimente primeiro com áudio não sensível e obtenha o consentimento das pessoas que gravar, como exigem os termos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Viska](https://viskalocal.com/) — recursos, FAQ e seção de privacidade, verificados em 26 de dezembro de 2026.',
          '[Página da App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — descrição, preço e plataformas.',
          '[Consulta à App Store](https://itunes.apple.com/lookup?id=6757442705) — versão 1.9.0 e data de lançamento de 21 de novembro de 2026.',
          '[Página do Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — versão Android e atualização de 23 de novembro de 2026.',
          '[Política de privacidade](https://viskalocal.com/privacy.html) — atualizada pela última vez em 30 de dezembro de 2025.',
          '[Termos de uso](https://viskalocal.com/terms.html) — licença, leis de gravação e aviso sobre a IA.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — um app de transcrição no dispositivo para iPhone e Mac.',
          '[Análise do Notely Voice](/pt/power-local-llm/notely-voice-review) — notas de voz com transcrição no dispositivo para iPhone e Android.',
          '[Análise do Memo AI](/pt/power-local-llm/memo-ai-review) — um app de transcrição de reuniões para Mac e Windows.',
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
    title: 'مراجعة Viska: مصمم لـ iPhone 14 فأحدث، وأبطأ على Android',
    seoTitle: 'Viska: يُنصح بـ iPhone 14 فأحدث، وأبطأ على Android',
    intro: 'Viska تطبيق مدفوع للملاحظات الصوتية وتفريغ الاجتماعات لأجهزة iPhone وiPad وAndroid، يفرّغ الكلام بحسب مطوّره باستخدام Whisper ويجيب عن أسئلة حول النصوص بنموذج لغوي محلي على الجهاز. تعتمد هذه المراجعة على صفحة App Store واستعلامه وموقع المطوّر مع سياسة الخصوصية والشروط وصفحة Google Play، وقد قُرئت جميعها في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Viska تطبيق ملاحظات اجتماعات دون اتصال لأجهزة iPhone وAndroid، يشغّل Whisper على الجهاز بحسب المطوّر؛ يُنصح بـ iPhone 14 فأحدث. المنصات والخصوصية.',
    twitterDescription: 'Viska تطبيق ملاحظات اجتماعات دون اتصال لأجهزة iPhone وAndroid، يشغّل Whisper على الجهاز بحسب المطوّر؛ يُنصح بـ iPhone 14 فأحدث. المنصات والخصوصية.',
    audience: 'من يريد معرفة ما يحتاجه Viska ليعمل جيدًا، وكم يكلّف، وما الذي يبقى على الجهاز بحسب سياسة الخصوصية، وما الادعاءات التي تركتها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Viska',
    targetKeywords: [
      'viska',
      'مراجعة viska',
      'تطبيق viska',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska تفريغ بدون اتصال',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska (الإصدار 1.9.0، حُدّث في 21 نوفمبر 2026) تطبيق بشراء لمرة واحدة لأجهزة iPhone وiPad وAndroid يفرّغ تسجيلاتك ويحاورها على الجهاز بحسب مطوّره؛ يُنصح بـ iPhone 14 فأحدث، وإصدار Android أبطأ.** كل ما يرد أدناه عن المعالجة على الجهاز والخصوصية هو من كلام المطوّر نفسه؛ ولم تختبر PromptQuorum التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي أحتاجه ليعمل Viska جيدًا؟',
        answer: 'بحسب الأسئلة الشائعة لدى المطوّر: iPhone 14 أو أحدث، أو هاتف Android بذاكرة 8 GB أو أكثر. على Android تستطيع الأجهزة الأقدم التفريغ، لكن المحادثة قد تكون أبطأ. ويُنزَّل نموذجا Whisper واللغة مرة واحدة، وبعدها يعمل التطبيق دون اتصال بحسب المطوّر.',
        bullets: [
          'حجم الملف في المتجر نحو 83 MB وتقول الأسئلة الشائعة إن النماذج تُنزَّل مرة واحدة؛ ولم تُنشر أحجامها.',
          'هو شراء لمرة واحدة بلا تجربة ولا اشتراك بحسب المطوّر، وسعر إصدار Android أقل.',
          'بحسب سياسة الخصوصية، لا يشغّل المطوّر خادمًا يستقبل تسجيلاتك ولا يستخدم تحليلات من جهات خارجية.',
          'يذكر App Store إحدى عشرة لغة تفريغ بينها الإيطالية، ويذكر الموقع عشرًا؛ ولا تتضمن أي من القائمتين اليابانية أو الكورية.',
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
        label: 'قبل تثبيت Viska',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Viska؟',
        anchor: 'what-is-viska',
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
            text: 'يسجّل Viska الصوت أو يستورده ويفرّغه بـ Whisper ويترك لنموذج لغوي محلي الإجابة عن أسئلة حول النص، بحسب مطوّره.',
          },
          {
            type: 'plain-terms',
            text: 'تسجّل اجتماعًا أو تحمّل ملف MP3 أو WAV أو M4A؛ يكتب التطبيق النص ويمكنك طلب المهام أو ملخص، ويجري كل ذلك على الهاتف بحسب المطوّر.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.9.0 في 21 نوفمبر 2026 بحسب استعلام App Store، ويُظهر Google Play تحديثًا في 23 نوفمبر 2026، وظهر تطبيق iPhone أول مرة في 29 يناير 2026؛ ولا ينطبق تحذير توقف المشروع.',
          'المنصات: iPhone وiPad (iOS 18.0 أو أحدث) وAndroid بحسب صفحات المتجرين؛ ولم يُعثر على إصدار لـ Mac أو سطح المكتب.',
          'النماذج: Whisper عبر whisper.cpp للكلام، ونماذج من عائلتي Llama أو Qwen كأمثلة للمحادثة يذكرها المطوّر.',
          'المطوّر: Kickstart Crew LLC بحسب سياسة الخصوصية والشروط، وهما تذكران قانون ولاية تكساس دون عنوان للشركة أو بلد، لذا لا يظهر علم للمقر.',
          'الأساس: صفحة App Store واستعلامه والموقع وسياسة الخصوصية والشروط وصفحة Google Play، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Viska ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن الخصوصية والسرعة والجودة هو من كلام المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Viska',
        content: '**Viska تطبيق مدفوع بلا تجربة، مصمم للهواتف الأحدث، وتقوم ادعاءات الخصوصية فيه على كلام المطوّر لأننا لم نعثر على شيفرة مصدرية عامة.**',
        items: [
          'ما لا تبرزه صفحة المتجر: يوصي المطوّر بـ iPhone 14 فأحدث، ويعمل Android بالمعالج وحده، لذا تصفه [الأسئلة الشائعة](https://viskalocal.com/#faq) بأنه أبطأ وتسعّره أقل وتوصي بذاكرة 8 GB أو أكثر.',
          'حد معروف: لا توجد تجربة مجانية، وتقول الأسئلة الشائعة نفسها إن التصدير بصيغتي PDF وJSON قادم قريبًا، فالنص العادي هو صيغة التصدير الوحيدة المذكورة اليوم.',
          'تنبيه: تجعلك [الشروط](https://viskalocal.com/terms.html) مسؤولًا عن قوانين التسجيل والموافقة، وتقول إن مخرجات الذكاء الاصطناعي قد تكون خاطئة وليست مشورة مهنية، وتحظر الهندسة العكسية؛ وتحذّر [سياسة الخصوصية](https://viskalocal.com/privacy.html) من أن حذف التطبيق أو فقدان الهاتف دون نسخة احتياطية قد يجعل البيانات غير قابلة للاستعادة.',
          'عبارة تُقرأ بحذر: يصف الموقع التخزين على الجهاز بأنه «مشفّر من طرف إلى طرف»، بينما تصف السياسة قاعدة بيانات SQL مشفّرة لا يملك المطوّر مفاتيحها؛ ولم تتمكن PromptQuorum من التحقق من أيٍّ منهما.',
          'البدائل: [Whisper Notes](/ar/power-local-llm/whisper-notes-review) للتفريغ على الجهاز في iPhone وMac، و[Notely Voice](/ar/power-local-llm/notely-voice-review) لـ iPhone وAndroid مع ميزات سحابية اختيارية، و[Memo AI](/ar/power-local-llm/memo-ai-review) على Mac وWindows.',
          'ما تضيفه هذه الصفحة: متطلبات الجهاز والسعر والحدود في مكان واحد، مع نسبة كل عبارة إلى مصدرها.',
        ],
        note: 'قُرئت المصادر في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Viska ولم تختبره.',
      },
      overview: {
        id: 'what-is-viska',
        title: 'ما هو Viska؟',
        content: [
          '**Viska تطبيق للملاحظات الصوتية وتفريغ الاجتماعات لأجهزة iPhone وiPad وAndroid، ينجز بحسب مطوّره التسجيل والتفريغ والمحادثة بالذكاء الاصطناعي كلها على الجهاز.** بحسب الموقع ونص المتجر، تسجّل الصوت أو تستورده فتحصل على نص مفرَّغ بوسوم متحدثين يمكن تغيير أسمائها، وتحرره بالبحث والاستبدال، وتطلب من نموذج لغوي محلي ملخصات أو مهامًا.',
          'يصف [الموقع](https://viskalocal.com/) و[صفحة App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) التطبيق نفسه بعنوان «Viska: Local AI Meeting Notes»؛ ولم نجد منتجًا آخر بهذا الاسم. الناشر هو Kickstart Crew LLC بحسب صفحة المتجر وسياسة الخصوصية والشروط. أُدرج تطبيق iPhone في 29 يناير 2026، ولا يزال تذييل الموقع يعرض 2025 سنةً لحقوق النشر.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**Viska تنزيل مدفوع من App Store وGoogle Play، ويربط الموقع بكليهما.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيفية الحصول عليه': '[صفحة App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            'الخيار': 'Android',
            'كيفية الحصول عليه': '[صفحة Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            'الخيار': 'شروط الاستخدام',
            'كيفية الحصول عليه': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: 'الإصدار المُراجَع: 1.9.0 الصادر في 21 نوفمبر 2026 بحسب استعلام App Store؛ ويُظهر Google Play تحديثًا في 23 نوفمبر 2026، وهو آخر تحديث للمطوّر وقت الفحص. سعر تطبيق iPhone وiPad في App Store هو $6.99، وهو شراء لمرة واحدة بحسب المطوّر؛ ولم يُقرأ سعر Google Play، وتقول الأسئلة الشائعة إن إصدار Android أرخص. يذكر App Store نحو 83 MB. لم تنزّل PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يوصي المطوّر بـ iPhone 14 فأحدث وهاتف Android بذاكرة 8 GB أو أكثر؛ ولا تذكر المصادر أحجام النماذج أو المساحة الحرة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS 18.0 أو أحدث؛ يُنصح بـ iPhone 14 فأحدث لأفضل أداء',
          },
          {
            'البند': 'Android',
            'ما تقوله المصادر': 'يُنصح بذاكرة 8 GB أو أكثر؛ المعالج وحده حاليًا، وأبطأ من iPhone',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'Whisper للكلام ونماذج Llama أو Qwen للمحادثة، تُنزَّل مرة واحدة؛ الأحجام غير منشورة',
          },
          {
            'البند': 'سرعة التفريغ',
            'ما تقوله المصادر': 'نحو 15 دقيقة لتسجيل مدته ساعتان على iPhone 14 فأحدث، بحسب المطوّر',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': 'عشر في الموقع، وإحدى عشرة في نص App Store (تضيف الإيطالية)؛ ولا تتضمن القائمتان اليابانية أو الكورية',
          },
        ],
        note: 'أحجام النماذج والمساحة الحرة غير منشورة، ورقم السرعة من المطوّر نفسه، لذا فإن السرعة على هاتفك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من موقع المطوّر أو نص App Store؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**التسجيل والاستيراد.** تسجيل بلمسة واحدة، واستيراد ملفات MP3 وWAV وM4A المنجزة في مكان آخر.',
          '**التفريغ.** تحويل الكلام إلى نص على الجهاز بالاعتماد على Whisper؛ ويضيف نص App Store وسومًا تلقائية للمتحدثين يمكنك إعادة تسميتها.',
          '**محادثة مع صوتك.** نموذج لغوي محلي، تُذكر Llama وQwen أمثلةً له، يجيب عن الأسئلة ويصوغ ملخصات أو مهامًا من النص المفرَّغ.',
          '**التحرير والبحث.** تحرير النصوص المفرّغة، واستخدام البحث والاستبدال للأخطاء المتكررة، والبحث في التسجيلات السابقة.',
          '**التخزين والنسخ الاحتياطي.** تُحفظ النصوص والمحادثات في قاعدة بيانات محلية مشفّرة، مع تصدير واستيراد مشفّرين للانتقال إلى هاتف جديد.',
          '**التصدير.** نص عادي حاليًا؛ أما PDF وJSON فمدرجان على أنهما «قريبًا».',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، لا يجمع Viska بيانات شخصية ولا يخزّنها ولا يبيعها، ولا يحتاج إلى حساب، ولا يشغّل خادمًا يستقبل بياناتك، ولا يستخدم تحليلات من جهات خارجية مثل Google Analytics وFirebase وMixpanel.** وتقول السياسة، التي حُدّثت آخر مرة في 30 ديسمبر 2025، إن التسجيلات والنصوص والمحادثات تُعالَج وتُخزَّن على الجهاز فقط، في قاعدة بيانات SQL مشفّرة لا يملك المطوّر مفاتيحها.',
          'تسرد السياسة الأذونات التي يطلبها التطبيق: الميكروفون وتخزين الملفات، وإشعارات اختيارية عند انتهاء التفريغ. وتضيف أن Apple وGoogle قد تجمعان بيانات الأعطال أو التثبيت بصفتهما مشغّلتي المتجرين. ويقول الموقع إن نموذجي Whisper واللغة يُنزَّلان مرة واحدة؛ ولا يسمّي الموقع ولا السياسة مصدر التنزيل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تعثر PromptQuorum على شيفرة مصدرية عامة، وتحظر الشروط الهندسة العكسية، ولم تفحص PromptQuorum حركة الشبكة في التطبيق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone 14 فأحدث** ممن يريدون بحسب المطوّر تحويل صوت الاجتماعات أو المحاضرات أو المقابلات إلى نص دون خدمة سحابية.',
          '**المشترون الذين يفضلون دفعة واحدة على الاشتراك** ويقبلون غياب التجربة المجانية.',
          '**مستخدمو Android بذاكرة 8 GB أو أكثر** ممن يستطيعون انتظار تفريغ أبطأ بالمعالج وحده.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**ادعاءات المعالجة على الجهاز.** لم نعثر على شيفرة مصدرية عامة، ولم تراقب PromptQuorum حركة الشبكة في التطبيق.',
          '**الجودة والسرعة.** رقم المطوّر البالغ 15 دقيقة لتسجيل مدته ساعتان لم يُتحقق منه، ولا تُنشر أرقام دقة لأي لغة.',
          '**صياغة المتجر.** يصف نص App Store تطبيق Viska بأنه «#1 offline voice transcription app» ويرشحه للأطباء والمحامين لملاحظات سرية؛ ولا يُذكر مصدر لهذا الترتيب، ولا تستطيع PromptQuorum تأكيد أنه يفي بواجبات السرية المهنية، وتقول الشروط إن مخرجات الذكاء الاصطناعي ليست مشورة مهنية.',
          '**تفاصيل Android.** لم يُقرأ سعر Android ولا حجم ملفه، ولم يُعثر على إصدار لـ Mac.',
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
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تفريغ على الجهاز مع إصدار لـ Mac',
          },
          {
            'التطبيق': '[Notely Voice](/ar/power-local-llm/notely-voice-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني بمزايا مدفوعة / نسخة Android مفتوحة المصدر',
            'الفرق الرئيسي': 'ملاحظات صوتية مع تفريغ على الجهاز وميزات سحابية اختيارية',
          },
          {
            'التطبيق': '[Memo AI](/ar/power-local-llm/memo-ai-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'مجاني بمزايا مدفوعة / مغلق المصدر',
            'الفرق الرئيسي': 'تفريغ اجتماعات على سطح المكتب بنماذج محلية ومفاتيح سحابية اختيارية',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Viska.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Viska مجاني؟',
            a: 'لا. يعرضه App Store بسعر $6.99 كشراء لمرة واحدة، وبحسب المطوّر لا توجد تجربة ولا اشتراك. روجع في 26 ديسمبر 2026؛ وتختلف الأسعار بحسب البلد والمتجر.',
          },
          {
            q: 'هل يعمل Viska دون اتصال؟',
            a: 'بحسب المطوّر نعم: يُنزَّل نموذجا Whisper واللغة مرة واحدة، وبعدها لا يحتاج التسجيل والتفريغ والمحادثة إلى اتصال. لم تختبره PromptQuorum في وضع الطيران.',
          },
          {
            q: 'هل يتوفر Viska على Android؟',
            a: 'نعم، بحسب الموقع وصفحة Google Play التي أظهرت أكثر من 500 تنزيل وتحديثًا في 23 نوفمبر 2026. وتقول الأسئلة الشائعة إن إصدار Android يعمل حاليًا بالمعالج وحده وسعره أقل.',
          },
          {
            q: 'من يصنع Viska؟',
            a: 'Kickstart Crew LLC بحسب سياسة الخصوصية والشروط؛ وهما تذكران قانون ولاية تكساس دون عنوان للشركة أو بلد.',
          },
          {
            q: 'ما أحدث إصدار من Viska؟',
            a: 'الإصدار 1.9.0 الصادر في 21 نوفمبر 2026 بحسب [استعلام App Store](https://itunes.apple.com/lookup?id=6757442705). روجع في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Viska تطبيق ملاحظات صوتية بشراء لمرة واحدة يسجّل بحسب مطوّره ويفرّغ بـ Whisper ويحاور نموذجًا لغويًا محليًا على الجهاز؛ يُنصح بـ iPhone 14 فأحدث، وإصدار Android أبطأ. في المقابل لا توجد تجربة مجانية، وأحجام النماذج ومصدر التنزيل غير منشورين، ولم نعثر على شيفرة مصدرية عامة، وبعض صياغات المتجر ترويجية، ولم يُختبر هنا أي من ادعاءاته عن الخصوصية أو السرعة. جرّبه أولًا بصوت غير حساس، واحصل على موافقة من تسجّلهم كما تطلب الشروط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Viska](https://viskalocal.com/) — الميزات والأسئلة الشائعة وقسم الخصوصية، روجعت في 26 ديسمبر 2026.',
          '[صفحة App Store](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — الوصف والسعر والمنصات.',
          '[استعلام App Store](https://itunes.apple.com/lookup?id=6757442705) — الإصدار 1.9.0 وتاريخ الصدور 21 نوفمبر 2026.',
          '[صفحة Google Play](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — إصدار Android وتحديث 23 نوفمبر 2026.',
          '[سياسة الخصوصية](https://viskalocal.com/privacy.html) — آخر تحديث في 30 ديسمبر 2025.',
          '[شروط الاستخدام](https://viskalocal.com/terms.html) — الترخيص وقوانين التسجيل وإخلاء مسؤولية الذكاء الاصطناعي.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تطبيق تفريغ على الجهاز لأجهزة iPhone وMac.',
          '[مراجعة Notely Voice](/ar/power-local-llm/notely-voice-review) — ملاحظات صوتية بتفريغ على الجهاز لأجهزة iPhone وAndroid.',
          '[مراجعة Memo AI](/ar/power-local-llm/memo-ai-review) — تطبيق تفريغ اجتماعات لأجهزة Mac وWindows.',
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
    title: 'Viska 评测：为 iPhone 14 及更新机型设计，安卓更慢',
    seoTitle: 'Viska：建议 iPhone 14 及以上，安卓更慢',
    intro: 'Viska 是一款付费的语音笔记与会议转写应用，支持 iPhone、iPad 和 Android；据开发者称，它用 Whisper 转写，并用设备上的本地语言模型回答关于转写内容的问题。本评测基于 2026 年 12 月 26 日读取的 App Store 页面与查询结果、开发者网站及其隐私政策和使用条款，以及 Google Play 页面；PromptQuorum 未安装或运行过该应用。',
    metaDescription: 'Viska 是支持 iPhone 和 Android 的离线会议笔记应用，据开发者称在设备上运行 Whisper，建议使用 iPhone 14 及以上。平台与隐私一览。',
    twitterDescription: 'Viska 是支持 iPhone 和 Android 的离线会议笔记应用，据开发者称在设备上运行 Whisper，建议使用 iPhone 14 及以上。平台与隐私一览。',
    audience: '想了解 Viska 要怎样才能流畅运行、价格多少、隐私政策中哪些数据留在设备上，以及哪些说法来源尚未证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Viska 评测',
    targetKeywords: [
      'viska',
      'viska 评测',
      'viska 应用',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska 离线转写',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska（版本 1.9.0，2026 年 11 月 21 日更新）是一款买断制应用，支持 iPhone、iPad 和 Android；据开发者称，它在设备上转写录音并与之对话，建议使用 iPhone 14 及以上机型，安卓版更慢。** 下文所有关于设备端处理和隐私的说法均出自开发者本人；PromptQuorum 未测试该应用。',
    quickAnswerTop: {
      zh: {
        question: '要让 Viska 流畅运行需要什么？',
        answer: '据开发者的常见问题，需要 iPhone 14 或更新机型，或 8 GB 及以上内存的 Android 手机。在 Android 上，较旧设备仍能转写，但聊天功能可能更慢。Whisper 和语言模型下载一次后，据开发者称应用即可离线使用。',
        bullets: [
          '商店中的文件约 83 MB，常见问题称模型只需下载一次；模型体积未公布。',
          '据开发者称，它是买断制，没有试用也没有订阅，Android 版定价更低。',
          '据隐私政策，开发者没有接收你录音的服务器，也不使用第三方分析服务。',
          'App Store 列出包括意大利语在内的十一种转写语言，网站列出十种；两份列表都不含日语和韩语。',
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
        label: '安装 Viska 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Viska 是什么？',
        anchor: 'what-is-viska',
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
            text: '据开发者称，Viska 录制或导入音频，用 Whisper 转写，并让本地语言模型回答关于转写内容的问题。',
          },
          {
            type: 'plain-terms',
            text: '你录下一场会议或载入 MP3、WAV、M4A 文件；应用生成文字，你可以询问待办事项或摘要，据开发者称一切都在手机上完成。',
          },
        ],
        items: [
          '维护情况：据 App Store 查询，1.9.0 于 2026 年 11 月 21 日发布，Google Play 显示 2026 年 11 月 23 日有更新，iPhone 版首次上架于 2026 年 1 月 29 日；不适用停更警告。',
          '平台：iPhone 和 iPad（iOS 18.0 或更高）以及 Android，依据各商店页面；未发现 Mac 或桌面版本。',
          '模型：语音使用经 whisper.cpp 运行的 Whisper，聊天使用开发者举例的 Llama 或 Qwen 类模型。',
          '开发者：Kickstart Crew LLC，依据隐私政策和使用条款；条款注明适用德克萨斯州法律，但未给出公司地址或国家，因此不显示总部国旗。',
          '依据：App Store 页面与查询、网站、隐私政策、使用条款和 Google Play 页面，2026 年 12 月 26 日读取，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量过 Viska。下文关于隐私、速度和质量的说法均出自开发者本人。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Viska 之前',
        content: '**Viska 是付费应用、没有试用、针对较新的手机设计，而且因为没有找到公开源代码，其隐私说法只能依赖开发者的一面之词。**',
        items: [
          '商店页面没有突出的一点：开发者建议使用 iPhone 14 及以上，Android 只用处理器运算，因此[常见问题](https://viskalocal.com/#faq)称它更慢、定价更低，并建议 8 GB 及以上内存。',
          '已知限制：没有免费试用，同一份常见问题称 PDF 和 JSON 导出即将推出，所以目前只提到纯文本这一种导出格式。',
          '注意：[使用条款](https://viskalocal.com/terms.html)要求你自行负责录音法规和他人同意，称 AI 输出可能有误且不构成专业建议，并禁止逆向工程；[隐私政策](https://viskalocal.com/privacy.html)提醒，没有备份就删除应用或丢失手机，数据可能无法恢复。',
          '需要谨慎看待的措辞：网站把设备上的存储称为“端到端加密”，而隐私政策描述的是开发者不持有密钥的加密 SQL 数据库；PromptQuorum 无法核实这两种说法。',
          '替代方案：iPhone 和 Mac 上的设备端转写用 [Whisper Notes](/zh/power-local-llm/whisper-notes-review)，带可选云功能的 iPhone 和 Android 应用用 [Notely Voice](/zh/power-local-llm/notely-voice-review)，Mac 和 Windows 上用 [Memo AI](/zh/power-local-llm/memo-ai-review)。',
          '本页补充的内容：设备要求、价格和限制集中在一处，每条说法都注明出处。',
        ],
        note: '2026 年 12 月 26 日读取；PromptQuorum 未安装或测试 Viska。',
      },
      overview: {
        id: 'what-is-viska',
        title: 'Viska 是什么？',
        content: [
          '**Viska 是一款面向 iPhone、iPad 和 Android 的语音笔记与会议转写应用，据开发者称，录音、转写和 AI 聊天全部在设备上完成。** 据网站和商店文字，你可以录制或导入音频，得到带说话人标签（可重命名）的转写文本，用查找替换进行编辑，并让本地语言模型给出摘要或待办事项。',
          '[网站](https://viskalocal.com/)与 [App Store 页面](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)描述的是同一款应用，名称为“Viska: Local AI Meeting Notes”；未发现同名的其他产品。据商店页面、隐私政策和使用条款，发行方是 Kickstart Crew LLC。iPhone 版于 2026 年 1 月 29 日首次上架，网站页脚的版权年份仍是 2025。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Viska 通过 App Store 和 Google Play 付费下载，网站同时链接了两者。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 页面](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            '选项': 'Android',
            '获取方式': '[Google Play 页面](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            '选项': '网站',
            '获取方式': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            '选项': '使用条款',
            '获取方式': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: '评测版本：1.9.0，据 App Store 查询于 2026 年 11 月 21 日发布；Google Play 显示 2026 年 11 月 23 日有更新，这是检查时开发者的最新更新。App Store 上 iPhone 和 iPad 版的价格为 $6.99，据开发者称是一次性购买；未读取 Google Play 价格，常见问题称 Android 版更便宜。App Store 标注约 83 MB。PromptQuorum 未下载或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**开发者建议使用 iPhone 14 及以上和 8 GB 及以上内存的 Android 手机；来源没有给出模型体积或可用空间。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源所述': 'iOS 18.0 或更高；建议 iPhone 14 及以上以获得最佳性能',
          },
          {
            '项目': 'Android',
            '来源所述': '建议 8 GB 及以上内存；目前只用处理器，比 iPhone 慢',
          },
          {
            '项目': '模型',
            '来源所述': '语音用 Whisper，聊天用 Llama 或 Qwen 类模型，下载一次；体积未公布',
          },
          {
            '项目': '转写速度',
            '来源所述': '据开发者称，iPhone 14 及以上转写 2 小时录音约需 15 分钟',
          },
          {
            '项目': '语言',
            '来源所述': '网站十种，App Store 文字十一种（多了意大利语）；两份列表都不含日语和韩语',
          },
        ],
        note: '模型体积和可用空间未公布，速度数据来自开发者本人，因此在你的手机上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自开发者的网站或 App Store 文字，均未经测试。**',
        ],
        items: [
          '**录音与导入。** 一键录音，以及导入在别处生成的 MP3、WAV 和 M4A 文件。',
          '**转写。** 设备上基于 Whisper 的语音转文字；App Store 文字还提到可重命名的自动说话人标签。',
          '**与音频对话。** 本地语言模型（开发者举例提到 Llama 和 Qwen）回答问题，并根据转写内容起草摘要或待办事项。',
          '**编辑与搜索。** 编辑转写文本，用查找替换修正反复出现的错误，并搜索过往录音。',
          '**存储与备份。** 转写和聊天记录保存在加密的本地数据库中，并提供加密导出与导入以便换手机。',
          '**导出。** 目前为纯文本；PDF 和 JSON 列为即将推出。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，Viska 不收集、存储或出售个人数据，无需账号，没有接收你数据的服务器，也不使用 Google Analytics、Firebase、Mixpanel 之类的第三方分析服务。** 政策最近一次更新于 2025 年 12 月 30 日，称录音、转写和聊天仅在设备上处理和存储，存放于开发者不持有密钥的加密 SQL 数据库中。',
          '政策列出了应用请求的权限：麦克风、文件存储，以及可选的转写完成通知。它还补充说，Apple 和 Google 作为商店运营方可能收集崩溃或安装数据。网站称 Whisper 和语言模型只下载一次；网站和政策都没有说明下载来源。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。PromptQuorum 没有找到公开源代码，使用条款禁止逆向工程，PromptQuorum 也未检查该应用的网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有 iPhone 14 及以上机型的人**，据开发者称，想不借助云服务把会议、讲座或访谈音频转成文字。',
          '**更愿意一次性付费而非订阅的买家**，并能接受没有免费试用。',
          '**拥有 8 GB 及以上内存的 Android 用户**，能等待只靠处理器运行的较慢转写。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**设备端处理的说法。** 没有找到公开源代码，PromptQuorum 也没有观察应用的网络流量。',
          '**质量与速度。** 开发者称两小时录音约 15 分钟转写完成，此数据未经验证，任何语言的准确率数据也没有公布。',
          '**商店措辞。** App Store 文字称 Viska 是“#1 offline voice transcription app”，并向医生和律师推荐用于保密笔记；该排名没有给出来源，PromptQuorum 无法确认它满足职业保密义务，使用条款也称 AI 输出不构成专业建议。',
          '**Android 细节。** 未读取 Android 版的价格和文件大小，也没有发现 Mac 版本。',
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
            '价格 / 许可': '付费 / 闭源',
            '主要区别': '设备端转写，并有 Mac 版本',
          },
          {
            '应用': '[Notely Voice](/zh/power-local-llm/notely-voice-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可': '免费增值 / Android 版开源',
            '主要区别': '设备端转写加可选云功能的语音笔记',
          },
          {
            '应用': '[Memo AI](/zh/power-local-llm/memo-ai-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可': '免费增值 / 闭源',
            '主要区别': '使用本地模型和可选云端密钥的桌面会议转写',
          },
        ],
        note: '竞品信息经常变化；请在各应用页面确认当前价格、许可和平台。以上均未与 Viska 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Viska 免费吗？',
            a: '不免费。App Store 标价 $6.99，为一次性购买，据开发者称没有试用也没有订阅。2026 年 12 月 26 日核对；价格因国家和商店而异。',
          },
          {
            q: 'Viska 能离线使用吗？',
            a: '据开发者称可以：Whisper 和语言模型下载一次后，录音、转写和聊天都不需要网络连接。PromptQuorum 未在飞行模式下测试。',
          },
          {
            q: 'Viska 有 Android 版吗？',
            a: '有，据网站和 Google Play 页面，该页面显示 500+ 次下载，并在 2026 年 11 月 23 日有更新。常见问题称 Android 版目前只用处理器运算，价格更低。',
          },
          {
            q: '谁开发了 Viska？',
            a: '据隐私政策和使用条款，是 Kickstart Crew LLC；条款注明适用德克萨斯州法律，未给出公司地址或国家。',
          },
          {
            q: 'Viska 的最新版本是多少？',
            a: '据 [App Store 查询](https://itunes.apple.com/lookup?id=6757442705)，是 2026 年 11 月 21 日发布的 1.9.0。2026 年 12 月 26 日核对。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Viska 是一款买断制语音笔记应用，据开发者称，它在设备上录音、用 Whisper 转写并与本地语言模型聊天，建议使用 iPhone 14 及以上，安卓版更慢。不利之处在于：没有试用，模型体积和下载来源未公布，没有找到公开源代码，部分商店措辞带有宣传色彩，其隐私和速度说法也未经本次测试。请先用不敏感的音频试用，录制他人时要按使用条款的要求取得对方同意。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Viska 网站](https://viskalocal.com/) — 功能、常见问题和隐私部分，2026 年 12 月 26 日核对。',
          '[App Store 页面](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — 描述、价格和平台。',
          '[App Store 查询](https://itunes.apple.com/lookup?id=6757442705) — 1.9.0 版本及 2026 年 11 月 21 日发布日期。',
          '[Google Play 页面](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — Android 版及 2026 年 11 月 23 日更新。',
          '[隐私政策](https://viskalocal.com/privacy.html) — 最近更新于 2025 年 12 月 30 日。',
          '[使用条款](https://viskalocal.com/terms.html) — 许可、录音法规和 AI 免责声明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Whisper Notes 评测](/zh/power-local-llm/whisper-notes-review) — 面向 iPhone 和 Mac 的设备端转写应用。',
          '[Notely Voice 评测](/zh/power-local-llm/notely-voice-review) — 面向 iPhone 和 Android 的设备端转写语音笔记。',
          '[Memo AI 评测](/zh/power-local-llm/memo-ai-review) — 面向 Mac 和 Windows 的会议转写应用。',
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
    title: 'Viska 리뷰: iPhone 14 이상용, Android는 더 느림',
    seoTitle: 'Viska: iPhone 14 이상 권장, Android는 느림',
    intro: 'Viska는 iPhone, iPad, Android용 유료 음성 메모·회의 받아쓰기 앱으로, 개발사에 따르면 Whisper로 받아쓰고 받아쓰기 내용에 대한 질문에는 기기의 로컬 언어 모델이 답합니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 페이지와 조회 결과, 개발사 웹사이트의 개인정보 처리방침과 이용약관, Google Play 페이지를 바탕으로 합니다. PromptQuorum은 설치하거나 실행해 보지 않았습니다.',
    metaDescription: 'iPhone·Android용 오프라인 회의 메모 앱 Viska는 개발사에 따르면 기기에서 Whisper를 실행합니다. iPhone 14 이상 권장. 지원 환경과 개인정보를 정리했습니다.',
    twitterDescription: 'iPhone·Android용 오프라인 회의 메모 앱 Viska는 개발사에 따르면 기기에서 Whisper를 실행합니다. iPhone 14 이상 권장. 지원 환경과 개인정보를 정리했습니다.',
    audience: 'Viska가 잘 작동하려면 무엇이 필요한지, 가격은 얼마인지, 개인정보 처리방침상 기기에 남는 정보가 무엇인지, 출처로 확인되지 않은 주장이 무엇인지 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Viska 리뷰',
    targetKeywords: [
      'viska',
      'viska 리뷰',
      'viska 앱',
      'viska local ai meeting notes',
      'viskalocal.com',
      'viska 오프라인 받아쓰기',
      'viska android',
      'viska iphone',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Android phone',
    ],
    leadAnswerBlock: '**Viska(버전 1.9.0, 2026년 11월 21일 업데이트)는 iPhone, iPad, Android용 1회 구매 앱으로, 개발사에 따르면 녹음을 기기에서 받아쓰고 대화할 수 있습니다. iPhone 14 이상이 권장되며 Android 버전은 더 느립니다.** 기기 내 처리와 개인정보에 관한 아래 설명은 모두 개발사 자체의 주장이며, PromptQuorum은 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Viska가 잘 작동하려면 무엇이 필요합니까?',
        answer: '개발사 FAQ에 따르면 iPhone 14 이상, 또는 RAM 8GB 이상의 Android 폰입니다. Android에서는 오래된 기기도 받아쓰기는 되지만 채팅이 느릴 수 있습니다. Whisper와 언어 모델은 한 번 내려받은 뒤에는 개발사에 따르면 오프라인으로 작동합니다.',
        bullets: [
          '스토어 파일 크기는 약 83MB이고 FAQ에 따르면 모델은 한 번 내려받습니다. 모델 크기는 공개되어 있지 않습니다.',
          '개발사에 따르면 체험판과 구독이 없는 1회 구매이며 Android 버전은 더 싸게 책정됩니다.',
          '개인정보 처리방침에 따르면 개발사는 녹음을 받는 서버를 운영하지 않고 서드파티 분석도 쓰지 않습니다.',
          'App Store는 이탈리아어를 포함한 11개 받아쓰기 언어를, 웹사이트는 10개를 안내하며, 두 목록 모두 일본어와 한국어는 없습니다.',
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
        label: 'Viska 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Viska란?',
        anchor: 'what-is-viska',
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
            text: 'Viska는 개발사에 따르면 오디오를 녹음하거나 가져와 Whisper로 받아쓰고, 로컬 언어 모델이 받아쓰기 내용에 대한 질문에 답하는 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '회의를 녹음하거나 MP3, WAV, M4A 파일을 불러오면 앱이 텍스트로 바꾸고, 할 일이나 요약을 물어볼 수 있습니다. 개발사에 따르면 모두 휴대폰에서 이루어집니다.',
          },
        ],
        items: [
          '유지 관리: 버전 1.9.0은 App Store 조회에서 2026년 11월 21일 공개, Google Play에는 2026년 11월 23일 업데이트가 표시되며, iPhone 앱은 2026년 1월 29일에 처음 등장했습니다. 업데이트 중단 경고는 해당하지 않습니다.',
          '지원 환경: iPhone과 iPad(iOS 18.0 이상), Android(각 스토어 페이지 기준). Mac이나 데스크톱 버전은 찾지 못했습니다.',
          '모델: 음성에는 whisper.cpp를 통한 Whisper, 채팅 예시로 개발사가 Llama 또는 Qwen 계열 모델을 듭니다.',
          '개발사: Kickstart Crew LLC(개인정보 처리방침과 약관 기준). 약관은 텍사스주 법을 명시하지만 회사 주소나 국가는 밝히지 않아 본사 국가 깃발은 표시하지 않습니다.',
          '근거: App Store 페이지와 조회, 웹사이트, 개인정보 처리방침, 약관, Google Play 페이지를 2026년 12월 26일에 확인했으며 직접 사용해 보지는 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Viska를 설치, 실행, 측정하지 않았습니다. 개인정보, 속도, 품질에 관한 아래 설명은 개발사 자체의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Viska 설치 전에 확인할 점',
        content: '**Viska는 유료이고 체험판이 없으며 비교적 최신 휴대폰에 맞춰져 있고, 공개 소스 코드를 찾지 못했기 때문에 개인정보 주장은 개발사의 말에 의존합니다.**',
        items: [
          '스토어 페이지가 앞세우지 않는 점: 개발사는 iPhone 14 이상을 권장하고 Android는 프로세서만으로 연산하기 때문에, [FAQ](https://viskalocal.com/#faq)는 더 느리고 가격이 더 낮으며 RAM 8GB 이상을 권장한다고 설명합니다.',
          '알려진 제한: 무료 체험이 없고, 같은 FAQ에 따르면 PDF와 JSON 내보내기는 곧 제공될 예정이므로 현재 언급된 내보내기 형식은 일반 텍스트뿐입니다.',
          '주의: [이용약관](https://viskalocal.com/terms.html)은 녹음 관련 법규와 동의에 대한 책임을 이용자에게 지우고, AI 출력은 틀릴 수 있으며 전문적인 조언이 아니라고 밝히고, 리버스 엔지니어링을 금지합니다. [개인정보 처리방침](https://viskalocal.com/privacy.html)은 백업 없이 앱을 삭제하거나 휴대폰을 분실하면 데이터를 복구하지 못할 수 있다고 경고합니다.',
          '조심해서 읽을 표현: 웹사이트는 기기 내 저장을 “종단 간 암호화”라고 부르지만, 방침은 개발사가 키를 갖지 않는 암호화된 SQL 데이터베이스라고 설명합니다. PromptQuorum은 어느 쪽도 확인하지 못했습니다.',
          '대안: iPhone과 Mac의 기기 내 받아쓰기는 [Whisper Notes](/ko/power-local-llm/whisper-notes-review), 선택형 클라우드 기능이 있는 iPhone·Android용은 [Notely Voice](/ko/power-local-llm/notely-voice-review), Mac과 Windows용은 [Memo AI](/ko/power-local-llm/memo-ai-review).',
          '이 페이지가 더하는 것: 기기 요구 사항, 가격, 제한을 한곳에 모으고 각 설명에 출처를 밝혔습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Viska를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-viska',
        title: 'Viska란?',
        content: [
          '**Viska는 iPhone, iPad, Android용 음성 메모·회의 받아쓰기 앱으로, 개발사에 따르면 녹음, 받아쓰기, AI 채팅을 모두 기기에서 처리합니다.** 웹사이트와 스토어 설명에 따르면 오디오를 녹음하거나 가져오면 이름을 바꿀 수 있는 화자 라벨이 붙은 받아쓰기 결과를 얻고, 찾기·바꾸기로 편집하며, 로컬 언어 모델에 요약이나 할 일을 물어볼 수 있습니다.',
          '[웹사이트](https://viskalocal.com/)와 [App Store 페이지](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)는 같은 앱을 가리키며 이름은 “Viska: Local AI Meeting Notes”입니다. 같은 이름의 다른 제품은 찾지 못했습니다. 스토어 페이지, 개인정보 처리방침, 약관에 따르면 배포사는 Kickstart Crew LLC입니다. iPhone 앱은 2026년 1월 29일에 처음 등록되었고, 웹사이트 하단에는 여전히 저작권 연도로 2025가 표시됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Viska는 App Store와 Google Play에서 유료로 내려받으며, 웹사이트가 두 곳을 모두 연결합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store 페이지](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705)',
          },
          {
            '항목': 'Android',
            '입수 방법': '[Google Play 페이지](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[viskalocal.com](https://viskalocal.com/)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[viskalocal.com/privacy.html](https://viskalocal.com/privacy.html)',
          },
          {
            '항목': '이용약관',
            '입수 방법': '[viskalocal.com/terms.html](https://viskalocal.com/terms.html)',
          },
        ],
        note: '검토한 버전: 1.9.0(App Store 조회에서 2026년 11월 21일 공개). Google Play에는 2026년 11월 23일 업데이트가 표시되며, 확인 시점의 개발사 최신 업데이트입니다. 한국 App Store의 iPhone·iPad 앱 가격은 ₩11,000이며 개발사에 따르면 1회 구매입니다. Google Play 가격은 확인하지 못했고 FAQ는 Android 버전이 더 싸다고 설명합니다. App Store 표시 크기는 약 83MB입니다. PromptQuorum은 앱을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**개발사는 iPhone 14 이상과 RAM 8GB 이상의 Android를 권장하며, 출처에는 모델 크기나 여유 공간이 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '출처의 설명': 'iOS 18.0 이상. 최상의 성능을 위해 iPhone 14 이상 권장',
          },
          {
            '항목': 'Android',
            '출처의 설명': 'RAM 8GB 이상 권장. 현재는 프로세서만 사용하며 iPhone보다 느림',
          },
          {
            '항목': '모델',
            '출처의 설명': '음성에는 Whisper, 채팅에는 Llama 또는 Qwen 계열 모델을 한 번 내려받음. 크기는 비공개',
          },
          {
            '항목': '받아쓰기 속도',
            '출처의 설명': '개발사에 따르면 iPhone 14 이상에서 2시간 녹음에 약 15분',
          },
          {
            '항목': '언어',
            '출처의 설명': '웹사이트 10개, App Store 설명 11개(이탈리아어 추가). 두 목록 모두 일본어와 한국어는 없음',
          },
        ],
        note: '모델 크기와 여유 공간은 공개되어 있지 않고 속도 수치는 개발사의 것이므로, 사용 중인 휴대폰에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발사의 웹사이트와 App Store 설명에서 나온 것이며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹음과 가져오기.** 한 번 눌러 녹음하고, 다른 곳에서 만든 MP3, WAV, M4A 파일을 가져옵니다.',
          '**받아쓰기.** 기기에서 Whisper 기반 음성 인식을 수행하며, App Store 설명에는 이름을 바꿀 수 있는 화자 라벨 자동 부여도 나와 있습니다.',
          '**오디오와 채팅.** 로컬 언어 모델(예시로 Llama와 Qwen)이 질문에 답하고 받아쓰기 내용에서 요약이나 할 일을 작성합니다.',
          '**편집과 검색.** 받아쓰기 편집, 반복되는 오류를 찾기·바꾸기로 수정, 지난 녹음 검색.',
          '**저장과 백업.** 받아쓰기와 채팅은 암호화된 로컬 데이터베이스에 보관되며, 새 휴대폰으로 옮길 수 있는 암호화된 내보내기와 가져오기가 있습니다.',
          '**내보내기.** 현재는 일반 텍스트이며 PDF와 JSON은 곧 제공 예정으로 표시됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Viska는 개인 데이터를 수집·저장·판매하지 않고, 계정이 필요 없으며, 데이터를 받는 서버를 운영하지 않고, Google Analytics, Firebase, Mixpanel 같은 서드파티 분석도 쓰지 않습니다.** 2025년 12월 30일에 마지막으로 갱신된 방침은 녹음, 받아쓰기, 채팅이 기기에서만 처리·저장되며 개발사가 키를 갖지 않는 암호화된 SQL 데이터베이스에 보관된다고 설명합니다.',
          '방침은 앱이 요청하는 권한으로 마이크, 파일 저장소, 그리고 선택 사항인 받아쓰기 완료 알림을 듭니다. 또한 Apple과 Google이 스토어 운영자로서 충돌이나 설치 데이터를 수집할 수 있다고 덧붙입니다. 웹사이트는 Whisper와 언어 모델을 한 번 내려받는다고 하지만, 웹사이트도 방침도 내려받는 출처를 밝히지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 공개 소스 코드를 찾지 못했고, 약관은 리버스 엔지니어링을 금지하며, PromptQuorum은 앱의 네트워크 트래픽을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone 14 이상을 쓰는 분**으로, 개발사에 따르면 클라우드 서비스 없이 회의·강의·인터뷰 음성을 텍스트로 바꾸고 싶은 분.',
          '**구독보다 1회 결제를 선호하는 구매자**로, 무료 체험이 없다는 점을 받아들일 수 있는 분.',
          '**RAM 8GB 이상의 Android 사용자**로, 프로세서만 쓰는 느린 받아쓰기를 기다릴 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**기기 내 처리 주장.** 공개 소스 코드를 찾지 못했고 PromptQuorum은 앱의 네트워크 트래픽을 보지 않았습니다.',
          '**품질과 속도.** 2시간 녹음에 약 15분이라는 개발사의 수치는 검증되지 않았고, 어느 언어에 대해서도 정확도 수치는 공개되어 있지 않습니다.',
          '**스토어 표현.** App Store 설명은 Viska를 “#1 offline voice transcription app”이라 부르며 의사와 변호사의 기밀 메모용으로 소개합니다. 순위의 출처는 제시되지 않았고, 직업상 비밀 유지 의무를 충족하는지 PromptQuorum은 확인할 수 없으며, 약관은 AI 출력이 전문적인 조언이 아니라고 합니다.',
          '**Android 세부 사항.** Android 가격과 파일 크기는 확인하지 못했고 Mac 버전은 찾지 못했습니다.',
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
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': 'Mac 버전이 있는 기기 내 받아쓰기',
          },
          {
            '앱': '[Notely Voice](/ko/power-local-llm/notely-voice-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '프리미엄 / Android 버전 오픈 소스',
            '핵심 차이': '기기 내 받아쓰기와 선택형 클라우드 기능을 갖춘 음성 메모',
          },
          {
            '앱': '[Memo AI](/ko/power-local-llm/memo-ai-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '프리미엄 / 비공개 소스',
            '핵심 차이': '로컬 모델과 선택형 클라우드 키를 쓰는 데스크톱 회의 받아쓰기',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱 페이지에서 현재 가격, 라이선스, 지원 플랫폼을 확인하세요. 어느 것도 Viska와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Viska는 무료입니까?',
            a: '아니요. 한국 App Store에서는 ₩11,000의 1회 구매이며, 개발사에 따르면 체험판도 구독도 없습니다. 2026년 12월 26일 확인. 가격은 국가와 스토어에 따라 다릅니다.',
          },
          {
            q: 'Viska는 오프라인에서 작동합니까?',
            a: '개발사에 따르면 그렇습니다. Whisper와 언어 모델을 한 번 내려받으면 녹음, 받아쓰기, 채팅에 연결이 필요 없습니다. PromptQuorum은 비행기 모드에서 테스트하지 않았습니다.',
          },
          {
            q: 'Viska는 Android에서도 쓸 수 있습니까?',
            a: '예. 웹사이트와, 500회 이상의 다운로드와 2026년 11월 23일 업데이트가 표시된 Google Play 페이지에 따릅니다. FAQ는 Android 버전이 현재 프로세서만 사용하며 가격이 더 낮다고 설명합니다.',
          },
          {
            q: 'Viska는 누가 만듭니까?',
            a: '개인정보 처리방침과 약관에 따르면 Kickstart Crew LLC이며, 텍사스주 법을 명시하지만 회사 주소나 국가는 밝히지 않습니다.',
          },
          {
            q: 'Viska의 최신 버전은 무엇입니까?',
            a: '[App Store 조회](https://itunes.apple.com/lookup?id=6757442705)에 따르면 2026년 11월 21일 공개된 1.9.0입니다. 2026년 12월 26일 확인.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Viska는 개발사에 따르면 기기에서 녹음하고 Whisper로 받아쓰며 로컬 언어 모델과 채팅하는 1회 구매 음성 메모 앱으로, iPhone 14 이상이 권장되고 Android 버전은 더 느립니다. 반면 체험판이 없고, 모델 크기와 내려받는 출처가 공개되지 않았으며, 공개 소스 코드를 찾지 못했고, 일부 스토어 표현은 홍보 성격이며, 개인정보와 속도에 관한 주장은 이번에 검증하지 않았습니다. 먼저 민감하지 않은 음성으로 써 보고, 다른 사람을 녹음할 때는 약관이 요구하는 대로 동의를 받으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Viska 웹사이트](https://viskalocal.com/) — 기능, FAQ, 개인정보 섹션. 2026년 12월 26일 확인.',
          '[App Store 페이지](https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705) — 설명, 가격, 지원 플랫폼.',
          '[App Store 조회](https://itunes.apple.com/lookup?id=6757442705) — 버전 1.9.0과 2026년 11월 21일 공개일.',
          '[Google Play 페이지](https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes) — Android 버전과 2026년 11월 23일 업데이트.',
          '[개인정보 처리방침](https://viskalocal.com/privacy.html) — 2025년 12월 30일 마지막 갱신.',
          '[이용약관](https://viskalocal.com/terms.html) — 라이선스, 녹음 관련 법규, AI 면책.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone과 Mac용 기기 내 받아쓰기 앱.',
          '[Notely Voice 리뷰](/ko/power-local-llm/notely-voice-review) — iPhone과 Android용 기기 내 받아쓰기 음성 메모.',
          '[Memo AI 리뷰](/ko/power-local-llm/memo-ai-review) — Mac과 Windows용 회의 받아쓰기 앱.',
        ],
      },
    },
  },
}
