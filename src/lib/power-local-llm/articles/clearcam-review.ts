// Clearcam Review — local AI detection and search for RTSP security cameras
// Slug: clearcam-review. Companion to: frigate-review, viseron-review, scrypted-review.
// Sources (all read 2026-12-25, no hands-on testing): clearcam.org (home, FAQ, privacy page), github.com/roryclear/clearcam
// (README, LICENSE, clearcam.py, utils/helpers.py, mainview.html, release 0.2.8, commits), Apple App Store lookup.
// Only price: EUR 1.00 per month Premium, billed by the vendor. No founder badge. No hero image (owner rule).

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    originalSource: 'https://clearcam.org',
    nugget: {
      angle: 'Remote access costs extra',
      fact: 'The GPL-3.0 software runs detection on your own computer for free; viewing feeds and receiving app notifications away from home is the paid Premium service, shown as €1.00 per month on clearcam.org.',
      sourceUrl: 'https://clearcam.org',
      readDate: '2026-12-25',
    },
    title: 'Clearcam Review: What Stays Local and What Is Paid',
    seoTitle: 'Clearcam Review: What Stays Local and What Is Paid',
    intro: '[Clearcam](https://clearcam.org) is open-source software that adds object detection, event recording and search to ordinary security cameras, using your own computer. This review is based on the official website and the GitHub repository, including parts of the source code, read on 25 December 2026; PromptQuorum has not installed or tested Clearcam.',
    metaDescription: 'Clearcam adds local AI detection and search to RTSP cameras. The software is free, remote viewing is paid. Data flow, requirements and open points.',
    twitterDescription: 'Clearcam review: local AI detection for RTSP cameras on Mac or Linux. Free software, paid remote viewing, no login found in the web server code.',
    audience: 'Camera owners who want to know what Clearcam does on their own computer, what costs money, what leaves the network and what to secure first.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Clearcam review',
    targetKeywords: [
      'clearcam review',
      'clearcam nvr',
      'local ai security camera software',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**Clearcam is a free network video recorder that detects objects on RTSP camera feeds using your own computer.** **Viewing and notifications in its phone apps away from home are a paid service.**',
    quickAnswerTop: {
      en: {
        question: 'Is Clearcam free?',
        answer: 'The software is free under GPL-3.0. Remote viewing and mobile notifications through the iOS and Android apps are paid, because they use the maker’s servers; clearcam.org showed €1.00 per month.',
        bullets: [
          'Runs on Mac and Linux with Python 3.12 or later and ffmpeg.',
          'Object detection with YOLOv9 runs on your own GPU or CPU.',
          'We found no login on the web page, so do not expose it to the internet.',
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
        label: 'What Is Clearcam?',
        anchor: 'what-is-clearcam',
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
        label: 'Features',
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
            text: 'Clearcam is GPL-3.0 software that records RTSP security cameras, detects objects with local AI models and lets you search the events.',
          },
          {
            type: 'plain-terms',
            text: 'It watches your camera feeds on a computer at home, notes when a person or vehicle appears and saves the clip so you can find it later.',
          },
        ],
        items: [
          'Latest tagged release: 0.2.8 (31 August 2026); the code was still changing on 23 December 2026, so no stale-project warning applies.',
          'Local models: YOLOv9 for detection, optional OpenCLIP search, experimental face search and Qwen3-VL summaries.',
          'Price: free software; Premium remote access is paid.',
          'Platforms: the computer part runs on Mac and Linux; phone apps exist for iOS and Android.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review from 25 December 2026. PromptQuorum ran no cameras through Clearcam, so detection quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Secure the network first:** we found no login or password check in the [web server code](https://github.com/roryclear/clearcam/blob/main/clearcam.py), and it listens on all network interfaces on port 8080.',
          '**Check the law for cameras:** recording people, and searching by face in particular, is regulated in many countries. This page is not legal advice.',
          '**Plan the disk space:** the code sets a default limit of 256 GB and deletes the oldest files when it is exceeded or free space runs low.',
          '**Windows users:** the README strikes Windows out until an ffmpeg fix is made.',
          '**When an alternative fits:** choose [Frigate](/power-local-llm/frigate-review) if you want a Docker-based recorder; Clearcam’s own FAQ says Frigate suits cheap hardware and integrations better.',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'What Is Clearcam?',
        content: [
          '**Clearcam turns a computer and a few RTSP cameras into a recorder that knows what it is seeing.** It offers detection zones, event alerts, playback by day and search.',
          'The maker’s FAQ describes the aim as being simpler to set up than other recorders while using the computer’s GPU well.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Run the recorder from source; the phone apps come from the app stores.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[clearcam.org](https://clearcam.org)',
          },
          {
            Option: 'Recorder (free)',
            'How to get it': '[GitHub repository](https://github.com/roryclear/clearcam), GPL-3.0; install requirements with pip, then run clearcam.py',
          },
          {
            Option: 'iOS app',
            'How to get it': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694), free download; source is in the repository',
          },
          {
            Option: 'Android app',
            'How to get it': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            Option: 'Privacy page',
            'How to get it': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: 'After starting the program, the web page opens at localhost:8080. Premium is bought on clearcam.org or in the iOS app, where the price may differ.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Any computer that runs Python, ffmpeg and tinygrad should work, according to the project.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'System',
            'What the sources say': 'Mac or Linux; Windows not yet',
          },
          {
            Item: 'Software',
            'What the sources say': 'Python 3.12 or later and ffmpeg',
          },
          {
            Item: 'Hardware',
            'What the sources say': 'No fixed minimum; the FAQ recommends an M-series Mac if unsure',
          },
          {
            Item: 'Cameras',
            'What the sources say': 'RTSP cameras on the same network',
          },
          {
            Item: 'Phone app',
            'What the sources say': 'iOS 15 or newer for the iPhone app',
          },
        ],
        note: 'If the CPU is used instead of the graphics card, the README shows how to select AMD or NVIDIA with a DEV setting.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        items: [
          '**Object detection.** YOLOv9 in five sizes, with zones and notifications for chosen events.',
          '**Search.** Optional OpenCLIP search by text or image; face search is labelled experimental.',
          '**AI summaries.** Optional Qwen3-VL in 2B or 4B writes a short sentence about an event; the settings screen says a Clearcam User ID is required.',
          '**Own alerts.** Notifications can go to your own URL, for example Home Assistant, Pushover or n8n, or to a browser in beta.',
          '**iPhone as camera.** The FAQ says the iOS app can use an iPhone as camera and detector.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Detection runs on your own computer.** Model files are downloaded from Hugging Face; OpenCLIP search, face search and summaries are off by default.',
          'With Premium, video is encrypted before upload. In the [code we read](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py), alert titles and AI summary text are sent to the notification server as text over HTTPS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The page labelled Privacy Policy mainly holds terms for the phone app and does not say how long the servers keep data.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac or Linux users** with RTSP cameras who want detection without a long configuration.',
          '**Tinkerers** comfortable running a Python program from a terminal.',
          '**Not yet for Windows,** or for anyone who needs user accounts on the web page.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Detection quality and speed.** We ran no footage through it.',
          '**Android app details.** We did not read its version or price.',
          '**App terms.** The privacy page forbids modifying the app while the repository carries GPL-3.0; ask the maker before you modify the apps.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[Frigate](/power-local-llm/frigate-review)',
            Platforms: 'Linux, Mac',
            License: 'MIT',
            'Key difference': 'Docker-based recorder with built-in object detection',
          },
          {
            App: '[Viseron](/power-local-llm/viseron-review)',
            Platforms: 'Linux, Docker',
            License: 'MIT',
            'Key difference': 'Mixable detectors set up in a configuration file',
          },
          {
            App: '[Scrypted](/power-local-llm/scrypted-review)',
            Platforms: 'Mac, Windows, Linux, Docker',
            License: 'Mixed',
            'Key difference': 'Focus on smart-home bridges; its recorder is paid',
          },
        ],
        note: 'Short descriptions from our own reviews; none of these was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do my cameras work with it?',
            a: 'The project says any camera that offers RTSP works, as long as it is on the same network.',
          },
          {
            q: 'Can I get alerts without paying?',
            a: 'Yes, according to the README, through your own notification URL or the browser notification beta.',
          },
          {
            q: 'Can I keep my existing recorder?',
            a: 'The FAQ says yes and recommends it for redundancy.',
          },
          {
            q: 'Who maintains Clearcam?',
            a: 'The privacy page names Rory Clear as the service provider.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Clearcam is a lean option for Mac and Linux users who want local AI detection on their cameras and can run a program from a terminal. Keep its web page inside your own network, and decide whether paid remote access is worth it to you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[clearcam.org](https://clearcam.org), including FAQ and [privacy page](https://clearcam.org/privacy), read 25 December 2026.',
          '[GitHub repository](https://github.com/roryclear/clearcam) and [release 0.2.8](https://github.com/roryclear/clearcam/releases/tag/0.2.8).',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py), [helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) and [mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html), read 25 December 2026.',
          '[App Store listing](https://apps.apple.com/gb/app/clearcam/id6743237694).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Frigate Review](/power-local-llm/frigate-review) — self-hosted recorder with object detection.',
          '[Viseron Review](/power-local-llm/viseron-review) — recorder with mixable detectors.',
          '[Scrypted Review](/power-local-llm/scrypted-review) — camera bridge for smart homes.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Clearcam Review: What Stays Local and What Is Paid',
      description: 'Clearcam adds local AI detection and search to RTSP cameras. The software is free, remote viewing is paid. Data flow, requirements and open points.',
      url: 'https://www.promptquorum.com/power-local-llm/clearcam-review',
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
        audienceType: 'People who run security cameras at home or in a small business and want detection on their own computer',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Clearcam',
        },
        {
          '@type': 'Thing',
          name: 'Network video recorder',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'Object detection',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/clearcam-review',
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
          name: 'Clearcam Review',
          item: 'https://www.promptquorum.com/power-local-llm/clearcam-review',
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
    title: 'Clearcam Review: Was lokal bleibt und was Geld kostet',
    seoTitle: 'Clearcam Review: Was lokal bleibt und was Geld kostet',
    intro: '[Clearcam](https://clearcam.org) ist quelloffene Software, die gewöhnliche Überwachungskameras auf Ihrem eigenen Rechner um Objekterkennung, Ereignisaufnahme und Suche ergänzt. Dieses Review stützt sich auf die offizielle Website und das GitHub-Repository einschließlich Teilen des Quellcodes, gelesen am 25. Dezember 2026; PromptQuorum hat Clearcam weder installiert noch getestet.',
    metaDescription: 'Clearcam ergänzt RTSP-Kameras um lokale KI-Erkennung und Suche. Die Software ist frei, der Fernzugriff kostet. Datenfluss und Voraussetzungen im Blick.',
    twitterDescription: 'Clearcam im Review: lokale KI-Erkennung für RTSP-Kameras auf Mac oder Linux. Freie Software, kostenpflichtiger Fernzugriff, im Code kein Login gefunden.',
    audience: 'Kamerabesitzer, die wissen wollen, was Clearcam auf dem eigenen Rechner tut, was Geld kostet, was das Netzwerk verlässt und was zuerst abzusichern ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Clearcam Review',
    targetKeywords: [
      'clearcam review',
      'clearcam nvr',
      'lokale ki überwachungskamera software',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**Clearcam ist ein kostenloser Netzwerk-Videorekorder, der auf dem eigenen Rechner Objekte in RTSP-Kamerabildern erkennt.** **Ansehen und Benachrichtigungen unterwegs in den Handy-Apps sind ein kostenpflichtiger Dienst.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Clearcam kostenlos?',
        answer: 'Die Software ist unter GPL-3.0 frei. Fernzugriff und Benachrichtigungen über die iOS- und Android-Apps kosten Geld, weil sie Server des Anbieters nutzen; clearcam.org zeigte 1,00 € pro Monat.',
        bullets: [
          'Läuft auf Mac und Linux mit Python 3.12 oder neuer und ffmpeg.',
          'Die Objekterkennung mit YOLOv9 läuft auf eigener GPU oder CPU.',
          'Wir fanden keinen Login für die Weboberfläche: nicht ins Internet freigeben.',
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
        label: 'Was ist Clearcam?',
        anchor: 'what-is-clearcam',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'Clearcam ist Software unter GPL-3.0, die RTSP-Kameras aufzeichnet, mit lokalen KI-Modellen Objekte erkennt und Ereignisse durchsuchbar macht.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Rechner zu Hause beobachtet Ihre Kamerabilder, merkt, wenn eine Person oder ein Fahrzeug auftaucht, und speichert den Clip zum späteren Finden.',
          },
        ],
        items: [
          'Neuestes getaggtes Release: 0.2.8 (31. August 2026); am 23. Dezember 2026 wurde der Code noch geändert, ein Veraltet-Hinweis ist nicht nötig.',
          'Lokale Modelle: YOLOv9 zur Erkennung, optional OpenCLIP-Suche, experimentelle Gesichtssuche und Qwen3-VL-Zusammenfassungen.',
          'Preis: Software kostenlos; Fernzugriff per Premium kostenpflichtig.',
          'Plattformen: Der Rechnerteil läuft auf Mac und Linux; Handy-Apps gibt es für iOS und Android.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasiertes Review vom 25. Dezember 2026. PromptQuorum hat keine Kameras mit Clearcam betrieben; Erkennungsqualität und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Zuerst das Netzwerk absichern:** Im [Code des Webservers](https://github.com/roryclear/clearcam/blob/main/clearcam.py) fanden wir keine Anmeldung oder Passwortprüfung; er lauscht auf Port 8080 an allen Netzwerkschnittstellen.',
          '**Kamerarecht prüfen:** Das Aufnehmen von Personen und besonders die Gesichtssuche sind in vielen Ländern geregelt. Diese Seite ist keine Rechtsberatung.',
          '**Speicherplatz planen:** Der Code setzt standardmäßig eine Grenze von 256 GB und löscht die ältesten Dateien, wenn sie überschritten wird oder wenig Platz frei ist.',
          '**Windows:** Im README ist Windows durchgestrichen, bis ein ffmpeg-Fehler behoben ist.',
          '**Wann eine Alternative passt:** [Frigate](/de/power-local-llm/frigate-review), wenn Sie einen Rekorder auf Docker-Basis wollen; laut Clearcam-FAQ eignet sich Frigate besser für günstige Hardware und Integrationen.',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'Was ist Clearcam?',
        content: [
          '**Clearcam macht aus einem Rechner und einigen RTSP-Kameras einen Rekorder, der erkennt, was er sieht.** Geboten werden Erkennungszonen, Ereignisalarme, Wiedergabe nach Tagen und Suche.',
          'Laut FAQ des Anbieters soll die Einrichtung einfacher sein als bei anderen Rekordern und die GPU des Rechners gut genutzt werden.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Den Rekorder startet man aus dem Quellcode; die Handy-Apps kommen aus den App-Stores.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Website',
            Bezugsweg: '[clearcam.org](https://clearcam.org)',
          },
          {
            Option: 'Rekorder (kostenlos)',
            Bezugsweg: '[GitHub-Repository](https://github.com/roryclear/clearcam), GPL-3.0; Abhängigkeiten per pip installieren, dann clearcam.py starten',
          },
          {
            Option: 'iOS-App',
            Bezugsweg: '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694), kostenloser Download; Quellcode im Repository',
          },
          {
            Option: 'Android-App',
            Bezugsweg: '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            Option: 'Datenschutzseite',
            Bezugsweg: '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: 'Nach dem Start ist die Weboberfläche unter localhost:8080 erreichbar. Premium wird auf clearcam.org oder in der iOS-App gekauft, wo der Preis abweichen kann.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Laut Projekt genügt ein Rechner, auf dem Python, ffmpeg und tinygrad laufen.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'System',
            'Angaben der Quellen': 'Mac oder Linux; Windows noch nicht',
          },
          {
            Punkt: 'Software',
            'Angaben der Quellen': 'Python 3.12 oder neuer und ffmpeg',
          },
          {
            Punkt: 'Hardware',
            'Angaben der Quellen': 'Kein festes Minimum; die FAQ empfiehlt im Zweifel einen Mac mit M-Chip',
          },
          {
            Punkt: 'Kameras',
            'Angaben der Quellen': 'RTSP-Kameras im selben Netzwerk',
          },
          {
            Punkt: 'Handy-App',
            'Angaben der Quellen': 'iOS 15 oder neuer für die iPhone-App',
          },
        ],
        note: 'Wird statt der Grafikkarte die CPU genutzt, zeigt das README, wie man mit der Einstellung DEV AMD oder NVIDIA wählt.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        items: [
          '**Objekterkennung.** YOLOv9 in fünf Größen, mit Zonen und Benachrichtigungen für gewählte Ereignisse.',
          '**Suche.** Optionale OpenCLIP-Suche per Text oder Bild; die Gesichtssuche ist als experimentell gekennzeichnet.',
          '**KI-Zusammenfassungen.** Optional schreibt Qwen3-VL mit 2B oder 4B einen kurzen Satz zum Ereignis; laut Einstellungen ist eine Clearcam-User-ID nötig.',
          '**Eigene Alarme.** Benachrichtigungen können an eine eigene URL gehen, etwa Home Assistant, Pushover oder n8n, oder als Beta an den Browser.',
          '**iPhone als Kamera.** Laut FAQ kann die iOS-App ein iPhone als Kamera und Detektor nutzen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Erkennung läuft auf Ihrem eigenen Rechner.** Modelldateien werden von Hugging Face geladen; OpenCLIP-Suche, Gesichtssuche und Zusammenfassungen sind ab Werk aus.',
          'Mit Premium werden Videos vor dem Hochladen verschlüsselt. Im [gelesenen Code](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) gehen Alarmtitel und der Text der KI-Zusammenfassung als Text per HTTPS an den Benachrichtigungsserver.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die als Privacy Policy bezeichnete Seite enthält vor allem Bedingungen für die Handy-App und sagt nicht, wie lange die Server Daten speichern.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Mac- und Linux-Nutzer** mit RTSP-Kameras, die Erkennung ohne lange Konfiguration wollen.',
          '**Bastler,** die ein Python-Programm im Terminal starten können.',
          '**Noch nicht für Windows** oder für alle, die Benutzerkonten in der Weboberfläche brauchen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Erkennungsqualität und Tempo.** Wir haben kein Material verarbeiten lassen.',
          '**Details der Android-App.** Version und Preis haben wir nicht gelesen.',
          '**App-Bedingungen.** Die Datenschutzseite verbietet Änderungen an der App, das Repository steht unter GPL-3.0; fragen Sie den Anbieter, bevor Sie die Apps ändern.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[Frigate](/de/power-local-llm/frigate-review)',
            Plattformen: 'Linux, Mac',
            Lizenz: 'MIT',
            'Wesentlicher Unterschied': 'Rekorder auf Docker-Basis mit eingebauter Objekterkennung',
          },
          {
            App: '[Viseron](/de/power-local-llm/viseron-review)',
            Plattformen: 'Linux, Docker',
            Lizenz: 'MIT',
            'Wesentlicher Unterschied': 'Kombinierbare Detektoren, eingerichtet per Konfigurationsdatei',
          },
          {
            App: '[Scrypted](/de/power-local-llm/scrypted-review)',
            Plattformen: 'Mac, Windows, Linux, Docker',
            Lizenz: 'Gemischt',
            'Wesentlicher Unterschied': 'Schwerpunkt Smart-Home-Anbindung; der Rekorder kostet Geld',
          },
        ],
        note: 'Kurzangaben aus unseren eigenen Reviews; ein Vergleichstest fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Funktionieren meine Kameras damit?',
            a: 'Laut Projekt funktioniert jede Kamera mit RTSP, sofern sie im selben Netzwerk ist.',
          },
          {
            q: 'Gibt es Alarme ohne Bezahlung?',
            a: 'Ja, laut README über eine eigene Benachrichtigungs-URL oder die Browser-Beta.',
          },
          {
            q: 'Kann ich meinen bisherigen Rekorder behalten?',
            a: 'Die FAQ sagt ja und empfiehlt das zur Absicherung.',
          },
          {
            q: 'Wer pflegt Clearcam?',
            a: 'Die Datenschutzseite nennt Rory Clear als Anbieter.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Clearcam ist eine schlanke Wahl für Mac- und Linux-Nutzer, die lokale KI-Erkennung an ihren Kameras wollen und ein Programm im Terminal starten können. Lassen Sie die Weboberfläche im eigenen Netz und entscheiden Sie, ob Ihnen der bezahlte Fernzugriff den Preis wert ist.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[clearcam.org](https://clearcam.org) mit FAQ und [Datenschutzseite](https://clearcam.org/privacy), gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/roryclear/clearcam) und [Release 0.2.8](https://github.com/roryclear/clearcam/releases/tag/0.2.8).',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py), [helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) und [mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html), gelesen am 25. Dezember 2026.',
          '[Eintrag im App Store](https://apps.apple.com/gb/app/clearcam/id6743237694).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Frigate Review](/de/power-local-llm/frigate-review) — selbst gehosteter Rekorder mit Objekterkennung.',
          '[Viseron Review](/de/power-local-llm/viseron-review) — Rekorder mit kombinierbaren Detektoren.',
          '[Scrypted Review](/de/power-local-llm/scrypted-review) — Kamerabrücke fürs Smart Home.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Avis Clearcam : ce qui reste local et ce qui se paie',
    seoTitle: 'Avis Clearcam : ce qui reste local et ce qui se paie',
    intro: '[Clearcam](https://clearcam.org) est un logiciel open source qui ajoute à des caméras de surveillance ordinaires la détection d’objets, l’enregistrement d’événements et la recherche, sur votre propre ordinateur. Cet article repose sur le site officiel et le dépôt GitHub, dont une partie du code source, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Clearcam.',
    metaDescription: 'Clearcam ajoute à vos caméras RTSP une détection et une recherche par IA locale. Logiciel gratuit, accès à distance payant. Données et prérequis.',
    twitterDescription: 'Avis Clearcam : détection par IA locale pour caméras RTSP sur Mac ou Linux. Logiciel gratuit, accès distant payant, aucune connexion trouvée dans le code.',
    audience: 'Propriétaires de caméras qui veulent savoir ce que Clearcam fait sur leur ordinateur, ce qui est payant, ce qui sort du réseau et ce qu’il faut sécuriser.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Clearcam',
    targetKeywords: [
      'clearcam avis',
      'clearcam nvr',
      'logiciel caméra ia locale',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**Clearcam est un enregistreur vidéo gratuit qui détecte les objets dans des flux RTSP avec votre propre ordinateur.** **La consultation et les notifications à distance dans ses applications mobiles forment un service payant.**',
    quickAnswerTop: {
      fr: {
        question: 'Clearcam est-il gratuit ?',
        answer: 'Le logiciel est libre sous GPL-3.0. L’accès à distance et les notifications des applications iOS et Android sont payants, car ils utilisent les serveurs de l’éditeur ; clearcam.org affichait 1,00 € par mois.',
        bullets: [
          'Tourne sur Mac et Linux avec Python 3.12 ou plus récent et ffmpeg.',
          'La détection YOLOv9 s’exécute sur votre GPU ou votre CPU.',
          'Nous n’avons trouvé aucune connexion sur la page web : ne l’exposez pas.',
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
        label: 'Qu’est-ce que Clearcam ?',
        anchor: 'what-is-clearcam',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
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
            text: 'Clearcam est un logiciel sous GPL-3.0 qui enregistre des caméras RTSP, détecte les objets avec des modèles d’IA locaux et permet de chercher les événements.',
          },
          {
            type: 'plain-terms',
            text: 'Un ordinateur chez vous surveille les images, note l’arrivée d’une personne ou d’un véhicule et garde l’extrait pour le retrouver.',
          },
        ],
        items: [
          'Dernière version étiquetée : 0.2.8 (31 août 2026) ; le code évoluait encore le 23 décembre 2026, aucun avertissement d’abandon n’est donc nécessaire.',
          'Modèles locaux : YOLOv9 pour la détection, recherche OpenCLIP en option, recherche de visages expérimentale et résumés Qwen3-VL.',
          'Prix : logiciel gratuit ; accès distant Premium payant.',
          'Plateformes : la partie ordinateur tourne sur Mac et Linux ; des applications existent pour iOS et Android.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Avis fondé sur les sources, daté du 25 décembre 2026. PromptQuorum n’a branché aucune caméra : qualité et vitesse de détection ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Sécurisez d’abord le réseau :** nous n’avons trouvé ni connexion ni mot de passe dans le [code du serveur web](https://github.com/roryclear/clearcam/blob/main/clearcam.py), qui écoute sur toutes les interfaces au port 8080.',
          '**Vérifiez la loi :** filmer des personnes, et surtout chercher par visage, est encadré dans de nombreux pays. Cette page n’est pas un conseil juridique.',
          '**Prévoyez le disque :** le code fixe une limite par défaut de 256 Go et supprime les fichiers les plus anciens en cas de dépassement ou d’espace insuffisant.',
          '**Sous Windows :** le README barre Windows tant qu’un correctif ffmpeg manque.',
          '**Quand préférer une alternative :** [Frigate](/fr/power-local-llm/frigate-review) si vous voulez un enregistreur sous Docker ; la FAQ de Clearcam dit que Frigate convient mieux au matériel peu coûteux et aux intégrations.',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'Qu’est-ce que Clearcam ?',
        content: [
          '**Clearcam transforme un ordinateur et quelques caméras RTSP en un enregistreur qui sait ce qu’il voit.** Il propose des zones de détection, des alertes, la relecture par jour et la recherche.',
          'La FAQ de l’éditeur dit viser une installation plus simple que d’autres enregistreurs tout en exploitant bien le GPU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**L’enregistreur se lance depuis le code source ; les applications mobiles viennent des boutiques.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[clearcam.org](https://clearcam.org)',
          },
          {
            Option: 'Enregistreur (gratuit)',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/roryclear/clearcam), GPL-3.0 ; installer les dépendances avec pip puis lancer clearcam.py',
          },
          {
            Option: 'Application iOS',
            'Comment l’obtenir': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694), téléchargement gratuit ; source dans le dépôt',
          },
          {
            Option: 'Application Android',
            'Comment l’obtenir': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            Option: 'Page de confidentialité',
            'Comment l’obtenir': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: 'Après le démarrage, la page web s’ouvre sur localhost:8080. Premium s’achète sur clearcam.org ou dans l’application iOS, où le prix peut différer.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Selon le projet, tout ordinateur qui exécute Python, ffmpeg et tinygrad devrait convenir.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'Mac ou Linux ; pas encore Windows',
          },
          {
            'Élément': 'Logiciels',
            'Ce que disent les sources': 'Python 3.12 ou plus récent et ffmpeg',
          },
          {
            'Élément': 'Matériel',
            'Ce que disent les sources': 'Aucun minimum ; la FAQ conseille un Mac à puce M en cas de doute',
          },
          {
            'Élément': 'Caméras',
            'Ce que disent les sources': 'Caméras RTSP sur le même réseau',
          },
          {
            'Élément': 'Application',
            'Ce que disent les sources': 'iOS 15 ou plus récent pour l’iPhone',
          },
        ],
        note: 'Si le CPU est utilisé à la place de la carte graphique, le README explique comment choisir AMD ou NVIDIA avec le réglage DEV.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        items: [
          '**Détection d’objets.** YOLOv9 en cinq tailles, avec zones et notifications pour les événements choisis.',
          '**Recherche.** Recherche OpenCLIP en option par texte ou image ; la recherche de visages est dite expérimentale.',
          '**Résumés par IA.** En option, Qwen3-VL en 2B ou 4B rédige une phrase sur l’événement ; les réglages indiquent qu’un identifiant Clearcam est requis.',
          '**Vos alertes.** Les notifications peuvent viser votre URL, par exemple Home Assistant, Pushover ou n8n, ou le navigateur en bêta.',
          '**iPhone en caméra.** La FAQ dit que l’application iOS peut servir de caméra et de détecteur.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La détection s’exécute sur votre ordinateur.** Les modèles sont téléchargés depuis Hugging Face ; recherche OpenCLIP, recherche de visages et résumés sont désactivés par défaut.',
          'Avec Premium, la vidéo est chiffrée avant l’envoi. Dans le [code lu](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py), les titres d’alerte et le texte des résumés partent en clair dans une requête HTTPS vers le serveur de notification.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La page intitulée Privacy Policy contient surtout des conditions pour l’application et n’indique pas combien de temps les serveurs gardent les données.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Utilisateurs Mac ou Linux** avec caméras RTSP qui veulent une détection sans longue configuration.',
          '**Bricoleurs** à l’aise avec un programme Python en terminal.',
          '**Pas encore pour Windows** ni pour qui exige des comptes sur la page web.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse de détection.** Nous n’avons traité aucune vidéo.',
          '**Détails de l’application Android.** Ni version ni prix relevés.',
          '**Conditions des applications.** La page de confidentialité interdit de modifier l’application alors que le dépôt est sous GPL-3.0 ; interrogez l’éditeur avant de modifier.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Frigate](/fr/power-local-llm/frigate-review)',
            Plateformes: 'Linux, Mac',
            Licence: 'MIT',
            'Différence principale': 'Enregistreur sous Docker avec détection intégrée',
          },
          {
            Application: '[Viseron](/fr/power-local-llm/viseron-review)',
            Plateformes: 'Linux, Docker',
            Licence: 'MIT',
            'Différence principale': 'Détecteurs combinables réglés par fichier de configuration',
          },
          {
            Application: '[Scrypted](/fr/power-local-llm/scrypted-review)',
            Plateformes: 'Mac, Windows, Linux, Docker',
            Licence: 'Mixte',
            'Différence principale': 'Axé sur la domotique ; son enregistreur est payant',
          },
        ],
        note: 'Descriptions tirées de nos propres articles ; aucun test comparatif n’a été fait.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Mes caméras sont-elles compatibles ?',
            a: 'Selon le projet, toute caméra RTSP fonctionne si elle est sur le même réseau.',
          },
          {
            q: 'Des alertes sans payer ?',
            a: 'Oui, selon le README, via votre propre URL de notification ou la bêta navigateur.',
          },
          {
            q: 'Puis-je garder mon enregistreur actuel ?',
            a: 'La FAQ répond oui et le conseille par sécurité.',
          },
          {
            q: 'Qui maintient Clearcam ?',
            a: 'La page de confidentialité désigne Rory Clear comme fournisseur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Clearcam est une solution légère pour les utilisateurs Mac et Linux qui veulent une détection par IA locale et savent lancer un programme en terminal. Gardez sa page web dans votre réseau et jugez si l’accès distant payant en vaut la peine.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[clearcam.org](https://clearcam.org), avec FAQ et [page de confidentialité](https://clearcam.org/privacy), lus le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/roryclear/clearcam) et [version 0.2.8](https://github.com/roryclear/clearcam/releases/tag/0.2.8).',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py), [helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) et [mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html), lus le 25 décembre 2026.',
          '[Fiche App Store](https://apps.apple.com/gb/app/clearcam/id6743237694).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Frigate](/fr/power-local-llm/frigate-review) — enregistreur auto-hébergé avec détection.',
          '[Avis Viseron](/fr/power-local-llm/viseron-review) — enregistreur à détecteurs combinables.',
          '[Avis Scrypted](/fr/power-local-llm/scrypted-review) — passerelle caméra pour la maison connectée.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Análisis de Clearcam: qué queda local y qué se paga',
    seoTitle: 'Análisis de Clearcam: qué queda local y qué se paga',
    intro: '[Clearcam](https://clearcam.org) es software de código abierto que añade a cámaras de seguridad corrientes detección de objetos, grabación de eventos y búsqueda, usando tu propio ordenador. Este análisis se basa en la web oficial y el repositorio de GitHub, con partes del código, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Clearcam.',
    metaDescription: 'Clearcam añade a tus cámaras RTSP detección y búsqueda con IA local. El software es gratis y el acceso remoto es de pago. Datos, requisitos y dudas.',
    twitterDescription: 'Análisis de Clearcam: detección con IA local para cámaras RTSP en Mac o Linux. Software gratis, acceso remoto de pago y sin inicio de sesión visto.',
    audience: 'Dueños de cámaras que quieren saber qué hace Clearcam en su ordenador, qué cuesta dinero, qué sale de la red y qué conviene proteger antes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Clearcam',
    targetKeywords: [
      'clearcam análisis',
      'clearcam nvr',
      'software cámara seguridad ia local',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**Clearcam es un grabador de vídeo en red gratuito que detecta objetos en cámaras RTSP con tu propio ordenador.** **Ver las cámaras y recibir avisos fuera de casa en sus apps móviles es un servicio de pago.**',
    quickAnswerTop: {
      es: {
        question: '¿Es gratis Clearcam?',
        answer: 'El software es libre bajo GPL-3.0. El acceso remoto y las notificaciones en las apps de iOS y Android son de pago porque usan servidores del autor; clearcam.org mostraba 1,00 € al mes.',
        bullets: [
          'Funciona en Mac y Linux con Python 3.12 o posterior y ffmpeg.',
          'La detección con YOLOv9 se ejecuta en tu GPU o CPU.',
          'No hallamos inicio de sesión en la web: no la expongas a internet.',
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
        label: '¿Qué es Clearcam?',
        anchor: 'what-is-clearcam',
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
        label: 'Funciones',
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
            text: 'Clearcam es software GPL-3.0 que graba cámaras RTSP, detecta objetos con modelos de IA locales y permite buscar en los eventos.',
          },
          {
            type: 'plain-terms',
            text: 'Un ordenador en casa vigila las imágenes, anota cuándo aparece una persona o un vehículo y guarda el clip para encontrarlo después.',
          },
        ],
        items: [
          'Última versión etiquetada: 0.2.8 (31 de agosto de 2026); el código seguía cambiando el 23 de diciembre de 2026, así que no hace falta aviso de abandono.',
          'Modelos locales: YOLOv9 para detectar, búsqueda OpenCLIP opcional, búsqueda facial experimental y resúmenes con Qwen3-VL.',
          'Precio: software gratis; el acceso remoto Premium es de pago.',
          'Plataformas: la parte del ordenador funciona en Mac y Linux; hay apps para iOS y Android.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes del 25 de diciembre de 2026. PromptQuorum no ha conectado cámaras, por lo que no valora calidad ni velocidad de detección.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Protege antes la red:** no hallamos inicio de sesión ni contraseña en el [código del servidor web](https://github.com/roryclear/clearcam/blob/main/clearcam.py), que escucha en todas las interfaces por el puerto 8080.',
          '**Revisa la ley:** grabar personas, y sobre todo buscar por rostro, está regulado en muchos países. Esta página no es asesoramiento legal.',
          '**Planifica el disco:** el código fija por defecto un límite de 256 GB y borra los archivos más antiguos si se supera o queda poco espacio.',
          '**En Windows:** el README tacha Windows hasta que se corrija un problema con ffmpeg.',
          '**Cuándo conviene otra opción:** [Frigate](/es/power-local-llm/frigate-review) si quieres un grabador con Docker; las preguntas frecuentes de Clearcam dicen que Frigate encaja mejor con hardware barato e integraciones.',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: '¿Qué es Clearcam?',
        content: [
          '**Clearcam convierte un ordenador y unas cámaras RTSP en un grabador que sabe lo que ve.** Ofrece zonas de detección, avisos, reproducción por días y búsqueda.',
          'El autor dice que busca una instalación más sencilla que la de otros grabadores aprovechando bien la GPU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**El grabador se ejecuta desde el código; las apps móviles están en las tiendas.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Web',
            'Cómo conseguirlo': '[clearcam.org](https://clearcam.org)',
          },
          {
            Opción: 'Grabador (gratis)',
            'Cómo conseguirlo': '[Repositorio de GitHub](https://github.com/roryclear/clearcam), GPL-3.0; instala las dependencias con pip y ejecuta clearcam.py',
          },
          {
            Opción: 'App iOS',
            'Cómo conseguirlo': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694), descarga gratuita; el código está en el repositorio',
          },
          {
            Opción: 'App Android',
            'Cómo conseguirlo': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            Opción: 'Página de privacidad',
            'Cómo conseguirlo': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: 'Tras arrancar, la web se abre en localhost:8080. Premium se compra en clearcam.org o en la app de iOS, donde el precio puede variar.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Según el proyecto, sirve cualquier ordenador que ejecute Python, ffmpeg y tinygrad.**',
        ],
        columns: [
          'Aspecto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Sistema',
            'Lo que dicen las fuentes': 'Mac o Linux; Windows todavía no',
          },
          {
            Aspecto: 'Software',
            'Lo que dicen las fuentes': 'Python 3.12 o posterior y ffmpeg',
          },
          {
            Aspecto: 'Hardware',
            'Lo que dicen las fuentes': 'Sin mínimo fijo; las preguntas frecuentes recomiendan un Mac con chip M en caso de duda',
          },
          {
            Aspecto: 'Cámaras',
            'Lo que dicen las fuentes': 'Cámaras RTSP en la misma red',
          },
          {
            Aspecto: 'App móvil',
            'Lo que dicen las fuentes': 'iOS 15 o posterior en iPhone',
          },
        ],
        note: 'Si se usa la CPU en lugar de la tarjeta gráfica, el README explica cómo elegir AMD o NVIDIA con el ajuste DEV.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        items: [
          '**Detección de objetos.** YOLOv9 en cinco tamaños, con zonas y avisos para los eventos elegidos.',
          '**Búsqueda.** Búsqueda opcional con OpenCLIP por texto o imagen; la facial figura como experimental.',
          '**Resúmenes con IA.** De forma opcional, Qwen3-VL de 2B o 4B escribe una frase sobre el evento; los ajustes indican que requiere un ID de usuario de Clearcam.',
          '**Avisos propios.** Las notificaciones pueden ir a tu URL, como Home Assistant, Pushover o n8n, o al navegador en beta.',
          '**iPhone como cámara.** Según las preguntas frecuentes, la app de iOS puede usar el iPhone como cámara y detector.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La detección se ejecuta en tu ordenador.** Los modelos se descargan de Hugging Face; la búsqueda OpenCLIP, la facial y los resúmenes vienen desactivados.',
          'Con Premium, el vídeo se cifra antes de subirse. En el [código leído](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py), los títulos de aviso y el texto del resumen se envían como texto por HTTPS al servidor de notificaciones.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La página titulada Privacy Policy contiene sobre todo condiciones de la app y no dice cuánto tiempo guardan datos los servidores.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac o Linux** con cámaras RTSP que quieren detección sin una configuración larga.',
          '**Aficionados** que sepan ejecutar un programa de Python en la terminal.',
          '**Aún no para Windows** ni para quien necesite cuentas de usuario en la web.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de detección.** No procesamos ningún vídeo.',
          '**Detalles de la app de Android.** No consultamos versión ni precio.',
          '**Condiciones de las apps.** La página de privacidad prohíbe modificar la app y el repositorio es GPL-3.0; pregunta al autor antes de modificarlas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Frigate](/es/power-local-llm/frigate-review)',
            Plataformas: 'Linux, Mac',
            Licencia: 'MIT',
            'Diferencia principal': 'Grabador con Docker y detección integrada',
          },
          {
            App: '[Viseron](/es/power-local-llm/viseron-review)',
            Plataformas: 'Linux, Docker',
            Licencia: 'MIT',
            'Diferencia principal': 'Detectores combinables que se ajustan en un archivo',
          },
          {
            App: '[Scrypted](/es/power-local-llm/scrypted-review)',
            Plataformas: 'Mac, Windows, Linux, Docker',
            Licencia: 'Mixta',
            'Diferencia principal': 'Enfocado en domótica; su grabador es de pago',
          },
        ],
        note: 'Descripciones breves de nuestros propios análisis; no se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Sirven mis cámaras?',
            a: 'Según el proyecto, cualquier cámara con RTSP funciona si está en la misma red.',
          },
          {
            q: '¿Hay avisos sin pagar?',
            a: 'Sí, según el README, con tu propia URL de notificación o la beta del navegador.',
          },
          {
            q: '¿Puedo conservar mi grabador actual?',
            a: 'Las preguntas frecuentes dicen que sí y lo recomiendan como respaldo.',
          },
          {
            q: '¿Quién mantiene Clearcam?',
            a: 'La página de privacidad nombra a Rory Clear como proveedor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Clearcam es una opción ligera para usuarios de Mac y Linux que quieren detección con IA local y saben ejecutar un programa en la terminal. Deja su web dentro de tu red y valora si el acceso remoto de pago te compensa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[clearcam.org](https://clearcam.org), con preguntas frecuentes y [página de privacidad](https://clearcam.org/privacy), leídos el 25 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/roryclear/clearcam) y [versión 0.2.8](https://github.com/roryclear/clearcam/releases/tag/0.2.8).',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py), [helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) y [mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html), leídos el 25 de diciembre de 2026.',
          '[Ficha en App Store](https://apps.apple.com/gb/app/clearcam/id6743237694).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Frigate](/es/power-local-llm/frigate-review) — grabador autoalojado con detección.',
          '[Análisis de Viseron](/es/power-local-llm/viseron-review) — grabador con detectores combinables.',
          '[Análisis de Scrypted](/es/power-local-llm/scrypted-review) — puente de cámaras para el hogar.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Análise do Clearcam: o que fica local e o que é pago',
    seoTitle: 'Análise do Clearcam: o que fica local e o que é pago',
    intro: 'O [Clearcam](https://clearcam.org) é um software de código aberto que adiciona a câmeras de segurança comuns detecção de objetos, gravação de eventos e busca, usando o seu próprio computador. Esta análise se baseia no site oficial e no repositório do GitHub, com partes do código, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Clearcam.',
    metaDescription: 'O Clearcam adiciona detecção e busca com IA local a câmeras RTSP. O software é gratuito e o acesso remoto é pago. Fluxo de dados e requisitos.',
    twitterDescription: 'Análise do Clearcam: detecção com IA local para câmeras RTSP em Mac ou Linux. Software gratuito, acesso remoto pago e nenhum login visto no código.',
    audience: 'Donos de câmeras que querem saber o que o Clearcam faz no próprio computador, o que é pago, o que sai da rede e o que proteger primeiro.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Clearcam',
    targetKeywords: [
      'clearcam análise',
      'clearcam nvr',
      'software câmera segurança ia local',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**O Clearcam é um gravador de vídeo em rede gratuito que detecta objetos em câmeras RTSP usando o seu computador.** **Ver as câmeras e receber avisos fora de casa nos aplicativos de celular é um serviço pago.**',
    quickAnswerTop: {
      pt: {
        question: 'O Clearcam é gratuito?',
        answer: 'O software é livre sob GPL-3.0. O acesso remoto e as notificações nos apps de iOS e Android são pagos porque usam servidores do autor; o clearcam.org mostrava 1,00 € por mês.',
        bullets: [
          'Roda em Mac e Linux com Python 3.12 ou superior e ffmpeg.',
          'A detecção com YOLOv9 roda na sua GPU ou CPU.',
          'Não achamos login na página web: não a exponha à internet.',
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
        label: 'O que é o Clearcam?',
        anchor: 'what-is-clearcam',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos',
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
            text: 'O Clearcam é um software GPL-3.0 que grava câmeras RTSP, detecta objetos com modelos de IA locais e permite buscar os eventos.',
          },
          {
            type: 'plain-terms',
            text: 'Um computador em casa observa as imagens, anota quando surge uma pessoa ou um veículo e guarda o clipe para você achar depois.',
          },
        ],
        items: [
          'Última versão marcada: 0.2.8 (31 de agosto de 2026); o código ainda mudava em 23 de dezembro de 2026, então não cabe aviso de abandono.',
          'Modelos locais: YOLOv9 para detecção, busca OpenCLIP opcional, busca facial experimental e resumos com Qwen3-VL.',
          'Preço: software gratuito; o acesso remoto Premium é pago.',
          'Plataformas: a parte do computador roda em Mac e Linux; há apps para iOS e Android.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes, de 25 de dezembro de 2026. O PromptQuorum não ligou câmeras ao Clearcam, por isso não avalia qualidade nem velocidade de detecção.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Proteja a rede primeiro:** não encontramos login nem senha no [código do servidor web](https://github.com/roryclear/clearcam/blob/main/clearcam.py), que escuta em todas as interfaces na porta 8080.',
          '**Confira a lei:** gravar pessoas, e principalmente buscar por rosto, é regulado em muitos países. Esta página não é aconselhamento jurídico.',
          '**Planeje o disco:** o código define por padrão um limite de 256 GB e apaga os arquivos mais antigos quando ele é ultrapassado ou falta espaço.',
          '**No Windows:** o README risca o Windows até que um problema com o ffmpeg seja corrigido.',
          '**Quando outra opção serve:** [Frigate](/pt/power-local-llm/frigate-review) se você quer um gravador em Docker; as perguntas frequentes do Clearcam dizem que o Frigate combina melhor com hardware barato e integrações.',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'O que é o Clearcam?',
        content: [
          '**O Clearcam transforma um computador e algumas câmeras RTSP em um gravador que entende o que vê.** Oferece zonas de detecção, alertas, reprodução por dia e busca.',
          'Segundo o autor, a ideia é instalar com menos trabalho que outros gravadores e aproveitar bem a GPU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O gravador roda a partir do código; os apps de celular vêm das lojas.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Site',
            'Como obter': '[clearcam.org](https://clearcam.org)',
          },
          {
            Opção: 'Gravador (grátis)',
            'Como obter': '[Repositório no GitHub](https://github.com/roryclear/clearcam), GPL-3.0; instale as dependências com pip e execute clearcam.py',
          },
          {
            Opção: 'App iOS',
            'Como obter': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694), download gratuito; o código está no repositório',
          },
          {
            Opção: 'App Android',
            'Como obter': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            Opção: 'Página de privacidade',
            'Como obter': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: 'Depois de iniciar, a página abre em localhost:8080. O Premium é comprado no clearcam.org ou no app iOS, onde o preço pode ser outro.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Segundo o projeto, serve qualquer computador que rode Python, ffmpeg e tinygrad.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema',
            'O que dizem as fontes': 'Mac ou Linux; Windows ainda não',
          },
          {
            Item: 'Software',
            'O que dizem as fontes': 'Python 3.12 ou superior e ffmpeg',
          },
          {
            Item: 'Hardware',
            'O que dizem as fontes': 'Sem mínimo fixo; o FAQ recomenda um Mac com chip M em caso de dúvida',
          },
          {
            Item: 'Câmeras',
            'O que dizem as fontes': 'Câmeras RTSP na mesma rede',
          },
          {
            Item: 'App de celular',
            'O que dizem as fontes': 'iOS 15 ou superior no iPhone',
          },
        ],
        note: 'Se a CPU for usada no lugar da placa de vídeo, o README mostra como escolher AMD ou NVIDIA com a opção DEV.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        items: [
          '**Detecção de objetos.** YOLOv9 em cinco tamanhos, com zonas e avisos para os eventos escolhidos.',
          '**Busca.** Busca opcional com OpenCLIP por texto ou imagem; a facial é marcada como experimental.',
          '**Resumos com IA.** Opcionalmente o Qwen3-VL de 2B ou 4B escreve uma frase sobre o evento; as configurações informam que é preciso um ID de usuário do Clearcam.',
          '**Avisos próprios.** As notificações podem ir para a sua URL, como Home Assistant, Pushover ou n8n, ou para o navegador em beta.',
          '**iPhone como câmera.** Segundo o FAQ, o app iOS pode usar o iPhone como câmera e detector.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A detecção roda no seu computador.** Os modelos são baixados do Hugging Face; a busca OpenCLIP, a facial e os resumos vêm desligados.',
          'Com o Premium, o vídeo é criptografado antes do envio. No [código lido](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py), os títulos dos alertas e o texto do resumo vão como texto por HTTPS ao servidor de notificações.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A página chamada Privacy Policy traz principalmente termos do aplicativo e não diz por quanto tempo os servidores guardam dados.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Mac ou Linux** com câmeras RTSP que querem detecção sem configuração longa.',
          '**Entusiastas** que sabem rodar um programa Python no terminal.',
          '**Ainda não para Windows** nem para quem precisa de contas de usuário na página web.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade de detecção.** Não processamos nenhum vídeo.',
          '**Detalhes do app Android.** Não consultamos versão nem preço.',
          '**Termos dos apps.** A página de privacidade proíbe modificar o app e o repositório é GPL-3.0; pergunte ao autor antes de modificar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Frigate](/pt/power-local-llm/frigate-review)',
            Plataformas: 'Linux, Mac',
            Licença: 'MIT',
            'Diferença principal': 'Gravador em Docker com detecção integrada',
          },
          {
            App: '[Viseron](/pt/power-local-llm/viseron-review)',
            Plataformas: 'Linux, Docker',
            Licença: 'MIT',
            'Diferença principal': 'Detectores combináveis ajustados em um arquivo',
          },
          {
            App: '[Scrypted](/pt/power-local-llm/scrypted-review)',
            Plataformas: 'Mac, Windows, Linux, Docker',
            Licença: 'Mista',
            'Diferença principal': 'Voltado à automação residencial; o gravador é pago',
          },
        ],
        note: 'Descrições curtas das nossas próprias análises; não houve teste lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Minhas câmeras funcionam?',
            a: 'Segundo o projeto, qualquer câmera com RTSP funciona se estiver na mesma rede.',
          },
          {
            q: 'Há alertas sem pagar?',
            a: 'Sim, segundo o README, com a sua própria URL de notificação ou a beta no navegador.',
          },
          {
            q: 'Posso manter meu gravador atual?',
            a: 'O FAQ diz que sim e recomenda isso como redundância.',
          },
          {
            q: 'Quem mantém o Clearcam?',
            a: 'A página de privacidade cita Rory Clear como fornecedor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Clearcam é uma opção enxuta para quem usa Mac ou Linux, quer detecção com IA local e sabe rodar um programa no terminal. Mantenha a página web dentro da sua rede e avalie se o acesso remoto pago vale para você.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[clearcam.org](https://clearcam.org), com FAQ e [página de privacidade](https://clearcam.org/privacy), lidos em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/roryclear/clearcam) e [versão 0.2.8](https://github.com/roryclear/clearcam/releases/tag/0.2.8).',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py), [helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) e [mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html), lidos em 25 de dezembro de 2026.',
          '[Página na App Store](https://apps.apple.com/gb/app/clearcam/id6743237694).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Frigate](/pt/power-local-llm/frigate-review) — gravador auto-hospedado com detecção.',
          '[Análise do Viseron](/pt/power-local-llm/viseron-review) — gravador com detectores combináveis.',
          '[Análise do Scrypted](/pt/power-local-llm/scrypted-review) — ponte de câmeras para casa conectada.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Clearcamレビュー：ローカル処理と有料部分',
    seoTitle: 'Clearcamレビュー：ローカル処理と有料部分',
    intro: '[Clearcam](https://clearcam.org)は、普通の防犯カメラに物体検出、イベント録画、検索を自分のPCで追加するオープンソースソフトです。本レビューは2026年12月25日に確認した公式サイトとGitHubリポジトリ（ソースコードの一部を含む）に基づきます。PromptQuorumはClearcamをインストールも試用もしていません。',
    metaDescription: 'ClearcamはRTSPカメラにローカルAIの検出と検索を足すソフトです。本体は無料で、外出先からの閲覧は有料。データの流れと必要環境を整理しました。',
    twitterDescription: 'Clearcamレビュー。MacやLinuxでRTSPカメラをローカルAIで検出。本体は無料、外出先アクセスは有料で、コード上にログイン機能は見当たりません。',
    audience: 'Clearcamが手元のPCで何をするのか、何が有料か、何がネットワーク外に出るのか、先に何を守るべきかを知りたいカメラ利用者向け。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Clearcam レビュー',
    targetKeywords: [
      'clearcam レビュー',
      'clearcam nvr',
      'ローカルAI 防犯カメラ ソフト',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**Clearcamは、RTSPカメラの映像内の物体を自分のPCで検出する無料のネットワークビデオレコーダーです。** **スマホアプリで外出先から見たり通知を受けたりする機能は有料サービスです。**',
    quickAnswerTop: {
      ja: {
        question: 'Clearcamは無料ですか？',
        answer: 'ソフトはGPL-3.0で無料です。iOSとAndroidアプリの遠隔閲覧と通知は開発者のサーバーを使うため有料で、clearcam.orgには月額1.00ユーロと表示されていました。',
        bullets: [
          'MacとLinuxで動作し、Python 3.12以降とffmpegが必要です。',
          'YOLOv9の物体検出は手元のGPUかCPUで動きます。',
          'Web画面のログインは見当たらないため、外部に公開しないでください。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Clearcamとは',
        anchor: 'what-is-clearcam',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要環境',
        anchor: 'requirements',
      },
      {
        label: '機能',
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
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替',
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
            text: 'ClearcamはRTSPカメラを録画し、ローカルAIモデルで物体を検出してイベントを検索できるGPL-3.0のソフトです。',
          },
          {
            type: 'plain-terms',
            text: '自宅のPCがカメラ映像を見て、人や車が現れたら記録し、後で探せるように映像を保存します。',
          },
        ],
        items: [
          'タグ付き最新版は0.2.8（2026年8月31日）。2026年12月23日もコードが更新されており、放置の警告は不要です。',
          'ローカルモデル：検出はYOLOv9、任意でOpenCLIP検索、実験的な顔検索、Qwen3-VLの要約。',
          '価格：ソフトは無料、Premiumの遠隔アクセスは有料。',
          '対応：PC側はMacとLinux。スマホアプリはiOSとAndroid。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の資料に基づくレビューです。カメラを接続していないため、検出の品質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に',
        items: [
          '**まずネットワークを守る：** [Webサーバーのコード](https://github.com/roryclear/clearcam/blob/main/clearcam.py)にログインやパスワード確認は見当たらず、ポート8080で全インターフェースを待ち受けます。',
          '**法律を確認：** 人の撮影、特に顔による検索は多くの国で規制されます。本ページは法的助言ではありません。',
          '**ディスク容量を計画：** コードの初期上限は256GBで、超えるか空きが少なくなると古いファイルから削除されます。',
          '**Windowsの場合：** READMEではffmpegの修正が済むまでWindowsが取り消し線になっています。',
          '**他を選ぶ場面：** Docker型のレコーダーなら[Frigate](/ja/power-local-llm/frigate-review)。ClearcamのFAQは、安価な機器や連携にはFrigateが向くとしています。',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'Clearcamとは',
        content: [
          '**Clearcamは、PCと数台のRTSPカメラを「何が映っているか分かる」レコーダーにします。** 検出ゾーン、通知、日別の再生、検索を備えます。',
          '開発者のFAQは、他のレコーダーより設定を簡単にしつつGPUをうまく使うことを目的としています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**レコーダーはソースから起動し、スマホアプリはストアから入手します。**',
        ],
        columns: [
          '手段',
          '入手方法',
        ],
        rows: [
          {
            '手段': 'Webサイト',
            '入手方法': '[clearcam.org](https://clearcam.org)',
          },
          {
            '手段': 'レコーダー（無料）',
            '入手方法': '[GitHubリポジトリ](https://github.com/roryclear/clearcam)、GPL-3.0。pipで依存関係を入れてclearcam.pyを実行',
          },
          {
            '手段': 'iOSアプリ',
            '入手方法': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694)、ダウンロード無料。ソースはリポジトリ内',
          },
          {
            '手段': 'Androidアプリ',
            '入手方法': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            '手段': 'プライバシーページ',
            '入手方法': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: '起動後はlocalhost:8080でWeb画面を開きます。Premiumはclearcam.orgかiOSアプリで購入でき、価格が異なる場合があります。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要環境',
        content: [
          '**Python、ffmpeg、tinygradが動くPCなら使えるはず、と開発元は説明しています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'MacまたはLinux。Windowsは未対応',
          },
          {
            '項目': 'ソフト',
            '情報源の記載': 'Python 3.12以降とffmpeg',
          },
          {
            '項目': 'ハード',
            '情報源の記載': '固定の下限なし。迷う場合はMシリーズMacをFAQが推奨',
          },
          {
            '項目': 'カメラ',
            '情報源の記載': '同じネットワーク上のRTSPカメラ',
          },
          {
            '項目': 'スマホアプリ',
            '情報源の記載': 'iPhoneはiOS 15以降',
          },
        ],
        note: 'グラフィックカードではなくCPUが使われる場合、READMEはDEV設定でAMDかNVIDIAを選ぶ方法を示しています。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        items: [
          '**物体検出。** 5サイズのYOLOv9、ゾーン指定と選んだイベントの通知。',
          '**検索。** 任意のOpenCLIPで文章や画像から検索。顔検索は実験的と表示されています。',
          '**AI要約。** 任意でQwen3-VL（2Bか4B）がイベントを一文にします。設定画面はClearcamのユーザーIDが必要と記しています。',
          '**独自通知。** Home Assistant、Pushover、n8nなど自分のURL、またはベータ版のブラウザ通知に送れます。',
          '**iPhoneをカメラに。** FAQによるとiOSアプリはiPhoneをカメラ兼検出器にできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**検出は自分のPCで動きます。** モデルはHugging Faceから取得し、OpenCLIP検索、顔検索、要約は初期状態でオフです。',
          'Premiumでは映像が暗号化されてから送信されます。[確認したコード](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py)では、通知の件名とAI要約の文章はテキストのままHTTPSで通知サーバーに送られます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Privacy Policyと題するページは主にアプリの利用条件で、サーバーがデータを保持する期間は書かれていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**RTSPカメラを持つMacやLinuxの利用者**で、長い設定なしに検出したい人。',
          '**端末でPythonプログラムを動かせる**人。',
          '**Windows利用者**やWeb画面にユーザーアカウントが必要な人にはまだ向きません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**検出の品質と速度。** 映像を処理させていません。',
          '**Androidアプリの詳細。** バージョンと価格は確認していません。',
          '**アプリの条件。** プライバシーページは改変を禁じる一方、リポジトリはGPL-3.0です。改変前に開発者に確認してください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Frigate](/ja/power-local-llm/frigate-review)',
            '対応OS': 'Linux、Mac',
            'ライセンス': 'MIT',
            '主な違い': '物体検出を内蔵するDocker型レコーダー',
          },
          {
            'アプリ': '[Viseron](/ja/power-local-llm/viseron-review)',
            '対応OS': 'Linux、Docker',
            'ライセンス': 'MIT',
            '主な違い': '設定ファイルで検出器を組み合わせる',
          },
          {
            'アプリ': '[Scrypted](/ja/power-local-llm/scrypted-review)',
            '対応OS': 'Mac、Windows、Linux、Docker',
            'ライセンス': '混合',
            '主な違い': 'スマートホーム連携が中心で録画機能は有料',
          },
        ],
        note: '当サイトの各レビューに基づく短い説明で、並べて試験したものではありません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '手持ちのカメラは使えますか？',
            a: '開発元によると、同じネットワーク上のRTSP対応カメラなら使えます。',
          },
          {
            q: '無料で通知を受けられますか？',
            a: 'READMEによると、自分の通知URLかブラウザ通知のベータ版で可能です。',
          },
          {
            q: '今のレコーダーは残せますか？',
            a: 'FAQは可能と答え、冗長化のため推奨しています。',
          },
          {
            q: '誰が開発していますか？',
            a: 'プライバシーページはサービス提供者をRory Clearとしています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Clearcamは、カメラにローカルAIの検出を加えたい、端末でプログラムを動かせるMacやLinux利用者向けの軽量な選択肢です。Web画面は自分のネットワーク内にとどめ、有料の遠隔アクセスに価値があるか判断してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[clearcam.org](https://clearcam.org)のFAQと[プライバシーページ](https://clearcam.org/privacy)、2026年12月25日確認。',
          '[GitHubリポジトリ](https://github.com/roryclear/clearcam)と[リリース0.2.8](https://github.com/roryclear/clearcam/releases/tag/0.2.8)。',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py)、[helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py)、[mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html)、2026年12月25日確認。',
          '[App Storeの掲載ページ](https://apps.apple.com/gb/app/clearcam/id6743237694)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Frigateレビュー](/ja/power-local-llm/frigate-review) — 物体検出付きのセルフホスト型レコーダー。',
          '[Viseronレビュー](/ja/power-local-llm/viseron-review) — 検出器を組み合わせるレコーダー。',
          '[Scryptedレビュー](/ja/power-local-llm/scrypted-review) — スマートホーム向けカメラ連携。',
          '[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Clearcam 监控软件评测：本地处理与收费部分',
    seoTitle: 'Clearcam 监控软件评测：本地处理与收费部分',
    intro: '[Clearcam](https://clearcam.org) 是一款开源软件，用你自己的电脑为普通监控摄像头增加目标检测、事件录像和搜索。本文基于 2026 年 12 月 25 日查阅的官网和 GitHub 仓库（包括部分源代码）；PromptQuorum 没有安装或试用过 Clearcam。',
    metaDescription: 'Clearcam 为 RTSP 摄像头加上本地 AI 检测和搜索。软件免费，外出远程查看收费。本文整理数据流向、运行要求，以及安装前必须注意的安全与法律事项。',
    twitterDescription: 'Clearcam 评测：在 Mac 或 Linux 上用本地 AI 检测 RTSP 摄像头画面。软件免费，远程访问收费，服务器代码中未见登录验证。',
    audience: '想了解 Clearcam 在自己电脑上做什么、哪些收费、哪些数据会离开网络、应先保护什么的摄像头用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Clearcam 评测',
    targetKeywords: [
      'clearcam 评测',
      'clearcam nvr',
      '本地 AI 监控软件',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**Clearcam 是一款免费的网络录像软件，用你自己的电脑检测 RTSP 摄像头画面中的目标。** **用手机应用在外出时查看画面和接收通知属于收费服务。**',
    quickAnswerTop: {
      zh: {
        question: 'Clearcam 免费吗？',
        answer: '软件以 GPL-3.0 免费开放。iOS 和 Android 应用的远程查看与通知需要使用开发者的服务器，因此收费；clearcam.org 标示为每月 1.00 欧元。',
        bullets: [
          '支持 Mac 和 Linux，需要 Python 3.12 或更高版本与 ffmpeg。',
          'YOLOv9 目标检测在你自己的 GPU 或 CPU 上运行。',
          '未发现网页登录功能，请勿将其暴露到互联网。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '简短回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Clearcam 是什么？',
        anchor: 'what-is-clearcam',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据流与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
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
        label: '资料来源',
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
            text: 'Clearcam 是一款 GPL-3.0 软件，录制 RTSP 摄像头画面，用本地 AI 模型检测目标，并可搜索事件。',
          },
          {
            type: 'plain-terms',
            text: '家里的电脑盯着摄像头画面，发现人或车辆时记下来并保存片段，方便以后查找。',
          },
        ],
        items: [
          '最新带标签版本：0.2.8（2026 年 8 月 31 日）；2026 年 12 月 23 日代码仍在更新，因此无需停更提醒。',
          '本地模型：YOLOv9 检测，可选 OpenCLIP 搜索、实验性人脸搜索和 Qwen3-VL 摘要。',
          '价格：软件免费；Premium 远程访问收费。',
          '平台：电脑端支持 Mac 和 Linux；手机应用支持 iOS 和 Android。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于 2026 年 12 月 25 日的公开资料。PromptQuorum 未接入任何摄像头，故不评价检测质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装之前',
        items: [
          '**先保护网络：** 在[网页服务器代码](https://github.com/roryclear/clearcam/blob/main/clearcam.py)中未发现登录或密码验证，它在 8080 端口监听所有网络接口。',
          '**核对法律规定：** 拍摄他人，尤其是按人脸搜索，在许多国家受监管。本页面不构成法律意见。',
          '**规划磁盘：** 代码默认上限为 256 GB，超出或剩余空间不足时会删除最早的文件。',
          '**Windows 用户：** README 中 Windows 被划掉，需等 ffmpeg 问题修复。',
          '**何时选替代品：** 想要基于 Docker 的录像软件可选 [Frigate](/zh/power-local-llm/frigate-review)；Clearcam 的常见问题称 Frigate 更适合廉价硬件和系统集成。',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'Clearcam 是什么？',
        content: [
          '**Clearcam 把一台电脑和几路 RTSP 摄像头变成能看懂画面的录像机。** 提供检测区域、事件提醒、按日回放和搜索。',
          '开发者在常见问题中称，目标是比其他录像软件更容易设置，同时充分利用电脑的 GPU。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**录像端从源代码运行；手机应用从应用商店获取。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': '网站',
            '如何获取': '[clearcam.org](https://clearcam.org)',
          },
          {
            '方式': '录像端（免费）',
            '如何获取': '[GitHub 仓库](https://github.com/roryclear/clearcam)，GPL-3.0；用 pip 安装依赖后运行 clearcam.py',
          },
          {
            '方式': 'iOS 应用',
            '如何获取': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694)，免费下载；源码在仓库中',
          },
          {
            '方式': 'Android 应用',
            '如何获取': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            '方式': '隐私页面',
            '如何获取': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: '启动后在 localhost:8080 打开网页。Premium 可在 clearcam.org 或 iOS 应用内购买，价格可能不同。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**开发者称，能运行 Python、ffmpeg 和 tinygrad 的电脑应该都可以。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': '系统',
            '资料说明': 'Mac 或 Linux；暂不支持 Windows',
          },
          {
            '项目': '软件',
            '资料说明': 'Python 3.12 或更高版本与 ffmpeg',
          },
          {
            '项目': '硬件',
            '资料说明': '无固定下限；常见问题建议拿不准时用 M 系列 Mac',
          },
          {
            '项目': '摄像头',
            '资料说明': '同一网络中的 RTSP 摄像头',
          },
          {
            '项目': '手机应用',
            '资料说明': 'iPhone 需 iOS 15 或更高',
          },
        ],
        note: '如果程序使用了 CPU 而不是显卡，README 说明了如何用 DEV 设置选择 AMD 或 NVIDIA。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        items: [
          '**目标检测。** 五种大小的 YOLOv9，可设区域并对选定事件发通知。',
          '**搜索。** 可选的 OpenCLIP 支持按文字或图片搜索；人脸搜索标注为实验性。',
          '**AI 摘要。** 可选 Qwen3-VL（2B 或 4B）为事件写一句话；设置界面称需要 Clearcam 用户 ID。',
          '**自定义提醒。** 通知可发到自己的地址，如 Home Assistant、Pushover 或 n8n，也可用测试版浏览器通知。',
          '**iPhone 当摄像头。** 常见问题称 iOS 应用可让 iPhone 充当摄像头和检测器。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流与隐私',
        content: [
          '**检测在你自己的电脑上进行。** 模型文件从 Hugging Face 下载；OpenCLIP 搜索、人脸搜索和摘要默认关闭。',
          '使用 Premium 时，视频先加密再上传。在[查阅的代码](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py)中，提醒标题和 AI 摘要文字以文本形式经 HTTPS 发送到通知服务器。',
        ],
        callouts: [
          {
            type: 'note',
            text: '名为 Privacy Policy 的页面主要是应用使用条款，没有说明服务器保存数据多久。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**有 RTSP 摄像头的 Mac 或 Linux 用户**，希望不做冗长配置就能检测。',
          '**能在终端运行 Python 程序**的动手型用户。',
          '**暂不适合 Windows 用户**，也不适合需要网页用户账户的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**检测质量与速度。** 我们没有处理任何视频。',
          '**Android 应用详情。** 未查阅版本和价格。',
          '**应用条款。** 隐私页面禁止修改应用，而仓库采用 GPL-3.0；修改应用前请先询问开发者。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Frigate](/zh/power-local-llm/frigate-review)',
            '平台': 'Linux、Mac',
            '许可证': 'MIT',
            '主要区别': '基于 Docker、内置目标检测的录像软件',
          },
          {
            '应用': '[Viseron](/zh/power-local-llm/viseron-review)',
            '平台': 'Linux、Docker',
            '许可证': 'MIT',
            '主要区别': '通过配置文件组合多种检测器',
          },
          {
            '应用': '[Scrypted](/zh/power-local-llm/scrypted-review)',
            '平台': 'Mac、Windows、Linux、Docker',
            '许可证': '混合',
            '主要区别': '侧重智能家居对接；录像功能收费',
          },
        ],
        note: '简述来自本站各自的评测，未做并列测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我的摄像头能用吗？',
            a: '开发者称，只要支持 RTSP 且在同一网络即可。',
          },
          {
            q: '不付费能收到提醒吗？',
            a: 'README 称可以，通过自己的通知地址或浏览器通知测试版。',
          },
          {
            q: '现有录像机可以保留吗？',
            a: '常见问题回答可以，并建议作为冗余保留。',
          },
          {
            q: '谁在维护 Clearcam？',
            a: '隐私页面将 Rory Clear 列为服务提供者。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对于想给摄像头加上本地 AI 检测、又能在终端运行程序的 Mac 和 Linux 用户，Clearcam 是一个轻量选择。请让网页只在自己的网络内访问，并自行判断付费远程访问是否值得。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[clearcam.org](https://clearcam.org) 的常见问题与[隐私页面](https://clearcam.org/privacy)，2026 年 12 月 25 日查阅。',
          '[GitHub 仓库](https://github.com/roryclear/clearcam)与 [0.2.8 版本](https://github.com/roryclear/clearcam/releases/tag/0.2.8)。',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py)、[helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) 和 [mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html)，2026 年 12 月 25 日查阅。',
          '[App Store 页面](https://apps.apple.com/gb/app/clearcam/id6743237694)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Frigate 评测](/zh/power-local-llm/frigate-review) — 带目标检测的自托管录像软件。',
          '[Viseron 评测](/zh/power-local-llm/viseron-review) — 可组合检测器的录像软件。',
          '[Scrypted 评测](/zh/power-local-llm/scrypted-review) — 面向智能家居的摄像头桥接。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'مراجعة Clearcam: ما يبقى محلياً وما هو مقابل رسوم',
    seoTitle: 'مراجعة Clearcam: ما يبقى محلياً وما هو مقابل رسوم',
    intro: '[Clearcam](https://clearcam.org) برنامج مفتوح المصدر يضيف إلى كاميرات المراقبة العادية كشف الأجسام وتسجيل الأحداث والبحث باستخدام حاسوبك. تستند هذه المراجعة إلى الموقع الرسمي ومستودع GitHub، ومنه أجزاء من الشيفرة، كما قُرئا في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت Clearcam أو تجربته.',
    metaDescription: 'يضيف Clearcam إلى كاميرات RTSP كشفاً وبحثاً بذكاء اصطناعي محلي. البرنامج مجاني والوصول عن بُعد مدفوع. تدفق البيانات والمتطلبات.',
    twitterDescription: 'مراجعة Clearcam: كشف محلي بالذكاء الاصطناعي لكاميرات RTSP على Mac أو Linux. البرنامج مجاني والوصول عن بُعد مدفوع.',
    audience: 'لأصحاب الكاميرات الذين يريدون معرفة ما يفعله Clearcam على حواسيبهم، وما هو مدفوع، وما يخرج من الشبكة، وما يجب تأمينه أولاً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Clearcam',
    targetKeywords: [
      'مراجعة clearcam',
      'clearcam nvr',
      'برنامج كاميرا مراقبة بذكاء اصطناعي محلي',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**‏Clearcam مسجّل فيديو شبكي مجاني يكشف الأجسام في بث كاميرات RTSP باستخدام حاسوبك.** **أما المشاهدة والإشعارات خارج المنزل في تطبيقات الهاتف فخدمة مدفوعة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Clearcam مجاني؟',
        answer: 'البرنامج حر برخصة GPL-3.0. الوصول عن بُعد وإشعارات تطبيقي iOS وAndroid مدفوعة لأنها تستخدم خوادم المطوّر؛ وكان clearcam.org يعرض 1.00 يورو شهرياً.',
        bullets: [
          'يعمل على Mac وLinux مع Python 3.12 أو أحدث وffmpeg.',
          'يعمل كشف YOLOv9 على المعالج الرسومي أو المركزي لديك.',
          'لم نجد تسجيل دخول في صفحة الويب، فلا تعرّضها للإنترنت.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Clearcam؟',
        anchor: 'what-is-clearcam',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات',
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
            text: '‏Clearcam برنامج برخصة GPL-3.0 يسجّل كاميرات RTSP ويكشف الأجسام بنماذج ذكاء اصطناعي محلية ويتيح البحث في الأحداث.',
          },
          {
            type: 'plain-terms',
            text: 'يراقب حاسوب في المنزل صور الكاميرات، ويسجّل ظهور شخص أو مركبة، ويحفظ المقطع لتجده لاحقاً.',
          },
        ],
        items: [
          'أحدث إصدار موسوم: 0.2.8 (31 أغسطس 2026)؛ وكانت الشيفرة تتغير في 23 ديسمبر 2026، لذا لا حاجة إلى تحذير من التوقف.',
          'النماذج المحلية: YOLOv9 للكشف، وبحث OpenCLIP اختياري، وبحث وجوه تجريبي، وملخصات Qwen3-VL.',
          'السعر: البرنامج مجاني، والوصول عن بُعد عبر Premium مدفوع.',
          'المنصات: جزء الحاسوب يعمل على Mac وLinux، وتوجد تطبيقات لنظامي iOS وAndroid.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة قائمة على المصادر بتاريخ 25 ديسمبر 2026. لم يوصل PromptQuorum أي كاميرا، لذا لا نقيّم جودة الكشف ولا سرعته.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**أمّن الشبكة أولاً:** لم نجد تسجيل دخول ولا كلمة مرور في [شيفرة خادم الويب](https://github.com/roryclear/clearcam/blob/main/clearcam.py)، وهو يستمع على جميع واجهات الشبكة عبر المنفذ 8080.',
          '**راجع القانون:** تصوير الأشخاص، والبحث بالوجه خصوصاً، منظَّم في دول كثيرة. هذه الصفحة ليست استشارة قانونية.',
          '**خطط لمساحة القرص:** تضع الشيفرة حداً افتراضياً قدره 256 جيجابايت وتحذف أقدم الملفات عند تجاوزه أو عند قلة المساحة.',
          '**مستخدمو Windows:** يشطب ملف README نظام Windows إلى أن تُصلَح مشكلة في ffmpeg.',
          '**متى يناسبك بديل:** اختر [Frigate](/ar/power-local-llm/frigate-review) إن أردت مسجّلاً يعمل عبر Docker؛ وتقول الأسئلة الشائعة لدى Clearcam إن Frigate أنسب للعتاد الرخيص وللتكاملات.',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'ما هو Clearcam؟',
        content: [
          '**يحوّل Clearcam حاسوباً وبضع كاميرات RTSP إلى مسجّل يفهم ما يراه.** ويوفر مناطق كشف وتنبيهات وتشغيلاً بحسب اليوم وبحثاً.',
          'تقول الأسئلة الشائعة للمطوّر إن الهدف إعداد أبسط من المسجّلات الأخرى مع استغلال جيد للمعالج الرسومي.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**يُشغَّل المسجّل من الشيفرة المصدرية، وتأتي تطبيقات الهاتف من المتاجر.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[clearcam.org](https://clearcam.org)',
          },
          {
            'الخيار': 'المسجّل (مجاني)',
            'طريقة الحصول': '[مستودع GitHub](https://github.com/roryclear/clearcam)، برخصة GPL-3.0؛ ثبّت المتطلبات عبر pip ثم شغّل clearcam.py',
          },
          {
            'الخيار': 'تطبيق iOS',
            'طريقة الحصول': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694)، تنزيل مجاني؛ الشيفرة في المستودع',
          },
          {
            'الخيار': 'تطبيق Android',
            'طريقة الحصول': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            'الخيار': 'صفحة الخصوصية',
            'طريقة الحصول': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: 'بعد التشغيل تفتح صفحة الويب على localhost:8080. يُشترى Premium من clearcam.org أو من داخل تطبيق iOS حيث قد يختلف السعر.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**بحسب المشروع، يكفي أي حاسوب يشغّل Python وffmpeg وtinygrad.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'النظام',
            'ما تقوله المصادر': 'Mac أو Linux؛ وليس Windows بعد',
          },
          {
            'البند': 'البرمجيات',
            'ما تقوله المصادر': 'Python 3.12 أو أحدث وffmpeg',
          },
          {
            'البند': 'العتاد',
            'ما تقوله المصادر': 'لا حد أدنى ثابت؛ وتوصي الأسئلة الشائعة بحاسوب Mac بشريحة M عند الشك',
          },
          {
            'البند': 'الكاميرات',
            'ما تقوله المصادر': 'كاميرات RTSP على الشبكة نفسها',
          },
          {
            'البند': 'تطبيق الهاتف',
            'ما تقوله المصادر': 'iOS 15 أو أحدث على iPhone',
          },
        ],
        note: 'إذا استُخدم المعالج المركزي بدل بطاقة الرسوميات، يشرح README كيفية اختيار AMD أو NVIDIA عبر الإعداد DEV.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        items: [
          '**كشف الأجسام.** خمسة أحجام من YOLOv9 مع مناطق وإشعارات للأحداث المختارة.',
          '**البحث.** بحث اختياري عبر OpenCLIP بالنص أو الصورة؛ وبحث الوجوه موسوم بأنه تجريبي.',
          '**ملخصات الذكاء الاصطناعي.** اختيارياً يكتب Qwen3-VL بحجم 2B أو 4B جملة عن الحدث؛ وتذكر الإعدادات أنه يتطلب معرّف مستخدم Clearcam.',
          '**تنبيهاتك الخاصة.** يمكن إرسال الإشعارات إلى عنوانك، مثل Home Assistant أو Pushover أو n8n، أو إلى المتصفح بنسخة تجريبية.',
          '**iPhone ككاميرا.** تقول الأسئلة الشائعة إن تطبيق iOS يستطيع استخدام iPhone ككاميرا وكاشف.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يجري الكشف على حاسوبك.** تُنزَّل ملفات النماذج من Hugging Face؛ وبحث OpenCLIP وبحث الوجوه والملخصات معطلة افتراضياً.',
          'مع Premium يُشفَّر الفيديو قبل رفعه. وفي [الشيفرة التي قرأناها](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) تُرسَل عناوين التنبيهات ونص الملخص كنص عبر HTTPS إلى خادم الإشعارات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'الصفحة المعنونة Privacy Policy تتضمن أساساً شروط تطبيق الهاتف ولا تذكر مدة احتفاظ الخوادم بالبيانات.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac أو Linux** أصحاب كاميرات RTSP الذين يريدون الكشف دون إعداد طويل.',
          '**الهواة** القادرون على تشغيل برنامج Python من الطرفية.',
          '**لا يناسب Windows بعد** ولا من يحتاج إلى حسابات مستخدمين في صفحة الويب.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الكشف وسرعته.** لم نعالج أي فيديو.',
          '**تفاصيل تطبيق Android.** لم نقرأ رقم الإصدار ولا السعر.',
          '**شروط التطبيقات.** تمنع صفحة الخصوصية تعديل التطبيق بينما المستودع برخصة GPL-3.0؛ اسأل المطوّر قبل تعديل التطبيقات.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Frigate](/ar/power-local-llm/frigate-review)',
            'المنصات': 'Linux وMac',
            'الرخصة': 'MIT',
            'الفرق الأساسي': 'مسجّل عبر Docker بكشف أجسام مدمج',
          },
          {
            'التطبيق': '[Viseron](/ar/power-local-llm/viseron-review)',
            'المنصات': 'Linux وDocker',
            'الرخصة': 'MIT',
            'الفرق الأساسي': 'كواشف قابلة للمزج تُضبط في ملف إعدادات',
          },
          {
            'التطبيق': '[Scrypted](/ar/power-local-llm/scrypted-review)',
            'المنصات': 'Mac وWindows وLinux وDocker',
            'الرخصة': 'مختلطة',
            'الفرق الأساسي': 'يركز على ربط المنزل الذكي؛ ومسجّله مدفوع',
          },
        ],
        note: 'أوصاف موجزة من مراجعاتنا؛ ولم تُختبر هذه البرامج جنباً إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تعمل كاميراتي معه؟',
            a: 'بحسب المشروع تعمل أي كاميرا تدعم RTSP ما دامت على الشبكة نفسها.',
          },
          {
            q: 'هل أحصل على تنبيهات دون دفع؟',
            a: 'نعم بحسب README، عبر عنوان إشعارات خاص بك أو نسخة المتصفح التجريبية.',
          },
          {
            q: 'هل أحتفظ بمسجّلي الحالي؟',
            a: 'تجيب الأسئلة الشائعة بنعم وتوصي بذلك للاحتياط.',
          },
          {
            q: 'من يطوّر Clearcam؟',
            a: 'تسمّي صفحة الخصوصية Rory Clear مقدّماً للخدمة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: '‏Clearcam خيار خفيف لمستخدمي Mac وLinux الذين يريدون كشفاً بذكاء اصطناعي محلي ويستطيعون تشغيل برنامج من الطرفية. أبقِ صفحة الويب داخل شبكتك، وقرر إن كان الوصول المدفوع عن بُعد يستحق.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[clearcam.org](https://clearcam.org) مع الأسئلة الشائعة و[صفحة الخصوصية](https://clearcam.org/privacy)، قُرئت في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/roryclear/clearcam) و[الإصدار 0.2.8](https://github.com/roryclear/clearcam/releases/tag/0.2.8).',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py) و[helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py) و[mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html)، قُرئت في 25 ديسمبر 2026.',
          '[صفحة App Store](https://apps.apple.com/gb/app/clearcam/id6743237694).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Frigate](/ar/power-local-llm/frigate-review) — مسجّل ذاتي الاستضافة بكشف الأجسام.',
          '[مراجعة Viseron](/ar/power-local-llm/viseron-review) — مسجّل بكواشف قابلة للمزج.',
          '[مراجعة Scrypted](/ar/power-local-llm/scrypted-review) — جسر كاميرات للمنزل الذكي.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Clearcam 리뷰: 로컬 처리와 유료 범위',
    seoTitle: 'Clearcam 리뷰: 로컬 처리와 유료 범위',
    intro: '[Clearcam](https://clearcam.org)은 일반 보안 카메라에 객체 감지, 이벤트 녹화, 검색을 내 컴퓨터에서 더해 주는 오픈 소스 소프트웨어입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 웹사이트와 GitHub 저장소(소스 코드 일부 포함)를 바탕으로 하며, PromptQuorum은 Clearcam을 설치하거나 사용해 보지 않았습니다.',
    metaDescription: 'Clearcam은 RTSP 카메라에 로컬 AI 감지와 검색을 더합니다. 소프트웨어는 무료, 외부에서 보기는 유료입니다. 데이터 흐름과 요구 사양을 정리했습니다.',
    twitterDescription: 'Clearcam 리뷰: Mac·Linux에서 RTSP 카메라를 로컬 AI로 감지합니다. 소프트웨어는 무료, 원격 접속은 유료이며 로그인 기능은 확인되지 않았습니다.',
    audience: 'Clearcam이 내 컴퓨터에서 무엇을 하는지, 무엇이 유료인지, 무엇이 네트워크를 벗어나는지, 먼저 무엇을 보호할지 알고 싶은 카메라 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Clearcam 리뷰',
    targetKeywords: [
      'clearcam 리뷰',
      'clearcam nvr',
      '로컬 AI 보안 카메라 소프트웨어',
      'clearcam premium',
    ],
    current_models_mentioned: [
      'YOLOv9',
      'Qwen3-VL',
      'OpenCLIP',
      'AdaFace',
    ],
    current_hardware_mentioned: [
      'Apple M-series Mac',
      'Linux computer',
    ],
    leadAnswerBlock: '**Clearcam은 내 컴퓨터로 RTSP 카메라 영상 속 객체를 감지하는 무료 네트워크 비디오 녹화 소프트웨어입니다.** **휴대폰 앱으로 외부에서 영상을 보고 알림을 받는 기능은 유료 서비스입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Clearcam은 무료인가요?',
        answer: '소프트웨어는 GPL-3.0으로 무료입니다. iOS·Android 앱의 원격 보기와 알림은 개발자 서버를 쓰므로 유료이며, clearcam.org에는 월 1.00유로로 표시되어 있었습니다.',
        bullets: [
          'Python 3.12 이상과 ffmpeg가 있는 Mac·Linux에서 동작합니다.',
          'YOLOv9 객체 감지는 내 GPU 또는 CPU에서 실행됩니다.',
          '웹 화면의 로그인이 확인되지 않으니 인터넷에 노출하지 마세요.',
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
        label: '설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Clearcam이란?',
        anchor: 'what-is-clearcam',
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
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 것',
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
            text: 'Clearcam은 RTSP 카메라를 녹화하고 로컬 AI 모델로 객체를 감지해 이벤트를 검색할 수 있는 GPL-3.0 소프트웨어입니다.',
          },
          {
            type: 'plain-terms',
            text: '집 컴퓨터가 카메라 영상을 지켜보다가 사람이나 차량이 나타나면 기록하고, 나중에 찾을 수 있게 영상을 저장합니다.',
          },
        ],
        items: [
          '태그가 붙은 최신 버전은 0.2.8(2026년 8월 31일)이며, 2026년 12월 23일에도 코드가 바뀌어 방치 경고는 필요 없습니다.',
          '로컬 모델: 감지용 YOLOv9, 선택형 OpenCLIP 검색, 실험적 얼굴 검색, Qwen3-VL 요약.',
          '가격: 소프트웨어는 무료, Premium 원격 접속은 유료.',
          '플랫폼: 컴퓨터 부분은 Mac·Linux, 휴대폰 앱은 iOS·Android.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 자료를 바탕으로 한 리뷰입니다. 카메라를 연결하지 않았으므로 감지 품질과 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전에',
        items: [
          '**네트워크부터 보호하세요:** [웹 서버 코드](https://github.com/roryclear/clearcam/blob/main/clearcam.py)에서 로그인이나 비밀번호 확인을 찾지 못했고, 8080 포트로 모든 네트워크 인터페이스에서 접속을 받습니다.',
          '**법률 확인:** 사람을 촬영하는 것, 특히 얼굴 검색은 여러 나라에서 규제됩니다. 이 페이지는 법률 자문이 아닙니다.',
          '**디스크 계획:** 코드의 기본 한도는 256GB이며, 넘거나 여유 공간이 부족하면 오래된 파일부터 삭제합니다.',
          '**Windows 사용자:** README는 ffmpeg 문제가 고쳐질 때까지 Windows에 취소선을 그어 두었습니다.',
          '**대안이 맞는 경우:** Docker 기반 녹화 소프트웨어를 원하면 [Frigate](/ko/power-local-llm/frigate-review). Clearcam FAQ는 저가 하드웨어와 연동에는 Frigate가 더 맞는다고 설명합니다.',
        ],
      },
      overview: {
        id: 'what-is-clearcam',
        title: 'Clearcam이란?',
        content: [
          '**Clearcam은 컴퓨터 한 대와 RTSP 카메라 몇 대를, 무엇이 보이는지 아는 녹화기로 만듭니다.** 감지 영역, 이벤트 알림, 날짜별 재생, 검색을 제공합니다.',
          '개발자 FAQ는 다른 녹화 소프트웨어보다 설정이 간단하면서 GPU를 잘 활용하는 것이 목표라고 말합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**녹화 소프트웨어는 소스에서 실행하고, 휴대폰 앱은 앱 스토어에서 받습니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': '웹사이트',
            '받는 곳': '[clearcam.org](https://clearcam.org)',
          },
          {
            '방법': '녹화 소프트웨어(무료)',
            '받는 곳': '[GitHub 저장소](https://github.com/roryclear/clearcam), GPL-3.0. pip로 의존성을 설치한 뒤 clearcam.py 실행',
          },
          {
            '방법': 'iOS 앱',
            '받는 곳': '[App Store](https://apps.apple.com/gb/app/clearcam/id6743237694), 무료 다운로드. 소스는 저장소에 있음',
          },
          {
            '방법': 'Android 앱',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=com.rors.clearcam)',
          },
          {
            '방법': '개인정보 페이지',
            '받는 곳': '[clearcam.org/privacy](https://clearcam.org/privacy)',
          },
        ],
        note: '실행 후 localhost:8080에서 웹 화면이 열립니다. Premium은 clearcam.org 또는 iOS 앱에서 구매하며 가격이 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**프로젝트에 따르면 Python, ffmpeg, tinygrad가 실행되는 컴퓨터면 됩니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Mac 또는 Linux. Windows는 아직 미지원',
          },
          {
            '항목': '소프트웨어',
            '출처의 설명': 'Python 3.12 이상과 ffmpeg',
          },
          {
            '항목': '하드웨어',
            '출처의 설명': '정해진 최소치 없음. 확실하지 않으면 M 시리즈 Mac을 FAQ가 권장',
          },
          {
            '항목': '카메라',
            '출처의 설명': '같은 네트워크의 RTSP 카메라',
          },
          {
            '항목': '휴대폰 앱',
            '출처의 설명': 'iPhone은 iOS 15 이상',
          },
        ],
        note: '그래픽 카드 대신 CPU가 쓰이면 README의 DEV 설정으로 AMD 또는 NVIDIA를 선택할 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        items: [
          '**객체 감지.** 다섯 가지 크기의 YOLOv9, 영역 지정과 선택한 이벤트 알림.',
          '**검색.** 선택형 OpenCLIP으로 글이나 이미지 검색. 얼굴 검색은 실험적 기능으로 표시됩니다.',
          '**AI 요약.** 선택 시 Qwen3-VL 2B 또는 4B가 이벤트를 한 문장으로 씁니다. 설정 화면은 Clearcam 사용자 ID가 필요하다고 안내합니다.',
          '**자체 알림.** Home Assistant, Pushover, n8n 같은 내 URL이나 베타 브라우저 알림으로 보낼 수 있습니다.',
          '**iPhone을 카메라로.** FAQ에 따르면 iOS 앱으로 iPhone을 카메라 겸 감지기로 쓸 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**감지는 내 컴퓨터에서 실행됩니다.** 모델 파일은 Hugging Face에서 받으며, OpenCLIP 검색·얼굴 검색·요약은 기본적으로 꺼져 있습니다.',
          'Premium에서는 영상이 암호화된 뒤 업로드됩니다. [확인한 코드](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py)에서는 알림 제목과 AI 요약 글이 텍스트 그대로 HTTPS를 통해 알림 서버로 전송됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Privacy Policy라는 페이지는 주로 앱 이용 조건이며 서버가 데이터를 얼마나 보관하는지 밝히지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**RTSP 카메라가 있는 Mac·Linux 사용자** 중 긴 설정 없이 감지를 원하는 사람.',
          '**터미널에서 Python 프로그램을 실행할 수 있는** 사람.',
          '**Windows 사용자**나 웹 화면에 사용자 계정이 필요한 경우에는 아직 맞지 않습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**감지 품질과 속도.** 영상을 처리해 보지 않았습니다.',
          '**Android 앱 세부 정보.** 버전과 가격을 확인하지 않았습니다.',
          '**앱 이용 조건.** 개인정보 페이지는 앱 수정을 금지하지만 저장소는 GPL-3.0입니다. 앱을 수정하기 전에 개발자에게 문의하세요.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Frigate](/ko/power-local-llm/frigate-review)',
            '플랫폼': 'Linux, Mac',
            '라이선스': 'MIT',
            '주요 차이': '객체 감지를 내장한 Docker 기반 녹화 소프트웨어',
          },
          {
            '앱': '[Viseron](/ko/power-local-llm/viseron-review)',
            '플랫폼': 'Linux, Docker',
            '라이선스': 'MIT',
            '주요 차이': '설정 파일로 감지기를 조합',
          },
          {
            '앱': '[Scrypted](/ko/power-local-llm/scrypted-review)',
            '플랫폼': 'Mac, Windows, Linux, Docker',
            '라이선스': '혼합',
            '주요 차이': '스마트홈 연동 중심이며 녹화 기능은 유료',
          },
        ],
        note: '자체 리뷰를 바탕으로 한 짧은 설명이며 나란히 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '내 카메라도 되나요?',
            a: '프로젝트에 따르면 같은 네트워크의 RTSP 카메라면 동작합니다.',
          },
          {
            q: '무료로 알림을 받을 수 있나요?',
            a: 'README에 따르면 자체 알림 URL이나 브라우저 알림 베타로 가능합니다.',
          },
          {
            q: '기존 녹화기를 계속 써도 되나요?',
            a: 'FAQ는 가능하다고 답하며 이중화를 위해 권장합니다.',
          },
          {
            q: '누가 관리하나요?',
            a: '개인정보 페이지는 서비스 제공자로 Rory Clear를 밝힙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Clearcam은 카메라에 로컬 AI 감지를 더하고 싶고 터미널에서 프로그램을 실행할 수 있는 Mac·Linux 사용자에게 가벼운 선택지입니다. 웹 화면은 내 네트워크 안에만 두고, 유료 원격 접속이 값어치가 있는지 판단하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[clearcam.org](https://clearcam.org)의 FAQ와 [개인정보 페이지](https://clearcam.org/privacy), 2026년 12월 25일 확인.',
          '[GitHub 저장소](https://github.com/roryclear/clearcam)와 [0.2.8 릴리스](https://github.com/roryclear/clearcam/releases/tag/0.2.8).',
          '[clearcam.py](https://github.com/roryclear/clearcam/blob/main/clearcam.py), [helpers.py](https://github.com/roryclear/clearcam/blob/main/utils/helpers.py), [mainview.html](https://github.com/roryclear/clearcam/blob/main/mainview.html), 2026년 12월 25일 확인.',
          '[App Store 페이지](https://apps.apple.com/gb/app/clearcam/id6743237694).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Frigate 리뷰](/ko/power-local-llm/frigate-review) — 객체 감지를 갖춘 셀프 호스팅 녹화 소프트웨어.',
          '[Viseron 리뷰](/ko/power-local-llm/viseron-review) — 감지기를 조합하는 녹화 소프트웨어.',
          '[Scrypted 리뷰](/ko/power-local-llm/scrypted-review) — 스마트홈용 카메라 브리지.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
