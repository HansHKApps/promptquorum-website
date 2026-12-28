// Power Local LLM — FeatureAppPost review: llm-d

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
    title: 'llm-d Review: Kubernetes LLM Serving Across Accelerators',
    seoTitle: 'llm-d Review: Kubernetes LLM Serving Across Accelerators',
    intro: 'llm-d is an Apache-2.0 stack for distributed LLM inference on Kubernetes, a Cloud Native Computing Foundation sandbox project. This review is based on the [project website](https://llm-d.ai), its documentation, repository and releases, read on 25 December 2026; PromptQuorum has not installed or tested llm-d.',
    metaDescription: 'llm-d is cluster software for serving models on your own Kubernetes cluster across accelerators. The default quickstart targets 4 NVIDIA GPUs.',
    twitterDescription: 'llm-d is cluster software for serving models on your own Kubernetes cluster across accelerators. The default quickstart targets 4 NVIDIA GPUs.',
    audience: 'Platform engineers who want to serve local AI models at scale and need to know the hardware and operating requirements first.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'llm-d review',
    targetKeywords: [
      'llm-d review',
      'llm-d requirements',
      'llm-d quickstart',
      'llm-d kubernetes',
      'llm-d vllm',
      'distributed llm inference',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    originalSource: 'https://llm-d.ai',
    nugget: {"angle": "cluster software for serving models on your own Kubernetes cluster across accelerators", "fact": "llm-d is cluster software for serving models across accelerators on your own Kubernetes cluster; the default quickstart expects 4 NVIDIA GPUs.", "sourceUrl": "https://llm-d.ai/docs/getting-started/quickstart", "readDate": "2026-12-25"},
    leadAnswerBlock: '**llm-d is cluster software for serving models across accelerators, not a desktop app.** **Its default quickstart expects 4 NVIDIA GPUs, with 8 CPUs and 96 GiB of memory per model replica.**',
    quickAnswerTop: {
      en: {
        question: 'What hardware does the llm-d quickstart need?',
        answer: 'The [quickstart](https://llm-d.ai/docs/getting-started/quickstart) default is 2 replicas with 2 GPUs each, so 4 NVIDIA GPUs, using H100 80 GB as reference hardware. It deploys Qwen/Qwen3-32B.',
        bullets: [
          'You can reduce replicas and tensor parallelism for a smaller NVIDIA setup.',
          'A CPU configuration with the smaller Qwen3-1.7B model is also documented.',
          'You need kubectl, Helm and a Hugging Face token stored as a secret.',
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
        label: 'Before You Install llm-d',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is llm-d?',
        anchor: 'what-is-llm-d',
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
            text: 'llm-d is an open source layer above vLLM and SGLang that routes, scales and operates LLM serving on Kubernetes.',
          },
          {
            type: 'plain-terms',
            text: 'You already have a cluster with accelerators; llm-d spreads model requests across it and keeps the service running.',
          },
        ],
        items: [
          'Current version: 1.1.0, released 7 December 2026; last repository change seen 24 December 2026.',
          'Licence: Apache 2.0; CNCF sandbox project.',
          'Model servers: vLLM and SGLang.',
          'Founders named by the project: Red Hat, Google Cloud, IBM Research, CoreWeave and NVIDIA.',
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
        title: 'Before You Install llm-d',
        content: '**Check these points before you choose it.**',
        items: [
          'Hardware: the default [quickstart](https://llm-d.ai/docs/getting-started/quickstart) needs 4 NVIDIA GPUs and 96 GiB memory per replica.',
          'Drivers: the [accelerator page](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) says the default images use CUDA 13.0, which needs driver R580 or newer in the normal case.',
          'Macs: the accelerator table has no Apple Silicon entry.',
          'Security: [advisories](https://github.com/llm-d/llm-d/security/advisories) of 10 December 2026 include a critical one for the batch gateway, listed as fixed in 1.1.0.',
          'What this page adds: the hardware floor, the driver rule and the fixed versions in one place.',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'What Is llm-d?',
        content: [
          '**llm-d describes itself as a distributed inference serving stack for production deployments on Kubernetes.** It adds routing and operations above model servers such as vLLM and SGLang.',
          'The project publishes tested deployment recipes, which it calls well-lit paths, as guides and Helm charts.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Clone the repository at the release branch and follow the quickstart with kubectl and Helm.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[llm-d.ai](https://llm-d.ai)',
          },
          {
            Item: 'Source',
            Details: '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), branch release-1.1',
          },
          {
            Item: 'Tools',
            Details: 'kubectl and helm',
          },
          {
            Item: 'Guide',
            Details: '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            Item: 'Price',
            Details: 'Free; Apache 2.0',
          },
          {
            Item: 'Privacy policy',
            Details: '[Privacy policy](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'This is a multi-step setup for people who operate Kubernetes; there is no installer.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project documentation and repository; none of it was tested.**',
        ],
        items: [
          'Prefix-cache and load-aware request routing.',
          'Tiered KV cache offloading to CPU memory or disk.',
          'Prefill and decode disaggregation and wide expert parallelism for large models.',
          'Autoscaling, priority and fairness controls and OpenAI-compatible batch processing.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**Models and requests run on the cluster you operate.** The quickstart downloads model weights from Hugging Face with your token; where the cluster runs, your own hardware or a cloud, decides where prompts are processed.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** platform teams serving many users on a multi-GPU cluster.',
          '**Good fit:** organisations standardised on Kubernetes and vLLM or SGLang.',
          '**Poor fit:** a single home PC or a Mac.',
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
            App: '[NVIDIA Dynamo](/power-local-llm/dynamo-review)',
            'Where it differs': 'NVIDIA’s framework for datacenter-scale distributed inference.',
          },
          {
            App: '[KServe](/power-local-llm/kserve-review)',
            'Where it differs': 'A general model-serving platform for Kubernetes.',
          },
          {
            App: '[LLMKube](/power-local-llm/llmkube-review)',
            'Where it differs': 'A Kubernetes operator that also lists Apple Silicon.',
          },
          {
            App: '[GPUStack](/power-local-llm/gpustack-review)',
            'Where it differs': 'A GPU cluster manager for on-premises local models.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against llm-d.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is llm-d a model?',
            a: 'No. It is serving software; the models, for example Qwen or gpt-oss, are downloaded separately.',
          },
          {
            q: 'Does it need NVIDIA GPUs?',
            a: 'No. The accelerator page also lists AMD, Intel XPU, Google TPU, x86 CPU and several other vendors, with NVIDIA as the default in the guides.',
          },
          {
            q: 'Can I try it without a large cluster?',
            a: 'The CPU configuration with a small model lowers the bar, but it still runs on Kubernetes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'llm-d is aimed at teams that already run Kubernetes and need to get more out of several accelerators. For one machine it is far more than you need; start with a runtime such as Ollama or a single vLLM server instead.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[llm-d.ai](https://llm-d.ai) — project website, read 25 December 2026.',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, releases and licence.',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — hardware and setup steps.',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — supported accelerators and drivers.',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — released 7 December 2026.',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — published advisories.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[NVIDIA Dynamo](/power-local-llm/dynamo-review) — NVIDIA’s framework for datacenter-scale distributed inference.',
          '[KServe](/power-local-llm/kserve-review) — A general model-serving platform for Kubernetes.',
          '[LLMKube](/power-local-llm/llmkube-review) — A Kubernetes operator that also lists Apple Silicon.',
          '[GPUStack](/power-local-llm/gpustack-review) — A GPU cluster manager for on-premises local models.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'llm-d Review: Kubernetes LLM Serving Across Accelerators',
      description: 'llm-d is cluster software for serving models on your own Kubernetes cluster across accelerators. The default quickstart targets 4 NVIDIA GPUs.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-d-review',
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
        audienceType: 'Platform engineers running local AI models on their own Kubernetes clusters',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'llm-d',
        },
        {
          '@type': 'Thing',
          name: 'vLLM',
        },
        {
          '@type': 'Thing',
          name: 'Kubernetes',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/llm-d-review',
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
          name: 'llm-d Review',
          item: 'https://www.promptquorum.com/power-local-llm/llm-d-review',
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
    title: 'llm-d im Check: LLM-Serving auf Kubernetes mit GPUs',
    seoTitle: 'llm-d im Check: LLM-Serving auf Kubernetes mit GPUs',
    intro: 'llm-d ist ein Stack unter Apache 2.0 für verteilte LLM-Inferenz auf Kubernetes, ein Sandbox-Projekt der Cloud Native Computing Foundation. Diese Rezension stützt sich auf die [Projektwebsite](https://llm-d.ai), Dokumentation, Repository und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat llm-d weder installiert noch getestet.',
    metaDescription: 'llm-d ist Cluster-Software, die Modelle auf Ihrem Kubernetes-Cluster über mehrere Beschleuniger bereitstellt. Der Quickstart zielt auf 4 NVIDIA-GPUs.',
    twitterDescription: 'llm-d ist Cluster-Software, die Modelle auf Ihrem Kubernetes-Cluster über mehrere Beschleuniger bereitstellt. Der Quickstart zielt auf 4 NVIDIA-GPUs.',
    audience: 'Plattform-Ingenieure, die lokale KI-Modelle skaliert bereitstellen und Hardware- und Betriebsanforderungen vorab kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'llm-d Test',
    targetKeywords: [
      'llm-d Test',
      'llm-d Anforderungen',
      'llm-d Schnellstart',
      'llm-d kubernetes',
      'llm-d vllm',
      'verteilte llm inferenz',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**llm-d ist Cluster-Software zum Bereitstellen von Modellen auf Beschleunigern, keine Desktop-App.** **Der Standard-Schnellstart erwartet 4 NVIDIA-GPUs, je Modellreplik 8 CPUs und 96 GiB Speicher.**',
    quickAnswerTop: {
      de: {
        question: 'Welche Hardware braucht der llm-d-Schnellstart?',
        answer: 'Standard im [Schnellstart](https://llm-d.ai/docs/getting-started/quickstart) sind 2 Repliken mit je 2 GPUs, also 4 NVIDIA-GPUs, Referenz ist H100 80 GB. Bereitgestellt wird Qwen/Qwen3-32B.',
        bullets: [
          'Für kleinere NVIDIA-Setups lassen sich Repliken und Tensor-Parallelität reduzieren.',
          'Auch eine CPU-Konfiguration mit dem kleineren Qwen3-1.7B ist dokumentiert.',
          'Nötig sind kubectl, Helm und ein als Secret gespeichertes Hugging-Face-Token.',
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
        label: 'Bevor Sie llm-d installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist llm-d?',
        anchor: 'what-is-llm-d',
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
            text: 'llm-d ist eine Open-Source-Schicht über vLLM und SGLang, die LLM-Serving auf Kubernetes routet, skaliert und betreibt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie haben einen Cluster mit Beschleunigern; llm-d verteilt die Modellanfragen darauf und hält den Dienst am Laufen.',
          },
        ],
        items: [
          'Aktuelle Version: 1.1.0 vom 7. Dezember 2026; letzte gesehene Repository-Änderung am 24. Dezember 2026.',
          'Lizenz: Apache 2.0; CNCF-Sandbox-Projekt.',
          'Modellserver: vLLM und SGLang.',
          'Vom Projekt genannte Gründer: Red Hat, Google Cloud, IBM Research, CoreWeave und NVIDIA.',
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
        title: 'Bevor Sie llm-d installieren',
        content: '**Prüfen Sie diese Punkte vor der Wahl.**',
        items: [
          'Hardware: Der Standard-[Schnellstart](https://llm-d.ai/docs/getting-started/quickstart) braucht 4 NVIDIA-GPUs und 96 GiB Speicher je Replik.',
          'Treiber: Laut [Beschleuniger-Seite](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) nutzen die Standard-Images CUDA 13.0, was im Normalfall Treiber R580 oder neuer verlangt.',
          'Mac: Die Beschleuniger-Tabelle enthält keinen Eintrag für Apple Silicon.',
          'Sicherheit: Die [Hinweise](https://github.com/llm-d/llm-d/security/advisories) vom 10. Dezember 2026 enthalten einen kritischen zum Batch-Gateway, laut Angabe in 1.1.0 behoben.',
          'Was diese Seite ergänzt: Hardware-Untergrenze, Treiberregel und behobene Versionen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'Was ist llm-d?',
        content: [
          '**llm-d beschreibt sich als Stack für verteiltes Inferenz-Serving in produktiven Kubernetes-Umgebungen.** Er ergänzt Routing und Betrieb oberhalb von Modellservern wie vLLM und SGLang.',
          'Das Projekt veröffentlicht geprüfte Deployment-Rezepte, „Well-Lit Paths“ genannt, als Anleitungen und Helm-Charts.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Klonen Sie das Repository im Release-Branch und folgen Sie dem Schnellstart mit kubectl und Helm.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[llm-d.ai](https://llm-d.ai)',
          },
          {
            Punkt: 'Quelle',
            Angaben: '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), Branch release-1.1',
          },
          {
            Punkt: 'Werkzeuge',
            Angaben: 'kubectl und helm',
          },
          {
            Punkt: 'Anleitung',
            Angaben: '[Schnellstart](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; Apache 2.0',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[Datenschutzerklärung](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'Ein mehrstufiges Setup für Menschen, die Kubernetes betreiben; einen Installer gibt es nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus Projektdokumentation und Repository; nichts davon wurde getestet.**',
        ],
        items: [
          'Routing nach Präfix-Cache und Last.',
          'Gestuftes Auslagern des KV-Cache in CPU-Speicher oder auf Platte.',
          'Trennung von Prefill und Decode sowie breite Experten-Parallelität für große Modelle.',
          'Autoskalierung, Prioritäts- und Fairness-Regeln und OpenAI-kompatible Batch-Verarbeitung.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Modelle und Anfragen laufen auf dem Cluster, den Sie betreiben.** Der Schnellstart lädt Modellgewichte mit Ihrem Token von Hugging Face; ob der Cluster auf eigener Hardware oder in der Cloud läuft, bestimmt den Verarbeitungsort.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Plattform-Teams, die viele Nutzer auf einem Multi-GPU-Cluster bedienen.',
          '**Passt gut:** für Organisationen mit Kubernetes und vLLM oder SGLang.',
          '**Passt schlecht:** für einen einzelnen Heim-PC oder Mac.',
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
            App: '[NVIDIA Dynamo](/de/power-local-llm/dynamo-review)',
            Unterschied: 'NVIDIAs Framework für verteilte Inferenz im Rechenzentrumsmaßstab.',
          },
          {
            App: '[KServe](/de/power-local-llm/kserve-review)',
            Unterschied: 'Eine allgemeine Model-Serving-Plattform für Kubernetes.',
          },
          {
            App: '[LLMKube](/de/power-local-llm/llmkube-review)',
            Unterschied: 'Ein Kubernetes-Operator, der auch Apple Silicon nennt.',
          },
          {
            App: '[GPUStack](/de/power-local-llm/gpustack-review)',
            Unterschied: 'Ein GPU-Cluster-Manager für lokale Modelle im eigenen Haus.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen llm-d getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist llm-d ein Modell?',
            a: 'Nein. Es ist Serving-Software; Modelle wie Qwen oder gpt-oss werden separat geladen.',
          },
          {
            q: 'Braucht es NVIDIA-GPUs?',
            a: 'Nein. Die Beschleuniger-Seite nennt auch AMD, Intel XPU, Google TPU, x86-CPU und weitere Anbieter; NVIDIA ist Standard in den Anleitungen.',
          },
          {
            q: 'Kann ich es ohne großen Cluster ausprobieren?',
            a: 'Die CPU-Konfiguration mit kleinem Modell senkt die Hürde, läuft aber weiterhin auf Kubernetes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'llm-d richtet sich an Teams, die schon Kubernetes betreiben und mehr aus mehreren Beschleunigern holen wollen. Für eine einzelne Maschine ist es weit überdimensioniert; dort genügt eine Laufzeit wie Ollama oder ein einzelner vLLM-Server.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[llm-d.ai](https://llm-d.ai) — Projektwebsite, gelesen am 25. Dezember 2026.',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, Releases und Lizenz.',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — Hardware und Einrichtungsschritte.',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — unterstützte Beschleuniger und Treiber.',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — veröffentlicht am 7. Dezember 2026.',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — veröffentlichte Hinweise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[NVIDIA Dynamo](/de/power-local-llm/dynamo-review) — NVIDIAs Framework für verteilte Inferenz im Rechenzentrumsmaßstab.',
          '[KServe](/de/power-local-llm/kserve-review) — Eine allgemeine Model-Serving-Plattform für Kubernetes.',
          '[LLMKube](/de/power-local-llm/llmkube-review) — Ein Kubernetes-Operator, der auch Apple Silicon nennt.',
          '[GPUStack](/de/power-local-llm/gpustack-review) — Ein GPU-Cluster-Manager für lokale Modelle im eigenen Haus.',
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
    title: 'llm-d : serveur de LLM sur Kubernetes multi-accélérateurs',
    seoTitle: 'llm-d : serveur de LLM sur Kubernetes multi-accélérateurs',
    intro: 'llm-d est une pile sous Apache 2.0 pour l’inférence distribuée de LLM sur Kubernetes, projet sandbox de la Cloud Native Computing Foundation. Cet avis repose sur le [site du projet](https://llm-d.ai), sa documentation, son dépôt et ses versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé llm-d.',
    metaDescription: 'llm-d est un logiciel de cluster qui sert des modèles sur votre cluster Kubernetes, sur plusieurs accélérateurs. Le quickstart vise 4 GPU NVIDIA.',
    twitterDescription: 'llm-d est un logiciel de cluster qui sert des modèles sur votre cluster Kubernetes, sur plusieurs accélérateurs. Le quickstart vise 4 GPU NVIDIA.',
    audience: 'Ingénieurs plateforme qui veulent servir des modèles d’IA locale à grande échelle et connaître d’abord les besoins matériels.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'avis llm-d',
    targetKeywords: [
      'avis llm-d',
      'llm-d prérequis',
      'llm-d démarrage rapide',
      'llm-d kubernetes',
      'llm-d vllm',
      'inférence llm distribuée',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**llm-d est un logiciel de cluster pour servir des modèles sur des accélérateurs, pas une application de bureau.** **Son démarrage rapide par défaut attend 4 GPU NVIDIA, avec 8 CPU et 96 Gio de mémoire par réplique.**',
    quickAnswerTop: {
      fr: {
        question: 'Quel matériel exige le démarrage rapide de llm-d ?',
        answer: 'Le [démarrage rapide](https://llm-d.ai/docs/getting-started/quickstart) déploie par défaut 2 répliques de 2 GPU, soit 4 GPU NVIDIA, avec H100 80 Go comme référence, pour Qwen/Qwen3-32B.',
        bullets: [
          'On peut réduire répliques et parallélisme tensoriel pour une installation NVIDIA plus petite.',
          'Une configuration CPU avec le petit Qwen3-1.7B est aussi documentée.',
          'Il faut kubectl, Helm et un jeton Hugging Face enregistré comme secret.',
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
        label: 'Avant d’installer llm-d',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que llm-d ?',
        anchor: 'what-is-llm-d',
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
            text: 'llm-d est une couche open source au-dessus de vLLM et SGLang qui route, met à l’échelle et exploite le service de LLM sur Kubernetes.',
          },
          {
            type: 'plain-terms',
            text: 'Vous disposez d’un cluster avec accélérateurs ; llm-d y répartit les requêtes et maintient le service.',
          },
        ],
        items: [
          'Version actuelle : 1.1.0, publiée le 7 décembre 2026 ; dernier changement vu le 24 décembre 2026.',
          'Licence : Apache 2.0 ; projet sandbox de la CNCF.',
          'Serveurs de modèles : vLLM et SGLang.',
          'Fondateurs cités par le projet : Red Hat, Google Cloud, IBM Research, CoreWeave et NVIDIA.',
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
        title: 'Avant d’installer llm-d',
        content: '**Vérifiez ces points avant de le choisir.**',
        items: [
          'Matériel : le [démarrage rapide](https://llm-d.ai/docs/getting-started/quickstart) par défaut demande 4 GPU NVIDIA et 96 Gio par réplique.',
          'Pilotes : la [page accélérateurs](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) indique des images par défaut en CUDA 13.0, soit en général un pilote R580 ou plus récent.',
          'Mac : le tableau des accélérateurs ne mentionne pas Apple Silicon.',
          'Sécurité : les [avis](https://github.com/llm-d/llm-d/security/advisories) du 10 décembre 2026 en comptent un critique pour la passerelle batch, indiqué corrigé dans la 1.1.0.',
          'Ce que cette page ajoute : le minimum matériel, la règle des pilotes et les versions corrigées.',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'Qu’est-ce que llm-d ?',
        content: [
          '**llm-d se présente comme une pile d’inférence distribuée pour la production sur Kubernetes.** Elle ajoute routage et exploitation au-dessus de serveurs comme vLLM et SGLang.',
          'Le projet publie des recettes de déploiement éprouvées, appelées « well-lit paths », sous forme de guides et de charts Helm.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Clonez le dépôt sur la branche de version et suivez le démarrage rapide avec kubectl et Helm.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[llm-d.ai](https://llm-d.ai)',
          },
          {
            'Élément': 'Source',
            'Détails': '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), branche release-1.1',
          },
          {
            'Élément': 'Outils',
            'Détails': 'kubectl et helm',
          },
          {
            'Élément': 'Guide',
            'Détails': '[Démarrage rapide](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Gratuit ; Apache 2.0',
          },
          {
            'Élément': 'Politique de confidentialité',
            'Détails': '[Politique de confidentialité](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'Une installation en plusieurs étapes pour des équipes qui exploitent Kubernetes ; il n’y a pas d’installateur.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Ce qui suit vient de la documentation et du dépôt du projet ; rien n’a été testé.**',
        ],
        items: [
          'Routage selon le cache de préfixe et la charge.',
          'Déchargement hiérarchisé du cache KV vers la mémoire CPU ou le disque.',
          'Désagrégation prefill/decode et parallélisme d’experts étendu pour les grands modèles.',
          'Mise à l’échelle automatique, priorités et équité, traitement par lots compatible OpenAI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**Modèles et requêtes s’exécutent sur le cluster que vous exploitez.** Le démarrage rapide télécharge les poids depuis Hugging Face avec votre jeton ; l’emplacement du cluster, chez vous ou dans le cloud, détermine où les prompts sont traités.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** aux équipes plateforme servant de nombreux utilisateurs sur un cluster multi-GPU.',
          '**Adapté :** aux organisations sur Kubernetes avec vLLM ou SGLang.',
          '**Peu adapté :** à un PC personnel isolé ou à un Mac.',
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
            App: '[NVIDIA Dynamo](/fr/power-local-llm/dynamo-review)',
            'Ce qui change': 'Le framework de NVIDIA pour l’inférence distribuée à l’échelle du centre de données.',
          },
          {
            App: '[KServe](/fr/power-local-llm/kserve-review)',
            'Ce qui change': 'Une plateforme généraliste de service de modèles sur Kubernetes.',
          },
          {
            App: '[LLMKube](/fr/power-local-llm/llmkube-review)',
            'Ce qui change': 'Un opérateur Kubernetes qui cite aussi Apple Silicon.',
          },
          {
            App: '[GPUStack](/fr/power-local-llm/gpustack-review)',
            'Ce qui change': 'Un gestionnaire de cluster GPU pour modèles locaux sur site.',
          },
        ],
        note: 'Les fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à llm-d.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'llm-d est-il un modèle ?',
            a: 'Non. C’est un logiciel de service ; les modèles comme Qwen ou gpt-oss se téléchargent à part.',
          },
          {
            q: 'Faut-il des GPU NVIDIA ?',
            a: 'Non. La page accélérateurs cite aussi AMD, Intel XPU, Google TPU, CPU x86 et d’autres, NVIDIA étant le défaut des guides.',
          },
          {
            q: 'Peut-on l’essayer sans gros cluster ?',
            a: 'La configuration CPU avec un petit modèle abaisse le seuil, mais elle tourne toujours sur Kubernetes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'llm-d vise les équipes qui exploitent déjà Kubernetes et veulent tirer plus de plusieurs accélérateurs. Pour une seule machine, c’est très surdimensionné : commencez par un moteur comme Ollama ou un unique serveur vLLM.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[llm-d.ai](https://llm-d.ai) — site du projet, lu le 25 décembre 2026.',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, versions et licence.',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — matériel et étapes d’installation.',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — accélérateurs et pilotes pris en charge.',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — publiée le 7 décembre 2026.',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — avis publiés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[NVIDIA Dynamo](/fr/power-local-llm/dynamo-review) — Le framework de NVIDIA pour l’inférence distribuée à l’échelle du centre de données.',
          '[KServe](/fr/power-local-llm/kserve-review) — Une plateforme généraliste de service de modèles sur Kubernetes.',
          '[LLMKube](/fr/power-local-llm/llmkube-review) — Un opérateur Kubernetes qui cite aussi Apple Silicon.',
          '[GPUStack](/fr/power-local-llm/gpustack-review) — Un gestionnaire de cluster GPU pour modèles locaux sur site.',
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
    title: 'llm-d: servicio de LLM en Kubernetes con aceleradores',
    seoTitle: 'llm-d: servicio de LLM en Kubernetes con aceleradores',
    intro: 'llm-d es una pila con licencia Apache 2.0 para inferencia distribuida de LLM en Kubernetes, proyecto sandbox de la Cloud Native Computing Foundation. Este análisis se basa en la [web del proyecto](https://llm-d.ai), su documentación, repositorio y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado llm-d.',
    metaDescription: 'llm-d es software de clúster que sirve modelos en tu propio clúster de Kubernetes con varios aceleradores. El quickstart por defecto apunta a 4 GPU NVIDIA.',
    twitterDescription: 'llm-d es software de clúster que sirve modelos en tu propio clúster de Kubernetes con varios aceleradores. El quickstart por defecto apunta a 4 GPU NVIDIA.',
    audience: 'Ingenieros de plataforma que quieren servir modelos de IA local a escala y conocer antes los requisitos de hardware.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'llm-d análisis',
    targetKeywords: [
      'llm-d análisis',
      'llm-d requisitos',
      'llm-d inicio rápido',
      'llm-d kubernetes',
      'llm-d vllm',
      'inferencia llm distribuida',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**llm-d es software de clúster para servir modelos en aceleradores, no una aplicación de escritorio.** **Su inicio rápido por defecto espera 4 GPU NVIDIA, con 8 CPU y 96 GiB de memoria por réplica.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué hardware pide el inicio rápido de llm-d?',
        answer: 'El [inicio rápido](https://llm-d.ai/docs/getting-started/quickstart) usa por defecto 2 réplicas de 2 GPU, es decir 4 GPU NVIDIA, con H100 de 80 GB como referencia, y despliega Qwen/Qwen3-32B.',
        bullets: [
          'Se pueden reducir réplicas y paralelismo tensorial para un montaje NVIDIA menor.',
          'También se documenta una configuración de CPU con el pequeño Qwen3-1.7B.',
          'Hacen falta kubectl, Helm y un token de Hugging Face guardado como secreto.',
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
        label: 'Antes de instalar llm-d',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es llm-d?',
        anchor: 'what-is-llm-d',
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
            text: 'llm-d es una capa de código abierto sobre vLLM y SGLang que enruta, escala y opera el servicio de LLM en Kubernetes.',
          },
          {
            type: 'plain-terms',
            text: 'Ya tienes un clúster con aceleradores; llm-d reparte las peticiones entre ellos y mantiene el servicio.',
          },
        ],
        items: [
          'Versión actual: 1.1.0, del 7 de diciembre de 2026; último cambio visto en el repositorio el 24 de diciembre de 2026.',
          'Licencia: Apache 2.0; proyecto sandbox de la CNCF.',
          'Servidores de modelos: vLLM y SGLang.',
          'Fundadores que cita el proyecto: Red Hat, Google Cloud, IBM Research, CoreWeave y NVIDIA.',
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
        title: 'Antes de instalar llm-d',
        content: '**Revisa estos puntos antes de elegirlo.**',
        items: [
          'Hardware: el [inicio rápido](https://llm-d.ai/docs/getting-started/quickstart) por defecto necesita 4 GPU NVIDIA y 96 GiB por réplica.',
          'Controladores: la [página de aceleradores](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) indica imágenes por defecto con CUDA 13.0, que normalmente requiere controlador R580 o posterior.',
          'Mac: la tabla de aceleradores no incluye Apple Silicon.',
          'Seguridad: los [avisos](https://github.com/llm-d/llm-d/security/advisories) del 10 de diciembre de 2026 incluyen uno crítico sobre la pasarela batch, indicado como corregido en la 1.1.0.',
          'Qué añade esta página: el mínimo de hardware, la regla de controladores y las versiones corregidas.',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: '¿Qué es llm-d?',
        content: [
          '**llm-d se describe como una pila de inferencia distribuida para producción en Kubernetes.** Añade enrutado y operación por encima de servidores como vLLM y SGLang.',
          'El proyecto publica recetas de despliegue probadas, que llama «well-lit paths», como guías y charts de Helm.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Clona el repositorio en la rama de la versión y sigue el inicio rápido con kubectl y Helm.**',
        ],
        columns: [
          'Elemento',
          'Detalle',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalle: '[llm-d.ai](https://llm-d.ai)',
          },
          {
            Elemento: 'Origen',
            Detalle: '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), rama release-1.1',
          },
          {
            Elemento: 'Herramientas',
            Detalle: 'kubectl y helm',
          },
          {
            Elemento: 'Guía',
            Detalle: '[Inicio rápido](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            Elemento: 'Precio',
            Detalle: 'Gratis; Apache 2.0',
          },
          {
            Elemento: 'Política de privacidad',
            Detalle: '[Política de privacidad](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'Es una instalación de varios pasos para quien opera Kubernetes; no hay instalador.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente procede de la documentación y el repositorio del proyecto; nada se ha probado.**',
        ],
        items: [
          'Enrutado según la caché de prefijos y la carga.',
          'Descarga por niveles de la caché KV a memoria CPU o disco.',
          'Separación de prefill y decode y paralelismo amplio de expertos para modelos grandes.',
          'Autoescalado, control de prioridad y equidad y procesamiento por lotes compatible con OpenAI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**Los modelos y las peticiones se ejecutan en el clúster que tú operas.** El inicio rápido descarga los pesos de Hugging Face con tu token; dónde está el clúster, en tu hardware o en la nube, decide dónde se procesan los prompts.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** equipos de plataforma que atienden a muchos usuarios en un clúster multi-GPU.',
          '**Encaja:** organizaciones con Kubernetes y vLLM o SGLang.',
          '**No encaja:** un único PC doméstico o un Mac.',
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
            App: '[NVIDIA Dynamo](/es/power-local-llm/dynamo-review)',
            'En qué se diferencia': 'El framework de NVIDIA para inferencia distribuida a escala de centro de datos.',
          },
          {
            App: '[KServe](/es/power-local-llm/kserve-review)',
            'En qué se diferencia': 'Una plataforma general de servicio de modelos para Kubernetes.',
          },
          {
            App: '[LLMKube](/es/power-local-llm/llmkube-review)',
            'En qué se diferencia': 'Un operador de Kubernetes que también cita Apple Silicon.',
          },
          {
            App: '[GPUStack](/es/power-local-llm/gpustack-review)',
            'En qué se diferencia': 'Un gestor de clústeres GPU para modelos locales en tus instalaciones.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a llm-d.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿llm-d es un modelo?',
            a: 'No. Es software de servicio; los modelos como Qwen o gpt-oss se descargan aparte.',
          },
          {
            q: '¿Necesita GPU NVIDIA?',
            a: 'No. La página de aceleradores cita también AMD, Intel XPU, Google TPU, CPU x86 y otros, con NVIDIA por defecto en las guías.',
          },
          {
            q: '¿Se puede probar sin un clúster grande?',
            a: 'La configuración de CPU con un modelo pequeño baja el listón, pero sigue funcionando sobre Kubernetes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'llm-d es para equipos que ya usan Kubernetes y quieren sacar más partido a varios aceleradores. Para una sola máquina es muchísimo más de lo necesario: empieza con un motor como Ollama o un único servidor vLLM.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[llm-d.ai](https://llm-d.ai) — web del proyecto, leída el 25 de diciembre de 2026.',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, versiones y licencia.',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — hardware y pasos de instalación.',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — aceleradores y controladores admitidos.',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — publicada el 7 de diciembre de 2026.',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[NVIDIA Dynamo](/es/power-local-llm/dynamo-review) — El framework de NVIDIA para inferencia distribuida a escala de centro de datos.',
          '[KServe](/es/power-local-llm/kserve-review) — Una plataforma general de servicio de modelos para Kubernetes.',
          '[LLMKube](/es/power-local-llm/llmkube-review) — Un operador de Kubernetes que también cita Apple Silicon.',
          '[GPUStack](/es/power-local-llm/gpustack-review) — Un gestor de clústeres GPU para modelos locales en tus instalaciones.',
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
    title: 'llm-d: serviço de LLMs no Kubernetes com aceleradores',
    seoTitle: 'llm-d: serviço de LLMs no Kubernetes com aceleradores',
    intro: 'O llm-d é uma pilha com licença Apache 2.0 para inferência distribuída de LLM no Kubernetes, projeto sandbox da Cloud Native Computing Foundation. Esta análise se baseia no [site do projeto](https://llm-d.ai), na documentação, no repositório e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o llm-d.',
    metaDescription: 'llm-d é um software de cluster que serve modelos no seu próprio cluster Kubernetes com vários aceleradores. O quickstart padrão mira 4 GPUs NVIDIA.',
    twitterDescription: 'llm-d é um software de cluster que serve modelos no seu próprio cluster Kubernetes com vários aceleradores. O quickstart padrão mira 4 GPUs NVIDIA.',
    audience: 'Engenheiros de plataforma que querem servir modelos de IA local em escala e saber antes os requisitos de hardware.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'llm-d análise',
    targetKeywords: [
      'llm-d análise',
      'llm-d requisitos',
      'llm-d início rápido',
      'llm-d kubernetes',
      'llm-d vllm',
      'inferência distribuída llm',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**O llm-d é software de cluster para servir modelos em aceleradores, não um app de desktop.** **O início rápido padrão espera 4 GPUs NVIDIA, com 8 CPUs e 96 GiB de memória por réplica.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual hardware o início rápido do llm-d pede?',
        answer: 'O [início rápido](https://llm-d.ai/docs/getting-started/quickstart) usa por padrão 2 réplicas com 2 GPUs cada, ou 4 GPUs NVIDIA, tendo a H100 de 80 GB como referência, e implanta o Qwen/Qwen3-32B.',
        bullets: [
          'Dá para reduzir réplicas e paralelismo de tensores para uma montagem NVIDIA menor.',
          'Também há uma configuração em CPU com o pequeno Qwen3-1.7B.',
          'São necessários kubectl, Helm e um token do Hugging Face salvo como secret.',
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
        label: 'Antes de instalar o llm-d',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o llm-d?',
        anchor: 'what-is-llm-d',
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
            text: 'O llm-d é uma camada de código aberto sobre vLLM e SGLang que roteia, escala e opera o serviço de LLMs no Kubernetes.',
          },
          {
            type: 'plain-terms',
            text: 'Você já tem um cluster com aceleradores; o llm-d distribui os pedidos entre eles e mantém o serviço no ar.',
          },
        ],
        items: [
          'Versão atual: 1.1.0, de 7 de dezembro de 2026; última mudança vista no repositório em 24 de dezembro de 2026.',
          'Licença: Apache 2.0; projeto sandbox da CNCF.',
          'Servidores de modelos: vLLM e SGLang.',
          'Fundadores citados pelo projeto: Red Hat, Google Cloud, IBM Research, CoreWeave e NVIDIA.',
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
        title: 'Antes de instalar o llm-d',
        content: '**Confira estes pontos antes de escolher.**',
        items: [
          'Hardware: o [início rápido](https://llm-d.ai/docs/getting-started/quickstart) padrão precisa de 4 GPUs NVIDIA e 96 GiB por réplica.',
          'Drivers: a [página de aceleradores](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) informa imagens padrão com CUDA 13.0, o que em geral exige driver R580 ou mais novo.',
          'Mac: a tabela de aceleradores não traz Apple Silicon.',
          'Segurança: os [avisos](https://github.com/llm-d/llm-d/security/advisories) de 10 de dezembro de 2026 incluem um crítico sobre o gateway de lotes, indicado como corrigido na 1.1.0.',
          'O que esta página acrescenta: o mínimo de hardware, a regra de drivers e as versões corrigidas.',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'O que é o llm-d?',
        content: [
          '**O llm-d se descreve como uma pilha de inferência distribuída para produção no Kubernetes.** Ele acrescenta roteamento e operação acima de servidores como vLLM e SGLang.',
          'O projeto publica receitas de implantação testadas, chamadas de "well-lit paths", como guias e charts Helm.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Clone o repositório no branch da versão e siga o início rápido com kubectl e Helm.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[llm-d.ai](https://llm-d.ai)',
          },
          {
            Item: 'Fonte',
            Detalhes: '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), branch release-1.1',
          },
          {
            Item: 'Ferramentas',
            Detalhes: 'kubectl e helm',
          },
          {
            Item: 'Guia',
            Detalhes: '[Início rápido](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            Item: 'Preço',
            Detalhes: 'Gratuito; Apache 2.0',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[Política de privacidade](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'É uma instalação em várias etapas para quem opera Kubernetes; não há instalador.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem da documentação e do repositório do projeto; nada foi testado.**',
        ],
        items: [
          'Roteamento conforme cache de prefixo e carga.',
          'Descarregamento em camadas do cache KV para memória da CPU ou disco.',
          'Separação de prefill e decode e paralelismo amplo de especialistas para modelos grandes.',
          'Autoescalonamento, prioridade e justiça e processamento em lote compatível com OpenAI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**Modelos e pedidos rodam no cluster que você opera.** O início rápido baixa os pesos do Hugging Face com seu token; onde o cluster está, no seu hardware ou na nuvem, define onde os prompts são processados.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** equipes de plataforma que atendem muitos usuários em um cluster com várias GPUs.',
          '**Serve bem:** organizações com Kubernetes e vLLM ou SGLang.',
          '**Serve mal:** um único PC em casa ou um Mac.',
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
            App: '[NVIDIA Dynamo](/pt/power-local-llm/dynamo-review)',
            'Em que difere': 'O framework da NVIDIA para inferência distribuída em escala de datacenter.',
          },
          {
            App: '[KServe](/pt/power-local-llm/kserve-review)',
            'Em que difere': 'Uma plataforma geral de serviço de modelos para Kubernetes.',
          },
          {
            App: '[LLMKube](/pt/power-local-llm/llmkube-review)',
            'Em que difere': 'Um operador Kubernetes que também cita Apple Silicon.',
          },
          {
            App: '[GPUStack](/pt/power-local-llm/gpustack-review)',
            'Em que difere': 'Um gerenciador de clusters de GPU para modelos locais na própria empresa.',
          },
        ],
        note: 'Recursos e licenças mudam; confira cada projeto. Nenhum foi testado em comparação com o llm-d.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O llm-d é um modelo?',
            a: 'Não. É software de serviço; modelos como Qwen ou gpt-oss são baixados à parte.',
          },
          {
            q: 'Precisa de GPUs NVIDIA?',
            a: 'Não. A página de aceleradores cita também AMD, Intel XPU, Google TPU, CPU x86 e outros, com NVIDIA como padrão nos guias.',
          },
          {
            q: 'Dá para testar sem um cluster grande?',
            a: 'A configuração em CPU com um modelo pequeno reduz a barreira, mas continua rodando em Kubernetes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O llm-d é para equipes que já operam Kubernetes e querem extrair mais de vários aceleradores. Para uma única máquina é muito mais do que o necessário: comece com um runtime como o Ollama ou um único servidor vLLM.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[llm-d.ai](https://llm-d.ai) — site do projeto, lido em 25 de dezembro de 2026.',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, versões e licença.',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — hardware e etapas de instalação.',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — aceleradores e drivers suportados.',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — publicada em 7 de dezembro de 2026.',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — avisos publicados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[NVIDIA Dynamo](/pt/power-local-llm/dynamo-review) — O framework da NVIDIA para inferência distribuída em escala de datacenter.',
          '[KServe](/pt/power-local-llm/kserve-review) — Uma plataforma geral de serviço de modelos para Kubernetes.',
          '[LLMKube](/pt/power-local-llm/llmkube-review) — Um operador Kubernetes que também cita Apple Silicon.',
          '[GPUStack](/pt/power-local-llm/gpustack-review) — Um gerenciador de clusters de GPU para modelos locais na própria empresa.',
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
    title: 'llm-d：Kubernetes上のLLM配信基盤',
    seoTitle: 'llm-d：Kubernetes上のLLM配信基盤',
    intro: 'llm-dはKubernetes上で分散LLM推論を行うApache 2.0ライセンスの基盤で、Cloud Native Computing Foundationのサンドボックスプロジェクトです。本レビューは[公式サイト](https://llm-d.ai)、ドキュメント、リポジトリ、リリースを2026年12月25日に確認したもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'llm-dは自前のKubernetesクラスター上で、複数のアクセラレーターにまたがってモデルを配信するクラスターソフトです。標準のクイックスタートはNVIDIA GPU 4基向けです。',
    twitterDescription: 'llm-dは自前のKubernetesクラスター上で、複数のアクセラレーターにまたがってモデルを配信するクラスターソフトです。標準のクイックスタートはNVIDIA GPU 4基向けです。',
    audience: 'ローカルAIのモデルを大規模に提供したく、ハードウェアと運用の要件を先に知りたいプラットフォーム担当者。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'llm-d レビュー',
    targetKeywords: [
      'llm-d レビュー',
      'llm-d 要件',
      'llm-d クイックスタート',
      'llm-d kubernetes',
      'llm-d vllm',
      '分散LLM推論',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**llm-dはデスクトップアプリではなく、アクセラレータ上でモデルを配信するクラスター向けソフトです。** **標準のクイックスタートはNVIDIA GPU4基、レプリカごとに8 CPUと96 GiBのメモリを想定しています。**',
    quickAnswerTop: {
      ja: {
        question: 'llm-dのクイックスタートに必要なハードウェアは？',
        answer: '[クイックスタート](https://llm-d.ai/docs/getting-started/quickstart)の既定はGPU2基のレプリカを2つ、計NVIDIA GPU4基で、基準はH100 80 GB、配信モデルはQwen/Qwen3-32Bです。',
        bullets: [
          'レプリカ数とテンソル並列を減らせば、より小さいNVIDIA構成にできます。',
          '小型のQwen3-1.7BをCPUで動かす構成も文書化されています。',
          'kubectl、Helm、シークレットに保存したHugging Faceトークンが必要です。',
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
        label: 'llm-dをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'llm-dとは',
        anchor: 'what-is-llm-d',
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
            text: 'llm-dは、vLLMやSGLangの上でLLM配信のルーティング、拡張、運用を担うオープンソースの層です。',
          },
          {
            type: 'plain-terms',
            text: 'アクセラレータ付きのクラスターがある前提で、llm-dがリクエストを振り分け、サービスを維持します。',
          },
        ],
        items: [
          '現行版は2026年12月7日公開の1.1.0。リポジトリで確認した最後の変更は2026年12月24日。',
          'ライセンス：Apache 2.0。CNCFサンドボックス。',
          'モデルサーバー：vLLMとSGLang。',
          'プロジェクトが挙げる創設者：Red Hat、Google Cloud、IBM Research、CoreWeave、NVIDIA。',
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
        title: 'llm-dをインストールする前に',
        content: '**選ぶ前に次の点を確認してください。**',
        items: [
          'ハードウェア：標準の[クイックスタート](https://llm-d.ai/docs/getting-started/quickstart)にはNVIDIA GPU4基と、レプリカごとに96 GiBが必要です。',
          'ドライバー：[アクセラレータのページ](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md)によると既定イメージはCUDA 13.0で、通常はR580以降のドライバーが必要です。',
          'Mac：アクセラレータ一覧にAppleシリコンはありません。',
          'セキュリティ：2026年12月10日の[勧告](https://github.com/llm-d/llm-d/security/advisories)にはバッチゲートウェイの重大なものがあり、1.1.0で修正済みとされています。',
          'このページの付加情報：ハードウェアの下限、ドライバー条件、修正版。',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'llm-dとは',
        content: [
          '**llm-dは、Kubernetes上の本番運用向け分散推論配信スタックと説明されています。** vLLMやSGLangなどのモデルサーバーの上にルーティングと運用機能を加えます。',
          '検証済みの構成手順を「well-lit paths」として、ガイドとHelmチャートで公開しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**リリースブランチをクローンし、kubectlとHelmでクイックスタートを進めます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[llm-d.ai](https://llm-d.ai)',
          },
          {
            '項目': 'ソース',
            '内容': '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d)、ブランチrelease-1.1',
          },
          {
            '項目': '必要ツール',
            '内容': 'kubectlとhelm',
          },
          {
            '項目': '手順',
            '内容': '[クイックスタート](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            '項目': '価格',
            '内容': '無料（Apache 2.0）',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[プライバシーポリシー](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'Kubernetesを運用する人向けの複数手順の導入で、インストーラーはありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下はプロジェクトのドキュメントとリポジトリに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          'プレフィックスキャッシュと負荷を考慮したルーティング。',
          'KVキャッシュをCPUメモリやディスクへ階層的に退避。',
          '大型モデル向けのprefill/decode分離と大規模エキスパート並列。',
          '自動スケール、優先度・公平性の制御、OpenAI互換のバッチ処理。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**モデルとリクエストは、運用するクラスター上で処理されます。** クイックスタートは自分のトークンでHugging Faceから重みを取得します。クラスターが自社機かクラウドかで、プロンプトの処理場所が決まります。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**複数GPUのクラスターで多くの利用者に提供するチーム。',
          '**向いている：**KubernetesとvLLMやSGLangを標準にしている組織。',
          '**向いていない：**家庭用PC1台やMac。',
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
            'アプリ': '[NVIDIA Dynamo](/ja/power-local-llm/dynamo-review)',
            '違い': 'データセンター規模の分散推論向けのNVIDIAのフレームワーク。',
          },
          {
            'アプリ': '[KServe](/ja/power-local-llm/kserve-review)',
            '違い': 'Kubernetes向けの汎用モデル配信基盤。',
          },
          {
            'アプリ': '[LLMKube](/ja/power-local-llm/llmkube-review)',
            '違い': 'Appleシリコンにも対応を挙げるKubernetesオペレーター。',
          },
          {
            'アプリ': '[GPUStack](/ja/power-local-llm/gpustack-review)',
            '違い': 'オンプレミスのローカルモデル向けGPUクラスター管理ツール。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。llm-dとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'llm-dはモデルですか？',
            a: 'いいえ。配信ソフトで、Qwenやgpt-ossなどのモデルは別途ダウンロードします。',
          },
          {
            q: 'NVIDIA GPUが必須ですか？',
            a: 'いいえ。AMD、Intel XPU、Google TPU、x86 CPUなども挙げられています。ガイドの既定はNVIDIAです。',
          },
          {
            q: '大きなクラスターなしで試せますか？',
            a: '小型モデルのCPU構成で敷居は下がりますが、Kubernetesは必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'llm-dは、すでにKubernetesを運用し、複数のアクセラレータをより活かしたいチーム向けです。1台のマシンには過剰なので、Ollamaや単体のvLLMサーバーから始めましょう。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[llm-d.ai](https://llm-d.ai) — 公式サイト（2026年12月25日確認）。',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README、リリース、ライセンス。',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — ハードウェアと導入手順。',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — 対応アクセラレータとドライバー。',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — 2026年12月7日公開。',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — 公開された勧告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[NVIDIA Dynamo](/ja/power-local-llm/dynamo-review) — データセンター規模の分散推論向けのNVIDIAのフレームワーク。',
          '[KServe](/ja/power-local-llm/kserve-review) — Kubernetes向けの汎用モデル配信基盤。',
          '[LLMKube](/ja/power-local-llm/llmkube-review) — Appleシリコンにも対応を挙げるKubernetesオペレーター。',
          '[GPUStack](/ja/power-local-llm/gpustack-review) — オンプレミスのローカルモデル向けGPUクラスター管理ツール。',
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
    theme: 'Overview & Reference',
    title: 'llm-d：Kubernetes 上的 LLM 服务框架',
    seoTitle: 'llm-d：Kubernetes 上的 LLM 服务框架',
    intro: 'llm-d是采用Apache 2.0许可证、用于在Kubernetes上做分布式LLM推理的软件栈，是Cloud Native Computing Foundation的沙箱项目。本评测依据[项目官网](https://llm-d.ai)、文档、代码仓库和发布记录撰写，资料查阅于2026年12月25日；PromptQuorum未安装也未测试过llm-d。',
    metaDescription: 'llm-d 是在你自己的 Kubernetes 集群上跨加速器提供模型服务的集群软件。默认快速入门面向 4 块 NVIDIA GPU。',
    twitterDescription: 'llm-d 是在你自己的 Kubernetes 集群上跨加速器提供模型服务的集群软件。默认快速入门面向 4 块 NVIDIA GPU。',
    audience: '希望大规模提供本地AI模型服务、并想事先了解硬件与运维要求的平台工程师。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'llm-d 评测',
    targetKeywords: [
      'llm-d 评测',
      'llm-d 硬件要求',
      'llm-d 快速上手',
      'llm-d kubernetes',
      'llm-d vllm',
      '分布式LLM推理',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**llm-d是在加速器上提供模型服务的集群软件，不是桌面应用。** **默认快速上手配置要求4块NVIDIA GPU，每个模型副本需8个CPU和96 GiB内存。**',
    quickAnswerTop: {
      zh: {
        question: 'llm-d快速上手需要什么硬件？',
        answer: '[快速上手](https://llm-d.ai/docs/getting-started/quickstart)默认部署2个副本、每个2块GPU，即4块NVIDIA GPU，参考硬件为H100 80 GB，部署模型为Qwen/Qwen3-32B。',
        bullets: [
          '可减少副本数和张量并行度，以缩小NVIDIA部署规模。',
          '文档也提供用较小的Qwen3-1.7B在CPU上运行的配置。',
          '需要kubectl、Helm，以及保存为Secret的Hugging Face令牌。',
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
        label: '安装llm-d之前',
        anchor: 'before-you-install',
      },
      {
        label: 'llm-d是什么？',
        anchor: 'what-is-llm-d',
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
            text: 'llm-d是运行在vLLM和SGLang之上的开源层，负责在Kubernetes上路由、扩缩和运维LLM服务。',
          },
          {
            type: 'plain-terms',
            text: '你已有带加速器的集群，llm-d把请求分配到上面并维持服务运行。',
          },
        ],
        items: [
          '当前版本为2026年12月7日发布的1.1.0；仓库最近一次变更见于2026年12月24日。',
          '许可证：Apache 2.0；CNCF沙箱项目。',
          '模型服务器：vLLM和SGLang。',
          '项目列出的发起方：Red Hat、Google Cloud、IBM Research、CoreWeave和NVIDIA。',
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
        title: '安装llm-d之前',
        content: '**选用前请先核对以下几点。**',
        items: [
          '硬件：默认[快速上手](https://llm-d.ai/docs/getting-started/quickstart)需要4块NVIDIA GPU，每个副本96 GiB内存。',
          '驱动：[加速器页面](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md)称默认镜像基于CUDA 13.0，一般需要R580或更新的驱动。',
          'Mac：加速器列表中没有Apple芯片。',
          '安全：2026年12月10日的[安全公告](https://github.com/llm-d/llm-d/security/advisories)中有一条针对批处理网关的严重问题，标注已在1.1.0修复。',
          '本页补充：硬件下限、驱动要求与已修复版本。',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'llm-d是什么？',
        content: [
          '**llm-d自称是面向Kubernetes生产部署的分布式推理服务栈。** 它在vLLM、SGLang等模型服务器之上增加路由和运维能力。',
          '项目把经过测试的部署方案称为“well-lit paths”，以指南和Helm chart形式发布。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**克隆发布分支的仓库，使用kubectl和Helm按快速上手操作。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[llm-d.ai](https://llm-d.ai)',
          },
          {
            '项目': '源码',
            '说明': '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d)，release-1.1分支',
          },
          {
            '项目': '工具',
            '说明': 'kubectl和helm',
          },
          {
            '项目': '指南',
            '说明': '[快速上手](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            '项目': '价格',
            '说明': '免费；Apache 2.0',
          },
          {
            '项目': '隐私政策',
            '说明': '[隐私政策](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: '这是面向Kubernetes运维人员的多步部署，没有安装程序。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: [
          '**以下内容来自项目文档和代码仓库，未经实测。**',
        ],
        items: [
          '按前缀缓存和负载做请求路由。',
          'KV缓存分层卸载到CPU内存或磁盘。',
          '面向大模型的prefill/decode分离和大规模专家并行。',
          '自动扩缩、优先级与公平性控制，以及兼容OpenAI的批处理。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**模型和请求在你运营的集群上处理。** 快速上手用你的令牌从Hugging Face下载权重；集群在自有硬件还是云上，决定提示词在哪里处理。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**在多GPU集群上服务大量用户的平台团队。',
          '**适合：**以Kubernetes和vLLM或SGLang为标准的组织。',
          '**不适合：**单台家用电脑或Mac。',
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
            '应用': '[NVIDIA Dynamo](/zh/power-local-llm/dynamo-review)',
            '区别': 'NVIDIA面向数据中心规模分布式推理的框架。',
          },
          {
            '应用': '[KServe](/zh/power-local-llm/kserve-review)',
            '区别': '面向Kubernetes的通用模型服务平台。',
          },
          {
            '应用': '[LLMKube](/zh/power-local-llm/llmkube-review)',
            '区别': '同时列出Apple芯片的Kubernetes Operator。',
          },
          {
            '应用': '[GPUStack](/zh/power-local-llm/gpustack-review)',
            '区别': '面向本地部署模型的GPU集群管理器。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。以上工具均未与llm-d做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'llm-d是模型吗？',
            a: '不是。它是服务软件，Qwen、gpt-oss等模型需另外下载。',
          },
          {
            q: '必须用NVIDIA GPU吗？',
            a: '不必。加速器页面还列出AMD、Intel XPU、Google TPU、x86 CPU等，指南默认使用NVIDIA。',
          },
          {
            q: '没有大集群能试用吗？',
            a: '用小模型的CPU配置可降低门槛，但仍需运行在Kubernetes上。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'llm-d面向已在运行Kubernetes、希望更好利用多块加速器的团队。对单台机器来说远超所需，建议先从Ollama或单个vLLM服务器开始。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[llm-d.ai](https://llm-d.ai) — 项目官网，查阅于2026年12月25日。',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README、发布记录与许可证。',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — 硬件与部署步骤。',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — 支持的加速器与驱动。',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — 2026年12月7日发布。',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — 已发布的公告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[NVIDIA Dynamo](/zh/power-local-llm/dynamo-review) — NVIDIA面向数据中心规模分布式推理的框架。',
          '[KServe](/zh/power-local-llm/kserve-review) — 面向Kubernetes的通用模型服务平台。',
          '[LLMKube](/zh/power-local-llm/llmkube-review) — 同时列出Apple芯片的Kubernetes Operator。',
          '[GPUStack](/zh/power-local-llm/gpustack-review) — 面向本地部署模型的GPU集群管理器。',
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
    theme: 'Overview & Reference',
    title: 'llm-d: تقديم النماذج على Kubernetes عبر المسرّعات',
    seoTitle: 'llm-d: تقديم النماذج على Kubernetes عبر المسرّعات',
    intro: 'llm-d حزمة برمجية برخصة Apache 2.0 للاستدلال الموزّع لنماذج LLM على Kubernetes، وهي مشروع تجريبي (sandbox) ضمن Cloud Native Computing Foundation. تستند هذه المراجعة إلى [موقع المشروع](https://llm-d.ai) ووثائقه ومستودعه وإصداراته، التي اطُّلع عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة llm-d ولم تختبرها.',
    metaDescription: 'llm-d برنامج عنقود يقدّم النماذج على عنقود Kubernetes الخاص بك عبر عدة مسرّعات. يستهدف التشغيل السريع الافتراضي 4 بطاقات NVIDIA.',
    twitterDescription: 'llm-d برنامج عنقود يقدّم النماذج على عنقود Kubernetes الخاص بك عبر عدة مسرّعات. يستهدف التشغيل السريع الافتراضي 4 بطاقات NVIDIA.',
    audience: 'مهندسو المنصات الراغبون بتقديم نماذج ذكاء اصطناعي محلي على نطاق واسع ومعرفة متطلبات العتاد مسبقاً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة llm-d',
    targetKeywords: [
      'مراجعة llm-d',
      'متطلبات llm-d',
      'البدء السريع llm-d',
      'llm-d kubernetes',
      'llm-d vllm',
      'استدلال موزع للنماذج',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**llm-d برنامج لعناقيد الخوادم يقدّم النماذج على المسرّعات، وليس تطبيقاً لسطح المكتب.** **يفترض البدء السريع 4 بطاقات NVIDIA، مع 8 أنوية و96 GiB من الذاكرة لكل نسخة من النموذج.**',
    quickAnswerTop: {
      ar: {
        question: 'ما العتاد الذي يتطلبه البدء السريع في llm-d؟',
        answer: 'الإعداد الافتراضي في [البدء السريع](https://llm-d.ai/docs/getting-started/quickstart) نسختان لكل منهما بطاقتان، أي 4 بطاقات NVIDIA، والعتاد المرجعي H100 80 GB، والنموذج Qwen/Qwen3-32B.',
        bullets: [
          'يمكن تقليل عدد النسخ والتوازي لإعداد NVIDIA أصغر.',
          'يوجد أيضاً إعداد يعمل على CPU بالنموذج الأصغر Qwen3-1.7B.',
          'تحتاج kubectl وHelm ورمز Hugging Face محفوظاً كسرّ.',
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
        label: 'قبل تثبيت llm-d',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو llm-d؟',
        anchor: 'what-is-llm-d',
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
            text: 'llm-d طبقة مفتوحة المصدر فوق vLLM وSGLang توجّه خدمة النماذج وتوسّعها وتشغّلها على Kubernetes.',
          },
          {
            type: 'plain-terms',
            text: 'لديك عنقود بمسرّعات، فيوزّع llm-d الطلبات عليه ويُبقي الخدمة تعمل.',
          },
        ],
        items: [
          'الإصدار الحالي 1.1.0 بتاريخ 7 ديسمبر 2026؛ وآخر تغيير في المستودع رُصد في 24 ديسمبر 2026.',
          'الرخصة: Apache 2.0؛ مشروع sandbox في CNCF.',
          'خوادم النماذج: vLLM وSGLang.',
          'الجهات المؤسِّسة كما يذكرها المشروع: Red Hat وGoogle Cloud وIBM Research وCoreWeave وNVIDIA.',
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
        title: 'قبل تثبيت llm-d',
        content: '**تحقّق من هذه النقاط قبل اختياره.**',
        items: [
          'العتاد: يحتاج [البدء السريع](https://llm-d.ai/docs/getting-started/quickstart) الافتراضي 4 بطاقات NVIDIA و96 GiB لكل نسخة.',
          'التعريفات: تذكر [صفحة المسرّعات](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) أن الصور الافتراضية تعتمد CUDA 13.0، ما يتطلب عادةً تعريف R580 أو أحدث.',
          'أجهزة Mac: لا يرد Apple Silicon في جدول المسرّعات.',
          'الأمان: تتضمن [تنبيهات](https://github.com/llm-d/llm-d/security/advisories) 10 ديسمبر 2026 تنبيهاً حرجاً لبوابة المعالجة الدفعية، ويُذكر أنه أُصلح في 1.1.0.',
          'ما تضيفه هذه الصفحة: الحد الأدنى للعتاد، وشرط التعريفات، والإصدارات المُصلَحة.',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'ما هو llm-d؟',
        content: [
          '**يصف llm-d نفسه بأنه حزمة لخدمة الاستدلال الموزّع في بيئات الإنتاج على Kubernetes.** ويضيف التوجيه والتشغيل فوق خوادم مثل vLLM وSGLang.',
          'ينشر المشروع وصفات نشر مجرَّبة يسمّيها «well-lit paths» على شكل أدلة ومخططات Helm.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**انسخ المستودع من فرع الإصدار واتبع البدء السريع باستخدام kubectl وHelm.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[llm-d.ai](https://llm-d.ai)',
          },
          {
            'البند': 'المصدر',
            'التفاصيل': '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d)، الفرع release-1.1',
          },
          {
            'البند': 'الأدوات',
            'التفاصيل': 'kubectl وhelm',
          },
          {
            'البند': 'الدليل',
            'التفاصيل': '[البدء السريع](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني؛ Apache 2.0',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[سياسة الخصوصية](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'إعداد متعدد الخطوات لمن يشغّل Kubernetes، ولا يوجد برنامج تثبيت.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مستمد من وثائق المشروع ومستودعه، ولم يُختبر أي منه.**',
        ],
        items: [
          'توجيه يراعي ذاكرة البادئة والحمل.',
          'تفريغ متدرّج لذاكرة KV إلى ذاكرة المعالج أو القرص.',
          'فصل مرحلتي prefill وdecode وتوازي خبراء واسع للنماذج الكبيرة.',
          'توسّع تلقائي، وضبط للأولوية والإنصاف، ومعالجة دفعية متوافقة مع OpenAI.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**تُعالَج النماذج والطلبات على العنقود الذي تشغّله.** يُنزّل البدء السريع الأوزان من Hugging Face برمزك؛ وموقع العنقود، على عتادك أو في السحابة، يحدد مكان معالجة الأوامر النصية.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**مناسب:** لفرق المنصات التي تخدم مستخدمين كثيرين على عنقود متعدد البطاقات.',
          '**مناسب:** للجهات المعتمدة على Kubernetes مع vLLM أو SGLang.',
          '**غير مناسب:** لحاسوب منزلي واحد أو جهاز Mac.',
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
            'التطبيق': '[NVIDIA Dynamo](/ar/power-local-llm/dynamo-review)',
            'أوجه الاختلاف': 'إطار NVIDIA للاستدلال الموزّع على نطاق مراكز البيانات.',
          },
          {
            'التطبيق': '[KServe](/ar/power-local-llm/kserve-review)',
            'أوجه الاختلاف': 'منصة عامة لخدمة النماذج على Kubernetes.',
          },
          {
            'التطبيق': '[LLMKube](/ar/power-local-llm/llmkube-review)',
            'أوجه الاختلاف': 'مشغّل Kubernetes يذكر أيضاً دعم Apple Silicon.',
          },
          {
            'التطبيق': '[GPUStack](/ar/power-local-llm/gpustack-review)',
            'أوجه الاختلاف': 'مدير عناقيد GPU للنماذج المحلية داخل المؤسسة.',
          },
        ],
        note: 'تتغيّر الميزات والتراخيص، فتحقّق من كل مشروع. لم يُختبر أي منها مقابل llm-d.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل llm-d نموذج؟',
            a: 'لا. هو برنامج لخدمة النماذج، وتُنزَّل نماذج مثل Qwen أو gpt-oss منفصلة.',
          },
          {
            q: 'هل يشترط بطاقات NVIDIA؟',
            a: 'لا. تذكر صفحة المسرّعات أيضاً AMD وIntel XPU وGoogle TPU ومعالجات x86 وغيرها، وNVIDIA هي الافتراضية في الأدلة.',
          },
          {
            q: 'هل يمكن تجربته دون عنقود كبير؟',
            a: 'إعداد المعالج بنموذج صغير يخفض العتبة، لكنه يظل يعمل على Kubernetes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'llm-d موجّه للفرق التي تشغّل Kubernetes وتريد استثماراً أفضل لعدة مسرّعات. أما لجهاز واحد فهو أكبر بكثير من الحاجة، فابدأ ببيئة مثل Ollama أو خادم vLLM واحد.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[llm-d.ai](https://llm-d.ai) — موقع المشروع، اطُّلع عليه في 25 ديسمبر 2026.',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — ملف README والإصدارات والرخصة.',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — العتاد وخطوات الإعداد.',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — المسرّعات والتعريفات المدعومة.',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — صدر في 7 ديسمبر 2026.',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — التنبيهات المنشورة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[NVIDIA Dynamo](/ar/power-local-llm/dynamo-review) — إطار NVIDIA للاستدلال الموزّع على نطاق مراكز البيانات.',
          '[KServe](/ar/power-local-llm/kserve-review) — منصة عامة لخدمة النماذج على Kubernetes.',
          '[LLMKube](/ar/power-local-llm/llmkube-review) — مشغّل Kubernetes يذكر أيضاً دعم Apple Silicon.',
          '[GPUStack](/ar/power-local-llm/gpustack-review) — مدير عناقيد GPU للنماذج المحلية داخل المؤسسة.',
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
    theme: 'Overview & Reference',
    title: 'llm-d: Kubernetes LLM 서빙',
    seoTitle: 'llm-d: Kubernetes LLM 서빙',
    intro: 'llm-d는 Kubernetes에서 분산 LLM 추론을 수행하는 Apache 2.0 라이선스 스택으로, Cloud Native Computing Foundation의 샌드박스 프로젝트입니다. 이 리뷰는 [프로젝트 웹사이트](https://llm-d.ai), 문서, 저장소, 릴리스를 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 llm-d를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'llm-d는 내 Kubernetes 클러스터에서 여러 가속기에 걸쳐 모델을 서빙하는 클러스터 소프트웨어입니다. 기본 퀵스타트는 NVIDIA GPU 4개 기준입니다.',
    twitterDescription: 'llm-d는 내 Kubernetes 클러스터에서 여러 가속기에 걸쳐 모델을 서빙하는 클러스터 소프트웨어입니다. 기본 퀵스타트는 NVIDIA GPU 4개 기준입니다.',
    audience: '로컬 AI 모델을 대규모로 제공하려 하며 하드웨어와 운영 요구 사항을 먼저 알아야 하는 플랫폼 엔지니어.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'llm-d 리뷰',
    targetKeywords: [
      'llm-d 리뷰',
      'llm-d 요구 사항',
      'llm-d 퀵스타트',
      'llm-d kubernetes',
      'llm-d vllm',
      '분산 LLM 추론',
    ],
    current_models_mentioned: [
      'Qwen3-32B',
      'Qwen3-1.7B',
    ],
    current_hardware_mentioned: [
      'H100 80 GB',
      'Kubernetes cluster',
    ],
    leadAnswerBlock: '**llm-d는 데스크톱 앱이 아니라 가속기에서 모델을 서빙하는 클러스터 소프트웨어입니다.** **기본 퀵스타트는 NVIDIA GPU 4개와 복제본당 CPU 8개, 메모리 96 GiB를 전제로 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'llm-d 퀵스타트에는 어떤 하드웨어가 필요합니까?',
        answer: '[퀵스타트](https://llm-d.ai/docs/getting-started/quickstart)의 기본값은 GPU 2개씩인 복제본 2개, 즉 NVIDIA GPU 4개이며 기준 하드웨어는 H100 80 GB, 배포 모델은 Qwen/Qwen3-32B입니다.',
        bullets: [
          '복제본 수와 텐서 병렬도를 줄이면 더 작은 NVIDIA 구성이 가능합니다.',
          '작은 Qwen3-1.7B를 CPU에서 돌리는 구성도 문서에 있습니다.',
          'kubectl, Helm, 시크릿으로 저장한 Hugging Face 토큰이 필요합니다.',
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
        label: 'llm-d 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'llm-d란?',
        anchor: 'what-is-llm-d',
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
            text: 'llm-d는 vLLM과 SGLang 위에서 Kubernetes의 LLM 서빙을 라우팅, 확장, 운영하는 오픈소스 계층입니다.',
          },
          {
            type: 'plain-terms',
            text: '가속기가 있는 클러스터가 있으면 llm-d가 요청을 나눠 보내고 서비스를 유지합니다.',
          },
        ],
        items: [
          '현재 버전은 2026년 12월 7일 공개된 1.1.0이며, 저장소에서 확인한 마지막 변경일은 2026년 12월 24일입니다.',
          '라이선스: Apache 2.0, CNCF 샌드박스 프로젝트.',
          '모델 서버: vLLM과 SGLang.',
          '프로젝트가 밝힌 설립 참여사: Red Hat, Google Cloud, IBM Research, CoreWeave, NVIDIA.',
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
        title: 'llm-d 설치 전에',
        content: '**선택하기 전에 다음 항목을 확인해야 합니다.**',
        items: [
          '하드웨어: 기본 [퀵스타트](https://llm-d.ai/docs/getting-started/quickstart)에는 NVIDIA GPU 4개와 복제본당 96 GiB가 필요합니다.',
          '드라이버: [가속기 페이지](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md)에 따르면 기본 이미지는 CUDA 13.0 기반이라 보통 R580 이상 드라이버가 필요합니다.',
          'Mac: 가속기 표에 Apple Silicon 항목이 없습니다.',
          '보안: 2026년 12월 10일 [권고](https://github.com/llm-d/llm-d/security/advisories)에는 배치 게이트웨이의 치명적 항목이 있으며 1.1.0에서 수정됐다고 표시돼 있습니다.',
          '이 페이지가 더하는 것: 최소 하드웨어, 드라이버 조건, 수정 버전.',
        ],
      },
      overview: {
        id: 'what-is-llm-d',
        title: 'llm-d란?',
        content: [
          '**llm-d는 Kubernetes 운영 환경용 분산 추론 서빙 스택이라고 설명합니다.** vLLM, SGLang 같은 모델 서버 위에 라우팅과 운영 기능을 더합니다.',
          '검증된 배포 방법을 "well-lit paths"라는 이름으로 가이드와 Helm 차트로 제공합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**릴리스 브랜치를 클론하고 kubectl과 Helm으로 퀵스타트를 따라갑니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[llm-d.ai](https://llm-d.ai)',
          },
          {
            '항목': '소스',
            '내용': '[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), release-1.1 브랜치',
          },
          {
            '항목': '도구',
            '내용': 'kubectl, helm',
          },
          {
            '항목': '가이드',
            '내용': '[퀵스타트](https://llm-d.ai/docs/getting-started/quickstart)',
          },
          {
            '항목': '가격',
            '내용': '무료, Apache 2.0',
          },
          {
            '항목': '개인정보처리방침',
            '내용': '[개인정보처리방침](https://www.redhat.com/en/about/privacy-policy)',
          },
        ],
        note: 'Kubernetes를 운영하는 사람을 위한 여러 단계의 설치이며, 설치 프로그램은 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 내용은 프로젝트 문서와 저장소에 근거하며, 직접 시험하지는 않았습니다.**',
        ],
        items: [
          '프리픽스 캐시와 부하를 고려한 요청 라우팅.',
          'KV 캐시를 CPU 메모리나 디스크로 계층 오프로딩.',
          '대형 모델을 위한 prefill/decode 분리와 대규모 전문가 병렬화.',
          '자동 확장, 우선순위·공정성 제어, OpenAI 호환 배치 처리.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**모델과 요청은 직접 운영하는 클러스터에서 처리됩니다.** 퀵스타트는 사용자의 토큰으로 Hugging Face에서 가중치를 내려받으며, 클러스터가 자체 장비인지 클라우드인지에 따라 프롬프트 처리 위치가 정해집니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 다중 GPU 클러스터에서 많은 사용자를 지원하는 플랫폼 팀.',
          '**적합:** Kubernetes와 vLLM 또는 SGLang을 표준으로 쓰는 조직.',
          '**부적합:** 가정용 PC 한 대나 Mac.',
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
            '앱': '[NVIDIA Dynamo](/ko/power-local-llm/dynamo-review)',
            '차이점': '데이터센터 규모 분산 추론을 위한 NVIDIA 프레임워크.',
          },
          {
            '앱': '[KServe](/ko/power-local-llm/kserve-review)',
            '차이점': 'Kubernetes용 범용 모델 서빙 플랫폼.',
          },
          {
            '앱': '[LLMKube](/ko/power-local-llm/llmkube-review)',
            '차이점': 'Apple Silicon도 지원 대상으로 적는 Kubernetes 오퍼레이터.',
          },
          {
            '앱': '[GPUStack](/ko/power-local-llm/gpustack-review)',
            '차이점': '사내 로컬 모델용 GPU 클러스터 관리자.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트에서 확인해야 합니다. llm-d와 비교 시험한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'llm-d는 모델입니까?',
            a: '아닙니다. 서빙 소프트웨어이며 Qwen, gpt-oss 같은 모델은 따로 내려받습니다.',
          },
          {
            q: 'NVIDIA GPU가 꼭 필요합니까?',
            a: '아닙니다. AMD, Intel XPU, Google TPU, x86 CPU 등도 안내되며 가이드의 기본값이 NVIDIA입니다.',
          },
          {
            q: '큰 클러스터 없이 시험할 수 있습니까?',
            a: '작은 모델의 CPU 구성으로 문턱은 낮아지지만 Kubernetes에서 실행해야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'llm-d는 이미 Kubernetes를 운영하며 여러 가속기를 더 잘 활용하려는 팀을 위한 도구입니다. 장비 한 대에는 과하므로 Ollama나 단일 vLLM 서버부터 시작하는 편이 좋습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[llm-d.ai](https://llm-d.ai) — 프로젝트 웹사이트, 2026년 12월 25일 확인.',
          '[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, 릴리스, 라이선스.',
          '[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — 하드웨어와 설치 절차.',
          '[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — 지원 가속기와 드라이버.',
          '[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — 2026년 12월 7일 공개.',
          '[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — 게시된 권고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[NVIDIA Dynamo](/ko/power-local-llm/dynamo-review) — 데이터센터 규모 분산 추론을 위한 NVIDIA 프레임워크.',
          '[KServe](/ko/power-local-llm/kserve-review) — Kubernetes용 범용 모델 서빙 플랫폼.',
          '[LLMKube](/ko/power-local-llm/llmkube-review) — Apple Silicon도 지원 대상으로 적는 Kubernetes 오퍼레이터.',
          '[GPUStack](/ko/power-local-llm/gpustack-review) — 사내 로컬 모델용 GPU 클러스터 관리자.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
