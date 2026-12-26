// Newton Review: iPhone local AI assistant on Gemma, web search on by default (FeatureAppPost)
// Slug: newton-review
// Companion to: fullmoon-review, ensu-review, haplo-ai-review, enclave-ai-review-2026
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6813759807 (US page: description, device list, iOS 18.0+, up to 2.7 GB,
// English only, 16+, 2 US ratings 5.0, developer-reported privacy label "Data Not Linked to You": Search History for analytics and app functionality),
// Apple iTunes lookup (v2.0, currentVersionReleaseDate 2026-12-19T02:50:40Z, first release 2026-11-12, price 0, release notes; storefront check:
// US GB JP KR BR CN SA return the listing, DE FR ES return nothing and the store page 404s), vxnewton.com (robots.txt allows all; home, /support,
// /releases, /privacy "Privacy for iPhone"). The site home page describes a Mac public beta 0.1.12 (not reviewed, not on the tile). Seller is an individual:
// no company address or country in any source, so no flag. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja/ko local example: JP and KR storefronts list it, English only (lookup 2026-12-26).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://vxnewton.com',
    nugget: {
      angle: 'web search on by default',
      fact: 'Web search is on by default: Newton writes its own search queries and sends them to DuckDuckGo (not the user’s messages, per the maker); it can be switched off in Settings.',
      sourceUrl: 'https://vxnewton.com/privacy',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Newton Review: iPhone Local AI With Web Search On by Default',
    seoTitle: 'Newton Review: Local AI, Web Search On by Default',
    intro: 'Newton is a free iPhone and iPad app that, per its maker, answers on the device with Google’s open-weight Gemma model. This review reflects the App Store listing, Apple’s lookup data, and the maker’s website and privacy page read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Newton, a free local AI assistant for iPhone built on Gemma, has web search on by default and sends queries to DuckDuckGo. Supported iPhones and limits.',
    twitterDescription: 'Newton, a free local AI assistant for iPhone built on Gemma, has web search on by default and sends queries to DuckDuckGo. Supported iPhones and limits.',
    audience: 'People who want to know which iPhones run Newton, what its web search sends out, what the listing leaves unsaid, and which claims could not be checked.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Newton review',
    targetKeywords: [
      'newton local ai assistant',
      'newton ai iphone',
      'newton gemma iphone',
      'vxnewton',
      'newton ai review',
      'newton local ai privacy',
      'newton duckduckgo web search',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton (version 2.0, listed as updated on 19 December 2026) is a free local AI assistant for iPhone and iPad that, per its maker, runs Google’s Gemma model on the device, but web search is on by default.** The maker says search sends only queries that Newton writes itself to DuckDuckGo, and that you can switch it off in Settings.',
    quickAnswerTop: {
      en: {
        question: 'Does Newton send my chats to the cloud?',
        answer: 'Per the maker’s privacy page, no: responses are computed on the iPhone and are not sent to a remote data center. The exception is web search, which is on by default. Newton writes its own search query and looks it up on DuckDuckGo, and you can turn this off in Settings.',
        bullets: [
          'Free, no account, iOS 18.0 or later, and a download of up to 2.7 GB.',
          'Only some iPhones are listed: the 12 Pro and 13 Pro models and the iPhone 14 and newer.',
          'Chat works offline after the download, according to the listing.',
          'The listing is English only, and the website’s home page presents a Mac version.',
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
        label: 'Before You Install Newton',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Newton?',
        anchor: 'what-is-newton',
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
            text: 'Newton is a free iPhone and iPad assistant that, per its maker, runs Gemma on the device and uses DuckDuckGo web search when it needs current facts.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the App Store, it downloads its model, and you chat without an account. Web search starts switched on, and the maker says it can be turned off in Settings.',
          },
        ],
        items: [
          'Maintenance: version 2.0 is listed as updated on 19 December 2026, after a first release on 12 November 2026; no stale-project warning applies.',
          'Web search: on by default; the maker says only queries Newton generates go to DuckDuckGo, not your messages.',
          'Devices: the listing names the iPhone 12 Pro and 13 Pro models, the iPhone 14 and newer, and recent iPads with an M1 chip or newer.',
          'Maker: an individual seller on the App Store; the sources give no company address or country.',
          'Basis: App Store listing, lookup data, website and privacy page read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Newton. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Newton',
        content: '**Newton’s web search is switched on from the start and its listing supports only some iPhones, so check the device list and the Settings switch before you count on fully local use.**',
        items: [
          'What the listing does not lead with: the website’s [home page](https://vxnewton.com) presents a Mac app, while the iPhone app lives only on the [App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807), and its [privacy page](https://vxnewton.com/privacy) says web search is on by default.',
          'Known limit: the listing names the iPhone 12 Pro and 13 Pro models and the iPhone 14 and newer, but no standard iPhone 12 or 13; it is English only and shows only two US ratings.',
          'Be careful: per the privacy page, saved chats, attachments and settings may be included in iCloud or computer backups, and deleting a chat does not remove copies from earlier backups.',
          'Alternatives: [Fullmoon](/power-local-llm/fullmoon-review), [Ensu](/power-local-llm/ensu-review), [Haplo AI](/power-local-llm/haplo-ai-review) or [Enclave AI](/power-local-llm/enclave-ai-review).',
          'What this page adds: device list, web-search default and App Store availability in one place, with the maker’s statements attributed.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Newton.',
      },
      overview: {
        id: 'what-is-newton',
        title: 'What Is Newton?',
        content: [
          '**Newton is an iPhone and iPad chat assistant that, per its maker, computes its answers on the device with Google’s open-weight Gemma model, needs no account and has no usage limits.** The listing says you can ask questions, write and brainstorm, keep your conversations in one place, and, since version 2.0, upload photos and files and ask about them.',
          'The App Store lists the seller as an individual. The website at [vxnewton.com](https://vxnewton.com) is branded VxNewton, and its home page describes a Mac app in public beta (version 0.1.12, Apple Silicon, macOS 14 or newer, 8 GB RAM). This review covers the iPhone and iPad app; the Mac beta is mentioned only as the website describes it, and the privacy page we read is titled “Privacy for iPhone”.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Newton is installed from the App Store on iPhone and iPad.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[Newton - Local AI Assistant on the App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            Option: 'Website',
            'How to get it': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            Option: 'Mac beta (per the website)',
            'How to get it': '[Download section of vxnewton.com](https://vxnewton.com/#download), not reviewed here',
          },
        ],
        note: 'Version reviewed: 2.0, listed as updated on 19 December 2026 by Apple’s lookup service, which is the latest upstream update at the time of checking; first released on 12 November 2026. The listing shows the price as free. PromptQuorum did not install the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The listing asks for iOS 18.0 or later, a supported device and up to 2.7 GB of space; it publishes no RAM figure.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 18.0 or later',
          },
          {
            Item: 'iPhones named',
            'What the sources say': 'iPhone 12 Pro and 12 Pro Max, 13 Pro and 13 Pro Max, iPhone 14 and newer',
          },
          {
            Item: 'iPads named',
            'What the sources say': 'iPad (A16), iPad mini (A17 Pro and A20 Pro), iPad Air and iPad Pro with M1 or newer',
          },
          {
            Item: 'Storage',
            'What the sources say': 'Up to 2.7 GB',
          },
          {
            Item: 'Language',
            'What the sources say': 'English only (listing)',
          },
          {
            Item: 'Model',
            'What the sources say': 'Gemma, downloaded when you install the app or inside the app',
          },
          {
            Item: 'Internet',
            'What the sources say': 'For the model download and web search; chat works offline after the download (listing)',
          },
        ],
        note: 'No RAM minimum is published, so speed on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listing or the maker’s pages; none has been tested.**',
        ],
        items: [
          '**Local chat.** Questions, writing and brainstorming with Gemma on the device, with conversations saved in a sidebar and deletable one by one.',
          '**Photos and files.** Since version 2.0 you can upload photos and files and ask about them; per the privacy page the app keeps a processed copy and never sends it off the iPhone.',
          '**Web search.** DuckDuckGo search when current facts are needed; on by default and switchable in Settings.',
          '**No account.** Per the listing there is no sign-up and no usage limit.',
          '**Camera.** Access is requested only when you choose to take a photo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy page, Newton computes all responses on the iPhone with Gemma and does not send conversations to a remote AI data center.** For web search it writes its own query and sends that to DuckDuckGo, not your prompts or chat messages.',
          'Saved chats, attachments and settings may end up in iCloud or computer backups, depending on your settings. The App Store privacy label, a developer response that Apple has not verified, reads “Data Not Linked to You” and lists search history for analytics and app functionality.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum did not inspect network traffic or the app’s code, and found no public source code.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone owners with a listed model** who want a free chat assistant with no account.',
          '**People who accept web search** as part of the default experience and know where the switch is.',
          '**Readers who want to try Gemma on a phone** without setting up a model by hand.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The sources publish no benchmark and PromptQuorum ran no prompts.',
          '**Model details.** The sources do not say which Gemma version or size the app uses.',
          '**Privacy statements.** The on-device claims were not checked against network traffic.',
          '**The Mac beta.** Its privacy terms, update dates and download were not reviewed.',
          '**Track record.** The app is six weeks old and the listing shows two ratings.',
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
            App: '[Fullmoon](/power-local-llm/fullmoon-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source chat app that runs small models with Apple MLX',
          },
          {
            App: '[Ensu](/power-local-llm/ensu-review)',
            Platforms: 'Phone and computer',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Open-source app from Ente Labs that downloads models and has image input',
          },
          {
            App: '[Haplo AI](/power-local-llm/haplo-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Downloads open models and adds image generation on the device',
          },
          {
            App: '[Enclave AI](/power-local-llm/enclave-ai-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price / license': 'Free download with optional subscription / closed source',
            'Key difference': 'Local models by default, optional cloud models in Pro',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Newton.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Newton free?',
            a: 'The App Store listing shows a price of zero and the maker calls it a free assistant with no usage limits. PromptQuorum did not check for in-app purchases beyond the listing.',
          },
          {
            q: 'Does Newton work offline?',
            a: 'The listing says chat works offline after the app is downloaded. Web search needs a connection, and the first model download does too.',
          },
          {
            q: 'Is there a Mac version?',
            a: 'The website’s home page offers a Mac download described as a public beta, version 0.1.12, for Apple Silicon with macOS 14 or newer. It is separate from the App Store app and was not reviewed here.',
          },
          {
            q: 'Who makes Newton?',
            a: 'The App Store lists an individual seller. Neither the listing nor the privacy page gives a company address or country, so the directory shows no headquarters flag.',
          },
          {
            q: 'Which App Stores list Newton, and in which language?',
            a: 'The listing is English only. Apple’s lookup service returned the listing for the US, UK, Japan, Korea, Brazil, China and Saudi Arabia storefronts on 26 December 2026, and none for Germany, France or Spain, where the store page returned an error.',
          },
          {
            q: 'What is the latest version of Newton?',
            a: 'Version 2.0, listed as updated on 19 December 2026 by Apple’s lookup service. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Newton is a free, account-free iPhone and iPad assistant that, per its maker, answers on the device with Gemma and keeps chats off a remote data center. Against that, web search is on by default, only some devices are listed, the model details are unpublished, the app is new with two ratings, the listing is English only, and none of the privacy claims was tested here. Check your iPhone against the list, decide on the web-search switch, then try it with a non-sensitive chat.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Newton on the App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — listing, device list, privacy label and ratings, checked 26 December 2026.',
          '[Apple lookup data for Newton](https://itunes.apple.com/lookup?id=6813759807&country=us) — version 2.0, update date, release notes and storefront availability.',
          '[Newton website](https://vxnewton.com) — home page, support and release notes for the Mac beta.',
          '[Newton privacy page](https://vxnewton.com/privacy) — on-device processing, web search and backups.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Fullmoon Review](/power-local-llm/fullmoon-review) — an MIT-licensed chat app for Apple devices that runs small models offline.',
          '[Ensu Review](/power-local-llm/ensu-review) — an open-source local chat app from Ente Labs.',
          '[Haplo AI Review](/power-local-llm/haplo-ai-review) — an offline chat and image app for iPhone and Mac.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — an Apple-device assistant with local models and an optional cloud tier.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Newton Review: iPhone Local AI With Web Search On by Default',
      description: 'Newton review: free iPhone and iPad local AI assistant built on Gemma. Supported devices, web search on by default, privacy statements and what could not be verified.',
      url: 'https://www.promptquorum.com/power-local-llm/newton-review',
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
        audienceType: 'iPhone owners evaluating a free local AI assistant',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Newton - Local AI Assistant',
          url: 'https://vxnewton.com',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS, iPadOS',
          softwareVersion: '2.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/newton-review',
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
          name: 'Newton Review',
          item: 'https://www.promptquorum.com/power-local-llm/newton-review',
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
    title: 'Newton Review: Lokale KI fürs iPhone, Websuche standardmäßig an',
    seoTitle: 'Newton Review: Lokale KI, Websuche standardmäßig an',
    intro: 'Newton ist eine kostenlose App für iPhone und iPad, die laut Hersteller mit Googles offenem Gemma-Modell direkt auf dem Gerät antwortet. Dieser Test beruht auf dem App-Store-Eintrag, den Abfragedaten von Apple sowie der Website und der Datenschutzseite des Herstellers, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Newton, ein kostenloser lokaler KI-Assistent fürs iPhone mit Gemma: Websuche standardmäßig an, Anfragen gehen an DuckDuckGo. Geräte und Grenzen.',
    twitterDescription: 'Newton, ein kostenloser lokaler KI-Assistent fürs iPhone mit Gemma: Websuche standardmäßig an, Anfragen gehen an DuckDuckGo. Geräte und Grenzen.',
    audience: 'Leserinnen und Leser, die wissen wollen, welche iPhones Newton ausführen, was die Websuche nach außen sendet, was der Store-Eintrag verschweigt und welche Aussagen sich nicht prüfen ließen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Newton Review',
    targetKeywords: [
      'newton local ai assistant',
      'newton ki iphone',
      'newton gemma iphone',
      'vxnewton',
      'newton ki test',
      'newton lokale ki datenschutz',
      'newton duckduckgo websuche',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton (Version 2.0, laut Eintrag am 19. Dezember 2026 aktualisiert) ist ein kostenloser lokaler KI-Assistent für iPhone und iPad, der laut Hersteller Googles Gemma-Modell auf dem Gerät ausführt, wobei die Websuche standardmäßig aktiv ist.** Der Hersteller sagt, die Suche sende nur Anfragen, die Newton selbst formuliert, an DuckDuckGo, und Sie könnten sie in den Einstellungen ausschalten.',
    quickAnswerTop: {
      de: {
        question: 'Sendet Newton meine Chats in die Cloud?',
        answer: 'Laut Datenschutzseite des Herstellers nein: Antworten werden auf dem iPhone berechnet und nicht an ein entferntes Rechenzentrum gesendet. Die Ausnahme ist die Websuche, die standardmäßig aktiv ist. Newton formuliert eine eigene Suchanfrage und fragt damit DuckDuckGo ab; in den Einstellungen lässt sich das abschalten.',
        bullets: [
          'Kostenlos, ohne Konto, ab iOS 18.0 und mit einem Download von bis zu 2,7 GB.',
          'Nur manche iPhones sind aufgeführt: die Modelle 12 Pro und 13 Pro sowie das iPhone 14 und neuer.',
          'Der Chat funktioniert laut Eintrag nach dem Download auch offline.',
          'Der Eintrag ist nur auf Englisch, und die Startseite der Website zeigt eine Mac-Version.',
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
        label: 'Vor der Installation von Newton',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Newton?',
        anchor: 'what-is-newton',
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
            text: 'Newton ist ein kostenloser Assistent für iPhone und iPad, der laut Hersteller Gemma auf dem Gerät ausführt und für aktuelle Fakten die Websuche von DuckDuckGo nutzt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App aus dem App Store, sie lädt ihr Modell herunter, und Sie chatten ohne Konto. Die Websuche ist zu Beginn eingeschaltet und lässt sich laut Hersteller in den Einstellungen ausschalten.',
          },
        ],
        items: [
          'Pflege: Version 2.0 wurde laut Eintrag am 19. Dezember 2026 aktualisiert, die erste Veröffentlichung war am 12. November 2026; eine Warnung vor veralteten Projekten entfällt.',
          'Websuche: standardmäßig an; laut Hersteller gehen nur von Newton erzeugte Anfragen an DuckDuckGo, nicht Ihre Nachrichten.',
          'Geräte: Der Eintrag nennt die Modelle iPhone 12 Pro und 13 Pro, das iPhone 14 und neuer sowie aktuelle iPads mit M1-Chip oder neuer.',
          'Hersteller: ein Einzelanbieter im App Store; die Quellen nennen keine Firmenadresse und kein Land.',
          'Grundlage: App-Store-Eintrag, Abfragedaten, Website und Datenschutzseite, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Newton weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Newton',
        content: '**Die Websuche von Newton ist von Anfang an eingeschaltet, und der Eintrag unterstützt nur einige iPhones. Prüfen Sie daher Geräteliste und Schalter in den Einstellungen, bevor Sie sich auf rein lokale Nutzung verlassen.**',
        items: [
          'Was der Eintrag nicht an den Anfang stellt: Die [Startseite](https://vxnewton.com) der Website zeigt eine Mac-App, die iPhone-App gibt es nur im [App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807), und die [Datenschutzseite](https://vxnewton.com/privacy) sagt, dass die Websuche standardmäßig aktiv ist.',
          'Bekannte Grenze: Der Eintrag nennt die Modelle iPhone 12 Pro und 13 Pro sowie das iPhone 14 und neuer, aber kein normales iPhone 12 oder 13; er ist nur auf Englisch und zeigt nur zwei US-Bewertungen.',
          'Vorsicht: Laut Datenschutzseite können gespeicherte Chats, Anhänge und Einstellungen in iCloud- oder Computer-Backups landen, und das Löschen eines Chats entfernt keine Kopien aus früheren Backups.',
          'Alternativen: [Fullmoon](/de/power-local-llm/fullmoon-review), [Ensu](/de/power-local-llm/ensu-review), [Haplo AI](/de/power-local-llm/haplo-ai-review) oder [Enclave AI](/de/power-local-llm/enclave-ai-review).',
          'Was diese Seite ergänzt: Geräteliste, Websuche-Standard und App-Store-Verfügbarkeit an einem Ort, mit den Aussagen des Herstellers als solche gekennzeichnet.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Newton weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-newton',
        title: 'Was ist Newton?',
        content: [
          '**Newton ist ein Chat-Assistent für iPhone und iPad, der laut Hersteller seine Antworten mit Googles offenem Gemma-Modell auf dem Gerät berechnet, kein Konto braucht und keine Nutzungslimits hat.** Laut Eintrag können Sie Fragen stellen, schreiben und Ideen sammeln, Ihre Unterhaltungen an einem Ort behalten und seit Version 2.0 Fotos und Dateien hochladen und dazu Fragen stellen.',
          'Der App Store führt als Anbieter eine Einzelperson. Die Website unter [vxnewton.com](https://vxnewton.com) trägt den Namen VxNewton, und ihre Startseite beschreibt eine Mac-App in der öffentlichen Beta (Version 0.1.12, Apple Silicon, macOS 14 oder neuer, 8 GB RAM). Dieser Test behandelt die iPhone- und iPad-App; die Mac-Beta wird nur so erwähnt, wie die Website sie beschreibt, und die gelesene Datenschutzseite trägt den Titel „Privacy for iPhone“.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Newton wird auf iPhone und iPad aus dem App Store installiert.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So bekommen Sie sie': '[Newton - Local AI Assistant im App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            Option: 'Website',
            'So bekommen Sie sie': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie sie': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            Option: 'Mac-Beta (laut Website)',
            'So bekommen Sie sie': '[Download-Bereich auf vxnewton.com](https://vxnewton.com/#download), hier nicht geprüft',
          },
        ],
        note: 'Geprüfte Version: 2.0, laut Apples Abfragedienst am 19. Dezember 2026 aktualisiert; das ist zum Zeitpunkt der Prüfung das letzte Update des Anbieters. Erstveröffentlichung am 12. November 2026. Der Eintrag nennt den Preis als kostenlos. PromptQuorum hat die App nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Eintrag verlangt iOS 18.0 oder neuer, ein unterstütztes Gerät und bis zu 2,7 GB Speicher; einen RAM-Wert nennt er nicht.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'iOS 18.0 oder neuer',
          },
          {
            Punkt: 'Genannte iPhones',
            'Was die Quellen sagen': 'iPhone 12 Pro und 12 Pro Max, 13 Pro und 13 Pro Max, iPhone 14 und neuer',
          },
          {
            Punkt: 'Genannte iPads',
            'Was die Quellen sagen': 'iPad (A16), iPad mini (A17 Pro und A20 Pro), iPad Air und iPad Pro mit M1 oder neuer',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Bis zu 2,7 GB',
          },
          {
            Punkt: 'Sprache',
            'Was die Quellen sagen': 'Nur Englisch (Eintrag)',
          },
          {
            Punkt: 'Modell',
            'Was die Quellen sagen': 'Gemma, geladen bei der Installation der App oder in der App',
          },
          {
            Punkt: 'Internet',
            'Was die Quellen sagen': 'Für den Modell-Download und die Websuche; der Chat läuft nach dem Download offline (Eintrag)',
          },
        ],
        note: 'Ein RAM-Minimum ist nicht veröffentlicht, daher ist die Geschwindigkeit auf Ihrem Gerät unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus dem Eintrag oder den Seiten des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Lokaler Chat.** Fragen, Schreiben und Ideensammlung mit Gemma auf dem Gerät, Unterhaltungen in einer Seitenleiste gespeichert und einzeln löschbar.',
          '**Fotos und Dateien.** Seit Version 2.0 können Sie Fotos und Dateien hochladen und dazu fragen; laut Datenschutzseite behält die App eine aufbereitete Kopie und sendet sie nie vom iPhone weg.',
          '**Websuche.** DuckDuckGo-Suche, wenn aktuelle Fakten nötig sind; standardmäßig an und in den Einstellungen abschaltbar.',
          '**Kein Konto.** Laut Eintrag gibt es keine Anmeldung und kein Nutzungslimit.',
          '**Kamera.** Der Zugriff wird nur angefragt, wenn Sie ein Foto aufnehmen möchten.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzseite berechnet Newton alle Antworten mit Gemma auf dem iPhone und sendet Unterhaltungen nicht an ein entferntes KI-Rechenzentrum.** Für die Websuche formuliert es eine eigene Anfrage und sendet diese an DuckDuckGo, nicht Ihre Prompts oder Chat-Nachrichten.',
          'Gespeicherte Chats, Anhänge und Einstellungen können je nach Einstellung in iCloud- oder Computer-Backups enthalten sein. Das Datenschutzlabel im App Store, eine von Apple nicht geprüfte Angabe des Entwicklers, lautet „Data Not Linked to You“ und nennt den Suchverlauf für Analyse und App-Funktionalität.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Code der App untersucht und keinen öffentlichen Quellcode gefunden.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer mit einem genannten Modell**, die einen kostenlosen Chat-Assistenten ohne Konto möchten.',
          '**Nutzer, die die Websuche akzeptieren** und wissen, wo der Schalter ist.',
          '**Leser, die Gemma auf einem Smartphone ausprobieren möchten**, ohne ein Modell von Hand einzurichten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Die Quellen nennen keinen Benchmark, und PromptQuorum hat keine Prompts ausgeführt.',
          '**Modelldetails.** Die Quellen sagen nicht, welche Gemma-Version oder -Größe die App nutzt.',
          '**Datenschutzaussagen.** Die Angaben zur Verarbeitung auf dem Gerät wurden nicht am Netzwerkverkehr geprüft.',
          '**Die Mac-Beta.** Datenschutzbedingungen, Update-Daten und Download wurden nicht geprüft.',
          '**Erfahrungswerte.** Die App ist sechs Wochen alt, und der Eintrag zeigt zwei Bewertungen.',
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
            App: '[Fullmoon](/de/power-local-llm/fullmoon-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffene Chat-App, die kleine Modelle mit Apple MLX ausführt',
          },
          {
            App: '[Ensu](/de/power-local-llm/ensu-review)',
            Plattformen: 'Smartphone und Computer',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Quelloffene App von Ente Labs, lädt Modelle und bietet Bildeingabe',
          },
          {
            App: '[Haplo AI](/de/power-local-llm/haplo-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenpflichtig / Closed Source',
            'Wichtigster Unterschied': 'Lädt offene Modelle und erzeugt Bilder auf dem Gerät',
          },
          {
            App: '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis / Lizenz': 'Kostenloser Download mit optionalem Abo / Closed Source',
            'Wichtigster Unterschied': 'Standardmäßig lokale Modelle, in Pro optional Cloud-Modelle',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie aktuellen Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen Newton getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Newton kostenlos?',
            a: 'Der App-Store-Eintrag zeigt den Preis null, und der Hersteller nennt es einen kostenlosen Assistenten ohne Nutzungslimit. Ob es darüber hinaus In-App-Käufe gibt, hat PromptQuorum nicht geprüft.',
          },
          {
            q: 'Funktioniert Newton offline?',
            a: 'Laut Eintrag funktioniert der Chat nach dem Download der App offline. Die Websuche braucht eine Verbindung, ebenso der erste Modell-Download.',
          },
          {
            q: 'Gibt es eine Mac-Version?',
            a: 'Die Startseite der Website bietet einen Mac-Download an, der als öffentliche Beta, Version 0.1.12, für Apple Silicon mit macOS 14 oder neuer beschrieben wird. Er ist von der App-Store-App getrennt und wurde hier nicht geprüft.',
          },
          {
            q: 'Wer steckt hinter Newton?',
            a: 'Der App Store nennt einen Einzelanbieter. Weder der Eintrag noch die Datenschutzseite geben eine Firmenadresse oder ein Land an, daher zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Welche App Stores führen Newton, und in welcher Sprache?',
            a: 'Der Eintrag ist nur auf Englisch. Apples Abfragedienst lieferte den Eintrag am 26. Dezember 2026 für die Stores der USA, des Vereinigten Königreichs, Japans, Koreas, Brasiliens, Chinas und Saudi-Arabiens, aber keinen für Deutschland, Frankreich und Spanien, wo die Store-Seite einen Fehler zurückgab.',
          },
          {
            q: 'Was ist die aktuelle Version von Newton?',
            a: 'Version 2.0, laut Apples Abfragedienst am 19. Dezember 2026 aktualisiert. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Newton ist ein kostenloser iPhone- und iPad-Assistent ohne Konto, der laut Hersteller mit Gemma auf dem Gerät antwortet und Chats nicht an ein entferntes Rechenzentrum schickt. Dagegen stehen die standardmäßig aktive Websuche, nur einige genannte Geräte, unveröffentlichte Modelldetails, eine neue App mit zwei Bewertungen, ein nur englischer Eintrag und keine getestete Datenschutzaussage. Prüfen Sie Ihr iPhone gegen die Liste, entscheiden Sie über den Websuche-Schalter und probieren Sie die App dann mit einem unkritischen Chat aus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Newton im App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — Eintrag, Geräteliste, Datenschutzlabel und Bewertungen, geprüft am 26. Dezember 2026.',
          '[Apples Abfragedaten zu Newton](https://itunes.apple.com/lookup?id=6813759807&country=us) — Version 2.0, Update-Datum, Versionshinweise und Verfügbarkeit in den Stores.',
          '[Newton-Website](https://vxnewton.com) — Startseite, Support und Versionshinweise zur Mac-Beta.',
          '[Newton-Datenschutzseite](https://vxnewton.com/privacy) — Verarbeitung auf dem Gerät, Websuche und Backups.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Fullmoon Review](/de/power-local-llm/fullmoon-review) — eine MIT-lizenzierte Chat-App für Apple-Geräte, die kleine Modelle offline ausführt.',
          '[Ensu Review](/de/power-local-llm/ensu-review) — eine quelloffene lokale Chat-App von Ente Labs.',
          '[Haplo AI Review](/de/power-local-llm/haplo-ai-review) — eine Offline-Chat- und Bild-App für iPhone und Mac.',
          '[Enclave AI Review](/de/power-local-llm/enclave-ai-review) — ein Assistent für Apple-Geräte mit lokalen Modellen und optionaler Cloud-Stufe.',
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
    title: 'Reseña de Newton: IA local en iPhone con búsqueda web activada',
    seoTitle: 'Reseña de Newton: IA local, búsqueda web activada',
    intro: 'Newton es una app gratuita para iPhone y iPad que, según su desarrollador, responde en el propio dispositivo con el modelo abierto Gemma de Google. Esta reseña refleja la ficha de la App Store, los datos de consulta de Apple, el sitio web y la página de privacidad del desarrollador, leídos el 26 de diciembre de 2026; PromptQuorum no ha instalado ni ejecutado la app.',
    metaDescription: 'Newton, asistente de IA local gratuito para iPhone con Gemma: búsqueda web activada por defecto y consultas a DuckDuckGo. Modelos compatibles y límites.',
    twitterDescription: 'Newton, asistente de IA local gratuito para iPhone con Gemma: búsqueda web activada por defecto y consultas a DuckDuckGo. Modelos compatibles y límites.',
    audience: 'Quienes quieren saber qué iPhone ejecutan Newton, qué envía la búsqueda web al exterior, qué no destaca la ficha y qué afirmaciones no se pudieron comprobar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Newton',
    targetKeywords: [
      'newton local ai assistant',
      'newton ia iphone',
      'newton gemma iphone',
      'vxnewton',
      'reseña newton ia',
      'newton ia local privacidad',
      'newton búsqueda web duckduckgo',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton (versión 2.0, indicada como actualizada el 19 de diciembre de 2026) es un asistente de IA local gratuito para iPhone y iPad que, según su desarrollador, ejecuta el modelo Gemma de Google en el dispositivo, aunque la búsqueda web viene activada por defecto.** El desarrollador afirma que la búsqueda solo envía a DuckDuckGo consultas que redacta Newton y que se puede desactivar en Ajustes.',
    quickAnswerTop: {
      es: {
        question: '¿Newton envía mis chats a la nube?',
        answer: 'Según la página de privacidad del desarrollador, no: las respuestas se calculan en el iPhone y no se envían a un centro de datos remoto. La excepción es la búsqueda web, activada por defecto. Newton redacta su propia consulta y la envía a DuckDuckGo; se puede desactivar en Ajustes.',
        bullets: [
          'Gratis, sin cuenta, con iOS 18.0 o posterior y una descarga de hasta 2,7 GB.',
          'Solo figuran algunos iPhone: los modelos 12 Pro y 13 Pro y el iPhone 14 y posteriores.',
          'El chat funciona sin conexión tras la descarga, según la ficha.',
          'La ficha está solo en inglés y la página de inicio del sitio presenta una versión para Mac.',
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
        label: 'Antes de instalar Newton',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Newton?',
        anchor: 'what-is-newton',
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
            text: 'Newton es un asistente gratuito para iPhone y iPad que, según su desarrollador, ejecuta Gemma en el dispositivo y usa la búsqueda web de DuckDuckGo para datos recientes.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas desde la App Store, descarga su modelo y chateas sin cuenta. La búsqueda web empieza activada y, según el desarrollador, se puede desactivar en Ajustes.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.0 figura como actualizada el 19 de diciembre de 2026, tras un primer lanzamiento el 12 de noviembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Búsqueda web: activada por defecto; según el desarrollador, a DuckDuckGo solo van las consultas que genera Newton, no tus mensajes.',
          'Dispositivos: la ficha cita los iPhone 12 Pro y 13 Pro, el iPhone 14 y posteriores, y iPad recientes con chip M1 o posterior.',
          'Desarrollador: un vendedor individual en la App Store; las fuentes no dan dirección de empresa ni país.',
          'Base: ficha de la App Store, datos de consulta, sitio web y página de privacidad leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Newton. Las afirmaciones sobre velocidad, calidad y privacidad que siguen son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Newton',
        content: '**La búsqueda web de Newton está activada desde el principio y su ficha solo admite algunos iPhone; revisa la lista de dispositivos y el ajuste antes de contar con un uso totalmente local.**',
        items: [
          'Lo que la ficha no destaca: la [página de inicio](https://vxnewton.com) del sitio presenta una app para Mac, mientras que la app para iPhone solo está en la [App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807), y su [página de privacidad](https://vxnewton.com/privacy) dice que la búsqueda web está activada por defecto.',
          'Límite conocido: la ficha cita los iPhone 12 Pro y 13 Pro y el iPhone 14 y posteriores, pero ningún iPhone 12 o 13 estándar; está solo en inglés y muestra solo dos valoraciones de EE. UU.',
          'Cuidado: según la página de privacidad, los chats guardados, los archivos adjuntos y los ajustes pueden entrar en copias de seguridad de iCloud o del ordenador, y borrar un chat no elimina las copias de copias anteriores.',
          'Alternativas: [Fullmoon](/es/power-local-llm/fullmoon-review), [Ensu](/es/power-local-llm/ensu-review), [Haplo AI](/es/power-local-llm/haplo-ai-review) o [Enclave AI](/es/power-local-llm/enclave-ai-review).',
          'Lo que aporta esta página: la lista de dispositivos, el ajuste por defecto de la búsqueda web y la disponibilidad en la App Store en un solo lugar, con las afirmaciones del desarrollador atribuidas.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Newton.',
      },
      overview: {
        id: 'what-is-newton',
        title: '¿Qué es Newton?',
        content: [
          '**Newton es un asistente de chat para iPhone y iPad que, según su desarrollador, calcula sus respuestas en el dispositivo con el modelo abierto Gemma de Google, no necesita cuenta y no tiene límites de uso.** Según la ficha, puedes hacer preguntas, escribir, generar ideas, mantener tus conversaciones en un solo lugar y, desde la versión 2.0, subir fotos y archivos para preguntar sobre ellos.',
          'La App Store indica como vendedor a una persona física. El sitio [vxnewton.com](https://vxnewton.com) lleva el nombre VxNewton y su página de inicio describe una app para Mac en beta pública (versión 0.1.12, Apple Silicon, macOS 14 o posterior, 8 GB de RAM). Esta reseña cubre la app para iPhone y iPad; la beta para Mac se menciona solo como la describe el sitio, y la página de privacidad leída se titula «Privacy for iPhone».',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Newton se instala desde la App Store en iPhone y iPad.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Newton - Local AI Assistant en la App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            'Opción': 'Beta para Mac (según el sitio)',
            'Cómo conseguirla': '[Sección de descarga de vxnewton.com](https://vxnewton.com/#download), no revisada aquí',
          },
        ],
        note: 'Versión revisada: 2.0, indicada como actualizada el 19 de diciembre de 2026 por el servicio de consulta de Apple, la última actualización del desarrollador en el momento de la comprobación; primer lanzamiento el 12 de noviembre de 2026. La ficha muestra el precio como gratuito. PromptQuorum no instaló la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La ficha pide iOS 18.0 o posterior, un dispositivo compatible y hasta 2,7 GB de espacio; no publica ninguna cifra de RAM.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'iOS 18.0 o posterior',
          },
          {
            Elemento: 'iPhone citados',
            'Lo que dicen las fuentes': 'iPhone 12 Pro y 12 Pro Max, 13 Pro y 13 Pro Max, iPhone 14 y posteriores',
          },
          {
            Elemento: 'iPad citados',
            'Lo que dicen las fuentes': 'iPad (A16), iPad mini (A17 Pro y A20 Pro), iPad Air e iPad Pro con M1 o posterior',
          },
          {
            Elemento: 'Almacenamiento',
            'Lo que dicen las fuentes': 'Hasta 2,7 GB',
          },
          {
            Elemento: 'Idioma',
            'Lo que dicen las fuentes': 'Solo inglés (ficha)',
          },
          {
            Elemento: 'Modelo',
            'Lo que dicen las fuentes': 'Gemma, descargado al instalar la app o dentro de ella',
          },
          {
            Elemento: 'Internet',
            'Lo que dicen las fuentes': 'Para la descarga del modelo y la búsqueda web; el chat funciona sin conexión tras la descarga (ficha)',
          },
        ],
        note: 'No se publica un mínimo de RAM, así que se desconoce la velocidad en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto de abajo procede de la ficha o de las páginas del desarrollador; ninguno se ha probado.**',
        ],
        items: [
          '**Chat local.** Preguntas, redacción y lluvia de ideas con Gemma en el dispositivo, con las conversaciones guardadas en una barra lateral y borrables una a una.',
          '**Fotos y archivos.** Desde la versión 2.0 puedes subir fotos y archivos y preguntar sobre ellos; según la página de privacidad, la app guarda una copia procesada y nunca la envía fuera del iPhone.',
          '**Búsqueda web.** Búsqueda de DuckDuckGo cuando hacen falta datos recientes; activada por defecto y desactivable en Ajustes.',
          '**Sin cuenta.** Según la ficha, no hay registro ni límite de uso.',
          '**Cámara.** El acceso solo se solicita cuando eliges hacer una foto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la página de privacidad, Newton calcula todas las respuestas en el iPhone con Gemma y no envía las conversaciones a un centro de datos de IA remoto.** Para la búsqueda web redacta su propia consulta y la envía a DuckDuckGo, no tus prompts ni tus mensajes del chat.',
          'Los chats guardados, los adjuntos y los ajustes pueden incluirse en copias de seguridad de iCloud o del ordenador, según tu configuración. La etiqueta de privacidad de la App Store, una declaración del desarrollador que Apple no ha verificado, dice «Data Not Linked to You» e incluye el historial de búsqueda para análisis y funcionamiento de la app.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red ni el código de la app, y no encontró código fuente público.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de un iPhone de la lista** que quieren un asistente de chat gratuito sin cuenta.',
          '**Quienes aceptan la búsqueda web** como parte de la experiencia por defecto y saben dónde está el interruptor.',
          '**Lectores que quieren probar Gemma en un teléfono** sin configurar un modelo a mano.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** Las fuentes no publican ningún benchmark y PromptQuorum no ejecutó ningún prompt.',
          '**Detalles del modelo.** Las fuentes no dicen qué versión o tamaño de Gemma usa la app.',
          '**Afirmaciones de privacidad.** Las declaraciones sobre el procesamiento en el dispositivo no se contrastaron con el tráfico de red.',
          '**La beta para Mac.** No se revisaron sus condiciones de privacidad, sus fechas de actualización ni su descarga.',
          '**Trayectoria.** La app tiene seis semanas y la ficha muestra dos valoraciones.',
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
            App: '[Fullmoon](/es/power-local-llm/fullmoon-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App de chat de código abierto que ejecuta modelos pequeños con Apple MLX',
          },
          {
            App: '[Ensu](/es/power-local-llm/ensu-review)',
            Plataformas: 'Teléfono y ordenador',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'App de código abierto de Ente Labs que descarga modelos y admite imágenes',
          },
          {
            App: '[Haplo AI](/es/power-local-llm/haplo-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'De pago / código cerrado',
            'Diferencia principal': 'Descarga modelos abiertos y genera imágenes en el dispositivo',
          },
          {
            App: '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio / licencia': 'Descarga gratuita con suscripción opcional / código cerrado',
            'Diferencia principal': 'Modelos locales por defecto, modelos en la nube opcionales con Pro',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Newton.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Newton es gratis?',
            a: 'La ficha de la App Store muestra un precio de cero y el desarrollador lo presenta como un asistente gratuito sin límites de uso. PromptQuorum no comprobó posibles compras dentro de la app más allá de la ficha.',
          },
          {
            q: '¿Newton funciona sin conexión?',
            a: 'Según la ficha, el chat funciona sin conexión una vez descargada la app. La búsqueda web necesita conexión, igual que la primera descarga del modelo.',
          },
          {
            q: '¿Hay versión para Mac?',
            a: 'La página de inicio del sitio ofrece una descarga para Mac descrita como beta pública, versión 0.1.12, para Apple Silicon con macOS 14 o posterior. Es independiente de la app de la App Store y no se revisó aquí.',
          },
          {
            q: '¿Quién hace Newton?',
            a: 'La App Store indica un vendedor individual. Ni la ficha ni la página de privacidad dan dirección de empresa ni país, por lo que el directorio no muestra bandera de sede.',
          },
          {
            q: '¿Qué App Store ofrecen Newton y en qué idioma?',
            a: 'La ficha está solo en inglés. El servicio de consulta de Apple devolvió la ficha el 26 de diciembre de 2026 para las tiendas de EE. UU., Reino Unido, Japón, Corea, Brasil, China y Arabia Saudí, pero ninguna para Alemania, Francia ni España, donde la página de la tienda devolvió un error.',
          },
          {
            q: '¿Cuál es la última versión de Newton?',
            a: 'La versión 2.0, indicada como actualizada el 19 de diciembre de 2026 por el servicio de consulta de Apple. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Newton es un asistente gratuito y sin cuenta para iPhone y iPad que, según su desarrollador, responde en el dispositivo con Gemma y no envía los chats a un centro de datos remoto. En contra: la búsqueda web activada por defecto, solo algunos dispositivos listados, detalles del modelo sin publicar, una app nueva con dos valoraciones, una ficha solo en inglés y ninguna afirmación de privacidad comprobada aquí. Compara tu iPhone con la lista, decide sobre el interruptor de la búsqueda web y prueba la app con un chat sin importancia.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Newton en la App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — ficha, lista de dispositivos, etiqueta de privacidad y valoraciones, consultadas el 26 de diciembre de 2026.',
          '[Datos de consulta de Apple sobre Newton](https://itunes.apple.com/lookup?id=6813759807&country=us) — versión 2.0, fecha de actualización, notas de la versión y disponibilidad por tienda.',
          '[Sitio web de Newton](https://vxnewton.com) — página de inicio, soporte y notas de versión de la beta para Mac.',
          '[Página de privacidad de Newton](https://vxnewton.com/privacy) — procesamiento en el dispositivo, búsqueda web y copias de seguridad.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Fullmoon](/es/power-local-llm/fullmoon-review) — una app de chat con licencia MIT para dispositivos Apple que ejecuta modelos pequeños sin conexión.',
          '[Reseña de Ensu](/es/power-local-llm/ensu-review) — una app de chat local de código abierto de Ente Labs.',
          '[Reseña de Haplo AI](/es/power-local-llm/haplo-ai-review) — una app de chat e imágenes sin conexión para iPhone y Mac.',
          '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — un asistente para dispositivos Apple con modelos locales y un nivel en la nube opcional.',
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
    title: 'Avis Newton : IA locale sur iPhone, recherche web activée par défaut',
    seoTitle: 'Avis Newton : IA locale, recherche web activée d’office',
    intro: 'Newton est une application gratuite pour iPhone et iPad qui, selon son éditeur, répond directement sur l’appareil avec le modèle ouvert Gemma de Google. Cet avis repose sur la fiche de l’App Store, les données de consultation d’Apple, le site et la page de confidentialité de l’éditeur, lus le 26 décembre 2026 ; PromptQuorum n’a ni installé ni exécuté l’application.',
    metaDescription: 'Newton, assistant d’IA locale gratuit pour iPhone avec Gemma : recherche web activée par défaut, requêtes envoyées à DuckDuckGo. Appareils et limites.',
    twitterDescription: 'Newton, assistant d’IA locale gratuit pour iPhone avec Gemma : recherche web activée par défaut, requêtes envoyées à DuckDuckGo. Appareils et limites.',
    audience: 'Les lecteurs qui veulent savoir quels iPhone font tourner Newton, ce que la recherche web envoie à l’extérieur, ce que la fiche ne met pas en avant et quelles affirmations n’ont pas pu être vérifiées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Newton',
    targetKeywords: [
      'newton local ai assistant',
      'newton ia iphone',
      'newton gemma iphone',
      'vxnewton',
      'avis newton ia',
      'newton ia locale confidentialité',
      'newton recherche web duckduckgo',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton (version 2.0, indiquée comme mise à jour le 19 décembre 2026) est un assistant d’IA locale gratuit pour iPhone et iPad qui, selon son éditeur, exécute le modèle Gemma de Google sur l’appareil, mais dont la recherche web est activée par défaut.** L’éditeur affirme que la recherche n’envoie à DuckDuckGo que des requêtes rédigées par Newton lui-même et qu’on peut la désactiver dans les Réglages.',
    quickAnswerTop: {
      fr: {
        question: 'Newton envoie-t-il mes conversations dans le cloud ?',
        answer: 'Selon la page de confidentialité de l’éditeur, non : les réponses sont calculées sur l’iPhone et ne sont pas envoyées à un centre de données distant. L’exception est la recherche web, activée par défaut. Newton rédige sa propre requête et l’envoie à DuckDuckGo ; on peut la désactiver dans les Réglages.',
        bullets: [
          'Gratuit, sans compte, iOS 18.0 ou plus récent et un téléchargement pouvant atteindre 2,7 Go.',
          'Seuls certains iPhone sont listés : les modèles 12 Pro et 13 Pro et l’iPhone 14 et plus récents.',
          'Le chat fonctionne hors ligne après le téléchargement, d’après la fiche.',
          'La fiche est uniquement en anglais, et la page d’accueil du site présente une version Mac.',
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
        label: 'Avant d’installer Newton',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Newton ?',
        anchor: 'what-is-newton',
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
            text: 'Newton est un assistant gratuit pour iPhone et iPad qui, selon son éditeur, exécute Gemma sur l’appareil et utilise la recherche web de DuckDuckGo pour les faits récents.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis l’App Store, il télécharge son modèle et vous discutez sans compte. La recherche web est activée au départ et, selon l’éditeur, peut être désactivée dans les Réglages.',
          },
        ],
        items: [
          'Maintenance : la version 2.0 est indiquée comme mise à jour le 19 décembre 2026, après une première sortie le 12 novembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Recherche web : activée par défaut ; selon l’éditeur, seules les requêtes générées par Newton partent vers DuckDuckGo, pas vos messages.',
          'Appareils : la fiche cite les iPhone 12 Pro et 13 Pro, l’iPhone 14 et plus récents, ainsi que les iPad récents avec puce M1 ou plus récente.',
          'Éditeur : un vendeur individuel sur l’App Store ; les sources ne donnent ni adresse d’entreprise ni pays.',
          'Base : fiche de l’App Store, données de consultation, site et page de confidentialité lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Newton. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Newton',
        content: '**La recherche web de Newton est activée dès le départ et sa fiche ne prend en charge que certains iPhone ; vérifiez la liste des appareils et le réglage avant de compter sur un usage entièrement local.**',
        items: [
          'Ce que la fiche ne met pas en avant : la [page d’accueil](https://vxnewton.com) du site présente une application Mac, alors que l’application iPhone n’existe que sur l’[App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807), et sa [page de confidentialité](https://vxnewton.com/privacy) indique que la recherche web est activée par défaut.',
          'Limite connue : la fiche cite les iPhone 12 Pro et 13 Pro et l’iPhone 14 et plus récents, mais aucun iPhone 12 ou 13 standard ; elle est uniquement en anglais et n’affiche que deux notes américaines.',
          'À surveiller : selon la page de confidentialité, les conversations enregistrées, les pièces jointes et les réglages peuvent figurer dans les sauvegardes iCloud ou d’ordinateur, et supprimer une conversation n’efface pas les copies des sauvegardes antérieures.',
          'Alternatives : [Fullmoon](/fr/power-local-llm/fullmoon-review), [Ensu](/fr/power-local-llm/ensu-review), [Haplo AI](/fr/power-local-llm/haplo-ai-review) ou [Enclave AI](/fr/power-local-llm/enclave-ai-review).',
          'Ce que cette page apporte : la liste des appareils, le réglage par défaut de la recherche web et la disponibilité sur l’App Store au même endroit, avec les affirmations de l’éditeur attribuées.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Newton.',
      },
      overview: {
        id: 'what-is-newton',
        title: 'Qu’est-ce que Newton ?',
        content: [
          '**Newton est un assistant de discussion pour iPhone et iPad qui, selon son éditeur, calcule ses réponses sur l’appareil avec le modèle ouvert Gemma de Google, n’exige aucun compte et n’a pas de limite d’usage.** Selon la fiche, on peut poser des questions, écrire, chercher des idées, garder ses conversations au même endroit et, depuis la version 2.0, téléverser des photos et des fichiers pour les interroger.',
          'L’App Store indique comme vendeur une personne physique. Le site [vxnewton.com](https://vxnewton.com) porte le nom VxNewton, et sa page d’accueil décrit une application Mac en bêta publique (version 0.1.12, Apple Silicon, macOS 14 ou plus récent, 8 Go de RAM). Cet avis porte sur l’application iPhone et iPad ; la bêta Mac n’est mentionnée que telle que le site la décrit, et la page de confidentialité lue s’intitule « Privacy for iPhone ».',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Newton s’installe depuis l’App Store sur iPhone et iPad.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Newton - Local AI Assistant sur l’App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            Option: 'Bêta Mac (selon le site)',
            'Comment l’obtenir': '[Section de téléchargement de vxnewton.com](https://vxnewton.com/#download), non examinée ici',
          },
        ],
        note: 'Version examinée : 2.0, indiquée comme mise à jour le 19 décembre 2026 par le service de consultation d’Apple, soit la dernière mise à jour de l’éditeur au moment de la vérification ; première sortie le 12 novembre 2026. La fiche affiche un prix gratuit. PromptQuorum n’a pas installé l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La fiche demande iOS 18.0 ou plus récent, un appareil pris en charge et jusqu’à 2,7 Go d’espace ; elle ne publie aucune valeur de RAM.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS 18.0 ou plus récent',
          },
          {
            'Élément': 'iPhone cités',
            'Ce que disent les sources': 'iPhone 12 Pro et 12 Pro Max, 13 Pro et 13 Pro Max, iPhone 14 et plus récents',
          },
          {
            'Élément': 'iPad cités',
            'Ce que disent les sources': 'iPad (A16), iPad mini (A17 Pro et A20 Pro), iPad Air et iPad Pro avec M1 ou plus récent',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'Jusqu’à 2,7 Go',
          },
          {
            'Élément': 'Langue',
            'Ce que disent les sources': 'Anglais uniquement (fiche)',
          },
          {
            'Élément': 'Modèle',
            'Ce que disent les sources': 'Gemma, téléchargé à l’installation de l’application ou dans l’application',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Pour le téléchargement du modèle et la recherche web ; le chat fonctionne hors ligne après le téléchargement (fiche)',
          },
        ],
        note: 'Aucune RAM minimale n’est publiée : la vitesse sur votre appareil est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient de la fiche ou des pages de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Chat local.** Questions, rédaction et recherche d’idées avec Gemma sur l’appareil, conversations enregistrées dans une barre latérale et supprimables une à une.',
          '**Photos et fichiers.** Depuis la version 2.0, on peut téléverser des photos et des fichiers et les interroger ; selon la page de confidentialité, l’application en garde une copie traitée et ne l’envoie jamais hors de l’iPhone.',
          '**Recherche web.** Recherche DuckDuckGo quand des faits récents sont nécessaires ; activée par défaut et désactivable dans les Réglages.',
          '**Aucun compte.** Selon la fiche, pas d’inscription et pas de limite d’usage.',
          '**Appareil photo.** L’accès n’est demandé que lorsque vous choisissez de prendre une photo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la page de confidentialité, Newton calcule toutes les réponses sur l’iPhone avec Gemma et n’envoie pas les conversations à un centre de données d’IA distant.** Pour la recherche web, il rédige sa propre requête et l’envoie à DuckDuckGo, pas vos prompts ni vos messages.',
          'Les conversations enregistrées, les pièces jointes et les réglages peuvent figurer dans les sauvegardes iCloud ou d’ordinateur, selon vos réglages. L’étiquette de confidentialité de l’App Store, une déclaration du développeur non vérifiée par Apple, indique « Data Not Linked to You » et cite l’historique de recherche pour l’analyse et le fonctionnement de l’application.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code de l’application, et n’a trouvé aucun code source public.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’un iPhone listé** qui veulent un assistant de discussion gratuit sans compte.',
          '**Les personnes qui acceptent la recherche web** et savent où se trouve le réglage.',
          '**Les lecteurs qui veulent essayer Gemma sur un téléphone** sans installer un modèle à la main.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Les sources ne publient aucun benchmark et PromptQuorum n’a exécuté aucun prompt.',
          '**Détails du modèle.** Les sources ne disent pas quelle version ou taille de Gemma l’application utilise.',
          '**Affirmations de confidentialité.** Les déclarations sur le traitement sur l’appareil n’ont pas été vérifiées par le trafic réseau.',
          '**La bêta Mac.** Ses conditions de confidentialité, ses dates de mise à jour et son téléchargement n’ont pas été examinés.',
          '**Recul.** L’application a six semaines et la fiche affiche deux notes.',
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
            Application: '[Fullmoon](/fr/power-local-llm/fullmoon-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Application de chat open source qui exécute de petits modèles avec Apple MLX',
          },
          {
            Application: '[Ensu](/fr/power-local-llm/ensu-review)',
            Plateformes: 'Téléphone et ordinateur',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Application open source d’Ente Labs qui télécharge des modèles et accepte les images',
          },
          {
            Application: '[Haplo AI](/fr/power-local-llm/haplo-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Payant / code fermé',
            'Différence principale': 'Télécharge des modèles ouverts et génère des images sur l’appareil',
          },
          {
            Application: '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix / licence': 'Téléchargement gratuit avec abonnement optionnel / code fermé',
            'Différence principale': 'Modèles locaux par défaut, modèles cloud optionnels avec Pro',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes actuels sur chaque fiche. Aucune de ces applications n’a été testée face à Newton.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Newton est-il gratuit ?',
            a: 'La fiche de l’App Store affiche un prix nul et l’éditeur le présente comme un assistant gratuit sans limite d’usage. PromptQuorum n’a pas vérifié d’éventuels achats intégrés au-delà de la fiche.',
          },
          {
            q: 'Newton fonctionne-t-il hors ligne ?',
            a: 'D’après la fiche, le chat fonctionne hors ligne une fois l’application téléchargée. La recherche web exige une connexion, tout comme le premier téléchargement du modèle.',
          },
          {
            q: 'Existe-t-il une version Mac ?',
            a: 'La page d’accueil du site propose un téléchargement Mac décrit comme une bêta publique, version 0.1.12, pour Apple Silicon avec macOS 14 ou plus récent. Elle est distincte de l’application de l’App Store et n’a pas été examinée ici.',
          },
          {
            q: 'Qui édite Newton ?',
            a: 'L’App Store indique un vendeur individuel. Ni la fiche ni la page de confidentialité ne donnent d’adresse d’entreprise ni de pays : l’annuaire n’affiche donc pas de drapeau de siège.',
          },
          {
            q: 'Quels App Store proposent Newton, et dans quelle langue ?',
            a: 'La fiche est uniquement en anglais. Le service de consultation d’Apple a renvoyé la fiche le 26 décembre 2026 pour les boutiques des États-Unis, du Royaume-Uni, du Japon, de la Corée, du Brésil, de la Chine et de l’Arabie saoudite, mais aucune pour l’Allemagne, la France et l’Espagne, où la page de la boutique renvoie une erreur.',
          },
          {
            q: 'Quelle est la dernière version de Newton ?',
            a: 'La version 2.0, indiquée comme mise à jour le 19 décembre 2026 par le service de consultation d’Apple. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Newton est un assistant gratuit et sans compte pour iPhone et iPad qui, selon son éditeur, répond sur l’appareil avec Gemma et n’envoie pas les conversations à un centre de données distant. En face : une recherche web activée par défaut, seulement quelques appareils listés, des détails du modèle non publiés, une application récente avec deux notes, une fiche uniquement en anglais et aucune affirmation de confidentialité testée ici. Comparez votre iPhone à la liste, décidez du réglage de la recherche web, puis essayez l’application avec une conversation sans enjeu.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Newton sur l’App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — fiche, liste des appareils, étiquette de confidentialité et notes, vérifiées le 26 décembre 2026.',
          '[Données de consultation d’Apple sur Newton](https://itunes.apple.com/lookup?id=6813759807&country=us) — version 2.0, date de mise à jour, notes de version et disponibilité par boutique.',
          '[Site de Newton](https://vxnewton.com) — page d’accueil, assistance et notes de version de la bêta Mac.',
          '[Page de confidentialité de Newton](https://vxnewton.com/privacy) — traitement sur l’appareil, recherche web et sauvegardes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Fullmoon](/fr/power-local-llm/fullmoon-review) — une application de chat sous licence MIT pour appareils Apple qui exécute de petits modèles hors ligne.',
          '[Avis Ensu](/fr/power-local-llm/ensu-review) — une application de chat local open source d’Ente Labs.',
          '[Avis Haplo AI](/fr/power-local-llm/haplo-ai-review) — une application de chat et d’images hors ligne pour iPhone et Mac.',
          '[Avis Enclave AI](/fr/power-local-llm/enclave-ai-review) — un assistant pour appareils Apple avec modèles locaux et niveau cloud optionnel.',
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
    title: 'Newtonレビュー：Web検索が初期設定でオンのiPhoneローカルAI',
    seoTitle: 'Newtonレビュー：Web検索が初期オンのローカルAI',
    intro: 'NewtonはiPhoneとiPad向けの無料アプリで、開発元によるとGoogleのオープンウェイトモデルGemmaを端末上で動かして回答します。本レビューは2026年12月26日に確認したApp Storeの掲載情報、Appleの照会データ、開発元のサイトとプライバシーページに基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: 'Gemmaを使う無料のiPhone向けローカルAIアシスタントNewtonは、Web検索が初期状態でオンで、検索語をDuckDuckGoに送ります。対応機種と制限を解説します。',
    twitterDescription: 'Gemmaを使う無料のiPhone向けローカルAIアシスタントNewtonは、Web検索が初期状態でオンで、検索語をDuckDuckGoに送ります。対応機種と制限を解説します。',
    audience: 'NewtonがどのiPhoneで動くか、Web検索が外部に何を送るか、掲載情報が前面に出していない点は何か、確認できなかった主張は何かを知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Newton レビュー',
    targetKeywords: [
      'newton local ai assistant',
      'newton ai iphone',
      'newton gemma iphone',
      'vxnewton',
      'newton aiレビュー',
      'newton ローカルai プライバシー',
      'newton duckduckgo web検索',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton（バージョン2.0、2026年12月19日更新と表示）はiPhoneとiPad向けの無料のローカルAIアシスタントで、開発元によるとGoogleのGemmaモデルを端末上で動かしますが、Web検索は初期設定でオンです。** 開発元は、検索でDuckDuckGoに送られるのはNewton自身が作成した検索語だけで、設定でオフにできると説明しています。',
    quickAnswerTop: {
      ja: {
        question: 'Newtonはチャットをクラウドに送りますか？',
        answer: '開発元のプライバシーページによると、送りません。回答はiPhone上で計算され、遠隔のデータセンターには送られません。例外は初期設定でオンのWeb検索です。Newtonは自分で検索語を作ってDuckDuckGoで検索し、設定でオフにできます。',
        bullets: [
          '無料、アカウント不要、iOS 18.0以降で、ダウンロードは最大2.7GBです。',
          '掲載されているのは一部のiPhoneのみで、12 Proと13 Proの各モデル、およびiPhone 14以降です。',
          '掲載情報によると、ダウンロード後はオフラインでチャットできます。',
          '掲載情報は英語のみで、サイトのトップページにはMac版が紹介されています。',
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
        label: 'Newtonをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Newtonとは',
        anchor: 'what-is-newton',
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
            text: 'Newtonは、開発元によるとGemmaを端末上で動かし、最新情報が必要なときはDuckDuckGoのWeb検索を使う、iPhoneとiPad向けの無料アシスタントです。',
          },
          {
            type: 'plain-terms',
            text: 'App Storeからインストールするとモデルがダウンロードされ、アカウントなしでチャットできます。Web検索は最初からオンで、開発元によると設定でオフにできます。',
          },
        ],
        items: [
          '保守状況：バージョン2.0は2026年12月19日更新と表示され、初回公開は2026年11月12日です。更新停止の警告は該当しません。',
          'Web検索：初期設定でオン。開発元によると、DuckDuckGoに送られるのはNewtonが作った検索語のみで、ユーザーのメッセージではありません。',
          '対応機種：掲載情報にはiPhone 12 Pro・13 Pro、iPhone 14以降、M1チップ以降の最近のiPadが挙がっています。',
          '開発元：App Storeでは個人の販売者で、情報源に会社の住所や国の記載はありません。',
          '根拠：2026年12月26日に確認したApp Storeの掲載情報、照会データ、サイト、プライバシーページ。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはNewtonをインストール・実行・計測していません。以下の速度・品質・プライバシーに関する記述は開発元自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Newtonをインストールする前に',
        content: '**NewtonのWeb検索は最初からオンで、掲載情報が対応するiPhoneも一部だけです。完全にローカルで使えると考える前に、対応機種の一覧と設定のスイッチを確認してください。**',
        items: [
          '掲載情報が前面に出していない点：サイトの[トップページ](https://vxnewton.com)はMacアプリを紹介していますが、iPhoneアプリは[App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)にしかなく、[プライバシーページ](https://vxnewton.com/privacy)にはWeb検索が初期設定でオンと書かれています。',
          '既知の制限：掲載情報にはiPhone 12 Pro・13 Proの各モデルとiPhone 14以降が挙がっていますが、通常のiPhone 12や13はありません。英語のみで、米国の評価は2件だけです。',
          '注意点：プライバシーページによると、保存したチャット、添付ファイル、設定はiCloudやコンピュータのバックアップに含まれる場合があり、チャットを削除しても過去のバックアップ内のコピーは消えません。',
          '代替候補：[Fullmoon](/ja/power-local-llm/fullmoon-review)、[Ensu](/ja/power-local-llm/ensu-review)、[Haplo AI](/ja/power-local-llm/haplo-ai-review)、[Enclave AI](/ja/power-local-llm/enclave-ai-review)。',
          'このページで分かること：対応機種、Web検索の初期設定、App Storeでの提供状況を1か所にまとめ、開発元の説明は開発元のものとして示しています。',
        ],
        note: '2026年12月26日に確認しました。PromptQuorumはNewtonをインストール・テストしていません。',
      },
      overview: {
        id: 'what-is-newton',
        title: 'Newtonとは',
        content: [
          '**Newtonは、開発元によるとGoogleのオープンウェイトモデルGemmaで端末上で回答を計算し、アカウント不要で利用回数の制限もない、iPhoneとiPad向けのチャットアシスタントです。** 掲載情報によると、質問、文章作成、アイデア出しができ、会話を1か所にまとめられ、バージョン2.0からは写真やファイルをアップロードして質問できます。',
          'App Storeの販売者は個人と表示されています。サイト[vxnewton.com](https://vxnewton.com)はVxNewtonという名称で、トップページにはパブリックベータのMacアプリ（バージョン0.1.12、Apple Silicon、macOS 14以降、RAM 8GB）が紹介されています。本レビューの対象はiPhoneとiPad向けアプリで、Macベータはサイトの説明をそのまま紹介するにとどめます。確認したプライバシーページのタイトルは「Privacy for iPhone」です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**NewtonはiPhoneとiPadのApp Storeからインストールします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhoneとiPad',
            '入手方法': '[App Storeの Newton - Local AI Assistant](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            '項目': 'Macベータ（サイトの説明）',
            '入手方法': '[vxnewton.comのダウンロード欄](https://vxnewton.com/#download)。本レビューでは未確認',
          },
        ],
        note: '確認したバージョン：2.0。Appleの照会サービスで2026年12月19日更新と表示されており、確認時点での最新のアップストリーム更新です。初回公開は2026年11月12日です。掲載情報の価格は無料です。PromptQuorumはアプリをインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**掲載情報はiOS 18.0以降、対応機種、最大2.7GBの空き容量を求めており、RAMの数値は公開していません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'iOS 18.0以降',
          },
          {
            '項目': '対応iPhone',
            '情報源の記載': 'iPhone 12 ProとPro Max、13 ProとPro Max、iPhone 14以降',
          },
          {
            '項目': '対応iPad',
            '情報源の記載': 'iPad（A16）、iPad mini（A17 ProとA20 Pro）、M1以降のiPad AirとiPad Pro',
          },
          {
            '項目': 'ストレージ',
            '情報源の記載': '最大2.7GB',
          },
          {
            '項目': '言語',
            '情報源の記載': '英語のみ（掲載情報）',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'Gemma。アプリのインストール時またはアプリ内でダウンロード',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': 'モデルのダウンロードとWeb検索に必要。ダウンロード後はオフラインでチャット可能（掲載情報）',
          },
        ],
        note: '最小RAMは公開されていないため、お使いの端末での速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報または開発元のページに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          '**ローカルチャット。** 端末上のGemmaで質問、文章作成、アイデア出しができ、会話はサイドバーに保存されて1件ずつ削除できます。',
          '**写真とファイル。** バージョン2.0から写真やファイルをアップロードして質問できます。プライバシーページによると、アプリは処理済みのコピーを保持し、iPhoneの外には送りません。',
          '**Web検索。** 最新情報が必要なときにDuckDuckGoで検索します。初期設定でオンで、設定でオフにできます。',
          '**アカウント不要。** 掲載情報によると、登録も利用回数の制限もありません。',
          '**カメラ。** 写真を撮ることを選んだときだけアクセスを求めます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーページによると、Newtonはすべての回答をiPhone上のGemmaで計算し、会話を遠隔のAIデータセンターには送りません。** Web検索では自分で作成した検索語をDuckDuckGoに送り、プロンプトやチャットのメッセージは送りません。',
          '保存したチャット、添付ファイル、設定は、設定によってはiCloudやコンピュータのバックアップに含まれます。App Storeのプライバシーラベルは、Appleが確認していない開発元の回答で、「Data Not Linked to You」とされ、検索履歴が分析とアプリの機能のために使われると記されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元自身の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信やアプリのコードを調べておらず、公開されたソースコードも見つけられませんでした。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**対応機種のiPhoneを持っていて、**アカウント不要の無料チャットアシスタントがほしい人。',
          '**Web検索が初期設定で含まれることを受け入れ、**スイッチの場所を知っている人。',
          '**手動でモデルを設定せずに、**スマートフォンでGemmaを試したい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** 情報源はベンチマークを公開しておらず、PromptQuorumもプロンプトを実行していません。',
          '**モデルの詳細。** アプリが使うGemmaのバージョンやサイズは情報源に記載がありません。',
          '**プライバシーの主張。** 端末上での処理に関する説明は、ネットワーク通信と照合していません。',
          '**Macベータ。** プライバシー条件、更新日、ダウンロードは確認していません。',
          '**実績。** 公開から6週間で、掲載情報の評価は2件です。',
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
            'アプリ': '[Fullmoon](/ja/power-local-llm/fullmoon-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'Apple MLXで小型モデルを動かすオープンソースのチャットアプリ',
          },
          {
            'アプリ': '[Ensu](/ja/power-local-llm/ensu-review)',
            '対応OS': 'スマートフォンとパソコン',
            '料金／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'モデルをダウンロードし画像入力にも対応する、Ente Labsのオープンソースアプリ',
          },
          {
            'アプリ': '[Haplo AI](/ja/power-local-llm/haplo-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '有料／クローズドソース',
            '主な違い': 'オープンモデルをダウンロードし、端末上で画像生成もできる',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            '対応OS': 'iPhone、iPad、Mac',
            '料金／ライセンス': '無料ダウンロード＋任意のサブスクリプション／クローズドソース',
            '主な違い': '標準はローカルモデルで、Proではクラウドモデルも選べる',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの現在の料金・ライセンス・対応OSは各掲載ページで確認してください。いずれもNewtonとは比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Newtonは無料ですか？',
            a: 'App Storeの掲載情報は価格が0で、開発元も利用回数に制限のない無料のアシスタントと説明しています。掲載情報以外のアプリ内課金の有無は、PromptQuorumは確認していません。',
          },
          {
            q: 'Newtonはオフラインで使えますか？',
            a: '掲載情報によると、アプリをダウンロードした後はオフラインでチャットできます。Web検索と最初のモデルのダウンロードにはネット接続が必要です。',
          },
          {
            q: 'Mac版はありますか？',
            a: 'サイトのトップページに、Apple Silicon・macOS 14以降向けのパブリックベータ（バージョン0.1.12）と説明されたMac版のダウンロードがあります。App Storeのアプリとは別物で、本レビューでは確認していません。',
          },
          {
            q: 'Newtonを作っているのは誰ですか？',
            a: 'App Storeには個人の販売者が表示されています。掲載情報にもプライバシーページにも会社の住所や国の記載がないため、ディレクトリには本拠地の国旗を表示していません。',
          },
          {
            q: '日本のApp Storeでは日本語で使えますか？',
            a: '掲載情報は英語のみです。Appleの照会サービスは、2026年12月26日に米国、英国、日本、韓国、ブラジル、中国、サウジアラビアのストアで掲載を返しましたが、ドイツ、フランス、スペインでは掲載がなく、ストアのページはエラーを返しました。日本のストアでも英語表示のみです。',
          },
          {
            q: 'Newtonの最新バージョンは？',
            a: 'Appleの照会サービスで2026年12月19日更新と表示されているバージョン2.0です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Newtonは、開発元によるとGemmaで端末上で回答し、チャットを遠隔のデータセンターに送らない、アカウント不要で無料のiPhone・iPad向けアシスタントです。一方で、Web検索は初期設定でオン、対応機種は一部のみ、モデルの詳細は非公開、公開から日が浅く評価は2件、掲載情報は英語のみで、プライバシーに関する主張はここでは検証していません。まず自分のiPhoneが一覧にあるか確認し、Web検索のスイッチをどうするか決めたうえで、機密性のないチャットで試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのNewton](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — 掲載情報、対応機種、プライバシーラベル、評価。2026年12月26日に確認。',
          '[AppleのNewton照会データ](https://itunes.apple.com/lookup?id=6813759807&country=us) — バージョン2.0、更新日、リリースノート、ストアごとの提供状況。',
          '[Newtonの公式サイト](https://vxnewton.com) — トップページ、サポート、Macベータのリリースノート。',
          '[Newtonのプライバシーページ](https://vxnewton.com/privacy) — 端末上の処理、Web検索、バックアップ。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Fullmoonレビュー](/ja/power-local-llm/fullmoon-review) — 小型モデルをオフラインで動かす、MITライセンスのApple端末向けチャットアプリ。',
          '[Ensuレビュー](/ja/power-local-llm/ensu-review) — Ente Labsのオープンソースのローカルチャットアプリ。',
          '[Haplo AIレビュー](/ja/power-local-llm/haplo-ai-review) — iPhoneとMac向けのオフラインのチャット・画像アプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — ローカルモデルと任意のクラウド層を備えたApple端末向けアシスタント。',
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
    title: 'Análise do Newton: IA local no iPhone com busca na web ativada',
    seoTitle: 'Análise do Newton: IA local, busca na web ativada',
    intro: 'O Newton é um app gratuito para iPhone e iPad que, segundo o desenvolvedor, responde no próprio aparelho com o modelo aberto Gemma, do Google. Esta análise reflete a página da App Store, os dados de consulta da Apple, o site e a página de privacidade do desenvolvedor, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O Newton, assistente de IA local gratuito para iPhone com Gemma, vem com busca na web ativada e envia consultas ao DuckDuckGo. Aparelhos e limites.',
    twitterDescription: 'O Newton, assistente de IA local gratuito para iPhone com Gemma, vem com busca na web ativada e envia consultas ao DuckDuckGo. Aparelhos e limites.',
    audience: 'Quem quer saber quais iPhones executam o Newton, o que a busca na web envia para fora, o que a página da loja não destaca e quais afirmações não puderam ser conferidas.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Newton',
    targetKeywords: [
      'newton local ai assistant',
      'newton ia iphone',
      'newton gemma iphone',
      'vxnewton',
      'análise newton ia',
      'newton ia local privacidade',
      'newton busca web duckduckgo',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**O Newton (versão 2.0, indicada como atualizada em 19 de dezembro de 2026) é um assistente de IA local gratuito para iPhone e iPad que, segundo o desenvolvedor, executa o modelo Gemma do Google no aparelho, mas com a busca na web ativada por padrão.** O desenvolvedor diz que a busca envia ao DuckDuckGo apenas consultas que o próprio Newton escreve e que dá para desativá-la em Ajustes.',
    quickAnswerTop: {
      pt: {
        question: 'O Newton envia meus chats para a nuvem?',
        answer: 'Segundo a página de privacidade do desenvolvedor, não: as respostas são calculadas no iPhone e não são enviadas a um data center remoto. A exceção é a busca na web, ativada por padrão. O Newton escreve a própria consulta e a envia ao DuckDuckGo; é possível desativá-la em Ajustes.',
        bullets: [
          'Gratuito, sem conta, com iOS 18.0 ou posterior e download de até 2,7 GB.',
          'Só alguns iPhones constam: os modelos 12 Pro e 13 Pro e o iPhone 14 e posteriores.',
          'O chat funciona offline depois do download, segundo a página da loja.',
          'A página da loja está só em inglês e a página inicial do site apresenta uma versão para Mac.',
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
        label: 'Antes de instalar o Newton',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Newton?',
        anchor: 'what-is-newton',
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
            text: 'O Newton é um assistente gratuito para iPhone e iPad que, segundo o desenvolvedor, executa o Gemma no aparelho e usa a busca na web do DuckDuckGo para fatos atuais.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala pela App Store, o app baixa o modelo e você conversa sem conta. A busca na web começa ativada e, segundo o desenvolvedor, pode ser desativada em Ajustes.',
          },
        ],
        items: [
          'Manutenção: a versão 2.0 consta como atualizada em 19 de dezembro de 2026, após o primeiro lançamento em 12 de novembro de 2026; não se aplica aviso de projeto abandonado.',
          'Busca na web: ativada por padrão; segundo o desenvolvedor, só as consultas geradas pelo Newton vão ao DuckDuckGo, não as suas mensagens.',
          'Aparelhos: a página cita os iPhones 12 Pro e 13 Pro, o iPhone 14 e posteriores e iPads recentes com chip M1 ou posterior.',
          'Desenvolvedor: um vendedor individual na App Store; as fontes não informam endereço de empresa nem país.',
          'Base: página da App Store, dados de consulta, site e página de privacidade lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Newton. As afirmações sobre velocidade, qualidade e privacidade abaixo são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Newton',
        content: '**A busca na web do Newton vem ativada desde o início e a página da loja aceita só alguns iPhones; confira a lista de aparelhos e a opção em Ajustes antes de contar com uso totalmente local.**',
        items: [
          'O que a página da loja não destaca: a [página inicial](https://vxnewton.com) do site apresenta um app para Mac, enquanto o app para iPhone só está na [App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807), e a [página de privacidade](https://vxnewton.com/privacy) diz que a busca na web vem ativada por padrão.',
          'Limite conhecido: a página cita os iPhones 12 Pro e 13 Pro e o iPhone 14 e posteriores, mas nenhum iPhone 12 ou 13 comum; está só em inglês e mostra apenas duas avaliações dos EUA.',
          'Cuidado: segundo a página de privacidade, chats salvos, anexos e ajustes podem entrar em backups do iCloud ou do computador, e apagar um chat não remove cópias de backups anteriores.',
          'Alternativas: [Fullmoon](/pt/power-local-llm/fullmoon-review), [Ensu](/pt/power-local-llm/ensu-review), [Haplo AI](/pt/power-local-llm/haplo-ai-review) ou [Enclave AI](/pt/power-local-llm/enclave-ai-review).',
          'O que esta página acrescenta: lista de aparelhos, padrão da busca na web e disponibilidade na App Store em um só lugar, com as afirmações do desenvolvedor atribuídas.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Newton.',
      },
      overview: {
        id: 'what-is-newton',
        title: 'O que é o Newton?',
        content: [
          '**O Newton é um assistente de chat para iPhone e iPad que, segundo o desenvolvedor, calcula as respostas no aparelho com o modelo aberto Gemma, do Google, não exige conta e não tem limite de uso.** Segundo a página da loja, você pode fazer perguntas, escrever, buscar ideias, manter as conversas em um só lugar e, desde a versão 2.0, enviar fotos e arquivos para perguntar sobre eles.',
          'A App Store lista como vendedor uma pessoa física. O site [vxnewton.com](https://vxnewton.com) usa o nome VxNewton, e sua página inicial descreve um app para Mac em beta público (versão 0.1.12, Apple Silicon, macOS 14 ou posterior, 8 GB de RAM). Esta análise cobre o app para iPhone e iPad; o beta para Mac é citado apenas como o site o descreve, e a página de privacidade lida se chama “Privacy for iPhone”.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Newton é instalado pela App Store no iPhone e no iPad.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Newton - Local AI Assistant na App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            'Opção': 'Beta para Mac (segundo o site)',
            'Como obter': '[Seção de download de vxnewton.com](https://vxnewton.com/#download), não analisada aqui',
          },
        ],
        note: 'Versão analisada: 2.0, indicada como atualizada em 19 de dezembro de 2026 pelo serviço de consulta da Apple, a última atualização do desenvolvedor no momento da verificação; primeiro lançamento em 12 de novembro de 2026. A página da loja mostra o preço como gratuito. A PromptQuorum não instalou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A página da loja pede iOS 18.0 ou posterior, um aparelho compatível e até 2,7 GB de espaço; não publica valor de RAM.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'iOS 18.0 ou posterior',
          },
          {
            Item: 'iPhones citados',
            'O que as fontes dizem': 'iPhone 12 Pro e 12 Pro Max, 13 Pro e 13 Pro Max, iPhone 14 e posteriores',
          },
          {
            Item: 'iPads citados',
            'O que as fontes dizem': 'iPad (A16), iPad mini (A17 Pro e A20 Pro), iPad Air e iPad Pro com M1 ou posterior',
          },
          {
            Item: 'Armazenamento',
            'O que as fontes dizem': 'Até 2,7 GB',
          },
          {
            Item: 'Idioma',
            'O que as fontes dizem': 'Somente inglês (página da loja)',
          },
          {
            Item: 'Modelo',
            'O que as fontes dizem': 'Gemma, baixado ao instalar o app ou dentro dele',
          },
          {
            Item: 'Internet',
            'O que as fontes dizem': 'Para o download do modelo e a busca na web; o chat funciona offline após o download (página da loja)',
          },
        ],
        note: 'Não há mínimo de RAM publicado, então a velocidade no seu aparelho é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem da página da loja ou das páginas do desenvolvedor; nenhum foi testado.**',
        ],
        items: [
          '**Chat local.** Perguntas, redação e brainstorming com o Gemma no aparelho, com conversas salvas em uma barra lateral e apagáveis uma a uma.',
          '**Fotos e arquivos.** Desde a versão 2.0 dá para enviar fotos e arquivos e perguntar sobre eles; segundo a página de privacidade, o app guarda uma cópia processada e nunca a envia para fora do iPhone.',
          '**Busca na web.** Busca do DuckDuckGo quando são necessários fatos atuais; ativada por padrão e desativável em Ajustes.',
          '**Sem conta.** Segundo a página da loja, não há cadastro nem limite de uso.',
          '**Câmera.** O acesso só é pedido quando você escolhe tirar uma foto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a página de privacidade, o Newton calcula todas as respostas no iPhone com o Gemma e não envia as conversas a um data center de IA remoto.** Para a busca na web, escreve a própria consulta e a envia ao DuckDuckGo, não os seus prompts nem as mensagens do chat.',
          'Chats salvos, anexos e ajustes podem entrar em backups do iCloud ou do computador, conforme as suas configurações. O rótulo de privacidade da App Store, uma resposta do desenvolvedor não verificada pela Apple, diz “Data Not Linked to You” e lista o histórico de busca para análise e funcionamento do app.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código do app e não encontrou código-fonte público.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de um iPhone da lista** que querem um assistente de chat gratuito e sem conta.',
          '**Quem aceita a busca na web** como parte da experiência padrão e sabe onde fica a opção.',
          '**Leitores que querem experimentar o Gemma no celular** sem configurar um modelo manualmente.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** As fontes não publicam benchmark e a PromptQuorum não executou prompts.',
          '**Detalhes do modelo.** As fontes não dizem qual versão ou tamanho do Gemma o app usa.',
          '**Afirmações de privacidade.** As declarações sobre processamento no aparelho não foram conferidas com o tráfego de rede.',
          '**O beta para Mac.** Termos de privacidade, datas de atualização e download não foram analisados.',
          '**Histórico.** O app tem seis semanas e a página da loja mostra duas avaliações.',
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
            App: '[Fullmoon](/pt/power-local-llm/fullmoon-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'App de chat de código aberto que executa modelos pequenos com Apple MLX',
          },
          {
            App: '[Ensu](/pt/power-local-llm/ensu-review)',
            Plataformas: 'Celular e computador',
            'Preço / licença': 'Gratuito / AGPL-3.0',
            'Principal diferença': 'App de código aberto da Ente Labs que baixa modelos e aceita imagens',
          },
          {
            App: '[Haplo AI](/pt/power-local-llm/haplo-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Pago / código fechado',
            'Principal diferença': 'Baixa modelos abertos e gera imagens no aparelho',
          },
          {
            App: '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço / licença': 'Download gratuito com assinatura opcional / código fechado',
            'Principal diferença': 'Modelos locais por padrão, modelos na nuvem opcionais no Pro',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Newton.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Newton é gratuito?',
            a: 'A página da App Store mostra preço zero e o desenvolvedor o apresenta como um assistente gratuito sem limite de uso. A PromptQuorum não verificou compras dentro do app além da página da loja.',
          },
          {
            q: 'O Newton funciona offline?',
            a: 'Segundo a página da loja, o chat funciona offline depois que o app é baixado. A busca na web precisa de conexão, assim como o primeiro download do modelo.',
          },
          {
            q: 'Existe versão para Mac?',
            a: 'A página inicial do site oferece um download para Mac descrito como beta público, versão 0.1.12, para Apple Silicon com macOS 14 ou posterior. É separado do app da App Store e não foi analisado aqui.',
          },
          {
            q: 'Quem faz o Newton?',
            a: 'A App Store lista um vendedor individual. Nem a página da loja nem a página de privacidade informam endereço de empresa ou país, por isso o diretório não mostra bandeira de sede.',
          },
          {
            q: 'Quais App Stores listam o Newton, e em que idioma?',
            a: 'A página da loja está só em inglês. O serviço de consulta da Apple devolveu a página em 26 de dezembro de 2026 para as lojas dos EUA, do Reino Unido, do Japão, da Coreia, do Brasil, da China e da Arábia Saudita, mas nenhuma para Alemanha, França e Espanha, onde a página da loja retornou erro.',
          },
          {
            q: 'Qual é a última versão do Newton?',
            a: 'A versão 2.0, indicada como atualizada em 19 de dezembro de 2026 pelo serviço de consulta da Apple. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Newton é um assistente gratuito e sem conta para iPhone e iPad que, segundo o desenvolvedor, responde no aparelho com o Gemma e não envia os chats a um data center remoto. Do outro lado: busca na web ativada por padrão, apenas alguns aparelhos listados, detalhes do modelo não publicados, um app novo com duas avaliações, página da loja só em inglês e nenhuma afirmação de privacidade testada aqui. Compare o seu iPhone com a lista, decida sobre a opção da busca na web e experimente com um chat sem importância.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Newton na App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — página da loja, lista de aparelhos, rótulo de privacidade e avaliações, consultados em 26 de dezembro de 2026.',
          '[Dados de consulta da Apple sobre o Newton](https://itunes.apple.com/lookup?id=6813759807&country=us) — versão 2.0, data da atualização, notas da versão e disponibilidade por loja.',
          '[Site do Newton](https://vxnewton.com) — página inicial, suporte e notas de versão do beta para Mac.',
          '[Página de privacidade do Newton](https://vxnewton.com/privacy) — processamento no aparelho, busca na web e backups.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Fullmoon](/pt/power-local-llm/fullmoon-review) — um app de chat com licença MIT para aparelhos Apple que executa modelos pequenos offline.',
          '[Análise do Ensu](/pt/power-local-llm/ensu-review) — um app de chat local de código aberto da Ente Labs.',
          '[Análise do Haplo AI](/pt/power-local-llm/haplo-ai-review) — um app de chat e imagens offline para iPhone e Mac.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — um assistente para aparelhos Apple com modelos locais e um nível em nuvem opcional.',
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
    title: 'مراجعة Newton: ذكاء اصطناعي محلي على iPhone مع بحث ويب مفعّل افتراضيًا',
    seoTitle: 'مراجعة Newton: ذكاء اصطناعي محلي وبحث الويب مفعّل',
    intro: 'Newton تطبيق مجاني لهاتف iPhone وجهاز iPad يجيب، بحسب مطوّره، على الجهاز نفسه باستخدام نموذج Gemma المفتوح الأوزان من Google. تعكس هذه المراجعة صفحة App Store وبيانات الاستعلام من Apple وموقع المطوّر وصفحة الخصوصية لديه، وقد قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Newton مساعد ذكاء اصطناعي محلي مجاني لهاتف iPhone مبني على Gemma، وبحث الويب فيه مفعّل افتراضيًا ويرسل الاستعلامات إلى DuckDuckGo.',
    twitterDescription: 'Newton مساعد ذكاء اصطناعي محلي مجاني لهاتف iPhone مبني على Gemma، وبحث الويب فيه مفعّل افتراضيًا ويرسل الاستعلامات إلى DuckDuckGo.',
    audience: 'من يريد معرفة أي أجهزة iPhone تشغّل Newton، وما الذي يرسله بحث الويب إلى الخارج، وما الذي لا تبرزه صفحة المتجر، وأي ادعاءات تعذّر التحقق منها.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Newton',
    targetKeywords: [
      'newton local ai assistant',
      'newton ai iphone',
      'newton gemma iphone',
      'vxnewton',
      'مراجعة newton',
      'newton ذكاء اصطناعي محلي خصوصية',
      'newton بحث duckduckgo',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton (الإصدار 2.0، المعروض كمحدَّث في 19 ديسمبر 2026) مساعد ذكاء اصطناعي محلي مجاني لهاتف iPhone وجهاز iPad يشغّل، بحسب مطوّره، نموذج Gemma من Google على الجهاز، لكن بحث الويب مفعّل افتراضيًا.** يقول المطوّر إن البحث يرسل إلى DuckDuckGo فقط استعلامات يكتبها Newton بنفسه، وإنه يمكن إيقافه من الإعدادات.',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Newton محادثاتي إلى السحابة؟',
        answer: 'بحسب صفحة الخصوصية لدى المطوّر، لا: تُحسب الردود على iPhone ولا تُرسل إلى مركز بيانات بعيد. الاستثناء هو بحث الويب المفعّل افتراضيًا، إذ يكتب Newton استعلام بحث خاصًا به ويبحث به في DuckDuckGo، ويمكن إيقافه من الإعدادات.',
        bullets: [
          'مجاني وبلا حساب، ويتطلب iOS 18.0 أو أحدث وتنزيلًا يصل إلى 2.7 غيغابايت.',
          'لا يُذكر إلا بعض أجهزة iPhone: طرازات 12 Pro و13 Pro وiPhone 14 وما بعده.',
          'بحسب صفحة المتجر، تعمل المحادثة دون اتصال بعد التنزيل.',
          'صفحة المتجر بالإنجليزية فقط، والصفحة الرئيسية للموقع تعرض نسخة لنظام Mac.',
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
        label: 'قبل تثبيت Newton',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Newton؟',
        anchor: 'what-is-newton',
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
            text: 'Newton مساعد مجاني لهاتف iPhone وجهاز iPad يشغّل، بحسب مطوّره، Gemma على الجهاز ويستخدم بحث الويب من DuckDuckGo عند الحاجة إلى معلومات حديثة.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من App Store فينزّل نموذجه وتتحدث دون حساب. بحث الويب يبدأ مفعّلًا، ويمكن بحسب المطوّر إيقافه من الإعدادات.',
          },
        ],
        items: [
          'الصيانة: الإصدار 2.0 معروض كمحدَّث في 19 ديسمبر 2026 بعد أول إصدار في 12 نوفمبر 2026؛ ولا ينطبق تحذير المشروع المتوقف.',
          'بحث الويب: مفعّل افتراضيًا؛ يقول المطوّر إن ما يذهب إلى DuckDuckGo هو الاستعلامات التي يولّدها Newton فقط، لا رسائلك.',
          'الأجهزة: تذكر صفحة المتجر طرازات iPhone 12 Pro و13 Pro وiPhone 14 وما بعده وأجهزة iPad الحديثة بمعالج M1 أو أحدث.',
          'المطوّر: بائع فرد على App Store؛ ولا تذكر المصادر عنوان شركة ولا بلدًا.',
          'الأساس: صفحة App Store وبيانات الاستعلام والموقع وصفحة الخصوصية، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Newton ولم تشغّله ولم تقِس أداءه. ما يلي عن السرعة والجودة والخصوصية هو أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Newton',
        content: '**بحث الويب في Newton مفعّل منذ البداية، وصفحة المتجر تدعم بعض أجهزة iPhone فقط، فتحقق من قائمة الأجهزة ومن مفتاح الإعدادات قبل أن تعتمد على استخدام محلي بالكامل.**',
        items: [
          'ما لا تبرزه صفحة المتجر: [الصفحة الرئيسية](https://vxnewton.com) للموقع تعرض تطبيقًا لنظام Mac، بينما تطبيق iPhone موجود فقط على [App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)، وتقول [صفحة الخصوصية](https://vxnewton.com/privacy) إن بحث الويب مفعّل افتراضيًا.',
          'حد معروف: تذكر الصفحة طرازات iPhone 12 Pro و13 Pro وiPhone 14 وما بعده، دون iPhone 12 أو 13 العاديين؛ وهي بالإنجليزية فقط وتعرض تقييمين أمريكيين فقط.',
          'احذر: بحسب صفحة الخصوصية، قد تدخل المحادثات المحفوظة والمرفقات والإعدادات في نسخ iCloud الاحتياطية أو نسخ الكمبيوتر، ولا يزيل حذف محادثة النسخ الموجودة في نسخ احتياطية سابقة.',
          'البدائل: [Fullmoon](/ar/power-local-llm/fullmoon-review) أو [Ensu](/ar/power-local-llm/ensu-review) أو [Haplo AI](/ar/power-local-llm/haplo-ai-review) أو [Enclave AI](/ar/power-local-llm/enclave-ai-review).',
          'ما تضيفه هذه الصفحة: قائمة الأجهزة والإعداد الافتراضي لبحث الويب وتوفر التطبيق في App Store في مكان واحد، مع نسب أقوال المطوّر إليه.',
        ],
        note: 'قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Newton ولم تختبره.',
      },
      overview: {
        id: 'what-is-newton',
        title: 'ما هو Newton؟',
        content: [
          '**Newton مساعد محادثة لهاتف iPhone وجهاز iPad يحسب ردوده، بحسب مطوّره، على الجهاز بنموذج Gemma المفتوح الأوزان من Google، ولا يحتاج إلى حساب ولا حدود لاستخدامه.** وبحسب صفحة المتجر يمكنك طرح الأسئلة والكتابة وتوليد الأفكار وحفظ محادثاتك في مكان واحد، ومنذ الإصدار 2.0 رفع الصور والملفات والسؤال عنها.',
          'يذكر App Store أن البائع فرد. أما الموقع [vxnewton.com](https://vxnewton.com) فيحمل اسم VxNewton، وتصف صفحته الرئيسية تطبيق Mac في نسخة تجريبية عامة (الإصدار 0.1.12، Apple Silicon، macOS 14 أو أحدث، ذاكرة 8 غيغابايت). تغطي هذه المراجعة تطبيق iPhone وiPad؛ ولا يُذكر إصدار Mac التجريبي إلا كما يصفه الموقع، وعنوان صفحة الخصوصية التي قرأناها هو «Privacy for iPhone».',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Newton من App Store على iPhone وiPad.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'طريقة الحصول عليه': '[Newton - Local AI Assistant على App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            'الخيار': 'إصدار Mac التجريبي (بحسب الموقع)',
            'طريقة الحصول عليه': '[قسم التنزيل في vxnewton.com](https://vxnewton.com/#download)، لم يُراجَع هنا',
          },
        ],
        note: 'الإصدار الذي رُوجع: 2.0، المعروض كمحدَّث في 19 ديسمبر 2026 بحسب خدمة الاستعلام من Apple، وهو آخر تحديث من المطوّر وقت التحقق؛ وأول إصدار في 12 نوفمبر 2026. تعرض صفحة المتجر السعر مجانيًا. لم تثبّت PromptQuorum التطبيق.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تطلب صفحة المتجر iOS 18.0 أو أحدث وجهازًا مدعومًا ومساحة تصل إلى 2.7 غيغابايت، ولا تنشر رقمًا للذاكرة العشوائية.**',
        ],
        columns: [
          'العنصر',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'العنصر': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 18.0 أو أحدث',
          },
          {
            'العنصر': 'أجهزة iPhone المذكورة',
            'ما تقوله المصادر': 'iPhone 12 Pro وPro Max، و13 Pro وPro Max، وiPhone 14 وما بعده',
          },
          {
            'العنصر': 'أجهزة iPad المذكورة',
            'ما تقوله المصادر': 'iPad (A16)، وiPad mini (A17 Pro وA20 Pro)، وiPad Air وiPad Pro بمعالج M1 أو أحدث',
          },
          {
            'العنصر': 'التخزين',
            'ما تقوله المصادر': 'حتى 2.7 غيغابايت',
          },
          {
            'العنصر': 'اللغة',
            'ما تقوله المصادر': 'الإنجليزية فقط (صفحة المتجر)',
          },
          {
            'العنصر': 'النموذج',
            'ما تقوله المصادر': 'Gemma، يُنزَّل عند تثبيت التطبيق أو من داخله',
          },
          {
            'العنصر': 'الإنترنت',
            'ما تقوله المصادر': 'لتنزيل النموذج وبحث الويب؛ وتعمل المحادثة دون اتصال بعد التنزيل (صفحة المتجر)',
          },
        ],
        note: 'لا يوجد حد أدنى منشور للذاكرة العشوائية، لذا فالسرعة على جهازك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره صفحة المتجر أو صفحات المطوّر، ولم يُختبر أي منها.**',
        ],
        items: [
          '**محادثة محلية.** أسئلة وكتابة وعصف ذهني مع Gemma على الجهاز، وتُحفظ المحادثات في شريط جانبي ويمكن حذفها واحدة واحدة.',
          '**الصور والملفات.** منذ الإصدار 2.0 يمكنك رفع الصور والملفات والسؤال عنها؛ وبحسب صفحة الخصوصية يحتفظ التطبيق بنسخة معالَجة ولا يرسلها خارج iPhone أبدًا.',
          '**بحث الويب.** بحث DuckDuckGo عند الحاجة إلى معلومات حديثة؛ مفعّل افتراضيًا ويمكن إيقافه من الإعدادات.',
          '**بلا حساب.** بحسب صفحة المتجر لا يوجد تسجيل ولا حد للاستخدام.',
          '**الكاميرا.** لا يُطلب الوصول إليها إلا عندما تختار التقاط صورة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب صفحة الخصوصية، يحسب Newton جميع الردود على iPhone باستخدام Gemma ولا يرسل المحادثات إلى مركز بيانات ذكاء اصطناعي بعيد.** ولبحث الويب يكتب استعلامًا خاصًا به ويرسله إلى DuckDuckGo، لا موجّهاتك ولا رسائل محادثتك.',
          'قد تدخل المحادثات المحفوظة والمرفقات والإعدادات في نسخ iCloud الاحتياطية أو نسخ الكمبيوتر، بحسب إعداداتك. وملصق الخصوصية في App Store، وهو إفادة من المطوّر لم تتحقق منها Apple، يقول «Data Not Linked to You» ويذكر سجل البحث لأغراض التحليل ووظائف التطبيق.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر لا نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا شيفرة التطبيق، ولم تجد شيفرة مصدرية عامة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone من الطرازات المذكورة** الذين يريدون مساعد محادثة مجانيًا بلا حساب.',
          '**من يقبلون بحث الويب** كجزء من التجربة الافتراضية ويعرفون مكان المفتاح.',
          '**القرّاء الذين يريدون تجربة Gemma على الهاتف** دون إعداد نموذج يدويًا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا تنشر المصادر أي اختبار أداء، ولم تشغّل PromptQuorum أي موجّه.',
          '**تفاصيل النموذج.** لا تذكر المصادر أي إصدار أو حجم من Gemma يستخدمه التطبيق.',
          '**ادعاءات الخصوصية.** لم تُقارَن ادعاءات المعالجة على الجهاز بحركة الشبكة.',
          '**إصدار Mac التجريبي.** لم تُراجَع شروط الخصوصية فيه ولا تواريخ التحديث ولا التنزيل.',
          '**السجل.** عمر التطبيق ستة أسابيع وتعرض صفحة المتجر تقييمين.',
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
            'التطبيق': '[Fullmoon](/ar/power-local-llm/fullmoon-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق محادثة مفتوح المصدر يشغّل نماذج صغيرة بواسطة Apple MLX',
          },
          {
            'التطبيق': '[Ensu](/ar/power-local-llm/ensu-review)',
            'المنصات': 'الهاتف والكمبيوتر',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'تطبيق مفتوح المصدر من Ente Labs ينزّل النماذج ويدعم إدخال الصور',
          },
          {
            'التطبيق': '[Haplo AI](/ar/power-local-llm/haplo-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'مدفوع / مغلق المصدر',
            'الفرق الرئيسي': 'ينزّل نماذج مفتوحة ويولّد الصور على الجهاز',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر / الترخيص': 'تنزيل مجاني مع اشتراك اختياري / مغلق المصدر',
            'الفرق الرئيسي': 'نماذج محلية افتراضيًا ونماذج سحابية اختيارية في Pro',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ أكّد السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Newton.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Newton مجاني؟',
            a: 'تعرض صفحة App Store السعر صفرًا، ويصفه المطوّر بأنه مساعد مجاني بلا حد للاستخدام. ولم تتحقق PromptQuorum من وجود مشتريات داخل التطبيق خارج صفحة المتجر.',
          },
          {
            q: 'هل يعمل Newton دون اتصال؟',
            a: 'بحسب صفحة المتجر تعمل المحادثة دون اتصال بعد تنزيل التطبيق. أما بحث الويب فيحتاج إلى اتصال، وكذلك أول تنزيل للنموذج.',
          },
          {
            q: 'هل توجد نسخة لنظام Mac؟',
            a: 'تعرض الصفحة الرئيسية للموقع تنزيلًا لنظام Mac موصوفًا بأنه نسخة تجريبية عامة، الإصدار 0.1.12، لأجهزة Apple Silicon مع macOS 14 أو أحدث. وهو منفصل عن تطبيق App Store ولم يُراجَع هنا.',
          },
          {
            q: 'من يصنع Newton؟',
            a: 'يذكر App Store بائعًا فردًا. لا تذكر صفحة المتجر ولا صفحة الخصوصية عنوان شركة أو بلدًا، لذا لا يعرض الدليل علم مقر.',
          },
          {
            q: 'أي متاجر App Store تعرض Newton وبأي لغة؟',
            a: 'صفحة المتجر بالإنجليزية فقط. أعادت خدمة الاستعلام من Apple الصفحة في 26 ديسمبر 2026 لمتاجر الولايات المتحدة والمملكة المتحدة واليابان وكوريا والبرازيل والصين والمملكة العربية السعودية، ولم تعد شيئًا لألمانيا وفرنسا وإسبانيا، حيث أعادت صفحة المتجر خطأ.',
          },
          {
            q: 'ما أحدث إصدار من Newton؟',
            a: 'الإصدار 2.0، المعروض كمحدَّث في 19 ديسمبر 2026 بحسب خدمة الاستعلام من Apple. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Newton مساعد مجاني بلا حساب لهاتف iPhone وجهاز iPad يجيب، بحسب مطوّره، على الجهاز باستخدام Gemma ولا يرسل المحادثات إلى مركز بيانات بعيد. في المقابل بحث الويب مفعّل افتراضيًا، والأجهزة المذكورة بعضها فقط، وتفاصيل النموذج غير منشورة، والتطبيق جديد بتقييمين، وصفحة المتجر بالإنجليزية فقط، ولم يُختبر هنا أي من ادعاءات الخصوصية. قارن جهاز iPhone بالقائمة، وقرّر بشأن مفتاح بحث الويب، ثم جرّبه بمحادثة غير حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Newton على App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — الصفحة وقائمة الأجهزة وملصق الخصوصية والتقييمات، جرى التحقق في 26 ديسمبر 2026.',
          '[بيانات الاستعلام من Apple عن Newton](https://itunes.apple.com/lookup?id=6813759807&country=us) — الإصدار 2.0 وتاريخ التحديث وملاحظات الإصدار وتوفر التطبيق في كل متجر.',
          '[موقع Newton](https://vxnewton.com) — الصفحة الرئيسية والدعم وملاحظات إصدار Mac التجريبي.',
          '[صفحة خصوصية Newton](https://vxnewton.com/privacy) — المعالجة على الجهاز وبحث الويب والنسخ الاحتياطية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Fullmoon](/ar/power-local-llm/fullmoon-review) — تطبيق محادثة بترخيص MIT لأجهزة Apple يشغّل نماذج صغيرة دون اتصال.',
          '[مراجعة Ensu](/ar/power-local-llm/ensu-review) — تطبيق محادثة محلي مفتوح المصدر من Ente Labs.',
          '[مراجعة Haplo AI](/ar/power-local-llm/haplo-ai-review) — تطبيق محادثة وصور دون اتصال لهاتف iPhone وجهاز Mac.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — مساعد لأجهزة Apple بنماذج محلية ومستوى سحابي اختياري.',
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
    title: 'Newton 评测：网页搜索默认开启的 iPhone 本地 AI',
    seoTitle: 'Newton 评测：默认开启网页搜索的本地 AI',
    intro: 'Newton 是一款面向 iPhone 和 iPad 的免费应用，据开发者称，它在设备上用 Google 的开放权重模型 Gemma 回答问题。本评测基于 2026 年 12 月 26 日查阅的 App Store 页面、Apple 查询数据以及开发者的网站和隐私页面；PromptQuorum 未安装或运行该应用。',
    metaDescription: '基于 Gemma 的免费 iPhone 本地 AI 助手 Newton 默认开启网页搜索，并把搜索词发送给 DuckDuckGo。本文介绍支持的机型与限制，也说明哪些内容无法核实。',
    twitterDescription: '基于 Gemma 的免费 iPhone 本地 AI 助手 Newton 默认开启网页搜索，并把搜索词发送给 DuckDuckGo。本文介绍支持的机型与限制，也说明哪些内容无法核实。',
    audience: '想了解哪些 iPhone 能运行 Newton、网页搜索会向外发送什么、页面没有突出哪些信息，以及哪些说法无法核实的读者。',
    readTime: '阅读约 6 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Newton 评测',
    targetKeywords: [
      'newton local ai assistant',
      'newton ai iphone',
      'newton gemma iphone',
      'vxnewton',
      'newton ai 评测',
      'newton 本地 ai 隐私',
      'newton duckduckgo 网页搜索',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton（2.0 版，页面显示 2026 年 12 月 19 日更新）是面向 iPhone 和 iPad 的免费本地 AI 助手，据开发者称在设备上运行 Google 的 Gemma 模型，但网页搜索默认开启。** 开发者表示，搜索只会把 Newton 自己生成的搜索词发给 DuckDuckGo，并且可以在设置中关闭。',
    quickAnswerTop: {
      zh: {
        question: 'Newton 会把我的聊天发到云端吗？',
        answer: '据开发者的隐私页面，不会：回答在 iPhone 上计算，不会发送到远程数据中心。例外是默认开启的网页搜索：Newton 会自己生成搜索词并用 DuckDuckGo 查询，可在设置中关闭。',
        bullets: [
          '免费、无需账号，需要 iOS 18.0 或更高版本，下载最大 2.7 GB。',
          '只列出部分 iPhone：12 Pro 和 13 Pro 系列，以及 iPhone 14 及更新机型。',
          '据商店页面，下载完成后聊天可离线使用。',
          '商店页面只有英文，网站首页介绍的是 Mac 版本。',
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
        label: '安装 Newton 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Newton 是什么？',
        anchor: 'what-is-newton',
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
            text: 'Newton 是面向 iPhone 和 iPad 的免费助手，据开发者称在设备上运行 Gemma，需要最新信息时使用 DuckDuckGo 网页搜索。',
          },
          {
            type: 'plain-terms',
            text: '从 App Store 安装后，应用会下载模型，无需账号即可聊天。网页搜索一开始就是开启的，据开发者称可在设置中关闭。',
          },
        ],
        items: [
          '维护状态：2.0 版显示为 2026 年 12 月 19 日更新，首次发布于 2026 年 11 月 12 日；不适用停止维护警告。',
          '网页搜索：默认开启；据开发者称，发送给 DuckDuckGo 的只有 Newton 生成的搜索词，不包括你的消息。',
          '设备：商店页面列出 iPhone 12 Pro 和 13 Pro 系列、iPhone 14 及更新机型，以及搭载 M1 或更新芯片的近期 iPad。',
          '开发者：App Store 上为个人卖家；来源中没有公司地址或国家。',
          '依据：2026 年 12 月 26 日查阅的 App Store 页面、查询数据、网站和隐私页面，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量 Newton。下文关于速度、质量和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Newton 之前',
        content: '**Newton 的网页搜索一开始就是开启的，商店页面也只支持部分 iPhone；在指望完全本地使用之前，请先核对机型列表和设置中的开关。**',
        items: [
          '商店页面没有突出的信息：网站[首页](https://vxnewton.com)介绍的是 Mac 应用，而 iPhone 应用只在 [App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) 上架，其[隐私页面](https://vxnewton.com/privacy)说明网页搜索默认开启。',
          '已知限制：商店页面列出 iPhone 12 Pro 和 13 Pro 系列以及 iPhone 14 及更新机型，但没有标准版 iPhone 12 或 13；页面只有英文，美国区只有两条评分。',
          '需要留意：据隐私页面，已保存的聊天、附件和设置可能被包含在 iCloud 或电脑备份中，删除聊天不会清除之前备份中的副本。',
          '替代方案：[Fullmoon](/zh/power-local-llm/fullmoon-review)、[Ensu](/zh/power-local-llm/ensu-review)、[Haplo AI](/zh/power-local-llm/haplo-ai-review) 或 [Enclave AI](/zh/power-local-llm/enclave-ai-review)。',
          '本页补充的内容：机型列表、网页搜索默认设置和 App Store 上架情况集中在一处，开发者的说法均注明出处。',
        ],
        note: '2026 年 12 月 26 日查阅；PromptQuorum 未安装或测试 Newton。',
      },
      overview: {
        id: 'what-is-newton',
        title: 'Newton 是什么？',
        content: [
          '**Newton 是面向 iPhone 和 iPad 的聊天助手，据开发者称用 Google 的开放权重模型 Gemma 在设备上计算回答，无需账号，也没有使用次数限制。** 据商店页面，你可以提问、写作、头脑风暴，把对话集中保存在一处，并且从 2.0 版开始可以上传照片和文件后提问。',
          'App Store 显示卖家为个人。网站 [vxnewton.com](https://vxnewton.com) 使用 VxNewton 这一名称，其首页介绍了一款公开测试版的 Mac 应用（0.1.12 版，Apple Silicon，macOS 14 或更高，8 GB 内存）。本评测针对 iPhone 和 iPad 应用；Mac 测试版仅按网站的描述提及，所查阅的隐私页面标题为“Privacy for iPhone”。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Newton 通过 App Store 安装在 iPhone 和 iPad 上。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 上的 Newton - Local AI Assistant](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            '选项': '网站',
            '获取方式': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            '选项': 'Mac 测试版（据网站）',
            '获取方式': '[vxnewton.com 的下载区](https://vxnewton.com/#download)，本文未评测',
          },
        ],
        note: '评测版本：2.0，Apple 查询服务显示 2026 年 12 月 19 日更新，是核查时开发者的最新更新；首次发布于 2026 年 11 月 12 日。商店页面显示价格为免费。PromptQuorum 未安装该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**商店页面要求 iOS 18.0 或更高版本、受支持的设备以及最多 2.7 GB 空间；没有公布内存数值。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'iOS 18.0 或更高',
          },
          {
            '项目': '列出的 iPhone',
            '来源的说法': 'iPhone 12 Pro 和 12 Pro Max、13 Pro 和 13 Pro Max、iPhone 14 及更新机型',
          },
          {
            '项目': '列出的 iPad',
            '来源的说法': 'iPad（A16）、iPad mini（A17 Pro 和 A20 Pro）、搭载 M1 或更新芯片的 iPad Air 和 iPad Pro',
          },
          {
            '项目': '存储空间',
            '来源的说法': '最多 2.7 GB',
          },
          {
            '项目': '语言',
            '来源的说法': '仅英文（商店页面）',
          },
          {
            '项目': '模型',
            '来源的说法': 'Gemma，在安装应用时或在应用内下载',
          },
          {
            '项目': '网络',
            '来源的说法': '模型下载和网页搜索需要联网；下载后聊天可离线使用（商店页面）',
          },
        ],
        note: '未公布最低内存要求，因此无法得知在你的设备上的速度。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自商店页面或开发者的页面，均未测试。**',
        ],
        items: [
          '**本地聊天。** 用设备上的 Gemma 提问、写作、头脑风暴，对话保存在侧边栏，可逐条删除。',
          '**照片和文件。** 从 2.0 版开始可上传照片和文件并就其提问；据隐私页面，应用保留一份处理后的副本，绝不会发送到 iPhone 之外。',
          '**网页搜索。** 需要最新事实时使用 DuckDuckGo 搜索；默认开启，可在设置中关闭。',
          '**无需账号。** 据商店页面，无需注册，也没有使用次数限制。',
          '**相机。** 只有在你选择拍照时才会请求访问。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私页面，Newton 用 Gemma 在 iPhone 上计算所有回答，不会把对话发送到远程 AI 数据中心。** 进行网页搜索时，它自己生成搜索词并发送给 DuckDuckGo，而不是你的提示词或聊天消息。',
          '已保存的聊天、附件和设置可能被包含在 iCloud 或电脑备份中，取决于你的设置。App Store 的隐私标签是开发者的自行填报、未经 Apple 验证，显示为“Data Not Linked to You”，并列出用于分析和应用功能的搜索历史。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。PromptQuorum 未检查网络流量或应用代码，也未找到公开的源代码。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有列表中 iPhone 的用户**，想要一个免费、无需账号的聊天助手。',
          '**能接受默认网页搜索**并知道开关在哪里的用户。',
          '**想在手机上试用 Gemma** 但不想手动配置模型的读者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 来源没有公布基准测试，PromptQuorum 也未运行任何提示词。',
          '**模型细节。** 来源没有说明应用使用的 Gemma 版本或规模。',
          '**隐私说法。** 关于设备端处理的说法没有用网络流量核对。',
          '**Mac 测试版。** 其隐私条款、更新日期和下载均未评测。',
          '**历史记录。** 应用上线约六周，商店页面只有两条评分。',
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
            '应用': '[Fullmoon](/zh/power-local-llm/fullmoon-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '免费／MIT',
            '主要区别': '用 Apple MLX 运行小型模型的开源聊天应用',
          },
          {
            '应用': '[Ensu](/zh/power-local-llm/ensu-review)',
            '平台': '手机和电脑',
            '价格／许可证': '免费／AGPL-3.0',
            '主要区别': 'Ente Labs 的开源应用，可下载模型并支持图像输入',
          },
          {
            '应用': '[Haplo AI](/zh/power-local-llm/haplo-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '付费／闭源',
            '主要区别': '下载开放模型，并可在设备上生成图像',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格／许可证': '免费下载，可选订阅／闭源',
            '主要区别': '默认使用本地模型，Pro 版可选云端模型',
          },
        ],
        note: '竞品信息经常变化，请在各应用自己的页面上确认当前价格、许可证和平台。以上均未与 Newton 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Newton 免费吗？',
            a: 'App Store 页面显示价格为零，开发者称其为没有使用次数限制的免费助手。除商店页面外，PromptQuorum 未核查是否存在应用内购买。',
          },
          {
            q: 'Newton 可以离线使用吗？',
            a: '据商店页面，应用下载后聊天可离线使用。网页搜索需要联网，首次下载模型也需要联网。',
          },
          {
            q: '有 Mac 版本吗？',
            a: '网站首页提供一个 Mac 下载，被描述为公开测试版 0.1.12，适用于搭载 Apple Silicon、macOS 14 或更高版本的 Mac。它与 App Store 应用相互独立，本文未评测。',
          },
          {
            q: 'Newton 是谁做的？',
            a: 'App Store 显示为个人卖家。商店页面和隐私页面都没有给出公司地址或国家，因此目录中不显示总部旗帜。',
          },
          {
            q: '哪些国家或地区的 App Store 有 Newton，使用什么语言？',
            a: '商店页面只有英文。2026 年 12 月 26 日，Apple 查询服务在美国、英国、日本、韩国、巴西、中国和沙特阿拉伯的商店返回了该应用，在德国、法国和西班牙则没有，商店页面返回错误。',
          },
          {
            q: 'Newton 的最新版本是什么？',
            a: '2.0 版，Apple 查询服务显示 2026 年 12 月 19 日更新。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Newton 是一款免费、无需账号的 iPhone 和 iPad 助手，据开发者称用 Gemma 在设备上回答，不会把聊天发送到远程数据中心。另一方面，网页搜索默认开启，只列出部分设备，模型细节未公布，应用较新且只有两条评分，商店页面只有英文，隐私说法也未在此测试。请先对照机型列表确认你的 iPhone，决定网页搜索开关，再用一段不敏感的聊天试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Newton](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — 页面、机型列表、隐私标签和评分，核查于 2026 年 12 月 26 日。',
          '[Apple 的 Newton 查询数据](https://itunes.apple.com/lookup?id=6813759807&country=us) — 2.0 版、更新日期、版本说明和各地商店上架情况。',
          '[Newton 网站](https://vxnewton.com) — 首页、支持页和 Mac 测试版的版本说明。',
          '[Newton 隐私页面](https://vxnewton.com/privacy) — 设备端处理、网页搜索和备份。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Fullmoon 评测](/zh/power-local-llm/fullmoon-review) — 采用 MIT 许可证、在 Apple 设备上离线运行小型模型的聊天应用。',
          '[Ensu 评测](/zh/power-local-llm/ensu-review) — Ente Labs 的开源本地聊天应用。',
          '[Haplo AI 评测](/zh/power-local-llm/haplo-ai-review) — 面向 iPhone 和 Mac 的离线聊天与图像应用。',
          '[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review) — 带本地模型和可选云端层级的 Apple 设备助手。',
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
    title: 'Newton 리뷰: 웹 검색이 기본으로 켜진 iPhone 로컬 AI',
    seoTitle: 'Newton 리뷰: 웹 검색 기본 켜짐의 로컬 AI',
    intro: 'Newton은 iPhone과 iPad용 무료 앱으로, 개발사에 따르면 Google의 오픈 웨이트 모델 Gemma를 기기에서 직접 실행해 답합니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 페이지, Apple 조회 데이터, 개발사 웹사이트와 개인정보 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Gemma 기반의 무료 iPhone 로컬 AI 어시스턴트 Newton은 웹 검색이 기본으로 켜져 있고 검색어를 DuckDuckGo로 보냅니다. 지원 기종과 한계를 정리합니다.',
    twitterDescription: 'Gemma 기반의 무료 iPhone 로컬 AI 어시스턴트 Newton은 웹 검색이 기본으로 켜져 있고 검색어를 DuckDuckGo로 보냅니다. 지원 기종과 한계를 정리합니다.',
    audience: 'Newton이 어떤 iPhone에서 동작하는지, 웹 검색이 밖으로 무엇을 보내는지, 스토어 페이지가 앞세우지 않는 점이 무엇인지, 확인하지 못한 주장이 무엇인지 알고 싶은 사람.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Newton 리뷰',
    targetKeywords: [
      'newton local ai assistant',
      'newton ai iphone',
      'newton gemma iphone',
      'vxnewton',
      'newton ai 리뷰',
      'newton 로컬 ai 개인정보',
      'newton duckduckgo 웹 검색',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Silicon Mac',
    ],
    leadAnswerBlock: '**Newton(버전 2.0, 2026년 12월 19일 업데이트로 표시)은 iPhone과 iPad용 무료 로컬 AI 어시스턴트로, 개발사에 따르면 Google의 Gemma 모델을 기기에서 실행하지만 웹 검색은 기본으로 켜져 있습니다.** 개발사는 검색 시 DuckDuckGo로 가는 것은 Newton이 직접 만든 검색어뿐이며 설정에서 끌 수 있다고 설명합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Newton은 내 대화를 클라우드로 보내나요?',
        answer: '개발사의 개인정보 페이지에 따르면 보내지 않습니다. 답변은 iPhone에서 계산되며 원격 데이터 센터로 전송되지 않습니다. 예외는 기본으로 켜진 웹 검색입니다. Newton이 직접 검색어를 만들어 DuckDuckGo에서 찾으며, 설정에서 끌 수 있습니다.',
        bullets: [
          '무료이고 계정이 필요 없으며, iOS 18.0 이상과 최대 2.7GB 다운로드가 필요합니다.',
          '일부 iPhone만 명시되어 있습니다. 12 Pro와 13 Pro 계열, 그리고 iPhone 14 이후 모델입니다.',
          '스토어 페이지에 따르면 다운로드 후에는 오프라인에서도 대화할 수 있습니다.',
          '스토어 페이지는 영어뿐이고, 웹사이트 첫 화면은 Mac 버전을 소개합니다.',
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
        label: 'Newton을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Newton이란?',
        anchor: 'what-is-newton',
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
            text: 'Newton은 개발사에 따르면 Gemma를 기기에서 실행하고 최신 정보가 필요할 때 DuckDuckGo 웹 검색을 쓰는, iPhone과 iPad용 무료 어시스턴트입니다.',
          },
          {
            type: 'plain-terms',
            text: 'App Store에서 설치하면 모델을 내려받고, 계정 없이 대화할 수 있습니다. 웹 검색은 처음부터 켜져 있으며, 개발사에 따르면 설정에서 끌 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: 버전 2.0은 2026년 12월 19일 업데이트로 표시되며 첫 출시는 2026년 11월 12일입니다. 업데이트 중단 경고는 해당하지 않습니다.',
          '웹 검색: 기본으로 켜져 있습니다. 개발사에 따르면 DuckDuckGo로 가는 것은 Newton이 만든 검색어뿐이며 사용자의 메시지는 아닙니다.',
          '기기: 스토어 페이지에는 iPhone 12 Pro·13 Pro 계열, iPhone 14 이후 모델, M1 칩 이상의 최근 iPad가 나옵니다.',
          '개발사: App Store에서는 개인 판매자이며, 출처에는 회사 주소나 국가가 없습니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 페이지, 조회 데이터, 웹사이트, 개인정보 페이지이며 직접 사용 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Newton을 설치, 실행, 측정하지 않았습니다. 아래의 속도·품질·개인정보 관련 설명은 개발사 자체의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Newton을 설치하기 전에',
        content: '**Newton의 웹 검색은 처음부터 켜져 있고 스토어 페이지가 지원하는 iPhone도 일부뿐입니다. 완전한 로컬 사용을 기대하기 전에 지원 기종 목록과 설정의 스위치를 확인하세요.**',
        items: [
          '스토어 페이지가 앞세우지 않는 점: 웹사이트 [첫 화면](https://vxnewton.com)은 Mac 앱을 소개하지만 iPhone 앱은 [App Store](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)에만 있고, [개인정보 페이지](https://vxnewton.com/privacy)에는 웹 검색이 기본으로 켜져 있다고 적혀 있습니다.',
          '알려진 한계: 스토어 페이지에는 iPhone 12 Pro·13 Pro 계열과 iPhone 14 이후 모델이 나오지만 일반 iPhone 12나 13은 없습니다. 영어만 지원하며 미국 평점은 2건뿐입니다.',
          '주의할 점: 개인정보 페이지에 따르면 저장된 대화, 첨부 파일, 설정이 iCloud나 컴퓨터 백업에 포함될 수 있고, 대화를 삭제해도 이전 백업 속 사본은 지워지지 않습니다.',
          '대안: [Fullmoon](/ko/power-local-llm/fullmoon-review), [Ensu](/ko/power-local-llm/ensu-review), [Haplo AI](/ko/power-local-llm/haplo-ai-review), [Enclave AI](/ko/power-local-llm/enclave-ai-review).',
          '이 페이지가 더하는 것: 지원 기종, 웹 검색 기본값, App Store 제공 현황을 한곳에 모았고 개발사의 주장은 개발사의 말로 표시했습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며 PromptQuorum은 Newton을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-newton',
        title: 'Newton이란?',
        content: [
          '**Newton은 개발사에 따르면 Google의 오픈 웨이트 모델 Gemma로 기기에서 답변을 계산하고, 계정이 필요 없으며 사용 한도도 없는 iPhone·iPad용 대화형 어시스턴트입니다.** 스토어 페이지에 따르면 질문, 글쓰기, 아이디어 정리를 할 수 있고 대화를 한곳에 보관할 수 있으며, 버전 2.0부터는 사진과 파일을 올려 질문할 수 있습니다.',
          'App Store는 판매자를 개인으로 표시합니다. 웹사이트 [vxnewton.com](https://vxnewton.com)은 VxNewton이라는 이름을 쓰며, 첫 화면에서 공개 베타 Mac 앱(버전 0.1.12, Apple Silicon, macOS 14 이상, RAM 8GB)을 소개합니다. 이 리뷰는 iPhone·iPad 앱을 다루며 Mac 베타는 웹사이트의 설명대로만 언급합니다. 확인한 개인정보 페이지의 제목은 "Privacy for iPhone"입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Newton은 iPhone과 iPad의 App Store에서 설치합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone과 iPad',
            '입수 방법': '[App Store의 Newton - Local AI Assistant](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[vxnewton.com](https://vxnewton.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[vxnewton.com/privacy](https://vxnewton.com/privacy)',
          },
          {
            '항목': 'Mac 베타(웹사이트 설명)',
            '입수 방법': '[vxnewton.com 다운로드 영역](https://vxnewton.com/#download), 이 리뷰에서는 확인하지 않음',
          },
        ],
        note: '확인한 버전: 2.0. Apple 조회 서비스에서 2026년 12월 19일 업데이트로 표시되며, 확인 시점의 최신 개발사 업데이트입니다. 첫 출시는 2026년 11월 12일입니다. 스토어 페이지의 가격은 무료입니다. PromptQuorum은 앱을 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**스토어 페이지는 iOS 18.0 이상, 지원 기기, 최대 2.7GB의 저장 공간을 요구하며 RAM 수치는 공개하지 않습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iOS 18.0 이상',
          },
          {
            '항목': '명시된 iPhone',
            '출처의 설명': 'iPhone 12 Pro와 12 Pro Max, 13 Pro와 13 Pro Max, iPhone 14 이후',
          },
          {
            '항목': '명시된 iPad',
            '출처의 설명': 'iPad(A16), iPad mini(A17 Pro와 A20 Pro), M1 이상의 iPad Air와 iPad Pro',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '최대 2.7GB',
          },
          {
            '항목': '언어',
            '출처의 설명': '영어만(스토어 페이지)',
          },
          {
            '항목': '모델',
            '출처의 설명': 'Gemma. 앱 설치 시 또는 앱 안에서 다운로드',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '모델 다운로드와 웹 검색에 필요. 다운로드 후에는 오프라인 대화 가능(스토어 페이지)',
          },
        ],
        note: '최소 RAM이 공개되어 있지 않아 기기에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 스토어 페이지나 개발사 페이지에 근거한 것이며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**로컬 대화.** 기기의 Gemma로 질문, 글쓰기, 아이디어 정리를 하며, 대화는 사이드바에 저장되고 하나씩 삭제할 수 있습니다.',
          '**사진과 파일.** 버전 2.0부터 사진과 파일을 올려 질문할 수 있습니다. 개인정보 페이지에 따르면 앱은 처리된 사본을 보관하며 iPhone 밖으로 보내지 않습니다.',
          '**웹 검색.** 최신 정보가 필요할 때 DuckDuckGo로 검색합니다. 기본으로 켜져 있고 설정에서 끌 수 있습니다.',
          '**계정 불필요.** 스토어 페이지에 따르면 가입도 사용 한도도 없습니다.',
          '**카메라.** 사진을 찍기로 선택할 때만 접근을 요청합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 페이지에 따르면 Newton은 모든 답변을 iPhone에서 Gemma로 계산하며 대화를 원격 AI 데이터 센터로 보내지 않습니다.** 웹 검색 때는 직접 만든 검색어를 DuckDuckGo로 보내며, 프롬프트나 대화 메시지는 보내지 않습니다.',
          '저장된 대화, 첨부 파일, 설정은 사용자의 설정에 따라 iCloud나 컴퓨터 백업에 포함될 수 있습니다. App Store의 개인정보 라벨은 Apple이 검증하지 않은 개발사의 응답으로 "Data Not Linked to You"이며, 분석과 앱 기능을 위한 검색 기록을 명시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 앱 코드를 살펴보지 않았고 공개된 소스 코드도 찾지 못했습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**목록에 있는 iPhone을 가진 사람**으로, 계정 없는 무료 대화 어시스턴트를 원하는 경우.',
          '**웹 검색이 기본으로 켜져 있어도 괜찮고** 스위치 위치를 아는 사람.',
          '**모델을 직접 설정하지 않고** 스마트폰에서 Gemma를 써 보고 싶은 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 출처가 벤치마크를 공개하지 않았고 PromptQuorum도 프롬프트를 실행하지 않았습니다.',
          '**모델 세부 정보.** 앱이 쓰는 Gemma의 버전이나 크기는 출처에 나와 있지 않습니다.',
          '**개인정보 주장.** 기기 내 처리에 관한 설명은 네트워크 트래픽과 대조하지 않았습니다.',
          '**Mac 베타.** 개인정보 조건, 업데이트 날짜, 다운로드는 확인하지 않았습니다.',
          '**실적.** 출시 6주가 된 앱이며 스토어 페이지의 평점은 2건입니다.',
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
            '앱': '[Fullmoon](/ko/power-local-llm/fullmoon-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'Apple MLX로 소형 모델을 실행하는 오픈소스 대화 앱',
          },
          {
            '앱': '[Ensu](/ko/power-local-llm/ensu-review)',
            '플랫폼': '스마트폰과 컴퓨터',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '모델을 내려받고 이미지 입력을 지원하는 Ente Labs의 오픈소스 앱',
          },
          {
            '앱': '[Haplo AI](/ko/power-local-llm/haplo-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '유료 / 비공개 소스',
            '핵심 차이': '오픈 모델을 내려받고 기기에서 이미지 생성도 가능',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격 / 라이선스': '무료 다운로드와 선택형 구독 / 비공개 소스',
            '핵심 차이': '기본은 로컬 모델이며 Pro에서 클라우드 모델 선택 가능',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로 각 앱 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하세요. 어느 것도 Newton과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Newton은 무료인가요?',
            a: 'App Store 페이지의 가격은 0이고 개발사도 사용 한도 없는 무료 어시스턴트라고 소개합니다. 스토어 페이지 외의 앱 내 구매 여부는 PromptQuorum이 확인하지 않았습니다.',
          },
          {
            q: 'Newton은 오프라인에서 작동하나요?',
            a: '스토어 페이지에 따르면 앱을 내려받은 뒤에는 오프라인에서 대화할 수 있습니다. 웹 검색과 최초 모델 다운로드에는 인터넷 연결이 필요합니다.',
          },
          {
            q: 'Mac 버전이 있나요?',
            a: '웹사이트 첫 화면에 Apple Silicon과 macOS 14 이상용 공개 베타(버전 0.1.12)로 설명된 Mac 다운로드가 있습니다. App Store 앱과는 별개이며 이 리뷰에서는 확인하지 않았습니다.',
          },
          {
            q: 'Newton은 누가 만드나요?',
            a: 'App Store에는 개인 판매자가 표시됩니다. 스토어 페이지와 개인정보 페이지 모두 회사 주소나 국가를 밝히지 않아 디렉터리에는 본사 국기를 표시하지 않습니다.',
          },
          {
            q: '한국 App Store에서도 쓸 수 있나요? 한국어를 지원하나요?',
            a: '스토어 페이지는 영어뿐입니다. Apple 조회 서비스는 2026년 12월 26일에 한국을 포함해 미국, 영국, 일본, 브라질, 중국, 사우디아라비아 스토어에서 이 앱을 반환했고, 독일, 프랑스, 스페인에서는 반환하지 않았으며 해당 스토어 페이지는 오류를 냈습니다. 한국 스토어에서도 표시 언어는 영어뿐입니다.',
          },
          {
            q: 'Newton의 최신 버전은 무엇인가요?',
            a: 'Apple 조회 서비스에서 2026년 12월 19일 업데이트로 표시된 버전 2.0입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Newton은 개발사에 따르면 Gemma로 기기에서 답하고 대화를 원격 데이터 센터로 보내지 않는, 계정 없는 무료 iPhone·iPad 어시스턴트입니다. 반면 웹 검색은 기본으로 켜져 있고, 지원 기기는 일부뿐이며, 모델 세부 정보는 비공개이고, 앱은 새것이라 평점이 2건이며, 스토어 페이지는 영어뿐이고, 개인정보 관련 주장은 여기서 검증하지 못했습니다. 먼저 내 iPhone이 목록에 있는지 확인하고 웹 검색 스위치를 정한 뒤, 민감하지 않은 대화로 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Newton](https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807) — 페이지, 지원 기종, 개인정보 라벨, 평점. 2026년 12월 26일 확인.',
          '[Apple의 Newton 조회 데이터](https://itunes.apple.com/lookup?id=6813759807&country=us) — 버전 2.0, 업데이트 날짜, 릴리스 노트, 스토어별 제공 현황.',
          '[Newton 웹사이트](https://vxnewton.com) — 첫 화면, 지원 페이지, Mac 베타의 릴리스 노트.',
          '[Newton 개인정보 페이지](https://vxnewton.com/privacy) — 기기 내 처리, 웹 검색, 백업.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Fullmoon 리뷰](/ko/power-local-llm/fullmoon-review) — 소형 모델을 오프라인으로 실행하는 MIT 라이선스의 Apple 기기용 대화 앱.',
          '[Ensu 리뷰](/ko/power-local-llm/ensu-review) — Ente Labs의 오픈소스 로컬 대화 앱.',
          '[Haplo AI 리뷰](/ko/power-local-llm/haplo-ai-review) — iPhone과 Mac용 오프라인 대화·이미지 앱.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — 로컬 모델과 선택형 클라우드 등급을 갖춘 Apple 기기용 어시스턴트.',
        ],
      },
    },
  },
}
