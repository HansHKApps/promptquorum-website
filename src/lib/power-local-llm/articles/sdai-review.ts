// SDAI Review: open-source AI image generation client for Android and iOS (ShiftHackZ/SDAI-KMP)
// Slug: sdai-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/ShiftHackZ/SDAI-KMP (README, releases, commits, issues),
// sdai.moroz.cc (home, /privacy.html, /faq.html, /providers/*), Apple's iTunes lookup for app id 6778314183.
// F-Droid's robots.txt bars Anthropic agents: its pages were not read. No founder badge. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'SDAI Review: The ChatGPT Sign-In Option Is Unofficial',
    seoTitle: 'SDAI Review: ChatGPT Sign-In Uses an Unofficial Backend',
    intro: 'SDAI is an open-source image generation app for Android and iOS that can run models on the phone or send your prompts to your own server or a cloud service. This review is based on the README, website, privacy policy and releases read on 25 December 2026; PromptQuorum has not installed or tested SDAI. Version 1.4.0 was released on 5 December 2026.',
    metaDescription: 'SDAI review: open-source image generation on Android and iPhone, on the device or via your own server. ChatGPT sign-in uses an unofficial backend.',
    twitterDescription: 'SDAI makes images on your phone or through your own server or cloud APIs. What runs locally, what gets sent out and which option is unofficial.',
    audience: 'Android and iPhone users who want on-device image generation or a mobile remote for their own image server and want to know the limits first.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SDAI review',
    targetKeywords: [
      'sdai review',
      'stable diffusion android app',
      'stable diffusion iphone app',
      'offline image generator phone',
      'automatic1111 mobile client',
      'sdai chatgpt oauth',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    originalSource: 'https://github.com/ShiftHackZ/SDAI-KMP',
    nugget: {
      angle: 'the ChatGPT sign-in option is unofficial',
      fact: 'SDAI’s ChatGPT OAuth provider signs in with a device code and uses an unofficial image backend that the project marks Beta and says can change.',
      sourceUrl: 'https://sdai.moroz.cc/providers/chatgpt-oauth.html',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**SDAI is a free, AGPL-licensed Android and iOS app that generates images with models on the phone, on your own server or through cloud services.** **Its ChatGPT sign-in option uses what the project calls an unofficial backend.**',
    quickAnswerTop: {
      en: {
        question: 'Does SDAI work offline?',
        answer: 'Yes, if you use an on-device engine after downloading its model. The project lists several engines for Android and three for iPhone, some marked Alpha or experimental. Cloud providers and your own server need a network connection.',
        bullets: [
          'On-device engines differ between Android and iPhone.',
          'Remote providers receive your prompts, input images and settings.',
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
        label: 'Before You Install SDAI',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is SDAI?',
        anchor: 'what-is-sdai',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'What the Project Describes',
        anchor: 'key-features',
      },
      {
        label: 'Images of People, Safety Settings and Data',
        anchor: 'privacy',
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
            text: 'SDAI is a mobile app for generating images with on-device models, your own image server or hosted image services.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, choose where images should be made, download a model or enter a server address or API key, then type a prompt.',
          },
        ],
        items: [
          'Maintenance: version 1.4.0 dates from 5 December 2026; no stale-project warning applies.',
          'Licence: AGPL-3.0-only; models and services have their own terms.',
          'Local engines: MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML and Bonsai, depending on platform.',
          'Cost: the app is free without ads according to the project; cloud providers may charge.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or run SDAI and has not judged image quality or speed. Capability statements on this page come from the project.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install SDAI',
        content: '**Decide where the images should be made: on the phone, on your computer or in the cloud.**',
        items: [
          'The project calls on-device support beta on iOS and experimental and device-sensitive on Android.',
          'The ChatGPT OAuth provider is marked Beta, is text-to-image only and relies on an unofficial backend.',
          'If your server runs AUTOMATIC1111, note that its latest release, 1.10.1, dates from February 2025 and it may be unmaintained.',
          'An open issue on GitHub reports that remote generation fails on Android with version 1.3.1 or a nightly build.',
          'The App Store rates the app 17+.',
        ],
        note: 'Sources read on 25 December 2026. PromptQuorum has not reproduced any of these points.',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'What Is SDAI?',
        content: [
          '**SDAI is a client that brings several image generation backends into one mobile app.** It connects to your own AUTOMATIC1111, SwarmUI, Easy Diffusion or OpenAI-compatible server, to hosted services, or runs supported models on the phone.',
          'Generated images are kept in a local gallery. Controls such as negative prompts, seed, steps or LoRA are only available where the chosen backend supports them; inpainting controls are listed for AUTOMATIC1111 only.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**SDAI is available from the App Store, Google Play, F-Droid and GitHub.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'iPhone',
            Details: '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            Option: 'Android',
            Details: '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            Option: 'APK',
            Details: '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            Option: 'Website',
            Details: '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            Option: 'Privacy policy',
            Details: '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            Option: 'Source code',
            Details: '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: 'Version reviewed: 1.4.0. The Android builds differ: the F-Droid build leaves out Google MediaPipe. We did not check which version F-Droid currently serves.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Minimum system versions are known; the memory you need depends on the model.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'iPhone',
            'What the sources say': 'iOS 17.0 or newer according to the App Store',
          },
          {
            Item: 'Android',
            'What the sources say': 'Android 7.0 or newer according to the build configuration; MNN needs a 64-bit ARM device',
          },
          {
            Item: 'Storage',
            'What the sources say': 'Models are downloaded separately; the project advises several GB of free space for its MNN model',
          },
          {
            Item: 'Memory',
            'What the sources say': 'Larger models and resolutions need more memory; no single minimum found',
          },
        ],
        note: 'The app includes an on-device benchmark that the project suggests running before long generations.',
      },
      features: {
        id: 'key-features',
        title: 'What the Project Describes',
        content: [
          '**None of these features has been tested by PromptQuorum.**',
        ],
        items: [
          '**Own server.** AUTOMATIC1111, SwarmUI, Easy Diffusion and OpenAI-compatible image servers.',
          '**On the phone.** MNN and Bonsai on both systems, Core ML on iPhone, ONNX, MediaPipe and SDXL on Android.',
          '**Cloud services.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai and ArliAI.',
          '**Gallery.** Local history with image details, sharing and zip export; optional publishing to Civitai.',
          '**Upscaling.** Version 1.4.0 adds 2x or 4x on-device upscaling.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Images of People, Safety Settings and Data',
        content: [
          '**Only edit photos of people with their permission, and do not create sexual or deceptive images of real people.** SDAI can take an input image for image-to-image generation. It exposes an NSFW or safety-checker setting for AI Horde, Fal.ai and its Core ML engine; what is allowed also depends on the model and service you use.',
          'According to the privacy policy (effective 14 November 2026), the app has no ads or telemetry and keeps settings and images on the device. Remote providers receive prompts, input images, settings and keys as needed. Publishing to Civitai is optional, public and off by default for automatic uploads.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements; PromptQuorum has not inspected network traffic. This page is not legal advice.',
          },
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
            'Price / license': 'Free; paid cloud option',
            'Key difference': 'Apple devices including Mac, with its own local engine',
          },
          {
            App: '[Easy Diffusion](/power-local-llm/easy-diffusion-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / custom licence',
            'Key difference': 'A desktop installation that SDAI can use as its server',
          },
        ],
        note: 'Choose Draw Things for a local generator on Apple devices; run Easy Diffusion on a computer if you want your phone to drive it through SDAI. Neither was tested against SDAI.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is SDAI free?',
            a: 'The project says the app is free and open source with no ads; donations are optional. Hosted providers may charge for their own service.',
          },
          {
            q: 'Is SDAI made by Stability AI?',
            a: 'No. The project states that it is not affiliated with, endorsed by or sponsored by Stability AI or the Stable Diffusion project.',
          },
          {
            q: 'Can I use my ChatGPT account?',
            a: 'There is a Beta device-code sign-in, which the project calls unofficial. Account access and limits apply and it may stop working.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SDAI is a flexible, open-source front end for people who want one phone app for their own image server and on-device experiments. It suits users comfortable with setup and early-stage local engines. If you want a settled local generator on iPhone, compare Draw Things first, and do not build a workflow on the unofficial ChatGPT option.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — providers and downloads, read 25 December 2026',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, platform matrix and issues',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — version and APK files',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — data flows, effective 14 November 2026',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — unofficial sign-in notes',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Draw Things Review](/power-local-llm/draw-things-review) — local image generation on Apple devices.',
          '[Easy Diffusion Review](/power-local-llm/easy-diffusion-review) — an easy local Stable Diffusion install on a computer.',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SDAI Review: The ChatGPT Sign-In Option Is Unofficial',
      description: 'SDAI review: open-source image generation on Android and iPhone, on the device or via your own server. ChatGPT sign-in uses an unofficial backend.',
      url: 'https://www.promptquorum.com/power-local-llm/sdai-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Android and iPhone users who want to generate images on the phone or through their own server',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'SDAI',
        },
        {
          '@type': 'Thing',
          name: 'Stable Diffusion',
        },
        {
          '@type': 'Thing',
          name: 'Image generation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/sdai-review',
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
          name: 'SDAI Review',
          item: 'https://www.promptquorum.com/power-local-llm/sdai-review',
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
    theme: 'Image & Video Generation',
    title: 'SDAI Review: Die ChatGPT-Anmeldung ist nicht offiziell',
    seoTitle: 'SDAI Review: ChatGPT-Login nutzt inoffizielles Backend',
    intro: 'SDAI ist eine Open-Source-App zur Bilderzeugung für Android und iOS, die Modelle auf dem Telefon ausführt oder Prompts an einen eigenen Server oder Cloud-Dienst sendet. Dieser Beitrag stützt sich auf README, Website, Datenschutzerklärung und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat SDAI weder installiert noch getestet. Version 1.4.0 erschien am 5. Dezember 2026.',
    metaDescription: 'SDAI Review: Open-Source-Bilderzeugung auf Android und iPhone, lokal oder über den eigenen Server. Der ChatGPT-Login nutzt ein inoffizielles Backend.',
    twitterDescription: 'SDAI erzeugt Bilder auf dem Telefon, über den eigenen Server oder Cloud-APIs. Was lokal läuft, was gesendet wird und welche Option inoffiziell ist.',
    audience: 'Android- und iPhone-Nutzer, die Bilder lokal erzeugen oder ihren Bildserver vom Telefon steuern wollen und vorher die Grenzen kennen möchten.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SDAI Review',
    targetKeywords: [
      'sdai review',
      'stable diffusion android app',
      'stable diffusion iphone app',
      'bildgenerator offline handy',
      'automatic1111 handy app',
      'sdai chatgpt login',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**SDAI ist eine kostenlose App unter AGPL-Lizenz für Android und iOS, die Bilder mit Modellen auf dem Telefon, auf dem eigenen Server oder über Cloud-Dienste erzeugt.** **Die Anmeldung mit ChatGPT nutzt laut Projekt ein inoffizielles Backend.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert SDAI offline?',
        answer: 'Ja, mit einer Engine auf dem Gerät, sobald deren Modell geladen ist. Das Projekt führt mehrere Engines für Android und drei für das iPhone auf, teils als Alpha oder experimentell. Cloud-Anbieter und eigener Server brauchen eine Netzverbindung.',
        bullets: [
          'Die Engines auf dem Gerät unterscheiden sich zwischen Android und iPhone.',
          'Entfernte Anbieter erhalten Prompts, Eingabebilder und Einstellungen.',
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
        label: 'Vor der Installation von SDAI',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist SDAI?',
        anchor: 'what-is-sdai',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Was das Projekt beschreibt',
        anchor: 'key-features',
      },
      {
        label: 'Bilder von Personen, Schutzeinstellungen und Daten',
        anchor: 'privacy',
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
            text: 'SDAI ist eine Handy-App zur Bilderzeugung mit Modellen auf dem Gerät, dem eigenen Bildserver oder gehosteten Diensten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, wählen, wo die Bilder entstehen, laden ein Modell oder tragen Serveradresse oder API-Schlüssel ein und schreiben einen Prompt.',
          },
        ],
        items: [
          'Pflege: Version 1.4.0 stammt vom 5. Dezember 2026; ein Veraltet-Hinweis entfällt.',
          'Lizenz: AGPL-3.0-only; Modelle und Dienste haben eigene Bedingungen.',
          'Lokale Engines: je nach Plattform MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML und Bonsai.',
          'Kosten: Laut Projekt ist die App kostenlos und werbefrei; Cloud-Anbieter können Geld verlangen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat SDAI nicht installiert oder ausgeführt und Bildqualität oder Tempo nicht beurteilt. Angaben zum Funktionsumfang stammen vom Projekt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von SDAI',
        content: '**Entscheiden Sie zuerst, wo die Bilder entstehen sollen: Telefon, Computer oder Cloud.**',
        items: [
          'Laut Projekt ist die Verarbeitung auf dem Gerät unter iOS im Beta-Stadium, unter Android experimentell und geräteabhängig.',
          'Der Anbieter ChatGPT OAuth ist als Beta markiert, kann nur Text zu Bild und stützt sich auf ein inoffizielles Backend.',
          'Läuft auf Ihrem Server AUTOMATIC1111: Die neueste Version 1.10.1 stammt vom Februar 2025, das Projekt wird womöglich nicht mehr gepflegt.',
          'Ein offener GitHub-Eintrag meldet, dass unter Android mit Version 1.3.1 oder einem Nightly-Build die Erzeugung über entfernte Server fehlschlägt.',
          'Der App Store stuft die App ab 17 Jahren ein.',
        ],
        note: 'Quellen gelesen am 25. Dezember 2026. PromptQuorum hat keinen dieser Punkte nachgestellt.',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'Was ist SDAI?',
        content: [
          '**SDAI ist ein Client, der mehrere Wege der Bilderzeugung in einer App bündelt.** Er verbindet sich mit eigenen Servern wie AUTOMATIC1111, SwarmUI, Easy Diffusion oder OpenAI-kompatiblen Diensten, mit gehosteten Angeboten oder führt Modelle auf dem Telefon aus.',
          'Erzeugte Bilder landen in einer lokalen Galerie. Regler wie Negativ-Prompt, Seed, Schritte oder LoRA gibt es nur, wo das Backend sie unterstützt; Inpainting ist nur für AUTOMATIC1111 aufgeführt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**SDAI gibt es im App Store, bei Google Play, F-Droid und auf GitHub.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'iPhone',
            Angaben: '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            Punkt: 'Android',
            Angaben: '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            Punkt: 'APK',
            Angaben: '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            Punkt: 'Website',
            Angaben: '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: 'Betrachtete Version: 1.4.0. Die Android-Builds unterscheiden sich: Im F-Droid-Build fehlt Google MediaPipe. Welche Version F-Droid derzeit anbietet, haben wir nicht geprüft.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die Mindestversionen sind bekannt, der Speicherbedarf hängt vom Modell ab.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'iPhone',
            'Laut Quellen': 'iOS 17.0 oder neuer laut App Store',
          },
          {
            Punkt: 'Android',
            'Laut Quellen': 'Android 7.0 oder neuer laut Build-Konfiguration; MNN braucht ein 64-Bit-ARM-Gerät',
          },
          {
            Punkt: 'Speicherplatz',
            'Laut Quellen': 'Modelle werden separat geladen; für das MNN-Modell rät das Projekt zu mehreren GB freiem Platz',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Laut Quellen': 'Größere Modelle und Auflösungen brauchen mehr; keine einheitliche Mindestangabe gefunden',
          },
        ],
        note: 'Die App enthält einen Benchmark für das Gerät, den das Projekt vor längeren Läufen empfiehlt.',
      },
      features: {
        id: 'key-features',
        title: 'Was das Projekt beschreibt',
        content: [
          '**Keine dieser Funktionen wurde von PromptQuorum getestet.**',
        ],
        items: [
          '**Eigener Server.** AUTOMATIC1111, SwarmUI, Easy Diffusion und OpenAI-kompatible Bildserver.',
          '**Auf dem Telefon.** MNN und Bonsai auf beiden Systemen, Core ML auf dem iPhone, ONNX, MediaPipe und SDXL unter Android.',
          '**Cloud-Dienste.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai und ArliAI.',
          '**Galerie.** Lokaler Verlauf mit Bilddetails, Teilen und ZIP-Export; optional Veröffentlichen auf Civitai.',
          '**Hochskalieren.** Version 1.4.0 ergänzt zwei- oder vierfaches Hochskalieren auf dem Gerät.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Bilder von Personen, Schutzeinstellungen und Daten',
        content: [
          '**Bearbeiten Sie Fotos von Menschen nur mit deren Zustimmung und erstellen Sie keine sexuellen oder täuschenden Bilder realer Personen.** SDAI kann ein Eingabebild für Bild-zu-Bild nutzen. Für AI Horde, Fal.ai und die Core-ML-Engine gibt es eine Einstellung zu NSFW beziehungsweise Sicherheitsprüfung; was erlaubt ist, hängt auch von Modell und Dienst ab.',
          'Laut Datenschutzerklärung (gültig ab 14. November 2026) hat die App weder Werbung noch Telemetrie und speichert Einstellungen und Bilder auf dem Gerät. Entfernte Anbieter erhalten nach Bedarf Prompts, Eingabebilder, Einstellungen und Schlüssel. Das Veröffentlichen auf Civitai ist optional und öffentlich, der automatische Upload ist standardmäßig aus.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Herstellers; PromptQuorum hat den Netzwerkverkehr nicht geprüft. Diese Seite ist keine Rechtsberatung.',
          },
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
            App: '[Draw Things](/de/power-local-llm/draw-things-review)',
            Plattformen: 'Mac, iPhone, iPad',
            'Preis / Lizenz': 'Kostenlos; kostenpflichtige Cloud-Option',
            'Wichtigster Unterschied': 'Für Apple-Geräte einschließlich Mac, mit eigener lokaler Engine',
          },
          {
            App: '[Easy Diffusion](/de/power-local-llm/easy-diffusion-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / eigene Lizenz',
            'Wichtigster Unterschied': 'Desktop-Installation, die SDAI als Server nutzen kann',
          },
        ],
        note: 'Draw Things für lokale Bilderzeugung auf Apple-Geräten; Easy Diffusion auf einem Computer, wenn Sie es per SDAI vom Telefon steuern wollen. Keines wurde gegen SDAI getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist SDAI kostenlos?',
            a: 'Laut Projekt ist die App kostenlos, quelloffen und werbefrei; Spenden sind freiwillig. Gehostete Anbieter können für ihren Dienst Geld verlangen.',
          },
          {
            q: 'Stammt SDAI von Stability AI?',
            a: 'Nein. Das Projekt erklärt, weder mit Stability AI noch mit dem Stable-Diffusion-Projekt verbunden oder von ihnen unterstützt zu sein.',
          },
          {
            q: 'Kann ich mein ChatGPT-Konto nutzen?',
            a: 'Es gibt eine Beta-Anmeldung per Gerätecode, die das Projekt inoffiziell nennt. Kontozugang und Limits gelten, und sie kann ausfallen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'SDAI ist ein flexibles, quelloffenes Frontend für alle, die eine Handy-App für den eigenen Bildserver und Experimente auf dem Gerät suchen. Es passt zu Nutzern, denen Einrichtung und frühe lokale Engines nichts ausmachen. Wer auf dem iPhone einen ausgereiften lokalen Generator will, sollte zuerst Draw Things vergleichen, und auf die inoffizielle ChatGPT-Option sollte kein Arbeitsablauf bauen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — Anbieter und Downloads, gelesen am 25. Dezember 2026',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, Plattformtabelle und Issues',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — Version und APK-Dateien',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — Datenflüsse, gültig ab 14. November 2026',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — Hinweise zur inoffiziellen Anmeldung',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Draw Things Review](/de/power-local-llm/draw-things-review) — lokale Bilderzeugung auf Apple-Geräten.',
          '[Easy Diffusion Review](/de/power-local-llm/easy-diffusion-review) — eine einfache lokale Stable-Diffusion-Installation auf dem Computer.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Image & Video Generation',
    title: 'Reseña de SDAI: el inicio con ChatGPT no es oficial',
    seoTitle: 'Reseña de SDAI: el acceso con ChatGPT no es oficial',
    intro: 'SDAI es una aplicación de código abierto para generar imágenes en Android e iOS que ejecuta modelos en el teléfono o envía tus prompts a tu servidor o a un servicio en la nube. Esta reseña se basa en el README, la web, la política de privacidad y las versiones publicadas, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SDAI. La versión 1.4.0 salió el 5 de diciembre de 2026.',
    metaDescription: 'Reseña de SDAI: generación de imágenes de código abierto en Android e iPhone, en local o con tu servidor. El acceso con ChatGPT usa una vía no oficial.',
    twitterDescription: 'SDAI crea imágenes en el teléfono, con tu servidor o con API en la nube. Qué se queda en local, qué se envía y qué opción no es oficial.',
    audience: 'Usuarios de Android e iPhone que quieren generar imágenes en local o manejar su servidor de imágenes desde el móvil y conocer antes los límites.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de SDAI',
    targetKeywords: [
      'sdai reseña',
      'stable diffusion app android',
      'stable diffusion iphone',
      'generador de imágenes sin conexión',
      'cliente móvil automatic1111',
      'sdai chatgpt oauth',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**SDAI es una aplicación gratuita con licencia AGPL para Android e iOS que genera imágenes con modelos en el teléfono, en tu servidor o mediante servicios en la nube.** **Su inicio de sesión con ChatGPT usa, según el proyecto, una vía no oficial.**',
    quickAnswerTop: {
      es: {
        question: '¿SDAI funciona sin conexión?',
        answer: 'Sí, con un motor en el dispositivo una vez descargado su modelo. El proyecto enumera varios motores en Android y tres en iPhone, algunos en Alpha o experimentales. Los proveedores en la nube y tu servidor necesitan conexión.',
        bullets: [
          'Los motores en el dispositivo difieren entre Android e iPhone.',
          'Los proveedores remotos reciben tus prompts, imágenes de entrada y ajustes.',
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
        label: 'Antes de instalar SDAI',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es SDAI?',
        anchor: 'what-is-sdai',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Lo que describe el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Imágenes de personas, filtros de seguridad y datos',
        anchor: 'privacy',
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
            text: 'SDAI es una app móvil para generar imágenes con modelos en el dispositivo, tu servidor de imágenes o servicios alojados.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, eliges dónde crear las imágenes, descargas un modelo o escribes la dirección del servidor o una clave API y luego un prompt.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.4.0 es del 5 de diciembre de 2026; no corresponde aviso de abandono.',
          'Licencia: AGPL-3.0-only; modelos y servicios tienen sus condiciones.',
          'Motores locales: MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML y Bonsai según la plataforma.',
          'Coste: según el proyecto, la app es gratuita y sin anuncios; los proveedores en la nube pueden cobrar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado SDAI ni ha valorado calidad o velocidad. Las capacidades descritas proceden del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar SDAI',
        content: '**Decide primero dónde se crearán las imágenes: teléfono, ordenador o nube.**',
        items: [
          'El proyecto considera la generación en el dispositivo beta en iOS y experimental y dependiente del aparato en Android.',
          'El proveedor ChatGPT OAuth está en beta, solo crea imágenes a partir de texto y depende de una vía no oficial.',
          'Si tu servidor usa AUTOMATIC1111: su última versión, la 1.10.1, es de febrero de 2025 y puede estar sin mantenimiento.',
          'Una incidencia abierta en GitHub informa de que la generación remota falla en Android con la versión 1.3.1 o una compilación nightly.',
          'La App Store clasifica la app para mayores de 17 años.',
        ],
        note: 'Fuentes leídas el 25 de diciembre de 2026. PromptQuorum no ha reproducido ninguno de estos puntos.',
      },
      overview: {
        id: 'what-is-sdai',
        title: '¿Qué es SDAI?',
        content: [
          '**SDAI es un cliente que reúne varias formas de generar imágenes en una app móvil.** Se conecta a tus servidores AUTOMATIC1111, SwarmUI, Easy Diffusion o compatibles con OpenAI, a servicios alojados o ejecuta modelos en el teléfono.',
          'Las imágenes van a una galería local. Controles como prompt negativo, semilla, pasos o LoRA solo aparecen si el motor los admite; el inpainting figura solo para AUTOMATIC1111.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**SDAI está en la App Store, Google Play, F-Droid y GitHub.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'iPhone',
            Detalles: '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            Opción: 'Android',
            Detalles: '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            Opción: 'APK',
            Detalles: '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            Opción: 'Sitio web',
            Detalles: '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            Opción: 'Privacidad',
            Detalles: '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: 'Versión analizada: 1.4.0. Las compilaciones de Android difieren: la de F-Droid no incluye Google MediaPipe. No hemos comprobado qué versión sirve F-Droid ahora.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Se conocen las versiones mínimas; la memoria necesaria depende del modelo.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'iPhone',
            'Lo que dicen las fuentes': 'iOS 17.0 o posterior según la App Store',
          },
          {
            Elemento: 'Android',
            'Lo que dicen las fuentes': 'Android 7.0 o posterior según la configuración de compilación; MNN requiere un dispositivo ARM de 64 bits',
          },
          {
            Elemento: 'Almacenamiento',
            'Lo que dicen las fuentes': 'Los modelos se descargan aparte; el proyecto aconseja varios GB libres para su modelo MNN',
          },
          {
            Elemento: 'Memoria',
            'Lo que dicen las fuentes': 'Modelos y resoluciones mayores piden más; no hallamos un mínimo único',
          },
        ],
        note: 'La app incluye una prueba de rendimiento que el proyecto recomienda antes de generaciones largas.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que describe el proyecto',
        content: [
          '**PromptQuorum no ha probado ninguna de estas funciones.**',
        ],
        items: [
          '**Tu servidor.** AUTOMATIC1111, SwarmUI, Easy Diffusion y servidores compatibles con OpenAI.',
          '**En el teléfono.** MNN y Bonsai en ambos sistemas, Core ML en iPhone, ONNX, MediaPipe y SDXL en Android.',
          '**Servicios en la nube.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai y ArliAI.',
          '**Galería.** Historial local con detalles, compartir y exportar en zip; publicación opcional en Civitai.',
          '**Escalado.** La versión 1.4.0 añade escalado 2x o 4x en el dispositivo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Imágenes de personas, filtros de seguridad y datos',
        content: [
          '**Edita fotos de personas solo con su permiso y no crees imágenes sexuales ni engañosas de personas reales.** SDAI admite una imagen de entrada para generar de imagen a imagen. Ofrece un ajuste NSFW o de verificador de seguridad para AI Horde, Fal.ai y su motor Core ML; lo permitido depende también del modelo y del servicio.',
          'Según la política de privacidad (vigente desde el 14 de noviembre de 2026), la app no tiene anuncios ni telemetría y guarda ajustes e imágenes en el dispositivo. Los proveedores remotos reciben según haga falta prompts, imágenes, ajustes y claves. Publicar en Civitai es opcional y público, y la subida automática está desactivada por defecto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador; PromptQuorum no ha inspeccionado el tráfico de red. Esta página no es asesoramiento jurídico.',
          },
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
            App: '[Draw Things](/es/power-local-llm/draw-things-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Precio / licencia': 'Gratis; opción de nube de pago',
            'Diferencia principal': 'Para dispositivos Apple, incluido Mac, con su propio motor local',
          },
          {
            App: '[Easy Diffusion](/es/power-local-llm/easy-diffusion-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / licencia propia',
            'Diferencia principal': 'Instalación de escritorio que SDAI puede usar como servidor',
          },
        ],
        note: 'Draw Things para generar en local en dispositivos Apple; Easy Diffusion en un ordenador si quieres manejarlo desde el móvil con SDAI. Ninguno se ha probado frente a SDAI.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿SDAI es gratis?',
            a: 'Según el proyecto, la app es gratuita, de código abierto y sin anuncios; las donaciones son voluntarias. Los proveedores alojados pueden cobrar por su servicio.',
          },
          {
            q: '¿SDAI es de Stability AI?',
            a: 'No. El proyecto declara que no está afiliado a Stability AI ni al proyecto Stable Diffusion, ni cuenta con su aval o patrocinio.',
          },
          {
            q: '¿Puedo usar mi cuenta de ChatGPT?',
            a: 'Hay un inicio de sesión beta con código de dispositivo que el proyecto llama no oficial. Se aplican los límites de la cuenta y puede dejar de funcionar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'SDAI es una interfaz flexible y de código abierto para quien quiere una sola app móvil para su servidor de imágenes y pruebas en el dispositivo. Encaja con usuarios cómodos con la configuración y con motores locales aún tempranos. Para un generador local más asentado en iPhone, compara antes Draw Things, y no bases un flujo de trabajo en la opción no oficial de ChatGPT.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — proveedores y descargas, leídos el 25 de diciembre de 2026',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, tabla de plataformas e incidencias',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — versión y archivos APK',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — flujos de datos, vigente desde el 14 de noviembre de 2026',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — notas sobre el acceso no oficial',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Draw Things Review](/es/power-local-llm/draw-things-review) — generación local de imágenes en dispositivos Apple.',
          '[Easy Diffusion Review](/es/power-local-llm/easy-diffusion-review) — una instalación local sencilla de Stable Diffusion en el ordenador.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Image & Video Generation',
    title: 'Avis SDAI : la connexion ChatGPT n’est pas officielle',
    seoTitle: 'SDAI : la connexion ChatGPT reste un accès non officiel',
    intro: 'SDAI est une application open source de génération d’images pour Android et iOS, qui exécute des modèles sur le téléphone ou envoie vos prompts à votre serveur ou à un service cloud. Cet avis s’appuie sur le README, le site, la politique de confidentialité et les versions publiées, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SDAI. La version 1.4.0 est sortie le 5 décembre 2026.',
    metaDescription: 'Avis SDAI : génération d’images open source sur Android et iPhone, en local ou via votre serveur. La connexion ChatGPT passe par un accès non officiel.',
    twitterDescription: 'SDAI crée des images sur le téléphone, via votre serveur ou des API cloud. Ce qui reste en local, ce qui est envoyé et quelle option n’est pas officielle.',
    audience: 'Utilisateurs d’Android et d’iPhone qui veulent générer des images en local ou piloter leur serveur d’images et connaître d’abord les limites.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avis SDAI',
    targetKeywords: [
      'sdai avis',
      'stable diffusion application android',
      'stable diffusion iphone',
      'générateur d’images hors ligne',
      'client mobile automatic1111',
      'sdai connexion chatgpt',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**SDAI est une application gratuite sous licence AGPL pour Android et iOS, qui génère des images avec des modèles sur le téléphone, sur votre serveur ou via des services cloud.** **Sa connexion ChatGPT utilise, selon le projet, un accès non officiel.**',
    quickAnswerTop: {
      fr: {
        question: 'SDAI fonctionne-t-il hors ligne ?',
        answer: 'Oui, avec un moteur embarqué une fois son modèle téléchargé. Le projet liste plusieurs moteurs sur Android et trois sur iPhone, certains en Alpha ou expérimentaux. Les fournisseurs cloud et votre serveur nécessitent une connexion.',
        bullets: [
          'Les moteurs embarqués diffèrent entre Android et iPhone.',
          'Les fournisseurs distants reçoivent vos prompts, images d’entrée et réglages.',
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
        label: 'Avant d’installer SDAI',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SDAI ?',
        anchor: 'what-is-sdai',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Ce que décrit le projet',
        anchor: 'key-features',
      },
      {
        label: 'Images de personnes, filtres de sécurité et données',
        anchor: 'privacy',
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
        label: 'À lire aussi',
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
            text: 'SDAI est une application mobile de génération d’images avec des modèles embarqués, votre serveur d’images ou des services hébergés.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’application, choisissez où créer les images, téléchargez un modèle ou saisissez une adresse de serveur ou une clé API, puis écrivez un prompt.',
          },
        ],
        items: [
          'Maintenance : la version 1.4.0 date du 5 décembre 2026 ; aucun avertissement d’abandon ne s’applique.',
          'Licence : AGPL-3.0-only ; les modèles et services ont leurs conditions.',
          'Moteurs locaux : MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML et Bonsai selon la plateforme.',
          'Coût : selon le projet, l’application est gratuite et sans publicité ; les fournisseurs cloud peuvent facturer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni exécuté SDAI et n’a jugé ni la qualité ni la vitesse. Les capacités décrites viennent du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer SDAI',
        content: '**Décidez d’abord où les images seront créées : téléphone, ordinateur ou cloud.**',
        items: [
          'Le projet qualifie la génération embarquée de bêta sur iOS, et d’expérimentale et dépendante de l’appareil sur Android.',
          'Le fournisseur ChatGPT OAuth est en bêta, limité au texte vers image et repose sur un accès non officiel.',
          'Si votre serveur utilise AUTOMATIC1111 : sa dernière version, la 1.10.1, date de février 2025 et le projet n’est peut-être plus maintenu.',
          'Un ticket ouvert sur GitHub signale l’échec de la génération à distance sur Android avec la version 1.3.1 ou une version nightly.',
          'L’App Store classe l’application 17 ans et plus.',
        ],
        note: 'Sources lues le 25 décembre 2026. PromptQuorum n’a reproduit aucun de ces points.',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'Qu’est-ce que SDAI ?',
        content: [
          '**SDAI est un client qui réunit plusieurs moyens de générer des images dans une application mobile.** Il se connecte à vos serveurs AUTOMATIC1111, SwarmUI, Easy Diffusion ou compatibles OpenAI, à des services hébergés, ou exécute des modèles sur le téléphone.',
          'Les images vont dans une galerie locale. Les réglages comme le prompt négatif, la graine, les étapes ou les LoRA ne sont disponibles que si le moteur les prend en charge ; la retouche par masque n’est indiquée que pour AUTOMATIC1111.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**SDAI est disponible sur l’App Store, Google Play, F-Droid et GitHub.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'iPhone',
            Détails: '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            Option: 'Android',
            Détails: '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            Option: 'APK',
            Détails: '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            Option: 'Site web',
            Détails: '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            Option: 'Confidentialité',
            Détails: '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            Option: 'Code source',
            Détails: '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: 'Version étudiée : 1.4.0. Les versions Android diffèrent : celle de F-Droid n’inclut pas Google MediaPipe. Nous n’avons pas vérifié la version actuellement servie par F-Droid.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Les versions minimales sont connues ; la mémoire nécessaire dépend du modèle.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'iPhone',
            'Ce que disent les sources': 'iOS 17.0 ou plus récent selon l’App Store',
          },
          {
            'Élément': 'Android',
            'Ce que disent les sources': 'Android 7.0 ou plus récent selon la configuration de compilation ; MNN exige un appareil ARM 64 bits',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': 'Modèles téléchargés à part ; le projet conseille plusieurs Go libres pour son modèle MNN',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Les grands modèles et hautes résolutions en demandent plus ; aucun minimum unique trouvé',
          },
        ],
        note: 'L’application intègre un test de performance que le projet conseille avant les longues générations.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrit le projet',
        content: [
          '**PromptQuorum n’a testé aucune de ces fonctions.**',
        ],
        items: [
          '**Votre serveur.** AUTOMATIC1111, SwarmUI, Easy Diffusion et serveurs compatibles OpenAI.',
          '**Sur le téléphone.** MNN et Bonsai sur les deux systèmes, Core ML sur iPhone, ONNX, MediaPipe et SDXL sur Android.',
          '**Services cloud.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai et ArliAI.',
          '**Galerie.** Historique local avec détails, partage et export zip ; publication facultative sur Civitai.',
          '**Agrandissement.** La version 1.4.0 ajoute l’agrandissement 2x ou 4x sur l’appareil.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Images de personnes, filtres de sécurité et données',
        content: [
          '**Ne retouchez des photos de personnes qu’avec leur accord et ne créez pas d’images sexuelles ou trompeuses de personnes réelles.** SDAI accepte une image d’entrée pour la génération image vers image. Il propose un réglage NSFW ou de filtre de sécurité pour AI Horde, Fal.ai et son moteur Core ML ; ce qui est permis dépend aussi du modèle et du service.',
          'Selon la politique de confidentialité (en vigueur depuis le 14 novembre 2026), l’application n’a ni publicité ni télémétrie et conserve réglages et images sur l’appareil. Les fournisseurs distants reçoivent au besoin prompts, images, réglages et clés. La publication sur Civitai est facultative, publique et l’envoi automatique est désactivé par défaut.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur ; PromptQuorum n’a pas inspecté le trafic réseau. Cette page ne constitue pas un conseil juridique.',
          },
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
            Appli: '[Draw Things](/fr/power-local-llm/draw-things-review)',
            Plateformes: 'Mac, iPhone, iPad',
            'Prix / licence': 'Gratuit ; option cloud payante',
            'Différence principale': 'Pour les appareils Apple, Mac compris, avec son propre moteur local',
          },
          {
            Appli: '[Easy Diffusion](/fr/power-local-llm/easy-diffusion-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / licence propre',
            'Différence principale': 'Installation de bureau que SDAI peut utiliser comme serveur',
          },
        ],
        note: 'Draw Things pour générer en local sur les appareils Apple ; Easy Diffusion sur un ordinateur si vous voulez le piloter depuis le téléphone avec SDAI. Aucun n’a été testé face à SDAI.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'SDAI est-il gratuit ?',
            a: 'Selon le projet, l’application est gratuite, open source et sans publicité ; les dons sont facultatifs. Les fournisseurs hébergés peuvent facturer leur service.',
          },
          {
            q: 'SDAI vient-il de Stability AI ?',
            a: 'Non. Le projet déclare n’être ni affilié à Stability AI ou au projet Stable Diffusion, ni approuvé ou parrainé par eux.',
          },
          {
            q: 'Puis-je utiliser mon compte ChatGPT ?',
            a: 'Une connexion bêta par code appareil existe, que le projet qualifie de non officielle. Les limites du compte s’appliquent et elle peut cesser de fonctionner.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SDAI est une interface open source et souple pour qui veut une seule application mobile pour son serveur d’images et des essais embarqués. Elle convient aux utilisateurs à l’aise avec la configuration et des moteurs locaux encore jeunes. Pour un générateur local plus établi sur iPhone, comparez d’abord Draw Things, et ne bâtissez pas un flux de travail sur l’option ChatGPT non officielle.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — fournisseurs et téléchargements, lus le 25 décembre 2026',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, tableau des plateformes et tickets',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — version et fichiers APK',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — flux de données, en vigueur au 14 novembre 2026',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — notes sur la connexion non officielle',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Draw Things Review](/fr/power-local-llm/draw-things-review) — génération d’images en local sur les appareils Apple.',
          '[Easy Diffusion Review](/fr/power-local-llm/easy-diffusion-review) — une installation locale simple de Stable Diffusion sur ordinateur.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Image & Video Generation',
    title: 'SDAIレビュー: ChatGPTログインは非公式の方式',
    seoTitle: 'SDAIレビュー: ChatGPTログインは非公式の接続方式',
    intro: 'SDAIはAndroidとiOS向けのオープンソース画像生成アプリで、スマホ上でモデルを動かすか、自分のサーバーやクラウドサービスにプロンプトを送ります。本レビューは2026年12月25日に確認したREADME、公式サイト、プライバシーポリシー、リリースに基づきます。PromptQuorumはSDAIをインストールも試用もしていません。バージョン1.4.0は2026年12月5日に公開されました。',
    metaDescription: 'SDAIレビュー。AndroidとiPhoneで使えるオープンソースの画像生成アプリで、端末内でも自分のサーバーでも生成可能。ChatGPTログインは非公式の接続方式です。',
    twitterDescription: 'SDAIはスマホ内、自分のサーバー、クラウドAPIで画像を作れます。何が端末内で動き、何が送信され、どの機能が非公式かを整理します。',
    audience: '端末内で画像生成したい、または自分の画像サーバーをスマホから操作したいAndroid・iPhoneユーザーで、先に制限を知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SDAI レビュー',
    targetKeywords: [
      'sdai レビュー',
      'stable diffusion android アプリ',
      'stable diffusion iphone',
      'オフライン 画像生成 スマホ',
      'automatic1111 スマホ',
      'sdai chatgpt ログイン',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**SDAIはAndroidとiOS向けの無料でAGPLライセンスのアプリで、スマホ上のモデル、自分のサーバー、クラウドサービスで画像を生成します。** **ChatGPTログインは、プロジェクトが非公式と説明する接続方式です。**',
    quickAnswerTop: {
      ja: {
        question: 'SDAIはオフラインで使えますか？',
        answer: '端末内エンジンとそのモデルをダウンロードしておけば使えます。Androidは複数、iPhoneは3種類が挙げられ、一部はAlphaや実験的扱いです。クラウドと自分のサーバーには通信が必要です。',
        bullets: [
          '端末内エンジンはAndroidとiPhoneで異なります。',
          '外部の提供元にはプロンプト、入力画像、設定が送られます。',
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
        label: 'SDAIをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'SDAIとは',
        anchor: 'what-is-sdai',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: 'プロジェクトが説明する機能',
        anchor: 'key-features',
      },
      {
        label: '人物の画像、安全設定、データ',
        anchor: 'privacy',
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
        label: '出典',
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
            text: 'SDAIは、端末内モデル、自分の画像サーバー、ホスト型サービスで画像を生成するスマホアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れて生成場所を選び、モデルをダウンロードするかサーバーアドレスやAPIキーを入力し、プロンプトを書きます。',
          },
        ],
        items: [
          '保守状況: バージョン1.4.0は2026年12月5日公開で、更新停止の警告は不要です。',
          'ライセンス: AGPL-3.0-only。モデルとサービスには別の条件があります。',
          '端末内エンジン: 機種によりMNN、ONNX、MediaPipe、stable-diffusion.cpp、Core ML、Bonsai。',
          '費用: プロジェクトによるとアプリは無料で広告なし。クラウド事業者は有料の場合があります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはSDAIをインストール・実行しておらず、画質や速度も評価していません。機能の説明はプロジェクトによるものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SDAIをインストールする前に',
        content: '**まず画像をどこで作るか、スマホ、PC、クラウドから決めてください。**',
        items: [
          '端末内生成は、iOSではベータ、Androidでは実験的で機種に左右されるとされています。',
          'ChatGPT OAuthはベータで、テキストから画像のみ、非公式の接続方式に依存します。',
          'サーバーがAUTOMATIC1111の場合、最新リリース1.10.1は2025年2月のもので、保守が止まっている可能性があります。',
          'GitHubの未解決の報告に、Androidのバージョン1.3.1またはnightly版でリモート生成が失敗するというものがあります。',
          'App Storeの年齢区分は17歳以上です。',
        ],
        note: '情報は2026年12月25日に確認しました。これらの点はPromptQuorumでは再現していません。',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'SDAIとは',
        content: [
          '**SDAIは複数の画像生成手段を一つのスマホアプリにまとめたクライアントです。** 自分のAUTOMATIC1111、SwarmUI、Easy Diffusion、OpenAI互換サーバーやホスト型サービスに接続するか、端末内でモデルを動かします。',
          '生成画像は端末内ギャラリーに保存されます。ネガティブプロンプト、シード、ステップ数、LoRAなどは対応する方式のみで、インペイントはAUTOMATIC1111向けに記載されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**SDAIはApp Store、Google Play、F-Droid、GitHubで入手できます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '内容': '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            '項目': 'Android',
            '内容': '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app)、[F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            '項目': 'APK',
            '内容': '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            '項目': '公式サイト',
            '内容': '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: '確認したバージョンは1.4.0です。Android版はビルドで異なり、F-Droid版にはGoogle MediaPipeがありません。F-Droidが現在配布する版は確認していません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**最低OSバージョンは分かりますが、必要なメモリはモデル次第です。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '出典の記載': 'App StoreによるとiOS 17.0以降',
          },
          {
            '項目': 'Android',
            '出典の記載': 'ビルド設定によるとAndroid 7.0以降。MNNは64ビットARM端末が必要',
          },
          {
            '項目': 'ストレージ',
            '出典の記載': 'モデルは別途ダウンロード。MNNモデルには数GBの空きが推奨されています',
          },
          {
            '項目': 'メモリ',
            '出典の記載': '大きなモデルや解像度ほど必要。共通の最小値は見当たりません',
          },
        ],
        note: 'アプリには端末のベンチマーク機能があり、長い生成の前に実行するよう案内されています。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        content: [
          '**以下の機能はPromptQuorumではテストしていません。**',
        ],
        items: [
          '**自分のサーバー。** AUTOMATIC1111、SwarmUI、Easy Diffusion、OpenAI互換の画像サーバー。',
          '**スマホ上。** MNNとBonsaiは両OS、Core MLはiPhone、ONNX・MediaPipe・SDXLはAndroid。',
          '**クラウド。** AI Horde、Hugging Face、OpenAI、ChatGPT OAuth、Stability AI、Fal.ai、ArliAI。',
          '**ギャラリー。** 端末内の履歴、詳細表示、共有、zip書き出し。Civitaiへの投稿は任意。',
          '**拡大。** 1.4.0で端末内の2倍・4倍アップスケールが追加されました。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '人物の画像、安全設定、データ',
        content: [
          '**人物の写真は本人の許可を得て編集し、実在の人の性的な画像や誤解を招く画像は作らないでください。** SDAIは入力画像から画像を生成できます。AI Horde、Fal.ai、Core MLエンジンにはNSFWや安全チェックの設定があり、何が許されるかはモデルとサービスにもよります。',
          'プライバシーポリシー（2026年11月14日施行）によると、広告やテレメトリはなく、設定と画像は端末に保存されます。外部の提供元には必要に応じてプロンプト、入力画像、設定、キーが送られます。Civitaiへの投稿は任意で公開され、自動投稿は初期設定で無効です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明で、PromptQuorumは通信を検証していません。本ページは法的助言ではありません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Draw Things](/ja/power-local-llm/draw-things-review)',
            '対応環境': 'Mac, iPhone, iPad',
            '価格・ライセンス': '無料、有料クラウドあり',
            '主な違い': 'MacもふくむApple端末向けで独自のローカルエンジン',
          },
          {
            'アプリ': '[Easy Diffusion](/ja/power-local-llm/easy-diffusion-review)',
            '対応環境': 'Windows, Mac, Linux',
            '価格・ライセンス': '無料 / 独自ライセンス',
            '主な違い': 'SDAIのサーバーにできるPC向けの導入版',
          },
        ],
        note: 'Apple端末でローカル生成するならDraw Things、PCのEasy Diffusionをスマホから操作するならSDAI経由で。いずれもSDAIとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'SDAIは無料ですか？',
            a: 'プロジェクトによると、無料のオープンソースで広告はなく、寄付は任意です。外部の提供元は利用料がかかる場合があります。',
          },
          {
            q: 'SDAIはStability AI製ですか？',
            a: 'いいえ。Stability AIやStable Diffusionプロジェクトとの提携、承認、後援はないと明記されています。',
          },
          {
            q: 'ChatGPTのアカウントは使えますか？',
            a: '端末コードによるベータ版ログインがありますが、非公式とされています。アカウントの制限が適用され、使えなくなる可能性があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'SDAIは、自分の画像サーバーと端末内の実験を一つのアプリで扱いたい人向けの、柔軟なオープンソースの操作アプリです。設定や発展途上のローカルエンジンに抵抗がない人に向きます。iPhoneでより実績のあるローカル生成を求めるなら先にDraw Thingsを比較し、非公式のChatGPT機能に作業を依存させないでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — 提供元とダウンロード、2026年12月25日確認',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README、対応表、Issue',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — バージョンとAPK',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — データの流れ、2026年11月14日施行',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — 非公式ログインの注意',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Draw Things Review](/ja/power-local-llm/draw-things-review) — Apple端末でのローカル画像生成。',
          '[Easy Diffusion Review](/ja/power-local-llm/easy-diffusion-review) — PCで手軽に使えるローカルStable Diffusion。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    theme: 'Image & Video Generation',
    title: 'Análise do SDAI: o login com ChatGPT não é oficial',
    seoTitle: 'Análise do SDAI: o acesso via ChatGPT não é oficial',
    intro: 'O SDAI é um aplicativo de código aberto para gerar imagens no Android e no iOS, que roda modelos no celular ou envia seus prompts para o seu servidor ou um serviço na nuvem. Esta análise se baseia no README, no site, na política de privacidade e nas versões publicadas, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o SDAI. A versão 1.4.0 saiu em 5 de dezembro de 2026.',
    metaDescription: 'Análise do SDAI: geração de imagens de código aberto no Android e iPhone, localmente ou pelo seu servidor. O login com ChatGPT usa via não oficial.',
    twitterDescription: 'O SDAI cria imagens no celular, pelo seu servidor ou por APIs na nuvem. O que fica local, o que é enviado e qual opção não é oficial.',
    audience: 'Usuários de Android e iPhone que querem gerar imagens localmente ou controlar o próprio servidor pelo celular e conhecer antes os limites.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do SDAI',
    targetKeywords: [
      'sdai análise',
      'stable diffusion app android',
      'stable diffusion iphone',
      'gerador de imagens offline',
      'cliente móvel automatic1111',
      'sdai login chatgpt',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**O SDAI é um aplicativo gratuito com licença AGPL para Android e iOS que gera imagens com modelos no celular, no seu servidor ou por serviços na nuvem.** **O login com ChatGPT usa, segundo o projeto, uma via não oficial.**',
    quickAnswerTop: {
      pt: {
        question: 'O SDAI funciona offline?',
        answer: 'Sim, com um mecanismo no próprio aparelho depois de baixar o modelo. O projeto lista vários no Android e três no iPhone, alguns em Alpha ou experimentais. Provedores na nuvem e o seu servidor exigem conexão.',
        bullets: [
          'Os mecanismos no aparelho diferem entre Android e iPhone.',
          'Provedores remotos recebem seus prompts, imagens de entrada e ajustes.',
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
        label: 'Antes de instalar o SDAI',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o SDAI?',
        anchor: 'what-is-sdai',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'O que o projeto descreve',
        anchor: 'key-features',
      },
      {
        label: 'Imagens de pessoas, filtros de segurança e dados',
        anchor: 'privacy',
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
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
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
            text: 'O SDAI é um app móvel para gerar imagens com modelos no aparelho, o seu servidor de imagens ou serviços hospedados.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, escolhe onde as imagens serão criadas, baixa um modelo ou informa o endereço do servidor ou uma chave de API e escreve um prompt.',
          },
        ],
        items: [
          'Manutenção: a versão 1.4.0 é de 5 de dezembro de 2026; não cabe aviso de abandono.',
          'Licença: AGPL-3.0-only; modelos e serviços têm seus próprios termos.',
          'Mecanismos locais: MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML e Bonsai, conforme a plataforma.',
          'Custo: segundo o projeto, o app é gratuito e sem anúncios; provedores na nuvem podem cobrar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou nem executou o SDAI e não avaliou qualidade ou velocidade. As capacidades descritas vêm do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o SDAI',
        content: '**Primeiro decida onde as imagens serão criadas: celular, computador ou nuvem.**',
        items: [
          'O projeto classifica a geração no aparelho como beta no iOS e experimental e dependente do dispositivo no Android.',
          'O provedor ChatGPT OAuth está em beta, só cria imagens a partir de texto e depende de uma via não oficial.',
          'Se o seu servidor usa AUTOMATIC1111: a versão mais recente, 1.10.1, é de fevereiro de 2025 e o projeto pode estar sem manutenção.',
          'Uma issue aberta no GitHub relata que a geração remota falha no Android com a versão 1.3.1 ou uma build nightly.',
          'A App Store classifica o app para maiores de 17 anos.',
        ],
        note: 'Fontes lidas em 25 de dezembro de 2026. O PromptQuorum não reproduziu nenhum desses pontos.',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'O que é o SDAI?',
        content: [
          '**O SDAI é um cliente que reúne várias formas de gerar imagens em um app móvel.** Ele se conecta aos seus servidores AUTOMATIC1111, SwarmUI, Easy Diffusion ou compatíveis com OpenAI, a serviços hospedados, ou roda modelos no celular.',
          'As imagens ficam em uma galeria local. Controles como prompt negativo, seed, passos ou LoRA só aparecem quando o mecanismo oferece; o inpainting é listado apenas para AUTOMATIC1111.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O SDAI está na App Store, no Google Play, no F-Droid e no GitHub.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'iPhone',
            Detalhes: '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            Opção: 'Android',
            Detalhes: '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            Opção: 'APK',
            Detalhes: '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            Opção: 'Site',
            Detalhes: '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: 'Versão analisada: 1.4.0. As compilações Android diferem: a do F-Droid não traz o Google MediaPipe. Não verificamos qual versão o F-Droid oferece agora.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**As versões mínimas são conhecidas; a memória necessária depende do modelo.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'iPhone',
            'O que dizem as fontes': 'iOS 17.0 ou mais recente, segundo a App Store',
          },
          {
            Item: 'Android',
            'O que dizem as fontes': 'Android 7.0 ou mais recente, segundo a configuração de compilação; o MNN exige aparelho ARM de 64 bits',
          },
          {
            Item: 'Armazenamento',
            'O que dizem as fontes': 'Modelos baixados à parte; o projeto recomenda vários GB livres para o modelo MNN',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Modelos e resoluções maiores exigem mais; nenhum mínimo único encontrado',
          },
        ],
        note: 'O app inclui um teste de desempenho que o projeto sugere antes de gerações longas.',
      },
      features: {
        id: 'key-features',
        title: 'O que o projeto descreve',
        content: [
          '**O PromptQuorum não testou nenhum destes recursos.**',
        ],
        items: [
          '**Seu servidor.** AUTOMATIC1111, SwarmUI, Easy Diffusion e servidores compatíveis com OpenAI.',
          '**No celular.** MNN e Bonsai nos dois sistemas, Core ML no iPhone, ONNX, MediaPipe e SDXL no Android.',
          '**Serviços na nuvem.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai e ArliAI.',
          '**Galeria.** Histórico local com detalhes, compartilhamento e exportação em zip; publicação opcional no Civitai.',
          '**Ampliação.** A versão 1.4.0 acrescenta ampliação 2x ou 4x no aparelho.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Imagens de pessoas, filtros de segurança e dados',
        content: [
          '**Edite fotos de pessoas somente com a permissão delas e não crie imagens sexuais ou enganosas de pessoas reais.** O SDAI aceita uma imagem de entrada para gerar imagem a partir de imagem. Há um ajuste de NSFW ou verificador de segurança para AI Horde, Fal.ai e o mecanismo Core ML; o que é permitido depende também do modelo e do serviço.',
          'Segundo a política de privacidade (vigente desde 14 de novembro de 2026), o app não tem anúncios nem telemetria e mantém ajustes e imagens no aparelho. Provedores remotos recebem, conforme necessário, prompts, imagens, ajustes e chaves. Publicar no Civitai é opcional e público, e o envio automático vem desativado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor; o PromptQuorum não inspecionou o tráfego de rede. Esta página não é aconselhamento jurídico.',
          },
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
            App: '[Draw Things](/pt/power-local-llm/draw-things-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Preço / licença': 'Grátis; opção de nuvem paga',
            'Principal diferença': 'Para aparelhos Apple, incluindo Mac, com mecanismo local próprio',
          },
          {
            App: '[Easy Diffusion](/pt/power-local-llm/easy-diffusion-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / licença própria',
            'Principal diferença': 'Instalação de desktop que o SDAI pode usar como servidor',
          },
        ],
        note: 'Draw Things para gerar localmente em aparelhos Apple; Easy Diffusion em um computador se quiser controlá-lo pelo celular com o SDAI. Nenhum foi testado contra o SDAI.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O SDAI é gratuito?',
            a: 'Segundo o projeto, o app é gratuito, de código aberto e sem anúncios; doações são opcionais. Provedores hospedados podem cobrar pelo serviço.',
          },
          {
            q: 'O SDAI é da Stability AI?',
            a: 'Não. O projeto declara não ser afiliado à Stability AI nem ao projeto Stable Diffusion, nem endossado ou patrocinado por eles.',
          },
          {
            q: 'Posso usar minha conta do ChatGPT?',
            a: 'Há um login beta por código de dispositivo que o projeto chama de não oficial. Valem os limites da conta e ele pode parar de funcionar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O SDAI é um front end flexível e de código aberto para quem quer um único app no celular para o próprio servidor de imagens e testes no aparelho. Serve a usuários à vontade com configuração e mecanismos locais ainda novos. Para um gerador local mais consolidado no iPhone, compare antes o Draw Things, e não baseie um fluxo de trabalho na opção não oficial do ChatGPT.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — provedores e downloads, lidos em 25 de dezembro de 2026',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, tabela de plataformas e issues',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — versão e arquivos APK',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — fluxos de dados, vigente desde 14 de novembro de 2026',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — notas sobre o login não oficial',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Draw Things Review](/pt/power-local-llm/draw-things-review) — geração local de imagens em aparelhos Apple.',
          '[Easy Diffusion Review](/pt/power-local-llm/easy-diffusion-review) — uma instalação local simples do Stable Diffusion no computador.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Image & Video Generation',
    title: 'SDAI 评测：ChatGPT 登录方式并非官方接口',
    seoTitle: 'SDAI 评测：ChatGPT 登录使用非官方接口',
    intro: 'SDAI 是一款面向 Android 和 iOS 的开源图像生成应用，可以在手机上运行模型，也可以把提示词发给您自己的服务器或云服务。本文依据 2026 年 12 月 25 日读取的 README、官网、隐私政策和发布记录撰写；PromptQuorum 没有安装或测试过 SDAI。1.4.0 版于 2026 年 12 月 5 日发布。',
    metaDescription: 'SDAI 评测：Android 和 iPhone 上的开源图像生成应用，可在手机本地运行模型，也可连接自己的服务器或云服务。其中 ChatGPT 登录走的是非官方接口，使用前需了解。',
    twitterDescription: 'SDAI 可在手机本地、自建服务器或云 API 上生成图像。哪些在本地运行、哪些会发送出去、哪个功能并非官方。',
    audience: '想在手机上本地生成图像，或用手机控制自己图像服务器，并希望先了解限制的 Android 和 iPhone 用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SDAI 评测',
    targetKeywords: [
      'sdai 评测',
      'stable diffusion 安卓应用',
      'stable diffusion iphone',
      '手机离线画图',
      'automatic1111 手机客户端',
      'sdai chatgpt 登录',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**SDAI 是一款免费、AGPL 许可的 Android 和 iOS 应用，可用手机上的模型、您自己的服务器或云服务生成图像。** **项目称其 ChatGPT 登录使用非官方接口。**',
    quickAnswerTop: {
      zh: {
        question: 'SDAI 能离线使用吗？',
        answer: '可以，下载好模型后使用设备端引擎即可。项目列出 Android 有多种、iPhone 有三种，部分标为 Alpha 或实验性。云服务和自建服务器需要联网。',
        bullets: [
          'Android 和 iPhone 的设备端引擎不同。',
          '远程服务会收到您的提示词、输入图片和设置。',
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
        label: '安装 SDAI 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'SDAI 是什么？',
        anchor: 'what-is-sdai',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '项目描述的功能',
        anchor: 'key-features',
      },
      {
        label: '人物图像、安全设置与数据',
        anchor: 'privacy',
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
            text: 'SDAI 是一款手机图像生成应用，可用设备端模型、您自己的图像服务器或托管服务。',
          },
          {
            type: 'plain-terms',
            text: '安装应用，选择在哪里生成图像，下载模型或填写服务器地址或 API 密钥，然后输入提示词。',
          },
        ],
        items: [
          '维护状态：1.4.0 版发布于 2026 年 12 月 5 日，无需停更提示。',
          '许可：AGPL-3.0-only；模型和服务另有条款。',
          '本地引擎：按平台提供 MNN、ONNX、MediaPipe、stable-diffusion.cpp、Core ML 和 Bonsai。',
          '费用：项目称应用免费且无广告；云服务商可能收费。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装或运行过 SDAI，也没有评价画质或速度。功能说明均来自项目方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 SDAI 之前',
        content: '**先决定图像在哪里生成：手机、电脑还是云端。**',
        items: [
          '项目称设备端生成在 iOS 上为测试版，在 Android 上为实验性且取决于机型。',
          'ChatGPT OAuth 为测试版，仅支持文生图，依赖非官方接口。',
          '如果您的服务器运行 AUTOMATIC1111：最新版本 1.10.1 发布于 2025 年 2 月，可能已无人维护。',
          'GitHub 上有一条未关闭的问题称，Android 上 1.3.1 版或 nightly 版的远程生成会失败。',
          'App Store 将该应用定为 17+。',
        ],
        note: '资料读取于 2026 年 12 月 25 日。PromptQuorum 没有复现其中任何一点。',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'SDAI 是什么？',
        content: [
          '**SDAI 是把多种图像生成后端集中到一个手机应用的客户端。** 它可连接您自己的 AUTOMATIC1111、SwarmUI、Easy Diffusion 或兼容 OpenAI 的服务器和托管服务，也可在手机上运行模型。',
          '生成的图像保存在本地图库。反向提示词、种子、步数或 LoRA 等选项仅在后端支持时出现；局部重绘只列在 AUTOMATIC1111 下。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**SDAI 可从 App Store、Google Play、F-Droid 和 GitHub 获取。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'iPhone',
            '说明': '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            '项目': 'Android',
            '说明': '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app)、[F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            '项目': 'APK',
            '说明': '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            '项目': '官网',
            '说明': '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            '项目': '隐私政策',
            '说明': '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            '项目': '源代码',
            '说明': '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: '本文考察版本：1.4.0。Android 构建版本有差异：F-Droid 版不含 Google MediaPipe。我们未核查 F-Droid 目前提供的版本号。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**最低系统版本已知；所需内存取决于模型。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': 'iPhone',
            '来源说法': '据 App Store 需 iOS 17.0 或更高',
          },
          {
            '项目': 'Android',
            '来源说法': '据构建配置需 Android 7.0 或更高；MNN 需要 64 位 ARM 设备',
          },
          {
            '项目': '存储空间',
            '来源说法': '模型另行下载；项目建议为其 MNN 模型留出数 GB 空间',
          },
          {
            '项目': '内存',
            '来源说法': '模型和分辨率越大需求越高；未见统一下限',
          },
        ],
        note: '应用内置设备性能测试，项目建议在长时间生成前先运行。',
      },
      features: {
        id: 'key-features',
        title: '项目描述的功能',
        content: [
          '**以下功能均未经 PromptQuorum 测试。**',
        ],
        items: [
          '**自建服务器。** AUTOMATIC1111、SwarmUI、Easy Diffusion 和兼容 OpenAI 的图像服务器。',
          '**手机本地。** MNN 和 Bonsai 支持两个系统，Core ML 用于 iPhone，ONNX、MediaPipe 和 SDXL 用于 Android。',
          '**云服务。** AI Horde、Hugging Face、OpenAI、ChatGPT OAuth、Stability AI、Fal.ai 和 ArliAI。',
          '**图库。** 本地历史记录、图片详情、分享和 zip 导出；可选发布到 Civitai。',
          '**放大。** 1.4.0 版新增设备端 2 倍或 4 倍放大。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '人物图像、安全设置与数据',
        content: [
          '**编辑他人照片须经本人同意，请勿制作真实人物的色情或欺骗性图像。** SDAI 支持以输入图片进行图生图。AI Horde、Fal.ai 和 Core ML 引擎提供 NSFW 或安全检查设置；允许什么还取决于所用模型和服务。',
          '隐私政策（2026 年 11 月 14 日生效）称应用无广告、无遥测，设置和图像保存在设备上。远程服务按需接收提示词、输入图片、设置和密钥。发布到 Civitai 是可选且公开的，自动上传默认关闭。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发者说明，PromptQuorum 没有检查网络流量。本页不构成法律意见。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格/许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Draw Things](/zh/power-local-llm/draw-things-review)',
            '平台': 'Mac, iPhone, iPad',
            '价格/许可证': '免费，另有付费云服务',
            '主要区别': '面向苹果设备（含 Mac），自带本地引擎',
          },
          {
            '应用': '[Easy Diffusion](/zh/power-local-llm/easy-diffusion-review)',
            '平台': 'Windows, Mac, Linux',
            '价格/许可证': '免费 / 自定义许可',
            '主要区别': '可供 SDAI 作为服务器使用的电脑端安装',
          },
        ],
        note: '在苹果设备上本地生成可选 Draw Things；想用手机经 SDAI 控制电脑，可运行 Easy Diffusion。两者均未与 SDAI 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'SDAI 免费吗？',
            a: '项目称应用免费、开源、无广告，捐赠自愿。托管服务商可能对其服务收费。',
          },
          {
            q: 'SDAI 是 Stability AI 出品吗？',
            a: '不是。项目声明与 Stability AI 和 Stable Diffusion 项目无关联，也未获其认可或赞助。',
          },
          {
            q: '可以用我的 ChatGPT 账号吗？',
            a: '有一个设备代码登录的测试功能，项目称其为非官方。受账号限制，也可能随时失效。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'SDAI 是灵活的开源手机前端，适合想用一个应用管理自建图像服务器并尝试设备端生成的人。它适合不怕配置、能接受早期本地引擎的用户。想在 iPhone 上要更成熟的本地生成器，请先比较 Draw Things，也不要把工作流建立在非官方的 ChatGPT 功能上。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — 服务商与下载，读取于 2026 年 12 月 25 日',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README、平台表与问题列表',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — 版本与 APK 文件',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — 数据流向，2026 年 11 月 14 日生效',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — 非官方登录说明',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Draw Things Review](/zh/power-local-llm/draw-things-review) — 在苹果设备上本地生成图像。',
          '[Easy Diffusion Review](/zh/power-local-llm/easy-diffusion-review) — 在电脑上简单安装本地 Stable Diffusion。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。',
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
    theme: 'Image & Video Generation',
    title: 'مراجعة SDAI: تسجيل الدخول عبر ChatGPT غير رسمي',
    seoTitle: 'مراجعة SDAI: الدخول عبر ChatGPT يستخدم واجهة غير رسمية',
    intro: 'SDAI تطبيق مفتوح المصدر لتوليد الصور على Android وiOS، يشغّل النماذج على الهاتف أو يرسل أوامرك إلى خادمك أو إلى خدمة سحابية. تستند هذه المراجعة إلى README والموقع وسياسة الخصوصية والإصدارات التي قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره. صدر الإصدار 1.4.0 في 5 ديسمبر 2026.',
    metaDescription: 'مراجعة SDAI: توليد صور مفتوح المصدر على Android وiPhone محليًا أو عبر خادمك. تسجيل الدخول عبر ChatGPT يستخدم واجهة غير رسمية.',
    twitterDescription: 'يولّد SDAI الصور على الهاتف أو عبر خادمك أو واجهات سحابية. ما يعمل محليًا وما يُرسل وأي خيار غير رسمي.',
    audience: 'مستخدمو Android وiPhone الذين يريدون توليد الصور على الجهاز أو التحكم بخادم صورهم من الهاتف ومعرفة القيود أولًا.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة SDAI',
    targetKeywords: [
      'مراجعة sdai',
      'تطبيق stable diffusion لأندرويد',
      'stable diffusion على iphone',
      'توليد صور دون إنترنت',
      'عميل automatic1111 للهاتف',
      'sdai تسجيل الدخول chatgpt',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**SDAI تطبيق مجاني برخصة AGPL لنظامي Android وiOS يولّد الصور بنماذج على الهاتف أو على خادمك أو عبر خدمات سحابية.** **وخيار الدخول عبر ChatGPT يستخدم، بحسب المشروع، واجهة غير رسمية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل SDAI دون اتصال؟',
        answer: 'نعم مع محرك على الجهاز بعد تنزيل نموذجه. يذكر المشروع عدة محركات على Android وثلاثة على iPhone، وبعضها Alpha أو تجريبي. أما الخدمات السحابية وخادمك فتحتاج إلى اتصال.',
        bullets: [
          'تختلف محركات الجهاز بين Android وiPhone.',
          'تتلقى الخدمات البعيدة أوامرك وصور الإدخال والإعدادات.',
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
        label: 'قبل تثبيت SDAI',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو SDAI؟',
        anchor: 'what-is-sdai',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ما يصفه المشروع',
        anchor: 'key-features',
      },
      {
        label: 'صور الأشخاص وإعدادات الأمان والبيانات',
        anchor: 'privacy',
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
            text: 'SDAI تطبيق للهاتف لتوليد الصور بنماذج على الجهاز أو بخادم صورك أو بخدمات مستضافة.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتختار مكان توليد الصور وتنزّل نموذجًا أو تدخل عنوان الخادم أو مفتاح API ثم تكتب الأمر.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.4.0 بتاريخ 5 ديسمبر 2026، ولا حاجة إلى تحذير بتوقف المشروع.',
          'الرخصة: AGPL-3.0-only، وللنماذج والخدمات شروطها.',
          'المحركات المحلية: MNN وONNX وMediaPipe وstable-diffusion.cpp وCore ML وBonsai بحسب النظام.',
          'التكلفة: يقول المشروع إن التطبيق مجاني وبلا إعلانات، وقد تتقاضى الخدمات السحابية رسومًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق SDAI ولم يشغّله ولم يقيّم الجودة أو السرعة. ما ورد عن القدرات مصدره المشروع.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت SDAI',
        content: '**قرر أولًا أين تُولَّد الصور: على الهاتف أم الحاسوب أم السحابة.**',
        items: [
          'يصف المشروع التوليد على الجهاز بأنه تجريبي أولي على iOS وتجريبي ويعتمد على الجهاز على Android.',
          'مزود ChatGPT OAuth في المرحلة التجريبية، ويقتصر على النص إلى صورة، ويعتمد على واجهة غير رسمية.',
          'إن كان خادمك يشغّل AUTOMATIC1111 فإن أحدث إصداراته 1.10.1 يعود إلى فبراير 2025 وقد يكون دون صيانة.',
          'يشير بلاغ مفتوح على GitHub إلى فشل التوليد عن بعد على Android مع الإصدار 1.3.1 أو نسخة nightly.',
          'يصنف App Store التطبيق لعمر 17 عامًا فأكثر.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026. لم يُعد PromptQuorum إنتاج أي من هذه النقاط.',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'ما هو SDAI؟',
        content: [
          '**SDAI عميل يجمع عدة طرق لتوليد الصور في تطبيق واحد للهاتف.** يتصل بخوادمك AUTOMATIC1111 وSwarmUI وEasy Diffusion والمتوافقة مع OpenAI وبخدمات مستضافة، أو يشغّل النماذج على الهاتف.',
          'تُحفظ الصور في معرض محلي. لا تظهر خيارات مثل الأمر السلبي والبذرة والخطوات وLoRA إلا حين يدعمها المحرك، ويَرِد الرسم الداخلي لخادم AUTOMATIC1111 فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يتوفر SDAI على App Store وGoogle Play وF-Droid وGitHub.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'iPhone',
            'التفاصيل': '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            'الخيار': 'Android',
            'التفاصيل': '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app)، [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            'الخيار': 'APK',
            'التفاصيل': '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: 'الإصدار المدروس: 1.4.0. تختلف نسخ Android: نسخة F-Droid لا تتضمن Google MediaPipe. لم نتحقق من الإصدار الذي يقدمه F-Droid حاليًا.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**أدنى إصدارات النظام معروفة، أما الذاكرة اللازمة فتتوقف على النموذج.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'iPhone',
            'ما تقوله المصادر': 'iOS 17.0 أو أحدث بحسب App Store',
          },
          {
            'البند': 'Android',
            'ما تقوله المصادر': 'Android 7.0 أو أحدث بحسب إعدادات البناء، ويحتاج MNN إلى جهاز ARM بمعمارية 64 بت',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'تُنزَّل النماذج منفصلة، وينصح المشروع بعدة غيغابايتات فارغة لنموذج MNN',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'تزداد الحاجة مع النماذج والدقة الأكبر، ولم نجد حدًا أدنى موحدًا',
          },
        ],
        note: 'يتضمن التطبيق اختبار أداء للجهاز ينصح المشروع بتشغيله قبل عمليات التوليد الطويلة.',
      },
      features: {
        id: 'key-features',
        title: 'ما يصفه المشروع',
        content: [
          '**لم يختبر PromptQuorum أيًا من هذه الميزات.**',
        ],
        items: [
          '**خادمك.** AUTOMATIC1111 وSwarmUI وEasy Diffusion وخوادم الصور المتوافقة مع OpenAI.',
          '**على الهاتف.** MNN وBonsai على النظامين، وCore ML على iPhone، وONNX وMediaPipe وSDXL على Android.',
          '**خدمات سحابية.** AI Horde وHugging Face وOpenAI وChatGPT OAuth وStability AI وFal.ai وArliAI.',
          '**المعرض.** سجل محلي مع تفاصيل الصور والمشاركة والتصدير المضغوط، ونشر اختياري على Civitai.',
          '**التكبير.** يضيف الإصدار 1.4.0 تكبيرًا على الجهاز بمقدار 2x أو 4x.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'صور الأشخاص وإعدادات الأمان والبيانات',
        content: [
          '**لا تعدّل صور الأشخاص إلا بإذنهم، ولا تنشئ صورًا جنسية أو مضللة لأشخاص حقيقيين.** يقبل SDAI صورة إدخال للتوليد من صورة إلى صورة. ويوفر إعداد NSFW أو فاحص أمان لخدمتي AI Horde وFal.ai ومحرك Core ML، وما هو مسموح يتوقف أيضًا على النموذج والخدمة.',
          'بحسب سياسة الخصوصية (سارية من 14 نوفمبر 2026) لا إعلانات ولا قياس عن بعد، وتُحفظ الإعدادات والصور على الجهاز. تتلقى الخدمات البعيدة عند الحاجة الأوامر والصور والإعدادات والمفاتيح. النشر على Civitai اختياري وعلني، والرفع التلقائي متوقف افتراضيًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر، ولم يفحص PromptQuorum حركة الشبكة. وهذه الصفحة ليست استشارة قانونية.',
          },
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
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Draw Things](/ar/power-local-llm/draw-things-review)',
            'المنصات': 'Mac, iPhone, iPad',
            'السعر / الترخيص': 'مجاني مع خيار سحابي مدفوع',
            'الفرق الأساسي': 'لأجهزة Apple بما فيها Mac بمحرك محلي خاص',
          },
          {
            'التطبيق': '[Easy Diffusion](/ar/power-local-llm/easy-diffusion-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني / رخصة خاصة',
            'الفرق الأساسي': 'تثبيت على الحاسوب يمكن أن يستخدمه SDAI خادمًا',
          },
        ],
        note: 'اختر Draw Things للتوليد المحلي على أجهزة Apple، وشغّل Easy Diffusion على حاسوب إن أردت التحكم به من الهاتف عبر SDAI. لم يُختبر أي منهما مقابل SDAI.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل SDAI مجاني؟',
            a: 'يقول المشروع إن التطبيق مجاني ومفتوح المصدر وبلا إعلانات، والتبرع اختياري. وقد تتقاضى الخدمات المستضافة رسومًا.',
          },
          {
            q: 'هل SDAI من إنتاج Stability AI؟',
            a: 'لا. يصرّح المشروع بأنه غير تابع لشركة Stability AI ولا لمشروع Stable Diffusion وغير معتمد أو مدعوم منهما.',
          },
          {
            q: 'هل يمكنني استخدام حساب ChatGPT؟',
            a: 'هناك دخول تجريبي برمز الجهاز يصفه المشروع بأنه غير رسمي. تسري قيود الحساب وقد يتوقف عن العمل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'SDAI واجهة مرنة مفتوحة المصدر لمن يريد تطبيقًا واحدًا على الهاتف لخادم صوره ولتجارب التوليد على الجهاز. يناسب من لا يمانع الإعداد ومحركات محلية لا تزال في بدايتها. وإن أردت مولدًا محليًا أكثر رسوخًا على iPhone فقارن Draw Things أولًا، ولا تبنِ عملك على خيار ChatGPT غير الرسمي.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — المزودون والتنزيلات، قُرئت في 25 ديسمبر 2026',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README وجدول الأنظمة والبلاغات',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — الإصدار وملفات APK',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — تدفق البيانات، سارية من 14 نوفمبر 2026',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — ملاحظات الدخول غير الرسمي',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Draw Things Review](/ar/power-local-llm/draw-things-review) — توليد الصور محليًا على أجهزة Apple.',
          '[Easy Diffusion Review](/ar/power-local-llm/easy-diffusion-review) — تثبيت محلي سهل لنموذج Stable Diffusion على الحاسوب.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Image & Video Generation',
    title: 'SDAI 리뷰: ChatGPT 로그인은 비공식 방식',
    seoTitle: 'SDAI 리뷰: ChatGPT 로그인은 비공식 백엔드',
    intro: 'SDAI는 Android와 iOS용 오픈 소스 이미지 생성 앱으로, 휴대전화에서 모델을 실행하거나 내 서버나 클라우드 서비스로 프롬프트를 보냅니다. 이 리뷰는 2026년 12월 25일에 확인한 README, 웹사이트, 개인정보 처리방침, 릴리스를 바탕으로 합니다. PromptQuorum은 SDAI를 설치하거나 시험하지 않았습니다. 1.4.0 버전은 2026년 12월 5일에 출시되었습니다.',
    metaDescription: 'SDAI 리뷰: Android와 iPhone에서 기기 안 또는 내 서버로 이미지를 만드는 오픈 소스 앱입니다. ChatGPT 로그인은 비공식 방식입니다.',
    twitterDescription: 'SDAI는 휴대전화, 내 서버, 클라우드 API로 이미지를 만듭니다. 로컬에서 도는 것, 전송되는 것, 비공식 기능을 정리했습니다.',
    audience: '휴대전화에서 이미지를 만들거나 내 이미지 서버를 원격으로 다루려는 Android·iPhone 사용자 중 먼저 한계를 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SDAI 리뷰',
    targetKeywords: [
      'sdai 리뷰',
      'stable diffusion 안드로이드 앱',
      'stable diffusion 아이폰',
      '오프라인 이미지 생성 앱',
      'automatic1111 모바일',
      'sdai chatgpt 로그인',
    ],
    current_models_mentioned: [
      'Stable Diffusion 1.5',
      'SDXL',
      'PrismML Bonsai Image 4B',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'Android phone',
    ],
    leadAnswerBlock: '**SDAI는 Android와 iOS용 무료 AGPL 라이선스 앱으로, 휴대전화의 모델, 내 서버, 클라우드 서비스로 이미지를 만듭니다.** **ChatGPT 로그인은 프로젝트가 비공식이라고 밝힌 방식을 씁니다.**',
    quickAnswerTop: {
      ko: {
        question: 'SDAI는 오프라인에서 작동합니까?',
        answer: '기기 내 엔진과 모델을 내려받아 두면 됩니다. Android에는 여러 엔진, iPhone에는 세 가지가 있고 일부는 Alpha나 실험 단계입니다. 클라우드와 내 서버는 네트워크가 필요합니다.',
        bullets: [
          '기기 내 엔진은 Android와 iPhone이 다릅니다.',
          '원격 서비스는 프롬프트, 입력 이미지, 설정을 전달받습니다.',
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
        label: 'SDAI 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'SDAI란?',
        anchor: 'what-is-sdai',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '프로젝트가 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '인물 이미지, 안전 설정, 데이터',
        anchor: 'privacy',
      },
      {
        label: '경쟁 도구와 대안',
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
        label: '함께 읽기',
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
            text: 'SDAI는 기기 내 모델, 내 이미지 서버, 호스팅 서비스로 이미지를 만드는 모바일 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 이미지를 만들 곳을 고른 뒤 모델을 내려받거나 서버 주소나 API 키를 입력하고 프롬프트를 씁니다.',
          },
        ],
        items: [
          '유지 관리: 1.4.0 버전은 2026년 12월 5일 출시로, 방치 경고가 필요 없습니다.',
          '라이선스: AGPL-3.0-only. 모델과 서비스는 별도 약관이 있습니다.',
          '로컬 엔진: 플랫폼에 따라 MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML, Bonsai.',
          '비용: 프로젝트에 따르면 앱은 무료이고 광고가 없으며, 클라우드 업체는 요금을 받을 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 SDAI를 설치하거나 실행하지 않았고 화질이나 속도도 평가하지 않았습니다. 기능 설명은 프로젝트의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SDAI 설치 전 확인 사항',
        content: '**먼저 이미지를 휴대전화, 컴퓨터, 클라우드 중 어디서 만들지 정하세요.**',
        items: [
          '프로젝트는 기기 내 생성이 iOS에서는 베타, Android에서는 실험적이며 기기에 따라 다르다고 밝힙니다.',
          'ChatGPT OAuth는 베타이며 텍스트로 이미지를 만드는 기능만 있고 비공식 백엔드에 의존합니다.',
          '서버가 AUTOMATIC1111이라면 최신 릴리스 1.10.1이 2025년 2월 것이어서 방치되었을 수 있습니다.',
          'GitHub의 열린 이슈는 Android의 1.3.1 버전이나 nightly 빌드에서 원격 생성이 실패한다고 알립니다.',
          'App Store 등급은 17세 이상입니다.',
        ],
        note: '자료는 2026년 12월 25일에 확인했습니다. PromptQuorum은 이 항목들을 재현하지 않았습니다.',
      },
      overview: {
        id: 'what-is-sdai',
        title: 'SDAI란?',
        content: [
          '**SDAI는 여러 이미지 생성 방식을 한 앱에 모은 클라이언트입니다.** 내 AUTOMATIC1111, SwarmUI, Easy Diffusion, OpenAI 호환 서버나 호스팅 서비스에 연결하거나 휴대전화에서 모델을 실행합니다.',
          '생성한 이미지는 로컬 갤러리에 저장됩니다. 네거티브 프롬프트, 시드, 스텝, LoRA 같은 조절은 백엔드가 지원할 때만 나오며, 인페인팅은 AUTOMATIC1111에만 표시됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**SDAI는 App Store, Google Play, F-Droid, GitHub에서 받을 수 있습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '내용': '[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)',
          },
          {
            '항목': 'Android',
            '내용': '[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)',
          },
          {
            '항목': 'APK',
            '내용': '[GitHub Releases 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0)',
          },
          {
            '항목': '웹사이트',
            '내용': '[sdai.moroz.cc](https://sdai.moroz.cc/)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)',
          },
          {
            '항목': '소스 코드',
            '내용': '[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)',
          },
        ],
        note: '확인한 버전: 1.4.0. Android 빌드는 서로 다르며 F-Droid 빌드에는 Google MediaPipe가 없습니다. F-Droid가 현재 제공하는 버전은 확인하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**최소 시스템 버전은 확인되지만 필요한 메모리는 모델에 따라 다릅니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '출처의 설명': 'App Store 기준 iOS 17.0 이상',
          },
          {
            '항목': 'Android',
            '출처의 설명': '빌드 설정 기준 Android 7.0 이상. MNN은 64비트 ARM 기기 필요',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '모델은 따로 내려받음. MNN 모델에는 여유 공간 수 GB를 권장',
          },
          {
            '항목': '메모리',
            '출처의 설명': '큰 모델과 해상도일수록 더 필요. 공통 최소치는 찾지 못함',
          },
        ],
        note: '앱에는 기기 벤치마크가 있으며 프로젝트는 긴 생성 전에 실행을 권합니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        content: [
          '**아래 기능은 PromptQuorum이 테스트하지 않았습니다.**',
        ],
        items: [
          '**내 서버.** AUTOMATIC1111, SwarmUI, Easy Diffusion, OpenAI 호환 이미지 서버.',
          '**휴대전화 내.** MNN과 Bonsai는 두 시스템, Core ML은 iPhone, ONNX·MediaPipe·SDXL은 Android.',
          '**클라우드 서비스.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai, ArliAI.',
          '**갤러리.** 상세 정보가 있는 로컬 기록, 공유, zip 내보내기. Civitai 게시는 선택.',
          '**확대.** 1.4.0에서 기기 내 2배·4배 업스케일이 추가되었습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '인물 이미지, 안전 설정, 데이터',
        content: [
          '**사람 사진은 본인의 허락을 받고 편집하고, 실존 인물의 성적이거나 속이는 이미지는 만들지 마세요.** SDAI는 입력 이미지로 이미지 간 생성을 할 수 있습니다. AI Horde, Fal.ai, Core ML 엔진에는 NSFW 또는 안전 검사 설정이 있으며, 허용 범위는 모델과 서비스에도 달려 있습니다.',
          '개인정보 처리방침(2026년 11월 14일 시행)에 따르면 앱에는 광고나 원격 측정이 없고 설정과 이미지는 기기에 저장됩니다. 원격 서비스는 필요에 따라 프롬프트, 입력 이미지, 설정, 키를 전달받습니다. Civitai 게시는 선택이며 공개되고, 자동 업로드는 기본적으로 꺼져 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발자의 설명이며 PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 이 페이지는 법률 자문이 아닙니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Draw Things](/ko/power-local-llm/draw-things-review)',
            '플랫폼': 'Mac, iPhone, iPad',
            '가격 / 라이선스': '무료, 유료 클라우드 있음',
            '주요 차이': 'Mac을 포함한 Apple 기기용, 자체 로컬 엔진',
          },
          {
            '앱': '[Easy Diffusion](/ko/power-local-llm/easy-diffusion-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / 자체 라이선스',
            '주요 차이': 'SDAI의 서버로 쓸 수 있는 데스크톱 설치판',
          },
        ],
        note: 'Apple 기기에서 로컬로 생성하려면 Draw Things, 컴퓨터의 Easy Diffusion을 휴대전화로 조작하려면 SDAI와 함께 쓰세요. 둘 다 SDAI와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'SDAI는 무료입니까?',
            a: '프로젝트에 따르면 무료 오픈 소스이고 광고가 없으며 후원은 선택입니다. 호스팅 업체는 자체 서비스에 요금을 받을 수 있습니다.',
          },
          {
            q: 'SDAI는 Stability AI의 제품입니까?',
            a: '아닙니다. 프로젝트는 Stability AI나 Stable Diffusion 프로젝트와 제휴, 승인, 후원 관계가 없다고 밝힙니다.',
          },
          {
            q: 'ChatGPT 계정을 쓸 수 있습니까?',
            a: '기기 코드 방식의 베타 로그인이 있으며 프로젝트는 비공식이라고 부릅니다. 계정 제한이 적용되고 중단될 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'SDAI는 내 이미지 서버와 기기 내 실험을 앱 하나로 다루려는 사람에게 맞는 유연한 오픈 소스 프런트엔드입니다. 설정과 초기 단계의 로컬 엔진에 익숙한 사용자에게 적합합니다. iPhone에서 더 자리 잡은 로컬 생성기를 원하면 Draw Things를 먼저 비교하고, 비공식 ChatGPT 기능에 작업 흐름을 맡기지 마세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SDAI website](https://sdai.moroz.cc/) — 제공업체와 다운로드, 2026년 12월 25일 확인',
          '[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, 플랫폼 표, 이슈',
          '[Release 1.4.0](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.0) — 버전과 APK 파일',
          '[Privacy policy](https://sdai.moroz.cc/privacy.html) — 데이터 흐름, 2026년 11월 14일 시행',
          '[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — 비공식 로그인 안내',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Draw Things Review](/ko/power-local-llm/draw-things-review) — Apple 기기의 로컬 이미지 생성.',
          '[Easy Diffusion Review](/ko/power-local-llm/easy-diffusion-review) — 컴퓨터에 간단히 설치하는 로컬 Stable Diffusion.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
