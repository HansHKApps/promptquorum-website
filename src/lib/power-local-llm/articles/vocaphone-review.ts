// VocaPhone Review: Android release, iPhone TestFlight beta limits and data flow (FeatureAppPost)
// Slug: vocaphone-review
// Companion to: futo-voice-input-review, dictate-keyboard-review, vocamac-review, vocalinux-review
// Sources (all read 2026-12-26, no hands-on testing): vocaphone.vocahq.com (home, /android/, /privacy/; robots.txt allows all), the
// VocaHQ/vocaphone GitHub repository (README, LICENSE = AGPL-3.0, docs/privacy.md, GitHub API: release android/v0.2.12 published 2026-12-25 with asset list,
// release ios/v1.0.47 published 2026-12-25, commits 2026-12-25, open issues 403, 476, 525), vocahq.com (family page). Free app, no currency figures, so no currency localisation.
// HQ: the site and privacy page name VocaHQ and an email only, no address or country: no flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://vocaphone.vocahq.com',
    nugget: {
      angle: 'iPhone TestFlight beta limits',
      fact: 'The iPhone app has no App Store release: it is a public TestFlight beta (iOS 17+) whose builds expire after 90 days with a tester limit, and its keyboard cannot record, so recording happens in the containing app.',
      sourceUrl: 'https://github.com/VocaHQ/vocaphone',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'VocaPhone Review: Android Voice Keyboard, iPhone Still Beta',
    seoTitle: 'VocaPhone: Android Voice Keyboard, iPhone Still in Beta',
    intro: 'VocaPhone is a free voice keyboard for Android and iPhone that, per its maker VocaHQ, turns speech into text on the phone after a one-time model download. This review reflects its website, privacy page, README and release notes read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'VocaPhone dictates on your phone with downloaded models. Android needs 13 or newer; iPhone is a TestFlight beta and its keyboard cannot record by itself.',
    twitterDescription: 'VocaPhone dictates on your phone with downloaded models. Android needs 13 or newer; iPhone is a TestFlight beta and its keyboard cannot record by itself.',
    audience: 'People who want a free voice keyboard that transcribes on the phone, and who need to know what the Android and iPhone versions can and cannot do today.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'vocaphone review',
      'vocaphone android',
      'vocaphone iphone',
      'vocaphone testflight',
      'vocahq vocaphone',
      'offline voice keyboard android',
      'on-device dictation keyboard',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone (Android version 0.2.12, released 25 December 2026) is a free, open-source voice keyboard that runs speech-to-text on the phone by default; on iPhone it is still a public TestFlight beta.** Every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Is VocaPhone ready to use on iPhone?',
        answer: 'Only as a beta. The website says the iPhone app has no App Store release yet; you join a public TestFlight beta (iOS 17 or newer) or build it yourself from source. The README says a TestFlight build expires after 90 days and the beta has a tester limit.',
        bullets: [
          'Android 13 or newer: Google Play, F-Droid or a signed APK from GitHub.',
          'Speech models are downloaded once, then run offline, per the maker.',
          'No account and no subscription; the code is AGPL-3.0.',
          'Per the privacy page, audio leaves the phone only if you set an optional self-hosted VocaGateway.',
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
        label: 'Before You Install VocaPhone',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is VocaPhone?',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhone is a free voice-dictation keyboard whose speech-to-text models run on the phone, with an Android release and an iPhone beta.',
          },
          {
            type: 'plain-terms',
            text: 'You install it as a keyboard, download a speech model once, then tap the microphone and the words appear where your cursor is, according to the maker.',
          },
        ],
        items: [
          'Maintenance: Android 0.2.12 and an iOS build were both released on 25 December 2026, and the repository shows commits the same day; no stale-project warning applies.',
          'Android: Android 13 or newer from Google Play, F-Droid or a signed APK.',
          'iPhone: iOS 17 or newer through a TestFlight beta or a build from source; no App Store release.',
          'Models: the website lists Whisper, Parakeet, Qwen3-ASR and SenseVoice among 16 models on iPhone and 13 on Android.',
          'Basis: website, privacy page, README and release notes read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked VocaPhone. Accuracy, speed and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install VocaPhone',
        content: '**The iPhone version is a beta whose keyboard cannot use the microphone itself, and one Android build asks for accessibility access, so check which build you want.**',
        items: [
          'What the website does not lead with: per the [README](https://github.com/VocaHQ/vocaphone), a TestFlight build expires after 90 days, the beta has a tester limit, and iOS keyboards cannot record, so recording happens in the containing app.',
          'Known problems: open user reports on GitHub include [dictation lost when the screen turns off](https://github.com/VocaHQ/vocaphone/issues/403) and [text not inserted into WhatsApp from the floating microphone](https://github.com/VocaHQ/vocaphone/issues/476); both were open on 26 December 2026 and are unconfirmed reports.',
          'Be careful: the separate VocaPhoneX build dictates through an accessibility service, and one open user report says a [banking app stayed blocked](https://github.com/VocaHQ/vocaphone/issues/525) after granting it; the README says to install the standard APK if you want the keyboard.',
          'Alternatives: [FUTO Voice Input](/power-local-llm/futo-voice-input-review) and [Dictate Keyboard](/power-local-llm/dictate-keyboard-review) on Android, or the same maker’s [VocaMac](/power-local-llm/vocamac-review) on Mac.',
          'What this page adds: platform limits, data flow and open reports in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested VocaPhone.',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'What Is VocaPhone?',
        content: [
          '**VocaPhone is the phone member of the Voca family of speech-to-text apps from VocaHQ, next to VocaMac, VocaLinux and VocaWin.** On Android it is a normal system keyboard you select when you want to dictate; on iPhone it is a custom keyboard plus a containing app. Both insert the transcript at the cursor.',
          'The code is on GitHub as [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) under AGPL-3.0, and the product site is [vocaphone.vocahq.com](https://vocaphone.vocahq.com). The site names VocaHQ as the developer and lists an email contact; it names no company address or country.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**VocaPhone is free; Android comes from three sources and iPhone from a beta or a source build.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Android, Google Play',
            'How to get it': '[VocaPhone on Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            Option: 'Android, F-Droid',
            'How to get it': '[F-Droid listing](https://f-droid.org/packages/com.vocahq.vocaphone/) (builds from source, Whisper models only)',
          },
          {
            Option: 'Android, APK',
            'How to get it': '[Release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) with checksum files',
          },
          {
            Option: 'iPhone, beta',
            'How to get it': '[TestFlight beta](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 or newer)',
          },
          {
            Option: 'iPhone, source',
            'How to get it': 'Build in Xcode; see the [iPhone guide](https://vocaphone.vocahq.com/iphone/)',
          },
          {
            Option: 'Website',
            'How to get it': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            Option: 'Privacy page',
            'How to get it': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: 'Version reviewed: Android 0.2.12, published on 25 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The main APK is about 73 MB per the release asset list; models are downloaded separately. PromptQuorum did not download or run any build.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources publish no RAM or storage minimum; what you need depends mostly on the speech model you download.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Android',
            'What the sources say': 'Android 13 or newer',
          },
          {
            Item: 'iPhone',
            'What the sources say': 'iOS 17 or newer; a Mac, Xcode and a signing team to build from source',
          },
          {
            Item: 'Models',
            'What the sources say': 'Downloaded once inside the app; 16 on iPhone, 13 on Android',
          },
          {
            Item: 'Languages',
            'What the sources say': '54 transcription languages plus Automatic (README); availability depends on the model',
          },
          {
            Item: 'Permissions',
            'What the sources say': 'Microphone; on iPhone also Full Access for the keyboard (README)',
          },
          {
            Item: 'Gateway',
            'What the sources say': 'Optional self-hosted VocaGateway on macOS, Linux or Docker',
          },
        ],
        note: 'No hardware minimum is published, so speed on your phone is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or README; none has been tested.**',
        ],
        items: [
          '**Dictation at the cursor.** The keyboard inserts the transcript in the field you are already using.',
          '**On-device models.** After a model download, dictation needs no gateway; the website names Whisper, Parakeet, Qwen3-ASR and SenseVoice.',
          '**Cleanup.** Per the README, hesitation sounds, false starts and repeats are dropped on the phone, and an optional English grammar model of 28 MB is off by default.',
          '**Writing styles and corrections.** Four writing styles per the README, spoken punctuation (off by default) and spoken corrections.',
          '**Optional translation.** On-device translation where a model was trained for it, such as Canary between English, German, Spanish and French.',
          '**Optional gateway.** A self-hosted [VocaGateway](https://github.com/VocaHQ/vocagateway) for larger models; the README calls that path self-hosted, not on-device.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the website, audio and speech-to-text stay on the phone by default, and VocaHQ never receives your speech.** Successful recordings are deleted after the transcript is stored; failed ones are kept for a retry window you choose (1, 6 or 24 hours) on Android.',
          'The [privacy page](https://vocaphone.vocahq.com/privacy/) says the Android keyboard reads up to 200 characters before the cursor and 8 after, never in password, PIN or private fields, and the README says it does not read surrounding field contents; PromptQuorum did not resolve that difference. Usage reporting in Play builds is optional and off by default, and F-Droid builds compile it out. With a gateway set, audio goes to that gateway.',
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
          '**Android users** who want a free keyboard that dictates offline and can accept a beta-stage project.',
          '**People who run their own server** and want an optional self-hosted gateway for larger models.',
          '**iPhone users comfortable with TestFlight** who accept the 90-day build expiry.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The project publishes no benchmark and PromptQuorum ran no dictation.',
          '**Privacy statements.** Deletion, the on-device claim and the nearby-text reading were not checked against the code or network traffic.',
          '**Hardware needs.** No minimum RAM or storage is published.',
          '**iPhone experience.** The beta was not installed, so the app-switching flow for recording is described only from the README.',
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
            App: '[FUTO Voice Input](/power-local-llm/futo-voice-input-review)',
            Platforms: 'Android',
            'Price / license': 'Free, optional paid license / source-available, non-commercial',
            'Key difference': 'On-device dictation add-on for Android keyboards; no iPhone version',
          },
          {
            App: '[Dictate Keyboard](/power-local-llm/dictate-keyboard-review)',
            Platforms: 'Android',
            'Price / license': 'Paid on Google Play / Apache-2.0 source',
            'Key difference': 'Cloud provider by default, on-device models optional',
          },
          {
            App: '[VocaMac](/power-local-llm/vocamac-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Same maker, desktop dictation with on-device engines',
          },
          {
            App: '[VocaLinux](/power-local-llm/vocalinux-review)',
            Platforms: 'Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Same maker, desktop dictation for Linux',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against VocaPhone.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does VocaPhone work offline?',
            a: 'Per the website, models are downloaded once and then run offline. PromptQuorum has not tested VocaPhone with the network off.',
          },
          {
            q: 'Is VocaPhone on the App Store?',
            a: 'Not yet. The website says the iPhone app has no App Store release; it is available through a public TestFlight beta or a build from source.',
          },
          {
            q: 'Is VocaPhone open source?',
            a: 'Yes, the repository is licensed under AGPL-3.0, which also requires modified versions offered as a network service to share their source.',
          },
          {
            q: 'Who makes VocaPhone?',
            a: 'The website names VocaHQ as the developer and lists an email address; no company address or country is given, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of VocaPhone?',
            a: 'The Android release is [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), published on 25 December 2026; the iPhone build in the repository releases is 1.0.47 of the same day. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'VocaPhone is a fast-moving, free voice keyboard that, per its maker, transcribes on the phone with downloaded models and sends audio nowhere unless you set your own gateway. Against that, the iPhone version is a beta that expires every 90 days and records in a separate app, one Android build needs accessibility access, and none of its accuracy or privacy claims was tested here. Try the standard Android build first, with a non-sensitive text field.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[VocaPhone website](https://vocaphone.vocahq.com) — product summary, checked 26 December 2026.',
          '[VocaPhone privacy page](https://vocaphone.vocahq.com/privacy/) — data flow and reporting.',
          '[VocaPhone on GitHub](https://github.com/VocaHQ/vocaphone) — README, AGPL-3.0 license and open issues.',
          '[Android release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — release notes and asset list.',
          '[VocaHQ](https://vocahq.com) — the maker’s family of apps.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[FUTO Voice Input Review](/power-local-llm/futo-voice-input-review) — an Android dictation add-on with on-device models.',
          '[Dictate Keyboard Review](/power-local-llm/dictate-keyboard-review) — an Android keyboard with cloud and on-device options.',
          '[VocaMac Review](/power-local-llm/vocamac-review) — the Mac sibling of VocaPhone.',
          '[VocaLinux Review](/power-local-llm/vocalinux-review) — the Linux sibling.',
          '[Local AI App Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'VocaPhone Review: Android Voice Keyboard, iPhone Still Beta',
      description: 'VocaPhone review: free voice keyboard with on-device speech-to-text for Android, iPhone beta limits, license, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/vocaphone-review',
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
        audienceType: 'People evaluating a free voice keyboard that transcribes on the phone',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'VocaPhone',
          url: 'https://vocaphone.vocahq.com',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Android, iOS',
          softwareVersion: '0.2.12',
          license: 'https://www.gnu.org/licenses/agpl-3.0.html',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vocaphone-review',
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
          name: 'VocaPhone Review',
          item: 'https://www.promptquorum.com/power-local-llm/vocaphone-review',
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
    title: 'VocaPhone im Check: Android-Sprachtastatur, iPhone noch Beta',
    seoTitle: 'VocaPhone: Android-Sprachtastatur, iPhone noch in der Beta',
    intro: 'VocaPhone ist eine kostenlose Sprachtastatur für Android und iPhone, die laut Entwickler VocaHQ nach einem einmaligen Modell-Download Sprache direkt auf dem Smartphone in Text umwandelt. Dieser Check beruht auf Website, Datenschutzseite, README und Release-Notes, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'VocaPhone diktiert auf dem Handy mit geladenen Modellen. Android ab Version 13; das iPhone nur als TestFlight-Beta, die Tastatur nimmt nicht selbst auf.',
    twitterDescription: 'VocaPhone diktiert auf dem Handy mit geladenen Modellen. Android ab Version 13; das iPhone nur als TestFlight-Beta, die Tastatur nimmt nicht selbst auf.',
    audience: 'Menschen, die eine kostenlose Sprachtastatur mit Transkription auf dem Gerät suchen und wissen wollen, was die Android- und die iPhone-Version heute können und was nicht.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'VocaPhone Test',
      'VocaPhone Android',
      'VocaPhone iPhone',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      'Offline-Sprachtastatur Android',
      'Diktat-Tastatur auf dem Gerät',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone (Android-Version 0.2.12, veröffentlicht am 25. Dezember 2026) ist eine kostenlose Open-Source-Sprachtastatur, die Spracherkennung standardmäßig auf dem Smartphone ausführt; auf dem iPhone ist sie noch eine öffentliche TestFlight-Beta.** Alle hier beschriebenen Funktionen sind Angaben des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Ist VocaPhone auf dem iPhone einsatzbereit?',
        answer: 'Nur als Beta. Laut Website gibt es für das iPhone noch keine App-Store-Version; man tritt einer öffentlichen TestFlight-Beta bei (iOS 17 oder neuer) oder baut die App selbst aus dem Quellcode. Laut README läuft ein TestFlight-Build nach 90 Tagen ab, und die Beta hat eine Testerobergrenze.',
        bullets: [
          'Android 13 oder neuer: Google Play, F-Droid oder signierte APK von GitHub.',
          'Sprachmodelle werden einmal geladen und laufen danach offline, so der Entwickler.',
          'Kein Konto und kein Abo; der Code steht unter AGPL-3.0.',
          'Laut Datenschutzseite verlässt Audio das Handy nur, wenn Sie ein eigenes VocaGateway einrichten.',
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
        label: 'Vor der Installation von VocaPhone',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist VocaPhone?',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhone ist eine kostenlose Diktier-Tastatur, deren Spracherkennungsmodelle auf dem Smartphone laufen, mit Android-Version und iPhone-Beta.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie als Tastatur, laden einmal ein Sprachmodell und tippen dann auf das Mikrofon; der Text erscheint laut Entwickler dort, wo Ihr Cursor steht.',
          },
        ],
        items: [
          'Pflege: Android 0.2.12 und ein iOS-Build erschienen beide am 25. Dezember 2026, und das Repository zeigt Commits am selben Tag; keine Warnung wegen veralteten Projekts.',
          'Android: Android 13 oder neuer über Google Play, F-Droid oder signierte APK.',
          'iPhone: iOS 17 oder neuer über eine TestFlight-Beta oder einen Build aus dem Quellcode; keine App-Store-Version.',
          'Modelle: Die Website nennt Whisper, Parakeet, Qwen3-ASR und SenseVoice unter 16 Modellen auf dem iPhone und 13 auf Android.',
          'Grundlage: Website, Datenschutzseite, README und Release-Notes, gelesen am 26. Dezember 2026, ohne praktischen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat VocaPhone weder installiert noch ausgeführt oder gemessen. Aussagen zu Genauigkeit, Tempo und Datenschutz stammen vom Entwickler.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von VocaPhone',
        content: '**Die iPhone-Version ist eine Beta, deren Tastatur nicht selbst das Mikrofon nutzen kann, und ein Android-Build verlangt Bedienungshilfen-Zugriff; prüfen Sie daher, welchen Build Sie wollen.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Laut [README](https://github.com/VocaHQ/vocaphone) läuft ein TestFlight-Build nach 90 Tagen ab, die Beta hat eine Testerobergrenze, und iOS-Tastaturen können nicht aufnehmen, sodass die Aufnahme in der zugehörigen App stattfindet.',
          'Bekannte Probleme: Offene Nutzermeldungen auf GitHub betreffen unter anderem [verlorene Diktate, wenn der Bildschirm ausgeht](https://github.com/VocaHQ/vocaphone/issues/403) und [Text, der über das schwebende Mikrofon nicht in WhatsApp ankommt](https://github.com/VocaHQ/vocaphone/issues/476); beide waren am 26. Dezember 2026 offen und sind unbestätigte Meldungen.',
          'Vorsicht: Der separate Build VocaPhoneX diktiert über einen Bedienungshilfen-Dienst, und eine offene Nutzermeldung berichtet, dass eine [Banking-App blockiert blieb](https://github.com/VocaHQ/vocaphone/issues/525), nachdem er freigegeben wurde; laut README installieren Sie die Standard-APK, wenn Sie die Tastatur wollen.',
          'Alternativen: [FUTO Voice Input](/de/power-local-llm/futo-voice-input-review) und [Dictate Keyboard](/de/power-local-llm/dictate-keyboard-review) auf Android oder [VocaMac](/de/power-local-llm/vocamac-review) desselben Entwicklers für den Mac.',
          'Was diese Seite ergänzt: Plattformgrenzen, Datenfluss und offene Meldungen an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat VocaPhone weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'Was ist VocaPhone?',
        content: [
          '**VocaPhone ist das Smartphone-Mitglied der Voca-Familie von Sprache-zu-Text-Apps von VocaHQ, neben VocaMac, VocaLinux und VocaWin.** Auf Android ist es eine normale System-Tastatur, die Sie zum Diktieren auswählen; auf dem iPhone besteht es aus einer eigenen Tastatur und einer zugehörigen App. Beide fügen den Text an der Cursorposition ein.',
          'Der Code liegt als [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) unter AGPL-3.0 auf GitHub, die Produktseite ist [vocaphone.vocahq.com](https://vocaphone.vocahq.com). Die Seite nennt VocaHQ als Entwickler und eine E-Mail-Adresse, aber keine Firmenadresse und kein Land.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**VocaPhone ist kostenlos; Android gibt es aus drei Quellen, das iPhone als Beta oder per Quellcode-Build.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Android, Google Play',
            'So bekommen Sie es': '[VocaPhone bei Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            Option: 'Android, F-Droid',
            'So bekommen Sie es': '[F-Droid-Eintrag](https://f-droid.org/packages/com.vocahq.vocaphone/) (Build aus Quellcode, nur Whisper-Modelle)',
          },
          {
            Option: 'Android, APK',
            'So bekommen Sie es': '[Release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) mit Prüfsummen-Dateien',
          },
          {
            Option: 'iPhone, Beta',
            'So bekommen Sie es': '[TestFlight-Beta](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 oder neuer)',
          },
          {
            Option: 'iPhone, Quellcode',
            'So bekommen Sie es': 'Build mit Xcode; siehe [iPhone-Anleitung](https://vocaphone.vocahq.com/iphone/)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            Option: 'Datenschutzseite',
            'So bekommen Sie es': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: 'Geprüfte Version: Android 0.2.12, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht; das ist das jüngste Upstream-Update zum Zeitpunkt der Prüfung. Die Haupt-APK ist laut Asset-Liste rund 73 MB groß; Modelle werden separat geladen. PromptQuorum hat keinen Build heruntergeladen oder ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen kein Minimum an RAM oder Speicher; was Sie brauchen, hängt vor allem vom geladenen Sprachmodell ab.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Android',
            'Was die Quellen sagen': 'Android 13 oder neuer',
          },
          {
            Punkt: 'iPhone',
            'Was die Quellen sagen': 'iOS 17 oder neuer; für den Quellcode-Build ein Mac, Xcode und ein Signing-Team',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'Einmal in der App geladen; 16 auf dem iPhone, 13 auf Android',
          },
          {
            Punkt: 'Sprachen',
            'Was die Quellen sagen': '54 Transkriptionssprachen plus Automatisch (README); je nach Modell verfügbar',
          },
          {
            Punkt: 'Berechtigungen',
            'Was die Quellen sagen': 'Mikrofon; auf dem iPhone zusätzlich Vollzugriff für die Tastatur (README)',
          },
          {
            Punkt: 'Gateway',
            'Was die Quellen sagen': 'Optionales eigenes VocaGateway auf macOS, Linux oder Docker',
          },
        ],
        note: 'Es ist keine Hardware-Mindestanforderung veröffentlicht; das Tempo auf Ihrem Gerät ist daher unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von Website oder README; keiner wurde getestet.**',
        ],
        items: [
          '**Diktat am Cursor.** Die Tastatur fügt den Text in das Feld ein, in dem Sie ohnehin tippen.',
          '**Modelle auf dem Gerät.** Nach dem Modell-Download braucht das Diktat kein Gateway; die Website nennt Whisper, Parakeet, Qwen3-ASR und SenseVoice.',
          '**Bereinigung.** Laut README werden Füllwörter, Satzabbrüche und Wiederholungen auf dem Handy entfernt; ein optionales englisches Grammatikmodell mit 28 MB ist standardmäßig aus.',
          '**Schreibstile und Korrekturen.** Laut README vier Schreibstile, gesprochene Satzzeichen (standardmäßig aus) und gesprochene Korrekturen.',
          '**Optionale Übersetzung.** Übersetzung auf dem Gerät, wo ein Modell dafür trainiert wurde, etwa Canary zwischen Englisch, Deutsch, Spanisch und Französisch.',
          '**Optionales Gateway.** Ein eigenes [VocaGateway](https://github.com/VocaHQ/vocagateway) für größere Modelle; laut README ist dieser Weg selbst gehostet, nicht auf dem Gerät.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Website bleiben Audio und Spracherkennung standardmäßig auf dem Handy, und VocaHQ erhält Ihre Sprache nie.** Erfolgreiche Aufnahmen werden nach dem Speichern des Textes gelöscht; fehlgeschlagene bleiben auf Android für ein wählbares Zeitfenster (1, 6 oder 24 Stunden) für einen neuen Versuch erhalten.',
          'Die [Datenschutzseite](https://vocaphone.vocahq.com/privacy/) sagt, die Android-Tastatur lese bis zu 200 Zeichen vor und 8 nach dem Cursor, nie in Passwort-, PIN- oder privaten Feldern, während das README sagt, sie lese keine umgebenden Feldinhalte; PromptQuorum hat diesen Unterschied nicht geklärt. Die Nutzungsstatistik in Play-Builds ist optional und standardmäßig aus, F-Droid-Builds enthalten sie nicht. Mit eingerichtetem Gateway geht das Audio an dieses Gateway.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Entwicklers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Android-Nutzer**, die eine kostenlose Tastatur mit Offline-Diktat wollen und ein Projekt im Beta-Stadium akzeptieren.',
          '**Menschen mit eigenem Server**, die ein optionales Gateway für größere Modelle betreiben möchten.',
          '**iPhone-Nutzer, die mit TestFlight zurechtkommen** und den Ablauf der Builds nach 90 Tagen akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Das Projekt veröffentlicht keinen Benchmark, und PromptQuorum hat nicht diktiert.',
          '**Datenschutzaussagen.** Löschung, die Aussage zur Verarbeitung auf dem Gerät und das Lesen von Text neben dem Cursor wurden nicht gegen Code oder Netzwerkverkehr geprüft.',
          '**Hardware-Bedarf.** Es ist kein Minimum an RAM oder Speicher veröffentlicht.',
          '**iPhone-Erlebnis.** Die Beta wurde nicht installiert; der App-Wechsel für die Aufnahme ist nur nach dem README beschrieben.',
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
            App: '[FUTO Voice Input](/de/power-local-llm/futo-voice-input-review)',
            Plattformen: 'Android',
            'Preis / Lizenz': 'Kostenlos, optionale Bezahllizenz / Source-available, nicht kommerziell',
            'Wichtigster Unterschied': 'Diktier-Zusatz für Android-Tastaturen mit Modellen auf dem Gerät; keine iPhone-Version',
          },
          {
            App: '[Dictate Keyboard](/de/power-local-llm/dictate-keyboard-review)',
            Plattformen: 'Android',
            'Preis / Lizenz': 'Kostenpflichtig bei Google Play / Apache-2.0-Quellcode',
            'Wichtigster Unterschied': 'Standardmäßig Cloud-Anbieter, Modelle auf dem Gerät optional',
          },
          {
            App: '[VocaMac](/de/power-local-llm/vocamac-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Gleicher Entwickler, Desktop-Diktat mit Engines auf dem Gerät',
          },
          {
            App: '[VocaLinux](/de/power-local-llm/vocalinux-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Gleicher Entwickler, Desktop-Diktat für Linux',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen VocaPhone getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert VocaPhone offline?',
            a: 'Laut Website werden Modelle einmal geladen und laufen danach offline. PromptQuorum hat VocaPhone nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Ist VocaPhone im App Store?',
            a: 'Noch nicht. Laut Website gibt es für das iPhone keine App-Store-Version; sie ist über eine öffentliche TestFlight-Beta oder einen Build aus dem Quellcode erhältlich.',
          },
          {
            q: 'Ist VocaPhone Open Source?',
            a: 'Ja, das Repository steht unter AGPL-3.0; diese Lizenz verlangt zudem, dass geänderte Versionen, die als Netzwerkdienst angeboten werden, ihren Quellcode offenlegen.',
          },
          {
            q: 'Wer entwickelt VocaPhone?',
            a: 'Die Website nennt VocaHQ als Entwickler und eine E-Mail-Adresse; Firmenadresse und Land fehlen, daher zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Was ist die aktuelle Version von VocaPhone?',
            a: 'Die Android-Version ist [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), veröffentlicht am 25. Dezember 2026; der iPhone-Build in den Repository-Releases ist 1.0.47 vom selben Tag. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'VocaPhone ist eine schnell weiterentwickelte, kostenlose Sprachtastatur, die laut Entwickler mit geladenen Modellen auf dem Handy transkribiert und Audio nirgends hinschickt, solange Sie kein eigenes Gateway einrichten. Dagegen ist die iPhone-Version eine Beta, die alle 90 Tage abläuft und in einer separaten App aufnimmt, ein Android-Build braucht Bedienungshilfen-Zugriff, und keine Aussage zu Genauigkeit oder Datenschutz wurde hier getestet. Probieren Sie zuerst den Standard-Build für Android in einem unkritischen Textfeld.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[VocaPhone-Website](https://vocaphone.vocahq.com) — Produktübersicht, geprüft am 26. Dezember 2026.',
          '[VocaPhone-Datenschutzseite](https://vocaphone.vocahq.com/privacy/) — Datenfluss und Statistik.',
          '[VocaPhone auf GitHub](https://github.com/VocaHQ/vocaphone) — README, AGPL-3.0-Lizenz und offene Issues.',
          '[Android-Release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — Release-Notes und Asset-Liste.',
          '[VocaHQ](https://vocahq.com) — die App-Familie des Entwicklers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[FUTO Voice Input im Check](/de/power-local-llm/futo-voice-input-review) — ein Diktier-Zusatz für Android mit Modellen auf dem Gerät.',
          '[Dictate Keyboard im Check](/de/power-local-llm/dictate-keyboard-review) — eine Android-Tastatur mit Cloud- und Geräte-Optionen.',
          '[VocaMac im Check](/de/power-local-llm/vocamac-review) — das Mac-Geschwister von VocaPhone.',
          '[VocaLinux im Check](/de/power-local-llm/vocalinux-review) — das Linux-Geschwister.',
          '[Verzeichnis für lokale KI-Apps](/de/directory)',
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
    title: 'Análisis de VocaPhone: teclado de voz Android, iPhone en beta',
    seoTitle: 'VocaPhone: teclado de voz Android, iPhone aún en beta',
    intro: 'VocaPhone es un teclado de dictado gratuito para Android y iPhone que, según su desarrollador VocaHQ, convierte la voz en texto en el teléfono tras una descarga única de modelo. Este análisis se basa en el sitio web, la página de privacidad, el README y las notas de versión leídos el 26 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.',
    metaDescription: 'VocaPhone dicta en tu teléfono con modelos descargados. Android 13 o superior; en iPhone es beta de TestFlight y su teclado no puede grabar por sí solo.',
    twitterDescription: 'VocaPhone dicta en tu teléfono con modelos descargados. Android 13 o superior; en iPhone es beta de TestFlight y su teclado no puede grabar por sí solo.',
    audience: 'Personas que buscan un teclado de voz gratuito que transcriba en el dispositivo y quieren saber qué pueden y qué no pueden hacer hoy las versiones de Android y iPhone.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'análisis VocaPhone',
      'VocaPhone Android',
      'VocaPhone iPhone',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      'teclado de voz sin conexión Android',
      'teclado de dictado en el dispositivo',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone (versión de Android 0.2.12, publicada el 25 de diciembre de 2026) es un teclado de voz gratuito y de código abierto que ejecuta el reconocimiento de voz en el teléfono por defecto; en iPhone sigue siendo una beta pública de TestFlight.** Todo lo descrito aquí es declaración del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿Está VocaPhone listo para usar en iPhone?',
        answer: 'Solo como beta. Según el sitio web, la app para iPhone aún no tiene versión en la App Store; te unes a una beta pública de TestFlight (iOS 17 o superior) o la compilas tú mismo desde el código fuente. Según el README, un build de TestFlight caduca a los 90 días y la beta tiene un límite de testers.',
        bullets: [
          'Android 13 o superior: Google Play, F-Droid o un APK firmado en GitHub.',
          'Los modelos de voz se descargan una vez y luego funcionan sin conexión, según el desarrollador.',
          'Sin cuenta ni suscripción; el código usa AGPL-3.0.',
          'Según la página de privacidad, el audio sale del teléfono solo si configuras un VocaGateway autoalojado.',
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
        label: 'Antes de instalar VocaPhone',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es VocaPhone?',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhone es un teclado de dictado gratuito cuyos modelos de reconocimiento de voz se ejecutan en el teléfono, con versión para Android y beta para iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas como teclado, descargas un modelo de voz una vez y tocas el micrófono; según el desarrollador, el texto aparece donde está tu cursor.',
          },
        ],
        items: [
          'Mantenimiento: Android 0.2.12 y un build de iOS salieron el 25 de diciembre de 2026, y el repositorio muestra commits ese mismo día; no hay aviso de proyecto abandonado.',
          'Android: Android 13 o superior mediante Google Play, F-Droid o APK firmado.',
          'iPhone: iOS 17 o superior mediante beta de TestFlight o build desde el código fuente; sin versión en la App Store.',
          'Modelos: el sitio menciona Whisper, Parakeet, Qwen3-ASR y SenseVoice entre 16 modelos en iPhone y 13 en Android.',
          'Base: sitio web, página de privacidad, README y notas de versión leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido VocaPhone. Las afirmaciones sobre precisión, velocidad y privacidad son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar VocaPhone',
        content: '**La versión de iPhone es una beta cuyo teclado no puede usar el micrófono por sí mismo, y un build de Android pide acceso de accesibilidad; revisa qué build quieres.**',
        items: [
          'Lo que el sitio no destaca: según el [README](https://github.com/VocaHQ/vocaphone), un build de TestFlight caduca a los 90 días, la beta tiene un límite de testers y los teclados de iOS no pueden grabar, así que la grabación ocurre en la app contenedora.',
          'Problemas conocidos: entre los reportes abiertos de usuarios en GitHub hay un [dictado perdido cuando la pantalla se apaga](https://github.com/VocaHQ/vocaphone/issues/403) y un [texto que no se inserta en WhatsApp desde el micrófono flotante](https://github.com/VocaHQ/vocaphone/issues/476); ambos seguían abiertos el 26 de diciembre de 2026 y no están confirmados.',
          'Ten cuidado: el build aparte VocaPhoneX dicta mediante un servicio de accesibilidad, y un reporte abierto dice que una [app bancaria quedó bloqueada](https://github.com/VocaHQ/vocaphone/issues/525) tras concederle el permiso; según el README, instala el APK estándar si quieres el teclado.',
          'Alternativas: [FUTO Voice Input](/es/power-local-llm/futo-voice-input-review) y [Dictate Keyboard](/es/power-local-llm/dictate-keyboard-review) en Android, o [VocaMac](/es/power-local-llm/vocamac-review) del mismo desarrollador en Mac.',
          'Lo que añade esta página: límites de plataforma, flujo de datos y reportes abiertos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado VocaPhone.',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: '¿Qué es VocaPhone?',
        content: [
          '**VocaPhone es el miembro móvil de la familia Voca de apps de voz a texto de VocaHQ, junto a VocaMac, VocaLinux y VocaWin.** En Android es un teclado de sistema normal que eliges cuando quieres dictar; en iPhone es un teclado personalizado más una app contenedora. Ambos insertan la transcripción en el cursor.',
          'El código está en GitHub como [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) con licencia AGPL-3.0, y el sitio del producto es [vocaphone.vocahq.com](https://vocaphone.vocahq.com). El sitio nombra a VocaHQ como desarrollador y da un correo de contacto, pero no una dirección de empresa ni un país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**VocaPhone es gratuito; en Android se consigue por tres vías y en iPhone mediante beta o build desde el código fuente.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Android, Google Play',
            'Cómo conseguirlo': '[VocaPhone en Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            'Opción': 'Android, F-Droid',
            'Cómo conseguirlo': '[Ficha de F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (compilado desde el código fuente, solo modelos Whisper)',
          },
          {
            'Opción': 'Android, APK',
            'Cómo conseguirlo': '[Versión 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) con archivos de suma de verificación',
          },
          {
            'Opción': 'iPhone, beta',
            'Cómo conseguirlo': '[Beta de TestFlight](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 o superior)',
          },
          {
            'Opción': 'iPhone, código fuente',
            'Cómo conseguirlo': 'Build con Xcode; consulta la [guía para iPhone](https://vocaphone.vocahq.com/iphone/)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            'Opción': 'Página de privacidad',
            'Cómo conseguirlo': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: 'Versión revisada: Android 0.2.12, publicada el 25 de diciembre de 2026 según la página de versiones de GitHub, la última actualización del proyecto en el momento de la comprobación. El APK principal pesa unos 73 MB según la lista de archivos; los modelos se descargan aparte. PromptQuorum no descargó ni ejecutó ningún build.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes no publican un mínimo de RAM ni de almacenamiento; lo que necesitas depende sobre todo del modelo de voz que descargues.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Android',
            'Lo que dicen las fuentes': 'Android 13 o superior',
          },
          {
            Elemento: 'iPhone',
            'Lo que dicen las fuentes': 'iOS 17 o superior; para compilar, un Mac, Xcode y un equipo de firma',
          },
          {
            Elemento: 'Modelos',
            'Lo que dicen las fuentes': 'Se descargan una vez en la app; 16 en iPhone, 13 en Android',
          },
          {
            Elemento: 'Idiomas',
            'Lo que dicen las fuentes': '54 idiomas de transcripción más Automático (README); según el modelo',
          },
          {
            Elemento: 'Permisos',
            'Lo que dicen las fuentes': 'Micrófono; en iPhone también acceso completo para el teclado (README)',
          },
          {
            Elemento: 'Gateway',
            'Lo que dicen las fuentes': 'VocaGateway autoalojado opcional en macOS, Linux o Docker',
          },
        ],
        note: 'No se publica ningún requisito mínimo de hardware, así que la velocidad en tu teléfono es desconocida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del sitio web o del README; nada se ha probado.**',
        ],
        items: [
          '**Dictado en el cursor.** El teclado inserta la transcripción en el campo que ya estás usando.',
          '**Modelos en el dispositivo.** Tras descargar un modelo, el dictado no necesita gateway; el sitio menciona Whisper, Parakeet, Qwen3-ASR y SenseVoice.',
          '**Limpieza.** Según el README, se eliminan muletillas, falsos comienzos y repeticiones en el teléfono; un modelo gramatical inglés opcional de 28 MB está desactivado por defecto.',
          '**Estilos de escritura y correcciones.** Cuatro estilos de escritura según el README, puntuación hablada (desactivada por defecto) y correcciones habladas.',
          '**Traducción opcional.** Traducción en el dispositivo donde un modelo está entrenado para ello, como Canary entre inglés, alemán, español y francés.',
          '**Gateway opcional.** Un [VocaGateway](https://github.com/VocaHQ/vocagateway) autoalojado para modelos más grandes; el README dice que esa vía es autoalojada, no en el dispositivo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el sitio web, el audio y el reconocimiento de voz se quedan por defecto en el teléfono, y VocaHQ nunca recibe tu voz.** Las grabaciones correctas se borran tras guardar la transcripción; las fallidas se conservan en Android durante un plazo a tu elección (1, 6 o 24 horas) para reintentar.',
          'La [página de privacidad](https://vocaphone.vocahq.com/privacy/) dice que el teclado de Android lee hasta 200 caracteres antes del cursor y 8 después, nunca en campos de contraseña, PIN o privados, mientras que el README dice que no lee el contenido circundante; PromptQuorum no resolvió esa diferencia. El informe de uso de los builds de Play es opcional y está desactivado por defecto, y los builds de F-Droid lo excluyen. Con un gateway configurado, el audio va a ese gateway.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Android** que quieren un teclado gratuito con dictado sin conexión y aceptan un proyecto en fase beta.',
          '**Personas con servidor propio** que quieren un gateway opcional para modelos más grandes.',
          '**Usuarios de iPhone cómodos con TestFlight** que aceptan que los builds caduquen a los 90 días.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** El proyecto no publica ningún benchmark y PromptQuorum no dictó nada.',
          '**Declaraciones de privacidad.** El borrado, la afirmación de procesamiento en el dispositivo y la lectura del texto cercano no se contrastaron con el código ni con el tráfico de red.',
          '**Necesidades de hardware.** No se publica ningún mínimo de RAM ni almacenamiento.',
          '**Experiencia en iPhone.** La beta no se instaló; el cambio de app para grabar se describe solo según el README.',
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
            App: '[FUTO Voice Input](/es/power-local-llm/futo-voice-input-review)',
            Plataformas: 'Android',
            'Precio / licencia': 'Gratis, licencia de pago opcional / código disponible, no comercial',
            'Diferencia clave': 'Complemento de dictado para teclados Android con modelos en el dispositivo; sin versión para iPhone',
          },
          {
            App: '[Dictate Keyboard](/es/power-local-llm/dictate-keyboard-review)',
            Plataformas: 'Android',
            'Precio / licencia': 'De pago en Google Play / código Apache-2.0',
            'Diferencia clave': 'Proveedor en la nube por defecto, modelos en el dispositivo opcionales',
          },
          {
            App: '[VocaMac](/es/power-local-llm/vocamac-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Mismo desarrollador, dictado de escritorio con motores en el dispositivo',
          },
          {
            App: '[VocaLinux](/es/power-local-llm/vocalinux-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Mismo desarrollador, dictado de escritorio para Linux',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en cada ficha. Ninguna se probó frente a VocaPhone.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona VocaPhone sin conexión?',
            a: 'Según el sitio web, los modelos se descargan una vez y luego funcionan sin conexión. PromptQuorum no ha probado VocaPhone sin red.',
          },
          {
            q: '¿Está VocaPhone en la App Store?',
            a: 'Todavía no. Según el sitio web, la app para iPhone no tiene versión en la App Store; está disponible mediante una beta pública de TestFlight o un build desde el código fuente.',
          },
          {
            q: '¿Es VocaPhone de código abierto?',
            a: 'Sí, el repositorio usa la licencia AGPL-3.0, que además exige que las versiones modificadas ofrecidas como servicio de red compartan su código fuente.',
          },
          {
            q: '¿Quién desarrolla VocaPhone?',
            a: 'El sitio web nombra a VocaHQ como desarrollador y da un correo electrónico; no indica dirección de empresa ni país, así que el directorio no muestra bandera.',
          },
          {
            q: '¿Cuál es la última versión de VocaPhone?',
            a: 'La versión de Android es la [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), publicada el 25 de diciembre de 2026; el build de iPhone en las versiones del repositorio es el 1.0.47 del mismo día. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'VocaPhone es un teclado de voz gratuito y en rápida evolución que, según su desarrollador, transcribe en el teléfono con modelos descargados y no envía audio a ningún sitio salvo que configures tu propio gateway. En contra, la versión de iPhone es una beta que caduca cada 90 días y graba en una app aparte, un build de Android necesita acceso de accesibilidad y ninguna afirmación de precisión o privacidad se probó aquí. Prueba primero el build estándar de Android en un campo de texto no sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de VocaPhone](https://vocaphone.vocahq.com) — resumen del producto, comprobado el 26 de diciembre de 2026.',
          '[Página de privacidad de VocaPhone](https://vocaphone.vocahq.com/privacy/) — flujo de datos e informes de uso.',
          '[VocaPhone en GitHub](https://github.com/VocaHQ/vocaphone) — README, licencia AGPL-3.0 e incidencias abiertas.',
          '[Versión 0.2.12 de Android](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — notas de versión y lista de archivos.',
          '[VocaHQ](https://vocahq.com) — la familia de apps del desarrollador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de FUTO Voice Input](/es/power-local-llm/futo-voice-input-review) — un complemento de dictado para Android con modelos en el dispositivo.',
          '[Análisis de Dictate Keyboard](/es/power-local-llm/dictate-keyboard-review) — un teclado de Android con opciones en la nube y en el dispositivo.',
          '[Análisis de VocaMac](/es/power-local-llm/vocamac-review) — el hermano de VocaPhone para Mac.',
          '[Análisis de VocaLinux](/es/power-local-llm/vocalinux-review) — el hermano para Linux.',
          '[Directorio de apps de IA local](/es/directory)',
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
    title: 'Avis VocaPhone : clavier vocal Android, iPhone encore en bêta',
    seoTitle: 'VocaPhone : clavier vocal Android, iPhone encore en bêta',
    intro: 'VocaPhone est un clavier de dictée gratuit pour Android et iPhone qui, selon son éditeur VocaHQ, transforme la voix en texte sur le téléphone après un téléchargement unique de modèle. Cet avis s’appuie sur le site, la page de confidentialité, le README et les notes de version lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'VocaPhone dicte sur le téléphone avec des modèles téléchargés. Android 13 minimum ; iPhone en bêta TestFlight, clavier incapable d’enregistrer seul.',
    twitterDescription: 'VocaPhone dicte sur le téléphone avec des modèles téléchargés. Android 13 minimum ; iPhone en bêta TestFlight, clavier incapable d’enregistrer seul.',
    audience: 'Personnes qui cherchent un clavier vocal gratuit transcrivant sur l’appareil et veulent savoir ce que les versions Android et iPhone peuvent faire aujourd’hui.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'avis VocaPhone',
      'VocaPhone Android',
      'VocaPhone iPhone',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      'clavier vocal hors ligne Android',
      'clavier de dictée sur l’appareil',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone (version Android 0.2.12, publiée le 25 décembre 2026) est un clavier vocal gratuit et open source qui exécute la reconnaissance vocale sur le téléphone par défaut ; sur iPhone, il reste une bêta TestFlight publique.** Tout ce qui est décrit ici est déclaré par le projet.',
    quickAnswerTop: {
      fr: {
        question: 'VocaPhone est-il prêt à l’emploi sur iPhone ?',
        answer: 'Seulement en bêta. Selon le site, l’app iPhone n’a pas encore de version sur l’App Store ; on rejoint une bêta TestFlight publique (iOS 17 ou plus récent) ou on compile soi-même le code source. Selon le README, un build TestFlight expire après 90 jours et la bêta a une limite de testeurs.',
        bullets: [
          'Android 13 ou plus récent : Google Play, F-Droid ou APK signé sur GitHub.',
          'Les modèles vocaux se téléchargent une fois, puis fonctionnent hors ligne, selon l’éditeur.',
          'Ni compte ni abonnement ; le code est sous AGPL-3.0.',
          'Selon la page de confidentialité, l’audio ne quitte le téléphone que si vous configurez un VocaGateway auto-hébergé.',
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
        label: 'Avant d’installer VocaPhone',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que VocaPhone ?',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhone est un clavier de dictée gratuit dont les modèles de reconnaissance vocale tournent sur le téléphone, avec une version Android et une bêta iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez comme clavier, téléchargez un modèle vocal une fois, puis touchez le micro ; selon l’éditeur, le texte apparaît là où se trouve votre curseur.',
          },
        ],
        items: [
          'Maintenance : Android 0.2.12 et un build iOS sont sortis le 25 décembre 2026, et le dépôt montre des commits le même jour ; aucun avertissement de projet abandonné.',
          'Android : Android 13 ou plus récent via Google Play, F-Droid ou APK signé.',
          'iPhone : iOS 17 ou plus récent via bêta TestFlight ou build depuis le code source ; pas de version App Store.',
          'Modèles : le site cite Whisper, Parakeet, Qwen3-ASR et SenseVoice parmi 16 modèles sur iPhone et 13 sur Android.',
          'Base : site, page de confidentialité, README et notes de version lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré VocaPhone. Les affirmations sur la précision, la vitesse et la confidentialité viennent de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer VocaPhone',
        content: '**La version iPhone est une bêta dont le clavier ne peut pas utiliser le micro lui-même, et un build Android demande l’accès à l’accessibilité : vérifiez quel build vous voulez.**',
        items: [
          'Ce que le site ne met pas en avant : selon le [README](https://github.com/VocaHQ/vocaphone), un build TestFlight expire après 90 jours, la bêta a une limite de testeurs, et les claviers iOS ne peuvent pas enregistrer ; l’enregistrement se fait donc dans l’app associée.',
          'Problèmes connus : des signalements d’utilisateurs ouverts sur GitHub portent notamment sur une [dictée perdue quand l’écran s’éteint](https://github.com/VocaHQ/vocaphone/issues/403) et sur un [texte non inséré dans WhatsApp depuis le micro flottant](https://github.com/VocaHQ/vocaphone/issues/476) ; tous deux étaient ouverts le 26 décembre 2026 et ne sont pas confirmés.',
          'Prudence : le build distinct VocaPhoneX dicte via un service d’accessibilité, et un signalement ouvert indique qu’une [application bancaire est restée bloquée](https://github.com/VocaHQ/vocaphone/issues/525) après son activation ; selon le README, installez l’APK standard si vous voulez le clavier.',
          'Alternatives : [FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review) et [Dictate Keyboard](/fr/power-local-llm/dictate-keyboard-review) sur Android, ou [VocaMac](/fr/power-local-llm/vocamac-review) du même éditeur sur Mac.',
          'Ce que cette page ajoute : limites des plateformes, flux de données et signalements ouverts au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé VocaPhone.',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'Qu’est-ce que VocaPhone ?',
        content: [
          '**VocaPhone est le membre mobile de la famille Voca d’applications de reconnaissance vocale de VocaHQ, aux côtés de VocaMac, VocaLinux et VocaWin.** Sur Android, c’est un clavier système ordinaire que l’on sélectionne pour dicter ; sur iPhone, c’est un clavier personnalisé accompagné d’une app. Les deux insèrent le texte à l’emplacement du curseur.',
          'Le code est sur GitHub sous [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) en AGPL-3.0, et le site produit est [vocaphone.vocahq.com](https://vocaphone.vocahq.com). Le site nomme VocaHQ comme éditeur et donne une adresse e-mail, mais ni adresse d’entreprise ni pays.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**VocaPhone est gratuit ; Android s’obtient par trois sources, l’iPhone par une bêta ou un build depuis le code source.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Android, Google Play',
            'Comment l’obtenir': '[VocaPhone sur Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            Option: 'Android, F-Droid',
            'Comment l’obtenir': '[Fiche F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (compilé depuis le code source, modèles Whisper seulement)',
          },
          {
            Option: 'Android, APK',
            'Comment l’obtenir': '[Version 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) avec fichiers de somme de contrôle',
          },
          {
            Option: 'iPhone, bêta',
            'Comment l’obtenir': '[Bêta TestFlight](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 ou plus récent)',
          },
          {
            Option: 'iPhone, code source',
            'Comment l’obtenir': 'Build avec Xcode ; voir le [guide iPhone](https://vocaphone.vocahq.com/iphone/)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            Option: 'Page de confidentialité',
            'Comment l’obtenir': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: 'Version examinée : Android 0.2.12, publiée le 25 décembre 2026 selon la page de version GitHub, soit la dernière mise à jour amont au moment de la vérification. L’APK principal pèse environ 73 Mo selon la liste des fichiers ; les modèles se téléchargent séparément. PromptQuorum n’a téléchargé ni exécuté aucun build.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources ne publient aucun minimum de RAM ou de stockage ; ce qu’il vous faut dépend surtout du modèle vocal téléchargé.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Android',
            'Ce que disent les sources': 'Android 13 ou plus récent',
          },
          {
            'Élément': 'iPhone',
            'Ce que disent les sources': 'iOS 17 ou plus récent ; pour compiler : un Mac, Xcode et une équipe de signature',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Téléchargés une fois dans l’app ; 16 sur iPhone, 13 sur Android',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': '54 langues de transcription plus Automatique (README) ; selon le modèle',
          },
          {
            'Élément': 'Autorisations',
            'Ce que disent les sources': 'Micro ; sur iPhone, aussi l’accès complet pour le clavier (README)',
          },
          {
            'Élément': 'Gateway',
            'Ce que disent les sources': 'VocaGateway auto-hébergé optionnel sur macOS, Linux ou Docker',
          },
        ],
        note: 'Aucune configuration matérielle minimale n’est publiée ; la vitesse sur votre téléphone est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou du README ; aucun n’a été testé.**',
        ],
        items: [
          '**Dictée au curseur.** Le clavier insère le texte dans le champ que vous utilisez déjà.',
          '**Modèles sur l’appareil.** Après le téléchargement d’un modèle, la dictée n’exige pas de gateway ; le site cite Whisper, Parakeet, Qwen3-ASR et SenseVoice.',
          '**Nettoyage.** Selon le README, hésitations, faux départs et répétitions sont supprimés sur le téléphone ; un modèle grammatical anglais optionnel de 28 Mo est désactivé par défaut.',
          '**Styles d’écriture et corrections.** Quatre styles d’écriture selon le README, ponctuation dictée (désactivée par défaut) et corrections dictées.',
          '**Traduction optionnelle.** Traduction sur l’appareil lorsqu’un modèle y est entraîné, par exemple Canary entre anglais, allemand, espagnol et français.',
          '**Gateway optionnel.** Un [VocaGateway](https://github.com/VocaHQ/vocagateway) auto-hébergé pour des modèles plus grands ; le README précise que cette voie est auto-hébergée, pas sur l’appareil.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le site, l’audio et la reconnaissance vocale restent par défaut sur le téléphone, et VocaHQ ne reçoit jamais votre voix.** Les enregistrements réussis sont supprimés une fois le texte enregistré ; les échecs sont conservés sur Android pendant une durée au choix (1, 6 ou 24 heures) pour un nouvel essai.',
          'La [page de confidentialité](https://vocaphone.vocahq.com/privacy/) indique que le clavier Android lit jusqu’à 200 caractères avant le curseur et 8 après, jamais dans les champs de mot de passe, de code PIN ou privés, alors que le README dit qu’il ne lit pas le contenu environnant ; PromptQuorum n’a pas tranché cet écart. Le rapport d’usage des builds Play est optionnel et désactivé par défaut, et les builds F-Droid l’excluent. Si un gateway est configuré, l’audio va vers ce gateway.',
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
          '**Utilisateurs Android** qui veulent un clavier gratuit dictant hors ligne et acceptent un projet en phase bêta.',
          '**Personnes qui gèrent leur propre serveur** et veulent un gateway optionnel pour de plus grands modèles.',
          '**Utilisateurs d’iPhone à l’aise avec TestFlight** qui acceptent l’expiration des builds après 90 jours.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Le projet ne publie aucun benchmark et PromptQuorum n’a rien dicté.',
          '**Déclarations de confidentialité.** La suppression, l’affirmation du traitement sur l’appareil et la lecture du texte voisin n’ont pas été vérifiées dans le code ni dans le trafic réseau.',
          '**Besoins matériels.** Aucun minimum de RAM ou de stockage n’est publié.',
          '**Expérience iPhone.** La bêta n’a pas été installée ; le changement d’app pour l’enregistrement n’est décrit que d’après le README.',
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
            App: '[FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review)',
            Plateformes: 'Android',
            'Prix / licence': 'Gratuit, licence payante optionnelle / code source disponible, non commercial',
            'Différence clé': 'Module de dictée pour claviers Android avec modèles sur l’appareil ; pas de version iPhone',
          },
          {
            App: '[Dictate Keyboard](/fr/power-local-llm/dictate-keyboard-review)',
            Plateformes: 'Android',
            'Prix / licence': 'Payant sur Google Play / code Apache-2.0',
            'Différence clé': 'Fournisseur cloud par défaut, modèles sur l’appareil en option',
          },
          {
            App: '[VocaMac](/fr/power-local-llm/vocamac-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Même éditeur, dictée de bureau avec moteurs sur l’appareil',
          },
          {
            App: '[VocaLinux](/fr/power-local-llm/vocalinux-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Même éditeur, dictée de bureau pour Linux',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune de ces apps n’a été testée face à VocaPhone.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'VocaPhone fonctionne-t-il hors ligne ?',
            a: 'Selon le site, les modèles sont téléchargés une fois puis fonctionnent hors ligne. PromptQuorum n’a pas testé VocaPhone sans réseau.',
          },
          {
            q: 'VocaPhone est-il sur l’App Store ?',
            a: 'Pas encore. Selon le site, l’app iPhone n’a pas de version App Store ; elle est disponible via une bêta TestFlight publique ou un build depuis le code source.',
          },
          {
            q: 'VocaPhone est-il open source ?',
            a: 'Oui, le dépôt est sous AGPL-3.0, licence qui exige aussi que les versions modifiées proposées comme service réseau partagent leur code source.',
          },
          {
            q: 'Qui édite VocaPhone ?',
            a: 'Le site nomme VocaHQ comme éditeur et donne une adresse e-mail ; ni adresse d’entreprise ni pays n’y figurent, donc l’annuaire n’affiche pas de drapeau.',
          },
          {
            q: 'Quelle est la dernière version de VocaPhone ?',
            a: 'La version Android est la [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), publiée le 25 décembre 2026 ; le build iPhone des versions du dépôt est le 1.0.47 du même jour. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'VocaPhone est un clavier vocal gratuit en évolution rapide qui, selon son éditeur, transcrit sur le téléphone avec des modèles téléchargés et n’envoie l’audio nulle part sauf si vous configurez votre propre gateway. En face, la version iPhone est une bêta qui expire tous les 90 jours et enregistre dans une app séparée, un build Android demande l’accès à l’accessibilité, et aucune affirmation de précision ou de confidentialité n’a été testée ici. Essayez d’abord le build Android standard, dans un champ de texte non sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site VocaPhone](https://vocaphone.vocahq.com) — présentation du produit, vérifiée le 26 décembre 2026.',
          '[Page de confidentialité de VocaPhone](https://vocaphone.vocahq.com/privacy/) — flux de données et rapport d’usage.',
          '[VocaPhone sur GitHub](https://github.com/VocaHQ/vocaphone) — README, licence AGPL-3.0 et tickets ouverts.',
          '[Version Android 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — notes de version et liste des fichiers.',
          '[VocaHQ](https://vocahq.com) — la famille d’apps de l’éditeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review) — un module de dictée Android avec modèles sur l’appareil.',
          '[Avis Dictate Keyboard](/fr/power-local-llm/dictate-keyboard-review) — un clavier Android avec options cloud et sur l’appareil.',
          '[Avis VocaMac](/fr/power-local-llm/vocamac-review) — le pendant Mac de VocaPhone.',
          '[Avis VocaLinux](/fr/power-local-llm/vocalinux-review) — le pendant Linux.',
          '[Annuaire des applications d’IA locale](/fr/directory)',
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
    title: 'VocaPhone レビュー：Android音声キーボード、iPhoneはベータ',
    seoTitle: 'VocaPhone：Android音声キーボード、iPhoneはまだベータ',
    intro: 'VocaPhoneは、開発元VocaHQによると、モデルを一度ダウンロードすればスマホ上で音声をテキストに変換できる、AndroidとiPhone向けの無料の音声キーボードです。このレビューは、2026年12月26日に確認した公式サイト、プライバシーページ、README、リリースノートに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'VocaPhoneはダウンロードしたモデルでスマホ上で音声入力します。Androidは13以降、iPhoneはTestFlightベータで、キーボード単体では録音できません。',
    twitterDescription: 'VocaPhoneはダウンロードしたモデルでスマホ上で音声入力します。Androidは13以降、iPhoneはTestFlightベータで、キーボード単体では録音できません。',
    audience: '端末上で文字起こしする無料の音声キーボードを探していて、AndroidとiPhone版が現時点で何ができ何ができないかを知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'VocaPhone レビュー',
      'VocaPhone Android',
      'VocaPhone iPhone',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      'オフライン 音声キーボード Android',
      '端末内 音声入力キーボード',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone（Android版0.2.12、2026年12月25日公開）は、既定で音声認識をスマホ上で実行する無料のオープンソース音声キーボードで、iPhone版は公開TestFlightベータの段階です。** ここに書いた動作はすべてプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'VocaPhoneはiPhoneですぐ使えますか？',
        answer: 'ベータとしてのみ利用できます。公式サイトによると、iPhoneアプリはまだApp Storeでは公開されておらず、公開TestFlightベータ（iOS 17以降）に参加するか、ソースから自分でビルドします。READMEによると、TestFlightビルドは90日で期限切れとなり、ベータにはテスター数の上限があります。',
        bullets: [
          'Android 13以降：Google Play、F-Droid、またはGitHubの署名済みAPK。',
          '音声モデルは一度ダウンロードすればオフラインで動作すると、開発元は説明しています。',
          'アカウントもサブスクリプションも不要で、コードはAGPL-3.0です。',
          'プライバシーページによると、音声がスマホの外に出るのは、自前のVocaGatewayを設定した場合だけです。',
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
        label: 'VocaPhoneをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'VocaPhoneとは？',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhoneは、音声認識モデルがスマホ上で動く無料の音声入力キーボードで、Android版とiPhoneベータがあります。',
          },
          {
            type: 'plain-terms',
            text: 'キーボードとしてインストールし、音声モデルを一度ダウンロードしてマイクをタップすると、開発元によれば、カーソルの位置にテキストが入ります。',
          },
        ],
        items: [
          'メンテナンス：Android 0.2.12とiOSビルドはどちらも2026年12月25日に公開され、リポジトリにも同日のコミットがあります。放置プロジェクトの警告は出ていません。',
          'Android：Android 13以降。Google Play、F-Droid、署名済みAPKで入手できます。',
          'iPhone：iOS 17以降。TestFlightベータまたはソースからのビルドで、App Store版はありません。',
          'モデル：公式サイトは、iPhoneで16、Androidで13のモデルのうちWhisper、Parakeet、Qwen3-ASR、SenseVoiceなどを挙げています。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーページ、README、リリースノート。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはVocaPhoneをインストール・実行・計測していません。精度、速度、プライバシーに関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'VocaPhoneをインストールする前に',
        content: '**iPhone版はキーボード自体がマイクを使えないベータ版で、Androidの一部ビルドはアクセシビリティ権限を求めます。どのビルドを使うか先に確認してください。**',
        items: [
          '公式サイトが前面に出していない点：[README](https://github.com/VocaHQ/vocaphone)によると、TestFlightビルドは90日で期限切れになり、ベータにはテスター数の上限があり、iOSのキーボードは録音できないため、録音は本体アプリで行われます。',
          '既知の問題：GitHubで開いているユーザー報告には、[画面が消えると音声入力が失われる件](https://github.com/VocaHQ/vocaphone/issues/403)や、[フローティングマイクからWhatsAppにテキストが入らない件](https://github.com/VocaHQ/vocaphone/issues/476)があります。いずれも2026年12月26日時点で未解決で、確認はされていません。',
          '注意：別ビルドのVocaPhoneXはアクセシビリティサービス経由で音声入力します。許可後に[銀行アプリがブロックされたままになった](https://github.com/VocaHQ/vocaphone/issues/525)というユーザー報告が開いています。READMEは、キーボードが欲しい場合は標準のAPKを入れるよう案内しています。',
          '代替：Androidでは[FUTO Voice Input](/ja/power-local-llm/futo-voice-input-review)や[Dictate Keyboard](/ja/power-local-llm/dictate-keyboard-review)、Macでは同じ開発元の[VocaMac](/ja/power-local-llm/vocamac-review)があります。',
          'このページが加えるもの：プラットフォームの制約、データの流れ、未解決の報告を一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはVocaPhoneをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'VocaPhoneとは？',
        content: [
          '**VocaPhoneは、VocaHQの音声テキスト変換アプリ群「Voca」ファミリーのスマホ版で、VocaMac、VocaLinux、VocaWinと並ぶ製品です。** Androidでは、音声入力したいときに選ぶ通常のシステムキーボードです。iPhoneでは専用キーボードと本体アプリの組み合わせです。どちらも文字起こし結果をカーソル位置に挿入します。',
          'コードはGitHubの[VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)にAGPL-3.0で公開され、製品サイトは[vocaphone.vocahq.com](https://vocaphone.vocahq.com)です。サイトは開発元としてVocaHQとメールの連絡先を示していますが、会社の住所や国は記載していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**VocaPhoneは無料です。Androidは3つの入手経路があり、iPhoneはベータまたはソースからのビルドで入手します。**',
        ],
        columns: [
          '入手先',
          '入手方法',
        ],
        rows: [
          {
            '入手先': 'Android、Google Play',
            '入手方法': '[Google PlayのVocaPhone](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            '入手先': 'Android、F-Droid',
            '入手方法': '[F-Droidのページ](https://f-droid.org/packages/com.vocahq.vocaphone/)（ソースからビルド、Whisperモデルのみ）',
          },
          {
            '入手先': 'Android、APK',
            '入手方法': 'チェックサムファイル付きの[リリース0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)',
          },
          {
            '入手先': 'iPhone、ベータ',
            '入手方法': '[TestFlightベータ](https://testflight.apple.com/join/wd85wQ3W)（iOS 17以降）',
          },
          {
            '入手先': 'iPhone、ソース',
            '入手方法': 'Xcodeでビルド。[iPhoneガイド](https://vocaphone.vocahq.com/iphone/)を参照',
          },
          {
            '入手先': '公式サイト',
            '入手方法': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            '入手先': 'プライバシーページ',
            '入手方法': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            '入手先': 'ソースコード',
            '入手方法': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: '確認したバージョン：Android 0.2.12。GitHubのリリースページによれば2026年12月25日公開で、確認時点での最新のアップストリーム更新です。メインのAPKはアセット一覧によると約73MBで、モデルは別途ダウンロードします。PromptQuorumはどのビルドもダウンロード・実行していません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源には最低RAMやストレージの記載がなく、必要なスペックはダウンロードする音声モデルによってほぼ決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Android',
            '情報源の記載': 'Android 13以降',
          },
          {
            '項目': 'iPhone',
            '情報源の記載': 'iOS 17以降。ソースからビルドするにはMac、Xcode、署名チームが必要',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'アプリ内で一度ダウンロード。iPhoneで16、Androidで13',
          },
          {
            '項目': '言語',
            '情報源の記載': '文字起こし54言語と自動判定（README）。モデルにより異なる',
          },
          {
            '項目': '権限',
            '情報源の記載': 'マイク。iPhoneではキーボードのフルアクセスも必要（README）',
          },
          {
            '項目': 'ゲートウェイ',
            '情報源の記載': 'macOS、Linux、Dockerで動かす任意の自前VocaGateway',
          },
        ],
        note: '最低ハードウェア要件は公表されていないため、お使いのスマホでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイトまたはREADMEの記載で、テストはしていません。**',
        ],
        items: [
          '**カーソル位置への音声入力。** いま使っている入力欄に文字起こし結果を挿入します。',
          '**端末内のモデル。** モデルをダウンロードすればゲートウェイなしで音声入力できます。公式サイトはWhisper、Parakeet、Qwen3-ASR、SenseVoiceを挙げています。',
          '**クリーンアップ。** READMEによると、言いよどみ、言い直し、繰り返しはスマホ上で取り除かれます。28MBの英語文法モデルは任意で、既定ではオフです。',
          '**文体と訂正。** READMEによれば文体は4種類。音声での句読点（既定はオフ）と音声での訂正にも対応します。',
          '**任意の翻訳。** 学習済みモデルがある組み合わせで端末内翻訳が可能です。例：Canaryによる英語・ドイツ語・スペイン語・フランス語間。',
          '**任意のゲートウェイ。** より大きなモデル向けの自前[VocaGateway](https://github.com/VocaHQ/vocagateway)。READMEは、この経路は自前ホストであり端末内ではないと書いています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**公式サイトによると、音声と音声認識は既定でスマホ上にとどまり、VocaHQがあなたの音声を受け取ることはありません。** 成功した録音は文字起こし保存後に削除され、失敗した録音はAndroidで選んだ保持時間（1、6、24時間）だけ再試行用に残ります。',
          '[プライバシーページ](https://vocaphone.vocahq.com/privacy/)によれば、Androidのキーボードはカーソルの前200文字・後ろ8文字まで読み取り、パスワード、PIN、非公開フィールドでは読み取りません。一方READMEは周囲の入力内容を読まないと書いており、この違いはPromptQuorumでは解消できていません。Play版の利用状況レポートは任意で既定はオフ、F-Droid版には含まれません。ゲートウェイを設定した場合、音声はそのゲートウェイに送られます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Androidユーザー**で、オフラインで使える無料キーボードが欲しく、ベータ段階のプロジェクトを許容できる方。',
          '**自前のサーバーを運用する人**で、より大きなモデル向けに任意のゲートウェイを使いたい方。',
          '**TestFlightに慣れているiPhoneユーザー**で、90日ごとのビルド期限切れを許容できる方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** プロジェクトはベンチマークを公表しておらず、PromptQuorumも音声入力を試していません。',
          '**プライバシーの説明。** 録音の削除、端末内処理の主張、カーソル周辺テキストの読み取りは、コードやネットワーク通信と照合していません。',
          '**必要なハードウェア。** 最低RAMやストレージは公表されていません。',
          '**iPhoneでの使い勝手。** ベータはインストールしておらず、録音のためのアプリ切り替えはREADMEの記述のみに基づきます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[FUTO Voice Input](/ja/power-local-llm/futo-voice-input-review)',
            '対応環境': 'Android',
            '価格 / ライセンス': '無料、任意の有料ライセンス / ソース公開、非商用',
            '主な違い': '端末内モデルを使うAndroidキーボード向け音声入力アドオン。iPhone版なし',
          },
          {
            'アプリ': '[Dictate Keyboard](/ja/power-local-llm/dictate-keyboard-review)',
            '対応環境': 'Android',
            '価格 / ライセンス': 'Google Playで有料 / ソースはApache-2.0',
            '主な違い': '既定はクラウド事業者、端末内モデルは任意',
          },
          {
            'アプリ': '[VocaMac](/ja/power-local-llm/vocamac-review)',
            '対応環境': 'Mac',
            '価格 / ライセンス': '無料 / AGPL-3.0',
            '主な違い': '同じ開発元。端末内エンジンを使うデスクトップ音声入力',
          },
          {
            'アプリ': '[VocaLinux](/ja/power-local-llm/vocalinux-review)',
            '対応環境': 'Linux',
            '価格 / ライセンス': '無料 / AGPL-3.0',
            '主な違い': '同じ開発元。Linux向けデスクトップ音声入力',
          },
        ],
        note: '競合の情報は変わりやすいため、価格、ライセンス、対応環境は各アプリの公式情報で確認してください。VocaPhoneとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'VocaPhoneはオフラインで使えますか？',
            a: '公式サイトによると、モデルは一度ダウンロードすればオフラインで動作します。PromptQuorumはネットワークを切った状態では試していません。',
          },
          {
            q: 'VocaPhoneはApp Storeにありますか？',
            a: 'まだありません。公式サイトによると、iPhoneアプリにApp Store版はなく、公開TestFlightベータまたはソースからのビルドで利用します。',
          },
          {
            q: 'VocaPhoneはオープンソースですか？',
            a: 'はい。リポジトリはAGPL-3.0で、ネットワークサービスとして提供する改変版にもソース公開を求めるライセンスです。',
          },
          {
            q: 'VocaPhoneは誰が開発していますか？',
            a: '公式サイトは開発元としてVocaHQとメールアドレスを示していますが、会社の住所や国は書かれていないため、ディレクトリには国旗を表示していません。',
          },
          {
            q: 'VocaPhoneの最新バージョンは？',
            a: 'Android版は[0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)で、2026年12月25日公開です。リポジトリのリリースにあるiPhoneビルドは同日の1.0.47です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'VocaPhoneは更新の速い無料の音声キーボードで、開発元によれば、ダウンロードしたモデルでスマホ上で文字起こしし、自前のゲートウェイを設定しない限り音声をどこにも送りません。一方で、iPhone版は90日ごとに期限切れとなり別アプリで録音するベータ版であり、Androidの一部ビルドはアクセシビリティ権限を求め、精度やプライバシーの主張はここでは検証していません。まず標準のAndroidビルドを、機密でない入力欄で試すのがよいでしょう。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[VocaPhone公式サイト](https://vocaphone.vocahq.com) — 製品概要、2026年12月26日確認。',
          '[VocaPhoneプライバシーページ](https://vocaphone.vocahq.com/privacy/) — データの流れと利用状況レポート。',
          '[GitHubのVocaPhone](https://github.com/VocaHQ/vocaphone) — README、AGPL-3.0ライセンス、未解決のIssue。',
          '[Androidリリース0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — リリースノートとアセット一覧。',
          '[VocaHQ](https://vocahq.com) — 開発元のアプリファミリー。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[FUTO Voice Inputレビュー](/ja/power-local-llm/futo-voice-input-review) — 端末内モデルを使うAndroid向け音声入力アドオン。',
          '[Dictate Keyboardレビュー](/ja/power-local-llm/dictate-keyboard-review) — クラウドと端末内の両方を選べるAndroidキーボード。',
          '[VocaMacレビュー](/ja/power-local-llm/vocamac-review) — VocaPhoneのMac版の兄弟アプリ。',
          '[VocaLinuxレビュー](/ja/power-local-llm/vocalinux-review) — Linux版の兄弟アプリ。',
          '[ローカルAIアプリ一覧](/ja/directory)',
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
    title: 'Análise do VocaPhone: teclado de voz Android, iPhone em beta',
    seoTitle: 'VocaPhone: teclado de voz Android, iPhone ainda em beta',
    intro: 'O VocaPhone é um teclado de ditado gratuito para Android e iPhone que, segundo a desenvolvedora VocaHQ, converte fala em texto no próprio celular após um download único de modelo. Esta análise se baseia no site, na página de privacidade, no README e nas notas de versão lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O VocaPhone dita no celular com modelos baixados. Android 13 ou superior; no iPhone é um beta do TestFlight e o teclado dele não consegue gravar sozinho.',
    twitterDescription: 'O VocaPhone dita no celular com modelos baixados. Android 13 ou superior; no iPhone é um beta do TestFlight e o teclado dele não consegue gravar sozinho.',
    audience: 'Pessoas que querem um teclado de voz gratuito que transcreva no aparelho e precisam saber o que as versões de Android e iPhone fazem e não fazem hoje.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'análise VocaPhone',
      'VocaPhone Android',
      'VocaPhone iPhone',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      'teclado de voz offline Android',
      'teclado de ditado no aparelho',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**O VocaPhone (versão Android 0.2.12, lançada em 25 de dezembro de 2026) é um teclado de voz gratuito e de código aberto que executa o reconhecimento de fala no celular por padrão; no iPhone ainda é um beta público do TestFlight.** Tudo o que é descrito aqui é declaração do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'O VocaPhone está pronto para usar no iPhone?',
        answer: 'Só como beta. Segundo o site, o app para iPhone ainda não tem versão na App Store; você entra em um beta público do TestFlight (iOS 17 ou superior) ou compila a partir do código-fonte. Segundo o README, um build do TestFlight expira em 90 dias e o beta tem limite de testadores.',
        bullets: [
          'Android 13 ou superior: Google Play, F-Droid ou APK assinado no GitHub.',
          'Os modelos de voz são baixados uma vez e depois funcionam offline, segundo a desenvolvedora.',
          'Sem conta e sem assinatura; o código usa AGPL-3.0.',
          'Segundo a página de privacidade, o áudio só sai do celular se você configurar um VocaGateway próprio.',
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
        label: 'Antes de instalar o VocaPhone',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o VocaPhone?',
        anchor: 'what-is-vocaphone',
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
            text: 'O VocaPhone é um teclado de ditado gratuito cujos modelos de reconhecimento de fala rodam no celular, com versão para Android e beta para iPhone.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala como teclado, baixa um modelo de voz uma vez e toca no microfone; segundo a desenvolvedora, o texto aparece onde está o seu cursor.',
          },
        ],
        items: [
          'Manutenção: o Android 0.2.12 e um build de iOS saíram em 25 de dezembro de 2026, e o repositório mostra commits no mesmo dia; sem aviso de projeto abandonado.',
          'Android: Android 13 ou superior pelo Google Play, F-Droid ou APK assinado.',
          'iPhone: iOS 17 ou superior por beta do TestFlight ou build a partir do código-fonte; sem versão na App Store.',
          'Modelos: o site cita Whisper, Parakeet, Qwen3-ASR e SenseVoice entre 16 modelos no iPhone e 13 no Android.',
          'Base: site, página de privacidade, README e notas de versão lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o VocaPhone. As afirmações sobre precisão, velocidade e privacidade são da desenvolvedora.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o VocaPhone',
        content: '**A versão para iPhone é um beta cujo teclado não consegue usar o microfone sozinho, e um build do Android pede acesso de acessibilidade; verifique qual build você quer.**',
        items: [
          'O que o site não destaca: segundo o [README](https://github.com/VocaHQ/vocaphone), um build do TestFlight expira em 90 dias, o beta tem limite de testadores e teclados do iOS não podem gravar, então a gravação acontece no app principal.',
          'Problemas conhecidos: entre os relatos abertos de usuários no GitHub estão um [ditado perdido quando a tela apaga](https://github.com/VocaHQ/vocaphone/issues/403) e um [texto que não entra no WhatsApp pelo microfone flutuante](https://github.com/VocaHQ/vocaphone/issues/476); ambos estavam abertos em 26 de dezembro de 2026 e não foram confirmados.',
          'Cuidado: o build separado VocaPhoneX dita por meio de um serviço de acessibilidade, e um relato aberto diz que um [app de banco continuou bloqueado](https://github.com/VocaHQ/vocaphone/issues/525) depois de conceder a permissão; segundo o README, instale o APK padrão se quiser o teclado.',
          'Alternativas: [FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review) e [Dictate Keyboard](/pt/power-local-llm/dictate-keyboard-review) no Android, ou o [VocaMac](/pt/power-local-llm/vocamac-review) da mesma desenvolvedora no Mac.',
          'O que esta página acrescenta: limites de plataforma, fluxo de dados e relatos abertos em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o VocaPhone.',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'O que é o VocaPhone?',
        content: [
          '**O VocaPhone é o membro para celular da família Voca de apps de fala para texto da VocaHQ, ao lado de VocaMac, VocaLinux e VocaWin.** No Android é um teclado de sistema comum que você seleciona para ditar; no iPhone é um teclado próprio mais um app principal. Os dois inserem a transcrição no cursor.',
          'O código está no GitHub como [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) sob AGPL-3.0, e o site do produto é [vocaphone.vocahq.com](https://vocaphone.vocahq.com). O site nomeia a VocaHQ como desenvolvedora e traz um e-mail de contato, mas nenhum endereço de empresa nem país.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O VocaPhone é gratuito; no Android vem de três fontes e no iPhone por beta ou build a partir do código-fonte.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Android, Google Play',
            'Como obter': '[VocaPhone no Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            'Opção': 'Android, F-Droid',
            'Como obter': '[Página do F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (compilado do código-fonte, só modelos Whisper)',
          },
          {
            'Opção': 'Android, APK',
            'Como obter': '[Versão 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) com arquivos de checksum',
          },
          {
            'Opção': 'iPhone, beta',
            'Como obter': '[Beta do TestFlight](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 ou superior)',
          },
          {
            'Opção': 'iPhone, código-fonte',
            'Como obter': 'Build com Xcode; veja o [guia para iPhone](https://vocaphone.vocahq.com/iphone/)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            'Opção': 'Página de privacidade',
            'Como obter': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: 'Versão analisada: Android 0.2.12, publicada em 25 de dezembro de 2026 segundo a página de versões do GitHub, a atualização mais recente do projeto no momento da verificação. O APK principal tem cerca de 73 MB segundo a lista de arquivos; os modelos são baixados à parte. A PromptQuorum não baixou nem executou nenhum build.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes não publicam mínimo de RAM ou armazenamento; o que você precisa depende sobretudo do modelo de voz baixado.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Android',
            'O que as fontes dizem': 'Android 13 ou superior',
          },
          {
            Item: 'iPhone',
            'O que as fontes dizem': 'iOS 17 ou superior; para compilar, um Mac, Xcode e uma equipe de assinatura',
          },
          {
            Item: 'Modelos',
            'O que as fontes dizem': 'Baixados uma vez no app; 16 no iPhone, 13 no Android',
          },
          {
            Item: 'Idiomas',
            'O que as fontes dizem': '54 idiomas de transcrição mais Automático (README); depende do modelo',
          },
          {
            Item: 'Permissões',
            'O que as fontes dizem': 'Microfone; no iPhone, também acesso total para o teclado (README)',
          },
          {
            Item: 'Gateway',
            'O que as fontes dizem': 'VocaGateway próprio opcional em macOS, Linux ou Docker',
          },
        ],
        note: 'Nenhum requisito mínimo de hardware é publicado, então a velocidade no seu celular é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou do README; nenhum foi testado.**',
        ],
        items: [
          '**Ditado no cursor.** O teclado insere a transcrição no campo que você já está usando.',
          '**Modelos no aparelho.** Depois de baixar um modelo, o ditado não precisa de gateway; o site cita Whisper, Parakeet, Qwen3-ASR e SenseVoice.',
          '**Limpeza.** Segundo o README, hesitações, recomeços e repetições são removidos no celular; um modelo gramatical opcional em inglês de 28 MB vem desligado.',
          '**Estilos de escrita e correções.** Quatro estilos de escrita segundo o README, pontuação falada (desligada por padrão) e correções faladas.',
          '**Tradução opcional.** Tradução no aparelho onde há modelo treinado para isso, como o Canary entre inglês, alemão, espanhol e francês.',
          '**Gateway opcional.** Um [VocaGateway](https://github.com/VocaHQ/vocagateway) próprio para modelos maiores; o README diz que esse caminho é auto-hospedado, não no aparelho.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o site, o áudio e o reconhecimento de fala ficam por padrão no celular, e a VocaHQ nunca recebe a sua voz.** Gravações bem-sucedidas são apagadas depois que a transcrição é salva; as que falham ficam no Android por uma janela à sua escolha (1, 6 ou 24 horas) para nova tentativa.',
          'A [página de privacidade](https://vocaphone.vocahq.com/privacy/) diz que o teclado do Android lê até 200 caracteres antes do cursor e 8 depois, nunca em campos de senha, PIN ou privados, enquanto o README diz que ele não lê o conteúdo ao redor; a PromptQuorum não resolveu essa diferença. O relatório de uso nos builds do Play é opcional e vem desligado, e os builds do F-Droid o excluem. Com um gateway configurado, o áudio vai para esse gateway.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações da desenvolvedora, não resultados de auditoria. A PromptQuorum não leu o código-fonte em profundidade nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Android** que querem um teclado gratuito com ditado offline e aceitam um projeto em fase beta.',
          '**Pessoas com servidor próprio** que querem um gateway opcional para modelos maiores.',
          '**Usuários de iPhone à vontade com o TestFlight** que aceitam a expiração dos builds em 90 dias.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O projeto não publica benchmark e a PromptQuorum não ditou nada.',
          '**Declarações de privacidade.** A exclusão, a afirmação de processamento no aparelho e a leitura do texto ao redor não foram conferidas no código nem no tráfego de rede.',
          '**Necessidades de hardware.** Nenhum mínimo de RAM ou armazenamento é publicado.',
          '**Experiência no iPhone.** O beta não foi instalado; a troca de app para gravar é descrita apenas segundo o README.',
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
            App: '[FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review)',
            Plataformas: 'Android',
            'Preço / licença': 'Grátis, licença paga opcional / código disponível, não comercial',
            'Diferença principal': 'Complemento de ditado para teclados Android com modelos no aparelho; sem versão para iPhone',
          },
          {
            App: '[Dictate Keyboard](/pt/power-local-llm/dictate-keyboard-review)',
            Plataformas: 'Android',
            'Preço / licença': 'Pago no Google Play / código Apache-2.0',
            'Diferença principal': 'Provedor na nuvem por padrão, modelos no aparelho opcionais',
          },
          {
            App: '[VocaMac](/pt/power-local-llm/vocamac-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Mesma desenvolvedora, ditado de desktop com motores no aparelho',
          },
          {
            App: '[VocaLinux](/pt/power-local-llm/vocalinux-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Mesma desenvolvedora, ditado de desktop para Linux',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas em cada página. Nenhum foi testado contra o VocaPhone.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O VocaPhone funciona offline?',
            a: 'Segundo o site, os modelos são baixados uma vez e depois funcionam offline. A PromptQuorum não testou o VocaPhone sem rede.',
          },
          {
            q: 'O VocaPhone está na App Store?',
            a: 'Ainda não. Segundo o site, o app para iPhone não tem versão na App Store; ele está disponível por um beta público do TestFlight ou por build a partir do código-fonte.',
          },
          {
            q: 'O VocaPhone é de código aberto?',
            a: 'Sim, o repositório usa a licença AGPL-3.0, que também exige que versões modificadas oferecidas como serviço de rede compartilhem seu código-fonte.',
          },
          {
            q: 'Quem desenvolve o VocaPhone?',
            a: 'O site nomeia a VocaHQ como desenvolvedora e traz um e-mail; não há endereço de empresa nem país, então o diretório não mostra bandeira.',
          },
          {
            q: 'Qual é a versão mais recente do VocaPhone?',
            a: 'A versão Android é a [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), publicada em 25 de dezembro de 2026; o build de iPhone nas versões do repositório é o 1.0.47 do mesmo dia. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O VocaPhone é um teclado de voz gratuito e de evolução rápida que, segundo a desenvolvedora, transcreve no celular com modelos baixados e não envia áudio a lugar nenhum, a menos que você configure o seu próprio gateway. Em contrapartida, a versão para iPhone é um beta que expira a cada 90 dias e grava em um app separado, um build do Android exige acesso de acessibilidade e nenhuma afirmação de precisão ou privacidade foi testada aqui. Experimente primeiro o build padrão do Android em um campo de texto sem dados sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do VocaPhone](https://vocaphone.vocahq.com) — resumo do produto, verificado em 26 de dezembro de 2026.',
          '[Página de privacidade do VocaPhone](https://vocaphone.vocahq.com/privacy/) — fluxo de dados e relatório de uso.',
          '[VocaPhone no GitHub](https://github.com/VocaHQ/vocaphone) — README, licença AGPL-3.0 e issues abertas.',
          '[Versão Android 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — notas de versão e lista de arquivos.',
          '[VocaHQ](https://vocahq.com) — a família de apps da desenvolvedora.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review) — um complemento de ditado para Android com modelos no aparelho.',
          '[Análise do Dictate Keyboard](/pt/power-local-llm/dictate-keyboard-review) — um teclado Android com opções na nuvem e no aparelho.',
          '[Análise do VocaMac](/pt/power-local-llm/vocamac-review) — o irmão do VocaPhone para Mac.',
          '[Análise do VocaLinux](/pt/power-local-llm/vocalinux-review) — o irmão para Linux.',
          '[Diretório de apps de IA local](/pt/directory)',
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
    title: 'مراجعة VocaPhone: لوحة مفاتيح صوتية لأندرويد وآيفون تجريبي',
    seoTitle: 'VocaPhone: لوحة مفاتيح صوتية لأندرويد وآيفون تجريبي',
    intro: 'VocaPhone لوحة مفاتيح صوتية مجانية لأندرويد وآيفون، وبحسب مطوّرها VocaHQ تحوّل الكلام إلى نص على الهاتف نفسه بعد تنزيل نموذج لمرة واحدة. تستند هذه المراجعة إلى الموقع وصفحة الخصوصية وملف README وملاحظات الإصدار التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يُملي VocaPhone على هاتفك بنماذج منزّلة. يتطلب أندرويد 13 أو أحدث، وهو على آيفون نسخة TestFlight تجريبية ولا تسجّل لوحة مفاتيحه بنفسها.',
    twitterDescription: 'يُملي VocaPhone على هاتفك بنماذج منزّلة. يتطلب أندرويد 13 أو أحدث، وهو على آيفون نسخة TestFlight تجريبية ولا تسجّل لوحة مفاتيحه بنفسها.',
    audience: 'من يريدون لوحة مفاتيح صوتية مجانية تنسخ الكلام على الجهاز، ويريدون معرفة ما تستطيعه نسختا أندرويد وآيفون اليوم وما لا تستطيعه.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'مراجعة VocaPhone',
      'VocaPhone أندرويد',
      'VocaPhone آيفون',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      'لوحة مفاتيح صوتية بدون إنترنت أندرويد',
      'لوحة مفاتيح إملاء على الجهاز',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone (نسخة أندرويد 0.2.12 الصادرة في 25 ديسمبر 2026) لوحة مفاتيح صوتية مجانية ومفتوحة المصدر تشغّل التعرّف على الكلام على الهاتف افتراضيًا؛ أما على آيفون فلا تزال نسخة TestFlight تجريبية عامة.** كل ما يُوصف هنا هو من أقوال المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل VocaPhone جاهز للاستخدام على آيفون؟',
        answer: 'كنسخة تجريبية فقط. يقول الموقع إن تطبيق آيفون لم يصدر بعد في App Store؛ فتنضم إلى نسخة TestFlight التجريبية العامة (iOS 17 أو أحدث) أو تبنيه بنفسك من الشيفرة المصدرية. وبحسب README تنتهي صلاحية بناء TestFlight بعد 90 يومًا وللنسخة التجريبية حد أقصى للمختبرين.',
        bullets: [
          'أندرويد 13 أو أحدث: Google Play أو F-Droid أو ملف APK موقّع من GitHub.',
          'تُنزَّل نماذج الصوت مرة واحدة ثم تعمل دون اتصال، بحسب المطوّر.',
          'لا حساب ولا اشتراك؛ والشيفرة بترخيص AGPL-3.0.',
          'بحسب صفحة الخصوصية، لا يغادر الصوت الهاتف إلا إذا أعددت VocaGateway خاصًا بك.',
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
        label: 'قبل تثبيت VocaPhone',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو VocaPhone؟',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhone لوحة مفاتيح إملاء مجانية تعمل نماذج التعرّف على الكلام فيها على الهاتف، مع نسخة لأندرويد ونسخة تجريبية لآيفون.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته كلوحة مفاتيح، وتنزّل نموذج صوت مرة واحدة، ثم تضغط على الميكروفون فيظهر النص عند المؤشر، بحسب المطوّر.',
          },
        ],
        items: [
          'الصيانة: صدرت نسخة أندرويد 0.2.12 وبناء iOS كلاهما في 25 ديسمبر 2026، ويُظهر المستودع إيداعات في اليوم نفسه؛ ولا ينطبق تحذير المشروع المهجور.',
          'أندرويد: أندرويد 13 أو أحدث عبر Google Play أو F-Droid أو APK موقّع.',
          'آيفون: iOS 17 أو أحدث عبر نسخة TestFlight التجريبية أو بناء من الشيفرة المصدرية؛ ولا توجد نسخة في App Store.',
          'النماذج: يذكر الموقع Whisper وParakeet وQwen3-ASR وSenseVoice ضمن 16 نموذجًا على آيفون و13 على أندرويد.',
          'الأساس: الموقع وصفحة الخصوصية وREADME وملاحظات الإصدار التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق VocaPhone ولم تشغّله ولم تقِس أداءه. الأقوال عن الدقة والسرعة والخصوصية أدناه هي أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت VocaPhone',
        content: '**نسخة آيفون تجريبية ولا تستطيع لوحة مفاتيحها استخدام الميكروفون بنفسها، وأحد بناءات أندرويد يطلب صلاحية إمكانية الوصول؛ لذا حدّد البناء الذي تريده.**',
        items: [
          'ما لا يبرزه الموقع: بحسب [README](https://github.com/VocaHQ/vocaphone) تنتهي صلاحية بناء TestFlight بعد 90 يومًا، وللنسخة التجريبية حد أقصى للمختبرين، ولا تستطيع لوحات مفاتيح iOS التسجيل، لذا يجري التسجيل في التطبيق الرئيسي.',
          'مشكلات معروفة: تشمل بلاغات المستخدمين المفتوحة على GitHub [ضياع الإملاء عند انطفاء الشاشة](https://github.com/VocaHQ/vocaphone/issues/403) و[عدم إدراج النص في WhatsApp من الميكروفون العائم](https://github.com/VocaHQ/vocaphone/issues/476)؛ وكلاهما كان مفتوحًا في 26 ديسمبر 2026 وغير مؤكَّد.',
          'تنبيه: يُملي البناء المنفصل VocaPhoneX عبر خدمة إمكانية الوصول، ويقول بلاغ مفتوح إن [تطبيق مصرف ظلّ محظورًا](https://github.com/VocaHQ/vocaphone/issues/525) بعد منحه الصلاحية؛ وينصح README بتثبيت APK القياسي إن أردت لوحة المفاتيح.',
          'البدائل: [FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review) و[Dictate Keyboard](/ar/power-local-llm/dictate-keyboard-review) على أندرويد، أو [VocaMac](/ar/power-local-llm/vocamac-review) من المطوّر نفسه على ماك.',
          'ما تضيفه هذه الصفحة: حدود المنصات وتدفق البيانات والبلاغات المفتوحة في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق VocaPhone ولم تختبره.',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'ما هو VocaPhone؟',
        content: [
          '**VocaPhone هو عضو الهاتف في عائلة Voca لتطبيقات تحويل الكلام إلى نص من VocaHQ، إلى جانب VocaMac وVocaLinux وVocaWin.** على أندرويد هو لوحة مفاتيح نظام عادية تختارها عندما تريد الإملاء؛ وعلى آيفون هو لوحة مفاتيح مخصصة مع تطبيق رئيسي. وكلاهما يدرج النص المفرَّغ عند المؤشر.',
          'الشيفرة على GitHub باسم [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) بترخيص AGPL-3.0، وموقع المنتج هو [vocaphone.vocahq.com](https://vocaphone.vocahq.com). يذكر الموقع VocaHQ مطوّرًا ويورد بريدًا إلكترونيًا للتواصل، لكنه لا يذكر عنوان شركة ولا بلدًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**VocaPhone مجاني؛ يأتي على أندرويد من ثلاثة مصادر وعلى آيفون كنسخة تجريبية أو بناء من الشيفرة.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'أندرويد، Google Play',
            'طريقة الحصول عليه': '[VocaPhone على Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            'الخيار': 'أندرويد، F-Droid',
            'طريقة الحصول عليه': '[صفحة F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (بناء من الشيفرة، نماذج Whisper فقط)',
          },
          {
            'الخيار': 'أندرويد، APK',
            'طريقة الحصول عليه': '[الإصدار 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) مع ملفات المجموع الاختباري',
          },
          {
            'الخيار': 'آيفون، تجريبي',
            'طريقة الحصول عليه': '[نسخة TestFlight التجريبية](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 أو أحدث)',
          },
          {
            'الخيار': 'آيفون، الشيفرة',
            'طريقة الحصول عليه': 'بناء عبر Xcode؛ راجع [دليل آيفون](https://vocaphone.vocahq.com/iphone/)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            'الخيار': 'صفحة الخصوصية',
            'طريقة الحصول عليه': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: 'النسخة المراجعة: أندرويد 0.2.12، صدرت في 25 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهي آخر تحديث من المصدر عند التحقق. حجم APK الرئيسي نحو 73 MB بحسب قائمة الملفات؛ وتُنزَّل النماذج على حدة. لم تنزّل PromptQuorum أي بناء ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**لا تنشر المصادر حدًا أدنى للذاكرة أو التخزين؛ وما تحتاجه يعتمد أساسًا على نموذج الصوت الذي تنزّله.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'أندرويد',
            'ما تقوله المصادر': 'أندرويد 13 أو أحدث',
          },
          {
            'البند': 'آيفون',
            'ما تقوله المصادر': 'iOS 17 أو أحدث؛ وللبناء من الشيفرة: ماك وXcode وفريق توقيع',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'تُنزَّل مرة واحدة داخل التطبيق؛ 16 على آيفون و13 على أندرويد',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': '54 لغة نسخ مع الوضع التلقائي (README)؛ بحسب النموذج',
          },
          {
            'البند': 'الصلاحيات',
            'ما تقوله المصادر': 'الميكروفون؛ وعلى آيفون أيضًا الوصول الكامل للوحة المفاتيح (README)',
          },
          {
            'البند': 'البوابة',
            'ما تقوله المصادر': 'VocaGateway اختياري مستضاف ذاتيًا على macOS أو Linux أو Docker',
          },
        ],
        note: 'لا يُنشر حد أدنى للعتاد، لذا فالسرعة على هاتفك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره الموقع أو README؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**إملاء عند المؤشر.** تدرج لوحة المفاتيح النص في الحقل الذي تستخدمه أصلًا.',
          '**نماذج على الجهاز.** بعد تنزيل نموذج لا يحتاج الإملاء إلى بوابة؛ ويذكر الموقع Whisper وParakeet وQwen3-ASR وSenseVoice.',
          '**التنظيف.** بحسب README تُحذف أصوات التردد والبدايات الخاطئة والتكرار على الهاتف؛ ونموذج قواعد إنجليزي اختياري بحجم 28 MB يكون متوقفًا افتراضيًا.',
          '**أنماط الكتابة والتصحيحات.** أربعة أنماط كتابة بحسب README، وعلامات ترقيم منطوقة (متوقفة افتراضيًا) وتصحيحات منطوقة.',
          '**ترجمة اختيارية.** ترجمة على الجهاز حيث دُرّب نموذج لذلك، مثل Canary بين الإنجليزية والألمانية والإسبانية والفرنسية.',
          '**بوابة اختيارية.** [VocaGateway](https://github.com/VocaHQ/vocagateway) مستضاف ذاتيًا لنماذج أكبر؛ ويصف README هذا المسار بأنه مستضاف ذاتيًا وليس على الجهاز.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب الموقع يبقى الصوت والتعرّف على الكلام على الهاتف افتراضيًا، ولا تتلقى VocaHQ كلامك أبدًا.** تُحذف التسجيلات الناجحة بعد حفظ النص؛ وتُحفظ الفاشلة على أندرويد لمدة تختارها (ساعة أو 6 أو 24 ساعة) لإعادة المحاولة.',
          'تقول [صفحة الخصوصية](https://vocaphone.vocahq.com/privacy/) إن لوحة مفاتيح أندرويد تقرأ حتى 200 حرف قبل المؤشر و8 بعده، ولا تفعل ذلك في حقول كلمات المرور وPIN والحقول الخاصة، بينما يقول README إنها لا تقرأ محتوى الحقل المحيط؛ ولم تحسم PromptQuorum هذا الاختلاف. الإبلاغ عن الاستخدام في بناءات Play اختياري ومتوقف افتراضيًا، وبناءات F-Droid لا تتضمنه. عند ضبط بوابة يذهب الصوت إلى تلك البوابة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو أندرويد** الذين يريدون لوحة مفاتيح مجانية بإملاء دون اتصال ويقبلون مشروعًا في مرحلة تجريبية.',
          '**أصحاب الخوادم الخاصة** الذين يريدون بوابة اختيارية لنماذج أكبر.',
          '**مستخدمو آيفون المرتاحون مع TestFlight** والذين يقبلون انتهاء صلاحية البناء كل 90 يومًا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا ينشر المشروع أي اختبار أداء ولم تُجرِ PromptQuorum أي إملاء.',
          '**أقوال الخصوصية.** لم يُتحقق من الحذف ولا من ادعاء المعالجة على الجهاز ولا من قراءة النص قرب المؤشر مقابل الشيفرة أو حركة الشبكة.',
          '**متطلبات العتاد.** لا يُنشر حد أدنى للذاكرة أو التخزين.',
          '**تجربة آيفون.** لم تُثبَّت النسخة التجريبية؛ ويوصف الانتقال بين التطبيقات للتسجيل اعتمادًا على README فقط.',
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
            'التطبيق': '[FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review)',
            'المنصات': 'Android',
            'السعر / الترخيص': 'مجاني، ترخيص مدفوع اختياري / مصدر متاح وغير تجاري',
            'الفرق الرئيسي': 'إضافة إملاء للوحات مفاتيح أندرويد بنماذج على الجهاز؛ لا نسخة لآيفون',
          },
          {
            'التطبيق': '[Dictate Keyboard](/ar/power-local-llm/dictate-keyboard-review)',
            'المنصات': 'Android',
            'السعر / الترخيص': 'مدفوع على Google Play / شيفرة Apache-2.0',
            'الفرق الرئيسي': 'مزوّد سحابي افتراضيًا ونماذج على الجهاز اختيارية',
          },
          {
            'التطبيق': '[VocaMac](/ar/power-local-llm/vocamac-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'المطوّر نفسه، إملاء لسطح المكتب بمحركات على الجهاز',
          },
          {
            'التطبيق': '[VocaLinux](/ar/power-local-llm/vocalinux-review)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'المطوّر نفسه، إملاء لسطح المكتب على لينكس',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل VocaPhone.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل VocaPhone دون اتصال؟',
            a: 'بحسب الموقع تُنزَّل النماذج مرة واحدة ثم تعمل دون اتصال. لم تختبر PromptQuorum التطبيق دون شبكة.',
          },
          {
            q: 'هل VocaPhone في App Store؟',
            a: 'ليس بعد. يقول الموقع إن تطبيق آيفون لا يملك نسخة في App Store؛ وهو متاح عبر نسخة TestFlight التجريبية العامة أو بناء من الشيفرة.',
          },
          {
            q: 'هل VocaPhone مفتوح المصدر؟',
            a: 'نعم، المستودع بترخيص AGPL-3.0، وهو ترخيص يشترط أيضًا أن تشارك النسخ المعدَّلة المقدَّمة كخدمة شبكية شيفرتها المصدرية.',
          },
          {
            q: 'من يطوّر VocaPhone؟',
            a: 'يذكر الموقع VocaHQ مطوّرًا وبريدًا إلكترونيًا؛ ولا يوجد عنوان شركة ولا بلد، لذلك لا يعرض الدليل علمًا.',
          },
          {
            q: 'ما أحدث إصدار من VocaPhone؟',
            a: 'نسخة أندرويد هي [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) الصادرة في 25 ديسمبر 2026؛ وبناء آيفون في إصدارات المستودع هو 1.0.47 من اليوم نفسه. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'VocaPhone لوحة مفاتيح صوتية مجانية سريعة التطوير، تنسخ الكلام على الهاتف بنماذج منزّلة بحسب مطوّرها ولا ترسل الصوت إلى أي مكان ما لم تضبط بوابتك الخاصة. في المقابل، نسخة آيفون تجريبية تنتهي كل 90 يومًا وتسجّل في تطبيق منفصل، وأحد بناءات أندرويد يحتاج صلاحية إمكانية الوصول، ولم يُختبر هنا أي قول عن الدقة أو الخصوصية. جرّب أولًا بناء أندرويد القياسي في حقل نص غير حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع VocaPhone](https://vocaphone.vocahq.com) — ملخص المنتج، جرى التحقق في 26 ديسمبر 2026.',
          '[صفحة خصوصية VocaPhone](https://vocaphone.vocahq.com/privacy/) — تدفق البيانات والإبلاغ عن الاستخدام.',
          '[VocaPhone على GitHub](https://github.com/VocaHQ/vocaphone) — README وترخيص AGPL-3.0 والمشكلات المفتوحة.',
          '[إصدار أندرويد 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — ملاحظات الإصدار وقائمة الملفات.',
          '[VocaHQ](https://vocahq.com) — عائلة تطبيقات المطوّر.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review) — إضافة إملاء لأندرويد بنماذج على الجهاز.',
          '[مراجعة Dictate Keyboard](/ar/power-local-llm/dictate-keyboard-review) — لوحة مفاتيح أندرويد بخيارات سحابية وعلى الجهاز.',
          '[مراجعة VocaMac](/ar/power-local-llm/vocamac-review) — شقيق VocaPhone على ماك.',
          '[مراجعة VocaLinux](/ar/power-local-llm/vocalinux-review) — الشقيق على لينكس.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'VocaPhone 评测：Android 语音键盘，iPhone 仍为测试版',
    seoTitle: 'VocaPhone：Android 语音键盘，iPhone 内测',
    intro: 'VocaPhone 是面向 Android 和 iPhone 的免费语音键盘，据开发方 VocaHQ 称，一次性下载模型后即可在手机上把语音转成文字。本评测基于 2026 年 12 月 26 日阅读的官网、隐私页面、README 和发布说明；PromptQuorum 未安装也未运行该应用。',
    metaDescription: 'VocaPhone 用已下载的模型在手机上听写。Android 需 13 或更高；iPhone 为 TestFlight 测试版，键盘无法自行录音。',
    twitterDescription: 'VocaPhone 用已下载的模型在手机上听写。Android 需 13 或更高；iPhone 为 TestFlight 测试版，键盘无法自行录音。',
    audience: '想要一款在设备上转写的免费语音键盘，并想了解 Android 和 iPhone 版本目前能做什么、不能做什么的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'VocaPhone 评测',
      'VocaPhone Android',
      'VocaPhone iPhone',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      'Android 离线语音键盘',
      '设备端听写键盘',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone（Android 版 0.2.12，2026 年 12 月 25 日发布）是一款免费开源的语音键盘，默认在手机上运行语音识别；iPhone 版仍是公开的 TestFlight 测试版。** 此处描述的所有行为均为项目自身的说法。',
    quickAnswerTop: {
      zh: {
        question: 'VocaPhone 在 iPhone 上可以直接用吗？',
        answer: '只能作为测试版使用。官网称 iPhone 应用尚无 App Store 版本；你可以加入公开的 TestFlight 测试（需 iOS 17 或更高），或从源码自行构建。据 README，TestFlight 构建 90 天后过期，测试名额有上限。',
        bullets: [
          'Android 13 或更高：Google Play、F-Droid，或 GitHub 上的已签名 APK。',
          '据开发方称，语音模型下载一次后即可离线运行。',
          '无需账号、无订阅；代码采用 AGPL-3.0。',
          '据隐私页面，只有当你设置自己的 VocaGateway 时，音频才会离开手机。',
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
        label: '安装 VocaPhone 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'VocaPhone 是什么？',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhone 是一款免费听写键盘，语音识别模型在手机上运行，提供 Android 版和 iPhone 测试版。',
          },
          {
            type: 'plain-terms',
            text: '把它装成键盘，下载一次语音模型，点按麦克风，据开发方称，文字就会出现在光标所在位置。',
          },
        ],
        items: [
          '维护情况：Android 0.2.12 与一个 iOS 构建均于 2026 年 12 月 25 日发布，仓库当天也有提交；无停止维护警告。',
          'Android：Android 13 或更高，可通过 Google Play、F-Droid 或已签名 APK 获取。',
          'iPhone：iOS 17 或更高，通过 TestFlight 测试版或源码构建获取；没有 App Store 版本。',
          '模型：官网称 iPhone 有 16 个模型、Android 有 13 个，其中包括 Whisper、Parakeet、Qwen3-ASR 和 SenseVoice。',
          '依据：2026 年 12 月 26 日阅读的官网、隐私页面、README 和发布说明，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 VocaPhone。下文关于准确度、速度和隐私的说法均来自开发方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 VocaPhone 之前',
        content: '**iPhone 版是测试版，其键盘本身无法使用麦克风；某个 Android 构建还需要无障碍权限，请先确认你要用哪个构建。**',
        items: [
          '官网没有突出的信息：据 [README](https://github.com/VocaHQ/vocaphone)，TestFlight 构建 90 天后过期，测试名额有上限，且 iOS 键盘无法录音，因此录音在主应用中进行。',
          '已知问题：GitHub 上未关闭的用户报告包括[屏幕熄灭时听写内容丢失](https://github.com/VocaHQ/vocaphone/issues/403)，以及[悬浮麦克风的文字无法插入 WhatsApp](https://github.com/VocaHQ/vocaphone/issues/476)；二者在 2026 年 12 月 26 日仍未关闭，且未经证实。',
          '注意：单独的 VocaPhoneX 构建通过无障碍服务听写，有一条未关闭的用户报告称授权后某[银行应用仍被阻止使用](https://github.com/VocaHQ/vocaphone/issues/525)；README 建议想用键盘的人安装标准 APK。',
          '替代方案：Android 上有 [FUTO Voice Input](/zh/power-local-llm/futo-voice-input-review) 和 [Dictate Keyboard](/zh/power-local-llm/dictate-keyboard-review)，Mac 上有同一开发方的 [VocaMac](/zh/power-local-llm/vocamac-review)。',
          '本页补充的内容：平台限制、数据流向和未关闭的报告，集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 未安装也未测试 VocaPhone。',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'VocaPhone 是什么？',
        content: [
          '**VocaPhone 是 VocaHQ 旗下 Voca 语音转文字应用家族的手机成员，与 VocaMac、VocaLinux 和 VocaWin 并列。** 在 Android 上，它是需要听写时选用的普通系统键盘；在 iPhone 上，它由自定义键盘和一个主应用组成。两者都把转写结果插入光标处。',
          '代码以 [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) 的名义在 GitHub 上按 AGPL-3.0 发布，产品官网是 [vocaphone.vocahq.com](https://vocaphone.vocahq.com)。官网写明开发方为 VocaHQ，并提供邮箱联系方式，但未给出公司地址或国家。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**VocaPhone 免费；Android 有三种获取来源，iPhone 通过测试版或源码构建获取。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Android，Google Play',
            '获取方式': '[Google Play 上的 VocaPhone](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            '选项': 'Android，F-Droid',
            '获取方式': '[F-Droid 页面](https://f-droid.org/packages/com.vocahq.vocaphone/)（从源码构建，仅含 Whisper 模型）',
          },
          {
            '选项': 'Android，APK',
            '获取方式': '带校验文件的[版本 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)',
          },
          {
            '选项': 'iPhone，测试版',
            '获取方式': '[TestFlight 测试版](https://testflight.apple.com/join/wd85wQ3W)（iOS 17 或更高）',
          },
          {
            '选项': 'iPhone，源码',
            '获取方式': '用 Xcode 构建；见 [iPhone 指南](https://vocaphone.vocahq.com/iphone/)',
          },
          {
            '选项': '官网',
            '获取方式': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            '选项': '隐私页面',
            '获取方式': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: '评测版本：Android 0.2.12，据 GitHub 发布页于 2026 年 12 月 25 日发布，是核查时最新的上游更新。据资源列表，主 APK 约 73 MB；模型需另行下载。PromptQuorum 未下载或运行任何构建。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源未公布最低内存或存储要求；所需配置主要取决于你下载的语音模型。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'Android',
            '来源所述': 'Android 13 或更高',
          },
          {
            '项目': 'iPhone',
            '来源所述': 'iOS 17 或更高；源码构建需要 Mac、Xcode 和签名团队',
          },
          {
            '项目': '模型',
            '来源所述': '在应用内下载一次；iPhone 16 个，Android 13 个',
          },
          {
            '项目': '语言',
            '来源所述': '54 种转写语言加自动检测（README）；视模型而定',
          },
          {
            '项目': '权限',
            '来源所述': '麦克风；iPhone 上键盘还需完全访问权限（README）',
          },
          {
            '项目': '网关',
            '来源所述': '可选的自托管 VocaGateway，运行于 macOS、Linux 或 Docker',
          },
        ],
        note: '未公布最低硬件要求，因此在你的手机上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网或 README，均未经测试。**',
        ],
        items: [
          '**光标处听写。** 键盘把转写结果插入你正在使用的输入框。',
          '**设备端模型。** 下载模型后，听写无需网关；官网列出 Whisper、Parakeet、Qwen3-ASR 和 SenseVoice。',
          '**清理。** 据 README，口头禅、重新开头和重复会在手机上被去除；一个 28 MB 的可选英语语法模型默认关闭。',
          '**写作风格与更正。** 据 README 有四种写作风格，还有语音标点（默认关闭）和语音更正。',
          '**可选翻译。** 在有对应训练模型的情况下可在设备上翻译，例如 Canary 支持英、德、西、法之间互译。',
          '**可选网关。** 用于更大模型的自托管 [VocaGateway](https://github.com/VocaHQ/vocagateway)；README 说明这条路径是自托管而非设备端。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据官网，音频和语音识别默认留在手机上，VocaHQ 从不接收你的语音。** 成功的录音在文字保存后删除；失败的录音在 Android 上按你选择的时长（1、6 或 24 小时）保留以便重试。',
          '[隐私页面](https://vocaphone.vocahq.com/privacy/)称 Android 键盘会读取光标前最多 200 个字符和后 8 个字符，但不会在密码、PIN 或私密字段中读取；而 README 称它不读取周围字段内容。PromptQuorum 未能厘清这一差异。Play 版的使用情况上报为可选且默认关闭，F-Droid 版已编译去除。设置网关后，音频会发送到该网关。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发方的说法，不是审计结果。PromptQuorum 未深入阅读源代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**Android 用户**：想要能离线听写的免费键盘，并能接受测试阶段的项目。',
          '**自有服务器的用户**：想为更大模型使用可选网关。',
          '**熟悉 TestFlight 的 iPhone 用户**：能接受构建 90 天过期。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 项目未公布基准测试，PromptQuorum 也未进行听写。',
          '**隐私说法。** 录音删除、设备端处理的说法以及读取光标附近文字，均未对照代码或网络流量核实。',
          '**硬件需求。** 未公布最低内存或存储要求。',
          '**iPhone 体验。** 未安装测试版；录音时的应用切换流程仅依据 README 描述。',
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
            '应用': '[FUTO Voice Input](/zh/power-local-llm/futo-voice-input-review)',
            '平台': 'Android',
            '价格 / 许可证': '免费，可选付费许可 / 源码可见，非商用',
            '主要区别': '为 Android 键盘提供设备端听写的附加组件；无 iPhone 版',
          },
          {
            '应用': '[Dictate Keyboard](/zh/power-local-llm/dictate-keyboard-review)',
            '平台': 'Android',
            '价格 / 许可证': 'Google Play 付费 / 源码 Apache-2.0',
            '主要区别': '默认使用云服务商，设备端模型可选',
          },
          {
            '应用': '[VocaMac](/zh/power-local-llm/vocamac-review)',
            '平台': 'Mac',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '同一开发方，使用设备端引擎的桌面听写',
          },
          {
            '应用': '[VocaLinux](/zh/power-local-llm/vocalinux-review)',
            '平台': 'Linux',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '同一开发方，面向 Linux 的桌面听写',
          },
        ],
        note: '竞品信息经常变化；请在各应用页面确认当前价格、许可证和平台。均未与 VocaPhone 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'VocaPhone 可以离线使用吗？',
            a: '据官网，模型下载一次后即可离线运行。PromptQuorum 未在断网情况下测试过 VocaPhone。',
          },
          {
            q: 'VocaPhone 在 App Store 上吗？',
            a: '还没有。官网称 iPhone 应用尚无 App Store 版本，可通过公开的 TestFlight 测试版或源码构建使用。',
          },
          {
            q: 'VocaPhone 是开源的吗？',
            a: '是的，仓库采用 AGPL-3.0 许可证，该许可证还要求作为网络服务提供的修改版公开其源代码。',
          },
          {
            q: 'VocaPhone 是谁开发的？',
            a: '官网写明开发方为 VocaHQ，并提供一个邮箱；未给出公司地址或国家，因此目录不显示国旗。',
          },
          {
            q: 'VocaPhone 的最新版本是什么？',
            a: 'Android 版为 [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)，2026 年 12 月 25 日发布；仓库发布中的 iPhone 构建是同一天的 1.0.47。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'VocaPhone 是一款更新很快的免费语音键盘，据开发方称，它用下载的模型在手机上转写，除非你设置自己的网关，否则不会把音频发往任何地方。不足在于：iPhone 版是每 90 天过期、在单独应用中录音的测试版，某个 Android 构建需要无障碍权限，而它关于准确度和隐私的说法此处均未测试。建议先在不涉及敏感内容的输入框里试用标准 Android 构建。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[VocaPhone 官网](https://vocaphone.vocahq.com) — 产品概述，核查于 2026 年 12 月 26 日。',
          '[VocaPhone 隐私页面](https://vocaphone.vocahq.com/privacy/) — 数据流向与使用情况上报。',
          '[GitHub 上的 VocaPhone](https://github.com/VocaHQ/vocaphone) — README、AGPL-3.0 许可证和未关闭的 issue。',
          '[Android 版本 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — 发布说明和资源列表。',
          '[VocaHQ](https://vocahq.com) — 开发方的应用家族。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[FUTO Voice Input 评测](/zh/power-local-llm/futo-voice-input-review) — 带设备端模型的 Android 听写附加组件。',
          '[Dictate Keyboard 评测](/zh/power-local-llm/dictate-keyboard-review) — 同时提供云端和设备端选项的 Android 键盘。',
          '[VocaMac 评测](/zh/power-local-llm/vocamac-review) — VocaPhone 的 Mac 版兄弟应用。',
          '[VocaLinux 评测](/zh/power-local-llm/vocalinux-review) — Linux 版兄弟应用。',
          '[本地 AI 应用目录](/zh/directory)',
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
    title: 'VocaPhone 리뷰: Android 음성 키보드, iPhone은 아직 베타',
    seoTitle: 'VocaPhone: Android 음성 키보드, iPhone은 베타',
    intro: 'VocaPhone은 개발사 VocaHQ에 따르면 모델을 한 번 내려받은 뒤 휴대폰 안에서 음성을 텍스트로 바꿔 주는 Android·iPhone용 무료 음성 키보드입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 개인정보 페이지, README, 릴리스 노트를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'VocaPhone은 내려받은 모델로 휴대폰에서 받아쓰기합니다. Android 13 이상, iPhone은 TestFlight 베타이며 키보드 단독 녹음은 불가합니다.',
    twitterDescription: 'VocaPhone은 내려받은 모델로 휴대폰에서 받아쓰기합니다. Android 13 이상, iPhone은 TestFlight 베타이며 키보드 단독 녹음은 불가합니다.',
    audience: '기기 안에서 변환하는 무료 음성 키보드를 찾으며, Android와 iPhone 버전이 지금 무엇을 할 수 있고 없는지 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'VocaPhone review',
    targetKeywords: [
      'VocaPhone 리뷰',
      'VocaPhone Android',
      'VocaPhone iPhone',
      'VocaPhone TestFlight',
      'VocaHQ VocaPhone',
      '오프라인 음성 키보드 Android',
      '기기 내 받아쓰기 키보드',
    ],
    current_hardware_mentioned: [
      'Android phone',
      'iPhone',
      'Mac',
    ],
    leadAnswerBlock: '**VocaPhone(Android 버전 0.2.12, 2026년 12월 25일 공개)은 기본적으로 휴대폰 안에서 음성 인식을 실행하는 무료 오픈소스 음성 키보드이며, iPhone 버전은 아직 공개 TestFlight 베타입니다.** 여기에 적은 동작은 모두 프로젝트 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'VocaPhone을 iPhone에서 바로 쓸 수 있습니까?',
        answer: '베타로만 가능합니다. 공식 사이트에 따르면 iPhone 앱은 아직 App Store에 출시되지 않았으며, 공개 TestFlight 베타(iOS 17 이상)에 참여하거나 소스에서 직접 빌드해야 합니다. README에 따르면 TestFlight 빌드는 90일 후 만료되고 베타에는 테스터 수 제한이 있습니다.',
        bullets: [
          'Android 13 이상: Google Play, F-Droid 또는 GitHub의 서명된 APK.',
          '음성 모델은 한 번 내려받으면 오프라인에서 실행된다고 개발사는 설명합니다.',
          '계정과 구독이 없으며 코드는 AGPL-3.0입니다.',
          '개인정보 페이지에 따르면 자체 VocaGateway를 설정한 경우에만 음성이 휴대폰 밖으로 나갑니다.',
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
        label: 'VocaPhone을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'VocaPhone이란?',
        anchor: 'what-is-vocaphone',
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
            text: 'VocaPhone은 음성 인식 모델이 휴대폰에서 실행되는 무료 받아쓰기 키보드로, Android 버전과 iPhone 베타가 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '키보드로 설치하고 음성 모델을 한 번 내려받은 뒤 마이크를 누르면, 개발사 설명에 따라 커서 위치에 텍스트가 입력됩니다.',
          },
        ],
        items: [
          '유지보수: Android 0.2.12와 iOS 빌드가 모두 2026년 12월 25일에 공개되었고 저장소에도 같은 날 커밋이 있어, 방치된 프로젝트 경고는 해당되지 않습니다.',
          'Android: Android 13 이상, Google Play, F-Droid 또는 서명된 APK로 설치합니다.',
          'iPhone: iOS 17 이상, TestFlight 베타 또는 소스 빌드로 설치하며 App Store 버전은 없습니다.',
          '모델: 공식 사이트는 iPhone 16개, Android 13개 모델 중 Whisper, Parakeet, Qwen3-ASR, SenseVoice 등을 언급합니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 개인정보 페이지, README, 릴리스 노트이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 VocaPhone을 설치, 실행, 측정하지 않았습니다. 아래의 정확도, 속도, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'VocaPhone을 설치하기 전에',
        content: '**iPhone 버전은 키보드 자체가 마이크를 쓸 수 없는 베타이고, 일부 Android 빌드는 접근성 권한을 요구하므로 어떤 빌드를 쓸지 먼저 확인하십시오.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [README](https://github.com/VocaHQ/vocaphone)에 따르면 TestFlight 빌드는 90일 후 만료되고, 베타에는 테스터 수 제한이 있으며, iOS 키보드는 녹음할 수 없어 녹음은 본 앱에서 이뤄집니다.',
          '알려진 문제: GitHub에 열려 있는 사용자 보고에는 [화면이 꺼지면 받아쓰기가 사라지는 문제](https://github.com/VocaHQ/vocaphone/issues/403)와 [플로팅 마이크의 텍스트가 WhatsApp에 입력되지 않는 문제](https://github.com/VocaHQ/vocaphone/issues/476)가 있으며, 둘 다 2026년 12월 26일 기준 미해결이고 확인되지 않은 보고입니다.',
          '주의: 별도 빌드인 VocaPhoneX는 접근성 서비스를 통해 받아쓰기하며, 권한을 허용한 뒤 [은행 앱이 계속 차단되었다](https://github.com/VocaHQ/vocaphone/issues/525)는 미해결 사용자 보고가 있습니다. README는 키보드를 원하면 표준 APK를 설치하라고 안내합니다.',
          '대안: Android에서는 [FUTO Voice Input](/ko/power-local-llm/futo-voice-input-review)과 [Dictate Keyboard](/ko/power-local-llm/dictate-keyboard-review), Mac에서는 같은 개발사의 [VocaMac](/ko/power-local-llm/vocamac-review)이 있습니다.',
          '이 페이지가 더하는 것: 플랫폼 제약, 데이터 흐름, 미해결 보고를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 VocaPhone을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-vocaphone',
        title: 'VocaPhone이란?',
        content: [
          '**VocaPhone은 VocaHQ의 음성 텍스트 변환 앱 모음 Voca 패밀리의 휴대폰용 제품으로, VocaMac, VocaLinux, VocaWin과 나란히 있습니다.** Android에서는 받아쓰기하고 싶을 때 선택하는 일반 시스템 키보드이고, iPhone에서는 전용 키보드와 본 앱의 조합입니다. 둘 다 변환된 텍스트를 커서 위치에 삽입합니다.',
          '코드는 GitHub의 [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)에 AGPL-3.0으로 공개되어 있고, 제품 사이트는 [vocaphone.vocahq.com](https://vocaphone.vocahq.com)입니다. 사이트는 개발사로 VocaHQ와 이메일 연락처를 밝히지만 회사 주소나 국가는 적지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**VocaPhone은 무료이며, Android는 세 가지 경로로, iPhone은 베타 또는 소스 빌드로 받을 수 있습니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': 'Android, Google Play',
            '입수 방법': '[Google Play의 VocaPhone](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)',
          },
          {
            '옵션': 'Android, F-Droid',
            '입수 방법': '[F-Droid 페이지](https://f-droid.org/packages/com.vocahq.vocaphone/)(소스에서 빌드, Whisper 모델만)',
          },
          {
            '옵션': 'Android, APK',
            '입수 방법': '체크섬 파일이 포함된 [릴리스 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)',
          },
          {
            '옵션': 'iPhone, 베타',
            '입수 방법': '[TestFlight 베타](https://testflight.apple.com/join/wd85wQ3W)(iOS 17 이상)',
          },
          {
            '옵션': 'iPhone, 소스',
            '입수 방법': 'Xcode로 빌드, [iPhone 가이드](https://vocaphone.vocahq.com/iphone/) 참고',
          },
          {
            '옵션': '공식 사이트',
            '입수 방법': '[vocaphone.vocahq.com](https://vocaphone.vocahq.com)',
          },
          {
            '옵션': '개인정보 페이지',
            '입수 방법': '[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)',
          },
        ],
        note: '확인한 버전: Android 0.2.12로, GitHub 릴리스 페이지에 따르면 2026년 12월 25일에 공개되었으며 확인 시점의 최신 업스트림 업데이트입니다. 메인 APK는 자산 목록 기준 약 73MB이며 모델은 따로 내려받습니다. PromptQuorum은 어떤 빌드도 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 최소 RAM이나 저장 공간이 공개되어 있지 않으며, 필요한 사양은 주로 내려받는 음성 모델에 달려 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Android',
            '출처의 설명': 'Android 13 이상',
          },
          {
            '항목': 'iPhone',
            '출처의 설명': 'iOS 17 이상, 소스 빌드에는 Mac, Xcode, 서명 팀 필요',
          },
          {
            '항목': '모델',
            '출처의 설명': '앱 안에서 한 번 내려받음, iPhone 16개, Android 13개',
          },
          {
            '항목': '언어',
            '출처의 설명': '전사 54개 언어와 자동 선택(README), 모델에 따라 다름',
          },
          {
            '항목': '권한',
            '출처의 설명': '마이크, iPhone은 키보드 전체 접근 허용도 필요(README)',
          },
          {
            '항목': '게이트웨이',
            '출처의 설명': 'macOS, Linux, Docker에서 실행하는 선택형 자체 VocaGateway',
          },
        ],
        note: '최소 하드웨어 요건이 공개되어 있지 않아 사용 중인 휴대폰에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트나 README에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**커서 위치 받아쓰기.** 이미 쓰고 있는 입력란에 변환된 텍스트를 삽입합니다.',
          '**기기 내 모델.** 모델을 내려받으면 게이트웨이 없이 받아쓰기할 수 있으며, 공식 사이트는 Whisper, Parakeet, Qwen3-ASR, SenseVoice를 언급합니다.',
          '**정리.** README에 따르면 군말, 말 바꿈, 반복은 휴대폰에서 제거되며, 28MB짜리 선택형 영어 문법 모델은 기본적으로 꺼져 있습니다.',
          '**문체와 정정.** README 기준 문체 4가지, 음성 문장부호(기본 꺼짐), 음성 정정을 지원합니다.',
          '**선택형 번역.** 해당 번역용으로 학습된 모델이 있는 경우 기기 안에서 번역하며, 예로 Canary는 영어, 독일어, 스페인어, 프랑스어 사이를 지원합니다.',
          '**선택형 게이트웨이.** 더 큰 모델을 위한 자체 호스팅 [VocaGateway](https://github.com/VocaHQ/vocagateway)이며, README는 이 경로가 기기 내가 아니라 자체 호스팅이라고 밝힙니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**공식 사이트에 따르면 음성과 음성 인식은 기본적으로 휴대폰 안에 머물며 VocaHQ는 사용자의 음성을 받지 않습니다.** 성공한 녹음은 텍스트가 저장된 뒤 삭제되고, 실패한 녹음은 Android에서 선택한 시간(1, 6, 24시간) 동안 재시도용으로 보관됩니다.',
          '[개인정보 페이지](https://vocaphone.vocahq.com/privacy/)는 Android 키보드가 커서 앞 최대 200자와 뒤 8자를 읽되 비밀번호, PIN, 비공개 필드에서는 읽지 않는다고 설명하는 반면, README는 주변 필드 내용을 읽지 않는다고 적고 있으며, PromptQuorum은 이 차이를 해소하지 못했습니다. Play 빌드의 사용 현황 보고는 선택 사항이며 기본적으로 꺼져 있고 F-Droid 빌드에는 포함되지 않습니다. 게이트웨이를 설정하면 음성이 해당 게이트웨이로 전송됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽거나 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Android 사용자**로 오프라인 받아쓰기가 되는 무료 키보드를 원하고 베타 단계 프로젝트를 감수할 수 있는 분.',
          '**자체 서버를 운영하는 분**으로 더 큰 모델을 위해 선택형 게이트웨이를 쓰고 싶은 분.',
          '**TestFlight에 익숙한 iPhone 사용자**로 90일마다 빌드가 만료되는 점을 받아들일 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 프로젝트는 벤치마크를 공개하지 않았고 PromptQuorum도 받아쓰기를 시험하지 않았습니다.',
          '**개인정보 관련 설명.** 녹음 삭제, 기기 내 처리 주장, 커서 주변 텍스트 읽기는 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**하드웨어 요구 사항.** 최소 RAM이나 저장 공간은 공개되어 있지 않습니다.',
          '**iPhone 사용 경험.** 베타를 설치하지 않았으므로 녹음을 위한 앱 전환은 README 기준으로만 설명했습니다.',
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
            '앱': '[FUTO Voice Input](/ko/power-local-llm/futo-voice-input-review)',
            '플랫폼': 'Android',
            '가격 / 라이선스': '무료, 선택형 유료 라이선스 / 소스 공개, 비상업용',
            '핵심 차이': '기기 내 모델을 쓰는 Android 키보드용 받아쓰기 추가 앱, iPhone 버전 없음',
          },
          {
            '앱': '[Dictate Keyboard](/ko/power-local-llm/dictate-keyboard-review)',
            '플랫폼': 'Android',
            '가격 / 라이선스': 'Google Play 유료 / 소스는 Apache-2.0',
            '핵심 차이': '기본은 클라우드 제공업체, 기기 내 모델은 선택',
          },
          {
            '앱': '[VocaMac](/ko/power-local-llm/vocamac-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '같은 개발사, 기기 내 엔진을 쓰는 데스크톱 받아쓰기',
          },
          {
            '앱': '[VocaLinux](/ko/power-local-llm/vocalinux-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '같은 개발사, Linux용 데스크톱 받아쓰기',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱의 공식 페이지에서 가격, 라이선스, 플랫폼을 확인하십시오. VocaPhone과 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'VocaPhone은 오프라인에서 작동합니까?',
            a: '공식 사이트에 따르면 모델을 한 번 내려받으면 오프라인에서 실행됩니다. PromptQuorum은 네트워크를 끈 상태로 시험하지 않았습니다.',
          },
          {
            q: 'VocaPhone은 App Store에 있습니까?',
            a: '아직 없습니다. 공식 사이트에 따르면 iPhone 앱에는 App Store 버전이 없으며 공개 TestFlight 베타 또는 소스 빌드로 사용할 수 있습니다.',
          },
          {
            q: 'VocaPhone은 오픈소스입니까?',
            a: '네, 저장소는 AGPL-3.0이며, 이 라이선스는 네트워크 서비스로 제공되는 수정본도 소스를 공개하도록 요구합니다.',
          },
          {
            q: 'VocaPhone은 누가 만듭니까?',
            a: '공식 사이트는 개발사로 VocaHQ와 이메일 주소를 밝히지만 회사 주소나 국가는 없어서 디렉터리에는 국기를 표시하지 않았습니다.',
          },
          {
            q: 'VocaPhone의 최신 버전은 무엇입니까?',
            a: 'Android 버전은 2026년 12월 25일에 공개된 [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)이며, 저장소 릴리스의 iPhone 빌드는 같은 날의 1.0.47입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'VocaPhone은 업데이트가 빠른 무료 음성 키보드로, 개발사에 따르면 내려받은 모델로 휴대폰에서 변환하며 자체 게이트웨이를 설정하지 않는 한 음성을 어디로도 보내지 않습니다. 반면 iPhone 버전은 90일마다 만료되고 별도 앱에서 녹음하는 베타이며, 일부 Android 빌드는 접근성 권한을 요구하고, 정확도나 개인정보 관련 주장은 여기서 검증하지 않았습니다. 먼저 표준 Android 빌드를 민감하지 않은 입력란에서 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[VocaPhone 공식 사이트](https://vocaphone.vocahq.com) — 제품 개요, 2026년 12월 26일 확인.',
          '[VocaPhone 개인정보 페이지](https://vocaphone.vocahq.com/privacy/) — 데이터 흐름과 사용 현황 보고.',
          '[GitHub의 VocaPhone](https://github.com/VocaHQ/vocaphone) — README, AGPL-3.0 라이선스, 미해결 이슈.',
          '[Android 릴리스 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — 릴리스 노트와 자산 목록.',
          '[VocaHQ](https://vocahq.com) — 개발사의 앱 패밀리.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[FUTO Voice Input 리뷰](/ko/power-local-llm/futo-voice-input-review) — 기기 내 모델을 쓰는 Android 받아쓰기 추가 앱.',
          '[Dictate Keyboard 리뷰](/ko/power-local-llm/dictate-keyboard-review) — 클라우드와 기기 내 옵션을 갖춘 Android 키보드.',
          '[VocaMac 리뷰](/ko/power-local-llm/vocamac-review) — VocaPhone의 Mac용 형제 앱.',
          '[VocaLinux 리뷰](/ko/power-local-llm/vocalinux-review) — Linux용 형제 앱.',
          '[로컬 AI 앱 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
