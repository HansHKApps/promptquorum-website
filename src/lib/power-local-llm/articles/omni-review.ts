// Omni Review
// Slug: omni-review
// Sources read 2026-12-25, no hands-on testing: https://hanxiao.io/omni/ , https://hanxiao.io/omni/help/ , https://github.com/hanxiao/omni-macos , https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3
// Facts and notes: docs/name-search-facts/omni.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://hanxiao.io/omni/',
    nugget: {
      angle: 'the model weights are non-commercial',
      fact: 'The app code is Apache 2.0, but the model weights are under the Jina CC BY-NC 4.0 license, which covers non-commercial use.',
      sourceUrl: 'https://hanxiao.io/omni/help/',
      readDate: '2026-12-25',
    },
    title: 'Omni for Mac: App Is Apache, Models Are Non-Commercial',
    seoTitle: 'Omni for Mac: App Is Apache, Models Are Non-Commercial',
    intro: '[Omni](https://hanxiao.io/omni/) is a free, open-source Mac app that finds files by what is in them: documents, code, photos, recordings and videos. Version v0.24.3 was released on 25 December 2026. This review is based on the official site, its help page and the [GitHub repository](https://github.com/hanxiao/omni-macos); PromptQuorum has not installed or tested Omni.',
    metaDescription: 'Omni searches your Mac by meaning with on-device models. The code is Apache 2.0, the model weights are non-commercial. Requirements and limits.',
    twitterDescription: 'Omni review: free Mac search by meaning with on-device models. The code is Apache 2.0; the model weights are non-commercial.',
    audience: 'Mac owners who want to search their own files by meaning and need to know the requirements, downloads and license terms first.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni Review',
    targetKeywords: [
      'omni mac search',
      'omni macos review',
      'search mac by meaning',
      'omni-macos',
      'local file search mac',
      'jina omni embeddings mac',
      'spotlight alternative local ai',
    ],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omni is a free Mac app that searches your own files by meaning, using models that run on your Mac.** **The app code is Apache 2.0, but the model weights are licensed under CC BY-NC 4.0, which covers non-commercial use.**',
    quickAnswerTop: {
      en: {
        question: 'Can you use Omni at work?',
        answer: 'Check the model license first. Per the Omni help page, the code is Apache 2.0 while the model weights are under CC BY-NC 4.0 for non-commercial use.',
        bullets: [
          'Apple silicon (M1 or later) with macOS 14 or later.',
          'First launch downloads a search model of 1.9 GB or 3.1 GB.',
          'No account and no analytics, according to the project.',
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
        label: 'Before You Install Omni',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Omni?',
        anchor: 'what-is-omni',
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
        label: 'What the Sources Describe',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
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
            text: 'Omni is a native macOS app that indexes your folders and Photos library and finds files from a description in any language, according to the project.',
          },
          {
            type: 'plain-terms',
            text: 'You describe what you are looking for, and Omni points to the page, line, slide or moment where it appears.',
          },
        ],
        items: [
          'Maintenance: version v0.24.3 came out on 25 December 2026, so no stale-project warning applies.',
          'Platform: Apple silicon Macs only.',
          'Agents: command line, MCP and HTTP access to the same index.',
          'Price: free.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the project site, help page, README and releases. PromptQuorum ran no searches and measured nothing.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Omni',
        content: '**Three things to check: the model license, the download size and what you let Omni record.**',
        items: [
          'License: non-commercial model weights matter if you plan to use Omni for paid work; ask the rights holder if in doubt.',
          'Downloads: the embedding model is required; the OCR model (4.5 GB) and decision model (16.1 GB, needs 32 GB of memory) are optional.',
          'Sensitive features: screenshot history and clipboard history are opt-in and keep 30 days by default, per the README.',
          'Agents: per the project, what a cloud agent reads through Omni goes to that agent’s own service.',
          'Alternatives: [DigUp](/power-local-llm/digup-review) also runs on Windows and Linux; [QMD](/power-local-llm/qmd-review) is for notes and documents on the command line.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Omni.',
      },
      overview: {
        id: 'what-is-omni',
        title: 'What Is Omni?',
        content: [
          '**Omni indexes files on your Mac and ranks them by how close they are to what you typed.** The developer publishes it on [GitHub](https://github.com/hanxiao/omni-macos) under Han Xiao’s account and links a NeurIPS 2026 workshop paper about it.',
          'Text results name the page, line, slide or spreadsheet cells that matched, and opening a result jumps to that place.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**Omni is a free download from the project site or through Homebrew.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'DMG',
            'How to get it': '[Download for Mac](https://hanxiao.io/omni/) or from [Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install omni`',
          },
          {
            Option: 'Website',
            'How to get it': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            Option: 'Privacy',
            'How to get it': 'No separate policy page found; the site lists what uses the network',
          },
        ],
        note: 'The project says the disk image is signed and notarized and that the app updates itself.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        itemHeadings: true,
        content: ['**Omni needs an Apple silicon Mac.**'],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple silicon, M1 or later',
          },
          {
            Item: 'macOS',
            'What the sources say': '14 or later',
          },
          {
            Item: 'Search model',
            'What the sources say': 'Nano 1.9 GB or Small 3.1 GB, downloaded on first launch',
          },
          {
            Item: 'Optional models',
            'What the sources say': 'OCR 4.5 GB; decision 16.1 GB with 32 GB of memory or more',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Sources Describe',
        items: [
          '**File kinds.** Text, code, PDF, Office and iWork files, images, audio and video, plus the Apple Photos library.',
          '**Search by file.** Drop an image or document on the search field to find similar material.',
          '**OCR.** Scanned pages can be turned into Markdown on the device.',
          '**Linked Macs.** Two Macs can be paired with a code so one search covers both.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the project, embedding, OCR, indexing and search run on the Mac, and the index is stored in `~/Library/Application Support/Omni`.** The network is used for model downloads, a daily update check, Linked Macs and, only if you turn it on, sharing benchmark results. PromptQuorum has not inspected network traffic.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Search quality and speed.** The benchmark figures on the site are the project’s own; we did not reproduce them.',
          '**Offline behaviour.** The statement that search works with the network off was not tested here.',
          '**Legal effect of the model license** for your use; that is a question for the license terms or a lawyer.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac users with many mixed files** who want to search photos, recordings and documents in one place.',
          '**Agent users** who want a local search tool behind MCP or a command line.',
          '**Private, non-commercial use**, given the model license.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[DigUp](/power-local-llm/digup-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'File search by description, also on Windows and Linux',
          },
          {
            App: '[Pixafind](/power-local-llm/pixafind-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Closed-source search app with a free and paid tier',
          },
          {
            App: '[QMD](/power-local-llm/qmd-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Command-line search for Markdown and documents with an MCP server',
          },
        ],
        note: 'Check current price, license and platforms on each app\'s own page; none of these was tested against Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Omni replace Spotlight?',
            a: 'The project describes them as working side by side: Spotlight for names and exact words, Omni for meaning.',
          },
          {
            q: 'Does Omni run on Intel Macs?',
            a: 'No Intel support is listed; the requirement is Apple silicon.',
          },
          {
            q: 'How do I remove Omni?',
            a: 'Quit it, move the app to the Trash and delete `~/Library/Application Support/Omni`, which holds models, index and caches.',
          },
          {
            q: 'Can an assistant use the index?',
            a: 'Yes, through the `omni` command, MCP or a local HTTP API that you enable in Settings.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Omni is an actively released, free option for searching a Mac by meaning without sending the index to a service, according to its maker. It suits Apple silicon owners who can spare several gigabytes for models. The point to settle before relying on it is the non-commercial model license; for Windows or Linux, look at the alternatives above.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Official website: hanxiao.io/omni](https://hanxiao.io/omni/) — read 25 December 2026.',
          '[Documentation: Omni Help](https://hanxiao.io/omni/help/) — read 25 December 2026.',
          '[README and documentation: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — read 25 December 2026.',
          '[Release page: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[DigUp: Review](/power-local-llm/digup-review)',
          '[Pixafind: Review](/power-local-llm/pixafind-review)',
          '[QMD: Review](/power-local-llm/qmd-review)',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Omni for Mac: App Is Apache, Models Are Non-Commercial',
      description: 'Omni searches your Mac by meaning with on-device models. The code is Apache 2.0, the model weights are non-commercial. Requirements and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/omni-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Mac owners looking for on-device search of their own files',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Omni',
        },
        {
          '@type': 'Thing',
          name: 'Local file search',
        },
        {
          '@type': 'Thing',
          name: 'macOS',
        },
        {
          '@type': 'Thing',
          name: 'Apple Silicon',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/omni-review',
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
          name: 'Omni Review',
          item: 'https://www.promptquorum.com/power-local-llm/omni-review',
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
    title: 'Omni für den Mac: Code Apache, Modelle nicht kommerziell',
    seoTitle: 'Omni für den Mac: Code Apache, Modelle nicht kommerziell',
    intro: '[Omni](https://hanxiao.io/omni/) ist eine kostenlose Open-Source-App für den Mac, die Dateien nach ihrem Inhalt findet: Dokumente, Code, Fotos, Aufnahmen und Videos. Version v0.24.3 erschien am 25. Dezember 2026. Diese Rezension stützt sich auf die offizielle Seite, die Hilfe und das [GitHub-Repository](https://github.com/hanxiao/omni-macos); PromptQuorum hat Omni weder installiert noch getestet.',
    metaDescription: 'Omni durchsucht den Mac nach Bedeutung mit lokalen Modellen. Der Code steht unter Apache 2.0, die Modellgewichte sind nicht kommerziell. Alle Grenzen.',
    twitterDescription: 'Omni: kostenlose Mac-Suche nach Bedeutung. Code unter Apache 2.0, Modellgewichte nur nicht kommerziell.',
    audience: 'Mac-Nutzer, die ihre Dateien nach Bedeutung durchsuchen wollen und vorher Anforderungen, Downloads und Lizenz kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni Rezension',
    targetKeywords: [
      'omni mac suche',
      'omni macos rezension',
      'mac nach bedeutung durchsuchen',
      'omni-macos',
      'lokale dateisuche mac',
      'spotlight alternative lokale ki',
    ],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omni ist eine kostenlose Mac-App, die Ihre Dateien nach Bedeutung durchsucht, mit Modellen, die auf Ihrem Mac laufen.** **Der App-Code steht unter Apache 2.0, die Modellgewichte jedoch unter CC BY-NC 4.0, also für die nicht-kommerzielle Nutzung.**',
    quickAnswerTop: {
      de: {
        question: 'Darf man Omni beruflich nutzen?',
        answer: 'Prüfen Sie zuerst die Modelllizenz. Laut Hilfeseite steht der Code unter Apache 2.0, die Modellgewichte unter CC BY-NC 4.0 für nicht-kommerzielle Nutzung.',
        bullets: [
          'Apple Silicon (M1 oder neuer) mit macOS 14 oder neuer.',
          'Beim ersten Start wird ein Suchmodell mit 1,9 GB oder 3,1 GB geladen.',
          'Laut Projekt ohne Konto und ohne Analyse-Tracking.',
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
        label: 'Bevor Sie Omni installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Omni?',
        anchor: 'what-is-omni',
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
        label: 'Was die Quellen beschreiben',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Für wen es geeignet ist',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Omni ist eine native macOS-App, die Ordner und die Fotos-Mediathek indexiert und Dateien anhand einer Beschreibung findet, laut Projekt in beliebiger Sprache.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben, was Sie suchen, und Omni zeigt Seite, Zeile, Folie oder Zeitpunkt, an dem es vorkommt.',
          },
        ],
        items: [
          'Pflege: Version v0.24.3 erschien am 25. Dezember 2026, daher keine Warnung vor veralteten Projekten.',
          'Plattform: nur Macs mit Apple Silicon.',
          'Agenten: Zugriff auf denselben Index über Kommandozeile, MCP und HTTP.',
          'Preis: kostenlos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Projektseite, Hilfe, README und Releases. PromptQuorum hat keine Suchen ausgeführt und nichts gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Omni installieren',
        content: '**Drei Punkte vorab: Modelllizenz, Downloadgröße und was Omni aufzeichnen darf.**',
        items: [
          'Lizenz: Die nicht-kommerziellen Modellgewichte sind relevant, wenn Sie Omni für bezahlte Arbeit nutzen wollen; fragen Sie im Zweifel beim Rechteinhaber nach.',
          'Downloads: Das Suchmodell ist Pflicht; OCR-Modell (4,5 GB) und Entscheidungsmodell (16,1 GB, ab 32 GB Arbeitsspeicher) sind optional.',
          'Sensible Funktionen: Bildschirm- und Zwischenablage-Verlauf sind optional und behalten laut README standardmäßig 30 Tage.',
          'Agenten: Was ein Cloud-Agent über Omni liest, geht laut Projekt an dessen eigenen Dienst.',
          'Alternativen: [DigUp](/de/power-local-llm/digup-review) läuft auch unter Windows und Linux; [QMD](/de/power-local-llm/qmd-review) durchsucht Notizen und Dokumente auf der Kommandozeile.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Omni nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-omni',
        title: 'Was ist Omni?',
        content: [
          '**Omni indexiert Dateien auf Ihrem Mac und sortiert sie nach der Nähe zu Ihrer Eingabe.** Veröffentlicht wird die App auf [GitHub](https://github.com/hanxiao/omni-macos) unter dem Konto von Han Xiao, der ein NeurIPS-2026-Workshop-Paper dazu verlinkt.',
          'Texttreffer nennen die passende Seite, Zeile, Folie oder Tabellenzellen, und beim Öffnen springt die App dorthin.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: ['**Omni gibt es kostenlos auf der Projektseite oder über Homebrew.**'],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'DMG',
            'So bekommen Sie es': '[Download für Mac](https://hanxiao.io/omni/) oder über die [Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            Option: 'Homebrew',
            'So bekommen Sie es': '`brew install omni`',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            Option: 'Datenschutz',
            'So bekommen Sie es': 'Keine eigene Richtlinie gefunden; die Seite listet die Netzwerkzugriffe auf',
          },
        ],
        note: 'Laut Projekt ist das Disk-Image signiert und notarisiert, und die App aktualisiert sich selbst.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: ['**Omni benötigt einen Mac mit Apple Silicon.**'],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          {
            Punkt: 'Mac',
            'Angaben der Quellen': 'Apple Silicon, M1 oder neuer',
          },
          {
            Punkt: 'macOS',
            'Angaben der Quellen': '14 oder neuer',
          },
          {
            Punkt: 'Suchmodell',
            'Angaben der Quellen': 'Nano 1,9 GB oder Small 3,1 GB, beim ersten Start geladen',
          },
          {
            Punkt: 'Optionale Modelle',
            'Angaben der Quellen': 'OCR 4,5 GB; Entscheidungsmodell 16,1 GB ab 32 GB Arbeitsspeicher',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was die Quellen beschreiben',
        items: [
          '**Dateitypen.** Text, Code, PDF, Office- und iWork-Dateien, Bilder, Audio und Video sowie die Fotos-Mediathek.',
          '**Suche per Datei.** Ein Bild oder Dokument ins Suchfeld ziehen, um Ähnliches zu finden.',
          '**OCR.** Gescannte Seiten werden auf dem Gerät in Markdown umgewandelt.',
          '**Verknüpfte Macs.** Zwei Macs lassen sich per Code koppeln, sodass eine Suche beide abdeckt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt laufen Einbettung, OCR, Indexierung und Suche auf dem Mac, der Index liegt in `~/Library/Application Support/Omni`.** Das Netzwerk dient Modell-Downloads, einer täglichen Update-Prüfung, verknüpften Macs und, nur auf Wunsch, dem Teilen von Benchmark-Werten. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Suchqualität und Tempo.** Die Benchmarks auf der Seite stammen vom Projekt und wurden nicht nachgestellt.',
          '**Offline-Betrieb.** Dass die Suche ohne Netzwerk funktioniert, wurde hier nicht geprüft.',
          '**Rechtliche Folgen der Modelllizenz** für Ihren Einsatz; das klären die Lizenzbedingungen oder eine Rechtsberatung.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          '**Mac-Nutzer mit vielen gemischten Dateien**, die Fotos, Aufnahmen und Dokumente an einem Ort durchsuchen wollen.',
          '**Agenten-Nutzer**, die eine lokale Suche hinter MCP oder der Kommandozeile brauchen.',
          '**Private, nicht-kommerzielle Nutzung** angesichts der Modelllizenz.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[DigUp](/de/power-local-llm/digup-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Dateisuche per Beschreibung, auch für Windows und Linux',
          },
          {
            App: '[Pixafind](/de/power-local-llm/pixafind-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Proprietäre Such-App mit kostenloser und bezahlter Stufe',
          },
          {
            App: '[QMD](/de/power-local-llm/qmd-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Kommandozeilensuche für Markdown und Dokumente mit MCP-Server',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine davon wurde gegen Omni getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ersetzt Omni Spotlight?',
            a: 'Das Projekt beschreibt beide als Ergänzung: Spotlight für Namen und exakte Wörter, Omni für die Bedeutung.',
          },
          {
            q: 'Läuft Omni auf Intel-Macs?',
            a: 'Intel-Unterstützung wird nicht genannt; vorausgesetzt wird Apple Silicon.',
          },
          {
            q: 'Wie entferne ich Omni?',
            a: 'App beenden, in den Papierkorb legen und `~/Library/Application Support/Omni` löschen; dort liegen Modelle, Index und Caches.',
          },
          {
            q: 'Kann ein Assistent den Index nutzen?',
            a: 'Ja, über den Befehl `omni`, MCP oder eine lokale HTTP-API, die Sie in den Einstellungen aktivieren.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Omni ist eine aktiv gepflegte, kostenlose Möglichkeit, den Mac nach Bedeutung zu durchsuchen, ohne den Index laut Hersteller an einen Dienst zu senden. Sie passt zu Apple-Silicon-Besitzern, die einige Gigabyte für Modelle übrig haben. Vor dem Einsatz sollte die nicht-kommerzielle Modelllizenz geklärt sein; für Windows oder Linux lohnen die Alternativen oben.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle Website: hanxiao.io/omni](https://hanxiao.io/omni/) — gelesen am 25. Dezember 2026.',
          '[Dokumentation: Omni Help](https://hanxiao.io/omni/help/) — gelesen am 25. Dezember 2026.',
          '[README und Dokumentation: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — gelesen am 25. Dezember 2026.',
          '[Release-Seite: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[DigUp: Rezension](/de/power-local-llm/digup-review)',
          '[Pixafind: Rezension](/de/power-local-llm/pixafind-review)',
          '[QMD: Rezension](/de/power-local-llm/qmd-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omni sur Mac : code Apache, modèles non commerciaux',
    seoTitle: 'Omni sur Mac : code Apache, modèles non commerciaux',
    intro: '[Omni](https://hanxiao.io/omni/) est une application Mac gratuite et open source qui retrouve les fichiers d’après leur contenu : documents, code, photos, enregistrements et vidéos. La version v0.24.3 est sortie le 25 décembre 2026. Cette présentation repose sur le site officiel, son aide et le [dépôt GitHub](https://github.com/hanxiao/omni-macos) ; PromptQuorum n’a ni installé ni testé Omni.',
    metaDescription: 'Omni cherche sur votre Mac par le sens avec des modèles locaux. Code sous Apache 2.0, poids des modèles non commerciaux. Prérequis et limites.',
    twitterDescription: 'Omni : recherche Mac gratuite par le sens. Code sous Apache 2.0, poids des modèles réservés à l’usage non commercial.',
    audience: 'Les utilisateurs de Mac qui veulent chercher leurs fichiers par le sens et connaître d’abord les prérequis, les téléchargements et la licence.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni présentation',
    targetKeywords: [
      'omni recherche mac',
      'omni macos avis',
      'rechercher sur mac par le sens',
      'omni-macos',
      'recherche de fichiers locale mac',
      'alternative spotlight ia locale',
    ],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omni est une application Mac gratuite qui cherche dans vos fichiers par le sens, avec des modèles exécutés sur votre Mac.** **Le code est sous Apache 2.0, mais les poids des modèles sont sous CC BY-NC 4.0, soit un usage non commercial.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on utiliser Omni au travail ?',
        answer: 'Vérifiez d’abord la licence des modèles. Selon la page d’aide, le code est sous Apache 2.0 et les poids sous CC BY-NC 4.0, pour un usage non commercial.',
        bullets: [
          'Apple Silicon (M1 ou plus récent) avec macOS 14 ou plus récent.',
          'Au premier lancement, un modèle de recherche de 1,9 Go ou 3,1 Go est téléchargé.',
          'Sans compte ni statistiques d’usage, selon le projet.',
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
        label: 'Avant d’installer Omni',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Omni ?',
        anchor: 'what-is-omni',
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
        label: 'Ce que décrivent les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Omni est une application macOS native qui indexe vos dossiers et votre photothèque et retrouve un fichier à partir d’une description, dans toute langue selon le projet.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez ce que vous cherchez, et Omni indique la page, la ligne, la diapositive ou l’instant concerné.',
          },
        ],
        items: [
          'Suivi : la version v0.24.3 date du 25 décembre 2026, aucune alerte de projet à l’abandon.',
          'Plateforme : Mac Apple Silicon uniquement.',
          'Agents : accès au même index en ligne de commande, MCP et HTTP.',
          'Prix : gratuit.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette page repose sur le site, l’aide, le README et les versions publiées. PromptQuorum n’a lancé aucune recherche ni rien mesuré.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Omni',
        content: '**Trois points à vérifier : la licence des modèles, la taille des téléchargements et ce qu’Omni peut enregistrer.**',
        items: [
          'Licence : des poids non commerciaux comptent si vous prévoyez un usage rémunéré ; en cas de doute, interrogez le détenteur des droits.',
          'Téléchargements : le modèle de recherche est obligatoire ; le modèle OCR (4,5 Go) et le modèle de décision (16,1 Go, avec 32 Go de mémoire) sont facultatifs.',
          'Fonctions sensibles : l’historique d’écran et du presse-papiers est à activer et conserve 30 jours par défaut, selon le README.',
          'Agents : selon le projet, ce qu’un agent cloud lit via Omni part vers son propre service.',
          'Alternatives : [DigUp](/fr/power-local-llm/digup-review) existe aussi sous Windows et Linux ; [QMD](/fr/power-local-llm/qmd-review) vise les notes et documents en ligne de commande.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Omni.',
      },
      overview: {
        id: 'what-is-omni',
        title: 'Qu’est-ce que Omni ?',
        content: [
          '**Omni indexe les fichiers de votre Mac et les classe selon leur proximité avec votre requête.** L’application est publiée sur [GitHub](https://github.com/hanxiao/omni-macos) sous le compte de Han Xiao, qui renvoie vers un article d’atelier NeurIPS 2026.',
          'Les résultats textuels indiquent la page, la ligne, la diapositive ou les cellules concernées, et l’ouverture y conduit directement.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: ['**Omni se télécharge gratuitement sur le site du projet ou via Homebrew.**'],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'DMG',
            'Comment l’obtenir': '[Télécharger pour Mac](https://hanxiao.io/omni/) ou depuis les [Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew install omni`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page de politique distincte trouvée ; le site détaille les accès réseau',
          },
        ],
        note: 'Selon le projet, l’image disque est signée et notariée et l’application se met à jour seule.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: ['**Omni exige un Mac Apple Silicon.**'],
        columns: ['Élément', 'Ce qu’indiquent les sources'],
        rows: [
          {
            'Élément': 'Mac',
            'Ce qu’indiquent les sources': 'Apple Silicon, M1 ou plus récent',
          },
          {
            'Élément': 'macOS',
            'Ce qu’indiquent les sources': '14 ou plus récent',
          },
          {
            'Élément': 'Modèle de recherche',
            'Ce qu’indiquent les sources': 'Nano 1,9 Go ou Small 3,1 Go, téléchargé au premier lancement',
          },
          {
            'Élément': 'Modèles facultatifs',
            'Ce qu’indiquent les sources': 'OCR 4,5 Go ; décision 16,1 Go avec au moins 32 Go de mémoire',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrivent les sources',
        items: [
          '**Types de fichiers.** Texte, code, PDF, fichiers Office et iWork, images, audio, vidéo et photothèque Apple.',
          '**Recherche par fichier.** Déposez une image ou un document dans le champ pour trouver des contenus proches.',
          '**OCR.** Les pages numérisées peuvent devenir du Markdown sur l’appareil.',
          '**Macs liés.** Deux Mac s’appairent avec un code et une seule recherche couvre les deux.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, l’encodage, l’OCR, l’indexation et la recherche s’exécutent sur le Mac, et l’index est stocké dans `~/Library/Application Support/Omni`.** Le réseau sert au téléchargement des modèles, à une vérification quotidienne des mises à jour, aux Macs liés et, seulement si vous l’activez, au partage de mesures de performance. PromptQuorum n’a pas inspecté le trafic réseau.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse de recherche.** Les mesures du site sont celles du projet et n’ont pas été reproduites.',
          '**Fonctionnement hors ligne.** La recherche sans réseau n’a pas été testée ici.',
          '**Portée juridique de la licence** pour votre usage : à vérifier dans les conditions ou auprès d’un juriste.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Utilisateurs de Mac aux fichiers variés** qui veulent tout chercher au même endroit.',
          '**Utilisateurs d’agents** qui veulent une recherche locale derrière MCP ou la ligne de commande.',
          '**Usage privé et non commercial**, compte tenu de la licence.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[DigUp](/fr/power-local-llm/digup-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Recherche de fichiers par description, aussi sous Windows et Linux',
          },
          {
            Application: '[Pixafind](/fr/power-local-llm/pixafind-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Freemium / code fermé',
            'Différence principale': 'Application propriétaire avec offre gratuite et payante',
          },
          {
            Application: '[QMD](/fr/power-local-llm/qmd-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Recherche en ligne de commande pour Markdown et documents, avec serveur MCP',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes sur la page de chaque application ; aucune n’a été testée face à Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Omni remplace-t-il Spotlight ?',
            a: 'Le projet les présente comme complémentaires : Spotlight pour les noms et les mots exacts, Omni pour le sens.',
          },
          {
            q: 'Omni fonctionne-t-il sur les Mac Intel ?',
            a: 'Aucune prise en charge Intel n’est indiquée ; Apple Silicon est requis.',
          },
          {
            q: 'Comment supprimer Omni ?',
            a: 'Quittez-le, placez l’application à la corbeille et supprimez `~/Library/Application Support/Omni`, qui contient modèles, index et caches.',
          },
          {
            q: 'Un assistant peut-il utiliser l’index ?',
            a: 'Oui, par la commande `omni`, MCP ou une API HTTP locale activée dans les réglages.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Omni est une solution gratuite et activement publiée pour chercher sur un Mac par le sens, sans envoyer l’index à un service d’après son auteur. Elle convient aux Mac Apple Silicon disposant de quelques gigaoctets pour les modèles. Le point à trancher avant de s’y fier est la licence non commerciale des modèles ; sous Windows ou Linux, voyez les alternatives ci-dessus.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel: hanxiao.io/omni](https://hanxiao.io/omni/) — consulté le 25 décembre 2026.',
          '[Documentation: Omni Help](https://hanxiao.io/omni/help/) — consulté le 25 décembre 2026.',
          '[README et documentation: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — consulté le 25 décembre 2026.',
          '[Page des versions: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[DigUp: présentation](/fr/power-local-llm/digup-review)',
          '[Pixafind: présentation](/fr/power-local-llm/pixafind-review)',
          '[QMD: présentation](/fr/power-local-llm/qmd-review)',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Omni para Mac: código Apache, modelos no comerciales',
    seoTitle: 'Omni para Mac: código Apache, modelos no comerciales',
    intro: '[Omni](https://hanxiao.io/omni/) es una aplicación gratuita y de código abierto para Mac que encuentra archivos por lo que contienen: documentos, código, fotos, grabaciones y vídeos. La versión v0.24.3 salió el 25 de diciembre de 2026. Este análisis se basa en el sitio oficial, su ayuda y el [repositorio de GitHub](https://github.com/hanxiao/omni-macos); PromptQuorum no ha instalado ni probado Omni.',
    metaDescription: 'Omni busca en tu Mac por significado con modelos locales. El código es Apache 2.0 y los pesos de los modelos son no comerciales. Requisitos.',
    twitterDescription: 'Omni: búsqueda gratuita por significado en Mac. Código Apache 2.0; pesos de los modelos solo para uso no comercial.',
    audience: 'Usuarios de Mac que quieren buscar sus archivos por significado y conocer antes los requisitos, las descargas y la licencia.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni análisis',
    targetKeywords: [
      'omni buscador mac',
      'omni macos análisis',
      'buscar en mac por significado',
      'omni-macos',
      'búsqueda local de archivos mac',
      'alternativa a spotlight ia local',
    ],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omni es una aplicación gratuita para Mac que busca en tus archivos por significado, con modelos que se ejecutan en tu Mac.** **El código es Apache 2.0, pero los pesos de los modelos están bajo CC BY-NC 4.0, para uso no comercial.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedes usar Omni en el trabajo?',
        answer: 'Revisa primero la licencia de los modelos. Según la ayuda, el código es Apache 2.0 y los pesos están bajo CC BY-NC 4.0, para uso no comercial.',
        bullets: [
          'Apple Silicon (M1 o posterior) con macOS 14 o posterior.',
          'En el primer arranque se descarga un modelo de búsqueda de 1.9 GB o 3.1 GB.',
          'Sin cuenta ni analíticas, según el proyecto.',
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
        label: 'Antes de instalar Omni',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Omni?',
        anchor: 'what-is-omni',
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
        label: 'Lo que describen las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Omni es una aplicación nativa de macOS que indexa tus carpetas y tu fototeca y encuentra archivos a partir de una descripción, en cualquier idioma según el proyecto.',
          },
          {
            type: 'plain-terms',
            text: 'Describes lo que buscas y Omni señala la página, la línea, la diapositiva o el momento donde aparece.',
          },
        ],
        items: [
          'Mantenimiento: la versión v0.24.3 es del 25 de diciembre de 2026, así que no hay aviso de proyecto abandonado.',
          'Plataforma: solo Mac con Apple Silicon.',
          'Agentes: acceso al mismo índice por línea de comandos, MCP y HTTP.',
          'Precio: gratis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en el sitio, la ayuda, el README y las versiones. PromptQuorum no ha hecho búsquedas ni mediciones.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Omni',
        content: '**Tres cosas que revisar: la licencia de los modelos, el tamaño de las descargas y lo que permites que Omni registre.**',
        items: [
          'Licencia: los pesos no comerciales importan si piensas usar Omni en trabajo remunerado; ante la duda, consulta al titular de los derechos.',
          'Descargas: el modelo de búsqueda es obligatorio; el de OCR (4.5 GB) y el de decisión (16.1 GB, con 32 GB de memoria) son opcionales.',
          'Funciones sensibles: el historial de capturas y del portapapeles es opcional y conserva 30 días por defecto, según el README.',
          'Agentes: según el proyecto, lo que un agente en la nube lee a través de Omni va a su propio servicio.',
          'Alternativas: [DigUp](/es/power-local-llm/digup-review) también funciona en Windows y Linux; [QMD](/es/power-local-llm/qmd-review) sirve para notas y documentos en la terminal.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Omni.',
      },
      overview: {
        id: 'what-is-omni',
        title: '¿Qué es Omni?',
        content: [
          '**Omni indexa los archivos de tu Mac y los ordena según su cercanía a lo que escribes.** Se publica en [GitHub](https://github.com/hanxiao/omni-macos) en la cuenta de Han Xiao, que enlaza un artículo de un taller de NeurIPS 2026.',
          'Los resultados de texto indican la página, línea, diapositiva o celdas que coinciden, y al abrirlos te llevan allí.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: ['**Omni se descarga gratis desde el sitio del proyecto o con Homebrew.**'],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'DMG',
            'Cómo obtenerlo': '[Descargar para Mac](https://hanxiao.io/omni/) o desde [Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            'Opción': 'Homebrew',
            'Cómo obtenerlo': '`brew install omni`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'No hallamos una política aparte; el sitio enumera los usos de la red',
          },
        ],
        note: 'Según el proyecto, la imagen de disco está firmada y notarizada y la aplicación se actualiza sola.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: ['**Omni necesita un Mac con Apple Silicon.**'],
        columns: ['Elemento', 'Lo que dicen las fuentes'],
        rows: [
          {
            Elemento: 'Mac',
            'Lo que dicen las fuentes': 'Apple Silicon, M1 o posterior',
          },
          {
            Elemento: 'macOS',
            'Lo que dicen las fuentes': '14 o posterior',
          },
          {
            Elemento: 'Modelo de búsqueda',
            'Lo que dicen las fuentes': 'Nano 1.9 GB o Small 3.1 GB, se descarga al primer arranque',
          },
          {
            Elemento: 'Modelos opcionales',
            'Lo que dicen las fuentes': 'OCR 4.5 GB; decisión 16.1 GB con 32 GB de memoria o más',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que describen las fuentes',
        items: [
          '**Tipos de archivo.** Texto, código, PDF, archivos de Office e iWork, imágenes, audio, vídeo y la fototeca de Apple.',
          '**Buscar con un archivo.** Arrastra una imagen o un documento al campo para hallar material parecido.',
          '**OCR.** Las páginas escaneadas pueden convertirse en Markdown en el equipo.',
          '**Macs enlazados.** Dos Mac se emparejan con un código y una búsqueda cubre ambos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, la generación de vectores, el OCR, la indexación y la búsqueda se ejecutan en el Mac, y el índice se guarda en `~/Library/Application Support/Omni`.** La red se usa para descargar modelos, comprobar actualizaciones a diario, los Macs enlazados y, solo si lo activas, compartir resultados de rendimiento. PromptQuorum no ha inspeccionado el tráfico.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de búsqueda.** Las cifras del sitio son del propio proyecto y no las reproducimos.',
          '**Funcionamiento sin conexión.** No se probó aquí que la búsqueda funcione sin red.',
          '**Efecto legal de la licencia** para tu caso; consulta las condiciones o a un abogado.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac con muchos archivos variados** que quieren buscar fotos, grabaciones y documentos en un solo lugar.',
          '**Usuarios de agentes** que quieren una búsqueda local detrás de MCP o la terminal.',
          '**Uso privado y no comercial**, dada la licencia.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'Plataformas', 'Precio / licencia', 'Diferencia principal'],
        rows: [
          {
            'Aplicación': '[DigUp](/es/power-local-llm/digup-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Búsqueda de archivos por descripción, también en Windows y Linux',
          },
          {
            'Aplicación': '[Pixafind](/es/power-local-llm/pixafind-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia principal': 'Aplicación propietaria con nivel gratuito y de pago',
          },
          {
            'Aplicación': '[QMD](/es/power-local-llm/qmd-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Búsqueda en terminal para Markdown y documentos con servidor MCP',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada aplicación; ninguna se probó frente a Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Omni sustituye a Spotlight?',
            a: 'El proyecto los presenta como complementarios: Spotlight para nombres y palabras exactas, Omni para el significado.',
          },
          {
            q: '¿Funciona en Mac con Intel?',
            a: 'No se indica soporte para Intel; se requiere Apple Silicon.',
          },
          {
            q: '¿Cómo desinstalo Omni?',
            a: 'Ciérralo, mueve la aplicación a la papelera y borra `~/Library/Application Support/Omni`, donde están modelos, índice y cachés.',
          },
          {
            q: '¿Puede un asistente usar el índice?',
            a: 'Sí, con el comando `omni`, MCP o una API HTTP local que activas en Ajustes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Omni es una opción gratuita y con versiones recientes para buscar en un Mac por significado sin enviar el índice a un servicio, según su autor. Encaja con quienes tienen Apple Silicon y varios gigabytes libres para modelos. Antes de depender de él, resuelve la licencia no comercial de los modelos; para Windows o Linux, mira las alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web oficial: hanxiao.io/omni](https://hanxiao.io/omni/) — consultado el 25 de diciembre de 2026.',
          '[Documentación: Omni Help](https://hanxiao.io/omni/help/) — consultado el 25 de diciembre de 2026.',
          '[README y documentación: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — consultado el 25 de diciembre de 2026.',
          '[Página de versiones: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[DigUp: análisis](/es/power-local-llm/digup-review)',
          '[Pixafind: análisis](/es/power-local-llm/pixafind-review)',
          '[QMD: análisis](/es/power-local-llm/qmd-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omni para Mac: código Apache, modelos não comerciais',
    seoTitle: 'Omni para Mac: código Apache, modelos não comerciais',
    intro: 'O [Omni](https://hanxiao.io/omni/) é um aplicativo gratuito e de código aberto para Mac que encontra arquivos pelo conteúdo: documentos, código, fotos, gravações e vídeos. A versão v0.24.3 saiu em 25 de dezembro de 2026. Esta análise se baseia no site oficial, na ajuda e no [repositório no GitHub](https://github.com/hanxiao/omni-macos); o PromptQuorum não instalou nem testou o Omni.',
    metaDescription: 'O Omni busca no seu Mac por significado com modelos locais. O código é Apache 2.0 e os pesos dos modelos são não comerciais. Requisitos e limites.',
    twitterDescription: 'Omni: busca gratuita por significado no Mac. Código Apache 2.0; pesos dos modelos só para uso não comercial.',
    audience: 'Usuários de Mac que querem buscar arquivos pelo significado e saber antes os requisitos, os downloads e a licença.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni análise',
    targetKeywords: [
      'omni busca mac',
      'omni macos análise',
      'buscar no mac por significado',
      'omni-macos',
      'busca local de arquivos mac',
      'alternativa ao spotlight ia local',
    ],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**O Omni é um aplicativo gratuito para Mac que busca nos seus arquivos pelo significado, com modelos que rodam no seu Mac.** **O código é Apache 2.0, mas os pesos dos modelos estão sob CC BY-NC 4.0, para uso não comercial.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para usar o Omni no trabalho?',
        answer: 'Confira antes a licença dos modelos. Segundo a ajuda, o código é Apache 2.0 e os pesos estão sob CC BY-NC 4.0, para uso não comercial.',
        bullets: [
          'Apple Silicon (M1 ou mais novo) com macOS 14 ou mais novo.',
          'Na primeira execução é baixado um modelo de busca de 1.9 GB ou 3.1 GB.',
          'Sem conta e sem análise de uso, segundo o projeto.',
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
        label: 'Antes de instalar o Omni',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Omni?',
        anchor: 'what-is-omni',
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
        label: 'O que as fontes descrevem',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Omni é um aplicativo nativo do macOS que indexa pastas e a fototeca e encontra arquivos a partir de uma descrição, em qualquer idioma segundo o projeto.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve o que procura e o Omni aponta a página, a linha, o slide ou o momento em que aparece.',
          },
        ],
        items: [
          'Manutenção: a versão v0.24.3 é de 25 de dezembro de 2026, sem alerta de projeto parado.',
          'Plataforma: apenas Macs com Apple Silicon.',
          'Agentes: acesso ao mesmo índice por linha de comando, MCP e HTTP.',
          'Preço: gratuito.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A base são o site, a ajuda, o README e as versões. O PromptQuorum não fez buscas nem medições.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Omni',
        content: '**Três pontos para conferir: a licença dos modelos, o tamanho dos downloads e o que você deixa o Omni registrar.**',
        items: [
          'Licença: os pesos não comerciais importam se você pretende usar o Omni em trabalho pago; na dúvida, consulte o titular dos direitos.',
          'Downloads: o modelo de busca é obrigatório; o de OCR (4.5 GB) e o de decisão (16.1 GB, com 32 GB de memória) são opcionais.',
          'Recursos sensíveis: o histórico de telas e da área de transferência é opcional e guarda 30 dias por padrão, segundo o README.',
          'Agentes: segundo o projeto, o que um agente na nuvem lê pelo Omni vai para o serviço dele.',
          'Alternativas: o [DigUp](/pt/power-local-llm/digup-review) também roda em Windows e Linux; o [QMD](/pt/power-local-llm/qmd-review) atende notas e documentos no terminal.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Omni.',
      },
      overview: {
        id: 'what-is-omni',
        title: 'O que é o Omni?',
        content: [
          '**O Omni indexa os arquivos do Mac e os ordena pela proximidade com o que você digitou.** Ele é publicado no [GitHub](https://github.com/hanxiao/omni-macos) na conta de Han Xiao, que indica um artigo de workshop do NeurIPS 2026.',
          'Resultados de texto mostram a página, linha, slide ou células correspondentes, e abrir o resultado leva até lá.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**O Omni é baixado de graça no site do projeto ou pelo Homebrew.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'DMG',
            'Como obter': '[Baixar para Mac](https://hanxiao.io/omni/) ou pelas [Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew install omni`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Não achamos uma política separada; o site lista os usos da rede',
          },
        ],
        note: 'Segundo o projeto, a imagem de disco é assinada e autenticada pela Apple, e o app se atualiza sozinho.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: ['**O Omni exige um Mac com Apple Silicon.**'],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'Mac',
            'O que dizem as fontes': 'Apple Silicon, M1 ou mais novo',
          },
          {
            Item: 'macOS',
            'O que dizem as fontes': '14 ou mais novo',
          },
          {
            Item: 'Modelo de busca',
            'O que dizem as fontes': 'Nano 1.9 GB ou Small 3.1 GB, baixado na primeira execução',
          },
          {
            Item: 'Modelos opcionais',
            'O que dizem as fontes': 'OCR 4.5 GB; decisão 16.1 GB com 32 GB de memória ou mais',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que as fontes descrevem',
        items: [
          '**Tipos de arquivo.** Texto, código, PDF, arquivos do Office e iWork, imagens, áudio, vídeo e a fototeca da Apple.',
          '**Busca por arquivo.** Solte uma imagem ou documento no campo para achar material parecido.',
          '**OCR.** Páginas digitalizadas podem virar Markdown no próprio aparelho.',
          '**Macs vinculados.** Dois Macs são pareados com um código e uma busca cobre os dois.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, a geração de vetores, o OCR, a indexação e a busca rodam no Mac, e o índice fica em `~/Library/Application Support/Omni`.** A rede é usada para baixar modelos, checar atualizações diariamente, para Macs vinculados e, só se você ativar, para compartilhar resultados de desempenho. O PromptQuorum não inspecionou o tráfego.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade da busca.** Os números do site são do próprio projeto e não foram reproduzidos.',
          '**Uso sem internet.** Não testamos se a busca funciona com a rede desligada.',
          '**Efeito jurídico da licença** no seu caso; consulte os termos ou um advogado.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem usa Mac com muitos arquivos variados** e quer buscar fotos, gravações e documentos num só lugar.',
          '**Usuários de agentes** que querem uma busca local atrás de MCP ou do terminal.',
          '**Uso pessoal e não comercial**, dada a licença.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            Aplicativo: '[DigUp](/pt/power-local-llm/digup-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Busca de arquivos por descrição, também em Windows e Linux',
          },
          {
            Aplicativo: '[Pixafind](/pt/power-local-llm/pixafind-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Freemium / código fechado',
            'Principal diferença': 'Aplicativo proprietário com plano grátis e pago',
          },
          {
            Aplicativo: '[QMD](/pt/power-local-llm/qmd-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Busca no terminal para Markdown e documentos com servidor MCP',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada aplicativo; nenhum deles foi testado contra o Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Omni substitui o Spotlight?',
            a: 'O projeto os descreve como complementares: Spotlight para nomes e palavras exatas, Omni para o significado.',
          },
          {
            q: 'Roda em Mac com Intel?',
            a: 'Não há suporte a Intel indicado; é preciso Apple Silicon.',
          },
          {
            q: 'Como remover o Omni?',
            a: 'Feche, mova o app para o Lixo e apague `~/Library/Application Support/Omni`, onde ficam modelos, índice e caches.',
          },
          {
            q: 'Um assistente pode usar o índice?',
            a: 'Sim, pelo comando `omni`, por MCP ou por uma API HTTP local ativada nos Ajustes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Omni é uma opção gratuita e com lançamentos recentes para buscar no Mac pelo significado sem enviar o índice a um serviço, segundo o autor. Serve a quem tem Apple Silicon e alguns gigabytes livres para os modelos. Antes de depender dele, resolva a licença não comercial dos modelos; em Windows ou Linux, veja as alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial: hanxiao.io/omni](https://hanxiao.io/omni/) — consultado em 25 de dezembro de 2026.',
          '[Documentação: Omni Help](https://hanxiao.io/omni/help/) — consultado em 25 de dezembro de 2026.',
          '[README e documentação: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — consultado em 25 de dezembro de 2026.',
          '[Página de versões: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[DigUp: análise](/pt/power-local-llm/digup-review)',
          '[Pixafind: análise](/pt/power-local-llm/pixafind-review)',
          '[QMD: análise](/pt/power-local-llm/qmd-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omni（Mac）：モデルの重みは非商用ライセンス',
    seoTitle: 'Omni（Mac）：モデルの重みは非商用ライセンス',
    intro: '[Omni](https://hanxiao.io/omni/)は、文書、コード、写真、録音、動画を中身で探せる無料のオープンソースMacアプリです。バージョンv0.24.3は2026年12月25日に公開されました。このレビューは公式サイト、ヘルプ、[GitHubリポジトリ](https://github.com/hanxiao/omni-macos)に基づきます。PromptQuorumはOmniをインストールもテストもしていません。',
    metaDescription: 'Omniは端末内のモデルでMacを意味検索するアプリです。コードはApache 2.0ですが、モデルの重みは非商用ライセンスです。動作要件、ダウンロード容量、注意点を解説します。',
    twitterDescription: 'Omni：意味で探せる無料のMac検索。コードはApache 2.0、モデルの重みは非商用。',
    audience: '自分のファイルを意味で検索したいMacユーザーで、要件、ダウンロード、ライセンスを先に知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni レビュー',
    targetKeywords: ['omni mac 検索', 'omni macos レビュー', 'mac 意味検索', 'omni-macos', 'ローカル ファイル検索 mac', 'spotlight 代替 ローカルai'],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omniは、Mac上で動くモデルを使って自分のファイルを意味で検索する無料アプリです。** **アプリのコードはApache 2.0ですが、モデルの重みはCC BY-NC 4.0で、非商用利用が対象です。**',
    quickAnswerTop: {
      ja: {
        question: '仕事でOmniを使えますか？',
        answer: 'まずモデルのライセンスを確認してください。ヘルプによると、コードはApache 2.0、モデルの重みは非商用向けのCC BY-NC 4.0です。',
        bullets: [
          'Apple Silicon（M1以降）とmacOS 14以降が必要です。',
          '初回起動時に1.9 GBか3.1 GBの検索モデルを取得します。',
          'プロジェクトによると、アカウントも利用解析もありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'かんたんな回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Omniを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Omniとは',
        anchor: 'what-is-omni',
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
        label: '情報源が説明している内容',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Omniは、フォルダと写真ライブラリを索引化し、説明文からファイルを探せるmacOSネイティブアプリです。開発元によると言語は問いません。',
          },
          {
            type: 'plain-terms',
            text: '探したい内容を説明すると、該当するページ、行、スライド、時点を示します。',
          },
        ],
        items: [
          '開発状況：v0.24.3は2026年12月25日公開で、放置プロジェクトの警告はありません。',
          '対応：Apple SiliconのMacのみ。',
          'エージェント：コマンドライン、MCP、HTTPで同じ索引を使えます。',
          '価格：無料。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、ヘルプ、README、リリースに基づきます。PromptQuorumは検索も計測も行っていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Omniを入れる前に',
        content: '**事前に確認したいのは、モデルのライセンス、ダウンロード容量、記録を許可する範囲の3点です。**',
        items: [
          'ライセンス：有償の仕事で使う場合、非商用の重みが問題になります。不明なときは権利者に確認してください。',
          'ダウンロード：検索モデルは必須。OCRモデル（4.5 GB）と判定モデル（16.1 GB、メモリ32 GB以上）は任意です。',
          '注意が必要な機能：画面とクリップボードの履歴は任意で、READMEによると標準で30日分を保持します。',
          'エージェント：クラウドのエージェントがOmni経由で読んだ内容は、そのサービスに送られるとされています。',
          '代替：[DigUp](/ja/power-local-llm/digup-review)はWindowsとLinuxにも対応し、[QMD](/ja/power-local-llm/qmd-review)はコマンドラインでメモや文書を検索します。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはOmniをインストールしておらず、テストもしていません。',
      },
      overview: {
        id: 'what-is-omni',
        title: 'Omniとは',
        content: [
          '**OmniはMac内のファイルを索引化し、入力内容に近い順に並べます。** [GitHub](https://github.com/hanxiao/omni-macos)ではHan Xiao氏のアカウントで公開され、NeurIPS 2026ワークショップの論文が案内されています。',
          'テキストの検索結果にはページ、行、スライド、セル範囲が示され、開くとその場所に移動します。日本語の説明でも検索できると案内されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**Omniはプロジェクトのサイトか Homebrew から無料で入手できます。**'],
        columns: ['項目', '入手先・方法'],
        rows: [
          {
            '項目': 'DMG',
            '入手先・方法': '[Mac版をダウンロード](https://hanxiao.io/omni/)または[Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            '項目': 'Homebrew',
            '入手先・方法': '`brew install omni`',
          },
          {
            '項目': '公式サイト',
            '入手先・方法': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            '項目': 'ソースコード',
            '入手先・方法': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            '項目': 'プライバシー',
            '入手先・方法': '独立したポリシーは見当たらず、サイトに通信内容の一覧があります',
          },
        ],
        note: 'プロジェクトによると、ディスクイメージは署名・公証済みで、アプリは自動更新します。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        itemHeadings: true,
        content: ['**OmniにはApple SiliconのMacが必要です。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記載': 'Apple Silicon（M1以降）',
          },
          {
            '項目': 'macOS',
            '情報源の記載': '14以降',
          },
          {
            '項目': '検索モデル',
            '情報源の記載': 'Nano 1.9 GBまたはSmall 3.1 GB、初回起動時に取得',
          },
          {
            '項目': '任意のモデル',
            '情報源の記載': 'OCR 4.5 GB、判定16.1 GB（メモリ32 GB以上）',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源が説明している内容',
        items: [
          '**対応ファイル。** テキスト、コード、PDF、OfficeとiWork、画像、音声、動画、写真ライブラリ。',
          '**ファイルで検索。** 画像や文書を検索欄にドロップすると似たものを探せます。',
          '**OCR。** スキャンしたページを端末内でMarkdownに変換できます。',
          '**Mac連携。** 2台のMacをコードでペアリングし、1回の検索で両方を対象にできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、埋め込み、OCR、索引化、検索はMac上で実行され、索引は`~/Library/Application Support/Omni`に保存されます。** 通信はモデルの取得、1日1回の更新確認、Mac連携、そして有効にした場合のみベンチマーク結果の共有に使われます。PromptQuorumは通信内容を調べていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**検索の精度と速度。** サイトの計測値はプロジェクト自身のもので、再現していません。',
          '**オフライン動作。** ネットワークを切った状態での検索は確認していません。',
          '**ライセンスの法的な扱い。** 利用条件や専門家に確認してください。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**形式の違うファイルが多いMacユーザー**で、写真、録音、文書をまとめて探したい人。',
          '**エージェント利用者**で、MCPやコマンドラインから使えるローカル検索がほしい人。',
          'ライセンスを踏まえると、**個人の非商用利用**に向きます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[DigUp](/ja/power-local-llm/digup-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '説明文でのファイル検索。WindowsとLinuxにも対応',
          },
          {
            'アプリ': '[Pixafind](/ja/power-local-llm/pixafind-review)',
            '対応環境': 'Windows, Mac, Linux',
            '価格 / ライセンス': '一部無料 / 非公開ソース',
            '主な違い': '無料と有料のプランがあるクローズドソースの検索アプリ',
          },
          {
            'アプリ': '[QMD](/ja/power-local-llm/qmd-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'Markdownや文書向けのコマンドライン検索。MCPサーバー付き',
          },
        ],
        note: '価格、ライセンス、対応環境は各アプリのページで確認してください。いずれもOmniと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Spotlightの代わりになりますか？',
            a: 'プロジェクトは併用を想定しています。名前や完全一致はSpotlight、意味の検索はOmniです。',
          },
          {
            q: 'Intel Macで動きますか？',
            a: 'Intel対応の記載はなく、Apple Siliconが必要です。',
          },
          {
            q: '削除方法は？',
            a: 'アプリを終了してゴミ箱に入れ、モデル・索引・キャッシュがある`~/Library/Application Support/Omni`を削除します。',
          },
          {
            q: 'アシスタントから索引を使えますか？',
            a: '`omni`コマンド、MCP、設定で有効にするローカルHTTP APIから使えます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Omniは、開発者の説明では索引をサービスに送らずにMacを意味で検索できる、更新が続いている無料アプリです。モデル用に数GBの空きがあるApple Siliconユーザーに向きます。使う前に非商用のモデルライセンスを確認してください。WindowsやLinuxなら上記の代替を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[公式サイト: hanxiao.io/omni](https://hanxiao.io/omni/) — 2026年12月25日確認.',
          '[ドキュメント: Omni Help](https://hanxiao.io/omni/help/) — 2026年12月25日確認.',
          '[READMEとドキュメント: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — 2026年12月25日確認.',
          '[リリースページ: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[DigUp: レビュー](/ja/power-local-llm/digup-review)',
          '[Pixafind: レビュー](/ja/power-local-llm/pixafind-review)',
          '[QMD: レビュー](/ja/power-local-llm/qmd-review)',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Omni Mac 搜索：模型权重仅限非商业用途使用',
    seoTitle: 'Omni Mac 搜索：模型权重仅限非商业用途使用',
    intro: '[Omni](https://hanxiao.io/omni/) 是一款免费开源的 Mac 应用，可按内容查找文件：文档、代码、照片、录音和视频。v0.24.3 版本发布于 2026年12月25日。本评测依据官方网站、帮助页面和 [GitHub 仓库](https://github.com/hanxiao/omni-macos)；PromptQuorum 未安装或测试过 Omni。',
    metaDescription: 'Omni 用本机模型按含义搜索 Mac 文件。应用代码采用 Apache 2.0，但模型权重为非商业许可。本文列出运行要求、下载体积、可选模型、隐私说明、使用限制与替代工具。',
    twitterDescription: 'Omni：免费的 Mac 语义搜索。代码为 Apache 2.0，模型权重仅限非商业用途。',
    audience: '想按含义搜索自己文件、并希望先了解要求、下载量和许可条款的 Mac 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni 评测',
    targetKeywords: ['omni mac 搜索', 'omni macos 评测', 'mac 语义搜索', 'omni-macos', '本地文件搜索 mac', 'spotlight 替代 本地ai'],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omni 是一款免费 Mac 应用，用在你 Mac 上运行的模型按含义搜索文件。** **应用代码采用 Apache 2.0，但模型权重为 CC BY-NC 4.0，适用于非商业用途。**',
    quickAnswerTop: {
      zh: {
        question: '工作中可以使用 Omni 吗？',
        answer: '请先确认模型许可。帮助页面称代码为 Apache 2.0，而模型权重为仅限非商业用途的 CC BY-NC 4.0。',
        bullets: [
          '需要 Apple Silicon（M1 及以上）和 macOS 14 或更高版本。',
          '首次启动会下载 1.9 GB 或 3.1 GB 的搜索模型。',
          '项目称无需账户，也不做使用分析。',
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
        label: '安装 Omni 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Omni 是什么？',
        anchor: 'what-is-omni',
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
        label: '资料中描述的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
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
        label: '延伸阅读',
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
            text: 'Omni 是原生 macOS 应用，为文件夹和照片图库建立索引，可用描述查找文件；项目称不限语言。',
          },
          {
            type: 'plain-terms',
            text: '描述你要找的内容，Omni 会指出它所在的页、行、幻灯片或时间点。',
          },
        ],
        items: [
          '维护情况：v0.24.3 发布于 2026年12月25日，因此没有停更警告。',
          '平台：仅支持 Apple Silicon Mac。',
          '智能体：可通过命令行、MCP 和 HTTP 使用同一索引。',
          '价格：免费。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据项目网站、帮助、README 和发布记录。PromptQuorum 未执行任何搜索或测量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Omni 之前',
        content: '**安装前请确认三点：模型许可、下载体积，以及允许 Omni 记录什么。**',
        items: [
          '许可：如果打算用于付费工作，非商业权重是个问题；有疑问请询问权利人。',
          '下载：搜索模型为必需；OCR 模型（4.5 GB）和决策模型（16.1 GB，需 32 GB 内存）为可选。',
          '敏感功能：屏幕和剪贴板历史需手动开启，README 称默认保留 30 天。',
          '智能体：项目称云端智能体通过 Omni 读取的内容会进入其自身服务。',
          '替代方案：[DigUp](/zh/power-local-llm/digup-review) 也支持 Windows 和 Linux；[QMD](/zh/power-local-llm/qmd-review) 用命令行搜索笔记和文档。',
        ],
        note: '资料读取于 2026年12月25日；PromptQuorum 未安装或测试过 Omni。',
      },
      overview: {
        id: 'what-is-omni',
        title: 'Omni 是什么？',
        content: [
          '**Omni 为 Mac 上的文件建立索引，并按与输入内容的接近程度排序。** 项目在 [GitHub](https://github.com/hanxiao/omni-macos) 上以 Han Xiao 的账户发布，并附有 NeurIPS 2026 研讨会论文链接。',
          '文本结果会标出匹配的页、行、幻灯片或单元格，打开即可跳转。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**Omni 可从项目网站或 Homebrew 免费获取。**'],
        columns: ['项目', '获取方法'],
        rows: [
          {
            '项目': 'DMG',
            '获取方法': '[下载 Mac 版](https://hanxiao.io/omni/)，或从 [Releases](https://github.com/hanxiao/omni-macos/releases) 下载',
          },
          {
            '项目': 'Homebrew',
            '获取方法': '`brew install omni`',
          },
          {
            '项目': '官网',
            '获取方法': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            '项目': '隐私',
            '获取方法': '未找到单独的隐私政策页面；网站列出了联网用途',
          },
        ],
        note: '项目称磁盘映像已签名并公证，应用可自动更新。',
      },
      requirements: {
        id: 'requirements',
        title: '运行要求',
        itemHeadings: true,
        content: ['**Omni 需要 Apple Silicon Mac。**'],
        columns: ['项目', '资料说明'],
        rows: [
          {
            '项目': 'Mac',
            '资料说明': 'Apple Silicon，M1 及以上',
          },
          {
            '项目': 'macOS',
            '资料说明': '14 或更高版本',
          },
          {
            '项目': '搜索模型',
            '资料说明': 'Nano 1.9 GB 或 Small 3.1 GB，首次启动时下载',
          },
          {
            '项目': '可选模型',
            '资料说明': 'OCR 4.5 GB；决策模型 16.1 GB（需 32 GB 或更多内存）',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '资料中描述的功能',
        items: [
          '**文件类型。** 文本、代码、PDF、Office 与 iWork 文件、图片、音频、视频以及 Apple 照片图库。',
          '**以文件搜索。** 将图片或文档拖入搜索框即可查找相似内容。',
          '**OCR。** 扫描页面可在本机转换为 Markdown。',
          '**互联 Mac。** 两台 Mac 用代码配对后，一次搜索覆盖两台。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称向量生成、OCR、索引和搜索都在 Mac 上运行，索引保存在 `~/Library/Application Support/Omni`。** 网络用于下载模型、每日检查更新、互联 Mac，以及仅在你开启后分享基准结果。PromptQuorum 未检查网络流量。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**搜索质量与速度。** 网站上的基准数据来自项目自身，我们没有复现。',
          '**离线表现。** 未在此验证断网时能否搜索。',
          '**许可的法律影响。** 请以许可条款或专业意见为准。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**文件类型繁杂的 Mac 用户**，希望在一处搜索照片、录音和文档。',
          '**使用智能体的用户**，需要通过 MCP 或命令行调用本地搜索。',
          '考虑到许可，适合**个人非商业用途**。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '平台', '价格 / 许可', '主要区别'],
        rows: [
          {
            '应用': '[DigUp](/zh/power-local-llm/digup-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '按描述查找文件，也支持 Windows 和 Linux',
          },
          {
            '应用': '[Pixafind](/zh/power-local-llm/pixafind-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可': '免费增值 / 闭源',
            '主要区别': '闭源搜索应用，分免费和付费版',
          },
          {
            '应用': '[QMD](/zh/power-local-llm/qmd-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '面向 Markdown 和文档的命令行搜索，带 MCP 服务器',
          },
        ],
        note: '价格、许可和平台请以各应用页面为准；我们未将它们与 Omni 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Omni 能取代 Spotlight 吗？',
            a: '项目认为两者可并用：文件名和精确词用 Spotlight，按含义查找用 Omni。',
          },
          {
            q: '支持 Intel Mac 吗？',
            a: '未列出 Intel 支持，需要 Apple Silicon。',
          },
          {
            q: '如何卸载？',
            a: '退出应用，移到废纸篓，再删除存放模型、索引和缓存的 `~/Library/Application Support/Omni`。',
          },
          {
            q: '助手能使用索引吗？',
            a: '可以，通过 `omni` 命令、MCP 或在设置中开启的本地 HTTP API。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '按开发者的说法，Omni 是一款持续发布、免费、无需把索引发给任何服务即可按含义搜索 Mac 的应用。适合能为模型腾出数 GB 空间的 Apple Silicon 用户。依赖它之前请先弄清模型的非商业许可；Windows 或 Linux 用户可看上面的替代方案。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[官方网站: hanxiao.io/omni](https://hanxiao.io/omni/) — 2026年12月25日读取.',
          '[文档: Omni Help](https://hanxiao.io/omni/help/) — 2026年12月25日读取.',
          '[README 与文档: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — 2026年12月25日读取.',
          '[发布页面: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — 2026年12月25日读取.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[DigUp: 评测](/zh/power-local-llm/digup-review)',
          '[Pixafind: 评测](/zh/power-local-llm/pixafind-review)',
          '[QMD: 评测](/zh/power-local-llm/qmd-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omni على Mac: الكود Apache لكن النماذج غير تجارية',
    seoTitle: 'Omni على Mac: الكود Apache لكن النماذج غير تجارية',
    intro: '[Omni](https://hanxiao.io/omni/) تطبيق مجاني مفتوح المصدر لأجهزة Mac يعثر على الملفات بحسب محتواها: المستندات والشيفرة والصور والتسجيلات والفيديو. صدر الإصدار v0.24.3 في 25 ديسمبر 2026. تستند هذه المراجعة إلى الموقع الرسمي وصفحة المساعدة و[مستودع GitHub](https://github.com/hanxiao/omni-macos)؛ لم يثبّت PromptQuorum تطبيق Omni ولم يختبره.',
    metaDescription: 'يبحث Omni في جهاز Mac حسب المعنى بنماذج محلية. الكود برخصة Apache 2.0 وأوزان النماذج للاستخدام غير التجاري. المتطلبات والقيود.',
    twitterDescription: 'Omni: بحث مجاني حسب المعنى على Mac. الكود Apache 2.0 وأوزان النماذج للاستخدام غير التجاري.',
    audience: 'مستخدمو Mac الذين يريدون البحث في ملفاتهم حسب المعنى ومعرفة المتطلبات والتنزيلات والترخيص أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni مراجعة',
    targetKeywords: [
      'omni بحث mac',
      'مراجعة omni macos',
      'البحث في mac حسب المعنى',
      'omni-macos',
      'بحث محلي في الملفات mac',
      'بديل spotlight ذكاء اصطناعي محلي',
    ],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omni تطبيق Mac مجاني يبحث في ملفاتك حسب المعنى باستخدام نماذج تعمل على جهازك.** **كود التطبيق برخصة Apache 2.0، لكن أوزان النماذج برخصة CC BY-NC 4.0 للاستخدام غير التجاري.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن استخدام Omni في العمل؟',
        answer: 'تحقّق من ترخيص النماذج أولًا. وفق صفحة المساعدة، الكود برخصة Apache 2.0 وأوزان النماذج برخصة CC BY-NC 4.0 للاستخدام غير التجاري.',
        bullets: [
          'Apple Silicon (M1 أو أحدث) مع macOS 14 أو أحدث.',
          'يُنزَّل عند أول تشغيل نموذج بحث بحجم 1.9 GB أو 3.1 GB.',
          'بلا حساب ولا تحليلات استخدام، وفق المشروع.',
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
        label: 'قبل تثبيت Omni',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Omni؟',
        anchor: 'what-is-omni',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ما تصفه المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'لمن يصلح',
        anchor: 'who-should-use',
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
        label: 'الحكم',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Omni تطبيق macOS أصلي يفهرس مجلداتك ومكتبة الصور ويعثر على الملفات من وصف، بأي لغة بحسب المشروع.',
          },
          {
            type: 'plain-terms',
            text: 'تصف ما تبحث عنه فيشير Omni إلى الصفحة أو السطر أو الشريحة أو اللحظة التي يظهر فيها.',
          },
        ],
        items: [
          'الصيانة: صدر v0.24.3 في 25 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'المنصة: أجهزة Mac بمعالج Apple Silicon فقط.',
          'الوكلاء: وصول إلى الفهرس نفسه عبر سطر الأوامر وMCP وHTTP.',
          'السعر: مجاني.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند المراجعة إلى موقع المشروع وصفحة المساعدة وREADME والإصدارات. لم يُجرِ PromptQuorum أي بحث أو قياس.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Omni',
        content: '**ثلاثة أمور قبل التثبيت: ترخيص النماذج، وحجم التنزيل، وما تسمح لـ Omni بتسجيله.**',
        items: [
          'الترخيص: الأوزان غير التجارية مهمة إن كنت ستستخدم Omni في عمل مدفوع؛ استشر صاحب الحقوق عند الشك.',
          'التنزيلات: نموذج البحث إلزامي؛ نموذج OCR (4.5 GB) ونموذج القرار (16.1 GB ويحتاج 32 GB من الذاكرة) اختياريان.',
          'ميزات حساسة: سجل لقطات الشاشة والحافظة اختياري ويحتفظ بـ 30 يومًا افتراضيًا وفق README.',
          'الوكلاء: وفق المشروع، ما يقرؤه وكيل سحابي عبر Omni يذهب إلى خدمته الخاصة.',
          'البدائل: [DigUp](/ar/power-local-llm/digup-review) يعمل أيضًا على Windows وLinux، و[QMD](/ar/power-local-llm/qmd-review) للملاحظات والمستندات من سطر الأوامر.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum تطبيق Omni ولم يختبره.',
      },
      overview: {
        id: 'what-is-omni',
        title: 'ما هو Omni؟',
        content: [
          '**يفهرس Omni ملفات جهازك ويرتبها حسب قربها مما كتبت.** يُنشر على [GitHub](https://github.com/hanxiao/omni-macos) ضمن حساب Han Xiao الذي يشير إلى ورقة بحثية في ورشة NeurIPS 2026.',
          'تذكر نتائج النصوص الصفحة أو السطر أو الشريحة أو خلايا الجدول المطابقة، وفتح النتيجة ينقلك إليها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**يمكن تنزيل Omni مجانًا من موقع المشروع أو عبر Homebrew.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'DMG',
            'طريقة الحصول': '[تنزيل لأجهزة Mac](https://hanxiao.io/omni/) أو من [Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew install omni`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'لم نجد صفحة سياسة مستقلة؛ يعرض الموقع ما يستخدم الشبكة',
          },
        ],
        note: 'يقول المشروع إن ملف التثبيت موقّع ومعتمد من Apple وإن التطبيق يحدّث نفسه.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: ['**يحتاج Omni إلى جهاز Mac بمعالج Apple Silicon.**'],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'الجهاز',
            'ما تقوله المصادر': 'Apple Silicon بمعالج M1 أو أحدث',
          },
          {
            'البند': 'macOS',
            'ما تقوله المصادر': '14 أو أحدث',
          },
          {
            'البند': 'نموذج البحث',
            'ما تقوله المصادر': 'Nano بحجم 1.9 GB أو Small بحجم 3.1 GB، يُنزَّل عند أول تشغيل',
          },
          {
            'البند': 'نماذج اختيارية',
            'ما تقوله المصادر': 'OCR بحجم 4.5 GB؛ القرار 16.1 GB مع 32 GB ذاكرة أو أكثر',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما تصفه المصادر',
        items: [
          '**أنواع الملفات.** النصوص والشيفرة وPDF وملفات Office وiWork والصور والصوت والفيديو ومكتبة صور Apple.',
          '**البحث بملف.** أسقط صورة أو مستندًا في حقل البحث للعثور على ما يشبهه.',
          '**OCR.** تُحوَّل الصفحات الممسوحة ضوئيًا إلى Markdown على الجهاز.',
          '**ربط أجهزة Mac.** يُقرن جهازان برمز فيغطي بحث واحد كليهما.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق المشروع، يجري توليد المتجهات وOCR والفهرسة والبحث على جهاز Mac، ويُحفظ الفهرس في `~/Library/Application Support/Omni`.** تُستخدم الشبكة لتنزيل النماذج، وفحص يومي للتحديثات، وربط الأجهزة، ومشاركة نتائج الأداء إن فعّلتها فقط. لم يفحص PromptQuorum حركة الشبكة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة البحث وسرعته.** أرقام الأداء في الموقع من المشروع نفسه ولم نكررها.',
          '**العمل دون اتصال.** لم نختبر البحث مع إيقاف الشبكة.',
          '**الأثر القانوني للترخيص** على استخدامك؛ راجع الشروط أو مختصًا.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح',
        items: [
          '**مستخدمو Mac ذوو الملفات المتنوعة** الراغبون في بحث موحّد.',
          '**مستخدمو الوكلاء** الذين يريدون بحثًا محليًا عبر MCP أو سطر الأوامر.',
          '**الاستخدام الشخصي غير التجاري** نظرًا للترخيص.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[DigUp](/ar/power-local-llm/digup-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'بحث في الملفات بالوصف، ويعمل على Windows وLinux أيضًا',
          },
          {
            'التطبيق': '[Pixafind](/ar/power-local-llm/pixafind-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر',
            'الفرق الأساسي': 'تطبيق بحث مغلق المصدر بخطة مجانية وأخرى مدفوعة',
          },
          {
            'التطبيق': '[QMD](/ar/power-local-llm/qmd-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'بحث من سطر الأوامر في Markdown والمستندات مع خادم MCP',
          },
        ],
        note: 'تحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل Omni.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحل Omni محل Spotlight؟',
            a: 'يصفهما المشروع بأنهما متكاملان: Spotlight للأسماء والكلمات الدقيقة، وOmni للمعنى.',
          },
          {
            q: 'هل يعمل على أجهزة Intel؟',
            a: 'لا يُذكر دعم Intel؛ المطلوب Apple Silicon.',
          },
          {
            q: 'كيف أزيل Omni؟',
            a: 'أغلقه وانقل التطبيق إلى سلة المهملات واحذف `~/Library/Application Support/Omni` الذي يضم النماذج والفهرس والذاكرة المؤقتة.',
          },
          {
            q: 'هل يستطيع مساعد استخدام الفهرس؟',
            a: 'نعم، عبر الأمر `omni` أو MCP أو واجهة HTTP محلية تفعّلها من الإعدادات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Omni خيار مجاني يصدر بانتظام للبحث في Mac حسب المعنى دون إرسال الفهرس إلى خدمة، بحسب مطوّره. يناسب أصحاب Apple Silicon ممن لديهم عدة غيغابايتات للنماذج. قبل الاعتماد عليه احسم مسألة ترخيص النماذج غير التجاري؛ ولمستخدمي Windows أو Linux البدائل أعلاه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الموقع الرسمي: hanxiao.io/omni](https://hanxiao.io/omni/) — قُرئ في 25 ديسمبر 2026.',
          '[التوثيق: Omni Help](https://hanxiao.io/omni/help/) — قُرئ في 25 ديسمبر 2026.',
          '[ملف README والتوثيق: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — قُرئ في 25 ديسمبر 2026.',
          '[صفحة الإصدارات: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — قُرئ في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[DigUp: مراجعة](/ar/power-local-llm/digup-review)',
          '[Pixafind: مراجعة](/ar/power-local-llm/pixafind-review)',
          '[QMD: مراجعة](/ar/power-local-llm/qmd-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omni Mac 검색: 모델 가중치는 비상업 라이선스',
    seoTitle: 'Omni Mac 검색: 모델 가중치는 비상업 라이선스',
    intro: '[Omni](https://hanxiao.io/omni/)는 문서, 코드, 사진, 녹음, 동영상을 내용으로 찾는 무료 오픈소스 Mac 앱입니다. v0.24.3 버전은 2026년 12월 25일에 공개되었습니다. 이 리뷰는 공식 사이트, 도움말, [GitHub 저장소](https://github.com/hanxiao/omni-macos)를 바탕으로 했으며 PromptQuorum은 Omni를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Omni는 기기 내 모델로 Mac 파일을 의미 검색합니다. 앱 코드는 Apache 2.0이지만 모델 가중치는 비상업 라이선스입니다. 요구 사항, 다운로드 용량, 주의점을 정리했습니다.',
    twitterDescription: 'Omni: 의미로 찾는 무료 Mac 검색. 코드는 Apache 2.0, 모델 가중치는 비상업용입니다.',
    audience: '자신의 파일을 의미로 검색하려 하며 요구 사항, 다운로드, 라이선스를 먼저 알고 싶은 Mac 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omni 리뷰',
    targetKeywords: ['omni mac 검색', 'omni macos 리뷰', 'mac 의미 검색', 'omni-macos', '로컬 파일 검색 mac', 'spotlight 대안 로컬 ai'],
    current_models_mentioned: ['jina-embeddings-v5.1-omni-nano', 'jina-ocr-v1', 'jina-decision-v1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Neural Engine'],
    leadAnswerBlock: '**Omni는 Mac에서 실행되는 모델로 파일을 의미 기반으로 검색하는 무료 앱입니다.** **앱 코드는 Apache 2.0이지만 모델 가중치는 비상업적 이용을 위한 CC BY-NC 4.0입니다.**',
    quickAnswerTop: {
      ko: {
        question: '업무에 Omni를 써도 됩니까?',
        answer: '먼저 모델 라이선스를 확인하십시오. 도움말에 따르면 코드는 Apache 2.0, 모델 가중치는 비상업용 CC BY-NC 4.0입니다.',
        bullets: [
          'Apple Silicon(M1 이상)과 macOS 14 이상이 필요합니다.',
          '첫 실행 때 1.9 GB 또는 3.1 GB 검색 모델을 내려받습니다.',
          '프로젝트에 따르면 계정과 사용 분석이 없습니다.',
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
        label: 'Omni 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Omni란 무엇입니까',
        anchor: 'what-is-omni',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '자료에 설명된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Omni는 폴더와 사진 보관함을 색인하고 설명으로 파일을 찾는 macOS 네이티브 앱입니다. 프로젝트에 따르면 언어를 가리지 않습니다.',
          },
          {
            type: 'plain-terms',
            text: '찾는 내용을 설명하면 해당 페이지, 줄, 슬라이드, 시점을 알려 줍니다.',
          },
        ],
        items: [
          '유지 관리: v0.24.3이 2026년 12월 25일에 나와 방치 프로젝트 경고는 없습니다.',
          '플랫폼: Apple Silicon Mac만 지원합니다.',
          '에이전트: 명령줄, MCP, HTTP로 같은 색인을 사용합니다.',
          '가격: 무료입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 사이트, 도움말, README, 릴리스를 근거로 합니다. PromptQuorum은 검색이나 측정을 하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Omni 설치 전에 확인할 점',
        content: '**설치 전에 모델 라이선스, 다운로드 용량, 기록을 허용할 범위를 확인하십시오.**',
        items: [
          '라이선스: 유상 업무에 쓰려면 비상업 가중치가 문제가 됩니다. 불분명하면 권리자에게 문의하십시오.',
          '다운로드: 검색 모델은 필수이고 OCR 모델(4.5 GB)과 판정 모델(16.1 GB, 메모리 32 GB 필요)은 선택입니다.',
          '민감한 기능: 화면과 클립보드 기록은 선택 사항이며 README에 따르면 기본 30일 보관합니다.',
          '에이전트: 클라우드 에이전트가 Omni로 읽은 내용은 해당 서비스로 전달된다고 안내합니다.',
          '대안: [DigUp](/ko/power-local-llm/digup-review)은 Windows와 Linux도 지원하고, [QMD](/ko/power-local-llm/qmd-review)는 명령줄에서 노트와 문서를 검색합니다.',
        ],
        note: '2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 Omni를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-omni',
        title: 'Omni란 무엇입니까',
        content: [
          '**Omni는 Mac의 파일을 색인하고 입력한 내용에 가까운 순서로 보여 줍니다.** [GitHub](https://github.com/hanxiao/omni-macos)에서 Han Xiao 계정으로 공개되며 NeurIPS 2026 워크숍 논문이 연결되어 있습니다.',
          '텍스트 결과에는 해당 페이지, 줄, 슬라이드, 셀 범위가 표시되고 열면 그 위치로 이동합니다. 어떤 언어로도 설명할 수 있다고 안내하므로 한국어 검색어도 시험해 볼 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**Omni는 프로젝트 사이트나 Homebrew에서 무료로 받을 수 있습니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': 'DMG',
            '받는 방법': '[Mac용 다운로드](https://hanxiao.io/omni/) 또는 [Releases](https://github.com/hanxiao/omni-macos/releases)',
          },
          {
            '항목': 'Homebrew',
            '받는 방법': '`brew install omni`',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[hanxiao.io/omni](https://hanxiao.io/omni/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/hanxiao/omni-macos](https://github.com/hanxiao/omni-macos)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '별도 정책 페이지는 찾지 못했고 사이트가 네트워크 사용처를 나열합니다',
          },
        ],
        note: '프로젝트에 따르면 디스크 이미지는 서명·공증되었고 앱은 자동 업데이트됩니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        itemHeadings: true,
        content: ['**Omni에는 Apple Silicon Mac이 필요합니다.**'],
        columns: ['항목', '자료의 설명'],
        rows: [
          {
            '항목': 'Mac',
            '자료의 설명': 'Apple Silicon(M1 이상)',
          },
          {
            '항목': 'macOS',
            '자료의 설명': '14 이상',
          },
          {
            '항목': '검색 모델',
            '자료의 설명': 'Nano 1.9 GB 또는 Small 3.1 GB, 첫 실행 때 다운로드',
          },
          {
            '항목': '선택 모델',
            '자료의 설명': 'OCR 4.5 GB, 판정 16.1 GB(메모리 32 GB 이상)',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '자료에 설명된 기능',
        items: [
          '**파일 형식.** 텍스트, 코드, PDF, Office와 iWork 파일, 이미지, 오디오, 동영상, Apple 사진 보관함.',
          '**파일로 검색.** 이미지나 문서를 검색창에 끌어 놓으면 비슷한 자료를 찾습니다.',
          '**OCR.** 스캔한 페이지를 기기에서 Markdown으로 바꿉니다.',
          '**Mac 연결.** 두 대를 코드로 연결하면 한 번의 검색이 양쪽을 다룹니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 임베딩, OCR, 색인, 검색은 Mac에서 실행되고 색인은 `~/Library/Application Support/Omni`에 저장됩니다.** 네트워크는 모델 다운로드, 하루 한 번의 업데이트 확인, Mac 연결, 그리고 직접 켠 경우의 벤치마크 공유에 쓰입니다. PromptQuorum은 네트워크 트래픽을 살펴보지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**검색 품질과 속도.** 사이트의 수치는 프로젝트가 측정한 것이며 재현하지 않았습니다.',
          '**오프라인 동작.** 네트워크를 끈 상태의 검색은 확인하지 않았습니다.',
          '**라이선스의 법적 효과.** 이용 조건이나 전문가에게 확인하십시오.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**형식이 다양한 파일이 많은 Mac 사용자**로 한곳에서 검색하려는 분.',
          '**에이전트 사용자**로 MCP나 명령줄로 쓰는 로컬 검색이 필요한 분.',
          '라이선스를 고려하면 **개인 비상업 용도**에 맞습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[DigUp](/ko/power-local-llm/digup-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '설명으로 파일 검색, Windows와 Linux도 지원',
          },
          {
            '앱': '[Pixafind](/ko/power-local-llm/pixafind-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '부분 무료 / 비공개 소스',
            '주요 차이': '무료·유료 등급이 있는 비공개 소스 검색 앱',
          },
          {
            '앱': '[QMD](/ko/power-local-llm/qmd-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'MCP 서버를 갖춘 Markdown·문서용 명령줄 검색',
          },
        ],
        note: '가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오. 어느 것도 Omni와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Omni가 Spotlight를 대체합니까?',
            a: '프로젝트는 함께 쓰는 것으로 설명합니다. 이름과 정확한 단어는 Spotlight, 의미 검색은 Omni입니다.',
          },
          {
            q: 'Intel Mac에서 실행됩니까?',
            a: 'Intel 지원은 명시되지 않았고 Apple Silicon이 필요합니다.',
          },
          {
            q: '어떻게 삭제합니까?',
            a: '앱을 종료해 휴지통에 넣고 모델·색인·캐시가 있는 `~/Library/Application Support/Omni`를 삭제합니다.',
          },
          {
            q: '어시스턴트가 색인을 쓸 수 있습니까?',
            a: '`omni` 명령, MCP, 설정에서 켜는 로컬 HTTP API로 가능합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Omni는 개발자 설명에 따르면 색인을 서비스로 보내지 않고 Mac을 의미로 검색하는, 꾸준히 배포되는 무료 앱입니다. 모델에 수 GB를 쓸 수 있는 Apple Silicon 사용자에게 맞습니다. 의존하기 전에 비상업 모델 라이선스를 확인하고, Windows나 Linux라면 위 대안을 살펴보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[공식 웹사이트: hanxiao.io/omni](https://hanxiao.io/omni/) — 2026년 12월 25일 확인.',
          '[문서: Omni Help](https://hanxiao.io/omni/help/) — 2026년 12월 25일 확인.',
          '[README와 문서: hanxiao/omni-macos](https://github.com/hanxiao/omni-macos) — 2026년 12월 25일 확인.',
          '[릴리스 페이지: v0.24.3](https://github.com/hanxiao/omni-macos/releases/tag/v0.24.3) — 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[DigUp: 리뷰](/ko/power-local-llm/digup-review)',
          '[Pixafind: 리뷰](/ko/power-local-llm/pixafind-review)',
          '[QMD: 리뷰](/ko/power-local-llm/qmd-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
