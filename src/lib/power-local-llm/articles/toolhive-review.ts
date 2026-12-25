// Power Local LLM — FeatureAppPost review: ToolHive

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
    title: 'ToolHive Needs Docker or Podman: Check Before Install',
    seoTitle: 'ToolHive Needs Docker or Podman: Check Before Install',
    intro: 'ToolHive is an Apache-2.0 platform from Stacklok for running MCP servers in containers, with a desktop app and a command line tool. This review is based on the [download page](https://stacklok.com/download/), documentation, repositories and releases, read on 25 December 2026; PromptQuorum has not installed or tested ToolHive.',
    metaDescription: 'ToolHive runs each MCP server in its own container, so you need Docker or Podman first. Setup, telemetry to switch off, security notes and rivals.',
    twitterDescription: 'ToolHive review: the container runtime it needs, what telemetry to switch off and when a rival fits better.',
    audience: 'Users of local AI clients who want MCP servers separated from the rest of their computer and want to know the prerequisites first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ToolHive review',
    targetKeywords: [
      'ToolHive review',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      'run mcp servers in containers',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    originalSource: 'https://stacklok.com/download/',
    nugget: {
      angle: 'Docker or Podman is required',
      fact: 'ToolHive needs a container runtime such as Docker, Podman, Colima or Rancher Desktop (experimental) before it can run MCP servers.',
      sourceUrl: 'https://docs.stacklok.com/toolhive/guides-ui/install',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**ToolHive installs MCP servers as isolated containers and connects them to your AI clients.** **It does not ship its own container engine: Docker, Podman, Colima or Rancher Desktop must be installed and running first.**',
    quickAnswerTop: {
      en: {
        question: 'Do you need Docker for ToolHive?',
        answer: 'You need a container runtime, not necessarily Docker. The [install guide](https://docs.stacklok.com/toolhive/guides-ui/install) names Docker, Podman, Colima and Rancher Desktop, the last one as experimental.',
        bullets: [
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) is on by default for local servers and covers HTTP and HTTPS traffic.',
          'The desktop app is offered for macOS, Windows and Linux; the command line tool is called thv.',
          'The [client compatibility page](https://docs.stacklok.com/toolhive/reference/client-compatibility) lists LM Studio 0.3.17 or later among the clients it can configure.',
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
        label: 'Before You Install ToolHive',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is ToolHive?',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHive is an open source tool that runs MCP servers in containers and hooks them up to AI clients.',
          },
          {
            type: 'plain-terms',
            text: 'Pick a tool server from a list, ToolHive starts it in its own box and tells your AI app where to find it.',
          },
        ],
        items: [
          'Desktop app 0.44.1 (16 December 2026) and CLI 0.82.0 (23 December 2026); last repository change seen 24 December 2026.',
          'Licence: Apache 2.0; Stacklok also sells a commercial Enterprise offering.',
          'Desktop: macOS on Apple silicon or Intel, Windows 10 or 11 (x64), Linux x86_64.',
          'Error and performance telemetry in the desktop app is on by default and can be turned off.',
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
        title: 'Before You Install ToolHive',
        content: '**Check these points before you choose it.**',
        items: [
          'Runtime: install and start Docker, Podman, Colima or Rancher Desktop first; see the [install guide](https://docs.stacklok.com/toolhive/guides-ui/install).',
          'Desktop telemetry: the docs say it uses Sentry, is anonymised and can be disabled in settings.',
          'CLI metrics: run thv config usage-metrics disable to opt out of anonymous usage metrics.',
          'Updates: Stacklok published [security advisories](https://github.com/stacklok/toolhive/security/advisories) in December 2026, one rated high; use the current release.',
          'What this page adds: the prerequisite, the telemetry switches and the client list together.',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'What Is ToolHive?',
        content: [
          '**ToolHive pairs a registry of MCP servers with a runner that starts each one in a container.** Secrets are managed by the tool instead of being written into client config files.',
          'The same project offers a gateway that combines several servers, a Kubernetes operator and an optimizer for tool discovery.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download the desktop app from the download page, or install the command line tool with Homebrew or WinGet.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Item: 'Desktop app',
            Details: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Item: 'CLI on macOS',
            Details: 'brew tap stacklok/tap && brew install thv',
          },
          {
            Item: 'CLI on Windows',
            Details: 'winget install stacklok.thv',
          },
          {
            Item: 'Price',
            Details: 'Open source core free; Enterprise is commercial',
          },
          {
            Item: 'Privacy policy',
            Details: '[Privacy policy](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'Start your container runtime before launching ToolHive.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project documentation and repository; none of it was tested.**',
        ],
        items: [
          'Registry of MCP servers you can start from the app or CLI.',
          'Per-server containers with default network isolation for local servers.',
          'Automatic configuration for supported clients such as Claude Code, Cursor and LM Studio.',
          'Secrets management and grouping of servers.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**MCP servers run on your machine in containers, but what they talk to depends on each server.** A server for an online service still sends data to that service, and a cloud model in your client receives tool results. Containers reduce the reach of a server; they are not a guarantee against misuse.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** people who try MCP servers from third parties and want them contained.',
          '**Good fit:** teams that already use Docker or Podman.',
          '**Poor fit:** machines where you cannot or do not want to run a container runtime.',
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
            App: '[MCPHub](/power-local-llm/mcphub-review)',
            'Where it differs': 'A browser dashboard that unifies many MCP servers behind one address.',
          },
          {
            App: '[Agentgateway](/power-local-llm/agentgateway-review)',
            'Where it differs': 'A network gateway that handles MCP, agent and LLM traffic.',
          },
          {
            App: '[LocalMCP](/power-local-llm/localmcp-review)',
            'Where it differs': 'A Mac App Store app that exposes your own Mac data as an MCP server.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against ToolHive.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does ToolHive include a language model?',
            a: 'No. It runs tool servers; the model lives in your AI client or local runner.',
          },
          {
            q: 'Is there a web version?',
            a: 'This review covers the desktop app and CLI; the repositories also describe a Kubernetes operator for server deployments.',
          },
          {
            q: 'Does ToolHive work with LM Studio?',
            a: 'The compatibility page lists LM Studio 0.3.17 or later with automatic configuration.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ToolHive suits users who want MCP servers isolated and managed in one app, and who accept a container runtime as a prerequisite. Check the telemetry setting after installing, and keep it current given the recent advisories.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — download page, read 25 December 2026.',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — README and releases.',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — platforms and runtime requirements.',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — default isolation and its scope.',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — supported clients.',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — released 16 December 2026.',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — published advisories.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[MCPHub](/power-local-llm/mcphub-review) — A browser dashboard that unifies many MCP servers behind one address.',
          '[Agentgateway](/power-local-llm/agentgateway-review) — A network gateway that handles MCP, agent and LLM traffic.',
          '[LocalMCP](/power-local-llm/localmcp-review) — A Mac App Store app that exposes your own Mac data as an MCP server.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'ToolHive Needs Docker or Podman: Check Before Install',
      description: 'ToolHive runs each MCP server in its own container, so you need Docker or Podman first. Setup, telemetry to switch off, security notes and rivals.',
      url: 'https://www.promptquorum.com/power-local-llm/toolhive-review',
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
        audienceType: 'Developers who run MCP servers for local AI clients and want container isolation',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'ToolHive',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Docker',
        },
        {
          '@type': 'Thing',
          name: 'Podman',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/toolhive-review',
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
          name: 'ToolHive Review',
          item: 'https://www.promptquorum.com/power-local-llm/toolhive-review',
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
    title: 'ToolHive braucht Docker oder Podman: erst prüfen',
    seoTitle: 'ToolHive braucht Docker oder Podman: erst prüfen',
    intro: 'ToolHive ist eine Plattform von Stacklok unter Apache 2.0, die MCP-Server in Containern betreibt, mit Desktop-App und Kommandozeilenwerkzeug. Diese Rezension stützt sich auf die [Download-Seite](https://stacklok.com/download/), Dokumentation, Repositorys und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat ToolHive weder installiert noch getestet.',
    metaDescription: 'ToolHive startet jeden MCP-Server in einem eigenen Container, daher brauchen Sie zuerst Docker oder Podman. Einrichtung, Telemetrie, Sicherheit, Rivalen.',
    twitterDescription: 'ToolHive-Rezension: welche Container-Laufzeit nötig ist, welche Telemetrie abschaltbar ist und wann anderes passt.',
    audience: 'Nutzer lokaler KI-Clients, die MCP-Server vom Rest des Rechners trennen und die Voraussetzungen vorab kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ToolHive Test',
    targetKeywords: [
      'ToolHive Test',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      'mcp server in containern',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**ToolHive installiert MCP-Server als isolierte Container und verbindet sie mit Ihren KI-Clients.** **Eine eigene Container-Engine liefert es nicht mit: Docker, Podman, Colima oder Rancher Desktop müssen vorher installiert sein und laufen.**',
    quickAnswerTop: {
      de: {
        question: 'Braucht ToolHive Docker?',
        answer: 'Sie brauchen eine Container-Laufzeit, nicht zwingend Docker. Die [Installationsanleitung](https://docs.stacklok.com/toolhive/guides-ui/install) nennt Docker, Podman, Colima und Rancher Desktop, letzteres als experimentell.',
        bullets: [
          'Die [Netzwerkisolierung](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) ist für lokale Server standardmäßig aktiv und erfasst HTTP- und HTTPS-Verkehr.',
          'Die Desktop-App gibt es für macOS, Windows und Linux; das Kommandozeilenwerkzeug heißt thv.',
          'Die [Kompatibilitätsseite](https://docs.stacklok.com/toolhive/reference/client-compatibility) führt LM Studio ab 0.3.17 unter den Clients, die sie konfigurieren kann.',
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
        label: 'Bevor Sie ToolHive installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist ToolHive?',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHive ist ein Open-Source-Werkzeug, das MCP-Server in Containern ausführt und an KI-Clients anbindet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen einen Tool-Server aus einer Liste, ToolHive startet ihn abgeschottet und meldet ihn Ihrer KI-App.',
          },
        ],
        items: [
          'Desktop-App 0.44.1 (16. Dezember 2026) und CLI 0.82.0 (23. Dezember 2026); letzte gesehene Repository-Änderung am 24. Dezember 2026.',
          'Lizenz: Apache 2.0; Stacklok verkauft zusätzlich ein kommerzielles Enterprise-Angebot.',
          'Desktop: macOS auf Apple Silicon oder Intel, Windows 10 oder 11 (x64), Linux x86_64.',
          'Fehler- und Leistungstelemetrie der Desktop-App ist standardmäßig an und abschaltbar.',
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
        title: 'Bevor Sie ToolHive installieren',
        content: '**Prüfen Sie diese Punkte vor der Wahl.**',
        items: [
          'Laufzeit: Docker, Podman, Colima oder Rancher Desktop zuerst installieren und starten, siehe [Anleitung](https://docs.stacklok.com/toolhive/guides-ui/install).',
          'Telemetrie der App: Laut Doku über Sentry, anonymisiert und in den Einstellungen abschaltbar.',
          'CLI-Metriken: Mit thv config usage-metrics disable widersprechen Sie anonymen Nutzungsdaten.',
          'Updates: Stacklok hat im Dezember 2026 [Sicherheitshinweise](https://github.com/stacklok/toolhive/security/advisories) veröffentlicht, einen mit Stufe hoch; nutzen Sie die aktuelle Version.',
          'Was diese Seite ergänzt: Voraussetzung, Telemetrie-Schalter und Client-Liste gebündelt.',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'Was ist ToolHive?',
        content: [
          '**ToolHive verbindet ein Verzeichnis von MCP-Servern mit einem Starter, der jeden in einem Container ausführt.** Geheimnisse verwaltet das Werkzeug, statt sie in Client-Konfigurationen zu schreiben.',
          'Dasselbe Projekt bietet ein Gateway für mehrere Server, einen Kubernetes-Operator und eine Optimierung der Tool-Suche.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Laden Sie die Desktop-App von der Download-Seite oder installieren Sie das Werkzeug per Homebrew oder WinGet.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Punkt: 'Desktop-App',
            Angaben: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Punkt: 'CLI unter macOS',
            Angaben: 'brew tap stacklok/tap && brew install thv',
          },
          {
            Punkt: 'CLI unter Windows',
            Angaben: 'winget install stacklok.thv',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Open-Source-Kern kostenlos; Enterprise kommerziell',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[Datenschutzerklärung](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'Starten Sie die Container-Laufzeit vor ToolHive.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus Projektdokumentation und Repository; nichts davon wurde getestet.**',
        ],
        items: [
          'Verzeichnis von MCP-Servern, startbar aus App oder CLI.',
          'Container je Server mit Netzwerkisolierung für lokale Server als Standard.',
          'Automatische Konfiguration für unterstützte Clients wie Claude Code, Cursor und LM Studio.',
          'Verwaltung von Geheimnissen und Gruppierung von Servern.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**MCP-Server laufen in Containern auf Ihrem Rechner, womit sie sprechen, hängt vom Server ab.** Ein Server für einen Online-Dienst sendet weiter Daten dorthin, und ein Cloud-Modell im Client erhält die Tool-Ergebnisse. Container begrenzen die Reichweite, sind aber keine Garantie gegen Missbrauch.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für alle, die MCP-Server von Dritten ausprobieren und eingrenzen wollen.',
          '**Passt gut:** für Teams, die bereits Docker oder Podman nutzen.',
          '**Passt schlecht:** auf Rechnern, auf denen keine Container-Laufzeit laufen kann oder soll.',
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
            App: '[MCPHub](/de/power-local-llm/mcphub-review)',
            Unterschied: 'Ein Browser-Dashboard, das viele MCP-Server unter einer Adresse bündelt.',
          },
          {
            App: '[Agentgateway](/de/power-local-llm/agentgateway-review)',
            Unterschied: 'Ein Netzwerk-Gateway für MCP-, Agenten- und LLM-Verkehr.',
          },
          {
            App: '[LocalMCP](/de/power-local-llm/localmcp-review)',
            Unterschied: 'Eine Mac-App-Store-App, die eigene Mac-Daten als MCP-Server bereitstellt.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen ToolHive getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Bringt ToolHive ein Sprachmodell mit?',
            a: 'Nein. Es betreibt Tool-Server; das Modell steckt im KI-Client oder lokalen Runner.',
          },
          {
            q: 'Gibt es eine Web-Version?',
            a: 'Diese Rezension behandelt Desktop-App und CLI; die Repositorys beschreiben zudem einen Kubernetes-Operator für Server.',
          },
          {
            q: 'Läuft ToolHive mit LM Studio?',
            a: 'Die Kompatibilitätsseite führt LM Studio ab 0.3.17 mit automatischer Konfiguration.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'ToolHive passt zu Nutzern, die MCP-Server isoliert in einer App verwalten wollen und eine Container-Laufzeit als Voraussetzung akzeptieren. Prüfen Sie nach der Installation die Telemetrie-Einstellung und halten Sie es wegen der jüngsten Hinweise aktuell.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — Download-Seite, gelesen am 25. Dezember 2026.',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — README und Releases.',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — Plattformen und Laufzeit.',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — Standardisolierung und ihr Umfang.',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — unterstützte Clients.',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — veröffentlicht am 16. Dezember 2026.',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — veröffentlichte Hinweise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[MCPHub](/de/power-local-llm/mcphub-review) — Ein Browser-Dashboard, das viele MCP-Server unter einer Adresse bündelt.',
          '[Agentgateway](/de/power-local-llm/agentgateway-review) — Ein Netzwerk-Gateway für MCP-, Agenten- und LLM-Verkehr.',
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
    title: 'ToolHive exige Docker ou Podman : à vérifier avant',
    seoTitle: 'ToolHive exige Docker ou Podman : à vérifier avant',
    intro: 'ToolHive est une plateforme de Stacklok sous Apache 2.0 pour exécuter des serveurs MCP dans des conteneurs, avec application de bureau et ligne de commande. Cet avis repose sur la [page de téléchargement](https://stacklok.com/download/), la documentation, les dépôts et les versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé ToolHive.',
    metaDescription: 'ToolHive lance chaque serveur MCP dans son conteneur : il faut donc Docker ou Podman d’abord. Installation, télémétrie, sécurité et alternatives.',
    twitterDescription: 'Avis ToolHive : le moteur de conteneurs requis, la télémétrie à désactiver et quand préférer une alternative.',
    audience: 'Utilisateurs de clients d’IA locale qui veulent isoler les serveurs MCP du reste de la machine et connaître les prérequis.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis toolhive',
    targetKeywords: [
      'avis toolhive',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      'serveurs mcp en conteneurs',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**ToolHive installe des serveurs MCP en conteneurs isolés et les relie à vos clients IA.** **Il n’embarque pas de moteur de conteneurs : Docker, Podman, Colima ou Rancher Desktop doivent être installés et lancés au préalable.**',
    quickAnswerTop: {
      fr: {
        question: 'Faut-il Docker pour ToolHive ?',
        answer: 'Il faut un moteur de conteneurs, pas forcément Docker. Le [guide d’installation](https://docs.stacklok.com/toolhive/guides-ui/install) cite Docker, Podman, Colima et Rancher Desktop, ce dernier à titre expérimental.',
        bullets: [
          'L’[isolation réseau](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) est activée par défaut pour les serveurs locaux et couvre le trafic HTTP et HTTPS.',
          'L’application existe pour macOS, Windows et Linux ; l’outil en ligne de commande s’appelle thv.',
          'La [page de compatibilité](https://docs.stacklok.com/toolhive/reference/client-compatibility) cite LM Studio 0.3.17 ou plus parmi les clients configurables.',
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
        label: 'Avant d’installer ToolHive',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que ToolHive ?',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHive est un outil open source qui exécute des serveurs MCP en conteneurs et les branche aux clients IA.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez un serveur d’outils dans une liste, ToolHive le lance à part et le signale à votre application IA.',
          },
        ],
        items: [
          'Application 0.44.1 (16 décembre 2026) et CLI 0.82.0 (23 décembre 2026) ; dernier changement vu le 24 décembre 2026.',
          'Licence : Apache 2.0 ; Stacklok vend aussi une offre Enterprise commerciale.',
          'Bureau : macOS Apple silicon ou Intel, Windows 10 ou 11 (x64), Linux x86_64.',
          'La télémétrie d’erreurs et de performance de l’application est active par défaut et désactivable.',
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
        title: 'Avant d’installer ToolHive',
        content: '**Vérifiez ces points avant de le choisir.**',
        items: [
          'Moteur : installez et lancez Docker, Podman, Colima ou Rancher Desktop d’abord ; voir le [guide](https://docs.stacklok.com/toolhive/guides-ui/install).',
          'Télémétrie de l’application : la documentation indique Sentry, des données anonymisées et un réglage pour la couper.',
          'Métriques CLI : thv config usage-metrics disable désactive les statistiques anonymes.',
          'Mises à jour : Stacklok a publié des [avis de sécurité](https://github.com/stacklok/toolhive/security/advisories) en décembre 2026, dont un élevé ; utilisez la version actuelle.',
          'Ce que cette page ajoute : le prérequis, les réglages de télémétrie et la liste des clients réunis.',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'Qu’est-ce que ToolHive ?',
        content: [
          '**ToolHive associe un registre de serveurs MCP à un lanceur qui démarre chacun dans un conteneur.** Les secrets sont gérés par l’outil au lieu d’être écrits dans la configuration des clients.',
          'Le même projet propose une passerelle regroupant plusieurs serveurs, un opérateur Kubernetes et un optimiseur de découverte d’outils.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Téléchargez l’application depuis la page de téléchargement, ou installez l’outil avec Homebrew ou WinGet.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            'Élément': 'Application',
            'Détails': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            'Élément': 'CLI sur macOS',
            'Détails': 'brew tap stacklok/tap && brew install thv',
          },
          {
            'Élément': 'CLI sur Windows',
            'Détails': 'winget install stacklok.thv',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Cœur open source gratuit ; Enterprise commercial',
          },
          {
            'Élément': 'Politique de confidentialité',
            'Détails': '[Politique de confidentialité](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'Démarrez le moteur de conteneurs avant ToolHive.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Ce qui suit vient de la documentation et du dépôt du projet ; rien n’a été testé.**',
        ],
        items: [
          'Registre de serveurs MCP démarrables depuis l’application ou la CLI.',
          'Un conteneur par serveur, avec isolation réseau par défaut pour les serveurs locaux.',
          'Configuration automatique de clients comme Claude Code, Cursor et LM Studio.',
          'Gestion des secrets et regroupement des serveurs.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**Les serveurs MCP tournent en conteneurs sur votre machine, mais leurs échanges dépendent de chacun.** Un serveur lié à un service en ligne lui envoie toujours des données, et un modèle cloud du client reçoit les résultats. Les conteneurs limitent la portée d’un serveur sans garantir contre les abus.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** à qui teste des serveurs MCP tiers et veut les cloisonner.',
          '**Adapté :** aux équipes utilisant déjà Docker ou Podman.',
          '**Peu adapté :** sur les machines sans moteur de conteneurs possible ou souhaité.',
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
            App: '[MCPHub](/fr/power-local-llm/mcphub-review)',
            'Ce qui change': 'Un tableau de bord web qui réunit de nombreux serveurs MCP à une adresse.',
          },
          {
            App: '[Agentgateway](/fr/power-local-llm/agentgateway-review)',
            'Ce qui change': 'Une passerelle réseau pour le trafic MCP, agents et LLM.',
          },
          {
            App: '[LocalMCP](/fr/power-local-llm/localmcp-review)',
            'Ce qui change': 'Une app Mac App Store qui expose vos données Mac comme serveur MCP.',
          },
        ],
        note: 'Les fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à ToolHive.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'ToolHive inclut-il un modèle de langage ?',
            a: 'Non. Il exécute des serveurs d’outils ; le modèle est dans votre client ou votre exécuteur local.',
          },
          {
            q: 'Existe-t-il une version web ?',
            a: 'Cet avis couvre l’application et la CLI ; les dépôts décrivent aussi un opérateur Kubernetes pour serveurs.',
          },
          {
            q: 'ToolHive marche-t-il avec LM Studio ?',
            a: 'La page de compatibilité cite LM Studio 0.3.17 ou plus avec configuration automatique.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ToolHive convient à qui veut des serveurs MCP isolés et gérés dans une application, et accepte un moteur de conteneurs comme prérequis. Vérifiez la télémétrie après installation et restez à jour vu les avis récents.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — page de téléchargement, lue le 25 décembre 2026.',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — README et versions.',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — plateformes et moteur requis.',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — isolation par défaut et portée.',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — clients pris en charge.',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — publiée le 16 décembre 2026.',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — avis publiés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[MCPHub](/fr/power-local-llm/mcphub-review) — Un tableau de bord web qui réunit de nombreux serveurs MCP à une adresse.',
          '[Agentgateway](/fr/power-local-llm/agentgateway-review) — Une passerelle réseau pour le trafic MCP, agents et LLM.',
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
    title: 'ToolHive exige Docker o Podman: revisa antes de instalar',
    seoTitle: 'ToolHive exige Docker o Podman: revisa antes de instalar',
    intro: 'ToolHive es una plataforma de Stacklok con licencia Apache 2.0 para ejecutar servidores MCP en contenedores, con aplicación de escritorio y línea de comandos. Este análisis se basa en la [página de descarga](https://stacklok.com/download/), documentación, repositorios y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado ToolHive.',
    metaDescription: 'ToolHive ejecuta cada servidor MCP en su propio contenedor, así que primero necesitas Docker o Podman. Instalación, telemetría, seguridad y rivales.',
    twitterDescription: 'Análisis de ToolHive: el motor de contenedores necesario, la telemetría a desactivar y cuándo conviene otra opción.',
    audience: 'Usuarios de clientes de IA local que quieren aislar los servidores MCP del resto del equipo y conocer antes los requisitos.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'toolhive análisis',
    targetKeywords: [
      'toolhive análisis',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      'servidores mcp en contenedores',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**ToolHive instala servidores MCP como contenedores aislados y los conecta a tus clientes de IA.** **No trae su propio motor de contenedores: Docker, Podman, Colima o Rancher Desktop deben estar instalados y en marcha.**',
    quickAnswerTop: {
      es: {
        question: '¿Hace falta Docker para ToolHive?',
        answer: 'Hace falta un motor de contenedores, no necesariamente Docker. La [guía de instalación](https://docs.stacklok.com/toolhive/guides-ui/install) cita Docker, Podman, Colima y Rancher Desktop, este último como experimental.',
        bullets: [
          'El [aislamiento de red](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) está activo por defecto en servidores locales y cubre el tráfico HTTP y HTTPS.',
          'La aplicación existe para macOS, Windows y Linux; la herramienta de línea de comandos se llama thv.',
          'La [página de compatibilidad](https://docs.stacklok.com/toolhive/reference/client-compatibility) incluye LM Studio 0.3.17 o posterior entre los clientes configurables.',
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
        label: 'Antes de instalar ToolHive',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es ToolHive?',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHive es una herramienta de código abierto que ejecuta servidores MCP en contenedores y los conecta a clientes de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Eliges un servidor de herramientas de una lista, ToolHive lo arranca aparte y se lo indica a tu aplicación de IA.',
          },
        ],
        items: [
          'App 0.44.1 (16 de diciembre de 2026) y CLI 0.82.0 (23 de diciembre de 2026); último cambio visto el 24 de diciembre de 2026.',
          'Licencia: Apache 2.0; Stacklok vende además una oferta Enterprise comercial.',
          'Escritorio: macOS en Apple silicon o Intel, Windows 10 u 11 (x64), Linux x86_64.',
          'La telemetría de errores y rendimiento de la app está activada por defecto y puede desactivarse.',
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
        title: 'Antes de instalar ToolHive',
        content: '**Revisa estos puntos antes de elegirlo.**',
        items: [
          'Motor: instala y arranca Docker, Podman, Colima o Rancher Desktop primero; mira la [guía](https://docs.stacklok.com/toolhive/guides-ui/install).',
          'Telemetría de la app: según la documentación usa Sentry, va anonimizada y se desactiva en ajustes.',
          'Métricas de la CLI: thv config usage-metrics disable desactiva las estadísticas anónimas.',
          'Actualizaciones: Stacklok publicó [avisos de seguridad](https://github.com/stacklok/toolhive/security/advisories) en diciembre de 2026, uno de gravedad alta; usa la versión actual.',
          'Qué añade esta página: el requisito, los interruptores de telemetría y la lista de clientes juntos.',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: '¿Qué es ToolHive?',
        content: [
          '**ToolHive une un registro de servidores MCP con un lanzador que arranca cada uno en un contenedor.** Los secretos los gestiona la herramienta en lugar de escribirse en la configuración de los clientes.',
          'El mismo proyecto ofrece una pasarela que combina varios servidores, un operador de Kubernetes y un optimizador de búsqueda de herramientas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Descarga la aplicación desde la página de descarga o instala la herramienta con Homebrew o WinGet.**',
        ],
        columns: [
          'Elemento',
          'Detalle',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalle: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Elemento: 'Aplicación',
            Detalle: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Elemento: 'CLI en macOS',
            Detalle: 'brew tap stacklok/tap && brew install thv',
          },
          {
            Elemento: 'CLI en Windows',
            Detalle: 'winget install stacklok.thv',
          },
          {
            Elemento: 'Precio',
            Detalle: 'Núcleo abierto gratis; Enterprise comercial',
          },
          {
            Elemento: 'Política de privacidad',
            Detalle: '[Política de privacidad](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'Arranca el motor de contenedores antes que ToolHive.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente procede de la documentación y el repositorio del proyecto; nada se ha probado.**',
        ],
        items: [
          'Registro de servidores MCP que puedes iniciar desde la app o la CLI.',
          'Un contenedor por servidor, con aislamiento de red por defecto en servidores locales.',
          'Configuración automática de clientes como Claude Code, Cursor y LM Studio.',
          'Gestión de secretos y agrupación de servidores.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**Los servidores MCP corren en contenedores en tu equipo, pero con quién hablan depende de cada uno.** Un servidor de un servicio en línea sigue enviándole datos, y un modelo en la nube recibe los resultados. Los contenedores limitan el alcance de un servidor, no garantizan contra el abuso.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** quien prueba servidores MCP de terceros y quiere contenerlos.',
          '**Encaja:** equipos que ya usan Docker o Podman.',
          '**No encaja:** en equipos donde no se puede o no se quiere un motor de contenedores.',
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
            App: '[MCPHub](/es/power-local-llm/mcphub-review)',
            'En qué se diferencia': 'Un panel web que reúne muchos servidores MCP en una dirección.',
          },
          {
            App: '[Agentgateway](/es/power-local-llm/agentgateway-review)',
            'En qué se diferencia': 'Una pasarela de red para tráfico MCP, de agentes y LLM.',
          },
          {
            App: '[LocalMCP](/es/power-local-llm/localmcp-review)',
            'En qué se diferencia': 'Una app del Mac App Store que expone tus datos del Mac como servidor MCP.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a ToolHive.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿ToolHive incluye un modelo de lenguaje?',
            a: 'No. Ejecuta servidores de herramientas; el modelo está en tu cliente o ejecutor local.',
          },
          {
            q: '¿Hay versión web?',
            a: 'Este análisis cubre la app y la CLI; los repositorios describen además un operador de Kubernetes para servidores.',
          },
          {
            q: '¿Funciona ToolHive con LM Studio?',
            a: 'La página de compatibilidad cita LM Studio 0.3.17 o posterior con configuración automática.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'ToolHive encaja con quien quiere servidores MCP aislados y gestionados en una app, y acepta un motor de contenedores como requisito. Revisa la telemetría tras instalar y mantenlo al día dados los avisos recientes.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — página de descarga, leída el 25 de diciembre de 2026.',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — README y versiones.',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — plataformas y motor requerido.',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — aislamiento por defecto y alcance.',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — clientes compatibles.',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — publicada el 16 de diciembre de 2026.',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[MCPHub](/es/power-local-llm/mcphub-review) — Un panel web que reúne muchos servidores MCP en una dirección.',
          '[Agentgateway](/es/power-local-llm/agentgateway-review) — Una pasarela de red para tráfico MCP, de agentes y LLM.',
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
    title: 'ToolHive exige Docker ou Podman: confira antes de instalar',
    seoTitle: 'ToolHive exige Docker ou Podman: confira antes de instalar',
    intro: 'O ToolHive é uma plataforma da Stacklok com licença Apache 2.0 para rodar servidores MCP em contêineres, com app de desktop e linha de comando. Esta análise se baseia na [página de download](https://stacklok.com/download/), na documentação, nos repositórios e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o ToolHive.',
    metaDescription: 'O ToolHive roda cada servidor MCP no próprio contêiner, então primeiro você precisa de Docker ou Podman. Instalação, telemetria, segurança e rivais.',
    twitterDescription: 'Análise do ToolHive: o motor de contêineres necessário, a telemetria a desligar e quando um rival serve melhor.',
    audience: 'Usuários de clientes de IA local que querem isolar os servidores MCP do resto do computador e saber antes os requisitos.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'toolhive análise',
    targetKeywords: [
      'toolhive análise',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      'servidores mcp em contêineres',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**O ToolHive instala servidores MCP como contêineres isolados e os liga aos seus clientes de IA.** **Ele não traz um motor de contêineres próprio: Docker, Podman, Colima ou Rancher Desktop precisam estar instalados e rodando.**',
    quickAnswerTop: {
      pt: {
        question: 'É preciso ter Docker para usar o ToolHive?',
        answer: 'É preciso um motor de contêineres, não necessariamente o Docker. O [guia de instalação](https://docs.stacklok.com/toolhive/guides-ui/install) cita Docker, Podman, Colima e Rancher Desktop, este como experimental.',
        bullets: [
          'O [isolamento de rede](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) vem ativo para servidores locais e cobre o tráfego HTTP e HTTPS.',
          'O app de desktop existe para macOS, Windows e Linux; a ferramenta de linha de comando se chama thv.',
          'A [página de compatibilidade](https://docs.stacklok.com/toolhive/reference/client-compatibility) lista o LM Studio 0.3.17 ou mais novo entre os clientes configuráveis.',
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
        label: 'Antes de instalar o ToolHive',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o ToolHive?',
        anchor: 'what-is-toolhive',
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
            text: 'O ToolHive é uma ferramenta de código aberto que roda servidores MCP em contêineres e os conecta a clientes de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe um servidor de ferramentas em uma lista, o ToolHive o inicia isolado e avisa o seu app de IA.',
          },
        ],
        items: [
          'App 0.44.1 (16 de dezembro de 2026) e CLI 0.82.0 (23 de dezembro de 2026); última mudança vista em 24 de dezembro de 2026.',
          'Licença: Apache 2.0; a Stacklok também vende uma oferta Enterprise comercial.',
          'Desktop: macOS em Apple silicon ou Intel, Windows 10 ou 11 (x64), Linux x86_64.',
          'A telemetria de erros e desempenho do app vem ligada e pode ser desligada.',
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
        title: 'Antes de instalar o ToolHive',
        content: '**Confira estes pontos antes de escolher.**',
        items: [
          'Motor: instale e inicie Docker, Podman, Colima ou Rancher Desktop primeiro; veja o [guia](https://docs.stacklok.com/toolhive/guides-ui/install).',
          'Telemetria do app: segundo a documentação usa Sentry, é anonimizada e pode ser desativada nos ajustes.',
          'Métricas da CLI: thv config usage-metrics disable desliga as estatísticas anônimas.',
          'Atualizações: a Stacklok publicou [avisos de segurança](https://github.com/stacklok/toolhive/security/advisories) em dezembro de 2026, um de gravidade alta; use a versão atual.',
          'O que esta página acrescenta: o requisito, as opções de telemetria e a lista de clientes juntos.',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'O que é o ToolHive?',
        content: [
          '**O ToolHive junta um registro de servidores MCP a um executor que inicia cada um em um contêiner.** Os segredos ficam na ferramenta em vez de serem escritos na configuração dos clientes.',
          'O mesmo projeto oferece um gateway que combina vários servidores, um operador Kubernetes e um otimizador de descoberta de ferramentas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Baixe o app pela página de download ou instale a ferramenta com Homebrew ou WinGet.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Item: 'App de desktop',
            Detalhes: '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            Item: 'CLI no macOS',
            Detalhes: 'brew tap stacklok/tap && brew install thv',
          },
          {
            Item: 'CLI no Windows',
            Detalhes: 'winget install stacklok.thv',
          },
          {
            Item: 'Preço',
            Detalhes: 'Núcleo aberto grátis; Enterprise é comercial',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[Política de privacidade](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'Inicie o motor de contêineres antes do ToolHive.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem da documentação e do repositório do projeto; nada foi testado.**',
        ],
        items: [
          'Registro de servidores MCP que dá para iniciar pelo app ou pela CLI.',
          'Um contêiner por servidor, com isolamento de rede padrão para servidores locais.',
          'Configuração automática de clientes como Claude Code, Cursor e LM Studio.',
          'Gestão de segredos e agrupamento de servidores.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**Os servidores MCP rodam em contêineres na sua máquina, mas com quem falam depende de cada um.** Um servidor de serviço online continua enviando dados a ele, e um modelo em nuvem no cliente recebe os resultados. Contêineres reduzem o alcance de um servidor, sem garantia contra abuso.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** quem testa servidores MCP de terceiros e quer contê-los.',
          '**Serve bem:** equipes que já usam Docker ou Podman.',
          '**Serve mal:** em máquinas onde não se pode ou não se quer um motor de contêineres.',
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
            App: '[MCPHub](/pt/power-local-llm/mcphub-review)',
            'Em que difere': 'Um painel web que reúne muitos servidores MCP em um endereço.',
          },
          {
            App: '[Agentgateway](/pt/power-local-llm/agentgateway-review)',
            'Em que difere': 'Um gateway de rede para tráfego MCP, de agentes e de LLM.',
          },
          {
            App: '[LocalMCP](/pt/power-local-llm/localmcp-review)',
            'Em que difere': 'Um app da Mac App Store que expõe seus dados do Mac como servidor MCP.',
          },
        ],
        note: 'Recursos e licenças mudam; confira cada projeto. Nenhum foi testado em comparação com o ToolHive.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O ToolHive inclui um modelo de linguagem?',
            a: 'Não. Ele executa servidores de ferramentas; o modelo fica no seu cliente ou executor local.',
          },
          {
            q: 'Existe versão web?',
            a: 'Esta análise trata do app e da CLI; os repositórios descrevem também um operador Kubernetes para servidores.',
          },
          {
            q: 'O ToolHive funciona com LM Studio?',
            a: 'A página de compatibilidade cita o LM Studio 0.3.17 ou mais novo com configuração automática.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O ToolHive serve a quem quer servidores MCP isolados e geridos em um app e aceita um motor de contêineres como requisito. Confira a telemetria após instalar e mantenha-o atualizado diante dos avisos recentes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — página de download, lida em 25 de dezembro de 2026.',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — README e versões.',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — plataformas e motor necessário.',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — isolamento padrão e alcance.',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — clientes compatíveis.',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — publicada em 16 de dezembro de 2026.',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[MCPHub](/pt/power-local-llm/mcphub-review) — Um painel web que reúne muitos servidores MCP em um endereço.',
          '[Agentgateway](/pt/power-local-llm/agentgateway-review) — Um gateway de rede para tráfego MCP, de agentes e de LLM.',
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
    title: 'ToolHive導入前にDockerかPodmanを確認',
    seoTitle: 'ToolHive導入前にDockerかPodmanを確認',
    intro: 'ToolHiveはStacklokによるApache 2.0ライセンスの基盤で、MCPサーバーをコンテナで動かし、デスクトップアプリとコマンドラインがあります。本レビューは[ダウンロードページ](https://stacklok.com/download/)、ドキュメント、リポジトリ、リリースを2026年12月25日に確認したもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'ToolHiveはMCPサーバーを個別のコンテナで実行するため、先にDockerかPodmanが必要です。導入手順、テレメトリー設定、安全面と代替ツールを解説します。',
    twitterDescription: 'ToolHiveレビュー：必要なコンテナ実行環境、切れるテレメトリー、他の選択肢が合う場面。',
    audience: 'ローカルAIのクライアントを使い、MCPサーバーを端末の他の部分から分けたい、前提条件を先に知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ToolHive レビュー',
    targetKeywords: [
      'ToolHive レビュー',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      'mcpサーバー コンテナ',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**ToolHiveはMCPサーバーを隔離されたコンテナとして導入し、AIクライアントにつなぎます。** **コンテナエンジンは同梱されないため、Docker、Podman、Colima、Rancher Desktopのいずれかを先に入れて起動しておく必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'ToolHiveにDockerは必要ですか？',
        answer: '必要なのはコンテナ実行環境で、Dockerに限りません。[インストールガイド](https://docs.stacklok.com/toolhive/guides-ui/install)はDocker、Podman、Colima、Rancher Desktop（実験的）を挙げています。',
        bullets: [
          '[ネットワーク隔離](https://docs.stacklok.com/toolhive/guides-ui/network-isolation)はローカルサーバーで既定で有効で、HTTPとHTTPSの通信が対象です。',
          'デスクトップアプリはmacOS、Windows、Linux向けで、コマンドラインツールはthvです。',
          '[対応クライアント一覧](https://docs.stacklok.com/toolhive/reference/client-compatibility)には、設定できるものとしてLM Studio 0.3.17以降があります。',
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
        label: 'ToolHiveをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'ToolHiveとは',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHiveは、MCPサーバーをコンテナで実行してAIクライアントにつなぐオープンソースのツールです。',
          },
          {
            type: 'plain-terms',
            text: '一覧からツールサーバーを選ぶと、ToolHiveが隔離して起動し、AIアプリに接続先を設定します。',
          },
        ],
        items: [
          'デスクトップ版0.44.1（2026年12月16日）とCLI 0.82.0（2026年12月23日）。確認した最後の変更は2026年12月24日。',
          'ライセンスはApache 2.0。Stacklokは商用のEnterprise版も販売しています。',
          'デスクトップ版はmacOS（Appleシリコン、Intel）、Windows 10/11（x64）、Linux x86_64。',
          'アプリのエラー・性能テレメトリーは既定で有効で、無効にできます。',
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
        title: 'ToolHiveをインストールする前に',
        content: '**選ぶ前に次の点を確認してください。**',
        items: [
          '実行環境：Docker、Podman、Colima、Rancher Desktopのいずれかを先に入れて起動します。[ガイド](https://docs.stacklok.com/toolhive/guides-ui/install)を参照。',
          'アプリのテレメトリー：ドキュメントによるとSentryを使い、匿名化され、設定で無効にできます。',
          'CLIの利用統計：thv config usage-metrics disable で匿名の収集を止められます。',
          '更新：Stacklokは2026年12月に[セキュリティ勧告](https://github.com/stacklok/toolhive/security/advisories)を公開し、うち1件は「高」です。最新版を使ってください。',
          'このページの付加情報：前提条件、テレメトリー設定、対応クライアントをまとめています。',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'ToolHiveとは',
        content: [
          '**ToolHiveはMCPサーバーの登録一覧と、各サーバーをコンテナで起動する仕組みを組み合わせたものです。** シークレットはクライアント設定に書かず、ツール側で管理します。',
          '同じプロジェクトには、複数サーバーをまとめるゲートウェイ、Kubernetesオペレーター、ツール探索の最適化もあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ダウンロードページからアプリを入手するか、HomebrewやWinGetでコマンドラインツールを入れます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            '項目': 'デスクトップアプリ',
            '内容': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            '項目': 'macOSのCLI',
            '内容': 'brew tap stacklok/tap && brew install thv',
          },
          {
            '項目': 'WindowsのCLI',
            '内容': 'winget install stacklok.thv',
          },
          {
            '項目': '価格',
            '内容': 'オープンソース部分は無料、Enterpriseは商用',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[プライバシーポリシー](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'ToolHiveを起動する前にコンテナ実行環境を起動してください。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下はプロジェクトのドキュメントとリポジトリに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          'アプリやCLIから起動できるMCPサーバーの一覧。',
          'サーバーごとのコンテナと、ローカルサーバー既定のネットワーク隔離。',
          'Claude Code、Cursor、LM Studioなど対応クライアントの自動設定。',
          'シークレット管理とサーバーのグループ分け。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**MCPサーバーは端末上のコンテナで動きますが、通信先はサーバー次第です。** オンラインサービス用のサーバーはそのサービスにデータを送り、クライアントがクラウドモデルなら結果はそこへ渡ります。コンテナは影響範囲を狭めますが、悪用を防ぐ保証ではありません。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**第三者のMCPサーバーを試し、閉じ込めておきたい人。',
          '**向いている：**すでにDockerやPodmanを使うチーム。',
          '**向いていない：**コンテナ実行環境を動かせない、または動かしたくない端末。',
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
            'アプリ': '[MCPHub](/ja/power-local-llm/mcphub-review)',
            '違い': '多数のMCPサーバーを一つの接続先にまとめるWebダッシュボード。',
          },
          {
            'アプリ': '[Agentgateway](/ja/power-local-llm/agentgateway-review)',
            '違い': 'MCP、エージェント、LLMの通信を扱うネットワークゲートウェイ。',
          },
          {
            'アプリ': '[LocalMCP](/ja/power-local-llm/localmcp-review)',
            '違い': '自分のMacのデータをMCPサーバーとして公開するMac App Storeアプリ。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。ToolHiveとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ToolHiveに言語モデルは含まれますか？',
            a: 'いいえ。ツールサーバーを実行するもので、モデルはクライアントやローカル実行ツール側にあります。',
          },
          {
            q: 'Web版はありますか？',
            a: '本レビューはアプリとCLIが対象です。リポジトリにはサーバー向けのKubernetesオペレーターも説明されています。',
          },
          {
            q: 'LM Studioで使えますか？',
            a: '対応一覧にはLM Studio 0.3.17以降が自動設定対象として載っています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'ToolHiveは、MCPサーバーを隔離して一つのアプリで管理したく、コンテナ実行環境という前提を受け入れられる人に向きます。導入後にテレメトリー設定を確認し、最近の勧告を踏まえて更新を続けてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — ダウンロードページ（2026年12月25日確認）。',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — READMEとリリース。',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — 対応OSと実行環境。',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — 既定の隔離とその範囲。',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — 対応クライアント。',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — 2026年12月16日公開。',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — 公開された勧告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[MCPHub](/ja/power-local-llm/mcphub-review) — 多数のMCPサーバーを一つの接続先にまとめるWebダッシュボード。',
          '[Agentgateway](/ja/power-local-llm/agentgateway-review) — MCP、エージェント、LLMの通信を扱うネットワークゲートウェイ。',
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
    title: '安装ToolHive前先确认Docker或Podman',
    seoTitle: '安装ToolHive前先确认Docker或Podman',
    intro: 'ToolHive是Stacklok推出的、采用Apache 2.0许可证的平台，在容器中运行MCP服务器，提供桌面应用和命令行工具。本评测依据[下载页面](https://stacklok.com/download/)、文档、代码仓库和发布记录撰写，资料查阅于2026年12月25日；PromptQuorum未安装也未测试过ToolHive。',
    metaDescription: 'ToolHive让每个MCP服务器在独立容器中运行，因此需要先装好Docker或Podman。本文介绍安装方法、可关闭的遥测、安全公告以及可替代的工具。',
    twitterDescription: 'ToolHive评测：需要哪种容器运行时、可关闭哪些遥测，以及何时更适合用其他工具。',
    audience: '使用本地AI客户端、希望把MCP服务器与电脑其他部分隔开，并想先了解前提条件的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ToolHive 评测',
    targetKeywords: [
      'ToolHive 评测',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      '容器运行 mcp 服务器',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**ToolHive把MCP服务器作为隔离容器安装，并连接到你的AI客户端。** **它不自带容器引擎：必须先安装并启动Docker、Podman、Colima或Rancher Desktop。**',
    quickAnswerTop: {
      zh: {
        question: '使用ToolHive需要Docker吗？',
        answer: '需要的是容器运行时，不一定是Docker。[安装指南](https://docs.stacklok.com/toolhive/guides-ui/install)列出Docker、Podman、Colima和Rancher Desktop（实验性）。',
        bullets: [
          '本地服务器默认启用[网络隔离](https://docs.stacklok.com/toolhive/guides-ui/network-isolation)，覆盖HTTP和HTTPS流量。',
          '桌面应用支持macOS、Windows和Linux；命令行工具名为thv。',
          '[客户端兼容页面](https://docs.stacklok.com/toolhive/reference/client-compatibility)列出可自动配置的客户端，包括LM Studio 0.3.17及以上版本。',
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
        label: '安装ToolHive之前',
        anchor: 'before-you-install',
      },
      {
        label: 'ToolHive是什么？',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHive是一款开源工具，在容器中运行MCP服务器并接入AI客户端。',
          },
          {
            type: 'plain-terms',
            text: '从列表中选一个工具服务器，ToolHive把它单独启动，并告诉你的AI应用如何连接。',
          },
        ],
        items: [
          '桌面版0.44.1（2026年12月16日），命令行版0.82.0（2026年12月23日）；仓库最近变更见于2026年12月24日。',
          '许可证：Apache 2.0；Stacklok另销售商业Enterprise产品。',
          '桌面版支持Apple芯片或Intel的macOS、Windows 10/11（x64）和Linux x86_64。',
          '桌面应用的错误与性能遥测默认开启，可以关闭。',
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
        title: '安装ToolHive之前',
        content: '**选用前请先核对以下几点。**',
        items: [
          '运行时：先安装并启动Docker、Podman、Colima或Rancher Desktop，参见[安装指南](https://docs.stacklok.com/toolhive/guides-ui/install)。',
          '桌面遥测：文档称使用Sentry、数据经匿名化处理，可在设置中关闭。',
          '命令行统计：执行thv config usage-metrics disable可退出匿名使用统计。',
          '更新：Stacklok于2026年12月发布了[安全公告](https://github.com/stacklok/toolhive/security/advisories)，其中一条为高危；请使用当前版本。',
          '本页补充：前提条件、遥测开关与客户端列表集中说明。',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'ToolHive是什么？',
        content: [
          '**ToolHive把MCP服务器目录与启动器结合起来，每个服务器在容器中运行。** 密钥由工具管理，而不是写进客户端配置文件。',
          '同一项目还提供合并多个服务器的网关、Kubernetes Operator和工具发现优化器。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从下载页面获取桌面应用，或用Homebrew、WinGet安装命令行工具。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            '项目': '桌面应用',
            '说明': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            '项目': 'macOS命令行',
            '说明': 'brew tap stacklok/tap && brew install thv',
          },
          {
            '项目': 'Windows命令行',
            '说明': 'winget install stacklok.thv',
          },
          {
            '项目': '价格',
            '说明': '开源核心免费；Enterprise为商业产品',
          },
          {
            '项目': '隐私政策',
            '说明': '[隐私政策](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: '启动ToolHive之前先启动容器运行时。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: [
          '**以下内容来自项目文档和代码仓库，未经实测。**',
        ],
        items: [
          '可从应用或命令行启动的MCP服务器目录。',
          '每个服务器独立容器，本地服务器默认网络隔离。',
          '自动配置Claude Code、Cursor、LM Studio等受支持客户端。',
          '密钥管理与服务器分组。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**MCP服务器在你电脑上的容器中运行，但它们与谁通信取决于各自的功能。** 连接在线服务的服务器仍会向该服务发送数据，客户端若用云端模型，工具结果也会发给它。容器缩小了服务器的影响范围，但不能保证不被滥用。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**试用第三方MCP服务器并希望将其隔离的人。',
          '**适合：**已经使用Docker或Podman的团队。',
          '**不适合：**无法或不想运行容器运行时的电脑。',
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
            '应用': '[MCPHub](/zh/power-local-llm/mcphub-review)',
            '区别': '把众多MCP服务器统一到一个地址的网页面板。',
          },
          {
            '应用': '[Agentgateway](/zh/power-local-llm/agentgateway-review)',
            '区别': '处理MCP、智能体和LLM流量的网络网关。',
          },
          {
            '应用': '[LocalMCP](/zh/power-local-llm/localmcp-review)',
            '区别': '把自己Mac上的数据作为MCP服务器开放的Mac App Store应用。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。以上工具均未与ToolHive做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'ToolHive自带语言模型吗？',
            a: '不带。它运行工具服务器，模型位于AI客户端或本地运行工具中。',
          },
          {
            q: '有网页版吗？',
            a: '本评测针对桌面应用和命令行；代码仓库还介绍了用于服务器部署的Kubernetes Operator。',
          },
          {
            q: 'ToolHive能配合LM Studio吗？',
            a: '兼容页面列出LM Studio 0.3.17及以上版本支持自动配置。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'ToolHive适合希望在一个应用中隔离管理MCP服务器、并接受以容器运行时为前提的用户。安装后请检查遥测设置，并鉴于近期公告保持更新。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — 下载页面，查阅于2026年12月25日。',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — README与发布记录。',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — 支持平台与运行时要求。',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — 默认隔离及其范围。',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — 支持的客户端。',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — 2026年12月16日发布。',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — 已发布的公告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[MCPHub](/zh/power-local-llm/mcphub-review) — 把众多MCP服务器统一到一个地址的网页面板。',
          '[Agentgateway](/zh/power-local-llm/agentgateway-review) — 处理MCP、智能体和LLM流量的网络网关。',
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
    title: 'ToolHive يتطلب Docker أو Podman: تحقّق قبل التثبيت',
    seoTitle: 'ToolHive يتطلب Docker أو Podman: تحقّق قبل التثبيت',
    intro: 'ToolHive منصة من Stacklok برخصة Apache 2.0 لتشغيل خوادم MCP داخل حاويات، ولها تطبيق لسطح المكتب وأداة سطر أوامر. تستند هذه المراجعة إلى [صفحة التنزيل](https://stacklok.com/download/) والوثائق والمستودعات والإصدارات، التي اطُّلع عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة ToolHive ولم تختبرها.',
    metaDescription: 'يشغّل ToolHive كل خادم MCP في حاوية مستقلة، لذا تحتاج Docker أو Podman أولاً. التثبيت والقياس عن بُعد والأمان والبدائل.',
    twitterDescription: 'مراجعة ToolHive: محرك الحاويات المطلوب، والقياس عن بُعد الذي يمكن إيقافه، ومتى تناسبك أداة أخرى.',
    audience: 'مستخدمو عملاء الذكاء الاصطناعي المحلي ممن يريدون عزل خوادم MCP عن بقية الجهاز ومعرفة المتطلبات مسبقاً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة ToolHive',
    targetKeywords: [
      'مراجعة ToolHive',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      'خوادم mcp في حاويات',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**يثبّت ToolHive خوادم MCP كحاويات معزولة ويربطها بعملاء الذكاء الاصطناعي لديك.** **ولا يأتي بمحرك حاويات خاص به: يجب تثبيت Docker أو Podman أو Colima أو Rancher Desktop وتشغيله أولاً.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يحتاج ToolHive إلى Docker؟',
        answer: 'يحتاج إلى محرك حاويات، وليس Docker بالضرورة. يذكر [دليل التثبيت](https://docs.stacklok.com/toolhive/guides-ui/install) Docker وPodman وColima وRancher Desktop، والأخير تجريبي.',
        bullets: [
          '[عزل الشبكة](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) مفعّل افتراضياً للخوادم المحلية ويشمل حركة HTTP وHTTPS.',
          'تطبيق سطح المكتب متاح لأنظمة macOS وWindows وLinux، وأداة سطر الأوامر اسمها thv.',
          'تذكر [صفحة التوافق](https://docs.stacklok.com/toolhive/reference/client-compatibility) برنامج LM Studio بالإصدار 0.3.17 أو أحدث ضمن العملاء القابلين للإعداد.',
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
        label: 'قبل تثبيت ToolHive',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو ToolHive؟',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHive أداة مفتوحة المصدر تشغّل خوادم MCP في حاويات وتربطها بعملاء الذكاء الاصطناعي.',
          },
          {
            type: 'plain-terms',
            text: 'تختار خادم أدوات من قائمة، فيشغّله ToolHive معزولاً ويُعلم تطبيقك بمكانه.',
          },
        ],
        items: [
          'تطبيق سطح المكتب 0.44.1 (16 ديسمبر 2026) وأداة سطر الأوامر 0.82.0 (23 ديسمبر 2026)؛ آخر تغيير رُصد في 24 ديسمبر 2026.',
          'الرخصة: Apache 2.0، وتبيع Stacklok أيضاً عرضاً تجارياً باسم Enterprise.',
          'سطح المكتب: macOS بمعالج Apple أو Intel، وWindows 10 أو 11 (x64)، وLinux x86_64.',
          'القياس عن بُعد للأخطاء والأداء في التطبيق مفعّل افتراضياً ويمكن إيقافه.',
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
        title: 'قبل تثبيت ToolHive',
        content: '**تحقّق من هذه النقاط قبل اختياره.**',
        items: [
          'المحرك: ثبّت وشغّل Docker أو Podman أو Colima أو Rancher Desktop أولاً؛ راجع [الدليل](https://docs.stacklok.com/toolhive/guides-ui/install).',
          'قياس التطبيق: تقول الوثائق إنه يستخدم Sentry وبيانات مجهّلة ويمكن تعطيله من الإعدادات.',
          'إحصاءات سطر الأوامر: الأمر thv config usage-metrics disable يوقف إحصاءات الاستخدام المجهّلة.',
          'التحديثات: نشرت Stacklok [تنبيهات أمنية](https://github.com/stacklok/toolhive/security/advisories) في ديسمبر 2026، أحدها عالي الخطورة؛ استخدم الإصدار الحالي.',
          'ما تضيفه هذه الصفحة: المتطلب ومفاتيح القياس وقائمة العملاء معاً.',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'ما هو ToolHive؟',
        content: [
          '**يجمع ToolHive بين سجلّ لخوادم MCP ومشغّل يطلق كل خادم داخل حاوية.** وتدير الأداة الأسرار بدلاً من كتابتها في ملفات إعداد العملاء.',
          'ويقدّم المشروع نفسه بوابة تجمع عدة خوادم، ومشغّلاً لـ Kubernetes، ومحسّناً لاكتشاف الأدوات.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**نزّل التطبيق من صفحة التنزيل، أو ثبّت أداة سطر الأوامر عبر Homebrew أو WinGet.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            'البند': 'تطبيق سطح المكتب',
            'التفاصيل': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            'البند': 'سطر الأوامر على macOS',
            'التفاصيل': 'brew tap stacklok/tap && brew install thv',
          },
          {
            'البند': 'سطر الأوامر على Windows',
            'التفاصيل': 'winget install stacklok.thv',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'النواة مفتوحة المصدر مجانية، وEnterprise تجاري',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[سياسة الخصوصية](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'شغّل محرك الحاويات قبل تشغيل ToolHive.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مستمد من وثائق المشروع ومستودعه، ولم يُختبر أي منه.**',
        ],
        items: [
          'سجلّ لخوادم MCP يمكن تشغيلها من التطبيق أو سطر الأوامر.',
          'حاوية لكل خادم مع عزل شبكة افتراضي للخوادم المحلية.',
          'إعداد تلقائي لعملاء مدعومين مثل Claude Code وCursor وLM Studio.',
          'إدارة الأسرار وتجميع الخوادم.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**تعمل خوادم MCP في حاويات على جهازك، لكن جهات اتصالها تتوقف على كل خادم.** فالخادم المرتبط بخدمة على الإنترنت يظل يرسل إليها البيانات، والنموذج السحابي في العميل يتلقى النتائج. تقلّل الحاويات نطاق تأثير الخادم ولا تضمن منع إساءة الاستخدام.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**مناسب:** لمن يجرّب خوادم MCP من أطراف أخرى ويريد احتواءها.',
          '**مناسب:** للفرق التي تستخدم Docker أو Podman بالفعل.',
          '**غير مناسب:** للأجهزة التي لا يمكن أو لا يُراد تشغيل محرك حاويات عليها.',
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
            'التطبيق': '[MCPHub](/ar/power-local-llm/mcphub-review)',
            'أوجه الاختلاف': 'لوحة ويب تجمع خوادم MCP كثيرة في عنوان واحد.',
          },
          {
            'التطبيق': '[Agentgateway](/ar/power-local-llm/agentgateway-review)',
            'أوجه الاختلاف': 'بوابة شبكية لحركة MCP والوكلاء وLLM.',
          },
          {
            'التطبيق': '[LocalMCP](/ar/power-local-llm/localmcp-review)',
            'أوجه الاختلاف': 'تطبيق من Mac App Store يتيح بيانات جهازك كخادم MCP.',
          },
        ],
        note: 'تتغيّر الميزات والتراخيص، فتحقّق من كل مشروع. لم يُختبر أي منها مقابل ToolHive.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يتضمن ToolHive نموذجاً لغوياً؟',
            a: 'لا. يشغّل خوادم الأدوات، والنموذج في عميلك أو مشغّلك المحلي.',
          },
          {
            q: 'هل توجد نسخة ويب؟',
            a: 'تغطي هذه المراجعة التطبيق وسطر الأوامر؛ وتصف المستودعات أيضاً مشغّل Kubernetes للخوادم.',
          },
          {
            q: 'هل يعمل ToolHive مع LM Studio؟',
            a: 'تذكر صفحة التوافق LM Studio 0.3.17 أو أحدث مع إعداد تلقائي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب ToolHive من يريد خوادم MCP معزولة تُدار في تطبيق واحد ويقبل محرك الحاويات شرطاً مسبقاً. افحص إعداد القياس بعد التثبيت، وأبقه محدّثاً نظراً للتنبيهات الأخيرة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — صفحة التنزيل، اطُّلع عليها في 25 ديسمبر 2026.',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — ملف README والإصدارات.',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — المنصات ومتطلب المحرك.',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — العزل الافتراضي ونطاقه.',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — العملاء المدعومون.',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — صدر في 16 ديسمبر 2026.',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — التنبيهات المنشورة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[MCPHub](/ar/power-local-llm/mcphub-review) — لوحة ويب تجمع خوادم MCP كثيرة في عنوان واحد.',
          '[Agentgateway](/ar/power-local-llm/agentgateway-review) — بوابة شبكية لحركة MCP والوكلاء وLLM.',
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
    title: 'ToolHive 설치 전 Docker·Podman 확인',
    seoTitle: 'ToolHive 설치 전 Docker·Podman 확인',
    intro: 'ToolHive는 Stacklok의 Apache 2.0 라이선스 플랫폼으로 MCP 서버를 컨테이너에서 실행하며 데스크톱 앱과 명령줄 도구가 있습니다. 이 리뷰는 [다운로드 페이지](https://stacklok.com/download/), 문서, 저장소, 릴리스를 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 ToolHive를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'ToolHive는 MCP 서버를 각각의 컨테이너에서 실행하므로 먼저 Docker나 Podman이 필요합니다. 설치 방법, 끌 수 있는 텔레메트리, 보안 권고와 대안을 정리합니다.',
    twitterDescription: 'ToolHive 리뷰: 필요한 컨테이너 런타임, 끌 수 있는 텔레메트리, 다른 도구가 나은 경우.',
    audience: '로컬 AI 클라이언트를 쓰며 MCP 서버를 컴퓨터의 나머지와 분리하고, 전제 조건을 먼저 알고 싶은 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ToolHive 리뷰',
    targetKeywords: [
      'ToolHive 리뷰',
      'toolhive mcp',
      'toolhive docker',
      'toolhive podman',
      'toolhive lm studio',
      '컨테이너 mcp 서버',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**ToolHive는 MCP 서버를 격리된 컨테이너로 설치해 AI 클라이언트에 연결합니다.** **자체 컨테이너 엔진은 없으므로 Docker, Podman, Colima, Rancher Desktop 중 하나를 먼저 설치해 실행해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'ToolHive에는 Docker가 필요합니까?',
        answer: '컨테이너 런타임이 필요하며 꼭 Docker일 필요는 없습니다. [설치 안내](https://docs.stacklok.com/toolhive/guides-ui/install)는 Docker, Podman, Colima, Rancher Desktop(실험적)을 안내합니다.',
        bullets: [
          '[네트워크 격리](https://docs.stacklok.com/toolhive/guides-ui/network-isolation)는 로컬 서버에 기본으로 켜지며 HTTP와 HTTPS 트래픽에 적용됩니다.',
          '데스크톱 앱은 macOS, Windows, Linux용이고 명령줄 도구 이름은 thv입니다.',
          '[클라이언트 호환 페이지](https://docs.stacklok.com/toolhive/reference/client-compatibility)는 설정 가능한 클라이언트로 LM Studio 0.3.17 이상을 안내합니다.',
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
        label: 'ToolHive 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'ToolHive란?',
        anchor: 'what-is-toolhive',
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
            text: 'ToolHive는 MCP 서버를 컨테이너에서 실행해 AI 클라이언트에 연결하는 오픈소스 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '목록에서 도구 서버를 고르면 ToolHive가 따로 격리해 실행하고 AI 앱에 연결 위치를 알려 줍니다.',
          },
        ],
        items: [
          '데스크톱 0.44.1(2026년 12월 16일)과 CLI 0.82.0(2026년 12월 23일). 확인한 마지막 변경일은 2026년 12월 24일입니다.',
          '라이선스는 Apache 2.0이며 Stacklok은 상용 Enterprise 상품도 판매합니다.',
          '데스크톱: Apple 실리콘 또는 Intel macOS, Windows 10/11(x64), Linux x86_64.',
          '데스크톱 앱의 오류·성능 텔레메트리는 기본으로 켜져 있으며 끌 수 있습니다.',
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
        title: 'ToolHive 설치 전에',
        content: '**선택하기 전에 다음 항목을 확인해야 합니다.**',
        items: [
          '런타임: Docker, Podman, Colima, Rancher Desktop 중 하나를 먼저 설치해 실행합니다. [안내](https://docs.stacklok.com/toolhive/guides-ui/install) 참고.',
          '앱 텔레메트리: 문서에 따르면 Sentry를 쓰고 익명화되며 설정에서 끌 수 있습니다.',
          'CLI 통계: thv config usage-metrics disable 명령으로 익명 사용 통계를 끕니다.',
          '업데이트: Stacklok은 2026년 12월에 [보안 권고](https://github.com/stacklok/toolhive/security/advisories)를 게시했으며 하나는 높음 등급입니다. 최신 버전을 사용하십시오.',
          '이 페이지가 더하는 것: 전제 조건, 텔레메트리 설정, 클라이언트 목록을 한곳에 정리.',
        ],
      },
      overview: {
        id: 'what-is-toolhive',
        title: 'ToolHive란?',
        content: [
          '**ToolHive는 MCP 서버 목록과 각 서버를 컨테이너에서 실행하는 실행기를 결합합니다.** 비밀 값은 클라이언트 설정 파일에 쓰지 않고 도구가 관리합니다.',
          '같은 프로젝트에는 여러 서버를 묶는 게이트웨이, Kubernetes 오퍼레이터, 도구 탐색 최적화 기능도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**다운로드 페이지에서 앱을 받거나 Homebrew 또는 WinGet으로 명령줄 도구를 설치합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            '항목': '데스크톱 앱',
            '내용': '[stacklok.com/download](https://stacklok.com/download/)',
          },
          {
            '항목': 'macOS CLI',
            '내용': 'brew tap stacklok/tap && brew install thv',
          },
          {
            '항목': 'Windows CLI',
            '내용': 'winget install stacklok.thv',
          },
          {
            '항목': '가격',
            '내용': '오픈소스 핵심은 무료, Enterprise는 상용',
          },
          {
            '항목': '개인정보처리방침',
            '내용': '[개인정보처리방침](https://www.iubenda.com/privacy-policy/29074746)',
          },
        ],
        note: 'ToolHive를 실행하기 전에 컨테이너 런타임을 먼저 실행하십시오.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 내용은 프로젝트 문서와 저장소에 근거하며, 직접 시험하지는 않았습니다.**',
        ],
        items: [
          '앱이나 CLI에서 실행할 수 있는 MCP 서버 목록.',
          '서버별 컨테이너와 로컬 서버의 기본 네트워크 격리.',
          'Claude Code, Cursor, LM Studio 등 지원 클라이언트의 자동 설정.',
          '비밀 값 관리와 서버 그룹화.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**MCP 서버는 내 컴퓨터의 컨테이너에서 실행되지만 통신 대상은 서버마다 다릅니다.** 온라인 서비스용 서버는 해당 서비스로 데이터를 보내고, 클라이언트가 클라우드 모델이면 결과가 그곳에 전달됩니다. 컨테이너는 서버의 영향 범위를 줄이지만 악용을 막는다고 보장하지는 않습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 타사 MCP 서버를 시험하며 격리하고 싶은 사람.',
          '**적합:** 이미 Docker나 Podman을 쓰는 팀.',
          '**부적합:** 컨테이너 런타임을 실행할 수 없거나 원하지 않는 컴퓨터.',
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
            '앱': '[MCPHub](/ko/power-local-llm/mcphub-review)',
            '차이점': '여러 MCP 서버를 한 주소로 묶는 웹 대시보드.',
          },
          {
            '앱': '[Agentgateway](/ko/power-local-llm/agentgateway-review)',
            '차이점': 'MCP, 에이전트, LLM 트래픽을 처리하는 네트워크 게이트웨이.',
          },
          {
            '앱': '[LocalMCP](/ko/power-local-llm/localmcp-review)',
            '차이점': '내 Mac의 데이터를 MCP 서버로 제공하는 Mac App Store 앱.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트에서 확인해야 합니다. ToolHive와 비교 시험한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'ToolHive에 언어 모델이 포함됩니까?',
            a: '아닙니다. 도구 서버를 실행하며 모델은 AI 클라이언트나 로컬 실행기에 있습니다.',
          },
          {
            q: '웹 버전이 있습니까?',
            a: '이 리뷰는 앱과 CLI를 다룹니다. 저장소는 서버 배포용 Kubernetes 오퍼레이터도 설명합니다.',
          },
          {
            q: 'LM Studio와 함께 쓸 수 있습니까?',
            a: '호환 페이지는 자동 설정 대상으로 LM Studio 0.3.17 이상을 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'ToolHive는 MCP 서버를 격리해 한 앱에서 관리하려 하고 컨테이너 런타임이라는 전제를 받아들일 수 있는 사용자에게 맞습니다. 설치 후 텔레메트리 설정을 확인하고 최근 권고를 고려해 최신 상태를 유지하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[stacklok.com/download](https://stacklok.com/download/) — 다운로드 페이지, 2026년 12월 25일 확인.',
          '[stacklok/toolhive](https://github.com/stacklok/toolhive) — README와 릴리스.',
          '[Install guide](https://docs.stacklok.com/toolhive/guides-ui/install) — 지원 플랫폼과 런타임.',
          '[Network isolation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) — 기본 격리와 적용 범위.',
          '[Client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility) — 지원 클라이언트.',
          '[ToolHive UI 0.44.1](https://github.com/stacklok/toolhive-studio/releases/tag/v0.44.1) — 2026년 12월 16일 공개.',
          '[Security advisories](https://github.com/stacklok/toolhive/security/advisories) — 게시된 보안 권고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[MCPHub](/ko/power-local-llm/mcphub-review) — 여러 MCP 서버를 한 주소로 묶는 웹 대시보드.',
          '[Agentgateway](/ko/power-local-llm/agentgateway-review) — MCP, 에이전트, LLM 트래픽을 처리하는 네트워크 게이트웨이.',
          '[LocalMCP](/ko/power-local-llm/localmcp-review) — 내 Mac의 데이터를 MCP 서버로 제공하는 Mac App Store 앱.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
