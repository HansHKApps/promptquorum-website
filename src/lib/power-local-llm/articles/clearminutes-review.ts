// Clearminutes Review: free limit versus Pro, platforms and data flow (FeatureAppPost)
// Slug: clearminutes-review
// Companion to: whisper-notes-review, meetily-review, minutes-review
// Sources (all read 2026-12-26, no hands-on testing): clearminutes.app (home; robots.txt allows all; /privacy last updated 2026-10-18), the App Store
// page and iTunes lookup for id6795281589 (v2.1.0, currentVersionReleaseDate 2026-12-23, first release 2026-09-04, free, minimum iOS 18.0, 610 MB;
// in-app purchases Pro $4.99 monthly / $39.99 annual, US store). The website says iOS 17 and lists desktop prices in GBP: both stated as differing sources.
// Privacy policy: operator DevBytesUK, trading name of an individual based in the UK, ICO named -> HQ GB.
// Prices are vendor-billed (Apple in USD, website in GBP), so de/fr/es/pt/ja/ko keep them with the canonical fallback note. geo-translation: APPLIED (8 locales).
// ja/ko local example: none found (App Store listing is English only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://clearminutes.app',
    nugget: {
      angle: 'free limit and what needs Pro',
      fact: 'The free plan allows 5 AI summaries a month; unlimited summaries, custom prompts and pairing a phone with a desktop need Pro (pairing on both ends).',
      sourceUrl: 'https://clearminutes.app',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Clearminutes Limits: 5 Free Summaries a Month, Then Pro',
    seoTitle: 'Clearminutes Review: Free Limits and What Pro Adds',
    intro: 'Clearminutes is a meeting recorder for iPhone, Mac and Windows that, per its maker, transcribes and summarizes on the device without a meeting bot. This review reflects its website, privacy policy and App Store data read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Clearminutes records and summarizes meetings on the device, but the free plan stops at 5 AI summaries a month. Pro pricing, platforms and data flow.',
    twitterDescription: 'Clearminutes records and summarizes meetings on the device, but the free plan stops at 5 AI summaries a month. Pro pricing, platforms and data flow.',
    audience: 'People who record meetings, lectures or voice notes and want to know what Clearminutes does for free, what needs Pro, which devices it runs on, what leaves the device and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Clearminutes review',
    targetKeywords: [
      'clearminutes review',
      'clearminutes pricing',
      'clearminutes free plan',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      'private meeting recorder local ai',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes (version 2.1.0, updated on 23 December 2026) is a free-to-download meeting recorder for iPhone, with Mac and Windows apps per its website, whose free plan includes 5 AI summaries a month.** Unlimited summaries, custom prompts and phone-to-computer pairing need Pro, and every privacy and on-device behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'What does Clearminutes cost?',
        answer: 'The app is free and the free plan gives unlimited local transcription and 5 AI summaries a month. On the US App Store Pro is $4.99 a month or $39.99 a year; the website lists desktop Pro at £12 a month, £108 a year or £249 once.',
        bullets: [
          'Transcription and summaries run on the device, per the maker; there is no meeting bot and no account is needed.',
          'The App Store lists iOS 18.0 or later; the website says iOS 17 or later, so the sources differ.',
          'Mac builds need Apple Silicon and macOS 14.2 or later; Windows needs Windows 10, 64-bit.',
          'Transcription languages listed on the website: English, Spanish, French, German, Portuguese and Japanese.',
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
        label: 'Before You Install Clearminutes',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Clearminutes?',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutes is a meeting recorder that transcribes and summarizes with local AI on an iPhone, Mac or Windows PC.',
          },
          {
            type: 'plain-terms',
            text: 'You press record, it writes a transcript on the device and, per the maker, a summary with decisions and action items, and the free plan caps summaries at 5 a month.',
          },
        ],
        items: [
          'Maintenance: version 2.1.0 was updated on 23 December 2026 and the app first appeared on 4 September 2026, so no stale-project warning applies.',
          'Cost: free with 5 AI summaries a month; Pro is a subscription, and the website also lists a lifetime desktop price.',
          'Platforms: iPhone and iPad on the App Store; Mac (Apple Silicon) and Windows per the website; Linux is listed as coming soon.',
          'Maker: DevBytesUK, which the privacy policy calls a trading name of an individual based in the UK.',
          'Basis: the website, privacy policy and App Store data read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Clearminutes. Speed, accuracy and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Clearminutes',
        content: '**The free plan stops at 5 AI summaries a month, and pairing a phone with a desktop needs Pro on both devices, so check what you need before you rely on it.**',
        items: [
          'What the store page does not lead with: per the [website](https://clearminutes.app), Pro adds unlimited summaries, speaker identification on desktop, audio file import and auto call detection, and pairing an iPhone with a computer needs Pro on both ends.',
          'Known limits: the maker says accuracy varies with audio quality, accents and background noise, and speaker identification works best with a few distinct voices. The App Store listing is in English only and the app is about 610 MB.',
          'Be careful: per the [privacy policy](https://clearminutes.app/privacy), audio can optionally go to your own paired computer, Cloudflare relays encrypted bytes when a direct link fails, and an iCloud text archive and cloud AI keys are optional. Recording others may need their consent; that is your responsibility.',
          'Alternatives: [Whisper Notes](/power-local-llm/whisper-notes-review), [Meetily](/power-local-llm/meetily-review) or [Minutes](/power-local-llm/minutes-review).',
          'What this page adds: free limit versus Pro, device requirements and data flow in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Clearminutes.',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'What Is Clearminutes?',
        content: [
          '**Clearminutes is a private meeting recorder whose maker says audio is never uploaded and that transcribes and summarizes on your own device, with no bot joining the call.** Per the App Store description it records from the lock screen, Control Center or Action Button, labels speakers, searches the spoken words and exports SRT, VTT or plain text; an Apple Watch app, Siri and Shortcuts are included.',
          'The privacy policy names WhisperKit, Parakeet or Apple Speech for on-device transcription, and the store text says summaries are written by Apple Intelligence or a downloaded on-device model. The website adds desktop apps with a choice of local summary models and, on Pro, an optional own Ollama server or cloud keys. The operator is DevBytesUK, a trading name of an individual developer.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The iPhone app is installed from the App Store; the website links Mac and Windows downloads.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[Clearminutes: Local AI Notes on the App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            Option: 'Mac (Apple Silicon) and Windows',
            'How to get it': '[clearminutes.app](https://clearminutes.app) download section',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            Option: 'Free plan',
            'How to get it': 'Unlimited local transcription and 5 AI summaries a month',
          },
          {
            Option: 'Pro, iOS',
            'How to get it': '$4.99 a month or $39.99 a year on the US App Store',
          },
          {
            Option: 'Pro, desktop',
            'How to get it': '£12 a month, £108 a year or £249 once per the website',
          },
        ],
        note: 'Version reviewed: 2.1.0, updated on 23 December 2026 per the App Store data, which is the latest upstream update at the time of checking. The App Store release notes say the desktop app is released separately. Prices are the vendors’ own, Apple-billed in US dollars and the website in pounds sterling; PromptQuorum did not install the apps.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The App Store and the website give different minimum iOS versions, and the Mac app needs Apple Silicon.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS or iPadOS 18.0 or later per the App Store; iOS 17 or later per the website',
          },
          {
            Item: 'Apple Watch',
            'What the sources say': 'watchOS 10.0 or later per the App Store',
          },
          {
            Item: 'Mac app',
            'What the sources say': 'Apple Silicon (M1 or later), macOS 14.2 or later per the website; Intel Macs unsupported',
          },
          {
            Item: 'Windows app',
            'What the sources say': 'Windows 10 or later, 64-bit, per the website',
          },
          {
            Item: 'Storage',
            'What the sources say': 'The iPhone app is about 610 MB',
          },
          {
            Item: 'Account',
            'What the sources say': 'None needed for the free plan',
          },
        ],
        note: 'No memory requirement or speed figure is published, so how it performs on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, the privacy policy or the App Store listing; none has been tested.**',
        ],
        items: [
          '**Recording.** Record from the lock screen, Control Center or Action Button, with crash recovery of the saved transcript.',
          '**Transcription and speakers.** On-device transcription with speaker labels you can rename or merge, and search over the spoken words.',
          '**Summaries.** Key decisions and action items; 5 a month free, unlimited, custom prompts and templates on Pro.',
          '**Export.** SRT, VTT or plain text, with or without timestamps and speaker names.',
          '**Desktop and pairing.** Mac and Windows apps, and an optional encrypted transfer of audio from the iPhone to your own computer.',
          '**Extras.** Custom dictionary, filler-word removal, Apple Watch app, Siri and Shortcuts.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, audio is processed on the device and never uploaded to the service, and free users give no personal data and need no registration.** Pro on desktop collects an email address, subscription status and a hash of the machine ID; on iOS an account is created only if you opt in to account linking.',
          'The policy, last updated 18 October 2026, lists optional connections: an encrypted transfer to your paired computer, a Cloudflare relay of encrypted bytes when a direct link fails, and an iCloud archive of transcripts and summaries, never audio, that is off by default. iOS analytics are sent only if you opt in, desktop analytics can be switched off in Settings, and the website uses PostHog with cookie consent. The policy is framed around UK data protection law and names the ICO for complaints.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic, and the policy does not say where downloadable models come from.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who record meetings or lectures** and want a transcript and summary without a bot joining the call.',
          '**iPhone users who also work on a Mac or Windows PC** and can accept Pro for phone-to-computer pairing.',
          '**Privacy-minded users** who accept the maker’s own statements about on-device processing.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The maker publishes no benchmark and PromptQuorum ran no recordings.',
          '**On-device claims.** “Audio never uploaded” was not checked against the code or network traffic.',
          '**Minimum iOS version.** The App Store says 18.0 and the website says 17; the lower figure is unconfirmed.',
          '**Track record.** The app is under four months old, run by one individual, and the store shows 5.0 from only 2 ratings.',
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
            'Key difference': 'Offline speech-to-text with speaker labels and no cloud',
          },
          {
            App: '[Meetily](/power-local-llm/meetily-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free community edition / MIT',
            'Key difference': 'Open-source local meeting assistant with Ollama summaries',
          },
          {
            App: '[Minutes](/power-local-llm/minutes-review)',
            Platforms: 'Mac, Windows, Linux CLI',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source recorder that saves meetings as Markdown files for MCP clients',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Clearminutes.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Clearminutes free?',
            a: 'The app is free to download and the free plan allows 5 AI summaries a month; Pro is a subscription, with a 2-week free trial on the annual plan per the App Store.',
          },
          {
            q: 'Does Clearminutes work offline?',
            a: 'The maker says everything runs on the device with no internet needed. PromptQuorum has not tested it with the network off.',
          },
          {
            q: 'Does it work on Mac and Windows?',
            a: 'The website lists desktop apps for Apple Silicon Macs and Windows 10 or later, and Linux as coming soon. The App Store listing covers iPhone and iPad.',
          },
          {
            q: 'Who makes Clearminutes?',
            a: 'The privacy policy names DevBytesUK, a trading name of an individual based in the UK, with no postal address.',
          },
          {
            q: 'What is the latest version of Clearminutes?',
            a: 'The App Store lists [version 2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589), updated on 23 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Clearminutes is a young meeting recorder that, per its maker, transcribes and summarizes on an iPhone, Mac or Windows PC without a bot and with optional paired-computer transfer. Against that, the free plan stops at 5 AI summaries a month, phone-to-computer pairing needs Pro on both sides, the minimum iOS version differs between sources, it lists six transcription languages and a single individual runs it, and none of its privacy or accuracy claims was tested here. Try the free plan on a non-sensitive recording before paying.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Clearminutes website](https://clearminutes.app) — platforms, plans and models, checked 26 December 2026.',
          '[Clearminutes privacy policy](https://clearminutes.app/privacy) — last updated 18 October 2026.',
          '[Clearminutes on the App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — version 2.1.0, free, in-app purchases, compatibility.',
          '[App Store lookup data](https://itunes.apple.com/lookup?id=6795281589) — update date 23 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — a paid offline speech-to-text app for iPhone and Mac.',
          '[Meetily Review](/power-local-llm/meetily-review) — an open-source local meeting assistant.',
          '[Minutes Review](/power-local-llm/minutes-review) — an open-source meeting recorder that saves Markdown files.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Clearminutes Limits: 5 Free Summaries a Month, Then Pro',
      description: 'Clearminutes review: private meeting recorder for iPhone, Mac and Windows with on-device transcription and summaries. Free limit, Pro, platforms, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/clearminutes-review',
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
        audienceType: 'People evaluating a meeting recorder that runs on the device',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Clearminutes',
          url: 'https://clearminutes.app',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'iOS, macOS, Windows',
          softwareVersion: '2.1.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/clearminutes-review',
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
          name: 'Clearminutes Review',
          item: 'https://www.promptquorum.com/power-local-llm/clearminutes-review',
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
    title: 'Clearminutes: 5 kostenlose Zusammenfassungen im Monat, dann Pro',
    seoTitle: 'Clearminutes-Rezension: Gratis-Grenzen und Pro-Umfang',
    intro: 'Clearminutes ist ein Meeting-Rekorder für iPhone, Mac und Windows, der laut Hersteller auf dem Gerät und ohne Meeting-Bot transkribiert und zusammenfasst. Diese Rezension gibt Website, Datenschutzerklärung und App-Store-Daten wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Clearminutes fasst Meetings auf dem Gerät zusammen, doch der Gratis-Tarif endet bei 5 KI-Zusammenfassungen im Monat. Pro, Plattformen, Datenfluss.',
    twitterDescription: 'Clearminutes fasst Meetings auf dem Gerät zusammen, doch der Gratis-Tarif endet bei 5 KI-Zusammenfassungen im Monat. Pro, Plattformen, Datenfluss.',
    audience: 'Menschen, die Meetings, Vorlesungen oder Sprachnotizen aufnehmen und wissen möchten, was Clearminutes gratis leistet, was Pro braucht, auf welchen Geräten es läuft, was das Gerät verlässt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Clearminutes Rezension',
    targetKeywords: [
      'clearminutes rezension',
      'clearminutes preise',
      'clearminutes kostenlos',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      'privater meeting rekorder lokale ki',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes (Version 2.1.0, aktualisiert am 23. Dezember 2026) ist ein kostenlos ladbarer Meeting-Rekorder für das iPhone, laut Website mit Mac- und Windows-Apps, dessen Gratis-Tarif 5 KI-Zusammenfassungen im Monat enthält.** Unbegrenzte Zusammenfassungen, eigene Prompts und die Kopplung von Telefon und Computer brauchen Pro, und alle hier beschriebenen Datenschutz- und On-Device-Angaben sind Aussagen des Herstellers selbst.',
    quickAnswerTop: {
      de: {
        question: 'Was kostet Clearminutes?',
        answer: 'Die App ist kostenlos, und der Gratis-Tarif bietet unbegrenzte lokale Transkription und 5 KI-Zusammenfassungen im Monat. Im US-App-Store kostet Pro 4,99 $ im Monat oder 39,99 $ im Jahr; die Website nennt für Desktop-Pro 12 £ im Monat, 108 £ im Jahr oder einmalig 249 £.',
        bullets: [
          'Transkription und Zusammenfassungen laufen laut Hersteller auf dem Gerät; es gibt keinen Meeting-Bot und kein Konto ist nötig.',
          'Der App Store nennt iOS 18.0 oder neuer, die Website iOS 17 oder neuer; die Quellen weichen also ab.',
          'Mac-Versionen brauchen Apple Silicon und macOS 14.2 oder neuer; Windows braucht Windows 10, 64 Bit.',
          'Laut Website unterstützte Transkriptionssprachen: Englisch, Spanisch, Französisch, Deutsch, Portugiesisch und Japanisch.',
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
        label: 'Bevor Sie Clearminutes installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Clearminutes?',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutes ist ein Meeting-Rekorder, der mit lokaler KI auf iPhone, Mac oder Windows-PC transkribiert und zusammenfasst.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten die Aufnahme, und laut Hersteller entstehen auf dem Gerät ein Transkript und eine Zusammenfassung mit Entscheidungen und Aufgaben; der Gratis-Tarif begrenzt Zusammenfassungen auf 5 im Monat.',
          },
        ],
        items: [
          'Pflege: Version 2.1.0 wurde am 23. Dezember 2026 aktualisiert und die App erschien erstmals am 4. September 2026; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Kosten: kostenlos mit 5 KI-Zusammenfassungen im Monat; Pro ist ein Abo, und die Website nennt zusätzlich einen Einmalpreis für Desktop.',
          'Plattformen: iPhone und iPad im App Store; Mac (Apple Silicon) und Windows laut Website; Linux ist als „bald verfügbar“ angegeben.',
          'Hersteller: DevBytesUK, laut Datenschutzerklärung ein Handelsname einer Einzelperson mit Sitz in Großbritannien.',
          'Grundlage: Website, Datenschutzerklärung und App-Store-Daten, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Clearminutes weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Genauigkeit und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Clearminutes installieren',
        content: '**Der Gratis-Tarif endet bei 5 KI-Zusammenfassungen im Monat, und die Kopplung von Telefon und Computer braucht Pro auf beiden Geräten. Prüfen Sie vorab, was Sie benötigen.**',
        items: [
          'Was die Store-Seite nicht in den Vordergrund stellt: Laut [Website](https://clearminutes.app) bietet Pro unbegrenzte Zusammenfassungen, Sprechererkennung am Desktop, Import von Audiodateien und automatische Anruferkennung, und für die Kopplung eines iPhones mit einem Computer braucht es Pro auf beiden Seiten.',
          'Bekannte Grenzen: Der Hersteller sagt, die Genauigkeit hänge von Tonqualität, Akzenten und Hintergrundgeräuschen ab, und die Sprechererkennung funktioniere am besten mit wenigen unterscheidbaren Stimmen. Der App-Store-Eintrag ist nur auf Englisch, und die App ist etwa 610 MB groß.',
          'Vorsicht: Laut [Datenschutzerklärung](https://clearminutes.app/privacy) kann Audio optional an Ihren gekoppelten Computer gehen, Cloudflare leitet verschlüsselte Bytes weiter, wenn keine direkte Verbindung klappt, und ein iCloud-Textarchiv sowie Cloud-KI-Schlüssel sind optional. Für Aufnahmen anderer kann deren Einwilligung nötig sein; das liegt in Ihrer Verantwortung.',
          'Alternativen: [Whisper Notes](/de/power-local-llm/whisper-notes-review), [Meetily](/de/power-local-llm/meetily-review) oder [Minutes](/de/power-local-llm/minutes-review).',
          'Was diese Seite ergänzt: Gratis-Grenze gegenüber Pro, Geräteanforderungen und Datenfluss an einer Stelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Clearminutes nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'Was ist Clearminutes?',
        content: [
          '**Clearminutes ist ein privater Meeting-Rekorder, dessen Hersteller sagt, Audio werde nie hochgeladen, und der auf Ihrem eigenen Gerät transkribiert und zusammenfasst, ohne dass ein Bot am Gespräch teilnimmt.** Laut App-Store-Beschreibung nimmt er vom Sperrbildschirm, dem Kontrollzentrum oder der Aktionstaste auf, kennzeichnet Sprecher, durchsucht das Gesprochene und exportiert SRT, VTT oder Klartext; eine Apple-Watch-App, Siri und Kurzbefehle sind enthalten.',
          'Die Datenschutzerklärung nennt WhisperKit, Parakeet oder Apple Speech für die Transkription auf dem Gerät, und laut Store-Text schreiben Apple Intelligence oder ein geladenes On-Device-Modell die Zusammenfassungen. Die Website ergänzt Desktop-Apps mit einer Auswahl lokaler Zusammenfassungsmodelle und in Pro einen optionalen eigenen Ollama-Server oder Cloud-Schlüssel. Betreiber ist DevBytesUK, ein Handelsname eines einzelnen Entwicklers.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die iPhone-App wird aus dem App Store installiert; die Website verlinkt Mac- und Windows-Downloads.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie es': '[Clearminutes: Local AI Notes im App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            Option: 'Mac (Apple Silicon) und Windows',
            'So erhalten Sie es': 'Download-Bereich auf [clearminutes.app](https://clearminutes.app)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            Option: 'Gratis-Tarif',
            'So erhalten Sie es': 'Unbegrenzte lokale Transkription und 5 KI-Zusammenfassungen im Monat',
          },
          {
            Option: 'Pro, iOS',
            'So erhalten Sie es': '4,99 $ im Monat oder 39,99 $ im Jahr im US-App-Store',
          },
          {
            Option: 'Pro, Desktop',
            'So erhalten Sie es': 'Laut Website 12 £ im Monat, 108 £ im Jahr oder 249 £ einmalig',
          },
        ],
        note: 'Geprüfte Version: 2.1.0, laut App-Store-Daten am 23. Dezember 2026 aktualisiert und damit das neueste Upstream-Update zum Prüfzeitpunkt. Laut App-Store-Hinweisen erscheint die Desktop-App getrennt. Die Preise sind die der Anbieter, über Apple in US-Dollar und auf der Website in Pfund Sterling abgerechnet. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die Apps nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**App Store und Website nennen unterschiedliche iOS-Mindestversionen, und die Mac-App braucht Apple Silicon.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Das sagen die Quellen': 'Laut App Store iOS oder iPadOS 18.0 oder neuer; laut Website iOS 17 oder neuer',
          },
          {
            Punkt: 'Apple Watch',
            'Das sagen die Quellen': 'Laut App Store watchOS 10.0 oder neuer',
          },
          {
            Punkt: 'Mac-App',
            'Das sagen die Quellen': 'Laut Website Apple Silicon (M1 oder neuer), macOS 14.2 oder neuer; Intel-Macs nicht unterstützt',
          },
          {
            Punkt: 'Windows-App',
            'Das sagen die Quellen': 'Laut Website Windows 10 oder neuer, 64 Bit',
          },
          {
            Punkt: 'Speicherplatz',
            'Das sagen die Quellen': 'Die iPhone-App ist etwa 610 MB groß',
          },
          {
            Punkt: 'Konto',
            'Das sagen die Quellen': 'Im Gratis-Tarif keines nötig',
          },
        ],
        note: 'Es gibt weder Arbeitsspeicher-Anforderung noch Geschwindigkeitsangabe, daher ist die Leistung auf Ihrem Gerät unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt von Website, Datenschutzerklärung oder App-Store-Eintrag; nichts davon wurde getestet.**',
        ],
        items: [
          '**Aufnahme.** Aufnehmen vom Sperrbildschirm, Kontrollzentrum oder der Aktionstaste, mit Wiederherstellung des gespeicherten Transkripts nach einem Absturz.',
          '**Transkription und Sprecher.** Transkription auf dem Gerät mit Sprecherlabels, die Sie umbenennen oder zusammenführen können, und Suche im Gesprochenen.',
          '**Zusammenfassungen.** Wichtige Entscheidungen und Aufgaben; 5 im Monat gratis, unbegrenzt, eigene Prompts und Vorlagen mit Pro.',
          '**Export.** SRT, VTT oder Klartext, mit oder ohne Zeitstempel und Sprechernamen.',
          '**Desktop und Kopplung.** Mac- und Windows-Apps sowie eine optionale verschlüsselte Übertragung von Audio vom iPhone auf Ihren eigenen Computer.',
          '**Extras.** Eigenes Wörterbuch, Entfernen von Füllwörtern, Apple-Watch-App, Siri und Kurzbefehle.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung wird Audio auf dem Gerät verarbeitet und nie an den Dienst hochgeladen, und kostenlose Nutzer geben keine personenbezogenen Daten an und müssen sich nicht registrieren.** Pro am Desktop erhebt E-Mail-Adresse, Abostatus und einen Hash der Geräte-ID; unter iOS entsteht ein Konto nur, wenn Sie der Kontoverknüpfung zustimmen.',
          'Die Erklärung, zuletzt am 18. Oktober 2026 aktualisiert, nennt optionale Verbindungen: eine verschlüsselte Übertragung an Ihren gekoppelten Computer, eine Cloudflare-Weiterleitung verschlüsselter Bytes, wenn keine direkte Verbindung klappt, und ein iCloud-Archiv von Transkripten und Zusammenfassungen, nie von Audio, das standardmäßig aus ist. iOS-Analysedaten werden nur bei Zustimmung gesendet, Desktop-Analysen lassen sich in den Einstellungen abschalten, und die Website nutzt PostHog mit Cookie-Einwilligung. Die Erklärung orientiert sich am britischen Datenschutzrecht und nennt die ICO für Beschwerden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht, und die Erklärung sagt nicht, woher ladbare Modelle stammen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die Meetings oder Vorlesungen aufnehmen** und Transkript und Zusammenfassung ohne Bot im Gespräch möchten.',
          '**iPhone-Nutzer, die auch am Mac oder Windows-PC arbeiten** und Pro für die Kopplung akzeptieren.',
          '**Datenschutzbewusste Nutzer**, die die Angaben des Herstellers zur Verarbeitung auf dem Gerät akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Geschwindigkeit.** Der Hersteller veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufnahmen verarbeitet.',
          '**On-Device-Angaben.** „Audio wird nie hochgeladen“ wurde nicht am Code oder am Netzwerkverkehr geprüft.',
          '**Mindest-iOS-Version.** Der App Store sagt 18.0, die Website 17; die niedrigere Angabe ist unbestätigt.',
          '**Erfahrung.** Die App ist keine vier Monate alt, wird von einer Einzelperson betrieben, und der Store zeigt 5,0 aus nur 2 Bewertungen.',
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
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wesentlicher Unterschied': 'Offline-Spracherkennung mit Sprecherlabels ohne Cloud',
          },
          {
            App: '[Meetily](/de/power-local-llm/meetily-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlose Community-Edition / MIT',
            'Wesentlicher Unterschied': 'Quelloffener lokaler Meeting-Assistent mit Zusammenfassungen über Ollama',
          },
          {
            App: '[Minutes](/de/power-local-llm/minutes-review)',
            Plattformen: 'Mac, Windows, Linux (CLI)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener Rekorder, der Meetings als Markdown-Dateien für MCP-Clients speichert',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Clearminutes getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Clearminutes kostenlos?',
            a: 'Die App ist kostenlos ladbar, und der Gratis-Tarif erlaubt 5 KI-Zusammenfassungen im Monat; Pro ist ein Abo, laut App Store mit 2 Wochen Testzeit im Jahrestarif.',
          },
          {
            q: 'Funktioniert Clearminutes offline?',
            a: 'Der Hersteller sagt, alles laufe auf dem Gerät ohne Internet. PromptQuorum hat es nicht ohne Netz getestet.',
          },
          {
            q: 'Gibt es Clearminutes für Mac und Windows?',
            a: 'Die Website nennt Desktop-Apps für Macs mit Apple Silicon und Windows 10 oder neuer, Linux als „bald verfügbar“. Der App-Store-Eintrag betrifft iPhone und iPad.',
          },
          {
            q: 'Wer steckt hinter Clearminutes?',
            a: 'Die Datenschutzerklärung nennt DevBytesUK, einen Handelsnamen einer Einzelperson mit Sitz in Großbritannien, ohne Postadresse.',
          },
          {
            q: 'Welche Version von Clearminutes ist aktuell?',
            a: 'Der App Store führt [Version 2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589), aktualisiert am 23. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Clearminutes ist ein junger Meeting-Rekorder, der laut Hersteller auf iPhone, Mac oder Windows-PC ohne Bot transkribiert und zusammenfasst, mit optionaler Übertragung auf den gekoppelten Computer. Dagegen stehen: Der Gratis-Tarif endet bei 5 KI-Zusammenfassungen im Monat, die Kopplung braucht Pro auf beiden Seiten, die Mindest-iOS-Version unterscheidet sich je Quelle, es nennt sechs Transkriptionssprachen und wird von einer Einzelperson betrieben, und weder Datenschutz- noch Genauigkeitsangaben wurden hier getestet. Probieren Sie den Gratis-Tarif mit einer unkritischen Aufnahme, bevor Sie zahlen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Clearminutes-Website](https://clearminutes.app) — Plattformen, Tarife und Modelle, geprüft am 26. Dezember 2026.',
          '[Clearminutes-Datenschutzerklärung](https://clearminutes.app/privacy) — zuletzt am 18. Oktober 2026 aktualisiert.',
          '[Clearminutes im App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — Version 2.1.0, kostenlos, In-App-Käufe, Kompatibilität.',
          '[App-Store-Abfragedaten](https://itunes.apple.com/lookup?id=6795281589) — Update-Datum 23. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Whisper-Notes-Rezension](/de/power-local-llm/whisper-notes-review) — eine kostenpflichtige Offline-Spracherkennungs-App für iPhone und Mac.',
          '[Meetily-Rezension](/de/power-local-llm/meetily-review) — ein quelloffener lokaler Meeting-Assistent.',
          '[Minutes-Rezension](/de/power-local-llm/minutes-review) — ein quelloffener Meeting-Rekorder, der Markdown-Dateien speichert.',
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
    title: 'Clearminutes: 5 resúmenes gratis al mes y después Pro',
    seoTitle: 'Reseña de Clearminutes: límites gratis y qué añade Pro',
    intro: 'Clearminutes es un grabador de reuniones para iPhone, Mac y Windows que, según su fabricante, transcribe y resume en el dispositivo sin bot de reunión. Esta reseña recoge su web, su política de privacidad y los datos de la App Store leídos el 26 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.',
    metaDescription: 'Clearminutes graba y resume reuniones en el dispositivo, pero el plan gratuito llega a 5 resúmenes de IA al mes. Precios de Pro, plataformas y datos.',
    twitterDescription: 'Clearminutes graba y resume reuniones en el dispositivo, pero el plan gratuito llega a 5 resúmenes de IA al mes. Precios de Pro, plataformas y datos.',
    audience: 'Personas que graban reuniones, clases o notas de voz y quieren saber qué hace Clearminutes gratis, qué requiere Pro, en qué dispositivos funciona, qué sale del dispositivo y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Clearminutes',
    targetKeywords: [
      'reseña clearminutes',
      'clearminutes precio',
      'clearminutes gratis',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      'grabador de reuniones privado ia local',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes (versión 2.1.0, actualizada el 23 de diciembre de 2026) es un grabador de reuniones de descarga gratuita para iPhone, con apps de Mac y Windows según su web, cuyo plan gratuito incluye 5 resúmenes de IA al mes.** Los resúmenes ilimitados, los prompts personalizados y el emparejamiento teléfono-ordenador requieren Pro, y toda afirmación de privacidad o de procesamiento en el dispositivo descrita aquí es del propio fabricante.',
    quickAnswerTop: {
      es: {
        question: '¿Cuánto cuesta Clearminutes?',
        answer: 'La app es gratuita y el plan gratuito da transcripción local ilimitada y 5 resúmenes de IA al mes. En la App Store de EE. UU., Pro cuesta 4,99 $ al mes o 39,99 $ al año; la web indica para Pro de escritorio 12 £ al mes, 108 £ al año o 249 £ una sola vez.',
        bullets: [
          'La transcripción y los resúmenes se ejecutan en el dispositivo, según el fabricante; no hay bot de reunión ni hace falta cuenta.',
          'La App Store indica iOS 18.0 o posterior y la web iOS 17 o posterior: las fuentes difieren.',
          'Las versiones de Mac requieren Apple Silicon y macOS 14.2 o posterior; Windows requiere Windows 10, de 64 bits.',
          'Idiomas de transcripción que indica la web: inglés, español, francés, alemán, portugués y japonés.',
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
        label: 'Antes de instalar Clearminutes',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Clearminutes?',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutes es un grabador de reuniones que transcribe y resume con IA local en un iPhone, Mac o PC con Windows.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas grabar y, según el fabricante, se crean en el dispositivo una transcripción y un resumen con decisiones y tareas; el plan gratuito limita los resúmenes a 5 al mes.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.1.0 se actualizó el 23 de diciembre de 2026 y la app apareció el 4 de septiembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Coste: gratis con 5 resúmenes de IA al mes; Pro es una suscripción y la web también indica un precio único para escritorio.',
          'Plataformas: iPhone y iPad en la App Store; Mac (Apple Silicon) y Windows según la web; Linux figura como «próximamente».',
          'Fabricante: DevBytesUK, que la política de privacidad describe como nombre comercial de una persona física con sede en el Reino Unido.',
          'Base: web, política de privacidad y datos de la App Store leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Clearminutes. Las afirmaciones sobre velocidad, precisión y privacidad de abajo son del fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Clearminutes',
        content: '**El plan gratuito llega a 5 resúmenes de IA al mes y emparejar el teléfono con un ordenador requiere Pro en ambos: comprueba lo que necesitas antes de depender de él.**',
        items: [
          'Lo que la ficha de la tienda no destaca: según la [web](https://clearminutes.app), Pro añade resúmenes ilimitados, identificación de hablantes en escritorio, importación de archivos de audio y detección automática de llamadas, y emparejar un iPhone con un ordenador exige Pro en los dos.',
          'Límites conocidos: el fabricante dice que la precisión varía con la calidad del audio, los acentos y el ruido de fondo, y que la identificación de hablantes funciona mejor con pocas voces distintas. La ficha de la App Store solo está en inglés y la app ocupa unos 610 MB.',
          'Precaución: según la [política de privacidad](https://clearminutes.app/privacy), el audio puede enviarse opcionalmente a tu ordenador emparejado, Cloudflare retransmite bytes cifrados cuando falla la conexión directa, y un archivo de texto en iCloud y las claves de IA en la nube son opcionales. Grabar a otras personas puede requerir su consentimiento; es tu responsabilidad.',
          'Alternativas: [Whisper Notes](/es/power-local-llm/whisper-notes-review), [Meetily](/es/power-local-llm/meetily-review) o [Minutes](/es/power-local-llm/minutes-review).',
          'Lo que añade esta página: límite gratuito frente a Pro, requisitos del dispositivo y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Clearminutes.',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: '¿Qué es Clearminutes?',
        content: [
          '**Clearminutes es un grabador de reuniones privado cuyo fabricante dice que el audio nunca se sube y que transcribe y resume en tu propio dispositivo, sin ningún bot en la llamada.** Según la descripción de la App Store, graba desde la pantalla bloqueada, el Centro de control o el botón de acción, etiqueta a los hablantes, busca en lo dicho y exporta a SRT, VTT o texto plano; incluye app para Apple Watch, Siri y Atajos.',
          'La política de privacidad cita WhisperKit, Parakeet o Apple Speech para la transcripción en el dispositivo, y el texto de la tienda dice que los resúmenes los escribe Apple Intelligence o un modelo descargado en el dispositivo. La web añade apps de escritorio con una selección de modelos locales de resumen y, con Pro, un servidor Ollama propio o claves en la nube opcionales. El responsable es DevBytesUK, nombre comercial de un desarrollador individual.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**La app para iPhone se instala desde la App Store; la web enlaza descargas para Mac y Windows.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Clearminutes: Local AI Notes en la App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            'Opción': 'Mac (Apple Silicon) y Windows',
            'Cómo conseguirla': 'Sección de descargas de [clearminutes.app](https://clearminutes.app)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            'Opción': 'Plan gratuito',
            'Cómo conseguirla': 'Transcripción local ilimitada y 5 resúmenes de IA al mes',
          },
          {
            'Opción': 'Pro, iOS',
            'Cómo conseguirla': '4,99 $ al mes o 39,99 $ al año en la App Store de EE. UU.',
          },
          {
            'Opción': 'Pro, escritorio',
            'Cómo conseguirla': '12 £ al mes, 108 £ al año o 249 £ una vez según la web',
          },
        ],
        note: 'Versión revisada: 2.1.0, actualizada el 23 de diciembre de 2026 según los datos de la App Store, la última actualización de origen en el momento de la comprobación. Las notas de la versión dicen que la app de escritorio se publica por separado. Los precios son los de cada proveedor, cobrados por Apple en dólares y por la web en libras esterlinas. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no instaló las apps.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La App Store y la web dan versiones mínimas de iOS distintas, y la app de Mac requiere Apple Silicon.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone y iPad',
            'Qué dicen las fuentes': 'iOS o iPadOS 18.0 o posterior según la App Store; iOS 17 o posterior según la web',
          },
          {
            Elemento: 'Apple Watch',
            'Qué dicen las fuentes': 'watchOS 10.0 o posterior según la App Store',
          },
          {
            Elemento: 'App de Mac',
            'Qué dicen las fuentes': 'Apple Silicon (M1 o posterior), macOS 14.2 o posterior según la web; Mac con Intel no compatibles',
          },
          {
            Elemento: 'App de Windows',
            'Qué dicen las fuentes': 'Windows 10 o posterior, de 64 bits, según la web',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'La app para iPhone ocupa unos 610 MB',
          },
          {
            Elemento: 'Cuenta',
            'Qué dicen las fuentes': 'Ninguna en el plan gratuito',
          },
        ],
        note: 'No se publica requisito de memoria ni velocidad, así que se desconoce el rendimiento en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web, la política de privacidad o la ficha de la App Store; nada se ha probado.**',
        ],
        items: [
          '**Grabación.** Graba desde la pantalla bloqueada, el Centro de control o el botón de acción, con recuperación de la transcripción guardada tras un fallo.',
          '**Transcripción y hablantes.** Transcripción en el dispositivo con etiquetas de hablante que puedes renombrar o fusionar, y búsqueda en lo dicho.',
          '**Resúmenes.** Decisiones clave y tareas; 5 al mes gratis, ilimitados, prompts personalizados y plantillas con Pro.',
          '**Exportación.** SRT, VTT o texto plano, con o sin marcas de tiempo y nombres de hablante.',
          '**Escritorio y emparejamiento.** Apps de Mac y Windows, y transferencia cifrada opcional del audio del iPhone a tu propio ordenador.',
          '**Extras.** Diccionario personalizado, eliminación de muletillas, app para Apple Watch, Siri y Atajos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, el audio se procesa en el dispositivo y nunca se sube al servicio, y los usuarios gratuitos no aportan datos personales ni necesitan registrarse.** Pro en escritorio recoge un correo electrónico, el estado de la suscripción y un hash del identificador de la máquina; en iOS solo se crea una cuenta si activas la vinculación de cuenta.',
          'La política, actualizada el 18 de octubre de 2026, enumera conexiones opcionales: una transferencia cifrada a tu ordenador emparejado, una retransmisión de Cloudflare de bytes cifrados cuando falla la conexión directa y un archivo en iCloud de transcripciones y resúmenes, nunca de audio, desactivado por defecto. La analítica de iOS solo se envía si la aceptas, la de escritorio se puede desactivar en Ajustes y la web usa PostHog con consentimiento de cookies. La política se basa en la ley británica de protección de datos y nombra a la ICO para reclamaciones.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del fabricante, no resultados de auditoría. PromptQuorum no ha inspeccionado el tráfico de red y la política no dice de dónde vienen los modelos descargables.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que graban reuniones o clases** y quieren transcripción y resumen sin un bot en la llamada.',
          '**Usuarios de iPhone que también trabajan en Mac o Windows** y aceptan Pro para el emparejamiento.',
          '**Usuarios atentos a la privacidad** que aceptan las afirmaciones del fabricante sobre el procesamiento en el dispositivo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** El fabricante no publica ningún benchmark y PromptQuorum no procesó grabaciones.',
          '**Afirmaciones en el dispositivo.** «El audio nunca se sube» no se comprobó con el código ni con el tráfico de red.',
          '**Versión mínima de iOS.** La App Store dice 18.0 y la web 17; la cifra más baja no está confirmada.',
          '**Trayectoria.** La app tiene menos de cuatro meses, la gestiona una persona física y la tienda muestra 5,0 con solo 2 valoraciones.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Whisper Notes](/es/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia principal': 'Reconocimiento de voz sin conexión con etiquetas de hablante y sin nube',
          },
          {
            App: '[Meetily](/es/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Edición comunitaria gratuita / MIT',
            'Diferencia principal': 'Asistente de reuniones local de código abierto con resúmenes mediante Ollama',
          },
          {
            App: '[Minutes](/es/power-local-llm/minutes-review)',
            Plataformas: 'Mac, Windows, Linux (CLI)',
            'Precio / licencia': 'Gratuita / MIT',
            'Diferencia principal': 'Grabador de código abierto que guarda las reuniones como archivos Markdown para clientes MCP',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en cada ficha. Ninguna se probó frente a Clearminutes.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratuito Clearminutes?',
            a: 'La app se descarga gratis y el plan gratuito permite 5 resúmenes de IA al mes; Pro es una suscripción, con 2 semanas de prueba en el plan anual según la App Store.',
          },
          {
            q: '¿Funciona Clearminutes sin conexión?',
            a: 'El fabricante dice que todo se ejecuta en el dispositivo sin internet. PromptQuorum no lo probó sin red.',
          },
          {
            q: '¿Hay versión para Mac y Windows?',
            a: 'La web indica apps de escritorio para Mac con Apple Silicon y Windows 10 o posterior, y Linux «próximamente». La ficha de la App Store cubre iPhone y iPad.',
          },
          {
            q: '¿Quién hace Clearminutes?',
            a: 'La política de privacidad nombra a DevBytesUK, nombre comercial de una persona física con sede en el Reino Unido, sin dirección postal.',
          },
          {
            q: '¿Cuál es la última versión de Clearminutes?',
            a: 'La App Store lista la [versión 2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589), actualizada el 23 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Clearminutes es un grabador de reuniones joven que, según su fabricante, transcribe y resume en un iPhone, Mac o PC con Windows sin bot, con transferencia opcional al ordenador emparejado. En contra: el plan gratuito llega a 5 resúmenes de IA al mes, el emparejamiento exige Pro en ambos lados, la versión mínima de iOS difiere entre fuentes, indica seis idiomas de transcripción, lo gestiona una persona física, y ni las afirmaciones de privacidad ni de precisión se probaron aquí. Prueba el plan gratuito con una grabación poco sensible antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Clearminutes](https://clearminutes.app) — plataformas, planes y modelos, consultada el 26 de diciembre de 2026.',
          '[Política de privacidad de Clearminutes](https://clearminutes.app/privacy) — actualizada el 18 de octubre de 2026.',
          '[Clearminutes en la App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — versión 2.1.0, gratuita, compras integradas, compatibilidad.',
          '[Datos de consulta de la App Store](https://itunes.apple.com/lookup?id=6795281589) — fecha de actualización del 23 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — una app de pago de voz a texto sin conexión para iPhone y Mac.',
          '[Reseña de Meetily](/es/power-local-llm/meetily-review) — un asistente de reuniones local de código abierto.',
          '[Reseña de Minutes](/es/power-local-llm/minutes-review) — un grabador de reuniones de código abierto que guarda archivos Markdown.',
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
    title: 'Clearminutes : 5 résumés gratuits par mois, puis Pro',
    seoTitle: 'Avis sur Clearminutes : limites gratuites et offre Pro',
    intro: 'Clearminutes est un enregistreur de réunions pour iPhone, Mac et Windows qui, selon son éditeur, transcrit et résume sur l’appareil sans robot de réunion. Cet avis reprend le site, la politique de confidentialité et les données de l’App Store lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'Clearminutes enregistre et résume les réunions sur l’appareil, mais l’offre gratuite s’arrête à 5 résumés IA par mois. Tarifs Pro, plateformes, données.',
    twitterDescription: 'Clearminutes enregistre et résume les réunions sur l’appareil, mais l’offre gratuite s’arrête à 5 résumés IA par mois. Tarifs Pro, plateformes, données.',
    audience: 'Les personnes qui enregistrent réunions, cours ou notes vocales et veulent savoir ce que Clearminutes fait gratuitement, ce qui exige Pro, sur quels appareils il tourne, ce qui quitte l’appareil et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Clearminutes',
    targetKeywords: [
      'avis clearminutes',
      'clearminutes prix',
      'clearminutes gratuit',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      'enregistreur de réunions privé ia locale',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes (version 2.1.0, mise à jour le 23 décembre 2026) est un enregistreur de réunions gratuit à télécharger sur iPhone, avec des applications Mac et Windows selon son site, dont l’offre gratuite comprend 5 résumés IA par mois.** Les résumés illimités, les prompts personnalisés et l’appairage téléphone-ordinateur exigent Pro, et toute affirmation de confidentialité ou de traitement sur l’appareil décrite ici vient de l’éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'Combien coûte Clearminutes ?',
        answer: 'L’application est gratuite et l’offre gratuite donne une transcription locale illimitée et 5 résumés IA par mois. Sur l’App Store américain, Pro coûte 4,99 $ par mois ou 39,99 $ par an ; le site indique pour Pro bureau 12 £ par mois, 108 £ par an ou 249 £ une fois.',
        bullets: [
          'La transcription et les résumés s’exécutent sur l’appareil, selon l’éditeur ; pas de robot de réunion et aucun compte requis.',
          'L’App Store indique iOS 18.0 ou plus récent, le site iOS 17 ou plus récent : les sources diffèrent.',
          'Les versions Mac exigent Apple Silicon et macOS 14.2 ou plus récent ; Windows exige Windows 10, 64 bits.',
          'Langues de transcription indiquées sur le site : anglais, espagnol, français, allemand, portugais et japonais.',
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
        label: 'Avant d’installer Clearminutes',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Clearminutes ?',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutes est un enregistreur de réunions qui transcrit et résume avec une IA locale sur iPhone, Mac ou PC Windows.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lancez l’enregistrement, et selon l’éditeur une transcription et un résumé avec décisions et actions sont produits sur l’appareil ; l’offre gratuite limite les résumés à 5 par mois.',
          },
        ],
        items: [
          'Maintenance : la version 2.1.0 a été mise à jour le 23 décembre 2026 et l’application est apparue le 4 septembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Coût : gratuit avec 5 résumés IA par mois ; Pro est un abonnement, et le site indique aussi un prix à vie pour le bureau.',
          'Plateformes : iPhone et iPad sur l’App Store ; Mac (Apple Silicon) et Windows selon le site ; Linux est annoncé « bientôt ».',
          'Éditeur : DevBytesUK, que la politique de confidentialité décrit comme le nom commercial d’un particulier établi au Royaume-Uni.',
          'Base : site, politique de confidentialité et données de l’App Store lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Clearminutes. Les affirmations sur la vitesse, la précision et la confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Clearminutes',
        content: '**L’offre gratuite s’arrête à 5 résumés IA par mois et l’appairage téléphone-ordinateur exige Pro des deux côtés : vérifiez vos besoins avant de vous y fier.**',
        items: [
          'Ce que la fiche du store ne met pas en avant : d’après le [site](https://clearminutes.app), Pro ajoute les résumés illimités, l’identification des locuteurs sur bureau, l’import de fichiers audio et la détection automatique des appels, et appairer un iPhone à un ordinateur exige Pro sur les deux.',
          'Limites connues : l’éditeur indique que la précision varie selon la qualité audio, les accents et le bruit de fond, et que l’identification des locuteurs marche mieux avec peu de voix distinctes. La fiche App Store est en anglais uniquement et l’application pèse environ 610 Mo.',
          'Prudence : selon la [politique de confidentialité](https://clearminutes.app/privacy), l’audio peut être envoyé en option vers votre ordinateur appairé, Cloudflare relaie des octets chiffrés quand la liaison directe échoue, et une archive texte iCloud et des clés d’IA cloud sont optionnelles. Enregistrer d’autres personnes peut exiger leur consentement ; c’est votre responsabilité.',
          'Alternatives : [Whisper Notes](/fr/power-local-llm/whisper-notes-review), [Meetily](/fr/power-local-llm/meetily-review) ou [Minutes](/fr/power-local-llm/minutes-review).',
          'Ce que cette page apporte : limite gratuite face à Pro, prérequis d’appareil et flux de données au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Clearminutes.',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'Qu’est-ce que Clearminutes ?',
        content: [
          '**Clearminutes est un enregistreur de réunions privé dont l’éditeur affirme que l’audio n’est jamais téléversé et qui transcrit et résume sur votre appareil, sans robot dans l’appel.** Selon la description App Store, il enregistre depuis l’écran verrouillé, le Centre de contrôle ou le bouton Action, nomme les locuteurs, permet de chercher dans les paroles et exporte en SRT, VTT ou texte brut ; une app Apple Watch, Siri et Raccourcis sont inclus.',
          'La politique de confidentialité cite WhisperKit, Parakeet ou Apple Speech pour la transcription sur l’appareil, et le texte du store dit que les résumés sont rédigés par Apple Intelligence ou un modèle téléchargé sur l’appareil. Le site ajoute des applications de bureau avec un choix de modèles de résumé locaux et, avec Pro, un serveur Ollama personnel ou des clés cloud en option. L’exploitant est DevBytesUK, nom commercial d’un développeur indépendant.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**L’application iPhone s’installe depuis l’App Store ; le site propose des téléchargements Mac et Windows.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Clearminutes: Local AI Notes sur l’App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            Option: 'Mac (Apple Silicon) et Windows',
            'Comment l’obtenir': 'Section de téléchargement de [clearminutes.app](https://clearminutes.app)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            Option: 'Offre gratuite',
            'Comment l’obtenir': 'Transcription locale illimitée et 5 résumés IA par mois',
          },
          {
            Option: 'Pro, iOS',
            'Comment l’obtenir': '4,99 $ par mois ou 39,99 $ par an sur l’App Store américain',
          },
          {
            Option: 'Pro, bureau',
            'Comment l’obtenir': '12 £ par mois, 108 £ par an ou 249 £ une fois selon le site',
          },
        ],
        note: 'Version examinée : 2.1.0, mise à jour le 23 décembre 2026 selon les données de l’App Store, soit la dernière mise à jour en amont au moment de la vérification. Les notes de version indiquent que l’application de bureau sort séparément. Les prix sont ceux des éditeurs, facturés par Apple en dollars américains et par le site en livres sterling. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a pas installé les applications.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**L’App Store et le site donnent des versions minimales d’iOS différentes, et l’application Mac exige Apple Silicon.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS ou iPadOS 18.0 ou plus récent selon l’App Store ; iOS 17 ou plus récent selon le site',
          },
          {
            'Élément': 'Apple Watch',
            'Ce que disent les sources': 'watchOS 10.0 ou plus récent selon l’App Store',
          },
          {
            'Élément': 'Application Mac',
            'Ce que disent les sources': 'Apple Silicon (M1 ou plus récent), macOS 14.2 ou plus récent selon le site ; Mac Intel non pris en charge',
          },
          {
            'Élément': 'Application Windows',
            'Ce que disent les sources': 'Windows 10 ou plus récent, 64 bits, selon le site',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'L’application iPhone pèse environ 610 Mo',
          },
          {
            'Élément': 'Compte',
            'Ce que disent les sources': 'Aucun pour l’offre gratuite',
          },
        ],
        note: 'Aucune exigence de mémoire ni vitesse n’est publiée : les performances sur votre appareil sont inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, de la politique de confidentialité ou de la fiche App Store ; rien n’a été testé.**',
        ],
        items: [
          '**Enregistrement.** Enregistrer depuis l’écran verrouillé, le Centre de contrôle ou le bouton Action, avec reprise de la transcription sauvegardée après un plantage.',
          '**Transcription et locuteurs.** Transcription sur l’appareil avec étiquettes de locuteurs renommables ou fusionnables, et recherche dans les paroles.',
          '**Résumés.** Décisions clés et actions ; 5 par mois gratuits, illimités, prompts personnalisés et modèles avec Pro.',
          '**Export.** SRT, VTT ou texte brut, avec ou sans horodatage et noms de locuteurs.',
          '**Bureau et appairage.** Applications Mac et Windows, et transfert chiffré optionnel de l’audio de l’iPhone vers votre propre ordinateur.',
          '**Extras.** Dictionnaire personnalisé, suppression des mots de remplissage, app Apple Watch, Siri et Raccourcis.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, l’audio est traité sur l’appareil et jamais téléversé vers le service, et les utilisateurs gratuits ne fournissent aucune donnée personnelle ni inscription.** Pro sur bureau collecte une adresse e-mail, l’état de l’abonnement et un hachage de l’identifiant de la machine ; sur iOS, un compte n’existe que si vous activez le lien de compte.',
          'La politique, mise à jour le 18 octobre 2026, énumère des connexions optionnelles : un transfert chiffré vers votre ordinateur appairé, un relais Cloudflare d’octets chiffrés quand la liaison directe échoue, et une archive iCloud des transcriptions et résumés, jamais de l’audio, désactivée par défaut. Les mesures d’audience iOS ne sont envoyées qu’avec votre accord, celles du bureau se désactivent dans les réglages, et le site utilise PostHog avec consentement aux cookies. La politique s’appuie sur le droit britannique de la protection des données et cite l’ICO pour les réclamations.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des affirmations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau, et la politique ne dit pas d’où viennent les modèles téléchargeables.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui enregistrent réunions ou cours** et veulent une transcription et un résumé sans robot dans l’appel.',
          '**Les utilisateurs d’iPhone qui travaillent aussi sur Mac ou PC Windows** et acceptent Pro pour l’appairage.',
          '**Les utilisateurs attentifs à la confidentialité** qui acceptent les affirmations de l’éditeur sur le traitement sur l’appareil.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** L’éditeur ne publie aucun benchmark et PromptQuorum n’a traité aucun enregistrement.',
          '**Traitement sur l’appareil.** « L’audio n’est jamais téléversé » n’a été vérifié ni dans le code ni dans le trafic réseau.',
          '**Version minimale d’iOS.** L’App Store dit 18.0 et le site 17 ; la valeur la plus basse n’est pas confirmée.',
          '**Antécédents.** L’application a moins de quatre mois, est exploitée par un particulier, et le store affiche 5,0 sur seulement 2 notes.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / propriétaire',
            'Différence principale': 'Reconnaissance vocale hors ligne avec étiquettes de locuteurs, sans cloud',
          },
          {
            Application: '[Meetily](/fr/power-local-llm/meetily-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Édition communautaire gratuite / MIT',
            'Différence principale': 'Assistant de réunion local open source avec résumés via Ollama',
          },
          {
            Application: '[Minutes](/fr/power-local-llm/minutes-review)',
            Plateformes: 'Mac, Windows, Linux (CLI)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Enregistreur open source qui sauvegarde les réunions en fichiers Markdown pour les clients MCP',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune n’a été testée face à Clearminutes.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Clearminutes est-il gratuit ?',
            a: 'L’application est gratuite à télécharger et l’offre gratuite permet 5 résumés IA par mois ; Pro est un abonnement, avec 2 semaines d’essai sur l’offre annuelle selon l’App Store.',
          },
          {
            q: 'Clearminutes fonctionne-t-il hors ligne ?',
            a: 'L’éditeur dit que tout s’exécute sur l’appareil sans internet. PromptQuorum ne l’a pas testé sans réseau.',
          },
          {
            q: 'Existe-t-il sur Mac et Windows ?',
            a: 'Le site indique des applications de bureau pour Mac Apple Silicon et Windows 10 ou plus récent, et Linux « bientôt ». La fiche App Store couvre iPhone et iPad.',
          },
          {
            q: 'Qui édite Clearminutes ?',
            a: 'La politique de confidentialité nomme DevBytesUK, nom commercial d’un particulier établi au Royaume-Uni, sans adresse postale.',
          },
          {
            q: 'Quelle est la dernière version de Clearminutes ?',
            a: 'L’App Store indique la [version 2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589), mise à jour le 23 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Clearminutes est un enregistreur de réunions récent qui, selon son éditeur, transcrit et résume sur iPhone, Mac ou PC Windows sans robot, avec transfert optionnel vers l’ordinateur appairé. En face : l’offre gratuite s’arrête à 5 résumés IA par mois, l’appairage exige Pro des deux côtés, la version minimale d’iOS diffère selon les sources, six langues de transcription sont indiquées, un particulier l’exploite, et ni les affirmations de confidentialité ni de précision n’ont été testées ici. Essayez l’offre gratuite sur un enregistrement peu sensible avant de payer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Clearminutes](https://clearminutes.app) — plateformes, offres et modèles, consulté le 26 décembre 2026.',
          '[Politique de confidentialité de Clearminutes](https://clearminutes.app/privacy) — mise à jour le 18 octobre 2026.',
          '[Clearminutes sur l’App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — version 2.1.0, gratuit, achats intégrés, compatibilité.',
          '[Données de consultation App Store](https://itunes.apple.com/lookup?id=6795281589) — date de mise à jour du 23 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Whisper Notes](/fr/power-local-llm/whisper-notes-review) — une application payante de reconnaissance vocale hors ligne pour iPhone et Mac.',
          '[Avis sur Meetily](/fr/power-local-llm/meetily-review) — un assistant de réunion local open source.',
          '[Avis sur Minutes](/fr/power-local-llm/minutes-review) — un enregistreur de réunions open source qui sauvegarde des fichiers Markdown.',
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
    title: 'Clearminutes：無料のAI要約は月5回まで、その先はPro',
    seoTitle: 'Clearminutesレビュー：無料の上限とProで増えるもの',
    intro: 'Clearminutesは、開発元によれば会議ボットなしで端末上で文字起こしと要約を行う、iPhone・Mac・Windows向けの会議レコーダーです。このレビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeのデータに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Clearminutesは会議を端末上で録音・要約するアプリですが、無料プランのAI要約は月5回までです。Proの料金、対応するiPhoneやMacなどの環境、データの流れを解説します。',
    twitterDescription: 'Clearminutesは会議を端末上で録音・要約するアプリですが、無料プランのAI要約は月5回までです。Proの料金、対応するiPhoneやMacなどの環境、データの流れを解説します。',
    audience: '会議、講義、音声メモを録音し、Clearminutesが無料で何をするか、Proで何が必要になるか、どの端末で動くか、何が端末の外に出るか、情報源が確認できていない点は何かを知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Clearminutes レビュー',
    targetKeywords: [
      'clearminutes レビュー',
      'clearminutes 料金',
      'clearminutes 無料',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      'プライベート 会議レコーダー ローカルAI',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes（バージョン2.1.0、2026年12月23日更新）は、iPhone向けに無料でダウンロードできる会議レコーダーで、公式サイトによればMac版とWindows版もあり、無料プランにはAI要約が月5回含まれます。**無制限の要約、カスタムプロンプト、スマホとパソコンのペアリングにはProが必要で、ここに書くプライバシーや端末上の処理に関する内容はすべて開発元自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Clearminutesの料金は？',
        answer: 'アプリは無料で、無料プランにはローカル文字起こしの無制限利用とAI要約が月5回含まれます。米国App StoreのProは月額$4.99または年額$39.99で、公式サイトはデスクトップ版Proを月£12、年£108、買い切り£249としています。',
        bullets: [
          '開発元によれば、文字起こしと要約は端末上で動き、会議ボットはなく、アカウントも不要です。',
          'App Storeの最低要件はiOS 18.0以降、公式サイトはiOS 17以降としており、情報源で食い違っています。',
          'Mac版はApple SiliconとmacOS 14.2以降、WindowsはWindows 10（64ビット）が必要です。',
          '公式サイトが挙げる文字起こし言語は、英語、スペイン語、フランス語、ドイツ語、ポルトガル語、日本語です。',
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
        label: 'Clearminutesをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Clearminutesとは？',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutesは、iPhone、Mac、WindowsパソコンでローカルAIにより文字起こしと要約を行う会議レコーダーです。',
          },
          {
            type: 'plain-terms',
            text: '録音を始めると、開発元によれば端末上で文字起こしと、決定事項やアクションを含む要約が作られ、無料プランでは要約は月5回までです。',
          },
        ],
        items: [
          '保守状況：バージョン2.1.0は2026年12月23日に更新され、アプリの初公開は2026年9月4日です。更新停止の警告は該当しません。',
          '費用：無料でAI要約は月5回まで。Proはサブスクリプションで、公式サイトにはデスクトップ向けの買い切り価格もあります。',
          '対応環境：iPhoneとiPadはApp Store、MacはApple Silicon、Windowsは公式サイトによる。Linuxは近日対応予定と記載されています。',
          '開発元：DevBytesUK。プライバシーポリシーは、英国在住の個人の屋号としています。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeのデータ。実機での検証はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはClearminutesをインストール、実行、計測していません。以下の速度、精度、プライバシーに関する記述は開発元自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Clearminutesをインストールする前に',
        content: '**無料プランはAI要約が月5回までで、スマホとパソコンのペアリングは両方でProが必要です。頼る前に必要な機能を確認してください。**',
        items: [
          'ストアのページが前面に出していない点：[公式サイト](https://clearminutes.app)によれば、Proでは無制限の要約、デスクトップでの話者識別、音声ファイルの取り込み、通話の自動検出が加わり、iPhoneとパソコンのペアリングには双方でProが必要です。',
          '既知の制限：開発元は、精度は音質、訛り、背景ノイズで変わり、話者識別は声が区別しやすい少人数のときに最も働くとしています。App Storeの掲載は英語のみで、アプリは約610MBです。',
          '注意点：[プライバシーポリシー](https://clearminutes.app/privacy)によれば、音声は任意でペアリング済みのパソコンに送れ、直接接続できないときはCloudflareが暗号化されたデータを中継し、iCloudのテキストアーカイブとクラウドAIキーは任意です。他の人を録音するには同意が必要な場合があり、それはご自身の責任です。',
          '代替：[Whisper Notes](/ja/power-local-llm/whisper-notes-review)、[Meetily](/ja/power-local-llm/meetily-review)、[Minutes](/ja/power-local-llm/minutes-review)。',
          'このページが加えるもの：無料の上限とProの違い、端末要件、データの流れを一か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはClearminutesをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'Clearminutesとは？',
        content: [
          '**Clearminutesは、開発元が音声はアップロードされないとし、通話にボットを入れずに端末上で文字起こしと要約を行う、プライベートな会議レコーダーです。**App Storeの説明によれば、ロック画面、コントロールセンター、アクションボタンから録音でき、話者のラベル付け、話した内容の検索、SRT・VTT・プレーンテキストの書き出しができ、Apple Watchアプリ、Siri、ショートカットにも対応します。',
          'プライバシーポリシーは端末上の文字起こしにWhisperKit、Parakeet、Apple Speechを挙げ、ストアの説明は要約をApple Intelligenceまたはダウンロードしたオンデバイスモデルが書くとしています。公式サイトはさらに、ローカルの要約モデルを選べるデスクトップアプリと、Proでは任意の自分のOllamaサーバーやクラウドキーを挙げています。運営は個人開発者の屋号DevBytesUKです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**iPhoneアプリはApp Storeからインストールします。公式サイトにはMac版とWindows版のダウンロードへのリンクがあります。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'iPhoneとiPad',
            '入手先': '[App Storeの「Clearminutes: Local AI Notes」](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            '方法': 'Mac（Apple Silicon）とWindows',
            '入手先': '[clearminutes.app](https://clearminutes.app)のダウンロード欄',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            '方法': '無料プラン',
            '入手先': 'ローカル文字起こしは無制限、AI要約は月5回',
          },
          {
            '方法': 'Pro（iOS）',
            '入手先': '米国App Storeで月額$4.99または年額$39.99',
          },
          {
            '方法': 'Pro（デスクトップ）',
            '入手先': '公式サイトによれば月£12、年£108、買い切り£249',
          },
        ],
        note: '確認したバージョン：2.1.0。App Storeのデータでは2026年12月23日に更新されており、確認時点での最新のアップストリーム更新です。リリースノートによればデスクトップアプリは別途公開されています。価格は各提供元のもので、Appleは米ドル、公式サイトは英ポンドで請求します。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはアプリをインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**App Storeと公式サイトで最低iOSバージョンが異なり、Mac版にはApple Siliconが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '情報源の記述': 'App StoreではiOS／iPadOS 18.0以降、公式サイトではiOS 17以降',
          },
          {
            '項目': 'Apple Watch',
            '情報源の記述': 'App StoreではwatchOS 10.0以降',
          },
          {
            '項目': 'Mac版',
            '情報源の記述': '公式サイトによればApple Silicon（M1以降）、macOS 14.2以降。Intel Macは非対応',
          },
          {
            '項目': 'Windows版',
            '情報源の記述': '公式サイトによればWindows 10以降、64ビット',
          },
          {
            '項目': 'ストレージ',
            '情報源の記述': 'iPhoneアプリは約610MB',
          },
          {
            '項目': 'アカウント',
            '情報源の記述': '無料プランでは不要',
          },
        ],
        note: 'メモリ要件も速度も公開されていないため、お使いの端末での動作は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、プライバシーポリシー、App Storeの掲載内容に基づくもので、テストはしていません。**',
        ],
        items: [
          '**録音。**ロック画面、コントロールセンター、アクションボタンから録音でき、クラッシュ後も保存済みの文字起こしを復元できます。',
          '**文字起こしと話者。**端末上で文字起こしし、名前の変更や統合ができる話者ラベルを付け、話した内容を検索できます。',
          '**要約。**重要な決定事項とアクション。無料は月5回、Proでは無制限、カスタムプロンプトとテンプレートが使えます。',
          '**書き出し。**SRT、VTT、プレーンテキストで、タイムスタンプや話者名の有無を選べます。',
          '**デスクトップとペアリング。**Mac版とWindows版、およびiPhoneから自分のパソコンへの任意の暗号化された音声転送があります。',
          '**その他。**カスタム辞書、フィラー語の除去、Apple Watchアプリ、Siri、ショートカット。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、音声は端末上で処理されサービスにアップロードされず、無料ユーザーは個人データを提供せず、登録も不要です。**デスクトップ版Proはメールアドレス、契約状況、マシンIDのハッシュを収集し、iOSではアカウント連携を選んだ場合にのみアカウントが作られます。',
          '2026年10月18日に更新されたポリシーは任意の接続を挙げています。ペアリング済みパソコンへの暗号化転送、直接接続できないときのCloudflareによる暗号化データの中継、そして音声は含まず文字起こしと要約のみを保存するiCloudアーカイブ（初期設定ではオフ）です。iOSの利用分析は同意した場合のみ送信され、デスクトップの分析は設定でオフにでき、公式サイトはCookie同意のうえPostHogを使います。ポリシーは英国のデータ保護法に沿っており、苦情の窓口として英国情報コミッショナーズオフィスを挙げています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を調べておらず、ポリシーはダウンロードするモデルの入手元を記していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**会議や講義を録音する人**で、通話にボットを入れずに文字起こしと要約がほしい人。',
          '**MacやWindowsパソコンでも作業するiPhoneユーザー**で、ペアリングのためにProを受け入れられる人。',
          '**プライバシーを重視する人**で、端末上の処理に関する開発元の説明を受け入れられる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。**開発元はベンチマークを公開しておらず、PromptQuorumも録音を処理していません。',
          '**端末上の処理の主張。**「音声はアップロードされない」という点は、コードやネットワーク通信で確認していません。',
          '**最低iOSバージョン。**App Storeは18.0、公式サイトは17としており、低い方の数値は未確認です。',
          '**実績。**公開から4か月未満で、運営は個人、ストアの評価は2件のみで5.0です。',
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
            '主な違い': '話者ラベル付きでクラウド不要のオフライン音声認識',
          },
          {
            'アプリ': '[Meetily](/ja/power-local-llm/meetily-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料のコミュニティ版／MIT',
            '主な違い': 'Ollamaで要約するオープンソースのローカル会議アシスタント',
          },
          {
            'アプリ': '[Minutes](/ja/power-local-llm/minutes-review)',
            '対応環境': 'Mac、Windows、Linux（CLI）',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '会議をMarkdownファイルとして保存し、MCPクライアントから使えるオープンソースのレコーダー',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応環境は各アプリの掲載ページで確認してください。いずれもClearminutesとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Clearminutesは無料ですか？',
            a: 'アプリは無料でダウンロードでき、無料プランではAI要約が月5回まで使えます。Proはサブスクリプションで、App Storeによれば年額プランには2週間の無料体験があります。',
          },
          {
            q: 'Clearminutesはオフラインで動きますか？',
            a: '開発元はすべて端末上で動き、インターネットは不要としています。PromptQuorumはネットワークなしでは試していません。',
          },
          {
            q: 'MacやWindows版はありますか？',
            a: '公式サイトはApple Silicon搭載MacとWindows 10以降向けのデスクトップアプリを挙げ、Linuxは近日対応としています。App Storeの掲載はiPhoneとiPad向けです。',
          },
          {
            q: 'Clearminutesを作っているのは誰ですか？',
            a: 'プライバシーポリシーは、英国在住の個人の開発者の屋号DevBytesUKを挙げており、郵送先住所は記載されていません。',
          },
          {
            q: 'Clearminutesの最新バージョンは？',
            a: 'App Storeでは[バージョン2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)が2026年12月23日に更新されています。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Clearminutesは、開発元によればボットなしでiPhone、Mac、Windowsパソコン上で文字起こしと要約を行い、ペアリング済みパソコンへの任意の転送もできる、新しい会議レコーダーです。一方で、無料プランはAI要約が月5回までで、ペアリングは双方でProが必要、最低iOSバージョンは情報源で異なり、文字起こし言語は6つ、運営は個人で、プライバシーや精度の主張はここでは検証していません。料金を払う前に、機密性の低い録音で無料プランを試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Clearminutes公式サイト](https://clearminutes.app) — 対応環境、プラン、モデル。2026年12月26日に確認。',
          '[Clearminutesプライバシーポリシー](https://clearminutes.app/privacy) — 2026年10月18日更新。',
          '[App StoreのClearminutes](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — バージョン2.1.0、無料、アプリ内課金、互換性。',
          '[App Storeの照会データ](https://itunes.apple.com/lookup?id=6795281589) — 2026年12月23日の更新日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhoneとMac向けの有料オフライン音声認識アプリ。',
          '[Meetilyレビュー](/ja/power-local-llm/meetily-review) — オープンソースのローカル会議アシスタント。',
          '[Minutesレビュー](/ja/power-local-llm/minutes-review) — Markdownファイルを保存するオープンソースの会議レコーダー。',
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
    title: 'Clearminutes: 5 resumos grátis por mês e depois o Pro',
    seoTitle: 'Análise do Clearminutes: limites grátis e o que o Pro traz',
    intro: 'O Clearminutes é um gravador de reuniões para iPhone, Mac e Windows que, segundo o fabricante, transcreve e resume no próprio dispositivo, sem bot de reunião. Esta análise reflete o site, a política de privacidade e os dados da App Store lidos em 26 de dezembro de 2026; o PromptQuorum não o instalou nem executou.',
    metaDescription: 'O Clearminutes grava e resume reuniões no dispositivo, mas o plano grátis vai até 5 resumos de IA por mês. Preços do Pro, plataformas e dados.',
    twitterDescription: 'O Clearminutes grava e resume reuniões no dispositivo, mas o plano grátis vai até 5 resumos de IA por mês. Preços do Pro, plataformas e dados.',
    audience: 'Pessoas que gravam reuniões, aulas ou notas de voz e querem saber o que o Clearminutes faz de graça, o que exige o Pro, em quais dispositivos roda, o que sai do dispositivo e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Clearminutes',
    targetKeywords: [
      'análise clearminutes',
      'clearminutes preço',
      'clearminutes grátis',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      'gravador de reuniões privado ia local',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**O Clearminutes (versão 2.1.0, atualizada em 23 de dezembro de 2026) é um gravador de reuniões de download gratuito para iPhone, com apps para Mac e Windows segundo o site, cujo plano grátis inclui 5 resumos de IA por mês.** Resumos ilimitados, prompts personalizados e o pareamento entre telefone e computador exigem o Pro, e toda afirmação de privacidade ou de processamento no dispositivo descrita aqui é do próprio fabricante.',
    quickAnswerTop: {
      pt: {
        question: 'Quanto custa o Clearminutes?',
        answer: 'O app é gratuito e o plano grátis dá transcrição local ilimitada e 5 resumos de IA por mês. Na App Store dos EUA, o Pro custa US$ 4,99 por mês ou US$ 39,99 por ano; o site lista o Pro para desktop a £ 12 por mês, £ 108 por ano ou £ 249 uma única vez.',
        bullets: [
          'Transcrição e resumos rodam no dispositivo, segundo o fabricante; não há bot de reunião e não é preciso conta.',
          'A App Store indica iOS 18.0 ou mais novo e o site iOS 17 ou mais novo: as fontes divergem.',
          'As versões para Mac exigem Apple Silicon e macOS 14.2 ou mais novo; o Windows exige Windows 10, de 64 bits.',
          'Idiomas de transcrição listados no site: inglês, espanhol, francês, alemão, português e japonês.',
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
        label: 'Antes de instalar o Clearminutes',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Clearminutes?',
        anchor: 'what-is-clearminutes',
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
            text: 'O Clearminutes é um gravador de reuniões que transcreve e resume com IA local em um iPhone, Mac ou PC com Windows.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta gravar e, segundo o fabricante, o dispositivo gera uma transcrição e um resumo com decisões e tarefas; o plano grátis limita os resumos a 5 por mês.',
          },
        ],
        items: [
          'Manutenção: a versão 2.1.0 foi atualizada em 23 de dezembro de 2026 e o app surgiu em 4 de setembro de 2026; não se aplica aviso de projeto abandonado.',
          'Custo: grátis com 5 resumos de IA por mês; o Pro é uma assinatura, e o site também lista um preço vitalício para desktop.',
          'Plataformas: iPhone e iPad na App Store; Mac (Apple Silicon) e Windows segundo o site; o Linux aparece como “em breve”.',
          'Fabricante: DevBytesUK, que a política de privacidade descreve como nome comercial de uma pessoa física no Reino Unido.',
          'Base: site, política de privacidade e dados da App Store lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou, executou nem mediu o Clearminutes. As afirmações abaixo sobre velocidade, precisão e privacidade são do fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Clearminutes',
        content: '**O plano grátis vai só até 5 resumos de IA por mês e parear o telefone com um computador exige o Pro nos dois: veja o que você precisa antes de depender dele.**',
        items: [
          'O que a página da loja não destaca: segundo o [site](https://clearminutes.app), o Pro acrescenta resumos ilimitados, identificação de falantes no desktop, importação de arquivos de áudio e detecção automática de chamadas, e parear um iPhone com um computador exige o Pro nos dois.',
          'Limites conhecidos: o fabricante diz que a precisão varia com a qualidade do áudio, sotaques e ruído de fundo, e que a identificação de falantes funciona melhor com poucas vozes distintas. A página da App Store está só em inglês e o app tem cerca de 610 MB.',
          'Cuidado: segundo a [política de privacidade](https://clearminutes.app/privacy), o áudio pode opcionalmente ir para o seu computador pareado, a Cloudflare repassa bytes criptografados quando a conexão direta falha, e um arquivo de texto no iCloud e chaves de IA na nuvem são opcionais. Gravar outras pessoas pode exigir o consentimento delas; a responsabilidade é sua.',
          'Alternativas: [Whisper Notes](/pt/power-local-llm/whisper-notes-review), [Meetily](/pt/power-local-llm/meetily-review) ou [Minutes](/pt/power-local-llm/minutes-review).',
          'O que esta página acrescenta: limite grátis versus Pro, requisitos do aparelho e fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; o PromptQuorum não instalou nem testou o Clearminutes.',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'O que é o Clearminutes?',
        content: [
          '**O Clearminutes é um gravador de reuniões privado cujo fabricante diz que o áudio nunca é enviado e que transcreve e resume no seu próprio dispositivo, sem bot na chamada.** Segundo a descrição da App Store, grava pela tela de bloqueio, pela Central de Controle ou pelo botão de ação, identifica falantes, busca no que foi dito e exporta em SRT, VTT ou texto simples; inclui app para Apple Watch, Siri e Atalhos.',
          'A política de privacidade cita WhisperKit, Parakeet ou Apple Speech para a transcrição no dispositivo, e o texto da loja diz que os resumos são escritos pelo Apple Intelligence ou por um modelo baixado no dispositivo. O site acrescenta apps de desktop com uma escolha de modelos locais de resumo e, no Pro, um servidor Ollama próprio ou chaves de nuvem opcionais. O responsável é a DevBytesUK, nome comercial de um desenvolvedor individual.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O app para iPhone é instalado pela App Store; o site traz links de download para Mac e Windows.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Clearminutes: Local AI Notes na App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            'Opção': 'Mac (Apple Silicon) e Windows',
            'Como obter': 'Seção de downloads de [clearminutes.app](https://clearminutes.app)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            'Opção': 'Plano grátis',
            'Como obter': 'Transcrição local ilimitada e 5 resumos de IA por mês',
          },
          {
            'Opção': 'Pro, iOS',
            'Como obter': 'US$ 4,99 por mês ou US$ 39,99 por ano na App Store dos EUA',
          },
          {
            'Opção': 'Pro, desktop',
            'Como obter': '£ 12 por mês, £ 108 por ano ou £ 249 uma vez segundo o site',
          },
        ],
        note: 'Versão analisada: 2.1.0, atualizada em 23 de dezembro de 2026 segundo os dados da App Store, a atualização de origem mais recente no momento da verificação. As notas da versão dizem que o app de desktop é lançado separadamente. Os preços são os de cada fornecedor, cobrados pela Apple em dólares e pelo site em libras. Os preços no Brasil podem variar bastante devido a impostos de importação. O PromptQuorum não instalou os apps.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A App Store e o site dão versões mínimas de iOS diferentes, e o app para Mac exige Apple Silicon.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que dizem as fontes': 'iOS ou iPadOS 18.0 ou mais novo segundo a App Store; iOS 17 ou mais novo segundo o site',
          },
          {
            Item: 'Apple Watch',
            'O que dizem as fontes': 'watchOS 10.0 ou mais novo segundo a App Store',
          },
          {
            Item: 'App para Mac',
            'O que dizem as fontes': 'Apple Silicon (M1 ou mais novo), macOS 14.2 ou mais novo segundo o site; Macs Intel sem suporte',
          },
          {
            Item: 'App para Windows',
            'O que dizem as fontes': 'Windows 10 ou mais novo, de 64 bits, segundo o site',
          },
          {
            Item: 'Armazenamento',
            'O que dizem as fontes': 'O app para iPhone tem cerca de 610 MB',
          },
          {
            Item: 'Conta',
            'O que dizem as fontes': 'Nenhuma no plano grátis',
          },
        ],
        note: 'Não há requisito de memória nem velocidade publicados, então o desempenho no seu aparelho é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem do site, da política de privacidade ou da página da App Store; nada foi testado.**',
        ],
        items: [
          '**Gravação.** Grave pela tela de bloqueio, Central de Controle ou botão de ação, com recuperação da transcrição salva após uma falha.',
          '**Transcrição e falantes.** Transcrição no dispositivo com rótulos de falante que você pode renomear ou unir, e busca no que foi dito.',
          '**Resumos.** Decisões principais e tarefas; 5 por mês grátis, ilimitados, prompts personalizados e modelos com o Pro.',
          '**Exportação.** SRT, VTT ou texto simples, com ou sem marcas de tempo e nomes de falantes.',
          '**Desktop e pareamento.** Apps para Mac e Windows e transferência criptografada opcional do áudio do iPhone para o seu próprio computador.',
          '**Extras.** Dicionário personalizado, remoção de palavras de preenchimento, app para Apple Watch, Siri e Atalhos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o áudio é processado no dispositivo e nunca enviado ao serviço, e usuários gratuitos não informam dados pessoais nem precisam se cadastrar.** O Pro no desktop coleta e-mail, status da assinatura e um hash do identificador da máquina; no iOS, só se cria conta se você ativar a vinculação de conta.',
          'A política, atualizada em 18 de outubro de 2026, lista conexões opcionais: uma transferência criptografada para o computador pareado, um repasse da Cloudflare de bytes criptografados quando a conexão direta falha e um arquivo no iCloud com transcrições e resumos, nunca áudio, desativado por padrão. A análise de uso no iOS só é enviada se você aceitar, a do desktop pode ser desativada nos Ajustes e o site usa PostHog com consentimento de cookies. A política se baseia na lei britânica de proteção de dados e cita a ICO para reclamações.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do fabricante, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede e a política não diz de onde vêm os modelos baixáveis.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que gravam reuniões ou aulas** e querem transcrição e resumo sem bot na chamada.',
          '**Usuários de iPhone que também trabalham em Mac ou Windows** e aceitam o Pro para o pareamento.',
          '**Usuários atentos à privacidade** que aceitam as afirmações do fabricante sobre o processamento no dispositivo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O fabricante não publica benchmark e o PromptQuorum não processou gravações.',
          '**Afirmações no dispositivo.** “O áudio nunca é enviado” não foi conferido no código nem no tráfego de rede.',
          '**Versão mínima do iOS.** A App Store diz 18.0 e o site 17; o valor mais baixo não está confirmado.',
          '**Histórico.** O app tem menos de quatro meses, é mantido por uma pessoa física e a loja mostra 5,0 com apenas 2 avaliações.',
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
            'Preço / licença': 'Pago / código fechado',
            'Principal diferença': 'Reconhecimento de voz offline com rótulos de falante e sem nuvem',
          },
          {
            App: '[Meetily](/pt/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Edição comunitária gratuita / MIT',
            'Principal diferença': 'Assistente de reuniões local de código aberto com resumos via Ollama',
          },
          {
            App: '[Minutes](/pt/power-local-llm/minutes-review)',
            Plataformas: 'Mac, Windows, Linux (CLI)',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Gravador de código aberto que salva reuniões como arquivos Markdown para clientes MCP',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas em cada página. Nenhum foi testado contra o Clearminutes.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Clearminutes é gratuito?',
            a: 'O app é gratuito para baixar e o plano grátis permite 5 resumos de IA por mês; o Pro é uma assinatura, com 2 semanas de teste no plano anual segundo a App Store.',
          },
          {
            q: 'O Clearminutes funciona offline?',
            a: 'O fabricante diz que tudo roda no dispositivo sem internet. O PromptQuorum não o testou sem rede.',
          },
          {
            q: 'Existe para Mac e Windows?',
            a: 'O site lista apps de desktop para Macs com Apple Silicon e Windows 10 ou mais novo, e o Linux como “em breve”. A página da App Store cobre iPhone e iPad.',
          },
          {
            q: 'Quem faz o Clearminutes?',
            a: 'A política de privacidade cita a DevBytesUK, nome comercial de uma pessoa física no Reino Unido, sem endereço postal.',
          },
          {
            q: 'Qual é a versão mais recente do Clearminutes?',
            a: 'A App Store lista a [versão 2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589), atualizada em 23 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Clearminutes é um gravador de reuniões recente que, segundo o fabricante, transcreve e resume em iPhone, Mac ou PC com Windows sem bot, com transferência opcional para o computador pareado. Em contrapartida, o plano grátis vai até 5 resumos de IA por mês, o pareamento exige o Pro nos dois lados, a versão mínima do iOS difere entre as fontes, lista seis idiomas de transcrição, é mantido por uma pessoa física, e nem as afirmações de privacidade nem as de precisão foram testadas aqui. Experimente o plano grátis com uma gravação pouco sensível antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Clearminutes](https://clearminutes.app) — plataformas, planos e modelos, consultado em 26 de dezembro de 2026.',
          '[Política de privacidade do Clearminutes](https://clearminutes.app/privacy) — atualizada em 18 de outubro de 2026.',
          '[Clearminutes na App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — versão 2.1.0, gratuito, compras no app, compatibilidade.',
          '[Dados de consulta da App Store](https://itunes.apple.com/lookup?id=6795281589) — data de atualização de 23 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — um app pago de fala para texto offline para iPhone e Mac.',
          '[Análise do Meetily](/pt/power-local-llm/meetily-review) — um assistente de reuniões local de código aberto.',
          '[Análise do Minutes](/pt/power-local-llm/minutes-review) — um gravador de reuniões de código aberto que salva arquivos Markdown.',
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
    title: 'Clearminutes: 5 ملخصات مجانية شهريًا ثم الاشتراك Pro',
    seoTitle: 'مراجعة Clearminutes: حدود الخطة المجانية وما يضيفه Pro',
    intro: 'Clearminutes مسجّل اجتماعات لأجهزة iPhone وMac وWindows ينسخ ويلخّص بحسب شركته على الجهاز نفسه ودون روبوت اجتماعات. تعكس هذه المراجعة الموقع وسياسة الخصوصية وبيانات App Store التي قُرئت في 26 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يشغّله.',
    metaDescription: 'يسجّل Clearminutes الاجتماعات ويلخّصها على الجهاز، لكن الخطة المجانية تتوقف عند 5 ملخصات شهريًا. أسعار Pro والمنصات وتدفق البيانات.',
    twitterDescription: 'يسجّل Clearminutes الاجتماعات ويلخّصها على الجهاز، لكن الخطة المجانية تتوقف عند 5 ملخصات شهريًا. أسعار Pro والمنصات وتدفق البيانات.',
    audience: 'من يسجّلون اجتماعات أو محاضرات أو ملاحظات صوتية ويريدون معرفة ما يقدمه Clearminutes مجانًا، وما يحتاج إلى Pro، وعلى أي أجهزة يعمل، وما الذي يغادر الجهاز، وما الادعاءات التي تركتها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Clearminutes',
    targetKeywords: [
      'مراجعة clearminutes',
      'أسعار clearminutes',
      'clearminutes مجاني',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      'مسجل اجتماعات خاص ذكاء اصطناعي محلي',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes (الإصدار 2.1.0، حُدّث في 23 ديسمبر 2026) مسجّل اجتماعات مجاني التنزيل على iPhone، وله تطبيقات لـ Mac وWindows بحسب موقعه، وتتضمن خطته المجانية 5 ملخصات بالذكاء الاصطناعي شهريًا.** الملخصات غير المحدودة والتعليمات المخصصة وإقران الهاتف بالحاسوب تحتاج إلى Pro، وكل ما يوصف هنا عن الخصوصية والمعالجة على الجهاز هو من كلام الشركة نفسها.',
    quickAnswerTop: {
      ar: {
        question: 'كم يكلّف Clearminutes؟',
        answer: 'التطبيق مجاني وتمنح الخطة المجانية نسخًا محليًا غير محدود و5 ملخصات بالذكاء الاصطناعي شهريًا. في App Store الأمريكي تبلغ تكلفة Pro ‏$4.99 شهريًا أو ‏$39.99 سنويًا؛ ويذكر الموقع لنسخة سطح المكتب Pro مبلغ £12 شهريًا أو £108 سنويًا أو £249 مرة واحدة.',
        bullets: [
          'يعمل النسخ والتلخيص على الجهاز بحسب الشركة؛ دون روبوت اجتماعات ودون حاجة إلى حساب.',
          'يذكر App Store نظام iOS 18.0 أو أحدث ويذكر الموقع iOS 17 أو أحدث، فالمصادر تختلف.',
          'تحتاج نسخ Mac إلى Apple Silicon وmacOS 14.2 أو أحدث؛ ويحتاج Windows إلى Windows 10 بنظام 64 بت.',
          'لغات النسخ المذكورة في الموقع: الإنجليزية والإسبانية والفرنسية والألمانية والبرتغالية واليابانية.',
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
        label: 'قبل تثبيت Clearminutes',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Clearminutes؟',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutes مسجّل اجتماعات ينسخ ويلخّص بذكاء اصطناعي محلي على iPhone أو Mac أو حاسوب Windows.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط تسجيل، وبحسب الشركة يُنشأ على الجهاز نص منسوخ وملخص بالقرارات والمهام؛ وتحدّ الخطة المجانية الملخصات بخمسة شهريًا.',
          },
        ],
        items: [
          'الصيانة: حُدّث الإصدار 2.1.0 في 23 ديسمبر 2026 وظهر التطبيق أول مرة في 4 سبتمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'التكلفة: مجاني مع 5 ملخصات بالذكاء الاصطناعي شهريًا؛ وPro اشتراك، ويذكر الموقع أيضًا سعرًا لمرة واحدة لسطح المكتب.',
          'المنصات: iPhone وiPad عبر App Store؛ وMac (Apple Silicon) وWindows بحسب الموقع؛ ويُذكر Linux بوصفه «قريبًا».',
          'الشركة المطوّرة: DevBytesUK، وتصفها سياسة الخصوصية بأنها اسم تجاري لفرد مقيم في المملكة المتحدة.',
          'الأساس: الموقع وسياسة الخصوصية وبيانات App Store التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق Clearminutes ولم يشغّله ولم يقِس أداءه. ما يرد أدناه عن السرعة والدقة والخصوصية هو من كلام الشركة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Clearminutes',
        content: '**تتوقف الخطة المجانية عند 5 ملخصات بالذكاء الاصطناعي شهريًا، ويحتاج إقران الهاتف بالحاسوب إلى Pro على الجهازين، فتحقق مما تحتاجه قبل أن تعتمد عليه.**',
        items: [
          'ما لا تبرزه صفحة المتجر: بحسب [الموقع](https://clearminutes.app) يضيف Pro الملخصات غير المحدودة والتعرف على المتحدثين على سطح المكتب واستيراد الملفات الصوتية والكشف التلقائي عن المكالمات، ويتطلب إقران iPhone بحاسوب Pro على الطرفين.',
          'حدود معروفة: تقول الشركة إن الدقة تتفاوت بحسب جودة الصوت واللهجات وضجيج الخلفية، وإن التعرف على المتحدثين يعمل أفضل مع عدد قليل من الأصوات المتمايزة. صفحة App Store بالإنجليزية فقط وحجم التطبيق نحو 610 ميغابايت.',
          'احتياط: بحسب [سياسة الخصوصية](https://clearminutes.app/privacy) يمكن اختياريًا إرسال الصوت إلى حاسوبك المقترن، وتنقل Cloudflare بايتات مشفّرة عند تعذر الاتصال المباشر، وأرشيف نصي في iCloud ومفاتيح ذكاء اصطناعي سحابية اختياريان. وقد يتطلب تسجيل الآخرين موافقتهم، وهذه مسؤوليتك.',
          'البدائل: [Whisper Notes](/ar/power-local-llm/whisper-notes-review) أو [Meetily](/ar/power-local-llm/meetily-review) أو [Minutes](/ar/power-local-llm/minutes-review).',
          'ما تضيفه هذه الصفحة: حد المجاني مقابل Pro ومتطلبات الجهاز وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق Clearminutes ولم يختبره.',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'ما هو Clearminutes؟',
        content: [
          '**Clearminutes مسجّل اجتماعات خاص تقول شركته إن الصوت لا يُرفع أبدًا، وهو ينسخ ويلخّص على جهازك دون روبوت ينضم إلى المكالمة.** بحسب وصف App Store يسجّل من شاشة القفل أو مركز التحكم أو زر الإجراء، ويسمّي المتحدثين، ويتيح البحث في المنطوق، ويصدّر إلى SRT أو VTT أو نص عادي؛ ويشمل تطبيق Apple Watch وSiri والاختصارات.',
          'تذكر سياسة الخصوصية WhisperKit أو Parakeet أو Apple Speech للنسخ على الجهاز، ويقول نص المتجر إن الملخصات يكتبها Apple Intelligence أو نموذج منزّل على الجهاز. ويضيف الموقع تطبيقات سطح المكتب مع اختيار نماذج تلخيص محلية، وفي Pro خادم Ollama خاص أو مفاتيح سحابية اختيارية. المشغّل هو DevBytesUK، الاسم التجاري لمطوّر فرد.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت تطبيق iPhone من App Store؛ ويربط الموقع بتنزيلات Mac وWindows.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[Clearminutes: Local AI Notes في App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            'الخيار': 'Mac (Apple Silicon) وWindows',
            'كيف تحصل عليه': 'قسم التنزيل في [clearminutes.app](https://clearminutes.app)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            'الخيار': 'الخطة المجانية',
            'كيف تحصل عليه': 'نسخ محلي غير محدود و5 ملخصات بالذكاء الاصطناعي شهريًا',
          },
          {
            'الخيار': 'Pro على iOS',
            'كيف تحصل عليه': '‏$4.99 شهريًا أو ‏$39.99 سنويًا في App Store الأمريكي',
          },
          {
            'الخيار': 'Pro على سطح المكتب',
            'كيف تحصل عليه': '£12 شهريًا أو £108 سنويًا أو £249 مرة واحدة بحسب الموقع',
          },
        ],
        note: 'الإصدار الذي رُوجع: 2.1.0، حُدّث في 23 ديسمبر 2026 بحسب بيانات App Store، وهو أحدث تحديث من المصدر وقت التحقق. تقول ملاحظات الإصدار إن تطبيق سطح المكتب يصدر على حدة. الأسعار هي أسعار كل جهة، تحاسب Apple بالدولار الأمريكي ويحاسب الموقع بالجنيه الإسترليني. لم يثبّت PromptQuorum التطبيقات.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يذكر App Store والموقع حدين أدنى مختلفين لنظام iOS، ويحتاج تطبيق Mac إلى Apple Silicon.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS أو iPadOS 18.0 أو أحدث بحسب App Store؛ وiOS 17 أو أحدث بحسب الموقع',
          },
          {
            'البند': 'Apple Watch',
            'ما تقوله المصادر': 'watchOS 10.0 أو أحدث بحسب App Store',
          },
          {
            'البند': 'تطبيق Mac',
            'ما تقوله المصادر': 'Apple Silicon (M1 أو أحدث) وmacOS 14.2 أو أحدث بحسب الموقع؛ أجهزة Mac بمعالج Intel غير مدعومة',
          },
          {
            'البند': 'تطبيق Windows',
            'ما تقوله المصادر': 'Windows 10 أو أحدث بنظام 64 بت بحسب الموقع',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'تطبيق iPhone نحو 610 ميغابايت',
          },
          {
            'البند': 'الحساب',
            'ما تقوله المصادر': 'لا حاجة إليه في الخطة المجانية',
          },
        ],
        note: 'لا يُنشر متطلب للذاكرة ولا سرعة، فلا يُعرف الأداء على جهازك.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره الموقع أو سياسة الخصوصية أو صفحة App Store؛ ولم يُختبر شيء منه.**',
        ],
        items: [
          '**التسجيل.** سجّل من شاشة القفل أو مركز التحكم أو زر الإجراء، مع استعادة النص المحفوظ بعد أي انهيار.',
          '**النسخ والمتحدثون.** نسخ على الجهاز مع تسميات للمتحدثين يمكن إعادة تسميتها أو دمجها، وبحث في المنطوق.',
          '**الملخصات.** القرارات الرئيسية والمهام؛ 5 شهريًا مجانًا، وغير محدودة مع تعليمات مخصصة وقوالب في Pro.',
          '**التصدير.** SRT أو VTT أو نص عادي، مع الطوابع الزمنية وأسماء المتحدثين أو بدونها.',
          '**سطح المكتب والإقران.** تطبيقات Mac وWindows، ونقل مشفّر اختياري للصوت من iPhone إلى حاسوبك.',
          '**إضافات.** قاموس مخصص وإزالة كلمات الحشو وتطبيق Apple Watch وSiri والاختصارات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية يُعالَج الصوت على الجهاز ولا يُرفع إلى الخدمة أبدًا، ولا يقدّم المستخدمون المجانيون بيانات شخصية ولا يحتاجون إلى تسجيل.** ويجمع Pro على سطح المكتب بريدًا إلكترونيًا وحالة الاشتراك ودالة تجزئة لمعرّف الجهاز؛ وعلى iOS لا يُنشأ حساب إلا إذا اخترت ربط الحساب.',
          'تسرد السياسة، المحدّثة في 18 أكتوبر 2026، اتصالات اختيارية: نقلًا مشفّرًا إلى حاسوبك المقترن، وتمرير Cloudflare لبايتات مشفّرة عند تعذر الاتصال المباشر، وأرشيفًا في iCloud للنصوص والملخصات دون الصوت، وهو متوقف افتراضيًا. تُرسل تحليلات iOS فقط إذا وافقت، ويمكن إيقاف تحليلات سطح المكتب من الإعدادات، ويستخدم الموقع PostHog بعد موافقة ملفات الارتباط. وتستند السياسة إلى قانون حماية البيانات البريطاني وتذكر هيئة ICO لتقديم الشكاوى.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الشركة وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة، ولا تذكر السياسة مصدر النماذج القابلة للتنزيل.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يسجّلون الاجتماعات أو المحاضرات** ويريدون نصًا وملخصًا دون روبوت في المكالمة.',
          '**مستخدمو iPhone الذين يعملون أيضًا على Mac أو Windows** ويقبلون Pro من أجل الإقران.',
          '**المهتمون بالخصوصية** ويقبلون ما تقوله الشركة عن المعالجة على الجهاز.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا تنشر الشركة أي اختبار أداء، ولم يعالج PromptQuorum أي تسجيلات.',
          '**ادعاءات المعالجة على الجهاز.** لم يُتحقق من «الصوت لا يُرفع أبدًا» عبر الشيفرة أو حركة الشبكة.',
          '**الحد الأدنى لنظام iOS.** يذكر App Store الإصدار 18.0 والموقع 17؛ والرقم الأدنى غير مؤكد.',
          '**السجل.** عمر التطبيق أقل من أربعة أشهر ويشغّله فرد، ويعرض المتجر 5.0 من تقييمين فقط.',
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
            'الفرق الرئيسي': 'تحويل كلام إلى نص دون اتصال مع تسميات المتحدثين ودون سحابة',
          },
          {
            'التطبيق': '[Meetily](/ar/power-local-llm/meetily-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'إصدار مجتمعي مجاني / MIT',
            'الفرق الرئيسي': 'مساعد اجتماعات محلي مفتوح المصدر بملخصات عبر Ollama',
          },
          {
            'التطبيق': '[Minutes](/ar/power-local-llm/minutes-review)',
            'المنصات': 'Mac وWindows وLinux (سطر أوامر)',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'مسجّل مفتوح المصدر يحفظ الاجتماعات كملفات Markdown لعملاء MCP',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Clearminutes.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Clearminutes مجاني؟',
            a: 'التطبيق مجاني التنزيل وتتيح الخطة المجانية 5 ملخصات بالذكاء الاصطناعي شهريًا؛ وPro اشتراك، مع تجربة أسبوعين في الخطة السنوية بحسب App Store.',
          },
          {
            q: 'هل يعمل Clearminutes دون اتصال؟',
            a: 'تقول الشركة إن كل شيء يعمل على الجهاز دون إنترنت. ولم يختبره PromptQuorum دون شبكة.',
          },
          {
            q: 'هل توجد نسخة لـ Mac وWindows؟',
            a: 'يذكر الموقع تطبيقات سطح المكتب لأجهزة Mac بمعالج Apple Silicon ولنظام Windows 10 أو أحدث، ويذكر Linux «قريبًا». وتغطي صفحة App Store جهازي iPhone وiPad.',
          },
          {
            q: 'من يصنع Clearminutes؟',
            a: 'تذكر سياسة الخصوصية DevBytesUK، الاسم التجاري لفرد مقيم في المملكة المتحدة، دون عنوان بريدي.',
          },
          {
            q: 'ما أحدث إصدار من Clearminutes؟',
            a: 'يدرج App Store [الإصدار 2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) المحدّث في 23 ديسمبر 2026. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Clearminutes مسجّل اجتماعات حديث ينسخ ويلخّص، بحسب شركته، على iPhone أو Mac أو حاسوب Windows دون روبوت، مع نقل اختياري إلى الحاسوب المقترن. في المقابل تتوقف الخطة المجانية عند 5 ملخصات بالذكاء الاصطناعي شهريًا، ويتطلب الإقران Pro على الطرفين، ويختلف الحد الأدنى لنظام iOS بين المصادر، وتُذكر ست لغات نسخ فقط، ويشغّله فرد، ولم تُختبر هنا ادعاءات الخصوصية ولا الدقة. جرّب الخطة المجانية على تسجيل غير حساس قبل أن تدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Clearminutes](https://clearminutes.app) — المنصات والخطط والنماذج، رُوجع في 26 ديسمبر 2026.',
          '[سياسة خصوصية Clearminutes](https://clearminutes.app/privacy) — حُدّثت في 18 أكتوبر 2026.',
          '[Clearminutes في App Store](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — الإصدار 2.1.0، مجاني، مشتريات داخل التطبيق، التوافق.',
          '[بيانات استعلام App Store](https://itunes.apple.com/lookup?id=6795281589) — تاريخ التحديث 23 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تطبيق مدفوع لتحويل الكلام إلى نص دون اتصال لأجهزة iPhone وMac.',
          '[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي مفتوح المصدر.',
          '[مراجعة Minutes](/ar/power-local-llm/minutes-review) — مسجّل اجتماعات مفتوح المصدر يحفظ ملفات Markdown.',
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
    title: 'Clearminutes：免费每月 5 次 AI 摘要，之后需升级 Pro',
    seoTitle: 'Clearminutes 点评：免费额度与 Pro 增加的功能',
    intro: 'Clearminutes 是一款适用于 iPhone、Mac 和 Windows 的会议录音应用，据开发者称，它在设备上转写并生成摘要，没有会议机器人。本点评基于 2026 年 12 月 26 日查阅的官网、隐私政策和 App Store 数据；PromptQuorum 没有安装或运行过它。',
    metaDescription: 'Clearminutes 在设备上录制并总结会议，但免费方案每月仅限 5 次 AI 摘要。本文介绍 Pro 的价格、支持的 iPhone、Mac 和 Windows 平台，以及数据流向。',
    twitterDescription: 'Clearminutes 在设备上录制并总结会议，但免费方案每月仅限 5 次 AI 摘要。本文介绍 Pro 的价格、支持的 iPhone、Mac 和 Windows 平台，以及数据流向。',
    audience: '录制会议、讲座或语音笔记，想知道 Clearminutes 免费能做什么、哪些功能需要 Pro、在哪些设备上运行、哪些数据会离开设备，以及哪些说法来源未能证实的用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Clearminutes 点评',
    targetKeywords: [
      'clearminutes 点评',
      'clearminutes 价格',
      'clearminutes 免费',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      '私密会议录音 本地 AI',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes（2.1.0 版，2026 年 12 月 23 日更新）是一款可免费下载的 iPhone 会议录音应用，据官网另有 Mac 和 Windows 版，免费方案每月包含 5 次 AI 摘要。**无限摘要、自定义提示词和手机与电脑配对需要 Pro，这里描述的所有隐私和设备端处理说法都来自开发者自己。',
    quickAnswerTop: {
      zh: {
        question: 'Clearminutes 要花多少钱？',
        answer: '应用免费，免费方案提供无限本地转写和每月 5 次 AI 摘要。在美国 App Store，Pro 为每月 $4.99 或每年 $39.99；官网列出桌面版 Pro 为每月 £12、每年 £108 或一次性 £249。',
        bullets: [
          '据开发者称，转写和摘要在设备上运行，没有会议机器人，也无需账号。',
          'App Store 标注 iOS 18.0 或更高版本，官网称 iOS 17 或更高版本，两处来源不一致。',
          'Mac 版需要 Apple Silicon 和 macOS 14.2 或更高版本；Windows 需要 Windows 10（64 位）。',
          '官网列出的转写语言：英语、西班牙语、法语、德语、葡萄牙语和日语。',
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
        label: '安装 Clearminutes 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Clearminutes 是什么？',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutes 是一款会议录音应用，在 iPhone、Mac 或 Windows 电脑上用本地 AI 转写并生成摘要。',
          },
          {
            type: 'plain-terms',
            text: '你按下录制，据开发者称设备上会生成转写和包含决定与行动事项的摘要；免费方案把摘要限制为每月 5 次。',
          },
        ],
        items: [
          '维护情况：2.1.0 版于 2026 年 12 月 23 日更新，应用首次发布于 2026 年 9 月 4 日，因此不适用停止维护警告。',
          '费用：免费，每月 5 次 AI 摘要；Pro 为订阅制，官网还列出桌面版的买断价。',
          '平台：iPhone 和 iPad 通过 App Store；据官网有 Mac（Apple Silicon）和 Windows；Linux 标注为即将推出。',
          '开发者：DevBytesUK，隐私政策称其为一位常驻英国的个人所用的商号。',
          '依据：2026 年 12 月 26 日查阅的官网、隐私政策和 App Store 数据，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评 Clearminutes。下文关于速度、准确度和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Clearminutes 之前',
        content: '**免费方案每月仅限 5 次 AI 摘要，手机与电脑配对需要两端都有 Pro，依赖它之前请先确认自己的需求。**',
        items: [
          '商店页面没有突出的一点：据[官网](https://clearminutes.app)，Pro 增加无限摘要、桌面端说话人识别、音频文件导入和通话自动检测，而 iPhone 与电脑配对要求两端都订阅 Pro。',
          '已知限制：开发者称准确度会随音质、口音和背景噪音而变化，说话人识别在声音差异明显的少数人时效果最好。App Store 页面仅有英文，应用约 610 MB。',
          '注意：据[隐私政策](https://clearminutes.app/privacy)，音频可选择发送到你自己配对的电脑；直连失败时 Cloudflare 会转发加密字节；iCloud 文字存档和云端 AI 密钥均为可选。录制他人可能需要对方同意，这由你自己负责。',
          '替代方案：[Whisper Notes](/zh/power-local-llm/whisper-notes-review)、[Meetily](/zh/power-local-llm/meetily-review) 或 [Minutes](/zh/power-local-llm/minutes-review)。',
          '本页的补充：把免费额度与 Pro 的差别、设备要求和数据流向集中在一处。',
        ],
        note: '2026 年 12 月 26 日查阅；PromptQuorum 没有安装或测试 Clearminutes。',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'Clearminutes 是什么？',
        content: [
          '**Clearminutes 是一款私密的会议录音应用，开发者称音频永不上传，并在你自己的设备上转写和总结，通话中没有机器人加入。**据 App Store 描述，它可从锁屏、控制中心或操作按钮开始录音，标注说话人，可搜索所说内容，并导出 SRT、VTT 或纯文本；还包括 Apple Watch 应用、Siri 和快捷指令。',
          '隐私政策提到设备端转写使用 WhisperKit、Parakeet 或 Apple Speech，商店文字称摘要由 Apple Intelligence 或下载的设备端模型撰写。官网还提供桌面应用，可选择本地摘要模型，Pro 版可选用自己的 Ollama 服务器或云端密钥。运营方是 DevBytesUK，个人开发者的商号。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**iPhone 应用通过 App Store 安装；官网提供 Mac 和 Windows 下载链接。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'iPhone 和 iPad',
            '获取方法': '[App Store 上的 Clearminutes: Local AI Notes](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            '方式': 'Mac（Apple Silicon）和 Windows',
            '获取方法': '[clearminutes.app](https://clearminutes.app) 的下载区',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            '方式': '免费方案',
            '获取方法': '无限本地转写，每月 5 次 AI 摘要',
          },
          {
            '方式': 'Pro（iOS）',
            '获取方法': '美国 App Store 每月 $4.99 或每年 $39.99',
          },
          {
            '方式': 'Pro（桌面）',
            '获取方法': '据官网每月 £12、每年 £108 或一次性 £249',
          },
        ],
        note: '核查的版本：2.1.0，据 App Store 数据于 2026 年 12 月 23 日更新，是核查时的最新上游更新。更新说明称桌面应用单独发布。价格均为各自提供方的标价，Apple 以美元计费，官网以英镑计价。PromptQuorum 没有安装这些应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**App Store 与官网给出的最低 iOS 版本不同，Mac 应用需要 Apple Silicon。**',
        ],
        columns: [
          '项目',
          '来源中的说法',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源中的说法': 'App Store 为 iOS 或 iPadOS 18.0 及以上；官网为 iOS 17 及以上',
          },
          {
            '项目': 'Apple Watch',
            '来源中的说法': 'App Store 为 watchOS 10.0 及以上',
          },
          {
            '项目': 'Mac 应用',
            '来源中的说法': '据官网需要 Apple Silicon（M1 及以上）、macOS 14.2 及以上；不支持 Intel Mac',
          },
          {
            '项目': 'Windows 应用',
            '来源中的说法': '据官网需要 Windows 10 及以上，64 位',
          },
          {
            '项目': '存储空间',
            '来源中的说法': 'iPhone 应用约 610 MB',
          },
          {
            '项目': '账号',
            '来源中的说法': '免费方案无需账号',
          },
        ],
        note: '没有公布内存要求和速度，因此在你的设备上表现如何并不清楚。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下全部来自官网、隐私政策或 App Store 页面，未经测试。**',
        ],
        items: [
          '**录音。**可从锁屏、控制中心或操作按钮开始录音，崩溃后可恢复已保存的转写。',
          '**转写与说话人。**设备端转写，说话人标签可重命名或合并，并可搜索所说内容。',
          '**摘要。**关键决定和行动事项；免费每月 5 次，Pro 无限次，并支持自定义提示词和模板。',
          '**导出。**SRT、VTT 或纯文本，可选是否带时间戳和说话人姓名。',
          '**桌面与配对。**Mac 和 Windows 应用，以及可选的从 iPhone 到你自己电脑的加密音频传输。',
          '**其他。**自定义词典、去除口头语、Apple Watch 应用、Siri 和快捷指令。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，音频在设备上处理，永不上传到该服务，免费用户不提供个人数据，也无需注册。**桌面版 Pro 会收集电子邮件地址、订阅状态和机器 ID 的哈希值；在 iOS 上，只有你选择账号关联时才会创建账号。',
          '该政策于 2026 年 10 月 18 日更新，列出了可选连接：向配对电脑的加密传输、直连失败时由 Cloudflare 转发加密字节，以及默认关闭的 iCloud 存档（仅含转写和摘要，不含音频）。iOS 的使用分析仅在你选择加入时发送，桌面分析可在设置中关闭，官网在获得 Cookie 同意后使用 PostHog。该政策以英国数据保护法为框架，并指明可向 ICO 投诉。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量，政策也没有说明可下载模型的来源。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**录制会议或讲座的人**，想要不带机器人的转写和摘要。',
          '**同时使用 Mac 或 Windows 电脑的 iPhone 用户**，并愿意为配对订阅 Pro。',
          '**注重隐私的用户**，并愿意接受开发者关于设备端处理的说法。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。**开发者没有公布基准测试，PromptQuorum 也没有处理录音。',
          '**设备端说法。**“音频永不上传”没有对照代码或网络流量核实。',
          '**最低 iOS 版本。**App Store 为 18.0，官网为 17；较低的数字未得到证实。',
          '**过往记录。**应用上线不足四个月，由个人运营，商店只有 2 条评分，均分 5.0。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '付费／闭源',
            '主要区别': '带说话人标签、无需云端的离线语音转文字',
          },
          {
            '应用': '[Meetily](/zh/power-local-llm/meetily-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费社区版／MIT',
            '主要区别': '通过 Ollama 生成摘要的开源本地会议助手',
          },
          {
            '应用': '[Minutes](/zh/power-local-llm/minutes-review)',
            '平台': 'Mac、Windows、Linux（CLI）',
            '价格／许可证': '免费／MIT',
            '主要区别': '将会议保存为 Markdown 文件、供 MCP 客户端使用的开源录音应用',
          },
        ],
        note: '竞品信息变化频繁，请在各应用自己的页面上确认当前价格、许可证和平台。以上应用均未与 Clearminutes 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Clearminutes 免费吗？',
            a: '应用可免费下载，免费方案每月允许 5 次 AI 摘要；Pro 为订阅制，据 App Store，年度方案有 2 周免费试用。',
          },
          {
            q: 'Clearminutes 能离线使用吗？',
            a: '开发者称一切都在设备上运行，无需联网。PromptQuorum 没有在断网状态下测试过。',
          },
          {
            q: '有 Mac 和 Windows 版吗？',
            a: '官网列出面向 Apple Silicon Mac 和 Windows 10 及以上的桌面应用，Linux 标注为即将推出。App Store 页面涵盖 iPhone 和 iPad。',
          },
          {
            q: 'Clearminutes 是谁开发的？',
            a: '隐私政策提到 DevBytesUK，这是常驻英国的个人的商号，没有给出邮寄地址。',
          },
          {
            q: 'Clearminutes 的最新版本是什么？',
            a: 'App Store 列出的是[2.1.0 版](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)，更新于 2026 年 12 月 23 日。核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Clearminutes 是一款新的会议录音应用，据开发者称，它能在 iPhone、Mac 或 Windows 电脑上不带机器人地转写和总结，并可选择传输到配对电脑。另一方面，免费方案每月仅限 5 次 AI 摘要，配对需要两端都有 Pro，各来源的最低 iOS 版本不一致，只列出六种转写语言，由个人运营，其隐私和准确度说法在此均未测试。付费之前，请先用不敏感的录音试用免费方案。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Clearminutes 官网](https://clearminutes.app) — 平台、方案和模型，2026 年 12 月 26 日查阅。',
          '[Clearminutes 隐私政策](https://clearminutes.app/privacy) — 2026 年 10 月 18 日更新。',
          '[App Store 上的 Clearminutes](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — 2.1.0 版，免费，内购，兼容性。',
          '[App Store 查询数据](https://itunes.apple.com/lookup?id=6795281589) — 2026 年 12 月 23 日的更新日期。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Whisper Notes 点评](/zh/power-local-llm/whisper-notes-review) — 适用于 iPhone 和 Mac 的付费离线语音转文字应用。',
          '[Meetily 点评](/zh/power-local-llm/meetily-review) — 一款开源的本地会议助手。',
          '[Minutes 点评](/zh/power-local-llm/minutes-review) — 一款保存 Markdown 文件的开源会议录音应用。',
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
    title: 'Clearminutes: 무료 AI 요약은 월 5회, 그다음은 Pro',
    seoTitle: 'Clearminutes 리뷰: 무료 한도와 Pro가 더하는 기능',
    intro: 'Clearminutes는 개발사에 따르면 회의 봇 없이 기기에서 받아쓰기와 요약을 처리하는 iPhone, Mac, Windows용 회의 녹음 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, App Store 데이터를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Clearminutes는 회의를 기기에서 녹음하고 요약하지만 무료 플랜은 AI 요약이 월 5회까지입니다. Pro 요금, 지원 플랫폼, 데이터 흐름.',
    twitterDescription: 'Clearminutes는 회의를 기기에서 녹음하고 요약하지만 무료 플랜은 AI 요약이 월 5회까지입니다. Pro 요금, 지원 플랫폼, 데이터 흐름.',
    audience: '회의, 강의, 음성 메모를 녹음하며 Clearminutes가 무료로 무엇을 하는지, Pro가 무엇에 필요한지, 어떤 기기에서 돌아가는지, 무엇이 기기 밖으로 나가는지, 출처가 확인하지 못한 주장은 무엇인지 알고 싶은 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Clearminutes 리뷰',
    targetKeywords: [
      'clearminutes 리뷰',
      'clearminutes 가격',
      'clearminutes 무료',
      'clearminutes.app',
      'clearminutes local ai notes',
      'clearminutes iphone',
      '비공개 회의 녹음 로컬 AI',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'iPhone',
      'Windows PC',
    ],
    leadAnswerBlock: '**Clearminutes(버전 2.1.0, 2026년 12월 23일 업데이트)는 iPhone용으로 무료 다운로드할 수 있는 회의 녹음 앱으로, 공식 사이트에 따르면 Mac과 Windows 앱도 있으며 무료 플랜에는 AI 요약이 월 5회 포함됩니다.** 무제한 요약, 맞춤 프롬프트, 휴대폰과 컴퓨터 페어링에는 Pro가 필요하며, 여기서 설명하는 개인정보와 기기 내 처리 관련 내용은 모두 개발사 자신의 주장입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Clearminutes는 얼마인가요?',
        answer: '앱은 무료이며 무료 플랜은 로컬 받아쓰기를 무제한으로, AI 요약을 월 5회 제공합니다. 미국 App Store에서 Pro는 월 $4.99 또는 연 $39.99이고, 공식 사이트는 데스크톱 Pro를 월 £12, 연 £108, 일시불 £249로 안내합니다.',
        bullets: [
          '개발사에 따르면 받아쓰기와 요약은 기기에서 실행되며 회의 봇이 없고 계정도 필요 없습니다.',
          'App Store는 iOS 18.0 이상, 공식 사이트는 iOS 17 이상이라고 해서 출처마다 다릅니다.',
          'Mac 버전은 Apple Silicon과 macOS 14.2 이상, Windows는 Windows 10(64비트)이 필요합니다.',
          '공식 사이트가 나열한 받아쓰기 언어는 영어, 스페인어, 프랑스어, 독일어, 포르투갈어, 일본어입니다.',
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
        label: 'Clearminutes를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Clearminutes란?',
        anchor: 'what-is-clearminutes',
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
            text: 'Clearminutes는 iPhone, Mac 또는 Windows PC에서 로컬 AI로 받아쓰기와 요약을 처리하는 회의 녹음 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '녹음을 시작하면 개발사에 따르면 기기에서 받아쓴 글과 결정 사항·할 일이 담긴 요약이 만들어지며, 무료 플랜은 요약을 월 5회로 제한합니다.',
          },
        ],
        items: [
          '유지보수: 버전 2.1.0은 2026년 12월 23일에 업데이트되었고 앱은 2026년 9월 4일에 처음 나왔으므로 업데이트 중단 경고는 해당되지 않습니다.',
          '비용: 무료이며 AI 요약은 월 5회. Pro는 구독이고 공식 사이트에는 데스크톱 일시불 가격도 있습니다.',
          '플랫폼: iPhone과 iPad는 App Store, 공식 사이트에 따라 Mac(Apple Silicon)과 Windows. Linux는 곧 지원으로 표시됩니다.',
          '개발사: DevBytesUK. 개인정보 처리방침은 영국에 거주하는 개인의 상호라고 설명합니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, App Store 데이터이며 직접 테스트는 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Clearminutes를 설치, 실행, 측정하지 않았습니다. 아래의 속도, 정확도, 개인정보 관련 진술은 개발사의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Clearminutes를 설치하기 전에',
        content: '**무료 플랜은 AI 요약이 월 5회까지이고 휴대폰과 컴퓨터 페어링에는 양쪽 모두 Pro가 필요하므로, 의존하기 전에 필요한 기능을 확인하세요.**',
        items: [
          '스토어 페이지가 앞세우지 않는 점: [공식 사이트](https://clearminutes.app)에 따르면 Pro는 무제한 요약, 데스크톱 화자 식별, 오디오 파일 가져오기, 통화 자동 감지를 더하며, iPhone과 컴퓨터를 페어링하려면 양쪽에 Pro가 필요합니다.',
          '알려진 한계: 개발사는 정확도가 음질, 억양, 배경 소음에 따라 달라지고 화자 식별은 목소리가 뚜렷이 구별되는 소수일 때 가장 잘 작동한다고 말합니다. App Store 설명은 영어뿐이며 앱은 약 610MB입니다.',
          '주의점: [개인정보 처리방침](https://clearminutes.app/privacy)에 따르면 오디오를 선택적으로 페어링한 내 컴퓨터로 보낼 수 있고, 직접 연결이 안 되면 Cloudflare가 암호화된 바이트를 중계하며, iCloud 텍스트 보관과 클라우드 AI 키는 선택 사항입니다. 다른 사람을 녹음하려면 동의가 필요할 수 있으며 그 책임은 본인에게 있습니다.',
          '대안: [Whisper Notes](/ko/power-local-llm/whisper-notes-review), [Meetily](/ko/power-local-llm/meetily-review), [Minutes](/ko/power-local-llm/minutes-review).',
          '이 페이지가 더하는 것: 무료 한도와 Pro의 차이, 기기 요구 사양, 데이터 흐름을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Clearminutes를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-clearminutes',
        title: 'Clearminutes란?',
        content: [
          '**Clearminutes는 개발사가 오디오를 업로드하지 않는다고 말하며, 통화에 봇을 넣지 않고 내 기기에서 받아쓰기와 요약을 처리하는 비공개 회의 녹음 앱입니다.** App Store 설명에 따르면 잠금 화면, 제어 센터, 동작 버튼에서 녹음할 수 있고, 화자를 표시하며, 말한 내용을 검색하고, SRT, VTT, 일반 텍스트로 내보낼 수 있습니다. Apple Watch 앱, Siri, 단축어도 포함됩니다.',
          '개인정보 처리방침은 기기 내 받아쓰기에 WhisperKit, Parakeet, Apple Speech를 언급하고, 스토어 설명은 요약을 Apple Intelligence나 내려받은 온디바이스 모델이 작성한다고 합니다. 공식 사이트는 로컬 요약 모델을 고를 수 있는 데스크톱 앱과, Pro에서 선택적으로 쓰는 자체 Ollama 서버나 클라우드 키도 안내합니다. 운영 주체는 개인 개발자의 상호인 DevBytesUK입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**iPhone 앱은 App Store에서 설치하며, 공식 사이트에는 Mac과 Windows 다운로드 링크가 있습니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'iPhone과 iPad',
            '입수 방법': '[App Store의 Clearminutes: Local AI Notes](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)',
          },
          {
            '방법': 'Mac(Apple Silicon)과 Windows',
            '입수 방법': '[clearminutes.app](https://clearminutes.app)의 다운로드 영역',
          },
          {
            '방법': '개인정보 처리방침',
            '입수 방법': '[clearminutes.app/privacy](https://clearminutes.app/privacy)',
          },
          {
            '방법': '무료 플랜',
            '입수 방법': '로컬 받아쓰기 무제한, AI 요약 월 5회',
          },
          {
            '방법': 'Pro(iOS)',
            '입수 방법': '미국 App Store에서 월 $4.99 또는 연 $39.99',
          },
          {
            '방법': 'Pro(데스크톱)',
            '입수 방법': '공식 사이트 기준 월 £12, 연 £108, 일시불 £249',
          },
        ],
        note: '확인한 버전: 2.1.0. App Store 데이터상 2026년 12월 23일에 업데이트되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 릴리스 노트에 따르면 데스크톱 앱은 별도로 출시됩니다. 가격은 각 제공자의 것으로 Apple은 미국 달러로, 공식 사이트는 영국 파운드로 청구합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**App Store와 공식 사이트가 제시하는 최소 iOS 버전이 다르며, Mac 앱에는 Apple Silicon이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '출처의 설명': 'App Store는 iOS/iPadOS 18.0 이상, 공식 사이트는 iOS 17 이상',
          },
          {
            '항목': 'Apple Watch',
            '출처의 설명': 'App Store 기준 watchOS 10.0 이상',
          },
          {
            '항목': 'Mac 앱',
            '출처의 설명': '공식 사이트 기준 Apple Silicon(M1 이상), macOS 14.2 이상. Intel Mac 미지원',
          },
          {
            '항목': 'Windows 앱',
            '출처의 설명': '공식 사이트 기준 Windows 10 이상, 64비트',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': 'iPhone 앱은 약 610MB',
          },
          {
            '항목': '계정',
            '출처의 설명': '무료 플랜에서는 불필요',
          },
        ],
        note: '메모리 요구 사양과 속도가 공개되지 않아 내 기기에서의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 공식 사이트, 개인정보 처리방침, App Store 설명에서 가져왔으며 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹음.** 잠금 화면, 제어 센터, 동작 버튼에서 녹음할 수 있고, 충돌 후에도 저장된 받아쓰기를 복구합니다.',
          '**받아쓰기와 화자.** 기기에서 받아쓰며, 이름을 바꾸거나 합칠 수 있는 화자 라벨을 붙이고, 말한 내용을 검색할 수 있습니다.',
          '**요약.** 핵심 결정 사항과 할 일. 무료는 월 5회, Pro는 무제한이며 맞춤 프롬프트와 템플릿을 쓸 수 있습니다.',
          '**내보내기.** SRT, VTT, 일반 텍스트로 내보내며 타임스탬프와 화자 이름을 포함하거나 뺄 수 있습니다.',
          '**데스크톱과 페어링.** Mac과 Windows 앱, 그리고 iPhone에서 내 컴퓨터로 보내는 선택적 암호화 오디오 전송이 있습니다.',
          '**기타.** 사용자 사전, 군말 제거, Apple Watch 앱, Siri, 단축어.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 오디오는 기기에서 처리되어 서비스로 업로드되지 않으며, 무료 사용자는 개인 데이터를 제공하지 않고 가입도 필요 없습니다.** 데스크톱 Pro는 이메일 주소, 구독 상태, 기기 ID의 해시를 수집하고, iOS에서는 계정 연결을 선택한 경우에만 계정이 만들어집니다.',
          '2026년 10월 18일에 업데이트된 방침은 선택적 연결을 나열합니다. 페어링한 컴퓨터로의 암호화 전송, 직접 연결이 안 될 때 Cloudflare가 암호화된 바이트를 중계하는 것, 오디오는 제외하고 받아쓴 글과 요약만 담는 iCloud 보관(기본값 꺼짐)입니다. iOS 사용 분석은 동의한 경우에만 전송되고, 데스크톱 분석은 설정에서 끌 수 있으며, 공식 사이트는 쿠키 동의 후 PostHog를 사용합니다. 방침은 영국 개인정보 보호법을 기준으로 하며 불만 제기 기관으로 ICO를 안내합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 진술이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았고, 방침은 내려받는 모델의 출처를 밝히지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**회의나 강의를 녹음하는 사람**으로, 통화에 봇 없이 받아쓰기와 요약을 원하는 경우.',
          '**Mac이나 Windows PC에서도 작업하는 iPhone 사용자**로, 페어링을 위해 Pro를 받아들일 수 있는 경우.',
          '**개인정보를 중시하는 사용자**로, 기기 내 처리에 대한 개발사의 설명을 받아들일 수 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 개발사는 벤치마크를 공개하지 않았고 PromptQuorum도 녹음을 처리하지 않았습니다.',
          '**기기 내 처리 주장.** “오디오는 업로드되지 않음”은 코드나 네트워크 트래픽으로 확인하지 않았습니다.',
          '**최소 iOS 버전.** App Store는 18.0, 공식 사이트는 17이라고 하며 더 낮은 수치는 확인되지 않았습니다.',
          '**실적.** 출시 4개월이 안 됐고 개인이 운영하며, 스토어에는 평점 2건에 5.0만 표시됩니다.',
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
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '주요 차이': '화자 라벨이 있고 클라우드가 필요 없는 오프라인 음성 인식',
          },
          {
            '앱': '[Meetily](/ko/power-local-llm/meetily-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 커뮤니티 에디션 / MIT',
            '주요 차이': 'Ollama로 요약하는 오픈소스 로컬 회의 어시스턴트',
          },
          {
            '앱': '[Minutes](/ko/power-local-llm/minutes-review)',
            '플랫폼': 'Mac, Windows, Linux(CLI)',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '회의를 Markdown 파일로 저장해 MCP 클라이언트에서 쓰는 오픈소스 녹음 앱',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱 페이지에서 확인하세요. 어느 것도 Clearminutes와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Clearminutes는 무료인가요?',
            a: '앱은 무료로 내려받을 수 있고 무료 플랜은 AI 요약을 월 5회 허용합니다. Pro는 구독이며 App Store에 따르면 연간 플랜에 2주 무료 체험이 있습니다.',
          },
          {
            q: 'Clearminutes는 오프라인에서 동작하나요?',
            a: '개발사는 모든 것이 인터넷 없이 기기에서 실행된다고 말합니다. PromptQuorum은 네트워크 없이 시험하지 않았습니다.',
          },
          {
            q: 'Mac과 Windows 버전이 있나요?',
            a: '공식 사이트는 Apple Silicon Mac과 Windows 10 이상용 데스크톱 앱을 안내하고 Linux는 곧 지원이라고 합니다. App Store 설명은 iPhone과 iPad를 다룹니다.',
          },
          {
            q: 'Clearminutes는 누가 만드나요?',
            a: '개인정보 처리방침은 영국에 거주하는 개인 개발자의 상호 DevBytesUK를 밝히며 우편 주소는 없습니다.',
          },
          {
            q: 'Clearminutes의 최신 버전은 무엇인가요?',
            a: 'App Store에는 [버전 2.1.0](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589)이 2026년 12월 23일에 업데이트된 것으로 표시됩니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Clearminutes는 개발사에 따르면 iPhone, Mac, Windows PC에서 봇 없이 받아쓰기와 요약을 처리하고 페어링한 컴퓨터로의 선택적 전송도 지원하는 새로운 회의 녹음 앱입니다. 반면 무료 플랜은 AI 요약이 월 5회까지이고, 페어링은 양쪽 모두 Pro가 필요하며, 최소 iOS 버전은 출처마다 다르고, 받아쓰기 언어는 여섯 가지이며, 개인이 운영하고, 개인정보와 정확도 주장은 여기서 검증하지 않았습니다. 결제하기 전에 민감하지 않은 녹음으로 무료 플랜을 먼저 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Clearminutes 웹사이트](https://clearminutes.app) — 플랫폼, 플랜, 모델. 2026년 12월 26일 확인.',
          '[Clearminutes 개인정보 처리방침](https://clearminutes.app/privacy) — 2026년 10월 18일 업데이트.',
          '[App Store의 Clearminutes](https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589) — 버전 2.1.0, 무료, 인앱 결제, 호환성.',
          '[App Store 조회 데이터](https://itunes.apple.com/lookup?id=6795281589) — 2026년 12월 23일 업데이트 날짜.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone과 Mac용 유료 오프라인 음성 인식 앱.',
          '[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 오픈소스 로컬 회의 어시스턴트.',
          '[Minutes 리뷰](/ko/power-local-llm/minutes-review) — Markdown 파일을 저장하는 오픈소스 회의 녹음 앱.',
        ],
      },
    },
  },
}
