// KeySay Review: iPhone voice keyboard with on-device speech models, Allow Full Access and daily free minutes (FeatureAppPost)
// Slug: keysay-review
// Companion to: diction-review, hovor-review, blitztext-review, openwhispr-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6762168533 (US plus DE/FR/ES/JP/BR/KR storefronts for in-app prices) and the iTunes lookup API
// (version 1.80, currentVersionReleaseDate 2026-11-23), keysay.app (home, /keysay-vs-apple-dictation, /offline-dictation-iphone, /is-iphone-dictation-private, privacy policy
// effective 2026-10-26), Hugging Face model card FermionResearch/Phonon-2. Seller MARINER COMPUTING, LLC; no address or country in the privacy policy: no HQ flag.
// Currency: in-app prices from each storefront (DE/FR/ES EUR, JP JPY, BR BRL, KR KRW); zh and ar stay USD.
// geo-translation: APPLIED (8 locales). ja local example: JP App Store price; ko local example: KR App Store price.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://keysay.app',
    nugget: {
      angle: 'Allow Full Access and daily free minutes',
      fact: 'The keyboard cannot use the microphone itself: the KeySay app listens and passes the text to the keyboard, which needs Allow Full Access, and free use is 5 minutes a day.',
      sourceUrl: 'https://apps.apple.com/us/app/keysay-private-dictation/id6762168533',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Voice, Speech & Multimodal',
    title: 'KeySay Review: Full Access and Daily Free Minutes',
    seoTitle: 'KeySay Review: Full Access and 5 Free Minutes a Day',
    intro: 'KeySay is an iPhone and iPad voice keyboard that, per its maker, turns speech into text with local AI speech models on the device. This review reflects its App Store listing, website and privacy policy read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'KeySay, per its maker, runs Whisper models on iPhone. Its keyboard needs Allow Full Access and gives 5 free minutes a day, then $9.99 once. Privacy.',
    twitterDescription: 'KeySay, per its maker, runs Whisper models on iPhone. Its keyboard needs Allow Full Access and gives 5 free minutes a day, then $9.99 once. Privacy.',
    audience: 'iPhone owners who want to know whether KeySay really keeps dictation on the phone, what Allow Full Access means, what the free tier covers, and which claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'KeySay review',
    targetKeywords: [
      'keysay review',
      'keysay app',
      'keysay private dictation',
      'keysay iphone keyboard',
      'keysay full access',
      'keysay price',
      'keysay offline dictation',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay (version 1.80, updated 23 November 2026) is an iPhone and iPad voice keyboard that, per its maker, runs local AI speech models on the device, with free daily minutes and a $9.99 one-time unlock.** Every privacy and accuracy statement here is the maker’s own, because PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'Does KeySay need an internet connection?',
        answer: 'Per its maker, no. Speech recognition runs on the iPhone, including in airplane mode. The privacy policy names only two network uses: the optional download of the Phonon-2 model and the purchase check with Apple.',
        bullets: [
          'The keyboard needs Allow Full Access, because the KeySay app does the listening and hands the text to the keyboard.',
          'Free use is limited to 5 minutes a day per the maker’s comparison page.',
          'Unlimited use costs $9.99 once or $1.99 a month on the US App Store.',
          'Phonon-2, an English model, needs iOS 18 or later; the app itself needs iOS 17.',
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
        label: 'Before You Install KeySay',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is KeySay?',
        anchor: 'what-is-keysay',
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
            text: 'KeySay is an iPhone and iPad voice keyboard that, per its maker, converts speech to text with Whisper models running on the device.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, add its keyboard in Settings, allow Full Access, and dictate into any app while the KeySay app stays open in the background, according to the maker.',
          },
        ],
        items: [
          'Maintenance: App Store version 1.80 is dated 23 November 2026, 33 days before this check, and the app was first released on 22 July 2026; no stale-project warning applies.',
          'Speech models: Whisper is built in, and the English model Phonon-2 is an optional in-app download that needs iOS 18 or later.',
          'Price: free with a daily allowance; unlimited dictation is $9.99 once or $1.99 a month on the US store.',
          'Maker: the store seller is MARINER COMPUTING, LLC; the privacy policy gives no address or country.',
          'Basis: App Store listing, website and privacy policy, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked KeySay. Privacy, offline and accuracy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install KeySay',
        content: '**KeySay’s keyboard asks for Allow Full Access and depends on the KeySay app running in the background, so read how that works before you trust it with private text.**',
        items: [
          'What the home page does not lead with: iOS does not let keyboards use the microphone, so the KeySay app does the listening and passes the text to the keyboard, and that hand-off needs Allow Full Access, per the [App Store listing](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).',
          'Known limit: the maker’s [offline dictation guide](https://keysay.app/offline-dictation-iphone/) tells users to leave the KeySay app running in the background while they dictate, and its [comparison page](https://keysay.app/keysay-vs-apple-dictation/) puts the free allowance at 5 minutes every day.',
          'Be careful: the no-server, no-analytics and offline claims come from the maker’s [privacy policy](https://keysay.app/privacy.html) and listing; nothing independent confirms them, and no source code was found.',
          'Alternatives: [Diction](/power-local-llm/diction-review), [Hovor](/power-local-llm/hovor-review) or [Blitztext](/power-local-llm/blitztext-review).',
          'What this page adds: Full Access, background use, the daily limit and storefront prices in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested KeySay.',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'What Is KeySay?',
        content: [
          '**KeySay is a system keyboard for iPhone and iPad that replaces typing with dictation, using speech models that run on the device.** Per its website, it has a Voice Only layout and a QWERTY plus Voice layout, built-in autocorrect, custom vocabulary and your own word fixes.',
          'It is sold on the [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) by MARINER COMPUTING, LLC and described on [keysay.app](https://keysay.app). Whisper from OpenAI is built in; Phonon-2, an English model from Fermion Research, can be downloaded inside the app. On iPhones with Apple Intelligence, the listing says Apple’s on-device model can fix misheard words and remove filler words.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**KeySay is installed from the App Store; no other download is offered.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)',
          },
          {
            Option: 'Website',
            'How to get it': '[keysay.app](https://keysay.app)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            Option: 'Price on the US App Store',
            'How to get it': 'Free with a daily allowance; Unlimited Dictation $9.99 once; Unlimited Monthly $1.99',
          },
        ],
        note: 'Version reviewed: 1.80, dated 23 November 2026 per the App Store lookup, which is the latest upstream update at the time of checking. The download is 198.7 MB per the listing; the Phonon-2 model is a separate download. Prices are those shown on the US store on 26 December 2026 and can differ by country.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**KeySay needs iOS 17 or later; the optional Phonon-2 model needs iOS 18 or later.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Device',
            'What the sources say': 'iPhone and iPad (the listing says iPod touch is compatible too)',
          },
          {
            Item: 'iOS version',
            'What the sources say': '17.0 or later; Phonon-2 needs iOS 18 or later',
          },
          {
            Item: 'Keyboard setup',
            'What the sources say': 'Add KeySay in Settings under Keyboards and allow Full Access',
          },
          {
            Item: 'Microphone',
            'What the sources say': 'The KeySay app listens; the keyboard receives the text',
          },
          {
            Item: 'Smart cleanup',
            'What the sources say': 'Apple’s on-device model, on iPhones with Apple Intelligence',
          },
          {
            Item: 'Languages',
            'What the sources say': 'The listing and website state English; no dictation language list was found',
          },
        ],
        note: 'No RAM figure is published, so speed on older iPhones is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listing or the website; none has been tested.**',
        ],
        items: [
          '**Voice keyboard.** Works as a system keyboard in apps such as Messages, Mail, Notes and Safari, with a Voice Only or a QWERTY plus Voice layout.',
          '**Local speech models.** Whisper built in and Phonon-2 as an optional download, both described as running on the iPhone.',
          '**Offline use.** The maker says dictation works with no connection, including in airplane mode.',
          '**Vocabulary and fixes.** Custom vocabulary for names and jargon, and your own corrections for words it mishears.',
          '**Smart cleanup.** On iPhones with Apple Intelligence, Apple’s on-device model corrects misheard words and removes filler words, per the listing.',
          '**Typing aids.** Autocorrect, emoji search and a trackpad space bar; the 1.80 release notes add a new look and landscape typing.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, effective 26 October 2026, KeySay collects no personal information, has no accounts, and keeps settings and downloaded speech models on the device.** Purchases are handled by Apple, and the app checks its purchase status with Apple directly.',
          'The only other network use the policy names is the optional Phonon-2 download, where the hosting service may see standard technical information such as an IP address. The App Store privacy label reads “Data Not Collected”. The maker also says there are no ads, analytics or tracking.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic, and iOS shows its standard warning for keyboards that ask for Full Access.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone owners who dictate often** and want a voice-first keyboard instead of Apple’s microphone button.',
          '**People who care where speech is processed** and are willing to rely on the maker’s statements and test them in airplane mode.',
          '**Users who prefer a one-time purchase** to a subscription, with a monthly plan as the alternative.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The maker publishes no benchmark and says accuracy depends on your voice, accent and vocabulary.',
          '**Privacy statements.** The offline and no-server claims were not checked against network traffic.',
          '**Language coverage.** No list of dictation languages was found; the listing is in English only.',
          '**Maker identity.** The store seller is MARINER COMPUTING, LLC; no address, imprint or country was found.',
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
            App: '[Diction](/power-local-llm/diction-review)',
            Platforms: 'iPhone',
            'Price / license': 'Free / MIT (server only)',
            'Key difference': 'Voice keyboard with an open-source speech server you can run yourself; text for its AI tools can still go to its cloud',
          },
          {
            App: '[Hovor](/power-local-llm/hovor-review)',
            Platforms: 'Mac, iPhone, Windows (beta)',
            'Price / license': 'Free up to 2,000 words a week / closed source',
            'Key difference': 'Dictation app that uses the cloud by default, with optional on-device models',
          },
          {
            App: '[Blitztext](/power-local-llm/blitztext-review)',
            Platforms: 'Mac, iPhone, Windows (beta)',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source dictation app with on-device speech models and writing modes',
          },
          {
            App: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iPhone',
            'Price / license': 'Free local dictation / MIT',
            'Key difference': 'Dictation and meeting notes with local Whisper or Parakeet models or a cloud provider',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against KeySay.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Why does KeySay ask for Allow Full Access?',
            a: 'Per the listing, iOS does not let keyboards use the microphone, so the KeySay app listens and hands the text to the keyboard, and that hand-off needs Full Access. The maker says it has no servers to send anything to. PromptQuorum has not verified this.',
          },
          {
            q: 'How much does KeySay cost?',
            a: 'On the US App Store, the app is free with a daily allowance, and Unlimited Dictation costs $9.99 once or $1.99 a month. The maker’s comparison page says every day includes 5 free minutes. Prices differ by country.',
          },
          {
            q: 'Does KeySay work in airplane mode?',
            a: 'The maker says yes, because speech recognition runs on the iPhone, and suggests testing it by dictating into Notes in airplane mode. PromptQuorum has not tested this.',
          },
          {
            q: 'Which speech models does KeySay use?',
            a: 'Whisper from OpenAI is built in, and Phonon-2, an English model from Fermion Research, is an optional download that needs iOS 18 or later, per the release notes.',
          },
          {
            q: 'What is the latest version of KeySay?',
            a: 'The App Store lists version 1.80, dated 23 November 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'KeySay is a recently updated iPhone voice keyboard that, per its maker, runs Whisper and an optional English model on the device and collects no data. Against that, the keyboard needs Allow Full Access, the app must stay open in the background, free use is capped at 5 minutes a day, no source code was found, no dictation language list was found and none of its privacy or accuracy claims was tested here. Try the free minutes on non-sensitive text first, and test airplane mode yourself.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[KeySay on the App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — version 1.80, price, requirements and privacy label, checked 26 December 2026.',
          '[KeySay website](https://keysay.app) — product summary and price, checked 26 December 2026.',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — the daily free minutes and the maker’s comparison.',
          '[Offline dictation guide](https://keysay.app/offline-dictation-iphone/) — setup steps and the background-app note.',
          '[KeySay privacy policy](https://keysay.app/privacy.html) — effective 26 October 2026.',
          '[Phonon-2 model card](https://huggingface.co/FermionResearch/Phonon-2) — the optional English model.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Diction Review](/power-local-llm/diction-review) — an iPhone voice keyboard with an open-source speech server.',
          '[Hovor Review](/power-local-llm/hovor-review) — a dictation app for Mac and iPhone.',
          '[Blitztext Review](/power-local-llm/blitztext-review) — an open-source dictation app for Mac and iPhone.',
          '[OpenWhispr Review](/power-local-llm/openwhispr-review) — dictation and meeting notes with local models.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'KeySay Review: Full Access and Daily Free Minutes',
      description: 'KeySay review: iPhone voice keyboard with on-device speech models. Allow Full Access, daily free minutes, prices, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/keysay-review',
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
        audienceType: 'iPhone owners evaluating a voice keyboard with on-device speech models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'KeySay',
          url: 'https://keysay.app',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'iOS',
          softwareVersion: '1.80',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/keysay-review',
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
          name: 'KeySay Review',
          item: 'https://www.promptquorum.com/power-local-llm/keysay-review',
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
    title: 'KeySay-Rezension: Voller Zugriff und tägliche Gratisminuten',
    seoTitle: 'KeySay-Rezension: Voller Zugriff, 5 Gratisminuten am Tag',
    intro: 'KeySay ist eine Sprachtastatur für iPhone und iPad, die laut Hersteller Sprache mit lokalen KI-Sprachmodellen auf dem Gerät in Text umwandelt. Diese Rezension beruht auf dem App-Store-Eintrag, der Website und der Datenschutzerklärung, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'KeySay, laut Hersteller Sprachtastatur mit lokalen Whisper-Modellen, braucht „Vollen Zugriff“ und bietet 5 Gratisminuten täglich, dann 9,99 € einmalig.',
    twitterDescription: 'KeySay, laut Hersteller Sprachtastatur mit lokalen Whisper-Modellen, braucht „Vollen Zugriff“ und bietet 5 Gratisminuten täglich, dann 9,99 € einmalig.',
    audience: 'iPhone-Besitzer, die wissen wollen, ob KeySay das Diktieren wirklich auf dem Telefon hält, was „Vollen Zugriff erlauben“ bedeutet, was der Gratis-Tarif abdeckt und welche Aussagen die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'KeySay Rezension',
    targetKeywords: [
      'keysay rezension',
      'keysay review',
      'keysay app',
      'keysay private dictation',
      'keysay iphone tastatur',
      'keysay voller zugriff',
      'keysay preis',
      'keysay offline diktieren',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay (Version 1.80, aktualisiert am 23. November 2026) ist eine Sprachtastatur für iPhone und iPad, die laut Hersteller lokale KI-Sprachmodelle auf dem Gerät nutzt, mit kostenlosen Tagesminuten und einer Freischaltung für einmalig 9,99 €.** Alle Aussagen zu Datenschutz und Genauigkeit stammen vom Hersteller, denn PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Braucht KeySay eine Internetverbindung?',
        answer: 'Laut Hersteller nein. Die Spracherkennung läuft auf dem iPhone, auch im Flugmodus. Die Datenschutzerklärung nennt nur zwei Netzwerknutzungen: den optionalen Download des Modells Phonon-2 und die Kaufprüfung bei Apple.',
        bullets: [
          'Die Tastatur braucht „Vollen Zugriff“, weil die KeySay-App zuhört und den Text an die Tastatur übergibt.',
          'Die kostenlose Nutzung ist laut Vergleichsseite des Herstellers auf 5 Minuten pro Tag begrenzt.',
          'Unbegrenzte Nutzung kostet im deutschen App Store einmalig 9,99 € oder 1,99 € im Monat.',
          'Phonon-2, ein englisches Modell, braucht iOS 18 oder neuer; die App selbst iOS 17.',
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
        label: 'Vor der Installation von KeySay',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist KeySay?',
        anchor: 'what-is-keysay',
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
            text: 'KeySay ist eine Sprachtastatur für iPhone und iPad, die laut Hersteller Sprache mit Whisper-Modellen auf dem Gerät in Text umwandelt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, fügen die Tastatur in den Einstellungen hinzu, erlauben den vollen Zugriff und diktieren in jede App, während die KeySay-App laut Hersteller im Hintergrund geöffnet bleibt.',
          },
        ],
        items: [
          'Pflege: Die App-Store-Version 1.80 trägt das Datum 23. November 2026, 33 Tage vor dieser Prüfung, und die App erschien erstmals am 22. Juli 2026; keine Warnung vor einem veralteten Projekt.',
          'Sprachmodelle: Whisper ist eingebaut, das englische Modell Phonon-2 ist ein optionaler Download in der App und braucht iOS 18 oder neuer.',
          'Preis: kostenlos mit Tageskontingent; unbegrenztes Diktieren kostet im deutschen Store einmalig 9,99 € oder 1,99 € im Monat.',
          'Hersteller: Verkäufer im Store ist MARINER COMPUTING, LLC; die Datenschutzerklärung nennt weder Adresse noch Land.',
          'Grundlage: App-Store-Eintrag, Website und Datenschutzerklärung, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat KeySay weder installiert noch ausgeführt oder gemessen. Aussagen zu Datenschutz, Offline-Betrieb und Genauigkeit stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von KeySay',
        content: '**Die Tastatur von KeySay verlangt „Vollen Zugriff“ und setzt voraus, dass die KeySay-App im Hintergrund läuft; lesen Sie, wie das funktioniert, bevor Sie ihr private Texte anvertrauen.**',
        items: [
          'Was die Startseite nicht vorn nennt: iOS erlaubt Tastaturen keinen Mikrofonzugriff, deshalb hört die KeySay-App zu und übergibt den Text an die Tastatur; diese Übergabe braucht „Vollen Zugriff“, laut [App-Store-Eintrag](https://apps.apple.com/de/app/keysay-private-dictation/id6762168533).',
          'Bekannte Grenze: Die [Offline-Anleitung](https://keysay.app/offline-dictation-iphone/) des Herstellers rät, die KeySay-App beim Diktieren im Hintergrund geöffnet zu lassen, und seine [Vergleichsseite](https://keysay.app/keysay-vs-apple-dictation/) nennt als Gratiskontingent 5 Minuten pro Tag.',
          'Vorsicht: Die Aussagen zu „keine Server“, „keine Analyse“ und Offline-Betrieb stammen aus der [Datenschutzerklärung](https://keysay.app/privacy.html) und dem Store-Eintrag des Herstellers; nichts Unabhängiges bestätigt sie, und Quellcode wurde nicht gefunden.',
          'Alternativen: [Diction](/de/power-local-llm/diction-review), [Hovor](/de/power-local-llm/hovor-review) oder [Blitztext](/de/power-local-llm/blitztext-review).',
          'Was diese Seite ergänzt: Voller Zugriff, Hintergrundbetrieb, Tageslimit und Store-Preise an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat KeySay weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'Was ist KeySay?',
        content: [
          '**KeySay ist eine Systemtastatur für iPhone und iPad, die das Tippen durch Diktieren ersetzt und dafür Sprachmodelle nutzt, die auf dem Gerät laufen.** Laut Website gibt es ein Layout nur für Sprache und ein QWERTY-plus-Sprache-Layout, dazu Autokorrektur, eigenes Vokabular und eigene Wortkorrekturen.',
          'Verkauft wird sie im [App Store](https://apps.apple.com/de/app/keysay-private-dictation/id6762168533) von MARINER COMPUTING, LLC und beschrieben auf [keysay.app](https://keysay.app). Whisper von OpenAI ist eingebaut; Phonon-2, ein englisches Modell von Fermion Research, lässt sich in der App herunterladen. Auf iPhones mit Apple Intelligence kann laut Eintrag das Apple-Modell auf dem Gerät falsch verstandene Wörter korrigieren und Füllwörter entfernen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**KeySay wird über den App Store installiert; einen anderen Download gibt es nicht.**',
        ],
        columns: [
          'Möglichkeit',
          'So bekommen Sie sie',
        ],
        rows: [
          {
            'Möglichkeit': 'iPhone und iPad',
            'So bekommen Sie sie': '[App-Store-Eintrag](https://apps.apple.com/de/app/keysay-private-dictation/id6762168533)',
          },
          {
            'Möglichkeit': 'Website',
            'So bekommen Sie sie': '[keysay.app](https://keysay.app)',
          },
          {
            'Möglichkeit': 'Datenschutzerklärung',
            'So bekommen Sie sie': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            'Möglichkeit': 'Preis im deutschen App Store',
            'So bekommen Sie sie': 'Kostenlos mit Tageskontingent; Unlimited Dictation 9,99 € einmalig; Unlimited Monthly 1,99 €',
          },
        ],
        note: 'Geprüfte Version: 1.80, laut App-Store-Abfrage vom 23. November 2026; das ist das neueste Upstream-Update zum Prüfzeitpunkt. Der Download umfasst laut Eintrag 198,7 MB; das Modell Phonon-2 ist ein separater Download. Die Preise zeigte der deutsche App Store am 26. Dezember 2026; sie können sich ändern.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**KeySay braucht iOS 17 oder neuer; das optionale Modell Phonon-2 braucht iOS 18 oder neuer.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Gerät',
            'Was die Quellen sagen': 'iPhone und iPad (laut Eintrag auch iPod touch kompatibel)',
          },
          {
            Punkt: 'iOS-Version',
            'Was die Quellen sagen': '17.0 oder neuer; Phonon-2 braucht iOS 18 oder neuer',
          },
          {
            Punkt: 'Tastatur einrichten',
            'Was die Quellen sagen': 'KeySay in den Einstellungen unter Tastaturen hinzufügen und vollen Zugriff erlauben',
          },
          {
            Punkt: 'Mikrofon',
            'Was die Quellen sagen': 'Die KeySay-App hört zu; die Tastatur erhält den Text',
          },
          {
            Punkt: 'Intelligente Bereinigung',
            'Was die Quellen sagen': 'Apples Modell auf dem Gerät, auf iPhones mit Apple Intelligence',
          },
          {
            Punkt: 'Sprachen',
            'Was die Quellen sagen': 'Eintrag und Website nennen Englisch; eine Liste der Diktiersprachen wurde nicht gefunden',
          },
        ],
        note: 'Ein RAM-Wert ist nicht veröffentlicht, daher ist die Geschwindigkeit auf älteren iPhones unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus dem Store-Eintrag oder der Website; nichts davon wurde getestet.**',
        ],
        items: [
          '**Sprachtastatur.** Läuft als Systemtastatur in Apps wie Nachrichten, Mail, Notizen und Safari, mit einem Layout nur für Sprache oder QWERTY plus Sprache.',
          '**Lokale Sprachmodelle.** Whisper eingebaut und Phonon-2 als optionaler Download; beide laufen laut Beschreibung auf dem iPhone.',
          '**Offline-Nutzung.** Laut Hersteller funktioniert das Diktieren ohne Verbindung, auch im Flugmodus.',
          '**Vokabular und Korrekturen.** Eigenes Vokabular für Namen und Fachbegriffe sowie eigene Korrekturen für falsch verstandene Wörter.',
          '**Intelligente Bereinigung.** Auf iPhones mit Apple Intelligence korrigiert Apples Modell auf dem Gerät falsch verstandene Wörter und entfernt Füllwörter, laut Eintrag.',
          '**Tipphilfen.** Autokorrektur, Emoji-Suche und eine Trackpad-Leertaste; die Release Notes zu 1.80 nennen ein neues Aussehen und das Tippen im Querformat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung, gültig ab 26. Oktober 2026, erhebt KeySay keine personenbezogenen Daten, hat keine Konten und speichert Einstellungen und heruntergeladene Sprachmodelle auf dem Gerät.** Käufe wickelt Apple ab, und die App prüft den Kaufstatus direkt bei Apple.',
          'Die einzige weitere Netzwerknutzung, die die Erklärung nennt, ist der optionale Download von Phonon-2; dabei kann der Hosting-Dienst übliche technische Angaben wie die IP-Adresse sehen. Das Datenschutzlabel im App Store lautet „Daten nicht erfasst“. Der Hersteller sagt außerdem, es gebe keine Werbung, keine Analyse und kein Tracking.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht, und iOS zeigt für Tastaturen mit vollem Zugriff die übliche Standardwarnung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone-Besitzer, die oft diktieren** und eine Tastatur für Sprache statt Apples Mikrofontaste wollen.',
          '**Menschen, denen der Verarbeitungsort der Sprache wichtig ist** und die sich auf Herstellerangaben stützen und sie selbst im Flugmodus testen.',
          '**Nutzer, die einen Einmalkauf einem Abo vorziehen**, mit einem Monatsplan als Alternative.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Der Hersteller veröffentlicht keinen Benchmark und sagt, die Genauigkeit hänge von Stimme, Akzent und Wortschatz ab.',
          '**Datenschutzaussagen.** Die Angaben zu Offline-Betrieb und fehlenden Servern wurden nicht am Netzwerkverkehr geprüft.',
          '**Sprachabdeckung.** Eine Liste der Diktiersprachen wurde nicht gefunden; der Store-Eintrag ist nur auf Englisch.',
          '**Herstelleridentität.** Verkäufer im Store ist MARINER COMPUTING, LLC; Adresse, Impressum und Land wurden nicht gefunden.',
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
            App: '[Diction](/de/power-local-llm/diction-review)',
            Plattformen: 'iPhone',
            'Preis / Lizenz': 'Kostenlos / MIT (nur Server)',
            Hauptunterschied: 'Sprachtastatur mit quelloffenem Sprachserver zum Selbstbetrieb; Text für die KI-Werkzeuge kann trotzdem in die Cloud gehen',
          },
          {
            App: '[Hovor](/de/power-local-llm/hovor-review)',
            Plattformen: 'Mac, iPhone, Windows (Beta)',
            'Preis / Lizenz': 'Kostenlos bis 2.000 Wörter pro Woche / Closed Source',
            Hauptunterschied: 'Diktier-App, die standardmäßig die Cloud nutzt, mit optionalen Modellen auf dem Gerät',
          },
          {
            App: '[Blitztext](/de/power-local-llm/blitztext-review)',
            Plattformen: 'Mac, iPhone, Windows (Beta)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Quelloffene Diktier-App mit Sprachmodellen auf dem Gerät und Schreibmodi',
          },
          {
            App: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iPhone',
            'Preis / Lizenz': 'Lokales Diktieren kostenlos / MIT',
            Hauptunterschied: 'Diktieren und Besprechungsnotizen mit lokalen Whisper- oder Parakeet-Modellen oder einem Cloud-Anbieter',
          },
        ],
        note: 'Wettbewerbsdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag. Keine wurde gegen KeySay getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Warum verlangt KeySay „Vollen Zugriff erlauben“?',
            a: 'Laut Eintrag erlaubt iOS Tastaturen keinen Mikrofonzugriff; deshalb hört die KeySay-App zu und übergibt den Text an die Tastatur, und diese Übergabe braucht vollen Zugriff. Der Hersteller sagt, er habe keine Server, an die etwas gehen könnte. PromptQuorum hat das nicht überprüft.',
          },
          {
            q: 'Was kostet KeySay?',
            a: 'Im deutschen App Store ist die App kostenlos mit Tageskontingent, und Unlimited Dictation kostet einmalig 9,99 € oder 1,99 € im Monat. Die Vergleichsseite des Herstellers nennt 5 Gratisminuten pro Tag. Preise unterscheiden sich je nach Land.',
          },
          {
            q: 'Funktioniert KeySay im Flugmodus?',
            a: 'Der Hersteller sagt ja, weil die Spracherkennung auf dem iPhone läuft, und empfiehlt, es durch Diktieren in Notizen im Flugmodus zu testen. PromptQuorum hat das nicht getestet.',
          },
          {
            q: 'Welche Sprachmodelle nutzt KeySay?',
            a: 'Whisper von OpenAI ist eingebaut, und Phonon-2, ein englisches Modell von Fermion Research, ist ein optionaler Download, der laut Release Notes iOS 18 oder neuer braucht.',
          },
          {
            q: 'Was ist die neueste Version von KeySay?',
            a: 'Der App Store zeigt Version 1.80 vom 23. November 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'KeySay ist eine kürzlich aktualisierte iPhone-Sprachtastatur, die laut Hersteller Whisper und ein optionales englisches Modell auf dem Gerät ausführt und keine Daten erhebt. Dagegen verlangt die Tastatur „Vollen Zugriff“, die App muss im Hintergrund geöffnet bleiben, die kostenlose Nutzung ist auf 5 Minuten pro Tag begrenzt, für die App wurde kein Quellcode gefunden, eine Liste der Diktiersprachen fehlt, und keine Aussage zu Datenschutz oder Genauigkeit wurde hier getestet. Probieren Sie zuerst die Gratisminuten mit unkritischem Text und testen Sie den Flugmodus selbst.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[KeySay im App Store](https://apps.apple.com/de/app/keysay-private-dictation/id6762168533) — Version 1.80, Preis, Voraussetzungen und Datenschutzlabel, geprüft am 26. Dezember 2026.',
          '[KeySay-Website](https://keysay.app) — Produktübersicht und Preis, geprüft am 26. Dezember 2026.',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — die Gratisminuten pro Tag und der Vergleich des Herstellers.',
          '[Offline-Diktier-Anleitung](https://keysay.app/offline-dictation-iphone/) — Einrichtung und Hinweis zur Hintergrund-App.',
          '[KeySay-Datenschutzerklärung](https://keysay.app/privacy.html) — gültig ab 26. Oktober 2026.',
          '[Modellkarte Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — das optionale englische Modell.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Diction Review](/de/power-local-llm/diction-review) — eine iPhone-Sprachtastatur mit quelloffenem Sprachserver.',
          '[Hovor Review](/de/power-local-llm/hovor-review) — eine Diktier-App für Mac und iPhone.',
          '[Blitztext Review](/de/power-local-llm/blitztext-review) — eine quelloffene Diktier-App für Mac und iPhone.',
          '[OpenWhispr Review](/de/power-local-llm/openwhispr-review) — Diktieren und Besprechungsnotizen mit lokalen Modellen.',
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
    title: 'Reseña de KeySay: acceso completo y minutos gratis al día',
    seoTitle: 'Reseña de KeySay: acceso completo y minutos gratis al día',
    intro: 'KeySay es un teclado de voz para iPhone y iPad que, según su creador, convierte la voz en texto con modelos de voz de IA local en el propio dispositivo. Esta reseña refleja su ficha de la App Store, su web y su política de privacidad, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'KeySay, según su creador, usa modelos Whisper locales en iPhone, pide «Permitir acceso completo» y da 5 minutos gratis al día; luego 9,99 € una vez.',
    twitterDescription: 'KeySay, según su creador, usa modelos Whisper locales en iPhone, pide «Permitir acceso completo» y da 5 minutos gratis al día; luego 9,99 € una vez.',
    audience: 'Dueños de iPhone que quieren saber si KeySay mantiene de verdad el dictado en el teléfono, qué significa «Permitir acceso completo», qué cubre el nivel gratuito y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de KeySay',
    targetKeywords: [
      'reseña keysay',
      'keysay review',
      'keysay app',
      'keysay private dictation',
      'keysay teclado iphone',
      'keysay acceso completo',
      'keysay precio',
      'keysay dictado sin conexión',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay (versión 1.80, actualizada el 23 de noviembre de 2026) es un teclado de voz para iPhone y iPad que, según su creador, usa modelos de voz de IA local en el dispositivo, con minutos diarios gratis y un desbloqueo único de 9,99 €.** Todas las afirmaciones sobre privacidad y precisión son del propio creador, porque PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Necesita KeySay conexión a internet?',
        answer: 'Según su creador, no. El reconocimiento de voz se ejecuta en el iPhone, también en modo avión. La política de privacidad solo menciona dos usos de red: la descarga opcional del modelo Phonon-2 y la comprobación de la compra con Apple.',
        bullets: [
          'El teclado necesita «Permitir acceso completo», porque la app KeySay escucha y pasa el texto al teclado.',
          'El uso gratuito se limita a 5 minutos al día, según la página de comparación del creador.',
          'El uso ilimitado cuesta 9,99 € una vez o 1,99 € al mes en la App Store de España.',
          'Phonon-2, un modelo en inglés, requiere iOS 18 o posterior; la app en sí, iOS 17.',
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
        label: 'Antes de instalar KeySay',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es KeySay?',
        anchor: 'what-is-keysay',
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
            text: 'KeySay es un teclado de voz para iPhone y iPad que, según su creador, convierte la voz en texto con modelos Whisper que se ejecutan en el dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, añades su teclado en Ajustes, permites el acceso completo y dictas en cualquier app mientras la app KeySay sigue abierta en segundo plano, según el creador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.80 de la App Store tiene fecha del 23 de noviembre de 2026, 33 días antes de esta comprobación, y la app se publicó por primera vez el 22 de julio de 2026; no se aplica aviso de proyecto abandonado.',
          'Modelos de voz: Whisper viene integrado y el modelo en inglés Phonon-2 es una descarga opcional dentro de la app que requiere iOS 18 o posterior.',
          'Precio: gratis con un cupo diario; el dictado ilimitado cuesta 9,99 € una vez o 1,99 € al mes en la tienda de España.',
          'Creador: el vendedor en la tienda es MARINER COMPUTING, LLC; la política de privacidad no da dirección ni país.',
          'Base: ficha de la App Store, web y política de privacidad, leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido KeySay. Las afirmaciones sobre privacidad, uso sin conexión y precisión son del propio creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar KeySay',
        content: '**El teclado de KeySay pide «Permitir acceso completo» y depende de que la app KeySay esté en segundo plano, así que lee cómo funciona antes de confiarle textos privados.**',
        items: [
          'Lo que la página de inicio no destaca: iOS no deja que los teclados usen el micrófono, así que la app KeySay escucha y pasa el texto al teclado, y ese traspaso necesita «Permitir acceso completo», según la [ficha de la App Store](https://apps.apple.com/es/app/keysay-private-dictation/id6762168533).',
          'Límite conocido: la [guía de dictado sin conexión](https://keysay.app/offline-dictation-iphone/) del creador indica dejar la app KeySay abierta en segundo plano mientras dictas, y su [página de comparación](https://keysay.app/keysay-vs-apple-dictation/) fija el cupo gratuito en 5 minutos cada día.',
          'Cuidado: las afirmaciones de «sin servidores», «sin analítica» y uso sin conexión proceden de la [política de privacidad](https://keysay.app/privacy.html) y de la ficha del creador; nada independiente las confirma y no se encontró código fuente.',
          'Alternativas: [Diction](/es/power-local-llm/diction-review), [Hovor](/es/power-local-llm/hovor-review) o [Blitztext](/es/power-local-llm/blitztext-review).',
          'Lo que añade esta página: acceso completo, uso en segundo plano, límite diario y precios de tienda en un solo sitio.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado KeySay.',
      },
      overview: {
        id: 'what-is-keysay',
        title: '¿Qué es KeySay?',
        content: [
          '**KeySay es un teclado de sistema para iPhone y iPad que sustituye la escritura por el dictado, con modelos de voz que se ejecutan en el dispositivo.** Según su web, tiene un diseño solo de voz y otro QWERTY más voz, además de autocorrección, vocabulario propio y correcciones de palabras a tu gusto.',
          'Se vende en la [App Store](https://apps.apple.com/es/app/keysay-private-dictation/id6762168533) por MARINER COMPUTING, LLC y se describe en [keysay.app](https://keysay.app). Whisper de OpenAI viene integrado; Phonon-2, un modelo en inglés de Fermion Research, se puede descargar dentro de la app. En iPhone con Apple Intelligence, la ficha dice que el modelo de Apple en el dispositivo puede corregir palabras mal entendidas y quitar muletillas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**KeySay se instala desde la App Store; no se ofrece otra descarga.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/es/app/keysay-private-dictation/id6762168533)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[keysay.app](https://keysay.app)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            'Opción': 'Precio en la App Store de España',
            'Cómo conseguirla': 'Gratis con cupo diario; Unlimited Dictation 9,99 € una vez; Unlimited Monthly 1,99 €',
          },
        ],
        note: 'Versión revisada: 1.80, con fecha del 23 de noviembre de 2026 según la consulta a la App Store, que es la última actualización de origen en el momento de la comprobación. La descarga ocupa 198,7 MB según la ficha; el modelo Phonon-2 es una descarga aparte. Los precios son los que mostraba la tienda de España el 26 de diciembre de 2026 y pueden cambiar.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**KeySay necesita iOS 17 o posterior; el modelo opcional Phonon-2 necesita iOS 18 o posterior.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Dispositivo',
            'Qué dicen las fuentes': 'iPhone y iPad (la ficha indica que el iPod touch también es compatible)',
          },
          {
            Elemento: 'Versión de iOS',
            'Qué dicen las fuentes': '17.0 o posterior; Phonon-2 requiere iOS 18 o posterior',
          },
          {
            Elemento: 'Configurar el teclado',
            'Qué dicen las fuentes': 'Añadir KeySay en Ajustes, en Teclados, y permitir el acceso completo',
          },
          {
            Elemento: 'Micrófono',
            'Qué dicen las fuentes': 'La app KeySay escucha; el teclado recibe el texto',
          },
          {
            Elemento: 'Limpieza inteligente',
            'Qué dicen las fuentes': 'Modelo de Apple en el dispositivo, en iPhone con Apple Intelligence',
          },
          {
            Elemento: 'Idiomas',
            'Qué dicen las fuentes': 'La ficha y la web indican inglés; no se encontró una lista de idiomas de dictado',
          },
        ],
        note: 'No se publica una cifra de RAM, así que se desconoce la velocidad en iPhone antiguos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la ficha o de la web; nada se ha probado.**',
        ],
        items: [
          '**Teclado de voz.** Funciona como teclado de sistema en apps como Mensajes, Mail, Notas y Safari, con un diseño solo de voz o QWERTY más voz.',
          '**Modelos de voz locales.** Whisper integrado y Phonon-2 como descarga opcional; ambos se describen como ejecutados en el iPhone.',
          '**Uso sin conexión.** El creador dice que el dictado funciona sin conexión, también en modo avión.',
          '**Vocabulario y correcciones.** Vocabulario propio para nombres y jerga, y correcciones tuyas para palabras que entiende mal.',
          '**Limpieza inteligente.** En iPhone con Apple Intelligence, el modelo de Apple en el dispositivo corrige palabras mal entendidas y quita muletillas, según la ficha.',
          '**Ayudas de escritura.** Autocorrección, búsqueda de emojis y barra espaciadora tipo trackpad; las notas de la versión 1.80 añaden un nuevo aspecto y la escritura en horizontal.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, vigente desde el 26 de octubre de 2026, KeySay no recoge información personal, no tiene cuentas y guarda los ajustes y los modelos de voz descargados en el dispositivo.** Las compras las gestiona Apple, y la app comprueba el estado de la compra directamente con Apple.',
          'El único otro uso de red que cita la política es la descarga opcional de Phonon-2, en la que el servicio de alojamiento puede ver datos técnicos habituales como la dirección IP. La etiqueta de privacidad de la App Store dice «Datos no recopilados». El creador añade que no hay anuncios, analítica ni seguimiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red, e iOS muestra su aviso estándar para los teclados que piden acceso completo.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Dueños de iPhone que dictan a menudo** y quieren un teclado centrado en la voz en lugar del botón de micrófono de Apple.',
          '**Personas a quienes importa dónde se procesa la voz** y que aceptan basarse en lo que dice el creador y comprobarlo ellas mismas en modo avión.',
          '**Usuarios que prefieren un pago único a una suscripción**, con un plan mensual como alternativa.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** El creador no publica ninguna prueba comparativa y dice que la precisión depende de tu voz, acento y vocabulario.',
          '**Afirmaciones de privacidad.** Las afirmaciones de uso sin conexión y sin servidores no se contrastaron con el tráfico de red.',
          '**Cobertura de idiomas.** No se encontró una lista de idiomas de dictado; la ficha de la tienda está solo en inglés.',
          '**Identidad del creador.** El vendedor en la tienda es MARINER COMPUTING, LLC; no se encontró dirección, aviso legal ni país.',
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
            App: '[Diction](/es/power-local-llm/diction-review)',
            Plataformas: 'iPhone',
            'Precio / licencia': 'Gratis / MIT (solo el servidor)',
            'Diferencia clave': 'Teclado de voz con un servidor de voz de código abierto que puedes ejecutar tú; el texto de sus herramientas de IA aún puede ir a su nube',
          },
          {
            App: '[Hovor](/es/power-local-llm/hovor-review)',
            Plataformas: 'Mac, iPhone, Windows (beta)',
            'Precio / licencia': 'Gratis hasta 2.000 palabras por semana / código cerrado',
            'Diferencia clave': 'App de dictado que usa la nube por defecto, con modelos opcionales en el dispositivo',
          },
          {
            App: '[Blitztext](/es/power-local-llm/blitztext-review)',
            Plataformas: 'Mac, iPhone, Windows (beta)',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de dictado de código abierto con modelos de voz en el dispositivo y modos de escritura',
          },
          {
            App: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone',
            'Precio / licencia': 'Dictado local gratis / MIT',
            'Diferencia clave': 'Dictado y notas de reuniones con modelos locales Whisper o Parakeet o un proveedor en la nube',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a KeySay.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Por qué KeySay pide «Permitir acceso completo»?',
            a: 'Según la ficha, iOS no deja que los teclados usen el micrófono, así que la app KeySay escucha y pasa el texto al teclado, y ese traspaso necesita acceso completo. El creador dice que no tiene servidores a los que enviar nada. PromptQuorum no lo ha verificado.',
          },
          {
            q: '¿Cuánto cuesta KeySay?',
            a: 'En la App Store de España la app es gratuita con un cupo diario, y Unlimited Dictation cuesta 9,99 € una vez o 1,99 € al mes. La página de comparación del creador dice que cada día incluye 5 minutos gratis. Los precios varían según el país.',
          },
          {
            q: '¿Funciona KeySay en modo avión?',
            a: 'El creador dice que sí, porque el reconocimiento de voz se ejecuta en el iPhone, y sugiere comprobarlo dictando en Notas en modo avión. PromptQuorum no lo ha probado.',
          },
          {
            q: '¿Qué modelos de voz usa KeySay?',
            a: 'Whisper de OpenAI viene integrado, y Phonon-2, un modelo en inglés de Fermion Research, es una descarga opcional que requiere iOS 18 o posterior, según las notas de la versión.',
          },
          {
            q: '¿Cuál es la última versión de KeySay?',
            a: 'La App Store muestra la versión 1.80, con fecha del 23 de noviembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'KeySay es un teclado de voz para iPhone actualizado hace poco que, según su creador, ejecuta Whisper y un modelo opcional en inglés en el dispositivo y no recoge datos. En contra, el teclado exige «Permitir acceso completo», la app debe seguir abierta en segundo plano, el uso gratuito se limita a 5 minutos al día, no se encontró código fuente de la app, no se encontró una lista de idiomas de dictado y ninguna afirmación de privacidad o precisión se probó aquí. Prueba primero los minutos gratis con texto no sensible y comprueba tú mismo el modo avión.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[KeySay en la App Store](https://apps.apple.com/es/app/keysay-private-dictation/id6762168533) — versión 1.80, precio, requisitos y etiqueta de privacidad, comprobados el 26 de diciembre de 2026.',
          '[Sitio web de KeySay](https://keysay.app) — resumen del producto y precio, comprobados el 26 de diciembre de 2026.',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — los minutos gratis diarios y la comparación del creador.',
          '[Guía de dictado sin conexión](https://keysay.app/offline-dictation-iphone/) — pasos de configuración y la nota sobre la app en segundo plano.',
          '[Política de privacidad de KeySay](https://keysay.app/privacy.html) — vigente desde el 26 de octubre de 2026.',
          '[Ficha del modelo Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — el modelo opcional en inglés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Diction Review](/es/power-local-llm/diction-review) — un teclado de voz para iPhone con servidor de voz de código abierto.',
          '[Hovor Review](/es/power-local-llm/hovor-review) — una app de dictado para Mac y iPhone.',
          '[Blitztext Review](/es/power-local-llm/blitztext-review) — una app de dictado de código abierto para Mac y iPhone.',
          '[OpenWhispr Review](/es/power-local-llm/openwhispr-review) — dictado y notas de reuniones con modelos locales.',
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
    title: 'Avis sur KeySay : accès complet et minutes gratuites par jour',
    seoTitle: 'Avis sur KeySay : accès complet et 5 minutes gratuites',
    intro: 'KeySay est un clavier vocal pour iPhone et iPad qui, selon son éditeur, transforme la voix en texte avec des modèles vocaux d’IA locale sur l’appareil. Cet avis s’appuie sur sa fiche App Store, son site et sa politique de confidentialité, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'KeySay, selon son éditeur, utilise Whisper en local sur iPhone, demande « Accès complet » et offre 5 minutes gratuites par jour, puis 9,99 € une fois.',
    twitterDescription: 'KeySay, selon son éditeur, utilise Whisper en local sur iPhone, demande « Accès complet » et offre 5 minutes gratuites par jour, puis 9,99 € une fois.',
    audience: 'Les propriétaires d’iPhone qui veulent savoir si KeySay garde vraiment la dictée sur le téléphone, ce que signifie « Autoriser l’accès complet », ce que couvre l’offre gratuite et quelles affirmations les sources laissent sans confirmation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis KeySay',
    targetKeywords: [
      'avis keysay',
      'keysay review',
      'keysay app',
      'keysay private dictation',
      'keysay clavier iphone',
      'keysay accès complet',
      'keysay prix',
      'keysay dictée hors ligne',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay (version 1.80, mise à jour le 23 novembre 2026) est un clavier vocal pour iPhone et iPad qui, selon son éditeur, utilise des modèles vocaux d’IA locale sur l’appareil, avec des minutes gratuites par jour et un déblocage unique à 9,99 €.** Toutes les affirmations sur la confidentialité et la précision sont celles de l’éditeur, car PromptQuorum n’a pas testé l’app.',
    quickAnswerTop: {
      fr: {
        question: 'KeySay a-t-il besoin d’une connexion internet ?',
        answer: 'Selon son éditeur, non. La reconnaissance vocale s’exécute sur l’iPhone, y compris en mode avion. La politique de confidentialité ne cite que deux usages du réseau : le téléchargement facultatif du modèle Phonon-2 et la vérification de l’achat auprès d’Apple.',
        bullets: [
          'Le clavier a besoin de « Autoriser l’accès complet », car l’app KeySay écoute et transmet le texte au clavier.',
          'L’usage gratuit est limité à 5 minutes par jour, d’après la page de comparaison de l’éditeur.',
          'L’usage illimité coûte 9,99 € une fois ou 1,99 € par mois sur l’App Store France.',
          'Phonon-2, un modèle en anglais, exige iOS 18 ou plus ; l’app elle-même, iOS 17.',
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
        label: 'Avant d’installer KeySay',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que KeySay ?',
        anchor: 'what-is-keysay',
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
            text: 'KeySay est un clavier vocal pour iPhone et iPad qui, selon son éditeur, transforme la voix en texte avec des modèles Whisper exécutés sur l’appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’app, ajoutez son clavier dans les Réglages, autorisez l’accès complet et dictez dans n’importe quelle app pendant que l’app KeySay reste ouverte en arrière-plan, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : la version 1.80 de l’App Store date du 23 novembre 2026, 33 jours avant cette vérification, et l’app est sortie le 22 juillet 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Modèles vocaux : Whisper est intégré, et le modèle anglais Phonon-2 est un téléchargement facultatif dans l’app qui exige iOS 18 ou plus.',
          'Prix : gratuit avec un quota quotidien ; la dictée illimitée coûte 9,99 € une fois ou 1,99 € par mois sur la boutique française.',
          'Éditeur : le vendeur sur la boutique est MARINER COMPUTING, LLC ; la politique de confidentialité ne donne ni adresse ni pays.',
          'Base : fiche App Store, site et politique de confidentialité, lus le 26 décembre 2026, sans test personnel.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré KeySay. Les affirmations sur la confidentialité, l’usage hors ligne et la précision sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer KeySay',
        content: '**Le clavier de KeySay demande « Autoriser l’accès complet » et suppose que l’app KeySay tourne en arrière-plan ; lisez comment cela fonctionne avant de lui confier des textes privés.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : iOS ne permet pas aux claviers d’utiliser le micro, donc l’app KeySay écoute et transmet le texte au clavier, et ce transfert exige « Autoriser l’accès complet », d’après la [fiche App Store](https://apps.apple.com/fr/app/keysay-private-dictation/id6762168533).',
          'Limite connue : le [guide de dictée hors ligne](https://keysay.app/offline-dictation-iphone/) de l’éditeur conseille de laisser l’app KeySay ouverte en arrière-plan pendant la dictée, et sa [page de comparaison](https://keysay.app/keysay-vs-apple-dictation/) fixe le quota gratuit à 5 minutes chaque jour.',
          'Prudence : les affirmations « aucun serveur », « aucune analyse » et usage hors ligne viennent de la [politique de confidentialité](https://keysay.app/privacy.html) et de la fiche de l’éditeur ; rien d’indépendant ne les confirme et aucun code source n’a été trouvé.',
          'Alternatives : [Diction](/fr/power-local-llm/diction-review), [Hovor](/fr/power-local-llm/hovor-review) ou [Blitztext](/fr/power-local-llm/blitztext-review).',
          'Ce que cette page ajoute : accès complet, usage en arrière-plan, limite quotidienne et prix de la boutique au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé KeySay.',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'Qu’est-ce que KeySay ?',
        content: [
          '**KeySay est un clavier système pour iPhone et iPad qui remplace la saisie par la dictée, avec des modèles vocaux exécutés sur l’appareil.** Selon son site, il propose une disposition voix seule et une disposition QWERTY avec voix, ainsi que la correction automatique, un vocabulaire personnalisé et vos propres corrections de mots.',
          'Il est vendu sur l’[App Store](https://apps.apple.com/fr/app/keysay-private-dictation/id6762168533) par MARINER COMPUTING, LLC et décrit sur [keysay.app](https://keysay.app). Whisper d’OpenAI est intégré ; Phonon-2, un modèle anglais de Fermion Research, peut être téléchargé dans l’app. Sur les iPhone avec Apple Intelligence, la fiche indique que le modèle Apple sur l’appareil peut corriger des mots mal compris et retirer les mots de remplissage.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**KeySay s’installe depuis l’App Store ; aucun autre téléchargement n’est proposé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/fr/app/keysay-private-dictation/id6762168533)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[keysay.app](https://keysay.app)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            Option: 'Prix sur l’App Store France',
            'Comment l’obtenir': 'Gratuit avec quota quotidien ; Unlimited Dictation 9,99 € une fois ; Unlimited Monthly 1,99 €',
          },
        ],
        note: 'Version examinée : 1.80, datée du 23 novembre 2026 d’après la requête App Store, soit la dernière mise à jour en amont au moment de la vérification. Le téléchargement pèse 198,7 Mo d’après la fiche ; le modèle Phonon-2 est un téléchargement séparé. Les prix sont ceux affichés par la boutique française le 26 décembre 2026 et peuvent changer.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**KeySay exige iOS 17 ou plus ; le modèle facultatif Phonon-2 exige iOS 18 ou plus.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Appareil',
            'Ce que disent les sources': 'iPhone et iPad (la fiche indique aussi la compatibilité avec l’iPod touch)',
          },
          {
            'Élément': 'Version d’iOS',
            'Ce que disent les sources': '17.0 ou plus ; Phonon-2 exige iOS 18 ou plus',
          },
          {
            'Élément': 'Réglage du clavier',
            'Ce que disent les sources': 'Ajouter KeySay dans Réglages, sous Claviers, et autoriser l’accès complet',
          },
          {
            'Élément': 'Micro',
            'Ce que disent les sources': 'L’app KeySay écoute ; le clavier reçoit le texte',
          },
          {
            'Élément': 'Nettoyage intelligent',
            'Ce que disent les sources': 'Modèle Apple sur l’appareil, sur les iPhone avec Apple Intelligence',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': 'La fiche et le site indiquent l’anglais ; aucune liste de langues de dictée n’a été trouvée',
          },
        ],
        note: 'Aucune valeur de RAM n’est publiée ; la vitesse sur les anciens iPhone est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit vient de la fiche ou du site ; rien n’a été testé.**',
        ],
        items: [
          '**Clavier vocal.** Fonctionne comme clavier système dans des apps telles que Messages, Mail, Notes et Safari, avec une disposition voix seule ou clavier plus voix.',
          '**Modèles vocaux locaux.** Whisper intégré et Phonon-2 en téléchargement facultatif ; les deux sont décrits comme exécutés sur l’iPhone.',
          '**Usage hors ligne.** L’éditeur dit que la dictée fonctionne sans connexion, y compris en mode avion.',
          '**Vocabulaire et corrections.** Vocabulaire personnalisé pour les noms et le jargon, et vos propres corrections pour les mots mal compris.',
          '**Nettoyage intelligent.** Sur les iPhone avec Apple Intelligence, le modèle Apple sur l’appareil corrige les mots mal compris et retire les mots de remplissage, d’après la fiche.',
          '**Aides à la saisie.** Correction automatique, recherche d’émojis et barre d’espace façon trackpad ; les notes de la version 1.80 ajoutent un nouveau look et la saisie en mode paysage.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, en vigueur depuis le 26 octobre 2026, KeySay ne collecte aucune donnée personnelle, n’a pas de comptes et garde les réglages et les modèles vocaux téléchargés sur l’appareil.** Les achats sont gérés par Apple, et l’app vérifie l’état de l’achat directement auprès d’Apple.',
          'Le seul autre usage du réseau cité par la politique est le téléchargement facultatif de Phonon-2, pour lequel le service d’hébergement peut voir des informations techniques habituelles comme l’adresse IP. L’étiquette de confidentialité de l’App Store indique « Données non collectées ». L’éditeur dit aussi qu’il n’y a ni publicité, ni analyse, ni suivi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, non des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau, et iOS affiche son avertissement standard pour les claviers qui demandent l’accès complet.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’iPhone qui dictent souvent** et veulent un clavier tourné vers la voix plutôt que le bouton micro d’Apple.',
          '**Les personnes qui se soucient du lieu de traitement de la voix** et acceptent de s’appuyer sur l’éditeur tout en testant elles-mêmes le mode avion.',
          '**Les utilisateurs qui préfèrent un achat unique à un abonnement**, avec un plan mensuel en alternative.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** L’éditeur ne publie aucun benchmark et dit que la précision dépend de votre voix, de votre accent et de votre vocabulaire.',
          '**Déclarations de confidentialité.** Les affirmations sur l’usage hors ligne et l’absence de serveur n’ont pas été comparées au trafic réseau.',
          '**Couverture linguistique.** Aucune liste de langues de dictée n’a été trouvée ; la fiche de la boutique est uniquement en anglais.',
          '**Identité de l’éditeur.** Le vendeur sur la boutique est MARINER COMPUTING, LLC ; ni adresse, ni mentions légales, ni pays n’ont été trouvés.',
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
            App: '[Diction](/fr/power-local-llm/diction-review)',
            Plateformes: 'iPhone',
            'Prix / licence': 'Gratuit / MIT (serveur seulement)',
            'Différence clé': 'Clavier vocal avec un serveur vocal open source à héberger soi-même ; le texte des outils d’IA peut quand même aller dans son cloud',
          },
          {
            App: '[Hovor](/fr/power-local-llm/hovor-review)',
            Plateformes: 'Mac, iPhone, Windows (bêta)',
            'Prix / licence': 'Gratuit jusqu’à 2 000 mots par semaine / code fermé',
            'Différence clé': 'App de dictée qui utilise le cloud par défaut, avec des modèles facultatifs sur l’appareil',
          },
          {
            App: '[Blitztext](/fr/power-local-llm/blitztext-review)',
            Plateformes: 'Mac, iPhone, Windows (bêta)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'App de dictée open source avec modèles vocaux sur l’appareil et modes d’écriture',
          },
          {
            App: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iPhone',
            'Prix / licence': 'Dictée locale gratuite / MIT',
            'Différence clé': 'Dictée et notes de réunion avec des modèles locaux Whisper ou Parakeet ou un fournisseur cloud',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque app. Aucune n’a été testée face à KeySay.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Pourquoi KeySay demande-t-il « Autoriser l’accès complet » ?',
            a: 'Selon la fiche, iOS ne permet pas aux claviers d’utiliser le micro, donc l’app KeySay écoute et transmet le texte au clavier, et ce transfert exige l’accès complet. L’éditeur dit n’avoir aucun serveur auquel envoyer quoi que ce soit. PromptQuorum ne l’a pas vérifié.',
          },
          {
            q: 'Combien coûte KeySay ?',
            a: 'Sur l’App Store France, l’app est gratuite avec un quota quotidien, et Unlimited Dictation coûte 9,99 € une fois ou 1,99 € par mois. La page de comparaison de l’éditeur indique 5 minutes gratuites chaque jour. Les prix varient selon le pays.',
          },
          {
            q: 'KeySay fonctionne-t-il en mode avion ?',
            a: 'L’éditeur dit que oui, car la reconnaissance vocale s’exécute sur l’iPhone, et suggère de le vérifier en dictant dans Notes en mode avion. PromptQuorum ne l’a pas testé.',
          },
          {
            q: 'Quels modèles vocaux KeySay utilise-t-il ?',
            a: 'Whisper d’OpenAI est intégré, et Phonon-2, un modèle anglais de Fermion Research, est un téléchargement facultatif qui exige iOS 18 ou plus, d’après les notes de version.',
          },
          {
            q: 'Quelle est la dernière version de KeySay ?',
            a: 'L’App Store affiche la version 1.80, datée du 23 novembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'KeySay est un clavier vocal pour iPhone récemment mis à jour qui, selon son éditeur, exécute Whisper et un modèle anglais facultatif sur l’appareil et ne collecte aucune donnée. En revanche, le clavier exige « Autoriser l’accès complet », l’app doit rester ouverte en arrière-plan, l’usage gratuit est plafonné à 5 minutes par jour, aucun code source de l’app n’a été trouvé, aucune liste de langues de dictée n’a été trouvée et aucune affirmation de confidentialité ou de précision n’a été testée ici. Essayez d’abord les minutes gratuites sur un texte non sensible, puis testez vous-même le mode avion.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[KeySay sur l’App Store](https://apps.apple.com/fr/app/keysay-private-dictation/id6762168533) — version 1.80, prix, prérequis et étiquette de confidentialité, vérifiés le 26 décembre 2026.',
          '[Site de KeySay](https://keysay.app) — présentation du produit et prix, vérifiés le 26 décembre 2026.',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — les minutes gratuites par jour et la comparaison de l’éditeur.',
          '[Guide de dictée hors ligne](https://keysay.app/offline-dictation-iphone/) — étapes de réglage et remarque sur l’app en arrière-plan.',
          '[Politique de confidentialité de KeySay](https://keysay.app/privacy.html) — en vigueur depuis le 26 octobre 2026.',
          '[Fiche du modèle Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — le modèle anglais facultatif.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Diction Review](/fr/power-local-llm/diction-review) — un clavier vocal pour iPhone avec serveur vocal open source.',
          '[Hovor Review](/fr/power-local-llm/hovor-review) — une app de dictée pour Mac et iPhone.',
          '[Blitztext Review](/fr/power-local-llm/blitztext-review) — une app de dictée open source pour Mac et iPhone.',
          '[OpenWhispr Review](/fr/power-local-llm/openwhispr-review) — dictée et notes de réunion avec des modèles locaux.',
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
    title: 'KeySayレビュー：フルアクセスと1日の無料分を解説',
    seoTitle: 'KeySayレビュー：フルアクセスと1日5分の無料枠を解説',
    intro: 'KeySayは、メーカーによればローカルAIの音声モデルを端末上で動かして音声を文字にする、iPhone・iPad向けの音声キーボードです。このレビューは2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシーに基づいており、PromptQuorumはアプリをインストールも実行もしていません。',
    metaDescription: '開発元によると、iPhone用音声キーボードKeySayはローカルのWhisperモデルを使い、「フルアクセスを許可」が必要。1日5分まで無料、その後は¥1,500の買い切り。',
    twitterDescription: '開発元によると、iPhone用音声キーボードKeySayはローカルのWhisperモデルを使い、「フルアクセスを許可」が必要。1日5分まで無料、その後は¥1,500の買い切り。',
    audience: 'KeySayが本当に音声入力を端末内にとどめるのか、「フルアクセスを許可」とは何か、無料プランの範囲、情報源が確認していない主張を知りたいiPhoneユーザー。',
    readTime: '約6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'KeySay レビュー',
    targetKeywords: [
      'keysay レビュー',
      'keysay アプリ',
      'keysay private dictation',
      'keysay iphone キーボード',
      'keysay フルアクセス',
      'keysay 料金',
      'keysay オフライン 音声入力',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay（バージョン1.80、2026年11月23日更新）は、メーカーによればローカルAIの音声モデルを端末上で動かすiPhone・iPad向け音声キーボードで、毎日の無料分と¥1,500の買い切りで使えます。** プライバシーと精度に関する記述はすべてメーカー自身の説明です。PromptQuorumはアプリをテストしていません。',
    quickAnswerTop: {
      ja: {
        question: 'KeySayにインターネット接続は必要ですか？',
        answer: 'メーカーによれば不要です。音声認識はiPhone上で動き、機内モードでも使えます。プライバシーポリシーがネットワークの利用として挙げているのは、任意のPhonon-2モデルのダウンロードと、Appleでの購入確認の2つだけです。',
        bullets: [
          'KeySayアプリが音声を聞き取り、テキストをキーボードに渡すため、キーボードには「フルアクセスを許可」が必要です。',
          '無料での利用は、メーカーの比較ページによれば1日5分までです。',
          '無制限の利用は、日本のApp Storeで¥1,500の買い切り、または月額¥300です。',
          '英語モデルのPhonon-2にはiOS 18以降が必要で、アプリ本体はiOS 17以降です。',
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
        label: 'KeySayをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'KeySayとは？',
        anchor: 'what-is-keysay',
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
            text: 'KeySayは、メーカーによれば端末上で動くWhisperモデルで音声を文字にする、iPhone・iPad向けの音声キーボードです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをインストールし、設定でキーボードを追加し、フルアクセスを許可すれば、メーカーの説明ではKeySayアプリをバックグラウンドで開いたまま、どのアプリにも音声入力できます。',
          },
        ],
        items: [
          'メンテナンス：App Storeのバージョン1.80は2026年11月23日付で、今回の確認の33日前です。アプリの初回公開は2026年7月22日で、放置プロジェクトの警告は該当しません。',
          '音声モデル：Whisperを内蔵し、英語モデルのPhonon-2はアプリ内から任意でダウンロードでき、iOS 18以降が必要です。',
          '料金：1日の利用枠付きで無料。無制限の音声入力は、日本のストアで¥1,500の買い切り、または月額¥300です。',
          'メーカー：ストア上の販売元はMARINER COMPUTING, LLCで、プライバシーポリシーに住所や国の記載はありません。',
          '根拠：2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシー。実機テストは行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはKeySayをインストール・実行・計測していません。プライバシー、オフライン動作、精度に関する記述はメーカー自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'KeySayをインストールする前に',
        content: '**KeySayのキーボードは「フルアクセスを許可」を求め、KeySayアプリがバックグラウンドで動いていることを前提にしています。個人的な文章を任せる前に、仕組みを確認してください。**',
        items: [
          'トップページで強調されていない点：iOSではキーボードがマイクを使えないため、KeySayアプリが音声を聞き取ってテキストをキーボードに渡します。この受け渡しに「フルアクセスを許可」が必要だと、[App Storeの掲載情報](https://apps.apple.com/jp/app/keysay-private-dictation/id6762168533)にあります。',
          '既知の制限：メーカーの[オフライン音声入力ガイド](https://keysay.app/offline-dictation-iphone/)は、音声入力中はKeySayアプリをバックグラウンドで開いたままにするよう案内しており、[比較ページ](https://keysay.app/keysay-vs-apple-dictation/)では無料枠を毎日5分としています。',
          '注意：サーバーなし、分析なし、オフライン動作という主張は、メーカーの[プライバシーポリシー](https://keysay.app/privacy.html)と掲載情報によるものです。第三者による裏付けはなく、ソースコードも見つかりませんでした。',
          '代替：[Diction](/ja/power-local-llm/diction-review)、[Hovor](/ja/power-local-llm/hovor-review)、[Blitztext](/ja/power-local-llm/blitztext-review)。',
          'このページの付加価値：フルアクセス、バックグラウンド動作、1日の上限、ストアの料金を1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはKeySayをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'KeySayとは？',
        content: [
          '**KeySayは、入力を音声入力に置き換えるiPhone・iPad向けのシステムキーボードで、端末上で動く音声モデルを使います。** 公式サイトによれば、音声のみのレイアウトとQWERTY＋音声のレイアウトがあり、自動修正、独自の語彙、聞き間違いの修正登録に対応します。',
          '[App Store](https://apps.apple.com/jp/app/keysay-private-dictation/id6762168533)でMARINER COMPUTING, LLCが販売し、[keysay.app](https://keysay.app)で説明されています。OpenAIのWhisperを内蔵し、Fermion Researchの英語モデルPhonon-2はアプリ内でダウンロードできます。Apple Intelligence対応のiPhoneでは、端末上のAppleのモデルが聞き間違いの修正やフィラー語の削除を行えると掲載情報にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**KeySayはApp Storeからインストールします。ほかのダウンロード方法はありません。**',
        ],
        columns: [
          '入手先',
          '入手方法',
        ],
        rows: [
          {
            '入手先': 'iPhone・iPad',
            '入手方法': '[App Storeの掲載ページ](https://apps.apple.com/jp/app/keysay-private-dictation/id6762168533)',
          },
          {
            '入手先': '公式サイト',
            '入手方法': '[keysay.app](https://keysay.app)',
          },
          {
            '入手先': 'プライバシーポリシー',
            '入手方法': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            '入手先': '日本のApp Storeでの料金',
            '入手方法': '1日の利用枠付きで無料。Unlimited Dictation ¥1,500（買い切り）、Unlimited Monthly ¥300',
          },
        ],
        note: '確認したバージョン：1.80。App Storeの照会で2026年11月23日付となっており、確認時点で上流の最新更新です。ダウンロードサイズは掲載情報で198.7MBで、Phonon-2モデルは別ダウンロードです。料金は2026年12月26日時点の日本のストア表示で、変わる場合があります。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**KeySayにはiOS 17以降が必要で、任意のPhonon-2モデルにはiOS 18以降が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の内容',
        ],
        rows: [
          {
            '項目': '対応端末',
            '情報源の内容': 'iPhoneとiPad（掲載情報ではiPod touchにも対応）',
          },
          {
            '項目': 'iOSのバージョン',
            '情報源の内容': '17.0以降。Phonon-2はiOS 18以降',
          },
          {
            '項目': 'キーボードの設定',
            '情報源の内容': '設定の「キーボード」でKeySayを追加し、フルアクセスを許可',
          },
          {
            '項目': 'マイク',
            '情報源の内容': 'KeySayアプリが音声を聞き取り、キーボードがテキストを受け取る',
          },
          {
            '項目': 'スマート整形',
            '情報源の内容': 'Apple Intelligence対応のiPhoneで、端末上のAppleのモデルを使用',
          },
          {
            '項目': '対応言語',
            '情報源の内容': '掲載情報とサイトは英語と記載。音声入力の対応言語リストは見つかりませんでした',
          },
        ],
        note: 'RAMの要件は公開されていないため、古いiPhoneでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報または公式サイトによる内容で、テストはしていません。**',
        ],
        items: [
          '**音声キーボード。** メッセージ、メール、メモ、Safariなどでシステムキーボードとして使え、音声のみまたはQWERTY＋音声のレイアウトを選べます。',
          '**ローカルの音声モデル。** Whisperを内蔵し、Phonon-2は任意のダウンロードです。どちらもiPhone上で動くと説明されています。',
          '**オフライン利用。** メーカーによれば、機内モードを含め、接続なしで音声入力できます。',
          '**語彙と修正。** 名前や専門用語の独自語彙と、聞き間違えやすい言葉の修正を登録できます。',
          '**スマート整形。** Apple Intelligence対応のiPhoneでは、端末上のAppleのモデルが聞き間違いを直し、フィラー語を取り除くと掲載情報にあります。',
          '**入力の補助。** 自動修正、絵文字検索、トラックパッド式のスペースバー。バージョン1.80のリリースノートには、新しいデザインと横向き入力が書かれています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年10月26日施行のプライバシーポリシーによれば、KeySayは個人情報を収集せず、アカウントもなく、設定とダウンロードした音声モデルを端末内に保存します。** 購入はAppleが処理し、アプリは購入状況をAppleに直接確認します。',
          'ポリシーが挙げるそのほかのネットワーク利用は、任意のPhonon-2のダウンロードだけで、このときホスティングサービスがIPアドレスなどの一般的な技術情報を取得する場合があります。App Storeのプライバシー表示は「データは収集されません」です。メーカーは広告、分析、トラッキングもないとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはメーカー自身の説明で、監査結果ではありません。PromptQuorumはネットワーク通信を検査しておらず、フルアクセスを求めるキーボードにはiOSの標準的な警告が表示されます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**音声入力を頻繁に使うiPhoneユーザー**で、Appleのマイクボタンより音声中心のキーボードを求める人。',
          '**音声がどこで処理されるかを重視する人**で、メーカーの説明を前提にしつつ、機内モードで自分で試せる人。',
          '**サブスクより買い切りを好むユーザー**（代替として月額プランもあります）。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** メーカーはベンチマークを公開しておらず、精度は声、アクセント、語彙によって変わるとしています。',
          '**プライバシーの主張。** オフライン動作とサーバーなしの主張は、ネットワーク通信で確認していません。',
          '**対応言語。** 音声入力の対応言語リストは見つかりませんでした。ストアの掲載は英語のみです。',
          '**メーカーの身元。** ストア上の販売元はMARINER COMPUTING, LLCで、住所、運営者情報、国は見つかりませんでした。',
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
            'アプリ': '[Diction](/ja/power-local-llm/diction-review)',
            '対応プラットフォーム': 'iPhone',
            '料金／ライセンス': '無料／MIT（サーバーのみ）',
            '主な違い': '自分で動かせるオープンソースの音声サーバーを持つ音声キーボード。AIツール用のテキストはクラウドへ送られる場合あり',
          },
          {
            'アプリ': '[Hovor](/ja/power-local-llm/hovor-review)',
            '対応プラットフォーム': 'Mac、iPhone、Windows（ベータ）',
            '料金／ライセンス': '週2,000語まで無料／クローズドソース',
            '主な違い': '既定でクラウドを使う音声入力アプリ。端末上のモデルは任意',
          },
          {
            'アプリ': '[Blitztext](/ja/power-local-llm/blitztext-review)',
            '対応プラットフォーム': 'Mac、iPhone、Windows（ベータ）',
            '料金／ライセンス': '無料／MIT',
            '主な違い': '端末上の音声モデルと文章モードを備えたオープンソースの音声入力アプリ',
          },
          {
            'アプリ': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応プラットフォーム': 'Mac、Windows、Linux、iPhone',
            '料金／ライセンス': 'ローカル音声入力は無料／MIT',
            '主な違い': 'ローカルのWhisperやParakeetモデル、またはクラウドを使う音声入力と会議メモ',
          },
        ],
        note: '競合の情報は頻繁に変わります。各アプリの最新の料金、ライセンス、対応プラットフォームはそれぞれの掲載ページで確認してください。KeySayとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'KeySayはなぜ「フルアクセスを許可」を求めるのですか？',
            a: '掲載情報によれば、iOSではキーボードがマイクを使えないため、KeySayアプリが音声を聞き取ってテキストをキーボードに渡し、この受け渡しにフルアクセスが必要です。メーカーは、何かを送る先のサーバーを持たないと説明しています。PromptQuorumは確認していません。',
          },
          {
            q: 'KeySayの料金は？',
            a: '日本のApp Storeでは、1日の利用枠付きで無料、Unlimited Dictationは¥1,500の買い切り、または月額¥300です。メーカーの比較ページは、毎日5分の無料枠があるとしています。料金は国によって異なります。',
          },
          {
            q: 'KeySayは機内モードで動きますか？',
            a: 'メーカーは、音声認識がiPhone上で動くので動作するとし、機内モードでメモに音声入力して試すよう勧めています。PromptQuorumは試していません。',
          },
          {
            q: 'KeySayはどの音声モデルを使いますか？',
            a: 'OpenAIのWhisperを内蔵し、Fermion Researchの英語モデルPhonon-2は任意のダウンロードで、リリースノートによればiOS 18以降が必要です。',
          },
          {
            q: 'KeySayの最新バージョンは？',
            a: 'App Storeではバージョン1.80（2026年11月23日付）です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'KeySayは最近更新されたiPhone用音声キーボードで、メーカーによればWhisperと任意の英語モデルを端末上で動かし、データを収集しません。一方で、キーボードにはフルアクセスの許可が必要で、アプリはバックグラウンドで開いておく必要があり、無料利用は1日5分までで、アプリのソースコードは見つかりませんでした。音声入力の対応言語リストは見つからず、プライバシーや精度の主張もここでは検証していません。まず無料枠で機密性の低い文章を試し、機内モードは自分で確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのKeySay](https://apps.apple.com/jp/app/keysay-private-dictation/id6762168533) — バージョン1.80、料金、動作要件、プライバシー表示。2026年12月26日確認。',
          '[KeySay公式サイト](https://keysay.app) — 製品概要と料金。2026年12月26日確認。',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — 毎日の無料分とメーカーの比較。',
          '[オフライン音声入力ガイド](https://keysay.app/offline-dictation-iphone/) — 設定手順とバックグラウンド動作の注意。',
          '[KeySayのプライバシーポリシー](https://keysay.app/privacy.html) — 2026年10月26日施行。',
          '[Phonon-2のモデルカード](https://huggingface.co/FermionResearch/Phonon-2) — 任意の英語モデル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Dictionレビュー](/ja/power-local-llm/diction-review) — オープンソースの音声サーバーを持つiPhone用音声キーボード。',
          '[Hovorレビュー](/ja/power-local-llm/hovor-review) — MacとiPhone向けの音声入力アプリ。',
          '[Blitztextレビュー](/ja/power-local-llm/blitztext-review) — MacとiPhone向けのオープンソース音声入力アプリ。',
          '[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review) — ローカルモデルによる音声入力と会議メモ。',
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
    title: 'Análise do KeySay: acesso total e minutos grátis por dia',
    seoTitle: 'Análise do KeySay: acesso total e 5 minutos grátis por dia',
    intro: 'O KeySay é um teclado de voz para iPhone e iPad que, segundo o fabricante, converte fala em texto com modelos de voz de IA local no próprio aparelho. Esta análise reflete a página da App Store, o site e a política de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O KeySay, segundo o desenvolvedor, usa Whisper local no iPhone, pede «Permitir acesso total» e dá 5 minutos grátis por dia; depois R$ 59,90 uma vez.',
    twitterDescription: 'O KeySay, segundo o desenvolvedor, usa Whisper local no iPhone, pede «Permitir acesso total» e dá 5 minutos grátis por dia; depois R$ 59,90 uma vez.',
    audience: 'Donos de iPhone que querem saber se o KeySay mantém mesmo o ditado no celular, o que significa «Permitir acesso total», o que o plano gratuito cobre e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do KeySay',
    targetKeywords: [
      'análise keysay',
      'keysay review',
      'keysay app',
      'keysay private dictation',
      'keysay teclado iphone',
      'keysay acesso total',
      'keysay preço',
      'keysay ditado offline',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**O KeySay (versão 1.80, atualizada em 23 de novembro de 2026) é um teclado de voz para iPhone e iPad que, segundo o fabricante, usa modelos de voz de IA local no aparelho, com minutos grátis por dia e um desbloqueio único de R$ 59,90.** Todas as afirmações sobre privacidade e precisão são do próprio fabricante, porque a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'O KeySay precisa de conexão com a internet?',
        answer: 'Segundo o fabricante, não. O reconhecimento de voz roda no iPhone, inclusive no modo avião. A política de privacidade cita só dois usos de rede: o download opcional do modelo Phonon-2 e a verificação da compra com a Apple.',
        bullets: [
          'O teclado precisa de «Permitir acesso total», porque o app KeySay escuta e passa o texto ao teclado.',
          'O uso gratuito é limitado a 5 minutos por dia, segundo a página de comparação do fabricante.',
          'O uso ilimitado custa R$ 59,90 uma vez ou R$ 12,90 por mês na App Store do Brasil.',
          'O Phonon-2, um modelo em inglês, exige iOS 18 ou superior; o app em si, iOS 17.',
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
        label: 'Antes de instalar o KeySay',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o KeySay?',
        anchor: 'what-is-keysay',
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
            text: 'O KeySay é um teclado de voz para iPhone e iPad que, segundo o fabricante, converte fala em texto com modelos Whisper executados no aparelho.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, adiciona o teclado em Ajustes, permite o acesso total e dita em qualquer app enquanto o app KeySay fica aberto em segundo plano, segundo o fabricante.',
          },
        ],
        items: [
          'Manutenção: a versão 1.80 da App Store tem data de 23 de novembro de 2026, 33 dias antes desta verificação, e o app foi lançado em 22 de julho de 2026; não se aplica aviso de projeto abandonado.',
          'Modelos de voz: o Whisper vem embutido, e o modelo em inglês Phonon-2 é um download opcional no app que exige iOS 18 ou superior.',
          'Preço: grátis com cota diária; o ditado ilimitado custa R$ 59,90 uma vez ou R$ 12,90 por mês na loja do Brasil.',
          'Fabricante: o vendedor na loja é MARINER COMPUTING, LLC; a política de privacidade não traz endereço nem país.',
          'Base: página da App Store, site e política de privacidade, lidos em 26 de dezembro de 2026, sem teste próprio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o KeySay. As afirmações sobre privacidade, uso offline e precisão são do próprio fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o KeySay',
        content: '**O teclado do KeySay pede «Permitir acesso total» e depende de o app KeySay ficar em segundo plano; leia como isso funciona antes de confiar textos privados a ele.**',
        items: [
          'O que a página inicial não destaca: o iOS não deixa teclados usarem o microfone, então o app KeySay escuta e passa o texto ao teclado, e essa passagem exige «Permitir acesso total», segundo a [página da App Store](https://apps.apple.com/br/app/keysay-private-dictation/id6762168533).',
          'Limite conhecido: o [guia de ditado offline](https://keysay.app/offline-dictation-iphone/) do fabricante manda deixar o app KeySay aberto em segundo plano ao ditar, e sua [página de comparação](https://keysay.app/keysay-vs-apple-dictation/) fixa a cota gratuita em 5 minutos por dia.',
          'Cuidado: as afirmações de «sem servidores», «sem análise» e uso offline vêm da [política de privacidade](https://keysay.app/privacy.html) e da página do fabricante; nada independente as confirma e não se encontrou código-fonte.',
          'Alternativas: [Diction](/pt/power-local-llm/diction-review), [Hovor](/pt/power-local-llm/hovor-review) ou [Blitztext](/pt/power-local-llm/blitztext-review).',
          'O que esta página acrescenta: acesso total, uso em segundo plano, limite diário e preços da loja num só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o KeySay.',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'O que é o KeySay?',
        content: [
          '**O KeySay é um teclado de sistema para iPhone e iPad que troca a digitação pelo ditado, com modelos de voz executados no aparelho.** Segundo o site, há um layout só de voz e outro QWERTY mais voz, além de autocorreção, vocabulário próprio e correções de palavras definidas por você.',
          'Ele é vendido na [App Store](https://apps.apple.com/br/app/keysay-private-dictation/id6762168533) pela MARINER COMPUTING, LLC e descrito em [keysay.app](https://keysay.app). O Whisper da OpenAI vem embutido; o Phonon-2, um modelo em inglês da Fermion Research, pode ser baixado dentro do app. Em iPhones com Apple Intelligence, a página diz que o modelo da Apple no aparelho pode corrigir palavras mal entendidas e remover vícios de fala.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O KeySay é instalado pela App Store; não há outro download.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Página da App Store](https://apps.apple.com/br/app/keysay-private-dictation/id6762168533)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[keysay.app](https://keysay.app)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            'Opção': 'Preço na App Store do Brasil',
            'Como obter': 'Grátis com cota diária; Unlimited Dictation R$ 59,90 uma vez; Unlimited Monthly R$ 12,90',
          },
        ],
        note: 'Versão analisada: 1.80, com data de 23 de novembro de 2026 segundo a consulta à App Store, a atualização mais recente da origem na hora da verificação. O download tem 198,7 MB segundo a página; o modelo Phonon-2 é um download separado. Os preços são os que a loja do Brasil mostrava em 26 de dezembro de 2026 e podem mudar.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O KeySay exige iOS 17 ou superior; o modelo opcional Phonon-2 exige iOS 18 ou superior.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Aparelho',
            'O que as fontes dizem': 'iPhone e iPad (a página diz que o iPod touch também é compatível)',
          },
          {
            Item: 'Versão do iOS',
            'O que as fontes dizem': '17.0 ou superior; o Phonon-2 exige iOS 18 ou superior',
          },
          {
            Item: 'Configurar o teclado',
            'O que as fontes dizem': 'Adicionar o KeySay em Ajustes, em Teclados, e permitir o acesso total',
          },
          {
            Item: 'Microfone',
            'O que as fontes dizem': 'O app KeySay escuta; o teclado recebe o texto',
          },
          {
            Item: 'Limpeza inteligente',
            'O que as fontes dizem': 'Modelo da Apple no aparelho, em iPhones com Apple Intelligence',
          },
          {
            Item: 'Idiomas',
            'O que as fontes dizem': 'A página e o site indicam inglês; não se encontrou lista de idiomas de ditado',
          },
        ],
        note: 'Não há valor de RAM publicado, então a velocidade em iPhones antigos é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem da página da loja ou do site; nada foi testado.**',
        ],
        items: [
          '**Teclado de voz.** Funciona como teclado de sistema em apps como Mensagens, Mail, Notas e Safari, com layout só de voz ou QWERTY mais voz.',
          '**Modelos de voz locais.** Whisper embutido e Phonon-2 como download opcional; ambos descritos como executados no iPhone.',
          '**Uso offline.** O fabricante diz que o ditado funciona sem conexão, inclusive no modo avião.',
          '**Vocabulário e correções.** Vocabulário próprio para nomes e jargões, e correções suas para palavras que ele entende mal.',
          '**Limpeza inteligente.** Em iPhones com Apple Intelligence, o modelo da Apple no aparelho corrige palavras mal entendidas e remove vícios de fala, segundo a página.',
          '**Ajudas de digitação.** Autocorreção, busca de emojis e barra de espaço tipo trackpad; as notas da versão 1.80 trazem novo visual e digitação na horizontal.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, em vigor desde 26 de outubro de 2026, o KeySay não coleta informações pessoais, não tem contas e guarda ajustes e modelos de voz baixados no aparelho.** As compras são processadas pela Apple, e o app verifica o status da compra diretamente com a Apple.',
          'O único outro uso de rede citado pela política é o download opcional do Phonon-2, em que o serviço de hospedagem pode ver dados técnicos comuns, como o endereço IP. O selo de privacidade da App Store diz «Dados não coletados». O fabricante também diz que não há anúncios, análise nem rastreamento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede, e o iOS mostra seu aviso padrão para teclados que pedem acesso total.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone que ditam com frequência** e querem um teclado voltado à voz em vez do botão de microfone da Apple.',
          '**Quem se importa com onde a fala é processada** e aceita se apoiar no fabricante e testar o modo avião por conta própria.',
          '**Usuários que preferem compra única a assinatura**, com um plano mensal como alternativa.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** O fabricante não publica benchmark e diz que a precisão depende da sua voz, sotaque e vocabulário.',
          '**Afirmações de privacidade.** As afirmações de uso offline e de ausência de servidores não foram conferidas com o tráfego de rede.',
          '**Cobertura de idiomas.** Não se encontrou lista de idiomas de ditado; a página da loja está só em inglês.',
          '**Identidade do fabricante.** O vendedor na loja é MARINER COMPUTING, LLC; não se encontrou endereço, aviso legal nem país.',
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
            App: '[Diction](/pt/power-local-llm/diction-review)',
            Plataformas: 'iPhone',
            'Preço / licença': 'Grátis / MIT (só o servidor)',
            'Diferença principal': 'Teclado de voz com servidor de voz de código aberto que você mesmo roda; o texto das ferramentas de IA ainda pode ir para a nuvem',
          },
          {
            App: '[Hovor](/pt/power-local-llm/hovor-review)',
            Plataformas: 'Mac, iPhone, Windows (beta)',
            'Preço / licença': 'Grátis até 2.000 palavras por semana / código fechado',
            'Diferença principal': 'App de ditado que usa a nuvem por padrão, com modelos opcionais no aparelho',
          },
          {
            App: '[Blitztext](/pt/power-local-llm/blitztext-review)',
            Plataformas: 'Mac, iPhone, Windows (beta)',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de ditado de código aberto com modelos de voz no aparelho e modos de escrita',
          },
          {
            App: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone',
            'Preço / licença': 'Ditado local grátis / MIT',
            'Diferença principal': 'Ditado e notas de reunião com modelos locais Whisper ou Parakeet ou um provedor na nuvem',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o KeySay.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Por que o KeySay pede «Permitir acesso total»?',
            a: 'Segundo a página, o iOS não deixa teclados usarem o microfone, então o app KeySay escuta e passa o texto ao teclado, e essa passagem exige acesso total. O fabricante diz que não tem servidores para onde enviar nada. A PromptQuorum não verificou isso.',
          },
          {
            q: 'Quanto custa o KeySay?',
            a: 'Na App Store do Brasil, o app é grátis com cota diária, e o Unlimited Dictation custa R$ 59,90 uma vez ou R$ 12,90 por mês. A página de comparação do fabricante diz que cada dia inclui 5 minutos grátis. Os preços variam por país.',
          },
          {
            q: 'O KeySay funciona no modo avião?',
            a: 'O fabricante diz que sim, porque o reconhecimento de voz roda no iPhone, e sugere testar ditando em Notas no modo avião. A PromptQuorum não testou.',
          },
          {
            q: 'Quais modelos de voz o KeySay usa?',
            a: 'O Whisper da OpenAI vem embutido, e o Phonon-2, um modelo em inglês da Fermion Research, é um download opcional que exige iOS 18 ou superior, segundo as notas da versão.',
          },
          {
            q: 'Qual é a versão mais recente do KeySay?',
            a: 'A App Store mostra a versão 1.80, de 23 de novembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O KeySay é um teclado de voz para iPhone atualizado há pouco que, segundo o fabricante, executa o Whisper e um modelo opcional em inglês no aparelho e não coleta dados. Em contrapartida, o teclado exige «Permitir acesso total», o app precisa ficar aberto em segundo plano, o uso gratuito é limitado a 5 minutos por dia, não se encontrou código-fonte do app, não se encontrou lista de idiomas de ditado e nenhuma afirmação de privacidade ou precisão foi testada aqui. Experimente primeiro os minutos grátis com texto não sensível e teste você mesmo o modo avião.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[KeySay na App Store](https://apps.apple.com/br/app/keysay-private-dictation/id6762168533) — versão 1.80, preço, requisitos e selo de privacidade, verificados em 26 de dezembro de 2026.',
          '[Site do KeySay](https://keysay.app) — resumo do produto e preço, verificados em 26 de dezembro de 2026.',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — os minutos grátis por dia e a comparação do fabricante.',
          '[Guia de ditado offline](https://keysay.app/offline-dictation-iphone/) — passos de configuração e a nota sobre o app em segundo plano.',
          '[Política de privacidade do KeySay](https://keysay.app/privacy.html) — em vigor desde 26 de outubro de 2026.',
          '[Ficha do modelo Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — o modelo opcional em inglês.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Diction Review](/pt/power-local-llm/diction-review) — um teclado de voz para iPhone com servidor de voz de código aberto.',
          '[Hovor Review](/pt/power-local-llm/hovor-review) — um app de ditado para Mac e iPhone.',
          '[Blitztext Review](/pt/power-local-llm/blitztext-review) — um app de ditado de código aberto para Mac e iPhone.',
          '[OpenWhispr Review](/pt/power-local-llm/openwhispr-review) — ditado e notas de reunião com modelos locais.',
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
    title: 'مراجعة KeySay: الوصول الكامل والدقائق المجانية اليومية',
    seoTitle: 'مراجعة KeySay: الوصول الكامل و5 دقائق مجانية يومياً',
    intro: 'KeySay لوحة مفاتيح صوتية لـ iPhone وiPad تحوّل الكلام إلى نص، بحسب صانعها، بنماذج صوتية للذكاء الاصطناعي المحلي على الجهاز نفسه. تعكس هذه المراجعة صفحة App Store والموقع الرسمي وسياسة الخصوصية التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'KeySay لوحة مفاتيح صوتية لـ iPhone تعمل بنماذج Whisper محلية بحسب مطوّرها، تطلب «السماح بالوصول الكامل» وتمنح 5 دقائق مجانية يومياً ثم 9.99 دولار.',
    twitterDescription: 'KeySay لوحة مفاتيح صوتية لـ iPhone تعمل بنماذج Whisper محلية بحسب مطوّرها، تطلب «السماح بالوصول الكامل» وتمنح 5 دقائق مجانية يومياً ثم 9.99 دولار.',
    audience: 'مستخدمو iPhone الذين يريدون معرفة هل يُبقي KeySay الإملاء على الهاتف فعلاً، وماذا يعني «السماح بالوصول الكامل»، وما الذي تغطيه الخطة المجانية، وأي ادعاءات تتركها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة KeySay',
    targetKeywords: [
      'مراجعة keysay',
      'تطبيق keysay',
      'keysay private dictation',
      'لوحة مفاتيح keysay iphone',
      'keysay الوصول الكامل',
      'سعر keysay',
      'keysay إملاء بدون إنترنت',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay (الإصدار 1.80، حُدّث في 23 نوفمبر 2026) لوحة مفاتيح صوتية لـ iPhone وiPad تشغّل، بحسب صانعها، نماذج صوتية للذكاء الاصطناعي المحلي على الجهاز، مع دقائق مجانية يومياً وفتح كامل بسعر 9.99 دولار مرة واحدة.** كل ما يرد هنا عن الخصوصية والدقة هو كلام الصانع نفسه، لأن PromptQuorum لم تختبر التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'هل يحتاج KeySay إلى اتصال بالإنترنت؟',
        answer: 'بحسب صانعه، لا. يعمل التعرف على الكلام على الـ iPhone، حتى في وضع الطيران. وتذكر سياسة الخصوصية استخدامين فقط للشبكة: التنزيل الاختياري لنموذج Phonon-2 والتحقق من الشراء لدى Apple.',
        bullets: [
          'تحتاج لوحة المفاتيح إلى «السماح بالوصول الكامل» لأن تطبيق KeySay هو الذي يصغي ثم يمرّر النص إلى لوحة المفاتيح.',
          'الاستخدام المجاني محدود بـ 5 دقائق يومياً بحسب صفحة المقارنة لدى الصانع.',
          'الاستخدام غير المحدود يكلّف 9.99 دولار مرة واحدة أو 1.99 دولار شهرياً في متجر App Store الأمريكي.',
          'يتطلب Phonon-2، وهو نموذج إنجليزي، iOS 18 أو أحدث، ويتطلب التطبيق نفسه iOS 17.',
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
        label: 'قبل تثبيت KeySay',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو KeySay؟',
        anchor: 'what-is-keysay',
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
            text: 'KeySay لوحة مفاتيح صوتية لـ iPhone وiPad تحوّل الكلام إلى نص، بحسب صانعها، بنماذج Whisper التي تعمل على الجهاز.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتضيف لوحة المفاتيح من الإعدادات وتسمح بالوصول الكامل، ثم تُملي في أي تطبيق بينما يبقى تطبيق KeySay مفتوحاً في الخلفية، بحسب الصانع.',
          },
        ],
        items: [
          'الصيانة: إصدار App Store 1.80 مؤرخ في 23 نوفمبر 2026 أي قبل 33 يوماً من هذا الفحص، وصدر التطبيق أول مرة في 22 يوليو 2026؛ ولا ينطبق تحذير المشروع المهجور.',
          'النماذج الصوتية: Whisper مدمج، ونموذج Phonon-2 الإنجليزي تنزيل اختياري داخل التطبيق ويتطلب iOS 18 أو أحدث.',
          'السعر: مجاني بحصة يومية؛ والإملاء غير المحدود 9.99 دولار مرة واحدة أو 1.99 دولار شهرياً في المتجر الأمريكي.',
          'الصانع: البائع في المتجر هو MARINER COMPUTING, LLC؛ ولا تذكر سياسة الخصوصية عنواناً ولا دولة.',
          'الأساس: صفحة App Store والموقع وسياسة الخصوصية، قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق KeySay ولم تشغّله ولم تقِسه. ما يرد أدناه عن الخصوصية والعمل دون إنترنت والدقة هو كلام الصانع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت KeySay',
        content: '**تطلب لوحة مفاتيح KeySay «السماح بالوصول الكامل» وتعتمد على بقاء تطبيق KeySay يعمل في الخلفية، فاقرأ كيف يعمل ذلك قبل أن تأتمنه على نصوص خاصة.**',
        items: [
          'ما لا تقدّمه الصفحة الرئيسية في المقدمة: لا يسمح iOS للوحات المفاتيح باستخدام الميكروفون، لذلك يصغي تطبيق KeySay ويمرّر النص إلى لوحة المفاتيح، وهذا التمرير يحتاج «السماح بالوصول الكامل»، بحسب [صفحة App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).',
          'حد معروف: يوصي [دليل الإملاء دون إنترنت](https://keysay.app/offline-dictation-iphone/) لدى الصانع بترك تطبيق KeySay مفتوحاً في الخلفية أثناء الإملاء، وتحدد [صفحة المقارنة](https://keysay.app/keysay-vs-apple-dictation/) الحصة المجانية بـ 5 دقائق كل يوم.',
          'احذر: ادعاءات «بلا خوادم» و«بلا تحليلات» والعمل دون إنترنت مصدرها [سياسة الخصوصية](https://keysay.app/privacy.html) وصفحة المتجر لدى الصانع؛ ولا شيء مستقل يؤكدها، ولم يُعثر على الشيفرة المصدرية.',
          'البدائل: [Diction](/ar/power-local-llm/diction-review) أو [Hovor](/ar/power-local-llm/hovor-review) أو [Blitztext](/ar/power-local-llm/blitztext-review).',
          'ما تضيفه هذه الصفحة: الوصول الكامل والعمل في الخلفية والحد اليومي وأسعار المتجر في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق KeySay ولم تختبره.',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'ما هو KeySay؟',
        content: [
          '**KeySay لوحة مفاتيح نظامية لـ iPhone وiPad تستبدل الكتابة بالإملاء، وتستخدم نماذج صوتية تعمل على الجهاز.** بحسب موقعه، فيه تخطيط للصوت فقط وتخطيط QWERTY مع الصوت، إضافة إلى التصحيح التلقائي ومفردات مخصصة وتصحيحاتك الخاصة للكلمات.',
          'يُباع في [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) من MARINER COMPUTING, LLC ويُوصف في [keysay.app](https://keysay.app). نموذج Whisper من OpenAI مدمج؛ أما Phonon-2 وهو نموذج إنجليزي من Fermion Research فيمكن تنزيله داخل التطبيق. وعلى أجهزة iPhone التي تدعم Apple Intelligence تقول الصفحة إن نموذج Apple على الجهاز يمكنه تصحيح الكلمات المفهومة خطأً وحذف كلمات الحشو.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت KeySay من App Store ولا يُعرض تنزيل آخر.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[صفحة App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[keysay.app](https://keysay.app)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            'الخيار': 'السعر في App Store الأمريكي',
            'كيف تحصل عليه': 'مجاني بحصة يومية؛ Unlimited Dictation بسعر 9.99 دولار مرة واحدة؛ Unlimited Monthly بسعر 1.99 دولار',
          },
        ],
        note: 'الإصدار المفحوص: 1.80، مؤرخ في 23 نوفمبر 2026 بحسب استعلام App Store، وهو أحدث تحديث لدى المصدر وقت الفحص. حجم التنزيل 198.7 ميغابايت بحسب الصفحة؛ ونموذج Phonon-2 تنزيل منفصل. الأسعار هي ما عرضه المتجر الأمريكي في 26 ديسمبر 2026 وقد تختلف من بلد إلى آخر.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يتطلب KeySay نظام iOS 17 أو أحدث؛ ويتطلب نموذج Phonon-2 الاختياري iOS 18 أو أحدث.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'الجهاز',
            'ما تقوله المصادر': 'iPhone وiPad (تذكر الصفحة أن iPod touch متوافق أيضاً)',
          },
          {
            'البند': 'إصدار iOS',
            'ما تقوله المصادر': '17.0 أو أحدث؛ ويتطلب Phonon-2 الإصدار 18 أو أحدث',
          },
          {
            'البند': 'إعداد لوحة المفاتيح',
            'ما تقوله المصادر': 'أضف KeySay من الإعدادات ضمن لوحات المفاتيح واسمح بالوصول الكامل',
          },
          {
            'البند': 'الميكروفون',
            'ما تقوله المصادر': 'يصغي تطبيق KeySay وتستقبل لوحة المفاتيح النص',
          },
          {
            'البند': 'التنظيف الذكي',
            'ما تقوله المصادر': 'نموذج Apple على الجهاز، في أجهزة iPhone التي تدعم Apple Intelligence',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': 'تذكر الصفحة والموقع الإنجليزية؛ ولم يُعثر على قائمة بلغات الإملاء',
          },
        ],
        note: 'لا توجد قيمة منشورة للذاكرة العشوائية، لذا فالسرعة على أجهزة iPhone الأقدم غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحة المتجر أو الموقع؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**لوحة مفاتيح صوتية.** تعمل لوحة مفاتيح نظامية في تطبيقات مثل الرسائل والبريد والملاحظات وSafari، بتخطيط صوتي فقط أو QWERTY مع الصوت.',
          '**نماذج صوتية محلية.** Whisper مدمج وPhonon-2 تنزيل اختياري؛ وكلاهما موصوف بأنه يعمل على الـ iPhone.',
          '**الاستخدام دون إنترنت.** يقول الصانع إن الإملاء يعمل دون اتصال، بما في ذلك وضع الطيران.',
          '**المفردات والتصحيحات.** مفردات مخصصة للأسماء والمصطلحات، وتصحيحاتك الخاصة للكلمات التي يسيء فهمها.',
          '**التنظيف الذكي.** في أجهزة iPhone التي تدعم Apple Intelligence يصحّح نموذج Apple على الجهاز الكلمات المفهومة خطأً ويحذف كلمات الحشو، بحسب الصفحة.',
          '**مساعدات الكتابة.** تصحيح تلقائي وبحث عن الرموز التعبيرية ومفتاح مسافة بشكل لوحة لمس؛ وتذكر ملاحظات الإصدار 1.80 مظهراً جديداً وكتابة بالوضع الأفقي.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية السارية منذ 26 أكتوبر 2026، لا يجمع KeySay أي معلومات شخصية، ولا توجد حسابات، وتُحفظ الإعدادات والنماذج الصوتية المنزَّلة على الجهاز.** تتولى Apple عمليات الشراء، ويتحقق التطبيق من حالة الشراء مباشرة لدى Apple.',
          'الاستخدام الوحيد الآخر للشبكة الذي تذكره السياسة هو تنزيل Phonon-2 الاختياري، وفيه قد ترى خدمة الاستضافة معلومات تقنية معتادة مثل عنوان IP. وتقول بطاقة الخصوصية في App Store «لا تُجمع بيانات». ويضيف الصانع أنه لا توجد إعلانات ولا تحليلات ولا تتبع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الصانع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة، ويعرض iOS تحذيره المعتاد للوحات المفاتيح التي تطلب الوصول الكامل.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو iPhone الذين يُملون كثيراً** ويريدون لوحة مفاتيح تتمحور حول الصوت بدل زر الميكروفون من Apple.',
          '**من يهمّهم مكان معالجة الكلام** ويقبلون الاعتماد على كلام الصانع مع اختبار وضع الطيران بأنفسهم.',
          '**المستخدمون الذين يفضلون الشراء مرة واحدة على الاشتراك**، مع خطة شهرية بديلاً.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** لا ينشر الصانع أي اختبار قياسي، ويقول إن الدقة تعتمد على صوتك ولهجتك ومفرداتك.',
          '**ادعاءات الخصوصية.** لم يُتحقق من ادعاءات العمل دون إنترنت وغياب الخوادم عبر حركة الشبكة.',
          '**تغطية اللغات.** لم يُعثر على قائمة بلغات الإملاء؛ وصفحة المتجر بالإنجليزية فقط.',
          '**هوية الصانع.** البائع في المتجر هو MARINER COMPUTING, LLC؛ ولم يُعثر على عنوان أو بيانات قانونية أو دولة.',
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
            'التطبيق': '[Diction](/ar/power-local-llm/diction-review)',
            'المنصات': 'iPhone',
            'السعر / الترخيص': 'مجاني / MIT (الخادم فقط)',
            'الفرق الرئيسي': 'لوحة مفاتيح صوتية مع خادم صوتي مفتوح المصدر تشغّله بنفسك؛ وقد يذهب نص أدوات الذكاء الاصطناعي إلى سحابتها',
          },
          {
            'التطبيق': '[Hovor](/ar/power-local-llm/hovor-review)',
            'المنصات': 'Mac وiPhone وWindows (تجريبي)',
            'السعر / الترخيص': 'مجاني حتى 2,000 كلمة أسبوعياً / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق إملاء يستخدم السحابة افتراضياً، مع نماذج اختيارية على الجهاز',
          },
          {
            'التطبيق': '[Blitztext](/ar/power-local-llm/blitztext-review)',
            'المنصات': 'Mac وiPhone وWindows (تجريبي)',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق إملاء مفتوح المصدر بنماذج صوتية على الجهاز وأنماط كتابة',
          },
          {
            'التطبيق': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'المنصات': 'Mac وWindows وLinux وiPhone',
            'السعر / الترخيص': 'الإملاء المحلي مجاني / MIT',
            'الفرق الرئيسي': 'إملاء وملاحظات اجتماعات بنماذج Whisper أو Parakeet محلية أو بمزوّد سحابي',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل KeySay.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'لماذا يطلب KeySay «السماح بالوصول الكامل»؟',
            a: 'بحسب الصفحة، لا يسمح iOS للوحات المفاتيح باستخدام الميكروفون، لذلك يصغي تطبيق KeySay ويمرّر النص إلى لوحة المفاتيح، وهذا التمرير يحتاج الوصول الكامل. ويقول الصانع إنه لا يملك خوادم يرسل إليها شيئاً. لم تتحقق PromptQuorum من ذلك.',
          },
          {
            q: 'كم يكلّف KeySay؟',
            a: 'في App Store الأمريكي التطبيق مجاني بحصة يومية، ويكلّف Unlimited Dictation مبلغ 9.99 دولار مرة واحدة أو 1.99 دولار شهرياً. وتقول صفحة المقارنة لدى الصانع إن كل يوم يتضمن 5 دقائق مجانية. تختلف الأسعار بين البلدان.',
          },
          {
            q: 'هل يعمل KeySay في وضع الطيران؟',
            a: 'يقول الصانع نعم، لأن التعرف على الكلام يعمل على الـ iPhone، ويقترح التجربة بالإملاء في تطبيق الملاحظات أثناء وضع الطيران. لم تختبر PromptQuorum ذلك.',
          },
          {
            q: 'ما النماذج الصوتية التي يستخدمها KeySay؟',
            a: 'نموذج Whisper من OpenAI مدمج، ونموذج Phonon-2 وهو إنجليزي من Fermion Research تنزيل اختياري يتطلب iOS 18 أو أحدث بحسب ملاحظات الإصدار.',
          },
          {
            q: 'ما أحدث إصدار من KeySay؟',
            a: 'يعرض App Store الإصدار 1.80 المؤرخ في 23 نوفمبر 2026. فُحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'KeySay لوحة مفاتيح صوتية لـ iPhone حُدّثت حديثاً، وبحسب صانعها تشغّل Whisper ونموذجاً إنجليزياً اختيارياً على الجهاز ولا تجمع بيانات. في المقابل تحتاج لوحة المفاتيح إلى «السماح بالوصول الكامل»، ويجب أن يبقى التطبيق مفتوحاً في الخلفية، والاستخدام المجاني محدود بـ 5 دقائق يومياً، ولم يُعثر على الشيفرة المصدرية للتطبيق، ولم يُعثر على قائمة بلغات الإملاء، ولم يُختبر هنا أي ادعاء عن الخصوصية أو الدقة. جرّب الدقائق المجانية أولاً بنص غير حساس، واختبر وضع الطيران بنفسك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[KeySay في App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — الإصدار 1.80 والسعر والمتطلبات وبطاقة الخصوصية، فُحصت في 26 ديسمبر 2026.',
          '[موقع KeySay](https://keysay.app) — ملخص المنتج والسعر، فُحصا في 26 ديسمبر 2026.',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — الدقائق المجانية اليومية ومقارنة الصانع.',
          '[دليل الإملاء دون إنترنت](https://keysay.app/offline-dictation-iphone/) — خطوات الإعداد وملاحظة التطبيق في الخلفية.',
          '[سياسة خصوصية KeySay](https://keysay.app/privacy.html) — سارية منذ 26 أكتوبر 2026.',
          '[بطاقة نموذج Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — النموذج الإنجليزي الاختياري.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Diction](/ar/power-local-llm/diction-review) — لوحة مفاتيح صوتية لـ iPhone مع خادم صوتي مفتوح المصدر.',
          '[مراجعة Hovor](/ar/power-local-llm/hovor-review) — تطبيق إملاء لنظامي Mac وiPhone.',
          '[مراجعة Blitztext](/ar/power-local-llm/blitztext-review) — تطبيق إملاء مفتوح المصدر لنظامي Mac وiPhone.',
          '[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review) — إملاء وملاحظات اجتماعات بنماذج محلية.',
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
    title: 'KeySay 点评：完全访问权限与每日免费时长',
    seoTitle: 'KeySay 点评：完全访问权限与每天 5 分钟免费时长',
    intro: 'KeySay 是一款 iPhone 和 iPad 语音键盘，据其开发者称，它用设备上的本地 AI 语音模型把语音转成文字。本点评依据 2026 年 12 月 26 日阅读的 App Store 页面、官网和隐私政策；PromptQuorum 没有安装或运行这款应用。',
    metaDescription: '据开发者称，iPhone 语音键盘 KeySay 使用本地 Whisper 模型，需要“允许完全访问”，每天免费 5 分钟，之后一次性 $9.99。隐私与限制说明。',
    twitterDescription: '据开发者称，iPhone 语音键盘 KeySay 使用本地 Whisper 模型，需要“允许完全访问”，每天免费 5 分钟，之后一次性 $9.99。隐私与限制说明。',
    audience: '想知道 KeySay 是否真的把听写留在手机上、“允许完全访问”是什么意思、免费版覆盖什么，以及哪些说法来源尚未证实的 iPhone 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'KeySay 点评',
    targetKeywords: [
      'keysay 点评',
      'keysay 应用',
      'keysay private dictation',
      'keysay iphone 键盘',
      'keysay 完全访问',
      'keysay 价格',
      'keysay 离线听写',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay（1.80 版，2026 年 11 月 23 日更新）是一款 iPhone 和 iPad 语音键盘，据其开发者称，它在设备上运行本地 AI 语音模型，每天有免费时长，一次性 $9.99 可解锁无限使用。** 这里所有关于隐私和准确度的说法都来自开发者本人，因为 PromptQuorum 没有测试过这款应用。',
    quickAnswerTop: {
      zh: {
        question: 'KeySay 需要联网吗？',
        answer: '据开发者称不需要。语音识别在 iPhone 上运行，飞行模式下也可用。隐私政策只提到两种联网用途：可选的 Phonon-2 模型下载，以及向 Apple 核对购买状态。',
        bullets: [
          '键盘需要“允许完全访问”，因为由 KeySay 应用负责听音，再把文字交给键盘。',
          '据开发者的对比页面，免费使用每天限 5 分钟。',
          '在美国 App Store，无限使用为一次性 $9.99 或每月 $1.99。',
          '英语模型 Phonon-2 需要 iOS 18 或更高版本，应用本身需要 iOS 17。',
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
        label: '安装 KeySay 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'KeySay 是什么？',
        anchor: 'what-is-keysay',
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
            text: 'KeySay 是一款 iPhone 和 iPad 语音键盘，据开发者称，它用在设备上运行的 Whisper 模型把语音转成文字。',
          },
          {
            type: 'plain-terms',
            text: '你安装应用，在设置里添加键盘并允许完全访问，据开发者称，在 KeySay 应用保持后台打开的同时，就可以在任何应用里听写。',
          },
        ],
        items: [
          '维护情况：App Store 1.80 版的日期为 2026 年 11 月 23 日，距本次核查 33 天，应用首发于 2026 年 7 月 22 日；不适用“项目停更”警告。',
          '语音模型：内置 Whisper；英语模型 Phonon-2 可在应用内选择性下载，需要 iOS 18 或更高版本。',
          '价格：免费并有每日额度；在美国商店，无限听写为一次性 $9.99 或每月 $1.99。',
          '开发者：商店卖家为 MARINER COMPUTING, LLC；隐私政策没有给出地址或国家。',
          '依据：2026 年 12 月 26 日阅读的 App Store 页面、官网和隐私政策，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测试 KeySay。下文关于隐私、离线和准确度的说法都是开发者自己的。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 KeySay 之前',
        content: '**KeySay 的键盘要求“允许完全访问”，并依赖 KeySay 应用在后台运行；把私人文字交给它之前，先了解这是怎么运作的。**',
        items: [
          '首页没有突出的一点：iOS 不允许键盘使用麦克风，所以由 KeySay 应用听音并把文字交给键盘，这一交接需要“允许完全访问”，见 [App Store 页面](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)。',
          '已知限制：开发者的[离线听写指南](https://keysay.app/offline-dictation-iphone/)建议听写时让 KeySay 应用保持在后台运行，其[对比页面](https://keysay.app/keysay-vs-apple-dictation/)把免费额度定为每天 5 分钟。',
          '请谨慎：“无服务器”“无分析”和离线可用的说法来自开发者的[隐私政策](https://keysay.app/privacy.html)和商店页面，没有独立来源证实，也没有找到源代码。',
          '替代方案：[Diction](/zh/power-local-llm/diction-review)、[Hovor](/zh/power-local-llm/hovor-review)或 [Blitztext](/zh/power-local-llm/blitztext-review)。',
          '本页的补充：把完全访问、后台运行、每日额度和商店价格放在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 KeySay。',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'KeySay 是什么？',
        content: [
          '**KeySay 是 iPhone 和 iPad 上的系统键盘，用听写取代打字，使用在设备上运行的语音模型。** 据官网介绍，它有纯语音布局和 QWERTY 加语音布局，并带有自动更正、自定义词汇和你自己设定的纠错词。',
          '它由 MARINER COMPUTING, LLC 在 [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) 销售，并在 [keysay.app](https://keysay.app) 介绍。内置 OpenAI 的 Whisper；Fermion Research 的英语模型 Phonon-2 可以在应用内下载。页面称，在支持 Apple Intelligence 的 iPhone 上，设备端的 Apple 模型可以修正听错的词并去掉口头语。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**KeySay 通过 App Store 安装，没有其他下载渠道。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'iPhone 和 iPad',
            '获取方法': '[App Store 页面](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)',
          },
          {
            '方式': '官网',
            '获取方法': '[keysay.app](https://keysay.app)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            '方式': '美国 App Store 价格',
            '获取方法': '免费并有每日额度；Unlimited Dictation 一次性 $9.99；Unlimited Monthly $1.99',
          },
        ],
        note: '核查的版本：1.80，据 App Store 查询日期为 2026 年 11 月 23 日，是核查时上游的最新更新。页面显示下载大小为 198.7 MB；Phonon-2 模型需另行下载。价格为 2026 年 12 月 26 日美国商店所示，各国可能不同。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**KeySay 需要 iOS 17 或更高版本；可选的 Phonon-2 模型需要 iOS 18 或更高版本。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '设备',
            '来源所述': 'iPhone 和 iPad（页面称也兼容 iPod touch）',
          },
          {
            '项目': 'iOS 版本',
            '来源所述': '17.0 或更高；Phonon-2 需要 iOS 18 或更高',
          },
          {
            '项目': '键盘设置',
            '来源所述': '在设置的键盘中添加 KeySay，并允许完全访问',
          },
          {
            '项目': '麦克风',
            '来源所述': '由 KeySay 应用听音，键盘接收文字',
          },
          {
            '项目': '智能整理',
            '来源所述': '在支持 Apple Intelligence 的 iPhone 上使用设备端 Apple 模型',
          },
          {
            '项目': '语言',
            '来源所述': '页面和官网注明英语；没有找到听写语言列表',
          },
        ],
        note: '未公布内存要求，因此在较旧的 iPhone 上速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自商店页面或官网；均未经测试。**',
        ],
        items: [
          '**语音键盘。** 在信息、邮件、备忘录和 Safari 等应用中作为系统键盘使用，可选纯语音或 QWERTY 加语音布局。',
          '**本地语音模型。** 内置 Whisper，Phonon-2 为可选下载；两者都被描述为在 iPhone 上运行。',
          '**离线使用。** 开发者称，听写无需联网，飞行模式下也可用。',
          '**词汇与纠错。** 可为人名和行话添加自定义词汇，并为听错的词设置自己的纠正。',
          '**智能整理。** 页面称，在支持 Apple Intelligence 的 iPhone 上，设备端的 Apple 模型会修正听错的词并去掉口头语。',
          '**输入辅助。** 自动更正、表情符号搜索和触控板式空格键；1.80 版发行说明提到新外观和横屏输入。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据 2026 年 10 月 26 日生效的隐私政策，KeySay 不收集个人信息，没有账户，设置和已下载的语音模型都保存在设备上。** 购买由 Apple 处理，应用直接向 Apple 核对购买状态。',
          '政策提到的唯一其他联网用途是可选的 Phonon-2 下载，此时托管服务可能看到 IP 地址等常规技术信息。App Store 的隐私标签为“未收集数据”。开发者还称没有广告、分析或跟踪。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量，iOS 对申请完全访问的键盘会显示其标准警告。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**经常听写的 iPhone 用户**，想要以语音为主的键盘，而不是苹果自带的麦克风按钮。',
          '**在意语音在哪里处理的人**，愿意参考开发者的说法，并自己在飞行模式下验证。',
          '**更喜欢一次性购买而非订阅的用户**，月付方案可作为替代。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 开发者没有公布基准测试，并称准确度取决于你的声音、口音和词汇。',
          '**隐私说法。** 离线和无服务器的说法没有用网络流量核实。',
          '**语言覆盖。** 没有找到听写语言列表；商店页面只有英语。',
          '**开发者身份。** 商店卖家为 MARINER COMPUTING, LLC；没有找到地址、法律声明或国家。',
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
            '应用': '[Diction](/zh/power-local-llm/diction-review)',
            '平台': 'iPhone',
            '价格 / 许可证': '免费 / MIT（仅服务器）',
            '主要区别': '带可自行运行的开源语音服务器的语音键盘；其 AI 工具用的文字仍可能发往云端',
          },
          {
            '应用': '[Hovor](/zh/power-local-llm/hovor-review)',
            '平台': 'Mac、iPhone、Windows（测试版）',
            '价格 / 许可证': '每周 2,000 词内免费 / 闭源',
            '主要区别': '默认使用云端的听写应用，设备端模型为可选',
          },
          {
            '应用': '[Blitztext](/zh/power-local-llm/blitztext-review)',
            '平台': 'Mac、iPhone、Windows（测试版）',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带设备端语音模型和写作模式的开源听写应用',
          },
          {
            '应用': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac、Windows、Linux、iPhone',
            '价格 / 许可证': '本地听写免费 / MIT',
            '主要区别': '用本地 Whisper 或 Parakeet 模型或云端服务商做听写和会议笔记',
          },
        ],
        note: '竞品信息变化频繁；请到各应用自己的页面确认当前价格、许可证和平台。没有任何一款与 KeySay 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'KeySay 为什么要求“允许完全访问”？',
            a: '据商店页面，iOS 不允许键盘使用麦克风，所以由 KeySay 应用听音并把文字交给键盘，这一交接需要完全访问权限。开发者称自己没有可供发送数据的服务器。PromptQuorum 没有核实。',
          },
          {
            q: 'KeySay 多少钱？',
            a: '在美国 App Store，应用免费并有每日额度，Unlimited Dictation 为一次性 $9.99 或每月 $1.99。开发者的对比页面称每天包含 5 分钟免费时长。各国价格不同。',
          },
          {
            q: 'KeySay 在飞行模式下能用吗？',
            a: '开发者说可以，因为语音识别在 iPhone 上运行，并建议在飞行模式下往备忘录里听写来验证。PromptQuorum 没有测试。',
          },
          {
            q: 'KeySay 使用哪些语音模型？',
            a: '内置 OpenAI 的 Whisper；Fermion Research 的英语模型 Phonon-2 为可选下载，据发行说明需要 iOS 18 或更高版本。',
          },
          {
            q: 'KeySay 的最新版本是什么？',
            a: 'App Store 显示 1.80 版，日期为 2026 年 11 月 23 日。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'KeySay 是一款近期更新过的 iPhone 语音键盘，据开发者称，它在设备上运行 Whisper 和可选的英语模型，且不收集数据。另一方面，键盘需要“允许完全访问”，应用必须保持后台打开，免费使用每天限 5 分钟，没有找到应用的源代码，没有找到听写语言列表，其隐私和准确度的说法也都没有在这里测试。建议先用免费时长听写不敏感的文字，并自己在飞行模式下验证。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 KeySay](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — 1.80 版、价格、系统要求和隐私标签，核查于 2026 年 12 月 26 日。',
          '[KeySay 官网](https://keysay.app) — 产品简介和价格，核查于 2026 年 12 月 26 日。',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — 每日免费时长和开发者的对比。',
          '[离线听写指南](https://keysay.app/offline-dictation-iphone/) — 设置步骤和后台应用说明。',
          '[KeySay 隐私政策](https://keysay.app/privacy.html) — 2026 年 10 月 26 日生效。',
          '[Phonon-2 模型卡](https://huggingface.co/FermionResearch/Phonon-2) — 可选的英语模型。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Diction 点评](/zh/power-local-llm/diction-review) — 带开源语音服务器的 iPhone 语音键盘。',
          '[Hovor 点评](/zh/power-local-llm/hovor-review) — 面向 Mac 和 iPhone 的听写应用。',
          '[Blitztext 点评](/zh/power-local-llm/blitztext-review) — 面向 Mac 和 iPhone 的开源听写应用。',
          '[OpenWhispr 点评](/zh/power-local-llm/openwhispr-review) — 用本地模型做听写和会议笔记。',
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
    title: 'KeySay 리뷰: 전체 접근 권한과 하루 무료 시간 정리',
    seoTitle: 'KeySay 리뷰: 전체 접근 권한과 하루 5분 무료 정리',
    intro: 'KeySay는 제작사에 따르면 기기 안에서 로컬 AI 음성 모델로 음성을 텍스트로 바꾸는 iPhone·iPad용 음성 키보드입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 정보, 공식 웹사이트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: '제작사에 따르면 KeySay는 로컬 Whisper 모델을 쓰는 iPhone 음성 키보드로, 전체 접근 허용이 필요하고 하루 5분 무료, 이후 ₩17,000 한 번 결제입니다.',
    twitterDescription: '제작사에 따르면 KeySay는 로컬 Whisper 모델을 쓰는 iPhone 음성 키보드로, 전체 접근 허용이 필요하고 하루 5분 무료, 이후 ₩17,000 한 번 결제입니다.',
    audience: 'KeySay가 정말 받아쓰기를 휴대폰 안에서만 처리하는지, 전체 접근 허용이 무슨 뜻인지, 무료 요금제가 어디까지인지, 출처가 확인해 주지 않은 주장이 무엇인지 알고 싶은 iPhone 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'KeySay 리뷰',
    targetKeywords: [
      'keysay 리뷰',
      'keysay 앱',
      'keysay private dictation',
      'keysay 아이폰 키보드',
      'keysay 전체 접근',
      'keysay 가격',
      'keysay 오프라인 받아쓰기',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**KeySay(버전 1.80, 2026년 11월 23일 업데이트)는 제작사에 따르면 기기 안에서 로컬 AI 음성 모델을 쓰는 iPhone·iPad용 음성 키보드로, 하루 무료 시간과 ₩17,000 한 번 결제로 무제한 해제를 제공합니다.** 개인정보와 정확도에 관한 모든 설명은 제작사의 주장이며, PromptQuorum은 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'KeySay는 인터넷 연결이 필요한가요?',
        answer: '제작사에 따르면 필요하지 않습니다. 음성 인식은 iPhone에서 실행되며 비행기 모드에서도 작동합니다. 개인정보 처리방침이 밝힌 네트워크 사용은 선택 사항인 Phonon-2 모델 다운로드와 Apple 구매 확인, 두 가지뿐입니다.',
        bullets: [
          'KeySay 앱이 음성을 듣고 텍스트를 키보드로 넘기기 때문에 키보드에 "전체 접근 허용"이 필요합니다.',
          '무료 이용은 제작사 비교 페이지에 따르면 하루 5분으로 제한됩니다.',
          '무제한 이용은 한국 App Store에서 ₩17,000 한 번 결제 또는 월 ₩3,300입니다.',
          '영어 모델 Phonon-2는 iOS 18 이상이 필요하고, 앱 자체는 iOS 17 이상이 필요합니다.',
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
        label: 'KeySay 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'KeySay란?',
        anchor: 'what-is-keysay',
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
            text: 'KeySay는 제작사에 따르면 기기에서 실행되는 Whisper 모델로 음성을 텍스트로 바꾸는 iPhone·iPad용 음성 키보드입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 설정에서 키보드를 추가한 뒤 전체 접근을 허용하면, 제작사 설명으로는 KeySay 앱을 백그라운드에 열어 둔 채 어느 앱에서든 받아쓰기를 할 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: App Store 버전 1.80은 2026년 11월 23일자로 이번 확인보다 33일 앞서며 앱은 2026년 7월 22일에 처음 출시되었습니다. 방치된 프로젝트 경고는 해당하지 않습니다.',
          '음성 모델: Whisper가 내장되어 있고, 영어 모델 Phonon-2는 앱 안에서 선택적으로 내려받을 수 있으며 iOS 18 이상이 필요합니다.',
          '가격: 하루 사용량이 제한된 무료이며, 무제한 받아쓰기는 한국 스토어에서 ₩17,000 한 번 결제 또는 월 ₩3,300입니다.',
          '제작사: 스토어 판매자는 MARINER COMPUTING, LLC이며 개인정보 처리방침에 주소나 국가가 없습니다.',
          '근거: 2026년 12월 26일에 확인한 App Store 정보, 웹사이트, 개인정보 처리방침이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 KeySay를 설치, 실행, 측정하지 않았습니다. 개인정보, 오프라인 작동, 정확도에 관한 아래 설명은 제작사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'KeySay 설치 전에 확인할 점',
        content: '**KeySay 키보드는 "전체 접근 허용"을 요구하고 KeySay 앱이 백그라운드에서 실행 중이어야 하므로, 개인적인 글을 맡기기 전에 작동 방식을 읽어 보세요.**',
        items: [
          '홈페이지가 앞세우지 않는 점: iOS는 키보드가 마이크를 쓰지 못하게 하므로 KeySay 앱이 음성을 듣고 텍스트를 키보드로 넘기며, 이 전달에 "전체 접근 허용"이 필요하다고 [App Store 정보](https://apps.apple.com/kr/app/keysay-private-dictation/id6762168533)에 나옵니다.',
          '알려진 제한: 제작사의 [오프라인 받아쓰기 안내](https://keysay.app/offline-dictation-iphone/)는 받아쓰는 동안 KeySay 앱을 백그라운드에 열어 두라고 하고, [비교 페이지](https://keysay.app/keysay-vs-apple-dictation/)는 무료 이용량을 매일 5분으로 밝힙니다.',
          '주의: 서버 없음, 분석 없음, 오프라인 작동이라는 주장은 제작사의 [개인정보 처리방침](https://keysay.app/privacy.html)과 스토어 정보에서 나온 것이며, 독립적으로 확인된 바 없고 소스 코드도 찾지 못했습니다.',
          '대안: [Diction](/ko/power-local-llm/diction-review), [Hovor](/ko/power-local-llm/hovor-review), [Blitztext](/ko/power-local-llm/blitztext-review).',
          '이 페이지가 더하는 것: 전체 접근, 백그라운드 사용, 하루 한도, 스토어 가격을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며 PromptQuorum은 KeySay를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-keysay',
        title: 'KeySay란?',
        content: [
          '**KeySay는 타이핑 대신 받아쓰기를 쓰게 해 주는 iPhone·iPad용 시스템 키보드로, 기기에서 실행되는 음성 모델을 사용합니다.** 웹사이트에 따르면 음성 전용 레이아웃과 QWERTY+음성 레이아웃이 있고, 자동 수정, 사용자 어휘, 잘못 알아듣는 단어에 대한 직접 수정을 지원합니다.',
          'MARINER COMPUTING, LLC가 [App Store](https://apps.apple.com/kr/app/keysay-private-dictation/id6762168533)에서 판매하며 [keysay.app](https://keysay.app)에서 소개합니다. OpenAI의 Whisper가 내장되어 있고, Fermion Research의 영어 모델 Phonon-2는 앱 안에서 내려받을 수 있습니다. Apple Intelligence가 있는 iPhone에서는 기기 안의 Apple 모델이 잘못 알아들은 단어를 고치고 군더더기 말을 지울 수 있다고 스토어 정보에 적혀 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**KeySay는 App Store에서 설치하며 다른 다운로드는 제공되지 않습니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'iPhone·iPad',
            '입수 방법': '[App Store 정보 페이지](https://apps.apple.com/kr/app/keysay-private-dictation/id6762168533)',
          },
          {
            '방법': '웹사이트',
            '입수 방법': '[keysay.app](https://keysay.app)',
          },
          {
            '방법': '개인정보 처리방침',
            '입수 방법': '[keysay.app/privacy.html](https://keysay.app/privacy.html)',
          },
          {
            '방법': '한국 App Store 가격',
            '입수 방법': '하루 사용량이 제한된 무료, Unlimited Dictation ₩17,000(한 번 결제), Unlimited Monthly ₩3,300',
          },
        ],
        note: '검토한 버전: 1.80. App Store 조회에서 2026년 11월 23일자로 확인되며, 확인 시점의 최신 업스트림 업데이트입니다. 다운로드 크기는 스토어 정보 기준 198.7MB이고 Phonon-2 모델은 별도 다운로드입니다. 가격은 2026년 12월 26일 한국 스토어 표시이며 바뀔 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**KeySay에는 iOS 17 이상이 필요하고, 선택 사항인 Phonon-2 모델에는 iOS 18 이상이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처가 말하는 내용',
        ],
        rows: [
          {
            '항목': '기기',
            '출처가 말하는 내용': 'iPhone과 iPad(스토어 정보에는 iPod touch도 호환된다고 나옴)',
          },
          {
            '항목': 'iOS 버전',
            '출처가 말하는 내용': '17.0 이상, Phonon-2는 iOS 18 이상',
          },
          {
            '항목': '키보드 설정',
            '출처가 말하는 내용': '설정의 키보드에서 KeySay를 추가하고 전체 접근 허용',
          },
          {
            '항목': '마이크',
            '출처가 말하는 내용': 'KeySay 앱이 음성을 듣고 키보드가 텍스트를 받음',
          },
          {
            '항목': '스마트 정리',
            '출처가 말하는 내용': 'Apple Intelligence가 있는 iPhone에서 기기 안의 Apple 모델 사용',
          },
          {
            '항목': '언어',
            '출처가 말하는 내용': '스토어 정보와 웹사이트는 영어를 명시하며, 받아쓰기 언어 목록은 찾지 못함',
          },
        ],
        note: 'RAM 요건은 공개되어 있지 않아 오래된 iPhone에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 스토어 정보나 웹사이트에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**음성 키보드.** 메시지, 메일, 메모, Safari 같은 앱에서 시스템 키보드로 작동하며 음성 전용 또는 QWERTY+음성 레이아웃을 선택할 수 있습니다.',
          '**로컬 음성 모델.** Whisper 내장, Phonon-2는 선택 다운로드이며 둘 다 iPhone에서 실행된다고 설명됩니다.',
          '**오프라인 사용.** 제작사는 비행기 모드를 포함해 연결 없이 받아쓰기가 된다고 말합니다.',
          '**어휘와 수정.** 이름과 전문 용어를 위한 사용자 어휘, 잘못 알아듣는 단어를 바로잡는 직접 수정을 지원합니다.',
          '**스마트 정리.** Apple Intelligence가 있는 iPhone에서 기기 안의 Apple 모델이 잘못 알아들은 단어를 고치고 군더더기 말을 지운다고 스토어 정보에 나옵니다.',
          '**입력 보조.** 자동 수정, 이모지 검색, 트랙패드형 스페이스 바를 제공하며 1.80 릴리스 노트에는 새 디자인과 가로 모드 입력이 적혀 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**2026년 10월 26일 시행된 개인정보 처리방침에 따르면 KeySay는 개인 정보를 수집하지 않고 계정도 없으며, 설정과 내려받은 음성 모델을 기기에 저장합니다.** 구매는 Apple이 처리하고, 앱은 구매 상태를 Apple에 직접 확인합니다.',
          '처리방침이 밝힌 그 밖의 네트워크 사용은 선택 사항인 Phonon-2 다운로드뿐이며, 이때 호스팅 서비스가 IP 주소 같은 일반적인 기술 정보를 볼 수 있습니다. App Store 개인정보 라벨은 "수집된 데이터 없음"입니다. 제작사는 광고, 분석, 추적도 없다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았고, 전체 접근을 요구하는 키보드에는 iOS의 표준 경고가 표시됩니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**받아쓰기를 자주 쓰는 iPhone 사용자**로 Apple의 마이크 버튼 대신 음성 중심 키보드를 원하는 분.',
          '**음성이 어디서 처리되는지가 중요한 분**으로 제작사의 설명을 바탕으로 하되 비행기 모드에서 직접 시험해 볼 수 있는 분.',
          '**구독보다 한 번 결제를 선호하는 사용자**(대안으로 월간 요금제도 있음).',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 제작사는 벤치마크를 공개하지 않으며 정확도는 목소리, 억양, 어휘에 따라 달라진다고 말합니다.',
          '**개인정보 주장.** 오프라인 작동과 서버 없음 주장은 네트워크 트래픽으로 확인하지 않았습니다.',
          '**언어 지원 범위.** 받아쓰기 언어 목록은 찾지 못했고 스토어 정보는 영어뿐입니다.',
          '**제작사 신원.** 스토어 판매자는 MARINER COMPUTING, LLC이며 주소, 사업자 정보, 국가는 찾지 못했습니다.',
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
            '앱': '[Diction](/ko/power-local-llm/diction-review)',
            '플랫폼': 'iPhone',
            '가격 / 라이선스': '무료 / MIT(서버만)',
            '핵심 차이': '직접 운영할 수 있는 오픈소스 음성 서버가 있는 음성 키보드. AI 도구용 텍스트는 클라우드로 갈 수 있음',
          },
          {
            '앱': '[Hovor](/ko/power-local-llm/hovor-review)',
            '플랫폼': 'Mac, iPhone, Windows(베타)',
            '가격 / 라이선스': '주 2,000단어까지 무료 / 비공개 소스',
            '핵심 차이': '기본적으로 클라우드를 쓰는 받아쓰기 앱이며 기기 안 모델은 선택 사항',
          },
          {
            '앱': '[Blitztext](/ko/power-local-llm/blitztext-review)',
            '플랫폼': 'Mac, iPhone, Windows(베타)',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '기기 안 음성 모델과 글쓰기 모드를 갖춘 오픈소스 받아쓰기 앱',
          },
          {
            '앱': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iPhone',
            '가격 / 라이선스': '로컬 받아쓰기 무료 / MIT',
            '핵심 차이': '로컬 Whisper나 Parakeet 모델 또는 클라우드 제공업체를 쓰는 받아쓰기와 회의 노트',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱 페이지에서 확인하세요. KeySay와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'KeySay는 왜 "전체 접근 허용"을 요구하나요?',
            a: '스토어 정보에 따르면 iOS는 키보드가 마이크를 쓰지 못하게 하므로 KeySay 앱이 음성을 듣고 텍스트를 키보드로 넘기며, 이 전달에 전체 접근이 필요합니다. 제작사는 무엇이든 보낼 서버가 없다고 말합니다. PromptQuorum은 이를 확인하지 않았습니다.',
          },
          {
            q: 'KeySay 가격은 얼마인가요?',
            a: '한국 App Store에서는 하루 사용량이 제한된 무료이며, Unlimited Dictation은 ₩17,000 한 번 결제 또는 월 ₩3,300입니다. 제작사 비교 페이지는 매일 5분의 무료 시간이 포함된다고 밝힙니다. 가격은 국가마다 다릅니다.',
          },
          {
            q: 'KeySay는 비행기 모드에서 작동하나요?',
            a: '제작사는 음성 인식이 iPhone에서 실행되므로 작동한다고 말하며, 비행기 모드에서 메모에 받아쓰기를 해 보라고 권합니다. PromptQuorum은 시험하지 않았습니다.',
          },
          {
            q: 'KeySay는 어떤 음성 모델을 쓰나요?',
            a: 'OpenAI의 Whisper가 내장되어 있고, Fermion Research의 영어 모델 Phonon-2는 선택 다운로드이며 릴리스 노트에 따르면 iOS 18 이상이 필요합니다.',
          },
          {
            q: 'KeySay의 최신 버전은 무엇인가요?',
            a: 'App Store에는 2026년 11월 23일자 버전 1.80이 올라 있습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'KeySay는 최근 업데이트된 iPhone 음성 키보드로, 제작사에 따르면 Whisper와 선택 사항인 영어 모델을 기기에서 실행하고 데이터를 수집하지 않습니다. 반면 키보드에 전체 접근 허용이 필요하고, 앱을 백그라운드에 열어 두어야 하며, 무료 이용은 하루 5분으로 제한되고, 앱의 소스 코드는 찾지 못했습니다. 받아쓰기 언어 목록은 찾지 못했고 개인정보나 정확도 주장도 여기서 테스트하지 않았습니다. 먼저 민감하지 않은 글로 무료 시간을 써 보고 비행기 모드는 직접 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 KeySay](https://apps.apple.com/kr/app/keysay-private-dictation/id6762168533) — 버전 1.80, 가격, 요구 사항, 개인정보 라벨. 2026년 12월 26일 확인.',
          '[KeySay 웹사이트](https://keysay.app) — 제품 개요와 가격. 2026년 12월 26일 확인.',
          '[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — 매일의 무료 시간과 제작사의 비교.',
          '[오프라인 받아쓰기 안내](https://keysay.app/offline-dictation-iphone/) — 설정 단계와 백그라운드 앱 안내.',
          '[KeySay 개인정보 처리방침](https://keysay.app/privacy.html) — 2026년 10월 26일 시행.',
          '[Phonon-2 모델 카드](https://huggingface.co/FermionResearch/Phonon-2) — 선택 사항인 영어 모델.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Diction 리뷰](/ko/power-local-llm/diction-review) — 오픈소스 음성 서버를 갖춘 iPhone 음성 키보드.',
          '[Hovor 리뷰](/ko/power-local-llm/hovor-review) — Mac과 iPhone용 받아쓰기 앱.',
          '[Blitztext 리뷰](/ko/power-local-llm/blitztext-review) — Mac과 iPhone용 오픈소스 받아쓰기 앱.',
          '[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review) — 로컬 모델로 하는 받아쓰기와 회의 노트.',
        ],
      },
    },
  },
}
