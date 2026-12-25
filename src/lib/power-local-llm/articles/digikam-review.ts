// digiKam Review (open-source photo manager, KDE)
// Slug: digikam-review
// Companion to: immich-review, photoprism-review, librephotos-review
// Sources (all read 2026-12-25, no hands-on testing): digikam.org (home, news, 9.2.0 release announcement of 29 November 2026,
// download, features), docs.digikam.org installation manual, invent.kde.org/graphics/digikam (default branch commits dated
// 2026-12-25; SPDX GPL-2.0-or-later). Free software, no prices. Community project, no HQ. No pictures (owner rule 2026-12-25).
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
    originalSource: 'https://www.digikam.org/',
    nugget: {
      angle: 'AI features call for 16 GB of RAM',
      fact: 'The installation manual lists at least 4 GB of RAM for standard photo processing and 16 GB for AI capabilities.',
      sourceUrl: 'https://docs.digikam.org/en/getting_started/installation.html',
      readDate: '2026-12-25',
    },
    theme: 'Image & Video Generation',
    title: 'digiKam Review: Its AI Features Call for 16 GB of RAM',
    seoTitle: 'digiKam Review: Its AI Features Call for 16 GB of RAM',
    intro: '[digiKam](https://www.digikam.org/) is a free, open-source photo manager for Linux, Windows and macOS with optional AI tools that run on your computer. The current release is 9.2.0, announced on 29 November 2026, and the source repository shows commits dated 25 December 2026. This review is based on the project\'s website, manual and repository, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'digiKam review: a free open-source photo manager with local AI face tagging and search. The manual lists 16 GB of RAM for AI and unsigned packages.',
    twitterDescription: 'digiKam review: what the local AI features do, what hardware the manual asks for and what to do before updating.',
    audience: 'Photographers on Windows, macOS or Linux who want to organise a local library with AI face tagging and need to know the requirements first.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'digiKam review',
    targetKeywords: [
      'digikam review',
      'digikam face recognition',
      'digikam ai',
      'digikam system requirements',
      'digikam vs immich',
      'digikam natural language search',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam is a desktop photo library for large collections that can find faces, suggest tags and run plain-language searches on your own machine.** **Check your memory first: the manual lists 16 GB of RAM for the AI capabilities, against 4 GB for ordinary photo work.**',
    quickAnswerTop: {
      en: {
        question: 'Does digiKam use cloud AI?',
        answer: 'According to the project, no: its deep learning model files are optional, downloaded on demand and run only on your computer. Exporting to online services through plugins is a separate action you choose.',
        bullets: [
          'Free under GPL-2.0-or-later.',
          'Installers for Windows 10 or newer, macOS 11.3 or newer and a Linux AppImage.',
          'Version 9.2.0; code changes dated 25 December 2026.',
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
        label: 'What Is digiKam?',
        anchor: 'what-is-digikam',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'AI Features and Requirements',
        anchor: 'key-features',
      },
      {
        label: 'Where Your Photos Stay',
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
            text: 'digiKam is an open-source desktop photo manager with optional local AI for faces, tags, image quality and search.',
          },
          {
            type: 'plain-terms',
            text: 'It keeps your pictures organised on your own computer, and can sort them by the people and things in them without uploading them.',
          },
        ],
        items: [
          'Price: free and open source.',
          'AI: face detection and recognition, auto-tags, quality labels, auto-rotate and a natural language search.',
          'Hardware: 16 GB of RAM for AI according to the manual, ideally with OpenCL.',
          'Update: 9.2.0 drops MySQL and the old Qt5 bundles.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the digiKam website, 9.2.0 release announcement, manual and repository, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked digiKam.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**MySQL users must migrate.** Version 9.2.0 drops MySQL support in favour of MariaDB, and the announcement recommends moving your database.',
          '**Older Macs.** The macOS packages now need 11.3 or newer and no Qt5 bundle is published.',
          '**Unsigned packages.** The [manual](https://docs.digikam.org/en/getting_started/installation.html) describes the Windows installer and the macOS package as not signed; the download page says files are signed with GnuPG, so verify them if that matters to you.',
          '**Back up first.** The manual advises saving the database files before a major version update.',
          '**GPU trouble was fixed, not ruled out.** The 9.2.0 notes list fixes for face recognition and Nvidia acceleration bugs.',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: 'What Is digiKam?',
        content: [
          '**digiKam imports photos, RAW files and videos from cameras and storage devices, stores them in albums and lets you tag, rate, search and edit them.** It keeps information in a SQLite, MariaDB or PostgreSQL database; the announcement says PostgreSQL support is still being tested for 9.3.0.',
          'Version 9.2.0 adds Natural Language Search: a small language model running locally through llama.cpp turns a request such as photos from Paris rated five stars into search rules. It also adds export and import with a self-hosted Immich server.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**digiKam is a free download from the project website; no account is needed to install it.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows',
            'How to get it': '[Installer, 64-bit Windows 10 or newer](https://www.digikam.org/download/)',
          },
          {
            Option: 'macOS',
            'How to get it': '[Package for Apple Silicon or Intel](https://www.digikam.org/download/)',
          },
          {
            Option: 'Linux',
            'How to get it': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            Option: 'Website',
            'How to get it': '[digikam.org](https://www.digikam.org/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: 'The download page also offers weekly pre-release snapshots for testing; use the stable release for your main library.',
      },
      features: {
        id: 'key-features',
        title: 'AI Features and Requirements',
        content: [
          '**These are the project\'s own descriptions; none was tested here.**',
        ],
        items: [
          '**Faces.** Detection and recognition of people, plus automatic red-eye correction from eye detection.',
          '**Tags and quality.** Auto-Tags generates keywords and Aesthetic Detection assigns pick labels.',
          '**Batch use.** The maintenance tool and batch queue can run the AI steps in the background.',
          '**Processor.** The manual lists 8 cores for AI uses and recommends an OpenCL device such as an Nvidia card.',
          '**Model downloads.** Models are fetched when you enable a feature; the pages read give no total size.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Where Your Photos Stay',
        content: [
          '**The feature list states that all deep learning models run only on your computer, with no cloud data.** The 9.2.0 announcement says searches and photos do not leave the machine for Natural Language Search, and that no internet is needed once the model is downloaded. Data leaves when you use export plugins, a remote database or network storage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Face tagging of other people can be restricted by local privacy law in some uses, for example work collections; this is not legal advice.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Recognition and search accuracy.** Not tested, and no accuracy figure is cited here.',
          '**Speed on large libraries.** Not measured.',
          '**Network behaviour.** The offline statements are the project\'s own.',
          '**Model download size.** Not found on the pages read.',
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
            Tool: '[Immich](/power-local-llm/immich-review)',
            Platforms: 'Self-hosted server',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Phone backup and web gallery',
          },
          {
            Tool: '[PhotoPrism](/power-local-llm/photoprism-review)',
            Platforms: 'Self-hosted server',
            'Price / license': 'Freemium / AGPL-3.0',
            'Key difference': 'Web library with paid tiers',
          },
          {
            Tool: '[LibrePhotos](/power-local-llm/librephotos-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Web library with local AI',
          },
        ],
        note: 'Choose digiKam for a desktop editor and catalogue; choose a server tool when phones and several people must reach the library.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can digiKam work with Immich?',
            a: 'Yes. Version 9.2.0 adds a plugin to export to and import from a self-hosted Immich server.',
          },
          {
            q: 'Can I search in my own language?',
            a: 'The project says Natural Language Search accepts languages such as Spanish, French and German and handles the translation.',
          },
          {
            q: 'When is the next release?',
            a: 'The team plans a maintenance release for spring 2027.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'digiKam suits people who want a free desktop catalogue and editor with AI tagging that stays on their own hardware. It is a weaker fit for machines under 16 GB if you rely on the AI tools, or if you need OS-signed installers (the manual describes them as not signed) or phone-first backup.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[digiKam website](https://www.digikam.org/)',
          '[digiKam 9.2.0 release announcement, 29 November 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[Download page](https://www.digikam.org/download/)',
          '[Feature list](https://www.digikam.org/about/features/)',
          '[Installation manual](https://docs.digikam.org/en/getting_started/installation.html)',
          '[Source repository](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Immich](/power-local-llm/immich-review) — self-hosted photo server with mobile apps.',
          '[PhotoPrism](/power-local-llm/photoprism-review) — web photo library.',
          '[LibrePhotos](/power-local-llm/librephotos-review) — self-hosted library with local AI.',
          '[Local AI software directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'digiKam Review: Its AI Features Call for 16 GB of RAM',
      description: 'digiKam review: a free open-source photo manager with local AI face tagging and search. The manual lists 16 GB of RAM for AI and unsigned packages.',
      url: 'https://www.promptquorum.com/power-local-llm/digikam-review',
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
        audienceType: 'Photographers on Windows, macOS or Linux who want to organise a local library with AI face tagging and need to know the requirements first.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'digiKam',
        },
        {
          '@type': 'Thing',
          name: 'Photo management software',
        },
        {
          '@type': 'Thing',
          name: 'KDE',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/digikam-review',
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
          name: 'digiKam Review',
          item: 'https://www.promptquorum.com/power-local-llm/digikam-review',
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
    title: 'digiKam im Check: 16 GB RAM für die KI-Funktionen',
    seoTitle: 'digiKam im Check: 16 GB RAM für die KI-Funktionen',
    intro: '[digiKam](https://www.digikam.org/) ist eine kostenlose Open-Source-Fotoverwaltung für Linux, Windows und macOS mit optionalen KI-Werkzeugen, die auf Ihrem Rechner laufen. Aktuell ist Version 9.2.0, angekündigt am 29. November 2026; das Repository zeigt Commits vom 25. Dezember 2026. Grundlage sind Website, Handbuch und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat das Programm weder installiert noch getestet.',
    metaDescription: 'digiKam geprüft: kostenlose Open-Source-Fotoverwaltung mit lokaler KI für Gesichter und Suche. Das Handbuch nennt 16 GB RAM und unsignierte Pakete.',
    twitterDescription: 'digiKam: was die lokale KI kann, welche Hardware das Handbuch nennt und was vor dem Update zu tun ist.',
    audience: 'Fotografierende unter Windows, macOS oder Linux, die eine lokale Sammlung mit KI-Gesichtserkennung ordnen und die Anforderungen kennen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'digiKam Review',
    targetKeywords: [
      'digikam review',
      'digikam gesichtserkennung',
      'digikam ki',
      'digikam systemanforderungen',
      'digikam vs immich',
      'digikam natürliche suche',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam ist eine Desktop-Fotobibliothek für große Sammlungen, die auf Ihrem Rechner Gesichter findet, Schlagwörter vorschlägt und Suchen in normaler Sprache ausführt.** **Prüfen Sie zuerst den Speicher: Das Handbuch nennt 16 GB RAM für die KI-Funktionen, für normale Fotoarbeit 4 GB.**',
    quickAnswerTop: {
      de: {
        question: 'Nutzt digiKam Cloud-KI?',
        answer: 'Laut Projekt nein: Die Deep-Learning-Modelle sind optional, werden bei Bedarf geladen und laufen nur auf Ihrem Rechner. Der Export zu Online-Diensten über Plugins ist eine eigene Aktion, die Sie wählen.',
        bullets: [
          'Kostenlos unter GPL-2.0-or-later.',
          'Installer für Windows ab 10, macOS ab 11.3 und ein Linux-AppImage.',
          'Version 9.2.0; Codeänderungen vom 25. Dezember 2026.',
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
        label: 'Was ist digiKam?',
        anchor: 'what-is-digikam',
      },
      {
        label: 'Download und Bezug',
        anchor: 'get-it',
      },
      {
        label: 'KI-Funktionen und Anforderungen',
        anchor: 'key-features',
      },
      {
        label: 'Wo Ihre Fotos bleiben',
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
            text: 'digiKam ist eine quelloffene Desktop-Fotoverwaltung mit optionaler lokaler KI für Gesichter, Schlagwörter, Bildqualität und Suche.',
          },
          {
            type: 'plain-terms',
            text: 'Es ordnet Ihre Bilder auf dem eigenen Rechner und kann sie nach Personen und Inhalten sortieren, ohne sie hochzuladen.',
          },
        ],
        items: [
          'Preis: kostenlos und quelloffen.',
          'KI: Gesichtserkennung, Auto-Tags, Qualitätsmarken, automatisches Drehen und Suche in normaler Sprache.',
          'Hardware: laut Handbuch 16 GB RAM für KI, idealerweise mit OpenCL.',
          'Update: 9.2.0 streicht MySQL und die alten Qt5-Pakete.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Ankündigung zu 9.2.0, Handbuch und Repository von digiKam, gelesen am 25. Dezember 2026. PromptQuorum hat digiKam nicht installiert, ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**MySQL-Nutzer müssen umziehen.** Version 9.2.0 streicht MySQL zugunsten von MariaDB; die Ankündigung empfiehlt, die Datenbank zu migrieren.',
          '**Ältere Macs.** Die macOS-Pakete verlangen jetzt 11.3 oder neuer, ein Qt5-Paket gibt es nicht mehr.',
          '**Unsignierte Pakete.** Das [Handbuch](https://docs.digikam.org/en/getting_started/installation.html) bezeichnet Windows-Installer und macOS-Paket als nicht signiert; laut Download-Seite sind die Dateien mit GnuPG signiert, prüfen Sie dies bei Bedarf.',
          '**Vorher sichern.** Das Handbuch rät, die Datenbankdateien vor einem großen Versionssprung zu sichern.',
          '**GPU-Probleme behoben, nicht ausgeschlossen.** Die Notizen zu 9.2.0 nennen Korrekturen bei Gesichtserkennung und Nvidia-Beschleunigung.',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: 'Was ist digiKam?',
        content: [
          '**digiKam importiert Fotos, RAW-Dateien und Videos von Kameras und Speichern, legt sie in Alben ab und lässt Sie sie verschlagworten, bewerten, durchsuchen und bearbeiten.** Die Daten liegen in SQLite, MariaDB oder PostgreSQL; PostgreSQL wird laut Ankündigung für 9.3.0 noch erprobt.',
          'Version 9.2.0 bringt eine Suche in natürlicher Sprache: Ein kleines Sprachmodell, lokal über llama.cpp, macht aus einer Anfrage wie Fotos aus Paris mit fünf Sternen Suchregeln. Neu sind auch Export und Import mit einem selbst gehosteten Immich-Server.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Bezug',
        content: [
          '**digiKam ist ein kostenloser Download von der Projektwebsite; ein Konto ist nicht nötig.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Windows',
            'So erhalten Sie es': '[Installer, Windows ab 10 (64 Bit)](https://www.digikam.org/download/)',
          },
          {
            Option: 'macOS',
            'So erhalten Sie es': '[Paket für Apple Silicon oder Intel](https://www.digikam.org/download/)',
          },
          {
            Option: 'Linux',
            'So erhalten Sie es': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[digikam.org](https://www.digikam.org/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: 'Die Download-Seite bietet auch wöchentliche Vorabversionen zum Testen; für die Hauptbibliothek die stabile Version nutzen.',
      },
      features: {
        id: 'key-features',
        title: 'KI-Funktionen und Anforderungen',
        content: [
          '**Dies sind Beschreibungen des Projekts; nichts wurde hier getestet.**',
        ],
        items: [
          '**Gesichter.** Erkennung und Wiedererkennung von Personen sowie automatische Rote-Augen-Korrektur.',
          '**Schlagwörter und Qualität.** Auto-Tags erzeugt Stichwörter, die Ästhetik-Erkennung vergibt Auswahlmarken.',
          '**Stapelverarbeitung.** Wartungswerkzeug und Warteschlange führen die KI-Schritte im Hintergrund aus.',
          '**Prozessor.** Das Handbuch nennt 8 Kerne für KI und empfiehlt ein OpenCL-Gerät, etwa eine Nvidia-Karte.',
          '**Modell-Downloads.** Modelle werden beim Aktivieren geladen; eine Gesamtgröße nennen die Seiten nicht.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Wo Ihre Fotos bleiben',
        content: [
          '**Laut Funktionsliste laufen alle Deep-Learning-Modelle nur auf Ihrem Rechner, ohne Cloud-Daten.** Die Ankündigung zu 9.2.0 sagt, bei der Sprachsuche verlassen Fotos und Anfragen das Gerät nicht, und nach dem Modell-Download sei kein Internet nötig. Daten verlassen den Rechner bei Export-Plugins, entfernter Datenbank oder Netzspeicher.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das Markieren fremder Gesichter kann je nach Nutzung datenschutzrechtlich eingeschränkt sein, etwa bei beruflichen Sammlungen; dies ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Genauigkeit von Erkennung und Suche.** Nicht getestet, keine Zahlen zitiert.',
          '**Tempo bei großen Bibliotheken.** Nicht gemessen.',
          '**Netzwerkverhalten.** Die Offline-Aussagen stammen vom Projekt.',
          '**Größe der Modelle.** Auf den gelesenen Seiten nicht gefunden.',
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
            Werkzeug: '[Immich](/de/power-local-llm/immich-review)',
            Plattformen: 'Selbst gehosteter Server',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            Hauptunterschied: 'Handy-Backup und Web-Galerie',
          },
          {
            Werkzeug: '[PhotoPrism](/de/power-local-llm/photoprism-review)',
            Plattformen: 'Selbst gehosteter Server',
            'Preis / Lizenz': 'Freemium / AGPL-3.0',
            Hauptunterschied: 'Web-Bibliothek mit Bezahlstufen',
          },
          {
            Werkzeug: '[LibrePhotos](/de/power-local-llm/librephotos-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Web-Bibliothek mit lokaler KI',
          },
        ],
        note: 'digiKam für Desktop-Katalog und Bearbeitung; ein Server-Werkzeug, wenn Handys und mehrere Personen zugreifen sollen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Arbeitet digiKam mit Immich zusammen?',
            a: 'Ja. Version 9.2.0 bringt ein Plugin für Export und Import mit einem selbst gehosteten Immich-Server.',
          },
          {
            q: 'Kann ich auf Deutsch suchen?',
            a: 'Laut Projekt akzeptiert die Sprachsuche auch Deutsch, Französisch oder Spanisch und übersetzt selbst.',
          },
          {
            q: 'Wann kommt die nächste Version?',
            a: 'Das Team plant eine Wartungsversion für Frühjahr 2027.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'digiKam passt zu allen, die einen kostenlosen Desktop-Katalog mit Editor und KI-Verschlagwortung auf eigener Hardware wollen. Weniger geeignet bei unter 16 GB RAM, wenn die KI wichtig ist, oder wenn vom Betriebssystem signierte Installer (laut Handbuch nicht signiert) oder Handy-Backup nötig sind.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von digiKam](https://www.digikam.org/)',
          '[Ankündigung digiKam 9.2.0, 29. November 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[Download-Seite](https://www.digikam.org/download/)',
          '[Funktionsliste](https://www.digikam.org/about/features/)',
          '[Installationshandbuch](https://docs.digikam.org/en/getting_started/installation.html)',
          '[Quellcode-Repository](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Immich](/de/power-local-llm/immich-review) — selbst gehosteter Fotoserver mit Mobil-Apps.',
          '[PhotoPrism](/de/power-local-llm/photoprism-review) — Web-Fotobibliothek.',
          '[LibrePhotos](/de/power-local-llm/librephotos-review) — selbst gehostete Bibliothek mit lokaler KI.',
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
    theme: 'Image & Video Generation',
    title: 'Avis digiKam : 16 Go de RAM pour les fonctions d’IA',
    seoTitle: 'Avis digiKam : 16 Go de RAM pour les fonctions d’IA',
    intro: '[digiKam](https://www.digikam.org/) est un gestionnaire de photos libre et gratuit pour Linux, Windows et macOS, avec des outils d’IA facultatifs qui s’exécutent sur votre ordinateur. La version actuelle est la 9.2.0, annoncée le 29 novembre 2026, et le dépôt montre des commits du 25 décembre 2026. Cet avis s’appuie sur le site, le manuel et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé le logiciel.',
    metaDescription: 'Avis digiKam : gestion de photos libre et gratuite avec IA locale pour visages et recherche. Le manuel cite 16 Go de RAM et des paquets non signés.',
    twitterDescription: 'digiKam : ce que fait l’IA locale, le matériel demandé par le manuel et quoi faire avant de mettre à jour.',
    audience: 'Photographes sous Windows, macOS ou Linux qui veulent classer une photothèque locale avec l’IA et connaître la configuration requise.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis digiKam',
    targetKeywords: [
      'digikam avis',
      'digikam reconnaissance faciale',
      'digikam ia',
      'digikam configuration requise',
      'digikam vs immich',
      'digikam recherche en langage naturel',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam est une photothèque de bureau pour grandes collections, capable de repérer les visages, proposer des mots-clés et lancer des recherches en langage courant sur votre machine.** **Vérifiez d’abord la mémoire : le manuel cite 16 Go de RAM pour l’IA, contre 4 Go pour le travail photo courant.**',
    quickAnswerTop: {
      fr: {
        question: 'digiKam utilise-t-il une IA dans le cloud ?',
        answer: 'Selon le projet, non : les modèles d’apprentissage profond sont facultatifs, téléchargés à la demande et exécutés uniquement sur votre ordinateur. L’export vers des services en ligne via des modules est une action distincte que vous choisissez.',
        bullets: [
          'Gratuit sous GPL-2.0-or-later.',
          'Installateurs pour Windows 10 et plus, macOS 11.3 et plus, AppImage Linux.',
          'Version 9.2.0 ; code modifié le 25 décembre 2026.',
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
        label: 'Qu’est-ce que digiKam ?',
        anchor: 'what-is-digikam',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions d’IA et configuration',
        anchor: 'key-features',
      },
      {
        label: 'Où restent vos photos',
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
            text: 'digiKam est un gestionnaire de photos libre avec une IA locale facultative pour visages, mots-clés, qualité d’image et recherche.',
          },
          {
            type: 'plain-terms',
            text: 'Il classe vos images sur votre ordinateur et peut les trier selon les personnes et les objets sans les envoyer en ligne.',
          },
        ],
        items: [
          'Prix : gratuit et libre.',
          'IA : détection et reconnaissance de visages, mots-clés automatiques, labels de qualité, rotation automatique et recherche en langage naturel.',
          'Matériel : 16 Go de RAM pour l’IA selon le manuel, idéalement avec OpenCL.',
          'Mise à jour : la 9.2.0 abandonne MySQL et les paquets Qt5.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le site, l’annonce de la 9.2.0, le manuel et le dépôt de digiKam, lus le 25 décembre 2026. PromptQuorum n’a rien installé, lancé ni mesuré.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Les utilisateurs de MySQL doivent migrer.** La 9.2.0 abandonne MySQL au profit de MariaDB ; l’annonce recommande de migrer la base.',
          '**Anciens Mac.** Les paquets macOS exigent désormais 11.3 ou plus et aucun paquet Qt5 n’est publié.',
          '**Paquets non signés.** Le [manuel](https://docs.digikam.org/en/getting_started/installation.html) décrit l’installateur Windows et le paquet macOS comme non signés ; la page de téléchargement indique des signatures GnuPG, à vérifier si cela compte pour vous.',
          '**Sauvegardez d’abord.** Le manuel conseille de sauvegarder la base avant un changement de version majeure.',
          '**Bugs GPU corrigés, pas exclus.** Les notes de la 9.2.0 listent des correctifs de reconnaissance faciale et d’accélération Nvidia.',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: 'Qu’est-ce que digiKam ?',
        content: [
          '**digiKam importe photos, fichiers RAW et vidéos depuis appareils et supports, les range en albums et permet de les étiqueter, noter, rechercher et retoucher.** Les informations sont stockées dans SQLite, MariaDB ou PostgreSQL ; selon l’annonce, PostgreSQL est encore en test pour la 9.3.0.',
          'La 9.2.0 ajoute la recherche en langage naturel : un petit modèle de langue exécuté localement avec llama.cpp transforme une demande comme photos de Paris notées cinq étoiles en critères. Elle ajoute aussi l’export et l’import avec un serveur Immich auto-hébergé.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**digiKam se télécharge gratuitement sur le site du projet, sans compte.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows',
            'Comment l’obtenir': '[Installateur, Windows 10 ou plus (64 bits)](https://www.digikam.org/download/)',
          },
          {
            Option: 'macOS',
            'Comment l’obtenir': '[Paquet Apple Silicon ou Intel](https://www.digikam.org/download/)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[digikam.org](https://www.digikam.org/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: 'La page de téléchargement propose aussi des préversions hebdomadaires de test ; pour votre photothèque principale, prenez la version stable.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions d’IA et configuration',
        content: [
          '**Ce sont les descriptions du projet ; rien n’a été testé ici.**',
        ],
        items: [
          '**Visages.** Détection et reconnaissance des personnes, plus correction automatique des yeux rouges.',
          '**Mots-clés et qualité.** Auto-Tags génère des mots-clés, la détection esthétique attribue des labels de sélection.',
          '**Traitement par lots.** L’outil de maintenance et la file de traitement exécutent l’IA en arrière-plan.',
          '**Processeur.** Le manuel cite 8 cœurs pour l’IA et recommande un appareil OpenCL, comme une carte Nvidia.',
          '**Modèles.** Ils sont téléchargés à l’activation ; les pages lues ne donnent pas de taille totale.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Où restent vos photos',
        content: [
          '**Selon la liste des fonctions, tous les modèles s’exécutent uniquement sur votre ordinateur, sans données dans le cloud.** L’annonce de la 9.2.0 précise que, pour la recherche en langage naturel, photos et requêtes ne quittent pas la machine et qu’aucun Internet n’est requis après le téléchargement du modèle. Des données sortent avec les modules d’export, une base distante ou un stockage réseau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Identifier les visages d’autrui peut être encadré par le droit à la vie privée selon l’usage, par exemple professionnel ; ceci n’est pas un conseil juridique.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision de la reconnaissance et de la recherche.** Non testée.',
          '**Vitesse sur grandes photothèques.** Non mesurée.',
          '**Comportement réseau.** Les affirmations hors ligne viennent du projet.',
          '**Taille des modèles.** Non trouvée dans les pages lues.',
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
            Outil: '[Immich](/fr/power-local-llm/immich-review)',
            Plateformes: 'Serveur auto-hébergé',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Sauvegarde mobile et galerie web',
          },
          {
            Outil: '[PhotoPrism](/fr/power-local-llm/photoprism-review)',
            Plateformes: 'Serveur auto-hébergé',
            'Prix / licence': 'Freemium / AGPL-3.0',
            'Différence clé': 'Photothèque web avec offres payantes',
          },
          {
            Outil: '[LibrePhotos](/fr/power-local-llm/librephotos-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Photothèque web avec IA locale',
          },
        ],
        note: 'Choisissez digiKam pour un catalogue et un éditeur de bureau ; un serveur si téléphones et plusieurs personnes doivent y accéder.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'digiKam fonctionne-t-il avec Immich ?',
            a: 'Oui. La 9.2.0 ajoute un module d’export et d’import avec un serveur Immich auto-hébergé.',
          },
          {
            q: 'Puis-je chercher en français ?',
            a: 'Le projet indique que la recherche accepte le français, l’allemand ou l’espagnol et gère la traduction.',
          },
          {
            q: 'Quand sort la prochaine version ?',
            a: 'L’équipe prévoit une version de maintenance au printemps 2027.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'digiKam convient à qui veut un catalogue de bureau gratuit, un éditeur et l’étiquetage par IA sur son propre matériel. Moins adapté sous 16 Go de RAM si l’IA compte, ou si vous exigez des installateurs signés pour le système (le manuel les décrit comme non signés) ou une sauvegarde pensée pour le mobile.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de digiKam](https://www.digikam.org/)',
          '[Annonce digiKam 9.2.0, 29 novembre 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[Page de téléchargement](https://www.digikam.org/download/)',
          '[Liste des fonctions](https://www.digikam.org/about/features/)',
          '[Manuel d’installation](https://docs.digikam.org/en/getting_started/installation.html)',
          '[Dépôt du code source](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Immich](/fr/power-local-llm/immich-review) — serveur photo auto-hébergé avec applications mobiles.',
          '[PhotoPrism](/fr/power-local-llm/photoprism-review) — photothèque web.',
          '[LibrePhotos](/fr/power-local-llm/librephotos-review) — photothèque auto-hébergée avec IA locale.',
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
    theme: 'Image & Video Generation',
    title: 'Análisis de digiKam: 16 GB de RAM para sus funciones de IA',
    seoTitle: 'Análisis de digiKam: 16 GB de RAM para sus funciones de IA',
    intro: '[digiKam](https://www.digikam.org/) es un gestor de fotos libre y gratuito para Linux, Windows y macOS, con herramientas de IA opcionales que funcionan en tu ordenador. La versión actual es la 9.2.0, anunciada el 29 de noviembre de 2026, y el repositorio muestra cambios del 25 de diciembre de 2026. Este análisis se basa en la web, el manual y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Análisis de digiKam: gestor de fotos libre y gratuito con IA local para caras y búsqueda. El manual pide 16 GB de RAM y cita paquetes sin firma.',
    twitterDescription: 'digiKam: qué hace la IA local, qué hardware pide el manual y qué hacer antes de actualizar.',
    audience: 'Fotógrafos en Windows, macOS o Linux que quieren organizar una fototeca local con IA y conocer antes los requisitos.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de digiKam',
    targetKeywords: [
      'digikam opiniones',
      'digikam reconocimiento facial',
      'digikam ia',
      'digikam requisitos',
      'digikam vs immich',
      'digikam búsqueda en lenguaje natural',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam es una fototeca de escritorio para colecciones grandes que puede localizar caras, proponer etiquetas y buscar con frases normales en tu propio equipo.** **Revisa antes la memoria: el manual indica 16 GB de RAM para la IA, frente a 4 GB para el trabajo fotográfico habitual.**',
    quickAnswerTop: {
      es: {
        question: '¿digiKam usa IA en la nube?',
        answer: 'Según el proyecto, no: los modelos de aprendizaje profundo son opcionales, se descargan cuando se necesitan y se ejecutan solo en tu ordenador. Exportar a servicios en línea con complementos es una acción aparte que tú eliges.',
        bullets: [
          'Gratis bajo GPL-2.0-or-later.',
          'Instaladores para Windows 10 o posterior, macOS 11.3 o posterior y AppImage para Linux.',
          'Versión 9.2.0; cambios de código del 25 de diciembre de 2026.',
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
        label: '¿Qué es digiKam?',
        anchor: 'what-is-digikam',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones de IA y requisitos',
        anchor: 'key-features',
      },
      {
        label: 'Dónde quedan tus fotos',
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
            text: 'digiKam es un gestor de fotos de código abierto con IA local opcional para caras, etiquetas, calidad de imagen y búsqueda.',
          },
          {
            type: 'plain-terms',
            text: 'Ordena tus fotos en tu propio ordenador y puede clasificarlas por personas y contenido sin subirlas a internet.',
          },
        ],
        items: [
          'Precio: gratis y de código abierto.',
          'IA: detección y reconocimiento de caras, etiquetas automáticas, marcas de calidad, giro automático y búsqueda en lenguaje natural.',
          'Hardware: 16 GB de RAM para IA según el manual, idealmente con OpenCL.',
          'Actualización: la 9.2.0 elimina MySQL y los paquetes Qt5.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, el anuncio de la 9.2.0, el manual y el repositorio de digiKam, leídos el 25 de diciembre de 2026. PromptQuorum no lo ha instalado, ejecutado ni medido.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Quien use MySQL debe migrar.** La 9.2.0 deja MySQL en favor de MariaDB y el anuncio recomienda migrar la base de datos.',
          '**Mac antiguos.** Los paquetes para macOS exigen ahora 11.3 o posterior y no se publica paquete Qt5.',
          '**Paquetes sin firma.** El [manual](https://docs.digikam.org/en/getting_started/installation.html) describe el instalador de Windows y el paquete de macOS como no firmados; la página de descarga habla de firmas GnuPG, compruébalas si te importa.',
          '**Haz copia antes.** El manual aconseja guardar los archivos de la base de datos antes de cambiar de versión mayor.',
          '**Fallos de GPU corregidos, no descartados.** Las notas de la 9.2.0 citan arreglos en reconocimiento facial y aceleración Nvidia.',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: '¿Qué es digiKam?',
        content: [
          '**digiKam importa fotos, archivos RAW y vídeos desde cámaras y unidades, los organiza en álbumes y permite etiquetarlos, puntuarlos, buscarlos y editarlos.** Guarda la información en SQLite, MariaDB o PostgreSQL; según el anuncio, PostgreSQL sigue en pruebas para la 9.3.0.',
          'La 9.2.0 añade búsqueda en lenguaje natural: un modelo de lenguaje pequeño que corre en local con llama.cpp convierte una petición como fotos de París con cinco estrellas en reglas de búsqueda. También permite exportar e importar con un servidor Immich propio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**digiKam se descarga gratis desde la web del proyecto, sin cuenta.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[Instalador, Windows 10 o posterior (64 bits)](https://www.digikam.org/download/)',
          },
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': '[Paquete para Apple Silicon o Intel](https://www.digikam.org/download/)',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[digikam.org](https://www.digikam.org/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: 'La página de descargas ofrece además versiones semanales de prueba; para tu fototeca principal usa la versión estable.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones de IA y requisitos',
        content: [
          '**Son descripciones del propio proyecto; nada se ha probado aquí.**',
        ],
        items: [
          '**Caras.** Detección y reconocimiento de personas, y corrección automática de ojos rojos.',
          '**Etiquetas y calidad.** Auto-Tags genera palabras clave y la detección estética asigna marcas de selección.',
          '**Por lotes.** La herramienta de mantenimiento y la cola ejecutan la IA en segundo plano.',
          '**Procesador.** El manual cita 8 núcleos para IA y recomienda un dispositivo OpenCL, como una tarjeta Nvidia.',
          '**Modelos.** Se descargan al activar cada función; las páginas leídas no indican el tamaño total.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Dónde quedan tus fotos',
        content: [
          '**Según la lista de funciones, todos los modelos se ejecutan solo en tu ordenador, sin datos en la nube.** El anuncio de la 9.2.0 dice que en la búsqueda por lenguaje natural las fotos y consultas no salen del equipo y que no hace falta internet tras descargar el modelo. Sí salen datos con complementos de exportación, base de datos remota o almacenamiento en red.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Etiquetar caras de otras personas puede estar limitado por la ley de privacidad según el uso, por ejemplo laboral; esto no es asesoramiento legal.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión del reconocimiento y la búsqueda.** No probada.',
          '**Velocidad en fototecas grandes.** No medida.',
          '**Comportamiento de red.** Las afirmaciones sin conexión son del proyecto.',
          '**Tamaño de los modelos.** No figura en las páginas leídas.',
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
            Herramienta: '[Immich](/es/power-local-llm/immich-review)',
            Plataformas: 'Servidor propio',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Copia desde el móvil y galería web',
          },
          {
            Herramienta: '[PhotoPrism](/es/power-local-llm/photoprism-review)',
            Plataformas: 'Servidor propio',
            'Precio / licencia': 'Freemium / AGPL-3.0',
            'Diferencia clave': 'Fototeca web con planes de pago',
          },
          {
            Herramienta: '[LibrePhotos](/es/power-local-llm/librephotos-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Fototeca web con IA local',
          },
        ],
        note: 'Elige digiKam para catálogo y editor de escritorio; un servidor si teléfonos y varias personas deben acceder.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿digiKam funciona con Immich?',
            a: 'Sí. La 9.2.0 añade un complemento para exportar e importar con un servidor Immich propio.',
          },
          {
            q: '¿Puedo buscar en español?',
            a: 'El proyecto indica que la búsqueda acepta español, francés o alemán y gestiona la traducción.',
          },
          {
            q: '¿Cuándo llega la próxima versión?',
            a: 'El equipo prevé una versión de mantenimiento en la primavera de 2027.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'digiKam encaja si quieres un catálogo de escritorio gratuito, un editor y etiquetado con IA en tu propio hardware. Encaja peor con menos de 16 GB de RAM si dependes de la IA, o si necesitas instaladores firmados para el sistema (el manual los describe como no firmados) o copia pensada para el móvil.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de digiKam](https://www.digikam.org/)',
          '[Anuncio de digiKam 9.2.0, 29 de noviembre de 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[Página de descargas](https://www.digikam.org/download/)',
          '[Lista de funciones](https://www.digikam.org/about/features/)',
          '[Manual de instalación](https://docs.digikam.org/en/getting_started/installation.html)',
          '[Repositorio de código](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Immich](/es/power-local-llm/immich-review) — servidor de fotos propio con apps móviles.',
          '[PhotoPrism](/es/power-local-llm/photoprism-review) — fototeca web.',
          '[LibrePhotos](/es/power-local-llm/librephotos-review) — fototeca propia con IA local.',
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
    theme: 'Image & Video Generation',
    title: 'Análise do digiKam: 16 GB de RAM para os recursos de IA',
    seoTitle: 'Análise do digiKam: 16 GB de RAM para os recursos de IA',
    intro: '[digiKam](https://www.digikam.org/) é um gerenciador de fotos livre e gratuito para Linux, Windows e macOS, com ferramentas de IA opcionais que rodam no seu computador. A versão atual é a 9.2.0, anunciada em 29 de novembro de 2026, e o repositório mostra alterações de 25 de dezembro de 2026. Esta análise se baseia no site, no manual e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o programa.',
    metaDescription: 'Análise do digiKam: gerenciador de fotos livre e grátis com IA local para rostos e busca. O manual pede 16 GB de RAM e cita pacotes sem assinatura.',
    twitterDescription: 'digiKam: o que a IA local faz, que hardware o manual pede e o que fazer antes de atualizar.',
    audience: 'Fotógrafos em Windows, macOS ou Linux que querem organizar um acervo local com IA e conhecer antes os requisitos.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do digiKam',
    targetKeywords: [
      'digikam análise',
      'digikam reconhecimento facial',
      'digikam ia',
      'digikam requisitos',
      'digikam vs immich',
      'digikam busca em linguagem natural',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam é um acervo de fotos para desktop, voltado a grandes coleções, que pode achar rostos, sugerir marcadores e buscar com frases comuns no seu próprio computador.** **Confira antes a memória: o manual indica 16 GB de RAM para a IA, contra 4 GB para o uso fotográfico comum.**',
    quickAnswerTop: {
      pt: {
        question: 'O digiKam usa IA na nuvem?',
        answer: 'Segundo o projeto, não: os modelos de aprendizado profundo são opcionais, baixados quando necessário e executados somente no seu computador. Exportar para serviços online por plugins é uma ação separada que você escolhe.',
        bullets: [
          'Grátis sob GPL-2.0-or-later.',
          'Instaladores para Windows 10 ou superior, macOS 11.3 ou superior e AppImage para Linux.',
          'Versão 9.2.0; alterações de código em 25 de dezembro de 2026.',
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
        label: 'O que é o digiKam?',
        anchor: 'what-is-digikam',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos de IA e requisitos',
        anchor: 'key-features',
      },
      {
        label: 'Onde ficam suas fotos',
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
            text: 'digiKam é um gerenciador de fotos de código aberto com IA local opcional para rostos, marcadores, qualidade de imagem e busca.',
          },
          {
            type: 'plain-terms',
            text: 'Organiza suas fotos no próprio computador e pode classificá-las por pessoas e conteúdo sem enviá-las para a internet.',
          },
        ],
        items: [
          'Preço: grátis e de código aberto.',
          'IA: detecção e reconhecimento de rostos, marcadores automáticos, rótulos de qualidade, rotação automática e busca em linguagem natural.',
          'Hardware: 16 GB de RAM para IA segundo o manual, de preferência com OpenCL.',
          'Atualização: a 9.2.0 remove o MySQL e os pacotes Qt5.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site, no anúncio da 9.2.0, no manual e no repositório do digiKam, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu nada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Quem usa MySQL precisa migrar.** A 9.2.0 troca o MySQL pelo MariaDB e o anúncio recomenda migrar o banco de dados.',
          '**Macs antigos.** Os pacotes para macOS agora exigem 11.3 ou superior e não há pacote Qt5.',
          '**Pacotes sem assinatura.** O [manual](https://docs.digikam.org/en/getting_started/installation.html) descreve o instalador do Windows e o pacote do macOS como não assinados; a página de download fala em assinaturas GnuPG, verifique se isso importa para você.',
          '**Faça backup antes.** O manual orienta guardar os arquivos do banco antes de mudar de versão principal.',
          '**Falhas de GPU corrigidas, não descartadas.** As notas da 9.2.0 citam correções no reconhecimento facial e na aceleração Nvidia.',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: 'O que é o digiKam?',
        content: [
          '**digiKam importa fotos, arquivos RAW e vídeos de câmeras e unidades, organiza em álbuns e permite marcar, avaliar, buscar e editar.** As informações ficam em SQLite, MariaDB ou PostgreSQL; segundo o anúncio, o PostgreSQL ainda está em testes para a 9.3.0.',
          'A 9.2.0 traz busca em linguagem natural: um modelo de linguagem pequeno rodando localmente com llama.cpp transforma um pedido como fotos de Paris com cinco estrelas em regras de busca. Também exporta e importa com um servidor Immich próprio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O digiKam é baixado de graça no site do projeto, sem conta.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows',
            'Como obter': '[Instalador, Windows 10 ou superior (64 bits)](https://www.digikam.org/download/)',
          },
          {
            'Opção': 'macOS',
            'Como obter': '[Pacote para Apple Silicon ou Intel](https://www.digikam.org/download/)',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            'Opção': 'Site',
            'Como obter': '[digikam.org](https://www.digikam.org/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: 'A página de download também oferece versões semanais de teste; para o acervo principal, use a versão estável.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos de IA e requisitos',
        content: [
          '**São descrições do próprio projeto; nada foi testado aqui.**',
        ],
        items: [
          '**Rostos.** Detecção e reconhecimento de pessoas, além de correção automática de olhos vermelhos.',
          '**Marcadores e qualidade.** O Auto-Tags gera palavras-chave e a detecção estética atribui rótulos de seleção.',
          '**Em lote.** A ferramenta de manutenção e a fila executam a IA em segundo plano.',
          '**Processador.** O manual cita 8 núcleos para IA e recomenda um dispositivo OpenCL, como uma placa de vídeo Nvidia.',
          '**Modelos.** São baixados ao ativar cada recurso; as páginas lidas não informam o tamanho total.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Onde ficam suas fotos',
        content: [
          '**Segundo a lista de recursos, todos os modelos rodam somente no seu computador, sem dados na nuvem.** O anúncio da 9.2.0 diz que, na busca em linguagem natural, fotos e consultas não saem da máquina e que não é preciso internet depois de baixar o modelo. Dados saem com plugins de exportação, banco remoto ou armazenamento em rede.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Marcar rostos de outras pessoas pode ser restrito pela lei de privacidade conforme o uso, por exemplo profissional; isto não é aconselhamento jurídico.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão do reconhecimento e da busca.** Não testada.',
          '**Velocidade em acervos grandes.** Não medida.',
          '**Comportamento de rede.** As afirmações sobre uso offline são do projeto.',
          '**Tamanho dos modelos.** Não consta nas páginas lidas.',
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
            Ferramenta: '[Immich](/pt/power-local-llm/immich-review)',
            Plataformas: 'Servidor próprio',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Backup do celular e galeria web',
          },
          {
            Ferramenta: '[PhotoPrism](/pt/power-local-llm/photoprism-review)',
            Plataformas: 'Servidor próprio',
            'Preço / licença': 'Freemium / AGPL-3.0',
            'Diferença principal': 'Acervo web com planos pagos',
          },
          {
            Ferramenta: '[LibrePhotos](/pt/power-local-llm/librephotos-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Acervo web com IA local',
          },
        ],
        note: 'Escolha o digiKam para catálogo e editor no desktop; um servidor se celulares e várias pessoas precisam acessar.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O digiKam funciona com o Immich?',
            a: 'Sim. A 9.2.0 adiciona um plugin para exportar e importar com um servidor Immich próprio.',
          },
          {
            q: 'Posso buscar em português?',
            a: 'O projeto diz que a busca aceita idiomas como espanhol, francês e alemão e cuida da tradução; o português não é citado nesse trecho.',
          },
          {
            q: 'Quando sai a próxima versão?',
            a: 'A equipe prevê uma versão de manutenção para a primavera de 2027.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O digiKam serve a quem quer um catálogo de desktop grátis, editor e marcação por IA no próprio hardware. Serve menos com menos de 16 GB de RAM se a IA for essencial, ou se você precisa de instaladores assinados para o sistema (o manual os descreve como não assinados) ou backup pensado para o celular.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do digiKam](https://www.digikam.org/)',
          '[Anúncio do digiKam 9.2.0, 29 de novembro de 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[Página de download](https://www.digikam.org/download/)',
          '[Lista de recursos](https://www.digikam.org/about/features/)',
          '[Manual de instalação](https://docs.digikam.org/en/getting_started/installation.html)',
          '[Repositório de código](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Immich](/pt/power-local-llm/immich-review) — servidor de fotos próprio com apps móveis.',
          '[PhotoPrism](/pt/power-local-llm/photoprism-review) — acervo de fotos web.',
          '[LibrePhotos](/pt/power-local-llm/librephotos-review) — acervo próprio com IA local.',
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
    theme: 'Image & Video Generation',
    title: 'digiKam レビュー：AI機能には16GBのRAM',
    seoTitle: 'digiKam レビュー：AI機能には16GBのRAM',
    intro: '[digiKam](https://www.digikam.org/)はLinux・Windows・macOS向けの無料オープンソース写真管理ソフトで、任意のAIツールはお使いのPC上で動きます。最新版は2026年11月29日に発表された9.2.0で、リポジトリには2026年12月25日のコミットがあります。本記事は2026年12月25日に読んだ公式サイト、マニュアル、リポジトリに基づきます。PromptQuorumは導入もテストもしていません。',
    metaDescription: 'digiKamは顔認識や検索にローカルAIを使う無料のオープンソース写真管理ソフトです。公式マニュアルはAI機能に16GBのRAMを挙げ、配布物は未署名としています。',
    twitterDescription: 'digiKamのローカルAIの内容、マニュアルの推奨環境、更新前の注意点。',
    audience: 'Windows・macOS・Linuxでローカルの写真をAIで整理したく、動作条件を先に知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'digiKam レビュー',
    targetKeywords: [
      'digikam レビュー',
      'digikam 顔認識',
      'digikam ai',
      'digikam 動作環境',
      'digikam immich 比較',
      'digikam 自然言語検索',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKamは大量の写真向けのデスクトップ管理ソフトで、顔の検出、タグの提案、普段の言葉での検索を自分のPCで行えます。** **先にメモリを確認してください。公式マニュアルは通常の写真作業に4GB、AI機能に16GBのRAMを挙げています。**',
    quickAnswerTop: {
      ja: {
        question: 'digiKamはクラウドAIを使いますか？',
        answer: 'プロジェクトによると使いません。深層学習モデルは任意で、必要時にダウンロードされ、PC上だけで動きます。プラグインによるオンラインサービスへの書き出しは、利用者が選ぶ別の操作です。',
        bullets: [
          'GPL-2.0-or-laterで無料。',
          'Windows 10以降、macOS 11.3以降のインストーラーとLinux用AppImage。',
          'バージョン9.2.0、コードは2026年12月25日にも更新。',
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
        label: 'digiKamとは',
        anchor: 'what-is-digikam',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'AI機能と動作条件',
        anchor: 'key-features',
      },
      {
        label: '写真はどこに残るか',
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
            text: 'digiKamは、顔・タグ・画質・検索に任意のローカルAIを使えるオープンソースのデスクトップ写真管理ソフトです。',
          },
          {
            type: 'plain-terms',
            text: '写真を自分のPCで整理し、アップロードせずに人物や内容ごとに分類できます。',
          },
        ],
        items: [
          '価格：無料のオープンソース。',
          'AI：顔検出・認識、自動タグ、品質ラベル、自動回転、自然言語検索。',
          'ハードウェア：マニュアルはAIに16GB RAMを挙げ、OpenCL対応機器を推奨。',
          '更新：9.2.0でMySQLと旧Qt5版が廃止。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだ公式サイト、9.2.0の発表、マニュアル、リポジトリに基づきます。PromptQuorumは導入・実行・計測をしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**MySQL利用者は移行が必要です。** 9.2.0はMySQL対応をやめMariaDBに移行しました。発表はデータベースの移行を勧めています。',
          '**古いMac。** macOS版は11.3以降が必要で、Qt5版の配布はありません。',
          '**未署名の配布物。** [マニュアル](https://docs.digikam.org/en/getting_started/installation.html)はWindowsインストーラーとmacOSパッケージを未署名としています。ダウンロードページはGnuPG署名を案内しているので、必要なら検証してください。',
          '**先にバックアップ。** 大きなバージョン更新の前にデータベースの保存が勧められています。',
          '**GPUの不具合は修正済みですが、ゼロとは限りません。** 9.2.0の修正一覧に顔認識とNvidiaアクセラレーションの項目があります。',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: 'digiKamとは',
        content: [
          '**digiKamはカメラやストレージから写真、RAW、動画を取り込み、アルバムに整理して、タグ、評価、検索、編集ができます。** 情報はSQLite、MariaDB、PostgreSQLに保存します。発表によるとPostgreSQLは9.3.0に向けて検証中です。',
          '9.2.0では自然言語検索が加わりました。llama.cppで端末内の小型言語モデルが「パリで撮った星5の写真」のような依頼を検索条件に変換します。自己ホストのImmichサーバーとの書き出し・読み込みにも対応しました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**digiKamは公式サイトから無料でダウンロードでき、アカウントは不要です。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Windows',
            '入手方法': '[インストーラー（64ビット版Windows 10以降）](https://www.digikam.org/download/)',
          },
          {
            '項目': 'macOS',
            '入手方法': '[Apple SiliconまたはIntel用パッケージ](https://www.digikam.org/download/)',
          },
          {
            '項目': 'Linux',
            '入手方法': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[digikam.org](https://www.digikam.org/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: 'ダウンロードページには週次の開発版もあります。大切なライブラリには安定版を使ってください。',
      },
      features: {
        id: 'key-features',
        title: 'AI機能と動作条件',
        content: [
          '**以下はプロジェクトの説明で、当サイトでは検証していません。**',
        ],
        items: [
          '**顔。** 人物の検出と認識、目の検出による赤目の自動補正。',
          '**タグと画質。** Auto-Tagsがキーワードを生成し、美的評価が選別ラベルを付けます。',
          '**一括処理。** 保守ツールとバッチキューでAI処理を裏で実行できます。',
          '**CPU。** マニュアルはAI用途に8コアを挙げ、NvidiaカードなどOpenCL機器を推奨しています。',
          '**モデル。** 機能を有効にすると取得されます。合計サイズは確認できませんでした。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '写真はどこに残るか',
        content: [
          '**機能一覧によると、深層学習モデルはすべてお使いのPCだけで動き、クラウドにデータは送りません。** 9.2.0の発表では、自然言語検索の写真と検索内容は端末外に出ず、モデル取得後はネット不要とされています。書き出しプラグイン、遠隔データベース、ネットワーク保存を使う場合はデータが外に出ます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '他人の顔へのタグ付けは、業務利用などでは個人情報の法律で制限される場合があります。これは法的助言ではありません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**認識と検索の精度。** 検証していません。',
          '**大規模ライブラリの速度。** 測定していません。',
          '**通信の実態。** オフラインに関する記述はプロジェクトの説明です。',
          '**モデルのサイズ。** 読んだページでは見つかりませんでした。',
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
            'ツール': '[Immich](/ja/power-local-llm/immich-review)',
            '対応環境': '自己ホストサーバー',
            '価格／ライセンス': '無料 / AGPL-3.0',
            '主な違い': 'スマホ保存とWebギャラリー',
          },
          {
            'ツール': '[PhotoPrism](/ja/power-local-llm/photoprism-review)',
            '対応環境': '自己ホストサーバー',
            '価格／ライセンス': '一部有料／AGPL-3.0',
            '主な違い': '有料プランもあるWebライブラリ',
          },
          {
            'ツール': '[LibrePhotos](/ja/power-local-llm/librephotos-review)',
            '対応環境': 'Windows, Mac, Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'ローカルAIを持つWebライブラリ',
          },
        ],
        note: 'デスクトップで目録と編集をするならdigiKam、スマホや複数人で使うならサーバー型が向いています。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Immichと連携できますか？',
            a: 'はい。9.2.0で自己ホストのImmichサーバーへの書き出しと読み込みのプラグインが追加されました。',
          },
          {
            q: '日本語で検索できますか？',
            a: 'プロジェクトはスペイン語、フランス語、ドイツ語などに対応すると述べています。日本語の対応は記載を確認できませんでした。',
          },
          {
            q: '次のリリースは？',
            a: 'チームは2027年春にメンテナンス版を予定しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'digiKamは、無料のデスクトップ目録と編集機能、AIタグ付けを自分の機器で使いたい人に向いています。RAMが16GB未満でAIを重視する場合、OS署名付きのインストーラー（マニュアルは未署名と説明）やスマホ中心のバックアップが必要な場合は向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[digiKam公式サイト](https://www.digikam.org/)',
          '[digiKam 9.2.0発表（2026年11月29日）](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[ダウンロードページ](https://www.digikam.org/download/)',
          '[機能一覧](https://www.digikam.org/about/features/)',
          '[インストールマニュアル](https://docs.digikam.org/en/getting_started/installation.html)',
          '[ソースコードリポジトリ](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Immich](/ja/power-local-llm/immich-review) — モバイルアプリ付きの自己ホスト写真サーバー。',
          '[PhotoPrism](/ja/power-local-llm/photoprism-review) — Web写真ライブラリ。',
          '[LibrePhotos](/ja/power-local-llm/librephotos-review) — ローカルAIを持つ自己ホストライブラリ。',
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
    theme: 'Image & Video Generation',
    title: 'digiKam 评测：AI 功能需要 16 GB 内存',
    seoTitle: 'digiKam 评测：AI 功能需要 16 GB 内存',
    intro: '[digiKam](https://www.digikam.org/) 是面向 Linux、Windows 和 macOS 的免费开源照片管理软件，可选的 AI 工具在你的电脑上运行。当前版本为 2026年11月29日发布公告的 9.2.0，代码仓库有 2026年12月25日的提交。本文依据 2026年12月25日阅读的官网、手册和仓库撰写；PromptQuorum 未安装或测试该软件。',
    metaDescription: 'digiKam 是免费开源的照片管理软件，用本地 AI 做人脸识别和搜索。官方手册为 AI 功能列出 16 GB 内存，并称 Windows 和 macOS 安装包未签名。',
    twitterDescription: 'digiKam 的本地 AI 能做什么、手册要求什么硬件，以及更新前要做什么。',
    audience: '想在 Windows、macOS 或 Linux 上用 AI 整理本地照片库、并先了解系统要求的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'digiKam 评测',
    targetKeywords: [
      'digikam 评测',
      'digikam 人脸识别',
      'digikam ai',
      'digikam 系统要求',
      'digikam 与 immich',
      'digikam 自然语言搜索',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam 是适合大量照片的桌面图库软件，可以在本机查找人脸、建议标签，并用日常语言搜索。** **请先看内存：手册为普通照片处理列出 4 GB，为 AI 功能列出 16 GB。**',
    quickAnswerTop: {
      zh: {
        question: 'digiKam 使用云端 AI 吗？',
        answer: '项目称不使用：深度学习模型为可选项，按需下载，只在你的电脑上运行。通过插件导出到在线服务是由你选择的另一项操作。',
        bullets: [
          '依据 GPL-2.0-or-later 免费使用。',
          '提供 Windows 10 及以上、macOS 11.3 及以上安装包和 Linux AppImage。',
          '版本 9.2.0；代码在 2026年12月25日仍有改动。',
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
        label: '什么是 digiKam？',
        anchor: 'what-is-digikam',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: 'AI 功能与系统要求',
        anchor: 'key-features',
      },
      {
        label: '照片留在哪里',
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
            text: 'digiKam 是开源桌面照片管理软件，提供可选的本地 AI，用于人脸、标签、画质评估和搜索。',
          },
          {
            type: 'plain-terms',
            text: '它在你的电脑上整理照片，可按人物和内容分类，无需上传。',
          },
        ],
        items: [
          '价格：免费开源。',
          'AI：人脸检测与识别、自动标签、画质标记、自动旋转和自然语言搜索。',
          '硬件：手册称 AI 需要 16 GB 内存，建议有 OpenCL 设备。',
          '更新：9.2.0 取消 MySQL 和旧的 Qt5 版本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日阅读的 digiKam 官网、9.2.0 公告、手册和仓库。PromptQuorum 未安装、运行或测量该软件。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**MySQL 用户需迁移。** 9.2.0 改用 MariaDB 并放弃 MySQL 支持，公告建议迁移数据库。',
          '**旧款 Mac。** macOS 安装包现在要求 11.3 及以上，不再发布 Qt5 版本。',
          '**安装包未签名。** [手册](https://docs.digikam.org/en/getting_started/installation.html)称 Windows 安装程序和 macOS 包未签名；下载页称文件带 GnuPG 签名，如有需要请自行验证。',
          '**先备份。** 手册建议大版本升级前保存数据库文件。',
          '**GPU 问题已修复但未必全无。** 9.2.0 说明列出了人脸识别和 Nvidia 加速方面的修复。',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: '什么是 digiKam？',
        content: [
          '**digiKam 从相机和存储设备导入照片、RAW 文件和视频，按相册整理，并支持标签、评分、搜索和编辑。** 信息保存在 SQLite、MariaDB 或 PostgreSQL 中；公告称 PostgreSQL 仍在为 9.3.0 测试。',
          '9.2.0 新增自然语言搜索：本机通过 llama.cpp 运行的小型语言模型把“在巴黎拍摄的五星照片”之类的请求转成搜索条件。另新增与自托管 Immich 服务器的导出和导入。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**digiKam 可从项目官网免费下载，无需账户。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'Windows',
            '获取方式': '[安装程序，64 位 Windows 10 及以上](https://www.digikam.org/download/)',
          },
          {
            '项目': 'macOS',
            '获取方式': '[Apple Silicon 或 Intel 安装包](https://www.digikam.org/download/)',
          },
          {
            '项目': 'Linux',
            '获取方式': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            '项目': '官网',
            '获取方式': '[digikam.org](https://www.digikam.org/)',
          },
          {
            '项目': '源代码',
            '获取方式': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: '下载页还提供每周预发布测试版；重要图库请使用稳定版。',
      },
      features: {
        id: 'key-features',
        title: 'AI 功能与系统要求',
        content: [
          '**以下为项目自身的说明，本站未测试。**',
        ],
        items: [
          '**人脸。** 检测并识别人物，另有自动红眼修正。',
          '**标签与画质。** Auto-Tags 生成关键词，美学检测给出挑选标记。',
          '**批量处理。** 维护工具和批处理队列可在后台运行 AI。',
          '**处理器。** 手册为 AI 用途列出 8 核，并建议使用 Nvidia 显卡等 OpenCL 设备。',
          '**模型下载。** 启用功能时下载；所读页面未给出总大小。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '照片留在哪里',
        content: [
          '**功能列表称所有深度学习模型只在你的电脑上运行，不涉及云端数据。** 9.2.0 公告称自然语言搜索中的照片和查询不会离开本机，模型下载后无需联网。使用导出插件、远程数据库或网络存储时数据会外传。',
        ],
        callouts: [
          {
            type: 'note',
            text: '给他人的人脸打标签在某些用途（如工作图库）可能受隐私法限制；本文不构成法律意见。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**识别与搜索准确率。** 未测试。',
          '**大型图库速度。** 未测量。',
          '**联网行为。** 离线说法来自项目方。',
          '**模型大小。** 所读页面中未找到。',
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
            '工具': '[Immich](/zh/power-local-llm/immich-review)',
            '平台': '自托管服务器',
            '价格 / 许可': '免费 / AGPL-3.0',
            '主要区别': '手机备份和网页相册',
          },
          {
            '工具': '[PhotoPrism](/zh/power-local-llm/photoprism-review)',
            '平台': '自托管服务器',
            '价格 / 许可': '免费增值 / AGPL-3.0',
            '主要区别': '带付费档的网页图库',
          },
          {
            '工具': '[LibrePhotos](/zh/power-local-llm/librephotos-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '带本地 AI 的网页图库',
          },
        ],
        note: '桌面编目和编辑选 digiKam；手机和多人访问则选服务器类工具。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'digiKam 能配合 Immich 吗？',
            a: '可以。9.2.0 新增与自托管 Immich 服务器导出和导入的插件。',
          },
          {
            q: '能用中文搜索吗？',
            a: '项目称支持西班牙语、法语、德语等语言并自动翻译；所读内容未提到中文。',
          },
          {
            q: '下一个版本何时发布？',
            a: '团队计划在 2027 年春季发布维护版本。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'digiKam 适合想在自有硬件上使用免费桌面图库、编辑器和 AI 标签功能的人。内存低于 16 GB 又依赖 AI，或需要系统签名安装包（手册称未签名）、以手机备份为主的人不太适合。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[digiKam 官网](https://www.digikam.org/)',
          '[digiKam 9.2.0 发布公告（2026年11月29日）](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[下载页面](https://www.digikam.org/download/)',
          '[功能列表](https://www.digikam.org/about/features/)',
          '[安装手册](https://docs.digikam.org/en/getting_started/installation.html)',
          '[源代码仓库](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Immich](/zh/power-local-llm/immich-review) — 带移动应用的自托管照片服务器。',
          '[PhotoPrism](/zh/power-local-llm/photoprism-review) — 网页照片库。',
          '[LibrePhotos](/zh/power-local-llm/librephotos-review) — 带本地 AI 的自托管图库。',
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
    theme: 'Image & Video Generation',
    title: 'مراجعة digiKam: ميزات الذكاء الاصطناعي تتطلب 16 GB',
    seoTitle: 'مراجعة digiKam: ميزات الذكاء الاصطناعي تتطلب 16 GB',
    intro: '[digiKam](https://www.digikam.org/) مدير صور مجاني مفتوح المصدر لـ Linux وويندوز وmacOS، مع أدوات ذكاء اصطناعي اختيارية تعمل على حاسوبك. الإصدار الحالي 9.2.0 المعلن في 29 نوفمبر 2026، وفي المستودع تغييرات بتاريخ 25 ديسمبر 2026. تستند هذه المراجعة إلى الموقع والدليل والمستودع المقروءة في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum البرنامج ولم تختبره.',
    metaDescription: 'مراجعة digiKam: مدير صور مجاني مفتوح المصدر بذكاء اصطناعي محلي للوجوه والبحث. يذكر الدليل 16 جيجابايت من الذاكرة وحزمًا غير موقّعة.',
    twitterDescription: 'ما يفعله الذكاء الاصطناعي المحلي في digiKam والعتاد الذي يطلبه الدليل وما يجب فعله قبل التحديث.',
    audience: 'المصورون على ويندوز أو macOS أو Linux الذين يريدون تنظيم مكتبة محلية بالذكاء الاصطناعي ومعرفة المتطلبات أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة digiKam',
    targetKeywords: [
      'مراجعة digikam',
      'التعرف على الوجوه digikam',
      'ذكاء اصطناعي digikam',
      'متطلبات digikam',
      'digikam مقابل immich',
      'بحث بلغة طبيعية digikam',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam مكتبة صور لسطح المكتب للمجموعات الكبيرة، تعثر على الوجوه وتقترح الوسوم وتبحث بعبارات عادية على جهازك.** **تحقق من الذاكرة أولًا: يذكر الدليل 4 جيجابايت للعمل العادي و16 جيجابايت لميزات الذكاء الاصطناعي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستخدم digiKam ذكاءً اصطناعيًا سحابيًا؟',
        answer: 'بحسب المشروع لا: نماذج التعلم العميق اختيارية وتُنزَّل عند الحاجة وتعمل على حاسوبك فقط. أما التصدير إلى خدمات على الإنترنت عبر الإضافات فخطوة منفصلة تختارها أنت.',
        bullets: [
          'مجاني برخصة GPL-2.0-or-later.',
          'مثبّتات لويندوز 10 فأحدث وmacOS 11.3 فأحدث وحزمة AppImage لـ Linux.',
          'الإصدار 9.2.0؛ وتغييرات في الشيفرة بتاريخ 25 ديسمبر 2026.',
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
        label: 'ما هو digiKam؟',
        anchor: 'what-is-digikam',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ميزات الذكاء الاصطناعي ومتطلباتها',
        anchor: 'key-features',
      },
      {
        label: 'أين تبقى صورك',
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
            text: 'digiKam مدير صور مفتوح المصدر مع ذكاء اصطناعي محلي اختياري للوجوه والوسوم وجودة الصورة والبحث.',
          },
          {
            type: 'plain-terms',
            text: 'ينظم صورك على حاسوبك ويمكنه فرزها حسب الأشخاص والمحتوى دون رفعها.',
          },
        ],
        items: [
          'السعر: مجاني ومفتوح المصدر.',
          'الذكاء الاصطناعي: كشف الوجوه والتعرف عليها، ووسوم تلقائية، وتقييم الجودة، وتدوير تلقائي، وبحث بلغة طبيعية.',
          'العتاد: 16 جيجابايت للذكاء الاصطناعي بحسب الدليل، ويُفضّل جهاز OpenCL.',
          'التحديث: يلغي 9.2.0 دعم MySQL وحزم Qt5 القديمة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى موقع digiKam وإعلان 9.2.0 والدليل والمستودع المقروءة في 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج ولم تشغّله ولم تقسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**على مستخدمي MySQL الانتقال.** يلغي 9.2.0 دعم MySQL لصالح MariaDB ويوصي الإعلان بترحيل قاعدة البيانات.',
          '**أجهزة Mac القديمة.** تتطلب حزم macOS الآن الإصدار 11.3 فأحدث ولا تُنشر حزمة Qt5.',
          '**حزم غير موقّعة.** يصف [الدليل](https://docs.digikam.org/en/getting_started/installation.html) مثبّت ويندوز وحزمة macOS بأنهما غير موقّعين؛ وتذكر صفحة التنزيل توقيعات GnuPG، فتحقق منها إن كان ذلك مهمًا لك.',
          '**انسخ احتياطيًا أولًا.** ينصح الدليل بحفظ ملفات قاعدة البيانات قبل ترقية رئيسية.',
          '**أعطال المعالج الرسومي أُصلحت لكنها ليست مستبعدة.** تذكر ملاحظات 9.2.0 إصلاحات للتعرف على الوجوه وتسريع Nvidia.',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: 'ما هو digiKam؟',
        content: [
          '**يستورد digiKam الصور وملفات RAW والفيديو من الكاميرات ووسائط التخزين وينظمها في ألبومات ويتيح وسمها وتقييمها والبحث فيها وتحريرها.** تُحفظ المعلومات في SQLite أو MariaDB أو PostgreSQL، وبحسب الإعلان لا يزال PostgreSQL قيد الاختبار للإصدار 9.3.0.',
          'يضيف 9.2.0 البحث بلغة طبيعية: نموذج لغوي صغير يعمل محليًا عبر llama.cpp يحوّل طلبًا مثل صور من باريس بتقييم خمس نجوم إلى قواعد بحث. كما يضيف التصدير والاستيراد مع خادم Immich تستضيفه بنفسك.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزَّل digiKam مجانًا من موقع المشروع دون حساب.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[مثبّت لويندوز 10 فأحدث (64 بت)](https://www.digikam.org/download/)',
          },
          {
            'الخيار': 'macOS',
            'طريقة الحصول عليه': '[حزمة لـ Apple Silicon أو Intel](https://www.digikam.org/download/)',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول عليه': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[digikam.org](https://www.digikam.org/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: 'تتيح صفحة التنزيل أيضًا إصدارات تجريبية أسبوعية؛ استخدم الإصدار المستقر لمكتبتك الأساسية.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات الذكاء الاصطناعي ومتطلباتها',
        content: [
          '**هذه أوصاف المشروع نفسه ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**الوجوه.** كشف الأشخاص والتعرف عليهم، وتصحيح تلقائي للعين الحمراء.',
          '**الوسوم والجودة.** تولّد Auto-Tags كلمات مفتاحية، ويمنح الكشف الجمالي علامات اختيار.',
          '**المعالجة الدفعية.** تنفذ أداة الصيانة وقائمة الانتظار خطوات الذكاء الاصطناعي في الخلفية.',
          '**المعالج.** يذكر الدليل 8 أنوية للذكاء الاصطناعي ويوصي بجهاز OpenCL مثل بطاقة Nvidia.',
          '**تنزيل النماذج.** تُجلب عند تفعيل الميزة، ولم تذكر الصفحات المقروءة الحجم الإجمالي.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'أين تبقى صورك',
        content: [
          '**تنص قائمة الميزات على أن جميع نماذج التعلم العميق تعمل على حاسوبك فقط دون بيانات سحابية.** ويقول إعلان 9.2.0 إن صور وطلبات البحث بلغة طبيعية لا تغادر الجهاز وإنه لا حاجة للإنترنت بعد تنزيل النموذج. وتخرج البيانات عند استخدام إضافات التصدير أو قاعدة بيانات بعيدة أو تخزين شبكي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'قد يقيّد قانون الخصوصية وسم وجوه الآخرين في بعض الاستخدامات، مثل المكتبات المهنية؛ هذه ليست استشارة قانونية.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**دقة التعرف والبحث.** لم تُختبر.',
          '**السرعة مع المكتبات الكبيرة.** لم تُقس.',
          '**سلوك الشبكة.** عبارات العمل دون اتصال هي من المشروع.',
          '**حجم النماذج.** لم نجده في الصفحات المقروءة.',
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
            'الأداة': '[Immich](/ar/power-local-llm/immich-review)',
            'المنصات': 'خادم تستضيفه',
            'السعر / الرخصة': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'نسخ من الهاتف ومعرض ويب',
          },
          {
            'الأداة': '[PhotoPrism](/ar/power-local-llm/photoprism-review)',
            'المنصات': 'خادم تستضيفه',
            'السعر / الرخصة': 'مجاني جزئيًا / AGPL-3.0',
            'الفرق الرئيسي': 'مكتبة ويب بخطط مدفوعة',
          },
          {
            'الأداة': '[LibrePhotos](/ar/power-local-llm/librephotos-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الرئيسي': 'مكتبة ويب بذكاء محلي',
          },
        ],
        note: 'اختر digiKam لفهرس ومحرر على سطح المكتب، وأداة خادم إن احتاجت الهواتف وعدة أشخاص إلى الوصول.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل digiKam مع Immich؟',
            a: 'نعم. يضيف 9.2.0 إضافة للتصدير والاستيراد مع خادم Immich تستضيفه بنفسك.',
          },
          {
            q: 'هل يمكن البحث بالعربية؟',
            a: 'يقول المشروع إن البحث يقبل لغات مثل الإسبانية والفرنسية والألمانية ويتولى الترجمة، ولم نجد ذكرًا للعربية.',
          },
          {
            q: 'متى الإصدار القادم؟',
            a: 'يخطط الفريق لإصدار صيانة في ربيع 2027.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب digiKam من يريد فهرسًا مجانيًا لسطح المكتب ومحررًا ووسمًا بالذكاء الاصطناعي على عتاده الخاص. وهو أقل ملاءمة لأقل من 16 جيجابايت إن اعتمدت على الذكاء الاصطناعي، أو إن احتجت مثبّتات موقّعة لنظام التشغيل (يصفها الدليل بأنها غير موقّعة) أو نسخًا يتمحور حول الهاتف.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع digiKam](https://www.digikam.org/)',
          '[إعلان digiKam 9.2.0 في 29 نوفمبر 2026](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[صفحة التنزيل](https://www.digikam.org/download/)',
          '[قائمة الميزات](https://www.digikam.org/about/features/)',
          '[دليل التثبيت](https://docs.digikam.org/en/getting_started/installation.html)',
          '[مستودع الشيفرة](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Immich](/ar/power-local-llm/immich-review) — خادم صور ذاتي الاستضافة بتطبيقات للهاتف.',
          '[PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة صور على الويب.',
          '[LibrePhotos](/ar/power-local-llm/librephotos-review) — مكتبة ذاتية الاستضافة بذكاء محلي.',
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
    theme: 'Image & Video Generation',
    title: 'digiKam 리뷰: AI 기능에는 RAM 16GB가 필요',
    seoTitle: 'digiKam 리뷰: AI 기능에는 RAM 16GB가 필요',
    intro: '[digiKam](https://www.digikam.org/)은 Linux, Windows, macOS용 무료 오픈소스 사진 관리 프로그램이며 선택형 AI 도구는 컴퓨터에서 실행됩니다. 현재 버전은 2026년 11월 29일에 발표된 9.2.0이고 저장소에는 2026년 12월 25일 커밋이 있습니다. 이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 설명서, 저장소를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'digiKam은 로컬 AI로 얼굴 인식과 검색을 제공하는 무료 오픈소스 사진 관리 프로그램입니다. 설명서는 AI에 16GB RAM을, 설치본은 미서명이라고 적습니다.',
    twitterDescription: 'digiKam의 로컬 AI 기능, 설명서의 요구 사양, 업데이트 전 할 일.',
    audience: 'Windows·macOS·Linux에서 로컬 사진을 AI로 정리하려 하고 요구 사양을 먼저 알고 싶은 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'digiKam 리뷰',
    targetKeywords: [
      'digikam 리뷰',
      'digikam 얼굴 인식',
      'digikam ai',
      'digikam 시스템 요구 사항',
      'digikam immich 비교',
      'digikam 자연어 검색',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Intel',
      'AMD',
      'Apple Silicon',
      'Nvidia',
    ],
    leadAnswerBlock: '**digiKam은 대규모 사진용 데스크톱 라이브러리로, 내 컴퓨터에서 얼굴을 찾고 태그를 제안하며 일상 언어로 검색합니다.** **먼저 메모리를 확인하십시오. 설명서는 일반 작업에 4GB, AI 기능에 16GB RAM을 제시합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'digiKam은 클라우드 AI를 사용합니까?',
        answer: '프로젝트에 따르면 아닙니다. 딥러닝 모델은 선택 사항이며 필요할 때 내려받아 컴퓨터에서만 실행됩니다. 플러그인으로 온라인 서비스에 내보내는 것은 사용자가 선택하는 별도 작업입니다.',
        bullets: [
          'GPL-2.0-or-later로 무료.',
          'Windows 10 이상, macOS 11.3 이상 설치본과 Linux AppImage 제공.',
          '버전 9.2.0, 코드는 2026년 12월 25일에도 변경.',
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
        label: 'digiKam이란 무엇입니까?',
        anchor: 'what-is-digikam',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: 'AI 기능과 요구 사양',
        anchor: 'key-features',
      },
      {
        label: '사진은 어디에 남습니까',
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
            text: 'digiKam은 얼굴, 태그, 화질, 검색에 선택형 로컬 AI를 쓰는 오픈소스 데스크톱 사진 관리 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '사진을 내 컴퓨터에서 정리하고 업로드 없이 인물과 내용별로 분류할 수 있습니다.',
          },
        ],
        items: [
          '가격: 무료 오픈소스.',
          'AI: 얼굴 감지·인식, 자동 태그, 품질 라벨, 자동 회전, 자연어 검색.',
          '하드웨어: 설명서는 AI에 16GB RAM과 가급적 OpenCL 장치를 제시합니다.',
          '업데이트: 9.2.0에서 MySQL과 기존 Qt5 배포본이 중단됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 digiKam 웹사이트, 9.2.0 발표, 설명서, 저장소를 바탕으로 합니다. PromptQuorum은 설치·실행·측정을 하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인 사항',
        items: [
          '**MySQL 사용자는 이전해야 합니다.** 9.2.0은 MySQL 대신 MariaDB를 지원하며 발표에서 데이터베이스 이전을 권합니다.',
          '**구형 Mac.** macOS 패키지는 이제 11.3 이상이 필요하고 Qt5 배포본은 없습니다.',
          '**서명 없는 패키지.** [설명서](https://docs.digikam.org/en/getting_started/installation.html)는 Windows 설치 파일과 macOS 패키지가 서명되지 않았다고 설명합니다. 다운로드 페이지는 GnuPG 서명을 안내하므로 필요하면 검증하십시오.',
          '**먼저 백업하십시오.** 설명서는 주요 버전 업데이트 전에 데이터베이스 파일 저장을 권합니다.',
          '**GPU 문제는 수정됐지만 없다고 할 수는 없습니다.** 9.2.0 노트에 얼굴 인식과 Nvidia 가속 수정이 있습니다.',
        ],
      },
      overview: {
        id: 'what-is-digikam',
        title: 'digiKam이란 무엇입니까?',
        content: [
          '**digiKam은 카메라와 저장 장치에서 사진, RAW, 영상을 가져와 앨범에 정리하고 태그, 평점, 검색, 편집을 지원합니다.** 정보는 SQLite, MariaDB, PostgreSQL에 저장되며, 발표에 따르면 PostgreSQL은 9.3.0용으로 시험 중입니다.',
          '9.2.0은 자연어 검색을 추가했습니다. llama.cpp로 로컬에서 도는 소형 언어 모델이 "별점 5점 파리 사진" 같은 요청을 검색 조건으로 바꿉니다. 자체 호스팅 Immich 서버와의 내보내기·가져오기도 추가됐습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**digiKam은 프로젝트 웹사이트에서 계정 없이 무료로 받을 수 있습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Windows',
            '받는 방법': '[설치 파일, 64비트 Windows 10 이상](https://www.digikam.org/download/)',
          },
          {
            '항목': 'macOS',
            '받는 방법': '[Apple Silicon 또는 Intel 패키지](https://www.digikam.org/download/)',
          },
          {
            '항목': 'Linux',
            '받는 방법': '[AppImage](https://www.digikam.org/download/), Snap / Flatpak',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[digikam.org](https://www.digikam.org/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[invent.kde.org](https://invent.kde.org/graphics/digikam), GPL-2.0-or-later',
          },
        ],
        note: '다운로드 페이지에는 주간 사전 배포본도 있습니다. 주 라이브러리에는 안정 버전을 쓰십시오.',
      },
      features: {
        id: 'key-features',
        title: 'AI 기능과 요구 사양',
        content: [
          '**다음은 프로젝트의 설명이며 여기서 검증하지 않았습니다.**',
        ],
        items: [
          '**얼굴.** 인물 감지와 인식, 눈 감지를 이용한 자동 적목 보정.',
          '**태그와 품질.** Auto-Tags가 키워드를 만들고 미적 감지가 선택 라벨을 붙입니다.',
          '**일괄 처리.** 유지보수 도구와 배치 대기열이 AI 단계를 백그라운드에서 실행합니다.',
          '**프로세서.** 설명서는 AI에 8코어를 제시하고 Nvidia 카드 같은 OpenCL 장치를 권장합니다.',
          '**모델 다운로드.** 기능을 켤 때 내려받으며, 읽은 페이지에는 총 용량이 없습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '사진은 어디에 남습니까',
        content: [
          '**기능 목록에 따르면 모든 딥러닝 모델은 컴퓨터에서만 실행되며 클라우드 데이터를 쓰지 않습니다.** 9.2.0 발표는 자연어 검색에서 사진과 검색어가 기기를 벗어나지 않고 모델을 받은 뒤에는 인터넷이 필요 없다고 설명합니다. 내보내기 플러그인, 원격 데이터베이스, 네트워크 저장소를 쓰면 데이터가 밖으로 나갑니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '타인의 얼굴에 태그를 다는 것은 업무용 등 일부 용도에서 개인정보 보호법의 제한을 받을 수 있습니다. 이 글은 법률 자문이 아닙니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**인식·검색 정확도.** 시험하지 않았습니다.',
          '**대용량 라이브러리 속도.** 측정하지 않았습니다.',
          '**네트워크 동작.** 오프라인 관련 설명은 프로젝트의 것입니다.',
          '**모델 용량.** 읽은 페이지에서 찾지 못했습니다.',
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
            '도구': '[Immich](/ko/power-local-llm/immich-review)',
            '플랫폼': '자체 호스팅 서버',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '휴대폰 백업과 웹 갤러리',
          },
          {
            '도구': '[PhotoPrism](/ko/power-local-llm/photoprism-review)',
            '플랫폼': '자체 호스팅 서버',
            '가격 / 라이선스': '부분 무료 / AGPL-3.0',
            '주요 차이': '유료 요금제가 있는 웹 라이브러리',
          },
          {
            '도구': '[LibrePhotos](/ko/power-local-llm/librephotos-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '로컬 AI가 있는 웹 라이브러리',
          },
        ],
        note: '데스크톱 카탈로그와 편집은 digiKam, 휴대폰과 여러 사람의 접근이 필요하면 서버형 도구가 맞습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Immich와 함께 쓸 수 있습니까?',
            a: '예. 9.2.0에서 자체 호스팅 Immich 서버와 내보내기·가져오기 플러그인이 추가됐습니다.',
          },
          {
            q: '한국어로 검색할 수 있습니까?',
            a: '프로젝트는 스페인어, 프랑스어, 독일어 등을 지원하고 번역을 처리한다고 밝힙니다. 한국어 언급은 확인하지 못했습니다.',
          },
          {
            q: '다음 버전은 언제입니까?',
            a: '팀은 2027년 봄에 유지보수 버전을 계획합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'digiKam은 무료 데스크톱 카탈로그와 편집기, AI 태깅을 자신의 하드웨어에서 쓰려는 사용자에게 맞습니다. AI를 중시하는데 RAM이 16GB 미만이거나, 운영체제 서명이 된 설치본(설명서는 미서명이라고 설명)이나 휴대폰 중심 백업이 필요하면 덜 맞습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[digiKam 웹사이트](https://www.digikam.org/)',
          '[digiKam 9.2.0 발표 (2026년 11월 29일)](https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/)',
          '[다운로드 페이지](https://www.digikam.org/download/)',
          '[기능 목록](https://www.digikam.org/about/features/)',
          '[설치 설명서](https://docs.digikam.org/en/getting_started/installation.html)',
          '[소스 저장소](https://invent.kde.org/graphics/digikam)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Immich](/ko/power-local-llm/immich-review) — 모바일 앱이 있는 자체 호스팅 사진 서버.',
          '[PhotoPrism](/ko/power-local-llm/photoprism-review) — 웹 사진 라이브러리.',
          '[LibrePhotos](/ko/power-local-llm/librephotos-review) — 로컬 AI를 갖춘 자체 호스팅 라이브러리.',
          '[로컬 AI 소프트웨어 목록](/ko/directory)',
        ],
      },
    },
  },
}
