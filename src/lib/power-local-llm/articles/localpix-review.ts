// LocalPix Review: ad-supported free version, Pro prices and on-device image generation on iPhone and iPad (FeatureAppPost)
// Slug: localpix-review
// Companion to: draw-things-review, diffusionbee-review, easy-diffusion-review
// Sources (all read 2026-12-26, no hands-on testing): localpix.art (home incl. FAQ and spec table, /privacy last updated 2026-10-29, /terms last updated 2026-09-28; robots.txt allows all agents),
// App Store listing id6805993769 and iTunes lookup (version 1.0.2, currentVersionReleaseDate 2026-10-31, released 2026-09-23, seller an individual developer, free with in-app purchases).
// In-app prices read from the App Store pages of us/de/fr/es/br/jp/kr on 2026-12-26: US $29.99 / $44.99 / $4.99; DE/FR/ES 34,99 € / 49,99 € / 5,99 €; BR R$ 199,90 / 299,90 / 29,90; JP ¥5,000 / 7,000 / 800; KR ₩49,000 / 77,000 / 7,700
// (Lifetime / Family / weekly). zh and ar keep USD per geo-translation. No imprint, company or country in privacy policy or terms (contact is a personal email): no HQ flag.
// Outbound links: localpix.art has /de/ /ja/ /ko/ /zh-hans/ home pages (linked in de/ja/ko/zh); /privacy and /terms exist in English only (404 in other locales), so those links stay English.
// geo-translation: APPLIED (8 locales). ja/ko local example: local App Store price shown (JPY / KRW).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://localpix.art',
    nugget: {
      angle: 'ad-supported free version',
      fact: 'Free use means watching a short rewarded video ad (Google AdMob) to create images, per the privacy policy and release notes, while the store description says the first image is free; Pro removes the ads.',
      sourceUrl: 'https://localpix.art/privacy/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Image & Video Generation',
    title: 'LocalPix Review: Free Use Means Watching Ads, Offline After Download',
    seoTitle: 'LocalPix Review: Free Use Means Ads, Pro Is Extra',
    intro: 'LocalPix is an iPhone and iPad app that, per its maker, generates AI images and edits photos on the device with Stable Diffusion models, without an account. This review reflects the App Store listing, the maker’s website, privacy policy and terms read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'LocalPix, an iPhone and iPad image generator that runs on the device after a model download, uses ads in the free version and sells Pro. Read this first.',
    twitterDescription: 'LocalPix, an iPhone and iPad image generator that runs on the device after a model download, uses ads in the free version and sells Pro. Read this first.',
    audience: 'People who want to know what LocalPix costs, what its free version involves, what runs on the device per its privacy policy, and which claims the sources leave open.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalPix review',
    targetKeywords: [
      'localpix',
      'localpix review',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'offline ai image generator iphone',
      'localpix pro price',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix (version 1.0.2, updated 31 October 2026) is an iPhone and iPad image generator that works offline after you download its models, but its free version asks you to watch rewarded video ads and unlimited use needs the paid Pro.** Every on-device and privacy statement below is the maker’s own; PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'Is LocalPix free to use?',
        answer: 'The download is free. Per the privacy policy and release notes, free use means watching a short rewarded video ad to create images; Pro, a one-time Lifetime purchase or a weekly plan, removes the ads and unlocks unlimited images. In the US App Store the Lifetime edition is listed at $29.99.',
        bullets: [
          'Needs iOS or iPadOS 18 or later; iPhone 12 or newer is recommended, per the maker.',
          'Each of the seven style models is a separate download of roughly 1 GB.',
          'Prompts and images stay on the device, per the privacy policy; basic analytics and ad services still run.',
          'Images are 512 × 512, per the website.',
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
        label: 'Before You Install LocalPix',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is LocalPix?',
        anchor: 'what-is-localpix',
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
            text: 'LocalPix is an iPhone and iPad app that generates images from text and reimagines your photos with Stable Diffusion models that run on the device, per its maker.',
          },
          {
            type: 'plain-terms',
            text: 'You download a style model once, type a prompt and the phone creates the image; offline use works after that, and the free version shows rewarded ads, according to the maker.',
          },
        ],
        items: [
          'Maintenance: version 1.0.2 was released on 31 October 2026 per the App Store listing, and the app first appeared on 23 September 2026; no stale-project warning applies.',
          'Requirements: iOS and iPadOS 18 or later; iPhone 12 or newer recommended; models of roughly 1 GB each.',
          'Cost: free to download with rewarded ads; Pro is a Lifetime purchase ($29.99 in the US App Store) or a weekly plan ($4.99).',
          'Privacy: no account; the policy lists Firebase analytics, Google AdMob ads, RevenueCat purchases and Hugging Face model downloads.',
          'Basis: App Store listing, website, privacy policy and terms, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked LocalPix. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install LocalPix',
        content: '**LocalPix is not ad-free and not entirely free: the free version runs on rewarded ads, and the privacy policy lists several outside services.**',
        items: [
          'What the store text does not lead with: the [release notes](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769) say free use means watching a short ad to create, while the store description says your first image is free; Pro (Lifetime or weekly) removes the ads.',
          'Known limit: images are 512 × 512 and each of the seven models is roughly 1 GB, per the [website](https://localpix.art/); the maker recommends an iPhone 12 or newer.',
          'Be careful: the [privacy policy](https://localpix.art/privacy/) says prompts and images never leave the device, yet it also names Google Firebase analytics, Google AdMob, RevenueCat and Apple Search Ads attribution; the advertising identifier is shared only if you allow tracking.',
          'Licence: the models fall under CreativeML Open RAIL licences with use restrictions, per the [terms](https://localpix.art/terms/); the app itself is licensed under Apple’s standard EULA and its code is not published.',
          'Alternatives: [Draw Things](/power-local-llm/draw-things-review) for a freemium Mac and iPhone generator, [DiffusionBee](/power-local-llm/diffusionbee-review) for a free Mac app, [Easy Diffusion](/power-local-llm/easy-diffusion-review) for a desktop install.',
          'What this page adds: cost, ads and data flow in one place, with each statement attributed.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested LocalPix.',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'What Is LocalPix?',
        content: [
          '**LocalPix is an offline-capable image generator and photo editor for iPhone and iPad that, per its maker, runs seven Stable Diffusion-based style models on the Apple Neural Engine.** Per the website, you describe an image, pick a style such as Realistic, Anime, Fantasy, Cartoon, Artistic, 2.5D or Default, and the app creates it; AI Edit reimagines a photo you choose, from subtle touch-ups to a full change.',
          'The App Store lists the seller as an individual developer, and the website and listing point to [localpix.art](https://localpix.art/); no imprint or company address was found, so no headquarters country is shown. The [App Store listing](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769) and the website describe the same app, and no other product of that name was found.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**LocalPix is a free download from the App Store for iPhone and iPad; there is no Mac or Android version in the sources.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            Option: 'Website',
            'How to get it': '[localpix.art](https://localpix.art/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            Option: 'Terms of use',
            'How to get it': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            Option: 'Pro prices (US store)',
            'How to get it': 'Lifetime $29.99, Family $44.99, weekly $4.99',
          },
        ],
        note: 'Version reviewed: 1.0.2, released on 31 October 2026 per the App Store lookup, which is the latest upstream update at the time of checking. The app itself is about 19 MB per the listing; models download separately. Prices are the US App Store in-app purchase list read on 26 December 2026; PromptQuorum did not download or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The website names an operating-system minimum, recommended devices and a per-model download size.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS and iPadOS 18 or later',
          },
          {
            Item: 'Recommended devices',
            'What the sources say': 'iPhone 12 (A14) or newer; iPad with M chip',
          },
          {
            Item: 'Style models',
            'What the sources say': 'Seven, about 0.9 to 1.1 GB each',
          },
          {
            Item: 'Image size',
            'What the sources say': '512 × 512',
          },
          {
            Item: 'Speed (maker)',
            'What the sources say': 'About 8 s for 20 steps on iPhone 16 Pro Max',
          },
          {
            Item: 'Network',
            'What the sources say': 'Needed to download models and for purchases',
          },
        ],
        note: 'The speed is the maker’s figure for one device; PromptQuorum measured nothing.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker’s website or App Store text; none has been tested.**',
        ],
        items: [
          '**Generation.** Text prompts, a Surprise Me prompt, style presets, and advanced controls for steps, guidance scale and fixed seeds.',
          '**Seven models.** Default, Realistic, Anime, Fantasy, Cartoon, Artistic and 2.5D, built on open models such as Stable Diffusion 2.1, Realistic Vision, MeinaMix, DreamShaper, ToonYou, Openjourney and ReV Animated per the FAQ.',
          '**AI Edit (Pro).** Pick a photo, describe the result and choose a subtle, balanced or full reimagining; the policy says no face data is collected.',
          '**Gallery.** Images are saved to an in-app gallery that is searchable by prompt, with favorites.',
          '**Pro.** Per the listing, Pro unlocks unlimited images, every style model, presets, AI Edit and advanced controls.',
          '**Safety checker.** The terms say a built-in checker reduces but cannot fully remove unexpected output.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, prompts, photos, generated images and the gallery stay on the device, and the app uses no third-party or cloud AI service.** The policy, last updated 29 October 2026, says there are no accounts.',
          'It also lists outside services: Google Analytics for Firebase (usage events, device model, app version and approximate country), Google AdMob for the rewarded ads in the free version, RevenueCat for purchases, Apple Search Ads attribution, and Hugging Face for model downloads, which reveals your IP address. The advertising identifier is shared only if you allow tracking when iOS asks.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. The app’s code is not published, and PromptQuorum has not inspected its network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone and iPad owners with iOS 18 or later** who want a text-to-image app that, per the maker, works offline after a model download.',
          '**Users who accept watching ads** for free use, or who will pay for Pro.',
          '**People who want Stable Diffusion-style images** at 512 × 512 without a computer.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**On-device claims.** The code is not published and PromptQuorum did not watch the network traffic.',
          '**Quality and speed.** The maker gives one speed figure for one phone; image quality was not assessed.',
          '**Free-tier limits.** The store description and the release notes describe the free tier differently.',
          '**Longevity.** The app is about three months old and is published under one person’s name.',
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
            App: '[Draw Things](/power-local-llm/draw-things-review)',
            Platforms: 'Mac, iPhone',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Local generation plus optional cloud compute',
          },
          {
            App: '[DiffusionBee](/power-local-llm/diffusionbee-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Desktop Stable Diffusion app with no iPhone version',
          },
          {
            App: '[Easy Diffusion](/power-local-llm/easy-diffusion-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / custom',
            'Key difference': 'Browser-based installer for desktops',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against LocalPix.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does LocalPix work without internet?',
            a: 'Per the maker, yes after a one-time model download; the network is needed for downloads and purchases. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'Does LocalPix show ads?',
            a: 'Per its privacy policy, the free version shows rewarded video ads from Google AdMob, which free users watch to create images, and Pro users see no ads.',
          },
          {
            q: 'How much does LocalPix Pro cost?',
            a: 'The US App Store lists Lifetime at $29.99, a Family Sharing edition at $44.99 and a weekly plan at $4.99, read on 26 December 2026. Prices vary by country.',
          },
          {
            q: 'Who makes LocalPix?',
            a: 'The App Store lists an individual developer as seller. The website names no company, imprint or country.',
          },
          {
            q: 'What is the latest version of LocalPix?',
            a: 'Version 1.0.2, released on 31 October 2026 per the [App Store lookup](https://itunes.apple.com/lookup?id=6805993769). Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LocalPix is a young iPhone and iPad image generator that, per its maker, creates images and edits photos on the device with seven downloadable models, with no account. Against that, free use depends on rewarded ads, unlimited use needs Pro, the policy lists several outside analytics, ad and purchase services, images are 512 × 512, the code is closed and none of its speed or privacy claims was tested here. Try the free version first and read the privacy policy before you pay.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LocalPix website](https://localpix.art/) — features, FAQ and specifications, checked 26 December 2026.',
          '[App Store listing](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769) — description, release notes and in-app purchases.',
          '[App Store lookup](https://itunes.apple.com/lookup?id=6805993769) — version 1.0.2 and release date 31 October 2026.',
          '[Privacy policy](https://localpix.art/privacy/) — last updated 29 October 2026.',
          '[Terms of use](https://localpix.art/terms/) — licence, subscription terms and model licences.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Draw Things Review](/power-local-llm/draw-things-review) — an image generator for Mac and iPhone.',
          '[DiffusionBee Review](/power-local-llm/diffusionbee-review) — a free Stable Diffusion app for Mac.',
          '[Easy Diffusion Review](/power-local-llm/easy-diffusion-review) — a desktop image generator with a simple installer.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LocalPix Review: Free Use Means Watching Ads, Offline After Download',
      description: 'LocalPix review: iPhone and iPad image generator that runs on the device after a model download, per its maker. Ad-supported free version, Pro prices, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/localpix-review',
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
        audienceType: 'People evaluating an image generator that runs on an iPhone or iPad',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'LocalPix',
          url: 'https://localpix.art',
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'iOS, iPadOS',
          softwareVersion: '1.0.2',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/localpix-review',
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
          name: 'LocalPix Review',
          item: 'https://www.promptquorum.com/power-local-llm/localpix-review',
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
    theme: 'Image & Video Generation',
    title: 'LocalPix im Review: Gratis-Nutzung heißt Werbung, offline nach dem Download',
    seoTitle: 'LocalPix im Review: Gratis mit Werbung, Pro extra',
    intro: 'LocalPix ist eine App für iPhone und iPad, die laut Hersteller KI-Bilder erzeugt und Fotos bearbeitet, mit Stable-Diffusion-Modellen auf dem Gerät und ohne Konto. Dieser Review stützt sich auf den App-Store-Eintrag sowie Website, Datenschutzerklärung und Bedingungen des Herstellers, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'LocalPix, Bildgenerator für iPhone und iPad: läuft nach dem Modell-Download auf dem Gerät, Gratis-Version mit Werbung, Pro kostet extra. Vorher lesen.',
    twitterDescription: 'LocalPix, Bildgenerator für iPhone und iPad: läuft nach dem Modell-Download auf dem Gerät, Gratis-Version mit Werbung, Pro kostet extra. Vorher lesen.',
    audience: 'Menschen, die wissen wollen, was LocalPix kostet, was die Gratis-Version bedeutet, was laut Datenschutzerklärung auf dem Gerät läuft und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalPix Review',
    targetKeywords: [
      'localpix',
      'localpix review',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'offline KI-Bildgenerator iPhone',
      'localpix pro preis',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix (Version 1.0.2, aktualisiert am 31. Oktober 2026) ist ein Bildgenerator für iPhone und iPad, der nach dem Download der Modelle offline arbeitet; die Gratis-Version verlangt jedoch, Werbevideos anzusehen, und unbegrenzte Nutzung braucht das kostenpflichtige Pro.** Jede Aussage zu Verarbeitung auf dem Gerät und Datenschutz stammt vom Hersteller; PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Ist LocalPix kostenlos nutzbar?',
        answer: 'Der Download ist kostenlos. Laut Datenschutzerklärung und Versionshinweisen heißt Gratis-Nutzung, ein kurzes Werbevideo anzusehen, um Bilder zu erzeugen; Pro, als einmaliger Kauf (Lifetime) oder Wochenabo, entfernt die Werbung und schaltet unbegrenzte Bilder frei. Im deutschen App Store ist Lifetime mit 34,99 € gelistet.',
        bullets: [
          'Voraussetzung ist iOS oder iPadOS 18 oder neuer; laut Hersteller wird ein iPhone 12 oder neuer empfohlen.',
          'Jedes der sieben Stilmodelle ist ein eigener Download von etwa 1 GB.',
          'Prompts und Bilder bleiben laut Datenschutzerklärung auf dem Gerät; einfache Analysen und Werbedienste laufen trotzdem.',
          'Die Bilder haben laut Website 512 × 512 Pixel.',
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
        label: 'Vor der Installation von LocalPix',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist LocalPix?',
        anchor: 'what-is-localpix',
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
            text: 'LocalPix ist eine App für iPhone und iPad, die laut Hersteller Bilder aus Text erzeugt und Ihre Fotos mit Stable-Diffusion-Modellen neu gestaltet, die auf dem Gerät laufen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden einmal ein Stilmodell, tippen einen Prompt, und das Telefon erzeugt das Bild; danach funktioniert es laut Hersteller offline, und die Gratis-Version zeigt Werbung mit Belohnung.',
          },
        ],
        items: [
          'Pflege: Version 1.0.2 erschien laut App-Store-Eintrag am 31. Oktober 2026, die App kam erstmals am 23. September 2026 heraus; eine Warnung wegen fehlender Updates entfällt.',
          'Voraussetzungen: iOS und iPadOS 18 oder neuer; iPhone 12 oder neuer empfohlen; Modelle mit je etwa 1 GB.',
          'Kosten: kostenloser Download mit Belohnungswerbung; Pro gibt es als Lifetime-Kauf (34,99 € im deutschen App Store) oder Wochenabo (5,99 €).',
          'Datenschutz: kein Konto; die Erklärung nennt Firebase-Analysen, Google AdMob, RevenueCat und Hugging Face für Modell-Downloads.',
          'Grundlage: App-Store-Eintrag, Website, Datenschutzerklärung und Bedingungen, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat LocalPix nicht installiert, ausgeführt oder gemessen. Aussagen zu Tempo, Qualität und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von LocalPix',
        content: '**LocalPix ist weder werbefrei noch ganz kostenlos: Die Gratis-Version läuft mit Belohnungswerbung, und die Datenschutzerklärung nennt mehrere externe Dienste.**',
        items: [
          'Was der Store-Text nicht in den Vordergrund stellt: Laut [Versionshinweisen](https://apps.apple.com/de/app/localpix-ai-photo-generator/id6805993769) heißt Gratis-Nutzung, ein kurzes Werbevideo zum Erzeugen anzusehen, während die Store-Beschreibung sagt, das erste Bild sei gratis; Pro (Lifetime oder wöchentlich) entfernt die Werbung.',
          'Bekannte Grenze: Laut [Website](https://localpix.art/de/) haben die Bilder 512 × 512 Pixel und jedes der sieben Modelle etwa 1 GB; der Hersteller empfiehlt ein iPhone 12 oder neuer.',
          'Vorsicht: Die [Datenschutzerklärung](https://localpix.art/privacy/) sagt, Prompts und Bilder verließen nie das Gerät, nennt aber auch Google Firebase, Google AdMob, RevenueCat und Apple Search Ads; die Werbe-ID wird nur geteilt, wenn Sie das Tracking erlauben.',
          'Lizenz: Die Modelle stehen laut den [Bedingungen](https://localpix.art/terms/) unter CreativeML-Open-RAIL-Lizenzen mit Nutzungsbeschränkungen; die App selbst nutzt Apples Standard-EULA, ihr Code ist nicht veröffentlicht.',
          'Alternativen: [Draw Things](/de/power-local-llm/draw-things-review) als Freemium-Generator für Mac und iPhone, [DiffusionBee](/de/power-local-llm/diffusionbee-review) als kostenlose Mac-App, [Easy Diffusion](/de/power-local-llm/easy-diffusion-review) für die Desktop-Installation.',
          'Was diese Seite ergänzt: Kosten, Werbung und Datenfluss an einem Ort, jede Aussage mit Quelle.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat LocalPix weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'Was ist LocalPix?',
        content: [
          '**LocalPix ist ein offlinefähiger Bildgenerator und Fotoeditor für iPhone und iPad, der laut Hersteller sieben auf Stable Diffusion basierende Stilmodelle auf der Apple Neural Engine ausführt.** Laut Website beschreiben Sie ein Bild, wählen einen Stil wie Realistic, Anime, Fantasy, Cartoon, Artistic, 2.5D oder Default, und die App erzeugt es; AI Edit gestaltet ein gewähltes Foto neu, von dezenten Korrekturen bis zur vollständigen Veränderung.',
          'Als Anbieter nennt der App Store einen Einzelentwickler; Website und Eintrag verweisen auf [localpix.art](https://localpix.art/de/). Ein Impressum oder eine Firmenadresse fanden wir nicht, deshalb wird kein Herkunftsland angezeigt. [App-Store-Eintrag](https://apps.apple.com/de/app/localpix-ai-photo-generator/id6805993769) und Website beschreiben dieselbe App; ein anderes Produkt dieses Namens wurde nicht gefunden.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**LocalPix lässt sich kostenlos aus dem App Store für iPhone und iPad laden; eine Mac- oder Android-Version nennen die Quellen nicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie sie': '[App-Store-Eintrag](https://apps.apple.com/de/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[localpix.art](https://localpix.art/de/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            Option: 'Nutzungsbedingungen',
            'So erhalten Sie sie': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            Option: 'Pro-Preise (DE-Store)',
            'So erhalten Sie sie': 'Lifetime 34,99 €, Family 49,99 €, wöchentlich 5,99 €',
          },
        ],
        note: 'Geprüfte Version: 1.0.2, laut App-Store-Abfrage am 31. Oktober 2026 veröffentlicht; das war zum Zeitpunkt der Prüfung das jüngste Update des Herstellers. Die App selbst ist laut Eintrag etwa 19 MB groß; Modelle werden separat geladen. Die Preise stammen aus der Liste der In-App-Käufe im deutschen App Store, gelesen am 26. Dezember 2026; PromptQuorum hat die App nicht heruntergeladen oder ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Website nennt ein Mindest-Betriebssystem, empfohlene Geräte und die Downloadgröße pro Modell.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Das sagen die Quellen': 'iOS und iPadOS 18 oder neuer',
          },
          {
            Punkt: 'Empfohlene Geräte',
            'Das sagen die Quellen': 'iPhone 12 (A14) oder neuer; iPad mit M-Chip',
          },
          {
            Punkt: 'Stilmodelle',
            'Das sagen die Quellen': 'Sieben, je etwa 0,9 bis 1,1 GB',
          },
          {
            Punkt: 'Bildgröße',
            'Das sagen die Quellen': '512 × 512',
          },
          {
            Punkt: 'Tempo (Hersteller)',
            'Das sagen die Quellen': 'Etwa 8 s für 20 Schritte auf dem iPhone 16 Pro Max',
          },
          {
            Punkt: 'Netzwerk',
            'Das sagen die Quellen': 'Für Modell-Downloads und Käufe nötig',
          },
        ],
        note: 'Das Tempo ist die Herstellerangabe für ein Gerät; PromptQuorum hat nichts gemessen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus Website oder App-Store-Text des Herstellers; keiner wurde getestet.**',
        ],
        items: [
          '**Erzeugung.** Text-Prompts, ein Zufalls-Prompt (Surprise Me), Stil-Voreinstellungen und erweiterte Regler für Schritte, Guidance Scale und feste Seeds.',
          '**Sieben Modelle.** Default, Realistic, Anime, Fantasy, Cartoon, Artistic und 2.5D, laut FAQ auf offenen Modellen wie Stable Diffusion 2.1, Realistic Vision, MeinaMix, DreamShaper, ToonYou, Openjourney und ReV Animated.',
          '**AI Edit (Pro).** Foto wählen, Ergebnis beschreiben und eine dezente, ausgewogene oder vollständige Neugestaltung festlegen; laut Erklärung werden keine Gesichtsdaten erhoben.',
          '**Galerie.** Bilder landen in einer App-Galerie, durchsuchbar nach Prompt, mit Favoriten.',
          '**Pro.** Laut Eintrag schaltet Pro unbegrenzte Bilder, alle Stilmodelle, Voreinstellungen, AI Edit und erweiterte Regler frei.',
          '**Sicherheitsprüfung.** Laut Bedingungen verringert eine integrierte Prüfung unerwartete Ausgaben, kann sie aber nicht vollständig ausschließen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung bleiben Prompts, Fotos, erzeugte Bilder und die Galerie auf dem Gerät, und die App nutzt keinen KI-Dienst von Dritten oder aus der Cloud.** Die Erklärung, zuletzt aktualisiert am 29. Oktober 2026, nennt kein Konto.',
          'Sie führt aber externe Dienste auf: Google Analytics für Firebase (Nutzungsereignisse, Gerätemodell, App-Version und ungefähres Land), Google AdMob für die Belohnungswerbung der Gratis-Version, RevenueCat für Käufe, Apple-Search-Ads-Attribution und Hugging Face für Modell-Downloads, wobei Ihre IP-Adresse sichtbar wird. Die Werbe-ID wird nur geteilt, wenn Sie das Tracking erlauben, sobald iOS fragt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. Der Code der App ist nicht veröffentlicht, und PromptQuorum hat ihren Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**iPhone- und iPad-Besitzer mit iOS 18 oder neuer**, die laut Hersteller eine Text-zu-Bild-App wollen, die nach dem Modell-Download offline läuft.',
          '**Nutzer, die Werbung für die Gratis-Nutzung akzeptieren** oder für Pro bezahlen.',
          '**Menschen, die Bilder im Stable-Diffusion-Stil** mit 512 × 512 Pixeln ohne Computer erzeugen möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Aussagen zur Verarbeitung auf dem Gerät.** Der Code ist nicht veröffentlicht, und PromptQuorum hat den Netzwerkverkehr nicht beobachtet.',
          '**Qualität und Tempo.** Der Hersteller nennt eine Zeitangabe für ein Telefon; die Bildqualität wurde nicht beurteilt.',
          '**Grenzen der Gratis-Version.** Store-Beschreibung und Versionshinweise beschreiben sie unterschiedlich.',
          '**Langlebigkeit.** Die App ist etwa drei Monate alt und erscheint unter dem Namen einer einzelnen Person.',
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
            App: '[Draw Things](/de/power-local-llm/draw-things-review)',
            Plattformen: 'Mac, iPhone',
            'Preis / Lizenz': 'Freemium / Closed Source',
            Hauptunterschied: 'Lokale Erzeugung plus optionale Cloud-Rechenleistung',
          },
          {
            App: '[DiffusionBee](/de/power-local-llm/diffusionbee-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            Hauptunterschied: 'Desktop-App für Stable Diffusion ohne iPhone-Version',
          },
          {
            App: '[Easy Diffusion](/de/power-local-llm/easy-diffusion-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / angepasst',
            Hauptunterschied: 'Installer für Desktops mit Bedienung im Browser',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine der Apps wurde gegen LocalPix getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert LocalPix ohne Internet?',
            a: 'Laut Hersteller ja, nach einem einmaligen Modell-Download; das Netzwerk braucht es für Downloads und Käufe. PromptQuorum hat die App nicht im Flugmodus getestet.',
          },
          {
            q: 'Zeigt LocalPix Werbung?',
            a: 'Laut Datenschutzerklärung zeigt die Gratis-Version Belohnungsvideos von Google AdMob, die Gratis-Nutzer zum Erzeugen von Bildern ansehen; Pro-Nutzer sehen keine Werbung.',
          },
          {
            q: 'Was kostet LocalPix Pro?',
            a: 'Der deutsche App Store führt Lifetime mit 34,99 €, eine Family-Sharing-Ausgabe mit 49,99 € und ein Wochenabo mit 5,99 €, gelesen am 26. Dezember 2026. Preise unterscheiden sich je nach Land.',
          },
          {
            q: 'Wer steckt hinter LocalPix?',
            a: 'Der App Store nennt einen Einzelentwickler als Anbieter. Die Website nennt weder Firma noch Impressum noch Land.',
          },
          {
            q: 'Welche Version von LocalPix ist aktuell?',
            a: 'Version 1.0.2, laut [App-Store-Abfrage](https://itunes.apple.com/lookup?id=6805993769) am 31. Oktober 2026 veröffentlicht. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LocalPix ist ein junger Bildgenerator für iPhone und iPad, der laut Hersteller Bilder erzeugt und Fotos bearbeitet, mit sieben ladbaren Modellen auf dem Gerät und ohne Konto. Dagegen sprechen: Die Gratis-Nutzung hängt an Belohnungswerbung, unbegrenzte Nutzung braucht Pro, die Erklärung nennt mehrere externe Analyse-, Werbe- und Kaufdienste, die Bilder haben 512 × 512 Pixel, der Code ist geschlossen, und keine Aussage zu Tempo oder Datenschutz wurde hier getestet. Probieren Sie zuerst die Gratis-Version und lesen Sie die Datenschutzerklärung, bevor Sie zahlen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von LocalPix](https://localpix.art/de/) — Funktionen, FAQ und Daten, geprüft am 26. Dezember 2026.',
          '[App-Store-Eintrag](https://apps.apple.com/de/app/localpix-ai-photo-generator/id6805993769) — Beschreibung, Versionshinweise und In-App-Käufe.',
          '[App-Store-Abfrage](https://itunes.apple.com/lookup?id=6805993769) — Version 1.0.2 und Veröffentlichung am 31. Oktober 2026.',
          '[Datenschutzerklärung](https://localpix.art/privacy/) — zuletzt aktualisiert am 29. Oktober 2026.',
          '[Nutzungsbedingungen](https://localpix.art/terms/) — Lizenz, Abo-Bedingungen und Modelllizenzen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Draw Things Review](/de/power-local-llm/draw-things-review) — ein Bildgenerator für Mac und iPhone.',
          '[DiffusionBee Review](/de/power-local-llm/diffusionbee-review) — eine kostenlose Stable-Diffusion-App für den Mac.',
          '[Easy Diffusion Review](/de/power-local-llm/easy-diffusion-review) — ein Desktop-Bildgenerator mit einfachem Installer.',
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
    theme: 'Image & Video Generation',
    title: 'Reseña de LocalPix: el uso gratis implica anuncios, sin conexión tras la descarga',
    seoTitle: 'Reseña de LocalPix: gratis con anuncios, Pro aparte',
    intro: 'LocalPix es una app para iPhone y iPad que, según su creador, genera imágenes con IA y edita fotos en el dispositivo con modelos de Stable Diffusion, sin cuenta. Esta reseña se basa en la ficha de la App Store y en la web, la política de privacidad y los términos del creador, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'LocalPix, generador de imágenes para iPhone y iPad que funciona en el dispositivo tras descargar un modelo: anuncios en la versión gratuita, Pro de pago.',
    twitterDescription: 'LocalPix, generador de imágenes para iPhone y iPad que funciona en el dispositivo tras descargar un modelo: anuncios en la versión gratuita, Pro de pago.',
    audience: 'Personas que quieren saber cuánto cuesta LocalPix, qué implica su versión gratuita, qué se ejecuta en el dispositivo según su política de privacidad y qué afirmaciones dejan abiertas las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de LocalPix',
    targetKeywords: [
      'localpix',
      'reseña localpix',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'generador de imágenes IA offline iPhone',
      'localpix pro precio',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix (versión 1.0.2, actualizada el 31 de octubre de 2026) es un generador de imágenes para iPhone y iPad que funciona sin conexión una vez descargados sus modelos, pero su versión gratuita pide ver anuncios en vídeo y el uso ilimitado requiere el Pro de pago.** Cada afirmación sobre el procesamiento en el dispositivo y la privacidad es del propio creador; PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Se puede usar LocalPix gratis?',
        answer: 'La descarga es gratuita. Según la política de privacidad y las notas de la versión, usarla gratis significa ver un anuncio breve en vídeo para crear imágenes; Pro, con compra única Lifetime o plan semanal, quita los anuncios y desbloquea imágenes ilimitadas. En la App Store de España la edición Lifetime figura a 34,99 €.',
        bullets: [
          'Requiere iOS o iPadOS 18 o posterior; según el creador, se recomienda un iPhone 12 o más reciente.',
          'Cada uno de los siete modelos de estilo es una descarga aparte de aproximadamente 1 GB.',
          'Los prompts y las imágenes se quedan en el dispositivo, según la política de privacidad; aun así se ejecutan analíticas básicas y servicios de anuncios.',
          'Las imágenes son de 512 × 512, según la web.',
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
        label: 'Antes de instalar LocalPix',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es LocalPix?',
        anchor: 'what-is-localpix',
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
            text: 'LocalPix es una app para iPhone y iPad que, según su creador, genera imágenes a partir de texto y reinterpreta tus fotos con modelos de Stable Diffusion que se ejecutan en el dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un modelo de estilo una vez, escribes un prompt y el teléfono crea la imagen; después funciona sin conexión según el creador, y la versión gratuita muestra anuncios con recompensa.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.0.2 se publicó el 31 de octubre de 2026 según la ficha de la App Store y la app apareció por primera vez el 23 de septiembre de 2026; no se aplica aviso de proyecto inactivo.',
          'Requisitos: iOS y iPadOS 18 o posterior; se recomienda iPhone 12 o más reciente; modelos de aproximadamente 1 GB cada uno.',
          'Coste: descarga gratuita con anuncios con recompensa; Pro es una compra Lifetime (34,99 € en la App Store de España) o un plan semanal (5,99 €).',
          'Privacidad: sin cuenta; la política menciona analíticas de Firebase, Google AdMob, RevenueCat y Hugging Face para descargar modelos.',
          'Base: ficha de la App Store, web, política de privacidad y términos, leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido LocalPix. Las afirmaciones sobre velocidad, calidad y privacidad son del creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar LocalPix',
        content: '**LocalPix no está libre de anuncios ni es del todo gratis: la versión gratuita funciona con anuncios con recompensa y la política de privacidad menciona varios servicios externos.**',
        items: [
          'Lo que el texto de la tienda no destaca: según las [notas de la versión](https://apps.apple.com/es/app/localpix-ai-photo-generator/id6805993769), usarla gratis significa ver un anuncio breve para crear, mientras que la descripción de la tienda dice que la primera imagen es gratis; Pro (Lifetime o semanal) quita los anuncios.',
          'Límite conocido: según la [web](https://localpix.art/), las imágenes son de 512 × 512 y cada uno de los siete modelos pesa aproximadamente 1 GB; el creador recomienda un iPhone 12 o más reciente.',
          'Cuidado: la [política de privacidad](https://localpix.art/privacy/) dice que los prompts y las imágenes nunca salen del dispositivo, pero también menciona Google Firebase, Google AdMob, RevenueCat y la atribución de Apple Search Ads; el identificador publicitario solo se comparte si permites el rastreo.',
          'Licencia: según los [términos](https://localpix.art/terms/), los modelos están bajo licencias CreativeML Open RAIL con restricciones de uso; la app se licencia bajo el EULA estándar de Apple y su código no es público.',
          'Alternativas: [Draw Things](/es/power-local-llm/draw-things-review) como generador freemium para Mac y iPhone, [DiffusionBee](/es/power-local-llm/diffusionbee-review) como app gratuita para Mac y [Easy Diffusion](/es/power-local-llm/easy-diffusion-review) para instalar en el escritorio.',
          'Qué aporta esta página: coste, anuncios y flujo de datos en un solo sitio, con cada afirmación atribuida.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado LocalPix.',
      },
      overview: {
        id: 'what-is-localpix',
        title: '¿Qué es LocalPix?',
        content: [
          '**LocalPix es un generador de imágenes y editor de fotos para iPhone y iPad, capaz de funcionar sin conexión, que según su creador ejecuta siete modelos de estilo basados en Stable Diffusion en el Apple Neural Engine.** Según la web, describes una imagen, eliges un estilo como Realistic, Anime, Fantasy, Cartoon, Artistic, 2.5D o Default y la app la crea; AI Edit reinterpreta una foto que elijas, desde retoques sutiles hasta un cambio completo.',
          'La App Store indica como vendedor a un desarrollador individual, y la ficha y la web apuntan a [localpix.art](https://localpix.art/); no se encontró aviso legal ni dirección de empresa, por eso no se muestra país de origen. La [ficha de la App Store](https://apps.apple.com/es/app/localpix-ai-photo-generator/id6805993769) y la web describen la misma app, y no se encontró otro producto con ese nombre.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**LocalPix es una descarga gratuita de la App Store para iPhone y iPad; las fuentes no mencionan versión para Mac ni Android.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/es/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[localpix.art](https://localpix.art/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            'Opción': 'Términos de uso',
            'Cómo conseguirla': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            'Opción': 'Precios Pro (tienda ES)',
            'Cómo conseguirla': 'Lifetime 34,99 €, Family 49,99 €, semanal 5,99 €',
          },
        ],
        note: 'Versión revisada: 1.0.2, publicada el 31 de octubre de 2026 según la consulta a la App Store, la última actualización del creador en el momento de comprobarlo. La app pesa unos 19 MB según la ficha; los modelos se descargan aparte. Los precios proceden de la lista de compras dentro de la app de la App Store de España, leída el 26 de diciembre de 2026; PromptQuorum no descargó ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La web indica un sistema operativo mínimo, dispositivos recomendados y el tamaño de descarga de cada modelo.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'iOS y iPadOS 18 o posterior',
          },
          {
            Elemento: 'Dispositivos recomendados',
            'Qué dicen las fuentes': 'iPhone 12 (A14) o posterior; iPad con chip M',
          },
          {
            Elemento: 'Modelos de estilo',
            'Qué dicen las fuentes': 'Siete, de 0.9 a 1.1 GB cada uno',
          },
          {
            Elemento: 'Tamaño de imagen',
            'Qué dicen las fuentes': '512 × 512',
          },
          {
            Elemento: 'Velocidad (creador)',
            'Qué dicen las fuentes': 'Unos 8 s para 20 pasos en iPhone 16 Pro Max',
          },
          {
            Elemento: 'Red',
            'Qué dicen las fuentes': 'Necesaria para descargar modelos y comprar',
          },
        ],
        note: 'La velocidad es la cifra del creador para un dispositivo; PromptQuorum no midió nada.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web del creador o del texto de la App Store; nada se ha probado.**',
        ],
        items: [
          '**Generación.** Prompts de texto, un prompt aleatorio (Surprise Me), estilos predefinidos y controles avanzados de pasos, guidance scale y seeds fijas.',
          '**Siete modelos.** Default, Realistic, Anime, Fantasy, Cartoon, Artistic y 2.5D, basados según las preguntas frecuentes en modelos abiertos como Stable Diffusion 2.1, Realistic Vision, MeinaMix, DreamShaper, ToonYou, Openjourney y ReV Animated.',
          '**AI Edit (Pro).** Eliges una foto, describes el resultado y fijas un cambio sutil, equilibrado o completo; la política dice que no se recogen datos faciales.',
          '**Galería.** Las imágenes se guardan en una galería de la app, con búsqueda por prompt y favoritos.',
          '**Pro.** Según la ficha, Pro desbloquea imágenes ilimitadas, todos los modelos de estilo, estilos predefinidos, AI Edit y controles avanzados.',
          '**Comprobador de seguridad.** Los términos dicen que un comprobador integrado reduce, pero no elimina por completo, los resultados inesperados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, los prompts, las fotos, las imágenes generadas y la galería se quedan en el dispositivo, y la app no usa ningún servicio de IA de terceros ni en la nube.** La política, actualizada por última vez el 29 de octubre de 2026, indica que no hay cuentas.',
          'También enumera servicios externos: Google Analytics para Firebase (eventos de uso, modelo de dispositivo, versión de la app y país aproximado), Google AdMob para los anuncios con recompensa de la versión gratuita, RevenueCat para las compras, la atribución de Apple Search Ads y Hugging Face para descargar modelos, lo que revela tu dirección IP. El identificador publicitario solo se comparte si permites el rastreo cuando iOS lo pregunta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. El código de la app no es público y PromptQuorum no ha inspeccionado su tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de iPhone y iPad con iOS 18 o posterior** que quieren una app de texto a imagen que, según el creador, funciona sin conexión tras descargar un modelo.',
          '**Usuarios que aceptan ver anuncios** para el uso gratuito o que pagarán por Pro.',
          '**Personas que quieren imágenes al estilo Stable Diffusion** de 512 × 512 sin ordenador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Afirmaciones sobre el procesamiento local.** El código no es público y PromptQuorum no observó el tráfico de red.',
          '**Calidad y velocidad.** El creador da una cifra de velocidad para un teléfono; la calidad de imagen no se evaluó.',
          '**Límites de la versión gratuita.** La descripción de la tienda y las notas de la versión la describen de forma distinta.',
          '**Continuidad.** La app tiene unos tres meses y se publica a nombre de una sola persona.',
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
            App: '[Draw Things](/es/power-local-llm/draw-things-review)',
            Plataformas: 'Mac, iPhone',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Generación local más cómputo en la nube opcional',
          },
          {
            App: '[DiffusionBee](/es/power-local-llm/diffusionbee-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'App de escritorio de Stable Diffusion sin versión para iPhone',
          },
          {
            App: '[Easy Diffusion](/es/power-local-llm/easy-diffusion-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / personalizada',
            'Diferencia clave': 'Instalador para escritorio con uso en el navegador',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas en la ficha de cada app. Ninguna se probó frente a LocalPix.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿LocalPix funciona sin conexión?',
            a: 'Según el creador, sí, tras descargar un modelo una vez; la red hace falta para descargas y compras. PromptQuorum no la probó en modo avión.',
          },
          {
            q: '¿LocalPix muestra anuncios?',
            a: 'Según su política de privacidad, la versión gratuita muestra vídeos con recompensa de Google AdMob, que los usuarios gratuitos ven para crear imágenes, y los usuarios de Pro no ven anuncios.',
          },
          {
            q: '¿Cuánto cuesta LocalPix Pro?',
            a: 'La App Store de España lista Lifetime a 34,99 €, una edición Family Sharing a 49,99 € y un plan semanal a 5,99 €, leído el 26 de diciembre de 2026. Los precios varían según el país.',
          },
          {
            q: '¿Quién crea LocalPix?',
            a: 'La App Store indica a un desarrollador individual como vendedor. La web no menciona empresa, aviso legal ni país.',
          },
          {
            q: '¿Cuál es la última versión de LocalPix?',
            a: 'La versión 1.0.2, publicada el 31 de octubre de 2026 según la [consulta a la App Store](https://itunes.apple.com/lookup?id=6805993769). Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LocalPix es un generador de imágenes joven para iPhone y iPad que, según su creador, crea imágenes y edita fotos en el dispositivo con siete modelos descargables y sin cuenta. En contra: el uso gratuito depende de anuncios con recompensa, el uso ilimitado requiere Pro, la política menciona varios servicios externos de analítica, anuncios y compras, las imágenes son de 512 × 512, el código es cerrado y ninguna de sus afirmaciones de velocidad o privacidad se probó aquí. Prueba primero la versión gratuita y lee la política de privacidad antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de LocalPix](https://localpix.art/) — funciones, preguntas frecuentes y datos, consultada el 26 de diciembre de 2026.',
          '[Ficha de la App Store](https://apps.apple.com/es/app/localpix-ai-photo-generator/id6805993769) — descripción, notas de la versión y compras dentro de la app.',
          '[Consulta a la App Store](https://itunes.apple.com/lookup?id=6805993769) — versión 1.0.2 y publicación el 31 de octubre de 2026.',
          '[Política de privacidad](https://localpix.art/privacy/) — actualizada el 29 de octubre de 2026.',
          '[Términos de uso](https://localpix.art/terms/) — licencia, condiciones de suscripción y licencias de modelos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Draw Things](/es/power-local-llm/draw-things-review) — un generador de imágenes para Mac y iPhone.',
          '[Reseña de DiffusionBee](/es/power-local-llm/diffusionbee-review) — una app gratuita de Stable Diffusion para Mac.',
          '[Reseña de Easy Diffusion](/es/power-local-llm/easy-diffusion-review) — un generador de imágenes de escritorio con instalador sencillo.',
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
    theme: 'Image & Video Generation',
    title: 'Avis sur LocalPix : l’usage gratuit passe par des pubs, hors ligne après le téléchargement',
    seoTitle: 'Avis sur LocalPix : gratuit avec pubs, Pro en plus',
    intro: 'LocalPix est une appli pour iPhone et iPad qui, selon son éditeur, génère des images par IA et retouche des photos sur l’appareil avec des modèles Stable Diffusion, sans compte. Cet avis s’appuie sur la fiche App Store, le site, la politique de confidentialité et les conditions de l’éditeur, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'LocalPix, générateur d’images pour iPhone et iPad qui tourne sur l’appareil après un téléchargement de modèle, avec pubs en version gratuite et Pro payant.',
    twitterDescription: 'LocalPix, générateur d’images pour iPhone et iPad qui tourne sur l’appareil après un téléchargement de modèle, avec pubs en version gratuite et Pro payant.',
    audience: 'Les personnes qui veulent savoir ce que coûte LocalPix, ce que suppose sa version gratuite, ce qui tourne sur l’appareil selon sa politique de confidentialité et quelles affirmations les sources laissent ouvertes.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis LocalPix',
    targetKeywords: [
      'localpix',
      'avis localpix',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'générateur d’images IA hors ligne iPhone',
      'localpix pro prix',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix (version 1.0.2, mise à jour le 31 octobre 2026) est un générateur d’images pour iPhone et iPad qui fonctionne hors ligne une fois ses modèles téléchargés, mais sa version gratuite demande de regarder des publicités vidéo et l’usage illimité exige le Pro payant.** Chaque affirmation sur le traitement sur l’appareil et la confidentialité vient de l’éditeur ; PromptQuorum n’a pas testé l’appli.',
    quickAnswerTop: {
      fr: {
        question: 'LocalPix est-elle utilisable gratuitement ?',
        answer: 'Le téléchargement est gratuit. Selon la politique de confidentialité et les notes de version, l’usage gratuit consiste à regarder une courte publicité vidéo pour créer des images ; le Pro, en achat unique Lifetime ou en abonnement hebdomadaire, supprime les pubs et débloque les images illimitées. Sur l’App Store français, l’édition Lifetime est listée à 34,99 €.',
        bullets: [
          'Exige iOS ou iPadOS 18 ou plus récent ; selon l’éditeur, un iPhone 12 ou plus récent est recommandé.',
          'Chacun des sept modèles de style est un téléchargement séparé d’environ 1 Go.',
          'Prompts et images restent sur l’appareil selon la politique de confidentialité ; des analyses de base et des services publicitaires tournent néanmoins.',
          'Les images font 512 × 512, selon le site.',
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
        label: 'Avant d’installer LocalPix',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que LocalPix ?',
        anchor: 'what-is-localpix',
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
            text: 'LocalPix est une appli pour iPhone et iPad qui, selon son éditeur, génère des images à partir de texte et réinterprète vos photos avec des modèles Stable Diffusion exécutés sur l’appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un modèle de style une fois, saisissez un prompt et le téléphone crée l’image ; ensuite elle fonctionne hors ligne selon l’éditeur, et la version gratuite affiche des pubs avec récompense.',
          },
        ],
        items: [
          'Maintenance : la version 1.0.2 est sortie le 31 octobre 2026 selon la fiche App Store, et l’appli est apparue le 23 septembre 2026 ; aucun avertissement de projet inactif ne s’applique.',
          'Prérequis : iOS et iPadOS 18 ou plus récent ; iPhone 12 ou plus récent recommandé ; modèles d’environ 1 Go chacun.',
          'Coût : téléchargement gratuit avec pubs avec récompense ; le Pro est un achat Lifetime (34,99 € sur l’App Store français) ou un abonnement hebdomadaire (5,99 €).',
          'Confidentialité : pas de compte ; la politique cite les analyses Firebase, Google AdMob, RevenueCat et Hugging Face pour les téléchargements de modèles.',
          'Base : fiche App Store, site, politique de confidentialité et conditions, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré LocalPix. Les affirmations sur la vitesse, la qualité et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer LocalPix',
        content: '**LocalPix n’est ni sans publicité ni entièrement gratuite : la version gratuite repose sur des pubs avec récompense, et la politique de confidentialité cite plusieurs services externes.**',
        items: [
          'Ce que le texte du store ne met pas en avant : selon les [notes de version](https://apps.apple.com/fr/app/localpix-ai-photo-generator/id6805993769), l’usage gratuit consiste à regarder une courte pub pour créer, alors que la description du store dit que la première image est gratuite ; le Pro (Lifetime ou hebdomadaire) supprime les pubs.',
          'Limite connue : selon le [site](https://localpix.art/), les images font 512 × 512 et chacun des sept modèles pèse environ 1 Go ; l’éditeur recommande un iPhone 12 ou plus récent.',
          'À savoir : la [politique de confidentialité](https://localpix.art/privacy/) dit que prompts et images ne quittent jamais l’appareil, mais cite aussi Google Firebase, Google AdMob, RevenueCat et l’attribution Apple Search Ads ; l’identifiant publicitaire n’est partagé que si vous autorisez le suivi.',
          'Licence : selon les [conditions](https://localpix.art/terms/), les modèles relèvent de licences CreativeML Open RAIL assorties de restrictions d’usage ; l’appli est sous le CLUF standard d’Apple et son code n’est pas publié.',
          'Alternatives : [Draw Things](/fr/power-local-llm/draw-things-review) comme générateur freemium pour Mac et iPhone, [DiffusionBee](/fr/power-local-llm/diffusionbee-review) comme appli Mac gratuite, [Easy Diffusion](/fr/power-local-llm/easy-diffusion-review) pour une installation de bureau.',
          'Ce que cette page apporte : coût, publicités et flux de données au même endroit, chaque affirmation attribuée.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé LocalPix.',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'Qu’est-ce que LocalPix ?',
        content: [
          '**LocalPix est un générateur d’images et éditeur de photos utilisable hors ligne pour iPhone et iPad qui, selon son éditeur, exécute sept modèles de style basés sur Stable Diffusion sur l’Apple Neural Engine.** Selon le site, vous décrivez une image, choisissez un style comme Realistic, Anime, Fantasy, Cartoon, Artistic, 2.5D ou Default, et l’appli la crée ; AI Edit réinterprète une photo choisie, de la retouche légère à la transformation complète.',
          'L’App Store indique un développeur indépendant comme vendeur, et la fiche et le site renvoient à [localpix.art](https://localpix.art/) ; aucune mention légale ni adresse d’entreprise n’a été trouvée, donc aucun pays d’origine n’est affiché. La [fiche App Store](https://apps.apple.com/fr/app/localpix-ai-photo-generator/id6805993769) et le site décrivent la même appli, et aucun autre produit de ce nom n’a été trouvé.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**LocalPix se télécharge gratuitement sur l’App Store pour iPhone et iPad ; les sources ne mentionnent ni version Mac ni version Android.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Où l’obtenir': '[Fiche App Store](https://apps.apple.com/fr/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[localpix.art](https://localpix.art/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Où l’obtenir': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            Option: 'Conditions d’utilisation',
            'Où l’obtenir': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            Option: 'Prix Pro (store FR)',
            'Où l’obtenir': 'Lifetime 34,99 €, Family 49,99 €, hebdo 5,99 €',
          },
        ],
        note: 'Version examinée : 1.0.2, publiée le 31 octobre 2026 selon la requête App Store, soit la dernière mise à jour de l’éditeur au moment de la vérification. L’appli pèse environ 19 Mo selon la fiche ; les modèles se téléchargent séparément. Les prix viennent de la liste des achats intégrés de l’App Store français, lue le 26 décembre 2026 ; PromptQuorum n’a ni téléchargé ni exécuté l’appli.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Le site indique un système minimal, des appareils recommandés et la taille de téléchargement de chaque modèle.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS et iPadOS 18 ou plus récent',
          },
          {
            'Élément': 'Appareils recommandés',
            'Ce que disent les sources': 'iPhone 12 (A14) ou plus récent ; iPad à puce M',
          },
          {
            'Élément': 'Modèles de style',
            'Ce que disent les sources': 'Sept, de 0.9 à 1.1 Go chacun',
          },
          {
            'Élément': 'Taille d’image',
            'Ce que disent les sources': '512 × 512',
          },
          {
            'Élément': 'Vitesse (éditeur)',
            'Ce que disent les sources': 'Environ 8 s pour 20 étapes sur iPhone 16 Pro Max',
          },
          {
            'Élément': 'Réseau',
            'Ce que disent les sources': 'Nécessaire pour télécharger les modèles et acheter',
          },
        ],
        note: 'La vitesse est le chiffre de l’éditeur pour un appareil ; PromptQuorum n’a rien mesuré.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site de l’éditeur ou du texte de l’App Store ; rien n’a été testé.**',
        ],
        items: [
          '**Génération.** Prompts texte, un prompt aléatoire (Surprise Me), préréglages de style et commandes avancées pour les étapes, le guidance scale et les seeds fixes.',
          '**Sept modèles.** Default, Realistic, Anime, Fantasy, Cartoon, Artistic et 2.5D, fondés selon la FAQ sur des modèles ouverts comme Stable Diffusion 2.1, Realistic Vision, MeinaMix, DreamShaper, ToonYou, Openjourney et ReV Animated.',
          '**AI Edit (Pro).** Vous choisissez une photo, décrivez le résultat et réglez une transformation légère, équilibrée ou complète ; la politique dit qu’aucune donnée faciale n’est collectée.',
          '**Galerie.** Les images sont enregistrées dans une galerie de l’appli, avec recherche par prompt et favoris.',
          '**Pro.** Selon la fiche, le Pro débloque les images illimitées, tous les modèles de style, les préréglages, AI Edit et les commandes avancées.',
          '**Contrôle de sécurité.** Les conditions disent qu’un contrôle intégré réduit sans les éliminer complètement les résultats inattendus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, prompts, photos, images générées et galerie restent sur l’appareil, et l’appli n’utilise aucun service d’IA tiers ni cloud.** La politique, mise à jour le 29 octobre 2026, indique l’absence de compte.',
          'Elle liste aussi des services externes : Google Analytics pour Firebase (événements d’usage, modèle d’appareil, version de l’appli et pays approximatif), Google AdMob pour les pubs avec récompense de la version gratuite, RevenueCat pour les achats, l’attribution Apple Search Ads et Hugging Face pour les téléchargements de modèles, ce qui révèle votre adresse IP. L’identifiant publicitaire n’est partagé que si vous autorisez le suivi quand iOS le demande.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des affirmations de l’éditeur, non des résultats d’audit. Le code de l’appli n’est pas publié et PromptQuorum n’a pas inspecté son trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires d’iPhone et d’iPad sous iOS 18 ou plus récent** qui veulent une appli de texte vers image fonctionnant, selon l’éditeur, hors ligne après un téléchargement de modèle.',
          '**Les utilisateurs qui acceptent des pubs** pour l’usage gratuit ou qui paieront le Pro.',
          '**Les personnes qui veulent des images de type Stable Diffusion** en 512 × 512 sans ordinateur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Affirmations sur le traitement sur l’appareil.** Le code n’est pas publié et PromptQuorum n’a pas observé le trafic réseau.',
          '**Qualité et vitesse.** L’éditeur donne un chiffre de vitesse pour un téléphone ; la qualité d’image n’a pas été évaluée.',
          '**Limites de la version gratuite.** La description du store et les notes de version la décrivent différemment.',
          '**Pérennité.** L’appli a environ trois mois et est publiée au nom d’une seule personne.',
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
            Appli: '[Draw Things](/fr/power-local-llm/draw-things-review)',
            Plateformes: 'Mac, iPhone',
            'Prix / licence': 'Freemium / code fermé',
            'Différence clé': 'Génération locale plus calcul cloud facultatif',
          },
          {
            Appli: '[DiffusionBee](/fr/power-local-llm/diffusionbee-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Appli de bureau Stable Diffusion sans version iPhone',
          },
          {
            Appli: '[Easy Diffusion](/fr/power-local-llm/easy-diffusion-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / personnalisée',
            'Différence clé': 'Installateur de bureau avec interface dans le navigateur',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque appli. Aucune n’a été testée face à LocalPix.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LocalPix fonctionne-t-elle sans internet ?',
            a: 'Selon l’éditeur, oui, après un téléchargement de modèle ; le réseau sert aux téléchargements et aux achats. PromptQuorum ne l’a pas testée en mode avion.',
          },
          {
            q: 'LocalPix affiche-t-elle des publicités ?',
            a: 'Selon sa politique de confidentialité, la version gratuite affiche des vidéos avec récompense de Google AdMob, que les utilisateurs gratuits regardent pour créer des images, et les utilisateurs Pro ne voient aucune pub.',
          },
          {
            q: 'Combien coûte LocalPix Pro ?',
            a: 'L’App Store français liste Lifetime à 34,99 €, une édition Family Sharing à 49,99 € et un abonnement hebdomadaire à 5,99 €, lus le 26 décembre 2026. Les prix varient selon le pays.',
          },
          {
            q: 'Qui édite LocalPix ?',
            a: 'L’App Store indique un développeur indépendant comme vendeur. Le site ne mentionne ni société, ni mentions légales, ni pays.',
          },
          {
            q: 'Quelle est la dernière version de LocalPix ?',
            a: 'La version 1.0.2, publiée le 31 octobre 2026 selon la [requête App Store](https://itunes.apple.com/lookup?id=6805993769). Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LocalPix est un jeune générateur d’images pour iPhone et iPad qui, selon son éditeur, crée des images et retouche des photos sur l’appareil avec sept modèles téléchargeables et sans compte. En face : l’usage gratuit dépend de pubs avec récompense, l’usage illimité exige le Pro, la politique cite plusieurs services externes d’analyse, de publicité et d’achat, les images font 512 × 512, le code est fermé et aucune affirmation de vitesse ou de confidentialité n’a été testée ici. Essayez d’abord la version gratuite et lisez la politique de confidentialité avant de payer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de LocalPix](https://localpix.art/) — fonctions, FAQ et caractéristiques, consulté le 26 décembre 2026.',
          '[Fiche App Store](https://apps.apple.com/fr/app/localpix-ai-photo-generator/id6805993769) — description, notes de version et achats intégrés.',
          '[Requête App Store](https://itunes.apple.com/lookup?id=6805993769) — version 1.0.2 et sortie le 31 octobre 2026.',
          '[Politique de confidentialité](https://localpix.art/privacy/) — mise à jour le 29 octobre 2026.',
          '[Conditions d’utilisation](https://localpix.art/terms/) — licence, conditions d’abonnement et licences des modèles.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Draw Things](/fr/power-local-llm/draw-things-review) — un générateur d’images pour Mac et iPhone.',
          '[Avis sur DiffusionBee](/fr/power-local-llm/diffusionbee-review) — une appli Stable Diffusion gratuite pour Mac.',
          '[Avis sur Easy Diffusion](/fr/power-local-llm/easy-diffusion-review) — un générateur d’images de bureau à l’installation simple.',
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
    theme: 'Image & Video Generation',
    title: 'LocalPixレビュー：無料利用は広告視聴が前提、ダウンロード後はオフライン動作',
    seoTitle: 'LocalPixレビュー：無料は広告付き、Proは別料金',
    intro: 'LocalPixは、開発元によるとStable Diffusionモデルを使い、AI画像の生成と写真編集を端末上でアカウントなしに行うiPhone・iPad向けアプリです。このレビューは、2026年12月26日に確認したApp Storeの掲載情報と、開発元のウェブサイト、プライバシーポリシー、利用規約に基づいています。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'モデルのダウンロード後に端末上で動くiPhone・iPad向け画像生成アプリLocalPix。無料版は広告付きで、Proは有料です。導入前に確認したい点をまとめました。',
    twitterDescription: 'モデルのダウンロード後に端末上で動くiPhone・iPad向け画像生成アプリLocalPix。無料版は広告付きで、Proは有料です。導入前に確認したい点をまとめました。',
    audience: 'LocalPixの料金、無料版の内容、プライバシーポリシー上で端末内で動くもの、情報源が確認していない主張を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalPix レビュー',
    targetKeywords: [
      'localpix',
      'localpix レビュー',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'オフライン AI画像生成 iPhone',
      'localpix pro 料金',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix（バージョン1.0.2、2026年10月31日更新）は、モデルをダウンロードした後はオフラインで動くiPhone・iPad向けの画像生成アプリですが、無料版では動画広告の視聴が必要で、無制限に使うには有料のProが必要です。** 以下の端末内処理とプライバシーに関する記述はすべて開発元の説明であり、PromptQuorumはアプリを検証していません。',
    quickAnswerTop: {
      ja: {
        question: 'LocalPixは無料で使えますか？',
        answer: 'ダウンロードは無料です。プライバシーポリシーとリリースノートによると、無料での利用は短い動画広告を見て画像を作る形です。買い切りのLifetimeまたは週額プランのProで広告がなくなり、無制限に生成できます。日本のApp StoreではLifetimeが¥5,000と表示されています。',
        bullets: [
          'iOSまたはiPadOS 18以降が必要で、開発元はiPhone 12以降を推奨しています。',
          '7つのスタイルモデルはそれぞれ約1GBの別ダウンロードです。',
          'プライバシーポリシーによると、プロンプトと画像は端末内にとどまりますが、基本的な分析と広告サービスは動作します。',
          'ウェブサイトによると、画像サイズは512 × 512です。',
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
        label: 'LocalPixをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'LocalPixとは？',
        anchor: 'what-is-localpix',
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
            text: 'LocalPixは、開発元によると端末上で動くStable Diffusionモデルで、テキストから画像を生成し、写真を作り変えるiPhone・iPad向けアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'スタイルモデルを一度ダウンロードしてプロンプトを入力すると、端末が画像を作ります。開発元によると以後はオフラインで使え、無料版にはリワード広告が表示されます。',
          },
        ],
        items: [
          '保守状況：App Storeの掲載情報ではバージョン1.0.2が2026年10月31日に公開され、初公開は2026年9月23日です。更新停止の警告は該当しません。',
          '動作条件：iOS・iPadOS 18以降、iPhone 12以降を推奨、モデルは各約1GBです。',
          '費用：ダウンロードは無料でリワード広告付き。ProはLifetime（日本のApp Storeで¥5,000）または週額プラン（¥800）です。',
          'プライバシー：アカウント不要。ポリシーにはFirebase分析、Google AdMob、RevenueCat、モデル取得用のHugging Faceが記載されています。',
          '根拠：App Storeの掲載情報、ウェブサイト、プライバシーポリシー、利用規約を2026年12月26日に確認。実機での検証はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはLocalPixをインストール、実行、計測していません。速度、品質、プライバシーに関する記述は開発元の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LocalPixをインストールする前に',
        content: '**LocalPixは広告なしでも完全無料でもありません。無料版はリワード広告で成り立っており、プライバシーポリシーには複数の外部サービスが記載されています。**',
        items: [
          'ストアの説明で目立たない点：[リリースノート](https://apps.apple.com/jp/app/localpix-ai-photo-generator/id6805993769)では無料利用は短い広告を見て作成する形とされていますが、ストアの説明文では最初の1枚は無料とされています。Pro（LifetimeまたはWeekly）で広告が消えます。',
          '既知の制限：[ウェブサイト](https://localpix.art/ja/)によると画像は512 × 512で、7つのモデルは各約1GBです。開発元はiPhone 12以降を推奨しています。',
          '注意点：[プライバシーポリシー](https://localpix.art/privacy/)はプロンプトと画像が端末外に出ないとしつつ、Google Firebase、Google AdMob、RevenueCat、Apple Search Ads計測も挙げています。広告ID（IDFA）はトラッキングを許可した場合のみ共有されます。',
          'ライセンス：[利用規約](https://localpix.art/terms/)によると、モデルは利用制限付きのCreativeML Open RAILライセンスで、アプリ自体はAppleの標準EULAで提供され、コードは公開されていません。',
          '代替：MacとiPhone向けのフリーミアム生成なら[Draw Things](/ja/power-local-llm/draw-things-review)、無料のMacアプリなら[DiffusionBee](/ja/power-local-llm/diffusionbee-review)、デスクトップへ導入するなら[Easy Diffusion](/ja/power-local-llm/easy-diffusion-review)。',
          'このページの付加価値：費用、広告、データの流れを一か所にまとめ、各記述の出典を明示しています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはLocalPixをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'LocalPixとは？',
        content: [
          '**LocalPixは、開発元によるとApple Neural Engine上でStable Diffusionベースの7つのスタイルモデルを動かす、オフライン対応のiPhone・iPad向け画像生成・写真編集アプリです。** ウェブサイトによると、画像を言葉で説明してRealistic、Anime、Fantasy、Cartoon、Artistic、2.5D、Defaultなどのスタイルを選ぶとアプリが画像を作ります。AI Editは選んだ写真を、軽い修正から大きな変更まで作り変えます。',
          'App Storeの販売元は個人開発者で、掲載ページとウェブサイトは[localpix.art](https://localpix.art/ja/)を指しています。インプレッサムや会社の住所は見つからなかったため、本社の国は表示していません。[App Storeの掲載情報](https://apps.apple.com/jp/app/localpix-ai-photo-generator/id6805993769)とウェブサイトは同じアプリを説明しており、同名の別製品は見つかりませんでした。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**LocalPixはiPhone・iPad向けにApp Storeから無料でダウンロードできます。情報源にMac版やAndroid版の記載はありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone・iPad',
            '入手方法': '[App Storeの掲載ページ](https://apps.apple.com/jp/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            '項目': 'ウェブサイト',
            '入手方法': '[localpix.art](https://localpix.art/ja/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            '項目': '利用規約',
            '入手方法': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            '項目': 'Pro価格（日本ストア）',
            '入手方法': 'Lifetime ¥5,000、Family ¥7,000、週額 ¥800',
          },
        ],
        note: '確認したバージョン：1.0.2。App Storeの照会では2026年10月31日公開で、確認時点での開発元による最新の更新です。掲載情報ではアプリ本体は約19MBで、モデルは別にダウンロードします。価格は日本のApp Storeのアプリ内課金リスト（2026年12月26日確認）によるものです。PromptQuorumはアプリをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**ウェブサイトにはOSの最低条件、推奨端末、モデルごとのダウンロードサイズが載っています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'iOS・iPadOS 18以降',
          },
          {
            '項目': '推奨端末',
            '情報源の記載': 'iPhone 12（A14）以降、Mチップ搭載iPad',
          },
          {
            '項目': 'スタイルモデル',
            '情報源の記載': '7種、各約0.9〜1.1GB',
          },
          {
            '項目': '画像サイズ',
            '情報源の記載': '512 × 512',
          },
          {
            '項目': '速度（開発元）',
            '情報源の記載': 'iPhone 16 Pro Maxで20ステップ約8秒',
          },
          {
            '項目': 'ネットワーク',
            '情報源の記載': 'モデル取得と購入時に必要',
          },
        ],
        note: '速度は1台の端末についての開発元の数値で、PromptQuorumは何も計測していません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて開発元のウェブサイトまたはApp Storeの説明に基づくもので、検証はしていません。**',
        ],
        items: [
          '**生成。** テキストのプロンプト、おまかせ（Surprise Me）のプロンプト、スタイルプリセット、ステップ数・ガイダンススケール・固定シードの詳細設定があります。',
          '**7つのモデル。** Default、Realistic、Anime、Fantasy、Cartoon、Artistic、2.5Dで、FAQによるとStable Diffusion 2.1、Realistic Vision、MeinaMix、DreamShaper、ToonYou、Openjourney、ReV Animatedなどの公開モデルが基になっています。',
          '**AI Edit（Pro）。** 写真を選び、結果を言葉で指定し、軽め・標準・全面的な作り変えから強さを選びます。ポリシーによると顔データは収集されません。',
          '**ギャラリー。** 画像はアプリ内ギャラリーに保存され、プロンプトで検索でき、お気に入りも付けられます。',
          '**Pro。** 掲載情報によると、無制限の画像生成、全スタイルモデル、プリセット、AI Edit、詳細設定が使えます。',
          '**安全チェッカー。** 規約によると、内蔵チェッカーは想定外の出力を減らしますが、完全には防げません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、プロンプト、写真、生成画像、ギャラリーは端末内にとどまり、アプリはサードパーティやクラウドのAIサービスを使いません。** 2026年10月29日更新のポリシーには、アカウントなしと記載されています。',
          '一方で外部サービスも挙げられています。Google Analytics for Firebase（利用イベント、端末モデル、アプリのバージョン、おおよその国）、無料版のリワード広告用のGoogle AdMob、購入管理のRevenueCat、Apple Search Adsの計測、モデル取得用のHugging Face（IPアドレスが相手に分かります）です。広告IDは、iOSが確認した際にトラッキングを許可した場合のみ共有されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。アプリのコードは公開されておらず、PromptQuorumは通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iOS 18以降のiPhone・iPadを使い**、開発元によればモデルのダウンロード後はオフラインで動くテキストから画像へのアプリを求める人。',
          '**無料利用のための広告視聴を受け入れる人**、またはProに支払う人。',
          '**パソコンなしでStable Diffusion風の**512 × 512画像を作りたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**端末内処理の主張。** コードは公開されておらず、PromptQuorumは通信を観察していません。',
          '**品質と速度。** 開発元が示すのは1台の端末の速度のみで、画質は評価していません。',
          '**無料版の制限。** ストアの説明文とリリースノートで無料版の説明が異なります。',
          '**継続性。** 公開から約3か月で、公開者は個人名1名です。',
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
            'アプリ': '[Draw Things](/ja/power-local-llm/draw-things-review)',
            '対応環境': 'Mac、iPhone',
            '価格／ライセンス': 'フリーミアム／クローズドソース',
            '主な違い': 'ローカル生成に任意のクラウド計算を追加',
          },
          {
            'アプリ': '[DiffusionBee](/ja/power-local-llm/diffusionbee-review)',
            '対応環境': 'Mac',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'iPhone版のないデスクトップ向けStable Diffusionアプリ',
          },
          {
            'アプリ': '[Easy Diffusion](/ja/power-local-llm/easy-diffusion-review)',
            '対応環境': 'Windows、Mac、Linux',
            '価格／ライセンス': '無料／独自',
            '主な違い': 'ブラウザで操作するデスクトップ向けインストーラー',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの掲載ページで価格、ライセンス、対応環境を確認してください。いずれもLocalPixとは比較検証していません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LocalPixはインターネットなしで使えますか？',
            a: '開発元によると、モデルを一度ダウンロードした後は使えます。ネットワークが必要なのはダウンロードと購入時です。PromptQuorumは機内モードでは試していません。',
          },
          {
            q: 'LocalPixに広告は表示されますか？',
            a: 'プライバシーポリシーによると、無料版ではGoogle AdMobのリワード動画が表示され、無料ユーザーは画像を作成するために視聴します。Proでは広告は表示されません。',
          },
          {
            q: 'LocalPix Proの料金は？',
            a: '日本のApp StoreではLifetimeが¥5,000、Family Sharing版が¥7,000、週額プランが¥800と表示されています（2026年12月26日確認）。価格は国によって異なります。',
          },
          {
            q: 'LocalPixを作っているのは誰ですか？',
            a: 'App Storeの販売元は個人開発者です。ウェブサイトには会社名、インプレッサム、国の記載がありません。',
          },
          {
            q: 'LocalPixの最新バージョンは？',
            a: '[App Storeの照会](https://itunes.apple.com/lookup?id=6805993769)ではバージョン1.0.2で、2026年10月31日公開です（2026年12月26日確認）。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'LocalPixは、開発元によると7つのダウンロード型モデルで端末上に画像を生成し写真を編集する、アカウント不要の新しいiPhone・iPad向けアプリです。一方で、無料利用はリワード広告が前提で、無制限に使うにはProが必要です。ポリシーには分析、広告、購入に関する複数の外部サービスが記載され、画像は512 × 512で、コードは非公開であり、速度とプライバシーの主張はここでは検証していません。まず無料版を試し、支払う前にプライバシーポリシーを読んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[LocalPixのウェブサイト](https://localpix.art/ja/) — 機能、FAQ、仕様。2026年12月26日確認。',
          '[App Storeの掲載ページ](https://apps.apple.com/jp/app/localpix-ai-photo-generator/id6805993769) — 説明、リリースノート、アプリ内課金。',
          '[App Storeの照会](https://itunes.apple.com/lookup?id=6805993769) — バージョン1.0.2と2026年10月31日の公開。',
          '[プライバシーポリシー](https://localpix.art/privacy/) — 2026年10月29日更新。',
          '[利用規約](https://localpix.art/terms/) — ライセンス、サブスクリプション条件、モデルのライセンス。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Draw Thingsレビュー](/ja/power-local-llm/draw-things-review) — MacとiPhone向けの画像生成アプリ。',
          '[DiffusionBeeレビュー](/ja/power-local-llm/diffusionbee-review) — Mac向けの無料Stable Diffusionアプリ。',
          '[Easy Diffusionレビュー](/ja/power-local-llm/easy-diffusion-review) — 簡単なインストーラーのデスクトップ向け画像生成。',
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
    theme: 'Image & Video Generation',
    title: 'Análise do LocalPix: uso grátis significa anúncios, offline após o download',
    seoTitle: 'Análise do LocalPix: grátis com anúncios, Pro à parte',
    intro: 'O LocalPix é um app para iPhone e iPad que, segundo o criador, gera imagens com IA e edita fotos no dispositivo com modelos Stable Diffusion, sem conta. Esta análise se baseia na página da App Store e no site, na política de privacidade e nos termos do criador, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'LocalPix, gerador de imagens para iPhone e iPad que roda no dispositivo após baixar um modelo, com anúncios na versão grátis e Pro pago. Leia antes.',
    twitterDescription: 'LocalPix, gerador de imagens para iPhone e iPad que roda no dispositivo após baixar um modelo, com anúncios na versão grátis e Pro pago. Leia antes.',
    audience: 'Pessoas que querem saber quanto o LocalPix custa, o que sua versão grátis envolve, o que roda no dispositivo segundo a política de privacidade e quais afirmações as fontes deixam em aberto.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do LocalPix',
    targetKeywords: [
      'localpix',
      'análise localpix',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'gerador de imagens IA offline iPhone',
      'localpix pro preço',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**O LocalPix (versão 1.0.2, atualizada em 31 de outubro de 2026) é um gerador de imagens para iPhone e iPad que funciona offline depois de baixar os modelos, mas a versão grátis pede que você assista a anúncios em vídeo e o uso ilimitado exige o Pro pago.** Toda afirmação sobre o processamento no dispositivo e a privacidade é do próprio criador; a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'Dá para usar o LocalPix de graça?',
        answer: 'O download é gratuito. Segundo a política de privacidade e as notas da versão, usar de graça significa assistir a um anúncio curto em vídeo para criar imagens; o Pro, em compra única Lifetime ou plano semanal, remove os anúncios e libera imagens ilimitadas. Na App Store do Brasil a edição Lifetime aparece por R$ 199,90.',
        bullets: [
          'Exige iOS ou iPadOS 18 ou posterior; segundo o criador, recomenda-se um iPhone 12 ou mais recente.',
          'Cada um dos sete modelos de estilo é um download à parte de cerca de 1 GB.',
          'Prompts e imagens ficam no dispositivo, segundo a política de privacidade; ainda assim rodam análises básicas e serviços de anúncios.',
          'As imagens têm 512 × 512, segundo o site.',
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
        label: 'Antes de instalar o LocalPix',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o LocalPix?',
        anchor: 'what-is-localpix',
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
            text: 'O LocalPix é um app para iPhone e iPad que, segundo o criador, gera imagens a partir de texto e reinterpreta suas fotos com modelos Stable Diffusion que rodam no dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um modelo de estilo uma vez, digita um prompt e o celular cria a imagem; depois funciona offline segundo o criador, e a versão grátis mostra anúncios com recompensa.',
          },
        ],
        items: [
          'Manutenção: a versão 1.0.2 saiu em 31 de outubro de 2026, segundo a página da App Store, e o app apareceu pela primeira vez em 23 de setembro de 2026; não há aviso de projeto parado.',
          'Requisitos: iOS e iPadOS 18 ou posterior; iPhone 12 ou mais recente recomendado; modelos de cerca de 1 GB cada.',
          'Custo: download grátis com anúncios com recompensa; o Pro é uma compra Lifetime (R$ 199,90 na App Store do Brasil) ou um plano semanal (R$ 29,90).',
          'Privacidade: sem conta; a política cita análises do Firebase, Google AdMob, RevenueCat e Hugging Face para baixar modelos.',
          'Base: página da App Store, site, política de privacidade e termos, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o LocalPix. As afirmações sobre velocidade, qualidade e privacidade são do criador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o LocalPix',
        content: '**O LocalPix não é livre de anúncios nem totalmente grátis: a versão grátis funciona com anúncios com recompensa e a política de privacidade cita vários serviços externos.**',
        items: [
          'O que o texto da loja não destaca: segundo as [notas da versão](https://apps.apple.com/br/app/localpix-ai-photo-generator/id6805993769), usar de graça significa assistir a um anúncio curto para criar, enquanto a descrição da loja diz que a primeira imagem é grátis; o Pro (Lifetime ou semanal) remove os anúncios.',
          'Limite conhecido: segundo o [site](https://localpix.art/), as imagens têm 512 × 512 e cada um dos sete modelos pesa cerca de 1 GB; o criador recomenda um iPhone 12 ou mais recente.',
          'Cuidado: a [política de privacidade](https://localpix.art/privacy/) diz que prompts e imagens nunca saem do dispositivo, mas também cita Google Firebase, Google AdMob, RevenueCat e a atribuição do Apple Search Ads; o identificador de publicidade só é compartilhado se você permitir o rastreamento.',
          'Licença: segundo os [termos](https://localpix.art/terms/), os modelos estão sob licenças CreativeML Open RAIL com restrições de uso; o app é licenciado pelo EULA padrão da Apple e seu código não é publicado.',
          'Alternativas: [Draw Things](/pt/power-local-llm/draw-things-review) como gerador freemium para Mac e iPhone, [DiffusionBee](/pt/power-local-llm/diffusionbee-review) como app grátis para Mac e [Easy Diffusion](/pt/power-local-llm/easy-diffusion-review) para instalar no desktop.',
          'O que esta página acrescenta: custo, anúncios e fluxo de dados num só lugar, com cada afirmação atribuída.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o LocalPix.',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'O que é o LocalPix?',
        content: [
          '**O LocalPix é um gerador de imagens e editor de fotos com uso offline para iPhone e iPad que, segundo o criador, executa sete modelos de estilo baseados em Stable Diffusion no Apple Neural Engine.** Segundo o site, você descreve uma imagem, escolhe um estilo como Realistic, Anime, Fantasy, Cartoon, Artistic, 2.5D ou Default, e o app a cria; o AI Edit reinterpreta uma foto escolhida, de retoques sutis a uma mudança completa.',
          'A App Store indica um desenvolvedor individual como vendedor, e a página e o site apontam para [localpix.art](https://localpix.art/); não foi encontrado aviso legal nem endereço de empresa, por isso nenhum país de origem é exibido. A [página da App Store](https://apps.apple.com/br/app/localpix-ai-photo-generator/id6805993769) e o site descrevem o mesmo app, e não foi encontrado outro produto com esse nome.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O LocalPix é um download gratuito da App Store para iPhone e iPad; as fontes não mencionam versão para Mac nem Android.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Como obter': '[Página da App Store](https://apps.apple.com/br/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[localpix.art](https://localpix.art/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            'Opção': 'Termos de uso',
            'Como obter': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            'Opção': 'Preços Pro (loja BR)',
            'Como obter': 'Lifetime R$ 199,90, Family R$ 299,90, semanal R$ 29,90',
          },
        ],
        note: 'Versão analisada: 1.0.2, lançada em 31 de outubro de 2026 segundo a consulta à App Store, a atualização mais recente do criador no momento da verificação. O app pesa cerca de 19 MB segundo a página; os modelos são baixados à parte. Os preços vêm da lista de compras no app da App Store do Brasil, lida em 26 de dezembro de 2026; a PromptQuorum não baixou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O site informa um sistema operacional mínimo, dispositivos recomendados e o tamanho de download de cada modelo.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'iOS e iPadOS 18 ou posterior',
          },
          {
            Item: 'Dispositivos recomendados',
            'O que dizem as fontes': 'iPhone 12 (A14) ou mais recente; iPad com chip M',
          },
          {
            Item: 'Modelos de estilo',
            'O que dizem as fontes': 'Sete, de 0.9 a 1.1 GB cada',
          },
          {
            Item: 'Tamanho da imagem',
            'O que dizem as fontes': '512 × 512',
          },
          {
            Item: 'Velocidade (criador)',
            'O que dizem as fontes': 'Cerca de 8 s para 20 passos no iPhone 16 Pro Max',
          },
          {
            Item: 'Rede',
            'O que dizem as fontes': 'Necessária para baixar modelos e comprar',
          },
        ],
        note: 'A velocidade é o número do criador para um dispositivo; a PromptQuorum não mediu nada.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site do criador ou do texto da App Store; nada foi testado.**',
        ],
        items: [
          '**Geração.** Prompts de texto, um prompt aleatório (Surprise Me), estilos predefinidos e controles avançados de passos, guidance scale e seeds fixas.',
          '**Sete modelos.** Default, Realistic, Anime, Fantasy, Cartoon, Artistic e 2.5D, baseados, segundo as perguntas frequentes, em modelos abertos como Stable Diffusion 2.1, Realistic Vision, MeinaMix, DreamShaper, ToonYou, Openjourney e ReV Animated.',
          '**AI Edit (Pro).** Você escolhe uma foto, descreve o resultado e define uma mudança sutil, equilibrada ou completa; a política diz que nenhum dado facial é coletado.',
          '**Galeria.** As imagens são salvas numa galeria do app, com busca por prompt e favoritos.',
          '**Pro.** Segundo a página, o Pro libera imagens ilimitadas, todos os modelos de estilo, estilos predefinidos, AI Edit e controles avançados.',
          '**Verificador de segurança.** Os termos dizem que um verificador embutido reduz, mas não elimina por completo, resultados inesperados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, prompts, fotos, imagens geradas e a galeria ficam no dispositivo, e o app não usa nenhum serviço de IA de terceiros ou na nuvem.** A política, atualizada pela última vez em 29 de outubro de 2026, diz que não há contas.',
          'Ela também lista serviços externos: Google Analytics para Firebase (eventos de uso, modelo do dispositivo, versão do app e país aproximado), Google AdMob para os anúncios com recompensa da versão grátis, RevenueCat para compras, a atribuição do Apple Search Ads e o Hugging Face para baixar modelos, o que revela seu endereço IP. O identificador de publicidade só é compartilhado se você permitir o rastreamento quando o iOS perguntar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do criador, não resultados de auditoria. O código do app não é publicado e a PromptQuorum não inspecionou seu tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone e iPad com iOS 18 ou posterior** que querem um app de texto para imagem que, segundo o criador, funciona offline após baixar um modelo.',
          '**Usuários que aceitam anúncios** no uso grátis ou que pagarão pelo Pro.',
          '**Pessoas que querem imagens no estilo Stable Diffusion** de 512 × 512 sem computador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Afirmações sobre o processamento no dispositivo.** O código não é publicado e a PromptQuorum não observou o tráfego de rede.',
          '**Qualidade e velocidade.** O criador dá um número de velocidade para um celular; a qualidade das imagens não foi avaliada.',
          '**Limites da versão grátis.** A descrição da loja e as notas da versão a descrevem de formas diferentes.',
          '**Longevidade.** O app tem cerca de três meses e é publicado em nome de uma única pessoa.',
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
            App: '[Draw Things](/pt/power-local-llm/draw-things-review)',
            Plataformas: 'Mac, iPhone',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Geração local mais computação em nuvem opcional',
          },
          {
            App: '[DiffusionBee](/pt/power-local-llm/diffusionbee-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'App de desktop do Stable Diffusion sem versão para iPhone',
          },
          {
            App: '[Easy Diffusion](/pt/power-local-llm/easy-diffusion-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / personalizada',
            'Diferença principal': 'Instalador de desktop com uso no navegador',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confira preço, licença e plataformas na página de cada app. Nenhum foi testado contra o LocalPix.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LocalPix funciona offline?',
            a: 'Segundo o criador, sim, depois de um download único do modelo; a rede é necessária para downloads e compras. A PromptQuorum não o testou no modo avião.',
          },
          {
            q: 'O LocalPix mostra anúncios?',
            a: 'Segundo a política de privacidade, a versão grátis mostra vídeos com recompensa do Google AdMob, que os usuários gratuitos assistem para criar imagens, e usuários do Pro não veem anúncios.',
          },
          {
            q: 'Quanto custa o LocalPix Pro?',
            a: 'A App Store do Brasil lista Lifetime por R$ 199,90, uma edição Family Sharing por R$ 299,90 e um plano semanal por R$ 29,90, lidos em 26 de dezembro de 2026. Os preços variam conforme o país.',
          },
          {
            q: 'Quem faz o LocalPix?',
            a: 'A App Store indica um desenvolvedor individual como vendedor. O site não cita empresa, aviso legal nem país.',
          },
          {
            q: 'Qual é a versão mais recente do LocalPix?',
            a: 'A versão 1.0.2, lançada em 31 de outubro de 2026 segundo a [consulta à App Store](https://itunes.apple.com/lookup?id=6805993769). Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O LocalPix é um gerador de imagens jovem para iPhone e iPad que, segundo o criador, cria imagens e edita fotos no dispositivo com sete modelos baixáveis e sem conta. Em contrapartida, o uso grátis depende de anúncios com recompensa, o uso ilimitado exige o Pro, a política cita vários serviços externos de análise, anúncios e compras, as imagens têm 512 × 512, o código é fechado e nenhuma afirmação de velocidade ou privacidade foi testada aqui. Experimente primeiro a versão grátis e leia a política de privacidade antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do LocalPix](https://localpix.art/) — recursos, perguntas frequentes e dados, consultado em 26 de dezembro de 2026.',
          '[Página da App Store](https://apps.apple.com/br/app/localpix-ai-photo-generator/id6805993769) — descrição, notas da versão e compras no app.',
          '[Consulta à App Store](https://itunes.apple.com/lookup?id=6805993769) — versão 1.0.2 e lançamento em 31 de outubro de 2026.',
          '[Política de privacidade](https://localpix.art/privacy/) — atualizada em 29 de outubro de 2026.',
          '[Termos de uso](https://localpix.art/terms/) — licença, condições de assinatura e licenças dos modelos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Draw Things](/pt/power-local-llm/draw-things-review) — um gerador de imagens para Mac e iPhone.',
          '[Análise do DiffusionBee](/pt/power-local-llm/diffusionbee-review) — um app grátis de Stable Diffusion para Mac.',
          '[Análise do Easy Diffusion](/pt/power-local-llm/easy-diffusion-review) — um gerador de imagens de desktop com instalador simples.',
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
    theme: 'Image & Video Generation',
    title: 'مراجعة LocalPix: الاستخدام المجاني يعني مشاهدة إعلانات، ويعمل دون اتصال بعد التنزيل',
    seoTitle: 'مراجعة LocalPix: مجاني بإعلانات والنسخة Pro مدفوعة',
    intro: 'LocalPix تطبيق لأجهزة iPhone وiPad يولّد صور الذكاء الاصطناعي ويحرر الصور على الجهاز بنماذج Stable Diffusion دون حساب، بحسب مطوّره. تعتمد هذه المراجعة على صفحة App Store وعلى موقع المطوّر وسياسة الخصوصية والشروط التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'LocalPix مولّد صور لأجهزة iPhone وiPad يعمل على الجهاز بعد تنزيل النموذج، وتتضمن نسخته المجانية إعلانات، ونسخة Pro مدفوعة. اقرأ هذا قبل التثبيت.',
    twitterDescription: 'LocalPix مولّد صور لأجهزة iPhone وiPad يعمل على الجهاز بعد تنزيل النموذج، وتتضمن نسخته المجانية إعلانات، ونسخة Pro مدفوعة. اقرأ هذا قبل التثبيت.',
    audience: 'من يريد معرفة تكلفة LocalPix، وما تعنيه نسخته المجانية، وما يعمل على الجهاز بحسب سياسة الخصوصية، وما تتركه المصادر مفتوحاً من ادعاءات.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LocalPix',
    targetKeywords: [
      'localpix',
      'مراجعة localpix',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'مولد صور بالذكاء الاصطناعي دون إنترنت iPhone',
      'سعر localpix pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix (الإصدار 1.0.2، حُدّث في 31 أكتوبر 2026) مولّد صور لأجهزة iPhone وiPad يعمل دون اتصال بعد تنزيل نماذجه، لكن نسخته المجانية تطلب مشاهدة إعلانات فيديو، والاستخدام غير المحدود يتطلب النسخة Pro المدفوعة.** كل ما يرد أدناه عن المعالجة على الجهاز والخصوصية هو قول المطوّر نفسه؛ ولم تختبر PromptQuorum التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن استخدام LocalPix مجاناً؟',
        answer: 'التنزيل مجاني. بحسب سياسة الخصوصية وملاحظات الإصدار، يعني الاستخدام المجاني مشاهدة إعلان فيديو قصير لإنشاء الصور؛ أما Pro، بشراء لمرة واحدة (Lifetime) أو خطة أسبوعية، فيزيل الإعلانات ويتيح صوراً غير محدودة. يُدرج App Store الأمريكي إصدار Lifetime بسعر $29.99.',
        bullets: [
          'يتطلب iOS أو iPadOS 18 أو أحدث؛ ويوصي المطوّر بجهاز iPhone 12 أو أحدث.',
          'كل نموذج من نماذج الأنماط السبعة تنزيل منفصل بحجم يقارب 1 GB.',
          'تبقى المطالبات والصور على الجهاز بحسب سياسة الخصوصية؛ ومع ذلك تعمل تحليلات أساسية وخدمات إعلانية.',
          'حجم الصور 512 × 512 بحسب الموقع.',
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
        label: 'قبل تثبيت LocalPix',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو LocalPix؟',
        anchor: 'what-is-localpix',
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
            text: 'LocalPix تطبيق لأجهزة iPhone وiPad يولّد صوراً من النص ويعيد تشكيل صورك بنماذج Stable Diffusion التي تعمل على الجهاز، بحسب مطوّره.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل نموذج نمط مرة واحدة وتكتب مطالبة فينشئ الهاتف الصورة؛ وبعد ذلك يعمل دون اتصال بحسب المطوّر، وتعرض النسخة المجانية إعلانات مكافِئة.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.0.2 في 31 أكتوبر 2026 بحسب صفحة App Store، وظهر التطبيق أول مرة في 23 سبتمبر 2026؛ فلا ينطبق تحذير توقف التحديثات.',
          'المتطلبات: iOS وiPadOS 18 أو أحدث؛ يوصى بـ iPhone 12 أو أحدث؛ نماذج بحجم نحو 1 GB لكل منها.',
          'التكلفة: تنزيل مجاني بإعلانات مكافِئة؛ وPro إما شراء Lifetime ($29.99 في App Store الأمريكي) أو خطة أسبوعية ($4.99).',
          'الخصوصية: بلا حساب؛ وتذكر السياسة تحليلات Firebase وGoogle AdMob وRevenueCat وHugging Face لتنزيل النماذج.',
          'الأساس: صفحة App Store والموقع وسياسة الخصوصية والشروط، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق LocalPix ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو قول المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت LocalPix',
        content: '**LocalPix ليس خالياً من الإعلانات ولا مجانياً بالكامل: النسخة المجانية تعمل بإعلانات مكافِئة، وتذكر سياسة الخصوصية عدة خدمات خارجية.**',
        items: [
          'ما لا يبرزه نص المتجر: بحسب [ملاحظات الإصدار](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769) يعني الاستخدام المجاني مشاهدة إعلان قصير للإنشاء، بينما يقول وصف المتجر إن الصورة الأولى مجانية؛ وPro (Lifetime أو أسبوعي) يزيل الإعلانات.',
          'حد معروف: بحسب [الموقع](https://localpix.art/) حجم الصور 512 × 512 ويقارب حجم كل نموذج من النماذج السبعة 1 GB؛ ويوصي المطوّر بـ iPhone 12 أو أحدث.',
          'تنبيه: تقول [سياسة الخصوصية](https://localpix.art/privacy/) إن المطالبات والصور لا تغادر الجهاز، لكنها تذكر أيضاً Google Firebase وGoogle AdMob وRevenueCat وإسناد Apple Search Ads؛ ولا يُشارَك معرّف الإعلانات إلا إذا سمحت بالتتبع.',
          'الترخيص: بحسب [الشروط](https://localpix.art/terms/) تخضع النماذج لتراخيص CreativeML Open RAIL بقيود استخدام؛ ويُرخَّص التطبيق نفسه باتفاقية EULA القياسية من Apple وشيفرته غير منشورة.',
          'البدائل: [Draw Things](/ar/power-local-llm/draw-things-review) كمولّد مجاني جزئياً لـ Mac وiPhone، و[DiffusionBee](/ar/power-local-llm/diffusionbee-review) كتطبيق Mac مجاني، و[Easy Diffusion](/ar/power-local-llm/easy-diffusion-review) للتثبيت على سطح المكتب.',
          'ما تضيفه هذه الصفحة: التكلفة والإعلانات وتدفق البيانات في مكان واحد، مع نسبة كل قول إلى مصدره.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق LocalPix ولم تختبره.',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'ما هو LocalPix؟',
        content: [
          '**LocalPix مولّد صور ومحرر صور يعمل دون اتصال لأجهزة iPhone وiPad، وينفّذ بحسب مطوّره سبعة نماذج أنماط مبنية على Stable Diffusion على Apple Neural Engine.** بحسب الموقع، تصف صورة وتختار نمطاً مثل Realistic أو Anime أو Fantasy أو Cartoon أو Artistic أو 2.5D أو Default فينشئها التطبيق؛ ويعيد AI Edit تشكيل صورة تختارها، من تحسينات خفيفة إلى تغيير كامل.',
          'يذكر App Store أن البائع مطوّر فرد، وتشير الصفحة والموقع إلى [localpix.art](https://localpix.art/)؛ ولم يُعثر على بيانات قانونية أو عنوان شركة، لذا لا يُعرض بلد المقر. وتصف [صفحة App Store](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769) والموقع التطبيق نفسه، ولم يُعثر على منتج آخر بالاسم ذاته.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل LocalPix مجاناً من App Store لأجهزة iPhone وiPad؛ ولا تذكر المصادر نسخة لـ Mac أو Android.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'طريقة الحصول عليه': '[صفحة App Store](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[localpix.art](https://localpix.art/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            'الخيار': 'شروط الاستخدام',
            'طريقة الحصول عليه': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            'الخيار': 'أسعار Pro (المتجر الأمريكي)',
            'طريقة الحصول عليه': 'Lifetime $29.99 وFamily $44.99 وأسبوعي $4.99',
          },
        ],
        note: 'الإصدار المراجَع: 1.0.2، صدر في 31 أكتوبر 2026 بحسب استعلام App Store، وهو آخر تحديث للمطوّر وقت التحقق. حجم التطبيق نفسه نحو 19 MB بحسب الصفحة، وتُنزَّل النماذج منفصلة. الأسعار من قائمة المشتريات داخل التطبيق في App Store الأمريكي، قُرئت في 26 ديسمبر 2026؛ ولم تنزّل PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يذكر الموقع حداً أدنى لنظام التشغيل وأجهزة موصى بها وحجم تنزيل كل نموذج.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS وiPadOS 18 أو أحدث',
          },
          {
            'البند': 'الأجهزة الموصى بها',
            'ما تقوله المصادر': 'iPhone 12 (A14) أو أحدث؛ iPad بشريحة M',
          },
          {
            'البند': 'نماذج الأنماط',
            'ما تقوله المصادر': 'سبعة، نحو 0.9 إلى 1.1 GB لكل منها',
          },
          {
            'البند': 'حجم الصورة',
            'ما تقوله المصادر': '512 × 512',
          },
          {
            'البند': 'السرعة (المطوّر)',
            'ما تقوله المصادر': 'نحو 8 ثوانٍ لـ 20 خطوة على iPhone 16 Pro Max',
          },
          {
            'البند': 'الشبكة',
            'ما تقوله المصادر': 'مطلوبة لتنزيل النماذج وللشراء',
          },
        ],
        note: 'السرعة رقم المطوّر لجهاز واحد؛ ولم تقِس PromptQuorum شيئاً.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من موقع المطوّر أو نص App Store؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**التوليد.** مطالبات نصية، ومطالبة عشوائية (Surprise Me)، وإعدادات أنماط جاهزة، وضوابط متقدمة للخطوات ومقياس التوجيه والبذور الثابتة.',
          '**سبعة نماذج.** Default وRealistic وAnime وFantasy وCartoon وArtistic و2.5D، المبنية بحسب الأسئلة الشائعة على نماذج مفتوحة مثل Stable Diffusion 2.1 وRealistic Vision وMeinaMix وDreamShaper وToonYou وOpenjourney وReV Animated.',
          '**AI Edit (Pro).** تختار صورة وتصف النتيجة وتحدد تغييراً خفيفاً أو متوازناً أو كاملاً؛ وتقول السياسة إنه لا تُجمع بيانات الوجه.',
          '**المعرض.** تُحفظ الصور في معرض داخل التطبيق قابل للبحث بالمطالبة مع مفضّلات.',
          '**Pro.** بحسب الصفحة يتيح Pro صوراً غير محدودة وكل نماذج الأنماط والإعدادات الجاهزة وAI Edit والضوابط المتقدمة.',
          '**فاحص الأمان.** تقول الشروط إن فاحصاً مدمجاً يقلل المخرجات غير المتوقعة لكنه لا يزيلها كلياً.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، تبقى المطالبات والصور والصور المولَّدة والمعرض على الجهاز، ولا يستخدم التطبيق أي خدمة ذكاء اصطناعي من طرف ثالث أو سحابية.** وتقول السياسة، المحدّثة آخر مرة في 29 أكتوبر 2026، إنه لا توجد حسابات.',
          'لكنها تعدد خدمات خارجية: Google Analytics for Firebase (أحداث الاستخدام وطراز الجهاز وإصدار التطبيق والبلد التقريبي)، وGoogle AdMob للإعلانات المكافِئة في النسخة المجانية، وRevenueCat للمشتريات، وإسناد Apple Search Ads، وHugging Face لتنزيل النماذج مما يكشف عنوان IP الخاص بك. ولا يُشارَك معرّف الإعلانات إلا إذا سمحت بالتتبع عندما يسألك iOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. شيفرة التطبيق غير منشورة، ولم تفحص PromptQuorum حركة الشبكة فيه.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب أجهزة iPhone وiPad بنظام iOS 18 أو أحدث** ممن يريدون تطبيق نص إلى صورة يعمل بحسب المطوّر دون اتصال بعد تنزيل نموذج.',
          '**المستخدمون الذين يقبلون مشاهدة الإعلانات** للاستخدام المجاني أو يدفعون ثمن Pro.',
          '**من يريدون صوراً بأسلوب Stable Diffusion** بحجم 512 × 512 دون حاسوب.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**ادعاءات المعالجة على الجهاز.** الشيفرة غير منشورة ولم تراقب PromptQuorum حركة الشبكة.',
          '**الجودة والسرعة.** يعطي المطوّر رقم سرعة لهاتف واحد؛ ولم تُقيَّم جودة الصور.',
          '**حدود النسخة المجانية.** يصفها وصف المتجر وملاحظات الإصدار بشكلين مختلفين.',
          '**الاستمرارية.** عمر التطبيق نحو ثلاثة أشهر وهو منشور باسم شخص واحد.',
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
            'التطبيق': '[Draw Things](/ar/power-local-llm/draw-things-review)',
            'المنصات': 'Mac وiPhone',
            'السعر / الترخيص': 'مجاني جزئياً / مغلق المصدر',
            'الفرق الرئيسي': 'توليد محلي مع حوسبة سحابية اختيارية',
          },
          {
            'التطبيق': '[DiffusionBee](/ar/power-local-llm/diffusionbee-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'تطبيق Stable Diffusion مكتبي دون نسخة iPhone',
          },
          {
            'التطبيق': '[Easy Diffusion](/ar/power-local-llm/easy-diffusion-review)',
            'المنصات': 'Windows وMac وLinux',
            'السعر / الترخيص': 'مجاني / مخصص',
            'الفرق الرئيسي': 'مثبّت مكتبي يُستخدم عبر المتصفح',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل LocalPix.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل LocalPix دون إنترنت؟',
            a: 'بحسب المطوّر، نعم بعد تنزيل النموذج مرة واحدة؛ وتلزم الشبكة للتنزيل والشراء. ولم تختبره PromptQuorum في وضع الطيران.',
          },
          {
            q: 'هل يعرض LocalPix إعلانات؟',
            a: 'بحسب سياسة الخصوصية، تعرض النسخة المجانية فيديوهات مكافِئة من Google AdMob يشاهدها المستخدمون المجانيون لإنشاء الصور، ولا يرى مستخدمو Pro إعلانات.',
          },
          {
            q: 'كم يكلّف LocalPix Pro؟',
            a: 'يُدرج App Store الأمريكي إصدار Lifetime بسعر $29.99، وإصدار المشاركة العائلية بسعر $44.99، والخطة الأسبوعية بسعر $4.99، قُرئت في 26 ديسمبر 2026. وتختلف الأسعار بحسب البلد.',
          },
          {
            q: 'من يطوّر LocalPix؟',
            a: 'يذكر App Store أن البائع مطوّر فرد. ولا يذكر الموقع شركة ولا بيانات قانونية ولا بلداً.',
          },
          {
            q: 'ما أحدث إصدار من LocalPix؟',
            a: 'الإصدار 1.0.2، صدر في 31 أكتوبر 2026 بحسب [استعلام App Store](https://itunes.apple.com/lookup?id=6805993769). جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'LocalPix مولّد صور جديد نسبياً لأجهزة iPhone وiPad يولّد الصور ويحرر الصور على الجهاز بسبعة نماذج قابلة للتنزيل ودون حساب، بحسب مطوّره. في المقابل يعتمد الاستخدام المجاني على إعلانات مكافِئة، ويتطلب الاستخدام غير المحدود نسخة Pro، وتذكر السياسة عدة خدمات خارجية للتحليلات والإعلانات والمشتريات، وحجم الصور 512 × 512، والشيفرة مغلقة، ولم يُختبر هنا أي من ادعاءات السرعة أو الخصوصية. جرّب النسخة المجانية أولاً واقرأ سياسة الخصوصية قبل الدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع LocalPix](https://localpix.art/) — الميزات والأسئلة الشائعة والمواصفات، قُرئ في 26 ديسمبر 2026.',
          '[صفحة App Store](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769) — الوصف وملاحظات الإصدار والمشتريات داخل التطبيق.',
          '[استعلام App Store](https://itunes.apple.com/lookup?id=6805993769) — الإصدار 1.0.2 وتاريخ الصدور 31 أكتوبر 2026.',
          '[سياسة الخصوصية](https://localpix.art/privacy/) — حُدّثت في 29 أكتوبر 2026.',
          '[شروط الاستخدام](https://localpix.art/terms/) — الترخيص وشروط الاشتراك وتراخيص النماذج.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Draw Things](/ar/power-local-llm/draw-things-review) — مولّد صور لأجهزة Mac وiPhone.',
          '[مراجعة DiffusionBee](/ar/power-local-llm/diffusionbee-review) — تطبيق Stable Diffusion مجاني لـ Mac.',
          '[مراجعة Easy Diffusion](/ar/power-local-llm/easy-diffusion-review) — مولّد صور مكتبي بمثبّت بسيط.',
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
    theme: 'Image & Video Generation',
    title: 'LocalPix 评测：免费使用需看广告，模型下载后可离线',
    seoTitle: 'LocalPix 评测：免费版有广告，Pro 另付费',
    intro: 'LocalPix 是一款面向 iPhone 和 iPad 的应用，据开发者称，它用 Stable Diffusion 模型在设备上生成 AI 图像和编辑照片，无需账号。本评测基于 2026 年 12 月 26 日查阅的 App Store 页面，以及开发者的网站、隐私政策和使用条款；PromptQuorum 未安装或运行该应用。',
    metaDescription: 'LocalPix 是 iPhone 和 iPad 的图像生成应用，下载模型后在设备上运行，免费版含广告，Pro 需付费。安装前请先了解价格和数据流向。',
    twitterDescription: 'LocalPix 是 iPhone 和 iPad 的图像生成应用，下载模型后在设备上运行，免费版含广告，Pro 需付费。安装前请先了解价格和数据流向。',
    audience: '想了解 LocalPix 价格、免费版含义、隐私政策中哪些内容在设备上运行，以及哪些说法尚无法核实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalPix 评测',
    targetKeywords: [
      'localpix',
      'localpix 评测',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      'iPhone 离线 AI 图像生成',
      'localpix pro 价格',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix（1.0.2 版，2026 年 10 月 31 日更新）是一款 iPhone 和 iPad 图像生成应用，下载模型后可离线使用，但免费版需要观看激励视频广告，无限使用则需要付费的 Pro。** 以下关于设备端处理和隐私的说法均来自开发者；PromptQuorum 未测试该应用。',
    quickAnswerTop: {
      zh: {
        question: 'LocalPix 可以免费使用吗？',
        answer: '下载免费。据隐私政策和版本说明，免费使用意味着观看一段简短的视频广告来生成图像；Pro（一次性买断 Lifetime 或周订阅）去除广告并解锁无限图像。美国 App Store 中 Lifetime 标价 $29.99。',
        bullets: [
          '需要 iOS 或 iPadOS 18 及以上；据开发者称，推荐 iPhone 12 或更新机型。',
          '七个风格模型各需单独下载，每个约 1 GB。',
          '据隐私政策，提示词和图像保留在设备上；但基础分析和广告服务仍会运行。',
          '据网站，图像为 512 × 512。',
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
        label: '安装 LocalPix 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'LocalPix 是什么？',
        anchor: 'what-is-localpix',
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
            text: 'LocalPix 是一款 iPhone 和 iPad 应用，据开发者称，它用在设备上运行的 Stable Diffusion 模型从文字生成图像，并重新演绎你的照片。',
          },
          {
            type: 'plain-terms',
            text: '你下载一次风格模型，输入提示词，手机就会生成图像；据开发者称此后可离线使用，免费版会显示激励广告。',
          },
        ],
        items: [
          '维护情况：据 App Store 页面，1.0.2 版于 2026 年 10 月 31 日发布，应用首次上架于 2026 年 9 月 23 日；无需显示停更警告。',
          '运行条件：iOS 和 iPadOS 18 及以上；推荐 iPhone 12 或更新机型；模型各约 1 GB。',
          '费用：免费下载，含激励广告；Pro 为 Lifetime 买断（美国 App Store $29.99）或周订阅（$4.99）。',
          '隐私：无需账号；政策列出了 Firebase 分析、Google AdMob、RevenueCat，以及用于下载模型的 Hugging Face。',
          '依据：App Store 页面、网站、隐私政策和使用条款，2026 年 12 月 26 日查阅，未经实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 LocalPix。下文关于速度、质量和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 LocalPix 之前',
        content: '**LocalPix 既不是无广告，也不是完全免费：免费版依靠激励广告，隐私政策还列出了多个外部服务。**',
        items: [
          '商店文字没有突出的信息：据[版本说明](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769)，免费使用是看一段短广告来生成图像，而商店描述称第一张图免费；Pro（Lifetime 或周订阅）可去除广告。',
          '已知限制：据[网站](https://localpix.art/zh-hans/)，图像为 512 × 512，七个模型各约 1 GB；开发者推荐 iPhone 12 或更新机型。',
          '注意：[隐私政策](https://localpix.art/privacy/)称提示词和图像不会离开设备，但同时列出了 Google Firebase、Google AdMob、RevenueCat 和 Apple Search Ads 归因；只有你允许跟踪时才会共享广告标识符。',
          '许可：据[使用条款](https://localpix.art/terms/)，模型适用带使用限制的 CreativeML Open RAIL 许可；应用本身采用苹果标准 EULA，代码未公开。',
          '替代选择：要 Mac 和 iPhone 的免费增值生成器可看 [Draw Things](/zh/power-local-llm/draw-things-review)，免费的 Mac 应用可看 [DiffusionBee](/zh/power-local-llm/diffusionbee-review)，桌面安装可看 [Easy Diffusion](/zh/power-local-llm/easy-diffusion-review)。',
          '本页的补充：把费用、广告和数据流向集中在一处，每条说法都注明出处。',
        ],
        note: '2026 年 12 月 26 日查阅；PromptQuorum 未安装或测试 LocalPix。',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'LocalPix 是什么？',
        content: [
          '**LocalPix 是一款可离线使用的 iPhone 和 iPad 图像生成与照片编辑应用，据开发者称，它在 Apple Neural Engine 上运行七个基于 Stable Diffusion 的风格模型。** 据网站介绍，你描述一幅图像，选择 Realistic、Anime、Fantasy、Cartoon、Artistic、2.5D 或 Default 等风格，应用就会生成；AI Edit 可重新演绎你选择的照片，从轻微修饰到彻底改造。',
          'App Store 列出的卖家是一位个人开发者，页面和网站指向 [localpix.art](https://localpix.art/zh-hans/)；未找到法定披露页或公司地址，因此不显示总部所在国。[App Store 页面](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769)与网站描述的是同一款应用，未发现同名的其他产品。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**LocalPix 可从 App Store 免费下载，适用于 iPhone 和 iPad；来源中没有 Mac 或 Android 版本。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 页面](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            '选项': '网站',
            '获取方式': '[localpix.art](https://localpix.art/zh-hans/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            '选项': '使用条款',
            '获取方式': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            '选项': 'Pro 价格（美国商店）',
            '获取方式': 'Lifetime $29.99，Family $44.99，周订阅 $4.99',
          },
        ],
        note: '评测版本：1.0.2，据 App Store 查询于 2026 年 10 月 31 日发布，是核查时开发者的最新更新。据页面，应用本体约 19 MB，模型另行下载。价格来自美国 App Store 的内购列表，2026 年 12 月 26 日查阅；PromptQuorum 未下载或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**网站给出了最低操作系统、推荐设备和每个模型的下载大小。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源所述': 'iOS 和 iPadOS 18 及以上',
          },
          {
            '项目': '推荐设备',
            '来源所述': 'iPhone 12（A14）或更新；M 系列芯片 iPad',
          },
          {
            '项目': '风格模型',
            '来源所述': '七个，各约 0.9 至 1.1 GB',
          },
          {
            '项目': '图像尺寸',
            '来源所述': '512 × 512',
          },
          {
            '项目': '速度（开发者）',
            '来源所述': 'iPhone 16 Pro Max 上 20 步约 8 秒',
          },
          {
            '项目': '网络',
            '来源所述': '下载模型和购买时需要',
          },
        ],
        note: '速度是开发者针对一台设备给出的数字；PromptQuorum 未做任何测量。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自开发者的网站或 App Store 文字；均未经测试。**',
        ],
        items: [
          '**生成。** 文字提示词、随机提示词（Surprise Me）、风格预设，以及步数、引导系数和固定种子的高级控制。',
          '**七个模型。** Default、Realistic、Anime、Fantasy、Cartoon、Artistic 和 2.5D，据常见问题基于 Stable Diffusion 2.1、Realistic Vision、MeinaMix、DreamShaper、ToonYou、Openjourney 和 ReV Animated 等开放模型。',
          '**AI Edit（Pro）。** 选择照片、描述结果，并选择轻微、均衡或彻底的改造强度；据政策，不收集面部数据。',
          '**图库。** 图像保存在应用内图库，可按提示词搜索并收藏。',
          '**Pro。** 据页面，Pro 解锁无限图像、全部风格模型、预设、AI Edit 和高级控制。',
          '**安全检查。** 据使用条款，内置检查器可减少但不能完全消除意外输出。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，提示词、照片、生成的图像和图库都保留在设备上，应用不使用任何第三方或云端 AI 服务。** 该政策最近更新于 2026 年 10 月 29 日，称没有账号。',
          '不过政策也列出了外部服务：Google Analytics for Firebase（使用事件、设备型号、应用版本和大致国家）、用于免费版激励广告的 Google AdMob、用于购买的 RevenueCat、Apple Search Ads 归因，以及用于下载模型的 Hugging Face（会暴露你的 IP 地址）。只有在 iOS 询问时你允许跟踪，广告标识符才会共享。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，而非审计结果。应用代码未公开，PromptQuorum 未检查其网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**使用 iOS 18 及以上 iPhone 和 iPad 的人**，想要一款据开发者称下载模型后可离线使用的文生图应用。',
          '**愿意为免费使用观看广告的用户**，或愿意购买 Pro 的用户。',
          '**想不用电脑就生成 Stable Diffusion 风格**、512 × 512 图像的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**设备端处理的说法。** 代码未公开，PromptQuorum 未观察其网络流量。',
          '**质量与速度。** 开发者只给出一台设备的速度，图像质量未评估。',
          '**免费版的限制。** 商店描述和版本说明对免费版的描述不一致。',
          '**持续性。** 应用上架约三个月，以个人名义发布。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Draw Things](/zh/power-local-llm/draw-things-review)',
            '平台': 'Mac、iPhone',
            '价格／许可': '免费增值／闭源',
            '主要区别': '本地生成，另可选云端算力',
          },
          {
            '应用': '[DiffusionBee](/zh/power-local-llm/diffusionbee-review)',
            '平台': 'Mac',
            '价格／许可': '免费／AGPL-3.0',
            '主要区别': '没有 iPhone 版的桌面 Stable Diffusion 应用',
          },
          {
            '应用': '[Easy Diffusion](/zh/power-local-llm/easy-diffusion-review)',
            '平台': 'Windows、Mac、Linux',
            '价格／许可': '免费／自定义',
            '主要区别': '通过浏览器操作的桌面安装程序',
          },
        ],
        note: '竞品信息变化较快，请在各应用页面确认当前价格、许可和平台。以上均未与 LocalPix 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LocalPix 能离线使用吗？',
            a: '据开发者称，下载一次模型后可以；联网用于下载和购买。PromptQuorum 未在飞行模式下测试。',
          },
          {
            q: 'LocalPix 会显示广告吗？',
            a: '据隐私政策，免费版会显示 Google AdMob 的激励视频，免费用户需观看后才能生成图片，Pro 用户看不到广告。',
          },
          {
            q: 'LocalPix Pro 多少钱？',
            a: '美国 App Store 列出 Lifetime 为 $29.99，家庭共享版为 $44.99，周订阅为 $4.99，2026 年 12 月 26 日查阅。各国价格不同。',
          },
          {
            q: 'LocalPix 是谁开发的？',
            a: 'App Store 列出的卖家是一位个人开发者。网站没有提到公司、法定披露页或所在国。',
          },
          {
            q: 'LocalPix 的最新版本是什么？',
            a: '据 [App Store 查询](https://itunes.apple.com/lookup?id=6805993769)，最新版本为 1.0.2，于 2026 年 10 月 31 日发布。2026 年 12 月 26 日核查。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'LocalPix 是一款较新的 iPhone 和 iPad 图像生成应用，据开发者称，它用七个可下载模型在设备上生成图像和编辑照片，无需账号。但免费使用依赖激励广告，无限使用需要 Pro，政策列出了多个分析、广告和购买方面的外部服务，图像为 512 × 512，代码未公开，其速度和隐私方面的说法本文均未测试。请先试用免费版，付费前阅读隐私政策。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[LocalPix 网站](https://localpix.art/zh-hans/) — 功能、常见问题和规格，2026 年 12 月 26 日查阅。',
          '[App Store 页面](https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769) — 说明、版本说明和内购。',
          '[App Store 查询](https://itunes.apple.com/lookup?id=6805993769) — 1.0.2 版及 2026 年 10 月 31 日的发布日期。',
          '[隐私政策](https://localpix.art/privacy/) — 更新于 2026 年 10 月 29 日。',
          '[使用条款](https://localpix.art/terms/) — 许可、订阅条款和模型许可。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Draw Things 评测](/zh/power-local-llm/draw-things-review) — 面向 Mac 和 iPhone 的图像生成应用。',
          '[DiffusionBee 评测](/zh/power-local-llm/diffusionbee-review) — 面向 Mac 的免费 Stable Diffusion 应用。',
          '[Easy Diffusion 评测](/zh/power-local-llm/easy-diffusion-review) — 安装简单的桌面图像生成器。',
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
    theme: 'Image & Video Generation',
    title: 'LocalPix 리뷰: 무료 사용은 광고 시청 필요, 다운로드 후 오프라인 가능',
    seoTitle: 'LocalPix 리뷰: 무료는 광고 포함, Pro는 유료',
    intro: 'LocalPix는 개발자에 따르면 Stable Diffusion 모델로 AI 이미지 생성과 사진 편집을 계정 없이 기기에서 처리하는 iPhone·iPad용 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 정보와 개발자의 웹사이트, 개인정보 처리방침, 이용 약관을 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: '모델 다운로드 후 기기에서 실행되는 iPhone·iPad용 이미지 생성 앱 LocalPix. 무료 버전은 광고가 있고 Pro는 유료입니다. 설치 전에 확인하세요.',
    twitterDescription: '모델 다운로드 후 기기에서 실행되는 iPhone·iPad용 이미지 생성 앱 LocalPix. 무료 버전은 광고가 있고 Pro는 유료입니다. 설치 전에 확인하세요.',
    audience: 'LocalPix의 비용, 무료 버전의 내용, 개인정보 처리방침상 기기에서 실행되는 것, 출처가 확인하지 못한 주장이 궁금한 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LocalPix 리뷰',
    targetKeywords: [
      'localpix',
      'localpix 리뷰',
      'localpix ai photo generator',
      'localpix.art',
      'localpix iphone',
      '오프라인 AI 이미지 생성 iPhone',
      'localpix pro 가격',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
      'Apple Neural Engine',
    ],
    leadAnswerBlock: '**LocalPix(버전 1.0.2, 2026년 10월 31일 업데이트)는 모델을 내려받은 뒤 오프라인으로 쓸 수 있는 iPhone·iPad용 이미지 생성 앱이지만, 무료 버전은 동영상 광고 시청을 요구하고 무제한 사용에는 유료 Pro가 필요합니다.** 아래의 기기 내 처리와 개인정보에 관한 설명은 모두 개발자의 주장이며, PromptQuorum은 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'LocalPix는 무료로 쓸 수 있습니까?',
        answer: '다운로드는 무료입니다. 개인정보 처리방침과 릴리스 노트에 따르면 무료 사용은 짧은 동영상 광고를 보고 이미지를 만드는 방식입니다. 일회성 Lifetime 구매 또는 주간 요금제인 Pro는 광고를 없애고 무제한 이미지를 제공합니다. 한국 App Store에서 Lifetime은 ₩49,000으로 표시됩니다.',
        bullets: [
          'iOS 또는 iPadOS 18 이상이 필요하며, 개발자는 iPhone 12 이상을 권장합니다.',
          '일곱 가지 스타일 모델은 각각 약 1GB의 별도 다운로드입니다.',
          '개인정보 처리방침에 따르면 프롬프트와 이미지는 기기에 남지만, 기본 분석과 광고 서비스는 작동합니다.',
          '웹사이트에 따르면 이미지 크기는 512 × 512입니다.',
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
        label: 'LocalPix 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'LocalPix란?',
        anchor: 'what-is-localpix',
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
            text: 'LocalPix는 개발자에 따르면 기기에서 실행되는 Stable Diffusion 모델로 텍스트에서 이미지를 만들고 사진을 새로 표현하는 iPhone·iPad용 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '스타일 모델을 한 번 내려받고 프롬프트를 입력하면 휴대폰이 이미지를 만듭니다. 개발자에 따르면 이후에는 오프라인으로 쓸 수 있고, 무료 버전에는 보상형 광고가 표시됩니다.',
          },
        ],
        items: [
          '유지보수: App Store 정보상 버전 1.0.2가 2026년 10월 31일에 출시되었고 앱은 2026년 9월 23일에 처음 등장했습니다. 업데이트 중단 경고는 해당되지 않습니다.',
          '요구 사항: iOS·iPadOS 18 이상, iPhone 12 이상 권장, 모델은 각각 약 1GB입니다.',
          '비용: 무료 다운로드에 보상형 광고 포함. Pro는 Lifetime 구매(한국 App Store ₩49,000) 또는 주간 요금제(₩7,700)입니다.',
          '개인정보: 계정 없음. 방침에는 Firebase 분석, Google AdMob, RevenueCat, 모델 다운로드용 Hugging Face가 명시되어 있습니다.',
          '근거: App Store 정보, 웹사이트, 개인정보 처리방침, 이용 약관을 2026년 12월 26일에 확인했으며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 LocalPix를 설치, 실행, 측정하지 않았습니다. 속도, 품질, 개인정보에 관한 아래 설명은 개발자의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LocalPix 설치 전에',
        content: '**LocalPix는 광고가 없지도, 완전히 무료이지도 않습니다. 무료 버전은 보상형 광고로 운영되며 개인정보 처리방침에는 여러 외부 서비스가 나옵니다.**',
        items: [
          '스토어 설명이 앞세우지 않는 점: [릴리스 노트](https://apps.apple.com/kr/app/localpix-ai-photo-generator/id6805993769)에서는 무료 사용이 짧은 광고를 보고 만드는 방식이라고 하는 반면, 스토어 설명에서는 첫 이미지가 무료라고 합니다. Pro(Lifetime 또는 주간)는 광고를 없앱니다.',
          '알려진 제한: [웹사이트](https://localpix.art/ko/)에 따르면 이미지는 512 × 512이고 일곱 모델은 각각 약 1GB입니다. 개발자는 iPhone 12 이상을 권장합니다.',
          '주의: [개인정보 처리방침](https://localpix.art/privacy/)은 프롬프트와 이미지가 기기를 떠나지 않는다고 하면서 Google Firebase, Google AdMob, RevenueCat, Apple Search Ads 어트리뷰션도 밝힙니다. 광고 식별자는 추적을 허용한 경우에만 공유됩니다.',
          '라이선스: [이용 약관](https://localpix.art/terms/)에 따르면 모델은 사용 제한이 있는 CreativeML Open RAIL 라이선스를 따르며, 앱 자체는 Apple 표준 EULA로 제공되고 코드는 공개되어 있지 않습니다.',
          '대안: Mac·iPhone용 프리미엄 생성기는 [Draw Things](/ko/power-local-llm/draw-things-review), 무료 Mac 앱은 [DiffusionBee](/ko/power-local-llm/diffusionbee-review), 데스크톱 설치는 [Easy Diffusion](/ko/power-local-llm/easy-diffusion-review).',
          '이 페이지가 더하는 것: 비용, 광고, 데이터 흐름을 한곳에 모으고 각 설명의 출처를 밝혔습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 LocalPix를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-localpix',
        title: 'LocalPix란?',
        content: [
          '**LocalPix는 개발자에 따르면 Apple Neural Engine에서 Stable Diffusion 기반 스타일 모델 7개를 실행하는, 오프라인 사용이 가능한 iPhone·iPad용 이미지 생성 및 사진 편집 앱입니다.** 웹사이트에 따르면 이미지를 말로 설명하고 Realistic, Anime, Fantasy, Cartoon, Artistic, 2.5D, Default 같은 스타일을 고르면 앱이 이미지를 만듭니다. AI Edit는 고른 사진을 가벼운 보정부터 완전한 변형까지 새로 표현합니다.',
          'App Store의 판매자는 개인 개발자이며, 정보 페이지와 웹사이트는 [localpix.art](https://localpix.art/ko/)를 가리킵니다. 법적 고지나 회사 주소는 찾지 못해 본사 국가는 표시하지 않습니다. [App Store 정보](https://apps.apple.com/kr/app/localpix-ai-photo-generator/id6805993769)와 웹사이트는 같은 앱을 설명하며, 같은 이름의 다른 제품은 찾지 못했습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**LocalPix는 iPhone·iPad용으로 App Store에서 무료로 내려받습니다. 출처에는 Mac이나 Android 버전이 없습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store 정보](https://apps.apple.com/kr/app/localpix-ai-photo-generator/id6805993769)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[localpix.art](https://localpix.art/ko/)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[localpix.art/privacy](https://localpix.art/privacy/)',
          },
          {
            '항목': '이용 약관',
            '입수 방법': '[localpix.art/terms](https://localpix.art/terms/)',
          },
          {
            '항목': 'Pro 가격(한국 스토어)',
            '입수 방법': 'Lifetime ₩49,000, Family ₩77,000, 주간 ₩7,700',
          },
        ],
        note: '검토한 버전: 1.0.2. App Store 조회에 따르면 2026년 10월 31일에 출시되었으며 확인 시점의 개발자 최신 업데이트입니다. 정보 페이지상 앱 자체는 약 19MB이고 모델은 별도로 내려받습니다. 가격은 2026년 12월 26일에 확인한 한국 App Store의 앱 내 구입 목록 기준이며, PromptQuorum은 앱을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**웹사이트에는 최소 운영체제, 권장 기기, 모델별 다운로드 크기가 나와 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iOS·iPadOS 18 이상',
          },
          {
            '항목': '권장 기기',
            '출처의 설명': 'iPhone 12(A14) 이상, M 칩 iPad',
          },
          {
            '항목': '스타일 모델',
            '출처의 설명': '7개, 각각 약 0.9~1.1GB',
          },
          {
            '항목': '이미지 크기',
            '출처의 설명': '512 × 512',
          },
          {
            '항목': '속도(개발자)',
            '출처의 설명': 'iPhone 16 Pro Max에서 20단계 약 8초',
          },
          {
            '항목': '네트워크',
            '출처의 설명': '모델 다운로드와 구매 시 필요',
          },
        ],
        note: '속도는 개발자가 한 기기에 대해 제시한 수치이며, PromptQuorum은 아무것도 측정하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 개발자의 웹사이트 또는 App Store 설명에서 가져왔으며 테스트하지 않았습니다.**',
        ],
        items: [
          '**생성.** 텍스트 프롬프트, 무작위 프롬프트(Surprise Me), 스타일 프리셋, 단계 수·가이던스 스케일·고정 시드 같은 고급 설정을 제공합니다.',
          '**일곱 모델.** Default, Realistic, Anime, Fantasy, Cartoon, Artistic, 2.5D이며, FAQ에 따르면 Stable Diffusion 2.1, Realistic Vision, MeinaMix, DreamShaper, ToonYou, Openjourney, ReV Animated 등 공개 모델을 기반으로 합니다.',
          '**AI Edit(Pro).** 사진을 고르고 결과를 설명한 뒤 약한 변경, 균형 잡힌 변경, 완전한 재구성 중에서 고릅니다. 방침에 따르면 얼굴 데이터는 수집하지 않습니다.',
          '**갤러리.** 이미지는 앱 내 갤러리에 저장되며 프롬프트로 검색하고 즐겨찾기를 할 수 있습니다.',
          '**Pro.** 정보 페이지에 따르면 무제한 이미지, 모든 스타일 모델, 프리셋, AI Edit, 고급 설정을 제공합니다.',
          '**안전 검사기.** 약관에 따르면 내장 검사기가 예상치 못한 결과를 줄이지만 완전히 없애지는 못합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 프롬프트, 사진, 생성된 이미지, 갤러리는 기기에 남으며 앱은 제3자 또는 클라우드 AI 서비스를 사용하지 않습니다.** 2026년 10월 29일에 갱신된 방침은 계정이 없다고 밝힙니다.',
          '다만 외부 서비스도 나열합니다. Google Analytics for Firebase(사용 이벤트, 기기 모델, 앱 버전, 대략적인 국가), 무료 버전의 보상형 광고용 Google AdMob, 구매 관리용 RevenueCat, Apple Search Ads 어트리뷰션, 모델 다운로드용 Hugging Face(IP 주소가 노출됨)입니다. 광고 식별자는 iOS가 물을 때 추적을 허용한 경우에만 공유됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 설명이며 감사 결과가 아닙니다. 앱 코드는 공개되어 있지 않고 PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iOS 18 이상의 iPhone·iPad 사용자**로, 개발자에 따르면 모델 다운로드 후 오프라인으로 쓸 수 있는 텍스트 투 이미지 앱을 원하는 분.',
          '**무료 사용을 위해 광고 시청을 받아들이거나** Pro에 비용을 낼 분.',
          '**컴퓨터 없이 Stable Diffusion 스타일의** 512 × 512 이미지를 만들고 싶은 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**기기 내 처리 주장.** 코드가 공개되어 있지 않고 PromptQuorum은 네트워크 트래픽을 관찰하지 않았습니다.',
          '**품질과 속도.** 개발자는 한 기기의 속도만 제시했으며 이미지 품질은 평가하지 않았습니다.',
          '**무료 버전의 제한.** 스토어 설명과 릴리스 노트가 무료 버전을 다르게 설명합니다.',
          '**지속성.** 출시 약 3개월이며 개인 명의로 게시되어 있습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Draw Things](/ko/power-local-llm/draw-things-review)',
            '플랫폼': 'Mac, iPhone',
            '가격/라이선스': '프리미엄/비공개 소스',
            '핵심 차이': '로컬 생성에 선택형 클라우드 연산 추가',
          },
          {
            '앱': '[DiffusionBee](/ko/power-local-llm/diffusionbee-review)',
            '플랫폼': 'Mac',
            '가격/라이선스': '무료/AGPL-3.0',
            '핵심 차이': 'iPhone 버전이 없는 데스크톱 Stable Diffusion 앱',
          },
          {
            '앱': '[Easy Diffusion](/ko/power-local-llm/easy-diffusion-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격/라이선스': '무료/맞춤',
            '핵심 차이': '브라우저로 쓰는 데스크톱 설치 프로그램',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱의 목록에서 현재 가격, 라이선스, 플랫폼을 확인하십시오. 어느 것도 LocalPix와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LocalPix는 인터넷 없이 작동합니까?',
            a: '개발자에 따르면 모델을 한 번 내려받은 뒤에는 가능합니다. 네트워크는 다운로드와 구매에만 필요합니다. PromptQuorum은 비행기 모드에서 테스트하지 않았습니다.',
          },
          {
            q: 'LocalPix에 광고가 있습니까?',
            a: '개인정보 처리방침에 따르면 무료 버전에서는 Google AdMob의 보상형 동영상이 표시되며, 무료 사용자는 이미지를 만들기 위해 이를 시청합니다. Pro 사용자는 광고를 보지 않습니다.',
          },
          {
            q: 'LocalPix Pro는 얼마입니까?',
            a: '한국 App Store에서는 Lifetime이 ₩49,000, 가족 공유 버전이 ₩77,000, 주간 요금제가 ₩7,700으로 표시됩니다(2026년 12월 26일 확인). 가격은 국가마다 다릅니다.',
          },
          {
            q: 'LocalPix는 누가 만듭니까?',
            a: 'App Store의 판매자는 개인 개발자입니다. 웹사이트에는 회사, 법적 고지, 국가가 나와 있지 않습니다.',
          },
          {
            q: 'LocalPix의 최신 버전은 무엇입니까?',
            a: '[App Store 조회](https://itunes.apple.com/lookup?id=6805993769)에 따르면 버전 1.0.2이며 2026년 10월 31일에 출시되었습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'LocalPix는 개발자에 따르면 다운로드하는 일곱 모델로 기기에서 이미지를 만들고 사진을 편집하는, 계정이 필요 없는 신생 iPhone·iPad 앱입니다. 반면 무료 사용은 보상형 광고에 의존하고, 무제한 사용에는 Pro가 필요하며, 방침에는 분석·광고·구매 관련 외부 서비스가 여럿 나오고, 이미지는 512 × 512이며, 코드는 비공개이고, 속도와 개인정보 주장은 여기서 테스트하지 않았습니다. 먼저 무료 버전을 써 보고, 결제하기 전에 개인정보 처리방침을 읽으십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[LocalPix 웹사이트](https://localpix.art/ko/) — 기능, FAQ, 사양. 2026년 12월 26일 확인.',
          '[App Store 정보](https://apps.apple.com/kr/app/localpix-ai-photo-generator/id6805993769) — 설명, 릴리스 노트, 앱 내 구입.',
          '[App Store 조회](https://itunes.apple.com/lookup?id=6805993769) — 버전 1.0.2와 2026년 10월 31일 출시.',
          '[개인정보 처리방침](https://localpix.art/privacy/) — 2026년 10월 29일 갱신.',
          '[이용 약관](https://localpix.art/terms/) — 라이선스, 구독 조건, 모델 라이선스.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Draw Things 리뷰](/ko/power-local-llm/draw-things-review) — Mac과 iPhone용 이미지 생성 앱.',
          '[DiffusionBee 리뷰](/ko/power-local-llm/diffusionbee-review) — Mac용 무료 Stable Diffusion 앱.',
          '[Easy Diffusion 리뷰](/ko/power-local-llm/easy-diffusion-review) — 설치가 간단한 데스크톱 이미지 생성기.',
        ],
      },
    },
  },
}
