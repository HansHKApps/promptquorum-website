// LLM Router Review: self-hosted LLM gateway by radlab-dev-group
// Slug: llm-router-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/radlab-dev-group/llm-router (README, CHANGELOG, docs, CLI README, releases), pypi.org/project/radlab-llm-router,
// llm-router.cloud (home, privacy.html). Fact file: docs/name-search-facts/llm-router.md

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
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://llm-router.cloud',
    nugget: {
      angle: 'Authentication is off by default',
      fact: 'The README says LLM_ROUTER_AUTH_ENABLED defaults to false, so all endpoints are accessible without authentication.',
      sourceUrl: 'https://github.com/radlab-dev-group/llm-router#readme',
      readDate: '2026-12-25',
    },
    title: 'LLM Router Review: Authentication Is Off by Default',
    seoTitle: 'LLM Router Review: Authentication Is Off by Default',
    intro: 'LLM Router is an open-source gateway from radlab-dev-group that puts one endpoint in front of local model servers and cloud APIs. The latest release is [v1.1.13 of 13 December 2026](https://github.com/radlab-dev-group/llm-router/releases), and code changes were merged on 21 December 2026. This review is based on the repository and website, checked on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'LLM Router puts Ollama, vLLM and cloud APIs behind one endpoint, but authentication is off until you enable it. Setup, masking, limits and rivals.',
    twitterDescription: 'LLM Router review: a self-hosted gateway for local and cloud models that ships with authentication switched off.',
    audience: 'Developers who want one endpoint for Ollama, vLLM or cloud APIs and need to know what is protected out of the box.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router review',
    targetKeywords: [
      'llm router review',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'self hosted llm gateway',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Router is a self-hosted Python gateway that balances requests across model servers and cloud providers.** **Its API-key protection is disabled by default, so switch it on before anything beyond your own machine can reach it.**',
    quickAnswerTop: {
      en: {
        question: 'Does LLM Router work with local models only?',
        answer: 'Yes, you can point it at local servers alone. The [CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md) can scan for Ollama, vLLM, LM Studio, llama.cpp, KoboldCpp and TabbyAPI and write a model configuration.',
        bullets: [
          'Apache-2.0 licence.',
          'Installs from PyPI, as a container image or with a Helm chart.',
          'Speaks OpenAI-compatible, Ollama and Anthropic formats.',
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
        label: 'What Is LLM Router?',
        anchor: 'what-is-llm-router',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Setup',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who It Suits and Who Should Skip It',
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
            text: 'LLM Router is a proxy that gives your applications one address for many language model servers.',
          },
          {
            type: 'plain-terms',
            text: 'Your app talks to the router, and the router picks a server that can answer, retries another one if it fails and counts the tokens.',
          },
        ],
        items: [
          'Security default: API keys are not required until you enable them.',
          'Masking: removing personal data from requests is a feature you switch on, not a default.',
          'Scope: the gateway runs no models itself; you need a model server or a cloud account.',
          'Pace: the changelog shows frequent releases, so pin a version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository and website, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked LLM Router.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install LLM Router',
        content: '**Two safety features you may assume are on are not.**',
        items: [
          '[Authentication defaults to off](https://github.com/radlab-dev-group/llm-router#readme): the README says all endpoints are then accessible without a key.',
          '[Masking](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) of request payloads is controlled by LLM_ROUTER_FORCE_MASKING, whose default is False.',
          'The [environment reference](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) gives localhost as the default server host, but the gunicorn start script, which the Docker image uses, sets 0.0.0.0.',
          'The variable LLM_ROUTER_VERBOSE logs raw, unmasked request data; the documentation says never to use it in production.',
          'The Docker examples pull the image tag rc1. Check which version a tag contains before you rely on it.',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'What Is LLM Router?',
        content: [
          '**It is a REST proxy: applications send requests to one place and the router forwards them to a configured provider.** It can spread load over several providers of one model, fail over to the next one and fall back to another model.',
          'The project is split into repositories for the core gateway, web tools, plugins and services. Named providers include vLLM, Ollama, LM Studio, OpenAI, Anthropic, Google Vertex AI, Amazon Bedrock and Azure OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You install it from PyPI, pull a container image or build from source; a models configuration file tells it where your models are.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'PyPI',
            'How to get it': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            Option: 'Container',
            'How to get it': 'quay.io/radlab/llm-router',
          },
          {
            Option: 'Source',
            'How to get it': '[Installation guide](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            Option: 'Website',
            'How to get it': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            Option: 'Website privacy',
            'How to get it': '[Privacy policy](https://llm-router.cloud/privacy.html)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'Python 3.10 or newer is required. A terminal and a configuration file are needed; there is no desktop installer.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Features and Local Setup',
        content: [
          '**These are documented features, not test results.**',
        ],
        items: [
          '**Discovery.** `llm-router config discover localhost -o models-config.json` scans default ports for local servers.',
          '**Balancing.** Several strategies, including least used, weighted and cheapest by configured price.',
          '**Accounting.** Token and cost counters per key; the usage ledger lives in Redis.',
          '**Guardrails and masking.** A regex masker covers emails, phone numbers and more; an ML masker and guard models run as separate services.',
          '**Redis.** Needed for Prometheus metrics and rate limiting; load counters fall back to in-process memory without it.',
          '**Admin tools.** A configuration manager on port 8081 and an anonymiser interface on port 8082.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Requests go from your application through your router to the providers you configured.** With local providers only, the content stays in your network according to that design; with a cloud provider it goes to that company.',
          'The website footer states "zero telemetry" for the gateway. The [website itself](https://llm-router.cloud/privacy.html) loads Google Analytics only after consent.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Zero telemetry is the project’s statement; PromptQuorum did not inspect network traffic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Who It Suits and Who Should Skip It',
        items: [
          '**Suits:** teams that run their own inference servers and want failover.',
          '**Suits:** developers who want to keep Ollama or OpenAI client code unchanged.',
          '**Skip:** someone who only wants to chat with one local model; a desktop app is simpler.',
          '**Skip:** anyone who cannot set up keys and a config file.',
          '**Check first:** built-in article endpoints and some prompts are Polish-focused.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'License',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[LiteLLM](/power-local-llm/litellm-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Choose it when': 'you need very broad provider coverage',
          },
          {
            Tool: '[ClawRouter](/power-local-llm/clawrouter-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Choose it when': 'you route agent traffic by task',
          },
          {
            Tool: '[Plano](/power-local-llm/plano-review)',
            Platforms: 'Linux',
            License: 'Apache-2.0',
            'Choose it when': 'you want an Envoy-based data plane',
          },
        ],
        note: 'Check licence and platforms on each project page; none was benchmarked against LLM Router.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is LLM Router free?',
            a: 'The code is Apache-2.0 and no pricing was found; cloud providers you connect bill you separately.',
          },
          {
            q: 'Is it the same as other projects called LLM Router?',
            a: 'No. This review covers only radlab-dev-group/llm-router and its site.',
          },
          {
            q: 'Does it host models?',
            a: 'No. It forwards to model servers or cloud APIs that you configure.',
          },
          {
            q: 'How do I turn authentication on?',
            a: 'Set LLM_ROUTER_AUTH_ENABLED to "true" and create keys with the llm-router auth commands; see the authentication guide in the repository.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LLM Router offers a lot of gateway behaviour under a permissive licence, especially for teams with their own inference servers. Treat authentication and masking as settings you must turn on, and pin the version you deploy.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme), checked 25 December 2026.',
          '[Releases](https://github.com/radlab-dev-group/llm-router/releases) — v1.1.13 dated 13 December 2026; [PyPI](https://pypi.org/project/radlab-llm-router/).',
          '[Environment variables](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md).',
          '[CLI documentation](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md).',
          '[Website](https://llm-router.cloud) and [privacy policy](https://llm-router.cloud/privacy.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM](/power-local-llm/litellm-review) — a widely used gateway for many provider APIs.',
          '[ClawRouter](/power-local-llm/clawrouter-review) — a router built for agent traffic.',
          '[Plano](/power-local-llm/plano-review) — an Envoy-based AI proxy.',
          '[Local AI Directory](/directory) — more local AI apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Router Review: Authentication Is Off by Default',
      description: 'LLM Router puts Ollama, vLLM and cloud APIs behind one endpoint, but authentication is off until you enable it. Setup, masking, limits and rivals.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-router-review',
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
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers and operators who want one self-hosted endpoint in front of local and cloud models',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'LLM Router',
        },
        {
          '@type': 'Thing',
          name: 'LLM gateway',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'vLLM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/llm-router-review',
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
          name: 'LLM Router Review',
          item: 'https://www.promptquorum.com/power-local-llm/llm-router-review',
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
    title: 'LLM Router im Test: Authentifizierung ist ab Werk aus',
    seoTitle: 'LLM Router Test: Authentifizierung ist ab Werk aus',
    intro: 'LLM Router ist ein quelloffenes Gateway von radlab-dev-group, das lokale Modellserver und Cloud-APIs hinter einem Endpunkt bündelt. Die neueste Version ist [v1.1.13 vom 13. Dezember 2026](https://github.com/radlab-dev-group/llm-router/releases); Code-Änderungen wurden am 21. Dezember 2026 übernommen. Grundlage sind Repository und Website, geprüft am 25. Dezember 2026; PromptQuorum hat nichts installiert oder getestet.',
    metaDescription: 'LLM Router legt Ollama, vLLM und Cloud-APIs hinter einen Endpunkt, doch die Authentifizierung ist erst nach dem Einschalten aktiv. Setup, Grenzen.',
    twitterDescription: 'LLM Router im Test: selbst gehostetes Gateway, das mit ausgeschalteter Authentifizierung ausgeliefert wird.',
    audience: 'Entwickler, die einen Endpunkt für Ollama, vLLM oder Cloud-APIs wollen und wissen müssen, was ab Werk geschützt ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router Test',
    targetKeywords: [
      'llm router test',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'llm gateway selbst hosten',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Router ist ein selbst gehostetes Python-Gateway, das Anfragen auf Modellserver und Cloud-Anbieter verteilt.** **Der Schutz per API-Schlüssel ist standardmäßig deaktiviert; schalten Sie ihn ein, bevor mehr als Ihr eigener Rechner zugreifen kann.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert LLM Router nur mit lokalen Modellen?',
        answer: 'Ja, Sie können ausschließlich lokale Server eintragen. Die [CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md) kann nach Ollama, vLLM, LM Studio, llama.cpp, KoboldCpp und TabbyAPI suchen und eine Modellkonfiguration schreiben.',
        bullets: [
          'Lizenz Apache-2.0.',
          'Installation über PyPI, als Container-Image oder per Helm-Chart.',
          'Versteht OpenAI-kompatible, Ollama- und Anthropic-Formate.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist LLM Router?',
        anchor: 'what-is-llm-router',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Einrichtung',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'LLM Router ist ein Proxy, der Anwendungen eine Adresse für viele Sprachmodell-Server gibt.',
          },
          {
            type: 'plain-terms',
            text: 'Ihre App spricht mit dem Router; er wählt einen Server, versucht bei Fehlern einen anderen und zählt die Tokens.',
          },
        ],
        items: [
          'Sicherheitsvorgabe: API-Schlüssel werden erst verlangt, wenn Sie es einschalten.',
          'Maskierung: Das Entfernen personenbezogener Daten ist eine zuschaltbare Funktion.',
          'Umfang: Das Gateway führt selbst keine Modelle aus; Sie brauchen einen Modellserver oder ein Cloud-Konto.',
          'Tempo: Häufige Versionen laut Changelog; legen Sie eine fest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basis sind Repository und Website, Stand 25. Dezember 2026. PromptQuorum hat LLM Router nicht installiert oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie LLM Router installieren',
        content: '**Zwei Schutzfunktionen, die man eingeschaltet erwarten könnte, sind es nicht.**',
        items: [
          '[Die Authentifizierung ist standardmäßig aus](https://github.com/radlab-dev-group/llm-router#readme); laut README sind dann alle Endpunkte ohne Schlüssel erreichbar.',
          'Die [Maskierung](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) der Anfragen steuert LLM_ROUTER_FORCE_MASKING, Standardwert False.',
          'Die [Variablenübersicht](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) nennt localhost als Server-Host; das Gunicorn-Startskript, das das Docker-Image nutzt, setzt aber 0.0.0.0.',
          'LLM_ROUTER_VERBOSE protokolliert unmaskierte Anfragedaten; laut Dokumentation nie im Produktivbetrieb.',
          'Die Docker-Beispiele ziehen das Tag rc1. Prüfen Sie, welche Version darin steckt.',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'Was ist LLM Router?',
        content: [
          '**Ein REST-Proxy: Anwendungen schicken Anfragen an eine Stelle, der Router leitet sie an einen konfigurierten Anbieter.** Er verteilt Last auf mehrere Anbieter eines Modells, wechselt bei Fehlern und kann auf ein Ersatzmodell zurückfallen.',
          'Das Projekt ist auf Repositories für Gateway, Web-Werkzeuge, Plugins und Dienste verteilt. Genannt werden vLLM, Ollama, LM Studio, OpenAI, Anthropic, Google Vertex AI, Amazon Bedrock und Azure OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Installation über PyPI, Container oder Quellcode; eine Modellkonfiguration sagt dem Router, wo Ihre Modelle liegen.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'PyPI',
            'So erhalten Sie es': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            Weg: 'Container',
            'So erhalten Sie es': 'quay.io/radlab/llm-router',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[Installationsanleitung](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            Weg: 'Datenschutz der Website',
            'So erhalten Sie es': '[Datenschutzerklärung](https://llm-router.cloud/privacy.html)',
          },
          {
            Weg: 'Repository',
            'So erhalten Sie es': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'Python 3.10 oder neuer ist nötig, dazu Terminal und Konfigurationsdatei; keinen Desktop-Installer.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funktionen und lokale Einrichtung',
        content: [
          '**Dies sind dokumentierte Funktionen, keine Testergebnisse.**',
        ],
        items: [
          '**Erkennung.** `llm-router config discover localhost -o models-config.json` durchsucht Standardports.',
          '**Lastverteilung.** Mehrere Strategien, etwa am wenigsten genutzt, gewichtet oder günstigster hinterlegter Preis.',
          '**Abrechnung.** Token- und Kostenzähler je Schlüssel; das Verbrauchsbuch liegt in Redis.',
          '**Schutzfilter.** Ein Regex-Masker erfasst E-Mails, Telefonnummern und mehr; ML-Masker und Wächtermodelle laufen als eigene Dienste.',
          '**Redis.** Für Prometheus-Metriken und Ratenbegrenzung nötig; die Lastzähler weichen sonst auf den Prozessspeicher aus.',
          '**Verwaltung.** Konfigurationsmanager auf Port 8081, Anonymisierer-Oberfläche auf Port 8082.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Anfragen laufen von Ihrer Anwendung über Ihren Router zu den konfigurierten Anbietern.** Mit ausschließlich lokalen Anbietern bleiben Inhalte nach diesem Aufbau in Ihrem Netz; mit Cloud-Anbietern gehen sie dorthin.',
          'Die Website nennt für das Gateway "zero telemetry". Die [Website selbst](https://llm-router.cloud/privacy.html) lädt Google Analytics erst nach Zustimmung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Keine Telemetrie ist eine Angabe des Projekts; PromptQuorum hat den Netzverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Geeignet:** Teams mit eigenen Inferenzservern, die Ausfallsicherung wollen.',
          '**Geeignet:** Entwickler, die Ollama- oder OpenAI-Clientcode behalten wollen.',
          '**Nicht:** wer nur mit einem lokalen Modell chatten will; eine Desktop-App ist einfacher.',
          '**Nicht:** wer weder Schlüssel noch Konfigurationsdatei einrichten kann.',
          '**Vorher prüfen:** Einige Endpunkte und Prompts sind auf Polnisch ausgerichtet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'Werkzeug',
          'Plattformen',
          'Lizenz',
          'Wählen, wenn',
        ],
        rows: [
          {
            Werkzeug: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Wählen, wenn': 'sehr viele Anbieter nötig sind',
          },
          {
            Werkzeug: '[ClawRouter](/de/power-local-llm/clawrouter-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Wählen, wenn': 'Agentenverkehr nach Aufgabe',
          },
          {
            Werkzeug: '[Plano](/de/power-local-llm/plano-review)',
            Plattformen: 'Linux',
            Lizenz: 'Apache-2.0',
            'Wählen, wenn': 'Envoy-Basis gewünscht ist',
          },
        ],
        note: 'Lizenz und Plattformen auf den Projektseiten prüfen; kein Benchmark-Vergleich.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist LLM Router kostenlos?',
            a: 'Der Code steht unter Apache-2.0, Preise wurden nicht gefunden; angebundene Cloud-Anbieter rechnen selbst ab.',
          },
          {
            q: 'Ist es dasselbe wie andere "LLM Router"?',
            a: 'Nein. Dieser Test behandelt nur radlab-dev-group/llm-router und dessen Website.',
          },
          {
            q: 'Führt es Modelle aus?',
            a: 'Nein. Es leitet an konfigurierte Modellserver oder Cloud-APIs weiter.',
          },
          {
            q: 'Wie schalte ich die Authentifizierung ein?',
            a: 'LLM_ROUTER_AUTH_ENABLED auf "true" setzen und Schlüssel mit den llm-router-auth-Befehlen anlegen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LLM Router bietet viele Gateway-Funktionen unter freizügiger Lizenz, besonders für Teams mit eigenen Inferenzservern. Authentifizierung und Maskierung müssen Sie selbst einschalten; legen Sie die eingesetzte Version fest.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme), geprüft am 25. Dezember 2026.',
          '[Releases](https://github.com/radlab-dev-group/llm-router/releases) — v1.1.13 vom 13. Dezember 2026; [PyPI](https://pypi.org/project/radlab-llm-router/).',
          '[Umgebungsvariablen](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md).',
          '[CLI-Dokumentation](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md).',
          '[Website](https://llm-router.cloud) und [Datenschutzerklärung](https://llm-router.cloud/privacy.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LiteLLM](/de/power-local-llm/litellm-review) — verbreitetes Gateway für viele Anbieter-APIs.',
          '[ClawRouter](/de/power-local-llm/clawrouter-review) — Router für Agentenverkehr.',
          '[Plano](/de/power-local-llm/plano-review) — KI-Proxy auf Envoy-Basis.',
          '[Local AI Directory](/de/directory) — weitere Apps für lokale KI.',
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
    title: 'LLM Router: la autenticación viene desactivada',
    seoTitle: 'Reseña de LLM Router: la autenticación viene apagada',
    intro: 'LLM Router es una pasarela de código abierto de radlab-dev-group que reúne servidores de modelos locales y API en la nube tras un único punto de acceso. La última versión es la [v1.1.13 del 13 de diciembre de 2026](https://github.com/radlab-dev-group/llm-router/releases) y el 21 de diciembre de 2026 se integraron cambios de código. Esta reseña se basa en el repositorio y la web, revisados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'LLM Router pone Ollama, vLLM y API en la nube tras un solo punto, pero la autenticación está apagada hasta que la actives. Instalación y límites.',
    twitterDescription: 'Reseña de LLM Router: pasarela autoalojada que llega con la autenticación desactivada.',
    audience: 'Desarrolladores que quieren un solo punto para Ollama, vLLM o la nube y necesitan saber qué está protegido de serie.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router reseña',
    targetKeywords: [
      'llm router reseña',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'pasarela llm autoalojada',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Router es una pasarela autoalojada en Python que reparte peticiones entre servidores de modelos y proveedores en la nube.** **La protección por clave API viene desactivada: actívala antes de que algo fuera de tu equipo pueda acceder.**',
    quickAnswerTop: {
      es: {
        question: '¿LLM Router funciona solo con modelos locales?',
        answer: 'Sí, puedes configurar únicamente servidores locales. La [CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md) puede buscar Ollama, vLLM, LM Studio, llama.cpp, KoboldCpp y TabbyAPI y escribir la configuración de modelos.',
        bullets: [
          'Licencia Apache-2.0.',
          'Se instala desde PyPI, como imagen de contenedor o con un Helm chart.',
          'Habla formatos compatibles con OpenAI, Ollama y Anthropic.',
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
        label: '¿Qué es LLM Router?',
        anchor: 'what-is-llm-router',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y configuración local',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién sí y para quién no',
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
            text: 'LLM Router es un proxy que da a tus aplicaciones una sola dirección para muchos servidores de modelos de lenguaje.',
          },
          {
            type: 'plain-terms',
            text: 'Tu app habla con el router; este elige un servidor, prueba otro si falla y cuenta los tokens.',
          },
        ],
        items: [
          'Seguridad de serie: no se piden claves API hasta que lo actives.',
          'Enmascarado: quitar datos personales de las peticiones es una función opcional.',
          'Alcance: la pasarela no ejecuta modelos; necesitas un servidor de modelos o una cuenta en la nube.',
          'Ritmo: el registro de cambios muestra versiones frecuentes; fija una.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en repositorio y web a 25 de diciembre de 2026. PromptQuorum no ha instalado ni medido LLM Router.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar LLM Router',
        content: '**Dos protecciones que quizá des por activas no lo están.**',
        items: [
          '[La autenticación está apagada por defecto](https://github.com/radlab-dev-group/llm-router#readme): el README dice que entonces todos los puntos son accesibles sin clave.',
          'El [enmascarado](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) se controla con LLM_ROUTER_FORCE_MASKING, cuyo valor por defecto es False.',
          'La [referencia de variables](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) indica localhost como host, pero el script de arranque gunicorn que usa la imagen Docker fija 0.0.0.0.',
          'LLM_ROUTER_VERBOSE registra los datos sin enmascarar; la documentación dice que nunca en producción.',
          'Los ejemplos de Docker usan la etiqueta rc1. Comprueba qué versión contiene antes de confiar en ella.',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: '¿Qué es LLM Router?',
        content: [
          '**Es un proxy REST: las aplicaciones envían las peticiones a un sitio y el router las pasa a un proveedor configurado.** Reparte carga entre varios proveedores de un modelo, cambia al siguiente si falla y puede recurrir a otro modelo.',
          'El proyecto se divide en repositorios para la pasarela, herramientas web, complementos y servicios. Cita vLLM, Ollama, LM Studio, OpenAI, Anthropic, Google Vertex AI, Amazon Bedrock y Azure OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Se instala desde PyPI, contenedor o código; un archivo de configuración le dice dónde están tus modelos.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'PyPI',
            'Cómo obtenerlo': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            'Opción': 'Contenedor',
            'Cómo obtenerlo': 'quay.io/radlab/llm-router',
          },
          {
            'Opción': 'Código',
            'Cómo obtenerlo': '[Guía de instalación](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            'Opción': 'Privacidad del sitio',
            'Cómo obtenerlo': '[Política de privacidad](https://llm-router.cloud/privacy.html)',
          },
          {
            'Opción': 'Repositorio',
            'Cómo obtenerlo': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'Requiere Python 3.10 o superior, terminal y archivo de configuración; no hay instalador de escritorio.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funciones y configuración local',
        content: [
          '**Son funciones documentadas, no resultados de pruebas.**',
        ],
        items: [
          '**Detección.** `llm-router config discover localhost -o models-config.json` revisa los puertos habituales.',
          '**Reparto.** Varias estrategias: menos usado, ponderado o el precio configurado más bajo.',
          '**Contabilidad.** Tokens y coste por clave; el registro de uso vive en Redis.',
          '**Filtros.** Un enmascarador por expresiones regulares cubre correos, teléfonos y más; el enmascarador ML y los modelos guardianes son servicios aparte.',
          '**Redis.** Necesario para métricas Prometheus y límites de ritmo; los contadores de carga pasan a memoria si falta.',
          '**Administración.** Gestor de configuración en el puerto 8081 y anonimizador en el 8082.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Las peticiones van de tu aplicación a tu router y de ahí a los proveedores configurados.** Solo con proveedores locales, el contenido permanece en tu red según ese diseño; con la nube, llega a esa empresa.',
          'El sitio afirma "zero telemetry" para la pasarela. El [propio sitio](https://llm-router.cloud/privacy.html) carga Google Analytics solo tras el consentimiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La ausencia de telemetría es una afirmación del proyecto; PromptQuorum no analizó el tráfico.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quién sí y para quién no',
        items: [
          '**Sí:** equipos con servidores de inferencia propios que quieren conmutación por error.',
          '**Sí:** desarrolladores que quieren conservar su código cliente de Ollama u OpenAI.',
          '**No:** quien solo quiere chatear con un modelo local; una app de escritorio es más simple.',
          '**No:** quien no pueda preparar claves y un archivo de configuración.',
          '**Comprueba antes:** algunos puntos y prompts están orientados al polaco.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            Herramienta: '[LiteLLM](/es/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Elígela si': 'necesitas muchos proveedores',
          },
          {
            Herramienta: '[ClawRouter](/es/power-local-llm/clawrouter-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Elígela si': 'enrutas agentes por tarea',
          },
          {
            Herramienta: '[Plano](/es/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            Licencia: 'Apache-2.0',
            'Elígela si': 'quieres base Envoy',
          },
        ],
        note: 'Comprueba licencia y plataformas en cada proyecto; no hubo benchmark.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿LLM Router es gratis?',
            a: 'El código es Apache-2.0 y no se hallaron precios; los proveedores en la nube cobran aparte.',
          },
          {
            q: '¿Es lo mismo que otros "LLM Router"?',
            a: 'No. Esta reseña trata solo de radlab-dev-group/llm-router y su web.',
          },
          {
            q: '¿Aloja modelos?',
            a: 'No. Reenvía a servidores de modelos o API en la nube que configures.',
          },
          {
            q: '¿Cómo activo la autenticación?',
            a: 'Pon LLM_ROUTER_AUTH_ENABLED en "true" y crea claves con los comandos llm-router auth.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LLM Router ofrece muchas funciones de pasarela con licencia permisiva, sobre todo para equipos con servidores propios. La autenticación y el enmascarado los activas tú; fija la versión que despliegues.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme), revisado el 25 de diciembre de 2026.',
          '[Versiones](https://github.com/radlab-dev-group/llm-router/releases) — v1.1.13 del 13 de diciembre de 2026; [PyPI](https://pypi.org/project/radlab-llm-router/).',
          '[Variables de entorno](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md).',
          '[Documentación de la CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md).',
          '[Sitio web](https://llm-router.cloud) y [política de privacidad](https://llm-router.cloud/privacy.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[LiteLLM](/es/power-local-llm/litellm-review) — pasarela muy usada para muchas API.',
          '[ClawRouter](/es/power-local-llm/clawrouter-review) — router pensado para agentes.',
          '[Plano](/es/power-local-llm/plano-review) — proxy de IA basado en Envoy.',
          '[Local AI Directory](/es/directory) — más apps de IA local.',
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
    title: 'LLM Router : l’authentification est désactivée d’office',
    seoTitle: 'LLM Router : authentification désactivée d’office',
    intro: 'LLM Router est une passerelle open source de radlab-dev-group qui place serveurs de modèles locaux et API cloud derrière un seul point d’accès. La dernière version est la [v1.1.13 du 13 décembre 2026](https://github.com/radlab-dev-group/llm-router/releases) et des changements de code ont été intégrés le 21 décembre 2026. Cet avis repose sur le dépôt et le site, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'LLM Router réunit Ollama, vLLM et API cloud derrière un point d’accès, mais l’authentification reste coupée tant que vous ne l’activez pas. Guide.',
    twitterDescription: 'Avis LLM Router : passerelle auto-hébergée livrée avec l’authentification désactivée.',
    audience: 'Développeurs qui veulent un point d’accès unique pour Ollama, vLLM ou le cloud et savoir ce qui est protégé d’origine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router avis',
    targetKeywords: [
      'llm router avis',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'passerelle llm auto-hébergée',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Router est une passerelle Python auto-hébergée qui répartit les requêtes entre serveurs de modèles et fournisseurs cloud.** **La protection par clé API est désactivée par défaut : activez-la avant qu’autre chose que votre machine puisse l’atteindre.**',
    quickAnswerTop: {
      fr: {
        question: 'LLM Router fonctionne-t-il uniquement avec des modèles locaux ?',
        answer: 'Oui, vous pouvez ne déclarer que des serveurs locaux. La [CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md) sait détecter Ollama, vLLM, LM Studio, llama.cpp, KoboldCpp et TabbyAPI et écrire la configuration des modèles.',
        bullets: [
          'Licence Apache-2.0.',
          'Installation depuis PyPI, image de conteneur ou chart Helm.',
          'Parle les formats compatibles OpenAI, Ollama et Anthropic.',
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
        label: 'Qu’est-ce que LLM Router ?',
        anchor: 'what-is-llm-router',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et configuration locale',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et confidentialité',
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
            text: 'LLM Router est un proxy qui donne à vos applications une seule adresse pour de nombreux serveurs de modèles de langage.',
          },
          {
            type: 'plain-terms',
            text: 'Votre application parle au routeur ; il choisit un serveur, en essaie un autre en cas d’échec et compte les tokens.',
          },
        ],
        items: [
          'Réglage de sécurité : aucune clé API n’est exigée tant que vous ne l’activez pas.',
          'Masquage : retirer les données personnelles des requêtes est une fonction optionnelle.',
          'Périmètre : la passerelle n’exécute aucun modèle ; il faut un serveur de modèles ou un compte cloud.',
          'Rythme : le journal des modifications montre des versions fréquentes ; fixez-en une.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le dépôt et le site au 25 décembre 2026. PromptQuorum n’a ni installé ni mesuré LLM Router.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer LLM Router',
        content: '**Deux protections que l’on pourrait croire actives ne le sont pas.**',
        items: [
          '[L’authentification est coupée par défaut](https://github.com/radlab-dev-group/llm-router#readme) : selon le README, tous les points d’accès sont alors ouverts sans clé.',
          'Le [masquage](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) des requêtes dépend de LLM_ROUTER_FORCE_MASKING, à False par défaut.',
          'La [référence des variables](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) indique localhost comme hôte, mais le script gunicorn utilisé par l’image Docker fixe 0.0.0.0.',
          'LLM_ROUTER_VERBOSE journalise les données non masquées ; la documentation l’interdit en production.',
          'Les exemples Docker tirent le tag rc1. Vérifiez la version qu’il contient avant de vous y fier.',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'Qu’est-ce que LLM Router ?',
        content: [
          '**C’est un proxy REST : les applications envoient leurs requêtes à un seul endroit, le routeur les transmet à un fournisseur configuré.** Il répartit la charge entre fournisseurs d’un même modèle, bascule en cas d’échec et peut se rabattre sur un autre modèle.',
          'Le projet est divisé en dépôts : passerelle, outils web, plugins et services. Sont cités vLLM, Ollama, LM Studio, OpenAI, Anthropic, Google Vertex AI, Amazon Bedrock et Azure OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Installation via PyPI, conteneur ou sources ; un fichier de configuration indique où sont vos modèles.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'PyPI',
            'Comment l’obtenir': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            Option: 'Conteneur',
            'Comment l’obtenir': 'quay.io/radlab/llm-router',
          },
          {
            Option: 'Sources',
            'Comment l’obtenir': '[Guide d’installation](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            Option: 'Confidentialité du site',
            'Comment l’obtenir': '[Politique de confidentialité](https://llm-router.cloud/privacy.html)',
          },
          {
            Option: 'Dépôt',
            'Comment l’obtenir': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'Python 3.10 ou plus récent, un terminal et un fichier de configuration sont nécessaires ; pas d’installateur de bureau.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Fonctions et configuration locale',
        content: [
          '**Il s’agit de fonctions documentées, pas de résultats de test.**',
        ],
        items: [
          '**Détection.** `llm-router config discover localhost -o models-config.json` parcourt les ports habituels.',
          '**Répartition.** Plusieurs stratégies : moins sollicité, pondéré ou prix configuré le plus bas.',
          '**Comptage.** Tokens et coûts par clé ; le registre d’usage réside dans Redis.',
          '**Filtres.** Un masqueur par expressions régulières couvre e-mails, téléphones et plus ; masqueur ML et modèles de garde sont des services séparés.',
          '**Redis.** Requis pour les métriques Prometheus et la limitation de débit ; sinon les compteurs de charge restent en mémoire.',
          '**Administration.** Gestionnaire de configuration sur le port 8081, anonymiseur sur le port 8082.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Les requêtes vont de votre application à votre routeur, puis aux fournisseurs configurés.** Avec des fournisseurs locaux seuls, le contenu reste dans votre réseau selon cette architecture ; avec le cloud, il part chez l’entreprise concernée.',
          'Le site annonce « zero telemetry » pour la passerelle. Le [site lui-même](https://llm-router.cloud/privacy.html) ne charge Google Analytics qu’après consentement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L’absence de télémétrie est une déclaration du projet ; PromptQuorum n’a pas analysé le trafic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Oui :** des équipes avec leurs serveurs d’inférence qui veulent un basculement.',
          '**Oui :** des développeurs voulant garder leur code client Ollama ou OpenAI.',
          '**Non :** pour discuter avec un seul modèle local, une application de bureau est plus simple.',
          '**Non :** si vous ne pouvez pas gérer des clés et un fichier de configuration.',
          '**À vérifier :** certains points d’accès et prompts sont tournés vers le polonais.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Plateformes',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'À choisir si': 'beaucoup de fournisseurs',
          },
          {
            Outil: '[ClawRouter](/fr/power-local-llm/clawrouter-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'À choisir si': 'routage d’agents par tâche',
          },
          {
            Outil: '[Plano](/fr/power-local-llm/plano-review)',
            Plateformes: 'Linux',
            Licence: 'Apache-2.0',
            'À choisir si': 'une base Envoy est voulue',
          },
        ],
        note: 'Vérifiez licence et plateformes sur chaque projet ; aucun banc d’essai comparatif.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LLM Router est-il gratuit ?',
            a: 'Le code est sous Apache-2.0 et aucun tarif n’a été trouvé ; les fournisseurs cloud facturent à part.',
          },
          {
            q: 'Est-ce le même que d’autres « LLM Router » ?',
            a: 'Non. Cet avis ne porte que sur radlab-dev-group/llm-router et son site.',
          },
          {
            q: 'Héberge-t-il des modèles ?',
            a: 'Non. Il transmet aux serveurs de modèles ou API cloud que vous configurez.',
          },
          {
            q: 'Comment activer l’authentification ?',
            a: 'Mettez LLM_ROUTER_AUTH_ENABLED à « true » et créez des clés avec les commandes llm-router auth.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LLM Router offre beaucoup de fonctions de passerelle sous licence permissive, surtout pour les équipes avec leurs propres serveurs. L’authentification et le masquage sont à activer par vous ; fixez la version déployée.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme), consulté le 25 décembre 2026.',
          '[Versions](https://github.com/radlab-dev-group/llm-router/releases) — v1.1.13 du 13 décembre 2026 ; [PyPI](https://pypi.org/project/radlab-llm-router/).',
          '[Variables d’environnement](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md).',
          '[Documentation de la CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md).',
          '[Site](https://llm-router.cloud) et [politique de confidentialité](https://llm-router.cloud/privacy.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[LiteLLM](/fr/power-local-llm/litellm-review) — passerelle répandue pour de nombreuses API.',
          '[ClawRouter](/fr/power-local-llm/clawrouter-review) — routeur conçu pour les agents.',
          '[Plano](/fr/power-local-llm/plano-review) — proxy d’IA basé sur Envoy.',
          '[Local AI Directory](/fr/directory) — d’autres applications d’IA locale.',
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
    title: 'LLM Router: a autenticação vem desligada de fábrica',
    seoTitle: 'Análise do LLM Router: autenticação vem desligada',
    intro: 'O LLM Router é um gateway de código aberto da radlab-dev-group que coloca servidores de modelos locais e APIs em nuvem atrás de um único endpoint. A versão mais recente é a [v1.1.13 de 13 de dezembro de 2026](https://github.com/radlab-dev-group/llm-router/releases) e mudanças de código entraram em 21 de dezembro de 2026. Esta análise se baseia no repositório e no site, consultados em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O LLM Router põe Ollama, vLLM e APIs em nuvem atrás de um endpoint, mas a autenticação fica desligada até você ativá-la. Instalação e limites.',
    twitterDescription: 'Análise do LLM Router: gateway auto-hospedado que vem com a autenticação desligada.',
    audience: 'Desenvolvedores que querem um endpoint único para Ollama, vLLM ou nuvem e saber o que já vem protegido.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router análise',
    targetKeywords: [
      'llm router análise',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'gateway llm auto-hospedado',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O LLM Router é um gateway em Python, auto-hospedado, que distribui pedidos entre servidores de modelos e provedores em nuvem.** **A proteção por chave de API vem desativada: ative-a antes que algo além do seu computador consiga acessá-lo.**',
    quickAnswerTop: {
      pt: {
        question: 'O LLM Router funciona só com modelos locais?',
        answer: 'Sim, dá para cadastrar apenas servidores locais. A [CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md) procura Ollama, vLLM, LM Studio, llama.cpp, KoboldCpp e TabbyAPI e grava a configuração de modelos.',
        bullets: [
          'Licença Apache-2.0.',
          'Instala pelo PyPI, como imagem de contêiner ou com um Helm chart.',
          'Fala formatos compatíveis com OpenAI, Ollama e Anthropic.',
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
        label: 'O que é o LLM Router?',
        anchor: 'what-is-llm-router',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e configuração local',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não',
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
        label: 'Leituras relacionadas',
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
            text: 'O LLM Router é um proxy que dá aos seus aplicativos um único endereço para muitos servidores de modelos de linguagem.',
          },
          {
            type: 'plain-terms',
            text: 'Seu app fala com o roteador; ele escolhe um servidor, tenta outro se falhar e conta os tokens.',
          },
        ],
        items: [
          'Padrão de segurança: chaves de API só são exigidas depois que você ativa.',
          'Mascaramento: remover dados pessoais dos pedidos é um recurso opcional.',
          'Escopo: o gateway não executa modelos; é preciso um servidor de modelos ou uma conta em nuvem.',
          'Ritmo: o changelog mostra versões frequentes; fixe uma.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório e no site em 25 de dezembro de 2026. A PromptQuorum não instalou nem mediu o LLM Router.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o LLM Router',
        content: '**Duas proteções que você pode supor ativas não estão.**',
        items: [
          '[A autenticação vem desligada](https://github.com/radlab-dev-group/llm-router#readme): o README diz que então todos os endpoints ficam acessíveis sem chave.',
          'O [mascaramento](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) é controlado por LLM_ROUTER_FORCE_MASKING, cujo padrão é False.',
          'A [referência de variáveis](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) indica localhost como host, mas o script gunicorn usado pela imagem Docker define 0.0.0.0.',
          'LLM_ROUTER_VERBOSE registra dados sem máscara; a documentação diz para nunca usar em produção.',
          'Os exemplos de Docker usam a tag rc1. Confira qual versão ela traz antes de confiar.',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'O que é o LLM Router?',
        content: [
          '**É um proxy REST: os aplicativos mandam pedidos a um só lugar e o roteador os repassa a um provedor configurado.** Distribui carga entre provedores de um modelo, passa ao próximo em caso de falha e pode recorrer a outro modelo.',
          'O projeto é dividido em repositórios para o gateway, ferramentas web, plugins e serviços. Cita vLLM, Ollama, LM Studio, OpenAI, Anthropic, Google Vertex AI, Amazon Bedrock e Azure OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Instale pelo PyPI, contêiner ou código; um arquivo de configuração diz onde estão seus modelos.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'PyPI',
            'Como obter': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            'Opção': 'Contêiner',
            'Como obter': 'quay.io/radlab/llm-router',
          },
          {
            'Opção': 'Código',
            'Como obter': '[Guia de instalação](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            'Opção': 'Privacidade do site',
            'Como obter': '[Política de privacidade](https://llm-router.cloud/privacy.html)',
          },
          {
            'Opção': 'Repositório',
            'Como obter': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'Exige Python 3.10 ou superior, terminal e arquivo de configuração; não há instalador de desktop.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Recursos e configuração local',
        content: [
          '**São recursos documentados, não resultados de testes.**',
        ],
        items: [
          '**Descoberta.** `llm-router config discover localhost -o models-config.json` varre as portas padrão.',
          '**Balanceamento.** Várias estratégias: menos usado, ponderado ou menor preço configurado.',
          '**Contabilidade.** Tokens e custo por chave; o registro de uso fica no Redis.',
          '**Filtros.** Um mascarador por regex cobre e-mails, telefones e mais; o mascarador de ML e os modelos de guarda são serviços à parte.',
          '**Redis.** Necessário para métricas Prometheus e limite de taxa; sem ele os contadores de carga ficam em memória.',
          '**Administração.** Gerenciador de configuração na porta 8081 e anonimizador na 8082.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Os pedidos vão do aplicativo ao seu roteador e dele aos provedores configurados.** Só com provedores locais, o conteúdo fica na sua rede por esse desenho; com a nuvem, ele vai à empresa.',
          'O site afirma "zero telemetry" para o gateway. O [próprio site](https://llm-router.cloud/privacy.html) só carrega o Google Analytics após consentimento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A ausência de telemetria é uma declaração do projeto; a PromptQuorum não analisou o tráfego.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve:** equipes com servidores de inferência próprios que querem failover.',
          '**Serve:** desenvolvedores que querem manter o código cliente de Ollama ou OpenAI.',
          '**Não:** quem só quer conversar com um modelo local; um app de desktop é mais simples.',
          '**Não:** quem não consegue preparar chaves e um arquivo de configuração.',
          '**Confira antes:** alguns endpoints e prompts são voltados ao polonês.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            Ferramenta: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'MIT',
            'Escolha se': 'precisa de muitos provedores',
          },
          {
            Ferramenta: '[ClawRouter](/pt/power-local-llm/clawrouter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'MIT',
            'Escolha se': 'roteia agentes por tarefa',
          },
          {
            Ferramenta: '[Plano](/pt/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            'Licença': 'Apache-2.0',
            'Escolha se': 'quer base Envoy',
          },
        ],
        note: 'Confira licença e plataformas em cada projeto; não houve benchmark.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LLM Router é grátis?',
            a: 'O código é Apache-2.0 e não achamos preços; provedores em nuvem cobram à parte.',
          },
          {
            q: 'É o mesmo que outros "LLM Router"?',
            a: 'Não. Esta análise trata só de radlab-dev-group/llm-router e do seu site.',
          },
          {
            q: 'Ele hospeda modelos?',
            a: 'Não. Encaminha para servidores de modelos ou APIs em nuvem que você configura.',
          },
          {
            q: 'Como ativar a autenticação?',
            a: 'Defina LLM_ROUTER_AUTH_ENABLED como "true" e crie chaves com os comandos llm-router auth.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O LLM Router entrega muitos recursos de gateway com licença permissiva, sobretudo para equipes com servidores próprios. Autenticação e mascaramento precisam ser ativados por você; fixe a versão implantada.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme), consultado em 25 de dezembro de 2026.',
          '[Versões](https://github.com/radlab-dev-group/llm-router/releases) — v1.1.13 de 13 de dezembro de 2026; [PyPI](https://pypi.org/project/radlab-llm-router/).',
          '[Variáveis de ambiente](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md).',
          '[Documentação da CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md).',
          '[Site](https://llm-router.cloud) e [política de privacidade](https://llm-router.cloud/privacy.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[LiteLLM](/pt/power-local-llm/litellm-review) — gateway muito usado para várias APIs.',
          '[ClawRouter](/pt/power-local-llm/clawrouter-review) — roteador feito para agentes.',
          '[Plano](/pt/power-local-llm/plano-review) — proxy de IA baseado em Envoy.',
          '[Local AI Directory](/pt/directory) — mais apps de IA local.',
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
    title: 'LLM Routerレビュー：認証は初期状態で無効',
    seoTitle: 'LLM Routerレビュー：認証は初期状態で無効',
    intro: 'LLM Routerは、radlab-dev-groupが開発するオープンソースのゲートウェイで、ローカルのモデルサーバーとクラウドAPIを1つの接続先にまとめます。最新版は[2026年12月13日のv1.1.13](https://github.com/radlab-dev-group/llm-router/releases)で、2026年12月21日にもコード変更が取り込まれました。本記事は2026年12月25日に確認したリポジトリと公式サイトに基づきます。PromptQuorumは導入もテストもしていません。',
    metaDescription: 'LLM RouterはOllamaやvLLM、クラウドAPIを1つの接続先にまとめるゲートウェイです。認証は有効化するまで無効です。導入方法、マスキング、制限と代替を解説します。',
    twitterDescription: 'LLM Routerレビュー：認証が無効のまま出荷されるセルフホスト型ゲートウェイ。',
    audience: 'OllamaやvLLM、クラウドAPIへの接続を1本化したい開発者で、初期状態の保護範囲を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router レビュー',
    targetKeywords: [
      'llm router レビュー',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'llmゲートウェイ セルフホスト',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Routerは、モデルサーバーとクラウド事業者へ要求を振り分けるセルフホスト型のPythonゲートウェイです。** **APIキーによる保護は初期状態で無効です。自分のPC以外から届くようにする前に有効にしてください。**',
    quickAnswerTop: {
      ja: {
        question: 'LLM Routerはローカルモデルだけで使えますか？',
        answer: 'はい。ローカルのサーバーだけを登録できます。[CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md)はOllama、vLLM、LM Studio、llama.cpp、KoboldCpp、TabbyAPIを探してモデル設定を作れます。',
        bullets: [
          'ライセンスはApache-2.0。',
          'PyPI、コンテナイメージ、Helmチャートで導入できます。',
          'OpenAI互換、Ollama、Anthropicの形式に対応します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'LLM Routerとは',
        anchor: 'what-is-llm-router',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカル設定',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人、向かない人',
        anchor: 'who-should-use',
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
            text: 'LLM Routerは、多数の言語モデルサーバーをアプリから1つの宛先として扱えるようにするプロキシです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリはルーターに話しかけ、ルーターがサーバーを選び、失敗すれば別を試してトークンを数えます。',
          },
        ],
        items: [
          '初期の安全設定：有効にするまでAPIキーは要求されません。',
          'マスキング：要求から個人情報を除く機能は任意で有効にします。',
          '範囲：ゲートウェイ自体はモデルを実行せず、モデルサーバーかクラウド契約が必要です。',
          '更新頻度：変更履歴から版の更新が頻繁とわかるので、版を固定してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点のリポジトリとサイトに基づきます。PromptQuorumはLLM Routerを導入も計測もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        content: '**有効だと思いがちな2つの保護は、初期状態では働きません。**',
        items: [
          '[認証は初期状態で無効](https://github.com/radlab-dev-group/llm-router#readme)です。READMEによると、その場合すべてのエンドポイントがキーなしで利用できます。',
          '[マスキング](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)はLLM_ROUTER_FORCE_MASKINGで制御し、初期値はFalseです。',
          '[環境変数の説明](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)ではホストの初期値はlocalhostですが、Dockerイメージが使うgunicorn起動スクリプトは0.0.0.0を指定します。',
          'LLM_ROUTER_VERBOSEは未加工の要求内容を記録します。ドキュメントは本番で使わないよう指示しています。',
          'Dockerの例はrc1タグを取得します。中身の版を確認してから使ってください。',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'LLM Routerとは',
        content: [
          '**RESTプロキシです。アプリが1か所に送った要求を、設定した提供元へ転送します。** 同じモデルの複数の提供元に負荷を分散し、失敗時は次へ切り替え、別モデルへの代替もできます。',
          '本体、Webツール、プラグイン、サービスが別々のリポジトリです。対応先としてvLLM、Ollama、LM Studio、OpenAI、Anthropic、Google Vertex AI、Amazon Bedrock、Azure OpenAIが挙げられています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**PyPI、コンテナ、ソースから導入し、モデル設定ファイルで接続先を指定します。**',
        ],
        columns: [
          '方法',
          '入手手順',
        ],
        rows: [
          {
            '方法': 'PyPI',
            '入手手順': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            '方法': 'コンテナ',
            '入手手順': 'quay.io/radlab/llm-router',
          },
          {
            '方法': 'ソース',
            '入手手順': '[導入ガイド](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            '方法': '公式サイト',
            '入手手順': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            '方法': 'サイトのプライバシー',
            '入手手順': '[プライバシーポリシー](https://llm-router.cloud/privacy.html)',
          },
          {
            '方法': 'リポジトリ',
            '入手手順': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'Python 3.10以降、ターミナル、設定ファイルが必要です。デスクトップ用インストーラーはありません。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '機能とローカル設定',
        content: [
          '**以下はドキュメント上の機能で、テスト結果ではありません。**',
        ],
        items: [
          '**探索。** `llm-router config discover localhost -o models-config.json`が既定ポートを調べます。',
          '**分散。** 利用が最も少ない、重み付け、設定価格が最安などの方式があります。',
          '**集計。** キーごとのトークンと費用を数え、台帳はRedisに置きます。',
          '**フィルター。** 正規表現マスカーがメールや電話番号などを扱い、MLマスカーと監視モデルは別サービスです。',
          '**Redis。** Prometheus指標とレート制限に必要で、ないと負荷カウンターはプロセス内になります。',
          '**管理。** ポート8081の設定管理画面とポート8082の匿名化画面があります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**要求はアプリから自分のルーターを経て、設定した提供元に届きます。** ローカルのみなら構成上、内容は自社ネットワーク内にとどまり、クラウドを使えばその事業者に送られます。',
          'サイトはゲートウェイに「zero telemetry」と表示しています。[サイト自体](https://llm-router.cloud/privacy.html)は同意後にのみGoogle Analyticsを読み込みます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'テレメトリなしはプロジェクト側の説明で、PromptQuorumは通信を調べていません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '向いている人、向かない人',
        items: [
          '**向く：** 自前の推論サーバーを持ち、切り替え機能が欲しいチーム。',
          '**向く：** OllamaやOpenAIのクライアントコードを変えたくない開発者。',
          '**向かない：** 1つのローカルモデルと会話したいだけの人。デスクトップアプリが簡単です。',
          '**向かない：** キーと設定ファイルを用意できない人。',
          '**要確認：** 一部のエンドポイントとプロンプトはポーランド語向けです。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'ツール',
          '対応環境',
          'ライセンス',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '対応環境': 'Mac・Windows・Linux',
            'ライセンス': 'MIT',
            '選ぶ場面': '多くの提供元が必要',
          },
          {
            'ツール': '[ClawRouter](/ja/power-local-llm/clawrouter-review)',
            '対応環境': 'Mac・Windows・Linux',
            'ライセンス': 'MIT',
            '選ぶ場面': '作業内容で振り分けたい',
          },
          {
            'ツール': '[Plano](/ja/power-local-llm/plano-review)',
            '対応環境': 'Linux',
            'ライセンス': 'Apache-2.0',
            '選ぶ場面': 'Envoy基盤が欲しい',
          },
        ],
        note: 'ライセンスと対応環境は各プロジェクトで確認してください。性能比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LLM Routerは無料ですか？',
            a: 'コードはApache-2.0で、料金表は見つかりませんでした。クラウド事業者の請求は別です。',
          },
          {
            q: '他の「LLM Router」と同じですか？',
            a: '違います。本記事はradlab-dev-group/llm-routerとそのサイトだけを扱います。',
          },
          {
            q: 'モデルを動かしますか？',
            a: 'いいえ。設定したモデルサーバーやクラウドAPIへ転送します。',
          },
          {
            q: '認証を有効にするには？',
            a: 'LLM_ROUTER_AUTH_ENABLEDを「true」にし、llm-router authコマンドでキーを作成します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'LLM Routerは緩いライセンスで多くのゲートウェイ機能を備え、特に自前の推論サーバーを持つチームに向きます。認証とマスキングは自分で有効にし、運用する版を固定してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme)（2026年12月25日確認）。',
          '[リリース](https://github.com/radlab-dev-group/llm-router/releases)：2026年12月13日のv1.1.13、[PyPI](https://pypi.org/project/radlab-llm-router/)。',
          '[環境変数](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)。',
          '[CLIドキュメント](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md)。',
          '[公式サイト](https://llm-router.cloud)と[プライバシーポリシー](https://llm-router.cloud/privacy.html)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLM](/ja/power-local-llm/litellm-review) — 多くの提供元APIに対応する定番ゲートウェイ。',
          '[ClawRouter](/ja/power-local-llm/clawrouter-review) — エージェント向けのルーター。',
          '[Plano](/ja/power-local-llm/plano-review) — Envoyベースのプロキシ。',
          '[Local AI Directory](/ja/directory) — ほかのローカルAIアプリ。',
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
    title: 'LLM Router 评测：身份验证默认处于关闭状态',
    seoTitle: 'LLM Router 评测：身份验证默认处于关闭状态',
    intro: 'LLM Router 是 radlab-dev-group 推出的开源网关，把本地模型服务器和云端 API 统一到一个接口后面。最新版本是 [2026 年 12 月 13 日的 v1.1.13](https://github.com/radlab-dev-group/llm-router/releases)，2026 年 12 月 21 日还合并了代码改动。本文依据 2026 年 12 月 25 日查阅的代码仓库和官网撰写，PromptQuorum 未安装或测试过它。',
    metaDescription: 'LLM Router 把 Ollama、vLLM 和云端 API 放到同一个接口后面，但身份验证要手动开启才生效。本文介绍安装方式、请求脱敏、使用限制和可替代方案。',
    twitterDescription: 'LLM Router 评测：出厂时身份验证处于关闭状态的自托管网关。',
    audience: '希望为 Ollama、vLLM 或云端 API 使用统一接口，并想知道默认保护范围的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router 评测',
    targetKeywords: [
      'llm router 评测',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      '自托管 llm 网关',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Router 是自托管的 Python 网关，在模型服务器和云端服务商之间分发请求。** **API 密钥保护默认关闭，在本机之外能访问它之前请先开启。**',
    quickAnswerTop: {
      zh: {
        question: 'LLM Router 可以只用本地模型吗？',
        answer: '可以，只登记本地服务器即可。[CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md) 能扫描 Ollama、vLLM、LM Studio、llama.cpp、KoboldCpp 和 TabbyAPI 并生成模型配置。',
        bullets: [
          'Apache-2.0 许可证。',
          '可通过 PyPI、容器镜像或 Helm chart 安装。',
          '支持 OpenAI 兼容、Ollama 和 Anthropic 格式。',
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
        label: 'LLM Router 是什么？',
        anchor: 'what-is-llm-router',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地配置',
        anchor: 'how-it-works',
      },
      {
        label: '数据去向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人',
        anchor: 'who-should-use',
      },
      {
        label: '同类与替代',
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
            text: 'LLM Router 是一个代理，让应用用一个地址访问多台语言模型服务器。',
          },
          {
            type: 'plain-terms',
            text: '应用把请求发给路由器，路由器挑选服务器，失败时换一台，并统计 token。',
          },
        ],
        items: [
          '默认安全设置：开启之前不要求 API 密钥。',
          '脱敏：去除请求中的个人信息需要手动启用。',
          '范围：网关本身不运行模型，需要模型服务器或云账号。',
          '节奏：更新日志显示版本发布频繁，部署时请固定版本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日的仓库与官网。PromptQuorum 未安装或测量过 LLM Router。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        content: '**两项你可能以为已开启的保护其实默认关闭。**',
        items: [
          '[身份验证默认关闭](https://github.com/radlab-dev-group/llm-router#readme)：README 称此时所有接口无需密钥即可访问。',
          '请求[脱敏](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)由 LLM_ROUTER_FORCE_MASKING 控制，默认值为 False。',
          '[环境变量说明](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)给出的默认主机是 localhost，但 Docker 镜像使用的 gunicorn 启动脚本设置为 0.0.0.0。',
          'LLM_ROUTER_VERBOSE 会记录未脱敏的请求内容，文档要求切勿用于生产环境。',
          'Docker 示例拉取的是 rc1 标签，使用前请确认其中的版本。',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'LLM Router 是什么？',
        content: [
          '**它是一个 REST 代理：应用把请求发到一处，路由器转给已配置的服务商。** 可在同一模型的多个服务商之间分担负载、故障切换，并回退到其他模型。',
          '项目分为网关、Web 工具、插件和服务等多个仓库。列出的服务商包括 vLLM、Ollama、LM Studio、OpenAI、Anthropic、Google Vertex AI、Amazon Bedrock 和 Azure OpenAI。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可从 PyPI、容器或源码安装，再用模型配置文件指明模型位置。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'PyPI',
            '获取方法': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            '方式': '容器',
            '获取方法': 'quay.io/radlab/llm-router',
          },
          {
            '方式': '源码',
            '获取方法': '[安装指南](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            '方式': '官网',
            '获取方法': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            '方式': '网站隐私',
            '获取方法': '[隐私政策](https://llm-router.cloud/privacy.html)',
          },
          {
            '方式': '代码仓库',
            '获取方法': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: '需要 Python 3.10 及以上、终端和配置文件，没有桌面安装包。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '功能与本地配置',
        content: [
          '**以下为文档记载的功能，并非测试结果。**',
        ],
        items: [
          '**发现。** `llm-router config discover localhost -o models-config.json` 扫描默认端口。',
          '**负载均衡。** 支持最少使用、加权、配置价格最低等策略。',
          '**计量。** 按密钥统计 token 和费用，用量账本存于 Redis。',
          '**过滤。** 正则脱敏器处理邮箱、电话号码等；机器学习脱敏器和防护模型为独立服务。',
          '**Redis。** Prometheus 指标和限流需要它；没有时负载计数改用进程内存。',
          '**管理。** 8081 端口的配置管理界面和 8082 端口的匿名化界面。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据去向与隐私',
        content: [
          '**请求从应用经你的路由器到达已配置的服务商。** 仅使用本地服务商时，按此架构内容留在你的网络内；使用云端时则会发给相应公司。',
          '官网称该网关“zero telemetry”。[网站本身](https://llm-router.cloud/privacy.html)在用户同意后才加载 Google Analytics。',
        ],
        callouts: [
          {
            type: 'note',
            text: '无遥测是项目方的说法，PromptQuorum 未检查网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '适合与不适合的人',
        items: [
          '**适合：** 自建推理服务器并需要故障切换的团队。',
          '**适合：** 想保留 Ollama 或 OpenAI 客户端代码的开发者。',
          '**不适合：** 只想和单个本地模型聊天的人，桌面应用更简单。',
          '**不适合：** 无法准备密钥和配置文件的人。',
          '**请先确认：** 部分接口和提示词偏向波兰语。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代',
        columns: [
          '工具',
          '平台',
          '许可证',
          '适用场景',
        ],
        rows: [
          {
            '工具': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'MIT',
            '适用场景': '需要大量服务商',
          },
          {
            '工具': '[ClawRouter](/zh/power-local-llm/clawrouter-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'MIT',
            '适用场景': '按任务分配代理请求',
          },
          {
            '工具': '[Plano](/zh/power-local-llm/plano-review)',
            '平台': 'Linux',
            '许可证': 'Apache-2.0',
            '适用场景': '想要基于 Envoy',
          },
        ],
        note: '许可和平台请以各项目页面为准；未做性能对比。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LLM Router 免费吗？',
            a: '代码采用 Apache-2.0，未找到收费标准；云端服务商另行收费。',
          },
          {
            q: '它和其他名为 LLM Router 的项目一样吗？',
            a: '不一样。本文只涉及 radlab-dev-group/llm-router 及其官网。',
          },
          {
            q: '它运行模型吗？',
            a: '不运行，只转发到你配置的模型服务器或云端 API。',
          },
          {
            q: '如何开启身份验证？',
            a: '将 LLM_ROUTER_AUTH_ENABLED 设为 "true"，再用 llm-router auth 命令创建密钥。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'LLM Router 以宽松许可提供丰富的网关功能，尤其适合自建推理服务器的团队。身份验证和脱敏需要你自行开启，部署时请固定版本。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme)，2026 年 12 月 25 日查阅。',
          '[版本发布](https://github.com/radlab-dev-group/llm-router/releases)：2026 年 12 月 13 日的 v1.1.13；[PyPI](https://pypi.org/project/radlab-llm-router/)。',
          '[环境变量](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)。',
          '[CLI 文档](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md)。',
          '[官网](https://llm-router.cloud)与[隐私政策](https://llm-router.cloud/privacy.html)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LiteLLM](/zh/power-local-llm/litellm-review) — 支持大量服务商接口的常用网关。',
          '[ClawRouter](/zh/power-local-llm/clawrouter-review) — 面向代理流量的路由器。',
          '[Plano](/zh/power-local-llm/plano-review) — 基于 Envoy 的代理。',
          '[Local AI Directory](/zh/directory) — 更多本地 AI 应用。',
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
    title: 'مراجعة LLM Router: المصادقة معطّلة افتراضيًا',
    seoTitle: 'مراجعة LLM Router: المصادقة معطّلة في الإعداد الأولي',
    intro: 'LLM Router بوابة مفتوحة المصدر من radlab-dev-group تضع خوادم النماذج المحلية وواجهات السحابة خلف نقطة وصول واحدة. أحدث إصدار هو [v1.1.13 بتاريخ 13 ديسمبر 2026](https://github.com/radlab-dev-group/llm-router/releases)، ودُمجت تغييرات في الشيفرة في 21 ديسمبر 2026. تستند المراجعة إلى المستودع والموقع كما اطلعنا عليهما في 25 ديسمبر 2026، ولم تثبّته PromptQuorum أو تختبره.',
    metaDescription: 'يضع LLM Router خوادم Ollama وvLLM وواجهات السحابة خلف نقطة واحدة، لكن المصادقة لا تعمل حتى تفعّلها. التثبيت والحجب والقيود والبدائل.',
    twitterDescription: 'مراجعة LLM Router: بوابة ذاتية الاستضافة تأتي والمصادقة معطّلة.',
    audience: 'المطورون الذين يريدون نقطة وصول واحدة لـ Ollama أو vLLM أو السحابة ويحتاجون إلى معرفة ما هو محمي افتراضيًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LLM Router',
    targetKeywords: [
      'مراجعة llm router',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'بوابة llm ذاتية الاستضافة',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Router بوابة Python ذاتية الاستضافة توزّع الطلبات بين خوادم النماذج ومزودي السحابة.** **الحماية بمفتاح API معطّلة افتراضيًا، ففعّلها قبل أن يصل إليها أي شيء خارج جهازك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل LLM Router بنماذج محلية فقط؟',
        answer: 'نعم، يمكنك تسجيل خوادم محلية وحدها. تستطيع [أداة سطر الأوامر](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md) البحث عن Ollama وvLLM وLM Studio وllama.cpp وKoboldCpp وTabbyAPI وكتابة إعدادات النماذج.',
        bullets: [
          'ترخيص Apache-2.0.',
          'التثبيت من PyPI أو كصورة حاوية أو عبر Helm chart.',
          'يتعامل مع صيغ متوافقة مع OpenAI وOllama وAnthropic.',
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
        label: 'ما هو LLM Router؟',
        anchor: 'what-is-llm-router',
      },
      {
        label: 'طريقة الحصول',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والإعداد المحلي',
        anchor: 'how-it-works',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب ولمن لا يناسب',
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
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM Router وكيل وسيط يمنح تطبيقاتك عنوانًا واحدًا لخوادم نماذج لغوية كثيرة.',
          },
          {
            type: 'plain-terms',
            text: 'يتحدث تطبيقك إلى الموجّه، فيختار خادمًا، ويجرّب غيره إن فشل، ويحصي الرموز.',
          },
        ],
        items: [
          'الإعداد الأمني: لا تُطلب مفاتيح API حتى تفعّلها.',
          'الحجب: إزالة البيانات الشخصية من الطلبات ميزة تُفعَّل يدويًا.',
          'النطاق: البوابة لا تشغّل النماذج، فتحتاج إلى خادم نماذج أو حساب سحابي.',
          'الوتيرة: يُظهر سجل التغييرات إصدارات متكررة، فثبّت إصدارًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى المستودع والموقع بتاريخ 25 ديسمبر 2026. لم تثبّت PromptQuorum البوابة ولم تقسها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت LLM Router',
        content: '**حمايتان قد تظنهما مفعّلتين ليستا كذلك.**',
        items: [
          '[المصادقة معطّلة افتراضيًا](https://github.com/radlab-dev-group/llm-router#readme): يقول README إن جميع نقاط الوصول تصبح متاحة دون مفتاح.',
          'يتحكم LLM_ROUTER_FORCE_MASKING في [حجب](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) الطلبات، وقيمته الافتراضية False.',
          'يذكر [مرجع المتغيرات](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md) أن المضيف الافتراضي localhost، لكن سكربت gunicorn الذي تستخدمه صورة Docker يضبطه على 0.0.0.0.',
          'يسجّل LLM_ROUTER_VERBOSE بيانات الطلبات دون حجب، وتقول الوثائق ألا يُستخدم في الإنتاج.',
          'تسحب أمثلة Docker الوسم rc1، فتحقق من الإصدار الذي يحتويه قبل الاعتماد عليه.',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'ما هو LLM Router؟',
        content: [
          '**وكيل REST: ترسل التطبيقات طلباتها إلى مكان واحد فيمررها الموجّه إلى مزود مُعدّ.** يوزّع الحمل بين عدة مزودين للنموذج، وينتقل إلى التالي عند الفشل، وقد يلجأ إلى نموذج آخر.',
          'المشروع مقسم إلى مستودعات للبوابة وأدوات الويب والإضافات والخدمات. ومن المزودين المذكورين vLLM وOllama وLM Studio وOpenAI وAnthropic وGoogle Vertex AI وAmazon Bedrock وAzure OpenAI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول',
        content: [
          '**يُثبَّت من PyPI أو كحاوية أو من المصدر، ويحدد ملف إعدادات أماكن نماذجك.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'PyPI',
            'طريقة الحصول': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            'الخيار': 'حاوية',
            'طريقة الحصول': 'quay.io/radlab/llm-router',
          },
          {
            'الخيار': 'من المصدر',
            'طريقة الحصول': '[دليل التثبيت](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            'الخيار': 'خصوصية الموقع',
            'طريقة الحصول': '[سياسة الخصوصية](https://llm-router.cloud/privacy.html)',
          },
          {
            'الخيار': 'المستودع',
            'طريقة الحصول': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'يتطلب Python 3.10 أو أحدث وطرفية وملف إعدادات، ولا يوجد مثبّت لسطح المكتب.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'الميزات والإعداد المحلي',
        content: [
          '**هذه ميزات موثّقة وليست نتائج اختبار.**',
        ],
        items: [
          '**الاكتشاف.** يفحص `llm-router config discover localhost -o models-config.json` المنافذ الافتراضية.',
          '**موازنة الحمل.** عدة استراتيجيات منها الأقل استخدامًا والموزونة والأرخص سعرًا حسب الإعدادات.',
          '**المحاسبة.** عدّادات للرموز والتكلفة لكل مفتاح، ويُحفظ السجل في Redis.',
          '**المرشحات.** حاجب بالتعابير النمطية للبريد والهاتف وغيرهما، أما حاجب التعلم الآلي ونماذج الحراسة فخدمات منفصلة.',
          '**Redis.** مطلوب لمقاييس Prometheus وتحديد المعدل، ومن دونه تبقى عدّادات الحمل في ذاكرة العملية.',
          '**الإدارة.** مدير إعدادات على المنفذ 8081 وواجهة إخفاء الهوية على 8082.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تنتقل الطلبات من تطبيقك إلى موجّهك ثم إلى المزودين المُعدّين.** مع مزودين محليين فقط يبقى المحتوى داخل شبكتك وفق هذا التصميم، ومع السحابة يُرسل إلى الشركة المعنية.',
          'يذكر الموقع "zero telemetry" للبوابة. أما [الموقع نفسه](https://llm-router.cloud/privacy.html) فلا يحمّل Google Analytics إلا بعد الموافقة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'غياب القياس عن بُعد تصريح المشروع، ولم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**يناسب:** الفرق التي تشغّل خوادم استدلال خاصة وتريد التحويل عند الفشل.',
          '**يناسب:** المطورين الراغبين في إبقاء شيفرة عميل Ollama أو OpenAI.',
          '**لا يناسب:** من يريد الدردشة مع نموذج محلي واحد فقط، فتطبيق سطح المكتب أبسط.',
          '**لا يناسب:** من لا يستطيع إعداد المفاتيح وملف الإعدادات.',
          '**تحقق أولًا:** بعض نقاط الوصول والمطالبات موجهة للبولندية.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'المنصات',
          'الترخيص',
          'اخترها إذا',
        ],
        rows: [
          {
            'الأداة': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الترخيص': 'MIT',
            'اخترها إذا': 'احتجت مزودين كثيرين',
          },
          {
            'الأداة': '[ClawRouter](/ar/power-local-llm/clawrouter-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الترخيص': 'MIT',
            'اخترها إذا': 'توجّه الوكلاء حسب المهمة',
          },
          {
            'الأداة': '[Plano](/ar/power-local-llm/plano-review)',
            'المنصات': 'Linux',
            'الترخيص': 'Apache-2.0',
            'اخترها إذا': 'أردت أساس Envoy',
          },
        ],
        note: 'تحقق من الترخيص والمنصات في صفحة كل مشروع؛ لم نجرِ قياس أداء مقارنًا.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل LLM Router مجاني؟',
            a: 'الشيفرة بترخيص Apache-2.0 ولم نجد أسعارًا، ويحاسبك مزودو السحابة على خدماتهم.',
          },
          {
            q: 'هل هو نفسه مشاريع أخرى باسم LLM Router؟',
            a: 'لا. تقتصر المراجعة على radlab-dev-group/llm-router وموقعه.',
          },
          {
            q: 'هل يستضيف النماذج؟',
            a: 'لا. يمرر الطلبات إلى خوادم النماذج أو واجهات السحابة التي تعدّها.',
          },
          {
            q: 'كيف أفعّل المصادقة؟',
            a: 'اضبط LLM_ROUTER_AUTH_ENABLED على "true" وأنشئ المفاتيح بأوامر llm-router auth.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يقدم LLM Router وظائف بوابة كثيرة بترخيص متساهل، خصوصًا للفرق ذات خوادم الاستدلال الخاصة. المصادقة والحجب تفعّلهما بنفسك، وثبّت الإصدار الذي تنشره.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme)، اطلعنا عليه في 25 ديسمبر 2026.',
          '[الإصدارات](https://github.com/radlab-dev-group/llm-router/releases) — v1.1.13 بتاريخ 13 ديسمبر 2026؛ [PyPI](https://pypi.org/project/radlab-llm-router/).',
          '[متغيرات البيئة](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md).',
          '[وثائق سطر الأوامر](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md).',
          '[الموقع](https://llm-router.cloud) و[سياسة الخصوصية](https://llm-router.cloud/privacy.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[LiteLLM](/ar/power-local-llm/litellm-review) — بوابة شائعة لواجهات مزودين كثيرين.',
          '[ClawRouter](/ar/power-local-llm/clawrouter-review) — موجّه مصمم لحركة الوكلاء.',
          '[Plano](/ar/power-local-llm/plano-review) — وكيل ذكاء اصطناعي مبني على Envoy.',
          '[Local AI Directory](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي.',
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
    title: 'LLM Router 리뷰: 인증은 기본값이 꺼짐입니다',
    seoTitle: 'LLM Router 리뷰: 인증 기본값은 꺼져 있습니다',
    intro: 'LLM Router는 radlab-dev-group의 오픈소스 게이트웨이로, 로컬 모델 서버와 클라우드 API를 하나의 접속 지점 뒤에 둡니다. 최신 버전은 [2026년 12월 13일의 v1.1.13](https://github.com/radlab-dev-group/llm-router/releases)이며 2026년 12월 21일에도 코드 변경이 병합됐습니다. 이 글은 2026년 12월 25일에 확인한 저장소와 사이트를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'LLM Router는 Ollama, vLLM, 클라우드 API를 하나의 접속 지점으로 묶지만 인증은 직접 켜야 작동합니다. 설치 방법, 마스킹, 한계와 대안을 정리합니다.',
    twitterDescription: 'LLM Router 리뷰: 인증이 꺼진 상태로 제공되는 자체 호스팅 게이트웨이.',
    audience: 'Ollama, vLLM, 클라우드 API를 한 접속 지점으로 쓰려는 개발자 중 기본 보호 범위를 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLM Router 리뷰',
    targetKeywords: [
      'llm router 리뷰',
      'llm-router radlab',
      'llm router github',
      'llm router ollama',
      'llm 게이트웨이 자체 호스팅',
      'radlab-llm-router',
    ],
    current_models_mentioned: [
      'Bielik',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LLM Router는 모델 서버와 클라우드 업체에 요청을 나눠 보내는 자체 호스팅 Python 게이트웨이입니다.** **API 키 보호는 기본으로 꺼져 있으니 내 컴퓨터 밖에서 접속할 수 있게 하기 전에 켜십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'LLM Router를 로컬 모델만으로 쓸 수 있습니까?',
        answer: '가능합니다. 로컬 서버만 등록하면 됩니다. [CLI](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md)는 Ollama, vLLM, LM Studio, llama.cpp, KoboldCpp, TabbyAPI를 찾아 모델 설정을 만듭니다.',
        bullets: [
          '라이선스는 Apache-2.0입니다.',
          'PyPI, 컨테이너 이미지, Helm 차트로 설치합니다.',
          'OpenAI 호환, Ollama, Anthropic 형식을 지원합니다.',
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
        label: 'LLM Router란 무엇입니까?',
        anchor: 'what-is-llm-router',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 설정',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사람과 그렇지 않은 사람',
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
            text: 'LLM Router는 여러 언어 모델 서버를 애플리케이션에 하나의 주소로 제공하는 프록시입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱이 라우터에 요청하면 라우터가 서버를 고르고, 실패하면 다른 서버를 시도하며 토큰을 셉니다.',
          },
        ],
        items: [
          '기본 보안 설정: 켜기 전에는 API 키를 요구하지 않습니다.',
          '마스킹: 요청에서 개인정보를 지우는 기능은 직접 켜야 합니다.',
          '범위: 게이트웨이는 모델을 실행하지 않으므로 모델 서버나 클라우드 계정이 필요합니다.',
          '속도: 변경 기록상 버전이 자주 나오므로 버전을 고정하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 기준 저장소와 사이트를 바탕으로 합니다. PromptQuorum은 LLM Router를 설치하거나 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: '**켜져 있으리라 여기기 쉬운 두 가지 보호 기능은 꺼져 있습니다.**',
        items: [
          '[인증은 기본으로 꺼져 있습니다](https://github.com/radlab-dev-group/llm-router#readme). README는 이때 모든 엔드포인트를 키 없이 사용할 수 있다고 설명합니다.',
          '요청 [마스킹](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)은 LLM_ROUTER_FORCE_MASKING으로 제어하며 기본값은 False입니다.',
          '[환경 변수 설명](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md)의 기본 호스트는 localhost지만 Docker 이미지가 쓰는 gunicorn 시작 스크립트는 0.0.0.0을 지정합니다.',
          'LLM_ROUTER_VERBOSE는 마스킹하지 않은 요청을 기록하며, 문서는 운영 환경에서 절대 쓰지 말라고 합니다.',
          'Docker 예시는 rc1 태그를 받습니다. 사용 전에 어떤 버전인지 확인하십시오.',
        ],
      },
      overview: {
        id: 'what-is-llm-router',
        title: 'LLM Router란 무엇입니까?',
        content: [
          '**REST 프록시입니다. 애플리케이션이 한 곳으로 요청을 보내면 라우터가 설정된 제공자에게 전달합니다.** 같은 모델의 여러 제공자에 부하를 나누고, 실패하면 다음으로 넘기며, 다른 모델로 대체할 수도 있습니다.',
          '게이트웨이, 웹 도구, 플러그인, 서비스가 별도 저장소로 나뉩니다. vLLM, Ollama, LM Studio, OpenAI, Anthropic, Google Vertex AI, Amazon Bedrock, Azure OpenAI를 지원 대상으로 듭니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**PyPI, 컨테이너, 소스로 설치하고 모델 설정 파일로 모델 위치를 지정합니다.**',
        ],
        columns: [
          '방법',
          '받는 법',
        ],
        rows: [
          {
            '방법': 'PyPI',
            '받는 법': '[pip install radlab-llm-router[api]](https://pypi.org/project/radlab-llm-router/)',
          },
          {
            '방법': '컨테이너',
            '받는 법': 'quay.io/radlab/llm-router',
          },
          {
            '방법': '소스',
            '받는 법': '[설치 안내](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/INSTALLATION.md)',
          },
          {
            '방법': '웹사이트',
            '받는 법': '[llm-router.cloud](https://llm-router.cloud)',
          },
          {
            '방법': '사이트 개인정보',
            '받는 법': '[개인정보 처리방침](https://llm-router.cloud/privacy.html)',
          },
          {
            '방법': '저장소',
            '받는 법': '[GitHub](https://github.com/radlab-dev-group/llm-router)',
          },
        ],
        note: 'Python 3.10 이상, 터미널, 설정 파일이 필요하며 데스크톱 설치 파일은 없습니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '기능과 로컬 설정',
        content: [
          '**아래는 문서에 적힌 기능이며 시험 결과가 아닙니다.**',
        ],
        items: [
          '**탐색.** `llm-router config discover localhost -o models-config.json`이 기본 포트를 확인합니다.',
          '**분산.** 가장 적게 쓴 곳, 가중치, 설정 가격 최저 등 여러 전략이 있습니다.',
          '**집계.** 키별 토큰과 비용을 세며 사용 장부는 Redis에 둡니다.',
          '**필터.** 정규식 마스커가 이메일, 전화번호 등을 처리하고 ML 마스커와 가드 모델은 별도 서비스입니다.',
          '**Redis.** Prometheus 지표와 속도 제한에 필요하며, 없으면 부하 카운터는 프로세스 메모리를 씁니다.',
          '**관리.** 8081 포트의 설정 관리 화면과 8082 포트의 익명화 화면이 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**요청은 애플리케이션에서 내 라우터를 거쳐 설정한 제공자에게 갑니다.** 로컬 제공자만 쓰면 구조상 내용이 내 네트워크에 남고, 클라우드를 쓰면 해당 업체로 전송됩니다.',
          '사이트는 게이트웨이에 "zero telemetry"라고 표시합니다. [사이트 자체](https://llm-router.cloud/privacy.html)는 동의 후에만 Google Analytics를 불러옵니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '원격 측정이 없다는 것은 프로젝트의 설명이며 PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '적합한 사람과 그렇지 않은 사람',
        items: [
          '**적합:** 자체 추론 서버를 운영하며 장애 전환이 필요한 팀.',
          '**적합:** Ollama나 OpenAI 클라이언트 코드를 유지하려는 개발자.',
          '**부적합:** 로컬 모델 하나와 대화만 하려는 사람에게는 데스크톱 앱이 간단합니다.',
          '**부적합:** 키와 설정 파일을 준비할 수 없는 사람.',
          '**먼저 확인:** 일부 엔드포인트와 프롬프트는 폴란드어 중심입니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '플랫폼',
          '라이선스',
          '이럴 때 선택',
        ],
        rows: [
          {
            '도구': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '이럴 때 선택': '제공자가 매우 많아야 함',
          },
          {
            '도구': '[ClawRouter](/ko/power-local-llm/clawrouter-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '이럴 때 선택': '작업별 에이전트 분배',
          },
          {
            '도구': '[Plano](/ko/power-local-llm/plano-review)',
            '플랫폼': 'Linux',
            '라이선스': 'Apache-2.0',
            '이럴 때 선택': 'Envoy 기반을 원함',
          },
        ],
        note: '라이선스와 플랫폼은 각 프로젝트에서 확인하십시오. 성능 비교는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LLM Router는 무료입니까?',
            a: '코드는 Apache-2.0이며 요금표는 찾지 못했습니다. 클라우드 업체 요금은 별도입니다.',
          },
          {
            q: '다른 "LLM Router"와 같습니까?',
            a: '아닙니다. 이 글은 radlab-dev-group/llm-router와 그 사이트만 다룹니다.',
          },
          {
            q: '모델을 직접 실행합니까?',
            a: '아닙니다. 설정한 모델 서버나 클라우드 API로 전달합니다.',
          },
          {
            q: '인증은 어떻게 켭니까?',
            a: 'LLM_ROUTER_AUTH_ENABLED를 "true"로 설정하고 llm-router auth 명령으로 키를 만드십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'LLM Router는 관대한 라이선스로 다양한 게이트웨이 기능을 제공하며, 특히 자체 추론 서버를 가진 팀에 맞습니다. 인증과 마스킹은 직접 켜고 배포할 버전을 고정하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/radlab-dev-group/llm-router#readme), 2026년 12월 25일 확인.',
          '[릴리스](https://github.com/radlab-dev-group/llm-router/releases) — 2026년 12월 13일의 v1.1.13; [PyPI](https://pypi.org/project/radlab-llm-router/).',
          '[환경 변수](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_api/docs/ENV_DEFINITIONS.md).',
          '[CLI 문서](https://github.com/radlab-dev-group/llm-router/blob/master/llm_router_cli/README.md).',
          '[웹사이트](https://llm-router.cloud)와 [개인정보 처리방침](https://llm-router.cloud/privacy.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[LiteLLM](/ko/power-local-llm/litellm-review) — 여러 제공자 API를 지원하는 널리 쓰이는 게이트웨이.',
          '[ClawRouter](/ko/power-local-llm/clawrouter-review) — 에이전트 트래픽용 라우터.',
          '[Plano](/ko/power-local-llm/plano-review) — Envoy 기반 AI 프록시.',
          '[Local AI Directory](/ko/directory) — 더 많은 로컬 AI 앱.',
        ],
      },
    },
  },
}
