// Higress Review: AI and API gateway for local and cloud models
// Slug: higress-review
// Sources (read 2026-12-25, no hands-on testing): higress.ai, higress-group/higress repository (README, ai-proxy and
// ai-load-balancer plugins), releases and security advisories. v2.2.8 (2026-11-30), last substantive commit 2026-12-10. No prices.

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
    originalSource: 'https://github.com/higress-group/higress',
    nugget: {
      angle: 'Security fixes live in plugin versions',
      fact: 'The project published advisories in November 2026 for gateway plugins, including a critical external-auth bypass, so plugin versions need checking as well as the gateway release.',
      sourceUrl: 'https://github.com/higress-group/higress/security/advisories',
      readDate: '2026-12-25',
    },
    title: 'Higress Review: Check Plugin Versions for Auth Fixes',
    seoTitle: 'Higress Review: Check Plugin Versions for Auth Fixes',
    intro: 'Higress is an open-source API and AI gateway, built on Istio and Envoy, that originated at Alibaba and is now a CNCF Sandbox project. This review is based on the official website, the repository, its plugin documentation and security advisories, read on 25 December 2026; PromptQuorum has not installed or tested Higress.',
    metaDescription: 'Higress review: a free gateway that can route to Ollama or vLLM. Check the plugin versions first, as advisories cover authentication and caching flaws.',
    twitterDescription: 'Higress review: a free gateway that can route to Ollama or vLLM. Check the plugin versions first, as advisories cover authentication and caching flaws.',
    audience: 'Developers and platform teams who want one gateway in front of local model servers and cloud providers.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'higress review',
    targetKeywords: [
      'higress review',
      'higress ai gateway',
      'higress ollama',
      'higress security advisory',
      'open source llm gateway',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress is a free, Apache-2.0 gateway that can send requests to local model servers such as Ollama or to cloud providers.** **If you run it already, check your plugin versions against the security advisories.**',
    quickAnswerTop: {
      en: {
        question: 'Can Higress route to a local model?',
        answer: 'Yes. Its ai-proxy plugin has an Ollama provider type with host and port settings, and the source also includes a vLLM provider. Clients can use the OpenAI chat completions format.',
        bullets: [
          'One Docker command starts the gateway with its web console on port 8001.',
          'Fixes for several advisories are in newer plugin versions.',
          'It is server infrastructure, not a desktop chat app.',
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
        label: 'What Is Higress?',
        anchor: 'what-is',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Running It With Local AI',
        anchor: 'local-ai-setup',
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
            text: 'Higress is an open-source gateway that can put local and cloud language models behind one OpenAI-style address.',
          },
          {
            type: 'plain-terms',
            text: 'Your apps talk to the gateway, and the gateway decides which model server gets each request.',
          },
        ],
        items: [
          'Version 2.2.8 was released on 30 November 2026; the latest code change we checked is from 10 December 2026.',
          'Local AI: configure the ai-proxy plugin with an Ollama or vLLM server.',
          'Security: advisories published in November 2026 include a critical authentication bypass, with fixes available.',
          'Licence: Apache-2.0; the project is in the CNCF Sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These points come from reading the documentation, source and advisories on 25 December 2026, not from running the gateway.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**External authorisation bypass (critical).** [Advisory GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg) describes a bypass when request bodies are forwarded to the auth service; it is fixed in ext-auth plugin 2.0.4, shipped with Higress 2.2.6.',
          '**Cached answers shared between users (medium).** [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7) says the ai-cache plugin keyed answers only by prompt; fixed in 2.2.6.',
          '**Consumer identity (high).** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54) covers older basic-auth, hmac-auth and oauth plugins; corrected builds came with 2.2.8. Check the plugin versions you actually load.',
          '**Registry location.** The quick start pulls from a registry in Hangzhou; the README lists mirrors for North America and Southeast Asia.',
          '**Open ports.** The console listens on port 8001; do not expose it to the internet without protection.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is Higress?',
        content: [
          '**Higress is a cloud-native gateway: it receives requests, applies plugins written for WebAssembly and forwards them to services or model providers.** For AI traffic the README lists a unified protocol, observability, load balancing, token rate limiting and caching, and it can host MCP servers.',
          'The current release is [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) from 30 November 2026 and the latest substantive commit we found is from 10 December 2026, so no stale-project warning applies. The maker website also promotes a commercial cloud gateway; this review covers only the open-source project.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Higress is free. A single Docker command starts it; Kubernetes users install with Helm.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Docker',
            'How to get it': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            Option: 'Kubernetes',
            'How to get it': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            Option: 'Mirror, North America',
            'How to get it': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            Option: 'Mirror, Southeast Asia',
            'How to get it': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            Option: 'Website and docs',
            'How to get it': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/higress-group/higress](https://github.com/higress-group/higress) (Apache-2.0)',
          },
        ],
        note: 'The image tag latest moves over time; pin a version for anything you depend on.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Running It With Local AI',
        content: [
          '**For local AI, add an Ollama provider in the ai-proxy plugin and set the server host and port; the default Ollama port is 11434.** The host must be reachable from inside the gateway container, so localhost usually will not point at your computer.',
          'Clients then call the gateway with the OpenAI chat completions format. The plugin can rotate or fail over between several API tokens, and a separate load balancer plugin spreads requests across model servers.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Platform teams** running Kubernetes who want AI and API traffic in one gateway.',
          '**Developers** who need one address for several model servers.',
          '**Not ideal** if you only want to chat with a model on one laptop.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[LiteLLM](/power-local-llm/litellm-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Key difference': 'Proxy for many model providers, written in Python',
          },
          {
            App: '[Olla](/power-local-llm/olla-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Apache-2.0',
            'Key difference': 'Lightweight proxy for local model servers',
          },
          {
            App: '[Plano](/power-local-llm/plano-review)',
            Platforms: 'Linux',
            License: 'Apache-2.0',
            'Key difference': 'AI-native proxy and data plane for agents',
          },
        ],
        note: 'The tools differ in scope; we did not compare them by testing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Higress free?',
            a: 'The open-source project is Apache-2.0. A commercial cloud gateway from Alibaba Cloud is a separate product.',
          },
          {
            q: 'Does it need Kubernetes?',
            a: 'No. The all-in-one Docker image runs without it; Helm is for Kubernetes.',
          },
          {
            q: 'Is Higress an API gateway or an AI gateway?',
            a: 'Both: it is built on Istio and Envoy and adds AI plugins.',
          },
          {
            q: 'Are the security advisories fixed?',
            a: 'Fixed versions are listed for the plugin flaws named above. Check which versions your installation loads.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Higress is worth a look if you want a full gateway in front of local and cloud models and already work with containers. It asks for more setup and care than a small proxy, and you should keep plugins current given the recent advisories. We have not tested performance or security.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[higress.ai](https://higress.ai) — product description, read 25 December 2026.',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, quick start, mirrors and features.',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — plugin flaws and fixed versions.',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — current release.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM Review](/power-local-llm/litellm-review) — a Python proxy for many providers.',
          '[Olla Review](/power-local-llm/olla-review) — a small proxy for local servers.',
          '[Plano Review](/power-local-llm/plano-review) — a proxy for agent traffic.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Higress Review: Check Plugin Versions for Auth Fixes',
      description: 'Higress review: a free gateway that can route to Ollama or vLLM. Check the plugin versions first, as advisories cover authentication and caching flaws.',
      url: 'https://www.promptquorum.com/power-local-llm/higress-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers and platform teams who want one gateway in front of local model servers and cloud providers.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/higress-review',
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
          name: 'Higress Review: Check Plugin Versions for Auth Fixes',
          item: 'https://www.promptquorum.com/power-local-llm/higress-review',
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
    title: 'Higress Review: Plugin-Versionen auf Fixes prüfen',
    seoTitle: 'Higress Review: Plugin-Versionen auf Fixes prüfen',
    intro: 'Higress ist ein quelloffenes API- und KI-Gateway auf Basis von Istio und Envoy, das bei Alibaba entstand und heute ein CNCF-Sandbox-Projekt ist. Diese Rezension stützt sich auf die offizielle Website, das Repository, die Plugin-Dokumentation und Sicherheitshinweise, gelesen am 25. Dezember 2026; PromptQuorum hat Higress weder installiert noch getestet.',
    metaDescription: 'Higress im Test: ein kostenloses Gateway für Ollama oder vLLM. Prüfen Sie zuerst die Plugin-Versionen, Sicherheitshinweise betreffen Login und Cache.',
    twitterDescription: 'Higress im Test: ein kostenloses Gateway für Ollama oder vLLM. Prüfen Sie zuerst die Plugin-Versionen, Sicherheitshinweise betreffen Login und Cache.',
    audience: 'Entwickler und Plattformteams, die ein Gateway vor lokale Modellserver und Cloud-Anbieter setzen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'higress test',
    targetKeywords: [
      'higress test',
      'higress ki gateway',
      'higress ollama',
      'higress sicherheitslücke',
      'open source llm gateway',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress ist ein kostenloses Gateway unter Apache 2.0, das Anfragen an lokale Modellserver wie Ollama oder an Cloud-Anbieter sendet.** **Wenn Sie es bereits betreiben, gleichen Sie Ihre Plugin-Versionen mit den Sicherheitshinweisen ab.**',
    quickAnswerTop: {
      de: {
        question: 'Kann Higress an ein lokales Modell weiterleiten?',
        answer: 'Ja. Das Plugin ai-proxy hat einen Anbietertyp für Ollama mit Host und Port, und im Quellcode liegt auch ein vLLM-Anbieter. Clients nutzen das Format der OpenAI-Chat-Completions.',
        bullets: [
          'Ein Docker-Befehl startet das Gateway samt Weboberfläche auf Port 8001.',
          'Korrekturen zu mehreren Hinweisen stecken in neueren Plugin-Versionen.',
          'Es ist Server-Infrastruktur, keine Desktop-Chat-App.',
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
        label: 'Was ist Higress?',
        anchor: 'what-is',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Betrieb mit lokaler KI',
        anchor: 'local-ai-setup',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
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
        label: 'Weiterführende Artikel',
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
            text: 'Higress ist ein quelloffenes Gateway, das lokale und Cloud-Sprachmodelle hinter eine Adresse im OpenAI-Format stellen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Ihre Apps sprechen mit dem Gateway, und das Gateway entscheidet, welcher Modellserver jede Anfrage bekommt.',
          },
        ],
        items: [
          'Version 2.2.8 erschien am 30. November 2026; die letzte geprüfte Codeänderung stammt vom 10. Dezember 2026.',
          'Lokale KI: das Plugin ai-proxy auf einen Ollama- oder vLLM-Server einstellen.',
          'Sicherheit: Hinweise vom November 2026 umfassen eine kritische Umgehung der Authentifizierung; Korrekturen liegen vor.',
          'Lizenz: Apache 2.0; das Projekt gehört zur CNCF Sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Punkte stammen aus Dokumentation, Quellcode und Sicherheitshinweisen, gelesen am 25. Dezember 2026, nicht aus einem Betrieb des Gateways.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Umgehung der externen Autorisierung (kritisch).** Der [Hinweis GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg) beschreibt eine Umgehung, wenn Anfrageinhalte an den Auth-Dienst weitergereicht werden; behoben im ext-auth-Plugin 2.0.4 mit Higress 2.2.6.',
          '**Zwischengespeicherte Antworten für mehrere Nutzer (mittel).** Laut [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7) ordnete das Plugin ai-cache Antworten nur dem Prompt zu; behoben in 2.2.6.',
          '**Nutzeridentität (hoch).** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54) betrifft ältere basic-auth-, hmac-auth- und oauth-Plugins; korrigierte Builds kamen mit 2.2.8. Prüfen Sie die tatsächlich geladenen Versionen.',
          '**Standort der Registry.** Der Schnellstart lädt aus einer Registry in Hangzhou; das README nennt Spiegel für Nordamerika und Südostasien.',
          '**Offene Ports.** Die Konsole lauscht auf Port 8001; stellen Sie sie nicht ungeschützt ins Internet.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist Higress?',
        content: [
          '**Higress ist ein Cloud-natives Gateway: Es nimmt Anfragen an, wendet WebAssembly-Plugins an und leitet sie an Dienste oder Modellanbieter weiter.** Für KI-Verkehr nennt das README ein einheitliches Protokoll, Beobachtbarkeit, Lastverteilung, Token-Limits und Caching; außerdem hostet es MCP-Server.',
          'Aktuell ist [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) vom 30. November 2026, der jüngste inhaltliche Commit stammt vom 10. Dezember 2026; ein Veraltungshinweis ist nicht nötig. Die Anbieterseite bewirbt auch ein kommerzielles Cloud-Gateway; diese Rezension behandelt nur das Open-Source-Projekt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Higress ist kostenlos. Ein Docker-Befehl startet es; unter Kubernetes installieren Sie mit Helm.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Docker',
            'So erhalten Sie es': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            Option: 'Kubernetes',
            'So erhalten Sie es': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            Option: 'Spiegel Nordamerika',
            'So erhalten Sie es': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            Option: 'Spiegel Südostasien',
            'So erhalten Sie es': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            Option: 'Website und Doku',
            'So erhalten Sie es': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/higress-group/higress](https://github.com/higress-group/higress) (Apache-2.0)',
          },
        ],
        note: 'Das Image-Tag latest ändert sich mit der Zeit; legen Sie für produktive Nutzung eine Version fest.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Betrieb mit lokaler KI',
        content: [
          '**Für lokale KI legen Sie im Plugin ai-proxy einen Ollama-Anbieter an und setzen Host und Port; der Standardport von Ollama ist 11434.** Der Host muss aus dem Gateway-Container erreichbar sein, localhost zeigt dort meist nicht auf Ihren Rechner.',
          'Clients rufen das Gateway dann im Format der OpenAI-Chat-Completions auf. Das Plugin kann zwischen mehreren API-Tokens wechseln und bei Ausfall umschalten; ein eigenes Lastverteilungs-Plugin verteilt Anfragen auf Modellserver.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Plattformteams** mit Kubernetes, die KI- und API-Verkehr in einem Gateway bündeln wollen.',
          '**Entwickler**, die eine Adresse für mehrere Modellserver brauchen.',
          '**Weniger geeignet**, wenn Sie nur auf einem Laptop mit einem Modell chatten wollen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Proxy für viele Modellanbieter, in Python',
          },
          {
            App: '[Olla](/de/power-local-llm/olla-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Schlanker Proxy für lokale Modellserver',
          },
          {
            App: '[Plano](/de/power-local-llm/plano-review)',
            Plattformen: 'Linux',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'KI-nativer Proxy und Datenebene für Agenten',
          },
        ],
        note: 'Die Werkzeuge haben unterschiedlichen Umfang; wir haben sie nicht durch Tests verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Higress kostenlos?',
            a: 'Das Open-Source-Projekt steht unter Apache 2.0. Das kommerzielle Cloud-Gateway von Alibaba Cloud ist ein eigenes Produkt.',
          },
          {
            q: 'Braucht es Kubernetes?',
            a: 'Nein. Das All-in-one-Docker-Image läuft ohne; Helm ist für Kubernetes gedacht.',
          },
          {
            q: 'Ist es ein API- oder ein KI-Gateway?',
            a: 'Beides: Es basiert auf Istio und Envoy und ergänzt KI-Plugins.',
          },
          {
            q: 'Sind die Sicherheitslücken behoben?',
            a: 'Für die genannten Plugin-Fehler sind korrigierte Versionen aufgeführt. Prüfen Sie, welche Versionen Ihre Installation lädt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Higress lohnt einen Blick, wenn Sie ein vollwertiges Gateway vor lokalen und Cloud-Modellen wollen und mit Containern arbeiten. Es verlangt mehr Einrichtung und Pflege als ein kleiner Proxy, und angesichts der jüngsten Hinweise sollten Plugins aktuell bleiben. Leistung und Sicherheit haben wir nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[higress.ai](https://higress.ai) — Produktbeschreibung, gelesen am 25. Dezember 2026.',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, Schnellstart, Spiegel und Funktionen.',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — Plugin-Fehler und korrigierte Versionen.',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — aktuelle Version.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LiteLLM-Test](/de/power-local-llm/litellm-review) — ein Python-Proxy für viele Anbieter.',
          '[Olla-Test](/de/power-local-llm/olla-review) — ein kleiner Proxy für lokale Server.',
          '[Plano-Test](/de/power-local-llm/plano-review) — ein Proxy für Agentenverkehr.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Higress im Test: Plugin-Versionen auf Fixes prüfen',
      description: 'Higress im Test: ein kostenloses Gateway für Ollama oder vLLM. Prüfen Sie zuerst die Plugin-Versionen, Sicherheitshinweise betreffen Login und Cache.',
      url: 'https://www.promptquorum.com/de/power-local-llm/higress-review',
      inLanguage: 'de',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Entwickler und Plattformteams, die ein Gateway vor lokale Modellserver und Cloud-Anbieter setzen wollen.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/de/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Startseite',
          item: 'https://www.promptquorum.com/de',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/de/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Higress im Test: Plugin-Versionen auf Fixes prüfen',
          item: 'https://www.promptquorum.com/de/power-local-llm/higress-review',
        },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Avis Higress : vérifiez bien la version des plugins',
    seoTitle: 'Avis Higress : vérifiez bien la version des plugins',
    intro: 'Higress est une passerelle API et IA open source basée sur Istio et Envoy, née chez Alibaba et devenue projet Sandbox de la CNCF. Cet avis repose sur le site officiel, le dépôt, la documentation des plugins et les avis de sécurité, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Higress.',
    metaDescription: 'Avis Higress : passerelle gratuite vers Ollama ou vLLM. Vérifiez d’abord la version des plugins, des failles d’authentification ont été publiées.',
    twitterDescription: 'Avis Higress : passerelle gratuite vers Ollama ou vLLM. Vérifiez d’abord la version des plugins, des failles d’authentification ont été publiées.',
    audience: 'Développeurs et équipes plateforme voulant une passerelle devant des serveurs de modèles locaux et des fournisseurs cloud.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'avis higress',
    targetKeywords: [
      'avis higress',
      'higress passerelle ia',
      'higress ollama',
      'higress faille de sécurité',
      'passerelle llm open source',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress est une passerelle gratuite sous Apache 2.0, capable d’envoyer les requêtes à des serveurs locaux comme Ollama ou à des fournisseurs cloud.** **Si vous l’utilisez déjà, comparez vos versions de plugins aux avis de sécurité.**',
    quickAnswerTop: {
      fr: {
        question: 'Higress peut-il router vers un modèle local ?',
        answer: 'Oui. Le plugin ai-proxy propose un type de fournisseur Ollama avec hôte et port, et le code contient aussi un fournisseur vLLM. Les clients utilisent le format chat completions d’OpenAI.',
        bullets: [
          'Une commande Docker lance la passerelle et sa console web sur le port 8001.',
          'Les correctifs de plusieurs avis sont dans des versions de plugins récentes.',
          'C’est une infrastructure serveur, pas une application de discussion.',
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
        label: 'Qu’est-ce que Higress ?',
        anchor: 'what-is',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Utilisation avec une IA locale',
        anchor: 'local-ai-setup',
      },
      {
        label: 'À qui cela convient',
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
            text: 'Higress est une passerelle open source qui place modèles locaux et cloud derrière une adresse au format OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Vos applications parlent à la passerelle, qui choisit le serveur de modèle pour chaque requête.',
          },
        ],
        items: [
          'La version 2.2.8 date du 30 novembre 2026 ; le dernier changement de code vérifié est du 10 décembre 2026.',
          'IA locale : configurez le plugin ai-proxy avec un serveur Ollama ou vLLM.',
          'Sécurité : les avis de novembre 2026 incluent un contournement critique d’authentification, avec correctifs.',
          'Licence : Apache 2.0 ; projet de la CNCF Sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points viennent de la documentation, du code et des avis lus le 25 décembre 2026, et non d’une exécution de la passerelle.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Contournement de l’autorisation externe (critique).** L’[avis GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg) décrit un contournement quand le corps des requêtes est transmis au service d’authentification ; corrigé dans le plugin ext-auth 2.0.4, livré avec Higress 2.2.6.',
          '**Réponses en cache partagées (moyen).** Selon [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7), le plugin ai-cache classait les réponses par seule invite ; corrigé en 2.2.6.',
          '**Identité du consommateur (élevé).** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54) vise d’anciens plugins basic-auth, hmac-auth et oauth ; les builds corrigés sont arrivés avec 2.2.8. Vérifiez les versions réellement chargées.',
          '**Emplacement du registre.** Le démarrage rapide télécharge depuis un registre à Hangzhou ; le README cite des miroirs en Amérique du Nord et en Asie du Sud-Est.',
          '**Ports ouverts.** La console écoute sur le port 8001 ; ne l’exposez pas à Internet sans protection.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que Higress ?',
        content: [
          '**Higress est une passerelle cloud native : elle reçoit les requêtes, applique des plugins WebAssembly et les transmet à des services ou fournisseurs de modèles.** Pour l’IA, le README cite protocole unifié, observabilité, répartition de charge, limites de tokens et cache ; elle héberge aussi des serveurs MCP.',
          'La version actuelle est la [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) du 30 novembre 2026 et le dernier commit de fond date du 10 décembre 2026 : aucun avertissement de projet inactif. Le site promeut aussi une passerelle cloud commerciale ; cet avis ne porte que sur le projet open source.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Higress est gratuit. Une commande Docker le démarre ; sous Kubernetes, on l’installe avec Helm.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Docker',
            'Comment l’obtenir': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            Option: 'Kubernetes',
            'Comment l’obtenir': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            Option: 'Miroir Amérique du Nord',
            'Comment l’obtenir': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            Option: 'Miroir Asie du Sud-Est',
            'Comment l’obtenir': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            Option: 'Site et doc',
            'Comment l’obtenir': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/higress-group/higress](https://github.com/higress-group/higress) (Apache-2.0)',
          },
        ],
        note: 'L’étiquette latest évolue avec le temps ; fixez une version pour un usage dont vous dépendez.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Utilisation avec une IA locale',
        content: [
          '**Pour l’IA locale, ajoutez un fournisseur Ollama dans le plugin ai-proxy et indiquez l’hôte et le port ; le port par défaut d’Ollama est 11434.** L’hôte doit être joignable depuis le conteneur, où localhost ne désigne généralement pas votre ordinateur.',
          'Les clients appellent ensuite la passerelle au format chat completions d’OpenAI. Le plugin peut alterner ou basculer entre plusieurs jetons d’API, et un plugin de répartition de charge distribue les requêtes entre serveurs.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui cela convient',
        items: [
          '**Équipes plateforme** sous Kubernetes voulant réunir trafic API et IA.',
          '**Développeurs** ayant besoin d’une adresse pour plusieurs serveurs de modèles.',
          '**Peu adapté** si vous voulez seulement discuter avec un modèle sur un portable.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'Différence principale': 'Proxy multi-fournisseurs écrit en Python',
          },
          {
            Application: '[Olla](/fr/power-local-llm/olla-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Apache-2.0',
            'Différence principale': 'Proxy léger pour serveurs de modèles locaux',
          },
          {
            Application: '[Plano](/fr/power-local-llm/plano-review)',
            Plateformes: 'Linux',
            Licence: 'Apache-2.0',
            'Différence principale': 'Proxy et plan de données pensés pour les agents',
          },
        ],
        note: 'Ces outils n’ont pas le même périmètre ; nous ne les avons pas comparés par des tests.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Higress est-il gratuit ?',
            a: 'Le projet open source est sous Apache 2.0. La passerelle cloud commerciale d’Alibaba Cloud est un produit distinct.',
          },
          {
            q: 'Faut-il Kubernetes ?',
            a: 'Non. L’image Docker tout-en-un fonctionne sans ; Helm sert à Kubernetes.',
          },
          {
            q: 'Passerelle API ou passerelle IA ?',
            a: 'Les deux : elle repose sur Istio et Envoy et ajoute des plugins IA.',
          },
          {
            q: 'Les failles sont-elles corrigées ?',
            a: 'Des versions corrigées sont indiquées pour les failles de plugins citées. Vérifiez les versions chargées chez vous.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Higress mérite l’attention si vous voulez une vraie passerelle devant des modèles locaux et cloud et maîtrisez les conteneurs. Elle demande plus de réglages qu’un petit proxy, et les avis récents imposent de tenir les plugins à jour. Performances et sécurité non testées.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[higress.ai](https://higress.ai) — description du produit, consultée le 25 décembre 2026.',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, démarrage rapide, miroirs et fonctions.',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — failles de plugins et versions corrigées.',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — version actuelle.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis LiteLLM](/fr/power-local-llm/litellm-review) — un proxy Python multi-fournisseurs.',
          '[Avis Olla](/fr/power-local-llm/olla-review) — un petit proxy pour serveurs locaux.',
          '[Avis Plano](/fr/power-local-llm/plano-review) — un proxy pour le trafic des agents.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Avis Higress : vérifiez bien la version des plugins',
      description: 'Avis Higress : passerelle gratuite vers Ollama ou vLLM. Vérifiez d’abord la version des plugins, des failles d’authentification ont été publiées.',
      url: 'https://www.promptquorum.com/fr/power-local-llm/higress-review',
      inLanguage: 'fr',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Développeurs et équipes plateforme voulant une passerelle devant des serveurs de modèles locaux et des fournisseurs cloud.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/fr/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Accueil',
          item: 'https://www.promptquorum.com/fr',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/fr/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Avis Higress : vérifiez bien la version des plugins',
          item: 'https://www.promptquorum.com/fr/power-local-llm/higress-review',
        },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Reseña de Higress: revisa la versión de los plugins',
    seoTitle: 'Reseña de Higress: revisa la versión de los plugins',
    intro: 'Higress es una pasarela de API e IA de código abierto basada en Istio y Envoy, nacida en Alibaba y hoy proyecto Sandbox de la CNCF. Esta reseña se basa en el sitio oficial, el repositorio, la documentación de plugins y los avisos de seguridad, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Higress.',
    metaDescription: 'Reseña de Higress: pasarela gratuita hacia Ollama o vLLM. Revisa antes la versión de los plugins, hay avisos sobre fallos de autenticación y caché.',
    twitterDescription: 'Reseña de Higress: pasarela gratuita hacia Ollama o vLLM. Revisa antes la versión de los plugins, hay avisos sobre fallos de autenticación y caché.',
    audience: 'Desarrolladores y equipos de plataforma que quieren una pasarela delante de modelos locales y proveedores en la nube.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'reseña higress',
    targetKeywords: [
      'reseña higress',
      'higress pasarela ia',
      'higress ollama',
      'higress aviso de seguridad',
      'pasarela llm código abierto',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress es una pasarela gratuita bajo Apache 2.0 que puede enviar peticiones a servidores locales como Ollama o a proveedores en la nube.** **Si ya la usas, compara las versiones de tus plugins con los avisos de seguridad.**',
    quickAnswerTop: {
      es: {
        question: '¿Higress puede enrutar hacia un modelo local?',
        answer: 'Sí. El plugin ai-proxy tiene un tipo de proveedor Ollama con host y puerto, y el código incluye también un proveedor vLLM. Los clientes usan el formato chat completions de OpenAI.',
        bullets: [
          'Un comando de Docker arranca la pasarela con su consola web en el puerto 8001.',
          'Las correcciones de varios avisos están en versiones nuevas de los plugins.',
          'Es infraestructura de servidor, no una aplicación de chat.',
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
        label: '¿Qué es Higress?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Uso con IA local',
        anchor: 'local-ai-setup',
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
            text: 'Higress es una pasarela abierta que pone modelos locales y en la nube detrás de una dirección con formato OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Tus aplicaciones hablan con la pasarela y ella decide qué servidor de modelos recibe cada petición.',
          },
        ],
        items: [
          'La versión 2.2.8 salió el 30 de noviembre de 2026; el último cambio de código revisado es del 10 de diciembre de 2026.',
          'IA local: configura el plugin ai-proxy con un servidor Ollama o vLLM.',
          'Seguridad: los avisos de noviembre de 2026 incluyen una omisión crítica de autenticación, ya corregida.',
          'Licencia: Apache 2.0; proyecto de la CNCF Sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos puntos salen de la documentación, el código y los avisos leídos el 25 de diciembre de 2026, no de ejecutar la pasarela.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Omisión de la autorización externa (crítica).** El [aviso GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg) describe una omisión cuando el cuerpo de la petición se envía al servicio de autenticación; corregida en el plugin ext-auth 2.0.4, incluido en Higress 2.2.6.',
          '**Respuestas en caché compartidas (media).** Según [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7), el plugin ai-cache clasificaba respuestas solo por el prompt; corregido en 2.2.6.',
          '**Identidad del consumidor (alta).** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54) afecta a plugins antiguos basic-auth, hmac-auth y oauth; las compilaciones corregidas llegaron con 2.2.8. Revisa las versiones que cargas.',
          '**Ubicación del registro.** El inicio rápido descarga de un registro en Hangzhou; el README cita espejos para Norteamérica y el Sudeste Asiático.',
          '**Puertos abiertos.** La consola escucha en el puerto 8001; no la expongas a internet sin protección.',
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es Higress?',
        content: [
          '**Higress es una pasarela nativa de la nube: recibe peticiones, aplica plugins WebAssembly y las reenvía a servicios o proveedores de modelos.** Para IA, el README cita protocolo unificado, observabilidad, balanceo de carga, límites de tokens y caché, y aloja servidores MCP.',
          'La versión actual es la [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) del 30 de noviembre de 2026 y el último commit relevante es del 10 de diciembre de 2026, así que no corresponde aviso de inactividad. La web también promociona una pasarela comercial en la nube; esta reseña trata solo el proyecto abierto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Higress es gratis. Un comando de Docker lo arranca; en Kubernetes se instala con Helm.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            'Opción': 'Kubernetes',
            'Cómo obtenerlo': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            'Opción': 'Espejo Norteamérica',
            'Cómo obtenerlo': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            'Opción': 'Espejo Sudeste Asiático',
            'Cómo obtenerlo': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            'Opción': 'Sitio y documentación',
            'Cómo obtenerlo': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/higress-group/higress](https://github.com/higress-group/higress) (Apache-2.0)',
          },
        ],
        note: 'La etiqueta latest cambia con el tiempo; fija una versión si dependes de ella.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Uso con IA local',
        content: [
          '**Para IA local, añade un proveedor Ollama en el plugin ai-proxy e indica host y puerto; el puerto habitual de Ollama es 11434.** El host debe ser accesible desde el contenedor, donde localhost normalmente no apunta a tu equipo.',
          'Los clientes llaman a la pasarela con el formato chat completions de OpenAI. El plugin puede alternar y conmutar entre varios tokens de API, y un plugin de balanceo reparte las peticiones entre servidores de modelos.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos de plataforma** con Kubernetes que quieren unir tráfico de API e IA.',
          '**Desarrolladores** que necesitan una dirección para varios servidores de modelos.',
          '**Poco indicado** si solo quieres chatear con un modelo en un portátil.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[LiteLLM](/es/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Diferencia clave': 'Proxy para muchos proveedores, en Python',
          },
          {
            App: '[Olla](/es/power-local-llm/olla-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Proxy ligero para servidores de modelos locales',
          },
          {
            App: '[Plano](/es/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Proxy y plano de datos pensados para agentes',
          },
        ],
        note: 'Tienen alcances distintos; no los comparamos con pruebas.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Higress es gratis?',
            a: 'El proyecto abierto es Apache 2.0. La pasarela comercial de Alibaba Cloud es un producto aparte.',
          },
          {
            q: '¿Necesita Kubernetes?',
            a: 'No. La imagen Docker todo en uno funciona sin él; Helm es para Kubernetes.',
          },
          {
            q: '¿Es pasarela de API o de IA?',
            a: 'Ambas: se basa en Istio y Envoy y añade plugins de IA.',
          },
          {
            q: '¿Están corregidos los fallos?',
            a: 'Hay versiones corregidas para los fallos de plugins citados. Comprueba qué versiones carga tu instalación.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Higress merece atención si quieres una pasarela completa delante de modelos locales y en la nube y ya trabajas con contenedores. Exige más configuración que un proxy pequeño, y los avisos recientes obligan a mantener los plugins al día. No hemos probado rendimiento ni seguridad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[higress.ai](https://higress.ai) — descripción del producto, leída el 25 de diciembre de 2026.',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, inicio rápido, espejos y funciones.',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — fallos de plugins y versiones corregidas.',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — versión actual.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LiteLLM](/es/power-local-llm/litellm-review) — un proxy en Python para muchos proveedores.',
          '[Reseña de Olla](/es/power-local-llm/olla-review) — un proxy pequeño para servidores locales.',
          '[Reseña de Plano](/es/power-local-llm/plano-review) — un proxy para tráfico de agentes.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Reseña de Higress: revisa la versión de los plugins',
      description: 'Reseña de Higress: pasarela gratuita hacia Ollama o vLLM. Revisa antes la versión de los plugins, hay avisos sobre fallos de autenticación y caché.',
      url: 'https://www.promptquorum.com/es/power-local-llm/higress-review',
      inLanguage: 'es',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Desarrolladores y equipos de plataforma que quieren una pasarela delante de modelos locales y proveedores en la nube.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/es/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: 'https://www.promptquorum.com/es',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/es/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Reseña de Higress: revisa la versión de los plugins',
          item: 'https://www.promptquorum.com/es/power-local-llm/higress-review',
        },
      ],
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Análise do Higress: confira a versão dos plugins',
    seoTitle: 'Análise do Higress: confira a versão dos plugins',
    intro: 'Higress é um gateway de API e IA de código aberto baseado em Istio e Envoy, criado na Alibaba e hoje projeto Sandbox da CNCF. Esta análise se baseia no site oficial, no repositório, na documentação dos plugins e nos avisos de segurança, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Higress.',
    metaDescription: 'Análise do Higress: gateway gratuito para Ollama ou vLLM. Confira antes a versão dos plugins, há avisos sobre falhas de autenticação e de cache.',
    twitterDescription: 'Análise do Higress: gateway gratuito para Ollama ou vLLM. Confira antes a versão dos plugins, há avisos sobre falhas de autenticação e de cache.',
    audience: 'Desenvolvedores e equipes de plataforma que querem um gateway à frente de modelos locais e provedores na nuvem.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'análise higress',
    targetKeywords: [
      'análise higress',
      'higress gateway de ia',
      'higress ollama',
      'higress aviso de segurança',
      'gateway llm código aberto',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress é um gateway gratuito sob Apache 2.0 que envia requisições a servidores locais como o Ollama ou a provedores na nuvem.** **Se você já o usa, compare as versões dos plugins com os avisos de segurança.**',
    quickAnswerTop: {
      pt: {
        question: 'O Higress roteia para um modelo local?',
        answer: 'Sim. O plugin ai-proxy tem um tipo de provedor Ollama com host e porta, e o código inclui também um provedor vLLM. Os clientes usam o formato chat completions da OpenAI.',
        bullets: [
          'Um comando Docker sobe o gateway com o console web na porta 8001.',
          'As correções de vários avisos estão em versões novas dos plugins.',
          'É infraestrutura de servidor, não um app de chat.',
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
        label: 'O que é o Higress?',
        anchor: 'what-is',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Uso com IA local',
        anchor: 'local-ai-setup',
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
        label: 'Leituras relacionadas',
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
            text: 'Higress é um gateway aberto que coloca modelos locais e na nuvem atrás de um endereço no formato OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Seus apps falam com o gateway e ele decide qual servidor de modelo recebe cada requisição.',
          },
        ],
        items: [
          'A versão 2.2.8 saiu em 30 de novembro de 2026; a última mudança de código verificada é de 10 de dezembro de 2026.',
          'IA local: configure o plugin ai-proxy com um servidor Ollama ou vLLM.',
          'Segurança: avisos de novembro de 2026 incluem uma falha crítica de autenticação, já corrigida.',
          'Licença: Apache 2.0; projeto da CNCF Sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esses pontos vêm da documentação, do código e dos avisos lidos em 25 de dezembro de 2026, não de rodar o gateway.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Desvio da autorização externa (crítico).** O [aviso GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg) descreve um desvio quando o corpo da requisição vai ao serviço de autenticação; corrigido no plugin ext-auth 2.0.4, incluído no Higress 2.2.6.',
          '**Respostas em cache compartilhadas (médio).** Segundo [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7), o plugin ai-cache indexava respostas só pelo prompt; corrigido na 2.2.6.',
          '**Identidade do consumidor (alto).** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54) afeta plugins antigos basic-auth, hmac-auth e oauth; as versões corrigidas vieram com a 2.2.8. Confira o que você carrega.',
          '**Local do registro.** O início rápido baixa de um registro em Hangzhou; o README lista espelhos na América do Norte e no Sudeste Asiático.',
          '**Portas abertas.** O console escuta na porta 8001; não o exponha à internet sem proteção.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o Higress?',
        content: [
          '**Higress é um gateway nativo de nuvem: recebe requisições, aplica plugins WebAssembly e as encaminha a serviços ou provedores de modelos.** Para IA, o README cita protocolo unificado, observabilidade, balanceamento de carga, limites de tokens e cache, e ele hospeda servidores MCP.',
          'A versão atual é a [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8), de 30 de novembro de 2026, e o último commit relevante é de 10 de dezembro de 2026; não há aviso de projeto parado. O site também divulga um gateway comercial em nuvem; esta análise trata só do projeto aberto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Higress é gratuito. Um comando Docker o inicia; em Kubernetes, instale com Helm.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Docker',
            'Como obter': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            'Opção': 'Kubernetes',
            'Como obter': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            'Opção': 'Espelho América do Norte',
            'Como obter': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            'Opção': 'Espelho Sudeste Asiático',
            'Como obter': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            'Opção': 'Site e documentação',
            'Como obter': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/higress-group/higress](https://github.com/higress-group/higress) (Apache-2.0)',
          },
        ],
        note: 'A tag latest muda com o tempo; fixe uma versão no que for importante.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'Uso com IA local',
        content: [
          '**Para IA local, adicione um provedor Ollama no plugin ai-proxy e informe host e porta; a porta padrão do Ollama é 11434.** O host precisa ser acessível de dentro do contêiner, onde localhost em geral não aponta para o seu computador.',
          'Os clientes chamam o gateway no formato chat completions da OpenAI. O plugin pode alternar e fazer failover entre vários tokens de API, e um plugin de balanceamento distribui requisições entre servidores de modelos.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Equipes de plataforma** com Kubernetes que querem unir tráfego de API e IA.',
          '**Desenvolvedores** que precisam de um endereço para vários servidores de modelos.',
          '**Pouco indicado** se você só quer conversar com um modelo num notebook.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'MIT',
            'Principal diferença': 'Proxy para muitos provedores, em Python',
          },
          {
            App: '[Olla](/pt/power-local-llm/olla-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Proxy leve para servidores de modelos locais',
          },
          {
            App: '[Plano](/pt/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Proxy e plano de dados voltados a agentes',
          },
        ],
        note: 'Têm escopos diferentes; não os comparamos com testes.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Higress é gratuito?',
            a: 'O projeto aberto é Apache 2.0. O gateway comercial da Alibaba Cloud é um produto separado.',
          },
          {
            q: 'Precisa de Kubernetes?',
            a: 'Não. A imagem Docker tudo em um roda sem ele; o Helm é para Kubernetes.',
          },
          {
            q: 'É gateway de API ou de IA?',
            a: 'Os dois: é baseado em Istio e Envoy e acrescenta plugins de IA.',
          },
          {
            q: 'As falhas foram corrigidas?',
            a: 'Há versões corrigidas para as falhas de plugins citadas. Veja quais versões sua instalação carrega.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Higress vale a atenção se você quer um gateway completo à frente de modelos locais e na nuvem e já usa contêineres. Pede mais configuração que um proxy pequeno, e os avisos recentes exigem plugins atualizados. Não testamos desempenho nem segurança.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[higress.ai](https://higress.ai) — descrição do produto, lida em 25 de dezembro de 2026.',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, início rápido, espelhos e recursos.',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — falhas de plugins e versões corrigidas.',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — versão atual.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise: LiteLLM](/pt/power-local-llm/litellm-review) — um proxy em Python para muitos provedores.',
          '[Análise: Olla](/pt/power-local-llm/olla-review) — um proxy pequeno para servidores locais.',
          '[Análise: Plano](/pt/power-local-llm/plano-review) — um proxy para tráfego de agentes.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Análise do Higress: confira a versão dos plugins',
      description: 'Análise do Higress: gateway gratuito para Ollama ou vLLM. Confira antes a versão dos plugins, há avisos sobre falhas de autenticação e de cache.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/higress-review',
      inLanguage: 'pt-BR',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Desenvolvedores e equipes de plataforma que querem um gateway à frente de modelos locais e provedores na nuvem.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/pt/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Início',
          item: 'https://www.promptquorum.com/pt',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/pt/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Análise do Higress: confira a versão dos plugins',
          item: 'https://www.promptquorum.com/pt/power-local-llm/higress-review',
        },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Higressレビュー：認証の修正はプラグインの版を確認',
    seoTitle: 'Higressレビュー：認証の修正はプラグインの版を確認',
    intro: 'HigressはIstioとEnvoyを基盤とするオープンソースのAPI・AIゲートウェイで、Alibabaで生まれ、現在はCNCFのSandboxプロジェクトです。本記事は公式サイト、リポジトリ、プラグイン資料、セキュリティ勧告を2026年12月25日に確認したもので、PromptQuorumはHigressをインストールも検証もしていません。',
    metaDescription: 'Higressレビュー：OllamaやvLLMへ振り分けられる無料ゲートウェイ。認証やキャッシュの勧告があるため、まずプラグインの版を確認してください。',
    twitterDescription: 'Higressレビュー：OllamaやvLLMへ振り分けられる無料ゲートウェイ。認証やキャッシュの勧告があるため、まずプラグインの版を確認してください。',
    audience: 'ローカルのモデルサーバーとクラウドの前にゲートウェイを置きたい開発者とプラットフォームチーム。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'higress レビュー',
    targetKeywords: [
      'higress レビュー',
      'higress aiゲートウェイ',
      'higress ollama',
      'higress 脆弱性',
      'llmゲートウェイ オープンソース',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**HigressはApache 2.0の無料ゲートウェイで、OllamaなどのローカルサーバーやクラウドへリクエストをAPI経由で振り分けられます。** **利用中の場合は、プラグインの版をセキュリティ勧告と照合してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Higressはローカルモデルに振り分けられますか。',
        answer: 'はい。ai-proxyプラグインにはホストとポートを指定するOllama用の提供元があり、ソースにはvLLM用もあります。クライアントはOpenAIのchat completions形式を使います。',
        bullets: [
          'Dockerコマンド1つで、8001番の管理画面付きで起動します。',
          '複数の勧告の修正は、新しいプラグイン版に含まれます。',
          'サーバー向けの基盤で、デスクトップのチャットアプリではありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'Higressとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ローカルAIで使う',
        anchor: 'local-ai-setup',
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
        label: 'まとめ',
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
            text: 'Higressは、ローカルとクラウドの言語モデルをOpenAI形式の1つの窓口にまとめられるオープンソースのゲートウェイです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリはゲートウェイに話しかけ、ゲートウェイがどのモデルサーバーに送るかを決めます。',
          },
        ],
        items: [
          'バージョン2.2.8は2026年11月30日公開で、確認した直近のコード変更は2026年12月10日です。',
          'ローカルAI：ai-proxyプラグインにOllamaかvLLMのサーバーを設定します。',
          'セキュリティ：2026年11月公開の勧告には重大な認証回避が含まれ、修正版があります。',
          'ライセンスはApache 2.0で、CNCF Sandboxのプロジェクトです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上は2026年12月25日に読んだドキュメント、ソース、勧告に基づき、ゲートウェイを動かした結果ではありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**外部認可の回避（重大）。** [勧告GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg)は、リクエスト本文を認可サービスへ渡す設定での回避を説明しています。Higress 2.2.6に含まれるext-auth 2.0.4で修正されています。',
          '**キャッシュ応答の共有（中）。** [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7)によると、ai-cacheはプロンプトのみで応答を管理していました。2.2.6で修正されています。',
          '**利用者の識別（高）。** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54)は古いbasic-auth、hmac-auth、oauthが対象で、修正ビルドは2.2.8で提供されました。実際に読み込む版を確認してください。',
          '**レジストリの場所。** クイックスタートは杭州のレジストリから取得します。READMEには北米と東南アジアのミラーがあります。',
          '**公開ポート。** 管理画面は8001番です。保護なしでインターネットに公開しないでください。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Higressとは',
        content: [
          '**Higressはクラウドネイティブなゲートウェイで、リクエストを受けてWebAssemblyプラグインを適用し、サービスやモデル提供元へ転送します。** AI向けに、READMEは統一プロトコル、可観測性、負荷分散、トークン制限、キャッシュを挙げ、MCPサーバーの公開にも対応します。',
          '現行版は2026年11月30日の[v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8)で、直近の実質的なコミットは2026年12月10日のため、更新停止の警告は該当しません。公式サイトは商用クラウド版も紹介していますが、本記事はオープンソース版のみを扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Higressは無料です。Dockerコマンド1つで起動し、KubernetesではHelmで導入します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Docker',
            '入手方法': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            '項目': 'Kubernetes',
            '入手方法': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            '項目': 'ミラー（北米）',
            '入手方法': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            '項目': 'ミラー（東南アジア）',
            '入手方法': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            '項目': '公式サイト・資料',
            '入手方法': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/higress-group/higress](https://github.com/higress-group/higress)（Apache-2.0）',
          },
        ],
        note: 'latestタグの中身は変わります。重要な用途では版を固定してください。日本に近い利用者は東南アジアのミラーも選べます。',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'ローカルAIで使う',
        content: [
          '**ローカルAIにはai-proxyプラグインでOllamaの提供元を追加し、ホストとポートを指定します。Ollamaの既定ポートは11434です。** ホストはコンテナ内から届く必要があり、localhostは通常、手元のPCを指しません。',
          'クライアントはOpenAIのchat completions形式でゲートウェイを呼びます。プラグインは複数のAPIトークンを切り替え、障害時に退避でき、別の負荷分散プラグインがモデルサーバーに振り分けます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Kubernetesを使う**、APIとAIの通信をまとめたいチーム。',
          '**複数のモデルサーバー**を1つの窓口にしたい開発者。',
          '**向かないのは**、1台のノートPCでモデルと会話したいだけの人です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '対応OS': 'Mac, Windows, Linux',
            'ライセンス': 'MIT',
            '主な違い': '多数の提供元に対応するPython製プロキシ',
          },
          {
            'アプリ': '[Olla](/ja/power-local-llm/olla-review)',
            '対応OS': 'Mac, Windows, Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'ローカルサーバー向けの軽量プロキシ',
          },
          {
            'アプリ': '[Plano](/ja/power-local-llm/plano-review)',
            '対応OS': 'Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'エージェント向けのプロキシ兼データプレーン',
          },
        ],
        note: '対象範囲が異なります。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Higressは無料ですか。',
            a: 'オープンソース版はApache 2.0です。Alibaba Cloudの商用ゲートウェイは別の製品です。',
          },
          {
            q: 'Kubernetesは必須ですか。',
            a: 'いいえ。オールインワンのDockerイメージは単体で動き、HelmはKubernetes用です。',
          },
          {
            q: 'APIゲートウェイですか、AIゲートウェイですか。',
            a: '両方です。IstioとEnvoyを基盤にAIプラグインを加えています。',
          },
          {
            q: '脆弱性は修正済みですか。',
            a: '上記のプラグインの問題には修正版が示されています。自分の環境で読み込む版を確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Higressは、ローカルとクラウドのモデルの前に本格的なゲートウェイを置きたく、コンテナに慣れているなら検討する価値があります。小さなプロキシより設定と管理が必要で、最近の勧告を踏まえプラグインを最新に保ってください。性能と安全性は検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[higress.ai](https://higress.ai) — 製品説明（2026年12月25日確認）。',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, クイックスタート、ミラー、機能。',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — プラグインの問題と修正版。',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — 現行版。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLMレビュー](/ja/power-local-llm/litellm-review) — 多くの提供元向けのPythonプロキシ。',
          '[Ollaレビュー](/ja/power-local-llm/olla-review) — ローカルサーバー向けの小型プロキシ。',
          '[Planoレビュー](/ja/power-local-llm/plano-review) — エージェント通信向けプロキシ。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Higressレビュー：認証の修正はプラグインの版を確認',
      description: 'Higressレビュー：OllamaやvLLMへ振り分けられる無料ゲートウェイ。認証やキャッシュの勧告があるため、まずプラグインの版を確認してください。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/higress-review',
      inLanguage: 'ja',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'ローカルのモデルサーバーとクラウドの前にゲートウェイを置きたい開発者とプラットフォームチーム。',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ja/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'ホーム',
          item: 'https://www.promptquorum.com/ja',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/ja/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Higressレビュー：認証の修正はプラグインの版を確認',
          item: 'https://www.promptquorum.com/ja/power-local-llm/higress-review',
        },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Higress评测：部署前先核对插件版本是否已包含修复',
    seoTitle: 'Higress评测：部署前先核对插件版本是否已包含修复',
    intro: 'Higress 是基于 Istio 和 Envoy 的开源 API 与 AI 网关，起源于阿里巴巴，现为 CNCF 沙箱项目。本文依据官方网站、代码仓库、插件文档和安全公告（2026年12月25日查阅）撰写，PromptQuorum 未安装或测试 Higress。',
    metaDescription: 'Higress 评测：可将请求路由到 Ollama 或 vLLM 的免费网关。由于有涉及认证与缓存的安全公告，部署前请先核对插件版本，本文列出相关修复版本。',
    twitterDescription: 'Higress 评测：可将请求路由到 Ollama 或 vLLM 的免费网关。由于有涉及认证与缓存的安全公告，部署前请先核对插件版本，本文列出相关修复版本。',
    audience: '希望在本地模型服务器和云端提供方之前放置统一网关的开发者与平台团队。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'higress 评测',
    targetKeywords: [
      'higress 评测',
      'higress ai 网关',
      'higress ollama',
      'higress 安全公告',
      '开源 llm 网关',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress 是 Apache 2.0 免费网关，可把请求发往 Ollama 等本地服务器或云端提供方。** **如果已经在使用，请对照安全公告核对插件版本。**',
    quickAnswerTop: {
      zh: {
        question: 'Higress 能把请求路由到本地模型吗？',
        answer: '可以。ai-proxy 插件提供 Ollama 提供方类型，可设置主机和端口，源代码中还有 vLLM 提供方。客户端使用 OpenAI chat completions 格式。',
        bullets: [
          '一条 Docker 命令即可启动网关及 8001 端口的网页控制台。',
          '多项公告的修复包含在较新的插件版本中。',
          '这是服务器基础设施，不是桌面聊天应用。',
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
        label: 'Higress 是什么？',
        anchor: 'what-is',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '搭配本地 AI 使用',
        anchor: 'local-ai-setup',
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
        label: '相关阅读',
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
            text: 'Higress 是可把本地与云端语言模型统一到一个 OpenAI 格式地址的开源网关。',
          },
          {
            type: 'plain-terms',
            text: '应用只和网关通信，由网关决定每个请求交给哪台模型服务器。',
          },
        ],
        items: [
          '2.2.8 版发布于2026年11月30日，查到的最新代码改动为2026年12月10日。',
          '本地 AI：在 ai-proxy 插件中配置 Ollama 或 vLLM 服务器。',
          '安全：2026年11月发布的公告包含一个严重的认证绕过，已有修复版本。',
          '许可证为 Apache 2.0，属 CNCF 沙箱项目。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自2026年12月25日对文档、源代码和公告的阅读，并非运行网关所得。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**外部鉴权绕过（严重）。** [公告 GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg) 描述了在把请求体转发给鉴权服务时的绕过；ext-auth 插件 2.0.4 已修复，随 Higress 2.2.6 发布。',
          '**缓存回答跨用户共享（中危）。** [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7) 称 ai-cache 插件仅按提示词缓存回答，已在 2.2.6 修复。',
          '**调用方身份（高危）。** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54) 涉及旧版 basic-auth、hmac-auth、oauth 插件，修复构建随 2.2.8 提供。请核对实际加载的版本。',
          '**镜像仓库位置。** 快速开始从杭州仓库拉取，README 还列出北美和东南亚镜像。',
          '**开放端口。** 控制台监听 8001 端口，勿在无保护的情况下暴露到公网。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Higress 是什么？',
        content: [
          '**Higress 是云原生网关：接收请求、执行 WebAssembly 插件，再转发给服务或模型提供方。** 针对 AI 流量，README 列出统一协议、可观测性、负载均衡、token 限流和缓存，还可托管 MCP 服务器。',
          '当前版本为2026年11月30日的 [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8)，最近的实质性提交为2026年12月10日，不适用停更警告。官网同时推广商业云网关，本文只讨论开源项目。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Higress 免费。一条 Docker 命令即可启动，Kubernetes 用户用 Helm 安装。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'Docker',
            '获取方式': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            '项目': 'Kubernetes',
            '获取方式': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            '项目': '北美镜像',
            '获取方式': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            '项目': '东南亚镜像',
            '获取方式': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            '项目': '官网与文档',
            '获取方式': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/higress-group/higress](https://github.com/higress-group/higress)（Apache-2.0）',
          },
        ],
        note: 'latest 标签会随时间变化，重要场景请固定版本。',
      },
      localAi: {
        id: 'local-ai-setup',
        title: '搭配本地 AI 使用',
        content: [
          '**要用本地 AI，在 ai-proxy 插件中添加 Ollama 提供方并设置主机与端口，Ollama 默认端口为 11434。** 主机必须能从网关容器内访问，容器中的 localhost 通常并不指向你的电脑。',
          '随后客户端按 OpenAI chat completions 格式调用网关。插件支持多个 API 令牌的轮换与故障切换，另有负载均衡插件在模型服务器间分配请求。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**使用 Kubernetes** 并希望统一 API 与 AI 流量的平台团队。',
          '**需要一个地址对接多台模型服务器**的开发者。',
          '**不太适合**只想在一台笔记本上与模型聊天的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '平台': 'Mac, Windows, Linux',
            '许可证': 'MIT',
            '主要区别': '支持众多提供方的 Python 代理',
          },
          {
            '应用': '[Olla](/zh/power-local-llm/olla-review)',
            '平台': 'Mac, Windows, Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '面向本地模型服务器的轻量代理',
          },
          {
            '应用': '[Plano](/zh/power-local-llm/plano-review)',
            '平台': 'Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '面向代理应用的 AI 原生代理与数据面',
          },
        ],
        note: '各工具定位不同，我们没有做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Higress 免费吗？',
            a: '开源项目采用 Apache 2.0。阿里云的商业网关是另一个产品。',
          },
          {
            q: '必须用 Kubernetes 吗？',
            a: '不必。一体化 Docker 镜像可单独运行，Helm 用于 Kubernetes。',
          },
          {
            q: '它是 API 网关还是 AI 网关？',
            a: '两者都是：基于 Istio 和 Envoy 并增加 AI 插件。',
          },
          {
            q: '安全问题修复了吗？',
            a: '上述插件问题均列出了修复版本，请确认你的部署加载的版本。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想在本地与云端模型之前放置完整网关并熟悉容器，Higress 值得考察。它比小型代理需要更多配置与维护，鉴于近期公告请保持插件更新。性能与安全未经测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[higress.ai](https://higress.ai) — 产品介绍，2026年12月25日查阅。',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, 快速开始、镜像与功能。',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — 插件问题与修复版本。',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — 当前版本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review) — 支持多提供方的 Python 代理。',
          '[Olla 评测](/zh/power-local-llm/olla-review) — 面向本地服务器的轻量代理。',
          '[Plano 评测](/zh/power-local-llm/plano-review) — 面向代理流量的代理。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Higress评测：部署前先核对插件版本是否已包含修复',
      description: 'Higress 评测：可将请求路由到 Ollama 或 vLLM 的免费网关。由于有涉及认证与缓存的安全公告，部署前请先核对插件版本，本文列出相关修复版本。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/higress-review',
      inLanguage: 'zh',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: '希望在本地模型服务器和云端提供方之前放置统一网关的开发者与平台团队。',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/zh/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: 'https://www.promptquorum.com/zh',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/zh/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Higress评测：部署前先核对插件版本是否已包含修复',
          item: 'https://www.promptquorum.com/zh/power-local-llm/higress-review',
        },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'مراجعة Higress: تحقق من إصدارات الإضافات الأمنية أولًا',
    seoTitle: 'مراجعة Higress: تحقق من إصدارات الإضافات الأمنية أولًا',
    intro: 'Higress بوابة مفتوحة المصدر لواجهات البرمجة والذكاء الاصطناعي مبنية على Istio وEnvoy، نشأت في Alibaba وهي اليوم مشروع في CNCF Sandbox. تعتمد هذه المراجعة على الموقع الرسمي والمستودع ووثائق الإضافات والتنبيهات الأمنية بعد قراءتها في 25 ديسمبر 2026، ولم يثبّت PromptQuorum أداة Higress أو يختبرها.',
    metaDescription: 'مراجعة Higress: بوابة مجانية توجّه الطلبات إلى Ollama أو vLLM. تحقق أولًا من إصدارات الإضافات بسبب تنبيهات المصادقة والتخزين المؤقت.',
    twitterDescription: 'مراجعة Higress: بوابة مجانية توجّه الطلبات إلى Ollama أو vLLM. تحقق أولًا من إصدارات الإضافات بسبب تنبيهات المصادقة والتخزين المؤقت.',
    audience: 'المطورون وفرق المنصات الذين يريدون بوابة واحدة أمام خوادم النماذج المحلية ومزودي السحابة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة higress',
    targetKeywords: [
      'مراجعة higress',
      'بوابة ذكاء اصطناعي higress',
      'higress ollama',
      'تنبيه أمني higress',
      'بوابة llm مفتوحة المصدر',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress بوابة مجانية برخصة Apache 2.0 يمكنها إرسال الطلبات إلى خوادم محلية مثل Ollama أو إلى مزودي السحابة.** **إن كنت تشغّلها فقارن إصدارات إضافاتك بالتنبيهات الأمنية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يوجّه Higress الطلبات إلى نموذج محلي؟',
        answer: 'نعم. تملك إضافة ai-proxy نوع مزود Ollama بإعداد المضيف والمنفذ، وفي الشيفرة مزود vLLM أيضًا. وتستخدم العملاء صيغة chat completions من OpenAI.',
        bullets: [
          'أمر Docker واحد يشغّل البوابة ولوحة الويب على المنفذ 8001.',
          'إصلاحات عدة تنبيهات موجودة في إصدارات أحدث من الإضافات.',
          'إنها بنية خوادم لا تطبيق محادثة مكتبي.',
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
        label: 'ما هو Higress؟',
        anchor: 'what-is',
      },
      {
        label: 'طريقة الحصول',
        anchor: 'get-it',
      },
      {
        label: 'التشغيل مع الذكاء الاصطناعي المحلي',
        anchor: 'local-ai-setup',
      },
      {
        label: 'لمن يناسب',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Higress بوابة مفتوحة المصدر تجمع النماذج اللغوية المحلية والسحابية خلف عنوان واحد بصيغة OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'تتحدث تطبيقاتك إلى البوابة، وهي تقرر أي خادم نماذج يستقبل كل طلب.',
          },
        ],
        items: [
          'صدر الإصدار 2.2.8 في 30 نوفمبر 2026، وآخر تغيير برمجي تحققنا منه بتاريخ 10 ديسمبر 2026.',
          'الذكاء الاصطناعي المحلي: اضبط إضافة ai-proxy على خادم Ollama أو vLLM.',
          'الأمان: تنبيهات نوفمبر 2026 تشمل تجاوزًا حرجًا للمصادقة مع توفر الإصلاح.',
          'الرخصة Apache 2.0 والمشروع ضمن CNCF Sandbox.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه النقاط مأخوذة من الوثائق والشيفرة والتنبيهات المقروءة في 25 ديسمبر 2026، لا من تشغيل البوابة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**تجاوز التفويض الخارجي (حرج).** يصف [التنبيه GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg) تجاوزًا عند تمرير جسم الطلب إلى خدمة المصادقة، وأُصلح في إضافة ext-auth 2.0.4 المضمّنة في Higress 2.2.6.',
          '**إجابات مخزنة مشتركة بين المستخدمين (متوسط).** بحسب [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7) كانت إضافة ai-cache تفهرس الإجابات بنص الطلب وحده، وأُصلح ذلك في 2.2.6.',
          '**هوية المستهلك (مرتفع).** يخص [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54) إضافات basic-auth وhmac-auth وoauth الأقدم، وصدرت النسخ المصححة مع 2.2.8. تحقق مما تحمّله فعليًا.',
          '**موقع سجل الصور.** يسحب دليل البدء من سجل في هانغتشو، ويذكر README مرايا لأمريكا الشمالية وجنوب شرق آسيا.',
          '**المنافذ المفتوحة.** تستمع اللوحة على المنفذ 8001، فلا تعرضها على الإنترنت دون حماية.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو Higress؟',
        content: [
          '**Higress بوابة سحابية الأصل: تستقبل الطلبات وتطبق إضافات WebAssembly ثم تمررها إلى الخدمات أو مزودي النماذج.** ولحركة الذكاء الاصطناعي يذكر README بروتوكولًا موحدًا وقابلية المراقبة وموازنة الحمل وحدود الرموز والتخزين المؤقت، ويستضيف خوادم MCP.',
          'الإصدار الحالي [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) بتاريخ 30 نوفمبر 2026، وآخر تعديل جوهري بتاريخ 10 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف. ويروّج الموقع أيضًا لبوابة سحابية تجارية، وتقتصر هذه المراجعة على المشروع المفتوح.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول',
        content: [
          '**Higress مجاني. يشغّله أمر Docker واحد، ويُثبَّت على Kubernetes عبر Helm.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Docker',
            'طريقة الحصول': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            'الخيار': 'Kubernetes',
            'طريقة الحصول': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            'الخيار': 'مرآة أمريكا الشمالية',
            'طريقة الحصول': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            'الخيار': 'مرآة جنوب شرق آسيا',
            'طريقة الحصول': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            'الخيار': 'الموقع والوثائق',
            'طريقة الحصول': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/higress-group/higress](https://github.com/higress-group/higress) (Apache-2.0)',
          },
        ],
        note: 'يتغير وسم latest مع الوقت، فثبّت إصدارًا لما تعتمد عليه.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: 'التشغيل مع الذكاء الاصطناعي المحلي',
        content: [
          '**للذكاء الاصطناعي المحلي أضف مزود Ollama في إضافة ai-proxy وحدد المضيف والمنفذ، ومنفذ Ollama الافتراضي 11434.** يجب أن يكون المضيف قابلًا للوصول من داخل الحاوية، وغالبًا لا يشير localhost هناك إلى حاسوبك.',
          'ثم تستدعي العملاء البوابة بصيغة chat completions. وتبدّل الإضافة بين عدة رموز API وتنتقل عند التعطل، وتوزع إضافة موازنة الحمل الطلبات على خوادم النماذج.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**فرق المنصات** على Kubernetes التي تريد جمع حركة الواجهات والذكاء الاصطناعي.',
          '**المطورون** المحتاجون إلى عنوان واحد لعدة خوادم نماذج.',
          '**غير مناسب** لمن يريد محادثة نموذج على حاسوب واحد فقط.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الترخيص': 'MIT',
            'الفرق الأساسي': 'وسيط لمزودين كثيرين مكتوب بلغة Python',
          },
          {
            'التطبيق': '[Olla](/ar/power-local-llm/olla-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الترخيص': 'Apache-2.0',
            'الفرق الأساسي': 'وسيط خفيف لخوادم النماذج المحلية',
          },
          {
            'التطبيق': '[Plano](/ar/power-local-llm/plano-review)',
            'المنصات': 'Linux',
            'الترخيص': 'Apache-2.0',
            'الفرق الأساسي': 'وسيط ومستوى بيانات موجه للوكلاء',
          },
        ],
        note: 'تختلف هذه الأدوات في نطاقها، ولم نقارنها بالاختبار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Higress مجاني؟',
            a: 'المشروع المفتوح برخصة Apache 2.0، والبوابة التجارية من Alibaba Cloud منتج مستقل.',
          },
          {
            q: 'هل يتطلب Kubernetes؟',
            a: 'لا، فصورة Docker الشاملة تعمل دونه، وHelm مخصص لـ Kubernetes.',
          },
          {
            q: 'هل هي بوابة API أم ذكاء اصطناعي؟',
            a: 'كلتاهما، فهي مبنية على Istio وEnvoy وتضيف إضافات ذكاء اصطناعي.',
          },
          {
            q: 'هل أُصلحت الثغرات؟',
            a: 'تُذكر إصدارات مصححة لمشكلات الإضافات أعلاه، فتحقق مما يحمّله تثبيتك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق Higress النظر إن أردت بوابة كاملة أمام النماذج المحلية والسحابية وكنت تعمل بالحاويات. يتطلب إعدادًا وعناية أكثر من وسيط صغير، وتقتضي التنبيهات الأخيرة تحديث الإضافات. لم نختبر الأداء ولا الأمان.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[higress.ai](https://higress.ai) — وصف المنتج، قُرئ في 25 ديسمبر 2026.',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, دليل البدء والمرايا والميزات.',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — مشكلات الإضافات والإصدارات المصححة.',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — الإصدار الحالي.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — وسيط Python لمزودين كثيرين.',
          '[مراجعة Olla](/ar/power-local-llm/olla-review) — وسيط صغير للخوادم المحلية.',
          '[مراجعة Plano](/ar/power-local-llm/plano-review) — وسيط لحركة الوكلاء.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'مراجعة Higress: تحقق من إصدارات الإضافات الأمنية أولًا',
      description: 'مراجعة Higress: بوابة مجانية توجّه الطلبات إلى Ollama أو vLLM. تحقق أولًا من إصدارات الإضافات بسبب تنبيهات المصادقة والتخزين المؤقت.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/higress-review',
      inLanguage: 'ar',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'المطورون وفرق المنصات الذين يريدون بوابة واحدة أمام خوادم النماذج المحلية ومزودي السحابة.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ar/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'الرئيسية',
          item: 'https://www.promptquorum.com/ar',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/ar/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'مراجعة Higress: تحقق من إصدارات الإضافات الأمنية أولًا',
          item: 'https://www.promptquorum.com/ar/power-local-llm/higress-review',
        },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Higress 리뷰: 플러그인 버전을 확인하세요',
    seoTitle: 'Higress 리뷰: 플러그인 버전을 확인하세요',
    intro: 'Higress는 Istio와 Envoy 기반의 오픈소스 API·AI 게이트웨이로, Alibaba에서 시작해 현재는 CNCF Sandbox 프로젝트입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 웹사이트, 저장소, 플러그인 문서, 보안 권고를 바탕으로 하며 PromptQuorum은 Higress를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Higress 리뷰: Ollama나 vLLM으로 라우팅하는 무료 게이트웨이입니다. 인증·캐시 관련 보안 권고가 있으니 먼저 플러그인 버전을 확인하세요.',
    twitterDescription: 'Higress 리뷰: Ollama나 vLLM으로 라우팅하는 무료 게이트웨이입니다. 인증·캐시 관련 보안 권고가 있으니 먼저 플러그인 버전을 확인하세요.',
    audience: '로컬 모델 서버와 클라우드 제공자 앞에 게이트웨이를 두려는 개발자와 플랫폼 팀.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'higress 리뷰',
    targetKeywords: [
      'higress 리뷰',
      'higress ai 게이트웨이',
      'higress ollama',
      'higress 보안 권고',
      '오픈소스 llm 게이트웨이',
      'higress docker',
    ],
    current_models_mentioned: [
      'Ollama',
      'vLLM',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Higress는 Apache 2.0 무료 게이트웨이로, Ollama 같은 로컬 서버나 클라우드 제공자로 요청을 보낼 수 있습니다.** **이미 운영 중이라면 플러그인 버전을 보안 권고와 대조하세요.**',
    quickAnswerTop: {
      ko: {
        question: 'Higress는 로컬 모델로 라우팅할 수 있나요?',
        answer: '네. ai-proxy 플러그인에 호스트와 포트를 지정하는 Ollama 제공자 유형이 있고, 소스에는 vLLM 제공자도 있습니다. 클라이언트는 OpenAI chat completions 형식을 씁니다.',
        bullets: [
          'Docker 명령 하나로 8001 포트의 웹 콘솔과 함께 실행됩니다.',
          '여러 권고의 수정은 최신 플러그인 버전에 들어 있습니다.',
          '서버 인프라이며 데스크톱 채팅 앱이 아닙니다.',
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
        label: '설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Higress란?',
        anchor: 'what-is',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '로컬 AI로 사용하기',
        anchor: 'local-ai-setup',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Higress는 로컬과 클라우드 언어 모델을 OpenAI 형식의 주소 하나로 묶는 오픈소스 게이트웨이입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱은 게이트웨이와 통신하고, 게이트웨이가 각 요청을 어느 모델 서버로 보낼지 정합니다.',
          },
        ],
        items: [
          '2.2.8 버전은 2026년 11월 30일 출시되었고, 확인한 최신 코드 변경은 2026년 12월 10일입니다.',
          '로컬 AI: ai-proxy 플러그인에 Ollama나 vLLM 서버를 설정합니다.',
          '보안: 2026년 11월 공개된 권고에 심각한 인증 우회가 있으며 수정 버전이 있습니다.',
          '라이선스는 Apache 2.0, CNCF Sandbox 프로젝트입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '위 내용은 2026년 12월 25일에 문서, 소스, 권고를 읽은 것이며 게이트웨이를 실행한 결과가 아닙니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치하기 전에',
        items: [
          '**외부 인가 우회(심각).** [권고 GHSA-f64h-g64j-27jg](https://github.com/higress-group/higress/security/advisories/GHSA-f64h-g64j-27jg)는 요청 본문을 인증 서비스로 넘길 때의 우회를 설명합니다. Higress 2.2.6에 포함된 ext-auth 2.0.4에서 수정되었습니다.',
          '**캐시 응답 공유(보통).** [GHSA-gfwr-pr87-mvv7](https://github.com/higress-group/higress/security/advisories/GHSA-gfwr-pr87-mvv7)에 따르면 ai-cache 플러그인은 프롬프트만으로 응답을 저장했으며 2.2.6에서 수정되었습니다.',
          '**사용자 식별(높음).** [GHSA-4jx5-gxj3-xx54](https://github.com/higress-group/higress/security/advisories/GHSA-4jx5-gxj3-xx54)는 이전 basic-auth, hmac-auth, oauth 플러그인이 대상이며 수정 빌드는 2.2.8과 함께 나왔습니다. 실제 로드되는 버전을 확인하세요.',
          '**레지스트리 위치.** 빠른 시작은 항저우 레지스트리에서 받습니다. README에는 북미와 동남아시아 미러가 있습니다.',
          '**열린 포트.** 콘솔은 8001 포트를 씁니다. 보호 없이 인터넷에 노출하지 마세요.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Higress란?',
        content: [
          '**Higress는 클라우드 네이티브 게이트웨이로, 요청을 받아 WebAssembly 플러그인을 적용한 뒤 서비스나 모델 제공자로 전달합니다.** AI 트래픽용으로 README는 통합 프로토콜, 관측, 부하 분산, 토큰 제한, 캐시를 소개하며 MCP 서버도 호스팅합니다.',
          '현재 버전은 2026년 11월 30일의 [v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8)이며 최근 실질 커밋이 2026년 12월 10일이어서 방치 경고 대상이 아닙니다. 웹사이트는 상용 클라우드 게이트웨이도 알리지만 이 리뷰는 오픈소스만 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Higress는 무료입니다. Docker 명령 하나로 실행하고 Kubernetes에서는 Helm으로 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Docker',
            '받는 방법': '`docker run -d --rm --name higress-ai -v ${PWD}:/data -p 8001:8001 -p 8080:8080 -p 8443:8443 higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest`',
          },
          {
            '항목': 'Kubernetes',
            '받는 방법': '`helm install higress -n higress-system higress.io/higress --create-namespace`',
          },
          {
            '항목': '미러(북미)',
            '받는 방법': '`higress-registry.us-west-1.cr.aliyuncs.com`',
          },
          {
            '항목': '미러(동남아)',
            '받는 방법': '`higress-registry.ap-southeast-7.cr.aliyuncs.com`',
          },
          {
            '항목': '웹사이트·문서',
            '받는 방법': '[higress.ai](https://higress.ai) / [higress.ai quickstart](https://higress.ai/en/docs/latest/user/quickstart/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/higress-group/higress](https://github.com/higress-group/higress) (Apache-2.0)',
          },
        ],
        note: 'latest 태그는 시간이 지나며 바뀝니다. 중요한 용도라면 버전을 고정하세요. 한국에서는 동남아 미러도 선택할 수 있습니다.',
      },
      localAi: {
        id: 'local-ai-setup',
        title: '로컬 AI로 사용하기',
        content: [
          '**로컬 AI를 쓰려면 ai-proxy 플러그인에 Ollama 제공자를 추가하고 호스트와 포트를 지정합니다. Ollama 기본 포트는 11434입니다.** 호스트는 컨테이너 안에서 접근 가능해야 하며, 거기서 localhost는 보통 내 컴퓨터가 아닙니다.',
          '클라이언트는 OpenAI chat completions 형식으로 게이트웨이를 호출합니다. 플러그인은 여러 API 토큰을 번갈아 쓰고 장애 시 전환하며, 부하 분산 플러그인이 모델 서버에 요청을 나눕니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Kubernetes를 쓰며** API와 AI 트래픽을 합치려는 플랫폼 팀.',
          '**여러 모델 서버를** 주소 하나로 쓰려는 개발자.',
          '**맞지 않는 경우:** 노트북 한 대에서 모델과 대화만 하려는 사람.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '핵심 차이': '여러 제공자를 지원하는 Python 프록시',
          },
          {
            '앱': '[Olla](/ko/power-local-llm/olla-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '핵심 차이': '로컬 모델 서버용 경량 프록시',
          },
          {
            '앱': '[Plano](/ko/power-local-llm/plano-review)',
            '플랫폼': 'Linux',
            '라이선스': 'Apache-2.0',
            '핵심 차이': '에이전트용 AI 네이티브 프록시',
          },
        ],
        note: '범위가 서로 다르며 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Higress는 무료인가요?',
            a: '오픈소스는 Apache 2.0입니다. Alibaba Cloud의 상용 게이트웨이는 별도 제품입니다.',
          },
          {
            q: 'Kubernetes가 필요한가요?',
            a: '아니요. 올인원 Docker 이미지는 단독으로 실행되며 Helm은 Kubernetes용입니다.',
          },
          {
            q: 'API 게이트웨이인가요, AI 게이트웨이인가요?',
            a: '둘 다입니다. Istio와 Envoy 위에 AI 플러그인을 더했습니다.',
          },
          {
            q: '보안 문제는 수정되었나요?',
            a: '위 플러그인 문제에는 수정 버전이 제시되어 있습니다. 설치 환경의 버전을 확인하세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '로컬·클라우드 모델 앞에 제대로 된 게이트웨이를 원하고 컨테이너에 익숙하다면 Higress를 살펴볼 만합니다. 작은 프록시보다 설정과 관리가 더 필요하며, 최근 권고를 고려해 플러그인을 최신으로 유지하세요. 성능과 보안은 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[higress.ai](https://higress.ai) — 제품 설명, 2026년 12월 25일 확인.',
          '[Repository README](https://github.com/higress-group/higress) — Apache-2.0, 빠른 시작, 미러, 기능.',
          '[ai-proxy plugin documentation](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-proxy) — Ollama, vLLM, OpenAI protocol.',
          '[ai-load-balancer plugin](https://github.com/higress-group/higress/tree/main/plugins/wasm-go/extensions/ai-load-balancer)',
          '[Security advisories](https://github.com/higress-group/higress/security/advisories) — 플러그인 문제와 수정 버전.',
          '[Release v2.2.8](https://github.com/higress-group/higress/releases/tag/v2.2.8) — 현재 버전.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 여러 제공자용 Python 프록시.',
          '[Olla 리뷰](/ko/power-local-llm/olla-review) — 로컬 서버용 소형 프록시.',
          '[Plano 리뷰](/ko/power-local-llm/plano-review) — 에이전트 트래픽용 프록시.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Higress 리뷰: 플러그인 버전을 확인하세요',
      description: 'Higress 리뷰: Ollama나 vLLM으로 라우팅하는 무료 게이트웨이입니다. 인증·캐시 관련 보안 권고가 있으니 먼저 플러그인 버전을 확인하세요.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/higress-review',
      inLanguage: 'ko',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: '로컬 모델 서버와 클라우드 제공자 앞에 게이트웨이를 두려는 개발자와 플랫폼 팀.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Higress',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM router',
        },
        {
          '@type': 'Thing',
          name: 'local AI',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ko/power-local-llm/higress-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: 'https://www.promptquorum.com/ko',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/ko/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Higress 리뷰: 플러그인 버전을 확인하세요',
          item: 'https://www.promptquorum.com/ko/power-local-llm/higress-review',
        },
      ],
    },
  },
}
