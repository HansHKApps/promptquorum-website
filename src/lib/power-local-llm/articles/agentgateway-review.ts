// Power Local LLM — FeatureAppPost review: Agentgateway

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
    title: 'Agentgateway Review: No Intel Mac Binary in 1.8.1',
    seoTitle: 'Agentgateway Review: No Intel Mac Binary in 1.8.1',
    intro: 'Agentgateway is an Apache-2.0 proxy for LLM, MCP and agent-to-agent traffic, described by the project as a Linux Foundation project. This review is based on the [project website](https://agentgateway.dev), its documentation, repository and releases, read on 25 December 2026; PromptQuorum has not installed or tested Agentgateway.',
    metaDescription: 'Agentgateway puts one API in front of Ollama and MCP tools, but release 1.8.1 has no Intel Mac binary. Setup, open ports, limits and alternatives.',
    twitterDescription: 'Agentgateway review: the missing Intel Mac build, the Ollama setup and what to secure before you expose the port.',
    audience: 'Developers who want one address for local AI models and MCP tools and want to know the platform gaps and security defaults first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Agentgateway review',
    targetKeywords: [
      'Agentgateway review',
      'agentgateway ollama',
      'agentgateway install',
      'agentgateway mcp gateway',
      'agentgateway mac',
      'open source ai gateway',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    originalSource: 'https://agentgateway.dev',
    nugget: {
      angle: 'no Intel Mac binary',
      fact: 'Release 1.8.1 (and the 1.9.0 alpha) publishes a macOS binary for Apple silicon only; there is no darwin-amd64 file, although the install script lists that platform.',
      sourceUrl: 'https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Agentgateway is a gateway, not a model runner: it forwards requests to models and tools you already have.** **Release 1.8.1 has no Intel Mac binary, only an Apple silicon build.**',
    quickAnswerTop: {
      en: {
        question: 'Can I run Agentgateway on an Intel Mac?',
        answer: 'Not with a prebuilt binary from release 1.8.1. The [release files](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) include macOS for Apple silicon, Linux and Windows, but no darwin-amd64 file.',
        bullets: [
          'The install script names darwin-amd64 as a supported platform, so check the release files before relying on it.',
          'A container image is published for Docker setups.',
          'Building from source is the other route the project points to.',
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
        label: 'Before You Install Agentgateway',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Agentgateway?',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgateway is an open source proxy that puts a single endpoint in front of LLM providers, local model servers and MCP tools.',
          },
          {
            type: 'plain-terms',
            text: 'You run it next to your apps, tell it where your models and tools are, and point the apps at it instead.',
          },
        ],
        items: [
          'Current stable version: 1.8.1, released 1 December 2026; last repository change seen 24 December 2026.',
          'Licence: Apache 2.0.',
          'Local models: a built-in Ollama provider that defaults to port 11434.',
          'Traffic types: LLM, MCP, A2A and routing to self-hosted models on Kubernetes.',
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
        title: 'Before You Install Agentgateway',
        content: '**Check these points before you choose it.**',
        items: [
          'Mac: the [1.8.1 files](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) contain no Intel build.',
          'Access: the [Ollama example](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) sets no authentication; add API keys, JWT or OAuth before other devices can reach the port.',
          'Admin UI: the documentation says the admin address on port 15000 only accepts local connections.',
          'Updates: the repository publishes [security advisories](https://github.com/agentgateway/agentgateway/security/advisories), the newest we saw dated 1 December 2026, so run a current release.',
          'What this page adds: the platform gap, the open-port point and four alternatives in one place.',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'What Is Agentgateway?',
        content: [
          '**The README describes Agentgateway as a proxy that provides security, observability and governance for agent-to-LLM, agent-to-tool and agent-to-agent communication.** It builds on the MCP and A2A protocols and has a web interface.',
          'It can run as a single binary driven by a YAML file, or on Kubernetes with its own controller and the Gateway API.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Use the install script, download a binary or run the container image.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            Item: 'macOS and Linux',
            Details: 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            Item: 'Windows',
            Details: 'agentgateway-windows-amd64.exe from [GitHub releases](https://github.com/agentgateway/agentgateway/releases)',
          },
          {
            Item: 'Docker',
            Details: 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            Item: 'Price',
            Details: 'Free; source under Apache 2.0',
          },
        ],
        note: 'A terminal is needed. The binary and Docker steps are in the [documentation](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/).',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project documentation and repository; none of it was tested.**',
        ],
        items: [
          'One OpenAI-compatible API in front of providers such as OpenAI, Anthropic, Gemini and Bedrock, plus Ollama.',
          'Failover, load balancing and budget or spend controls for LLM traffic.',
          'MCP tool federation over stdio, HTTP, SSE and Streamable HTTP.',
          'Guardrails, access rules in CEL, rate limits and OpenTelemetry output.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**Where prompts go depends on the backends you configure.** With only an Ollama backend, requests go to your own machine or network; with a cloud provider configured, they are sent to that provider through the gateway.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** teams that want one policy point for local AI models and MCP tools.',
          '**Good fit:** Kubernetes users who want inference-aware routing to self-hosted models.',
          '**Poor fit:** if you only chat with one local model, or need a prebuilt Intel Mac binary.',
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
            App: '[LiteLLM](/power-local-llm/litellm-review)',
            'Where it differs': 'A Python proxy for more than 100 provider APIs with cost tracking.',
          },
          {
            App: '[Plano](/power-local-llm/plano-review)',
            'Where it differs': 'An Envoy-based proxy with model routing and guardrails.',
          },
          {
            App: '[Olla](/power-local-llm/olla-review)',
            'Where it differs': 'A small load balancer with failover for self-hosted model servers.',
          },
          {
            App: '[Inference Gateway](/power-local-llm/inference-gateway-review)',
            'Where it differs': 'One OpenAI-compatible address for cloud APIs and local Ollama or llama.cpp.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against Agentgateway.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Agentgateway run models itself?',
            a: 'No. It forwards requests, so you still need a model server such as Ollama or a provider account.',
          },
          {
            q: 'Where does the web interface open?',
            a: 'The documentation shows it on localhost port 15000, or port 4000 when started without a configuration file.',
          },
          {
            q: 'Does it work on Windows?',
            a: 'Release 1.8.1 includes a Windows amd64 executable; there is no Windows Arm file in that release.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Agentgateway is a broad, policy-oriented gateway for people who already run model servers or MCP tools. Apple silicon, Linux and Windows users have binaries; Intel Mac users should plan for the container or a source build. Turn on authentication before sharing it on a network.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — project website, read 25 December 2026.',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README, features and licence.',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — published binaries, 1 December 2026.',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — local model setup.',
          '[Install script](https://agentgateway.dev/install) — platform list in the script.',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — published advisories.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM](/power-local-llm/litellm-review) — A Python proxy for more than 100 provider APIs with cost tracking.',
          '[Plano](/power-local-llm/plano-review) — An Envoy-based proxy with model routing and guardrails.',
          '[Olla](/power-local-llm/olla-review) — A small load balancer with failover for self-hosted model servers.',
          '[Inference Gateway](/power-local-llm/inference-gateway-review) — One OpenAI-compatible address for cloud APIs and local Ollama or llama.cpp.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Agentgateway Review: No Intel Mac Binary in 1.8.1',
      description: 'Agentgateway puts one API in front of Ollama and MCP tools, but release 1.8.1 has no Intel Mac binary. Setup, open ports, limits and alternatives.',
      url: 'https://www.promptquorum.com/power-local-llm/agentgateway-review',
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
        audienceType: 'Developers and platform teams running local AI models and MCP tools',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Agentgateway',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/agentgateway-review',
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
          name: 'Agentgateway Review',
          item: 'https://www.promptquorum.com/power-local-llm/agentgateway-review',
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
    title: 'Agentgateway Test: Kein Intel-Mac-Binary in 1.8.1',
    seoTitle: 'Agentgateway Test: Kein Intel-Mac-Binary in 1.8.1',
    intro: 'Agentgateway ist ein Proxy unter Apache 2.0 für LLM-, MCP- und Agent-zu-Agent-Verkehr, laut Projekt ein Linux-Foundation-Projekt. Diese Rezension stützt sich auf die [Projektwebsite](https://agentgateway.dev), Dokumentation, Repository und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat Agentgateway weder installiert noch getestet.',
    metaDescription: 'Agentgateway bündelt Ollama und MCP-Tools hinter einer API, doch Release 1.8.1 hat kein Intel-Mac-Binary. Einrichtung, offene Ports und Alternativen.',
    twitterDescription: 'Agentgateway-Rezension: fehlender Intel-Mac-Build, Ollama-Einrichtung und was vor dem Freigeben des Ports abzusichern ist.',
    audience: 'Entwickler, die lokale KI-Modelle und MCP-Tools unter einer Adresse bündeln wollen und Lücken und Sicherheitsvorgaben vorab kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Agentgateway Test',
    targetKeywords: [
      'Agentgateway Test',
      'agentgateway ollama',
      'agentgateway installieren',
      'agentgateway mcp gateway',
      'agentgateway mac',
      'open source ki gateway',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**Agentgateway ist ein Gateway und führt selbst keine Modelle aus: Es leitet Anfragen an vorhandene Modelle und Tools weiter.** **Release 1.8.1 enthält kein Intel-Mac-Binary, nur einen Build für Apple Silicon.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Agentgateway auf einem Intel-Mac?',
        answer: 'Nicht mit einem fertigen Binary aus Release 1.8.1. Die [Release-Dateien](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) enthalten macOS für Apple Silicon, Linux und Windows, aber keine darwin-amd64-Datei.',
        bullets: [
          'Das Installationsskript nennt darwin-amd64 als unterstützte Plattform; prüfen Sie daher die Release-Dateien.',
          'Für Docker-Setups wird ein Container-Image veröffentlicht.',
          'Der Bau aus dem Quellcode ist der zweite Weg, auf den das Projekt verweist.',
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
        label: 'Bevor Sie Agentgateway installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Agentgateway?',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgateway ist ein Open-Source-Proxy mit einem Endpunkt für LLM-Anbieter, lokale Modellserver und MCP-Tools.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben ihn neben Ihren Apps, nennen ihm Modelle und Tools und richten die Apps auf ihn aus.',
          },
        ],
        items: [
          'Aktuelle stabile Version: 1.8.1 vom 1. Dezember 2026; letzte gesehene Repository-Änderung am 24. Dezember 2026.',
          'Lizenz: Apache 2.0.',
          'Lokale Modelle: eingebauter Ollama-Anbieter mit Standardport 11434.',
          'Verkehrsarten: LLM, MCP, A2A und Routing zu selbst gehosteten Modellen auf Kubernetes.',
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
        title: 'Bevor Sie Agentgateway installieren',
        content: '**Prüfen Sie diese Punkte vor der Wahl.**',
        items: [
          'Mac: Die [Dateien zu 1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) enthalten keinen Intel-Build.',
          'Zugriff: Das [Ollama-Beispiel](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) setzt keine Authentifizierung; richten Sie API-Schlüssel, JWT oder OAuth ein, bevor andere Geräte den Port erreichen.',
          'Admin-Oberfläche: Laut Dokumentation nimmt die Admin-Adresse auf Port 15000 nur lokale Verbindungen an.',
          'Updates: Das Repository veröffentlicht [Sicherheitshinweise](https://github.com/agentgateway/agentgateway/security/advisories), der neueste gesehene vom 1. Dezember 2026; nutzen Sie ein aktuelles Release.',
          'Was diese Seite ergänzt: Plattformlücke, offener Port und vier Alternativen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'Was ist Agentgateway?',
        content: [
          '**Laut README ist Agentgateway ein Proxy für Sicherheit, Beobachtbarkeit und Governance zwischen Agenten, LLMs und Tools.** Er baut auf den Protokollen MCP und A2A auf und hat eine Weboberfläche.',
          'Er läuft als einzelnes Binary mit YAML-Datei oder auf Kubernetes mit eigenem Controller und der Gateway API.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Nutzen Sie das Installationsskript, laden Sie ein Binary oder starten Sie das Container-Image.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            Punkt: 'macOS und Linux',
            Angaben: 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            Punkt: 'Windows',
            Angaben: 'agentgateway-windows-amd64.exe aus den [GitHub-Releases](https://github.com/agentgateway/agentgateway/releases)',
          },
          {
            Punkt: 'Docker',
            Angaben: 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; Quellcode unter Apache 2.0',
          },
        ],
        note: 'Ein Terminal ist nötig. Die Schritte für Binary und Docker stehen in der [Dokumentation](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/).',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus Projektdokumentation und Repository; nichts davon wurde getestet.**',
        ],
        items: [
          'Eine OpenAI-kompatible API vor Anbietern wie OpenAI, Anthropic, Gemini und Bedrock sowie Ollama.',
          'Failover, Lastverteilung und Budget- oder Ausgabenkontrolle für LLM-Verkehr.',
          'Zusammenführung von MCP-Tools über stdio, HTTP, SSE und Streamable HTTP.',
          'Guardrails, Zugriffsregeln in CEL, Ratenlimits und OpenTelemetry-Ausgabe.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Wohin Prompts gehen, hängt von den konfigurierten Backends ab.** Mit reinem Ollama-Backend bleiben Anfragen auf Ihrem Rechner oder in Ihrem Netz; ist ein Cloud-Anbieter eingerichtet, werden sie über das Gateway an ihn gesendet.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Teams, die lokale KI-Modelle und MCP-Tools an einer Stelle regeln wollen.',
          '**Passt gut:** für Kubernetes-Nutzer mit inferenzbewusstem Routing zu selbst gehosteten Modellen.',
          '**Passt schlecht:** wenn Sie nur mit einem lokalen Modell chatten oder ein fertiges Intel-Mac-Binary brauchen.',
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
            App: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Unterschied: 'Ein Python-Proxy für mehr als 100 Anbieter-APIs mit Kostenerfassung.',
          },
          {
            App: '[Plano](/de/power-local-llm/plano-review)',
            Unterschied: 'Ein Envoy-basierter Proxy mit Modell-Routing und Guardrails.',
          },
          {
            App: '[Olla](/de/power-local-llm/olla-review)',
            Unterschied: 'Ein kleiner Load Balancer mit Failover für selbst gehostete Modellserver.',
          },
          {
            App: '[Inference Gateway](/de/power-local-llm/inference-gateway-review)',
            Unterschied: 'Eine OpenAI-kompatible Adresse für Cloud-APIs und lokales Ollama oder llama.cpp.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen Agentgateway getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Führt Agentgateway selbst Modelle aus?',
            a: 'Nein. Es leitet Anfragen weiter; Sie brauchen weiterhin einen Modellserver wie Ollama oder ein Anbieterkonto.',
          },
          {
            q: 'Wo öffnet sich die Weboberfläche?',
            a: 'Laut Dokumentation auf localhost Port 15000, oder Port 4000, wenn ohne Konfigurationsdatei gestartet wird.',
          },
          {
            q: 'Läuft es unter Windows?',
            a: 'Release 1.8.1 enthält eine Windows-amd64-Datei; eine Windows-Arm-Datei fehlt in diesem Release.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Agentgateway ist ein breit angelegtes, richtlinienorientiertes Gateway für alle, die schon Modellserver oder MCP-Tools betreiben. Für Apple Silicon, Linux und Windows gibt es Binaries; Intel-Mac-Nutzer planen Container oder Selbstbau ein. Aktivieren Sie vor der Freigabe im Netz die Authentifizierung.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — Projektwebsite, gelesen am 25. Dezember 2026.',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README, Funktionen und Lizenz.',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — veröffentlichte Binaries, 1. Dezember 2026.',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — Einrichtung lokaler Modelle.',
          '[Install script](https://agentgateway.dev/install) — Plattformliste im Skript.',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — veröffentlichte Sicherheitshinweise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LiteLLM](/de/power-local-llm/litellm-review) — Ein Python-Proxy für mehr als 100 Anbieter-APIs mit Kostenerfassung.',
          '[Plano](/de/power-local-llm/plano-review) — Ein Envoy-basierter Proxy mit Modell-Routing und Guardrails.',
          '[Olla](/de/power-local-llm/olla-review) — Ein kleiner Load Balancer mit Failover für selbst gehostete Modellserver.',
          '[Inference Gateway](/de/power-local-llm/inference-gateway-review) — Eine OpenAI-kompatible Adresse für Cloud-APIs und lokales Ollama oder llama.cpp.',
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
    title: 'Avis Agentgateway : 1.8.1 sans binaire Mac Intel',
    seoTitle: 'Avis Agentgateway : 1.8.1 sans binaire Mac Intel',
    intro: 'Agentgateway est un proxy sous Apache 2.0 pour le trafic LLM, MCP et agent à agent, présenté par le projet comme un projet de la Linux Foundation. Cet avis repose sur le [site du projet](https://agentgateway.dev), sa documentation, son dépôt et ses versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Agentgateway.',
    metaDescription: 'Agentgateway réunit Ollama et des outils MCP derrière une API, mais la version 1.8.1 n’a pas de binaire Mac Intel. Installation, ports et alternatives.',
    twitterDescription: 'Avis Agentgateway : le binaire Mac Intel absent, la configuration Ollama et ce qu’il faut sécuriser avant d’exposer le port.',
    audience: 'Développeurs qui veulent une seule adresse pour leurs modèles d’IA locale et outils MCP et connaître d’abord les lacunes et réglages de sécurité.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis agentgateway',
    targetKeywords: [
      'avis agentgateway',
      'agentgateway ollama',
      'installer agentgateway',
      'agentgateway passerelle mcp',
      'agentgateway mac',
      'passerelle ia open source',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**Agentgateway est une passerelle, pas un moteur de modèles : il relaie les requêtes vers les modèles et outils que vous avez déjà.** **La version 1.8.1 n’a pas de binaire pour Mac Intel, seulement pour Apple silicon.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on lancer Agentgateway sur un Mac Intel ?',
        answer: 'Pas avec un binaire prêt à l’emploi de la version 1.8.1. Les [fichiers publiés](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) couvrent macOS sur Apple silicon, Linux et Windows, mais aucun fichier darwin-amd64.',
        bullets: [
          'Le script d’installation cite darwin-amd64 comme plateforme prise en charge : vérifiez les fichiers publiés.',
          'Une image de conteneur est publiée pour Docker.',
          'La compilation depuis les sources est l’autre voie indiquée par le projet.',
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
        label: 'Avant d’installer Agentgateway',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Agentgateway ?',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgateway est un proxy open source offrant un point d’accès unique aux fournisseurs de LLM, serveurs de modèles locaux et outils MCP.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le lancez près de vos applications, lui indiquez modèles et outils, puis dirigez les applications vers lui.',
          },
        ],
        items: [
          'Version stable actuelle : 1.8.1, publiée le 1er décembre 2026 ; dernier changement vu dans le dépôt le 24 décembre 2026.',
          'Licence : Apache 2.0.',
          'Modèles locaux : fournisseur Ollama intégré, port 11434 par défaut.',
          'Trafic : LLM, MCP, A2A et routage vers des modèles auto-hébergés sur Kubernetes.',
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
        title: 'Avant d’installer Agentgateway',
        content: '**Vérifiez ces points avant de le choisir.**',
        items: [
          'Mac : les [fichiers 1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) ne contiennent pas de version Intel.',
          'Accès : l’[exemple Ollama](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) ne définit aucune authentification ; ajoutez clés d’API, JWT ou OAuth avant d’ouvrir le port à d’autres appareils.',
          'Interface d’administration : selon la documentation, l’adresse admin sur le port 15000 n’accepte que les connexions locales.',
          'Mises à jour : le dépôt publie des [avis de sécurité](https://github.com/agentgateway/agentgateway/security/advisories), le plus récent vu date du 1er décembre 2026 ; utilisez une version récente.',
          'Ce que cette page ajoute : la lacune de plateforme, le point du port ouvert et quatre alternatives.',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'Qu’est-ce que Agentgateway ?',
        content: [
          '**Le README présente Agentgateway comme un proxy apportant sécurité, observabilité et gouvernance entre agents, LLM et outils.** Il s’appuie sur les protocoles MCP et A2A et dispose d’une interface web.',
          'Il s’exécute en binaire unique piloté par un fichier YAML, ou sur Kubernetes avec son contrôleur et la Gateway API.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Utilisez le script d’installation, téléchargez un binaire ou lancez l’image de conteneur.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            'Élément': 'macOS et Linux',
            'Détails': 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            'Élément': 'Windows',
            'Détails': 'agentgateway-windows-amd64.exe dans les [versions GitHub](https://github.com/agentgateway/agentgateway/releases)',
          },
          {
            'Élément': 'Docker',
            'Détails': 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Gratuit ; code sous Apache 2.0',
          },
        ],
        note: 'Un terminal est nécessaire. Les étapes binaire et Docker figurent dans la [documentation](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/).',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Ce qui suit vient de la documentation et du dépôt du projet ; rien n’a été testé.**',
        ],
        items: [
          'Une API compatible OpenAI devant des fournisseurs comme OpenAI, Anthropic, Gemini et Bedrock, ainsi qu’Ollama.',
          'Bascule, répartition de charge et contrôle des budgets ou dépenses pour le trafic LLM.',
          'Fédération d’outils MCP via stdio, HTTP, SSE et Streamable HTTP.',
          'Garde-fous, règles d’accès en CEL, limites de débit et export OpenTelemetry.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**La destination des prompts dépend des backends configurés.** Avec un seul backend Ollama, les requêtes restent sur votre machine ou réseau ; avec un fournisseur cloud, elles lui sont transmises via la passerelle.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** aux équipes qui veulent un point de règles unique pour modèles d’IA locale et outils MCP.',
          '**Adapté :** aux utilisateurs de Kubernetes voulant un routage tenant compte de l’inférence.',
          '**Peu adapté :** si vous discutez avec un seul modèle local ou avez besoin d’un binaire Mac Intel.',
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
            App: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            'Ce qui change': 'Un proxy Python pour plus de 100 API de fournisseurs avec suivi des coûts.',
          },
          {
            App: '[Plano](/fr/power-local-llm/plano-review)',
            'Ce qui change': 'Un proxy basé sur Envoy avec routage de modèles et garde-fous.',
          },
          {
            App: '[Olla](/fr/power-local-llm/olla-review)',
            'Ce qui change': 'Un petit répartiteur avec bascule pour serveurs de modèles auto-hébergés.',
          },
          {
            App: '[Inference Gateway](/fr/power-local-llm/inference-gateway-review)',
            'Ce qui change': 'Une adresse compatible OpenAI pour API cloud et Ollama ou llama.cpp en local.',
          },
        ],
        note: 'Les fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à Agentgateway.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Agentgateway exécute-t-il des modèles ?',
            a: 'Non. Il relaie les requêtes ; il faut un serveur de modèles comme Ollama ou un compte fournisseur.',
          },
          {
            q: 'Où s’ouvre l’interface web ?',
            a: 'La documentation l’indique sur localhost, port 15000, ou port 4000 en cas de démarrage sans fichier de configuration.',
          },
          {
            q: 'Fonctionne-t-il sous Windows ?',
            a: 'La version 1.8.1 inclut un exécutable Windows amd64 ; aucun fichier Windows Arm dans cette version.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Agentgateway est une passerelle large, orientée règles, pour qui exploite déjà des serveurs de modèles ou des outils MCP. Apple silicon, Linux et Windows ont des binaires ; sur Mac Intel, prévoyez le conteneur ou la compilation. Activez l’authentification avant de le partager sur un réseau.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — site du projet, lu le 25 décembre 2026.',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README, fonctions et licence.',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — binaires publiés, 1er décembre 2026.',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — configuration de modèles locaux.',
          '[Install script](https://agentgateway.dev/install) — liste des plateformes du script.',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — avis publiés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[LiteLLM](/fr/power-local-llm/litellm-review) — Un proxy Python pour plus de 100 API de fournisseurs avec suivi des coûts.',
          '[Plano](/fr/power-local-llm/plano-review) — Un proxy basé sur Envoy avec routage de modèles et garde-fous.',
          '[Olla](/fr/power-local-llm/olla-review) — Un petit répartiteur avec bascule pour serveurs de modèles auto-hébergés.',
          '[Inference Gateway](/fr/power-local-llm/inference-gateway-review) — Une adresse compatible OpenAI pour API cloud et Ollama ou llama.cpp en local.',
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
    title: 'Análisis de Agentgateway: 1.8.1 sin binario Mac Intel',
    seoTitle: 'Análisis de Agentgateway: 1.8.1 sin binario Mac Intel',
    intro: 'Agentgateway es un proxy con licencia Apache 2.0 para tráfico de LLM, MCP y entre agentes, que el proyecto describe como proyecto de la Linux Foundation. Este análisis se basa en la [web del proyecto](https://agentgateway.dev), su documentación, repositorio y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Agentgateway.',
    metaDescription: 'Agentgateway reúne Ollama y herramientas MCP tras una API, pero la versión 1.8.1 no trae binario para Mac Intel. Instalación, puertos y alternativas.',
    twitterDescription: 'Análisis de Agentgateway: falta el binario para Mac Intel, cómo se conecta Ollama y qué proteger antes de abrir el puerto.',
    audience: 'Desarrolladores que quieren una sola dirección para sus modelos de IA local y herramientas MCP y conocer antes las carencias y ajustes de seguridad.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'agentgateway análisis',
    targetKeywords: [
      'agentgateway análisis',
      'agentgateway ollama',
      'instalar agentgateway',
      'agentgateway mcp gateway',
      'agentgateway mac',
      'gateway de ia open source',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**Agentgateway es una pasarela, no ejecuta modelos: reenvía las peticiones a los modelos y herramientas que ya tienes.** **La versión 1.8.1 no incluye binario para Mac Intel, solo para Apple silicon.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar Agentgateway en un Mac con Intel?',
        answer: 'No con un binario precompilado de la versión 1.8.1. Los [archivos de la versión](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) incluyen macOS para Apple silicon, Linux y Windows, pero ningún archivo darwin-amd64.',
        bullets: [
          'El script de instalación menciona darwin-amd64 como plataforma admitida; revisa los archivos publicados.',
          'Hay una imagen de contenedor para Docker.',
          'Compilar desde el código fuente es la otra vía que indica el proyecto.',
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
        label: 'Antes de instalar Agentgateway',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Agentgateway?',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgateway es un proxy de código abierto con un único punto de acceso para proveedores de LLM, servidores de modelos locales y herramientas MCP.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas junto a tus aplicaciones, le indicas dónde están los modelos y herramientas y apuntas las aplicaciones a él.',
          },
        ],
        items: [
          'Versión estable actual: 1.8.1, publicada el 1 de diciembre de 2026; último cambio visto en el repositorio el 24 de diciembre de 2026.',
          'Licencia: Apache 2.0.',
          'Modelos locales: proveedor Ollama integrado, puerto 11434 por defecto.',
          'Tráfico: LLM, MCP, A2A y enrutado hacia modelos autoalojados en Kubernetes.',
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
        title: 'Antes de instalar Agentgateway',
        content: '**Revisa estos puntos antes de elegirlo.**',
        items: [
          'Mac: los [archivos de 1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) no contienen versión para Intel.',
          'Acceso: el [ejemplo de Ollama](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) no configura autenticación; añade claves de API, JWT u OAuth antes de que otros equipos lleguen al puerto.',
          'Interfaz de administración: según la documentación, la dirección admin del puerto 15000 solo acepta conexiones locales.',
          'Actualizaciones: el repositorio publica [avisos de seguridad](https://github.com/agentgateway/agentgateway/security/advisories), el más reciente visto es del 1 de diciembre de 2026; usa una versión actual.',
          'Qué añade esta página: la carencia de plataforma, el puerto abierto y cuatro alternativas en un solo lugar.',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: '¿Qué es Agentgateway?',
        content: [
          '**El README describe Agentgateway como un proxy que aporta seguridad, observabilidad y gobierno entre agentes, LLM y herramientas.** Se apoya en los protocolos MCP y A2A y tiene interfaz web.',
          'Puede ejecutarse como un único binario con un archivo YAML o en Kubernetes con su controlador y la Gateway API.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Usa el script de instalación, descarga un binario o ejecuta la imagen de contenedor.**',
        ],
        columns: [
          'Elemento',
          'Detalle',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalle: '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            Elemento: 'macOS y Linux',
            Detalle: 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            Elemento: 'Windows',
            Detalle: 'agentgateway-windows-amd64.exe en las [versiones de GitHub](https://github.com/agentgateway/agentgateway/releases)',
          },
          {
            Elemento: 'Docker',
            Detalle: 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            Elemento: 'Precio',
            Detalle: 'Gratis; código con Apache 2.0',
          },
        ],
        note: 'Hace falta un terminal. Los pasos para binario y Docker están en la [documentación](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/).',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente procede de la documentación y el repositorio del proyecto; nada se ha probado.**',
        ],
        items: [
          'Una API compatible con OpenAI delante de proveedores como OpenAI, Anthropic, Gemini y Bedrock, además de Ollama.',
          'Conmutación por error, balanceo de carga y control de presupuesto o gasto para el tráfico LLM.',
          'Federación de herramientas MCP por stdio, HTTP, SSE y Streamable HTTP.',
          'Barreras de seguridad, reglas de acceso en CEL, límites de peticiones y salida OpenTelemetry.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**El destino de los prompts depende de los backends que configures.** Con solo un backend Ollama, las peticiones quedan en tu equipo o red; con un proveedor en la nube, se envían a ese proveedor a través de la pasarela.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** equipos que quieren un único punto de reglas para modelos de IA local y herramientas MCP.',
          '**Encaja:** usuarios de Kubernetes que buscan enrutado según la inferencia.',
          '**No encaja:** si solo chateas con un modelo local o necesitas un binario para Mac Intel.',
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
            App: '[LiteLLM](/es/power-local-llm/litellm-review)',
            'En qué se diferencia': 'Un proxy en Python para más de 100 API de proveedores con control de costes.',
          },
          {
            App: '[Plano](/es/power-local-llm/plano-review)',
            'En qué se diferencia': 'Un proxy basado en Envoy con enrutado de modelos y barreras de seguridad.',
          },
          {
            App: '[Olla](/es/power-local-llm/olla-review)',
            'En qué se diferencia': 'Un balanceador pequeño con conmutación por error para servidores de modelos propios.',
          },
          {
            App: '[Inference Gateway](/es/power-local-llm/inference-gateway-review)',
            'En qué se diferencia': 'Una dirección compatible con OpenAI para API en la nube y Ollama o llama.cpp locales.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a Agentgateway.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Agentgateway ejecuta modelos?',
            a: 'No. Reenvía peticiones, así que sigues necesitando un servidor como Ollama o una cuenta de proveedor.',
          },
          {
            q: '¿Dónde se abre la interfaz web?',
            a: 'La documentación la muestra en localhost, puerto 15000, o 4000 si se arranca sin archivo de configuración.',
          },
          {
            q: '¿Funciona en Windows?',
            a: 'La versión 1.8.1 incluye un ejecutable Windows amd64; no hay archivo para Windows Arm en esa versión.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Agentgateway es una pasarela amplia y orientada a políticas para quien ya tiene servidores de modelos o herramientas MCP. Hay binarios para Apple silicon, Linux y Windows; en Mac Intel toca el contenedor o compilar. Activa la autenticación antes de compartirlo en una red.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — web del proyecto, leída el 25 de diciembre de 2026.',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README, funciones y licencia.',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — binarios publicados, 1 de diciembre de 2026.',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — configuración de modelos locales.',
          '[Install script](https://agentgateway.dev/install) — lista de plataformas del script.',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[LiteLLM](/es/power-local-llm/litellm-review) — Un proxy en Python para más de 100 API de proveedores con control de costes.',
          '[Plano](/es/power-local-llm/plano-review) — Un proxy basado en Envoy con enrutado de modelos y barreras de seguridad.',
          '[Olla](/es/power-local-llm/olla-review) — Un balanceador pequeño con conmutación por error para servidores de modelos propios.',
          '[Inference Gateway](/es/power-local-llm/inference-gateway-review) — Una dirección compatible con OpenAI para API en la nube y Ollama o llama.cpp locales.',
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
    title: 'Análise do Agentgateway: 1.8.1 sem binário Mac Intel',
    seoTitle: 'Análise do Agentgateway: 1.8.1 sem binário Mac Intel',
    intro: 'O Agentgateway é um proxy com licença Apache 2.0 para tráfego de LLM, MCP e entre agentes, descrito pelo projeto como um projeto da Linux Foundation. Esta análise se baseia no [site do projeto](https://agentgateway.dev), na documentação, no repositório e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Agentgateway.',
    metaDescription: 'O Agentgateway reúne Ollama e ferramentas MCP atrás de uma API, mas a versão 1.8.1 não tem binário para Mac Intel. Instalação, portas e alternativas.',
    twitterDescription: 'Análise do Agentgateway: falta o binário para Mac Intel, como ligar o Ollama e o que proteger antes de abrir a porta.',
    audience: 'Desenvolvedores que querem um só endereço para modelos de IA local e ferramentas MCP e saber antes das lacunas e padrões de segurança.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'agentgateway análise',
    targetKeywords: [
      'agentgateway análise',
      'agentgateway ollama',
      'instalar agentgateway',
      'agentgateway mcp gateway',
      'agentgateway mac',
      'gateway de ia open source',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**O Agentgateway é um gateway e não executa modelos: ele encaminha pedidos aos modelos e ferramentas que você já tem.** **A versão 1.8.1 não tem binário para Mac Intel, só para Apple silicon.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso rodar o Agentgateway em um Mac com Intel?',
        answer: 'Não com um binário pronto da versão 1.8.1. Os [arquivos da versão](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) incluem macOS para Apple silicon, Linux e Windows, mas nenhum arquivo darwin-amd64.',
        bullets: [
          'O script de instalação cita darwin-amd64 como plataforma suportada; confira os arquivos publicados.',
          'Há uma imagem de contêiner para Docker.',
          'Compilar a partir do código é o outro caminho indicado pelo projeto.',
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
        label: 'Antes de instalar o Agentgateway',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Agentgateway?',
        anchor: 'what-is-agentgateway',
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
            text: 'O Agentgateway é um proxy de código aberto com um único ponto de acesso para provedores de LLM, servidores de modelos locais e ferramentas MCP.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa ao lado dos apps, informa onde estão os modelos e ferramentas e aponta os apps para ele.',
          },
        ],
        items: [
          'Versão estável atual: 1.8.1, de 1 de dezembro de 2026; última mudança vista no repositório em 24 de dezembro de 2026.',
          'Licença: Apache 2.0.',
          'Modelos locais: provedor Ollama integrado, porta 11434 por padrão.',
          'Tráfego: LLM, MCP, A2A e roteamento para modelos auto-hospedados no Kubernetes.',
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
        title: 'Antes de instalar o Agentgateway',
        content: '**Confira estes pontos antes de escolher.**',
        items: [
          'Mac: os [arquivos da 1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) não trazem versão para Intel.',
          'Acesso: o [exemplo com Ollama](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) não define autenticação; adicione chaves de API, JWT ou OAuth antes que outros aparelhos alcancem a porta.',
          'Interface de administração: segundo a documentação, o endereço admin na porta 15000 só aceita conexões locais.',
          'Atualizações: o repositório publica [avisos de segurança](https://github.com/agentgateway/agentgateway/security/advisories), o mais recente visto é de 1 de dezembro de 2026; use uma versão atual.',
          'O que esta página acrescenta: a lacuna de plataforma, a porta aberta e quatro alternativas num só lugar.',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'O que é o Agentgateway?',
        content: [
          '**O README descreve o Agentgateway como um proxy com segurança, observabilidade e governança entre agentes, LLMs e ferramentas.** Ele usa os protocolos MCP e A2A e tem interface web.',
          'Pode rodar como um binário único com um arquivo YAML ou no Kubernetes, com controlador próprio e a Gateway API.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Use o script de instalação, baixe um binário ou execute a imagem de contêiner.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            Item: 'macOS e Linux',
            Detalhes: 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            Item: 'Windows',
            Detalhes: 'agentgateway-windows-amd64.exe nas [versões do GitHub](https://github.com/agentgateway/agentgateway/releases)',
          },
          {
            Item: 'Docker',
            Detalhes: 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            Item: 'Preço',
            Detalhes: 'Gratuito; código sob Apache 2.0',
          },
        ],
        note: 'É preciso um terminal. Os passos para binário e Docker estão na [documentação](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/).',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem da documentação e do repositório do projeto; nada foi testado.**',
        ],
        items: [
          'Uma API compatível com OpenAI na frente de provedores como OpenAI, Anthropic, Gemini e Bedrock, além do Ollama.',
          'Failover, balanceamento de carga e controle de orçamento ou gastos para o tráfego de LLM.',
          'Federação de ferramentas MCP por stdio, HTTP, SSE e Streamable HTTP.',
          'Guardrails, regras de acesso em CEL, limites de taxa e saída OpenTelemetry.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**O destino dos prompts depende dos backends configurados.** Só com um backend Ollama, os pedidos ficam na sua máquina ou rede; com um provedor em nuvem, eles são enviados a ele pelo gateway.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** equipes que querem um ponto único de regras para modelos de IA local e ferramentas MCP.',
          '**Serve bem:** usuários de Kubernetes que querem roteamento ciente da inferência.',
          '**Serve mal:** se você só conversa com um modelo local ou precisa de binário para Mac Intel.',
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
            App: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            'Em que difere': 'Um proxy em Python para mais de 100 APIs de provedores com controle de custos.',
          },
          {
            App: '[Plano](/pt/power-local-llm/plano-review)',
            'Em que difere': 'Um proxy baseado em Envoy com roteamento de modelos e guardrails.',
          },
          {
            App: '[Olla](/pt/power-local-llm/olla-review)',
            'Em que difere': 'Um balanceador pequeno com failover para servidores de modelos próprios.',
          },
          {
            App: '[Inference Gateway](/pt/power-local-llm/inference-gateway-review)',
            'Em que difere': 'Um endereço compatível com OpenAI para APIs em nuvem e Ollama ou llama.cpp locais.',
          },
        ],
        note: 'Recursos e licenças mudam; confira cada projeto. Nenhum foi testado em comparação com o Agentgateway.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Agentgateway executa modelos?',
            a: 'Não. Ele encaminha pedidos, então você ainda precisa de um servidor como o Ollama ou de uma conta em um provedor.',
          },
          {
            q: 'Onde a interface web abre?',
            a: 'A documentação mostra localhost, porta 15000, ou 4000 quando iniciado sem arquivo de configuração.',
          },
          {
            q: 'Funciona no Windows?',
            a: 'A versão 1.8.1 inclui um executável Windows amd64; não há arquivo para Windows Arm nessa versão.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Agentgateway é um gateway amplo, voltado a políticas, para quem já opera servidores de modelos ou ferramentas MCP. Há binários para Apple silicon, Linux e Windows; no Mac Intel, use o contêiner ou compile. Ative a autenticação antes de compartilhá-lo na rede.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — site do projeto, lido em 25 de dezembro de 2026.',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README, recursos e licença.',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — binários publicados, 1 de dezembro de 2026.',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — configuração de modelos locais.',
          '[Install script](https://agentgateway.dev/install) — lista de plataformas no script.',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[LiteLLM](/pt/power-local-llm/litellm-review) — Um proxy em Python para mais de 100 APIs de provedores com controle de custos.',
          '[Plano](/pt/power-local-llm/plano-review) — Um proxy baseado em Envoy com roteamento de modelos e guardrails.',
          '[Olla](/pt/power-local-llm/olla-review) — Um balanceador pequeno com failover para servidores de modelos próprios.',
          '[Inference Gateway](/pt/power-local-llm/inference-gateway-review) — Um endereço compatível com OpenAI para APIs em nuvem e Ollama ou llama.cpp locais.',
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
    title: 'Agentgateway 1.8.1：Intel Mac版は未配布',
    seoTitle: 'Agentgateway 1.8.1：Intel Mac版は未配布',
    intro: 'AgentgatewayはLLM、MCP、エージェント間通信向けのApache 2.0ライセンスのプロキシで、プロジェクトはLinux Foundationのプロジェクトと説明しています。本レビューは[公式サイト](https://agentgateway.dev)、ドキュメント、リポジトリ、リリースを2026年12月25日に確認したもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'AgentgatewayはOllamaとMCPツールを一つのAPIにまとめますが、リリース1.8.1にはIntel Mac版バイナリがありません。導入手順、ポート設定、代替も紹介。',
    twitterDescription: 'Agentgatewayレビュー：Intel Mac版がない点、Ollamaの設定、ポートを公開する前の対策。',
    audience: 'ローカルAIのモデルとMCPツールを一つの窓口にまとめたい開発者で、対応状況とセキュリティ既定値を先に知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Agentgateway レビュー',
    targetKeywords: [
      'Agentgateway レビュー',
      'agentgateway ollama',
      'agentgateway インストール',
      'agentgateway mcp ゲートウェイ',
      'agentgateway mac',
      'オープンソース AIゲートウェイ',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**Agentgatewayはモデルを動かすソフトではなく、手元のモデルやツールへリクエストを中継するゲートウェイです。** **リリース1.8.1のmacOS版はAppleシリコン向けのみで、Intel Mac版はありません。**',
    quickAnswerTop: {
      ja: {
        question: 'Intel MacでAgentgatewayは使えますか？',
        answer: 'リリース1.8.1のビルド済みバイナリでは使えません。[配布ファイル](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1)にはAppleシリコン向けmacOS、Linux、Windows版があり、darwin-amd64版はありません。',
        bullets: [
          'インストールスクリプトは対応プラットフォームにdarwin-amd64を挙げているため、配布ファイルの確認が必要です。',
          'Docker向けのコンテナイメージが公開されています。',
          'ソースからのビルドがもう一つの方法です。',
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
        label: 'Agentgatewayをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Agentgatewayとは',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgatewayは、LLMプロバイダー、ローカルのモデルサーバー、MCPツールを一つの接続先にまとめるオープンソースのプロキシです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリの隣で動かし、モデルとツールの場所を設定して、アプリの接続先をここに向けます。',
          },
        ],
        items: [
          '現行の安定版は2026年12月1日公開の1.8.1。リポジトリで確認した最後の変更は2026年12月24日。',
          'ライセンス：Apache 2.0。',
          'ローカルモデル：Ollama用の組み込みプロバイダー（既定ポート11434）。',
          '対応通信：LLM、MCP、A2A、Kubernetes上の自己ホストモデルへのルーティング。',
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
        title: 'Agentgatewayをインストールする前に',
        content: '**選ぶ前に次の点を確認してください。**',
        items: [
          'Mac：[1.8.1の配布ファイル](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1)にIntel版はありません。',
          'アクセス：[Ollamaの設定例](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/)は認証を設定していません。他の端末から届くようにする前に、APIキー、JWT、OAuthなどを設定してください。',
          '管理画面：ドキュメントによると、15000番の管理アドレスはローカル接続のみを受け付けます。',
          '更新：リポジトリは[セキュリティ勧告](https://github.com/agentgateway/agentgateway/security/advisories)を公開しています（確認できた最新は2026年12月1日）。最新版を使ってください。',
          'このページの付加情報：プラットフォームの抜け、ポート公開の注意、4つの代替。',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'Agentgatewayとは',
        content: [
          '**READMEはAgentgatewayを、エージェントとLLM・ツール・エージェント間の通信にセキュリティ、可観測性、ガバナンスを加えるプロキシと説明しています。** MCPとA2Aに基づき、Web UIを備えます。',
          'YAMLファイルで動く単一バイナリとしても、専用コントローラーとGateway APIを使うKubernetes構成でも動きます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストールスクリプト、バイナリのダウンロード、コンテナイメージのいずれかで導入します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            '項目': 'macOS・Linux',
            '内容': 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            '項目': 'Windows',
            '内容': '[GitHubリリース](https://github.com/agentgateway/agentgateway/releases)のagentgateway-windows-amd64.exe',
          },
          {
            '項目': 'Docker',
            '内容': 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            '項目': '価格',
            '内容': '無料（ソースはApache 2.0）',
          },
        ],
        note: 'ターミナル操作が必要です。バイナリとDockerの手順は[ドキュメント](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/)にあります。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下はプロジェクトのドキュメントとリポジトリに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          'OpenAI、Anthropic、Gemini、Bedrockなどのプロバイダーと、Ollamaの前に置くOpenAI互換API。',
          'LLM通信のフェイルオーバー、負荷分散、予算・支出の管理。',
          'stdio、HTTP、SSE、Streamable HTTPでのMCPツール統合。',
          'ガードレール、CELによるアクセス規則、レート制限、OpenTelemetry出力。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**プロンプトの送り先は設定したバックエンドで決まります。** Ollamaだけなら自分の端末やネットワーク内で完結し、クラウドプロバイダーを設定するとゲートウェイ経由でそこへ送られます。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**ローカルAIのモデルとMCPツールの規則を一か所で管理したいチーム。',
          '**向いている：**推論状況を考慮したルーティングが欲しいKubernetes利用者。',
          '**向いていない：**ローカルモデル1つとのチャットだけの人、Intel Mac用バイナリが必要な人。',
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
            'アプリ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '違い': '100以上のプロバイダーAPIに対応し、コスト管理を備えるPython製プロキシ。',
          },
          {
            'アプリ': '[Plano](/ja/power-local-llm/plano-review)',
            '違い': 'Envoyベースでモデルルーティングとガードレールを持つプロキシ。',
          },
          {
            'アプリ': '[Olla](/ja/power-local-llm/olla-review)',
            '違い': '自己ホストのモデルサーバー向けの小型フェイルオーバー型ロードバランサー。',
          },
          {
            'アプリ': '[Inference Gateway](/ja/power-local-llm/inference-gateway-review)',
            '違い': 'クラウドAPIとローカルのOllamaやllama.cppを一つのOpenAI互換アドレスにまとめます。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。Agentgatewayとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Agentgatewayはモデルを実行しますか？',
            a: 'いいえ。中継するだけなので、Ollamaなどのモデルサーバーかプロバイダーのアカウントが必要です。',
          },
          {
            q: 'Web UIはどこで開きますか？',
            a: 'ドキュメントではlocalhostの15000番、設定ファイルなしで起動した場合は4000番です。',
          },
          {
            q: 'Windowsで動きますか？',
            a: '1.8.1にはWindows amd64版の実行ファイルがありますが、Windows Arm版はありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Agentgatewayは、すでにモデルサーバーやMCPツールを運用している人向けの、規則管理を重視した多機能ゲートウェイです。Appleシリコン、Linux、Windows用のバイナリはありますが、Intel Macではコンテナかソースビルドを想定してください。ネットワークに公開する前に認証を有効にしましょう。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — 公式サイト（2026年12月25日確認）。',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README、機能、ライセンス。',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — 配布バイナリ（2026年12月1日）。',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — ローカルモデルの設定。',
          '[Install script](https://agentgateway.dev/install) — スクリプト内のプラットフォーム一覧。',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — 公開された勧告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLM](/ja/power-local-llm/litellm-review) — 100以上のプロバイダーAPIに対応し、コスト管理を備えるPython製プロキシ。',
          '[Plano](/ja/power-local-llm/plano-review) — Envoyベースでモデルルーティングとガードレールを持つプロキシ。',
          '[Olla](/ja/power-local-llm/olla-review) — 自己ホストのモデルサーバー向けの小型フェイルオーバー型ロードバランサー。',
          '[Inference Gateway](/ja/power-local-llm/inference-gateway-review) — クラウドAPIとローカルのOllamaやllama.cppを一つのOpenAI互換アドレスにまとめます。',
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
    title: 'Agentgateway 1.8.1：没有Intel Mac版',
    seoTitle: 'Agentgateway 1.8.1：没有Intel Mac版',
    intro: 'Agentgateway是采用Apache 2.0许可证、用于LLM、MCP和智能体间流量的代理，项目称其为Linux Foundation项目。本评测依据[项目官网](https://agentgateway.dev)、文档、代码仓库和发布记录撰写，资料查阅于2026年12月25日；PromptQuorum未安装也未测试过Agentgateway。',
    metaDescription: 'Agentgateway把Ollama和MCP工具统一到一个API之后，但1.8.1版本没有提供Intel Mac二进制文件。本文说明安装方式、端口与认证注意事项和可替代方案。',
    twitterDescription: 'Agentgateway评测：缺少Intel Mac版本、Ollama接入方法，以及开放端口前应做的防护。',
    audience: '希望用一个地址统一管理本地AI模型和MCP工具、并想事先了解平台缺口和安全默认值的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Agentgateway 评测',
    targetKeywords: [
      'Agentgateway 评测',
      'agentgateway ollama',
      'agentgateway 安装',
      'agentgateway mcp 网关',
      'agentgateway mac',
      '开源AI网关',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**Agentgateway是网关而不是模型运行器：它把请求转发给你已有的模型和工具。** **1.8.1版本只有Apple芯片的macOS构建，没有Intel Mac二进制文件。**',
    quickAnswerTop: {
      zh: {
        question: 'Intel Mac能运行Agentgateway吗？',
        answer: '用1.8.1的预编译文件不行。[发布文件](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1)包含Apple芯片版macOS、Linux和Windows，但没有darwin-amd64文件。',
        bullets: [
          '安装脚本把darwin-amd64列为受支持平台，使用前请核对发布文件。',
          '项目发布了供Docker使用的容器镜像。',
          '另一条途径是从源码构建。',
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
        label: '安装Agentgateway之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Agentgateway是什么？',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgateway是开源代理，为LLM服务商、本地模型服务器和MCP工具提供统一入口。',
          },
          {
            type: 'plain-terms',
            text: '在应用旁运行它，告诉它模型和工具在哪里，再让应用连接到它。',
          },
        ],
        items: [
          '当前稳定版为2026年12月1日发布的1.8.1；仓库最近一次变更见于2026年12月24日。',
          '许可证：Apache 2.0。',
          '本地模型：内置Ollama提供方，默认端口11434。',
          '流量类型：LLM、MCP、A2A，以及在Kubernetes上路由到自托管模型。',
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
        title: '安装Agentgateway之前',
        content: '**选用前请先核对以下几点。**',
        items: [
          'Mac：[1.8.1发布文件](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1)中没有Intel版本。',
          '访问控制：[Ollama示例](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/)未设置认证；在让其他设备访问端口之前，请配置API密钥、JWT或OAuth。',
          '管理界面：文档称15000端口的管理地址只接受本机连接。',
          '更新：仓库发布[安全公告](https://github.com/agentgateway/agentgateway/security/advisories)，所见最新一条日期为2026年12月1日，请使用较新版本。',
          '本页补充：平台缺口、开放端口注意事项和四个替代方案。',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'Agentgateway是什么？',
        content: [
          '**README称Agentgateway是为智能体与LLM、工具及其他智能体之间通信提供安全、可观测与治理的代理。** 它基于MCP和A2A协议，并带有网页界面。',
          '既可作为由YAML文件驱动的单一二进制文件运行，也可通过自带控制器和Gateway API部署在Kubernetes上。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可用安装脚本、下载二进制文件或运行容器镜像。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            '项目': 'macOS和Linux',
            '说明': 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            '项目': 'Windows',
            '说明': '[GitHub发布页](https://github.com/agentgateway/agentgateway/releases)中的agentgateway-windows-amd64.exe',
          },
          {
            '项目': 'Docker',
            '说明': 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            '项目': '价格',
            '说明': '免费；源码采用Apache 2.0',
          },
        ],
        note: '需要使用终端。二进制和Docker步骤见[文档](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/)。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: [
          '**以下内容来自项目文档和代码仓库，未经实测。**',
        ],
        items: [
          '在OpenAI、Anthropic、Gemini、Bedrock等服务商及Ollama之前提供兼容OpenAI的API。',
          '对LLM流量做故障转移、负载均衡以及预算或支出控制。',
          '通过stdio、HTTP、SSE和Streamable HTTP聚合MCP工具。',
          '护栏、CEL访问规则、限流和OpenTelemetry输出。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**提示词发往何处取决于你配置的后端。** 只用Ollama后端时请求留在本机或本地网络；配置了云服务商时，请求会经网关发给该服务商。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**希望在一处管理本地AI模型和MCP工具策略的团队。',
          '**适合：**需要按推理状态路由到自托管模型的Kubernetes用户。',
          '**不适合：**只和一个本地模型聊天，或必须要Intel Mac二进制文件的用户。',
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
            '应用': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '区别': '支持100多个服务商API并带成本统计的Python代理。',
          },
          {
            '应用': '[Plano](/zh/power-local-llm/plano-review)',
            '区别': '基于Envoy、带模型路由和护栏的代理。',
          },
          {
            '应用': '[Olla](/zh/power-local-llm/olla-review)',
            '区别': '为自托管模型服务器提供故障转移的小型负载均衡器。',
          },
          {
            '应用': '[Inference Gateway](/zh/power-local-llm/inference-gateway-review)',
            '区别': '把云API和本地Ollama或llama.cpp合到一个兼容OpenAI的地址。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。以上工具均未与Agentgateway做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Agentgateway会运行模型吗？',
            a: '不会。它只做转发，仍需要Ollama等模型服务器或服务商账户。',
          },
          {
            q: '网页界面在哪里打开？',
            a: '文档显示为localhost的15000端口；不带配置文件启动时为4000端口。',
          },
          {
            q: '支持Windows吗？',
            a: '1.8.1提供Windows amd64可执行文件，该版本没有Windows Arm文件。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Agentgateway是功能面广、以策略为重心的网关，适合已经在运行模型服务器或MCP工具的人。Apple芯片、Linux和Windows有二进制文件；Intel Mac需考虑容器或源码构建。在网络中共享前请先开启认证。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — 项目官网，查阅于2026年12月25日。',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README、功能与许可证。',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — 已发布的二进制文件，2026年12月1日。',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — 本地模型配置。',
          '[Install script](https://agentgateway.dev/install) — 脚本中的平台列表。',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — 已发布的公告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LiteLLM](/zh/power-local-llm/litellm-review) — 支持100多个服务商API并带成本统计的Python代理。',
          '[Plano](/zh/power-local-llm/plano-review) — 基于Envoy、带模型路由和护栏的代理。',
          '[Olla](/zh/power-local-llm/olla-review) — 为自托管模型服务器提供故障转移的小型负载均衡器。',
          '[Inference Gateway](/zh/power-local-llm/inference-gateway-review) — 把云API和本地Ollama或llama.cpp合到一个兼容OpenAI的地址。',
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
    title: 'مراجعة Agentgateway: الإصدار 1.8.1 بلا ملف Mac Intel',
    seoTitle: 'مراجعة Agentgateway: الإصدار 1.8.1 بلا ملف Mac Intel',
    intro: 'Agentgateway وسيط برخصة Apache 2.0 لحركة LLM وMCP وبين الوكلاء، ويصفه المشروع بأنه ضمن مشاريع Linux Foundation. تستند هذه المراجعة إلى [موقع المشروع](https://agentgateway.dev) ووثائقه ومستودعه وإصداراته، التي اطُّلع عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Agentgateway ولم تختبرها.',
    metaDescription: 'يجمع Agentgateway نماذج Ollama وأدوات MCP خلف واجهة واحدة، لكن الإصدار 1.8.1 بلا ملف تنفيذي لأجهزة Mac Intel. التثبيت والمنافذ والبدائل.',
    twitterDescription: 'مراجعة Agentgateway: غياب إصدار Mac Intel، وربط Ollama، وما يجب تأمينه قبل فتح المنفذ.',
    audience: 'مطوّرون يريدون عنواناً واحداً لنماذج الذكاء الاصطناعي المحلي وأدوات MCP ومعرفة الثغرات وإعدادات الأمان مسبقاً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Agentgateway',
    targetKeywords: [
      'مراجعة Agentgateway',
      'agentgateway ollama',
      'تثبيت agentgateway',
      'بوابة mcp',
      'agentgateway mac',
      'بوابة ذكاء اصطناعي مفتوحة المصدر',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**Agentgateway بوابة وليس مشغّل نماذج: يمرّر الطلبات إلى النماذج والأدوات الموجودة لديك.** **لا يتضمن الإصدار 1.8.1 ملفاً تنفيذياً لأجهزة Mac Intel، بل لمعالجات Apple silicon فقط.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Agentgateway على جهاز Mac بمعالج Intel؟',
        answer: 'ليس بملف جاهز من الإصدار 1.8.1. تتضمن [ملفات الإصدار](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) نظام macOS لمعالجات Apple silicon وLinux وWindows، دون ملف darwin-amd64.',
        bullets: [
          'يذكر سكربت التثبيت المنصة darwin-amd64 ضمن المدعومة، فتحقّق من ملفات الإصدار.',
          'تُنشر صورة حاوية لاستخدامها مع Docker.',
          'البناء من الشيفرة المصدرية هو المسار الآخر.',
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
        label: 'قبل تثبيت Agentgateway',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Agentgateway؟',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgateway وسيط مفتوح المصدر يوفّر نقطة وصول واحدة لمزوّدي LLM وخوادم النماذج المحلية وأدوات MCP.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله بجانب تطبيقاتك، وتحدد له النماذج والأدوات، ثم توجّه التطبيقات إليه.',
          },
        ],
        items: [
          'الإصدار المستقر الحالي 1.8.1 بتاريخ 1 ديسمبر 2026؛ وآخر تغيير في المستودع رُصد في 24 ديسمبر 2026.',
          'الرخصة: Apache 2.0.',
          'النماذج المحلية: مزوّد Ollama مدمج، بالمنفذ 11434 افتراضياً.',
          'أنواع الحركة: LLM وMCP وA2A والتوجيه إلى نماذج مستضافة ذاتياً على Kubernetes.',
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
        title: 'قبل تثبيت Agentgateway',
        content: '**تحقّق من هذه النقاط قبل اختياره.**',
        items: [
          'Mac: لا تحتوي [ملفات 1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) على إصدار Intel.',
          'الوصول: [مثال Ollama](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) لا يضبط أي مصادقة؛ أضف مفاتيح API أو JWT أو OAuth قبل أن تصل أجهزة أخرى إلى المنفذ.',
          'واجهة الإدارة: تذكر الوثائق أن عنوان الإدارة على المنفذ 15000 يقبل الاتصالات المحلية فقط.',
          'التحديثات: ينشر المستودع [تنبيهات أمنية](https://github.com/agentgateway/agentgateway/security/advisories)، وأحدثها المطّلع عليه بتاريخ 1 ديسمبر 2026، فاستخدم إصداراً حديثاً.',
          'ما تضيفه هذه الصفحة: نقص المنصة، ومسألة المنفذ المفتوح، وأربعة بدائل.',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'ما هو Agentgateway؟',
        content: [
          '**يصف ملف README أداة Agentgateway بأنها وسيط يوفّر الأمان والمراقبة والحوكمة للاتصال بين الوكلاء والنماذج والأدوات.** وتعتمد على بروتوكولي MCP وA2A ولها واجهة ويب.',
          'تعمل كملف تنفيذي واحد يُضبط بملف YAML، أو على Kubernetes بمتحكّم خاص وGateway API.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**استخدم سكربت التثبيت، أو نزّل ملفاً تنفيذياً، أو شغّل صورة الحاوية.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            'البند': 'macOS وLinux',
            'التفاصيل': 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            'البند': 'Windows',
            'التفاصيل': 'ملف agentgateway-windows-amd64.exe من [إصدارات GitHub](https://github.com/agentgateway/agentgateway/releases)',
          },
          {
            'البند': 'Docker',
            'التفاصيل': 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني؛ الشيفرة برخصة Apache 2.0',
          },
        ],
        note: 'يلزم استخدام الطرفية. خطوات الملف التنفيذي وDocker في [الوثائق](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/).',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مستمد من وثائق المشروع ومستودعه، ولم يُختبر أي منه.**',
        ],
        items: [
          'واجهة متوافقة مع OpenAI أمام مزوّدين مثل OpenAI وAnthropic وGemini وBedrock، إضافة إلى Ollama.',
          'تجاوز الأعطال وموازنة الحمل وضبط الميزانية أو الإنفاق لحركة LLM.',
          'دمج أدوات MCP عبر stdio وHTTP وSSE وStreamable HTTP.',
          'حواجز أمان وقواعد وصول بلغة CEL وحدود للمعدل ومخرجات OpenTelemetry.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**وجهة الأوامر النصية تحددها الخلفيات التي تضبطها.** مع خلفية Ollama وحدها تبقى الطلبات على جهازك أو شبكتك؛ ومع مزوّد سحابي تُرسل إليه عبر البوابة.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**مناسب:** للفرق التي تريد موضعاً واحداً لسياسات نماذج الذكاء الاصطناعي المحلي وأدوات MCP.',
          '**مناسب:** لمستخدمي Kubernetes الراغبين بتوجيه يراعي حالة الاستدلال.',
          '**غير مناسب:** إذا كنت تحاور نموذجاً محلياً واحداً أو تحتاج ملفاً تنفيذياً لأجهزة Mac Intel.',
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
            'التطبيق': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'أوجه الاختلاف': 'وسيط بلغة Python لأكثر من 100 واجهة مزوّدين مع تتبّع التكاليف.',
          },
          {
            'التطبيق': '[Plano](/ar/power-local-llm/plano-review)',
            'أوجه الاختلاف': 'وسيط مبني على Envoy بتوجيه للنماذج وحواجز أمان.',
          },
          {
            'التطبيق': '[Olla](/ar/power-local-llm/olla-review)',
            'أوجه الاختلاف': 'موازن حمل صغير بتجاوز أعطال لخوادم النماذج المستضافة ذاتياً.',
          },
          {
            'التطبيق': '[Inference Gateway](/ar/power-local-llm/inference-gateway-review)',
            'أوجه الاختلاف': 'عنوان واحد متوافق مع OpenAI للواجهات السحابية وOllama أو llama.cpp محلياً.',
          },
        ],
        note: 'تتغيّر الميزات والتراخيص، فتحقّق من كل مشروع. لم يُختبر أي منها مقابل Agentgateway.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يشغّل Agentgateway النماذج بنفسه؟',
            a: 'لا. يمرّر الطلبات فقط، فما زلت تحتاج خادم نماذج مثل Ollama أو حساباً لدى مزوّد.',
          },
          {
            q: 'أين تُفتح واجهة الويب؟',
            a: 'تعرضها الوثائق على localhost بالمنفذ 15000، أو 4000 عند التشغيل دون ملف إعداد.',
          },
          {
            q: 'هل يعمل على Windows؟',
            a: 'يتضمن الإصدار 1.8.1 ملفاً لنظام Windows amd64، ولا ملف فيه لمعالجات Windows Arm.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Agentgateway بوابة واسعة تركّز على السياسات لمن يشغّل بالفعل خوادم نماذج أو أدوات MCP. تتوفر ملفات جاهزة لمعالجات Apple silicon وLinux وWindows؛ أما Mac Intel فاعتمد الحاوية أو البناء من المصدر. فعّل المصادقة قبل مشاركتها على الشبكة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — موقع المشروع، اطُّلع عليه في 25 ديسمبر 2026.',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — ملف README والميزات والرخصة.',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — الملفات المنشورة، 1 ديسمبر 2026.',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — إعداد النماذج المحلية.',
          '[Install script](https://agentgateway.dev/install) — قائمة المنصات في السكربت.',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — التنبيهات المنشورة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[LiteLLM](/ar/power-local-llm/litellm-review) — وسيط بلغة Python لأكثر من 100 واجهة مزوّدين مع تتبّع التكاليف.',
          '[Plano](/ar/power-local-llm/plano-review) — وسيط مبني على Envoy بتوجيه للنماذج وحواجز أمان.',
          '[Olla](/ar/power-local-llm/olla-review) — موازن حمل صغير بتجاوز أعطال لخوادم النماذج المستضافة ذاتياً.',
          '[Inference Gateway](/ar/power-local-llm/inference-gateway-review) — عنوان واحد متوافق مع OpenAI للواجهات السحابية وOllama أو llama.cpp محلياً.',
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
    title: 'Agentgateway 1.8.1: Intel Mac 바이너리 없음',
    seoTitle: 'Agentgateway 1.8.1: Intel Mac 바이너리 없음',
    intro: 'Agentgateway는 LLM, MCP, 에이전트 간 트래픽을 위한 Apache 2.0 라이선스 프록시이며, 프로젝트는 Linux Foundation 프로젝트라고 소개합니다. 이 리뷰는 [프로젝트 웹사이트](https://agentgateway.dev), 문서, 저장소, 릴리스를 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 Agentgateway를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Agentgateway는 Ollama와 MCP 도구를 하나의 API로 묶지만 1.8.1 릴리스에는 Intel Mac 바이너리가 없습니다. 설치 방법, 포트 보안, 대안을 정리합니다.',
    twitterDescription: 'Agentgateway 리뷰: 빠진 Intel Mac 빌드, Ollama 연결, 포트를 열기 전에 챙길 보안.',
    audience: '로컬 AI 모델과 MCP 도구를 한 주소로 묶고 싶고, 플랫폼 공백과 보안 기본값을 먼저 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Agentgateway 리뷰',
    targetKeywords: [
      'Agentgateway 리뷰',
      'agentgateway ollama',
      'agentgateway 설치',
      'agentgateway mcp 게이트웨이',
      'agentgateway mac',
      '오픈소스 AI 게이트웨이',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux server',
    ],
    leadAnswerBlock: '**Agentgateway는 모델 실행기가 아니라, 이미 있는 모델과 도구로 요청을 전달하는 게이트웨이입니다.** **1.8.1 릴리스의 macOS 빌드는 Apple Silicon용뿐이며 Intel Mac 바이너리는 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Intel Mac에서 Agentgateway를 실행할 수 있습니까?',
        answer: '1.8.1의 빌드된 바이너리로는 할 수 없습니다. [릴리스 파일](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1)에는 Apple Silicon용 macOS, Linux, Windows가 있고 darwin-amd64 파일은 없습니다.',
        bullets: [
          '설치 스크립트는 darwin-amd64를 지원 플랫폼으로 적고 있으므로 릴리스 파일을 확인해야 합니다.',
          'Docker용 컨테이너 이미지가 배포됩니다.',
          '다른 방법은 소스에서 직접 빌드하는 것입니다.',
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
        label: 'Agentgateway 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Agentgateway란?',
        anchor: 'what-is-agentgateway',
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
            text: 'Agentgateway는 LLM 제공업체, 로컬 모델 서버, MCP 도구를 하나의 엔드포인트로 묶는 오픈소스 프록시입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱 옆에서 실행하고 모델과 도구의 위치를 알려 준 뒤, 앱이 이곳에 접속하도록 설정합니다.',
          },
        ],
        items: [
          '현재 안정 버전은 2026년 12월 1일 공개된 1.8.1이며, 저장소에서 확인한 마지막 변경일은 2026년 12월 24일입니다.',
          '라이선스: Apache 2.0.',
          '로컬 모델: 기본 포트 11434를 쓰는 Ollama 내장 제공자.',
          '트래픽 유형: LLM, MCP, A2A, Kubernetes의 자체 호스팅 모델 라우팅.',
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
        title: 'Agentgateway 설치 전에',
        content: '**선택하기 전에 다음 항목을 확인해야 합니다.**',
        items: [
          'Mac: [1.8.1 파일](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1)에는 Intel 빌드가 없습니다.',
          '접근 제어: [Ollama 예시](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/)에는 인증 설정이 없습니다. 다른 기기가 포트에 접속하기 전에 API 키, JWT, OAuth를 설정해야 합니다.',
          '관리 화면: 문서에 따르면 15000번 관리 주소는 로컬 연결만 받습니다.',
          '업데이트: 저장소는 [보안 권고](https://github.com/agentgateway/agentgateway/security/advisories)를 게시하며, 확인한 최신 항목은 2026년 12월 1일자입니다. 최신 버전을 사용해야 합니다.',
          '이 페이지가 더하는 것: 플랫폼 공백, 열린 포트 주의점, 네 가지 대안.',
        ],
      },
      overview: {
        id: 'what-is-agentgateway',
        title: 'Agentgateway란?',
        content: [
          '**README는 Agentgateway를 에이전트와 LLM, 도구, 다른 에이전트 사이의 통신에 보안, 관측, 거버넌스를 제공하는 프록시로 설명합니다.** MCP와 A2A 프로토콜에 기반하며 웹 UI가 있습니다.',
          'YAML 파일로 동작하는 단일 바이너리로 실행하거나, 전용 컨트롤러와 Gateway API를 사용해 Kubernetes에 배포할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**설치 스크립트, 바이너리 다운로드, 컨테이너 이미지 중 하나를 사용합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[agentgateway.dev](https://agentgateway.dev)',
          },
          {
            '항목': 'macOS·Linux',
            '내용': 'curl -sL https://agentgateway.dev/install | bash',
          },
          {
            '항목': 'Windows',
            '내용': '[GitHub 릴리스](https://github.com/agentgateway/agentgateway/releases)의 agentgateway-windows-amd64.exe',
          },
          {
            '항목': 'Docker',
            '내용': 'cr.agentgateway.dev/agentgateway:v1.8.1',
          },
          {
            '항목': '가격',
            '내용': '무료, 소스는 Apache 2.0',
          },
        ],
        note: '터미널이 필요합니다. 바이너리와 Docker 절차는 [문서](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/)에 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 내용은 프로젝트 문서와 저장소에 근거하며, 직접 시험하지는 않았습니다.**',
        ],
        items: [
          'OpenAI, Anthropic, Gemini, Bedrock 같은 제공업체와 Ollama 앞에 두는 OpenAI 호환 API.',
          'LLM 트래픽의 장애 조치, 부하 분산, 예산·지출 관리.',
          'stdio, HTTP, SSE, Streamable HTTP를 통한 MCP 도구 통합.',
          '가드레일, CEL 접근 규칙, 속도 제한, OpenTelemetry 출력.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**프롬프트가 어디로 가는지는 설정한 백엔드에 따라 달라집니다.** Ollama 백엔드만 쓰면 요청은 내 컴퓨터나 네트워크에 머물고, 클라우드 제공업체를 설정하면 게이트웨이를 거쳐 해당 업체로 전송됩니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 로컬 AI 모델과 MCP 도구의 정책을 한곳에서 관리하려는 팀.',
          '**적합:** 추론 상태를 고려한 라우팅이 필요한 Kubernetes 사용자.',
          '**부적합:** 로컬 모델 하나와 대화만 하거나 Intel Mac 바이너리가 필요한 경우.',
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
            '앱': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '차이점': '100개 이상의 제공업체 API를 지원하고 비용을 추적하는 Python 프록시.',
          },
          {
            '앱': '[Plano](/ko/power-local-llm/plano-review)',
            '차이점': 'Envoy 기반으로 모델 라우팅과 가드레일을 갖춘 프록시.',
          },
          {
            '앱': '[Olla](/ko/power-local-llm/olla-review)',
            '차이점': '자체 호스팅 모델 서버용 장애 조치 기능의 소형 부하 분산기.',
          },
          {
            '앱': '[Inference Gateway](/ko/power-local-llm/inference-gateway-review)',
            '차이점': '클라우드 API와 로컬 Ollama·llama.cpp를 OpenAI 호환 주소 하나로 묶습니다.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트에서 확인해야 합니다. Agentgateway와 비교 시험한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Agentgateway가 모델을 직접 실행합니까?',
            a: '아닙니다. 요청을 전달할 뿐이므로 Ollama 같은 모델 서버나 제공업체 계정이 필요합니다.',
          },
          {
            q: '웹 UI는 어디에서 열립니까?',
            a: '문서상 localhost의 15000번 포트이며, 설정 파일 없이 시작하면 4000번입니다.',
          },
          {
            q: 'Windows에서 작동합니까?',
            a: '1.8.1에는 Windows amd64 실행 파일이 있고, 해당 릴리스에 Windows Arm 파일은 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Agentgateway는 이미 모델 서버나 MCP 도구를 운영하는 사람을 위한, 정책 중심의 폭넓은 게이트웨이입니다. Apple Silicon, Linux, Windows용 바이너리는 있지만 Intel Mac은 컨테이너나 소스 빌드를 고려해야 합니다. 네트워크에 공유하기 전에 인증을 켜야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[agentgateway.dev](https://agentgateway.dev) — 프로젝트 웹사이트, 2026년 12월 25일 확인.',
          '[agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) — README, 기능, 라이선스.',
          '[Release v1.8.1](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1) — 배포된 바이너리, 2026년 12월 1일.',
          '[Ollama provider docs](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/ollama/) — 로컬 모델 설정.',
          '[Install script](https://agentgateway.dev/install) — 스크립트의 플랫폼 목록.',
          '[Security advisories](https://github.com/agentgateway/agentgateway/security/advisories) — 게시된 권고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LiteLLM](/ko/power-local-llm/litellm-review) — 100개 이상의 제공업체 API를 지원하고 비용을 추적하는 Python 프록시.',
          '[Plano](/ko/power-local-llm/plano-review) — Envoy 기반으로 모델 라우팅과 가드레일을 갖춘 프록시.',
          '[Olla](/ko/power-local-llm/olla-review) — 자체 호스팅 모델 서버용 장애 조치 기능의 소형 부하 분산기.',
          '[Inference Gateway](/ko/power-local-llm/inference-gateway-review) — 클라우드 API와 로컬 Ollama·llama.cpp를 OpenAI 호환 주소 하나로 묶습니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
