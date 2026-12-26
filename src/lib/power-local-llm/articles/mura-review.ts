// Mura Review: free offline AI chat app for iPhone and Android whose privacy policy also lists Firebase and Mixpanel analytics (FeatureAppPost)
// Slug: mura-review
// Companion to: pocketpal-ai-review, private-mind-review, kernelai-review, locally-ai-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6783839112 and the iTunes lookup API (version 2.5, currentVersionReleaseDate 2026-10-19, free, iOS 26.0+, 43.2 MB, languages EN FR PT ES, JP/KR/DE/FR/ES/BR stores show it free),
// Google Play listing com.paleblueapps.mura (Updated on Dec 22, 2026, "What's new in 1.2"), getmurai.com (home, models, support; robots.txt allows all), privacy policy and terms last updated 2026-06-20.
// Seller is Pale Blue Software Ltd; the terms name Cyprus law and courts, the privacy policy gives no address. No source repository linked on the site. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja local example: JP App Store shows the app as free (無料) and does not list Japanese among the app languages; ko local example: KR App Store shows 무료 and does not list Korean.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.getmurai.com/',
    nugget: {
      angle: 'analytics and remote settings behind "no servers"',
      fact: 'Mura’s homepage leads with "there is no server", while its privacy policy adds anonymous usage events via Google Firebase Analytics and Mixpanel, crash reports via Firebase Crashlytics and settings fetched from Firebase Remote Config, none of it with chat content.',
      sourceUrl: 'https://www.getmurai.com/privacy',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Mura Review: Its Policy Lists Firebase and Mixpanel Analytics',
    seoTitle: 'Mura Review: Policy Lists Firebase and Mixpanel Analytics',
    intro: 'Mura is a free iPhone and Android app that, per its maker, runs open AI models on the phone so chats never leave it. This review reflects its App Store and Google Play listings, website and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Mura, a free offline AI chat app for iPhone and Android, says chats stay on the phone; its policy also lists analytics. Needs iOS 26 and a model download.',
    twitterDescription: 'Mura, a free offline AI chat app for iPhone and Android, says chats stay on the phone; its policy also lists analytics. Needs iOS 26 and a model download.',
    audience: 'iPhone and Android owners who want to know what Mura needs, which local AI models it offers, what data its policy says leaves the phone, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mura review',
    targetKeywords: [
      'mura review',
      'mura app',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ai',
      'mura android ai',
      'mura privacy policy',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura (App Store version 2.5, updated 19 October 2026; Google Play listing updated 22 December 2026) is a free iPhone and Android app that runs open AI models on the phone, and per its privacy policy it also sends anonymous usage and crash data to Google Firebase and Mixpanel.** Every behavior described here is the maker’s own statement, because PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'Does Mura keep my chats on the phone?',
        answer: 'Per its privacy policy, yes: prompts, conversations and replies are processed on the device and never sent to the maker or a server. The same policy says anonymous usage events, crash reports and remote settings go through Google Firebase and Mixpanel, and model files come from Hugging Face.',
        bullets: [
          'The iPhone app needs iOS 26 or later; the website says Android 7 or later.',
          'The app is small (43.2 MB on the App Store) and the models are separate downloads, from 0.73 GB to 5.18 GB on iPhone.',
          'On supported iPhones it can also use Apple’s built-in on-device model with nothing to download.',
          'It is free with no account or subscription, per the maker.',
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
        label: 'Before You Install Mura',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Mura?',
        anchor: 'what-is-mura',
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
            text: 'Mura is a free iPhone and Android app that, per its maker, runs open AI models on the phone with no account and no chat servers.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, download a model once, and chat offline; according to the maker, only anonymous usage and crash data go to third-party analytics tools, never the chat content.',
          },
        ],
        items: [
          'Maintenance: App Store version 2.5 is dated 19 October 2026, 68 days before this check, and the Google Play listing says updated 22 December 2026, so the 90-day stale warning is off.',
          'Models: catalog sizes on iPhone run from 0.73 GB (Llama 3.2 1B) to 5.18 GB (Gemma 4 E4B), with 4 GB to 8 GB of memory required, per the maker’s models page.',
          'Network: model downloads from Hugging Face, plus Firebase Analytics, Crashlytics, Remote Config and Mixpanel, per the privacy policy.',
          'Maker: Pale Blue Software Ltd; the terms name Cyprus law and courts, and the privacy policy gives no address.',
          'Basis: store listings, website and policy, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Mura. Privacy, offline and answer-quality statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Mura',
        content: '**Mura’s homepage leads with “there is no server”, so read what its privacy policy adds about analytics and remote settings, and check that your iPhone runs iOS 26.**',
        items: [
          'What the homepage does not lead with: the [privacy policy](https://www.getmurai.com/privacy) lists anonymous usage events via Google Firebase Analytics and Mixpanel, crash reports via Firebase Crashlytics, and settings fetched from Firebase Remote Config, none of it with chat content.',
          'Known limit: the [App Store listing](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112) requires iOS 26.0 or later, and the maker’s [models page](https://www.getmurai.com/models) says each model needs between 4 GB and 8 GB of phone memory.',
          'Be careful: the [terms](https://www.getmurai.com/terms) say answers can be inaccurate and must not replace medical, legal or financial advice. This review is not advice either.',
          'Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review), [Private Mind](/power-local-llm/private-mind-review) or [KernelAI](/power-local-llm/kernelai-review).',
          'What this page adds: the analytics and remote-settings services, the iOS 26 requirement and the model sizes in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Mura.',
      },
      overview: {
        id: 'what-is-mura',
        title: 'What Is Mura?',
        content: [
          '**Mura is a phone app that downloads open language models and, per its maker, runs them on the phone so conversations never touch a server.** The website lists Llama 3.2, Gemma 3, Qwen3, Phi-4 mini, Mistral 7B and SmolLM3, and the support page adds DeepSeek R1.',
          'It is sold on the [App Store](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112) under the long title “Offline LLM - Locally AI Chat” and on [Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=en_US) as “Mura: Private Offline AI Chat”, both by Pale Blue Software Ltd, and described on [getmurai.com](https://www.getmurai.com/). The site also advertises Mura PA, a personal assistant hosted in the EU with a waitlist; this review covers only the on-phone app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Mura is installed from the App Store or Google Play; no other download is offered.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            Option: 'Android',
            'How to get it': '[Google Play listing](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=en_US)',
          },
          {
            Option: 'Website',
            'How to get it': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            Option: 'Model list',
            'How to get it': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            Option: 'Price on the US App Store',
            'How to get it': 'Free; no account or subscription per the maker',
          },
        ],
        note: 'Versions reviewed: 2.5 on the App Store, dated 19 October 2026 per the App Store lookup, and 1.2 on Google Play, listed as updated 22 December 2026. The latest upstream update at the time of checking is the Google Play one of 22 December 2026. The App Store lookup shows an age rating of 17+.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Mura needs iOS 26.0 or later on iPhone; the maker’s models page asks for 4 GB to 8 GB of phone memory depending on the model.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 26.0 or later on iPhone and iPad; Android 7 or later per the website',
          },
          {
            Item: 'Models',
            'What the sources say': 'Separate downloads from Hugging Face; on iPhone 0.73 GB (Llama 3.2 1B) to 5.18 GB (Gemma 4 E4B)',
          },
          {
            Item: 'Memory',
            'What the sources say': '4 GB for the smallest models, 8 GB for Qwen3 8B and Gemma 4 E4B on iPhone',
          },
          {
            Item: 'Storage',
            'What the sources say': 'The app (43.2 MB on the App Store) plus each model you download',
          },
          {
            Item: 'Apple Intelligence option',
            'What the sources say': 'Needs an Apple Intelligence-capable iPhone; no download',
          },
          {
            Item: 'App languages',
            'What the sources say': 'The App Store lists English, French, Portuguese and Spanish; the chat language depends on the model',
          },
        ],
        note: 'No speed, battery or temperature figures are published, so performance on your phone is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listings, the release notes or the maker’s website; none has been tested.**',
        ],
        items: [
          '**Model catalog.** Per the models page, Qwen, Gemma, Llama, Phi, Mistral, SmolLM and DeepSeek R1 models, each shown with download size, memory need and license, and only models that fit your phone are recommended.',
          '**Apple Intelligence.** On supported iPhones Mura can use Apple’s built-in on-device model with nothing to download.',
          '**Chat tools in version 2.5.** Per the release notes: regenerate or edit a message, custom instructions, Markdown export of a chat, formulas rendered properly, a context-usage ring with Top-p and context-length controls, reply speed stats, read-aloud and an iPad sidebar.',
          '**Photos.** Per the Google Play listing and models page, some models, such as Gemma 4, read attached pictures directly; text-only models fall back to on-device text recognition.',
          '**Download checks.** Per the Google Play listing, models come from Hugging Face at a pinned revision and every file is SHA-256 verified; interrupted downloads resume.',
          '**Explore Hugging Face (experimental).** Android version 1.2 adds finding and downloading community models, showing only those the phone can run.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, last updated 20 June 2026, Mura has no account, no cloud sync and no server for chats, and your prompts and replies are processed on the device and never used to train a model.**',
          'The same policy says what does leave the phone: anonymous usage events through Google Firebase Analytics and Mixpanel, including screens used, app version, device model and a coarse region from your IP address; crash reports through Firebase Crashlytics; settings such as the recommended model through Firebase Remote Config; and model downloads straight from Hugging Face, which sees your IP address. It says none of this includes chat content and nothing is sold or used for advertising. The Google Play data-safety section says the app may collect app activity, app info and performance, and device or other IDs.',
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
          '**iPhone owners on iOS 26 who want a free offline chat app** with a catalog of open models and no account.',
          '**Android owners who want a similar free app** and accept that the Android catalog and version numbers differ from the iPhone ones.',
          '**People comfortable with anonymous usage analytics** who still want chat content to stay on the phone.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality.** The listing itself says small on-device models can get things wrong; no benchmark was run here.',
          '**Privacy statements.** The no-server claim and the analytics scope were not checked against network traffic.',
          '**Speed and battery.** No figures are published for any phone.',
          '**Maker location.** The terms name Cyprus law and courts, but no company address was found, and no source code link was found on the site.',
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
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source local chat client for iOS and Android',
          },
          {
            App: '[Private Mind](/power-local-llm/private-mind-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source offline chat app with on-device document questions',
          },
          {
            App: '[KernelAI](/power-local-llm/kernelai-review)',
            Platforms: 'iPhone, iPad, Android',
            'Price / license': 'Free / closed source',
            'Key difference': 'Chat app that downloads open models and runs them on the phone, with documents and Shortcuts',
          },
          {
            App: '[Locally AI](/power-local-llm/locally-ai-review)',
            Platforms: 'iPhone, Mac',
            'Price / license': 'Free / closed source',
            'Key difference': 'Runs open models on iPhone, iPad and Mac through MLX',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Mura.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Mura work without internet?',
            a: 'Per the maker, yes once a model is downloaded; a connection is needed only for the one-time model download. PromptQuorum has not tested this.',
          },
          {
            q: 'Does Mura send my chats to a server?',
            a: 'Per its privacy policy, no: prompts and replies stay on the device. The policy does list anonymous usage and crash data sent to Google Firebase and Mixpanel, without chat content. PromptQuorum has not verified this.',
          },
          {
            q: 'Is Mura free?',
            a: 'Yes on the US App Store: the listing shows Free, and the maker says there is no account or subscription.',
          },
          {
            q: 'What does Mura need on an iPhone?',
            a: 'iOS 26.0 or later per the App Store listing, and enough memory for the model you pick: 4 GB to 8 GB per the maker’s models page.',
          },
          {
            q: 'What is the latest version of Mura?',
            a: 'The App Store lists version 2.5, dated 19 October 2026, and Google Play lists an update on 22 December 2026 with version 1.2 release notes. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mura is a free iPhone and Android app that, per its maker, runs open AI models on the phone with no account and no chat servers. Against that, the iPhone app needs iOS 26, models are separate downloads of up to 5.18 GB, the privacy policy lists Firebase and Mixpanel analytics and Remote Config, no source code or company address was found, and none of its privacy or quality claims was tested here. Try it with a small model on non-critical questions first, and decide whether anonymous usage analytics are acceptable to you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mura on the App Store](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112) — version 2.5, price, requirements and release notes, checked 26 December 2026.',
          '[Mura on Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=en_US) — description, data-safety section and version 1.2 notes, checked 26 December 2026.',
          '[Mura website](https://www.getmurai.com/) — product summary and FAQ, checked 26 December 2026.',
          '[Mura privacy policy](https://www.getmurai.com/privacy) — last updated 20 June 2026.',
          '[Mura terms](https://www.getmurai.com/terms) — last updated 20 June 2026.',
          '[Mura models page](https://www.getmurai.com/models) — model sizes and memory needs.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source local chat client for iPhone and Android.',
          '[Private Mind Review](/power-local-llm/private-mind-review) — an open-source offline chat app for iPhone and Android.',
          '[KernelAI Review](/power-local-llm/kernelai-review) — a chat app that runs open models on the phone.',
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a local chat app for iPhone, iPad and Mac.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mura Review: Its Policy Lists Firebase and Mixpanel Analytics',
      description: 'Mura review: free offline AI chat app for iPhone and Android. Firebase and Mixpanel analytics, iOS 26 requirement, model sizes and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/mura-review',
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
        audienceType: 'iPhone and Android owners evaluating an offline AI chat app that uses local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Mura',
          url: 'https://www.getmurai.com/',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'iOS, Android',
          softwareVersion: '2.5',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mura-review',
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
          name: 'Mura Review',
          item: 'https://www.promptquorum.com/power-local-llm/mura-review',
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
    title: 'Mura-Rezension: Richtlinie nennt Firebase- und Mixpanel-Analytik',
    seoTitle: 'Mura-Rezension: Richtlinie nennt Firebase und Mixpanel',
    intro: 'Mura ist eine kostenlose iPhone- und Android-App, die laut Hersteller offene KI-Modelle auf dem Telefon ausführt, sodass Chats das Gerät nicht verlassen. Diese Rezension beruht auf den Einträgen im App Store und bei Google Play, der Website und der Datenschutzerklärung, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Mura, kostenlose Offline-KI-App für iPhone und Android: Chats bleiben laut Hersteller auf dem Telefon, die Richtlinie nennt aber Analytik. Braucht iOS 26.',
    twitterDescription: 'Mura, kostenlose Offline-KI-App für iPhone und Android: Chats bleiben laut Hersteller auf dem Telefon, die Richtlinie nennt aber Analytik. Braucht iOS 26.',
    audience: 'iPhone- und Android-Besitzer, die wissen wollen, was Mura braucht, welche lokalen KI-Modelle es bietet, welche Daten laut Richtlinie das Telefon verlassen und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mura Rezension',
    targetKeywords: [
      'mura rezension',
      'mura app',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ki',
      'mura android ki',
      'mura datenschutzerklärung',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura (App-Store-Version 2.5, aktualisiert am 19. Oktober 2026; Google-Play-Eintrag aktualisiert am 22. Dezember 2026) ist eine kostenlose iPhone- und Android-App, die offene KI-Modelle auf dem Telefon ausführt; laut Datenschutzerklärung sendet sie zusätzlich anonyme Nutzungs- und Absturzdaten an Google Firebase und Mixpanel.** Alles hier Beschriebene ist die Aussage des Herstellers, denn PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Bleiben meine Chats bei Mura auf dem Telefon?',
        answer: 'Laut Datenschutzerklärung ja: Eingaben, Unterhaltungen und Antworten werden auf dem Gerät verarbeitet und nie an den Hersteller oder einen Server gesendet. Dieselbe Erklärung nennt anonyme Nutzungsereignisse, Absturzberichte und Remote-Einstellungen über Google Firebase und Mixpanel, und die Modelldateien kommen von Hugging Face.',
        bullets: [
          'Die iPhone-App braucht iOS 26 oder neuer; die Website nennt für Android Version 7 oder neuer.',
          'Die App ist klein (43,2 MB im App Store), die Modelle sind separate Downloads, auf dem iPhone von 0,73 GB bis 5,18 GB.',
          'Auf unterstützten iPhones kann sie auch Apples eingebautes Modell auf dem Gerät nutzen, ganz ohne Download.',
          'Sie ist laut Hersteller kostenlos, ohne Konto und ohne Abo.',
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
        label: 'Vor der Installation von Mura',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Mura?',
        anchor: 'what-is-mura',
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
            text: 'Mura ist eine kostenlose iPhone- und Android-App, die laut Hersteller offene KI-Modelle auf dem Telefon ausführt, ohne Konto und ohne Chat-Server.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, laden einmal ein Modell herunter und chatten offline; laut Hersteller gehen nur anonyme Nutzungs- und Absturzdaten an Analyse-Tools von Drittanbietern, nie der Chatinhalt.',
          },
        ],
        items: [
          'Pflege: Die App-Store-Version 2.5 trägt das Datum 19. Oktober 2026, 68 Tage vor dieser Prüfung, und der Google-Play-Eintrag nennt ein Update am 22. Dezember 2026; die 90-Tage-Warnung vor einem veralteten Projekt ist daher aus.',
          'Modelle: Die Downloadgrößen im Katalog reichen auf dem iPhone von 0,73 GB (Llama 3.2 1B) bis 5,18 GB (Gemma 4 E4B), mit 4 GB bis 8 GB Arbeitsspeicher, laut Modellseite des Herstellers.',
          'Netzwerk: Modell-Downloads von Hugging Face sowie Firebase Analytics, Crashlytics, Remote Config und Mixpanel, laut Datenschutzerklärung.',
          'Hersteller: Pale Blue Software Ltd; die Bedingungen nennen zyprisches Recht und zyprische Gerichte, die Datenschutzerklärung gibt keine Adresse an.',
          'Grundlage: Store-Einträge, Website und Datenschutzerklärung, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Mura weder installiert noch ausgeführt oder gemessen. Aussagen zu Datenschutz, Offline-Betrieb und Antwortqualität stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Mura',
        content: '**Die Startseite von Mura betont „es gibt keinen Server“; lesen Sie, was die Datenschutzerklärung zu Analytik und Remote-Einstellungen ergänzt, und prüfen Sie, ob Ihr iPhone iOS 26 ausführt.**',
        items: [
          'Was die Startseite nicht vorn nennt: Die [Datenschutzerklärung](https://www.getmurai.com/privacy) führt anonyme Nutzungsereignisse über Google Firebase Analytics und Mixpanel auf, Absturzberichte über Firebase Crashlytics und Einstellungen aus Firebase Remote Config, jeweils ohne Chatinhalt.',
          'Bekannte Grenze: Der [App-Store-Eintrag](https://apps.apple.com/de/app/offline-llm-locally-ai-chat/id6783839112) verlangt iOS 26.0 oder neuer, und die [Modellseite](https://www.getmurai.com/models) des Herstellers nennt je Modell 4 GB bis 8 GB Telefonspeicher.',
          'Vorsicht: Laut den [Bedingungen](https://www.getmurai.com/terms) können Antworten ungenau sein und dürfen keine medizinische, rechtliche oder finanzielle Beratung ersetzen. Diese Rezension ist ebenfalls keine Beratung.',
          'Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [Private Mind](/de/power-local-llm/private-mind-review) oder [KernelAI](/de/power-local-llm/kernelai-review).',
          'Was diese Seite ergänzt: die Analyse- und Remote-Einstellungsdienste, die iOS-26-Voraussetzung und die Modellgrößen an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Mura weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-mura',
        title: 'Was ist Mura?',
        content: [
          '**Mura ist eine Telefon-App, die offene Sprachmodelle herunterlädt und sie laut Hersteller auf dem Telefon ausführt, sodass Unterhaltungen nie einen Server berühren.** Die Website nennt Llama 3.2, Gemma 3, Qwen3, Phi-4 mini, Mistral 7B und SmolLM3, die Support-Seite ergänzt DeepSeek R1.',
          'Sie wird im [App Store](https://apps.apple.com/de/app/offline-llm-locally-ai-chat/id6783839112) unter dem langen Titel „Offline LLM - Locally AI Chat“ und bei [Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=de) als „Mura: Private Offline AI Chat“ angeboten, beide von Pale Blue Software Ltd, und auf [getmurai.com](https://www.getmurai.com/) beschrieben. Die Seite wirbt außerdem für Mura PA, einen persönlichen Assistenten mit Hosting in der EU und Warteliste; diese Rezension behandelt nur die App auf dem Telefon.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Mura wird über den App Store oder Google Play installiert; einen anderen Download gibt es nicht.**',
        ],
        columns: [
          'Möglichkeit',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            'Möglichkeit': 'iPhone und iPad',
            'So bekommen Sie sie': '[App-Store-Eintrag](https://apps.apple.com/de/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            'Möglichkeit': 'Android',
            'So bekommen Sie sie': '[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=de)',
          },
          {
            'Möglichkeit': 'Website',
            'So bekommen Sie sie': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            'Möglichkeit': 'Modellliste',
            'So bekommen Sie sie': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            'Möglichkeit': 'Datenschutzerklärung',
            'So bekommen Sie sie': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            'Möglichkeit': 'Preis im deutschen App Store',
            'So bekommen Sie sie': 'Kostenlos („Gratis“); laut Hersteller ohne Konto und ohne Abo',
          },
        ],
        note: 'Geprüfte Versionen: 2.5 im App Store, laut App-Store-Abfrage vom 19. Oktober 2026, und 1.2 bei Google Play, aufgeführt als aktualisiert am 22. Dezember 2026. Das neueste Upstream-Update zum Prüfzeitpunkt ist das von Google Play am 22. Dezember 2026. Die App-Store-Abfrage zeigt eine Altersfreigabe ab 17.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Mura braucht auf dem iPhone iOS 26.0 oder neuer; die Modellseite des Herstellers verlangt je nach Modell 4 GB bis 8 GB Telefonspeicher.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'iOS 26.0 oder neuer auf iPhone und iPad; laut Website Android 7 oder neuer',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'Separate Downloads von Hugging Face; auf dem iPhone 0,73 GB (Llama 3.2 1B) bis 5,18 GB (Gemma 4 E4B)',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Was die Quellen sagen': '4 GB für die kleinsten Modelle, 8 GB für Qwen3 8B und Gemma 4 E4B auf dem iPhone',
          },
          {
            Punkt: 'Speicherplatz',
            'Was die Quellen sagen': 'Die App (43,2 MB im App Store) plus jedes heruntergeladene Modell',
          },
          {
            Punkt: 'Option Apple Intelligence',
            'Was die Quellen sagen': 'Braucht ein iPhone mit Apple Intelligence; kein Download',
          },
          {
            Punkt: 'App-Sprachen',
            'Was die Quellen sagen': 'Der App Store nennt Englisch, Französisch, Portugiesisch und Spanisch; die Chatsprache hängt vom Modell ab',
          },
        ],
        note: 'Zu Geschwindigkeit, Akku oder Temperatur werden keine Werte veröffentlicht, daher ist die Leistung auf Ihrem Telefon unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus den Einträgen, den Release Notes oder der Website des Herstellers; nichts davon wurde getestet.**',
        ],
        items: [
          '**Modellkatalog.** Laut Modellseite Modelle von Qwen, Gemma, Llama, Phi, Mistral, SmolLM und DeepSeek R1, jeweils mit Downloadgröße, Speicherbedarf und Lizenz; empfohlen werden nur Modelle, die auf Ihr Telefon passen.',
          '**Apple Intelligence.** Auf unterstützten iPhones kann Mura Apples eingebautes Modell auf dem Gerät nutzen, ohne Download.',
          '**Chat-Werkzeuge in Version 2.5.** Laut Release Notes: Nachricht neu erzeugen oder bearbeiten, eigene Anweisungen, Markdown-Export eines Chats, korrekt dargestellte Formeln, ein Ring für die Kontextnutzung mit Top-p- und Kontextlängen-Reglern, Geschwindigkeitswerte für Antworten, Vorlesen und eine iPad-Seitenleiste.',
          '**Fotos.** Laut Google-Play-Eintrag und Modellseite lesen manche Modelle wie Gemma 4 angehängte Bilder direkt; reine Textmodelle fallen auf Texterkennung auf dem Gerät zurück.',
          '**Download-Prüfung.** Laut Google-Play-Eintrag kommen Modelle von Hugging Face in einer festgelegten Revision, jede Datei wird per SHA-256 geprüft, und unterbrochene Downloads werden fortgesetzt.',
          '**Explore Hugging Face (experimentell).** Android-Version 1.2 ergänzt das Finden und Laden von Community-Modellen, angezeigt werden nur solche, die das Telefon ausführen kann.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung, zuletzt aktualisiert am 20. Juni 2026, hat Mura kein Konto, keine Cloud-Synchronisierung und keinen Server für Chats, und Ihre Eingaben und Antworten werden auf dem Gerät verarbeitet und nie zum Training eines Modells verwendet.**',
          'Dieselbe Erklärung nennt, was das Telefon doch verlässt: anonyme Nutzungsereignisse über Google Firebase Analytics und Mixpanel, darunter genutzte Bildschirme, App-Version, Gerätemodell und eine grobe Region aus Ihrer IP-Adresse; Absturzberichte über Firebase Crashlytics; Einstellungen wie das empfohlene Modell über Firebase Remote Config; und Modell-Downloads direkt von Hugging Face, das Ihre IP-Adresse sieht. Nichts davon enthalte Chatinhalte, nichts werde verkauft oder für Werbung genutzt. Der Abschnitt zur Datensicherheit bei Google Play nennt als mögliche Erhebung App-Aktivität, App-Informationen und Leistung sowie Geräte- oder andere IDs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer mit iOS 26, die eine kostenlose Offline-Chat-App** mit Katalog offener Modelle und ohne Konto wollen.',
          '**Android-Besitzer, die eine ähnliche kostenlose App wollen** und akzeptieren, dass Katalog und Versionsnummern von denen des iPhones abweichen.',
          '**Menschen, die mit anonymer Nutzungsanalytik leben können**, aber wollen, dass Chatinhalte auf dem Telefon bleiben.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Antwortqualität.** Der Eintrag selbst sagt, kleine Modelle auf dem Gerät könnten sich irren; hier wurde kein Benchmark ausgeführt.',
          '**Datenschutzaussagen.** Die Aussage zum fehlenden Server und der Umfang der Analytik wurden nicht am Netzwerkverkehr geprüft.',
          '**Tempo und Akku.** Für kein Telefon werden Werte veröffentlicht.',
          '**Standort des Herstellers.** Die Bedingungen nennen zyprisches Recht und zyprische Gerichte, eine Firmenadresse wurde aber nicht gefunden, und auf der Website fand sich kein Link zum Quellcode.',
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
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Quelloffener lokaler Chat-Client für iOS und Android',
          },
          {
            App: '[Private Mind](/de/power-local-llm/private-mind-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Quelloffene Offline-Chat-App mit Dokumentenfragen auf dem Gerät',
          },
          {
            App: '[KernelAI](/de/power-local-llm/kernelai-review)',
            Plattformen: 'iPhone, iPad, Android',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            Hauptunterschied: 'Chat-App, die offene Modelle lädt und auf dem Telefon ausführt, mit Dokumenten und Kurzbefehlen',
          },
          {
            App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
            Plattformen: 'iPhone, Mac',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            Hauptunterschied: 'Führt offene Modelle über MLX auf iPhone, iPad und Mac aus',
          },
        ],
        note: 'Wettbewerbsdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag. Keine wurde gegen Mura getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Mura ohne Internet?',
            a: 'Laut Hersteller ja, sobald ein Modell heruntergeladen ist; eine Verbindung braucht es nur für den einmaligen Modell-Download. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Sendet Mura meine Chats an einen Server?',
            a: 'Laut Datenschutzerklärung nein: Eingaben und Antworten bleiben auf dem Gerät. Die Erklärung nennt aber anonyme Nutzungs- und Absturzdaten an Google Firebase und Mixpanel, ohne Chatinhalt. PromptQuorum hat das nicht überprüft.',
          },
          {
            q: 'Ist Mura kostenlos?',
            a: 'Ja im deutschen App Store: Der Eintrag zeigt „Gratis“, und laut Hersteller gibt es kein Konto und kein Abo.',
          },
          {
            q: 'Was braucht Mura auf dem iPhone?',
            a: 'Laut App-Store-Eintrag iOS 26.0 oder neuer und genug Speicher für das gewählte Modell: laut Modellseite des Herstellers 4 GB bis 8 GB.',
          },
          {
            q: 'Was ist die neueste Version von Mura?',
            a: 'Der App Store zeigt Version 2.5 vom 19. Oktober 2026, und Google Play nennt ein Update am 22. Dezember 2026 mit Release Notes zu Version 1.2. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Mura ist eine kostenlose iPhone- und Android-App, die laut Hersteller offene KI-Modelle auf dem Telefon ausführt, ohne Konto und ohne Chat-Server. Dagegen braucht die iPhone-App iOS 26, die Modelle sind separate Downloads von bis zu 5,18 GB, die Datenschutzerklärung nennt Firebase- und Mixpanel-Analytik sowie Remote Config, weder Quellcode noch Firmenadresse wurden gefunden, und keine Aussage zu Datenschutz oder Qualität wurde hier getestet. Probieren Sie es zuerst mit einem kleinen Modell bei unkritischen Fragen und entscheiden Sie, ob anonyme Nutzungsanalytik für Sie vertretbar ist.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Mura im App Store](https://apps.apple.com/de/app/offline-llm-locally-ai-chat/id6783839112) — Version 2.5, Preis, Voraussetzungen und Release Notes, geprüft am 26. Dezember 2026.',
          '[Mura bei Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=de) — Beschreibung, Datensicherheit und Notizen zu Version 1.2, geprüft am 26. Dezember 2026.',
          '[Mura-Website](https://www.getmurai.com/) — Produktübersicht und FAQ, geprüft am 26. Dezember 2026.',
          '[Mura-Datenschutzerklärung](https://www.getmurai.com/privacy) — zuletzt aktualisiert am 20. Juni 2026.',
          '[Mura-Bedingungen](https://www.getmurai.com/terms) — zuletzt aktualisiert am 20. Juni 2026.',
          '[Mura-Modellseite](https://www.getmurai.com/models) — Modellgrößen und Speicherbedarf.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PocketPal AI Review](/de/power-local-llm/pocketpal-ai-review) — ein quelloffener lokaler Chat-Client für iPhone und Android.',
          '[Private Mind Review](/de/power-local-llm/private-mind-review) — eine quelloffene Offline-Chat-App für iPhone und Android.',
          '[KernelAI Review](/de/power-local-llm/kernelai-review) — eine Chat-App, die offene Modelle auf dem Telefon ausführt.',
          '[Locally AI Review](/de/power-local-llm/locally-ai-review) — eine lokale Chat-App für iPhone, iPad und Mac.',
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
    title: 'Mura, análisis: su política cita analítica de Firebase y Mixpanel',
    seoTitle: 'Mura, análisis: su política cita Firebase y Mixpanel',
    intro: 'Mura es una app gratuita para iPhone y Android que, según su desarrollador, ejecuta modelos de IA abiertos en el teléfono para que los chats no salgan de él. Este análisis refleja sus fichas de App Store y Google Play, su web y su política de privacidad, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Mura, app de IA sin conexión gratis para iPhone y Android: chats en el teléfono según el desarrollador, pero su política cita analítica. Pide iOS 26.',
    twitterDescription: 'Mura, app de IA sin conexión gratis para iPhone y Android: chats en el teléfono según el desarrollador, pero su política cita analítica. Pide iOS 26.',
    audience: 'Personas con iPhone o Android que quieren saber qué necesita Mura, qué modelos de IA local ofrece, qué datos salen del teléfono según su política y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Mura',
    targetKeywords: [
      'mura análisis',
      'mura app',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ia',
      'mura android ia',
      'mura política de privacidad',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura (versión 2.5 en App Store, actualizada el 19 de octubre de 2026; ficha de Google Play actualizada el 22 de diciembre de 2026) es una app gratuita para iPhone y Android que ejecuta modelos de IA abiertos en el teléfono; según su política de privacidad, también envía datos anónimos de uso y de fallos a Google Firebase y Mixpanel.** Todo lo descrito aquí es lo que afirma el desarrollador, porque PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Mura guarda mis chats en el teléfono?',
        answer: 'Según su política de privacidad, sí: las consultas, las conversaciones y las respuestas se procesan en el dispositivo y nunca se envían al desarrollador ni a un servidor. La misma política menciona eventos de uso anónimos, informes de fallos y ajustes remotos a través de Google Firebase y Mixpanel, y los archivos de los modelos vienen de Hugging Face.',
        bullets: [
          'La app para iPhone exige iOS 26 o posterior; la web indica Android 7 o posterior.',
          'La app es pequeña (43.2 MB en App Store) y los modelos son descargas aparte, de 0.73 GB a 5.18 GB en iPhone.',
          'En los iPhone compatibles también puede usar el modelo integrado de Apple en el dispositivo, sin descargar nada.',
          'Es gratuita, sin cuenta ni suscripción, según el desarrollador.',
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
        label: 'Antes de instalar Mura',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Mura?',
        anchor: 'what-is-mura',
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
            text: 'Mura es una app gratuita para iPhone y Android que, según su desarrollador, ejecuta modelos de IA abiertos en el teléfono, sin cuenta ni servidores de chat.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, descargas un modelo una vez y chateas sin conexión; según el desarrollador, solo datos anónimos de uso y de fallos llegan a herramientas de analítica de terceros, nunca el contenido de los chats.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.5 de App Store tiene fecha del 19 de octubre de 2026, 68 días antes de esta comprobación, y la ficha de Google Play indica una actualización el 22 de diciembre de 2026, así que el aviso de 90 días de proyecto abandonado está desactivado.',
          'Modelos: los tamaños del catálogo en iPhone van de 0.73 GB (Llama 3.2 1B) a 5.18 GB (Gemma 4 E4B), con 4 GB a 8 GB de memoria necesarios, según la página de modelos del desarrollador.',
          'Red: descargas de modelos desde Hugging Face, más Firebase Analytics, Crashlytics, Remote Config y Mixpanel, según la política de privacidad.',
          'Desarrollador: Pale Blue Software Ltd; los términos citan la ley y los tribunales de Chipre y la política no da dirección.',
          'Base: fichas de las tiendas, web y política, leídas el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Mura. Las afirmaciones sobre privacidad, uso sin conexión y calidad de las respuestas son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Mura',
        content: '**La página de inicio de Mura destaca que «no hay servidor»; lee lo que la política de privacidad añade sobre analítica y ajustes remotos, y comprueba que tu iPhone funcione con iOS 26.**',
        items: [
          'Lo que la página de inicio no destaca: la [política de privacidad](https://www.getmurai.com/privacy) recoge eventos de uso anónimos mediante Google Firebase Analytics y Mixpanel, informes de fallos mediante Firebase Crashlytics y ajustes obtenidos de Firebase Remote Config, sin contenido de los chats.',
          'Límite conocido: la [ficha de App Store](https://apps.apple.com/es/app/offline-llm-locally-ai-chat/id6783839112) exige iOS 26.0 o posterior, y la [página de modelos](https://www.getmurai.com/models) del desarrollador pide entre 4 GB y 8 GB de memoria según el modelo.',
          'Precaución: según los [términos](https://www.getmurai.com/terms), las respuestas pueden ser inexactas y no sustituyen el consejo médico, legal o financiero. Este análisis tampoco lo es.',
          'Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [Private Mind](/es/power-local-llm/private-mind-review) o [KernelAI](/es/power-local-llm/kernelai-review).',
          'Lo que añade esta página: los servicios de analítica y ajustes remotos, el requisito de iOS 26 y los tamaños de modelo en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mura.',
      },
      overview: {
        id: 'what-is-mura',
        title: '¿Qué es Mura?',
        content: [
          '**Mura es una app que descarga modelos de lenguaje abiertos y, según su desarrollador, los ejecuta en el teléfono para que las conversaciones nunca toquen un servidor.** La web cita Llama 3.2, Gemma 3, Qwen3, Phi-4 mini, Mistral 7B y SmolLM3, y la página de soporte añade DeepSeek R1.',
          'Se vende en [App Store](https://apps.apple.com/es/app/offline-llm-locally-ai-chat/id6783839112) con el largo título «Offline LLM - Locally AI Chat» y en [Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=es) como «Mura: Private Offline AI Chat», ambas de Pale Blue Software Ltd, y se describe en [getmurai.com](https://www.getmurai.com/). La web también anuncia Mura PA, un asistente personal alojado en la UE con lista de espera; este análisis cubre solo la app que corre en el teléfono.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Mura se instala desde App Store o Google Play; no se ofrece otra descarga.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Ficha de App Store](https://apps.apple.com/es/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            'Opción': 'Android',
            'Cómo conseguirla': '[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=es)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            'Opción': 'Lista de modelos',
            'Cómo conseguirla': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            'Opción': 'Precio en la App Store de España',
            'Cómo conseguirla': 'Gratis; sin cuenta ni suscripción según el desarrollador',
          },
        ],
        note: 'Versiones revisadas: 2.5 en App Store, con fecha del 19 de octubre de 2026 según la consulta a App Store, y 1.2 en Google Play, indicada como actualizada el 22 de diciembre de 2026. La última actualización original en el momento de la comprobación es la de Google Play del 22 de diciembre de 2026. La consulta a App Store muestra una clasificación de edad de 17+.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Mura exige iOS 26.0 o posterior en iPhone; la página de modelos del desarrollador pide entre 4 GB y 8 GB de memoria según el modelo.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'iOS 26.0 o posterior en iPhone y iPad; Android 7 o posterior según la web',
          },
          {
            Elemento: 'Modelos',
            'Qué dicen las fuentes': 'Descargas aparte desde Hugging Face; en iPhone de 0.73 GB (Llama 3.2 1B) a 5.18 GB (Gemma 4 E4B)',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': '4 GB para los modelos más pequeños, 8 GB para Qwen3 8B y Gemma 4 E4B en iPhone',
          },
          {
            Elemento: 'Almacenamiento',
            'Qué dicen las fuentes': 'La app (43.2 MB en App Store) más cada modelo descargado',
          },
          {
            Elemento: 'Opción Apple Intelligence',
            'Qué dicen las fuentes': 'Requiere un iPhone compatible con Apple Intelligence; sin descarga',
          },
          {
            Elemento: 'Idiomas de la app',
            'Qué dicen las fuentes': 'App Store indica inglés, francés, portugués y español; el idioma del chat depende del modelo',
          },
        ],
        note: 'No se publican cifras de velocidad, batería ni temperatura, así que el rendimiento en tu teléfono es desconocido.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de las fichas, las notas de versión o la web del desarrollador; nada se ha probado.**',
        ],
        items: [
          '**Catálogo de modelos.** Según la página de modelos, modelos de Qwen, Gemma, Llama, Phi, Mistral, SmolLM y DeepSeek R1, cada uno con tamaño de descarga, memoria necesaria y licencia; solo se recomiendan los que caben en tu teléfono.',
          '**Apple Intelligence.** En los iPhone compatibles, Mura puede usar el modelo integrado de Apple en el dispositivo, sin descarga.',
          '**Herramientas de chat de la versión 2.5.** Según las notas de versión: regenerar o editar un mensaje, instrucciones personalizadas, exportar un chat en Markdown, fórmulas bien representadas, un anillo de uso del contexto con controles de Top-p y longitud de contexto, estadísticas de velocidad de respuesta, lectura en voz alta y una barra lateral en iPad.',
          '**Fotos.** Según la ficha de Google Play y la página de modelos, algunos modelos, como Gemma 4, leen directamente las imágenes adjuntas; los modelos solo de texto recurren al reconocimiento de texto en el dispositivo.',
          '**Comprobación de descargas.** Según la ficha de Google Play, los modelos vienen de Hugging Face en una revisión fijada, cada archivo se verifica con SHA-256 y las descargas interrumpidas se reanudan.',
          '**Explore Hugging Face (experimental).** La versión 1.2 de Android añade la búsqueda y descarga de modelos de la comunidad, mostrando solo los que el teléfono puede ejecutar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, actualizada el 20 de junio de 2026, Mura no tiene cuenta, sincronización en la nube ni servidor para los chats, y tus consultas y respuestas se procesan en el dispositivo y nunca se usan para entrenar un modelo.**',
          'La misma política dice qué sí sale del teléfono: eventos de uso anónimos mediante Google Firebase Analytics y Mixpanel, como pantallas usadas, versión de la app, modelo del dispositivo y una región aproximada deducida de tu dirección IP; informes de fallos mediante Firebase Crashlytics; ajustes como el modelo recomendado mediante Firebase Remote Config; y descargas de modelos directamente desde Hugging Face, que ve tu dirección IP. Según ella, nada de esto incluye el contenido de los chats ni se vende ni se usa para publicidad. La sección de seguridad de los datos de Google Play indica que la app puede recopilar actividad en la app, información y rendimiento de la app, e identificadores de dispositivo u otros.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas con iPhone y iOS 26 que quieren una app de chat sin conexión y gratuita**, con un catálogo de modelos abiertos y sin cuenta.',
          '**Personas con Android que quieren una app gratuita similar** y aceptan que el catálogo y los números de versión difieren de los del iPhone.',
          '**Quien acepta analítica de uso anónima** pero quiere que el contenido de los chats se quede en el teléfono.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de las respuestas.** La propia ficha dice que los modelos pequeños en el dispositivo pueden equivocarse; aquí no se ejecutó ningún benchmark.',
          '**Afirmaciones de privacidad.** La ausencia de servidor y el alcance de la analítica no se comprobaron con el tráfico de red.',
          '**Velocidad y batería.** No se publican cifras para ningún teléfono.',
          '**Ubicación del desarrollador.** Los términos citan la ley y los tribunales de Chipre, pero no se encontró dirección de empresa ni enlace al código fuente en la web.',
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
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Cliente de chat local de código abierto para iOS y Android',
          },
          {
            App: '[Private Mind](/es/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App de chat sin conexión de código abierto con preguntas sobre documentos en el dispositivo',
          },
          {
            App: '[KernelAI](/es/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia principal': 'App de chat que descarga modelos abiertos y los ejecuta en el teléfono, con documentos y Atajos',
          },
          {
            App: '[Locally AI](/es/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, Mac',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia principal': 'Ejecuta modelos abiertos en iPhone, iPad y Mac mediante MLX',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha. Ninguna se probó frente a Mura.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Mura funciona sin internet?',
            a: 'Según el desarrollador, sí una vez descargado un modelo; solo hace falta conexión para la descarga única del modelo. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Mura envía mis chats a un servidor?',
            a: 'Según su política de privacidad, no: las consultas y respuestas se quedan en el dispositivo. La política sí menciona datos anónimos de uso y de fallos enviados a Google Firebase y Mixpanel, sin contenido de los chats. PromptQuorum no lo ha verificado.',
          },
          {
            q: '¿Mura es gratis?',
            a: 'Sí en la App Store de España: la ficha muestra «Gratis» y el desarrollador dice que no hay cuenta ni suscripción.',
          },
          {
            q: '¿Qué necesita Mura en un iPhone?',
            a: 'iOS 26.0 o posterior según la ficha de App Store, y memoria suficiente para el modelo elegido: de 4 GB a 8 GB según la página de modelos del desarrollador.',
          },
          {
            q: '¿Cuál es la última versión de Mura?',
            a: 'App Store muestra la versión 2.5 del 19 de octubre de 2026, y Google Play indica una actualización el 22 de diciembre de 2026 con notas de la versión 1.2. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Mura es una app gratuita para iPhone y Android que, según su desarrollador, ejecuta modelos de IA abiertos en el teléfono, sin cuenta ni servidores de chat. En contra, la app para iPhone exige iOS 26, los modelos son descargas aparte de hasta 5.18 GB, la política de privacidad cita analítica de Firebase y Mixpanel y Remote Config, no se encontró ni código fuente ni dirección de empresa, y ninguna de sus afirmaciones de privacidad o calidad se probó aquí. Prueba primero con un modelo pequeño y preguntas sin consecuencias, y decide si te vale una analítica de uso anónima.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Mura en App Store](https://apps.apple.com/es/app/offline-llm-locally-ai-chat/id6783839112) — versión 2.5, precio, requisitos y notas de versión, comprobados el 26 de diciembre de 2026.',
          '[Mura en Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=es) — descripción, seguridad de los datos y notas de la versión 1.2, comprobadas el 26 de diciembre de 2026.',
          '[Web de Mura](https://www.getmurai.com/) — resumen del producto y preguntas frecuentes, comprobados el 26 de diciembre de 2026.',
          '[Política de privacidad de Mura](https://www.getmurai.com/privacy) — actualizada el 20 de junio de 2026.',
          '[Términos de Mura](https://www.getmurai.com/terms) — actualizados el 20 de junio de 2026.',
          '[Página de modelos de Mura](https://www.getmurai.com/models) — tamaños de modelo y memoria necesaria.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat local de código abierto para iPhone y Android.',
          '[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión de código abierto para iPhone y Android.',
          '[Reseña de KernelAI](/es/power-local-llm/kernelai-review) — una app de chat que ejecuta modelos abiertos en el teléfono.',
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app de chat local para iPhone, iPad y Mac.',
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
    title: 'Avis Mura : la politique cite les outils Firebase et Mixpanel',
    seoTitle: 'Avis Mura : la politique cite Firebase et Mixpanel',
    intro: 'Mura est une appli gratuite pour iPhone et Android qui, selon son éditeur, exécute des modèles d’IA ouverts sur le téléphone, de sorte que les conversations ne le quittent pas. Cet avis s’appuie sur ses fiches App Store et Google Play, son site et sa politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Mura, appli d’IA hors ligne gratuite (iPhone, Android) : chats sur le téléphone selon l’éditeur, mais la politique cite des analyses. iOS 26 requis.',
    twitterDescription: 'Mura, appli d’IA hors ligne gratuite (iPhone, Android) : chats sur le téléphone selon l’éditeur, mais la politique cite des analyses. iOS 26 requis.',
    audience: 'Les propriétaires d’iPhone et d’Android qui veulent savoir ce que Mura exige, quels modèles d’IA locale elle propose, quelles données quittent le téléphone selon sa politique et quelles affirmations les sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Mura',
    targetKeywords: [
      'avis mura',
      'mura appli',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ia',
      'mura android ia',
      'mura politique de confidentialité',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura (version 2.5 sur l’App Store, mise à jour le 19 octobre 2026 ; fiche Google Play mise à jour le 22 décembre 2026) est une appli gratuite pour iPhone et Android qui exécute des modèles d’IA ouverts sur le téléphone ; selon sa politique de confidentialité, elle envoie aussi des données d’usage et de plantage anonymes à Google Firebase et à Mixpanel.** Tout ce qui est décrit ici est la déclaration de l’éditeur, car PromptQuorum n’a pas testé l’appli.',
    quickAnswerTop: {
      fr: {
        question: 'Mura garde-t-elle mes conversations sur le téléphone ?',
        answer: 'Selon sa politique de confidentialité, oui : les requêtes, conversations et réponses sont traitées sur l’appareil et jamais envoyées à l’éditeur ni à un serveur. La même politique mentionne des événements d’usage anonymes, des rapports de plantage et des réglages à distance via Google Firebase et Mixpanel, et les fichiers de modèles viennent de Hugging Face.',
        bullets: [
          'L’appli pour iPhone exige iOS 26 ou une version plus récente ; le site indique Android 7 ou plus récent.',
          'L’appli est légère (43,2 Mo sur l’App Store) et les modèles sont des téléchargements séparés, de 0,73 Go à 5,18 Go sur iPhone.',
          'Sur les iPhone compatibles, elle peut aussi utiliser le modèle intégré d’Apple sur l’appareil, sans rien télécharger.',
          'Elle est gratuite, sans compte ni abonnement, selon l’éditeur.',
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
        label: 'Avant d’installer Mura',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Mura ?',
        anchor: 'what-is-mura',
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
            text: 'Mura est une appli gratuite pour iPhone et Android qui, selon son éditeur, exécute des modèles d’IA ouverts sur le téléphone, sans compte ni serveur de chat.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’appli, téléchargez un modèle une fois et discutez hors ligne ; selon l’éditeur, seules des données d’usage et de plantage anonymes vont à des outils d’analyse tiers, jamais le contenu des conversations.',
          },
        ],
        items: [
          'Maintenance : la version 2.5 de l’App Store est datée du 19 octobre 2026, soit 68 jours avant cette vérification, et la fiche Google Play indique une mise à jour le 22 décembre 2026 ; l’alerte de 90 jours pour projet obsolète est donc désactivée.',
          'Modèles : les tailles du catalogue sur iPhone vont de 0,73 Go (Llama 3.2 1B) à 5,18 Go (Gemma 4 E4B), avec 4 à 8 Go de mémoire requis, selon la page des modèles de l’éditeur.',
          'Réseau : téléchargements de modèles depuis Hugging Face, plus Firebase Analytics, Crashlytics, Remote Config et Mixpanel, selon la politique de confidentialité.',
          'Éditeur : Pale Blue Software Ltd ; les conditions citent le droit et les tribunaux de Chypre, la politique ne donne pas d’adresse.',
          'Base : fiches des stores, site et politique, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Mura. Les affirmations sur la confidentialité, le fonctionnement hors ligne et la qualité des réponses sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Mura',
        content: '**La page d’accueil de Mura met en avant « il n’y a pas de serveur » ; lisez ce que la politique de confidentialité ajoute sur l’analyse et les réglages à distance, et vérifiez que votre iPhone fonctionne sous iOS 26.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : la [politique de confidentialité](https://www.getmurai.com/privacy) mentionne des événements d’usage anonymes via Google Firebase Analytics et Mixpanel, des rapports de plantage via Firebase Crashlytics et des réglages récupérés via Firebase Remote Config, sans contenu de conversation.',
          'Limite connue : la [fiche App Store](https://apps.apple.com/fr/app/offline-llm-locally-ai-chat/id6783839112) exige iOS 26.0 ou plus récent, et la [page des modèles](https://www.getmurai.com/models) de l’éditeur demande de 4 à 8 Go de mémoire selon le modèle.',
          'Prudence : selon les [conditions](https://www.getmurai.com/terms), les réponses peuvent être inexactes et ne remplacent pas un avis médical, juridique ou financier. Cet avis n’en est pas un non plus.',
          'Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [Private Mind](/fr/power-local-llm/private-mind-review) ou [KernelAI](/fr/power-local-llm/kernelai-review).',
          'Ce que cette page apporte : les services d’analyse et de réglages à distance, l’exigence d’iOS 26 et les tailles de modèles au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mura.',
      },
      overview: {
        id: 'what-is-mura',
        title: 'Qu’est-ce que Mura ?',
        content: [
          '**Mura est une appli qui télécharge des modèles de langage ouverts et, selon son éditeur, les exécute sur le téléphone, de sorte que les conversations ne touchent jamais un serveur.** Le site cite Llama 3.2, Gemma 3, Qwen3, Phi-4 mini, Mistral 7B et SmolLM3, et la page d’assistance ajoute DeepSeek R1.',
          'Elle est proposée sur l’[App Store](https://apps.apple.com/fr/app/offline-llm-locally-ai-chat/id6783839112) sous le long titre « Offline LLM - Locally AI Chat » et sur [Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=fr) sous « Mura: Private Offline AI Chat », toutes deux par Pale Blue Software Ltd, et décrite sur [getmurai.com](https://www.getmurai.com/). Le site promeut aussi Mura PA, un assistant personnel hébergé dans l’UE avec liste d’attente ; cet avis ne couvre que l’appli sur le téléphone.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Mura s’installe depuis l’App Store ou Google Play ; aucun autre téléchargement n’est proposé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/fr/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            Option: 'Android',
            'Comment l’obtenir': '[Fiche Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=fr)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            Option: 'Liste des modèles',
            'Comment l’obtenir': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            Option: 'Prix sur l’App Store français',
            'Comment l’obtenir': 'Gratuit (« Gratuit ») ; sans compte ni abonnement selon l’éditeur',
          },
        ],
        note: 'Versions examinées : 2.5 sur l’App Store, datée du 19 octobre 2026 d’après la requête App Store, et 1.2 sur Google Play, indiquée comme mise à jour le 22 décembre 2026. La dernière mise à jour en amont au moment de la vérification est celle de Google Play du 22 décembre 2026. La requête App Store indique une limite d’âge de 17 ans.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Mura exige iOS 26.0 ou plus récent sur iPhone ; la page des modèles de l’éditeur demande de 4 à 8 Go de mémoire selon le modèle.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'iOS 26.0 ou plus récent sur iPhone et iPad ; Android 7 ou plus récent selon le site',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Téléchargements séparés depuis Hugging Face ; sur iPhone de 0,73 Go (Llama 3.2 1B) à 5,18 Go (Gemma 4 E4B)',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': '4 Go pour les plus petits modèles, 8 Go pour Qwen3 8B et Gemma 4 E4B sur iPhone',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'L’appli (43,2 Mo sur l’App Store) plus chaque modèle téléchargé',
          },
          {
            'Élément': 'Option Apple Intelligence',
            'Ce que disent les sources': 'Exige un iPhone compatible Apple Intelligence ; aucun téléchargement',
          },
          {
            'Élément': 'Langues de l’appli',
            'Ce que disent les sources': 'L’App Store liste l’anglais, le français, le portugais et l’espagnol ; la langue du chat dépend du modèle',
          },
        ],
        note: 'Aucune donnée de vitesse, de batterie ou de température n’est publiée : les performances sur votre téléphone sont inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient des fiches, des notes de version ou du site de l’éditeur ; rien n’a été testé.**',
        ],
        items: [
          '**Catalogue de modèles.** Selon la page des modèles, des modèles Qwen, Gemma, Llama, Phi, Mistral, SmolLM et DeepSeek R1, chacun avec taille de téléchargement, besoin en mémoire et licence ; seuls les modèles adaptés à votre téléphone sont recommandés.',
          '**Apple Intelligence.** Sur les iPhone compatibles, Mura peut utiliser le modèle intégré d’Apple sur l’appareil, sans téléchargement.',
          '**Outils de chat de la version 2.5.** Selon les notes de version : régénérer ou modifier un message, instructions personnalisées, export d’une conversation en Markdown, formules correctement affichées, un anneau d’usage du contexte avec réglages Top-p et longueur de contexte, statistiques de vitesse des réponses, lecture à voix haute et barre latérale sur iPad.',
          '**Photos.** Selon la fiche Google Play et la page des modèles, certains modèles, comme Gemma 4, lisent directement les images jointes ; les modèles texte seul se rabattent sur la reconnaissance de texte sur l’appareil.',
          '**Contrôle des téléchargements.** Selon la fiche Google Play, les modèles viennent de Hugging Face à une révision figée, chaque fichier est vérifié par SHA-256 et les téléchargements interrompus reprennent.',
          '**Explore Hugging Face (expérimental).** La version Android 1.2 ajoute la recherche et le téléchargement de modèles communautaires, en n’affichant que ceux que le téléphone peut exécuter.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, mise à jour le 20 juin 2026, Mura n’a ni compte, ni synchronisation cloud, ni serveur pour les conversations, et vos requêtes et réponses sont traitées sur l’appareil et jamais utilisées pour entraîner un modèle.**',
          'La même politique indique ce qui quitte pourtant le téléphone : des événements d’usage anonymes via Google Firebase Analytics et Mixpanel, dont les écrans utilisés, la version de l’appli, le modèle d’appareil et une région approximative déduite de votre adresse IP ; des rapports de plantage via Firebase Crashlytics ; des réglages comme le modèle recommandé via Firebase Remote Config ; et les téléchargements de modèles directement depuis Hugging Face, qui voit votre adresse IP. Rien de cela ne contiendrait de contenu de conversation, et rien ne serait vendu ni utilisé pour la publicité. La section sur la sécurité des données de Google Play indique que l’appli peut collecter l’activité dans l’appli, les informations et performances de l’appli, et des identifiants d’appareil ou autres.',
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
          '**Les propriétaires d’iPhone sous iOS 26 qui veulent une appli de chat hors ligne gratuite**, avec un catalogue de modèles ouverts et sans compte.',
          '**Les propriétaires d’Android qui veulent une appli gratuite similaire** et acceptent que le catalogue et les numéros de version diffèrent de ceux de l’iPhone.',
          '**Les personnes à l’aise avec une analyse d’usage anonyme**, mais qui veulent que le contenu des conversations reste sur le téléphone.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des réponses.** La fiche elle-même dit que de petits modèles sur l’appareil peuvent se tromper ; aucun benchmark n’a été exécuté ici.',
          '**Déclarations de confidentialité.** L’absence de serveur et l’étendue de l’analyse n’ont pas été vérifiées sur le trafic réseau.',
          '**Vitesse et batterie.** Aucune donnée n’est publiée pour aucun téléphone.',
          '**Localisation de l’éditeur.** Les conditions citent le droit et les tribunaux de Chypre, mais aucune adresse d’entreprise ni aucun lien vers le code source n’a été trouvé sur le site.',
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
            Appli: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Client de chat local open source pour iOS et Android',
          },
          {
            Appli: '[Private Mind](/fr/power-local-llm/private-mind-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Appli de chat hors ligne open source avec questions sur documents sur l’appareil',
          },
          {
            Appli: '[KernelAI](/fr/power-local-llm/kernelai-review)',
            Plateformes: 'iPhone, iPad, Android',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence principale': 'Appli de chat qui télécharge des modèles ouverts et les exécute sur le téléphone, avec documents et Raccourcis',
          },
          {
            Appli: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            Plateformes: 'iPhone, Mac',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence principale': 'Exécute des modèles ouverts sur iPhone, iPad et Mac via MLX',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre fiche. Aucune n’a été testée face à Mura.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Mura fonctionne-t-elle sans internet ?',
            a: 'Selon l’éditeur, oui une fois un modèle téléchargé ; une connexion n’est nécessaire que pour le téléchargement unique du modèle. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Mura envoie-t-elle mes conversations à un serveur ?',
            a: 'Selon sa politique de confidentialité, non : requêtes et réponses restent sur l’appareil. La politique mentionne toutefois des données d’usage et de plantage anonymes envoyées à Google Firebase et à Mixpanel, sans contenu de conversation. PromptQuorum ne l’a pas vérifié.',
          },
          {
            q: 'Mura est-elle gratuite ?',
            a: 'Oui sur l’App Store français : la fiche affiche « Gratuit », et l’éditeur indique qu’il n’y a ni compte ni abonnement.',
          },
          {
            q: 'Que faut-il pour Mura sur iPhone ?',
            a: 'iOS 26.0 ou plus récent d’après la fiche App Store, et assez de mémoire pour le modèle choisi : de 4 à 8 Go selon la page des modèles de l’éditeur.',
          },
          {
            q: 'Quelle est la dernière version de Mura ?',
            a: 'L’App Store affiche la version 2.5 du 19 octobre 2026, et Google Play indique une mise à jour le 22 décembre 2026 avec des notes de version 1.2. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mura est une appli gratuite pour iPhone et Android qui, selon son éditeur, exécute des modèles d’IA ouverts sur le téléphone, sans compte ni serveur de chat. En contrepartie, l’appli pour iPhone exige iOS 26, les modèles sont des téléchargements séparés pouvant atteindre 5,18 Go, la politique de confidentialité cite les analyses Firebase et Mixpanel ainsi que Remote Config, ni code source ni adresse d’entreprise n’ont été trouvés, et aucune de ses affirmations sur la confidentialité ou la qualité n’a été testée ici. Essayez d’abord avec un petit modèle sur des questions sans enjeu, et décidez si une analyse d’usage anonyme vous convient.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mura sur l’App Store](https://apps.apple.com/fr/app/offline-llm-locally-ai-chat/id6783839112) — version 2.5, prix, prérequis et notes de version, vérifiés le 26 décembre 2026.',
          '[Mura sur Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=fr) — description, sécurité des données et notes de la version 1.2, vérifiées le 26 décembre 2026.',
          '[Site de Mura](https://www.getmurai.com/) — présentation du produit et FAQ, vérifiés le 26 décembre 2026.',
          '[Politique de confidentialité de Mura](https://www.getmurai.com/privacy) — mise à jour le 20 juin 2026.',
          '[Conditions de Mura](https://www.getmurai.com/terms) — mises à jour le 20 juin 2026.',
          '[Page des modèles de Mura](https://www.getmurai.com/models) — tailles des modèles et besoins en mémoire.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat local open source pour iPhone et Android.',
          '[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une appli de chat hors ligne open source pour iPhone et Android.',
          '[Avis KernelAI](/fr/power-local-llm/kernelai-review) — une appli de chat qui exécute des modèles ouverts sur le téléphone.',
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une appli de chat locale pour iPhone, iPad et Mac.',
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
    title: 'Muraレビュー：ポリシーにFirebaseとMixpanelの解析',
    seoTitle: 'Muraレビュー：解析ツールと要iOS 26の確認点',
    intro: 'Muraは、メーカーによればオープンなAIモデルをスマートフォン上で動かし、チャットが端末の外に出ないとされる無料のiPhone／Androidアプリです。このレビューは、2026年12月26日に確認したApp StoreとGoogle Playの掲載ページ、公式サイト、プライバシーポリシーに基づきます。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Muraは無料のiPhone／Android向けオフラインAIチャットアプリ。メーカーはチャットが端末内にとどまると説明しますが、ポリシーには利用解析も記載。iOS 26が必要です。',
    twitterDescription: 'Muraは無料のiPhone／Android向けオフラインAIチャットアプリ。メーカーはチャットが端末内にとどまると説明しますが、ポリシーには利用解析も記載。iOS 26が必要です。',
    audience: 'Muraに必要な環境、提供されるローカルAIモデル、ポリシー上で端末の外に出るデータ、情報源で確認できない主張を知りたいiPhone・Androidユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Muraレビュー',
    targetKeywords: [
      'mura レビュー',
      'mura アプリ',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ai',
      'mura android ai',
      'mura プライバシーポリシー',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura（App Storeはバージョン2.5で2026年10月19日更新、Google Playの掲載は2026年12月22日更新）は、オープンなAIモデルを端末上で動かす無料のiPhone／Androidアプリです。プライバシーポリシーによれば、匿名の利用データとクラッシュデータをGoogle FirebaseとMixpanelにも送ります。** ここに書く動作はすべてメーカーの説明です。PromptQuorumはアプリを試していません。',
    quickAnswerTop: {
      ja: {
        question: 'Muraはチャットを端末内にとどめますか？',
        answer: 'プライバシーポリシーによれば、はい。プロンプト、会話、返信は端末上で処理され、メーカーやサーバーには送られません。同じポリシーは、Google FirebaseとMixpanelを通じた匿名の利用イベント、クラッシュレポート、リモート設定にも触れており、モデルファイルはHugging Faceから取得します。',
        bullets: [
          'iPhone版はiOS 26以降が必要で、Androidは公式サイトによればAndroid 7以降です。',
          'アプリ自体は小さく（App Storeで43.2 MB）、モデルは別ダウンロードで、iPhoneでは0.73 GBから5.18 GBです。',
          '対応するiPhoneでは、ダウンロード不要でAppleの端末内蔵モデルも使えます。',
          'メーカーによれば、アカウントもサブスクリプションも不要の無料アプリです。',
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
        label: 'Muraを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Muraとは？',
        anchor: 'what-is-mura',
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
            text: 'Muraは、メーカーによればオープンなAIモデルを端末上で動かす無料のiPhone／Androidアプリで、アカウントもチャット用サーバーもありません。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れてモデルを1回ダウンロードすれば、オフラインでチャットできます。メーカーによれば、第三者の解析ツールに送られるのは匿名の利用・クラッシュデータだけで、チャットの内容は含まれません。',
          },
        ],
        items: [
          '更新状況：App Storeのバージョン2.5は2026年10月19日付で、今回の確認の68日前です。Google Playの掲載は2026年12月22日の更新を示しており、90日間の「停滞」警告は出していません。',
          'モデル：iPhoneのカタログのダウンロードサイズは0.73 GB（Llama 3.2 1B）から5.18 GB（Gemma 4 E4B）まで、必要メモリは4 GBから8 GBです（メーカーのモデル一覧による）。',
          '通信：Hugging Faceからのモデルダウンロードに加え、Firebase Analytics、Crashlytics、Remote Config、Mixpanelを使います（プライバシーポリシーによる）。',
          'メーカー：Pale Blue Software Ltd。利用規約はキプロスの法律と裁判所を指定していますが、ポリシーに住所はありません。',
          '根拠：ストア掲載ページ、公式サイト、ポリシーを2026年12月26日に確認。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはMuraをインストール、実行、測定していません。プライバシー、オフライン動作、回答品質に関する記述はメーカー自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Muraを入れる前に',
        content: '**Muraのトップページは「サーバーはありません」と打ち出しています。プライバシーポリシーが解析とリモート設定について何を付け加えているかを読み、お使いのiPhoneがiOS 26で動くか確認してください。**',
        items: [
          'トップページが前面に出していない点：[プライバシーポリシー](https://www.getmurai.com/privacy)には、Google Firebase AnalyticsとMixpanelによる匿名の利用イベント、Firebase Crashlyticsによるクラッシュレポート、Firebase Remote Configから取得する設定が記載されています。いずれもチャット内容は含まないとされています。',
          '既知の制約：[App Storeの掲載ページ](https://apps.apple.com/jp/app/offline-llm-locally-ai-chat/id6783839112)はiOS 26.0以降を要求し、メーカーの[モデル一覧](https://www.getmurai.com/models)はモデルごとに4 GBから8 GBのメモリを求めています。',
          '注意：[利用規約](https://www.getmurai.com/terms)によれば、回答は不正確なことがあり、医療・法律・金融の助言の代わりにはなりません。このレビューも助言ではありません。',
          '代替：[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Private Mind](/ja/power-local-llm/private-mind-review)、[KernelAI](/ja/power-local-llm/kernelai-review)。',
          'このページの補足：解析・リモート設定サービス、iOS 26の要件、モデルサイズを1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはMuraをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-mura',
        title: 'Muraとは？',
        content: [
          '**Muraは、オープンな言語モデルをダウンロードし、メーカーによればスマートフォン上で動かすアプリで、会話がサーバーに触れることはないとされています。** 公式サイトにはLlama 3.2、Gemma 3、Qwen3、Phi-4 mini、Mistral 7B、SmolLM3が並び、サポートページにはDeepSeek R1も載っています。',
          '[App Store](https://apps.apple.com/jp/app/offline-llm-locally-ai-chat/id6783839112)では長いタイトル「Offline LLM - Locally AI Chat」、[Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ja)では「Mura: Private Offline AI Chat」として、どちらもPale Blue Software Ltdが提供し、[getmurai.com](https://www.getmurai.com/)で紹介されています。サイトにはEU内でホストされる個人アシスタント「Mura PA」（順番待ち登録）の案内もありますが、このレビューは端末上で動くアプリだけを扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**MuraはApp StoreまたはGoogle Playからインストールします。ほかのダウンロード方法はありません。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'iPhone・iPad',
            '入手先': '[App Storeの掲載ページ](https://apps.apple.com/jp/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            '方法': 'Android',
            '入手先': '[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ja)',
          },
          {
            '方法': '公式サイト',
            '入手先': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            '方法': 'モデル一覧',
            '入手先': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            '方法': '日本のApp Storeでの料金',
            '入手先': '無料（App Storeでは「無料」と表示）、メーカーによればアカウント・サブスクリプションなし',
          },
        ],
        note: '確認したバージョン：App Storeは2.5（App Store照会で2026年10月19日付）、Google Playは1.2で2026年12月22日更新と表示。確認時点の最新のアップストリーム更新は、2026年12月22日のGoogle Playのものです。App Store照会の年齢区分は17+です。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**MuraはiPhoneでiOS 26.0以降が必要で、メーカーのモデル一覧はモデルに応じて4 GBから8 GBのメモリを求めています。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記述': 'iPhone・iPadはiOS 26.0以降、Androidは公式サイトによればAndroid 7以降',
          },
          {
            '項目': 'モデル',
            '情報源の記述': 'Hugging Faceから別途ダウンロード。iPhoneでは0.73 GB（Llama 3.2 1B）から5.18 GB（Gemma 4 E4B）',
          },
          {
            '項目': 'メモリ',
            '情報源の記述': 'iPhoneでは最小モデルで4 GB、Qwen3 8BとGemma 4 E4Bで8 GB',
          },
          {
            '項目': 'ストレージ',
            '情報源の記述': 'アプリ本体（App Storeで43.2 MB）と、ダウンロードした各モデル',
          },
          {
            '項目': 'Apple Intelligenceの選択肢',
            '情報源の記述': 'Apple Intelligence対応のiPhoneが必要。ダウンロード不要',
          },
          {
            '項目': 'アプリの対応言語',
            '情報源の記述': 'App Storeの掲載は英語、フランス語、ポルトガル語、スペイン語で、日本語は掲載なし。チャットの言語はモデルに左右されます',
          },
        ],
        note: '速度、バッテリー、温度の数値は公開されていないため、お使いの端末での性能は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてストア掲載ページ、リリースノート、メーカーの公式サイトによるもので、テストはしていません。**',
        ],
        items: [
          '**モデルカタログ。** モデル一覧によれば、Qwen、Gemma、Llama、Phi、Mistral、SmolLM、DeepSeek R1のモデルがあり、それぞれダウンロードサイズ、必要メモリ、ライセンスが示され、端末に合うモデルだけが推奨されます。',
          '**Apple Intelligence。** 対応iPhoneでは、ダウンロードなしでAppleの端末内蔵モデルを使えます。',
          '**バージョン2.5のチャット機能。** リリースノートによれば、返信の再生成とメッセージの編集、カスタム指示、チャットのMarkdown書き出し、数式の正しい表示、Top-pとコンテキスト長の設定を備えたコンテキスト使用量リング、返信速度の統計、読み上げ、iPadのサイドバーです。',
          '**写真。** Google Playの掲載ページとモデル一覧によれば、Gemma 4など一部のモデルは添付画像を直接読み取り、テキスト専用モデルでは端末内の文字認識に切り替わります。',
          '**ダウンロードの検証。** Google Playの掲載ページによれば、モデルはHugging Faceから固定リビジョンで取得され、各ファイルはSHA-256で検証され、中断したダウンロードは再開されます。',
          '**Explore Hugging Face（試験的）。** Android版1.2では、コミュニティモデルの検索とダウンロードが加わり、端末で動かせるものだけが表示されます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年6月20日更新のプライバシーポリシーによれば、Muraにはアカウント、クラウド同期、チャット用サーバーがなく、プロンプトと返信は端末上で処理され、モデルの学習に使われることもありません。**',
          '同じポリシーは、端末から出るデータも挙げています。Google Firebase AnalyticsとMixpanelによる匿名の利用イベント（利用した画面、アプリのバージョン、端末モデル、IPアドレスから推定する大まかな地域など）、Firebase Crashlyticsによるクラッシュレポート、Firebase Remote Configによる推奨モデルなどの設定、そしてIPアドレスが見えるHugging Faceからの直接のモデルダウンロードです。これらにチャット内容は含まれず、販売や広告利用もしないとされています。Google Playのデータ セーフティの項目には、アプリのアクティビティ、アプリの情報とパフォーマンス、デバイスまたはその他のIDを収集する可能性があると書かれています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはメーカーの説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iOS 26のiPhoneで、無料のオフラインチャットアプリを使いたい人。** オープンモデルのカタログがあり、アカウントは不要です。',
          '**似た無料アプリを使いたいAndroidユーザー。** Androidのカタログとバージョン番号はiPhone版と異なる点を承知している人。',
          '**匿名の利用解析は許容できるが、チャット内容は端末にとどめたい人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**回答品質。** 掲載ページ自身が、端末上の小さなモデルは誤ることがあると述べています。ここではベンチマークを実行していません。',
          '**プライバシーの記述。** サーバーがないという主張と解析の範囲は、ネットワーク通信で確認していません。',
          '**速度とバッテリー。** どの端末についても数値は公開されていません。',
          '**メーカーの所在地。** 利用規約はキプロスの法律と裁判所を挙げていますが、会社の住所もソースコードへのリンクもサイトで見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応プラットフォーム',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '対応プラットフォーム': 'iPhone、Android',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'iOSとAndroid向けのオープンソースのローカルチャットクライアント',
          },
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            '対応プラットフォーム': 'iPhone、Android',
            '料金／ライセンス': '無料／MIT',
            '主な違い': '端末内で文書への質問ができるオープンソースのオフラインチャットアプリ',
          },
          {
            'アプリ': '[KernelAI](/ja/power-local-llm/kernelai-review)',
            '対応プラットフォーム': 'iPhone、iPad、Android',
            '料金／ライセンス': '無料／クローズドソース',
            '主な違い': 'オープンモデルをダウンロードして端末上で動かすチャットアプリ。文書とショートカットに対応',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            '対応プラットフォーム': 'iPhone、Mac',
            '料金／ライセンス': '無料／クローズドソース',
            '主な違い': 'MLXでiPhone、iPad、Macにオープンモデルを動かす',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの料金、ライセンス、対応プラットフォームは各自の掲載ページで確認してください。いずれもMuraとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Muraはインターネットなしで使えますか？',
            a: 'メーカーによれば、モデルをダウンロードした後は使えます。接続が必要なのは1回限りのモデルダウンロードだけです。PromptQuorumは確認していません。',
          },
          {
            q: 'Muraはチャットをサーバーに送りますか？',
            a: 'プライバシーポリシーによれば送りません。プロンプトと返信は端末にとどまります。ただしポリシーには、チャット内容を含まない匿名の利用・クラッシュデータをGoogle FirebaseとMixpanelに送ると記載されています。PromptQuorumは確認していません。',
          },
          {
            q: 'Muraは無料ですか？',
            a: 'はい。日本のApp Storeの掲載ページは「無料」と表示しており、メーカーによればアカウントもサブスクリプションもありません。',
          },
          {
            q: 'iPhoneでMuraを使うには何が必要ですか？',
            a: 'App Storeの掲載ページによればiOS 26.0以降、そして選んだモデルに足りるメモリです。メーカーのモデル一覧では4 GBから8 GBです。',
          },
          {
            q: 'Muraの最新バージョンは？',
            a: 'App Storeはバージョン2.5（2026年10月19日付）を表示し、Google Playは2026年12月22日の更新とバージョン1.2のリリースノートを表示しています。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Muraは、メーカーによればオープンなAIモデルを端末上で動かす無料のiPhone／Androidアプリで、アカウントもチャット用サーバーもありません。一方で、iPhone版はiOS 26が必要で、モデルは最大5.18 GBの別ダウンロード、プライバシーポリシーにはFirebaseとMixpanelの解析とRemote Configが記載され、ソースコードも会社の住所も見つからず、プライバシーや品質に関する主張はここでは検証していません。まず小さなモデルで重要でない質問から試し、匿名の利用解析を許容できるか判断してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのMura](https://apps.apple.com/jp/app/offline-llm-locally-ai-chat/id6783839112) — バージョン2.5、料金、要件、リリースノート。2026年12月26日に確認。',
          '[Google PlayのMura](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ja) — 説明、データ セーフティ、バージョン1.2の更新内容。2026年12月26日に確認。',
          '[Mura公式サイト](https://www.getmurai.com/) — 製品概要とFAQ。2026年12月26日に確認。',
          '[Muraのプライバシーポリシー](https://www.getmurai.com/privacy) — 2026年6月20日更新。',
          '[Muraの利用規約](https://www.getmurai.com/terms) — 2026年6月20日更新。',
          '[Muraのモデル一覧](https://www.getmurai.com/models) — モデルサイズと必要メモリ。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iPhoneとAndroid向けのオープンソースのローカルチャットクライアント。',
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhoneとAndroid向けのオープンソースのオフラインチャットアプリ。',
          '[KernelAIレビュー](/ja/power-local-llm/kernelai-review) — オープンモデルを端末上で動かすチャットアプリ。',
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — iPhone、iPad、Mac向けのローカルチャットアプリ。',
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
    title: 'Mura, análise: a política cita análises do Firebase e do Mixpanel',
    seoTitle: 'Mura, análise: política cita Firebase e Mixpanel',
    intro: 'O Mura é um app gratuito para iPhone e Android que, segundo o desenvolvedor, executa modelos de IA abertos no celular para que as conversas não saiam dele. Esta análise reflete as páginas da App Store e do Google Play, o site e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'Mura, app de IA offline grátis para iPhone e Android: chats no celular segundo o desenvolvedor, mas a política cita análises de uso. Exige iOS 26.',
    twitterDescription: 'Mura, app de IA offline grátis para iPhone e Android: chats no celular segundo o desenvolvedor, mas a política cita análises de uso. Exige iOS 26.',
    audience: 'Donos de iPhone e Android que querem saber o que o Mura exige, quais modelos de IA local ele oferece, que dados saem do celular segundo a política e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Mura',
    targetKeywords: [
      'mura análise',
      'mura app',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ia',
      'mura android ia',
      'mura política de privacidade',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**O Mura (versão 2.5 na App Store, atualizada em 19 de outubro de 2026; página do Google Play atualizada em 22 de dezembro de 2026) é um app gratuito para iPhone e Android que executa modelos de IA abertos no celular; segundo a política de privacidade, ele também envia dados anônimos de uso e de falhas ao Google Firebase e ao Mixpanel.** Tudo o que é descrito aqui é a afirmação do desenvolvedor, porque a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'O Mura mantém minhas conversas no celular?',
        answer: 'Segundo a política de privacidade, sim: mensagens, conversas e respostas são processadas no aparelho e nunca enviadas ao desenvolvedor nem a um servidor. A mesma política cita eventos de uso anônimos, relatórios de falhas e configurações remotas pelo Google Firebase e pelo Mixpanel, e os arquivos dos modelos vêm do Hugging Face.',
        bullets: [
          'O app para iPhone exige iOS 26 ou posterior; o site indica Android 7 ou posterior.',
          'O app é pequeno (43.2 MB na App Store) e os modelos são downloads separados, de 0.73 GB a 5.18 GB no iPhone.',
          'Em iPhones compatíveis, ele também pode usar o modelo integrado da Apple no aparelho, sem baixar nada.',
          'É gratuito, sem conta nem assinatura, segundo o desenvolvedor.',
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
        label: 'Antes de instalar o Mura',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Mura?',
        anchor: 'what-is-mura',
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
            text: 'O Mura é um app gratuito para iPhone e Android que, segundo o desenvolvedor, executa modelos de IA abertos no celular, sem conta e sem servidores de chat.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, baixa um modelo uma vez e conversa offline; segundo o desenvolvedor, só dados anônimos de uso e de falhas vão para ferramentas de análise de terceiros, nunca o conteúdo das conversas.',
          },
        ],
        items: [
          'Manutenção: a versão 2.5 da App Store tem data de 19 de outubro de 2026, 68 dias antes desta verificação, e a página do Google Play indica atualização em 22 de dezembro de 2026; por isso o alerta de 90 dias de projeto parado está desligado.',
          'Modelos: os tamanhos do catálogo no iPhone vão de 0.73 GB (Llama 3.2 1B) a 5.18 GB (Gemma 4 E4B), com 4 GB a 8 GB de memória exigidos, segundo a página de modelos do desenvolvedor.',
          'Rede: downloads de modelos do Hugging Face, mais Firebase Analytics, Crashlytics, Remote Config e Mixpanel, segundo a política de privacidade.',
          'Desenvolvedor: Pale Blue Software Ltd; os termos citam a lei e os tribunais de Chipre, e a política não informa endereço.',
          'Base: páginas das lojas, site e política, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Mura. As afirmações sobre privacidade, uso offline e qualidade das respostas são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Mura',
        content: '**A página inicial do Mura destaca que “não há servidor”; leia o que a política de privacidade acrescenta sobre análise de uso e configurações remotas, e confira se o seu iPhone roda o iOS 26.**',
        items: [
          'O que a página inicial não destaca: a [política de privacidade](https://www.getmurai.com/privacy) lista eventos de uso anônimos pelo Google Firebase Analytics e pelo Mixpanel, relatórios de falhas pelo Firebase Crashlytics e configurações buscadas no Firebase Remote Config, sem conteúdo das conversas.',
          'Limite conhecido: a [página da App Store](https://apps.apple.com/br/app/offline-llm-locally-ai-chat/id6783839112) exige iOS 26.0 ou posterior, e a [página de modelos](https://www.getmurai.com/models) do desenvolvedor pede de 4 GB a 8 GB de memória conforme o modelo.',
          'Cuidado: segundo os [termos](https://www.getmurai.com/terms), as respostas podem ser imprecisas e não substituem aconselhamento médico, jurídico ou financeiro. Esta análise também não é aconselhamento.',
          'Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [Private Mind](/pt/power-local-llm/private-mind-review) ou [KernelAI](/pt/power-local-llm/kernelai-review).',
          'O que esta página acrescenta: os serviços de análise e de configuração remota, o requisito do iOS 26 e os tamanhos dos modelos em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Mura.',
      },
      overview: {
        id: 'what-is-mura',
        title: 'O que é o Mura?',
        content: [
          '**O Mura é um app que baixa modelos de linguagem abertos e, segundo o desenvolvedor, os executa no celular para que as conversas nunca toquem um servidor.** O site cita Llama 3.2, Gemma 3, Qwen3, Phi-4 mini, Mistral 7B e SmolLM3, e a página de suporte acrescenta o DeepSeek R1.',
          'Ele é vendido na [App Store](https://apps.apple.com/br/app/offline-llm-locally-ai-chat/id6783839112) com o título longo “Offline LLM - Locally AI Chat” e no [Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=pt-BR) como “Mura: Private Offline AI Chat”, ambos da Pale Blue Software Ltd, e descrito em [getmurai.com](https://www.getmurai.com/). O site também anuncia o Mura PA, um assistente pessoal hospedado na UE com lista de espera; esta análise cobre só o app que roda no celular.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Mura é instalado pela App Store ou pelo Google Play; não há outro download.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Página da App Store](https://apps.apple.com/br/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            'Opção': 'Android',
            'Como obter': '[Página do Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=pt-BR)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            'Opção': 'Lista de modelos',
            'Como obter': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            'Opção': 'Preço na App Store do Brasil',
            'Como obter': 'Grátis; sem conta nem assinatura segundo o desenvolvedor',
          },
        ],
        note: 'Versões analisadas: 2.5 na App Store, com data de 19 de outubro de 2026 segundo a consulta à App Store, e 1.2 no Google Play, listada como atualizada em 22 de dezembro de 2026. A atualização mais recente do projeto na hora da verificação é a do Google Play, de 22 de dezembro de 2026. A consulta à App Store mostra classificação etária 17+.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Mura exige iOS 26.0 ou posterior no iPhone; a página de modelos do desenvolvedor pede de 4 GB a 8 GB de memória conforme o modelo.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'iOS 26.0 ou posterior no iPhone e no iPad; Android 7 ou posterior segundo o site',
          },
          {
            Item: 'Modelos',
            'O que as fontes dizem': 'Downloads separados do Hugging Face; no iPhone de 0.73 GB (Llama 3.2 1B) a 5.18 GB (Gemma 4 E4B)',
          },
          {
            Item: 'Memória',
            'O que as fontes dizem': '4 GB para os menores modelos, 8 GB para Qwen3 8B e Gemma 4 E4B no iPhone',
          },
          {
            Item: 'Armazenamento',
            'O que as fontes dizem': 'O app (43.2 MB na App Store) mais cada modelo baixado',
          },
          {
            Item: 'Opção Apple Intelligence',
            'O que as fontes dizem': 'Exige um iPhone compatível com Apple Intelligence; sem download',
          },
          {
            Item: 'Idiomas do app',
            'O que as fontes dizem': 'A App Store lista inglês, francês, português e espanhol; o idioma do chat depende do modelo',
          },
        ],
        note: 'Não há números publicados de velocidade, bateria ou temperatura, então o desempenho no seu celular é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem das páginas das lojas, das notas de versão ou do site do desenvolvedor; nada foi testado.**',
        ],
        items: [
          '**Catálogo de modelos.** Segundo a página de modelos, modelos Qwen, Gemma, Llama, Phi, Mistral, SmolLM e DeepSeek R1, cada um com tamanho do download, memória necessária e licença; só os que cabem no seu celular são recomendados.',
          '**Apple Intelligence.** Em iPhones compatíveis, o Mura pode usar o modelo integrado da Apple no aparelho, sem download.',
          '**Ferramentas de chat da versão 2.5.** Segundo as notas de versão: regenerar ou editar uma mensagem, instruções personalizadas, exportar um chat em Markdown, fórmulas exibidas corretamente, um anel de uso do contexto com controles de Top-p e tamanho do contexto, estatísticas de velocidade das respostas, leitura em voz alta e uma barra lateral no iPad.',
          '**Fotos.** Segundo a página do Google Play e a página de modelos, alguns modelos, como o Gemma 4, leem diretamente as imagens anexadas; modelos só de texto recorrem ao reconhecimento de texto no aparelho.',
          '**Verificação dos downloads.** Segundo a página do Google Play, os modelos vêm do Hugging Face em uma revisão fixa, cada arquivo é verificado por SHA-256 e downloads interrompidos são retomados.',
          '**Explore Hugging Face (experimental).** A versão 1.2 do Android acrescenta a busca e o download de modelos da comunidade, mostrando só os que o celular consegue executar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, atualizada em 20 de junho de 2026, o Mura não tem conta, sincronização na nuvem nem servidor para as conversas, e suas mensagens e respostas são processadas no aparelho e nunca usadas para treinar um modelo.**',
          'A mesma política diz o que sai do celular: eventos de uso anônimos pelo Google Firebase Analytics e pelo Mixpanel, como telas usadas, versão do app, modelo do aparelho e uma região aproximada deduzida do seu endereço IP; relatórios de falhas pelo Firebase Crashlytics; configurações como o modelo recomendado pelo Firebase Remote Config; e downloads de modelos direto do Hugging Face, que vê o seu endereço IP. Segundo ela, nada disso inclui o conteúdo das conversas, e nada é vendido ou usado para publicidade. A seção de segurança dos dados do Google Play diz que o app pode coletar atividade no app, informações e desempenho do app e identificadores de dispositivo ou outros.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone com iOS 26 que querem um app de chat offline gratuito**, com catálogo de modelos abertos e sem conta.',
          '**Donos de Android que querem um app gratuito parecido** e aceitam que o catálogo e os números de versão sejam diferentes dos do iPhone.',
          '**Quem aceita análise de uso anônima** mas quer que o conteúdo das conversas fique no celular.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade das respostas.** A própria página diz que modelos pequenos no aparelho podem errar; nenhum benchmark foi executado aqui.',
          '**Afirmações de privacidade.** A ausência de servidor e o alcance da análise de uso não foram conferidos no tráfego de rede.',
          '**Velocidade e bateria.** Nenhum número é publicado para nenhum celular.',
          '**Localização do desenvolvedor.** Os termos citam a lei e os tribunais de Chipre, mas não se encontrou endereço de empresa nem link para o código-fonte no site.',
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
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Cliente de chat local de código aberto para iOS e Android',
          },
          {
            App: '[Private Mind](/pt/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de chat offline de código aberto com perguntas sobre documentos no aparelho',
          },
          {
            App: '[KernelAI](/pt/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Preço / licença': 'Grátis / código fechado',
            'Principal diferença': 'App de chat que baixa modelos abertos e os executa no celular, com documentos e Atalhos',
          },
          {
            App: '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            Plataformas: 'iPhone, Mac',
            'Preço / licença': 'Grátis / código fechado',
            'Principal diferença': 'Executa modelos abertos no iPhone, iPad e Mac via MLX',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página. Nenhum foi testado contra o Mura.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Mura funciona sem internet?',
            a: 'Segundo o desenvolvedor, sim depois de baixar um modelo; só é preciso conexão para o download único do modelo. A PromptQuorum não testou isso.',
          },
          {
            q: 'O Mura envia minhas conversas a um servidor?',
            a: 'Segundo a política de privacidade, não: mensagens e respostas ficam no aparelho. A política cita, porém, dados anônimos de uso e de falhas enviados ao Google Firebase e ao Mixpanel, sem conteúdo das conversas. A PromptQuorum não verificou isso.',
          },
          {
            q: 'O Mura é gratuito?',
            a: 'Sim na App Store do Brasil: a página mostra “Grátis”, e o desenvolvedor diz que não há conta nem assinatura.',
          },
          {
            q: 'O que o Mura exige no iPhone?',
            a: 'iOS 26.0 ou posterior segundo a página da App Store, e memória suficiente para o modelo escolhido: de 4 GB a 8 GB segundo a página de modelos do desenvolvedor.',
          },
          {
            q: 'Qual é a versão mais recente do Mura?',
            a: 'A App Store mostra a versão 2.5 de 19 de outubro de 2026, e o Google Play indica uma atualização em 22 de dezembro de 2026 com notas da versão 1.2. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Mura é um app gratuito para iPhone e Android que, segundo o desenvolvedor, executa modelos de IA abertos no celular, sem conta e sem servidores de chat. Em contrapartida, o app para iPhone exige iOS 26, os modelos são downloads separados de até 5.18 GB, a política de privacidade cita análises do Firebase e do Mixpanel e o Remote Config, não se encontrou código-fonte nem endereço de empresa, e nenhuma afirmação de privacidade ou qualidade foi testada aqui. Experimente primeiro com um modelo pequeno e perguntas sem consequência, e decida se uma análise de uso anônima é aceitável para você.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Mura na App Store](https://apps.apple.com/br/app/offline-llm-locally-ai-chat/id6783839112) — versão 2.5, preço, requisitos e notas de versão, verificados em 26 de dezembro de 2026.',
          '[Mura no Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=pt-BR) — descrição, segurança dos dados e notas da versão 1.2, verificadas em 26 de dezembro de 2026.',
          '[Site do Mura](https://www.getmurai.com/) — resumo do produto e perguntas frequentes, verificados em 26 de dezembro de 2026.',
          '[Política de privacidade do Mura](https://www.getmurai.com/privacy) — atualizada em 20 de junho de 2026.',
          '[Termos do Mura](https://www.getmurai.com/terms) — atualizados em 20 de junho de 2026.',
          '[Página de modelos do Mura](https://www.getmurai.com/models) — tamanhos dos modelos e memória necessária.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat local de código aberto para iPhone e Android.',
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline de código aberto para iPhone e Android.',
          '[Análise do KernelAI](/pt/power-local-llm/kernelai-review) — um app de chat que executa modelos abertos no celular.',
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app de chat local para iPhone, iPad e Mac.',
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
    title: 'مراجعة Mura: السياسة تذكر تحليلات Firebase وMixpanel',
    seoTitle: 'مراجعة Mura: السياسة تذكر تحليلات Firebase وMixpanel',
    intro: 'Mura تطبيق مجاني لـ iPhone وAndroid يشغّل، بحسب مطوّره، نماذج ذكاء اصطناعي مفتوحة على الهاتف فلا تغادره المحادثات. تعكس هذه المراجعة صفحتَي App Store وGoogle Play والموقع الرسمي وسياسة الخصوصية التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Mura تطبيق دردشة مجاني دون إنترنت لـ iPhone وAndroid: يقول المطوّر إن المحادثات تبقى على الهاتف، لكن سياسته تذكر تحليلات. يتطلب iOS 26.',
    twitterDescription: 'Mura تطبيق دردشة مجاني دون إنترنت لـ iPhone وAndroid: يقول المطوّر إن المحادثات تبقى على الهاتف، لكن سياسته تذكر تحليلات. يتطلب iOS 26.',
    audience: 'مستخدمو iPhone وAndroid الذين يريدون معرفة ما يحتاجه Mura، وما نماذج الذكاء الاصطناعي المحلي التي يقدمها، وما البيانات التي تغادر الهاتف بحسب سياسته، وما الادعاءات التي تتركها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Mura',
    targetKeywords: [
      'مراجعة mura',
      'تطبيق mura',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ai',
      'mura android ai',
      'سياسة خصوصية mura',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura (إصدار App Store 2.5 المحدَّث في 19 أكتوبر 2026، وصفحة Google Play المحدَّثة في 22 ديسمبر 2026) تطبيق مجاني لـ iPhone وAndroid يشغّل نماذج ذكاء اصطناعي مفتوحة على الهاتف، وبحسب سياسة الخصوصية يرسل أيضًا بيانات استخدام وأعطال مجهولة إلى Google Firebase وMixpanel.** كل ما يُوصف هنا هو كلام المطوّر نفسه، لأن PromptQuorum لم تختبر التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي Mura محادثاتي على الهاتف؟',
        answer: 'بحسب سياسة الخصوصية، نعم: تُعالَج الأسئلة والمحادثات والردود على الجهاز ولا تُرسل إلى المطوّر ولا إلى أي خادم. وتذكر السياسة نفسها أحداث استخدام مجهولة وتقارير أعطال وإعدادات عن بُعد عبر Google Firebase وMixpanel، وتأتي ملفات النماذج من Hugging Face.',
        bullets: [
          'يتطلب تطبيق iPhone نظام iOS 26 أو أحدث؛ ويذكر الموقع Android 7 أو أحدث.',
          'التطبيق صغير (43.2 MB على App Store) والنماذج تنزيلات منفصلة، من 0.73 GB إلى 5.18 GB على iPhone.',
          'على أجهزة iPhone المدعومة يمكنه أيضًا استخدام نموذج Apple المدمج على الجهاز دون أي تنزيل.',
          'هو مجاني بلا حساب ولا اشتراك، بحسب المطوّر.',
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
        label: 'قبل تثبيت Mura',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Mura؟',
        anchor: 'what-is-mura',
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
            text: 'Mura تطبيق مجاني لـ iPhone وAndroid يشغّل، بحسب مطوّره، نماذج ذكاء اصطناعي مفتوحة على الهاتف دون حساب ودون خوادم للمحادثات.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتنزّل نموذجًا مرة واحدة وتدردش دون إنترنت؛ وبحسب المطوّر لا تذهب إلى أدوات تحليل خارجية إلا بيانات استخدام وأعطال مجهولة، ولا يشمل ذلك محتوى المحادثات أبدًا.',
          },
        ],
        items: [
          'الصيانة: إصدار App Store 2.5 مؤرَّخ 19 أكتوبر 2026، أي قبل 68 يومًا من هذا الفحص، وتذكر صفحة Google Play تحديثًا في 22 ديسمبر 2026، لذا فتحذير الـ90 يومًا من توقف المشروع غير مفعّل.',
          'النماذج: تتراوح أحجام التنزيل في الكتالوج على iPhone من 0.73 GB (Llama 3.2 1B) إلى 5.18 GB (Gemma 4 E4B)، مع ذاكرة مطلوبة بين 4 GB و8 GB، بحسب صفحة النماذج لدى المطوّر.',
          'الشبكة: تنزيلات النماذج من Hugging Face، إضافةً إلى Firebase Analytics وCrashlytics وRemote Config وMixpanel، بحسب سياسة الخصوصية.',
          'المطوّر: Pale Blue Software Ltd؛ تذكر الشروط قانون قبرص ومحاكمها، ولا تعطي سياسة الخصوصية عنوانًا.',
          'الأساس: صفحات المتجرين والموقع والسياسة، قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Mura ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن الخصوصية والعمل دون إنترنت وجودة الردود هو كلام المطوّر نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Mura',
        content: '**تبرز الصفحة الرئيسية لـ Mura عبارة «لا يوجد خادم»؛ فاقرأ ما تضيفه سياسة الخصوصية عن التحليلات والإعدادات عن بُعد، وتأكد أن iPhone لديك يعمل بنظام iOS 26.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تذكر [سياسة الخصوصية](https://www.getmurai.com/privacy) أحداث استخدام مجهولة عبر Google Firebase Analytics وMixpanel، وتقارير أعطال عبر Firebase Crashlytics، وإعدادات تُجلب من Firebase Remote Config، ولا يتضمن أيٌّ منها محتوى المحادثات.',
          'حدّ معروف: تتطلب [صفحة App Store](https://apps.apple.com/sa/app/offline-llm-locally-ai-chat/id6783839112) نظام iOS 26.0 أو أحدث، وتطلب [صفحة النماذج](https://www.getmurai.com/models) لدى المطوّر ما بين 4 GB و8 GB من ذاكرة الهاتف لكل نموذج.',
          'احترس: بحسب [الشروط](https://www.getmurai.com/terms) قد تكون الإجابات غير دقيقة ولا تغني عن استشارة طبية أو قانونية أو مالية. وهذه المراجعة ليست استشارة أيضًا.',
          'البدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private Mind](/ar/power-local-llm/private-mind-review) أو [KernelAI](/ar/power-local-llm/kernelai-review).',
          'ما تضيفه هذه الصفحة: خدمات التحليلات والإعدادات عن بُعد، ومتطلب iOS 26، وأحجام النماذج في مكان واحد.',
        ],
        note: 'قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Mura ولم تختبره.',
      },
      overview: {
        id: 'what-is-mura',
        title: 'ما هو Mura؟',
        content: [
          '**Mura تطبيق ينزّل نماذج لغوية مفتوحة ويشغّلها، بحسب مطوّره، على الهاتف فلا تلمس المحادثات أي خادم.** يذكر الموقع Llama 3.2 وGemma 3 وQwen3 وPhi-4 mini وMistral 7B وSmolLM3، وتضيف صفحة الدعم DeepSeek R1.',
          'يُباع على [App Store](https://apps.apple.com/sa/app/offline-llm-locally-ai-chat/id6783839112) بالعنوان الطويل «Offline LLM - Locally AI Chat» وعلى [Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ar) باسم «Mura: Private Offline AI Chat»، وكلاهما من Pale Blue Software Ltd، ويُعرَّف به في [getmurai.com](https://www.getmurai.com/). ويروّج الموقع أيضًا لـ Mura PA، وهو مساعد شخصي مستضاف في الاتحاد الأوروبي بقائمة انتظار؛ وتغطي هذه المراجعة التطبيق الذي يعمل على الهاتف فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Mura من App Store أو Google Play؛ ولا يُعرض تنزيل آخر.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[صفحة App Store](https://apps.apple.com/sa/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            'الخيار': 'Android',
            'كيف تحصل عليه': '[صفحة Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ar)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            'الخيار': 'قائمة النماذج',
            'كيف تحصل عليه': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            'الخيار': 'السعر على App Store السعودي',
            'كيف تحصل عليه': 'مجاني؛ بلا حساب ولا اشتراك بحسب المطوّر',
          },
        ],
        note: 'الإصداران المفحوصان: 2.5 على App Store بتاريخ 19 أكتوبر 2026 بحسب استعلام App Store، و1.2 على Google Play المذكور كمحدَّث في 22 ديسمبر 2026. وآخر تحديث من المصدر وقت الفحص هو تحديث Google Play في 22 ديسمبر 2026. ويُظهر استعلام App Store تصنيفًا عمريًا 17+.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يتطلب Mura نظام iOS 26.0 أو أحدث على iPhone؛ وتطلب صفحة النماذج لدى المطوّر ما بين 4 GB و8 GB من الذاكرة بحسب النموذج.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 26.0 أو أحدث على iPhone وiPad؛ وAndroid 7 أو أحدث بحسب الموقع',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'تنزيلات منفصلة من Hugging Face؛ على iPhone من 0.73 GB (Llama 3.2 1B) إلى 5.18 GB (Gemma 4 E4B)',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': '4 GB لأصغر النماذج، و8 GB لـ Qwen3 8B وGemma 4 E4B على iPhone',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'التطبيق (43.2 MB على App Store) إضافةً إلى كل نموذج تنزّله',
          },
          {
            'البند': 'خيار Apple Intelligence',
            'ما تقوله المصادر': 'يتطلب iPhone يدعم Apple Intelligence؛ دون تنزيل',
          },
          {
            'البند': 'لغات التطبيق',
            'ما تقوله المصادر': 'يذكر App Store الإنجليزية والفرنسية والبرتغالية والإسبانية؛ ولغة المحادثة تعتمد على النموذج',
          },
        ],
        note: 'لا تُنشر أرقام للسرعة أو البطارية أو الحرارة، لذا فالأداء على هاتفك غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحات المتجرين أو ملاحظات الإصدار أو موقع المطوّر؛ ولم يُختبر أيٌّ منه.**',
        ],
        items: [
          '**كتالوج النماذج.** بحسب صفحة النماذج: نماذج Qwen وGemma وLlama وPhi وMistral وSmolLM وDeepSeek R1، لكل منها حجم التنزيل والذاكرة المطلوبة والترخيص، ولا يُوصى إلا بالنماذج التي تناسب هاتفك.',
          '**Apple Intelligence.** على أجهزة iPhone المدعومة يمكن لـ Mura استخدام نموذج Apple المدمج على الجهاز دون تنزيل.',
          '**أدوات الدردشة في الإصدار 2.5.** بحسب ملاحظات الإصدار: إعادة توليد الرد أو تعديل رسالة، وتعليمات مخصصة، وتصدير المحادثة بصيغة Markdown، وعرض صحيح للمعادلات، وحلقة تبيّن استهلاك السياق مع عناصر تحكم Top-p وطول السياق، وإحصاءات سرعة الرد، والقراءة بصوت عالٍ، وشريط جانبي على iPad.',
          '**الصور.** بحسب صفحة Google Play وصفحة النماذج، تقرأ بعض النماذج مثل Gemma 4 الصور المرفقة مباشرة؛ أما النماذج النصية فقط فتلجأ إلى التعرف على النص على الجهاز.',
          '**التحقق من التنزيلات.** بحسب صفحة Google Play، تأتي النماذج من Hugging Face بمراجعة ثابتة ويُتحقق من كل ملف عبر SHA-256 وتُستأنف التنزيلات المقطوعة.',
          '**Explore Hugging Face (تجريبي).** يضيف إصدار Android 1.2 البحث عن نماذج المجتمع وتنزيلها، مع عرض ما يستطيع الهاتف تشغيله فقط.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية المحدَّثة في 20 يونيو 2026، لا يملك Mura حسابًا ولا مزامنة سحابية ولا خادمًا للمحادثات، وتُعالَج أسئلتك وردودك على الجهاز ولا تُستخدم لتدريب أي نموذج.**',
          'وتبيّن السياسة نفسها ما يغادر الهاتف فعلًا: أحداث استخدام مجهولة عبر Google Firebase Analytics وMixpanel، منها الشاشات المستخدمة وإصدار التطبيق وطراز الجهاز ومنطقة تقريبية تُستنتج من عنوان IP؛ وتقارير أعطال عبر Firebase Crashlytics؛ وإعدادات مثل النموذج الموصى به عبر Firebase Remote Config؛ وتنزيلات النماذج مباشرة من Hugging Face الذي يرى عنوان IP الخاص بك. وتقول إن شيئًا من ذلك لا يتضمن محتوى المحادثات ولا يُباع ولا يُستخدم للإعلانات. ويذكر قسم أمان البيانات في Google Play أن التطبيق قد يجمع نشاط التطبيق ومعلومات التطبيق وأداءه ومعرّفات الجهاز أو معرّفات أخرى.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. ولم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو iPhone بنظام iOS 26 الذين يريدون تطبيق دردشة مجانيًا دون إنترنت**، مع كتالوج نماذج مفتوحة وبلا حساب.',
          '**مستخدمو Android الذين يريدون تطبيقًا مجانيًا مشابهًا** ويتقبلون أن يختلف الكتالوج وأرقام الإصدارات عن نسخة iPhone.',
          '**من يتقبلون تحليلات الاستخدام المجهولة** لكنهم يريدون بقاء محتوى المحادثات على الهاتف.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الردود.** تقول الصفحة نفسها إن النماذج الصغيرة على الجهاز قد تخطئ؛ ولم يُجرَ هنا أي اختبار أداء.',
          '**ادعاءات الخصوصية.** لم يُتحقق من غياب الخادم ونطاق التحليلات عبر حركة الشبكة.',
          '**السرعة والبطارية.** لا تُنشر أرقام لأي هاتف.',
          '**موقع المطوّر.** تذكر الشروط قانون قبرص ومحاكمها، لكن لم يُعثر على عنوان شركة ولا على رابط للشيفرة المصدرية في الموقع.',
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
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل دردشة محلي مفتوح المصدر لنظامي iOS وAndroid',
          },
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق دردشة مفتوح المصدر دون إنترنت مع أسئلة عن المستندات على الجهاز',
          },
          {
            'التطبيق': '[KernelAI](/ar/power-local-llm/kernelai-review)',
            'المنصات': 'iPhone وiPad وAndroid',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة ينزّل نماذج مفتوحة ويشغّلها على الهاتف مع المستندات والاختصارات',
          },
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'iPhone وMac',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'يشغّل نماذج مفتوحة على iPhone وiPad وMac عبر MLX',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. ولم يُختبر أيٌّ منها مقابل Mura.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Mura دون إنترنت؟',
            a: 'بحسب المطوّر نعم بعد تنزيل نموذج؛ ولا يلزم الاتصال إلا لتنزيل النموذج مرة واحدة. ولم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'هل يرسل Mura محادثاتي إلى خادم؟',
            a: 'بحسب سياسة الخصوصية لا: تبقى الأسئلة والردود على الجهاز. لكن السياسة تذكر بيانات استخدام وأعطال مجهولة تُرسل إلى Google Firebase وMixpanel دون محتوى المحادثات. ولم تتحقق PromptQuorum من ذلك.',
          },
          {
            q: 'هل Mura مجاني؟',
            a: 'نعم على App Store السعودي: تعرض الصفحة «Free»، ويقول المطوّر إنه لا حساب ولا اشتراك.',
          },
          {
            q: 'ماذا يحتاج Mura على iPhone؟',
            a: 'iOS 26.0 أو أحدث بحسب صفحة App Store، وذاكرة تكفي للنموذج المختار: من 4 GB إلى 8 GB بحسب صفحة النماذج لدى المطوّر.',
          },
          {
            q: 'ما أحدث إصدار من Mura؟',
            a: 'يعرض App Store الإصدار 2.5 بتاريخ 19 أكتوبر 2026، وتذكر Google Play تحديثًا في 22 ديسمبر 2026 مع ملاحظات الإصدار 1.2. فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Mura تطبيق مجاني لـ iPhone وAndroid يشغّل، بحسب مطوّره، نماذج ذكاء اصطناعي مفتوحة على الهاتف دون حساب ودون خوادم للمحادثات. في المقابل يتطلب تطبيق iPhone نظام iOS 26، والنماذج تنزيلات منفصلة تصل إلى 5.18 GB، وتذكر سياسة الخصوصية تحليلات Firebase وMixpanel وRemote Config، ولم يُعثر على شيفرة مصدرية ولا عنوان شركة، ولم يُختبر هنا أي من ادعاءات الخصوصية أو الجودة. جرّبه أولًا بنموذج صغير وأسئلة غير حرجة، وقرّر هل تقبل تحليلات الاستخدام المجهولة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Mura على App Store](https://apps.apple.com/sa/app/offline-llm-locally-ai-chat/id6783839112) — الإصدار 2.5 والسعر والمتطلبات وملاحظات الإصدار، فُحصت في 26 ديسمبر 2026.',
          '[Mura على Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ar) — الوصف وقسم أمان البيانات وملاحظات الإصدار 1.2، فُحصت في 26 ديسمبر 2026.',
          '[موقع Mura](https://www.getmurai.com/) — ملخص المنتج والأسئلة الشائعة، فُحص في 26 ديسمبر 2026.',
          '[سياسة خصوصية Mura](https://www.getmurai.com/privacy) — محدَّثة في 20 يونيو 2026.',
          '[شروط Mura](https://www.getmurai.com/terms) — محدَّثة في 20 يونيو 2026.',
          '[صفحة نماذج Mura](https://www.getmurai.com/models) — أحجام النماذج والذاكرة المطلوبة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة محلي مفتوح المصدر لـ iPhone وAndroid.',
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مفتوح المصدر دون إنترنت لـ iPhone وAndroid.',
          '[مراجعة KernelAI](/ar/power-local-llm/kernelai-review) — تطبيق دردشة يشغّل نماذج مفتوحة على الهاتف.',
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق دردشة محلي لـ iPhone وiPad وMac.',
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
    title: 'Mura评测：隐私政策列出Firebase和Mixpanel统计',
    seoTitle: 'Mura评测：政策列出Firebase与Mixpanel统计',
    intro: 'Mura是一款免费的iPhone和安卓应用，据开发者称，它在手机上运行开源AI模型，聊天内容不会离开手机。本评测依据2026年12月26日查阅的App Store与Google Play页面、官网和隐私政策；PromptQuorum没有安装或运行过它。',
    metaDescription: 'Mura是免费的iPhone和安卓离线AI聊天应用，开发者称聊天内容留在手机上，但隐私政策也列出了使用统计。iPhone版需要iOS 26，模型需另行下载。',
    twitterDescription: 'Mura是免费的iPhone和安卓离线AI聊天应用，开发者称聊天内容留在手机上，但隐私政策也列出了使用统计。iPhone版需要iOS 26，模型需另行下载。',
    audience: '想了解Mura需要什么、提供哪些本地AI模型、隐私政策说哪些数据会离开手机，以及哪些说法来源尚未证实的iPhone和安卓用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mura评测',
    targetKeywords: [
      'mura 评测',
      'mura 应用',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ai',
      'mura android ai',
      'mura 隐私政策',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura（App Store版本2.5，2026年10月19日更新；Google Play页面显示2026年12月22日更新）是一款在手机上运行开源AI模型的免费iPhone和安卓应用；据隐私政策，它还会向Google Firebase和Mixpanel发送匿名的使用和崩溃数据。** 这里描述的所有行为都是开发者的说法，因为PromptQuorum没有测试过这款应用。',
    quickAnswerTop: {
      zh: {
        question: 'Mura会把我的聊天留在手机上吗？',
        answer: '据其隐私政策，会：提示词、对话和回复都在设备上处理，从不发送给开发者或任何服务器。同一份政策也提到通过Google Firebase和Mixpanel收集匿名使用事件、崩溃报告和远程设置，模型文件则来自Hugging Face。',
        bullets: [
          'iPhone版需要iOS 26或更高版本；官网称安卓需要Android 7或更高版本。',
          '应用本身很小（App Store上为43.2 MB），模型需单独下载，在iPhone上从0.73 GB到5.18 GB。',
          '在受支持的iPhone上，它还能使用苹果内置的设备端模型，无需下载。',
          '据开发者称，它免费，无需账号或订阅。',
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
        label: '安装Mura之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Mura是什么？',
        anchor: 'what-is-mura',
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
            text: 'Mura是一款免费的iPhone和安卓应用，据开发者称，它在手机上运行开源AI模型，无需账号，也没有聊天服务器。',
          },
          {
            type: 'plain-terms',
            text: '安装应用、下载一次模型后即可离线聊天；据开发者称，只有匿名的使用和崩溃数据会发送给第三方统计工具，从不包含聊天内容。',
          },
        ],
        items: [
          '维护情况：App Store版本2.5的日期是2026年10月19日，距本次核查68天，Google Play页面显示2026年12月22日有更新，因此未显示90天的停止维护警告。',
          '模型：iPhone上的模型目录下载大小从0.73 GB（Llama 3.2 1B）到5.18 GB（Gemma 4 E4B），需要4 GB至8 GB内存（据开发者的模型页面）。',
          '网络：从Hugging Face下载模型，并使用Firebase Analytics、Crashlytics、Remote Config和Mixpanel（据隐私政策）。',
          '开发者：Pale Blue Software Ltd；条款指定适用塞浦路斯法律和法院，隐私政策未给出地址。',
          '依据：应用商店页面、官网和隐私政策，2026年12月26日查阅，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum没有安装、运行或测量Mura。下文关于隐私、离线使用和回答质量的说法均来自开发者本人。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装Mura之前',
        content: '**Mura首页强调“没有服务器”；请先读一读隐私政策对统计和远程设置的补充说明，并确认你的iPhone能运行iOS 26。**',
        items: [
          '首页没有突出的内容：[隐私政策](https://www.getmurai.com/privacy)列出了通过Google Firebase Analytics和Mixpanel收集的匿名使用事件、通过Firebase Crashlytics收集的崩溃报告，以及从Firebase Remote Config获取的设置，均不含聊天内容。',
          '已知限制：[App Store页面](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112)要求iOS 26.0或更高版本，开发者的[模型页面](https://www.getmurai.com/models)要求每个模型4 GB至8 GB的手机内存。',
          '注意：据[条款](https://www.getmurai.com/terms)，回答可能不准确，不能替代医疗、法律或财务建议。本评测同样不构成建议。',
          '替代方案：[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Private Mind](/zh/power-local-llm/private-mind-review)或[KernelAI](/zh/power-local-llm/kernelai-review)。',
          '本页补充的内容：统计与远程设置服务、iOS 26要求和模型大小，集中在一处。',
        ],
        note: '2026年12月26日查阅；PromptQuorum没有安装或测试Mura。',
      },
      overview: {
        id: 'what-is-mura',
        title: 'Mura是什么？',
        content: [
          '**Mura是一款下载开源语言模型的手机应用，据开发者称，它在手机上运行这些模型，对话从不接触服务器。** 官网列出Llama 3.2、Gemma 3、Qwen3、Phi-4 mini、Mistral 7B和SmolLM3，支持页面还提到DeepSeek R1。',
          '它在[App Store](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112)上的标题很长，是“Offline LLM - Locally AI Chat”，在[Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=zh-CN)上是“Mura: Private Offline AI Chat”，均由Pale Blue Software Ltd发布，并在[getmurai.com](https://www.getmurai.com/)上介绍。官网还宣传了Mura PA，这是一款托管在欧盟、可排队等候的个人助理；本评测只涉及在手机上运行的应用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mura通过App Store或Google Play安装；没有其他下载方式。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'iPhone和iPad',
            '获取途径': '[App Store页面](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            '方式': '安卓',
            '获取途径': '[Google Play页面](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=zh-CN)',
          },
          {
            '方式': '官网',
            '获取途径': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            '方式': '模型列表',
            '获取途径': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            '方式': '美国App Store价格',
            '获取途径': '免费；据开发者称无需账号或订阅',
          },
        ],
        note: '核查的版本：App Store为2.5，据App Store查询日期为2026年10月19日；Google Play为1.2，显示2026年12月22日更新。核查时最新的上游更新是2026年12月22日的Google Play更新。App Store查询显示年龄分级为17+。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Mura在iPhone上需要iOS 26.0或更高版本；开发者的模型页面按模型要求4 GB至8 GB内存。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'iPhone和iPad需要iOS 26.0或更高版本；官网称安卓需要Android 7或更高版本',
          },
          {
            '项目': '模型',
            '来源的说法': '从Hugging Face单独下载；iPhone上为0.73 GB（Llama 3.2 1B）至5.18 GB（Gemma 4 E4B）',
          },
          {
            '项目': '内存',
            '来源的说法': 'iPhone上最小的模型需要4 GB，Qwen3 8B和Gemma 4 E4B需要8 GB',
          },
          {
            '项目': '存储空间',
            '来源的说法': '应用本身（App Store上43.2 MB）加上每个下载的模型',
          },
          {
            '项目': 'Apple Intelligence选项',
            '来源的说法': '需要支持Apple Intelligence的iPhone；无需下载',
          },
          {
            '项目': '应用语言',
            '来源的说法': 'App Store列出英语、法语、葡萄牙语和西班牙语；聊天语言取决于模型',
          },
        ],
        note: '没有公布速度、电池或温度数据，因此在你的手机上的表现未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自商店页面、更新说明或开发者官网；均未经测试。**',
        ],
        items: [
          '**模型目录。** 据模型页面，有Qwen、Gemma、Llama、Phi、Mistral、SmolLM和DeepSeek R1模型，每个都标明下载大小、内存需求和许可证，只推荐适合你手机的模型。',
          '**Apple Intelligence。** 在受支持的iPhone上，Mura可以使用苹果内置的设备端模型，无需下载。',
          '**2.5版的聊天工具。** 据更新说明：重新生成或编辑消息、自定义指令、将聊天导出为Markdown、公式正确渲染、带Top-p和上下文长度设置的上下文用量环、回复速度统计、朗读以及iPad侧边栏。',
          '**照片。** 据Google Play页面和模型页面，部分模型（如Gemma 4）可直接读取附加的图片；纯文本模型则退回到设备端文字识别。',
          '**下载校验。** 据Google Play页面，模型从Hugging Face按固定版本获取，每个文件都经SHA-256校验，中断的下载可续传。',
          '**Explore Hugging Face（实验性）。** 安卓版本1.2新增查找和下载社区模型的功能，只显示手机能运行的模型。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据2026年6月20日更新的隐私政策，Mura没有账号、云同步和聊天服务器，你的提示词和回复在设备上处理，也不会用于训练模型。**',
          '同一份政策也说明了哪些数据会离开手机：通过Google Firebase Analytics和Mixpanel收集的匿名使用事件，包括使用过的页面、应用版本、设备型号和根据IP地址推断的大致地区；通过Firebase Crashlytics收集的崩溃报告；通过Firebase Remote Config获取的推荐模型等设置；以及直接从Hugging Face下载模型，对方能看到你的IP地址。据称这些都不含聊天内容，也不出售或用于广告。Google Play的数据安全部分称，应用可能收集应用活动、应用信息和性能，以及设备或其他ID。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用iOS 26的iPhone用户，想要一款免费的离线聊天应用**，带有开源模型目录且无需账号。',
          '**想要类似免费应用的安卓用户**，并接受安卓的模型目录和版本号与iPhone版不同。',
          '**能接受匿名使用统计、但希望聊天内容留在手机上的人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答质量。** 页面本身就说设备上的小模型可能出错；这里没有运行基准测试。',
          '**隐私说法。** “没有服务器”的说法和统计的范围没有对照网络流量验证。',
          '**速度和电池。** 没有为任何手机公布数据。',
          '**开发者所在地。** 条款指定塞浦路斯法律和法院，但官网上没有找到公司地址或源代码链接。',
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
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、安卓',
            '价格／许可证': '免费／MIT',
            '主要区别': '面向iOS和安卓的开源本地聊天客户端',
          },
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iPhone、安卓',
            '价格／许可证': '免费／MIT',
            '主要区别': '开源离线聊天应用，可在设备上对文档提问',
          },
          {
            '应用': '[KernelAI](/zh/power-local-llm/kernelai-review)',
            '平台': 'iPhone、iPad、安卓',
            '价格／许可证': '免费／闭源',
            '主要区别': '下载开源模型并在手机上运行的聊天应用，支持文档和快捷指令',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone、Mac',
            '价格／许可证': '免费／闭源',
            '主要区别': '通过MLX在iPhone、iPad和Mac上运行开源模型',
          },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面上确认当前价格、许可证和平台。没有一款与Mura做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Mura不联网也能用吗？',
            a: '据开发者称，下载模型后可以；只有一次性的模型下载需要联网。PromptQuorum没有测试过。',
          },
          {
            q: 'Mura会把我的聊天发送到服务器吗？',
            a: '据隐私政策不会：提示词和回复留在设备上。但政策确实提到向Google Firebase和Mixpanel发送匿名的使用和崩溃数据，不含聊天内容。PromptQuorum没有验证。',
          },
          {
            q: 'Mura免费吗？',
            a: '是的。美国App Store页面显示“Free”，开发者称没有账号或订阅。',
          },
          {
            q: '在iPhone上使用Mura需要什么？',
            a: '据App Store页面需要iOS 26.0或更高版本，并有足够的内存运行所选模型：据开发者的模型页面为4 GB至8 GB。',
          },
          {
            q: 'Mura的最新版本是什么？',
            a: 'App Store显示版本2.5，日期为2026年10月19日；Google Play显示2026年12月22日有更新，并附有1.2版的更新说明。2026年12月26日核查。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Mura是一款免费的iPhone和安卓应用，据开发者称，它在手机上运行开源AI模型，无需账号，也没有聊天服务器。但iPhone版需要iOS 26，模型需单独下载且最大达5.18 GB，隐私政策列出了Firebase和Mixpanel统计以及Remote Config，没有找到源代码或公司地址，其隐私和质量方面的说法在此均未测试。建议先用小模型回答不重要的问题，并自行判断是否接受匿名使用统计。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store上的Mura](https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112) — 版本2.5、价格、要求和更新说明，2026年12月26日核查。',
          '[Google Play上的Mura](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=zh-CN) — 说明、数据安全部分和1.2版更新说明，2026年12月26日核查。',
          '[Mura官网](https://www.getmurai.com/) — 产品简介和常见问题，2026年12月26日核查。',
          '[Mura隐私政策](https://www.getmurai.com/privacy) — 2026年6月20日更新。',
          '[Mura条款](https://www.getmurai.com/terms) — 2026年6月20日更新。',
          '[Mura模型页面](https://www.getmurai.com/models) — 模型大小和内存需求。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review) — 面向iPhone和安卓的开源本地聊天客户端。',
          '[Private Mind评测](/zh/power-local-llm/private-mind-review) — 面向iPhone和安卓的开源离线聊天应用。',
          '[KernelAI评测](/zh/power-local-llm/kernelai-review) — 在手机上运行开源模型的聊天应用。',
          '[Locally AI评测](/zh/power-local-llm/locally-ai-review) — 面向iPhone、iPad和Mac的本地聊天应用。',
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
    title: 'Mura 리뷰: 정책에 Firebase·Mixpanel 분석 명시',
    seoTitle: 'Mura 리뷰: 분석 도구와 iOS 26 요건 확인',
    intro: 'Mura는 제작사에 따르면 오픈 AI 모델을 휴대폰에서 직접 실행해 대화가 기기 밖으로 나가지 않는다는 무료 iPhone·Android 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store·Google Play 페이지, 공식 웹사이트, 개인정보 처리방침에 근거하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Mura는 무료 iPhone·Android 오프라인 AI 채팅 앱입니다. 제작사는 대화가 기기에 남는다고 하지만 방침에는 사용 분석도 있습니다. iOS 26이 필요합니다.',
    twitterDescription: 'Mura는 무료 iPhone·Android 오프라인 AI 채팅 앱입니다. 제작사는 대화가 기기에 남는다고 하지만 방침에는 사용 분석도 있습니다. iOS 26이 필요합니다.',
    audience: 'Mura에 필요한 환경, 제공되는 로컬 AI 모델, 방침상 기기 밖으로 나가는 데이터, 출처로 확인되지 않는 주장을 알고 싶은 iPhone·Android 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mura 리뷰',
    targetKeywords: [
      'mura 리뷰',
      'mura 앱',
      'mura offline llm',
      'mura locally ai chat',
      'mura iphone ai',
      'mura android ai',
      'mura 개인정보 처리방침',
      'mura pale blue',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Mura(App Store 버전 2.5는 2026년 10월 19일 업데이트, Google Play 페이지는 2026년 12월 22일 업데이트)는 오픈 AI 모델을 휴대폰에서 실행하는 무료 iPhone·Android 앱이며, 개인정보 처리방침에 따르면 익명의 사용 데이터와 충돌 데이터도 Google Firebase와 Mixpanel로 보냅니다.** 여기에 적은 동작은 모두 제작사의 설명이며, PromptQuorum은 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Mura는 내 대화를 휴대폰에 보관합니까?',
        answer: '개인정보 처리방침에 따르면 그렇습니다. 프롬프트, 대화, 응답은 기기에서 처리되며 제작사나 서버로 전송되지 않습니다. 같은 방침에는 Google Firebase와 Mixpanel을 통한 익명 사용 이벤트, 충돌 보고서, 원격 설정도 명시되어 있고, 모델 파일은 Hugging Face에서 받습니다.',
        bullets: [
          'iPhone 앱은 iOS 26 이상이 필요하며, 공식 웹사이트는 Android 7 이상이라고 안내합니다.',
          '앱 자체는 작고(App Store 기준 43.2 MB) 모델은 별도 다운로드이며, iPhone에서는 0.73 GB에서 5.18 GB입니다.',
          '지원되는 iPhone에서는 다운로드 없이 Apple의 내장 기기 내 모델도 사용할 수 있습니다.',
          '제작사에 따르면 계정이나 구독 없이 무료입니다.',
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
        label: 'Mura를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Mura란 무엇입니까?',
        anchor: 'what-is-mura',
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
            text: 'Mura는 제작사에 따르면 오픈 AI 모델을 휴대폰에서 실행하는 무료 iPhone·Android 앱으로, 계정도 채팅용 서버도 없습니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델을 한 번 내려받으면 오프라인으로 채팅할 수 있습니다. 제작사에 따르면 제3자 분석 도구로 가는 것은 익명의 사용·충돌 데이터뿐이며 대화 내용은 포함되지 않습니다.',
          },
        ],
        items: [
          '유지 관리: App Store 버전 2.5는 2026년 10월 19일자로, 이번 확인 68일 전입니다. Google Play 페이지는 2026년 12월 22일 업데이트를 표시하므로 90일 방치 경고는 켜지 않았습니다.',
          '모델: iPhone 카탈로그의 다운로드 크기는 0.73 GB(Llama 3.2 1B)에서 5.18 GB(Gemma 4 E4B)까지이며, 필요 메모리는 4 GB에서 8 GB입니다(제작사 모델 페이지 기준).',
          '네트워크: Hugging Face 모델 다운로드와 함께 Firebase Analytics, Crashlytics, Remote Config, Mixpanel을 사용합니다(개인정보 처리방침 기준).',
          '제작사: Pale Blue Software Ltd. 이용약관은 키프로스 법률과 법원을 명시하지만, 개인정보 처리방침에는 주소가 없습니다.',
          '근거: 스토어 페이지, 공식 웹사이트, 방침을 2026년 12월 26일에 확인했으며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Mura를 설치, 실행, 측정하지 않았습니다. 아래의 개인정보, 오프라인 동작, 응답 품질에 관한 내용은 제작사의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mura를 설치하기 전에',
        content: '**Mura 첫 화면은 “서버가 없다”를 앞세웁니다. 개인정보 처리방침이 분석과 원격 설정에 대해 덧붙인 내용을 읽고, iPhone이 iOS 26에서 동작하는지 확인하십시오.**',
        items: [
          '첫 화면이 앞세우지 않는 점: [개인정보 처리방침](https://www.getmurai.com/privacy)에는 Google Firebase Analytics와 Mixpanel을 통한 익명 사용 이벤트, Firebase Crashlytics를 통한 충돌 보고서, Firebase Remote Config에서 가져오는 설정이 나와 있으며, 모두 대화 내용은 포함하지 않는다고 합니다.',
          '알려진 제약: [App Store 페이지](https://apps.apple.com/kr/app/offline-llm-locally-ai-chat/id6783839112)는 iOS 26.0 이상을 요구하고, 제작사의 [모델 페이지](https://www.getmurai.com/models)는 모델마다 4 GB에서 8 GB의 휴대폰 메모리를 요구합니다.',
          '주의: [이용약관](https://www.getmurai.com/terms)에 따르면 응답은 부정확할 수 있으며 의료, 법률, 금융 조언을 대체할 수 없습니다. 이 리뷰도 조언이 아닙니다.',
          '대안: [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Private Mind](/ko/power-local-llm/private-mind-review), [KernelAI](/ko/power-local-llm/kernelai-review).',
          '이 페이지가 더하는 것: 분석·원격 설정 서비스, iOS 26 요건, 모델 크기를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Mura를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-mura',
        title: 'Mura란 무엇입니까?',
        content: [
          '**Mura는 오픈 언어 모델을 내려받아, 제작사에 따르면 휴대폰에서 실행하는 앱으로, 대화가 서버에 닿지 않는다고 합니다.** 공식 웹사이트에는 Llama 3.2, Gemma 3, Qwen3, Phi-4 mini, Mistral 7B, SmolLM3가 나와 있고, 지원 페이지에는 DeepSeek R1도 있습니다.',
          '[App Store](https://apps.apple.com/kr/app/offline-llm-locally-ai-chat/id6783839112)에서는 긴 제목 “Offline LLM - Locally AI Chat”으로, [Google Play](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ko)에서는 “Mura: Private Offline AI Chat”으로 모두 Pale Blue Software Ltd가 제공하며, [getmurai.com](https://www.getmurai.com/)에서 소개합니다. 사이트는 EU에 호스팅되는 개인 비서 Mura PA(대기자 명단)도 홍보하지만, 이 리뷰는 휴대폰에서 실행되는 앱만 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Mura는 App Store 또는 Google Play에서 설치하며, 다른 다운로드 방법은 없습니다.**',
        ],
        columns: [
          '방법',
          '입수처',
        ],
        rows: [
          {
            '방법': 'iPhone·iPad',
            '입수처': '[App Store 페이지](https://apps.apple.com/kr/app/offline-llm-locally-ai-chat/id6783839112)',
          },
          {
            '방법': 'Android',
            '입수처': '[Google Play 페이지](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ko)',
          },
          {
            '방법': '웹사이트',
            '입수처': '[getmurai.com](https://www.getmurai.com/)',
          },
          {
            '방법': '모델 목록',
            '입수처': '[getmurai.com/models](https://www.getmurai.com/models)',
          },
          {
            '방법': '개인정보 처리방침',
            '입수처': '[getmurai.com/privacy](https://www.getmurai.com/privacy)',
          },
          {
            '방법': '한국 App Store 가격',
            '입수처': '무료(App Store에는 “무료”로 표시), 제작사에 따르면 계정·구독 없음',
          },
        ],
        note: '확인한 버전: App Store는 2.5(App Store 조회 기준 2026년 10월 19일자), Google Play는 1.2이며 2026년 12월 22일 업데이트로 표시됩니다. 확인 시점의 최신 업스트림 업데이트는 2026년 12월 22일의 Google Play 업데이트입니다. App Store 조회에서 연령 등급은 17+입니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Mura는 iPhone에서 iOS 26.0 이상이 필요하며, 제작사의 모델 페이지는 모델에 따라 4 GB에서 8 GB의 메모리를 요구합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iPhone·iPad는 iOS 26.0 이상, Android는 공식 웹사이트에 따르면 Android 7 이상',
          },
          {
            '항목': '모델',
            '출처의 설명': 'Hugging Face에서 별도 다운로드. iPhone에서는 0.73 GB(Llama 3.2 1B)에서 5.18 GB(Gemma 4 E4B)',
          },
          {
            '항목': '메모리',
            '출처의 설명': 'iPhone에서 가장 작은 모델은 4 GB, Qwen3 8B와 Gemma 4 E4B는 8 GB',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '앱(App Store 기준 43.2 MB)과 내려받은 각 모델',
          },
          {
            '항목': 'Apple Intelligence 옵션',
            '출처의 설명': 'Apple Intelligence를 지원하는 iPhone 필요. 다운로드 없음',
          },
          {
            '항목': '앱 언어',
            '출처의 설명': 'App Store에는 영어, 프랑스어, 포르투갈어, 스페인어가 표시되고 한국어는 없습니다. 채팅 언어는 모델에 따라 달라집니다',
          },
        ],
        note: '속도, 배터리, 온도 수치는 공개되어 있지 않으므로 사용 중인 휴대폰에서의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 스토어 페이지, 릴리스 노트, 제작사 웹사이트에서 나온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**모델 카탈로그.** 모델 페이지에 따르면 Qwen, Gemma, Llama, Phi, Mistral, SmolLM, DeepSeek R1 모델이 있고 각각 다운로드 크기, 필요 메모리, 라이선스가 표시되며, 휴대폰에 맞는 모델만 추천합니다.',
          '**Apple Intelligence.** 지원되는 iPhone에서는 다운로드 없이 Apple의 내장 기기 내 모델을 사용할 수 있습니다.',
          '**버전 2.5의 채팅 도구.** 릴리스 노트에 따르면 응답 다시 생성과 메시지 수정, 사용자 지정 지침, 채팅의 Markdown 내보내기, 수식의 올바른 표시, Top-p와 컨텍스트 길이 설정이 있는 컨텍스트 사용량 링, 응답 속도 통계, 소리 내어 읽기, iPad 사이드바가 있습니다.',
          '**사진.** Google Play 페이지와 모델 페이지에 따르면 Gemma 4 같은 일부 모델은 첨부한 이미지를 직접 읽고, 텍스트 전용 모델은 기기 내 문자 인식으로 대체됩니다.',
          '**다운로드 검증.** Google Play 페이지에 따르면 모델은 Hugging Face에서 고정된 리비전으로 받고 모든 파일을 SHA-256으로 검증하며, 중단된 다운로드는 이어받습니다.',
          '**Explore Hugging Face(실험적).** Android 버전 1.2는 커뮤니티 모델의 검색과 다운로드를 추가하며, 휴대폰에서 실행할 수 있는 모델만 보여 줍니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**2026년 6월 20일에 업데이트된 개인정보 처리방침에 따르면 Mura에는 계정, 클라우드 동기화, 채팅용 서버가 없고, 프롬프트와 응답은 기기에서 처리되며 모델 학습에 사용되지 않습니다.**',
          '같은 방침은 기기 밖으로 나가는 데이터도 밝힙니다. Google Firebase Analytics와 Mixpanel을 통한 익명 사용 이벤트(사용한 화면, 앱 버전, 기기 모델, IP 주소에서 추정한 대략적인 지역 등), Firebase Crashlytics를 통한 충돌 보고서, Firebase Remote Config를 통한 추천 모델 같은 설정, 그리고 IP 주소가 노출되는 Hugging Face에서의 직접 모델 다운로드입니다. 이 중 어느 것도 대화 내용을 포함하지 않으며 판매하거나 광고에 쓰지 않는다고 합니다. Google Play의 데이터 보안 항목에는 앱 활동, 앱 정보 및 성능, 기기 또는 기타 ID를 수집할 수 있다고 나와 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iOS 26 iPhone에서 무료 오프라인 채팅 앱을 원하는 분.** 오픈 모델 카탈로그가 있고 계정이 필요 없습니다.',
          '**비슷한 무료 앱을 원하는 Android 사용자.** Android의 카탈로그와 버전 번호가 iPhone과 다르다는 점을 감안하는 분.',
          '**익명 사용 분석은 감수할 수 있지만 대화 내용은 휴대폰에 남기고 싶은 분.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**응답 품질.** 스토어 페이지 스스로 기기 내 소형 모델이 틀릴 수 있다고 밝힙니다. 여기서는 벤치마크를 실행하지 않았습니다.',
          '**개인정보 관련 설명.** 서버가 없다는 주장과 분석의 범위는 네트워크 트래픽으로 확인하지 않았습니다.',
          '**속도와 배터리.** 어떤 휴대폰에 대해서도 수치가 공개되어 있지 않습니다.',
          '**제작사 소재지.** 이용약관은 키프로스 법률과 법원을 명시하지만, 사이트에서 회사 주소나 소스 코드 링크는 찾지 못했습니다.',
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
            '플랫폼': 'iPhone, Android',
            '가격/라이선스': '무료 / MIT',
            '주요 차이': 'iOS와 Android용 오픈 소스 로컬 채팅 클라이언트',
          },
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iPhone, Android',
            '가격/라이선스': '무료 / MIT',
            '주요 차이': '기기에서 문서 질문이 가능한 오픈 소스 오프라인 채팅 앱',
          },
          {
            '앱': '[KernelAI](/ko/power-local-llm/kernelai-review)',
            '플랫폼': 'iPhone, iPad, Android',
            '가격/라이선스': '무료 / 비공개 소스',
            '주요 차이': '오픈 모델을 내려받아 휴대폰에서 실행하는 채팅 앱, 문서와 단축어 지원',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone, Mac',
            '가격/라이선스': '무료 / 비공개 소스',
            '주요 차이': 'MLX로 iPhone, iPad, Mac에서 오픈 모델을 실행',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱 페이지에서 확인하십시오. 어느 것도 Mura와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Mura는 인터넷 없이 작동합니까?',
            a: '제작사에 따르면 모델을 내려받은 뒤에는 작동하며, 연결은 한 번의 모델 다운로드에만 필요합니다. PromptQuorum은 이를 테스트하지 않았습니다.',
          },
          {
            q: 'Mura는 내 대화를 서버로 보냅니까?',
            a: '개인정보 처리방침에 따르면 보내지 않습니다. 프롬프트와 응답은 기기에 남습니다. 다만 방침에는 대화 내용 없이 익명의 사용·충돌 데이터를 Google Firebase와 Mixpanel로 보낸다고 나와 있습니다. PromptQuorum은 확인하지 않았습니다.',
          },
          {
            q: 'Mura는 무료입니까?',
            a: '네. 한국 App Store 페이지에 “무료”로 표시되며, 제작사에 따르면 계정이나 구독이 없습니다.',
          },
          {
            q: 'iPhone에서 Mura를 쓰려면 무엇이 필요합니까?',
            a: 'App Store 페이지 기준 iOS 26.0 이상과 선택한 모델에 충분한 메모리입니다. 제작사 모델 페이지 기준 4 GB에서 8 GB입니다.',
          },
          {
            q: 'Mura의 최신 버전은 무엇입니까?',
            a: 'App Store에는 2026년 10월 19일자 버전 2.5가 표시되고, Google Play에는 2026년 12월 22일 업데이트와 버전 1.2 릴리스 노트가 표시됩니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Mura는 제작사에 따르면 오픈 AI 모델을 휴대폰에서 실행하는 무료 iPhone·Android 앱으로, 계정도 채팅용 서버도 없습니다. 반면 iPhone 앱은 iOS 26이 필요하고, 모델은 최대 5.18 GB의 별도 다운로드이며, 개인정보 처리방침에는 Firebase·Mixpanel 분석과 Remote Config가 나와 있고, 소스 코드와 회사 주소는 찾지 못했으며, 개인정보와 품질에 관한 주장은 여기서 테스트하지 않았습니다. 먼저 작은 모델로 중요하지 않은 질문부터 시험해 보고, 익명 사용 분석을 받아들일 수 있는지 판단하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Mura](https://apps.apple.com/kr/app/offline-llm-locally-ai-chat/id6783839112) — 버전 2.5, 가격, 요건, 릴리스 노트. 2026년 12월 26일 확인.',
          '[Google Play의 Mura](https://play.google.com/store/apps/details?id=com.paleblueapps.mura&hl=ko) — 설명, 데이터 보안 항목, 버전 1.2 업데이트 내용. 2026년 12월 26일 확인.',
          '[Mura 공식 웹사이트](https://www.getmurai.com/) — 제품 개요와 FAQ. 2026년 12월 26일 확인.',
          '[Mura 개인정보 처리방침](https://www.getmurai.com/privacy) — 2026년 6월 20일 업데이트.',
          '[Mura 이용약관](https://www.getmurai.com/terms) — 2026년 6월 20일 업데이트.',
          '[Mura 모델 페이지](https://www.getmurai.com/models) — 모델 크기와 필요 메모리.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iPhone과 Android용 오픈 소스 로컬 채팅 클라이언트.',
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — iPhone과 Android용 오픈 소스 오프라인 채팅 앱.',
          '[KernelAI 리뷰](/ko/power-local-llm/kernelai-review) — 오픈 모델을 휴대폰에서 실행하는 채팅 앱.',
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — iPhone, iPad, Mac용 로컬 채팅 앱.',
        ],
      },
    },
  },
}
