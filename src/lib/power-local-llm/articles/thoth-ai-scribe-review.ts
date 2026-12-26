// Thoth Review: optional cloud AI, privacy policy older than the current release, recording-law terms (FeatureAppPost)
// Slug: thoth-ai-scribe-review (tile slug thoth-ai-scribe; the tile name "Thoth" is also the old name of Row-Bot, a different app: see apps/row-bot.ts)
// Companion to: localbrief-review, lyonesse-review, whisper-notes-review
// Sources (all read 2026-12-26, no hands-on testing): thoth-app.com (home page), thoth-app.com/privacy (last updated 2026-03-24), thoth-app.com/terms,
// the App Store listing id6756965313 and the iTunes lookup API (version 2.0.1, currentVersionReleaseDate 2026-12-16, first release 2026-04-03, iOS 26.0+).
// The privacy policy and site name only the individual developer (copyright line); no address or country, so no HQ flag.
// Prices are US dollars shown by the maker (in-app purchases billed by Apple): the canonical fallback note sits in the de/fr/es/ja/pt/ko price answer.
// geo-translation: APPLIED (8 locales). ja/ko local example: the site names Japanese (not Korean) among its examples of the 99 languages (stated in features).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.thoth-app.com',
    nugget: {
      angle: 'older privacy policy',
      fact: 'The privacy policy was last updated on 24 March 2026 and names Qwen 2.5 7B and Llama 3.2 3B as local models and OpenAI, Anthropic and Google as cloud providers, while the website names Ministral 3B and Gemma 3 12B and the 2.0.1 release notes add Lumo from Proton.',
      sourceUrl: 'https://thoth-app.com/privacy/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'Thoth Review: Optional Cloud AI and an Older Privacy Policy',
    seoTitle: 'Thoth Review: Optional Cloud AI, Older Privacy Policy',
    intro: 'Thoth is a transcription and meeting-notes app for iPhone, iPad and Mac that, per its maker, records, transcribes and summarizes on the device, with cloud AI only if you add your own key. This review reflects its website, privacy policy, terms and App Store listing read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Thoth transcribes on iPhone and Mac with local AI summaries; cloud AI with your own key is optional. Free limits, Pro prices and privacy policy.',
    twitterDescription: 'Thoth transcribes on iPhone and Mac with local AI summaries; cloud AI with your own key is optional. Free limits, Pro prices and privacy policy.',
    audience: 'People who want to know where Thoth runs, which local models and cloud providers it names, what its free tier covers, and which statements its sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Thoth review',
    targetKeywords: [
      'thoth review',
      'thoth private ai scribe',
      'thoth app iphone',
      'thoth-app.com',
      'thoth pro price',
      'thoth local ai summary',
      'thoth meeting recorder mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth (version 2.0.1, updated on 16 December 2026) is a free-to-try scribe app for iPhone, iPad and Mac that transcribes with WhisperKit on the device and can summarize with a local AI model or, if you add your own API key, a cloud provider.** Its privacy policy, last updated on 24 March 2026, names different local models and fewer cloud providers than the website and the latest release notes.',
    quickAnswerTop: {
      en: {
        question: 'Does Thoth send my audio to the cloud?',
        answer: 'Per its privacy policy, no audio is ever transmitted; only transcript text goes to a cloud AI provider, and only if you supply your own key and agree to it when asked. The summaries can also run on the device with a local AI model, according to the maker.',
        bullets: [
          'Platforms: iPhone and iPad on iOS 26 or later, and Apple-silicon Macs on macOS Tahoe, per the website.',
          'Transcription: WhisperKit and CoreML, 99 languages with automatic detection, per the website.',
          'Free tier: 30 minutes per microphone recording and 10 AI actions a month.',
          'Cloud AI: OpenAI, Anthropic or Google per the policy; the 2.0.1 notes add Lumo from Proton.',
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
        label: 'Before You Install Thoth',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Thoth?',
        anchor: 'what-is-thoth',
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
            text: 'Thoth records meetings and voice notes, transcribes them with Whisper on the device, and offers summaries and chat with a local AI model or your own cloud key.',
          },
          {
            type: 'plain-terms',
            text: 'You record on the iPhone, iPad or Mac, read a transcript with speaker colors, and ask for a summary; per the maker, nothing goes to a cloud unless you add a key and agree.',
          },
        ],
        items: [
          'Maintenance: version 2.0.1 was updated on 16 December 2026 per the App Store lookup, and the app was first released on 3 April 2026; no stale-project warning applies.',
          'Local AI: the website names five on-device models, including Ministral 3B and Gemma 3 12B; the policy names Qwen 2.5 7B and Llama 3.2 3B.',
          'Cost: free to try; Pro is $6.99 a month, $39.99 a year or $49.99 once for all devices, per the website.',
          'Maker: an individual developer named on the website; no address or country is stated, so no headquarters flag is shown.',
          'Basis: website, privacy policy, terms and App Store listing read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Thoth. Accuracy, speed and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Thoth',
        content: '**Thoth’s privacy policy predates its current release, so check which local models and cloud providers your version uses before relying on any privacy statement.**',
        items: [
          'What the policy and site do not line up on: the [privacy policy](https://thoth-app.com/privacy/), last updated on 24 March 2026, names Qwen 2.5 7B and Llama 3.2 3B as local models and OpenAI, Anthropic and Google as cloud providers, while the [website](https://www.thoth-app.com) names Ministral 3B and Gemma 3 12B and the 2.0.1 release notes add Lumo from Proton.',
          'Known problem: the 2.0.1 notes say version 2.0 could freeze as soon as a recording started, which the update says is fixed.',
          'Be careful: the [terms](https://thoth-app.com/terms/) say you alone are responsible for complying with laws on recording conversations, which differ between one-party and two-party consent places; the Mac app can record meeting audio from other participants.',
          'Costs and limits: local AI models are several gigabytes per the policy, Free allows 10 AI actions a month, and cloud AI is not available in all countries per the site.',
          'Alternatives: [LocalBrief](/power-local-llm/localbrief-review), [Lyonesse](/power-local-llm/lyonesse-review) or [Whisper Notes](/power-local-llm/whisper-notes-review).',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Thoth.',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'What Is Thoth?',
        content: [
          '**Thoth is a native scribe app for Mac, iPhone and iPad that records a microphone and, on the Mac, system audio, transcribes with WhisperKit, and adds speaker detection, summaries and chat about a recording.** Per the website, the Mac app is built with SwiftUI and AppKit, and Pro on the Mac also unlocks the iPhone and iPad apps through a universal purchase.',
          'The website and the App Store name an individual developer, not a company; the privacy policy gives no address or country. The App Store lists the app in Productivity, first released on 3 April 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Thoth is downloaded from the App Store for iPhone, iPad and Mac; the website links to the same listing.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone, iPad and Mac',
            'How to get it': '[Thoth on the App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            Option: 'Website',
            'How to get it': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            Option: 'Terms',
            'How to get it': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: 'Version reviewed: 2.0.1, updated on 16 December 2026 per the App Store lookup, which is the latest upstream update at the time of checking. Free to download with in-app Pro; PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Thoth needs a recent Apple operating system, and local AI models are large downloads.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone and iPad',
            'What the sources say': 'iOS 26 or later (App Store)',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS Tahoe on Apple silicon; Intel Macs are not supported (website)',
          },
          {
            Item: 'App size',
            'What the sources say': 'About 215 MB on the App Store; local AI models are several gigabytes each (privacy policy)',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Not needed to record, transcribe or run local AI after model downloads; needed for cloud AI (website)',
          },
          {
            Item: 'Cloud AI',
            'What the sources say': 'Your own API key; not available in all countries (website)',
          },
        ],
        note: 'No RAM figure is published, so how fast local AI runs on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, privacy policy or App Store text; none has been tested.**',
        ],
        items: [
          '**Recording.** Microphone on all devices; microphone, system audio or both on the Mac, per the website.',
          '**Transcription.** WhisperKit with 99 languages, live transcript, custom vocabulary and speaker identification of up to 8 speakers on iPhone, per the App Store text.',
          '**AI assistant.** Summaries with action items, translation and chat about a recording, with a local model, Apple Intelligence on the iPhone or your own cloud key.',
          '**Anonymization.** Names, places, emails and phone numbers are replaced with tokens on the device before text goes to a cloud provider and restored afterwards, per the maker.',
          '**Export.** Free includes WAV and TXT on the Mac; Pro adds M4A, AAC, Markdown, RTF, JSON and PDF, per the website.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, Thoth processes audio and transcriptions locally, operates no servers and collects no personal data.** The only third parties it names are Apple for payments, Hugging Face for one-time model downloads and, optionally, OpenAI, Anthropic or Google when you supply a key.',
          'For cloud AI, the policy says the app asks for explicit consent first, sends only transcript text directly to the provider you chose, and never sends audio. The website adds that cloud AI may not be available in all countries.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. The policy’s date predates the current release, and PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Meeting note-takers on Apple devices** who want transcripts and summaries without a bot joining the call.',
          '**Privacy-minded users** who accept the maker’s statements and prefer local AI over a cloud key.',
          '**People with one Apple account across devices** who want a single Pro purchase for Mac, iPhone and iPad.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The website cites its own benchmarks, which PromptQuorum did not check, and PromptQuorum ran no recordings.',
          '**Privacy statements.** The on-device claims were not checked against network traffic, and the policy predates the current version.',
          '**Local model list.** The policy and the website name different local models.',
          '**Recording consent.** Whether recording a call is lawful for you is not something this review can say.',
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
            App: '[LocalBrief](/power-local-llm/localbrief-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price model': 'Free start, one-time Pro (see its review)',
            'Key difference': 'Offline meeting recorder with briefs and cross-meeting search',
          },
          {
            App: '[Lyonesse](/power-local-llm/lyonesse-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price model': 'Free download, paid plans (see its review)',
            'Key difference': 'Offline meeting notes with an Apple Watch recorder',
          },
          {
            App: '[Whisper Notes](/power-local-llm/whisper-notes-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price model': 'One-time purchase (see its review)',
            'Key difference': 'Offline transcription with speaker labels, per its review',
          },
        ],
        note: 'Competitor prices change; confirm them in each app’s listing. None was tested against Thoth.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Thoth free?',
            a: 'Per the website, it is free to try with 30 minutes per microphone recording and 10 AI actions a month. Pro costs $6.99 a month, $39.99 a year or $49.99 once for Mac, iPhone and iPad, or $3.99, $22.99 or $34.99 for iPhone and iPad only. The website shows the prices in US dollars.',
          },
          {
            q: 'Which local AI models does Thoth use?',
            a: 'The website names five on-device models, including Ministral 3B and Gemma 3 12B. The privacy policy, dated 24 March 2026, names Qwen 2.5 7B and Llama 3.2 3B run with llama.cpp. On iPhone the App Store text also mentions Apple Intelligence.',
          },
          {
            q: 'Does Thoth work offline?',
            a: 'Per the website, recording, transcription and on-device AI summaries work without internet; internet is needed only for cloud AI or model downloads. PromptQuorum has not tested this.',
          },
          {
            q: 'Can Thoth record both sides of a call?',
            a: 'Per the website, the Mac app can capture microphone and system audio. The terms leave compliance with recording laws to you.',
          },
          {
            q: 'What is the latest version of Thoth?',
            a: 'Version 2.0.1, updated on 16 December 2026 per the App Store lookup, checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Thoth is a fast-moving scribe app that, per its maker, transcribes with Whisper on the device and offers local AI summaries, with cloud AI only through your own key. Against that, its privacy policy dates from March and lists different models and providers than the current website and release notes, the free tier is limited, cloud features are region-dependent, and none of the privacy or accuracy claims was tested here. Read the policy and the terms, then try the free tier on a non-sensitive recording.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Thoth website](https://www.thoth-app.com) — features, pricing and FAQ, read 26 December 2026.',
          '[Thoth privacy policy](https://thoth-app.com/privacy/) — last updated 24 March 2026.',
          '[Thoth terms](https://thoth-app.com/terms/) — recording-law and licence terms.',
          '[Thoth on the App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — description, version 2.0.1 and release notes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LocalBrief Review](/power-local-llm/localbrief-review) — an offline meeting recorder for iPhone, iPad and Mac.',
          '[Lyonesse Review](/power-local-llm/lyonesse-review) — offline meeting notes for Apple devices.',
          '[Whisper Notes Review](/power-local-llm/whisper-notes-review) — offline transcription for iPhone and Mac with speaker labels.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Thoth Review: Optional Cloud AI and an Older Privacy Policy',
      description: 'Thoth review: iPhone, iPad and Mac transcription and meeting-notes app with local AI summaries and optional cloud AI. Free-tier limits, models, prices, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/thoth-ai-scribe-review',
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
        audienceType: 'People evaluating a transcription and meeting-notes app for Apple devices',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Thoth',
          url: 'https://www.thoth-app.com',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS, macOS',
          softwareVersion: '2.0.1',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/thoth-ai-scribe-review',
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
          name: 'Thoth Review',
          item: 'https://www.promptquorum.com/power-local-llm/thoth-ai-scribe-review',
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
    title: 'Thoth-Rezension: Optionale Cloud-KI und eine ältere Datenschutzerklärung',
    seoTitle: 'Thoth-Rezension: Optionale Cloud-KI, ältere Erklärung',
    intro: 'Thoth ist eine Transkriptions- und Meeting-Notiz-App für iPhone, iPad und Mac, die laut Hersteller auf dem Gerät aufnimmt, transkribiert und zusammenfasst, mit Cloud-KI nur bei eigenem Schlüssel. Diese Rezension gibt Website, Datenschutzerklärung, Nutzungsbedingungen und App-Store-Eintrag wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Thoth transkribiert auf iPhone und Mac mit lokaler KI für Zusammenfassungen; Cloud-KI mit eigenem Schlüssel optional. Gratis-Grenzen und Preise.',
    twitterDescription: 'Thoth transkribiert auf iPhone und Mac mit lokaler KI für Zusammenfassungen; Cloud-KI mit eigenem Schlüssel optional. Gratis-Grenzen und Preise.',
    audience: 'Menschen, die wissen möchten, wo Thoth läuft, welche lokalen Modelle und Cloud-Anbieter genannt werden, was der Gratis-Tarif abdeckt und was die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Thoth Rezension',
    targetKeywords: [
      'thoth rezension',
      'thoth private ai scribe',
      'thoth app iphone',
      'thoth-app.com',
      'thoth pro preis',
      'thoth lokale ki zusammenfassung',
      'thoth meeting recorder mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth (Version 2.0.1, aktualisiert am 16. Dezember 2026) ist eine kostenlos testbare Scribe-App für iPhone, iPad und Mac, die auf dem Gerät mit WhisperKit transkribiert und mit einem lokalen KI-Modell oder, bei eigenem API-Schlüssel, mit einem Cloud-Anbieter zusammenfassen kann.** Ihre Datenschutzerklärung, zuletzt aktualisiert am 24. März 2026, nennt andere lokale Modelle und weniger Cloud-Anbieter als die Website und die jüngsten Versionshinweise.',
    quickAnswerTop: {
      de: {
        question: 'Sendet Thoth mein Audio in die Cloud?',
        answer: 'Laut Datenschutzerklärung wird nie Audio übertragen; nur Transkripttext geht an einen Cloud-KI-Anbieter, und nur wenn Sie einen eigenen Schlüssel eintragen und auf Nachfrage zustimmen. Die Zusammenfassungen können laut Hersteller auch mit einem lokalen KI-Modell auf dem Gerät laufen.',
        bullets: [
          'Plattformen: iPhone und iPad mit iOS 26 oder neuer sowie Apple-Silicon-Macs mit macOS Tahoe, laut Website.',
          'Transkription: WhisperKit und CoreML, 99 Sprachen mit automatischer Erkennung, laut Website.',
          'Gratis-Tarif: 30 Minuten pro Mikrofonaufnahme und 10 KI-Aktionen im Monat.',
          'Cloud-KI: laut Erklärung OpenAI, Anthropic oder Google; die Hinweise zu 2.0.1 ergänzen Lumo von Proton.',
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
        label: 'Vor der Installation von Thoth',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Thoth?',
        anchor: 'what-is-thoth',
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
            text: 'Thoth nimmt Meetings und Sprachnotizen auf, transkribiert sie auf dem Gerät mit Whisper und bietet Zusammenfassungen und Chat mit einem lokalen KI-Modell oder Ihrem eigenen Cloud-Schlüssel.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nehmen auf iPhone, iPad oder Mac auf, lesen ein Transkript mit Sprecherfarben und lassen eine Zusammenfassung erstellen; laut Hersteller geht ohne eigenen Schlüssel und Ihre Zustimmung nichts in eine Cloud.',
          },
        ],
        items: [
          'Pflege: Version 2.0.1 wurde laut App-Store-Abfrage am 16. Dezember 2026 aktualisiert, die erste Veröffentlichung war am 3. April 2026; keine Warnung für ruhende Projekte.',
          'Lokale KI: Die Website nennt fünf Modelle auf dem Gerät, darunter Ministral 3B und Gemma 3 12B; die Erklärung nennt Qwen 2.5 7B und Llama 3.2 3B.',
          'Kosten: gratis testbar; Pro kostet laut Website 6,99 $ im Monat, 39,99 $ im Jahr oder einmalig 49,99 $ für alle Geräte.',
          'Hersteller: ein auf der Website genannter Einzelentwickler; Adresse und Land fehlen, daher gibt es keine Länderflagge.',
          'Grundlage: Website, Datenschutzerklärung, Bedingungen und App-Store-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Thoth weder installiert noch ausgeführt oder gemessen. Angaben zu Genauigkeit, Tempo und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Thoth',
        content: '**Die Datenschutzerklärung von Thoth ist älter als die aktuelle Version; prüfen Sie daher, welche lokalen Modelle und Cloud-Anbieter Ihre Version nutzt, bevor Sie sich auf eine Datenschutzangabe verlassen.**',
        items: [
          'Wo Erklärung und Website nicht übereinstimmen: Die [Datenschutzerklärung](https://thoth-app.com/privacy/), zuletzt aktualisiert am 24. März 2026, nennt Qwen 2.5 7B und Llama 3.2 3B als lokale Modelle sowie OpenAI, Anthropic und Google als Cloud-Anbieter, während die [Website](https://www.thoth-app.com) Ministral 3B und Gemma 3 12B nennt und die Hinweise zu 2.0.1 Lumo von Proton ergänzen.',
          'Bekanntes Problem: Laut den Hinweisen zu 2.0.1 konnte Version 2.0 gleich beim Start einer Aufnahme einfrieren; das Update soll das beheben.',
          'Zur Vorsicht: Die [Bedingungen](https://thoth-app.com/terms/) legen die Einhaltung der Gesetze zur Aufzeichnung von Gesprächen allein in Ihre Verantwortung; diese unterscheiden sich zwischen Orten mit Einwilligung einer Partei und aller Parteien, und die Mac-App kann Meeting-Audio anderer Teilnehmer aufnehmen.',
          'Kosten und Grenzen: Lokale KI-Modelle sind laut Erklärung mehrere Gigabyte groß, Free erlaubt 10 KI-Aktionen im Monat, und Cloud-KI ist laut Website nicht in allen Ländern verfügbar.',
          'Alternativen: [LocalBrief](/de/power-local-llm/localbrief-review), [Lyonesse](/de/power-local-llm/lyonesse-review) oder [Whisper Notes](/de/power-local-llm/whisper-notes-review).',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Thoth weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'Was ist Thoth?',
        content: [
          '**Thoth ist eine native Scribe-App für Mac, iPhone und iPad, die ein Mikrofon und auf dem Mac auch Systemaudio aufnimmt, mit WhisperKit transkribiert und Sprechererkennung, Zusammenfassungen und Chat zu einer Aufnahme ergänzt.** Laut Website ist die Mac-App mit SwiftUI und AppKit gebaut, und Pro auf dem Mac schaltet per Universalkauf auch die Apps für iPhone und iPad frei.',
          'Als Entwickler nennen Website und App Store eine Einzelperson, kein Unternehmen; die Datenschutzerklärung nennt keine Adresse und kein Land. Der App Store führt die App unter Produktivität, erstmals veröffentlicht am 3. April 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Thoth wird aus dem App Store für iPhone, iPad und Mac geladen; die Website verlinkt denselben Eintrag.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone, iPad und Mac',
            'So bekommen Sie sie': '[Thoth im App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            Option: 'Website',
            'So bekommen Sie sie': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie sie': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            Option: 'Bedingungen',
            'So bekommen Sie sie': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: 'Geprüfte Version: 2.0.1, laut App-Store-Abfrage am 16. Dezember 2026 aktualisiert; das ist das letzte Upstream-Update zum Prüfzeitpunkt. Kostenloser Download mit optionalem Pro-Kauf in der App; PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Thoth braucht ein aktuelles Apple-Betriebssystem, und lokale KI-Modelle sind große Downloads.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'iPhone und iPad',
            'Was die Quellen sagen': 'iOS 26 oder neuer (App Store)',
          },
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'macOS Tahoe auf Apple Silicon; Intel-Macs werden nicht unterstützt (Website)',
          },
          {
            Punkt: 'App-Größe',
            'Was die Quellen sagen': 'Etwa 215 MB im App Store; lokale KI-Modelle sind jeweils mehrere Gigabyte groß (Datenschutzerklärung)',
          },
          {
            Punkt: 'Internet',
            'Was die Quellen sagen': 'Zum Aufnehmen, Transkribieren und für lokale KI nach dem Modell-Download nicht nötig; für Cloud-KI nötig (Website)',
          },
          {
            Punkt: 'Cloud-KI',
            'Was die Quellen sagen': 'Eigener API-Schlüssel; nicht in allen Ländern verfügbar (Website)',
          },
        ],
        note: 'Es wird kein RAM-Wert genannt, daher ist unbekannt, wie schnell lokale KI auf Ihrem Gerät läuft.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus Website, Datenschutzerklärung oder App-Store-Text; keiner wurde getestet.**',
        ],
        items: [
          '**Aufnahme.** Mikrofon auf allen Geräten; auf dem Mac Mikrofon, Systemaudio oder beides, laut Website.',
          '**Transkription.** WhisperKit mit 99 Sprachen, Live-Transkript, eigenem Vokabular und Sprechererkennung für bis zu 8 Sprecher auf dem iPhone, laut App-Store-Text.',
          '**KI-Assistent.** Zusammenfassungen mit Aufgaben, Übersetzung und Chat zu einer Aufnahme, mit einem lokalen Modell, Apple Intelligence auf dem iPhone oder Ihrem eigenen Cloud-Schlüssel.',
          '**Anonymisierung.** Namen, Orte, E-Mail-Adressen und Telefonnummern werden laut Hersteller auf dem Gerät durch Platzhalter ersetzt, bevor Text an einen Cloud-Anbieter geht, und danach wiederhergestellt.',
          '**Export.** Free umfasst auf dem Mac WAV und TXT; Pro ergänzt M4A, AAC, Markdown, RTF, JSON und PDF, laut Website.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung verarbeitet Thoth Audio und Transkripte lokal, betreibt keine Server und erhebt keine personenbezogenen Daten.** Als Dritte nennt sie nur Apple für Zahlungen, Hugging Face für einmalige Modell-Downloads und optional OpenAI, Anthropic oder Google, wenn Sie einen Schlüssel eintragen.',
          'Bei Cloud-KI holt die App laut Erklärung zuerst ausdrücklich Ihre Zustimmung ein, sendet nur Transkripttext direkt an den gewählten Anbieter und nie Audio. Die Website ergänzt, dass Cloud-KI nicht in allen Ländern verfügbar sein kann.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. Das Datum der Erklärung liegt vor der aktuellen Version, und PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Meeting-Protokollierende auf Apple-Geräten**, die Transkripte und Zusammenfassungen ohne Bot im Gespräch wollen.',
          '**Datenschutzbewusste Nutzer**, die die Aussagen des Herstellers akzeptieren und lokale KI einem Cloud-Schlüssel vorziehen.',
          '**Menschen mit einem Apple-Konto auf mehreren Geräten**, die einen einzigen Pro-Kauf für Mac, iPhone und iPad wünschen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Die Website nennt eigene Messwerte, die PromptQuorum nicht geprüft hat, und PromptQuorum hat keine Aufnahmen getestet.',
          '**Datenschutzangaben.** Die Aussagen zur Verarbeitung auf dem Gerät wurden nicht am Netzwerkverkehr geprüft, und die Erklärung ist älter als die aktuelle Version.',
          '**Liste der lokalen Modelle.** Erklärung und Website nennen unterschiedliche lokale Modelle.',
          '**Einwilligung zur Aufnahme.** Ob die Aufnahme eines Gesprächs für Sie zulässig ist, kann diese Rezension nicht sagen.',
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
            App: '[LocalBrief](/de/power-local-llm/localbrief-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preismodell: 'Gratis-Start, Pro einmalig (siehe dortige Rezension)',
            'Wichtigster Unterschied': 'Offline-Meeting-Recorder mit Zusammenfassungen und meetingübergreifender Suche',
          },
          {
            App: '[Lyonesse](/de/power-local-llm/lyonesse-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preismodell: 'Gratis-Download, kostenpflichtige Pläne (siehe dortige Rezension)',
            'Wichtigster Unterschied': 'Offline-Meeting-Notizen mit Apple-Watch-Recorder',
          },
          {
            App: '[Whisper Notes](/de/power-local-llm/whisper-notes-review)',
            Plattformen: 'iPhone, iPad, Mac',
            Preismodell: 'Einmalkauf (siehe dortige Rezension)',
            'Wichtigster Unterschied': 'Offline-Transkription mit Sprecherzuordnung laut eigener Rezension',
          },
        ],
        note: 'Preise der Wettbewerber ändern sich; prüfen Sie sie im jeweiligen Eintrag. Keine App wurde gegen Thoth getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Thoth kostenlos?',
            a: 'Laut Website ist die App gratis testbar mit 30 Minuten pro Mikrofonaufnahme und 10 KI-Aktionen im Monat. Pro kostet 6,99 $ im Monat, 39,99 $ im Jahr oder einmalig 49,99 $ für Mac, iPhone und iPad, für nur iPhone und iPad 3,99 $, 22,99 $ oder 34,99 $. Die Website nennt die Preise in US-Dollar. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          },
          {
            q: 'Welche lokalen KI-Modelle nutzt Thoth?',
            a: 'Die Website nennt fünf Modelle auf dem Gerät, darunter Ministral 3B und Gemma 3 12B. Die Datenschutzerklärung vom 24. März 2026 nennt Qwen 2.5 7B und Llama 3.2 3B, ausgeführt mit llama.cpp. Auf dem iPhone erwähnt der App-Store-Text außerdem Apple Intelligence.',
          },
          {
            q: 'Funktioniert Thoth offline?',
            a: 'Laut Website funktionieren Aufnahme, Transkription und Zusammenfassungen mit KI auf dem Gerät ohne Internet; Internet braucht es nur für Cloud-KI oder Modell-Downloads. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Kann Thoth beide Seiten eines Gesprächs aufnehmen?',
            a: 'Laut Website kann die Mac-App Mikrofon und Systemaudio erfassen. Die Einhaltung der Gesetze zur Gesprächsaufzeichnung überlassen die Bedingungen Ihnen.',
          },
          {
            q: 'Was ist die aktuelle Version von Thoth?',
            a: 'Version 2.0.1, laut App-Store-Abfrage am 16. Dezember 2026 aktualisiert, geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Thoth ist eine schnell weiterentwickelte Scribe-App, die laut Hersteller mit Whisper auf dem Gerät transkribiert und lokale KI-Zusammenfassungen bietet, mit Cloud-KI nur über Ihren eigenen Schlüssel. Dagegen stammt die Datenschutzerklärung vom März und nennt andere Modelle und Anbieter als die aktuelle Website und die Versionshinweise, der Gratis-Tarif ist begrenzt, Cloud-Funktionen hängen vom Land ab, und keine Angabe zu Datenschutz oder Genauigkeit wurde hier getestet. Lesen Sie Erklärung und Bedingungen und probieren Sie den Gratis-Tarif an einer unkritischen Aufnahme.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Thoth-Website](https://www.thoth-app.com) — Funktionen, Preise und FAQ, gelesen am 26. Dezember 2026.',
          '[Thoth-Datenschutzerklärung](https://thoth-app.com/privacy/) — zuletzt aktualisiert am 24. März 2026.',
          '[Thoth-Bedingungen](https://thoth-app.com/terms/) — Regeln zu Aufnahmegesetzen und Lizenz.',
          '[Thoth im App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — Beschreibung, Version 2.0.1 und Versionshinweise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LocalBrief-Rezension](/de/power-local-llm/localbrief-review) — ein Offline-Meeting-Recorder für iPhone, iPad und Mac.',
          '[Lyonesse-Rezension](/de/power-local-llm/lyonesse-review) — Offline-Meeting-Notizen für Apple-Geräte.',
          '[Whisper-Notes-Rezension](/de/power-local-llm/whisper-notes-review) — Offline-Transkription für iPhone und Mac mit Sprecherzuordnung.',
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
    title: 'Reseña de Thoth: IA en la nube opcional y una política de privacidad anterior',
    seoTitle: 'Reseña de Thoth: IA en la nube opcional, política antigua',
    intro: 'Thoth es una app de transcripción y notas de reuniones para iPhone, iPad y Mac que, según su creador, graba, transcribe y resume en el dispositivo, con IA en la nube solo si añades tu propia clave. Esta reseña recoge su sitio web, su política de privacidad, sus términos y su ficha de la App Store, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Thoth transcribe en iPhone y Mac con IA local para los resúmenes; la IA en la nube con tu clave es opcional. Límites del plan gratis, precios y privacidad.',
    twitterDescription: 'Thoth transcribe en iPhone y Mac con IA local para los resúmenes; la IA en la nube con tu clave es opcional. Límites del plan gratis, precios y privacidad.',
    audience: 'Personas que quieren saber dónde se ejecuta Thoth, qué modelos locales y proveedores en la nube nombra, qué cubre su plan gratis y qué dejan sin confirmar sus fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Thoth',
    targetKeywords: [
      'reseña thoth',
      'thoth private ai scribe',
      'app thoth iphone',
      'thoth-app.com',
      'precio thoth pro',
      'thoth resumen ia local',
      'thoth grabadora reuniones mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth (versión 2.0.1, actualizada el 16 de diciembre de 2026) es una app de transcripción gratuita de probar para iPhone, iPad y Mac que transcribe con WhisperKit en el dispositivo y puede resumir con un modelo de IA local o, si añades tu propia clave de API, con un proveedor en la nube.** Su política de privacidad, actualizada por última vez el 24 de marzo de 2026, nombra otros modelos locales y menos proveedores en la nube que el sitio web y las últimas notas de versión.',
    quickAnswerTop: {
      es: {
        question: '¿Thoth envía mi audio a la nube?',
        answer: 'Según su política de privacidad, nunca se transmite audio; solo el texto de la transcripción va a un proveedor de IA en la nube, y solo si aportas tu propia clave y aceptas cuando se te pregunta. Según el creador, los resúmenes también pueden ejecutarse en el dispositivo con un modelo de IA local.',
        bullets: [
          'Plataformas: iPhone y iPad con iOS 26 o posterior, y Mac con Apple silicon y macOS Tahoe, según el sitio web.',
          'Transcripción: WhisperKit y CoreML, 99 idiomas con detección automática, según el sitio web.',
          'Plan gratis: 30 minutos por grabación con micrófono y 10 acciones de IA al mes.',
          'IA en la nube: OpenAI, Anthropic o Google según la política; las notas de 2.0.1 añaden Lumo, de Proton.',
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
        label: 'Antes de instalar Thoth',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Thoth?',
        anchor: 'what-is-thoth',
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
            text: 'Thoth graba reuniones y notas de voz, las transcribe en el dispositivo con Whisper y ofrece resúmenes y chat con un modelo de IA local o con tu propia clave en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Grabas en el iPhone, el iPad o el Mac, lees una transcripción con colores por hablante y pides un resumen; según el creador, nada va a la nube salvo que añadas una clave y aceptes.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.0.1 se actualizó el 16 de diciembre de 2026 según la consulta a la App Store, y la app salió por primera vez el 3 de abril de 2026; no se aplica aviso de proyecto inactivo.',
          'IA local: el sitio web nombra cinco modelos en el dispositivo, entre ellos Ministral 3B y Gemma 3 12B; la política nombra Qwen 2.5 7B y Llama 3.2 3B.',
          'Coste: gratis para probar; según el sitio, Pro cuesta 6,99 $ al mes, 39,99 $ al año o 49,99 $ de una vez para todos los dispositivos.',
          'Creador: un desarrollador individual nombrado en el sitio; no se indican dirección ni país, por lo que no se muestra bandera de sede.',
          'Base: sitio web, política de privacidad, términos y ficha de la App Store leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Thoth. Las afirmaciones sobre precisión, velocidad y privacidad son del creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Thoth',
        content: '**La política de privacidad de Thoth es anterior a la versión actual; comprueba qué modelos locales y proveedores en la nube usa tu versión antes de fiarte de una afirmación de privacidad.**',
        items: [
          'En qué no coinciden la política y el sitio: la [política de privacidad](https://thoth-app.com/privacy/), actualizada por última vez el 24 de marzo de 2026, nombra Qwen 2.5 7B y Llama 3.2 3B como modelos locales y OpenAI, Anthropic y Google como proveedores en la nube, mientras que el [sitio web](https://www.thoth-app.com) nombra Ministral 3B y Gemma 3 12B y las notas de 2.0.1 añaden Lumo, de Proton.',
          'Problema conocido: las notas de 2.0.1 dicen que la versión 2.0 podía bloquearse en cuanto empezaba una grabación, y que la actualización lo corrige.',
          'Ten cuidado: los [términos](https://thoth-app.com/terms/) dejan solo en tus manos el cumplimiento de las leyes sobre grabación de conversaciones, que difieren entre lugares donde basta el consentimiento de una parte y donde hace falta el de todas; la app para Mac puede grabar el audio de otros participantes de una reunión.',
          'Costes y límites: los modelos de IA locales ocupan varios gigabytes según la política, Free permite 10 acciones de IA al mes y la IA en la nube no está disponible en todos los países según el sitio.',
          'Alternativas: [LocalBrief](/es/power-local-llm/localbrief-review), [Lyonesse](/es/power-local-llm/lyonesse-review) o [Whisper Notes](/es/power-local-llm/whisper-notes-review).',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Thoth.',
      },
      overview: {
        id: 'what-is-thoth',
        title: '¿Qué es Thoth?',
        content: [
          '**Thoth es una app nativa de transcripción para Mac, iPhone y iPad que graba un micrófono y, en el Mac, el audio del sistema, transcribe con WhisperKit y añade detección de hablantes, resúmenes y chat sobre una grabación.** Según el sitio web, la app para Mac está hecha con SwiftUI y AppKit, y Pro en el Mac también desbloquea las apps de iPhone y iPad mediante una compra universal.',
          'El sitio web y la App Store señalan como desarrollador a una persona individual, no a una empresa; la política de privacidad no indica dirección ni país. La App Store la clasifica en Productividad y su primera publicación fue el 3 de abril de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Thoth se descarga desde la App Store para iPhone, iPad y Mac; el sitio web enlaza a la misma ficha.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone, iPad y Mac',
            'Cómo conseguirla': '[Thoth en la App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            'Opción': 'Términos',
            'Cómo conseguirla': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: 'Versión revisada: 2.0.1, actualizada el 16 de diciembre de 2026 según la consulta a la App Store, la última actualización del proyecto en el momento de la comprobación. Descarga gratuita con compra Pro opcional dentro de la app; PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Thoth necesita un sistema operativo de Apple reciente, y los modelos de IA locales son descargas grandes.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone e iPad',
            'Qué dicen las fuentes': 'iOS 26 o posterior (App Store)',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS Tahoe con Apple silicon; los Mac Intel no son compatibles (sitio web)',
          },
          {
            Elemento: 'Tamaño de la app',
            'Qué dicen las fuentes': 'Unos 215 MB en la App Store; los modelos de IA locales ocupan varios gigabytes cada uno (política de privacidad)',
          },
          {
            Elemento: 'Internet',
            'Qué dicen las fuentes': 'No hace falta para grabar, transcribir ni usar IA local tras descargar los modelos; sí para la IA en la nube (sitio web)',
          },
          {
            Elemento: 'IA en la nube',
            'Qué dicen las fuentes': 'Tu propia clave de API; no disponible en todos los países (sitio web)',
          },
        ],
        note: 'No se publica ninguna cifra de RAM, así que se desconoce la velocidad de la IA local en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del sitio web, la política de privacidad o el texto de la App Store; nada se ha probado.**',
        ],
        items: [
          '**Grabación.** Micrófono en todos los dispositivos; micrófono, audio del sistema o ambos en el Mac, según el sitio web.',
          '**Transcripción.** WhisperKit con 99 idiomas, transcripción en directo, vocabulario personalizado e identificación de hasta 8 hablantes en el iPhone, según el texto de la App Store.',
          '**Asistente de IA.** Resúmenes con tareas, traducción y chat sobre una grabación, con un modelo local, Apple Intelligence en el iPhone o tu propia clave en la nube.',
          '**Anonimización.** Según el creador, nombres, lugares, correos y teléfonos se sustituyen por marcadores en el dispositivo antes de que el texto llegue a un proveedor en la nube y se restauran después.',
          '**Exportación.** Free incluye WAV y TXT en el Mac; Pro añade M4A, AAC, Markdown, RTF, JSON y PDF, según el sitio web.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, Thoth procesa el audio y las transcripciones de forma local, no opera servidores y no recoge datos personales.** Los únicos terceros que nombra son Apple para los pagos, Hugging Face para las descargas únicas de modelos y, de forma opcional, OpenAI, Anthropic o Google si aportas una clave.',
          'Para la IA en la nube, la política dice que la app pide antes tu consentimiento explícito, envía solo texto de la transcripción directamente al proveedor elegido y nunca envía audio. El sitio web añade que la IA en la nube puede no estar disponible en todos los países.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de auditoría. La fecha de la política es anterior a la versión actual y PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quien toma notas de reuniones en dispositivos Apple** y quiere transcripciones y resúmenes sin un bot en la llamada.',
          '**Usuarios atentos a la privacidad** que aceptan las declaraciones del creador y prefieren la IA local a una clave en la nube.',
          '**Personas con una misma cuenta de Apple en varios dispositivos** que quieren una única compra Pro para Mac, iPhone y iPad.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** El sitio cita sus propias mediciones, que PromptQuorum no revisó, y PromptQuorum no probó grabaciones.',
          '**Declaraciones de privacidad.** Las afirmaciones sobre el procesamiento en el dispositivo no se contrastaron con el tráfico de red, y la política es anterior a la versión actual.',
          '**Lista de modelos locales.** La política y el sitio web nombran modelos locales distintos.',
          '**Consentimiento para grabar.** Si grabar una llamada es lícito en tu caso es algo que esta reseña no puede decir.',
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
            App: '[LocalBrief](/es/power-local-llm/localbrief-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de precio': 'Inicio gratis, Pro de pago único (consulta su reseña)',
            'Diferencia clave': 'Grabadora de reuniones sin conexión con resúmenes y búsqueda entre reuniones',
          },
          {
            App: '[Lyonesse](/es/power-local-llm/lyonesse-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de precio': 'Descarga gratis, planes de pago (consulta su reseña)',
            'Diferencia clave': 'Notas de reuniones sin conexión con grabadora para Apple Watch',
          },
          {
            App: '[Whisper Notes](/es/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de precio': 'Compra única (consulta su reseña)',
            'Diferencia clave': 'Transcripción sin conexión con etiquetas de hablante, según su reseña',
          },
        ],
        note: 'Los precios de la competencia cambian; confírmalos en la ficha de cada app. Ninguna se probó frente a Thoth.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Thoth?',
            a: 'Según el sitio web, es gratis para probar con 30 minutos por grabación con micrófono y 10 acciones de IA al mes. Pro cuesta 6,99 $ al mes, 39,99 $ al año o 49,99 $ de una vez para Mac, iPhone y iPad, o 3,99 $, 22,99 $ o 34,99 $ solo para iPhone y iPad. El sitio muestra los precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.',
          },
          {
            q: '¿Qué modelos de IA locales usa Thoth?',
            a: 'El sitio web nombra cinco modelos en el dispositivo, entre ellos Ministral 3B y Gemma 3 12B. La política de privacidad, del 24 de marzo de 2026, nombra Qwen 2.5 7B y Llama 3.2 3B ejecutados con llama.cpp. En el iPhone, el texto de la App Store menciona además Apple Intelligence.',
          },
          {
            q: '¿Funciona Thoth sin conexión?',
            a: 'Según el sitio web, la grabación, la transcripción y los resúmenes con IA en el dispositivo funcionan sin internet; solo hace falta para la IA en la nube o para descargar modelos. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Puede Thoth grabar ambos lados de una llamada?',
            a: 'Según el sitio web, la app para Mac puede capturar el micrófono y el audio del sistema. Los términos dejan en tus manos el cumplimiento de las leyes de grabación.',
          },
          {
            q: '¿Cuál es la última versión de Thoth?',
            a: 'La versión 2.0.1, actualizada el 16 de diciembre de 2026 según la consulta a la App Store, comprobada el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Thoth es una app de transcripción en rápida evolución que, según su creador, transcribe con Whisper en el dispositivo y ofrece resúmenes con IA local, con IA en la nube solo mediante tu propia clave. En contra, su política de privacidad es de marzo y nombra otros modelos y proveedores que el sitio y las notas de versión actuales, el plan gratis es limitado, las funciones en la nube dependen del país y ninguna afirmación de privacidad o precisión se probó aquí. Lee la política y los términos y prueba el plan gratis con una grabación no sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Thoth](https://www.thoth-app.com) — funciones, precios y preguntas frecuentes, leído el 26 de diciembre de 2026.',
          '[Política de privacidad de Thoth](https://thoth-app.com/privacy/) — última actualización el 24 de marzo de 2026.',
          '[Términos de Thoth](https://thoth-app.com/terms/) — reglas sobre grabación y licencia.',
          '[Thoth en la App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — descripción, versión 2.0.1 y notas de la versión.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LocalBrief](/es/power-local-llm/localbrief-review) — una grabadora de reuniones sin conexión para iPhone, iPad y Mac.',
          '[Reseña de Lyonesse](/es/power-local-llm/lyonesse-review) — notas de reuniones sin conexión para equipos Apple.',
          '[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — transcripción sin conexión para iPhone y Mac con etiquetas de hablante.',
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
    title: 'Avis sur Thoth : IA cloud facultative et politique de confidentialité plus ancienne',
    seoTitle: 'Avis sur Thoth : IA cloud facultative, politique ancienne',
    intro: 'Thoth est une application de transcription et de notes de réunion pour iPhone, iPad et Mac qui, selon son éditeur, enregistre, transcrit et résume sur l’appareil, avec une IA cloud seulement si vous ajoutez votre propre clé. Cet avis reprend son site, sa politique de confidentialité, ses conditions et sa fiche App Store, consultés le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Thoth transcrit sur iPhone et Mac avec une IA locale pour les résumés ; l’IA cloud avec votre clé est facultative. Limites gratuites, prix, vie privée.',
    twitterDescription: 'Thoth transcrit sur iPhone et Mac avec une IA locale pour les résumés ; l’IA cloud avec votre clé est facultative. Limites gratuites, prix, vie privée.',
    audience: 'Les personnes qui veulent savoir où Thoth s’exécute, quels modèles locaux et fournisseurs cloud il cite, ce que couvre son offre gratuite et ce que ses sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Thoth',
    targetKeywords: [
      'avis thoth',
      'thoth private ai scribe',
      'application thoth iphone',
      'thoth-app.com',
      'prix thoth pro',
      'thoth résumé ia locale',
      'thoth enregistreur réunion mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth (version 2.0.1, mise à jour le 16 décembre 2026) est une application de transcription à essayer gratuitement sur iPhone, iPad et Mac, qui transcrit avec WhisperKit sur l’appareil et peut résumer avec un modèle d’IA local ou, si vous ajoutez votre propre clé d’API, avec un fournisseur cloud.** Sa politique de confidentialité, mise à jour le 24 mars 2026, cite d’autres modèles locaux et moins de fournisseurs cloud que le site et les dernières notes de version.',
    quickAnswerTop: {
      fr: {
        question: 'Thoth envoie-t-il mon audio dans le cloud ?',
        answer: 'Selon sa politique de confidentialité, aucun audio n’est jamais transmis ; seul le texte de la transcription part vers un fournisseur d’IA cloud, et seulement si vous fournissez votre propre clé et acceptez quand on vous le demande. Selon l’éditeur, les résumés peuvent aussi s’exécuter sur l’appareil avec un modèle d’IA local.',
        bullets: [
          'Plateformes : iPhone et iPad sous iOS 26 ou plus récent, et Mac Apple silicon sous macOS Tahoe, selon le site.',
          'Transcription : WhisperKit et CoreML, 99 langues avec détection automatique, selon le site.',
          'Offre gratuite : 30 minutes par enregistrement au micro et 10 actions d’IA par mois.',
          'IA cloud : OpenAI, Anthropic ou Google selon la politique ; les notes de la 2.0.1 ajoutent Lumo, de Proton.',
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
        label: 'Avant d’installer Thoth',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Thoth ?',
        anchor: 'what-is-thoth',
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
            text: 'Thoth enregistre réunions et notes vocales, les transcrit sur l’appareil avec Whisper et propose des résumés et un chat avec un modèle d’IA local ou votre propre clé cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Vous enregistrez sur iPhone, iPad ou Mac, vous lisez une transcription avec des couleurs par locuteur et vous demandez un résumé ; selon l’éditeur, rien ne part vers un cloud sans votre clé et votre accord.',
          },
        ],
        items: [
          'Maintenance : la version 2.0.1 a été mise à jour le 16 décembre 2026 selon la requête App Store, et l’application est sortie le 3 avril 2026 ; aucun avertissement de projet inactif ne s’applique.',
          'IA locale : le site cite cinq modèles sur l’appareil, dont Ministral 3B et Gemma 3 12B ; la politique cite Qwen 2.5 7B et Llama 3.2 3B.',
          'Coût : essai gratuit ; selon le site, Pro coûte 6,99 $ par mois, 39,99 $ par an ou 49,99 $ en une fois pour tous les appareils.',
          'Éditeur : un développeur individuel nommé sur le site ; ni adresse ni pays indiqués, donc aucun drapeau de siège.',
          'Base : site, politique de confidentialité, conditions et fiche App Store consultés le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Thoth. Les affirmations sur la précision, la vitesse et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Thoth',
        content: '**La politique de confidentialité de Thoth est antérieure à sa version actuelle ; vérifiez quels modèles locaux et fournisseurs cloud votre version utilise avant de vous fier à une déclaration de confidentialité.**',
        items: [
          'Ce sur quoi la politique et le site divergent : la [politique de confidentialité](https://thoth-app.com/privacy/), mise à jour le 24 mars 2026, cite Qwen 2.5 7B et Llama 3.2 3B comme modèles locaux et OpenAI, Anthropic et Google comme fournisseurs cloud, alors que le [site](https://www.thoth-app.com) cite Ministral 3B et Gemma 3 12B et que les notes de la 2.0.1 ajoutent Lumo, de Proton.',
          'Problème connu : les notes de la 2.0.1 indiquent que la version 2.0 pouvait se figer dès le début d’un enregistrement, ce que la mise à jour dit avoir corrigé.',
          'À noter : les [conditions](https://thoth-app.com/terms/) font de vous seul le responsable du respect des lois sur l’enregistrement des conversations, qui diffèrent selon que le consentement d’une seule partie ou de toutes est requis ; l’application Mac peut enregistrer l’audio des autres participants d’une réunion.',
          'Coûts et limites : les modèles d’IA locaux pèsent plusieurs gigaoctets selon la politique, Free permet 10 actions d’IA par mois et l’IA cloud n’est pas disponible dans tous les pays selon le site.',
          'Alternatives : [LocalBrief](/fr/power-local-llm/localbrief-review), [Lyonesse](/fr/power-local-llm/lyonesse-review) ou [Whisper Notes](/fr/power-local-llm/whisper-notes-review).',
        ],
        note: 'Consulté le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Thoth.',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'Qu’est-ce que Thoth ?',
        content: [
          '**Thoth est une application native de transcription pour Mac, iPhone et iPad qui enregistre un micro et, sur Mac, l’audio système, transcrit avec WhisperKit et ajoute détection des locuteurs, résumés et chat sur un enregistrement.** Selon le site, l’application Mac est construite avec SwiftUI et AppKit, et Pro sur Mac déverrouille aussi les applications iPhone et iPad par un achat universel.',
          'Le site et l’App Store désignent un développeur individuel, et non une entreprise ; la politique de confidentialité n’indique ni adresse ni pays. L’App Store la classe dans Productivité, avec une première sortie le 3 avril 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Thoth se télécharge depuis l’App Store pour iPhone, iPad et Mac ; le site renvoie vers la même fiche.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone, iPad et Mac',
            'Comment l’obtenir': '[Thoth sur l’App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            Option: 'Conditions',
            'Comment l’obtenir': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: 'Version examinée : 2.0.1, mise à jour le 16 décembre 2026 selon la requête App Store, soit la dernière mise à jour amont au moment de la vérification. Téléchargement gratuit avec achat Pro facultatif dans l’application ; PromptQuorum n’a pas installé l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Thoth exige un système Apple récent, et les modèles d’IA locaux sont de gros téléchargements.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone et iPad',
            'Ce que disent les sources': 'iOS 26 ou plus récent (App Store)',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS Tahoe sur Apple silicon ; les Mac Intel ne sont pas pris en charge (site)',
          },
          {
            'Élément': 'Taille de l’application',
            'Ce que disent les sources': 'Environ 215 Mo sur l’App Store ; les modèles d’IA locaux pèsent plusieurs gigaoctets chacun (politique de confidentialité)',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Inutile pour enregistrer, transcrire ou utiliser l’IA locale après le téléchargement des modèles ; nécessaire pour l’IA cloud (site)',
          },
          {
            'Élément': 'IA cloud',
            'Ce que disent les sources': 'Votre propre clé d’API ; non disponible dans tous les pays (site)',
          },
        ],
        note: 'Aucune valeur de RAM n’est publiée ; la vitesse de l’IA locale sur votre appareil est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, de la politique de confidentialité ou du texte de l’App Store ; rien n’a été testé.**',
        ],
        items: [
          '**Enregistrement.** Micro sur tous les appareils ; micro, audio système ou les deux sur Mac, selon le site.',
          '**Transcription.** WhisperKit avec 99 langues, transcription en direct, vocabulaire personnalisé et identification de jusqu’à 8 locuteurs sur iPhone, selon le texte de l’App Store.',
          '**Assistant IA.** Résumés avec tâches, traduction et chat sur un enregistrement, avec un modèle local, Apple Intelligence sur iPhone ou votre propre clé cloud.',
          '**Anonymisation.** Selon l’éditeur, noms, lieux, e-mails et numéros de téléphone sont remplacés par des jetons sur l’appareil avant l’envoi du texte à un fournisseur cloud, puis rétablis ensuite.',
          '**Export.** Free inclut WAV et TXT sur Mac ; Pro ajoute M4A, AAC, Markdown, RTF, JSON et PDF, selon le site.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, Thoth traite l’audio et les transcriptions en local, n’exploite aucun serveur et ne collecte aucune donnée personnelle.** Les seuls tiers qu’elle cite sont Apple pour les paiements, Hugging Face pour les téléchargements uniques de modèles et, en option, OpenAI, Anthropic ou Google si vous fournissez une clé.',
          'Pour l’IA cloud, la politique indique que l’application demande d’abord votre consentement explicite, n’envoie que le texte de la transcription directement au fournisseur choisi et jamais d’audio. Le site ajoute que l’IA cloud peut ne pas être disponible dans tous les pays.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. La date de la politique précède la version actuelle, et PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les preneurs de notes de réunion sur appareils Apple** qui veulent transcriptions et résumés sans bot dans l’appel.',
          '**Les utilisateurs soucieux de confidentialité** qui acceptent les déclarations de l’éditeur et préfèrent l’IA locale à une clé cloud.',
          '**Les personnes avec un même compte Apple sur plusieurs appareils** qui veulent un seul achat Pro pour Mac, iPhone et iPad.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Le site cite ses propres mesures, que PromptQuorum n’a pas vérifiées, et PromptQuorum n’a testé aucun enregistrement.',
          '**Déclarations de confidentialité.** Les affirmations de traitement sur l’appareil n’ont pas été vérifiées sur le trafic réseau, et la politique est antérieure à la version actuelle.',
          '**Liste des modèles locaux.** La politique et le site citent des modèles locaux différents.',
          '**Consentement à l’enregistrement.** Savoir si enregistrer un appel est licite pour vous, cet avis ne peut pas le dire.',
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
            App: '[LocalBrief](/fr/power-local-llm/localbrief-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Modèle de prix': 'Départ gratuit, Pro à achat unique (voir sa fiche)',
            'Différence clé': 'Enregistreur de réunions hors ligne avec synthèses et recherche entre réunions',
          },
          {
            App: '[Lyonesse](/fr/power-local-llm/lyonesse-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Modèle de prix': 'Téléchargement gratuit, formules payantes (voir sa fiche)',
            'Différence clé': 'Notes de réunion hors ligne avec enregistreur Apple Watch',
          },
          {
            App: '[Whisper Notes](/fr/power-local-llm/whisper-notes-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Modèle de prix': 'Achat unique (voir sa fiche)',
            'Différence clé': 'Transcription hors ligne avec identification des locuteurs, selon sa fiche',
          },
        ],
        note: 'Les prix des concurrents changent ; vérifiez-les sur la fiche de chaque application. Aucune n’a été testée face à Thoth.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Thoth est-il gratuit ?',
            a: 'Selon le site, l’application est gratuite à l’essai avec 30 minutes par enregistrement au micro et 10 actions d’IA par mois. Pro coûte 6,99 $ par mois, 39,99 $ par an ou 49,99 $ en une fois pour Mac, iPhone et iPad, ou 3,99 $, 22,99 $ ou 34,99 $ pour iPhone et iPad seulement. Le site affiche les prix en dollars américains. Prix en dollars US ; les prix en France peuvent varier.',
          },
          {
            q: 'Quels modèles d’IA locaux Thoth utilise-t-il ?',
            a: 'Le site cite cinq modèles sur l’appareil, dont Ministral 3B et Gemma 3 12B. La politique de confidentialité, datée du 24 mars 2026, cite Qwen 2.5 7B et Llama 3.2 3B exécutés avec llama.cpp. Sur iPhone, le texte de l’App Store mentionne aussi Apple Intelligence.',
          },
          {
            q: 'Thoth fonctionne-t-il hors ligne ?',
            a: 'Selon le site, l’enregistrement, la transcription et les résumés par IA sur l’appareil fonctionnent sans internet ; internet n’est requis que pour l’IA cloud ou le téléchargement de modèles. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Thoth peut-il enregistrer les deux côtés d’un appel ?',
            a: 'Selon le site, l’application Mac peut capter le micro et l’audio système. Les conditions vous laissent la responsabilité du respect des lois sur l’enregistrement.',
          },
          {
            q: 'Quelle est la dernière version de Thoth ?',
            a: 'La version 2.0.1, mise à jour le 16 décembre 2026 selon la requête App Store, vérifiée le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Thoth est une application de transcription qui évolue vite et qui, selon son éditeur, transcrit avec Whisper sur l’appareil et propose des résumés par IA locale, avec une IA cloud seulement via votre propre clé. En contrepartie, sa politique de confidentialité date de mars et cite d’autres modèles et fournisseurs que le site et les notes de version actuels, l’offre gratuite est limitée, les fonctions cloud dépendent du pays et aucune affirmation de confidentialité ou de précision n’a été testée ici. Lisez la politique et les conditions, puis essayez l’offre gratuite sur un enregistrement non sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Thoth](https://www.thoth-app.com) — fonctions, prix et FAQ, consultés le 26 décembre 2026.',
          '[Politique de confidentialité de Thoth](https://thoth-app.com/privacy/) — dernière mise à jour le 24 mars 2026.',
          '[Conditions de Thoth](https://thoth-app.com/terms/) — règles sur l’enregistrement et la licence.',
          '[Thoth sur l’App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — description, version 2.0.1 et notes de version.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur LocalBrief](/fr/power-local-llm/localbrief-review) — un enregistreur de réunions hors ligne pour iPhone, iPad et Mac.',
          '[Avis sur Lyonesse](/fr/power-local-llm/lyonesse-review) — notes de réunion hors ligne pour les appareils Apple.',
          '[Avis sur Whisper Notes](/fr/power-local-llm/whisper-notes-review) — transcription hors ligne pour iPhone et Mac avec identification des locuteurs.',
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
    title: 'Thothレビュー：任意のクラウドAIと古いプライバシーポリシー',
    seoTitle: 'Thothレビュー：任意のクラウドAIと古いプライバシーポリシー',
    intro: 'ThothはiPhone、iPad、Mac向けの文字起こし・会議メモアプリで、開発元によれば録音、文字起こし、要約を端末上で行い、クラウドAIは自分のキーを追加した場合だけ使います。このレビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、App Storeの掲載内容に基づきます。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'ThothはiPhoneとMacで文字起こしし、要約はローカルAIで行えます。自分のキーでのクラウドAIは任意。無料枠の上限、Pro料金、プライバシーポリシーの内容を解説。',
    twitterDescription: 'ThothはiPhoneとMacで文字起こしし、要約はローカルAIで行えます。自分のキーでのクラウドAIは任意。無料枠の上限、Pro料金、プライバシーポリシーの内容を解説。',
    audience: 'Thothがどこで動くか、どのローカルモデルとクラウド事業者を挙げているか、無料枠で何ができるか、情報源が未確認のままにしている点は何かを知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Thoth レビュー',
    targetKeywords: [
      'thoth レビュー',
      'thoth private ai scribe',
      'thoth アプリ iphone',
      'thoth-app.com',
      'thoth pro 料金',
      'thoth ローカルai 要約',
      'thoth 会議 録音 mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth（バージョン2.0.1、2026年12月16日更新）は、端末上でWhisperKitにより文字起こしし、ローカルAIモデルで、または自分のAPIキーを追加すればクラウド事業者で要約できる、無料で試せるiPhone・iPad・Mac向けの文字起こしアプリです。** 2026年3月24日が最終更新のプライバシーポリシーは、公式サイトや最新のリリースノートと比べて、挙げているローカルモデルが異なり、クラウド事業者も少なくなっています。',
    quickAnswerTop: {
      ja: {
        question: 'Thothは音声をクラウドに送りますか？',
        answer: 'プライバシーポリシーによれば、音声が送信されることはなく、クラウドAI事業者に渡るのは文字起こしのテキストだけです。それも、自分のキーを設定し、確認の画面で同意した場合に限られます。開発元によれば、要約は端末上のローカルAIモデルでも実行できます。',
        bullets: [
          '対応機種：公式サイトによれば、iOS 26以降のiPhoneとiPad、macOS TahoeのApple siliconのMac。',
          '文字起こし：公式サイトによれば、WhisperKitとCoreMLで、自動検出つきの99言語。',
          '無料枠：マイク録音1回あたり30分、AI操作は月10回。',
          'クラウドAI：ポリシーではOpenAI、Anthropic、Google。2.0.1のリリースノートでProtonのLumoが加わりました。',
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
        label: 'Thothをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Thothとは？',
        anchor: 'what-is-thoth',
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
            text: 'Thothは会議や音声メモを録音し、端末上のWhisperで文字起こしして、ローカルAIモデルまたは自分のクラウドキーで要約とチャットを提供します。',
          },
          {
            type: 'plain-terms',
            text: 'iPhone、iPad、Macで録音し、話者ごとに色分けされた文字起こしを読み、要約を依頼します。開発元によれば、キーを追加して同意しない限り何もクラウドへ送られません。',
          },
        ],
        items: [
          '保守状況：App Storeの照会ではバージョン2.0.1が2026年12月16日に更新され、初回公開は2026年4月3日です。放置プロジェクトの警告は該当しません。',
          'ローカルAI：公式サイトは端末上の5つのモデル（Ministral 3BとGemma 3 12Bを含む）を挙げ、ポリシーはQwen 2.5 7BとLlama 3.2 3Bを挙げています。',
          '費用：無料で試せます。公式サイトによればProは月額6.99ドル、年額39.99ドル、買い切り49.99ドルで、全デバイスで使えます。',
          '開発元：公式サイトに名前のある個人開発者。住所と国の記載がないため、本社所在地の国旗は表示しません。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、利用規約、App Storeの掲載内容。実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはThothをインストール、実行、計測していません。精度、速度、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Thothをインストールする前に',
        content: '**Thothのプライバシーポリシーは現行バージョンより古いので、プライバシーに関する説明を信頼する前に、お使いのバージョンが使うローカルモデルとクラウド事業者を確認してください。**',
        items: [
          'ポリシーとサイトが食い違う点：2026年3月24日が最終更新の[プライバシーポリシー](https://thoth-app.com/privacy/)はローカルモデルとしてQwen 2.5 7BとLlama 3.2 3B、クラウド事業者としてOpenAI、Anthropic、Googleを挙げていますが、[公式サイト](https://www.thoth-app.com)はMinistral 3BとGemma 3 12Bを挙げ、2.0.1のリリースノートではProtonのLumoが加わっています。',
          '既知の問題：2.0.1のリリースノートによれば、バージョン2.0では録音を始めた直後にフリーズすることがあり、このアップデートで修正されたとされています。',
          '注意点：[利用規約](https://thoth-app.com/terms/)は、会話の録音に関する法律の順守を利用者だけの責任としています。法律は一方の当事者の同意で足りる地域と全員の同意が必要な地域で異なり、Mac版は会議の他の参加者の音声も録音できます。',
          '費用と制限：ポリシーによればローカルAIモデルは数GBあり、Freeは月10回のAI操作まで、公式サイトによればクラウドAIはすべての国で使えるわけではありません。',
          '代替：[LocalBrief](/ja/power-local-llm/localbrief-review)、[Lyonesse](/ja/power-local-llm/lyonesse-review)、[Whisper Notes](/ja/power-local-llm/whisper-notes-review)。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはThothをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'Thothとは？',
        content: [
          '**Thothは、Mac、iPhone、iPad向けのネイティブな文字起こしアプリで、マイクと（Macでは）システム音声を録音し、WhisperKitで文字起こしして、話者検出、要約、録音についてのチャットを加えます。** 公式サイトによればMac版はSwiftUIとAppKitで作られており、Mac版のProを購入するとユニバーサル購入でiPhone・iPad版も使えるようになります。',
          '公式サイトとApp Storeは開発者として企業ではなく個人を挙げており、プライバシーポリシーに住所と国の記載はありません。App Storeでは仕事効率化カテゴリで、初回公開は2026年4月3日です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ThothはiPhone、iPad、Mac向けにApp Storeから入手します。公式サイトも同じ掲載ページにリンクしています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad・Mac',
            '入手方法': '[App StoreのThoth](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            '項目': '利用規約',
            '入手方法': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: '確認したバージョン：2.0.1。App Storeの照会によれば2026年12月16日に更新されており、確認時点での最新の更新です。無料でダウンロードでき、アプリ内でProを任意購入できます。PromptQuorumはインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Thothには新しいAppleのOSが必要で、ローカルAIモデルは大きなダウンロードになります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '情報源の記載': 'iOS 26以降（App Store）',
          },
          {
            '項目': 'Mac',
            '情報源の記載': 'Apple silicon搭載のmacOS Tahoe。Intel Macは非対応（公式サイト）',
          },
          {
            '項目': 'アプリサイズ',
            '情報源の記載': 'App Storeで約215MB。ローカルAIモデルは1つあたり数GB（プライバシーポリシー）',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': '録音、文字起こし、モデルのダウンロード後のローカルAIには不要。クラウドAIには必要（公式サイト）',
          },
          {
            '項目': 'クラウドAI',
            '情報源の記載': '自分のAPIキーが必要。すべての国で使えるわけではない（公式サイト）',
          },
        ],
        note: 'RAMの数値は公開されていないため、お使いの端末でローカルAIがどれだけ速く動くかは不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、プライバシーポリシー、App Storeの説明に基づくもので、テストはしていません。**',
        ],
        items: [
          '**録音。** 公式サイトによれば、全デバイスでマイク、Macではマイク、システム音声、またはその両方。',
          '**文字起こし。** App Storeの説明によれば、WhisperKitで99言語、ライブ文字起こし、カスタム語彙、iPhoneでは最大8人の話者識別。公式サイトが例として挙げる言語は英語、フランス語、日本語、アラビア語で、日本語も含まれています。',
          '**AIアシスタント。** タスク付きの要約、翻訳、録音についてのチャット。ローカルモデル、iPhoneのApple Intelligence、または自分のクラウドキーを使います。',
          '**匿名化。** 開発元によれば、クラウド事業者へテキストを送る前に、名前、地名、メール、電話番号を端末上でトークンに置き換え、後で元に戻します。',
          '**書き出し。** 公式サイトによれば、MacのFreeはWAVとTXT、ProはM4A、AAC、Markdown、RTF、JSON、PDFを追加します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、Thothは音声と文字起こしをローカルで処理し、サーバーを運用せず、個人データを収集しません。** 挙げている第三者は、支払いのApple、モデルの1回限りのダウンロードのHugging Face、そしてキーを設定した場合に任意でOpenAI、Anthropic、Googleだけです。',
          'クラウドAIについて、ポリシーはアプリがまず明示的な同意を求め、文字起こしのテキストだけを選んだ事業者へ直接送り、音声は送らないとしています。公式サイトは、クラウドAIはすべての国で使えるとは限らないと付け加えています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。ポリシーの日付は現行バージョンより前で、PromptQuorumはネットワーク通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple製品で会議メモを取る方**：通話にボットを入れずに文字起こしと要約が欲しい方。',
          '**プライバシーを重視する方**：開発元の説明を受け入れ、クラウドキーよりローカルAIを好む方。',
          '**同じApple Accountで複数の端末を使う方**：Mac、iPhone、iPadで1回のPro購入にしたい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** 公式サイトは独自の計測値を示していますが、PromptQuorumは確認しておらず、録音も試していません。',
          '**プライバシーに関する説明。** 端末内処理の主張はネットワーク通信で確認しておらず、ポリシーは現行バージョンより古いものです。',
          '**ローカルモデルの一覧。** ポリシーと公式サイトで挙げているローカルモデルが異なります。',
          '**録音への同意。** 通話を録音することがお住まいの地域で適法かどうかは、このレビューでは判断できません。',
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
            'アプリ': '[LocalBrief](/ja/power-local-llm/localbrief-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '料金体系': '無料で開始、Proは買い切り（同レビュー参照）',
            '主な違い': '要約と会議横断検索を備えたオフライン会議レコーダー',
          },
          {
            'アプリ': '[Lyonesse](/ja/power-local-llm/lyonesse-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '料金体系': '無料ダウンロード、有料プランあり（同レビュー参照）',
            '主な違い': 'Apple Watchのレコーダー付きオフライン会議メモ',
          },
          {
            'アプリ': '[Whisper Notes](/ja/power-local-llm/whisper-notes-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '料金体系': '買い切り（同レビュー参照）',
            '主な違い': '同レビューによれば話者ラベル付きのオフライン文字起こし',
          },
        ],
        note: '競合の料金は変わります。各アプリの掲載ページで確認してください。Thothとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Thothは無料ですか？',
            a: '公式サイトによれば、無料で試せ、マイク録音1回30分まで、AI操作は月10回です。Proは月額6.99ドル、年額39.99ドル、買い切り49.99ドルでMac・iPhone・iPad共通、iPhoneとiPadのみなら3.99ドル、22.99ドル、34.99ドルです。公式サイトは価格を米ドルで表示しています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
          {
            q: 'ThothはどのローカルAIモデルを使いますか？',
            a: '公式サイトは端末上の5つのモデル（Ministral 3BとGemma 3 12Bを含む）を挙げています。2026年3月24日付のプライバシーポリシーは、llama.cppで動かすQwen 2.5 7BとLlama 3.2 3Bを挙げています。iPhoneではApp Storeの説明がApple Intelligenceにも触れています。',
          },
          {
            q: 'Thothはオフラインで使えますか？',
            a: '公式サイトによれば、録音、文字起こし、端末上のAIによる要約はインターネットなしで動き、インターネットが必要なのはクラウドAIやモデルのダウンロードのときだけです。PromptQuorumは検証していません。',
          },
          {
            q: 'Thothは通話の両側を録音できますか？',
            a: '公式サイトによれば、Mac版はマイクとシステム音声を取り込めます。録音に関する法律の順守は、利用規約で利用者の責任とされています。',
          },
          {
            q: 'Thothの最新バージョンは？',
            a: 'App Storeの照会によれば、2026年12月16日更新のバージョン2.0.1です（2026年12月26日確認）。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Thothは更新の速い文字起こしアプリで、開発元によれば端末上のWhisperで文字起こしし、ローカルAIでの要約を提供し、クラウドAIは自分のキーを通じてのみ使います。一方で、プライバシーポリシーは3月付けで、現行の公式サイトやリリースノートとは異なるモデルと事業者を挙げており、無料枠には上限があり、クラウド機能は国によって異なり、プライバシーや精度に関する主張はここでは検証していません。ポリシーと規約を読んだうえで、機密性のない録音で無料枠を試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Thoth公式サイト](https://www.thoth-app.com) — 機能、料金、FAQ。2026年12月26日確認。',
          '[Thothプライバシーポリシー](https://thoth-app.com/privacy/) — 2026年3月24日最終更新。',
          '[Thoth利用規約](https://thoth-app.com/terms/) — 録音に関する法律とライセンスの規定。',
          '[App StoreのThoth](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — 説明、バージョン2.0.1、リリースノート。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LocalBriefレビュー](/ja/power-local-llm/localbrief-review) — iPhone、iPad、Mac向けのオフライン会議レコーダー。',
          '[Lyonesseレビュー](/ja/power-local-llm/lyonesse-review) — Apple製品向けのオフライン会議メモ。',
          '[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — 話者ラベル付きのiPhone・Mac向けオフライン文字起こし。',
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
    title: 'Análise do Thoth: IA em nuvem opcional e uma política de privacidade mais antiga',
    seoTitle: 'Análise do Thoth: IA em nuvem opcional, política antiga',
    intro: 'O Thoth é um app de transcrição e notas de reunião para iPhone, iPad e Mac que, segundo o desenvolvedor, grava, transcreve e resume no próprio aparelho, com IA em nuvem só se você adicionar a sua chave. Esta análise reflete o site, a política de privacidade, os termos e a página da App Store, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O Thoth transcreve no iPhone e no Mac com IA local para resumos; a IA em nuvem com sua chave é opcional. Limites do plano grátis, preços e privacidade.',
    twitterDescription: 'O Thoth transcreve no iPhone e no Mac com IA local para resumos; a IA em nuvem com sua chave é opcional. Limites do plano grátis, preços e privacidade.',
    audience: 'Pessoas que querem saber onde o Thoth roda, quais modelos locais e provedores em nuvem ele cita, o que o plano grátis cobre e o que as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Thoth',
    targetKeywords: [
      'análise thoth',
      'thoth private ai scribe',
      'app thoth iphone',
      'thoth-app.com',
      'preço thoth pro',
      'thoth resumo ia local',
      'thoth gravador reunião mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Thoth (versão 2.0.1, atualizada em 16 de dezembro de 2026) é um app de transcrição gratuito para testar no iPhone, iPad e Mac, que transcreve com WhisperKit no aparelho e pode resumir com um modelo de IA local ou, se você adicionar a sua chave de API, com um provedor em nuvem.** A política de privacidade, atualizada pela última vez em 24 de março de 2026, cita outros modelos locais e menos provedores em nuvem do que o site e as últimas notas de versão.',
    quickAnswerTop: {
      pt: {
        question: 'O Thoth envia meu áudio para a nuvem?',
        answer: 'Segundo a política de privacidade, nenhum áudio é transmitido; só o texto da transcrição vai para um provedor de IA em nuvem, e apenas se você informar a sua chave e concordar quando for perguntado. Segundo o desenvolvedor, os resumos também podem rodar no aparelho com um modelo de IA local.',
        bullets: [
          'Plataformas: iPhone e iPad com iOS 26 ou posterior e Macs Apple silicon com macOS Tahoe, segundo o site.',
          'Transcrição: WhisperKit e CoreML, 99 idiomas com detecção automática, segundo o site.',
          'Plano grátis: 30 minutos por gravação com microfone e 10 ações de IA por mês.',
          'IA em nuvem: OpenAI, Anthropic ou Google segundo a política; as notas da 2.0.1 acrescentam o Lumo, da Proton.',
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
        label: 'Antes de instalar o Thoth',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Thoth?',
        anchor: 'what-is-thoth',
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
            text: 'O Thoth grava reuniões e notas de voz, transcreve no aparelho com Whisper e oferece resumos e chat com um modelo de IA local ou com a sua própria chave em nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Você grava no iPhone, iPad ou Mac, lê uma transcrição com cores por falante e pede um resumo; segundo o desenvolvedor, nada vai para a nuvem a menos que você adicione uma chave e concorde.',
          },
        ],
        items: [
          'Manutenção: a versão 2.0.1 foi atualizada em 16 de dezembro de 2026 segundo a consulta à App Store, e o app foi lançado em 3 de abril de 2026; nenhum aviso de projeto parado se aplica.',
          'IA local: o site cita cinco modelos no aparelho, incluindo Ministral 3B e Gemma 3 12B; a política cita Qwen 2.5 7B e Llama 3.2 3B.',
          'Custo: grátis para testar; segundo o site, o Pro custa US$ 6,99 por mês, US$ 39,99 por ano ou US$ 49,99 uma vez para todos os aparelhos.',
          'Desenvolvedor: uma pessoa física nomeada no site; não há endereço nem país, então não há bandeira de sede.',
          'Base: site, política de privacidade, termos e página da App Store lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Thoth. As afirmações sobre precisão, velocidade e privacidade são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Thoth',
        content: '**A política de privacidade do Thoth é anterior à versão atual; confira quais modelos locais e provedores em nuvem a sua versão usa antes de confiar em qualquer afirmação de privacidade.**',
        items: [
          'Onde a política e o site não coincidem: a [política de privacidade](https://thoth-app.com/privacy/), atualizada em 24 de março de 2026, cita Qwen 2.5 7B e Llama 3.2 3B como modelos locais e OpenAI, Anthropic e Google como provedores em nuvem, enquanto o [site](https://www.thoth-app.com) cita Ministral 3B e Gemma 3 12B e as notas da 2.0.1 acrescentam o Lumo, da Proton.',
          'Problema conhecido: as notas da 2.0.1 dizem que a versão 2.0 podia travar assim que uma gravação começava, e que a atualização corrige isso.',
          'Cuidado: os [termos](https://thoth-app.com/terms/) deixam só com você a responsabilidade de cumprir as leis sobre gravação de conversas, que diferem entre lugares onde basta o consentimento de uma parte e onde todas precisam consentir; o app para Mac pode gravar o áudio de outros participantes de uma reunião.',
          'Custos e limites: os modelos de IA locais têm vários gigabytes segundo a política, o Free permite 10 ações de IA por mês e a IA em nuvem não está disponível em todos os países segundo o site.',
          'Alternativas: [LocalBrief](/pt/power-local-llm/localbrief-review), [Lyonesse](/pt/power-local-llm/lyonesse-review) ou [Whisper Notes](/pt/power-local-llm/whisper-notes-review).',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Thoth.',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'O que é o Thoth?',
        content: [
          '**O Thoth é um app nativo de transcrição para Mac, iPhone e iPad que grava um microfone e, no Mac, o áudio do sistema, transcreve com WhisperKit e acrescenta detecção de falantes, resumos e chat sobre uma gravação.** Segundo o site, o app para Mac é feito com SwiftUI e AppKit, e o Pro no Mac também libera os apps de iPhone e iPad por meio de uma compra universal.',
          'O site e a App Store indicam como desenvolvedor uma pessoa individual, não uma empresa; a política de privacidade não informa endereço nem país. A App Store o lista em Produtividade, com primeiro lançamento em 3 de abril de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Thoth é baixado pela App Store para iPhone, iPad e Mac; o site aponta para a mesma página.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone, iPad e Mac',
            'Como obter': '[Thoth na App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            'Opção': 'Termos',
            'Como obter': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: 'Versão analisada: 2.0.1, atualizada em 16 de dezembro de 2026 segundo a consulta à App Store, a atualização mais recente do projeto na hora da checagem. Download gratuito com compra Pro opcional dentro do app; a PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Thoth exige um sistema Apple recente, e os modelos de IA locais são downloads grandes.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'iPhone e iPad',
            'O que as fontes dizem': 'iOS 26 ou posterior (App Store)',
          },
          {
            Item: 'Mac',
            'O que as fontes dizem': 'macOS Tahoe em Apple silicon; Macs Intel não são compatíveis (site)',
          },
          {
            Item: 'Tamanho do app',
            'O que as fontes dizem': 'Cerca de 215 MB na App Store; cada modelo de IA local tem vários gigabytes (política de privacidade)',
          },
          {
            Item: 'Internet',
            'O que as fontes dizem': 'Não é necessária para gravar, transcrever nem para IA local depois de baixar os modelos; necessária para IA em nuvem (site)',
          },
          {
            Item: 'IA em nuvem',
            'O que as fontes dizem': 'Sua própria chave de API; não disponível em todos os países (site)',
          },
        ],
        note: 'Nenhum valor de RAM é publicado, então não se sabe a velocidade da IA local no seu aparelho.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site, da política de privacidade ou do texto da App Store; nada foi testado.**',
        ],
        items: [
          '**Gravação.** Microfone em todos os aparelhos; microfone, áudio do sistema ou ambos no Mac, segundo o site.',
          '**Transcrição.** WhisperKit com 99 idiomas, transcrição ao vivo, vocabulário personalizado e identificação de até 8 falantes no iPhone, segundo o texto da App Store.',
          '**Assistente de IA.** Resumos com tarefas, tradução e chat sobre uma gravação, com um modelo local, Apple Intelligence no iPhone ou a sua própria chave em nuvem.',
          '**Anonimização.** Segundo o desenvolvedor, nomes, lugares, e-mails e telefones são trocados por marcadores no aparelho antes de o texto ir a um provedor em nuvem e restaurados depois.',
          '**Exportação.** O Free inclui WAV e TXT no Mac; o Pro acrescenta M4A, AAC, Markdown, RTF, JSON e PDF, segundo o site.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o Thoth processa áudio e transcrições localmente, não opera servidores e não coleta dados pessoais.** Os únicos terceiros que ela cita são a Apple para pagamentos, o Hugging Face para downloads únicos de modelos e, opcionalmente, OpenAI, Anthropic ou Google se você informar uma chave.',
          'Para a IA em nuvem, a política diz que o app pede antes o seu consentimento explícito, envia só o texto da transcrição diretamente ao provedor escolhido e nunca envia áudio. O site acrescenta que a IA em nuvem pode não estar disponível em todos os países.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A data da política é anterior à versão atual e a PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem anota reuniões em aparelhos Apple** e quer transcrições e resumos sem um bot na chamada.',
          '**Usuários atentos à privacidade** que aceitam as declarações do desenvolvedor e preferem IA local a uma chave em nuvem.',
          '**Pessoas com a mesma conta Apple em vários aparelhos** que querem uma única compra Pro para Mac, iPhone e iPad.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O site cita medições próprias, que a PromptQuorum não conferiu, e a PromptQuorum não testou gravações.',
          '**Declarações de privacidade.** As afirmações de processamento no aparelho não foram conferidas com o tráfego de rede, e a política é anterior à versão atual.',
          '**Lista de modelos locais.** A política e o site citam modelos locais diferentes.',
          '**Consentimento para gravar.** Se gravar uma chamada é lícito para você, esta análise não consegue dizer.',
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
            App: '[LocalBrief](/pt/power-local-llm/localbrief-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de preço': 'Início grátis, Pro em compra única (veja a análise dele)',
            'Diferença principal': 'Gravador de reuniões offline com resumos e busca entre reuniões',
          },
          {
            App: '[Lyonesse](/pt/power-local-llm/lyonesse-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de preço': 'Download grátis, planos pagos (veja a análise dele)',
            'Diferença principal': 'Notas de reunião offline com gravador para Apple Watch',
          },
          {
            App: '[Whisper Notes](/pt/power-local-llm/whisper-notes-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Modelo de preço': 'Compra única (veja a análise dele)',
            'Diferença principal': 'Transcrição offline com identificação de falantes, segundo a análise dele',
          },
        ],
        note: 'Os preços dos concorrentes mudam; confirme na página de cada app. Nenhum foi testado contra o Thoth.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Thoth é grátis?',
            a: 'Segundo o site, é grátis para testar, com 30 minutos por gravação com microfone e 10 ações de IA por mês. O Pro custa US$ 6,99 por mês, US$ 39,99 por ano ou US$ 49,99 uma vez para Mac, iPhone e iPad, ou US$ 3,99, US$ 22,99 ou US$ 34,99 só para iPhone e iPad. O site mostra os preços em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação.',
          },
          {
            q: 'Quais modelos de IA locais o Thoth usa?',
            a: 'O site cita cinco modelos no aparelho, incluindo Ministral 3B e Gemma 3 12B. A política de privacidade, de 24 de março de 2026, cita Qwen 2.5 7B e Llama 3.2 3B executados com llama.cpp. No iPhone, o texto da App Store menciona também a Apple Intelligence.',
          },
          {
            q: 'O Thoth funciona offline?',
            a: 'Segundo o site, gravação, transcrição e resumos com IA no aparelho funcionam sem internet; a internet só é necessária para IA em nuvem ou para baixar modelos. A PromptQuorum não testou isso.',
          },
          {
            q: 'O Thoth grava os dois lados de uma chamada?',
            a: 'Segundo o site, o app para Mac pode captar o microfone e o áudio do sistema. Os termos deixam com você o cumprimento das leis de gravação.',
          },
          {
            q: 'Qual é a versão mais recente do Thoth?',
            a: 'A versão 2.0.1, atualizada em 16 de dezembro de 2026 segundo a consulta à App Store, conferida em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Thoth é um app de transcrição em rápida evolução que, segundo o desenvolvedor, transcreve com Whisper no aparelho e oferece resumos com IA local, com IA em nuvem só pela sua própria chave. Em contrapartida, a política de privacidade é de março e cita outros modelos e provedores que o site e as notas de versão atuais, o plano grátis é limitado, os recursos em nuvem dependem do país e nenhuma afirmação de privacidade ou precisão foi testada aqui. Leia a política e os termos e teste o plano grátis com uma gravação não sensível.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Thoth](https://www.thoth-app.com) — recursos, preços e FAQ, lidos em 26 de dezembro de 2026.',
          '[Política de privacidade do Thoth](https://thoth-app.com/privacy/) — última atualização em 24 de março de 2026.',
          '[Termos do Thoth](https://thoth-app.com/terms/) — regras sobre gravação e licença.',
          '[Thoth na App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — descrição, versão 2.0.1 e notas da versão.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LocalBrief](/pt/power-local-llm/localbrief-review) — um gravador de reuniões offline para iPhone, iPad e Mac.',
          '[Análise do Lyonesse](/pt/power-local-llm/lyonesse-review) — notas de reunião offline para dispositivos Apple.',
          '[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — transcrição offline para iPhone e Mac com identificação de falantes.',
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
    title: 'مراجعة Thoth: ذكاء اصطناعي سحابي اختياري وسياسة خصوصية أقدم',
    seoTitle: 'مراجعة Thoth: ذكاء اصطناعي سحابي اختياري وسياسة أقدم',
    intro: 'Thoth تطبيق للتفريغ النصي وملاحظات الاجتماعات لأجهزة iPhone وiPad وMac يسجّل ويفرّغ ويلخّص على الجهاز نفسه، بحسب مطوّره، ولا يستخدم الذكاء الاصطناعي السحابي إلا إذا أضفت مفتاحك الخاص. تعتمد هذه المراجعة على موقعه وسياسة الخصوصية والشروط وصفحة App Store التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'يفرّغ Thoth الصوت على iPhone وMac ويلخّصه بذكاء اصطناعي محلي، والسحابي بمفتاحك اختياري. حدود الخطة المجانية وأسعار Pro وما تذكره سياسة الخصوصية.',
    twitterDescription: 'يفرّغ Thoth الصوت على iPhone وMac ويلخّصه بذكاء اصطناعي محلي، والسحابي بمفتاحك اختياري. حدود الخطة المجانية وأسعار Pro وما تذكره سياسة الخصوصية.',
    audience: 'من يريد معرفة أين يعمل Thoth، وأي النماذج المحلية ومزودي السحابة يذكرهم، وما تغطيه الخطة المجانية، وما الذي تركته المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Thoth',
    targetKeywords: [
      'مراجعة thoth',
      'thoth private ai scribe',
      'تطبيق thoth iphone',
      'thoth-app.com',
      'سعر thoth pro',
      'thoth تلخيص ذكاء اصطناعي محلي',
      'thoth تسجيل اجتماعات mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth (الإصدار 2.0.1، حُدّث في 16 ديسمبر 2026) تطبيق تفريغ نصي مجاني للتجربة على iPhone وiPad وMac، يفرّغ باستخدام WhisperKit على الجهاز، ويمكنه التلخيص بنموذج ذكاء اصطناعي محلي أو بمزوّد سحابي إذا أضفت مفتاح API الخاص بك.** وتذكر سياسة الخصوصية فيه، التي حُدّثت آخر مرة في 24 مارس 2026، نماذج محلية مختلفة وعددًا أقل من مزودي السحابة مقارنة بالموقع وأحدث ملاحظات الإصدار.',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Thoth صوتي إلى السحابة؟',
        answer: 'بحسب سياسة الخصوصية لا يُرسل أي صوت؛ ولا يذهب إلى مزوّد الذكاء الاصطناعي السحابي سوى نص التفريغ، وفقط إذا أدخلت مفتاحك ووافقت عند السؤال. وبحسب المطوّر يمكن أن تعمل الملخصات أيضًا على الجهاز بنموذج ذكاء اصطناعي محلي.',
        bullets: [
          'المنصات: iPhone وiPad بنظام iOS 26 أو أحدث، وأجهزة Mac بمعالج Apple silicon ونظام macOS Tahoe، بحسب الموقع.',
          'التفريغ: WhisperKit وCoreML، و99 لغة مع كشف تلقائي، بحسب الموقع.',
          'الخطة المجانية: 30 دقيقة لكل تسجيل بالميكروفون و10 إجراءات ذكاء اصطناعي شهريًا.',
          'الذكاء الاصطناعي السحابي: OpenAI أو Anthropic أو Google بحسب السياسة؛ وتضيف ملاحظات 2.0.1 خدمة Lumo من Proton.',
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
        label: 'قبل تثبيت Thoth',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Thoth؟',
        anchor: 'what-is-thoth',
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
            text: 'يسجّل Thoth الاجتماعات والمذكرات الصوتية ويفرّغها على الجهاز بنموذج Whisper، ويقدّم ملخصات ودردشة بنموذج ذكاء اصطناعي محلي أو بمفتاحك السحابي.',
          },
          {
            type: 'plain-terms',
            text: 'تسجّل على iPhone أو iPad أو Mac، وتقرأ نصًا ملوّنًا حسب المتحدث، وتطلب ملخصًا؛ وبحسب المطوّر لا يذهب شيء إلى السحابة ما لم تضف مفتاحًا وتوافق.',
          },
        ],
        items: [
          'الصيانة: حُدّث الإصدار 2.0.1 في 16 ديسمبر 2026 بحسب استعلام App Store، وصدر التطبيق أول مرة في 3 أبريل 2026؛ فلا ينطبق تحذير المشروع المتوقف.',
          'الذكاء الاصطناعي المحلي: يذكر الموقع خمسة نماذج على الجهاز بينها Ministral 3B وGemma 3 12B؛ وتذكر السياسة Qwen 2.5 7B وLlama 3.2 3B.',
          'التكلفة: مجاني للتجربة؛ وبحسب الموقع تبلغ Pro ‏6.99 دولارًا شهريًا أو 39.99 دولارًا سنويًا أو 49.99 دولارًا لمرة واحدة لكل الأجهزة.',
          'المطوّر: مطوّر فرد مذكور اسمه في الموقع؛ ولا يُذكر عنوان ولا بلد، لذا لا يُعرض علم للمقر.',
          'الأساس: الموقع وسياسة الخصوصية والشروط وصفحة App Store التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Thoth ولم تشغّله ولم تقِس أداءه. العبارات الواردة أدناه عن الدقة والسرعة والخصوصية هي من المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Thoth',
        content: '**سياسة الخصوصية في Thoth أقدم من إصداره الحالي، فتحقق من النماذج المحلية ومزودي السحابة الذين يستخدمهم إصدارك قبل الاعتماد على أي عبارة عن الخصوصية.**',
        items: [
          'أين لا تتطابق السياسة مع الموقع: تذكر [سياسة الخصوصية](https://thoth-app.com/privacy/)، المحدّثة آخر مرة في 24 مارس 2026، نموذجي Qwen 2.5 7B وLlama 3.2 3B محليين، وOpenAI وAnthropic وGoogle مزودين سحابيين، بينما يذكر [الموقع](https://www.thoth-app.com) نموذجي Ministral 3B وGemma 3 12B وتضيف ملاحظات 2.0.1 خدمة Lumo من Proton.',
          'مشكلة معروفة: تقول ملاحظات 2.0.1 إن الإصدار 2.0 كان قد يتجمّد بمجرد بدء التسجيل، وإن التحديث أصلح ذلك.',
          'تنبيه: تجعل [الشروط](https://thoth-app.com/terms/) الالتزام بقوانين تسجيل المحادثات مسؤوليتك وحدك، وهي تختلف بين أماكن يكفي فيها موافقة طرف واحد وأماكن تشترط موافقة الجميع؛ ويمكن لتطبيق Mac تسجيل صوت المشاركين الآخرين في الاجتماع.',
          'التكاليف والحدود: نماذج الذكاء الاصطناعي المحلية بحجم عدة غيغابايت بحسب السياسة، وتتيح Free عشرة إجراءات ذكاء اصطناعي شهريًا، والذكاء الاصطناعي السحابي غير متاح في كل البلدان بحسب الموقع.',
          'البدائل: [LocalBrief](/ar/power-local-llm/localbrief-review) أو [Lyonesse](/ar/power-local-llm/lyonesse-review) أو [Whisper Notes](/ar/power-local-llm/whisper-notes-review).',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Thoth ولم تختبره.',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'ما هو Thoth؟',
        content: [
          '**Thoth تطبيق تفريغ أصلي لأجهزة Mac وiPhone وiPad يسجّل الميكروفون وعلى Mac صوت النظام أيضًا، ويفرّغ بـ WhisperKit، ويضيف كشف المتحدثين والملخصات والدردشة حول التسجيل.** وبحسب الموقع بُني تطبيق Mac بـ SwiftUI وAppKit، ويفتح شراء Pro على Mac تطبيقي iPhone وiPad أيضًا عبر شراء موحّد.',
          'يذكر الموقع وApp Store مطوّرًا فردًا لا شركة؛ ولا تذكر سياسة الخصوصية عنوانًا ولا بلدًا. ويصنّفه App Store ضمن الإنتاجية، وكان إصداره الأول في 3 أبريل 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Thoth من App Store لأجهزة iPhone وiPad وMac، ويشير الموقع إلى الصفحة نفسها.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad وMac',
            'كيف تحصل عليه': '[Thoth على App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            'الخيار': 'الشروط',
            'كيف تحصل عليه': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 2.0.1، حُدّث في 16 ديسمبر 2026 بحسب استعلام App Store، وهو آخر تحديث من المصدر وقت الفحص. التنزيل مجاني مع شراء Pro اختياري داخل التطبيق؛ ولم تثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Thoth إلى نظام Apple حديث، ونماذج الذكاء الاصطناعي المحلية تنزيلات كبيرة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone وiPad',
            'ما تقوله المصادر': 'iOS 26 أو أحدث (App Store)',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS Tahoe على Apple silicon؛ وأجهزة Mac بمعالج Intel غير مدعومة (الموقع)',
          },
          {
            'البند': 'حجم التطبيق',
            'ما تقوله المصادر': 'نحو 215 ميغابايت على App Store؛ وكل نموذج ذكاء اصطناعي محلي بحجم عدة غيغابايت (سياسة الخصوصية)',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'غير لازم للتسجيل والتفريغ والذكاء الاصطناعي المحلي بعد تنزيل النماذج؛ ولازم للذكاء الاصطناعي السحابي (الموقع)',
          },
          {
            'البند': 'الذكاء الاصطناعي السحابي',
            'ما تقوله المصادر': 'مفتاح API الخاص بك؛ وغير متاح في كل البلدان (الموقع)',
          },
        ],
        note: 'لا تُنشر أي قيمة للذاكرة RAM، لذا لا تُعرف سرعة الذكاء الاصطناعي المحلي على جهازك.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من الموقع أو سياسة الخصوصية أو نص App Store، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**التسجيل.** الميكروفون على كل الأجهزة؛ وعلى Mac الميكروفون أو صوت النظام أو كلاهما، بحسب الموقع.',
          '**التفريغ.** WhisperKit بـ 99 لغة، وتفريغ مباشر، ومفردات مخصصة، وتمييز حتى 8 متحدثين على iPhone، بحسب نص App Store.',
          '**مساعد الذكاء الاصطناعي.** ملخصات مع المهام، وترجمة، ودردشة حول التسجيل، بنموذج محلي أو Apple Intelligence على iPhone أو مفتاحك السحابي.',
          '**إخفاء الهوية.** بحسب المطوّر تُستبدل الأسماء والأماكن والبريد والهواتف برموز على الجهاز قبل أن يذهب النص إلى مزوّد سحابي ثم تُستعاد بعد ذلك.',
          '**التصدير.** بحسب الموقع تشمل Free صيغتي WAV وTXT على Mac؛ وتضيف Pro صيغ M4A وAAC وMarkdown وRTF وJSON وPDF.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية يعالج Thoth الصوت والنصوص محليًا، ولا يشغّل خوادم، ولا يجمع بيانات شخصية.** والأطراف الثالثة الوحيدة التي تذكرها هي Apple للمدفوعات، وHugging Face لتنزيل النماذج مرة واحدة، واختياريًا OpenAI أو Anthropic أو Google إذا أدخلت مفتاحًا.',
          'وبخصوص الذكاء الاصطناعي السحابي تقول السياسة إن التطبيق يطلب أولًا موافقتك الصريحة، ويرسل نص التفريغ فقط مباشرة إلى المزوّد الذي اخترته، ولا يرسل صوتًا أبدًا. ويضيف الموقع أن الذكاء الاصطناعي السحابي قد لا يكون متاحًا في كل البلدان.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه عبارات المطوّر وليست نتائج تدقيق. وتاريخ السياسة أقدم من الإصدار الحالي، ولم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يدوّن اجتماعاته على أجهزة Apple** ويريد تفريغًا وملخصات دون روبوت ينضم إلى المكالمة.',
          '**المهتمون بالخصوصية** الذين يقبلون عبارات المطوّر ويفضّلون الذكاء الاصطناعي المحلي على مفتاح سحابي.',
          '**أصحاب حساب Apple واحد على عدة أجهزة** الذين يريدون شراء Pro مرة واحدة لـ Mac وiPhone وiPad.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** يستشهد الموقع بقياساته الخاصة، ولم تراجعها PromptQuorum، ولم تجرّب أي تسجيل.',
          '**عبارات الخصوصية.** لم يُتحقق من ادعاءات المعالجة على الجهاز عبر حركة الشبكة، والسياسة أقدم من الإصدار الحالي.',
          '**قائمة النماذج المحلية.** تذكر السياسة والموقع نماذج محلية مختلفة.',
          '**الموافقة على التسجيل.** هل تسجيل المكالمة قانوني في حالتك أمر لا تستطيع هذه المراجعة الجزم به.',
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
            'التطبيق': '[LocalBrief](/ar/power-local-llm/localbrief-review)',
            'المنصات': 'iPhone وiPad وMac',
            'نموذج السعر': 'بداية مجانية وPro بشراء لمرة واحدة (انظر مراجعته)',
            'الفرق الرئيسي': 'مسجّل اجتماعات دون اتصال مع ملخصات وبحث عبر الاجتماعات',
          },
          {
            'التطبيق': '[Lyonesse](/ar/power-local-llm/lyonesse-review)',
            'المنصات': 'iPhone وiPad وMac',
            'نموذج السعر': 'تنزيل مجاني وخطط مدفوعة (انظر مراجعته)',
            'الفرق الرئيسي': 'ملاحظات اجتماعات دون اتصال مع مسجّل لساعة Apple Watch',
          },
          {
            'التطبيق': '[Whisper Notes](/ar/power-local-llm/whisper-notes-review)',
            'المنصات': 'iPhone وiPad وMac',
            'نموذج السعر': 'شراء لمرة واحدة (انظر مراجعته)',
            'الفرق الرئيسي': 'تفريغ دون اتصال مع تمييز المتحدثين بحسب مراجعته',
          },
        ],
        note: 'أسعار المنافسين تتغير؛ تأكد منها في صفحة كل تطبيق. ولم يُختبر أي منها مقابل Thoth.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Thoth مجاني؟',
            a: 'بحسب الموقع هو مجاني للتجربة مع 30 دقيقة لكل تسجيل بالميكروفون و10 إجراءات ذكاء اصطناعي شهريًا. وتكلّف Pro ‏6.99 دولارًا شهريًا أو 39.99 دولارًا سنويًا أو 49.99 دولارًا لمرة واحدة لأجهزة Mac وiPhone وiPad، أو 3.99 و22.99 و34.99 دولارًا لجهازي iPhone وiPad فقط. ويعرض الموقع الأسعار بالدولار الأمريكي.',
          },
          {
            q: 'ما نماذج الذكاء الاصطناعي المحلية التي يستخدمها Thoth؟',
            a: 'يذكر الموقع خمسة نماذج على الجهاز بينها Ministral 3B وGemma 3 12B. وتذكر سياسة الخصوصية، المؤرخة 24 مارس 2026، نموذجي Qwen 2.5 7B وLlama 3.2 3B يعملان عبر llama.cpp. وعلى iPhone يذكر نص App Store أيضًا Apple Intelligence.',
          },
          {
            q: 'هل يعمل Thoth دون اتصال؟',
            a: 'بحسب الموقع تعمل ميزات التسجيل والتفريغ وملخصات الذكاء الاصطناعي على الجهاز دون إنترنت؛ ولا يلزم الإنترنت إلا للذكاء الاصطناعي السحابي أو لتنزيل النماذج. ولم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'هل يستطيع Thoth تسجيل طرفي المكالمة؟',
            a: 'بحسب الموقع يستطيع تطبيق Mac التقاط الميكروفون وصوت النظام. وتترك الشروط الالتزام بقوانين التسجيل عليك.',
          },
          {
            q: 'ما أحدث إصدار من Thoth؟',
            a: 'الإصدار 2.0.1 الذي حُدّث في 16 ديسمبر 2026 بحسب استعلام App Store، وقد فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Thoth تطبيق تفريغ سريع التطور يفرّغ، بحسب مطوّره، بنموذج Whisper على الجهاز ويقدّم ملخصات بذكاء اصطناعي محلي، مع ذكاء اصطناعي سحابي عبر مفتاحك الخاص فقط. في المقابل، سياسة الخصوصية فيه تعود إلى مارس وتذكر نماذج ومزودين مختلفين عما في الموقع وملاحظات الإصدار الحالية، والخطة المجانية محدودة، والميزات السحابية تتوقف على البلد، ولم تُختبر هنا أي من ادعاءات الخصوصية أو الدقة. اقرأ السياسة والشروط ثم جرّب الخطة المجانية على تسجيل غير حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Thoth](https://www.thoth-app.com) — الميزات والأسعار والأسئلة الشائعة، قُرئت في 26 ديسمبر 2026.',
          '[سياسة خصوصية Thoth](https://thoth-app.com/privacy/) — آخر تحديث 24 مارس 2026.',
          '[شروط Thoth](https://thoth-app.com/terms/) — أحكام قوانين التسجيل والترخيص.',
          '[Thoth على App Store](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — الوصف والإصدار 2.0.1 وملاحظات الإصدار.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LocalBrief](/ar/power-local-llm/localbrief-review) — مسجّل اجتماعات دون اتصال لأجهزة iPhone وiPad وMac.',
          '[مراجعة Lyonesse](/ar/power-local-llm/lyonesse-review) — ملاحظات اجتماعات دون اتصال لأجهزة Apple.',
          '[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تفريغ دون اتصال لأجهزة iPhone وMac مع تمييز المتحدثين.',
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
    title: 'Thoth 点评：可选云端 AI 与较早的隐私政策',
    seoTitle: 'Thoth 点评：可选云端 AI 与较早的隐私政策',
    intro: 'Thoth 是一款适用于 iPhone、iPad 和 Mac 的转写与会议笔记应用，据其开发者介绍，它在设备上录音、转写和总结，只有在你添加自己的密钥时才会使用云端 AI。本点评依据 2026 年 12 月 26 日阅读的官网、隐私政策、条款和 App Store 页面；PromptQuorum 没有安装或运行它。',
    metaDescription: 'Thoth 在 iPhone 和 Mac 上转写，摘要可用本地 AI；用自己密钥的云端 AI 为可选。含免费版限制、Pro 价格及隐私政策内容。',
    twitterDescription: 'Thoth 在 iPhone 和 Mac 上转写，摘要可用本地 AI；用自己密钥的云端 AI 为可选。含免费版限制、Pro 价格及隐私政策内容。',
    audience: '想了解 Thoth 在哪里运行、列出了哪些本地模型和云服务商、免费版涵盖什么，以及哪些信息来源未能确认的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Thoth 点评',
    targetKeywords: [
      'thoth 点评',
      'thoth private ai scribe',
      'thoth 应用 iphone',
      'thoth-app.com',
      'thoth pro 价格',
      'thoth 本地 ai 摘要',
      'thoth 会议录音 mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth（版本 2.0.1，2026 年 12 月 16 日更新）是一款可免费试用的 iPhone、iPad 和 Mac 转写应用，在设备上用 WhisperKit 转写，摘要可用本地 AI 模型，或在你添加自己的 API 密钥后使用云服务商。** 其隐私政策最后更新于 2026 年 3 月 24 日，列出的本地模型与官网和最新更新说明不同，云服务商也更少。',
    quickAnswerTop: {
      zh: {
        question: 'Thoth 会把我的音频发送到云端吗？',
        answer: '据其隐私政策，从不传输音频；只有转写文本会发送给云端 AI 服务商，而且仅当你提供自己的密钥并在被询问时同意。据开发者介绍，摘要也可以在设备上用本地 AI 模型运行。',
        bullets: [
          '平台：据官网，iOS 26 或更高版本的 iPhone 和 iPad，以及运行 macOS Tahoe 的 Apple 芯片 Mac。',
          '转写：据官网，使用 WhisperKit 和 CoreML，支持 99 种语言并自动识别。',
          '免费版：每次麦克风录音 30 分钟，每月 10 次 AI 操作。',
          '云端 AI：政策列出 OpenAI、Anthropic 或 Google；2.0.1 更新说明新增 Proton 的 Lumo。',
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
        label: '安装 Thoth 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Thoth 是什么？',
        anchor: 'what-is-thoth',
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
            text: 'Thoth 录制会议和语音备忘，在设备上用 Whisper 转写，并通过本地 AI 模型或你自己的云端密钥提供摘要和对话。',
          },
          {
            type: 'plain-terms',
            text: '你在 iPhone、iPad 或 Mac 上录音，阅读按说话人着色的转写文本，再请求摘要；据开发者介绍，除非你添加密钥并同意，否则不会有内容发送到云端。',
          },
        ],
        items: [
          '维护情况：据 App Store 查询，2.0.1 版本于 2026 年 12 月 16 日更新，应用首次发布于 2026 年 4 月 3 日；不适用停更项目警告。',
          '本地 AI：官网列出五个设备端模型，包括 Ministral 3B 和 Gemma 3 12B；政策列出 Qwen 2.5 7B 和 Llama 3.2 3B。',
          '费用：可免费试用；据官网，Pro 每月 $6.99、每年 $39.99 或一次性 $49.99，适用于所有设备。',
          '开发者：官网上署名的个人开发者；没有写明地址或国家，因此不显示总部旗帜。',
          '依据：2026 年 12 月 26 日阅读的官网、隐私政策、条款和 App Store 页面，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评 Thoth。下文关于准确度、速度和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Thoth 之前',
        content: '**Thoth 的隐私政策早于当前版本，因此在信赖任何隐私说法之前，请先确认你的版本使用哪些本地模型和云服务商。**',
        items: [
          '政策与官网不一致之处：最后更新于 2026 年 3 月 24 日的[隐私政策](https://thoth-app.com/privacy/)把 Qwen 2.5 7B 和 Llama 3.2 3B 列为本地模型，把 OpenAI、Anthropic 和 Google 列为云服务商，而[官网](https://www.thoth-app.com)列出 Ministral 3B 和 Gemma 3 12B，2.0.1 更新说明又新增了 Proton 的 Lumo。',
          '已知问题：2.0.1 更新说明称，2.0 版本可能在开始录音时立即卡死，该更新称已修复。',
          '需要留意：[条款](https://thoth-app.com/terms/)规定遵守录音法律完全由你自己负责，而各地法律在只需一方同意和需要所有人同意之间有所不同；Mac 版可以录制会议中其他参与者的音频。',
          '费用与限制：据政策，本地 AI 模型有数 GB 大；Free 每月允许 10 次 AI 操作；据官网，云端 AI 并非在所有国家可用。',
          '替代方案：[LocalBrief](/zh/power-local-llm/localbrief-review)、[Lyonesse](/zh/power-local-llm/lyonesse-review) 或 [Whisper Notes](/zh/power-local-llm/whisper-notes-review)。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Thoth。',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'Thoth 是什么？',
        content: [
          '**Thoth 是适用于 Mac、iPhone 和 iPad 的原生转写应用，录制麦克风（Mac 上还可录制系统音频），用 WhisperKit 转写，并提供说话人检测、摘要和围绕录音的对话。** 据官网，Mac 版用 SwiftUI 和 AppKit 构建，在 Mac 上购买 Pro 还会通过通用购买解锁 iPhone 和 iPad 版。',
          '官网和 App Store 将开发者署名为个人而非公司；隐私政策没有给出地址或国家。App Store 将其归入“效率”类，首次发布于 2026 年 4 月 3 日。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Thoth 通过 App Store 下载，适用于 iPhone、iPad 和 Mac；官网链接到同一页面。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone、iPad 和 Mac',
            '获取方式': '[App Store 上的 Thoth](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            '选项': '官网',
            '获取方式': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            '选项': '条款',
            '获取方式': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: '核对的版本：2.0.1，据 App Store 查询于 2026 年 12 月 16 日更新，是核对时的最新上游更新。可免费下载，应用内可选购 Pro；PromptQuorum 没有安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Thoth 需要较新的苹果系统，本地 AI 模型的下载体积也很大。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'iPhone 和 iPad',
            '来源的说法': 'iOS 26 或更高版本（App Store）',
          },
          {
            '项目': 'Mac',
            '来源的说法': 'Apple 芯片上的 macOS Tahoe；不支持 Intel Mac（官网）',
          },
          {
            '项目': '应用大小',
            '来源的说法': 'App Store 上约 215 MB；每个本地 AI 模型有数 GB（隐私政策）',
          },
          {
            '项目': '网络',
            '来源的说法': '录音、转写以及模型下载后的本地 AI 不需要；云端 AI 需要（官网）',
          },
          {
            '项目': '云端 AI',
            '来源的说法': '需要你自己的 API 密钥；并非所有国家可用（官网）',
          },
        ],
        note: '没有公布 RAM 数值，因此本地 AI 在你的设备上运行多快并不清楚。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网、隐私政策或 App Store 文字，均未经测试。**',
        ],
        items: [
          '**录音。** 据官网，所有设备支持麦克风；Mac 上支持麦克风、系统音频或两者同时。',
          '**转写。** 据 App Store 文字，WhisperKit 支持 99 种语言，带实时转写、自定义词汇，iPhone 上可识别最多 8 位说话人。',
          '**AI 助手。** 带待办事项的摘要、翻译和围绕录音的对话，可用本地模型、iPhone 上的 Apple Intelligence 或你自己的云端密钥。',
          '**匿名化。** 据开发者介绍，文本发送给云服务商之前，姓名、地点、邮箱和电话会在设备上替换为占位符，之后再还原。',
          '**导出。** 据官网，Mac 上 Free 含 WAV 和 TXT；Pro 增加 M4A、AAC、Markdown、RTF、JSON 和 PDF。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，Thoth 在本地处理音频和转写文本，不运营服务器，也不收集个人数据。** 它列出的第三方只有负责支付的 Apple、用于一次性下载模型的 Hugging Face，以及在你提供密钥时可选的 OpenAI、Anthropic 或 Google。',
          '对于云端 AI，政策称应用会先征求你的明确同意，只把转写文本直接发送给你选择的服务商，从不发送音频。官网补充说，云端 AI 可能并非在所有国家可用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。政策的日期早于当前版本，PromptQuorum 没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**在苹果设备上做会议记录的人**：想要转写和摘要，又不想让机器人加入通话。',
          '**注重隐私的用户**：接受开发者的说法，并且更愿意用本地 AI 而不是云端密钥。',
          '**多台设备共用一个 Apple 账户的人**：希望用一次 Pro 购买覆盖 Mac、iPhone 和 iPad。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 官网引用了自己的测评数据，PromptQuorum 没有核对，也没有测试录音。',
          '**隐私说法。** 设备端处理的说法没有用网络流量验证，而且政策早于当前版本。',
          '**本地模型列表。** 政策和官网列出的本地模型不同。',
          '**录音同意。** 在你所在的地方录制通话是否合法，本点评无法回答。',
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
            '应用': '[LocalBrief](/zh/power-local-llm/localbrief-review)',
            '平台': 'iPhone、iPad、Mac',
            '定价方式': '免费起步，Pro 一次性购买（见其点评）',
            '主要区别': '带摘要和跨会议搜索的离线会议录音应用',
          },
          {
            '应用': '[Lyonesse](/zh/power-local-llm/lyonesse-review)',
            '平台': 'iPhone、iPad、Mac',
            '定价方式': '免费下载，付费方案（见其点评）',
            '主要区别': '带 Apple Watch 录音功能的离线会议笔记',
          },
          {
            '应用': '[Whisper Notes](/zh/power-local-llm/whisper-notes-review)',
            '平台': 'iPhone、iPad、Mac',
            '定价方式': '一次性购买（见其点评）',
            '主要区别': '离线转写，其点评称支持说话人标注',
          },
        ],
        note: '竞品价格会变化；请在各应用页面确认。均未与 Thoth 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Thoth 免费吗？',
            a: '据官网，可免费试用，每次麦克风录音 30 分钟，每月 10 次 AI 操作。Pro 每月 $6.99、每年 $39.99 或一次性 $49.99，适用于 Mac、iPhone 和 iPad；仅限 iPhone 和 iPad 则为 $3.99、$22.99 或 $34.99。官网以美元标价。',
          },
          {
            q: 'Thoth 使用哪些本地 AI 模型？',
            a: '官网列出五个设备端模型，包括 Ministral 3B 和 Gemma 3 12B。2026 年 3 月 24 日的隐私政策列出用 llama.cpp 运行的 Qwen 2.5 7B 和 Llama 3.2 3B。在 iPhone 上，App Store 文字还提到 Apple Intelligence。',
          },
          {
            q: 'Thoth 可以离线使用吗？',
            a: '据官网，录音、转写和设备端 AI 摘要无需联网；只有云端 AI 或下载模型时才需要联网。PromptQuorum 没有测试过。',
          },
          {
            q: 'Thoth 能录下通话的双方吗？',
            a: '据官网，Mac 版可以采集麦克风和系统音频。条款把遵守录音法律的责任留给你。',
          },
          {
            q: 'Thoth 的最新版本是什么？',
            a: '据 App Store 查询为 2.0.1，于 2026 年 12 月 16 日更新，核对日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Thoth 是一款更新很快的转写应用，据开发者介绍，它在设备上用 Whisper 转写，提供本地 AI 摘要，云端 AI 只通过你自己的密钥使用。另一方面，其隐私政策写于 3 月，列出的模型和服务商与当前官网和更新说明不同，免费版有限制，云端功能因国家而异，关于隐私和准确度的说法也都没有在这里测试过。请先阅读政策和条款，再用一段不敏感的录音试用免费版。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Thoth 官网](https://www.thoth-app.com) — 功能、价格和常见问题，阅读于 2026 年 12 月 26 日。',
          '[Thoth 隐私政策](https://thoth-app.com/privacy/) — 最后更新于 2026 年 3 月 24 日。',
          '[Thoth 条款](https://thoth-app.com/terms/) — 录音法律与许可条款。',
          '[App Store 上的 Thoth](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — 说明、2.0.1 版本和更新说明。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LocalBrief 点评](/zh/power-local-llm/localbrief-review) — 适用于 iPhone、iPad 和 Mac 的离线会议录音应用。',
          '[Lyonesse 点评](/zh/power-local-llm/lyonesse-review) — 面向苹果设备的离线会议笔记。',
          '[Whisper Notes 点评](/zh/power-local-llm/whisper-notes-review) — 适用于 iPhone 和 Mac、支持说话人标注的离线转写。',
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
    title: 'Thoth 리뷰: 선택형 클라우드 AI와 오래된 개인정보 처리방침',
    seoTitle: 'Thoth 리뷰: 선택형 클라우드 AI, 오래된 처리방침',
    intro: 'Thoth는 iPhone, iPad, Mac용 변환·회의 메모 앱으로, 개발사에 따르면 기기에서 녹음, 변환, 요약을 처리하며 클라우드 AI는 본인 키를 추가한 경우에만 쓰입니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, 이용약관, App Store 설명을 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Thoth는 iPhone과 Mac에서 변환하고 요약은 로컬 AI로 처리합니다. 본인 키의 클라우드 AI는 선택 사항입니다. 무료 한도, Pro 가격, 처리방침을 정리했습니다.',
    twitterDescription: 'Thoth는 iPhone과 Mac에서 변환하고 요약은 로컬 AI로 처리합니다. 본인 키의 클라우드 AI는 선택 사항입니다. 무료 한도, Pro 가격, 처리방침을 정리했습니다.',
    audience: 'Thoth가 어디에서 실행되는지, 어떤 로컬 모델과 클라우드 사업자를 언급하는지, 무료 플랜이 무엇을 포함하는지, 출처가 확인하지 못한 점이 무엇인지 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Thoth 리뷰',
    targetKeywords: [
      'thoth 리뷰',
      'thoth private ai scribe',
      'thoth 앱 iphone',
      'thoth-app.com',
      'thoth pro 가격',
      'thoth 로컬 ai 요약',
      'thoth 회의 녹음 mac',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Thoth(버전 2.0.1, 2026년 12월 16일 업데이트)는 기기에서 WhisperKit으로 변환하고, 로컬 AI 모델로 요약하거나 본인 API 키를 추가하면 클라우드 사업자로 요약할 수 있는 무료 체험형 iPhone·iPad·Mac 앱입니다.** 2026년 3월 24일에 마지막으로 업데이트된 개인정보 처리방침은 공식 사이트와 최신 릴리스 노트보다 다른 로컬 모델을, 더 적은 클라우드 사업자를 언급합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Thoth는 오디오를 클라우드로 보냅니까?',
        answer: '개인정보 처리방침에 따르면 오디오는 전송되지 않으며, 클라우드 AI 사업자에게 가는 것은 변환된 텍스트뿐입니다. 그것도 본인 키를 입력하고 확인 요청에서 동의한 경우에만 해당합니다. 개발사에 따르면 요약은 기기의 로컬 AI 모델로도 실행할 수 있습니다.',
        bullets: [
          '플랫폼: 공식 사이트에 따르면 iOS 26 이상의 iPhone과 iPad, macOS Tahoe가 설치된 Apple silicon Mac.',
          '변환: 공식 사이트에 따르면 WhisperKit과 CoreML, 자동 감지를 갖춘 99개 언어.',
          '무료 플랜: 마이크 녹음 1회당 30분, AI 작업 월 10회.',
          '클라우드 AI: 처리방침은 OpenAI, Anthropic, Google을 언급하며 2.0.1 릴리스 노트에서 Proton의 Lumo가 추가되었습니다.',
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
        label: 'Thoth 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Thoth란?',
        anchor: 'what-is-thoth',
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
            text: 'Thoth는 회의와 음성 메모를 녹음하고 기기의 Whisper로 변환하며, 로컬 AI 모델 또는 본인의 클라우드 키로 요약과 채팅을 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: 'iPhone, iPad, Mac에서 녹음하고 화자별 색으로 구분된 텍스트를 읽은 뒤 요약을 요청합니다. 개발사에 따르면 키를 추가하고 동의하지 않는 한 아무것도 클라우드로 가지 않습니다.',
          },
        ],
        items: [
          '유지보수: App Store 조회에 따르면 버전 2.0.1은 2026년 12월 16일에 업데이트되었고 앱은 2026년 4월 3일에 처음 출시되었습니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '로컬 AI: 공식 사이트는 Ministral 3B와 Gemma 3 12B를 포함한 기기 내 모델 5개를, 처리방침은 Qwen 2.5 7B와 Llama 3.2 3B를 언급합니다.',
          '비용: 무료로 체험할 수 있으며, 공식 사이트에 따르면 Pro는 월 6.99달러, 연 39.99달러, 1회 49.99달러로 모든 기기에서 쓸 수 있습니다.',
          '개발사: 공식 사이트에 이름이 나오는 개인 개발자이며 주소와 국가가 없어 본사 국기는 표시하지 않습니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 개인정보 처리방침, 이용약관, App Store 설명이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Thoth를 설치, 실행, 측정하지 않았습니다. 정확도, 속도, 개인정보에 관한 아래 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Thoth 설치 전에',
        content: '**Thoth의 개인정보 처리방침은 현재 버전보다 오래되었으므로, 개인정보 관련 설명을 믿기 전에 본인 버전이 쓰는 로컬 모델과 클라우드 사업자를 확인하십시오.**',
        items: [
          '처리방침과 사이트가 맞지 않는 점: 2026년 3월 24일에 마지막으로 업데이트된 [개인정보 처리방침](https://thoth-app.com/privacy/)은 로컬 모델로 Qwen 2.5 7B와 Llama 3.2 3B를, 클라우드 사업자로 OpenAI, Anthropic, Google을 언급하지만, [공식 사이트](https://www.thoth-app.com)는 Ministral 3B와 Gemma 3 12B를 언급하고 2.0.1 릴리스 노트에서는 Proton의 Lumo가 추가되었습니다.',
          '알려진 문제: 2.0.1 릴리스 노트에 따르면 버전 2.0은 녹음을 시작하자마자 멈출 수 있었으며, 이번 업데이트로 고쳐졌다고 합니다.',
          '주의할 점: [이용약관](https://thoth-app.com/terms/)은 대화 녹음에 관한 법률 준수를 전적으로 사용자 책임으로 둡니다. 법률은 한쪽 동의로 충분한 곳과 모든 당사자의 동의가 필요한 곳에 따라 다르며, Mac 앱은 회의의 다른 참가자 오디오도 녹음할 수 있습니다.',
          '비용과 한도: 처리방침에 따르면 로컬 AI 모델은 수 GB이고, Free는 월 10회의 AI 작업까지이며, 공식 사이트에 따르면 클라우드 AI는 모든 국가에서 쓸 수 있지는 않습니다.',
          '대안: [LocalBrief](/ko/power-local-llm/localbrief-review), [Lyonesse](/ko/power-local-llm/lyonesse-review), [Whisper Notes](/ko/power-local-llm/whisper-notes-review).',
        ],
        note: '2026년 12월 26일에 확인했습니다. PromptQuorum은 Thoth를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-thoth',
        title: 'Thoth란?',
        content: [
          '**Thoth는 Mac, iPhone, iPad용 네이티브 변환 앱으로, 마이크와 (Mac에서는) 시스템 오디오를 녹음하고 WhisperKit으로 변환하며 화자 감지, 요약, 녹음에 대한 채팅을 더합니다.** 공식 사이트에 따르면 Mac 앱은 SwiftUI와 AppKit으로 만들었고, Mac에서 Pro를 구매하면 통합 구매로 iPhone·iPad 앱도 열립니다.',
          '공식 사이트와 App Store는 개발자로 회사가 아닌 개인을 밝히고 있으며 개인정보 처리방침에는 주소와 국가가 없습니다. App Store에서는 생산성 카테고리이고 첫 출시는 2026년 4월 3일입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Thoth는 iPhone, iPad, Mac용으로 App Store에서 내려받으며, 공식 사이트도 같은 페이지로 연결됩니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone, iPad, Mac',
            '입수 방법': '[App Store의 Thoth](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313)',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[thoth-app.com](https://www.thoth-app.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[thoth-app.com/privacy](https://thoth-app.com/privacy/)',
          },
          {
            '항목': '이용약관',
            '입수 방법': '[thoth-app.com/terms](https://thoth-app.com/terms/)',
          },
        ],
        note: '확인한 버전: 2.0.1. App Store 조회에 따르면 2026년 12월 16일에 업데이트되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 무료로 내려받고 앱 안에서 Pro를 선택 구매할 수 있습니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Thoth에는 최신 Apple 운영체제가 필요하고, 로컬 AI 모델은 용량이 큰 다운로드입니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone, iPad',
            '출처의 설명': 'iOS 26 이상(App Store)',
          },
          {
            '항목': 'Mac',
            '출처의 설명': 'Apple silicon의 macOS Tahoe, Intel Mac은 지원하지 않음(공식 사이트)',
          },
          {
            '항목': '앱 크기',
            '출처의 설명': 'App Store에서 약 215MB, 로컬 AI 모델은 각각 수 GB(개인정보 처리방침)',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '녹음, 변환, 모델 다운로드 후의 로컬 AI에는 불필요, 클라우드 AI에는 필요(공식 사이트)',
          },
          {
            '항목': '클라우드 AI',
            '출처의 설명': '본인 API 키 필요, 모든 국가에서 쓸 수 있지는 않음(공식 사이트)',
          },
        ],
        note: 'RAM 수치가 공개되어 있지 않아 본인 기기에서 로컬 AI가 얼마나 빠르게 동작하는지는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트, 개인정보 처리방침, App Store 설명에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**녹음.** 공식 사이트에 따르면 모든 기기에서 마이크, Mac에서는 마이크, 시스템 오디오 또는 둘 다.',
          '**변환.** App Store 설명에 따르면 WhisperKit으로 99개 언어, 실시간 변환, 사용자 어휘, iPhone에서 최대 8명의 화자 식별. 공식 사이트가 예로 든 언어는 영어, 프랑스어, 일본어, 아랍어이며 한국어는 예에 없습니다.',
          '**AI 어시스턴트.** 할 일이 포함된 요약, 번역, 녹음에 대한 채팅을 로컬 모델, iPhone의 Apple Intelligence 또는 본인 클라우드 키로 처리합니다.',
          '**익명화.** 개발사에 따르면 클라우드 사업자에 텍스트를 보내기 전에 이름, 지명, 이메일, 전화번호를 기기에서 토큰으로 바꾸고 이후 복원합니다.',
          '**내보내기.** 공식 사이트에 따르면 Mac의 Free는 WAV와 TXT를, Pro는 M4A, AAC, Markdown, RTF, JSON, PDF를 추가합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Thoth는 오디오와 변환 텍스트를 로컬에서 처리하고, 서버를 운영하지 않으며, 개인정보를 수집하지 않습니다.** 처리방침이 언급하는 제3자는 결제를 맡는 Apple, 모델을 1회 내려받는 Hugging Face, 그리고 키를 입력한 경우 선택적으로 OpenAI, Anthropic, Google뿐입니다.',
          '클라우드 AI에 대해 처리방침은 앱이 먼저 명시적 동의를 구하고, 변환된 텍스트만 선택한 사업자에게 직접 보내며, 오디오는 보내지 않는다고 밝힙니다. 공식 사이트는 클라우드 AI를 모든 국가에서 쓸 수 있지는 않다고 덧붙입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. 처리방침의 날짜는 현재 버전보다 앞서며, PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Apple 기기에서 회의 메모를 작성하는 분**: 통화에 봇을 넣지 않고 변환과 요약을 원하는 분.',
          '**개인정보를 중시하는 사용자**: 개발사의 설명을 받아들이고 클라우드 키보다 로컬 AI를 선호하는 분.',
          '**여러 기기에서 같은 Apple 계정을 쓰는 분**: Mac, iPhone, iPad에 Pro를 한 번만 구매하고 싶은 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 공식 사이트는 자체 측정값을 제시하지만 PromptQuorum은 이를 확인하지 않았고 녹음도 시험하지 않았습니다.',
          '**개인정보 관련 주장.** 기기 내 처리 주장은 네트워크 트래픽으로 확인하지 않았으며 처리방침은 현재 버전보다 오래되었습니다.',
          '**로컬 모델 목록.** 처리방침과 공식 사이트가 언급하는 로컬 모델이 서로 다릅니다.',
          '**녹음 동의.** 통화를 녹음하는 것이 본인 지역에서 적법한지는 이 리뷰가 말할 수 없습니다.',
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
            '앱': '[LocalBrief](/ko/power-local-llm/localbrief-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 방식': '무료 시작, Pro 1회 구매(해당 리뷰 참조)',
            '주요 차이': '요약과 회의 간 검색을 갖춘 오프라인 회의 녹음 앱',
          },
          {
            '앱': '[Lyonesse](/ko/power-local-llm/lyonesse-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 방식': '무료 다운로드, 유료 플랜(해당 리뷰 참조)',
            '주요 차이': 'Apple Watch 녹음기를 갖춘 오프라인 회의 메모',
          },
          {
            '앱': '[Whisper Notes](/ko/power-local-llm/whisper-notes-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 방식': '1회 구매(해당 리뷰 참조)',
            '주요 차이': '해당 리뷰에 따르면 화자 구분이 있는 오프라인 변환',
          },
        ],
        note: '경쟁 앱의 가격은 바뀝니다. 각 앱의 상세 페이지에서 확인하십시오. Thoth와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Thoth는 무료입니까?',
            a: '공식 사이트에 따르면 무료로 체험할 수 있으며 마이크 녹음 1회당 30분, AI 작업 월 10회까지입니다. Pro는 Mac, iPhone, iPad 공용으로 월 6.99달러, 연 39.99달러, 1회 49.99달러이고 iPhone과 iPad 전용은 3.99달러, 22.99달러, 34.99달러입니다. 공식 사이트는 가격을 미국 달러로 표시합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
          {
            q: 'Thoth는 어떤 로컬 AI 모델을 씁니까?',
            a: '공식 사이트는 Ministral 3B와 Gemma 3 12B를 포함한 기기 내 모델 5개를 언급합니다. 2026년 3월 24일자 개인정보 처리방침은 llama.cpp로 실행하는 Qwen 2.5 7B와 Llama 3.2 3B를 언급합니다. iPhone에서는 App Store 설명이 Apple Intelligence도 언급합니다.',
          },
          {
            q: 'Thoth는 오프라인에서 동작합니까?',
            a: '공식 사이트에 따르면 녹음, 변환, 기기 내 AI 요약은 인터넷 없이 동작하며, 인터넷은 클라우드 AI나 모델 다운로드에만 필요합니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          },
          {
            q: 'Thoth는 통화의 양쪽을 녹음할 수 있습니까?',
            a: '공식 사이트에 따르면 Mac 앱은 마이크와 시스템 오디오를 담을 수 있습니다. 이용약관은 녹음 관련 법률 준수를 사용자에게 맡깁니다.',
          },
          {
            q: 'Thoth의 최신 버전은 무엇입니까?',
            a: 'App Store 조회에 따르면 2026년 12월 16일에 업데이트된 버전 2.0.1이며, 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Thoth는 업데이트가 빠른 변환 앱으로, 개발사에 따르면 기기의 Whisper로 변환하고 로컬 AI 요약을 제공하며 클라우드 AI는 본인 키로만 씁니다. 반면 개인정보 처리방침은 3월자라 현재 공식 사이트와 릴리스 노트와는 다른 모델과 사업자를 언급하고, 무료 플랜에는 한도가 있으며, 클라우드 기능은 국가에 따라 다르고, 개인정보나 정확도에 관한 주장은 여기서 검증하지 않았습니다. 처리방침과 약관을 읽은 뒤 민감하지 않은 녹음으로 무료 플랜을 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Thoth 공식 사이트](https://www.thoth-app.com) — 기능, 가격, FAQ. 2026년 12월 26일 확인.',
          '[Thoth 개인정보 처리방침](https://thoth-app.com/privacy/) — 2026년 3월 24일 최종 업데이트.',
          '[Thoth 이용약관](https://thoth-app.com/terms/) — 녹음 관련 법률과 라이선스 규정.',
          '[App Store의 Thoth](https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313) — 설명, 버전 2.0.1, 릴리스 노트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LocalBrief 리뷰](/ko/power-local-llm/localbrief-review) — iPhone, iPad, Mac용 오프라인 회의 녹음 앱.',
          '[Lyonesse 리뷰](/ko/power-local-llm/lyonesse-review) — Apple 기기용 오프라인 회의 메모.',
          '[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — 화자 구분이 있는 iPhone·Mac용 오프라인 변환.',
        ],
      },
    },
  },
}
