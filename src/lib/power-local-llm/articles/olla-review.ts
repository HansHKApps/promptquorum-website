// FeatureAppPost review: Olla (TensorFoundry). Source-based, not tested by PromptQuorum. Facts read 2026-12-25.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://tensorfoundry.io/products/olla',
    nugget: {
      angle: 'no built-in client login; Docker image listens on all interfaces',
      fact: 'The security guide says Olla has no built-in authentication and no TLS handling, and the script that builds the container configuration changes the bind host to 0.0.0.0.',
      sourceUrl: 'https://thushan.github.io/olla/configuration/practices/security/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Olla Review: The Proxy Has No Built-In Client Login',
    seoTitle: 'Olla Review: The Proxy Has No Built-In Client Login',
    intro: 'Olla (not Ollama) is an open-source proxy and load balancer from TensorFoundry that sits in front of self-hosted model servers and routes each request to one of them. This review is based on the product page, the README, the documentation, the configuration files and the issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested Olla.',
    metaDescription: 'Olla\'s docs say the LLM proxy has no built-in login or TLS, and its Docker image listens on all interfaces. Apache 2.0 load balancer for local models.',
    twitterDescription: 'Olla review: an Apache 2.0 proxy and load balancer for self-hosted model servers, with no built-in client login per its docs. What to set first.',
    audience: 'People who run more than one local model server and want one address in front of them, with failover, and want to know what to secure.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla review',
    targetKeywords: [
      'olla review',
      'olla proxy',
      'olla load balancer',
      'olla llm',
      'olla ollama load balancer',
      'olla vs litellm',
      'local llm proxy',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Olla is a free, Apache 2.0 licensed proxy that puts one address in front of several model servers and fails over between them.** **Its security guide says there is no built-in authentication or TLS, so decide who can reach port 40114 before you run it.**',
    quickAnswerTop: {
      en: {
        question: 'What does Olla do with several Ollama machines?',
        answer: 'It routes requests across them. You list each server in one configuration file; Olla checks their health, picks a backend (least connections by default) and retries another one when a connection fails, according to the [README](https://github.com/thushan/olla/blob/main/readme.md) and the [default configuration](https://github.com/thushan/olla/blob/main/config/config.yaml).',
        bullets: [
          'It works with other backends too, including LM Studio, vLLM, llama.cpp and SGLang.',
          'Sticky sessions for multi-turn chats are switched off until you turn them on.',
          'Cloud APIs are reached through LiteLLM, which the README recommends as the bridge.',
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
        label: 'What Olla Is',
        anchor: 'what-is-olla',
      },
      {
        label: 'Get Olla',
        anchor: 'get-it',
      },
      {
        label: 'Features in the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Exposure and Data Flow',
        anchor: 'privacy',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives',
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
            text: 'Olla is an open-source proxy that receives requests from your apps and forwards each one to one of the model servers you have listed.',
          },
          {
            type: 'plain-terms',
            text: 'Your apps talk to one address, and if one machine stops answering, Olla can send the request to another that serves the model.',
          },
        ],
        items: [
          'Release: version 0.2.0, published 24 November 2026 on [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0), so no stale-project warning applies.',
          'Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM and other OpenAI-compatible servers.',
          'Access: no built-in client authentication or TLS; the docs say to use a reverse proxy.',
          'Cost and licence: free under Apache 2.0; you supply the hardware or the model provider.',
          'Maker: TensorFoundry Pty Ltd in Melbourne, Australia, according to its [privacy policy](https://tensorfoundry.io/legal/privacy).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review. PromptQuorum has not run Olla, so speed, memory use and failover behaviour are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        content: '**Olla itself does not ask callers who they are, so the network around it has to do that job.**',
        items: [
          'No login: the [security guide](https://thushan.github.io/olla/configuration/practices/security/) lists no built-in authentication and says Olla does not handle TLS; put a reverse proxy or firewall in front.',
          'Docker: the image\'s configuration [listens on all interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), and [Docker publishes ports to all host addresses](https://docs.docker.com/engine/network/port-publishing/) by default. Use `-p 127.0.0.1:40114:40114` if only this machine should reach it.',
          'Open report: [issue 214](https://github.com/thushan/olla/issues/214) says status, health and metrics routes are not covered by the dashboard access policy.',
          'Retries: the [v0.2.0 notes](https://github.com/thushan/olla/releases/tag/v0.2.0) say a request can run on a second backend if the first closes before answering; `proxy.retry.non_idempotent: false` turns this off.',
          'Alternatives: [LiteLLM](/power-local-llm/litellm-review) for many cloud APIs behind one gateway, [ClawRouter](/power-local-llm/clawrouter-review) for cost-based model choice, [Plano](/power-local-llm/plano-review) for agent applications.',
        ],
        note: 'What this page adds: the login, Docker exposure, status-route and retry facts in one place. Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-olla',
        title: 'What Olla Is',
        content: [
          '**Olla is written in Go and runs as one program with one configuration file.** It offers two proxy engines: Sherpa, described as the simpler one, and Olla, which adds circuit breakers and connection pooling.',
          'It is meant to work next to API gateways such as LiteLLM, not to replace them. The code is at [github.com/thushan/olla](https://github.com/thushan/olla), the documentation at [thushan.github.io/olla](https://thushan.github.io/olla/) and the product page at [tensorfoundry.io](https://tensorfoundry.io/products/olla).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Olla',
        content: [
          '**Olla is installed with a script, run as a Docker image, or unpacked from a release archive.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Install script',
            'How to get it': '[Command in the README](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            Option: 'Docker',
            'How to get it': '`ghcr.io/thushan/olla`, [run command](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            Option: 'Archives',
            'How to get it': '[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            Option: 'Go toolchain',
            'How to get it': '`go install`, without the dashboard front end',
          },
          {
            Option: 'Website',
            'How to get it': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Covers the website](https://tensorfoundry.io/legal/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0',
          },
        ],
        note: 'The v0.2.0 notes say the macOS binaries need macOS 13 or later.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**These points come from the README, the release notes and the configuration files; none was tested.**',
        ],
        items: [
          '**Load balancing.** Least connections by default; round-robin and priority are the other settings.',
          '**Failover and health.** Health checks, circuit breakers and retry to another backend when a connection fails.',
          '**API paths.** OpenAI-style routes and an Anthropic Messages route that passes through or translates.',
          '**Model list.** Model discovery and a combined catalogue for each provider type.',
          '**Dashboard.** A read-only view at `/internal/ui/`, limited to local addresses in the default configuration.',
          '**Footprint.** The maker states that it runs in less than 50 MB of RAM; this was not measured here.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Exposure and Data Flow',
        content: [
          '**Prompts pass through Olla to the backend it picks, so where they end up depends on the servers you list.** With only your own machines listed, the model traffic goes to them; a LiteLLM or other remote endpoint sends it outside.',
          'Outside Docker, the [default configuration](https://github.com/thushan/olla/blob/main/config/config.yaml) binds to localhost, limits requests to 1000 a minute overall and 100 per address, and leaves CORS off. The [dashboard page](https://thushan.github.io/olla/configuration/dashboard/) and the configuration describe its access rules; a reverse proxy on the same host defeats the local-only check.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and memory use.** Nothing was run or measured here.',
          '**Outbound connections.** Whether Olla itself contacts any other service was not inspected.',
          '**Open routing report.** [Issue 220](https://github.com/thushan/olla/issues/220), filed against version 0.0.28, describes requests sometimes reaching a backend without the model; whether 0.2.0 still does was not tested.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[LiteLLM](/power-local-llm/litellm-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Gateway for 100+ cloud and local APIs',
          },
          {
            App: '[ClawRouter](/power-local-llm/clawrouter-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Picks a model per request by cost',
          },
          {
            App: '[Plano](/power-local-llm/plano-review)',
            Platforms: 'Linux',
            'Price / license': 'Freemium / Apache 2.0',
            'Key difference': 'Envoy-based proxy for agent apps',
          },
        ],
        note: 'Check each project\'s current release before choosing; none of these was tested against Olla.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Olla the same as Ollama?',
            a: 'No. Ollama runs models on a machine; Olla is a separate proxy that can send requests to one or several Ollama servers and other backends.',
          },
          {
            q: 'Does Olla run models itself?',
            a: 'No. It forwards requests to the model servers you configure.',
          },
          {
            q: 'Can Claude-style clients use it?',
            a: 'The README shows an Anthropic Messages route at /olla/anthropic/, passed through for backends with native support and translated for others.',
          },
          {
            q: 'Does the max context length show for every backend?',
            a: 'Not according to [issue 288](https://github.com/thushan/olla/issues/288), which reports that llama.cpp endpoints leave it empty in version 0.2.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Olla fits people who already run several model servers and want one address with health checks and failover. Put access control in front of it: it has no client login of its own, and the Docker image needs a deliberate port binding. The version number is still below 1.0 and it was not tested here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Product page](https://tensorfoundry.io/products/olla) and [privacy policy](https://tensorfoundry.io/legal/privacy) — maker and description, read 25 December 2026.',
          '[README](https://github.com/thushan/olla/blob/main/readme.md) — backends, routes, platforms and installation.',
          '[Release v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) — published 24 November 2026.',
          '[Security guide](https://thushan.github.io/olla/configuration/practices/security/), [default configuration](https://github.com/thushan/olla/blob/main/config/config.yaml) and [container script](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).',
          '[Docker port publishing](https://docs.docker.com/engine/network/port-publishing/) — default host addresses.',
          'Issues [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) and [288](https://github.com/thushan/olla/issues/288) — open reports.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM Review](/power-local-llm/litellm-review) — one gateway for many model APIs.',
          '[ClawRouter Review](/power-local-llm/clawrouter-review) — cost-based routing for agents.',
          '[Plano Review](/power-local-llm/plano-review) — an Envoy-based proxy for agent apps.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Olla Review: The Proxy Has No Built-In Client Login',
      description: 'Olla\'s docs say the LLM proxy has no built-in login or TLS, and its Docker image listens on all interfaces. Apache 2.0 load balancer for local models.',
      url: 'https://www.promptquorum.com/power-local-llm/olla-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Operators of self-hosted model servers',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Olla',
        },
        {
          '@type': 'Thing',
          name: 'LLM proxy',
        },
        {
          '@type': 'Thing',
          name: 'Load balancing',
        },
        {
          '@type': 'Thing',
          name: 'Apache License 2.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/olla-review',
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
          name: 'Olla Review',
          item: 'https://www.promptquorum.com/power-local-llm/olla-review',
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
    title: 'Olla im Test: Der Proxy hat keine eigene Anmeldung',
    seoTitle: 'Olla im Test: Der Proxy hat keine eigene Anmeldung',
    intro: 'Olla (nicht Ollama) ist ein quelloffener Proxy und Lastverteiler von TensorFoundry. Er steht vor selbst betriebenen Modellservern und leitet jede Anfrage an einen davon weiter. Grundlage dieses Beitrags sind Produktseite, README, Dokumentation, Konfigurationsdateien und Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat Olla nicht installiert oder getestet.',
    metaDescription: 'Laut Doku hat der LLM-Proxy Olla weder Anmeldung noch TLS, und das Docker-Image lauscht auf allen Schnittstellen. Apache 2.0, für lokale Modelle.',
    twitterDescription: 'Olla anhand der Quellen: ein Apache-2.0-Proxy und Lastverteiler für eigene Modellserver, laut Doku ohne Client-Anmeldung. Was zuerst einzustellen ist.',
    audience: 'Alle, die mehrere lokale Modellserver betreiben, eine gemeinsame Adresse mit Ausfallsicherung wollen und wissen möchten, was abzusichern ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla test',
    targetKeywords: [
      'olla test',
      'olla proxy',
      'olla load balancer',
      'olla llm',
      'olla ollama lastverteilung',
      'olla vs litellm',
      'lokaler llm proxy',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Olla ist ein kostenloser Proxy unter Apache 2.0, der mehrere Modellserver hinter einer Adresse bündelt und bei Ausfällen umschaltet.** **Laut Sicherheitsleitfaden gibt es weder eingebaute Authentifizierung noch TLS; klären Sie vor dem Start, wer Port 40114 erreicht.**',
    quickAnswerTop: {
      de: {
        question: 'Was macht Olla mit mehreren Ollama-Rechnern?',
        answer: 'Es verteilt die Anfragen auf sie. Jeder Server steht in einer Konfigurationsdatei; Olla prüft den Zustand, wählt ein Backend (standardmäßig mit den wenigsten Verbindungen) und versucht bei einem Verbindungsfehler ein anderes, laut [README](https://github.com/thushan/olla/blob/main/readme.md) und [Standardkonfiguration](https://github.com/thushan/olla/blob/main/config/config.yaml).',
        bullets: [
          'Auch andere Backends werden unterstützt, darunter LM Studio, vLLM, llama.cpp und SGLang.',
          'Sticky Sessions für längere Chats sind ausgeschaltet, bis Sie sie aktivieren.',
          'Cloud-APIs erreicht man über LiteLLM, das die README als Brücke empfiehlt.',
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
        label: 'Was Olla ist',
        anchor: 'what-is-olla',
      },
      {
        label: 'Olla beziehen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Erreichbarkeit und Datenfluss',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen',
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
            text: 'Olla ist ein Open-Source-Proxy, der Anfragen Ihrer Programme annimmt und jede an einen der eingetragenen Modellserver weitergibt.',
          },
          {
            type: 'plain-terms',
            text: 'Ihre Programme sprechen nur eine Adresse an; antwortet ein Rechner nicht, kann Olla die Anfrage an einen anderen mit dem Modell schicken.',
          },
        ],
        items: [
          'Version: 0.2.0, veröffentlicht am 24. November 2026 auf [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0); eine Warnung wegen veralteter Pflege ist daher nicht nötig.',
          'Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM und weitere OpenAI-kompatible Server.',
          'Zugriff: keine eingebaute Client-Authentifizierung und kein TLS; die Doku rät zu einem Reverse Proxy.',
          'Kosten und Lizenz: kostenlos unter Apache 2.0; Hardware oder Modellanbieter stellen Sie selbst.',
          'Anbieter: TensorFoundry Pty Ltd in Melbourne, Australien, laut [Datenschutzerklärung](https://tensorfoundry.io/legal/privacy).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Beitrag auf Quellenbasis. PromptQuorum hat Olla nicht ausgeführt; Tempo, Speicherbedarf und Umschaltverhalten sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        content: '**Olla fragt selbst nicht, wer anfragt. Diese Aufgabe muss das Netzwerk darum herum übernehmen.**',
        items: [
          'Keine Anmeldung: Der [Sicherheitsleitfaden](https://thushan.github.io/olla/configuration/practices/security/) nennt keine eingebaute Authentifizierung und sagt, Olla übernehme kein TLS; setzen Sie einen Reverse Proxy oder eine Firewall davor.',
          'Docker: Die Konfiguration des Images [lauscht auf allen Schnittstellen](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), und [Docker veröffentlicht Ports standardmäßig auf allen Host-Adressen](https://docs.docker.com/engine/network/port-publishing/). Nutzen Sie `-p 127.0.0.1:40114:40114`, wenn nur dieser Rechner zugreifen soll.',
          'Offene Meldung: Laut [Issue 214](https://github.com/thushan/olla/issues/214) deckt die Zugriffsregel des Dashboards die Status-, Health- und Metrik-Pfade nicht ab.',
          'Wiederholungen: Laut [Notizen zu v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) kann eine Anfrage auf einem zweiten Backend laufen, wenn das erste vor der Antwort abbricht; `proxy.retry.non_idempotent: false` schaltet das ab.',
          'Alternativen: [LiteLLM](/de/power-local-llm/litellm-review) für viele Cloud-APIs hinter einem Gateway, [ClawRouter](/de/power-local-llm/clawrouter-review) für kostenabhängige Modellwahl, [Plano](/de/power-local-llm/plano-review) für Agenten-Anwendungen.',
        ],
        note: 'Was diese Seite ergänzt: Anmeldung, Docker-Erreichbarkeit, Status-Pfade und Wiederholungen an einer Stelle. Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-olla',
        title: 'Was Olla ist',
        content: [
          '**Olla ist in Go geschrieben und läuft als ein Programm mit einer Konfigurationsdatei.** Es gibt zwei Proxy-Engines: Sherpa, als die einfachere beschrieben, und Olla mit Circuit Breakern und Verbindungspool.',
          'Es soll neben API-Gateways wie LiteLLM arbeiten und sie nicht ersetzen. Der Code liegt unter [github.com/thushan/olla](https://github.com/thushan/olla), die Dokumentation unter [thushan.github.io/olla](https://thushan.github.io/olla/) und die Produktseite bei [tensorfoundry.io](https://tensorfoundry.io/products/olla).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Olla beziehen',
        content: [
          '**Olla wird per Skript installiert, als Docker-Image gestartet oder aus einem Release-Archiv entpackt.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Installationsskript',
            Bezugsweg: '[Befehl in der README](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            Option: 'Docker',
            Bezugsweg: '`ghcr.io/thushan/olla`, [Startbefehl](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            Option: 'Archive',
            Bezugsweg: '[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            Option: 'Go-Werkzeuge',
            Bezugsweg: '`go install`, ohne die Dashboard-Oberfläche',
          },
          {
            Option: 'Website',
            Bezugsweg: '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsweg: '[Gilt für die Website](https://tensorfoundry.io/legal/privacy)',
          },
          {
            Option: 'Quellcode',
            Bezugsweg: '[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0',
          },
        ],
        note: 'Laut den Notizen zu v0.2.0 brauchen die macOS-Programme macOS 13 oder neuer.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Diese Punkte stammen aus README, Release-Notizen und Konfigurationsdateien; keiner wurde getestet.**',
        ],
        items: [
          '**Lastverteilung.** Standard ist die Wahl nach den wenigsten Verbindungen; Round-Robin und Priorität sind möglich.',
          '**Ausfallsicherung.** Health-Checks, Circuit Breaker und erneuter Versuch auf einem anderen Backend bei Verbindungsfehlern.',
          '**API-Pfade.** OpenAI-artige Routen und eine Anthropic-Messages-Route mit Durchleitung oder Übersetzung.',
          '**Modellliste.** Modellerkennung und ein gemeinsamer Katalog je Anbietertyp.',
          '**Dashboard.** Eine reine Leseansicht unter `/internal/ui/`, in der Standardkonfiguration auf lokale Adressen begrenzt.',
          '**Speicherbedarf.** Laut Anbieter unter 50 MB RAM; hier nicht gemessen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Erreichbarkeit und Datenfluss',
        content: [
          '**Prompts laufen durch Olla zum gewählten Backend; wo sie landen, hängt von den eingetragenen Servern ab.** Sind nur eigene Rechner eingetragen, geht der Modellverkehr an diese; ein LiteLLM- oder anderer entfernter Endpunkt leitet ihn nach außen.',
          'Außerhalb von Docker bindet die [Standardkonfiguration](https://github.com/thushan/olla/blob/main/config/config.yaml) an localhost, begrenzt auf 1000 Anfragen pro Minute insgesamt und 100 je Adresse und lässt CORS aus. Die [Dashboard-Seite](https://thushan.github.io/olla/configuration/dashboard/) und die Konfiguration beschreiben die Zugriffsregeln; ein Reverse Proxy auf demselben Host hebelt die Nur-lokal-Prüfung aus.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Tempo und Speicher.** Hier wurde nichts ausgeführt oder gemessen.',
          '**Ausgehende Verbindungen.** Ob Olla selbst andere Dienste kontaktiert, wurde nicht untersucht.',
          '**Offene Routing-Meldung.** [Issue 220](https://github.com/thushan/olla/issues/220), gemeldet für Version 0.0.28, beschreibt Anfragen, die gelegentlich ein Backend ohne das Modell erreichen; ob 0.2.0 das noch tut, wurde nicht geprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Unterschied: 'Gateway für 100+ Cloud- und lokale APIs',
          },
          {
            App: '[ClawRouter](/de/power-local-llm/clawrouter-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Unterschied: 'Wählt je Anfrage ein Modell nach Kosten',
          },
          {
            App: '[Plano](/de/power-local-llm/plano-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Freemium / Apache 2.0',
            Unterschied: 'Envoy-basierter Proxy für Agenten-Apps',
          },
        ],
        note: 'Prüfen Sie vor der Wahl den aktuellen Stand jedes Projekts; keines wurde gegen Olla getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Olla dasselbe wie Ollama?',
            a: 'Nein. Ollama führt Modelle auf einem Rechner aus; Olla ist ein eigener Proxy, der Anfragen an einen oder mehrere Ollama-Server und andere Backends schicken kann.',
          },
          {
            q: 'Führt Olla selbst Modelle aus?',
            a: 'Nein. Es leitet Anfragen an die eingerichteten Modellserver weiter.',
          },
          {
            q: 'Können Clients im Claude-Stil es nutzen?',
            a: 'Die README zeigt eine Anthropic-Messages-Route unter /olla/anthropic/, durchgereicht bei nativer Unterstützung und sonst übersetzt.',
          },
          {
            q: 'Wird die maximale Kontextlänge für jedes Backend angezeigt?',
            a: 'Laut [Issue 288](https://github.com/thushan/olla/issues/288) nicht: Bei llama.cpp-Endpunkten bleibt sie in Version 0.2.0 leer.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Olla passt zu allen, die schon mehrere Modellserver betreiben und eine Adresse mit Health-Checks und Ausfallsicherung wollen. Setzen Sie eine Zugriffskontrolle davor: Eine eigene Client-Anmeldung gibt es nicht, und beim Docker-Image sollte die Port-Bindung bewusst gewählt werden. Die Versionsnummer liegt noch unter 1.0, und getestet wurde hier nicht.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Produktseite](https://tensorfoundry.io/products/olla) und [Datenschutzerklärung](https://tensorfoundry.io/legal/privacy) — Anbieter und Beschreibung, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/thushan/olla/blob/main/readme.md) — Backends, Routen, Plattformen und Installation.',
          '[Release v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) — veröffentlicht am 24. November 2026.',
          '[Sicherheitsleitfaden](https://thushan.github.io/olla/configuration/practices/security/), [Standardkonfiguration](https://github.com/thushan/olla/blob/main/config/config.yaml) und [Container-Skript](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).',
          '[Docker-Portfreigabe](https://docs.docker.com/engine/network/port-publishing/) — voreingestellte Host-Adressen.',
          'Issues [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) und [288](https://github.com/thushan/olla/issues/288) — offene Meldungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LiteLLM im Test](/de/power-local-llm/litellm-review) — ein Gateway für viele Modell-APIs.',
          '[ClawRouter im Test](/de/power-local-llm/clawrouter-review) — kostenbasiertes Routing für Agenten.',
          '[Plano im Test](/de/power-local-llm/plano-review) — ein Envoy-basierter Proxy für Agenten-Apps.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — alle Werkzeuge für lokale KI.',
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
    title: 'Olla: el proxy no trae inicio de sesión para clientes',
    seoTitle: 'Olla: el proxy no trae inicio de sesión para clientes',
    intro: 'Olla (no confundir con Ollama) es un proxy y balanceador de carga de código abierto de TensorFoundry que se coloca delante de servidores de modelos propios y envía cada petición a uno de ellos. Este análisis se basa en la página del producto, el README, la documentación, los archivos de configuración y las incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Olla.',
    metaDescription: 'Según su documentación, el proxy Olla no tiene autenticación ni TLS, y la imagen Docker escucha en todas las interfaces. Apache 2.0, modelos locales.',
    twitterDescription: 'Olla según sus fuentes: proxy y balanceador Apache 2.0 para servidores de modelos propios, sin autenticación de clientes. Qué ajustar primero.',
    audience: 'Quienes ejecutan más de un servidor de modelos locales, quieren una sola dirección con conmutación ante fallos y saber qué proteger.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla análisis',
    targetKeywords: [
      'olla análisis',
      'olla proxy',
      'olla balanceador de carga',
      'olla llm',
      'olla ollama balanceo',
      'olla vs litellm',
      'proxy llm local',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Olla es un proxy gratuito con licencia Apache 2.0 que reúne varios servidores de modelos en una sola dirección y conmuta entre ellos si fallan.** **Su guía de seguridad indica que no hay autenticación ni TLS integrados: decide quién llega al puerto 40114 antes de ejecutarlo.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué hace Olla con varios equipos con Ollama?',
        answer: 'Reparte las peticiones entre ellos. Cada servidor se anota en un archivo de configuración; Olla comprueba su estado, elige un backend (el de menos conexiones por defecto) y prueba otro si falla la conexión, según el [README](https://github.com/thushan/olla/blob/main/readme.md) y la [configuración por defecto](https://github.com/thushan/olla/blob/main/config/config.yaml).',
        bullets: [
          'También admite otros backends, como LM Studio, vLLM, llama.cpp y SGLang.',
          'Las sesiones persistentes para chats largos vienen desactivadas hasta que las actives.',
          'A las API en la nube se llega mediante LiteLLM, que el README recomienda como puente.',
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
        label: 'Qué es Olla',
        anchor: 'what-is-olla',
      },
      {
        label: 'Cómo obtener Olla',
        anchor: 'get-it',
      },
      {
        label: 'Funciones según las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Exposición y flujo de datos',
        anchor: 'privacy',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'Olla es un proxy de código abierto que recibe las peticiones de tus aplicaciones y reenvía cada una a uno de los servidores de modelos que hayas anotado.',
          },
          {
            type: 'plain-terms',
            text: 'Tus aplicaciones hablan con una sola dirección; si un equipo deja de responder, Olla puede enviar la petición a otro que tenga el modelo.',
          },
        ],
        items: [
          'Versión: 0.2.0, publicada el 24 de noviembre de 2026 en [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0), así que no corresponde un aviso de proyecto abandonado.',
          'Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM y otros servidores compatibles con OpenAI.',
          'Acceso: sin autenticación de clientes ni TLS integrados; la documentación recomienda un proxy inverso.',
          'Coste y licencia: gratis bajo Apache 2.0; el hardware o el proveedor de modelos corren de tu cuenta.',
          'Empresa: TensorFoundry Pty Ltd, en Melbourne (Australia), según su [política de privacidad](https://tensorfoundry.io/legal/privacy).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes. PromptQuorum no ha ejecutado Olla, así que no se evalúan velocidad, memoria ni conmutación ante fallos.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**Olla no pregunta quién llama, así que de esa tarea tiene que ocuparse la red que lo rodea.**',
        items: [
          'Sin inicio de sesión: la [guía de seguridad](https://thushan.github.io/olla/configuration/practices/security/) no recoge autenticación integrada y señala que Olla no gestiona TLS; pon delante un proxy inverso o un cortafuegos.',
          'Docker: la configuración de la imagen [escucha en todas las interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), y [Docker publica los puertos en todas las direcciones del equipo](https://docs.docker.com/engine/network/port-publishing/) por defecto. Usa `-p 127.0.0.1:40114:40114` si solo debe acceder este equipo.',
          'Informe abierto: la [incidencia 214](https://github.com/thushan/olla/issues/214) indica que la política de acceso del panel no cubre las rutas de estado, salud y métricas.',
          'Reintentos: según las [notas de la v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), una petición puede ejecutarse en un segundo backend si el primero cierra antes de responder; `proxy.retry.non_idempotent: false` lo desactiva.',
          'Alternativas: [LiteLLM](/es/power-local-llm/litellm-review) para muchas API en la nube tras una pasarela, [ClawRouter](/es/power-local-llm/clawrouter-review) para elegir modelo según el coste, [Plano](/es/power-local-llm/plano-review) para aplicaciones de agentes.',
        ],
        note: 'Lo que añade esta página: inicio de sesión, exposición en Docker, rutas de estado y reintentos en un solo lugar. Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-olla',
        title: 'Qué es Olla',
        content: [
          '**Olla está escrito en Go y se ejecuta como un solo programa con un archivo de configuración.** Ofrece dos motores de proxy: Sherpa, descrito como el más sencillo, y Olla, que añade cortacircuitos y reutilización de conexiones.',
          'Está pensado para convivir con pasarelas como LiteLLM, no para sustituirlas. El código está en [github.com/thushan/olla](https://github.com/thushan/olla), la documentación en [thushan.github.io/olla](https://thushan.github.io/olla/) y la página del producto en [tensorfoundry.io](https://tensorfoundry.io/products/olla).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtener Olla',
        content: [
          '**Olla se instala con un script, se ejecuta como imagen Docker o se descomprime desde un archivo de la versión.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Script de instalación',
            'Cómo obtenerlo': '[Orden en el README](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`ghcr.io/thushan/olla`, [orden de arranque](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            'Opción': 'Archivos',
            'Cómo obtenerlo': '[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            'Opción': 'Herramientas de Go',
            'Cómo obtenerlo': '`go install`, sin la interfaz del panel',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Se refiere al sitio web](https://tensorfoundry.io/legal/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0',
          },
        ],
        note: 'Según las notas de la v0.2.0, los binarios de macOS requieren macOS 13 o posterior.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Estos puntos proceden del README, las notas de versión y la configuración; no se ha probado ninguno.**',
        ],
        items: [
          '**Balanceo de carga.** Por defecto elige el backend con menos conexiones; también hay round-robin y prioridad.',
          '**Conmutación y estado.** Comprobaciones de salud, cortacircuitos y reintento en otro backend si falla la conexión.',
          '**Rutas de API.** Rutas al estilo OpenAI y una ruta Anthropic Messages que reenvía o traduce.',
          '**Lista de modelos.** Descubrimiento de modelos y catálogo conjunto por tipo de proveedor.',
          '**Panel.** Vista de solo lectura en `/internal/ui/`, limitada a direcciones locales en la configuración por defecto.',
          '**Consumo.** El fabricante afirma que funciona con menos de 50 MB de RAM; aquí no se midió.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Exposición y flujo de datos',
        content: [
          '**Los prompts pasan por Olla hasta el backend elegido, así que su destino depende de los servidores que anotes.** Si solo figuran tus equipos, el tráfico del modelo va a ellos; un LiteLLM u otro endpoint remoto lo saca fuera.',
          'Fuera de Docker, la [configuración por defecto](https://github.com/thushan/olla/blob/main/config/config.yaml) escucha en localhost, limita a 1000 peticiones por minuto en total y 100 por dirección, y deja CORS desactivado. La [página del panel](https://thushan.github.io/olla/configuration/dashboard/) y la configuración describen las reglas de acceso; un proxy inverso en el mismo equipo anula la comprobación de solo local.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y memoria.** Aquí no se ejecutó ni se midió nada.',
          '**Conexiones salientes.** No se inspeccionó si Olla contacta por sí mismo con otros servicios.',
          '**Informe de enrutado abierto.** La [incidencia 220](https://github.com/thushan/olla/issues/220), sobre la versión 0.0.28, describe peticiones que a veces llegan a un backend sin el modelo; no se comprobó si la 0.2.0 sigue haciéndolo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia',
        ],
        rows: [
          {
            App: '[LiteLLM](/es/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            Diferencia: 'Pasarela para más de 100 API en la nube y locales',
          },
          {
            App: '[ClawRouter](/es/power-local-llm/clawrouter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            Diferencia: 'Elige modelo por petición según el coste',
          },
          {
            App: '[Plano](/es/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Freemium / Apache 2.0',
            Diferencia: 'Proxy basado en Envoy para agentes',
          },
        ],
        note: 'Consulta la versión actual de cada proyecto antes de elegir; ninguno se probó frente a Olla.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Olla es lo mismo que Ollama?',
            a: 'No. Ollama ejecuta modelos en un equipo; Olla es un proxy aparte que puede enviar peticiones a uno o varios servidores Ollama y a otros backends.',
          },
          {
            q: '¿Olla ejecuta modelos?',
            a: 'No. Reenvía las peticiones a los servidores de modelos que configures.',
          },
          {
            q: '¿Pueden usarlo clientes al estilo Claude?',
            a: 'El README muestra una ruta Anthropic Messages en /olla/anthropic/, reenviada tal cual si el backend la admite y traducida en los demás.',
          },
          {
            q: '¿Se muestra la longitud máxima de contexto en todos los backends?',
            a: 'No según la [incidencia 288](https://github.com/thushan/olla/issues/288), que informa de que con llama.cpp queda vacía en la versión 0.2.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Olla encaja con quienes ya tienen varios servidores de modelos y quieren una sola dirección con comprobaciones de salud y conmutación. Pon delante un control de acceso: no trae inicio de sesión para clientes y la imagen Docker requiere elegir bien la publicación del puerto. La versión sigue por debajo de 1.0 y aquí no se ha probado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página del producto](https://tensorfoundry.io/products/olla) y [política de privacidad](https://tensorfoundry.io/legal/privacy) — empresa y descripción, leídas el 25 de diciembre de 2026.',
          '[README](https://github.com/thushan/olla/blob/main/readme.md) — backends, rutas, plataformas e instalación.',
          '[Versión v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) — publicada el 24 de noviembre de 2026.',
          '[Guía de seguridad](https://thushan.github.io/olla/configuration/practices/security/), [configuración por defecto](https://github.com/thushan/olla/blob/main/config/config.yaml) y [script del contenedor](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).',
          '[Publicación de puertos en Docker](https://docs.docker.com/engine/network/port-publishing/) — direcciones por defecto.',
          'Incidencias [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) y [288](https://github.com/thushan/olla/issues/288) — informes abiertos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LiteLLM](/es/power-local-llm/litellm-review) — una pasarela para muchas API de modelos.',
          '[Análisis de ClawRouter](/es/power-local-llm/clawrouter-review) — enrutado por coste para agentes.',
          '[Análisis de Plano](/es/power-local-llm/plano-review) — proxy basado en Envoy para agentes.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Olla : le proxy n\'authentifie pas les clients lui-même',
    seoTitle: 'Olla : le proxy n\'authentifie pas les clients lui-même',
    intro: 'Olla (à ne pas confondre avec Ollama) est un proxy et répartiteur de charge open source de TensorFoundry, placé devant des serveurs de modèles auto-hébergés, qui envoie chaque requête à l\'un d\'eux. Cet article s\'appuie sur la page produit, le README, la documentation, les fichiers de configuration et le suivi des tickets, lus le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Olla.',
    metaDescription: 'D\'après sa documentation, le proxy Olla n\'a ni authentification ni TLS, et l\'image Docker écoute sur toutes les interfaces. Apache 2.0, local.',
    twitterDescription: 'Olla d\'après ses sources : proxy et répartiteur Apache 2.0 pour serveurs de modèles, sans authentification des clients. Que régler d\'abord.',
    audience: 'Celles et ceux qui exploitent plusieurs serveurs de modèles locaux, veulent une adresse unique avec bascule et savoir quoi sécuriser.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla avis',
    targetKeywords: [
      'olla avis',
      'olla proxy',
      'olla répartiteur de charge',
      'olla llm',
      'olla ollama load balancing',
      'olla vs litellm',
      'proxy llm local',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Olla est un proxy gratuit sous licence Apache 2.0 qui réunit plusieurs serveurs de modèles derrière une seule adresse et bascule de l\'un à l\'autre.** **Son guide de sécurité indique l\'absence d\'authentification et de TLS intégrés : décidez qui atteint le port 40114 avant de le lancer.**',
    quickAnswerTop: {
      fr: {
        question: 'Que fait Olla avec plusieurs machines Ollama ?',
        answer: 'Il répartit les requêtes entre elles. Chaque serveur est déclaré dans un fichier de configuration ; Olla vérifie leur état, choisit un backend (le moins chargé en connexions par défaut) et en essaie un autre si la connexion échoue, selon le [README](https://github.com/thushan/olla/blob/main/readme.md) et la [configuration par défaut](https://github.com/thushan/olla/blob/main/config/config.yaml).',
        bullets: [
          'D\'autres backends sont pris en charge, dont LM Studio, vLLM, llama.cpp et SGLang.',
          'Les sessions persistantes pour les longues conversations restent désactivées tant que vous ne les activez pas.',
          'Les API cloud passent par LiteLLM, que le README recommande comme passerelle.',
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
        label: 'Avant d\'installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Ce qu\'est Olla',
        anchor: 'what-is-olla',
      },
      {
        label: 'Obtenir Olla',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions selon les sources',
        anchor: 'key-features',
      },
      {
        label: 'Exposition et flux de données',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n\'avons pas vérifié',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives',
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
            text: 'Olla est un proxy open source qui reçoit les requêtes de vos applications et transmet chacune à l\'un des serveurs de modèles déclarés.',
          },
          {
            type: 'plain-terms',
            text: 'Vos applications parlent à une seule adresse ; si une machine ne répond plus, Olla peut envoyer la requête à une autre qui sert le modèle.',
          },
        ],
        items: [
          'Version : 0.2.0, publiée le 24 novembre 2026 sur [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0), aucun avertissement de projet délaissé ne s\'applique donc.',
          'Backends : Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM et d\'autres serveurs compatibles OpenAI.',
          'Accès : ni authentification des clients ni TLS intégrés ; la documentation renvoie à un reverse proxy.',
          'Coût et licence : gratuit sous Apache 2.0 ; le matériel ou le fournisseur de modèles reste à votre charge.',
          'Éditeur : TensorFoundry Pty Ltd, à Melbourne (Australie), selon sa [politique de confidentialité](https://tensorfoundry.io/legal/privacy).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Article établi à partir des sources. PromptQuorum n\'a pas exécuté Olla : vitesse, mémoire et bascule ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer',
        content: '**Olla ne demande pas qui l\'appelle : c\'est au réseau qui l\'entoure de s\'en charger.**',
        items: [
          'Pas de connexion : le [guide de sécurité](https://thushan.github.io/olla/configuration/practices/security/) ne mentionne aucune authentification intégrée et indique qu\'Olla ne gère pas TLS ; placez devant un reverse proxy ou un pare-feu.',
          'Docker : la configuration de l\'image [écoute sur toutes les interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), et [Docker publie les ports sur toutes les adresses de l\'hôte](https://docs.docker.com/engine/network/port-publishing/) par défaut. Utilisez `-p 127.0.0.1:40114:40114` si seule cette machine doit y accéder.',
          'Ticket ouvert : le [ticket 214](https://github.com/thushan/olla/issues/214) indique que la règle d\'accès du tableau de bord ne couvre pas les routes d\'état, de santé et de métriques.',
          'Nouvelles tentatives : selon les [notes de la v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), une requête peut s\'exécuter sur un second backend si le premier coupe avant de répondre ; `proxy.retry.non_idempotent: false` le désactive.',
          'Alternatives : [LiteLLM](/fr/power-local-llm/litellm-review) pour de nombreuses API cloud derrière une passerelle, [ClawRouter](/fr/power-local-llm/clawrouter-review) pour choisir le modèle selon le coût, [Plano](/fr/power-local-llm/plano-review) pour les applications à agents.',
        ],
        note: 'Ce que cette page ajoute : connexion, exposition sous Docker, routes d\'état et nouvelles tentatives au même endroit. Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-olla',
        title: 'Ce qu\'est Olla',
        content: [
          '**Olla est écrit en Go et s\'exécute en un seul programme avec un fichier de configuration.** Il propose deux moteurs de proxy : Sherpa, présenté comme le plus simple, et Olla, qui ajoute coupe-circuits et mise en commun des connexions.',
          'Il est conçu pour fonctionner à côté de passerelles comme LiteLLM, sans les remplacer. Le code est sur [github.com/thushan/olla](https://github.com/thushan/olla), la documentation sur [thushan.github.io/olla](https://thushan.github.io/olla/) et la page produit sur [tensorfoundry.io](https://tensorfoundry.io/products/olla).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Olla',
        content: [
          '**Olla s\'installe par script, se lance comme image Docker ou se décompresse depuis une archive de version.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Script d\'installation',
            'Comment l’obtenir': '[Commande dans le README](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '`ghcr.io/thushan/olla`, [commande de lancement](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            Option: 'Archives',
            'Comment l’obtenir': '[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            Option: 'Outils Go',
            'Comment l’obtenir': '`go install`, sans l\'interface du tableau de bord',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Porte sur le site web](https://tensorfoundry.io/legal/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0',
          },
        ],
        note: 'Selon les notes de la v0.2.0, les binaires macOS exigent macOS 13 ou plus récent.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions selon les sources',
        content: [
          '**Ces points viennent du README, des notes de version et de la configuration ; aucun n\'a été testé.**',
        ],
        items: [
          '**Répartition de charge.** Par défaut, le backend ayant le moins de connexions ; round-robin et priorité sont possibles.',
          '**Bascule et état.** Contrôles de santé, coupe-circuits et nouvel essai sur un autre backend en cas d\'échec de connexion.',
          '**Routes d\'API.** Routes de type OpenAI et une route Anthropic Messages, transmise ou traduite.',
          '**Liste des modèles.** Découverte des modèles et catalogue commun par type de fournisseur.',
          '**Tableau de bord.** Vue en lecture seule sur `/internal/ui/`, limitée aux adresses locales dans la configuration par défaut.',
          '**Empreinte.** L\'éditeur indique moins de 50 Mo de RAM ; rien n\'a été mesuré ici.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Exposition et flux de données',
        content: [
          '**Les prompts traversent Olla jusqu\'au backend choisi : leur destination dépend des serveurs que vous déclarez.** Si seules vos machines figurent, le trafic du modèle va vers elles ; un LiteLLM ou un autre point d\'accès distant le fait sortir.',
          'Hors Docker, la [configuration par défaut](https://github.com/thushan/olla/blob/main/config/config.yaml) écoute sur localhost, limite à 1000 requêtes par minute au total et 100 par adresse, et laisse CORS désactivé. La [page du tableau de bord](https://thushan.github.io/olla/configuration/dashboard/) et la configuration décrivent les règles d\'accès ; un reverse proxy sur le même hôte met en échec le contrôle « local uniquement ».',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas vérifié',
        items: [
          '**Vitesse et mémoire.** Rien n\'a été exécuté ni mesuré.',
          '**Connexions sortantes.** Nous n\'avons pas examiné si Olla contacte lui-même d\'autres services.',
          '**Signalement de routage ouvert.** Le [ticket 220](https://github.com/thushan/olla/issues/220), déposé pour la version 0.0.28, décrit des requêtes atteignant parfois un backend sans le modèle ; nous n\'avons pas vérifié si la 0.2.0 le fait encore.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence',
        ],
        rows: [
          {
            App: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence': 'Passerelle pour plus de 100 API',
          },
          {
            App: '[ClawRouter](/fr/power-local-llm/clawrouter-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence': 'Choisit un modèle par requête selon le coût',
          },
          {
            App: '[Plano](/fr/power-local-llm/plano-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Freemium / Apache 2.0',
            'Différence': 'Proxy basé sur Envoy pour agents',
          },
        ],
        note: 'Vérifiez la version actuelle de chaque projet avant de choisir ; aucun n\'a été testé face à Olla.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Olla et Ollama, est-ce la même chose ?',
            a: 'Non. Ollama exécute des modèles sur une machine ; Olla est un proxy distinct qui peut envoyer des requêtes vers un ou plusieurs serveurs Ollama et d\'autres backends.',
          },
          {
            q: 'Olla exécute-t-il des modèles ?',
            a: 'Non. Il transmet les requêtes aux serveurs de modèles configurés.',
          },
          {
            q: 'Les clients de type Claude peuvent-ils l\'utiliser ?',
            a: 'Le README montre une route Anthropic Messages sur /olla/anthropic/, transmise telle quelle si le backend la gère et traduite sinon.',
          },
          {
            q: 'La longueur de contexte maximale s\'affiche-t-elle pour tous les backends ?',
            a: 'Non d\'après le [ticket 288](https://github.com/thushan/olla/issues/288), qui signale qu\'elle reste vide avec llama.cpp en version 0.2.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Olla convient à celles et ceux qui exploitent déjà plusieurs serveurs de modèles et veulent une adresse unique avec contrôles de santé et bascule. Placez un contrôle d\'accès devant : il n\'authentifie pas lui-même les clients, et l\'image Docker demande de choisir la publication du port. La version reste sous 1.0 et n\'a pas été testée ici.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit](https://tensorfoundry.io/products/olla) et [politique de confidentialité](https://tensorfoundry.io/legal/privacy) — éditeur et description, lues le 25 décembre 2026.',
          '[README](https://github.com/thushan/olla/blob/main/readme.md) — backends, routes, plateformes et installation.',
          '[Version v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) — publiée le 24 novembre 2026.',
          '[Guide de sécurité](https://thushan.github.io/olla/configuration/practices/security/), [configuration par défaut](https://github.com/thushan/olla/blob/main/config/config.yaml) et [script du conteneur](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).',
          '[Publication de ports Docker](https://docs.docker.com/engine/network/port-publishing/) — adresses par défaut.',
          'Tickets [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) et [288](https://github.com/thushan/olla/issues/288) — signalements ouverts.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur LiteLLM](/fr/power-local-llm/litellm-review) — une passerelle pour de nombreuses API de modèles.',
          '[Avis sur ClawRouter](/fr/power-local-llm/clawrouter-review) — routage selon le coût pour agents.',
          '[Avis sur Plano](/fr/power-local-llm/plano-review) — un proxy basé sur Envoy pour agents.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory) — le catalogue complet des outils d\'IA locale.',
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
    title: 'Ollaレビュー：プロキシに利用者認証は内蔵されていない',
    seoTitle: 'Ollaレビュー：プロキシに利用者認証は内蔵されていない',
    intro: 'Olla（Ollamaとは別物）は、TensorFoundryのオープンソースのプロキシ兼ロードバランサーです。自分で運用するモデルサーバーの前に置き、リクエストを1台ずつに振り分けます。本記事は製品ページ、README、ドキュメント、設定ファイル、Issueを2026年12月25日に読んでまとめたもので、PromptQuorumはOllaを導入・検証していません。',
    metaDescription: '公式文書によると、LLMプロキシのOllaには認証もTLSも内蔵されておらず、Dockerイメージは全インターフェースで待ち受けます。Apache 2.0のロードバランサーで、ローカルモデル向けです。',
    twitterDescription: '出典に基づくOlla紹介。自前のモデルサーバー向けのApache 2.0プロキシで、利用者認証は内蔵されていません。最初に設定すべき点をまとめます。',
    audience: '複数のローカルモデルサーバーを動かし、窓口を一つにして障害時に切り替えたい人、何を保護すべきか知りたい人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla レビュー',
    targetKeywords: [
      'olla レビュー',
      'olla プロキシ',
      'olla ロードバランサー',
      'olla llm',
      'olla ollama 負荷分散',
      'olla litellm 比較',
      'ローカル llm プロキシ',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Ollaは、複数のモデルサーバーを一つのアドレスにまとめ、障害時に切り替えるApache 2.0ライセンスの無料プロキシです。** **セキュリティ文書によると認証もTLSも内蔵されていないため、起動前にポート40114へ誰が届くかを決めてください。**',
    quickAnswerTop: {
      ja: {
        question: 'Ollamaのマシンが複数ある場合、Ollaは何をしますか？',
        answer: 'リクエストを各マシンに振り分けます。サーバーは一つの設定ファイルに並べ、Ollaは稼働状況を確認して接続先を選び（既定は接続数が最少のもの）、接続に失敗すれば別の接続先を試します。[README](https://github.com/thushan/olla/blob/main/readme.md)と[既定の設定](https://github.com/thushan/olla/blob/main/config/config.yaml)に記載されています。',
        bullets: [
          'LM Studio、vLLM、llama.cpp、SGLangなど他の接続先にも対応します。',
          '長い会話向けのスティッキーセッションは、有効にするまでオフです。',
          'クラウドAPIには、READMEが橋渡しとして勧めるLiteLLMを経由して接続します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '早わかり',
        anchor: 'quick-answer',
      },
      {
        label: '導入前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Ollaとは',
        anchor: 'what-is-olla',
      },
      {
        label: 'Ollaの入手方法',
        anchor: 'get-it',
      },
      {
        label: '出典にある機能',
        anchor: 'key-features',
      },
      {
        label: '公開範囲とデータの流れ',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '代わりの候補',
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
            text: 'Ollaは、アプリからのリクエストを受け取り、登録したモデルサーバーのいずれかへ転送するオープンソースのプロキシです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリの接続先は一つで済み、あるマシンが応答しなくなっても、そのモデルを持つ別のマシンへ送れます。',
          },
        ],
        items: [
          'リリース：バージョン0.2.0（2026年11月24日、[GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0)）。更新停止の警告は不要です。',
          '接続先：Ollama、LM Studio、vLLM、llama.cpp、SGLang、LiteLLMなどOpenAI互換サーバー。',
          'アクセス：利用者認証もTLSも内蔵されず、文書はリバースプロキシの利用を案内しています。',
          '費用とライセンス：Apache 2.0で無料。ハードウェアやモデル提供元は自分で用意します。',
          '開発元：[プライバシーポリシー](https://tensorfoundry.io/legal/privacy)によると、オーストラリア・メルボルンのTensorFoundry Pty Ltd。',
        ],
        callouts: [
          {
            type: 'note',
            text: '出典に基づくレビューです。Ollaは実行していないため、速度、メモリ使用量、切り替えの挙動は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '導入前に',
        content: '**Ollaは呼び出し元を確認しないので、その役目は周囲のネットワークが担う必要があります。**',
        items: [
          '認証なし：[セキュリティ文書](https://thushan.github.io/olla/configuration/practices/security/)は認証を内蔵していないこと、TLSを扱わないことを示しています。前段にリバースプロキシかファイアウォールを置いてください。',
          'Docker：イメージの設定は[全インターフェースで待ち受け](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)、[Dockerは既定でホストの全アドレスにポートを公開します](https://docs.docker.com/engine/network/port-publishing/)。このマシンだけに限るなら`-p 127.0.0.1:40114:40114`を使います。',
          '未解決の報告：[Issue 214](https://github.com/thushan/olla/issues/214)は、状態・稼働確認・指標の各パスがダッシュボードのアクセス制御の対象外だと述べています。',
          '再試行：[v0.2.0の説明](https://github.com/thushan/olla/releases/tag/v0.2.0)によると、最初の接続先が応答前に切断すると、別の接続先で実行されることがあります。`proxy.retry.non_idempotent: false`で無効にできます。',
          '代わりの候補：多数のクラウドAPIを束ねるなら[LiteLLM](/ja/power-local-llm/litellm-review)、費用でモデルを選ぶなら[ClawRouter](/ja/power-local-llm/clawrouter-review)、エージェント向けなら[Plano](/ja/power-local-llm/plano-review)。',
        ],
        note: 'このページの要点：認証、Dockerの公開範囲、状態パス、再試行を一か所にまとめました。2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-olla',
        title: 'Ollaとは',
        content: [
          '**OllaはGoで書かれ、一つの設定ファイルを持つ単一のプログラムとして動きます。** プロキシエンジンは2種類で、簡素とされるSherpaと、サーキットブレーカーや接続プールを備えるOllaがあります。',
          'LiteLLMのようなAPIゲートウェイを置き換えるのではなく、併用する設計です。コードは[github.com/thushan/olla](https://github.com/thushan/olla)、文書は[thushan.github.io/olla](https://thushan.github.io/olla/)、製品ページは[tensorfoundry.io](https://tensorfoundry.io/products/olla)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Ollaの入手方法',
        content: [
          '**Ollaは、スクリプトでの導入、Dockerイメージの実行、リリースのアーカイブ展開で使えます。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': '導入スクリプト',
            '入手先': '[READMEのコマンド](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            '方法': 'Docker',
            '入手先': '`ghcr.io/thushan/olla`、[実行コマンド](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            '方法': 'アーカイブ',
            '入手先': '[macOS・Windows・Linux・FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            '方法': 'Goツール',
            '入手先': '`go install`（ダッシュボード画面は含まれません）',
          },
          {
            '方法': 'ウェブサイト',
            '入手先': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            '方法': 'プライバシー方針',
            '入手先': '[ウェブサイトが対象](https://tensorfoundry.io/legal/privacy)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[github.com/thushan/olla](https://github.com/thushan/olla)、Apache 2.0',
          },
        ],
        note: 'v0.2.0の説明によると、macOS版はmacOS 13以降が必要です。',
      },
      features: {
        id: 'key-features',
        title: '出典にある機能',
        content: [
          '**以下はREADME、リリースの説明、設定ファイルに基づく内容で、検証はしていません。**',
        ],
        items: [
          '**負荷分散。** 既定は接続数が最少の接続先です。ラウンドロビンと優先順位も選べます。',
          '**切り替えと稼働確認。** ヘルスチェック、サーキットブレーカー、接続失敗時の別の接続先への再試行。',
          '**APIのパス。** OpenAI形式の経路と、そのまま転送または変換するAnthropic Messagesの経路。',
          '**モデル一覧。** モデルの自動検出と、提供元の種類ごとのまとめ表示。',
          '**ダッシュボード。** `/internal/ui/`の閲覧専用画面。既定の設定ではローカルのアドレスに限定されます。',
          '**使用量。** 開発元はRAM 50MB未満で動くとしていますが、本記事では測定していません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '公開範囲とデータの流れ',
        content: [
          '**プロンプトはOllaを経て選ばれた接続先へ渡るため、行き先は登録したサーバー次第です。** 自分のマシンだけなら通信はそこに向かい、LiteLLMなど外部の接続先があれば外に出ます。',
          'Docker以外では、[既定の設定](https://github.com/thushan/olla/blob/main/config/config.yaml)はlocalhostで待ち受け、リクエストを全体で毎分1000件、アドレスごとに100件に制限し、CORSは無効です。[ダッシュボードの文書](https://thushan.github.io/olla/configuration/dashboard/)と設定にアクセス規則が書かれています。同じホスト上のリバースプロキシを通すと、ローカル限定の判定は働きません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**速度とメモリ。** 実行も測定もしていません。',
          '**外向きの通信。** Olla自体が他のサービスへ接続するかは調べていません。',
          '**振り分けの未解決報告。** [Issue 220](https://github.com/thushan/olla/issues/220)はバージョン0.0.28について、モデルを持たない接続先へ届くことがあると報告しています。0.2.0で再現するかは未確認です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '代わりの候補',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '違い',
        ],
        rows: [
          {
            'アプリ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': 'フリーミアム／MIT',
            '違い': '100超のAPIをまとめるゲートウェイ',
          },
          {
            'アプリ': '[ClawRouter](/ja/power-local-llm/clawrouter-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': 'フリーミアム／MIT',
            '違い': '費用でリクエストごとにモデルを選択',
          },
          {
            'アプリ': '[Plano](/ja/power-local-llm/plano-review)',
            '対応OS': 'Linux',
            '価格／ライセンス': 'フリーミアム／Apache 2.0',
            '違い': 'エージェント向けのEnvoyベースのプロキシ',
          },
        ],
        note: '選ぶ前に各プロジェクトの最新版を確認してください。Ollaとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'OllaはOllamaと同じですか？',
            a: 'いいえ。Ollamaはモデルを実行するソフトで、Ollaは1台または複数のOllamaサーバーなどへリクエストを送る別のプロキシです。',
          },
          {
            q: 'Olla自体はモデルを実行しますか？',
            a: 'いいえ。設定したモデルサーバーへリクエストを転送します。',
          },
          {
            q: 'Claude形式のクライアントで使えますか？',
            a: 'READMEには/olla/anthropic/のAnthropic Messages経路があり、対応する接続先にはそのまま、他には変換して送ります。',
          },
          {
            q: '最大コンテキスト長はすべての接続先で表示されますか？',
            a: '[Issue 288](https://github.com/thushan/olla/issues/288)によると、バージョン0.2.0ではllama.cppの接続先で空欄になります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'すでに複数のモデルサーバーを運用し、稼働確認と切り替えを備えた一つの窓口がほしい人に向いています。利用者認証は内蔵されていないので前段でアクセスを制限し、Dockerではポートの公開先を意識して指定してください。まだ1.0未満で、本記事では検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[製品ページ](https://tensorfoundry.io/products/olla)と[プライバシーポリシー](https://tensorfoundry.io/legal/privacy)：開発元と概要（2026年12月25日確認）。',
          '[README](https://github.com/thushan/olla/blob/main/readme.md)：接続先、経路、対応OS、導入方法。',
          '[リリースv0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0)：2026年11月24日公開。',
          '[セキュリティ文書](https://thushan.github.io/olla/configuration/practices/security/)、[既定の設定](https://github.com/thushan/olla/blob/main/config/config.yaml)、[コンテナ用スクリプト](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)。',
          '[Dockerのポート公開](https://docs.docker.com/engine/network/port-publishing/)：既定のホストアドレス。',
          'Issue [214](https://github.com/thushan/olla/issues/214)、[220](https://github.com/thushan/olla/issues/220)、[288](https://github.com/thushan/olla/issues/288)：未解決の報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLMレビュー](/ja/power-local-llm/litellm-review) — 多数のモデルAPIをまとめるゲートウェイ。',
          '[ClawRouterレビュー](/ja/power-local-llm/clawrouter-review) — エージェント向けの費用重視ルーティング。',
          '[Planoレビュー](/ja/power-local-llm/plano-review) — エージェント向けのEnvoyベースのプロキシ。',
          '[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Olla 评测：代理服务没有内置客户端登录认证功能',
    seoTitle: 'Olla 评测：代理服务没有内置客户端登录认证功能',
    intro: 'Olla（不是 Ollama）是 TensorFoundry 的开源代理与负载均衡器，部署在自建模型服务器之前，把每个请求转给其中一台。本文依据产品页、README、文档、配置文件和 Issue 列表，阅读日期为 2026年12月25日；PromptQuorum 未安装或测试 Olla。',
    metaDescription: '按官方文档，大模型代理 Olla 没有内置认证和 TLS，Docker 镜像监听所有网络接口。它是 Apache 2.0 许可的负载均衡器，用于本地模型服务，部署前请先限制访问范围。',
    twitterDescription: '基于公开资料的 Olla 介绍：面向自建模型服务器的 Apache 2.0 代理与负载均衡器，没有内置客户端认证。先设置什么。',
    audience: '运行多个本地模型服务器、想用一个地址统一访问并自动切换、又想知道该保护什么的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla 评测',
    targetKeywords: [
      'olla 评测',
      'olla 代理',
      'olla 负载均衡',
      'olla llm',
      'olla ollama 负载均衡',
      'olla 与 litellm',
      '本地大模型代理',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Olla 是 Apache 2.0 许可的免费代理，把多个模型服务器汇总到一个地址，并在故障时切换。** **其安全文档写明没有内置认证和 TLS，运行前请先确定谁能访问 40114 端口。**',
    quickAnswerTop: {
      zh: {
        question: '有多台 Ollama 机器时，Olla 做什么？',
        answer: '它把请求分配给这些机器。每台服务器写在一个配置文件里；Olla 检查健康状态，选择后端（默认选连接数最少的），连接失败时改试另一台。见 [README](https://github.com/thushan/olla/blob/main/readme.md) 和[默认配置](https://github.com/thushan/olla/blob/main/config/config.yaml)。',
        bullets: [
          '也支持其他后端，包括 LM Studio、vLLM、llama.cpp 和 SGLang。',
          '用于多轮对话的会话粘滞默认关闭，需要手动开启。',
          '云端 API 通过 README 推荐的 LiteLLM 接入。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '速答',
        anchor: 'quick-answer',
      },
      {
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Olla 是什么',
        anchor: 'what-is-olla',
      },
      {
        label: '获取 Olla',
        anchor: 'get-it',
      },
      {
        label: '资料中的功能',
        anchor: 'key-features',
      },
      {
        label: '暴露范围与数据流向',
        anchor: 'privacy',
      },
      {
        label: '未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '替代方案',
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
            text: 'Olla 是开源代理，接收应用发来的请求，并转发给你登记的某台模型服务器。',
          },
          {
            type: 'plain-terms',
            text: '应用只需连接一个地址；某台机器无响应时，Olla 可以把请求发给另一台提供该模型的机器。',
          },
        ],
        items: [
          '版本：0.2.0，2026年11月24日发布于 [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0)，因此无需停更提示。',
          '后端：Ollama、LM Studio、vLLM、llama.cpp、SGLang、LiteLLM 及其他兼容 OpenAI 的服务器。',
          '访问控制：没有内置客户端认证和 TLS，文档建议使用反向代理。',
          '费用与许可：Apache 2.0 免费；硬件或模型服务自备。',
          '开发方：据其[隐私政策](https://tensorfoundry.io/legal/privacy)，为澳大利亚墨尔本的 TensorFoundry Pty Ltd。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于公开资料。未运行 Olla，因此不评价速度、内存占用和故障切换表现。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装之前',
        content: '**Olla 本身不核实调用者身份，这项工作要由周围的网络来完成。**',
        items: [
          '无登录认证：[安全文档](https://thushan.github.io/olla/configuration/practices/security/)表明没有内置认证，Olla 也不处理 TLS；请在前面加反向代理或防火墙。',
          'Docker：镜像配置[监听所有网络接口](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)，而 [Docker 默认把端口发布到主机的所有地址](https://docs.docker.com/engine/network/port-publishing/)。若只允许本机访问，请使用 `-p 127.0.0.1:40114:40114`。',
          '未关闭的报告：[Issue 214](https://github.com/thushan/olla/issues/214) 称状态、健康检查和指标路径不受仪表板访问策略保护。',
          '重试：[v0.2.0 说明](https://github.com/thushan/olla/releases/tag/v0.2.0)称，若第一个后端在应答前断开，请求可能在另一后端执行；`proxy.retry.non_idempotent: false` 可关闭。',
          '替代方案：需要统一接入多家云端 API 用 [LiteLLM](/zh/power-local-llm/litellm-review)，按成本选模型用 [ClawRouter](/zh/power-local-llm/clawrouter-review)，面向智能体应用用 [Plano](/zh/power-local-llm/plano-review)。',
        ],
        note: '本页补充：把认证、Docker 暴露范围、状态路径和重试集中说明。阅读日期 2026年12月25日。',
      },
      overview: {
        id: 'what-is-olla',
        title: 'Olla 是什么',
        content: [
          '**Olla 用 Go 编写，是带一个配置文件的单一程序。** 它提供两种代理引擎：据称更简单的 Sherpa，以及带熔断和连接池的 Olla。',
          '它的定位是与 LiteLLM 之类的 API 网关配合，而非取代。代码在 [github.com/thushan/olla](https://github.com/thushan/olla)，文档在 [thushan.github.io/olla](https://thushan.github.io/olla/)，产品页在 [tensorfoundry.io](https://tensorfoundry.io/products/olla)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取 Olla',
        content: [
          '**Olla 可用脚本安装、以 Docker 镜像运行，或解压发布包使用。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': '安装脚本',
            '获取途径': '[README 中的命令](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            '方式': 'Docker',
            '获取途径': '`ghcr.io/thushan/olla`，[运行命令](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            '方式': '发布包',
            '获取途径': '[macOS、Windows、Linux、FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            '方式': 'Go 工具链',
            '获取途径': '`go install`，不含仪表板前端',
          },
          {
            '方式': '官网',
            '获取途径': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '[针对网站](https://tensorfoundry.io/legal/privacy)',
          },
          {
            '方式': '源代码',
            '获取途径': '[github.com/thushan/olla](https://github.com/thushan/olla)，Apache 2.0',
          },
        ],
        note: 'v0.2.0 说明称，macOS 版本需要 macOS 13 或更高。',
      },
      features: {
        id: 'key-features',
        title: '资料中的功能',
        content: [
          '**以下内容来自 README、版本说明和配置文件，均未测试。**',
        ],
        items: [
          '**负载均衡。** 默认选连接数最少的后端，也可用轮询或优先级。',
          '**故障切换与健康检查。** 健康检查、熔断，连接失败时换后端重试。',
          '**API 路径。** OpenAI 风格路由，以及直通或转换的 Anthropic Messages 路由。',
          '**模型列表。** 自动发现模型，按服务类型汇总目录。',
          '**仪表板。** `/internal/ui/` 只读视图，默认配置下仅限本地地址。',
          '**资源占用。** 开发方称内存占用低于 50MB，本文未实测。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '暴露范围与数据流向',
        content: [
          '**提示词经 Olla 送到所选后端，因此去向取决于你登记的服务器。** 只登记自己的机器时，模型流量只发往它们；接入 LiteLLM 或其他远程端点则会外发。',
          '在 Docker 之外，[默认配置](https://github.com/thushan/olla/blob/main/config/config.yaml)绑定 localhost，限制总计每分钟 1000 个请求、每个地址 100 个，并关闭 CORS。[仪表板文档](https://thushan.github.io/olla/configuration/dashboard/)和配置说明了访问规则；同一主机上的反向代理会使仅限本机的判断失效。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**速度与内存。** 本文没有运行或测量。',
          '**对外连接。** 未检查 Olla 本身是否连接其他服务。',
          '**未关闭的路由报告。** [Issue 220](https://github.com/thushan/olla/issues/220) 针对 0.0.28 版，称请求偶尔会发到没有该模型的后端；未验证 0.2.0 是否仍如此。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '替代方案',
        columns: [
          '应用',
          '支持平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费增值／MIT',
            '主要区别': '接入 100 多种 API 的网关',
          },
          {
            '应用': '[ClawRouter](/zh/power-local-llm/clawrouter-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费增值／MIT',
            '主要区别': '按成本为每个请求选模型',
          },
          {
            '应用': '[Plano](/zh/power-local-llm/plano-review)',
            '支持平台': 'Linux',
            '价格／许可证': '免费增值／Apache 2.0',
            '主要区别': '面向智能体的 Envoy 代理',
          },
        ],
        note: '选择前请查看各项目的最新版本；本文未将它们与 Olla 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Olla 和 Ollama 是一回事吗？',
            a: '不是。Ollama 在机器上运行模型；Olla 是另一个代理，可把请求发给一台或多台 Ollama 服务器及其他后端。',
          },
          {
            q: 'Olla 自己运行模型吗？',
            a: '不运行。它把请求转发给你配置的模型服务器。',
          },
          {
            q: 'Claude 风格的客户端能用吗？',
            a: 'README 给出 /olla/anthropic/ 的 Anthropic Messages 路由，原生支持的后端直通，其他后端做转换。',
          },
          {
            q: '所有后端都会显示最大上下文长度吗？',
            a: '据 [Issue 288](https://github.com/thushan/olla/issues/288)，0.2.0 版中 llama.cpp 端点该字段为空。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Olla 适合已经运行多台模型服务器、想要带健康检查和故障切换的统一地址的用户。请在前面加访问控制：它没有内置客户端认证，Docker 镜像也需要有意识地指定端口绑定。版本仍低于 1.0，本文未做测试。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[产品页](https://tensorfoundry.io/products/olla)与[隐私政策](https://tensorfoundry.io/legal/privacy)：开发方与简介，阅读于 2026年12月25日。',
          '[README](https://github.com/thushan/olla/blob/main/readme.md)：后端、路由、平台与安装。',
          '[v0.2.0 版本](https://github.com/thushan/olla/releases/tag/v0.2.0)：2026年11月24日发布。',
          '[安全文档](https://thushan.github.io/olla/configuration/practices/security/)、[默认配置](https://github.com/thushan/olla/blob/main/config/config.yaml)和[容器脚本](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)。',
          '[Docker 端口发布](https://docs.docker.com/engine/network/port-publishing/)：默认主机地址。',
          'Issue [214](https://github.com/thushan/olla/issues/214)、[220](https://github.com/thushan/olla/issues/220)、[288](https://github.com/thushan/olla/issues/288)：未关闭的报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review) — 接入多种模型 API 的网关。',
          '[ClawRouter 评测](/zh/power-local-llm/clawrouter-review) — 面向智能体的按成本路由。',
          '[Plano 评测](/zh/power-local-llm/plano-review) — 基于 Envoy 的智能体代理。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'Olla: o proxy não tem login próprio para clientes',
    seoTitle: 'Olla: o proxy não tem login próprio para clientes',
    intro: 'O Olla (não confunda com o Ollama) é um proxy e balanceador de carga de código aberto da TensorFoundry, colocado à frente de servidores de modelos próprios, que envia cada requisição a um deles. Esta análise se baseia na página do produto, no README, na documentação, nos arquivos de configuração e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Olla.',
    metaDescription: 'Segundo a documentação, o proxy Olla não tem autenticação nem TLS, e a imagem Docker escuta em todas as interfaces. Apache 2.0, modelos locais.',
    twitterDescription: 'Olla pelas fontes: proxy e balanceador Apache 2.0 para servidores de modelos próprios, sem autenticação de clientes. O que ajustar primeiro.',
    audience: 'Quem roda mais de um servidor de modelos local, quer um único endereço com failover e precisa saber o que proteger.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla análise',
    targetKeywords: [
      'olla análise',
      'olla proxy',
      'olla balanceador de carga',
      'olla llm',
      'olla ollama balanceamento',
      'olla vs litellm',
      'proxy llm local',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**O Olla é um proxy gratuito sob licença Apache 2.0 que reúne vários servidores de modelos em um único endereço e alterna entre eles em caso de falha.** **O guia de segurança diz que não há autenticação nem TLS embutidos; decida quem alcança a porta 40114 antes de rodá-lo.**',
    quickAnswerTop: {
      pt: {
        question: 'O que o Olla faz com várias máquinas com Ollama?',
        answer: 'Distribui as requisições entre elas. Cada servidor entra em um arquivo de configuração; o Olla verifica a saúde, escolhe um backend (o de menos conexões, por padrão) e tenta outro quando a conexão falha, segundo o [README](https://github.com/thushan/olla/blob/main/readme.md) e a [configuração padrão](https://github.com/thushan/olla/blob/main/config/config.yaml).',
        bullets: [
          'Outros backends também funcionam, como LM Studio, vLLM, llama.cpp e SGLang.',
          'As sessões fixas para conversas longas vêm desativadas até você ligar.',
          'APIs em nuvem são alcançadas pelo LiteLLM, que o README recomenda como ponte.',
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
        label: 'O que é o Olla',
        anchor: 'what-is-olla',
      },
      {
        label: 'Como obter o Olla',
        anchor: 'get-it',
      },
      {
        label: 'Recursos segundo as fontes',
        anchor: 'key-features',
      },
      {
        label: 'Exposição e fluxo de dados',
        anchor: 'privacy',
      },
      {
        label: 'O que não pudemos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'O Olla é um proxy de código aberto que recebe as requisições dos seus programas e repassa cada uma a um dos servidores de modelos cadastrados.',
          },
          {
            type: 'plain-terms',
            text: 'Seus programas falam com um só endereço; se uma máquina parar de responder, o Olla pode mandar a requisição a outra que tenha o modelo.',
          },
        ],
        items: [
          'Versão: 0.2.0, publicada em 24 de novembro de 2026 no [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0), portanto não cabe aviso de projeto abandonado.',
          'Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM e outros servidores compatíveis com OpenAI.',
          'Acesso: sem autenticação de clientes nem TLS embutidos; a documentação recomenda um proxy reverso.',
          'Custo e licença: gratuito sob Apache 2.0; o hardware ou o provedor de modelos ficam por sua conta.',
          'Empresa: TensorFoundry Pty Ltd, em Melbourne (Austrália), segundo a [política de privacidade](https://tensorfoundry.io/legal/privacy).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes. A PromptQuorum não executou o Olla; velocidade, memória e failover não são avaliados.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**O Olla não pergunta quem está chamando, então essa tarefa fica com a rede ao redor.**',
        items: [
          'Sem login: o [guia de segurança](https://thushan.github.io/olla/configuration/practices/security/) não lista autenticação embutida e diz que o Olla não trata TLS; coloque um proxy reverso ou firewall na frente.',
          'Docker: a configuração da imagem [escuta em todas as interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), e [o Docker publica as portas em todos os endereços do host](https://docs.docker.com/engine/network/port-publishing/) por padrão. Use `-p 127.0.0.1:40114:40114` se só esta máquina deve acessar.',
          'Relato aberto: a [issue 214](https://github.com/thushan/olla/issues/214) diz que a política de acesso do painel não cobre as rotas de status, saúde e métricas.',
          'Novas tentativas: segundo as [notas da v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), uma requisição pode rodar em um segundo backend se o primeiro fechar antes de responder; `proxy.retry.non_idempotent: false` desliga isso.',
          'Alternativas: [LiteLLM](/pt/power-local-llm/litellm-review) para muitas APIs em nuvem atrás de um gateway, [ClawRouter](/pt/power-local-llm/clawrouter-review) para escolher o modelo pelo custo, [Plano](/pt/power-local-llm/plano-review) para aplicações de agentes.',
        ],
        note: 'O que esta página acrescenta: login, exposição no Docker, rotas de status e novas tentativas em um só lugar. Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-olla',
        title: 'O que é o Olla',
        content: [
          '**O Olla é escrito em Go e roda como um único programa com um arquivo de configuração.** Há dois motores de proxy: o Sherpa, descrito como o mais simples, e o Olla, que acrescenta circuit breakers e pool de conexões.',
          'Ele foi pensado para trabalhar ao lado de gateways como o LiteLLM, não para substituí-los. O código está em [github.com/thushan/olla](https://github.com/thushan/olla), a documentação em [thushan.github.io/olla](https://thushan.github.io/olla/) e a página do produto em [tensorfoundry.io](https://tensorfoundry.io/products/olla).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter o Olla',
        content: [
          '**O Olla é instalado por script, executado como imagem Docker ou extraído de um arquivo da versão.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Script de instalação',
            'Como obter': '[Comando no README](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            'Opção': 'Docker',
            'Como obter': '`ghcr.io/thushan/olla`, [comando de execução](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            'Opção': 'Arquivos',
            'Como obter': '[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            'Opção': 'Ferramentas Go',
            'Como obter': '`go install`, sem a interface do painel',
          },
          {
            'Opção': 'Site',
            'Como obter': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Trata do site](https://tensorfoundry.io/legal/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0',
          },
        ],
        note: 'Segundo as notas da v0.2.0, os binários para macOS exigem macOS 13 ou mais novo.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Estes pontos vêm do README, das notas de versão e da configuração; nenhum foi testado.**',
        ],
        items: [
          '**Balanceamento de carga.** Por padrão, o backend com menos conexões; há também round-robin e prioridade.',
          '**Failover e saúde.** Verificações de saúde, circuit breakers e nova tentativa em outro backend quando a conexão falha.',
          '**Rotas de API.** Rotas no estilo OpenAI e uma rota Anthropic Messages que repassa ou traduz.',
          '**Lista de modelos.** Descoberta de modelos e catálogo conjunto por tipo de provedor.',
          '**Painel.** Visão somente leitura em `/internal/ui/`, restrita a endereços locais na configuração padrão.',
          '**Consumo.** O fabricante afirma usar menos de 50 MB de RAM; aqui não houve medição.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Exposição e fluxo de dados',
        content: [
          '**Os prompts passam pelo Olla até o backend escolhido, então o destino depende dos servidores cadastrados.** Com apenas as suas máquinas na lista, o tráfego do modelo vai para elas; um LiteLLM ou outro endpoint remoto leva os dados para fora.',
          'Fora do Docker, a [configuração padrão](https://github.com/thushan/olla/blob/main/config/config.yaml) escuta em localhost, limita a 1000 requisições por minuto no total e 100 por endereço e deixa o CORS desligado. A [página do painel](https://thushan.github.io/olla/configuration/dashboard/) e a configuração descrevem as regras de acesso; um proxy reverso no mesmo host anula a checagem de acesso apenas local.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não pudemos verificar',
        items: [
          '**Velocidade e memória.** Nada foi executado ou medido aqui.',
          '**Conexões de saída.** Não foi examinado se o próprio Olla contata outros serviços.',
          '**Relato de roteamento aberto.** A [issue 220](https://github.com/thushan/olla/issues/220), registrada para a versão 0.0.28, descreve requisições que às vezes chegam a um backend sem o modelo; não se verificou se a 0.2.0 ainda faz isso.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença',
        ],
        rows: [
          {
            App: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença': 'Gateway para mais de 100 APIs',
          },
          {
            App: '[ClawRouter](/pt/power-local-llm/clawrouter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença': 'Escolhe o modelo por requisição pelo custo',
          },
          {
            App: '[Plano](/pt/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Freemium / Apache 2.0',
            'Diferença': 'Proxy baseado em Envoy para agentes',
          },
        ],
        note: 'Confira a versão atual de cada projeto antes de escolher; nenhum foi testado contra o Olla.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Olla é o mesmo que o Ollama?',
            a: 'Não. O Ollama executa modelos em uma máquina; o Olla é um proxy separado que pode enviar requisições a um ou vários servidores Ollama e a outros backends.',
          },
          {
            q: 'O Olla executa modelos?',
            a: 'Não. Ele repassa as requisições aos servidores de modelos configurados.',
          },
          {
            q: 'Clientes no estilo Claude podem usá-lo?',
            a: 'O README mostra uma rota Anthropic Messages em /olla/anthropic/, repassada quando o backend a suporta e traduzida nos demais.',
          },
          {
            q: 'O comprimento máximo de contexto aparece em todos os backends?',
            a: 'Não segundo a [issue 288](https://github.com/thushan/olla/issues/288), que relata o campo vazio com llama.cpp na versão 0.2.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Olla serve a quem já roda vários servidores de modelos e quer um só endereço com verificação de saúde e failover. Coloque um controle de acesso na frente: ele não tem login próprio para clientes, e a imagem Docker pede uma escolha consciente da porta publicada. A versão ainda está abaixo de 1.0 e não foi testada aqui.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do produto](https://tensorfoundry.io/products/olla) e [política de privacidade](https://tensorfoundry.io/legal/privacy) — empresa e descrição, lidas em 25 de dezembro de 2026.',
          '[README](https://github.com/thushan/olla/blob/main/readme.md) — backends, rotas, plataformas e instalação.',
          '[Versão v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) — publicada em 24 de novembro de 2026.',
          '[Guia de segurança](https://thushan.github.io/olla/configuration/practices/security/), [configuração padrão](https://github.com/thushan/olla/blob/main/config/config.yaml) e [script do contêiner](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).',
          '[Publicação de portas no Docker](https://docs.docker.com/engine/network/port-publishing/) — endereços padrão.',
          'Issues [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) e [288](https://github.com/thushan/olla/issues/288) — relatos abertos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — um gateway para várias APIs de modelos.',
          '[Análise do ClawRouter](/pt/power-local-llm/clawrouter-review) — roteamento por custo para agentes.',
          '[Análise do Plano](/pt/power-local-llm/plano-review) — proxy baseado em Envoy para agentes.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة Olla: الوسيط بلا أي تسجيل دخول مدمج للعملاء',
    seoTitle: 'مراجعة Olla: الوسيط بلا أي تسجيل دخول مدمج للعملاء',
    intro: 'Olla (وهو غير Ollama) وسيط وموازن أحمال مفتوح المصدر من TensorFoundry يوضع أمام خوادم النماذج التي تديرها بنفسك، ويرسل كل طلب إلى أحدها. تستند هذه المراجعة إلى صفحة المنتج وملف README والوثائق وملفات الإعداد وقائمة المشكلات، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج Olla ولم تختبره.',
    metaDescription: 'تقول وثائق Olla إنه لا يتضمن مصادقة ولا TLS، وإن صورة Docker تستمع على كل الواجهات. موازن أحمال برخصة Apache 2.0 لخوادم النماذج المحلية.',
    twitterDescription: 'Olla من مصادره: وسيط وموازن أحمال برخصة Apache 2.0 لخوادم النماذج الذاتية، بلا مصادقة مدمجة للعملاء. ما الذي تضبطه أولاً.',
    audience: 'من يشغّل أكثر من خادم نماذج محلي ويريد عنواناً واحداً مع التبديل عند العطل، ويريد معرفة ما يجب تأمينه.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة olla',
    targetKeywords: [
      'مراجعة olla',
      'olla وسيط',
      'olla موازن أحمال',
      'olla llm',
      'olla ollama موازنة',
      'olla مقابل litellm',
      'وسيط نماذج محلي',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Olla وسيط مجاني برخصة Apache 2.0 يجمع عدة خوادم نماذج خلف عنوان واحد ويبدّل بينها عند العطل.** **ويقول دليل الأمان إنه لا توجد مصادقة ولا TLS مدمجان، فحدّد من يصل إلى المنفذ 40114 قبل تشغيله.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا يفعل Olla مع عدة أجهزة Ollama؟',
        answer: 'يوزّع الطلبات عليها. يُسجَّل كل خادم في ملف إعداد واحد، ويفحص Olla حالتها ويختار خادماً (الأقل اتصالات افتراضياً) ويجرّب آخر عند فشل الاتصال، بحسب [README](https://github.com/thushan/olla/blob/main/readme.md) و[الإعداد الافتراضي](https://github.com/thushan/olla/blob/main/config/config.yaml).',
        bullets: [
          'ويدعم خوادم أخرى، منها LM Studio وvLLM وllama.cpp وSGLang.',
          'الجلسات اللاصقة للمحادثات الطويلة معطّلة إلى أن تفعّلها.',
          'تُبلَغ الواجهات السحابية عبر LiteLLM الذي يوصي به README جسراً.',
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
        label: 'ما هو Olla',
        anchor: 'what-is-olla',
      },
      {
        label: 'الحصول على Olla',
        anchor: 'get-it',
      },
      {
        label: 'المزايا بحسب المصادر',
        anchor: 'key-features',
      },
      {
        label: 'التعرّض وتدفق البيانات',
        anchor: 'privacy',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'البدائل',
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
            text: 'Olla وسيط مفتوح المصدر يستقبل طلبات تطبيقاتك ويمرّر كلاً منها إلى أحد خوادم النماذج المسجّلة.',
          },
          {
            type: 'plain-terms',
            text: 'تتحدث تطبيقاتك إلى عنوان واحد، وإذا توقف جهاز عن الرد يستطيع Olla إرسال الطلب إلى جهاز آخر يقدّم النموذج.',
          },
        ],
        items: [
          'الإصدار: 0.2.0، نُشر في 24 نوفمبر 2026 على [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0)، لذا لا يلزم تحذير من مشروع متوقف.',
          'الخوادم المدعومة: Ollama وLM Studio وvLLM وllama.cpp وSGLang وLiteLLM وغيرها من المتوافقة مع OpenAI.',
          'الوصول: لا مصادقة مدمجة للعملاء ولا TLS، وتوصي الوثائق بوسيط عكسي.',
          'الكلفة والرخصة: مجاني برخصة Apache 2.0، والعتاد أو مزود النماذج على حسابك.',
          'الشركة: TensorFoundry Pty Ltd في ملبورن بأستراليا بحسب [سياسة الخصوصية](https://tensorfoundry.io/legal/privacy).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر. لم تشغّل PromptQuorum البرنامج، لذا لا تقييم للسرعة أو الذاكرة أو سلوك التبديل.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        content: '**لا يسأل Olla عن هوية من يتصل به، ولذلك يجب أن تتولى الشبكة المحيطة هذه المهمة.**',
        items: [
          'لا تسجيل دخول: [دليل الأمان](https://thushan.github.io/olla/configuration/practices/security/) لا يذكر أي مصادقة مدمجة ويقول إن Olla لا يتعامل مع TLS؛ فضع أمامه وسيطاً عكسياً أو جداراً نارياً.',
          'Docker: إعداد الصورة [يستمع على كل الواجهات](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)، و[ينشر Docker المنافذ على كل عناوين المضيف](https://docs.docker.com/engine/network/port-publishing/) افتراضياً. استخدم `-p 127.0.0.1:40114:40114` إذا كان الوصول لهذا الجهاز وحده.',
          'بلاغ مفتوح: تقول [المشكلة 214](https://github.com/thushan/olla/issues/214) إن مسارات الحالة والسلامة والمقاييس لا تشملها سياسة الوصول للوحة التحكم.',
          'إعادة المحاولة: بحسب [ملاحظات v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) قد يُنفَّذ الطلب على خادم ثانٍ إذا أغلق الأول قبل الرد؛ ويوقف ذلك `proxy.retry.non_idempotent: false`.',
          'البدائل: [LiteLLM](/ar/power-local-llm/litellm-review) لعدد كبير من الواجهات السحابية خلف بوابة واحدة، و[ClawRouter](/ar/power-local-llm/clawrouter-review) لاختيار النموذج حسب الكلفة، و[Plano](/ar/power-local-llm/plano-review) لتطبيقات الوكلاء.',
        ],
        note: 'ما تضيفه هذه الصفحة: الدخول والتعرّض في Docker ومسارات الحالة وإعادة المحاولة في مكان واحد. قُرئت في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-olla',
        title: 'ما هو Olla',
        content: [
          '**Olla مكتوب بلغة Go ويعمل برنامجاً واحداً بملف إعداد واحد.** وفيه محركان للوساطة: Sherpa الموصوف بأنه الأبسط، وOlla الذي يضيف قواطع الدارة وتجميع الاتصالات.',
          'وصُمم ليعمل إلى جانب بوابات مثل LiteLLM لا ليحل محلها. الشيفرة في [github.com/thushan/olla](https://github.com/thushan/olla)، والوثائق في [thushan.github.io/olla](https://thushan.github.io/olla/)، وصفحة المنتج في [tensorfoundry.io](https://tensorfoundry.io/products/olla).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على Olla',
        content: [
          '**يُثبَّت Olla بنص برمجي، أو يُشغَّل صورةَ Docker، أو يُفك من ملف إصدار.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'نص التثبيت',
            'طريقة الحصول': '[الأمر في README](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول': '`ghcr.io/thushan/olla`، [أمر التشغيل](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            'الخيار': 'ملفات الإصدار',
            'طريقة الحصول': '[macOS وWindows وLinux وFreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            'الخيار': 'أدوات Go',
            'طريقة الحصول': '`go install` دون واجهة لوحة التحكم',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[تخص الموقع](https://tensorfoundry.io/legal/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/thushan/olla](https://github.com/thushan/olla)، Apache 2.0',
          },
        ],
        note: 'بحسب ملاحظات v0.2.0 تتطلب نسخ macOS الإصدار 13 أو أحدث.',
      },
      features: {
        id: 'key-features',
        title: 'المزايا بحسب المصادر',
        content: [
          '**هذه النقاط من README وملاحظات الإصدار وملفات الإعداد، ولم يُختبر أي منها.**',
        ],
        items: [
          '**موازنة الأحمال.** الافتراضي هو الخادم الأقل اتصالات، ويتاح التناوب والأولوية.',
          '**التبديل والحالة.** فحوص سلامة وقواطع دارة وإعادة محاولة على خادم آخر عند فشل الاتصال.',
          '**مسارات الواجهة.** مسارات بأسلوب OpenAI ومسار Anthropic Messages يمرّر أو يترجم.',
          '**قائمة النماذج.** اكتشاف النماذج وفهرس مشترك لكل نوع مزود.',
          '**لوحة التحكم.** عرض للقراءة فقط في `/internal/ui/`، مقصور على العناوين المحلية في الإعداد الافتراضي.',
          '**الاستهلاك.** تقول الشركة إنه يعمل بأقل من 50 ميغابايت من الذاكرة، ولم يُقَس هنا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'التعرّض وتدفق البيانات',
        content: [
          '**تمر الموجهات عبر Olla إلى الخادم المختار، فوجهتها تتوقف على الخوادم التي تسجّلها.** إذا سجّلت أجهزتك فقط ذهبت حركة النموذج إليها، أما LiteLLM أو أي نقطة بعيدة فتخرجها.',
          'خارج Docker يربط [الإعداد الافتراضي](https://github.com/thushan/olla/blob/main/config/config.yaml) على localhost، ويحدّ الطلبات بـ1000 في الدقيقة إجمالاً و100 لكل عنوان، ويترك CORS معطّلاً. وتشرح [صفحة لوحة التحكم](https://thushan.github.io/olla/configuration/dashboard/) والإعداد قواعد الوصول؛ ووجود وسيط عكسي على المضيف نفسه يبطل فحص الوصول المحلي.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة والذاكرة.** لم يُشغَّل أو يُقَس شيء هنا.',
          '**الاتصالات الصادرة.** لم نفحص هل يتصل Olla نفسه بخدمات أخرى.',
          '**بلاغ توجيه مفتوح.** تصف [المشكلة 220](https://github.com/thushan/olla/issues/220)، المسجلة على الإصدار 0.0.28، وصول طلبات أحياناً إلى خادم لا يملك النموذج؛ ولم نتحقق من استمرار ذلك في 0.2.0.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق',
        ],
        rows: [
          {
            'التطبيق': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني جزئياً / MIT',
            'الفرق': 'بوابة لأكثر من 100 واجهة',
          },
          {
            'التطبيق': '[ClawRouter](/ar/power-local-llm/clawrouter-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني جزئياً / MIT',
            'الفرق': 'يختار نموذجاً لكل طلب حسب الكلفة',
          },
          {
            'التطبيق': '[Plano](/ar/power-local-llm/plano-review)',
            'المنصات': 'Linux',
            'السعر / الرخصة': 'مجاني جزئياً / Apache 2.0',
            'الفرق': 'وسيط مبني على Envoy للوكلاء',
          },
        ],
        note: 'تحقق من الإصدار الحالي لكل مشروع قبل الاختيار؛ ولم يُختبر أي منها مقابل Olla.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Olla هو Ollama نفسه؟',
            a: 'لا. Ollama يشغّل النماذج على جهاز، أما Olla فوسيط مستقل يرسل الطلبات إلى خادم Ollama واحد أو أكثر وإلى خوادم أخرى.',
          },
          {
            q: 'هل يشغّل Olla النماذج بنفسه؟',
            a: 'لا. بل يمرّر الطلبات إلى خوادم النماذج التي تضبطها.',
          },
          {
            q: 'هل تستطيع العملاء بأسلوب Claude استخدامه؟',
            a: 'يعرض README مسار Anthropic Messages في /olla/anthropic/، ويمرّره مباشرة للخوادم التي تدعمه ويترجمه لغيرها.',
          },
          {
            q: 'هل يظهر الحد الأقصى لطول السياق لكل الخوادم؟',
            a: 'لا بحسب [المشكلة 288](https://github.com/thushan/olla/issues/288) التي تقول إنه يبقى فارغاً مع llama.cpp في الإصدار 0.2.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Olla من يشغّل أصلاً عدة خوادم نماذج ويريد عنواناً واحداً مع فحوص السلامة والتبديل. ضع أمامه تحكماً بالوصول، فلا يتضمن تسجيل دخول للعملاء، وتحتاج صورة Docker إلى اختيار واعٍ لربط المنفذ. ما زال رقم الإصدار دون 1.0 ولم يُختبر هنا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة المنتج](https://tensorfoundry.io/products/olla) و[سياسة الخصوصية](https://tensorfoundry.io/legal/privacy) — الشركة والوصف، قُرئتا في 25 ديسمبر 2026.',
          '[README](https://github.com/thushan/olla/blob/main/readme.md) — الخوادم والمسارات والمنصات والتثبيت.',
          '[الإصدار v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) — نُشر في 24 نوفمبر 2026.',
          '[دليل الأمان](https://thushan.github.io/olla/configuration/practices/security/) و[الإعداد الافتراضي](https://github.com/thushan/olla/blob/main/config/config.yaml) و[نص الحاوية](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).',
          '[نشر المنافذ في Docker](https://docs.docker.com/engine/network/port-publishing/) — عناوين المضيف الافتراضية.',
          'المشكلات [214](https://github.com/thushan/olla/issues/214) و[220](https://github.com/thushan/olla/issues/220) و[288](https://github.com/thushan/olla/issues/288) — بلاغات مفتوحة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — بوابة واحدة لواجهات نماذج عديدة.',
          '[مراجعة ClawRouter](/ar/power-local-llm/clawrouter-review) — توجيه حسب الكلفة للوكلاء.',
          '[مراجعة Plano](/ar/power-local-llm/plano-review) — وسيط مبني على Envoy للوكلاء.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Olla 리뷰: 프록시에 클라이언트 로그인 기능이 없다',
    seoTitle: 'Olla 리뷰: 프록시에 클라이언트 로그인 기능이 없다',
    intro: 'Olla(Ollama와는 다름)는 TensorFoundry의 오픈소스 프록시 겸 로드 밸런서로, 직접 운영하는 모델 서버 앞에 두고 요청을 그중 한 곳으로 보냅니다. 이 글은 제품 페이지, README, 문서, 설정 파일, 이슈 목록을 2026년 12월 25일에 읽고 정리한 것이며 PromptQuorum은 Olla를 설치하거나 시험하지 않았습니다.',
    metaDescription: '공식 문서에 따르면 LLM 프록시 Olla에는 인증과 TLS가 내장되어 있지 않고, Docker 이미지는 모든 네트워크 인터페이스에서 대기합니다. 로컬 모델용 Apache 2.0 로드 밸런서입니다.',
    twitterDescription: '자료로 살펴본 Olla. 직접 운영하는 모델 서버용 Apache 2.0 프록시 겸 로드 밸런서이며 클라이언트 인증이 내장되어 있지 않습니다.',
    audience: '로컬 모델 서버를 두 대 이상 운영하며 하나의 주소와 장애 전환을 원하고, 무엇을 보호해야 하는지 알고 싶은 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'olla 리뷰',
    targetKeywords: [
      'olla 리뷰',
      'olla 프록시',
      'olla 로드 밸런서',
      'olla llm',
      'olla ollama 부하 분산',
      'olla litellm 비교',
      '로컬 llm 프록시',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Olla는 여러 모델 서버를 하나의 주소로 묶고 장애 시 전환하는 Apache 2.0 라이선스의 무료 프록시입니다.** **보안 문서에 따르면 인증과 TLS가 내장되어 있지 않으므로, 실행 전에 누가 40114 포트에 접근할지 정해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Ollama 장비가 여러 대일 때 Olla는 무엇을 하나요?',
        answer: '요청을 장비들에 나눠 보냅니다. 서버를 설정 파일 하나에 적으면 Olla가 상태를 확인하고 백엔드를 고르며(기본은 연결 수가 가장 적은 곳), 연결에 실패하면 다른 곳을 시도합니다. [README](https://github.com/thushan/olla/blob/main/readme.md)와 [기본 설정](https://github.com/thushan/olla/blob/main/config/config.yaml)에 나와 있습니다.',
        bullets: [
          'LM Studio, vLLM, llama.cpp, SGLang 등 다른 백엔드도 지원합니다.',
          '긴 대화를 위한 스티키 세션은 켜기 전까지 꺼져 있습니다.',
          '클라우드 API는 README가 다리로 권하는 LiteLLM을 거쳐 연결합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답',
        anchor: 'quick-answer',
      },
      {
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Olla란',
        anchor: 'what-is-olla',
      },
      {
        label: 'Olla 받기',
        anchor: 'get-it',
      },
      {
        label: '자료에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '노출 범위와 데이터 흐름',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 것',
        anchor: 'who-should-not-use',
      },
      {
        label: '대안',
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
            text: 'Olla는 앱의 요청을 받아 등록해 둔 모델 서버 중 하나로 전달하는 오픈소스 프록시입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱은 주소 하나만 알면 되고, 한 장비가 응답하지 않으면 Olla가 그 모델을 가진 다른 장비로 보낼 수 있습니다.',
          },
        ],
        items: [
          '버전: 0.2.0, 2026년 11월 24일 [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0)에 공개되어 업데이트 중단 경고는 해당하지 않습니다.',
          '백엔드: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM 및 기타 OpenAI 호환 서버.',
          '접근 제어: 클라이언트 인증과 TLS가 내장되어 있지 않으며 문서는 리버스 프록시를 권합니다.',
          '비용과 라이선스: Apache 2.0 무료. 하드웨어나 모델 제공자는 직접 마련합니다.',
          '개발사: [개인정보 처리방침](https://tensorfoundry.io/legal/privacy)에 따르면 호주 멜버른의 TensorFoundry Pty Ltd.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자료 기반 리뷰입니다. Olla를 실행하지 않았으므로 속도, 메모리 사용량, 전환 동작은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: '**Olla는 호출한 쪽이 누구인지 확인하지 않으므로 주변 네트워크가 그 역할을 해야 합니다.**',
        items: [
          '로그인 없음: [보안 문서](https://thushan.github.io/olla/configuration/practices/security/)는 인증이 내장되어 있지 않고 Olla가 TLS를 처리하지 않는다고 밝힙니다. 앞에 리버스 프록시나 방화벽을 두십시오.',
          'Docker: 이미지 설정은 [모든 인터페이스에서 대기](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)하며 [Docker는 기본적으로 호스트의 모든 주소에 포트를 공개](https://docs.docker.com/engine/network/port-publishing/)합니다. 이 장비에서만 접근하려면 `-p 127.0.0.1:40114:40114`를 사용하십시오.',
          '열린 보고: [이슈 214](https://github.com/thushan/olla/issues/214)는 상태, 헬스, 지표 경로가 대시보드 접근 정책의 보호를 받지 않는다고 말합니다.',
          '재시도: [v0.2.0 설명](https://github.com/thushan/olla/releases/tag/v0.2.0)에 따르면 첫 백엔드가 응답 전에 연결을 끊으면 두 번째 백엔드에서 실행될 수 있으며, `proxy.retry.non_idempotent: false`로 끌 수 있습니다.',
          '대안: 여러 클라우드 API를 한 게이트웨이로 묶으려면 [LiteLLM](/ko/power-local-llm/litellm-review), 비용에 따라 모델을 고르려면 [ClawRouter](/ko/power-local-llm/clawrouter-review), 에이전트 앱에는 [Plano](/ko/power-local-llm/plano-review).',
        ],
        note: '이 페이지가 더하는 것: 로그인, Docker 노출, 상태 경로, 재시도를 한곳에 모았습니다. 2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-olla',
        title: 'Olla란',
        content: [
          '**Olla는 Go로 작성되었고 설정 파일 하나를 쓰는 단일 프로그램으로 실행됩니다.** 프록시 엔진은 더 단순하다고 설명된 Sherpa와, 서킷 브레이커와 연결 풀을 더한 Olla 두 가지입니다.',
          'LiteLLM 같은 API 게이트웨이를 대체하지 않고 함께 쓰도록 만들어졌습니다. 코드는 [github.com/thushan/olla](https://github.com/thushan/olla), 문서는 [thushan.github.io/olla](https://thushan.github.io/olla/), 제품 페이지는 [tensorfoundry.io](https://tensorfoundry.io/products/olla)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Olla 받기',
        content: [
          '**Olla는 스크립트로 설치하거나 Docker 이미지로 실행하거나 릴리스 압축 파일을 풀어 씁니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': '설치 스크립트',
            '받는 곳': '[README의 명령](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            '방법': 'Docker',
            '받는 곳': '`ghcr.io/thushan/olla`, [실행 명령](https://github.com/thushan/olla/blob/main/readme.md)',
          },
          {
            '방법': '압축 파일',
            '받는 곳': '[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)',
          },
          {
            '방법': 'Go 도구',
            '받는 곳': '`go install`, 대시보드 화면은 제외',
          },
          {
            '방법': '웹사이트',
            '받는 곳': '[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)',
          },
          {
            '방법': '개인정보 처리방침',
            '받는 곳': '[웹사이트 대상](https://tensorfoundry.io/legal/privacy)',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0',
          },
        ],
        note: 'v0.2.0 설명에 따르면 macOS 바이너리는 macOS 13 이상이 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '자료에 나온 기능',
        content: [
          '**아래 내용은 README, 릴리스 설명, 설정 파일에서 가져온 것이며 시험하지 않았습니다.**',
        ],
        items: [
          '**부하 분산.** 기본은 연결 수가 가장 적은 백엔드이며 라운드 로빈과 우선순위도 가능합니다.',
          '**장애 전환과 상태.** 헬스 체크, 서킷 브레이커, 연결 실패 시 다른 백엔드로 재시도.',
          '**API 경로.** OpenAI 방식 경로와, 그대로 전달하거나 변환하는 Anthropic Messages 경로.',
          '**모델 목록.** 모델 자동 발견과 제공자 유형별 통합 목록.',
          '**대시보드.** `/internal/ui/`의 읽기 전용 화면으로, 기본 설정에서는 로컬 주소로 제한됩니다.',
          '**사용량.** 개발사는 RAM 50MB 미만으로 동작한다고 하며, 여기서는 측정하지 않았습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '노출 범위와 데이터 흐름',
        content: [
          '**프롬프트는 Olla를 거쳐 선택된 백엔드로 가므로 목적지는 등록한 서버에 달려 있습니다.** 자신의 장비만 등록하면 모델 트래픽은 그곳으로 가고, LiteLLM 같은 원격 엔드포인트가 있으면 밖으로 나갑니다.',
          'Docker 밖에서는 [기본 설정](https://github.com/thushan/olla/blob/main/config/config.yaml)이 localhost에 바인딩하고 요청을 전체 분당 1000건, 주소당 100건으로 제한하며 CORS는 꺼 둡니다. 접근 규칙은 [대시보드 문서](https://thushan.github.io/olla/configuration/dashboard/)와 설정에 있으며, 같은 호스트의 리버스 프록시를 거치면 로컬 전용 검사가 무력화됩니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**속도와 메모리.** 실행하거나 측정하지 않았습니다.',
          '**외부 연결.** Olla 자체가 다른 서비스에 접속하는지는 살펴보지 않았습니다.',
          '**열린 라우팅 보고.** [이슈 220](https://github.com/thushan/olla/issues/220)은 0.0.28 버전에서 모델이 없는 백엔드로 요청이 가끔 전달된다고 설명합니다. 0.2.0에서도 그런지는 확인하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '차이점',
        ],
        rows: [
          {
            '앱': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '차이점': '100개 이상 API를 묶는 게이트웨이',
          },
          {
            '앱': '[ClawRouter](/ko/power-local-llm/clawrouter-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '차이점': '요청마다 비용에 따라 모델 선택',
          },
          {
            '앱': '[Plano](/ko/power-local-llm/plano-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '부분 유료 / Apache 2.0',
            '차이점': '에이전트용 Envoy 기반 프록시',
          },
        ],
        note: '선택하기 전에 각 프로젝트의 최신 버전을 확인하십시오. Olla와 비교 시험한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Olla는 Ollama와 같은 것인가요?',
            a: '아닙니다. Ollama는 장비에서 모델을 실행하고, Olla는 하나 이상의 Ollama 서버와 다른 백엔드로 요청을 보내는 별도의 프록시입니다.',
          },
          {
            q: 'Olla가 직접 모델을 실행하나요?',
            a: '아닙니다. 설정한 모델 서버로 요청을 전달합니다.',
          },
          {
            q: 'Claude 방식 클라이언트도 쓸 수 있나요?',
            a: 'README에는 /olla/anthropic/의 Anthropic Messages 경로가 있으며, 지원하는 백엔드에는 그대로, 나머지에는 변환해 보냅니다.',
          },
          {
            q: '최대 컨텍스트 길이가 모든 백엔드에 표시되나요?',
            a: '[이슈 288](https://github.com/thushan/olla/issues/288)에 따르면 0.2.0에서 llama.cpp 엔드포인트는 비어 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '이미 여러 모델 서버를 운영하며 상태 확인과 장애 전환이 있는 단일 주소를 원하는 사용자에게 맞습니다. 클라이언트 로그인이 없으므로 앞에 접근 제어를 두고, Docker 이미지에서는 포트 바인딩을 의식적으로 정하십시오. 아직 1.0 미만이며 여기서는 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[제품 페이지](https://tensorfoundry.io/products/olla)와 [개인정보 처리방침](https://tensorfoundry.io/legal/privacy) — 개발사와 설명, 2026년 12월 25일 확인.',
          '[README](https://github.com/thushan/olla/blob/main/readme.md) — 백엔드, 경로, 플랫폼, 설치.',
          '[릴리스 v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) — 2026년 11월 24일 공개.',
          '[보안 문서](https://thushan.github.io/olla/configuration/practices/security/), [기본 설정](https://github.com/thushan/olla/blob/main/config/config.yaml), [컨테이너 스크립트](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).',
          '[Docker 포트 공개](https://docs.docker.com/engine/network/port-publishing/) — 기본 호스트 주소.',
          '이슈 [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220), [288](https://github.com/thushan/olla/issues/288) — 열린 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 여러 모델 API를 위한 게이트웨이.',
          '[ClawRouter 리뷰](/ko/power-local-llm/clawrouter-review) — 에이전트용 비용 기반 라우팅.',
          '[Plano 리뷰](/ko/power-local-llm/plano-review) — 에이전트용 Envoy 기반 프록시.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
