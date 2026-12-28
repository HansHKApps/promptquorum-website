// Inference Gateway Review: self-hosted OpenAI-compatible gateway
// Slug: inference-gateway-review
// Companion to: litellm-review, plano-review, clawrouter-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/inference-gateway/inference-gateway (README, Configurations.md,
// Dockerfile.goreleaser, CHANGELOG, releases, install.sh), docs.inference-gateway.com (getting-started, model-routing, authentication,
// supported-providers), docs.docker.com port publishing.
// Facts: docs/name-search-facts/inference-gateway.md. No founder badge. Free: no prices to localise.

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
    theme: 'Overview & Reference',
    originalSource: 'https://docs.inference-gateway.com',
    nugget: {"angle": "one OpenAI-compatible API in front of many model providers", "fact": "Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API.", "sourceUrl": "https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md", "readDate": "2026-12-25"},
    title: 'Inference Gateway Review: One API for Many AI Providers',
    seoTitle: 'Inference Gateway Review: One API for Many AI Providers',
    intro: '[Inference Gateway](https://docs.inference-gateway.com) is an open-source proxy that puts cloud model APIs and local servers such as Ollama and llama.cpp behind one OpenAI-compatible address. You host it yourself; for chat, the models run wherever you point it. This review rests on the repository, configuration reference and documentation read on 25 December 2026; PromptQuorum has not installed or tested the gateway.',
    metaDescription: 'Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API, with local and cloud models side by side.',
    twitterDescription: 'Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API, with local and cloud models side by side.',
    audience: 'Developers and operators who want one API for several model providers, including local servers, and need to know the defaults before deploying.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inference Gateway review',
    targetKeywords: [
      'Inference Gateway review',
      'OpenAI compatible gateway',
      'self-hosted LLM gateway',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'LLM proxy llama.cpp',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API.** **Its configuration reference shows authentication off by default, so decide who can reach the port before you add API keys.**',
    quickAnswerTop: {
      en: {
        question: 'Is Inference Gateway protected by default?',
        answer: 'No login is required by default. The binary listens on 127.0.0.1, but the container image sets 0.0.0.0, and Docker says a published port is open to the outside unless you bind it to 127.0.0.1.',
        bullets: [
          'Authentication is opt-in through an OpenID Connect provider.',
          'It can forward to Ollama and llama.cpp servers you run.',
          'Routing pools are round-robin only; fallbacks are listed as later work.',
          'Release 0.71.3 is dated 7 December 2026.',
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
        label: 'What Is Inference Gateway?',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: 'Before You Deploy Inference Gateway',
        anchor: 'before-you-install',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements and Price',
        anchor: 'requirements',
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
            text: 'Inference Gateway gives your programs one API address and forwards each request to the provider you named.',
          },
          {
            type: 'plain-terms',
            text: 'It is a switchboard for model APIs: apps talk to it, and it talks to the cloud service or local server behind it.',
          },
        ],
        items: [
          'Maintenance: release 0.71.3 on 7 December 2026, so no stale-project warning applies.',
          'Price and licence: free under Apache-2.0; provider usage is billed by each provider.',
          'Local models: Ollama and llama.cpp are supported, but you set their addresses.',
          'Defaults: authentication, telemetry, routing, guardrails and MCP are all off.',
          'Installs as a container, a release binary or through a Kubernetes operator.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, configuration reference and documentation. PromptQuorum has not run the gateway, so speed and reliability are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'What Is Inference Gateway?',
        content: [
          '**Inference Gateway is a proxy server written in Go that exposes one OpenAI-compatible API for many model providers.** A request names the provider and model, for example through the prefix in the model name, and the gateway forwards it.',
          'The project lists OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama, llama.cpp and others. The source is on [GitHub](https://github.com/inference-gateway/inference-gateway).',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Deploy Inference Gateway',
        content: '**Read the [configuration reference](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); several safeguards are opt-in.**',
        items: [
          'Login: AUTH_ENABLED defaults to false. Turning it on needs an [OpenID Connect provider](https://docs.inference-gateway.com/authentication/).',
          'Network: the [container image](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) sets SERVER_HOST=0.0.0.0, and [Docker says](https://docs.docker.com/engine/network/port-publishing/) published ports are reachable from outside unless bound to 127.0.0.1.',
          'Local servers: the default Ollama address is http://ollama:8080/v1, a container name, so set OLLAMA_API_URL to your own server.',
          'Routing: [model pools](https://docs.inference-gateway.com/model-routing/) are round-robin; retries, fallbacks and circuit breaking are listed as later phases.',
          'Version: the [0.71.3 changelog](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) lists fixes for model policy on the raw proxy, so use that release or newer.',
        ],
        note: 'Read on 25 December 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Inference Gateway is documented at [docs.inference-gateway.com](https://docs.inference-gateway.com) and released on [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**',
        ],
        columns: [
          'Platform',
          'How to get it',
        ],
        rows: [
          {
            Platform: 'Docker',
            'How to get it': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            Platform: 'Linux / macOS',
            'How to get it': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            Platform: 'Windows',
            'How to get it': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            Platform: 'Kubernetes',
            'How to get it': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            Platform: 'Website',
            'How to get it': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            Platform: 'Source code',
            'How to get it': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: 'The official quickstart publishes port 8080 on all addresses. To keep it on your own computer, add the 127.0.0.1 prefix: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. The install script checks the release signature only when cosign is installed.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements and Price',
        content: [
          '**You need a host for the gateway and at least one provider or local model server.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Systems',
            'What the sources say': 'Linux, macOS, Windows, containers',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free; no paid tier found',
          },
          {
            Item: 'Default port',
            'What the sources say': '8080',
          },
          {
            Item: 'Local models',
            'What the sources say': 'Served by your Ollama or llama.cpp',
          },
          {
            Item: 'Provider costs',
            'What the sources say': 'Billed by each cloud provider',
          },
        ],
        note: 'The first run steps are in the [getting started guide](https://docs.inference-gateway.com/getting-started/). No hardware minimum was found for the gateway itself.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**These features are described by the maintainers; none was tested.**',
        ],
        items: [
          'One OpenAI-compatible chat endpoint with streaming and tool calls.',
          'Optional MCP tools and an agent-to-agent relay.',
          'Optional guardrails with policy rules and secret or personal-data detection.',
          'Optional Prometheus metrics and OpenTelemetry traces.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The gateway is self-hosted, but each request goes to the provider you choose.** With a cloud model, your prompts leave your network; with your own Ollama or llama.cpp server they can stay inside it.',
          'The README states zero data collection, and the configuration reference shows telemetry off by default. Turning on tracing or metrics sends data to endpoints you configure.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maintainers\' statements. PromptQuorum has not audited the code or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who want one API** for cloud and local models.',
          '**Operators who can set up login and network limits** before sharing it.',
          '**Anyone needing automatic failover** should check another router.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Performance.** The high-performance wording is the maintainers\' own; we did not measure it.',
          '**Operator.** No company register entry, imprint or privacy page was found on the documentation site.',
          '**Kubernetes operator.** We did not read its documentation in detail.',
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
            App: '[LiteLLM](/power-local-llm/litellm-review)',
            Platforms: 'Mac, Win, Linux',
            'Price / license': 'Freemium / MIT core',
            'Key difference': 'Fallbacks and cost tracking',
          },
          {
            App: '[Plano](/power-local-llm/plano-review)',
            Platforms: 'Linux, container',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'Agent routing and tracing',
          },
          {
            App: '[ClawRouter](/power-local-llm/clawrouter-review)',
            Platforms: 'Mac, Win, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Picks a model per request',
          },
        ],
        note: 'Licence and price details are in each linked review.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does it run models itself?',
            a: 'Chat is forwarded to providers or your own servers. A few audio and video features can use built-in local engines that download files.',
          },
          {
            q: 'Does it work with Ollama?',
            a: 'Yes. Ollama is a listed provider; set OLLAMA_API_URL to your server.',
          },
          {
            q: 'Is it free?',
            a: 'The code is Apache-2.0 and no paid tier was found. Cloud providers bill their own usage.',
          },
          {
            q: 'Can I require a login?',
            a: 'Yes, with AUTH_ENABLED and an OpenID Connect issuer and client ID.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inference Gateway is an actively released, Apache-2.0 option for putting cloud and local models behind one API, with a broad set of opt-in controls. The catch is that those controls are off until you set them, and its routing does not yet fail over. It suits a developer who configures login and network access first; it is a poor choice to expose as it comes.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Repository and README](https://github.com/inference-gateway/inference-gateway) and [releases](https://github.com/inference-gateway/inference-gateway/releases), read 25 December 2026.',
          '[Configuration reference](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) and [container build file](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), read 25 December 2026.',
          '[Getting started](https://docs.inference-gateway.com/getting-started/), [model routing](https://docs.inference-gateway.com/model-routing/) and [authentication](https://docs.inference-gateway.com/authentication/) docs, read 25 December 2026.',
          '[Docker port publishing documentation](https://docs.docker.com/engine/network/port-publishing/), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM Review](/power-local-llm/litellm-review): an LLM gateway with fallbacks.',
          '[Plano Review](/power-local-llm/plano-review): proxy for agent apps.',
          '[ClawRouter Review](/power-local-llm/clawrouter-review): routing by request.',
          '[Local LLM Software Directory](/directory): all local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Inference Gateway Review: One API for Many AI Providers',
      description: 'Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API, with local and cloud models side by side.',
      url: 'https://www.promptquorum.com/power-local-llm/inference-gateway-review',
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
        audienceType: 'Developers and operators running an LLM gateway',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Inference Gateway',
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
          name: 'llama.cpp',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/inference-gateway-review',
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
          name: 'Inference Gateway Review',
          item: 'https://www.promptquorum.com/power-local-llm/inference-gateway-review',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway im Check: Eine API für viele KI-Anbieter',
    seoTitle: 'Inference Gateway im Check: Eine API für viele KI-Anbieter',
    intro: '[Inference Gateway](https://docs.inference-gateway.com) ist ein quelloffener Proxy, der Cloud-Modell-APIs und lokale Server wie Ollama und llama.cpp hinter eine OpenAI-kompatible Adresse stellt. Sie betreiben ihn selbst; bei Chats laufen die Modelle dort, wohin Sie ihn zeigen lassen. Grundlage sind Repository, Konfigurationsreferenz und Dokumentation, gelesen am 25. Dezember 2026; PromptQuorum hat das Gateway weder installiert noch getestet.',
    metaDescription: 'Inference Gateway ist ein freies Apache-2.0-Gateway, das viele Modellanbieter hinter einer OpenAI-kompatiblen API bündelt, lokal und in der Cloud.',
    twitterDescription: 'Inference Gateway ist ein freies Apache-2.0-Gateway, das viele Modellanbieter hinter einer OpenAI-kompatiblen API bündelt, lokal und in der Cloud.',
    audience: 'Entwickler und Betreiber, die eine API für mehrere Modellanbieter samt lokalen Servern wollen und die Voreinstellungen kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inference Gateway Test',
    targetKeywords: [
      'Inference Gateway Test',
      'OpenAI-kompatibles Gateway',
      'selbst gehostetes LLM-Gateway',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'LLM Proxy llama.cpp',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gateway ist ein kostenloses Gateway unter Apache-2.0, das viele Modellanbieter hinter eine OpenAI-kompatible API stellt.** **Laut Konfigurationsreferenz ist die Anmeldung standardmäßig aus; klären Sie vor dem Eintragen von API-Schlüsseln, wer den Port erreicht.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Inference Gateway von Haus aus geschützt?',
        answer: 'Standardmäßig wird keine Anmeldung verlangt. Das Programm lauscht auf 127.0.0.1, das Container-Image setzt 0.0.0.0, und laut Docker ist ein veröffentlichter Port von außen erreichbar, wenn er nicht an 127.0.0.1 gebunden ist.',
        bullets: [
          'Anmeldung nur auf Wunsch über einen OpenID-Connect-Anbieter.',
          'Leitet an eigene Ollama- und llama.cpp-Server weiter.',
          'Modell-Pools nur reihum; Ausweichlogik ist für später angekündigt.',
          'Release 0.71.3 vom 7. Dezember 2026.',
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
        label: 'Was ist Inference Gateway?',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: 'Vor dem Betrieb',
        anchor: 'before-you-install',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen und Preis',
        anchor: 'requirements',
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
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Inference Gateway gibt Ihren Programmen eine API-Adresse und leitet jede Anfrage an den genannten Anbieter weiter.',
          },
          {
            type: 'plain-terms',
            text: 'Eine Vermittlungsstelle für Modell-APIs: Apps sprechen mit ihr, sie mit dem Cloud-Dienst oder lokalen Server dahinter.',
          },
        ],
        items: [
          'Pflege: Release 0.71.3 vom 7. Dezember 2026; keine Warnung vor veralteten Projekten.',
          'Preis und Lizenz: kostenlos unter Apache-2.0; Nutzung rechnet jeder Anbieter ab.',
          'Lokale Modelle: Ollama und llama.cpp werden unterstützt, die Adressen setzen Sie selbst.',
          'Voreinstellung: Anmeldung, Telemetrie, Routing, Schutzregeln und MCP sind aus.',
          'Installation als Container, Release-Programm oder per Kubernetes-Operator.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage: Repository, Konfigurationsreferenz und Dokumentation. PromptQuorum hat das Gateway nicht ausgeführt; Tempo und Zuverlässigkeit sind nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'Was ist Inference Gateway?',
        content: [
          '**Inference Gateway ist ein in Go geschriebener Proxy, der viele Modellanbieter über eine OpenAI-kompatible API anbietet.** Die Anfrage nennt Anbieter und Modell, etwa als Präfix im Modellnamen, und das Gateway leitet sie weiter.',
          'Genannt werden unter anderem OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama und llama.cpp. Der Quellcode liegt auf [GitHub](https://github.com/inference-gateway/inference-gateway).',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor dem Betrieb',
        content: '**Lesen Sie die [Konfigurationsreferenz](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); mehrere Schutzfunktionen müssen Sie einschalten.**',
        items: [
          'Anmeldung: AUTH_ENABLED steht auf false. Zum Einschalten braucht es einen [OpenID-Connect-Anbieter](https://docs.inference-gateway.com/authentication/).',
          'Netzwerk: Das [Container-Image](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) setzt SERVER_HOST=0.0.0.0, und [laut Docker](https://docs.docker.com/engine/network/port-publishing/) sind veröffentlichte Ports von außen erreichbar, wenn sie nicht an 127.0.0.1 gebunden sind.',
          'Lokale Server: Die voreingestellte Ollama-Adresse ist http://ollama:8080/v1, ein Containername; setzen Sie OLLAMA_API_URL auf Ihren Server.',
          'Routing: [Modell-Pools](https://docs.inference-gateway.com/model-routing/) arbeiten reihum; Wiederholungen, Ausweichziele und Circuit Breaker sind für später angekündigt.',
          'Version: Das [Änderungsprotokoll zu 0.71.3](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) nennt Korrekturen zur Modellrichtlinie am Roh-Proxy; nutzen Sie diese oder eine neuere.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Inference Gateway ist auf [docs.inference-gateway.com](https://docs.inference-gateway.com) dokumentiert und auf [GitHub](https://github.com/inference-gateway/inference-gateway/releases) veröffentlicht.**',
        ],
        columns: [
          'Plattform',
          'Bezug',
        ],
        rows: [
          {
            Plattform: 'Docker',
            Bezug: 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            Plattform: 'Linux / macOS',
            Bezug: '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            Plattform: 'Windows',
            Bezug: '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            Plattform: 'Kubernetes',
            Bezug: '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            Plattform: 'Website',
            Bezug: '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            Plattform: 'Quellcode',
            Bezug: '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: 'Die offizielle Schnellstartzeile öffnet Port 8080 auf allen Adressen. Nur für den eigenen Rechner ergänzen Sie 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. Das Installationsskript prüft die Signatur nur, wenn cosign installiert ist.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen und Preis',
        content: [
          '**Sie brauchen einen Rechner für das Gateway und mindestens einen Anbieter oder lokalen Modellserver.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Systeme',
            'Laut Quellen': 'Linux, macOS, Windows, Container',
          },
          {
            Punkt: 'Preis',
            'Laut Quellen': 'Kostenlos; kein Bezahltarif gefunden',
          },
          {
            Punkt: 'Standardport',
            'Laut Quellen': '8080',
          },
          {
            Punkt: 'Lokale Modelle',
            'Laut Quellen': 'Über Ihr Ollama oder llama.cpp',
          },
          {
            Punkt: 'Anbieterkosten',
            'Laut Quellen': 'Je Cloud-Anbieter abgerechnet',
          },
        ],
        note: 'Die ersten Schritte stehen in der [Einstiegsanleitung](https://docs.inference-gateway.com/getting-started/). Eine Mindesthardware für das Gateway selbst fanden wir nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Funktionen beschreiben die Maintainer; keine wurde getestet.**',
        ],
        items: [
          'Ein OpenAI-kompatibler Chat-Endpunkt mit Streaming und Tool-Aufrufen.',
          'Optional MCP-Werkzeuge und eine Agent-zu-Agent-Weiterleitung.',
          'Optional Schutzregeln samt Erkennung von Geheimnissen und personenbezogenen Daten.',
          'Optional Prometheus-Metriken und OpenTelemetry-Traces.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Das Gateway läuft bei Ihnen, jede Anfrage geht aber an den gewählten Anbieter.** Bei Cloud-Modellen verlassen Prompts Ihr Netz; mit eigenem Ollama oder llama.cpp können sie darin bleiben.',
          'Die README nennt keine Datensammlung, und die Referenz zeigt Telemetrie standardmäßig aus. Aktivierte Traces oder Metriken gehen an von Ihnen gesetzte Ziele.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben der Maintainer. PromptQuorum hat weder Code noch Netzwerkverkehr geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler, die eine API** für Cloud- und lokale Modelle wollen.',
          '**Betreiber, die Anmeldung und Netzgrenzen** vor dem Teilen einrichten.',
          '**Wer automatisches Ausweichen braucht**, sollte einen anderen Router prüfen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Leistung.** Die Angabe hoher Leistung stammt von den Maintainern; wir haben nicht gemessen.',
          '**Betreiber.** Weder Registereintrag noch Impressum oder Datenschutzseite auf der Doku-Seite gefunden.',
          '**Kubernetes-Operator.** Seine Dokumentation haben wir nicht im Detail gelesen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Plattformen: 'Mac, Win, Linux',
            'Preis / Lizenz': 'Freemium / MIT-Kern',
            Unterschied: 'Ausweichziele und Kosten',
          },
          {
            App: '[Plano](/de/power-local-llm/plano-review)',
            Plattformen: 'Linux, Container',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            Unterschied: 'Agenten-Routing, Tracing',
          },
          {
            App: '[ClawRouter](/de/power-local-llm/clawrouter-review)',
            Plattformen: 'Mac, Win, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Unterschied: 'Wählt je Anfrage ein Modell',
          },
        ],
        note: 'Einzelheiten zu Lizenz und Preis stehen im jeweiligen Test.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Führt es selbst Modelle aus?',
            a: 'Chats gehen an Anbieter oder eigene Server. Einige Audio- und Videofunktionen können eingebaute lokale Engines nutzen, die Dateien herunterladen.',
          },
          {
            q: 'Geht es mit Ollama?',
            a: 'Ja. Ollama ist als Anbieter gelistet; setzen Sie OLLAMA_API_URL auf Ihren Server.',
          },
          {
            q: 'Ist es kostenlos?',
            a: 'Der Code steht unter Apache-2.0, ein Bezahltarif wurde nicht gefunden. Cloud-Anbieter rechnen selbst ab.',
          },
          {
            q: 'Kann ich eine Anmeldung verlangen?',
            a: 'Ja, mit AUTH_ENABLED sowie Aussteller und Client-ID eines OpenID-Connect-Anbieters.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Inference Gateway ist eine aktiv veröffentlichte Option unter Apache-2.0, um Cloud- und lokale Modelle hinter eine API zu stellen, mit vielen zuschaltbaren Kontrollen. Der Haken: Sie sind aus, bis Sie sie setzen, und das Routing weicht noch nicht aus. Geeignet für Entwickler, die zuerst Anmeldung und Netzzugang regeln; unverändert offen ins Netz gehört es nicht.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repository und README](https://github.com/inference-gateway/inference-gateway) sowie [Releases](https://github.com/inference-gateway/inference-gateway/releases), gelesen am 25. Dezember 2026.',
          '[Konfigurationsreferenz](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) und [Container-Build-Datei](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), gelesen am 25. Dezember 2026.',
          'Doku zu [Einstieg](https://docs.inference-gateway.com/getting-started/), [Routing](https://docs.inference-gateway.com/model-routing/) und [Anmeldung](https://docs.inference-gateway.com/authentication/), gelesen am 25. Dezember 2026.',
          '[Docker-Dokumentation zu Ports](https://docs.docker.com/engine/network/port-publishing/), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LiteLLM im Test](/de/power-local-llm/litellm-review): LLM-Gateway mit Ausweichzielen.',
          '[Plano im Test](/de/power-local-llm/plano-review): Proxy für Agenten-Apps.',
          '[ClawRouter im Test](/de/power-local-llm/clawrouter-review): Routing je Anfrage.',
          '[Verzeichnis lokaler KI-Software](/de/directory): alle lokalen KI-Werkzeuge.',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway : une API pour de nombreux fournisseurs',
    seoTitle: 'Inference Gateway : une API pour de nombreux fournisseurs',
    intro: '[Inference Gateway](https://docs.inference-gateway.com) est un proxy open source qui place des API de modèles cloud et des serveurs locaux comme Ollama et llama.cpp derrière une adresse compatible OpenAI. Vous l’hébergez ; pour le chat, les modèles tournent là où vous le dirigez. Cet avis repose sur le dépôt, la référence de configuration et la documentation, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé la passerelle.',
    metaDescription: 'Inference Gateway est une passerelle gratuite Apache-2.0 qui place de nombreux fournisseurs de modèles derrière une API compatible OpenAI, local et cloud.',
    twitterDescription: 'Inference Gateway est une passerelle gratuite Apache-2.0 qui place de nombreux fournisseurs de modèles derrière une API compatible OpenAI, local et cloud.',
    audience: 'Développeurs et exploitants voulant une seule API pour plusieurs fournisseurs, serveurs locaux compris, et devant connaître les réglages par défaut.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Inference Gateway',
    targetKeywords: [
      'avis Inference Gateway',
      'passerelle compatible OpenAI',
      'passerelle LLM auto-hébergée',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'proxy LLM llama.cpp',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gateway est une passerelle gratuite sous Apache-2.0 qui place de nombreux fournisseurs derrière une API compatible OpenAI.** **Selon la référence de configuration, l’authentification est désactivée par défaut : décidez qui atteint le port avant d’ajouter des clés.**',
    quickAnswerTop: {
      fr: {
        question: 'Inference Gateway est-il protégé par défaut ?',
        answer: 'Aucune connexion n’est exigée par défaut. Le binaire écoute sur 127.0.0.1, mais l’image de conteneur fixe 0.0.0.0, et Docker indique qu’un port publié est ouvert à l’extérieur s’il n’est pas lié à 127.0.0.1.',
        bullets: [
          'L’authentification s’active via un fournisseur OpenID Connect.',
          'Il relaie vers vos serveurs Ollama et llama.cpp.',
          'Les groupes de modèles tournent à tour de rôle ; la bascule est prévue plus tard.',
          'La version 0.71.3 date du 7 décembre 2026.',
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
        label: 'Qu’est-ce qu’Inference Gateway ?',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: 'Avant de le déployer',
        anchor: 'before-you-install',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration et prix',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et vie privée',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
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
            text: 'Inference Gateway donne à vos programmes une seule adresse d’API et transmet chaque requête au fournisseur indiqué.',
          },
          {
            type: 'plain-terms',
            text: 'Un standard téléphonique pour API de modèles : les applications lui parlent, il parle au service cloud ou au serveur local.',
          },
        ],
        items: [
          'Maintenance : version 0.71.3 du 7 décembre 2026 ; aucun avertissement d’abandon.',
          'Prix et licence : gratuit sous Apache-2.0 ; chaque fournisseur facture son usage.',
          'Modèles locaux : Ollama et llama.cpp pris en charge, adresses à régler vous-même.',
          'Par défaut : authentification, télémétrie, routage, garde-fous et MCP sont désactivés.',
          'Installation en conteneur, en binaire ou via un opérateur Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sources : dépôt, référence de configuration et documentation. PromptQuorum n’a pas exécuté la passerelle ; vitesse et fiabilité ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'Qu’est-ce qu’Inference Gateway ?',
        content: [
          '**Inference Gateway est un proxy écrit en Go qui expose une API compatible OpenAI pour de nombreux fournisseurs.** La requête nomme le fournisseur et le modèle, par exemple en préfixe du nom, et la passerelle la transmet.',
          'Sont cités notamment OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama et llama.cpp. Le code est sur [GitHub](https://github.com/inference-gateway/inference-gateway).',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant de le déployer',
        content: '**Lisez la [référence de configuration](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) : plusieurs protections sont à activer.**',
        items: [
          'Connexion : AUTH_ENABLED vaut false. L’activer demande un [fournisseur OpenID Connect](https://docs.inference-gateway.com/authentication/).',
          'Réseau : l’[image de conteneur](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) fixe SERVER_HOST=0.0.0.0, et [selon Docker](https://docs.docker.com/engine/network/port-publishing/) les ports publiés sont joignables de l’extérieur s’ils ne sont pas liés à 127.0.0.1.',
          'Serveurs locaux : l’adresse Ollama par défaut est http://ollama:8080/v1, un nom de conteneur ; réglez OLLAMA_API_URL sur votre serveur.',
          'Routage : les [groupes de modèles](https://docs.inference-gateway.com/model-routing/) tournent à tour de rôle ; nouvelles tentatives, bascule et coupe-circuit sont prévus plus tard.',
          'Version : le [journal de la 0.71.3](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) cite des correctifs de la politique de modèles sur le proxy brut ; utilisez-la ou une plus récente.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Inference Gateway est documenté sur [docs.inference-gateway.com](https://docs.inference-gateway.com) et publié sur [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**',
        ],
        columns: [
          'Plateforme',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Plateforme: 'Docker',
            'Comment l’obtenir': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            Plateforme: 'Linux / macOS',
            'Comment l’obtenir': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            Plateforme: 'Windows',
            'Comment l’obtenir': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            Plateforme: 'Kubernetes',
            'Comment l’obtenir': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            Plateforme: 'Site officiel',
            'Comment l’obtenir': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            Plateforme: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: 'Le démarrage rapide officiel publie le port 8080 sur toutes les adresses. Pour le garder sur votre machine, ajoutez 127.0.0.1 : docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. Le script d’installation ne vérifie la signature que si cosign est installé.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration et prix',
        content: [
          '**Il faut une machine pour la passerelle et au moins un fournisseur ou serveur de modèles local.**',
        ],
        columns: [
          'Élément',
          'D’après les sources',
        ],
        rows: [
          {
            'Élément': 'Systèmes',
            'D’après les sources': 'Linux, macOS, Windows, conteneurs',
          },
          {
            'Élément': 'Prix',
            'D’après les sources': 'Gratuit ; aucune offre payante trouvée',
          },
          {
            'Élément': 'Port par défaut',
            'D’après les sources': '8080',
          },
          {
            'Élément': 'Modèles locaux',
            'D’après les sources': 'Via votre Ollama ou llama.cpp',
          },
          {
            'Élément': 'Coûts fournisseurs',
            'D’après les sources': 'Facturés par chaque service cloud',
          },
        ],
        note: 'Les premiers pas sont dans le [guide de démarrage](https://docs.inference-gateway.com/getting-started/). Aucun minimum matériel trouvé pour la passerelle elle-même.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Fonctions décrites par les mainteneurs ; aucune n’a été testée.**',
        ],
        items: [
          'Un point d’accès de chat compatible OpenAI avec streaming et appels d’outils.',
          'Outils MCP et relais agent à agent, en option.',
          'Garde-fous en option, avec détection de secrets et de données personnelles.',
          'Métriques Prometheus et traces OpenTelemetry en option.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et vie privée',
        content: [
          '**La passerelle est chez vous, mais chaque requête part chez le fournisseur choisi.** Avec un modèle cloud, les prompts quittent votre réseau ; avec votre Ollama ou llama.cpp, ils peuvent y rester.',
          'Le README affirme ne collecter aucune donnée et la référence montre la télémétrie désactivée par défaut. Traces et métriques activées partent vers vos destinations.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations des mainteneurs. PromptQuorum n’a ni audité le code ni observé le trafic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Développeurs voulant une seule API** pour modèles cloud et locaux.',
          '**Exploitants capables de régler connexion et réseau** avant de partager.',
          '**Ceux qui veulent une bascule automatique** devraient voir un autre routeur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Performances.** La mention de haute performance vient des mainteneurs ; nous n’avons rien mesuré.',
          '**Exploitant.** Ni registre, ni mentions légales, ni page de confidentialité sur le site de documentation.',
          '**Opérateur Kubernetes.** Sa documentation n’a pas été lue en détail.',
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
          'Différence',
        ],
        rows: [
          {
            Application: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            Plateformes: 'Mac, Win, Linux',
            'Prix / licence': 'Freemium / cœur MIT',
            Différence: 'Bascule et suivi des coûts',
          },
          {
            Application: '[Plano](/fr/power-local-llm/plano-review)',
            Plateformes: 'Linux, conteneur',
            'Prix / licence': 'Freemium / Apache-2.0',
            Différence: 'Routage d’agents, traces',
          },
          {
            Application: '[ClawRouter](/fr/power-local-llm/clawrouter-review)',
            Plateformes: 'Mac, Win, Linux',
            'Prix / licence': 'Freemium / MIT',
            Différence: 'Choisit un modèle par requête',
          },
        ],
        note: 'Détails de licence et de prix dans chaque avis lié.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Exécute-t-il lui-même des modèles ?',
            a: 'Le chat est transmis aux fournisseurs ou à vos serveurs. Quelques fonctions audio et vidéo peuvent utiliser des moteurs locaux intégrés qui téléchargent des fichiers.',
          },
          {
            q: 'Fonctionne-t-il avec Ollama ?',
            a: 'Oui. Ollama est listé ; réglez OLLAMA_API_URL sur votre serveur.',
          },
          {
            q: 'Est-il gratuit ?',
            a: 'Le code est sous Apache-2.0 et aucune offre payante n’a été trouvée. Les services cloud facturent leur usage.',
          },
          {
            q: 'Peut-on exiger une connexion ?',
            a: 'Oui, avec AUTH_ENABLED, un émetteur OpenID Connect et un identifiant client.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Inference Gateway est une option sous Apache-2.0, publiée activement, pour réunir modèles cloud et locaux derrière une API, avec de nombreux contrôles optionnels. Le revers : ils restent désactivés tant que vous ne les réglez pas, et le routage ne bascule pas encore. Il convient à qui configure d’abord connexion et réseau ; ne l’exposez pas tel quel.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README](https://github.com/inference-gateway/inference-gateway) et [versions](https://github.com/inference-gateway/inference-gateway/releases), lus le 25 décembre 2026.',
          '[Référence de configuration](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) et [fichier de build du conteneur](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), lus le 25 décembre 2026.',
          'Docs [démarrage](https://docs.inference-gateway.com/getting-started/), [routage](https://docs.inference-gateway.com/model-routing/) et [authentification](https://docs.inference-gateway.com/authentication/), lus le 25 décembre 2026.',
          '[Documentation Docker sur les ports](https://docs.docker.com/engine/network/port-publishing/), lue le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis LiteLLM](/fr/power-local-llm/litellm-review) : passerelle LLM avec bascule.',
          '[Avis Plano](/fr/power-local-llm/plano-review) : proxy pour applications à agents.',
          '[Avis ClawRouter](/fr/power-local-llm/clawrouter-review) : routage par requête.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : tous les outils d’IA locale.',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway: una API para muchos proveedores de IA',
    seoTitle: 'Inference Gateway: una API para muchos proveedores de IA',
    intro: '[Inference Gateway](https://docs.inference-gateway.com) es un proxy de código abierto que pone API de modelos en la nube y servidores locales como Ollama y llama.cpp tras una dirección compatible con OpenAI. Lo alojas tú; en el chat, los modelos se ejecutan donde lo apuntes. El análisis se basa en el repositorio, la referencia de configuración y la documentación, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Inference Gateway es una pasarela gratuita Apache-2.0 que reúne muchos proveedores de modelos tras una API compatible con OpenAI, en local y en la nube.',
    twitterDescription: 'Inference Gateway es una pasarela gratuita Apache-2.0 que reúne muchos proveedores de modelos tras una API compatible con OpenAI, en local y en la nube.',
    audience: 'Desarrolladores y operadores que quieren una sola API para varios proveedores, incluidos servidores locales, y deben conocer los valores por defecto.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inference Gateway análisis',
    targetKeywords: [
      'Inference Gateway análisis',
      'pasarela compatible con OpenAI',
      'pasarela LLM autoalojada',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'proxy LLM llama.cpp',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gateway es una pasarela gratuita con licencia Apache-2.0 que reúne muchos proveedores tras una API compatible con OpenAI.** **Según la referencia de configuración, la autenticación está desactivada por defecto: decide quién llega al puerto antes de añadir claves.**',
    quickAnswerTop: {
      es: {
        question: '¿Inference Gateway viene protegido por defecto?',
        answer: 'Por defecto no pide inicio de sesión. El binario escucha en 127.0.0.1, pero la imagen del contenedor fija 0.0.0.0, y Docker indica que un puerto publicado queda abierto al exterior si no se liga a 127.0.0.1.',
        bullets: [
          'La autenticación se activa con un proveedor OpenID Connect.',
          'Reenvía a tus servidores Ollama y llama.cpp.',
          'Los grupos de modelos rotan por turnos; la conmutación por fallo queda para después.',
          'La versión 0.71.3 es del 7 de diciembre de 2026.',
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
        label: '¿Qué es Inference Gateway?',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: 'Antes de desplegarlo',
        anchor: 'before-you-install',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos y precio',
        anchor: 'requirements',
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
            text: 'Inference Gateway da a tus programas una dirección de API y reenvía cada petición al proveedor que indiques.',
          },
          {
            type: 'plain-terms',
            text: 'Una centralita de API de modelos: las apps le hablan y ella habla con el servicio en la nube o el servidor local.',
          },
        ],
        items: [
          'Mantenimiento: versión 0.71.3 del 7 de diciembre de 2026; sin aviso de proyecto abandonado.',
          'Precio y licencia: gratis con Apache-2.0; cada proveedor cobra su uso.',
          'Modelos locales: admite Ollama y llama.cpp, pero tú fijas sus direcciones.',
          'Por defecto: autenticación, telemetría, enrutado, protecciones y MCP desactivados.',
          'Se instala como contenedor, binario o con un operador de Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio, la referencia de configuración y la documentación. PromptQuorum no lo ha ejecutado; no se evalúan velocidad ni fiabilidad.',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: '¿Qué es Inference Gateway?',
        content: [
          '**Inference Gateway es un proxy escrito en Go que ofrece una API compatible con OpenAI para muchos proveedores.** La petición nombra proveedor y modelo, por ejemplo como prefijo del nombre, y la pasarela la reenvía.',
          'Cita, entre otros, OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama y llama.cpp. El código está en [GitHub](https://github.com/inference-gateway/inference-gateway).',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de desplegarlo',
        content: '**Lee la [referencia de configuración](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); varias protecciones hay que activarlas.**',
        items: [
          'Inicio de sesión: AUTH_ENABLED es false. Activarlo requiere un [proveedor OpenID Connect](https://docs.inference-gateway.com/authentication/).',
          'Red: la [imagen del contenedor](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) fija SERVER_HOST=0.0.0.0 y, [según Docker](https://docs.docker.com/engine/network/port-publishing/), los puertos publicados son accesibles desde fuera si no se ligan a 127.0.0.1.',
          'Servidores locales: la dirección de Ollama por defecto es http://ollama:8080/v1, un nombre de contenedor; pon OLLAMA_API_URL a tu servidor.',
          'Enrutado: los [grupos de modelos](https://docs.inference-gateway.com/model-routing/) rotan por turnos; reintentos, conmutación y cortacircuitos figuran como fases futuras.',
          'Versión: el [registro de 0.71.3](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) cita correcciones de la política de modelos en el proxy directo; usa esa o una posterior.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Inference Gateway se documenta en [docs.inference-gateway.com](https://docs.inference-gateway.com) y se publica en [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**',
        ],
        columns: [
          'Plataforma',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            Plataforma: 'Docker',
            'Cómo obtenerlo': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            Plataforma: 'Linux / macOS',
            'Cómo obtenerlo': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            Plataforma: 'Windows',
            'Cómo obtenerlo': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            Plataforma: 'Kubernetes',
            'Cómo obtenerlo': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            Plataforma: 'Sitio web',
            'Cómo obtenerlo': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            Plataforma: 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: 'El inicio rápido oficial publica el puerto 8080 en todas las direcciones. Para dejarlo solo en tu equipo, añade 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. El script de instalación solo verifica la firma si cosign está instalado.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos y precio',
        content: [
          '**Necesitas un equipo para la pasarela y al menos un proveedor o servidor de modelos local.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistemas',
            'Según las fuentes': 'Linux, macOS, Windows, contenedores',
          },
          {
            Elemento: 'Precio',
            'Según las fuentes': 'Gratis; no hallamos plan de pago',
          },
          {
            Elemento: 'Puerto por defecto',
            'Según las fuentes': '8080',
          },
          {
            Elemento: 'Modelos locales',
            'Según las fuentes': 'Con tu Ollama o llama.cpp',
          },
          {
            Elemento: 'Costes de proveedor',
            'Según las fuentes': 'Los cobra cada servicio en la nube',
          },
        ],
        note: 'Los primeros pasos están en la [guía de inicio](https://docs.inference-gateway.com/getting-started/). No hallamos un mínimo de hardware para la pasarela.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Funciones descritas por los responsables; ninguna se probó.**',
        ],
        items: [
          'Un punto de chat compatible con OpenAI con streaming y llamadas a herramientas.',
          'Herramientas MCP y relevo entre agentes, opcionales.',
          'Protecciones opcionales con detección de secretos y datos personales.',
          'Métricas Prometheus y trazas OpenTelemetry opcionales.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La pasarela es tuya, pero cada petición va al proveedor elegido.** Con un modelo en la nube, los prompts salen de tu red; con tu Ollama o llama.cpp pueden quedarse dentro.',
          'El README afirma que no recoge datos y la referencia muestra la telemetría desactivada. Las trazas o métricas activadas van a los destinos que fijes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones de los responsables. PromptQuorum no ha auditado el código ni el tráfico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que quieren una sola API** para modelos en la nube y locales.',
          '**Operadores que configuren login y red** antes de compartirlo.',
          '**Quien necesite conmutación automática** debería mirar otro enrutador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Rendimiento.** El alto rendimiento lo afirman los responsables; no lo medimos.',
          '**Operador.** Sin registro mercantil, aviso legal ni página de privacidad en la web de documentación.',
          '**Operador de Kubernetes.** No leímos su documentación en detalle.',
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
          'Diferencia',
        ],
        rows: [
          {
            App: '[LiteLLM](/es/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Win, Linux',
            'Precio / licencia': 'Freemium / núcleo MIT',
            Diferencia: 'Conmutación y costes',
          },
          {
            App: '[Plano](/es/power-local-llm/plano-review)',
            Plataformas: 'Linux, contenedor',
            'Precio / licencia': 'Freemium / Apache-2.0',
            Diferencia: 'Enrutado de agentes y trazas',
          },
          {
            App: '[ClawRouter](/es/power-local-llm/clawrouter-review)',
            Plataformas: 'Mac, Win, Linux',
            'Precio / licencia': 'Freemium / MIT',
            Diferencia: 'Elige modelo por petición',
          },
        ],
        note: 'Los detalles de licencia y precio están en cada análisis.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Ejecuta modelos por sí mismo?',
            a: 'El chat se reenvía a proveedores o a tus servidores. Algunas funciones de audio y vídeo pueden usar motores locales integrados que descargan archivos.',
          },
          {
            q: '¿Funciona con Ollama?',
            a: 'Sí. Ollama figura como proveedor; pon OLLAMA_API_URL a tu servidor.',
          },
          {
            q: '¿Es gratis?',
            a: 'El código es Apache-2.0 y no hallamos plan de pago. La nube cobra su propio uso.',
          },
          {
            q: '¿Puedo exigir inicio de sesión?',
            a: 'Sí, con AUTH_ENABLED, un emisor OpenID Connect y un ID de cliente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Inference Gateway es una opción Apache-2.0 con versiones activas para reunir modelos en la nube y locales tras una API, con muchos controles opcionales. La pega: están apagados hasta que los configures, y el enrutado aún no conmuta ante fallos. Sirve a quien configure antes login y red; no lo expongas tal como viene.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README](https://github.com/inference-gateway/inference-gateway) y [versiones](https://github.com/inference-gateway/inference-gateway/releases), leídos el 25 de diciembre de 2026.',
          '[Referencia de configuración](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) y [archivo de construcción del contenedor](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), leídos el 25 de diciembre de 2026.',
          'Docs de [inicio](https://docs.inference-gateway.com/getting-started/), [enrutado](https://docs.inference-gateway.com/model-routing/) y [autenticación](https://docs.inference-gateway.com/authentication/), leídos el 25 de diciembre de 2026.',
          '[Documentación de Docker sobre puertos](https://docs.docker.com/engine/network/port-publishing/), leída el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LiteLLM](/es/power-local-llm/litellm-review): pasarela LLM con conmutación.',
          '[Análisis de Plano](/es/power-local-llm/plano-review): proxy para apps con agentes.',
          '[Análisis de ClawRouter](/es/power-local-llm/clawrouter-review): enrutado por petición.',
          '[Directorio de software de IA local](/es/directory): todas las herramientas de IA local.',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway: uma API para vários provedores de IA',
    seoTitle: 'Inference Gateway: uma API para vários provedores de IA',
    intro: 'O [Inference Gateway](https://docs.inference-gateway.com) é um proxy de código aberto que coloca APIs de modelos na nuvem e servidores locais como Ollama e llama.cpp atrás de um endereço compatível com OpenAI. Você mesmo o hospeda; no chat, os modelos rodam onde você apontar. A análise usa o repositório, a referência de configuração e a documentação, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'Inference Gateway é um gateway gratuito Apache-2.0 que reúne vários provedores de modelos atrás de uma API compatível com OpenAI, local e na nuvem.',
    twitterDescription: 'Inference Gateway é um gateway gratuito Apache-2.0 que reúne vários provedores de modelos atrás de uma API compatível com OpenAI, local e na nuvem.',
    audience: 'Desenvolvedores e operadores que querem uma só API para vários provedores, inclusive servidores locais, e precisam conhecer os padrões.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inference Gateway análise',
    targetKeywords: [
      'Inference Gateway análise',
      'gateway compatível com OpenAI',
      'gateway LLM auto-hospedado',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'proxy LLM llama.cpp',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**O Inference Gateway é um gateway gratuito sob Apache-2.0 que junta muitos provedores atrás de uma API compatível com OpenAI.** **Segundo a referência de configuração, a autenticação vem desligada: decida quem alcança a porta antes de adicionar chaves.**',
    quickAnswerTop: {
      pt: {
        question: 'O Inference Gateway vem protegido por padrão?',
        answer: 'Por padrão não exige login. O binário escuta em 127.0.0.1, mas a imagem do contêiner define 0.0.0.0, e o Docker informa que uma porta publicada fica aberta ao exterior se não for presa a 127.0.0.1.',
        bullets: [
          'A autenticação é ativada com um provedor OpenID Connect.',
          'Encaminha para seus servidores Ollama e llama.cpp.',
          'Os grupos de modelos alternam em rodízio; o failover fica para depois.',
          'A versão 0.71.3 é de 7 de dezembro de 2026.',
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
        label: 'O que é o Inference Gateway?',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: 'Antes de implantar',
        anchor: 'before-you-install',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos e preço',
        anchor: 'requirements',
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
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Inference Gateway dá aos seus programas um endereço de API e repassa cada pedido ao provedor indicado.',
          },
          {
            type: 'plain-terms',
            text: 'Uma central de APIs de modelos: os apps falam com ela, e ela fala com o serviço na nuvem ou o servidor local.',
          },
        ],
        items: [
          'Manutenção: versão 0.71.3 de 7 de dezembro de 2026; sem alerta de projeto parado.',
          'Preço e licença: grátis sob Apache-2.0; cada provedor cobra o próprio uso.',
          'Modelos locais: Ollama e llama.cpp são suportados, mas você define os endereços.',
          'Padrão: autenticação, telemetria, roteamento, proteções e MCP desligados.',
          'Instala como contêiner, binário ou por um operador Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório, na referência de configuração e na documentação. O PromptQuorum não o executou; velocidade e confiabilidade não foram avaliadas.',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'O que é o Inference Gateway?',
        content: [
          '**O Inference Gateway é um proxy escrito em Go que oferece uma API compatível com OpenAI para muitos provedores.** O pedido nomeia provedor e modelo, por exemplo como prefixo do nome, e o gateway o repassa.',
          'São citados OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama, llama.cpp e outros. O código está no [GitHub](https://github.com/inference-gateway/inference-gateway).',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de implantar',
        content: '**Leia a [referência de configuração](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); várias proteções precisam ser ligadas.**',
        items: [
          'Login: AUTH_ENABLED é false. Ligar exige um [provedor OpenID Connect](https://docs.inference-gateway.com/authentication/).',
          'Rede: a [imagem do contêiner](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) define SERVER_HOST=0.0.0.0 e, [segundo o Docker](https://docs.docker.com/engine/network/port-publishing/), portas publicadas são acessíveis de fora se não forem presas a 127.0.0.1.',
          'Servidores locais: o endereço padrão do Ollama é http://ollama:8080/v1, um nome de contêiner; ajuste OLLAMA_API_URL para o seu servidor.',
          'Roteamento: os [grupos de modelos](https://docs.inference-gateway.com/model-routing/) alternam em rodízio; novas tentativas, failover e disjuntor constam como fases futuras.',
          'Versão: o [registro da 0.71.3](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) cita correções da política de modelos no proxy direto; use essa ou mais nova.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Inference Gateway é documentado em [docs.inference-gateway.com](https://docs.inference-gateway.com) e publicado no [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**',
        ],
        columns: [
          'Plataforma',
          'Como obter',
        ],
        rows: [
          {
            Plataforma: 'Docker',
            'Como obter': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            Plataforma: 'Linux / macOS',
            'Como obter': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            Plataforma: 'Windows',
            'Como obter': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            Plataforma: 'Kubernetes',
            'Como obter': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            Plataforma: 'Site oficial',
            'Como obter': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            Plataforma: 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: 'O início rápido oficial publica a porta 8080 em todos os endereços. Para deixar só no seu computador, acrescente 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. O script de instalação só verifica a assinatura se o cosign estiver instalado.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos e preço',
        content: [
          '**Você precisa de uma máquina para o gateway e de ao menos um provedor ou servidor de modelos local.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Sistemas',
            'Segundo as fontes': 'Linux, macOS, Windows, contêineres',
          },
          {
            Item: 'Preço',
            'Segundo as fontes': 'Grátis; nenhum plano pago encontrado',
          },
          {
            Item: 'Porta padrão',
            'Segundo as fontes': '8080',
          },
          {
            Item: 'Modelos locais',
            'Segundo as fontes': 'Pelo seu Ollama ou llama.cpp',
          },
          {
            Item: 'Custos do provedor',
            'Segundo as fontes': 'Cobrados por cada serviço na nuvem',
          },
        ],
        note: 'Os primeiros passos estão no [guia inicial](https://docs.inference-gateway.com/getting-started/). Não encontramos hardware mínimo para o próprio gateway.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Recursos descritos pelos mantenedores; nenhum foi testado.**',
        ],
        items: [
          'Um endpoint de chat compatível com OpenAI, com streaming e chamadas de ferramentas.',
          'Ferramentas MCP e repasse entre agentes, opcionais.',
          'Proteções opcionais com detecção de segredos e dados pessoais.',
          'Métricas Prometheus e rastros OpenTelemetry opcionais.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O gateway fica com você, mas cada pedido vai ao provedor escolhido.** Com modelo na nuvem, os prompts saem da sua rede; com seu Ollama ou llama.cpp podem ficar nela.',
          'O README afirma não coletar dados e a referência mostra a telemetria desligada por padrão. Rastros ou métricas ligados vão para os destinos que você definir.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações dos mantenedores. O PromptQuorum não auditou o código nem o tráfego.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores que querem uma só API** para modelos na nuvem e locais.',
          '**Operadores que configurem login e rede** antes de compartilhar.',
          '**Quem precisa de failover automático** deve olhar outro roteador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Desempenho.** O alto desempenho é afirmação dos mantenedores; não medimos.',
          '**Operador.** Sem registro de empresa, página legal ou de privacidade no site de documentação.',
          '**Operador Kubernetes.** Não lemos a documentação dele em detalhe.',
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
          'Diferença',
        ],
        rows: [
          {
            App: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Win, Linux',
            'Preço / licença': 'Freemium / núcleo MIT',
            Diferença: 'Failover e custos',
          },
          {
            App: '[Plano](/pt/power-local-llm/plano-review)',
            Plataformas: 'Linux, contêiner',
            'Preço / licença': 'Freemium / Apache-2.0',
            Diferença: 'Roteamento de agentes e rastros',
          },
          {
            App: '[ClawRouter](/pt/power-local-llm/clawrouter-review)',
            Plataformas: 'Mac, Win, Linux',
            'Preço / licença': 'Freemium / MIT',
            Diferença: 'Escolhe modelo por pedido',
          },
        ],
        note: 'Detalhes de licença e preço estão em cada análise.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Ele roda modelos sozinho?',
            a: 'O chat é repassado a provedores ou aos seus servidores. Alguns recursos de áudio e vídeo podem usar motores locais embutidos que baixam arquivos.',
          },
          {
            q: 'Funciona com Ollama?',
            a: 'Sim. Ollama está listado; ajuste OLLAMA_API_URL para o seu servidor.',
          },
          {
            q: 'É grátis?',
            a: 'O código é Apache-2.0 e não achamos plano pago. A nuvem cobra o próprio uso.',
          },
          {
            q: 'Posso exigir login?',
            a: 'Sim, com AUTH_ENABLED, um emissor OpenID Connect e um ID de cliente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Inference Gateway é uma opção Apache-2.0 com lançamentos ativos para juntar modelos na nuvem e locais numa API, com muitos controles opcionais. O porém: ficam desligados até você configurar, e o roteamento ainda não faz failover. Serve a quem ajusta login e rede antes; não o exponha como vem.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README](https://github.com/inference-gateway/inference-gateway) e [versões](https://github.com/inference-gateway/inference-gateway/releases), lidos em 25 de dezembro de 2026.',
          '[Referência de configuração](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) e [arquivo de build do contêiner](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), lidos em 25 de dezembro de 2026.',
          'Docs de [início](https://docs.inference-gateway.com/getting-started/), [roteamento](https://docs.inference-gateway.com/model-routing/) e [autenticação](https://docs.inference-gateway.com/authentication/), lidos em 25 de dezembro de 2026.',
          '[Documentação do Docker sobre portas](https://docs.docker.com/engine/network/port-publishing/), lida em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do LiteLLM](/pt/power-local-llm/litellm-review): gateway LLM com failover.',
          '[Análise do Plano](/pt/power-local-llm/plano-review): proxy para apps com agentes.',
          '[Análise do ClawRouter](/pt/power-local-llm/clawrouter-review): roteamento por pedido.',
          '[Diretório de software de IA local](/pt/directory): todas as ferramentas de IA local.',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway：1つのAPIで複数のAI',
    seoTitle: 'Inference Gateway：1つのAPIで複数のAI',
    intro: '[Inference Gateway](https://docs.inference-gateway.com)は、クラウドのモデルAPIと、OllamaやllamaのローカルサーバーをOpenAI互換の1つの窓口にまとめるオープンソースのプロキシです。自分でホストし、チャットのモデルは接続先で動きます。本レビューはリポジトリ、設定リファレンス、ドキュメント（2026年12月25日確認）に基づきます。PromptQuorumは導入も検証もしていません。',
    metaDescription: 'Inference Gatewayは無料のApache-2.0ゲートウェイで、多数のモデル提供元をOpenAI互換の1つのAPIにまとめ、ローカルとクラウドのモデルを併用できます。',
    twitterDescription: 'Inference Gatewayは無料のApache-2.0ゲートウェイで、多数のモデル提供元をOpenAI互換の1つのAPIにまとめ、ローカルとクラウドのモデルを併用できます。',
    audience: 'ローカルサーバーを含む複数の提供元を1つのAPIにまとめたく、初期設定を知っておきたい開発者と運用者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inference Gateway レビュー',
    targetKeywords: [
      'Inference Gateway レビュー',
      'OpenAI互換ゲートウェイ',
      'LLMゲートウェイ セルフホスト',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'LLMプロキシ llama.cpp',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gatewayは、多数のモデル提供元を1つのOpenAI互換APIにまとめる、Apache-2.0の無料ゲートウェイです。** **設定リファレンスでは認証が初期オフのため、APIキーを入れる前にポートに誰が届くかを決めてください。**',
    quickAnswerTop: {
      ja: {
        question: 'Inference Gatewayは初期状態で保護されていますか？',
        answer: '初期設定ではログインは不要です。単体プログラムは127.0.0.1で待ち受けますが、コンテナイメージは0.0.0.0を指定し、Dockerによると127.0.0.1に限定しない公開ポートは外部から届きます。',
        bullets: [
          '認証はOpenID Connectの提供元を使って任意で有効化します。',
          '自分のOllamaやllama.cppサーバーに転送できます。',
          'モデルプールは順番割り当てのみで、切り替え機能は今後の予定です。',
          '0.71.3は2026年12月7日公開です。',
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
        label: 'Inference Gatewayとは',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: '導入前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作条件と価格',
        anchor: 'requirements',
      },
      {
        label: '主な機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
        label: '競合と代替',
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
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Inference Gatewayはプログラムに1つのAPIアドレスを提供し、指定された提供元へ転送します。',
          },
          {
            type: 'plain-terms',
            text: 'モデルAPIの交換台です。アプリはここに話しかけ、交換台がクラウドやローカルサーバーにつなぎます。',
          },
        ],
        items: [
          '保守状況：0.71.3が2026年12月7日に公開され、放置の警告は不要です。',
          '価格とライセンス：Apache-2.0で無料。利用料は各提供元が請求します。',
          'ローカルモデル：Ollamaとllama.cppに対応し、接続先は自分で指定します。',
          '初期設定：認証、テレメトリ、ルーティング、ガードレール、MCPはすべてオフです。',
          'コンテナ、配布バイナリ、Kubernetesオペレーターで導入できます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'リポジトリ、設定リファレンス、ドキュメントに基づきます。PromptQuorumは実行していないため、速度と安定性は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'Inference Gatewayとは',
        content: [
          '**Inference GatewayはGo製のプロキシで、多数の提供元にOpenAI互換APIを提供します。**リクエストは提供元とモデルを指定し（モデル名の接頭辞など）、ゲートウェイが転送します。',
          'OpenAI、Anthropic、Google、Mistral、Groq、DeepSeek、Ollama、llama.cppなどが挙げられています。コードは[GitHub](https://github.com/inference-gateway/inference-gateway)にあります。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '導入前に確認すること',
        content: '**[設定リファレンス](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)を読んでください。保護機能の多くは自分で有効化します。**',
        items: [
          'ログイン：AUTH_ENABLEDの初期値はfalseです。有効化には[OpenID Connectの提供元](https://docs.inference-gateway.com/authentication/)が必要です。',
          'ネットワーク：[コンテナイメージ](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)はSERVER_HOST=0.0.0.0を設定しており、[Dockerによると](https://docs.docker.com/engine/network/port-publishing/)127.0.0.1に限定しない公開ポートは外部から届きます。',
          'ローカルサーバー：Ollamaの初期アドレスはhttp://ollama:8080/v1（コンテナ名）です。OLLAMA_API_URLを自分のサーバーに設定します。',
          'ルーティング：[モデルプール](https://docs.inference-gateway.com/model-routing/)は順番割り当てで、再試行・代替切り替え・遮断機能は今後の段階とされています。',
          '版：[0.71.3の変更履歴](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md)には生プロキシでのモデル制限の修正があるため、この版以降を使ってください。',
        ],
        note: '2026年12月25日に確認しました。',
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Inference Gatewayは[docs.inference-gateway.com](https://docs.inference-gateway.com)で文書化され、[GitHub](https://github.com/inference-gateway/inference-gateway/releases)で配布されています。**',
        ],
        columns: [
          '対象',
          '入手先',
        ],
        rows: [
          {
            '対象': 'Docker',
            '入手先': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            '対象': 'Linux / macOS',
            '入手先': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            '対象': 'Windows',
            '入手先': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            '対象': 'Kubernetes',
            '入手先': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            '対象': '公式サイト',
            '入手先': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            '対象': 'ソースコード',
            '入手先': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: '公式のクイックスタートはポート8080を全アドレスに公開します。自分のPCに限定するには127.0.0.1を付けます：docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest。インストールスクリプトはcosignがある場合のみ署名を検証します。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作条件と価格',
        content: [
          '**ゲートウェイを動かす環境と、少なくとも1つの提供元かローカルモデルサーバーが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '対応環境',
            '情報源の記載': 'Linux、macOS、Windows、コンテナ',
          },
          {
            '項目': '価格',
            '情報源の記載': '無料（有料プランは確認できず）',
          },
          {
            '項目': '初期ポート',
            '情報源の記載': '8080',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': '手元のOllamaかllama.cpp経由',
          },
          {
            '項目': '提供元の費用',
            '情報源の記載': '各クラウド事業者が請求',
          },
        ],
        note: '最初の手順は[入門ガイド](https://docs.inference-gateway.com/getting-started/)にあります。ゲートウェイ自体の必要ハードウェアは見つかりませんでした。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**開発側の説明に基づく機能で、検証はしていません。**',
        ],
        items: [
          'ストリーミングとツール呼び出しに対応するOpenAI互換チャット窓口。',
          '任意のMCPツールとエージェント間の中継。',
          '任意のガードレール（秘密情報や個人情報の検出を含む）。',
          '任意のPrometheusメトリクスとOpenTelemetryトレース。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ゲートウェイは自分で運用しますが、各リクエストは選んだ提供元に送られます。**クラウドのモデルならプロンプトは外に出ます。手元のOllamaやllama.cppならネットワーク内に留められます。',
          'READMEはデータを一切収集しないと述べ、設定リファレンスではテレメトリは初期オフです。有効化したトレースやメトリクスは指定先に送られます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '開発側の説明です。PromptQuorumはコードも通信も監査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**クラウドとローカルを1つのAPIで使いたい開発者。**',
          '**共有前にログインとネットワーク制限を設定できる運用者。**',
          '**自動の切り替えが必要な場合**は別のルーターを検討してください。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**性能。**高性能という表現は開発側のもので、計測していません。',
          '**運営者。**文書サイトに登記情報、法定表示、プライバシーページは見つかりませんでした。',
          '**Kubernetesオペレーター。**その文書は詳しく読んでいません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '違い',
        ],
        rows: [
          {
            'アプリ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '対応OS': 'Mac、Win、Linux',
            '価格／ライセンス': 'フリーミアム／MITコア',
            '違い': '代替切り替えと費用管理',
          },
          {
            'アプリ': '[Plano](/ja/power-local-llm/plano-review)',
            '対応OS': 'Linux、コンテナ',
            '価格／ライセンス': 'フリーミアム／Apache-2.0',
            '違い': 'エージェント向け経路と追跡',
          },
          {
            'アプリ': '[ClawRouter](/ja/power-local-llm/clawrouter-review)',
            '対応OS': 'Mac、Win、Linux',
            '価格／ライセンス': 'フリーミアム／MIT',
            '違い': 'リクエストごとにモデル選択',
          },
        ],
        note: 'ライセンスと価格の詳細は各レビューにあります。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'それ自体がモデルを実行しますか？',
            a: 'チャットは提供元か手元のサーバーに転送されます。一部の音声・動画機能は、ファイルを取得する内蔵ローカルエンジンを使えます。',
          },
          {
            q: 'Ollamaで使えますか？',
            a: 'はい。対応提供元です。OLLAMA_API_URLを自分のサーバーに設定します。',
          },
          {
            q: '無料ですか？',
            a: 'コードはApache-2.0で、有料プランは確認できませんでした。クラウドの利用料は各社が請求します。',
          },
          {
            q: 'ログインを必須にできますか？',
            a: 'はい。AUTH_ENABLEDとOpenID Connectの発行者、クライアントIDを設定します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Inference Gatewayは、クラウドとローカルのモデルを1つのAPIにまとめる、更新の続くApache-2.0の選択肢で、任意の制御機能が豊富です。ただし設定するまで無効で、ルーティングはまだ障害時の切り替えに対応しません。ログインと接続範囲を先に設定できる開発者向きで、初期状態のまま公開するべきではありません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[リポジトリとREADME](https://github.com/inference-gateway/inference-gateway)、[リリース](https://github.com/inference-gateway/inference-gateway/releases)（2026年12月25日確認）。',
          '[設定リファレンス](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)と[コンテナのビルドファイル](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)（2026年12月25日確認）。',
          '[入門](https://docs.inference-gateway.com/getting-started/)、[ルーティング](https://docs.inference-gateway.com/model-routing/)、[認証](https://docs.inference-gateway.com/authentication/)の文書（2026年12月25日確認）。',
          '[Dockerのポート公開の文書](https://docs.docker.com/engine/network/port-publishing/)（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLMレビュー](/ja/power-local-llm/litellm-review)：代替切り替えを備えるLLMゲートウェイ。',
          '[Planoレビュー](/ja/power-local-llm/plano-review)：エージェントアプリ向けプロキシ。',
          '[ClawRouterレビュー](/ja/power-local-llm/clawrouter-review)：リクエスト単位の経路選択。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの総覧。',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway：一个 API 接入多家 AI',
    seoTitle: 'Inference Gateway：一个 API 接入多家 AI',
    intro: '[Inference Gateway](https://docs.inference-gateway.com) 是一款开源代理，把云端模型 API 和 Ollama、llama.cpp 等本地服务器统一到一个兼容 OpenAI 的地址。它需要自行部署；聊天请求由你指向的模型处理。本文依据代码仓库、配置参考和文档（2026年12月25日读取）；PromptQuorum 未安装或测试该网关。',
    metaDescription: 'Inference Gateway 是免费的 Apache-2.0 网关，把众多模型提供商统一到一个兼容 OpenAI 的 API 之后，本地与云端模型可以并用。',
    twitterDescription: 'Inference Gateway 是免费的 Apache-2.0 网关，把众多模型提供商统一到一个兼容 OpenAI 的 API 之后，本地与云端模型可以并用。',
    audience: '想用一个 API 接入多家模型提供方（含本地服务器），并需要了解默认设置的开发者和运维人员。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inference Gateway 评测',
    targetKeywords: [
      'Inference Gateway 评测',
      '兼容 OpenAI 的网关',
      '自托管 LLM 网关',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'llama.cpp 代理',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gateway 是一款 Apache-2.0 许可的免费网关，把众多模型提供方统一到一个兼容 OpenAI 的 API。** **配置参考显示认证默认关闭，添加 API 密钥之前请先决定谁能访问端口。**',
    quickAnswerTop: {
      zh: {
        question: 'Inference Gateway 默认受保护吗？',
        answer: '默认不要求登录。二进制程序监听 127.0.0.1，但容器镜像设为 0.0.0.0，而 Docker 指出，未限定到 127.0.0.1 的发布端口可从外部访问。',
        bullets: [
          '认证需要借助 OpenID Connect 提供方手动开启。',
          '可转发到你自己的 Ollama 和 llama.cpp 服务器。',
          '模型池仅支持轮询，故障切换列为后续工作。',
          '0.71.3 版于2026年12月7日发布。',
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
        label: 'Inference Gateway 是什么？',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: '部署之前',
        anchor: 'before-you-install',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求与价格',
        anchor: 'requirements',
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
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '未能核实的内容',
        anchor: 'who-should-not-use',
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
        label: '资料来源',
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
            text: 'Inference Gateway 给程序一个 API 地址，并把每个请求转给你指定的提供方。',
          },
          {
            type: 'plain-terms',
            text: '它像模型 API 的总机：应用打给它，它再接到云服务或本地服务器。',
          },
        ],
        items: [
          '维护状态：2026年12月7日发布 0.71.3，无需停更警告。',
          '价格与许可：Apache-2.0 免费；各提供方按其用量收费。',
          '本地模型：支持 Ollama 和 llama.cpp，地址需自行设置。',
          '默认值：认证、遥测、路由、护栏和 MCP 全部关闭。',
          '可通过容器、发布版二进制或 Kubernetes Operator 安装。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据代码仓库、配置参考和文档。PromptQuorum 未运行过该网关，因此未评估速度和可靠性。',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'Inference Gateway 是什么？',
        content: [
          '**Inference Gateway 是用 Go 编写的代理服务器，为众多提供方提供兼容 OpenAI 的 API。**请求指明提供方和模型（例如模型名前缀），网关再转发。',
          '列出的有 OpenAI、Anthropic、Google、Mistral、Groq、DeepSeek、Ollama、llama.cpp 等。代码见 [GitHub](https://github.com/inference-gateway/inference-gateway)。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '部署之前',
        content: '**请阅读[配置参考](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)，多项保护需要手动开启。**',
        items: [
          '登录：AUTH_ENABLED 默认为 false。开启需要 [OpenID Connect 提供方](https://docs.inference-gateway.com/authentication/)。',
          '网络：[容器镜像](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)设置 SERVER_HOST=0.0.0.0，[Docker 文档指出](https://docs.docker.com/engine/network/port-publishing/)，未限定到 127.0.0.1 的发布端口可从外部访问。',
          '本地服务器：默认 Ollama 地址是 http://ollama:8080/v1（容器名），请把 OLLAMA_API_URL 设为你自己的服务器。',
          '路由：[模型池](https://docs.inference-gateway.com/model-routing/)按轮询分配；重试、故障切换和熔断列为后续阶段。',
          '版本：[0.71.3 更新日志](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md)列有原始代理上模型策略的修复，请使用该版本或更新版本。',
        ],
        note: '2026年12月25日读取。',
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Inference Gateway 文档位于 [docs.inference-gateway.com](https://docs.inference-gateway.com)，发布在 [GitHub](https://github.com/inference-gateway/inference-gateway/releases)。**',
        ],
        columns: [
          '平台',
          '如何获取',
        ],
        rows: [
          {
            '平台': 'Docker',
            '如何获取': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            '平台': 'Linux / macOS',
            '如何获取': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            '平台': 'Windows',
            '如何获取': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            '平台': 'Kubernetes',
            '如何获取': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            '平台': '官网',
            '如何获取': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            '平台': '源代码',
            '如何获取': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: '官方快速开始命令会在所有地址上发布 8080 端口。若只在本机使用，请加上 127.0.0.1：docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest。安装脚本仅在已装 cosign 时校验签名。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求与价格',
        content: [
          '**需要一台运行网关的主机，以及至少一个提供方或本地模型服务器。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': '系统',
            '资料说明': 'Linux、macOS、Windows、容器',
          },
          {
            '项目': '价格',
            '资料说明': '免费，未发现付费方案',
          },
          {
            '项目': '默认端口',
            '资料说明': '8080',
          },
          {
            '项目': '本地模型',
            '资料说明': '经由你的 Ollama 或 llama.cpp',
          },
          {
            '项目': '提供方费用',
            '资料说明': '由各云服务商收取',
          },
        ],
        note: '首次运行步骤见[入门指南](https://docs.inference-gateway.com/getting-started/)。未找到网关本身的最低硬件要求。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下为维护者描述的功能，均未经测试。**',
        ],
        items: [
          '兼容 OpenAI 的聊天接口，支持流式输出和工具调用。',
          '可选的 MCP 工具与代理间中继。',
          '可选护栏规则，含密钥和个人信息检测。',
          '可选的 Prometheus 指标和 OpenTelemetry 链路追踪。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**网关由你自己部署，但每个请求都会发给你选择的提供方。**使用云端模型时提示词会离开你的网络；使用自己的 Ollama 或 llama.cpp 则可留在内部。',
          'README 称不收集任何数据，配置参考显示遥测默认关闭。开启追踪或指标后，数据会发往你设定的地址。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为维护者说明。PromptQuorum 未审计代码或网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**希望用一个 API** 同时接云端和本地模型的开发者。',
          '**能在共享前配置好登录和网络限制**的运维人员。',
          '**需要自动故障切换的用户**应考虑其他路由器。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**性能。**高性能的说法来自维护者，我们没有测量。',
          '**运营方。**文档网站上未找到工商登记、法律声明或隐私页面。',
          '**Kubernetes Operator。**我们没有细读其文档。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '平台': 'Mac、Win、Linux',
            '价格／许可证': '免费增值／MIT 核心',
            '主要区别': '故障回退与成本跟踪',
          },
          {
            '应用': '[Plano](/zh/power-local-llm/plano-review)',
            '平台': 'Linux、容器',
            '价格／许可证': '免费增值／Apache-2.0',
            '主要区别': '代理应用路由与追踪',
          },
          {
            '应用': '[ClawRouter](/zh/power-local-llm/clawrouter-review)',
            '平台': 'Mac、Win、Linux',
            '价格／许可证': '免费增值／MIT',
            '主要区别': '按请求选择模型',
          },
        ],
        note: '许可与价格详情见各评测。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '它自己运行模型吗？',
            a: '聊天请求会转给提供方或你自己的服务器。部分音频和视频功能可用内置本地引擎，需下载文件。',
          },
          {
            q: '支持 Ollama 吗？',
            a: '支持。Ollama 在提供方列表中，请把 OLLAMA_API_URL 设为你的服务器。',
          },
          {
            q: '免费吗？',
            a: '代码为 Apache-2.0，未发现付费方案。云服务按各自用量收费。',
          },
          {
            q: '可以强制登录吗？',
            a: '可以，设置 AUTH_ENABLED 以及 OpenID Connect 的签发方和客户端 ID。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Inference Gateway 是一个持续发布的 Apache-2.0 方案，能把云端和本地模型放到一个 API 之后，可选控制项很多。问题在于它们默认关闭，路由也还不支持故障切换。适合先配置登录和网络访问的开发者；不要按默认状态直接对外开放。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[仓库与 README](https://github.com/inference-gateway/inference-gateway)及[发布页](https://github.com/inference-gateway/inference-gateway/releases)（2026年12月25日读取）。',
          '[配置参考](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)与[容器构建文件](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)（2026年12月25日读取）。',
          '[入门](https://docs.inference-gateway.com/getting-started/)、[路由](https://docs.inference-gateway.com/model-routing/)与[认证](https://docs.inference-gateway.com/authentication/)文档（2026年12月25日读取）。',
          '[Docker 端口发布文档](https://docs.docker.com/engine/network/port-publishing/)（2026年12月25日读取）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review)：支持故障回退的 LLM 网关。',
          '[Plano 评测](/zh/power-local-llm/plano-review)：面向代理应用的代理服务。',
          '[ClawRouter 评测](/zh/power-local-llm/clawrouter-review)：按请求路由。',
          '[本地 AI 软件目录](/zh/directory)：全部本地 AI 工具。',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway: واجهة واحدة لعدة مزوّدي ذكاء',
    seoTitle: 'Inference Gateway: واجهة واحدة لعدة مزوّدي ذكاء',
    intro: '[Inference Gateway](https://docs.inference-gateway.com) وسيط مفتوح المصدر يضع واجهات النماذج السحابية وخوادم محلية مثل Ollama وllama.cpp خلف عنوان واحد متوافق مع OpenAI. تستضيفه بنفسك، وتعمل نماذج المحادثة حيث توجّهه. تستند المراجعة إلى المستودع ومرجع الإعدادات والتوثيق كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّته PromptQuorum ولم يختبره.',
    metaDescription: 'Inference Gateway بوابة مجانية بترخيص Apache-2.0 تجمع مزوّدي نماذج كثيرين خلف واجهة API واحدة متوافقة مع OpenAI، بنماذج محلية وسحابية.',
    twitterDescription: 'Inference Gateway بوابة مجانية بترخيص Apache-2.0 تجمع مزوّدي نماذج كثيرين خلف واجهة API واحدة متوافقة مع OpenAI، بنماذج محلية وسحابية.',
    audience: 'مطورون ومشغّلون يريدون واجهة واحدة لعدة مزوّدين، منها خوادم محلية، ويحتاجون إلى معرفة الإعدادات الافتراضية.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Inference Gateway',
    targetKeywords: [
      'مراجعة Inference Gateway',
      'بوابة متوافقة مع OpenAI',
      'بوابة LLM ذاتية الاستضافة',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'وسيط llama.cpp',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gateway بوابة مجانية برخصة Apache-2.0 تجمع مزوّدين كثيرين خلف واجهة متوافقة مع OpenAI.** **يُظهر مرجع الإعدادات أن المصادقة متوقفة افتراضياً، فحدّد من يصل إلى المنفذ قبل إضافة المفاتيح.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Inference Gateway محمي افتراضياً؟',
        answer: 'لا يُطلب تسجيل دخول افتراضياً. يستمع البرنامج على 127.0.0.1، لكن صورة الحاوية تضبط 0.0.0.0، ويذكر Docker أن المنفذ المنشور يكون متاحاً من الخارج ما لم يُربط بالعنوان 127.0.0.1.',
        bullets: [
          'المصادقة تُفعَّل اختيارياً عبر مزوّد OpenID Connect.',
          'يمرّر الطلبات إلى خوادم Ollama وllama.cpp الخاصة بك.',
          'مجموعات النماذج بالتناوب فقط، والتحويل عند العطل مؤجل لمرحلة لاحقة.',
          'صدر الإصدار 0.71.3 في 7 ديسمبر 2026.',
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
        label: 'ما هو Inference Gateway؟',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: 'قبل النشر',
        anchor: 'before-you-install',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات والسعر',
        anchor: 'requirements',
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
            text: 'يمنح Inference Gateway برامجك عنوان واجهة واحداً ويمرّر كل طلب إلى المزوّد الذي تسمّيه.',
          },
          {
            type: 'plain-terms',
            text: 'إنه مقسّم لواجهات النماذج: تخاطبه التطبيقات وهو يخاطب الخدمة السحابية أو الخادم المحلي.',
          },
        ],
        items: [
          'الصيانة: الإصدار 0.71.3 في 7 ديسمبر 2026، فلا حاجة لتحذير من مشروع متوقف.',
          'السعر والرخصة: مجاني برخصة Apache-2.0، ويحاسبك كل مزوّد على استخدامه.',
          'النماذج المحلية: يدعم Ollama وllama.cpp، وأنت تحدد عناوينها.',
          'افتراضياً: المصادقة والقياس والتوجيه وقواعد الحماية وMCP متوقفة.',
          'يُثبَّت حاويةً أو ملفاً تنفيذياً أو عبر مشغّل Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استناداً إلى المستودع ومرجع الإعدادات والتوثيق. لم يشغّله PromptQuorum، لذا لم تُقيَّم السرعة ولا الموثوقية.',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'ما هو Inference Gateway؟',
        content: [
          '**Inference Gateway خادم وسيط مكتوب بلغة Go يقدّم واجهة متوافقة مع OpenAI لمزوّدين كثيرين.** يحدد الطلب المزوّد والنموذج، مثلاً ببادئة في اسم النموذج، فتمرّره البوابة.',
          'يذكر المشروع OpenAI وAnthropic وGoogle وMistral وGroq وDeepSeek وOllama وllama.cpp وغيرها. الشيفرة على [GitHub](https://github.com/inference-gateway/inference-gateway).',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل النشر',
        content: '**اقرأ [مرجع الإعدادات](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)، فعدة وسائل حماية تحتاج إلى تفعيل.**',
        items: [
          'الدخول: قيمة AUTH_ENABLED هي false. وتفعيلها يحتاج إلى [مزوّد OpenID Connect](https://docs.inference-gateway.com/authentication/).',
          'الشبكة: تضبط [صورة الحاوية](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) القيمة SERVER_HOST=0.0.0.0، ويذكر [Docker](https://docs.docker.com/engine/network/port-publishing/) أن المنافذ المنشورة يمكن بلوغها من الخارج ما لم تُربط بـ 127.0.0.1.',
          'الخوادم المحلية: عنوان Ollama الافتراضي http://ollama:8080/v1 وهو اسم حاوية، فاضبط OLLAMA_API_URL على خادمك.',
          'التوجيه: [مجموعات النماذج](https://docs.inference-gateway.com/model-routing/) بالتناوب، وإعادة المحاولة والتحويل وقاطع الدائرة مدرجة لمراحل لاحقة.',
          'الإصدار: يذكر [سجل 0.71.3](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) إصلاحات لسياسة النماذج في الوسيط المباشر، فاستخدمه أو أحدث.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**توثيق Inference Gateway في [docs.inference-gateway.com](https://docs.inference-gateway.com) وإصداراته على [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**',
        ],
        columns: [
          'المنصة',
          'طريقة الحصول',
        ],
        rows: [
          {
            'المنصة': 'Docker',
            'طريقة الحصول': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            'المنصة': 'Linux / macOS',
            'طريقة الحصول': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            'المنصة': 'Windows',
            'طريقة الحصول': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            'المنصة': 'Kubernetes',
            'طريقة الحصول': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            'المنصة': 'الموقع',
            'طريقة الحصول': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            'المنصة': 'الشيفرة',
            'طريقة الحصول': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: 'ينشر أمر البدء السريع الرسمي المنفذ 8080 على جميع العناوين. ولقصره على جهازك أضف 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. لا يتحقق سكربت التثبيت من التوقيع إلا إذا كانت أداة cosign مثبتة.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات والسعر',
        content: [
          '**تحتاج إلى جهاز للبوابة وإلى مزوّد واحد على الأقل أو خادم نماذج محلي.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'الأنظمة',
            'ما تقوله المصادر': 'Linux وmacOS وWindows وحاويات',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني ولم نجد خطة مدفوعة',
          },
          {
            'البند': 'المنفذ الافتراضي',
            'ما تقوله المصادر': '8080',
          },
          {
            'البند': 'النماذج المحلية',
            'ما تقوله المصادر': 'عبر Ollama أو llama.cpp لديك',
          },
          {
            'البند': 'تكاليف المزوّد',
            'ما تقوله المصادر': 'يحاسبك عليها كل مزوّد سحابي',
          },
        ],
        note: 'خطوات التشغيل الأولى في [دليل البدء](https://docs.inference-gateway.com/getting-started/). لم نجد حداً أدنى للعتاد للبوابة نفسها.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**ميزات يصفها القائمون على المشروع، ولم يُختبر أي منها.**',
        ],
        items: [
          'واجهة محادثة متوافقة مع OpenAI مع البث واستدعاء الأدوات.',
          'أدوات MCP وترحيل بين الوكلاء اختيارياً.',
          'قواعد حماية اختيارية تشمل كشف الأسرار والبيانات الشخصية.',
          'مقاييس Prometheus وتتبعات OpenTelemetry اختيارياً.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تستضيف البوابة بنفسك، لكن كل طلب يذهب إلى المزوّد الذي تختاره.** مع نموذج سحابي تغادر أوامرك شبكتك، ومع Ollama أو llama.cpp لديك يمكن أن تبقى داخلها.',
          'يذكر ملف README عدم جمع أي بيانات، ويُظهر مرجع الإعدادات أن القياس متوقف افتراضياً. وعند تفعيل التتبع أو المقاييس تُرسل إلى الوجهات التي تحددها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات القائمين على المشروع. لم يدقق PromptQuorum الشيفرة ولا حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطورون يريدون واجهة واحدة** للنماذج السحابية والمحلية.',
          '**مشغّلون يضبطون الدخول وحدود الشبكة** قبل المشاركة.',
          '**من يحتاج إلى تحويل تلقائي عند العطل** فلينظر في موجّه آخر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الأداء.** وصف الأداء العالي من القائمين على المشروع ولم نقسه.',
          '**المشغّل.** لم نجد قيداً تجارياً ولا صفحة قانونية أو خصوصية في موقع التوثيق.',
          '**مشغّل Kubernetes.** لم نقرأ توثيقه بالتفصيل.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق',
        ],
        rows: [
          {
            'التطبيق': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'المنصات': 'Mac وWin وLinux',
            'السعر / الرخصة': 'مجاني جزئياً / نواة MIT',
            'الفرق': 'تحويل عند العطل وتتبع التكلفة',
          },
          {
            'التطبيق': '[Plano](/ar/power-local-llm/plano-review)',
            'المنصات': 'Linux وحاويات',
            'السعر / الرخصة': 'مجاني جزئياً / Apache-2.0',
            'الفرق': 'توجيه للوكلاء وتتبع',
          },
          {
            'التطبيق': '[ClawRouter](/ar/power-local-llm/clawrouter-review)',
            'المنصات': 'Mac وWin وLinux',
            'السعر / الرخصة': 'مجاني جزئياً / MIT',
            'الفرق': 'يختار نموذجاً لكل طلب',
          },
        ],
        note: 'تفاصيل الرخصة والسعر في كل مراجعة مرتبطة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يشغّل النماذج بنفسه؟',
            a: 'تُمرَّر المحادثة إلى المزوّدين أو خوادمك. ويمكن لبعض ميزات الصوت والفيديو استخدام محركات محلية مدمجة تنزّل ملفات.',
          },
          {
            q: 'هل يعمل مع Ollama؟',
            a: 'نعم، فهو مزوّد مدرج. اضبط OLLAMA_API_URL على خادمك.',
          },
          {
            q: 'هل هو مجاني؟',
            a: 'الشيفرة برخصة Apache-2.0 ولم نجد خطة مدفوعة. ويحاسبك المزوّدون السحابيون على استخدامك.',
          },
          {
            q: 'هل يمكن فرض تسجيل الدخول؟',
            a: 'نعم، عبر AUTH_ENABLED مع جهة إصدار OpenID Connect ومعرّف عميل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Inference Gateway خيار برخصة Apache-2.0 وإصدارات نشطة لجمع النماذج السحابية والمحلية خلف واجهة واحدة، مع ضوابط اختيارية كثيرة. العيب أنها متوقفة حتى تضبطها، وأن التوجيه لا يحوّل عند العطل بعد. يناسب من يضبط الدخول والشبكة أولاً، ولا ينبغي كشفه بإعداداته الأصلية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[المستودع وREADME](https://github.com/inference-gateway/inference-gateway) و[الإصدارات](https://github.com/inference-gateway/inference-gateway/releases)، قُرئت في 25 ديسمبر 2026.',
          '[مرجع الإعدادات](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) و[ملف بناء الحاوية](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)، قُرئا في 25 ديسمبر 2026.',
          'توثيق [البدء](https://docs.inference-gateway.com/getting-started/) و[التوجيه](https://docs.inference-gateway.com/model-routing/) و[المصادقة](https://docs.inference-gateway.com/authentication/)، قُرئ في 25 ديسمبر 2026.',
          '[توثيق Docker لنشر المنافذ](https://docs.docker.com/engine/network/port-publishing/)، قُرئ في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review): بوابة LLM مع تحويل عند العطل.',
          '[مراجعة Plano](/ar/power-local-llm/plano-review): وسيط لتطبيقات الوكلاء.',
          '[مراجعة ClawRouter](/ar/power-local-llm/clawrouter-review): توجيه حسب الطلب.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): جميع أدوات الذكاء المحلي.',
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
    theme: 'Overview & Reference',
    title: 'Inference Gateway: 하나의 API로 여러 AI 제공업체',
    seoTitle: 'Inference Gateway: 하나의 API로 여러 AI 제공업체',
    intro: '[Inference Gateway](https://docs.inference-gateway.com)는 클라우드 모델 API와 Ollama, llama.cpp 같은 로컬 서버를 하나의 OpenAI 호환 주소 뒤에 묶는 오픈 소스 프록시입니다. 직접 호스팅하며, 채팅 모델은 연결한 곳에서 실행됩니다. 이 리뷰는 2026년 12월 25일에 확인한 저장소, 설정 참조, 문서를 근거로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Inference Gateway는 무료 Apache-2.0 게이트웨이로, 여러 모델 제공업체를 OpenAI 호환 API 하나로 묶어 로컬·클라우드 모델을 함께 씁니다.',
    twitterDescription: 'Inference Gateway는 무료 Apache-2.0 게이트웨이로, 여러 모델 제공업체를 OpenAI 호환 API 하나로 묶어 로컬·클라우드 모델을 함께 씁니다.',
    audience: '로컬 서버를 포함한 여러 제공자를 하나의 API로 묶고 싶고 기본 설정을 알아야 하는 개발자와 운영자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Inference Gateway 리뷰',
    targetKeywords: [
      'Inference Gateway 리뷰',
      'OpenAI 호환 게이트웨이',
      '셀프 호스팅 LLM 게이트웨이',
      'Inference Gateway Ollama',
      'Inference Gateway Docker',
      'llama.cpp 프록시',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**Inference Gateway는 여러 모델 제공자를 하나의 OpenAI 호환 API로 묶는 Apache-2.0 무료 게이트웨이입니다.** **설정 참조상 인증이 기본 꺼짐이므로 API 키를 넣기 전에 누가 포트에 접근할지 정하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Inference Gateway는 기본적으로 보호됩니까?',
        answer: '기본 설정에서는 로그인을 요구하지 않습니다. 바이너리는 127.0.0.1에서 수신하지만 컨테이너 이미지는 0.0.0.0을 설정하며, Docker는 127.0.0.1에 묶지 않은 게시 포트가 외부에서 접근된다고 설명합니다.',
        bullets: [
          '인증은 OpenID Connect 제공자로 선택해 켭니다.',
          '내 Ollama와 llama.cpp 서버로 전달할 수 있습니다.',
          '모델 풀은 라운드 로빈만 지원하며 장애 전환은 이후 과제입니다.',
          '0.71.3 버전은 2026년 12월 7일에 나왔습니다.',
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
        label: 'Inference Gateway란',
        anchor: 'what-is-inference-gateway',
      },
      {
        label: '배포 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항과 가격',
        anchor: 'requirements',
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
        label: '추천 대상',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 점',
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
        label: '총평',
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
            text: 'Inference Gateway는 프로그램에 API 주소 하나를 주고 각 요청을 지정한 제공자에게 전달합니다.',
          },
          {
            type: 'plain-terms',
            text: '모델 API 교환대입니다. 앱은 여기에 말하고 교환대가 클라우드 서비스나 로컬 서버에 연결합니다.',
          },
        ],
        items: [
          '유지 관리: 2026년 12월 7일 0.71.3 출시로 방치 경고 대상이 아닙니다.',
          '가격과 라이선스: Apache-2.0 무료이며 사용료는 각 제공자가 청구합니다.',
          '로컬 모델: Ollama와 llama.cpp를 지원하며 주소는 직접 설정합니다.',
          '기본값: 인증, 원격 측정, 라우팅, 가드레일, MCP가 모두 꺼져 있습니다.',
          '컨테이너, 릴리스 바이너리, Kubernetes 오퍼레이터로 설치합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소, 설정 참조, 문서를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 속도와 안정성은 평가하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-inference-gateway',
        title: 'Inference Gateway란',
        content: [
          '**Inference Gateway는 Go로 작성된 프록시로 여러 제공자에 OpenAI 호환 API를 제공합니다.** 요청에서 제공자와 모델을 지정하면(예: 모델 이름 접두어) 게이트웨이가 전달합니다.',
          'OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama, llama.cpp 등이 안내되어 있습니다. 코드는 [GitHub](https://github.com/inference-gateway/inference-gateway)에 있습니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '배포 전 확인',
        content: '**[설정 참조](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)를 읽으십시오. 여러 보호 기능은 직접 켜야 합니다.**',
        items: [
          '로그인: AUTH_ENABLED 기본값은 false입니다. 켜려면 [OpenID Connect 제공자](https://docs.inference-gateway.com/authentication/)가 필요합니다.',
          '네트워크: [컨테이너 이미지](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)는 SERVER_HOST=0.0.0.0을 설정하며, [Docker에 따르면](https://docs.docker.com/engine/network/port-publishing/) 127.0.0.1에 묶지 않은 게시 포트는 외부에서 접근됩니다.',
          '로컬 서버: 기본 Ollama 주소는 http://ollama:8080/v1(컨테이너 이름)이므로 OLLAMA_API_URL을 내 서버로 설정하십시오.',
          '라우팅: [모델 풀](https://docs.inference-gateway.com/model-routing/)은 라운드 로빈이며 재시도, 장애 전환, 차단기는 이후 단계로 안내됩니다.',
          '버전: [0.71.3 변경 기록](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md)에는 원시 프록시의 모델 정책 수정이 있으니 이 버전 이상을 쓰십시오.',
        ],
        note: '2026년 12월 25일에 확인했습니다.',
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Inference Gateway는 [docs.inference-gateway.com](https://docs.inference-gateway.com)에 문서가 있고 [GitHub](https://github.com/inference-gateway/inference-gateway/releases)에서 배포됩니다.**',
        ],
        columns: [
          '플랫폼',
          '받는 곳',
        ],
        rows: [
          {
            '플랫폼': 'Docker',
            '받는 곳': 'docker pull ghcr.io/inference-gateway/inference-gateway:latest',
          },
          {
            '플랫폼': 'Linux / macOS',
            '받는 곳': '[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)',
          },
          {
            '플랫폼': 'Windows',
            '받는 곳': '[ZIP](https://github.com/inference-gateway/inference-gateway/releases)',
          },
          {
            '플랫폼': 'Kubernetes',
            '받는 곳': '[Operator](https://github.com/inference-gateway/operator)',
          },
          {
            '플랫폼': '공식 사이트',
            '받는 곳': '[docs.inference-gateway.com](https://docs.inference-gateway.com)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/inference-gateway/inference-gateway)',
          },
        ],
        note: '공식 빠른 시작 명령은 8080 포트를 모든 주소에 게시합니다. 내 컴퓨터로 제한하려면 127.0.0.1을 붙이십시오: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. 설치 스크립트는 cosign이 있을 때만 서명을 확인합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항과 가격',
        content: [
          '**게이트웨이를 실행할 장비와 제공자 또는 로컬 모델 서버가 하나 이상 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처 내용': 'Linux, macOS, Windows, 컨테이너',
          },
          {
            '항목': '가격',
            '출처 내용': '무료, 유료 요금제 확인 안 됨',
          },
          {
            '항목': '기본 포트',
            '출처 내용': '8080',
          },
          {
            '항목': '로컬 모델',
            '출처 내용': '내 Ollama 또는 llama.cpp 사용',
          },
          {
            '항목': '제공자 비용',
            '출처 내용': '각 클라우드 사업자가 청구',
          },
        ],
        note: '첫 실행 절차는 [시작 가이드](https://docs.inference-gateway.com/getting-started/)에 있습니다. 게이트웨이 자체의 최소 하드웨어는 찾지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**관리자 측 설명이며 시험하지 않았습니다.**',
        ],
        items: [
          '스트리밍과 도구 호출을 지원하는 OpenAI 호환 채팅 엔드포인트.',
          '선택형 MCP 도구와 에이전트 간 중계.',
          '비밀 정보와 개인정보 감지를 포함한 선택형 가드레일.',
          '선택형 Prometheus 지표와 OpenTelemetry 추적.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**게이트웨이는 직접 운영하지만 각 요청은 선택한 제공자에게 갑니다.** 클라우드 모델이면 프롬프트가 네트워크를 벗어나며, 내 Ollama나 llama.cpp면 안에 둘 수 있습니다.',
          'README는 데이터를 수집하지 않는다고 밝히며 설정 참조상 원격 측정은 기본 꺼짐입니다. 추적이나 지표를 켜면 지정한 곳으로 전송됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '관리자 측 설명입니다. PromptQuorum은 코드나 트래픽을 감사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**클라우드와 로컬 모델을 하나의 API로** 쓰려는 개발자.',
          '**공유 전에 로그인과 네트워크 제한을 설정할** 운영자.',
          '**자동 장애 전환이 필요하면** 다른 라우터를 검토하십시오.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**성능.** 고성능이라는 표현은 관리자 측 주장이며 측정하지 않았습니다.',
          '**운영 주체.** 문서 사이트에서 사업자 등록, 법적 고지, 개인정보 페이지를 찾지 못했습니다.',
          '**Kubernetes 오퍼레이터.** 해당 문서는 자세히 읽지 않았습니다.',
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
          '차이',
        ],
        rows: [
          {
            '앱': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '플랫폼': 'Mac, Win, Linux',
            '가격 / 라이선스': '부분 유료 / MIT 코어',
            '차이': '장애 대체와 비용 추적',
          },
          {
            '앱': '[Plano](/ko/power-local-llm/plano-review)',
            '플랫폼': 'Linux, 컨테이너',
            '가격 / 라이선스': '부분 유료 / Apache-2.0',
            '차이': '에이전트 라우팅과 추적',
          },
          {
            '앱': '[ClawRouter](/ko/power-local-llm/clawrouter-review)',
            '플랫폼': 'Mac, Win, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '차이': '요청별 모델 선택',
          },
        ],
        note: '라이선스와 가격 세부 사항은 각 리뷰에 있습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '자체적으로 모델을 실행합니까?',
            a: '채팅은 제공자나 내 서버로 전달됩니다. 일부 음성·영상 기능은 파일을 내려받는 내장 로컬 엔진을 쓸 수 있습니다.',
          },
          {
            q: 'Ollama와 함께 쓸 수 있습니까?',
            a: '네. 지원 제공자이며 OLLAMA_API_URL을 내 서버로 설정합니다.',
          },
          {
            q: '무료입니까?',
            a: '코드는 Apache-2.0이며 유료 요금제는 찾지 못했습니다. 클라우드는 각자 요금을 청구합니다.',
          },
          {
            q: '로그인을 필수로 할 수 있습니까?',
            a: '네. AUTH_ENABLED와 OpenID Connect 발급자, 클라이언트 ID를 설정합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Inference Gateway는 클라우드와 로컬 모델을 하나의 API로 묶는, 꾸준히 배포되는 Apache-2.0 선택지이며 선택형 통제 기능이 많습니다. 다만 설정하기 전에는 꺼져 있고 라우팅은 아직 장애 전환을 하지 않습니다. 로그인과 접근 범위를 먼저 설정하는 개발자에게 맞으며 기본 상태로 외부에 열어서는 안 됩니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[저장소와 README](https://github.com/inference-gateway/inference-gateway), [릴리스](https://github.com/inference-gateway/inference-gateway/releases), 2026년 12월 25일 확인.',
          '[설정 참조](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)와 [컨테이너 빌드 파일](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), 2026년 12월 25일 확인.',
          '[시작](https://docs.inference-gateway.com/getting-started/), [라우팅](https://docs.inference-gateway.com/model-routing/), [인증](https://docs.inference-gateway.com/authentication/) 문서, 2026년 12월 25일 확인.',
          '[Docker 포트 게시 문서](https://docs.docker.com/engine/network/port-publishing/), 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review): 장애 대체를 갖춘 LLM 게이트웨이.',
          '[Plano 리뷰](/ko/power-local-llm/plano-review): 에이전트 앱용 프록시.',
          '[ClawRouter 리뷰](/ko/power-local-llm/clawrouter-review): 요청별 라우팅.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체.',
        ],
      },
    },
  },
}
