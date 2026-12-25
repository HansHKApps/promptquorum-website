// Morphik Core Review
// Slug: morphik-core-review
// Companion to: ragflow-document-understanding-rag-review, openrag-review, onyx-review
// Sources read 2026-12-25 (no hands-on testing): repository files and dev.morphik.ai. Cloud prices are vendor-billed USD.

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
    theme: 'RAG & Document Chat',
    originalSource: 'https://dev.morphik.ai',
    nugget: {
      angle: 'telemetry on when self-hosted',
      fact: 'Telemetry is enabled by default and logs are periodically uploaded to logs.morphik.ai; TELEMETRY=false disables it.',
      sourceUrl: 'https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md',
      readDate: '2026-12-25',
    },
    title: 'Morphik Core Review: Telemetry Is On When You Self-Host',
    seoTitle: 'Morphik Core Review: Telemetry Is On When You Self-Host',
    intro: '[Morphik Core](https://dev.morphik.ai) is a retrieval engine from Morphik, Inc. that stores and searches documents, images and video for AI applications. You can use the hosted service or run it yourself. This review is based on the repository and the official website, read on 25 December 2026; PromptQuorum has not installed or tested Morphik Core.',
    metaDescription: 'Morphik Core review: a retrieval engine for documents and video you can self-host with Ollama. Telemetry, sign-in and licence limits to check first.',
    twitterDescription: 'Morphik Core review: self-hosted retrieval with local models, plus the telemetry, sign-in and licence points to check before you install it.',
    audience: 'Developers who want to self-host document retrieval and need to know what leaves the machine, what protects the server and what the licence allows.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Morphik Core review',
    targetKeywords: [
      'Morphik Core review',
      'morphik core',
      'morphik self hosted',
      'morphik ollama',
      'morphik telemetry',
      'morphik license',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Core is a self-hostable retrieval engine for visually rich documents, with local models available through Ollama or Lemonade.** **Self-hosted installs send operational telemetry to the maker unless you set `TELEMETRY=false`.**',
    quickAnswerTop: {
      en: {
        question: 'Can Morphik Core run fully locally?',
        answer: 'According to the documentation, models can: with Ollama or Lemonade for embeddings and answers, documents are processed on your machine. Telemetry is a separate setting, so check the defaults first.',
        bullets: [
          'Set up through Docker or a manual Python install.',
          'A hosted service is offered separately.',
          'Licence is source-available, not open source.',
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
        label: 'Before You Install Morphik Core',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Morphik Core?',
        anchor: 'what-is-morphik-core',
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
        label: 'Features in the Sources',
        anchor: 'key-features',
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
            text: 'Morphik Core is a server that reads your documents and lets an application or chat search them.',
          },
          {
            type: 'plain-terms',
            text: 'You run it in Docker, point it at a local model, upload files and ask questions about them.',
          },
        ],
        items: [
          'Maintenance: the newest commit on the main branch is dated 14 December 2026, so no stale-project warning applies; no GitHub release is published.',
          'Scope: text, PDFs, images and video, with a web console, REST API, Python SDK and MCP access.',
          'Licence: Business Source License 1.1.',
          'Maker: Morphik, Inc., which says it is based in the United States.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Morphik Core',
        content: '**Check four defaults before you load real documents.**',
        items: [
          '**Telemetry.** The [telemetry note](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md) says operation names, status, duration and token counts are logged and periodically uploaded to logs.morphik.ai. `TELEMETRY=false` turns it off.',
          '**Sign-in.** The [Docker installer](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh) turns authentication off if you press Enter at the password prompt, and the [compose file](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml) publishes port 8000 without restricting it to this computer.',
          '**Old installs.** The [Docker guide](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md) says installers from before 4 September 2026 created a stop script that deleted the database; replace it on such a setup.',
          '**Licence.** Per the [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE), production use is free only while the gross revenue tied to it stays under US$2,000 per month; the `ee` folder has its own enterprise licence.',
          '**Alternatives.** See the table below if you need an Apache-2.0 or MIT licence.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not run the installer.',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'What Is Morphik Core?',
        content: [
          '**Morphik Core ingests unstructured files and returns relevant passages or pages to a language model.** The maker highlights ColPali-based search, which works on page images so that charts and diagrams are not reduced to plain text.',
          'The company website [morphik.ai](https://morphik.ai) now markets back-office automation for care operators. The repository describes Morphik Core as the engine behind it, offered to developers on [dev.morphik.ai](https://dev.morphik.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Self-hosting starts from the GitHub repository and needs a terminal.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Docker setup',
            Details: 'Clone the [repository](https://github.com/morphik-org/morphik-core), then run `./install_docker.sh`; a PowerShell version is included',
          },
          {
            Option: 'Manual setup',
            Details: '[Installation guide](https://dev.morphik.ai/docs/self-hosting) for macOS, Linux and Windows',
          },
          {
            Option: 'Hosted plans',
            Details: '[Pricing page](https://dev.morphik.ai/pricing): free tier, Pro at $59 per month, Team at $799 per month',
          },
          {
            Option: 'Website',
            Details: '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            Option: 'Source code',
            Details: '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            Option: 'Privacy policy',
            Details: '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'The README says the maker cannot give full support for self-hosted installs.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The Docker guide recommends 8 GB of RAM or more and at least 10 GB of free disk space.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Docker route',
            'What the sources say': 'Docker and Docker Compose; PostgreSQL and Redis run as containers',
          },
          {
            Item: 'Manual route',
            'What the sources say': 'Python 3.12, Rust, PostgreSQL with pgvector, Docker for background services',
          },
          {
            Item: 'Local models',
            'What the sources say': 'Ollama on Windows, macOS or Linux; Lemonade on Windows only',
          },
          {
            Item: 'Model memory',
            'What the sources say': 'Extra RAM or video memory depends on the model you choose',
          },
          {
            Item: 'First OCR run',
            'What the sources say': 'Downloads OCR model files from www.modelscope.cn',
          },
        ],
        note: 'The manual route lists more system packages, such as poppler and libmagic.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**These come from the README and documentation; none has been tested.**',
        ],
        items: [
          '**Visual retrieval** over PDFs, images and video.',
          '**Metadata extraction**, including bounding boxes and classification.',
          '**MCP server** so clients such as Claude Desktop can query the knowledge base.',
          '**User and folder scoping** to separate data sets.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers** building search over manuals, drawings or scanned documents.',
          '**Teams** that can operate Docker, a database and a model server themselves.',
          '**Not for** people looking for a desktop app they install with a double click.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Retrieval quality and speed.** The website publishes benchmark figures from the maker; none was checked here.',
          '**Offline operation** of the full stack and its network traffic.',
          '**Which data the hosted console keeps** when you only self-host.',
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
            App: '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            Platforms: 'Linux (Docker)',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Document layout analysis with citations',
          },
          {
            App: '[OpenRAG](/power-local-llm/openrag-review)',
            Platforms: 'Mac, Linux, Windows (WSL)',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Visual workflow builder on Langflow and OpenSearch',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Platforms: 'Self-hosted, web',
            'Price / license': 'Freemium / MIT core plus enterprise edition',
            'Key difference': 'Company search and chat with ready connectors',
          },
        ],
        note: 'Compare current licences and limits on each project’s own page; none was tested against Morphik Core.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Morphik Core open source?',
            a: 'No. The licence text itself says the Business Source License is not an open-source licence. It converts to Apache 2.0 on a change date stated in the file.',
          },
          {
            q: 'Does Morphik Core work with Claude or other MCP clients?',
            a: 'The documentation describes an MCP package, `@morphik/mcp`, that connects a local or hosted Morphik server to MCP clients. A cloud client receives the passages it retrieves.',
          },
          {
            q: 'Does Morphik use my documents for training?',
            a: 'The privacy policy says customer data is not used to train general or public models unless a contract allows it. It also says self-hosted setups are mainly governed by your own contract and policies.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Morphik Core is worth a look for developers who need retrieval over visually rich documents and can run a Docker stack with a local model. Before using real data, set the telemetry variable, choose a password and read the licence limit. People who want a one-click app or a permissive licence should start with an alternative.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Morphik Core repository](https://github.com/morphik-org/morphik-core): README, licence, Docker guide, telemetry note and installer, read 25 December 2026.',
          '[Morphik documentation](https://dev.morphik.ai/docs/self-hosting): installation, local inference and MCP, read 25 December 2026.',
          '[Pricing](https://dev.morphik.ai/pricing) and [privacy policy](https://dev.morphik.ai/privacy), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[RAGFlow Review](/power-local-llm/ragflow-document-understanding-rag-review)',
          '[OpenRAG Review](/power-local-llm/openrag-review)',
          '[Onyx Review](/power-local-llm/onyx-review)',
          '[Local LLM Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Morphik Core Review: Telemetry Is On When You Self-Host',
      description: 'Morphik Core review: a retrieval engine for documents and video you can self-host with Ollama. Telemetry, sign-in and licence limits to check first.',
      url: 'https://www.promptquorum.com/power-local-llm/morphik-core-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers evaluating a self-hosted retrieval engine',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Morphik Core',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
        {
          '@type': 'Thing',
          name: 'Morphik, Inc.',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/morphik-core-review',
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
          name: 'Morphik Core Review',
          item: 'https://www.promptquorum.com/power-local-llm/morphik-core-review',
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
    title: 'Morphik Core Review: Telemetrie ist beim Selbsthosten an',
    seoTitle: 'Morphik Core Review: Telemetrie ist beim Selbsthosten an',
    intro: '[Morphik Core](https://dev.morphik.ai) ist eine Retrieval-Engine der Morphik, Inc., die Dokumente, Bilder und Videos für KI-Anwendungen speichert und durchsucht. Sie können den gehosteten Dienst nutzen oder die Engine selbst betreiben. Diese Übersicht stützt sich auf das Repository und die offizielle Website, gelesen am 25. Dezember 2026; PromptQuorum hat Morphik Core weder installiert noch getestet.',
    metaDescription: 'Morphik Core Review: Suchmaschine für Dokumente und Videos, selbst hostbar mit Ollama. Was Sie zu Telemetrie, Anmeldung und Lizenz vorher prüfen.',
    twitterDescription: 'Morphik Core Review: lokales Retrieval mit Ollama sowie Telemetrie, Anmeldung und Lizenz, die Sie vor der Installation prüfen sollten.',
    audience: 'Entwickler, die Dokumentensuche selbst hosten wollen und wissen müssen, was den Rechner verlässt, was den Server schützt und was die Lizenz erlaubt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Morphik Core Review',
    targetKeywords: [
      'Morphik Core Review',
      'morphik core',
      'morphik selbst hosten',
      'morphik ollama',
      'morphik telemetrie',
      'morphik lizenz',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Core ist eine selbst hostbare Retrieval-Engine für Dokumente mit vielen Grafiken; lokale Modelle laufen über Ollama oder Lemonade.** **Selbst gehostete Installationen senden Betriebstelemetrie an den Hersteller, sofern Sie nicht `TELEMETRY=false` setzen.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Morphik Core vollständig lokal?',
        answer: 'Die Modelle laut Dokumentation ja: Mit Ollama oder Lemonade für Embeddings und Antworten werden Dokumente auf Ihrem Rechner verarbeitet. Die Telemetrie ist eine eigene Einstellung, prüfen Sie also zuerst die Vorgaben.',
        bullets: [
          'Einrichtung über Docker oder manuell mit Python.',
          'Ein gehosteter Dienst wird separat angeboten.',
          'Der Quellcode ist einsehbar, aber nicht Open Source.',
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
        label: 'Bevor Sie Morphik Core installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Morphik Core?',
        anchor: 'what-is-morphik-core',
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
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Für wen es passt',
        anchor: 'who-should-use',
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
            text: 'Morphik Core ist ein Server, der Ihre Dokumente einliest und sie für eine Anwendung oder einen Chat durchsuchbar macht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten ihn in Docker, verbinden ein lokales Modell, laden Dateien hoch und stellen Fragen dazu.',
          },
        ],
        items: [
          'Pflege: Der neueste Commit im Hauptzweig ist vom 14. Dezember 2026, daher gilt keine Veraltet-Warnung; ein GitHub-Release gibt es nicht.',
          'Umfang: Text, PDFs, Bilder und Video mit Web-Konsole, REST-API, Python-SDK und MCP-Zugriff.',
          'Lizenz: Business Source License 1.1.',
          'Hersteller: Morphik, Inc., laut eigener Angabe mit Sitz in den USA.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Morphik Core installieren',
        content: '**Prüfen Sie vier Voreinstellungen, bevor Sie echte Dokumente laden.**',
        items: [
          '**Telemetrie.** Laut [Telemetrie-Hinweis](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md) werden Vorgangsname, Status, Dauer und Token-Zahlen protokolliert und regelmäßig an logs.morphik.ai hochgeladen. `TELEMETRY=false` schaltet das ab.',
          '**Anmeldung.** Der [Docker-Installer](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh) schaltet die Authentifizierung ab, wenn Sie bei der Passwortfrage nur Enter drücken, und die [Compose-Datei](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml) veröffentlicht Port 8000 ohne Beschränkung auf diesen Rechner.',
          '**Alte Installationen.** Laut [Docker-Anleitung](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md) erzeugten Installer vor dem 4. September 2026 ein Stopp-Skript, das die Datenbank löschte; ersetzen Sie es dort.',
          '**Lizenz.** Laut [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE) ist der Produktivbetrieb nur kostenlos, solange der damit verbundene Bruttoumsatz unter US$2.000 im Monat bleibt; der Ordner `ee` hat eine eigene Enterprise-Lizenz.',
          '**Alternativen.** Die Tabelle unten hilft, wenn Sie eine Apache-2.0- oder MIT-Lizenz brauchen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat den Installer nicht ausgeführt.',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'Was ist Morphik Core?',
        content: [
          '**Morphik Core liest unstrukturierte Dateien ein und liefert passende Textstellen oder Seiten an ein Sprachmodell.** Der Hersteller hebt die ColPali-Suche hervor, die auf Seitenbildern arbeitet, damit Diagramme nicht zu reinem Text schrumpfen.',
          'Die Firmenwebsite [morphik.ai](https://morphik.ai) bewirbt heute Backoffice-Automatisierung für Pflegebetreiber. Das Repository beschreibt Morphik Core als die Engine dahinter, für Entwickler unter [dev.morphik.ai](https://dev.morphik.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Selbsthosting beginnt im GitHub-Repository und braucht ein Terminal.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Docker-Einrichtung',
            Details: '[Repository](https://github.com/morphik-org/morphik-core) klonen, dann `./install_docker.sh` ausführen; eine PowerShell-Variante liegt bei',
          },
          {
            Option: 'Manuelle Einrichtung',
            Details: '[Installationsanleitung](https://dev.morphik.ai/docs/self-hosting) für macOS, Linux und Windows',
          },
          {
            Option: 'Gehostete Tarife',
            Details: '[Preisseite](https://dev.morphik.ai/pricing): Gratisstufe, Pro für $59 im Monat, Team für $799 im Monat',
          },
          {
            Option: 'Website',
            Details: '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            Option: 'Quellcode',
            Details: '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            Option: 'Datenschutzerklärung',
            Details: '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'Laut README kann der Hersteller für selbst gehostete Installationen keinen vollen Support leisten. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die Docker-Anleitung empfiehlt mindestens 8 GB RAM und 10 GB freien Speicherplatz.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Docker-Weg',
            'Laut Quellen': 'Docker und Docker Compose; PostgreSQL und Redis laufen als Container',
          },
          {
            Punkt: 'Manueller Weg',
            'Laut Quellen': 'Python 3.12, Rust, PostgreSQL mit pgvector, Docker für Hintergrunddienste',
          },
          {
            Punkt: 'Lokale Modelle',
            'Laut Quellen': 'Ollama unter Windows, macOS oder Linux; Lemonade nur unter Windows',
          },
          {
            Punkt: 'Modellspeicher',
            'Laut Quellen': 'Zusätzlicher RAM oder Videospeicher hängt vom Modell ab',
          },
          {
            Punkt: 'Erster OCR-Lauf',
            'Laut Quellen': 'Lädt OCR-Modelldateien von www.modelscope.cn',
          },
        ],
        note: 'Der manuelle Weg nennt weitere Systempakete wie poppler und libmagic.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Die Angaben stammen aus README und Dokumentation; keine wurde getestet.**',
        ],
        items: [
          '**Visuelles Retrieval** über PDFs, Bilder und Video.',
          '**Metadaten-Extraktion** samt Bounding Boxes und Klassifizierung.',
          '**MCP-Server**, damit Clients wie Claude Desktop die Wissensbasis abfragen.',
          '**Trennung nach Nutzern und Ordnern** für getrennte Datenbestände.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt',
        items: [
          '**Entwickler**, die eine Suche über Handbücher, Zeichnungen oder Scans bauen.',
          '**Teams**, die Docker, Datenbank und Modellserver selbst betreiben können.',
          '**Nicht geeignet** für alle, die eine Desktop-App per Doppelklick suchen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Trefferqualität und Tempo.** Die Website nennt Benchmarkwerte des Herstellers; sie wurden hier nicht geprüft.',
          '**Offline-Betrieb** des gesamten Stacks und sein Netzwerkverkehr.',
          '**Welche Daten die gehostete Konsole speichert**, wenn Sie nur selbst hosten.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            Plattformen: 'Linux (Docker)',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            Hauptunterschied: 'Layoutanalyse von Dokumenten mit Quellenangaben',
          },
          {
            App: '[OpenRAG](/power-local-llm/openrag-review)',
            Plattformen: 'Mac, Linux, Windows (WSL)',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            Hauptunterschied: 'Visueller Workflow-Editor auf Langflow und OpenSearch',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Plattformen: 'Selbst gehostet, Web',
            'Preis / Lizenz': 'Freemium / MIT-Kern plus Enterprise-Edition',
            Hauptunterschied: 'Firmensuche und Chat mit fertigen Konnektoren',
          },
        ],
        note: 'Prüfen Sie Lizenzen und Grenzen auf den Seiten der Projekte; keines wurde gegen Morphik Core getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Morphik Core Open Source?',
            a: 'Nein. Der Lizenztext sagt selbst, dass die Business Source License keine Open-Source-Lizenz ist. Zu einem dort genannten Stichtag geht sie in Apache 2.0 über.',
          },
          {
            q: 'Funktioniert Morphik Core mit Claude oder anderen MCP-Clients?',
            a: 'Die Dokumentation beschreibt das MCP-Paket `@morphik/mcp`, das einen lokalen oder gehosteten Morphik-Server mit MCP-Clients verbindet. Ein Cloud-Client erhält dabei die abgerufenen Textstellen.',
          },
          {
            q: 'Trainiert Morphik mit meinen Dokumenten?',
            a: 'Laut Datenschutzerklärung werden Kundendaten ohne vertragliche Erlaubnis nicht zum Training allgemeiner oder öffentlicher Modelle genutzt. Für selbst gehostete Installationen gelten vor allem Ihr Vertrag und Ihre eigenen Richtlinien.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Morphik Core lohnt einen Blick für Entwickler, die Dokumente mit vielen Grafiken durchsuchen und einen Docker-Stack mit lokalem Modell betreiben können. Setzen Sie vor echten Daten die Telemetrie-Variable, vergeben Sie ein Passwort und lesen Sie die Lizenzgrenze. Wer eine Ein-Klick-App oder eine freie Lizenz will, beginnt besser bei einer Alternative.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Morphik-Core-Repository](https://github.com/morphik-org/morphik-core): README, Lizenz, Docker-Anleitung, Telemetrie-Hinweis und Installer, gelesen am 25. Dezember 2026.',
          '[Morphik-Dokumentation](https://dev.morphik.ai/docs/self-hosting): Installation, lokale Inferenz und MCP, gelesen am 25. Dezember 2026.',
          '[Preise](https://dev.morphik.ai/pricing) und [Datenschutzerklärung](https://dev.morphik.ai/privacy), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[RAGFlow Review](/de/power-local-llm/ragflow-document-understanding-rag-review)',
          '[OpenRAG Review](/de/power-local-llm/openrag-review)',
          '[Onyx Review](/de/power-local-llm/onyx-review)',
          '[Verzeichnis lokaler LLM-Software](/de/directory)',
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
    title: 'Morphik Core : télémétrie active en auto-hébergement',
    seoTitle: 'Morphik Core : télémétrie active en auto-hébergement',
    intro: '[Morphik Core](https://dev.morphik.ai) est un moteur de recherche documentaire de Morphik, Inc. qui stocke et interroge documents, images et vidéos pour des applications d’IA. Vous pouvez utiliser le service hébergé ou l’exploiter vous-même. Cette présentation s’appuie sur le dépôt et le site officiel, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Morphik Core.',
    metaDescription: 'Avis Morphik Core : moteur de recherche documentaire auto-hébergeable avec Ollama. Télémétrie, connexion et limites de licence à vérifier avant.',
    twitterDescription: 'Morphik Core : recherche documentaire locale avec Ollama, et les points de télémétrie, de connexion et de licence à vérifier avant d’installer.',
    audience: 'Développeurs qui veulent auto-héberger la recherche documentaire et doivent savoir ce qui sort de la machine, ce qui protège le serveur et ce que permet la licence.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Morphik Core',
    targetKeywords: [
      'avis Morphik Core',
      'morphik core',
      'morphik auto-hébergé',
      'morphik ollama',
      'morphik télémétrie',
      'licence morphik',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Core est un moteur de recherche auto-hébergeable pour des documents riches en visuels, avec des modèles locaux via Ollama ou Lemonade.** **Les installations auto-hébergées envoient une télémétrie de fonctionnement à l’éditeur, sauf si vous définissez `TELEMETRY=false`.**',
    quickAnswerTop: {
      fr: {
        question: 'Morphik Core peut-il tourner entièrement en local ?',
        answer: 'Pour les modèles, oui selon la documentation : avec Ollama ou Lemonade pour les embeddings et les réponses, les documents sont traités sur votre machine. La télémétrie est un réglage distinct, vérifiez d’abord les valeurs par défaut.',
        bullets: [
          'Installation par Docker ou manuellement avec Python.',
          'Un service hébergé est proposé à part.',
          'Le code est consultable, mais la licence n’est pas open source.',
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
        label: 'Avant d’installer Morphik Core',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Morphik Core ?',
        anchor: 'what-is-morphik-core',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions selon les sources',
        anchor: 'key-features',
      },
      {
        label: 'À qui il convient',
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
            text: 'Morphik Core est un serveur qui lit vos documents et permet à une application ou à un chat de les interroger.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le lancez dans Docker, le reliez à un modèle local, envoyez des fichiers et posez des questions.',
          },
        ],
        items: [
          'Maintenance : le dernier commit de la branche principale date du 14 décembre 2026, aucun avertissement de projet inactif ne s’applique ; aucune version n’est publiée sur GitHub.',
          'Périmètre : texte, PDF, images et vidéo, avec console web, API REST, SDK Python et accès MCP.',
          'Licence : Business Source License 1.1.',
          'Éditeur : Morphik, Inc., qui se dit basée aux États-Unis.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Morphik Core',
        content: '**Vérifiez quatre réglages avant de charger de vrais documents.**',
        items: [
          '**Télémétrie.** La [note de télémétrie](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md) indique que le nom des opérations, leur statut, leur durée et le nombre de tokens sont journalisés puis envoyés régulièrement à logs.morphik.ai. `TELEMETRY=false` désactive l’envoi.',
          '**Connexion.** Le [script d’installation Docker](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh) désactive l’authentification si vous appuyez sur Entrée à la demande de mot de passe, et le [fichier compose](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml) publie le port 8000 sans le limiter à cet ordinateur.',
          '**Anciennes installations.** Le [guide Docker](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md) indique que les installateurs antérieurs au 4 septembre 2026 créaient un script d’arrêt qui supprimait la base ; remplacez-le.',
          '**Licence.** Selon la [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE), l’usage en production n’est gratuit que si le chiffre d’affaires brut associé reste sous 2 000 US$ par mois ; le dossier `ee` a sa propre licence entreprise.',
          '**Alternatives.** Le tableau plus bas aide si vous avez besoin d’une licence Apache 2.0 ou MIT.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a pas exécuté l’installateur.',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'Qu’est-ce que Morphik Core ?',
        content: [
          '**Morphik Core ingère des fichiers non structurés et renvoie les passages ou pages pertinents à un modèle de langage.** L’éditeur met en avant une recherche fondée sur ColPali, qui travaille sur les images de pages pour ne pas réduire les graphiques à du texte.',
          'Le site [morphik.ai](https://morphik.ai) présente désormais de l’automatisation administrative pour des établissements de soins. Le dépôt décrit Morphik Core comme le moteur sous-jacent, proposé aux développeurs sur [dev.morphik.ai](https://dev.morphik.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**L’auto-hébergement part du dépôt GitHub et demande un terminal.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Installation Docker',
            Détails: 'Cloner le [dépôt](https://github.com/morphik-org/morphik-core), puis lancer `./install_docker.sh` ; une version PowerShell est fournie',
          },
          {
            Option: 'Installation manuelle',
            Détails: '[Guide d’installation](https://dev.morphik.ai/docs/self-hosting) pour macOS, Linux et Windows',
          },
          {
            Option: 'Offres hébergées',
            Détails: '[Tarifs](https://dev.morphik.ai/pricing) : offre gratuite, Pro à $59 par mois, Team à $799 par mois',
          },
          {
            Option: 'Site',
            Détails: '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            Option: 'Code source',
            Détails: '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            Option: 'Confidentialité',
            Détails: '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'Selon le README, l’éditeur ne peut pas assurer un support complet des installations auto-hébergées. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Le guide Docker recommande au moins 8 Go de RAM et 10 Go d’espace disque libre.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Voie Docker',
            'Selon les sources': 'Docker et Docker Compose ; PostgreSQL et Redis en conteneurs',
          },
          {
            'Élément': 'Voie manuelle',
            'Selon les sources': 'Python 3.12, Rust, PostgreSQL avec pgvector, Docker pour les services',
          },
          {
            'Élément': 'Modèles locaux',
            'Selon les sources': 'Ollama sur Windows, macOS ou Linux ; Lemonade sur Windows seulement',
          },
          {
            'Élément': 'Mémoire du modèle',
            'Selon les sources': 'La RAM ou mémoire vidéo en plus dépend du modèle choisi',
          },
          {
            'Élément': 'Premier OCR',
            'Selon les sources': 'Télécharge des modèles OCR depuis www.modelscope.cn',
          },
        ],
        note: 'La voie manuelle exige d’autres paquets système, comme poppler et libmagic.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions selon les sources',
        content: [
          '**Ces fonctions viennent du README et de la documentation ; aucune n’a été testée.**',
        ],
        items: [
          '**Recherche visuelle** dans les PDF, images et vidéos.',
          '**Extraction de métadonnées**, avec cadres de délimitation et classification.',
          '**Serveur MCP** pour que des clients comme Claude Desktop interrogent la base.',
          '**Cloisonnement par utilisateur et dossier** pour séparer les jeux de données.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs** qui construisent une recherche dans des manuels, plans ou documents numérisés.',
          '**Équipes** capables d’exploiter Docker, une base de données et un serveur de modèles.',
          '**Pas adapté** à qui cherche une application de bureau à installer en double-cliquant.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse de recherche.** Le site publie des mesures de l’éditeur ; aucune n’a été vérifiée ici.',
          '**Fonctionnement hors ligne** de l’ensemble et son trafic réseau.',
          '**Les données conservées par la console hébergée** si vous ne faites qu’auto-héberger.',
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
          'Différence clé',
        ],
        rows: [
          {
            Application: '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            Plateformes: 'Linux (Docker)',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Analyse de mise en page avec citations',
          },
          {
            Application: '[OpenRAG](/power-local-llm/openrag-review)',
            Plateformes: 'Mac, Linux, Windows (WSL)',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Éditeur visuel sur Langflow et OpenSearch',
          },
          {
            Application: '[Onyx](/power-local-llm/onyx-review)',
            Plateformes: 'Auto-hébergé, web',
            'Prix / licence': 'Freemium / cœur MIT plus édition entreprise',
            'Différence clé': 'Recherche d’entreprise et chat avec connecteurs',
          },
        ],
        note: 'Comparez licences et limites sur la page de chaque projet ; aucun n’a été testé face à Morphik Core.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Morphik Core est-il open source ?',
            a: 'Non. Le texte de la licence précise que la Business Source License n’est pas une licence open source. Elle bascule en Apache 2.0 à une date fixée dans le fichier.',
          },
          {
            q: 'Morphik Core fonctionne-t-il avec Claude ou d’autres clients MCP ?',
            a: 'La documentation décrit un paquet MCP, `@morphik/mcp`, qui relie un serveur Morphik local ou hébergé à des clients MCP. Un client dans le cloud reçoit alors les passages retrouvés.',
          },
          {
            q: 'Morphik entraîne-t-il des modèles avec mes documents ?',
            a: 'La politique de confidentialité indique que les données clients ne servent pas à entraîner des modèles généraux ou publics sans accord contractuel. Les installations auto-hébergées relèvent surtout de votre contrat et de vos règles internes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Morphik Core mérite un essai pour les développeurs qui cherchent dans des documents riches en visuels et savent exploiter une pile Docker avec un modèle local. Avant toute donnée réelle, réglez la variable de télémétrie, choisissez un mot de passe et lisez la limite de licence. Pour une application en un clic ou une licence permissive, commencez par une alternative.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt Morphik Core](https://github.com/morphik-org/morphik-core) : README, licence, guide Docker, note de télémétrie et installateur, consultés le 25 décembre 2026.',
          '[Documentation Morphik](https://dev.morphik.ai/docs/self-hosting) : installation, inférence locale et MCP, consultée le 25 décembre 2026.',
          '[Tarifs](https://dev.morphik.ai/pricing) et [politique de confidentialité](https://dev.morphik.ai/privacy), consultés le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)',
          '[Avis OpenRAG](/fr/power-local-llm/openrag-review)',
          '[Avis Onyx](/fr/power-local-llm/onyx-review)',
          '[Répertoire des logiciels LLM locaux](/fr/directory)',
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
    title: 'Morphik Core: la telemetría viene activada al autoalojar',
    seoTitle: 'Morphik Core: telemetría activada si lo autoalojas',
    intro: '[Morphik Core](https://dev.morphik.ai) es un motor de recuperación de Morphik, Inc. que almacena y busca en documentos, imágenes y vídeos para aplicaciones de IA. Puedes usar el servicio alojado o ejecutarlo tú. Este análisis se basa en el repositorio y el sitio oficial, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Morphik Core.',
    metaDescription: 'Análisis de Morphik Core: recuperación de documentos autoalojable con Ollama. Revisa antes la telemetría, el inicio de sesión y la licencia.',
    twitterDescription: 'Morphik Core: recuperación local con Ollama y los puntos de telemetría, acceso y licencia que conviene revisar antes de instalarlo.',
    audience: 'Desarrolladores que quieren autoalojar la búsqueda documental y necesitan saber qué sale del equipo, qué protege el servidor y qué permite la licencia.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis Morphik Core',
    targetKeywords: [
      'análisis Morphik Core',
      'morphik core',
      'morphik autoalojado',
      'morphik ollama',
      'morphik telemetría',
      'licencia morphik',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Core es un motor de recuperación autoalojable para documentos con mucho contenido visual, con modelos locales mediante Ollama o Lemonade.** **Las instalaciones propias envían telemetría operativa al fabricante salvo que definas `TELEMETRY=false`.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Morphik Core funcionar totalmente en local?',
        answer: 'En cuanto a los modelos, sí según la documentación: con Ollama o Lemonade para embeddings y respuestas, los documentos se procesan en tu equipo. La telemetría es un ajuste aparte, así que revisa antes los valores por defecto.',
        bullets: [
          'Se instala con Docker o manualmente con Python.',
          'Existe un servicio alojado aparte.',
          'El código es visible, pero la licencia no es de código abierto.',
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
        label: 'Antes de instalar Morphik Core',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Morphik Core?',
        anchor: 'what-is-morphik-core',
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
        label: 'Funciones según las fuentes',
        anchor: 'key-features',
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
            text: 'Morphik Core es un servidor que lee tus documentos y permite que una aplicación o un chat busque en ellos.',
          },
          {
            type: 'plain-terms',
            text: 'Lo arrancas en Docker, lo conectas a un modelo local, subes archivos y preguntas sobre ellos.',
          },
        ],
        items: [
          'Mantenimiento: el commit más reciente de la rama principal es del 14 de diciembre de 2026, así que no hay aviso de proyecto inactivo; no hay versiones publicadas en GitHub.',
          'Alcance: texto, PDF, imágenes y vídeo, con consola web, API REST, SDK de Python y acceso MCP.',
          'Licencia: Business Source License 1.1.',
          'Fabricante: Morphik, Inc., que dice tener su sede en Estados Unidos.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Morphik Core',
        content: '**Revisa cuatro valores por defecto antes de cargar documentos reales.**',
        items: [
          '**Telemetría.** La [nota de telemetría](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md) dice que se registran el nombre de la operación, su estado, duración y número de tokens, y que se suben periódicamente a logs.morphik.ai. `TELEMETRY=false` lo desactiva.',
          '**Acceso.** El [instalador Docker](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh) desactiva la autenticación si pulsas Intro al pedir la contraseña, y el [archivo compose](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml) publica el puerto 8000 sin limitarlo a este equipo.',
          '**Instalaciones antiguas.** La [guía de Docker](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md) indica que los instaladores anteriores al 4 de septiembre de 2026 creaban un script de parada que borraba la base de datos; sustitúyelo.',
          '**Licencia.** Según [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE), el uso en producción solo es gratis mientras los ingresos brutos asociados no lleguen a 2.000 US$ al mes; la carpeta `ee` tiene licencia empresarial propia.',
          '**Alternativas.** La tabla de abajo ayuda si necesitas licencia Apache 2.0 o MIT.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha ejecutado el instalador.',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: '¿Qué es Morphik Core?',
        content: [
          '**Morphik Core ingiere archivos no estructurados y entrega a un modelo de lenguaje los fragmentos o páginas relevantes.** El fabricante destaca la búsqueda con ColPali, que trabaja sobre imágenes de página para que los gráficos no se reduzcan a texto.',
          'La web [morphik.ai](https://morphik.ai) ahora ofrece automatización administrativa para operadores de cuidados. El repositorio describe Morphik Core como el motor que hay detrás, disponible para desarrolladores en [dev.morphik.ai](https://dev.morphik.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**El autoalojamiento parte del repositorio de GitHub y requiere terminal.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Con Docker',
            Detalles: 'Clona el [repositorio](https://github.com/morphik-org/morphik-core) y ejecuta `./install_docker.sh`; incluye versión para PowerShell',
          },
          {
            Opción: 'Instalación manual',
            Detalles: '[Guía de instalación](https://dev.morphik.ai/docs/self-hosting) para macOS, Linux y Windows',
          },
          {
            Opción: 'Planes alojados',
            Detalles: '[Precios](https://dev.morphik.ai/pricing): plan gratuito, Pro a $59 al mes, Team a $799 al mes',
          },
          {
            Opción: 'Sitio web',
            Detalles: '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            Opción: 'Privacidad',
            Detalles: '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'Según el README, el fabricante no puede dar soporte completo a instalaciones autoalojadas. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La guía de Docker recomienda 8 GB de RAM o más y al menos 10 GB de disco libre.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Vía Docker',
            'Según las fuentes': 'Docker y Docker Compose; PostgreSQL y Redis como contenedores',
          },
          {
            Elemento: 'Vía manual',
            'Según las fuentes': 'Python 3.12, Rust, PostgreSQL con pgvector y Docker para servicios',
          },
          {
            Elemento: 'Modelos locales',
            'Según las fuentes': 'Ollama en Windows, macOS o Linux; Lemonade solo en Windows',
          },
          {
            Elemento: 'Memoria del modelo',
            'Según las fuentes': 'La RAM o memoria de vídeo extra depende del modelo',
          },
          {
            Elemento: 'Primer OCR',
            'Según las fuentes': 'Descarga modelos OCR desde www.modelscope.cn',
          },
        ],
        note: 'La vía manual pide más paquetes del sistema, como poppler y libmagic.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Proceden del README y la documentación; no se ha probado ninguna.**',
        ],
        items: [
          '**Recuperación visual** en PDF, imágenes y vídeo.',
          '**Extracción de metadatos**, con cajas delimitadoras y clasificación.',
          '**Servidor MCP** para que clientes como Claude Desktop consulten la base.',
          '**Separación por usuarios y carpetas** para aislar conjuntos de datos.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores** que crean búsquedas sobre manuales, planos o escaneos.',
          '**Equipos** capaces de operar Docker, una base de datos y un servidor de modelos.',
          '**No es para** quien busca una app de escritorio que se instala con doble clic.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de recuperación.** La web publica cifras del fabricante; aquí no se han comprobado.',
          '**Funcionamiento sin conexión** del conjunto y su tráfico de red.',
          '**Qué datos conserva la consola alojada** si solo autoalojas.',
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
            App: '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            Plataformas: 'Linux (Docker)',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Análisis de diseño de documentos con citas',
          },
          {
            App: '[OpenRAG](/power-local-llm/openrag-review)',
            Plataformas: 'Mac, Linux, Windows (WSL)',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Editor visual sobre Langflow y OpenSearch',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Plataformas: 'Autoalojado, web',
            'Precio / licencia': 'Freemium / núcleo MIT más edición empresarial',
            'Diferencia clave': 'Búsqueda corporativa y chat con conectores',
          },
        ],
        note: 'Compara licencias y límites en la página de cada proyecto; ninguno se ha probado frente a Morphik Core.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Morphik Core es de código abierto?',
            a: 'No. El propio texto de la licencia dice que la Business Source License no es una licencia de código abierto. Pasa a Apache 2.0 en la fecha de cambio que figura en el archivo.',
          },
          {
            q: '¿Funciona Morphik Core con Claude u otros clientes MCP?',
            a: 'La documentación describe el paquete MCP `@morphik/mcp`, que conecta un servidor Morphik local o alojado con clientes MCP. Un cliente en la nube recibe los fragmentos recuperados.',
          },
          {
            q: '¿Morphik entrena modelos con mis documentos?',
            a: 'La política de privacidad dice que los datos de clientes no se usan para entrenar modelos generales o públicos sin acuerdo contractual. Las instalaciones propias se rigen sobre todo por tu contrato y tus normas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Morphik Core merece una mirada si eres desarrollador, buscas en documentos muy visuales y puedes operar una pila Docker con un modelo local. Antes de usar datos reales, define la variable de telemetría, pon contraseña y lee el límite de la licencia. Si quieres una app de un clic o una licencia permisiva, empieza por una alternativa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de Morphik Core](https://github.com/morphik-org/morphik-core): README, licencia, guía de Docker, nota de telemetría e instalador, leídos el 25 de diciembre de 2026.',
          '[Documentación de Morphik](https://dev.morphik.ai/docs/self-hosting): instalación, inferencia local y MCP, leída el 25 de diciembre de 2026.',
          '[Precios](https://dev.morphik.ai/pricing) y [privacidad](https://dev.morphik.ai/privacy), leídos el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)',
          '[Análisis de OpenRAG](/es/power-local-llm/openrag-review)',
          '[Análisis de Onyx](/es/power-local-llm/onyx-review)',
          '[Directorio de software LLM local](/es/directory)',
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
    title: 'Morphik Core: telemetria vem ligada no self-hosting',
    seoTitle: 'Morphik Core: telemetria vem ligada no self-hosting',
    intro: '[Morphik Core](https://dev.morphik.ai) é um motor de recuperação da Morphik, Inc. que armazena e pesquisa documentos, imagens e vídeos para aplicações de IA. Você pode usar o serviço hospedado ou executá-lo por conta própria. Esta análise se baseia no repositório e no site oficial, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Morphik Core.',
    metaDescription: 'Análise do Morphik Core: recuperação de documentos auto-hospedável com Ollama. Confira antes a telemetria, o login e os limites de uso da licença.',
    twitterDescription: 'Morphik Core: recuperação local com Ollama e os pontos de telemetria, login e licença para conferir antes de instalar.',
    audience: 'Desenvolvedores que querem hospedar a busca de documentos e precisam saber o que sai da máquina, o que protege o servidor e o que a licença permite.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Morphik Core',
    targetKeywords: [
      'análise Morphik Core',
      'morphik core',
      'morphik auto-hospedado',
      'morphik ollama',
      'morphik telemetria',
      'licença morphik',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**O Morphik Core é um motor de recuperação auto-hospedável para documentos com muito conteúdo visual, com modelos locais via Ollama ou Lemonade.** **Instalações próprias enviam telemetria operacional ao fabricante, a menos que você defina `TELEMETRY=false`.**',
    quickAnswerTop: {
      pt: {
        question: 'O Morphik Core roda totalmente local?',
        answer: 'Quanto aos modelos, sim, segundo a documentação: com Ollama ou Lemonade para embeddings e respostas, os documentos são processados na sua máquina. A telemetria é um ajuste separado, então confira os padrões antes.',
        bullets: [
          'Instalação por Docker ou manual com Python.',
          'Há um serviço hospedado separado.',
          'O código é visível, mas a licença não é open source.',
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
        label: 'Antes de instalar o Morphik Core',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Morphik Core?',
        anchor: 'what-is-morphik-core',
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
        label: 'Recursos segundo as fontes',
        anchor: 'key-features',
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
            text: 'O Morphik Core é um servidor que lê seus documentos e permite que um aplicativo ou chat pesquise neles.',
          },
          {
            type: 'plain-terms',
            text: 'Você o sobe no Docker, liga a um modelo local, envia arquivos e faz perguntas sobre eles.',
          },
        ],
        items: [
          'Manutenção: o commit mais recente do branch principal é de 14 de dezembro de 2026, então não há aviso de projeto parado; não há releases no GitHub.',
          'Escopo: texto, PDF, imagens e vídeo, com console web, API REST, SDK Python e acesso MCP.',
          'Licença: Business Source License 1.1.',
          'Fabricante: Morphik, Inc., que diz ter sede nos Estados Unidos.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Morphik Core',
        content: '**Confira quatro padrões antes de carregar documentos reais.**',
        items: [
          '**Telemetria.** A [nota de telemetria](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md) diz que nome da operação, status, duração e contagem de tokens são registrados e enviados periodicamente para logs.morphik.ai. `TELEMETRY=false` desliga o envio.',
          '**Login.** O [instalador Docker](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh) desativa a autenticação se você apertar Enter no pedido de senha, e o [arquivo compose](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml) publica a porta 8000 sem limitá-la a este computador.',
          '**Instalações antigas.** O [guia Docker](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md) informa que instaladores anteriores a 4 de setembro de 2026 criavam um script de parada que apagava o banco de dados; substitua-o.',
          '**Licença.** Segundo a [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE), o uso em produção só é gratuito enquanto a receita bruta ligada a ele ficar abaixo de US$ 2.000 por mês; a pasta `ee` tem licença empresarial própria.',
          '**Alternativas.** A tabela abaixo ajuda se você precisa de licença Apache 2.0 ou MIT.',
        ],
        note: 'Lido em 25 de dezembro de 2026; o PromptQuorum não executou o instalador.',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'O que é o Morphik Core?',
        content: [
          '**O Morphik Core ingere arquivos não estruturados e entrega a um modelo de linguagem os trechos ou páginas relevantes.** O fabricante destaca a busca com ColPali, que trabalha sobre imagens das páginas para que gráficos não virem só texto.',
          'O site [morphik.ai](https://morphik.ai) hoje oferece automação administrativa para operadoras de cuidados. O repositório descreve o Morphik Core como o motor por trás disso, oferecido a desenvolvedores em [dev.morphik.ai](https://dev.morphik.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O self-hosting parte do repositório no GitHub e exige terminal.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Com Docker',
            Detalhes: 'Clone o [repositório](https://github.com/morphik-org/morphik-core) e execute `./install_docker.sh`; há versão para PowerShell',
          },
          {
            Opção: 'Instalação manual',
            Detalhes: '[Guia de instalação](https://dev.morphik.ai/docs/self-hosting) para macOS, Linux e Windows',
          },
          {
            Opção: 'Planos hospedados',
            Detalhes: '[Preços](https://dev.morphik.ai/pricing): plano gratuito, Pro a $59 por mês, Team a $799 por mês',
          },
          {
            Opção: 'Site',
            Detalhes: '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'Segundo o README, o fabricante não consegue dar suporte completo a instalações próprias. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O guia Docker recomenda 8 GB de RAM ou mais e ao menos 10 GB de disco livre.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Via Docker',
            'Segundo as fontes': 'Docker e Docker Compose; PostgreSQL e Redis em contêineres',
          },
          {
            Item: 'Via manual',
            'Segundo as fontes': 'Python 3.12, Rust, PostgreSQL com pgvector e Docker para serviços',
          },
          {
            Item: 'Modelos locais',
            'Segundo as fontes': 'Ollama no Windows, macOS ou Linux; Lemonade só no Windows',
          },
          {
            Item: 'Memória do modelo',
            'Segundo as fontes': 'A RAM ou VRAM extra depende do modelo escolhido',
          },
          {
            Item: 'Primeiro OCR',
            'Segundo as fontes': 'Baixa modelos de OCR de www.modelscope.cn',
          },
        ],
        note: 'A via manual lista outros pacotes do sistema, como poppler e libmagic.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Vêm do README e da documentação; nenhum foi testado.**',
        ],
        items: [
          '**Recuperação visual** em PDFs, imagens e vídeo.',
          '**Extração de metadados**, com caixas delimitadoras e classificação.',
          '**Servidor MCP** para clientes como o Claude Desktop consultarem a base.',
          '**Separação por usuário e pasta** para isolar conjuntos de dados.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores** que criam busca em manuais, desenhos ou digitalizações.',
          '**Equipes** que conseguem operar Docker, banco de dados e servidor de modelos.',
          '**Não serve** para quem quer um app de desktop instalado com duplo clique.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade da recuperação.** O site publica números do fabricante; nenhum foi verificado aqui.',
          '**Operação offline** do conjunto e seu tráfego de rede.',
          '**Que dados o console hospedado guarda** se você só hospeda por conta própria.',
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
            App: '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            Plataformas: 'Linux (Docker)',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Análise de layout de documentos com citações',
          },
          {
            App: '[OpenRAG](/power-local-llm/openrag-review)',
            Plataformas: 'Mac, Linux, Windows (WSL)',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Editor visual sobre Langflow e OpenSearch',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Plataformas: 'Auto-hospedado, web',
            'Preço / licença': 'Freemium / núcleo MIT mais edição empresarial',
            'Diferença principal': 'Busca corporativa e chat com conectores',
          },
        ],
        note: 'Compare licenças e limites na página de cada projeto; nenhum foi testado contra o Morphik Core.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Morphik Core é open source?',
            a: 'Não. O próprio texto da licença diz que a Business Source License não é uma licença de código aberto. Ela passa a Apache 2.0 na data de mudança indicada no arquivo.',
          },
          {
            q: 'O Morphik Core funciona com o Claude ou outros clientes MCP?',
            a: 'A documentação descreve o pacote MCP `@morphik/mcp`, que liga um servidor Morphik local ou hospedado a clientes MCP. Um cliente em nuvem recebe os trechos recuperados.',
          },
          {
            q: 'A Morphik treina modelos com meus documentos?',
            a: 'A política de privacidade diz que dados de clientes não treinam modelos gerais ou públicos sem permissão contratual. Instalações próprias seguem principalmente o seu contrato e as suas regras.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Morphik Core vale a pena para desenvolvedores que pesquisam documentos muito visuais e conseguem operar uma pilha Docker com modelo local. Antes de usar dados reais, defina a variável de telemetria, crie uma senha e leia o limite da licença. Quem quer um app de um clique ou licença permissiva deve começar por uma alternativa.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do Morphik Core](https://github.com/morphik-org/morphik-core): README, licença, guia Docker, nota de telemetria e instalador, lidos em 25 de dezembro de 2026.',
          '[Documentação do Morphik](https://dev.morphik.ai/docs/self-hosting): instalação, inferência local e MCP, lida em 25 de dezembro de 2026.',
          '[Preços](https://dev.morphik.ai/pricing) e [privacidade](https://dev.morphik.ai/privacy), lidos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)',
          '[Análise do OpenRAG](/pt/power-local-llm/openrag-review)',
          '[Análise do Onyx](/pt/power-local-llm/onyx-review)',
          '[Diretório de software de LLM local](/pt/directory)',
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
    title: 'Morphik Core：自前運用はテレメトリが初期ON',
    seoTitle: 'Morphik Core：自前運用はテレメトリが初期ON',
    intro: '[Morphik Core](https://dev.morphik.ai)はMorphik, Inc.の検索エンジンで、AIアプリ向けに文書・画像・動画を保存して検索します。ホスト型サービスを使うことも、自分で運用することもできます。本記事は2026年12月25日に確認したリポジトリと公式サイトに基づきます。PromptQuorumはMorphik Coreをインストールもテストもしていません。',
    metaDescription: 'Morphik Coreのレビュー。Ollamaで自前運用できる文書検索エンジンです。導入前に確認したいテレメトリ、認証、ライセンスの制限をまとめます。',
    twitterDescription: 'Morphik Coreは自前運用できる文書検索エンジン。テレメトリ、認証、ライセンスを導入前に確認しましょう。',
    audience: '文書検索を自前で運用したい開発者で、何が外部に送られるか、サーバーを何が守るか、ライセンスで何ができるかを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Morphik Core レビュー',
    targetKeywords: [
      'Morphik Core レビュー',
      'morphik core',
      'morphik セルフホスト',
      'morphik ollama',
      'morphik テレメトリ',
      'morphik ライセンス',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Coreは図表の多い文書向けの自前運用できる検索エンジンで、OllamaやLemonadeでローカルモデルを使えます。** **`TELEMETRY=false`を設定しない限り、運用テレメトリが開発元へ送信されます。**',
    quickAnswerTop: {
      ja: {
        question: 'Morphik Coreは完全にローカルで動きますか？',
        answer: 'モデルについては可能とされ、埋め込みと回答にOllamaかLemonadeを使えば文書は端末内で処理されます。テレメトリは別の設定なので、先に初期値を確認してください。',
        bullets: [
          'DockerかPythonの手動インストールで導入します。',
          'ホスト型サービスは別に提供されています。',
          'ソースは公開されていますがオープンソースではありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Morphik Coreをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Morphik Coreとは',
        anchor: 'what-is-morphik-core',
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
        label: '情報源に記載された機能',
        anchor: 'key-features',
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
            text: 'Morphik Coreは文書を読み込み、アプリやチャットから検索できるようにするサーバーです。',
          },
          {
            type: 'plain-terms',
            text: 'Dockerで起動し、ローカルモデルを接続してファイルをアップロードし、内容を質問します。',
          },
        ],
        items: [
          '保守状況：メインブランチの最新コミットは2026年12月14日で、停滞警告は該当しません。GitHubのリリースはありません。',
          '対象：テキスト、PDF、画像、動画。Webコンソール、REST API、Python SDK、MCPに対応。',
          'ライセンス：Business Source License 1.1。',
          '開発元：Morphik, Inc.（米国拠点と記載）。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Morphik Coreをインストールする前に',
        content: '**本番の文書を読み込む前に、4つの初期設定を確認してください。**',
        items: [
          '**テレメトリ。** [テレメトリ説明](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md)によると、操作名、状態、所要時間、トークン数が記録され、定期的にlogs.morphik.aiへ送られます。`TELEMETRY=false`で停止できます。',
          '**認証。** [Dockerインストーラー](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh)はパスワード入力でEnterだけを押すと認証を無効にします。また[composeファイル](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml)は8000番ポートをこの端末に限定せず公開します。',
          '**古い環境。** [Dockerガイド](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md)によると、2026年9月4日より前のインストーラーが作った停止スクリプトはデータベースを削除しました。該当環境は差し替えてください。',
          '**ライセンス。** [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE)では、その利用に伴う総収益が月2,000米ドル未満の場合のみ本番利用が無料です。`ee`フォルダーは別の企業向けライセンスです。',
          '**代替案。** Apache 2.0やMITが必要なら下の比較表をご覧ください。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはインストーラーを実行していません。',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'Morphik Coreとは',
        content: [
          '**Morphik Coreは非構造化ファイルを取り込み、関連する箇所やページを言語モデルに渡します。** 開発元はページ画像を扱うColPali検索を特長に挙げており、図表を単なる文字列にしません。',
          '会社サイト[morphik.ai](https://morphik.ai)は現在、介護事業者向けのバックオフィス自動化を案内しています。リポジトリはMorphik Coreをその基盤エンジンと説明し、開発者向けに[dev.morphik.ai](https://dev.morphik.ai)で提供しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**自前運用はGitHubリポジトリから始め、ターミナルが必要です。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Docker構築',
            '内容': '[リポジトリ](https://github.com/morphik-org/morphik-core)をクローンして`./install_docker.sh`を実行。PowerShell版もあります',
          },
          {
            '項目': '手動構築',
            '内容': '[インストールガイド](https://dev.morphik.ai/docs/self-hosting)（macOS、Linux、Windows）',
          },
          {
            '項目': 'ホスト型プラン',
            '内容': '[料金ページ](https://dev.morphik.ai/pricing)：無料枠、Proは月$59、Teamは月$799',
          },
          {
            '項目': '公式サイト',
            '内容': '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'READMEによると、自前運用への十分なサポートは提供できないとのことです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Dockerガイドは8 GB以上のRAMと10 GB以上の空き容量を推奨しています。**',
        ],
        columns: [
          '要件',
          '情報源の記載',
        ],
        rows: [
          {
            '要件': 'Docker方式',
            '情報源の記載': 'DockerとDocker Compose。PostgreSQLとRedisはコンテナで稼働',
          },
          {
            '要件': '手動方式',
            '情報源の記載': 'Python 3.12、Rust、pgvector付きPostgreSQL、補助サービス用Docker',
          },
          {
            '要件': 'ローカルモデル',
            '情報源の記載': 'OllamaはWindows・macOS・Linux、LemonadeはWindowsのみ',
          },
          {
            '要件': 'モデル用メモリ',
            '情報源の記載': '追加で必要なRAMやVRAMは選ぶモデル次第',
          },
          {
            '要件': '初回OCR',
            '情報源の記載': 'www.modelscope.cnからOCRモデルを取得',
          },
        ],
        note: '手動方式ではpopplerやlibmagicなどのパッケージも必要です。',
      },
      features: {
        id: 'key-features',
        title: '情報源に記載された機能',
        content: [
          '**READMEとドキュメントの記載で、いずれも未検証です。**',
        ],
        items: [
          '**ビジュアル検索**：PDF、画像、動画を対象。',
          '**メタデータ抽出**：バウンディングボックスや分類を含む。',
          '**MCPサーバー**：Claude Desktopなどから知識ベースを照会。',
          '**ユーザーとフォルダーの分離**でデータを区切れます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**開発者**：マニュアル、図面、スキャン文書の検索を作る方。',
          '**チーム**：Docker、データベース、モデルサーバーを自分で運用できる場合。',
          '**不向き**：ダブルクリックで入るデスクトップアプリを探す方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**検索の精度と速度。** サイトの数値は開発元によるもので、ここでは確認していません。',
          '**全構成のオフライン動作**と通信内容。',
          '**自前運用だけの場合にホスト型コンソールが保持するデータ。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            '対応環境': 'Linux（Docker）',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': '文書レイアウト解析と引用表示',
          },
          {
            'アプリ': '[OpenRAG](/power-local-llm/openrag-review)',
            '対応環境': 'Mac、Linux、Windows（WSL）',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'LangflowとOpenSearchの上の視覚エディター',
          },
          {
            'アプリ': '[Onyx](/power-local-llm/onyx-review)',
            '対応環境': 'セルフホスト、Web',
            '価格 / ライセンス': 'フリーミアム / MITコアと企業版',
            '主な違い': '社内検索とチャット、接続機能が豊富',
          },
        ],
        note: 'ライセンスと制限は各プロジェクトのページで確認してください。Morphik Coreとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Morphik Coreはオープンソースですか？',
            a: 'いいえ。ライセンス本文がBusiness Source Licenseはオープンソースライセンスではないと明記しています。ファイル記載の変更日にApache 2.0へ移行します。',
          },
          {
            q: 'ClaudeなどのMCPクライアントで使えますか？',
            a: 'ドキュメントには、ローカルまたはホスト型のMorphikサーバーをMCPクライアントに接続する`@morphik/mcp`が記載されています。クラウド型クライアントは取得された文章を受け取ります。',
          },
          {
            q: '自分の文書は学習に使われますか？',
            a: 'プライバシーポリシーは、契約で認めない限り顧客データを汎用・公開モデルの学習に使わないとしています。自前運用は主に自社の契約と方針が適用されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '図表の多い文書を検索したく、Dockerとローカルモデルを運用できる開発者には検討の価値があります。実データを入れる前にテレメトリ設定とパスワードを整え、ライセンスの上限を確認してください。ワンクリックのアプリや緩いライセンスを求めるなら代替案から始めましょう。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Morphik Coreリポジトリ](https://github.com/morphik-org/morphik-core)：README、ライセンス、Dockerガイド、テレメトリ説明、インストーラー（2026年12月25日確認）。',
          '[Morphikドキュメント](https://dev.morphik.ai/docs/self-hosting)：導入、ローカル推論、MCP（2026年12月25日確認）。',
          '[料金](https://dev.morphik.ai/pricing)と[プライバシーポリシー](https://dev.morphik.ai/privacy)（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[RAGFlowレビュー](/ja/power-local-llm/ragflow-document-understanding-rag-review)',
          '[OpenRAGレビュー](/ja/power-local-llm/openrag-review)',
          '[Onyxレビュー](/ja/power-local-llm/onyx-review)',
          '[ローカルLLMソフトウェア一覧](/ja/directory)',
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
    title: 'Morphik Core 评测：自托管默认开启遥测',
    seoTitle: 'Morphik Core 评测：自托管默认开启遥测',
    intro: '[Morphik Core](https://dev.morphik.ai) 是 Morphik, Inc. 的检索引擎，为 AI 应用存储并检索文档、图片和视频。你可以使用托管服务，也可以自行运行。本文依据 2026年12月25日 查阅的代码仓库和官网撰写；PromptQuorum 未安装或测试过 Morphik Core。',
    metaDescription: 'Morphik Core 评测：可用 Ollama 自托管的文档与视频检索引擎。安装前请先确认遥测设置、登录认证和许可证的使用限制，以免上线后才发现问题。',
    twitterDescription: 'Morphik Core 评测：本地模型自托管检索，以及安装前应核对的遥测、认证和许可证要点。',
    audience: '希望自托管文档检索、需要了解哪些数据会离开本机、服务器靠什么保护以及许可证允许什么的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Morphik Core 评测',
    targetKeywords: [
      'Morphik Core 评测',
      'morphik core',
      'morphik 自托管',
      'morphik ollama',
      'morphik 遥测',
      'morphik 许可证',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Core 是面向图表丰富文档的可自托管检索引擎，可通过 Ollama 或 Lemonade 使用本地模型。** **除非设置 `TELEMETRY=false`，自托管安装会向开发商发送运行遥测。**',
    quickAnswerTop: {
      zh: {
        question: 'Morphik Core 能完全本地运行吗？',
        answer: '就模型而言文档称可以：嵌入和回答使用 Ollama 或 Lemonade 时，文档在本机处理。遥测是单独的设置，请先检查默认值。',
        bullets: [
          '通过 Docker 或手动安装 Python 环境部署。',
          '托管服务单独提供。',
          '源码可见，但并非开源许可。',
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
        label: '安装 Morphik Core 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Morphik Core 是什么？',
        anchor: 'what-is-morphik-core',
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
        label: '来源中列出的功能',
        anchor: 'key-features',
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
        label: '同类与替代工具',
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
            text: 'Morphik Core 是一个读取你的文档、让应用或聊天工具检索它们的服务器。',
          },
          {
            type: 'plain-terms',
            text: '在 Docker 中启动，连接本地模型，上传文件后即可提问。',
          },
        ],
        items: [
          '维护情况：主分支最新提交日期为 2026年12月14日，不适用停滞警告；GitHub 上没有发布版本。',
          '范围：文本、PDF、图片和视频，提供网页控制台、REST API、Python SDK 和 MCP 访问。',
          '许可证：Business Source License 1.1。',
          '开发商：Morphik, Inc.，称总部位于美国。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Morphik Core 之前',
        content: '**导入真实文档前，请核对四项默认设置。**',
        items: [
          '**遥测。** [遥测说明](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md)称会记录操作名称、状态、耗时和 token 数量，并定期上传到 logs.morphik.ai。设置 `TELEMETRY=false` 可关闭。',
          '**认证。** 在密码提示处直接回车时，[Docker 安装脚本](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh)会关闭身份认证；[compose 文件](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml)发布 8000 端口时也未限制为本机。',
          '**旧版安装。** [Docker 指南](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md)称 2026年9月4日 之前的安装程序生成的停止脚本会删除数据库，请替换。',
          '**许可证。** 按 [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE)，仅当与该用途相关的月总收入低于 2,000 美元时，生产使用才免费；`ee` 目录另有企业许可证。',
          '**替代方案。** 如需 Apache 2.0 或 MIT 许可，请看下方对比表。',
        ],
        note: '查阅于 2026年12月25日；PromptQuorum 未运行过安装程序。',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'Morphik Core 是什么？',
        content: [
          '**Morphik Core 摄取非结构化文件，并把相关段落或页面交给语言模型。** 开发商强调基于 ColPali 的检索，它处理页面图像，避免图表退化为纯文本。',
          '公司网站 [morphik.ai](https://morphik.ai) 目前主推面向护理机构的后台自动化。仓库称 Morphik Core 是其背后的引擎，并在 [dev.morphik.ai](https://dev.morphik.ai) 向开发者提供。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**自托管从 GitHub 仓库开始，需要使用终端。**',
        ],
        columns: [
          '选项',
          '说明',
        ],
        rows: [
          {
            '选项': 'Docker 部署',
            '说明': '克隆[仓库](https://github.com/morphik-org/morphik-core)后运行 `./install_docker.sh`；另附 PowerShell 版本',
          },
          {
            '选项': '手动部署',
            '说明': '[安装指南](https://dev.morphik.ai/docs/self-hosting)，支持 macOS、Linux、Windows',
          },
          {
            '选项': '托管套餐',
            '说明': '[价格页](https://dev.morphik.ai/pricing)：免费档，Pro 每月 $59，Team 每月 $799',
          },
          {
            '选项': '官网',
            '说明': '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            '选项': '源代码',
            '说明': '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            '选项': '隐私政策',
            '说明': '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'README 称开发商无法为自托管部署提供全面支持。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Docker 指南建议至少 8 GB 内存和 10 GB 可用磁盘空间。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Docker 方式',
            '来源说明': 'Docker 与 Docker Compose；PostgreSQL 和 Redis 以容器运行',
          },
          {
            '项目': '手动方式',
            '来源说明': 'Python 3.12、Rust、带 pgvector 的 PostgreSQL，辅助服务用 Docker',
          },
          {
            '项目': '本地模型',
            '来源说明': 'Ollama 支持 Windows、macOS、Linux；Lemonade 仅限 Windows',
          },
          {
            '项目': '模型内存',
            '来源说明': '额外内存或显存取决于所选模型',
          },
          {
            '项目': '首次 OCR',
            '来源说明': '从 www.modelscope.cn 下载 OCR 模型',
          },
        ],
        note: '手动方式还需要 poppler、libmagic 等系统包。',
      },
      features: {
        id: 'key-features',
        title: '来源中列出的功能',
        content: [
          '**以下内容来自 README 和文档，均未测试。**',
        ],
        items: [
          '**视觉检索**：覆盖 PDF、图片和视频。',
          '**元数据提取**：包括边界框和分类。',
          '**MCP 服务器**：让 Claude Desktop 等客户端查询知识库。',
          '**按用户和文件夹隔离**数据。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**开发者**：为手册、图纸或扫描件构建检索。',
          '**团队**：能自行运维 Docker、数据库和模型服务器。',
          '**不适合**：寻找双击即装桌面应用的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**检索质量与速度。** 官网数据来自开发商，本文未核实。',
          '**整套系统的离线运行**及其网络流量。',
          '**仅自托管时托管控制台会保留哪些数据。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            '平台': 'Linux（Docker）',
            '价格 / 许可': '免费 / Apache 2.0',
            '主要区别': '文档版面分析并给出引用',
          },
          {
            '应用': '[OpenRAG](/power-local-llm/openrag-review)',
            '平台': 'Mac、Linux、Windows（WSL）',
            '价格 / 许可': '免费 / Apache 2.0',
            '主要区别': '基于 Langflow 和 OpenSearch 的可视化编排',
          },
          {
            '应用': '[Onyx](/power-local-llm/onyx-review)',
            '平台': '自托管、网页',
            '价格 / 许可': '免费增值 / MIT 核心加企业版',
            '主要区别': '带现成连接器的企业搜索与聊天',
          },
        ],
        note: '许可证和限制请以各项目页面为准；本文未与 Morphik Core 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Morphik Core 是开源软件吗？',
            a: '不是。许可证正文明确写明 Business Source License 并非开源许可证，会在文件所列的变更日期转为 Apache 2.0。',
          },
          {
            q: '能用于 Claude 等 MCP 客户端吗？',
            a: '文档介绍了 `@morphik/mcp` 包，可把本地或托管的 Morphik 服务器接入 MCP 客户端。云端客户端会收到检索出的段落。',
          },
          {
            q: '我的文档会被用于训练吗？',
            a: '隐私政策称，除非合同允许，客户数据不会用于训练通用或公共模型。自托管部署主要受你自己的合同和政策约束。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你是开发者，需要检索图表丰富的文档，并能运维 Docker 与本地模型，Morphik Core 值得考虑。使用真实数据前，请设置遥测变量、设定密码并阅读许可证上限。想要一键应用或宽松许可证的用户应先看替代方案。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Morphik Core 仓库](https://github.com/morphik-org/morphik-core)：README、许可证、Docker 指南、遥测说明和安装脚本，查阅于 2026年12月25日。',
          '[Morphik 文档](https://dev.morphik.ai/docs/self-hosting)：安装、本地推理与 MCP，查阅于 2026年12月25日。',
          '[价格](https://dev.morphik.ai/pricing)和[隐私政策](https://dev.morphik.ai/privacy)，查阅于 2026年12月25日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[RAGFlow 评测](/zh/power-local-llm/ragflow-document-understanding-rag-review)',
          '[OpenRAG 评测](/zh/power-local-llm/openrag-review)',
          '[Onyx 评测](/zh/power-local-llm/onyx-review)',
          '[本地 LLM 软件目录](/zh/directory)',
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
    title: 'مراجعة Morphik Core: القياس عن بُعد مفعّل عند الاستضافة',
    seoTitle: 'مراجعة Morphik Core: القياس عن بُعد مفعّل افتراضياً',
    intro: '[Morphik Core](https://dev.morphik.ai) محرك استرجاع من شركة Morphik, Inc. يخزّن المستندات والصور والفيديو ويبحث فيها لتطبيقات الذكاء الاصطناعي. يمكنك استخدام الخدمة المستضافة أو تشغيله بنفسك. تستند هذه المراجعة إلى المستودع والموقع الرسمي كما قُرئا في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت Morphik Core أو اختباره.',
    metaDescription: 'مراجعة Morphik Core: محرك استرجاع للمستندات يمكنك استضافته مع Ollama. تحقّق من القياس عن بُعد وتسجيل الدخول وحدود الترخيص قبل التثبيت.',
    twitterDescription: 'مراجعة Morphik Core: استرجاع محلي مع Ollama، ونقاط القياس عن بُعد والدخول والترخيص التي يجب فحصها قبل التثبيت.',
    audience: 'مطوّرون يريدون استضافة البحث في المستندات ويحتاجون إلى معرفة ما يغادر الجهاز وما يحمي الخادم وما يسمح به الترخيص.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Morphik Core',
    targetKeywords: [
      'مراجعة Morphik Core',
      'morphik core',
      'استضافة morphik ذاتياً',
      'morphik ollama',
      'قياس morphik',
      'ترخيص morphik',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Core محرك استرجاع يمكن استضافته ذاتياً للمستندات الغنية بالرسوم، مع نماذج محلية عبر Ollama أو Lemonade.** **التثبيتات الذاتية ترسل بيانات تشغيلية إلى الشركة ما لم تضبط `TELEMETRY=false`.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Morphik Core محلياً بالكامل؟',
        answer: 'بالنسبة للنماذج نعم وفق الوثائق: عند استخدام Ollama أو Lemonade للتضمين والإجابة تُعالَج المستندات على جهازك. أما القياس عن بُعد فإعداد منفصل، فافحص الإعدادات الافتراضية أولاً.',
        bullets: [
          'الإعداد عبر Docker أو يدوياً بلغة Python.',
          'تُعرض خدمة مستضافة بشكل منفصل.',
          'المصدر متاح للاطلاع لكنه ليس مفتوح المصدر.',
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
        label: 'قبل تثبيت Morphik Core',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Morphik Core؟',
        anchor: 'what-is-morphik-core',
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
        label: 'المزايا الواردة في المصادر',
        anchor: 'key-features',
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
            text: 'Morphik Core خادم يقرأ مستنداتك ويتيح لتطبيق أو محادثة البحث فيها.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله في Docker وتربطه بنموذج محلي وترفع الملفات ثم تسأل عنها.',
          },
        ],
        items: [
          'الصيانة: أحدث التزام في الفرع الرئيسي بتاريخ 14 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف؛ ولا توجد إصدارات منشورة على GitHub.',
          'النطاق: نصوص وملفات PDF وصور وفيديو، مع لوحة ويب وواجهة REST وحزمة Python ووصول MCP.',
          'الترخيص: Business Source License 1.1.',
          'الشركة: Morphik, Inc. وتقول إن مقرها الولايات المتحدة.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Morphik Core',
        content: '**افحص أربعة إعدادات افتراضية قبل تحميل مستندات حقيقية.**',
        items: [
          '**القياس عن بُعد.** تقول [ملاحظة القياس](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md) إن اسم العملية وحالتها ومدتها وعدد الرموز تُسجَّل وتُرفع دورياً إلى logs.morphik.ai. ويوقف `TELEMETRY=false` ذلك.',
          '**تسجيل الدخول.** يعطّل [مثبّت Docker](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh) المصادقة إذا ضغطت Enter عند طلب كلمة المرور، كما ينشر [ملف compose](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml) المنفذ 8000 دون حصره في هذا الجهاز.',
          '**التثبيتات القديمة.** يفيد [دليل Docker](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md) بأن المثبتات قبل 4 سبتمبر 2026 أنشأت سكربت إيقاف يحذف قاعدة البيانات، فاستبدله.',
          '**الترخيص.** بحسب [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE) يكون الاستخدام الإنتاجي مجانياً فقط ما دام إجمالي الإيرادات المرتبطة به أقل من 2000 دولار أمريكي شهرياً؛ ولمجلد `ee` ترخيص مؤسسي خاص.',
          '**البدائل.** يساعدك الجدول أدناه إذا كنت تحتاج إلى ترخيص Apache 2.0 أو MIT.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم يشغّل PromptQuorum المثبّت.',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'ما هو Morphik Core؟',
        content: [
          '**يستوعب Morphik Core الملفات غير المنظمة ويمرّر المقاطع أو الصفحات ذات الصلة إلى نموذج لغوي.** وتبرز الشركة البحث المبني على ColPali الذي يعمل على صور الصفحات حتى لا تتحول الرسوم إلى نص فقط.',
          'يعرض موقع الشركة [morphik.ai](https://morphik.ai) الآن أتمتة الأعمال الإدارية لمشغّلي دور الرعاية. ويصف المستودع Morphik Core بأنه المحرك خلفها، ويقدَّم للمطورين على [dev.morphik.ai](https://dev.morphik.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تبدأ الاستضافة الذاتية من مستودع GitHub وتتطلب طرفية.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'إعداد Docker',
            'التفاصيل': 'انسخ [المستودع](https://github.com/morphik-org/morphik-core) ثم شغّل `./install_docker.sh`؛ وتوجد نسخة PowerShell',
          },
          {
            'الخيار': 'إعداد يدوي',
            'التفاصيل': '[دليل التثبيت](https://dev.morphik.ai/docs/self-hosting) لأنظمة macOS وLinux وWindows',
          },
          {
            'الخيار': 'الخطط المستضافة',
            'التفاصيل': '[صفحة الأسعار](https://dev.morphik.ai/pricing): فئة مجانية، Pro بسعر $59 شهرياً، Team بسعر $799 شهرياً',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'يذكر ملف README أن الشركة لا تستطيع تقديم دعم كامل للتثبيتات الذاتية.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يوصي دليل Docker بذاكرة 8 GB أو أكثر ومساحة حرة 10 GB على الأقل.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'طريق Docker',
            'ما تقوله المصادر': 'Docker وDocker Compose؛ وتعمل PostgreSQL وRedis كحاويات',
          },
          {
            'البند': 'الطريق اليدوي',
            'ما تقوله المصادر': 'Python 3.12 وRust وPostgreSQL مع pgvector وDocker للخدمات المساندة',
          },
          {
            'البند': 'النماذج المحلية',
            'ما تقوله المصادر': 'Ollama على Windows وmacOS وLinux؛ وLemonade على Windows فقط',
          },
          {
            'البند': 'ذاكرة النموذج',
            'ما تقوله المصادر': 'تعتمد الذاكرة الإضافية على النموذج المختار',
          },
          {
            'البند': 'أول تشغيل OCR',
            'ما تقوله المصادر': 'ينزّل ملفات نماذج OCR من www.modelscope.cn',
          },
        ],
        note: 'يتطلب الطريق اليدوي حزم نظام إضافية مثل poppler وlibmagic.',
      },
      features: {
        id: 'key-features',
        title: 'المزايا الواردة في المصادر',
        content: [
          '**مصدرها README والوثائق؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**استرجاع بصري** من ملفات PDF والصور والفيديو.',
          '**استخراج البيانات الوصفية** بما فيها مربعات التحديد والتصنيف.',
          '**خادم MCP** يتيح لعملاء مثل Claude Desktop الاستعلام من قاعدة المعرفة.',
          '**فصل حسب المستخدم والمجلد** لعزل مجموعات البيانات.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون** الذين يبنون بحثاً في الأدلة أو المخططات أو الوثائق الممسوحة.',
          '**الفرق** القادرة على إدارة Docker وقاعدة بيانات وخادم نماذج.',
          '**لا يناسب** من يبحث عن تطبيق مكتبي يُثبَّت بنقرتين.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الاسترجاع وسرعته.** ينشر الموقع أرقام قياس من الشركة ولم نتحقق منها.',
          '**تشغيل المنظومة كاملة دون اتصال** وحركة شبكتها.',
          '**البيانات التي تحتفظ بها اللوحة المستضافة** إن اكتفيت بالاستضافة الذاتية.',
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
            'التطبيق': '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            'المنصات': 'Linux (Docker)',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأساسي': 'تحليل تخطيط المستندات مع الاستشهادات',
          },
          {
            'التطبيق': '[OpenRAG](/power-local-llm/openrag-review)',
            'المنصات': 'Mac وLinux وWindows (WSL)',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأساسي': 'محرر مرئي فوق Langflow وOpenSearch',
          },
          {
            'التطبيق': '[Onyx](/power-local-llm/onyx-review)',
            'المنصات': 'استضافة ذاتية، ويب',
            'السعر / الترخيص': 'فريميوم / نواة MIT مع نسخة مؤسسية',
            'الفرق الأساسي': 'بحث مؤسسي ومحادثة مع موصلات جاهزة',
          },
        ],
        note: 'قارن التراخيص والحدود في صفحة كل مشروع؛ ولم يُختبر أي منها مقابل Morphik Core.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Morphik Core مفتوح المصدر؟',
            a: 'لا. ينص نص الترخيص نفسه على أن Business Source License ليس ترخيصاً مفتوح المصدر، ويتحول إلى Apache 2.0 في تاريخ التغيير المذكور في الملف.',
          },
          {
            q: 'هل يعمل مع Claude أو عملاء MCP آخرين؟',
            a: 'تصف الوثائق حزمة `@morphik/mcp` التي تربط خادم Morphik المحلي أو المستضاف بعملاء MCP، ويستلم العميل السحابي المقاطع المسترجعة.',
          },
          {
            q: 'هل تُستخدم مستنداتي في التدريب؟',
            a: 'تقول سياسة الخصوصية إن بيانات العملاء لا تُستخدم لتدريب نماذج عامة دون إذن تعاقدي، وإن التثبيتات الذاتية تخضع أساساً لعقدك وسياساتك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق Morphik Core النظر إن كنت مطوراً تبحث في مستندات غنية بالرسوم وتستطيع تشغيل منظومة Docker مع نموذج محلي. قبل استخدام بيانات حقيقية اضبط متغير القياس واختر كلمة مرور واقرأ حد الترخيص. ومن يريد تطبيقاً بنقرة واحدة أو ترخيصاً متساهلاً فليبدأ ببديل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Morphik Core](https://github.com/morphik-org/morphik-core): README والترخيص ودليل Docker وملاحظة القياس والمثبّت، قُرئت في 25 ديسمبر 2026.',
          '[وثائق Morphik](https://dev.morphik.ai/docs/self-hosting): التثبيت والاستدلال المحلي وMCP، قُرئت في 25 ديسمبر 2026.',
          '[الأسعار](https://dev.morphik.ai/pricing) و[الخصوصية](https://dev.morphik.ai/privacy)، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review)',
          '[مراجعة OpenRAG](/ar/power-local-llm/openrag-review)',
          '[مراجعة Onyx](/ar/power-local-llm/onyx-review)',
          '[دليل برامج LLM المحلية](/ar/directory)',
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
    title: 'Morphik Core 리뷰: 자체 호스팅 시 텔레메트리 기본 켜짐',
    seoTitle: 'Morphik Core 리뷰: 자체 호스팅은 텔레메트리 기본 켜짐',
    intro: '[Morphik Core](https://dev.morphik.ai)는 Morphik, Inc.의 검색 엔진으로, AI 애플리케이션을 위해 문서·이미지·영상을 저장하고 검색합니다. 호스팅 서비스를 쓰거나 직접 운영할 수 있습니다. 이 글은 2026년 12월 25일에 확인한 저장소와 공식 사이트를 바탕으로 하며, PromptQuorum은 Morphik Core를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Morphik Core 리뷰: Ollama로 자체 호스팅하는 문서 검색 엔진. 설치 전에 텔레메트리, 로그인, 라이선스 제한을 확인하세요.',
    twitterDescription: 'Morphik Core 리뷰: 로컬 모델 기반 검색과 설치 전 확인할 텔레메트리, 인증, 라이선스 사항.',
    audience: '문서 검색을 직접 호스팅하려는 개발자로, 무엇이 외부로 나가고 무엇이 서버를 보호하며 라이선스가 무엇을 허용하는지 알아야 하는 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Morphik Core 리뷰',
    targetKeywords: [
      'Morphik Core 리뷰',
      'morphik core',
      'morphik 자체 호스팅',
      'morphik ollama',
      'morphik 텔레메트리',
      'morphik 라이선스',
    ],
    current_models_mentioned: [
      'Qwen',
    ],
    current_hardware_mentioned: [
      'AMD Ryzen AI',
    ],
    leadAnswerBlock: '**Morphik Core는 도표가 많은 문서를 위한 자체 호스팅 검색 엔진으로, Ollama나 Lemonade의 로컬 모델을 쓸 수 있습니다.** **`TELEMETRY=false`를 설정하지 않으면 운영 텔레메트리가 개발사로 전송됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Morphik Core는 완전히 로컬로 실행됩니까?',
        answer: '모델은 문서상 가능합니다. 임베딩과 답변에 Ollama나 Lemonade를 쓰면 문서는 기기에서 처리됩니다. 텔레메트리는 별도 설정이므로 기본값을 먼저 확인하십시오.',
        bullets: [
          'Docker 또는 Python 수동 설치로 구성합니다.',
          '호스팅 서비스는 별도로 제공됩니다.',
          '소스는 공개되어 있지만 오픈소스는 아닙니다.',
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
        label: 'Morphik Core 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Morphik Core란?',
        anchor: 'what-is-morphik-core',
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
        label: '출처에 나온 기능',
        anchor: 'key-features',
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
            text: 'Morphik Core는 문서를 읽어 앱이나 채팅에서 검색하게 해 주는 서버입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Docker로 실행하고 로컬 모델을 연결한 뒤 파일을 올려 질문합니다.',
          },
        ],
        items: [
          '유지 관리: 메인 브랜치의 최신 커밋이 2026년 12월 14일이므로 방치 경고 대상이 아닙니다. GitHub 릴리스는 없습니다.',
          '범위: 텍스트, PDF, 이미지, 영상. 웹 콘솔, REST API, Python SDK, MCP를 제공합니다.',
          '라이선스: Business Source License 1.1.',
          '개발사: Morphik, Inc.이며 미국에 기반을 둔다고 밝힙니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Morphik Core 설치 전에',
        content: '**실제 문서를 불러오기 전에 네 가지 기본 설정을 확인하십시오.**',
        items: [
          '**텔레메트리.** [텔레메트리 안내](https://github.com/morphik-org/morphik-core/blob/main/docs/telemetry.md)에 따르면 작업 이름, 상태, 소요 시간, 토큰 수가 기록되어 주기적으로 logs.morphik.ai에 업로드됩니다. `TELEMETRY=false`로 끌 수 있습니다.',
          '**로그인.** 암호 입력에서 Enter만 누르면 [Docker 설치 스크립트](https://github.com/morphik-org/morphik-core/blob/main/install_docker.sh)가 인증을 끕니다. [compose 파일](https://github.com/morphik-org/morphik-core/blob/main/docker-compose.run.yml)은 8000번 포트를 이 컴퓨터로 제한하지 않고 공개합니다.',
          '**이전 설치.** [Docker 안내서](https://github.com/morphik-org/morphik-core/blob/main/DOCKER.md)에 따르면 2026년 9월 4일 이전 설치 프로그램이 만든 중지 스크립트는 데이터베이스를 삭제했으므로 교체하십시오.',
          '**라이선스.** [LICENSE](https://github.com/morphik-org/morphik-core/blob/main/LICENSE)에 따르면 해당 용도의 월 총매출이 2,000달러(US$) 미만일 때만 상용 운영이 무료입니다. `ee` 폴더에는 별도의 기업용 라이선스가 있습니다.',
          '**대안.** Apache 2.0이나 MIT가 필요하면 아래 표를 참고하십시오.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 설치 프로그램을 실행하지 않았습니다.',
      },
      overview: {
        id: 'what-is-morphik-core',
        title: 'Morphik Core란?',
        content: [
          '**Morphik Core는 비정형 파일을 수집해 관련 구절이나 페이지를 언어 모델에 전달합니다.** 개발사는 페이지 이미지를 다루는 ColPali 검색을 강조하며, 도표가 단순 텍스트로 줄지 않는다고 설명합니다.',
          '회사 사이트 [morphik.ai](https://morphik.ai)는 현재 요양 시설 운영자를 위한 백오피스 자동화를 내세웁니다. 저장소는 Morphik Core를 그 바탕 엔진으로 설명하며 개발자에게 [dev.morphik.ai](https://dev.morphik.ai)에서 제공합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**자체 호스팅은 GitHub 저장소에서 시작하며 터미널이 필요합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Docker 구성',
            '내용': '[저장소](https://github.com/morphik-org/morphik-core)를 복제한 뒤 `./install_docker.sh` 실행. PowerShell 버전 포함',
          },
          {
            '항목': '수동 구성',
            '내용': '[설치 안내](https://dev.morphik.ai/docs/self-hosting) (macOS, Linux, Windows)',
          },
          {
            '항목': '호스팅 요금제',
            '내용': '[요금 페이지](https://dev.morphik.ai/pricing): 무료 등급, Pro 월 $59, Team 월 $799',
          },
          {
            '항목': '웹사이트',
            '내용': '[dev.morphik.ai](https://dev.morphik.ai)',
          },
          {
            '항목': '소스 코드',
            '내용': '[morphik-org/morphik-core](https://github.com/morphik-org/morphik-core)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[dev.morphik.ai/privacy](https://dev.morphik.ai/privacy)',
          },
        ],
        note: 'README는 자체 호스팅에 전면적인 지원을 제공하기 어렵다고 밝힙니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Docker 안내서는 RAM 8 GB 이상과 여유 디스크 10 GB 이상을 권장합니다.**',
        ],
        columns: [
          '요건',
          '출처 설명',
        ],
        rows: [
          {
            '요건': 'Docker 방식',
            '출처 설명': 'Docker와 Docker Compose. PostgreSQL과 Redis는 컨테이너로 실행',
          },
          {
            '요건': '수동 방식',
            '출처 설명': 'Python 3.12, Rust, pgvector 포함 PostgreSQL, 보조 서비스용 Docker',
          },
          {
            '요건': '로컬 모델',
            '출처 설명': 'Ollama는 Windows·macOS·Linux, Lemonade는 Windows 전용',
          },
          {
            '요건': '모델 메모리',
            '출처 설명': '추가 RAM이나 VRAM은 선택한 모델에 따라 다름',
          },
          {
            '요건': '첫 OCR',
            '출처 설명': 'www.modelscope.cn에서 OCR 모델 다운로드',
          },
        ],
        note: '수동 방식은 poppler, libmagic 같은 시스템 패키지도 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '출처에 나온 기능',
        content: [
          '**README와 문서에 나온 내용이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**시각 검색**: PDF, 이미지, 영상 대상.',
          '**메타데이터 추출**: 바운딩 박스와 분류 포함.',
          '**MCP 서버**: Claude Desktop 등에서 지식 베이스 조회.',
          '**사용자·폴더 분리**로 데이터 구분.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**개발자**: 매뉴얼, 도면, 스캔 문서 검색을 만드는 경우.',
          '**팀**: Docker, 데이터베이스, 모델 서버를 직접 운영할 수 있는 경우.',
          '**부적합**: 더블클릭으로 설치하는 데스크톱 앱을 찾는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**검색 품질과 속도.** 사이트의 수치는 개발사 자료이며 여기서 확인하지 않았습니다.',
          '**전체 구성의 오프라인 동작**과 네트워크 트래픽.',
          '**자체 호스팅만 할 때 호스팅 콘솔이 보관하는 데이터.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)',
            '플랫폼': 'Linux (Docker)',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': '문서 레이아웃 분석과 인용 표시',
          },
          {
            '앱': '[OpenRAG](/power-local-llm/openrag-review)',
            '플랫폼': 'Mac, Linux, Windows (WSL)',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'Langflow·OpenSearch 기반 시각 편집기',
          },
          {
            '앱': '[Onyx](/power-local-llm/onyx-review)',
            '플랫폼': '자체 호스팅, 웹',
            '가격 / 라이선스': '부분 유료 / MIT 코어와 기업용',
            '핵심 차이': '커넥터를 갖춘 사내 검색과 채팅',
          },
        ],
        note: '라이선스와 제한은 각 프로젝트 페이지에서 확인하십시오. Morphik Core와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Morphik Core는 오픈소스입니까?',
            a: '아닙니다. 라이선스 본문이 Business Source License는 오픈소스 라이선스가 아니라고 명시합니다. 파일에 적힌 변경일에 Apache 2.0으로 전환됩니다.',
          },
          {
            q: 'Claude 같은 MCP 클라이언트에서 쓸 수 있습니까?',
            a: '문서는 로컬 또는 호스팅 Morphik 서버를 MCP 클라이언트에 연결하는 `@morphik/mcp` 패키지를 설명합니다. 클라우드 클라이언트는 검색된 구절을 전달받습니다.',
          },
          {
            q: '내 문서가 학습에 쓰입니까?',
            a: '개인정보 처리방침은 계약상 허용이 없으면 고객 데이터를 범용·공개 모델 학습에 쓰지 않는다고 밝힙니다. 자체 호스팅에는 주로 귀하의 계약과 정책이 적용됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '도표가 많은 문서를 검색해야 하고 Docker와 로컬 모델을 운영할 수 있는 개발자라면 검토할 만합니다. 실제 데이터를 넣기 전에 텔레메트리 변수와 암호를 설정하고 라이선스 한도를 읽으십시오. 원클릭 앱이나 관대한 라이선스를 원하면 대안부터 살펴보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Morphik Core 저장소](https://github.com/morphik-org/morphik-core): README, 라이선스, Docker 안내서, 텔레메트리 안내, 설치 스크립트 (2026년 12월 25일 확인).',
          '[Morphik 문서](https://dev.morphik.ai/docs/self-hosting): 설치, 로컬 추론, MCP (2026년 12월 25일 확인).',
          '[요금](https://dev.morphik.ai/pricing)과 [개인정보 처리방침](https://dev.morphik.ai/privacy) (2026년 12월 25일 확인).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[RAGFlow 리뷰](/ko/power-local-llm/ragflow-document-understanding-rag-review)',
          '[OpenRAG 리뷰](/ko/power-local-llm/openrag-review)',
          '[Onyx 리뷰](/ko/power-local-llm/onyx-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
