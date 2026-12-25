// Blue Iris Review (Perspective Software LLC)
// Slug: blue-iris-review
// Companion to: frigate-review, llm-vision-review, home-generative-agent-review
// Sources (all read 2026-12-25, no hands-on testing): blueirissoftware.com home page (price, requirements, maintenance, evaluation),
// /updates/ (version 6.1.9.5, 24 December 2026), news posts ?p=1035 (built-in AI), ?p=1165 (web server security update), ?p=1186
// (Android app unpublished). The footer privacy-policy link (/privacy-policy/) returned 404. No impressum, so no HQ country.
// Prices are vendor-billed USD licence/maintenance fees. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://blueirissoftware.com/',
    nugget: {
      angle: 'Windows only, updates included for one year',
      fact: 'The license includes basic maintenance, which covers current version updates, for one year; the listed auto-renewing extension is $44.95 a year.',
      sourceUrl: 'https://blueirissoftware.com/',
      readDate: '2026-12-25',
    },
    theme: 'Overview & Reference',
    title: 'Blue Iris: Windows Only, One Year of Updates Included',
    seoTitle: 'Blue Iris: Windows Only, One Year of Updates Included',
    intro: 'Blue Iris is Windows video security software from [Perspective Software LLC](https://blueirissoftware.com/) that records up to 128 cameras on your own PC and, since version 6.0.1, includes its own AI services. The current version is 6.1.9.5, dated 24 December 2026. This review is based on the maker\'s pages, checked on 25 December 2026; PromptQuorum has not installed or tested Blue Iris.',
    metaDescription: 'Blue Iris review: a $99.95 Windows camera recorder with built-in local AI. One year of maintenance is included and the Android app is unpublished.',
    twitterDescription: 'Blue Iris review: what the licence includes, what the built-in AI does, and what to check before opening the web server to the internet.',
    audience: 'Windows users who want to record IP or USB cameras on their own PC and need to know the costs, limits and remote-access risks before buying.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blue Iris review',
    targetKeywords: [
      'blue iris review',
      'blue iris software',
      'blue iris price',
      'blue iris built-in ai',
      'blue iris android app',
      'blue iris vs frigate',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris is a paid Windows recorder for up to 128 cameras with AI detection running inside the program.** **The catch to plan for is upkeep: basic maintenance, which covers version updates, is included for one year only.**',
    quickAnswerTop: {
      en: {
        question: 'Does Blue Iris AI run locally?',
        answer: 'The maker says AI object classification, counting, face recognition and licence plate reading are built into the program since version 6, so no separate AI server is required. CodeProject AI and Blue Onyx remain optional external servers.',
        bullets: [
          'Windows 10 or 11, 64-bit; no macOS or Linux build is listed.',
          '15-day free evaluation before buying.',
          'Version 6.1.9.5, last updated 24 December 2026.',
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
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Blue Iris?',
        anchor: 'what-is-blue-iris',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Requirements',
        anchor: 'key-features',
      },
      {
        label: 'Where Your Video Goes',
        anchor: 'privacy',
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
            text: 'Blue Iris is a licensed Windows program that turns a PC into a camera recorder with built-in AI detection.',
          },
          {
            type: 'plain-terms',
            text: 'You connect cameras to a Windows computer, and the software records them and flags people or vehicles on that computer.',
          },
        ],
        items: [
          'Price: $99.95 for up to 128 cameras, $39.95 for a one-camera LE license.',
          'Upkeep: one year of basic maintenance, then $44.95 a year auto-renewing to keep receiving updates.',
          'Android: the maker’s own app is unpublished from Google Play.',
          'Security: a web server fix arrived in November 2026, so keep the program updated.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the Blue Iris website and news posts, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked the software.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Budget for year two.** The extension costs $44.95 a year auto-renewing or $49.95 for a single year; Priority maintenance is $199.95 auto-renewing, and a commercial license is $39.95 a month.',
          '**Android users need another client.** The maker changed its Google Play app to "Unpublished" over missing support for current Android releases and points to the third-party [BI Viewer](https://biviewer.app/).',
          '**Think before port forwarding.** The maker asked users in November 2026 to update to 6.1.5.2 because of a potential web server vulnerability, or to close internet access or use a VPN or tunnel.',
          '**Refunds are limited.** An activated license is considered non-refundable, with exceptions through support; try the 15-day evaluation first.',
          '**Privacy policy.** The footer link to it returned a "not found" page when checked.',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: 'What Is Blue Iris?',
        content: [
          '**Blue Iris is video management software that captures from network IP cameras, USB webcams, analog capture cards or the Windows desktop.** It records continuously, on a schedule or when motion or audio is detected, saves JPEG snapshots or video files and can run as a Windows service.',
          'Version 6 added built-in HTTPS, a dark interface, a rewritten database and more GPU integration. Version 6.0.1 made AI services part of the program; components load when first needed, so the first analysis can be slow.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Blue Iris is downloaded as a Windows installer from the maker’s site and unlocked with a license.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows',
            'How to get it': '[Installer, about 160 MB](https://blueirissoftware.com/)',
          },
          {
            Option: 'License',
            'How to get it': '$99.95 full / $39.95 one-camera LE',
          },
          {
            Option: 'Trial',
            'How to get it': '15 days free, extendable through support',
          },
          {
            Option: 'Website',
            'How to get it': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            Option: 'iPhone client',
            'How to get it': '[Blue Iris on the App Store](https://apps.apple.com/us/app/blue-iris/id585350145)',
          },
        ],
        note: 'The maker sells the licenses in US dollars. No public source repository is listed; Blue Iris is closed-source commercial software.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Requirements',
        content: [
          '**These are the maker’s stated features; none has been tested here.**',
        ],
        items: [
          '**Built-in AI.** Object classification, tracking and counting, facial recognition and licence plate recognition, with support for custom ONNX models.',
          '**Hardware use.** Version 6.1 moved the AI to Windows ML, which the maker says reaches NPUs and other accelerators; an Nvidia graphics card is optional.',
          '**Remote viewing.** A built-in web server (UI3) with user accounts, plus browser push notifications.',
          '**Minimum PC.** A newer Intel processor, 8 GB of RAM and 64-bit Windows 10; the maker recommends 1 GB of RAM per high-megapixel camera and Windows 11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Where Your Video Goes',
        content: [
          '**Recording and the built-in AI run on your own Windows PC.** Data can still leave it when you use remote access, alerts by email or message, RTMP streaming to services such as YouTube, or push images, for which version 6 offers temporary file storage hosted by Blue Iris.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Face recognition and licence plate reading of people outside your household can be restricted by local law. Check the rules where the cameras are; this is not legal advice.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Detection accuracy and speed.** No benchmark is published on the pages read, and PromptQuorum ran no tests.',
          '**Network traffic.** What the program sends to the maker, for example for license activation, was not found in any policy.',
          '**Behaviour after maintenance expires.** The pages read do not say what stops working besides new updates.',
          '**AMD processors.** The minimum requirements name Intel only.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Frigate](/power-local-llm/frigate-review)',
            Platforms: 'Linux, Mac (Docker)',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source recorder with local object detection',
          },
          {
            Tool: '[LLM Vision](/power-local-llm/llm-vision-review)',
            Platforms: 'Home Assistant',
            'Price / license': 'Free',
            'Key difference': 'Describes camera events with a vision model',
          },
          {
            Tool: '[Home Generative Agent](/power-local-llm/home-generative-agent-review)',
            Platforms: 'Home Assistant',
            'Price / license': 'Free',
            'Key difference': 'Agent for smart home events, not a recorder',
          },
        ],
        note: 'Choose Blue Iris for a Windows program with many cameras; choose Frigate for a free open-source recorder on Linux.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need CodeProject AI for Blue Iris 6?',
            a: 'No. AI is built in; external servers remain an option, and the maker notes Blue Onyx lacks licence plate reading and face identification.',
          },
          {
            q: 'Can Blue Iris run on a Mac?',
            a: 'No macOS build is listed. The maker mentions Parallels and a possible Apple variant only as future ARM plans.',
          },
          {
            q: 'Can I upgrade from version 5 with my old license?',
            a: 'The maker says versions 4 and 5 need active maintenance, not a new license, and recommends a fresh install after backing up settings.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Blue Iris fits owners of a Windows PC who want many cameras, recording and AI detection in one paid program and will keep it updated. Skip it if you want free or open-source software, run Linux or macOS, or need an official Android app today.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Blue Iris home page: price, requirements, maintenance](https://blueirissoftware.com/)',
          '[Blue Iris updates: version 6.1.9.5, 24 December 2026](https://blueirissoftware.com/updates/)',
          '[Critical web server security update](https://blueirissoftware.com/?p=1165)',
          '[Blue Iris Android app status](https://blueirissoftware.com/?p=1186)',
          '[Version 6.0.1: built-in AI](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Frigate](/power-local-llm/frigate-review) — open-source recorder with local detection.',
          '[LLM Vision](/power-local-llm/llm-vision-review) — camera event descriptions in Home Assistant.',
          '[Home Generative Agent](/power-local-llm/home-generative-agent-review) — local smart home agent.',
          '[Local AI software directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Blue Iris: Windows Only, One Year of Updates Included',
      description: 'Blue Iris review: a $99.95 Windows camera recorder with built-in local AI. One year of maintenance is included and the Android app is unpublished.',
      url: 'https://www.promptquorum.com/power-local-llm/blue-iris-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Windows users who want to record IP or USB cameras on their own PC and need to know the costs, limits and remote-access risks before buying.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Blue Iris',
        },
        {
          '@type': 'Thing',
          name: 'Network video recorder',
        },
        {
          '@type': 'Thing',
          name: 'Perspective Software LLC',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/blue-iris-review',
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
          name: 'Blue Iris Review',
          item: 'https://www.promptquorum.com/power-local-llm/blue-iris-review',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris: Nur Windows, ein Jahr Updates inklusive',
    seoTitle: 'Blue Iris: Nur Windows, ein Jahr Updates inklusive',
    intro: 'Blue Iris ist eine Windows-Software für Videoüberwachung von [Perspective Software LLC](https://blueirissoftware.com/), die bis zu 128 Kameras auf Ihrem PC aufzeichnet und seit Version 6.0.1 eigene KI-Dienste enthält. Aktuell ist Version 6.1.9.5 vom 24. Dezember 2026. Grundlage sind die Seiten des Herstellers, geprüft am 25. Dezember 2026; PromptQuorum hat Blue Iris weder installiert noch getestet.',
    metaDescription: 'Blue Iris im Quellencheck: Windows-Videoüberwachung mit integrierter lokaler KI für 99,95 $. Ein Jahr Wartung inklusive, Android-App entfernt.',
    twitterDescription: 'Blue Iris geprüft: was die Lizenz enthält, was die integrierte lokale KI kann und was vor dem Fernzugriff zu beachten ist.',
    audience: 'Windows-Nutzer, die IP- oder USB-Kameras auf dem eigenen PC aufzeichnen möchten und Kosten, Grenzen und Risiken vorab kennen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blue Iris Review',
    targetKeywords: [
      'blue iris review',
      'blue iris software',
      'blue iris preis',
      'blue iris integrierte ki',
      'blue iris android app',
      'blue iris vs frigate',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris ist ein kostenpflichtiger Windows-Rekorder für bis zu 128 Kameras, dessen KI-Erkennung im Programm selbst läuft.** **Einplanen sollten Sie die Folgekosten: Die Basiswartung mit den Versions-Updates ist nur ein Jahr lang enthalten.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft die KI von Blue Iris lokal?',
        answer: 'Laut Hersteller sind Objekterkennung, Zählen, Gesichtserkennung und Kennzeichenerfassung seit Version 6 eingebaut, ein separater KI-Server ist nicht nötig. CodeProject AI und Blue Onyx bleiben optionale externe Server.',
        bullets: [
          'Windows 10 oder 11, 64 Bit; keine Version für macOS oder Linux aufgeführt.',
          '15 Tage kostenlos testen.',
          'Version 6.1.9.5, letztes Update am 24. Dezember 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Blue Iris?',
        anchor: 'what-is-blue-iris',
      },
      {
        label: 'Download und Bezug',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und Anforderungen',
        anchor: 'key-features',
      },
      {
        label: 'Wohin Ihre Videos gehen',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Konkurrenten und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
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
        label: 'Weiterlesen',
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
            text: 'Blue Iris ist ein lizenziertes Windows-Programm, das einen PC zum Kamerarekorder mit integrierter lokaler KI macht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie verbinden Kameras mit einem Windows-Rechner, und die Software zeichnet auf und meldet Personen oder Fahrzeuge direkt auf diesem Rechner.',
          },
        ],
        items: [
          'Preis: 99,95 $ für bis zu 128 Kameras, 39,95 $ für die LE-Lizenz mit einer Kamera.',
          'Wartung: ein Jahr inklusive, danach 44,95 $ pro Jahr im Abo für weitere Updates.',
          'Android: Die eigene App des Herstellers ist bei Google Play nicht mehr veröffentlicht.',
          'Sicherheit: Im November 2026 kam eine Korrektur für den Webserver, halten Sie das Programm aktuell.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website und News von Blue Iris, geprüft am 25. Dezember 2026. PromptQuorum hat die Software nicht installiert, ausgeführt oder gemessen. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Das zweite Jahr einplanen.** Die Verlängerung kostet 44,95 $ pro Jahr im Abo oder 49,95 $ einmalig für ein Jahr; die Priority-Wartung 199,95 $ im Abo, eine gewerbliche Lizenz 39,95 $ pro Monat.',
          '**Android braucht einen anderen Client.** Der Hersteller hat seine Google-Play-App wegen fehlender Unterstützung aktueller Android-Versionen auf „Unpublished“ gesetzt und verweist auf den Drittanbieter [BI Viewer](https://biviewer.app/).',
          '**Vorsicht bei Portfreigaben.** Im November 2026 bat der Hersteller wegen einer möglichen Schwachstelle im Webserver um das Update auf 6.1.5.2, andernfalls den Internetzugriff zu schließen oder VPN beziehungsweise Tunnel zu nutzen.',
          '**Rückerstattung eingeschränkt.** Eine aktivierte Lizenz gilt als nicht erstattbar, Ausnahmen über den Support; testen Sie zuerst die 15 Tage.',
          '**Datenschutzerklärung.** Der Link im Seitenfuß führte bei der Prüfung auf eine Fehlerseite.',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: 'Was ist Blue Iris?',
        content: [
          '**Blue Iris ist eine Videomanagement-Software für IP-Netzwerkkameras, USB-Webcams, analoge Capture-Karten oder den Windows-Desktop.** Sie zeichnet dauerhaft, nach Zeitplan oder bei Bewegung und Geräuschen auf, speichert JPEG-Bilder oder Videodateien und kann als Windows-Dienst laufen.',
          'Version 6 brachte integriertes HTTPS, eine dunkle Oberfläche, eine neu geschriebene Datenbank und mehr GPU-Nutzung. Mit Version 6.0.1 wurden die KI-Dienste Teil des Programms; Komponenten laden beim ersten Bedarf, die erste Analyse kann daher dauern.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Bezug',
        content: [
          '**Blue Iris wird als Windows-Installer von der Herstellerseite geladen und mit einer Lizenz freigeschaltet.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Windows',
            'So erhalten Sie es': '[Installer, etwa 160 MB](https://blueirissoftware.com/)',
          },
          {
            Option: 'Lizenz',
            'So erhalten Sie es': '99,95 $ Vollversion / 39,95 $ LE (eine Kamera)',
          },
          {
            Option: 'Test',
            'So erhalten Sie es': '15 Tage kostenlos, Verlängerung über den Support',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            Option: 'iPhone-Client',
            'So erhalten Sie es': '[Blue Iris im App Store](https://apps.apple.com/de/app/blue-iris/id585350145)',
          },
        ],
        note: 'Der Hersteller verkauft die Lizenzen in US-Dollar. Ein öffentliches Quellcode-Repository ist nicht angegeben; Blue Iris ist proprietäre Kaufsoftware.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und Anforderungen',
        content: [
          '**Dies sind Angaben des Herstellers; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Integrierte KI.** Objektklassifizierung, Verfolgung und Zählen, Gesichts- und Kennzeichenerkennung sowie eigene ONNX-Modelle.',
          '**Hardware.** Version 6.1 stellte die KI auf Windows ML um, das laut Hersteller auch NPUs und andere Beschleuniger nutzt; eine Nvidia-Grafikkarte ist optional.',
          '**Fernzugriff.** Integrierter Webserver (UI3) mit Benutzerkonten und Browser-Push-Benachrichtigungen.',
          '**Mindest-PC.** Neuerer Intel-Prozessor, 8 GB RAM und Windows 10 64 Bit; empfohlen sind 1 GB RAM je hochauflösender Kamera und Windows 11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Wohin Ihre Videos gehen',
        content: [
          '**Aufzeichnung und integrierte KI laufen auf Ihrem eigenen Windows-PC.** Daten können ihn dennoch verlassen: bei Fernzugriff, Alarmen per E-Mail oder Nachricht, RTMP-Streaming etwa zu YouTube oder bei Push-Bildern, für die Version 6 einen von Blue Iris gehosteten temporären Speicher bietet.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Gesichts- und Kennzeichenerkennung von Personen außerhalb des eigenen Haushalts kann gesetzlich eingeschränkt sein. Prüfen Sie die Regeln am Kamerastandort; dies ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Erkennungsgenauigkeit und Tempo.** Die gelesenen Seiten nennen keinen Benchmark, PromptQuorum hat nicht getestet.',
          '**Netzwerkverkehr.** Was das Programm etwa zur Lizenzaktivierung an den Hersteller sendet, war in keiner Richtlinie zu finden.',
          '**Verhalten nach Ablauf der Wartung.** Die Seiten sagen nicht, was außer neuen Updates entfällt.',
          '**AMD-Prozessoren.** Die Mindestanforderungen nennen nur Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'Werkzeug',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            Werkzeug: '[Frigate](/de/power-local-llm/frigate-review)',
            Plattformen: 'Linux, Mac (Docker)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Quelloffener Rekorder mit lokaler Objekterkennung',
          },
          {
            Werkzeug: '[LLM Vision](/de/power-local-llm/llm-vision-review)',
            Plattformen: 'Home Assistant',
            'Preis / Lizenz': 'Kostenlos',
            Hauptunterschied: 'Beschreibt Kameraereignisse mit einem Vision-Modell',
          },
          {
            Werkzeug: '[Home Generative Agent](/de/power-local-llm/home-generative-agent-review)',
            Plattformen: 'Home Assistant',
            'Preis / Lizenz': 'Kostenlos',
            Hauptunterschied: 'Smart-Home-Agent, kein Rekorder',
          },
        ],
        note: 'Blue Iris passt für ein Windows-Programm mit vielen Kameras; Frigate für einen kostenlosen quelloffenen Rekorder unter Linux.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich CodeProject AI für Blue Iris 6?',
            a: 'Nein. Die KI ist eingebaut; externe Server bleiben möglich, wobei Blue Onyx laut Hersteller weder Kennzeichen liest noch Gesichter identifiziert.',
          },
          {
            q: 'Läuft Blue Iris auf dem Mac?',
            a: 'Eine macOS-Version ist nicht aufgeführt. Parallels und eine mögliche Apple-Variante nennt der Hersteller nur als künftige ARM-Pläne.',
          },
          {
            q: 'Kann ich mit meiner alten Lizenz von Version 5 wechseln?',
            a: 'Laut Hersteller brauchen Version 4 und 5 nur aktive Wartung, keine neue Lizenz; empfohlen wird eine Neuinstallation nach Sicherung der Einstellungen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Blue Iris passt zu Besitzern eines Windows-PCs, die viele Kameras, Aufzeichnung und KI-Erkennung in einem Kaufprogramm wollen und es aktuell halten. Wer kostenlose oder quelloffene Software sucht, Linux oder macOS nutzt oder heute eine offizielle Android-App braucht, sollte verzichten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Blue Iris Startseite: Preise, Anforderungen, Wartung](https://blueirissoftware.com/)',
          '[Blue Iris Updates: Version 6.1.9.5 vom 24. Dezember 2026](https://blueirissoftware.com/updates/)',
          '[Kritisches Sicherheitsupdate für den Webserver](https://blueirissoftware.com/?p=1165)',
          '[Status der Android-App](https://blueirissoftware.com/?p=1186)',
          '[Version 6.0.1: integrierte KI](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Frigate](/de/power-local-llm/frigate-review) — quelloffener Rekorder mit lokaler Erkennung.',
          '[LLM Vision](/de/power-local-llm/llm-vision-review) — Beschreibung von Kameraereignissen in Home Assistant.',
          '[Home Generative Agent](/de/power-local-llm/home-generative-agent-review) — lokaler Smart-Home-Agent.',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris : Windows seul, un an de mises à jour inclus',
    seoTitle: 'Blue Iris : Windows seul, un an de mises à jour inclus',
    intro: 'Blue Iris est un logiciel de vidéosurveillance pour Windows de [Perspective Software LLC](https://blueirissoftware.com/) qui enregistre jusqu’à 128 caméras sur votre PC et intègre ses propres services d’IA depuis la version 6.0.1. La version actuelle est la 6.1.9.5, du 24 décembre 2026. Cet avis s’appuie sur les pages de l’éditeur, consultées le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Blue Iris.',
    metaDescription: 'Avis Blue Iris : vidéosurveillance Windows à 99,95 $ avec IA locale intégrée. Un an de maintenance est inclus et l’application Android a été retirée.',
    twitterDescription: 'Blue Iris : ce que comprend la licence, ce que fait l’IA locale intégrée et quoi vérifier avant l’accès à distance.',
    audience: 'Utilisateurs Windows qui veulent enregistrer des caméras IP ou USB sur leur propre PC et connaître les coûts et les limites avant d’acheter.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Blue Iris',
    targetKeywords: [
      'blue iris avis',
      'logiciel blue iris',
      'prix blue iris',
      'blue iris ia intégrée',
      'application android blue iris',
      'blue iris vs frigate',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris est un enregistreur Windows payant pour 128 caméras au maximum, dont la détection par IA tourne dans le programme.** **Prévoyez la suite : la maintenance de base, qui couvre les mises à jour, n’est incluse qu’un an.**',
    quickAnswerTop: {
      fr: {
        question: 'L’IA de Blue Iris fonctionne-t-elle en local ?',
        answer: 'Selon l’éditeur, la classification et le comptage d’objets, la reconnaissance faciale et la lecture de plaques sont intégrés depuis la version 6, sans serveur d’IA séparé. CodeProject AI et Blue Onyx restent des serveurs externes facultatifs.',
        bullets: [
          'Windows 10 ou 11 en 64 bits ; aucune version macOS ou Linux n’est proposée.',
          'Essai gratuit de 15 jours.',
          'Version 6.1.9.5, dernière mise à jour le 24 décembre 2026.',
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
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Blue Iris ?',
        anchor: 'what-is-blue-iris',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et configuration requise',
        anchor: 'key-features',
      },
      {
        label: 'Où vont vos vidéos',
        anchor: 'privacy',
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
            text: 'Blue Iris est un programme Windows sous licence qui transforme un PC en enregistreur de caméras avec une IA locale intégrée.',
          },
          {
            type: 'plain-terms',
            text: 'Vous reliez des caméras à un ordinateur Windows, et le logiciel enregistre puis signale les personnes ou véhicules sur ce même ordinateur.',
          },
        ],
        items: [
          'Prix : 99,95 $ jusqu’à 128 caméras, 39,95 $ pour la licence LE à une caméra.',
          'Maintenance : un an inclus, puis 44,95 $ par an en renouvellement automatique pour recevoir les mises à jour.',
          'Android : l’application de l’éditeur n’est plus publiée sur Google Play.',
          'Sécurité : un correctif du serveur web est arrivé en novembre 2026, gardez le programme à jour.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le site et les actualités de Blue Iris, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni lancé, ni mesuré le logiciel. Prix en dollars US ; les prix en France peuvent varier.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Prévoyez la deuxième année.** La prolongation coûte 44,95 $ par an en renouvellement automatique ou 49,95 $ pour une seule année ; la maintenance Priority 199,95 $ et la licence commerciale 39,95 $ par mois.',
          '**Sur Android, il faut un autre client.** L’éditeur a passé son application Google Play au statut « Unpublished », faute de prise en charge des versions récentes d’Android, et renvoie vers [BI Viewer](https://biviewer.app/), un projet tiers.',
          '**Attention à la redirection de ports.** En novembre 2026, l’éditeur a demandé de passer à la 6.1.5.2 à cause d’une faille potentielle du serveur web, ou de couper l’accès Internet ou d’utiliser un VPN ou un tunnel.',
          '**Remboursement limité.** Une licence activée est considérée comme non remboursable, avec des exceptions via le support ; essayez d’abord les 15 jours.',
          '**Politique de confidentialité.** Le lien en pied de page menait à une page introuvable lors de la vérification.',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: 'Qu’est-ce que Blue Iris ?',
        content: [
          '**Blue Iris est un logiciel de gestion vidéo pour caméras IP, webcams USB, cartes d’acquisition analogiques ou le bureau Windows.** Il enregistre en continu, selon un horaire ou sur détection de mouvement ou de son, produit des images JPEG ou des fichiers vidéo et peut tourner en service Windows.',
          'La version 6 a ajouté le HTTPS intégré, une interface sombre, une base de données réécrite et une meilleure utilisation du GPU. La 6.0.1 a intégré les services d’IA ; les composants se chargent au premier besoin, la première analyse peut donc être lente.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Blue Iris se télécharge sous forme d’installateur Windows sur le site de l’éditeur et s’active avec une licence.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows',
            'Comment l’obtenir': '[Installateur, environ 160 Mo](https://blueirissoftware.com/)',
          },
          {
            Option: 'Licence',
            'Comment l’obtenir': '99,95 $ complète / 39,95 $ LE (une caméra)',
          },
          {
            Option: 'Essai',
            'Comment l’obtenir': '15 jours gratuits, prolongeables via le support',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            Option: 'Client iPhone',
            'Comment l’obtenir': '[Blue Iris sur l’App Store](https://apps.apple.com/fr/app/blue-iris/id585350145)',
          },
        ],
        note: 'L’éditeur vend les licences en dollars US. Aucun dépôt de code public n’est indiqué ; Blue Iris est un logiciel commercial propriétaire.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et configuration requise',
        content: [
          '**Il s’agit des fonctions annoncées par l’éditeur ; aucune n’a été testée ici.**',
        ],
        items: [
          '**IA intégrée.** Classification, suivi et comptage d’objets, reconnaissance faciale et de plaques, et modèles ONNX personnalisés.',
          '**Matériel.** La version 6.1 a fait passer l’IA à Windows ML, qui selon l’éditeur exploite aussi les NPU et d’autres accélérateurs ; une carte Nvidia est facultative.',
          '**Accès à distance.** Serveur web intégré (UI3) avec comptes utilisateurs et notifications push dans le navigateur.',
          '**PC minimal.** Processeur Intel récent, 8 Go de RAM et Windows 10 64 bits ; l’éditeur conseille 1 Go de RAM par caméra à haute résolution et Windows 11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Où vont vos vidéos',
        content: [
          '**L’enregistrement et l’IA intégrée s’exécutent sur votre PC Windows.** Des données peuvent néanmoins en sortir : accès à distance, alertes par e-mail ou message, diffusion RTMP vers YouTube par exemple, ou images de notification, pour lesquelles la version 6 propose un stockage temporaire hébergé par Blue Iris.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La reconnaissance faciale ou des plaques de personnes extérieures au foyer peut être encadrée par la loi. Vérifiez les règles du lieu filmé ; ceci n’est pas un conseil juridique.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse de détection.** Les pages consultées ne publient pas de benchmark et PromptQuorum n’a rien testé.',
          '**Trafic réseau.** Aucune politique ne précise ce que le programme envoie à l’éditeur, par exemple pour activer la licence.',
          '**Après expiration de la maintenance.** Les pages ne disent pas ce qui cesse de fonctionner hormis les nouvelles mises à jour.',
          '**Processeurs AMD.** La configuration minimale ne cite qu’Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            Outil: '[Frigate](/fr/power-local-llm/frigate-review)',
            Plateformes: 'Linux, Mac (Docker)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Enregistreur libre avec détection locale',
          },
          {
            Outil: '[LLM Vision](/fr/power-local-llm/llm-vision-review)',
            Plateformes: 'Home Assistant',
            'Prix / licence': 'Gratuit',
            'Différence clé': 'Décrit les événements avec un modèle de vision',
          },
          {
            Outil: '[Home Generative Agent](/fr/power-local-llm/home-generative-agent-review)',
            Plateformes: 'Home Assistant',
            'Prix / licence': 'Gratuit',
            'Différence clé': 'Agent domotique, pas un enregistreur',
          },
        ],
        note: 'Choisissez Blue Iris pour un programme Windows avec de nombreuses caméras ; Frigate pour un enregistreur libre et gratuit sous Linux.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il CodeProject AI avec Blue Iris 6 ?',
            a: 'Non. L’IA est intégrée ; les serveurs externes restent possibles, et l’éditeur signale que Blue Onyx ne lit pas les plaques et n’identifie pas les visages.',
          },
          {
            q: 'Blue Iris fonctionne-t-il sur Mac ?',
            a: 'Aucune version macOS n’est listée. L’éditeur ne cite Parallels et une éventuelle variante Apple que dans ses projets ARM.',
          },
          {
            q: 'Puis-je migrer depuis la version 5 avec mon ancienne licence ?',
            a: 'Selon l’éditeur, les versions 4 et 5 exigent une maintenance active mais pas de nouvelle licence ; il recommande une installation neuve après sauvegarde des réglages.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Blue Iris convient aux propriétaires d’un PC Windows qui veulent de nombreuses caméras, l’enregistrement et la détection par IA dans un seul programme payant, tenu à jour. Passez votre chemin si vous voulez un logiciel gratuit ou libre, si vous êtes sous Linux ou macOS ou s’il vous faut une application Android officielle.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page d’accueil Blue Iris : prix, configuration, maintenance](https://blueirissoftware.com/)',
          '[Mises à jour : version 6.1.9.5 du 24 décembre 2026](https://blueirissoftware.com/updates/)',
          '[Mise à jour de sécurité critique du serveur web](https://blueirissoftware.com/?p=1165)',
          '[Statut de l’application Android](https://blueirissoftware.com/?p=1186)',
          '[Version 6.0.1 : IA intégrée](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Frigate](/fr/power-local-llm/frigate-review) — enregistreur libre avec détection locale.',
          '[LLM Vision](/fr/power-local-llm/llm-vision-review) — descriptions d’événements dans Home Assistant.',
          '[Home Generative Agent](/fr/power-local-llm/home-generative-agent-review) — agent domotique local.',
          '[Répertoire des logiciels d’IA locale](/fr/directory)',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris: solo Windows y un año de actualizaciones',
    seoTitle: 'Blue Iris: solo Windows y un año de actualizaciones',
    intro: 'Blue Iris es un programa de videovigilancia para Windows de [Perspective Software LLC](https://blueirissoftware.com/) que graba hasta 128 cámaras en tu PC e incluye sus propios servicios de IA desde la versión 6.0.1. La versión actual es la 6.1.9.5, del 24 de diciembre de 2026. Este análisis se basa en las páginas del fabricante, consultadas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Blue Iris.',
    metaDescription: 'Análisis de Blue Iris: videovigilancia para Windows a 99,95 $ con IA local integrada. Incluye un año de mantenimiento y la app Android fue retirada.',
    twitterDescription: 'Blue Iris: qué incluye la licencia, qué hace la IA local integrada y qué revisar antes de abrir el acceso remoto.',
    audience: 'Usuarios de Windows que quieren grabar cámaras IP o USB en su propio PC y conocer costes y límites antes de comprar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Blue Iris',
    targetKeywords: [
      'blue iris opiniones',
      'software blue iris',
      'precio blue iris',
      'blue iris ia integrada',
      'app android blue iris',
      'blue iris vs frigate',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris es un grabador de pago para Windows con un máximo de 128 cámaras y detección con IA dentro del propio programa.** **Ten en cuenta el gasto posterior: el mantenimiento básico, que cubre las actualizaciones, solo está incluido un año.**',
    quickAnswerTop: {
      es: {
        question: '¿La IA de Blue Iris funciona en local?',
        answer: 'Según el fabricante, la clasificación y el conteo de objetos, el reconocimiento facial y la lectura de matrículas vienen integrados desde la versión 6, sin servidor de IA aparte. CodeProject AI y Blue Onyx siguen como servidores externos opcionales.',
        bullets: [
          'Windows 10 u 11 de 64 bits; no se ofrece versión para macOS ni Linux.',
          'Prueba gratuita de 15 días.',
          'Versión 6.1.9.5, última actualización el 24 de diciembre de 2026.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Blue Iris?',
        anchor: 'what-is-blue-iris',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y requisitos',
        anchor: 'key-features',
      },
      {
        label: 'A dónde van tus vídeos',
        anchor: 'privacy',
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
            text: 'Blue Iris es un programa con licencia para Windows que convierte un PC en grabador de cámaras con IA local integrada.',
          },
          {
            type: 'plain-terms',
            text: 'Conectas cámaras a un ordenador con Windows y el programa graba y avisa de personas o vehículos en ese mismo equipo.',
          },
        ],
        items: [
          'Precio: 99,95 $ hasta 128 cámaras y 39,95 $ la licencia LE de una cámara.',
          'Mantenimiento: un año incluido y después 44,95 $ al año con renovación automática para seguir recibiendo actualizaciones.',
          'Android: la app del fabricante ya no está publicada en Google Play.',
          'Seguridad: en noviembre de 2026 llegó una corrección del servidor web; mantén el programa al día.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web y las noticias de Blue Iris, consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido el programa. Los precios en tu país pueden variar según impuestos locales.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Presupuesta el segundo año.** La ampliación cuesta 44,95 $ al año con renovación automática o 49,95 $ por un solo año; el mantenimiento Priority, 199,95 $, y la licencia comercial, 39,95 $ al mes.',
          '**En Android necesitas otro cliente.** El fabricante puso su app de Google Play como «Unpublished» por falta de compatibilidad con las versiones actuales de Android y remite a [BI Viewer](https://biviewer.app/), de terceros.',
          '**Cuidado al abrir puertos.** En noviembre de 2026 el fabricante pidió actualizar a la 6.1.5.2 por una posible vulnerabilidad del servidor web, o cerrar el acceso desde Internet o usar una VPN o un túnel.',
          '**Reembolso limitado.** Una licencia activada se considera no reembolsable, con excepciones a través del soporte; prueba antes los 15 días.',
          '**Política de privacidad.** El enlace del pie de página llevaba a una página no encontrada al revisarlo.',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: '¿Qué es Blue Iris?',
        content: [
          '**Blue Iris es un software de gestión de vídeo para cámaras IP, webcams USB, tarjetas capturadoras analógicas o el escritorio de Windows.** Graba de forma continua, por horario o al detectar movimiento o sonido, guarda imágenes JPEG o archivos de vídeo y puede ejecutarse como servicio de Windows.',
          'La versión 6 añadió HTTPS integrado, una interfaz oscura, una base de datos reescrita y más uso de la GPU. La 6.0.1 incorporó los servicios de IA; los componentes se cargan al necesitarse, así que el primer análisis puede tardar.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Blue Iris se descarga como instalador de Windows desde la web del fabricante y se activa con una licencia.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[Instalador, unos 160 MB](https://blueirissoftware.com/)',
          },
          {
            'Opción': 'Licencia',
            'Cómo conseguirlo': '99,95 $ completa / 39,95 $ LE (una cámara)',
          },
          {
            'Opción': 'Prueba',
            'Cómo conseguirlo': '15 días gratis, ampliables con el soporte',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            'Opción': 'Cliente iPhone',
            'Cómo conseguirlo': '[Blue Iris en App Store](https://apps.apple.com/es/app/blue-iris/id585350145)',
          },
        ],
        note: 'El fabricante vende las licencias en dólares estadounidenses. No indica ningún repositorio público de código; Blue Iris es software comercial propietario.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y requisitos',
        content: [
          '**Son las funciones que declara el fabricante; ninguna se ha probado aquí.**',
        ],
        items: [
          '**IA integrada.** Clasificación, seguimiento y conteo de objetos, reconocimiento facial y de matrículas, y modelos ONNX propios.',
          '**Hardware.** La versión 6.1 pasó la IA a Windows ML, que según el fabricante también usa NPU y otros aceleradores; la tarjeta Nvidia es opcional.',
          '**Acceso remoto.** Servidor web integrado (UI3) con cuentas de usuario y notificaciones en el navegador.',
          '**PC mínimo.** Procesador Intel reciente, 8 GB de RAM y Windows 10 de 64 bits; se recomienda 1 GB de RAM por cámara de alta resolución y Windows 11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'A dónde van tus vídeos',
        content: [
          '**La grabación y la IA integrada se ejecutan en tu propio PC con Windows.** Aun así, pueden salir datos: con el acceso remoto, las alertas por correo o mensaje, la emisión RTMP a servicios como YouTube o las imágenes de las notificaciones, para las que la versión 6 ofrece almacenamiento temporal alojado por Blue Iris.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El reconocimiento facial y de matrículas de personas ajenas a tu hogar puede estar limitado por ley. Consulta las normas del lugar grabado; esto no es asesoramiento legal.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad de detección.** Las páginas leídas no publican benchmarks y PromptQuorum no hizo pruebas.',
          '**Tráfico de red.** No encontramos ninguna política que diga qué envía el programa al fabricante, por ejemplo al activar la licencia.',
          '**Tras vencer el mantenimiento.** Las páginas no dicen qué deja de funcionar aparte de las nuevas actualizaciones.',
          '**Procesadores AMD.** Los requisitos mínimos solo citan Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            Herramienta: '[Frigate](/es/power-local-llm/frigate-review)',
            Plataformas: 'Linux, Mac (Docker)',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Grabador abierto con detección local',
          },
          {
            Herramienta: '[LLM Vision](/es/power-local-llm/llm-vision-review)',
            Plataformas: 'Home Assistant',
            'Precio / licencia': 'Gratis',
            'Diferencia clave': 'Describe eventos con un modelo de visión',
          },
          {
            Herramienta: '[Home Generative Agent](/es/power-local-llm/home-generative-agent-review)',
            Plataformas: 'Home Assistant',
            'Precio / licencia': 'Gratis',
            'Diferencia clave': 'Agente domótico, no graba',
          },
        ],
        note: 'Elige Blue Iris si quieres un programa de Windows con muchas cámaras; Frigate si prefieres un grabador libre y gratuito en Linux.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito CodeProject AI con Blue Iris 6?',
            a: 'No. La IA está integrada; los servidores externos siguen siendo posibles, y el fabricante señala que Blue Onyx no lee matrículas ni identifica caras.',
          },
          {
            q: '¿Funciona Blue Iris en Mac?',
            a: 'No figura una versión para macOS. El fabricante solo menciona Parallels y una posible variante para Apple entre sus planes ARM.',
          },
          {
            q: '¿Puedo pasar desde la versión 5 con mi licencia antigua?',
            a: 'Según el fabricante, las versiones 4 y 5 requieren mantenimiento activo, no una licencia nueva; recomienda una instalación limpia tras guardar la configuración.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Blue Iris encaja si tienes un PC con Windows y quieres muchas cámaras, grabación y detección con IA en un solo programa de pago que mantendrás actualizado. Descártalo si buscas software gratuito o libre, usas Linux o macOS o necesitas hoy una app oficial para Android.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página principal de Blue Iris: precios, requisitos, mantenimiento](https://blueirissoftware.com/)',
          '[Actualizaciones: versión 6.1.9.5, 24 de diciembre de 2026](https://blueirissoftware.com/updates/)',
          '[Actualización crítica de seguridad del servidor web](https://blueirissoftware.com/?p=1165)',
          '[Estado de la app Android](https://blueirissoftware.com/?p=1186)',
          '[Versión 6.0.1: IA integrada](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Frigate](/es/power-local-llm/frigate-review) — grabador libre con detección local.',
          '[LLM Vision](/es/power-local-llm/llm-vision-review) — descripción de eventos en Home Assistant.',
          '[Home Generative Agent](/es/power-local-llm/home-generative-agent-review) — agente domótico local.',
          '[Directorio de software de IA local](/es/directory)',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris: só no Windows, um ano de atualizações',
    seoTitle: 'Blue Iris: só no Windows, um ano de atualizações',
    intro: 'Blue Iris é um software de videomonitoramento para Windows da [Perspective Software LLC](https://blueirissoftware.com/) que grava até 128 câmeras no seu PC e traz serviços próprios de IA desde a versão 6.0.1. A versão atual é a 6.1.9.5, de 24 de dezembro de 2026. Esta análise se baseia nas páginas do fabricante, consultadas em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Blue Iris.',
    metaDescription: 'Análise do Blue Iris: videomonitoramento no Windows por US$ 99,95 com IA local integrada. Um ano de manutenção incluído; o app Android foi retirado.',
    twitterDescription: 'Blue Iris: o que a licença inclui, o que a IA local integrada faz e o que checar antes de liberar o acesso remoto.',
    audience: 'Usuários de Windows que querem gravar câmeras IP ou USB no próprio PC e conhecer custos e limites antes de comprar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Blue Iris',
    targetKeywords: [
      'blue iris análise',
      'software blue iris',
      'preço blue iris',
      'blue iris ia integrada',
      'app android blue iris',
      'blue iris vs frigate',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris é um gravador pago para Windows com até 128 câmeras e detecção por IA dentro do próprio programa.** **Planeje o custo depois: a manutenção básica, que cobre as atualizações, está incluída só por um ano.**',
    quickAnswerTop: {
      pt: {
        question: 'A IA do Blue Iris roda localmente?',
        answer: 'Segundo o fabricante, classificação e contagem de objetos, reconhecimento facial e leitura de placas vêm integrados desde a versão 6, sem servidor de IA separado. CodeProject AI e Blue Onyx seguem como servidores externos opcionais.',
        bullets: [
          'Windows 10 ou 11 de 64 bits; não há versão para macOS ou Linux.',
          'Avaliação gratuita de 15 dias.',
          'Versão 6.1.9.5, última atualização em 24 de dezembro de 2026.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Blue Iris?',
        anchor: 'what-is-blue-iris',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e requisitos',
        anchor: 'key-features',
      },
      {
        label: 'Para onde vão seus vídeos',
        anchor: 'privacy',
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
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leia também',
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
            text: 'Blue Iris é um programa licenciado para Windows que transforma um PC em gravador de câmeras com IA local integrada.',
          },
          {
            type: 'plain-terms',
            text: 'Você liga câmeras a um computador com Windows, e o programa grava e sinaliza pessoas ou veículos no próprio computador.',
          },
        ],
        items: [
          'Preço: US$ 99,95 para até 128 câmeras e US$ 39,95 na licença LE de uma câmera.',
          'Manutenção: um ano incluído, depois US$ 44,95 por ano com renovação automática para continuar recebendo atualizações.',
          'Android: o app do próprio fabricante não está mais publicado no Google Play.',
          'Segurança: uma correção do servidor web saiu em novembro de 2026; mantenha o programa atualizado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site e nas notícias do Blue Iris, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o software. Os preços no Brasil podem variar bastante devido a impostos de importação.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Reserve verba para o segundo ano.** A extensão custa US$ 44,95 por ano com renovação automática ou US$ 49,95 por um único ano; a manutenção Priority, US$ 199,95, e a licença comercial, US$ 39,95 por mês.',
          '**No Android é preciso outro cliente.** O fabricante marcou seu app do Google Play como "Unpublished" por falta de suporte às versões atuais do Android e indica o [BI Viewer](https://biviewer.app/), de terceiros.',
          '**Cuidado ao liberar portas.** Em novembro de 2026 o fabricante pediu a atualização para a 6.1.5.2 por uma possível vulnerabilidade no servidor web, ou o fechamento do acesso pela internet ou o uso de VPN ou túnel.',
          '**Reembolso limitado.** Uma licença ativada é considerada não reembolsável, com exceções pelo suporte; use antes os 15 dias de avaliação.',
          '**Política de privacidade.** O link no rodapé levava a uma página não encontrada quando foi verificado.',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: 'O que é o Blue Iris?',
        content: [
          '**Blue Iris é um software de gerenciamento de vídeo para câmeras IP, webcams USB, placas de captura analógicas ou a área de trabalho do Windows.** Grava continuamente, por horário ou ao detectar movimento ou som, salva imagens JPEG ou arquivos de vídeo e pode rodar como serviço do Windows.',
          'A versão 6 trouxe HTTPS integrado, interface escura, banco de dados reescrito e mais uso da GPU. A 6.0.1 incorporou os serviços de IA; os componentes carregam quando necessários, por isso a primeira análise pode demorar.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Blue Iris é baixado como instalador para Windows no site do fabricante e ativado com uma licença.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows',
            'Como obter': '[Instalador, cerca de 160 MB](https://blueirissoftware.com/)',
          },
          {
            'Opção': 'Licença',
            'Como obter': 'US$ 99,95 completa / US$ 39,95 LE (uma câmera)',
          },
          {
            'Opção': 'Teste',
            'Como obter': '15 dias grátis, prorrogáveis pelo suporte',
          },
          {
            'Opção': 'Site',
            'Como obter': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            'Opção': 'Cliente iPhone',
            'Como obter': '[Blue Iris na App Store](https://apps.apple.com/br/app/blue-iris/id585350145)',
          },
        ],
        note: 'O fabricante vende as licenças em dólares americanos. Não há repositório público de código indicado; o Blue Iris é um software comercial proprietário.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e requisitos',
        content: [
          '**São os recursos declarados pelo fabricante; nenhum foi testado aqui.**',
        ],
        items: [
          '**IA integrada.** Classificação, rastreamento e contagem de objetos, reconhecimento facial e de placas, além de modelos ONNX próprios.',
          '**Hardware.** A versão 6.1 passou a IA para o Windows ML, que segundo o fabricante também usa NPUs e outros aceleradores; a placa Nvidia é opcional.',
          '**Acesso remoto.** Servidor web integrado (UI3) com contas de usuário e notificações no navegador.',
          '**PC mínimo.** Processador Intel recente, 8 GB de RAM e Windows 10 de 64 bits; recomenda-se 1 GB de RAM por câmera de alta resolução e Windows 11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Para onde vão seus vídeos',
        content: [
          '**A gravação e a IA integrada rodam no seu próprio PC com Windows.** Mesmo assim, dados podem sair dele: no acesso remoto, em alertas por e-mail ou mensagem, em transmissão RTMP para serviços como o YouTube ou nas imagens de notificação, para as quais a versão 6 oferece armazenamento temporário hospedado pelo Blue Iris.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O reconhecimento facial e de placas de pessoas fora da sua casa pode ser restrito por lei. Verifique as regras do local filmado; isto não é aconselhamento jurídico.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade da detecção.** As páginas lidas não publicam benchmark e a PromptQuorum não testou.',
          '**Tráfego de rede.** Nenhuma política encontrada diz o que o programa envia ao fabricante, por exemplo na ativação da licença.',
          '**Depois do fim da manutenção.** As páginas não dizem o que deixa de funcionar além das novas atualizações.',
          '**Processadores AMD.** Os requisitos mínimos citam apenas Intel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            Ferramenta: '[Frigate](/pt/power-local-llm/frigate-review)',
            Plataformas: 'Linux, Mac (Docker)',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Gravador aberto com detecção local',
          },
          {
            Ferramenta: '[LLM Vision](/pt/power-local-llm/llm-vision-review)',
            Plataformas: 'Home Assistant',
            'Preço / licença': 'Grátis',
            'Diferença principal': 'Descreve eventos com um modelo de visão',
          },
          {
            Ferramenta: '[Home Generative Agent](/pt/power-local-llm/home-generative-agent-review)',
            Plataformas: 'Home Assistant',
            'Preço / licença': 'Grátis',
            'Diferença principal': 'Agente de casa inteligente, não grava',
          },
        ],
        note: 'Escolha o Blue Iris para um programa Windows com muitas câmeras; escolha o Frigate para um gravador aberto e gratuito no Linux.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso do CodeProject AI no Blue Iris 6?',
            a: 'Não. A IA é integrada; servidores externos continuam possíveis, e o fabricante avisa que o Blue Onyx não lê placas nem identifica rostos.',
          },
          {
            q: 'O Blue Iris roda em Mac?',
            a: 'Não há versão para macOS listada. O fabricante só cita o Parallels e uma possível variante para Apple nos planos para ARM.',
          },
          {
            q: 'Posso migrar da versão 5 com a licença antiga?',
            a: 'Segundo o fabricante, as versões 4 e 5 exigem manutenção ativa, não uma nova licença; ele recomenda instalação limpa após o backup das configurações.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Blue Iris serve para quem tem um PC com Windows e quer muitas câmeras, gravação e detecção por IA em um único programa pago, mantido atualizado. Evite se procura software gratuito ou aberto, usa Linux ou macOS ou precisa hoje de um app oficial para Android.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página inicial do Blue Iris: preços, requisitos, manutenção](https://blueirissoftware.com/)',
          '[Atualizações: versão 6.1.9.5, 24 de dezembro de 2026](https://blueirissoftware.com/updates/)',
          '[Atualização crítica de segurança do servidor web](https://blueirissoftware.com/?p=1165)',
          '[Situação do app Android](https://blueirissoftware.com/?p=1186)',
          '[Versão 6.0.1: IA integrada](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Frigate](/pt/power-local-llm/frigate-review) — gravador aberto com detecção local.',
          '[LLM Vision](/pt/power-local-llm/llm-vision-review) — descrição de eventos no Home Assistant.',
          '[Home Generative Agent](/pt/power-local-llm/home-generative-agent-review) — agente local de casa inteligente.',
          '[Diretório de software de IA local](/pt/directory)',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris：Windows専用、更新は1年分付属',
    seoTitle: 'Blue Iris：Windows専用、更新は1年分付属',
    intro: 'Blue Irisは[Perspective Software LLC](https://blueirissoftware.com/)が提供するWindows向けの防犯カメラ録画ソフトで、最大128台をお使いのPCに録画し、バージョン6.0.1以降はAI機能を内蔵しています。最新版は6.1.9.5（2026年12月24日）です。本記事は2026年12月25日に確認した開発元のページに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Blue IrisはローカルAIを内蔵するWindows向け防犯カメラ録画ソフト（99.95ドル）。保守は1年分が付属し、公式Androidアプリは公開終了です。購入前の確認点をまとめます。',
    twitterDescription: 'Blue Irisのライセンス内容、内蔵ローカルAI、遠隔アクセス前の確認点を整理します。',
    audience: '自分のPCでIPカメラやUSBカメラを録画したい、購入前に費用と制限を知りたいWindowsユーザー。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blue Iris レビュー',
    targetKeywords: [
      'blue iris レビュー',
      'blue iris 使い方',
      'blue iris 価格',
      'blue iris AI',
      'blue iris android アプリ',
      'blue iris frigate 比較',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Irisは最大128台に対応する有料のWindows録画ソフトで、AI検知はソフト内で動作します。** **注意点は維持費で、更新を含む基本保守が付くのは1年間だけです。**',
    quickAnswerTop: {
      ja: {
        question: 'Blue IrisのAIはローカルで動きますか？',
        answer: '開発元によると、バージョン6から物体の分類と計数、顔認識、ナンバープレート読み取りが内蔵され、別のAIサーバーは不要です。CodeProject AIとBlue Onyxは任意の外部サーバーとして使えます。',
        bullets: [
          '64ビット版のWindows 10／11向け。macOSやLinux版の掲載はありません。',
          '15日間の無料評価版があります。',
          'バージョン6.1.9.5、最終更新は2026年12月24日。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Blue Irisとは',
        anchor: 'what-is-blue-iris',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能と動作環境',
        anchor: 'key-features',
      },
      {
        label: '映像の行き先',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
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
        label: '結論',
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
            text: 'Blue Irisは、PCをローカルAI内蔵のカメラ録画機にするライセンス制のWindowsソフトです。',
          },
          {
            type: 'plain-terms',
            text: 'カメラをWindows PCにつなぐと、ソフトが録画し、人や車の検知もそのPC上で行います。',
          },
        ],
        items: [
          '価格：128台まで99.95ドル、1台用のLEは39.95ドル。',
          '保守：1年分が付属し、その後も更新を受けるには自動更新で年44.95ドル。',
          'Android：開発元のアプリはGoogle Playで公開終了。',
          'セキュリティ：2026年11月にWebサーバーの修正が出たため、常に更新してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認したBlue Irisの公式サイトとニュースに基づきます。PromptQuorumは導入・実行・計測をしていません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**2年目の費用を見込みましょう。** 延長は自動更新で年44.95ドル、単年なら49.95ドル。Priority保守は自動更新で199.95ドル、商用ライセンスは月39.95ドルです。',
          '**Androidは別のクライアントが必要です。** 開発元は新しいAndroidへの対応不足を理由にGoogle Playアプリを「Unpublished」にし、第三者の[BI Viewer](https://biviewer.app/)を案内しています。',
          '**ポート開放は慎重に。** 2026年11月、開発元はWebサーバーの脆弱性の可能性を理由に6.1.5.2への更新を求め、できない場合は外部アクセスを閉じるかVPNやトンネルを使うよう案内しました。',
          '**返金は限定的です。** 認証済みライセンスは原則返金不可（サポート経由の例外あり）。まず15日間試してください。',
          '**プライバシーポリシー。** フッターのリンクは確認時点で「ページが見つかりません」でした。',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: 'Blue Irisとは',
        content: [
          '**Blue Irisは、IPカメラ、USBウェブカメラ、アナログキャプチャカード、Windowsの画面を取り込む映像管理ソフトです。** 常時録画、時間指定、動体や音の検知による録画ができ、JPEG画像や動画ファイルを保存し、Windowsサービスとしても動きます。',
          'バージョン6ではHTTPSの内蔵、ダーク調の画面、書き直されたデータベース、GPU活用の拡大が加わりました。6.0.1でAI機能が本体に組み込まれ、部品は初回利用時に読み込まれるため、最初の解析は遅くなることがあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Blue Irisは開発元サイトからWindows用インストーラーを入手し、ライセンスで有効化します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Windows',
            '入手方法': '[インストーラー（約160MB）](https://blueirissoftware.com/)',
          },
          {
            '項目': 'ライセンス',
            '入手方法': '通常版99.95ドル／LE（1台）39.95ドル',
          },
          {
            '項目': '試用',
            '入手方法': '15日間無料、サポート経由で延長可',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            '項目': 'iPhone用',
            '入手方法': '[App StoreのBlue Iris](https://apps.apple.com/jp/app/blue-iris/id585350145)',
          },
        ],
        note: 'ライセンスは米ドルで販売されています。公開ソースコードの掲載はなく、商用のクローズドソースソフトです。',
      },
      features: {
        id: 'key-features',
        title: '機能と動作環境',
        content: [
          '**以下は開発元の説明で、当サイトでは検証していません。**',
        ],
        items: [
          '**内蔵AI。** 物体の分類・追跡・計数、顔認識、ナンバープレート認識に対応し、独自のONNXモデルも使えます。',
          '**ハードウェア。** 6.1でAIはWindows MLに移行し、開発元はNPUなどのアクセラレーターも使えるとしています。Nvidia GPUは任意です。',
          '**遠隔視聴。** ユーザーアカウント付きの内蔵Webサーバー（UI3）とブラウザー通知。',
          '**最低要件。** 新しめのIntel CPU、8GB RAM、64ビット版Windows 10。推奨は高画素カメラ1台につきRAM 1GBとWindows 11です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '映像の行き先',
        content: [
          '**録画と内蔵AIはお使いのWindows PC上で動きます。** ただし、遠隔アクセス、メールやメッセージの通知、YouTubeなどへのRTMP配信、通知用画像（バージョン6はBlue Irisが運営する一時保存を用意）ではデータが外に出ることがあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '家族以外の顔認識やナンバー読み取りは法律で制限される場合があります。撮影場所のルールを確認してください。これは法的助言ではありません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**検知の精度と速度。** 確認したページにベンチマークはなく、当サイトも測定していません。',
          '**通信内容。** ライセンス認証などで開発元に何が送られるかを示すポリシーは見つかりませんでした。',
          '**保守切れ後の挙動。** 新しい更新以外に何が使えなくなるかは記載がありません。',
          '**AMD製CPU。** 最低要件にはIntelのみ記載されています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: [
          'ツール',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Frigate](/ja/power-local-llm/frigate-review)',
            '対応環境': 'Linux、Mac（Docker）',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ローカル物体検知のオープンソース録画',
          },
          {
            'ツール': '[LLM Vision](/ja/power-local-llm/llm-vision-review)',
            '対応環境': 'Home Assistant',
            '価格／ライセンス': '無料',
            '主な違い': '視覚モデルでカメラの出来事を説明',
          },
          {
            'ツール': '[Home Generative Agent](/ja/power-local-llm/home-generative-agent-review)',
            '対応環境': 'Home Assistant',
            '価格／ライセンス': '無料',
            '主な違い': 'スマートホーム用エージェント（録画機能ではない）',
          },
        ],
        note: '多数のカメラをWindowsで扱うならBlue Iris、LinuxでオープンソースならFrigateが向いています。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Blue Iris 6にCodeProject AIは必要ですか？',
            a: '不要です。AIは内蔵されています。外部サーバーも使えますが、開発元によればBlue Onyxはナンバー読み取りと顔の識別に対応していません。',
          },
          {
            q: 'MacでBlue Irisは動きますか？',
            a: 'macOS版の掲載はありません。開発元はARM対応の将来計画としてParallelsやApple向けの可能性に触れているだけです。',
          },
          {
            q: 'バージョン5のライセンスで移行できますか？',
            a: '開発元によると、4や5からは保守が有効であれば新ライセンスは不要です。設定をバックアップして新規インストールすることを勧めています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Blue Irisは、Windows PCで多数のカメラの録画とAI検知を1本の有料ソフトにまとめ、更新を続けられる人に向いています。無料やオープンソースを求める人、LinuxやmacOSの利用者、公式Androidアプリが今必要な人には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Blue Iris公式サイト：価格、動作環境、保守](https://blueirissoftware.com/)',
          '[更新情報：6.1.9.5（2026年12月24日）](https://blueirissoftware.com/updates/)',
          '[Webサーバーの重要なセキュリティ更新](https://blueirissoftware.com/?p=1165)',
          '[Androidアプリの状況](https://blueirissoftware.com/?p=1186)',
          '[バージョン6.0.1：内蔵AI](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Frigate](/ja/power-local-llm/frigate-review) — ローカル検知のオープンソース録画。',
          '[LLM Vision](/ja/power-local-llm/llm-vision-review) — Home Assistantでのカメラ説明。',
          '[Home Generative Agent](/ja/power-local-llm/home-generative-agent-review) — ローカルのスマートホームエージェント。',
          '[ローカルAIソフト一覧](/ja/directory)',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris 评测：仅限 Windows，含一年更新',
    seoTitle: 'Blue Iris 评测：仅限 Windows，含一年更新',
    intro: 'Blue Iris 是 [Perspective Software LLC](https://blueirissoftware.com/) 出品的 Windows 视频监控软件，可在你的电脑上录制最多 128 路摄像头，6.0.1 版起内置 AI 服务。当前版本为 6.1.9.5（2026年12月24日）。本文依据 2026年12月25日查阅的厂商页面撰写；PromptQuorum 未安装或测试过该软件。',
    metaDescription: 'Blue Iris 评测：售价 99.95 美元的 Windows 监控录像软件，内置本地 AI。授权含一年维护，官方 Android 应用已下架。开启远程访问前请先看安全更新。',
    twitterDescription: 'Blue Iris 授权包含什么、内置本地 AI 能做什么，以及开启远程访问前要检查什么。',
    audience: '想在自己的电脑上录制 IP 或 USB 摄像头、购买前想了解费用和限制的 Windows 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blue Iris 评测',
    targetKeywords: [
      'blue iris 评测',
      'blue iris 监控软件',
      'blue iris 价格',
      'blue iris 内置 AI',
      'blue iris 安卓应用',
      'blue iris 与 frigate',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris 是付费的 Windows 录像软件，最多支持 128 路摄像头，AI 检测在程序内部运行。** **需要留意后续费用：涵盖版本更新的基础维护只包含一年。**',
    quickAnswerTop: {
      zh: {
        question: 'Blue Iris 的 AI 在本地运行吗？',
        answer: '厂商称，从第 6 版起，物体分类与计数、人脸识别和车牌读取已内置，无需单独的 AI 服务器。CodeProject AI 和 Blue Onyx 仍可作为可选的外部服务器。',
        bullets: [
          '适用于 64 位 Windows 10 或 11；未列出 macOS 或 Linux 版本。',
          '提供 15 天免费试用。',
          '版本 6.1.9.5，最后更新于 2026年12月24日。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 Blue Iris？',
        anchor: 'what-is-blue-iris',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与系统要求',
        anchor: 'key-features',
      },
      {
        label: '视频数据去向',
        anchor: 'privacy',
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
            text: 'Blue Iris 是一款授权制 Windows 软件，可把电脑变成内置本地 AI 的摄像头录像机。',
          },
          {
            type: 'plain-terms',
            text: '把摄像头接到 Windows 电脑上，软件负责录像，并在这台电脑上识别人员或车辆。',
          },
        ],
        items: [
          '价格：最多 128 路为 99.95 美元，单摄像头 LE 授权为 39.95 美元。',
          '维护：含一年，之后按年自动续订 44.95 美元才能继续获得更新。',
          'Android：厂商自家应用已从 Google Play 下架。',
          '安全：2026年11月发布过网页服务器修复，请保持更新。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的 Blue Iris 官网与公告。PromptQuorum 未安装、运行或测量该软件。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**预留第二年费用。** 续订为每年自动续订 44.95 美元，或单独一年 49.95 美元；Priority 维护自动续订 199.95 美元，商业授权每月 39.95 美元。',
          '**Android 用户需要别的客户端。** 厂商因无法支持当前 Android 版本，将其 Google Play 应用状态改为“Unpublished”，并推荐第三方 [BI Viewer](https://biviewer.app/)。',
          '**端口转发要谨慎。** 2026年11月厂商因网页服务器潜在漏洞要求升级到 6.1.5.2，否则应关闭公网访问或改用 VPN、隧道。',
          '**退款有限制。** 已激活的授权视为不可退款，例外需联系支持；请先用 15 天试用。',
          '**隐私政策。** 核查时页脚的链接返回“页面未找到”。',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: '什么是 Blue Iris？',
        content: [
          '**Blue Iris 是视频管理软件，可采集网络 IP 摄像头、USB 摄像头、模拟采集卡或 Windows 桌面画面。** 支持连续录制、定时录制以及动作或声音触发录制，保存 JPEG 快照或视频文件，并可作为 Windows 服务运行。',
          '第 6 版加入内置 HTTPS、深色界面、重写的数据库以及更多 GPU 利用。6.0.1 将 AI 服务并入程序；组件在首次需要时加载，因此第一次分析可能较慢。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Blue Iris 从厂商网站下载 Windows 安装程序，并以授权激活。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'Windows',
            '获取方式': '[安装包，约 160 MB](https://blueirissoftware.com/)',
          },
          {
            '项目': '授权',
            '获取方式': '完整版 99.95 美元 / LE（单摄像头）39.95 美元',
          },
          {
            '项目': '试用',
            '获取方式': '免费 15 天，可联系支持延长',
          },
          {
            '项目': '官网',
            '获取方式': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            '项目': 'iPhone 客户端',
            '获取方式': '[App Store 上的 Blue Iris](https://apps.apple.com/us/app/blue-iris/id585350145)',
          },
        ],
        note: '授权以美元销售。未列出公开源代码仓库；Blue Iris 是闭源商业软件。',
      },
      features: {
        id: 'key-features',
        title: '功能与系统要求',
        content: [
          '**以下为厂商说明的功能，本站均未测试。**',
        ],
        items: [
          '**内置 AI。** 物体分类、跟踪与计数，人脸和车牌识别，并支持自定义 ONNX 模型。',
          '**硬件。** 6.1 版将 AI 迁到 Windows ML，厂商称可利用 NPU 等加速器；Nvidia 显卡为可选项。',
          '**远程查看。** 内置带用户账户的网页服务器（UI3），支持浏览器推送通知。',
          '**最低配置。** 较新的 Intel 处理器、8 GB 内存、64 位 Windows 10；建议每路高像素摄像头配 1 GB 内存并使用 Windows 11。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '视频数据去向',
        content: [
          '**录像和内置 AI 在你自己的 Windows 电脑上运行。** 但数据仍可能外传：远程访问、邮件或消息告警、向 YouTube 等的 RTMP 推流，以及推送通知图片（第 6 版提供由 Blue Iris 托管的临时存储）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '对家庭成员以外的人做人脸或车牌识别可能受法律限制。请查阅摄像头所在地的规定；本文不构成法律意见。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**检测准确率与速度。** 所查页面未发布基准测试，本站也未测试。',
          '**网络流量。** 没有找到说明程序向厂商发送什么（例如授权激活时）的政策。',
          '**维护到期后的表现。** 页面未说明除新更新外还会停用什么。',
          '**AMD 处理器。** 最低配置只写了 Intel。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Frigate](/zh/power-local-llm/frigate-review)',
            '平台': 'Linux、Mac（Docker）',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '带本地物体检测的开源录像系统',
          },
          {
            '工具': '[LLM Vision](/zh/power-local-llm/llm-vision-review)',
            '平台': 'Home Assistant',
            '价格 / 许可': '免费',
            '主要区别': '用视觉模型描述摄像头事件',
          },
          {
            '工具': '[Home Generative Agent](/zh/power-local-llm/home-generative-agent-review)',
            '平台': 'Home Assistant',
            '价格 / 许可': '免费',
            '主要区别': '智能家居代理，不做录像',
          },
        ],
        note: '需要在 Windows 上管理大量摄像头选 Blue Iris；想要 Linux 上免费开源的录像系统选 Frigate。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Blue Iris 6 还需要 CodeProject AI 吗？',
            a: '不需要，AI 已内置。外部服务器仍可使用，厂商指出 Blue Onyx 不支持车牌读取和人脸识别。',
          },
          {
            q: 'Blue Iris 能在 Mac 上运行吗？',
            a: '未列出 macOS 版本。厂商只在 ARM 未来计划中提到 Parallels 和可能的 Apple 版本。',
          },
          {
            q: '能用旧授权从第 5 版升级吗？',
            a: '厂商称从第 4、5 版升级只需维护有效，无需新授权，建议先备份设置再全新安装。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你有 Windows 电脑，想用一款付费软件管理多路摄像头、录像和 AI 检测，并能持续更新，Blue Iris 合适。想要免费或开源软件、使用 Linux 或 macOS，或现在就需要官方 Android 应用的人不适合。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Blue Iris 官网：价格、配置、维护](https://blueirissoftware.com/)',
          '[更新页面：6.1.9.5 版（2026年12月24日）](https://blueirissoftware.com/updates/)',
          '[网页服务器重要安全更新](https://blueirissoftware.com/?p=1165)',
          '[Android 应用状态](https://blueirissoftware.com/?p=1186)',
          '[6.0.1 版：内置 AI](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Frigate](/zh/power-local-llm/frigate-review) — 带本地检测的开源录像系统。',
          '[LLM Vision](/zh/power-local-llm/llm-vision-review) — 在 Home Assistant 中描述事件。',
          '[Home Generative Agent](/zh/power-local-llm/home-generative-agent-review) — 本地智能家居代理。',
          '[本地 AI 软件目录](/zh/directory)',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris: برنامج لويندوز فقط مع عام من التحديثات',
    seoTitle: 'Blue Iris: برنامج لويندوز فقط مع عام من التحديثات',
    intro: 'Blue Iris برنامج مراقبة بالفيديو لويندوز من [Perspective Software LLC](https://blueirissoftware.com/) يسجّل حتى 128 كاميرا على حاسوبك، ويتضمن خدمات ذكاء اصطناعي خاصة به منذ الإصدار 6.0.1. الإصدار الحالي 6.1.9.5 بتاريخ 24 ديسمبر 2026. تستند هذه المراجعة إلى صفحات الشركة المطلع عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum البرنامج ولم تختبره.',
    metaDescription: 'مراجعة Blue Iris: برنامج مراقبة لويندوز بسعر 99.95 دولارًا مع ذكاء اصطناعي محلي مدمج، وصيانة لعام واحد، وتطبيق أندرويد الرسمي لم يعد منشورًا.',
    twitterDescription: 'ماذا تشمل رخصة Blue Iris وما يفعله الذكاء الاصطناعي المحلي المدمج وما يجب فحصه قبل الوصول عن بُعد.',
    audience: 'مستخدمو ويندوز الذين يريدون تسجيل كاميرات IP أو USB على حاسوبهم ومعرفة التكاليف والقيود قبل الشراء.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Blue Iris',
    targetKeywords: [
      'مراجعة blue iris',
      'برنامج blue iris',
      'سعر blue iris',
      'الذكاء الاصطناعي في blue iris',
      'تطبيق blue iris لأندرويد',
      'blue iris مقابل frigate',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris مسجّل مدفوع لويندوز يدعم حتى 128 كاميرا، ويعمل الكشف بالذكاء الاصطناعي داخل البرنامج نفسه.** **انتبه لتكلفة المتابعة: الصيانة الأساسية التي تشمل التحديثات مضمّنة لعام واحد فقط.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل الذكاء الاصطناعي في Blue Iris محليًا؟',
        answer: 'بحسب الشركة، أصبح تصنيف الأجسام وعدّها والتعرف على الوجوه وقراءة لوحات السيارات مدمجًا منذ الإصدار 6 دون خادم ذكاء اصطناعي منفصل. ويبقى CodeProject AI وBlue Onyx خادمين خارجيين اختياريين.',
        bullets: [
          'ويندوز 10 أو 11 بإصدار 64 بت؛ لا توجد نسخة مدرجة لنظام macOS أو Linux.',
          'تجربة مجانية لمدة 15 يومًا.',
          'الإصدار 6.1.9.5، آخر تحديث في 24 ديسمبر 2026.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Blue Iris؟',
        anchor: 'what-is-blue-iris',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات ومتطلبات التشغيل',
        anchor: 'key-features',
      },
      {
        label: 'إلى أين يذهب الفيديو',
        anchor: 'privacy',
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
            text: 'Blue Iris برنامج مرخّص لويندوز يحوّل الحاسوب إلى مسجّل كاميرات بذكاء اصطناعي محلي مدمج.',
          },
          {
            type: 'plain-terms',
            text: 'توصّل الكاميرات بحاسوب ويندوز فيسجّل البرنامج وينبّه إلى الأشخاص أو المركبات على الحاسوب نفسه.',
          },
        ],
        items: [
          'السعر: 99.95 دولارًا لما يصل إلى 128 كاميرا، و39.95 دولارًا لرخصة LE لكاميرا واحدة.',
          'الصيانة: عام مضمّن، ثم 44.95 دولارًا سنويًا بتجديد تلقائي لمواصلة استلام التحديثات.',
          'أندرويد: تطبيق الشركة نفسه لم يعد منشورًا على Google Play.',
          'الأمان: صدر إصلاح لخادم الويب في نوفمبر 2026، فأبقِ البرنامج محدّثًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى موقع Blue Iris وأخباره المطلع عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج ولم تشغّله ولم تقس أداءه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**احسب تكلفة العام الثاني.** التمديد 44.95 دولارًا سنويًا بتجديد تلقائي أو 49.95 دولارًا لعام واحد؛ وصيانة Priority بـ199.95 دولارًا، والرخصة التجارية 39.95 دولارًا شهريًا.',
          '**مستخدمو أندرويد يحتاجون عميلًا آخر.** غيّرت الشركة حالة تطبيقها على Google Play إلى "Unpublished" لعدم دعمه إصدارات أندرويد الحالية، وتشير إلى [BI Viewer](https://biviewer.app/) من طرف ثالث.',
          '**احذر عند فتح المنافذ.** في نوفمبر 2026 طلبت الشركة التحديث إلى 6.1.5.2 بسبب ثغرة محتملة في خادم الويب، أو إغلاق الوصول من الإنترنت أو استخدام VPN أو نفق.',
          '**الاسترداد محدود.** تُعد الرخصة المفعّلة غير قابلة للاسترداد مع استثناءات عبر الدعم؛ جرّب مدة 15 يومًا أولًا.',
          '**سياسة الخصوصية.** رابطها أسفل الموقع أعاد صفحة "غير موجودة" عند الفحص.',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: 'ما هو Blue Iris؟',
        content: [
          '**Blue Iris برنامج لإدارة الفيديو يلتقط من كاميرات IP الشبكية أو كاميرات USB أو بطاقات الالتقاط التناظرية أو سطح مكتب ويندوز.** يسجّل باستمرار أو وفق جدول أو عند رصد حركة أو صوت، ويحفظ صور JPEG أو ملفات فيديو، ويمكن تشغيله كخدمة ويندوز.',
          'أضاف الإصدار 6 دعم HTTPS المدمج وواجهة داكنة وقاعدة بيانات أعيدت كتابتها واستخدامًا أكبر للمعالج الرسومي. وجعل 6.0.1 خدمات الذكاء الاصطناعي جزءًا من البرنامج؛ تُحمَّل المكونات عند الحاجة لذا قد يتأخر التحليل الأول.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزَّل Blue Iris كمثبّت لويندوز من موقع الشركة ويُفعَّل برخصة.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'ويندوز',
            'طريقة الحصول عليه': '[المثبّت، نحو 160 ميغابايت](https://blueirissoftware.com/)',
          },
          {
            'الخيار': 'الرخصة',
            'طريقة الحصول عليه': '99.95 دولارًا كاملة / 39.95 دولارًا LE (كاميرا)',
          },
          {
            'الخيار': 'التجربة',
            'طريقة الحصول عليه': '15 يومًا مجانًا، قابلة للتمديد عبر الدعم',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            'الخيار': 'عميل iPhone',
            'طريقة الحصول عليه': '[Blue Iris على App Store](https://apps.apple.com/us/app/blue-iris/id585350145)',
          },
        ],
        note: 'تبيع الشركة الرخص بالدولار الأمريكي. لا يوجد مستودع شيفرة عام معلن؛ Blue Iris برنامج تجاري مغلق المصدر.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات ومتطلبات التشغيل',
        content: [
          '**هذه ميزات تعلنها الشركة؛ ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**ذكاء اصطناعي مدمج.** تصنيف الأجسام وتتبعها وعدّها، والتعرف على الوجوه واللوحات، ونماذج ONNX مخصصة.',
          '**العتاد.** نقل الإصدار 6.1 الذكاء الاصطناعي إلى Windows ML الذي تقول الشركة إنه يستخدم NPU ومسرّعات أخرى؛ بطاقة Nvidia اختيارية.',
          '**المشاهدة عن بُعد.** خادم ويب مدمج (UI3) بحسابات مستخدمين وإشعارات في المتصفح.',
          '**الحد الأدنى.** معالج Intel حديث و8 جيجابايت RAM وويندوز 10 بإصدار 64 بت؛ وتوصي الشركة بـ1 جيجابايت لكل كاميرا عالية الدقة وويندوز 11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'إلى أين يذهب الفيديو',
        content: [
          '**يعمل التسجيل والذكاء الاصطناعي المدمج على حاسوبك بويندوز.** لكن قد تغادره بيانات عند الوصول عن بُعد أو التنبيهات بالبريد أو الرسائل أو بث RTMP إلى خدمات مثل YouTube أو صور الإشعارات التي يوفر لها الإصدار 6 تخزينًا مؤقتًا تستضيفه Blue Iris.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'قد يقيّد القانون التعرف على وجوه أو لوحات أشخاص من خارج منزلك. تحقق من القواعد في مكان التصوير؛ هذه ليست استشارة قانونية.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**دقة الكشف وسرعته.** لا تنشر الصفحات المقروءة أي قياسات أداء، ولم تختبرها PromptQuorum.',
          '**حركة الشبكة.** لم نجد سياسة تبيّن ما يرسله البرنامج إلى الشركة، مثلًا عند تفعيل الرخصة.',
          '**بعد انتهاء الصيانة.** لا تذكر الصفحات ما يتوقف غير التحديثات الجديدة.',
          '**معالجات AMD.** تذكر المتطلبات الدنيا Intel فقط.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الرخصة',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Frigate](/ar/power-local-llm/frigate-review)',
            'المنصات': 'Linux وMac (Docker)',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الرئيسي': 'مسجّل مفتوح المصدر بكشف محلي',
          },
          {
            'الأداة': '[LLM Vision](/ar/power-local-llm/llm-vision-review)',
            'المنصات': 'Home Assistant',
            'السعر / الرخصة': 'مجاني',
            'الفرق الرئيسي': 'يصف أحداث الكاميرا بنموذج رؤية',
          },
          {
            'الأداة': '[Home Generative Agent](/ar/power-local-llm/home-generative-agent-review)',
            'المنصات': 'Home Assistant',
            'السعر / الرخصة': 'مجاني',
            'الفرق الرئيسي': 'وكيل للمنزل الذكي لا يسجّل',
          },
        ],
        note: 'اختر Blue Iris لبرنامج ويندوز مع كاميرات كثيرة، وFrigate لمسجّل مجاني مفتوح المصدر على Linux.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى CodeProject AI مع Blue Iris 6؟',
            a: 'لا. الذكاء الاصطناعي مدمج، والخوادم الخارجية تبقى ممكنة، وتشير الشركة إلى أن Blue Onyx لا يقرأ اللوحات ولا يتعرف على الوجوه.',
          },
          {
            q: 'هل يعمل Blue Iris على Mac؟',
            a: 'لا توجد نسخة macOS مدرجة. تذكر الشركة Parallels ونسخة محتملة لأجهزة Apple ضمن خطط ARM المستقبلية فقط.',
          },
          {
            q: 'هل أنتقل من الإصدار 5 برخصتي القديمة؟',
            a: 'بحسب الشركة يحتاج الانتقال من 4 و5 إلى صيانة سارية لا رخصة جديدة، وتوصي بتثبيت جديد بعد حفظ الإعدادات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Blue Iris من يملك حاسوب ويندوز ويريد كاميرات كثيرة وتسجيلًا وكشفًا بالذكاء الاصطناعي في برنامج مدفوع واحد يبقيه محدّثًا. تجنّبه إن أردت برنامجًا مجانيًا أو مفتوح المصدر، أو تستخدم Linux أو macOS، أو تحتاج الآن تطبيقًا رسميًا لأندرويد.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الصفحة الرئيسية لـ Blue Iris: الأسعار والمتطلبات والصيانة](https://blueirissoftware.com/)',
          '[التحديثات: الإصدار 6.1.9.5 في 24 ديسمبر 2026](https://blueirissoftware.com/updates/)',
          '[تحديث أمني مهم لخادم الويب](https://blueirissoftware.com/?p=1165)',
          '[حالة تطبيق أندرويد](https://blueirissoftware.com/?p=1186)',
          '[الإصدار 6.0.1: ذكاء اصطناعي مدمج](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Frigate](/ar/power-local-llm/frigate-review) — مسجّل مفتوح المصدر بكشف محلي.',
          '[LLM Vision](/ar/power-local-llm/llm-vision-review) — وصف أحداث الكاميرا في Home Assistant.',
          '[Home Generative Agent](/ar/power-local-llm/home-generative-agent-review) — وكيل محلي للمنزل الذكي.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    theme: 'Overview & Reference',
    title: 'Blue Iris 리뷰: Windows 전용, 업데이트 1년 포함',
    seoTitle: 'Blue Iris 리뷰: Windows 전용, 업데이트 1년 포함',
    intro: 'Blue Iris는 [Perspective Software LLC](https://blueirissoftware.com/)의 Windows용 영상 보안 프로그램으로, 최대 128대의 카메라를 PC에 녹화하며 6.0.1 버전부터 자체 AI 기능을 내장했습니다. 현재 버전은 2026년 12월 24일자 6.1.9.5입니다. 이 리뷰는 2026년 12월 25일에 확인한 제작사 페이지를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Blue Iris는 로컬 AI를 내장한 99.95달러의 Windows 카메라 녹화 프로그램입니다. 유지보수는 1년 포함되며 공식 Android 앱은 게시가 중단됐습니다.',
    twitterDescription: 'Blue Iris 라이선스 구성, 내장 로컬 AI, 원격 접속 전 점검 사항을 정리했습니다.',
    audience: '자신의 PC에서 IP·USB 카메라를 녹화하려 하고 구매 전에 비용과 제한을 알고 싶은 Windows 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blue Iris 리뷰',
    targetKeywords: [
      'blue iris 리뷰',
      'blue iris 프로그램',
      'blue iris 가격',
      'blue iris 내장 AI',
      'blue iris 안드로이드 앱',
      'blue iris frigate 비교',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'Nvidia',
    ],
    leadAnswerBlock: '**Blue Iris는 최대 128대를 지원하는 유료 Windows 녹화 프로그램이며 AI 감지는 프로그램 안에서 실행됩니다.** **유지 비용을 미리 고려하십시오. 업데이트를 포함하는 기본 유지보수는 1년만 제공됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Blue Iris의 AI는 로컬에서 실행됩니까?',
        answer: '제작사에 따르면 6 버전부터 객체 분류와 계수, 얼굴 인식, 번호판 판독이 내장되어 별도의 AI 서버가 필요 없습니다. CodeProject AI와 Blue Onyx는 선택형 외부 서버로 남아 있습니다.',
        bullets: [
          '64비트 Windows 10 또는 11용이며 macOS·Linux 버전은 안내되지 않습니다.',
          '15일 무료 평가판을 제공합니다.',
          '버전 6.1.9.5, 최종 업데이트 2026년 12월 24일.',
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
        label: '설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Blue Iris란 무엇입니까?',
        anchor: 'what-is-blue-iris',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 요구 사양',
        anchor: 'key-features',
      },
      {
        label: '영상 데이터의 이동',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 내용',
        anchor: 'who-should-not-use',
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
            text: 'Blue Iris는 PC를 로컬 AI가 내장된 카메라 녹화기로 바꾸는 라이선스형 Windows 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '카메라를 Windows PC에 연결하면 프로그램이 녹화하고 사람이나 차량을 그 PC에서 감지합니다.',
          },
        ],
        items: [
          '가격: 최대 128대 99.95달러, 카메라 1대용 LE는 39.95달러입니다.',
          '유지보수: 1년 포함, 이후 업데이트를 계속 받으려면 자동 갱신 연 44.95달러입니다.',
          'Android: 제작사 앱은 Google Play에서 게시가 중단됐습니다.',
          '보안: 2026년 11월 웹 서버 수정이 나왔으므로 최신 상태를 유지하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 Blue Iris 웹사이트와 공지를 바탕으로 합니다. PromptQuorum은 설치·실행·측정을 하지 않았습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인 사항',
        items: [
          '**2년차 비용을 계산하십시오.** 연장은 자동 갱신 연 44.95달러 또는 1회 1년 49.95달러이며, Priority 유지보수는 자동 갱신 199.95달러, 상업용 라이선스는 월 39.95달러입니다.',
          '**Android 사용자는 다른 클라이언트가 필요합니다.** 제작사는 최신 Android 지원 부족을 이유로 Google Play 앱을 "Unpublished"로 바꾸고 서드파티 [BI Viewer](https://biviewer.app/)를 안내합니다.',
          '**포트 포워딩에 주의하십시오.** 2026년 11월 제작사는 웹 서버의 잠재적 취약점 때문에 6.1.5.2 업데이트를 요청했고, 불가하면 외부 접속을 차단하거나 VPN·터널을 쓰라고 안내했습니다.',
          '**환불은 제한적입니다.** 활성화한 라이선스는 환불 불가가 원칙이며 지원팀을 통한 예외가 있습니다. 먼저 15일 평가판을 써 보십시오.',
          '**개인정보 처리방침.** 확인 당시 하단 링크는 "찾을 수 없음" 페이지였습니다.',
        ],
      },
      overview: {
        id: 'what-is-blue-iris',
        title: 'Blue Iris란 무엇입니까?',
        content: [
          '**Blue Iris는 네트워크 IP 카메라, USB 웹캠, 아날로그 캡처 카드, Windows 화면을 수집하는 영상 관리 프로그램입니다.** 상시 녹화, 일정 녹화, 움직임·소리 감지 녹화가 가능하고 JPEG 이미지나 영상 파일을 저장하며 Windows 서비스로도 실행됩니다.',
          '6 버전은 HTTPS 내장, 어두운 화면, 새로 작성한 데이터베이스, 더 넓은 GPU 활용을 추가했습니다. 6.0.1에서 AI 기능이 프로그램에 포함됐고, 구성 요소는 처음 필요할 때 불러오므로 첫 분석은 느릴 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Blue Iris는 제작사 사이트에서 Windows 설치 파일을 받아 라이선스로 활성화합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Windows',
            '받는 방법': '[설치 파일, 약 160MB](https://blueirissoftware.com/)',
          },
          {
            '항목': '라이선스',
            '받는 방법': '정식 99.95달러 / LE(1대) 39.95달러',
          },
          {
            '항목': '체험',
            '받는 방법': '15일 무료, 지원팀을 통해 연장 가능',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[blueirissoftware.com](https://blueirissoftware.com/)',
          },
          {
            '항목': 'iPhone 클라이언트',
            '받는 방법': '[App Store의 Blue Iris](https://apps.apple.com/kr/app/blue-iris/id585350145)',
          },
        ],
        note: '라이선스는 미국 달러로 판매됩니다. 공개 소스 저장소는 안내되지 않으며, 폐쇄형 상용 소프트웨어입니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 요구 사양',
        content: [
          '**다음은 제작사가 밝힌 기능이며 여기서 검증하지 않았습니다.**',
        ],
        items: [
          '**내장 AI.** 객체 분류·추적·계수, 얼굴 및 번호판 인식, 사용자 지정 ONNX 모델을 지원합니다.',
          '**하드웨어.** 6.1에서 AI가 Windows ML로 옮겨졌고 제작사는 NPU 등 가속기도 사용한다고 설명합니다. Nvidia 그래픽 카드는 선택 사항입니다.',
          '**원격 보기.** 사용자 계정이 있는 내장 웹 서버(UI3)와 브라우저 알림.',
          '**최소 사양.** 최신 Intel 프로세서, 8GB RAM, 64비트 Windows 10. 고화소 카메라당 RAM 1GB와 Windows 11을 권장합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '영상 데이터의 이동',
        content: [
          '**녹화와 내장 AI는 사용자의 Windows PC에서 실행됩니다.** 다만 원격 접속, 이메일·메시지 알림, YouTube 등으로의 RTMP 송출, 알림용 이미지(6 버전은 Blue Iris가 운영하는 임시 저장소 제공)에서는 데이터가 외부로 나갈 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '가구 구성원이 아닌 사람의 얼굴·번호판 인식은 법으로 제한될 수 있습니다. 촬영 장소의 규정을 확인하십시오. 이 글은 법률 자문이 아닙니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**감지 정확도와 속도.** 확인한 페이지에는 벤치마크가 없고 PromptQuorum도 시험하지 않았습니다.',
          '**네트워크 통신.** 라이선스 활성화 등에서 제작사로 무엇이 전송되는지 밝힌 정책을 찾지 못했습니다.',
          '**유지보수 만료 후 동작.** 새 업데이트 외에 무엇이 중단되는지 나와 있지 않습니다.',
          '**AMD 프로세서.** 최소 사양에는 Intel만 적혀 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Frigate](/ko/power-local-llm/frigate-review)',
            '플랫폼': 'Linux, Mac(Docker)',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬 객체 감지 오픈소스 녹화기',
          },
          {
            '도구': '[LLM Vision](/ko/power-local-llm/llm-vision-review)',
            '플랫폼': 'Home Assistant',
            '가격 / 라이선스': '무료',
            '주요 차이': '비전 모델로 카메라 이벤트 설명',
          },
          {
            '도구': '[Home Generative Agent](/ko/power-local-llm/home-generative-agent-review)',
            '플랫폼': 'Home Assistant',
            '가격 / 라이선스': '무료',
            '주요 차이': '스마트홈 에이전트, 녹화 기능 아님',
          },
        ],
        note: 'Windows에서 많은 카메라를 다루려면 Blue Iris, Linux의 무료 오픈소스 녹화기를 원하면 Frigate가 맞습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Blue Iris 6에 CodeProject AI가 필요합니까?',
            a: '필요 없습니다. AI가 내장되어 있습니다. 외부 서버도 쓸 수 있으며, 제작사는 Blue Onyx가 번호판 판독과 얼굴 식별을 지원하지 않는다고 밝힙니다.',
          },
          {
            q: 'Mac에서 Blue Iris를 실행할 수 있습니까?',
            a: 'macOS 버전은 안내되지 않습니다. 제작사는 향후 ARM 계획에서 Parallels와 Apple 버전 가능성을 언급할 뿐입니다.',
          },
          {
            q: '기존 라이선스로 5 버전에서 옮길 수 있습니까?',
            a: '제작사에 따르면 4·5 버전에서는 유지보수가 유효하면 새 라이선스가 필요 없으며, 설정을 백업한 뒤 새로 설치하기를 권합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Blue Iris는 Windows PC에서 여러 카메라의 녹화와 AI 감지를 하나의 유료 프로그램으로 운영하고 업데이트를 이어갈 사용자에게 맞습니다. 무료·오픈소스를 원하거나 Linux·macOS를 쓰거나 지금 공식 Android 앱이 필요하면 다른 선택이 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Blue Iris 홈페이지: 가격, 사양, 유지보수](https://blueirissoftware.com/)',
          '[업데이트: 6.1.9.5 (2026년 12월 24일)](https://blueirissoftware.com/updates/)',
          '[웹 서버 중요 보안 업데이트](https://blueirissoftware.com/?p=1165)',
          '[Android 앱 상태](https://blueirissoftware.com/?p=1186)',
          '[6.0.1 버전: 내장 AI](https://blueirissoftware.com/?p=1035)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Frigate](/ko/power-local-llm/frigate-review) — 로컬 감지 오픈소스 녹화기.',
          '[LLM Vision](/ko/power-local-llm/llm-vision-review) — Home Assistant의 카메라 이벤트 설명.',
          '[Home Generative Agent](/ko/power-local-llm/home-generative-agent-review) — 로컬 스마트홈 에이전트.',
          '[로컬 AI 소프트웨어 목록](/ko/directory)',
        ],
      },
    },
  },
}
