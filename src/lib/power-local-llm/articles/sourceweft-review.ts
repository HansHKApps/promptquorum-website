// SourceWeft Review
// Slug: sourceweft-review
// Sources read 2026-12-25, no hands-on testing: https://sourceweft.com/ , https://sourceweft.com/download , https://sourceweft.com/privacy , https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md , https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example , https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE , https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14
// Facts and notes: docs/name-search-facts/sourceweft.md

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
    originalSource: 'https://sourceweft.com/',
    nugget: {"angle": "source-cited AI workspace, hosted or self-run with Docker", "fact": "SourceWeft is a source-cited AI workspace that you can use as a hosted service or run yourself with Docker, and it has a desktop app and a web app.", "sourceUrl": "https://sourceweft.com/", "readDate": "2026-12-25"},
    title: 'SourceWeft Review: Source-Cited AI Workspace',
    seoTitle: 'SourceWeft Review: Source-Cited AI Workspace',
    intro: '[SourceWeft](https://sourceweft.com/) is an AI workspace for research and writing that answers from your sources with citations, offered as a hosted service and as a self-hosted stack. The current version is v0.3.0-rc.14, a release candidate from 16 December 2026, with code changes on 18 December 2026. This review is based on the official site, its privacy policy and the [repository](https://github.com/SourceWeft/SourceWeft); PromptQuorum has not installed or tested it.',
    metaDescription: 'SourceWeft is a source-cited AI workspace you can use as a hosted service or run yourself with Docker, with a desktop app and web app.',
    twitterDescription: 'SourceWeft is a source-cited AI workspace you can use as a hosted service or run yourself with Docker, with a desktop app and web app.',
    audience: 'People comparing NotebookLM-style workspaces who need to know where their data goes and what running it yourself involves.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft Review',
    targetKeywords: [
      'sourceweft',
      'sourceweft review',
      'open source notebooklm alternative',
      'self-hosted ai workspace',
      'sourceweft docker',
      'sourceweft desktop app',
      'ai research with citations',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeft is a source-cited AI workspace that you can use as a hosted service or run yourself with Docker.** **Its download page says the desktop installers are not code-signed yet.**',
    quickAnswerTop: {
      en: {
        question: 'Is the SourceWeft desktop app a local program?',
        answer: 'Not on its own. Per the download page, the desktop app signs in with a SourceWeft account and opens the same workspaces as the web app.',
        bullets: [
          'Self-hosting uses a Docker Compose bundle.',
          'Hosted plans start with a free tier.',
          'Local models need self-hosting and an allowed endpoint.',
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
        label: 'Before You Install SourceWeft',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is SourceWeft?',
        anchor: 'what-is-sourceweft',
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
            text: 'SourceWeft combines chat, agents and a source library in which answers link back to the documents they came from.',
          },
          {
            type: 'plain-terms',
            text: 'You add files and web pages, ask for a summary or report, and check each claim against its source.',
          },
        ],
        items: [
          'Maintenance: code changed on 18 December 2026, so no stale-project warning applies.',
          'Maturity: a release candidate on the preview channel.',
          'License: Apache 2.0, except the separate enterprise folder.',
          'Clients: macOS, Windows and Linux desktop plus web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the website, privacy policy, repository files and releases. PromptQuorum did not sign up, install or run it.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install SourceWeft',
        content: '**Decide first whether you want the hosted service or your own server.**',
        items: [
          'Installers: verify the SHA-256 value on the download page before allowing an unsigned build.',
          'Data: the hosted service processes files and prompts with model and infrastructure providers, per the privacy policy.',
          'Memory: saving facts from chats on its own is on by default, and you can turn it off in Settings.',
          'Local models: the [.env example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) says private model addresses must be listed in `LLM_ALLOWED_INTERNAL_ORIGINS`.',
          'Alternative: [Open Notebook](/power-local-llm/open-notebook-review) or [AnythingLLM](/power-local-llm/anythingllm-review) if local models are your starting point.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested SourceWeft.',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'What Is SourceWeft?',
        content: [
          '**SourceWeft calls itself an open-source alternative to ChatGPT and NotebookLM.** It is developed on [GitHub](https://github.com/SourceWeft/SourceWeft) by the SourceWeft organisation.',
          'Agents can split a task into research and writing steps and produce reports, presentations, study guides and comparison tables.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You can sign up on the site, download a desktop client or deploy the Docker bundle.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Desktop',
            'How to get it': '[Download page](https://sourceweft.com/download) for macOS 11+, Windows 10+ and Ubuntu 22.04 or Debian 12+',
          },
          {
            Option: 'Self-host',
            'How to get it': '[Docker guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            Option: 'Website',
            'How to get it': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            Option: 'Hosted price',
            'How to get it': 'Free tier; Pro US$9.90 per month; Team US$9.90 per seat and month',
          },
        ],
        note: 'The repository says billing is optional and the default core build runs without credit billing.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        itemHeadings: true,
        content: [
          '**Self-hosting needs Docker Compose; no RAM figure is published in the guide we read.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Server',
            'What the sources say': 'Docker Engine or Desktop with Compose v2.24 or later, Linux, macOS or WSL',
          },
          {
            Item: 'Model provider',
            'What the sources say': 'Needed for chat and for indexing sources',
          },
          {
            Item: 'Desktop account',
            'What the sources say': 'A SourceWeft account',
          },
          {
            Item: 'Sandbox',
            'What the sources say': 'Optional and disabled by default when self-hosting',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Sources Describe',
        items: [
          '**Sources.** PDFs, web pages, notes and connectors such as Notion or Google Drive.',
          '**Citations.** Answers can be followed back to the original passage.',
          '**Skills and MCP.** A skill library and external tool servers.',
          '**Teams.** Shared workspaces with roles on your own server.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The [privacy policy](https://sourceweft.com/privacy), updated 17 December 2026, covers the hosted service: it lists account data, workspace content, usage and technical data, and says prompts and files may be processed by model, embedding, search and storage providers.** It names Google Analytics and Umami for product measurement. On a self-hosted copy the data sits in your own database, while external models and tools still receive what you send them.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer and citation quality.** No documents were processed by us.',
          '**Local model support in practice.** We found no step-by-step guide for a named local server.',
          '**Resource needs.** No memory or disk figure was found for self-hosting.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Researchers and students** who need traceable sources.',
          '**Teams with a server administrator** who want their own deployment.',
          '**Not for** anyone who needs a finished, signed desktop app that works without an account.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Open Notebook](/power-local-llm/open-notebook-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source NotebookLM alternative',
          },
          {
            App: '[SurfSense](/power-local-llm/surfsense-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Desktop research agent the project presents as air-gapped',
          },
          {
            App: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Document chat with a built-in vector store',
          },
        ],
        note: 'Check current price, license and platforms on each app\'s own page; none of these was tested against SourceWeft.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is SourceWeft free?',
            a: 'The hosted service has a free tier with monthly page and credit limits; paid plans add capacity.',
          },
          {
            q: 'Can I run it without any cloud?',
            a: 'You can self-host it; whether nothing leaves your network depends on the models and tools you configure.',
          },
          {
            q: 'Is there a mobile app?',
            a: 'The download page says iOS and Android apps are in preparation.',
          },
          {
            q: 'Which model providers are preset?',
            a: 'The example configuration enables OpenRouter by default and allows your own keys.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SourceWeft is a young, actively developed workspace with a clear focus on citations and a real self-hosting path. It is still a release candidate, so expect changes. For private material, self-host and choose a model endpoint you control; otherwise read the privacy policy before uploading.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Official website: sourceweft.com](https://sourceweft.com/) — read 25 December 2026.',
          '[Download page: sourceweft.com/download](https://sourceweft.com/download) — read 25 December 2026.',
          '[Privacy information: sourceweft.com/privacy](https://sourceweft.com/privacy) — read 25 December 2026.',
          '[Documentation: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — read 25 December 2026.',
          '[Documentation: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — read 25 December 2026.',
          '[License file: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — read 25 December 2026.',
          '[Release page: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Open Notebook: Review](/power-local-llm/open-notebook-review)',
          '[SurfSense: Review](/power-local-llm/surfsense-review)',
          '[AnythingLLM: Review](/power-local-llm/anythingllm-review)',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'SourceWeft Review: Source-Cited AI Workspace',
      description: 'SourceWeft is a source-cited AI workspace you can use as a hosted service or run yourself with Docker, with a desktop app and web app.',
      url: 'https://www.promptquorum.com/power-local-llm/sourceweft-review',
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
        audienceType: 'Individuals and teams evaluating a self-hostable AI research workspace',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'SourceWeft',
        },
        {
          '@type': 'Thing',
          name: 'NotebookLM alternative',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/sourceweft-review',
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
          name: 'SourceWeft Review',
          item: 'https://www.promptquorum.com/power-local-llm/sourceweft-review',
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
    title: 'SourceWeft im Check: KI-Workspace mit Quellen',
    seoTitle: 'SourceWeft im Check: KI-Workspace mit Quellen',
    intro: '[SourceWeft](https://sourceweft.com/) ist ein KI-Arbeitsplatz für Recherche und Schreiben, der mit Belegen aus Ihren Quellen antwortet, als gehosteter Dienst oder selbst betrieben. Aktuell ist Version v0.3.0-rc.14, ein Release-Kandidat vom 16. Dezember 2026, mit Codeänderungen am 18. Dezember 2026. Die Rezension stützt sich auf die offizielle Seite, die Datenschutzerklärung und das [Repository](https://github.com/SourceWeft/SourceWeft); PromptQuorum hat das Produkt nicht installiert oder getestet.',
    metaDescription: 'SourceWeft ist ein KI-Workspace mit Quellenangaben, nutzbar als gehosteter Dienst oder selbst betrieben mit Docker, mit Desktop-App und Web-App.',
    twitterDescription: 'SourceWeft ist ein KI-Workspace mit Quellenangaben, nutzbar als gehosteter Dienst oder selbst betrieben mit Docker, mit Desktop-App und Web-App.',
    audience: 'Wer NotebookLM-ähnliche Arbeitsplätze vergleicht und wissen will, wohin die Daten gehen und was der Selbstbetrieb verlangt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft Rezension',
    targetKeywords: [
      'sourceweft',
      'sourceweft rezension',
      'open source notebooklm alternative',
      'selbst gehosteter ki arbeitsplatz',
      'sourceweft docker',
      'sourceweft desktop app',
      'ki recherche mit quellen',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeft ist ein KI-Arbeitsplatz mit Quellenbelegen, den Sie gehostet nutzen oder selbst per Docker betreiben.** **Laut Download-Seite sind die Desktop-Installer noch nicht code-signiert.**',
    quickAnswerTop: {
      de: {
        question: 'Ist die Desktop-App von SourceWeft ein lokales Programm?',
        answer: 'Für sich allein nicht. Laut Download-Seite meldet sie sich mit einem SourceWeft-Konto an und öffnet dieselben Arbeitsbereiche wie die Web-App.',
        bullets: [
          'Selbstbetrieb über ein Docker-Compose-Paket.',
          'Gehostet gibt es eine kostenlose Stufe.',
          'Lokale Modelle brauchen Selbstbetrieb und eine freigegebene Adresse.',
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
        label: 'Bevor Sie SourceWeft installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist SourceWeft?',
        anchor: 'what-is-sourceweft',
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
            text: 'SourceWeft verbindet Chat, Agenten und eine Quellenbibliothek, in der Antworten auf die Ursprungsdokumente zurückführen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie fügen Dateien und Webseiten hinzu, lassen zusammenfassen oder berichten und prüfen jede Aussage an der Quelle.',
          },
        ],
        items: [
          'Pflege: Codeänderung am 18. Dezember 2026, daher keine Warnung vor veralteten Projekten.',
          'Reifegrad: Release-Kandidat im Vorschaukanal.',
          'Lizenz: Apache 2.0, ausgenommen der separate Enterprise-Ordner.',
          'Clients: Desktop für macOS, Windows und Linux sowie Web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Datenschutzerklärung, Repository und Releases. PromptQuorum hat sich nicht registriert und nichts ausgeführt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie SourceWeft installieren',
        content: '**Entscheiden Sie zuerst: gehosteter Dienst oder eigener Server.**',
        items: [
          'Installer: Prüfen Sie den SHA-256-Wert der Download-Seite, bevor Sie einen unsignierten Build zulassen.',
          'Daten: Der gehostete Dienst verarbeitet Dateien und Eingaben laut Datenschutzerklärung mit Modell- und Infrastrukturanbietern.',
          'Gedächtnis: Das selbstständige Speichern von Fakten aus Chats ist standardmäßig aktiv und in den Einstellungen abschaltbar.',
          'Lokale Modelle: Laut [.env-Beispiel](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) müssen private Modelladressen in `LLM_ALLOWED_INTERNAL_ORIGINS` stehen.',
          'Alternative: [Open Notebook](/de/power-local-llm/open-notebook-review) oder [AnythingLLM](/de/power-local-llm/anythingllm-review), wenn lokale Modelle Ihr Ausgangspunkt sind.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat SourceWeft nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'Was ist SourceWeft?',
        content: [
          '**SourceWeft bezeichnet sich als Open-Source-Alternative zu ChatGPT und NotebookLM.** Entwickelt wird es auf [GitHub](https://github.com/SourceWeft/SourceWeft) von der Organisation SourceWeft.',
          'Agenten können Aufgaben in Recherche- und Schreibschritte teilen und Berichte, Präsentationen, Lernhilfen und Vergleichstabellen erzeugen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Sie können sich auf der Website registrieren, einen Desktop-Client laden oder das Docker-Paket ausrollen.**',
        ],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'Desktop',
            'So bekommen Sie es': '[Download-Seite](https://sourceweft.com/download) für macOS 11+, Windows 10+ und Ubuntu 22.04 oder Debian 12+',
          },
          {
            Option: 'Selbstbetrieb',
            'So bekommen Sie es': '[Docker-Anleitung](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            Option: 'Gehosteter Preis',
            'So bekommen Sie es': 'Kostenlose Stufe; Pro 9,90 US-Dollar im Monat; Team 9,90 US-Dollar je Platz und Monat',
          },
        ],
        note: 'Laut Repository ist die Abrechnung optional, der Standard-Build läuft ohne Guthabenabrechnung. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Für den Selbstbetrieb braucht es Docker Compose; eine RAM-Angabe fehlt in der gelesenen Anleitung.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          {
            Punkt: 'Server',
            'Angaben der Quellen': 'Docker Engine oder Desktop mit Compose ab v2.24, Linux, macOS oder WSL',
          },
          {
            Punkt: 'Modellanbieter',
            'Angaben der Quellen': 'Nötig für Chat und Indexierung',
          },
          {
            Punkt: 'Konto für die Desktop-App',
            'Angaben der Quellen': 'Ein SourceWeft-Konto',
          },
          {
            Punkt: 'Sandbox',
            'Angaben der Quellen': 'Optional, beim Selbstbetrieb standardmäßig aus',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was die Quellen beschreiben',
        items: [
          '**Quellen.** PDFs, Webseiten, Notizen und Konnektoren wie Notion oder Google Drive.',
          '**Belege.** Antworten lassen sich bis zur Textstelle verfolgen.',
          '**Skills und MCP.** Eine Skill-Bibliothek und externe Tool-Server.',
          '**Teams.** Gemeinsame Arbeitsbereiche mit Rollen auf eigenem Server.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die [Datenschutzerklärung](https://sourceweft.com/privacy) vom 17. Dezember 2026 betrifft den gehosteten Dienst: Sie nennt Kontodaten, Arbeitsbereich-Inhalte, Nutzungs- und Technikdaten und sagt, dass Eingaben und Dateien von Modell-, Embedding-, Such- und Speicheranbietern verarbeitet werden können.** Zur Messung werden Google Analytics und Umami genannt. Selbst betrieben liegen die Daten in Ihrer Datenbank, externe Modelle und Werkzeuge erhalten aber weiterhin, was Sie senden.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität von Antworten und Belegen.** Wir haben keine Dokumente verarbeitet.',
          '**Lokale Modelle in der Praxis.** Eine Schritt-für-Schritt-Anleitung für einen benannten lokalen Server haben wir nicht gefunden.',
          '**Ressourcenbedarf.** Für den Selbstbetrieb fanden wir keine Speicherangabe.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          '**Forschende und Studierende** mit Bedarf an nachvollziehbaren Quellen.',
          '**Teams mit Administrator**, die selbst betreiben wollen.',
          '**Weniger geeignet**, wenn Sie eine fertige, signierte Desktop-App ohne Konto brauchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Open Notebook](/de/power-local-llm/open-notebook-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffene NotebookLM-Alternative',
          },
          {
            App: '[SurfSense](/de/power-local-llm/surfsense-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Desktop-Agent, laut Projekt ohne Netzanbindung nutzbar',
          },
          {
            App: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Dokumenten-Chat mit eingebautem Vektorspeicher',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine davon wurde gegen SourceWeft getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist SourceWeft kostenlos?',
            a: 'Der gehostete Dienst hat eine kostenlose Stufe mit monatlichen Seiten- und Guthabengrenzen; Bezahlpläne bieten mehr.',
          },
          {
            q: 'Läuft es ganz ohne Cloud?',
            a: 'Sie können es selbst betreiben; ob nichts Ihr Netz verlässt, hängt von den eingerichteten Modellen und Werkzeugen ab.',
          },
          {
            q: 'Gibt es eine Mobil-App?',
            a: 'Laut Download-Seite sind iOS- und Android-Apps in Vorbereitung.',
          },
          {
            q: 'Welcher Modellanbieter ist voreingestellt?',
            a: 'Die Beispielkonfiguration aktiviert OpenRouter und erlaubt eigene Schlüssel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'SourceWeft ist ein junger, aktiv entwickelter Arbeitsplatz mit klarem Fokus auf Belege und echtem Selbstbetrieb. Als Release-Kandidat kann sich noch einiges ändern. Für vertrauliches Material selbst betreiben und einen eigenen Modell-Endpunkt wählen, sonst vor dem Hochladen die Datenschutzerklärung lesen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Offizielle Website: sourceweft.com](https://sourceweft.com/) — gelesen am 25. Dezember 2026.',
          '[Download-Seite: sourceweft.com/download](https://sourceweft.com/download) — gelesen am 25. Dezember 2026.',
          '[Datenschutzangaben: sourceweft.com/privacy](https://sourceweft.com/privacy) — gelesen am 25. Dezember 2026.',
          '[Dokumentation: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — gelesen am 25. Dezember 2026.',
          '[Dokumentation: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — gelesen am 25. Dezember 2026.',
          '[Lizenzdatei: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — gelesen am 25. Dezember 2026.',
          '[Release-Seite: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Open Notebook: Rezension](/de/power-local-llm/open-notebook-review)',
          '[SurfSense: Rezension](/de/power-local-llm/surfsense-review)',
          '[AnythingLLM: Rezension](/de/power-local-llm/anythingllm-review)',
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
    title: 'SourceWeft : espace IA avec sources, hébergé ou Docker',
    seoTitle: 'SourceWeft : espace IA avec sources, hébergé ou Docker',
    intro: '[SourceWeft](https://sourceweft.com/) est un espace de travail IA pour la recherche et la rédaction, qui répond avec des citations de vos sources, en service hébergé ou auto-hébergé. La version actuelle est v0.3.0-rc.14, une version candidate du 16 décembre 2026, avec des changements de code le 18 décembre 2026. Cette présentation repose sur le site officiel, sa politique de confidentialité et le [dépôt](https://github.com/SourceWeft/SourceWeft) ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'SourceWeft est un espace de travail IA avec sources citées, utilisable en service hébergé ou auto-hébergé avec Docker, avec appli de bureau et web.',
    twitterDescription: 'SourceWeft est un espace de travail IA avec sources citées, utilisable en service hébergé ou auto-hébergé avec Docker, avec appli de bureau et web.',
    audience: 'Ceux qui comparent des espaces de type NotebookLM et veulent savoir où vont les données et ce qu’implique l’hébergement.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft présentation',
    targetKeywords: [
      'sourceweft',
      'sourceweft avis',
      'alternative open source notebooklm',
      'espace ia auto-hébergé',
      'sourceweft docker',
      'application bureau sourceweft',
      'recherche ia avec citations',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeft est un espace de travail IA avec citations, utilisable en service hébergé ou à exécuter vous-même avec Docker.** **Sa page de téléchargement indique que les installateurs de bureau ne sont pas encore signés.**',
    quickAnswerTop: {
      fr: {
        question: 'L’application de bureau est-elle un programme local ?',
        answer: 'Pas à elle seule. Selon la page de téléchargement, elle se connecte à un compte SourceWeft et ouvre les mêmes espaces que le web.',
        bullets: [
          'Auto-hébergement avec un ensemble Docker Compose.',
          'Offre hébergée avec niveau gratuit.',
          'Modèles locaux : auto-hébergement et adresse autorisée nécessaires.',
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
        label: 'Avant d’installer SourceWeft',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SourceWeft ?',
        anchor: 'what-is-sourceweft',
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
            text: 'SourceWeft réunit discussion, agents et bibliothèque de sources dont les réponses renvoient aux documents d’origine.',
          },
          {
            type: 'plain-terms',
            text: 'Vous ajoutez fichiers et pages web, demandez un résumé ou un rapport, puis vérifiez chaque affirmation à la source.',
          },
        ],
        items: [
          'Suivi : code modifié le 18 décembre 2026, aucune alerte de projet à l’abandon.',
          'Maturité : version candidate du canal d’aperçu.',
          'Licence : Apache 2.0, hors dossier enterprise distinct.',
          'Clients : bureau macOS, Windows et Linux, plus le web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette page repose sur le site, la politique de confidentialité, le dépôt et les versions. PromptQuorum n’a créé aucun compte ni rien exécuté.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer SourceWeft',
        content: '**Choisissez d’abord entre le service hébergé et votre propre serveur.**',
        items: [
          'Installateurs : comparez l’empreinte SHA-256 de la page de téléchargement avant d’autoriser un fichier non signé.',
          'Données : le service hébergé traite fichiers et requêtes avec des fournisseurs de modèles et d’infrastructure, selon sa politique.',
          'Mémoire : l’enregistrement autonome de faits issus des discussions est activé par défaut et désactivable dans les réglages.',
          'Modèles locaux : l’[exemple .env](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) indique que les adresses privées doivent figurer dans `LLM_ALLOWED_INTERNAL_ORIGINS`.',
          'Alternative : [Open Notebook](/fr/power-local-llm/open-notebook-review) ou [AnythingLLM](/fr/power-local-llm/anythingllm-review) si les modèles locaux sont votre point de départ.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SourceWeft.',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'Qu’est-ce que SourceWeft ?',
        content: [
          '**SourceWeft se présente comme une alternative open source à ChatGPT et NotebookLM.** Il est développé sur [GitHub](https://github.com/SourceWeft/SourceWeft) par l’organisation SourceWeft.',
          'Des agents découpent une tâche en recherche et rédaction et produisent rapports, présentations, fiches et tableaux comparatifs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: ['**Inscription sur le site, client de bureau ou déploiement du paquet Docker.**'],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Bureau',
            'Comment l’obtenir': '[Page de téléchargement](https://sourceweft.com/download) pour macOS 11+, Windows 10+ et Ubuntu 22.04 ou Debian 12+',
          },
          {
            Option: 'Auto-hébergement',
            'Comment l’obtenir': '[Guide Docker](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            Option: 'Prix hébergé',
            'Comment l’obtenir': 'Niveau gratuit ; Pro 9,90 $ US par mois ; Team 9,90 $ US par siège et par mois',
          },
        ],
        note: 'Selon le dépôt, la facturation est facultative et la version de base fonctionne sans crédits. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**L’auto-hébergement demande Docker Compose ; le guide lu ne donne aucune mémoire requise.**',
        ],
        columns: ['Élément', 'Ce qu’indiquent les sources'],
        rows: [
          {
            'Élément': 'Serveur',
            'Ce qu’indiquent les sources': 'Docker Engine ou Desktop avec Compose 2.24 ou plus, Linux, macOS ou WSL',
          },
          {
            'Élément': 'Fournisseur de modèle',
            'Ce qu’indiquent les sources': 'Nécessaire pour la discussion et l’indexation',
          },
          {
            'Élément': 'Compte pour le bureau',
            'Ce qu’indiquent les sources': 'Un compte SourceWeft',
          },
          {
            'Élément': 'Bac à sable',
            'Ce qu’indiquent les sources': 'Facultatif, désactivé par défaut en auto-hébergement',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que décrivent les sources',
        items: [
          '**Sources.** PDF, pages web, notes et connecteurs comme Notion ou Google Drive.',
          '**Citations.** Les réponses remontent au passage d’origine.',
          '**Compétences et MCP.** Bibliothèque de compétences et serveurs d’outils.',
          '**Équipes.** Espaces partagés avec rôles sur votre serveur.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La [politique de confidentialité](https://sourceweft.com/privacy), mise à jour le 17 décembre 2026, couvre le service hébergé : données de compte, contenus, usage et données techniques, et elle précise que requêtes et fichiers peuvent être traités par des fournisseurs de modèles, d’embeddings, de recherche et de stockage.** Elle cite Google Analytics et Umami pour la mesure. En auto-hébergement, les données restent dans votre base, mais les modèles et outils externes reçoivent ce que vous envoyez.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des réponses et citations.** Aucun document traité par nos soins.',
          '**Modèles locaux en pratique.** Aucun guide pas à pas pour un serveur local nommé n’a été trouvé.',
          '**Ressources.** Aucun chiffre de mémoire ou de disque trouvé.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Chercheurs et étudiants** qui veulent des sources traçables.',
          '**Équipes avec un administrateur** voulant leur propre déploiement.',
          '**Peu adapté** si vous voulez une application finie, signée et sans compte.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[Open Notebook](/fr/power-local-llm/open-notebook-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Alternative open source à NotebookLM',
          },
          {
            Application: '[SurfSense](/fr/power-local-llm/surfsense-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Agent de bureau présenté par le projet comme isolable du réseau',
          },
          {
            Application: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Discussion sur documents avec base vectorielle intégrée',
          },
        ],
        note: 'Vérifiez le prix, la licence et les plateformes sur la page de chaque application ; aucune n’a été testée face à SourceWeft.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'SourceWeft est-il gratuit ?',
            a: 'Le service hébergé a un niveau gratuit avec des limites mensuelles de pages et de crédits ; les offres payantes les relèvent.',
          },
          {
            q: 'Fonctionne-t-il sans cloud ?',
            a: 'Vous pouvez l’héberger ; ce qui sort de votre réseau dépend des modèles et outils configurés.',
          },
          {
            q: 'Y a-t-il une application mobile ?',
            a: 'La page de téléchargement indique que les applications iOS et Android sont en préparation.',
          },
          {
            q: 'Quel fournisseur est prévu ?',
            a: 'La configuration d’exemple active OpenRouter et accepte vos propres clés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SourceWeft est un espace jeune et actif, centré sur les citations, avec un véritable auto-hébergement. Étant une version candidate, il peut encore changer. Pour des documents privés, hébergez-le et choisissez un accès modèle que vous maîtrisez ; sinon lisez la politique avant tout envoi.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site officiel: sourceweft.com](https://sourceweft.com/) — consulté le 25 décembre 2026.',
          '[Page de téléchargement: sourceweft.com/download](https://sourceweft.com/download) — consulté le 25 décembre 2026.',
          '[Informations de confidentialité: sourceweft.com/privacy](https://sourceweft.com/privacy) — consulté le 25 décembre 2026.',
          '[Documentation: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — consulté le 25 décembre 2026.',
          '[Documentation: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — consulté le 25 décembre 2026.',
          '[Fichier de licence: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — consulté le 25 décembre 2026.',
          '[Page des versions: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Open Notebook: présentation](/fr/power-local-llm/open-notebook-review)',
          '[SurfSense: présentation](/fr/power-local-llm/surfsense-review)',
          '[AnythingLLM: présentation](/fr/power-local-llm/anythingllm-review)',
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
    title: 'SourceWeft: espacio de IA con fuentes citadas',
    seoTitle: 'SourceWeft: espacio de IA con fuentes citadas',
    intro: '[SourceWeft](https://sourceweft.com/) es un espacio de trabajo con IA para investigar y escribir que responde citando tus fuentes, como servicio alojado o autoalojado. La versión actual es v0.3.0-rc.14, una versión candidata del 16 de diciembre de 2026, con cambios de código el 18 de diciembre de 2026. Este análisis se basa en el sitio oficial, su política de privacidad y el [repositorio](https://github.com/SourceWeft/SourceWeft); PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'SourceWeft es un espacio de trabajo de IA con fuentes citadas, que puedes usar como servicio alojado o ejecutar con Docker, con app de escritorio y web.',
    twitterDescription: 'SourceWeft es un espacio de trabajo de IA con fuentes citadas, que puedes usar como servicio alojado o ejecutar con Docker, con app de escritorio y web.',
    audience: 'Quien compara espacios tipo NotebookLM y quiere saber adónde van sus datos y qué implica alojarlo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft análisis',
    targetKeywords: [
      'sourceweft',
      'sourceweft análisis',
      'alternativa open source a notebooklm',
      'espacio de ia autoalojado',
      'sourceweft docker',
      'app de escritorio sourceweft',
      'investigación con ia y citas',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeft es un espacio de trabajo con IA y citas que puedes usar alojado o ejecutar tú con Docker.** **Su página de descarga indica que los instaladores de escritorio aún no están firmados.**',
    quickAnswerTop: {
      es: {
        question: '¿La app de escritorio es un programa local?',
        answer: 'No por sí sola. Según la página de descarga, inicia sesión con una cuenta de SourceWeft y abre los mismos espacios que la web.',
        bullets: [
          'El autoalojamiento usa un paquete Docker Compose.',
          'El servicio alojado tiene un nivel gratuito.',
          'Los modelos locales requieren autoalojamiento y una dirección permitida.',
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
        label: 'Antes de instalar SourceWeft',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es SourceWeft?',
        anchor: 'what-is-sourceweft',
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
            text: 'SourceWeft reúne chat, agentes y una biblioteca de fuentes cuyas respuestas enlazan con los documentos originales.',
          },
          {
            type: 'plain-terms',
            text: 'Añades archivos y páginas web, pides un resumen o informe y compruebas cada afirmación en su fuente.',
          },
        ],
        items: [
          'Mantenimiento: el código cambió el 18 de diciembre de 2026, así que no hay aviso de abandono.',
          'Madurez: versión candidata del canal de vista previa.',
          'Licencia: Apache 2.0, salvo la carpeta enterprise aparte.',
          'Clientes: escritorio para macOS, Windows y Linux, además de web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en el sitio, la política de privacidad, el repositorio y las versiones. PromptQuorum no creó cuenta ni ejecutó nada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar SourceWeft',
        content: '**Decide primero si quieres el servicio alojado o tu propio servidor.**',
        items: [
          'Instaladores: comprueba el valor SHA-256 de la página de descarga antes de permitir un archivo sin firmar.',
          'Datos: el servicio alojado procesa archivos y consultas con proveedores de modelos e infraestructura, según la política.',
          'Memoria: guardar datos de los chats por su cuenta viene activado y puede desactivarse en Ajustes.',
          'Modelos locales: el [ejemplo .env](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) indica que las direcciones privadas deben figurar en `LLM_ALLOWED_INTERNAL_ORIGINS`.',
          'Alternativa: [Open Notebook](/es/power-local-llm/open-notebook-review) o [AnythingLLM](/es/power-local-llm/anythingllm-review) si partes de modelos locales.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SourceWeft.',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: '¿Qué es SourceWeft?',
        content: [
          '**SourceWeft se presenta como una alternativa de código abierto a ChatGPT y NotebookLM.** Lo desarrolla la organización SourceWeft en [GitHub](https://github.com/SourceWeft/SourceWeft).',
          'Los agentes dividen una tarea en investigación y redacción y crean informes, presentaciones, guías y tablas comparativas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Puedes registrarte en el sitio, descargar un cliente de escritorio o desplegar el paquete Docker.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Escritorio',
            'Cómo obtenerlo': '[Página de descarga](https://sourceweft.com/download) para macOS 11+, Windows 10+ y Ubuntu 22.04 o Debian 12+',
          },
          {
            'Opción': 'Autoalojamiento',
            'Cómo obtenerlo': '[Guía de Docker](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            'Opción': 'Precio alojado',
            'Cómo obtenerlo': 'Nivel gratuito; Pro 9,90 USD al mes; Team 9,90 USD por puesto y mes',
          },
        ],
        note: 'Según el repositorio, la facturación es opcional y la compilación básica funciona sin créditos. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: [
          '**El autoalojamiento requiere Docker Compose; la guía leída no indica memoria necesaria.**',
        ],
        columns: ['Elemento', 'Lo que dicen las fuentes'],
        rows: [
          {
            Elemento: 'Servidor',
            'Lo que dicen las fuentes': 'Docker Engine o Desktop con Compose 2.24 o posterior, Linux, macOS o WSL',
          },
          {
            Elemento: 'Proveedor de modelos',
            'Lo que dicen las fuentes': 'Necesario para el chat y la indexación',
          },
          {
            Elemento: 'Cuenta para el escritorio',
            'Lo que dicen las fuentes': 'Una cuenta de SourceWeft',
          },
          {
            Elemento: 'Sandbox',
            'Lo que dicen las fuentes': 'Opcional y desactivado por defecto al autoalojar',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que describen las fuentes',
        items: [
          '**Fuentes.** PDF, páginas web, notas y conectores como Notion o Google Drive.',
          '**Citas.** Las respuestas remiten al pasaje original.',
          '**Skills y MCP.** Biblioteca de habilidades y servidores de herramientas.',
          '**Equipos.** Espacios compartidos con roles en tu servidor.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La [política de privacidad](https://sourceweft.com/privacy), actualizada el 17 de diciembre de 2026, cubre el servicio alojado: recoge datos de cuenta, contenido, uso y técnicos, y dice que consultas y archivos pueden procesarse por proveedores de modelos, embeddings, búsqueda y almacenamiento.** Menciona Google Analytics y Umami para medir el uso. Autoalojado, los datos están en tu base, pero los modelos y herramientas externos reciben lo que envías.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de respuestas y citas.** No procesamos documentos.',
          '**Modelos locales en la práctica.** No hallamos una guía paso a paso para un servidor local concreto.',
          '**Recursos.** No encontramos cifras de memoria ni disco.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Investigadores y estudiantes** que necesitan fuentes rastreables.',
          '**Equipos con administrador** que quieren su propio despliegue.',
          '**Poco adecuado** si buscas una app terminada, firmada y sin cuenta.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'Plataformas', 'Precio / licencia', 'Diferencia principal'],
        rows: [
          {
            'Aplicación': '[Open Notebook](/es/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Alternativa de código abierto a NotebookLM',
          },
          {
            'Aplicación': '[SurfSense](/es/power-local-llm/surfsense-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Agente de escritorio que el proyecto presenta como aislable de la red',
          },
          {
            'Aplicación': '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Chat con documentos y base vectorial integrada',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada aplicación; ninguna se probó frente a SourceWeft.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿SourceWeft es gratis?',
            a: 'El servicio alojado tiene un nivel gratuito con límites mensuales de páginas y créditos; los planes de pago los amplían.',
          },
          {
            q: '¿Funciona sin nube?',
            a: 'Puedes autoalojarlo; lo que salga de tu red depende de los modelos y herramientas configurados.',
          },
          {
            q: '¿Hay app móvil?',
            a: 'La página de descarga dice que las apps de iOS y Android están en preparación.',
          },
          {
            q: '¿Qué proveedor viene preparado?',
            a: 'La configuración de ejemplo activa OpenRouter y admite tus propias claves.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'SourceWeft es un espacio joven y en desarrollo activo, centrado en las citas y con autoalojamiento real. Al ser versión candidata, puede cambiar. Para material privado, alójalo y usa un endpoint de modelo que controles; si no, lee la política antes de subir nada.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web oficial: sourceweft.com](https://sourceweft.com/) — consultado el 25 de diciembre de 2026.',
          '[Página de descarga: sourceweft.com/download](https://sourceweft.com/download) — consultado el 25 de diciembre de 2026.',
          '[Información de privacidad: sourceweft.com/privacy](https://sourceweft.com/privacy) — consultado el 25 de diciembre de 2026.',
          '[Documentación: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — consultado el 25 de diciembre de 2026.',
          '[Documentación: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — consultado el 25 de diciembre de 2026.',
          '[Archivo de licencia: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — consultado el 25 de diciembre de 2026.',
          '[Página de versiones: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Open Notebook: análisis](/es/power-local-llm/open-notebook-review)',
          '[SurfSense: análisis](/es/power-local-llm/surfsense-review)',
          '[AnythingLLM: análisis](/es/power-local-llm/anythingllm-review)',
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
    title: 'SourceWeft: espaço de IA com fontes, hospedado ou Docker',
    seoTitle: 'SourceWeft: espaço de IA com fontes, hospedado ou Docker',
    intro: 'O [SourceWeft](https://sourceweft.com/) é um espaço de trabalho com IA para pesquisa e escrita que responde citando suas fontes, como serviço hospedado ou auto-hospedado. A versão atual é a v0.3.0-rc.14, candidata de 16 de dezembro de 2026, com mudanças de código em 18 de dezembro de 2026. Esta análise se baseia no site oficial, na política de privacidade e no [repositório](https://github.com/SourceWeft/SourceWeft); o PromptQuorum não o instalou nem testou.',
    metaDescription: 'SourceWeft é um espaço de trabalho de IA com fontes citadas, usável como serviço hospedado ou executado com Docker, com app de desktop e web.',
    twitterDescription: 'SourceWeft é um espaço de trabalho de IA com fontes citadas, usável como serviço hospedado ou executado com Docker, com app de desktop e web.',
    audience: 'Quem compara espaços no estilo NotebookLM e quer saber para onde vão os dados e o que envolve hospedar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft análise',
    targetKeywords: [
      'sourceweft',
      'sourceweft análise',
      'alternativa open source ao notebooklm',
      'espaço de ia auto-hospedado',
      'sourceweft docker',
      'app desktop sourceweft',
      'pesquisa com ia e citações',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**O SourceWeft é um espaço de trabalho com IA e citações que você usa hospedado ou roda com Docker.** **A página de download informa que os instaladores de desktop ainda não são assinados.**',
    quickAnswerTop: {
      pt: {
        question: 'O app de desktop é um programa local?',
        answer: 'Não sozinho. Segundo a página de download, ele entra com uma conta SourceWeft e abre os mesmos espaços da web.',
        bullets: [
          'A auto-hospedagem usa um pacote Docker Compose.',
          'O serviço hospedado tem plano gratuito.',
          'Modelos locais exigem auto-hospedagem e um endereço liberado.',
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
        label: 'Antes de instalar o SourceWeft',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o SourceWeft?',
        anchor: 'what-is-sourceweft',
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
            text: 'O SourceWeft reúne chat, agentes e uma biblioteca de fontes cujas respostas levam aos documentos originais.',
          },
          {
            type: 'plain-terms',
            text: 'Você adiciona arquivos e páginas, pede um resumo ou relatório e confere cada afirmação na fonte.',
          },
        ],
        items: [
          'Manutenção: o código mudou em 18 de dezembro de 2026, sem alerta de projeto parado.',
          'Maturidade: versão candidata do canal de prévia.',
          'Licença: Apache 2.0, exceto a pasta enterprise separada.',
          'Clientes: desktop para macOS, Windows e Linux, além da web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A base são o site, a política de privacidade, o repositório e as versões. O PromptQuorum não criou conta nem executou nada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o SourceWeft',
        content: '**Decida primeiro entre o serviço hospedado e o seu servidor.**',
        items: [
          'Instaladores: confira o SHA-256 da página de download antes de liberar um arquivo sem assinatura.',
          'Dados: o serviço hospedado processa arquivos e pedidos com provedores de modelos e infraestrutura, segundo a política.',
          'Memória: salvar fatos das conversas por conta própria vem ligado e pode ser desligado nas Configurações.',
          'Modelos locais: o [exemplo .env](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) diz que endereços privados precisam estar em `LLM_ALLOWED_INTERNAL_ORIGINS`.',
          'Alternativa: [Open Notebook](/pt/power-local-llm/open-notebook-review) ou [AnythingLLM](/pt/power-local-llm/anythingllm-review) se o seu ponto de partida são modelos locais.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o SourceWeft.',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'O que é o SourceWeft?',
        content: [
          '**O SourceWeft se apresenta como alternativa de código aberto ao ChatGPT e ao NotebookLM.** É desenvolvido no [GitHub](https://github.com/SourceWeft/SourceWeft) pela organização SourceWeft.',
          'Agentes dividem a tarefa em pesquisa e redação e geram relatórios, apresentações, guias e tabelas comparativas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Dá para se cadastrar no site, baixar um cliente de desktop ou implantar o pacote Docker.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Desktop',
            'Como obter': '[Página de download](https://sourceweft.com/download) para macOS 11+, Windows 10+ e Ubuntu 22.04 ou Debian 12+',
          },
          {
            'Opção': 'Auto-hospedagem',
            'Como obter': '[Guia Docker](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            'Opção': 'Preço hospedado',
            'Como obter': 'Plano grátis; Pro US$ 9,90 por mês; Team US$ 9,90 por usuário e mês',
          },
        ],
        note: 'Segundo o repositório, a cobrança é opcional e a versão básica roda sem créditos. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: [
          '**Auto-hospedar exige Docker Compose; o guia lido não informa a memória necessária.**',
        ],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'Servidor',
            'O que dizem as fontes': 'Docker Engine ou Desktop com Compose 2.24 ou mais novo, Linux, macOS ou WSL',
          },
          {
            Item: 'Provedor de modelo',
            'O que dizem as fontes': 'Necessário para chat e indexação',
          },
          {
            Item: 'Conta para o desktop',
            'O que dizem as fontes': 'Uma conta SourceWeft',
          },
          {
            Item: 'Sandbox',
            'O que dizem as fontes': 'Opcional e desligado por padrão na auto-hospedagem',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que as fontes descrevem',
        items: [
          '**Fontes.** PDFs, páginas, notas e conectores como Notion ou Google Drive.',
          '**Citações.** As respostas levam ao trecho original.',
          '**Skills e MCP.** Biblioteca de habilidades e servidores de ferramentas.',
          '**Equipes.** Espaços compartilhados com papéis no seu servidor.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A [política de privacidade](https://sourceweft.com/privacy), atualizada em 17 de dezembro de 2026, trata do serviço hospedado: lista dados de conta, conteúdo, uso e técnicos e diz que pedidos e arquivos podem ser processados por provedores de modelos, embeddings, busca e armazenamento.** Cita Google Analytics e Umami para medir o uso. Auto-hospedado, os dados ficam no seu banco, mas modelos e ferramentas externos recebem o que você envia.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade das respostas e citações.** Não processamos documentos.',
          '**Modelos locais na prática.** Não achamos um passo a passo para um servidor local específico.',
          '**Recursos.** Não há números de memória ou disco.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pesquisadores e estudantes** que precisam de fontes rastreáveis.',
          '**Equipes com administrador** que querem implantação própria.',
          '**Pouco indicado** para quem quer um app pronto, assinado e sem conta.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            Aplicativo: '[Open Notebook](/pt/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Alternativa de código aberto ao NotebookLM',
          },
          {
            Aplicativo: '[SurfSense](/pt/power-local-llm/surfsense-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Gratuito / Apache-2.0',
            'Principal diferença': 'Agente de desktop que o projeto apresenta como isolável da rede',
          },
          {
            Aplicativo: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Chat com documentos e banco vetorial embutido',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada aplicativo; nenhum deles foi testado contra o SourceWeft.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O SourceWeft é grátis?',
            a: 'O serviço hospedado tem plano gratuito com limites mensais de páginas e créditos; os pagos ampliam.',
          },
          {
            q: 'Funciona sem nuvem?',
            a: 'Você pode auto-hospedar; o que sai da sua rede depende dos modelos e ferramentas configurados.',
          },
          {
            q: 'Existe app para celular?',
            a: 'A página de download diz que os apps para iOS e Android estão em preparação.',
          },
          {
            q: 'Qual provedor vem preparado?',
            a: 'A configuração de exemplo ativa o OpenRouter e aceita suas chaves.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O SourceWeft é um espaço novo e em desenvolvimento ativo, focado em citações e com auto-hospedagem real. Por ser versão candidata, ainda pode mudar. Para material privado, hospede você mesmo e use um endpoint de modelo sob seu controle; do contrário, leia a política antes de enviar arquivos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site oficial: sourceweft.com](https://sourceweft.com/) — consultado em 25 de dezembro de 2026.',
          '[Página de download: sourceweft.com/download](https://sourceweft.com/download) — consultado em 25 de dezembro de 2026.',
          '[Informações de privacidade: sourceweft.com/privacy](https://sourceweft.com/privacy) — consultado em 25 de dezembro de 2026.',
          '[Documentação: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — consultado em 25 de dezembro de 2026.',
          '[Documentação: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — consultado em 25 de dezembro de 2026.',
          '[Arquivo de licença: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — consultado em 25 de dezembro de 2026.',
          '[Página de versões: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Open Notebook: análise](/pt/power-local-llm/open-notebook-review)',
          '[SurfSense: análise](/pt/power-local-llm/surfsense-review)',
          '[AnythingLLM: análise](/pt/power-local-llm/anythingllm-review)',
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
    title: 'SourceWeft：出典付きAIワークスペース',
    seoTitle: 'SourceWeft：出典付きAIワークスペース',
    intro: '[SourceWeft](https://sourceweft.com/)は、情報源を引用して回答する調査・執筆向けのAI作業環境で、ホスト版とセルフホスト版があります。現行はv0.3.0-rc.14（2026年12月16日のリリース候補版）で、2026年12月18日にもコードが更新されています。このレビューは公式サイト、プライバシーポリシー、[リポジトリ](https://github.com/SourceWeft/SourceWeft)に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'SourceWeftは出典付きのAIワークスペースで、ホスト型でもDockerで自前運用でも使えます。デスクトップアプリとWebアプリを備えます。',
    twitterDescription: 'SourceWeftは出典付きのAIワークスペースで、ホスト型でもDockerで自前運用でも使えます。デスクトップアプリとWebアプリを備えます。',
    audience: 'NotebookLM型の作業環境を比べ、データの行き先と自前運用の手間を知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft レビュー',
    targetKeywords: [
      'sourceweft',
      'sourceweft レビュー',
      'notebooklm 代替 オープンソース',
      'セルフホスト ai 作業環境',
      'sourceweft docker',
      'sourceweft デスクトップ',
      '出典付き ai リサーチ',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeftは出典を引用するAI作業環境で、ホスト版を使うかDockerで自分で動かせます。** **ダウンロードページによると、デスクトップ版のインストーラーはまだコード署名されていません。**',
    quickAnswerTop: {
      ja: {
        question: 'デスクトップ版はローカルのアプリですか？',
        answer: '単体では違います。ダウンロードページによると、SourceWeftアカウントでサインインし、Web版と同じワークスペースを開きます。',
        bullets: ['セルフホストはDocker Composeの一式を使います。', 'ホスト版には無料プランがあります。', 'ローカルモデルにはセルフホストと接続先の許可が必要です。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'かんたんな回答',
        anchor: 'quick-answer',
      },
      {
        label: 'SourceWeftを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'SourceWeftとは',
        anchor: 'what-is-sourceweft',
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
            text: 'SourceWeftはチャット、エージェント、情報源ライブラリを組み合わせ、回答を元の文書にたどれます。',
          },
          {
            type: 'plain-terms',
            text: 'ファイルやWebページを追加し、要約や報告書を依頼して、記述を出典と照合します。',
          },
        ],
        items: [
          '開発状況：2026年12月18日にコードが更新され、放置プロジェクトの警告はありません。',
          '成熟度：プレビューチャネルのリリース候補版です。',
          'ライセンス：別扱いのenterpriseフォルダを除きApache 2.0。',
          'クライアント：macOS、Windows、Linuxのデスクトップ版とWeb。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、プライバシーポリシー、リポジトリ、リリースに基づきます。PromptQuorumは登録も実行もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SourceWeftを入れる前に',
        content: '**まずホスト版か自前サーバーかを決めてください。**',
        items: [
          'インストーラー：未署名版を許可する前にダウンロードページのSHA-256値を照合してください。',
          'データ：ポリシーによると、ホスト版はファイルや入力をモデル・基盤の事業者とともに処理します。',
          'メモリ：会話の事実を自動保存する機能は初期状態で有効で、設定で切れます。',
          'ローカルモデル：[.envの例](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example)では、プライベートなモデル接続先を`LLM_ALLOWED_INTERNAL_ORIGINS`に列挙する必要があります。',
          '代替：ローカルモデルを出発点にするなら[Open Notebook](/ja/power-local-llm/open-notebook-review)や[AnythingLLM](/ja/power-local-llm/anythingllm-review)があります。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはSourceWeftをインストールしておらず、テストもしていません。',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'SourceWeftとは',
        content: [
          '**SourceWeftはChatGPTやNotebookLMのオープンソース代替を掲げています。** [GitHub](https://github.com/SourceWeft/SourceWeft)でSourceWeft組織が開発しています。',
          'エージェントが作業を調査と執筆に分け、報告書、スライド、学習ガイド、比較表を作ります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**サイトで登録するか、デスクトップ版を入れるか、Docker一式を展開します。**'],
        columns: ['項目', '入手先・方法'],
        rows: [
          {
            '項目': 'デスクトップ版',
            '入手先・方法': '[ダウンロードページ](https://sourceweft.com/download)：macOS 11以降、Windows 10以降、Ubuntu 22.04／Debian 12以降',
          },
          {
            '項目': 'セルフホスト',
            '入手先・方法': '[Dockerガイド](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            '項目': '公式サイト',
            '入手先・方法': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            '項目': 'プライバシー',
            '入手先・方法': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            '項目': 'ホスト版の料金',
            '入手先・方法': '無料プランあり。Proは月額9.90米ドル、Teamは1席あたり月額9.90米ドル',
          },
        ],
        note: 'リポジトリによると課金機能は任意で、標準ビルドはクレジット課金なしで動きます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        itemHeadings: true,
        content: ['**セルフホストにはDocker Composeが必要で、確認した手引きにメモリの目安はありません。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'サーバー',
            '情報源の記載': 'Compose 2.24以降のDocker EngineかDesktop（Linux、macOS、WSL）',
          },
          {
            '項目': 'モデル提供元',
            '情報源の記載': 'チャットと索引化に必要',
          },
          {
            '項目': 'デスクトップ版のアカウント',
            '情報源の記載': 'SourceWeftアカウント',
          },
          {
            '項目': 'サンドボックス',
            '情報源の記載': '任意。セルフホストでは初期状態で無効',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源が説明している内容',
        items: [
          '**情報源。** PDF、Webページ、メモ、NotionやGoogle Driveなどの接続。',
          '**引用。** 回答から元の箇所をたどれます。',
          '**スキルとMCP。** スキル集と外部ツールサーバー。',
          '**チーム。** 自前サーバーで役割付きの共有ワークスペース。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年12月17日更新の[プライバシーポリシー](https://sourceweft.com/privacy)はホスト版が対象で、アカウント情報、ワークスペース内容、利用・技術データを挙げ、入力やファイルがモデル、埋め込み、検索、保存の各事業者で処理される場合があるとしています。** 利用計測にはGoogle AnalyticsとUmamiを挙げています。セルフホストではデータは自分のデータベースにありますが、外部モデルやツールには送った内容が届きます。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**回答と引用の品質。** 文書は処理していません。',
          '**ローカルモデルの実用性。** 特定のローカルサーバー向けの手順は見つかりませんでした。',
          '**必要な資源。** メモリやディスクの数値はありません。日本語文書の扱いも未確認です。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: ['**出典をたどりたい研究者や学生。**', '自前で運用できる**管理者のいるチーム**。', 'アカウント不要の署名済みデスクトップアプリを望む人には**不向き**です。'],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Open Notebook](/ja/power-local-llm/open-notebook-review)',
            '対応環境': 'Windows, Mac, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'オープンソースのNotebookLM代替',
          },
          {
            'アプリ': '[SurfSense](/ja/power-local-llm/surfsense-review)',
            '対応環境': 'Windows, Mac, Linux',
            '価格 / ライセンス': '無料 / Apache-2.0',
            '主な違い': 'ネット非接続で使えるとうたうデスクトップ型調査エージェント',
          },
          {
            'アプリ': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '対応環境': 'Mac, Windows, Linux, Web',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'ベクトルDB内蔵の文書チャット',
          },
        ],
        note: '価格、ライセンス、対応環境は各アプリのページで確認してください。いずれもSourceWeftと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無料ですか？',
            a: 'ホスト版にはページ数とクレジットの月間上限がある無料プランがあり、有料プランで増えます。',
          },
          {
            q: 'クラウドなしで使えますか？',
            a: 'セルフホストできます。外に出る内容は設定するモデルとツール次第です。',
          },
          {
            q: 'スマホアプリはありますか？',
            a: 'ダウンロードページではiOSとAndroid版は準備中とされています。',
          },
          {
            q: '既定のモデル提供元は？',
            a: '設定例ではOpenRouterが有効で、自分のキーも使えます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'SourceWeftは引用を重視し、実際にセルフホストできる、開発が活発な新しい作業環境です。リリース候補版のため仕様は変わり得ます。非公開の資料なら自前で運用し、管理できるモデル接続先を選んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[公式サイト: sourceweft.com](https://sourceweft.com/) — 2026年12月25日確認.',
          '[ダウンロードページ: sourceweft.com/download](https://sourceweft.com/download) — 2026年12月25日確認.',
          '[プライバシー情報: sourceweft.com/privacy](https://sourceweft.com/privacy) — 2026年12月25日確認.',
          '[ドキュメント: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — 2026年12月25日確認.',
          '[ドキュメント: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — 2026年12月25日確認.',
          '[ライセンスファイル: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — 2026年12月25日確認.',
          '[リリースページ: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Open Notebook: レビュー](/ja/power-local-llm/open-notebook-review)',
          '[SurfSense: レビュー](/ja/power-local-llm/surfsense-review)',
          '[AnythingLLM: レビュー](/ja/power-local-llm/anythingllm-review)',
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
    title: 'SourceWeft：带引用来源的 AI 工作区',
    seoTitle: 'SourceWeft：带引用来源的 AI 工作区',
    intro: '[SourceWeft](https://sourceweft.com/) 是面向研究与写作的 AI 工作台，回答时引用你的资料，提供托管服务和自托管两种方式。当前版本为 v0.3.0-rc.14（2026年12月16日发布的候选版），2026年12月18日仍有代码更新。本评测依据官网、隐私政策和[代码仓库](https://github.com/SourceWeft/SourceWeft)；PromptQuorum 未安装或测试过它。',
    metaDescription: 'SourceWeft 是带引用来源的 AI 工作区，可用托管服务，也可用 Docker 自行运行，提供桌面应用和网页应用。',
    twitterDescription: 'SourceWeft 是带引用来源的 AI 工作区，可用托管服务，也可用 Docker 自行运行，提供桌面应用和网页应用。',
    audience: '比较 NotebookLM 类工作台、并想知道数据去向和自托管成本的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft 评测',
    targetKeywords: [
      'sourceweft',
      'sourceweft 评测',
      'notebooklm 开源替代',
      '自托管 ai 工作台',
      'sourceweft docker',
      'sourceweft 桌面版',
      '带引用的 ai 研究',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeft 是带来源引用的 AI 工作台，可用托管服务，也可用 Docker 自行运行。** **下载页面称桌面安装包尚未进行代码签名。**',
    quickAnswerTop: {
      zh: {
        question: '桌面版是本地程序吗？',
        answer: '单独来看不是。下载页面称桌面版用 SourceWeft 账户登录，打开与网页版相同的工作区。',
        bullets: ['自托管使用 Docker Compose 部署包。', '托管版有免费档。', '本地模型需要自托管并放行接口地址。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 SourceWeft 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'SourceWeft 是什么？',
        anchor: 'what-is-sourceweft',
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
            text: 'SourceWeft 结合对话、智能体和资料库，回答可追溯到原始文档。',
          },
          {
            type: 'plain-terms',
            text: '添加文件和网页，让它总结或写报告，再对照来源核实每个说法。',
          },
        ],
        items: [
          '维护情况：2026年12月18日仍有代码更新，因此没有停更警告。',
          '成熟度：预览通道的候选版本。',
          '许可：Apache 2.0，单独的 enterprise 目录除外。',
          '客户端：macOS、Windows、Linux 桌面版及网页版。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据官网、隐私政策、仓库和发布记录。PromptQuorum 未注册或运行。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 SourceWeft 之前',
        content: '**先决定使用托管服务还是自己的服务器。**',
        items: [
          '安装包：放行未签名版本前，请核对下载页面的 SHA-256 值。',
          '数据：隐私政策称托管服务会与模型和基础设施服务商一起处理文件和提问。',
          '记忆：自动保存对话中的事实默认开启，可在设置中关闭。',
          '本地模型：[.env 示例](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example)说明私有模型地址须列入 `LLM_ALLOWED_INTERNAL_ORIGINS`。',
          '替代：如果以本地模型为出发点，可看 [Open Notebook](/zh/power-local-llm/open-notebook-review) 或 [AnythingLLM](/zh/power-local-llm/anythingllm-review)。',
        ],
        note: '资料读取于 2026年12月25日；PromptQuorum 未安装或测试过 SourceWeft。',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'SourceWeft 是什么？',
        content: [
          '**SourceWeft 自称是 ChatGPT 和 NotebookLM 的开源替代品。** 由 SourceWeft 组织在 [GitHub](https://github.com/SourceWeft/SourceWeft) 开发。',
          '智能体可把任务拆成检索和写作步骤，生成报告、演示文稿、学习指南和对比表。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**可在官网注册、下载桌面客户端，或部署 Docker 包。**'],
        columns: ['项目', '获取方法'],
        rows: [
          {
            '项目': '桌面版',
            '获取方法': '[下载页面](https://sourceweft.com/zh-CN/download)：macOS 11+、Windows 10+、Ubuntu 22.04 或 Debian 12+',
          },
          {
            '项目': '自托管',
            '获取方法': '[Docker 指南](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            '项目': '官网',
            '获取方法': '[sourceweft.com](https://sourceweft.com/zh-CN)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            '项目': '托管价格',
            '获取方法': '免费档；Pro 每月 9.90 美元；Team 每席位每月 9.90 美元',
          },
        ],
        note: '仓库说明计费是可选的，默认核心版本无积分计费即可运行。',
      },
      requirements: {
        id: 'requirements',
        title: '运行要求',
        itemHeadings: true,
        content: ['**自托管需要 Docker Compose；所读指南没有给出内存要求。**'],
        columns: ['项目', '资料说明'],
        rows: [
          {
            '项目': '服务器',
            '资料说明': 'Docker Engine 或 Desktop（Compose 2.24 以上），Linux、macOS 或 WSL',
          },
          {
            '项目': '模型服务商',
            '资料说明': '对话和资料索引都需要',
          },
          {
            '项目': '桌面版账户',
            '资料说明': 'SourceWeft 账户',
          },
          {
            '项目': '沙箱',
            '资料说明': '可选，自托管时默认关闭',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '资料中描述的功能',
        items: [
          '**资料来源。** PDF、网页、笔记，以及 Notion、Google Drive 等连接器。',
          '**引用。** 回答可追到原文段落。',
          '**Skills 与 MCP。** 技能库和外部工具服务器。',
          '**团队。** 在自有服务器上按角色共享工作区。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**2026年12月17日更新的[隐私政策](https://sourceweft.com/privacy)针对托管服务：列出账户、工作区内容、使用和技术数据，并称提问和文件可能由模型、嵌入、搜索和存储服务商处理。** 其中提到用 Google Analytics 和 Umami 做产品统计。自托管时数据在你自己的数据库里，但外部模型和工具仍会收到你发送的内容。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**回答与引用质量。** 我们未处理文档。',
          '**本地模型实际效果。** 未找到针对具体本地服务器的分步指南。',
          '**资源需求。** 未见内存或磁盘数值；中文资料的处理效果也未核实。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: ['需要可追溯来源的**研究者和学生**。', '有管理员、想自行部署的**团队**。', '想要无需账户、已签名的桌面应用的人**不适合**。'],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '平台', '价格 / 许可', '主要区别'],
        rows: [
          {
            '应用': '[Open Notebook](/zh/power-local-llm/open-notebook-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '开源的 NotebookLM 替代品',
          },
          {
            '应用': '[SurfSense](/zh/power-local-llm/surfsense-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '项目称可离线隔离运行的桌面研究智能体',
          },
          {
            '应用': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '平台': 'Mac, Windows, Linux, Web',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '内置向量库的文档对话',
          },
        ],
        note: '价格、许可和平台请以各应用页面为准；我们未将它们与 SourceWeft 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'SourceWeft 免费吗？',
            a: '托管服务有按月限定页数和积分的免费档，付费方案额度更高。',
          },
          {
            q: '能完全不用云吗？',
            a: '可以自托管；什么内容离开网络取决于你配置的模型和工具。',
          },
          {
            q: '有手机应用吗？',
            a: '下载页面称 iOS 和 Android 应用正在准备中。',
          },
          {
            q: '默认用哪个模型服务商？',
            a: '示例配置默认启用 OpenRouter，也可使用自己的密钥。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'SourceWeft 是一款开发活跃的新工作台，重视引用，并提供真正的自托管路径。它仍是候选版本，功能可能变化。处理私密资料时请自托管并选用你能控制的模型接口，否则上传前先读隐私政策。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[官方网站: sourceweft.com](https://sourceweft.com/) — 2026年12月25日读取.',
          '[下载页面: sourceweft.com/download](https://sourceweft.com/zh-CN/download) — 2026年12月25日读取.',
          '[隐私说明: sourceweft.com/privacy](https://sourceweft.com/privacy) — 2026年12月25日读取.',
          '[文档: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — 2026年12月25日读取.',
          '[文档: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — 2026年12月25日读取.',
          '[许可证文件: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — 2026年12月25日读取.',
          '[发布页面: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — 2026年12月25日读取.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Open Notebook: 评测](/zh/power-local-llm/open-notebook-review)',
          '[SurfSense: 评测](/zh/power-local-llm/surfsense-review)',
          '[AnythingLLM: 评测](/zh/power-local-llm/anythingllm-review)',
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
    title: 'SourceWeft: مساحة عمل ذكية بمصادر موثّقة',
    seoTitle: 'SourceWeft: مساحة عمل ذكية بمصادر موثّقة',
    intro: '[SourceWeft](https://sourceweft.com/) مساحة عمل بالذكاء الاصطناعي للبحث والكتابة تجيب مع الاستشهاد بمصادرك، كخدمة مستضافة أو باستضافة ذاتية. الإصدار الحالي v0.3.0-rc.14، وهو إصدار مرشّح في 16 ديسمبر 2026، مع تغييرات في الشيفرة يوم 18 ديسمبر 2026. تستند المراجعة إلى الموقع الرسمي وسياسة الخصوصية و[المستودع](https://github.com/SourceWeft/SourceWeft)؛ لم يثبّته PromptQuorum ولم يختبره.',
    metaDescription: 'SourceWeft مساحة عمل ذكاء اصطناعي بمصادر موثّقة، تُستخدم كخدمة مستضافة أو تُشغَّل ذاتيًا عبر Docker، مع تطبيق سطح مكتب وتطبيق ويب.',
    twitterDescription: 'SourceWeft مساحة عمل ذكاء اصطناعي بمصادر موثّقة، تُستخدم كخدمة مستضافة أو تُشغَّل ذاتيًا عبر Docker، مع تطبيق سطح مكتب وتطبيق ويب.',
    audience: 'من يقارنون مساحات العمل على غرار NotebookLM ويريدون معرفة وجهة بياناتهم ومتطلبات الاستضافة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft مراجعة',
    targetKeywords: [
      'sourceweft',
      'مراجعة sourceweft',
      'بديل notebooklm مفتوح المصدر',
      'مساحة ذكاء اصطناعي ذاتية الاستضافة',
      'sourceweft docker',
      'تطبيق sourceweft',
      'بحث بالذكاء الاصطناعي مع مصادر',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeft مساحة عمل تستشهد بالمصادر، تستخدمها مستضافة أو تشغّلها بنفسك عبر Docker.** **تقول صفحة التنزيل إن برامج سطح المكتب لم تُوقَّع رقميًا بعد.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تطبيق سطح المكتب برنامج محلي؟',
        answer: 'ليس بمفرده. وفق صفحة التنزيل، يسجّل الدخول بحساب SourceWeft ويفتح مساحات العمل نفسها الموجودة على الويب.',
        bullets: [
          'تعتمد الاستضافة الذاتية على حزمة Docker Compose.',
          'للخدمة المستضافة خطة مجانية.',
          'تحتاج النماذج المحلية إلى استضافة ذاتية وعنوان مسموح به.',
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
        label: 'قبل تثبيت SourceWeft',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو SourceWeft؟',
        anchor: 'what-is-sourceweft',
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
            text: 'يجمع SourceWeft المحادثة والوكلاء ومكتبة مصادر تقود إجاباتها إلى المستندات الأصلية.',
          },
          {
            type: 'plain-terms',
            text: 'تضيف الملفات وصفحات الويب وتطلب ملخصًا أو تقريرًا ثم تتحقق من كل ادعاء في مصدره.',
          },
        ],
        items: [
          'الصيانة: تغيّرت الشيفرة في 18 ديسمبر 2026، لذا لا ينطبق تحذير التوقف.',
          'النضج: إصدار مرشّح على قناة المعاينة.',
          'الترخيص: Apache 2.0 باستثناء مجلد enterprise المنفصل.',
          'العملاء: سطح مكتب لـ macOS وWindows وLinux إضافة إلى الويب.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند المراجعة إلى الموقع وسياسة الخصوصية والمستودع والإصدارات. لم ينشئ PromptQuorum حسابًا ولم يشغّل شيئًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت SourceWeft',
        content: '**قرّر أولًا بين الخدمة المستضافة وخادمك الخاص.**',
        items: [
          'برامج التثبيت: قارن قيمة SHA-256 في صفحة التنزيل قبل السماح بملف غير موقّع.',
          'البيانات: وفق سياسة الخصوصية تعالج الخدمة المستضافة ملفاتك وطلباتك مع مزوّدي النماذج والبنية التحتية.',
          'الذاكرة: الحفظ التلقائي لحقائق من المحادثات مفعّل افتراضيًا ويمكن إيقافه من الإعدادات.',
          'النماذج المحلية: يوضّح [مثال .env](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) أن العناوين الخاصة يجب إدراجها في `LLM_ALLOWED_INTERNAL_ORIGINS`.',
          'البديل: [Open Notebook](/ar/power-local-llm/open-notebook-review) أو [AnythingLLM](/ar/power-local-llm/anythingllm-review) إذا كانت النماذج المحلية نقطة انطلاقك.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum تطبيق SourceWeft ولم يختبره.',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'ما هو SourceWeft؟',
        content: [
          '**يقدّم SourceWeft نفسه بديلًا مفتوح المصدر عن ChatGPT وNotebookLM.** تطوّره منظمة SourceWeft على [GitHub](https://github.com/SourceWeft/SourceWeft).',
          'يقسّم الوكلاء المهمة إلى بحث وكتابة وينتجون تقارير وعروضًا وأدلة دراسة وجداول مقارنة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**يمكنك التسجيل في الموقع أو تنزيل تطبيق سطح المكتب أو نشر حزمة Docker.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'سطح المكتب',
            'طريقة الحصول': '[صفحة التنزيل](https://sourceweft.com/download) لـ macOS 11+ وWindows 10+ وUbuntu 22.04 أو Debian 12+',
          },
          {
            'الخيار': 'استضافة ذاتية',
            'طريقة الحصول': '[دليل Docker](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            'الخيار': 'سعر الخدمة المستضافة',
            'طريقة الحصول': 'خطة مجانية؛ Pro بسعر 9.90 دولار شهريًا؛ Team بسعر 9.90 دولار للمقعد شهريًا',
          },
        ],
        note: 'يذكر المستودع أن الفوترة اختيارية وأن الإصدار الأساسي يعمل دون أرصدة.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تتطلب الاستضافة الذاتية Docker Compose، ولم يذكر الدليل الذي قرأناه حجم الذاكرة.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'الخادم',
            'ما تقوله المصادر': 'Docker Engine أو Desktop مع Compose 2.24 أو أحدث على Linux أو macOS أو WSL',
          },
          {
            'البند': 'مزوّد النماذج',
            'ما تقوله المصادر': 'مطلوب للمحادثة وفهرسة المصادر',
          },
          {
            'البند': 'حساب تطبيق سطح المكتب',
            'ما تقوله المصادر': 'حساب SourceWeft',
          },
          {
            'البند': 'بيئة التنفيذ المعزولة',
            'ما تقوله المصادر': 'اختيارية ومتوقفة افتراضيًا في الاستضافة الذاتية',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما تصفه المصادر',
        items: [
          '**المصادر.** ملفات PDF وصفحات ويب وملاحظات وموصلات مثل Notion وGoogle Drive.',
          '**الاستشهادات.** تقود الإجابات إلى المقطع الأصلي.',
          '**المهارات وMCP.** مكتبة مهارات وخوادم أدوات خارجية.',
          '**الفرق.** مساحات مشتركة بأدوار على خادمك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تغطي [سياسة الخصوصية](https://sourceweft.com/privacy) المحدّثة في 17 ديسمبر 2026 الخدمة المستضافة: تذكر بيانات الحساب والمحتوى والاستخدام والبيانات التقنية، وتقول إن الطلبات والملفات قد يعالجها مزوّدو النماذج والتضمين والبحث والتخزين.** وتذكر Google Analytics وUmami لقياس الاستخدام. في الاستضافة الذاتية تبقى البيانات في قاعدتك، لكن النماذج والأدوات الخارجية تتلقى ما ترسله.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإجابات والاستشهادات.** لم نعالج مستندات.',
          '**النماذج المحلية عمليًا.** لم نجد دليلًا خطوة بخطوة لخادم محلي بعينه.',
          '**الموارد.** لا أرقام للذاكرة أو القرص، ولم نتحقق من التعامل مع العربية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح',
        items: [
          '**الباحثون والطلاب** الذين يحتاجون مصادر قابلة للتتبع.',
          '**الفرق التي لديها مسؤول خوادم** وتريد نشرًا خاصًا.',
          '**لا يناسب** من يريد تطبيقًا موقّعًا يعمل دون حساب.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[Open Notebook](/ar/power-local-llm/open-notebook-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'بديل مفتوح المصدر عن NotebookLM',
          },
          {
            'التطبيق': '[SurfSense](/ar/power-local-llm/surfsense-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'وكيل بحث مكتبي يقدّمه المشروع على أنه يعمل معزولًا عن الشبكة',
          },
          {
            'التطبيق': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'المنصات': 'Mac, Windows, Linux, Web',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'محادثة مع المستندات بقاعدة متجهات مدمجة',
          },
        ],
        note: 'تحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل SourceWeft.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل SourceWeft مجاني؟',
            a: 'للخدمة المستضافة خطة مجانية بحدود شهرية للصفحات والأرصدة، والخطط المدفوعة ترفعها.',
          },
          {
            q: 'هل يعمل دون سحابة؟',
            a: 'يمكنك استضافته؛ وما يغادر شبكتك يتوقف على النماذج والأدوات المضبوطة.',
          },
          {
            q: 'هل هناك تطبيق للهاتف؟',
            a: 'تقول صفحة التنزيل إن تطبيقي iOS وAndroid قيد الإعداد.',
          },
          {
            q: 'ما المزوّد المعدّ مسبقًا؟',
            a: 'يفعّل مثال الإعدادات OpenRouter ويقبل مفاتيحك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'SourceWeft مساحة عمل حديثة يجري تطويرها بنشاط، تركّز على الاستشهاد وتوفّر استضافة ذاتية فعلية. وبما أنه إصدار مرشّح فقد يتغير. للمواد الخاصة استضفه بنفسك واختر نقطة نموذج تتحكم فيها، وإلا فاقرأ سياسة الخصوصية قبل الرفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الموقع الرسمي: sourceweft.com](https://sourceweft.com/) — قُرئ في 25 ديسمبر 2026.',
          '[صفحة التنزيل: sourceweft.com/download](https://sourceweft.com/download) — قُرئ في 25 ديسمبر 2026.',
          '[معلومات الخصوصية: sourceweft.com/privacy](https://sourceweft.com/privacy) — قُرئ في 25 ديسمبر 2026.',
          '[التوثيق: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — قُرئ في 25 ديسمبر 2026.',
          '[التوثيق: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — قُرئ في 25 ديسمبر 2026.',
          '[ملف الترخيص: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — قُرئ في 25 ديسمبر 2026.',
          '[صفحة الإصدارات: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — قُرئ في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Open Notebook: مراجعة](/ar/power-local-llm/open-notebook-review)',
          '[SurfSense: مراجعة](/ar/power-local-llm/surfsense-review)',
          '[AnythingLLM: مراجعة](/ar/power-local-llm/anythingllm-review)',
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
    title: 'SourceWeft: 출처를 밝히는 AI 워크스페이스',
    seoTitle: 'SourceWeft: 출처를 밝히는 AI 워크스페이스',
    intro: '[SourceWeft](https://sourceweft.com/)는 자료를 인용해 답하는 조사·작성용 AI 작업 공간으로, 호스팅 서비스와 자체 호스팅을 제공합니다. 현재 버전은 2026년 12월 16일의 릴리스 후보 v0.3.0-rc.14이며 2026년 12월 18일에도 코드가 바뀌었습니다. 이 리뷰는 공식 사이트, 개인정보 처리방침, [저장소](https://github.com/SourceWeft/SourceWeft)를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'SourceWeft는 출처를 밝히는 AI 워크스페이스로, 호스팅 서비스로 쓰거나 Docker로 직접 운영할 수 있으며 데스크톱·웹 앱을 갖췄습니다.',
    twitterDescription: 'SourceWeft는 출처를 밝히는 AI 워크스페이스로, 호스팅 서비스로 쓰거나 Docker로 직접 운영할 수 있으며 데스크톱·웹 앱을 갖췄습니다.',
    audience: 'NotebookLM형 작업 공간을 비교하며 데이터 흐름과 직접 운영 부담을 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SourceWeft 리뷰',
    targetKeywords: [
      'sourceweft',
      'sourceweft 리뷰',
      'notebooklm 오픈소스 대안',
      '자체 호스팅 ai 작업 공간',
      'sourceweft docker',
      'sourceweft 데스크톱',
      '출처 인용 ai 리서치',
    ],
    current_models_mentioned: ['OpenAI-compatible endpoints', 'OpenRouter'],
    current_hardware_mentioned: ['Docker Compose', 'Mac', 'Windows', 'Linux'],
    leadAnswerBlock: '**SourceWeft는 출처를 인용하는 AI 작업 공간으로, 호스팅 서비스로 쓰거나 Docker로 직접 실행합니다.** **다운로드 페이지에 따르면 데스크톱 설치 파일은 아직 코드 서명이 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: '데스크톱 앱은 로컬 프로그램입니까?',
        answer: '그 자체로는 아닙니다. 다운로드 페이지에 따르면 SourceWeft 계정으로 로그인해 웹과 같은 작업 공간을 엽니다.',
        bullets: [
          '자체 호스팅은 Docker Compose 묶음을 씁니다.',
          '호스팅 서비스에는 무료 요금제가 있습니다.',
          '로컬 모델은 자체 호스팅과 주소 허용이 필요합니다.',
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
        label: 'SourceWeft 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'SourceWeft란 무엇입니까',
        anchor: 'what-is-sourceweft',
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
            text: 'SourceWeft는 채팅, 에이전트, 자료 보관함을 묶어 답변에서 원문으로 돌아갈 수 있게 합니다.',
          },
          {
            type: 'plain-terms',
            text: '파일과 웹 페이지를 넣고 요약이나 보고서를 요청한 뒤 내용을 출처와 대조합니다.',
          },
        ],
        items: [
          '유지 관리: 2026년 12월 18일에 코드가 바뀌어 방치 프로젝트 경고는 없습니다.',
          '성숙도: 미리보기 채널의 릴리스 후보입니다.',
          '라이선스: 별도의 enterprise 폴더를 제외하고 Apache 2.0.',
          '클라이언트: macOS, Windows, Linux 데스크톱과 웹.',
        ],
        callouts: [
          {
            type: 'note',
            text: '사이트, 개인정보 처리방침, 저장소, 릴리스를 근거로 합니다. PromptQuorum은 가입하거나 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SourceWeft 설치 전에 확인할 점',
        content: '**먼저 호스팅 서비스와 자체 서버 중에서 정하십시오.**',
        items: [
          '설치 파일: 서명 없는 빌드를 허용하기 전에 다운로드 페이지의 SHA-256 값을 대조하십시오.',
          '데이터: 처리방침에 따르면 호스팅 서비스는 파일과 입력을 모델·인프라 업체와 함께 처리합니다.',
          '메모리: 대화 속 사실을 자동 저장하는 기능은 기본으로 켜져 있고 설정에서 끌 수 있습니다.',
          '로컬 모델: [.env 예시](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example)는 사설 모델 주소를 `LLM_ALLOWED_INTERNAL_ORIGINS`에 적어야 한다고 설명합니다.',
          '대안: 로컬 모델이 출발점이라면 [Open Notebook](/ko/power-local-llm/open-notebook-review)이나 [AnythingLLM](/ko/power-local-llm/anythingllm-review)을 보십시오.',
        ],
        note: '2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 SourceWeft를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-sourceweft',
        title: 'SourceWeft란 무엇입니까',
        content: [
          '**SourceWeft는 ChatGPT와 NotebookLM의 오픈소스 대안을 표방합니다.** SourceWeft 조직이 [GitHub](https://github.com/SourceWeft/SourceWeft)에서 개발합니다.',
          '에이전트가 작업을 조사와 작성 단계로 나눠 보고서, 발표 자료, 학습 안내, 비교표를 만듭니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**사이트에서 가입하거나 데스크톱 클라이언트를 받거나 Docker 묶음을 배포합니다.**'],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': '데스크톱',
            '받는 방법': '[다운로드 페이지](https://sourceweft.com/download): macOS 11 이상, Windows 10 이상, Ubuntu 22.04 또는 Debian 12 이상',
          },
          {
            '항목': '자체 호스팅',
            '받는 방법': '[Docker 안내](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[sourceweft.com](https://sourceweft.com/)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[sourceweft.com/privacy](https://sourceweft.com/privacy)',
          },
          {
            '항목': '호스팅 요금',
            '받는 방법': '무료 요금제, Pro 월 9.90달러, Team 좌석당 월 9.90달러',
          },
        ],
        note: '저장소에 따르면 결제 기능은 선택이며 기본 빌드는 크레딧 과금 없이 동작합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        itemHeadings: true,
        content: ['**자체 호스팅에는 Docker Compose가 필요하며, 확인한 안내에는 메모리 수치가 없습니다.**'],
        columns: ['항목', '자료의 설명'],
        rows: [
          {
            '항목': '서버',
            '자료의 설명': 'Compose 2.24 이상의 Docker Engine 또는 Desktop, Linux·macOS·WSL',
          },
          {
            '항목': '모델 제공자',
            '자료의 설명': '채팅과 자료 색인에 필요',
          },
          {
            '항목': '데스크톱 앱 계정',
            '자료의 설명': 'SourceWeft 계정',
          },
          {
            '항목': '샌드박스',
            '자료의 설명': '선택 사항이며 자체 호스팅에서는 기본 꺼짐',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '자료에 설명된 기능',
        items: [
          '**자료.** PDF, 웹 페이지, 노트, Notion이나 Google Drive 같은 커넥터.',
          '**인용.** 답변에서 원문 구절을 추적합니다.',
          '**Skills와 MCP.** 스킬 모음과 외부 도구 서버.',
          '**팀.** 자체 서버에서 역할 기반 공유 작업 공간.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**2026년 12월 17일에 갱신된 [개인정보 처리방침](https://sourceweft.com/privacy)은 호스팅 서비스를 다루며 계정, 작업 공간 내용, 사용·기술 정보를 나열하고 입력과 파일이 모델, 임베딩, 검색, 저장 업체에서 처리될 수 있다고 밝힙니다.** 사용 측정에는 Google Analytics와 Umami를 명시합니다. 자체 호스팅이면 데이터는 내 데이터베이스에 있지만 외부 모델과 도구에는 보낸 내용이 전달됩니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**답변과 인용 품질.** 문서를 처리하지 않았습니다.',
          '**로컬 모델의 실제 사용.** 특정 로컬 서버용 단계별 안내는 찾지 못했습니다.',
          '**필요 자원.** 메모리와 디스크 수치가 없으며 한국어 자료 처리도 확인하지 않았습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '출처 추적이 필요한 **연구자와 학생**.',
          '관리자가 있어 직접 배포하려는 **팀**.',
          '계정 없이 쓰는 서명된 데스크톱 앱을 원하면 **맞지 않습니다**.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Open Notebook](/ko/power-local-llm/open-notebook-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '오픈소스 NotebookLM 대안',
          },
          {
            '앱': '[SurfSense](/ko/power-local-llm/surfsense-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '프로젝트가 망 분리 환경용으로 소개하는 데스크톱 연구 에이전트',
          },
          {
            '앱': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '플랫폼': 'Mac, Windows, Linux, Web',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '벡터 저장소를 내장한 문서 채팅',
          },
        ],
        note: '가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오. 어느 것도 SourceWeft와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'SourceWeft는 무료입니까?',
            a: '호스팅 서비스에는 월별 페이지·크레딧 한도가 있는 무료 요금제가 있고 유료 요금제가 한도를 늘립니다.',
          },
          {
            q: '클라우드 없이 쓸 수 있습니까?',
            a: '자체 호스팅이 가능하며, 네트워크를 벗어나는 내용은 설정한 모델과 도구에 달려 있습니다.',
          },
          {
            q: '모바일 앱이 있습니까?',
            a: '다운로드 페이지에 따르면 iOS와 Android 앱은 준비 중입니다.',
          },
          {
            q: '기본 모델 제공자는 무엇입니까?',
            a: '예시 설정은 OpenRouter를 켜 두며 자신의 키도 쓸 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'SourceWeft는 인용에 초점을 두고 실제 자체 호스팅이 가능한, 활발히 개발 중인 새 작업 공간입니다. 릴리스 후보라서 바뀔 수 있습니다. 비공개 자료는 직접 운영하며 통제할 수 있는 모델 엔드포인트를 쓰고, 그렇지 않다면 올리기 전에 처리방침을 읽으십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[공식 웹사이트: sourceweft.com](https://sourceweft.com/) — 2026년 12월 25일 확인.',
          '[다운로드 페이지: sourceweft.com/download](https://sourceweft.com/download) — 2026년 12월 25일 확인.',
          '[개인정보 안내: sourceweft.com/privacy](https://sourceweft.com/privacy) — 2026년 12월 25일 확인.',
          '[문서: Docker installation guide](https://github.com/SourceWeft/SourceWeft/blob/main/docker/README.md) — 2026년 12월 25일 확인.',
          '[문서: docker/.env.example](https://github.com/SourceWeft/SourceWeft/blob/main/docker/.env.example) — 2026년 12월 25일 확인.',
          '[라이선스 파일: LICENSE](https://github.com/SourceWeft/SourceWeft/blob/main/LICENSE) — 2026년 12월 25일 확인.',
          '[릴리스 페이지: v0.3.0-rc.14](https://github.com/SourceWeft/SourceWeft/releases/tag/v0.3.0-rc.14) — 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Open Notebook: 리뷰](/ko/power-local-llm/open-notebook-review)',
          '[SurfSense: 리뷰](/ko/power-local-llm/surfsense-review)',
          '[AnythingLLM: 리뷰](/ko/power-local-llm/anythingllm-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
