// DigUp Review
// Slug: digup-review
// Sources (read 2026-12-25, no hands-on testing): digup.arahim.dev (home, docs/privacy, docs/install-windows, docs/updates),
// github.com/ARahim3/DigUp (README, releases, commits, issue 220). Fact file: docs/name-search-facts/digup.md.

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
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://digup.arahim.dev/',
    nugget: {
      angle: 'the search index is not encrypted',
      fact: 'The project says DigUp does not encrypt its index, a SQLite file holding file paths and the text read from files.',
      sourceUrl: 'https://digup.arahim.dev/docs/privacy/',
      readDate: '2026-12-25',
    },
    title: 'DigUp Review: Local File Search With an Unencrypted Index',
    seoTitle: 'DigUp Review: Local File Search, Unencrypted Index',
    intro: 'DigUp is a free, MIT-licensed desktop app that searches your own files by what is in them: pictures, PDFs, documents, recordings, videos and, if you switch it on, code. It runs Google DeepMind\'s EmbeddingGemma 2 model on your computer. This review is based on the project\'s [website](https://digup.arahim.dev) and repository; PromptQuorum has not installed or tested DigUp. The Mac version 0.6.2 was released on 21 October 2026, the Windows and Linux beta 0.7.0-beta.3 on 22 October 2026.',
    metaDescription: 'DigUp searches photos, PDFs, audio and video with a model on your computer. Its index is not encrypted, and the Windows build is an unsigned beta.',
    twitterDescription: 'DigUp review: search your files by meaning with local AI. What goes online, what the index holds, and the state of the Windows and Linux betas.',
    audience: 'People who want to find files by describing them and keep the search on their own computer.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp review',
    targetKeywords: [
      'DigUp review',
      'digup file search',
      'digup embeddinggemma',
      'local semantic file search',
      'search photos pdfs video locally',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUp is a free desktop app that finds files from a description, using a model that runs on your computer.** **The project says its index is one SQLite file with paths and the text read from your files, and that DigUp does not encrypt it.**',
    quickAnswerTop: {
      en: {
        question: 'Does DigUp upload my files?',
        answer: 'No, according to the project: it goes online to download the model once and to check for updates once a day.',
        bullets: [
          'Free under the MIT license.',
          'Mac app for Apple Silicon; Windows and Linux in beta.',
          'First launch downloads a model of about 865 MB.',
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
        label: 'What Is DigUp?',
        anchor: 'what-is-digup',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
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
            text: 'DigUp is a local search app that finds pictures, documents, recordings and videos by what they show or say.',
          },
          {
            type: 'plain-terms',
            text: 'You type what you remember about a file and it shows the matching page or moment.',
          },
        ],
        items: [
          'Maintenance: the latest commits are from 26 October 2026, within three months, so no stale-project warning applies.',
          'Platforms: macOS 14 or later on Apple Silicon; 64-bit Windows 10 or 11 and x86-64 Linux as betas.',
          'Privacy: no account and no telemetry, according to the project.',
          'Screenshot text is read on the Mac only.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project\'s website, repository and documentation. PromptQuorum has not run DigUp, so result quality and indexing speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**The index is a copy of your content.** The [privacy page](https://digup.arahim.dev/docs/privacy/) says it is not encrypted and holds paths, sizes, dates and the extracted text. Keep this in mind on a shared computer.',
          '**Unsigned Windows installer.** The [Windows page](https://digup.arahim.dev/docs/install-windows/) says it is not code-signed yet, so Windows may stop it on first run.',
          '**Beta status.** Windows and Linux builds are betas. An [open user report](https://github.com/ARahim3/DigUp/issues/220) describes the Windows indexer crashing once the database grows past about 700 MB.',
          '**First indexing run.** The project says a large photo library can take hours on a processor without a suitable graphics card.',
          '**Choose folders with care.** DigUp reads plain text documents like any other, so leave folders with notes containing secrets unselected.',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'What Is DigUp?',
        content: [
          '**DigUp turns each picture, PDF page, passage, video frame and stretch of audio in your chosen folders into an entry it can compare with your words.** It also matches exact words such as invoice numbers, and can open a PDF at the page or a recording at the matching moment in supported players.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Downloads are free; the project names its Releases page and website as the only official sources.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': 'DMG from the [download page](https://digup.arahim.dev/download/), or `brew install --cask arahim3/tap/digup`',
          },
          {
            Option: 'Windows (beta)',
            'How to get it': 'Installer `.exe` from the download page',
          },
          {
            Option: 'Linux (beta)',
            'How to get it': '`.deb` or AppImage from the download page',
          },
          {
            Option: 'Website',
            'How to get it': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp), MIT',
          },
          {
            Option: 'Privacy',
            'How to get it': '[Privacy and security](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: 'Updates are offered in the app, except for the Linux .deb, which you install again by hand.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**Features as the project describes them; none has been tested here.**',
        ],
        items: [
          '**Many file types.** Pictures, PDFs including scans, office documents, audio and video.',
          '**Jump to the spot.** Results open at the page, minute or frame that matched.',
          '**Cross-language search.** The model covers more than 100 languages, though the project says quality is not equal in all of them.',
          '**Code search.** Off until you enable it for chosen folders.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The project says nothing you index leaves your computer and there is no account, telemetry, crash reporting or analytics.** The model is downloaded from Hugging Face, and a daily update check asks GitHub; you can turn that check off.',
          'To remove the data, delete the application data folder as described in the uninstall instructions.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements. PromptQuorum has not inspected network traffic.',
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
            App: '[Media Search](/power-local-llm/media-search-review)',
            Platforms: 'Android',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Phone app using the same model family',
          },
          {
            App: '[QMD](/power-local-llm/qmd-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Command-line search for Markdown notes and documents',
          },
          {
            App: '[Vow Ask Your Files](/power-local-llm/vow-ask-your-files-review)',
            Platforms: 'Windows',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Answers questions about your documents',
          },
          {
            App: '[Compunity](/power-local-llm/compunity-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Freemium / no license stated',
            'Key difference': 'Chat answers with sources from your files',
          },
        ],
        note: 'Pick DigUp if you want to find the file itself across pictures, audio and video; pick a document chat tool if you want written answers.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is DigUp a chatbot?',
            a: 'No. It returns matching files and positions; the project describes no written answers.',
          },
          {
            q: 'Which computers work?',
            a: 'A Mac with Apple Silicon and macOS 14 or later, 64-bit Windows 10 or 11, or x86-64 Linux.',
          },
          {
            q: 'Do I need a graphics card?',
            a: 'Not necessarily. The project says a card helps, and DigUp uses it only when that is faster and gives the same results.',
          },
          {
            q: 'How is it different from Spotlight or Windows Search?',
            a: 'The project says those find files by name, text and metadata, while DigUp also matches what files show or say.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DigUp is worth a look for people with mixed folders of photos, scans and recordings who want search to stay on their own computer. Treat the index as sensitive data, and expect rough edges on Windows and Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[DigUp website](https://digup.arahim.dev): overview.',
          '[GitHub repository](https://github.com/ARahim3/DigUp): README, releases and license.',
          '[Privacy and security](https://digup.arahim.dev/docs/privacy/): network use, index and signing.',
          '[Install on Windows](https://digup.arahim.dev/docs/install-windows/): beta and signing status.',
          '[Issue 220](https://github.com/ARahim3/DigUp/issues/220): user report about the Windows indexer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Media Search Review](/power-local-llm/media-search-review): on-device file search for Android.',
          '[QMD Review](/power-local-llm/qmd-review): local search over notes.',
          '[Compunity Review](/power-local-llm/compunity-review): local document chat.',
          '[Local AI Software Directory](/directory): more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DigUp Review: Local File Search With an Unencrypted Index',
      description: 'DigUp searches photos, PDFs, audio and video with a model on your computer. Its index is not encrypted, and the Windows build is an unsigned beta.',
      url: 'https://www.promptquorum.com/power-local-llm/digup-review',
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
        audienceType: 'People who search their own files',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'DigUp',
        },
        {
          '@type': 'Thing',
          name: 'Local file search',
        },
        {
          '@type': 'Thing',
          name: 'EmbeddingGemma 2',
        },
        {
          '@type': 'Thing',
          name: 'Semantic search',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/digup-review',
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
          name: 'DigUp Review',
          item: 'https://www.promptquorum.com/power-local-llm/digup-review',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'DigUp: lokale Dateisuche mit unverschlüsseltem Index',
    seoTitle: 'DigUp: lokale Dateisuche, unverschlüsselter Index',
    intro: 'DigUp ist eine kostenlose Desktop-App unter MIT-Lizenz, die Ihre eigenen Dateien nach ihrem Inhalt durchsucht: Bilder, PDFs, Dokumente, Aufnahmen, Videos und auf Wunsch Code. Auf Ihrem Rechner läuft dafür das Modell EmbeddingGemma 2 von Google DeepMind. Grundlage sind [Website](https://digup.arahim.dev) und Repository; PromptQuorum hat DigUp weder installiert noch getestet. Die Mac-Version 0.6.2 erschien am 21. Oktober 2026, die Beta 0.7.0-beta.3 für Windows und Linux am 22. Oktober 2026.',
    metaDescription: 'DigUp durchsucht Fotos, PDFs, Audio und Video mit einem lokalen Modell. Der Index ist unverschlüsselt, die Windows-Version eine unsignierte Beta.',
    twitterDescription: 'DigUp im Überblick: Dateien nach Bedeutung suchen mit lokaler KI. Was online geht, was der Index enthält und wie weit die Betas sind.',
    audience: 'Für alle, die Dateien über eine Beschreibung finden und die Suche auf dem eigenen Rechner behalten wollen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp Test',
    targetKeywords: [
      'DigUp Test',
      'digup dateisuche',
      'digup embeddinggemma',
      'lokale semantische dateisuche',
      'fotos pdfs videos lokal durchsuchen',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUp ist eine kostenlose Desktop-App, die Dateien anhand einer Beschreibung findet, mit einem Modell, das auf Ihrem Rechner läuft.** **Laut Projekt ist der Index eine SQLite-Datei mit Pfaden und dem aus Ihren Dateien gelesenen Text, und DigUp verschlüsselt sie nicht.**',
    quickAnswerTop: {
      de: {
        question: 'Lädt DigUp meine Dateien hoch?',
        answer: 'Laut Projekt nein: Die App geht online, um das Modell einmal herunterzuladen und einmal täglich nach Updates zu fragen.',
        bullets: [
          'Kostenlos unter MIT-Lizenz.',
          'Mac-App für Apple Silicon; Windows und Linux als Beta.',
          'Beim ersten Start wird ein Modell von rund 865 MB geladen.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist DigUp?',
        anchor: 'what-is-digup',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die App kann',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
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
            text: 'DigUp ist eine lokale Such-App, die Bilder, Dokumente, Aufnahmen und Videos danach findet, was sie zeigen oder sagen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie tippen ein, woran Sie sich erinnern, und sehen die passende Seite oder Stelle.',
          },
        ],
        items: [
          'Pflege: Die letzten Commits stammen vom 26. Oktober 2026 und sind keine drei Monate alt; keine Warnung wegen Stillstands.',
          'Plattformen: macOS 14 oder neuer auf Apple Silicon; Windows 10 oder 11 (64 Bit) und Linux x86-64 als Beta.',
          'Datenschutz: laut Projekt ohne Konto und ohne Telemetrie.',
          'Text in Screenshots wird nur auf dem Mac gelesen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Repository und Dokumentation. PromptQuorum hat DigUp nicht ausgeführt; Trefferqualität und Indexierungsdauer bewerten wir nicht.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Der Index ist eine Kopie Ihrer Inhalte.** Laut [Datenschutzseite](https://digup.arahim.dev/docs/privacy/) ist er unverschlüsselt und enthält Pfade, Größen, Daten und den ausgelesenen Text. Beachten Sie das an gemeinsam genutzten Rechnern.',
          '**Unsignierter Windows-Installer.** Laut [Windows-Seite](https://digup.arahim.dev/docs/install-windows/) ist er noch nicht signiert; Windows kann ihn beim ersten Start stoppen.',
          '**Beta-Status.** Die Versionen für Windows und Linux sind Betas. Eine [offene Nutzermeldung](https://github.com/ARahim3/DigUp/issues/220) beschreibt Abstürze der Windows-Indexierung, sobald die Datenbank etwa 700 MB überschreitet.',
          '**Erste Indexierung.** Laut Projekt kann eine große Fotosammlung ohne geeignete Grafikkarte Stunden dauern.',
          '**Ordner bewusst wählen.** Einfache Textdateien liest DigUp wie jedes Dokument; Ordner mit Notizen, die Geheimnisse enthalten, sollten Sie nicht auswählen.',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'Was ist DigUp?',
        content: [
          '**DigUp macht aus jedem Bild, jeder PDF-Seite, Textpassage, jedem Videobild und Audioabschnitt Ihrer gewählten Ordner einen Eintrag, der sich mit Ihren Worten vergleichen lässt.** Exakte Begriffe wie Rechnungsnummern werden zusätzlich gefunden; in unterstützten Programmen öffnet sich das PDF auf der Seite oder die Aufnahme an der Stelle.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Downloads sind kostenlos; als offizielle Quellen nennt das Projekt nur die Releases-Seite und die Website.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Mac',
            Bezug: 'DMG von der [Download-Seite](https://digup.arahim.dev/download/) oder `brew install --cask arahim3/tap/digup`',
          },
          {
            Option: 'Windows (Beta)',
            Bezug: 'Installer `.exe` von der Download-Seite',
          },
          {
            Option: 'Linux (Beta)',
            Bezug: '`.deb` oder AppImage von der Download-Seite',
          },
          {
            Option: 'Website',
            Bezug: '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp), MIT',
          },
          {
            Option: 'Datenschutz',
            Bezug: '[Datenschutz und Sicherheit](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: 'Updates bietet die App selbst an, nur das Linux-.deb installieren Sie erneut von Hand.',
      },
      features: {
        id: 'key-features',
        title: 'Was die App kann',
        content: [
          '**Funktionen laut Projekt; getestet haben wir keine davon.**',
        ],
        items: [
          '**Viele Dateitypen.** Bilder, PDFs einschließlich Scans, Office-Dokumente, Audio und Video.',
          '**Sprung zur Stelle.** Treffer öffnen auf der passenden Seite, Minute oder im passenden Bild.',
          '**Sprachübergreifende Suche.** Das Modell deckt über 100 Sprachen ab, laut Projekt aber nicht alle gleich gut.',
          '**Codesuche.** Erst aktiv, wenn Sie sie für gewählte Ordner einschalten.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt verlässt nichts Indexiertes Ihren Rechner; es gibt weder Konto noch Telemetrie, Absturzberichte oder Analyse.** Das Modell kommt von Hugging Face, eine tägliche Update-Prüfung fragt GitHub und lässt sich abschalten.',
          'Zum Entfernen der Daten löschen Sie den Datenordner der App wie in der Deinstallationsanleitung beschrieben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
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
            App: '[Media Search](/de/power-local-llm/media-search-review)',
            Plattformen: 'Android',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Handy-App mit derselben Modellfamilie',
          },
          {
            App: '[QMD](/de/power-local-llm/qmd-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Kommandozeilensuche für Markdown-Notizen und Dokumente',
          },
          {
            App: '[Vow Ask Your Files](/de/power-local-llm/vow-ask-your-files-review)',
            Plattformen: 'Windows',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Beantwortet Fragen zu Ihren Dokumenten',
          },
          {
            App: '[Compunity](/de/power-local-llm/compunity-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Freemium / keine Lizenz angegeben',
            'Wichtigster Unterschied': 'Chat-Antworten mit Quellen aus Ihren Dateien',
          },
        ],
        note: 'DigUp, wenn Sie die Datei selbst in Bildern, Audio und Video finden wollen; ein Dokumenten-Chat, wenn Sie ausformulierte Antworten brauchen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist DigUp ein Chatbot?',
            a: 'Nein. Es liefert passende Dateien und Fundstellen; ausformulierte Antworten beschreibt das Projekt nicht.',
          },
          {
            q: 'Welche Rechner werden unterstützt?',
            a: 'Mac mit Apple Silicon ab macOS 14, Windows 10 oder 11 mit 64 Bit oder Linux x86-64.',
          },
          {
            q: 'Brauche ich eine Grafikkarte?',
            a: 'Nicht unbedingt. Laut Projekt hilft sie, und DigUp nutzt sie nur, wenn sie schneller ist und dieselben Ergebnisse liefert.',
          },
          {
            q: 'Was unterscheidet es von Spotlight oder der Windows-Suche?',
            a: 'Laut Projekt finden diese Dateien nach Name, Text und Metadaten, DigUp zusätzlich nach dem, was sie zeigen oder sagen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'DigUp lohnt einen Blick, wenn Ihre Ordner Fotos, Scans und Aufnahmen mischen und die Suche auf dem eigenen Rechner bleiben soll. Behandeln Sie den Index wie sensible Daten und rechnen Sie unter Windows und Linux mit Ecken und Kanten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[DigUp-Website](https://digup.arahim.dev): Überblick.',
          '[GitHub-Repository](https://github.com/ARahim3/DigUp): README, Releases und Lizenz.',
          '[Datenschutz und Sicherheit](https://digup.arahim.dev/docs/privacy/): Netzwerk, Index und Signaturen.',
          '[Installation unter Windows](https://digup.arahim.dev/docs/install-windows/): Beta und Signatur.',
          '[Issue 220](https://github.com/ARahim3/DigUp/issues/220): Nutzermeldung zur Windows-Indexierung.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Media Search im Überblick](/de/power-local-llm/media-search-review): Dateisuche auf Android.',
          '[QMD im Überblick](/de/power-local-llm/qmd-review): lokale Suche in Notizen.',
          '[Compunity im Überblick](/de/power-local-llm/compunity-review): lokaler Dokumenten-Chat.',
          '[Verzeichnis lokaler KI-Software](/de/directory): weitere lokale KI-Werkzeuge.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'DigUp : recherche locale de fichiers, index non chiffré',
    seoTitle: 'DigUp : recherche locale de fichiers, index en clair',
    intro: 'DigUp est une application de bureau gratuite, sous licence MIT, qui cherche vos fichiers d\'après leur contenu : images, PDF, documents, enregistrements, vidéos et, si vous l\'activez, code. Elle exécute sur votre ordinateur le modèle EmbeddingGemma 2 de Google DeepMind. Cet article repose sur le [site](https://digup.arahim.dev) et le dépôt ; PromptQuorum n\'a ni installé ni testé DigUp. La version Mac 0.6.2 est sortie le 21 octobre 2026, la bêta 0.7.0-beta.3 pour Windows et Linux le 22 octobre 2026.',
    metaDescription: 'DigUp cherche dans vos photos, PDF, sons et vidéos avec un modèle local. Son index n\'est pas chiffré et la version Windows est une bêta non signée.',
    twitterDescription: 'DigUp : retrouver ses fichiers par le sens avec une IA locale. Ce qui passe en ligne, ce que contient l\'index et l\'état des bêtas.',
    audience: 'Pour qui veut retrouver un fichier en le décrivant et garder la recherche sur sa machine.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp avis',
    targetKeywords: [
      'DigUp avis',
      'digup recherche de fichiers',
      'digup embeddinggemma',
      'recherche sémantique locale de fichiers',
      'chercher photos pdf vidéos en local',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUp est une application de bureau gratuite qui retrouve des fichiers à partir d\'une description, avec un modèle exécuté sur votre ordinateur.** **Selon le projet, son index est un fichier SQLite contenant chemins et texte lu dans vos fichiers, et DigUp ne le chiffre pas.**',
    quickAnswerTop: {
      fr: {
        question: 'DigUp envoie-t-il mes fichiers ?',
        answer: 'Non, selon le projet : il se connecte pour télécharger le modèle une fois et chercher les mises à jour une fois par jour.',
        bullets: [
          'Gratuit sous licence MIT.',
          'Application Mac pour Apple Silicon ; Windows et Linux en bêta.',
          'Au premier lancement, un modèle d\'environ 865 Mo est téléchargé.',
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
        label: 'Avant d\'installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que DigUp ?',
        anchor: 'what-is-digup',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l\'application',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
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
            text: 'DigUp est une application de recherche locale qui retrouve images, documents, enregistrements et vidéos d\'après ce qu\'ils montrent ou disent.',
          },
          {
            type: 'plain-terms',
            text: 'Vous tapez ce dont vous vous souvenez et il montre la page ou le moment correspondant.',
          },
        ],
        items: [
          'Suivi : les derniers commits datent du 26 octobre 2026, moins de trois mois ; aucun avertissement d\'abandon.',
          'Plateformes : macOS 14 ou plus sur Apple Silicon ; Windows 10 ou 11 en 64 bits et Linux x86-64 en bêta.',
          'Confidentialité : ni compte ni télémétrie, selon le projet.',
          'Le texte des captures d\'écran n\'est lu que sur Mac.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le site, le dépôt et la documentation. PromptQuorum n\'a pas exécuté DigUp ; la qualité des résultats et la vitesse d\'indexation ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer',
        items: [
          '**L\'index est une copie de vos contenus.** La [page de confidentialité](https://digup.arahim.dev/docs/privacy/) indique qu\'il n\'est pas chiffré et contient chemins, tailles, dates et texte extrait. Pensez-y sur un ordinateur partagé.',
          '**Installeur Windows non signé.** La [page Windows](https://digup.arahim.dev/docs/install-windows/) précise qu\'il n\'est pas encore signé ; Windows peut le bloquer au premier lancement.',
          '**Statut bêta.** Les versions Windows et Linux sont des bêtas. Un [signalement ouvert](https://github.com/ARahim3/DigUp/issues/220) décrit des plantages de l\'indexation sous Windows au-delà d\'environ 700 Mo de base.',
          '**Première indexation.** Selon le projet, une grande photothèque peut prendre des heures sans carte graphique adaptée.',
          '**Choisissez les dossiers.** DigUp lit les fichiers texte comme tout document : laissez de côté les dossiers de notes contenant des secrets.',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'Qu\'est-ce que DigUp ?',
        content: [
          '**DigUp transforme chaque image, page de PDF, passage, image de vidéo et portion audio des dossiers choisis en une entrée comparable à vos mots.** Il retrouve aussi des termes exacts, comme un numéro de facture, et ouvre le PDF à la page ou l\'enregistrement au bon moment dans les lecteurs pris en charge.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**Les téléchargements sont gratuits ; le projet ne reconnaît que sa page Releases et son site comme sources officielles.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l\'obtenir': 'DMG sur la [page de téléchargement](https://digup.arahim.dev/download/) ou `brew install --cask arahim3/tap/digup`',
          },
          {
            Option: 'Windows (bêta)',
            'Comment l\'obtenir': 'Installeur `.exe` sur la page de téléchargement',
          },
          {
            Option: 'Linux (bêta)',
            'Comment l\'obtenir': '`.deb` ou AppImage sur la page de téléchargement',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp), MIT',
          },
          {
            Option: 'Confidentialité',
            'Comment l\'obtenir': '[Confidentialité et sécurité](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: 'Les mises à jour sont proposées dans l\'application, sauf pour le .deb Linux, à réinstaller à la main.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait l\'application',
        content: [
          '**Fonctions décrites par le projet ; aucune n\'a été testée ici.**',
        ],
        items: [
          '**Nombreux formats.** Images, PDF y compris numérisés, documents bureautiques, audio et vidéo.',
          '**Accès direct.** Les résultats s\'ouvrent à la page, à la minute ou à l\'image trouvée.',
          '**Recherche entre langues.** Le modèle couvre plus de 100 langues, sans qualité égale selon le projet.',
          '**Recherche dans le code.** Désactivée tant que vous ne l\'activez pas pour des dossiers choisis.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, rien de ce que vous indexez ne quitte la machine, sans compte, télémétrie, rapport de plantage ni analyse.** Le modèle vient de Hugging Face et une vérification quotidienne des mises à jour interroge GitHub ; elle peut être désactivée.',
          'Pour supprimer les données, effacez le dossier de l\'application comme l\'indiquent les instructions de désinstallation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet. PromptQuorum n\'a pas inspecté le trafic réseau.',
          },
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
            Application: '[Media Search](/fr/power-local-llm/media-search-review)',
            Plateformes: 'Android',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Appli mobile avec la même famille de modèles',
          },
          {
            Application: '[QMD](/fr/power-local-llm/qmd-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Recherche en ligne de commande dans des notes Markdown',
          },
          {
            Application: '[Vow Ask Your Files](/fr/power-local-llm/vow-ask-your-files-review)',
            Plateformes: 'Windows',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Répond aux questions sur vos documents',
          },
          {
            Application: '[Compunity](/fr/power-local-llm/compunity-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Freemium / licence non indiquée',
            'Différence principale': 'Réponses en chat avec sources tirées de vos fichiers',
          },
        ],
        note: 'DigUp pour retrouver le fichier lui-même parmi images, sons et vidéos ; un chat documentaire pour obtenir des réponses rédigées.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'DigUp est-il un chatbot ?',
            a: 'Non. Il renvoie des fichiers et des emplacements ; le projet ne décrit pas de réponses rédigées.',
          },
          {
            q: 'Quels ordinateurs conviennent ?',
            a: 'Un Mac Apple Silicon sous macOS 14 ou plus, Windows 10 ou 11 en 64 bits ou Linux x86-64.',
          },
          {
            q: 'Faut-il une carte graphique ?',
            a: 'Pas forcément. Selon le projet, elle aide et DigUp ne l\'utilise que si elle est plus rapide à résultats identiques.',
          },
          {
            q: 'Quelle différence avec Spotlight ou la recherche Windows ?',
            a: 'Selon le projet, ceux-ci cherchent par nom, texte et métadonnées ; DigUp cherche aussi ce que les fichiers montrent ou disent.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DigUp mérite un essai pour des dossiers mêlant photos, numérisations et enregistrements, avec une recherche qui reste sur la machine. Traitez l\'index comme une donnée sensible et attendez-vous à des imperfections sous Windows et Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de DigUp](https://digup.arahim.dev) : présentation.',
          '[Dépôt GitHub](https://github.com/ARahim3/DigUp) : README, versions et licence.',
          '[Confidentialité et sécurité](https://digup.arahim.dev/docs/privacy/) : réseau, index et signatures.',
          '[Installation sous Windows](https://digup.arahim.dev/docs/install-windows/) : bêta et signature.',
          '[Ticket 220](https://github.com/ARahim3/DigUp/issues/220) : signalement sur l\'indexation Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Media Search](/fr/power-local-llm/media-search-review) : recherche de fichiers sur Android.',
          '[Test de QMD](/fr/power-local-llm/qmd-review) : recherche locale dans les notes.',
          '[Test de Compunity](/fr/power-local-llm/compunity-review) : chat local sur documents.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory) : d\'autres outils d\'IA locale.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'DigUp: búsqueda local de archivos, índice sin cifrar',
    seoTitle: 'DigUp: búsqueda local de archivos, índice sin cifrar',
    intro: 'DigUp es una aplicación de escritorio gratuita, con licencia MIT, que busca tus archivos por lo que contienen: imágenes, PDF, documentos, grabaciones, vídeos y, si lo activas, código. Ejecuta en tu equipo el modelo EmbeddingGemma 2 de Google DeepMind. Este análisis se basa en la [web](https://digup.arahim.dev) y el repositorio; PromptQuorum no ha instalado ni probado DigUp. La versión 0.6.2 para Mac salió el 21 de octubre de 2026 y la beta 0.7.0-beta.3 para Windows y Linux el 22 de octubre de 2026.',
    metaDescription: 'DigUp busca en fotos, PDF, audio y vídeo con un modelo en tu equipo. Su índice no está cifrado y la versión de Windows es una beta sin firmar.',
    twitterDescription: 'DigUp: encuentra archivos por su significado con IA local. Qué se conecta a internet, qué guarda el índice y cómo están las betas.',
    audience: 'Para quien quiere encontrar un archivo describiéndolo y mantener la búsqueda en su equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp análisis',
    targetKeywords: [
      'DigUp análisis',
      'digup búsqueda de archivos',
      'digup embeddinggemma',
      'búsqueda semántica local de archivos',
      'buscar fotos pdf vídeos en local',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUp es una aplicación de escritorio gratuita que encuentra archivos a partir de una descripción, con un modelo que se ejecuta en tu equipo.** **Según el proyecto, su índice es un archivo SQLite con rutas y el texto leído de tus archivos, y DigUp no lo cifra.**',
    quickAnswerTop: {
      es: {
        question: '¿DigUp sube mis archivos?',
        answer: 'No, según el proyecto: se conecta para descargar el modelo una vez y para buscar actualizaciones una vez al día.',
        bullets: [
          'Gratis con licencia MIT.',
          'App para Mac con Apple Silicon; Windows y Linux en beta.',
          'En el primer arranque descarga un modelo de unos 865 MB.',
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
        label: '¿Qué es DigUp?',
        anchor: 'what-is-digup',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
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
            text: 'DigUp es una aplicación de búsqueda local que encuentra imágenes, documentos, grabaciones y vídeos por lo que muestran o dicen.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes lo que recuerdas de un archivo y te muestra la página o el momento que coincide.',
          },
        ],
        items: [
          'Mantenimiento: los últimos cambios son del 26 de octubre de 2026, hace menos de tres meses; sin aviso de abandono.',
          'Plataformas: macOS 14 o posterior en Apple Silicon; Windows 10 u 11 de 64 bits y Linux x86-64 en beta.',
          'Privacidad: sin cuenta ni telemetría, según el proyecto.',
          'El texto de las capturas solo se lee en Mac.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, el repositorio y la documentación. PromptQuorum no ha ejecutado DigUp, así que no valora la calidad de los resultados ni la velocidad de indexado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**El índice es una copia de tu contenido.** La [página de privacidad](https://digup.arahim.dev/docs/privacy/) dice que no está cifrado y guarda rutas, tamaños, fechas y el texto extraído. Tenlo presente en un equipo compartido.',
          '**Instalador de Windows sin firma.** La [página de Windows](https://digup.arahim.dev/docs/install-windows/) indica que aún no está firmado y que Windows puede detenerlo al abrirlo.',
          '**Estado beta.** Las versiones de Windows y Linux son betas. Un [aviso abierto de un usuario](https://github.com/ARahim3/DigUp/issues/220) describe fallos del indexador en Windows cuando la base supera unos 700 MB.',
          '**Primer indexado.** Según el proyecto, una fototeca grande puede tardar horas sin una tarjeta gráfica adecuada.',
          '**Elige bien las carpetas.** DigUp lee los archivos de texto como cualquier documento; no selecciones carpetas con notas que contengan secretos.',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: '¿Qué es DigUp?',
        content: [
          '**DigUp convierte cada imagen, página de PDF, pasaje, fotograma y tramo de audio de las carpetas elegidas en una entrada comparable con tus palabras.** También encuentra términos exactos, como números de factura, y abre el PDF en la página o la grabación en el momento con reproductores compatibles.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Las descargas son gratuitas; el proyecto solo reconoce como oficiales su página de Releases y su web.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac',
            'Cómo conseguirlo': 'DMG en la [página de descarga](https://digup.arahim.dev/download/) o `brew install --cask arahim3/tap/digup`',
          },
          {
            'Opción': 'Windows (beta)',
            'Cómo conseguirlo': 'Instalador `.exe` de la página de descarga',
          },
          {
            'Opción': 'Linux (beta)',
            'Cómo conseguirlo': '`.deb` o AppImage de la página de descarga',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp), MIT',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[Privacidad y seguridad](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: 'Las actualizaciones se ofrecen en la app, salvo el .deb de Linux, que se reinstala a mano.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Funciones según el proyecto; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Muchos formatos.** Imágenes, PDF incluidos los escaneados, documentos de oficina, audio y vídeo.',
          '**Salto al punto.** Los resultados se abren en la página, el minuto o el fotograma que coincide.',
          '**Búsqueda entre idiomas.** El modelo cubre más de 100 idiomas, aunque según el proyecto no todos por igual.',
          '**Búsqueda de código.** Desactivada hasta que la habilites en carpetas concretas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, nada de lo indexado sale del equipo y no hay cuenta, telemetría, informes de fallos ni analítica.** El modelo se descarga de Hugging Face y una comprobación diaria de actualizaciones consulta GitHub; se puede desactivar.',
          'Para borrar los datos, elimina la carpeta de la aplicación como indican las instrucciones de desinstalación.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del proyecto. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            'Aplicación': '[Media Search](/es/power-local-llm/media-search-review)',
            Plataformas: 'Android',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'App móvil con la misma familia de modelos',
          },
          {
            'Aplicación': '[QMD](/es/power-local-llm/qmd-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Búsqueda por línea de comandos en notas Markdown',
          },
          {
            'Aplicación': '[Vow Ask Your Files](/es/power-local-llm/vow-ask-your-files-review)',
            Plataformas: 'Windows',
            'Precio / licencia': 'Freemium / propietario',
            'Diferencia principal': 'Responde preguntas sobre tus documentos',
          },
          {
            'Aplicación': '[Compunity](/es/power-local-llm/compunity-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Freemium / sin licencia indicada',
            'Diferencia principal': 'Respuestas en chat con fuentes de tus archivos',
          },
        ],
        note: 'DigUp si quieres encontrar el propio archivo entre imágenes, audio y vídeo; un chat de documentos si quieres respuestas redactadas.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿DigUp es un chatbot?',
            a: 'No. Devuelve archivos y posiciones; el proyecto no describe respuestas redactadas.',
          },
          {
            q: '¿Qué equipos sirven?',
            a: 'Un Mac con Apple Silicon y macOS 14 o posterior, Windows 10 u 11 de 64 bits o Linux x86-64.',
          },
          {
            q: '¿Necesito tarjeta gráfica?',
            a: 'No necesariamente. Según el proyecto ayuda, y DigUp solo la usa si es más rápida y da los mismos resultados.',
          },
          {
            q: '¿En qué se diferencia de Spotlight o la búsqueda de Windows?',
            a: 'Según el proyecto, estos buscan por nombre, texto y metadatos; DigUp además por lo que los archivos muestran o dicen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'DigUp merece atención si tus carpetas mezclan fotos, escaneos y grabaciones y quieres que la búsqueda no salga del equipo. Trata el índice como datos sensibles y cuenta con asperezas en Windows y Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de DigUp](https://digup.arahim.dev): presentación.',
          '[Repositorio en GitHub](https://github.com/ARahim3/DigUp): README, versiones y licencia.',
          '[Privacidad y seguridad](https://digup.arahim.dev/docs/privacy/): red, índice y firmas.',
          '[Instalación en Windows](https://digup.arahim.dev/docs/install-windows/): beta y firma.',
          '[Incidencia 220](https://github.com/ARahim3/DigUp/issues/220): aviso sobre el indexador de Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Media Search](/es/power-local-llm/media-search-review): búsqueda de archivos en Android.',
          '[Análisis de QMD](/es/power-local-llm/qmd-review): búsqueda local en notas.',
          '[Análisis de Compunity](/es/power-local-llm/compunity-review): chat local con documentos.',
          '[Directorio de software de IA local](/es/directory): más herramientas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'DigUp: busca local de arquivos com índice sem criptografia',
    seoTitle: 'DigUp: busca local de arquivos, índice sem cifra',
    intro: 'O DigUp é um aplicativo de desktop gratuito, com licença MIT, que busca seus arquivos pelo que há neles: imagens, PDFs, documentos, gravações, vídeos e, se você ativar, código. Ele roda no seu computador o modelo EmbeddingGemma 2 do Google DeepMind. Esta análise se baseia no [site](https://digup.arahim.dev) e no repositório; a PromptQuorum não instalou nem testou o DigUp. A versão 0.6.2 para Mac saiu em 21 de outubro de 2026 e a beta 0.7.0-beta.3 para Windows e Linux em 22 de outubro de 2026.',
    metaDescription: 'O DigUp busca em fotos, PDFs, áudio e vídeo com um modelo no seu computador. O índice não é criptografado e a versão Windows é beta sem assinatura.',
    twitterDescription: 'DigUp: ache arquivos pelo significado com IA local. O que vai para a internet, o que o índice guarda e a situação das betas.',
    audience: 'Para quem quer achar um arquivo descrevendo-o e manter a busca na própria máquina.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp análise',
    targetKeywords: [
      'DigUp análise',
      'digup busca de arquivos',
      'digup embeddinggemma',
      'busca semântica local de arquivos',
      'pesquisar fotos pdfs vídeos localmente',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O DigUp é um aplicativo de desktop gratuito que encontra arquivos a partir de uma descrição, com um modelo que roda no seu computador.** **Segundo o projeto, o índice é um arquivo SQLite com caminhos e o texto lido dos seus arquivos, e o DigUp não o criptografa.**',
    quickAnswerTop: {
      pt: {
        question: 'O DigUp envia meus arquivos?',
        answer: 'Não, segundo o projeto: ele se conecta para baixar o modelo uma vez e verificar atualizações uma vez por dia.',
        bullets: [
          'Gratuito sob licença MIT.',
          'App para Mac com Apple Silicon; Windows e Linux em beta.',
          'Na primeira abertura baixa um modelo de cerca de 865 MB.',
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
        label: 'O que é o DigUp?',
        anchor: 'what-is-digup',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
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
            text: 'O DigUp é um aplicativo de busca local que encontra imagens, documentos, gravações e vídeos pelo que mostram ou dizem.',
          },
          {
            type: 'plain-terms',
            text: 'Você digita o que lembra de um arquivo e ele mostra a página ou o momento correspondente.',
          },
        ],
        items: [
          'Manutenção: os commits mais recentes são de 26 de outubro de 2026, menos de três meses; sem aviso de abandono.',
          'Plataformas: macOS 14 ou superior em Apple Silicon; Windows 10 ou 11 de 64 bits e Linux x86-64 em beta.',
          'Privacidade: sem conta nem telemetria, segundo o projeto.',
          'O texto de capturas de tela só é lido no Mac.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, no repositório e na documentação. A PromptQuorum não executou o DigUp e não avalia a qualidade dos resultados nem a velocidade de indexação.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**O índice é uma cópia do seu conteúdo.** A [página de privacidade](https://digup.arahim.dev/docs/privacy/) diz que ele não é criptografado e guarda caminhos, tamanhos, datas e o texto extraído. Lembre disso em computadores compartilhados.',
          '**Instalador do Windows sem assinatura.** A [página do Windows](https://digup.arahim.dev/docs/install-windows/) informa que ele ainda não é assinado; o Windows pode bloqueá-lo na primeira execução.',
          '**Situação beta.** As versões para Windows e Linux são betas. Um [relato aberto de usuário](https://github.com/ARahim3/DigUp/issues/220) descreve falhas do indexador no Windows quando a base passa de cerca de 700 MB.',
          '**Primeira indexação.** Segundo o projeto, uma biblioteca grande de fotos pode levar horas sem uma placa de vídeo adequada.',
          '**Escolha as pastas.** O DigUp lê arquivos de texto como qualquer documento; não selecione pastas com notas que contenham segredos.',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'O que é o DigUp?',
        content: [
          '**O DigUp transforma cada imagem, página de PDF, trecho, quadro de vídeo e pedaço de áudio das pastas escolhidas em uma entrada comparável às suas palavras.** Também acha termos exatos, como números de nota fiscal, e abre o PDF na página ou a gravação no momento em players compatíveis.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os downloads são gratuitos; o projeto só reconhece como oficiais a página de Releases e o site.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac',
            'Como obter': 'DMG na [página de download](https://digup.arahim.dev/download/) ou `brew install --cask arahim3/tap/digup`',
          },
          {
            'Opção': 'Windows (beta)',
            'Como obter': 'Instalador `.exe` da página de download',
          },
          {
            'Opção': 'Linux (beta)',
            'Como obter': '`.deb` ou AppImage da página de download',
          },
          {
            'Opção': 'Site',
            'Como obter': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp), MIT',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Privacidade e segurança](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: 'As atualizações são oferecidas no app, exceto o .deb do Linux, que se instala de novo à mão.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Recursos descritos pelo projeto; nenhum foi testado aqui.**',
        ],
        items: [
          '**Muitos formatos.** Imagens, PDFs inclusive digitalizados, documentos de escritório, áudio e vídeo.',
          '**Direto ao ponto.** Os resultados abrem na página, no minuto ou no quadro encontrado.',
          '**Busca entre idiomas.** O modelo cobre mais de 100 idiomas, mas segundo o projeto não com a mesma força.',
          '**Busca em código.** Desligada até você ativá-la em pastas escolhidas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, nada do que você indexa sai do computador, sem conta, telemetria, relatório de falhas ou análise.** O modelo vem do Hugging Face e uma verificação diária de atualização consulta o GitHub; ela pode ser desligada.',
          'Para apagar os dados, remova a pasta do aplicativo conforme as instruções de desinstalação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[Media Search](/pt/power-local-llm/media-search-review)',
            Plataformas: 'Android',
            'Preço / licença': 'Gratuito / Apache-2.0',
            'Principal diferença': 'App de celular com a mesma família de modelos',
          },
          {
            Aplicativo: '[QMD](/pt/power-local-llm/qmd-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Busca por linha de comando em notas Markdown',
          },
          {
            Aplicativo: '[Vow Ask Your Files](/pt/power-local-llm/vow-ask-your-files-review)',
            Plataformas: 'Windows',
            'Preço / licença': 'Freemium / proprietário',
            'Principal diferença': 'Responde perguntas sobre seus documentos',
          },
          {
            Aplicativo: '[Compunity](/pt/power-local-llm/compunity-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Freemium / licença não informada',
            'Principal diferença': 'Respostas em chat com fontes dos seus arquivos',
          },
        ],
        note: 'DigUp para achar o próprio arquivo entre imagens, áudio e vídeo; um chat de documentos para respostas redigidas.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O DigUp é um chatbot?',
            a: 'Não. Ele retorna arquivos e posições; o projeto não descreve respostas redigidas.',
          },
          {
            q: 'Quais computadores funcionam?',
            a: 'Mac com Apple Silicon e macOS 14 ou superior, Windows 10 ou 11 de 64 bits ou Linux x86-64.',
          },
          {
            q: 'Preciso de placa de vídeo?',
            a: 'Não necessariamente. Segundo o projeto ela ajuda, e o DigUp só a usa se for mais rápida com os mesmos resultados.',
          },
          {
            q: 'Qual a diferença para o Spotlight ou a Pesquisa do Windows?',
            a: 'Segundo o projeto, eles buscam por nome, texto e metadados; o DigUp também pelo que os arquivos mostram ou dizem.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O DigUp vale a atenção de quem tem pastas com fotos, digitalizações e gravações e quer a busca na própria máquina. Trate o índice como dado sensível e espere arestas no Windows e no Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do DigUp](https://digup.arahim.dev): visão geral.',
          '[Repositório no GitHub](https://github.com/ARahim3/DigUp): README, versões e licença.',
          '[Privacidade e segurança](https://digup.arahim.dev/docs/privacy/): rede, índice e assinaturas.',
          '[Instalação no Windows](https://digup.arahim.dev/docs/install-windows/): beta e assinatura.',
          '[Issue 220](https://github.com/ARahim3/DigUp/issues/220): relato sobre o indexador no Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Media Search](/pt/power-local-llm/media-search-review): busca de arquivos no Android.',
          '[Análise do QMD](/pt/power-local-llm/qmd-review): busca local em notas.',
          '[Análise do Compunity](/pt/power-local-llm/compunity-review): chat local com documentos.',
          '[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'DigUpレビュー：端末内ファイル検索、索引は非暗号化',
    seoTitle: 'DigUpレビュー：端末内ファイル検索、索引は非暗号化',
    intro: 'DigUpは、画像、PDF、文書、録音、動画、そして有効にすればコードを、中身から探せる無料・MITライセンスのデスクトップアプリです。Google DeepMindのEmbeddingGemma 2を手元の端末で動かします。本レビューは[公式サイト](https://digup.arahim.dev)とリポジトリに基づき、PromptQuorumはインストールも検証もしていません。Mac版0.6.2は2026年10月21日、Windows・Linuxのベータ版0.7.0-beta.3は2026年10月22日に公開されました。',
    metaDescription: 'DigUpは端末内のモデルで写真、PDF、音声、動画を検索します。索引は暗号化されず、Windows版は未署名のベータ版です。要点を解説します。',
    twitterDescription: 'DigUpレビュー：ローカルAIで意味から探すファイル検索。通信する内容、索引の中身、ベータ版の状況。',
    audience: '説明文でファイルを探したく、検索を自分の端末内にとどめたい方向けです。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp レビュー',
    targetKeywords: [
      'DigUp レビュー',
      'digup ファイル検索',
      'digup embeddinggemma',
      'ローカル 意味検索 ファイル',
      '写真 pdf 動画 端末内検索',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUpは、端末内で動くモデルを使い、説明文からファイルを探す無料のデスクトップアプリです。** **開発元によると、索引はパスと読み取った本文を含むSQLiteファイルで、DigUpは暗号化しません。**',
    quickAnswerTop: {
      ja: {
        question: 'DigUpはファイルを送信しますか？',
        answer: '開発元によれば送信しません。通信はモデルの初回ダウンロードと1日1回の更新確認です。',
        bullets: [
          'MITライセンスで無料です。',
          'MacはApple Silicon向け、WindowsとLinuxはベータ版です。',
          '初回起動時に約865MBのモデルをダウンロードします。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'DigUpとは',
        anchor: 'what-is-digup',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
            text: 'DigUpは、画像、文書、録音、動画を、写っている内容や話されている内容から探すローカル検索アプリです。',
          },
          {
            type: 'plain-terms',
            text: '覚えていることを入力すると、該当するページや場面が表示されます。',
          },
        ],
        items: [
          '保守状況：最新のコミットは2026年10月26日で3か月以内のため、更新停止の警告はありません。',
          '対応：Apple SiliconのmacOS 14以降。Windows 10/11（64ビット）とLinux x86-64はベータ版です。',
          'プライバシー：開発元によればアカウントもテレメトリもありません。',
          'スクリーンショット内の文字を読むのはMac版だけです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、リポジトリ、文書に基づきます。PromptQuorumはDigUpを実行しておらず、検索精度や索引作成の速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**索引は内容の複製です。** [プライバシーページ](https://digup.arahim.dev/docs/privacy/)によると暗号化されず、パス、サイズ、日付、抽出した本文を含みます。共用パソコンでは注意してください。',
          '**Windowsのインストーラーは未署名です。** [Windows版の説明](https://digup.arahim.dev/docs/install-windows/)によると、初回実行時にWindowsが止める場合があります。',
          '**ベータ版です。** Windows版とLinux版はベータです。データベースが約700MBを超えるとWindowsで索引処理が落ちるという[未解決の利用者報告](https://github.com/ARahim3/DigUp/issues/220)があります。',
          '**初回の索引作成。** 開発元によれば、適したGPUがないと大きな写真ライブラリでは数時間かかることがあります。',
          '**対象フォルダを選んでください。** 通常のテキストファイルも文書として読むため、秘密を含むメモのフォルダは選ばないでください。',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'DigUpとは',
        content: [
          '**DigUpは、選んだフォルダの画像、PDFの各ページ、文章、動画のフレーム、音声の区間を、入力した言葉と照合できる項目に変換します。** 請求番号などの完全一致も探し、対応ソフトではPDFを該当ページで、録音を該当位置で開きます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ダウンロードは無料です。開発元はReleasesページと公式サイトだけを正規の配布元としています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手方法': '[ダウンロードページ](https://digup.arahim.dev/download/)のDMG、または`brew install --cask arahim3/tap/digup`',
          },
          {
            '項目': 'Windows（ベータ）',
            '入手方法': 'ダウンロードページの`.exe`インストーラー',
          },
          {
            '項目': 'Linux（ベータ）',
            '入手方法': 'ダウンロードページの`.deb`またはAppImage',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp)、MIT',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[プライバシーとセキュリティ](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: '更新はアプリ内で案内されます。Linuxの.deb版だけは手動で入れ直します。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**以下は開発元が説明する機能で、当サイトでは検証していません。**',
        ],
        items: [
          '**多様な形式。** 画像、スキャンを含むPDF、Office文書、音声、動画。',
          '**該当箇所を開く。** 一致したページ、時刻、場面を開きます。',
          '**言語をまたぐ検索。** モデルは100以上の言語に対応しますが、開発元は言語ごとに強さが異なるとしています。',
          '**コード検索。** 対象フォルダで有効にするまで無効です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元によれば、索引化した内容は端末外に出ず、アカウント、テレメトリ、クラッシュ報告、解析はありません。** モデルはHugging Faceから取得し、1日1回GitHubで更新を確認します。確認は無効にできます。',
          'データを消すには、アンインストール手順に従ってアプリのデータフォルダを削除します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明です。PromptQuorumは通信内容を調べていません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Media Search](/ja/power-local-llm/media-search-review)',
            '対応環境': 'Android',
            '価格・ライセンス': '無料 / Apache-2.0',
            '主な違い': '同じモデル系統を使うスマホアプリ',
          },
          {
            'アプリ': '[QMD](/ja/power-local-llm/qmd-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': 'Markdownメモと文書のコマンドライン検索',
          },
          {
            'アプリ': '[Vow Ask Your Files](/ja/power-local-llm/vow-ask-your-files-review)',
            '対応環境': 'Windows',
            '価格・ライセンス': 'フリーミアム / プロプライエタリ',
            '主な違い': '文書についての質問に回答',
          },
          {
            'アプリ': '[Compunity](/ja/power-local-llm/compunity-review)',
            '対応環境': 'Windows、Mac、Linux',
            '価格・ライセンス': 'フリーミアム / ライセンス記載なし',
            '主な違い': '手元のファイルを出典にチャットで回答',
          },
        ],
        note: '画像、音声、動画からファイル自体を探すならDigUp、文章で答えがほしいなら文書チャット系が向きます。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '日本語で検索できますか？',
            a: 'モデルは多言語対応ですが、開発元は日本語のように空白で区切らない言語は完全一致の検索で単語に分割されないと説明しています。日本語では手元のファイルで結果を確かめてください。',
          },
          {
            q: 'DigUpはチャットボットですか？',
            a: 'いいえ。該当ファイルと位置を返します。文章で回答する機能は説明されていません。',
          },
          {
            q: 'どのパソコンで使えますか？',
            a: 'Apple SiliconのMac（macOS 14以降）、64ビットのWindows 10/11、x86-64のLinuxです。',
          },
          {
            q: 'GPUは必要ですか？',
            a: '必須ではありません。開発元によれば、速く同じ結果が出る場合にだけGPUを使います。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'DigUpは、写真、スキャン、録音が混在するフォルダを持ち、検索を端末内にとどめたい方に向きます。索引は機微な情報として扱い、WindowsとLinuxでは不具合の可能性を見込んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[DigUp公式サイト](https://digup.arahim.dev)：概要。',
          '[GitHubリポジトリ](https://github.com/ARahim3/DigUp)：README、リリース、ライセンス。',
          '[プライバシーとセキュリティ](https://digup.arahim.dev/docs/privacy/)：通信、索引、署名。',
          '[Windowsへの導入](https://digup.arahim.dev/docs/install-windows/)：ベータと署名の状況。',
          '[Issue 220](https://github.com/ARahim3/DigUp/issues/220)：Windowsの索引処理に関する利用者報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Media Searchレビュー](/ja/power-local-llm/media-search-review)：Android向けの端末内ファイル検索。',
          '[QMDレビュー](/ja/power-local-llm/qmd-review)：メモのローカル検索。',
          '[Compunityレビュー](/ja/power-local-llm/compunity-review)：ローカル文書チャット。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'DigUp 评测：本地文件搜索，但索引未加密',
    seoTitle: 'DigUp 评测：本地文件搜索工具，但索引文件未加密',
    intro: 'DigUp 是一款免费的 MIT 许可桌面应用，可按内容搜索你的文件：图片、PDF、文档、录音、视频，开启后还能搜代码。它在你的电脑上运行 Google DeepMind 的 EmbeddingGemma 2 模型。本文基于[官网](https://digup.arahim.dev)和代码仓库，PromptQuorum 未安装也未测试 DigUp。Mac 版 0.6.2 发布于 2026年10月21日，Windows 与 Linux 测试版 0.7.0-beta.3 发布于 2026年10月22日。',
    metaDescription: 'DigUp 用电脑上的本地模型搜索照片、PDF、音频和视频。其索引文件未加密，Windows 版仍是未签名的测试版。本文说明联网行为、索引内容和使用前注意事项。',
    twitterDescription: 'DigUp 评测：用本地 AI 按含义找文件。哪些会联网、索引存了什么、测试版现状。',
    audience: '适合想用描述找文件、并让搜索留在自己电脑上的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp 评测',
    targetKeywords: [
      'DigUp 评测',
      'digup 文件搜索',
      'digup embeddinggemma',
      '本地语义文件搜索',
      '本地搜索照片 pdf 视频',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUp 是一款免费桌面应用，用在你电脑上运行的模型，根据描述找出文件。** **项目称其索引是一个 SQLite 文件，包含路径和从文件中读取的文字，且 DigUp 不对其加密。**',
    quickAnswerTop: {
      zh: {
        question: 'DigUp 会上传我的文件吗？',
        answer: '项目称不会：它联网只为下载一次模型和每天检查一次更新。',
        bullets: [
          'MIT 许可证下免费。',
          'Mac 版支持 Apple 芯片；Windows 和 Linux 为测试版。',
          '首次启动需下载约 865 MB 的模型。',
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
        label: 'DigUp 是什么？',
        anchor: 'what-is-digup',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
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
            text: 'DigUp 是本地搜索应用，可按画面或语音内容找到图片、文档、录音和视频。',
          },
          {
            type: 'plain-terms',
            text: '输入你记得的内容，它会显示匹配的页面或时间点。',
          },
        ],
        items: [
          '维护情况：最近提交在 2026年10月26日，未超过三个月，无需停更提醒。',
          '平台：Apple 芯片上的 macOS 14 及以上；64 位 Windows 10/11 和 x86-64 Linux 为测试版。',
          '隐私：项目称无需账号、没有遥测。',
          '仅 Mac 版读取截图中的文字。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目官网、仓库和文档。PromptQuorum 未运行 DigUp，因此不评价结果质量和索引速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**索引是内容的副本。** [隐私页面](https://digup.arahim.dev/docs/privacy/)说明它未加密，包含路径、大小、日期和提取的文字。共用电脑请留意。',
          '**Windows 安装程序未签名。** [Windows 安装页](https://digup.arahim.dev/docs/install-windows/)说明首次运行时 Windows 可能拦截。',
          '**测试版状态。** Windows 和 Linux 版本为测试版。一个[未关闭的用户报告](https://github.com/ARahim3/DigUp/issues/220)称，数据库超过约 700 MB 后 Windows 索引程序会崩溃。',
          '**首次索引。** 项目称，没有合适显卡时，大型照片库可能需要数小时。',
          '**谨慎选择文件夹。** 纯文本文件会像其他文档一样被读取，含密钥或密码笔记的文件夹不要选入。',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'DigUp 是什么？',
        content: [
          '**DigUp 把所选文件夹中的每张图片、PDF 页面、文字段落、视频帧和音频片段转成可与你输入文字比对的条目。** 它也匹配发票号等精确词语，并可在支持的播放器中打开到对应页面或时间点。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**下载免费；项目声明只有其 Releases 页面和官网是官方来源。**',
        ],
        columns: [
          '选项',
          '获取方法',
        ],
        rows: [
          {
            '选项': 'Mac',
            '获取方法': '[下载页](https://digup.arahim.dev/download/)的 DMG，或 `brew install --cask arahim3/tap/digup`',
          },
          {
            '选项': 'Windows（测试版）',
            '获取方法': '下载页的 `.exe` 安装程序',
          },
          {
            '选项': 'Linux（测试版）',
            '获取方法': '下载页的 `.deb` 或 AppImage',
          },
          {
            '选项': '官网',
            '获取方法': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            '选项': '源代码',
            '获取方法': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp)，MIT',
          },
          {
            '选项': '隐私',
            '获取方法': '[隐私与安全](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: '更新在应用内提示，只有 Linux 的 .deb 版需手动重装。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能来自项目说明，本站均未实测。**',
        ],
        items: [
          '**格式丰富。** 图片、含扫描件的 PDF、办公文档、音频和视频。',
          '**直达位置。** 结果可打开到匹配的页面、分钟或画面。',
          '**跨语言搜索。** 模型覆盖 100 多种语言，但项目称各语言效果并不相同。',
          '**代码搜索。** 需在指定文件夹中手动开启。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称索引内容不会离开电脑，没有账号、遥测、崩溃报告或分析。** 模型从 Hugging Face 下载，每天向 GitHub 检查更新，可以关闭。',
          '要删除数据，请按卸载说明删除应用数据文件夹。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方说法。PromptQuorum 未检查网络流量。',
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
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Media Search](/zh/power-local-llm/media-search-review)',
            '平台': 'Android',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '使用同系列模型的手机应用',
          },
          {
            '应用': '[QMD](/zh/power-local-llm/qmd-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '命令行搜索 Markdown 笔记和文档',
          },
          {
            '应用': '[Vow Ask Your Files](/zh/power-local-llm/vow-ask-your-files-review)',
            '平台': 'Windows',
            '价格 / 许可证': '免费增值 / 专有软件',
            '主要区别': '回答关于文档的问题',
          },
          {
            '应用': '[Compunity](/zh/power-local-llm/compunity-review)',
            '平台': 'Windows、Mac、Linux',
            '价格 / 许可证': '免费增值 / 未注明许可证',
            '主要区别': '基于你的文件并附来源的聊天回答',
          },
        ],
        note: '想在图片、音频和视频中找到文件本身选 DigUp；想要成文答案则选文档聊天工具。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '中文能搜吗？',
            a: '模型支持多语言，但项目说明中文这类不用空格分词的语言，在精确词匹配时不会切分成词。请用自己的文件验证中文搜索结果。',
          },
          {
            q: 'DigUp 是聊天机器人吗？',
            a: '不是。它返回匹配的文件和位置，项目没有描述生成成文答案。',
          },
          {
            q: '支持哪些电脑？',
            a: 'Apple 芯片且 macOS 14 及以上的 Mac、64 位 Windows 10/11，或 x86-64 Linux。',
          },
          {
            q: '需要显卡吗？',
            a: '不一定。项目称仅当显卡更快且结果一致时才使用。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你的文件夹混有照片、扫描件和录音，又希望搜索留在本机，DigUp 值得了解。请把索引当作敏感数据，并预期 Windows 和 Linux 版仍有粗糙之处。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[DigUp 官网](https://digup.arahim.dev)：概览。',
          '[GitHub 仓库](https://github.com/ARahim3/DigUp)：README、版本发布和许可证。',
          '[隐私与安全](https://digup.arahim.dev/docs/privacy/)：联网、索引与签名。',
          '[Windows 安装说明](https://digup.arahim.dev/docs/install-windows/)：测试版与签名状态。',
          '[Issue 220](https://github.com/ARahim3/DigUp/issues/220)：关于 Windows 索引程序的用户报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Media Search 评测](/zh/power-local-llm/media-search-review)：Android 设备端文件搜索。',
          '[QMD 评测](/zh/power-local-llm/qmd-review)：本地笔记搜索。',
          '[Compunity 评测](/zh/power-local-llm/compunity-review)：本地文档聊天。',
          '[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة DigUp: بحث محلي في الملفات وفهرس غير مشفّر',
    seoTitle: 'مراجعة DigUp: بحث محلي في الملفات وفهرس غير مشفّر',
    intro: 'DigUp تطبيق سطح مكتب مجاني برخصة MIT يبحث في ملفاتك حسب محتواها: الصور وملفات PDF والمستندات والتسجيلات والفيديو، والشيفرة إن فعّلت ذلك. يشغّل على حاسوبك نموذج EmbeddingGemma 2 من Google DeepMind. تعتمد هذه المراجعة على [الموقع](https://digup.arahim.dev) والمستودع، ولم يثبّت PromptQuorum التطبيق ولم يختبره. صدر إصدار Mac رقم 0.6.2 في 21 أكتوبر 2026، وصدرت النسخة التجريبية 0.7.0-beta.3 لنظامي Windows وLinux في 22 أكتوبر 2026.',
    metaDescription: 'يبحث DigUp في الصور وملفات PDF والصوت والفيديو بنموذج على حاسوبك. فهرسه غير مشفّر ونسخة Windows تجريبية غير موقّعة. إليك التفاصيل.',
    twitterDescription: 'مراجعة DigUp: ابحث في ملفاتك بالمعنى بذكاء اصطناعي محلي. ما يتصل بالإنترنت وما يحفظه الفهرس وحالة النسخ التجريبية.',
    audience: 'لمن يريد العثور على ملف بوصفه وإبقاء البحث على جهازه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة DigUp',
    targetKeywords: [
      'مراجعة DigUp',
      'digup بحث في الملفات',
      'digup embeddinggemma',
      'بحث دلالي محلي في الملفات',
      'البحث في الصور وملفات pdf محليا',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUp تطبيق سطح مكتب مجاني يعثر على الملفات من وصف تكتبه، بنموذج يعمل على حاسوبك.** **يقول المشروع إن الفهرس ملف SQLite فيه المسارات والنص المقروء من ملفاتك، وإن DigUp لا يشفّره.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرفع DigUp ملفاتي؟',
        answer: 'لا بحسب المشروع: يتصل لتنزيل النموذج مرة واحدة وللتحقق من التحديثات مرة يوميًا.',
        bullets: [
          'مجاني برخصة MIT.',
          'تطبيق Mac لمعالجات Apple Silicon، وWindows وLinux في مرحلة تجريبية.',
          'ينزّل عند أول تشغيل نموذجًا بحجم نحو 865 ميغابايت.',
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
        label: 'ما هو DigUp؟',
        anchor: 'what-is-digup',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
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
            text: 'DigUp تطبيق بحث محلي يعثر على الصور والمستندات والتسجيلات والفيديو حسب ما تعرضه أو تقوله.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب ما تتذكره عن الملف فيعرض الصفحة أو اللحظة المطابقة.',
          },
        ],
        items: [
          'الصيانة: أحدث التعديلات في 26 أكتوبر 2026، أي خلال ثلاثة أشهر، فلا ينطبق تحذير التوقف.',
          'المنصات: macOS 14 أو أحدث على Apple Silicon، وWindows 10 أو 11 بنظام 64 بت وLinux x86-64 بنسخ تجريبية.',
          'الخصوصية: لا حساب ولا قياس عن بُعد بحسب المشروع.',
          'قراءة نص لقطات الشاشة متاحة على Mac فقط.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع والمستودع والوثائق. لم يشغّل PromptQuorum التطبيق، فلا نقيّم جودة النتائج ولا سرعة الفهرسة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**الفهرس نسخة من محتواك.** تقول [صفحة الخصوصية](https://digup.arahim.dev/docs/privacy/) إنه غير مشفّر ويحوي المسارات والأحجام والتواريخ والنص المستخرج. انتبه لذلك على الأجهزة المشتركة.',
          '**مثبّت Windows غير موقّع.** تذكر [صفحة Windows](https://digup.arahim.dev/docs/install-windows/) أنه لم يوقَّع بعد وقد يوقفه Windows عند أول تشغيل.',
          '**حالة تجريبية.** نسختا Windows وLinux تجريبيتان. ويصف [بلاغ مستخدم مفتوح](https://github.com/ARahim3/DigUp/issues/220) تعطل المفهرس على Windows عند تجاوز قاعدة البيانات نحو 700 ميغابايت.',
          '**الفهرسة الأولى.** يقول المشروع إن مكتبة صور كبيرة قد تستغرق ساعات دون بطاقة رسوميات مناسبة.',
          '**اختر المجلدات بعناية.** يقرأ DigUp الملفات النصية كأي مستند، فلا تحدد مجلدات فيها ملاحظات تحوي أسرارًا.',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'ما هو DigUp؟',
        content: [
          '**يحوّل DigUp كل صورة وصفحة PDF وفقرة وإطار فيديو ومقطع صوت في المجلدات المختارة إلى مدخل يمكن مقارنته بكلماتك.** كما يطابق الألفاظ الدقيقة مثل أرقام الفواتير، ويفتح ملف PDF عند الصفحة أو التسجيل عند اللحظة في المشغلات المدعومة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**التنزيلات مجانية، ولا يعتمد المشروع رسميًا سوى صفحة الإصدارات وموقعه.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول عليه': 'ملف DMG من [صفحة التنزيل](https://digup.arahim.dev/download/) أو `brew install --cask arahim3/tap/digup`',
          },
          {
            'الخيار': 'Windows (تجريبي)',
            'طريقة الحصول عليه': 'مثبّت `.exe` من صفحة التنزيل',
          },
          {
            'الخيار': 'Linux (تجريبي)',
            'طريقة الحصول عليه': 'ملف `.deb` أو AppImage من صفحة التنزيل',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp)، MIT',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول عليه': '[الخصوصية والأمان](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: 'تُعرض التحديثات داخل التطبيق، باستثناء حزمة .deb على Linux التي تُثبّت من جديد يدويًا.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**هذه ميزات يصفها المشروع ولم نختبر أيًا منها.**',
        ],
        items: [
          '**صيغ كثيرة.** صور وملفات PDF بما فيها الممسوحة ومستندات مكتبية وصوت وفيديو.',
          '**الانتقال إلى الموضع.** تفتح النتائج عند الصفحة أو الدقيقة أو الإطار المطابق.',
          '**بحث عبر اللغات.** يغطي النموذج أكثر من 100 لغة، لكن المشروع يقول إن جودته تتفاوت.',
          '**بحث الشيفرة.** معطّل حتى تفعّله لمجلدات تختارها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**يقول المشروع إن ما تفهرسه لا يغادر الجهاز، ولا يوجد حساب ولا قياس عن بُعد ولا تقارير أعطال ولا تحليلات.** يأتي النموذج من Hugging Face، ويسأل فحص يومي للتحديثات GitHub ويمكن إيقافه.',
          'لحذف البيانات أزل مجلد بيانات التطبيق كما في تعليمات إلغاء التثبيت.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع. لم يفحص PromptQuorum حركة الشبكة.',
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
            'التطبيق': '[Media Search](/ar/power-local-llm/media-search-review)',
            'المنصات': 'Android',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'تطبيق هاتف بعائلة النماذج نفسها',
          },
          {
            'التطبيق': '[QMD](/ar/power-local-llm/qmd-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'بحث بسطر الأوامر في ملاحظات Markdown',
          },
          {
            'التطبيق': '[Vow Ask Your Files](/ar/power-local-llm/vow-ask-your-files-review)',
            'المنصات': 'Windows',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / مغلق المصدر',
            'الفرق الأساسي': 'يجيب عن أسئلة حول مستنداتك',
          },
          {
            'التطبيق': '[Compunity](/ar/power-local-llm/compunity-review)',
            'المنصات': 'Windows وMac وLinux',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / لا رخصة مذكورة',
            'الفرق الأساسي': 'إجابات محادثة بمصادر من ملفاتك',
          },
        ],
        note: 'اختر DigUp للعثور على الملف نفسه بين الصور والصوت والفيديو، وأداة محادثة المستندات للإجابات المكتوبة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل DigUp روبوت محادثة؟',
            a: 'لا. يعيد الملفات ومواضعها، ولا يصف المشروع إجابات مكتوبة.',
          },
          {
            q: 'ما الأجهزة المدعومة؟',
            a: 'Mac بمعالج Apple Silicon ونظام macOS 14 أو أحدث، أو Windows 10 أو 11 بنظام 64 بت، أو Linux x86-64.',
          },
          {
            q: 'هل أحتاج بطاقة رسوميات؟',
            a: 'ليس بالضرورة. يقول المشروع إنها تساعد، ولا يستخدمها DigUp إلا إن كانت أسرع بالنتائج نفسها.',
          },
          {
            q: 'بم يختلف عن Spotlight أو بحث Windows؟',
            a: 'يقول المشروع إنهما يبحثان بالاسم والنص والبيانات الوصفية، بينما يطابق DigUp أيضًا ما تعرضه الملفات أو تقوله.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق DigUp النظر إن كانت مجلداتك تخلط الصور والمستندات الممسوحة والتسجيلات وتريد أن يبقى البحث على جهازك. تعامل مع الفهرس كبيانات حساسة، وتوقّع بعض العثرات على Windows وLinux.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع DigUp](https://digup.arahim.dev): نظرة عامة.',
          '[مستودع GitHub](https://github.com/ARahim3/DigUp): ملف README والإصدارات والرخصة.',
          '[الخصوصية والأمان](https://digup.arahim.dev/docs/privacy/): الشبكة والفهرس والتوقيع.',
          '[التثبيت على Windows](https://digup.arahim.dev/docs/install-windows/): الحالة التجريبية والتوقيع.',
          '[البلاغ 220](https://github.com/ARahim3/DigUp/issues/220): بلاغ مستخدم عن مفهرس Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Media Search](/ar/power-local-llm/media-search-review): بحث في الملفات على Android.',
          '[مراجعة QMD](/ar/power-local-llm/qmd-review): بحث محلي في الملاحظات.',
          '[مراجعة Compunity](/ar/power-local-llm/compunity-review): محادثة محلية مع المستندات.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'DigUp 리뷰: 로컬 파일 검색, 암호화 없는 색인',
    seoTitle: 'DigUp 리뷰: 로컬 파일 검색, 암호화 없는 색인',
    intro: 'DigUp은 사진, PDF, 문서, 녹음, 동영상, 그리고 켜 두면 코드까지 내용으로 찾는 MIT 라이선스 무료 데스크톱 앱입니다. Google DeepMind의 EmbeddingGemma 2 모델을 내 컴퓨터에서 실행합니다. 이 리뷰는 [웹사이트](https://digup.arahim.dev)와 저장소를 바탕으로 하며 PromptQuorum은 DigUp을 설치하거나 시험하지 않았습니다. Mac 0.6.2 버전은 2026년 10월 21일, Windows·Linux 베타 0.7.0-beta.3은 2026년 10월 22일에 출시되었습니다.',
    metaDescription: 'DigUp은 내 컴퓨터의 모델로 사진, PDF, 음성, 영상을 검색합니다. 색인은 암호화되지 않고 Windows판은 서명 없는 베타입니다.',
    twitterDescription: 'DigUp 리뷰: 로컬 AI로 의미 기반 파일 검색. 무엇이 온라인으로 나가는지, 색인에 담기는 것, 베타 상태.',
    audience: '설명만으로 파일을 찾고 검색을 내 컴퓨터에 두고 싶은 분을 위한 글입니다.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'DigUp 리뷰',
    targetKeywords: [
      'DigUp 리뷰',
      'digup 파일 검색',
      'digup embeddinggemma',
      '로컬 의미 검색 파일',
      '사진 pdf 영상 로컬 검색',
    ],
    current_models_mentioned: [
      'EmbeddingGemma 2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DigUp은 내 컴퓨터에서 돌아가는 모델로 설명에 맞는 파일을 찾는 무료 데스크톱 앱입니다.** **프로젝트에 따르면 색인은 경로와 파일에서 읽은 텍스트를 담은 SQLite 파일이며, DigUp은 이를 암호화하지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'DigUp이 내 파일을 업로드하나요?',
        answer: '프로젝트에 따르면 아닙니다. 모델을 한 번 내려받고 하루 한 번 업데이트를 확인할 때만 접속합니다.',
        bullets: [
          'MIT 라이선스로 무료입니다.',
          'Mac은 Apple Silicon용, Windows와 Linux는 베타입니다.',
          '첫 실행 때 약 865MB 모델을 내려받습니다.',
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
        label: '설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'DigUp란?',
        anchor: 'what-is-digup',
      },
      {
        label: '다운로드',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '경쟁 앱과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '총평',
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
            text: 'DigUp은 사진, 문서, 녹음, 영상을 보이는 것이나 말한 내용으로 찾는 로컬 검색 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '기억나는 내용을 입력하면 해당 쪽이나 장면을 보여 줍니다.',
          },
        ],
        items: [
          '유지 관리: 최근 커밋은 2026년 10월 26일로 3개월 이내여서 중단 경고는 없습니다.',
          '플랫폼: Apple Silicon의 macOS 14 이상, 64비트 Windows 10/11과 x86-64 Linux는 베타.',
          '개인정보: 프로젝트에 따르면 계정과 원격 측정이 없습니다.',
          '스크린샷 속 글자는 Mac에서만 읽습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '웹사이트, 저장소, 문서를 바탕으로 합니다. PromptQuorum은 DigUp을 실행하지 않아 결과 품질과 색인 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전에 확인할 것',
        items: [
          '**색인은 내용의 사본입니다.** [개인정보 페이지](https://digup.arahim.dev/docs/privacy/)에 따르면 암호화되지 않으며 경로, 크기, 날짜, 추출한 텍스트를 담습니다. 공용 컴퓨터에서는 주의하십시오.',
          '**서명 없는 Windows 설치 파일.** [Windows 안내](https://digup.arahim.dev/docs/install-windows/)에 따르면 첫 실행 때 Windows가 막을 수 있습니다.',
          '**베타 상태.** Windows와 Linux판은 베타입니다. 데이터베이스가 약 700MB를 넘으면 Windows 색인기가 종료된다는 [해결되지 않은 사용자 보고](https://github.com/ARahim3/DigUp/issues/220)가 있습니다.',
          '**첫 색인.** 프로젝트에 따르면 적합한 그래픽 카드가 없으면 큰 사진 라이브러리는 몇 시간이 걸릴 수 있습니다.',
          '**폴더를 신중히 고르세요.** 일반 텍스트 파일도 문서로 읽으므로 비밀 정보가 담긴 메모 폴더는 선택하지 마십시오.',
        ],
      },
      overview: {
        id: 'what-is-digup',
        title: 'DigUp란?',
        content: [
          '**DigUp은 선택한 폴더의 사진, PDF 각 쪽, 문단, 영상 프레임, 음성 구간을 입력한 말과 비교할 수 있는 항목으로 바꿉니다.** 청구서 번호 같은 정확한 단어도 찾고, 지원하는 프로그램에서는 해당 쪽이나 시점에서 열어 줍니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드',
        content: [
          '**다운로드는 무료이며, 프로젝트는 Releases 페이지와 웹사이트만 공식 출처로 밝힙니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Mac',
            '받는 방법': '[다운로드 페이지](https://digup.arahim.dev/download/)의 DMG 또는 `brew install --cask arahim3/tap/digup`',
          },
          {
            '항목': 'Windows (베타)',
            '받는 방법': '다운로드 페이지의 `.exe` 설치 파일',
          },
          {
            '항목': 'Linux (베타)',
            '받는 방법': '다운로드 페이지의 `.deb` 또는 AppImage',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[digup.arahim.dev](https://digup.arahim.dev)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/ARahim3/DigUp](https://github.com/ARahim3/DigUp), MIT',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[개인정보 및 보안](https://digup.arahim.dev/docs/privacy/)',
          },
        ],
        note: '업데이트는 앱에서 안내되며, Linux .deb만 직접 다시 설치합니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래는 프로젝트가 설명하는 기능이며 여기서는 시험하지 않았습니다.**',
        ],
        items: [
          '**다양한 형식.** 사진, 스캔본을 포함한 PDF, 오피스 문서, 음성, 영상.',
          '**해당 위치 열기.** 일치하는 쪽, 분, 장면에서 엽니다.',
          '**언어 간 검색.** 모델은 100개 이상의 언어를 지원하지만 프로젝트는 언어별 성능이 다르다고 밝힙니다.',
          '**코드 검색.** 폴더를 지정해 켜기 전에는 꺼져 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 색인한 내용은 컴퓨터 밖으로 나가지 않으며 계정, 원격 측정, 충돌 보고, 분석이 없습니다.** 모델은 Hugging Face에서 받고 하루 한 번 GitHub에 업데이트를 확인하며, 확인은 끌 수 있습니다.',
          '데이터를 지우려면 제거 안내대로 앱 데이터 폴더를 삭제하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Media Search](/ko/power-local-llm/media-search-review)',
            '플랫폼': 'Android',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '같은 모델 계열을 쓰는 휴대전화 앱',
          },
          {
            '앱': '[QMD](/ko/power-local-llm/qmd-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Markdown 노트와 문서의 명령줄 검색',
          },
          {
            '앱': '[Vow Ask Your Files](/ko/power-local-llm/vow-ask-your-files-review)',
            '플랫폼': 'Windows',
            '가격 / 라이선스': '부분 유료 / 비공개 소스',
            '주요 차이': '문서에 관한 질문에 답변',
          },
          {
            '앱': '[Compunity](/ko/power-local-llm/compunity-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '부분 유료 / 라이선스 미표기',
            '주요 차이': '내 파일을 출처로 한 채팅 답변',
          },
        ],
        note: '사진, 음성, 영상에서 파일 자체를 찾으려면 DigUp, 작성된 답변이 필요하면 문서 채팅 도구를 고르십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '한국어로 검색할 수 있나요?',
            a: '모델은 다국어를 지원하지만 프로젝트는 한국어 검색 품질을 따로 언급하지 않습니다. 직접 가진 파일로 한국어 검색 결과를 확인하십시오.',
          },
          {
            q: 'DigUp은 챗봇인가요?',
            a: '아닙니다. 일치하는 파일과 위치를 보여 주며, 작성된 답변 기능은 설명되어 있지 않습니다.',
          },
          {
            q: '어떤 컴퓨터에서 쓸 수 있나요?',
            a: 'macOS 14 이상의 Apple Silicon Mac, 64비트 Windows 10/11, x86-64 Linux입니다.',
          },
          {
            q: '그래픽 카드가 필요한가요?',
            a: '반드시 필요하지는 않습니다. 더 빠르고 같은 결과를 낼 때만 사용한다고 설명합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'DigUp은 사진, 스캔, 녹음이 섞인 폴더가 있고 검색을 내 컴퓨터에 두고 싶은 분이 살펴볼 만합니다. 색인은 민감한 데이터로 다루고 Windows와 Linux에서는 미흡한 점을 감안하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[DigUp 웹사이트](https://digup.arahim.dev): 개요.',
          '[GitHub 저장소](https://github.com/ARahim3/DigUp): README, 릴리스, 라이선스.',
          '[개인정보 및 보안](https://digup.arahim.dev/docs/privacy/): 네트워크, 색인, 서명.',
          '[Windows 설치](https://digup.arahim.dev/docs/install-windows/): 베타와 서명 상태.',
          '[이슈 220](https://github.com/ARahim3/DigUp/issues/220): Windows 색인기 사용자 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Media Search 리뷰](/ko/power-local-llm/media-search-review): Android 기기 내 파일 검색.',
          '[QMD 리뷰](/ko/power-local-llm/qmd-review): 노트 로컬 검색.',
          '[Compunity 리뷰](/ko/power-local-llm/compunity-review): 로컬 문서 채팅.',
          '[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구.',
        ],
      },
    },
  },
}
