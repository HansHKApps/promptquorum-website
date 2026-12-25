// Power Local LLM — FeatureAppPost review: MCPHub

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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHub Smart Routing Needs Postgres and Embeddings',
    seoTitle: 'MCPHub Smart Routing Needs Postgres and Embeddings',
    intro: 'MCPHub is an Apache-2.0, self-hosted gateway and control panel for MCP servers by the developer samanhappy. This review is based on the [project website](https://www.mcphub.app), its documentation, repository and releases, read on 25 December 2026; PromptQuorum has not installed or tested MCPHub.',
    metaDescription: 'MCPHub runs your MCP servers behind one address, but Smart Routing needs PostgreSQL and an embedding service. Local options, security and rivals.',
    twitterDescription: 'MCPHub review: what Smart Routing needs, how to keep embeddings local and what to update and switch off.',
    audience: 'Users of local AI clients who run several MCP servers and want to know the requirements and security history first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCPHub review',
    targetKeywords: [
      'MCPHub review',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub mcp gateway',
      'mcphub ollama openwebui',
      'self-hosted mcp hub',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    originalSource: 'https://www.mcphub.app',
    nugget: {
      angle: 'Smart Routing needs Postgres and embeddings',
      fact: 'Smart Routing needs PostgreSQL with pgvector and an embedding service; the default embedding model is OpenAI text-embedding-3-small, and the base URL can be pointed at another OpenAI-compatible endpoint.',
      sourceUrl: 'https://docs.mcphub.app/features/smart-routing',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**MCPHub collects MCP servers behind stable local endpoints with a web dashboard.** **Its Smart Routing tool search does not work with the basic container alone: it needs PostgreSQL with pgvector and an embedding service.**',
    quickAnswerTop: {
      en: {
        question: 'What does MCPHub Smart Routing need?',
        answer: 'A PostgreSQL database with pgvector and an embedding service. The [documentation](https://docs.mcphub.app/features/smart-routing) uses OpenAI’s text-embedding-3-small by default.',
        bullets: [
          'The [environment variable reference](https://docs.mcphub.app/configuration/environment-variables) lets you set OPENAI_API_BASE_URL to another OpenAI-compatible endpoint and names LocalAI as an example.',
          'The plain gateway runs from one Docker command without this.',
          'Settings are kept in a data folder unless you switch to database mode.',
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
        label: 'Before You Install MCPHub',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is MCPHub?',
        anchor: 'what-is-mcphub',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It and Who Should Not',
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
            text: 'MCPHub is an open source, self-hosted hub that connects AI clients to many MCP servers through one place.',
          },
          {
            type: 'plain-terms',
            text: 'You add your tool servers once, then point your AI client at MCPHub and control which tools it sees.',
          },
        ],
        items: [
          'Current version: 1.4.1, released 21 December 2026; last repository change seen 25 December 2026.',
          'Licence: Apache 2.0 for the community edition.',
          'Clients named by the project include Claude Code, Cursor, Cherry Studio and OpenWebUI.',
          'A paid Enterprise edition is listed at $499 USD one-time.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project\'s own documentation and repository; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install MCPHub',
        content: '**Check these points before you choose it.**',
        items: [
          'Smart Routing: plan for PostgreSQL, pgvector and an [embedding endpoint](https://docs.mcphub.app/features/smart-routing); with the default, tool text goes to OpenAI.',
          'Network: the example environment file says it listens on all interfaces unless MCPHUB_HOST is set.',
          'Updates: the repository lists many [security advisories](https://github.com/samanhappy/mcphub/security/advisories), several rated high; run 1.3.2 or later, or the current release.',
          'Update check: the [privacy policy](https://www.mcphub.app/legal/privacy) says checks that reach the project server are counted with version, language and a hashed IP; DISABLE_UPDATE_CHECK=true turns the check off.',
          'What this page adds: the routing requirements, the local-embedding route and the security points together.',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'What Is MCPHub?',
        content: [
          '**MCPHub describes itself as a self-hosted MCP gateway and control plane.** You connect local or remote servers once and expose all of them, a group or a single server through fixed addresses.',
          'It adds sign-in, scoped keys, per-user credentials, logs, health checks and a browser dashboard.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The project recommends Docker; you can also run it from source with Node.js 22 or later.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            Item: 'Docker',
            Details: 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            Item: 'Dashboard',
            Details: 'http://localhost:3000, user admin',
          },
          {
            Item: 'Client address',
            Details: 'http://localhost:3000/mcp',
          },
          {
            Item: 'Price',
            Details: 'Community edition free; Enterprise $499 USD',
          },
          {
            Item: 'Privacy policy',
            Details: '[Privacy policy](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'If no ADMIN_PASSWORD is set, a random one is printed to the server log on first start.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project documentation and repository; none of it was tested.**',
        ],
        items: [
          'Endpoints for all servers, groups, single servers or Smart Routing.',
          'SSE, Streamable HTTP and stdio transports.',
          'OAuth 2.0, bearer keys, passkeys and visibility rules per server or group.',
          'Code Mode, an option where the model writes a short script that calls tools in a sandbox.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**MCPHub runs on your own machine or server, but the tools and models it connects may not.** Remote MCP servers receive the calls you route to them, and the default embedding service is a cloud API. MCP endpoints require authentication by default, according to the README.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** people who use several MCP servers from more than one client.',
          '**Good fit:** small teams that need shared servers with personal keys.',
          '**Poor fit:** if you use one or two servers in a single client, or cannot keep an internet-facing service updated.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'App',
          'Where it differs',
        ],
        rows: [
          {
            App: '[ToolHive](/power-local-llm/toolhive-review)',
            'Where it differs': 'Runs MCP servers in isolated containers and has a desktop app.',
          },
          {
            App: '[Agentgateway](/power-local-llm/agentgateway-review)',
            'Where it differs': 'A broader gateway that also handles LLM traffic.',
          },
          {
            App: '[LocalMCP](/power-local-llm/localmcp-review)',
            'Where it differs': 'A Mac App Store app that exposes your own Mac data as an MCP server.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against MCPHub.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does MCPHub include a language model?',
            a: 'No. It connects clients to tool servers; you choose the model in your AI client.',
          },
          {
            q: 'Which Docker image should I use?',
            a: 'The default image covers most servers; latest-full adds Rust, Docker and browsers, and the docs warn that privileged mode or the Docker socket gives elevated host access.',
          },
          {
            q: 'What is in the Enterprise edition?',
            a: 'The README lists role-based administration, identity federation, private images and source for one organisation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MCPHub is a practical way to manage many MCP servers in one dashboard, and the basic setup is short. Treat it as a server that holds credentials: keep it updated, restrict who can reach it and decide where embeddings are computed before enabling Smart Routing.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[mcphub.app](https://www.mcphub.app) — project website, read 25 December 2026.',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README, features and Docker steps.',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — database and embedding requirements.',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — embedding and update-check settings.',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — released 21 December 2026.',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — account and update-check data.',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — published advisories and fixed versions.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[ToolHive](/power-local-llm/toolhive-review) — Runs MCP servers in isolated containers and has a desktop app.',
          '[Agentgateway](/power-local-llm/agentgateway-review) — A broader gateway that also handles LLM traffic.',
          '[LocalMCP](/power-local-llm/localmcp-review) — A Mac App Store app that exposes your own Mac data as an MCP server.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'MCPHub Smart Routing Needs Postgres and Embeddings',
      description: 'MCPHub runs your MCP servers behind one address, but Smart Routing needs PostgreSQL and an embedding service. Local options, security and rivals.',
      url: 'https://www.promptquorum.com/power-local-llm/mcphub-review',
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
        audienceType: 'Developers who connect local AI clients to several MCP servers',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'MCPHub',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Docker',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mcphub-review',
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
          name: 'MCPHub Review',
          item: 'https://www.promptquorum.com/power-local-llm/mcphub-review',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHub: Smart Routing braucht Postgres und Embeddings',
    seoTitle: 'MCPHub: Smart Routing braucht Postgres und Embeddings',
    intro: 'MCPHub ist ein selbst gehostetes Gateway unter Apache 2.0 mit Verwaltungsoberfläche für MCP-Server, vom Entwickler samanhappy. Diese Rezension stützt sich auf die [Projektwebsite](https://www.mcphub.app), Dokumentation, Repository und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat MCPHub weder installiert noch getestet.',
    metaDescription: 'MCPHub bündelt Ihre MCP-Server unter einer Adresse, doch Smart Routing braucht PostgreSQL und einen Embedding-Dienst. Lokaler Weg, Sicherheit, Rivalen.',
    twitterDescription: 'MCPHub-Rezension: was Smart Routing braucht, wie Embeddings lokal bleiben und was zu aktualisieren ist.',
    audience: 'Nutzer lokaler KI-Clients mit mehreren MCP-Servern, die Anforderungen und Sicherheitshistorie vorab kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCPHub Test',
    targetKeywords: [
      'MCPHub Test',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub mcp gateway',
      'mcphub openwebui',
      'mcp hub selbst hosten',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**MCPHub versammelt MCP-Server hinter festen lokalen Endpunkten mit Web-Dashboard.** **Die Werkzeugsuche Smart Routing läuft nicht mit dem Basis-Container allein: Sie braucht PostgreSQL mit pgvector und einen Embedding-Dienst.**',
    quickAnswerTop: {
      de: {
        question: 'Was braucht Smart Routing in MCPHub?',
        answer: 'Eine PostgreSQL-Datenbank mit pgvector und einen Embedding-Dienst. Die [Dokumentation](https://docs.mcphub.app/features/smart-routing) nutzt standardmäßig text-embedding-3-small von OpenAI.',
        bullets: [
          'Die [Umgebungsvariablen](https://docs.mcphub.app/configuration/environment-variables) erlauben mit OPENAI_API_BASE_URL einen anderen OpenAI-kompatiblen Endpunkt und nennen LocalAI als Beispiel.',
          'Das reine Gateway startet ohne all das mit einem Docker-Befehl.',
          'Einstellungen liegen in einem Datenordner, sofern Sie nicht den Datenbankmodus nutzen.',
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
        label: 'Bevor Sie MCPHub installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist MCPHub?',
        anchor: 'what-is-mcphub',
      },
      {
        label: 'Bezug und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es passt und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'MCPHub ist ein selbst gehosteter Open-Source-Hub, der KI-Clients über eine Stelle mit vielen MCP-Servern verbindet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie tragen Ihre Tool-Server einmal ein, richten den KI-Client auf MCPHub und steuern, welche Tools er sieht.',
          },
        ],
        items: [
          'Aktuelle Version: 1.4.1 vom 21. Dezember 2026; letzte gesehene Repository-Änderung am 25. Dezember 2026.',
          'Lizenz: Apache 2.0 für die Community-Ausgabe.',
          'Vom Projekt genannte Clients sind unter anderem Claude Code, Cursor, Cherry Studio und OpenWebUI.',
          'Eine kostenpflichtige Enterprise-Ausgabe wird mit einmalig $499 (USD) angegeben. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Dokumentation und Repository des Projekts; PromptQuorum hat nicht selbst getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie MCPHub installieren',
        content: '**Prüfen Sie diese Punkte vor der Wahl.**',
        items: [
          'Smart Routing: Planen Sie PostgreSQL, pgvector und einen [Embedding-Endpunkt](https://docs.mcphub.app/features/smart-routing) ein; beim Standard gehen Tool-Texte an OpenAI.',
          'Netzwerk: Laut Beispiel-Umgebungsdatei lauscht der Dienst auf allen Schnittstellen, sofern MCPHUB_HOST nicht gesetzt ist.',
          'Updates: Das Repository führt viele [Sicherheitshinweise](https://github.com/samanhappy/mcphub/security/advisories), mehrere mit Stufe hoch; nutzen Sie 1.3.2 oder neuer, besser die aktuelle Version.',
          'Update-Prüfung: Laut [Datenschutzerklärung](https://www.mcphub.app/legal/privacy) werden Prüfungen, die den Projektserver erreichen, mit Version, Sprache und gehashter IP gezählt; DISABLE_UPDATE_CHECK=true schaltet sie ab.',
          'Was diese Seite ergänzt: Routing-Anforderungen, lokaler Embedding-Weg und Sicherheitspunkte gebündelt.',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'Was ist MCPHub?',
        content: [
          '**MCPHub beschreibt sich als selbst gehostetes MCP-Gateway und Steuerebene.** Sie binden lokale oder entfernte Server einmal an und stellen alle, eine Gruppe oder einen einzelnen Server unter festen Adressen bereit.',
          'Dazu kommen Anmeldung, begrenzte Schlüssel, persönliche Zugangsdaten, Protokolle, Zustandsprüfungen und ein Browser-Dashboard.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Das Projekt empfiehlt Docker; alternativ läuft es aus dem Quellcode mit Node.js 22 oder neuer.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            Punkt: 'Docker',
            Angaben: 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            Punkt: 'Dashboard',
            Angaben: 'http://localhost:3000, Benutzer admin',
          },
          {
            Punkt: 'Client-Adresse',
            Angaben: 'http://localhost:3000/mcp',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Community kostenlos; Enterprise $499 USD',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[Datenschutzerklärung](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'Ist kein ADMIN_PASSWORD gesetzt, wird beim ersten Start ein zufälliges im Server-Log ausgegeben.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus Projektdokumentation und Repository; nichts davon wurde getestet.**',
        ],
        items: [
          'Endpunkte für alle Server, Gruppen, einzelne Server oder Smart Routing.',
          'Transporte SSE, Streamable HTTP und stdio.',
          'OAuth 2.0, Bearer-Schlüssel, Passkeys und Sichtbarkeitsregeln je Server oder Gruppe.',
          'Code Mode: optional schreibt das Modell ein kurzes Skript, das Tools in einer Sandbox aufruft.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**MCPHub läuft auf Ihrem Rechner oder Server, die angebundenen Tools und Modelle müssen das nicht.** Entfernte MCP-Server erhalten die weitergeleiteten Aufrufe, und der Standard-Embedding-Dienst ist eine Cloud-API. Laut README verlangen die MCP-Endpunkte standardmäßig eine Authentifizierung.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für alle, die mehrere MCP-Server aus mehr als einem Client nutzen.',
          '**Passt gut:** für kleine Teams mit geteilten Servern und persönlichen Schlüsseln.',
          '**Passt schlecht:** bei ein oder zwei Servern in einem Client, oder wenn ein erreichbarer Dienst nicht aktuell gehalten werden kann.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: [
          'App',
          'Unterschied',
        ],
        rows: [
          {
            App: '[ToolHive](/de/power-local-llm/toolhive-review)',
            Unterschied: 'Führt MCP-Server in isolierten Containern aus und hat eine Desktop-App.',
          },
          {
            App: '[Agentgateway](/de/power-local-llm/agentgateway-review)',
            Unterschied: 'Ein breiteres Gateway, das auch LLM-Verkehr abwickelt.',
          },
          {
            App: '[LocalMCP](/de/power-local-llm/localmcp-review)',
            Unterschied: 'Eine Mac-App-Store-App, die eigene Mac-Daten als MCP-Server bereitstellt.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen MCPHub getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Bringt MCPHub ein Sprachmodell mit?',
            a: 'Nein. Es verbindet Clients mit Tool-Servern; das Modell wählen Sie im KI-Client.',
          },
          {
            q: 'Welches Docker-Image soll ich nehmen?',
            a: 'Das Standard-Image deckt die meisten Server ab; latest-full ergänzt Rust, Docker und Browser, und laut Doku geben privilegierter Modus oder Docker-Socket erhöhte Rechte auf dem Host.',
          },
          {
            q: 'Was enthält die Enterprise-Ausgabe?',
            a: 'Die README nennt rollenbasierte Verwaltung, Identitätsföderation, private Images und Quellcode für eine Organisation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'MCPHub ist ein praktischer Weg, viele MCP-Server in einem Dashboard zu verwalten, und die Grundinstallation ist kurz. Behandeln Sie es als Server mit Zugangsdaten: aktuell halten, Zugriff einschränken und vor Smart Routing festlegen, wo Embeddings berechnet werden.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[mcphub.app](https://www.mcphub.app) — Projektwebsite, gelesen am 25. Dezember 2026.',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README, Funktionen und Docker-Schritte.',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — Datenbank- und Embedding-Anforderungen.',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — Einstellungen für Embeddings und Update-Prüfung.',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — veröffentlicht am 21. Dezember 2026.',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — Konto- und Update-Daten.',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — veröffentlichte Hinweise und behobene Versionen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[ToolHive](/de/power-local-llm/toolhive-review) — Führt MCP-Server in isolierten Containern aus und hat eine Desktop-App.',
          '[Agentgateway](/de/power-local-llm/agentgateway-review) — Ein breiteres Gateway, das auch LLM-Verkehr abwickelt.',
          '[LocalMCP](/de/power-local-llm/localmcp-review) — Eine Mac-App-Store-App, die eigene Mac-Daten als MCP-Server bereitstellt.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHub : Smart Routing exige Postgres et embeddings',
    seoTitle: 'MCPHub : Smart Routing exige Postgres et embeddings',
    intro: 'MCPHub est une passerelle auto-hébergée sous Apache 2.0 avec console de gestion pour serveurs MCP, développée par samanhappy. Cet avis repose sur le [site du projet](https://www.mcphub.app), sa documentation, son dépôt et ses versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé MCPHub.',
    metaDescription: 'MCPHub réunit vos serveurs MCP à une seule adresse, mais Smart Routing exige PostgreSQL et un service d’embeddings. Voie locale, sécurité, alternatives.',
    twitterDescription: 'Avis MCPHub : ce qu’exige Smart Routing, comment garder les embeddings en local et quoi mettre à jour.',
    audience: 'Utilisateurs de clients d’IA locale avec plusieurs serveurs MCP qui veulent connaître d’abord les prérequis et l’historique de sécurité.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis mcphub',
    targetKeywords: [
      'avis mcphub',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub passerelle mcp',
      'mcphub openwebui',
      'hub mcp auto-hébergé',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**MCPHub rassemble des serveurs MCP derrière des adresses locales stables, avec un tableau de bord web.** **Sa recherche d’outils Smart Routing ne fonctionne pas avec le seul conteneur de base : il faut PostgreSQL avec pgvector et un service d’embeddings.**',
    quickAnswerTop: {
      fr: {
        question: 'Qu’exige Smart Routing dans MCPHub ?',
        answer: 'Une base PostgreSQL avec pgvector et un service d’embeddings. La [documentation](https://docs.mcphub.app/features/smart-routing) utilise par défaut text-embedding-3-small d’OpenAI.',
        bullets: [
          'La [référence des variables](https://docs.mcphub.app/configuration/environment-variables) permet de définir OPENAI_API_BASE_URL vers un autre point compatible OpenAI et cite LocalAI en exemple.',
          'La passerelle seule démarre sans cela avec une commande Docker.',
          'Les réglages sont conservés dans un dossier de données, sauf en mode base de données.',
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
        label: 'Avant d’installer MCPHub',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que MCPHub ?',
        anchor: 'what-is-mcphub',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui non',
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
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCPHub est un hub open source auto-hébergé qui relie des clients IA à de nombreux serveurs MCP depuis un seul endroit.',
          },
          {
            type: 'plain-terms',
            text: 'Vous ajoutez vos serveurs d’outils une fois, dirigez votre client IA vers MCPHub et choisissez les outils visibles.',
          },
        ],
        items: [
          'Version actuelle : 1.4.1, publiée le 21 décembre 2026 ; dernier changement vu le 25 décembre 2026.',
          'Licence : Apache 2.0 pour l’édition communautaire.',
          'Les clients cités par le projet incluent Claude Code, Cursor, Cherry Studio et OpenWebUI.',
          'Une édition Enterprise payante est affichée à $499 (USD) en une fois. Prix en dollars US ; les prix en France peuvent varier.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basé sur la documentation et le dépôt du projet ; PromptQuorum n’a pas réalisé de test.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer MCPHub',
        content: '**Vérifiez ces points avant de le choisir.**',
        items: [
          'Smart Routing : prévoyez PostgreSQL, pgvector et un [point d’accès d’embeddings](https://docs.mcphub.app/features/smart-routing) ; par défaut, le texte des outils part chez OpenAI.',
          'Réseau : le fichier d’environnement d’exemple indique une écoute sur toutes les interfaces tant que MCPHUB_HOST n’est pas défini.',
          'Mises à jour : le dépôt recense de nombreux [avis de sécurité](https://github.com/samanhappy/mcphub/security/advisories), dont plusieurs élevés ; utilisez la 1.3.2 ou plus récente.',
          'Vérification de mise à jour : la [politique de confidentialité](https://www.mcphub.app/legal/privacy) dit compter les requêtes atteignant le serveur du projet avec version, langue et IP hachée ; DISABLE_UPDATE_CHECK=true la désactive.',
          'Ce que cette page ajoute : prérequis du routage, voie d’embeddings locale et points de sécurité réunis.',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'Qu’est-ce que MCPHub ?',
        content: [
          '**MCPHub se présente comme une passerelle MCP auto-hébergée et un plan de contrôle.** Vous connectez une fois des serveurs locaux ou distants et exposez tout, un groupe ou un seul serveur à des adresses fixes.',
          'S’ajoutent connexion, clés limitées, identifiants par utilisateur, journaux, contrôles d’état et tableau de bord.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Le projet recommande Docker ; il peut aussi tourner depuis les sources avec Node.js 22 ou plus.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            'Élément': 'Docker',
            'Détails': 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            'Élément': 'Tableau de bord',
            'Détails': 'http://localhost:3000, utilisateur admin',
          },
          {
            'Élément': 'Adresse client',
            'Détails': 'http://localhost:3000/mcp',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Communauté gratuite ; Enterprise $499 USD',
          },
          {
            'Élément': 'Politique de confidentialité',
            'Détails': '[Politique de confidentialité](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'Sans ADMIN_PASSWORD, un mot de passe aléatoire s’affiche dans le journal au premier démarrage.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Ce qui suit vient de la documentation et du dépôt du projet ; rien n’a été testé.**',
        ],
        items: [
          'Adresses pour tous les serveurs, des groupes, un seul serveur ou Smart Routing.',
          'Transports SSE, Streamable HTTP et stdio.',
          'OAuth 2.0, clés bearer, passkeys et règles de visibilité par serveur ou groupe.',
          'Code Mode : option où le modèle écrit un court script qui appelle des outils dans un bac à sable.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**MCPHub tourne sur votre machine ou serveur, mais pas forcément les outils et modèles connectés.** Les serveurs MCP distants reçoivent les appels transmis, et le service d’embeddings par défaut est une API cloud. Selon le README, les points d’accès MCP exigent une authentification par défaut.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** à qui utilise plusieurs serveurs MCP depuis plusieurs clients.',
          '**Adapté :** aux petites équipes partageant des serveurs avec des clés personnelles.',
          '**Peu adapté :** avec un ou deux serveurs dans un seul client, ou si le service exposé ne peut être tenu à jour.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'App',
          'Ce qui change',
        ],
        rows: [
          {
            App: '[ToolHive](/fr/power-local-llm/toolhive-review)',
            'Ce qui change': 'Exécute les serveurs MCP dans des conteneurs isolés et propose une application de bureau.',
          },
          {
            App: '[Agentgateway](/fr/power-local-llm/agentgateway-review)',
            'Ce qui change': 'Une passerelle plus large qui gère aussi le trafic LLM.',
          },
          {
            App: '[LocalMCP](/fr/power-local-llm/localmcp-review)',
            'Ce qui change': 'Une app Mac App Store qui expose vos données Mac comme serveur MCP.',
          },
        ],
        note: 'Les fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à MCPHub.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'MCPHub inclut-il un modèle de langage ?',
            a: 'Non. Il relie les clients aux serveurs d’outils ; le modèle se choisit dans le client.',
          },
          {
            q: 'Quelle image Docker choisir ?',
            a: 'L’image par défaut couvre la plupart des serveurs ; latest-full ajoute Rust, Docker et des navigateurs, et la doc avertit que le mode privilégié ou le socket Docker donnent des droits élevés sur l’hôte.',
          },
          {
            q: 'Que contient l’édition Enterprise ?',
            a: 'Le README cite l’administration par rôles, la fédération d’identité, des images privées et le code pour une organisation.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MCPHub est un moyen pratique de gérer de nombreux serveurs MCP dans un tableau de bord, avec une installation de base courte. Traitez-le comme un serveur détenant des identifiants : mettez-le à jour, limitez l’accès et décidez où calculer les embeddings avant d’activer Smart Routing.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[mcphub.app](https://www.mcphub.app) — site du projet, lu le 25 décembre 2026.',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README, fonctions et étapes Docker.',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — exigences de base de données et d’embeddings.',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — réglages des embeddings et de la vérification.',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — publiée le 21 décembre 2026.',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — données de compte et de vérification.',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — avis publiés et versions corrigées.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[ToolHive](/fr/power-local-llm/toolhive-review) — Exécute les serveurs MCP dans des conteneurs isolés et propose une application de bureau.',
          '[Agentgateway](/fr/power-local-llm/agentgateway-review) — Une passerelle plus large qui gère aussi le trafic LLM.',
          '[LocalMCP](/fr/power-local-llm/localmcp-review) — Une app Mac App Store qui expose vos données Mac comme serveur MCP.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHub: Smart Routing exige Postgres y embeddings',
    seoTitle: 'MCPHub: Smart Routing exige Postgres y embeddings',
    intro: 'MCPHub es una pasarela autoalojada con licencia Apache 2.0 y panel de control para servidores MCP, del desarrollador samanhappy. Este análisis se basa en la [web del proyecto](https://www.mcphub.app), su documentación, repositorio y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MCPHub.',
    metaDescription: 'MCPHub reúne tus servidores MCP en una sola dirección, pero Smart Routing exige PostgreSQL y un servicio de embeddings. Opción local, seguridad y rivales.',
    twitterDescription: 'Análisis de MCPHub: qué exige Smart Routing, cómo dejar los embeddings en local y qué actualizar.',
    audience: 'Usuarios de clientes de IA local con varios servidores MCP que quieren conocer antes los requisitos y el historial de seguridad.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mcphub análisis',
    targetKeywords: [
      'mcphub análisis',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub mcp gateway',
      'mcphub openwebui',
      'hub mcp autoalojado',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**MCPHub agrupa servidores MCP tras direcciones locales fijas con un panel web.** **Su búsqueda de herramientas Smart Routing no funciona solo con el contenedor básico: necesita PostgreSQL con pgvector y un servicio de embeddings.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesita Smart Routing en MCPHub?',
        answer: 'Una base PostgreSQL con pgvector y un servicio de embeddings. La [documentación](https://docs.mcphub.app/features/smart-routing) usa por defecto text-embedding-3-small de OpenAI.',
        bullets: [
          'La [referencia de variables](https://docs.mcphub.app/configuration/environment-variables) permite apuntar OPENAI_API_BASE_URL a otro endpoint compatible con OpenAI y cita LocalAI como ejemplo.',
          'La pasarela básica arranca sin eso con un comando de Docker.',
          'La configuración se guarda en una carpeta de datos salvo que uses el modo base de datos.',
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
        label: 'Antes de instalar MCPHub',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es MCPHub?',
        anchor: 'what-is-mcphub',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es y para quién no',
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
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MCPHub es un hub de código abierto y autoalojado que conecta clientes de IA con muchos servidores MCP desde un solo lugar.',
          },
          {
            type: 'plain-terms',
            text: 'Añades tus servidores de herramientas una vez, apuntas tu cliente de IA a MCPHub y decides qué herramientas ve.',
          },
        ],
        items: [
          'Versión actual: 1.4.1, del 21 de diciembre de 2026; último cambio visto el 25 de diciembre de 2026.',
          'Licencia: Apache 2.0 en la edición comunitaria.',
          'Entre los clientes que cita el proyecto están Claude Code, Cursor, Cherry Studio y OpenWebUI.',
          'Hay una edición Enterprise de pago anunciada a $499 (USD) en un solo pago. Los precios en tu país pueden variar según impuestos locales.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación y el repositorio del proyecto; PromptQuorum no lo ha probado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar MCPHub',
        content: '**Revisa estos puntos antes de elegirlo.**',
        items: [
          'Smart Routing: cuenta con PostgreSQL, pgvector y un [endpoint de embeddings](https://docs.mcphub.app/features/smart-routing); por defecto, el texto de las herramientas va a OpenAI.',
          'Red: el archivo de entorno de ejemplo indica que escucha en todas las interfaces si no se define MCPHUB_HOST.',
          'Actualizaciones: el repositorio lista muchos [avisos de seguridad](https://github.com/samanhappy/mcphub/security/advisories), varios de gravedad alta; usa la 1.3.2 o posterior.',
          'Comprobación de versiones: la [política de privacidad](https://www.mcphub.app/legal/privacy) dice que las consultas que llegan al servidor del proyecto se cuentan con versión, idioma e IP cifrada con hash; DISABLE_UPDATE_CHECK=true la desactiva.',
          'Qué añade esta página: requisitos del enrutado, vía local de embeddings y puntos de seguridad juntos.',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: '¿Qué es MCPHub?',
        content: [
          '**MCPHub se describe como pasarela MCP autoalojada y plano de control.** Conectas una vez servidores locales o remotos y expones todos, un grupo o uno solo en direcciones fijas.',
          'Añade inicio de sesión, claves limitadas, credenciales por usuario, registros, comprobaciones de estado y panel en el navegador.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**El proyecto recomienda Docker; también puede ejecutarse desde el código con Node.js 22 o posterior.**',
        ],
        columns: [
          'Elemento',
          'Detalle',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalle: '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            Elemento: 'Docker',
            Detalle: 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            Elemento: 'Panel',
            Detalle: 'http://localhost:3000, usuario admin',
          },
          {
            Elemento: 'Dirección del cliente',
            Detalle: 'http://localhost:3000/mcp',
          },
          {
            Elemento: 'Precio',
            Detalle: 'Comunidad gratis; Enterprise $499 USD',
          },
          {
            Elemento: 'Política de privacidad',
            Detalle: '[Política de privacidad](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'Si no se define ADMIN_PASSWORD, en el primer arranque se escribe una aleatoria en el registro.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente procede de la documentación y el repositorio del proyecto; nada se ha probado.**',
        ],
        items: [
          'Direcciones para todos los servidores, grupos, uno solo o Smart Routing.',
          'Transportes SSE, Streamable HTTP y stdio.',
          'OAuth 2.0, claves bearer, passkeys y reglas de visibilidad por servidor o grupo.',
          'Code Mode: opción en la que el modelo escribe un script corto que llama a herramientas en un entorno aislado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**MCPHub corre en tu equipo o servidor, pero las herramientas y modelos conectados pueden no hacerlo.** Los servidores MCP remotos reciben las llamadas enviadas y el servicio de embeddings por defecto es una API en la nube. Según el README, los endpoints MCP exigen autenticación por defecto.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** quien usa varios servidores MCP desde más de un cliente.',
          '**Encaja:** equipos pequeños con servidores compartidos y claves personales.',
          '**No encaja:** si usas uno o dos servidores en un solo cliente, o no puedes mantener actualizado un servicio expuesto.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'App',
          'En qué se diferencia',
        ],
        rows: [
          {
            App: '[ToolHive](/es/power-local-llm/toolhive-review)',
            'En qué se diferencia': 'Ejecuta servidores MCP en contenedores aislados y tiene aplicación de escritorio.',
          },
          {
            App: '[Agentgateway](/es/power-local-llm/agentgateway-review)',
            'En qué se diferencia': 'Una pasarela más amplia que también gestiona tráfico LLM.',
          },
          {
            App: '[LocalMCP](/es/power-local-llm/localmcp-review)',
            'En qué se diferencia': 'Una app del Mac App Store que expone tus datos del Mac como servidor MCP.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a MCPHub.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿MCPHub incluye un modelo de lenguaje?',
            a: 'No. Conecta clientes con servidores de herramientas; el modelo lo eliges en tu cliente.',
          },
          {
            q: '¿Qué imagen de Docker uso?',
            a: 'La imagen por defecto cubre la mayoría; latest-full añade Rust, Docker y navegadores, y la documentación advierte que el modo privilegiado o el socket de Docker dan permisos elevados en el host.',
          },
          {
            q: '¿Qué incluye la edición Enterprise?',
            a: 'El README cita administración por roles, federación de identidad, imágenes privadas y código para una organización.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'MCPHub es una forma práctica de gestionar muchos servidores MCP en un panel, con una instalación básica corta. Trátalo como un servidor que guarda credenciales: mantenlo al día, limita quién llega y decide dónde se calculan los embeddings antes de activar Smart Routing.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[mcphub.app](https://www.mcphub.app) — web del proyecto, leída el 25 de diciembre de 2026.',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README, funciones y pasos de Docker.',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — requisitos de base de datos y embeddings.',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — ajustes de embeddings y comprobación.',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — publicada el 21 de diciembre de 2026.',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — datos de cuenta y de comprobación.',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — avisos publicados y versiones corregidas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[ToolHive](/es/power-local-llm/toolhive-review) — Ejecuta servidores MCP en contenedores aislados y tiene aplicación de escritorio.',
          '[Agentgateway](/es/power-local-llm/agentgateway-review) — Una pasarela más amplia que también gestiona tráfico LLM.',
          '[LocalMCP](/es/power-local-llm/localmcp-review) — Una app del Mac App Store que expone tus datos del Mac como servidor MCP.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHub: o Smart Routing exige Postgres e embeddings',
    seoTitle: 'MCPHub: o Smart Routing exige Postgres e embeddings',
    intro: 'O MCPHub é um gateway auto-hospedado com licença Apache 2.0 e painel de controle para servidores MCP, do desenvolvedor samanhappy. Esta análise se baseia no [site do projeto](https://www.mcphub.app), na documentação, no repositório e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o MCPHub.',
    metaDescription: 'O MCPHub reúne seus servidores MCP em um só endereço, mas o Smart Routing exige PostgreSQL e um serviço de embeddings. Opção local, segurança, rivais.',
    twitterDescription: 'Análise do MCPHub: o que o Smart Routing exige, como manter os embeddings locais e o que atualizar.',
    audience: 'Usuários de clientes de IA local com vários servidores MCP que querem saber antes os requisitos e o histórico de segurança.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'mcphub análise',
    targetKeywords: [
      'mcphub análise',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub mcp gateway',
      'mcphub openwebui',
      'hub mcp auto-hospedado',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**O MCPHub agrupa servidores MCP em endereços locais fixos, com painel web.** **A busca de ferramentas Smart Routing não funciona só com o contêiner básico: ela precisa de PostgreSQL com pgvector e de um serviço de embeddings.**',
    quickAnswerTop: {
      pt: {
        question: 'O que o Smart Routing do MCPHub precisa?',
        answer: 'Um banco PostgreSQL com pgvector e um serviço de embeddings. A [documentação](https://docs.mcphub.app/features/smart-routing) usa por padrão o text-embedding-3-small da OpenAI.',
        bullets: [
          'A [referência de variáveis](https://docs.mcphub.app/configuration/environment-variables) permite apontar OPENAI_API_BASE_URL para outro endpoint compatível com OpenAI e cita o LocalAI como exemplo.',
          'O gateway básico sobe sem isso com um comando Docker.',
          'As configurações ficam numa pasta de dados, a menos que se use o modo de banco de dados.',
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
        label: 'Antes de instalar o MCPHub',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o MCPHub?',
        anchor: 'what-is-mcphub',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não serve',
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
            text: 'O MCPHub é um hub de código aberto e auto-hospedado que liga clientes de IA a muitos servidores MCP em um só lugar.',
          },
          {
            type: 'plain-terms',
            text: 'Você cadastra os servidores de ferramentas uma vez, aponta o cliente de IA para o MCPHub e controla o que ele vê.',
          },
        ],
        items: [
          'Versão atual: 1.4.1, de 21 de dezembro de 2026; última mudança vista em 25 de dezembro de 2026.',
          'Licença: Apache 2.0 na edição comunitária.',
          'Entre os clientes citados pelo projeto estão Claude Code, Cursor, Cherry Studio e OpenWebUI.',
          'Há uma edição Enterprise paga anunciada a $499 (USD) em pagamento único. Os preços no Brasil podem variar bastante devido a impostos de importação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado na documentação e no repositório do projeto; a PromptQuorum não fez testes.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o MCPHub',
        content: '**Confira estes pontos antes de escolher.**',
        items: [
          'Smart Routing: conte com PostgreSQL, pgvector e um [endpoint de embeddings](https://docs.mcphub.app/features/smart-routing); no padrão, o texto das ferramentas vai para a OpenAI.',
          'Rede: o arquivo de ambiente de exemplo diz que ele escuta em todas as interfaces se MCPHUB_HOST não for definido.',
          'Atualizações: o repositório lista muitos [avisos de segurança](https://github.com/samanhappy/mcphub/security/advisories), vários de gravidade alta; use a 1.3.2 ou mais nova.',
          'Verificação de versão: a [política de privacidade](https://www.mcphub.app/legal/privacy) diz que as consultas que chegam ao servidor do projeto são contadas com versão, idioma e IP em hash; DISABLE_UPDATE_CHECK=true desliga.',
          'O que esta página acrescenta: requisitos do roteamento, caminho local de embeddings e pontos de segurança juntos.',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'O que é o MCPHub?',
        content: [
          '**O MCPHub se descreve como gateway MCP auto-hospedado e plano de controle.** Você conecta uma vez servidores locais ou remotos e expõe todos, um grupo ou um só em endereços fixos.',
          'Há login, chaves restritas, credenciais por usuário, logs, verificações de saúde e painel no navegador.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O projeto recomenda Docker; também dá para rodar do código-fonte com Node.js 22 ou mais novo.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            Item: 'Docker',
            Detalhes: 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            Item: 'Painel',
            Detalhes: 'http://localhost:3000, usuário admin',
          },
          {
            Item: 'Endereço do cliente',
            Detalhes: 'http://localhost:3000/mcp',
          },
          {
            Item: 'Preço',
            Detalhes: 'Comunidade grátis; Enterprise $499 USD',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[Política de privacidade](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'Se ADMIN_PASSWORD não for definido, uma senha aleatória aparece no log no primeiro início.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem da documentação e do repositório do projeto; nada foi testado.**',
        ],
        items: [
          'Endereços para todos os servidores, grupos, um só ou Smart Routing.',
          'Transportes SSE, Streamable HTTP e stdio.',
          'OAuth 2.0, chaves bearer, passkeys e regras de visibilidade por servidor ou grupo.',
          'Code Mode: opção em que o modelo escreve um script curto que chama ferramentas em sandbox.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**O MCPHub roda na sua máquina ou servidor, mas as ferramentas e modelos conectados talvez não.** Servidores MCP remotos recebem as chamadas enviadas, e o serviço de embeddings padrão é uma API em nuvem. Segundo o README, os endpoints MCP exigem autenticação por padrão.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** quem usa vários servidores MCP em mais de um cliente.',
          '**Serve bem:** equipes pequenas com servidores compartilhados e chaves pessoais.',
          '**Serve mal:** com um ou dois servidores em um único cliente, ou sem como manter atualizado um serviço exposto.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'App',
          'Em que difere',
        ],
        rows: [
          {
            App: '[ToolHive](/pt/power-local-llm/toolhive-review)',
            'Em que difere': 'Executa servidores MCP em contêineres isolados e tem app de desktop.',
          },
          {
            App: '[Agentgateway](/pt/power-local-llm/agentgateway-review)',
            'Em que difere': 'Um gateway mais amplo que também trata o tráfego de LLM.',
          },
          {
            App: '[LocalMCP](/pt/power-local-llm/localmcp-review)',
            'Em que difere': 'Um app da Mac App Store que expõe seus dados do Mac como servidor MCP.',
          },
        ],
        note: 'Recursos e licenças mudam; confira cada projeto. Nenhum foi testado em comparação com o MCPHub.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O MCPHub inclui um modelo de linguagem?',
            a: 'Não. Ele liga clientes a servidores de ferramentas; o modelo é escolhido no seu cliente.',
          },
          {
            q: 'Qual imagem Docker usar?',
            a: 'A imagem padrão cobre a maioria; a latest-full adiciona Rust, Docker e navegadores, e a documentação avisa que o modo privilegiado ou o socket do Docker dão permissões elevadas no host.',
          },
          {
            q: 'O que há na edição Enterprise?',
            a: 'O README cita administração por papéis, federação de identidade, imagens privadas e código para uma organização.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O MCPHub é um jeito prático de gerenciar muitos servidores MCP em um painel, com instalação básica curta. Trate-o como servidor que guarda credenciais: mantenha atualizado, limite o acesso e decida onde calcular os embeddings antes de ativar o Smart Routing.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[mcphub.app](https://www.mcphub.app) — site do projeto, lido em 25 de dezembro de 2026.',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README, recursos e passos Docker.',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — requisitos de banco e embeddings.',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — ajustes de embeddings e verificação.',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — publicada em 21 de dezembro de 2026.',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — dados de conta e de verificação.',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — avisos publicados e versões corrigidas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[ToolHive](/pt/power-local-llm/toolhive-review) — Executa servidores MCP em contêineres isolados e tem app de desktop.',
          '[Agentgateway](/pt/power-local-llm/agentgateway-review) — Um gateway mais amplo que também trata o tráfego de LLM.',
          '[LocalMCP](/pt/power-local-llm/localmcp-review) — Um app da Mac App Store que expõe seus dados do Mac como servidor MCP.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHubレビュー：Smart RoutingにはPostgres必須',
    seoTitle: 'MCPHubレビュー：Smart RoutingにはPostgres必須',
    intro: 'MCPHubは開発者samanhappyによる、Apache 2.0ライセンスの自己ホスト型MCPゲートウェイ兼管理画面です。本レビューは[公式サイト](https://www.mcphub.app)、ドキュメント、リポジトリ、リリースを2026年12月25日に確認したもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'MCPHubは複数のMCPサーバーを一つの窓口にまとめますが、Smart RoutingにはPostgreSQLと埋め込みサービスが必要です。ローカル構成、安全性、代替も解説。',
    twitterDescription: 'MCPHubレビュー：Smart Routingの要件、埋め込みをローカルに保つ方法、更新すべき点。',
    audience: 'ローカルAIのクライアントで複数のMCPサーバーを使い、要件とセキュリティの経緯を先に知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCPHub レビュー',
    targetKeywords: [
      'MCPHub レビュー',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub mcp ゲートウェイ',
      'mcphub openwebui',
      'mcp ハブ セルフホスト',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**MCPHubはMCPサーバーを固定のローカル接続先にまとめ、Webダッシュボードで管理します。** **ツール検索のSmart Routingは基本コンテナだけでは使えず、pgvector付きPostgreSQLと埋め込みサービスが必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'MCPHubのSmart Routingに必要なものは？',
        answer: 'pgvector付きのPostgreSQLと埋め込みサービスです。[ドキュメント](https://docs.mcphub.app/features/smart-routing)ではOpenAIのtext-embedding-3-smallが既定です。',
        bullets: [
          '[環境変数一覧](https://docs.mcphub.app/configuration/environment-variables)ではOPENAI_API_BASE_URLで別のOpenAI互換の接続先を指定でき、例としてLocalAIが挙げられています。',
          '基本のゲートウェイはDockerコマンド1つで起動でき、この準備は不要です。',
          'データベースモードを使わない限り、設定はデータフォルダに保存されます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'MCPHubをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'MCPHubとは',
        anchor: 'what-is-mcphub',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '情報源で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人・向いていない人',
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
            text: 'MCPHubは、AIクライアントと多数のMCPサーバーを一か所でつなぐ、自己ホスト型のオープンソースハブです。',
          },
          {
            type: 'plain-terms',
            text: 'ツールサーバーを一度登録し、AIクライアントの接続先をMCPHubにして、見せるツールを管理します。',
          },
        ],
        items: [
          '現行版は2026年12月21日公開の1.4.1。確認した最後の変更は2026年12月25日。',
          'ライセンス：コミュニティ版はApache 2.0。',
          'プロジェクトが挙げるクライアントはClaude Code、Cursor、Cherry Studio、OpenWebUIなど。',
          '有料のEnterprise版は$499（USD、買い切り）と掲載されています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プロジェクトのドキュメントとリポジトリに基づいています。PromptQuorumは実機テストをしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MCPHubをインストールする前に',
        content: '**選ぶ前に次の点を確認してください。**',
        items: [
          'Smart Routing：PostgreSQL、pgvector、[埋め込みの接続先](https://docs.mcphub.app/features/smart-routing)が必要です。既定ではツールの説明文がOpenAIに送られます。',
          'ネットワーク：環境ファイルの例によると、MCPHUB_HOSTを指定しない限り全インターフェースで待ち受けます。',
          '更新：リポジトリには多数の[セキュリティ勧告](https://github.com/samanhappy/mcphub/security/advisories)があり、複数が「高」です。1.3.2以降、できれば最新版を使ってください。',
          '更新確認：[プライバシーポリシー](https://www.mcphub.app/legal/privacy)によると、プロジェクトのサーバーに届いた確認はバージョン、言語、ハッシュ化IPで集計されます。DISABLE_UPDATE_CHECK=trueで無効化できます。',
          'このページの付加情報：ルーティングの要件、埋め込みのローカル化、安全面をまとめています。',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'MCPHubとは',
        content: [
          '**MCPHubは自己ホスト型のMCPゲートウェイ兼コントロールプレーンを掲げています。** ローカルやリモートのサーバーを一度接続し、全部、グループ、単体を固定アドレスで公開できます。',
          'ログイン、権限を絞ったキー、利用者ごとの認証情報、ログ、死活監視、ブラウザ画面も備えます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**プロジェクトはDockerを推奨しています。Node.js 22以降でソースから動かすこともできます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            '項目': 'Docker',
            '内容': 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            '項目': 'ダッシュボード',
            '内容': 'http://localhost:3000（ユーザー名 admin）',
          },
          {
            '項目': 'クライアント接続先',
            '内容': 'http://localhost:3000/mcp',
          },
          {
            '項目': '価格',
            '内容': 'コミュニティ版は無料、Enterpriseは$499 USD',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[プライバシーポリシー](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'ADMIN_PASSWORDを設定しないと、初回起動時にランダムなパスワードがサーバーログに出力されます。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下はプロジェクトのドキュメントとリポジトリに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          '全サーバー、グループ、単体、Smart Routing用の接続先。',
          'SSE、Streamable HTTP、stdioに対応。',
          'OAuth 2.0、ベアラーキー、パスキー、サーバーやグループごとの公開範囲。',
          'Code Mode：モデルが短いスクリプトを書き、サンドボックスでツールを呼ぶ任意機能。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**MCPHubは自分の端末やサーバーで動きますが、接続先のツールやモデルはそうとは限りません。** リモートのMCPサーバーには呼び出し内容が送られ、既定の埋め込みはクラウドAPIです。READMEによると、MCPの接続先は既定で認証が必要です。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**複数のクライアントから複数のMCPサーバーを使う人。',
          '**向いている：**サーバーを共有し、個人キーを使う小規模チーム。',
          '**向いていない：**1つのクライアントでサーバー1～2個の人や、公開サービスを更新し続けられない場合。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: [
          'アプリ',
          '違い',
        ],
        rows: [
          {
            'アプリ': '[ToolHive](/ja/power-local-llm/toolhive-review)',
            '違い': 'MCPサーバーを隔離コンテナで実行し、デスクトップアプリがあります。',
          },
          {
            'アプリ': '[Agentgateway](/ja/power-local-llm/agentgateway-review)',
            '違い': 'LLM通信も扱う、より広範なゲートウェイ。',
          },
          {
            'アプリ': '[LocalMCP](/ja/power-local-llm/localmcp-review)',
            '違い': '自分のMacのデータをMCPサーバーとして公開するMac App Storeアプリ。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。MCPHubとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MCPHubに言語モデルは含まれますか？',
            a: 'いいえ。クライアントとツールサーバーをつなぐもので、モデルはクライアント側で選びます。',
          },
          {
            q: 'どのDockerイメージを使うべきですか？',
            a: '標準イメージで大半に対応します。latest-fullはRust、Docker、ブラウザを追加し、特権モードやDockerソケットはホストへの強い権限を与えるとドキュメントが注意しています。',
          },
          {
            q: 'Enterprise版の内容は？',
            a: 'READMEはロール管理、ID連携、非公開イメージ、1組織向けソースコードを挙げています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'MCPHubは多数のMCPサーバーを一つの画面で扱える実用的な手段で、基本導入は簡単です。認証情報を持つサーバーとして扱い、更新し、接続できる相手を制限し、Smart Routingを有効にする前に埋め込みの計算場所を決めましょう。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[mcphub.app](https://www.mcphub.app) — 公式サイト（2026年12月25日確認）。',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README、機能、Docker手順。',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — データベースと埋め込みの要件。',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — 埋め込みと更新確認の設定。',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — 2026年12月21日公開。',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — アカウントと更新確認のデータ。',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — 公開された勧告と修正版。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ToolHive](/ja/power-local-llm/toolhive-review) — MCPサーバーを隔離コンテナで実行し、デスクトップアプリがあります。',
          '[Agentgateway](/ja/power-local-llm/agentgateway-review) — LLM通信も扱う、より広範なゲートウェイ。',
          '[LocalMCP](/ja/power-local-llm/localmcp-review) — 自分のMacのデータをMCPサーバーとして公開するMac App Storeアプリ。',
          '[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHub评测：智能路由需要Postgres和嵌入',
    seoTitle: 'MCPHub评测：智能路由需要Postgres和嵌入',
    intro: 'MCPHub是开发者samanhappy推出的、采用Apache 2.0许可证的自托管MCP网关和管理面板。本评测依据[项目官网](https://www.mcphub.app)、文档、代码仓库和发布记录撰写，资料查阅于2026年12月25日；PromptQuorum未安装也未测试过MCPHub。',
    metaDescription: 'MCPHub把多个MCP服务器统一到一个地址，但Smart Routing需要PostgreSQL和嵌入服务。本文说明本地化方案、安全注意事项、更新检查以及可替代工具。',
    twitterDescription: 'MCPHub评测：Smart Routing的要求、如何让嵌入在本地计算，以及需要更新和关闭什么。',
    audience: '使用本地AI客户端并运行多个MCP服务器、想事先了解要求和安全记录的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCPHub 评测',
    targetKeywords: [
      'MCPHub 评测',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub mcp 网关',
      'mcphub openwebui',
      '自托管 mcp 中心',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**MCPHub把MCP服务器汇集到固定的本地端点，并提供网页面板。** **它的Smart Routing工具搜索并非只靠基础容器即可使用：需要带pgvector的PostgreSQL和嵌入服务。**',
    quickAnswerTop: {
      zh: {
        question: 'MCPHub的Smart Routing需要什么？',
        answer: '需要带pgvector的PostgreSQL数据库和嵌入服务。[文档](https://docs.mcphub.app/features/smart-routing)默认使用OpenAI的text-embedding-3-small。',
        bullets: [
          '[环境变量说明](https://docs.mcphub.app/configuration/environment-variables)允许用OPENAI_API_BASE_URL指向其他兼容OpenAI的端点，并以LocalAI为例。',
          '基础网关无需这些，一条Docker命令即可启动。',
          '不使用数据库模式时，设置保存在数据目录中。',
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
        label: '安装MCPHub之前',
        anchor: 'before-you-install',
      },
      {
        label: 'MCPHub是什么？',
        anchor: 'what-is-mcphub',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源可确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人群',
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
            text: 'MCPHub是开源的自托管中心，让AI客户端在一处连接众多MCP服务器。',
          },
          {
            type: 'plain-terms',
            text: '把工具服务器登记一次，让AI客户端连接MCPHub，并控制它能看到哪些工具。',
          },
        ],
        items: [
          '当前版本为2026年12月21日发布的1.4.1；仓库最近变更见于2026年12月25日。',
          '许可证：社区版为Apache 2.0。',
          '项目提到的客户端包括Claude Code、Cursor、Cherry Studio和OpenWebUI。',
          '另有付费Enterprise版，标价$499（USD），一次性购买。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目自身的文档和代码仓库撰写；PromptQuorum未做实测。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装MCPHub之前',
        content: '**选用前请先核对以下几点。**',
        items: [
          'Smart Routing：需要PostgreSQL、pgvector和[嵌入端点](https://docs.mcphub.app/features/smart-routing)；默认情况下工具说明文本会发送给OpenAI。',
          '网络：示例环境文件称，未设置MCPHUB_HOST时监听所有网络接口。',
          '更新：仓库列有较多[安全公告](https://github.com/samanhappy/mcphub/security/advisories)，其中数条为高危；请使用1.3.2或更高版本，最好是当前版本。',
          '更新检查：[隐私政策](https://www.mcphub.app/legal/privacy)称到达项目服务器的检查会按版本、语言和哈希IP统计；设置DISABLE_UPDATE_CHECK=true可关闭。',
          '本页补充：路由要求、本地嵌入途径和安全要点集中说明。',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'MCPHub是什么？',
        content: [
          '**MCPHub自称是自托管的MCP网关与控制平面。** 本地或远程服务器接入一次，即可通过固定地址开放全部、某一组或单个服务器。',
          '还提供登录、限定范围的密钥、按用户的凭据、日志、健康检查和浏览器面板。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**项目推荐使用Docker；也可用Node.js 22或更高版本从源码运行。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            '项目': 'Docker',
            '说明': 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            '项目': '面板',
            '说明': 'http://localhost:3000，用户名admin',
          },
          {
            '项目': '客户端地址',
            '说明': 'http://localhost:3000/mcp',
          },
          {
            '项目': '价格',
            '说明': '社区版免费；Enterprise为$499 USD',
          },
          {
            '项目': '隐私政策',
            '说明': '[隐私政策](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: '未设置ADMIN_PASSWORD时，首次启动会在服务器日志中打印随机密码。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: [
          '**以下内容来自项目文档和代码仓库，未经实测。**',
        ],
        items: [
          '提供全部服务器、分组、单个服务器或Smart Routing的端点。',
          '支持SSE、Streamable HTTP和stdio传输。',
          'OAuth 2.0、Bearer密钥、通行密钥，以及按服务器或分组的可见性规则。',
          'Code Mode：可选功能，模型编写简短脚本在沙箱中调用工具。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**MCPHub运行在你的电脑或服务器上，但所连接的工具和模型未必如此。** 远程MCP服务器会收到转发给它的调用，默认嵌入服务是云端API。README称MCP端点默认需要认证。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**从多个客户端使用多个MCP服务器的人。',
          '**适合：**共享服务器、使用个人密钥的小团队。',
          '**不适合：**单一客户端只用一两个服务器，或无法持续更新对外服务的情况。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '应用',
          '区别',
        ],
        rows: [
          {
            '应用': '[ToolHive](/zh/power-local-llm/toolhive-review)',
            '区别': '在隔离容器中运行MCP服务器，并提供桌面应用。',
          },
          {
            '应用': '[Agentgateway](/zh/power-local-llm/agentgateway-review)',
            '区别': '功能更广、同时处理LLM流量的网关。',
          },
          {
            '应用': '[LocalMCP](/zh/power-local-llm/localmcp-review)',
            '区别': '把自己Mac上的数据作为MCP服务器开放的Mac App Store应用。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。以上工具均未与MCPHub做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MCPHub自带语言模型吗？',
            a: '不带。它只连接客户端与工具服务器，模型在AI客户端中选择。',
          },
          {
            q: '该用哪个Docker镜像？',
            a: '默认镜像覆盖大多数服务器；latest-full增加Rust、Docker和浏览器，文档提醒特权模式或Docker套接字会赋予较高的主机权限。',
          },
          {
            q: 'Enterprise版包含什么？',
            a: 'README列出基于角色的管理、身份联合、私有镜像，以及单一组织使用的源码。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'MCPHub是在一个面板中管理大量MCP服务器的实用方式，基础部署很简短。应把它当作保存凭据的服务器对待：保持更新、限制访问，并在启用Smart Routing前决定嵌入在哪里计算。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[mcphub.app](https://www.mcphub.app) — 项目官网，查阅于2026年12月25日。',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README、功能与Docker步骤。',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — 数据库与嵌入要求。',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — 嵌入与更新检查设置。',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — 2026年12月21日发布。',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — 账户与更新检查数据。',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — 已发布的公告与修复版本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[ToolHive](/zh/power-local-llm/toolhive-review) — 在隔离容器中运行MCP服务器，并提供桌面应用。',
          '[Agentgateway](/zh/power-local-llm/agentgateway-review) — 功能更广、同时处理LLM流量的网关。',
          '[LocalMCP](/zh/power-local-llm/localmcp-review) — 把自己Mac上的数据作为MCP服务器开放的Mac App Store应用。',
          '[本地AI软件目录](/zh/directory) — 完整的本地AI工具清单。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة MCPHub: التوجيه الذكي يتطلب Postgres وتضمينات',
    seoTitle: 'مراجعة MCPHub: التوجيه الذكي يتطلب Postgres وتضمينات',
    intro: 'MCPHub بوابة ولوحة تحكم لخوادم MCP تُستضاف ذاتياً برخصة Apache 2.0، من المطوّر samanhappy. تستند هذه المراجعة إلى [موقع المشروع](https://www.mcphub.app) ووثائقه ومستودعه وإصداراته، التي اطُّلع عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة MCPHub ولم تختبرها.',
    metaDescription: 'يجمع MCPHub خوادم MCP في عنوان واحد، لكن التوجيه الذكي يتطلب PostgreSQL وخدمة تضمين. خيار محلي، ونقاط أمان، وأدوات بديلة.',
    twitterDescription: 'مراجعة MCPHub: متطلبات التوجيه الذكي، وإبقاء التضمينات محلية، وما يجب تحديثه وإيقافه.',
    audience: 'مستخدمو عملاء الذكاء الاصطناعي المحلي ممن يشغّلون عدة خوادم MCP ويريدون معرفة المتطلبات وسجل الأمان أولاً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة MCPHub',
    targetKeywords: [
      'مراجعة MCPHub',
      'mcphub docker',
      'mcphub smart routing',
      'بوابة mcp',
      'mcphub openwebui',
      'مركز mcp ذاتي الاستضافة',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**يجمع MCPHub خوادم MCP خلف عناوين محلية ثابتة مع لوحة ويب.** **ولا تعمل خاصية البحث عن الأدوات Smart Routing بالحاوية الأساسية وحدها: فهي تتطلب PostgreSQL مع pgvector وخدمة تضمين.**',
    quickAnswerTop: {
      ar: {
        question: 'ما الذي يتطلبه Smart Routing في MCPHub؟',
        answer: 'قاعدة PostgreSQL مع pgvector وخدمة تضمين. وتستخدم [الوثائق](https://docs.mcphub.app/features/smart-routing) افتراضياً نموذج text-embedding-3-small من OpenAI.',
        bullets: [
          'يتيح [مرجع المتغيرات](https://docs.mcphub.app/configuration/environment-variables) ضبط OPENAI_API_BASE_URL على نقطة أخرى متوافقة مع OpenAI، ويذكر LocalAI مثالاً.',
          'تعمل البوابة الأساسية دون ذلك بأمر Docker واحد.',
          'تُحفظ الإعدادات في مجلد بيانات ما لم تستخدم وضع قاعدة البيانات.',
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
        label: 'قبل تثبيت MCPHub',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو MCPHub؟',
        anchor: 'what-is-mcphub',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ميزات تؤكدها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يصلح ولمن لا يصلح',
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
            text: 'MCPHub مركز مفتوح المصدر يُستضاف ذاتياً ويربط عملاء الذكاء الاصطناعي بخوادم MCP كثيرة من مكان واحد.',
          },
          {
            type: 'plain-terms',
            text: 'تضيف خوادم الأدوات مرة واحدة، وتوجّه عميلك إلى MCPHub، وتتحكم بالأدوات الظاهرة له.',
          },
        ],
        items: [
          'الإصدار الحالي 1.4.1 بتاريخ 21 ديسمبر 2026؛ وآخر تغيير رُصد في 25 ديسمبر 2026.',
          'الرخصة: Apache 2.0 للنسخة المجتمعية.',
          'من العملاء الذين يذكرهم المشروع Claude Code وCursor وCherry Studio وOpenWebUI.',
          'توجد نسخة Enterprise مدفوعة معروضة بسعر $499 (USD) لمرة واحدة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى وثائق المشروع ومستودعه، ولم تُجرِ PromptQuorum اختباراً عملياً.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت MCPHub',
        content: '**تحقّق من هذه النقاط قبل اختياره.**',
        items: [
          'Smart Routing: جهّز PostgreSQL وpgvector و[نقطة تضمين](https://docs.mcphub.app/features/smart-routing)؛ وفي الإعداد الافتراضي تُرسل نصوص الأدوات إلى OpenAI.',
          'الشبكة: يذكر ملف البيئة النموذجي أنه يستمع على كل الواجهات ما لم يُضبط MCPHUB_HOST.',
          'التحديثات: يورد المستودع [تنبيهات أمنية](https://github.com/samanhappy/mcphub/security/advisories) عديدة، عدّة منها عالية الخطورة؛ استخدم 1.3.2 أو أحدث.',
          'التحقق من التحديث: تذكر [سياسة الخصوصية](https://www.mcphub.app/legal/privacy) أن الطلبات الواصلة إلى خادم المشروع تُحصى بالإصدار واللغة وعنوان IP مجزّأ؛ ويوقفه DISABLE_UPDATE_CHECK=true.',
          'ما تضيفه هذه الصفحة: متطلبات التوجيه، وطريق التضمين المحلي، ونقاط الأمان معاً.',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'ما هو MCPHub؟',
        content: [
          '**يصف MCPHub نفسه بأنه بوابة MCP ولوحة تحكم تُستضاف ذاتياً.** تربط خوادم محلية أو بعيدة مرة واحدة، وتتيحها كلها أو مجموعة أو خادماً واحداً عبر عناوين ثابتة.',
          'ويضيف تسجيل الدخول ومفاتيح محدودة واعتمادات لكل مستخدم وسجلات وفحوص صحة ولوحة في المتصفح.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يوصي المشروع بـ Docker؛ ويمكن تشغيله من المصدر باستخدام Node.js 22 أو أحدث.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            'البند': 'Docker',
            'التفاصيل': 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            'البند': 'لوحة التحكم',
            'التفاصيل': 'http://localhost:3000، المستخدم admin',
          },
          {
            'البند': 'عنوان العميل',
            'التفاصيل': 'http://localhost:3000/mcp',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'النسخة المجتمعية مجانية؛ Enterprise بسعر $499 USD',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[سياسة الخصوصية](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'إن لم يُضبط ADMIN_PASSWORD تُطبع كلمة مرور عشوائية في سجل الخادم عند أول تشغيل.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مستمد من وثائق المشروع ومستودعه، ولم يُختبر أي منه.**',
        ],
        items: [
          'نقاط وصول لكل الخوادم أو المجموعات أو خادم واحد أو Smart Routing.',
          'وسائل النقل SSE وStreamable HTTP وstdio.',
          'OAuth 2.0 ومفاتيح Bearer ومفاتيح المرور وقواعد ظهور لكل خادم أو مجموعة.',
          'Code Mode: خيار يكتب فيه النموذج سكربتاً قصيراً يستدعي الأدوات داخل بيئة معزولة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**يعمل MCPHub على جهازك أو خادمك، لكن الأدوات والنماذج المتصلة قد لا تكون كذلك.** تتلقى خوادم MCP البعيدة الاستدعاءات الموجَّهة إليها، وخدمة التضمين الافتراضية واجهة سحابية. ووفق README تتطلب نقاط MCP المصادقة افتراضياً.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**مناسب:** لمن يستخدم عدة خوادم MCP من أكثر من عميل.',
          '**مناسب:** للفرق الصغيرة ذات الخوادم المشتركة والمفاتيح الشخصية.',
          '**غير مناسب:** لمن يستخدم خادماً أو اثنين في عميل واحد، أو لا يستطيع إبقاء خدمة مكشوفة محدّثة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'التطبيق',
          'أوجه الاختلاف',
        ],
        rows: [
          {
            'التطبيق': '[ToolHive](/ar/power-local-llm/toolhive-review)',
            'أوجه الاختلاف': 'يشغّل خوادم MCP في حاويات معزولة وله تطبيق لسطح المكتب.',
          },
          {
            'التطبيق': '[Agentgateway](/ar/power-local-llm/agentgateway-review)',
            'أوجه الاختلاف': 'بوابة أوسع تعالج أيضاً حركة LLM.',
          },
          {
            'التطبيق': '[LocalMCP](/ar/power-local-llm/localmcp-review)',
            'أوجه الاختلاف': 'تطبيق من Mac App Store يتيح بيانات جهازك كخادم MCP.',
          },
        ],
        note: 'تتغيّر الميزات والتراخيص، فتحقّق من كل مشروع. لم يُختبر أي منها مقابل MCPHub.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يتضمن MCPHub نموذجاً لغوياً؟',
            a: 'لا. يربط العملاء بخوادم الأدوات، وتختار النموذج في عميلك.',
          },
          {
            q: 'أي صورة Docker أستخدم؟',
            a: 'تغطي الصورة الافتراضية معظم الخوادم؛ وتضيف latest-full أدوات Rust وDocker ومتصفحات، وتحذّر الوثائق من أن الوضع المميّز أو مقبس Docker يمنح صلاحيات مرتفعة على المضيف.',
          },
          {
            q: 'ماذا تتضمن نسخة Enterprise؟',
            a: 'يذكر README إدارة قائمة على الأدوار، واتحاد الهوية، وصوراً خاصة، والشيفرة لمؤسسة واحدة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'MCPHub وسيلة عملية لإدارة خوادم MCP كثيرة في لوحة واحدة، وتثبيته الأساسي قصير. عامله كخادم يحتفظ باعتمادات: حدّثه، وقيّد من يصل إليه، وحدّد مكان حساب التضمينات قبل تفعيل Smart Routing.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[mcphub.app](https://www.mcphub.app) — موقع المشروع، اطُّلع عليه في 25 ديسمبر 2026.',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — ملف README والميزات وخطوات Docker.',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — متطلبات قاعدة البيانات والتضمين.',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — إعدادات التضمين والتحقق من التحديث.',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — صدر في 21 ديسمبر 2026.',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — بيانات الحساب والتحقق.',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — التنبيهات المنشورة والإصدارات المُصلَحة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[ToolHive](/ar/power-local-llm/toolhive-review) — يشغّل خوادم MCP في حاويات معزولة وله تطبيق لسطح المكتب.',
          '[Agentgateway](/ar/power-local-llm/agentgateway-review) — بوابة أوسع تعالج أيضاً حركة LLM.',
          '[LocalMCP](/ar/power-local-llm/localmcp-review) — تطبيق من Mac App Store يتيح بيانات جهازك كخادم MCP.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'MCPHub 리뷰: Smart Routing엔 Postgres 필요',
    seoTitle: 'MCPHub 리뷰: Smart Routing엔 Postgres 필요',
    intro: 'MCPHub는 개발자 samanhappy가 만든 Apache 2.0 라이선스의 자체 호스팅 MCP 게이트웨이 겸 관리 패널입니다. 이 리뷰는 [프로젝트 웹사이트](https://www.mcphub.app), 문서, 저장소, 릴리스를 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 MCPHub를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'MCPHub는 MCP 서버를 한 주소로 묶지만 Smart Routing에는 PostgreSQL과 임베딩 서비스가 필요합니다. 로컬 구성, 보안 주의점, 업데이트 확인과 대안을 정리합니다.',
    twitterDescription: 'MCPHub 리뷰: Smart Routing 요구 사항, 임베딩을 로컬에 두는 방법, 업데이트할 것.',
    audience: '로컬 AI 클라이언트에서 여러 MCP 서버를 쓰며 요구 사항과 보안 이력을 먼저 알고 싶은 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MCPHub 리뷰',
    targetKeywords: [
      'MCPHub 리뷰',
      'mcphub docker',
      'mcphub smart routing',
      'mcphub mcp 게이트웨이',
      'mcphub openwebui',
      '자체 호스팅 mcp 허브',
    ],
    current_models_mentioned: [
      'text-embedding-3-small',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**MCPHub는 MCP 서버를 고정된 로컬 엔드포인트로 묶고 웹 대시보드를 제공합니다.** **도구 검색 기능 Smart Routing은 기본 컨테이너만으로는 쓸 수 없으며 pgvector를 갖춘 PostgreSQL과 임베딩 서비스가 필요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'MCPHub의 Smart Routing에는 무엇이 필요합니까?',
        answer: 'pgvector를 갖춘 PostgreSQL 데이터베이스와 임베딩 서비스입니다. [문서](https://docs.mcphub.app/features/smart-routing)의 기본값은 OpenAI의 text-embedding-3-small입니다.',
        bullets: [
          '[환경 변수 문서](https://docs.mcphub.app/configuration/environment-variables)는 OPENAI_API_BASE_URL로 다른 OpenAI 호환 엔드포인트를 지정할 수 있다고 하며 LocalAI를 예로 듭니다.',
          '기본 게이트웨이는 이런 준비 없이 Docker 명령 하나로 실행됩니다.',
          '데이터베이스 모드를 쓰지 않으면 설정은 데이터 폴더에 저장됩니다.',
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
        label: 'MCPHub 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'MCPHub란?',
        anchor: 'what-is-mcphub',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '출처로 확인되는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 부적합한 사용자',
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
            text: 'MCPHub는 AI 클라이언트를 여러 MCP 서버에 한곳에서 연결하는 자체 호스팅 오픈소스 허브입니다.',
          },
          {
            type: 'plain-terms',
            text: '도구 서버를 한 번 등록하고 AI 클라이언트를 MCPHub에 연결한 뒤, 보이는 도구를 관리합니다.',
          },
        ],
        items: [
          '현재 버전은 2026년 12월 21일 공개된 1.4.1이며, 확인한 마지막 변경일은 2026년 12월 25일입니다.',
          '라이선스: 커뮤니티 버전은 Apache 2.0.',
          '프로젝트가 언급하는 클라이언트에는 Claude Code, Cursor, Cherry Studio, OpenWebUI가 있습니다.',
          '유료 Enterprise 버전은 $499(USD) 일회성 가격으로 안내됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 문서와 저장소에 근거했으며, PromptQuorum은 직접 시험하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MCPHub 설치 전에',
        content: '**선택하기 전에 다음 항목을 확인해야 합니다.**',
        items: [
          'Smart Routing: PostgreSQL, pgvector, [임베딩 엔드포인트](https://docs.mcphub.app/features/smart-routing)가 필요하며 기본 설정에서는 도구 설명 텍스트가 OpenAI로 전송됩니다.',
          '네트워크: 예시 환경 파일에 따르면 MCPHUB_HOST를 지정하지 않으면 모든 인터페이스에서 수신합니다.',
          '업데이트: 저장소에는 [보안 권고](https://github.com/samanhappy/mcphub/security/advisories)가 많고 일부는 높음 등급입니다. 1.3.2 이상, 가급적 최신 버전을 써야 합니다.',
          '업데이트 확인: [개인정보처리방침](https://www.mcphub.app/legal/privacy)은 프로젝트 서버에 도달한 확인 요청을 버전, 언어, 해시 IP로 집계한다고 밝힙니다. DISABLE_UPDATE_CHECK=true로 끌 수 있습니다.',
          '이 페이지가 더하는 것: 라우팅 요구 사항, 로컬 임베딩 방법, 보안 사항을 한곳에 정리.',
        ],
      },
      overview: {
        id: 'what-is-mcphub',
        title: 'MCPHub란?',
        content: [
          '**MCPHub는 자체 호스팅 MCP 게이트웨이 겸 컨트롤 플레인이라고 소개합니다.** 로컬이나 원격 서버를 한 번 연결해 전체, 그룹, 개별 서버를 고정 주소로 제공합니다.',
          '로그인, 범위가 제한된 키, 사용자별 인증 정보, 로그, 상태 점검, 브라우저 대시보드도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**프로젝트는 Docker를 권장하며, Node.js 22 이상으로 소스에서 실행할 수도 있습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[www.mcphub.app](https://www.mcphub.app)',
          },
          {
            '항목': 'Docker',
            '내용': 'docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub',
          },
          {
            '항목': '대시보드',
            '내용': 'http://localhost:3000, 사용자 admin',
          },
          {
            '항목': '클라이언트 주소',
            '내용': 'http://localhost:3000/mcp',
          },
          {
            '항목': '가격',
            '내용': '커뮤니티 무료, Enterprise $499 USD',
          },
          {
            '항목': '개인정보처리방침',
            '내용': '[개인정보처리방침](https://www.mcphub.app/legal/privacy)',
          },
        ],
        note: 'ADMIN_PASSWORD를 설정하지 않으면 첫 실행 때 무작위 비밀번호가 서버 로그에 출력됩니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 내용은 프로젝트 문서와 저장소에 근거하며, 직접 시험하지는 않았습니다.**',
        ],
        items: [
          '전체 서버, 그룹, 개별 서버, Smart Routing용 엔드포인트.',
          'SSE, Streamable HTTP, stdio 전송 방식.',
          'OAuth 2.0, Bearer 키, 패스키, 서버·그룹별 노출 규칙.',
          'Code Mode: 모델이 짧은 스크립트를 작성해 샌드박스에서 도구를 호출하는 선택 기능.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**MCPHub는 내 컴퓨터나 서버에서 실행되지만 연결된 도구와 모델은 그렇지 않을 수 있습니다.** 원격 MCP 서버는 전달된 호출을 받으며 기본 임베딩 서비스는 클라우드 API입니다. README에 따르면 MCP 엔드포인트는 기본적으로 인증이 필요합니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 여러 클라이언트에서 여러 MCP 서버를 쓰는 사람.',
          '**적합:** 서버를 공유하고 개인 키를 쓰는 소규모 팀.',
          '**부적합:** 클라이언트 하나에서 서버 한두 개만 쓰거나, 노출된 서비스를 계속 업데이트할 수 없는 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '앱',
          '차이점',
        ],
        rows: [
          {
            '앱': '[ToolHive](/ko/power-local-llm/toolhive-review)',
            '차이점': 'MCP 서버를 격리 컨테이너에서 실행하며 데스크톱 앱이 있습니다.',
          },
          {
            '앱': '[Agentgateway](/ko/power-local-llm/agentgateway-review)',
            '차이점': 'LLM 트래픽까지 처리하는 더 넓은 게이트웨이.',
          },
          {
            '앱': '[LocalMCP](/ko/power-local-llm/localmcp-review)',
            '차이점': '내 Mac의 데이터를 MCP 서버로 제공하는 Mac App Store 앱.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트에서 확인해야 합니다. MCPHub와 비교 시험한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MCPHub에 언어 모델이 포함됩니까?',
            a: '아닙니다. 클라이언트와 도구 서버를 연결하며, 모델은 AI 클라이언트에서 고릅니다.',
          },
          {
            q: '어떤 Docker 이미지를 써야 합니까?',
            a: '기본 이미지로 대부분 충분합니다. latest-full은 Rust, Docker, 브라우저를 추가하며, 문서는 특권 모드나 Docker 소켓이 호스트에 높은 권한을 준다고 경고합니다.',
          },
          {
            q: 'Enterprise 버전에는 무엇이 있습니까?',
            a: 'README는 역할 기반 관리, 신원 연동, 비공개 이미지, 한 조직용 소스 코드를 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'MCPHub는 많은 MCP 서버를 한 대시보드에서 관리하는 실용적인 방법이며 기본 설치가 간단합니다. 인증 정보를 보관하는 서버로 다루어야 합니다. 최신으로 유지하고 접근을 제한하며, Smart Routing을 켜기 전에 임베딩 계산 위치를 정해야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[mcphub.app](https://www.mcphub.app) — 프로젝트 웹사이트, 2026년 12월 25일 확인.',
          '[samanhappy/mcphub](https://github.com/samanhappy/mcphub) — README, 기능, Docker 절차.',
          '[Smart Routing docs](https://docs.mcphub.app/features/smart-routing) — 데이터베이스와 임베딩 요구 사항.',
          '[Environment variables](https://docs.mcphub.app/configuration/environment-variables) — 임베딩과 업데이트 확인 설정.',
          '[Release v1.4.1](https://github.com/samanhappy/mcphub/releases/tag/v1.4.1) — 2026년 12월 21일 공개.',
          '[Privacy policy](https://www.mcphub.app/legal/privacy) — 계정·업데이트 확인 데이터.',
          '[Security advisories](https://github.com/samanhappy/mcphub/security/advisories) — 게시된 권고와 수정 버전.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[ToolHive](/ko/power-local-llm/toolhive-review) — MCP 서버를 격리 컨테이너에서 실행하며 데스크톱 앱이 있습니다.',
          '[Agentgateway](/ko/power-local-llm/agentgateway-review) — LLM 트래픽까지 처리하는 더 넓은 게이트웨이.',
          '[LocalMCP](/ko/power-local-llm/localmcp-review) — 내 Mac의 데이터를 MCP 서버로 제공하는 Mac App Store 앱.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
