// Docling Studio Review
// Slug: docling-studio-review
// Sources read 2026-12-25, no hands-on testing: https://github.com/scub-france/Docling-Studio , https://scub-france.github.io/docling-Studio/getting-started/ , https://scub-france.github.io/docling-Studio/mcp-server/ , https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6
// Facts and notes: docs/name-search-facts/docling-studio.md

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
    theme: 'RAG & Document Chat',
    originalSource: 'https://github.com/scub-france/Docling-Studio',
    nugget: {
      angle: 'Ask is hidden until you turn it on',
      fact: 'The question-answering feature is hidden by default and appears only when the backend runs with ASK_MODE=visible; a written answer also needs Ollama with a model.',
      sourceUrl: 'https://scub-france.github.io/docling-Studio/getting-started/',
      readDate: '2026-12-25',
    },
    title: 'Docling Studio: Ask Is Hidden Until You Turn It On',
    seoTitle: 'Docling Studio: Ask Is Hidden Until You Turn It On',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/) is an MIT-licensed web app that shows what [Docling](/power-local-llm/docling-review) extracted from your PDFs, with a box around every element on the page. Version v0.7.6 was released on 22 December 2026. This review is based on the [README](https://github.com/scub-france/Docling-Studio), the documentation and the releases; PromptQuorum has not installed or tested it.',
    metaDescription: 'Docling Studio hides its Ask feature until you set ASK_MODE=visible, and MCP runs without authentication. Docker setup, limits and alternatives.',
    twitterDescription: 'Docling Studio review: see what Docling extracted from a PDF. Ask is off by default and MCP has no authentication.',
    audience: 'Developers and teams who want to check document extraction results before they use them with an AI model.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio Review',
    targetKeywords: [
      'docling studio',
      'docling studio review',
      'docling gui',
      'docling web ui',
      'pdf bounding box viewer',
      'docling mcp server',
      'chunkless rag',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studio is a self-hosted web app that lets you inspect and correct what Docling read from a PDF.** **Its question-answering feature, Ask, stays hidden until the backend runs with `ASK_MODE=visible`.**',
    quickAnswerTop: {
      en: {
        question: 'Can you ask questions about a PDF right after installing?',
        answer: 'Not with the default settings. The documentation says Ask is hidden until `ASK_MODE=visible` is set, and a written answer also needs Ollama with a model.',
        bullets: [
          'Runs with one Docker command; the docs say no GPU is needed.',
          'Imports PDFs only.',
          'Agents can read documents over MCP.',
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
        label: 'Before You Install Docling Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Docling Studio?',
        anchor: 'what-is-docling-studio',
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
            text: 'Docling Studio runs Docling on your PDFs and draws the box of every detected element next to the document tree.',
          },
          {
            type: 'plain-terms',
            text: 'You upload a PDF, see what the software recognised as titles, tables or text, fix mistakes and export the result.',
          },
        ],
        items: [
          'Maintenance: v0.7.6 came out on 22 December 2026, so no stale-project warning applies.',
          'Separate project: it is a web interface around Docling, not the Docling library itself.',
          'Security: the MCP server is on by default and has no authentication.',
          'License: MIT, free.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the README, documentation and release notes. PromptQuorum parsed no documents and measured nothing.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Docling Studio',
        content: '**Check these before you point it at real documents.**',
        items: [
          'Ask: hidden by default. Without a model it only finds matching sections; with Ollama it also writes an answer with quotes.',
          'MCP: on by default with no authentication, so the documentation says to keep port 3000 private; you can switch it off in Settings.',
          'Data: with plain `docker run`, documents are lost when the container is removed unless you mount volumes.',
          'Demo: the [Hugging Face Space](https://pier-jean-docling-studio.hf.space/) is hosted by others than you; do not upload confidential files to it.',
          'Alternative: if you only need conversion in a script, use [Docling](/power-local-llm/docling-review) directly.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Docling Studio.',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'What Is Docling Studio?',
        content: [
          '**Docling Studio puts a visual interface on top of Docling’s document parsing.** The project is maintained on [GitHub](https://github.com/scub-france/Docling-Studio) by the scub-france organisation and can run Docling inside its container or on your own Docling Serve server.',
          'You can edit the extracted text and structure, with a saved edit history, and export Markdown, Docling JSON or DocLang.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**The project ships container images, not a desktop installer.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Docker image',
            'How to get it': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            Option: 'Docker Compose',
            'How to get it': 'Build from source, see [Get started](https://scub-france.github.io/docling-Studio/getting-started/)',
          },
          {
            Option: 'Website',
            'How to get it': '[Project documentation](https://scub-france.github.io/docling-Studio/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            Option: 'Privacy',
            'How to get it': 'No separate privacy policy found',
          },
        ],
        note: 'The first analysis takes longer because Docling downloads its models from Hugging Face at that moment.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        itemHeadings: true,
        content: ['**You need Docker; the documentation asks for at least 6 GB of memory for it.**'],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Container runtime',
            'What the sources say': 'Docker on Intel or ARM, Apple Silicon included',
          },
          {
            Item: 'Memory for Docker',
            'What the sources say': 'At least 6 GB, 8 GB is better',
          },
          {
            Item: 'GPU',
            'What the sources say': 'Not needed',
          },
          {
            Item: 'Upload limit',
            'What the sources say': '50 MB per file unless changed',
          },
          {
            Item: 'Ask answers',
            'What the sources say': 'Ollama with a downloaded model',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Sources Describe',
        items: [
          '**Element view.** Boxes for titles, paragraphs, tables and pictures; element types can be hidden.',
          '**Editing.** Corrections to text and structure with a history of each change.',
          '**MCP.** Agents read only the sections they need under a token budget and cite passages the server verifies.',
          '**Export.** Markdown, Docling JSON and DocLang.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Parsing runs in your own container or on your own Docling Serve server.** An MCP client may send what it reads to its own model provider. PromptQuorum has not inspected the app’s network traffic.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Extraction accuracy.** We ran no documents through it.',
          '**Other languages.** The documentation says the default section ranking model is trained on English.',
          '**Security review.** We found no statement about an outside audit; do not expose the service to untrusted networks.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers building pipelines** who want to see parsing mistakes on the page.',
          '**Agent users** who want page-level citations without a vector database.',
          '**Not for** people who want a one-click desktop app or need Word or image uploads.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Docling](/power-local-llm/docling-review)',
            Platforms: 'Linux, Mac, Windows',
            'Price / license': 'Free / MIT',
            'Key difference': 'The underlying library and command-line tool, more input formats',
          },
          {
            App: '[OpenDataLoader PDF](/power-local-llm/opendataloader-pdf-review)',
            Platforms: 'Linux, Mac, Windows',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'PDF parser with structured output for RAG pipelines',
          },
          {
            App: '[MinerU](/power-local-llm/mineru-review)',
            Platforms: 'Linux, Mac, Windows',
            'Price / license': 'Free / MinerU Open Source License',
            'Key difference': 'Parser for PDF, Office, EPUB, HTML and images',
          },
        ],
        note: 'Check current price, license and platforms on each app\'s own page; none of these was tested against Docling Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Docling Studio made by the Docling project?',
            a: 'It is published by scub-france under its own repository; the sources read here describe it as powered by Docling.',
          },
          {
            q: 'Does it use embeddings or a vector store?',
            a: 'The MCP document server is described as working without chunks, embeddings or a vector store.',
          },
          {
            q: 'Can I use my own Docling server?',
            a: 'Yes, the `latest-remote` image sends PDFs to a Docling Serve address you set.',
          },
          {
            q: 'Why is the interface in French?',
            a: 'The documentation says French is the default; switch the language to EN in the settings.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Docling Studio fills a clear gap: seeing on the page what a parser recognised, and correcting it. Releases are recent and the license is permissive. Before using it with sensitive material, keep the port private or turn MCP off, and do not expect the question feature until you enable it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README and documentation: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — read 25 December 2026.',
          '[Documentation: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — read 25 December 2026.',
          '[Documentation: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — read 25 December 2026.',
          '[Release page: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Docling: Review](/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: Review](/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: Review](/power-local-llm/mineru-review)',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Docling Studio: Ask Is Hidden Until You Turn It On',
      description: 'Docling Studio hides its Ask feature until you set ASK_MODE=visible, and MCP runs without authentication. Docker setup, limits and alternatives.',
      url: 'https://www.promptquorum.com/power-local-llm/docling-studio-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers and teams who check document extraction results before using them in AI pipelines',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Docling Studio',
        },
        {
          '@type': 'Thing',
          name: 'Docling',
        },
        {
          '@type': 'Thing',
          name: 'Document parsing',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/docling-studio-review',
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
          name: 'Docling Studio Review',
          item: 'https://www.promptquorum.com/power-local-llm/docling-studio-review',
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
    title: 'Docling Studio: Ask ist erst nach Aktivierung sichtbar',
    seoTitle: 'Docling Studio: Ask ist erst nach Aktivierung sichtbar',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/) ist eine Web-App unter MIT-Lizenz, die zeigt, was [Docling](/de/power-local-llm/docling-review) aus Ihren PDFs gelesen hat, mit einem Rahmen um jedes Element. Version v0.7.6 erschien am 22. Dezember 2026. Die Rezension stützt sich auf das [README](https://github.com/scub-france/Docling-Studio), die Dokumentation und die Releases; PromptQuorum hat die App nicht installiert oder getestet.',
    metaDescription: 'Docling Studio zeigt Ask erst mit ASK_MODE=visible, und MCP läuft ohne Anmeldung. Einrichtung mit Docker, Grenzen, Datenhaltung und Alternativen.',
    twitterDescription: 'Docling Studio: sehen, was Docling aus PDFs liest. Ask ist standardmäßig aus, MCP ohne Anmeldung.',
    audience: 'Entwickler und Teams, die Extraktionsergebnisse prüfen wollen, bevor sie diese mit einem KI-Modell nutzen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio Rezension',
    targetKeywords: [
      'docling studio',
      'docling studio rezension',
      'docling gui',
      'docling weboberfläche',
      'pdf bounding box anzeige',
      'docling mcp server',
      'rag ohne chunks',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studio ist eine selbst gehostete Web-App, mit der Sie prüfen und korrigieren, was Docling aus einem PDF gelesen hat.** **Die Fragefunktion Ask bleibt verborgen, bis das Backend mit `ASK_MODE=visible` läuft.**',
    quickAnswerTop: {
      de: {
        question: 'Kann man direkt nach der Installation Fragen zu einem PDF stellen?',
        answer: 'Mit den Standardwerten nicht. Laut Dokumentation erscheint Ask erst mit `ASK_MODE=visible`, und eine ausformulierte Antwort braucht zusätzlich Ollama mit einem Modell.',
        bullets: [
          'Start mit einem Docker-Befehl; laut Doku ohne GPU.',
          'Importiert nur PDFs.',
          'Agenten lesen Dokumente über MCP.',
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
        label: 'Bevor Sie Docling Studio installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Docling Studio?',
        anchor: 'what-is-docling-studio',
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
            text: 'Docling Studio führt Docling auf Ihren PDFs aus und zeichnet jedes erkannte Element als Rahmen neben den Dokumentbaum.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden ein PDF hoch, sehen, was als Überschrift, Tabelle oder Text erkannt wurde, korrigieren Fehler und exportieren das Ergebnis.',
          },
        ],
        items: [
          'Pflege: v0.7.6 erschien am 22. Dezember 2026, daher keine Warnung vor veralteten Projekten.',
          'Eigenes Projekt: eine Oberfläche rund um Docling, nicht die Bibliothek selbst.',
          'Sicherheit: Der MCP-Server ist standardmäßig aktiv und hat keine Authentifizierung.',
          'Lizenz: MIT, kostenlos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind README, Dokumentation und Release Notes. PromptQuorum hat keine Dokumente verarbeitet und nichts gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Docling Studio installieren',
        content: '**Vor echten Dokumenten prüfen:**',
        items: [
          'Ask: standardmäßig verborgen. Ohne Modell findet es nur passende Abschnitte, mit Ollama schreibt es auch eine Antwort mit Zitaten.',
          'MCP: standardmäßig an und ohne Authentifizierung; laut Doku muss Port 3000 privat bleiben, abschaltbar in den Einstellungen.',
          'Daten: Bei einfachem `docker run` gehen Dokumente beim Entfernen des Containers verloren, sofern keine Volumes eingebunden sind.',
          'Demo: Der [Hugging-Face-Space](https://pier-jean-docling-studio.hf.space/) läuft auf fremder Infrastruktur; laden Sie dort nichts Vertrauliches hoch.',
          'Alternative: Wer nur per Skript konvertieren will, nutzt [Docling](/de/power-local-llm/docling-review) direkt.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Docling Studio nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'Was ist Docling Studio?',
        content: [
          '**Docling Studio setzt eine visuelle Oberfläche auf das Dokumenten-Parsing von Docling.** Das Projekt wird auf [GitHub](https://github.com/scub-france/Docling-Studio) von der Organisation scub-france gepflegt und kann Docling im eigenen Container oder auf Ihrem Docling-Serve-Server ausführen.',
          'Text und Struktur lassen sich mit gespeicherter Bearbeitungshistorie korrigieren und als Markdown, Docling JSON oder DocLang exportieren.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: ['**Das Projekt liefert Container-Images, keinen Desktop-Installer.**'],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'Docker-Image',
            'So bekommen Sie es': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            Option: 'Docker Compose',
            'So bekommen Sie es': 'Aus dem Quellcode bauen, siehe [Get started](https://scub-france.github.io/docling-Studio/getting-started/)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[Projektdokumentation](https://scub-france.github.io/docling-Studio/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            Option: 'Datenschutz',
            'So bekommen Sie es': 'Keine eigene Datenschutzerklärung gefunden',
          },
        ],
        note: 'Die erste Analyse dauert länger, weil Docling dann seine Modelle von Hugging Face lädt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Nötig ist Docker; die Dokumentation verlangt dafür mindestens 6 GB Arbeitsspeicher.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          {
            Punkt: 'Container-Laufzeit',
            'Angaben der Quellen': 'Docker auf Intel oder ARM, auch Apple Silicon',
          },
          {
            Punkt: 'Speicher für Docker',
            'Angaben der Quellen': 'Mindestens 6 GB, besser 8 GB',
          },
          {
            Punkt: 'GPU',
            'Angaben der Quellen': 'Nicht erforderlich',
          },
          {
            Punkt: 'Upload-Grenze',
            'Angaben der Quellen': '50 MB pro Datei, sofern nicht geändert',
          },
          {
            Punkt: 'Antworten in Ask',
            'Angaben der Quellen': 'Ollama mit heruntergeladenem Modell',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was die Quellen beschreiben',
        items: [
          '**Elementansicht.** Rahmen für Überschriften, Absätze, Tabellen und Bilder; Elementtypen lassen sich ausblenden.',
          '**Bearbeiten.** Korrekturen an Text und Struktur mit Änderungshistorie.',
          '**MCP.** Agenten lesen nur benötigte Abschnitte innerhalb eines Token-Budgets und zitieren vom Server geprüfte Stellen.',
          '**Export.** Markdown, Docling JSON und DocLang.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Das Parsing läuft im eigenen Container oder auf Ihrem Docling-Serve-Server.** Ein MCP-Client kann Gelesenes an seinen eigenen Modellanbieter senden. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Genauigkeit der Extraktion.** Wir haben keine Dokumente verarbeitet.',
          '**Andere Sprachen.** Laut Dokumentation ist das Standardmodell zur Abschnittsbewertung auf Englisch trainiert.',
          '**Sicherheitsprüfung.** Ein externes Audit wird nirgends erwähnt; den Dienst nicht in unsichere Netze öffnen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          '**Entwickler von Pipelines**, die Parsing-Fehler direkt auf der Seite sehen wollen.',
          '**Agenten-Nutzer**, die seitengenaue Zitate ohne Vektordatenbank möchten.',
          '**Weniger geeignet**, wenn Sie eine Desktop-App per Klick oder Word- und Bild-Uploads brauchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Docling](/de/power-local-llm/docling-review)',
            Plattformen: 'Linux, Mac, Windows',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Die zugrunde liegende Bibliothek mit Kommandozeile, mehr Eingabeformate',
          },
          {
            App: '[OpenDataLoader PDF](/de/power-local-llm/opendataloader-pdf-review)',
            Plattformen: 'Linux, Mac, Windows',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wichtigster Unterschied': 'PDF-Parser mit strukturierter Ausgabe für RAG',
          },
          {
            App: '[MinerU](/de/power-local-llm/mineru-review)',
            Plattformen: 'Linux, Mac, Windows',
            'Preis / Lizenz': 'Kostenlos / MinerU Open Source License',
            'Wichtigster Unterschied': 'Parser für PDF, Office, EPUB, HTML und Bilder',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine davon wurde gegen Docling Studio getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Stammt Docling Studio vom Docling-Projekt?',
            a: 'Es wird von scub-france in einem eigenen Repository veröffentlicht; die gelesenen Quellen beschreiben es als auf Docling aufbauend.',
          },
          {
            q: 'Nutzt es Embeddings oder eine Vektordatenbank?',
            a: 'Der MCP-Dokumentenserver arbeitet laut Beschreibung ohne Chunks, Embeddings und Vektorspeicher.',
          },
          {
            q: 'Kann ich meinen eigenen Docling-Server verwenden?',
            a: 'Ja, das Image `latest-remote` schickt PDFs an eine von Ihnen gesetzte Docling-Serve-Adresse.',
          },
          {
            q: 'Warum ist die Oberfläche auf Französisch?',
            a: 'Laut Dokumentation ist Französisch voreingestellt; in den Einstellungen auf EN wechseln.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Docling Studio schließt eine klare Lücke: auf der Seite sehen, was ein Parser erkannt hat, und es korrigieren. Die Releases sind aktuell, die Lizenz ist freizügig. Vor sensiblen Unterlagen den Port privat halten oder MCP abschalten, und Ask erst nach der Aktivierung erwarten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README und Dokumentation: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — gelesen am 25. Dezember 2026.',
          '[Dokumentation: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — gelesen am 25. Dezember 2026.',
          '[Dokumentation: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — gelesen am 25. Dezember 2026.',
          '[Release-Seite: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Docling: Rezension](/de/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: Rezension](/de/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: Rezension](/de/power-local-llm/mineru-review)',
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
    theme: 'RAG & Document Chat',
    title: 'Docling Studio : la fonction Ask est masquée au départ',
    seoTitle: 'Docling Studio : la fonction Ask est masquée au départ',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/) est une application web sous licence MIT qui montre ce que [Docling](/fr/power-local-llm/docling-review) a lu dans vos PDF, avec un cadre autour de chaque élément. La version v0.7.6 est sortie le 22 décembre 2026. Cette présentation repose sur le [README](https://github.com/scub-france/Docling-Studio), la documentation et les versions ; PromptQuorum n’a ni installé ni testé l’application.',
    metaDescription: 'Docling Studio masque Ask tant que ASK_MODE=visible n’est pas défini, et MCP fonctionne sans authentification. Installation Docker et limites.',
    twitterDescription: 'Docling Studio : voir ce que Docling extrait d’un PDF. Ask est désactivé par défaut, MCP sans authentification.',
    audience: 'Les développeurs et équipes qui veulent vérifier l’extraction de documents avant de l’utiliser avec un modèle d’IA.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio présentation',
    targetKeywords: [
      'docling studio',
      'docling studio avis',
      'docling interface graphique',
      'docling web',
      'visualiser boîtes pdf',
      'docling serveur mcp',
      'rag sans découpage',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studio est une application web auto-hébergée pour contrôler et corriger ce que Docling a lu dans un PDF.** **La fonction de questions, Ask, reste masquée tant que le backend ne tourne pas avec `ASK_MODE=visible`.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on interroger un PDF dès l’installation ?',
        answer: 'Pas avec les réglages par défaut. La documentation indique qu’Ask n’apparaît qu’avec `ASK_MODE=visible`, et qu’une réponse rédigée exige aussi Ollama et un modèle.',
        bullets: [
          'Démarrage avec une commande Docker, sans GPU selon la documentation.',
          'Importe uniquement des PDF.',
          'Les agents lisent les documents via MCP.',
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
        label: 'Avant d’installer Docling Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Docling Studio ?',
        anchor: 'what-is-docling-studio',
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
            text: 'Docling Studio exécute Docling sur vos PDF et dessine le cadre de chaque élément détecté à côté de l’arborescence.',
          },
          {
            type: 'plain-terms',
            text: 'Vous importez un PDF, voyez ce qui a été reconnu comme titre, tableau ou texte, corrigez les erreurs puis exportez.',
          },
        ],
        items: [
          'Suivi : v0.7.6 date du 22 décembre 2026, aucune alerte de projet à l’abandon.',
          'Projet distinct : une interface autour de Docling, pas la bibliothèque elle-même.',
          'Sécurité : le serveur MCP est activé par défaut et sans authentification.',
          'Licence : MIT, gratuit.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette page repose sur le README, la documentation et les notes de version. PromptQuorum n’a traité aucun document.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Docling Studio',
        content: '**À vérifier avant de lui confier de vrais documents :**',
        items: [
          'Ask : masqué par défaut. Sans modèle il ne trouve que les sections ; avec Ollama il rédige aussi une réponse avec citations.',
          'MCP : activé par défaut sans authentification ; la documentation demande de garder le port 3000 privé, désactivation possible dans les réglages.',
          'Données : avec un simple `docker run`, les documents disparaissent avec le conteneur sauf volumes montés.',
          'Démo : l’[espace Hugging Face](https://pier-jean-docling-studio.hf.space/) tourne chez un tiers ; n’y déposez rien de confidentiel.',
          'Alternative : pour convertir par script, utilisez directement [Docling](/fr/power-local-llm/docling-review).',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Docling Studio.',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'Qu’est-ce que Docling Studio ?',
        content: [
          '**Docling Studio ajoute une interface visuelle à l’analyse de documents de Docling.** Le projet est maintenu sur [GitHub](https://github.com/scub-france/Docling-Studio) par l’organisation scub-france et peut exécuter Docling dans son conteneur ou sur votre serveur Docling Serve.',
          'Le texte et la structure extraits sont modifiables, avec historique, puis exportables en Markdown, Docling JSON ou DocLang.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: ['**Le projet fournit des images de conteneur, pas d’installateur de bureau.**'],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Image Docker',
            'Comment l’obtenir': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            Option: 'Docker Compose',
            'Comment l’obtenir': 'Compiler depuis les sources, voir [Get started](https://scub-france.github.io/docling-Studio/getting-started/)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[Documentation du projet](https://scub-france.github.io/docling-Studio/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune politique de confidentialité distincte trouvée',
          },
        ],
        note: 'La première analyse est plus longue, car Docling télécharge alors ses modèles depuis Hugging Face.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Docker est nécessaire ; la documentation demande au moins 6 Go de mémoire pour lui.**',
        ],
        columns: ['Élément', 'Ce qu’indiquent les sources'],
        rows: [
          {
            'Élément': 'Conteneurs',
            'Ce qu’indiquent les sources': 'Docker sur Intel ou ARM, Apple Silicon compris',
          },
          {
            'Élément': 'Mémoire pour Docker',
            'Ce qu’indiquent les sources': '6 Go au minimum, 8 Go de préférence',
          },
          {
            'Élément': 'GPU',
            'Ce qu’indiquent les sources': 'Non requis',
          },
          {
            'Élément': 'Limite d’import',
            'Ce qu’indiquent les sources': '50 Mo par fichier, sauf réglage contraire',
          },
          {
            'Élément': 'Réponses d’Ask',
            'Ce qu’indiquent les sources': 'Ollama avec un modèle téléchargé',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrivent les sources',
        items: [
          '**Vue des éléments.** Cadres pour titres, paragraphes, tableaux et images ; les types peuvent être masqués.',
          '**Édition.** Corrections du texte et de la structure avec historique.',
          '**MCP.** Les agents lisent les seules sections utiles, sous un budget de jetons, et citent des passages vérifiés par le serveur.',
          '**Export.** Markdown, Docling JSON et DocLang.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**L’analyse s’exécute dans votre conteneur ou sur votre serveur Docling Serve.** Un client MCP peut envoyer ce qu’il lit à son propre fournisseur de modèle. PromptQuorum n’a pas inspecté le trafic réseau.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Fidélité de l’extraction.** Aucun document n’a été traité par nos soins.',
          '**Autres langues.** La documentation indique que le modèle de classement par défaut est entraîné en anglais.',
          '**Audit de sécurité.** Aucun audit externe n’est mentionné ; n’exposez pas le service à un réseau non fiable.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs de pipelines** qui veulent voir les erreurs sur la page.',
          '**Utilisateurs d’agents** qui veulent des citations précises sans base vectorielle.',
          '**Peu adapté** si vous voulez une application de bureau en un clic ou importer du Word et des images.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[Docling](/fr/power-local-llm/docling-review)',
            Plateformes: 'Linux, Mac, Windows',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'La bibliothèque sous-jacente en ligne de commande, plus de formats d’entrée',
          },
          {
            Application: '[OpenDataLoader PDF](/fr/power-local-llm/opendataloader-pdf-review)',
            Plateformes: 'Linux, Mac, Windows',
            'Prix / licence': 'Freemium / Apache-2.0',
            'Différence principale': 'Analyseur PDF à sortie structurée pour le RAG',
          },
          {
            Application: '[MinerU](/fr/power-local-llm/mineru-review)',
            Plateformes: 'Linux, Mac, Windows',
            'Prix / licence': 'Gratuit / MinerU Open Source License',
            'Différence principale': 'Analyseur de PDF, Office, EPUB, HTML et images',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes sur la page de chaque application ; aucune n’a été testée face à Docling Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Docling Studio vient-il du projet Docling ?',
            a: 'Il est publié par scub-france dans son propre dépôt ; les sources lues le présentent comme reposant sur Docling.',
          },
          {
            q: 'Utilise-t-il des embeddings ou une base vectorielle ?',
            a: 'Le serveur de documents MCP est décrit comme fonctionnant sans découpage, embeddings ni base vectorielle.',
          },
          {
            q: 'Puis-je utiliser mon serveur Docling ?',
            a: 'Oui, l’image `latest-remote` envoie les PDF à l’adresse Docling Serve que vous indiquez.',
          },
          {
            q: 'Pourquoi l’interface est-elle en français ?',
            a: 'La documentation indique que le français est la langue par défaut ; elle se change dans les réglages.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Docling Studio comble un vrai manque : voir sur la page ce que l’analyseur a reconnu, et le corriger. Les versions sont récentes et la licence permissive. Avant des documents sensibles, gardez le port privé ou coupez MCP, et n’attendez pas la fonction de questions sans l’activer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README et documentation: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — consulté le 25 décembre 2026.',
          '[Documentation: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — consulté le 25 décembre 2026.',
          '[Documentation: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — consulté le 25 décembre 2026.',
          '[Page des versions: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Docling: présentation](/fr/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: présentation](/fr/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: présentation](/fr/power-local-llm/mineru-review)',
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
    theme: 'RAG & Document Chat',
    title: 'Docling Studio: Ask está oculto si no lo activas',
    seoTitle: 'Docling Studio: Ask está oculto si no lo activas',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/) es una aplicación web con licencia MIT que muestra lo que [Docling](/es/power-local-llm/docling-review) leyó en tus PDF, con un recuadro en cada elemento. La versión v0.7.6 salió el 22 de diciembre de 2026. Este análisis se basa en el [README](https://github.com/scub-france/Docling-Studio), la documentación y las versiones; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Docling Studio oculta Ask hasta que defines ASK_MODE=visible, y MCP funciona sin autenticación. Instalación con Docker, límites y alternativas.',
    twitterDescription: 'Docling Studio: ve lo que Docling extrae de un PDF. Ask viene desactivado y MCP no tiene autenticación.',
    audience: 'Desarrolladores y equipos que quieren revisar la extracción de documentos antes de usarla con un modelo de IA.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio análisis',
    targetKeywords: [
      'docling studio',
      'docling studio análisis',
      'docling interfaz gráfica',
      'docling web',
      'visor de cajas pdf',
      'docling servidor mcp',
      'rag sin fragmentos',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studio es una aplicación web autoalojada para revisar y corregir lo que Docling leyó en un PDF.** **La función de preguntas, Ask, permanece oculta hasta que el backend arranca con `ASK_MODE=visible`.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedes preguntar sobre un PDF nada más instalarlo?',
        answer: 'No con los ajustes por defecto. Según la documentación, Ask aparece solo con `ASK_MODE=visible`, y una respuesta redactada necesita además Ollama con un modelo.',
        bullets: [
          'Arranca con un comando de Docker; según la documentación, sin GPU.',
          'Solo importa PDF.',
          'Los agentes leen los documentos por MCP.',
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
        label: 'Antes de instalar Docling Studio',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Docling Studio?',
        anchor: 'what-is-docling-studio',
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
            text: 'Docling Studio ejecuta Docling sobre tus PDF y dibuja el recuadro de cada elemento detectado junto al árbol del documento.',
          },
          {
            type: 'plain-terms',
            text: 'Subes un PDF, ves qué se reconoció como título, tabla o texto, corriges errores y exportas el resultado.',
          },
        ],
        items: [
          'Mantenimiento: v0.7.6 es del 22 de diciembre de 2026, así que no hay aviso de proyecto abandonado.',
          'Proyecto aparte: una interfaz sobre Docling, no la biblioteca.',
          'Seguridad: el servidor MCP viene activado y sin autenticación.',
          'Licencia: MIT, gratis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en el README, la documentación y las notas de versión. PromptQuorum no procesó ningún documento.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Docling Studio',
        content: '**Revisa esto antes de usarlo con documentos reales:**',
        items: [
          'Ask: oculto por defecto. Sin modelo solo encuentra secciones; con Ollama también redacta una respuesta con citas.',
          'MCP: activado y sin autenticación; la documentación pide mantener privado el puerto 3000, y puede desactivarse en Ajustes.',
          'Datos: con un `docker run` simple, los documentos se pierden al borrar el contenedor si no montas volúmenes.',
          'Demo: el [Space de Hugging Face](https://pier-jean-docling-studio.hf.space/) se ejecuta en servidores ajenos; no subas nada confidencial.',
          'Alternativa: si solo quieres convertir desde un script, usa [Docling](/es/power-local-llm/docling-review) directamente.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Docling Studio.',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: '¿Qué es Docling Studio?',
        content: [
          '**Docling Studio pone una interfaz visual sobre el análisis de documentos de Docling.** El proyecto lo mantiene la organización scub-france en [GitHub](https://github.com/scub-france/Docling-Studio) y puede ejecutar Docling en su contenedor o en tu servidor Docling Serve.',
          'El texto y la estructura se pueden editar, con historial, y exportar a Markdown, Docling JSON o DocLang.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: ['**El proyecto entrega imágenes de contenedor, no un instalador de escritorio.**'],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Imagen de Docker',
            'Cómo obtenerlo': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            'Opción': 'Docker Compose',
            'Cómo obtenerlo': 'Compilar desde el código, ver [Get started](https://scub-france.github.io/docling-Studio/getting-started/)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[Documentación del proyecto](https://scub-france.github.io/docling-Studio/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'No hallamos una política de privacidad propia',
          },
        ],
        note: 'El primer análisis tarda más porque Docling descarga entonces sus modelos de Hugging Face.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: ['**Necesitas Docker; la documentación pide al menos 6 GB de memoria para él.**'],
        columns: ['Elemento', 'Lo que dicen las fuentes'],
        rows: [
          {
            Elemento: 'Contenedores',
            'Lo que dicen las fuentes': 'Docker en Intel o ARM, incluido Apple Silicon',
          },
          {
            Elemento: 'Memoria para Docker',
            'Lo que dicen las fuentes': 'Mínimo 6 GB, mejor 8 GB',
          },
          {
            Elemento: 'GPU',
            'Lo que dicen las fuentes': 'No hace falta',
          },
          {
            Elemento: 'Límite de subida',
            'Lo que dicen las fuentes': '50 MB por archivo salvo que se cambie',
          },
          {
            Elemento: 'Respuestas de Ask',
            'Lo que dicen las fuentes': 'Ollama con un modelo descargado',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que describen las fuentes',
        items: [
          '**Vista de elementos.** Recuadros para títulos, párrafos, tablas e imágenes; se pueden ocultar por tipo.',
          '**Edición.** Correcciones de texto y estructura con historial.',
          '**MCP.** Los agentes leen solo las secciones necesarias con un presupuesto de tokens y citan pasajes verificados por el servidor.',
          '**Exportación.** Markdown, Docling JSON y DocLang.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El análisis se ejecuta en tu contenedor o en tu servidor Docling Serve.** Un cliente MCP puede enviar lo que lee a su propio proveedor de modelos. PromptQuorum no ha inspeccionado el tráfico.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión de la extracción.** No procesamos documentos.',
          '**Otros idiomas.** La documentación indica que el modelo de ordenación por defecto está entrenado en inglés.',
          '**Auditoría de seguridad.** No se menciona ninguna auditoría externa; no expongas el servicio a redes no fiables.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes crean pipelines** y quieren ver los errores sobre la página.',
          '**Usuarios de agentes** que quieren citas precisas sin base vectorial.',
          '**Poco adecuado** si buscas una aplicación de escritorio de un clic o subir Word e imágenes.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'Plataformas', 'Precio / licencia', 'Diferencia principal'],
        rows: [
          {
            'Aplicación': '[Docling](/es/power-local-llm/docling-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'La biblioteca de base con línea de comandos y más formatos de entrada',
          },
          {
            'Aplicación': '[OpenDataLoader PDF](/es/power-local-llm/opendataloader-pdf-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Precio / licencia': 'Freemium / Apache-2.0',
            'Diferencia principal': 'Analizador de PDF con salida estructurada para RAG',
          },
          {
            'Aplicación': '[MinerU](/es/power-local-llm/mineru-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Precio / licencia': 'Gratis / MinerU Open Source License',
            'Diferencia principal': 'Analizador de PDF, Office, EPUB, HTML e imágenes',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada aplicación; ninguna se probó frente a Docling Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Lo hace el proyecto Docling?',
            a: 'Lo publica scub-france en su propio repositorio; las fuentes leídas lo describen como basado en Docling.',
          },
          {
            q: '¿Usa embeddings o base vectorial?',
            a: 'El servidor de documentos MCP se describe sin fragmentos, embeddings ni base vectorial.',
          },
          {
            q: '¿Puedo usar mi servidor Docling?',
            a: 'Sí, la imagen `latest-remote` envía los PDF a la dirección de Docling Serve que indiques.',
          },
          {
            q: '¿Por qué aparece en francés?',
            a: 'La documentación dice que el francés es el idioma por defecto; cámbialo en los ajustes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Docling Studio cubre un hueco claro: ver en la página lo que reconoció el analizador y corregirlo. Las versiones son recientes y la licencia es permisiva. Antes de usar documentos sensibles, mantén privado el puerto o apaga MCP, y activa Ask si lo quieres.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README y documentación: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — consultado el 25 de diciembre de 2026.',
          '[Documentación: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — consultado el 25 de diciembre de 2026.',
          '[Documentación: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — consultado el 25 de diciembre de 2026.',
          '[Página de versiones: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Docling: análisis](/es/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: análisis](/es/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: análisis](/es/power-local-llm/mineru-review)',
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
    theme: 'RAG & Document Chat',
    title: 'Docling Studio: o Ask fica oculto até você ativar',
    seoTitle: 'Docling Studio: o Ask fica oculto até você ativar',
    intro: 'O [Docling Studio](https://scub-france.github.io/docling-Studio/) é um aplicativo web sob licença MIT que mostra o que o [Docling](/pt/power-local-llm/docling-review) leu nos seus PDFs, com uma caixa em cada elemento. A versão v0.7.6 saiu em 22 de dezembro de 2026. Esta análise se baseia no [README](https://github.com/scub-france/Docling-Studio), na documentação e nas versões; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'O Docling Studio oculta o Ask até você definir ASK_MODE=visible, e o MCP roda sem autenticação. Instalação com Docker, limites e alternativas.',
    twitterDescription: 'Docling Studio: veja o que o Docling extrai de um PDF. O Ask vem desligado e o MCP não tem autenticação.',
    audience: 'Desenvolvedores e equipes que querem conferir a extração de documentos antes de usá-la com um modelo de IA.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio análise',
    targetKeywords: [
      'docling studio',
      'docling studio análise',
      'docling interface gráfica',
      'docling web',
      'visualizador de caixas pdf',
      'docling servidor mcp',
      'rag sem fragmentos',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**O Docling Studio é um aplicativo web auto-hospedado para conferir e corrigir o que o Docling leu em um PDF.** **A função de perguntas, Ask, fica oculta até o backend rodar com `ASK_MODE=visible`.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para perguntar sobre um PDF logo após instalar?',
        answer: 'Não com as configurações padrão. A documentação diz que o Ask só aparece com `ASK_MODE=visible`, e uma resposta escrita exige ainda o Ollama com um modelo.',
        bullets: [
          'Sobe com um comando Docker; segundo a documentação, sem GPU.',
          'Importa apenas PDFs.',
          'Agentes leem os documentos via MCP.',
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
        label: 'Antes de instalar o Docling Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Docling Studio?',
        anchor: 'what-is-docling-studio',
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
            text: 'O Docling Studio roda o Docling nos seus PDFs e desenha a caixa de cada elemento detectado ao lado da árvore do documento.',
          },
          {
            type: 'plain-terms',
            text: 'Você envia um PDF, vê o que foi reconhecido como título, tabela ou texto, corrige erros e exporta o resultado.',
          },
        ],
        items: [
          'Manutenção: a v0.7.6 é de 22 de dezembro de 2026, sem alerta de projeto parado.',
          'Projeto separado: uma interface sobre o Docling, não a biblioteca.',
          'Segurança: o servidor MCP vem ligado e sem autenticação.',
          'Licença: MIT, gratuito.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A base são o README, a documentação e as notas de versão. O PromptQuorum não processou nenhum documento.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Docling Studio',
        content: '**Confira antes de usar com documentos reais:**',
        items: [
          'Ask: oculto por padrão. Sem modelo só encontra trechos; com o Ollama também escreve uma resposta com citações.',
          'MCP: ligado e sem autenticação; a documentação pede para manter a porta 3000 privada, e dá para desligar nas Configurações.',
          'Dados: com um `docker run` simples, os documentos se perdem ao remover o contêiner sem volumes montados.',
          'Demo: o [Space no Hugging Face](https://pier-jean-docling-studio.hf.space/) roda em servidores de terceiros; não envie nada confidencial.',
          'Alternativa: se você só quer converter por script, use o [Docling](/pt/power-local-llm/docling-review) direto.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Docling Studio.',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'O que é o Docling Studio?',
        content: [
          '**O Docling Studio coloca uma interface visual sobre a análise de documentos do Docling.** O projeto é mantido no [GitHub](https://github.com/scub-france/Docling-Studio) pela organização scub-france e pode rodar o Docling no próprio contêiner ou no seu servidor Docling Serve.',
          'Texto e estrutura podem ser editados, com histórico, e exportados como Markdown, Docling JSON ou DocLang.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**O projeto distribui imagens de contêiner, não um instalador de desktop.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Imagem Docker',
            'Como obter': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            'Opção': 'Docker Compose',
            'Como obter': 'Compilar do código, veja [Get started](https://scub-france.github.io/docling-Studio/getting-started/)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[Documentação do projeto](https://scub-france.github.io/docling-Studio/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Não achamos política de privacidade própria',
          },
        ],
        note: 'A primeira análise demora mais porque o Docling baixa nesse momento os modelos do Hugging Face.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: ['**É preciso Docker; a documentação pede pelo menos 6 GB de memória para ele.**'],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'Contêineres',
            'O que dizem as fontes': 'Docker em Intel ou ARM, inclusive Apple Silicon',
          },
          {
            Item: 'Memória para o Docker',
            'O que dizem as fontes': 'Mínimo de 6 GB, melhor 8 GB',
          },
          {
            Item: 'GPU',
            'O que dizem as fontes': 'Não é necessária',
          },
          {
            Item: 'Limite de envio',
            'O que dizem as fontes': '50 MB por arquivo, salvo ajuste',
          },
          {
            Item: 'Respostas do Ask',
            'O que dizem as fontes': 'Ollama com um modelo baixado',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que as fontes descrevem',
        items: [
          '**Visão de elementos.** Caixas para títulos, parágrafos, tabelas e imagens; dá para ocultar tipos.',
          '**Edição.** Correções de texto e estrutura com histórico.',
          '**MCP.** Agentes leem só as seções necessárias dentro de um limite de tokens e citam trechos verificados pelo servidor.',
          '**Exportação.** Markdown, Docling JSON e DocLang.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A análise roda no seu contêiner ou no seu servidor Docling Serve.** Um cliente MCP pode enviar o que lê ao próprio provedor de modelo. O PromptQuorum não inspecionou o tráfego.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão da extração.** Não processamos documentos.',
          '**Outros idiomas.** A documentação diz que o modelo padrão de classificação de trechos é treinado em inglês.',
          '**Auditoria de segurança.** Não há menção a auditoria externa; não exponha o serviço a redes não confiáveis.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem monta pipelines** e quer ver os erros na própria página.',
          '**Usuários de agentes** que querem citações precisas sem banco vetorial.',
          '**Pouco indicado** para quem quer app de desktop em um clique ou envio de Word e imagens.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            Aplicativo: '[Docling](/pt/power-local-llm/docling-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'A biblioteca base com linha de comando e mais formatos de entrada',
          },
          {
            Aplicativo: '[OpenDataLoader PDF](/pt/power-local-llm/opendataloader-pdf-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Preço / licença': 'Freemium / Apache-2.0',
            'Principal diferença': 'Analisador de PDF com saída estruturada para RAG',
          },
          {
            Aplicativo: '[MinerU](/pt/power-local-llm/mineru-review)',
            Plataformas: 'Linux, Mac, Windows',
            'Preço / licença': 'Gratuito / MinerU Open Source License',
            'Principal diferença': 'Analisador de PDF, Office, EPUB, HTML e imagens',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada aplicativo; nenhum deles foi testado contra o Docling Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'É feito pelo projeto Docling?',
            a: 'É publicado pela scub-france em repositório próprio; as fontes lidas o descrevem como baseado no Docling.',
          },
          {
            q: 'Usa embeddings ou banco vetorial?',
            a: 'O servidor de documentos MCP é descrito sem fragmentos, embeddings nem banco vetorial.',
          },
          {
            q: 'Posso usar meu servidor Docling?',
            a: 'Sim, a imagem `latest-remote` envia os PDFs ao endereço do Docling Serve que você definir.',
          },
          {
            q: 'Por que a interface está em francês?',
            a: 'A documentação informa que o francês é o padrão; mude o idioma nas configurações.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Docling Studio preenche uma lacuna clara: ver na página o que o analisador reconheceu e corrigir. As versões são recentes e a licença é permissiva. Antes de documentos sensíveis, mantenha a porta privada ou desligue o MCP, e ative o Ask se precisar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README e documentação: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — consultado em 25 de dezembro de 2026.',
          '[Documentação: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — consultado em 25 de dezembro de 2026.',
          '[Documentação: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — consultado em 25 de dezembro de 2026.',
          '[Página de versões: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Docling: análise](/pt/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: análise](/pt/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: análise](/pt/power-local-llm/mineru-review)',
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
    theme: 'RAG & Document Chat',
    title: 'Docling Studio：Ask機能は初期設定で非表示',
    seoTitle: 'Docling Studio：Ask機能は初期設定で非表示',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/)は、[Docling](/ja/power-local-llm/docling-review)がPDFから読み取った内容を、要素ごとの枠付きで表示するMITライセンスのWebアプリです。v0.7.6は2026年12月22日に公開されました。このレビューは[README](https://github.com/scub-france/Docling-Studio)、ドキュメント、リリース情報に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Docling Studioの質問機能AskはASK_MODE=visibleを設定するまで表示されず、MCPは認証なしで動作します。Dockerでの導入、要件、制限、代替ツールを解説します。',
    twitterDescription: 'Docling Studio：DoclingがPDFから読んだ内容を確認。Askは初期状態で非表示、MCPは認証なし。',
    audience: 'AIモデルに使う前に、文書の抽出結果を確認したい開発者とチーム。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio レビュー',
    targetKeywords: [
      'docling studio',
      'docling studio レビュー',
      'docling gui',
      'docling web ui',
      'pdf バウンディングボックス 表示',
      'docling mcp サーバー',
      'チャンクなし rag',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studioは、DoclingがPDFから読み取った内容を確認・修正するセルフホスト型Webアプリです。** **質問機能のAskは、バックエンドを`ASK_MODE=visible`で起動するまで表示されません。**',
    quickAnswerTop: {
      ja: {
        question: '導入直後にPDFへ質問できますか？',
        answer: '初期設定ではできません。ドキュメントによると、Askは`ASK_MODE=visible`で表示され、文章の回答にはOllamaとモデルも必要です。',
        bullets: ['Dockerコマンド1つで起動し、GPUは不要とされています。', '取り込めるのはPDFのみです。', 'エージェントはMCPで文書を読めます。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'かんたんな回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Docling Studioを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Docling Studioとは',
        anchor: 'what-is-docling-studio',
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
            text: 'Docling StudioはPDFにDoclingを実行し、検出した各要素の枠を文書ツリーと並べて表示します。',
          },
          {
            type: 'plain-terms',
            text: 'PDFを取り込み、見出し・表・本文の認識結果を確認して直し、書き出します。',
          },
        ],
        items: [
          '開発状況：v0.7.6は2026年12月22日公開で、放置プロジェクトの警告はありません。',
          '別プロジェクト：Doclingライブラリそのものではなく、その画面です。',
          '安全面：MCPサーバーは初期状態で有効、認証はありません。',
          'ライセンス：MIT、無料。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'README、ドキュメント、リリースノートに基づきます。PromptQuorumは文書を処理していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Docling Studioを入れる前に',
        content: '**実際の文書を入れる前に確認してください。**',
        items: [
          'Ask：初期状態は非表示。モデルなしでは該当箇所の提示のみ、Ollamaがあれば引用付きの回答も作ります。',
          'MCP：認証なしで有効です。3000番ポートは非公開にするよう案内があり、設定で停止できます。',
          'データ：`docker run`だけではボリュームを指定しないとコンテナ削除で文書が消えます。',
          'デモ：[Hugging Face Space](https://pier-jean-docling-studio.hf.space/)は他者のサーバーで動くため、機密文書は入れないでください。',
          '代替：スクリプトで変換するだけなら[Docling](/ja/power-local-llm/docling-review)を直接使えます。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはDocling Studioをインストールしておらず、テストもしていません。',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'Docling Studioとは',
        content: [
          '**Docling StudioはDoclingの文書解析に画面を付けたものです。** [GitHub](https://github.com/scub-france/Docling-Studio)でscub-franceが管理し、コンテナ内のDoclingか自分のDocling Serveサーバーで解析します。',
          '抽出した文章と構造は履歴を残して編集でき、Markdown、Docling JSON、DocLangに書き出せます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**配布形式はコンテナイメージで、デスクトップ用インストーラーはありません。**'],
        columns: ['項目', '入手先・方法'],
        rows: [
          {
            '項目': 'Dockerイメージ',
            '入手先・方法': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            '項目': 'Docker Compose',
            '入手先・方法': 'ソースからビルド（[Get started](https://scub-france.github.io/docling-Studio/getting-started/)）',
          },
          {
            '項目': '公式サイト',
            '入手先・方法': '[プロジェクトのドキュメント](https://scub-france.github.io/docling-Studio/)',
          },
          {
            '項目': 'ソースコード',
            '入手先・方法': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            '項目': 'プライバシー',
            '入手先・方法': '独立したプライバシーポリシーは見当たりません',
          },
        ],
        note: '初回の解析はDoclingがHugging Faceからモデルを取得するため時間がかかります。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        itemHeadings: true,
        content: ['**Dockerが必要で、ドキュメントは6 GB以上のメモリ割り当てを求めています。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'コンテナ環境',
            '情報源の記載': 'IntelまたはARM（Apple Siliconを含む）のDocker',
          },
          {
            '項目': 'Docker用メモリ',
            '情報源の記載': '6 GB以上、8 GB推奨',
          },
          {
            '項目': 'GPU',
            '情報源の記載': '不要',
          },
          {
            '項目': 'アップロード上限',
            '情報源の記載': '設定を変えなければ1ファイル50 MB',
          },
          {
            '項目': 'Askの回答',
            '情報源の記載': 'Ollamaと取得済みモデル',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源が説明している内容',
        items: [
          '**要素表示。** 見出し、段落、表、画像に枠を表示し、種類ごとに非表示にできます。',
          '**編集。** 文章と構造の修正と履歴。',
          '**MCP。** エージェントはトークン上限内で必要な節だけを読み、サーバーが検証した箇所を引用します。',
          '**書き出し。** Markdown、Docling JSON、DocLang。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**解析は自分のコンテナか自分のDocling Serveサーバーで行われます。** MCPクライアントは読んだ内容を自社のモデル提供元へ送る場合があります。PromptQuorumは通信を調べていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**抽出の正確さ。** 文書の処理はしていません。',
          '**日本語の扱い。** 標準の節順位付けモデルは英語で学習されているとドキュメントにあります。日本語文書での順位付けは未確認です。単語一致で順位付けする`ASK_RANKER=lexical`の設定もあります。',
          '**セキュリティ監査。** 外部監査の記載はありません。信頼できないネットワークに公開しないでください。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**解析パイプラインを作る開発者**で、誤りをページ上で確認したい人。',
          '**エージェント利用者**で、ベクトルDBなしでページ単位の引用がほしい人。',
          'ワンクリックのデスクトップアプリやWord・画像の取り込みを望む人には**不向き**です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Docling](/ja/power-local-llm/docling-review)',
            '対応環境': 'Linux, Mac, Windows',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '土台となるライブラリとコマンドライン。入力形式が多い',
          },
          {
            'アプリ': '[OpenDataLoader PDF](/ja/power-local-llm/opendataloader-pdf-review)',
            '対応環境': 'Linux, Mac, Windows',
            '価格 / ライセンス': '一部無料 / Apache-2.0',
            '主な違い': 'RAG向けに構造化出力するPDFパーサー',
          },
          {
            'アプリ': '[MinerU](/ja/power-local-llm/mineru-review)',
            '対応環境': 'Linux, Mac, Windows',
            '価格 / ライセンス': '無料 / MinerU Open Source License',
            '主な違い': 'PDF、Office、EPUB、HTML、画像に対応するパーサー',
          },
        ],
        note: '価格、ライセンス、対応環境は各アプリのページで確認してください。いずれもDocling Studioと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Doclingプロジェクトの公式ですか？',
            a: 'scub-franceが独自のリポジトリで公開しており、情報源ではDoclingを利用すると説明されています。',
          },
          {
            q: '埋め込みやベクトルDBを使いますか？',
            a: 'MCP文書サーバーはチャンク、埋め込み、ベクトルDBなしと説明されています。',
          },
          {
            q: '自分のDoclingサーバーを使えますか？',
            a: 'はい。`latest-remote`イメージは指定したDocling ServeにPDFを送ります。',
          },
          {
            q: '画面がフランス語なのはなぜですか？',
            a: 'ドキュメントによると初期言語はフランス語です。設定で変更してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Docling Studioは、解析結果をページ上で確かめて直すという不足を埋めます。リリースは新しく、ライセンスも緩やかです。機密文書を扱う前にポートを非公開にするかMCPを止め、Askは有効化してから使ってください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[READMEとドキュメント: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — 2026年12月25日確認.',
          '[ドキュメント: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — 2026年12月25日確認.',
          '[ドキュメント: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — 2026年12月25日確認.',
          '[リリースページ: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Docling: レビュー](/ja/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: レビュー](/ja/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: レビュー](/ja/power-local-llm/mineru-review)',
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
    theme: 'RAG & Document Chat',
    title: 'Docling Studio 评测：Ask 功能默认隐藏',
    seoTitle: 'Docling Studio 评测：Ask 功能默认隐藏',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/) 是采用 MIT 许可的 Web 应用，用框标出 [Docling](/zh/power-local-llm/docling-review) 从 PDF 中读出的每个元素。v0.7.6 发布于 2026年12月22日。本评测依据 [README](https://github.com/scub-france/Docling-Studio)、文档和发布记录；PromptQuorum 未安装或测试过它。',
    metaDescription: 'Docling Studio 的提问功能 Ask 需设置 ASK_MODE=visible 才会显示，MCP 默认开启且无身份验证。本文介绍 Docker 部署、运行要求、限制与替代工具。',
    twitterDescription: 'Docling Studio：查看 Docling 从 PDF 读出了什么。Ask 默认关闭，MCP 无身份验证。',
    audience: '希望在交给 AI 模型之前检查文档提取结果的开发者和团队。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio 评测',
    targetKeywords: [
      'docling studio',
      'docling studio 评测',
      'docling 图形界面',
      'docling web ui',
      'pdf 边界框查看',
      'docling mcp 服务器',
      '无分块 rag',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studio 是自托管 Web 应用，用于检查和修正 Docling 从 PDF 读出的内容。** **提问功能 Ask 在后端以 `ASK_MODE=visible` 启动之前一直隐藏。**',
    quickAnswerTop: {
      zh: {
        question: '安装后能直接对 PDF 提问吗？',
        answer: '默认设置下不能。文档称设置 `ASK_MODE=visible` 后 Ask 才出现，生成文字回答还需要 Ollama 和模型。',
        bullets: ['一条 Docker 命令即可启动，文档称无需 GPU。', '只能导入 PDF。', '智能体可通过 MCP 读取文档。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Docling Studio 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Docling Studio 是什么？',
        anchor: 'what-is-docling-studio',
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
            text: 'Docling Studio 对你的 PDF 运行 Docling，并在文档树旁画出每个识别元素的框。',
          },
          {
            type: 'plain-terms',
            text: '上传 PDF，查看哪些被识别为标题、表格或正文，改正错误后导出。',
          },
        ],
        items: [
          '维护情况：v0.7.6 发布于 2026年12月22日，因此没有停更警告。',
          '独立项目：它是 Docling 的界面，不是 Docling 库本身。',
          '安全：MCP 服务器默认开启且没有身份验证。',
          '许可：MIT，免费。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据 README、文档和发布说明。PromptQuorum 未处理任何文档。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Docling Studio 之前',
        content: '**放入真实文档前请确认：**',
        items: [
          'Ask：默认隐藏。无模型时只找出相关段落；配合 Ollama 还会写出带引文的回答。',
          'MCP：默认开启且无身份验证，文档要求 3000 端口保持私有，可在设置中关闭。',
          '数据：仅用 `docker run` 且未挂载卷时，删除容器会丢失文档。',
          '演示：[Hugging Face Space](https://pier-jean-docling-studio.hf.space/) 运行在他人服务器上，请勿上传机密文件。',
          '替代：如果只需脚本转换，可直接用 [Docling](/zh/power-local-llm/docling-review)。',
        ],
        note: '资料读取于 2026年12月25日；PromptQuorum 未安装或测试过 Docling Studio。',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'Docling Studio 是什么？',
        content: [
          '**Docling Studio 给 Docling 的文档解析加上了可视化界面。** 项目由 scub-france 组织在 [GitHub](https://github.com/scub-france/Docling-Studio) 维护，可在容器内运行 Docling，或使用你自己的 Docling Serve 服务器。',
          '提取的文字和结构可带历史记录地编辑，并导出为 Markdown、Docling JSON 或 DocLang。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**项目提供容器镜像，没有桌面安装程序。**'],
        columns: ['项目', '获取方法'],
        rows: [
          {
            '项目': 'Docker 镜像',
            '获取方法': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            '项目': 'Docker Compose',
            '获取方法': '从源码构建，见 [Get started](https://scub-france.github.io/docling-Studio/getting-started/)',
          },
          {
            '项目': '官网',
            '获取方法': '[项目文档](https://scub-france.github.io/docling-Studio/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            '项目': '隐私',
            '获取方法': '未找到单独的隐私政策',
          },
        ],
        note: '首次分析较慢，因为 Docling 此时从 Hugging Face 下载模型。',
      },
      requirements: {
        id: 'requirements',
        title: '运行要求',
        itemHeadings: true,
        content: ['**需要 Docker，文档要求至少分配 6 GB 内存。**'],
        columns: ['项目', '资料说明'],
        rows: [
          {
            '项目': '容器环境',
            '资料说明': 'Intel 或 ARM（含 Apple Silicon）上的 Docker',
          },
          {
            '项目': 'Docker 内存',
            '资料说明': '至少 6 GB，建议 8 GB',
          },
          {
            '项目': 'GPU',
            '资料说明': '不需要',
          },
          {
            '项目': '上传上限',
            '资料说明': '默认每个文件 50 MB',
          },
          {
            '项目': 'Ask 回答',
            '资料说明': 'Ollama 和已下载的模型',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '资料中描述的功能',
        items: [
          '**元素视图。** 标题、段落、表格和图片带框显示，可按类型隐藏。',
          '**编辑。** 修改文字和结构并保留历史。',
          '**MCP。** 智能体在令牌预算内只读所需章节，引用经服务器核验的段落。',
          '**导出。** Markdown、Docling JSON、DocLang。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**解析在你自己的容器或 Docling Serve 服务器上进行。** MCP 客户端可能把读取内容发给它自己的模型服务商。PromptQuorum 未检查网络流量。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**提取准确度。** 我们没有处理文档。',
          '**中文效果。** 文档称默认的章节排序模型以英语训练，中文效果未经核实；也可设置 `ASK_RANKER=lexical`，改用词语匹配排序。',
          '**安全审计。** 未见外部审计说明，请勿暴露到不可信网络。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**搭建解析流程的开发者**，希望在页面上直接看到错误。',
          '**智能体用户**，想要不依赖向量库的页级引文。',
          '想要一键桌面应用或上传 Word、图片的人**不适合**。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '平台', '价格 / 许可', '主要区别'],
        rows: [
          {
            '应用': '[Docling](/zh/power-local-llm/docling-review)',
            '平台': 'Linux, Mac, Windows',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '底层库与命令行工具，支持更多输入格式',
          },
          {
            '应用': '[OpenDataLoader PDF](/zh/power-local-llm/opendataloader-pdf-review)',
            '平台': 'Linux, Mac, Windows',
            '价格 / 许可': '免费增值 / Apache-2.0',
            '主要区别': '为 RAG 输出结构化结果的 PDF 解析器',
          },
          {
            '应用': '[MinerU](/zh/power-local-llm/mineru-review)',
            '平台': 'Linux, Mac, Windows',
            '价格 / 许可': '免费 / MinerU Open Source License',
            '主要区别': '支持 PDF、Office、EPUB、HTML 和图片的解析器',
          },
        ],
        note: '价格、许可和平台请以各应用页面为准；我们未将它们与 Docling Studio 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '它是 Docling 项目官方出品吗？',
            a: '它由 scub-france 在自己的仓库发布，所读资料称其基于 Docling。',
          },
          {
            q: '使用嵌入或向量库吗？',
            a: 'MCP 文档服务器被描述为无需分块、嵌入和向量库。',
          },
          {
            q: '可以用自己的 Docling 服务器吗？',
            a: '可以，`latest-remote` 镜像会把 PDF 发到你设置的 Docling Serve 地址。',
          },
          {
            q: '界面为什么是法语？',
            a: '文档说明默认语言是法语，可在设置中切换。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Docling Studio 补上了一个明确的缺口：在页面上查看解析器认出了什么并加以修正。版本更新及时，许可宽松。处理敏感资料前请让端口保持私有或关闭 MCP，需要提问功能时先启用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[README 与文档: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — 2026年12月25日读取.',
          '[文档: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — 2026年12月25日读取.',
          '[文档: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — 2026年12月25日读取.',
          '[发布页面: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — 2026年12月25日读取.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Docling: 评测](/zh/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: 评测](/zh/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: 评测](/zh/power-local-llm/mineru-review)',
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
    theme: 'RAG & Document Chat',
    title: 'Docling Studio: ميزة الأسئلة Ask مخفية حتى تفعّلها',
    seoTitle: 'Docling Studio: ميزة الأسئلة Ask مخفية حتى تفعّلها',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/) تطبيق ويب برخصة MIT يعرض ما قرأه [Docling](/ar/power-local-llm/docling-review) من ملفات PDF مع إطار حول كل عنصر. صدر الإصدار v0.7.6 في 22 ديسمبر 2026. تستند المراجعة إلى ملف [README](https://github.com/scub-france/Docling-Studio) والتوثيق والإصدارات؛ لم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'يخفي Docling Studio ميزة Ask حتى تضبط ASK_MODE=visible، ويعمل MCP دون مصادقة. التثبيت عبر Docker والقيود والبدائل.',
    twitterDescription: 'Docling Studio: اطّلع على ما يستخرجه Docling من PDF. ميزة Ask متوقفة افتراضيًا وMCP دون مصادقة.',
    audience: 'المطورون والفرق الذين يريدون التحقق من استخراج المستندات قبل استخدامه مع نموذج ذكاء اصطناعي.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio مراجعة',
    targetKeywords: [
      'docling studio',
      'مراجعة docling studio',
      'واجهة docling',
      'docling web ui',
      'عرض مربعات pdf',
      'خادم mcp docling',
      'rag بلا تقطيع',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studio تطبيق ويب ذاتي الاستضافة لفحص ما قرأه Docling من ملف PDF وتصحيحه.** **تبقى ميزة الأسئلة Ask مخفية حتى تشغّل الخلفية بالإعداد `ASK_MODE=visible`.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن سؤال ملف PDF فور التثبيت؟',
        answer: 'ليس بالإعدادات الافتراضية. يذكر التوثيق أن Ask يظهر فقط مع `ASK_MODE=visible`، وأن الإجابة المكتوبة تتطلب أيضًا Ollama ونموذجًا.',
        bullets: [
          'يبدأ بأمر Docker واحد، ولا يحتاج إلى GPU وفق التوثيق.',
          'يستورد ملفات PDF فقط.',
          'يقرأ الوكلاء المستندات عبر MCP.',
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
        label: 'قبل تثبيت Docling Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Docling Studio؟',
        anchor: 'what-is-docling-studio',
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
            text: 'يشغّل Docling Studio أداة Docling على ملفاتك ويرسم إطار كل عنصر مكتشف بجوار شجرة المستند.',
          },
          {
            type: 'plain-terms',
            text: 'ترفع ملف PDF وترى ما عُرف كعنوان أو جدول أو نص، وتصحّح الأخطاء ثم تصدّر النتيجة.',
          },
        ],
        items: [
          'الصيانة: صدر v0.7.6 في 22 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'مشروع منفصل: واجهة حول Docling وليس المكتبة نفسها.',
          'الأمان: خادم MCP مفعّل افتراضيًا ودون مصادقة.',
          'الترخيص: MIT ومجاني.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند المراجعة إلى README والتوثيق وملاحظات الإصدار. لم يعالج PromptQuorum أي مستند.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Docling Studio',
        content: '**تحقّق من هذه النقاط قبل استخدام مستندات حقيقية:**',
        items: [
          'Ask: مخفي افتراضيًا. دون نموذج يجد الأقسام فقط، ومع Ollama يكتب إجابة مع اقتباسات.',
          'MCP: مفعّل دون مصادقة؛ يطلب التوثيق إبقاء المنفذ 3000 خاصًا، ويمكن إيقافه من الإعدادات.',
          'البيانات: مع `docker run` البسيط تضيع المستندات عند حذف الحاوية ما لم تُركَّب وحدات تخزين.',
          'العرض التجريبي: [مساحة Hugging Face](https://pier-jean-docling-studio.hf.space/) تعمل على خوادم غيرك؛ لا ترفع إليها ملفات سرية.',
          'البديل: إن أردت التحويل من سكربت فقط فاستخدم [Docling](/ar/power-local-llm/docling-review) مباشرة.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum تطبيق Docling Studio ولم يختبره.',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'ما هو Docling Studio؟',
        content: [
          '**يضيف Docling Studio واجهة مرئية فوق تحليل المستندات في Docling.** تديره منظمة scub-france على [GitHub](https://github.com/scub-france/Docling-Studio) ويشغّل Docling داخل حاويته أو على خادم Docling Serve الخاص بك.',
          'يمكن تعديل النص والبنية المستخرجين مع سجل للتغييرات، ثم التصدير إلى Markdown أو Docling JSON أو DocLang.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**يوزّع المشروع صور حاويات لا برنامج تثبيت لسطح المكتب.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'صورة Docker',
            'طريقة الحصول': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            'الخيار': 'Docker Compose',
            'طريقة الحصول': 'البناء من المصدر، انظر [Get started](https://scub-france.github.io/docling-Studio/getting-started/)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[توثيق المشروع](https://scub-france.github.io/docling-Studio/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'لم نجد سياسة خصوصية مستقلة',
          },
        ],
        note: 'يستغرق التحليل الأول وقتًا أطول لأن Docling ينزّل نماذجه حينها من Hugging Face.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: ['**تحتاج إلى Docker، ويطلب التوثيق 6 GB من الذاكرة على الأقل له.**'],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'بيئة الحاويات',
            'ما تقوله المصادر': 'Docker على Intel أو ARM بما فيها Apple Silicon',
          },
          {
            'البند': 'ذاكرة Docker',
            'ما تقوله المصادر': '6 GB على الأقل، والأفضل 8 GB',
          },
          {
            'البند': 'GPU',
            'ما تقوله المصادر': 'غير مطلوب',
          },
          {
            'البند': 'حد الرفع',
            'ما تقوله المصادر': '50 MB للملف ما لم يُغيَّر',
          },
          {
            'البند': 'إجابات Ask',
            'ما تقوله المصادر': 'Ollama مع نموذج منزَّل',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما تصفه المصادر',
        items: [
          '**عرض العناصر.** أطر للعناوين والفقرات والجداول والصور مع إمكانية إخفاء الأنواع.',
          '**التحرير.** تصحيح النص والبنية مع سجل.',
          '**MCP.** يقرأ الوكلاء الأقسام اللازمة فقط ضمن ميزانية رموز ويستشهدون بمقاطع يتحقق منها الخادم.',
          '**التصدير.** Markdown وDocling JSON وDocLang.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يجري التحليل في حاويتك أو على خادم Docling Serve الخاص بك.** قد يرسل عميل MCP ما يقرؤه إلى مزوّد نموذجه. لم يفحص PromptQuorum حركة الشبكة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**دقة الاستخراج.** لم نعالج مستندات.',
          '**اللغة العربية.** يذكر التوثيق أن نموذج ترتيب الأقسام الافتراضي مدرَّب على الإنجليزية.',
          '**التدقيق الأمني.** لا يُذكر تدقيق خارجي؛ لا تعرض الخدمة على شبكات غير موثوقة.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح',
        items: [
          '**مطورو خطوط المعالجة** الذين يريدون رؤية الأخطاء على الصفحة.',
          '**مستخدمو الوكلاء** الذين يريدون استشهادات على مستوى الصفحة دون قاعدة متجهات.',
          '**لا يناسب** من يريد تطبيق سطح مكتب بنقرة أو رفع ملفات Word وصور.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[Docling](/ar/power-local-llm/docling-review)',
            'المنصات': 'Linux, Mac, Windows',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'المكتبة الأساسية وأداة سطر الأوامر بصيغ إدخال أكثر',
          },
          {
            'التطبيق': '[OpenDataLoader PDF](/ar/power-local-llm/opendataloader-pdf-review)',
            'المنصات': 'Linux, Mac, Windows',
            'السعر / الترخيص': 'مجاني جزئيًا / Apache-2.0',
            'الفرق الأساسي': 'محلل PDF بمخرجات منظمة لأنظمة RAG',
          },
          {
            'التطبيق': '[MinerU](/ar/power-local-llm/mineru-review)',
            'المنصات': 'Linux, Mac, Windows',
            'السعر / الترخيص': 'مجاني / MinerU Open Source License',
            'الفرق الأساسي': 'محلل لملفات PDF وOffice وEPUB وHTML والصور',
          },
        ],
        note: 'تحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل Docling Studio.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل هو من مشروع Docling؟',
            a: 'تنشره scub-france في مستودعها الخاص، وتصفه المصادر بأنه مبني على Docling.',
          },
          {
            q: 'هل يستخدم تضمينات أو قاعدة متجهات؟',
            a: 'يوصف خادم المستندات عبر MCP بأنه يعمل دون تقطيع أو تضمينات أو قاعدة متجهات.',
          },
          {
            q: 'هل أستطيع استخدام خادم Docling الخاص بي؟',
            a: 'نعم، صورة `latest-remote` ترسل ملفات PDF إلى عنوان Docling Serve الذي تحدده.',
          },
          {
            q: 'لماذا الواجهة بالفرنسية؟',
            a: 'يذكر التوثيق أن الفرنسية هي الافتراضية، ويمكن تغييرها من الإعدادات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يسد Docling Studio فجوة واضحة: رؤية ما تعرّف عليه المحلل على الصفحة وتصحيحه. الإصدارات حديثة والترخيص مرن. قبل المستندات الحساسة أبقِ المنفذ خاصًا أو أوقف MCP، ولا تنتظر ميزة الأسئلة قبل تفعيلها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ملف README والتوثيق: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — قُرئ في 25 ديسمبر 2026.',
          '[التوثيق: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — قُرئ في 25 ديسمبر 2026.',
          '[التوثيق: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — قُرئ في 25 ديسمبر 2026.',
          '[صفحة الإصدارات: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — قُرئ في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Docling: مراجعة](/ar/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: مراجعة](/ar/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: مراجعة](/ar/power-local-llm/mineru-review)',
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
    theme: 'RAG & Document Chat',
    title: 'Docling Studio 리뷰: Ask 기능은 기본 숨김',
    seoTitle: 'Docling Studio 리뷰: Ask 기능은 기본 숨김',
    intro: '[Docling Studio](https://scub-france.github.io/docling-Studio/)는 [Docling](/ko/power-local-llm/docling-review)이 PDF에서 읽어 낸 요소마다 상자를 표시하는 MIT 라이선스 웹 앱입니다. v0.7.6은 2026년 12월 22일에 공개되었습니다. 이 리뷰는 [README](https://github.com/scub-france/Docling-Studio), 문서, 릴리스를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Docling Studio의 질문 기능 Ask는 ASK_MODE=visible을 설정해야 나타나고 MCP는 인증 없이 실행됩니다. Docker 설치, 요구 사항, 한계와 대안을 정리했습니다.',
    twitterDescription: 'Docling Studio: Docling이 PDF에서 읽은 내용을 확인합니다. Ask는 기본 꺼짐, MCP는 인증 없음.',
    audience: 'AI 모델에 쓰기 전에 문서 추출 결과를 확인하려는 개발자와 팀.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Docling Studio 리뷰',
    targetKeywords: [
      'docling studio',
      'docling studio 리뷰',
      'docling gui',
      'docling 웹 ui',
      'pdf 경계 상자 보기',
      'docling mcp 서버',
      '청크 없는 rag',
    ],
    current_models_mentioned: ['Docling', 'granite4.1:3b', 'granite-embedding-reranker-english-r2'],
    current_hardware_mentioned: ['CPU', 'Apple Silicon', 'Docker'],
    leadAnswerBlock: '**Docling Studio는 Docling이 PDF에서 읽은 내용을 확인하고 고치는 자체 호스팅 웹 앱입니다.** **질문 기능 Ask는 백엔드를 `ASK_MODE=visible`로 실행하기 전까지 숨겨져 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: '설치 직후 PDF에 질문할 수 있습니까?',
        answer: '기본 설정으로는 불가능합니다. 문서에 따르면 `ASK_MODE=visible`이어야 Ask가 나타나고, 문장형 답변에는 Ollama와 모델도 필요합니다.',
        bullets: ['Docker 명령 하나로 실행하며 문서에 따르면 GPU가 필요 없습니다.', 'PDF만 가져올 수 있습니다.', '에이전트는 MCP로 문서를 읽습니다.'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Docling Studio 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Docling Studio란 무엇입니까',
        anchor: 'what-is-docling-studio',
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
            text: 'Docling Studio는 PDF에 Docling을 실행하고 감지한 요소의 상자를 문서 트리 옆에 그립니다.',
          },
          {
            type: 'plain-terms',
            text: 'PDF를 올려 제목, 표, 본문 인식 결과를 확인하고 고친 뒤 내보냅니다.',
          },
        ],
        items: [
          '유지 관리: v0.7.6이 2026년 12월 22일에 나와 방치 프로젝트 경고는 없습니다.',
          '별도 프로젝트: Docling 라이브러리가 아니라 그 화면입니다.',
          '보안: MCP 서버는 기본으로 켜져 있고 인증이 없습니다.',
          '라이선스: MIT, 무료입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'README, 문서, 릴리스 노트를 근거로 합니다. PromptQuorum은 문서를 처리하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Docling Studio 설치 전에 확인할 점',
        content: '**실제 문서를 넣기 전에 확인하십시오.**',
        items: [
          'Ask: 기본 숨김입니다. 모델이 없으면 관련 구간만 찾고, Ollama가 있으면 인용이 달린 답변도 씁니다.',
          'MCP: 인증 없이 켜져 있어 문서는 3000번 포트를 비공개로 두라고 안내합니다. 설정에서 끌 수 있습니다.',
          '데이터: `docker run`만 쓰고 볼륨을 연결하지 않으면 컨테이너 삭제 시 문서가 사라집니다.',
          '데모: [Hugging Face Space](https://pier-jean-docling-studio.hf.space/)는 타인의 서버에서 실행되므로 기밀 파일을 올리지 마십시오.',
          '대안: 스크립트 변환만 필요하면 [Docling](/ko/power-local-llm/docling-review)을 직접 쓰면 됩니다.',
        ],
        note: '2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 Docling Studio를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-docling-studio',
        title: 'Docling Studio란 무엇입니까',
        content: [
          '**Docling Studio는 Docling의 문서 분석에 시각 화면을 얹은 것입니다.** scub-france 조직이 [GitHub](https://github.com/scub-france/Docling-Studio)에서 관리하며 컨테이너 안이나 직접 운영하는 Docling Serve 서버에서 분석합니다.',
          '추출한 글과 구조는 이력을 남기며 수정하고 Markdown, Docling JSON, DocLang으로 내보냅니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**데스크톱 설치 파일이 아니라 컨테이너 이미지로 제공됩니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': 'Docker 이미지',
            '받는 방법': '`docker run -p 127.0.0.1:3000:3000 ghcr.io/scub-france/docling-studio:latest-local`',
          },
          {
            '항목': 'Docker Compose',
            '받는 방법': '소스에서 빌드, [Get started](https://scub-france.github.io/docling-Studio/getting-started/) 참고',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[프로젝트 문서](https://scub-france.github.io/docling-Studio/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '별도의 개인정보 처리방침은 찾지 못했습니다',
          },
        ],
        note: '첫 분석은 Docling이 Hugging Face에서 모델을 내려받아 더 오래 걸립니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        itemHeadings: true,
        content: ['**Docker가 필요하며 문서는 6 GB 이상의 메모리를 요구합니다.**'],
        columns: ['항목', '자료의 설명'],
        rows: [
          {
            '항목': '컨테이너 환경',
            '자료의 설명': 'Intel 또는 ARM(Apple Silicon 포함)의 Docker',
          },
          {
            '항목': 'Docker 메모리',
            '자료의 설명': '최소 6 GB, 8 GB 권장',
          },
          {
            '항목': 'GPU',
            '자료의 설명': '필요 없음',
          },
          {
            '항목': '업로드 한도',
            '자료의 설명': '변경하지 않으면 파일당 50 MB',
          },
          {
            '항목': 'Ask 답변',
            '자료의 설명': 'Ollama와 내려받은 모델',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '자료에 설명된 기능',
        items: [
          '**요소 보기.** 제목, 문단, 표, 그림에 상자를 표시하고 유형별로 숨길 수 있습니다.',
          '**편집.** 글과 구조 수정과 이력.',
          '**MCP.** 에이전트가 토큰 예산 안에서 필요한 절만 읽고 서버가 검증한 구절을 인용합니다.',
          '**내보내기.** Markdown, Docling JSON, DocLang.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**분석은 직접 운영하는 컨테이너나 Docling Serve 서버에서 이뤄집니다.** MCP 클라이언트는 읽은 내용을 자체 모델 제공사로 보낼 수 있습니다. PromptQuorum은 네트워크 트래픽을 살펴보지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**추출 정확도.** 문서를 처리해 보지 않았습니다.',
          '**한국어 처리.** 문서에 따르면 기본 구간 순위 모델은 영어로 학습되어, 한국어 문서의 순위 품질은 확인하지 않았습니다. 단어 일치로 순위를 매기는 `ASK_RANKER=lexical` 설정도 있습니다.',
          '**보안 감사.** 외부 감사 언급이 없으므로 신뢰할 수 없는 네트워크에 노출하지 마십시오.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**분석 파이프라인을 만드는 개발자**로 페이지에서 오류를 보려는 분.',
          '**에이전트 사용자**로 벡터 DB 없이 페이지 단위 인용을 원하는 분.',
          '클릭 한 번의 데스크톱 앱이나 Word·이미지 업로드를 원하면 **맞지 않습니다**.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Docling](/ko/power-local-llm/docling-review)',
            '플랫폼': 'Linux, Mac, Windows',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '바탕이 되는 라이브러리와 명령줄 도구, 더 많은 입력 형식',
          },
          {
            '앱': '[OpenDataLoader PDF](/ko/power-local-llm/opendataloader-pdf-review)',
            '플랫폼': 'Linux, Mac, Windows',
            '가격 / 라이선스': '부분 무료 / Apache-2.0',
            '주요 차이': 'RAG용 구조화 출력을 내는 PDF 파서',
          },
          {
            '앱': '[MinerU](/ko/power-local-llm/mineru-review)',
            '플랫폼': 'Linux, Mac, Windows',
            '가격 / 라이선스': '무료 / MinerU Open Source License',
            '주요 차이': 'PDF, Office, EPUB, HTML, 이미지를 다루는 파서',
          },
        ],
        note: '가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오. 어느 것도 Docling Studio와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Docling 프로젝트가 만든 것입니까?',
            a: 'scub-france가 자체 저장소에서 공개하며, 확인한 자료는 Docling을 기반으로 한다고 설명합니다.',
          },
          {
            q: '임베딩이나 벡터 DB를 씁니까?',
            a: 'MCP 문서 서버는 청크, 임베딩, 벡터 저장소 없이 동작한다고 설명됩니다.',
          },
          {
            q: '내 Docling 서버를 쓸 수 있습니까?',
            a: '예, `latest-remote` 이미지는 지정한 Docling Serve 주소로 PDF를 보냅니다.',
          },
          {
            q: '화면이 왜 프랑스어입니까?',
            a: '문서에 따르면 기본 언어가 프랑스어이며 설정에서 바꿀 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Docling Studio는 파서가 인식한 내용을 페이지에서 확인하고 고치는 빈틈을 메웁니다. 릴리스가 최근이고 라이선스가 너그럽습니다. 민감한 자료 전에는 포트를 비공개로 두거나 MCP를 끄고, 질문 기능은 켠 뒤에 쓰십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README와 문서: scub-france/Docling-Studio](https://github.com/scub-france/Docling-Studio) — 2026년 12월 25일 확인.',
          '[문서: Get started](https://scub-france.github.io/docling-Studio/getting-started/) — 2026년 12월 25일 확인.',
          '[문서: MCP document server](https://scub-france.github.io/docling-Studio/mcp-server/) — 2026년 12월 25일 확인.',
          '[릴리스 페이지: v0.7.6](https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6) — 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Docling: 리뷰](/ko/power-local-llm/docling-review)',
          '[OpenDataLoader PDF: 리뷰](/ko/power-local-llm/opendataloader-pdf-review)',
          '[MinerU: 리뷰](/ko/power-local-llm/mineru-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
