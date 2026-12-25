// Power Local LLM — FeatureAppPost review: Triton Inference Server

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
    title: 'Triton Inference Server Dropped Windows in 2.70.0',
    seoTitle: 'Triton Inference Server Dropped Windows in 2.70.0',
    intro: 'Triton Inference Server is NVIDIA’s BSD-3-Clause model server, now also named NVIDIA Dynamo-Triton. This review is based on [NVIDIA’s product page](https://developer.nvidia.com/dynamo-triton), the repository, its documentation and release notes, read on 25 December 2026; PromptQuorum has not installed or tested Triton.',
    metaDescription: 'Triton serves TensorRT, PyTorch and ONNX models over HTTP and gRPC, but newer releases have no Windows build. Setup, security notes and options.',
    twitterDescription: 'Triton Inference Server review: the Windows removal, upgrade breaks and deployment care.',
    audience: 'Teams who want to serve local AI models on their own servers and need the platform limits first.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server Review',
    targetKeywords: [
      'Triton Inference Server review',
      'Triton Inference Server Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'Triton model serving',
      'tritonserver install',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    originalSource: 'https://developer.nvidia.com/dynamo-triton',
    nugget: {
      angle: 'dropped Windows in 2.70.0',
      fact: 'The release notes of Triton Inference Server 2.70.0 (26 June 2026) state that the Windows server build was dropped and Windows was removed from the core build and documentation.',
      sourceUrl: 'https://github.com/triton-inference-server/server/releases/tag/v2.70.0',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Triton Inference Server is a server program for Linux, not a desktop app.** **Plan on a container, a model repository and your own access controls.**',
    quickAnswerTop: {
      en: {
        question: 'Does Triton Inference Server still run on Windows?',
        answer: 'Current releases ship no Windows server build. The [2.70.0 release notes](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) say the Windows build was dropped, although NVIDIA’s product page still mentioned Windows binaries when read.',
        bullets: [
          'Release 2.70.0 removed the Windows server build.',
          'Release 2.76.0 assets are Linux x86_64 and aarch64 builds plus client files.',
          'A model repository is needed before the server is useful.',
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
        label: 'Before You Install Triton Inference Server',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Triton Inference Server?',
        anchor: 'what-is-triton-inference-server',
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
            text: 'Triton serves models from several frameworks over HTTP and gRPC on GPUs or CPUs.',
          },
          {
            type: 'plain-terms',
            text: 'You put model files in a folder, start the server, and your programs send it requests.',
          },
        ],
        items: [
          'Current release: 2.76.0, published 22 December 2026, matching container 26.12.',
          'Frameworks include TensorRT, PyTorch, ONNX, OpenVINO, Python and RAPIDS FIL.',
          'Licence: BSD 3-Clause; NVIDIA sells support through NVIDIA AI Enterprise.',
          'CPU-only serving is possible; the quickstart shows a run without GPUs.',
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
        title: 'Before You Install Triton Inference Server',
        content: '**Check these points before you choose it.**',
        items: [
          'Windows: the server build was removed in [release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0).',
          'Security: the [deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) says Triton is meant to sit behind a gateway or proxy and not be exposed to an untrusted network.',
          'Code execution: the same guide says some backends run code from the model repository without a sandbox, so load only models you trust.',
          'Upgrades: [release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) moves containers to Ubuntu 26.04 and Python 3.14, and the Python gRPC client needs `protobuf>=7.35.1,<8.0` and `grpcio>=1.86.0`.',
          'Language models: NVIDIA offers Dynamo separately for LLM use cases, and the 2.76.0 notes say the TensorRT-LLM backend container is not included.',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: 'What Is Triton Inference Server?',
        content: [
          '**Triton is an inference server that loads models from a repository folder and answers requests over HTTP or gRPC.** It supports dynamic and sequence batching and model ensembles.',
          'NVIDIA’s page lists NVIDIA GPUs, non-NVIDIA accelerators, and x86 and ARM CPUs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Use NVIDIA’s container image; release builds are also on GitHub.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            Item: 'Source',
            Details: '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            Item: 'Container',
            Details: '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            Item: 'Guide',
            Details: '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            Item: 'Security',
            Details: '[Deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            Item: 'Price',
            Details: 'Free; BSD 3-Clause',
          },
        ],
        note: 'Pulling the image is only the first step: you also need a model repository and a terminal. There is no desktop installer.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project’s own sources; none of it was tested.**',
        ],
        items: [
          'HTTP and gRPC endpoints, including the KServe protocol.',
          'Dynamic batching and sequence batching.',
          'Ensembles that chain several models.',
          'Custom backends in C++ and Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**The server runs on machines you control.** Models are read from your own repository; dynamic repository updates are disabled by default, according to the deployment guide.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** teams serving several model types on Linux servers.',
          '**Good fit:** setups that need batching and ensembles behind a gateway.',
          '**Poor fit:** Windows users and people who want a one-click chat app.',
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
            App: '[Dynamo](/power-local-llm/dynamo-review)',
            'Where it differs': 'NVIDIA’s separate framework for LLM serving.',
          },
          {
            App: '[KServe](/power-local-llm/kserve-review)',
            'Where it differs': 'A Kubernetes platform for model serving.',
          },
          {
            App: '[TensorRT-LLM](/power-local-llm/tensorrt-llm-explained)',
            'Where it differs': 'A library focused on language models on NVIDIA GPUs.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against Triton Inference Server.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Triton the same as Dynamo-Triton?',
            a: 'Yes. NVIDIA’s page says Dynamo-Triton was formerly named Triton Inference Server.',
          },
          {
            q: 'Can it run without a GPU?',
            a: 'Yes. The quickstart describes running the container on a CPU-only system.',
          },
          {
            q: 'Is the server free?',
            a: 'The code is open source under BSD 3-Clause; paid support comes with NVIDIA AI Enterprise.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Triton makes sense for Linux teams that serve mixed model types and can run a gateway in front of it. Windows users should not plan on current releases, and every upgrade deserves a look at the breaking changes.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — read 25 December 2026.',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — README and licence.',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — published 22 December 2026.',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — Windows removal, published 26 June 2026.',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — setup steps.',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — trust and network advice.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Dynamo](/power-local-llm/dynamo-review) — NVIDIA’s separate framework for LLM serving.',
          '[KServe](/power-local-llm/kserve-review) — A Kubernetes platform for model serving.',
          '[TensorRT-LLM](/power-local-llm/tensorrt-llm-explained) — A library focused on language models on NVIDIA GPUs.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Triton Inference Server Dropped Windows in 2.70.0',
      description: 'Triton serves TensorRT, PyTorch and ONNX models over HTTP and gRPC, but newer releases have no Windows build. Setup, security notes and options.',
      url: 'https://www.promptquorum.com/power-local-llm/triton-inference-server-review',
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
        audienceType: 'Teams serving machine learning models on their own servers',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Triton Inference Server',
        },
        {
          '@type': 'Thing',
          name: 'model serving',
        },
        {
          '@type': 'Thing',
          name: 'NVIDIA Dynamo-Triton',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/triton-inference-server-review',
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
          name: 'Triton Inference Server Review',
          item: 'https://www.promptquorum.com/power-local-llm/triton-inference-server-review',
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
    title: 'Triton Inference Server: Windows ab 2.70.0 gestrichen',
    seoTitle: 'Triton Inference Server: Windows ab 2.70.0 gestrichen',
    intro: 'Triton Inference Server ist NVIDIAs Modellserver unter BSD-3-Clause, inzwischen auch NVIDIA Dynamo-Triton genannt. Dieses Review stützt sich auf die [Produktseite von NVIDIA](https://developer.nvidia.com/dynamo-triton), Repository, Dokumentation und Release Notes, gelesen am 25. Dezember 2026; PromptQuorum hat Triton weder installiert noch getestet.',
    metaDescription: 'Triton bedient TensorRT-, PyTorch- und ONNX-Modelle per HTTP und gRPC, neuere Versionen haben aber keinen Windows-Build. Setup und Sicherheit.',
    twitterDescription: 'Triton-Review: Windows-Streichung, Brüche beim Update und sorgsamer Betrieb.',
    audience: 'Teams, die lokale KI-Modelle auf eigenen Servern bereitstellen und vorab die Plattformgrenzen kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server Review',
    targetKeywords: [
      'Triton Inference Server Review',
      'Triton Inference Server Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'Triton Modelle bereitstellen',
      'tritonserver Installation',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**Triton Inference Server ist ein Serverprogramm für Linux, keine Desktop-App.** **Planen Sie Container, Modell-Repository und eigene Zugriffskontrolle ein.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Triton Inference Server noch unter Windows?',
        answer: 'Aktuelle Releases enthalten keinen Windows-Server. Laut den [Release Notes 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) wurde der Windows-Build gestrichen, obwohl NVIDIAs Produktseite beim Lesen noch Windows-Binärdateien erwähnte.',
        bullets: [
          'Release 2.70.0 hat den Windows-Server entfernt.',
          'Die Dateien von 2.76.0 sind Linux-Builds für x86_64 und aarch64 plus Client-Dateien.',
          'Ohne Modell-Repository nützt der Server nichts.',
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
        label: 'Was ist Triton Inference Server?',
        anchor: 'what-is-triton-inference-server',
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
            text: 'Triton stellt Modelle mehrerer Frameworks per HTTP und gRPC auf GPU oder CPU bereit.',
          },
          {
            type: 'plain-terms',
            text: 'Sie legen Modelldateien in einen Ordner, starten den Server, und Ihre Programme senden Anfragen.',
          },
        ],
        items: [
          'Aktuelle Version: 2.76.0 vom 22. Dezember 2026, passend zum Container 26.12.',
          'Frameworks: unter anderem TensorRT, PyTorch, ONNX, OpenVINO, Python und RAPIDS FIL.',
          'Lizenz: BSD 3-Clause; Support verkauft NVIDIA über NVIDIA AI Enterprise.',
          'Betrieb ohne GPU ist möglich; der Schnellstart zeigt das.',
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
          'Windows: Der Server-Build wurde in [Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) entfernt.',
          'Sicherheit: Laut [Deployment-Leitfaden](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) gehört Triton hinter ein Gateway oder einen Proxy und nicht in ein nicht vertrauenswürdiges Netz.',
          'Codeausführung: Laut demselben Leitfaden führen manche Backends Code aus dem Modell-Repository ohne Sandbox aus; laden Sie nur vertrauenswürdige Modelle.',
          'Updates: [Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) stellt die Container auf Ubuntu 26.04 und Python 3.14 um; der Python-gRPC-Client braucht `protobuf>=7.35.1,<8.0` und `grpcio>=1.86.0`.',
          'Sprachmodelle: Für LLMs bietet NVIDIA Dynamo separat an; laut den Notes zu 2.76.0 fehlt der TensorRT-LLM-Backend-Container.',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: 'Was ist Triton Inference Server?',
        content: [
          '**Triton ist ein Inferenzserver, der Modelle aus einem Repository-Ordner lädt und Anfragen per HTTP oder gRPC beantwortet.** Er unterstützt dynamisches und Sequenz-Batching sowie Modell-Ensembles.',
          'NVIDIAs Seite nennt NVIDIA-GPUs, fremde Beschleuniger sowie x86- und ARM-CPUs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Nutzen Sie NVIDIAs Container-Image; Release-Builds liegen auch auf GitHub.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            Punkt: 'Quelle',
            Angaben: '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            Punkt: 'Container',
            Angaben: '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            Punkt: 'Anleitung',
            Angaben: '[Schnellstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            Punkt: 'Sicherheit',
            Angaben: '[Deployment-Leitfaden](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; BSD 3-Clause',
          },
        ],
        note: 'Das Image zu laden ist nur der erste Schritt: Sie brauchen auch ein Modell-Repository und ein Terminal. Einen Desktop-Installer gibt es nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus den Quellen des Projekts; nichts davon wurde getestet.**',
        ],
        items: [
          'HTTP- und gRPC-Endpunkte, auch mit KServe-Protokoll.',
          'Dynamisches Batching und Sequenz-Batching.',
          'Ensembles, die mehrere Modelle verketten.',
          'Eigene Backends in C++ und Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Der Server läuft auf Ihren Rechnern.** Modelle kommen aus Ihrem Repository; dynamische Repository-Änderungen sind laut Deployment-Leitfaden standardmäßig abgeschaltet.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Teams mit mehreren Modelltypen auf Linux-Servern.',
          '**Passt gut:** für Aufbauten mit Batching und Ensembles hinter einem Gateway.',
          '**Passt schlecht:** für Windows-Nutzer und wer eine Chat-App per Klick sucht.',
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
            App: '[Dynamo](/de/power-local-llm/dynamo-review)',
            Unterschied: 'NVIDIAs separates Framework für LLM-Serving.',
          },
          {
            App: '[KServe](/de/power-local-llm/kserve-review)',
            Unterschied: 'Eine Kubernetes-Plattform für Model Serving.',
          },
          {
            App: '[TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained)',
            Unterschied: 'Eine Bibliothek für Sprachmodelle auf NVIDIA-GPUs.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen Triton Inference Server getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Triton dasselbe wie Dynamo-Triton?',
            a: 'Ja. Laut NVIDIAs Seite hieß Dynamo-Triton früher Triton Inference Server.',
          },
          {
            q: 'Läuft er ohne GPU?',
            a: 'Ja. Der Schnellstart beschreibt den Container auf einem reinen CPU-System.',
          },
          {
            q: 'Ist der Server kostenlos?',
            a: 'Der Code ist Open Source unter BSD 3-Clause; bezahlten Support gibt es mit NVIDIA AI Enterprise.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Triton passt zu Linux-Teams, die gemischte Modelltypen bereitstellen und ein Gateway davor betreiben können. Windows-Nutzer sollten nicht mit aktuellen Releases planen, und vor jedem Update lohnt ein Blick auf die Breaking Changes.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — gelesen am 25. Dezember 2026.',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — README und Lizenz.',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — veröffentlicht am 22. Dezember 2026.',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — Entfernung von Windows, 26. Juni 2026.',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — Einrichtung.',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — Hinweise zu Vertrauen und Netzwerk.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Dynamo](/de/power-local-llm/dynamo-review) — NVIDIAs separates Framework für LLM-Serving.',
          '[KServe](/de/power-local-llm/kserve-review) — Eine Kubernetes-Plattform für Model Serving.',
          '[TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained) — Eine Bibliothek für Sprachmodelle auf NVIDIA-GPUs.',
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
    title: 'Triton Inference Server abandonne Windows dès 2.70.0',
    seoTitle: 'Triton Inference Server abandonne Windows dès 2.70.0',
    intro: 'Triton Inference Server est le serveur de modèles de NVIDIA sous BSD-3-Clause, désormais aussi appelé NVIDIA Dynamo-Triton. Cet avis repose sur la [page produit de NVIDIA](https://developer.nvidia.com/dynamo-triton), le dépôt, la documentation et les notes de version, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Triton.',
    metaDescription: 'Triton sert des modèles TensorRT, PyTorch et ONNX en HTTP et gRPC, mais les versions récentes n’ont plus de build Windows. Sécurité et options.',
    twitterDescription: 'Avis Triton Inference Server : retrait de Windows, ruptures et précautions.',
    audience: 'Équipes qui veulent servir des modèles d’IA locale sur leurs serveurs et connaître d’abord les limites.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server Avis',
    targetKeywords: [
      'avis Triton Inference Server',
      'Triton Inference Server Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'servir des modèles Triton',
      'installer tritonserver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**Triton Inference Server est un programme serveur pour Linux, pas une application de bureau.** **Prévoyez un conteneur, un dépôt de modèles et vos propres contrôles d’accès.**',
    quickAnswerTop: {
      fr: {
        question: 'Triton Inference Server fonctionne-t-il encore sous Windows ?',
        answer: 'Les versions actuelles ne livrent aucun serveur Windows. Les [notes de la version 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) indiquent que ce build a été abandonné, alors que la page produit de NVIDIA mentionnait encore des binaires Windows à la lecture.',
        bullets: [
          'La version 2.70.0 a retiré le serveur Windows.',
          'Les fichiers de la 2.76.0 sont des builds Linux x86_64 et aarch64 et des clients.',
          'Sans dépôt de modèles, le serveur ne sert à rien.',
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
        label: 'Qu’est-ce que Triton Inference Server ?',
        anchor: 'what-is-triton-inference-server',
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
            text: 'Triton sert des modèles de plusieurs frameworks en HTTP et gRPC, sur GPU ou CPU.',
          },
          {
            type: 'plain-terms',
            text: 'Vous placez les fichiers de modèles dans un dossier, lancez le serveur, et vos programmes l’interrogent.',
          },
        ],
        items: [
          'Version actuelle : 2.76.0, publiée le 22 décembre 2026, liée au conteneur 26.12.',
          'Frameworks : TensorRT, PyTorch, ONNX, OpenVINO, Python et RAPIDS FIL, entre autres.',
          'Licence : BSD 3-Clause ; NVIDIA vend le support via NVIDIA AI Enterprise.',
          'Un service sans GPU est possible ; le démarrage rapide le montre.',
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
          'Windows : le serveur a été retiré dans la [version 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0).',
          'Sécurité : selon le [guide de déploiement](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md), Triton se place derrière une passerelle ou un proxy et ne doit pas être exposé à un réseau non fiable.',
          'Exécution de code : selon le même guide, certains backends exécutent du code du dépôt de modèles sans bac à sable ; chargez seulement des modèles fiables.',
          'Mises à jour : la [version 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) passe les conteneurs à Ubuntu 26.04 et Python 3.14, et le client gRPC Python exige `protobuf>=7.35.1,<8.0` et `grpcio>=1.86.0`.',
          'Modèles de langage : NVIDIA propose Dynamo à part pour les LLM, et les notes 2.76.0 indiquent que le conteneur du backend TensorRT-LLM n’est pas inclus.',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: 'Qu’est-ce que Triton Inference Server ?',
        content: [
          '**Triton est un serveur d’inférence qui charge des modèles depuis un dossier et répond en HTTP ou gRPC.** Il gère le batching dynamique et de séquences ainsi que les ensembles de modèles.',
          'La page de NVIDIA cite les GPU NVIDIA, d’autres accélérateurs et les CPU x86 et ARM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir et installer',
        content: [
          '**Utilisez l’image de conteneur de NVIDIA ; des builds figurent aussi sur GitHub.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            'Élément': 'Source',
            'Détails': '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            'Élément': 'Conteneur',
            'Détails': '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            'Élément': 'Guide',
            'Détails': '[Démarrage rapide](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            'Élément': 'Sécurité',
            'Détails': '[Guide de déploiement](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Gratuit ; BSD 3-Clause',
          },
        ],
        note: 'Télécharger l’image n’est que la première étape : il faut aussi un dépôt de modèles et un terminal. Pas d’installateur de bureau.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les points suivants viennent des sources du projet ; aucun n’a été testé.**',
        ],
        items: [
          'Points d’accès HTTP et gRPC, dont le protocole KServe.',
          'Batching dynamique et de séquences.',
          'Ensembles qui enchaînent plusieurs modèles.',
          'Backends personnalisés en C++ et Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: '**Le serveur tourne sur vos machines.** Les modèles viennent de votre dépôt ; les mises à jour dynamiques sont désactivées par défaut selon le guide de déploiement.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui pas',
        items: [
          '**Bon choix :** équipes servant plusieurs types de modèles sur Linux.',
          '**Bon choix :** besoins de batching et d’ensembles derrière une passerelle.',
          '**Mauvais choix :** utilisateurs Windows ou amateurs d’un chat en un clic.',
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
            Application: '[Dynamo](/fr/power-local-llm/dynamo-review)',
            'Différence': 'Le framework distinct de NVIDIA pour les LLM.',
          },
          {
            Application: '[KServe](/fr/power-local-llm/kserve-review)',
            'Différence': 'Une plateforme Kubernetes de service de modèles.',
          },
          {
            Application: '[TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained)',
            'Différence': 'Une bibliothèque pour modèles de langage sur GPU NVIDIA.',
          },
        ],
        note: 'Fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à Triton Inference Server.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Triton et Dynamo-Triton sont-ils identiques ?',
            a: 'Oui. Selon la page de NVIDIA, Dynamo-Triton s’appelait auparavant Triton Inference Server.',
          },
          {
            q: 'Fonctionne-t-il sans GPU ?',
            a: 'Oui. Le démarrage rapide décrit le conteneur sur un système avec CPU seul.',
          },
          {
            q: 'Le serveur est-il gratuit ?',
            a: 'Le code est open source sous BSD 3-Clause ; le support payant passe par NVIDIA AI Enterprise.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Triton convient aux équipes Linux qui servent des modèles variés et placent une passerelle devant. Les utilisateurs Windows ne devraient pas compter sur les versions actuelles, et chaque mise à jour mérite un coup d’œil aux ruptures.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — lue le 25 décembre 2026.',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — README et licence.',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — publiée le 22 décembre 2026.',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — retrait de Windows, 26 juin 2026.',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — étapes de mise en route.',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — conseils de confiance et de réseau.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Dynamo](/fr/power-local-llm/dynamo-review) — Le framework distinct de NVIDIA pour les LLM.',
          '[KServe](/fr/power-local-llm/kserve-review) — Une plateforme Kubernetes de service de modèles.',
          '[TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained) — Une bibliothèque pour modèles de langage sur GPU NVIDIA.',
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
    title: 'Triton Inference Server dejó Windows en la 2.70.0',
    seoTitle: 'Triton Inference Server dejó Windows en la 2.70.0',
    intro: 'Triton Inference Server es el servidor de modelos de NVIDIA con licencia BSD-3-Clause, llamado ahora también NVIDIA Dynamo-Triton. Esta reseña se basa en la [página de producto de NVIDIA](https://developer.nvidia.com/dynamo-triton), el repositorio, la documentación y las notas de versión, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Triton.',
    metaDescription: 'Triton sirve modelos TensorRT, PyTorch y ONNX por HTTP y gRPC, pero las versiones nuevas no traen build de Windows. Seguridad y alternativas.',
    twitterDescription: 'Reseña de Triton Inference Server: adiós a Windows, cambios incompatibles y cuidado.',
    audience: 'Equipos que quieren servir modelos de IA local en sus servidores y conocer antes los límites.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server Reseña',
    targetKeywords: [
      'reseña Triton Inference Server',
      'Triton Inference Server Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'servir modelos con Triton',
      'instalar tritonserver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**Triton Inference Server es un programa de servidor para Linux, no una aplicación de escritorio.** **Cuenta con un contenedor, un repositorio de modelos y tus propios controles de acceso.**',
    quickAnswerTop: {
      es: {
        question: '¿Triton Inference Server todavía funciona en Windows?',
        answer: 'Las versiones actuales no incluyen servidor para Windows. Las [notas de la 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) dicen que se eliminó ese build, aunque la página de producto de NVIDIA aún mencionaba binarios de Windows al leerla.',
        bullets: [
          'La versión 2.70.0 eliminó el servidor de Windows.',
          'Los archivos de la 2.76.0 son builds de Linux x86_64 y aarch64 y clientes.',
          'Sin un repositorio de modelos el servidor no sirve.',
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
        label: '¿Qué es Triton Inference Server?',
        anchor: 'what-is-triton-inference-server',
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
            text: 'Triton sirve modelos de varios frameworks por HTTP y gRPC en GPU o CPU.',
          },
          {
            type: 'plain-terms',
            text: 'Pones los archivos del modelo en una carpeta, arrancas el servidor y tus programas le envían peticiones.',
          },
        ],
        items: [
          'Versión actual: 2.76.0, publicada el 22 de diciembre de 2026, con el contenedor 26.12.',
          'Frameworks: TensorRT, PyTorch, ONNX, OpenVINO, Python y RAPIDS FIL, entre otros.',
          'Licencia: BSD 3-Clause; NVIDIA vende soporte mediante NVIDIA AI Enterprise.',
          'Se puede servir sin GPU; el inicio rápido lo muestra.',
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
          'Windows: el build del servidor se eliminó en la [versión 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0).',
          'Seguridad: la [guía de despliegue](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) indica que Triton va detrás de una pasarela o proxy y no debe exponerse a una red no fiable.',
          'Ejecución de código: según la misma guía, algunos backends ejecutan código del repositorio de modelos sin sandbox; carga solo modelos de confianza.',
          'Actualizaciones: la [versión 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) pasa los contenedores a Ubuntu 26.04 y Python 3.14, y el cliente gRPC de Python exige `protobuf>=7.35.1,<8.0` y `grpcio>=1.86.0`.',
          'Modelos de lenguaje: NVIDIA ofrece Dynamo aparte para LLM, y las notas de la 2.76.0 dicen que no se incluye el contenedor del backend TensorRT-LLM.',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: '¿Qué es Triton Inference Server?',
        content: [
          '**Triton es un servidor de inferencia que carga modelos desde una carpeta y responde por HTTP o gRPC.** Admite batching dinámico y de secuencias y conjuntos de modelos.',
          'La página de NVIDIA cita GPU de NVIDIA, otros aceleradores y CPU x86 y ARM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Usa la imagen de contenedor de NVIDIA; en GitHub también hay builds.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            Elemento: 'Código',
            Detalles: '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            Elemento: 'Contenedor',
            Detalles: '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            Elemento: 'Guía',
            Detalles: '[Inicio rápido](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            Elemento: 'Seguridad',
            Detalles: '[Guía de despliegue](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis; BSD 3-Clause',
          },
        ],
        note: 'Descargar la imagen es solo el primer paso: hacen falta además un repositorio de modelos y un terminal. No hay instalador de escritorio.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente sale de las fuentes del proyecto; nada de ello se ha probado.**',
        ],
        items: [
          'Rutas HTTP y gRPC, incluido el protocolo KServe.',
          'Batching dinámico y de secuencias.',
          'Conjuntos que encadenan varios modelos.',
          'Backends propios en C++ y Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**El servidor se ejecuta en tus máquinas.** Los modelos salen de tu repositorio; los cambios dinámicos están desactivados por defecto según la guía de despliegue.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** equipos que sirven varios tipos de modelo en Linux.',
          '**Encaja:** montajes con batching y conjuntos detrás de una pasarela.',
          '**No encaja:** usuarios de Windows o quien quiera un chat de un clic.',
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
            'Aplicación': '[Dynamo](/es/power-local-llm/dynamo-review)',
            'En qué se diferencia': 'El framework aparte de NVIDIA para LLM.',
          },
          {
            'Aplicación': '[KServe](/es/power-local-llm/kserve-review)',
            'En qué se diferencia': 'Una plataforma Kubernetes para servir modelos.',
          },
          {
            'Aplicación': '[TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained)',
            'En qué se diferencia': 'Una biblioteca para modelos de lenguaje en GPU NVIDIA.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a Triton Inference Server.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Triton es lo mismo que Dynamo-Triton?',
            a: 'Sí. Según la página de NVIDIA, Dynamo-Triton se llamaba antes Triton Inference Server.',
          },
          {
            q: '¿Funciona sin GPU?',
            a: 'Sí. El inicio rápido describe el contenedor en un sistema solo con CPU.',
          },
          {
            q: '¿El servidor es gratis?',
            a: 'El código es abierto bajo BSD 3-Clause; el soporte de pago llega con NVIDIA AI Enterprise.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Triton tiene sentido para equipos Linux que sirven modelos variados y pueden poner una pasarela delante. Quien use Windows no debería contar con las versiones actuales, y conviene revisar los cambios incompatibles antes de actualizar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — leída el 25 de diciembre de 2026.',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — README y licencia.',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — publicada el 22 de diciembre de 2026.',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — retirada de Windows, 26 de junio de 2026.',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — pasos de puesta en marcha.',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — consejos de confianza y red.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Dynamo](/es/power-local-llm/dynamo-review) — El framework aparte de NVIDIA para LLM.',
          '[KServe](/es/power-local-llm/kserve-review) — Una plataforma Kubernetes para servir modelos.',
          '[TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained) — Una biblioteca para modelos de lenguaje en GPU NVIDIA.',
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
    title: 'Triton Inference Server deixou o Windows na 2.70.0',
    seoTitle: 'Triton Inference Server deixou o Windows na 2.70.0',
    intro: 'O Triton Inference Server é o servidor de modelos da NVIDIA sob BSD-3-Clause, hoje também chamado NVIDIA Dynamo-Triton. Esta análise se baseia na [página de produto da NVIDIA](https://developer.nvidia.com/dynamo-triton), no repositório, na documentação e nas notas de versão, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Triton.',
    metaDescription: 'O Triton serve modelos TensorRT, PyTorch e ONNX por HTTP e gRPC, mas as versões novas não têm build para Windows. Segurança e outras opções.',
    twitterDescription: 'Análise do Triton Inference Server: fim do Windows, quebras e cuidados.',
    audience: 'Equipes que querem servir modelos de IA local nos próprios servidores e conhecer antes os limites.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server Análise',
    targetKeywords: [
      'análise Triton Inference Server',
      'Triton Inference Server Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'servir modelos com Triton',
      'instalar tritonserver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**O Triton Inference Server é um programa de servidor para Linux, não um app de desktop.** **Conte com um contêiner, um repositório de modelos e seus próprios controles de acesso.**',
    quickAnswerTop: {
      pt: {
        question: 'O Triton Inference Server ainda roda no Windows?',
        answer: 'As versões atuais não trazem servidor para Windows. As [notas da 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) dizem que o build foi removido, embora a página de produto da NVIDIA ainda citasse binários para Windows na leitura.',
        bullets: [
          'A versão 2.70.0 removeu o servidor para Windows.',
          'Os arquivos da 2.76.0 são builds Linux x86_64 e aarch64 e clientes.',
          'Sem um repositório de modelos o servidor não serve.',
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
        label: 'O que é o Triton Inference Server?',
        anchor: 'what-is-triton-inference-server',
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
            text: 'O Triton serve modelos de vários frameworks por HTTP e gRPC em GPU ou CPU.',
          },
          {
            type: 'plain-terms',
            text: 'Você coloca os arquivos do modelo em uma pasta, inicia o servidor e seus programas enviam pedidos.',
          },
        ],
        items: [
          'Versão atual: 2.76.0, lançada em 22 de dezembro de 2026, com o contêiner 26.12.',
          'Frameworks: TensorRT, PyTorch, ONNX, OpenVINO, Python e RAPIDS FIL, entre outros.',
          'Licença: BSD 3-Clause; a NVIDIA vende suporte pelo NVIDIA AI Enterprise.',
          'É possível servir sem GPU; o início rápido mostra como.',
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
          'Windows: o build do servidor foi removido na [versão 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0).',
          'Segurança: segundo o [guia de implantação](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md), o Triton fica atrás de um gateway ou proxy e não deve ser exposto a uma rede não confiável.',
          'Execução de código: o mesmo guia diz que alguns backends executam código do repositório de modelos sem sandbox; carregue só modelos confiáveis.',
          'Atualizações: a [versão 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) leva os contêineres para Ubuntu 26.04 e Python 3.14, e o cliente gRPC em Python exige `protobuf>=7.35.1,<8.0` e `grpcio>=1.86.0`.',
          'Modelos de linguagem: a NVIDIA oferece o Dynamo à parte para LLMs, e as notas da 2.76.0 dizem que o contêiner do backend TensorRT-LLM não está incluído.',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: 'O que é o Triton Inference Server?',
        content: [
          '**O Triton é um servidor de inferência que carrega modelos de uma pasta e responde por HTTP ou gRPC.** Tem batching dinâmico e de sequências e conjuntos de modelos.',
          'A página da NVIDIA cita GPUs NVIDIA, outros aceleradores e CPUs x86 e ARM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Use a imagem de contêiner da NVIDIA; há também builds no GitHub.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            Item: 'Contêiner',
            Detalhes: '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            Item: 'Guia',
            Detalhes: '[Início rápido](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            Item: 'Segurança',
            Detalhes: '[Guia de implantação](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            Item: 'Preço',
            Detalhes: 'Grátis; BSD 3-Clause',
          },
        ],
        note: 'Baixar a imagem é só o primeiro passo: também são necessários um repositório de modelos e um terminal. Não há instalador de desktop.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem das fontes do projeto; nada foi testado.**',
        ],
        items: [
          'Rotas HTTP e gRPC, incluindo o protocolo KServe.',
          'Batching dinâmico e de sequências.',
          'Conjuntos que encadeiam vários modelos.',
          'Backends próprios em C++ e Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**O servidor roda nas suas máquinas.** Os modelos vêm do seu repositório; mudanças dinâmicas vêm desativadas por padrão, segundo o guia de implantação.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve bem:** equipes que servem vários tipos de modelo em Linux.',
          '**Serve bem:** cenários com batching e conjuntos atrás de um gateway.',
          '**Serve mal:** usuários de Windows ou quem quer um chat de um clique.',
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
            Aplicativo: '[Dynamo](/pt/power-local-llm/dynamo-review)',
            'Em que difere': 'O framework separado da NVIDIA para LLMs.',
          },
          {
            Aplicativo: '[KServe](/pt/power-local-llm/kserve-review)',
            'Em que difere': 'Uma plataforma Kubernetes para servir modelos.',
          },
          {
            Aplicativo: '[TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained)',
            'Em que difere': 'Uma biblioteca para modelos de linguagem em GPUs NVIDIA.',
          },
        ],
        note: 'Recursos e licenças mudam; verifique cada projeto. Nenhum foi testado contra o Triton Inference Server.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Triton é o mesmo que Dynamo-Triton?',
            a: 'Sim. Segundo a página da NVIDIA, o Dynamo-Triton se chamava antes Triton Inference Server.',
          },
          {
            q: 'Roda sem GPU?',
            a: 'Sim. O início rápido descreve o contêiner em um sistema só com CPU.',
          },
          {
            q: 'O servidor é grátis?',
            a: 'O código é aberto sob BSD 3-Clause; o suporte pago vem com o NVIDIA AI Enterprise.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Triton faz sentido para equipes Linux que servem modelos variados e conseguem colocar um gateway na frente. Quem usa Windows não deve contar com as versões atuais, e vale revisar as quebras antes de atualizar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — lida em 25 de dezembro de 2026.',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — README e licença.',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — lançada em 22 de dezembro de 2026.',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — remoção do Windows, 26 de junho de 2026.',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — passos de configuração.',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — orientações de confiança e rede.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Dynamo](/pt/power-local-llm/dynamo-review) — O framework separado da NVIDIA para LLMs.',
          '[KServe](/pt/power-local-llm/kserve-review) — Uma plataforma Kubernetes para servir modelos.',
          '[TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained) — Uma biblioteca para modelos de linguagem em GPUs NVIDIA.',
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
    title: 'Triton推論サーバーは2.70.0でWindows廃止',
    seoTitle: 'Triton推論サーバーは2.70.0でWindows廃止',
    intro: 'Triton Inference ServerはNVIDIAのBSD-3-Clauseのモデルサーバーで、現在はNVIDIA Dynamo-Tritonとも呼ばれます。本レビューは2026年12月25日に確認した[NVIDIAの製品ページ](https://developer.nvidia.com/dynamo-triton)、リポジトリ、文書、リリースノートに基づいています。PromptQuorumはTritonをインストールも検証もしていません。',
    metaDescription: 'TritonはTensorRT、PyTorch、ONNXのモデルをHTTPとgRPCで配信しますが、新しい版にWindows用ビルドはありません。安全面と代替を整理します。',
    twitterDescription: 'Tritonレビュー：Windows廃止、更新時の非互換、運用上の注意。',
    audience: '自社サーバーでローカルAIモデルを配信し、対応環境の制限を先に知りたいチーム。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server レビュー',
    targetKeywords: [
      'Triton Inference Server レビュー',
      'Triton Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'Triton モデル配信',
      'tritonserver インストール',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**Triton Inference ServerはLinux向けのサーバープログラムで、デスクトップアプリではありません。** **コンテナ、モデルリポジトリ、独自のアクセス制御を用意してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Triton Inference Serverは今もWindowsで動きますか？',
        answer: '現行リリースにWindows用サーバーは含まれません。[2.70.0のリリースノート](https://github.com/triton-inference-server/server/releases/tag/v2.70.0)はWindowsビルドの削除を明記していますが、確認時点でNVIDIAの製品ページにはまだWindows用バイナリの記載がありました。',
        bullets: [
          '2.70.0でWindows用サーバーが削除されました。',
          '2.76.0の配布物はLinux x86_64とaarch64のビルドとクライアントです。',
          'モデルリポジトリがなければ使えません。',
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
        label: 'Triton Inference Serverとは',
        anchor: 'what-is-triton-inference-server',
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
            text: 'Tritonは複数のフレームワークのモデルをGPUまたはCPU上でHTTPとgRPCにより配信します。',
          },
          {
            type: 'plain-terms',
            text: 'モデルのファイルをフォルダーに置いてサーバーを起動すると、プログラムから要求を送れます。',
          },
        ],
        items: [
          '現行版は2.76.0（2026年12月22日公開）で、コンテナ26.12に対応します。',
          'TensorRT、PyTorch、ONNX、OpenVINO、Python、RAPIDS FILなどに対応。',
          'ライセンスはBSD 3-Clause。サポートはNVIDIA AI Enterpriseで販売されます。',
          'GPUなしでも配信できることがクイックスタートに示されています。',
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
          'Windows：サーバービルドは[2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0)で削除されました。',
          'セキュリティ：[配備ガイド](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)は、Tritonをゲートウェイやプロキシの背後に置き、信頼できないネットワークに公開しないよう述べています。',
          'コード実行：同ガイドによると、一部のバックエンドはモデルリポジトリのコードをサンドボックスなしで実行します。信頼できるモデルだけを読み込んでください。',
          '更新：[2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0)はコンテナをUbuntu 26.04とPython 3.14に移行し、PythonのgRPCクライアントには`protobuf>=7.35.1,<8.0`と`grpcio>=1.86.0`が必要です。',
          '言語モデル：NVIDIAはLLM向けにDynamoを別途提供しており、2.76.0のノートではTensorRT-LLMバックエンドのコンテナは含まれないとしています。',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: 'Triton Inference Serverとは',
        content: [
          '**Tritonはリポジトリフォルダーからモデルを読み込み、HTTPやgRPCの要求に応える推論サーバーです。** 動的バッチ、シーケンスバッチ、モデルのアンサンブルに対応します。',
          'NVIDIAのページはNVIDIA GPU、他社アクセラレーター、x86とARMのCPUを挙げています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**NVIDIAのコンテナイメージを使います。GitHubにもビルドがあります。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            '項目': 'ソース',
            '内容': '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            '項目': 'コンテナ',
            '内容': '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            '項目': 'ガイド',
            '内容': '[クイックスタート](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            '項目': '安全対策',
            '内容': '[配備ガイド](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            '項目': '価格',
            '内容': '無料（BSD 3-Clause）',
          },
        ],
        note: 'イメージの取得は最初の一歩にすぎず、モデルリポジトリとターミナルも必要です。デスクトップ用インストーラーはありません。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できる機能',
        content: [
          '**以下はプロジェクトの資料に基づくもので、当サイトでは検証していません。**',
        ],
        items: [
          'KServeプロトコルを含むHTTPとgRPCのエンドポイント。',
          '動的バッチとシーケンスバッチ。',
          '複数モデルをつなぐアンサンブル。',
          'C++とPythonの独自バックエンド。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**サーバーは自分の管理するマシンで動きます。** モデルは自分のリポジトリから読み込まれ、配備ガイドによるとリポジトリの動的更新は初期状態で無効です。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人、向かない人',
        items: [
          '**向いている：**Linuxで複数種類のモデルを配信するチーム。',
          '**向いている：**ゲートウェイの背後でバッチやアンサンブルが必要な構成。',
          '**向かない：**Windows利用者や、ワンクリックのチャットアプリを探す人。',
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
            'アプリ': '[Dynamo](/ja/power-local-llm/dynamo-review)',
            '違い': 'NVIDIAのLLM配信向け別フレームワーク。',
          },
          {
            'アプリ': '[KServe](/ja/power-local-llm/kserve-review)',
            '違い': 'Kubernetes向けのモデル配信基盤。',
          },
          {
            'アプリ': '[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained)',
            '違い': 'NVIDIA GPU上の言語モデル向けライブラリ。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。Triton Inference Serverとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'TritonとDynamo-Tritonは同じですか？',
            a: 'はい。NVIDIAのページによると、Dynamo-Tritonの旧称がTriton Inference Serverです。',
          },
          {
            q: 'GPUなしで動きますか？',
            a: 'はい。クイックスタートはCPUのみの環境でのコンテナ実行を説明しています。',
          },
          {
            q: 'サーバーは無料ですか？',
            a: 'コードはBSD 3-Clauseのオープンソースで、有償サポートはNVIDIA AI Enterpriseで提供されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Tritonは、多様なモデルを配信し、前段にゲートウェイを置けるLinuxのチームに適しています。Windows利用者は現行版を前提にせず、更新のたびに非互換の変更を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — 2026年12月25日確認。',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — READMEとライセンス。',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — 2026年12月22日公開。',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — Windows削除、2026年6月26日公開。',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — 導入手順。',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — 信頼とネットワークの指針。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Dynamo](/ja/power-local-llm/dynamo-review) — NVIDIAのLLM配信向け別フレームワーク。',
          '[KServe](/ja/power-local-llm/kserve-review) — Kubernetes向けのモデル配信基盤。',
          '[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained) — NVIDIA GPU上の言語モデル向けライブラリ。',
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
    title: 'Triton 推理服务器 2.70.0 起移除 Windows',
    seoTitle: 'Triton 推理服务器 2.70.0 起移除 Windows',
    intro: 'Triton Inference Server 是 NVIDIA 以 BSD-3-Clause 许可发布的模型服务器，现在也称为 NVIDIA Dynamo-Triton。本评测依据 2026年12月25日查阅的 [NVIDIA 产品页](https://developer.nvidia.com/dynamo-triton)、代码仓库、文档和版本说明；PromptQuorum 未安装或测试过 Triton。',
    metaDescription: 'Triton 通过 HTTP 和 gRPC 提供 TensorRT、PyTorch 和 ONNX 模型服务，但新版本没有 Windows 构建。本文梳理安装方式、安全注意事项和可替代方案。',
    twitterDescription: 'Triton 推理服务器评测：Windows 移除、升级不兼容与部署注意事项。',
    audience: '想在自有服务器上部署本地AI模型、需要先了解平台限制的团队。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server 评测',
    targetKeywords: [
      'Triton Inference Server 评测',
      'Triton Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'Triton 模型服务',
      'tritonserver 安装',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**Triton Inference Server 是面向 Linux 的服务器程序，不是桌面应用。** **请准备容器、模型仓库和自己的访问控制。**',
    quickAnswerTop: {
      zh: {
        question: 'Triton Inference Server 还能在 Windows 上运行吗？',
        answer: '当前版本不提供 Windows 服务器。[2.70.0 版本说明](https://github.com/triton-inference-server/server/releases/tag/v2.70.0)写明已移除 Windows 构建，不过查阅时 NVIDIA 产品页仍提到 Windows 二进制文件。',
        bullets: [
          '2.70.0 版本移除了 Windows 服务器构建。',
          '2.76.0 的发布文件是 Linux x86_64 和 aarch64 构建及客户端文件。',
          '没有模型仓库，服务器无法发挥作用。',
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
        label: '什么是 Triton Inference Server？',
        anchor: 'what-is-triton-inference-server',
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
            text: 'Triton 在 GPU 或 CPU 上通过 HTTP 和 gRPC 提供多种框架模型的服务。',
          },
          {
            type: 'plain-terms',
            text: '把模型文件放进文件夹并启动服务器，你的程序就可以向它发送请求。',
          },
        ],
        items: [
          '当前版本：2.76.0，2026年12月22日发布，对应容器 26.12。',
          '支持 TensorRT、PyTorch、ONNX、OpenVINO、Python 和 RAPIDS FIL 等。',
          '许可证：BSD 3-Clause；NVIDIA 通过 NVIDIA AI Enterprise 出售支持服务。',
          '可以不用 GPU 提供服务，快速开始中有示例。',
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
          'Windows：服务器构建在 [2.70.0 版本](https://github.com/triton-inference-server/server/releases/tag/v2.70.0)中移除。',
          '安全：[部署指南](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)指出 Triton 应放在网关或代理之后，不应暴露给不受信任的网络。',
          '代码执行：同一指南称部分后端会在没有沙箱的情况下运行模型仓库中的代码，请只加载可信模型。',
          '升级：[2.76.0 版本](https://github.com/triton-inference-server/server/releases/tag/v2.76.0)将容器改为 Ubuntu 26.04 和 Python 3.14，Python gRPC 客户端需要 `protobuf>=7.35.1,<8.0` 和 `grpcio>=1.86.0`。',
          '语言模型：NVIDIA 针对 LLM 场景另外提供 Dynamo；2.76.0 说明称不包含 TensorRT-LLM 后端容器。',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: '什么是 Triton Inference Server？',
        content: [
          '**Triton 是一种推理服务器，从仓库文件夹加载模型，并通过 HTTP 或 gRPC 响应请求。** 支持动态批处理、序列批处理和模型组合。',
          'NVIDIA 页面列出 NVIDIA GPU、非 NVIDIA 加速器以及 x86 和 ARM CPU。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**使用 NVIDIA 的容器镜像；GitHub 上也有发布构建。**',
        ],
        columns: [
          '项目',
          '详情',
        ],
        rows: [
          {
            '项目': '官网',
            '详情': '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            '项目': '源代码',
            '详情': '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            '项目': '容器',
            '详情': '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            '项目': '指南',
            '详情': '[快速开始](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            '项目': '安全',
            '详情': '[部署指南](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            '项目': '价格',
            '详情': '免费；BSD 3-Clause',
          },
        ],
        note: '拉取镜像只是第一步：还需要模型仓库和终端。没有桌面安装程序。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容来自项目自身资料，本站均未测试。**',
        ],
        items: [
          'HTTP 和 gRPC 接口，包括 KServe 协议。',
          '动态批处理和序列批处理。',
          '串联多个模型的组合流程。',
          '用 C++ 和 Python 编写自定义后端。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**服务器运行在你控制的机器上。** 模型从你自己的仓库读取；部署指南称仓库动态更新默认关闭。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁，不适合谁',
        items: [
          '**适合：**在 Linux 服务器上提供多种模型服务的团队。',
          '**适合：**在网关之后需要批处理和模型组合的场景。',
          '**不适合：**Windows 用户和只想要一键聊天应用的人。',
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
            '应用': '[Dynamo](/zh/power-local-llm/dynamo-review)',
            '区别': 'NVIDIA 面向 LLM 服务的独立框架。',
          },
          {
            '应用': '[KServe](/zh/power-local-llm/kserve-review)',
            '区别': '基于 Kubernetes 的模型服务平台。',
          },
          {
            '应用': '[TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained)',
            '区别': '面向 NVIDIA GPU 语言模型的库。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。本站未将它们与 Triton Inference Server 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Triton 和 Dynamo-Triton 是同一个吗？',
            a: '是的。NVIDIA 页面称 Dynamo-Triton 原名 Triton Inference Server。',
          },
          {
            q: '没有 GPU 能运行吗？',
            a: '能。快速开始说明了在仅有 CPU 的系统上运行容器。',
          },
          {
            q: '服务器免费吗？',
            a: '代码以 BSD 3-Clause 开源；付费支持随 NVIDIA AI Enterprise 提供。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你的 Linux 团队需要服务多种类型的模型，并能在前面架设网关，Triton 值得考虑。Windows 用户不应指望当前版本，每次升级前都应查看不兼容变更。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — 2026年12月25日查阅。',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — README 与许可证。',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — 2026年12月22日发布。',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — 移除 Windows，2026年6月26日发布。',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — 安装步骤。',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — 信任与网络建议。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Dynamo](/zh/power-local-llm/dynamo-review) — NVIDIA 面向 LLM 服务的独立框架。',
          '[KServe](/zh/power-local-llm/kserve-review) — 基于 Kubernetes 的模型服务平台。',
          '[TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained) — 面向 NVIDIA GPU 语言模型的库。',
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
    title: 'Triton Inference Server يوقف دعم Windows منذ 2.70.0',
    seoTitle: 'Triton Inference Server يوقف دعم Windows منذ 2.70.0',
    intro: 'Triton Inference Server خادم نماذج من NVIDIA برخصة BSD-3-Clause، ويسمى الآن أيضًا NVIDIA Dynamo-Triton. تستند هذه المراجعة إلى [صفحة المنتج لدى NVIDIA](https://developer.nvidia.com/dynamo-triton) والمستودع والوثائق وملاحظات الإصدارات، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Triton ولم تختبرها.',
    metaDescription: 'يخدم Triton نماذج TensorRT وPyTorch وONNX عبر HTTP وgRPC، لكن الإصدارات الحديثة بلا نسخة Windows. الإعداد والأمان والبدائل.',
    twitterDescription: 'مراجعة Triton: إزالة Windows وتغييرات الترقية وحذر النشر.',
    audience: 'الفرق التي تريد تشغيل نماذج ذكاء اصطناعي محلي على خوادمها ومعرفة قيود المنصات أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server مراجعة',
    targetKeywords: [
      'مراجعة Triton Inference Server',
      'Triton على Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'خدمة النماذج مع Triton',
      'تثبيت tritonserver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**Triton Inference Server برنامج خادم لنظام Linux وليس تطبيق سطح مكتب.** **جهّز حاوية ومستودع نماذج وضوابط وصول خاصة بك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل ما زال Triton Inference Server يعمل على Windows؟',
        answer: 'لا تتضمن الإصدارات الحالية خادمًا لـ Windows. تقول [ملاحظات الإصدار 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) إن بناء Windows أُزيل، مع أن صفحة NVIDIA كانت تذكر ملفات Windows عند القراءة.',
        bullets: [
          'أزال الإصدار 2.70.0 خادم Windows.',
          'ملفات 2.76.0 هي نسخ Linux لمعماريتي x86_64 وaarch64 وملفات العميل.',
          'لا فائدة من الخادم دون مستودع نماذج.',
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
        label: 'ما هو Triton Inference Server؟',
        anchor: 'what-is-triton-inference-server',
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
            text: 'يقدّم Triton نماذج من أطر متعددة عبر HTTP وgRPC على GPU أو CPU.',
          },
          {
            type: 'plain-terms',
            text: 'تضع ملفات النموذج في مجلد وتشغّل الخادم، فترسل برامجك الطلبات إليه.',
          },
        ],
        items: [
          'الإصدار الحالي 2.76.0 بتاريخ 22 ديسمبر 2026، ويقابل الحاوية 26.12.',
          'من الأطر المدعومة TensorRT وPyTorch وONNX وOpenVINO وPython وRAPIDS FIL.',
          'الرخصة BSD 3-Clause، وتبيع NVIDIA الدعم عبر NVIDIA AI Enterprise.',
          'يمكن التشغيل دون GPU كما يوضح البدء السريع.',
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
          'Windows: أُزيل بناء الخادم في [الإصدار 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0).',
          'الأمان: يذكر [دليل النشر](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) أن Triton يوضع خلف بوابة أو وكيل ولا يُعرّض لشبكة غير موثوقة.',
          'تنفيذ الشيفرة: يقول الدليل نفسه إن بعض الخلفيات تنفذ شيفرة من مستودع النماذج دون عزل، فلا تحمّل إلا نماذج تثق بها.',
          'الترقية: ينقل [الإصدار 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) الحاويات إلى Ubuntu 26.04 وPython 3.14، ويحتاج عميل gRPC في Python إلى `protobuf>=7.35.1,<8.0` و`grpcio>=1.86.0`.',
          'النماذج اللغوية: تقدم NVIDIA أداة Dynamo منفصلة لهذا الغرض، وتذكر ملاحظات 2.76.0 أن حاوية خلفية TensorRT-LLM غير مضمّنة.',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: 'ما هو Triton Inference Server؟',
        content: [
          '**Triton خادم استدلال يحمّل النماذج من مجلد مستودع ويرد على الطلبات عبر HTTP أو gRPC.** ويدعم التجميع الديناميكي وتجميع التسلسلات وتركيب عدة نماذج.',
          'تذكر صفحة NVIDIA معالجاتها الرسومية ومسرّعات أخرى ومعالجات x86 وARM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**استخدم صورة الحاوية من NVIDIA، وتتوفر نسخ على GitHub أيضًا.**',
        ],
        columns: [
          'العنصر',
          'التفاصيل',
        ],
        rows: [
          {
            'العنصر': 'الموقع',
            'التفاصيل': '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            'العنصر': 'المصدر',
            'التفاصيل': '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            'العنصر': 'الحاوية',
            'التفاصيل': '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            'العنصر': 'الدليل',
            'التفاصيل': '[البدء السريع](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            'العنصر': 'الأمان',
            'التفاصيل': '[دليل النشر](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            'العنصر': 'السعر',
            'التفاصيل': 'مجاني؛ BSD 3-Clause',
          },
        ],
        note: 'سحب الصورة خطوة أولى فقط، إذ تحتاج أيضًا إلى مستودع نماذج وطرفية. لا يوجد مثبّت لسطح المكتب.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مأخوذ من مصادر المشروع نفسه، ولم يُختبر أي منه.**',
        ],
        items: [
          'نقاط وصول HTTP وgRPC تشمل بروتوكول KServe.',
          'تجميع ديناميكي وتجميع للتسلسلات.',
          'تركيبات تربط عدة نماذج.',
          'خلفيات مخصصة بلغتي C++ وPython.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**يعمل الخادم على أجهزتك.** تُقرأ النماذج من مستودعك، ويذكر دليل النشر أن تحديث المستودع ديناميكيًا معطّل افتراضيًا.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**مناسب:** لفرق تخدم أنواعًا متعددة من النماذج على Linux.',
          '**مناسب:** لمن يحتاج إلى التجميع والتركيب خلف بوابة.',
          '**غير مناسب:** لمستخدمي Windows أو من يريد تطبيق دردشة بنقرة.',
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
            'التطبيق': '[Dynamo](/ar/power-local-llm/dynamo-review)',
            'وجه الاختلاف': 'إطار NVIDIA المنفصل لخدمة النماذج اللغوية.',
          },
          {
            'التطبيق': '[KServe](/ar/power-local-llm/kserve-review)',
            'وجه الاختلاف': 'منصة Kubernetes لخدمة النماذج.',
          },
          {
            'التطبيق': '[TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained)',
            'وجه الاختلاف': 'مكتبة للنماذج اللغوية على معالجات NVIDIA.',
          },
        ],
        note: 'تتغير الميزات والتراخيص، فراجع كل مشروع. لم يُختبر أي منها مقارنةً بـ Triton Inference Server.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Triton هو Dynamo-Triton نفسه؟',
            a: 'نعم. تقول صفحة NVIDIA إن Dynamo-Triton كان يسمى Triton Inference Server.',
          },
          {
            q: 'هل يعمل دون GPU؟',
            a: 'نعم. يشرح البدء السريع تشغيل الحاوية على نظام بمعالج مركزي فقط.',
          },
          {
            q: 'هل الخادم مجاني؟',
            a: 'الشيفرة مفتوحة المصدر برخصة BSD 3-Clause، والدعم المدفوع ضمن NVIDIA AI Enterprise.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Triton فرق Linux التي تخدم نماذج متنوعة وتستطيع وضع بوابة أمامه. ولا ينبغي لمستخدمي Windows الاعتماد على الإصدارات الحالية، وتستحق كل ترقية مراجعة التغييرات الكاسرة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — قُرئت في 25 ديسمبر 2026.',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — ملف README والرخصة.',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — صدر في 22 ديسمبر 2026.',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — إزالة Windows، 26 يونيو 2026.',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — خطوات الإعداد.',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — إرشادات الثقة والشبكة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Dynamo](/ar/power-local-llm/dynamo-review) — إطار NVIDIA المنفصل لخدمة النماذج اللغوية.',
          '[KServe](/ar/power-local-llm/kserve-review) — منصة Kubernetes لخدمة النماذج.',
          '[TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained) — مكتبة للنماذج اللغوية على معالجات NVIDIA.',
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
    title: 'Triton 추론 서버, 2.70.0에서 Windows 제거',
    seoTitle: 'Triton 추론 서버, 2.70.0에서 Windows 제거',
    intro: 'Triton Inference Server는 NVIDIA의 BSD-3-Clause 모델 서버로, 지금은 NVIDIA Dynamo-Triton이라고도 부릅니다. 이 리뷰는 2026년 12월 25일에 확인한 [NVIDIA 제품 페이지](https://developer.nvidia.com/dynamo-triton), 저장소, 문서, 릴리스 노트를 바탕으로 하며, PromptQuorum은 Triton을 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Triton은 TensorRT·PyTorch·ONNX 모델을 HTTP와 gRPC로 서빙하지만 최신 버전에는 Windows 빌드가 없습니다. 설치, 보안, 대안을 정리합니다.',
    twitterDescription: 'Triton 리뷰: Windows 제거, 업그레이드 호환성, 배포 시 주의점.',
    audience: '자체 서버에서 로컬 AI 모델을 서빙하며 플랫폼 제한을 먼저 알아야 하는 팀.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Triton Inference Server 리뷰',
    targetKeywords: [
      'Triton Inference Server 리뷰',
      'Triton Windows',
      'Triton Server Docker',
      'NVIDIA Dynamo-Triton',
      'Triton 모델 서빙',
      'tritonserver 설치',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'x86 CPU',
      'ARM CPU',
    ],
    leadAnswerBlock: '**Triton Inference Server는 Linux용 서버 프로그램이며 데스크톱 앱이 아닙니다.** **컨테이너, 모델 저장소, 자체 접근 제어를 준비하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Triton Inference Server는 아직 Windows에서 실행됩니까?',
        answer: '현재 릴리스에는 Windows 서버가 없습니다. [2.70.0 릴리스 노트](https://github.com/triton-inference-server/server/releases/tag/v2.70.0)는 Windows 빌드를 제거했다고 밝히지만, 확인 당시 NVIDIA 제품 페이지에는 Windows 바이너리 언급이 남아 있었습니다.',
        bullets: [
          '2.70.0에서 Windows 서버 빌드가 제거되었습니다.',
          '2.76.0 배포 파일은 Linux x86_64·aarch64 빌드와 클라이언트 파일입니다.',
          '모델 저장소가 없으면 서버를 쓸 수 없습니다.',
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
        label: 'Triton Inference Server란 무엇입니까?',
        anchor: 'what-is-triton-inference-server',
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
            text: 'Triton은 여러 프레임워크의 모델을 GPU나 CPU에서 HTTP와 gRPC로 서빙합니다.',
          },
          {
            type: 'plain-terms',
            text: '모델 파일을 폴더에 넣고 서버를 켜면 프로그램이 요청을 보낼 수 있습니다.',
          },
        ],
        items: [
          '현재 버전은 2.76.0(2026년 12월 22일 출시)이며 컨테이너 26.12에 해당합니다.',
          'TensorRT, PyTorch, ONNX, OpenVINO, Python, RAPIDS FIL 등을 지원합니다.',
          '라이선스는 BSD 3-Clause이며 NVIDIA AI Enterprise로 지원을 판매합니다.',
          'GPU 없이도 서빙할 수 있고 빠른 시작에 예시가 있습니다.',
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
          'Windows: 서버 빌드는 [2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0)에서 제거되었습니다.',
          '보안: [배포 안내](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)는 Triton을 게이트웨이나 프록시 뒤에 두고 신뢰할 수 없는 네트워크에 노출하지 말라고 설명합니다.',
          '코드 실행: 같은 안내에 따르면 일부 백엔드는 모델 저장소의 코드를 샌드박스 없이 실행하므로 신뢰하는 모델만 불러오십시오.',
          '업그레이드: [2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0)은 컨테이너를 Ubuntu 26.04와 Python 3.14로 바꾸며, Python gRPC 클라이언트에는 `protobuf>=7.35.1,<8.0`와 `grpcio>=1.86.0`가 필요합니다.',
          '언어 모델: NVIDIA는 LLM 용도로 Dynamo를 따로 제공하며, 2.76.0 노트에는 TensorRT-LLM 백엔드 컨테이너가 포함되지 않았다고 적혀 있습니다.',
        ],
      },
      overview: {
        id: 'what-is-triton-inference-server',
        title: 'Triton Inference Server란 무엇입니까?',
        content: [
          '**Triton은 저장소 폴더에서 모델을 불러와 HTTP나 gRPC 요청에 응답하는 추론 서버입니다.** 동적 배치, 시퀀스 배치, 모델 앙상블을 지원합니다.',
          'NVIDIA 페이지는 NVIDIA GPU, 타사 가속기, x86·ARM CPU를 명시합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**NVIDIA 컨테이너 이미지를 사용하십시오. GitHub에도 릴리스 빌드가 있습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[developer.nvidia.com/dynamo-triton](https://developer.nvidia.com/dynamo-triton)',
          },
          {
            '항목': '소스',
            '내용': '[github.com/triton-inference-server/server](https://github.com/triton-inference-server/server)',
          },
          {
            '항목': '컨테이너',
            '내용': '`docker pull nvcr.io/nvidia/tritonserver:26.12-py3`',
          },
          {
            '항목': '안내',
            '내용': '[빠른 시작](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md)',
          },
          {
            '항목': '보안',
            '내용': '[배포 안내](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md)',
          },
          {
            '항목': '가격',
            '내용': '무료, BSD 3-Clause',
          },
        ],
        note: '이미지를 받는 것은 첫 단계일 뿐이며 모델 저장소와 터미널도 필요합니다. 데스크톱 설치 프로그램은 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 프로젝트 자체 자료에 근거하며, 직접 시험하지 않았습니다.**',
        ],
        items: [
          'KServe 프로토콜을 포함한 HTTP·gRPC 엔드포인트.',
          '동적 배치와 시퀀스 배치.',
          '여러 모델을 연결하는 앙상블.',
          'C++와 Python 사용자 백엔드.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**서버는 직접 관리하는 장비에서 실행됩니다.** 모델은 자체 저장소에서 읽으며, 배포 안내에 따르면 저장소 동적 갱신은 기본으로 꺼져 있습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 적합하지 않은 사용자',
        items: [
          '**적합:** Linux 서버에서 여러 유형의 모델을 서빙하는 팀.',
          '**적합:** 게이트웨이 뒤에서 배치와 앙상블이 필요한 구성.',
          '**부적합:** Windows 사용자나 클릭 한 번의 채팅 앱을 원하는 경우.',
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
            '앱': '[Dynamo](/ko/power-local-llm/dynamo-review)',
            '차이점': 'LLM 서빙을 위한 NVIDIA의 별도 프레임워크.',
          },
          {
            '앱': '[KServe](/ko/power-local-llm/kserve-review)',
            '차이점': 'Kubernetes 기반 모델 서빙 플랫폼.',
          },
          {
            '앱': '[TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained)',
            '차이점': 'NVIDIA GPU용 언어 모델 라이브러리.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트를 확인하십시오. Triton Inference Server와 비교 시험한 적은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Triton과 Dynamo-Triton은 같습니까?',
            a: '네. NVIDIA 페이지에 따르면 Dynamo-Triton의 이전 이름이 Triton Inference Server입니다.',
          },
          {
            q: 'GPU 없이 실행됩니까?',
            a: '네. 빠른 시작은 CPU만 있는 시스템에서의 컨테이너 실행을 설명합니다.',
          },
          {
            q: '서버는 무료입니까?',
            a: '코드는 BSD 3-Clause 오픈소스이며 유료 지원은 NVIDIA AI Enterprise로 제공됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '다양한 모델을 서빙하고 앞단에 게이트웨이를 둘 수 있는 Linux 팀이라면 Triton이 맞습니다. Windows 사용자는 현재 버전을 전제로 계획하지 말고, 업그레이드 전에 호환성 변경을 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[NVIDIA Dynamo-Triton page](https://developer.nvidia.com/dynamo-triton) — 2026년 12월 25일 확인.',
          '[triton-inference-server/server](https://github.com/triton-inference-server/server) — README와 라이선스.',
          '[Release 2.76.0](https://github.com/triton-inference-server/server/releases/tag/v2.76.0) — 2026년 12월 22일 출시.',
          '[Release 2.70.0](https://github.com/triton-inference-server/server/releases/tag/v2.70.0) — Windows 제거, 2026년 6월 26일 출시.',
          '[Quickstart](https://github.com/triton-inference-server/server/blob/main/docs/getting_started/quickstart.md) — 설정 절차.',
          '[Secure deployment guide](https://github.com/triton-inference-server/server/blob/main/docs/customization_guide/deploy.md) — 신뢰와 네트워크 안내.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Dynamo](/ko/power-local-llm/dynamo-review) — LLM 서빙을 위한 NVIDIA의 별도 프레임워크.',
          '[KServe](/ko/power-local-llm/kserve-review) — Kubernetes 기반 모델 서빙 플랫폼.',
          '[TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained) — NVIDIA GPU용 언어 모델 라이브러리.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
