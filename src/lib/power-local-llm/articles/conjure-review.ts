// Conjure Review: size, RAM and age rating before you install (FeatureAppPost)
// Slug: conjure-review
// Companion to: draw-things-review, sdai-review, diffusionbear-review
// Sources (all read 2026-12-26, no hands-on testing): conjure.photos (home, privacy.html; /terms and /support return 404), the App Store listing
// (id6758950579: size, age rating, languages, compatibility, version history, developer replies) and the iTunes lookup API
// (version 2.1.0, currentVersionReleaseDate 2026-10-22). Maker: Pixel Management; no address or country in any source -> no HQ flag.
// Free app, no currency figures, so no currency localisation. conjure.photos has no robots.txt (404). No pictures (owner rule 2026-12-26).
// geo-translation: APPLIED (8 locales). ja/ko local example: the store lists Japanese and Korean among its interface languages (FAQ).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://conjure.photos',
    nugget: {
      angle: 'size, memory and age rating',
      fact: 'The App Store page lists a 2.5 GB download, iOS or iPadOS 18.6 or later and an 18+ age rating, which the website does not lead with.',
      sourceUrl: 'https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Image & Video Generation',
    title: 'Conjure Review: Size, RAM and Age Rating Before You Install',
    seoTitle: 'Conjure Review: 2.5 GB, 6 GB RAM and an 18+ Rating',
    intro: 'Conjure is a free iPhone and iPad app that, per its maker, generates images with Stable Diffusion XL on the device and needs no account. This review reflects its website, privacy policy and App Store listing read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Conjure, per its maker, makes local AI images on iPhone and iPad with no cloud. The App Store lists 2.5 GB, iOS 18.6 and 18+. Requirements and privacy.',
    twitterDescription: 'Conjure, per its maker, makes local AI images on iPhone and iPad with no cloud. The App Store lists 2.5 GB, iOS 18.6 and 18+. Requirements and privacy.',
    audience: 'iPhone and iPad owners who want to know whether Conjure can generate images offline, which devices it needs, what the App Store page adds to the website, and which claims remain unchecked.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Conjure review',
    targetKeywords: [
      'conjure review',
      'conjure offline ai images',
      'conjure.photos',
      'conjure iphone image generator',
      'conjure app 18+',
      'offline ai image generator iphone',
      'conjure stable diffusion ios',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure (version 2.1.0, listed on the App Store as updated on 22 October 2026) is a free iPhone and iPad app that, per its maker, runs Stable Diffusion XL on the device.** The App Store page adds three facts the website does not lead with: a 2.5 GB download, iOS or iPadOS 18.6 or later and an 18+ age rating.',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run Conjure?',
        answer: 'Per the maker, an iPhone 13 Pro or newer, or an iPad Pro or iPad Air with an M1 chip or newer, with at least 6 GB of memory and iOS or iPadOS 18.6. The App Store page lists a 2.5 GB download and an 18+ age rating.',
        bullets: [
          'The App Store price is Free; the listing shows no in-app purchase line.',
          'Per its privacy policy, Conjure collects no data and goes online only to download a custom model from an address you enter.',
          'The maker says an image takes under 15 seconds on iPhone 15 Pro and newer; PromptQuorum did not time it.',
          'The website describes iPhone and iPad; Mac and Apple Vision appear only as compatibility lines on the App Store page.',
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
        label: 'Before You Install Conjure',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Conjure?',
        anchor: 'what-is-conjure',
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
            text: 'Conjure is a free iPhone and iPad app that, according to its maker, creates images from text prompts and restyles photos using Stable Diffusion XL on the device.',
          },
          {
            type: 'plain-terms',
            text: 'You install one 2.5 GB app, type a prompt and the image is made on your phone’s own chip, with no account, according to the maker.',
          },
        ],
        items: [
          'Maintenance: the App Store lists version 2.1.0 as updated on 22 October 2026, 65 days before this check, so no stale-project warning applies yet.',
          'Model: DreamShaper XL Lightning, a Stable Diffusion XL model converted for Core ML, per the website.',
          'Limits: it needs 6 GB of memory and an iPhone 13 Pro or newer; the store page shows an 18+ age rating.',
          'Maker: Pixel Management; no address or country is stated, so the directory shows no headquarters flag.',
          'Basis: website, privacy policy and App Store listing read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or timed Conjure. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Conjure',
        content: '**Check the 2.5 GB size, the 6 GB memory floor and the 18+ rating first, because the website mentions only the devices.**',
        items: [
          'What the website does not lead with: the [App Store page](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) lists a 2.5 GB download, iOS or iPadOS 18.6 or later and an 18+ age rating; the [website](https://conjure.photos) names devices and the OS version but neither size nor rating.',
          'Known limit: an earlier store review said the app had no content filter, and the developer replied that on-device prompt and image filtering was added; the version 2.1.0 notes say the filter was improved so fewer prompts are blocked by mistake. PromptQuorum did not test the filter.',
          'Be careful: per the [privacy policy](https://conjure.photos/privacy.html), the only network request is the download of a custom model you choose to add, and that file comes from whoever hosts it. A developer reply on the listing speaks of using Conjure “while it is free”, so a price may follow.',
          'Alternatives: [Draw Things](/power-local-llm/draw-things-review) for Mac, iPhone and iPad, [SDAI](/power-local-llm/sdai-review) for iOS and Android, or [DiffusionBear](/power-local-llm/diffusionbear-review) on a Mac.',
          'What this page adds: the store facts, the privacy policy and the unchecked claims in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Conjure.',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'What Is Conjure?',
        content: [
          '**Conjure is an iPhone and iPad app from Pixel Management that, per the website, generates images from text with a Stable Diffusion XL model on Apple’s Neural Engine.** The website names DreamShaper XL Lightning, a distilled SDXL model that makes 1024×1024 images, converted to Core ML with 4.77-bit mixed-bit palettization.',
          'The App Store text adds a photo style-transfer mode with seven presets and four intensity levels. The 2.1.0 release notes call it Restyle, while the store text still names it the AI Photo Editor, and the store text says it is not built for removing objects or keeping exact faces. The website also lists a built-in gallery with metadata and bring-your-own Stable Diffusion models. No source code repository is linked on the website.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Conjure is downloaded from the App Store; the website links there.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone and iPad',
            'How to get it': '[Conjure on the App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            Option: 'Website',
            'How to get it': '[conjure.photos](https://conjure.photos)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            Option: 'Maker contact',
            'How to get it': 'conjure@pixel.management',
          },
        ],
        note: 'Version reviewed: 2.1.0, updated on 22 October 2026 per the App Store (iTunes lookup), the latest upstream update when checked on 26 December 2026. The listing price is Free and its size 2.5 GB. PromptQuorum did not download or run the app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The maker names iPhone 13 Pro or newer and 6 GB of memory as the floor; the store adds the OS version and size.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone',
            'What the sources say': '13 Pro and newer (website)',
          },
          {
            Item: 'iPad',
            'What the sources say': 'Pro with M1+ or Air with M1+ (website)',
          },
          {
            Item: 'Memory',
            'What the sources say': 'At least 6 GB (website, store text)',
          },
          {
            Item: 'System',
            'What the sources say': 'iOS or iPadOS 18.6 or later (store)',
          },
          {
            Item: 'Download size',
            'What the sources say': '2.5 GB (store)',
          },
          {
            Item: 'Speed',
            'What the sources say': 'Under 15 s on iPhone 15 Pro+ (maker)',
          },
          {
            Item: 'Mac / Vision',
            'What the sources say': 'Listed; “Not verified for macOS” (store)',
          },
          {
            Item: 'Languages',
            'What the sources say': 'English plus 11, incl. Japanese and Korean (store)',
          },
        ],
        note: 'The speed figure is the maker’s; no timing was done here.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or the store text; none has been tested.**',
        ],
        items: [
          '**Text to image.** Prompts become images with an SDXL model on the Neural Engine, with no account, per the maker.',
          '**Photo restyle.** Seven style presets, custom prompts and four intensity levels, per the store text.',
          '**Custom models.** The website says you can bring your own Stable Diffusion models; the privacy policy says that download is the only network request.',
          '**Controls.** The store text lists inference steps, guidance scale and several schedulers.',
          '**Gallery.** Creations are saved locally with metadata and can be exported to Photos, per the website.',
          '**Safety filter.** The developer says prompt and image filtering runs on the device; this was not tested.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, Conjure collects no data, has no analytics or crash reporting, and keeps prompts and images on the device.** The policy says the only network request is the download of a custom model from a web address you enter, and that no third-party SDKs are used.',
          'The policy gives no company address, country or effective date beyond “December 2026”, and the contact is an email address.',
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
          '**iPhone 15 Pro and iPad Pro owners** who want to try text-to-image without an account.',
          '**Privacy-minded users** who want prompts kept off servers and accept the maker’s statements.',
          '**Users of recent hardware** with at least 6 GB of memory and room for a 2.5 GB app.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Image quality and speed.** The under-15-seconds figure is the maker’s; no images were generated.',
          '**Content filtering.** The filter exists per the developer; its strength was not tested.',
          '**Privacy claims.** No network traffic was inspected.',
          '**Price plans.** The listing says Free; whether that stays so is unknown.',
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
            Platforms: 'Mac, iPhone, iPad',
            'Price / license': 'Free / closed source',
            'Key difference': 'Many model families; optional cloud mode',
          },
          {
            App: '[SDAI](/power-local-llm/sdai-review)',
            Platforms: 'iOS, Android',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'On-device, own server or hosted APIs',
          },
          {
            App: '[DiffusionBear](/power-local-llm/diffusionbear-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Mac-only studio on MLX, offline after download',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Conjure.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Conjure free?',
            a: 'The App Store lists the price as Free. A developer reply on the listing speaks of using Conjure “while it is free”, so check the price before you rely on it.',
          },
          {
            q: 'Does Conjure work offline?',
            a: 'Per the maker, yes: after install it needs no network, and the privacy policy names the custom-model download as the only network request. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'Which devices run Conjure?',
            a: 'The website names iPhone 13 Pro and newer, iPad Pro with M1 or newer and iPad Air with M1 or newer, with 6 GB of memory and iOS or iPadOS 18.6.',
          },
          {
            q: 'Is the app available in Japanese or Korean?',
            a: 'The App Store listing names English plus Dutch, French, German, Italian, Japanese, Korean, Polish, Portuguese, Russian, Simplified Chinese and Spanish as languages.',
          },
          {
            q: 'Is there a Mac version?',
            a: 'Not a separate one that PromptQuorum could verify. The App Store page lists Mac compatibility with an Apple M1 chip and macOS 15.6, but marks it “Designed for iPad. Not verified for macOS”.',
          },
          {
            q: 'What is the latest version of Conjure?',
            a: 'The App Store lists version 2.1.0, updated on 22 October 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Conjure is a young, free iPhone and iPad image app that, per its maker, makes SDXL images on the device without an account. Against that, it needs a 2.5 GB download, 6 GB of memory and iOS 18.6, carries an 18+ age rating, has no stated company address and its speed, privacy and filter claims were not tested here. Read the store page first; then try it on a recent iPhone with non-sensitive prompts.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Conjure website](https://conjure.photos) — product summary, FAQ and requirements, checked 26 December 2026.',
          '[Conjure on the App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — size, age rating, languages, version history and developer replies.',
          '[Conjure privacy policy](https://conjure.photos/privacy.html) — data and network statements.',
          '[App Store lookup for Conjure](https://itunes.apple.com/lookup?id=6758950579) — version 2.1.0 and its release date of 22 October 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Draw Things Review](/power-local-llm/draw-things-review) — local image generation on Mac, iPhone and iPad with an optional cloud mode.',
          '[SDAI Review](/power-local-llm/sdai-review) — an open-source image app for iOS and Android.',
          '[DiffusionBear Review](/power-local-llm/diffusionbear-review) — a free image studio for Apple silicon Macs.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Conjure Review: Size, RAM and Age Rating Before You Install',
      description: 'Conjure review: free iPhone and iPad image app that runs Stable Diffusion XL on the device. Requirements, App Store facts, privacy and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/conjure-review',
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
        audienceType: 'People evaluating an offline AI image generator for iPhone and iPad',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Conjure',
          url: 'https://conjure.photos',
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'iOS, iPadOS',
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
        '@id': 'https://www.promptquorum.com/power-local-llm/conjure-review',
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
          name: 'Conjure Review',
          item: 'https://www.promptquorum.com/power-local-llm/conjure-review',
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
    title: 'Conjure-Rezension: Größe, RAM und Altersfreigabe vor der Installation',
    seoTitle: 'Conjure-Rezension: 2,5 GB, 6 GB RAM, ab 18 Jahren',
    intro: 'Conjure ist eine kostenlose iPhone- und iPad-App, die laut Hersteller Bilder mit Stable Diffusion XL direkt auf dem Gerät erzeugt und kein Konto verlangt. Dieser Beitrag beruht auf Website, Datenschutzerklärung und App-Store-Eintrag, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Conjure erzeugt laut Hersteller lokale KI-Bilder auf iPhone und iPad ohne Cloud. Der App Store nennt 2,5 GB, iOS 18.6, ab 18. Anforderungen, Datenschutz.',
    twitterDescription: 'Conjure erzeugt laut Hersteller lokale KI-Bilder auf iPhone und iPad ohne Cloud. Der App Store nennt 2,5 GB, iOS 18.6, ab 18. Anforderungen, Datenschutz.',
    audience: 'iPhone- und iPad-Besitzer, die wissen möchten, ob Conjure Bilder offline erzeugen kann, welche Geräte nötig sind, was der App-Store-Eintrag zusätzlich zur Website verrät und welche Angaben ungeprüft bleiben.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Conjure-Rezension',
    targetKeywords: [
      'Conjure Rezension',
      'Conjure Erfahrungen',
      'Conjure Offline AI Images',
      'conjure.photos',
      'Conjure iPhone Bildgenerator',
      'Conjure App ab 18',
      'Offline KI-Bildgenerator iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure (Version 2.1.0, im App Store am 22. Oktober 2026 aktualisiert) ist eine kostenlose iPhone- und iPad-App, die laut Hersteller Stable Diffusion XL auf dem Gerät ausführt.** Der App-Store-Eintrag nennt drei Angaben, die die Website nicht hervorhebt: 2,5 GB Download, iOS oder iPadOS 18.6 oder neuer und eine Altersfreigabe ab 18.',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um Conjure auszuführen?',
        answer: 'Laut Hersteller ein iPhone 13 Pro oder neuer oder ein iPad Pro bzw. iPad Air mit M1-Chip oder neuer, mindestens 6 GB Arbeitsspeicher und iOS oder iPadOS 18.6. Der App-Store-Eintrag nennt 2,5 GB Download und eine Altersfreigabe ab 18.',
        bullets: [
          'Der App-Store-Preis lautet „Gratis“; der Eintrag zeigt keine Zeile zu In-App-Käufen.',
          'Laut Datenschutzerklärung erhebt Conjure keine Daten und geht nur online, um ein eigenes Modell von einer von Ihnen eingegebenen Adresse zu laden.',
          'Der Hersteller nennt unter 15 Sekunden pro Bild auf dem iPhone 15 Pro und neuer; PromptQuorum hat das nicht gemessen.',
          'Die Website beschreibt iPhone und iPad; Mac und Apple Vision erscheinen nur als Kompatibilitätszeilen im App Store.',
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
        label: 'Vor der Installation von Conjure',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Conjure?',
        anchor: 'what-is-conjure',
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
            text: 'Conjure ist eine kostenlose iPhone- und iPad-App, die laut Hersteller Bilder aus Texteingaben erzeugt und Fotos umgestaltet, mit Stable Diffusion XL auf dem Gerät.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine 2,5 GB große App, geben einen Text ein, und das Bild entsteht laut Hersteller ohne Konto auf dem Chip Ihres Telefons.',
          },
        ],
        items: [
          'Pflege: Der App Store nennt Version 2.1.0 mit Update am 22. Oktober 2026, 65 Tage vor dieser Prüfung; eine Warnung vor einem verwaisten Projekt gilt daher noch nicht.',
          'Modell: DreamShaper XL Lightning, ein für Core ML umgewandeltes Stable-Diffusion-XL-Modell, laut Website.',
          'Grenzen: Nötig sind 6 GB Arbeitsspeicher und ein iPhone 13 Pro oder neuer; der Store zeigt eine Freigabe ab 18.',
          'Hersteller: Pixel Management; Anschrift und Land sind nicht angegeben, daher zeigt das Verzeichnis keine Sitzflagge.',
          'Grundlage: Website, Datenschutzerklärung und App-Store-Eintrag, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Conjure weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Qualität und Datenschutz stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Conjure',
        content: '**Prüfen Sie zuerst die 2,5 GB Größe, die 6 GB Speichergrenze und die Freigabe ab 18, denn die Website nennt nur die Geräte.**',
        items: [
          'Was die Website nicht hervorhebt: Der [App-Store-Eintrag](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) nennt 2,5 GB Download, iOS oder iPadOS 18.6 oder neuer und eine Altersfreigabe ab 18; die [Website](https://conjure.photos) nennt Geräte und Systemversion, aber weder Größe noch Freigabe.',
          'Bekannte Grenze: Eine frühere Store-Bewertung bemängelte einen fehlenden Inhaltsfilter; der Entwickler antwortete, ein Filter für Eingaben und Bilder auf dem Gerät sei ergänzt worden. Laut Notizen zu Version 2.1.0 wurde er verbessert, damit weniger Eingaben fälschlich blockiert werden. PromptQuorum hat den Filter nicht getestet.',
          'Vorsicht: Laut [Datenschutzerklärung](https://conjure.photos/privacy.html) ist der Download eines selbst gewählten Modells die einzige Netzwerkanfrage; diese Datei stammt von deren Anbieter. Eine Entwicklerantwort im Eintrag spricht davon, Conjure zu nutzen, „solange es kostenlos ist“; ein Preis könnte also folgen.',
          'Alternativen: [Draw Things](/de/power-local-llm/draw-things-review) für Mac, iPhone und iPad, [SDAI](/de/power-local-llm/sdai-review) für iOS und Android oder [DiffusionBear](/de/power-local-llm/diffusionbear-review) auf dem Mac.',
          'Was diese Seite ergänzt: Store-Angaben, Datenschutzerklärung und ungeprüfte Aussagen an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Conjure weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'Was ist Conjure?',
        content: [
          '**Conjure ist eine iPhone- und iPad-App von Pixel Management, die laut Website Bilder aus Text mit einem Stable-Diffusion-XL-Modell auf der Neural Engine von Apple erzeugt.** Die Website nennt DreamShaper XL Lightning, ein destilliertes SDXL-Modell für 1024×1024-Bilder, für Core ML umgewandelt mit 4,77-Bit-Mixed-Bit-Palettisierung.',
          'Der App-Store-Text ergänzt einen Modus zur Stilübertragung auf Fotos mit sieben Voreinstellungen und vier Intensitätsstufen. Die Notizen zu 2.1.0 nennen ihn Restyle, der Store-Text noch AI Photo Editor; laut Store-Text ist er nicht zum Entfernen von Objekten oder zum Erhalt exakter Gesichter gedacht. Die Website nennt außerdem eine Galerie mit Metadaten und eigene Stable-Diffusion-Modelle. Auf der Website ist kein Quellcode-Repository verlinkt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Conjure laden Sie aus dem App Store; die Website verweist dorthin.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'iPhone und iPad',
            Bezugsquelle: '[Conjure im App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[conjure.photos](https://conjure.photos)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsquelle: '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            Option: 'Kontakt des Herstellers',
            Bezugsquelle: 'conjure@pixel.management',
          },
        ],
        note: 'Geprüfte Version: 2.1.0, laut App Store (iTunes-Abfrage) am 22. Oktober 2026 aktualisiert; das war das jüngste Upstream-Update am 26. Dezember 2026. Der Eintrag nennt den Preis Gratis und 2,5 GB Größe. PromptQuorum hat die App weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Der Hersteller nennt iPhone 13 Pro oder neuer und 6 GB Speicher als Untergrenze; der Store ergänzt Systemversion und Größe.**',
        ],
        columns: [
          'Punkt',
          'Angabe der Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone',
            'Angabe der Quellen': '13 Pro und neuer (Website)',
          },
          {
            Punkt: 'iPad',
            'Angabe der Quellen': 'Pro mit M1+ oder Air mit M1+ (Website)',
          },
          {
            Punkt: 'Speicher',
            'Angabe der Quellen': 'Mindestens 6 GB (Website, Store)',
          },
          {
            Punkt: 'System',
            'Angabe der Quellen': 'iOS/iPadOS 18.6 oder neuer (Store)',
          },
          {
            Punkt: 'Downloadgröße',
            'Angabe der Quellen': '2,5 GB (Store)',
          },
          {
            Punkt: 'Tempo',
            'Angabe der Quellen': 'Unter 15 s ab iPhone 15 Pro (Hersteller)',
          },
          {
            Punkt: 'Mac / Vision',
            'Angabe der Quellen': 'Gelistet; „nicht für macOS geprüft“ (Store)',
          },
          {
            Punkt: 'Sprachen',
            'Angabe der Quellen': 'Englisch plus 11, auch Japanisch, Koreanisch (Store)',
          },
        ],
        note: 'Die Tempoangabe stammt vom Hersteller; eigene Messungen gab es nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von der Website oder dem Store-Text; keiner wurde getestet.**',
        ],
        items: [
          '**Text zu Bild.** Eingaben werden laut Hersteller ohne Konto mit einem SDXL-Modell auf der Neural Engine zu Bildern.',
          '**Foto umgestalten.** Sieben Stilvorgaben, eigene Eingaben und vier Intensitätsstufen, laut Store-Text.',
          '**Eigene Modelle.** Laut Website lassen sich eigene Stable-Diffusion-Modelle laden; laut Datenschutzerklärung ist dieser Download die einzige Netzwerkanfrage.',
          '**Einstellungen.** Der Store-Text nennt Inferenzschritte, Guidance-Skala und mehrere Scheduler.',
          '**Galerie.** Werke werden laut Website lokal mit Metadaten gespeichert und lassen sich nach Fotos exportieren.',
          '**Sicherheitsfilter.** Laut Entwickler läuft die Filterung von Eingaben und Bildern auf dem Gerät; ungetestet.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung erhebt Conjure keine Daten, nutzt keine Analyse- oder Absturzberichte und behält Eingaben und Bilder auf dem Gerät.** Die Erklärung nennt als einzige Netzwerkanfrage den Download eines eigenen Modells von einer eingegebenen Webadresse und nennt keine SDKs von Drittanbietern.',
          'Die Erklärung nennt keine Firmenanschrift und kein Land, nur „Dezember 2026“ als Datum; Kontakt ist eine E-Mail-Adresse.',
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
          '**Besitzer eines iPhone 15 Pro oder iPad Pro**, die Text-zu-Bild ohne Konto ausprobieren möchten.',
          '**Datenschutzbewusste Nutzer**, die Eingaben nicht auf Servern wollen und den Angaben des Herstellers folgen.',
          '**Nutzer aktueller Geräte** mit mindestens 6 GB Speicher und Platz für eine 2,5-GB-App.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Bildqualität und Tempo.** Die Angabe unter 15 Sekunden stammt vom Hersteller; es wurden keine Bilder erzeugt.',
          '**Inhaltsfilter.** Den Filter gibt es laut Entwickler; seine Wirksamkeit wurde nicht geprüft.',
          '**Datenschutzaussagen.** Der Netzwerkverkehr wurde nicht untersucht.',
          '**Preismodelle.** Der Eintrag nennt Gratis; ob das so bleibt, ist unbekannt.',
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
            Plattformen: 'Mac, iPhone, iPad',
            'Preis / Lizenz': 'Gratis / Closed Source',
            Hauptunterschied: 'Viele Modellfamilien; optionale Cloud',
          },
          {
            App: '[SDAI](/de/power-local-llm/sdai-review)',
            Plattformen: 'iOS, Android',
            'Preis / Lizenz': 'Gratis / AGPL-3.0',
            Hauptunterschied: 'Auf dem Gerät, eigener Server oder APIs',
          },
          {
            App: '[DiffusionBear](/de/power-local-llm/diffusionbear-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Gratis / MIT',
            Hauptunterschied: 'Mac-Studio auf MLX, offline nach Download',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag. Keine App wurde gegen Conjure getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Conjure kostenlos?',
            a: 'Der App Store nennt den Preis Gratis. Eine Entwicklerantwort im Eintrag spricht davon, Conjure zu nutzen, „solange es kostenlos ist“; prüfen Sie den Preis also, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Funktioniert Conjure offline?',
            a: 'Laut Hersteller ja: Nach der Installation braucht es kein Netz, und die Datenschutzerklärung nennt den Download eigener Modelle als einzige Netzwerkanfrage. PromptQuorum hat es nicht im Flugmodus getestet.',
          },
          {
            q: 'Welche Geräte führen Conjure aus?',
            a: 'Die Website nennt iPhone 13 Pro und neuer, iPad Pro mit M1 oder neuer und iPad Air mit M1 oder neuer, mit 6 GB Speicher und iOS oder iPadOS 18.6.',
          },
          {
            q: 'Gibt es die App auf Japanisch oder Koreanisch?',
            a: 'Der App-Store-Eintrag nennt Englisch sowie Niederländisch, Französisch, Deutsch, Italienisch, Japanisch, Koreanisch, Polnisch, Portugiesisch, Russisch, Vereinfachtes Chinesisch und Spanisch als Sprachen.',
          },
          {
            q: 'Gibt es eine Mac-Version?',
            a: 'Keine eigene, die PromptQuorum bestätigen konnte. Der App Store nennt Mac-Kompatibilität mit Apple-M1-Chip und macOS 15.6, markiert sie aber mit „Für iPad entwickelt. Nicht für macOS geprüft“.',
          },
          {
            q: 'Welche Version von Conjure ist aktuell?',
            a: 'Der App Store nennt Version 2.1.0, aktualisiert am 22. Oktober 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Conjure ist eine junge, kostenlose Bild-App für iPhone und iPad, die laut Hersteller SDXL-Bilder auf dem Gerät ohne Konto erzeugt. Dagegen stehen 2,5 GB Download, 6 GB Speicher und iOS 18.6, eine Freigabe ab 18, keine genannte Firmenanschrift und Aussagen zu Tempo, Datenschutz und Filter, die hier nicht getestet wurden. Lesen Sie zuerst den Store-Eintrag und probieren Sie die App dann auf einem aktuellen iPhone mit unkritischen Eingaben aus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Conjure-Website](https://conjure.photos) — Produktbeschreibung, FAQ und Anforderungen, geprüft am 26. Dezember 2026.',
          '[Conjure im App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — Größe, Altersfreigabe, Sprachen, Versionsverlauf und Entwicklerantworten.',
          '[Conjure-Datenschutzerklärung](https://conjure.photos/privacy.html) — Aussagen zu Daten und Netzwerk.',
          '[App-Store-Abfrage zu Conjure](https://itunes.apple.com/lookup?id=6758950579) — Version 2.1.0 und Veröffentlichungsdatum 22. Oktober 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Draw Things Rezension](/de/power-local-llm/draw-things-review) — lokale Bilderzeugung auf Mac, iPhone und iPad mit optionaler Cloud.',
          '[SDAI Rezension](/de/power-local-llm/sdai-review) — eine Open-Source-Bild-App für iOS und Android.',
          '[DiffusionBear Rezension](/de/power-local-llm/diffusionbear-review) — ein kostenloses Bildstudio für Macs mit Apple Silicon.',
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
    title: 'Reseña de Conjure: tamaño, RAM y clasificación por edad antes de instalar',
    seoTitle: 'Reseña de Conjure: 2.5 GB, 6 GB de RAM y edad 18+',
    intro: 'Conjure es una app gratuita para iPhone y iPad que, según su desarrollador, genera imágenes con Stable Diffusion XL en el propio dispositivo y no pide cuenta. Esta reseña se basa en su web, su política de privacidad y su ficha de App Store, leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Según su desarrollador, Conjure crea imágenes con IA local en iPhone y iPad sin nube. App Store indica 2.5 GB, iOS 18.6 y 18+. Requisitos y privacidad.',
    twitterDescription: 'Según su desarrollador, Conjure crea imágenes con IA local en iPhone y iPad sin nube. App Store indica 2.5 GB, iOS 18.6 y 18+. Requisitos y privacidad.',
    audience: 'Quienes tienen iPhone o iPad y quieren saber si Conjure puede generar imágenes sin conexión, qué dispositivos necesita, qué añade la ficha de App Store a la web y qué afirmaciones siguen sin comprobarse.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Conjure',
    targetKeywords: [
      'reseña Conjure',
      'Conjure Offline AI Images',
      'conjure.photos',
      'Conjure generador de imágenes iPhone',
      'Conjure app 18+',
      'generador de imágenes IA sin conexión iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure (versión 2.1.0, actualizada según App Store el 22 de octubre de 2026) es una app gratuita para iPhone y iPad que, según su desarrollador, ejecuta Stable Diffusion XL en el dispositivo.** La ficha de App Store añade tres datos que la web no destaca: una descarga de 2.5 GB, iOS o iPadOS 18.6 o superior y una clasificación por edad 18+.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para ejecutar Conjure?',
        answer: 'Según el desarrollador, un iPhone 13 Pro o posterior, o un iPad Pro o iPad Air con chip M1 o posterior, con al menos 6 GB de memoria y iOS o iPadOS 18.6. La ficha de App Store indica una descarga de 2.5 GB y una clasificación 18+.',
        bullets: [
          'El precio en App Store es Gratis; la ficha no muestra ninguna línea de compras dentro de la app.',
          'Según su política de privacidad, Conjure no recopila datos y solo se conecta para descargar un modelo propio desde una dirección que tú introduces.',
          'El desarrollador dice que una imagen tarda menos de 15 segundos en iPhone 15 Pro o posterior; PromptQuorum no lo midió.',
          'La web describe iPhone y iPad; Mac y Apple Vision aparecen solo como líneas de compatibilidad en App Store.',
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
        label: 'Antes de instalar Conjure',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Conjure?',
        anchor: 'what-is-conjure',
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
            text: 'Conjure es una app gratuita para iPhone y iPad que, según su desarrollador, crea imágenes a partir de texto y transforma fotos con Stable Diffusion XL en el dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una app de 2.5 GB, escribes un texto y la imagen se crea en el chip de tu teléfono, sin cuenta, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: App Store indica la versión 2.1.0 actualizada el 22 de octubre de 2026, 65 días antes de esta comprobación, así que todavía no se aplica el aviso de proyecto abandonado.',
          'Modelo: DreamShaper XL Lightning, un modelo Stable Diffusion XL convertido a Core ML, según la web.',
          'Límites: exige 6 GB de memoria y un iPhone 13 Pro o posterior; la ficha muestra clasificación 18+.',
          'Desarrollador: Pixel Management; no indica dirección ni país, así que el directorio no muestra bandera de sede.',
          'Base: web, política de privacidad y ficha de App Store leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni cronometrado Conjure. Las afirmaciones sobre velocidad, calidad y privacidad son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Conjure',
        content: '**Comprueba primero los 2.5 GB, el mínimo de 6 GB de memoria y la clasificación 18+, porque la web solo menciona los dispositivos.**',
        items: [
          'Lo que la web no destaca: la [ficha de App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) indica 2.5 GB de descarga, iOS o iPadOS 18.6 o superior y clasificación 18+; la [web](https://conjure.photos) cita dispositivos y versión del sistema, pero ni el tamaño ni la clasificación.',
          'Límite conocido: una reseña anterior en la tienda decía que la app no tenía filtro de contenido, y el desarrollador respondió que se añadió filtrado de peticiones e imágenes en el dispositivo; las notas de la versión 2.1.0 dicen que se mejoró para bloquear menos peticiones por error. PromptQuorum no probó el filtro.',
          'Cuidado: según la [política de privacidad](https://conjure.photos/privacy.html), la única petición de red es la descarga de un modelo propio que decides añadir, y ese archivo viene de quien lo aloje. Una respuesta del desarrollador en la ficha habla de usar Conjure «mientras es gratis», así que podría llegar un precio.',
          'Alternativas: [Draw Things](/es/power-local-llm/draw-things-review) para Mac, iPhone y iPad, [SDAI](/es/power-local-llm/sdai-review) para iOS y Android, o [DiffusionBear](/es/power-local-llm/diffusionbear-review) en Mac.',
          'Lo que añade esta página: datos de la tienda, política de privacidad y puntos sin comprobar en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Conjure.',
      },
      overview: {
        id: 'what-is-conjure',
        title: '¿Qué es Conjure?',
        content: [
          '**Conjure es una app para iPhone y iPad de Pixel Management que, según la web, genera imágenes a partir de texto con un modelo Stable Diffusion XL en el Neural Engine de Apple.** La web nombra DreamShaper XL Lightning, un modelo SDXL destilado que crea imágenes de 1024×1024, convertido a Core ML con paletización de bits mixtos de 4.77 bits.',
          'El texto de App Store añade un modo de transferencia de estilo para fotos, con siete ajustes y cuatro niveles de intensidad. Las notas de la 2.1.0 lo llaman Restyle, mientras que el texto de la tienda aún lo llama AI Photo Editor; según ese texto, no sirve para quitar objetos ni conservar rostros exactos. La web también cita una galería con metadatos y modelos Stable Diffusion propios. La web no enlaza ningún repositorio de código fuente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Conjure se descarga de App Store; la web enlaza allí.**',
        ],
        columns: [
          'Opción',
          'Dónde conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone y iPad',
            'Dónde conseguirla': '[Conjure en App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            'Opción': 'Sitio web',
            'Dónde conseguirla': '[conjure.photos](https://conjure.photos)',
          },
          {
            'Opción': 'Privacidad',
            'Dónde conseguirla': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            'Opción': 'Contacto del desarrollador',
            'Dónde conseguirla': 'conjure@pixel.management',
          },
        ],
        note: 'Versión revisada: 2.1.0, actualizada el 22 de octubre de 2026 según App Store (consulta iTunes), la última actualización en origen el 26 de diciembre de 2026. La ficha indica precio Gratis y 2.5 GB. PromptQuorum no descargó ni ejecutó la app.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**El desarrollador fija iPhone 13 Pro o posterior y 6 GB de memoria como mínimo; la tienda añade la versión del sistema y el tamaño.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone',
            'Qué dicen las fuentes': '13 Pro o posterior (web)',
          },
          {
            Elemento: 'iPad',
            'Qué dicen las fuentes': 'Pro con M1+ o Air con M1+ (web)',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': 'Al menos 6 GB (web, tienda)',
          },
          {
            Elemento: 'Sistema',
            'Qué dicen las fuentes': 'iOS/iPadOS 18.6 o superior (tienda)',
          },
          {
            Elemento: 'Tamaño',
            'Qué dicen las fuentes': '2.5 GB (tienda)',
          },
          {
            Elemento: 'Velocidad',
            'Qué dicen las fuentes': '< 15 s desde iPhone 15 Pro (desarrollador)',
          },
          {
            Elemento: 'Mac / Vision',
            'Qué dicen las fuentes': 'Listado; «no verificado para macOS» (tienda)',
          },
          {
            Elemento: 'Idiomas',
            'Qué dicen las fuentes': 'Inglés y 11 más, con japonés y coreano (tienda)',
          },
        ],
        note: 'La velocidad es la que indica el desarrollador; aquí no se midió nada.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web o del texto de la tienda; nada se ha probado.**',
        ],
        items: [
          '**Texto a imagen.** Las peticiones se convierten en imágenes con un modelo SDXL en el Neural Engine, sin cuenta, según el desarrollador.',
          '**Transformar fotos.** Siete estilos, peticiones propias y cuatro niveles de intensidad, según el texto de la tienda.',
          '**Modelos propios.** La web dice que puedes traer tus modelos Stable Diffusion; la política dice que esa descarga es la única petición de red.',
          '**Ajustes.** El texto de la tienda cita pasos de inferencia, escala de guía y varios planificadores.',
          '**Galería.** Las creaciones se guardan en local con metadatos y se pueden exportar a Fotos, según la web.',
          '**Filtro de seguridad.** Según el desarrollador, el filtrado de peticiones e imágenes se ejecuta en el dispositivo; sin probar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, Conjure no recopila datos, no usa analítica ni informes de fallos y mantiene peticiones e imágenes en el dispositivo.** La política dice que la única petición de red es la descarga de un modelo propio desde una dirección web que introduces y que no usa SDK de terceros.',
          'La política no da dirección de empresa ni país, solo «diciembre de 2026» como fecha, y el contacto es un correo electrónico.',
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
          '**Quienes tienen un iPhone 15 Pro o un iPad Pro** y quieren probar texto a imagen sin cuenta.',
          '**Usuarios atentos a la privacidad** que no quieren sus peticiones en servidores y aceptan lo que dice el desarrollador.',
          '**Usuarios de dispositivos recientes** con al menos 6 GB de memoria y espacio para una app de 2.5 GB.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** La cifra de menos de 15 segundos es del desarrollador; no se generó ninguna imagen.',
          '**Filtrado de contenido.** El filtro existe según el desarrollador; no se probó su eficacia.',
          '**Privacidad.** No se inspeccionó el tráfico de red.',
          '**Precios.** La ficha dice Gratis; no se sabe si seguirá así.',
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
            Plataformas: 'Mac, iPhone, iPad',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'Muchas familias de modelos; nube opcional',
          },
          {
            App: '[SDAI](/es/power-local-llm/sdai-review)',
            Plataformas: 'iOS, Android',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'En el dispositivo, servidor propio o API',
          },
          {
            App: '[DiffusionBear](/es/power-local-llm/diffusionbear-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Estudio para Mac sobre MLX, sin conexión tras la descarga',
          },
        ],
        note: 'Los datos de los competidores cambian a menudo; confirma precio, licencia y plataformas en su ficha. Ninguno se probó frente a Conjure.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Conjure?',
            a: 'App Store indica el precio Gratis. Una respuesta del desarrollador en la ficha habla de usar Conjure «mientras es gratis»; comprueba el precio antes de depender de ella.',
          },
          {
            q: '¿Funciona Conjure sin conexión?',
            a: 'Según el desarrollador, sí: tras la instalación no necesita red, y la política de privacidad cita la descarga de un modelo propio como única petición de red. PromptQuorum no la probó en modo avión.',
          },
          {
            q: '¿Qué dispositivos ejecutan Conjure?',
            a: 'La web cita iPhone 13 Pro o posterior, iPad Pro con M1 o posterior e iPad Air con M1 o posterior, con 6 GB de memoria e iOS o iPadOS 18.6.',
          },
          {
            q: '¿Está la app en español?',
            a: 'La ficha de App Store cita inglés, neerlandés, francés, alemán, italiano, japonés, coreano, polaco, portugués, ruso, chino simplificado y español como idiomas.',
          },
          {
            q: '¿Hay versión para Mac?',
            a: 'Ninguna propia que PromptQuorum pudiera comprobar. App Store indica compatibilidad con Mac con chip Apple M1 y macOS 15.6, pero la marca como «Diseñada para iPad. No verificada para macOS».',
          },
          {
            q: '¿Cuál es la última versión de Conjure?',
            a: 'App Store indica la versión 2.1.0, actualizada el 22 de octubre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Conjure es una app de imágenes joven y gratuita para iPhone y iPad que, según su desarrollador, crea imágenes SDXL en el dispositivo sin cuenta. En contra: una descarga de 2.5 GB, 6 GB de memoria e iOS 18.6, clasificación 18+, ninguna dirección de empresa y afirmaciones de velocidad, privacidad y filtro que aquí no se probaron. Lee primero la ficha de la tienda y luego pruébala en un iPhone reciente con peticiones sin importancia.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Conjure](https://conjure.photos) — resumen del producto, FAQ y requisitos, consultados el 26 de diciembre de 2026.',
          '[Conjure en App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — tamaño, clasificación por edad, idiomas, historial de versiones y respuestas del desarrollador.',
          '[Política de privacidad de Conjure](https://conjure.photos/privacy.html) — afirmaciones sobre datos y red.',
          '[Consulta de App Store sobre Conjure](https://itunes.apple.com/lookup?id=6758950579) — versión 2.1.0 y su fecha de publicación, 22 de octubre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Draw Things](/es/power-local-llm/draw-things-review) — generación local de imágenes en Mac, iPhone y iPad con nube opcional.',
          '[Reseña de SDAI](/es/power-local-llm/sdai-review) — una app de imágenes de código abierto para iOS y Android.',
          '[Reseña de DiffusionBear](/es/power-local-llm/diffusionbear-review) — un estudio de imágenes gratuito para Mac con Apple silicon.',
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
    title: 'Avis sur Conjure : taille, RAM et classification d’âge avant d’installer',
    seoTitle: 'Avis Conjure : 2.5 GB, 6 GB de RAM, classé 18+ ans',
    intro: 'Conjure est une application gratuite pour iPhone et iPad qui, selon son éditeur, génère des images avec Stable Diffusion XL directement sur l’appareil, sans compte. Cet avis s’appuie sur son site, sa politique de confidentialité et sa fiche App Store, consultés le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Selon son éditeur, Conjure crée des images IA locales sur iPhone et iPad sans cloud. L’App Store indique 2.5 GB, iOS 18.6, 18+. Prérequis et vie privée.',
    twitterDescription: 'Selon son éditeur, Conjure crée des images IA locales sur iPhone et iPad sans cloud. L’App Store indique 2.5 GB, iOS 18.6, 18+. Prérequis et vie privée.',
    audience: 'Les propriétaires d’iPhone et d’iPad qui veulent savoir si Conjure peut générer des images hors ligne, quels appareils il exige, ce que la fiche App Store ajoute au site et quelles affirmations restent non vérifiées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Conjure',
    targetKeywords: [
      'avis Conjure',
      'Conjure Offline AI Images',
      'conjure.photos',
      'Conjure générateur d’images iPhone',
      'Conjure app 18+',
      'générateur d’images IA hors ligne iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure (version 2.1.0, indiquée sur l’App Store comme mise à jour le 22 octobre 2026) est une application gratuite pour iPhone et iPad qui, selon son éditeur, exécute Stable Diffusion XL sur l’appareil.** La fiche App Store ajoute trois éléments que le site ne met pas en avant : un téléchargement de 2.5 GB, iOS ou iPadOS 18.6 ou plus récent et une classification d’âge 18+.',
    quickAnswerTop: {
      fr: {
        question: 'De quoi ai-je besoin pour utiliser Conjure ?',
        answer: 'Selon l’éditeur, d’un iPhone 13 Pro ou plus récent, ou d’un iPad Pro ou iPad Air avec puce M1 ou plus récente, d’au moins 6 GB de mémoire et d’iOS ou iPadOS 18.6. La fiche App Store indique un téléchargement de 2.5 GB et une classification 18+.',
        bullets: [
          'Le prix affiché sur l’App Store est « Gratuit » ; la fiche ne montre aucune ligne d’achats intégrés.',
          'Selon sa politique de confidentialité, Conjure ne collecte aucune donnée et ne se connecte que pour télécharger un modèle personnalisé depuis une adresse que vous saisissez.',
          'L’éditeur annonce moins de 15 secondes par image sur iPhone 15 Pro et plus récent ; PromptQuorum ne l’a pas mesuré.',
          'Le site décrit l’iPhone et l’iPad ; Mac et Apple Vision n’apparaissent que comme lignes de compatibilité sur l’App Store.',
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
        label: 'Avant d’installer Conjure',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Conjure ?',
        anchor: 'what-is-conjure',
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
            text: 'Conjure est une application gratuite pour iPhone et iPad qui, selon son éditeur, crée des images à partir de texte et transforme des photos avec Stable Diffusion XL sur l’appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une application de 2.5 GB, saisissez un texte et l’image est créée par la puce de votre téléphone, sans compte, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : l’App Store indique la version 2.1.0 mise à jour le 22 octobre 2026, 65 jours avant cette vérification ; aucun avertissement de projet délaissé ne s’applique encore.',
          'Modèle : DreamShaper XL Lightning, un modèle Stable Diffusion XL converti pour Core ML, selon le site.',
          'Limites : il faut 6 GB de mémoire et un iPhone 13 Pro ou plus récent ; la fiche affiche une classification 18+.',
          'Éditeur : Pixel Management ; aucune adresse ni aucun pays n’est indiqué, donc l’annuaire n’affiche pas de drapeau de siège.',
          'Base : site, politique de confidentialité et fiche App Store consultés le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni chronométré Conjure. Les déclarations sur la vitesse, la qualité et la confidentialité sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Conjure',
        content: '**Vérifiez d’abord la taille de 2.5 GB, le seuil de 6 GB de mémoire et la classification 18+, car le site ne mentionne que les appareils.**',
        items: [
          'Ce que le site ne met pas en avant : la [fiche App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) indique 2.5 GB de téléchargement, iOS ou iPadOS 18.6 ou plus récent et une classification 18+ ; le [site](https://conjure.photos) cite les appareils et la version du système, mais ni la taille ni la classification.',
          'Limite connue : un avis antérieur sur le store reprochait l’absence de filtre de contenu, et le développeur a répondu qu’un filtrage des requêtes et des images sur l’appareil avait été ajouté ; les notes de la version 2.1.0 disent qu’il a été amélioré pour bloquer moins de requêtes par erreur. PromptQuorum n’a pas testé le filtre.',
          'Prudence : selon la [politique de confidentialité](https://conjure.photos/privacy.html), la seule requête réseau est le téléchargement d’un modèle personnalisé que vous choisissez d’ajouter, et ce fichier vient de son hébergeur. Une réponse du développeur sur la fiche parle d’utiliser Conjure « tant qu’il est gratuit » ; un prix pourrait donc suivre.',
          'Alternatives : [Draw Things](/fr/power-local-llm/draw-things-review) pour Mac, iPhone et iPad, [SDAI](/fr/power-local-llm/sdai-review) pour iOS et Android, ou [DiffusionBear](/fr/power-local-llm/diffusionbear-review) sur Mac.',
          'Ce que cette page apporte : les données du store, la politique de confidentialité et les points non vérifiés au même endroit.',
        ],
        note: 'Consulté le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Conjure.',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'Qu’est-ce que Conjure ?',
        content: [
          '**Conjure est une application pour iPhone et iPad de Pixel Management qui, selon le site, génère des images à partir de texte avec un modèle Stable Diffusion XL sur le Neural Engine d’Apple.** Le site nomme DreamShaper XL Lightning, un modèle SDXL distillé qui produit des images de 1024×1024, converti pour Core ML avec une palettisation à bits mixtes de 4.77 bits.',
          'Le texte de l’App Store ajoute un mode de transfert de style pour les photos, avec sept préréglages et quatre niveaux d’intensité. Les notes de la version 2.1.0 l’appellent Restyle, alors que le texte du store le nomme encore AI Photo Editor ; selon ce texte, il n’est pas conçu pour retirer des objets ni conserver des visages exacts. Le site mentionne aussi une galerie avec métadonnées et vos propres modèles Stable Diffusion. Aucun dépôt de code source n’est lié sur le site.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Conjure se télécharge sur l’App Store ; le site y renvoie.**',
        ],
        columns: [
          'Option',
          'Où l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone et iPad',
            'Où l’obtenir': '[Conjure sur l’App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            Option: 'Site web',
            'Où l’obtenir': '[conjure.photos](https://conjure.photos)',
          },
          {
            Option: 'Confidentialité',
            'Où l’obtenir': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            Option: 'Contact de l’éditeur',
            'Où l’obtenir': 'conjure@pixel.management',
          },
        ],
        note: 'Version examinée : 2.1.0, mise à jour le 22 octobre 2026 selon l’App Store (requête iTunes), dernière mise à jour en amont à la date de vérification, le 26 décembre 2026. La fiche indique le prix Gratuit et 2.5 GB. PromptQuorum n’a ni téléchargé ni exécuté l’application.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**L’éditeur cite l’iPhone 13 Pro ou plus récent et 6 GB de mémoire comme seuil ; le store ajoute la version du système et la taille.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone',
            'Ce que disent les sources': '13 Pro et plus récent (site)',
          },
          {
            'Élément': 'iPad',
            'Ce que disent les sources': 'Pro M1+ ou Air M1+ (site)',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Au moins 6 GB (site, store)',
          },
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS/iPadOS 18.6 ou plus (store)',
          },
          {
            'Élément': 'Taille',
            'Ce que disent les sources': '2.5 GB (store)',
          },
          {
            'Élément': 'Vitesse',
            'Ce que disent les sources': '< 15 s dès iPhone 15 Pro (éditeur)',
          },
          {
            'Élément': 'Mac / Vision',
            'Ce que disent les sources': 'Listé ; « non vérifié pour macOS » (store)',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': 'Anglais + 11, dont japonais, coréen (store)',
          },
        ],
        note: 'La vitesse est celle annoncée par l’éditeur ; aucune mesure n’a été faite ici.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou du texte du store ; aucun n’a été testé.**',
        ],
        items: [
          '**Texte vers image.** Les requêtes deviennent des images avec un modèle SDXL sur le Neural Engine, sans compte, selon l’éditeur.',
          '**Transformation de photo.** Sept préréglages de style, requêtes libres et quatre niveaux d’intensité, selon le texte du store.',
          '**Modèles personnalisés.** Le site dit que vous pouvez ajouter vos modèles Stable Diffusion ; la politique indique que ce téléchargement est la seule requête réseau.',
          '**Réglages.** Le texte du store cite les étapes d’inférence, l’échelle de guidage et plusieurs planificateurs.',
          '**Galerie.** Les créations sont enregistrées en local avec leurs métadonnées et exportables vers Photos, selon le site.',
          '**Filtre de sécurité.** Selon le développeur, le filtrage des requêtes et des images s’exécute sur l’appareil ; non testé.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, Conjure ne collecte aucune donnée, n’a ni analyse ni rapport de plantage, et garde requêtes et images sur l’appareil.** La politique indique que la seule requête réseau est le téléchargement d’un modèle personnalisé depuis une adresse web que vous saisissez, et qu’aucun SDK tiers n’est utilisé.',
          'La politique ne donne ni adresse d’entreprise ni pays, seulement « décembre 2026 » comme date, et le contact est une adresse e-mail.',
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
          '**Les possesseurs d’un iPhone 15 Pro ou d’un iPad Pro** qui veulent essayer le texte vers image sans compte.',
          '**Les utilisateurs soucieux de confidentialité** qui veulent garder leurs requêtes hors des serveurs et acceptent les déclarations de l’éditeur.',
          '**Les utilisateurs d’appareils récents** avec au moins 6 GB de mémoire et de la place pour une application de 2.5 GB.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Le chiffre de moins de 15 secondes est celui de l’éditeur ; aucune image n’a été générée.',
          '**Filtrage de contenu.** Le filtre existe selon le développeur ; son efficacité n’a pas été testée.',
          '**Confidentialité.** Le trafic réseau n’a pas été inspecté.',
          '**Tarification.** La fiche indique Gratuit ; rien ne dit que cela durera.',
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
            App: '[Draw Things](/fr/power-local-llm/draw-things-review)',
            Plateformes: 'Mac, iPhone, iPad',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence clé': 'Nombreuses familles de modèles ; cloud optionnel',
          },
          {
            App: '[SDAI](/fr/power-local-llm/sdai-review)',
            Plateformes: 'iOS, Android',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Sur l’appareil, serveur perso ou API',
          },
          {
            App: '[DiffusionBear](/fr/power-local-llm/diffusionbear-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Studio Mac sur MLX, hors ligne après téléchargement',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes sur leur fiche. Aucune n’a été testée face à Conjure.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Conjure est-elle gratuite ?',
            a: 'L’App Store indique le prix Gratuit. Une réponse du développeur sur la fiche parle d’utiliser Conjure « tant qu’il est gratuit » ; vérifiez donc le prix avant de vous y fier.',
          },
          {
            q: 'Conjure fonctionne-t-elle hors ligne ?',
            a: 'Selon l’éditeur, oui : après l’installation, elle n’a pas besoin du réseau, et la politique de confidentialité cite le téléchargement d’un modèle personnalisé comme seule requête réseau. PromptQuorum ne l’a pas testée en mode avion.',
          },
          {
            q: 'Quels appareils font fonctionner Conjure ?',
            a: 'Le site cite l’iPhone 13 Pro et plus récent, l’iPad Pro avec M1 ou plus récent et l’iPad Air avec M1 ou plus récent, avec 6 GB de mémoire et iOS ou iPadOS 18.6.',
          },
          {
            q: 'L’application existe-t-elle en français ?',
            a: 'La fiche App Store cite l’anglais, le néerlandais, le français, l’allemand, l’italien, le japonais, le coréen, le polonais, le portugais, le russe, le chinois simplifié et l’espagnol comme langues.',
          },
          {
            q: 'Existe-t-il une version Mac ?',
            a: 'Pas de version distincte que PromptQuorum ait pu vérifier. L’App Store indique une compatibilité Mac avec puce Apple M1 et macOS 15.6, mais la marque « Conçue pour iPad. Non vérifiée pour macOS ».',
          },
          {
            q: 'Quelle est la dernière version de Conjure ?',
            a: 'L’App Store indique la version 2.1.0, mise à jour le 22 octobre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Conjure est une application d’images gratuite et récente pour iPhone et iPad qui, selon son éditeur, crée des images SDXL sur l’appareil sans compte. En face : un téléchargement de 2.5 GB, 6 GB de mémoire et iOS 18.6, une classification 18+, aucune adresse d’entreprise et des déclarations de vitesse, de confidentialité et de filtre non testées ici. Lisez d’abord la fiche du store, puis essayez-la sur un iPhone récent avec des requêtes sans enjeu.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Conjure](https://conjure.photos) — présentation, FAQ et prérequis, consultés le 26 décembre 2026.',
          '[Conjure sur l’App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — taille, classification d’âge, langues, historique des versions et réponses du développeur.',
          '[Politique de confidentialité de Conjure](https://conjure.photos/privacy.html) — déclarations sur les données et le réseau.',
          '[Requête App Store pour Conjure](https://itunes.apple.com/lookup?id=6758950579) — version 2.1.0 et sa date de sortie, le 22 octobre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Draw Things](/fr/power-local-llm/draw-things-review) — génération d’images en local sur Mac, iPhone et iPad avec cloud optionnel.',
          '[Avis SDAI](/fr/power-local-llm/sdai-review) — une application d’images open source pour iOS et Android.',
          '[Avis DiffusionBear](/fr/power-local-llm/diffusionbear-review) — un studio d’images gratuit pour Mac Apple silicon.',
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
    title: 'Conjureレビュー：容量・メモリ・年齢区分をインストール前に確認',
    seoTitle: 'Conjureレビュー：2.5GB・6GB RAM・18+の確認点',
    intro: 'Conjureは、開発元によるとStable Diffusion XLを端末上で動かして画像を生成する、アカウント不要の無料iPhone/iPadアプリです。本記事は2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeの掲載情報に基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'Conjureは開発元によるとクラウドなしでiPhone/iPad上にローカルAI画像を生成します。App Storeは2.5GB、iOS 18.6、18+を表示。要件とプライバシーを整理します。',
    twitterDescription: 'Conjureは開発元によるとクラウドなしでiPhone/iPad上にローカルAI画像を生成します。App Storeは2.5GB、iOS 18.6、18+を表示。要件とプライバシーを整理します。',
    audience: 'Conjureがオフラインで画像を生成できるか、必要な端末は何か、App Storeの掲載が公式サイトに加えて何を示しているか、未確認の主張は何かを知りたいiPhone/iPadユーザー。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Conjure レビュー',
    targetKeywords: [
      'Conjure レビュー',
      'Conjure Offline AI Images',
      'conjure.photos',
      'Conjure iPhone 画像生成',
      'Conjure アプリ 18+',
      'オフライン AI 画像生成 iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure（バージョン2.1.0、App Storeでは2026年10月22日更新と表示）は、開発元によるとStable Diffusion XLを端末上で実行する無料のiPhone/iPadアプリです。** App Storeの掲載には、公式サイトが前面に出していない3点があります。ダウンロード容量2.5GB、iOS/iPadOS 18.6以降、年齢区分18+です。',
    quickAnswerTop: {
      ja: {
        question: 'Conjureの動作には何が必要ですか？',
        answer: '開発元によると、iPhone 13 Pro以降、またはM1チップ以降のiPad ProかiPad Air、6GB以上のメモリ、iOS/iPadOS 18.6が必要です。App Storeにはダウンロード容量2.5GBと年齢区分18+が表示されています。',
        bullets: [
          'App Storeの価格は無料で、アプリ内課金の表示は見当たりません。',
          'プライバシーポリシーによると、データは収集せず、通信するのは入力したアドレスからカスタムモデルをダウンロードするときだけです。',
          '開発元はiPhone 15 Pro以降で1枚あたり15秒未満としていますが、PromptQuorumは計測していません。',
          '公式サイトが説明するのはiPhoneとiPadで、MacとApple VisionはApp Storeの互換性欄に現れるだけです。',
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
        label: 'Conjureをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Conjureとは',
        anchor: 'what-is-conjure',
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
            text: 'Conjureは、開発元によると、テキストから画像を作り写真のスタイルを変換する無料のiPhone/iPadアプリで、Stable Diffusion XLを端末上で動かします。',
          },
          {
            type: 'plain-terms',
            text: '2.5GBのアプリを入れてプロンプトを入力すると、開発元によればアカウントなしでスマートフォンのチップ上に画像が作られます。',
          },
        ],
        items: [
          '保守状況：App Storeはバージョン2.1.0を2026年10月22日更新と表示し、今回の確認の65日前です。更新停止の警告はまだ該当しません。',
          'モデル：公式サイトによると、Core ML向けに変換したStable Diffusion XL系のDreamShaper XL Lightningです。',
          '制約：メモリ6GBとiPhone 13 Pro以降が必要で、掲載には年齢区分18+が表示されています。',
          '開発元：Pixel Managementです。住所や国の記載がないため、ディレクトリに本社の国旗は表示しません。',
          '根拠：2026年12月26日に確認した公式サイト、プライバシーポリシー、App Storeの掲載で、実機での検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはConjureをインストール・実行・計測していません。速度、品質、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Conjureをインストールする前に',
        content: '**公式サイトは対応端末しか示していないため、まず容量2.5GB、メモリ6GB、年齢区分18+を確認してください。**',
        items: [
          '公式サイトが前面に出していない点：[App Storeの掲載](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)には、ダウンロード容量2.5GB、iOS/iPadOS 18.6以降、年齢区分18+が示されています。[公式サイト](https://conjure.photos)は端末とOSの版を示しますが、容量も年齢区分も示していません。',
          '既知の制約：以前のストアレビューにはコンテンツフィルターがないとの指摘があり、開発者は端末上のプロンプトと画像のフィルタリングを追加したと返信しています。バージョン2.1.0のノートは、誤ってブロックされるプロンプトを減らすようフィルターを改善したとしています。PromptQuorumはフィルターを検証していません。',
          '注意点：[プライバシーポリシー](https://conjure.photos/privacy.html)によると、唯一のネットワーク通信は追加を選んだカスタムモデルのダウンロードで、そのファイルは提供元から届きます。掲載上の開発者の返信には「無料である間に」使うという表現があり、今後価格がつく可能性があります。',
          '代替：Mac・iPhone・iPad向けの[Draw Things](/ja/power-local-llm/draw-things-review)、iOSとAndroid向けの[SDAI](/ja/power-local-llm/sdai-review)、Mac向けの[DiffusionBear](/ja/power-local-llm/diffusionbear-review)。',
          'このページが加えるもの：ストアの情報、プライバシーポリシー、未確認の主張を1か所にまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはConjureをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'Conjureとは',
        content: [
          '**ConjureはPixel ManagementのiPhone/iPadアプリで、公式サイトによるとAppleのNeural Engine上でStable Diffusion XLモデルを使いテキストから画像を生成します。** 公式サイトは、1024×1024の画像を作る蒸留SDXLモデルのDreamShaper XL Lightningを挙げ、平均4.77ビットの混合ビットパレット化でCore ML向けに変換したと説明しています。',
          'App Storeの説明には、7種類のプリセットと4段階の強度を持つ写真のスタイル変換モードが加わります。2.1.0のノートはこれをRestyleと呼び、ストアの説明文は今もAI Photo Editorと呼んでいます。ストアの説明文によると、物体の削除や正確な顔の保持には向きません。公式サイトにはメタデータ付きのギャラリーと、独自のStable Diffusionモデルの追加も記載されています。公式サイトからソースコードのリポジトリへのリンクはありません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ConjureはApp Storeから入手し、公式サイトもそこへ案内しています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone/iPad',
            '入手方法': '[App StoreのConjure](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[conjure.photos](https://conjure.photos)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            '項目': '開発元への連絡先',
            '入手方法': 'conjure@pixel.management',
          },
        ],
        note: '確認したバージョン：2.1.0。App Store（iTunes照会）では2026年10月22日更新で、2026年12月26日の確認時点で最新のアップストリーム更新です。掲載は価格が無料、容量は2.5GBです。PromptQuorumはアプリをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**開発元は最低ラインをiPhone 13 Pro以降とメモリ6GBとし、ストアがOSの版と容量を補っています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '情報源の記載': '13 Pro以降（公式サイト）',
          },
          {
            '項目': 'iPad',
            '情報源の記載': 'M1以降のProまたはAir（公式サイト）',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '6GB以上（公式サイト・ストア）',
          },
          {
            '項目': 'OS',
            '情報源の記載': 'iOS/iPadOS 18.6以降（ストア）',
          },
          {
            '項目': '容量',
            '情報源の記載': '2.5GB（ストア）',
          },
          {
            '項目': '速度',
            '情報源の記載': 'iPhone 15 Pro以降で15秒未満（開発元）',
          },
          {
            '項目': 'Mac/Vision',
            '情報源の記載': '記載あり。macOS未検証と表示（ストア）',
          },
          {
            '項目': '言語',
            '情報源の記載': '英語と11言語、日本語・韓国語を含む（ストア）',
          },
        ],
        note: '速度は開発元の数値で、今回の計測はありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下は公式サイトまたはストアの説明文に基づくもので、いずれも検証していません。**',
        ],
        items: [
          '**テキストから画像。** 開発元によると、プロンプトはアカウントなしでNeural Engine上のSDXLモデルにより画像になります。',
          '**写真のスタイル変換。** ストアの説明文によると、7種類のプリセット、カスタムプロンプト、4段階の強度があります。',
          '**カスタムモデル。** 公式サイトは独自のStable Diffusionモデルを使えるとし、ポリシーはそのダウンロードが唯一のネットワーク通信だとしています。',
          '**設定。** ストアの説明文は推論ステップ、ガイダンススケール、複数のスケジューラーを挙げています。',
          '**ギャラリー。** 公式サイトによると、作品はメタデータ付きで端末内に保存され、写真アプリへ書き出せます。',
          '**安全フィルター。** 開発者によると、プロンプトと画像のフィルタリングは端末上で動きます。未検証です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、Conjureはデータを収集せず、分析やクラッシュレポートもなく、プロンプトと画像を端末内にとどめます。** ポリシーは、唯一のネットワーク通信が入力したWebアドレスからのカスタムモデルのダウンロードであり、第三者のSDKは使わないとしています。',
          'ポリシーには会社の住所も国もなく、日付は「2026年12月」のみで、連絡先はメールアドレスです。',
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
          '**iPhone 15 ProやiPad Proを持つ人**で、アカウントなしでテキストから画像を試したい人。',
          '**プライバシーを重視する人**で、プロンプトをサーバーに送りたくなく、開発元の説明を前提にできる人。',
          '**新しい端末の利用者**で、6GB以上のメモリと2.5GBのアプリを置く空きがある人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**画質と速度。** 15秒未満という数値は開発元のもので、画像は生成していません。',
          '**コンテンツフィルター。** 開発者によれば存在しますが、効果は検証していません。',
          '**プライバシーの主張。** ネットワーク通信は調べていません。',
          '**料金。** 掲載は無料ですが、今後もそうかは不明です。',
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
            'アプリ': '[Draw Things](/ja/power-local-llm/draw-things-review)',
            '対応OS': 'Mac、iPhone、iPad',
            '価格/ライセンス': '無料/クローズド',
            '主な違い': '多くのモデル系統、クラウドは任意',
          },
          {
            'アプリ': '[SDAI](/ja/power-local-llm/sdai-review)',
            '対応OS': 'iOS、Android',
            '価格/ライセンス': '無料/AGPL-3.0',
            '主な違い': '端末上、自前サーバー、ホストAPI',
          },
          {
            'アプリ': '[DiffusionBear](/ja/power-local-llm/diffusionbear-review)',
            '対応OS': 'Mac',
            '価格/ライセンス': '無料/MIT',
            '主な違い': 'MLXのMac用スタジオ、DL後はオフライン',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応OSは各アプリの掲載で確認してください。Conjureとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Conjureは無料ですか？',
            a: 'App Storeの価格は無料です。掲載上の開発者の返信には「無料である間に」使うという表現があるため、頼る前に価格を確認してください。',
          },
          {
            q: 'Conjureはオフラインで動きますか？',
            a: '開発元によると動きます。インストール後はネットワークが不要で、プライバシーポリシーは唯一のネットワーク通信としてカスタムモデルのダウンロードを挙げています。PromptQuorumは機内モードでは試していません。',
          },
          {
            q: 'どの端末で動きますか？',
            a: '公式サイトは、iPhone 13 Pro以降、M1以降のiPad Pro、M1以降のiPad Airを挙げ、メモリ6GBとiOS/iPadOS 18.6が必要としています。',
          },
          {
            q: '日本語で使えますか？',
            a: 'App Storeの掲載は、英語、オランダ語、フランス語、ドイツ語、イタリア語、日本語、韓国語、ポーランド語、ポルトガル語、ロシア語、簡体字中国語、スペイン語を対応言語として挙げています。',
          },
          {
            q: 'Mac版はありますか？',
            a: 'PromptQuorumが確認できた専用版はありません。App StoreにはApple M1とmacOS 15.6のMac互換が表示されますが、「iPad向けに設計。macOSでは未検証」と注記されています。',
          },
          {
            q: 'Conjureの最新バージョンは？',
            a: 'App Storeではバージョン2.1.0で、2026年10月22日の更新です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Conjureは、開発元によればアカウントなしで端末上にSDXL画像を作る、新しい無料のiPhone/iPad画像アプリです。一方で、2.5GBのダウンロード、6GBのメモリ、iOS 18.6が必要で、年齢区分は18+、会社の住所の記載はなく、速度・プライバシー・フィルターの主張は今回検証していません。まずストアの掲載を読み、新しいiPhoneで差し支えのないプロンプトから試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Conjure公式サイト](https://conjure.photos) — 製品概要、FAQ、要件。2026年12月26日に確認。',
          '[App StoreのConjure](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — 容量、年齢区分、言語、バージョン履歴、開発者の返信。',
          '[Conjureのプライバシーポリシー](https://conjure.photos/privacy.html) — データとネットワークに関する記述。',
          '[Conjureに対するApp Store照会](https://itunes.apple.com/lookup?id=6758950579) — バージョン2.1.0と2026年10月22日のリリース日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Draw Thingsレビュー](/ja/power-local-llm/draw-things-review) — Mac、iPhone、iPadでのローカル画像生成。クラウドは任意。',
          '[SDAIレビュー](/ja/power-local-llm/sdai-review) — iOSとAndroid向けのオープンソース画像アプリ。',
          '[DiffusionBearレビュー](/ja/power-local-llm/diffusionbear-review) — Apple silicon搭載Mac向けの無料画像スタジオ。',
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
    title: 'Análise do Conjure: tamanho, RAM e classificação etária antes de instalar',
    seoTitle: 'Análise do Conjure: 2.5 GB, 6 GB de RAM e idade 18+',
    intro: 'O Conjure é um app gratuito para iPhone e iPad que, segundo o desenvolvedor, gera imagens com Stable Diffusion XL no próprio aparelho e não exige conta. Esta análise se baseia no site, na política de privacidade e na página da App Store, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'Segundo o desenvolvedor, o Conjure cria imagens com IA local no iPhone e iPad sem nuvem. A App Store indica 2.5 GB, iOS 18.6 e 18+. Requisitos e dados.',
    twitterDescription: 'Segundo o desenvolvedor, o Conjure cria imagens com IA local no iPhone e iPad sem nuvem. A App Store indica 2.5 GB, iOS 18.6 e 18+. Requisitos e dados.',
    audience: 'Donos de iPhone e iPad que querem saber se o Conjure gera imagens offline, que aparelhos exige, o que a página da App Store acrescenta ao site e quais afirmações seguem sem verificação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Conjure',
    targetKeywords: [
      'análise Conjure',
      'Conjure Offline AI Images',
      'conjure.photos',
      'Conjure gerador de imagens iPhone',
      'Conjure app 18+',
      'gerador de imagens IA offline iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**O Conjure (versão 2.1.0, atualizada segundo a App Store em 22 de outubro de 2026) é um app gratuito para iPhone e iPad que, segundo o desenvolvedor, executa o Stable Diffusion XL no aparelho.** A página da App Store acrescenta três dados que o site não destaca: download de 2.5 GB, iOS ou iPadOS 18.6 ou superior e classificação etária 18+.',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para executar o Conjure?',
        answer: 'Segundo o desenvolvedor, um iPhone 13 Pro ou mais novo, ou um iPad Pro ou iPad Air com chip M1 ou mais novo, com pelo menos 6 GB de memória e iOS ou iPadOS 18.6. A página da App Store indica download de 2.5 GB e classificação 18+.',
        bullets: [
          'O preço na App Store é Grátis; a página não mostra linha de compras dentro do app.',
          'Segundo a política de privacidade, o Conjure não coleta dados e só se conecta para baixar um modelo próprio de um endereço que você informa.',
          'O desenvolvedor diz que uma imagem leva menos de 15 segundos no iPhone 15 Pro ou mais novo; a PromptQuorum não mediu.',
          'O site descreve iPhone e iPad; Mac e Apple Vision aparecem só como linhas de compatibilidade na App Store.',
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
        label: 'Antes de instalar o Conjure',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Conjure?',
        anchor: 'what-is-conjure',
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
            text: 'O Conjure é um app gratuito para iPhone e iPad que, segundo o desenvolvedor, cria imagens a partir de texto e transforma fotos com o Stable Diffusion XL no aparelho.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um app de 2.5 GB, digita um texto e a imagem é criada no chip do seu celular, sem conta, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: a App Store indica a versão 2.1.0 atualizada em 22 de outubro de 2026, 65 dias antes desta verificação; o aviso de projeto abandonado ainda não se aplica.',
          'Modelo: DreamShaper XL Lightning, um modelo Stable Diffusion XL convertido para Core ML, segundo o site.',
          'Limites: exige 6 GB de memória e iPhone 13 Pro ou mais novo; a página mostra classificação 18+.',
          'Desenvolvedor: Pixel Management; não informa endereço nem país, então o diretório não mostra bandeira de sede.',
          'Base: site, política de privacidade e página da App Store lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem cronometrou o Conjure. As afirmações sobre velocidade, qualidade e privacidade são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Conjure',
        content: '**Confira primeiro os 2.5 GB, o mínimo de 6 GB de memória e a classificação 18+, porque o site menciona apenas os aparelhos.**',
        items: [
          'O que o site não destaca: a [página da App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) indica download de 2.5 GB, iOS ou iPadOS 18.6 ou superior e classificação 18+; o [site](https://conjure.photos) cita aparelhos e versão do sistema, mas nem o tamanho nem a classificação.',
          'Limite conhecido: uma avaliação anterior na loja dizia que o app não tinha filtro de conteúdo, e o desenvolvedor respondeu que foi adicionada filtragem de pedidos e imagens no aparelho; as notas da versão 2.1.0 dizem que ela foi melhorada para bloquear menos pedidos por engano. A PromptQuorum não testou o filtro.',
          'Cuidado: segundo a [política de privacidade](https://conjure.photos/privacy.html), a única requisição de rede é o download de um modelo próprio que você decide adicionar, e esse arquivo vem de quem o hospeda. Uma resposta do desenvolvedor na página fala em usar o Conjure “enquanto é gratuito”, então um preço pode vir.',
          'Alternativas: [Draw Things](/pt/power-local-llm/draw-things-review) para Mac, iPhone e iPad, [SDAI](/pt/power-local-llm/sdai-review) para iOS e Android, ou [DiffusionBear](/pt/power-local-llm/diffusionbear-review) no Mac.',
          'O que esta página acrescenta: dados da loja, política de privacidade e pontos não verificados em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Conjure.',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'O que é o Conjure?',
        content: [
          '**O Conjure é um app para iPhone e iPad da Pixel Management que, segundo o site, gera imagens a partir de texto com um modelo Stable Diffusion XL no Neural Engine da Apple.** O site cita o DreamShaper XL Lightning, um modelo SDXL destilado que cria imagens de 1024×1024, convertido para Core ML com paletização de bits mistos de 4.77 bits.',
          'O texto da App Store acrescenta um modo de transferência de estilo para fotos, com sete predefinições e quatro níveis de intensidade. As notas da 2.1.0 o chamam de Restyle, enquanto o texto da loja ainda o chama de AI Photo Editor; segundo esse texto, ele não serve para remover objetos nem manter rostos exatos. O site também cita uma galeria com metadados e modelos Stable Diffusion próprios. O site não liga nenhum repositório de código-fonte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Conjure é baixado na App Store; o site aponta para lá.**',
        ],
        columns: [
          'Opção',
          'Onde obter',
        ],
        rows: [
          {
            'Opção': 'iPhone e iPad',
            'Onde obter': '[Conjure na App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            'Opção': 'Site',
            'Onde obter': '[conjure.photos](https://conjure.photos)',
          },
          {
            'Opção': 'Privacidade',
            'Onde obter': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            'Opção': 'Contato do desenvolvedor',
            'Onde obter': 'conjure@pixel.management',
          },
        ],
        note: 'Versão analisada: 2.1.0, atualizada em 22 de outubro de 2026 segundo a App Store (consulta iTunes), a última atualização na origem em 26 de dezembro de 2026. A página indica preço Grátis e 2.5 GB. A PromptQuorum não baixou nem executou o app.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O desenvolvedor fixa iPhone 13 Pro ou mais novo e 6 GB de memória como mínimo; a loja acrescenta a versão do sistema e o tamanho.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'iPhone',
            'O que dizem as fontes': '13 Pro ou mais novo (site)',
          },
          {
            Item: 'iPad',
            'O que dizem as fontes': 'Pro com M1+ ou Air com M1+ (site)',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Pelo menos 6 GB (site, loja)',
          },
          {
            Item: 'Sistema',
            'O que dizem as fontes': 'iOS/iPadOS 18.6 ou superior (loja)',
          },
          {
            Item: 'Tamanho',
            'O que dizem as fontes': '2.5 GB (loja)',
          },
          {
            Item: 'Velocidade',
            'O que dizem as fontes': '< 15 s a partir do iPhone 15 Pro (desenvolvedor)',
          },
          {
            Item: 'Mac / Vision',
            'O que dizem as fontes': 'Listado; “não verificado para macOS” (loja)',
          },
          {
            Item: 'Idiomas',
            'O que dizem as fontes': 'Inglês e mais 11, com japonês e coreano (loja)',
          },
        ],
        note: 'A velocidade é a informada pelo desenvolvedor; nada foi medido aqui.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site ou do texto da loja; nada foi testado.**',
        ],
        items: [
          '**Texto para imagem.** Os pedidos viram imagens com um modelo SDXL no Neural Engine, sem conta, segundo o desenvolvedor.',
          '**Transformar fotos.** Sete estilos, pedidos próprios e quatro níveis de intensidade, segundo o texto da loja.',
          '**Modelos próprios.** O site diz que você pode trazer seus modelos Stable Diffusion; a política diz que esse download é a única requisição de rede.',
          '**Ajustes.** O texto da loja cita passos de inferência, escala de orientação e vários agendadores.',
          '**Galeria.** As criações ficam salvas localmente com metadados e podem ser exportadas para Fotos, segundo o site.',
          '**Filtro de segurança.** Segundo o desenvolvedor, a filtragem de pedidos e imagens roda no aparelho; não testado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o Conjure não coleta dados, não tem análise nem relatório de falhas e mantém pedidos e imagens no aparelho.** A política diz que a única requisição de rede é o download de um modelo próprio de um endereço web que você informa e que não usa SDKs de terceiros.',
          'A política não traz endereço de empresa nem país, só “dezembro de 2026” como data, e o contato é um e-mail.',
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
          '**Donos de iPhone 15 Pro ou iPad Pro** que querem testar texto para imagem sem conta.',
          '**Usuários atentos à privacidade** que não querem seus pedidos em servidores e aceitam o que diz o desenvolvedor.',
          '**Usuários de aparelhos recentes** com pelo menos 6 GB de memória e espaço para um app de 2.5 GB.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O número de menos de 15 segundos é do desenvolvedor; nenhuma imagem foi gerada.',
          '**Filtro de conteúdo.** O filtro existe segundo o desenvolvedor; sua eficácia não foi testada.',
          '**Privacidade.** O tráfego de rede não foi inspecionado.',
          '**Preços.** A página diz Grátis; não se sabe se continuará assim.',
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
            Plataformas: 'Mac, iPhone, iPad',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'Muitas famílias de modelos; nuvem opcional',
          },
          {
            App: '[SDAI](/pt/power-local-llm/sdai-review)',
            Plataformas: 'iOS, Android',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'No aparelho, servidor próprio ou APIs',
          },
          {
            App: '[DiffusionBear](/pt/power-local-llm/diffusionbear-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Estúdio para Mac com MLX, offline após o download',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada um. Nenhum foi testado contra o Conjure.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Conjure é gratuito?',
            a: 'A App Store indica o preço Grátis. Uma resposta do desenvolvedor na página fala em usar o Conjure “enquanto é gratuito”; confira o preço antes de depender dele.',
          },
          {
            q: 'O Conjure funciona offline?',
            a: 'Segundo o desenvolvedor, sim: depois de instalado não precisa de rede, e a política de privacidade cita o download de um modelo próprio como única requisição de rede. A PromptQuorum não o testou em modo avião.',
          },
          {
            q: 'Quais aparelhos executam o Conjure?',
            a: 'O site cita iPhone 13 Pro e mais novos, iPad Pro com M1 ou mais novo e iPad Air com M1 ou mais novo, com 6 GB de memória e iOS ou iPadOS 18.6.',
          },
          {
            q: 'O app está disponível em português?',
            a: 'A página da App Store cita inglês, holandês, francês, alemão, italiano, japonês, coreano, polonês, português, russo, chinês simplificado e espanhol como idiomas.',
          },
          {
            q: 'Existe versão para Mac?',
            a: 'Nenhuma própria que a PromptQuorum pudesse confirmar. A App Store indica compatibilidade com Mac com chip Apple M1 e macOS 15.6, mas a marca como “Projetado para iPad. Não verificado para macOS”.',
          },
          {
            q: 'Qual é a versão mais recente do Conjure?',
            a: 'A App Store indica a versão 2.1.0, atualizada em 22 de outubro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Conjure é um app de imagens novo e gratuito para iPhone e iPad que, segundo o desenvolvedor, cria imagens SDXL no aparelho sem conta. Em contrapartida: download de 2.5 GB, 6 GB de memória e iOS 18.6, classificação 18+, nenhum endereço de empresa e afirmações de velocidade, privacidade e filtro que não foram testadas aqui. Leia primeiro a página da loja e depois teste em um iPhone recente com pedidos sem importância.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Conjure](https://conjure.photos) — resumo do produto, FAQ e requisitos, consultados em 26 de dezembro de 2026.',
          '[Conjure na App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — tamanho, classificação etária, idiomas, histórico de versões e respostas do desenvolvedor.',
          '[Política de privacidade do Conjure](https://conjure.photos/privacy.html) — afirmações sobre dados e rede.',
          '[Consulta da App Store sobre o Conjure](https://itunes.apple.com/lookup?id=6758950579) — versão 2.1.0 e sua data de lançamento, 22 de outubro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Draw Things](/pt/power-local-llm/draw-things-review) — geração local de imagens em Mac, iPhone e iPad com nuvem opcional.',
          '[Análise do SDAI](/pt/power-local-llm/sdai-review) — um app de imagens de código aberto para iOS e Android.',
          '[Análise do DiffusionBear](/pt/power-local-llm/diffusionbear-review) — um estúdio de imagens gratuito para Macs com Apple silicon.',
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
    title: 'مراجعة Conjure: الحجم والذاكرة والتصنيف العمري قبل التثبيت',
    seoTitle: 'مراجعة Conjure: حجم 2.5 GB وذاكرة 6 GB وتصنيف +18',
    intro: 'Conjure تطبيق مجاني لهاتف iPhone وجهاز iPad يولّد الصور، بحسب الشركة المطوّرة، باستخدام Stable Diffusion XL على الجهاز نفسه دون حساب. تستند هذه المراجعة إلى موقعه وسياسة الخصوصية وصفحته في App Store كما قُرئت في 26 ديسمبر 2026، ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'بحسب الشركة المطوّرة يصنع Conjure صور ذكاء اصطناعي محلية على iPhone وiPad دون سحابة. يذكر App Store حجم 2.5 GB وiOS 18.6 وتصنيف +18. الخصوصية.',
    twitterDescription: 'بحسب الشركة المطوّرة يصنع Conjure صور ذكاء اصطناعي محلية على iPhone وiPad دون سحابة. يذكر App Store حجم 2.5 GB وiOS 18.6 وتصنيف +18. الخصوصية.',
    audience: 'أصحاب iPhone وiPad الراغبون في معرفة ما إذا كان Conjure يولّد الصور دون إنترنت، وما الأجهزة التي يحتاجها، وما الذي تضيفه صفحة App Store إلى الموقع، وأي الادعاءات لم يُتحقق منها.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Conjure',
    targetKeywords: [
      'مراجعة Conjure',
      'Conjure Offline AI Images',
      'conjure.photos',
      'مولّد صور Conjure لـ iPhone',
      'تطبيق Conjure +18',
      'مولّد صور بالذكاء الاصطناعي دون إنترنت iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure (الإصدار 2.1.0، المدرج في App Store كمحدَّث في 22 أكتوبر 2026) تطبيق مجاني لـ iPhone وiPad يشغّل Stable Diffusion XL على الجهاز بحسب الشركة المطوّرة.** وتضيف صفحة App Store ثلاث معلومات لا يبرزها الموقع: حجم تنزيل 2.5 GB، ونظام iOS أو iPadOS بإصدار 18.6 أو أحدث، وتصنيفًا عمريًا +18.',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي أحتاجه لتشغيل Conjure؟',
        answer: 'بحسب الشركة المطوّرة: iPhone 13 Pro أو أحدث، أو iPad Pro أو iPad Air بمعالج M1 أو أحدث، مع 6 GB من الذاكرة على الأقل ونظام iOS أو iPadOS 18.6. وتذكر صفحة App Store حجم تنزيل 2.5 GB وتصنيفًا عمريًا +18.',
        bullets: [
          'سعر التطبيق في App Store مجاني، ولا يظهر في الصفحة سطر للشراء داخل التطبيق.',
          'بحسب سياسة الخصوصية، لا يجمع Conjure أي بيانات ولا يتصل بالإنترنت إلا لتنزيل نموذج مخصص من عنوان تدخله أنت.',
          'تقول الشركة إن الصورة تستغرق أقل من 15 ثانية على iPhone 15 Pro وما بعده؛ ولم تقِس PromptQuorum ذلك.',
          'يصف الموقع iPhone وiPad، ولا يظهر Mac وApple Vision إلا كسطرَي توافق في App Store.',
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
        label: 'قبل تثبيت Conjure',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Conjure؟',
        anchor: 'what-is-conjure',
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
            text: 'Conjure تطبيق مجاني لـ iPhone وiPad ينشئ الصور من النصوص ويعيد تصميم الصور الفوتوغرافية بـ Stable Diffusion XL على الجهاز، بحسب الشركة المطوّرة.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيقًا بحجم 2.5 GB، وتكتب وصفًا، فتُنشأ الصورة على شريحة هاتفك دون حساب، بحسب الشركة.',
          },
        ],
        items: [
          'الصيانة: يذكر App Store الإصدار 2.1.0 المحدَّث في 22 أكتوبر 2026، أي قبل 65 يومًا من هذا الفحص، فلا ينطبق تحذير المشروع المتوقف بعد.',
          'النموذج: DreamShaper XL Lightning، وهو نموذج Stable Diffusion XL محوَّل إلى Core ML بحسب الموقع.',
          'القيود: يلزم 6 GB من الذاكرة وiPhone 13 Pro أو أحدث، وتعرض الصفحة تصنيفًا عمريًا +18.',
          'المطوّر: Pixel Management؛ لا يوجد عنوان أو دولة معلنة، فلا يعرض الدليل علم مقرّ.',
          'الأساس: الموقع وسياسة الخصوصية وصفحة App Store كما قُرئت في 26 ديسمبر 2026 دون تجربة عملية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Conjure ولم تشغّله ولم تقِس سرعته. ما يخص السرعة والجودة والخصوصية هو كلام الشركة المطوّرة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Conjure',
        content: '**تحقق أولًا من الحجم 2.5 GB وحد الذاكرة 6 GB والتصنيف +18، فالموقع يذكر الأجهزة فقط.**',
        items: [
          'ما لا يبرزه الموقع: تذكر [صفحة App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) حجم تنزيل 2.5 GB ونظام iOS أو iPadOS 18.6 أو أحدث وتصنيفًا عمريًا +18؛ أما [الموقع](https://conjure.photos) فيذكر الأجهزة وإصدار النظام دون الحجم أو التصنيف.',
          'قيد معروف: ذكر تقييم سابق في المتجر أن التطبيق بلا مرشّح محتوى، وردّ المطوّر بأنه أضاف ترشيح الطلبات والصور على الجهاز؛ وتقول ملاحظات الإصدار 2.1.0 إن المرشّح تحسّن ليحجب عددًا أقل من الطلبات خطأً. لم تختبر PromptQuorum المرشّح.',
          'تنبيه: بحسب [سياسة الخصوصية](https://conjure.photos/privacy.html) فإن الطلب الشبكي الوحيد هو تنزيل نموذج مخصص تختار إضافته، ويأتي هذا الملف ممن يستضيفه. ويتحدث ردّ للمطوّر في الصفحة عن استخدام Conjure «ما دام مجانيًا»، فقد يُفرض سعر لاحقًا.',
          'البدائل: [Draw Things](/ar/power-local-llm/draw-things-review) لأجهزة Mac وiPhone وiPad، و[SDAI](/ar/power-local-llm/sdai-review) لـ iOS وAndroid، أو [DiffusionBear](/ar/power-local-llm/diffusionbear-review) على Mac.',
          'ما تضيفه هذه الصفحة: بيانات المتجر وسياسة الخصوصية والنقاط غير المتحقق منها في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Conjure ولم تختبره.',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'ما هو Conjure؟',
        content: [
          '**Conjure تطبيق لـ iPhone وiPad من Pixel Management يولّد الصور من النص، بحسب الموقع، بنموذج Stable Diffusion XL على Neural Engine من Apple.** يذكر الموقع نموذج DreamShaper XL Lightning، وهو نموذج SDXL مقطَّر ينتج صورًا بدقة 1024×1024، حُوِّل إلى Core ML بتكميم مختلط البتات بمتوسط 4.77 بت.',
          'ويضيف نص App Store وضعًا لنقل الأسلوب على الصور بسبعة أنماط جاهزة وأربعة مستويات شدة. تسميه ملاحظات الإصدار 2.1.0 Restyle بينما لا يزال نص المتجر يسميه AI Photo Editor؛ ويقول نص المتجر إنه غير مخصص لإزالة العناصر أو الحفاظ على الوجوه بدقة. كما يذكر الموقع معرضًا بالبيانات الوصفية ونماذج Stable Diffusion الخاصة بك. ولا يرتبط الموقع بمستودع شيفرة مصدرية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Conjure من App Store، ويوجّه الموقع إليه.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': '[Conjure في App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[conjure.photos](https://conjure.photos)',
          },
          {
            'الخيار': 'الخصوصية',
            'كيف تحصل عليه': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            'الخيار': 'التواصل مع المطوّر',
            'كيف تحصل عليه': 'conjure@pixel.management',
          },
        ],
        note: 'الإصدار الذي رُوجع: 2.1.0، المحدَّث في 22 أكتوبر 2026 بحسب App Store (استعلام iTunes)، وهو آخر تحديث من المصدر عند الفحص في 26 ديسمبر 2026. تذكر الصفحة السعر مجاني والحجم 2.5 GB. لم تنزّل PromptQuorum التطبيق ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تحدد الشركة iPhone 13 Pro أو أحدث و6 GB من الذاكرة حدًّا أدنى، ويضيف المتجر إصدار النظام والحجم.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone',
            'ما تقوله المصادر': '13 Pro وما بعده (الموقع)',
          },
          {
            'البند': 'iPad',
            'ما تقوله المصادر': 'Pro بمعالج M1+ أو Air بمعالج M1+ (الموقع)',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': '6 GB على الأقل (الموقع، المتجر)',
          },
          {
            'البند': 'النظام',
            'ما تقوله المصادر': 'iOS/iPadOS 18.6 أو أحدث (المتجر)',
          },
          {
            'البند': 'حجم التنزيل',
            'ما تقوله المصادر': '2.5 GB (المتجر)',
          },
          {
            'البند': 'السرعة',
            'ما تقوله المصادر': 'أقل من 15 ث من iPhone 15 Pro (الشركة)',
          },
          {
            'البند': 'Mac / Vision',
            'ما تقوله المصادر': 'مدرج؛ «غير مُتحقَّق لـ macOS» (المتجر)',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': 'الإنجليزية و11 لغة، منها اليابانية والكورية (المتجر)',
          },
        ],
        note: 'السرعة المذكورة هي ما تقوله الشركة؛ لم يُجرَ أي قياس هنا.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره الموقع أو نص المتجر، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**من النص إلى صورة.** تتحول الأوصاف إلى صور بنموذج SDXL على Neural Engine دون حساب، بحسب الشركة.',
          '**إعادة تصميم الصور.** سبعة أنماط جاهزة وأوصاف مخصصة وأربعة مستويات شدة، بحسب نص المتجر.',
          '**نماذج مخصصة.** يقول الموقع إن بإمكانك إحضار نماذج Stable Diffusion الخاصة بك؛ وتقول السياسة إن هذا التنزيل هو الطلب الشبكي الوحيد.',
          '**التحكم.** يذكر نص المتجر خطوات الاستدلال ومقياس التوجيه وعدة جداول زمنية.',
          '**المعرض.** تُحفظ الأعمال محليًا بالبيانات الوصفية ويمكن تصديرها إلى الصور، بحسب الموقع.',
          '**مرشّح الأمان.** يقول المطوّر إن ترشيح الطلبات والصور يعمل على الجهاز؛ ولم يُختبر.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، لا يجمع Conjure بيانات، ولا يستخدم تحليلات أو تقارير أعطال، ويُبقي الأوصاف والصور على الجهاز.** وتقول السياسة إن الطلب الشبكي الوحيد هو تنزيل نموذج مخصص من عنوان ويب تدخله، وإنه لا يستخدم حزم SDK من أطراف ثالثة.',
          'لا تذكر السياسة عنوان شركة ولا دولة، وتاريخها «ديسمبر 2026» فقط، وجهة الاتصال بريد إلكتروني.',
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
          '**أصحاب iPhone 15 Pro أو iPad Pro** الذين يريدون تجربة النص إلى صورة دون حساب.',
          '**المهتمون بالخصوصية** الذين لا يريدون أوصافهم على الخوادم ويقبلون ما تقوله الشركة.',
          '**مستخدمو الأجهزة الحديثة** ممن لديهم 6 GB من الذاكرة على الأقل ومساحة لتطبيق بحجم 2.5 GB.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الصور والسرعة.** رقم أقل من 15 ثانية من الشركة؛ ولم تُولَّد صور.',
          '**ترشيح المحتوى.** المرشّح موجود بحسب المطوّر؛ ولم تُختبر فعاليته.',
          '**ادعاءات الخصوصية.** لم تُفحص حركة الشبكة.',
          '**الأسعار.** تذكر الصفحة مجاني؛ ولا نعرف إن كان سيبقى كذلك.',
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
            'المنصات': 'Mac، iPhone، iPad',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'عائلات نماذج كثيرة؛ سحابة اختيارية',
          },
          {
            'التطبيق': '[SDAI](/ar/power-local-llm/sdai-review)',
            'المنصات': 'iOS، Android',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'على الجهاز أو خادمك أو واجهات مستضافة',
          },
          {
            'التطبيق': '[DiffusionBear](/ar/power-local-llm/diffusionbear-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'استوديو لـ Mac على MLX، دون إنترنت بعد التنزيل',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Conjure.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Conjure مجاني؟',
            a: 'يذكر App Store السعر مجاني. ويتحدث ردّ للمطوّر في الصفحة عن استخدام Conjure «ما دام مجانيًا»؛ فتحقق من السعر قبل الاعتماد عليه.',
          },
          {
            q: 'هل يعمل Conjure دون إنترنت؟',
            a: 'بحسب الشركة نعم: بعد التثبيت لا يحتاج إلى شبكة، وتذكر سياسة الخصوصية تنزيل نموذج مخصص كطلب شبكي وحيد. لم تجرّبه PromptQuorum في وضع الطيران.',
          },
          {
            q: 'ما الأجهزة التي تشغّل Conjure؟',
            a: 'يذكر الموقع iPhone 13 Pro وما بعده وiPad Pro بمعالج M1 أو أحدث وiPad Air بمعالج M1 أو أحدث، مع 6 GB من الذاكرة ونظام iOS أو iPadOS 18.6.',
          },
          {
            q: 'هل التطبيق متاح بالعربية؟',
            a: 'تذكر صفحة App Store اللغات: الإنجليزية والهولندية والفرنسية والألمانية والإيطالية واليابانية والكورية والبولندية والبرتغالية والروسية والصينية المبسطة والإسبانية، ولا تذكر العربية.',
          },
          {
            q: 'هل توجد نسخة لـ Mac؟',
            a: 'لا توجد نسخة مستقلة استطاعت PromptQuorum التحقق منها. تذكر صفحة App Store توافقًا مع Mac بمعالج Apple M1 وmacOS 15.6 لكنها تصفه بأنه «مصمم لـ iPad وغير متحقق منه لـ macOS».',
          },
          {
            q: 'ما أحدث إصدار من Conjure؟',
            a: 'يذكر App Store الإصدار 2.1.0 المحدَّث في 22 أكتوبر 2026. تم التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Conjure تطبيق صور مجاني وحديث لـ iPhone وiPad ينشئ صور SDXL على الجهاز دون حساب بحسب الشركة المطوّرة. في المقابل: تنزيل 2.5 GB وذاكرة 6 GB ونظام iOS 18.6 وتصنيف +18 وغياب عنوان للشركة، وادعاءات السرعة والخصوصية والمرشّح لم تُختبر هنا. اقرأ صفحة المتجر أولًا ثم جرّبه على iPhone حديث بأوصاف غير حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Conjure](https://conjure.photos) — ملخص المنتج والأسئلة الشائعة والمتطلبات، قُرئ في 26 ديسمبر 2026.',
          '[Conjure في App Store](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — الحجم والتصنيف العمري واللغات وسجل الإصدارات وردود المطوّر.',
          '[سياسة خصوصية Conjure](https://conjure.photos/privacy.html) — أقوال عن البيانات والشبكة.',
          '[استعلام App Store عن Conjure](https://itunes.apple.com/lookup?id=6758950579) — الإصدار 2.1.0 وتاريخ إصداره 22 أكتوبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Draw Things](/ar/power-local-llm/draw-things-review) — توليد صور محلي على Mac وiPhone وiPad مع سحابة اختيارية.',
          '[مراجعة SDAI](/ar/power-local-llm/sdai-review) — تطبيق صور مفتوح المصدر لـ iOS وAndroid.',
          '[مراجعة DiffusionBear](/ar/power-local-llm/diffusionbear-review) — استوديو صور مجاني لأجهزة Mac بمعالج Apple.',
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
    title: 'Conjure 点评：安装前先看容量、内存与年龄分级',
    seoTitle: 'Conjure 点评：2.5GB、6GB 内存与 18+ 分级',
    intro: 'Conjure 是一款免费的 iPhone 和 iPad 应用，据开发者称，它在设备上运行 Stable Diffusion XL 生成图片，无需账号。本文依据 2026 年 12 月 26 日阅读的官网、隐私政策和 App Store 页面撰写；PromptQuorum 没有安装或运行过它。',
    metaDescription: 'Conjure 据开发者称无需云端即可在 iPhone 和 iPad 上本地生成 AI 图片。App Store 显示 2.5GB、iOS 18.6 和 18+，另附配置与隐私说明。',
    twitterDescription: 'Conjure 据开发者称无需云端即可在 iPhone 和 iPad 上本地生成 AI 图片。App Store 显示 2.5GB、iOS 18.6 和 18+，另附配置与隐私说明。',
    audience: '想了解 Conjure 能否离线生成图片、需要什么设备、App Store 页面比官网多说了什么，以及哪些说法尚未核实的 iPhone 和 iPad 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Conjure 点评',
    targetKeywords: [
      'Conjure 点评',
      'Conjure Offline AI Images',
      'conjure.photos',
      'Conjure iPhone 图片生成',
      'Conjure 应用 18+',
      '离线 AI 图片生成 iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure（版本 2.1.0，App Store 显示更新于 2026 年 10 月 22 日）是一款免费的 iPhone 和 iPad 应用，据开发者称，它在设备上运行 Stable Diffusion XL。** App Store 页面多出官网没有突出的三点：2.5GB 的下载大小、iOS 或 iPadOS 18.6 及以上，以及 18+ 年龄分级。',
    quickAnswerTop: {
      zh: {
        question: '运行 Conjure 需要什么？',
        answer: '据开发者称，需要 iPhone 13 Pro 或更新机型，或搭载 M1 及以上芯片的 iPad Pro 或 iPad Air，至少 6GB 内存，以及 iOS 或 iPadOS 18.6。App Store 页面显示下载大小为 2.5GB，年龄分级为 18+。',
        bullets: [
          'App Store 价格显示为免费，页面没有应用内购买一行。',
          '据隐私政策，Conjure 不收集数据，只在你输入地址下载自定义模型时才联网。',
          '开发者称在 iPhone 15 Pro 及更新机型上每张图不到 15 秒；PromptQuorum 没有计时。',
          '官网介绍的是 iPhone 和 iPad，Mac 和 Apple Vision 只出现在 App Store 的兼容性栏。',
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
        label: '安装 Conjure 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Conjure 是什么？',
        anchor: 'what-is-conjure',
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
            text: 'Conjure 是一款免费的 iPhone 和 iPad 应用，据开发者称，它在设备上用 Stable Diffusion XL 根据文字生成图片并转换照片风格。',
          },
          {
            type: 'plain-terms',
            text: '你安装一个 2.5GB 的应用，输入描述，据开发者称图片在手机芯片上生成，无需账号。',
          },
        ],
        items: [
          '维护情况：App Store 显示版本 2.1.0 更新于 2026 年 10 月 22 日，距本次核查 65 天，目前不适用停更警告。',
          '模型：据官网，为 DreamShaper XL Lightning，一个转换为 Core ML 的 Stable Diffusion XL 模型。',
          '限制：需要 6GB 内存和 iPhone 13 Pro 或更新机型；页面显示 18+ 年龄分级。',
          '开发者：Pixel Management；未给出地址或国家，因此目录不显示总部旗帜。',
          '依据：2026 年 12 月 26 日阅读的官网、隐私政策和 App Store 页面，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或计时 Conjure。关于速度、质量和隐私的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Conjure 之前',
        content: '**官网只写了设备，所以先确认 2.5GB 容量、6GB 内存下限和 18+ 年龄分级。**',
        items: [
          '官网没有突出的内容：[App Store 页面](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)显示下载大小 2.5GB、iOS 或 iPadOS 18.6 及以上、年龄分级 18+；[官网](https://conjure.photos)写了设备和系统版本，但没写容量和分级。',
          '已知限制：此前的一条商店评价称应用没有内容过滤，开发者回复说已加入设备端的提示词和图片过滤；2.1.0 版本说明称过滤器已改进，减少误拦截。PromptQuorum 没有测试过滤器。',
          '注意：据[隐私政策](https://conjure.photos/privacy.html)，唯一的网络请求是下载你选择添加的自定义模型，该文件来自托管方。页面上开发者的一条回复提到“趁免费时”使用 Conjure，因此以后可能收费。',
          '替代方案：适用于 Mac、iPhone 和 iPad 的 [Draw Things](/zh/power-local-llm/draw-things-review)，适用于 iOS 和 Android 的 [SDAI](/zh/power-local-llm/sdai-review)，以及 Mac 上的 [DiffusionBear](/zh/power-local-llm/diffusionbear-review)。',
          '本页补充：把商店信息、隐私政策和未核实的说法放在一处。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 Conjure。',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'Conjure 是什么？',
        content: [
          '**Conjure 是 Pixel Management 推出的 iPhone 和 iPad 应用，据官网，它用 Stable Diffusion XL 模型在 Apple 的 Neural Engine 上根据文字生成图片。** 官网点名 DreamShaper XL Lightning，这是一个能生成 1024×1024 图片的蒸馏版 SDXL 模型，通过平均 4.77 位的混合位宽调色板化转换为 Core ML。',
          'App Store 文字还提到一个照片风格转换模式，有七种预设和四档强度。2.1.0 的版本说明称其为 Restyle，而商店文字仍称 AI Photo Editor；商店文字说明它不适合移除物体或精确保留面部。官网还提到带元数据的图库和自带 Stable Diffusion 模型。官网没有链接任何源代码仓库。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Conjure 通过 App Store 下载，官网也指向那里。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '[App Store 上的 Conjure](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            '选项': '官网',
            '获取方式': '[conjure.photos](https://conjure.photos)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            '选项': '开发者联系方式',
            '获取方式': 'conjure@pixel.management',
          },
        ],
        note: '核查版本：2.1.0，据 App Store（iTunes 查询）更新于 2026 年 10 月 22 日，是 2026 年 12 月 26 日核查时的最新上游更新。页面价格为免费，大小 2.5GB。PromptQuorum 没有下载或运行该应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**开发者把 iPhone 13 Pro 或更新机型和 6GB 内存作为下限，商店补充了系统版本和大小。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': 'iPhone',
            '来源说法': '13 Pro 及更新（官网）',
          },
          {
            '项目': 'iPad',
            '来源说法': 'M1+ 的 Pro 或 Air（官网）',
          },
          {
            '项目': '内存',
            '来源说法': '至少 6GB（官网、商店）',
          },
          {
            '项目': '系统',
            '来源说法': 'iOS/iPadOS 18.6 及以上（商店）',
          },
          {
            '项目': '下载大小',
            '来源说法': '2.5GB（商店）',
          },
          {
            '项目': '速度',
            '来源说法': 'iPhone 15 Pro 起不到 15 秒（开发者）',
          },
          {
            '项目': 'Mac/Vision',
            '来源说法': '已列出；“未针对 macOS 验证”（商店）',
          },
          {
            '项目': '语言',
            '来源说法': '英语等 12 种，含日语、韩语（商店）',
          },
        ],
        note: '速度为开发者所称，此处未做测量。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网或商店文字，均未测试。**',
        ],
        items: [
          '**文字生成图片。** 据开发者称，描述会在 Neural Engine 上通过 SDXL 模型变成图片，无需账号。',
          '**照片风格转换。** 据商店文字，有七种风格预设、自定义描述和四档强度。',
          '**自定义模型。** 官网称可自带 Stable Diffusion 模型；政策称该下载是唯一的网络请求。',
          '**参数控制。** 商店文字列出推理步数、引导强度和多种调度器。',
          '**图库。** 据官网，作品带元数据保存在本地，可导出到“照片”。',
          '**安全过滤。** 据开发者称，提示词和图片过滤在设备上运行；未测试。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，Conjure 不收集数据，没有分析或崩溃报告，提示词和图片留在设备上。** 政策称唯一的网络请求是从你输入的网址下载自定义模型，且不使用第三方 SDK。',
          '政策没有公司地址或国家，日期只写“2026 年 12 月”，联系方式是一个电子邮箱。',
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
          '**拥有 iPhone 15 Pro 或 iPad Pro 的用户**，想免账号试用文字生成图片。',
          '**重视隐私的用户**，不想让提示词上服务器，并接受开发者的说法。',
          '**使用新设备的用户**，有至少 6GB 内存，并能腾出 2.5GB 空间。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**画质与速度。** 不到 15 秒是开发者的数字；没有生成过图片。',
          '**内容过滤。** 据开发者称存在，其效果未测试。',
          '**隐私说法。** 没有检查网络流量。',
          '**收费方式。** 页面写免费，是否一直免费未知。',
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
            '应用': '[Draw Things](/zh/power-local-llm/draw-things-review)',
            '平台': 'Mac、iPhone、iPad',
            '价格/许可': '免费/闭源',
            '主要区别': '模型系列多；云端可选',
          },
          {
            '应用': '[SDAI](/zh/power-local-llm/sdai-review)',
            '平台': 'iOS、Android',
            '价格/许可': '免费/AGPL-3.0',
            '主要区别': '设备端、自建服务器或托管 API',
          },
          {
            '应用': '[DiffusionBear](/zh/power-local-llm/diffusionbear-review)',
            '平台': 'Mac',
            '价格/许可': '免费/MIT',
            '主要区别': '基于 MLX 的 Mac 工作室，下载后可离线',
          },
        ],
        note: '竞品信息变化很快，请在各自页面确认价格、许可和平台。未与 Conjure 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Conjure 免费吗？',
            a: 'App Store 价格显示为免费。页面上开发者的一条回复提到“趁免费时”使用 Conjure，因此在依赖它之前请先确认价格。',
          },
          {
            q: 'Conjure 能离线使用吗？',
            a: '据开发者称可以：安装后不需要网络，隐私政策把下载自定义模型列为唯一的网络请求。PromptQuorum 没有在飞行模式下测试。',
          },
          {
            q: '哪些设备能运行 Conjure？',
            a: '官网列出 iPhone 13 Pro 及更新机型、M1 及以上的 iPad Pro 和 iPad Air，需要 6GB 内存和 iOS 或 iPadOS 18.6。',
          },
          {
            q: '有简体中文界面吗？',
            a: 'App Store 页面列出的语言包括英语、荷兰语、法语、德语、意大利语、日语、韩语、波兰语、葡萄牙语、俄语、简体中文和西班牙语。',
          },
          {
            q: '有 Mac 版本吗？',
            a: '没有 PromptQuorum 能确认的独立版本。App Store 列出搭载 Apple M1 芯片、macOS 15.6 的 Mac 兼容性，但标注“为 iPad 设计，未针对 macOS 验证”。',
          },
          {
            q: 'Conjure 的最新版本是什么？',
            a: 'App Store 显示版本 2.1.0，更新于 2026 年 10 月 22 日。核查于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '据开发者称，Conjure 是一款较新的免费 iPhone 和 iPad 图片应用，在设备上无需账号生成 SDXL 图片。另一方面，它需要 2.5GB 下载、6GB 内存和 iOS 18.6，年龄分级为 18+，没有公司地址，速度、隐私和过滤的说法在此均未测试。请先读商店页面，再在较新的 iPhone 上用不敏感的描述试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Conjure 官网](https://conjure.photos) — 产品简介、FAQ 与配置要求，核查于 2026 年 12 月 26 日。',
          '[App Store 上的 Conjure](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — 大小、年龄分级、语言、版本历史和开发者回复。',
          '[Conjure 隐私政策](https://conjure.photos/privacy.html) — 关于数据和网络的说法。',
          '[Conjure 的 App Store 查询](https://itunes.apple.com/lookup?id=6758950579) — 版本 2.1.0 及其发布日期 2026 年 10 月 22 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Draw Things 点评](/zh/power-local-llm/draw-things-review) — Mac、iPhone 和 iPad 上的本地图片生成，云端可选。',
          '[SDAI 点评](/zh/power-local-llm/sdai-review) — 面向 iOS 和 Android 的开源图片应用。',
          '[DiffusionBear 点评](/zh/power-local-llm/diffusionbear-review) — 面向 Apple 芯片 Mac 的免费图片工作室。',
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
    title: 'Conjure 리뷰: 설치 전 용량, 메모리, 연령 등급',
    seoTitle: 'Conjure 리뷰: 2.5GB, RAM 6GB, 18+ 등급',
    intro: 'Conjure는 제작사에 따르면 기기에서 Stable Diffusion XL로 이미지를 생성하며 계정이 필요 없는 무료 iPhone·iPad 앱입니다. 이 글은 2026년 12월 26일에 확인한 공식 웹사이트, 개인정보 처리방침, App Store 페이지를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Conjure는 제작사에 따르면 클라우드 없이 iPhone과 iPad에서 로컬 AI 이미지를 만듭니다. App Store는 2.5GB, iOS 18.6, 18+를 표시합니다.',
    twitterDescription: 'Conjure는 제작사에 따르면 클라우드 없이 iPhone과 iPad에서 로컬 AI 이미지를 만듭니다. App Store는 2.5GB, iOS 18.6, 18+를 표시합니다.',
    audience: 'Conjure가 오프라인에서 이미지를 만들 수 있는지, 어떤 기기가 필요한지, App Store 페이지가 웹사이트에 무엇을 더하는지, 확인되지 않은 주장은 무엇인지 알고 싶은 iPhone·iPad 사용자입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Conjure 리뷰',
    targetKeywords: [
      'Conjure 리뷰',
      'Conjure Offline AI Images',
      'conjure.photos',
      'Conjure iPhone 이미지 생성',
      'Conjure 앱 18+',
      '오프라인 AI 이미지 생성 iPhone',
      'Conjure Stable Diffusion iOS',
    ],
    current_hardware_mentioned: [
      'iPhone 13 Pro',
      'iPhone 15 Pro',
      'iPad Pro M1',
      'iPad Air M1',
    ],
    leadAnswerBlock: '**Conjure(버전 2.1.0, App Store에 2026년 10월 22일 업데이트로 표시)는 제작사에 따르면 기기에서 Stable Diffusion XL을 실행하는 무료 iPhone·iPad 앱입니다.** App Store 페이지에는 웹사이트가 앞세우지 않는 세 가지가 있습니다. 다운로드 용량 2.5GB, iOS 또는 iPadOS 18.6 이상, 18+ 연령 등급입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Conjure를 실행하려면 무엇이 필요합니까?',
        answer: '제작사에 따르면 iPhone 13 Pro 이상, 또는 M1 칩 이상의 iPad Pro나 iPad Air, 6GB 이상의 메모리, iOS 또는 iPadOS 18.6이 필요합니다. App Store 페이지는 다운로드 용량 2.5GB와 18+ 등급을 표시합니다.',
        bullets: [
          'App Store 가격은 무료이며, 앱 내 구입 표시는 보이지 않습니다.',
          '개인정보 처리방침에 따르면 데이터를 수집하지 않으며, 입력한 주소에서 사용자 지정 모델을 내려받을 때만 인터넷에 연결합니다.',
          '제작사는 iPhone 15 Pro 이상에서 이미지 한 장에 15초 미만이라고 하지만, PromptQuorum은 측정하지 않았습니다.',
          '웹사이트는 iPhone과 iPad를 설명하며, Mac과 Apple Vision은 App Store의 호환성 항목에만 나옵니다.',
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
        label: 'Conjure를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Conjure란?',
        anchor: 'what-is-conjure',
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
            text: 'Conjure는 제작사에 따르면 기기에서 Stable Diffusion XL로 텍스트에서 이미지를 만들고 사진 스타일을 바꾸는 무료 iPhone·iPad 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '2.5GB 앱을 설치하고 설명을 입력하면, 제작사에 따르면 계정 없이 휴대폰 칩에서 이미지가 만들어집니다.',
          },
        ],
        items: [
          '유지보수: App Store는 버전 2.1.0을 2026년 10월 22일 업데이트로 표시하며, 이번 확인보다 65일 전이라 업데이트 중단 경고는 아직 해당하지 않습니다.',
          '모델: 웹사이트에 따르면 Core ML용으로 변환한 Stable Diffusion XL 모델인 DreamShaper XL Lightning입니다.',
          '제약: 메모리 6GB와 iPhone 13 Pro 이상이 필요하며, 페이지에는 18+ 등급이 표시됩니다.',
          '제작사: Pixel Management이며 주소나 국가가 없어 디렉터리에는 본사 국기를 표시하지 않습니다.',
          '근거: 2026년 12월 26일에 확인한 웹사이트, 개인정보 처리방침, App Store 페이지이며 직접 사용 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Conjure를 설치, 실행, 측정하지 않았습니다. 속도, 품질, 개인정보에 관한 설명은 제작사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Conjure를 설치하기 전에',
        content: '**웹사이트에는 기기만 나와 있으므로 먼저 용량 2.5GB, 메모리 6GB, 18+ 등급을 확인하십시오.**',
        items: [
          '웹사이트가 앞세우지 않는 점: [App Store 페이지](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)에는 다운로드 용량 2.5GB, iOS 또는 iPadOS 18.6 이상, 18+ 등급이 표시됩니다. [웹사이트](https://conjure.photos)는 기기와 OS 버전만 알리고 용량과 등급은 알리지 않습니다.',
          '알려진 제약: 이전 스토어 리뷰는 콘텐츠 필터가 없다고 지적했고, 개발자는 기기 내 프롬프트·이미지 필터링을 추가했다고 답했습니다. 버전 2.1.0 노트는 필터를 개선해 잘못 차단되는 프롬프트를 줄였다고 합니다. PromptQuorum은 필터를 테스트하지 않았습니다.',
          '주의: [개인정보 처리방침](https://conjure.photos/privacy.html)에 따르면 유일한 네트워크 요청은 사용자가 추가하는 사용자 지정 모델의 다운로드이며, 그 파일은 호스팅하는 쪽에서 옵니다. 페이지의 개발자 답글은 “무료인 동안” 사용한다는 표현을 쓰므로 가격이 생길 수 있습니다.',
          '대안: Mac·iPhone·iPad용 [Draw Things](/ko/power-local-llm/draw-things-review), iOS·Android용 [SDAI](/ko/power-local-llm/sdai-review), Mac용 [DiffusionBear](/ko/power-local-llm/diffusionbear-review).',
          '이 페이지가 더하는 것: 스토어 정보, 개인정보 처리방침, 확인되지 않은 주장을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 Conjure를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-conjure',
        title: 'Conjure란?',
        content: [
          '**Conjure는 Pixel Management의 iPhone·iPad 앱으로, 웹사이트에 따르면 Apple의 Neural Engine에서 Stable Diffusion XL 모델로 텍스트에서 이미지를 생성합니다.** 웹사이트는 1024×1024 이미지를 만드는 증류형 SDXL 모델 DreamShaper XL Lightning을 들며, 평균 4.77비트 혼합 비트 팔레트화로 Core ML용으로 변환했다고 설명합니다.',
          'App Store 설명에는 7가지 프리셋과 4단계 강도를 갖춘 사진 스타일 변환 모드가 더해집니다. 2.1.0 노트는 이를 Restyle이라 부르고, 스토어 설명문은 여전히 AI Photo Editor라 부릅니다. 스토어 설명문에 따르면 물체 제거나 정확한 얼굴 유지에는 맞지 않습니다. 웹사이트에는 메타데이터가 있는 갤러리와 자체 Stable Diffusion 모델 추가도 적혀 있습니다. 웹사이트에 소스 코드 저장소 링크는 없습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Conjure는 App Store에서 내려받으며, 웹사이트도 그곳으로 안내합니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone·iPad',
            '입수 방법': '[App Store의 Conjure](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[conjure.photos](https://conjure.photos)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[conjure.photos/privacy.html](https://conjure.photos/privacy.html)',
          },
          {
            '항목': '제작사 연락처',
            '입수 방법': 'conjure@pixel.management',
          },
        ],
        note: '확인한 버전: 2.1.0. App Store(iTunes 조회)에서 2026년 10월 22일 업데이트이며, 2026년 12월 26일 확인 시점의 최신 업스트림 업데이트입니다. 페이지의 가격은 무료, 용량은 2.5GB입니다. PromptQuorum은 앱을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**제작사는 iPhone 13 Pro 이상과 메모리 6GB를 하한으로 제시하며, 스토어가 OS 버전과 용량을 보태 줍니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '출처의 설명': '13 Pro 이상(웹사이트)',
          },
          {
            '항목': 'iPad',
            '출처의 설명': 'M1+ Pro 또는 Air(웹사이트)',
          },
          {
            '항목': '메모리',
            '출처의 설명': '6GB 이상(웹사이트, 스토어)',
          },
          {
            '항목': 'OS',
            '출처의 설명': 'iOS/iPadOS 18.6 이상(스토어)',
          },
          {
            '항목': '용량',
            '출처의 설명': '2.5GB(스토어)',
          },
          {
            '항목': '속도',
            '출처의 설명': 'iPhone 15 Pro부터 15초 미만(제작사)',
          },
          {
            '항목': 'Mac/Vision',
            '출처의 설명': '표시됨, macOS 미검증(스토어)',
          },
          {
            '항목': '언어',
            '출처의 설명': '영어 외 11개, 일본어·한국어 포함(스토어)',
          },
        ],
        note: '속도는 제작사의 수치이며 이번에 측정하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 웹사이트나 스토어 설명문에서 온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**텍스트에서 이미지로.** 제작사에 따르면 입력한 설명이 계정 없이 Neural Engine의 SDXL 모델로 이미지가 됩니다.',
          '**사진 스타일 변환.** 스토어 설명문에 따르면 7가지 스타일 프리셋, 사용자 지정 프롬프트, 4단계 강도가 있습니다.',
          '**사용자 지정 모델.** 웹사이트는 자체 Stable Diffusion 모델을 가져올 수 있다고 하며, 방침은 그 다운로드가 유일한 네트워크 요청이라고 합니다.',
          '**설정.** 스토어 설명문은 추론 단계, 가이던스 스케일, 여러 스케줄러를 들고 있습니다.',
          '**갤러리.** 웹사이트에 따르면 작품은 메타데이터와 함께 기기에 저장되고 사진 앱으로 내보낼 수 있습니다.',
          '**안전 필터.** 개발자에 따르면 프롬프트와 이미지 필터링은 기기에서 실행되며, 테스트하지 않았습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 Conjure는 데이터를 수집하지 않고 분석이나 오류 보고도 없으며, 프롬프트와 이미지를 기기에 둡니다.** 방침은 유일한 네트워크 요청이 입력한 웹 주소에서 사용자 지정 모델을 내려받는 것이며 제3자 SDK는 쓰지 않는다고 밝힙니다.',
          '방침에는 회사 주소도 국가도 없고 날짜는 “2026년 12월”뿐이며, 연락처는 이메일 주소입니다.',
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
          '**iPhone 15 Pro나 iPad Pro 사용자**로, 계정 없이 텍스트에서 이미지 생성을 써 보고 싶은 분.',
          '**개인정보를 중시하는 사용자**로, 프롬프트를 서버에 두고 싶지 않고 제작사의 설명을 받아들이는 분.',
          '**최신 기기 사용자**로, 6GB 이상의 메모리와 2.5GB 앱을 둘 공간이 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**화질과 속도.** 15초 미만은 제작사의 수치이며 이미지를 생성해 보지 않았습니다.',
          '**콘텐츠 필터.** 개발자에 따르면 존재하지만 효과는 테스트하지 않았습니다.',
          '**개인정보 주장.** 네트워크 트래픽은 검사하지 않았습니다.',
          '**요금.** 페이지는 무료라고 하지만 계속 그럴지는 알 수 없습니다.',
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
            '앱': '[Draw Things](/ko/power-local-llm/draw-things-review)',
            '플랫폼': 'Mac, iPhone, iPad',
            '가격/라이선스': '무료/비공개 소스',
            '주요 차이': '다양한 모델 계열, 클라우드는 선택',
          },
          {
            '앱': '[SDAI](/ko/power-local-llm/sdai-review)',
            '플랫폼': 'iOS, Android',
            '가격/라이선스': '무료/AGPL-3.0',
            '주요 차이': '기기 내, 자체 서버, 호스팅 API',
          },
          {
            '앱': '[DiffusionBear](/ko/power-local-llm/diffusionbear-review)',
            '플랫폼': 'Mac',
            '가격/라이선스': '무료/MIT',
            '주요 차이': 'MLX 기반 Mac 스튜디오, 다운로드 후 오프라인',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오. Conjure와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Conjure는 무료입니까?',
            a: 'App Store 가격은 무료입니다. 페이지의 개발자 답글이 “무료인 동안” 사용한다는 표현을 쓰므로, 의존하기 전에 가격을 확인하십시오.',
          },
          {
            q: 'Conjure는 오프라인에서 작동합니까?',
            a: '제작사에 따르면 작동합니다. 설치 후에는 네트워크가 필요 없고, 개인정보 처리방침은 사용자 지정 모델 다운로드를 유일한 네트워크 요청으로 듭니다. PromptQuorum은 비행기 모드에서 테스트하지 않았습니다.',
          },
          {
            q: '어떤 기기에서 실행됩니까?',
            a: '웹사이트는 iPhone 13 Pro 이상, M1 이상의 iPad Pro, M1 이상의 iPad Air를 들며 메모리 6GB와 iOS 또는 iPadOS 18.6이 필요하다고 합니다.',
          },
          {
            q: '한국어로 사용할 수 있습니까?',
            a: 'App Store 페이지는 영어, 네덜란드어, 프랑스어, 독일어, 이탈리아어, 일본어, 한국어, 폴란드어, 포르투갈어, 러시아어, 중국어 간체, 스페인어를 지원 언어로 표시합니다.',
          },
          {
            q: 'Mac 버전이 있습니까?',
            a: 'PromptQuorum이 확인한 별도 버전은 없습니다. App Store에는 Apple M1 칩과 macOS 15.6의 Mac 호환성이 표시되지만 “iPad용으로 설계됨, macOS 미검증”이라는 표시가 붙어 있습니다.',
          },
          {
            q: 'Conjure의 최신 버전은 무엇입니까?',
            a: 'App Store는 버전 2.1.0을 2026년 10월 22일 업데이트로 표시합니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Conjure는 제작사에 따르면 계정 없이 기기에서 SDXL 이미지를 만드는 새롭고 무료인 iPhone·iPad 이미지 앱입니다. 반면 2.5GB 다운로드, 메모리 6GB, iOS 18.6이 필요하고, 연령 등급은 18+이며, 회사 주소가 없고, 속도·개인정보·필터에 관한 주장은 여기서 테스트하지 않았습니다. 먼저 스토어 페이지를 읽고, 최신 iPhone에서 민감하지 않은 프롬프트로 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Conjure 웹사이트](https://conjure.photos) — 제품 개요, FAQ, 요구 사항. 2026년 12월 26일 확인.',
          '[App Store의 Conjure](https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579) — 용량, 연령 등급, 언어, 버전 기록, 개발자 답글.',
          '[Conjure 개인정보 처리방침](https://conjure.photos/privacy.html) — 데이터와 네트워크에 관한 설명.',
          '[Conjure의 App Store 조회](https://itunes.apple.com/lookup?id=6758950579) — 버전 2.1.0과 2026년 10월 22일 출시일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Draw Things 리뷰](/ko/power-local-llm/draw-things-review) — Mac, iPhone, iPad의 로컬 이미지 생성, 클라우드는 선택.',
          '[SDAI 리뷰](/ko/power-local-llm/sdai-review) — iOS와 Android용 오픈 소스 이미지 앱.',
          '[DiffusionBear 리뷰](/ko/power-local-llm/diffusionbear-review) — Apple 실리콘 Mac용 무료 이미지 스튜디오.',
        ],
      },
    },
  },
}
