// HolmesGPT Review (CNCF Sandbox SRE agent for incident investigation; Ollama support experimental)
// Slug: holmesgpt-review
// Sources read 2026-12-25 (no hands-on testing): https://holmesgpt.dev/latest/installation/cli-installation/, https://holmesgpt.dev/latest/ai-providers/ollama/, https://holmesgpt.dev/latest/ai-providers/openai-compatible/, https://github.com/HolmesGPT/holmesgpt#readme, https://github.com/HolmesGPT/holmesgpt/releases/latest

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
    originalSource: 'https://holmesgpt.dev',
    nugget: {
      angle: 'local model support is experimental',
      fact: 'The HolmesGPT Ollama page says Ollama support is experimental, can be tricky to configure, has limited tool calling and recommends trying a hosted model first.',
      sourceUrl: 'https://holmesgpt.dev/latest/ai-providers/ollama/',
      readDate: '2026-12-25',
    },
    title: 'HolmesGPT Review: Ollama Support Is Still Experimental',
    seoTitle: 'HolmesGPT Review: Ollama Support Is Still Experimental',
    intro: '[HolmesGPT](https://holmesgpt.dev/) is an open-source agent that investigates production incidents and looks for root causes across Kubernetes, VMs, cloud services and databases. It is a CNCF Sandbox project. This review is based on the project’s own pages and code repository, read on 25 December 2026. PromptQuorum has not installed or tested HolmesGPT.',
    metaDescription: 'HolmesGPT is a free CNCF Sandbox agent that investigates production incidents. It can use local models, but its Ollama support is experimental.',
    twitterDescription: 'HolmesGPT is a free CNCF Sandbox agent that investigates production incidents. It can use local models, but its Ollama support is experimental.',
    audience: 'SRE and platform engineers who want an AI incident investigator and are weighing a local model against a hosted one.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'HolmesGPT Review',
    targetKeywords: [
      'holmesgpt review',
      'holmesgpt ollama',
      'holmesgpt local ai',
      'holmesgpt local llm',
      'ai sre agent kubernetes',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**HolmesGPT runs on your own machine or cluster and can talk to a local model.** **Its own documentation calls Ollama support experimental, warns that tool calling is limited and advises trying a hosted model first.**',
    quickAnswerTop: {
      en: {
        question: 'Can HolmesGPT run with a local LLM?',
        answer: 'It can, through Ollama or any OpenAI-compatible server, but the model has to support function calling and results can be inconsistent.',
        bullets: [
          'Test with incidents whose cause you already know before relying on a local model.',
          'Whatever Holmes reads from your systems is sent to the model you choose.',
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
        label: 'What Is HolmesGPT?',
        anchor: 'what-is',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits to Know',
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
            text: 'HolmesGPT is a command-line and in-cluster agent that queries your observability tools and explains what is wrong.',
          },
          {
            type: 'plain-terms',
            text: 'You ask why something is failing, and the agent pulls logs, metrics and status from your systems and writes up a likely cause.',
          },
        ],
        items: [
          'Version 0.50.0; last upstream update 23 December 2026, so no stale-project warning applies.',
          'Local models: Ollama and OpenAI-compatible servers are documented; Ollama is labeled experimental.',
          'Access: the README says the agent is read-only and respects RBAC permissions.',
          'License and origin: Apache-2.0, originally created by Robusta.Dev.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**What you need:** Homebrew, pipx or Docker, access to the systems you want investigated, and a model that supports tool calling.',
          '**Known limits:** the Ollama page recommends a hosted model first; small local models may fail to call tools properly.',
          '**Be careful with:** the optional Kubernetes remediation toolset, which can apply changes such as scaling, rollbacks and edits.',
          '**When another tool fits better:** for coding work use a coding agent; for serving models on Kubernetes use a serving operator (see the alternatives).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is HolmesGPT?',
        content: [
          '**HolmesGPT runs an agentic loop: it asks a model what to check, queries live data with built-in toolsets and repeats until it has an explanation.** Toolsets cover Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, cloud providers, databases and many others, and you can add your own.',
          'It can fetch alerts from AlertManager, PagerDuty, OpsGenie or Jira and write findings back. An operator mode runs scheduled health checks in the background. Slack and Teams use goes through the Robusta platform.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the command-line tool with one command, or run it from a container.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Download',
            'How to get it': '`brew tap robusta-dev/homebrew-holmesgpt` then `brew install holmesgpt`, or `pipx install holmesgpt`; Docker and [release archives](https://github.com/HolmesGPT/holmesgpt/releases/latest) for macOS (Apple Silicon), Linux and Windows',
          },
          {
            Option: 'Website',
            'How to get it': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, Apache-2.0 license',
          },
          {
            Option: 'Privacy',
            'How to get it': 'No separate privacy page found; model choice decides where data goes',
          },
        ],
        note: 'The web interface is offered through the Robusta platform, as a service or self-hosted.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Data gathered from your systems goes into the prompt, so the model you pick determines where logs and configuration travel.** With a hosted provider they leave your network; with a model server you run yourself the inference stays on your hardware.',
          'Connected data sources keep their own network calls, and some toolsets reach hosted services. PromptQuorum has not inspected HolmesGPT\'s network traffic.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limits to Know',
        items: [
          '**Memory cap for tools:** each shell tool call is limited (800 MB on x86_64, 1500 MB on ARM by default), and the docs note macOS ignores the cap.',
          '**Quality depends on the model:** the project publishes its own evaluation results; PromptQuorum has not checked them.',
          '**Ollama setups** run through LiteLLM; the docs suggest the OpenAI-compatible endpoint if a model causes trouble.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[Goose](/power-local-llm/goose-review)',
            License: 'Apache-2.0',
            'Key difference': 'General-purpose agent for desktop and command line that can use local models.',
          },
          {
            App: '[OpenCode](/power-local-llm/opencode-review)',
            License: 'MIT',
            'Key difference': 'Terminal coding agent; aimed at code rather than live incidents.',
          },
          {
            App: '[LLMKube](/power-local-llm/llmkube-review)',
            License: 'Apache-2.0',
            'Key difference': 'Kubernetes operator for serving local models; it does not investigate incidents.',
          },
        ],
        note: 'Check each project’s current license and platforms on its own page; none of these was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need Kubernetes?',
            a: 'No. The README says it works with VMs, bare metal, cloud services and containers too.',
          },
          {
            q: 'Which local server should I try besides Ollama?',
            a: 'The OpenAI-compatible page covers local inference servers, provided they support function calling.',
          },
          {
            q: 'Is HolmesGPT a Robusta product?',
            a: 'It was originally created by Robusta.Dev and is now a CNCF Sandbox project; Robusta also offers a platform built around it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'HolmesGPT is an actively developed, open incident investigator with a wide set of data sources. For a team that can use a hosted model it is straightforward to evaluate. If logs must stay in house, plan time to test a tool-calling model on known incidents, because the project itself calls its Ollama route experimental.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — installation documentation, read 25 December 2026.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — documentation on model providers, read 25 December 2026.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — documentation on model providers, read 25 December 2026.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — README with features and install options, read 25 December 2026.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — release list with version and date, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Goose Review](/power-local-llm/goose-review) — General-purpose agent for desktop and command line that can use local models.',
          '[OpenCode Review](/power-local-llm/opencode-review) — Terminal coding agent; aimed at code rather than live incidents.',
          '[LLMKube Review](/power-local-llm/llmkube-review) — Kubernetes operator for serving local models; it does not investigate incidents.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'HolmesGPT Review: Ollama Support Is Still Experimental',
      description: 'HolmesGPT is a free CNCF Sandbox agent that investigates production incidents. It can use local models, but its Ollama support is experimental.',
      url: 'https://www.promptquorum.com/power-local-llm/holmesgpt-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'HolmesGPT',
          url: 'https://holmesgpt.dev',
          softwareVersion: '0.50.0',
          operatingSystem: 'macOS, Linux, Windows',
          license: 'Apache-2.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/holmesgpt-review',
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
          name: 'HolmesGPT Review',
          item: 'https://www.promptquorum.com/power-local-llm/holmesgpt-review',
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
    title: 'HolmesGPT im Test: Ollama-Support noch experimentell',
    seoTitle: 'HolmesGPT im Test: Ollama-Support noch experimentell',
    intro: '[HolmesGPT](https://holmesgpt.dev/) ist ein Open-Source-Agent, der Produktionsstörungen untersucht und Ursachen in Kubernetes, VMs, Cloud-Diensten und Datenbanken sucht. Er ist ein CNCF-Sandbox-Projekt. Dieser Test stützt sich auf die Seiten und das Code-Repository des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat HolmesGPT nicht installiert oder getestet.',
    metaDescription: 'HolmesGPT ist ein kostenloser CNCF-Sandbox-Agent zur Analyse von Störungen. Lokale Modelle gehen, die Ollama-Anbindung gilt aber als experimentell.',
    twitterDescription: 'HolmesGPT ist ein kostenloser CNCF-Sandbox-Agent zur Analyse von Störungen. Lokale Modelle gehen, die Ollama-Anbindung gilt aber als experimentell.',
    audience: 'SRE- und Plattform-Teams, die einen KI-Störungsermittler suchen und lokale gegen gehostete Modelle abwägen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'HolmesGPT im Test',
    targetKeywords: [
      'holmesgpt review',
      'HolmesGPT im Test',
      'HolmesGPT Ollama',
      'HolmesGPT lokale KI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**HolmesGPT läuft auf Ihrem Rechner oder Cluster und kann mit einem lokalen Modell sprechen.** **Die eigene Dokumentation nennt die Ollama-Unterstützung experimentell, warnt vor eingeschränktem Tool Calling und rät, zuerst ein gehostetes Modell zu probieren.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft HolmesGPT mit einem lokalen LLM?',
        answer: 'Ja, über Ollama oder einen OpenAI-kompatiblen Server, doch das Modell muss Function Calling beherrschen, und die Ergebnisse können schwanken.',
        bullets: [
          'Prüfen Sie ein lokales Modell zuerst an Störungen, deren Ursache Sie kennen.',
          'Was Holmes aus Ihren Systemen liest, geht an das gewählte Modell.',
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
        label: 'Was ist HolmesGPT?',
        anchor: 'what-is',
      },
      {
        label: 'Herunterladen und installieren',
        anchor: 'get-it',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Einschränkungen',
        anchor: 'limits',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'HolmesGPT ist ein Agent für Kommandozeile und Cluster, der Ihre Monitoring-Werkzeuge abfragt und erklärt, was nicht stimmt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie fragen, warum etwas ausfällt, und der Agent holt Logs, Metriken und Zustände und beschreibt eine wahrscheinliche Ursache.',
          },
        ],
        items: [
          'Version 0.50.0; letztes Update des Projekts am 23. Dezember 2026, daher keine Warnung wegen Inaktivität.',
          'Lokale Modelle: Ollama und OpenAI-kompatible Server sind dokumentiert; Ollama ist als experimentell markiert.',
          'Zugriff: Laut README liest der Agent nur und beachtet RBAC-Berechtigungen.',
          'Lizenz und Herkunft: Apache-2.0, ursprünglich von Robusta.Dev.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Voraussetzungen:** Homebrew, pipx oder Docker, Zugriff auf die zu untersuchenden Systeme und ein Modell mit Tool Calling.',
          '**Bekannte Grenzen:** Die Ollama-Seite empfiehlt zuerst ein gehostetes Modell; kleine lokale Modelle rufen Tools womöglich falsch auf.',
          '**Vorsicht bei:** dem optionalen Kubernetes-Remediation-Toolset, das Änderungen wie Skalierung, Rollbacks und Bearbeitungen anwenden kann.',
          '**Wann ein anderes Tool besser passt:** für Code ein Coding-Agent, für das Ausliefern von Modellen auf Kubernetes ein Serving-Operator (siehe Alternativen).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist HolmesGPT?',
        content: [
          '**HolmesGPT arbeitet in einer Agentenschleife: Er lässt ein Modell entscheiden, was zu prüfen ist, fragt mit eingebauten Toolsets Live-Daten ab und wiederholt das bis zur Erklärung.** Toolsets gibt es für Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, Cloud-Anbieter, Datenbanken und mehr; eigene lassen sich ergänzen.',
          'Er kann Alarme aus AlertManager, PagerDuty, OpsGenie oder Jira holen und Befunde zurückschreiben. Ein Operator-Modus führt geplante Health-Checks aus. Slack und Teams laufen über die Robusta-Plattform.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen und installieren',
        content: [
          '**Installieren Sie das Kommandozeilen-Tool mit einem Befehl oder starten Sie es als Container.**',
        ],
        columns: [
          'Option',
          'So geht es',
        ],
        rows: [
          {
            Option: 'Download',
            'So geht es': '`brew tap robusta-dev/homebrew-holmesgpt`, dann `brew install holmesgpt`, oder `pipx install holmesgpt`; Docker und [Release-Archive](https://github.com/HolmesGPT/holmesgpt/releases/latest) für macOS (Apple Silicon), Linux und Windows',
          },
          {
            Option: 'Website',
            'So geht es': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            Option: 'Quellcode',
            'So geht es': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            Option: 'Preis',
            'So geht es': 'Kostenlos, Lizenz Apache-2.0',
          },
          {
            Option: 'Datenschutz',
            'So geht es': 'Keine eigene Datenschutzseite gefunden; die Modellwahl bestimmt den Datenweg',
          },
        ],
        note: 'Die Weboberfläche gibt es über die Robusta-Plattform, als Dienst oder selbst gehostet.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Aus Ihren Systemen gesammelte Daten landen im Prompt, daher bestimmt das Modell, wohin Logs und Konfiguration wandern.** Bei einem gehosteten Anbieter verlassen sie Ihr Netz; mit eigenem Modellserver bleibt die Inferenz auf Ihrer Hardware.',
          'Angebundene Datenquellen haben eigene Netzaufrufe, und manche Toolsets erreichen gehostete Dienste. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Einschränkungen',
        items: [
          '**Speichergrenze für Tools:** Jeder Shell-Aufruf ist begrenzt (standardmäßig 800 MB auf x86_64, 1500 MB auf ARM); laut Doku ignoriert macOS die Grenze.',
          '**Die Qualität hängt vom Modell ab:** Das Projekt veröffentlicht eigene Auswertungen; PromptQuorum hat sie nicht geprüft.',
          '**Ollama-Setups** laufen über LiteLLM; bei Problemen empfiehlt die Doku den OpenAI-kompatiblen Endpunkt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Goose](/de/power-local-llm/goose-review)',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Allzweck-Agent für Desktop und Kommandozeile, auch mit lokalen Modellen.',
          },
          {
            App: '[OpenCode](/de/power-local-llm/opencode-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Coding-Agent im Terminal; für Code statt für laufende Störungen.',
          },
          {
            App: '[LLMKube](/de/power-local-llm/llmkube-review)',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Kubernetes-Operator zum Ausliefern lokaler Modelle; er untersucht keine Störungen.',
          },
        ],
        note: 'Prüfen Sie Lizenz und Plattformen auf der jeweiligen Projektseite; die Tools wurden nicht nebeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich Kubernetes?',
            a: 'Nein. Laut README funktioniert es auch mit VMs, Bare Metal, Cloud-Diensten und Containern.',
          },
          {
            q: 'Welcher lokale Server außer Ollama?',
            a: 'Die Seite zu OpenAI-kompatiblen Modellen nennt lokale Inferenzserver, sofern sie Function Calling unterstützen.',
          },
          {
            q: 'Ist HolmesGPT ein Robusta-Produkt?',
            a: 'Es wurde ursprünglich von Robusta.Dev entwickelt und ist heute ein CNCF-Sandbox-Projekt; Robusta bietet auch eine Plattform dazu an.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'HolmesGPT ist ein aktiv entwickelter, offener Störungsermittler mit vielen Datenquellen. Teams, die ein gehostetes Modell nutzen dürfen, können ihn leicht erproben. Müssen Logs im Haus bleiben, planen Sie Zeit ein, ein Modell mit Tool Calling an bekannten Störungen zu testen, denn das Projekt selbst nennt den Ollama-Weg experimentell.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — Installationsdokumentation, gelesen am 25. Dezember 2026.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — Dokumentation zu Modellanbietern, gelesen am 25. Dezember 2026.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — Dokumentation zu Modellanbietern, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — README mit Funktionen und Installationswegen, gelesen am 25. Dezember 2026.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — Release-Liste mit Version und Datum, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Goose im Test](/de/power-local-llm/goose-review) — Allzweck-Agent für Desktop und Kommandozeile, auch mit lokalen Modellen.',
          '[OpenCode im Test](/de/power-local-llm/opencode-review) — Coding-Agent im Terminal; für Code statt für laufende Störungen.',
          '[LLMKube im Test](/de/power-local-llm/llmkube-review) — Kubernetes-Operator zum Ausliefern lokaler Modelle; er untersucht keine Störungen.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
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
    title: 'Avis HolmesGPT : le support Ollama reste expérimental',
    seoTitle: 'Avis HolmesGPT : le support Ollama est expérimental',
    intro: '[HolmesGPT](https://holmesgpt.dev/) est un agent open source qui enquête sur les incidents de production et cherche leurs causes dans Kubernetes, les VM, le cloud et les bases de données. C’est un projet CNCF Sandbox. Cet avis repose sur les pages et le dépôt de code du projet, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé HolmesGPT.',
    metaDescription: 'HolmesGPT est un agent gratuit, projet CNCF Sandbox, qui enquête sur les incidents. Les modèles locaux marchent, mais Ollama reste expérimental.',
    twitterDescription: 'HolmesGPT est un agent gratuit, projet CNCF Sandbox, qui enquête sur les incidents. Les modèles locaux marchent, mais Ollama reste expérimental.',
    audience: 'Équipes SRE et plateforme qui veulent un enquêteur d’incidents IA et hésitent entre modèle local et hébergé.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Avis sur HolmesGPT',
    targetKeywords: [
      'holmesgpt review',
      'Avis sur HolmesGPT',
      'HolmesGPT Ollama',
      'HolmesGPT IA locale',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**HolmesGPT tourne sur votre machine ou votre cluster et peut dialoguer avec un modèle local.** **Sa propre documentation qualifie le support d’Ollama d’expérimental, signale des appels d’outils limités et conseille d’essayer d’abord un modèle hébergé.**',
    quickAnswerTop: {
      fr: {
        question: 'HolmesGPT fonctionne-t-il avec un LLM local ?',
        answer: 'Oui, via Ollama ou un serveur compatible OpenAI, mais le modèle doit gérer les appels de fonctions et les résultats peuvent varier.',
        bullets: [
          'Testez un modèle local sur des incidents dont vous connaissez déjà la cause.',
          'Ce que Holmes lit dans vos systèmes est envoyé au modèle choisi.',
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
        label: 'Qu’est-ce que HolmesGPT ?',
        anchor: 'what-is',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites à connaître',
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
            text: 'HolmesGPT est un agent en ligne de commande et en cluster qui interroge vos outils d’observabilité et explique la panne.',
          },
          {
            type: 'plain-terms',
            text: 'Vous demandez pourquoi quelque chose échoue, et l’agent rassemble journaux, métriques et états puis propose une cause probable.',
          },
        ],
        items: [
          'Version 0.50.0 ; dernière mise à jour du projet le 23 décembre 2026, donc aucune alerte d’inactivité.',
          'Modèles locaux : Ollama et serveurs compatibles OpenAI sont documentés ; Ollama est marqué expérimental.',
          'Accès : selon le README, l’agent est en lecture seule et respecte les droits RBAC.',
          'Licence et origine : Apache-2.0, créé à l’origine par Robusta.Dev.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Ce qu’il faut :** Homebrew, pipx ou Docker, l’accès aux systèmes à analyser et un modèle gérant les appels d’outils.',
          '**Limites connues :** la page Ollama recommande d’abord un modèle hébergé ; de petits modèles locaux peuvent mal appeler les outils.',
          '**Prudence :** le jeu d’outils facultatif de remédiation Kubernetes peut appliquer des changements (mise à l’échelle, retour arrière, modifications).',
          '**Quand préférer un autre outil :** un agent de code pour le code, un opérateur de service pour héberger des modèles sur Kubernetes (voir les alternatives).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que HolmesGPT ?',
        content: [
          '**HolmesGPT fonctionne en boucle : un modèle décide quoi vérifier, des jeux d’outils intégrés interrogent les données en direct, et cela recommence jusqu’à une explication.** Ils couvrent Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, le cloud, les bases de données et bien d’autres ; vous pouvez en ajouter.',
          'Il peut récupérer des alertes d’AlertManager, PagerDuty, OpsGenie ou Jira et y réécrire ses conclusions. Un mode opérateur lance des contrôles planifiés. Slack et Teams passent par la plateforme Robusta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Installez l’outil en ligne de commande en une commande, ou lancez-le en conteneur.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Téléchargement',
            'Comment l’obtenir': '`brew tap robusta-dev/homebrew-holmesgpt` puis `brew install holmesgpt`, ou `pipx install holmesgpt` ; Docker et [archives de version](https://github.com/HolmesGPT/holmesgpt/releases/latest) pour macOS (Apple Silicon), Linux et Windows',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, licence Apache-2.0',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page de confidentialité dédiée trouvée ; le choix du modèle fixe le trajet des données',
          },
        ],
        note: 'L’interface web est proposée via la plateforme Robusta, en service ou auto-hébergée.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Les données collectées dans vos systèmes entrent dans le prompt : le modèle choisi détermine où voyagent journaux et configuration.** Avec un fournisseur hébergé, elles quittent votre réseau ; avec votre propre serveur de modèles, l’inférence reste sur votre matériel.',
          'Les sources connectées gardent leurs propres appels réseau et certains jeux d’outils joignent des services hébergés. PromptQuorum n’a pas inspecté le trafic.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites à connaître',
        items: [
          '**Plafond mémoire des outils :** chaque appel shell est limité (800 Mo sur x86_64, 1500 Mo sur ARM par défaut) ; la doc précise que macOS ignore ce plafond.',
          '**La qualité dépend du modèle :** le projet publie ses propres évaluations, non vérifiées par PromptQuorum.',
          '**Les installations Ollama** passent par LiteLLM ; en cas de souci, la doc propose le point d’accès compatible OpenAI.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Goose](/fr/power-local-llm/goose-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Agent généraliste pour bureau et terminal, utilisable avec des modèles locaux.',
          },
          {
            Application: '[OpenCode](/fr/power-local-llm/opencode-review)',
            Licence: 'MIT',
            'Différence principale': 'Agent de code en terminal ; fait pour le code, pas pour les incidents en cours.',
          },
          {
            Application: '[LLMKube](/fr/power-local-llm/llmkube-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Opérateur Kubernetes pour servir des modèles locaux ; il n’enquête pas sur les incidents.',
          },
        ],
        note: 'Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun de ces outils n’a été testé côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il Kubernetes ?',
            a: 'Non. Le README cite aussi VM, serveurs physiques, services cloud et conteneurs.',
          },
          {
            q: 'Quel serveur local hormis Ollama ?',
            a: 'La page sur les modèles compatibles OpenAI couvre les serveurs d’inférence locaux avec appels de fonctions.',
          },
          {
            q: 'HolmesGPT est-il un produit Robusta ?',
            a: 'Il a été créé par Robusta.Dev et est aujourd’hui un projet CNCF Sandbox ; Robusta propose aussi une plateforme autour.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'HolmesGPT est un enquêteur d’incidents ouvert, activement développé et riche en sources de données. Une équipe autorisée à utiliser un modèle hébergé peut l’évaluer facilement. Si les journaux doivent rester chez vous, prévoyez du temps pour tester un modèle à appels d’outils, car le projet lui-même juge la voie Ollama expérimentale.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — documentation d’installation, consulté le 25 décembre 2026.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — documentation sur les fournisseurs de modèles, consulté le 25 décembre 2026.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — documentation sur les fournisseurs de modèles, consulté le 25 décembre 2026.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — README : fonctions et installation, consulté le 25 décembre 2026.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — liste des versions avec dates, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Goose](/fr/power-local-llm/goose-review) — Agent généraliste pour bureau et terminal, utilisable avec des modèles locaux.',
          '[Avis sur OpenCode](/fr/power-local-llm/opencode-review) — Agent de code en terminal ; fait pour le code, pas pour les incidents en cours.',
          '[Avis sur LLMKube](/fr/power-local-llm/llmkube-review) — Opérateur Kubernetes pour servir des modèles locaux ; il n’enquête pas sur les incidents.',
          '[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Reseña de HolmesGPT: Ollama sigue en fase experimental',
    seoTitle: 'Reseña de HolmesGPT: Ollama todavía es experimental',
    intro: '[HolmesGPT](https://holmesgpt.dev/) es un agente de código abierto que investiga incidentes en producción y busca su causa en Kubernetes, máquinas virtuales, la nube y bases de datos. Es un proyecto del CNCF Sandbox. Esta reseña se basa en las páginas y el repositorio del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado HolmesGPT.',
    metaDescription: 'HolmesGPT es un agente gratuito del CNCF Sandbox que investiga incidentes. Admite modelos locales, pero su soporte de Ollama es experimental.',
    twitterDescription: 'HolmesGPT es un agente gratuito del CNCF Sandbox que investiga incidentes. Admite modelos locales, pero su soporte de Ollama es experimental.',
    audience: 'Equipos SRE y de plataforma que quieren un investigador de incidentes con IA y sopesan modelos locales o alojados.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de HolmesGPT',
    targetKeywords: [
      'holmesgpt review',
      'Reseña de HolmesGPT',
      'HolmesGPT Ollama',
      'HolmesGPT IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**HolmesGPT se ejecuta en tu equipo o clúster y puede hablar con un modelo local.** **Su propia documentación califica de experimental el soporte de Ollama, advierte de llamadas a herramientas limitadas y aconseja probar antes un modelo alojado.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede HolmesGPT usar un LLM local?',
        answer: 'Sí, con Ollama o un servidor compatible con OpenAI, pero el modelo debe admitir llamadas a funciones y los resultados pueden variar.',
        bullets: [
          'Prueba un modelo local con incidentes cuya causa ya conozcas.',
          'Lo que Holmes lee de tus sistemas se envía al modelo elegido.',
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
        label: '¿Qué es HolmesGPT?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Limitaciones',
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
            text: 'HolmesGPT es un agente de línea de comandos y de clúster que consulta tus herramientas de observabilidad y explica qué falla.',
          },
          {
            type: 'plain-terms',
            text: 'Preguntas por qué algo falla y el agente reúne registros, métricas y estados y redacta una causa probable.',
          },
        ],
        items: [
          'Versión 0.50.0; última actualización del proyecto el 23 de diciembre de 2026, por lo que no hay aviso de inactividad.',
          'Modelos locales: se documentan Ollama y servidores compatibles con OpenAI; Ollama figura como experimental.',
          'Acceso: según el README, el agente es de solo lectura y respeta los permisos RBAC.',
          'Licencia y origen: Apache-2.0, creado originalmente por Robusta.Dev.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Qué necesitas:** Homebrew, pipx o Docker, acceso a los sistemas a investigar y un modelo con llamadas a herramientas.',
          '**Límites conocidos:** la página de Ollama recomienda empezar con un modelo alojado; modelos locales pequeños pueden fallar al llamar herramientas.',
          '**Ten cuidado con:** el conjunto opcional de remediación de Kubernetes, que puede aplicar cambios como escalado, reversión y ediciones.',
          '**Cuándo conviene otra herramienta:** un agente de código para programar y un operador de servicio para alojar modelos en Kubernetes (ver alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es HolmesGPT?',
        content: [
          '**HolmesGPT funciona en bucle: un modelo decide qué revisar, conjuntos de herramientas consultan datos en vivo y se repite hasta dar una explicación.** Cubren Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, proveedores de nube, bases de datos y más; puedes añadir los tuyos.',
          'Puede traer alertas de AlertManager, PagerDuty, OpsGenie o Jira y devolver sus hallazgos. Un modo operador ejecuta comprobaciones programadas. Slack y Teams pasan por la plataforma Robusta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Instala la herramienta de línea de comandos con una orden o ejecútala en un contenedor.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Descarga',
            'Cómo obtenerlo': '`brew tap robusta-dev/homebrew-holmesgpt` y `brew install holmesgpt`, o `pipx install holmesgpt`; Docker y [archivos de versión](https://github.com/HolmesGPT/holmesgpt/releases/latest) para macOS (Apple Silicon), Linux y Windows',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis, licencia Apache-2.0',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'No se halló página de privacidad propia; el modelo elegido decide a dónde van los datos',
          },
        ],
        note: 'La interfaz web se ofrece mediante la plataforma Robusta, como servicio o autoalojada.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Los datos recogidos de tus sistemas entran en el prompt, así que el modelo decide adónde viajan registros y configuración.** Con un proveedor alojado salen de tu red; con tu propio servidor de modelos la inferencia queda en tu hardware.',
          'Las fuentes conectadas mantienen sus llamadas de red y algunos conjuntos acceden a servicios alojados. PromptQuorum no ha inspeccionado el tráfico.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitaciones',
        items: [
          '**Límite de memoria de herramientas:** cada llamada de shell está acotada (800 MB en x86_64 y 1500 MB en ARM por defecto); la documentación dice que macOS ignora el límite.',
          '**La calidad depende del modelo:** el proyecto publica sus evaluaciones, que PromptQuorum no ha verificado.',
          '**Las instalaciones con Ollama** pasan por LiteLLM; si un modelo falla, la documentación propone el endpoint compatible con OpenAI.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Goose](/es/power-local-llm/goose-review)',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Agente generalista de escritorio y terminal que puede usar modelos locales.',
          },
          {
            App: '[OpenCode](/es/power-local-llm/opencode-review)',
            Licencia: 'MIT',
            'Diferencia clave': 'Agente de código en terminal, pensado para código y no para incidentes en curso.',
          },
          {
            App: '[LLMKube](/es/power-local-llm/llmkube-review)',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Operador de Kubernetes para servir modelos locales; no investiga incidentes.',
          },
        ],
        note: 'Comprueba la licencia y las plataformas en la página de cada proyecto; no se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito Kubernetes?',
            a: 'No. El README menciona también máquinas virtuales, servidores físicos, nube y contenedores.',
          },
          {
            q: '¿Qué servidor local además de Ollama?',
            a: 'La página de modelos compatibles con OpenAI incluye servidores de inferencia locales con llamadas a funciones.',
          },
          {
            q: '¿Es un producto de Robusta?',
            a: 'Lo creó Robusta.Dev y hoy es un proyecto del CNCF Sandbox; Robusta ofrece además una plataforma en torno a él.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'HolmesGPT es un investigador de incidentes abierto, en desarrollo activo y con muchas fuentes de datos. Un equipo que pueda usar un modelo alojado lo evaluará con facilidad. Si los registros no pueden salir, reserva tiempo para probar un modelo con herramientas, porque el propio proyecto llama experimental a la vía de Ollama.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — documentación de instalación, leído el 25 de diciembre de 2026.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — documentación de proveedores de modelos, leído el 25 de diciembre de 2026.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — documentación de proveedores de modelos, leído el 25 de diciembre de 2026.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — README con funciones e instalación, leído el 25 de diciembre de 2026.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — lista de versiones con fechas, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Goose](/es/power-local-llm/goose-review) — Agente generalista de escritorio y terminal que puede usar modelos locales.',
          '[Reseña de OpenCode](/es/power-local-llm/opencode-review) — Agente de código en terminal, pensado para código y no para incidentes en curso.',
          '[Reseña de LLMKube](/es/power-local-llm/llmkube-review) — Operador de Kubernetes para servir modelos locales; no investiga incidentes.',
          '[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Análise do HolmesGPT: suporte a Ollama é experimental',
    seoTitle: 'Análise do HolmesGPT: Ollama ainda é experimental',
    intro: 'O [HolmesGPT](https://holmesgpt.dev/) é um agente de código aberto que investiga incidentes em produção e busca causas em Kubernetes, máquinas virtuais, nuvem e bancos de dados. É um projeto do CNCF Sandbox. Esta análise se baseia nas páginas e no repositório do projeto, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o HolmesGPT.',
    metaDescription: 'O HolmesGPT é um agente gratuito do CNCF Sandbox que investiga incidentes. Aceita modelos locais, mas o suporte ao Ollama ainda é experimental.',
    twitterDescription: 'O HolmesGPT é um agente gratuito do CNCF Sandbox que investiga incidentes. Aceita modelos locais, mas o suporte ao Ollama ainda é experimental.',
    audience: 'Times de SRE e plataforma que querem um investigador de incidentes com IA e comparam modelos locais e hospedados.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do HolmesGPT',
    targetKeywords: [
      'holmesgpt review',
      'Análise do HolmesGPT',
      'HolmesGPT Ollama',
      'HolmesGPT IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O HolmesGPT roda na sua máquina ou cluster e pode conversar com um modelo local.** **A própria documentação chama o suporte ao Ollama de experimental, avisa que as chamadas de ferramentas são limitadas e aconselha testar antes um modelo hospedado.**',
    quickAnswerTop: {
      pt: {
        question: 'O HolmesGPT funciona com um LLM local?',
        answer: 'Sim, via Ollama ou um servidor compatível com OpenAI, mas o modelo precisa suportar chamadas de função e os resultados podem variar.',
        bullets: [
          'Teste um modelo local com incidentes cuja causa você já conhece.',
          'O que o Holmes lê dos seus sistemas é enviado ao modelo escolhido.',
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
        label: 'O que é o HolmesGPT?',
        anchor: 'what-is',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limitações',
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
            text: 'O HolmesGPT é um agente de linha de comando e de cluster que consulta suas ferramentas de observabilidade e explica o que está errado.',
          },
          {
            type: 'plain-terms',
            text: 'Você pergunta por que algo falha, e o agente reúne logs, métricas e estados e escreve uma causa provável.',
          },
        ],
        items: [
          'Versão 0.50.0; última atualização do projeto em 23 de dezembro de 2026, portanto sem alerta de inatividade.',
          'Modelos locais: Ollama e servidores compatíveis com OpenAI são documentados; o Ollama aparece como experimental.',
          'Acesso: segundo o README, o agente é somente leitura e respeita permissões RBAC.',
          'Licença e origem: Apache-2.0, criado originalmente pela Robusta.Dev.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Do que você precisa:** Homebrew, pipx ou Docker, acesso aos sistemas a investigar e um modelo com chamadas de ferramentas.',
          '**Limites conhecidos:** a página do Ollama recomenda começar com um modelo hospedado; modelos locais pequenos podem errar ao chamar ferramentas.',
          '**Cuidado com:** o conjunto opcional de remediação do Kubernetes, que pode aplicar mudanças como escala, rollback e edições.',
          '**Quando outra ferramenta serve melhor:** um agente de código para programar e um operador de serving para hospedar modelos no Kubernetes (veja as alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o HolmesGPT?',
        content: [
          '**O HolmesGPT trabalha em ciclo: um modelo decide o que verificar, conjuntos de ferramentas consultam dados ao vivo e isso se repete até haver uma explicação.** Eles cobrem Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, provedores de nuvem, bancos de dados e outros; dá para adicionar os seus.',
          'Ele pode buscar alertas no AlertManager, PagerDuty, OpsGenie ou Jira e devolver as conclusões. Um modo operador faz verificações agendadas. Slack e Teams passam pela plataforma Robusta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale a ferramenta de linha de comando com um comando ou rode em contêiner.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Download',
            'Como obter': '`brew tap robusta-dev/homebrew-holmesgpt` e `brew install holmesgpt`, ou `pipx install holmesgpt`; Docker e [arquivos de versão](https://github.com/HolmesGPT/holmesgpt/releases/latest) para macOS (Apple Silicon), Linux e Windows',
          },
          {
            'Opção': 'Site',
            'Como obter': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito, licença Apache-2.0',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Nenhuma página de privacidade própria encontrada; o modelo escolhido define o caminho dos dados',
          },
        ],
        note: 'A interface web é oferecida pela plataforma Robusta, como serviço ou auto-hospedada.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Os dados coletados dos seus sistemas entram no prompt, então o modelo define para onde vão logs e configurações.** Com um provedor hospedado eles saem da sua rede; com seu próprio servidor de modelos a inferência fica no seu hardware.',
          'As fontes conectadas mantêm suas chamadas de rede e alguns conjuntos acessam serviços hospedados. O PromptQuorum não inspecionou o tráfego.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitações',
        items: [
          '**Limite de memória das ferramentas:** cada chamada de shell é limitada (800 MB em x86_64 e 1500 MB em ARM por padrão); a documentação diz que o macOS ignora o limite.',
          '**A qualidade depende do modelo:** o projeto publica avaliações próprias, não verificadas pelo PromptQuorum.',
          '**Configurações com Ollama** passam pelo LiteLLM; se um modelo falhar, a documentação sugere o endpoint compatível com OpenAI.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Goose](/pt/power-local-llm/goose-review)',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Agente de uso geral para desktop e terminal, com modelos locais.',
          },
          {
            App: '[OpenCode](/pt/power-local-llm/opencode-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Agente de código no terminal, voltado a código e não a incidentes em andamento.',
          },
          {
            App: '[LLMKube](/pt/power-local-llm/llmkube-review)',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Operador Kubernetes para servir modelos locais; não investiga incidentes.',
          },
        ],
        note: 'Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de Kubernetes?',
            a: 'Não. O README cita também máquinas virtuais, servidores físicos, nuvem e contêineres.',
          },
          {
            q: 'Qual servidor local além do Ollama?',
            a: 'A página de modelos compatíveis com OpenAI abrange servidores de inferência locais com chamadas de função.',
          },
          {
            q: 'É um produto da Robusta?',
            a: 'Foi criado pela Robusta.Dev e hoje é um projeto do CNCF Sandbox; a Robusta também oferece uma plataforma em torno dele.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O HolmesGPT é um investigador de incidentes aberto, em desenvolvimento ativo e com muitas fontes de dados. Um time que pode usar um modelo hospedado avalia com facilidade. Se os logs precisam ficar em casa, reserve tempo para testar um modelo com ferramentas, pois o próprio projeto chama a rota do Ollama de experimental.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — documentação de instalação, lido em 25 de dezembro de 2026.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — documentação sobre provedores de modelos, lido em 25 de dezembro de 2026.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — documentação sobre provedores de modelos, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — README com recursos e instalação, lido em 25 de dezembro de 2026.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — lista de versões com datas, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Goose](/pt/power-local-llm/goose-review) — Agente de uso geral para desktop e terminal, com modelos locais.',
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review) — Agente de código no terminal, voltado a código e não a incidentes em andamento.',
          '[Análise do LLMKube](/pt/power-local-llm/llmkube-review) — Operador Kubernetes para servir modelos locais; não investiga incidentes.',
          '[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'HolmesGPTレビュー：Ollama対応はまだ実験的',
    seoTitle: 'HolmesGPTレビュー：Ollama対応はまだ実験的な段階',
    intro: '[HolmesGPT](https://holmesgpt.dev/)は、本番障害を調査しKubernetes、VM、クラウド、データベースから原因を探るオープンソースのエージェントで、CNCF Sandboxプロジェクトです。 本レビューは2026年12月25日に確認したプロジェクトの公式ページとリポジトリに基づきます。PromptQuorumはHolmesGPTをインストールもテストもしていません。',
    metaDescription: 'HolmesGPTは障害を調査する無料のCNCF Sandboxエージェントです。ローカルモデルも使えますが、Ollama対応は実験的とされています。条件と制限を整理します。',
    twitterDescription: 'HolmesGPTは障害を調査する無料のCNCF Sandboxエージェントです。ローカルモデルも使えますが、Ollama対応は実験的とされています。条件と制限を整理します。',
    audience: 'AIによる障害調査を検討し、ローカルモデルとホスト型を比べたいSREやプラットフォーム担当者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'HolmesGPTレビュー',
    targetKeywords: [
      'holmesgpt review',
      'HolmesGPTレビュー',
      'HolmesGPT Ollama',
      'HolmesGPT ローカルAI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**HolmesGPTは自分のPCやクラスタで動き、ローカルモデルとも連携できます。** **ただし公式ドキュメントはOllama対応を実験的とし、ツール呼び出しに制限があるため、まずホスト型モデルを試すよう勧めています。**',
    quickAnswerTop: {
      ja: {
        question: 'HolmesGPTはローカルLLMで動きますか？',
        answer: 'OllamaかOpenAI互換サーバー経由で使えますが、モデルに関数呼び出し対応が必要で、結果は安定しないことがあります。',
        bullets: [
          'ローカルモデルは、原因が分かっている過去の障害でまず試してください。',
          'Holmesがシステムから読み取った内容は、選んだモデルに送られます。',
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
        label: 'HolmesGPTとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '知っておきたい制限',
        anchor: 'limits',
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
            text: 'HolmesGPTは、監視ツールに問い合わせて異常の原因を説明する、コマンドラインとクラスタ向けのエージェントです。',
          },
          {
            type: 'plain-terms',
            text: 'なぜ失敗するのかと尋ねると、ログやメトリクス、状態を集めて、ありそうな原因をまとめます。',
          },
        ],
        items: [
          'バージョン0.50.0。プロジェクトの最終更新は2026年12月23日のため、更新停止の警告はありません。',
          'ローカルモデル：OllamaとOpenAI互換サーバーの手順があり、Ollamaは実験的と明記されています。',
          'アクセス：READMEによれば読み取り専用で、RBACの権限に従います。',
          'ライセンスと出自：Apache-2.0。もとはRobusta.Devが開発しました。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**必要なもの：** Homebrew、pipx、Dockerのいずれか、調査対象へのアクセス権、ツール呼び出し対応モデル。',
          '**既知の制限：** Ollamaのページは先にホスト型を推奨しています。小型のローカルモデルはツールを正しく呼べないことがあります。',
          '**注意点：** 任意のKubernetes修復ツールセットは、スケーリング、ロールバック、編集などの変更を適用できます。',
          '**他が向く場合：** コード作業にはコーディングエージェント、Kubernetesでのモデル提供には配信用オペレーターを（下の代替参照）。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'HolmesGPTとは',
        content: [
          '**HolmesGPTはエージェントループで動きます。モデルが調べる対象を決め、内蔵ツールセットで実データを取得し、説明がつくまで繰り返します。** Kubernetes、Prometheus、Grafana、Loki、Elasticsearch、各クラウド、データベースなどに対応し、独自追加もできます。',
          'AlertManager、PagerDuty、OpsGenie、Jiraからアラートを取り込み、結果を書き戻せます。オペレーターモードは定期ヘルスチェックを実行します。SlackとTeamsはRobustaプラットフォーム経由です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**コマンド1つでCLIを導入するか、コンテナで実行します。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'ダウンロード',
            '入手先': '`brew tap robusta-dev/homebrew-holmesgpt`の後`brew install holmesgpt`、または`pipx install holmesgpt`。DockerとmacOS（Apple Silicon）・Linux・Windows向け[リリースアーカイブ](https://github.com/HolmesGPT/holmesgpt/releases/latest)もあります',
          },
          {
            '項目': '公式サイト',
            '入手先': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            '項目': '料金',
            '入手先': '無料、Apache-2.0ライセンス',
          },
          {
            '項目': 'プライバシー',
            '入手先': '専用のプライバシーページは見つかりません。モデルの選択でデータの行き先が決まります',
          },
        ],
        note: 'WebUIはRobustaプラットフォームを通じて、SaaSかセルフホストで提供されます。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**システムから集めたデータはプロンプトに入るため、ログや設定の行き先は選ぶモデルで決まります。** ホスト型では社外に送られ、自前のモデルサーバーなら推論は自分のハードウェア内で完結します。',
          '接続したデータソースは独自の通信を行い、一部のツールセットは外部サービスに接続します。PromptQuorumは通信を調べていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '知っておきたい制限',
        items: [
          '**ツールのメモリ上限：** シェル呼び出しごとに制限があります（既定はx86_64で800MB、ARMで1500MB）。macOSでは無視されるとドキュメントにあります。',
          '**品質はモデル次第：** プロジェクトは独自の評価結果を公開していますが、PromptQuorumは検証していません。',
          '**Ollama構成**はLiteLLM経由です。問題が出る場合はOpenAI互換エンドポイントが案内されています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Goose](/ja/power-local-llm/goose-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'ローカルモデルも使える、デスクトップとCLIの汎用エージェント。',
          },
          {
            'アプリ': '[OpenCode](/ja/power-local-llm/opencode-review)',
            'ライセンス': 'MIT',
            '主な違い': 'ターミナルのコーディングエージェント。稼働中の障害ではなくコード向けです。',
          },
          {
            'アプリ': '[LLMKube](/ja/power-local-llm/llmkube-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'ローカルモデルを配信するKubernetesオペレーターで、障害調査はしません。',
          },
        ],
        note: 'ライセンスと対応OSは各プロジェクトのページで確認してください。並べて比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Kubernetesは必須ですか？',
            a: 'いいえ。READMEによればVM、物理サーバー、クラウドサービス、コンテナにも使えます。',
          },
          {
            q: 'Ollama以外のローカルサーバーは？',
            a: 'OpenAI互換モデルのページが、関数呼び出し対応のローカル推論サーバーを扱っています。',
          },
          {
            q: 'Robustaの製品ですか？',
            a: 'もとはRobusta.Devが開発し、現在はCNCF Sandboxプロジェクトです。Robustaは関連プラットフォームも提供しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'HolmesGPTは開発が活発で、データソースが豊富なオープンな障害調査ツールです。ホスト型モデルを使えるチームなら評価は簡単です。ログを社内に残す必要がある場合は、プロジェクト自身がOllamaを実験的と呼んでいるので、既知の障害でツール呼び出し対応モデルを試す時間を見込んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — インストール手順のドキュメント, 2026年12月25日確認.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — モデルプロバイダーのドキュメント, 2026年12月25日確認.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — モデルプロバイダーのドキュメント, 2026年12月25日確認.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — 機能とインストール方法を記載したREADME, 2026年12月25日確認.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — バージョンと日付を示すリリース一覧, 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Gooseレビュー](/ja/power-local-llm/goose-review) — ローカルモデルも使える、デスクトップとCLIの汎用エージェント。',
          '[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ターミナルのコーディングエージェント。稼働中の障害ではなくコード向けです。',
          '[LLMKubeレビュー](/ja/power-local-llm/llmkube-review) — ローカルモデルを配信するKubernetesオペレーターで、障害調査はしません。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ.',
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
    title: 'HolmesGPT 评测：Ollama 支持仍处于实验阶段',
    seoTitle: 'HolmesGPT 评测：Ollama 支持仍处于实验阶段',
    intro: '[HolmesGPT](https://holmesgpt.dev/) 是开源智能体，用于排查生产故障，在 Kubernetes、虚拟机、云服务和数据库中查找根因，属于 CNCF Sandbox 项目。 本文依据2026年12月25日查阅的项目官方页面和代码仓库撰写。PromptQuorum 没有安装或测试过 HolmesGPT。',
    metaDescription: 'HolmesGPT 是排查生产故障的免费 CNCF Sandbox 智能体。它支持本地模型，但官方称 Ollama 支持仍属实验性。本文整理使用条件与限制。',
    twitterDescription: 'HolmesGPT 是排查生产故障的免费 CNCF Sandbox 智能体。它支持本地模型，但官方称 Ollama 支持仍属实验性。本文整理使用条件与限制。',
    audience: '考虑用 AI 排查故障、并在本地模型与托管模型间权衡的 SRE 和平台工程师。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'HolmesGPT 评测',
    targetKeywords: [
      'holmesgpt review',
      'HolmesGPT 评测',
      'HolmesGPT Ollama',
      'HolmesGPT 本地 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**HolmesGPT 运行在你自己的机器或集群上，可以对接本地模型。** **但官方文档称其 Ollama 支持是实验性的，工具调用能力有限，建议先用托管模型尝试。**',
    quickAnswerTop: {
      zh: {
        question: 'HolmesGPT 能用本地 LLM 吗？',
        answer: '可以通过 Ollama 或 OpenAI 兼容服务器使用，但模型必须支持函数调用，结果可能不稳定。',
        bullets: [
          '先用已知原因的历史故障检验本地模型。',
          'Holmes 从系统中读取的内容会发送给你选的模型。',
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
        label: 'HolmesGPT 是什么？',
        anchor: 'what-is',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '需要了解的限制',
        anchor: 'limits',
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
            text: 'HolmesGPT 是命令行与集群内智能体，查询你的可观测性工具并说明问题所在。',
          },
          {
            type: 'plain-terms',
            text: '你问某个服务为何出错，它收集日志、指标和状态，给出可能的原因。',
          },
        ],
        items: [
          '版本 0.50.0；项目最近更新于2026年12月23日，因此没有停更警告。',
          '本地模型：文档涵盖 Ollama 和 OpenAI 兼容服务器，Ollama 标注为实验性。',
          '访问权限：README 称其只读并遵循 RBAC 权限。',
          '许可与来源：Apache-2.0，最初由 Robusta.Dev 创建。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**需要什么：** Homebrew、pipx 或 Docker，待排查系统的访问权限，以及支持工具调用的模型。',
          '**已知限制：** Ollama 页面建议先用托管模型；小型本地模型可能无法正确调用工具。',
          '**需要留意：** 可选的 Kubernetes 修复工具集可以执行扩缩容、回滚和编辑等变更。',
          '**何时换别的工具：** 写代码用编程智能体，在 Kubernetes 上部署模型用模型服务 Operator（见下面的替代方案）。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'HolmesGPT 是什么？',
        content: [
          '**HolmesGPT 以智能体循环工作：由模型决定查什么，用内置工具集读取实时数据，反复直到能给出解释。** 工具集覆盖 Kubernetes、Prometheus、Grafana、Loki、Elasticsearch、各类云、数据库等，也可自定义。',
          '它能从 AlertManager、PagerDuty、OpsGenie 或 Jira 拉取告警并回写结论。Operator 模式执行定时健康检查。Slack 和 Teams 通过 Robusta 平台使用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**一条命令安装命令行工具，或用容器运行。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '下载',
            '获取方法': '执行 `brew tap robusta-dev/homebrew-holmesgpt` 后 `brew install holmesgpt`，或 `pipx install holmesgpt`；另有 Docker 及 macOS（Apple Silicon）、Linux、Windows 的[发布压缩包](https://github.com/HolmesGPT/holmesgpt/releases/latest)',
          },
          {
            '项目': '官网',
            '获取方法': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            '项目': '价格',
            '获取方法': '免费，Apache-2.0 许可证',
          },
          {
            '项目': '隐私',
            '获取方法': '未找到独立隐私页面；数据去向由所选模型决定',
          },
        ],
        note: '网页界面通过 Robusta 平台提供，可用 SaaS 或自托管。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**从系统收集的数据会进入提示词，因此日志和配置流向何处取决于所选模型。** 使用托管服务时数据会离开你的网络；用自建模型服务器时推理留在自己的硬件上。',
          '接入的数据源仍有各自的网络请求，部分工具集会访问托管服务。PromptQuorum 没有检查过网络流量。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '需要了解的限制',
        items: [
          '**工具内存上限：** 每次 shell 调用都有限制（默认 x86_64 为 800 MB，ARM 为 1500 MB），文档称 macOS 会忽略该上限。',
          '**质量取决于模型：** 项目公布了自己的评测结果，PromptQuorum 未加核实。',
          '**Ollama 配置**经由 LiteLLM；若模型出现问题，文档建议改用 OpenAI 兼容端点。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Goose](/zh/power-local-llm/goose-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '桌面与命令行的通用智能体，可使用本地模型。',
          },
          {
            '应用': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '许可证': 'MIT',
            '主要区别': '终端编程智能体，面向代码而非正在发生的故障。',
          },
          {
            '应用': '[LLMKube](/zh/power-local-llm/llmkube-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '用于部署本地模型的 Kubernetes Operator，不做故障排查。',
          },
        ],
        note: '请在各项目页面核对许可证和平台；我们没有对它们做并排测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '必须用 Kubernetes 吗？',
            a: '不必。README 称虚拟机、物理机、云服务和容器也适用。',
          },
          {
            q: '除 Ollama 外用什么本地服务器？',
            a: 'OpenAI 兼容模型页面涵盖支持函数调用的本地推理服务器。',
          },
          {
            q: '这是 Robusta 的产品吗？',
            a: '它最初由 Robusta.Dev 创建，现为 CNCF Sandbox 项目；Robusta 也提供相关平台。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'HolmesGPT 是一个开发活跃、数据源丰富的开源故障排查工具。能使用托管模型的团队很容易上手评估。若日志必须留在内部，请预留时间用已知故障测试支持工具调用的模型，因为项目自己也称 Ollama 路线是实验性的。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — 安装文档, 2026年12月25日查阅.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — 模型提供方文档, 2026年12月25日查阅.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — 模型提供方文档, 2026年12月25日查阅.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — 包含功能和安装方式的 README, 2026年12月25日查阅.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — 含版本号和日期的发布列表, 2026年12月25日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Goose 评测](/zh/power-local-llm/goose-review) — 桌面与命令行的通用智能体，可使用本地模型。',
          '[OpenCode 评测](/zh/power-local-llm/opencode-review) — 终端编程智能体，面向代码而非正在发生的故障。',
          '[LLMKube 评测](/zh/power-local-llm/llmkube-review) — 用于部署本地模型的 Kubernetes Operator，不做故障排查。',
          '[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具目录.',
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
    title: 'مراجعة HolmesGPT: دعم Ollama لا يزال تجريبيًا',
    seoTitle: 'مراجعة HolmesGPT: دعم Ollama ما زال تجريبيًا فقط',
    intro: '[HolmesGPT](https://holmesgpt.dev/) وكيل مفتوح المصدر يحقق في أعطال الإنتاج ويبحث عن أسبابها في Kubernetes والأجهزة الافتراضية والخدمات السحابية وقواعد البيانات، وهو مشروع ضمن CNCF Sandbox. تستند هذه المراجعة إلى صفحات المشروع ومستودع شيفرته كما قُرئت في 25 ديسمبر 2026. لم يقم PromptQuorum بتثبيت HolmesGPT أو اختباره.',
    metaDescription: 'HolmesGPT وكيل مجاني ضمن CNCF Sandbox يحقق في أعطال الأنظمة. يعمل مع نماذج محلية، لكن دعمه لـ Ollama ما زال تجريبيًا. ما يجب معرفته قبل الاعتماد.',
    twitterDescription: 'HolmesGPT وكيل مجاني ضمن CNCF Sandbox يحقق في أعطال الأنظمة. يعمل مع نماذج محلية، لكن دعمه لـ Ollama ما زال تجريبيًا. ما يجب معرفته قبل الاعتماد.',
    audience: 'مهندسو SRE والمنصات الذين يريدون محققًا في الأعطال ويوازنون بين نموذج محلي ومستضاف.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة HolmesGPT',
    targetKeywords: [
      'holmesgpt review',
      'مراجعة HolmesGPT',
      'HolmesGPT Ollama',
      'HolmesGPT الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**يعمل HolmesGPT على جهازك أو عنقودك ويمكنه التحدث إلى نموذج محلي.** **غير أن توثيقه يصف دعم Ollama بالتجريبي، وينبّه إلى محدودية استدعاء الأدوات، وينصح بتجربة نموذج مستضاف أولًا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل HolmesGPT مع نموذج لغوي محلي؟',
        answer: 'نعم عبر Ollama أو خادم متوافق مع OpenAI، لكن على النموذج دعم استدعاء الدوال، وقد تتفاوت النتائج.',
        bullets: [
          'اختبر النموذج المحلي على أعطال تعرف سببها مسبقًا.',
          'ما يقرؤه Holmes من أنظمتك يُرسل إلى النموذج الذي تختاره.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو HolmesGPT؟',
        anchor: 'what-is',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'قيود ينبغي معرفتها',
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
        label: 'قراءة ذات صلة',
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
            text: 'HolmesGPT وكيل لسطر الأوامر والعنقود يستعلم أدوات المراقبة لديك ويشرح موضع الخلل.',
          },
          {
            type: 'plain-terms',
            text: 'تسأل لماذا يتعطل شيء ما، فيجمع السجلات والمقاييس والحالات ويكتب سببًا مرجحًا.',
          },
        ],
        items: [
          'الإصدار 0.50.0؛ آخر تحديث للمشروع في 23 ديسمبر 2026، لذا لا ينطبق تحذير التوقف.',
          'النماذج المحلية: Ollama والخوادم المتوافقة مع OpenAI موثقة، وOllama موسوم بالتجريبي.',
          'الصلاحيات: يقول README إن الوكيل للقراءة فقط ويحترم أذونات RBAC.',
          'الرخصة والمنشأ: Apache-2.0، أنشأه في الأصل Robusta.Dev.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**ما تحتاجه:** Homebrew أو pipx أو Docker، وصلاحية الوصول إلى الأنظمة المراد فحصها، ونموذج يدعم استدعاء الأدوات.',
          '**قيود معروفة:** توصي صفحة Ollama بنموذج مستضاف أولًا، وقد تخفق النماذج المحلية الصغيرة في استدعاء الأدوات.',
          '**انتبه إلى:** مجموعة أدوات المعالجة الاختيارية لـ Kubernetes التي تطبّق تغييرات مثل تغيير الحجم والتراجع والتعديل.',
          '**متى تناسبك أداة أخرى:** وكيل برمجة للشيفرة، ومشغّل خدمة لتقديم النماذج على Kubernetes (انظر البدائل).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو HolmesGPT؟',
        content: [
          '**يعمل HolmesGPT في حلقة: يقرر النموذج ما يُفحص، وتستعلم الأدوات المدمجة البيانات الحية، وتتكرر العملية حتى يتضح التفسير.** تشمل الأدوات Kubernetes وPrometheus وGrafana وLoki وElasticsearch ومزوّدي السحابة وقواعد البيانات وغيرها، ويمكنك إضافة أدواتك.',
          'يستطيع جلب التنبيهات من AlertManager أو PagerDuty أو OpsGenie أو Jira وكتابة النتائج فيها. ويجري وضع المشغّل فحوصًا صحية مجدولة. أما Slack وTeams فعبر منصة Robusta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**ثبّت أداة سطر الأوامر بأمر واحد أو شغّلها في حاوية.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'التنزيل',
            'طريقة الحصول': '`brew tap robusta-dev/homebrew-holmesgpt` ثم `brew install holmesgpt`، أو `pipx install holmesgpt`؛ مع Docker و[أرشيفات الإصدار](https://github.com/HolmesGPT/holmesgpt/releases/latest) لـ macOS (Apple Silicon) وLinux وWindows',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، رخصة Apache-2.0',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'لم توجد صفحة خصوصية مستقلة؛ اختيار النموذج يحدد وجهة البيانات',
          },
        ],
        note: 'تُقدَّم واجهة الويب عبر منصة Robusta، خدمةً أو باستضافة ذاتية.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تدخل البيانات المجمّعة من أنظمتك في المطالبة، فالنموذج الذي تختاره يحدد أين تذهب السجلات والإعدادات.** مع مزوّد مستضاف تغادر شبكتك، ومع خادم نماذج تشغّله بنفسك يبقى الاستدلال على عتادك.',
          'تحتفظ المصادر المتصلة باتصالاتها الشبكية، وبعض الأدوات تصل إلى خدمات مستضافة. لم يفحص PromptQuorum حركة الشبكة.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'قيود ينبغي معرفتها',
        items: [
          '**حدّ ذاكرة للأدوات:** كل استدعاء shell محدود (800 MB على x86_64 و1500 MB على ARM افتراضيًا)، ويذكر التوثيق أن macOS يتجاهل الحد.',
          '**الجودة رهن بالنموذج:** ينشر المشروع تقييماته الخاصة، ولم يتحقق منها PromptQuorum.',
          '**إعدادات Ollama** تمر عبر LiteLLM، ويقترح التوثيق النقطة المتوافقة مع OpenAI إن سبّب نموذج مشكلة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Goose](/ar/power-local-llm/goose-review)',
            'الرخصة': 'Apache-2.0',
            'الفرق الأساسي': 'وكيل عام لسطح المكتب وسطر الأوامر يعمل مع النماذج المحلية.',
          },
          {
            'التطبيق': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'الرخصة': 'MIT',
            'الفرق الأساسي': 'وكيل برمجة في الطرفية، موجّه للشيفرة لا للأعطال الجارية.',
          },
          {
            'التطبيق': '[LLMKube](/ar/power-local-llm/llmkube-review)',
            'الرخصة': 'Apache-2.0',
            'الفرق الأساسي': 'مشغّل Kubernetes لتقديم النماذج المحلية، ولا يحقق في الأعطال.',
          },
        ],
        note: 'تحقّق من الرخصة والمنصات في صفحة كل مشروع؛ لم تُختبر هذه الأدوات جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى Kubernetes؟',
            a: 'لا. يذكر README الأجهزة الافتراضية والخوادم الفعلية والخدمات السحابية والحاويات أيضًا.',
          },
          {
            q: 'أي خادم محلي غير Ollama؟',
            a: 'تتناول صفحة النماذج المتوافقة مع OpenAI خوادم الاستدلال المحلية الداعمة لاستدعاء الدوال.',
          },
          {
            q: 'هل هو منتج من Robusta؟',
            a: 'أنشأه Robusta.Dev أصلًا وهو اليوم مشروع ضمن CNCF Sandbox، وتقدّم Robusta منصة مبنية حوله.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'HolmesGPT محقق أعطال مفتوح يتطور بنشاط وغني بمصادر البيانات. يسهل تقييمه على فريق يُسمح له بنموذج مستضاف. وإن وجب بقاء السجلات داخليًا فخصص وقتًا لاختبار نموذج يدعم الأدوات على أعطال معروفة، فالمشروع نفسه يصف مسار Ollama بالتجريبي.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — توثيق التثبيت, قُرئت في 25 ديسمبر 2026.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — توثيق مزوّدي النماذج, قُرئت في 25 ديسمبر 2026.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — توثيق مزوّدي النماذج, قُرئت في 25 ديسمبر 2026.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — ملف README للميزات وطرق التثبيت, قُرئت في 25 ديسمبر 2026.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — قائمة الإصدارات بأرقامها وتواريخها, قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل عام لسطح المكتب وسطر الأوامر يعمل مع النماذج المحلية.',
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة في الطرفية، موجّه للشيفرة لا للأعطال الجارية.',
          '[مراجعة LLMKube](/ar/power-local-llm/llmkube-review) — مشغّل Kubernetes لتقديم النماذج المحلية، ولا يحقق في الأعطال.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'HolmesGPT 리뷰: Ollama 지원은 아직 실험 단계',
    seoTitle: 'HolmesGPT 리뷰: Ollama 지원은 아직 실험 단계입니다',
    intro: '[HolmesGPT](https://holmesgpt.dev/)는 운영 장애를 조사해 Kubernetes, VM, 클라우드, 데이터베이스에서 원인을 찾는 오픈소스 에이전트이며 CNCF Sandbox 프로젝트입니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 공식 페이지와 코드 저장소를 바탕으로 합니다. PromptQuorum은 HolmesGPT를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'HolmesGPT는 장애를 조사하는 무료 CNCF Sandbox 에이전트입니다. 로컬 모델을 쓸 수 있지만 Ollama 지원은 실험 단계입니다. 조건과 제한을 정리했습니다.',
    twitterDescription: 'HolmesGPT는 장애를 조사하는 무료 CNCF Sandbox 에이전트입니다. 로컬 모델을 쓸 수 있지만 Ollama 지원은 실험 단계입니다. 조건과 제한을 정리했습니다.',
    audience: 'AI 장애 조사를 검토하며 로컬 모델과 호스팅 모델을 비교하려는 SRE·플랫폼 엔지니어.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'HolmesGPT 리뷰',
    targetKeywords: [
      'holmesgpt review',
      'HolmesGPT 리뷰',
      'HolmesGPT Ollama',
      'HolmesGPT 로컬 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**HolmesGPT는 자신의 PC나 클러스터에서 실행되며 로컬 모델과 연결할 수 있습니다.** **다만 공식 문서는 Ollama 지원을 실험 단계로 표시하고 도구 호출이 제한적이라며 먼저 호스팅 모델을 써 보라고 권합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'HolmesGPT를 로컬 LLM으로 쓸 수 있습니까?',
        answer: 'Ollama나 OpenAI 호환 서버로 쓸 수 있지만 모델이 함수 호출을 지원해야 하며 결과가 일정하지 않을 수 있습니다.',
        bullets: [
          '원인을 이미 아는 과거 장애로 로컬 모델을 먼저 시험하십시오.',
          'Holmes가 시스템에서 읽은 내용은 선택한 모델로 전송됩니다.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'HolmesGPT란?',
        anchor: 'what-is',
      },
      {
        label: '다운로드 및 설치',
        anchor: 'get-it',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '알아 둘 제한 사항',
        anchor: 'limits',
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
            text: 'HolmesGPT는 관측 도구를 조회해 무엇이 잘못됐는지 설명하는 명령줄·클러스터용 에이전트입니다.',
          },
          {
            type: 'plain-terms',
            text: '무엇이 왜 실패하는지 물으면 로그, 지표, 상태를 모아 유력한 원인을 정리해 줍니다.',
          },
        ],
        items: [
          '버전 0.50.0. 프로젝트의 마지막 업데이트는 2026년 12월 23일이므로 업데이트 중단 경고는 없습니다.',
          '로컬 모델: Ollama와 OpenAI 호환 서버가 문서화되어 있으며 Ollama는 실험 단계로 표시됩니다.',
          '접근 권한: README에 따르면 읽기 전용이며 RBAC 권한을 따릅니다.',
          '라이선스와 출처: Apache-2.0, 처음에는 Robusta.Dev가 만들었습니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**필요한 것:** Homebrew, pipx 또는 Docker, 조사 대상 시스템 접근 권한, 도구 호출을 지원하는 모델.',
          '**알려진 제한:** Ollama 문서는 호스팅 모델을 먼저 권합니다. 작은 로컬 모델은 도구를 제대로 호출하지 못할 수 있습니다.',
          '**주의할 점:** 선택형 Kubernetes 복구 도구 세트는 스케일링, 롤백, 편집 같은 변경을 적용할 수 있습니다.',
          '**다른 도구가 나은 경우:** 코드 작업은 코딩 에이전트, Kubernetes에서의 모델 서빙은 서빙 오퍼레이터(아래 대안 참조).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'HolmesGPT란?',
        content: [
          '**HolmesGPT는 에이전트 루프로 동작합니다. 모델이 확인할 것을 정하고 내장 도구 세트가 실시간 데이터를 조회하며 설명이 나올 때까지 반복합니다.** Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, 클라우드, 데이터베이스 등을 지원하며 직접 추가할 수도 있습니다.',
          'AlertManager, PagerDuty, OpsGenie, Jira에서 알림을 가져와 결과를 다시 기록할 수 있습니다. 오퍼레이터 모드는 예약 상태 점검을 실행합니다. Slack과 Teams는 Robusta 플랫폼을 통합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 및 설치',
        content: [
          '**명령 한 줄로 CLI를 설치하거나 컨테이너로 실행하십시오.**',
        ],
        columns: [
          '항목',
          '얻는 방법',
        ],
        rows: [
          {
            '항목': '다운로드',
            '얻는 방법': '`brew tap robusta-dev/homebrew-holmesgpt` 후 `brew install holmesgpt`, 또는 `pipx install holmesgpt`. Docker와 macOS(Apple Silicon)·Linux·Windows용 [릴리스 아카이브](https://github.com/HolmesGPT/holmesgpt/releases/latest)도 있습니다',
          },
          {
            '항목': '공식 웹사이트',
            '얻는 방법': '[holmesgpt.dev](https://holmesgpt.dev/)',
          },
          {
            '항목': '소스 코드',
            '얻는 방법': '[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)',
          },
          {
            '항목': '가격',
            '얻는 방법': '무료, Apache-2.0 라이선스',
          },
          {
            '항목': '개인정보',
            '얻는 방법': '별도 개인정보 페이지는 찾지 못했으며 모델 선택이 데이터 이동을 결정합니다',
          },
        ],
        note: '웹 인터페이스는 Robusta 플랫폼을 통해 SaaS 또는 셀프 호스팅으로 제공됩니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**시스템에서 모은 데이터가 프롬프트에 들어가므로 선택한 모델에 따라 로그와 설정이 어디로 가는지 정해집니다.** 호스팅 제공자를 쓰면 네트워크를 벗어나고, 직접 운영하는 모델 서버를 쓰면 추론은 자체 하드웨어에서 이뤄집니다.',
          '연결된 데이터 소스는 자체 네트워크 호출을 하며 일부 도구 세트는 호스팅 서비스에 접속합니다. PromptQuorum은 트래픽을 점검하지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '알아 둘 제한 사항',
        items: [
          '**도구 메모리 상한:** 셸 호출마다 제한이 있으며(기본 x86_64 800 MB, ARM 1500 MB) 문서에 따르면 macOS는 이를 무시합니다.',
          '**품질은 모델에 달려 있습니다:** 프로젝트가 자체 평가 결과를 공개하지만 PromptQuorum은 검증하지 않았습니다.',
          '**Ollama 구성**은 LiteLLM을 거치며 문제가 생기면 문서는 OpenAI 호환 엔드포인트를 안내합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '라이선스',
          '주요 차이점',
        ],
        rows: [
          {
            '앱': '[Goose](/ko/power-local-llm/goose-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이점': '로컬 모델도 쓰는 데스크톱·CLI 범용 에이전트.',
          },
          {
            '앱': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '라이선스': 'MIT',
            '주요 차이점': '터미널 코딩 에이전트로, 진행 중인 장애가 아닌 코드용입니다.',
          },
          {
            '앱': '[LLMKube](/ko/power-local-llm/llmkube-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이점': '로컬 모델을 서빙하는 Kubernetes 오퍼레이터이며 장애를 조사하지 않습니다.',
          },
        ],
        note: '라이선스와 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Kubernetes가 필요합니까?',
            a: '아닙니다. README에 따르면 VM, 베어메탈, 클라우드 서비스, 컨테이너에서도 동작합니다.',
          },
          {
            q: 'Ollama 외에 어떤 로컬 서버를 쓸 수 있습니까?',
            a: 'OpenAI 호환 모델 문서가 함수 호출을 지원하는 로컬 추론 서버를 다룹니다.',
          },
          {
            q: 'Robusta 제품입니까?',
            a: '처음에는 Robusta.Dev가 만들었고 현재는 CNCF Sandbox 프로젝트입니다. Robusta는 관련 플랫폼도 제공합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'HolmesGPT는 활발히 개발되는 오픈 장애 조사 도구이며 데이터 소스가 풍부합니다. 호스팅 모델을 쓸 수 있는 팀은 평가하기 쉽습니다. 로그를 내부에 두어야 한다면 프로젝트 스스로 Ollama 경로를 실험 단계라고 하므로, 알려진 장애로 도구 호출 모델을 시험할 시간을 잡으십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/) — 설치 문서, 2026년 12월 25일 확인.',
          '[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) — 모델 제공자 문서, 2026년 12월 25일 확인.',
          '[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) — 모델 제공자 문서, 2026년 12월 25일 확인.',
          '[README](https://github.com/HolmesGPT/holmesgpt#readme) — 기능과 설치 방법이 담긴 README, 2026년 12월 25일 확인.',
          '[Releases](https://github.com/HolmesGPT/holmesgpt/releases/latest) — 버전과 날짜가 있는 릴리스 목록, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Goose 리뷰](/ko/power-local-llm/goose-review) — 로컬 모델도 쓰는 데스크톱·CLI 범용 에이전트.',
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 터미널 코딩 에이전트로, 진행 중인 장애가 아닌 코드용입니다.',
          '[LLMKube 리뷰](/ko/power-local-llm/llmkube-review) — 로컬 모델을 서빙하는 Kubernetes 오퍼레이터이며 장애를 조사하지 않습니다.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
