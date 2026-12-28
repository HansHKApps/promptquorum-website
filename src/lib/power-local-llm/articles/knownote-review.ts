// KnowNote review. Slug: knownote-review
// Sources read 2026-12-25 (no hands-on testing): knownote.pages.dev (home, download, local-rag, compare), MrSibe/KnowNote (README, release v1.5.3, issues).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://knownote.pages.dev/',
    nugget: {"angle": "free desktop app that answers from your documents and shows the source passage", "fact": "KnowNote is a free desktop app that answers from your documents and shows the passage behind each answer; you connect a local server such as Ollama or a cloud API.", "sourceUrl": "https://knownote.pages.dev/download/", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'RAG & Document Chat',
    title: 'KnowNote Review: Free Answers From Your Own Documents',
    seoTitle: 'KnowNote Review: Free Answers From Your Own Documents',
    intro: 'KnowNote is a free GPL-3.0 desktop app for Windows and Apple Silicon Macs that answers questions about your own documents and points to the passage used. This review is based on the [project website](https://knownote.pages.dev/), the README, releases and issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested KnowNote.',
    metaDescription: 'KnowNote is a free desktop app that answers from your documents and shows the passage behind each answer. Connect Ollama or a cloud API.',
    twitterDescription: 'KnowNote is a free desktop app that answers from your documents and shows the passage behind each answer. Connect Ollama or a cloud API.',
    audience: 'Students, researchers and others who want to question their own documents on their own computer.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote review',
    targetKeywords: [
      'knownote review',
      'knownote app',
      'knownote notebooklm alternative',
      'local notebooklm alternative desktop',
      'knownote ollama',
      'chat with documents offline',
      'knownote download',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNote is a free desktop app that answers from your documents and shows the passage behind each answer.** **It is early-stage software maintained by one person, and it includes no chat model: you connect a local server such as Ollama or a cloud API.**',
    quickAnswerTop: {
      en: {
        question: 'Does KnowNote work offline?',
        answer: 'Import and search do, after a first download. Answers are offline only if your chat model runs locally.',
        bullets: [
          'An embedding model for search is downloaded on first use and then runs in the app.',
          'With a cloud endpoint, your question and the retrieved passages leave the computer.',
          'The installers are not code-signed.',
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
        label: 'Before You Install KnowNote',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is KnowNote?',
        anchor: 'what-is-knownote',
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
        label: 'Limits and Open Points',
        anchor: 'limits',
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
            text: 'KnowNote is a desktop knowledge base that searches your files and lets an AI model answer with references.',
          },
          {
            type: 'plain-terms',
            text: 'You drop PDFs, Word files, slides or web pages into a notebook, ask questions, and check the quoted passage behind each answer.',
          },
        ],
        items: [
          'Price: free, under the GPL-3.0 licence, with no account.',
          'Files: PDF, Word, PowerPoint and web pages.',
          'Platforms: Windows x64 and Apple Silicon Macs.',
          'Extras: notes, mind maps and a read-only MCP server for agents.',
          'Activity: version 1.5.3, released 2 October 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or tested KnowNote. Retrieval and citation quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install KnowNote',
        content: '**Plan for two things: a chat model of your own and a first-launch security warning.**',
        items: [
          'What to set up: nothing is configured at first. You add a model under Settings, then Models.',
          'Support: the [download page](https://knownote.pages.dev/download/) calls the app early-stage, maintained by one person, with no support commitment.',
          'Warnings: Windows SmartScreen flags the installer, and macOS blocks the app until you remove the quarantine flag with a Terminal command from the README.',
          'Alternatives: [Open Notebook](/power-local-llm/open-notebook-review), [AnythingLLM](/power-local-llm/anythingllm-review) or [Kotaemon](/power-local-llm/kotaemon-review).',
          'What this page adds: what stays local, what you must supply and which builds are missing, in one place.',
        ],
        note: 'Read on 25 December 2026. Only run the macOS command on a file from the project’s own Releases page.',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'What Is KnowNote?',
        content: [
          '**KnowNote splits each document into passages, records where each one sat and searches them per notebook.** The website names the embedding model as multilingual-e5-small, so a question in one language can find a passage in another.',
          'The chat step is separate: any OpenAI-, Anthropic- or Google-compatible endpoint, or a local server.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installers come from GitHub Releases.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Windows x64',
            Details: '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), not code-signed',
          },
          {
            Option: 'macOS (Apple Silicon)',
            Details: '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), not notarised',
          },
          {
            Option: 'Linux / Intel Mac',
            Details: 'No release build',
          },
          {
            Option: 'Website',
            Details: '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            Option: 'Download page',
            Details: '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            Option: 'Source code',
            Details: '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: 'Version reviewed: 1.5.3, released 2 October 2026, the latest upstream update checked, so no stale-project warning applies. The website still showed 1.3.0 on 25 December 2026, so take the file from Releases.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**From the README and website; not tested here.**',
        ],
        items: [
          '**Local retrieval** that keeps working with the network off once the embedding model is downloaded.',
          '**Passage citations** stored with their position in the extracted text.',
          '**Structured notes and mind maps** beside the sources.',
          '**MCP over stdio**, read-only, with tools to list notebooks, search and read documents.',
          '**No accounts and no telemetry**, according to the project.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Documents, notes and the search index stay on your machine.** The website says only the question and the retrieved context go to the model endpoint you configure.',
          'No separate privacy-policy page was found on the website or in the repository root.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits and Open Points',
        items: [
          '**Not shipped:** audio transcription, quizzes and slide generation are described as in development.',
          '**PDF layout:** reading order in multi-column PDFs is the subject of an [open issue](https://github.com/MrSibe/KnowNote/issues/112).',
          '**Single user:** no sync, sharing or collaboration.',
          '**Not tested:** citation accuracy, speed and large libraries.',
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
            App: '[Open Notebook](/power-local-llm/open-notebook-review)',
            Platforms: 'Windows, Mac, Linux (Docker)',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-hosted notebook app, run through Docker',
          },
          {
            App: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Document chat with its own vector store and a web option',
          },
          {
            App: '[Kotaemon](/power-local-llm/kotaemon-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Web interface for cited answers over documents',
          },
        ],
        note: 'Check licences and platforms on each project page; none was tested against KnowNote.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need Docker or a server for KnowNote?',
            a: 'No. The project says parsing, embedding and search run inside the desktop app.',
          },
          {
            q: 'Can I build it for Linux?',
            a: 'The download page says building from source is the path; no Linux release is provided.',
          },
          {
            q: 'Can an AI agent change my library over MCP?',
            a: 'No. The README says the server is read-only and has no write tool.',
          },
          {
            q: 'Is KnowNote related to Google NotebookLM?',
            a: 'No. The README only names NotebookLM as inspiration for the workflow.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'KnowNote suits one person who wants cited answers from private documents without running a server and already has a model endpoint. Teams, Linux users and anyone who needs support should look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — features and data flow, read 25 December 2026.',
          '[KnowNote download page](https://knownote.pages.dev/download/) — limits and install steps, read 25 December 2026.',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README, read 25 December 2026.',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — version 1.5.3, released 2 October 2026.',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — open issue on PDF reading order.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Open Notebook](/power-local-llm/open-notebook-review) — a self-hosted notebook with sources and notes.',
          '[AnythingLLM](/power-local-llm/anythingllm-review) — document chat with built-in vector storage.',
          '[Kotaemon](/power-local-llm/kotaemon-review) — cited answers in a web interface.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'KnowNote Review: Free Answers From Your Own Documents',
      description: 'KnowNote is a free desktop app that answers from your documents and shows the passage behind each answer. Connect Ollama or a cloud API.',
      url: 'https://www.promptquorum.com/power-local-llm/knownote-review',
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
        audienceType: 'People evaluating a local document chat app',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'KnowNote',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/knownote-review',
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
          name: 'KnowNote Review',
          item: 'https://www.promptquorum.com/power-local-llm/knownote-review',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote im Check: Antworten aus den eigenen Dokumenten',
    seoTitle: 'KnowNote im Check: Antworten aus den eigenen Dokumenten',
    intro: 'KnowNote ist eine kostenlose Desktop-App unter GPL-3.0 für Windows und Macs mit Apple Silicon, die Fragen zu eigenen Dokumenten beantwortet und auf die genutzte Textstelle verweist. Grundlage sind die [Projekt-Website](https://knownote.pages.dev/), README, Releases und Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat KnowNote weder installiert noch getestet.',
    metaDescription: 'KnowNote ist eine kostenlose Desktop-App, die aus Ihren Dokumenten antwortet und die Textstelle je Antwort zeigt. Anbindbar an Ollama oder Cloud-APIs.',
    twitterDescription: 'KnowNote ist eine kostenlose Desktop-App, die aus Ihren Dokumenten antwortet und die Textstelle je Antwort zeigt. Anbindbar an Ollama oder Cloud-APIs.',
    audience: 'Für Studierende, Forschende und alle, die eigene Dokumente am eigenen Rechner befragen möchten.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote review',
    targetKeywords: [
      'knownote review',
      'knownote app',
      'knownote notebooklm alternative',
      'lokale notebooklm alternative desktop',
      'knownote ollama',
      'dokumente offline befragen',
      'knownote download',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNote ist eine kostenlose Desktop-App, die aus Ihren Dokumenten antwortet und zu jeder Antwort die Textstelle zeigt.** **Die Software ist in einem frühen Stadium, wird von einer Person gepflegt und enthält kein Chat-Modell: Sie verbinden einen lokalen Server wie Ollama oder eine Cloud-API.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert KnowNote offline?',
        answer: 'Import und Suche ja, nach einem ersten Download. Antworten nur, wenn Ihr Chat-Modell lokal läuft.',
        bullets: [
          'Ein Einbettungsmodell für die Suche wird beim ersten Gebrauch geladen und läuft dann in der App.',
          'Bei einem Cloud-Endpunkt verlassen Frage und gefundene Textstellen den Rechner.',
          'Die Installer sind nicht code-signiert.',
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
        label: 'Vor der Installation von KnowNote',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist KnowNote?',
        anchor: 'what-is-knownote',
      },
      {
        label: 'Download',
        anchor: 'get-it',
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
        label: 'Grenzen und offene Punkte',
        anchor: 'limits',
      },
      {
        label: 'Wettbewerber und Alternativen',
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
            text: 'KnowNote ist eine Wissensbasis für den Desktop, die Ihre Dateien durchsucht und ein KI-Modell mit Belegen antworten lässt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie legen PDFs, Word-Dateien, Folien oder Webseiten in ein Notizbuch, stellen Fragen und prüfen die zitierte Stelle.',
          },
        ],
        items: [
          'Preis: kostenlos unter der GPL-3.0, ohne Konto.',
          'Dateien: PDF, Word, PowerPoint und Webseiten.',
          'Plattformen: Windows x64 und Macs mit Apple Silicon.',
          'Extras: Notizen, Mindmaps und ein nur lesender MCP-Server für Agenten.',
          'Aktivität: Version 1.5.3, veröffentlicht am 2. Oktober 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat KnowNote weder installiert noch getestet. Such- und Zitiergenauigkeit sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von KnowNote',
        content: '**Planen Sie zwei Dinge ein: ein eigenes Chat-Modell und eine Sicherheitswarnung beim ersten Start.**',
        items: [
          'Einzurichten: Am Anfang ist nichts konfiguriert. Ein Modell fügen Sie unter Einstellungen, dann Modelle hinzu.',
          'Support: Die [Download-Seite](https://knownote.pages.dev/download/) nennt die App früh im Entwicklungsstand, von einer Person gepflegt, ohne Support-Zusage.',
          'Warnungen: Windows SmartScreen meldet den Installer, und macOS blockiert die App, bis Sie das Quarantäne-Attribut mit einem Terminal-Befehl aus der README entfernen.',
          'Alternativen: [Open Notebook](/de/power-local-llm/open-notebook-review), [AnythingLLM](/de/power-local-llm/anythingllm-review) oder [Kotaemon](/de/power-local-llm/kotaemon-review).',
          'Was diese Seite ergänzt: was lokal bleibt, was Sie mitbringen müssen und welche Builds fehlen.',
        ],
        note: 'Gelesen am 25. Dezember 2026. Den macOS-Befehl nur auf eine Datei von der offiziellen Release-Seite anwenden.',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'Was ist KnowNote?',
        content: [
          '**KnowNote teilt jedes Dokument in Abschnitte, merkt sich deren Position und durchsucht sie je Notizbuch.** Die Website nennt als Einbettungsmodell multilingual-e5-small, damit eine Frage in einer Sprache eine Stelle in einer anderen finden kann.',
          'Der Chat-Schritt ist getrennt: ein OpenAI-, Anthropic- oder Google-kompatibler Endpunkt oder ein lokaler Server.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download',
        content: [
          '**Die Installer kommen von GitHub Releases.**',
        ],
        columns: [
          'Option',
          'Angaben',
        ],
        rows: [
          {
            Option: 'Windows x64',
            Angaben: '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), nicht code-signiert',
          },
          {
            Option: 'macOS (Apple Silicon)',
            Angaben: '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), nicht notarisiert',
          },
          {
            Option: 'Linux / Intel Mac',
            Angaben: 'Kein Release-Build',
          },
          {
            Option: 'Website',
            Angaben: '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            Option: 'Download-Seite',
            Angaben: '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            Option: 'Quellcode',
            Angaben: '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: 'Geprüfte Version: 1.5.3 vom 2. Oktober 2026, die letzte geprüfte Aktualisierung, daher kein Hinweis auf ein ruhendes Projekt. Die Website zeigte am 25. Dezember 2026 noch 1.3.0, laden Sie die Datei daher von Releases.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Aus README und Website; hier nicht getestet.**',
        ],
        items: [
          '**Lokale Suche**, die nach dem Download des Einbettungsmodells auch ohne Netz arbeitet.',
          '**Zitate mit Textstelle** und Position im extrahierten Text.',
          '**Strukturierte Notizen und Mindmaps** neben den Quellen.',
          '**MCP über stdio**, nur lesend, mit Werkzeugen zum Auflisten, Suchen und Lesen.',
          '**Keine Konten und keine Telemetrie**, laut Projekt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Dokumente, Notizen und Suchindex bleiben auf Ihrem Rechner.** Laut Website gehen nur Frage und gefundener Kontext an den von Ihnen eingestellten Modell-Endpunkt.',
          'Eine eigene Datenschutzerklärung wurde weder auf der Website noch im Hauptverzeichnis des Repositorys gefunden.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen und offene Punkte',
        items: [
          '**Noch nicht enthalten:** Audiotranskription, Quiz und Folienerzeugung sind laut Projekt in Entwicklung.',
          '**PDF-Layout:** Die Lesereihenfolge mehrspaltiger PDFs ist Thema eines [offenen Issues](https://github.com/MrSibe/KnowNote/issues/112).',
          '**Einzelnutzer:** kein Abgleich, Teilen oder Zusammenarbeiten.',
          '**Nicht getestet:** Zitiergenauigkeit, Tempo und große Bibliotheken.',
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
            App: '[Open Notebook](/de/power-local-llm/open-notebook-review)',
            Plattformen: 'Windows, Mac, Linux (Docker)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Selbst gehostetes Notizbuch, per Docker betrieben',
          },
          {
            App: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            Plattformen: 'Mac, Windows, Linux, web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Dokumenten-Chat mit eigenem Vektorspeicher und Web-Option',
          },
          {
            App: '[Kotaemon](/de/power-local-llm/kotaemon-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Weboberfläche für belegte Antworten zu Dokumenten',
          },
        ],
        note: 'Lizenzen und Plattformen auf den Projektseiten prüfen; ein Vergleichstest fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich für KnowNote Docker oder einen Server?',
            a: 'Nein. Laut Projekt laufen Einlesen, Einbettung und Suche in der Desktop-App.',
          },
          {
            q: 'Kann ich es für Linux bauen?',
            a: 'Laut Download-Seite ist das Bauen aus dem Quellcode der Weg; ein Linux-Release gibt es nicht.',
          },
          {
            q: 'Kann ein KI-Agent meine Bibliothek über MCP ändern?',
            a: 'Nein. Laut README ist der Server nur lesend und hat kein Schreibwerkzeug.',
          },
          {
            q: 'Gehört KnowNote zu Google NotebookLM?',
            a: 'Nein. Die README nennt NotebookLM nur als Inspiration für den Arbeitsablauf.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'KnowNote passt zu Einzelpersonen, die belegte Antworten aus privaten Dokumenten ohne Server möchten und bereits einen Modell-Endpunkt haben. Teams, Linux-Nutzer und wer Support braucht, sollten weitersuchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — Funktionen und Datenfluss, gelesen am 25. Dezember 2026.',
          '[KnowNote download page](https://knownote.pages.dev/download/) — Grenzen und Installation, gelesen am 25. Dezember 2026.',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README, gelesen am 25. Dezember 2026.',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — Version 1.5.3 vom 2. Oktober 2026.',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — offenes Issue zur PDF-Lesereihenfolge.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Open Notebook](/de/power-local-llm/open-notebook-review) — selbst gehostetes Notizbuch mit Quellen.',
          '[AnythingLLM](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat mit Vektorspeicher.',
          '[Kotaemon](/de/power-local-llm/kotaemon-review) — belegte Antworten im Browser.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote: respuestas desde tus propios documentos',
    seoTitle: 'KnowNote: respuestas desde tus propios documentos',
    intro: 'KnowNote es una app de escritorio gratuita con licencia GPL-3.0 para Windows y Mac con Apple Silicon que responde preguntas sobre tus documentos y señala el pasaje usado. Se basa en la [web del proyecto](https://knownote.pages.dev/), el README, las versiones y las incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado KnowNote.',
    metaDescription: 'KnowNote es una app de escritorio gratuita que responde desde tus documentos y muestra el pasaje de cada respuesta. Conecta con Ollama o API en la nube.',
    twitterDescription: 'KnowNote es una app de escritorio gratuita que responde desde tus documentos y muestra el pasaje de cada respuesta. Conecta con Ollama o API en la nube.',
    audience: 'Para estudiantes, investigadores y quien quiera consultar sus documentos en su propio equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote review',
    targetKeywords: [
      'knownote review',
      'app knownote',
      'knownote alternativa notebooklm',
      'alternativa local a notebooklm escritorio',
      'knownote ollama',
      'preguntar a documentos sin conexión',
      'descargar knownote',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNote es una app de escritorio gratuita que responde a partir de tus documentos y muestra el pasaje de cada respuesta.** **Es un software en fase temprana, mantenido por una persona, y no incluye modelo de chat: conectas un servidor local como Ollama o una API en la nube.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona KnowNote sin conexión?',
        answer: 'La importación y la búsqueda sí, tras una primera descarga. Las respuestas solo si tu modelo de chat es local.',
        bullets: [
          'Un modelo de embeddings para buscar se descarga en el primer uso y corre dentro de la app.',
          'Con un endpoint en la nube, la pregunta y los pasajes recuperados salen del equipo.',
          'Los instaladores no están firmados.',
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
        label: 'Antes de instalar KnowNote',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es KnowNote?',
        anchor: 'what-is-knownote',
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
        label: 'Límites y puntos abiertos',
        anchor: 'limits',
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
            text: 'KnowNote es una base de conocimiento de escritorio que busca en tus archivos y deja que un modelo de IA responda con referencias.',
          },
          {
            type: 'plain-terms',
            text: 'Metes PDF, documentos Word, presentaciones o páginas web en un cuaderno, preguntas y compruebas el pasaje citado.',
          },
        ],
        items: [
          'Precio: gratis bajo GPL-3.0, sin cuenta.',
          'Archivos: PDF, Word, PowerPoint y páginas web.',
          'Plataformas: Windows x64 y Mac con Apple Silicon.',
          'Extras: notas, mapas mentales y un servidor MCP de solo lectura para agentes.',
          'Actividad: versión 1.5.3, publicada el 2 de octubre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni probado KnowNote. No se evalúa la calidad de la búsqueda ni de las citas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar KnowNote',
        content: '**Cuenta con dos cosas: un modelo de chat propio y un aviso de seguridad al abrirla por primera vez.**',
        items: [
          'Qué configurar: al principio no hay nada. El modelo se añade en Ajustes, luego Modelos.',
          'Soporte: la [página de descarga](https://knownote.pages.dev/download/) dice que la app está en fase temprana, la mantiene una persona y no promete soporte.',
          'Avisos: Windows SmartScreen marca el instalador y macOS bloquea la app hasta quitar la marca de cuarentena con un comando de Terminal del README.',
          'Alternativas: [Open Notebook](/es/power-local-llm/open-notebook-review), [AnythingLLM](/es/power-local-llm/anythingllm-review) o [Kotaemon](/es/power-local-llm/kotaemon-review).',
          'Lo que añade esta página: qué se queda en local, qué aportas tú y qué compilaciones faltan.',
        ],
        note: 'Leído el 25 de diciembre de 2026. Aplica el comando de macOS solo a un archivo de la página oficial de versiones.',
      },
      overview: {
        id: 'what-is-knownote',
        title: '¿Qué es KnowNote?',
        content: [
          '**KnowNote divide cada documento en pasajes, guarda su posición y los busca por cuaderno.** La web indica como modelo de embeddings multilingual-e5-small, para que una pregunta en un idioma encuentre un pasaje en otro.',
          'El chat es aparte: un endpoint compatible con OpenAI, Anthropic o Google, o un servidor local.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores se descargan de GitHub Releases.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            'Opción': 'Windows x64',
            Detalles: '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), sin firma de código',
          },
          {
            'Opción': 'macOS (Apple Silicon)',
            Detalles: '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), sin notarizar',
          },
          {
            'Opción': 'Linux / Intel Mac',
            Detalles: 'Sin compilación publicada',
          },
          {
            'Opción': 'Sitio web',
            Detalles: '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            'Opción': 'Página de descarga',
            Detalles: '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            'Opción': 'Código fuente',
            Detalles: '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: 'Versión revisada: 1.5.3, del 2 de octubre de 2026, la última actualización comprobada, por lo que no hay aviso de proyecto parado. La web aún mostraba 1.3.0 el 25 de diciembre de 2026, así que baja el archivo desde Releases.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Según el README y la web; sin probar aquí.**',
        ],
        items: [
          '**Búsqueda local** que sigue funcionando sin red una vez descargado el modelo de embeddings.',
          '**Citas de pasajes** con su posición en el texto extraído.',
          '**Notas estructuradas y mapas mentales** junto a las fuentes.',
          '**MCP por stdio**, de solo lectura, con herramientas para listar, buscar y leer.',
          '**Sin cuentas ni telemetría**, según el proyecto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Documentos, notas e índice se quedan en tu equipo.** La web dice que solo la pregunta y el contexto recuperado van al endpoint de modelo que configures.',
          'No se encontró una política de privacidad aparte en la web ni en la raíz del repositorio.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites y puntos abiertos',
        items: [
          '**No incluido:** transcripción de audio, cuestionarios y diapositivas están en desarrollo según el proyecto.',
          '**Diseño PDF:** el orden de lectura en PDF de varias columnas es objeto de una [incidencia abierta](https://github.com/MrSibe/KnowNote/issues/112).',
          '**Un solo usuario:** sin sincronización, compartición ni colaboración.',
          '**Sin probar:** precisión de las citas, velocidad y bibliotecas grandes.',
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
            App: '[Open Notebook](/es/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, Mac, Linux (Docker)',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Cuaderno autoalojado que se ejecuta con Docker',
          },
          {
            App: '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Chat con documentos con almacén vectorial propio y opción web',
          },
          {
            App: '[Kotaemon](/es/power-local-llm/kotaemon-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Interfaz web para respuestas con citas',
          },
        ],
        note: 'Revisa licencias y plataformas en cada proyecto; no se han probado frente a KnowNote.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito Docker o un servidor para KnowNote?',
            a: 'No. Según el proyecto, el análisis, los embeddings y la búsqueda corren dentro de la app.',
          },
          {
            q: '¿Puedo compilarlo para Linux?',
            a: 'La página de descarga indica compilar desde el código; no hay versión para Linux.',
          },
          {
            q: '¿Puede un agente de IA cambiar mi biblioteca por MCP?',
            a: 'No. El README dice que el servidor es de solo lectura y no tiene herramienta de escritura.',
          },
          {
            q: '¿Tiene KnowNote relación con Google NotebookLM?',
            a: 'No. El README solo cita NotebookLM como inspiración del flujo de trabajo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'KnowNote encaja con una persona que quiere respuestas citadas de documentos privados sin servidor y ya tiene un endpoint de modelo. Equipos, usuarios de Linux y quien necesite soporte deben buscar otra opción.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — funciones y flujo de datos, leído el 25 de diciembre de 2026.',
          '[KnowNote download page](https://knownote.pages.dev/download/) — límites e instalación, leídos el 25 de diciembre de 2026.',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README, leído el 25 de diciembre de 2026.',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — versión 1.5.3, del 2 de octubre de 2026.',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — incidencia abierta sobre el orden de lectura en PDF.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Open Notebook](/es/power-local-llm/open-notebook-review) — cuaderno autoalojado con fuentes.',
          '[AnythingLLM](/es/power-local-llm/anythingllm-review) — chat con documentos con almacén vectorial.',
          '[Kotaemon](/es/power-local-llm/kotaemon-review) — respuestas citadas en el navegador.',
          '[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote : des réponses issues de vos propres documents',
    seoTitle: 'KnowNote : des réponses issues de vos propres documents',
    intro: 'KnowNote est une application de bureau gratuite sous GPL-3.0 pour Windows et les Mac Apple Silicon qui répond à des questions sur vos documents et indique le passage utilisé. Cette review s’appuie sur le [site du projet](https://knownote.pages.dev/), le README, les versions et le suivi des tickets, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé KnowNote.',
    metaDescription: 'KnowNote est une appli de bureau gratuite qui répond depuis vos documents et montre le passage source. Se branche sur Ollama ou une API cloud.',
    twitterDescription: 'KnowNote est une appli de bureau gratuite qui répond depuis vos documents et montre le passage source. Se branche sur Ollama ou une API cloud.',
    audience: 'Pour les étudiants, chercheurs et toute personne voulant interroger ses documents sur son propre ordinateur.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote review',
    targetKeywords: [
      'knownote review',
      'application knownote',
      'knownote alternative notebooklm',
      'alternative locale notebooklm bureau',
      'knownote ollama',
      'interroger ses documents hors ligne',
      'télécharger knownote',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNote est une application de bureau gratuite qui répond à partir de vos documents et montre le passage derrière chaque réponse.** **C’est un logiciel jeune, maintenu par une seule personne, sans modèle de chat : vous branchez un serveur local comme Ollama ou une API cloud.**',
    quickAnswerTop: {
      fr: {
        question: 'KnowNote fonctionne-t-il hors ligne ?',
        answer: 'L’import et la recherche oui, après un premier téléchargement. Les réponses seulement si votre modèle de chat est local.',
        bullets: [
          'Un modèle d’embedding pour la recherche se télécharge à la première utilisation puis tourne dans l’application.',
          'Avec un point d’accès cloud, la question et les passages retrouvés quittent l’ordinateur.',
          'Les installateurs ne sont pas signés.',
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
        label: 'Avant d’installer KnowNote',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que KnowNote ?',
        anchor: 'what-is-knownote',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l’application',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points ouverts',
        anchor: 'limits',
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
            text: 'KnowNote est une base de connaissances de bureau qui cherche dans vos fichiers et laisse un modèle d’IA répondre avec références.',
          },
          {
            type: 'plain-terms',
            text: 'Vous déposez des PDF, documents Word, présentations ou pages web dans un carnet, posez des questions et vérifiez le passage cité.',
          },
        ],
        items: [
          'Prix : gratuit sous GPL-3.0, sans compte.',
          'Fichiers : PDF, Word, PowerPoint et pages web.',
          'Plateformes : Windows x64 et Mac Apple Silicon.',
          'En plus : notes, cartes mentales et serveur MCP en lecture seule pour les agents.',
          'Activité : version 1.5.3, publiée le 2 octobre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni testé KnowNote. La qualité de la recherche et des citations n’est pas évaluée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer KnowNote',
        content: '**Prévoyez deux choses : votre propre modèle de chat et une alerte de sécurité au premier lancement.**',
        items: [
          'À configurer : rien n’est prêt au départ. Le modèle s’ajoute dans Réglages, puis Modèles.',
          'Support : la [page de téléchargement](https://knownote.pages.dev/download/) décrit une application jeune, tenue par une seule personne, sans engagement de support.',
          'Alertes : Windows SmartScreen signale l’installateur et macOS bloque l’application tant que l’attribut de quarantaine n’est pas retiré par une commande Terminal du README.',
          'Alternatives : [Open Notebook](/fr/power-local-llm/open-notebook-review), [AnythingLLM](/fr/power-local-llm/anythingllm-review) ou [Kotaemon](/fr/power-local-llm/kotaemon-review).',
          'Ce que cette page ajoute : ce qui reste local, ce que vous fournissez et les builds manquants.',
        ],
        note: 'Lu le 25 décembre 2026. N’utilisez la commande macOS que sur un fichier de la page officielle des versions.',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'Qu’est-ce que KnowNote ?',
        content: [
          '**KnowNote découpe chaque document en passages, mémorise leur position et les recherche carnet par carnet.** Le site nomme multilingual-e5-small comme modèle d’embedding, afin qu’une question dans une langue trouve un passage dans une autre.',
          'L’étape de chat est distincte : un point d’accès compatible OpenAI, Anthropic ou Google, ou un serveur local.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**Les installateurs viennent de GitHub Releases.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Windows x64',
            'Détails': '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), non signé',
          },
          {
            Option: 'macOS (Apple Silicon)',
            'Détails': '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), non notarié',
          },
          {
            Option: 'Linux / Intel Mac',
            'Détails': 'Aucune version publiée',
          },
          {
            Option: 'Site web',
            'Détails': '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            Option: 'Page de téléchargement',
            'Détails': '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            Option: 'Code source',
            'Détails': '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: 'Version examinée : 1.5.3 du 2 octobre 2026, dernière mise à jour vérifiée : pas d’alerte de projet à l’arrêt. Le site affichait encore 1.3.0 le 25 décembre 2026, prenez donc le fichier sur Releases.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait l’application',
        content: [
          '**D’après le README et le site ; non testé ici.**',
        ],
        items: [
          '**Recherche locale** qui continue hors réseau une fois le modèle d’embedding téléchargé.',
          '**Citations de passages** avec leur position dans le texte extrait.',
          '**Notes structurées et cartes mentales** à côté des sources.',
          '**MCP via stdio**, en lecture seule, avec des outils pour lister, chercher et lire.',
          '**Ni comptes ni télémétrie**, selon le projet.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Documents, notes et index restent sur votre machine.** Le site indique que seuls la question et le contexte retrouvé vont au point d’accès que vous configurez.',
          'Aucune politique de confidentialité distincte n’a été trouvée sur le site ni à la racine du dépôt.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites et points ouverts',
        items: [
          '**Pas encore livré :** transcription audio, quiz et diapositives sont annoncés en développement.',
          '**Mise en page PDF :** l’ordre de lecture des PDF à plusieurs colonnes fait l’objet d’un [ticket ouvert](https://github.com/MrSibe/KnowNote/issues/112).',
          '**Un seul utilisateur :** ni synchronisation, ni partage, ni collaboration.',
          '**Non testé :** exactitude des citations, vitesse et grandes bibliothèques.',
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
            Application: '[Open Notebook](/fr/power-local-llm/open-notebook-review)',
            Plateformes: 'Windows, Mac, Linux (Docker)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Carnet auto-hébergé lancé avec Docker',
          },
          {
            Application: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Chat documentaire avec base vectorielle intégrée et option web',
          },
          {
            Application: '[Kotaemon](/fr/power-local-llm/kotaemon-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Interface web pour des réponses citées',
          },
        ],
        note: 'Vérifiez licences et plateformes sur chaque projet ; aucun n’a été testé face à KnowNote.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il Docker ou un serveur pour KnowNote ?',
            a: 'Non. Selon le projet, l’analyse, les embeddings et la recherche tournent dans l’application.',
          },
          {
            q: 'Peut-on le compiler pour Linux ?',
            a: 'La page de téléchargement indique la compilation depuis les sources ; aucune version Linux n’est fournie.',
          },
          {
            q: 'Un agent IA peut-il modifier ma bibliothèque via MCP ?',
            a: 'Non. Le README précise que le serveur est en lecture seule, sans outil d’écriture.',
          },
          {
            q: 'KnowNote est-il lié à Google NotebookLM ?',
            a: 'Non. Le README cite seulement NotebookLM comme inspiration du fonctionnement.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'KnowNote convient à une personne qui veut des réponses citées sur des documents privés sans serveur et dispose déjà d’un point d’accès. Les équipes, les utilisateurs de Linux et ceux qui ont besoin de support devront chercher ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — fonctions et flux de données, lu le 25 décembre 2026.',
          '[KnowNote download page](https://knownote.pages.dev/download/) — limites et installation, lues le 25 décembre 2026.',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README, lu le 25 décembre 2026.',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — version 1.5.3 du 2 octobre 2026.',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — ticket ouvert sur l’ordre de lecture des PDF.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Open Notebook](/fr/power-local-llm/open-notebook-review) — carnet auto-hébergé avec sources.',
          '[AnythingLLM](/fr/power-local-llm/anythingllm-review) — chat documentaire avec base vectorielle.',
          '[Kotaemon](/fr/power-local-llm/kotaemon-review) — réponses citées dans le navigateur.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote：自分の文書から答える無料アプリ',
    seoTitle: 'KnowNote：自分の文書から答える無料アプリ',
    intro: 'KnowNoteはWindowsとApple Silicon搭載Mac向けのGPL-3.0の無料デスクトップアプリで、手元の文書への質問に答え、根拠の箇所を示します。本記事は2026年12月25日に確認した[公式サイト](https://knownote.pages.dev/)、README、リリース、課題一覧に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'KnowNoteは自分の文書から答え、各回答の根拠となる箇所を示す無料のデスクトップアプリです。OllamaなどのローカルサーバーやクラウドAPIに接続できます。',
    twitterDescription: 'KnowNoteは自分の文書から答え、各回答の根拠となる箇所を示す無料のデスクトップアプリです。OllamaなどのローカルサーバーやクラウドAPIに接続できます。',
    audience: '自分のPCで手元の文書に質問したい学生、研究者などの方向けです。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote レビュー',
    targetKeywords: [
      'knownote レビュー',
      'knownote アプリ',
      'knownote notebooklm 代替',
      'ローカル notebooklm 代替 デスクトップ',
      'knownote ollama',
      'オフライン 文書 質問',
      'knownote ダウンロード',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNoteは手元の文書から回答し、根拠の箇所を示す無料デスクトップアプリです。** **開発者1人が保守する初期段階のソフトで、チャットモデルは含まれず、OllamaなどのローカルサーバーかクラウドAPIを接続します。**',
    quickAnswerTop: {
      ja: {
        question: 'KnowNoteはオフラインで使えますか。',
        answer: '初回ダウンロード後の取り込みと検索は使えます。回答はチャットモデルがローカルの場合のみです。',
        bullets: [
          '検索用の埋め込みモデルは初回に取得し、その後はアプリ内で動きます。',
          'クラウドの接続先を使うと、質問と検索された箇所が外部に送られます。',
          'インストーラーはコード署名されていません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'KnowNoteをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'KnowNoteとは',
        anchor: 'what-is-knownote',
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
        label: '制限と未確認の点',
        anchor: 'limits',
      },
      {
        label: '競合と代替アプリ',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: 'まとめ',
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
            text: 'KnowNoteは手元のファイルを検索し、AIモデルが参照付きで答えるデスクトップ型の知識ベースです。',
          },
          {
            type: 'plain-terms',
            text: 'PDF、Word、スライド、Webページをノートブックに入れて質問し、引用箇所を確認します。',
          },
        ],
        items: [
          '価格：GPL-3.0で無料、アカウント不要。',
          '対応ファイル：PDF、Word、PowerPoint、Webページ。',
          '対応環境：Windows x64とApple Silicon搭載Mac。',
          'その他：ノート、マインドマップ、エージェント向けの読み取り専用MCPサーバー。',
          '開発状況：バージョン1.5.3（2026年10月2日公開）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはKnowNoteをインストールもテストもしていません。検索や引用の品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'KnowNoteをインストールする前に',
        content: '**自分のチャットモデルと、初回起動時のセキュリティ警告の2点を見込んでおいてください。**',
        items: [
          '設定：最初は何も登録されていません。「Settings」の「Models」でモデルを追加します。',
          'サポート：[ダウンロードページ](https://knownote.pages.dev/download/)は、初期段階で1人が保守しており、サポートの約束はないとしています。',
          '警告：Windows SmartScreenがインストーラーを警告し、macOSではREADMEのターミナルコマンドで隔離属性を外すまで起動できません。',
          '代替候補：[Open Notebook](/ja/power-local-llm/open-notebook-review)、[AnythingLLM](/ja/power-local-llm/anythingllm-review)、[Kotaemon](/ja/power-local-llm/kotaemon-review)。',
          '本ページの追加情報：ローカルに残るもの、自分で用意するもの、無いビルドをまとめています。',
        ],
        note: '2026年12月25日確認。macOSのコマンドは公式Releasesのファイルにのみ使ってください。',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'KnowNoteとは',
        content: [
          '**KnowNoteは文書を短い箇所に分け、位置を記録してノートブックごとに検索します。** 公式サイトは埋め込みモデルをmultilingual-e5-smallとし、ある言語の質問で別の言語の箇所も探せると説明しています。',
          '回答を作るチャットの段階は別で、OpenAI、Anthropic、Google互換の接続先かローカルサーバーを使います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストーラーはGitHub Releasesから入手します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Windows x64',
            '内容': '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), コード署名なし',
          },
          {
            '項目': 'macOS (Apple Silicon)',
            '内容': '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), 公証なし',
          },
          {
            '項目': 'Linux / Intel Mac',
            '内容': '配布ビルドなし',
          },
          {
            '項目': '公式サイト',
            '内容': '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            '項目': 'ダウンロードページ',
            '内容': '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: '確認したバージョン：1.5.3（2026年10月2日）。確認できた最新の更新のため、更新停止の警告はありません。公式サイトは2026年12月25日時点で1.3.0と表示していたので、Releasesから取得してください。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**READMEと公式サイトの記載で、当サイトでは未検証です。**',
        ],
        items: [
          '**ローカル検索**：埋め込みモデル取得後はネットなしでも動きます。',
          '**箇所の引用**：抽出テキスト内の位置も記録します。',
          '**構造化ノートとマインドマップ**を資料の横に作れます。',
          '**stdioのMCP**：読み取り専用で、一覧、検索、閲覧のツールがあります。',
          '**アカウントも利用状況の送信もない**とプロジェクトは説明しています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**文書、ノート、検索索引はPC内に残ります。** 公式サイトによると、質問と検索された文脈だけが設定したモデル接続先に送られます。',
          '公式サイトとリポジトリ直下に、独立したプライバシーポリシーは見つかりませんでした。',
        ],
      },
      limits: {
        id: 'limits',
        title: '制限と未確認の点',
        items: [
          '**未提供：** 音声の文字起こし、クイズ、スライド生成は開発中とされています。',
          '**PDFレイアウト：** 段組みPDFの読み順は[未解決の課題](https://github.com/MrSibe/KnowNote/issues/112)になっています。',
          '**1人用：** 同期、共有、共同作業はできません。',
          '**未検証：** 引用の正確さ、速度、大きなライブラリ。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Open Notebook](/ja/power-local-llm/open-notebook-review)',
            '対応環境': 'Windows, Mac, Linux (Docker)',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'Dockerで動かすセルフホスト型ノートブック',
          },
          {
            'アプリ': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '対応環境': 'Mac, Windows, Linux, web',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '内蔵ベクトル保存とWeb版もある文書チャット',
          },
          {
            'アプリ': '[Kotaemon](/ja/power-local-llm/kotaemon-review)',
            '対応環境': 'Windows, Mac, Linux',
            '価格 / ライセンス': '無料 / Apache-2.0',
            '主な違い': '根拠付き回答のWebインターフェース',
          },
        ],
        note: 'ライセンスと対応環境は各公式ページで確認してください。比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'KnowNoteにDockerやサーバーは必要ですか。',
            a: 'いいえ。解析、埋め込み、検索はアプリ内で動くとされています。',
          },
          {
            q: 'Linux向けにビルドできますか。',
            a: 'ダウンロードページはソースからのビルドを案内しています。Linux版の配布はありません。',
          },
          {
            q: 'AIエージェントがMCP経由でライブラリを書き換えますか。',
            a: 'いいえ。READMEによるとサーバーは読み取り専用で、書き込みツールはありません。',
          },
          {
            q: 'Google NotebookLMと関係がありますか。',
            a: 'ありません。READMEは使い方の着想元として挙げているだけです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'KnowNoteはサーバーを立てずに非公開の文書から根拠付きの回答を得たい、モデル接続先をすでに持つ個人向けです。チーム利用、Linux、サポートが必要な場合は他を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — 機能とデータの流れ。2026年12月25日確認。',
          '[KnowNote download page](https://knownote.pages.dev/download/) — 制限と導入手順。2026年12月25日確認。',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README。2026年12月25日確認。',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — バージョン1.5.3（2026年10月2日）。',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — PDF読み順に関する未解決の課題。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Open Notebook](/ja/power-local-llm/open-notebook-review) — 資料とノートを扱うセルフホスト型。',
          '[AnythingLLM](/ja/power-local-llm/anythingllm-review) — ベクトル保存を内蔵する文書チャット。',
          '[Kotaemon](/ja/power-local-llm/kotaemon-review) — ブラウザで根拠付き回答。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote: respostas a partir dos seus documentos',
    seoTitle: 'KnowNote: respostas a partir dos seus documentos',
    intro: 'O KnowNote é um app de desktop gratuito, sob GPL-3.0, para Windows e Macs com Apple Silicon que responde perguntas sobre seus documentos e aponta o trecho usado. Este review se baseia no [site do projeto](https://knownote.pages.dev/), no README, nas versões e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'KnowNote é um app de desktop gratuito que responde com base nos seus documentos e mostra o trecho de cada resposta. Conecta ao Ollama ou a API em nuvem.',
    twitterDescription: 'KnowNote é um app de desktop gratuito que responde com base nos seus documentos e mostra o trecho de cada resposta. Conecta ao Ollama ou a API em nuvem.',
    audience: 'Para estudantes, pesquisadores e quem quer consultar os próprios documentos no próprio computador.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote review',
    targetKeywords: [
      'knownote review',
      'app knownote',
      'knownote alternativa notebooklm',
      'alternativa local ao notebooklm desktop',
      'knownote ollama',
      'perguntar a documentos offline',
      'baixar knownote',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O KnowNote é um app de desktop gratuito que responde a partir dos seus documentos e mostra o trecho de cada resposta.** **É um software em fase inicial, mantido por uma pessoa, e não traz modelo de chat: você conecta um servidor local como o Ollama ou uma API na nuvem.**',
    quickAnswerTop: {
      pt: {
        question: 'O KnowNote funciona offline?',
        answer: 'Importação e busca sim, depois de um primeiro download. Respostas só se o modelo de chat for local.',
        bullets: [
          'Um modelo de embeddings para a busca é baixado no primeiro uso e roda dentro do app.',
          'Com endpoint na nuvem, a pergunta e os trechos recuperados saem do computador.',
          'Os instaladores não têm assinatura de código.',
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
        label: 'Antes de instalar o KnowNote',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o KnowNote?',
        anchor: 'what-is-knownote',
      },
      {
        label: 'Onde baixar',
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
        label: 'Limites e pontos em aberto',
        anchor: 'limits',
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
            text: 'O KnowNote é uma base de conhecimento de desktop que busca nos seus arquivos e deixa um modelo de IA responder com referências.',
          },
          {
            type: 'plain-terms',
            text: 'Você coloca PDFs, documentos Word, slides ou páginas web num caderno, pergunta e confere o trecho citado.',
          },
        ],
        items: [
          'Preço: grátis sob GPL-3.0, sem conta.',
          'Arquivos: PDF, Word, PowerPoint e páginas web.',
          'Plataformas: Windows x64 e Macs com Apple Silicon.',
          'Extras: notas, mapas mentais e servidor MCP somente leitura para agentes.',
          'Atividade: versão 1.5.3, lançada em 2 de outubro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou nem testou o KnowNote. A qualidade da busca e das citações não foi avaliada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o KnowNote',
        content: '**Conte com duas coisas: um modelo de chat próprio e um aviso de segurança na primeira abertura.**',
        items: [
          'O que configurar: no início não há nada. O modelo é adicionado em Settings, depois Models.',
          'Suporte: a [página de download](https://knownote.pages.dev/download/) diz que o app está no começo, é mantido por uma pessoa e não há compromisso de suporte.',
          'Avisos: o Windows SmartScreen sinaliza o instalador, e o macOS bloqueia o app até você remover a quarentena com um comando de Terminal do README.',
          'Alternativas: [Open Notebook](/pt/power-local-llm/open-notebook-review), [AnythingLLM](/pt/power-local-llm/anythingllm-review) ou [Kotaemon](/pt/power-local-llm/kotaemon-review).',
          'O que esta página acrescenta: o que fica local, o que você precisa fornecer e quais versões faltam.',
        ],
        note: 'Lido em 25 de dezembro de 2026. Use o comando do macOS só em arquivo da página oficial de versões.',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'O que é o KnowNote?',
        content: [
          '**O KnowNote divide cada documento em trechos, guarda a posição deles e busca por caderno.** O site indica multilingual-e5-small como modelo de embeddings, para que uma pergunta num idioma encontre trechos em outro.',
          'A etapa de chat é separada: um endpoint compatível com OpenAI, Anthropic ou Google, ou um servidor local.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**Os instaladores vêm do GitHub Releases.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            'Opção': 'Windows x64',
            Detalhes: '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), sem assinatura de código',
          },
          {
            'Opção': 'macOS (Apple Silicon)',
            Detalhes: '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), sem notarização',
          },
          {
            'Opção': 'Linux / Intel Mac',
            Detalhes: 'Sem versão publicada',
          },
          {
            'Opção': 'Site',
            Detalhes: '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            'Opção': 'Página de download',
            Detalhes: '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            'Opção': 'Código-fonte',
            Detalhes: '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: 'Versão analisada: 1.5.3, de 2 de outubro de 2026, a última atualização conferida, portanto sem alerta de projeto parado. O site ainda mostrava 1.3.0 em 25 de dezembro de 2026, então baixe pelo Releases.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Conforme o README e o site; não testado aqui.**',
        ],
        items: [
          '**Busca local** que segue funcionando sem rede depois de baixar o modelo de embeddings.',
          '**Citações de trechos** com a posição no texto extraído.',
          '**Notas estruturadas e mapas mentais** ao lado das fontes.',
          '**MCP via stdio**, somente leitura, com ferramentas para listar, buscar e ler.',
          '**Sem contas e sem telemetria**, segundo o projeto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Documentos, notas e índice ficam no seu computador.** O site diz que só a pergunta e o contexto recuperado vão ao endpoint de modelo configurado.',
          'Não foi encontrada política de privacidade separada no site nem na raiz do repositório.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites e pontos em aberto',
        items: [
          '**Ainda não entregue:** transcrição de áudio, quizzes e slides estão em desenvolvimento, segundo o projeto.',
          '**Layout de PDF:** a ordem de leitura em PDFs com várias colunas é tema de uma [issue aberta](https://github.com/MrSibe/KnowNote/issues/112).',
          '**Um só usuário:** sem sincronização, compartilhamento ou colaboração.',
          '**Não testado:** precisão das citações, velocidade e bibliotecas grandes.',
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
            App: '[Open Notebook](/pt/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, Mac, Linux (Docker)',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Caderno auto-hospedado executado com Docker',
          },
          {
            App: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Chat com documentos com banco vetorial próprio e opção web',
          },
          {
            App: '[Kotaemon](/pt/power-local-llm/kotaemon-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Interface web para respostas com citações',
          },
        ],
        note: 'Confira licenças e plataformas em cada projeto; nenhum foi testado contra o KnowNote.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de Docker ou servidor para o KnowNote?',
            a: 'Não. Segundo o projeto, análise, embeddings e busca rodam dentro do app.',
          },
          {
            q: 'Posso compilar para Linux?',
            a: 'A página de download indica compilar do código; não há versão para Linux.',
          },
          {
            q: 'Um agente de IA pode alterar minha biblioteca via MCP?',
            a: 'Não. O README diz que o servidor é somente leitura, sem ferramenta de escrita.',
          },
          {
            q: 'O KnowNote tem relação com o Google NotebookLM?',
            a: 'Não. O README apenas cita o NotebookLM como inspiração do fluxo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O KnowNote serve a uma pessoa que quer respostas citadas de documentos privados sem servidor e já tem um endpoint de modelo. Equipes, usuários de Linux e quem precisa de suporte devem procurar outra opção.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — recursos e fluxo de dados, lido em 25 de dezembro de 2026.',
          '[KnowNote download page](https://knownote.pages.dev/download/) — limites e instalação, lidos em 25 de dezembro de 2026.',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README, lido em 25 de dezembro de 2026.',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — versão 1.5.3, de 2 de outubro de 2026.',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — issue aberta sobre ordem de leitura em PDF.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Open Notebook](/pt/power-local-llm/open-notebook-review) — caderno auto-hospedado com fontes.',
          '[AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat com documentos e banco vetorial.',
          '[Kotaemon](/pt/power-local-llm/kotaemon-review) — respostas citadas no navegador.',
          '[Diretório de software para LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote: إجابات من مستنداتك الخاصة مجانًا',
    seoTitle: 'KnowNote: إجابات من مستنداتك الخاصة مجانًا',
    intro: 'KnowNote تطبيق سطح مكتب مجاني بترخيص GPL-3.0 لنظام Windows وأجهزة Mac بمعالج Apple Silicon يجيب عن أسئلة حول مستنداتك ويشير إلى المقطع المستخدم. تعتمد المراجعة على [موقع المشروع](https://knownote.pages.dev/) وملف README والإصدارات وقائمة المشكلات، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'KnowNote تطبيق مجاني لسطح المكتب يجيب من مستنداتك ويعرض المقطع الذي تستند إليه كل إجابة. يتصل بخادم محلي مثل Ollama أو بواجهة سحابية.',
    twitterDescription: 'KnowNote تطبيق مجاني لسطح المكتب يجيب من مستنداتك ويعرض المقطع الذي تستند إليه كل إجابة. يتصل بخادم محلي مثل Ollama أو بواجهة سحابية.',
    audience: 'للطلاب والباحثين وكل من يريد سؤال مستنداته على حاسوبه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote review',
    targetKeywords: [
      'knownote review',
      'تطبيق knownote',
      'knownote بديل notebooklm',
      'بديل محلي لـ notebooklm على الحاسوب',
      'knownote ollama',
      'سؤال المستندات دون اتصال',
      'تنزيل knownote',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNote تطبيق سطح مكتب مجاني يجيب من مستنداتك ويعرض المقطع وراء كل إجابة.** **وهو برنامج في مرحلة مبكرة يشرف عليه شخص واحد ولا يتضمن نموذج محادثة: توصل خادمًا محليًا مثل Ollama أو واجهة API سحابية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل KnowNote دون اتصال؟',
        answer: 'الاستيراد والبحث نعم بعد تنزيل أول. أما الإجابات فقط إذا كان نموذج المحادثة محليًا.',
        bullets: [
          'يُنزَّل نموذج تضمين للبحث عند أول استخدام ثم يعمل داخل التطبيق.',
          'مع نقطة نهاية سحابية يغادر سؤالك والمقاطع المسترجعة الحاسوب.',
          'المثبتات غير موقّعة برمجيًا.',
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
        label: 'قبل تثبيت KnowNote',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو KnowNote؟',
        anchor: 'what-is-knownote',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الحدود والنقاط المفتوحة',
        anchor: 'limits',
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
            text: 'KnowNote قاعدة معرفة لسطح المكتب تبحث في ملفاتك وتترك لنموذج ذكاء اصطناعي الإجابة مع المراجع.',
          },
          {
            type: 'plain-terms',
            text: 'تضع ملفات PDF وWord والعروض وصفحات الويب في دفتر، وتسأل، ثم تتحقق من المقطع المقتبس.',
          },
        ],
        items: [
          'السعر: مجاني بترخيص GPL-3.0 ودون حساب.',
          'الملفات: PDF وWord وPowerPoint وصفحات الويب.',
          'المنصات: Windows x64 وأجهزة Mac بمعالج Apple Silicon.',
          'إضافات: ملاحظات وخرائط ذهنية وخادم MCP للقراءة فقط للوكلاء.',
          'النشاط: الإصدار 1.5.3 الصادر في 2 أكتوبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق KnowNote ولم تختبره، ولم تُقيَّم جودة البحث والاقتباس.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت KnowNote',
        content: '**احسب حساب أمرين: نموذج محادثة خاص بك، وتحذير أمني عند أول تشغيل.**',
        items: [
          'الإعداد: لا شيء مضبوط في البداية. تضيف النموذج من Settings ثم Models.',
          'الدعم: تصف [صفحة التنزيل](https://knownote.pages.dev/download/) التطبيق بأنه في مرحلة مبكرة يشرف عليه شخص واحد دون التزام بالدعم.',
          'التحذيرات: ينبّه Windows SmartScreen إلى المثبّت، ويمنع macOS التشغيل حتى تزيل علامة العزل بأمر في Terminal من README.',
          'البدائل: [Open Notebook](/ar/power-local-llm/open-notebook-review) أو [AnythingLLM](/ar/power-local-llm/anythingllm-review) أو [Kotaemon](/ar/power-local-llm/kotaemon-review).',
          'ما تضيفه هذه الصفحة: ما يبقى محليًا وما عليك توفيره والنسخ غير المتاحة.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026. طبّق أمر macOS على ملف من صفحة الإصدارات الرسمية فقط.',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'ما هو KnowNote؟',
        content: [
          '**يقسّم KnowNote كل مستند إلى مقاطع ويحفظ موضعها ويبحث فيها لكل دفتر على حدة.** ويذكر الموقع أن نموذج التضمين هو multilingual-e5-small، فيمكن لسؤال بلغة أن يجد مقطعًا بلغة أخرى.',
          'مرحلة المحادثة منفصلة: نقطة نهاية متوافقة مع OpenAI أو Anthropic أو Google، أو خادم محلي.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تأتي المثبتات من GitHub Releases.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'Windows x64',
            'التفاصيل': '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), دون توقيع برمجي',
          },
          {
            'الخيار': 'macOS (Apple Silicon)',
            'التفاصيل': '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), دون توثيق Apple',
          },
          {
            'الخيار': 'Linux / Intel Mac',
            'التفاصيل': 'لا توجد نسخة منشورة',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'التفاصيل': '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            'الخيار': 'صفحة التنزيل',
            'التفاصيل': '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: 'الإصدار المُراجَع: 1.5.3 بتاريخ 2 أكتوبر 2026، وهو آخر تحديث جرى التحقق منه، لذا لا يوجد تحذير بتوقف المشروع. كان الموقع يعرض 1.3.0 في 25 ديسمبر 2026، فنزّل الملف من Releases.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**من README والموقع، ولم يُختبر هنا.**',
        ],
        items: [
          '**بحث محلي** يستمر دون شبكة بعد تنزيل نموذج التضمين.',
          '**اقتباس المقاطع** مع موضعها في النص المستخرج.',
          '**ملاحظات منظمة وخرائط ذهنية** بجانب المصادر.',
          '**MCP عبر stdio** للقراءة فقط مع أدوات للسرد والبحث والقراءة.',
          '**دون حسابات ولا قياس عن بُعد** بحسب المشروع.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تبقى المستندات والملاحظات وفهرس البحث على جهازك.** يقول الموقع إن السؤال والسياق المسترجع فقط يذهبان إلى نقطة النموذج التي تضبطها.',
          'لم يُعثر على سياسة خصوصية مستقلة في الموقع ولا في جذر المستودع.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'الحدود والنقاط المفتوحة',
        items: [
          '**لم تُطرح بعد:** تفريغ الصوت والاختبارات وإنشاء الشرائح قيد التطوير بحسب المشروع.',
          '**تخطيط PDF:** ترتيب القراءة في ملفات PDF متعددة الأعمدة موضوع [مشكلة مفتوحة](https://github.com/MrSibe/KnowNote/issues/112).',
          '**مستخدم واحد:** لا مزامنة ولا مشاركة ولا تعاون.',
          '**لم يُختبر:** دقة الاقتباس والسرعة والمكتبات الكبيرة.',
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
            'التطبيق': '[Open Notebook](/ar/power-local-llm/open-notebook-review)',
            'المنصات': 'Windows, Mac, Linux (Docker)',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دفتر مستضاف ذاتيًا يعمل عبر Docker',
          },
          {
            'التطبيق': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'المنصات': 'Mac, Windows, Linux, web',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'محادثة مستندات مع مخزن متجهات مدمج وخيار ويب',
          },
          {
            'التطبيق': '[Kotaemon](/ar/power-local-llm/kotaemon-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'واجهة ويب لإجابات موثقة بالاقتباس',
          },
        ],
        note: 'تحقق من الترخيص والمنصات في صفحة كل مشروع، فلم يُختبر أي منها مقابل KnowNote.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج KnowNote إلى Docker أو خادم؟',
            a: 'لا. يقول المشروع إن التحليل والتضمين والبحث تعمل داخل التطبيق.',
          },
          {
            q: 'هل يمكن بناؤه لنظام Linux؟',
            a: 'تشير صفحة التنزيل إلى البناء من الشيفرة، ولا يوجد إصدار لـ Linux.',
          },
          {
            q: 'هل يستطيع وكيل ذكاء اصطناعي تغيير مكتبتي عبر MCP؟',
            a: 'لا. يقول README إن الخادم للقراءة فقط دون أداة كتابة.',
          },
          {
            q: 'هل لـ KnowNote علاقة بـ Google NotebookLM؟',
            a: 'لا. يذكر README‏ NotebookLM مصدر إلهام لطريقة العمل فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب KnowNote فردًا يريد إجابات موثقة من مستندات خاصة دون خادم ولديه نقطة نموذج. أما الفرق ومستخدمو Linux ومن يحتاج إلى دعم فليبحثوا عن غيره.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — الميزات وتدفق البيانات، قُرئ في 25 ديسمبر 2026.',
          '[KnowNote download page](https://knownote.pages.dev/download/) — الحدود والتثبيت، قُرئ في 25 ديسمبر 2026.',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README، قُرئ في 25 ديسمبر 2026.',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — الإصدار 1.5.3 بتاريخ 2 أكتوبر 2026.',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — مشكلة مفتوحة حول ترتيب قراءة PDF.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Open Notebook](/ar/power-local-llm/open-notebook-review) — دفتر مستضاف ذاتيًا مع المصادر.',
          '[AnythingLLM](/ar/power-local-llm/anythingllm-review) — محادثة مستندات مع مخزن متجهات.',
          '[Kotaemon](/ar/power-local-llm/kotaemon-review) — إجابات موثقة في المتصفح.',
          '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote：基于你自己文档作答的免费应用',
    seoTitle: 'KnowNote：基于你自己文档作答的免费应用',
    intro: 'KnowNote 是面向 Windows 和 Apple Silicon Mac 的免费桌面应用，采用 GPL-3.0 许可证，可回答关于你自有文档的问题并指出所依据的段落。本文依据 2026年12月25日读取的[项目网站](https://knownote.pages.dev/zh/)、README、发布记录和问题列表编写；PromptQuorum 未安装或测试过。',
    metaDescription: 'KnowNote 是免费的桌面应用，根据你的文档作答，并显示每个回答背后的原文段落。可连接 Ollama 等本地服务器或云端 API。',
    twitterDescription: 'KnowNote 是免费的桌面应用，根据你的文档作答，并显示每个回答背后的原文段落。可连接 Ollama 等本地服务器或云端 API。',
    audience: '希望在自己电脑上向文档提问的学生、研究人员等用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote 评测',
    targetKeywords: [
      'knownote 评测',
      'knownote 应用',
      'knownote notebooklm 替代',
      '本地 notebooklm 替代 桌面版',
      'knownote ollama',
      '离线文档问答',
      'knownote 下载',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNote 是一款免费桌面应用，根据你的文档回答问题，并显示每个回答依据的段落。** **它是由一个人维护的早期软件，不含聊天模型：需要连接 Ollama 等本地服务器或云端 API。**',
    quickAnswerTop: {
      zh: {
        question: 'KnowNote 能离线使用吗？',
        answer: '首次下载后，导入和检索可以离线；只有聊天模型在本地运行时，回答才能离线。',
        bullets: [
          '检索用的嵌入模型在首次使用时下载，之后在应用内运行。',
          '使用云端接口时，问题和检索到的段落会离开电脑。',
          '安装包没有代码签名。',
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
        label: '安装 KnowNote 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'KnowNote 是什么？',
        anchor: 'what-is-knownote',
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
        label: '限制与未确认事项',
        anchor: 'limits',
      },
      {
        label: '同类应用与替代方案',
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
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'KnowNote 是一款桌面知识库，检索你的文件并让 AI 模型带引用作答。',
          },
          {
            type: 'plain-terms',
            text: '把 PDF、Word、幻灯片或网页放进笔记本，提问后核对引用的原文段落。',
          },
        ],
        items: [
          '价格：按 GPL-3.0 免费，无需账户。',
          '文件：PDF、Word、PowerPoint 和网页。',
          '平台：Windows x64 与 Apple Silicon Mac。',
          '附加功能：笔记、思维导图和供智能体使用的只读 MCP 服务器。',
          '活跃度：版本 1.5.3，发布于 2026年10月2日。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装或测试 KnowNote，未评估检索和引用质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 KnowNote 之前',
        content: '**请预留两件事：自备聊天模型，以及首次启动时的安全警告。**',
        items: [
          '需要配置：初始没有任何设置，在 Settings 的 Models 中添加模型。',
          '支持：[下载页面](https://knownote.pages.dev/zh/download/)称应用处于早期阶段，由一个人维护，不承诺提供支持。',
          '警告：Windows SmartScreen 会拦截安装程序；macOS 需按 README 在终端执行命令移除隔离标记后才能打开。',
          '替代选择：[Open Notebook](/zh/power-local-llm/open-notebook-review)、[AnythingLLM](/zh/power-local-llm/anythingllm-review) 或 [Kotaemon](/zh/power-local-llm/kotaemon-review)。',
          '本页补充：哪些内容留在本地、你需要自备什么、缺少哪些版本。',
        ],
        note: '读取日期：2026年12月25日。macOS 命令只应用于官方 Releases 页面下载的文件。',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'KnowNote 是什么？',
        content: [
          '**KnowNote 把文档切分成段落，记录位置，并按笔记本分别检索。** 网站称嵌入模型为 multilingual-e5-small，因此用一种语言提问可以找到另一种语言的段落。',
          '作答的聊天环节是独立的：可用 OpenAI、Anthropic 或 Google 兼容接口，或本地服务器。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**安装包来自 GitHub Releases。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'Windows x64',
            '说明': '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), 无代码签名',
          },
          {
            '项目': 'macOS (Apple Silicon)',
            '说明': '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), 未经公证',
          },
          {
            '项目': 'Linux / Intel Mac',
            '说明': '无发布版本',
          },
          {
            '项目': '官网',
            '说明': '[knownote.pages.dev](https://knownote.pages.dev/zh/)',
          },
          {
            '项目': '下载页面',
            '说明': '[knownote.pages.dev/download](https://knownote.pages.dev/zh/download/)',
          },
          {
            '项目': '源代码',
            '说明': '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: '评测版本：1.5.3（2026年10月2日），为本次核实到的最新更新，因此不显示项目停更警告。截至 2026年12月25日网站仍显示 1.3.0，请从 Releases 下载。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下来自 README 和网站，本站未测试。**',
        ],
        items: [
          '**本地检索**：嵌入模型下载后，断网也能工作。',
          '**段落引用**：同时记录其在提取文本中的位置。',
          '**结构化笔记和思维导图**，与资料并排。',
          '**stdio 方式的 MCP**：只读，提供列出、搜索和读取工具。',
          '**无账户、无遥测**，据项目方说明。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**文档、笔记和检索索引保存在你的电脑上。** 网站称只有问题和检索到的上下文会发送到你配置的模型接口。',
          '网站和代码库根目录中未找到单独的隐私政策。',
        ],
      },
      limits: {
        id: 'limits',
        title: '限制与未确认事项',
        items: [
          '**尚未提供：**音频转写、测验和幻灯片生成据称仍在开发中。',
          '**PDF 版面：**多栏 PDF 的阅读顺序是一个[未关闭的问题](https://github.com/MrSibe/KnowNote/issues/112)。',
          '**单用户：**没有同步、分享或协作。',
          '**未测试：**引用准确度、速度和大型资料库。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类应用与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Open Notebook](/zh/power-local-llm/open-notebook-review)',
            '平台': 'Windows, Mac, Linux (Docker)',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '用 Docker 运行的自托管笔记本',
          },
          {
            '应用': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '平台': 'Mac, Windows, Linux, web',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '内置向量存储、另有网页版的文档问答',
          },
          {
            '应用': '[Kotaemon](/zh/power-local-llm/kotaemon-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '提供带引用回答的网页界面',
          },
        ],
        note: '请在各项目页面核实许可证和平台；本文未与 KnowNote 对比实测。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'KnowNote 需要 Docker 或服务器吗？',
            a: '不需要。项目方称解析、嵌入和检索都在桌面应用内运行。',
          },
          {
            q: '可以编译 Linux 版吗？',
            a: '下载页面建议从源码构建，目前没有 Linux 发布版。',
          },
          {
            q: 'AI 智能体能通过 MCP 修改我的资料库吗？',
            a: '不能。README 称该服务器只读，没有写入工具。',
          },
          {
            q: 'KnowNote 与 Google NotebookLM 有关系吗？',
            a: '没有。README 仅将 NotebookLM 列为工作方式的灵感来源。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'KnowNote 适合想不搭服务器就从私人文档中获得带出处回答、且已有模型接口的个人用户。团队、Linux 用户和需要支持的人应另选工具。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — 功能与数据流向，2026年12月25日读取。',
          '[KnowNote download page](https://knownote.pages.dev/download/) — 限制与安装步骤，2026年12月25日读取。',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README，2026年12月25日读取。',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — 版本 1.5.3，2026年10月2日。',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — 关于 PDF 阅读顺序的未关闭问题。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Open Notebook](/zh/power-local-llm/open-notebook-review) — 带资料来源的自托管笔记本。',
          '[AnythingLLM](/zh/power-local-llm/anythingllm-review) — 内置向量存储的文档问答。',
          '[Kotaemon](/zh/power-local-llm/kotaemon-review) — 浏览器中的带引用回答。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    theme: 'RAG & Document Chat',
    title: 'KnowNote: 내 문서로 답하는 무료 앱',
    seoTitle: 'KnowNote: 내 문서로 답하는 무료 앱',
    intro: 'KnowNote는 Windows와 Apple Silicon Mac용 GPL-3.0 무료 데스크톱 앱으로, 내 문서에 대한 질문에 답하고 근거 구절을 표시합니다. 이 리뷰는 2026년 12월 25일에 확인한 [프로젝트 웹사이트](https://knownote.pages.dev/), README, 릴리스, 이슈 목록을 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'KnowNote는 내 문서에서 답을 찾아 주고 각 답변의 근거 구절을 보여 주는 무료 데스크톱 앱입니다. Ollama 같은 로컬 서버나 클라우드 API에 연결합니다.',
    twitterDescription: 'KnowNote는 내 문서에서 답을 찾아 주고 각 답변의 근거 구절을 보여 주는 무료 데스크톱 앱입니다. Ollama 같은 로컬 서버나 클라우드 API에 연결합니다.',
    audience: '내 컴퓨터에서 내 문서에 질문하려는 학생, 연구자 등을 위한 글입니다.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'knownote 리뷰',
    targetKeywords: [
      'knownote 리뷰',
      'knownote 앱',
      'knownote notebooklm 대안',
      '로컬 notebooklm 대안 데스크톱',
      'knownote ollama',
      '오프라인 문서 질의',
      'knownote 다운로드',
    ],
    current_models_mentioned: [
      'multilingual-e5-small',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**KnowNote는 내 문서를 바탕으로 답하고 답변마다 근거 구절을 보여 주는 무료 데스크톱 앱입니다.** **한 사람이 관리하는 초기 단계 소프트웨어이며 채팅 모델이 없어 Ollama 같은 로컬 서버나 클라우드 API를 연결해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'KnowNote는 오프라인에서 작동합니까?',
        answer: '첫 다운로드 후 가져오기와 검색은 됩니다. 답변은 채팅 모델이 로컬일 때만 가능합니다.',
        bullets: [
          '검색용 임베딩 모델은 처음 사용할 때 내려받아 앱 안에서 실행됩니다.',
          '클라우드 엔드포인트를 쓰면 질문과 검색된 구절이 컴퓨터 밖으로 나갑니다.',
          '설치 파일에 코드 서명이 없습니다.',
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
        label: 'KnowNote 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'KnowNote란?',
        anchor: 'what-is-knownote',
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
        label: '한계와 미확인 사항',
        anchor: 'limits',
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
            text: 'KnowNote는 내 파일을 검색하고 AI 모델이 출처와 함께 답하게 하는 데스크톱 지식 베이스입니다.',
          },
          {
            type: 'plain-terms',
            text: 'PDF, Word, 슬라이드, 웹 페이지를 노트북에 넣고 질문한 뒤 인용된 구절을 확인합니다.',
          },
        ],
        items: [
          '가격: GPL-3.0 무료, 계정 불필요.',
          '파일: PDF, Word, PowerPoint, 웹 페이지.',
          '플랫폼: Windows x64와 Apple Silicon Mac.',
          '추가 기능: 노트, 마인드맵, 에이전트용 읽기 전용 MCP 서버.',
          '활동: 2026년 10월 2일 출시 버전 1.5.3.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 KnowNote를 설치하거나 테스트하지 않았으며 검색·인용 품질을 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'KnowNote 설치 전 확인 사항',
        content: '**직접 쓸 채팅 모델과 첫 실행 시 보안 경고, 두 가지를 대비하십시오.**',
        items: [
          '설정: 처음에는 아무것도 없습니다. Settings의 Models에서 모델을 추가합니다.',
          '지원: [다운로드 페이지](https://knownote.pages.dev/download/)는 초기 단계이며 한 사람이 관리하고 지원을 약속하지 않는다고 밝힙니다.',
          '경고: Windows SmartScreen이 설치 파일을 경고하며, macOS는 README의 터미널 명령으로 격리 속성을 제거해야 실행됩니다.',
          '대안: [Open Notebook](/ko/power-local-llm/open-notebook-review), [AnythingLLM](/ko/power-local-llm/anythingllm-review), [Kotaemon](/ko/power-local-llm/kotaemon-review).',
          '이 페이지의 추가 정보: 로컬에 남는 것, 직접 준비할 것, 없는 빌드를 정리했습니다.',
        ],
        note: '2026년 12월 25일 확인. macOS 명령은 공식 Releases 페이지의 파일에만 사용하십시오.',
      },
      overview: {
        id: 'what-is-knownote',
        title: 'KnowNote란?',
        content: [
          '**KnowNote는 문서를 구절로 나누고 위치를 기록해 노트북별로 검색합니다.** 사이트는 임베딩 모델을 multilingual-e5-small로 밝혀, 한 언어의 질문으로 다른 언어의 구절을 찾을 수 있다고 설명합니다.',
          '답변 단계는 별도이며 OpenAI, Anthropic, Google 호환 엔드포인트나 로컬 서버를 사용합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드',
        content: [
          '**설치 파일은 GitHub Releases에서 받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Windows x64',
            '내용': '[knownote-1.5.3-setup.exe](https://github.com/MrSibe/KnowNote/releases/latest), 코드 서명 없음',
          },
          {
            '항목': 'macOS (Apple Silicon)',
            '내용': '[knownote-1.5.3-arm64.dmg](https://github.com/MrSibe/KnowNote/releases/latest), 공증 없음',
          },
          {
            '항목': 'Linux / Intel Mac',
            '내용': '배포 빌드 없음',
          },
          {
            '항목': '웹사이트',
            '내용': '[knownote.pages.dev](https://knownote.pages.dev/)',
          },
          {
            '항목': '다운로드 페이지',
            '내용': '[knownote.pages.dev/download](https://knownote.pages.dev/download/)',
          },
          {
            '항목': '소스 코드',
            '내용': '[MrSibe/KnowNote](https://github.com/MrSibe/KnowNote)',
          },
        ],
        note: '검토 버전: 2026년 10월 2일의 1.5.3이며 확인한 최신 업데이트이므로 개발 중단 경고는 없습니다. 2026년 12월 25일 사이트는 여전히 1.3.0을 표시하므로 Releases에서 받으십시오.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**README와 사이트 내용이며 여기서 테스트하지 않았습니다.**',
        ],
        items: [
          '**로컬 검색:** 임베딩 모델을 받은 뒤에는 네트워크 없이도 작동합니다.',
          '**구절 인용:** 추출 텍스트 내 위치까지 기록합니다.',
          '**구조화된 노트와 마인드맵**을 자료 옆에 둡니다.',
          '**stdio MCP:** 읽기 전용이며 목록, 검색, 읽기 도구를 제공합니다.',
          '**계정과 원격 수집이 없다**고 프로젝트는 밝힙니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**문서, 노트, 검색 색인은 내 컴퓨터에 남습니다.** 사이트에 따르면 질문과 검색된 문맥만 설정한 모델 엔드포인트로 전송됩니다.',
          '웹사이트와 저장소 루트에서 별도의 개인정보 처리방침은 찾지 못했습니다.',
        ],
      },
      limits: {
        id: 'limits',
        title: '한계와 미확인 사항',
        items: [
          '**미제공:** 음성 받아쓰기, 퀴즈, 슬라이드 생성은 개발 중이라고 합니다.',
          '**PDF 레이아웃:** 다단 PDF의 읽기 순서는 [열린 이슈](https://github.com/MrSibe/KnowNote/issues/112)로 남아 있습니다.',
          '**1인용:** 동기화, 공유, 협업이 없습니다.',
          '**미검증:** 인용 정확도, 속도, 대용량 자료.',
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
            '앱': '[Open Notebook](/ko/power-local-llm/open-notebook-review)',
            '플랫폼': 'Windows, Mac, Linux (Docker)',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Docker로 실행하는 셀프호스팅 노트북',
          },
          {
            '앱': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '플랫폼': 'Mac, Windows, Linux, web',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '벡터 저장소를 내장하고 웹 옵션이 있는 문서 채팅',
          },
          {
            '앱': '[Kotaemon](/ko/power-local-llm/kotaemon-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '인용이 달린 답변을 제공하는 웹 화면',
          },
        ],
        note: '라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하십시오. KnowNote와의 비교 테스트는 없었습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'KnowNote에 Docker나 서버가 필요합니까?',
            a: '아닙니다. 프로젝트에 따르면 분석, 임베딩, 검색이 앱 안에서 실행됩니다.',
          },
          {
            q: 'Linux용으로 빌드할 수 있습니까?',
            a: '다운로드 페이지는 소스 빌드를 안내하며 Linux 배포판은 없습니다.',
          },
          {
            q: 'AI 에이전트가 MCP로 내 자료를 바꿀 수 있습니까?',
            a: '아닙니다. README에 따르면 서버는 읽기 전용이며 쓰기 도구가 없습니다.',
          },
          {
            q: 'KnowNote는 Google NotebookLM과 관련이 있습니까?',
            a: '아닙니다. README는 작업 방식의 영감으로만 언급합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'KnowNote는 서버 없이 개인 문서에서 출처 있는 답을 원하고 모델 엔드포인트가 이미 있는 개인에게 맞습니다. 팀, Linux 사용자, 지원이 필요한 경우는 다른 도구를 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[KnowNote website](https://knownote.pages.dev/) — 기능과 데이터 흐름. 2026년 12월 25일 확인.',
          '[KnowNote download page](https://knownote.pages.dev/download/) — 한계와 설치 절차. 2026년 12월 25일 확인.',
          '[KnowNote README](https://github.com/MrSibe/KnowNote) — README. 2026년 12월 25일 확인.',
          '[KnowNote releases](https://github.com/MrSibe/KnowNote/releases/latest) — 버전 1.5.3, 2026년 10월 2일.',
          '[Issue 112: PDF reading order](https://github.com/MrSibe/KnowNote/issues/112) — PDF 읽기 순서에 관한 열린 이슈.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Open Notebook](/ko/power-local-llm/open-notebook-review) — 자료를 담는 셀프호스팅 노트북.',
          '[AnythingLLM](/ko/power-local-llm/anythingllm-review) — 벡터 저장소를 갖춘 문서 채팅.',
          '[Kotaemon](/ko/power-local-llm/kotaemon-review) — 브라우저에서 인용 답변.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
