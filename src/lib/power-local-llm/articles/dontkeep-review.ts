// DontKeep Review: erase timing, iOS 26 limits and data flow (FeatureAppPost)
// Slug: dontkeep-review
// Companion to: pocketpal-ai-review, locally-ai-review, private-llm-review, enclave-ai-review-2026
// Sources (all read 2026-12-26, no hands-on testing): dontkeep.dev (robots.txt allows all; home, /en/privacy updated 2026-10-17, /en/legal-notice,
// /en/support, and the fr/es/ar versions linked in those locales), the App Store listing (id6823803935) and the iTunes lookup API
// (version 1.3, currentVersionReleaseDate 2026-12-09, releaseDate 2026-11-03). Publisher: an individual developer, legal notice address in Paris -> HQ FR.
// Free app; the Pro price is shown only inside the app, so no currency figures and no currency localisation.
// No pictures (owner rule 2026-12-26). geo-translation: APPLIED (8 locales). ja/ko local example: none found (site has no ja/ko version).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://dontkeep.dev/en',
    nugget: {
      angle: 'erase timing',
      fact: 'The home page says a chat disappears when you close the app; the privacy policy adds that it is erased at the latest after a delay set in Settings, one hour by default and from immediate to 24 hours.',
      sourceUrl: 'https://dontkeep.dev/en/privacy',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'DontKeep Review: When Chats Vanish and What Needs iOS 26',
    seoTitle: 'DontKeep Review: Chat Erase Timing and iOS 26 Limits',
    intro: 'DontKeep is a free iPhone app that, per its maker, runs Gemma language models on the phone and erases a chat when you close the app. This review reflects its website, privacy policy, legal notice and App Store listing read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'DontKeep, per its maker, runs Gemma models on iPhone with no account. Its privacy policy adds an erase delay to the close-app rule; dictation needs iOS 26.',
    twitterDescription: 'DontKeep, per its maker, runs Gemma models on iPhone with no account. Its privacy policy adds an erase delay to the close-app rule; dictation needs iOS 26.',
    audience: 'iPhone owners who want to know when DontKeep erases a chat, what it needs, what leaves the phone, and which claims remain unchecked.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DontKeep review',
    targetKeywords: [
      'dontkeep review',
      'dontkeep app',
      'dontkeep private offline ai',
      'dontkeep.dev',
      'dontkeep iphone gemma',
      'offline ai chat iphone',
      'dontkeep pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep (version 1.3, listed on the App Store as updated on 9 December 2026) is a free iPhone app that, per its maker, runs Gemma language models on the phone with no account.** The website says a chat disappears when you close the app; the privacy policy adds that it is erased at the latest after a delay you can set, one hour by default.',
    quickAnswerTop: {
      en: {
        question: 'When does DontKeep erase a chat?',
        answer: 'Per the maker, a chat exists only in memory and disappears when you close the app, and the privacy policy adds that it is erased at the latest after a delay set in Settings: one hour by default, from immediate to 24 hours. A chat you keep with “Keep” is stored encrypted on the iPhone.',
        bullets: [
          'Models are downloaded once from Hugging Face, 290 MB to 4.6 GB per the website; per the policy this is the only connection the app makes.',
          'The app needs iOS 17; dictation and meeting mode need iOS 26.',
          'The App Store lists the app as free with one in-app purchase, DontKeep Pro, which per the website removes the 15-minute limit per meeting.',
          'PromptQuorum has not installed or run it.',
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
        label: 'Before You Install DontKeep',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is DontKeep?',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeep is a free iPhone app that, according to its maker, runs Gemma models on the device and keeps a chat only in memory unless you choose to keep it.',
          },
          {
            type: 'plain-terms',
            text: 'You download a model once, chat with or without a connection, and the conversation is erased when you close the app or after a short delay, per the maker.',
          },
        ],
        items: [
          'Maintenance: the App Store lists version 1.3 as updated on 9 December 2026, 17 days before this check, and the app as first listed on 3 November 2026; no stale-project warning applies.',
          'Models: Gemma 3 and Gemma 4 variants run with llama.cpp, per the website; the website says it is not affiliated with Google.',
          'Limits: iOS 17 for the app, iOS 26 for dictation and meeting mode, and 3 to 12 GB of memory depending on the model, per the website.',
          'Maker: a single named publisher whose legal notice gives a Paris address, so the directory shows a France flag.',
          'Basis: website, privacy policy, legal notice and App Store listing read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or timed DontKeep. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install DontKeep',
        content: '**The erase rule has two versions: the website says on close, and the privacy policy adds a delay you can set, one hour by default.**',
        items: [
          'What the website does not lead with: the [privacy policy](https://dontkeep.dev/en/privacy) says a chat disappears when you close the app and at the latest after a delay set in Settings, one hour by default and from immediate to 24 hours; the [home page](https://dontkeep.dev/en) mentions only closing the app.',
          'Known limits: dictation and meeting mode need iOS 26 and an iPhone where Apple’s speech recognition runs on the device; without DontKeep Pro a meeting stops after 15 minutes and the transcript is kept, per the website. The [App Store page](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) says replies can be wrong.',
          'Be careful: per the policy, Hugging Face receives the iPhone’s IP address when a model is downloaded, and iOS still records that the app is installed and opened. The app reminds you to get participants’ consent before meeting mode, per the website.',
          'Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review), [Locally AI](/power-local-llm/locally-ai-review), [Private LLM](/power-local-llm/private-llm-review) or [Enclave AI](/power-local-llm/enclave-ai-review).',
          'What this page adds: the two erase rules, the OS limits and the data flow in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested DontKeep.',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'What Is DontKeep?',
        content: [
          '**DontKeep is an iPhone chat app from an individual developer that, per its website, runs Gemma models locally and writes nothing to storage unless you tap Keep.** The website says the models come from Google’s Gemma family and run through llama.cpp, an open-source engine, and that DontKeep is not affiliated with Google.',
          'The App Store text lists streaming replies with speed statistics, a model catalog from 0.3 GB to 4.6 GB flagged as recommended or too large for your iPhone, controls for system prompt, temperature and other sampling settings, on-device dictation and photo input from the camera. Kept chats are encrypted, excluded from backups and can be locked with Face ID, per the website. The website also says its maker builds custom local apps for companies. No source code repository is linked on the website.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**DontKeep is downloaded from the App Store; the website links there.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone',
            'How to get it': '[DontKeep on the App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            Option: 'Website',
            'How to get it': '[dontkeep.dev](https://dontkeep.dev/en)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[dontkeep.dev/en/privacy](https://dontkeep.dev/en/privacy)',
          },
          {
            Option: 'Legal notice',
            'How to get it': '[dontkeep.dev/en/legal-notice](https://dontkeep.dev/en/legal-notice)',
          },
          {
            Option: 'Support',
            'How to get it': '[dontkeep.dev/en/support](https://dontkeep.dev/en/support)',
          },
        ],
        note: 'Version reviewed: 1.3, updated on 9 December 2026 per the App Store (iTunes lookup), the latest upstream update when checked on 26 December 2026. The app is free; DontKeep Pro is a one-time in-app purchase whose price the website says is shown in the app. PromptQuorum did not download or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The app needs iOS 17; the model you pick decides how much memory you need.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone',
            'What the sources say': 'iOS 17 or later (website, store)',
          },
          {
            Item: 'Best results',
            'What the sources say': 'iPhone 15 Pro and newer (website)',
          },
          {
            Item: 'Dictation, meetings',
            'What the sources say': 'iOS 26 (website)',
          },
          {
            Item: 'Model size',
            'What the sources say': '290 MB to 4.6 GB (website)',
          },
          {
            Item: 'Model memory',
            'What the sources say': '3 GB (smallest) to 12 GB (largest) (website)',
          },
          {
            Item: 'App size',
            'What the sources say': 'About 17 MB, models extra (store)',
          },
          {
            Item: 'Mac',
            'What the sources say': 'Listed; “Not verified for macOS” (store)',
          },
        ],
        note: 'The memory figures are the website’s recommendations per model; none were tested here.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or the store text; none has been tested.**',
        ],
        items: [
          '**Offline chat.** Gemma models run on the iPhone; after the download the app works in airplane mode, per the website.',
          '**Erase and keep.** One tap erases the chat and the model’s working memory; “Keep” stores it encrypted, with optional Face ID.',
          '**Controls.** System prompt, temperature, top-k, top-p, min-p, repetition penalty, maximum tokens and context size, per the store text.',
          '**Dictation and photos.** Speech is transcribed on the device by Apple’s recognition, and a camera photo can be shown to the model, per the store text.',
          '**Meeting mode.** Live transcript and a summary by the local model; free up to 15 minutes per meeting, per the website.',
          '**Version 1.3.** The release notes list a faster launch, automatic summaries of long chats, better meeting minutes and verification of downloaded models.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, conversations are processed on the iPhone and never sent to a server, and the only connection the app makes is the model download from Hugging Face, when you ask for it.** The policy lists no account, no usage statistics and no advertising tools, and says the Pro purchase runs through the App Store with sales reports from Apple that do not identify you.',
          'The policy, last updated 17 October 2026, names the developer as data controller. It says iOS records on its own that the app is installed and opened, and Hugging Face receives the IP address during a download.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum did not inspect network traffic or the app’s code.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone owners** who want a chat app that keeps nothing by default and can run offline.',
          '**People on iPhone 15 Pro or newer** who can fit a larger Gemma model.',
          '**Users who accept a project with a single named publisher**, no company and no source repository.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality and speed.** The site rates models on its own scale; no replies were generated here.',
          '**Erase behavior.** Neither the close-app rule nor the delay was tested.',
          '**Privacy statements.** No network traffic was inspected.',
          '**Pro price.** The price is shown only inside the app; it was not read here.',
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
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Free local LLM client for iOS and Android',
          },
          {
            App: '[Locally AI](/power-local-llm/locally-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free / closed source',
            'Key difference': 'Runs open models on-device via MLX',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            Platforms: 'iOS, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Polished iOS and macOS local LLM app',
          },
          {
            App: '[Enclave AI](/power-local-llm/enclave-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Offline assistant; subscription tier',
          },
        ],
        note: 'Competitor details come from their directory entries and change often; confirm price, license and platforms on each listing. None was tested against DontKeep.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'When does DontKeep erase a chat?',
            a: 'Per the website a chat disappears when you close the app; per the privacy policy it is erased at the latest after a delay set in Settings, one hour by default. A chat you keep is stored encrypted until you delete it.',
          },
          {
            q: 'Does DontKeep work offline?',
            a: 'Per the maker, yes, once a model is downloaded; the privacy policy names the model download as the only connection. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'Which iPhones run DontKeep?',
            a: 'The website says iOS 17 or later, with best results on iPhone 15 Pro and newer; dictation and meeting mode need iOS 26.',
          },
          {
            q: 'Is DontKeep free?',
            a: 'The App Store lists it as free with one in-app purchase, DontKeep Pro, a one-time purchase that removes the 15-minute meeting limit; the website says its price appears in the app.',
          },
          {
            q: 'Is the website available in other languages?',
            a: 'The website offers French, English, Spanish and Arabic; no Japanese or Korean version was found on 26 December 2026.',
          },
          {
            q: 'What is the latest version of DontKeep?',
            a: 'The App Store lists version 1.3, updated on 9 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DontKeep is a young, free iPhone chat app that, per its maker, runs Gemma models on the phone and keeps nothing unless you ask. Against that, the erase rule has a delay setting the website does not mention, dictation and meetings need iOS 26, larger models need up to 12 GB of memory, it has a single named publisher and no source repository, and none of its privacy or speed claims was tested here. Read the privacy policy first; then try a small model with non-sensitive text.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[DontKeep website](https://dontkeep.dev/en) — product summary, FAQ and model table, checked 26 December 2026.',
          '[DontKeep privacy policy](https://dontkeep.dev/en/privacy) — data flow and erase delay, last updated 17 October 2026.',
          '[DontKeep legal notice](https://dontkeep.dev/en/legal-notice) — publisher and hosting.',
          '[DontKeep support page](https://dontkeep.dev/en/support) — requirements and common issues.',
          '[DontKeep on the App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — price, in-app purchase, compatibility and version history.',
          '[App Store lookup for DontKeep](https://itunes.apple.com/lookup?id=6823803935) — version 1.3 and its release date of 9 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free local LLM client for iOS and Android.',
          '[Locally AI Review](/power-local-llm/locally-ai-review) — an on-device chat app for iPhone, iPad and Mac.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid local LLM app for iOS and macOS.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — an offline assistant for iPhone, iPad and Mac.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DontKeep Review: When Chats Vanish and What Needs iOS 26',
      description: 'DontKeep review: free iPhone chat app that runs Gemma models on the phone. Erase timing, iOS 26 limits, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/dontkeep-review',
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
        audienceType: 'People evaluating an offline AI chat app for iPhone',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'DontKeep',
          url: 'https://dontkeep.dev/en',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS',
          softwareVersion: '1.3',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dontkeep-review',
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
          name: 'DontKeep Review',
          item: 'https://www.promptquorum.com/power-local-llm/dontkeep-review',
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
    theme: 'Mobile & Edge LLMs',
    title: 'DontKeep-Rezension: Wann Chats verschwinden und was iOS 26 braucht',
    seoTitle: 'DontKeep-Rezension: Lösch-Zeitpunkt und iOS-26-Grenzen',
    intro: 'DontKeep ist eine kostenlose iPhone-App, die laut Hersteller Gemma-Sprachmodelle auf dem Telefon ausführt und einen Chat löscht, sobald Sie die App schließen. Dieser Beitrag beruht auf Website, Datenschutzerklärung, Impressum und App-Store-Eintrag, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'DontKeep führt laut Hersteller Gemma-Modelle auf dem iPhone ohne Konto aus. Die Datenschutzerklärung ergänzt eine Löschfrist; Diktat braucht iOS 26.',
    twitterDescription: 'DontKeep führt laut Hersteller Gemma-Modelle auf dem iPhone ohne Konto aus. Die Datenschutzerklärung ergänzt eine Löschfrist; Diktat braucht iOS 26.',
    audience: 'iPhone-Besitzer, die wissen möchten, wann DontKeep einen Chat löscht, was die App voraussetzt, was das Telefon verlässt und welche Angaben ungeprüft bleiben.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DontKeep-Rezension',
    targetKeywords: [
      'DontKeep Rezension',
      'DontKeep Erfahrungen',
      'DontKeep App',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      'Offline-KI-Chat iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep (Version 1.3, im App Store am 9. Dezember 2026 aktualisiert) ist eine kostenlose iPhone-App, die laut Hersteller Gemma-Sprachmodelle ohne Konto auf dem Telefon ausführt.** Die Website sagt, ein Chat verschwinde beim Schließen der App; die Datenschutzerklärung ergänzt, er werde spätestens nach einer einstellbaren Frist gelöscht, standardmäßig nach einer Stunde.',
    quickAnswerTop: {
      de: {
        question: 'Wann löscht DontKeep einen Chat?',
        answer: 'Laut Hersteller existiert ein Chat nur im Arbeitsspeicher und verschwindet beim Schließen der App; die Datenschutzerklärung ergänzt, dass er spätestens nach einer in den Einstellungen gesetzten Frist gelöscht wird: standardmäßig eine Stunde, einstellbar von sofort bis 24 Stunden. Ein mit „Behalten“ gesicherter Chat wird verschlüsselt auf dem iPhone gespeichert.',
        bullets: [
          'Modelle werden einmal von Hugging Face geladen, laut Website 290 MB bis 4,6 GB; laut Erklärung ist das die einzige Verbindung der App.',
          'Die App braucht iOS 17; Diktat und Meeting-Modus brauchen iOS 26.',
          'Der App Store führt die App als gratis mit einem In-App-Kauf, DontKeep Pro, der laut Website das 15-Minuten-Limit pro Meeting aufhebt.',
          'PromptQuorum hat die App weder installiert noch ausgeführt.',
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
        label: 'Vor der Installation von DontKeep',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist DontKeep?',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeep ist eine kostenlose iPhone-App, die laut Hersteller Gemma-Modelle auf dem Gerät ausführt und einen Chat nur im Arbeitsspeicher hält, sofern Sie ihn nicht behalten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden einmal ein Modell, chatten mit oder ohne Verbindung, und das Gespräch wird laut Hersteller beim Schließen der App oder nach kurzer Frist gelöscht.',
          },
        ],
        items: [
          'Pflege: Der App Store nennt Version 1.3 mit Update am 9. Dezember 2026, 17 Tage vor dieser Prüfung, und die App seit dem 3. November 2026 gelistet; eine Warnung vor einem verwaisten Projekt gilt nicht.',
          'Modelle: Varianten von Gemma 3 und Gemma 4 laufen laut Website mit llama.cpp; die Website erklärt, sie sei nicht mit Google verbunden.',
          'Grenzen: iOS 17 für die App, iOS 26 für Diktat und Meeting-Modus und je nach Modell 3 bis 12 GB Speicher, laut Website.',
          'Hersteller: ein einzelner genannter Herausgeber, dessen Impressum eine Pariser Adresse nennt; das Verzeichnis zeigt daher eine Frankreich-Flagge.',
          'Grundlage: Website, Datenschutzerklärung, Impressum und App-Store-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat DontKeep weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Qualität und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von DontKeep',
        content: '**Die Löschregel gibt es in zwei Fassungen: Die Website sagt „beim Schließen“, die Datenschutzerklärung ergänzt eine einstellbare Frist, standardmäßig eine Stunde.**',
        items: [
          'Was die Website nicht hervorhebt: Laut [Datenschutzerklärung](https://dontkeep.dev/en/privacy) verschwindet ein Chat beim Schließen der App und spätestens nach einer in den Einstellungen gesetzten Frist, standardmäßig eine Stunde, einstellbar von sofort bis 24 Stunden; die [Startseite](https://dontkeep.dev/en) nennt nur das Schließen der App.',
          'Bekannte Grenzen: Diktat und Meeting-Modus brauchen iOS 26 und ein iPhone, auf dem Apples Spracherkennung auf dem Gerät läuft; ohne DontKeep Pro endet ein Meeting laut Website nach 15 Minuten, das Transkript bleibt erhalten. Der [App-Store-Eintrag](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) weist darauf hin, dass Antworten falsch sein können.',
          'Vorsicht: Laut Erklärung erhält Hugging Face beim Modell-Download die IP-Adresse des iPhones, und iOS protokolliert weiterhin, dass die App installiert und geöffnet wurde. Vor dem Meeting-Modus erinnert die App laut Website daran, die Einwilligung der Teilnehmer einzuholen.',
          'Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [Locally AI](/de/power-local-llm/locally-ai-review), [Private LLM](/de/power-local-llm/private-llm-review) oder [Enclave AI](/de/power-local-llm/enclave-ai-review).',
          'Was diese Seite ergänzt: beide Löschregeln, die Systemgrenzen und den Datenfluss an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat DontKeep weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'Was ist DontKeep?',
        content: [
          '**DontKeep ist eine iPhone-Chat-App von einem Einzelentwickler, die laut Website Gemma-Modelle lokal ausführt und nichts speichert, solange Sie nicht „Behalten“ tippen.** Die Website nennt die Modelle aus Googles Gemma-Familie, ausgeführt mit der Open-Source-Engine llama.cpp, und erklärt, DontKeep sei nicht mit Google verbunden.',
          'Der App-Store-Text nennt Antworten im Streaming mit Tempoangaben, einen Modellkatalog von 0,3 bis 4,6 GB mit Markierung „empfohlen“ oder „zu groß“ für Ihr iPhone, Einstellungen für Systemprompt, Temperatur und weitere Sampling-Parameter, Diktat auf dem Gerät und Fotoeingabe per Kamera. Behaltene Chats sind laut Website verschlüsselt, von Backups ausgenommen und per Face ID sperrbar. Die Website nennt außerdem, dass der Hersteller individuelle lokale Apps für Unternehmen baut. Auf der Website ist kein Quellcode-Repository verlinkt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**DontKeep laden Sie aus dem App Store; die Website verweist dorthin.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'iPhone',
            Bezugsquelle: '[DontKeep im App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[dontkeep.dev](https://dontkeep.dev/en)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsquelle: '[dontkeep.dev/en/privacy](https://dontkeep.dev/en/privacy)',
          },
          {
            Option: 'Impressum',
            Bezugsquelle: '[dontkeep.dev/en/legal-notice](https://dontkeep.dev/en/legal-notice)',
          },
          {
            Option: 'Support',
            Bezugsquelle: '[dontkeep.dev/en/support](https://dontkeep.dev/en/support)',
          },
        ],
        note: 'Geprüfte Version: 1.3, laut App Store (iTunes-Abfrage) am 9. Dezember 2026 aktualisiert; das war das jüngste Upstream-Update am 26. Dezember 2026. Die App ist gratis; DontKeep Pro ist ein einmaliger In-App-Kauf, dessen Preis laut Website in der App steht. PromptQuorum hat die App weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die App braucht iOS 17; das gewählte Modell bestimmt, wie viel Speicher nötig ist.**',
        ],
        columns: [
          'Punkt',
          'Angabe der Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone',
            'Angabe der Quellen': 'iOS 17 oder neuer (Website, Store)',
          },
          {
            Punkt: 'Beste Ergebnisse',
            'Angabe der Quellen': 'iPhone 15 Pro und neuer (Website)',
          },
          {
            Punkt: 'Diktat, Meetings',
            'Angabe der Quellen': 'iOS 26 (Website)',
          },
          {
            Punkt: 'Modellgröße',
            'Angabe der Quellen': '290 MB bis 4,6 GB (Website)',
          },
          {
            Punkt: 'Modell-Speicher',
            'Angabe der Quellen': '3 GB (kleinstes) bis 12 GB (größtes) (Website)',
          },
          {
            Punkt: 'App-Größe',
            'Angabe der Quellen': 'Etwa 17 MB, Modelle extra (Store)',
          },
          {
            Punkt: 'Mac',
            'Angabe der Quellen': 'Gelistet; „nicht für macOS geprüft“ (Store)',
          },
        ],
        note: 'Die Speicherangaben sind die Empfehlungen der Website je Modell; getestet wurde keine.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von der Website oder dem Store-Text; keiner wurde getestet.**',
        ],
        items: [
          '**Offline-Chat.** Gemma-Modelle laufen auf dem iPhone; nach dem Download funktioniert die App laut Website im Flugmodus.',
          '**Löschen und behalten.** Ein Tipp löscht den Chat und das Arbeitsgedächtnis des Modells; „Behalten“ speichert ihn verschlüsselt, optional mit Face ID.',
          '**Einstellungen.** Systemprompt, Temperatur, Top-k, Top-p, Min-p, Wiederholungsstrafe, maximale Tokens und Kontextgröße, laut Store-Text.',
          '**Diktat und Fotos.** Sprache wird laut Store-Text auf dem Gerät mit Apples Erkennung transkribiert, und ein Kamerafoto lässt sich dem Modell zeigen.',
          '**Meeting-Modus.** Live-Transkript und Zusammenfassung durch das lokale Modell; laut Website bis 15 Minuten pro Meeting gratis.',
          '**Version 1.3.** Die Release-Notizen nennen schnelleren Start, automatische Zusammenfassungen langer Chats, bessere Meeting-Protokolle und Prüfung geladener Modelle.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung werden Gespräche auf dem iPhone verarbeitet und nie an einen Server gesendet; die einzige Verbindung der App ist der Modell-Download von Hugging Face auf Ihre Anforderung.** Die Erklärung nennt kein Konto, keine Nutzungsstatistik und keine Werbewerkzeuge und sagt, der Pro-Kauf laufe über den App Store, mit Verkaufsberichten von Apple, die Sie nicht identifizieren.',
          'Die Erklärung, zuletzt am 17. Oktober 2026 aktualisiert, nennt den Entwickler als Verantwortlichen. Sie sagt, iOS protokolliere selbst, dass die App installiert und geöffnet wurde, und Hugging Face erhalte beim Download die IP-Adresse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Code der App untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer**, die eine Chat-App wollen, die standardmäßig nichts behält und offline laufen kann.',
          '**Nutzer eines iPhone 15 Pro oder neuer**, die ein größeres Gemma-Modell unterbringen können.',
          '**Nutzer, die ein Projekt mit einem einzelnen genannten Herausgeber** ohne Unternehmen und ohne Quellcode-Repository akzeptieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Antwortqualität und Tempo.** Die Website bewertet Modelle auf eigener Skala; hier wurden keine Antworten erzeugt.',
          '**Löschverhalten.** Weder die Regel beim Schließen noch die Frist wurde getestet.',
          '**Datenschutzaussagen.** Der Netzwerkverkehr wurde nicht untersucht.',
          '**Pro-Preis.** Der Preis steht nur in der App; er wurde hier nicht gelesen.',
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
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iOS, Android',
            'Preis / Lizenz': 'Gratis / MIT',
            Hauptunterschied: 'Kostenloser lokaler LLM-Client für iOS, Android',
          },
          {
            App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Gratis / Closed Source',
            Hauptunterschied: 'Offene Modelle auf dem Gerät via MLX',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            Plattformen: 'iOS, Mac',
            'Preis / Lizenz': 'Bezahlt / Closed Source',
            Hauptunterschied: 'Ausgereifte lokale LLM-App für iOS, macOS',
          },
          {
            App: '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Freemium / Closed Source',
            Hauptunterschied: 'Offline-Assistent; Abo-Stufe',
          },
        ],
        note: 'Angaben zu Wettbewerbern stammen aus deren Verzeichniseinträgen und ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine App wurde gegen DontKeep getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wann löscht DontKeep einen Chat?',
            a: 'Laut Website verschwindet ein Chat beim Schließen der App; laut Datenschutzerklärung wird er spätestens nach einer in den Einstellungen gesetzten Frist gelöscht, standardmäßig nach einer Stunde. Ein behaltener Chat bleibt verschlüsselt gespeichert, bis Sie ihn löschen.',
          },
          {
            q: 'Funktioniert DontKeep offline?',
            a: 'Laut Hersteller ja, sobald ein Modell geladen ist; die Datenschutzerklärung nennt den Modell-Download als einzige Verbindung. PromptQuorum hat es nicht im Flugmodus getestet.',
          },
          {
            q: 'Auf welchen iPhones läuft DontKeep?',
            a: 'Laut Website auf iOS 17 oder neuer, mit besten Ergebnissen ab iPhone 15 Pro; Diktat und Meeting-Modus brauchen iOS 26.',
          },
          {
            q: 'Ist DontKeep kostenlos?',
            a: 'Der App Store führt die App als gratis mit einem In-App-Kauf, DontKeep Pro, einem Einmalkauf, der das 15-Minuten-Limit für Meetings aufhebt; laut Website steht der Preis in der App.',
          },
          {
            q: 'Gibt es die Website in weiteren Sprachen?',
            a: 'Die Website bietet Französisch, Englisch, Spanisch und Arabisch an; am 26. Dezember 2026 wurde keine deutsche, japanische oder koreanische Fassung gefunden.',
          },
          {
            q: 'Welche Version von DontKeep ist aktuell?',
            a: 'Der App Store nennt Version 1.3, aktualisiert am 9. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'DontKeep ist eine junge, kostenlose iPhone-Chat-App, die laut Hersteller Gemma-Modelle auf dem Telefon ausführt und nichts behält, solange Sie nicht danach fragen. Dagegen stehen eine Löschfrist, die die Website nicht erwähnt, Diktat und Meetings erst ab iOS 26, bis zu 12 GB Speicher für große Modelle, ein einzelner genannter Herausgeber ohne Quellcode-Repository und Aussagen zu Datenschutz und Tempo, die hier nicht getestet wurden. Lesen Sie zuerst die Datenschutzerklärung und probieren Sie dann ein kleines Modell mit unkritischem Text aus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[DontKeep-Website](https://dontkeep.dev/en) — Produktbeschreibung, FAQ und Modelltabelle, geprüft am 26. Dezember 2026.',
          '[DontKeep-Datenschutzerklärung](https://dontkeep.dev/en/privacy) — Datenfluss und Löschfrist, zuletzt am 17. Oktober 2026 aktualisiert.',
          '[DontKeep-Impressum](https://dontkeep.dev/en/legal-notice) — Herausgeber und Hosting.',
          '[DontKeep-Supportseite](https://dontkeep.dev/en/support) — Anforderungen und häufige Probleme.',
          '[DontKeep im App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — Preis, In-App-Kauf, Kompatibilität und Versionsverlauf.',
          '[App-Store-Abfrage zu DontKeep](https://itunes.apple.com/lookup?id=6823803935) — Version 1.3 und Veröffentlichungsdatum 9. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PocketPal AI Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser lokaler LLM-Client für iOS und Android.',
          '[Locally AI Rezension](/de/power-local-llm/locally-ai-review) — eine Chat-App auf dem Gerät für iPhone, iPad und Mac.',
          '[Private LLM Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige lokale LLM-App für iOS und macOS.',
          '[Enclave AI Rezension](/de/power-local-llm/enclave-ai-review) — ein Offline-Assistent für iPhone, iPad und Mac.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'Reseña de DontKeep: cuándo se borran los chats y qué exige iOS 26',
    seoTitle: 'Reseña de DontKeep: plazo de borrado y límites de iOS 26',
    intro: 'DontKeep es una app gratuita para iPhone que, según su desarrollador, ejecuta modelos de lenguaje Gemma en el teléfono y borra un chat al cerrar la app. Esta reseña se basa en su web, su política de privacidad, su aviso legal y su ficha de App Store, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Según su desarrollador, DontKeep ejecuta modelos Gemma en iPhone sin cuenta. La política añade un plazo de borrado; el dictado exige iOS 26.',
    twitterDescription: 'Según su desarrollador, DontKeep ejecuta modelos Gemma en iPhone sin cuenta. La política añade un plazo de borrado; el dictado exige iOS 26.',
    audience: 'Quienes tienen un iPhone y quieren saber cuándo DontKeep borra un chat, qué exige, qué sale del teléfono y qué afirmaciones siguen sin comprobarse.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de DontKeep',
    targetKeywords: [
      'reseña DontKeep',
      'DontKeep app',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      'chat con IA sin conexión iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep (versión 1.3, actualizada según App Store el 9 de diciembre de 2026) es una app gratuita para iPhone que, según su desarrollador, ejecuta modelos de lenguaje Gemma en el teléfono, sin cuenta.** La web dice que un chat desaparece al cerrar la app; la política de privacidad añade que se borra, como muy tarde, tras un plazo ajustable, una hora por defecto.',
    quickAnswerTop: {
      es: {
        question: '¿Cuándo borra DontKeep un chat?',
        answer: 'Según el desarrollador, un chat solo existe en memoria y desaparece al cerrar la app; la política de privacidad añade que se borra como muy tarde tras un plazo fijado en Ajustes: una hora por defecto, desde el borrado inmediato hasta 24 horas. Un chat que conservas con «Guardar» se almacena cifrado en el iPhone.',
        bullets: [
          'Los modelos se descargan una vez desde Hugging Face, de 290 MB a 4.6 GB según la web; según la política, es la única conexión de la app.',
          'La app exige iOS 17; el dictado y el modo reunión exigen iOS 26.',
          'App Store la lista como gratuita con una compra dentro de la app, DontKeep Pro, que según la web quita el límite de 15 minutos por reunión.',
          'PromptQuorum no la ha instalado ni ejecutado.',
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
        label: 'Antes de instalar DontKeep',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es DontKeep?',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeep es una app gratuita para iPhone que, según su desarrollador, ejecuta modelos Gemma en el dispositivo y mantiene un chat solo en memoria salvo que decidas guardarlo.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un modelo una vez, chateas con o sin conexión y la conversación se borra al cerrar la app o tras un plazo corto, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: App Store indica la versión 1.3 actualizada el 9 de diciembre de 2026, 17 días antes de esta comprobación, y la app listada desde el 3 de noviembre de 2026; no se aplica aviso de proyecto abandonado.',
          'Modelos: variantes de Gemma 3 y Gemma 4 funcionan con llama.cpp, según la web, que dice no estar afiliada a Google.',
          'Límites: iOS 17 para la app, iOS 26 para el dictado y el modo reunión, y de 3 a 12 GB de memoria según el modelo, según la web.',
          'Desarrollador: un único editor nombrado, cuyo aviso legal da una dirección en París; por eso el directorio muestra una bandera de Francia.',
          'Base: web, política de privacidad, aviso legal y ficha de App Store leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni cronometrado DontKeep. Las afirmaciones sobre velocidad, calidad y privacidad son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar DontKeep',
        content: '**La regla de borrado tiene dos versiones: la web dice «al cerrar», y la política de privacidad añade un plazo ajustable, una hora por defecto.**',
        items: [
          'Lo que la web no destaca: según la [política de privacidad](https://dontkeep.dev/es/privacidad), un chat desaparece al cerrar la app y, como muy tarde, tras un plazo fijado en Ajustes, una hora por defecto, desde el borrado inmediato hasta 24 horas; la [página de inicio](https://dontkeep.dev/es) solo menciona cerrar la app.',
          'Límites conocidos: el dictado y el modo reunión exigen iOS 26 y un iPhone donde el reconocimiento de voz de Apple se ejecute en el dispositivo; sin DontKeep Pro una reunión se detiene a los 15 minutos y se conserva la transcripción, según la web. La [ficha de App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) avisa de que las respuestas pueden ser erróneas.',
          'Cuidado: según la política, Hugging Face recibe la dirección IP del iPhone al descargar un modelo, y iOS sigue registrando que la app está instalada y abierta. Antes del modo reunión, la app recuerda pedir el consentimiento de los participantes, según la web.',
          'Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [Locally AI](/es/power-local-llm/locally-ai-review), [Private LLM](/es/power-local-llm/private-llm-review) o [Enclave AI](/es/power-local-llm/enclave-ai-review).',
          'Lo que añade esta página: las dos reglas de borrado, los límites del sistema y el flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado DontKeep.',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: '¿Qué es DontKeep?',
        content: [
          '**DontKeep es una app de chat para iPhone de un desarrollador individual que, según su web, ejecuta modelos Gemma en local y no escribe nada en el almacenamiento mientras no pulses «Guardar».** La web dice que los modelos son de la familia Gemma de Google y se ejecutan con llama.cpp, un motor de código abierto, y que DontKeep no está afiliada a Google.',
          'El texto de App Store cita respuestas en streaming con estadísticas de velocidad, un catálogo de modelos de 0.3 a 4.6 GB marcados como «recomendado» o «demasiado grande» para tu iPhone, ajustes de prompt del sistema, temperatura y otros parámetros de muestreo, dictado en el dispositivo y entrada de fotos desde la cámara. Los chats guardados van cifrados, fuera de las copias de seguridad y se pueden bloquear con Face ID, según la web. La web también dice que su autor crea apps locales a medida para empresas. La web no enlaza ningún repositorio de código fuente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**DontKeep se descarga de App Store; la web enlaza allí.**',
        ],
        columns: [
          'Opción',
          'Dónde conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone',
            'Dónde conseguirla': '[DontKeep en App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            'Opción': 'Sitio web',
            'Dónde conseguirla': '[dontkeep.dev/es](https://dontkeep.dev/es)',
          },
          {
            'Opción': 'Privacidad',
            'Dónde conseguirla': '[dontkeep.dev/es/privacidad](https://dontkeep.dev/es/privacidad)',
          },
          {
            'Opción': 'Aviso legal',
            'Dónde conseguirla': '[dontkeep.dev/es/aviso-legal](https://dontkeep.dev/es/aviso-legal)',
          },
          {
            'Opción': 'Asistencia',
            'Dónde conseguirla': '[dontkeep.dev/es/asistencia](https://dontkeep.dev/es/asistencia)',
          },
        ],
        note: 'Versión revisada: 1.3, actualizada el 9 de diciembre de 2026 según App Store (consulta iTunes), la última actualización en origen el 26 de diciembre de 2026. La app es gratuita; DontKeep Pro es una compra única dentro de la app cuyo precio, según la web, se muestra en la app. PromptQuorum no descargó ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La app exige iOS 17; el modelo que elijas decide cuánta memoria necesitas.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone',
            'Qué dicen las fuentes': 'iOS 17 o superior (web, tienda)',
          },
          {
            Elemento: 'Mejores resultados',
            'Qué dicen las fuentes': 'iPhone 15 Pro o posterior (web)',
          },
          {
            Elemento: 'Dictado, reuniones',
            'Qué dicen las fuentes': 'iOS 26 (web)',
          },
          {
            Elemento: 'Tamaño de modelos',
            'Qué dicen las fuentes': '290 MB a 4.6 GB (web)',
          },
          {
            Elemento: 'Memoria por modelo',
            'Qué dicen las fuentes': '3 GB (el menor) a 12 GB (el mayor) (web)',
          },
          {
            Elemento: 'Tamaño de la app',
            'Qué dicen las fuentes': 'Unos 17 MB, modelos aparte (tienda)',
          },
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'Listado; «no verificado para macOS» (tienda)',
          },
        ],
        note: 'Las cifras de memoria son las recomendaciones de la web por modelo; no se probó ninguna.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web o del texto de la tienda; nada se ha probado.**',
        ],
        items: [
          '**Chat sin conexión.** Los modelos Gemma se ejecutan en el iPhone; tras la descarga la app funciona en modo avión, según la web.',
          '**Borrar y guardar.** Un toque borra el chat y la memoria de trabajo del modelo; «Guardar» lo almacena cifrado, con Face ID opcional.',
          '**Ajustes.** Prompt del sistema, temperatura, top-k, top-p, min-p, penalización por repetición, máximo de tokens y tamaño de contexto, según el texto de la tienda.',
          '**Dictado y fotos.** La voz se transcribe en el dispositivo con el reconocimiento de Apple y se puede mostrar al modelo una foto de la cámara, según el texto de la tienda.',
          '**Modo reunión.** Transcripción en directo y resumen del modelo local; gratis hasta 15 minutos por reunión, según la web.',
          '**Versión 1.3.** Las notas citan inicio más rápido, resúmenes automáticos de chats largos, mejores actas de reunión y verificación de los modelos descargados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, las conversaciones se procesan en el iPhone y nunca se envían a un servidor; la única conexión de la app es la descarga de modelos desde Hugging Face, cuando lo pides.** La política no menciona cuenta, estadísticas de uso ni herramientas publicitarias, y dice que la compra Pro pasa por App Store, con informes de ventas de Apple que no te identifican.',
          'La política, actualizada el 17 de octubre de 2026, nombra al desarrollador como responsable del tratamiento. Dice que iOS registra por sí mismo que la app está instalada y abierta, y que Hugging Face recibe la dirección IP durante una descarga.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red ni el código de la app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes tienen un iPhone** y quieren una app de chat que no guarde nada por defecto y pueda funcionar sin conexión.',
          '**Usuarios de iPhone 15 Pro o posterior** que puedan alojar un modelo Gemma mayor.',
          '**Usuarios que aceptan un proyecto con un único editor nombrado**, sin empresa ni repositorio de código fuente.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de respuestas y velocidad.** La web puntúa los modelos con su propia escala; aquí no se generó ninguna respuesta.',
          '**Comportamiento de borrado.** No se probó ni la regla al cerrar ni el plazo.',
          '**Privacidad.** No se inspeccionó el tráfico de red.',
          '**Precio de Pro.** El precio solo se ve dentro de la app; no se leyó aquí.',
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
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente LLM local gratuito para iOS y Android',
          },
          {
            App: '[Locally AI](/es/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'Modelos abiertos en el dispositivo vía MLX',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            Plataformas: 'iOS, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia clave': 'App LLM local pulida para iOS y macOS',
          },
          {
            App: '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Asistente sin conexión; plan de suscripción',
          },
        ],
        note: 'Los datos de los competidores proceden de sus fichas del directorio y cambian a menudo; confirma precio, licencia y plataformas en cada ficha. Ninguno se probó frente a DontKeep.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuándo borra DontKeep un chat?',
            a: 'Según la web, un chat desaparece al cerrar la app; según la política de privacidad, se borra como muy tarde tras un plazo fijado en Ajustes, una hora por defecto. Un chat guardado permanece cifrado hasta que lo elimines.',
          },
          {
            q: '¿Funciona DontKeep sin conexión?',
            a: 'Según el desarrollador, sí, una vez descargado un modelo; la política de privacidad cita la descarga del modelo como única conexión. PromptQuorum no lo probó en modo avión.',
          },
          {
            q: '¿Qué iPhone ejecutan DontKeep?',
            a: 'Según la web, iOS 17 o superior, con mejores resultados desde el iPhone 15 Pro; el dictado y el modo reunión exigen iOS 26.',
          },
          {
            q: '¿Es gratis DontKeep?',
            a: 'App Store la lista como gratuita con una compra dentro de la app, DontKeep Pro, una compra única que quita el límite de 15 minutos por reunión; según la web, su precio se muestra en la app.',
          },
          {
            q: '¿Está la web en español?',
            a: 'Sí: la web ofrece español, francés, inglés y árabe; no se encontró versión en alemán, japonés ni coreano el 26 de diciembre de 2026.',
          },
          {
            q: '¿Cuál es la última versión de DontKeep?',
            a: 'App Store indica la versión 1.3, actualizada el 9 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'DontKeep es una app de chat joven y gratuita para iPhone que, según su desarrollador, ejecuta modelos Gemma en el teléfono y no guarda nada si no lo pides. En contra: un plazo de borrado que la web no menciona, dictado y reuniones que exigen iOS 26, hasta 12 GB de memoria para los modelos grandes, un único editor nombrado sin repositorio de código fuente y afirmaciones de privacidad y velocidad que aquí no se probaron. Lee primero la política de privacidad y luego prueba un modelo pequeño con texto sin importancia.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de DontKeep](https://dontkeep.dev/es) — resumen del producto, FAQ y tabla de modelos, consultados el 26 de diciembre de 2026.',
          '[Política de privacidad de DontKeep](https://dontkeep.dev/es/privacidad) — flujo de datos y plazo de borrado, actualizada el 17 de octubre de 2026.',
          '[Aviso legal de DontKeep](https://dontkeep.dev/es/aviso-legal) — editor y alojamiento.',
          '[Página de asistencia de DontKeep](https://dontkeep.dev/es/asistencia) — requisitos y problemas frecuentes.',
          '[DontKeep en App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — precio, compra integrada, compatibilidad e historial de versiones.',
          '[Consulta de App Store sobre DontKeep](https://itunes.apple.com/lookup?id=6823803935) — versión 1.3 y su fecha de publicación, 9 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente LLM local gratuito para iOS y Android.',
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app de chat en el dispositivo para iPhone, iPad y Mac.',
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app LLM local de pago para iOS y macOS.',
          '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — un asistente sin conexión para iPhone, iPad y Mac.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'Avis sur DontKeep : quand les chats sont effacés et ce qui exige iOS 26',
    seoTitle: 'Avis DontKeep : délai d’effacement et limites d’iOS 26',
    intro: 'DontKeep est une application gratuite pour iPhone qui, selon son éditeur, exécute des modèles de langage Gemma sur le téléphone et efface un chat à la fermeture de l’app. Cet avis s’appuie sur son site, sa politique de confidentialité, ses mentions légales et sa fiche App Store, consultés le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Selon son éditeur, DontKeep exécute des modèles Gemma sur iPhone sans compte. La politique ajoute un délai d’effacement ; la dictée exige iOS 26.',
    twitterDescription: 'Selon son éditeur, DontKeep exécute des modèles Gemma sur iPhone sans compte. La politique ajoute un délai d’effacement ; la dictée exige iOS 26.',
    audience: 'Les propriétaires d’iPhone qui veulent savoir quand DontKeep efface un chat, ce qu’il exige, ce qui quitte le téléphone et quelles affirmations restent non vérifiées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis DontKeep',
    targetKeywords: [
      'avis DontKeep',
      'DontKeep app',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      'chat IA hors ligne iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep (version 1.3, indiquée sur l’App Store comme mise à jour le 9 décembre 2026) est une application gratuite pour iPhone qui, selon son éditeur, exécute des modèles de langage Gemma sur le téléphone, sans compte.** Le site dit qu’un chat disparaît à la fermeture de l’app ; la politique de confidentialité ajoute qu’il est effacé au plus tard après un délai réglable, une heure par défaut.',
    quickAnswerTop: {
      fr: {
        question: 'Quand DontKeep efface-t-il un chat ?',
        answer: 'Selon l’éditeur, un chat n’existe qu’en mémoire et disparaît à la fermeture de l’app ; la politique de confidentialité ajoute qu’il est effacé au plus tard après un délai réglé dans les réglages : une heure par défaut, de l’effacement immédiat à 24 heures. Un chat conservé avec « Garder » est stocké chiffré sur l’iPhone.',
        bullets: [
          'Les modèles sont téléchargés une fois depuis Hugging Face, de 290 MB à 4.6 GB selon le site ; d’après la politique, c’est la seule connexion de l’app.',
          'L’app exige iOS 17 ; la dictée et le mode réunion exigent iOS 26.',
          'L’App Store la présente comme gratuite avec un achat intégré, DontKeep Pro, qui selon le site lève la limite de 15 minutes par réunion.',
          'PromptQuorum ne l’a ni installée ni exécutée.',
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
        label: 'Avant d’installer DontKeep',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que DontKeep ?',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeep est une application gratuite pour iPhone qui, selon son éditeur, exécute des modèles Gemma sur l’appareil et ne garde un chat qu’en mémoire, sauf si vous choisissez de le conserver.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un modèle une fois, vous discutez avec ou sans connexion, et la conversation est effacée à la fermeture de l’app ou après un court délai, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : l’App Store indique la version 1.3 mise à jour le 9 décembre 2026, 17 jours avant cette vérification, et l’app listée depuis le 3 novembre 2026 ; aucun avertissement de projet délaissé ne s’applique.',
          'Modèles : des variantes de Gemma 3 et Gemma 4 fonctionnent avec llama.cpp, selon le site, qui précise ne pas être affilié à Google.',
          'Limites : iOS 17 pour l’app, iOS 26 pour la dictée et le mode réunion, et de 3 à 12 GB de mémoire selon le modèle, d’après le site.',
          'Éditeur : un seul éditeur nommé, dont les mentions légales donnent une adresse à Paris ; l’annuaire affiche donc un drapeau de la France.',
          'Base : site, politique de confidentialité, mentions légales et fiche App Store consultés le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni chronométré DontKeep. Les déclarations sur la vitesse, la qualité et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer DontKeep',
        content: '**La règle d’effacement existe en deux versions : le site dit « à la fermeture », la politique de confidentialité ajoute un délai réglable, une heure par défaut.**',
        items: [
          'Ce que le site ne met pas en avant : selon la [politique de confidentialité](https://dontkeep.dev/fr/confidentialite), un chat disparaît à la fermeture de l’app et au plus tard après un délai réglé dans les réglages, une heure par défaut, de l’effacement immédiat à 24 heures ; la [page d’accueil](https://dontkeep.dev/fr) ne mentionne que la fermeture de l’app.',
          'Limites connues : la dictée et le mode réunion exigent iOS 26 et un iPhone où la reconnaissance vocale d’Apple s’exécute sur l’appareil ; sans DontKeep Pro, une réunion s’arrête après 15 minutes et la transcription est conservée, selon le site. La [fiche App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) précise que les réponses peuvent être fausses.',
          'Prudence : selon la politique, Hugging Face reçoit l’adresse IP de l’iPhone lors du téléchargement d’un modèle, et iOS enregistre toujours que l’app est installée et ouverte. Avant le mode réunion, l’app rappelle d’obtenir le consentement des participants, selon le site.',
          'Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [Locally AI](/fr/power-local-llm/locally-ai-review), [Private LLM](/fr/power-local-llm/private-llm-review) ou [Enclave AI](/fr/power-local-llm/enclave-ai-review).',
          'Ce que cette page apporte : les deux règles d’effacement, les limites du système et le flux de données au même endroit.',
        ],
        note: 'Consulté le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé DontKeep.',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'Qu’est-ce que DontKeep ?',
        content: [
          '**DontKeep est une application de chat pour iPhone d’un développeur indépendant qui, selon son site, exécute des modèles Gemma en local et n’écrit rien dans le stockage tant que vous ne touchez pas « Garder ».** Le site indique que les modèles viennent de la famille Gemma de Google et fonctionnent avec llama.cpp, un moteur open source, et que DontKeep n’est pas affilié à Google.',
          'Le texte de l’App Store cite des réponses en continu avec des statistiques de vitesse, un catalogue de modèles de 0.3 à 4.6 GB marqués « recommandé » ou « trop grand » pour votre iPhone, des réglages du prompt système, de la température et d’autres paramètres d’échantillonnage, la dictée sur l’appareil et la saisie d’une photo par l’appareil photo. Les chats conservés sont chiffrés, exclus des sauvegardes et verrouillables par Face ID, selon le site. Le site précise aussi que son auteur crée des apps locales sur mesure pour les entreprises. Aucun dépôt de code source n’est lié sur le site.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**DontKeep se télécharge sur l’App Store ; le site y renvoie.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone',
            'Où l’obtenir': '[DontKeep sur l’App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[dontkeep.dev/fr](https://dontkeep.dev/fr)',
          },
          {
            Option: 'Confidentialité',
            'Où l’obtenir': '[dontkeep.dev/fr/confidentialite](https://dontkeep.dev/fr/confidentialite)',
          },
          {
            Option: 'Mentions légales',
            'Où l’obtenir': '[dontkeep.dev/fr/mentions-legales](https://dontkeep.dev/fr/mentions-legales)',
          },
          {
            Option: 'Assistance',
            'Où l’obtenir': '[dontkeep.dev/fr/assistance](https://dontkeep.dev/fr/assistance)',
          },
        ],
        note: 'Version examinée : 1.3, mise à jour le 9 décembre 2026 selon l’App Store (requête iTunes), dernière mise à jour en amont à la date de vérification, le 26 décembre 2026. L’app est gratuite ; DontKeep Pro est un achat intégré unique dont le site dit que le prix s’affiche dans l’app. PromptQuorum n’a ni téléchargé ni exécuté l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**L’app exige iOS 17 ; le modèle choisi détermine la mémoire nécessaire.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone',
            'Ce que disent les sources': 'iOS 17 ou plus (site, store)',
          },
          {
            'Élément': 'Meilleurs résultats',
            'Ce que disent les sources': 'iPhone 15 Pro et plus récent (site)',
          },
          {
            'Élément': 'Dictée, réunions',
            'Ce que disent les sources': 'iOS 26 (site)',
          },
          {
            'Élément': 'Taille des modèles',
            'Ce que disent les sources': '290 MB à 4.6 GB (site)',
          },
          {
            'Élément': 'Mémoire / modèle',
            'Ce que disent les sources': '3 GB (le plus petit) à 12 GB (le plus grand)',
          },
          {
            'Élément': 'Taille de l’app',
            'Ce que disent les sources': 'Environ 17 MB, modèles en plus (store)',
          },
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'Listé ; « non vérifié pour macOS » (store)',
          },
        ],
        note: 'Les chiffres de mémoire sont les recommandations du site par modèle ; aucune n’a été testée.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou du texte du store ; aucun n’a été testé.**',
        ],
        items: [
          '**Chat hors ligne.** Les modèles Gemma tournent sur l’iPhone ; après le téléchargement, l’app fonctionne en mode avion, selon le site.',
          '**Effacer et garder.** Un toucher efface le chat et la mémoire de travail du modèle ; « Garder » le stocke chiffré, avec Face ID en option.',
          '**Réglages.** Prompt système, température, top-k, top-p, min-p, pénalité de répétition, nombre maximal de tokens et taille du contexte, selon le texte du store.',
          '**Dictée et photos.** La voix est transcrite sur l’appareil par la reconnaissance d’Apple, et une photo prise par l’appareil photo peut être montrée au modèle, selon le texte du store.',
          '**Mode réunion.** Transcription en direct et résumé par le modèle local ; gratuit jusqu’à 15 minutes par réunion, selon le site.',
          '**Version 1.3.** Les notes de version citent un lancement plus rapide, des résumés automatiques des longs chats, de meilleurs comptes rendus de réunion et la vérification des modèles téléchargés.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, les conversations sont traitées sur l’iPhone et jamais envoyées à un serveur ; la seule connexion de l’app est le téléchargement des modèles depuis Hugging Face, à votre demande.** La politique mentionne aucun compte, aucune statistique d’usage et aucun outil publicitaire, et indique que l’achat Pro passe par l’App Store, avec des rapports de ventes d’Apple qui ne vous identifient pas.',
          'La politique, mise à jour le 17 octobre 2026, désigne le développeur comme responsable du traitement. Elle indique qu’iOS enregistre de lui-même que l’app est installée et ouverte, et que Hugging Face reçoit l’adresse IP lors d’un téléchargement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code de l’application.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’iPhone** qui veulent une app de chat ne gardant rien par défaut et pouvant fonctionner hors ligne.',
          '**Les utilisateurs d’un iPhone 15 Pro ou plus récent** qui peuvent loger un modèle Gemma plus grand.',
          '**Les utilisateurs qui acceptent un projet à éditeur unique nommé**, sans société ni dépôt de code source.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des réponses et vitesse.** Le site note les modèles sur sa propre échelle ; aucune réponse n’a été générée ici.',
          '**Comportement d’effacement.** Ni la règle à la fermeture ni le délai n’ont été testés.',
          '**Déclarations de confidentialité.** Le trafic réseau n’a pas été inspecté.',
          '**Prix de Pro.** Le prix n’apparaît que dans l’app ; il n’a pas été lu ici.',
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
            App: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Client LLM local gratuit iOS et Android',
          },
          {
            App: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence clé': 'Modèles ouverts sur l’appareil via MLX',
          },
          {
            App: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            Plateformes: 'iOS, Mac',
            'Prix / licence': 'Payant / propriétaire',
            'Différence clé': 'App LLM locale soignée pour iOS et macOS',
          },
          {
            App: '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence clé': 'Assistant hors ligne ; offre par abonnement',
          },
        ],
        note: 'Les données des concurrents viennent de leurs fiches d’annuaire et changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune n’a été testée face à DontKeep.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quand DontKeep efface-t-il un chat ?',
            a: 'Selon le site, un chat disparaît à la fermeture de l’app ; selon la politique de confidentialité, il est effacé au plus tard après un délai réglé dans les réglages, une heure par défaut. Un chat conservé reste stocké chiffré jusqu’à sa suppression.',
          },
          {
            q: 'DontKeep fonctionne-t-il hors ligne ?',
            a: 'Selon l’éditeur, oui, une fois un modèle téléchargé ; la politique de confidentialité cite le téléchargement du modèle comme seule connexion. PromptQuorum ne l’a pas testé en mode avion.',
          },
          {
            q: 'Quels iPhone font fonctionner DontKeep ?',
            a: 'Selon le site, iOS 17 ou plus récent, avec de meilleurs résultats sur iPhone 15 Pro et plus récent ; la dictée et le mode réunion exigent iOS 26.',
          },
          {
            q: 'DontKeep est-il gratuit ?',
            a: 'L’App Store le présente comme gratuit avec un achat intégré, DontKeep Pro, un achat unique qui lève la limite de 15 minutes par réunion ; selon le site, son prix s’affiche dans l’app.',
          },
          {
            q: 'Le site existe-t-il en français ?',
            a: 'Oui : le site propose le français, l’anglais, l’espagnol et l’arabe ; aucune version allemande, japonaise ni coréenne n’a été trouvée le 26 décembre 2026.',
          },
          {
            q: 'Quelle est la dernière version de DontKeep ?',
            a: 'L’App Store indique la version 1.3, mise à jour le 9 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DontKeep est une application de chat gratuite et récente pour iPhone qui, selon son éditeur, exécute des modèles Gemma sur le téléphone et ne garde rien tant que vous ne le demandez pas. En face : un délai d’effacement que le site ne mentionne pas, une dictée et des réunions qui exigent iOS 26, jusqu’à 12 GB de mémoire pour les grands modèles, un seul éditeur nommé sans dépôt de code source, et des déclarations de confidentialité et de vitesse non testées ici. Lisez d’abord la politique de confidentialité, puis essayez un petit modèle avec un texte sans enjeu.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de DontKeep](https://dontkeep.dev/fr) — présentation, FAQ et tableau des modèles, consultés le 26 décembre 2026.',
          '[Politique de confidentialité de DontKeep](https://dontkeep.dev/fr/confidentialite) — flux de données et délai d’effacement, mise à jour le 17 octobre 2026.',
          '[Mentions légales de DontKeep](https://dontkeep.dev/fr/mentions-legales) — éditeur et hébergement.',
          '[Page d’assistance de DontKeep](https://dontkeep.dev/fr/assistance) — prérequis et problèmes courants.',
          '[DontKeep sur l’App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — prix, achat intégré, compatibilité et historique des versions.',
          '[Requête App Store pour DontKeep](https://itunes.apple.com/lookup?id=6823803935) — version 1.3 et sa date de sortie, le 9 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client LLM local gratuit pour iOS et Android.',
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une app de chat sur l’appareil pour iPhone, iPad et Mac.',
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une app LLM locale payante pour iOS et macOS.',
          '[Avis Enclave AI](/fr/power-local-llm/enclave-ai-review) — un assistant hors ligne pour iPhone, iPad et Mac.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'DontKeepレビュー：チャットが消えるタイミングとiOS 26の条件',
    seoTitle: 'DontKeepレビュー：消去のタイミングとiOS 26の条件',
    intro: 'DontKeepは、開発元によるとGemma言語モデルをiPhone上で動かし、アプリを閉じるとチャットを消去する無料のiPhoneアプリです。本記事は2026年12月26日に確認した公式サイト、プライバシーポリシー、法的表示、App Storeの掲載情報に基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'DontKeepは開発元によるとGemmaモデルをアカウントなしでiPhone上で実行します。ポリシーは消去までの猶予を補足し、音声入力はiOS 26が必要です。',
    twitterDescription: 'DontKeepは開発元によるとGemmaモデルをアカウントなしでiPhone上で実行します。ポリシーは消去までの猶予を補足し、音声入力はiOS 26が必要です。',
    audience: 'DontKeepがいつチャットを消去するのか、何が必要か、何が端末の外に出るのか、未確認の主張は何かを知りたいiPhoneユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DontKeep レビュー',
    targetKeywords: [
      'DontKeep レビュー',
      'DontKeep アプリ',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      'オフライン AI チャット iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep（バージョン1.3、App Storeでは2026年12月9日更新と表示）は、開発元によるとGemma言語モデルをアカウントなしでiPhone上で動かす無料のiPhoneアプリです。** 公式サイトはアプリを閉じるとチャットが消えるとしていますが、プライバシーポリシーは、設定できる猶予（初期値は1時間）が過ぎた時点までに消去されると補足しています。',
    quickAnswerTop: {
      ja: {
        question: 'DontKeepはいつチャットを消去しますか？',
        answer: '開発元によると、チャットはメモリ上にだけ存在しアプリを閉じると消えます。プライバシーポリシーは、設定で決める猶予（初期値は1時間、即時から24時間まで）が過ぎるまでには消去されると補足しています。「Keep」で残したチャットはiPhone上に暗号化して保存されます。',
        bullets: [
          'モデルはHugging Faceから1回ダウンロードします。公式サイトによると290MBから4.6GBで、ポリシーによればこれがアプリ唯一の通信です。',
          'アプリ自体はiOS 17が必要で、音声入力と会議モードはiOS 26が必要です。',
          'App Storeでは無料で、アプリ内課金はDontKeep Proの1件です。公式サイトによると会議1回15分の制限が外れます。',
          'PromptQuorumはインストールも実行もしていません。',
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
        label: 'DontKeepをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'DontKeepとは',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeepは、開発元によるとGemmaモデルを端末上で動かし、残す操作をしない限りチャットをメモリ上にだけ保持する無料のiPhoneアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルを1回ダウンロードすれば、通信の有無にかかわらずチャットでき、開発元によれば会話はアプリを閉じたとき、または短い猶予の後に消去されます。',
          },
        ],
        items: [
          '保守状況：App Storeはバージョン1.3を2026年12月9日更新と表示し、今回の確認の17日前です。掲載開始は2026年11月3日で、更新停止の警告は該当しません。',
          'モデル：公式サイトによると、Gemma 3とGemma 4の各種をllama.cppで動かします。公式サイトはGoogleとは無関係と明記しています。',
          '制約：アプリはiOS 17、音声入力と会議モードはiOS 26、モデルにより3GBから12GBのメモリが必要です（公式サイト）。',
          '運営者：法的表示にパリの住所を記す個人名の発行者1名で、ディレクトリにはフランスの国旗を表示します。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、法的表示、App Storeの掲載で、実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはDontKeepをインストール・実行・計測していません。速度、品質、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DontKeepをインストールする前に',
        content: '**消去のルールには2つの記述があります。公式サイトは「閉じたとき」、プライバシーポリシーは設定できる猶予（初期値1時間）を補足しています。**',
        items: [
          '公式サイトが前面に出していない点：[プライバシーポリシー](https://dontkeep.dev/en/privacy)によると、チャットはアプリを閉じると消え、遅くとも設定で決めた猶予（初期値1時間、即時から24時間）で消去されます。[ホームページ](https://dontkeep.dev/en)はアプリを閉じることにしか触れていません。',
          '既知の制約：音声入力と会議モードはiOS 26と、Appleの音声認識が端末上で動くiPhoneが必要です。DontKeep Proがないと、公式サイトによれば会議は15分で止まり、文字起こしは残ります。[App Storeの掲載](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)は回答が誤ることがあると注意しています。',
          '注意点：ポリシーによると、モデルのダウンロード時にHugging FaceがiPhoneのIPアドレスを受け取り、iOSはアプリがインストールされ開かれたことを記録し続けます。公式サイトによると、会議モードの前に参加者の同意を得るよう促す表示が出ます。',
          '代替：[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Locally AI](/ja/power-local-llm/locally-ai-review)、[Private LLM](/ja/power-local-llm/private-llm-review)、[Enclave AI](/ja/power-local-llm/enclave-ai-review)。',
          'このページが加えるもの：2つの消去ルール、OSの条件、データの流れを1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはDontKeepをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'DontKeepとは',
        content: [
          '**DontKeepは個人開発者によるiPhone向けチャットアプリで、公式サイトによるとGemmaモデルをローカルで動かし、「Keep」を押さない限りストレージに何も書き込みません。** 公式サイトによると、モデルはGoogleのGemmaファミリーで、オープンソースのエンジンllama.cppで動作し、DontKeepはGoogleと提携していません。',
          'App Storeの説明には、速度統計付きのストリーミング応答、0.3GBから4.6GBのモデル一覧（iPhoneに「推奨」か「大きすぎる」かの表示付き）、システムプロンプトや温度などのサンプリング設定、端末上の音声入力、カメラからの写真入力が挙げられています。残したチャットは暗号化され、バックアップから除外され、Face IDでロックできます（公式サイト）。公式サイトは、制作者が企業向けにローカルで動くカスタムアプリを作るとも述べています。公式サイトからソースコードのリポジトリへのリンクはありません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**DontKeepはApp Storeから入手し、公式サイトもそこへ案内しています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '入手方法': '[App StoreのDontKeep](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[dontkeep.dev](https://dontkeep.dev/en)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[dontkeep.dev/en/privacy](https://dontkeep.dev/en/privacy)',
          },
          {
            '項目': '法的表示',
            '入手方法': '[dontkeep.dev/en/legal-notice](https://dontkeep.dev/en/legal-notice)',
          },
          {
            '項目': 'サポート',
            '入手方法': '[dontkeep.dev/en/support](https://dontkeep.dev/en/support)',
          },
        ],
        note: '確認したバージョン：1.3。App Store（iTunes照会）では2026年12月9日更新で、2026年12月26日の確認時点で最新のアップストリーム更新です。アプリは無料で、DontKeep Proは買い切りのアプリ内課金、価格はアプリ内に表示されるとサイトは述べています。PromptQuorumはアプリをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**アプリはiOS 17が必要で、必要なメモリは選ぶモデルで決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '情報源の記載': 'iOS 17以降（公式サイト、ストア）',
          },
          {
            '項目': '最適な環境',
            '情報源の記載': 'iPhone 15 Pro以降（公式サイト）',
          },
          {
            '項目': '音声入力・会議',
            '情報源の記載': 'iOS 26（公式サイト）',
          },
          {
            '項目': 'モデルの容量',
            '情報源の記載': '290MBから4.6GB（公式サイト）',
          },
          {
            '項目': 'モデルのメモリ',
            '情報源の記載': '3GB（最小）から12GB（最大）',
          },
          {
            '項目': 'アプリの容量',
            '情報源の記載': '約17MB、モデルは別（ストア）',
          },
          {
            '項目': 'Mac',
            '情報源の記載': '記載あり。macOS未検証と表示（ストア）',
          },
        ],
        note: 'メモリの数値はモデルごとの公式サイトの推奨で、今回の検証はありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下は公式サイトまたはストアの説明文に基づくもので、いずれも検証していません。**',
        ],
        items: [
          '**オフラインチャット。** GemmaモデルがiPhone上で動き、ダウンロード後は機内モードでも動作します（公式サイト）。',
          '**消去と保存。** 1タップでチャットとモデルの作業メモリを消去し、「Keep」で暗号化して保存します。Face IDは任意です。',
          '**設定。** ストアの説明文によると、システムプロンプト、温度、top-k、top-p、min-p、繰り返しペナルティ、最大トークン数、コンテキスト長を調整できます。',
          '**音声入力と写真。** ストアの説明文によると、音声はAppleの認識で端末上で文字起こしされ、カメラの写真をモデルに見せられます。',
          '**会議モード。** ライブの文字起こしとローカルモデルによる要約。公式サイトによると1会議15分まで無料です。',
          '**バージョン1.3。** リリースノートには、起動の高速化、長いチャットの自動要約、会議議事録の改善、ダウンロードしたモデルの検証が挙げられています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、会話はiPhone上で処理されサーバーには送られず、アプリが行う唯一の通信は、要求したときのHugging Faceからのモデルのダウンロードです。** ポリシーはアカウント、利用統計、広告ツールがないとし、Proの購入はApp Store経由で、Appleから受け取る売上レポートでは個人は特定されないとしています。',
          '2026年10月17日に更新されたポリシーは、開発者をデータの管理者としています。iOS自体がアプリのインストールと起動を記録し、ダウンロード時にはHugging FaceがIPアドレスを受け取ると記しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは開発元の説明であり、監査の結果ではありません。PromptQuorumはネットワーク通信もアプリのコードも調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhoneユーザー**で、初期設定では何も残さず、オフラインでも動くチャットアプリが欲しい人。',
          '**iPhone 15 Pro以降の利用者**で、大きめのGemmaモデルを入れられる人。',
          '**発行者が1名の個人名で、会社もソースコードのリポジトリもない**プロジェクトを許容できる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**回答の質と速度。** 公式サイトは独自の尺度でモデルを評価しており、今回は回答を生成していません。',
          '**消去の動作。** 閉じたときのルールも猶予も検証していません。',
          '**プライバシーの主張。** ネットワーク通信は調べていません。',
          '**Proの価格。** 価格はアプリ内にのみ表示され、今回は確認していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格/ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応OS': 'iOS、Android',
            '価格/ライセンス': '無料/MIT',
            '主な違い': 'iOSとAndroidの無料ローカルLLMクライアント',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '価格/ライセンス': '無料/クローズド',
            '主な違い': 'MLXで端末上でオープンモデルを実行',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            '対応OS': 'iOS、Mac',
            '価格/ライセンス': '有料/クローズド',
            '主な違い': 'iOSとmacOS向けの洗練されたローカルLLMアプリ',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '価格/ライセンス': 'フリーミアム/クローズド',
            '主な違い': 'オフラインアシスタント、サブスクあり',
          },
        ],
        note: '競合の情報は各ディレクトリ掲載に基づき変わりやすいため、価格・ライセンス・対応OSは各アプリの掲載で確認してください。DontKeepとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'DontKeepはいつチャットを消去しますか？',
            a: '公式サイトによるとアプリを閉じるとチャットが消え、プライバシーポリシーによれば遅くとも設定で決めた猶予（初期値1時間）で消去されます。残したチャットは削除するまで暗号化されて保存されます。',
          },
          {
            q: 'DontKeepはオフラインで動きますか？',
            a: '開発元によると、モデルをダウンロードした後は動きます。プライバシーポリシーは唯一の通信としてモデルのダウンロードを挙げています。PromptQuorumは機内モードでは試していません。',
          },
          {
            q: 'どのiPhoneで動きますか？',
            a: '公式サイトによるとiOS 17以降で、iPhone 15 Pro以降が最適です。音声入力と会議モードはiOS 26が必要です。',
          },
          {
            q: 'DontKeepは無料ですか？',
            a: 'App Storeでは無料で、アプリ内課金はDontKeep Proの1件、買い切りで会議の15分制限が外れます。価格はアプリ内に表示されると公式サイトは述べています。',
          },
          {
            q: '公式サイトは日本語に対応していますか？',
            a: '公式サイトはフランス語、英語、スペイン語、アラビア語に対応しており、2026年12月26日時点で日本語版や韓国語版は見つかりませんでした。',
          },
          {
            q: 'DontKeepの最新バージョンは？',
            a: 'App Storeではバージョン1.3で、2026年12月9日の更新です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'DontKeepは、開発元によればGemmaモデルをiPhone上で動かし、頼まない限り何も残さない、新しい無料のチャットアプリです。一方で、公式サイトが触れない消去までの猶予があり、音声入力と会議はiOS 26が必要で、大きなモデルは最大12GBのメモリを要し、発行者は1名でソースコードのリポジトリはなく、プライバシーと速度の主張は今回検証していません。まずプライバシーポリシーを読み、小さなモデルで差し支えのない文章から試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[DontKeep公式サイト](https://dontkeep.dev/en) — 製品概要、FAQ、モデル一覧。2026年12月26日に確認。',
          '[DontKeepのプライバシーポリシー](https://dontkeep.dev/en/privacy) — データの流れと消去の猶予。2026年10月17日更新。',
          '[DontKeepの法的表示](https://dontkeep.dev/en/legal-notice) — 発行者とホスティング。',
          '[DontKeepのサポートページ](https://dontkeep.dev/en/support) — 要件とよくある問題。',
          '[App StoreのDontKeep](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — 価格、アプリ内課金、互換性、バージョン履歴。',
          '[DontKeepに対するApp Store照会](https://itunes.apple.com/lookup?id=6823803935) — バージョン1.3と2026年12月9日のリリース日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの無料ローカルLLMクライアント。',
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — iPhone、iPad、Mac向けのオンデバイスチャットアプリ。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — iOSとmacOS向けの有料ローカルLLMアプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — iPhone、iPad、Mac向けのオフラインアシスタント。',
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
    theme: 'Mobile & Edge LLMs',
    title: 'Análise do DontKeep: quando os chats somem e o que exige o iOS 26',
    seoTitle: 'Análise do DontKeep: prazo de exclusão e limites do iOS 26',
    intro: 'O DontKeep é um app gratuito para iPhone que, segundo o desenvolvedor, executa modelos de linguagem Gemma no celular e apaga um chat quando você fecha o app. Esta análise se baseia no site, na política de privacidade, no aviso legal e na página da App Store, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'Segundo o desenvolvedor, o DontKeep executa modelos Gemma no iPhone sem conta. A política acrescenta um prazo de exclusão; o ditado exige iOS 26.',
    twitterDescription: 'Segundo o desenvolvedor, o DontKeep executa modelos Gemma no iPhone sem conta. A política acrescenta um prazo de exclusão; o ditado exige iOS 26.',
    audience: 'Donos de iPhone que querem saber quando o DontKeep apaga um chat, o que ele exige, o que sai do celular e quais afirmações seguem sem verificação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do DontKeep',
    targetKeywords: [
      'análise DontKeep',
      'DontKeep app',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      'chat de IA offline iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**O DontKeep (versão 1.3, atualizada segundo a App Store em 9 de dezembro de 2026) é um app gratuito para iPhone que, segundo o desenvolvedor, executa modelos de linguagem Gemma no celular, sem conta.** O site diz que um chat some ao fechar o app; a política de privacidade acrescenta que ele é apagado, no máximo, após um prazo ajustável, uma hora por padrão.',
    quickAnswerTop: {
      pt: {
        question: 'Quando o DontKeep apaga um chat?',
        answer: 'Segundo o desenvolvedor, um chat existe só na memória e some ao fechar o app; a política de privacidade acrescenta que ele é apagado, no máximo, após um prazo definido nos Ajustes: uma hora por padrão, de imediato até 24 horas. Um chat mantido com “Guardar” fica armazenado criptografado no iPhone.',
        bullets: [
          'Os modelos são baixados uma vez do Hugging Face, de 290 MB a 4.6 GB segundo o site; segundo a política, é a única conexão do app.',
          'O app exige iOS 17; o ditado e o modo reunião exigem iOS 26.',
          'A App Store o lista como gratuito com uma compra dentro do app, o DontKeep Pro, que segundo o site remove o limite de 15 minutos por reunião.',
          'A PromptQuorum não o instalou nem o executou.',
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
        label: 'Antes de instalar o DontKeep',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o DontKeep?',
        anchor: 'what-is-dontkeep',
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
            text: 'O DontKeep é um app gratuito para iPhone que, segundo o desenvolvedor, executa modelos Gemma no aparelho e mantém um chat só na memória, a menos que você decida guardá-lo.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um modelo uma vez, conversa com ou sem conexão, e a conversa é apagada ao fechar o app ou após um prazo curto, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: a App Store indica a versão 1.3 atualizada em 9 de dezembro de 2026, 17 dias antes desta verificação, e o app listado desde 3 de novembro de 2026; não se aplica aviso de projeto abandonado.',
          'Modelos: variantes do Gemma 3 e do Gemma 4 rodam com llama.cpp, segundo o site, que diz não ter afiliação com o Google.',
          'Limites: iOS 17 para o app, iOS 26 para ditado e modo reunião, e de 3 a 12 GB de memória conforme o modelo, segundo o site.',
          'Desenvolvedor: um único responsável nomeado, cujo aviso legal traz um endereço em Paris; por isso o diretório mostra uma bandeira da França.',
          'Base: site, política de privacidade, aviso legal e página da App Store lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem cronometrou o DontKeep. As afirmações sobre velocidade, qualidade e privacidade são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o DontKeep',
        content: '**A regra de exclusão tem duas versões: o site diz “ao fechar”, e a política de privacidade acrescenta um prazo ajustável, uma hora por padrão.**',
        items: [
          'O que o site não destaca: segundo a [política de privacidade](https://dontkeep.dev/en/privacy), um chat some ao fechar o app e, no máximo, após um prazo definido nos Ajustes, uma hora por padrão, de imediato até 24 horas; a [página inicial](https://dontkeep.dev/en) menciona só o fechamento do app.',
          'Limites conhecidos: o ditado e o modo reunião exigem iOS 26 e um iPhone em que o reconhecimento de voz da Apple rode no aparelho; sem o DontKeep Pro uma reunião para após 15 minutos e a transcrição é mantida, segundo o site. A [página da App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) avisa que as respostas podem estar erradas.',
          'Cuidado: segundo a política, o Hugging Face recebe o endereço IP do iPhone ao baixar um modelo, e o iOS continua registrando que o app está instalado e aberto. Antes do modo reunião, o app lembra de obter o consentimento dos participantes, segundo o site.',
          'Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [Locally AI](/pt/power-local-llm/locally-ai-review), [Private LLM](/pt/power-local-llm/private-llm-review) ou [Enclave AI](/pt/power-local-llm/enclave-ai-review).',
          'O que esta página acrescenta: as duas regras de exclusão, os limites do sistema e o fluxo de dados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o DontKeep.',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'O que é o DontKeep?',
        content: [
          '**O DontKeep é um app de chat para iPhone de un desarrollador individual que, segundo o site, executa modelos Gemma localmente e não grava nada no armazenamento enquanto você não tocar em “Guardar”.** O site diz que os modelos são da família Gemma do Google e rodam com o llama.cpp, um motor de código aberto, e que o DontKeep não é afiliado ao Google.',
          'O texto da App Store cita respostas em streaming com estatísticas de velocidade, um catálogo de modelos de 0.3 a 4.6 GB marcados como “recomendado” ou “grande demais” para o seu iPhone, ajustes de prompt do sistema, temperatura e outros parâmetros de amostragem, ditado no aparelho e entrada de foto pela câmera. Os chats guardados ficam criptografados, fora dos backups e podem ser bloqueados com Face ID, segundo o site. O site diz também que o autor cria apps locais sob medida para empresas. O site não liga nenhum repositório de código-fonte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O DontKeep é baixado na App Store; o site aponta para lá.**',
        ],
        columns: [
          'Opção',
          'Onde obter',
        ],
        rows: [
          {
            'Opção': 'iPhone',
            'Onde obter': '[DontKeep na App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[dontkeep.dev](https://dontkeep.dev/en)',
          },
          {
            'Opção': 'Privacidade',
            'Onde obter': '[dontkeep.dev/en/privacy](https://dontkeep.dev/en/privacy)',
          },
          {
            'Opção': 'Aviso legal',
            'Onde obter': '[dontkeep.dev/en/legal-notice](https://dontkeep.dev/en/legal-notice)',
          },
          {
            'Opção': 'Suporte',
            'Onde obter': '[dontkeep.dev/en/support](https://dontkeep.dev/en/support)',
          },
        ],
        note: 'Versão analisada: 1.3, atualizada em 9 de dezembro de 2026 segundo a App Store (consulta iTunes), a última atualização na origem em 26 de dezembro de 2026. O app é gratuito; o DontKeep Pro é uma compra única dentro do app cujo preço, segundo o site, aparece no app. A PromptQuorum não baixou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O app exige iOS 17; o modelo escolhido define quanta memória é necessária.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'iPhone',
            'O que dizem as fontes': 'iOS 17 ou superior (site, loja)',
          },
          {
            Item: 'Melhores resultados',
            'O que dizem as fontes': 'iPhone 15 Pro ou mais novo (site)',
          },
          {
            Item: 'Ditado, reuniões',
            'O que dizem as fontes': 'iOS 26 (site)',
          },
          {
            Item: 'Tamanho dos modelos',
            'O que dizem as fontes': '290 MB a 4.6 GB (site)',
          },
          {
            Item: 'Memória por modelo',
            'O que dizem as fontes': '3 GB (o menor) a 12 GB (o maior) (site)',
          },
          {
            Item: 'Tamanho do app',
            'O que dizem as fontes': 'Cerca de 17 MB, modelos à parte (loja)',
          },
          {
            Item: 'Mac',
            'O que dizem as fontes': 'Listado; “não verificado para macOS” (loja)',
          },
        ],
        note: 'Os números de memória são as recomendações do site por modelo; nenhuma foi testada.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site ou do texto da loja; nada foi testado.**',
        ],
        items: [
          '**Chat offline.** Os modelos Gemma rodam no iPhone; depois do download o app funciona em modo avião, segundo o site.',
          '**Apagar e guardar.** Um toque apaga o chat e a memória de trabalho do modelo; “Guardar” o armazena criptografado, com Face ID opcional.',
          '**Ajustes.** Prompt do sistema, temperatura, top-k, top-p, min-p, penalidade de repetição, máximo de tokens e tamanho de contexto, segundo o texto da loja.',
          '**Ditado e fotos.** A voz é transcrita no aparelho pelo reconhecimento da Apple e uma foto da câmera pode ser mostrada ao modelo, segundo o texto da loja.',
          '**Modo reunião.** Transcrição ao vivo e resumo pelo modelo local; grátis até 15 minutos por reunião, segundo o site.',
          '**Versão 1.3.** As notas citam abertura mais rápida, resumos automáticos de chats longos, atas de reunião melhores e verificação dos modelos baixados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, as conversas são processadas no iPhone e nunca enviadas a um servidor; a única conexão do app é o download de modelos do Hugging Face, quando você pede.** A política não cita conta, estatísticas de uso nem ferramentas de publicidade, e diz que a compra Pro passa pela App Store, com relatórios de vendas da Apple que não identificam você.',
          'A política, atualizada em 17 de outubro de 2026, nomeia o desenvolvedor como controlador. Diz que o iOS registra por conta própria que o app está instalado e aberto, e que o Hugging Face recebe o endereço IP durante um download.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código do app.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone** que querem um app de chat que não guarda nada por padrão e pode funcionar offline.',
          '**Usuários de iPhone 15 Pro ou mais novo** que conseguem acomodar um modelo Gemma maior.',
          '**Usuários que aceitam um projeto com um único responsável nomeado**, sem empresa e sem repositório de código-fonte.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade das respostas e velocidade.** O site avalia os modelos em escala própria; aqui nenhuma resposta foi gerada.',
          '**Comportamento de exclusão.** Nem a regra ao fechar nem o prazo foram testados.',
          '**Privacidade.** O tráfego de rede não foi inspecionado.',
          '**Preço do Pro.** O preço só aparece dentro do app; não foi lido aqui.',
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
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Cliente LLM local gratuito para iOS e Android',
          },
          {
            App: '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'Modelos abertos no aparelho via MLX',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            Plataformas: 'iOS, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Diferença principal': 'App LLM local refinado para iOS e macOS',
          },
          {
            App: '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Assistente offline; plano por assinatura',
          },
        ],
        note: 'Os dados dos concorrentes vêm das fichas do diretório e mudam com frequência; confirme preço, licença e plataformas em cada ficha. Nenhum foi testado contra o DontKeep.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quando o DontKeep apaga um chat?',
            a: 'Segundo o site, um chat some ao fechar o app; segundo a política de privacidade, ele é apagado, no máximo, após um prazo definido nos Ajustes, uma hora por padrão. Um chat guardado permanece criptografado até você excluí-lo.',
          },
          {
            q: 'O DontKeep funciona offline?',
            a: 'Segundo o desenvolvedor, sim, depois de baixar um modelo; a política de privacidade cita o download do modelo como única conexão. A PromptQuorum não o testou em modo avião.',
          },
          {
            q: 'Quais iPhones executam o DontKeep?',
            a: 'Segundo o site, iOS 17 ou superior, com melhores resultados a partir do iPhone 15 Pro; o ditado e o modo reunião exigem iOS 26.',
          },
          {
            q: 'O DontKeep é gratuito?',
            a: 'A App Store o lista como gratuito com uma compra dentro do app, o DontKeep Pro, uma compra única que remove o limite de 15 minutos por reunião; segundo o site, o preço aparece no app.',
          },
          {
            q: 'O site está disponível em português?',
            a: 'Não: o site oferece francês, inglês, espanhol e árabe; não foi encontrada versão em português, alemão, japonês ou coreano em 26 de dezembro de 2026.',
          },
          {
            q: 'Qual é a versão mais recente do DontKeep?',
            a: 'A App Store indica a versão 1.3, atualizada em 9 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O DontKeep é um app de chat novo e gratuito para iPhone que, segundo o desenvolvedor, executa modelos Gemma no celular e não guarda nada se você não pedir. Em contrapartida: um prazo de exclusão que o site não menciona, ditado e reuniões que exigem iOS 26, até 12 GB de memória para os modelos grandes, um único responsável nomeado sem repositório de código-fonte e afirmações de privacidade e velocidade que não foram testadas aqui. Leia primeiro a política de privacidade e depois teste um modelo pequeno com texto sem importância.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do DontKeep](https://dontkeep.dev/en) — resumo do produto, FAQ e tabela de modelos, consultados em 26 de dezembro de 2026.',
          '[Política de privacidade do DontKeep](https://dontkeep.dev/en/privacy) — fluxo de dados e prazo de exclusão, atualizada em 17 de outubro de 2026.',
          '[Aviso legal do DontKeep](https://dontkeep.dev/en/legal-notice) — responsável e hospedagem.',
          '[Página de suporte do DontKeep](https://dontkeep.dev/en/support) — requisitos e problemas comuns.',
          '[DontKeep na App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — preço, compra no app, compatibilidade e histórico de versões.',
          '[Consulta da App Store sobre o DontKeep](https://itunes.apple.com/lookup?id=6823803935) — versão 1.3 e sua data de lançamento, 9 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente LLM local gratuito para iOS e Android.',
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app de chat no aparelho para iPhone, iPad e Mac.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app LLM local pago para iOS e macOS.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — um assistente offline para iPhone, iPad e Mac.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'مراجعة DontKeep: متى تُمحى المحادثات وما الذي يتطلب iOS 26',
    seoTitle: 'مراجعة DontKeep: موعد المحو وقيود iOS 26 على iPhone',
    intro: 'DontKeep تطبيق مجاني لـ iPhone يشغّل، بحسب الشركة المطوّرة، نماذج Gemma اللغوية على الهاتف ويمحو المحادثة عند إغلاق التطبيق. تستند هذه المراجعة إلى موقعه وسياسة الخصوصية والإشعار القانوني وصفحة App Store كما قُرئت في 26 ديسمبر 2026، ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'بحسب الشركة المطوّرة يشغّل DontKeep نماذج Gemma على iPhone دون حساب. تضيف سياسة الخصوصية مهلة للمحو، ويتطلب الإملاء iOS 26.',
    twitterDescription: 'بحسب الشركة المطوّرة يشغّل DontKeep نماذج Gemma على iPhone دون حساب. تضيف سياسة الخصوصية مهلة للمحو، ويتطلب الإملاء iOS 26.',
    audience: 'أصحاب iPhone الراغبون في معرفة متى يمحو DontKeep المحادثة، وما الذي يتطلبه، وما الذي يغادر الهاتف، وأي الادعاءات لم يُتحقق منها.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة DontKeep',
    targetKeywords: [
      'مراجعة DontKeep',
      'تطبيق DontKeep',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      'محادثة ذكاء اصطناعي دون إنترنت iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep (الإصدار 1.3، المدرج في App Store كمحدَّث في 9 ديسمبر 2026) تطبيق مجاني لـ iPhone يشغّل نماذج Gemma اللغوية على الهاتف بحسب الشركة المطوّرة، دون حساب.** يقول الموقع إن المحادثة تختفي عند إغلاق التطبيق، وتضيف سياسة الخصوصية أنها تُمحى في أبعد حد بعد مهلة قابلة للضبط، ساعة واحدة افتراضيًا.',
    quickAnswerTop: {
      ar: {
        question: 'متى يمحو DontKeep المحادثة؟',
        answer: 'بحسب الشركة المطوّرة توجد المحادثة في الذاكرة فقط وتختفي عند إغلاق التطبيق، وتضيف سياسة الخصوصية أنها تُمحى في أبعد حد بعد مهلة تُضبط في الإعدادات: ساعة واحدة افتراضيًا، ومن المحو الفوري إلى 24 ساعة. أما المحادثة التي تحتفظ بها بزر «Keep» فتُخزَّن مشفّرة على iPhone.',
        bullets: [
          'تُنزَّل النماذج مرة واحدة من Hugging Face، بين 290 MB و4.6 GB بحسب الموقع؛ وبحسب السياسة هذا هو الاتصال الوحيد للتطبيق.',
          'يتطلب التطبيق iOS 17؛ ويتطلب الإملاء ووضع الاجتماعات iOS 26.',
          'يدرج App Store التطبيق مجانيًا مع عملية شراء داخلية واحدة هي DontKeep Pro، التي تزيل بحسب الموقع حد 15 دقيقة لكل اجتماع.',
          'لم تثبّت PromptQuorum التطبيق ولم تشغّله.',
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
        label: 'قبل تثبيت DontKeep',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو DontKeep؟',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeep تطبيق مجاني لـ iPhone يشغّل نماذج Gemma على الجهاز بحسب الشركة المطوّرة، ويُبقي المحادثة في الذاكرة فقط ما لم تقرر الاحتفاظ بها.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل نموذجًا مرة واحدة وتتحدث مع اتصال أو دونه، وتُمحى المحادثة عند إغلاق التطبيق أو بعد مهلة قصيرة بحسب الشركة.',
          },
        ],
        items: [
          'الصيانة: يذكر App Store الإصدار 1.3 المحدَّث في 9 ديسمبر 2026، قبل 17 يومًا من هذا الفحص، والتطبيق مدرجًا منذ 3 نوفمبر 2026؛ فلا ينطبق تحذير المشروع المتوقف.',
          'النماذج: تعمل نسخ من Gemma 3 وGemma 4 عبر llama.cpp بحسب الموقع، الذي يقول إنه غير تابع لـ Google.',
          'القيود: iOS 17 للتطبيق وiOS 26 للإملاء ووضع الاجتماعات، ومن 3 إلى 12 GB من الذاكرة بحسب النموذج، بحسب الموقع.',
          'المطوّر: ناشر واحد مسمّى يذكر إشعاره القانوني عنوانًا في باريس، فيعرض الدليل علم فرنسا.',
          'الأساس: الموقع وسياسة الخصوصية والإشعار القانوني وصفحة App Store كما قُرئت في 26 ديسمبر 2026 دون تجربة عملية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق DontKeep ولم تشغّله ولم تقِس سرعته. ما يخص السرعة والجودة والخصوصية هو كلام الشركة المطوّرة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت DontKeep',
        content: '**لقاعدة المحو صيغتان: الموقع يقول «عند الإغلاق»، وسياسة الخصوصية تضيف مهلة قابلة للضبط، ساعة واحدة افتراضيًا.**',
        items: [
          'ما لا يبرزه الموقع: بحسب [سياسة الخصوصية](https://dontkeep.dev/ar/privacy) تختفي المحادثة عند إغلاق التطبيق وفي أبعد حد بعد مهلة تُضبط في الإعدادات، ساعة واحدة افتراضيًا ومن المحو الفوري إلى 24 ساعة؛ أما [الصفحة الرئيسية](https://dontkeep.dev/ar) فتذكر إغلاق التطبيق فقط.',
          'قيود معروفة: يتطلب الإملاء ووضع الاجتماعات iOS 26 وiPhone يعمل عليه التعرف على الكلام من Apple على الجهاز؛ وبدون DontKeep Pro يتوقف الاجتماع بعد 15 دقيقة ويُحفظ النص المفرّغ، بحسب الموقع. وتنبّه [صفحة App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) إلى أن الردود قد تكون خاطئة.',
          'تنبيه: بحسب السياسة تستلم Hugging Face عنوان IP الخاص بالـ iPhone عند تنزيل نموذج، ولا يزال iOS يسجّل أن التطبيق مثبّت ومفتوح. ويذكّر التطبيق قبل وضع الاجتماعات بالحصول على موافقة المشاركين، بحسب الموقع.',
          'البدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Private LLM](/ar/power-local-llm/private-llm-review) أو [Enclave AI](/ar/power-local-llm/enclave-ai-review).',
          'ما تضيفه هذه الصفحة: قاعدتا المحو وقيود النظام وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق DontKeep ولم تختبره.',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'ما هو DontKeep؟',
        content: [
          '**DontKeep تطبيق محادثة لـ iPhone من مطوّر مستقل يشغّل، بحسب موقعه، نماذج Gemma محليًا ولا يكتب شيئًا في التخزين ما لم تضغط «Keep».** يقول الموقع إن النماذج من عائلة Gemma من Google وتعمل عبر llama.cpp، وهو محرك مفتوح المصدر، وإن DontKeep غير تابع لـ Google.',
          'يذكر نص App Store ردودًا متدفقة مع إحصاءات السرعة، وفهرس نماذج من 0.3 إلى 4.6 GB موسومة «موصى به» أو «كبير جدًا» لجهازك، وإعدادات لموجّه النظام ودرجة الحرارة ومعلمات أخذ العينات الأخرى، وإملاءً على الجهاز وإدخال صورة من الكاميرا. وتكون المحادثات المحفوظة مشفّرة ومستثناة من النسخ الاحتياطية ويمكن قفلها بـ Face ID، بحسب الموقع. ويقول الموقع أيضًا إن صاحبه يبني تطبيقات محلية مخصصة للشركات. ولا يرتبط الموقع بمستودع شيفرة مصدرية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل DontKeep من App Store، ويوجّه الموقع إليه.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone',
            'كيف تحصل عليه': '[DontKeep في App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[dontkeep.dev/ar](https://dontkeep.dev/ar)',
          },
          {
            'الخيار': 'الخصوصية',
            'كيف تحصل عليه': '[dontkeep.dev/ar/privacy](https://dontkeep.dev/ar/privacy)',
          },
          {
            'الخيار': 'الإشعار القانوني',
            'كيف تحصل عليه': '[dontkeep.dev/ar/legal-notice](https://dontkeep.dev/ar/legal-notice)',
          },
          {
            'الخيار': 'الدعم',
            'كيف تحصل عليه': '[dontkeep.dev/ar/support](https://dontkeep.dev/ar/support)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 1.3، المحدَّث في 9 ديسمبر 2026 بحسب App Store (استعلام iTunes)، وهو آخر تحديث من المصدر عند الفحص في 26 ديسمبر 2026. التطبيق مجاني؛ وDontKeep Pro عملية شراء داخلية لمرة واحدة يقول الموقع إن سعرها يظهر في التطبيق. لم تنزّل PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يتطلب التطبيق iOS 17، ويحدد النموذج الذي تختاره حجم الذاكرة اللازمة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone',
            'ما تقوله المصادر': 'iOS 17 أو أحدث (الموقع، المتجر)',
          },
          {
            'البند': 'أفضل النتائج',
            'ما تقوله المصادر': 'iPhone 15 Pro وما بعده (الموقع)',
          },
          {
            'البند': 'الإملاء، الاجتماعات',
            'ما تقوله المصادر': 'iOS 26 (الموقع)',
          },
          {
            'البند': 'حجم النماذج',
            'ما تقوله المصادر': 'من 290 MB إلى 4.6 GB (الموقع)',
          },
          {
            'البند': 'ذاكرة النموذج',
            'ما تقوله المصادر': 'من 3 GB (الأصغر) إلى 12 GB (الأكبر)',
          },
          {
            'البند': 'حجم التطبيق',
            'ما تقوله المصادر': 'نحو 17 MB والنماذج منفصلة (المتجر)',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'مدرج؛ «غير مُتحقَّق لـ macOS» (المتجر)',
          },
        ],
        note: 'أرقام الذاكرة هي توصيات الموقع لكل نموذج؛ ولم يُختبر أي منها.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره الموقع أو نص المتجر، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**محادثة دون إنترنت.** تعمل نماذج Gemma على iPhone؛ وبعد التنزيل يعمل التطبيق في وضع الطيران بحسب الموقع.',
          '**المحو والاحتفاظ.** لمسة واحدة تمحو المحادثة وذاكرة النموذج العاملة؛ و«Keep» يخزّنها مشفّرة مع Face ID اختياريًا.',
          '**الإعدادات.** موجّه النظام ودرجة الحرارة وtop-k وtop-p وmin-p وعقوبة التكرار والحد الأقصى للرموز وحجم السياق، بحسب نص المتجر.',
          '**الإملاء والصور.** يُفرَّغ الكلام على الجهاز بتعرّف Apple ويمكن عرض صورة من الكاميرا على النموذج، بحسب نص المتجر.',
          '**وضع الاجتماعات.** نص مفرّغ مباشر وملخص من النموذج المحلي؛ مجاني حتى 15 دقيقة لكل اجتماع بحسب الموقع.',
          '**الإصدار 1.3.** تذكر ملاحظات الإصدار إقلاعًا أسرع وملخصات تلقائية للمحادثات الطويلة ومحاضر اجتماعات أفضل والتحقق من النماذج المنزّلة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، تُعالَج المحادثات على iPhone ولا تُرسل إلى أي خادم، والاتصال الوحيد للتطبيق هو تنزيل النماذج من Hugging Face عند طلبك.** لا تذكر السياسة حسابًا ولا إحصاءات استخدام ولا أدوات إعلانية، وتقول إن شراء Pro يمر عبر App Store مع تقارير مبيعات من Apple لا تحدد هويتك.',
          'تسمّي السياسة، المحدَّثة في 17 أكتوبر 2026، المطوّر مسؤولًا عن المعالجة. وتقول إن iOS يسجّل من تلقاء نفسه أن التطبيق مثبّت ومفتوح، وإن Hugging Face تستلم عنوان IP أثناء التنزيل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الشركة المطوّرة لا نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا شيفرة التطبيق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone** الراغبون في تطبيق محادثة لا يحتفظ بشيء افتراضيًا ويمكن أن يعمل دون إنترنت.',
          '**مستخدمو iPhone 15 Pro وما بعده** القادرون على استيعاب نموذج Gemma أكبر.',
          '**المستخدمون الذين يقبلون مشروعًا بناشر واحد مسمّى** دون شركة ودون مستودع شيفرة مصدرية.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الردود والسرعة.** يقيّم الموقع النماذج بمقياسه الخاص؛ ولم تُولَّد ردود هنا.',
          '**سلوك المحو.** لم تُختبر قاعدة الإغلاق ولا المهلة.',
          '**ادعاءات الخصوصية.** لم تُفحص حركة الشبكة.',
          '**سعر Pro.** يظهر السعر داخل التطبيق فقط؛ ولم يُقرأ هنا.',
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
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS، Android',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل LLM محلي مجاني لـ iOS وAndroid',
          },
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'iPhone، iPad، Mac',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'نماذج مفتوحة على الجهاز عبر MLX',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iOS، Mac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق LLM محلي مصقول لـ iOS وmacOS',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iPhone، iPad، Mac',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر',
            'الفرق الرئيسي': 'مساعد دون إنترنت؛ مستوى باشتراك',
          },
        ],
        note: 'بيانات المنافسين مأخوذة من صفحاتهم في الدليل وتتغير كثيرًا؛ تحقق من السعر والترخيص والمنصات في كل صفحة. لم يُختبر أي منها مقابل DontKeep.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'متى يمحو DontKeep المحادثة؟',
            a: 'بحسب الموقع تختفي المحادثة عند إغلاق التطبيق؛ وبحسب سياسة الخصوصية تُمحى في أبعد حد بعد مهلة تُضبط في الإعدادات، ساعة واحدة افتراضيًا. وتبقى المحادثة المحفوظة مشفّرة حتى تحذفها.',
          },
          {
            q: 'هل يعمل DontKeep دون إنترنت؟',
            a: 'بحسب الشركة المطوّرة نعم، بعد تنزيل نموذج؛ وتذكر سياسة الخصوصية تنزيل النموذج كاتصال وحيد. لم تجرّبه PromptQuorum في وضع الطيران.',
          },
          {
            q: 'أي أجهزة iPhone تشغّل DontKeep؟',
            a: 'بحسب الموقع iOS 17 أو أحدث، مع أفضل النتائج من iPhone 15 Pro؛ ويتطلب الإملاء ووضع الاجتماعات iOS 26.',
          },
          {
            q: 'هل DontKeep مجاني؟',
            a: 'يدرجه App Store مجانيًا مع عملية شراء داخلية واحدة هي DontKeep Pro، وهي شراء لمرة واحدة يزيل حد 15 دقيقة للاجتماعات؛ وبحسب الموقع يظهر سعرها في التطبيق.',
          },
          {
            q: 'هل الموقع متاح بالعربية؟',
            a: 'نعم: يقدّم الموقع العربية والفرنسية والإنجليزية والإسبانية؛ ولم تُوجد نسخة ألمانية أو يابانية أو كورية في 26 ديسمبر 2026.',
          },
          {
            q: 'ما أحدث إصدار من DontKeep؟',
            a: 'يذكر App Store الإصدار 1.3 المحدَّث في 9 ديسمبر 2026. تم التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'DontKeep تطبيق محادثة مجاني وحديث لـ iPhone يشغّل نماذج Gemma على الهاتف بحسب الشركة المطوّرة ولا يحتفظ بشيء ما لم تطلب. في المقابل: مهلة محو لا يذكرها الموقع، وإملاء واجتماعات تتطلب iOS 26، وذاكرة تصل إلى 12 GB للنماذج الكبيرة، وناشر واحد مسمّى بلا مستودع شيفرة مصدرية، وادعاءات الخصوصية والسرعة لم تُختبر هنا. اقرأ سياسة الخصوصية أولًا ثم جرّب نموذجًا صغيرًا بنص غير حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع DontKeep](https://dontkeep.dev/ar) — ملخص المنتج والأسئلة الشائعة وجدول النماذج، قُرئ في 26 ديسمبر 2026.',
          '[سياسة خصوصية DontKeep](https://dontkeep.dev/ar/privacy) — تدفق البيانات ومهلة المحو، محدَّثة في 17 أكتوبر 2026.',
          '[الإشعار القانوني لـ DontKeep](https://dontkeep.dev/ar/legal-notice) — الناشر والاستضافة.',
          '[صفحة دعم DontKeep](https://dontkeep.dev/ar/support) — المتطلبات والمشكلات الشائعة.',
          '[DontKeep في App Store](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — السعر والشراء الداخلي والتوافق وسجل الإصدارات.',
          '[استعلام App Store عن DontKeep](https://itunes.apple.com/lookup?id=6823803935) — الإصدار 1.3 وتاريخ إصداره 9 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل LLM محلي مجاني لـ iOS وAndroid.',
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق محادثة على الجهاز لـ iPhone وiPad وMac.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق LLM محلي مدفوع لـ iOS وmacOS.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — مساعد دون إنترنت لـ iPhone وiPad وMac.',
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
    theme: 'Mobile & Edge LLMs',
    title: 'DontKeep 点评：聊天何时清除，哪些功能要 iOS 26',
    seoTitle: 'DontKeep 点评：清除时机与 iOS 26 的限制',
    intro: 'DontKeep 是一款免费的 iPhone 应用，据开发者称，它在手机上运行 Gemma 语言模型，并在你关闭应用时清除聊天。本文依据 2026 年 12 月 26 日阅读的官网、隐私政策、法律声明和 App Store 页面撰写；PromptQuorum 没有安装或运行过它。',
    metaDescription: '据开发者称，DontKeep 无需账号即可在 iPhone 上运行 Gemma 模型。隐私政策补充了清除延迟，语音听写和会议需要 iOS 26。',
    twitterDescription: '据开发者称，DontKeep 无需账号即可在 iPhone 上运行 Gemma 模型。隐私政策补充了清除延迟，语音听写和会议需要 iOS 26。',
    audience: '想了解 DontKeep 何时清除聊天、需要什么、哪些数据会离开手机，以及哪些说法尚未核实的 iPhone 用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DontKeep 点评',
    targetKeywords: [
      'DontKeep 点评',
      'DontKeep 应用',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      '离线 AI 聊天 iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep（版本 1.3，App Store 显示更新于 2026 年 12 月 9 日）是一款免费的 iPhone 应用，据开发者称，它无需账号即可在手机上运行 Gemma 语言模型。** 官网说关闭应用后聊天就会消失；隐私政策补充说，最迟在可设置的延迟之后清除，默认一小时。',
    quickAnswerTop: {
      zh: {
        question: 'DontKeep 何时清除聊天？',
        answer: '据开发者称，聊天只存在于内存中，关闭应用后消失；隐私政策补充说，最迟在设置中设定的延迟之后清除：默认一小时，可从立即清除到 24 小时。用“Keep”保留的聊天会加密存储在 iPhone 上。',
        bullets: [
          '模型只需从 Hugging Face 下载一次，据官网为 290MB 到 4.6GB；据政策，这是应用唯一的联网行为。',
          '应用本身需要 iOS 17；语音听写和会议模式需要 iOS 26。',
          'App Store 显示应用免费，含一项应用内购买 DontKeep Pro，据官网可取消每场会议 15 分钟的限制。',
          'PromptQuorum 没有安装或运行过它。',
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
        label: '安装 DontKeep 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'DontKeep 是什么？',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeep 是一款免费的 iPhone 应用，据开发者称，它在设备上运行 Gemma 模型，聊天仅保存在内存中，除非你选择保留。',
          },
          {
            type: 'plain-terms',
            text: '你下载一次模型，有无网络都可聊天，据开发者称，对话会在关闭应用时或短暂延迟后清除。',
          },
        ],
        items: [
          '维护情况：App Store 显示版本 1.3 更新于 2026 年 12 月 9 日，距本次核查 17 天，应用上架于 2026 年 11 月 3 日；不适用停更警告。',
          '模型：据官网，Gemma 3 和 Gemma 4 的多个版本通过 llama.cpp 运行；官网称与 Google 无关联。',
          '限制：据官网，应用需要 iOS 17，语音听写和会议模式需要 iOS 26，按模型不同需要 3GB 到 12GB 内存。',
          '运营者：一位具名发布者，其法律声明给出巴黎地址，因此目录显示法国旗帜。',
          '依据：2026 年 12 月 26 日阅读的官网、隐私政策、法律声明和 App Store 页面，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或计时 DontKeep。关于速度、质量和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 DontKeep 之前',
        content: '**清除规则有两种说法：官网说“关闭时”，隐私政策补充了可设置的延迟，默认一小时。**',
        items: [
          '官网没有突出的内容：据[隐私政策](https://dontkeep.dev/en/privacy)，聊天在关闭应用时消失，最迟在设置中设定的延迟后清除，默认一小时，可从立即到 24 小时；[首页](https://dontkeep.dev/en)只提到关闭应用。',
          '已知限制：语音听写和会议模式需要 iOS 26，以及 Apple 语音识别可在设备上运行的 iPhone；据官网，没有 DontKeep Pro 时会议 15 分钟后停止，转写文字会保留。[App Store 页面](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)提醒回复可能有误。',
          '注意：据政策，下载模型时 Hugging Face 会收到 iPhone 的 IP 地址，iOS 仍会记录应用已安装并被打开。据官网，进入会议模式前应用会提醒获得参会者同意。',
          '替代方案：[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Locally AI](/zh/power-local-llm/locally-ai-review)、[Private LLM](/zh/power-local-llm/private-llm-review) 或 [Enclave AI](/zh/power-local-llm/enclave-ai-review)。',
          '本页补充：两种清除规则、系统限制和数据流向放在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 DontKeep。',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'DontKeep 是什么？',
        content: [
          '**DontKeep 是一位独立开发者推出的 iPhone 聊天应用，据其官网，它在本地运行 Gemma 模型，除非你点“Keep”，否则不向存储写入任何内容。** 官网称模型来自 Google 的 Gemma 系列，通过开源引擎 llama.cpp 运行，DontKeep 与 Google 无关联。',
          'App Store 文字列出带速度统计的流式回复、0.3GB 到 4.6GB 的模型目录（按你的 iPhone 标注“推荐”或“过大”）、系统提示词、温度等采样设置、设备端语音听写，以及从相机输入照片。据官网，保留的聊天加密存储，不进入备份，并可用 Face ID 锁定。官网还称作者为企业定制本地运行的应用。官网没有链接源代码仓库。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**DontKeep 通过 App Store 下载，官网也指向那里。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone',
            '获取方式': '[App Store 上的 DontKeep](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            '选项': '官网',
            '获取方式': '[dontkeep.dev](https://dontkeep.dev/en)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[dontkeep.dev/en/privacy](https://dontkeep.dev/en/privacy)',
          },
          {
            '选项': '法律声明',
            '获取方式': '[dontkeep.dev/en/legal-notice](https://dontkeep.dev/en/legal-notice)',
          },
          {
            '选项': '支持',
            '获取方式': '[dontkeep.dev/en/support](https://dontkeep.dev/en/support)',
          },
        ],
        note: '核查版本：1.3，据 App Store（iTunes 查询）更新于 2026 年 12 月 9 日，是 2026 年 12 月 26 日核查时的最新上游更新。应用免费；DontKeep Pro 是一次性应用内购买，官网称价格显示在应用内。PromptQuorum 没有下载或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**应用需要 iOS 17；所选模型决定所需内存。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': 'iPhone',
            '来源说法': 'iOS 17 及以上（官网、商店）',
          },
          {
            '项目': '最佳效果',
            '来源说法': 'iPhone 15 Pro 及更新（官网）',
          },
          {
            '项目': '听写、会议',
            '来源说法': 'iOS 26（官网）',
          },
          {
            '项目': '模型大小',
            '来源说法': '290MB 到 4.6GB（官网）',
          },
          {
            '项目': '模型内存',
            '来源说法': '3GB（最小）到 12GB（最大）',
          },
          {
            '项目': '应用大小',
            '来源说法': '约 17MB，模型另计（商店）',
          },
          {
            '项目': 'Mac',
            '来源说法': '已列出；“未针对 macOS 验证”（商店）',
          },
        ],
        note: '内存数字是官网对各模型的建议，均未在此测试。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网或商店文字，均未测试。**',
        ],
        items: [
          '**离线聊天。** Gemma 模型在 iPhone 上运行；据官网，下载后应用可在飞行模式下使用。',
          '**清除与保留。** 点一下即清除聊天和模型的工作记忆；“Keep”会加密存储，Face ID 可选。',
          '**设置。** 据商店文字，可调系统提示词、温度、top-k、top-p、min-p、重复惩罚、最大 token 数和上下文长度。',
          '**听写与照片。** 据商店文字，语音由 Apple 的识别功能在设备上转写，也可把相机照片给模型看。',
          '**会议模式。** 实时转写，并由本地模型生成摘要；据官网，每场会议 15 分钟内免费。',
          '**版本 1.3。** 版本说明列出启动更快、长聊天自动摘要、更好的会议纪要和下载模型校验。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，对话在 iPhone 上处理，从不发送到服务器，应用唯一的联网行为是在你要求时从 Hugging Face 下载模型。** 政策称没有账号、使用统计和广告工具，Pro 购买经由 App Store，Apple 提供的销售报告不会识别你的身份。',
          '政策更新于 2026 年 10 月 17 日，将开发者列为数据控制者。政策称 iOS 自身会记录应用已安装并被打开，下载时 Hugging Face 会收到 IP 地址。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量或应用代码。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**iPhone 用户**，想要默认不留任何内容、可离线使用的聊天应用。',
          '**使用 iPhone 15 Pro 或更新机型的用户**，能放下较大的 Gemma 模型。',
          '**能接受发布者只有一位具名个人**、没有公司也没有源代码仓库的用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答质量与速度。** 官网用自己的量表给模型打分；此处没有生成回复。',
          '**清除行为。** 关闭时的规则和延迟都未测试。',
          '**隐私说法。** 没有检查网络流量。',
          '**Pro 价格。** 价格只显示在应用内；此处未读取。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格/许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS、Android',
            '价格/许可': '免费/MIT',
            '主要区别': '面向 iOS 和 Android 的免费本地 LLM 客户端',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格/许可': '免费/闭源',
            '主要区别': '通过 MLX 在设备上运行开源模型',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iOS、Mac',
            '价格/许可': '付费/闭源',
            '主要区别': '面向 iOS 和 macOS 的精致本地 LLM 应用',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格/许可': '免费增值/闭源',
            '主要区别': '离线助手；有订阅档',
          },
        ],
        note: '竞品信息取自各自的目录条目，变化很快，请在各自页面确认价格、许可和平台。未与 DontKeep 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'DontKeep 何时清除聊天？',
            a: '据官网，关闭应用时聊天消失；据隐私政策，最迟在设置中设定的延迟后清除，默认一小时。保留的聊天会加密存储，直到你删除。',
          },
          {
            q: 'DontKeep 能离线使用吗？',
            a: '据开发者称可以，前提是已下载模型；隐私政策把模型下载列为唯一的联网行为。PromptQuorum 没有在飞行模式下测试。',
          },
          {
            q: '哪些 iPhone 能运行 DontKeep？',
            a: '据官网，需要 iOS 17 或更高版本，iPhone 15 Pro 及更新机型效果最好；语音听写和会议模式需要 iOS 26。',
          },
          {
            q: 'DontKeep 免费吗？',
            a: 'App Store 显示免费，含一项应用内购买 DontKeep Pro，一次性购买可取消 15 分钟的会议限制；据官网，价格显示在应用内。',
          },
          {
            q: '官网有简体中文版吗？',
            a: '没有：官网提供法语、英语、西班牙语和阿拉伯语，2026 年 12 月 26 日未发现中文、日语或韩语版本。',
          },
          {
            q: 'DontKeep 的最新版本是什么？',
            a: 'App Store 显示版本 1.3，更新于 2026 年 12 月 9 日。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '据开发者称，DontKeep 是一款较新的免费 iPhone 聊天应用，在手机上运行 Gemma 模型，不请求就不保留任何内容。另一方面，官网没提的清除延迟、需要 iOS 26 的听写和会议、大模型最高 12GB 内存、只有一位具名发布者且没有源代码仓库，以及此处未测试的隐私和速度说法。请先读隐私政策，再用小模型处理不敏感的文字试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[DontKeep 官网](https://dontkeep.dev/en) — 产品简介、FAQ 和模型表，核查于 2026 年 12 月 26 日。',
          '[DontKeep 隐私政策](https://dontkeep.dev/en/privacy) — 数据流向与清除延迟，更新于 2026 年 10 月 17 日。',
          '[DontKeep 法律声明](https://dontkeep.dev/en/legal-notice) — 发布者与托管。',
          '[DontKeep 支持页面](https://dontkeep.dev/en/support) — 配置要求与常见问题。',
          '[App Store 上的 DontKeep](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — 价格、应用内购买、兼容性和版本历史。',
          '[DontKeep 的 App Store 查询](https://itunes.apple.com/lookup?id=6823803935) — 版本 1.3 及其发布日期 2026 年 12 月 9 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[PocketPal AI 点评](/zh/power-local-llm/pocketpal-ai-review) — 面向 iOS 和 Android 的免费本地 LLM 客户端。',
          '[Locally AI 点评](/zh/power-local-llm/locally-ai-review) — 面向 iPhone、iPad 和 Mac 的设备端聊天应用。',
          '[Private LLM 点评](/zh/power-local-llm/private-llm-review) — 面向 iOS 和 macOS 的付费本地 LLM 应用。',
          '[Enclave AI 点评](/zh/power-local-llm/enclave-ai-review) — 面向 iPhone、iPad 和 Mac 的离线助手。',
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
    theme: 'Mobile & Edge LLMs',
    title: 'DontKeep 리뷰: 채팅 삭제 시점과 iOS 26 조건',
    seoTitle: 'DontKeep 리뷰: 삭제 시점과 iOS 26 제약',
    intro: 'DontKeep은 제작사에 따르면 Gemma 언어 모델을 iPhone에서 실행하고 앱을 닫으면 채팅을 지우는 무료 iPhone 앱입니다. 이 글은 2026년 12월 26일에 확인한 웹사이트, 개인정보 처리방침, 법적 고지, App Store 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'DontKeep은 제작사에 따르면 계정 없이 iPhone에서 Gemma 모델을 실행합니다. 방침은 삭제 유예를 덧붙이며 음성 입력에는 iOS 26이 필요합니다.',
    twitterDescription: 'DontKeep은 제작사에 따르면 계정 없이 iPhone에서 Gemma 모델을 실행합니다. 방침은 삭제 유예를 덧붙이며 음성 입력에는 iOS 26이 필요합니다.',
    audience: 'DontKeep이 채팅을 언제 지우는지, 무엇이 필요한지, 무엇이 휴대폰 밖으로 나가는지, 확인되지 않은 주장은 무엇인지 알고 싶은 iPhone 사용자입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DontKeep 리뷰',
    targetKeywords: [
      'DontKeep 리뷰',
      'DontKeep 앱',
      'DontKeep Private Offline AI',
      'dontkeep.dev',
      'DontKeep iPhone Gemma',
      '오프라인 AI 채팅 iPhone',
      'DontKeep Pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPhone 15 Pro',
    ],
    leadAnswerBlock: '**DontKeep(버전 1.3, App Store에 2026년 12월 9일 업데이트로 표시)은 제작사에 따르면 계정 없이 Gemma 언어 모델을 휴대폰에서 실행하는 무료 iPhone 앱입니다.** 웹사이트는 앱을 닫으면 채팅이 사라진다고 하며, 개인정보 처리방침은 설정할 수 있는 유예 시간(기본 1시간)이 지나기 전에는 지워진다고 덧붙입니다.',
    quickAnswerTop: {
      ko: {
        question: 'DontKeep은 채팅을 언제 지웁니까?',
        answer: '제작사에 따르면 채팅은 메모리에만 존재하고 앱을 닫으면 사라집니다. 개인정보 처리방침은 설정에서 정한 유예 시간(기본 1시간, 즉시부터 24시간까지)이 지나기 전에는 지워진다고 덧붙입니다. “Keep”으로 남긴 채팅은 iPhone에 암호화되어 저장됩니다.',
        bullets: [
          '모델은 Hugging Face에서 한 번 내려받으며, 웹사이트에 따르면 290MB에서 4.6GB입니다. 방침에 따르면 이것이 앱의 유일한 연결입니다.',
          '앱 자체는 iOS 17이 필요하고, 음성 입력과 회의 모드는 iOS 26이 필요합니다.',
          'App Store에는 무료이며 앱 내 구입은 DontKeep Pro 하나로, 웹사이트에 따르면 회의당 15분 제한이 풀립니다.',
          'PromptQuorum은 설치하거나 실행하지 않았습니다.',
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
        label: 'DontKeep을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'DontKeep이란?',
        anchor: 'what-is-dontkeep',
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
            text: 'DontKeep은 제작사에 따르면 기기에서 Gemma 모델을 실행하며, 남기지 않는 한 채팅을 메모리에만 두는 무료 iPhone 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델을 한 번 내려받으면 연결 여부와 상관없이 채팅할 수 있고, 제작사에 따르면 대화는 앱을 닫을 때 또는 짧은 유예 뒤에 지워집니다.',
          },
        ],
        items: [
          '유지보수: App Store는 버전 1.3을 2026년 12월 9일 업데이트로 표시하며 이번 확인보다 17일 전이고, 앱은 2026년 11월 3일부터 등록되어 있어 업데이트 중단 경고는 해당하지 않습니다.',
          '모델: 웹사이트에 따르면 Gemma 3와 Gemma 4 계열이 llama.cpp로 실행되며, 웹사이트는 Google과 제휴하지 않는다고 밝힙니다.',
          '제약: 웹사이트에 따르면 앱은 iOS 17, 음성 입력과 회의 모드는 iOS 26이 필요하고, 모델에 따라 3GB에서 12GB의 메모리가 필요합니다.',
          '운영자: 법적 고지에 파리 주소를 적은 이름이 밝혀진 발행인 1명이며, 디렉터리에는 프랑스 국기를 표시합니다.',
          '근거: 2026년 12월 26일에 확인한 웹사이트, 개인정보 처리방침, 법적 고지, App Store 페이지이며 직접 사용 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 DontKeep을 설치, 실행, 측정하지 않았습니다. 속도, 품질, 개인정보에 관한 설명은 제작사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DontKeep을 설치하기 전에',
        content: '**삭제 규칙에는 두 가지 설명이 있습니다. 웹사이트는 “닫을 때”라고 하고, 개인정보 처리방침은 설정할 수 있는 유예 시간(기본 1시간)을 덧붙입니다.**',
        items: [
          '웹사이트가 앞세우지 않는 점: [개인정보 처리방침](https://dontkeep.dev/en/privacy)에 따르면 채팅은 앱을 닫으면 사라지고, 늦어도 설정에서 정한 유예 시간(기본 1시간, 즉시부터 24시간)이 지나기 전에 지워집니다. [홈페이지](https://dontkeep.dev/en)는 앱을 닫는 경우만 언급합니다.',
          '알려진 제약: 음성 입력과 회의 모드는 iOS 26과, Apple 음성 인식이 기기에서 실행되는 iPhone이 필요합니다. 웹사이트에 따르면 DontKeep Pro가 없으면 회의가 15분에 멈추고 전사 텍스트는 보존됩니다. [App Store 페이지](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)는 답변이 틀릴 수 있다고 알립니다.',
          '주의: 방침에 따르면 모델을 내려받을 때 Hugging Face가 iPhone의 IP 주소를 받고, iOS는 앱이 설치되고 열렸다는 사실을 계속 기록합니다. 웹사이트에 따르면 회의 모드 전에 참가자의 동의를 받으라는 안내가 나옵니다.',
          '대안: [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Locally AI](/ko/power-local-llm/locally-ai-review), [Private LLM](/ko/power-local-llm/private-llm-review), [Enclave AI](/ko/power-local-llm/enclave-ai-review).',
          '이 페이지가 더하는 것: 두 가지 삭제 규칙, OS 제약, 데이터 흐름을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 DontKeep을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-dontkeep',
        title: 'DontKeep이란?',
        content: [
          '**DontKeep은 개인 개발자의 iPhone 채팅 앱으로, 웹사이트에 따르면 Gemma 모델을 로컬에서 실행하며 “Keep”을 누르지 않는 한 저장소에 아무것도 쓰지 않습니다.** 웹사이트에 따르면 모델은 Google의 Gemma 계열이고 오픈 소스 엔진 llama.cpp로 실행되며, DontKeep은 Google과 제휴하지 않습니다.',
          'App Store 설명에는 속도 통계가 있는 스트리밍 답변, 0.3GB에서 4.6GB의 모델 목록(iPhone에 “추천” 또는 “너무 큼” 표시), 시스템 프롬프트와 온도 등 샘플링 설정, 기기 내 음성 입력, 카메라 사진 입력이 나옵니다. 웹사이트에 따르면 남긴 채팅은 암호화되고 백업에서 제외되며 Face ID로 잠글 수 있습니다. 웹사이트는 제작자가 기업용 맞춤 로컬 앱도 만든다고 밝힙니다. 웹사이트에 소스 코드 저장소 링크는 없습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**DontKeep은 App Store에서 내려받으며, 웹사이트도 그곳으로 안내합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '입수 방법': '[App Store의 DontKeep](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[dontkeep.dev](https://dontkeep.dev/en)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[dontkeep.dev/en/privacy](https://dontkeep.dev/en/privacy)',
          },
          {
            '항목': '법적 고지',
            '입수 방법': '[dontkeep.dev/en/legal-notice](https://dontkeep.dev/en/legal-notice)',
          },
          {
            '항목': '지원',
            '입수 방법': '[dontkeep.dev/en/support](https://dontkeep.dev/en/support)',
          },
        ],
        note: '확인한 버전: 1.3. App Store(iTunes 조회)에서 2026년 12월 9일 업데이트이며, 2026년 12월 26일 확인 시점의 최신 업스트림 업데이트입니다. 앱은 무료이고 DontKeep Pro는 1회성 앱 내 구입이며 가격은 앱 안에 표시된다고 웹사이트가 밝힙니다. PromptQuorum은 앱을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**앱은 iOS 17이 필요하며, 필요한 메모리는 선택한 모델이 정합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '출처의 설명': 'iOS 17 이상(웹사이트, 스토어)',
          },
          {
            '항목': '최적 환경',
            '출처의 설명': 'iPhone 15 Pro 이상(웹사이트)',
          },
          {
            '항목': '음성 입력·회의',
            '출처의 설명': 'iOS 26(웹사이트)',
          },
          {
            '항목': '모델 용량',
            '출처의 설명': '290MB에서 4.6GB(웹사이트)',
          },
          {
            '항목': '모델 메모리',
            '출처의 설명': '3GB(최소)에서 12GB(최대)',
          },
          {
            '항목': '앱 용량',
            '출처의 설명': '약 17MB, 모델은 별도(스토어)',
          },
          {
            '항목': 'Mac',
            '출처의 설명': '표시됨, macOS 미검증(스토어)',
          },
        ],
        note: '메모리 수치는 모델별 웹사이트의 권장치이며 이번에 테스트하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 웹사이트나 스토어 설명문에서 온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**오프라인 채팅.** Gemma 모델이 iPhone에서 실행되며, 웹사이트에 따르면 다운로드 후에는 비행기 모드에서도 작동합니다.',
          '**삭제와 보관.** 한 번 누르면 채팅과 모델의 작업 메모리가 지워지고, “Keep”은 암호화해 저장하며 Face ID는 선택입니다.',
          '**설정.** 스토어 설명문에 따르면 시스템 프롬프트, 온도, top-k, top-p, min-p, 반복 페널티, 최대 토큰 수, 컨텍스트 크기를 조절할 수 있습니다.',
          '**음성 입력과 사진.** 스토어 설명문에 따르면 음성은 Apple 인식으로 기기에서 전사되고, 카메라 사진을 모델에 보여 줄 수 있습니다.',
          '**회의 모드.** 실시간 전사와 로컬 모델의 요약이며, 웹사이트에 따르면 회의당 15분까지 무료입니다.',
          '**버전 1.3.** 릴리스 노트에는 더 빠른 실행, 긴 채팅 자동 요약, 개선된 회의록, 내려받은 모델 검증이 나옵니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 대화는 iPhone에서 처리되고 서버로 전송되지 않으며, 앱의 유일한 연결은 요청할 때 Hugging Face에서 모델을 내려받는 것입니다.** 방침은 계정, 사용 통계, 광고 도구가 없다고 하며, Pro 구입은 App Store를 거치고 Apple의 판매 보고서로는 개인이 식별되지 않는다고 합니다.',
          '2026년 10월 17일에 갱신된 방침은 개발자를 개인정보 처리 책임자로 밝힙니다. iOS가 스스로 앱의 설치와 실행을 기록하고, 다운로드 때 Hugging Face가 IP 주소를 받는다고 적혀 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 앱 코드를 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone 사용자**로, 기본적으로 아무것도 남기지 않고 오프라인에서도 작동하는 채팅 앱을 원하는 분.',
          '**iPhone 15 Pro 이상 사용자**로, 더 큰 Gemma 모델을 담을 수 있는 분.',
          '**발행인이 이름이 밝혀진 1명뿐이고** 회사도 소스 코드 저장소도 없는 프로젝트를 받아들이는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**답변 품질과 속도.** 웹사이트는 자체 척도로 모델을 평가하며, 여기서는 답변을 생성하지 않았습니다.',
          '**삭제 동작.** 닫을 때의 규칙도 유예 시간도 테스트하지 않았습니다.',
          '**개인정보 주장.** 네트워크 트래픽은 검사하지 않았습니다.',
          '**Pro 가격.** 가격은 앱 안에만 표시되어 이번에 확인하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격/라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '가격/라이선스': '무료/MIT',
            '주요 차이': 'iOS·Android용 무료 로컬 LLM 클라이언트',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격/라이선스': '무료/비공개 소스',
            '주요 차이': 'MLX로 기기에서 오픈 모델 실행',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iOS, Mac',
            '가격/라이선스': '유료/비공개 소스',
            '주요 차이': 'iOS·macOS용 완성도 높은 로컬 LLM 앱',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격/라이선스': '부분 유료/비공개 소스',
            '주요 차이': '오프라인 어시스턴트, 구독 등급',
          },
        ],
        note: '경쟁 앱 정보는 각 디렉터리 항목에서 가져왔고 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오. DontKeep과 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'DontKeep은 채팅을 언제 지웁니까?',
            a: '웹사이트에 따르면 앱을 닫으면 채팅이 사라지고, 개인정보 처리방침에 따르면 늦어도 설정에서 정한 유예 시간(기본 1시간)이 지나기 전에 지워집니다. 남긴 채팅은 삭제하기 전까지 암호화되어 저장됩니다.',
          },
          {
            q: 'DontKeep은 오프라인에서 작동합니까?',
            a: '제작사에 따르면 모델을 내려받은 뒤에는 작동하며, 개인정보 처리방침은 모델 다운로드를 유일한 연결로 듭니다. PromptQuorum은 비행기 모드에서 테스트하지 않았습니다.',
          },
          {
            q: '어떤 iPhone에서 실행됩니까?',
            a: '웹사이트에 따르면 iOS 17 이상이며 iPhone 15 Pro 이상에서 결과가 가장 좋습니다. 음성 입력과 회의 모드는 iOS 26이 필요합니다.',
          },
          {
            q: 'DontKeep은 무료입니까?',
            a: 'App Store에는 무료이며 앱 내 구입은 DontKeep Pro 하나로, 1회 구입하면 회의 15분 제한이 풀립니다. 웹사이트에 따르면 가격은 앱 안에 표시됩니다.',
          },
          {
            q: '웹사이트는 한국어를 지원합니까?',
            a: '웹사이트는 프랑스어, 영어, 스페인어, 아랍어를 제공하며, 2026년 12월 26일 기준 한국어나 일본어 버전은 찾지 못했습니다.',
          },
          {
            q: 'DontKeep의 최신 버전은 무엇입니까?',
            a: 'App Store는 버전 1.3을 2026년 12월 9일 업데이트로 표시합니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'DontKeep은 제작사에 따르면 Gemma 모델을 휴대폰에서 실행하고 요청하지 않는 한 아무것도 남기지 않는 새롭고 무료인 iPhone 채팅 앱입니다. 반면 웹사이트가 언급하지 않는 삭제 유예 시간이 있고, 음성 입력과 회의는 iOS 26이 필요하며, 큰 모델은 최대 12GB의 메모리를 요구하고, 발행인은 이름이 밝혀진 1명이며 소스 코드 저장소가 없고, 개인정보와 속도 주장은 여기서 테스트하지 않았습니다. 먼저 개인정보 처리방침을 읽고, 작은 모델로 민감하지 않은 글부터 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[DontKeep 웹사이트](https://dontkeep.dev/en) — 제품 개요, FAQ, 모델 표. 2026년 12월 26일 확인.',
          '[DontKeep 개인정보 처리방침](https://dontkeep.dev/en/privacy) — 데이터 흐름과 삭제 유예, 2026년 10월 17일 갱신.',
          '[DontKeep 법적 고지](https://dontkeep.dev/en/legal-notice) — 발행인과 호스팅.',
          '[DontKeep 지원 페이지](https://dontkeep.dev/en/support) — 요구 사항과 흔한 문제.',
          '[App Store의 DontKeep](https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935) — 가격, 앱 내 구입, 호환성, 버전 기록.',
          '[DontKeep의 App Store 조회](https://itunes.apple.com/lookup?id=6823803935) — 버전 1.3과 2026년 12월 9일 출시일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 로컬 LLM 클라이언트.',
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — iPhone, iPad, Mac용 온디바이스 채팅 앱.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — iOS와 macOS용 유료 로컬 LLM 앱.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — iPhone, iPad, Mac용 오프라인 어시스턴트.',
        ],
      },
    },
  },
}
