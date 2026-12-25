// Power Local LLM — FeatureAppPost review: LMCache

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
    title: 'LMCache Sends Usage Data by Default: How to Turn It Off',
    seoTitle: 'LMCache Sends Usage Data by Default: How to Turn It Off',
    intro: 'LMCache is an Apache-2.0 layer that manages the KV cache of LLM inference engines such as vLLM and SGLang. This review is based on the [project website](https://lmcache.ai), its documentation, repository and releases, read on 25 December 2026; PromptQuorum has not installed or tested LMCache.',
    metaDescription: 'LMCache reuses KV cache across vLLM and SGLang requests, but usage statistics are on by default. Opt-out, hardware needs, security fixes, rivals.',
    twitterDescription: 'LMCache review: what it sends by default, how to stop it and what hardware it needs.',
    audience: 'Engineers who serve local AI models and want to know what LMCache sends, needs and exposes before adding it.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache Review',
    targetKeywords: [
      'LMCache review',
      'LMCache telemetry',
      'LMCache opt out',
      'LMCache vLLM',
      'LMCache requirements',
      'KV cache offloading',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    originalSource: 'https://lmcache.ai',
    nugget: {
      angle: 'sends usage data by default',
      fact: 'Anonymous usage data collection is enabled by default; LMCACHE_TRACK_USAGE=false or DO_NOT_TRACK=1 disables it.',
      sourceUrl: 'https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**LMCache is a cache service for serving engines, not a chat app.** **It collects anonymous usage data unless you switch that off before starting it.**',
    quickAnswerTop: {
      en: {
        question: 'Does LMCache send data to anyone?',
        answer: 'Yes, by default. The [usage stats page](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) says anonymous usage data is collected; setting LMCACHE_TRACK_USAGE=false or DO_NOT_TRACK=1 turns it off.',
        bullets: [
          'The documented default endpoint is an HTTP address on stats.lmcache.ai.',
          'Installation expects Linux, with NVIDIA with CUDA as the main path.',
          'Without an API key, server authentication is off.',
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
        label: 'Before You Install LMCache',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is LMCache?',
        anchor: 'what-is-lmcache',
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
            text: 'LMCache stores and reuses the key-value cache of LLM engines across GPU memory, CPU memory, disk and remote storage.',
          },
          {
            type: 'plain-terms',
            text: 'When many requests share the same long beginning, the engine does not have to compute it again.',
          },
        ],
        items: [
          'Current version: 0.5.9, released 2 December 2026; last substantive change seen 23 December 2026.',
          'Licence: Apache 2.0.',
          'Works with vLLM and SGLang as a separate server process.',
          'Development is supported in part by Tensormesh, according to the README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own documentation and repository; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install LMCache',
        content: '**Check these points before you choose it.**',
        items: [
          'Telemetry: on by default; set `LMCACHE_TRACK_USAGE=false` or `DO_NOT_TRACK=1` ([details](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)).',
          'Hardware: the [installation page](https://docs.lmcache.ai/getting_started/installation.html) lists Linux, Python 3.10 to 3.14, an NVIDIA GPU and CUDA 12.1 or newer; separate builds exist for AMD ROCm, Intel XPU and others.',
          'Access: the [server options](https://docs.lmcache.ai/mp/configuration.html) say authentication is disabled when no API key is set.',
          'Updates: several [security advisories](https://github.com/LMCache/LMCache/security/advisories), some critical, were published between 13 October and 21 December 2026; each is listed as fixed in 0.5.8 or earlier.',
          'What this page adds: the telemetry switch, the hardware floor and the fixed versions in one place.',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: 'What Is LMCache?',
        content: [
          '**LMCache describes itself as a KV cache management layer for LLM inference.** It runs beside the engine as its own process, so the cache is not lost if the engine crashes, according to the README.',
          'The project says it is vendor-neutral and can move cache between serving engines and storage back ends.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install it with pip into a Linux environment that has a supported accelerator.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[lmcache.ai](https://lmcache.ai)',
          },
          {
            Item: 'Source',
            Details: '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            Item: 'Install',
            Details: '`pip install lmcache`',
          },
          {
            Item: 'Guide',
            Details: '[Installation](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            Item: 'Price',
            Details: 'Free; Apache 2.0',
          },
          {
            Item: 'Usage data',
            Details: '[What is collected](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: 'This needs a terminal and a serving engine; there is no desktop installer. No privacy policy page was found on the website.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project’s own sources; none of it was tested.**',
        ],
        items: [
          'Tiered cache offloading to CPU memory, local storage and remote back ends.',
          'Storage back ends including Redis or Valkey, Mooncake, S3-compatible storage and GDS.',
          'Cache transfer between prefill and decode workers.',
          'Metrics for cache hits, lifecycle and request-level performance.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**Prompts are processed by your own engine and server; the usage statistics are a separate channel.** According to the [usage stats page](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html), they contain environment, hardware and configuration details and token counters, and the server derives network and country from the sender’s IP address without storing the address.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** teams running vLLM or SGLang with long, repeated prompts.',
          '**Good fit:** setups where several engine instances should share a cache.',
          '**Poor fit:** a Mac or a single casual chat user.',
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
            App: '[llm-d](/power-local-llm/llm-d-review)',
            'Where it differs': 'A Kubernetes serving stack that routes and operates model servers.',
          },
          {
            App: '[NVIDIA Dynamo](/power-local-llm/dynamo-review)',
            'Where it differs': 'NVIDIA’s framework for distributed serving.',
          },
          {
            App: '[vLLM](/power-local-llm/vllm-explained)',
            'Where it differs': 'A serving engine; LMCache sits beside it.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against LMCache.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is LMCache an inference engine?',
            a: 'No. It needs an engine such as vLLM or SGLang to run the model.',
          },
          {
            q: 'Which version should I install?',
            a: 'Use 0.5.9 or newer, which is later than every fix listed in the advisories seen.',
          },
          {
            q: 'Does turning off statistics create files?',
            a: 'The documentation says no state files, such as a machine ID, are created when tracking is disabled.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LMCache suits operators who already serve models and pay for recomputing the same prompt parts. Set the telemetry variable, keep the version current and do not expose the service without a key.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[lmcache.ai](https://lmcache.ai) — project website, read 25 December 2026.',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — README and licence.',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — requirements and builds.',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — what is collected and how to opt out.',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — server options and authentication.',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — released 2 December 2026.',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — published advisories.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[llm-d](/power-local-llm/llm-d-review) — A Kubernetes serving stack that routes and operates model servers.',
          '[NVIDIA Dynamo](/power-local-llm/dynamo-review) — NVIDIA’s framework for distributed serving.',
          '[vLLM](/power-local-llm/vllm-explained) — A serving engine; LMCache sits beside it.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'LMCache Sends Usage Data by Default: How to Turn It Off',
      description: 'LMCache reuses KV cache across vLLM and SGLang requests, but usage statistics are on by default. Opt-out, hardware needs, security fixes, rivals.',
      url: 'https://www.promptquorum.com/power-local-llm/lmcache-review',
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
        audienceType: 'Engineers serving local AI models with vLLM or SGLang on their own GPUs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'LMCache',
        },
        {
          '@type': 'Thing',
          name: 'vLLM',
        },
        {
          '@type': 'Thing',
          name: 'KV cache',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/lmcache-review',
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
          name: 'LMCache Review',
          item: 'https://www.promptquorum.com/power-local-llm/lmcache-review',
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
    title: 'LMCache sendet Nutzungsdaten: So schalten Sie das ab',
    seoTitle: 'LMCache sendet Nutzungsdaten: So schalten Sie das ab',
    intro: 'LMCache ist eine Schicht unter Apache 2.0, die den KV-Cache von LLM-Inferenz-Engines wie vLLM und SGLang verwaltet. Dieses Review stützt sich auf die [Projektwebsite](https://lmcache.ai), Dokumentation, Repository und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat LMCache weder installiert noch getestet.',
    metaDescription: 'LMCache nutzt den KV-Cache in vLLM und SGLang wieder, sendet aber standardmäßig Nutzungsstatistiken. Abschalten, Hardware, Updates und Alternativen.',
    twitterDescription: 'LMCache-Review: was standardmäßig gesendet wird, wie man es stoppt und welche Hardware nötig ist.',
    audience: 'Entwickler, die lokale KI-Modelle bereitstellen und vorab wissen wollen, was LMCache sendet, braucht und freigibt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache Review',
    targetKeywords: [
      'LMCache Review',
      'LMCache Telemetrie',
      'LMCache abschalten',
      'LMCache vLLM',
      'LMCache Anforderungen',
      'KV Cache Offloading',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**LMCache ist ein Cache-Dienst für Serving-Engines, keine Chat-App.** **Er erfasst anonyme Nutzungsdaten, wenn Sie das nicht vor dem Start abschalten.**',
    quickAnswerTop: {
      de: {
        question: 'Sendet LMCache Daten nach außen?',
        answer: 'Ja, standardmäßig. Laut [Seite zu Nutzungsstatistiken](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) werden anonyme Daten erfasst; LMCACHE_TRACK_USAGE=false oder DO_NOT_TRACK=1 schaltet das ab.',
        bullets: [
          'Der dokumentierte Standard-Endpunkt ist eine HTTP-Adresse auf stats.lmcache.ai.',
          'Die Installation setzt Linux voraus, Hauptweg ist NVIDIA mit CUDA.',
          'Ohne API-Schlüssel ist die Server-Authentifizierung aus.',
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
        label: 'Was ist LMCache?',
        anchor: 'what-is-lmcache',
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
            text: 'LMCache speichert den Key-Value-Cache von LLM-Engines in GPU-Speicher, RAM, auf Platte und in Remote-Speichern und verwendet ihn wieder.',
          },
          {
            type: 'plain-terms',
            text: 'Beginnen viele Anfragen mit demselben langen Text, muss die Engine ihn nicht erneut berechnen.',
          },
        ],
        items: [
          'Aktuelle Version: 0.5.9 vom 2. Dezember 2026; letzte inhaltliche Änderung am 23. Dezember 2026 gesehen.',
          'Lizenz: Apache 2.0.',
          'Arbeitet mit vLLM und SGLang als eigener Serverprozess.',
          'Laut README wird die Entwicklung teilweise von Tensormesh unterstützt.',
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
        title: 'Vor der Installation',
        content: '**Prüfen Sie diese Punkte vor der Wahl.**',
        items: [
          'Telemetrie: standardmäßig an; setzen Sie `LMCACHE_TRACK_USAGE=false` oder `DO_NOT_TRACK=1` ([Details](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)).',
          'Hardware: Die [Installationsseite](https://docs.lmcache.ai/getting_started/installation.html) nennt Linux, Python 3.10 bis 3.14, eine NVIDIA-GPU und CUDA 12.1 oder neuer; für AMD ROCm, Intel XPU und weitere gibt es eigene Builds.',
          'Zugriff: Laut [Server-Optionen](https://docs.lmcache.ai/mp/configuration.html) ist die Authentifizierung aus, wenn kein API-Schlüssel gesetzt ist.',
          'Updates: Zwischen dem 13. Oktober und 21. Dezember 2026 erschienen mehrere [Sicherheitshinweise](https://github.com/LMCache/LMCache/security/advisories), teils kritisch; alle sind als in 0.5.8 oder früher behoben geführt.',
          'Was diese Seite ergänzt: Telemetrie-Schalter, Hardware-Untergrenze und behobene Versionen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: 'Was ist LMCache?',
        content: [
          '**LMCache beschreibt sich als Verwaltungsschicht für den KV-Cache der LLM-Inferenz.** Es läuft als eigener Prozess neben der Engine; laut README geht der Cache bei einem Engine-Absturz nicht verloren.',
          'Das Projekt nennt sich herstellerneutral und will den Cache zwischen Serving-Engines und Speichern nutzbar machen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Installieren Sie es per pip in einer Linux-Umgebung mit unterstütztem Beschleuniger.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[lmcache.ai](https://lmcache.ai)',
          },
          {
            Punkt: 'Quelle',
            Angaben: '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            Punkt: 'Installation',
            Angaben: '`pip install lmcache`',
          },
          {
            Punkt: 'Anleitung',
            Angaben: '[Installation](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; Apache 2.0',
          },
          {
            Punkt: 'Nutzungsdaten',
            Angaben: '[Was erfasst wird](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: 'Nötig sind ein Terminal und eine Serving-Engine; einen Desktop-Installer gibt es nicht. Eine Datenschutzerklärung fand sich auf der Website nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus den Quellen des Projekts; nichts davon wurde getestet.**',
        ],
        items: [
          'Gestuftes Auslagern des Cache in CPU-Speicher, lokalen und entfernten Speicher.',
          'Speicher-Backends wie Redis oder Valkey, Mooncake, S3-kompatible Speicher und GDS.',
          'Cache-Übertragung zwischen Prefill- und Decode-Workern.',
          'Metriken zu Cache-Treffern, Lebenszyklus und Leistung je Anfrage.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Prompts verarbeiten Ihre eigene Engine und Ihr Server; die Nutzungsstatistik ist ein eigener Kanal.** Laut [Dokumentation](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) enthält sie Umgebungs-, Hardware- und Konfigurationsdaten sowie Token-Zähler; der Server leitet aus der IP-Adresse Netz und Land ab und speichert die Adresse nicht.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Teams mit vLLM oder SGLang und langen, wiederkehrenden Prompts.',
          '**Passt gut:** wenn mehrere Engine-Instanzen einen Cache teilen sollen.',
          '**Passt schlecht:** für einen Mac oder gelegentliches Chatten.',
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
            App: '[llm-d](/de/power-local-llm/llm-d-review)',
            Unterschied: 'Ein Kubernetes-Stack, der Modellserver routet und betreibt.',
          },
          {
            App: '[NVIDIA Dynamo](/de/power-local-llm/dynamo-review)',
            Unterschied: 'NVIDIAs Framework für verteiltes Serving.',
          },
          {
            App: '[vLLM](/de/power-local-llm/vllm-explained)',
            Unterschied: 'Eine Serving-Engine; LMCache läuft daneben.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen LMCache getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist LMCache eine Inferenz-Engine?',
            a: 'Nein. Zum Ausführen des Modells ist eine Engine wie vLLM oder SGLang nötig.',
          },
          {
            q: 'Welche Version sollte ich installieren?',
            a: '0.5.9 oder neuer; sie liegt nach jeder in den Hinweisen genannten Korrektur.',
          },
          {
            q: 'Entstehen nach dem Abschalten noch Dateien?',
            a: 'Laut Dokumentation werden dann keine Statusdateien wie eine Maschinen-ID angelegt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LMCache lohnt sich für Betreiber, die Modelle bereits bereitstellen und dieselben Prompt-Teile immer wieder berechnen. Setzen Sie die Telemetrie-Variable, halten Sie die Version aktuell und öffnen Sie den Dienst nicht ohne Schlüssel.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[lmcache.ai](https://lmcache.ai) — Projektwebsite, gelesen am 25. Dezember 2026.',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — README und Lizenz.',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — Anforderungen und Builds.',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — erfasste Daten und Abschalten.',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — Server-Optionen und Authentifizierung.',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — veröffentlicht am 2. Dezember 2026.',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — veröffentlichte Hinweise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[llm-d](/de/power-local-llm/llm-d-review) — Ein Kubernetes-Stack, der Modellserver routet und betreibt.',
          '[NVIDIA Dynamo](/de/power-local-llm/dynamo-review) — NVIDIAs Framework für verteiltes Serving.',
          '[vLLM](/de/power-local-llm/vllm-explained) — Eine Serving-Engine; LMCache läuft daneben.',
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
    theme: 'Overview & Reference',
    title: 'LMCache envoie des données d’usage : comment l’arrêter',
    seoTitle: 'LMCache envoie des données d’usage : comment l’arrêter',
    intro: 'LMCache est une couche sous Apache 2.0 qui gère le cache KV des moteurs d’inférence LLM comme vLLM et SGLang. Cet avis repose sur le [site du projet](https://lmcache.ai), sa documentation, son dépôt et ses versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LMCache.',
    metaDescription: 'LMCache réutilise le cache KV sous vLLM et SGLang, mais les statistiques d’usage sont actives par défaut. Désactivation, matériel et alternatives.',
    twitterDescription: 'Avis LMCache : ce qui est envoyé par défaut, comment l’arrêter et quel matériel prévoir.',
    audience: 'Ingénieurs qui servent des modèles d’IA locale et veulent savoir ce que LMCache envoie, exige et expose.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache Avis',
    targetKeywords: [
      'avis LMCache',
      'LMCache télémétrie',
      'LMCache désactiver',
      'LMCache vLLM',
      'LMCache configuration requise',
      'cache KV',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**LMCache est un service de cache pour moteurs de service, pas une application de chat.** **Il collecte des données d’usage anonymes sauf si vous coupez cette option avant le démarrage.**',
    quickAnswerTop: {
      fr: {
        question: 'LMCache envoie-t-il des données ?',
        answer: 'Oui, par défaut. La [page sur les statistiques](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) indique une collecte anonyme ; LMCACHE_TRACK_USAGE=false ou DO_NOT_TRACK=1 la désactive.',
        bullets: [
          'Le point de collecte par défaut documenté est une adresse HTTP sur stats.lmcache.ai.',
          'L’installation suppose Linux, avec NVIDIA et CUDA comme voie principale.',
          'Sans clé API, l’authentification du serveur est désactivée.',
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
        label: 'Qu’est-ce que LMCache ?',
        anchor: 'what-is-lmcache',
      },
      {
        label: 'Obtenir et installer',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui pas',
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
            text: 'LMCache stocke et réutilise le cache clé-valeur des moteurs LLM entre mémoire GPU, mémoire CPU, disque et stockage distant.',
          },
          {
            type: 'plain-terms',
            text: 'Quand de nombreuses requêtes commencent par le même long texte, le moteur n’a pas à le recalculer.',
          },
        ],
        items: [
          'Version actuelle : 0.5.9, publiée le 2 décembre 2026 ; dernier changement de fond vu le 23 décembre 2026.',
          'Licence : Apache 2.0.',
          'Fonctionne avec vLLM et SGLang comme processus serveur distinct.',
          'Selon le README, le développement est soutenu en partie par Tensormesh.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur la documentation et le dépôt du projet ; aucun test pratique par PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        content: '**Vérifiez ces points avant de choisir.**',
        items: [
          'Télémétrie : active par défaut ; définissez `LMCACHE_TRACK_USAGE=false` ou `DO_NOT_TRACK=1` ([détails](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)).',
          'Matériel : la [page d’installation](https://docs.lmcache.ai/getting_started/installation.html) cite Linux, Python 3.10 à 3.14, un GPU NVIDIA et CUDA 12.1 ou plus ; des builds séparés existent pour AMD ROCm, Intel XPU et d’autres.',
          'Accès : selon les [options du serveur](https://docs.lmcache.ai/mp/configuration.html), l’authentification est désactivée sans clé API.',
          'Mises à jour : plusieurs [avis de sécurité](https://github.com/LMCache/LMCache/security/advisories), dont des critiques, ont été publiés du 13 octobre au 21 décembre 2026 ; tous sont indiqués comme corrigés en 0.5.8 ou avant.',
          'Ce que cette page ajoute : le réglage de télémétrie, le minimum matériel et les versions corrigées au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: 'Qu’est-ce que LMCache ?',
        content: [
          '**LMCache se décrit comme une couche de gestion du cache KV pour l’inférence LLM.** Il tourne à côté du moteur dans son propre processus ; selon le README, le cache survit à un plantage du moteur.',
          'Le projet se dit indépendant des fournisseurs et vise à partager le cache entre moteurs et stockages.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir et installer',
        content: [
          '**Installez-le avec pip dans un environnement Linux doté d’un accélérateur pris en charge.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[lmcache.ai](https://lmcache.ai)',
          },
          {
            'Élément': 'Source',
            'Détails': '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            'Élément': 'Installation',
            'Détails': '`pip install lmcache`',
          },
          {
            'Élément': 'Guide',
            'Détails': '[Installation](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Gratuit ; Apache 2.0',
          },
          {
            'Élément': 'Données d’usage',
            'Détails': '[Ce qui est collecté](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: 'Il faut un terminal et un moteur de service ; pas d’installateur de bureau. Aucune politique de confidentialité trouvée sur le site.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les points suivants viennent des sources du projet ; aucun n’a été testé.**',
        ],
        items: [
          'Déchargement du cache par niveaux vers la mémoire CPU, le stockage local et distant.',
          'Stockages pris en charge : Redis ou Valkey, Mooncake, stockage compatible S3 et GDS.',
          'Transfert de cache entre nœuds de préremplissage et de décodage.',
          'Métriques sur les succès de cache, le cycle de vie et les performances par requête.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: '**Vos prompts sont traités par votre moteur et votre serveur ; les statistiques d’usage sont un canal distinct.** Selon la [documentation](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html), elles contiennent l’environnement, le matériel, la configuration et des compteurs de jetons ; le serveur déduit le réseau et le pays de l’adresse IP sans la conserver.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui pas',
        items: [
          '**Bon choix :** équipes sous vLLM ou SGLang avec de longs prompts répétés.',
          '**Bon choix :** plusieurs instances de moteur devant partager un cache.',
          '**Mauvais choix :** un Mac ou un usage de chat occasionnel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Application',
          'Différence',
        ],
        rows: [
          {
            Application: '[llm-d](/fr/power-local-llm/llm-d-review)',
            'Différence': 'Une pile Kubernetes qui route et exploite des serveurs de modèles.',
          },
          {
            Application: '[NVIDIA Dynamo](/fr/power-local-llm/dynamo-review)',
            'Différence': 'Le framework de service distribué de NVIDIA.',
          },
          {
            Application: '[vLLM](/fr/power-local-llm/vllm-explained)',
            'Différence': 'Un moteur de service ; LMCache tourne à côté.',
          },
        ],
        note: 'Fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à LMCache.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LMCache est-il un moteur d’inférence ?',
            a: 'Non. Il faut un moteur comme vLLM ou SGLang pour exécuter le modèle.',
          },
          {
            q: 'Quelle version installer ?',
            a: '0.5.9 ou plus récente, postérieure à chaque correctif cité dans les avis.',
          },
          {
            q: 'La désactivation crée-t-elle des fichiers ?',
            a: 'La documentation indique qu’aucun fichier d’état, comme un identifiant machine, n’est alors créé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LMCache convient aux équipes qui servent déjà des modèles et recalculent sans cesse les mêmes débuts de prompt. Réglez la variable de télémétrie, restez à jour et n’exposez pas le service sans clé.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[lmcache.ai](https://lmcache.ai) — site du projet, lu le 25 décembre 2026.',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — README et licence.',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — prérequis et builds.',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — données collectées et désactivation.',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — options du serveur et authentification.',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — publiée le 2 décembre 2026.',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — avis publiés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[llm-d](/fr/power-local-llm/llm-d-review) — Une pile Kubernetes qui route et exploite des serveurs de modèles.',
          '[NVIDIA Dynamo](/fr/power-local-llm/dynamo-review) — Le framework de service distribué de NVIDIA.',
          '[vLLM](/fr/power-local-llm/vllm-explained) — Un moteur de service ; LMCache tourne à côté.',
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
    theme: 'Overview & Reference',
    title: 'LMCache envía datos de uso por defecto: cómo evitarlo',
    seoTitle: 'LMCache envía datos de uso por defecto: cómo evitarlo',
    intro: 'LMCache es una capa con licencia Apache 2.0 que gestiona la caché KV de motores de inferencia como vLLM y SGLang. Esta reseña se basa en la [web del proyecto](https://lmcache.ai), su documentación, repositorio y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LMCache.',
    metaDescription: 'LMCache reutiliza la caché KV en vLLM y SGLang, pero las estadísticas de uso vienen activadas. Cómo desactivarlas, qué hardware pide y alternativas.',
    twitterDescription: 'Reseña de LMCache: qué envía por defecto, cómo pararlo y qué hardware pide.',
    audience: 'Ingenieros que sirven modelos de IA local y quieren saber qué envía, necesita y expone LMCache.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache Reseña',
    targetKeywords: [
      'reseña LMCache',
      'LMCache telemetría',
      'LMCache desactivar',
      'LMCache vLLM',
      'LMCache requisitos',
      'caché KV',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**LMCache es un servicio de caché para motores de inferencia, no una aplicación de chat.** **Recoge datos de uso anónimos salvo que lo desactives antes de arrancarlo.**',
    quickAnswerTop: {
      es: {
        question: '¿LMCache envía datos a alguien?',
        answer: 'Sí, por defecto. La [página de estadísticas de uso](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) indica que recoge datos anónimos; LMCACHE_TRACK_USAGE=false o DO_NOT_TRACK=1 lo desactiva.',
        bullets: [
          'El destino predeterminado documentado es una dirección HTTP en stats.lmcache.ai.',
          'La instalación exige Linux, con NVIDIA y CUDA como vía principal.',
          'Sin clave API, la autenticación del servidor está desactivada.',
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
        label: '¿Qué es LMCache?',
        anchor: 'what-is-lmcache',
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
            text: 'LMCache guarda y reutiliza la caché clave-valor de los motores LLM entre memoria GPU, memoria CPU, disco y almacenamiento remoto.',
          },
          {
            type: 'plain-terms',
            text: 'Cuando muchas peticiones empiezan con el mismo texto largo, el motor no tiene que calcularlo otra vez.',
          },
        ],
        items: [
          'Versión actual: 0.5.9, publicada el 2 de diciembre de 2026; último cambio sustancial visto el 23 de diciembre de 2026.',
          'Licencia: Apache 2.0.',
          'Funciona con vLLM y SGLang como proceso servidor aparte.',
          'Según el README, Tensormesh apoya en parte el desarrollo.',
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
        title: 'Antes de instalar',
        content: '**Revisa estos puntos antes de elegirlo.**',
        items: [
          'Telemetría: activada por defecto; define `LMCACHE_TRACK_USAGE=false` o `DO_NOT_TRACK=1` ([detalles](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)).',
          'Hardware: la [página de instalación](https://docs.lmcache.ai/getting_started/installation.html) pide Linux, Python 3.10 a 3.14, GPU NVIDIA y CUDA 12.1 o superior; hay compilaciones aparte para AMD ROCm, Intel XPU y otros.',
          'Acceso: según las [opciones del servidor](https://docs.lmcache.ai/mp/configuration.html), sin clave API la autenticación está desactivada.',
          'Actualizaciones: entre el 13 de octubre y el 21 de diciembre de 2026 se publicaron varios [avisos de seguridad](https://github.com/LMCache/LMCache/security/advisories), algunos críticos; todos figuran como corregidos en 0.5.8 o antes.',
          'Lo que añade esta página: el interruptor de telemetría, el hardware mínimo y las versiones corregidas en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: '¿Qué es LMCache?',
        content: [
          '**LMCache se define como una capa de gestión de la caché KV para inferencia LLM.** Se ejecuta junto al motor como proceso propio; según el README, la caché no se pierde si el motor falla.',
          'El proyecto se declara neutral respecto a proveedores y busca compartir caché entre motores y almacenamientos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Instálalo con pip en un entorno Linux con un acelerador compatible.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[lmcache.ai](https://lmcache.ai)',
          },
          {
            Elemento: 'Código',
            Detalles: '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            Elemento: 'Instalación',
            Detalles: '`pip install lmcache`',
          },
          {
            Elemento: 'Guía',
            Detalles: '[Instalación](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis; Apache 2.0',
          },
          {
            Elemento: 'Datos de uso',
            Detalles: '[Qué se recoge](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: 'Hace falta un terminal y un motor de inferencia; no hay instalador de escritorio. No se encontró política de privacidad en la web.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente sale de las fuentes del proyecto; nada de ello se ha probado.**',
        ],
        items: [
          'Descarga de la caché por niveles a memoria CPU y almacenamiento local y remoto.',
          'Almacenes como Redis o Valkey, Mooncake, almacenamiento compatible con S3 y GDS.',
          'Transferencia de caché entre nodos de prefill y decodificación.',
          'Métricas de aciertos de caché, ciclo de vida y rendimiento por petición.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**Tus prompts los procesan tu motor y tu servidor; las estadísticas de uso son un canal aparte.** Según la [documentación](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html), incluyen entorno, hardware, configuración y contadores de tokens; el servidor deduce red y país de la IP sin guardarla.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** equipos con vLLM o SGLang y prompts largos y repetidos.',
          '**Encaja:** varias instancias de motor que deben compartir caché.',
          '**No encaja:** un Mac o un uso ocasional de chat.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Aplicación',
          'En qué se diferencia',
        ],
        rows: [
          {
            'Aplicación': '[llm-d](/es/power-local-llm/llm-d-review)',
            'En qué se diferencia': 'Una pila de Kubernetes que enruta y opera servidores de modelos.',
          },
          {
            'Aplicación': '[NVIDIA Dynamo](/es/power-local-llm/dynamo-review)',
            'En qué se diferencia': 'El framework de inferencia distribuida de NVIDIA.',
          },
          {
            'Aplicación': '[vLLM](/es/power-local-llm/vllm-explained)',
            'En qué se diferencia': 'Un motor de inferencia; LMCache funciona a su lado.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a LMCache.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿LMCache es un motor de inferencia?',
            a: 'No. Necesita un motor como vLLM o SGLang para ejecutar el modelo.',
          },
          {
            q: '¿Qué versión conviene instalar?',
            a: 'La 0.5.9 o posterior, que es más nueva que cada corrección citada en los avisos.',
          },
          {
            q: '¿Desactivar las estadísticas crea archivos?',
            a: 'La documentación dice que entonces no se crean archivos de estado, como un identificador de máquina.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LMCache conviene a quien ya sirve modelos y recalcula una y otra vez las mismas partes del prompt. Define la variable de telemetría, mantén la versión al día y no expongas el servicio sin clave.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[lmcache.ai](https://lmcache.ai) — web del proyecto, leída el 25 de diciembre de 2026.',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — README y licencia.',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — requisitos y compilaciones.',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — datos recogidos y cómo desactivarlo.',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — opciones del servidor y autenticación.',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — publicada el 2 de diciembre de 2026.',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[llm-d](/es/power-local-llm/llm-d-review) — Una pila de Kubernetes que enruta y opera servidores de modelos.',
          '[NVIDIA Dynamo](/es/power-local-llm/dynamo-review) — El framework de inferencia distribuida de NVIDIA.',
          '[vLLM](/es/power-local-llm/vllm-explained) — Un motor de inferencia; LMCache funciona a su lado.',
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
    theme: 'Overview & Reference',
    title: 'LMCache envia dados de uso por padrão: como desligar',
    seoTitle: 'LMCache envia dados de uso por padrão: como desligar',
    intro: 'O LMCache é uma camada sob Apache 2.0 que gerencia o cache KV de motores de inferência como vLLM e SGLang. Esta análise se baseia no [site do projeto](https://lmcache.ai), na documentação, no repositório e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LMCache.',
    metaDescription: 'O LMCache reaproveita o cache KV no vLLM e no SGLang, mas envia estatísticas de uso por padrão. Como desligar, hardware exigido e alternativas.',
    twitterDescription: 'Análise do LMCache: o que envia por padrão, como parar e qual hardware exige.',
    audience: 'Engenheiros que servem modelos de IA local e querem saber o que o LMCache envia, exige e expõe.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache Análise',
    targetKeywords: [
      'análise LMCache',
      'LMCache telemetria',
      'LMCache desativar',
      'LMCache vLLM',
      'LMCache requisitos',
      'cache KV',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**O LMCache é um serviço de cache para motores de inferência, não um app de chat.** **Ele coleta dados anônimos de uso, a menos que você desligue isso antes de iniciá-lo.**',
    quickAnswerTop: {
      pt: {
        question: 'O LMCache envia dados para alguém?',
        answer: 'Sim, por padrão. A [página de estatísticas de uso](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) diz que coleta dados anônimos; LMCACHE_TRACK_USAGE=false ou DO_NOT_TRACK=1 desliga.',
        bullets: [
          'O destino padrão documentado é um endereço HTTP em stats.lmcache.ai.',
          'A instalação exige Linux, com NVIDIA e CUDA como caminho principal.',
          'Sem chave de API, a autenticação do servidor fica desligada.',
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
        label: 'O que é o LMCache?',
        anchor: 'what-is-lmcache',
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
            text: 'O LMCache guarda e reutiliza o cache chave-valor de motores de LLM entre memória da GPU, memória da CPU, disco e armazenamento remoto.',
          },
          {
            type: 'plain-terms',
            text: 'Quando muitas solicitações começam com o mesmo texto longo, o motor não precisa calculá-lo de novo.',
          },
        ],
        items: [
          'Versão atual: 0.5.9, lançada em 2 de dezembro de 2026; última mudança relevante vista em 23 de dezembro de 2026.',
          'Licença: Apache 2.0.',
          'Funciona com vLLM e SGLang como processo servidor separado.',
          'Segundo o README, a Tensormesh apoia parte do desenvolvimento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado na documentação e no repositório do projeto; a PromptQuorum não testou.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**Confira estes pontos antes de escolher.**',
        items: [
          'Telemetria: ligada por padrão; defina `LMCACHE_TRACK_USAGE=false` ou `DO_NOT_TRACK=1` ([detalhes](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)).',
          'Hardware: a [página de instalação](https://docs.lmcache.ai/getting_started/installation.html) pede Linux, Python 3.10 a 3.14, GPU NVIDIA e CUDA 12.1 ou superior; há builds separados para AMD ROCm, Intel XPU e outros.',
          'Acesso: segundo as [opções do servidor](https://docs.lmcache.ai/mp/configuration.html), sem chave de API a autenticação fica desligada.',
          'Atualizações: entre 13 de outubro e 21 de dezembro de 2026 saíram vários [avisos de segurança](https://github.com/LMCache/LMCache/security/advisories), alguns críticos; todos constam como corrigidos na 0.5.8 ou antes.',
          'O que esta página acrescenta: o interruptor de telemetria, o hardware mínimo e as versões corrigidas em um só lugar.',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: 'O que é o LMCache?',
        content: [
          '**O LMCache se descreve como uma camada de gestão do cache KV para inferência de LLM.** Roda ao lado do motor em processo próprio; segundo o README, o cache não se perde se o motor travar.',
          'O projeto se diz neutro em relação a fornecedores e busca compartilhar cache entre motores e armazenamentos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale com pip em um ambiente Linux com um acelerador compatível.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[lmcache.ai](https://lmcache.ai)',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            Item: 'Instalação',
            Detalhes: '`pip install lmcache`',
          },
          {
            Item: 'Guia',
            Detalhes: '[Instalação](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            Item: 'Preço',
            Detalhes: 'Grátis; Apache 2.0',
          },
          {
            Item: 'Dados de uso',
            Detalhes: '[O que é coletado](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: 'É preciso um terminal e um motor de inferência; não há instalador de desktop. Não encontramos política de privacidade no site.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem das fontes do projeto; nada foi testado.**',
        ],
        items: [
          'Descarga do cache em níveis para memória da CPU e armazenamento local e remoto.',
          'Armazenamentos como Redis ou Valkey, Mooncake, compatíveis com S3 e GDS.',
          'Transferência de cache entre nós de prefill e decodificação.',
          'Métricas de acertos de cache, ciclo de vida e desempenho por solicitação.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**Seus prompts são processados pelo seu motor e servidor; as estatísticas de uso são um canal à parte.** Segundo a [documentação](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html), elas trazem ambiente, hardware, configuração e contadores de tokens; o servidor deduz rede e país pelo IP sem armazená-lo.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve bem:** equipes com vLLM ou SGLang e prompts longos e repetidos.',
          '**Serve bem:** várias instâncias de motor que devem compartilhar cache.',
          '**Serve mal:** um Mac ou um chat ocasional.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Aplicativo',
          'Em que difere',
        ],
        rows: [
          {
            Aplicativo: '[llm-d](/pt/power-local-llm/llm-d-review)',
            'Em que difere': 'Uma pilha Kubernetes que roteia e opera servidores de modelos.',
          },
          {
            Aplicativo: '[NVIDIA Dynamo](/pt/power-local-llm/dynamo-review)',
            'Em que difere': 'O framework de inferência distribuída da NVIDIA.',
          },
          {
            Aplicativo: '[vLLM](/pt/power-local-llm/vllm-explained)',
            'Em que difere': 'Um motor de inferência; o LMCache roda ao lado.',
          },
        ],
        note: 'Recursos e licenças mudam; verifique cada projeto. Nenhum foi testado contra o LMCache.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LMCache é um motor de inferência?',
            a: 'Não. Ele precisa de um motor como vLLM ou SGLang para executar o modelo.',
          },
          {
            q: 'Qual versão instalar?',
            a: 'A 0.5.9 ou mais nova, posterior a todas as correções citadas nos avisos.',
          },
          {
            q: 'Desligar as estatísticas cria arquivos?',
            a: 'A documentação diz que então não são criados arquivos de estado, como um ID de máquina.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O LMCache serve a quem já fornece modelos e recalcula sempre as mesmas partes do prompt. Defina a variável de telemetria, mantenha a versão atual e não exponha o serviço sem chave.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[lmcache.ai](https://lmcache.ai) — site do projeto, lido em 25 de dezembro de 2026.',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — README e licença.',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — requisitos e builds.',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — dados coletados e como desligar.',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — opções do servidor e autenticação.',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — lançada em 2 de dezembro de 2026.',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[llm-d](/pt/power-local-llm/llm-d-review) — Uma pilha Kubernetes que roteia e opera servidores de modelos.',
          '[NVIDIA Dynamo](/pt/power-local-llm/dynamo-review) — O framework de inferência distribuída da NVIDIA.',
          '[vLLM](/pt/power-local-llm/vllm-explained) — Um motor de inferência; o LMCache roda ao lado.',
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
    theme: 'Overview & Reference',
    title: 'LMCacheは利用データを既定で送信：停止方法',
    seoTitle: 'LMCacheは利用データを既定で送信：停止方法',
    intro: 'LMCacheは、vLLMやSGLangなどのLLM推論エンジンのKVキャッシュを管理するApache 2.0のレイヤーです。本レビューは2026年12月25日に確認した[公式サイト](https://lmcache.ai)、文書、リポジトリ、リリースに基づいています。PromptQuorumはLMCacheをインストールも検証もしていません。',
    metaDescription: 'LMCacheはvLLMやSGLangでKVキャッシュを再利用しますが、利用統計の収集は初期状態で有効です。停止方法、必要なハードウェア、修正版、代替を整理します。',
    twitterDescription: 'LMCacheレビュー：初期状態で何が送られ、どう止め、何が必要か。',
    audience: 'ローカルAIモデルを配信し、LMCacheが何を送り、何を必要とし、何を公開するかを先に知りたい技術者。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache レビュー',
    targetKeywords: [
      'LMCache レビュー',
      'LMCache テレメトリ',
      'LMCache 無効化',
      'LMCache vLLM',
      'LMCache 要件',
      'KVキャッシュ',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**LMCacheは推論エンジン向けのキャッシュサービスで、チャットアプリではありません。** **起動前に止めない限り、匿名の利用データを収集します。**',
    quickAnswerTop: {
      ja: {
        question: 'LMCacheは外部にデータを送りますか？',
        answer: 'はい、初期状態では送ります。[利用統計の説明](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)によると匿名データを収集し、LMCACHE_TRACK_USAGE=falseかDO_NOT_TRACK=1で止められます。',
        bullets: [
          '文書にある既定の送信先はstats.lmcache.aiのHTTPアドレスです。',
          'インストールはLinux前提で、主な構成はNVIDIAとCUDAです。',
          'APIキーを設定しないとサーバー認証は無効です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'LMCacheとは',
        anchor: 'what-is-lmcache',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '出典で確認できる機能',
        anchor: 'key-features',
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
            text: 'LMCacheはLLMエンジンのキーバリューキャッシュをGPUメモリ、CPUメモリ、ディスク、リモート保存先にまたがって保存し再利用します。',
          },
          {
            type: 'plain-terms',
            text: '多くのリクエストが同じ長い書き出しを持つとき、エンジンは計算し直さずに済みます。',
          },
        ],
        items: [
          '最新版は0.5.9（2026年12月2日公開）。実質的な最終更新は2026年12月23日に確認。',
          'ライセンス：Apache 2.0。',
          'vLLMとSGLangに対し、別のサーバープロセスとして動作します。',
          'READMEによると開発の一部はTensormeshが支援しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プロジェクトの公式文書とリポジトリに基づく記事で、PromptQuorumは実機検証をしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        content: '**選ぶ前に次の点を確認してください。**',
        items: [
          'テレメトリは初期状態で有効です。`LMCACHE_TRACK_USAGE=false`か`DO_NOT_TRACK=1`を設定してください（[詳細](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)）。',
          'ハードウェア：[インストール文書](https://docs.lmcache.ai/getting_started/installation.html)はLinux、Python 3.10～3.14、NVIDIA GPU、CUDA 12.1以上を挙げます。AMD ROCmやIntel XPU向けは別ビルドです。',
          'アクセス：[サーバー設定](https://docs.lmcache.ai/mp/configuration.html)によると、APIキーがなければ認証は無効です。',
          '更新：2026年10月13日から12月21日にかけて重大なものを含む[セキュリティ勧告](https://github.com/LMCache/LMCache/security/advisories)が複数公開され、いずれも0.5.8以前で修正済みと記載されています。',
          'このページの追加情報：テレメトリの停止方法、必要な構成、修正済みバージョンをまとめています。',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: 'LMCacheとは',
        content: [
          '**LMCacheはLLM推論向けのKVキャッシュ管理レイヤーを名乗っています。** エンジンの隣で独立したプロセスとして動き、READMEによればエンジンが落ちてもキャッシュは失われません。',
          'プロジェクトは特定ベンダーに依存せず、エンジンや保存先の間でキャッシュを使い回せるとしています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**対応アクセラレーターを持つLinux環境にpipでインストールします。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[lmcache.ai](https://lmcache.ai)',
          },
          {
            '項目': 'ソース',
            '内容': '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            '項目': 'インストール',
            '内容': '`pip install lmcache`',
          },
          {
            '項目': 'ガイド',
            '内容': '[インストール](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            '項目': '価格',
            '内容': '無料（Apache 2.0）',
          },
          {
            '項目': '利用データ',
            '内容': '[収集内容](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: 'ターミナルと推論エンジンが必要で、デスクトップ用インストーラーはありません。サイトにプライバシーポリシーは見当たりませんでした。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できる機能',
        content: [
          '**以下はプロジェクトの資料に基づくもので、当サイトでは検証していません。**',
        ],
        items: [
          'CPUメモリ、ローカル、リモートへの階層的なキャッシュ退避。',
          'RedisやValkey、Mooncake、S3互換ストレージ、GDSなどの保存先。',
          'プリフィルとデコードのワーカー間のキャッシュ転送。',
          'キャッシュヒット、ライフサイクル、リクエスト単位の性能の指標。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**プロンプトは自分のエンジンとサーバーが処理します。利用統計は別の経路です。** [文書](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)によると環境、ハードウェア、設定、トークン数を含み、サーバーはIPアドレスから回線と国を推定し、アドレス自体は保存しません。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人、向かない人',
        items: [
          '**向いている：**vLLMやSGLangで長く繰り返すプロンプトを扱うチーム。',
          '**向いている：**複数のエンジンでキャッシュを共有したい構成。',
          '**向かない：**Macや、たまにチャットする程度の利用。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'アプリ',
          '違い',
        ],
        rows: [
          {
            'アプリ': '[llm-d](/ja/power-local-llm/llm-d-review)',
            '違い': 'モデルサーバーの振り分けと運用を担うKubernetes基盤。',
          },
          {
            'アプリ': '[NVIDIA Dynamo](/ja/power-local-llm/dynamo-review)',
            '違い': 'NVIDIAの分散配信フレームワーク。',
          },
          {
            'アプリ': '[vLLM](/ja/power-local-llm/vllm-explained)',
            '違い': '推論エンジン本体で、LMCacheはその隣で動きます。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。LMCacheとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LMCacheは推論エンジンですか？',
            a: 'いいえ。モデルの実行にはvLLMやSGLangなどのエンジンが必要です。',
          },
          {
            q: 'どの版を入れればよいですか？',
            a: '勧告で挙げられた修正より後の0.5.9以降を使ってください。',
          },
          {
            q: '停止するとファイルは作られますか？',
            a: '文書によれば、無効時はマシンIDなどの状態ファイルは作られません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'LMCacheは、すでにモデルを配信し、同じプロンプト部分を何度も計算している運用者に向きます。テレメトリの変数を設定し、版を最新に保ち、キーなしで公開しないでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[lmcache.ai](https://lmcache.ai) — 公式サイト（2026年12月25日確認）。',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — READMEとライセンス。',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — 要件とビルド。',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — 収集内容と停止方法。',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — サーバー設定と認証。',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — 2026年12月2日公開。',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — 公開済みの勧告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[llm-d](/ja/power-local-llm/llm-d-review) — モデルサーバーの振り分けと運用を担うKubernetes基盤。',
          '[NVIDIA Dynamo](/ja/power-local-llm/dynamo-review) — NVIDIAの分散配信フレームワーク。',
          '[vLLM](/ja/power-local-llm/vllm-explained) — 推論エンジン本体で、LMCacheはその隣で動きます。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'LMCache 默认发送使用数据：如何关闭统计上报',
    seoTitle: 'LMCache 默认发送使用数据：如何关闭统计上报',
    intro: 'LMCache 是采用 Apache 2.0 许可的中间层，为 vLLM、SGLang 等大模型推理引擎管理 KV 缓存。本评测依据 2026年12月25日查阅的[项目网站](https://lmcache.ai)、文档、代码仓库和版本发布；PromptQuorum 未安装或测试过 LMCache。',
    metaDescription: 'LMCache 在 vLLM 与 SGLang 上复用 KV 缓存，但使用统计默认开启。本文说明如何关闭、所需硬件、安全修复版本和替代方案。',
    twitterDescription: 'LMCache 评测：默认上报什么、如何停止、需要什么硬件。',
    audience: '部署本地AI模型、想在接入前了解 LMCache 上报内容、硬件要求和访问控制的工程师。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache 评测',
    targetKeywords: [
      'LMCache 评测',
      'LMCache 遥测',
      'LMCache 关闭统计',
      'LMCache vLLM',
      'LMCache 配置要求',
      'KV缓存',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**LMCache 是给推理引擎用的缓存服务，不是聊天应用。** **除非启动前关闭，否则它会收集匿名使用数据。**',
    quickAnswerTop: {
      zh: {
        question: 'LMCache 会向外发送数据吗？',
        answer: '会，默认开启。[使用统计说明](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)称会收集匿名数据；设置 LMCACHE_TRACK_USAGE=false 或 DO_NOT_TRACK=1 即可关闭。',
        bullets: [
          '文档给出的默认上报端点是 stats.lmcache.ai 上的 HTTP 地址。',
          '安装以 Linux 为前提，主要路径是 NVIDIA 加 CUDA。',
          '未设置 API 密钥时，服务器认证处于关闭状态。',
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
        label: '什么是 LMCache？',
        anchor: 'what-is-lmcache',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁，不适合谁',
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
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LMCache 在 GPU 显存、内存、磁盘和远程存储之间保存并复用大模型引擎的键值缓存。',
          },
          {
            type: 'plain-terms',
            text: '当大量请求以相同的长开头时，引擎不必重新计算这部分。',
          },
        ],
        items: [
          '当前版本：0.5.9，2026年12月2日发布；实质性改动最后见于 2026年12月23日。',
          '许可证：Apache 2.0。',
          '以独立服务进程配合 vLLM 和 SGLang 运行。',
          'README 称开发部分得到 Tensormesh 支持。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据项目文档和代码仓库撰写，PromptQuorum 未做实测。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        content: '**选择之前请先核对以下几点。**',
        items: [
          '遥测默认开启；请设置 `LMCACHE_TRACK_USAGE=false` 或 `DO_NOT_TRACK=1`（[详情](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)）。',
          '硬件：[安装页面](https://docs.lmcache.ai/getting_started/installation.html)列出 Linux、Python 3.10 至 3.14、NVIDIA GPU 和 CUDA 12.1 及以上；AMD ROCm、Intel XPU 等另有构建。',
          '访问控制：[服务器选项](https://docs.lmcache.ai/mp/configuration.html)写明未设置 API 密钥时认证关闭。',
          '更新：2026年10月13日至12月21日期间发布了多条[安全公告](https://github.com/LMCache/LMCache/security/advisories)，其中有严重级别；均标注在 0.5.8 或更早版本修复。',
          '本页补充：把遥测开关、硬件门槛和已修复版本放在一处。',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: '什么是 LMCache？',
        content: [
          '**LMCache 自称是面向大模型推理的 KV 缓存管理层。** 它作为独立进程运行在引擎旁；README 称引擎崩溃时缓存不会丢失。',
          '项目称自己不绑定厂商，可在不同引擎和存储之间复用缓存。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**在装有受支持加速卡的 Linux 环境中用 pip 安装。**',
        ],
        columns: [
          '项目',
          '详情',
        ],
        rows: [
          {
            '项目': '官网',
            '详情': '[lmcache.ai](https://lmcache.ai)',
          },
          {
            '项目': '源代码',
            '详情': '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            '项目': '安装',
            '详情': '`pip install lmcache`',
          },
          {
            '项目': '指南',
            '详情': '[安装说明](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            '项目': '价格',
            '详情': '免费；Apache 2.0',
          },
          {
            '项目': '使用数据',
            '详情': '[收集内容](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: '需要终端和推理引擎，没有桌面安装程序。官网未找到隐私政策页面。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容来自项目自身资料，本站均未测试。**',
        ],
        items: [
          '把缓存分层卸载到内存、本地和远程存储。',
          '存储后端包括 Redis 或 Valkey、Mooncake、S3 兼容存储和 GDS。',
          '在预填充与解码节点之间传输缓存。',
          '提供缓存命中、生命周期和单请求性能指标。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**提示词由你自己的引擎和服务器处理；使用统计是另一条通道。** [文档](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)称其中包含环境、硬件、配置和 token 计数，服务器根据来源 IP 推断网络与国家，但不保存 IP 地址。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁，不适合谁',
        items: [
          '**适合：**使用 vLLM 或 SGLang 且提示词长而重复的团队。',
          '**适合：**需要多个引擎实例共享缓存的部署。',
          '**不适合：**Mac 或偶尔聊天的个人用户。',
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
            '应用': '[llm-d](/zh/power-local-llm/llm-d-review)',
            '区别': '负责路由和运维模型服务器的 Kubernetes 软件栈。',
          },
          {
            '应用': '[NVIDIA Dynamo](/zh/power-local-llm/dynamo-review)',
            '区别': 'NVIDIA 的分布式推理框架。',
          },
          {
            '应用': '[vLLM](/zh/power-local-llm/vllm-explained)',
            '区别': '推理引擎本身，LMCache 与它并行运行。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。本站未将它们与 LMCache 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LMCache 是推理引擎吗？',
            a: '不是。运行模型仍需要 vLLM、SGLang 等引擎。',
          },
          {
            q: '应该安装哪个版本？',
            a: '使用 0.5.9 或更新版本，它晚于公告中列出的每一项修复。',
          },
          {
            q: '关闭统计后会生成文件吗？',
            a: '文档称关闭后不会创建机器 ID 之类的状态文件。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'LMCache 适合已经在提供模型服务、反复计算相同提示词前缀的运维者。设置遥测变量、保持版本更新，不要在没有密钥时对外开放。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[lmcache.ai](https://lmcache.ai) — 项目网站，2026年12月25日查阅。',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — README 与许可证。',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — 要求与构建版本。',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — 收集内容与关闭方法。',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — 服务器选项与认证。',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — 2026年12月2日发布。',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — 已公开的公告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[llm-d](/zh/power-local-llm/llm-d-review) — 负责路由和运维模型服务器的 Kubernetes 软件栈。',
          '[NVIDIA Dynamo](/zh/power-local-llm/dynamo-review) — NVIDIA 的分布式推理框架。',
          '[vLLM](/zh/power-local-llm/vllm-explained) — 推理引擎本身，LMCache 与它并行运行。',
          '[本地AI软件目录](/zh/directory) — 本地AI工具完整目录。',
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
    title: 'LMCache يرسل بيانات الاستخدام افتراضيًا: كيف توقفه',
    seoTitle: 'LMCache يرسل بيانات الاستخدام افتراضيًا: كيف توقفه',
    intro: 'LMCache طبقة برخصة Apache 2.0 تدير ذاكرة KV المؤقتة لمحركات استدلال النماذج اللغوية مثل vLLM وSGLang. تستند هذه المراجعة إلى [موقع المشروع](https://lmcache.ai) ووثائقه ومستودعه وإصداراته، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة LMCache ولم تختبرها.',
    metaDescription: 'يعيد LMCache استخدام ذاكرة KV مع vLLM وSGLang، لكن إحصاءات الاستخدام مفعّلة افتراضيًا. طريقة الإيقاف والعتاد والتحديثات والبدائل.',
    twitterDescription: 'مراجعة LMCache: ما الذي يُرسل افتراضيًا وكيف توقفه وما العتاد المطلوب.',
    audience: 'المهندسون الذين يشغّلون نماذج ذكاء اصطناعي محلي ويريدون معرفة ما يرسله LMCache وما يحتاجه وما يكشفه.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache مراجعة',
    targetKeywords: [
      'مراجعة LMCache',
      'قياسات LMCache',
      'إيقاف LMCache',
      'LMCache vLLM',
      'متطلبات LMCache',
      'ذاكرة KV',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**LMCache خدمة تخزين مؤقت لمحركات الاستدلال وليست تطبيق دردشة.** **ويجمع بيانات استخدام مجهولة الهوية ما لم توقف ذلك قبل تشغيله.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل LMCache بيانات إلى أحد؟',
        answer: 'نعم، افتراضيًا. تذكر [صفحة إحصاءات الاستخدام](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) أنه يجمع بيانات مجهولة الهوية، ويوقفها LMCACHE_TRACK_USAGE=false أو DO_NOT_TRACK=1.',
        bullets: [
          'الوجهة الافتراضية الموثقة عنوان HTTP على stats.lmcache.ai.',
          'يفترض التثبيت نظام Linux، والمسار الرئيسي NVIDIA مع CUDA.',
          'من دون مفتاح API تكون مصادقة الخادم معطلة.',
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
        label: 'ما هو LMCache؟',
        anchor: 'what-is-lmcache',
      },
      {
        label: 'طريقة الحصول عليه',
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
            text: 'يخزّن LMCache ذاكرة المفتاح والقيمة لمحركات النماذج ويعيد استخدامها بين ذاكرة GPU وذاكرة المعالج والقرص والتخزين البعيد.',
          },
          {
            type: 'plain-terms',
            text: 'عندما تبدأ طلبات كثيرة بالنص الطويل نفسه، لا يضطر المحرك إلى حسابه من جديد.',
          },
        ],
        items: [
          'الإصدار الحالي 0.5.9 بتاريخ 2 ديسمبر 2026، وآخر تغيير جوهري رُصد في 23 ديسمبر 2026.',
          'الرخصة: Apache 2.0.',
          'يعمل مع vLLM وSGLang كعملية خادم مستقلة.',
          'وفق ملف README تدعم Tensormesh جزءًا من التطوير.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى وثائق المشروع ومستودعه، ولم تختبره PromptQuorum عمليًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        content: '**تحقق من هذه النقاط قبل الاختيار.**',
        items: [
          'القياسات عن بُعد مفعّلة افتراضيًا؛ عيّن `LMCACHE_TRACK_USAGE=false` أو `DO_NOT_TRACK=1` ([التفاصيل](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)).',
          'العتاد: تذكر [صفحة التثبيت](https://docs.lmcache.ai/getting_started/installation.html) Linux وPython من 3.10 إلى 3.14 ومعالج رسوميات NVIDIA وCUDA 12.1 أو أحدث، وهناك نسخ منفصلة لـ AMD ROCm وIntel XPU وغيرها.',
          'الوصول: وفق [خيارات الخادم](https://docs.lmcache.ai/mp/configuration.html) تكون المصادقة معطلة ما لم يُعيَّن مفتاح API.',
          'التحديثات: نُشرت عدة [تنبيهات أمنية](https://github.com/LMCache/LMCache/security/advisories)، بعضها حرج، بين 13 أكتوبر و21 ديسمبر 2026، وكلها مدرجة على أنها أُصلحت في 0.5.8 أو قبله.',
          'ما تضيفه هذه الصفحة: مفتاح إيقاف القياسات والحد الأدنى للعتاد والإصدارات المُصلحة في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: 'ما هو LMCache؟',
        content: [
          '**يصف LMCache نفسه بأنه طبقة لإدارة ذاكرة KV في استدلال النماذج اللغوية.** يعمل بجانب المحرك كعملية مستقلة، ووفق README لا تضيع الذاكرة المؤقتة إذا تعطل المحرك.',
          'يقول المشروع إنه محايد تجاه المورّدين ويتيح مشاركة الذاكرة بين المحركات ووسائط التخزين.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**ثبّته باستخدام pip في بيئة Linux بمسرّع مدعوم.**',
        ],
        columns: [
          'العنصر',
          'التفاصيل',
        ],
        rows: [
          {
            'العنصر': 'الموقع',
            'التفاصيل': '[lmcache.ai](https://lmcache.ai)',
          },
          {
            'العنصر': 'المصدر',
            'التفاصيل': '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            'العنصر': 'التثبيت',
            'التفاصيل': '`pip install lmcache`',
          },
          {
            'العنصر': 'الدليل',
            'التفاصيل': '[التثبيت](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            'العنصر': 'السعر',
            'التفاصيل': 'مجاني؛ Apache 2.0',
          },
          {
            'العنصر': 'بيانات الاستخدام',
            'التفاصيل': '[ما يُجمع](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: 'يحتاج إلى طرفية ومحرك استدلال، ولا يوجد مثبّت لسطح المكتب. ولم نعثر على صفحة سياسة خصوصية في الموقع.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مأخوذ من مصادر المشروع نفسه، ولم يُختبر أي منه.**',
        ],
        items: [
          'نقل الذاكرة المؤقتة على مستويات إلى ذاكرة المعالج والتخزين المحلي والبعيد.',
          'وسائط تخزين منها Redis أو Valkey وMooncake والتخزين المتوافق مع S3 وGDS.',
          'نقل الذاكرة المؤقتة بين عقد التعبئة المسبقة وفك الترميز.',
          'مقاييس لإصابات الذاكرة المؤقتة ودورة حياتها وأداء كل طلب.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**تعالج طلباتك محركُك وخادمك، أما إحصاءات الاستخدام فقناة منفصلة.** وفق [الوثائق](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) تتضمن بيانات البيئة والعتاد والإعدادات وعدّادات الرموز، ويستنتج الخادم الشبكة والبلد من عنوان IP من دون أن يخزنه.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**مناسب:** للفرق التي تستخدم vLLM أو SGLang مع مطالبات طويلة متكررة.',
          '**مناسب:** عندما يجب أن تتشارك عدة نسخ من المحرك ذاكرة واحدة.',
          '**غير مناسب:** لجهاز Mac أو للدردشة العابرة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'التطبيق',
          'وجه الاختلاف',
        ],
        rows: [
          {
            'التطبيق': '[llm-d](/ar/power-local-llm/llm-d-review)',
            'وجه الاختلاف': 'حزمة Kubernetes توجّه خوادم النماذج وتشغّلها.',
          },
          {
            'التطبيق': '[NVIDIA Dynamo](/ar/power-local-llm/dynamo-review)',
            'وجه الاختلاف': 'إطار NVIDIA للخدمة الموزعة.',
          },
          {
            'التطبيق': '[vLLM](/ar/power-local-llm/vllm-explained)',
            'وجه الاختلاف': 'محرك استدلال يعمل LMCache بجانبه.',
          },
        ],
        note: 'تتغير الميزات والتراخيص، فراجع كل مشروع. لم يُختبر أي منها مقارنةً بـ LMCache.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل LMCache محرك استدلال؟',
            a: 'لا. يحتاج تشغيل النموذج إلى محرك مثل vLLM أو SGLang.',
          },
          {
            q: 'ما الإصدار الذي أثبّته؟',
            a: '0.5.9 أو أحدث، فهو أحدث من كل إصلاح ورد في التنبيهات.',
          },
          {
            q: 'هل ينشئ إيقاف الإحصاءات ملفات؟',
            a: 'تقول الوثائق إنه لا تُنشأ عندئذ ملفات حالة مثل معرّف الجهاز.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب LMCache من يقدّم النماذج فعلًا ويعيد حساب أجزاء المطالبة نفسها مرارًا. عيّن متغير القياسات وحدّث الإصدار ولا تعرض الخدمة من دون مفتاح.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[lmcache.ai](https://lmcache.ai) — موقع المشروع، قُرئ في 25 ديسمبر 2026.',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — ملف README والرخصة.',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — المتطلبات ونسخ البناء.',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — البيانات المجموعة وطريقة الإيقاف.',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — خيارات الخادم والمصادقة.',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — صدر في 2 ديسمبر 2026.',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — التنبيهات المنشورة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[llm-d](/ar/power-local-llm/llm-d-review) — حزمة Kubernetes توجّه خوادم النماذج وتشغّلها.',
          '[NVIDIA Dynamo](/ar/power-local-llm/dynamo-review) — إطار NVIDIA للخدمة الموزعة.',
          '[vLLM](/ar/power-local-llm/vllm-explained) — محرك استدلال يعمل LMCache بجانبه.',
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
    title: 'LMCache는 사용 데이터를 기본 전송합니다: 끄는 법',
    seoTitle: 'LMCache는 사용 데이터를 기본 전송합니다: 끄는 법',
    intro: 'LMCache는 vLLM, SGLang 같은 LLM 추론 엔진의 KV 캐시를 관리하는 Apache 2.0 계층입니다. 이 리뷰는 2026년 12월 25일에 확인한 [프로젝트 웹사이트](https://lmcache.ai), 문서, 저장소, 릴리스를 바탕으로 하며, PromptQuorum은 LMCache를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'LMCache는 vLLM·SGLang에서 KV 캐시를 재사용하지만 사용 통계 수집이 기본으로 켜져 있습니다. 끄는 방법, 필요한 하드웨어, 보안 수정, 대안을 정리합니다.',
    twitterDescription: 'LMCache 리뷰: 기본으로 무엇을 보내는지, 어떻게 끄는지, 어떤 하드웨어가 필요한지.',
    audience: '로컬 AI 모델을 서빙하며 LMCache가 무엇을 보내고 무엇을 요구하는지 먼저 알고 싶은 엔지니어.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'LMCache 리뷰',
    targetKeywords: [
      'LMCache 리뷰',
      'LMCache 텔레메트리',
      'LMCache 끄기',
      'LMCache vLLM',
      'LMCache 요구 사양',
      'KV 캐시',
    ],
    current_models_mentioned: [
      'Qwen3-8B',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct MI300X',
    ],
    leadAnswerBlock: '**LMCache는 추론 엔진용 캐시 서비스이며 채팅 앱이 아닙니다.** **시작 전에 끄지 않으면 익명 사용 데이터를 수집합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'LMCache는 데이터를 외부로 보냅니까?',
        answer: '기본 설정에서는 보냅니다. [사용 통계 문서](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)에 따르면 익명 데이터를 수집하며, LMCACHE_TRACK_USAGE=false 또는 DO_NOT_TRACK=1로 끌 수 있습니다.',
        bullets: [
          '문서의 기본 전송 대상은 stats.lmcache.ai의 HTTP 주소입니다.',
          '설치는 Linux를 전제로 하며 주 경로는 NVIDIA와 CUDA입니다.',
          'API 키를 설정하지 않으면 서버 인증이 꺼져 있습니다.',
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
        label: '설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'LMCache란 무엇입니까?',
        anchor: 'what-is-lmcache',
      },
      {
        label: '구하는 방법',
        anchor: 'get-it',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 적합하지 않은 사용자',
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
            text: 'LMCache는 LLM 엔진의 키-값 캐시를 GPU 메모리, CPU 메모리, 디스크, 원격 저장소에 저장하고 다시 씁니다.',
          },
          {
            type: 'plain-terms',
            text: '많은 요청이 같은 긴 앞부분으로 시작하면 엔진이 다시 계산하지 않아도 됩니다.',
          },
        ],
        items: [
          '현재 버전은 0.5.9(2026년 12월 2일 출시)이며, 실질적인 마지막 변경은 2026년 12월 23일에 확인했습니다.',
          '라이선스: Apache 2.0.',
          'vLLM·SGLang과 별도 서버 프로세스로 동작합니다.',
          'README에 따르면 Tensormesh가 개발의 일부를 지원합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 문서와 저장소를 바탕으로 한 글이며, PromptQuorum은 직접 시험하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인 사항',
        content: '**선택하기 전에 다음 사항을 확인하십시오.**',
        items: [
          '텔레메트리는 기본으로 켜져 있습니다. `LMCACHE_TRACK_USAGE=false` 또는 `DO_NOT_TRACK=1`을 설정하십시오([자세히](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)).',
          '하드웨어: [설치 문서](https://docs.lmcache.ai/getting_started/installation.html)는 Linux, Python 3.10~3.14, NVIDIA GPU, CUDA 12.1 이상을 요구하며 AMD ROCm, Intel XPU 등은 별도 빌드가 있습니다.',
          '접근: [서버 옵션](https://docs.lmcache.ai/mp/configuration.html)에 따르면 API 키가 없으면 인증이 꺼집니다.',
          '업데이트: 2026년 10월 13일부터 12월 21일까지 심각 등급을 포함한 [보안 권고](https://github.com/LMCache/LMCache/security/advisories)가 여러 건 공개되었고, 모두 0.5.8 이하에서 수정된 것으로 표시되어 있습니다.',
          '이 페이지가 더하는 것: 텔레메트리 스위치, 하드웨어 하한, 수정된 버전을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-lmcache',
        title: 'LMCache란 무엇입니까?',
        content: [
          '**LMCache는 스스로를 LLM 추론용 KV 캐시 관리 계층이라고 설명합니다.** 엔진 옆에서 별도 프로세스로 돌며, README에 따르면 엔진이 중단되어도 캐시는 남습니다.',
          '프로젝트는 특정 업체에 묶이지 않고 엔진과 저장소 사이에서 캐시를 재사용할 수 있다고 밝힙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**지원되는 가속기가 있는 Linux 환경에 pip로 설치합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[lmcache.ai](https://lmcache.ai)',
          },
          {
            '항목': '소스',
            '내용': '[github.com/LMCache/LMCache](https://github.com/LMCache/LMCache)',
          },
          {
            '항목': '설치',
            '내용': '`pip install lmcache`',
          },
          {
            '항목': '안내',
            '내용': '[설치 문서](https://docs.lmcache.ai/getting_started/installation.html)',
          },
          {
            '항목': '가격',
            '내용': '무료, Apache 2.0',
          },
          {
            '항목': '사용 데이터',
            '내용': '[수집 항목](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)',
          },
        ],
        note: '터미널과 추론 엔진이 필요하며 데스크톱 설치 프로그램은 없습니다. 웹사이트에서 개인정보처리방침 페이지를 찾지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 프로젝트 자체 자료에 근거하며, 직접 시험하지 않았습니다.**',
        ],
        items: [
          'CPU 메모리, 로컬·원격 저장소로 단계적 캐시 오프로딩.',
          'Redis·Valkey, Mooncake, S3 호환 저장소, GDS 등의 저장 백엔드.',
          '프리필과 디코드 워커 간 캐시 전송.',
          '캐시 적중, 수명 주기, 요청 단위 성능 지표.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**프롬프트는 직접 운영하는 엔진과 서버가 처리하며, 사용 통계는 별도 경로입니다.** [문서](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html)에 따르면 환경·하드웨어·설정 정보와 토큰 수가 포함되며, 서버는 IP 주소로 네트워크와 국가를 추정하고 주소는 저장하지 않습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 적합하지 않은 사용자',
        items: [
          '**적합:** vLLM·SGLang에서 길고 반복되는 프롬프트를 다루는 팀.',
          '**적합:** 여러 엔진 인스턴스가 캐시를 공유해야 하는 구성.',
          '**부적합:** Mac이나 가끔 채팅하는 개인 사용.',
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
            '앱': '[llm-d](/ko/power-local-llm/llm-d-review)',
            '차이점': '모델 서버를 라우팅하고 운영하는 Kubernetes 스택.',
          },
          {
            '앱': '[NVIDIA Dynamo](/ko/power-local-llm/dynamo-review)',
            '차이점': 'NVIDIA의 분산 서빙 프레임워크.',
          },
          {
            '앱': '[vLLM](/ko/power-local-llm/vllm-explained)',
            '차이점': '추론 엔진 자체이며 LMCache는 그 옆에서 동작합니다.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트를 확인하십시오. LMCache와 비교 시험한 적은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LMCache는 추론 엔진입니까?',
            a: '아닙니다. 모델 실행에는 vLLM, SGLang 같은 엔진이 필요합니다.',
          },
          {
            q: '어떤 버전을 설치해야 합니까?',
            a: '권고에 적힌 모든 수정보다 뒤에 나온 0.5.9 이상을 쓰십시오.',
          },
          {
            q: '통계를 끄면 파일이 생깁니까?',
            a: '문서에 따르면 끄면 머신 ID 같은 상태 파일을 만들지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'LMCache는 이미 모델을 서빙하면서 같은 프롬프트 앞부분을 반복 계산하는 운영자에게 맞습니다. 텔레메트리 변수를 설정하고 버전을 최신으로 유지하며 키 없이 외부에 열지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[lmcache.ai](https://lmcache.ai) — 프로젝트 웹사이트, 2026년 12월 25일 확인.',
          '[LMCache/LMCache](https://github.com/LMCache/LMCache) — README와 라이선스.',
          '[Installation](https://docs.lmcache.ai/getting_started/installation.html) — 요구 사항과 빌드.',
          '[Usage stats](https://docs.lmcache.ai/developer_guide/usage/usage_stats_collection.html) — 수집 항목과 해제 방법.',
          '[MP configuration](https://docs.lmcache.ai/mp/configuration.html) — 서버 옵션과 인증.',
          '[Release v0.5.9](https://github.com/LMCache/LMCache/releases/tag/v0.5.9) — 2026년 12월 2일 출시.',
          '[Security advisories](https://github.com/LMCache/LMCache/security/advisories) — 공개된 권고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[llm-d](/ko/power-local-llm/llm-d-review) — 모델 서버를 라우팅하고 운영하는 Kubernetes 스택.',
          '[NVIDIA Dynamo](/ko/power-local-llm/dynamo-review) — NVIDIA의 분산 서빙 프레임워크.',
          '[vLLM](/ko/power-local-llm/vllm-explained) — 추론 엔진 자체이며 LMCache는 그 옆에서 동작합니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
