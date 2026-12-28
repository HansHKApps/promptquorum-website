// LLMKube Review: Kubernetes operator for self-hosted LLM inference (Defilan Technologies LLC)
// Slug: llmkube-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/defilantech/LLMKube at v0.11.4 (README, SECURITY.md,
// docs/site), llmkube.com (home, about, privacy). Fact file: docs/name-search-facts/llmkube.md.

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
    title: 'LLMKube Review: Kubernetes Operator for Local LLM Serving',
    seoTitle: 'LLMKube Review: Kubernetes Operator for Local LLM Serving',
    intro: 'LLMKube is an open-source Kubernetes operator for self-hosted LLM inference, made by Defilan Technologies LLC in Washington State, USA. It runs models on NVIDIA, AMD and Apple Silicon hardware and can route requests to external providers. This review is based on the [repository](https://github.com/defilantech/LLMKube), its documentation at version 0.11.4 and [llmkube.com](https://llmkube.com), read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'LLMKube is an open-source Kubernetes operator that serves language models on your own hardware through an OpenAI-compatible API. Install, cache, licence.',
    twitterDescription: 'LLMKube is an open-source Kubernetes operator that serves language models on your own hardware through an OpenAI-compatible API. Install, cache, licence.',
    audience: 'Platform and operations teams, and homelab users with a Kubernetes cluster, who want to know what LLMKube needs and where its protections stop.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLMKube review',
    targetKeywords: [
      'llmkube',
      'llmkube review',
      'kubernetes llm operator',
      'self-hosted llm inference kubernetes',
      'llmkube modelrouter',
      'apple silicon kubernetes llm',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKube is an open-source Kubernetes operator that serves language models on your own hardware through an OpenAI-compatible API.** **Check access first: its [security policy](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) says the router proxy does not authenticate callers, so put your own authentication in front of it.**',
    quickAnswerTop: {
      en: {
        question: 'Does LLMKube keep sensitive requests on local hardware?',
        answer: 'Only when the request is labelled. The [reference](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) says classification is read from a request header and never from the request text, so an unlabelled request does not match a PII rule.',
        bullets: [
          'A fail-closed PII rule may only route to local backends.',
          'The default route is not fail-closed.',
          'Content detection is planned, not shipped.',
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
        label: 'Before You Install LLMKube',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is LLMKube?',
        anchor: 'what-is-llmkube',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Router Access and Data Rules',
        anchor: 'router-access',
      },
      {
        label: 'What You Need to Run It',
        anchor: 'requirements',
      },
      {
        label: 'Features in the Project Documentation',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'LLMKube is an Apache-2.0 Kubernetes operator that runs language models on your own hardware behind an OpenAI-compatible API.',
          },
          {
            type: 'plain-terms',
            text: 'It is software for a team that runs a Kubernetes cluster and wants to start, scale and route local AI models by writing configuration files.',
          },
        ],
        items: [
          'Version 0.11.4 was released on 22 December 2026, so no stale-project warning applies.',
          'Licence: Apache-2.0. No paid plan was found on the website.',
          'Every custom resource is still v1alpha1, so fields can change between minor releases.',
          'You need an existing Kubernetes cluster; this is not a desktop app.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or run LLMKube. Statements about behaviour come from the project\'s documents.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install LLMKube',
        content: '**LLMKube is an add-on for a Kubernetes cluster you already run, installed from a terminal.**',
        items: [
          'What a quick look does not show: the router proxy accepts requests without checking who sends them.',
          'Known limit: the API is pre-1.0, and breaking changes are listed in the changelog.',
          'Be careful: a PII or PHI rule depends on your application labelling each request correctly.',
          'Alternatives: [GPUStack](/power-local-llm/gpustack-review), [KServe](/power-local-llm/kserve-review), [exo](/power-local-llm/exo-review) or [LiteLLM](/power-local-llm/litellm-review).',
          'What this page adds: the access gap, the header rule, the leftover model cache and the version needs in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-llmkube',
        title: 'What Is LLMKube?',
        content: [
          '**LLMKube turns a model deployment into two Kubernetes resources, `Model` and `InferenceService`.** According to the [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), the operator downloads and caches the model, schedules it on a GPU or CPU, checks its health and exposes the API.',
          'A third resource, `ModelRouter`, puts one endpoint in front of local models and external providers. The project itself says that for [one model on one laptop, Ollama is simpler](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the operator with Helm, then deploy a model with the command-line tool.** The [getting-started guide](https://llmkube.com/docs/getting-started) covers kind, Minikube, Docker Desktop, GPU clusters and Apple Silicon.',
        ],
        columns: ["Step", "Command or link"],
        rows: [
          {
            Step: 'Command-line tool, macOS',
            'Command or link': '`brew install defilantech/tap/llmkube`',
          },
          {
            Step: 'Helm repository',
            'Command or link': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            Step: 'Operator',
            'Command or link': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            Step: 'First model',
            'Command or link': '`llmkube deploy phi-4-mini`',
          },
          {
            Step: 'Website',
            'Command or link': '[llmkube.com](https://llmkube.com)',
          },
          {
            Step: 'Privacy policy',
            'Command or link': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            Step: 'Source code',
            'Command or link': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: 'Version reviewed: 0.11.4 ([release page](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 December 2026), with builds of the command-line tool for macOS, Linux and Windows. Setting it up requires a terminal and a developer environment.',
      },
      routerAccess: {
        id: 'router-access',
        title: 'Router Access and Data Rules',
        content: [
          '**The router decides where a request goes, not who is allowed to send it.** The default data plane is its own proxy; the [security policy](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) states that this proxy does not authenticate callers.',
        ],
        items: [
          'PII and PHI rules match a label in a request header, by default `x-llmkube-classification`. The [reference](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) calls header-only the only implemented mode; [content detection](https://github.com/defilantech/LLMKube/issues/441) is an open item.',
          'A rule that matches PII or PHI must be fail-closed and use local backends; if those cannot answer, the client gets an error instead of a cloud fallback.',
          'Rules match in order and the default route is not fail-closed, so the [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) advises putting the sensitive-data rule first and keeping the default route local.',
          'Token-based sign-in is documented for the separate Gateway data plane, which needs Envoy AI Gateway. For the default proxy, the [router documentation](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md) suggests an authenticating gateway plus Kubernetes network policies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This comes from the v0.11.4 documentation, not from a test of a running cluster.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need to Run It',
        content: [
          '**The basics come from the [getting-started guide](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md); several features need newer Kubernetes versions.**',
        ],
        columns: ["Component", "Requirement"],
        rows: [
          {
            Component: 'Cluster',
            Requirement: 'Kubernetes 1.27 or later',
          },
          {
            Component: 'Tools',
            Requirement: 'kubectl and Helm 3',
          },
          {
            Component: 'Model cache',
            Requirement: '100Gi volume claim by default',
          },
          {
            Component: 'Multi-node memory guard',
            Requirement: 'Kubernetes 1.29 or later',
          },
          {
            Component: 'Dynamic device allocation',
            Requirement: 'Kubernetes 1.34 or later',
          },
          {
            Component: 'oci:// model sources',
            Requirement: 'Kubernetes 1.36 or later',
          },
        ],
        note: 'The [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) says the model cache claim is not removed when you delete a model or uninstall the chart, so delete it yourself if you want the disk space back.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Project Documentation',
        content: [
          '**These features are described in the README; none was tested here.**',
        ],
        items: [
          '**Several runtimes.** llama.cpp, vLLM, SGLang and others run in the cluster.',
          '**Apple Silicon.** A Metal Agent runs engines as native macOS processes and registers them in the cluster.',
          '**Model sources.** Web, Hugging Face, S3-compatible storage, volume claims and local paths that you allow.',
          '**Multi-GPU and multi-node.** Layer splitting across GPUs; multi-node serving with vLLM or dluth.',
          '**Monitoring.** Prometheus metrics and Grafana dashboards, switched off by default and needing your own Prometheus and Grafana.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Models served by your own InferenceServices run on your nodes.** A `ModelRouter` can also send requests to Anthropic, OpenAI, Bedrock and other providers if you declare them as backends.',
          'For networks without internet access, the [air-gapped guide](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md) describes copying container images and model files into the cluster once. It is written against an older release (0.9.14), so check image versions before following it.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Running models on your own cluster does not by itself make a setup meet health-data or data protection rules. This is not legal advice.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ["App", "Platforms", "Licence / price", "Key difference"],
        rows: [
          {
            App: '[GPUStack](/power-local-llm/gpustack-review)',
            Platforms: 'Linux, Windows, Mac',
            'Licence / price': 'Apache-2.0 / free',
            'Key difference': 'GPU cluster manager with a web interface',
          },
          {
            App: '[KServe](/power-local-llm/kserve-review)',
            Platforms: 'Linux (Kubernetes)',
            'Licence / price': 'Apache-2.0 / free',
            'Key difference': 'Broader model serving platform on Kubernetes',
          },
          {
            App: '[exo](/power-local-llm/exo-review)',
            Platforms: 'Mac, Linux',
            'Licence / price': 'Apache-2.0 / free',
            'Key difference': 'Pools your own devices to run one model',
          },
          {
            App: '[LiteLLM](/power-local-llm/litellm-review)',
            Platforms: 'Mac, Windows, Linux',
            'Licence / price': 'MIT / freemium',
            'Key difference': 'Proxy to many model APIs; usable as a router backend',
          },
        ],
        note: 'Check each project\'s current licence and platforms; none was tested against LLMKube. The project also keeps its own [comparison page](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md).',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need a GPU for LLMKube?',
            a: 'No. The documentation covers CPU-only models; you add the `--gpu` flag when you want a model on a GPU.',
          },
          {
            q: 'Can a Mac be part of the cluster?',
            a: 'Yes, through the Metal Agent, which runs on the Mac and serves models with Metal. The Kubernetes cluster itself is something you run separately.',
          },
          {
            q: 'Is it ready for production?',
            a: 'The project is pre-1.0, and its README says the automated pull-request tests run no real model and no GPU. Test on your own hardware before depending on it.',
          },
          {
            q: 'Does uninstalling remove downloaded models?',
            a: 'Not by default. The model cache volume claim stays in your namespace until you delete it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LLMKube fits teams that already run Kubernetes and want NVIDIA, AMD and Apple Silicon machines managed with the same resources. It is pre-1.0 and changes often, and access control for the default router is your job. If you only want a model on one computer, a desktop tool is the easier choice.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LLMKube repository](https://github.com/defilantech/LLMKube) and [README at v0.11.4](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), read 25 December 2026.',
          '[Release v0.11.4](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 December 2026.',
          '[Security policy](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md).',
          '[Custom resource reference](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) and [router documentation](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md).',
          '[Getting-started guide](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md) and [air-gapped guide](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md).',
          '[llmkube.com](https://llmkube.com), [about page](https://llmkube.com/about) and [privacy policy](https://llmkube.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[GPUStack Review](/power-local-llm/gpustack-review) — GPU cluster manager.',
          '[KServe Review](/power-local-llm/kserve-review) — model serving on Kubernetes.',
          '[exo Review](/power-local-llm/exo-review) — pooling several devices.',
          '[LiteLLM Review](/power-local-llm/litellm-review) — one proxy for many models.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
      originalSource: 'https://llmkube.com',
    nugget: {"angle": "Kubernetes operator that serves language models on your own hardware through an OpenAI-compatible API", "fact": "LLMKube is an open-source Kubernetes operator that serves language models on your own hardware through an OpenAI-compatible API.", "sourceUrl": "https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md", "readDate": "2026-12-25"},
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLMKube Review: Kubernetes Operator for Local LLM Serving',
      description: 'LLMKube is an open-source Kubernetes operator that serves language models on your own hardware through an OpenAI-compatible API. Install, cache, licence.',
      url: 'https://www.promptquorum.com/power-local-llm/llmkube-review',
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
      about: [
        {
          '@type': 'Thing',
          name: 'LLMKube',
        },
        {
          '@type': 'Thing',
          name: 'Kubernetes operator',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/llmkube-review',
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
          name: 'LLMKube Review',
          item: 'https://www.promptquorum.com/power-local-llm/llmkube-review',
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
    title: 'LLMKube im Check: Kubernetes-Operator für lokale LLMs',
    seoTitle: 'LLMKube im Check: Kubernetes-Operator für lokale LLMs',
    intro: 'LLMKube ist ein quelloffener Kubernetes-Operator für selbst betriebene LLM-Inferenz, entwickelt von Defilan Technologies LLC im US-Bundesstaat Washington. Er betreibt Modelle auf NVIDIA-, AMD- und Apple-Silicon-Hardware und kann Anfragen an externe Anbieter weiterleiten. Dieser Test stützt sich auf das [Repository](https://github.com/defilantech/LLMKube), die Dokumentation zu Version 0.11.4 und [llmkube.com](https://llmkube.com), gelesen am 25. Dezember 2026; PromptQuorum hat LLMKube nicht installiert oder getestet.',
    metaDescription: 'LLMKube ist ein Open-Source-Kubernetes-Operator, der Sprachmodelle auf eigener Hardware per OpenAI-kompatibler API bereitstellt. Installation, Cache.',
    twitterDescription: 'LLMKube ist ein Open-Source-Kubernetes-Operator, der Sprachmodelle auf eigener Hardware per OpenAI-kompatibler API bereitstellt. Installation, Cache.',
    audience: 'Plattform- und Betriebsteams sowie Homelab-Nutzer mit Kubernetes-Cluster, die wissen wollen, was LLMKube braucht und wo sein Schutz endet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLMKube Test',
    targetKeywords: [
      'llmkube',
      'llmkube test',
      'kubernetes llm operator',
      'llm selbst hosten kubernetes',
      'llmkube modelrouter',
      'lokale ki kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKube ist ein quelloffener Kubernetes-Operator, der Sprachmodelle auf eigener Hardware über eine OpenAI-kompatible API bereitstellt.** **Prüfen Sie zuerst den Zugang: Laut [Sicherheitsrichtlinie](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) authentifiziert der Router-Proxy keine Aufrufer; setzen Sie eine eigene Authentifizierung davor.**',
    quickAnswerTop: {
      de: {
        question: 'Bleiben sensible Anfragen bei LLMKube auf lokaler Hardware?',
        answer: 'Nur wenn die Anfrage gekennzeichnet ist. Laut [Referenz](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) wird die Einstufung aus einem Anfrage-Header gelesen, nie aus dem Text; eine Anfrage ohne Kennzeichnung trifft also keine PII-Regel.',
        bullets: [
          'Eine PII-Regel im Modus fail-closed darf nur an lokale Backends leiten.',
          'Die Standardroute ist nicht fail-closed.',
          'Eine Inhaltserkennung ist geplant, aber nicht ausgeliefert.',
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
        label: 'Bevor Sie LLMKube installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist LLMKube?',
        anchor: 'what-is-llmkube',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Router-Zugang und Datenregeln',
        anchor: 'router-access',
      },
      {
        label: 'Was Sie für den Betrieb brauchen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut Projektdokumentation',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
        label: 'Weiterführende Artikel',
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
            text: 'LLMKube ist ein Kubernetes-Operator unter Apache-2.0, der Sprachmodelle auf eigener Hardware hinter einer OpenAI-kompatiblen API betreibt.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Team mit eigenem Kubernetes-Cluster startet, skaliert und verteilt damit lokale KI-Modelle über Konfigurationsdateien.',
          },
        ],
        items: [
          'Version 0.11.4 erschien am 22. Dezember 2026; eine Warnung wegen eines verwaisten Projekts entfällt.',
          'Lizenz: Apache-2.0. Auf der Website wurde kein Bezahltarif gefunden.',
          'Alle Custom Resources stehen noch auf v1alpha1; Felder können sich zwischen Minor-Versionen ändern.',
          'Sie brauchen einen vorhandenen Kubernetes-Cluster; es ist keine Desktop-App.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat LLMKube nicht installiert oder ausgeführt. Aussagen zum Verhalten stammen aus den Dokumenten des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie LLMKube installieren',
        content: '**LLMKube ist eine Erweiterung für einen Kubernetes-Cluster, den Sie bereits betreiben, und wird im Terminal installiert.**',
        items: [
          'Was ein kurzer Blick nicht zeigt: Der Router-Proxy nimmt Anfragen an, ohne zu prüfen, von wem sie kommen.',
          'Bekannte Grenze: Die API ist noch vor Version 1.0; Breaking Changes stehen im Changelog.',
          'Vorsicht: Eine PII- oder PHI-Regel setzt voraus, dass Ihre Anwendung jede Anfrage richtig kennzeichnet.',
          'Alternativen: [GPUStack](/de/power-local-llm/gpustack-review), [KServe](/de/power-local-llm/kserve-review), [exo](/de/power-local-llm/exo-review) oder [LiteLLM](/de/power-local-llm/litellm-review).',
          'Was diese Seite ergänzt: die Zugangslücke, die Header-Regel, den verbleibenden Modell-Cache und die Versionsanforderungen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-llmkube',
        title: 'Was ist LLMKube?',
        content: [
          '**LLMKube macht aus einer Modellbereitstellung zwei Kubernetes-Ressourcen, `Model` und `InferenceService`.** Laut [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) lädt und speichert der Operator das Modell, plant es auf GPU oder CPU ein, überwacht den Zustand und stellt die API bereit.',
          'Eine dritte Ressource, `ModelRouter`, setzt einen Endpunkt vor lokale Modelle und externe Anbieter. Das Projekt selbst schreibt, dass für [ein Modell auf einem Laptop Ollama einfacher ist](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Sie installieren den Operator mit Helm und stellen dann mit dem Kommandozeilenwerkzeug ein Modell bereit.** Die [Einstiegsanleitung](https://llmkube.com/docs/getting-started) behandelt kind, Minikube, Docker Desktop, GPU-Cluster und Apple Silicon.',
        ],
        columns: ["Schritt", "Befehl oder Link"],
        rows: [
          {
            Schritt: 'Kommandozeile, macOS',
            'Befehl oder Link': '`brew install defilantech/tap/llmkube`',
          },
          {
            Schritt: 'Helm-Repository',
            'Befehl oder Link': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            Schritt: 'Operator',
            'Befehl oder Link': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            Schritt: 'Erstes Modell',
            'Befehl oder Link': '`llmkube deploy phi-4-mini`',
          },
          {
            Schritt: 'Website',
            'Befehl oder Link': '[llmkube.com](https://llmkube.com)',
          },
          {
            Schritt: 'Datenschutzerklärung',
            'Befehl oder Link': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            Schritt: 'Quellcode',
            'Befehl oder Link': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: 'Geprüfte Version: 0.11.4 ([Release-Seite](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22. Dezember 2026), mit Builds der Kommandozeile für macOS, Linux und Windows. Für die Einrichtung brauchen Sie ein Terminal und eine Entwicklerumgebung.',
      },
      routerAccess: {
        id: 'router-access',
        title: 'Router-Zugang und Datenregeln',
        content: [
          '**Der Router entscheidet, wohin eine Anfrage geht, nicht, wer sie senden darf.** Standardmäßig arbeitet er mit eigenem Proxy; laut [Sicherheitsrichtlinie](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) authentifiziert dieser Proxy keine Aufrufer.',
        ],
        items: [
          'PII- und PHI-Regeln prüfen eine Kennzeichnung in einem Header, standardmäßig `x-llmkube-classification`. Die [Referenz](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) nennt header-only als einzigen umgesetzten Modus; die [Inhaltserkennung](https://github.com/defilantech/LLMKube/issues/441) ist ein offener Punkt.',
          'Eine Regel für PII oder PHI muss fail-closed sein und lokale Backends nutzen; antworten diese nicht, erhält der Client einen Fehler statt eines Ausweichens in die Cloud.',
          'Regeln greifen in ihrer Reihenfolge, und die Standardroute ist nicht fail-closed. Die [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) rät, die Regel für sensible Daten voranzustellen und die Standardroute lokal zu halten.',
          'Eine Anmeldung per Token ist für die separate Gateway-Datenebene dokumentiert, die Envoy AI Gateway voraussetzt. Für den Standard-Proxy schlägt die [Router-Dokumentation](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md) ein authentifizierendes Gateway und Kubernetes-Netzwerkrichtlinien vor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben stammen aus der Dokumentation zu v0.11.4, nicht aus dem Test eines laufenden Clusters.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Was Sie für den Betrieb brauchen',
        content: [
          '**Die Grundlagen nennt die [Einstiegsanleitung](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md); einige Funktionen brauchen neuere Kubernetes-Versionen.**',
        ],
        columns: ["Komponente", "Anforderung"],
        rows: [
          {
            Komponente: 'Cluster',
            Anforderung: 'Kubernetes 1.27 oder neuer',
          },
          {
            Komponente: 'Werkzeuge',
            Anforderung: 'kubectl und Helm 3',
          },
          {
            Komponente: 'Modell-Cache',
            Anforderung: 'Volume Claim, standardmäßig 100Gi',
          },
          {
            Komponente: 'Speicherschutz bei mehreren Knoten',
            Anforderung: 'Kubernetes 1.29 oder neuer',
          },
          {
            Komponente: 'Dynamische Gerätezuteilung',
            Anforderung: 'Kubernetes 1.34 oder neuer',
          },
          {
            Komponente: 'Modellquellen über oci://',
            Anforderung: 'Kubernetes 1.36 oder neuer',
          },
        ],
        note: 'Laut [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) wird der Claim für den Modell-Cache weder beim Löschen eines Modells noch beim Deinstallieren des Charts entfernt; löschen Sie ihn selbst, wenn Sie den Speicherplatz zurückhaben wollen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projektdokumentation',
        content: [
          '**Diese Funktionen beschreibt das README; keine wurde hier getestet.**',
        ],
        items: [
          '**Mehrere Laufzeiten.** llama.cpp, vLLM, SGLang und weitere laufen im Cluster.',
          '**Apple Silicon.** Ein Metal Agent startet Engines als native macOS-Prozesse und meldet sie im Cluster an.',
          '**Modellquellen.** Web, Hugging Face, S3-kompatibler Speicher, Volume Claims und freigegebene lokale Pfade.',
          '**Mehrere GPUs und Knoten.** Aufteilung nach Schichten auf GPUs; Betrieb über mehrere Knoten mit vLLM oder dluth.',
          '**Monitoring.** Prometheus-Metriken und Grafana-Dashboards, standardmäßig aus und auf Ihr eigenes Prometheus und Grafana angewiesen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Modelle Ihrer eigenen InferenceServices laufen auf Ihren Knoten.** Ein `ModelRouter` kann Anfragen auch an Anthropic, OpenAI, Bedrock und andere Anbieter senden, wenn Sie diese als Backends eintragen.',
          'Für Netze ohne Internetzugang beschreibt die [Air-Gap-Anleitung](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md), wie Container-Images und Modelldateien einmalig in den Cluster gebracht werden. Sie bezieht sich auf eine ältere Version (0.9.14); prüfen Sie vorher die Image-Versionen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Modelle im eigenen Cluster machen eine Installation noch nicht automatisch vereinbar mit Regeln für Gesundheits- oder personenbezogene Daten. Dies ist keine Rechtsberatung.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternativen im Vergleich',
        itemHeadings: true,
        columns: ["App", "Plattformen", "Lizenz / Preis", "Hauptunterschied"],
        rows: [
          {
            App: '[GPUStack](/de/power-local-llm/gpustack-review)',
            Plattformen: 'Linux, Windows, Mac',
            'Lizenz / Preis': 'Apache-2.0 / kostenlos',
            Hauptunterschied: 'GPU-Clustermanager mit Weboberfläche',
          },
          {
            App: '[KServe](/de/power-local-llm/kserve-review)',
            Plattformen: 'Linux (Kubernetes)',
            'Lizenz / Preis': 'Apache-2.0 / kostenlos',
            Hauptunterschied: 'Breitere Model-Serving-Plattform auf Kubernetes',
          },
          {
            App: '[exo](/de/power-local-llm/exo-review)',
            Plattformen: 'Mac, Linux',
            'Lizenz / Preis': 'Apache-2.0 / kostenlos',
            Hauptunterschied: 'Bündelt eigene Geräte für ein Modell',
          },
          {
            App: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Lizenz / Preis': 'MIT / Freemium',
            Hauptunterschied: 'Proxy zu vielen Modell-APIs; als Router-Backend nutzbar',
          },
        ],
        note: 'Prüfen Sie Lizenz und Plattformen beim jeweiligen Projekt; keines wurde im Vergleich mit LLMKube getestet. Das Projekt führt auch eine eigene [Vergleichsseite](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md).',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich für LLMKube eine GPU?',
            a: 'Nein. Die Dokumentation behandelt Modelle nur auf der CPU; mit der Option `--gpu` legen Sie ein Modell auf eine GPU.',
          },
          {
            q: 'Kann ein Mac Teil des Clusters sein?',
            a: 'Ja, über den Metal Agent, der auf dem Mac läuft und Modelle mit Metal bereitstellt. Den Kubernetes-Cluster betreiben Sie separat.',
          },
          {
            q: 'Ist es reif für den Produktivbetrieb?',
            a: 'Das Projekt steht vor Version 1.0, und laut README führen die automatischen Tests bei Pull Requests kein echtes Modell und keine GPU aus. Testen Sie auf eigener Hardware.',
          },
          {
            q: 'Entfernt die Deinstallation die geladenen Modelle?',
            a: 'Standardmäßig nicht. Der Volume Claim des Modell-Cache bleibt in Ihrem Namespace, bis Sie ihn löschen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LLMKube passt zu Teams, die bereits Kubernetes betreiben und NVIDIA-, AMD- und Apple-Silicon-Rechner mit denselben Ressourcen verwalten wollen. Es steht vor Version 1.0 und ändert sich oft, und die Zugriffskontrolle für den Standard-Router ist Ihre Aufgabe. Wer nur ein Modell auf einem Rechner braucht, ist mit einem Desktop-Werkzeug besser bedient.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LLMKube-Repository](https://github.com/defilantech/LLMKube) und [README zu v0.11.4](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), gelesen am 25. Dezember 2026.',
          '[Release v0.11.4](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22. Dezember 2026.',
          '[Sicherheitsrichtlinie](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md).',
          '[Referenz der Custom Resources](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) und [Router-Dokumentation](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md).',
          '[Einstiegsanleitung](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md) und [Air-Gap-Anleitung](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md).',
          '[llmkube.com](https://llmkube.com), [Über-uns-Seite](https://llmkube.com/about) und [Datenschutzerklärung](https://llmkube.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[GPUStack im Test](/de/power-local-llm/gpustack-review) — GPU-Clustermanager.',
          '[KServe im Test](/de/power-local-llm/kserve-review) — Model Serving auf Kubernetes.',
          '[exo im Test](/de/power-local-llm/exo-review) — mehrere Geräte bündeln.',
          '[LiteLLM im Test](/de/power-local-llm/litellm-review) — ein Proxy für viele Modelle.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'LLMKube : opérateur Kubernetes pour LLM locaux',
    seoTitle: 'LLMKube : opérateur Kubernetes pour LLM locaux',
    intro: 'LLMKube est un opérateur Kubernetes open source pour l’inférence LLM auto-hébergée, développé par Defilan Technologies LLC dans l’État de Washington, aux États-Unis. Il exécute des modèles sur du matériel NVIDIA, AMD et Apple Silicon et peut transmettre des requêtes à des fournisseurs externes. Cet avis s’appuie sur le [dépôt](https://github.com/defilantech/LLMKube), la documentation de la version 0.11.4 et [llmkube.com](https://llmkube.com), lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'LLMKube est un opérateur Kubernetes open source qui sert des modèles sur votre matériel via une API compatible OpenAI. Installation, cache, licence.',
    twitterDescription: 'LLMKube est un opérateur Kubernetes open source qui sert des modèles sur votre matériel via une API compatible OpenAI. Installation, cache, licence.',
    audience: 'Équipes plateforme et exploitation, et amateurs de homelab avec un cluster Kubernetes, qui veulent savoir ce que LLMKube exige et où s’arrêtent ses protections.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis LLMKube',
    targetKeywords: [
      'llmkube',
      'avis llmkube',
      'opérateur kubernetes llm',
      'héberger un llm sur kubernetes',
      'llmkube modelrouter',
      'ia locale kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKube est un opérateur Kubernetes open source qui sert des modèles de langage sur votre matériel via une API compatible OpenAI.** **Vérifiez d’abord l’accès : selon sa [politique de sécurité](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md), le proxy routeur n’authentifie pas les appelants ; placez votre propre authentification devant lui.**',
    quickAnswerTop: {
      fr: {
        question: 'LLMKube garde-t-il les requêtes sensibles sur le matériel local ?',
        answer: 'Seulement si la requête est étiquetée. La [référence](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) indique que la classification est lue dans un en-tête et jamais dans le texte ; une requête sans étiquette ne correspond donc à aucune règle PII.',
        bullets: [
          'Une règle PII en mode fail-closed ne peut router que vers des backends locaux.',
          'La route par défaut n’est pas en mode fail-closed.',
          'La détection par le contenu est prévue, pas livrée.',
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
        label: 'Avant d’installer LLMKube',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que LLMKube ?',
        anchor: 'what-is-llmkube',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Accès au routeur et règles de données',
        anchor: 'router-access',
      },
      {
        label: 'Ce qu’il faut pour l’exécuter',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions décrites par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives et concurrents',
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
            text: 'LLMKube est un opérateur Kubernetes sous licence Apache-2.0 qui fait tourner des modèles de langage sur votre matériel, derrière une API compatible OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Une équipe qui exploite un cluster Kubernetes s’en sert pour lancer, dimensionner et router des modèles d’IA locale à l’aide de fichiers de configuration.',
          },
        ],
        items: [
          'La version 0.11.4 est sortie le 22 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique.',
          'Licence : Apache-2.0. Aucune offre payante n’a été trouvée sur le site.',
          'Toutes les ressources personnalisées sont encore en v1alpha1 : des champs peuvent changer d’une version mineure à l’autre.',
          'Il faut un cluster Kubernetes existant ; ce n’est pas une application de bureau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni exécuté LLMKube. Les affirmations sur son comportement viennent des documents du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer LLMKube',
        content: '**LLMKube est un module pour un cluster Kubernetes que vous exploitez déjà, installé depuis un terminal.**',
        items: [
          'Ce qu’un coup d’œil rapide ne montre pas : le proxy routeur accepte les requêtes sans vérifier qui les envoie.',
          'Limite connue : l’API n’a pas atteint la version 1.0 ; les changements incompatibles figurent dans le journal des versions.',
          'Prudence : une règle PII ou PHI suppose que votre application étiquette correctement chaque requête.',
          'Alternatives : [GPUStack](/fr/power-local-llm/gpustack-review), [KServe](/fr/power-local-llm/kserve-review), [exo](/fr/power-local-llm/exo-review) ou [LiteLLM](/fr/power-local-llm/litellm-review).',
          'Ce que cette page ajoute : la faille d’accès, la règle par en-tête, le cache de modèles qui reste et les versions requises au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-llmkube',
        title: 'Qu’est-ce que LLMKube ?',
        content: [
          '**LLMKube ramène le déploiement d’un modèle à deux ressources Kubernetes, `Model` et `InferenceService`.** Selon le [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), l’opérateur télécharge et met en cache le modèle, le place sur un GPU ou un CPU, surveille son état et expose l’API.',
          'Une troisième ressource, `ModelRouter`, place un point d’accès unique devant les modèles locaux et les fournisseurs externes. Le projet écrit lui-même que pour [un modèle sur un seul portable, Ollama est plus simple](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Vous installez l’opérateur avec Helm, puis déployez un modèle avec l’outil en ligne de commande.** Le [guide de démarrage](https://llmkube.com/docs/getting-started) couvre kind, Minikube, Docker Desktop, les clusters GPU et Apple Silicon.',
        ],
        columns: ["\u00c9tape", "Commande ou lien"],
        rows: [
          {
            'Étape': 'Ligne de commande, macOS',
            'Commande ou lien': '`brew install defilantech/tap/llmkube`',
          },
          {
            'Étape': 'Dépôt Helm',
            'Commande ou lien': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            'Étape': 'Opérateur',
            'Commande ou lien': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            'Étape': 'Premier modèle',
            'Commande ou lien': '`llmkube deploy phi-4-mini`',
          },
          {
            'Étape': 'Site web',
            'Commande ou lien': '[llmkube.com](https://llmkube.com)',
          },
          {
            'Étape': 'Politique de confidentialité',
            'Commande ou lien': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            'Étape': 'Code source',
            'Commande ou lien': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: 'Version examinée : 0.11.4 ([page de la version](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 décembre 2026), avec l’outil en ligne de commande pour macOS, Linux et Windows. L’installation exige un terminal et un environnement de développement.',
      },
      routerAccess: {
        id: 'router-access',
        title: 'Accès au routeur et règles de données',
        content: [
          '**Le routeur décide où va une requête, pas qui a le droit de l’envoyer.** Par défaut, il utilise son propre proxy ; la [politique de sécurité](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) précise que ce proxy n’authentifie pas les appelants.',
        ],
        items: [
          'Les règles PII et PHI vérifient une étiquette dans un en-tête, par défaut `x-llmkube-classification`. La [référence](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) présente header-only comme le seul mode mis en œuvre ; la [détection par le contenu](https://github.com/defilantech/LLMKube/issues/441) reste un point ouvert.',
          'Une règle qui vise des données PII ou PHI doit être fail-closed et utiliser des backends locaux ; s’ils ne répondent pas, le client reçoit une erreur au lieu d’un repli vers le cloud.',
          'Les règles s’appliquent dans l’ordre et la route par défaut n’est pas fail-closed. Le [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) conseille de placer la règle des données sensibles en premier et de garder la route par défaut locale.',
          'La connexion par jeton est documentée pour le plan de données Gateway, distinct, qui nécessite Envoy AI Gateway. Pour le proxy par défaut, la [documentation du routeur](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md) propose une passerelle qui authentifie et des politiques réseau Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points viennent de la documentation de la v0.11.4, pas de l’essai d’un cluster en service.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il faut pour l’exécuter',
        content: [
          '**Les bases figurent dans le [guide de démarrage](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md) ; plusieurs fonctions demandent des versions de Kubernetes plus récentes.**',
        ],
        columns: ["Composant", "Exigence"],
        rows: [
          {
            Composant: 'Cluster',
            Exigence: 'Kubernetes 1.27 ou plus récent',
          },
          {
            Composant: 'Outils',
            Exigence: 'kubectl et Helm 3',
          },
          {
            Composant: 'Cache de modèles',
            Exigence: 'Demande de volume, 100Gi par défaut',
          },
          {
            Composant: 'Garde-fou mémoire multi-nœuds',
            Exigence: 'Kubernetes 1.29 ou plus récent',
          },
          {
            Composant: 'Allocation dynamique de matériel',
            Exigence: 'Kubernetes 1.34 ou plus récent',
          },
          {
            Composant: 'Sources de modèles oci://',
            Exigence: 'Kubernetes 1.36 ou plus récent',
          },
        ],
        note: 'Selon le [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), la demande de volume du cache n’est supprimée ni avec un modèle ni à la désinstallation du chart ; supprimez-la vous-même pour récupérer l’espace disque.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par le projet',
        content: [
          '**Ces fonctions sont décrites dans le README ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Plusieurs moteurs.** llama.cpp, vLLM, SGLang et d’autres tournent dans le cluster.',
          '**Apple Silicon.** Un Metal Agent lance les moteurs comme processus macOS natifs et les enregistre dans le cluster.',
          '**Sources de modèles.** Web, Hugging Face, stockage compatible S3, volumes et chemins locaux que vous autorisez.',
          '**Multi-GPU et multi-nœuds.** Répartition par couches entre GPU ; service sur plusieurs nœuds avec vLLM ou dluth.',
          '**Supervision.** Métriques Prometheus et tableaux de bord Grafana, désactivés par défaut et nécessitant vos propres Prometheus et Grafana.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Les modèles servis par vos InferenceServices tournent sur vos nœuds.** Un `ModelRouter` peut aussi envoyer des requêtes à Anthropic, OpenAI, Bedrock et d’autres fournisseurs si vous les déclarez comme backends.',
          'Pour les réseaux sans accès à internet, le [guide hors ligne](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md) explique comment copier une fois les images de conteneurs et les modèles dans le cluster. Il porte sur une version plus ancienne (0.9.14) : vérifiez les versions d’images avant de le suivre.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Faire tourner des modèles sur votre cluster ne suffit pas à rendre une installation conforme aux règles sur les données de santé ou personnelles. Ceci n’est pas un conseil juridique.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternatives et concurrents',
        itemHeadings: true,
        columns: ["App", "Plateformes", "Licence / prix", "Diff\u00e9rence principale"],
        rows: [
          {
            App: '[GPUStack](/fr/power-local-llm/gpustack-review)',
            Plateformes: 'Linux, Windows, Mac',
            'Licence / prix': 'Apache-2.0 / gratuit',
            'Différence principale': 'Gestionnaire de cluster GPU avec interface web',
          },
          {
            App: '[KServe](/fr/power-local-llm/kserve-review)',
            Plateformes: 'Linux (Kubernetes)',
            'Licence / prix': 'Apache-2.0 / gratuit',
            'Différence principale': 'Plateforme de service de modèles plus large',
          },
          {
            App: '[exo](/fr/power-local-llm/exo-review)',
            Plateformes: 'Mac, Linux',
            'Licence / prix': 'Apache-2.0 / gratuit',
            'Différence principale': 'Réunit vos appareils pour un seul modèle',
          },
          {
            App: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Licence / prix': 'MIT / freemium',
            'Différence principale': 'Proxy vers de nombreuses API ; backend possible du routeur',
          },
        ],
        note: 'Vérifiez la licence et les plateformes auprès de chaque projet ; aucun n’a été testé face à LLMKube. Le projet tient aussi sa propre [page de comparaison](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md).',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un GPU pour LLMKube ?',
            a: 'Non. La documentation couvre les modèles exécutés sur le seul CPU ; l’option `--gpu` place un modèle sur un GPU.',
          },
          {
            q: 'Un Mac peut-il faire partie du cluster ?',
            a: 'Oui, grâce au Metal Agent, qui s’exécute sur le Mac et sert les modèles avec Metal. Le cluster Kubernetes, vous l’exploitez à part.',
          },
          {
            q: 'Est-il prêt pour la production ?',
            a: 'Le projet n’a pas atteint la 1.0 et son README indique que les tests automatiques des pull requests n’exécutent ni vrai modèle ni GPU. Testez sur votre matériel.',
          },
          {
            q: 'La désinstallation supprime-t-elle les modèles téléchargés ?',
            a: 'Pas par défaut. La demande de volume du cache reste dans votre namespace tant que vous ne la supprimez pas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LLMKube convient aux équipes qui exploitent déjà Kubernetes et veulent gérer des machines NVIDIA, AMD et Apple Silicon avec les mêmes ressources. Il n’a pas atteint la 1.0, évolue souvent, et le contrôle d’accès du routeur par défaut vous revient. Pour un seul modèle sur un seul ordinateur, un outil de bureau est plus simple.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt LLMKube](https://github.com/defilantech/LLMKube) et [README v0.11.4](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), lus le 25 décembre 2026.',
          '[Version v0.11.4](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 décembre 2026.',
          '[Politique de sécurité](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md).',
          '[Référence des ressources](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) et [documentation du routeur](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md).',
          '[Guide de démarrage](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md) et [guide hors ligne](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md).',
          '[llmkube.com](https://llmkube.com), [page À propos](https://llmkube.com/about) et [politique de confidentialité](https://llmkube.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur GPUStack](/fr/power-local-llm/gpustack-review) — gestionnaire de cluster GPU.',
          '[Avis sur KServe](/fr/power-local-llm/kserve-review) — service de modèles sur Kubernetes.',
          '[Avis sur exo](/fr/power-local-llm/exo-review) — réunir plusieurs appareils.',
          '[Avis sur LiteLLM](/fr/power-local-llm/litellm-review) — un proxy pour de nombreux modèles.',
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
    theme: 'Overview & Reference',
    title: 'LLMKube: operador de Kubernetes para LLM locales',
    seoTitle: 'LLMKube: operador de Kubernetes para LLM locales',
    intro: 'LLMKube es un operador de Kubernetes de código abierto para inferencia LLM autoalojada, desarrollado por Defilan Technologies LLC en el estado de Washington, Estados Unidos. Ejecuta modelos en hardware NVIDIA, AMD y Apple Silicon y puede reenviar peticiones a proveedores externos. Este análisis se basa en el [repositorio](https://github.com/defilantech/LLMKube), la documentación de la versión 0.11.4 y [llmkube.com](https://llmkube.com), leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'LLMKube es un operador de Kubernetes de código abierto que sirve modelos en tu hardware con una API compatible con OpenAI. Instalación, caché, licencia.',
    twitterDescription: 'LLMKube es un operador de Kubernetes de código abierto que sirve modelos en tu hardware con una API compatible con OpenAI. Instalación, caché, licencia.',
    audience: 'Equipos de plataforma y operaciones, y usuarios de homelab con un clúster de Kubernetes, que quieren saber qué exige LLMKube y dónde terminan sus protecciones.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de LLMKube',
    targetKeywords: [
      'llmkube',
      'llmkube opiniones',
      'operador kubernetes llm',
      'alojar llm en kubernetes',
      'llmkube modelrouter',
      'ia local kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKube es un operador de Kubernetes de código abierto que sirve modelos de lenguaje en tu hardware mediante una API compatible con OpenAI.** **Revisa primero el acceso: según su [política de seguridad](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md), el proxy router no autentica a quien llama; pon tu propia autenticación delante.**',
    quickAnswerTop: {
      es: {
        question: '¿Mantiene LLMKube las peticiones sensibles en hardware local?',
        answer: 'Solo si la petición va etiquetada. La [referencia](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) dice que la clasificación se lee de una cabecera y nunca del texto, así que una petición sin etiqueta no coincide con ninguna regla de PII.',
        bullets: [
          'Una regla de PII en modo fail-closed solo puede enviar a backends locales.',
          'La ruta por defecto no es fail-closed.',
          'La detección por contenido está prevista, no publicada.',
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
        label: 'Antes de instalar LLMKube',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es LLMKube?',
        anchor: 'what-is-llmkube',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Acceso al router y reglas de datos',
        anchor: 'router-access',
      },
      {
        label: 'Qué necesitas para ejecutarlo',
        anchor: 'requirements',
      },
      {
        label: 'Funciones según la documentación',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Alternativas y competidores',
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
            text: 'LLMKube es un operador de Kubernetes con licencia Apache-2.0 que ejecuta modelos de lenguaje en tu hardware tras una API compatible con OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Un equipo con un clúster de Kubernetes lo usa para arrancar, escalar y enrutar modelos de IA local mediante archivos de configuración.',
          },
        ],
        items: [
          'La versión 0.11.4 se publicó el 22 de diciembre de 2026, así que no corresponde aviso de proyecto abandonado.',
          'Licencia: Apache-2.0. No se encontró ningún plan de pago en la web.',
          'Todos los recursos personalizados siguen en v1alpha1: los campos pueden cambiar entre versiones menores.',
          'Necesitas un clúster de Kubernetes ya en marcha; no es una aplicación de escritorio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado LLMKube. Lo que se dice sobre su comportamiento procede de los documentos del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar LLMKube',
        content: '**LLMKube es un añadido para un clúster de Kubernetes que ya gestionas y se instala desde una terminal.**',
        items: [
          'Lo que un vistazo no muestra: el proxy router acepta peticiones sin comprobar quién las envía.',
          'Límite conocido: la API aún no ha llegado a la versión 1.0; los cambios incompatibles figuran en el registro de cambios.',
          'Cuidado: una regla de PII o PHI depende de que tu aplicación etiquete bien cada petición.',
          'Alternativas: [GPUStack](/es/power-local-llm/gpustack-review), [KServe](/es/power-local-llm/kserve-review), [exo](/es/power-local-llm/exo-review) o [LiteLLM](/es/power-local-llm/litellm-review).',
          'Lo que añade esta página: el hueco de acceso, la regla por cabecera, la caché de modelos que queda y las versiones necesarias en un solo sitio.',
        ],
        note: 'Consultado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-llmkube',
        title: '¿Qué es LLMKube?',
        content: [
          '**LLMKube convierte el despliegue de un modelo en dos recursos de Kubernetes, `Model` e `InferenceService`.** Según el [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), el operador descarga y guarda el modelo en caché, lo asigna a una GPU o CPU, vigila su estado y expone la API.',
          'Un tercer recurso, `ModelRouter`, pone un único punto de acceso delante de los modelos locales y los proveedores externos. El propio proyecto escribe que para [un modelo en un portátil, Ollama es más sencillo](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Instalas el operador con Helm y después despliegas un modelo con la herramienta de línea de comandos.** La [guía de inicio](https://llmkube.com/docs/getting-started) cubre kind, Minikube, Docker Desktop, clústeres con GPU y Apple Silicon.',
        ],
        columns: ["Paso", "Comando o enlace"],
        rows: [
          {
            Paso: 'Línea de comandos, macOS',
            'Comando o enlace': '`brew install defilantech/tap/llmkube`',
          },
          {
            Paso: 'Repositorio Helm',
            'Comando o enlace': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            Paso: 'Operador',
            'Comando o enlace': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            Paso: 'Primer modelo',
            'Comando o enlace': '`llmkube deploy phi-4-mini`',
          },
          {
            Paso: 'Sitio web',
            'Comando o enlace': '[llmkube.com](https://llmkube.com)',
          },
          {
            Paso: 'Política de privacidad',
            'Comando o enlace': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            Paso: 'Código fuente',
            'Comando o enlace': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: 'Versión revisada: 0.11.4 ([página de la versión](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 de diciembre de 2026), con la herramienta de línea de comandos para macOS, Linux y Windows. La instalación requiere una terminal y un entorno de desarrollo.',
      },
      routerAccess: {
        id: 'router-access',
        title: 'Acceso al router y reglas de datos',
        content: [
          '**El router decide adónde va una petición, no quién puede enviarla.** Por defecto usa su propio proxy; la [política de seguridad](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) indica que ese proxy no autentica a quien llama.',
        ],
        items: [
          'Las reglas de PII y PHI comprueban una etiqueta en una cabecera, por defecto `x-llmkube-classification`. La [referencia](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) presenta header-only como el único modo implementado; la [detección por contenido](https://github.com/defilantech/LLMKube/issues/441) sigue abierta.',
          'Una regla que abarque PII o PHI debe ser fail-closed y usar backends locales; si estos no responden, el cliente recibe un error en lugar de pasar a la nube.',
          'Las reglas se aplican en orden y la ruta por defecto no es fail-closed. El [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) aconseja poner primero la regla de datos sensibles y mantener local la ruta por defecto.',
          'El acceso con token está documentado para el plano de datos Gateway, que es aparte y requiere Envoy AI Gateway. Para el proxy por defecto, la [documentación del router](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md) propone una pasarela que autentique y políticas de red de Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esto procede de la documentación de la v0.11.4, no de la prueba de un clúster en marcha.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas para ejecutarlo',
        content: [
          '**Lo básico está en la [guía de inicio](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md); varias funciones requieren versiones más nuevas de Kubernetes.**',
        ],
        columns: ["Componente", "Requisito"],
        rows: [
          {
            Componente: 'Clúster',
            Requisito: 'Kubernetes 1.27 o posterior',
          },
          {
            Componente: 'Herramientas',
            Requisito: 'kubectl y Helm 3',
          },
          {
            Componente: 'Caché de modelos',
            Requisito: 'Solicitud de volumen, 100Gi por defecto',
          },
          {
            Componente: 'Protección de memoria multinodo',
            Requisito: 'Kubernetes 1.29 o posterior',
          },
          {
            Componente: 'Asignación dinámica de dispositivos',
            Requisito: 'Kubernetes 1.34 o posterior',
          },
          {
            Componente: 'Modelos desde oci://',
            Requisito: 'Kubernetes 1.36 o posterior',
          },
        ],
        note: 'Según el [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), la solicitud de volumen de la caché no se elimina ni al borrar un modelo ni al desinstalar el chart; bórrala tú si quieres recuperar el espacio.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según la documentación',
        content: [
          '**Estas funciones aparecen en el README; ninguna se ha probado aquí.**',
        ],
        items: [
          '**Varios motores.** llama.cpp, vLLM, SGLang y otros se ejecutan en el clúster.',
          '**Apple Silicon.** Un Metal Agent ejecuta los motores como procesos nativos de macOS y los registra en el clúster.',
          '**Origen de modelos.** Web, Hugging Face, almacenamiento compatible con S3, volúmenes y rutas locales que autorices.',
          '**Varias GPU y nodos.** Reparto por capas entre GPU; servicio en varios nodos con vLLM o dluth.',
          '**Monitorización.** Métricas de Prometheus y paneles de Grafana, desactivados por defecto y que requieren tu propio Prometheus y Grafana.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Los modelos servidos por tus InferenceServices se ejecutan en tus nodos.** Un `ModelRouter` también puede enviar peticiones a Anthropic, OpenAI, Bedrock y otros proveedores si los declaras como backends.',
          'Para redes sin internet, la [guía sin conexión](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md) explica cómo copiar una vez las imágenes de contenedor y los modelos al clúster. Está escrita para una versión anterior (0.9.14), así que comprueba las versiones de las imágenes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ejecutar modelos en tu clúster no basta para que una instalación cumpla las normas sobre datos de salud o personales. Esto no es asesoramiento legal.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternativas y competidores',
        itemHeadings: true,
        columns: ["App", "Plataformas", "Licencia / precio", "Diferencia clave"],
        rows: [
          {
            App: '[GPUStack](/es/power-local-llm/gpustack-review)',
            Plataformas: 'Linux, Windows, Mac',
            'Licencia / precio': 'Apache-2.0 / gratis',
            'Diferencia clave': 'Gestor de clúster GPU con interfaz web',
          },
          {
            App: '[KServe](/es/power-local-llm/kserve-review)',
            Plataformas: 'Linux (Kubernetes)',
            'Licencia / precio': 'Apache-2.0 / gratis',
            'Diferencia clave': 'Plataforma más amplia para servir modelos',
          },
          {
            App: '[exo](/es/power-local-llm/exo-review)',
            Plataformas: 'Mac, Linux',
            'Licencia / precio': 'Apache-2.0 / gratis',
            'Diferencia clave': 'Une tus equipos para ejecutar un modelo',
          },
          {
            App: '[LiteLLM](/es/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licencia / precio': 'MIT / freemium',
            'Diferencia clave': 'Proxy a muchas API; puede ser backend del router',
          },
        ],
        note: 'Comprueba la licencia y las plataformas en cada proyecto; ninguno se ha probado frente a LLMKube. El proyecto mantiene además su propia [página comparativa](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md).',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una GPU para LLMKube?',
            a: 'No. La documentación cubre modelos solo con CPU; con la opción `--gpu` pones un modelo en una GPU.',
          },
          {
            q: '¿Puede un Mac formar parte del clúster?',
            a: 'Sí, con el Metal Agent, que se ejecuta en el Mac y sirve modelos con Metal. El clúster de Kubernetes lo gestionas aparte.',
          },
          {
            q: '¿Está listo para producción?',
            a: 'El proyecto no ha llegado a la 1.0 y su README dice que las pruebas automáticas de cada pull request no ejecutan ningún modelo real ni GPU. Pruébalo en tu hardware.',
          },
          {
            q: '¿La desinstalación borra los modelos descargados?',
            a: 'Por defecto, no. La solicitud de volumen de la caché permanece en tu namespace hasta que la borres.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LLMKube encaja en equipos que ya usan Kubernetes y quieren gestionar equipos NVIDIA, AMD y Apple Silicon con los mismos recursos. No ha llegado a la 1.0, cambia a menudo y el control de acceso del router por defecto es cosa tuya. Para un solo modelo en un ordenador, una herramienta de escritorio es más fácil.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de LLMKube](https://github.com/defilantech/LLMKube) y [README v0.11.4](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), leídos el 25 de diciembre de 2026.',
          '[Versión v0.11.4](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 de diciembre de 2026.',
          '[Política de seguridad](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md).',
          '[Referencia de recursos](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) y [documentación del router](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md).',
          '[Guía de inicio](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md) y [guía sin conexión](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md).',
          '[llmkube.com](https://llmkube.com), [página Acerca de](https://llmkube.com/about) y [política de privacidad](https://llmkube.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de GPUStack](/es/power-local-llm/gpustack-review) — gestor de clúster GPU.',
          '[Análisis de KServe](/es/power-local-llm/kserve-review) — servicio de modelos en Kubernetes.',
          '[Análisis de exo](/es/power-local-llm/exo-review) — unir varios equipos.',
          '[Análisis de LiteLLM](/es/power-local-llm/litellm-review) — un proxy para muchos modelos.',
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
    theme: 'Overview & Reference',
    title: 'LLMKube: operador Kubernetes para LLMs locais',
    seoTitle: 'LLMKube: operador Kubernetes para LLMs locais',
    intro: 'LLMKube é um operador Kubernetes de código aberto para inferência de LLM auto-hospedada, desenvolvido pela Defilan Technologies LLC no estado de Washington, nos EUA. Ele executa modelos em hardware NVIDIA, AMD e Apple Silicon e pode encaminhar requisições a provedores externos. Esta análise se baseia no [repositório](https://github.com/defilantech/LLMKube), na documentação da versão 0.11.4 e em [llmkube.com](https://llmkube.com), lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o software.',
    metaDescription: 'LLMKube é um operador Kubernetes open source que serve modelos no seu hardware por uma API compatível com OpenAI. Instalação, cache de modelos, licença.',
    twitterDescription: 'LLMKube é um operador Kubernetes open source que serve modelos no seu hardware por uma API compatível com OpenAI. Instalação, cache de modelos, licença.',
    audience: 'Equipes de plataforma e operações, e usuários de homelab com cluster Kubernetes, que querem saber o que o LLMKube exige e onde suas proteções terminam.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do LLMKube',
    targetKeywords: [
      'llmkube',
      'llmkube análise',
      'operador kubernetes llm',
      'hospedar llm no kubernetes',
      'llmkube modelrouter',
      'ia local kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**O LLMKube é um operador Kubernetes de código aberto que serve modelos de linguagem no seu hardware por uma API compatível com OpenAI.** **Confira primeiro o acesso: segundo a [política de segurança](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md), o proxy roteador não autentica quem chama; coloque sua própria autenticação na frente.**',
    quickAnswerTop: {
      pt: {
        question: 'O LLMKube mantém requisições sensíveis em hardware local?',
        answer: 'Só quando a requisição está rotulada. A [referência](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) diz que a classificação é lida de um cabeçalho e nunca do texto, então uma requisição sem rótulo não corresponde a nenhuma regra de PII.',
        bullets: [
          'Uma regra de PII em modo fail-closed só pode enviar a backends locais.',
          'A rota padrão não é fail-closed.',
          'A detecção por conteúdo está planejada, não disponível.',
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
        label: 'Antes de instalar o LLMKube',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o LLMKube?',
        anchor: 'what-is-llmkube',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Acesso ao roteador e regras de dados',
        anchor: 'router-access',
      },
      {
        label: 'O que é preciso para executar',
        anchor: 'requirements',
      },
      {
        label: 'Recursos descritos pelo projeto',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Alternativas e concorrentes',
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
            text: 'LLMKube é um operador Kubernetes sob licença Apache-2.0 que executa modelos de linguagem no seu hardware atrás de uma API compatível com OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Uma equipe com um cluster Kubernetes usa o software para iniciar, escalar e rotear modelos de IA local por meio de arquivos de configuração.',
          },
        ],
        items: [
          'A versão 0.11.4 saiu em 22 de dezembro de 2026; não cabe aviso de projeto abandonado.',
          'Licença: Apache-2.0. Nenhum plano pago foi encontrado no site.',
          'Todos os recursos personalizados ainda estão em v1alpha1: campos podem mudar entre versões menores.',
          'É preciso um cluster Kubernetes já existente; não é um aplicativo de desktop.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou nem executou o LLMKube. As afirmações sobre o comportamento vêm dos documentos do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o LLMKube',
        content: '**O LLMKube é um complemento para um cluster Kubernetes que você já opera, instalado pelo terminal.**',
        items: [
          'O que um olhar rápido não mostra: o proxy roteador aceita requisições sem verificar quem as envia.',
          'Limite conhecido: a API ainda não chegou à versão 1.0; mudanças incompatíveis aparecem no registro de alterações.',
          'Cuidado: uma regra de PII ou PHI depende de o seu aplicativo rotular corretamente cada requisição.',
          'Alternativas: [GPUStack](/pt/power-local-llm/gpustack-review), [KServe](/pt/power-local-llm/kserve-review), [exo](/pt/power-local-llm/exo-review) ou [LiteLLM](/pt/power-local-llm/litellm-review).',
          'O que esta página acrescenta: a lacuna de acesso, a regra por cabeçalho, o cache de modelos que sobra e as versões exigidas em um só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-llmkube',
        title: 'O que é o LLMKube?',
        content: [
          '**O LLMKube transforma a implantação de um modelo em dois recursos do Kubernetes, `Model` e `InferenceService`.** Segundo o [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), o operador baixa e guarda o modelo em cache, agenda-o em GPU ou CPU, monitora a saúde e expõe a API.',
          'Um terceiro recurso, `ModelRouter`, coloca um único ponto de acesso diante dos modelos locais e dos provedores externos. O próprio projeto diz que para [um modelo em um notebook, o Ollama é mais simples](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Você instala o operador com o Helm e depois implanta um modelo com a ferramenta de linha de comando.** O [guia inicial](https://llmkube.com/docs/getting-started) cobre kind, Minikube, Docker Desktop, clusters com GPU e Apple Silicon.',
        ],
        columns: ["Etapa", "Comando ou link"],
        rows: [
          {
            Etapa: 'Linha de comando, macOS',
            'Comando ou link': '`brew install defilantech/tap/llmkube`',
          },
          {
            Etapa: 'Repositório Helm',
            'Comando ou link': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            Etapa: 'Operador',
            'Comando ou link': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            Etapa: 'Primeiro modelo',
            'Comando ou link': '`llmkube deploy phi-4-mini`',
          },
          {
            Etapa: 'Site',
            'Comando ou link': '[llmkube.com](https://llmkube.com)',
          },
          {
            Etapa: 'Política de privacidade',
            'Comando ou link': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            Etapa: 'Código-fonte',
            'Comando ou link': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: 'Versão analisada: 0.11.4 ([página da versão](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 de dezembro de 2026), com a ferramenta de linha de comando para macOS, Linux e Windows. A instalação exige um terminal e um ambiente de desenvolvimento.',
      },
      routerAccess: {
        id: 'router-access',
        title: 'Acesso ao roteador e regras de dados',
        content: [
          '**O roteador decide para onde vai uma requisição, não quem pode enviá-la.** Por padrão, usa um proxy próprio; a [política de segurança](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) informa que esse proxy não autentica quem chama.',
        ],
        items: [
          'As regras de PII e PHI verificam um rótulo em um cabeçalho, por padrão `x-llmkube-classification`. A [referência](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) apresenta header-only como o único modo implementado; a [detecção por conteúdo](https://github.com/defilantech/LLMKube/issues/441) segue em aberto.',
          'Uma regra que abranja PII ou PHI precisa ser fail-closed e usar backends locais; se eles não responderem, o cliente recebe um erro em vez de ir para a nuvem.',
          'As regras valem em ordem e a rota padrão não é fail-closed. O [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) recomenda colocar primeiro a regra de dados sensíveis e manter local a rota padrão.',
          'O login por token está documentado para o plano de dados Gateway, separado, que exige o Envoy AI Gateway. Para o proxy padrão, a [documentação do roteador](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md) sugere um gateway com autenticação e políticas de rede do Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Isso vem da documentação da v0.11.4, não do teste de um cluster em funcionamento.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'O que é preciso para executar',
        content: [
          '**O básico está no [guia inicial](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md); vários recursos exigem versões mais novas do Kubernetes.**',
        ],
        columns: ["Componente", "Requisito"],
        rows: [
          {
            Componente: 'Cluster',
            Requisito: 'Kubernetes 1.27 ou superior',
          },
          {
            Componente: 'Ferramentas',
            Requisito: 'kubectl e Helm 3',
          },
          {
            Componente: 'Cache de modelos',
            Requisito: 'Solicitação de volume, 100Gi por padrão',
          },
          {
            Componente: 'Proteção de memória multinó',
            Requisito: 'Kubernetes 1.29 ou superior',
          },
          {
            Componente: 'Alocação dinâmica de dispositivos',
            Requisito: 'Kubernetes 1.34 ou superior',
          },
          {
            Componente: 'Modelos via oci://',
            Requisito: 'Kubernetes 1.36 ou superior',
          },
        ],
        note: 'Segundo o [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), a solicitação de volume do cache não é removida ao apagar um modelo nem ao desinstalar o chart; apague-a você mesmo para recuperar o espaço.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos descritos pelo projeto',
        content: [
          '**Estes recursos estão descritos no README; nenhum foi testado aqui.**',
        ],
        items: [
          '**Vários motores.** llama.cpp, vLLM, SGLang e outros rodam no cluster.',
          '**Apple Silicon.** Um Metal Agent executa os motores como processos nativos do macOS e os registra no cluster.',
          '**Fontes de modelos.** Web, Hugging Face, armazenamento compatível com S3, volumes e caminhos locais que você permitir.',
          '**Várias GPUs e nós.** Divisão por camadas entre GPUs; serviço em vários nós com vLLM ou dluth.',
          '**Monitoramento.** Métricas do Prometheus e painéis do Grafana, desligados por padrão e dependentes do seu próprio Prometheus e Grafana.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Os modelos servidos pelos seus InferenceServices rodam nos seus nós.** Um `ModelRouter` também pode enviar requisições à Anthropic, OpenAI, Bedrock e outros provedores, se você os declarar como backends.',
          'Para redes sem internet, o [guia offline](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md) explica como copiar uma vez as imagens de contêiner e os modelos para o cluster. Ele se refere a uma versão anterior (0.9.14); confira as versões das imagens.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Rodar modelos no seu cluster não basta para que uma instalação cumpra as regras sobre dados de saúde ou pessoais. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternativas e concorrentes',
        itemHeadings: true,
        columns: ["App", "Plataformas", "Licen\u00e7a / pre\u00e7o", "Principal diferen\u00e7a"],
        rows: [
          {
            App: '[GPUStack](/pt/power-local-llm/gpustack-review)',
            Plataformas: 'Linux, Windows, Mac',
            'Licença / preço': 'Apache-2.0 / grátis',
            'Principal diferença': 'Gerenciador de cluster GPU com interface web',
          },
          {
            App: '[KServe](/pt/power-local-llm/kserve-review)',
            Plataformas: 'Linux (Kubernetes)',
            'Licença / preço': 'Apache-2.0 / grátis',
            'Principal diferença': 'Plataforma mais ampla para servir modelos',
          },
          {
            App: '[exo](/pt/power-local-llm/exo-review)',
            Plataformas: 'Mac, Linux',
            'Licença / preço': 'Apache-2.0 / grátis',
            'Principal diferença': 'Une seus aparelhos para rodar um modelo',
          },
          {
            App: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença / preço': 'MIT / freemium',
            'Principal diferença': 'Proxy para muitas APIs; pode ser backend do roteador',
          },
        ],
        note: 'Confira a licença e as plataformas em cada projeto; nenhum foi testado contra o LLMKube. O projeto também mantém uma [página de comparação](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md).',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de GPU para o LLMKube?',
            a: 'Não. A documentação cobre modelos só em CPU; a opção `--gpu` coloca um modelo em uma GPU.',
          },
          {
            q: 'Um Mac pode fazer parte do cluster?',
            a: 'Sim, pelo Metal Agent, que roda no Mac e serve modelos com Metal. O cluster Kubernetes você opera à parte.',
          },
          {
            q: 'Está pronto para produção?',
            a: 'O projeto não chegou à 1.0 e o README diz que os testes automáticos de cada pull request não executam modelo real nem GPU. Teste no seu hardware.',
          },
          {
            q: 'A desinstalação apaga os modelos baixados?',
            a: 'Por padrão, não. A solicitação de volume do cache continua no seu namespace até você apagá-la.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O LLMKube atende equipes que já usam Kubernetes e querem gerenciar máquinas NVIDIA, AMD e Apple Silicon com os mesmos recursos. Ainda não chegou à 1.0, muda com frequência e o controle de acesso do roteador padrão fica por sua conta. Para um único modelo em um computador, uma ferramenta de desktop é mais fácil.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do LLMKube](https://github.com/defilantech/LLMKube) e [README v0.11.4](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), lidos em 25 de dezembro de 2026.',
          '[Versão v0.11.4](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 22 de dezembro de 2026.',
          '[Política de segurança](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md).',
          '[Referência de recursos](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) e [documentação do roteador](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md).',
          '[Guia inicial](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md) e [guia offline](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md).',
          '[llmkube.com](https://llmkube.com), [página Sobre](https://llmkube.com/about) e [política de privacidade](https://llmkube.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do GPUStack](/pt/power-local-llm/gpustack-review) — gerenciador de cluster GPU.',
          '[Análise do KServe](/pt/power-local-llm/kserve-review) — servir modelos no Kubernetes.',
          '[Análise do exo](/pt/power-local-llm/exo-review) — unir vários aparelhos.',
          '[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — um proxy para muitos modelos.',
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
    theme: 'Overview & Reference',
    title: 'LLMKube：ローカルLLM用Kubernetesオペレーター',
    seoTitle: 'LLMKube：ローカルLLM用Kubernetesオペレーター',
    intro: 'LLMKubeは、LLM推論を自前で運用するためのオープンソースのKubernetesオペレーターで、米国ワシントン州のDefilan Technologies LLCが開発しています。NVIDIA、AMD、Apple Siliconでモデルを動かし、外部プロバイダーへリクエストを振り分けることもできます。本記事は[リポジトリ](https://github.com/defilantech/LLMKube)、バージョン0.11.4の文書、[llmkube.com](https://llmkube.com)を2026年12月25日に確認してまとめたもので、PromptQuorumはインストールも動作確認もしていません。',
    metaDescription: 'LLMKubeは、自前のハードウェア上で言語モデルをOpenAI互換APIとして配信するオープンソースのKubernetesオペレーターです。導入、モデルキャッシュ、ライセンスを解説します。',
    twitterDescription: 'LLMKubeは、自前のハードウェア上で言語モデルをOpenAI互換APIとして配信するオープンソースのKubernetesオペレーターです。導入、モデルキャッシュ、ライセンスを解説します。',
    audience: 'LLMKubeの要件と保護の範囲を知りたいプラットフォーム担当者、運用チーム、Kubernetesを持つホームラボ利用者向けです。',
    readTime: '6分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLMKube レビュー',
    targetKeywords: [
      'llmkube',
      'llmkube 評判',
      'kubernetes llm オペレーター',
      'llm セルフホスト kubernetes',
      'llmkube modelrouter',
      'ローカルAI kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKubeは、自前のハードウェアで言語モデルをOpenAI互換APIとして提供するオープンソースのKubernetesオペレーターです。** **まず認証を確認してください。[セキュリティポリシー](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)によると、ルータープロキシは呼び出し元を認証しないため、手前に独自の認証を置く必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'LLMKubeは機密リクエストをローカルに留めますか？',
        answer: 'ラベルが付いている場合に限られます。[リファレンス](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)によると、分類はリクエストヘッダーから読み取り、本文は参照しません。ラベルのないリクエストはPIIルールに一致しません。',
        bullets: [
          'fail-closedのPIIルールはローカルのバックエンドにしか振り分けられません。',
          'デフォルトルートはfail-closedではありません。',
          '本文からの検出は計画段階で、未実装です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'LLMKubeを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'LLMKubeとは',
        anchor: 'what-is-llmkube',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ルーターの認証とデータのルール',
        anchor: 'router-access',
      },
      {
        label: '動かすために必要なもの',
        anchor: 'requirements',
      },
      {
        label: 'プロジェクト文書にある機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '代替・競合ツール',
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
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLMKubeは、言語モデルを自前のハードウェアで動かし、OpenAI互換APIで提供するApache-2.0のKubernetesオペレーターです。',
          },
          {
            type: 'plain-terms',
            text: 'Kubernetesクラスタを運用するチームが、設定ファイルでローカルAIモデルを起動・拡張・振り分けるためのソフトです。',
          },
        ],
        items: [
          'バージョン0.11.4は2026年12月22日に公開されたため、更新停止の警告は対象外です。',
          'ライセンスはApache-2.0。公式サイトに有料プランは見当たりませんでした。',
          'カスタムリソースはすべてv1alpha1で、マイナーリリース間で項目が変わる可能性があります。',
          '既存のKubernetesクラスタが必要で、デスクトップアプリではありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはLLMKubeをインストールも実行もしていません。挙動の説明はプロジェクトの文書に基づきます。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LLMKubeを導入する前に',
        content: '**LLMKubeは、すでに運用しているKubernetesクラスタに端末から追加するソフトです。**',
        items: [
          'ざっと見ただけでは分からない点: ルータープロキシは送信者を確かめずにリクエストを受け付けます。',
          '既知の制限: APIは1.0未満で、互換性のない変更は変更履歴に記載されます。',
          '注意: PII・PHIのルールは、アプリ側が各リクエストに正しくラベルを付けることが前提です。',
          '代替: [GPUStack](/ja/power-local-llm/gpustack-review)、[KServe](/ja/power-local-llm/kserve-review)、[exo](/ja/power-local-llm/exo-review)、[LiteLLM](/ja/power-local-llm/litellm-review)。',
          'このページの内容: 認証の欠如、ヘッダー判定、残るモデルキャッシュ、必要バージョンをまとめています。',
        ],
        note: '2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-llmkube',
        title: 'LLMKubeとは',
        content: [
          '**LLMKubeは、モデルの配備を`Model`と`InferenceService`という2つのKubernetesリソースにまとめます。** [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)によると、オペレーターがモデルの取得とキャッシュ、GPU・CPUへの配置、ヘルスチェック、APIの公開を行います。',
          '3つ目の`ModelRouter`は、ローカルモデルと外部プロバイダーの手前に単一の窓口を置きます。プロジェクト自身も[ノートPC1台でモデル1つならOllamaの方が簡単](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)だと述べています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Helmでオペレーターを導入し、コマンドラインツールでモデルを配備します。** [入門ガイド](https://llmkube.com/docs/getting-started)はkind、Minikube、Docker Desktop、GPUクラスタ、Apple Siliconを扱います。',
        ],
        columns: ["\u624b\u9806", "\u30b3\u30de\u30f3\u30c9\u30fb\u30ea\u30f3\u30af"],
        rows: [
          {
            '手順': 'CLI（macOS）',
            'コマンド・リンク': '`brew install defilantech/tap/llmkube`',
          },
          {
            '手順': 'Helmリポジトリ',
            'コマンド・リンク': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            '手順': 'オペレーター',
            'コマンド・リンク': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            '手順': '最初のモデル',
            'コマンド・リンク': '`llmkube deploy phi-4-mini`',
          },
          {
            '手順': '公式サイト',
            'コマンド・リンク': '[llmkube.com](https://llmkube.com)',
          },
          {
            '手順': 'プライバシーポリシー',
            'コマンド・リンク': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            '手順': 'ソースコード',
            'コマンド・リンク': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: '確認したバージョン: 0.11.4（[リリースページ](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4)、2026年12月22日）。CLIはmacOS、Linux、Windows向けが配布されています。セットアップには端末と開発環境が必要です。',
      },
      routerAccess: {
        id: 'router-access',
        title: 'ルーターの認証とデータのルール',
        content: [
          '**ルーターが決めるのはリクエストの行き先で、送ってよい相手ではありません。** 標準では独自のプロキシを使い、[セキュリティポリシー](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)はこのプロキシが呼び出し元を認証しないと明記しています。',
        ],
        items: [
          'PII・PHIのルールはヘッダー（標準は`x-llmkube-classification`）のラベルで判定します。[リファレンス](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)は実装済みのモードをheader-onlyのみとし、[本文からの検出](https://github.com/defilantech/LLMKube/issues/441)は未解決の課題です。',
          'PIIやPHIに一致するルールはfail-closedかつローカルのバックエンド限定でなければならず、応答できない場合はクラウドに回さずエラーを返します。',
          'ルールは順に評価され、デフォルトルートはfail-closedではありません。[README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)は機密データのルールを先頭に置き、デフォルトルートをローカルにするよう勧めています。',
          'トークン認証が文書化されているのは、Envoy AI Gatewayが必要な別方式のGatewayデータプレーンです。標準のプロキシについては、[ルーターの文書](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md)が認証ゲートウェイとKubernetesのネットワークポリシーを提案しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはv0.11.4の文書に基づくもので、稼働中のクラスタでの検証ではありません。',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: '動かすために必要なもの',
        content: [
          '**基本要件は[入門ガイド](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md)に記載されています。機能によっては新しいKubernetesが必要です。**',
        ],
        columns: ["\u9805\u76ee", "\u8981\u4ef6"],
        rows: [
          {
            '項目': 'クラスタ',
            '要件': 'Kubernetes 1.27以降',
          },
          {
            '項目': 'ツール',
            '要件': 'kubectlとHelm 3',
          },
          {
            '項目': 'モデルキャッシュ',
            '要件': 'ボリューム要求（標準100Gi）',
          },
          {
            '項目': '複数ノードのメモリ保護',
            '要件': 'Kubernetes 1.29以降',
          },
          {
            '項目': 'デバイスの動的割り当て',
            '要件': 'Kubernetes 1.34以降',
          },
          {
            '項目': 'oci://のモデル取得',
            '要件': 'Kubernetes 1.36以降',
          },
        ],
        note: '[README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)によると、モデルキャッシュのボリューム要求は、モデルの削除でもチャートのアンインストールでも消えません。容量を戻すには手動で削除してください。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクト文書にある機能',
        content: ["**\u4ee5\u4e0b\u306fREADME\u306b\u8a18\u8f09\u3055\u308c\u305f\u6a5f\u80fd\u3067\u3001\u5f53\u30b5\u30a4\u30c8\u3067\u306f\u691c\u8a3c\u3057\u3066\u3044\u307e\u305b\u3093\u3002**"],
        items: [
          '**複数のランタイム。** llama.cpp、vLLM、SGLangなどがクラスタ内で動きます。',
          '**Apple Silicon。** Metal AgentがmacOSのネイティブプロセスとしてエンジンを起動し、クラスタに登録します。',
          '**モデルの取得元。** Web、Hugging Face、S3互換ストレージ、ボリューム、許可したローカルパス。',
          '**複数GPU・複数ノード。** GPU間のレイヤー分割と、vLLMまたはdluthによる複数ノード推論。',
          '**監視。** PrometheusのメトリクスとGrafanaのダッシュボード。標準では無効で、PrometheusとGrafanaは自分で用意します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**自分のInferenceServiceが提供するモデルは、自分のノードで動きます。** `ModelRouter`にAnthropic、OpenAI、Bedrockなどをバックエンドとして登録すれば、リクエストはそちらにも送られます。',
          'インターネットのないネットワーク向けには、コンテナイメージとモデルを一度だけ持ち込む手順が[エアギャップガイド](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md)にあります。古いバージョン（0.9.14）を対象にしているため、イメージのバージョンを確認してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: '自前のクラスタでモデルを動かすだけで、医療データや個人情報の規制を満たすわけではありません。これは法的助言ではありません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '代替・競合ツール',
        itemHeadings: true,
        columns: ["\u30a2\u30d7\u30ea", "\u5bfe\u5fdc\u74b0\u5883", "\u30e9\u30a4\u30bb\u30f3\u30b9\uff0f\u4fa1\u683c", "\u4e3b\u306a\u9055\u3044"],
        rows: [
          {
            'アプリ': '[GPUStack](/ja/power-local-llm/gpustack-review)',
            '対応環境': 'Linux、Windows、Mac',
            'ライセンス／価格': 'Apache-2.0／無料',
            '主な違い': 'Web画面を持つGPUクラスタ管理',
          },
          {
            'アプリ': '[KServe](/ja/power-local-llm/kserve-review)',
            '対応環境': 'Linux（Kubernetes）',
            'ライセンス／価格': 'Apache-2.0／無料',
            '主な違い': 'より広範なモデル提供基盤',
          },
          {
            'アプリ': '[exo](/ja/power-local-llm/exo-review)',
            '対応環境': 'Mac、Linux',
            'ライセンス／価格': 'Apache-2.0／無料',
            '主な違い': '手元の複数機器で1モデルを実行',
          },
          {
            'アプリ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '対応環境': 'Mac、Windows、Linux',
            'ライセンス／価格': 'MIT／フリーミアム',
            '主な違い': '多数のAPIへのプロキシ。ルーターの接続先にも可',
          },
        ],
        note: 'ライセンスと対応環境は各プロジェクトで確認してください。LLMKubeとの比較テストはしていません。プロジェクト自身の[比較ページ](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md)もあります。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LLMKubeにGPUは必要ですか？',
            a: 'いいえ。CPUのみで動かす方法が文書化されています。GPUで動かす場合は`--gpu`オプションを付けます。',
          },
          {
            q: 'Macをクラスタに加えられますか？',
            a: 'はい。Mac上で動くMetal Agentが、Metalを使ってモデルを提供します。Kubernetesクラスタ自体は別途運用します。',
          },
          {
            q: '本番運用できますか？',
            a: '1.0未満で、READMEによると、プルリクエストの自動テストは実モデルもGPUも使いません。手元の環境で検証してから使ってください。',
          },
          {
            q: 'アンインストールすればモデルは消えますか？',
            a: '標準では消えません。モデルキャッシュのボリューム要求は、削除するまでnamespaceに残ります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'LLMKubeは、すでにKubernetesを運用し、NVIDIA・AMD・Apple Siliconの機器を同じリソースで管理したいチーム向けです。1.0未満で変化が速く、標準ルーターのアクセス制御は利用者の責任です。1台のPCでモデルを動かすだけなら、デスクトップ向けツールの方が手軽です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[LLMKubeリポジトリ](https://github.com/defilantech/LLMKube)と[v0.11.4のREADME](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)（2026年12月25日確認）。',
          '[リリースv0.11.4](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4)（2026年12月22日）。',
          '[セキュリティポリシー](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)。',
          '[カスタムリソースのリファレンス](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)と[ルーターの文書](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md)。',
          '[入門ガイド](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md)と[エアギャップガイド](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md)。',
          '[llmkube.com](https://llmkube.com)、[会社概要](https://llmkube.com/about)、[プライバシーポリシー](https://llmkube.com/privacy)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[GPUStackレビュー](/ja/power-local-llm/gpustack-review) — GPUクラスタ管理。',
          '[KServeレビュー](/ja/power-local-llm/kserve-review) — Kubernetesでのモデル提供。',
          '[exoレビュー](/ja/power-local-llm/exo-review) — 複数機器をまとめる。',
          '[LiteLLMレビュー](/ja/power-local-llm/litellm-review) — 多数のモデルへの単一プロキシ。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'LLMKube：本地 LLM 服务的 Kubernetes 算子',
    seoTitle: 'LLMKube：本地 LLM 服务的 Kubernetes 算子',
    intro: 'LLMKube 是一款用于自托管 LLM 推理的开源 Kubernetes 算子，由位于美国华盛顿州的 Defilan Technologies LLC 开发。它在 NVIDIA、AMD 和 Apple Silicon 硬件上运行模型，也可以把请求转发给外部服务商。本文依据[代码仓库](https://github.com/defilantech/LLMKube)、0.11.4 版本文档和 [llmkube.com](https://llmkube.com) 编写，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试过该软件。',
    metaDescription: 'LLMKube 是开源的 Kubernetes Operator，可在你自己的硬件上通过兼容 OpenAI 的 API 提供语言模型服务。涵盖安装、模型缓存和许可。',
    twitterDescription: 'LLMKube 是开源的 Kubernetes Operator，可在你自己的硬件上通过兼容 OpenAI 的 API 提供语言模型服务。涵盖安装、模型缓存和许可。',
    audience: '适合想了解 LLMKube 部署要求和防护边界的平台与运维团队，以及拥有 Kubernetes 集群的家庭实验室用户。',
    readTime: '阅读约 6 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLMKube 评测',
    targetKeywords: [
      'llmkube',
      'llmkube 评测',
      'kubernetes llm 算子',
      'kubernetes 自托管大模型',
      'llmkube modelrouter',
      '本地 AI kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKube 是一款开源 Kubernetes 算子，在自有硬件上以 OpenAI 兼容 API 提供语言模型。** **请先确认访问控制：其[安全政策](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)指出路由代理不验证调用者身份，需要在前面自行加上认证。**',
    quickAnswerTop: {
      zh: {
        question: 'LLMKube 会把敏感请求留在本地硬件上吗？',
        answer: '只有请求带有标记时才会。[参考文档](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)说明分类信息读取自请求头，从不读取请求内容，因此未标记的请求不会匹配 PII 规则。',
        bullets: [
          'fail-closed 模式的 PII 规则只能转发到本地后端。',
          '默认路由并非 fail-closed。',
          '内容检测仍在计划中，尚未发布。',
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
        label: '安装 LLMKube 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 LLMKube？',
        anchor: 'what-is-llmkube',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '路由器访问控制与数据规则',
        anchor: 'router-access',
      },
      {
        label: '运行所需条件',
        anchor: 'requirements',
      },
      {
        label: '项目文档列出的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'LLMKube 是一款 Apache-2.0 许可的 Kubernetes 算子，在自有硬件上运行语言模型，并提供 OpenAI 兼容 API。',
          },
          {
            type: 'plain-terms',
            text: '运维 Kubernetes 集群的团队可以用它，通过配置文件启动、扩缩和分发本地 AI 模型。',
          },
        ],
        items: [
          '0.11.4 版本发布于 2026年12月22日，因此不适用停更警告。',
          '许可证为 Apache-2.0，官网上未发现付费方案。',
          '所有自定义资源仍为 v1alpha1，次版本之间字段可能变化。',
          '需要现有的 Kubernetes 集群，它不是桌面应用。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装或运行过 LLMKube。关于其行为的说明来自项目文档。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 LLMKube 之前',
        content: '**LLMKube 是给已有 Kubernetes 集群添加的组件，通过终端安装。**',
        items: [
          '粗略浏览看不出的一点：路由代理接收请求时不核实发送者。',
          '已知限制：API 尚未到 1.0，不兼容变更记录在更新日志中。',
          '注意：PII 或 PHI 规则依赖你的应用正确标记每个请求。',
          '替代方案：[GPUStack](/zh/power-local-llm/gpustack-review)、[KServe](/zh/power-local-llm/kserve-review)、[exo](/zh/power-local-llm/exo-review) 或 [LiteLLM](/zh/power-local-llm/litellm-review)。',
          '本页补充内容：认证缺口、请求头规则、残留的模型缓存和版本要求集中呈现。',
        ],
        note: '查阅日期：2026年12月25日。',
      },
      overview: {
        id: 'what-is-llmkube',
        title: '什么是 LLMKube？',
        content: [
          '**LLMKube 把模型部署归结为两个 Kubernetes 资源：`Model` 和 `InferenceService`。** 据 [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)，算子负责下载和缓存模型、调度到 GPU 或 CPU、做健康检查并暴露 API。',
          '第三个资源 `ModelRouter` 在本地模型和外部服务商之前提供统一入口。项目自己也写明，[只在一台笔记本上跑一个模型时，Ollama 更简单](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**先用 Helm 安装算子，再用命令行工具部署模型。** [入门指南](https://llmkube.com/docs/getting-started)涵盖 kind、Minikube、Docker Desktop、GPU 集群和 Apple Silicon。',
        ],
        columns: ["\u6b65\u9aa4", "\u547d\u4ee4\u6216\u94fe\u63a5"],
        rows: [
          {
            '步骤': '命令行工具（macOS）',
            '命令或链接': '`brew install defilantech/tap/llmkube`',
          },
          {
            '步骤': 'Helm 仓库',
            '命令或链接': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            '步骤': '算子',
            '命令或链接': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            '步骤': '首个模型',
            '命令或链接': '`llmkube deploy phi-4-mini`',
          },
          {
            '步骤': '官网',
            '命令或链接': '[llmkube.com](https://llmkube.com)',
          },
          {
            '步骤': '隐私政策',
            '命令或链接': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            '步骤': '源代码',
            '命令或链接': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: '评测版本：0.11.4（[发布页面](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4)，2026年12月22日），命令行工具提供 macOS、Linux 和 Windows 版本。安装配置需要终端和开发环境。',
      },
      routerAccess: {
        id: 'router-access',
        title: '路由器访问控制与数据规则',
        content: [
          '**路由器决定请求发往哪里，而不是谁有权发送。** 默认使用自带代理；[安全政策](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)写明该代理不验证调用者身份。',
        ],
        items: [
          'PII 和 PHI 规则匹配请求头中的标记（默认为 `x-llmkube-classification`）。[参考文档](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)称 header-only 是唯一已实现的模式，[内容检测](https://github.com/defilantech/LLMKube/issues/441)仍是未完成事项。',
          '匹配 PII 或 PHI 的规则必须为 fail-closed 且只用本地后端；本地后端无法应答时，客户端收到错误，而不会转向云端。',
          '规则按顺序匹配，默认路由并非 fail-closed。[README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) 建议把敏感数据规则放在最前，并让默认路由保持本地。',
          '基于令牌的登录认证记载于单独的 Gateway 数据面，需要 Envoy AI Gateway。对默认代理，[路由器文档](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md)建议使用带认证的网关和 Kubernetes 网络策略。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自 v0.11.4 文档，并非对运行中集群的实测。',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: '运行所需条件',
        content: [
          '**基础要求见[入门指南](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md)；部分功能需要更新的 Kubernetes 版本。**',
        ],
        columns: ["\u9879\u76ee", "\u8981\u6c42"],
        rows: [
          {
            '项目': '集群',
            '要求': 'Kubernetes 1.27 或更高',
          },
          {
            '项目': '工具',
            '要求': 'kubectl 和 Helm 3',
          },
          {
            '项目': '模型缓存',
            '要求': '存储卷声明，默认 100Gi',
          },
          {
            '项目': '多节点内存保护',
            '要求': 'Kubernetes 1.29 或更高',
          },
          {
            '项目': '设备动态分配',
            '要求': 'Kubernetes 1.34 或更高',
          },
          {
            '项目': 'oci:// 模型来源',
            '要求': 'Kubernetes 1.36 或更高',
          },
        ],
        note: '据 [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)，删除模型或卸载 chart 都不会移除模型缓存的存储卷声明；如需收回磁盘空间，请手动删除。',
      },
      features: {
        id: 'key-features',
        title: '项目文档列出的功能',
        content: ["**\u4ee5\u4e0b\u529f\u80fd\u6765\u81ea README\uff0c\u672c\u7ad9\u672a\u505a\u4efb\u4f55\u6d4b\u8bd5\u3002**"],
        items: [
          '**多种运行时。** llama.cpp、vLLM、SGLang 等在集群内运行。',
          '**Apple Silicon。** Metal Agent 以原生 macOS 进程运行推理引擎，并注册到集群。',
          '**模型来源。** 网络地址、Hugging Face、S3 兼容存储、存储卷以及你允许的本地路径。',
          '**多 GPU 与多节点。** 在 GPU 之间按层拆分；用 vLLM 或 dluth 做多节点推理。',
          '**监控。** Prometheus 指标和 Grafana 面板，默认关闭，需自备 Prometheus 和 Grafana。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**由你自己的 InferenceService 提供的模型运行在你的节点上。** 如果把 Anthropic、OpenAI、Bedrock 等声明为后端，`ModelRouter` 也会把请求发给它们。',
          '对于无法联网的环境，[离线部署指南](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md)说明如何一次性把容器镜像和模型文件导入集群。该指南基于较旧版本（0.9.14），照做前请核对镜像版本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '仅在自有集群上运行模型，并不能使部署自动符合健康数据或个人数据保护规定。本文不构成法律建议。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ["\u5e94\u7528", "\u5e73\u53f0", "\u8bb8\u53ef\u8bc1\uff0f\u4ef7\u683c", "\u4e3b\u8981\u533a\u522b"],
        rows: [
          {
            '应用': '[GPUStack](/zh/power-local-llm/gpustack-review)',
            '平台': 'Linux、Windows、Mac',
            '许可证／价格': 'Apache-2.0／免费',
            '主要区别': '带网页界面的 GPU 集群管理器',
          },
          {
            '应用': '[KServe](/zh/power-local-llm/kserve-review)',
            '平台': 'Linux（Kubernetes）',
            '许可证／价格': 'Apache-2.0／免费',
            '主要区别': '范围更广的模型服务平台',
          },
          {
            '应用': '[exo](/zh/power-local-llm/exo-review)',
            '平台': 'Mac、Linux',
            '许可证／价格': 'Apache-2.0／免费',
            '主要区别': '汇集自有设备运行一个模型',
          },
          {
            '应用': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证／价格': 'MIT／免费增值',
            '主要区别': '多种模型 API 的代理，可作路由后端',
          },
        ],
        note: '请向各项目核实许可证和支持平台；本文未与 LLMKube 做对比测试。项目也有自己的[对比页面](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md)。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '使用 LLMKube 需要 GPU 吗？',
            a: '不需要。文档涵盖仅用 CPU 的模型；要用 GPU 时添加 `--gpu` 参数。',
          },
          {
            q: 'Mac 能加入集群吗？',
            a: '可以，通过在 Mac 上运行的 Metal Agent 用 Metal 提供模型。Kubernetes 集群需另行运维。',
          },
          {
            q: '可以用于生产环境吗？',
            a: '项目尚未到 1.0，README 说明针对拉取请求的自动化测试不运行真实模型，也不用 GPU。请先在自己的硬件上验证。',
          },
          {
            q: '卸载会删除已下载的模型吗？',
            a: '默认不会。模型缓存的存储卷声明会保留在命名空间中，直到你删除它。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'LLMKube 适合已经运维 Kubernetes、希望用同一套资源管理 NVIDIA、AMD 和 Apple Silicon 机器的团队。它尚未到 1.0，变化频繁，默认路由器的访问控制需要自己负责。如果只是在一台电脑上跑模型，桌面工具更省事。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[LLMKube 仓库](https://github.com/defilantech/LLMKube)与 [v0.11.4 README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)，查阅于 2026年12月25日。',
          '[v0.11.4 发布](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4)，2026年12月22日。',
          '[安全政策](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)。',
          '[自定义资源参考](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)与[路由器文档](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md)。',
          '[入门指南](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md)与[离线部署指南](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md)。',
          '[llmkube.com](https://llmkube.com)、[关于页面](https://llmkube.com/about)与[隐私政策](https://llmkube.com/privacy)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[GPUStack 评测](/zh/power-local-llm/gpustack-review) — GPU 集群管理器。',
          '[KServe 评测](/zh/power-local-llm/kserve-review) — Kubernetes 上的模型服务。',
          '[exo 评测](/zh/power-local-llm/exo-review) — 汇集多台设备。',
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review) — 多模型统一代理。',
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
    theme: 'Overview & Reference',
    title: 'LLMKube: مشغّل Kubernetes لخدمة النماذج المحلية',
    seoTitle: 'LLMKube: مشغّل Kubernetes لخدمة النماذج المحلية',
    intro: 'LLMKube مشغّل Kubernetes مفتوح المصدر لاستدلال النماذج اللغوية على خوادمك، تطوّره شركة Defilan Technologies LLC في ولاية واشنطن الأمريكية. يشغّل النماذج على عتاد NVIDIA وAMD وApple Silicon ويمكنه تحويل الطلبات إلى مزوّدين خارجيين. تستند هذه المراجعة إلى [المستودع](https://github.com/defilantech/LLMKube) وتوثيق الإصدار 0.11.4 وموقع [llmkube.com](https://llmkube.com)، المطّلع عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum البرنامج ولم تختبره.',
    metaDescription: 'LLMKube مشغّل Kubernetes مفتوح المصدر يقدّم النماذج اللغوية على عتادك عبر واجهة API متوافقة مع OpenAI. يغطي التثبيت وذاكرة النماذج والترخيص.',
    twitterDescription: 'LLMKube مشغّل Kubernetes مفتوح المصدر يقدّم النماذج اللغوية على عتادك عبر واجهة API متوافقة مع OpenAI. يغطي التثبيت وذاكرة النماذج والترخيص.',
    audience: 'فرق المنصات والتشغيل ومستخدمو المختبرات المنزلية ذوو عناقيد Kubernetes الذين يريدون معرفة متطلبات LLMKube وحدود حمايته.',
    readTime: '6 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LLMKube',
    targetKeywords: [
      'llmkube',
      'مراجعة llmkube',
      'مشغل kubernetes للنماذج اللغوية',
      'استضافة نموذج لغوي على kubernetes',
      'llmkube modelrouter',
      'ذكاء اصطناعي محلي kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKube مشغّل Kubernetes مفتوح المصدر يقدّم النماذج اللغوية على عتادك عبر واجهة متوافقة مع OpenAI.** **تحقّق من الوصول أولًا: تنص [سياسة الأمان](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) على أن وكيل التوجيه لا يصادق المتصلين، فضع مصادقتك الخاصة أمامه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يُبقي LLMKube الطلبات الحساسة على العتاد المحلي؟',
        answer: 'فقط إذا كان الطلب موسومًا. يذكر [المرجع](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) أن التصنيف يُقرأ من ترويسة الطلب ولا يُقرأ من نصه أبدًا، فالطلب غير الموسوم لا يطابق قاعدة البيانات الشخصية.',
        bullets: [
          'قاعدة البيانات الشخصية بنمط fail-closed لا توجّه إلا إلى خلفيات محلية.',
          'المسار الافتراضي ليس بنمط fail-closed.',
          'اكتشاف المحتوى مخطط له ولم يصدر بعد.',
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
        label: 'قبل تثبيت LLMKube',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو LLMKube؟',
        anchor: 'what-is-llmkube',
      },
      {
        label: 'من أين تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'الوصول إلى الموجّه وقواعد البيانات',
        anchor: 'router-access',
      },
      {
        label: 'ما تحتاجه لتشغيله',
        anchor: 'requirements',
      },
      {
        label: 'الميزات وفق توثيق المشروع',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'البدائل والمنافسون',
        anchor: 'vs-alternatives',
      },
      {
        label: 'أسئلة شائعة',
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
        label: 'مقالات ذات صلة',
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
            text: 'LLMKube مشغّل Kubernetes برخصة Apache-2.0 يشغّل النماذج اللغوية على عتادك خلف واجهة متوافقة مع OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'يستخدمه فريق يدير عنقود Kubernetes لتشغيل نماذج الذكاء الاصطناعي المحلي وتوسيعها وتوجيه الطلبات إليها عبر ملفات إعداد.',
          },
        ],
        items: [
          'صدر الإصدار 0.11.4 في 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.',
          'الترخيص: Apache-2.0. لم نجد خطة مدفوعة على الموقع.',
          'جميع الموارد المخصصة ما زالت v1alpha1، وقد تتغير الحقول بين الإصدارات الفرعية.',
          'تحتاج إلى عنقود Kubernetes قائم؛ فهو ليس تطبيق سطح مكتب.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum برنامج LLMKube ولم تشغّله. ما يرد عن سلوكه مأخوذ من وثائق المشروع.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت LLMKube',
        content: '**LLMKube إضافة إلى عنقود Kubernetes تديره بالفعل، وتُثبَّت من سطر الأوامر.**',
        items: [
          'ما لا تكشفه نظرة سريعة: يقبل وكيل التوجيه الطلبات دون التحقق من مرسلها.',
          'قيد معروف: الواجهة لم تبلغ الإصدار 1.0، والتغييرات غير المتوافقة تُدرج في سجل التغييرات.',
          'احذر: قاعدة البيانات الشخصية أو الصحية تعتمد على أن يسم تطبيقك كل طلب وسمًا صحيحًا.',
          'البدائل: [GPUStack](/ar/power-local-llm/gpustack-review) أو [KServe](/ar/power-local-llm/kserve-review) أو [exo](/ar/power-local-llm/exo-review) أو [LiteLLM](/ar/power-local-llm/litellm-review).',
          'ما تضيفه هذه الصفحة: ثغرة المصادقة وقاعدة الترويسة وذاكرة النماذج المتبقية ومتطلبات الإصدارات في مكان واحد.',
        ],
        note: 'تم الاطلاع في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-llmkube',
        title: 'ما هو LLMKube؟',
        content: [
          '**يختصر LLMKube نشر النموذج في موردين من Kubernetes هما `Model` و`InferenceService`.** وبحسب [ملف README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) ينزّل المشغّل النموذج ويخزّنه ويجدوله على GPU أو CPU ويفحص سلامته ويعرض الواجهة.',
          'ويضع مورد ثالث، `ModelRouter`، نقطة وصول واحدة أمام النماذج المحلية والمزوّدين الخارجيين. ويقول المشروع نفسه إن [Ollama أبسط لنموذج واحد على حاسوب محمول واحد](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'من أين تحصل عليه',
        content: [
          '**تثبّت المشغّل باستخدام Helm ثم تنشر نموذجًا بأداة سطر الأوامر.** ويشمل [دليل البدء](https://llmkube.com/docs/getting-started) بيئات kind وMinikube وDocker Desktop وعناقيد GPU وApple Silicon.',
        ],
        columns: ["\u0627\u0644\u062e\u0637\u0648\u0629", "\u0627\u0644\u0623\u0645\u0631 \u0623\u0648 \u0627\u0644\u0631\u0627\u0628\u0637"],
        rows: [
          {
            'الخطوة': 'سطر الأوامر، macOS',
            'الأمر أو الرابط': '`brew install defilantech/tap/llmkube`',
          },
          {
            'الخطوة': 'مستودع Helm',
            'الأمر أو الرابط': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            'الخطوة': 'المشغّل',
            'الأمر أو الرابط': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            'الخطوة': 'أول نموذج',
            'الأمر أو الرابط': '`llmkube deploy phi-4-mini`',
          },
          {
            'الخطوة': 'الموقع',
            'الأمر أو الرابط': '[llmkube.com](https://llmkube.com)',
          },
          {
            'الخطوة': 'سياسة الخصوصية',
            'الأمر أو الرابط': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            'الخطوة': 'الشيفرة المصدرية',
            'الأمر أو الرابط': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: 'الإصدار المراجَع: 0.11.4 ([صفحة الإصدار](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4)، 22 ديسمبر 2026)، مع أداة سطر أوامر لأنظمة macOS وLinux وWindows. يتطلب الإعداد سطر أوامر وبيئة تطوير.',
      },
      routerAccess: {
        id: 'router-access',
        title: 'الوصول إلى الموجّه وقواعد البيانات',
        content: [
          '**يقرر الموجّه وجهة الطلب، لا من يحق له إرساله.** ويستخدم افتراضيًا وكيلًا خاصًا به، وتنص [سياسة الأمان](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md) على أن هذا الوكيل لا يصادق المتصلين.',
        ],
        items: [
          'تطابق قواعد البيانات الشخصية والصحية وسمًا في ترويسة الطلب، وهي افتراضيًا `x-llmkube-classification`. ويصف [المرجع](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) نمط header-only بأنه النمط الوحيد المنفَّذ، أما [اكتشاف المحتوى](https://github.com/defilantech/LLMKube/issues/441) فلا يزال بندًا مفتوحًا.',
          'يجب أن تكون القاعدة التي تطابق PII أو PHI بنمط fail-closed وتستخدم خلفيات محلية فقط؛ وإن لم تُجب تلقّى العميل خطأ بدل التحويل إلى السحابة.',
          'تُطبَّق القواعد بالترتيب، والمسار الافتراضي ليس fail-closed. وينصح [ملف README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) بوضع قاعدة البيانات الحساسة أولًا وإبقاء المسار الافتراضي محليًا.',
          'المصادقة بالرموز موثّقة لمستوى البيانات Gateway المنفصل الذي يتطلب Envoy AI Gateway. وللوكيل الافتراضي يقترح [توثيق الموجّه](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md) بوابة تصادق مع سياسات شبكة Kubernetes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذا مأخوذ من توثيق الإصدار v0.11.4، لا من اختبار عنقود يعمل.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه لتشغيله',
        content: [
          '**المتطلبات الأساسية في [دليل البدء](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md)، وتحتاج بعض الميزات إلى إصدارات أحدث من Kubernetes.**',
        ],
        columns: ["\u0627\u0644\u0645\u0643\u0648\u0651\u0646", "\u0627\u0644\u0645\u062a\u0637\u0644\u0628"],
        rows: [
          {
            'المكوّن': 'العنقود',
            'المتطلب': 'Kubernetes 1.27 أو أحدث',
          },
          {
            'المكوّن': 'الأدوات',
            'المتطلب': 'kubectl وHelm 3',
          },
          {
            'المكوّن': 'ذاكرة النماذج',
            'المتطلب': 'طلب وحدة تخزين، 100Gi افتراضيًا',
          },
          {
            'المكوّن': 'حماية الذاكرة متعددة العقد',
            'المتطلب': 'Kubernetes 1.29 أو أحدث',
          },
          {
            'المكوّن': 'التخصيص الديناميكي للأجهزة',
            'المتطلب': 'Kubernetes 1.34 أو أحدث',
          },
          {
            'المكوّن': 'نماذج من oci://',
            'المتطلب': 'Kubernetes 1.36 أو أحدث',
          },
        ],
        note: 'بحسب [ملف README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md) لا يُزال طلب تخزين ذاكرة النماذج بحذف نموذج ولا بإلغاء تثبيت المخطط، فاحذفه بنفسك لاستعادة المساحة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات وفق توثيق المشروع',
        content: ["**\u0647\u0630\u0647 \u0627\u0644\u0645\u064a\u0632\u0627\u062a \u0645\u0648\u0635\u0648\u0641\u0629 \u0641\u064a \u0645\u0644\u0641 README\u060c \u0648\u0644\u0645 \u0646\u062e\u062a\u0628\u0631 \u0623\u064a\u064b\u0651\u0627 \u0645\u0646\u0647\u0627.**"],
        items: [
          '**عدة محركات.** تعمل llama.cpp وvLLM وSGLang وغيرها داخل العنقود.',
          '**Apple Silicon.** يشغّل Metal Agent المحركات كعمليات macOS أصلية ويسجلها في العنقود.',
          '**مصادر النماذج.** الويب وHugging Face وتخزين متوافق مع S3 ووحدات التخزين ومسارات محلية تسمح بها.',
          '**عدة وحدات GPU وعدة عقد.** تقسيم الطبقات بين الوحدات، والتشغيل على عدة عقد مع vLLM أو dluth.',
          '**المراقبة.** مقاييس Prometheus ولوحات Grafana، معطلة افتراضيًا وتحتاج إلى Prometheus وGrafana لديك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**النماذج التي تقدمها خدمات InferenceService لديك تعمل على عقدك.** ويمكن لـ`ModelRouter` إرسال الطلبات أيضًا إلى Anthropic وOpenAI وBedrock وغيرها إن أعلنتها خلفيات.',
          'وللشبكات المعزولة عن الإنترنت يشرح [دليل البيئة المعزولة](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md) نسخ صور الحاويات وملفات النماذج إلى العنقود مرة واحدة. وهو مكتوب لإصدار أقدم (0.9.14)، فتحقّق من إصدارات الصور قبل اتباعه.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تشغيل النماذج على عنقودك لا يجعل الإعداد وحده متوافقًا مع قواعد البيانات الصحية أو الشخصية. هذا ليس مشورة قانونية.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'البدائل والمنافسون',
        itemHeadings: true,
        columns: ["\u0627\u0644\u062a\u0637\u0628\u064a\u0642", "\u0627\u0644\u0645\u0646\u0635\u0627\u062a", "\u0627\u0644\u0631\u062e\u0635\u0629 / \u0627\u0644\u0633\u0639\u0631", "\u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u0631\u0626\u064a\u0633\u064a"],
        rows: [
          {
            'التطبيق': '[GPUStack](/ar/power-local-llm/gpustack-review)',
            'المنصات': 'Linux، Windows، Mac',
            'الرخصة / السعر': 'Apache-2.0 / مجاني',
            'الفرق الرئيسي': 'مدير عناقيد GPU بواجهة ويب',
          },
          {
            'التطبيق': '[KServe](/ar/power-local-llm/kserve-review)',
            'المنصات': 'Linux (Kubernetes)',
            'الرخصة / السعر': 'Apache-2.0 / مجاني',
            'الفرق الرئيسي': 'منصة أوسع لخدمة النماذج',
          },
          {
            'التطبيق': '[exo](/ar/power-local-llm/exo-review)',
            'المنصات': 'Mac، Linux',
            'الرخصة / السعر': 'Apache-2.0 / مجاني',
            'الفرق الرئيسي': 'يجمع أجهزتك لتشغيل نموذج واحد',
          },
          {
            'التطبيق': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'المنصات': 'Mac، Windows، Linux',
            'الرخصة / السعر': 'MIT / freemium',
            'الفرق الرئيسي': 'وكيل لواجهات كثيرة ويمكن استخدامه خلفية للموجّه',
          },
        ],
        note: 'تحقّق من الرخصة والمنصات لدى كل مشروع؛ لم يُختبر أي منها مقابل LLMKube. وللمشروع [صفحة مقارنة](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md) خاصة به.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى GPU لتشغيل LLMKube؟',
            a: 'لا. يشمل التوثيق النماذج العاملة على CPU فقط، وتضيف الخيار `--gpu` لتشغيل نموذج على GPU.',
          },
          {
            q: 'هل يمكن أن يكون جهاز Mac جزءًا من العنقود؟',
            a: 'نعم، عبر Metal Agent الذي يعمل على Mac ويقدّم النماذج باستخدام Metal. أما عنقود Kubernetes فتديره بشكل منفصل.',
          },
          {
            q: 'هل هو جاهز للإنتاج؟',
            a: 'لم يبلغ المشروع الإصدار 1.0، ويذكر ملف README أن الاختبارات الآلية لطلبات الدمج لا تشغّل نموذجًا حقيقيًا ولا GPU. اختبره على عتادك أولًا.',
          },
          {
            q: 'هل يحذف إلغاء التثبيت النماذج المنزّلة؟',
            a: 'ليس افتراضيًا. يبقى طلب تخزين ذاكرة النماذج في مساحة الأسماء حتى تحذفه.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب LLMKube الفرق التي تدير Kubernetes بالفعل وتريد إدارة أجهزة NVIDIA وAMD وApple Silicon بالموارد نفسها. لم يبلغ الإصدار 1.0 ويتغير كثيرًا، وضبط الوصول إلى الموجّه الافتراضي مسؤوليتك. وإن أردت نموذجًا على حاسوب واحد فأداة سطح مكتب أيسر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع LLMKube](https://github.com/defilantech/LLMKube) و[ملف README للإصدار v0.11.4](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)، 25 ديسمبر 2026.',
          '[الإصدار v0.11.4](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4)، 22 ديسمبر 2026.',
          '[سياسة الأمان](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md).',
          '[مرجع الموارد المخصصة](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md) و[توثيق الموجّه](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md).',
          '[دليل البدء](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md) و[دليل البيئة المعزولة](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md).',
          '[llmkube.com](https://llmkube.com) و[صفحة التعريف](https://llmkube.com/about) و[سياسة الخصوصية](https://llmkube.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[مراجعة GPUStack](/ar/power-local-llm/gpustack-review) — مدير عناقيد GPU.',
          '[مراجعة KServe](/ar/power-local-llm/kserve-review) — خدمة النماذج على Kubernetes.',
          '[مراجعة exo](/ar/power-local-llm/exo-review) — تجميع عدة أجهزة.',
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — وكيل واحد لنماذج كثيرة.',
          '[دليل برمجيات النماذج المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'LLMKube: 로컬 LLM용 Kubernetes 오퍼레이터',
    seoTitle: 'LLMKube: 로컬 LLM용 Kubernetes 오퍼레이터',
    intro: 'LLMKube는 LLM 추론을 직접 운영하기 위한 오픈소스 Kubernetes 오퍼레이터로, 미국 워싱턴주의 Defilan Technologies LLC가 개발합니다. NVIDIA, AMD, Apple Silicon 하드웨어에서 모델을 실행하며 외부 제공업체로 요청을 보낼 수도 있습니다. 이 글은 [저장소](https://github.com/defilantech/LLMKube), 0.11.4 버전 문서, [llmkube.com](https://llmkube.com)을 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'LLMKube는 내 하드웨어에서 언어 모델을 OpenAI 호환 API로 제공하는 오픈소스 Kubernetes 오퍼레이터입니다. 설치, 모델 캐시, 라이선스를 다룹니다.',
    twitterDescription: 'LLMKube는 내 하드웨어에서 언어 모델을 OpenAI 호환 API로 제공하는 오픈소스 Kubernetes 오퍼레이터입니다. 설치, 모델 캐시, 라이선스를 다룹니다.',
    audience: 'LLMKube의 요구 사항과 보호 범위를 알고 싶은 플랫폼·운영 팀과 Kubernetes 클러스터를 가진 홈랩 사용자를 위한 글입니다.',
    readTime: '6분 분량',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LLMKube 리뷰',
    targetKeywords: [
      'llmkube',
      'llmkube 리뷰',
      'kubernetes llm 오퍼레이터',
      'llm 셀프 호스팅 kubernetes',
      'llmkube modelrouter',
      '로컬 AI kubernetes',
    ],
    current_models_mentioned: ["phi-4-mini"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA", "AMD"],
    leadAnswerBlock: '**LLMKube는 자체 하드웨어의 언어 모델을 OpenAI 호환 API로 제공하는 오픈소스 Kubernetes 오퍼레이터입니다.** **접근 제어부터 확인하세요. [보안 정책](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)에 따르면 라우터 프록시는 호출자를 인증하지 않으므로 앞단에 직접 인증을 두어야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'LLMKube는 민감한 요청을 로컬 하드웨어에 남기나요?',
        answer: '요청에 표시가 있을 때만 그렇습니다. [레퍼런스](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)에 따르면 분류는 요청 헤더에서 읽으며 본문은 읽지 않으므로, 표시 없는 요청은 PII 규칙에 해당하지 않습니다.',
        bullets: [
          'fail-closed PII 규칙은 로컬 백엔드로만 보낼 수 있습니다.',
          '기본 경로는 fail-closed가 아닙니다.',
          '내용 기반 탐지는 계획 단계이며 출시되지 않았습니다.',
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
        label: 'LLMKube를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'LLMKube란?',
        anchor: 'what-is-llmkube',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '라우터 접근과 데이터 규칙',
        anchor: 'router-access',
      },
      {
        label: '실행에 필요한 것',
        anchor: 'requirements',
      },
      {
        label: '프로젝트 문서에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'LLMKube는 자체 하드웨어에서 언어 모델을 실행하고 OpenAI 호환 API로 제공하는 Apache-2.0 라이선스의 Kubernetes 오퍼레이터입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Kubernetes 클러스터를 운영하는 팀이 설정 파일로 로컬 AI 모델을 실행하고 확장하며 요청을 분배하는 소프트웨어입니다.',
          },
        ],
        items: [
          '0.11.4 버전이 2026년 12월 22일에 출시되어 방치 프로젝트 경고는 해당하지 않습니다.',
          '라이선스는 Apache-2.0이며 웹사이트에서 유료 요금제는 찾지 못했습니다.',
          '모든 커스텀 리소스가 아직 v1alpha1이라 마이너 릴리스 사이에 필드가 바뀔 수 있습니다.',
          '기존 Kubernetes 클러스터가 필요하며 데스크톱 앱이 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 LLMKube를 설치하거나 실행하지 않았습니다. 동작에 관한 설명은 프로젝트 문서에 근거합니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LLMKube를 설치하기 전에',
        content: '**LLMKube는 이미 운영 중인 Kubernetes 클러스터에 터미널로 추가하는 구성 요소입니다.**',
        items: [
          '잠깐 봐서는 알 수 없는 점: 라우터 프록시는 누가 보냈는지 확인하지 않고 요청을 받습니다.',
          '알려진 한계: API가 1.0 이전이며 호환되지 않는 변경은 변경 이력에 기록됩니다.',
          '주의: PII·PHI 규칙은 애플리케이션이 모든 요청에 올바르게 표시한다는 전제에 의존합니다.',
          '대안: [GPUStack](/ko/power-local-llm/gpustack-review), [KServe](/ko/power-local-llm/kserve-review), [exo](/ko/power-local-llm/exo-review), [LiteLLM](/ko/power-local-llm/litellm-review).',
          '이 페이지의 추가 정보: 인증 공백, 헤더 규칙, 남는 모델 캐시, 버전 요건을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-llmkube',
        title: 'LLMKube란?',
        content: [
          '**LLMKube는 모델 배포를 `Model`과 `InferenceService`라는 두 Kubernetes 리소스로 처리합니다.** [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)에 따르면 오퍼레이터가 모델을 내려받아 캐시하고, GPU나 CPU에 배치하며, 상태를 점검하고 API를 노출합니다.',
          '세 번째 리소스인 `ModelRouter`는 로컬 모델과 외부 제공업체 앞에 하나의 접점을 둡니다. 프로젝트 스스로도 [노트북 한 대에 모델 하나라면 Ollama가 더 간단하다](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)고 밝힙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Helm으로 오퍼레이터를 설치한 뒤 명령줄 도구로 모델을 배포합니다.** [시작 가이드](https://llmkube.com/docs/getting-started)는 kind, Minikube, Docker Desktop, GPU 클러스터, Apple Silicon을 다룹니다.',
        ],
        columns: ["\ub2e8\uacc4", "\uba85\ub839 \ub610\ub294 \ub9c1\ud06c"],
        rows: [
          {
            '단계': '명령줄 도구(macOS)',
            '명령 또는 링크': '`brew install defilantech/tap/llmkube`',
          },
          {
            '단계': 'Helm 저장소',
            '명령 또는 링크': '`helm repo add llmkube https://defilantech.github.io/LLMKube`',
          },
          {
            '단계': '오퍼레이터',
            '명령 또는 링크': '`helm install llmkube llmkube/llmkube -n llmkube-system --create-namespace`',
          },
          {
            '단계': '첫 모델',
            '명령 또는 링크': '`llmkube deploy phi-4-mini`',
          },
          {
            '단계': '웹사이트',
            '명령 또는 링크': '[llmkube.com](https://llmkube.com)',
          },
          {
            '단계': '개인정보 처리방침',
            '명령 또는 링크': '[llmkube.com/privacy](https://llmkube.com/privacy)',
          },
          {
            '단계': '소스 코드',
            '명령 또는 링크': '[github.com/defilantech/LLMKube](https://github.com/defilantech/LLMKube)',
          },
        ],
        note: '검토한 버전: 0.11.4([릴리스 페이지](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 2026년 12월 22일). 명령줄 도구는 macOS, Linux, Windows용이 제공됩니다. 설치에는 터미널과 개발 환경이 필요합니다.',
      },
      routerAccess: {
        id: 'router-access',
        title: '라우터 접근과 데이터 규칙',
        content: [
          '**라우터는 요청을 어디로 보낼지 정할 뿐, 누가 보낼 수 있는지는 정하지 않습니다.** 기본값은 자체 프록시이며, [보안 정책](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md)은 이 프록시가 호출자를 인증하지 않는다고 밝힙니다.',
        ],
        items: [
          'PII·PHI 규칙은 요청 헤더(기본값 `x-llmkube-classification`)의 표시를 확인합니다. [레퍼런스](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)는 구현된 방식이 header-only뿐이라고 하며, [내용 탐지](https://github.com/defilantech/LLMKube/issues/441)는 미해결 과제입니다.',
          'PII나 PHI에 해당하는 규칙은 fail-closed이고 로컬 백엔드만 써야 하며, 로컬이 응답하지 못하면 클라우드로 넘기지 않고 오류를 반환합니다.',
          '규칙은 순서대로 적용되고 기본 경로는 fail-closed가 아닙니다. [README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)는 민감 데이터 규칙을 맨 앞에 두고 기본 경로를 로컬로 유지하라고 권합니다.',
          '토큰 인증은 Envoy AI Gateway가 필요한 별도의 Gateway 데이터 플레인에 문서화되어 있습니다. 기본 프록시의 경우 [라우터 문서](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md)는 인증 게이트웨이와 Kubernetes 네트워크 정책을 제안합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 내용은 v0.11.4 문서에 근거하며, 실행 중인 클러스터를 시험한 결과가 아닙니다.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: '실행에 필요한 것',
        content: [
          '**기본 요건은 [시작 가이드](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md)에 있으며, 일부 기능은 더 새로운 Kubernetes 버전이 필요합니다.**',
        ],
        columns: ["\uad6c\uc131 \uc694\uc18c", "\uc694\uad6c \uc0ac\ud56d"],
        rows: [
          {
            '구성 요소': '클러스터',
            '요구 사항': 'Kubernetes 1.27 이상',
          },
          {
            '구성 요소': '도구',
            '요구 사항': 'kubectl 및 Helm 3',
          },
          {
            '구성 요소': '모델 캐시',
            '요구 사항': '볼륨 클레임, 기본 100Gi',
          },
          {
            '구성 요소': '다중 노드 메모리 보호',
            '요구 사항': 'Kubernetes 1.29 이상',
          },
          {
            '구성 요소': '장치 동적 할당',
            '요구 사항': 'Kubernetes 1.34 이상',
          },
          {
            '구성 요소': 'oci:// 모델 소스',
            '요구 사항': 'Kubernetes 1.36 이상',
          },
        ],
        note: '[README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md)에 따르면 모델 캐시 볼륨 클레임은 모델을 삭제하거나 차트를 제거해도 남습니다. 디스크 공간을 돌려받으려면 직접 삭제하세요.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트 문서에 나온 기능',
        content: ["**\uc544\ub798 \uae30\ub2a5\uc740 README\uc5d0 \uc124\uba85\ub41c \ub0b4\uc6a9\uc774\uba70, \uc9c1\uc811 \uc2dc\ud5d8\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4.**"],
        items: [
          '**여러 런타임.** llama.cpp, vLLM, SGLang 등이 클러스터에서 실행됩니다.',
          '**Apple Silicon.** Metal Agent가 엔진을 macOS 네이티브 프로세스로 실행하고 클러스터에 등록합니다.',
          '**모델 소스.** 웹, Hugging Face, S3 호환 스토리지, 볼륨, 허용한 로컬 경로.',
          '**다중 GPU와 다중 노드.** GPU 간 레이어 분할, vLLM 또는 dluth를 이용한 다중 노드 서빙.',
          '**모니터링.** Prometheus 지표와 Grafana 대시보드. 기본값은 꺼짐이며 Prometheus와 Grafana는 직접 준비해야 합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**자체 InferenceService가 제공하는 모델은 내 노드에서 실행됩니다.** Anthropic, OpenAI, Bedrock 등을 백엔드로 선언하면 `ModelRouter`가 그쪽으로도 요청을 보냅니다.',
          '인터넷이 없는 환경을 위해 [에어갭 가이드](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md)는 컨테이너 이미지와 모델 파일을 한 번 옮기는 방법을 설명합니다. 이전 버전(0.9.14) 기준이므로 이미지 버전을 확인한 뒤 따르세요.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자체 클러스터에서 모델을 실행하는 것만으로 건강 정보나 개인정보 보호 규정을 충족하는 것은 아닙니다. 이 글은 법률 자문이 아닙니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ["\uc571", "\ud50c\ub7ab\ud3fc", "\ub77c\uc774\uc120\uc2a4 / \uac00\uaca9", "\ud575\uc2ec \ucc28\uc774"],
        rows: [
          {
            '앱': '[GPUStack](/ko/power-local-llm/gpustack-review)',
            '플랫폼': 'Linux, Windows, Mac',
            '라이선스 / 가격': 'Apache-2.0 / 무료',
            '핵심 차이': '웹 화면을 갖춘 GPU 클러스터 관리자',
          },
          {
            '앱': '[KServe](/ko/power-local-llm/kserve-review)',
            '플랫폼': 'Linux(Kubernetes)',
            '라이선스 / 가격': 'Apache-2.0 / 무료',
            '핵심 차이': '더 폭넓은 모델 서빙 플랫폼',
          },
          {
            '앱': '[exo](/ko/power-local-llm/exo-review)',
            '플랫폼': 'Mac, Linux',
            '라이선스 / 가격': 'Apache-2.0 / 무료',
            '핵심 차이': '내 기기를 묶어 모델 하나를 실행',
          },
          {
            '앱': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스 / 가격': 'MIT / 부분 유료',
            '핵심 차이': '여러 API의 프록시, 라우터 백엔드로 사용 가능',
          },
        ],
        note: '라이선스와 플랫폼은 각 프로젝트에서 확인하세요. LLMKube와 비교 시험하지 않았습니다. 프로젝트의 [비교 페이지](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/comparison.md)도 있습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LLMKube에 GPU가 필요한가요?',
            a: '아니요. CPU만으로 실행하는 방법이 문서에 있습니다. GPU를 쓰려면 `--gpu` 옵션을 추가합니다.',
          },
          {
            q: 'Mac도 클러스터에 넣을 수 있나요?',
            a: '네. Mac에서 실행되는 Metal Agent가 Metal로 모델을 제공합니다. Kubernetes 클러스터는 별도로 운영해야 합니다.',
          },
          {
            q: '운영 환경에 써도 되나요?',
            a: '1.0 이전 버전이며, README에 따르면 풀 리퀘스트 자동 테스트는 실제 모델이나 GPU를 사용하지 않습니다. 직접 하드웨어에서 검증하세요.',
          },
          {
            q: '제거하면 내려받은 모델도 지워지나요?',
            a: '기본적으로 지워지지 않습니다. 모델 캐시 볼륨 클레임은 삭제할 때까지 네임스페이스에 남습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'LLMKube는 이미 Kubernetes를 운영하며 NVIDIA, AMD, Apple Silicon 장비를 같은 리소스로 관리하려는 팀에 맞습니다. 1.0 이전이라 변화가 잦고, 기본 라우터의 접근 제어는 사용자의 몫입니다. 컴퓨터 한 대에서 모델 하나만 쓴다면 데스크톱 도구가 더 편합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[LLMKube 저장소](https://github.com/defilantech/LLMKube)와 [v0.11.4 README](https://github.com/defilantech/LLMKube/blob/v0.11.4/README.md), 2026년 12월 25일 확인.',
          '[v0.11.4 릴리스](https://github.com/defilantech/LLMKube/releases/tag/v0.11.4), 2026년 12월 22일.',
          '[보안 정책](https://github.com/defilantech/LLMKube/blob/v0.11.4/SECURITY.md).',
          '[커스텀 리소스 레퍼런스](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/reference/crds.md)와 [라우터 문서](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/concepts/model-router.md).',
          '[시작 가이드](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/getting-started/index.md)와 [에어갭 가이드](https://github.com/defilantech/LLMKube/blob/v0.11.4/docs/site/guides/air-gapped.md).',
          '[llmkube.com](https://llmkube.com), [소개 페이지](https://llmkube.com/about), [개인정보 처리방침](https://llmkube.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[GPUStack 리뷰](/ko/power-local-llm/gpustack-review) — GPU 클러스터 관리자.',
          '[KServe 리뷰](/ko/power-local-llm/kserve-review) — Kubernetes 모델 서빙.',
          '[exo 리뷰](/ko/power-local-llm/exo-review) — 여러 기기 묶기.',
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 여러 모델을 위한 프록시.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
