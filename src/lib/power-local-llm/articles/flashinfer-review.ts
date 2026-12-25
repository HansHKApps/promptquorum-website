// Power Local LLM — FeatureAppPost review: FlashInfer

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
    title: 'FlashInfer Upgrades Leave Old GPU Kernel Wheels Behind',
    seoTitle: 'FlashInfer Upgrades Leave Old GPU Kernel Wheels Behind',
    intro: 'FlashInfer is an Apache-2.0 library and kernel generator for LLM inference on NVIDIA GPUs. This review is based on the [project website](https://flashinfer.ai), its documentation, repository and releases, read on 25 December 2026; PromptQuorum has not installed or tested FlashInfer.',
    metaDescription: 'FlashInfer brings GPU kernels for LLM serving, but upgrading the Python package does not upgrade its pre-built kernels. Setup, limits and rivals.',
    twitterDescription: 'FlashInfer review: the upgrade step that is easy to miss, plus what it needs to run.',
    audience: 'Developers who build or operate local AI inference on NVIDIA GPUs and need to know the setup and upgrade rules.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer Review',
    targetKeywords: [
      'FlashInfer review',
      'FlashInfer install',
      'FlashInfer upgrade',
      'FlashInfer download-kernels',
      'FlashInfer requirements',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    originalSource: 'https://flashinfer.ai',
    nugget: {
      angle: 'upgrades leave old kernel wheels behind',
      fact: 'The pre-built kernel wheels are tied to one flashinfer-python version and are not upgraded with it; old wheels are ignored until flashinfer download-kernels is run again, and flashinfer-cubin on PyPI is stuck at 0.6.13.',
      sourceUrl: 'https://docs.flashinfer.ai/installation.html',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**FlashInfer is a building block for serving engines, not an app you chat with.** **After every upgrade, the pre-built kernel wheels need a separate reinstall step.**',
    quickAnswerTop: {
      en: {
        question: 'What happens to FlashInfer kernels after an upgrade?',
        answer: 'The [installation page](https://docs.flashinfer.ai/installation.html) says upgrading flashinfer-python does not upgrade the pre-built kernel wheels. Old ones are ignored until you run flashinfer download-kernels again.',
        bullets: [
          'Until then kernels are downloaded or compiled on demand, so first calls are slow.',
          'Offline machines can fail to load kernels in that state.',
          'A plain pip install of flashinfer-cubin gets the old 0.6.13 release from PyPI.',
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
        label: 'Before You Install FlashInfer',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is FlashInfer?',
        anchor: 'what-is-flashinfer',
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
            text: 'FlashInfer provides GPU kernels for attention, matrix multiplication and mixture-of-experts operations in LLM inference.',
          },
          {
            type: 'plain-terms',
            text: 'It is the fast math layer that serving engines such as vLLM or SGLang can call on NVIDIA cards.',
          },
        ],
        items: [
          'Current version: 0.7.8, released 16 December 2026; last substantive change seen 23 December 2026.',
          'Licence: Apache 2.0.',
          'GPUs from NVIDIA Turing (SM 7.5) onwards are listed, with feature differences.',
          'The README names SGLang, vLLM and TensorRT-LLM among its users.',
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
        title: 'Before You Install FlashInfer',
        content: '**Check these points before you choose it.**',
        items: [
          'System: the [installation page](https://docs.flashinfer.ai/installation.html) lists Linux only, Python 3.11 to 3.14 and CUDA 12.9 or newer.',
          'GPU: an NVIDIA card is required; the README notes that not all features work on every architecture.',
          'Upgrades: run `flashinfer download-kernels` again after each update ([details](https://docs.flashinfer.ai/installation.html#upgrading)).',
          'Offline use: fetch the kernel wheels in advance, which by default takes several GB.',
          'What this page adds: the upgrade step, the stale PyPI package and the system limits in one place.',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: 'What Is FlashInfer?',
        content: [
          '**FlashInfer describes itself as a library and kernel generator for inference.** It offers one API over several back ends, including FlashAttention, cuDNN, CUTLASS and TensorRT-LLM.',
          'The package compiles or downloads kernels on first use unless the pre-built wheels are installed.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the package named flashinfer-python, not flashinfer.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            Item: 'Source',
            Details: '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            Item: 'Install',
            Details: '`pip install flashinfer-python`',
          },
          {
            Item: 'Guide',
            Details: '[Installation](https://docs.flashinfer.ai/installation.html)',
          },
          {
            Item: 'Price',
            Details: 'Free; Apache 2.0',
          },
        ],
        note: 'This is a library for developers who already work with PyTorch and CUDA. No privacy policy page was found on the website.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project’s own sources; none of it was tested.**',
        ],
        items: [
          'Paged and ragged KV-cache attention, including decode and prefill kernels.',
          'FP8 and FP4 low-precision kernels.',
          'Fused mixture-of-experts kernels and sorting-free sampling.',
          'CUDA graph and torch.compile compatibility, as stated by the project.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**FlashInfer runs inside your own Python process on your own GPU.** Kernel downloads go to the FlashInfer wheel index, so an isolated machine needs them prepared beforehand.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** engine and kernel developers working on NVIDIA hardware.',
          '**Good fit:** teams pinning a serving stack and testing upgrades.',
          '**Poor fit:** Windows, Mac or AMD users, and anyone who only wants to chat.',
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
            App: '[TensorRT-LLM](/power-local-llm/tensorrt-llm-explained)',
            'Where it differs': 'NVIDIA’s own inference library for LLMs.',
          },
          {
            App: '[vLLM](/power-local-llm/vllm-explained)',
            'Where it differs': 'A full serving engine that can use FlashInfer.',
          },
          {
            App: '[SGLang](/power-local-llm/sglang-explained)',
            'Where it differs': 'Another serving engine listed among FlashInfer users.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against FlashInfer.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is FlashInfer a server?',
            a: 'No. It is a kernel library; a serving engine or your own code calls it.',
          },
          {
            q: 'How do I check the installed wheels?',
            a: 'The documentation points to flashinfer show-config, which shows the versions side by side.',
          },
          {
            q: 'Are results wrong with old wheels?',
            a: 'The documentation says results stay correct; the old wheels are simply ignored.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'FlashInfer is for people who work close to the GPU. Treat the kernel wheels as a second package to upgrade and test, and use a ready serving engine if you only want to run a model.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — project website, read 25 December 2026.',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README, licence and GPU table.',
          '[Installation](https://docs.flashinfer.ai/installation.html) — requirements and upgrade rules.',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — released 16 December 2026.',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — package files and Python range.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[TensorRT-LLM](/power-local-llm/tensorrt-llm-explained) — NVIDIA’s own inference library for LLMs.',
          '[vLLM](/power-local-llm/vllm-explained) — A full serving engine that can use FlashInfer.',
          '[SGLang](/power-local-llm/sglang-explained) — Another serving engine listed among FlashInfer users.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'FlashInfer Upgrades Leave Old GPU Kernel Wheels Behind',
      description: 'FlashInfer brings GPU kernels for LLM serving, but upgrading the Python package does not upgrade its pre-built kernels. Setup, limits and rivals.',
      url: 'https://www.promptquorum.com/power-local-llm/flashinfer-review',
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
        audienceType: 'Developers building or running local AI inference on NVIDIA GPUs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'FlashInfer',
        },
        {
          '@type': 'Thing',
          name: 'CUDA',
        },
        {
          '@type': 'Thing',
          name: 'PyTorch',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/flashinfer-review',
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
          name: 'FlashInfer Review',
          item: 'https://www.promptquorum.com/power-local-llm/flashinfer-review',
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
    title: 'FlashInfer-Update lässt alte GPU-Kernel-Wheels zurück',
    seoTitle: 'FlashInfer-Update lässt alte GPU-Kernel-Wheels zurück',
    intro: 'FlashInfer ist eine Bibliothek und ein Kernel-Generator unter Apache 2.0 für LLM-Inferenz auf NVIDIA-GPUs. Dieses Review stützt sich auf die [Projektwebsite](https://flashinfer.ai), Dokumentation, Repository und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat FlashInfer weder installiert noch getestet.',
    metaDescription: 'FlashInfer liefert GPU-Kernel fürs LLM-Serving, doch ein Paket-Update aktualisiert die vorgebauten Kernel nicht. Einrichtung, Grenzen, Alternativen.',
    twitterDescription: 'FlashInfer-Review: der leicht übersehene Schritt beim Update und die Voraussetzungen.',
    audience: 'Entwickler, die lokale KI-Inferenz auf NVIDIA-GPUs bauen oder betreiben und die Update-Regeln kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer Review',
    targetKeywords: [
      'FlashInfer Review',
      'FlashInfer installieren',
      'FlashInfer Update',
      'FlashInfer download-kernels',
      'FlashInfer Anforderungen',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**FlashInfer ist ein Baustein für Serving-Engines, keine Chat-App.** **Nach jedem Update müssen die vorgebauten Kernel-Wheels separat neu installiert werden.**',
    quickAnswerTop: {
      de: {
        question: 'Was passiert nach einem Update mit den FlashInfer-Kerneln?',
        answer: 'Laut [Installationsseite](https://docs.flashinfer.ai/installation.html) aktualisiert ein Update von flashinfer-python die vorgebauten Kernel-Wheels nicht. Alte werden ignoriert, bis Sie flashinfer download-kernels erneut ausführen.',
        bullets: [
          'Bis dahin werden Kernel bei Bedarf geladen oder kompiliert, erste Aufrufe sind langsam.',
          'Rechner ohne Netz können dann beim Laden der Kernel scheitern.',
          'Ein einfaches pip install flashinfer-cubin holt die alte Version 0.6.13 von PyPI.',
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
        label: 'Was ist FlashInfer?',
        anchor: 'what-is-flashinfer',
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
            text: 'FlashInfer liefert GPU-Kernel für Attention, Matrixmultiplikation und Mixture-of-Experts in der LLM-Inferenz.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist die schnelle Rechenschicht, die Engines wie vLLM oder SGLang auf NVIDIA-Karten aufrufen können.',
          },
        ],
        items: [
          'Aktuelle Version: 0.7.8 vom 16. Dezember 2026; letzte inhaltliche Änderung am 23. Dezember 2026 gesehen.',
          'Lizenz: Apache 2.0.',
          'Gelistet sind NVIDIA-GPUs ab Turing (SM 7.5), mit Unterschieden im Funktionsumfang.',
          'Laut README nutzen unter anderem SGLang, vLLM und TensorRT-LLM die Bibliothek.',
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
          'System: Die [Installationsseite](https://docs.flashinfer.ai/installation.html) nennt nur Linux, Python 3.11 bis 3.14 und CUDA 12.9 oder neuer.',
          'GPU: Eine NVIDIA-Karte ist nötig; laut README laufen nicht alle Funktionen auf jeder Architektur.',
          'Updates: Führen Sie nach jeder Aktualisierung erneut `flashinfer download-kernels` aus ([Details](https://docs.flashinfer.ai/installation.html#upgrading)).',
          'Offline: Laden Sie die Kernel-Wheels vorab; standardmäßig sind das mehrere GB.',
          'Was diese Seite ergänzt: Update-Schritt, veraltetes PyPI-Paket und Systemgrenzen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: 'Was ist FlashInfer?',
        content: [
          '**FlashInfer beschreibt sich als Bibliothek und Kernel-Generator für Inferenz.** Eine API deckt mehrere Backends ab, darunter FlashAttention, cuDNN, CUTLASS und TensorRT-LLM.',
          'Ohne vorgebaute Wheels kompiliert oder lädt das Paket Kernel beim ersten Einsatz.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Installieren Sie das Paket flashinfer-python, nicht flashinfer.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            Punkt: 'Quelle',
            Angaben: '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            Punkt: 'Installation',
            Angaben: '`pip install flashinfer-python`',
          },
          {
            Punkt: 'Anleitung',
            Angaben: '[Installation](https://docs.flashinfer.ai/installation.html)',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; Apache 2.0',
          },
        ],
        note: 'Eine Bibliothek für Entwickler mit PyTorch- und CUDA-Erfahrung. Eine Datenschutzerklärung fand sich auf der Website nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus den Quellen des Projekts; nichts davon wurde getestet.**',
        ],
        items: [
          'Attention auf paged und ragged KV-Cache, inklusive Decode- und Prefill-Kerneln.',
          'Kernel für niedrige Präzision mit FP8 und FP4.',
          'Fusionierte Mixture-of-Experts-Kernel und Sampling ohne Sortierung.',
          'Laut Projekt kompatibel mit CUDA Graph und torch.compile.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**FlashInfer läuft in Ihrem Python-Prozess auf Ihrer GPU.** Kernel-Downloads kommen vom FlashInfer-Wheel-Index, abgeschottete Rechner brauchen sie daher vorab.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Engine- und Kernel-Entwickler auf NVIDIA-Hardware.',
          '**Passt gut:** für Teams mit festgelegtem Serving-Stack und Update-Tests.',
          '**Passt schlecht:** für Windows, Mac oder AMD und für reines Chatten.',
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
            App: '[TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained)',
            Unterschied: 'NVIDIAs eigene Inferenzbibliothek für LLMs.',
          },
          {
            App: '[vLLM](/de/power-local-llm/vllm-explained)',
            Unterschied: 'Eine komplette Serving-Engine, die FlashInfer nutzen kann.',
          },
          {
            App: '[SGLang](/de/power-local-llm/sglang-explained)',
            Unterschied: 'Eine weitere Serving-Engine aus der Nutzerliste von FlashInfer.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen FlashInfer getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist FlashInfer ein Server?',
            a: 'Nein. Es ist eine Kernel-Bibliothek, die eine Engine oder eigener Code aufruft.',
          },
          {
            q: 'Wie prüfe ich die installierten Wheels?',
            a: 'Die Dokumentation nennt flashinfer show-config, das die Versionen nebeneinander zeigt.',
          },
          {
            q: 'Sind Ergebnisse mit alten Wheels falsch?',
            a: 'Laut Dokumentation bleiben die Ergebnisse korrekt; die alten Wheels werden nur ignoriert.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'FlashInfer ist für Leute, die nah an der GPU arbeiten. Behandeln Sie die Kernel-Wheels als zweites Paket beim Update, und nehmen Sie eine fertige Engine, wenn Sie nur ein Modell betreiben wollen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — Projektwebsite, gelesen am 25. Dezember 2026.',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README, Lizenz und GPU-Tabelle.',
          '[Installation](https://docs.flashinfer.ai/installation.html) — Anforderungen und Update-Regeln.',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — veröffentlicht am 16. Dezember 2026.',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — Paketdateien und Python-Versionen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained) — NVIDIAs eigene Inferenzbibliothek für LLMs.',
          '[vLLM](/de/power-local-llm/vllm-explained) — Eine komplette Serving-Engine, die FlashInfer nutzen kann.',
          '[SGLang](/de/power-local-llm/sglang-explained) — Eine weitere Serving-Engine aus der Nutzerliste von FlashInfer.',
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
    title: 'Mettre à jour FlashInfer ne met pas à jour ses noyaux',
    seoTitle: 'Mettre à jour FlashInfer ne met pas à jour ses noyaux',
    intro: 'FlashInfer est une bibliothèque et un générateur de noyaux sous Apache 2.0 pour l’inférence de LLM sur GPU NVIDIA. Cet avis repose sur le [site du projet](https://flashinfer.ai), sa documentation, son dépôt et ses versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé FlashInfer.',
    metaDescription: 'FlashInfer fournit des noyaux GPU pour servir des LLM, mais la mise à jour du paquet ne met pas à jour les noyaux précompilés. Limites et rivaux.',
    twitterDescription: 'Avis FlashInfer : l’étape de mise à jour facile à oublier et les prérequis.',
    audience: 'Développeurs qui construisent ou exploitent de l’inférence d’IA locale sur GPU NVIDIA.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer Avis',
    targetKeywords: [
      'avis FlashInfer',
      'installer FlashInfer',
      'mise à jour FlashInfer',
      'FlashInfer download-kernels',
      'FlashInfer prérequis',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**FlashInfer est une brique pour moteurs de service, pas une application de chat.** **Après chaque mise à jour, les noyaux précompilés demandent une réinstallation séparée.**',
    quickAnswerTop: {
      fr: {
        question: 'Que deviennent les noyaux FlashInfer après une mise à jour ?',
        answer: 'Selon la [page d’installation](https://docs.flashinfer.ai/installation.html), mettre à jour flashinfer-python ne met pas à jour les noyaux précompilés. Les anciens sont ignorés tant que vous ne relancez pas flashinfer download-kernels.',
        bullets: [
          'D’ici là, les noyaux sont téléchargés ou compilés à la demande : premiers appels lents.',
          'Une machine hors ligne peut alors échouer à charger les noyaux.',
          'Un simple pip install flashinfer-cubin récupère la vieille version 0.6.13 de PyPI.',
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
        label: 'Qu’est-ce que FlashInfer ?',
        anchor: 'what-is-flashinfer',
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
            text: 'FlashInfer fournit des noyaux GPU pour l’attention, la multiplication de matrices et le mélange d’experts en inférence LLM.',
          },
          {
            type: 'plain-terms',
            text: 'C’est la couche de calcul rapide que des moteurs comme vLLM ou SGLang peuvent appeler sur des cartes NVIDIA.',
          },
        ],
        items: [
          'Version actuelle : 0.7.8, publiée le 16 décembre 2026 ; dernier changement de fond vu le 23 décembre 2026.',
          'Licence : Apache 2.0.',
          'GPU NVIDIA listés à partir de Turing (SM 7.5), avec des différences de fonctions.',
          'Le README cite SGLang, vLLM et TensorRT-LLM parmi les utilisateurs.',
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
          'Système : la [page d’installation](https://docs.flashinfer.ai/installation.html) indique Linux uniquement, Python 3.11 à 3.14 et CUDA 12.9 ou plus.',
          'GPU : une carte NVIDIA est requise ; selon le README, toutes les fonctions ne marchent pas sur chaque architecture.',
          'Mises à jour : relancez `flashinfer download-kernels` après chaque mise à jour ([détails](https://docs.flashinfer.ai/installation.html#upgrading)).',
          'Hors ligne : récupérez les noyaux à l’avance, soit plusieurs Go par défaut.',
          'Ce que cette page ajoute : l’étape de mise à jour, le paquet PyPI périmé et les limites système réunis.',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: 'Qu’est-ce que FlashInfer ?',
        content: [
          '**FlashInfer se présente comme une bibliothèque et un générateur de noyaux pour l’inférence.** Une seule API couvre plusieurs back-ends, dont FlashAttention, cuDNN, CUTLASS et TensorRT-LLM.',
          'Sans les paquets précompilés, les noyaux sont compilés ou téléchargés à la première utilisation.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir et installer',
        content: [
          '**Installez le paquet flashinfer-python, et non flashinfer.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            'Élément': 'Source',
            'Détails': '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            'Élément': 'Installation',
            'Détails': '`pip install flashinfer-python`',
          },
          {
            'Élément': 'Guide',
            'Détails': '[Installation](https://docs.flashinfer.ai/installation.html)',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Gratuit ; Apache 2.0',
          },
        ],
        note: 'Une bibliothèque pour développeurs déjà à l’aise avec PyTorch et CUDA. Aucune politique de confidentialité trouvée sur le site.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les points suivants viennent des sources du projet ; aucun n’a été testé.**',
        ],
        items: [
          'Attention avec cache KV paginé ou irrégulier, noyaux de décodage et de préremplissage.',
          'Noyaux basse précision FP8 et FP4.',
          'Noyaux fusionnés de mélange d’experts et échantillonnage sans tri.',
          'Compatibilité CUDA graph et torch.compile annoncée par le projet.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: '**FlashInfer s’exécute dans votre processus Python sur votre GPU.** Les noyaux viennent de l’index de paquets FlashInfer ; une machine isolée doit les préparer avant.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui pas',
        items: [
          '**Bon choix :** développeurs de moteurs et de noyaux sur matériel NVIDIA.',
          '**Bon choix :** équipes qui figent leur pile et testent les mises à jour.',
          '**Mauvais choix :** Windows, Mac, AMD, ou simple envie de discuter.',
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
            Application: '[TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained)',
            'Différence': 'La bibliothèque d’inférence LLM de NVIDIA.',
          },
          {
            Application: '[vLLM](/fr/power-local-llm/vllm-explained)',
            'Différence': 'Un moteur de service complet pouvant utiliser FlashInfer.',
          },
          {
            Application: '[SGLang](/fr/power-local-llm/sglang-explained)',
            'Différence': 'Un autre moteur cité parmi les utilisateurs de FlashInfer.',
          },
        ],
        note: 'Fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à FlashInfer.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'FlashInfer est-il un serveur ?',
            a: 'Non. C’est une bibliothèque de noyaux appelée par un moteur ou votre code.',
          },
          {
            q: 'Comment vérifier les paquets installés ?',
            a: 'La documentation indique flashinfer show-config, qui affiche les versions côte à côte.',
          },
          {
            q: 'Les résultats sont-ils faux avec d’anciens noyaux ?',
            a: 'La documentation dit que les résultats restent corrects ; les anciens sont ignorés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'FlashInfer s’adresse à ceux qui travaillent au plus près du GPU. Traitez les noyaux comme un second paquet à mettre à jour, et prenez un moteur prêt à l’emploi si vous voulez seulement exécuter un modèle.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — site du projet, lu le 25 décembre 2026.',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README, licence et tableau des GPU.',
          '[Installation](https://docs.flashinfer.ai/installation.html) — prérequis et règles de mise à jour.',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — publiée le 16 décembre 2026.',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — fichiers du paquet et versions de Python.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained) — La bibliothèque d’inférence LLM de NVIDIA.',
          '[vLLM](/fr/power-local-llm/vllm-explained) — Un moteur de service complet pouvant utiliser FlashInfer.',
          '[SGLang](/fr/power-local-llm/sglang-explained) — Un autre moteur cité parmi les utilisateurs de FlashInfer.',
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
    title: 'Actualizar FlashInfer no actualiza sus kernels de GPU',
    seoTitle: 'Actualizar FlashInfer no actualiza sus kernels de GPU',
    intro: 'FlashInfer es una biblioteca y generador de kernels con licencia Apache 2.0 para inferencia de LLM en GPU NVIDIA. Esta reseña se basa en la [web del proyecto](https://flashinfer.ai), su documentación, repositorio y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado FlashInfer.',
    metaDescription: 'FlashInfer aporta kernels de GPU para servir LLM, pero actualizar el paquete no actualiza los kernels precompilados. Requisitos, límites y rivales.',
    twitterDescription: 'Reseña de FlashInfer: el paso de actualización fácil de olvidar y lo que exige.',
    audience: 'Desarrolladores que crean u operan inferencia de IA local en GPU NVIDIA.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer Reseña',
    targetKeywords: [
      'reseña FlashInfer',
      'instalar FlashInfer',
      'actualizar FlashInfer',
      'FlashInfer download-kernels',
      'FlashInfer requisitos',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**FlashInfer es una pieza para motores de inferencia, no una aplicación de chat.** **Tras cada actualización hay que reinstalar aparte los kernels precompilados.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué pasa con los kernels de FlashInfer tras actualizar?',
        answer: 'La [página de instalación](https://docs.flashinfer.ai/installation.html) dice que actualizar flashinfer-python no actualiza los kernels precompilados. Los antiguos se ignoran hasta que ejecutes otra vez flashinfer download-kernels.',
        bullets: [
          'Mientras tanto los kernels se descargan o compilan al usarlos: las primeras llamadas son lentas.',
          'Un equipo sin conexión puede fallar al cargar kernels en ese estado.',
          'Un pip install flashinfer-cubin sin más trae la antigua 0.6.13 de PyPI.',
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
        label: '¿Qué es FlashInfer?',
        anchor: 'what-is-flashinfer',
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
            text: 'FlashInfer ofrece kernels de GPU para atención, multiplicación de matrices y mezcla de expertos en inferencia LLM.',
          },
          {
            type: 'plain-terms',
            text: 'Es la capa de cálculo rápido que motores como vLLM o SGLang pueden llamar en tarjetas NVIDIA.',
          },
        ],
        items: [
          'Versión actual: 0.7.8, publicada el 16 de diciembre de 2026; último cambio sustancial visto el 23 de diciembre de 2026.',
          'Licencia: Apache 2.0.',
          'Se listan GPU NVIDIA desde Turing (SM 7.5), con diferencias de funciones.',
          'El README cita a SGLang, vLLM y TensorRT-LLM entre sus usuarios.',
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
          'Sistema: la [página de instalación](https://docs.flashinfer.ai/installation.html) indica solo Linux, Python 3.11 a 3.14 y CUDA 12.9 o superior.',
          'GPU: se necesita una tarjeta NVIDIA; según el README no todas las funciones sirven en todas las arquitecturas.',
          'Actualizaciones: ejecuta de nuevo `flashinfer download-kernels` tras cada cambio de versión ([detalles](https://docs.flashinfer.ai/installation.html#upgrading)).',
          'Sin conexión: descarga antes los kernels, que por defecto ocupan varios GB.',
          'Lo que añade esta página: el paso de actualización, el paquete antiguo de PyPI y los límites del sistema juntos.',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: '¿Qué es FlashInfer?',
        content: [
          '**FlashInfer se define como biblioteca y generador de kernels para inferencia.** Una sola API cubre varios backends, entre ellos FlashAttention, cuDNN, CUTLASS y TensorRT-LLM.',
          'Sin los paquetes precompilados, los kernels se compilan o descargan en el primer uso.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Instala el paquete flashinfer-python, no flashinfer.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            Elemento: 'Código',
            Detalles: '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            Elemento: 'Instalación',
            Detalles: '`pip install flashinfer-python`',
          },
          {
            Elemento: 'Guía',
            Detalles: '[Instalación](https://docs.flashinfer.ai/installation.html)',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis; Apache 2.0',
          },
        ],
        note: 'Una biblioteca para quien ya trabaja con PyTorch y CUDA. No se encontró política de privacidad en la web.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente sale de las fuentes del proyecto; nada de ello se ha probado.**',
        ],
        items: [
          'Atención con caché KV paginada e irregular, con kernels de decodificación y prefill.',
          'Kernels de baja precisión FP8 y FP4.',
          'Kernels fusionados de mezcla de expertos y muestreo sin ordenación.',
          'Compatibilidad con CUDA graph y torch.compile según el proyecto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**FlashInfer se ejecuta en tu proceso de Python y en tu GPU.** Los kernels se descargan del índice de paquetes de FlashInfer, así que un equipo aislado debe prepararlos antes.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** desarrolladores de motores y kernels sobre hardware NVIDIA.',
          '**Encaja:** equipos que fijan su pila y prueban las actualizaciones.',
          '**No encaja:** Windows, Mac o AMD, ni quien solo quiere chatear.',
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
            'Aplicación': '[TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained)',
            'En qué se diferencia': 'La biblioteca de inferencia LLM de la propia NVIDIA.',
          },
          {
            'Aplicación': '[vLLM](/es/power-local-llm/vllm-explained)',
            'En qué se diferencia': 'Un motor completo que puede usar FlashInfer.',
          },
          {
            'Aplicación': '[SGLang](/es/power-local-llm/sglang-explained)',
            'En qué se diferencia': 'Otro motor de la lista de usuarios de FlashInfer.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a FlashInfer.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿FlashInfer es un servidor?',
            a: 'No. Es una biblioteca de kernels que llama un motor o tu propio código.',
          },
          {
            q: '¿Cómo compruebo los paquetes instalados?',
            a: 'La documentación indica flashinfer show-config, que muestra las versiones juntas.',
          },
          {
            q: '¿Con kernels antiguos los resultados salen mal?',
            a: 'La documentación dice que siguen siendo correctos; los antiguos solo se ignoran.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'FlashInfer es para quien trabaja cerca de la GPU. Trata los kernels como un segundo paquete que actualizar, y usa un motor listo si solo quieres ejecutar un modelo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — web del proyecto, leída el 25 de diciembre de 2026.',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README, licencia y tabla de GPU.',
          '[Installation](https://docs.flashinfer.ai/installation.html) — requisitos y reglas de actualización.',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — publicada el 16 de diciembre de 2026.',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — archivos del paquete y versiones de Python.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained) — La biblioteca de inferencia LLM de la propia NVIDIA.',
          '[vLLM](/es/power-local-llm/vllm-explained) — Un motor completo que puede usar FlashInfer.',
          '[SGLang](/es/power-local-llm/sglang-explained) — Otro motor de la lista de usuarios de FlashInfer.',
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
    title: 'Atualizar o FlashInfer não atualiza os kernels de GPU',
    seoTitle: 'Atualizar o FlashInfer não atualiza os kernels de GPU',
    intro: 'O FlashInfer é uma biblioteca e gerador de kernels sob Apache 2.0 para inferência de LLM em GPUs NVIDIA. Esta análise se baseia no [site do projeto](https://flashinfer.ai), na documentação, no repositório e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o FlashInfer.',
    metaDescription: 'O FlashInfer traz kernels de GPU para servir LLMs, mas atualizar o pacote não atualiza os kernels pré-compilados. Requisitos, limites e rivais.',
    twitterDescription: 'Análise do FlashInfer: o passo de atualização fácil de esquecer e os requisitos.',
    audience: 'Desenvolvedores que criam ou operam inferência de IA local em GPUs NVIDIA.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer Análise',
    targetKeywords: [
      'análise FlashInfer',
      'instalar FlashInfer',
      'atualizar FlashInfer',
      'FlashInfer download-kernels',
      'FlashInfer requisitos',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**O FlashInfer é uma peça para motores de inferência, não um app de chat.** **Após cada atualização, os kernels pré-compilados precisam ser reinstalados à parte.**',
    quickAnswerTop: {
      pt: {
        question: 'O que acontece com os kernels do FlashInfer após atualizar?',
        answer: 'A [página de instalação](https://docs.flashinfer.ai/installation.html) diz que atualizar o flashinfer-python não atualiza os kernels pré-compilados. Os antigos são ignorados até você rodar flashinfer download-kernels de novo.',
        bullets: [
          'Até lá os kernels são baixados ou compilados sob demanda: as primeiras chamadas ficam lentas.',
          'Uma máquina offline pode falhar ao carregar kernels nesse estado.',
          'Um simples pip install flashinfer-cubin baixa a antiga 0.6.13 do PyPI.',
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
        label: 'O que é o FlashInfer?',
        anchor: 'what-is-flashinfer',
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
            text: 'O FlashInfer oferece kernels de GPU para atenção, multiplicação de matrizes e mistura de especialistas na inferência de LLM.',
          },
          {
            type: 'plain-terms',
            text: 'É a camada de cálculo rápido que motores como vLLM ou SGLang podem chamar em placas NVIDIA.',
          },
        ],
        items: [
          'Versão atual: 0.7.8, lançada em 16 de dezembro de 2026; última mudança relevante vista em 23 de dezembro de 2026.',
          'Licença: Apache 2.0.',
          'São listadas GPUs NVIDIA a partir da Turing (SM 7.5), com diferenças de recursos.',
          'O README cita SGLang, vLLM e TensorRT-LLM entre os usuários.',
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
          'Sistema: a [página de instalação](https://docs.flashinfer.ai/installation.html) indica apenas Linux, Python 3.11 a 3.14 e CUDA 12.9 ou superior.',
          'GPU: é preciso uma placa NVIDIA; segundo o README, nem todo recurso funciona em todas as arquiteturas.',
          'Atualizações: rode `flashinfer download-kernels` de novo após cada atualização ([detalhes](https://docs.flashinfer.ai/installation.html#upgrading)).',
          'Offline: baixe os kernels antes; por padrão são vários GB.',
          'O que esta página acrescenta: o passo de atualização, o pacote antigo do PyPI e os limites do sistema juntos.',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: 'O que é o FlashInfer?',
        content: [
          '**O FlashInfer se descreve como biblioteca e gerador de kernels para inferência.** Uma única API cobre vários backends, como FlashAttention, cuDNN, CUTLASS e TensorRT-LLM.',
          'Sem os pacotes pré-compilados, os kernels são compilados ou baixados no primeiro uso.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale o pacote flashinfer-python, não o flashinfer.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            Item: 'Instalação',
            Detalhes: '`pip install flashinfer-python`',
          },
          {
            Item: 'Guia',
            Detalhes: '[Instalação](https://docs.flashinfer.ai/installation.html)',
          },
          {
            Item: 'Preço',
            Detalhes: 'Grátis; Apache 2.0',
          },
        ],
        note: 'Uma biblioteca para quem já trabalha com PyTorch e CUDA. Não encontramos política de privacidade no site.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem das fontes do projeto; nada foi testado.**',
        ],
        items: [
          'Atenção com cache KV paginado e irregular, com kernels de decodificação e prefill.',
          'Kernels de baixa precisão FP8 e FP4.',
          'Kernels fundidos de mistura de especialistas e amostragem sem ordenação.',
          'Compatibilidade com CUDA graph e torch.compile, segundo o projeto.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**O FlashInfer roda no seu processo Python e na sua GPU.** Os kernels vêm do índice de pacotes do FlashInfer, então uma máquina isolada precisa prepará-los antes.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve bem:** desenvolvedores de motores e kernels em hardware NVIDIA.',
          '**Serve bem:** equipes que fixam a pilha e testam atualizações.',
          '**Serve mal:** Windows, Mac ou AMD, e quem só quer conversar.',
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
            Aplicativo: '[TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained)',
            'Em que difere': 'A biblioteca de inferência de LLM da própria NVIDIA.',
          },
          {
            Aplicativo: '[vLLM](/pt/power-local-llm/vllm-explained)',
            'Em que difere': 'Um motor completo que pode usar o FlashInfer.',
          },
          {
            Aplicativo: '[SGLang](/pt/power-local-llm/sglang-explained)',
            'Em que difere': 'Outro motor citado entre os usuários do FlashInfer.',
          },
        ],
        note: 'Recursos e licenças mudam; verifique cada projeto. Nenhum foi testado contra o FlashInfer.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O FlashInfer é um servidor?',
            a: 'Não. É uma biblioteca de kernels chamada por um motor ou pelo seu código.',
          },
          {
            q: 'Como confiro os pacotes instalados?',
            a: 'A documentação indica flashinfer show-config, que mostra as versões lado a lado.',
          },
          {
            q: 'Com kernels antigos os resultados saem errados?',
            a: 'A documentação diz que continuam corretos; os antigos são apenas ignorados.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O FlashInfer é para quem trabalha perto da GPU. Trate os kernels como um segundo pacote a atualizar, e use um motor pronto se você só quer rodar um modelo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — site do projeto, lido em 25 de dezembro de 2026.',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README, licença e tabela de GPUs.',
          '[Installation](https://docs.flashinfer.ai/installation.html) — requisitos e regras de atualização.',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — lançada em 16 de dezembro de 2026.',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — arquivos do pacote e versões do Python.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained) — A biblioteca de inferência de LLM da própria NVIDIA.',
          '[vLLM](/pt/power-local-llm/vllm-explained) — Um motor completo que pode usar o FlashInfer.',
          '[SGLang](/pt/power-local-llm/sglang-explained) — Outro motor citado entre os usuários do FlashInfer.',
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
    title: 'FlashInferの更新ではGPUカーネルが更新されない',
    seoTitle: 'FlashInferの更新ではGPUカーネルが更新されない',
    intro: 'FlashInferは、NVIDIA GPU上のLLM推論向けのライブラリ兼カーネル生成ツール（Apache 2.0）です。本レビューは2026年12月25日に確認した[公式サイト](https://flashinfer.ai)、文書、リポジトリ、リリースに基づいています。PromptQuorumはFlashInferをインストールも検証もしていません。',
    metaDescription: 'FlashInferはLLM配信向けのGPUカーネル集ですが、パッケージを更新してもビルド済みカーネルは更新されません。要件、制限、代替を整理します。',
    twitterDescription: 'FlashInferレビュー：見落としやすい更新手順と必要な環境。',
    audience: 'NVIDIA GPUでローカルAI推論を開発・運用し、導入と更新の決まりを知りたい開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer レビュー',
    targetKeywords: [
      'FlashInfer レビュー',
      'FlashInfer インストール',
      'FlashInfer 更新',
      'FlashInfer download-kernels',
      'FlashInfer 要件',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**FlashInferは推論エンジンの部品で、チャットアプリではありません。** **更新のたびに、ビルド済みカーネルを別手順で入れ直す必要があります。**',
    quickAnswerTop: {
      ja: {
        question: '更新後、FlashInferのカーネルはどうなりますか？',
        answer: '[インストール文書](https://docs.flashinfer.ai/installation.html)によると、flashinfer-pythonを更新してもビルド済みカーネルは更新されません。flashinfer download-kernelsを再実行するまで古いものは無視されます。',
        bullets: [
          'その間は必要時にダウンロードやコンパイルが走り、初回呼び出しが遅くなります。',
          'オフラインの機器では読み込みに失敗することがあります。',
          'pip install flashinfer-cubinだけだとPyPIの古い0.6.13が入ります。',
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
        label: 'FlashInferとは',
        anchor: 'what-is-flashinfer',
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
            text: 'FlashInferはLLM推論のアテンション、行列積、Mixture of Experts向けのGPUカーネルを提供します。',
          },
          {
            type: 'plain-terms',
            text: 'vLLMやSGLangなどのエンジンがNVIDIAのカードで呼び出せる高速な計算層です。',
          },
        ],
        items: [
          '最新版は0.7.8（2026年12月16日公開）。実質的な最終更新は2026年12月23日に確認。',
          'ライセンス：Apache 2.0。',
          'NVIDIAのTuring（SM 7.5）以降が対象で、機能には差があります。',
          'READMEは利用例にSGLang、vLLM、TensorRT-LLMなどを挙げています。',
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
          'システム：[インストール文書](https://docs.flashinfer.ai/installation.html)はLinuxのみ、Python 3.11～3.14、CUDA 12.9以上としています。',
          'GPU：NVIDIAのカードが必要です。READMEによると全機能が全世代で動くわけではありません。',
          '更新：バージョンを上げるたびに`flashinfer download-kernels`を再実行してください（[詳細](https://docs.flashinfer.ai/installation.html#upgrading)）。',
          'オフライン：カーネルを事前に取得してください。既定では数GBになります。',
          'このページの追加情報：更新手順、PyPIの古いパッケージ、システム要件をまとめています。',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: 'FlashInferとは',
        content: [
          '**FlashInferは推論向けのライブラリ兼カーネル生成ツールを名乗っています。** FlashAttention、cuDNN、CUTLASS、TensorRT-LLMなど複数のバックエンドを1つのAPIで扱います。',
          'ビルド済みのホイールがない場合、カーネルは初回使用時にコンパイルまたは取得されます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストールするのはflashinferではなくflashinfer-pythonです。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            '項目': 'ソース',
            '内容': '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            '項目': 'インストール',
            '内容': '`pip install flashinfer-python`',
          },
          {
            '項目': 'ガイド',
            '内容': '[インストール](https://docs.flashinfer.ai/installation.html)',
          },
          {
            '項目': '価格',
            '内容': '無料（Apache 2.0）',
          },
        ],
        note: 'PyTorchとCUDAに慣れた開発者向けのライブラリです。サイトにプライバシーポリシーは見当たりませんでした。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できる機能',
        content: [
          '**以下はプロジェクトの資料に基づくもので、当サイトでは検証していません。**',
        ],
        items: [
          'ページ型と可変長のKVキャッシュに対するアテンション（デコードとプリフィル）。',
          'FP8とFP4の低精度カーネル。',
          '融合型のMoEカーネルとソート不要のサンプリング。',
          'プロジェクトはCUDA graphとtorch.compileへの対応を掲げています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**FlashInferは自分のPythonプロセスとGPU上で動きます。** カーネルはFlashInferのパッケージ配布元から取得するため、隔離環境では事前の準備が必要です。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人、向かない人',
        items: [
          '**向いている：**NVIDIA機でエンジンやカーネルを開発する人。',
          '**向いている：**配信基盤の版を固定し、更新を検証するチーム。',
          '**向かない：**Windows、Mac、AMDの利用者や、チャットしたいだけの人。',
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
            'アプリ': '[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained)',
            '違い': 'NVIDIA自身のLLM推論ライブラリ。',
          },
          {
            'アプリ': '[vLLM](/ja/power-local-llm/vllm-explained)',
            '違い': 'FlashInferを利用できる配信エンジン一式。',
          },
          {
            'アプリ': '[SGLang](/ja/power-local-llm/sglang-explained)',
            '違い': 'FlashInferの利用例に挙がる別の配信エンジン。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。FlashInferとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'FlashInferはサーバーですか？',
            a: 'いいえ。エンジンや自作コードが呼び出すカーネルライブラリです。',
          },
          {
            q: '入っているホイールの確認方法は？',
            a: '文書ではflashinfer show-configで各版を並べて確認できるとしています。',
          },
          {
            q: '古いホイールだと結果は誤りますか？',
            a: '文書によれば結果は正しいままで、古いホイールが無視されるだけです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'FlashInferはGPUに近い層で作業する人向けです。カーネルは別に更新する2つ目のパッケージと考え、モデルを動かすだけなら完成済みのエンジンを使ってください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — 公式サイト（2026年12月25日確認）。',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README、ライセンス、GPU一覧。',
          '[Installation](https://docs.flashinfer.ai/installation.html) — 要件と更新の決まり。',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — 2026年12月16日公開。',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — 配布ファイルとPythonの対応範囲。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained) — NVIDIA自身のLLM推論ライブラリ。',
          '[vLLM](/ja/power-local-llm/vllm-explained) — FlashInferを利用できる配信エンジン一式。',
          '[SGLang](/ja/power-local-llm/sglang-explained) — FlashInferの利用例に挙がる別の配信エンジン。',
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
    title: '升级 FlashInfer 不会同时升级 GPU 内核包',
    seoTitle: '升级 FlashInfer 不会同时升级 GPU 内核包',
    intro: 'FlashInfer 是面向 NVIDIA GPU 大模型推理的内核库与内核生成器，采用 Apache 2.0 许可。本评测依据 2026年12月25日查阅的[项目网站](https://flashinfer.ai)、文档、代码仓库和版本发布；PromptQuorum 未安装或测试过 FlashInfer。',
    metaDescription: 'FlashInfer 为大模型服务提供 GPU 内核，但升级 Python 包并不会升级预编译内核。本文梳理运行要求、限制、离线部署时的注意事项以及可替代的方案。',
    twitterDescription: 'FlashInfer 评测：容易漏掉的升级步骤与运行要求。',
    audience: '在 NVIDIA GPU 上开发或运维本地AI推理、需要了解安装和升级规则的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer 评测',
    targetKeywords: [
      'FlashInfer 评测',
      'FlashInfer 安装',
      'FlashInfer 升级',
      'FlashInfer download-kernels',
      'FlashInfer 要求',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**FlashInfer 是推理引擎的底层组件，不是聊天应用。** **每次升级后，预编译内核包都需要单独重装。**',
    quickAnswerTop: {
      zh: {
        question: '升级后 FlashInfer 的内核会怎样？',
        answer: '[安装页面](https://docs.flashinfer.ai/installation.html)说明，升级 flashinfer-python 不会升级预编译内核包。在重新运行 flashinfer download-kernels 之前，旧包会被忽略。',
        bullets: [
          '在此期间内核按需下载或编译，首次调用较慢。',
          '离线机器在这种状态下可能无法加载内核。',
          '直接 pip install flashinfer-cubin 会装到 PyPI 上的旧版 0.6.13。',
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
        label: '什么是 FlashInfer？',
        anchor: 'what-is-flashinfer',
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
            text: 'FlashInfer 为大模型推理中的注意力、矩阵乘法和专家混合运算提供 GPU 内核。',
          },
          {
            type: 'plain-terms',
            text: '它是 vLLM、SGLang 等引擎在 NVIDIA 显卡上可调用的高速计算层。',
          },
        ],
        items: [
          '当前版本：0.7.8，2026年12月16日发布；实质性改动最后见于 2026年12月23日。',
          '许可证：Apache 2.0。',
          '列出的 NVIDIA GPU 从 Turing（SM 7.5）起，功能支持有差异。',
          'README 将 SGLang、vLLM、TensorRT-LLM 等列为使用方。',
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
          '系统：[安装页面](https://docs.flashinfer.ai/installation.html)写明仅支持 Linux、Python 3.11 至 3.14、CUDA 12.9 及以上。',
          'GPU：需要 NVIDIA 显卡；README 指出并非所有功能在每种架构上都可用。',
          '升级：每次更新后重新运行 `flashinfer download-kernels`（[详情](https://docs.flashinfer.ai/installation.html#upgrading)）。',
          '离线：需提前下载内核包，默认体积达数 GB。',
          '本页补充：把升级步骤、PyPI 旧包和系统限制放在一处。',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: '什么是 FlashInfer？',
        content: [
          '**FlashInfer 自称是用于推理的内核库和内核生成器。** 它用一套 API 覆盖 FlashAttention、cuDNN、CUTLASS、TensorRT-LLM 等多个后端。',
          '未安装预编译包时，内核会在首次使用时编译或下载。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**要安装的是 flashinfer-python，而不是 flashinfer。**',
        ],
        columns: [
          '项目',
          '详情',
        ],
        rows: [
          {
            '项目': '官网',
            '详情': '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            '项目': '源代码',
            '详情': '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            '项目': '安装',
            '详情': '`pip install flashinfer-python`',
          },
          {
            '项目': '指南',
            '详情': '[安装说明](https://docs.flashinfer.ai/installation.html)',
          },
          {
            '项目': '价格',
            '详情': '免费；Apache 2.0',
          },
        ],
        note: '面向熟悉 PyTorch 和 CUDA 的开发者。官网未找到隐私政策页面。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容来自项目自身资料，本站均未测试。**',
        ],
        items: [
          '分页与不规则 KV 缓存上的注意力，含解码和预填充内核。',
          'FP8 与 FP4 低精度内核。',
          '融合的专家混合内核和无需排序的采样。',
          '项目称兼容 CUDA graph 与 torch.compile。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**FlashInfer 在你自己的 Python 进程和 GPU 上运行。** 内核从 FlashInfer 的软件包索引下载，隔离网络中的机器需要事先准备。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁，不适合谁',
        items: [
          '**适合：**在 NVIDIA 硬件上开发引擎或内核的人。',
          '**适合：**固定服务版本并测试升级的团队。',
          '**不适合：**Windows、Mac、AMD 用户，或只想聊天的人。',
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
            '应用': '[TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained)',
            '区别': 'NVIDIA 自家的大模型推理库。',
          },
          {
            '应用': '[vLLM](/zh/power-local-llm/vllm-explained)',
            '区别': '可以调用 FlashInfer 的完整服务引擎。',
          },
          {
            '应用': '[SGLang](/zh/power-local-llm/sglang-explained)',
            '区别': 'FlashInfer 使用方列表中的另一款引擎。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。本站未将它们与 FlashInfer 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'FlashInfer 是服务器吗？',
            a: '不是。它是内核库，由推理引擎或你自己的代码调用。',
          },
          {
            q: '如何核对已安装的内核包？',
            a: '文档建议用 flashinfer show-config 对照各个版本。',
          },
          {
            q: '用旧内核包结果会出错吗？',
            a: '文档称结果仍然正确，只是旧包被忽略。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'FlashInfer 适合贴近 GPU 做开发的人。请把内核包当作第二个需要升级的软件包；如果只想运行模型，直接使用现成的推理引擎。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — 项目网站，2026年12月25日查阅。',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README、许可证和 GPU 表。',
          '[Installation](https://docs.flashinfer.ai/installation.html) — 运行要求与升级规则。',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — 2026年12月16日发布。',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — 软件包文件与 Python 版本范围。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained) — NVIDIA 自家的大模型推理库。',
          '[vLLM](/zh/power-local-llm/vllm-explained) — 可以调用 FlashInfer 的完整服务引擎。',
          '[SGLang](/zh/power-local-llm/sglang-explained) — FlashInfer 使用方列表中的另一款引擎。',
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
    title: 'ترقية FlashInfer لا ترقّي أنوية GPU المبنية مسبقًا',
    seoTitle: 'ترقية FlashInfer لا ترقّي أنوية GPU المبنية مسبقًا',
    intro: 'FlashInfer مكتبة ومولّد أنوية برخصة Apache 2.0 لاستدلال النماذج اللغوية على معالجات NVIDIA. تستند هذه المراجعة إلى [موقع المشروع](https://flashinfer.ai) ووثائقه ومستودعه وإصداراته، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة FlashInfer ولم تختبرها.',
    metaDescription: 'يوفر FlashInfer أنوية GPU لخدمة النماذج، لكن ترقية الحزمة لا ترقّي الأنوية المبنية مسبقًا. المتطلبات والقيود والبدائل.',
    twitterDescription: 'مراجعة FlashInfer: خطوة الترقية التي يسهل نسيانها ومتطلبات التشغيل.',
    audience: 'المطورون الذين يبنون أو يشغّلون استدلال ذكاء اصطناعي محلي على معالجات NVIDIA.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer مراجعة',
    targetKeywords: [
      'مراجعة FlashInfer',
      'تثبيت FlashInfer',
      'ترقية FlashInfer',
      'FlashInfer download-kernels',
      'متطلبات FlashInfer',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**FlashInfer لبنة لمحركات الاستدلال وليست تطبيق دردشة.** **بعد كل ترقية تحتاج الأنوية المبنية مسبقًا إلى إعادة تثبيت منفصلة.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا يحدث لأنوية FlashInfer بعد الترقية؟',
        answer: 'تذكر [صفحة التثبيت](https://docs.flashinfer.ai/installation.html) أن ترقية flashinfer-python لا ترقّي حزم الأنوية المبنية مسبقًا، وتُتجاهل القديمة حتى تعيد تشغيل flashinfer download-kernels.',
        bullets: [
          'خلال ذلك تُنزَّل الأنوية أو تُترجم عند الطلب فتبطؤ الاستدعاءات الأولى.',
          'قد يفشل جهاز بلا اتصال في تحميل الأنوية في هذه الحالة.',
          'الأمر pip install flashinfer-cubin وحده يجلب الإصدار القديم 0.6.13 من PyPI.',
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
        label: 'ما هو FlashInfer؟',
        anchor: 'what-is-flashinfer',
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
            text: 'يوفر FlashInfer أنوية GPU لعمليات الانتباه وضرب المصفوفات ومزيج الخبراء في استدلال النماذج.',
          },
          {
            type: 'plain-terms',
            text: 'هو طبقة الحساب السريعة التي تستدعيها محركات مثل vLLM وSGLang على بطاقات NVIDIA.',
          },
        ],
        items: [
          'الإصدار الحالي 0.7.8 بتاريخ 16 ديسمبر 2026، وآخر تغيير جوهري رُصد في 23 ديسمبر 2026.',
          'الرخصة: Apache 2.0.',
          'تشمل القائمة معالجات NVIDIA من Turing ‏(SM 7.5) فما بعد، مع اختلاف الميزات.',
          'يذكر ملف README أن SGLang وvLLM وTensorRT-LLM من مستخدميه.',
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
          'النظام: تذكر [صفحة التثبيت](https://docs.flashinfer.ai/installation.html) Linux فقط، وPython من 3.11 إلى 3.14، وCUDA 12.9 أو أحدث.',
          'المعالج: تلزم بطاقة NVIDIA، ووفق README لا تعمل كل الميزات على كل بنية.',
          'الترقية: أعد تشغيل `flashinfer download-kernels` بعد كل تحديث ([التفاصيل](https://docs.flashinfer.ai/installation.html#upgrading)).',
          'دون اتصال: نزّل حزم الأنوية مسبقًا، وحجمها افتراضيًا عدة غيغابايت.',
          'ما تضيفه هذه الصفحة: خطوة الترقية وحزمة PyPI القديمة وقيود النظام في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: 'ما هو FlashInfer؟',
        content: [
          '**يصف FlashInfer نفسه بأنه مكتبة ومولّد أنوية للاستدلال.** تغطي واجهة واحدة عدة خلفيات منها FlashAttention وcuDNN وCUTLASS وTensorRT-LLM.',
          'من دون الحزم المبنية مسبقًا تُترجم الأنوية أو تُنزَّل عند أول استخدام.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**ثبّت الحزمة flashinfer-python وليس flashinfer.**',
        ],
        columns: [
          'العنصر',
          'التفاصيل',
        ],
        rows: [
          {
            'العنصر': 'الموقع',
            'التفاصيل': '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            'العنصر': 'المصدر',
            'التفاصيل': '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            'العنصر': 'التثبيت',
            'التفاصيل': '`pip install flashinfer-python`',
          },
          {
            'العنصر': 'الدليل',
            'التفاصيل': '[التثبيت](https://docs.flashinfer.ai/installation.html)',
          },
          {
            'العنصر': 'السعر',
            'التفاصيل': 'مجاني؛ Apache 2.0',
          },
        ],
        note: 'مكتبة للمطورين المتمرسين على PyTorch وCUDA. لم نعثر على صفحة سياسة خصوصية في الموقع.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مأخوذ من مصادر المشروع نفسه، ولم يُختبر أي منه.**',
        ],
        items: [
          'انتباه على ذاكرة KV مقسمة إلى صفحات أو غير منتظمة، مع أنوية فك الترميز والتعبئة المسبقة.',
          'أنوية دقة منخفضة FP8 وFP4.',
          'أنوية مدمجة لمزيج الخبراء وأخذ عينات دون فرز.',
          'توافق مع CUDA graph وtorch.compile وفق المشروع.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**يعمل FlashInfer داخل عملية Python لديك على معالجك.** تأتي الأنوية من فهرس حزم FlashInfer، لذا يحتاج الجهاز المعزول إلى تجهيزها مسبقًا.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**مناسب:** لمطوري المحركات والأنوية على عتاد NVIDIA.',
          '**مناسب:** للفرق التي تثبّت إصدار حزمتها وتختبر الترقيات.',
          '**غير مناسب:** لمستخدمي Windows أو Mac أو AMD أو لمن يريد الدردشة فقط.',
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
            'التطبيق': '[TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained)',
            'وجه الاختلاف': 'مكتبة استدلال النماذج الخاصة بشركة NVIDIA.',
          },
          {
            'التطبيق': '[vLLM](/ar/power-local-llm/vllm-explained)',
            'وجه الاختلاف': 'محرك خدمة كامل يمكنه استخدام FlashInfer.',
          },
          {
            'التطبيق': '[SGLang](/ar/power-local-llm/sglang-explained)',
            'وجه الاختلاف': 'محرك خدمة آخر ضمن قائمة مستخدمي FlashInfer.',
          },
        ],
        note: 'تتغير الميزات والتراخيص، فراجع كل مشروع. لم يُختبر أي منها مقارنةً بـ FlashInfer.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل FlashInfer خادم؟',
            a: 'لا. إنه مكتبة أنوية يستدعيها محرك أو شيفرتك.',
          },
          {
            q: 'كيف أتحقق من الحزم المثبتة؟',
            a: 'تشير الوثائق إلى flashinfer show-config الذي يعرض الإصدارات جنبًا إلى جنب.',
          },
          {
            q: 'هل تصبح النتائج خاطئة مع أنوية قديمة؟',
            a: 'تقول الوثائق إن النتائج تبقى صحيحة وتُتجاهل الحزم القديمة فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'FlashInfer لمن يعمل قريبًا من المعالج. اعتبر الأنوية حزمة ثانية تحتاج إلى ترقية، واستخدم محركًا جاهزًا إذا أردت تشغيل نموذج فقط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — موقع المشروع، قُرئ في 25 ديسمبر 2026.',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — ملف README والرخصة وجدول المعالجات.',
          '[Installation](https://docs.flashinfer.ai/installation.html) — المتطلبات وقواعد الترقية.',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — صدر في 16 ديسمبر 2026.',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — ملفات الحزمة وإصدارات Python.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained) — مكتبة استدلال النماذج الخاصة بشركة NVIDIA.',
          '[vLLM](/ar/power-local-llm/vllm-explained) — محرك خدمة كامل يمكنه استخدام FlashInfer.',
          '[SGLang](/ar/power-local-llm/sglang-explained) — محرك خدمة آخر ضمن قائمة مستخدمي FlashInfer.',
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
    title: 'FlashInfer를 올려도 GPU 커널은 따라오지 않습니다',
    seoTitle: 'FlashInfer를 올려도 GPU 커널은 따라오지 않습니다',
    intro: 'FlashInfer는 NVIDIA GPU에서 LLM 추론을 위한 커널 라이브러리이자 커널 생성기(Apache 2.0)입니다. 이 리뷰는 2026년 12월 25일에 확인한 [프로젝트 웹사이트](https://flashinfer.ai), 문서, 저장소, 릴리스를 바탕으로 하며, PromptQuorum은 FlashInfer를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'FlashInfer는 LLM 서빙용 GPU 커널을 제공하지만 패키지를 업그레이드해도 사전 빌드 커널은 갱신되지 않습니다. 요구 사항, 제한, 대안을 정리합니다.',
    twitterDescription: 'FlashInfer 리뷰: 놓치기 쉬운 업그레이드 단계와 실행 조건.',
    audience: 'NVIDIA GPU에서 로컬 AI 추론을 개발하거나 운영하며 설치·업그레이드 규칙이 필요한 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'FlashInfer 리뷰',
    targetKeywords: [
      'FlashInfer 리뷰',
      'FlashInfer 설치',
      'FlashInfer 업그레이드',
      'FlashInfer download-kernels',
      'FlashInfer 요구 사양',
      'flashinfer-cubin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA Turing SM 7.5 and later',
      'RTX 50 series',
      'DGX Spark',
    ],
    leadAnswerBlock: '**FlashInfer는 서빙 엔진의 부품이며 채팅 앱이 아닙니다.** **업그레이드할 때마다 사전 빌드 커널을 별도로 다시 설치해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: '업그레이드하면 FlashInfer 커널은 어떻게 됩니까?',
        answer: '[설치 문서](https://docs.flashinfer.ai/installation.html)에 따르면 flashinfer-python을 올려도 사전 빌드 커널 패키지는 갱신되지 않습니다. flashinfer download-kernels를 다시 실행할 때까지 이전 패키지는 무시됩니다.',
        bullets: [
          '그동안 커널을 필요할 때 내려받거나 컴파일하므로 첫 호출이 느립니다.',
          '오프라인 장비는 이 상태에서 커널을 불러오지 못할 수 있습니다.',
          'pip install flashinfer-cubin만 실행하면 PyPI의 오래된 0.6.13이 설치됩니다.',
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
        label: 'FlashInfer란 무엇입니까?',
        anchor: 'what-is-flashinfer',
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
            text: 'FlashInfer는 LLM 추론의 어텐션, 행렬 곱, 전문가 혼합 연산용 GPU 커널을 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: 'vLLM, SGLang 같은 엔진이 NVIDIA 카드에서 호출할 수 있는 고속 연산 계층입니다.',
          },
        ],
        items: [
          '현재 버전은 0.7.8(2026년 12월 16일 출시)이며, 실질적인 마지막 변경은 2026년 12월 23일에 확인했습니다.',
          '라이선스: Apache 2.0.',
          'NVIDIA Turing(SM 7.5) 이후가 대상이며 기능 지원에는 차이가 있습니다.',
          'README는 SGLang, vLLM, TensorRT-LLM 등을 사용처로 꼽습니다.',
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
          '시스템: [설치 문서](https://docs.flashinfer.ai/installation.html)는 Linux 전용, Python 3.11~3.14, CUDA 12.9 이상이라고 밝힙니다.',
          'GPU: NVIDIA 카드가 필요하며, README에 따르면 모든 기능이 모든 아키텍처에서 동작하지는 않습니다.',
          '업그레이드: 버전을 올릴 때마다 `flashinfer download-kernels`를 다시 실행하십시오([자세히](https://docs.flashinfer.ai/installation.html#upgrading)).',
          '오프라인: 커널을 미리 받아 두십시오. 기본 설정에서는 수 GB입니다.',
          '이 페이지가 더하는 것: 업그레이드 단계, 오래된 PyPI 패키지, 시스템 제한을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-flashinfer',
        title: 'FlashInfer란 무엇입니까?',
        content: [
          '**FlashInfer는 스스로를 추론용 커널 라이브러리이자 생성기라고 설명합니다.** FlashAttention, cuDNN, CUTLASS, TensorRT-LLM 등 여러 백엔드를 하나의 API로 다룹니다.',
          '사전 빌드 패키지가 없으면 커널을 처음 쓸 때 컴파일하거나 내려받습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**설치할 패키지는 flashinfer가 아니라 flashinfer-python입니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[flashinfer.ai](https://flashinfer.ai)',
          },
          {
            '항목': '소스',
            '내용': '[github.com/flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer)',
          },
          {
            '항목': '설치',
            '내용': '`pip install flashinfer-python`',
          },
          {
            '항목': '안내',
            '내용': '[설치 문서](https://docs.flashinfer.ai/installation.html)',
          },
          {
            '항목': '가격',
            '내용': '무료, Apache 2.0',
          },
        ],
        note: 'PyTorch와 CUDA에 익숙한 개발자를 위한 라이브러리입니다. 웹사이트에서 개인정보처리방침 페이지를 찾지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 프로젝트 자체 자료에 근거하며, 직접 시험하지 않았습니다.**',
        ],
        items: [
          '페이지형·가변 길이 KV 캐시 어텐션(디코드와 프리필 커널 포함).',
          'FP8·FP4 저정밀 커널.',
          '융합된 전문가 혼합 커널과 정렬 없는 샘플링.',
          '프로젝트가 밝힌 CUDA graph·torch.compile 호환.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**FlashInfer는 사용자의 Python 프로세스와 GPU에서 실행됩니다.** 커널은 FlashInfer 패키지 색인에서 받으므로 격리된 장비는 미리 준비해야 합니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 적합하지 않은 사용자',
        items: [
          '**적합:** NVIDIA 하드웨어에서 엔진·커널을 개발하는 사람.',
          '**적합:** 서빙 스택 버전을 고정하고 업그레이드를 검증하는 팀.',
          '**부적합:** Windows·Mac·AMD 사용자나 채팅만 원하는 사람.',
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
            '앱': '[TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained)',
            '차이점': 'NVIDIA의 자체 LLM 추론 라이브러리.',
          },
          {
            '앱': '[vLLM](/ko/power-local-llm/vllm-explained)',
            '차이점': 'FlashInfer를 사용할 수 있는 완성형 서빙 엔진.',
          },
          {
            '앱': '[SGLang](/ko/power-local-llm/sglang-explained)',
            '차이점': 'FlashInfer 사용처로 언급되는 또 다른 엔진.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트를 확인하십시오. FlashInfer와 비교 시험한 적은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'FlashInfer는 서버입니까?',
            a: '아닙니다. 엔진이나 직접 작성한 코드가 호출하는 커널 라이브러리입니다.',
          },
          {
            q: '설치된 패키지는 어떻게 확인합니까?',
            a: '문서는 flashinfer show-config로 버전을 나란히 확인하라고 안내합니다.',
          },
          {
            q: '오래된 커널이면 결과가 틀립니까?',
            a: '문서에 따르면 결과는 정확하며 이전 패키지만 무시됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'FlashInfer는 GPU 가까이에서 작업하는 사람을 위한 것입니다. 커널을 따로 올려야 하는 두 번째 패키지로 관리하고, 모델만 돌리려면 완성된 서빙 엔진을 쓰십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[flashinfer.ai](https://flashinfer.ai) — 프로젝트 웹사이트, 2026년 12월 25일 확인.',
          '[flashinfer-ai/flashinfer](https://github.com/flashinfer-ai/flashinfer) — README, 라이선스, GPU 표.',
          '[Installation](https://docs.flashinfer.ai/installation.html) — 요구 사항과 업그레이드 규칙.',
          '[Release v0.7.8](https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8) — 2026년 12월 16일 출시.',
          '[PyPI](https://pypi.org/project/flashinfer-python/) — 패키지 파일과 Python 지원 범위.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained) — NVIDIA의 자체 LLM 추론 라이브러리.',
          '[vLLM](/ko/power-local-llm/vllm-explained) — FlashInfer를 사용할 수 있는 완성형 서빙 엔진.',
          '[SGLang](/ko/power-local-llm/sglang-explained) — FlashInfer 사용처로 언급되는 또 다른 엔진.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
