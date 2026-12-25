// tierlm Review: unsigned early-stage Windows engine, 32 GB RAM for big models
// Slug: tierlm-review
// Companion to: ollama-review, lm-studio-review, koboldcpp-review
// Sources (all read 2026-12-25, no hands-on testing): tierlm.com (robots.txt allows all), github.com/EHTi-Chad/tierlm (README, LICENSE MIT, docs/GETTING_STARTED.md, docs/FAQ.md, release v0.9.12 dated 2026-12-18).
// No HQ: the sources name the developer (Chad Jameson, EHTi) but no address or country. The README states the code was written by an AI model under the developer's direction; this was deliberately left out of the review text.
// No prices or dollar amounts typed; maker speed tables not reproduced.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      originalSource: 'https://tierlm.com/',
      nugget: {
        angle: 'unsigned early-stage Windows engine that wants 32 GB of RAM for big models',
        fact: 'The FAQ says tierlm is not code-signed so Windows SmartScreen warns, the getting-started guide calls it an early-stage project, and advises at least 32 GB of RAM for models bigger than the GPU.',
        sourceUrl: 'https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md',
        readDate: '2026-12-25',
      },
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'tierlm Is an Unsigned, Early-Stage Windows Engine That Wants 32 GB of RAM for Big Models',
      seoTitle: 'Before You Install tierlm: Unsigned and Early-Stage',
      intro: '[tierlm](https://tierlm.com/) is an MIT-licensed local LLM engine that runs GGUF models on Windows (and Linux from source), with a browser page for chatting and an OpenAI-compatible API. Version 0.9.12 was released on 18 December 2026. This review reflects the maker\'s website, GitHub repository and documentation, read on 25 December 2026; PromptQuorum has not installed or tested the app.',
      metaDescription: 'tierlm runs GGUF models on Windows with its own engine, is not code-signed and wants 32 GB of RAM for big models. Facts, limits, privacy and alternatives.',
      twitterDescription: 'tierlm runs GGUF models on Windows with its own engine, is not code-signed and wants 32 GB of RAM for big models. Facts, limits, privacy and alternatives.',
      audience: 'Windows users with a gaming-class PC who want to know what tierlm needs, what its early-stage and unsigned status means, how its agent commands are limited, and which claims stay unconfirmed.',
      readTime: '6 min read',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'tierlm review',
      targetKeywords: [
        'tierlm review',
        'tierlm local llm',
        'tierlm windows',
        'tierlm gguf engine',
        'tierlm vs ollama',
        'tierlm vs koboldcpp',
        'tierlm 32 gb ram',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm (version 0.9.12) is an MIT-licensed local LLM engine for Windows that, per its README, places a model\'s layers and experts across GPU memory, RAM and an SSD so models larger than your GPU can run.** **The maker calls it early-stage and the build is not code-signed.**',
      quickAnswerTop: {
        en: {
          question: 'What do I need to run tierlm?',
          answer: 'Per the getting-started guide: Windows 10 or 11 (64-bit) on a 64-bit Intel or AMD processor, at least 32 GB of RAM for models bigger than your GPU (64 GB or more recommended), disk space for models, and optionally an NVIDIA, AMD or Intel GPU.',
          bullets: [
            'Download: a Windows zip (CUDA for NVIDIA RTX), a ROCm zip (beta, for AMD) or a small Vulkan-only zip, per the guide.',
            'Linux: build from source; no macOS build is listed in the docs.',
            'Models: GGUF files of supported families such as Llama, Mistral, Qwen, Gemma and gpt-oss, not everything on Hugging Face yet.',
            'Interface: a browser page on your own PC plus an OpenAI-compatible API.',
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
          label: 'Before You Install tierlm',
          anchor: 'before-you-install',
        },
        {
          label: 'What Is tierlm?',
          anchor: 'what-is-tierlm',
        },
        {
          label: 'Get It',
          anchor: 'get-it',
        },
        {
          label: 'Key Features',
          anchor: 'key-features',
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
              text: 'Per its README, tierlm is a from-scratch C++ engine that loads GGUF models, splits them across GPU, RAM and SSD, and serves a chat page and an OpenAI-compatible API.',
            },
            {
              type: 'plain-terms',
              text: 'You unzip it on Windows, point it at a GGUF model, and chat in your browser; other apps on the PC can use its API.',
            },
          ],
          items: [
            'Maintenance: the repository has a v0.9.12 release dated 18 December 2026, so no stale-project warning applies.',
            'Licence: MIT; the README says it is not a fork of llama.cpp and uses ggml\'s math kernels with listed changes.',
            'Status: the getting-started guide calls it an early-stage project; the FAQ says it is not code-signed, so Windows SmartScreen warns.',
            'Hardware: the guide advises 32 GB of RAM or more for models larger than the GPU.',
            'Basis: the maker\'s website, repository and docs, read on 25 December 2026, with no hands-on testing.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum has not installed, run or benchmarked tierlm. The maker\'s speed tables are the maker\'s own measurements on named PCs and are not reproduced here.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Before You Install tierlm',
          content: [
            '**tierlm is an early-stage, not code-signed Windows engine, and its large-model pitch assumes plenty of RAM and an SSD.**',
          ],
          items: [
            'Not code-signed: the [FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) says Windows SmartScreen and Smart App Control may warn or block it, and offers a checksum file on the Releases page to verify the zip.',
            'Early-stage: the [getting-started guide](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) says tierlm runs the common model families but not yet everything on Hugging Face; check the supported-model list before downloading a large file.',
            'RAM and disk: the guide advises at least 32 GB of RAM for models bigger than your GPU, and models of 1 to 60 GB each; parts of very large models can be read from the SSD more slowly.',
            'Agent commands: the guide describes a workspace mode where the model can run commands, limited by a sandbox on Windows; it notes a command can still read files elsewhere and use the network. PromptQuorum did not test the sandbox.',
            'Network sharing: Allow other devices exposes the API to your network; the guide says to set an API key and not to forward the port on your router.',
            'Alternatives: [Ollama](/power-local-llm/ollama-review), [LM Studio](/power-local-llm/lm-studio-review) or [KoboldCpp](/power-local-llm/koboldcpp-review) for established local runners.',
          ],
          note: 'Read on 25 December 2026 from tierlm.com and github.com/EHTi-Chad/tierlm. PromptQuorum has not installed or tested tierlm.',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'What Is tierlm?',
          content: [
            '**tierlm is a local LLM engine written in C++ that the maker describes as performance-first, with memory placement as its core idea.** Per the README it runs many model families (Llama, Mistral, Qwen, Gemma, gpt-oss and others) on the CPU, on Vulkan GPUs or on NVIDIA CUDA, and a web page lets you pick a model and chat, with an OpenAI-compatible API for other apps.',
            'The code is at [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) under the MIT licence, and the copyright line names Chad Jameson (EHTi). The sources name no company address or country.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          content: [
            '**tierlm is distributed as Windows zip files on GitHub Releases, with Linux built from source, per the maker.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[tierlm.com](https://tierlm.com/) — official site',
            },
            {
              Option: 'Windows',
              Details: '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — CUDA, ROCm (beta) and Vulkan-only zips per the guide',
            },
            {
              Option: 'Linux',
              Details: '[Build guide](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — build from source',
            },
            {
              Option: 'Source code',
              Details: '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              Option: 'Price',
              Details: 'Free and MIT-licensed; no paid plan found in the sources read',
            },
          ],
          note: 'Version reviewed: 0.9.12, released 18 December 2026 per the repository tag, the latest upstream update at the time of checking.',
        },
        features: {
          id: 'key-features',
          title: 'Key Features',
          content: [
            'Every item below comes from the README or docs; none has been tested.',
          ],
          items: [
            '**Memory tiers.** Per the README, tierlm decides what lives in VRAM, RAM or on an SSD, so a model bigger than the GPU can still run.',
            '**GPU engines.** CUDA for NVIDIA, Vulkan for Intel, AMD and NVIDIA, and a beta ROCm build for AMD cards, per the guide.',
            '**Chat page and API.** A browser page to pick a model and chat, plus an OpenAI-compatible API for other apps.',
            '**Model download.** The setup screen searches Hugging Face, checks files against its checksums and downloads the one you pick, per the guide.',
            '**Agent tools.** An optional workspace where the model can edit files and run commands, with approval cards and a Windows sandbox, per the guide.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            '**Windows users with a gaming-class PC and lots of RAM** who want to run models larger than their GPU.',
            '**Tinkerers** comfortable with an early-stage, unsigned project and with reading its docs.',
            '**Developers** who want an OpenAI-compatible endpoint on their own PC, per the README.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            '**Speed claims.** The README publishes tok/s tables from the maker\'s PCs; PromptQuorum did not reproduce any of them.',
            '**Model support.** Which models load correctly on your hardware was not tested.',
            '**Agent commands and sandbox.** The workspace and command features were not run, so their safeguards are untested.',
            '**Privacy and updates.** No privacy policy was found in the sources read, and network behaviour was not audited.',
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
              App: '[Ollama](/power-local-llm/ollama-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free / MIT',
              'Key difference': 'Established local model runner and API server with a model library',
            },
            {
              App: '[LM Studio](/power-local-llm/lm-studio-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free / proprietary',
              'Key difference': 'Closed-source desktop model runner with built-in chat',
            },
            {
              App: '[KoboldCpp](/power-local-llm/koboldcpp-review)',
              Platforms: 'Windows, Linux, macOS',
              'Price / license': 'Free / AGPL 3.0',
              'Key difference': 'Single-file llama.cpp-based engine with its own web interface',
            },
          ],
          note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Is tierlm free?',
              a: 'The README states the MIT licence, and no paid plan was found in the sources read. Check the maker\'s pages for any change.',
            },
            {
              q: 'Does tierlm run on a Mac?',
              a: 'The docs list Windows downloads and a Linux source build; a macOS build was not found in the sources read.',
            },
            {
              q: 'Is tierlm based on llama.cpp?',
              a: 'The README says it is not a fork of llama.cpp and uses ggml\'s math kernels with a few listed changes. PromptQuorum did not audit the code.',
            },
            {
              q: 'Why does Windows warn about tierlm?',
              a: 'The FAQ says the build is not code-signed yet, so SmartScreen does not recognise it, and offers a checksum file to verify the zip.',
            },
            {
              q: 'What is the latest version of tierlm?',
              a: 'The repository carries a v0.9.12 release dated 18 December 2026. Checked on 25 December 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'tierlm is an MIT-licensed, early-stage local LLM engine for Windows (Linux from source) that places models across GPU, RAM and SSD and serves a chat page and an OpenAI-compatible API. It was last released on 18 December 2026. It suits Windows users with a lot of RAM who want to push past GPU memory limits. Against that, the build is not code-signed, model support is partial, no macOS build is listed, agent commands carry risk, and the speed claims are the maker\'s own and untested.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[tierlm website](https://tierlm.com/) — product description and downloads, read on 25 December 2026.',
            '[tierlm on GitHub](https://github.com/EHTi-Chad/tierlm) — README, LICENSE and [Releases](https://github.com/EHTi-Chad/tierlm/releases).',
            '[tierlm getting-started guide](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — requirements, downloads and agent commands.',
            '[tierlm FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — SmartScreen and network sharing notes.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Ollama](/power-local-llm/ollama-review) — established local model runner and API server.',
            '[LM Studio](/power-local-llm/lm-studio-review) — desktop model runner with built-in chat.',
            '[KoboldCpp](/power-local-llm/koboldcpp-review) — single-file engine with its own web interface.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'tierlm Is an Unsigned, Early-Stage Windows Engine That Wants 32 GB of RAM for Big Models',
        description: 'tierlm runs GGUF models on Windows with its own engine, is not code-signed and wants 32 GB of RAM for big models. Facts, limits, privacy and alternatives.',
        url: 'https://www.promptquorum.com/power-local-llm/tierlm-review',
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
        proficiencyLevel: 'Intermediate',
        audience: {
          '@type': 'Audience',
          audienceType: 'Windows users with a gaming-class PC evaluating a local LLM engine',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'tierlm',
          },
          {
            '@type': 'Thing',
            name: 'Local LLM engine',
          },
          {
            '@type': 'Thing',
            name: 'GGUF models on Windows',
          },
          {
            '@type': 'Thing',
            name: 'OpenAI-compatible local API',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/tierlm-review',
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
            name: 'tierlm Review',
            item: 'https://www.promptquorum.com/power-local-llm/tierlm-review',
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
      theme: 'Easiest Desktop Apps',
      title: 'tierlm ist eine unsignierte Windows-Engine im Frühstadium und braucht 32 GB RAM für große Modelle',
      seoTitle: 'Vor der Installation von tierlm: unsigniert, Frühstadium',
      intro: '[tierlm](https://tierlm.com/) ist eine MIT-lizenzierte lokale LLM-Engine, die GGUF-Modelle unter Windows (und unter Linux aus dem Quellcode) ausführt, mit einer Browserseite zum Chatten und einer OpenAI-kompatiblen API. Version 0.9.12 erschien am 18. Dezember 2026. Diese Rezension stützt sich auf Website, GitHub-Repository und Dokumentation des Entwicklers, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
      metaDescription: 'tierlm führt GGUF-Modelle mit eigener Engine unter Windows aus, ist nicht signiert und braucht 32 GB RAM für große Modelle. Fakten, Grenzen, Datenschutz.',
      twitterDescription: 'tierlm führt GGUF-Modelle mit eigener Engine unter Windows aus, ist nicht signiert und braucht 32 GB RAM für große Modelle. Fakten, Grenzen, Datenschutz.',
      audience: 'Windows-Nutzer mit leistungsstarkem PC, die wissen möchten, was tierlm braucht, was Frühstadium und fehlende Signierung bedeuten, wie Agenten-Befehle begrenzt sind und welche Aussagen unbestätigt bleiben.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'tierlm Rezension',
      targetKeywords: [
        'tierlm rezension',
        'tierlm lokale llm',
        'tierlm windows',
        'tierlm gguf engine',
        'tierlm vs ollama',
        'tierlm vs koboldcpp',
        'tierlm 32 gb ram',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm (Version 0.9.12) ist eine MIT-lizenzierte lokale LLM-Engine für Windows, die laut README Schichten und Experten eines Modells auf GPU-Speicher, RAM und SSD verteilt, damit auch Modelle laufen, die größer als Ihre GPU sind.** **Der Entwickler nennt sie ein Frühstadium-Projekt, und der Build ist nicht signiert.**',
      quickAnswerTop: {
        de: {
          question: 'Was brauche ich, um tierlm zu nutzen?',
          answer: 'Laut Einstiegsanleitung: Windows 10 oder 11 (64 Bit) auf einem 64-Bit-Prozessor von Intel oder AMD, mindestens 32 GB RAM für Modelle, die größer als Ihre GPU sind (64 GB oder mehr empfohlen), Speicherplatz für Modelle und optional eine NVIDIA-, AMD- oder Intel-GPU.',
          bullets: [
            'Download: laut Anleitung ein Windows-Zip (CUDA für NVIDIA RTX), ein ROCm-Zip (Beta, für AMD) oder ein kleines Vulkan-Zip.',
            'Linux: aus dem Quellcode bauen; ein macOS-Build ist in der Dokumentation nicht aufgeführt.',
            'Modelle: GGUF-Dateien unterstützter Familien wie Llama, Mistral, Qwen, Gemma und gpt-oss, noch nicht alles von Hugging Face.',
            'Oberfläche: eine Browserseite auf Ihrem eigenen PC plus eine OpenAI-kompatible API.',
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
          label: 'Vor der Installation von tierlm',
          anchor: 'before-you-install',
        },
        {
          label: 'Was ist tierlm?',
          anchor: 'what-is-tierlm',
        },
        {
          label: 'Bezugsquelle',
          anchor: 'get-it',
        },
        {
          label: 'Wichtigste Funktionen',
          anchor: 'key-features',
        },
        {
          label: 'Für wen es geeignet ist',
          anchor: 'who-should-use',
        },
        {
          label: 'Was wir nicht prüfen konnten',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Alternativen und Konkurrenten',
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
          title: 'Zusammenfassung',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Laut README ist tierlm eine von Grund auf in C++ geschriebene Engine, die GGUF-Modelle lädt, auf GPU, RAM und SSD aufteilt und eine Chat-Seite sowie eine OpenAI-kompatible API bereitstellt.',
            },
            {
              type: 'plain-terms',
              text: 'Sie entpacken es unter Windows, zeigen auf ein GGUF-Modell und chatten im Browser; andere Apps auf dem PC können die API nutzen.',
            },
          ],
          items: [
            'Pflege: Das Repository hat ein Release v0.9.12 vom 18. Dezember 2026; ein Warnhinweis für veraltete Projekte entfällt.',
            'Lizenz: MIT; laut README ist es kein Fork von llama.cpp und nutzt die Mathematik-Kernel von ggml mit aufgelisteten Änderungen.',
            'Status: Die Einstiegsanleitung nennt es ein Projekt im Frühstadium; laut FAQ ist es nicht signiert, daher warnt Windows SmartScreen.',
            'Hardware: Die Anleitung rät zu 32 GB RAM oder mehr für Modelle, die größer als die GPU sind.',
            'Grundlage: Website, Repository und Dokumentation des Entwicklers, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum hat tierlm weder installiert noch ausgeführt oder gemessen. Die Geschwindigkeitstabellen des Entwicklers sind dessen eigene Messungen auf benannten PCs und werden hier nicht wiedergegeben.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Vor der Installation von tierlm',
          content: [
            '**tierlm ist eine nicht signierte Windows-Engine im Frühstadium, und das Versprechen für große Modelle setzt viel RAM und eine SSD voraus.**',
          ],
          items: [
            'Nicht signiert: Laut [FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) können Windows SmartScreen und Smart App Control warnen oder blockieren; auf der Releases-Seite gibt es eine Prüfsummendatei zur Kontrolle des Zip.',
            'Frühstadium: Laut [Einstiegsanleitung](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) führt tierlm die gängigen Modellfamilien aus, aber noch nicht alles von Hugging Face; prüfen Sie die Liste unterstützter Modelle, bevor Sie eine große Datei laden.',
            'RAM und Festplatte: Die Anleitung rät zu mindestens 32 GB RAM für Modelle, die größer als Ihre GPU sind, und nennt Modelle von 1 bis 60 GB; Teile sehr großer Modelle können langsamer von der SSD gelesen werden.',
            'Agenten-Befehle: Die Anleitung beschreibt einen Arbeitsbereich-Modus, in dem das Modell Befehle ausführen kann, unter Windows durch eine Sandbox begrenzt; sie merkt an, dass ein Befehl weiterhin Dateien anderswo lesen und das Netzwerk nutzen kann. PromptQuorum hat die Sandbox nicht getestet.',
            'Netzwerkfreigabe: „Allow other devices“ öffnet die API für Ihr Netzwerk; die Anleitung rät, einen API-Schlüssel zu setzen und den Port nicht am Router weiterzuleiten.',
            'Alternativen: [Ollama](/de/power-local-llm/ollama-review), [LM Studio](/de/power-local-llm/lm-studio-review) oder [KoboldCpp](/de/power-local-llm/koboldcpp-review) für etablierte lokale Runner.',
          ],
          note: 'Am 25. Dezember 2026 auf tierlm.com und github.com/EHTi-Chad/tierlm gelesen. PromptQuorum hat tierlm weder installiert noch getestet.',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'Was ist tierlm?',
          content: [
            '**tierlm ist eine in C++ geschriebene lokale LLM-Engine, die der Entwickler als leistungsorientiert beschreibt, mit Speicherplatzierung als Kernidee.** Laut README führt sie viele Modellfamilien (Llama, Mistral, Qwen, Gemma, gpt-oss und weitere) auf der CPU, auf Vulkan-GPUs oder mit NVIDIA CUDA aus; eine Webseite erlaubt Modellauswahl und Chat, und eine OpenAI-kompatible API steht anderen Apps zur Verfügung.',
            'Der Code liegt unter [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) unter der MIT-Lizenz, und der Copyright-Vermerk nennt Chad Jameson (EHTi). Die Quellen nennen weder Firmenadresse noch Land.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          content: [
            '**tierlm wird laut Entwickler als Windows-Zip auf GitHub Releases verteilt, Linux wird aus dem Quellcode gebaut.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[tierlm.com](https://tierlm.com/) — offizielle Website',
            },
            {
              Option: 'Windows',
              Details: '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — laut Anleitung CUDA-, ROCm- (Beta) und Vulkan-Zip',
            },
            {
              Option: 'Linux',
              Details: '[Build-Anleitung](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — aus dem Quellcode bauen',
            },
            {
              Option: 'Quellcode',
              Details: '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              Option: 'Preis',
              Details: 'Kostenlos und MIT-lizenziert; in den gelesenen Quellen kein Bezahltarif gefunden',
            },
          ],
          note: 'Geprüfte Version: 0.9.12, laut Repository-Tag am 18. Dezember 2026 veröffentlicht; das ist das jüngste Upstream-Update zum Prüfzeitpunkt.',
        },
        features: {
          id: 'key-features',
          title: 'Wichtigste Funktionen',
          content: [
            'Alle Punkte stammen aus README oder Dokumentation; keiner wurde getestet.',
          ],
          items: [
            '**Speicherebenen.** Laut README entscheidet tierlm, was im VRAM, im RAM oder auf einer SSD liegt, sodass auch ein Modell laufen kann, das größer als die GPU ist.',
            '**GPU-Engines.** CUDA für NVIDIA, Vulkan für Intel, AMD und NVIDIA sowie ein ROCm-Beta-Build für AMD-Karten, laut Anleitung.',
            '**Chat-Seite und API.** Eine Browserseite zur Modellauswahl und zum Chat sowie eine OpenAI-kompatible API für andere Apps.',
            '**Modell-Download.** Der Einrichtungsbildschirm durchsucht Hugging Face, prüft Dateien gegen deren Prüfsummen und lädt die gewählte herunter, laut Anleitung.',
            '**Agenten-Werkzeuge.** Ein optionaler Arbeitsbereich, in dem das Modell Dateien bearbeiten und Befehle ausführen kann, mit Freigabekarten und einer Windows-Sandbox, laut Anleitung.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es geeignet ist',
          items: [
            '**Windows-Nutzer mit leistungsstarkem PC und viel RAM,** die Modelle ausführen möchten, die größer als ihre GPU sind.',
            '**Tüftler,** die mit einem unsignierten Projekt im Frühstadium zurechtkommen und die Dokumentation lesen.',
            '**Entwickler,** die laut README einen OpenAI-kompatiblen Endpunkt auf dem eigenen PC wollen.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            '**Geschwindigkeitsangaben.** Die README veröffentlicht Tabellen mit Tokens pro Sekunde von den PCs des Entwicklers; PromptQuorum hat keine davon nachvollzogen.',
            '**Modellunterstützung.** Welche Modelle auf Ihrer Hardware korrekt laden, wurde nicht getestet.',
            '**Agenten-Befehle und Sandbox.** Arbeitsbereich und Befehlsfunktionen wurden nicht ausgeführt; ihre Schutzmechanismen sind ungetestet.',
            '**Datenschutz und Updates.** In den gelesenen Quellen wurde keine Datenschutzerklärung gefunden, und das Netzwerkverhalten wurde nicht geprüft.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Alternativen und Konkurrenten',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Wichtigster Unterschied',
          ],
          rows: [
            {
              App: '[Ollama](/de/power-local-llm/ollama-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Kostenlos / MIT',
              'Wichtigster Unterschied': 'Etablierter lokaler Modell-Runner und API-Server mit Modellbibliothek',
            },
            {
              App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Kostenlos / proprietär',
              'Wichtigster Unterschied': 'Closed-Source-Desktop-Modellrunner mit eingebautem Chat',
            },
            {
              App: '[KoboldCpp](/de/power-local-llm/koboldcpp-review)',
              Plattformen: 'Windows, Linux, macOS',
              'Preis / Lizenz': 'Kostenlos / AGPL 3.0',
              'Wichtigster Unterschied': 'Einzeldatei-Engine auf Basis von llama.cpp mit eigener Weboberfläche',
            },
          ],
          note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Ist tierlm kostenlos?',
              a: 'Die README nennt die MIT-Lizenz, und in den gelesenen Quellen wurde kein Bezahltarif gefunden. Prüfen Sie die Seiten des Entwicklers auf Änderungen.',
            },
            {
              q: 'Läuft tierlm auf einem Mac?',
              a: 'Die Dokumentation nennt Windows-Downloads und einen Linux-Build aus dem Quellcode; ein macOS-Build wurde in den gelesenen Quellen nicht gefunden.',
            },
            {
              q: 'Basiert tierlm auf llama.cpp?',
              a: 'Laut README ist es kein Fork von llama.cpp und nutzt die Mathematik-Kernel von ggml mit einigen aufgelisteten Änderungen. PromptQuorum hat den Code nicht geprüft.',
            },
            {
              q: 'Warum warnt Windows vor tierlm?',
              a: 'Laut FAQ ist der Build noch nicht signiert, daher erkennt SmartScreen ihn nicht; eine Prüfsummendatei erlaubt die Kontrolle des Zip.',
            },
            {
              q: 'Welche Version von tierlm ist aktuell?',
              a: 'Das Repository trägt ein Release v0.9.12 vom 18. Dezember 2026. Geprüft am 25. Dezember 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'tierlm ist eine MIT-lizenzierte lokale LLM-Engine im Frühstadium für Windows (Linux aus dem Quellcode), die Modelle auf GPU, RAM und SSD verteilt und eine Chat-Seite sowie eine OpenAI-kompatible API bietet. Das letzte Release erschien am 18. Dezember 2026. Sie passt zu Windows-Nutzern mit viel RAM, die über die Grenzen des GPU-Speichers hinaus wollen. Dagegen ist der Build nicht signiert, die Modellunterstützung ist lückenhaft, ein macOS-Build ist nicht aufgeführt, Agenten-Befehle bergen Risiken, und die Geschwindigkeitsangaben stammen vom Entwickler und sind ungetestet.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[tierlm-Website](https://tierlm.com/) — Produktbeschreibung und Downloads, gelesen am 25. Dezember 2026.',
            '[tierlm auf GitHub](https://github.com/EHTi-Chad/tierlm) — README, LICENSE und [Releases](https://github.com/EHTi-Chad/tierlm/releases).',
            '[tierlm-Einstiegsanleitung](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — Voraussetzungen, Downloads und Agenten-Befehle.',
            '[tierlm-FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — Hinweise zu SmartScreen und Netzwerkfreigabe.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Ollama](/de/power-local-llm/ollama-review) — etablierter lokaler Modell-Runner und API-Server.',
            '[LM Studio](/de/power-local-llm/lm-studio-review) — Desktop-Modellrunner mit eingebautem Chat.',
            '[KoboldCpp](/de/power-local-llm/koboldcpp-review) — Einzeldatei-Engine mit eigener Weboberfläche.',
            '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
      theme: 'Easiest Desktop Apps',
      title: 'tierlm es un motor de Windows sin firmar y en fase temprana que pide 32 GB de RAM para modelos grandes',
      seoTitle: 'Antes de instalar tierlm: sin firmar y en fase temprana',
      intro: '[tierlm](https://tierlm.com/) es un motor de LLM local con licencia MIT que ejecuta modelos GGUF en Windows (y en Linux desde el código fuente), con una página de navegador para chatear y una API compatible con OpenAI. La versión 0.9.12 salió el 18 de diciembre de 2026. Esta reseña se basa en el sitio web, el repositorio de GitHub y la documentación del desarrollador, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.',
      metaDescription: 'tierlm ejecuta modelos GGUF en Windows con su propio motor, no está firmado y pide 32 GB de RAM para modelos grandes. Datos, límites y privacidad.',
      twitterDescription: 'tierlm ejecuta modelos GGUF en Windows con su propio motor, no está firmado y pide 32 GB de RAM para modelos grandes. Datos, límites y privacidad.',
      audience: 'Usuarios de Windows con un PC potente que quieren saber qué necesita tierlm, qué implican su fase temprana y la falta de firma, cómo se limitan los comandos del agente y qué afirmaciones siguen sin confirmar.',
      readTime: '6 min de lectura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de tierlm',
      targetKeywords: [
        'reseña tierlm',
        'tierlm llm local',
        'tierlm windows',
        'tierlm motor gguf',
        'tierlm vs ollama',
        'tierlm vs koboldcpp',
        'tierlm 32 gb ram',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm (versión 0.9.12) es un motor de LLM local con licencia MIT para Windows que, según su README, reparte las capas y los expertos de un modelo entre la memoria de la GPU, la RAM y un SSD para ejecutar modelos mayores que tu GPU.** **El desarrollador lo describe como un proyecto en fase temprana, y la compilación no está firmada.**',
      quickAnswerTop: {
        es: {
          question: '¿Qué necesito para usar tierlm?',
          answer: 'Según la guía de inicio: Windows 10 u 11 (64 bits) con un procesador Intel o AMD de 64 bits, al menos 32 GB de RAM para modelos mayores que tu GPU (se recomiendan 64 GB o más), espacio en disco para los modelos y, opcionalmente, una GPU NVIDIA, AMD o Intel.',
          bullets: [
            'Descarga: según la guía, un zip de Windows (CUDA para NVIDIA RTX), un zip ROCm (beta, para AMD) o un zip pequeño solo con Vulkan.',
            'Linux: compilar desde el código fuente; en la documentación no figura una compilación para macOS.',
            'Modelos: archivos GGUF de familias compatibles como Llama, Mistral, Qwen, Gemma y gpt-oss, todavía no todo Hugging Face.',
            'Interfaz: una página de navegador en tu propio PC y una API compatible con OpenAI.',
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
          label: 'Antes de instalar tierlm',
          anchor: 'before-you-install',
        },
        {
          label: '¿Qué es tierlm?',
          anchor: 'what-is-tierlm',
        },
        {
          label: 'Cómo conseguirlo',
          anchor: 'get-it',
        },
        {
          label: 'Funciones principales',
          anchor: 'key-features',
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
              text: 'Según su README, tierlm es un motor escrito desde cero en C++ que carga modelos GGUF, los reparte entre GPU, RAM y SSD y ofrece una página de chat y una API compatible con OpenAI.',
            },
            {
              type: 'plain-terms',
              text: 'Lo descomprimes en Windows, apuntas a un modelo GGUF y chateas en el navegador; otras apps del PC pueden usar su API.',
            },
          ],
          items: [
            'Mantenimiento: el repositorio tiene una versión v0.9.12 fechada el 18 de diciembre de 2026; no se aplica ningún aviso de proyecto abandonado.',
            'Licencia: MIT; según el README no es un fork de llama.cpp y usa los núcleos matemáticos de ggml con cambios enumerados.',
            'Estado: la guía de inicio lo llama proyecto en fase temprana; según las FAQ no está firmado, por lo que Windows SmartScreen avisa.',
            'Hardware: la guía aconseja 32 GB de RAM o más para modelos mayores que la GPU.',
            'Base: sitio web, repositorio y documentación del desarrollador, leídos el 25 de diciembre de 2026, sin pruebas prácticas.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum no ha instalado, ejecutado ni medido tierlm. Las tablas de velocidad del desarrollador son mediciones propias en PC concretos y no se reproducen aquí.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar tierlm',
          content: [
            '**tierlm es un motor de Windows sin firmar y en fase temprana, y su propuesta para modelos grandes supone mucha RAM y un SSD.**',
          ],
          items: [
            'Sin firmar: según las [FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md), Windows SmartScreen y Smart App Control pueden avisar o bloquearlo; hay un archivo de suma de verificación en la página de versiones para comprobar el zip.',
            'Fase temprana: según la [guía de inicio](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md), tierlm ejecuta las familias de modelos habituales pero todavía no todo Hugging Face; revisa la lista de modelos compatibles antes de descargar un archivo grande.',
            'RAM y disco: la guía aconseja al menos 32 GB de RAM para modelos mayores que tu GPU y menciona modelos de 1 a 60 GB; partes de modelos muy grandes pueden leerse más despacio desde el SSD.',
            'Comandos del agente: la guía describe un modo de espacio de trabajo donde el modelo puede ejecutar comandos, limitado por un sandbox en Windows; señala que un comando aún puede leer archivos en otros sitios y usar la red. PromptQuorum no probó el sandbox.',
            'Compartir en red: «Allow other devices» expone la API a tu red; la guía aconseja poner una clave de API y no redirigir el puerto en el router.',
            'Alternativas: [Ollama](/es/power-local-llm/ollama-review), [LM Studio](/es/power-local-llm/lm-studio-review) o [KoboldCpp](/es/power-local-llm/koboldcpp-review) para ejecutores locales consolidados.',
          ],
          note: 'Leído el 25 de diciembre de 2026 en tierlm.com y github.com/EHTi-Chad/tierlm. PromptQuorum no ha instalado ni probado tierlm.',
        },
        overview: {
          id: 'what-is-tierlm',
          title: '¿Qué es tierlm?',
          content: [
            '**tierlm es un motor de LLM local escrito en C++ que el desarrollador describe como orientado al rendimiento, con la colocación de la memoria como idea central.** Según el README ejecuta muchas familias de modelos (Llama, Mistral, Qwen, Gemma, gpt-oss y otras) en la CPU, en GPU con Vulkan o con NVIDIA CUDA; una página web permite elegir un modelo y chatear, y una API compatible con OpenAI sirve a otras apps.',
            'El código está en [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) con licencia MIT, y la línea de copyright nombra a Chad Jameson (EHTi). Las fuentes no indican dirección de empresa ni país.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Según el desarrollador, tierlm se distribuye como zips de Windows en GitHub Releases y Linux se compila desde el código fuente.**',
          ],
          columns: [
            'Opción',
            'Detalles',
          ],
          rows: [
            {
              'Opción': 'Web',
              Detalles: '[tierlm.com](https://tierlm.com/) — sitio oficial',
            },
            {
              'Opción': 'Windows',
              Detalles: '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — zips CUDA, ROCm (beta) y solo Vulkan según la guía',
            },
            {
              'Opción': 'Linux',
              Detalles: '[Guía de compilación](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — compilar desde el código fuente',
            },
            {
              'Opción': 'Código fuente',
              Detalles: '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              'Opción': 'Precio',
              Detalles: 'Gratis y con licencia MIT; no se encontró ningún plan de pago en las fuentes leídas',
            },
          ],
          note: 'Versión revisada: 0.9.12, publicada el 18 de diciembre de 2026 según la etiqueta del repositorio, la última actualización upstream en el momento de la comprobación.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones principales',
          content: [
            'Cada punto procede del README o de la documentación; ninguno se ha probado.',
          ],
          items: [
            '**Niveles de memoria.** Según el README, tierlm decide qué vive en la VRAM, la RAM o un SSD, de modo que un modelo mayor que la GPU puede funcionar.',
            '**Motores de GPU.** CUDA para NVIDIA, Vulkan para Intel, AMD y NVIDIA, y una compilación ROCm en beta para tarjetas AMD, según la guía.',
            '**Página de chat y API.** Una página de navegador para elegir un modelo y chatear, y una API compatible con OpenAI para otras apps.',
            '**Descarga de modelos.** La pantalla de configuración busca en Hugging Face, comprueba los archivos con sus sumas de verificación y descarga el que elijas, según la guía.',
            '**Herramientas de agente.** Un espacio de trabajo opcional donde el modelo puede editar archivos y ejecutar comandos, con tarjetas de aprobación y un sandbox en Windows, según la guía.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            '**Usuarios de Windows con un PC potente y mucha RAM** que quieren ejecutar modelos mayores que su GPU.',
            '**Aficionados a trastear** cómodos con un proyecto sin firmar y en fase temprana y que leen su documentación.',
            '**Desarrolladores** que quieren un endpoint compatible con OpenAI en su propio PC, según el README.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            '**Afirmaciones de velocidad.** El README publica tablas de tokens por segundo de los PC del desarrollador; PromptQuorum no reprodujo ninguna.',
            '**Compatibilidad de modelos.** No se probó qué modelos cargan correctamente en tu hardware.',
            '**Comandos del agente y sandbox.** No se ejecutaron el espacio de trabajo ni los comandos; sus salvaguardas no están probadas.',
            '**Privacidad y actualizaciones.** No se encontró política de privacidad en las fuentes leídas y no se auditó el comportamiento de red.',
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
            'Diferencia clave',
          ],
          rows: [
            {
              App: '[Ollama](/es/power-local-llm/ollama-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Gratis / MIT',
              'Diferencia clave': 'Ejecutor de modelos local consolidado y servidor de API con biblioteca de modelos',
            },
            {
              App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Gratis / propietaria',
              'Diferencia clave': 'Ejecutor de modelos de escritorio de código cerrado con chat integrado',
            },
            {
              App: '[KoboldCpp](/es/power-local-llm/koboldcpp-review)',
              Plataformas: 'Windows, Linux, macOS',
              'Precio / licencia': 'Gratis / AGPL 3.0',
              'Diferencia clave': 'Motor de un solo archivo basado en llama.cpp con su propia interfaz web',
            },
          ],
          note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Es gratis tierlm?',
              a: 'El README indica la licencia MIT y no se encontró ningún plan de pago en las fuentes leídas. Revisa las páginas del desarrollador por si cambia.',
            },
            {
              q: '¿Funciona tierlm en Mac?',
              a: 'La documentación lista descargas de Windows y una compilación de Linux desde el código fuente; no se encontró una compilación de macOS en las fuentes leídas.',
            },
            {
              q: '¿Está tierlm basado en llama.cpp?',
              a: 'Según el README no es un fork de llama.cpp y usa los núcleos matemáticos de ggml con algunos cambios enumerados. PromptQuorum no auditó el código.',
            },
            {
              q: '¿Por qué avisa Windows sobre tierlm?',
              a: 'Según las FAQ, la compilación aún no está firmada, por lo que SmartScreen no la reconoce; un archivo de suma de verificación permite comprobar el zip.',
            },
            {
              q: '¿Cuál es la última versión de tierlm?',
              a: 'El repositorio lleva una versión v0.9.12 fechada el 18 de diciembre de 2026. Comprobado el 25 de diciembre de 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'tierlm es un motor de LLM local con licencia MIT, en fase temprana, para Windows (Linux desde el código fuente) que reparte los modelos entre GPU, RAM y SSD y ofrece una página de chat y una API compatible con OpenAI. Su última versión salió el 18 de diciembre de 2026. Encaja con usuarios de Windows con mucha RAM que quieren superar los límites de la memoria de la GPU. A cambio, la compilación no está firmada, la compatibilidad de modelos es parcial, no figura una compilación de macOS, los comandos del agente conllevan riesgos y las afirmaciones de velocidad son del desarrollador y no están probadas.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio web de tierlm](https://tierlm.com/) — descripción del producto y descargas, leídas el 25 de diciembre de 2026.',
            '[tierlm en GitHub](https://github.com/EHTi-Chad/tierlm) — README, LICENSE y [Releases](https://github.com/EHTi-Chad/tierlm/releases).',
            '[Guía de inicio de tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — requisitos, descargas y comandos del agente.',
            '[FAQ de tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — notas sobre SmartScreen y compartir en red.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Ollama](/es/power-local-llm/ollama-review) — ejecutor de modelos local consolidado y servidor de API.',
            '[LM Studio](/es/power-local-llm/lm-studio-review) — ejecutor de modelos de escritorio con chat integrado.',
            '[KoboldCpp](/es/power-local-llm/koboldcpp-review) — motor de un solo archivo con su propia interfaz web.',
            '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
      theme: 'Easiest Desktop Apps',
      title: 'tierlm est un moteur Windows non signé, en phase précoce, qui veut 32 Go de RAM pour les gros modèles',
      seoTitle: 'Avant d’installer tierlm : non signé, phase précoce',
      intro: '[tierlm](https://tierlm.com/) est un moteur de LLM local sous licence MIT qui exécute des modèles GGUF sous Windows (et sous Linux depuis les sources), avec une page de navigateur pour discuter et une API compatible OpenAI. La version 0.9.12 est sortie le 18 décembre 2026. Cet avis s’appuie sur le site, le dépôt GitHub et la documentation de l’éditeur, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé l’appli.',
      metaDescription: 'tierlm exécute des modèles GGUF sous Windows avec son propre moteur, n’est pas signé et veut 32 Go de RAM pour les gros modèles. Faits et limites.',
      twitterDescription: 'tierlm exécute des modèles GGUF sous Windows avec son propre moteur, n’est pas signé et veut 32 Go de RAM pour les gros modèles. Faits et limites.',
      audience: 'Utilisateurs Windows avec un PC puissant qui veulent savoir ce que demande tierlm, ce que signifient son stade précoce et l’absence de signature, comment les commandes d’agent sont limitées et quelles affirmations restent non confirmées.',
      readTime: '6 min de lecture',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'avis tierlm',
      targetKeywords: [
        'avis tierlm',
        'tierlm llm local',
        'tierlm windows',
        'tierlm moteur gguf',
        'tierlm vs ollama',
        'tierlm vs koboldcpp',
        'tierlm 32 go ram',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm (version 0.9.12) est un moteur de LLM local sous licence MIT pour Windows qui, selon son README, répartit les couches et les experts d’un modèle entre la mémoire du GPU, la RAM et un SSD pour faire tourner des modèles plus grands que votre GPU.** **L’éditeur le décrit comme un projet en phase précoce, et le build n’est pas signé.**',
      quickAnswerTop: {
        fr: {
          question: 'De quoi ai-je besoin pour utiliser tierlm ?',
          answer: 'Selon le guide de démarrage : Windows 10 ou 11 (64 bits) sur un processeur Intel ou AMD 64 bits, au moins 32 Go de RAM pour les modèles plus grands que votre GPU (64 Go ou plus recommandés), de l’espace disque pour les modèles et, en option, un GPU NVIDIA, AMD ou Intel.',
          bullets: [
            'Téléchargement : selon le guide, un zip Windows (CUDA pour NVIDIA RTX), un zip ROCm (bêta, pour AMD) ou un petit zip Vulkan seul.',
            'Linux : compilation depuis les sources ; aucun build macOS n’est listé dans la documentation.',
            'Modèles : fichiers GGUF de familles prises en charge comme Llama, Mistral, Qwen, Gemma et gpt-oss, pas encore tout Hugging Face.',
            'Interface : une page de navigateur sur votre propre PC et une API compatible OpenAI.',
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
          label: 'Avant d’installer tierlm',
          anchor: 'before-you-install',
        },
        {
          label: 'Qu’est-ce que tierlm ?',
          anchor: 'what-is-tierlm',
        },
        {
          label: 'Où l’obtenir',
          anchor: 'get-it',
        },
        {
          label: 'Fonctions principales',
          anchor: 'key-features',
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
              text: 'Selon son README, tierlm est un moteur écrit de zéro en C++ qui charge des modèles GGUF, les répartit entre GPU, RAM et SSD et fournit une page de discussion et une API compatible OpenAI.',
            },
            {
              type: 'plain-terms',
              text: 'Vous le décompressez sous Windows, pointez un modèle GGUF et discutez dans le navigateur ; d’autres applis du PC peuvent utiliser son API.',
            },
          ],
          items: [
            'Maintenance : le dépôt a une version v0.9.12 datée du 18 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
            'Licence : MIT ; selon le README, ce n’est pas un fork de llama.cpp et il utilise les noyaux mathématiques de ggml avec des changements listés.',
            'Statut : le guide de démarrage parle d’un projet en phase précoce ; selon la FAQ il n’est pas signé, donc Windows SmartScreen avertit.',
            'Matériel : le guide conseille 32 Go de RAM ou plus pour les modèles plus grands que le GPU.',
            'Base : site, dépôt et documentation de l’éditeur, lus le 25 décembre 2026, sans test pratique.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré tierlm. Les tableaux de vitesse de l’éditeur sont ses propres mesures sur des PC nommés et ne sont pas reproduits ici.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Avant d’installer tierlm',
          content: [
            '**tierlm est un moteur Windows non signé en phase précoce, et sa promesse pour les gros modèles suppose beaucoup de RAM et un SSD.**',
          ],
          items: [
            'Non signé : selon la [FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md), Windows SmartScreen et Smart App Control peuvent avertir ou bloquer ; un fichier de somme de contrôle sur la page des versions permet de vérifier le zip.',
            'Phase précoce : selon le [guide de démarrage](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md), tierlm exécute les familles de modèles courantes mais pas encore tout Hugging Face ; consultez la liste des modèles pris en charge avant de télécharger un gros fichier.',
            'RAM et disque : le guide conseille au moins 32 Go de RAM pour les modèles plus grands que votre GPU et cite des modèles de 1 à 60 Go ; des parties de très gros modèles peuvent être lues plus lentement depuis le SSD.',
            'Commandes d’agent : le guide décrit un mode espace de travail où le modèle peut exécuter des commandes, limité par un bac à sable sous Windows ; il note qu’une commande peut encore lire des fichiers ailleurs et utiliser le réseau. PromptQuorum n’a pas testé le bac à sable.',
            'Partage réseau : « Allow other devices » ouvre l’API à votre réseau ; le guide conseille de définir une clé API et de ne pas rediriger le port sur votre routeur.',
            'Alternatives : [Ollama](/fr/power-local-llm/ollama-review), [LM Studio](/fr/power-local-llm/lm-studio-review) ou [KoboldCpp](/fr/power-local-llm/koboldcpp-review) pour des exécuteurs locaux établis.',
          ],
          note: 'Lu le 25 décembre 2026 sur tierlm.com et github.com/EHTi-Chad/tierlm. PromptQuorum n’a ni installé ni testé tierlm.',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'Qu’est-ce que tierlm ?',
          content: [
            '**tierlm est un moteur de LLM local écrit en C++ que l’éditeur décrit comme axé sur la performance, avec le placement mémoire pour idée centrale.** Selon le README, il exécute de nombreuses familles de modèles (Llama, Mistral, Qwen, Gemma, gpt-oss et d’autres) sur le processeur, sur des GPU Vulkan ou avec NVIDIA CUDA ; une page web permet de choisir un modèle et de discuter, et une API compatible OpenAI sert d’autres applis.',
            'Le code est sur [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) sous licence MIT, et la mention de copyright nomme Chad Jameson (EHTi). Les sources ne citent ni adresse d’entreprise ni pays.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          content: [
            '**Selon l’éditeur, tierlm est distribué en zip Windows sur GitHub Releases, Linux se compile depuis les sources.**',
          ],
          columns: [
            'Option',
            'Détails',
          ],
          rows: [
            {
              Option: 'Site web',
              'Détails': '[tierlm.com](https://tierlm.com/) — site officiel',
            },
            {
              Option: 'Windows',
              'Détails': '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — zips CUDA, ROCm (bêta) et Vulkan seul selon le guide',
            },
            {
              Option: 'Linux',
              'Détails': '[Guide de compilation](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — compilation depuis les sources',
            },
            {
              Option: 'Code source',
              'Détails': '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              Option: 'Prix',
              'Détails': 'Gratuit et sous licence MIT ; aucune offre payante trouvée dans les sources lues',
            },
          ],
          note: 'Version examinée : 0.9.12, publiée le 18 décembre 2026 d’après le tag du dépôt, soit la dernière mise à jour amont au moment de la vérification.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions principales',
          content: [
            'Chaque point provient du README ou de la documentation ; aucun n’a été testé.',
          ],
          items: [
            '**Niveaux de mémoire.** Selon le README, tierlm décide ce qui vit dans la VRAM, la RAM ou sur un SSD, de sorte qu’un modèle plus grand que le GPU peut tourner.',
            '**Moteurs GPU.** CUDA pour NVIDIA, Vulkan pour Intel, AMD et NVIDIA, et un build ROCm bêta pour les cartes AMD, selon le guide.',
            '**Page de discussion et API.** Une page de navigateur pour choisir un modèle et discuter, plus une API compatible OpenAI pour d’autres applis.',
            '**Téléchargement de modèles.** L’écran de configuration cherche sur Hugging Face, vérifie les fichiers avec ses sommes de contrôle et télécharge celui que vous choisissez, selon le guide.',
            '**Outils d’agent.** Un espace de travail facultatif où le modèle peut modifier des fichiers et exécuter des commandes, avec des cartes d’approbation et un bac à sable Windows, selon le guide.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            '**Utilisateurs Windows avec un PC puissant et beaucoup de RAM** qui veulent exécuter des modèles plus grands que leur GPU.',
            '**Bricoleurs** à l’aise avec un projet non signé en phase précoce et qui lisent la documentation.',
            '**Développeurs** qui veulent un point d’accès compatible OpenAI sur leur propre PC, selon le README.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            '**Affirmations de vitesse.** Le README publie des tableaux de jetons par seconde mesurés sur les PC de l’éditeur ; PromptQuorum n’en a reproduit aucun.',
            '**Prise en charge des modèles.** Quels modèles se chargent correctement sur votre matériel n’a pas été testé.',
            '**Commandes d’agent et bac à sable.** L’espace de travail et les commandes n’ont pas été exécutés ; leurs garde-fous sont non testés.',
            '**Confidentialité et mises à jour.** Aucune politique de confidentialité n’a été trouvée dans les sources lues et le comportement réseau n’a pas été audité.',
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
            'Différence principale',
          ],
          rows: [
            {
              Application: '[Ollama](/fr/power-local-llm/ollama-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Gratuit / MIT',
              'Différence principale': 'Exécuteur de modèles local établi et serveur d’API avec bibliothèque de modèles',
            },
            {
              Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Gratuit / propriétaire',
              'Différence principale': 'Exécuteur de modèles de bureau à code fermé avec discussion intégrée',
            },
            {
              Application: '[KoboldCpp](/fr/power-local-llm/koboldcpp-review)',
              Plateformes: 'Windows, Linux, macOS',
              'Prix / licence': 'Gratuit / AGPL 3.0',
              'Différence principale': 'Moteur en fichier unique basé sur llama.cpp avec sa propre interface web',
            },
          ],
          note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'tierlm est-il gratuit ?',
              a: 'Le README indique la licence MIT, et aucune offre payante n’a été trouvée dans les sources lues. Vérifiez les pages de l’éditeur pour tout changement.',
            },
            {
              q: 'tierlm fonctionne-t-il sur Mac ?',
              a: 'La documentation liste des téléchargements Windows et une compilation Linux depuis les sources ; un build macOS n’a pas été trouvé dans les sources lues.',
            },
            {
              q: 'tierlm est-il basé sur llama.cpp ?',
              a: 'Selon le README, ce n’est pas un fork de llama.cpp et il utilise les noyaux mathématiques de ggml avec quelques changements listés. PromptQuorum n’a pas audité le code.',
            },
            {
              q: 'Pourquoi Windows avertit-il pour tierlm ?',
              a: 'Selon la FAQ, le build n’est pas encore signé, donc SmartScreen ne le reconnaît pas ; un fichier de somme de contrôle permet de vérifier le zip.',
            },
            {
              q: 'Quelle est la dernière version de tierlm ?',
              a: 'Le dépôt porte une version v0.9.12 datée du 18 décembre 2026. Vérifié le 25 décembre 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'tierlm est un moteur de LLM local sous licence MIT, en phase précoce, pour Windows (Linux depuis les sources), qui répartit les modèles entre GPU, RAM et SSD et fournit une page de discussion et une API compatible OpenAI. Sa dernière version date du 18 décembre 2026. Il convient aux utilisateurs Windows avec beaucoup de RAM qui veulent dépasser les limites de la mémoire GPU. En revanche, le build n’est pas signé, la prise en charge des modèles est partielle, aucun build macOS n’est listé, les commandes d’agent comportent des risques, et les affirmations de vitesse sont celles de l’éditeur, non testées.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site de tierlm](https://tierlm.com/) — description du produit et téléchargements, lus le 25 décembre 2026.',
            '[tierlm sur GitHub](https://github.com/EHTi-Chad/tierlm) — README, LICENSE et [Releases](https://github.com/EHTi-Chad/tierlm/releases).',
            '[Guide de démarrage de tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — prérequis, téléchargements et commandes d’agent.',
            '[FAQ de tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — notes sur SmartScreen et le partage réseau.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'À lire aussi',
          items: [
            '[Ollama](/fr/power-local-llm/ollama-review) — exécuteur de modèles local établi et serveur d’API.',
            '[LM Studio](/fr/power-local-llm/lm-studio-review) — exécuteur de modèles de bureau avec discussion intégrée.',
            '[KoboldCpp](/fr/power-local-llm/koboldcpp-review) — moteur en fichier unique avec sa propre interface web.',
            '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
      theme: 'Easiest Desktop Apps',
      title: 'tierlmは署名なしの初期段階のWindows向けエンジンで、大型モデルには32 GBのRAMが必要',
      seoTitle: 'tierlm導入前に確認すること：署名なしの初期段階',
      intro: '[tierlm](https://tierlm.com/)は、WindowsでGGUFモデルを動かすMITライセンスのローカルLLMエンジン（Linuxはソースからビルド）で、チャット用のブラウザページとOpenAI互換APIを備えます。バージョン0.9.12は2026年12月18日にリリースされました。このレビューは、2026年12月25日に読んだ開発元のサイト、GitHubリポジトリ、ドキュメントに基づきます。PromptQuorumはアプリをインストールもテストもしていません。',
      metaDescription: 'tierlmは独自エンジンでGGUFモデルをWindowsで実行し、コード署名がなく大型モデルには32 GBのRAMを勧めます。事実、制限、プライバシーを整理。',
      twitterDescription: 'tierlmは独自エンジンでGGUFモデルをWindowsで実行し、コード署名がなく大型モデルには32 GBのRAMを勧めます。事実、制限、プライバシーを整理。',
      audience: 'tierlmに何が必要か、初期段階であることと署名がないことの意味、エージェントのコマンドがどう制限されるか、未確認の主張は何かを知りたい、高性能なPCを持つWindowsユーザー。',
      readTime: '6分で読める',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'tierlm レビュー',
      targetKeywords: [
        'tierlm レビュー',
        'tierlm ローカルLLM',
        'tierlm windows',
        'tierlm ggufエンジン',
        'tierlm ollama 比較',
        'tierlm koboldcpp 比較',
        'tierlm 32gb ram',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm（バージョン0.9.12）は、READMEによるとモデルの層とエキスパートをGPUメモリ、RAM、SSDに配置して、GPUより大きなモデルを動かすMITライセンスのWindows向けローカルLLMエンジンです。** **開発元は初期段階のプロジェクトとしており、ビルドにはコード署名がありません。**',
      quickAnswerTop: {
        ja: {
          question: 'tierlmを動かすには何が必要ですか？',
          answer: 'スタートガイドによると、64ビットのIntelまたはAMDプロセッサー上のWindows 10または11（64ビット）、GPUより大きなモデルには最低32 GBのRAM（64 GB以上を推奨）、モデル用のディスク容量、そして任意でNVIDIA、AMD、IntelのGPUです。',
          bullets: [
            'ダウンロード：ガイドによると、Windows用zip（NVIDIA RTX向けCUDA）、ROCm用zip（ベータ、AMD向け）、小さなVulkanのみのzip。',
            'Linux：ソースからビルド。ドキュメントにmacOS向けビルドの記載はありません。',
            'モデル：Llama、Mistral、Qwen、Gemma、gpt-ossなど対応ファミリーのGGUFファイル。Hugging Faceのすべてにはまだ対応していません。',
            'インターフェース：自分のPC上のブラウザページとOpenAI互換API。',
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
          label: 'tierlmを入れる前に',
          anchor: 'before-you-install',
        },
        {
          label: 'tierlmとは？',
          anchor: 'what-is-tierlm',
        },
        {
          label: '入手方法',
          anchor: 'get-it',
        },
        {
          label: '主な機能',
          anchor: 'key-features',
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
              text: 'READMEによると、tierlmはC++でゼロから書かれたエンジンで、GGUFモデルを読み込んでGPU、RAM、SSDに分け、チャットページとOpenAI互換APIを提供します。',
            },
            {
              type: 'plain-terms',
              text: 'Windowsで展開し、GGUFモデルを指定して、ブラウザでチャットします。PC上の他のアプリもそのAPIを使えます。',
            },
          ],
          items: [
            '保守状況：リポジトリには2026年12月18日付のv0.9.12リリースがあるため、更新停止の警告は付きません。',
            'ライセンス：MIT。READMEによるとllama.cppのフォークではなく、ggmlの数学カーネルを一覧化された変更付きで使っています。',
            '状態：スタートガイドは初期段階のプロジェクトとしており、FAQによるとコード署名がないためWindows SmartScreenが警告します。',
            'ハードウェア：ガイドはGPUより大きなモデルには32 GB以上のRAMを勧めています。',
            '根拠：2026年12月25日に読んだ開発元のサイト、リポジトリ、ドキュメント。実機テストは行っていません。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorumはtierlmをインストール・実行・計測していません。開発元の速度表は、名前の挙がったPCでの開発元自身の測定で、ここでは再掲しません。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'tierlmを入れる前に',
          content: [
            '**tierlmは署名のない初期段階のWindows向けエンジンで、大型モデルを動かす売りはRAMとSSDが十分にあることを前提にしています。**',
          ],
          items: [
            'コード署名なし：[FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md)によると、Windows SmartScreenやスマートアプリコントロールが警告したりブロックしたりすることがあり、リリースページにはzipを検証するチェックサムファイルがあります。',
            '初期段階：[スタートガイド](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md)によると、tierlmは一般的なモデルファミリーを動かしますが、Hugging Faceのすべてにはまだ対応していません。大きなファイルを入れる前に対応モデルの一覧を確認してください。',
            'RAMとディスク：ガイドはGPUより大きなモデルには最低32 GBのRAMを勧め、1〜60 GBのモデルに言及しています。非常に大きなモデルの一部はSSDからより遅く読み込まれることがあります。',
            'エージェントのコマンド：ガイドは、モデルがコマンドを実行できるワークスペースモードを説明しており、Windowsではサンドボックスで制限されますが、コマンドが他の場所のファイルを読んだりネットワークを使ったりできることは残ると注記しています。PromptQuorumはサンドボックスをテストしていません。',
            'ネットワーク共有：「Allow other devices」はAPIをネットワークに公開します。ガイドはAPIキーを設定し、ルーターでポートを転送しないよう勧めています。',
            '代替ツール：定評あるローカル実行ツールなら[Ollama](/ja/power-local-llm/ollama-review)、[LM Studio](/ja/power-local-llm/lm-studio-review)、[KoboldCpp](/ja/power-local-llm/koboldcpp-review)。',
          ],
          note: '2026年12月25日にtierlm.comとgithub.com/EHTi-Chad/tierlmで読みました。PromptQuorumはtierlmをインストールもテストもしていません。',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'tierlmとは？',
          content: [
            '**tierlmはC++で書かれたローカルLLMエンジンで、開発元はメモリ配置を核とする性能重視のエンジンと説明しています。** READMEによると、Llama、Mistral、Qwen、Gemma、gpt-ossなど多くのモデルファミリーをCPU、Vulkan対応GPU、NVIDIA CUDAで実行し、ウェブページでモデルを選んでチャットでき、OpenAI互換APIが他のアプリに提供されます。',
            'コードは[EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm)にMITライセンスで公開されており、著作権表示にはChad Jameson（EHTi）の名前があります。情報源には会社の住所も国も記載がありません。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**開発元によると、tierlmはGitHub ReleasesでWindows用zipとして配布され、Linuxはソースからビルドします。**',
          ],
          columns: [
            '項目',
            '内容',
          ],
          rows: [
            {
              '項目': '公式サイト',
              '内容': '[tierlm.com](https://tierlm.com/) — 公式サイト',
            },
            {
              '項目': 'Windows',
              '内容': '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — ガイドによるとCUDA、ROCm（ベータ）、Vulkanのみのzip',
            },
            {
              '項目': 'Linux',
              '内容': '[ビルドガイド](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — ソースからビルド',
            },
            {
              '項目': 'ソースコード',
              '内容': '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              '項目': '価格',
              '内容': '無料でMITライセンス。読んだ情報源には有料プランが見つかりませんでした',
            },
          ],
          note: '確認したバージョン：0.9.12。リポジトリのタグによると2026年12月18日にリリースされ、確認時点で最新のアップストリーム更新です。',
        },
        features: {
          id: 'key-features',
          title: '主な機能',
          content: [
            '以下はすべてREADMEまたはドキュメントに基づく内容で、テストはしていません。',
          ],
          items: [
            '**メモリ階層。** READMEによると、tierlmは何をVRAM、RAM、SSDに置くかを決めるため、GPUより大きなモデルでも動かせます。',
            '**GPUエンジン。** ガイドによると、NVIDIA向けCUDA、Intel・AMD・NVIDIA向けVulkan、AMDカード向けのROCmベータビルド。',
            '**チャットページとAPI。** モデルを選んでチャットするブラウザページと、他のアプリ向けのOpenAI互換API。',
            '**モデルのダウンロード。** ガイドによると、セットアップ画面がHugging Faceを検索し、チェックサムでファイルを確認して、選んだものをダウンロードします。',
            '**エージェントツール。** ガイドによると、モデルがファイルを編集しコマンドを実行できる任意のワークスペースがあり、承認カードとWindowsのサンドボックスが付きます。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            '**高性能なPCと大量のRAMを持つWindowsユーザー**で、GPUより大きなモデルを動かしたい人。',
            '**いじるのが好きな人**で、署名のない初期段階のプロジェクトやドキュメントを読むことに抵抗がない人。',
            '**開発者**で、READMEによると自分のPCにOpenAI互換のエンドポイントがほしい人。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            '**速度に関する主張。** READMEは開発元のPCでのトークン毎秒の表を載せていますが、PromptQuorumはどれも再現していません。',
            '**モデル対応。** お使いのハードウェアでどのモデルが正しく読み込めるかはテストしていません。',
            '**エージェントのコマンドとサンドボックス。** ワークスペースとコマンドの機能は実行しておらず、安全対策は未確認です。',
            '**プライバシーとアップデート。** 読んだ情報源にはプライバシーポリシーが見つからず、ネットワークの挙動も監査していません。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '競合と代替ツール',
          columns: [
            'アプリ',
            '対応環境',
            '価格 / ライセンス',
            '主な違い',
          ],
          rows: [
            {
              'アプリ': '[Ollama](/ja/power-local-llm/ollama-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料 / MIT',
              '主な違い': 'モデルライブラリを持つ定評あるローカルモデル実行ツール兼APIサーバー',
            },
            {
              'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料 / プロプライエタリ',
              '主な違い': 'チャットを内蔵したクローズドソースのデスクトップ用モデル実行アプリ',
            },
            {
              'アプリ': '[KoboldCpp](/ja/power-local-llm/koboldcpp-review)',
              '対応環境': 'Windows、Linux、macOS',
              '価格 / ライセンス': '無料 / AGPL 3.0',
              '主な違い': '独自のウェブインターフェースを持つ、llama.cppベースの単一ファイルエンジン',
            },
          ],
          note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'tierlmは無料ですか？',
              a: 'READMEはMITライセンスを示しており、読んだ情報源には有料プランが見つかりませんでした。変更がないか開発元のページで確認してください。',
            },
            {
              q: 'tierlmはMacで動きますか？',
              a: 'ドキュメントにはWindows用ダウンロードとLinuxのソースビルドが載っており、macOS向けビルドは読んだ情報源には見つかりませんでした。',
            },
            {
              q: 'tierlmはllama.cppベースですか？',
              a: 'READMEによるとllama.cppのフォークではなく、ggmlの数学カーネルを一覧化された少数の変更付きで使っています。PromptQuorumはコードを監査していません。',
            },
            {
              q: 'なぜWindowsはtierlmについて警告するのですか？',
              a: 'FAQによると、ビルドにはまだコード署名がないためSmartScreenが認識できません。zipを検証するチェックサムファイルがあります。',
            },
            {
              q: 'tierlmの最新バージョンは？',
              a: 'リポジトリには2026年12月18日付のv0.9.12リリースがあります。2026年12月25日に確認しました。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'tierlmは、モデルをGPU、RAM、SSDに配置し、チャットページとOpenAI互換APIを提供する、MITライセンスで初期段階のWindows向けローカルLLMエンジン（Linuxはソースから）です。最新リリースは2026年12月18日です。GPUメモリの限界を超えたい、RAMの多いWindowsユーザーに向いています。一方で、ビルドにコード署名がなく、モデル対応は部分的で、macOS向けビルドの記載はなく、エージェントのコマンドにはリスクがあり、速度に関する主張は開発元のもので未検証です。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[tierlmのサイト](https://tierlm.com/) — 製品説明とダウンロード（2026年12月25日に確認）。',
            '[GitHubのtierlm](https://github.com/EHTi-Chad/tierlm) — README、LICENSE、[Releases](https://github.com/EHTi-Chad/tierlm/releases)。',
            '[tierlmのスタートガイド](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — 要件、ダウンロード、エージェントのコマンド。',
            '[tierlmのFAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — SmartScreenとネットワーク共有に関する注記。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Ollama](/ja/power-local-llm/ollama-review) — 定評あるローカルモデル実行ツール兼APIサーバー。',
            '[LM Studio](/ja/power-local-llm/lm-studio-review) — チャットを内蔵したデスクトップ用モデル実行アプリ。',
            '[KoboldCpp](/ja/power-local-llm/koboldcpp-review) — 独自のウェブインターフェースを持つ単一ファイルエンジン。',
            '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
      theme: 'Easiest Desktop Apps',
      title: 'O tierlm é um motor de Windows sem assinatura e em fase inicial que pede 32 GB de RAM para modelos grandes',
      seoTitle: 'Antes de instalar o tierlm: sem assinatura e fase inicial',
      intro: 'O [tierlm](https://tierlm.com/) é um motor de LLM local com licença MIT que executa modelos GGUF no Windows (e no Linux a partir do código-fonte), com uma página de navegador para conversar e uma API compatível com a OpenAI. A versão 0.9.12 foi lançada em 18 de dezembro de 2026. Esta análise se baseia no site, no repositório do GitHub e na documentação do desenvolvedor, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.',
      metaDescription: 'O tierlm executa modelos GGUF no Windows com motor próprio, não tem assinatura de código e pede 32 GB de RAM para modelos grandes. Fatos e limites.',
      twitterDescription: 'O tierlm executa modelos GGUF no Windows com motor próprio, não tem assinatura de código e pede 32 GB de RAM para modelos grandes. Fatos e limites.',
      audience: 'Usuários de Windows com um PC potente que querem saber o que o tierlm exige, o que significam a fase inicial e a falta de assinatura, como os comandos do agente são limitados e quais afirmações seguem sem confirmação.',
      readTime: '6 min de leitura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'análise do tierlm',
      targetKeywords: [
        'análise tierlm',
        'tierlm llm local',
        'tierlm windows',
        'tierlm motor gguf',
        'tierlm vs ollama',
        'tierlm vs koboldcpp',
        'tierlm 32 gb ram',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**O tierlm (versão 0.9.12) é um motor de LLM local com licença MIT para Windows que, segundo o README, distribui as camadas e os especialistas de um modelo entre a memória da GPU, a RAM e um SSD para rodar modelos maiores que a sua GPU.** **O desenvolvedor o descreve como um projeto em fase inicial, e o build não tem assinatura de código.**',
      quickAnswerTop: {
        pt: {
          question: 'O que preciso para usar o tierlm?',
          answer: 'Segundo o guia de início: Windows 10 ou 11 (64 bits) em um processador Intel ou AMD de 64 bits, pelo menos 32 GB de RAM para modelos maiores que a sua GPU (64 GB ou mais recomendados), espaço em disco para os modelos e, opcionalmente, uma GPU NVIDIA, AMD ou Intel.',
          bullets: [
            'Download: segundo o guia, um zip do Windows (CUDA para NVIDIA RTX), um zip ROCm (beta, para AMD) ou um zip pequeno só com Vulkan.',
            'Linux: compilar a partir do código-fonte; a documentação não lista build para macOS.',
            'Modelos: arquivos GGUF de famílias compatíveis como Llama, Mistral, Qwen, Gemma e gpt-oss, ainda não tudo do Hugging Face.',
            'Interface: uma página de navegador no seu próprio PC e uma API compatível com a OpenAI.',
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
          label: 'Antes de instalar o tierlm',
          anchor: 'before-you-install',
        },
        {
          label: 'O que é o tierlm?',
          anchor: 'what-is-tierlm',
        },
        {
          label: 'Como obter',
          anchor: 'get-it',
        },
        {
          label: 'Principais recursos',
          anchor: 'key-features',
        },
        {
          label: 'Para quem é',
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
              text: 'Segundo o README, o tierlm é um motor escrito do zero em C++ que carrega modelos GGUF, os distribui entre GPU, RAM e SSD e oferece uma página de chat e uma API compatível com a OpenAI.',
            },
            {
              type: 'plain-terms',
              text: 'Você o descompacta no Windows, aponta para um modelo GGUF e conversa no navegador; outros apps do PC podem usar a API.',
            },
          ],
          items: [
            'Manutenção: o repositório tem uma versão v0.9.12 datada de 18 de dezembro de 2026; nenhum aviso de projeto abandonado se aplica.',
            'Licença: MIT; segundo o README, não é um fork do llama.cpp e usa os núcleos matemáticos do ggml com mudanças listadas.',
            'Status: o guia de início o chama de projeto em fase inicial; segundo o FAQ ele não tem assinatura de código, então o Windows SmartScreen avisa.',
            'Hardware: o guia aconselha 32 GB de RAM ou mais para modelos maiores que a GPU.',
            'Base: site, repositório e documentação do desenvolvedor, lidos em 25 de dezembro de 2026, sem teste prático.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'A PromptQuorum não instalou, executou nem mediu o tierlm. As tabelas de velocidade do desenvolvedor são medições próprias em PCs nomeados e não são reproduzidas aqui.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar o tierlm',
          content: [
            '**O tierlm é um motor de Windows sem assinatura de código e em fase inicial, e a proposta para modelos grandes pressupõe muita RAM e um SSD.**',
          ],
          items: [
            'Sem assinatura: segundo o [FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md), o Windows SmartScreen e o Smart App Control podem avisar ou bloquear; há um arquivo de soma de verificação na página de versões para conferir o zip.',
            'Fase inicial: segundo o [guia de início](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md), o tierlm executa as famílias de modelos comuns, mas ainda não tudo do Hugging Face; confira a lista de modelos compatíveis antes de baixar um arquivo grande.',
            'RAM e disco: o guia aconselha pelo menos 32 GB de RAM para modelos maiores que a sua GPU e cita modelos de 1 a 60 GB; partes de modelos muito grandes podem ser lidas mais devagar do SSD.',
            'Comandos do agente: o guia descreve um modo de espaço de trabalho em que o modelo pode executar comandos, limitado por um sandbox no Windows; ele observa que um comando ainda pode ler arquivos em outros lugares e usar a rede. A PromptQuorum não testou o sandbox.',
            'Compartilhamento em rede: “Allow other devices” expõe a API à sua rede; o guia aconselha definir uma chave de API e não redirecionar a porta no roteador.',
            'Alternativas: [Ollama](/pt/power-local-llm/ollama-review), [LM Studio](/pt/power-local-llm/lm-studio-review) ou [KoboldCpp](/pt/power-local-llm/koboldcpp-review) para executores locais consolidados.',
          ],
          note: 'Lido em 25 de dezembro de 2026 em tierlm.com e github.com/EHTi-Chad/tierlm. A PromptQuorum não instalou nem testou o tierlm.',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'O que é o tierlm?',
          content: [
            '**O tierlm é um motor de LLM local escrito em C++ que o desenvolvedor descreve como voltado ao desempenho, com a colocação da memória como ideia central.** Segundo o README, ele executa muitas famílias de modelos (Llama, Mistral, Qwen, Gemma, gpt-oss e outras) na CPU, em GPUs com Vulkan ou com NVIDIA CUDA; uma página web permite escolher um modelo e conversar, e uma API compatível com a OpenAI atende outros apps.',
            'O código está em [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) sob a licença MIT, e a linha de copyright cita Chad Jameson (EHTi). As fontes não informam endereço de empresa nem país.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**Segundo o desenvolvedor, o tierlm é distribuído como zips do Windows no GitHub Releases, e o Linux é compilado a partir do código-fonte.**',
          ],
          columns: [
            'Opção',
            'Detalhes',
          ],
          rows: [
            {
              'Opção': 'Site',
              Detalhes: '[tierlm.com](https://tierlm.com/) — site oficial',
            },
            {
              'Opção': 'Windows',
              Detalhes: '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — zips CUDA, ROCm (beta) e só Vulkan segundo o guia',
            },
            {
              'Opção': 'Linux',
              Detalhes: '[Guia de compilação](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — compilar a partir do código-fonte',
            },
            {
              'Opção': 'Código-fonte',
              Detalhes: '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              'Opção': 'Preço',
              Detalhes: 'Grátis e com licença MIT; nenhum plano pago foi encontrado nas fontes lidas',
            },
          ],
          note: 'Versão analisada: 0.9.12, lançada em 18 de dezembro de 2026 segundo a tag do repositório, a atualização upstream mais recente no momento da verificação.',
        },
        features: {
          id: 'key-features',
          title: 'Principais recursos',
          content: [
            'Cada item vem do README ou da documentação; nenhum foi testado.',
          ],
          items: [
            '**Níveis de memória.** Segundo o README, o tierlm decide o que fica na VRAM, na RAM ou em um SSD, de modo que um modelo maior que a GPU ainda possa rodar.',
            '**Motores de GPU.** CUDA para NVIDIA, Vulkan para Intel, AMD e NVIDIA, e um build ROCm em beta para placas AMD, segundo o guia.',
            '**Página de chat e API.** Uma página de navegador para escolher um modelo e conversar, além de uma API compatível com a OpenAI para outros apps.',
            '**Download de modelos.** A tela de configuração busca no Hugging Face, confere os arquivos com suas somas de verificação e baixa o escolhido, segundo o guia.',
            '**Ferramentas de agente.** Um espaço de trabalho opcional em que o modelo pode editar arquivos e executar comandos, com cartões de aprovação e um sandbox no Windows, segundo o guia.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            '**Usuários de Windows com um PC potente e muita RAM** que querem rodar modelos maiores que a sua GPU.',
            '**Entusiastas** à vontade com um projeto sem assinatura e em fase inicial e que leem a documentação.',
            '**Desenvolvedores** que querem um endpoint compatível com a OpenAI no próprio PC, segundo o README.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            '**Afirmações de velocidade.** O README publica tabelas de tokens por segundo dos PCs do desenvolvedor; a PromptQuorum não reproduziu nenhuma.',
            '**Compatibilidade de modelos.** Não foi testado quais modelos carregam corretamente no seu hardware.',
            '**Comandos do agente e sandbox.** O espaço de trabalho e os comandos não foram executados; suas salvaguardas não foram testadas.',
            '**Privacidade e atualizações.** Nenhuma política de privacidade foi encontrada nas fontes lidas e o comportamento de rede não foi auditado.',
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
            'Principal diferença',
          ],
          rows: [
            {
              App: '[Ollama](/pt/power-local-llm/ollama-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Grátis / MIT',
              'Principal diferença': 'Executor de modelos local consolidado e servidor de API com biblioteca de modelos',
            },
            {
              App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Grátis / proprietária',
              'Principal diferença': 'Executor de modelos de desktop de código fechado com chat integrado',
            },
            {
              App: '[KoboldCpp](/pt/power-local-llm/koboldcpp-review)',
              Plataformas: 'Windows, Linux, macOS',
              'Preço / licença': 'Grátis / AGPL 3.0',
              'Principal diferença': 'Motor de arquivo único baseado no llama.cpp com interface web própria',
            },
          ],
          note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O tierlm é grátis?',
              a: 'O README indica a licença MIT e nenhum plano pago foi encontrado nas fontes lidas. Confira as páginas do desenvolvedor para mudanças.',
            },
            {
              q: 'O tierlm roda no Mac?',
              a: 'A documentação lista downloads do Windows e uma compilação do Linux a partir do código-fonte; não foi encontrado build para macOS nas fontes lidas.',
            },
            {
              q: 'O tierlm é baseado no llama.cpp?',
              a: 'Segundo o README, não é um fork do llama.cpp e usa os núcleos matemáticos do ggml com algumas mudanças listadas. A PromptQuorum não auditou o código.',
            },
            {
              q: 'Por que o Windows avisa sobre o tierlm?',
              a: 'Segundo o FAQ, o build ainda não tem assinatura de código, então o SmartScreen não o reconhece; um arquivo de soma de verificação permite conferir o zip.',
            },
            {
              q: 'Qual é a versão mais recente do tierlm?',
              a: 'O repositório traz uma versão v0.9.12 datada de 18 de dezembro de 2026. Verificado em 25 de dezembro de 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O tierlm é um motor de LLM local com licença MIT, em fase inicial, para Windows (Linux a partir do código-fonte) que distribui modelos entre GPU, RAM e SSD e oferece uma página de chat e uma API compatível com a OpenAI. A última versão saiu em 18 de dezembro de 2026. Serve a usuários de Windows com muita RAM que querem ir além dos limites da memória da GPU. Em contrapartida, o build não tem assinatura de código, o suporte a modelos é parcial, nenhum build para macOS é listado, os comandos do agente envolvem riscos e as afirmações de velocidade são do desenvolvedor e não foram testadas.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do tierlm](https://tierlm.com/) — descrição do produto e downloads, lidos em 25 de dezembro de 2026.',
            '[tierlm no GitHub](https://github.com/EHTi-Chad/tierlm) — README, LICENSE e [Releases](https://github.com/EHTi-Chad/tierlm/releases).',
            '[Guia de início do tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — requisitos, downloads e comandos do agente.',
            '[FAQ do tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — notas sobre SmartScreen e compartilhamento em rede.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[Ollama](/pt/power-local-llm/ollama-review) — executor de modelos local consolidado e servidor de API.',
            '[LM Studio](/pt/power-local-llm/lm-studio-review) — executor de modelos de desktop com chat integrado.',
            '[KoboldCpp](/pt/power-local-llm/koboldcpp-review) — motor de arquivo único com interface web própria.',
            '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
      theme: 'Easiest Desktop Apps',
      title: 'tierlm محرك Windows غير موقّع وفي مرحلة مبكرة ويطلب 32 GB من الذاكرة للنماذج الكبيرة',
      seoTitle: 'قبل تثبيت tierlm: غير موقّع وفي مرحلة مبكرة ويحتاج ذاكرة',
      intro: '[tierlm](https://tierlm.com/) محرك نماذج لغوية محلي بترخيص MIT يشغّل نماذج GGUF على Windows (وعلى Linux من الشيفرة المصدرية)، مع صفحة متصفح للمحادثة وواجهة API متوافقة مع OpenAI. صدر الإصدار 0.9.12 في 18 ديسمبر 2026. تعتمد هذه المراجعة على موقع المطوّر ومستودع GitHub والوثائق، التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
      metaDescription: 'يشغّل tierlm نماذج GGUF على Windows بمحرك خاص، وهو غير موقّع بتوقيع الشيفرة ويوصى بـ32 GB من الذاكرة للنماذج الكبيرة. الحقائق والقيود والخصوصية.',
      twitterDescription: 'يشغّل tierlm نماذج GGUF على Windows بمحرك خاص، وهو غير موقّع بتوقيع الشيفرة ويوصى بـ32 GB من الذاكرة للنماذج الكبيرة. الحقائق والقيود والخصوصية.',
      audience: 'مستخدمو Windows ذوو الأجهزة القوية الذين يريدون معرفة ما يتطلبه tierlm وما تعنيه مرحلته المبكرة وعدم توقيعه وكيف تُقيَّد أوامر الوكيل وأي الادعاءات لم يتأكد.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة tierlm',
      targetKeywords: [
        'مراجعة tierlm',
        'tierlm نموذج لغوي محلي',
        'tierlm windows',
        'tierlm محرك gguf',
        'tierlm مقابل ollama',
        'tierlm مقابل koboldcpp',
        'tierlm ذاكرة 32 gb',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm (الإصدار 0.9.12) محرك نماذج لغوية محلي بترخيص MIT لنظام Windows يوزّع، بحسب README، طبقات النموذج وخبراءه بين ذاكرة بطاقة الرسوم والذاكرة العشوائية ومحرك SSD ليشغّل نماذج أكبر من بطاقتك.** **ويصفه المطوّر بأنه مشروع في مرحلة مبكرة، والبناء غير موقّع بتوقيع الشيفرة.**',
      quickAnswerTop: {
        ar: {
          question: 'ماذا أحتاج لتشغيل tierlm؟',
          answer: 'بحسب دليل البدء: Windows 10 أو 11 (64 بت) على معالج Intel أو AMD بـ64 بت، و32 GB على الأقل من الذاكرة العشوائية للنماذج الأكبر من بطاقة الرسوم (يوصى بـ64 GB أو أكثر)، ومساحة قرص للنماذج، وبطاقة رسوم NVIDIA أو AMD أو Intel اختياريًا.',
          bullets: [
            'التنزيل: بحسب الدليل، ملف zip لـ Windows (CUDA لبطاقات NVIDIA RTX) أو zip لـ ROCm (تجريبي، لـ AMD) أو zip صغير لـ Vulkan فقط.',
            'Linux: البناء من الشيفرة المصدرية؛ ولا يُذكر بناء لـ macOS في الوثائق.',
            'النماذج: ملفات GGUF لعائلات مدعومة مثل Llama وMistral وQwen وGemma وgpt-oss، وليس كل ما في Hugging Face بعد.',
            'الواجهة: صفحة متصفح على حاسوبك الخاص مع واجهة API متوافقة مع OpenAI.',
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
          label: 'قبل تثبيت tierlm',
          anchor: 'before-you-install',
        },
        {
          label: 'ما هو tierlm؟',
          anchor: 'what-is-tierlm',
        },
        {
          label: 'طريقة الحصول عليه',
          anchor: 'get-it',
        },
        {
          label: 'الميزات الرئيسية',
          anchor: 'key-features',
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
              text: 'بحسب README، tierlm محرك مكتوب من الصفر بلغة C++ يحمّل نماذج GGUF ويوزّعها بين بطاقة الرسوم والذاكرة العشوائية ومحرك SSD، ويقدّم صفحة محادثة وواجهة API متوافقة مع OpenAI.',
            },
            {
              type: 'plain-terms',
              text: 'تفك ضغطه على Windows وتشير إلى نموذج GGUF وتتحدث في المتصفح؛ ويمكن للتطبيقات الأخرى على الحاسوب استخدام واجهته.',
            },
          ],
          items: [
            'الصيانة: لدى المستودع إصدار v0.9.12 مؤرّخ في 18 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: MIT؛ وبحسب README ليس تفرّعًا من llama.cpp ويستخدم نوى ggml الحسابية مع تغييرات مدرجة.',
            'الحالة: يسمّيه دليل البدء مشروعًا في مرحلة مبكرة؛ وبحسب الأسئلة الشائعة فهو غير موقّع، لذا يحذّر Windows SmartScreen.',
            'العتاد: يوصي الدليل بـ32 GB من الذاكرة أو أكثر للنماذج الأكبر من بطاقة الرسوم.',
            'الأساس: موقع المطوّر والمستودع والوثائق، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'لم تثبّت PromptQuorum تطبيق tierlm ولم تشغّله ولم تقِسه. جداول السرعة لدى المطوّر قياساته الخاصة على أجهزة مسمّاة ولا تُنقل هنا.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'قبل تثبيت tierlm',
          content: [
            '**tierlm محرك Windows غير موقّع وفي مرحلة مبكرة، وطرحه للنماذج الكبيرة يفترض ذاكرة وفيرة ومحرك SSD.**',
          ],
          items: [
            'غير موقّع: بحسب [الأسئلة الشائعة](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) قد يحذّر Windows SmartScreen وSmart App Control أو يحجبانه، ويوجد ملف مجموع اختباري في صفحة الإصدارات للتحقق من ملف zip.',
            'مرحلة مبكرة: بحسب [دليل البدء](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) يشغّل tierlm عائلات النماذج الشائعة لكن ليس كل ما في Hugging Face بعد؛ راجع قائمة النماذج المدعومة قبل تنزيل ملف كبير.',
            'الذاكرة والقرص: يوصي الدليل بـ32 GB على الأقل من الذاكرة العشوائية للنماذج الأكبر من بطاقة الرسوم ويذكر نماذج من 1 إلى 60 GB؛ وقد تُقرأ أجزاء من النماذج الكبيرة جدًا من SSD ببطء أكبر.',
            'أوامر الوكيل: يصف الدليل وضع مساحة عمل يمكن للنموذج فيه تنفيذ أوامر، مقيّدًا بصندوق رمل على Windows؛ ويشير إلى أن الأمر لا يزال قادرًا على قراءة ملفات في أماكن أخرى واستخدام الشبكة. ولم تختبر PromptQuorum صندوق الرمل.',
            'المشاركة على الشبكة: يفتح «Allow other devices» واجهة API لشبكتك؛ وينصح الدليل بتعيين مفتاح API وعدم تحويل المنفذ في الموجّه.',
            'البدائل: [Ollama](/ar/power-local-llm/ollama-review) أو [LM Studio](/ar/power-local-llm/lm-studio-review) أو [KoboldCpp](/ar/power-local-llm/koboldcpp-review) لمشغّلات محلية راسخة.',
          ],
          note: 'قُرئ في 25 ديسمبر 2026 من tierlm.com وgithub.com/EHTi-Chad/tierlm. لم تثبّت PromptQuorum تطبيق tierlm ولم تختبره.',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'ما هو tierlm؟',
          content: [
            '**tierlm محرك نماذج لغوية محلي مكتوب بلغة C++ يصفه المطوّر بأنه يضع الأداء أولًا، وفكرته المحورية توزيع الذاكرة.** بحسب README يشغّل عائلات نماذج كثيرة (Llama وMistral وQwen وGemma وgpt-oss وغيرها) على المعالج أو على بطاقات رسوم تدعم Vulkan أو على NVIDIA CUDA؛ وتتيح صفحة ويب اختيار نموذج والمحادثة، وتخدم واجهة API متوافقة مع OpenAI تطبيقات أخرى.',
            'الشيفرة في [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) بترخيص MIT، ويذكر سطر حقوق النشر Chad Jameson (EHTi). ولا تذكر المصادر عنوان شركة ولا دولة.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'طريقة الحصول عليه',
          content: [
            '**بحسب المطوّر، يوزَّع tierlm كملفات zip لنظام Windows على GitHub Releases، ويُبنى Linux من الشيفرة المصدرية.**',
          ],
          columns: [
            'الخيار',
            'التفاصيل',
          ],
          rows: [
            {
              'الخيار': 'الموقع',
              'التفاصيل': '[tierlm.com](https://tierlm.com/) — الموقع الرسمي',
            },
            {
              'الخيار': 'Windows',
              'التفاصيل': '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — ملفات zip لـ CUDA وROCm (تجريبي) وVulkan فقط بحسب الدليل',
            },
            {
              'الخيار': 'Linux',
              'التفاصيل': '[دليل البناء](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — البناء من الشيفرة المصدرية',
            },
            {
              'الخيار': 'الشيفرة المصدرية',
              'التفاصيل': '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              'الخيار': 'السعر',
              'التفاصيل': 'مجاني وبترخيص MIT؛ ولم تُعثر على خطة مدفوعة في المصادر المقروءة',
            },
          ],
          note: 'الإصدار المراجَع: 0.9.12، صدر في 18 ديسمبر 2026 بحسب وسم المستودع، وهو أحدث تحديث أصلي وقت التحقق.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات الرئيسية',
          content: [
            'كل بند أدناه مأخوذ من README أو الوثائق؛ ولم يُختبر أي منها.',
          ],
          items: [
            '**طبقات الذاكرة.** بحسب README يقرر tierlm ما يوضع في ذاكرة بطاقة الرسوم أو الذاكرة العشوائية أو SSD، فيمكن تشغيل نموذج أكبر من بطاقة الرسوم.',
            '**محركات GPU.** CUDA لـ NVIDIA وVulkan لـ Intel وAMD وNVIDIA وبناء ROCm تجريبي لبطاقات AMD، بحسب الدليل.',
            '**صفحة المحادثة وAPI.** صفحة متصفح لاختيار نموذج والمحادثة، إضافة إلى واجهة API متوافقة مع OpenAI لتطبيقات أخرى.',
            '**تنزيل النماذج.** تبحث شاشة الإعداد في Hugging Face وتتحقق من الملفات بمجاميعها الاختبارية وتنزّل ما تختاره، بحسب الدليل.',
            '**أدوات الوكيل.** مساحة عمل اختيارية يمكن للنموذج فيها تعديل الملفات وتنفيذ الأوامر، مع بطاقات موافقة وصندوق رمل على Windows، بحسب الدليل.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            '**مستخدمو Windows ذوو الأجهزة القوية والذاكرة الكبيرة** الذين يريدون تشغيل نماذج أكبر من بطاقة الرسوم.',
            '**الهواة** المرتاحون لمشروع غير موقّع في مرحلة مبكرة وقراءة وثائقه.',
            '**المطوّرون** الذين يريدون نقطة وصول متوافقة مع OpenAI على حاسوبهم، بحسب README.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            '**ادعاءات السرعة.** ينشر README جداول رموز في الثانية من أجهزة المطوّر؛ ولم تعِد PromptQuorum إنتاج أي منها.',
            '**دعم النماذج.** لم يُختبر أي النماذج تُحمَّل بشكل صحيح على عتادك.',
            '**أوامر الوكيل وصندوق الرمل.** لم تُشغَّل مساحة العمل ولا ميزات الأوامر، فضماناتها غير مختبرة.',
            '**الخصوصية والتحديثات.** لم تُعثر على سياسة خصوصية في المصادر المقروءة، ولم يُدقَّق سلوك الشبكة.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'المنافسون والبدائل',
          columns: [
            'التطبيق',
            'المنصات',
            'السعر / الترخيص',
            'الفرق الأساسي',
          ],
          rows: [
            {
              'التطبيق': '[Ollama](/ar/power-local-llm/ollama-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'مجاني / MIT',
              'الفرق الأساسي': 'مشغّل نماذج محلي راسخ وخادم API مع مكتبة نماذج',
            },
            {
              'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'مجاني / مملوك',
              'الفرق الأساسي': 'مشغّل نماذج لسطح المكتب مغلق المصدر مع محادثة مدمجة',
            },
            {
              'التطبيق': '[KoboldCpp](/ar/power-local-llm/koboldcpp-review)',
              'المنصات': 'Windows وLinux وmacOS',
              'السعر / الترخيص': 'مجاني / AGPL 3.0',
              'الفرق الأساسي': 'محرك بملف واحد مبني على llama.cpp بواجهة ويب خاصة',
            },
          ],
          note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل tierlm مجاني؟',
              a: 'يذكر README ترخيص MIT، ولم تُعثر على خطة مدفوعة في المصادر المقروءة. راجع صفحات المطوّر لأي تغيير.',
            },
            {
              q: 'هل يعمل tierlm على Mac؟',
              a: 'تدرج الوثائق تنزيلات Windows وبناء Linux من الشيفرة المصدرية؛ ولم يُعثر على بناء لـ macOS في المصادر المقروءة.',
            },
            {
              q: 'هل يعتمد tierlm على llama.cpp؟',
              a: 'بحسب README ليس تفرّعًا من llama.cpp ويستخدم نوى ggml الحسابية مع بعض التغييرات المدرجة. ولم تدقّق PromptQuorum الشيفرة.',
            },
            {
              q: 'لماذا يحذّر Windows من tierlm؟',
              a: 'بحسب الأسئلة الشائعة، البناء غير موقّع بعد، فلا يتعرف عليه SmartScreen؛ ويتيح ملف مجموع اختباري التحقق من ملف zip.',
            },
            {
              q: 'ما أحدث إصدار من tierlm؟',
              a: 'يحمل المستودع إصدار v0.9.12 مؤرّخًا في 18 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الحكم',
          content: 'tierlm محرك نماذج لغوية محلي بترخيص MIT وفي مرحلة مبكرة لنظام Windows (وLinux من الشيفرة المصدرية) يوزّع النماذج بين بطاقة الرسوم والذاكرة العشوائية ومحرك SSD ويقدّم صفحة محادثة وواجهة API متوافقة مع OpenAI. صدر آخر إصدار في 18 ديسمبر 2026. يناسب مستخدمي Windows ذوي الذاكرة الكبيرة الذين يريدون تجاوز حدود ذاكرة بطاقة الرسوم. في المقابل، البناء غير موقّع، ودعم النماذج جزئي، ولا يُذكر بناء لـ macOS، وأوامر الوكيل تنطوي على مخاطر، وادعاءات السرعة من المطوّر وغير مختبرة.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع tierlm](https://tierlm.com/) — وصف المنتج والتنزيلات، قُرئ في 25 ديسمبر 2026.',
            '[tierlm على GitHub](https://github.com/EHTi-Chad/tierlm) — README وLICENSE و[Releases](https://github.com/EHTi-Chad/tierlm/releases).',
            '[دليل بدء tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — المتطلبات والتنزيلات وأوامر الوكيل.',
            '[الأسئلة الشائعة لـ tierlm](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — ملاحظات عن SmartScreen والمشاركة على الشبكة.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[Ollama](/ar/power-local-llm/ollama-review) — مشغّل نماذج محلي راسخ وخادم API.',
            '[LM Studio](/ar/power-local-llm/lm-studio-review) — مشغّل نماذج لسطح المكتب مع محادثة مدمجة.',
            '[KoboldCpp](/ar/power-local-llm/koboldcpp-review) — محرك بملف واحد بواجهة ويب خاصة.',
            '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
      theme: 'Easiest Desktop Apps',
      title: 'tierlm 是未签名的早期 Windows 引擎，大模型需要 32 GB 内存',
      seoTitle: '安装 tierlm 前须知：未签名且处于早期阶段',
      intro: '[tierlm](https://tierlm.com/) 是采用 MIT 许可证的本地 LLM 引擎，可在 Windows（Linux 需从源码构建）上运行 GGUF 模型，带有聊天用的浏览器页面和兼容 OpenAI 的 API。0.9.12 版发布于 2026 年 12 月 18 日。本评测依据 2026 年 12 月 25 日读取的开发者网站、GitHub 仓库和文档；PromptQuorum 没有安装或测试该应用。',
      metaDescription: 'tierlm 用自有引擎在 Windows 上运行 GGUF 模型，没有代码签名，运行大模型建议 32 GB 内存。事实、限制、隐私说明与替代方案一览。',
      twitterDescription: 'tierlm 用自有引擎在 Windows 上运行 GGUF 模型，没有代码签名，运行大模型建议 32 GB 内存。事实、限制、隐私说明与替代方案一览。',
      audience: '拥有高性能电脑的 Windows 用户，想了解 tierlm 的要求、处于早期阶段和未签名意味着什么、智能体命令如何受限，以及哪些说法尚未证实。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'tierlm 评测',
      targetKeywords: [
        'tierlm 评测',
        'tierlm 本地 llm',
        'tierlm windows',
        'tierlm gguf 引擎',
        'tierlm vs ollama',
        'tierlm vs koboldcpp',
        'tierlm 32gb 内存',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm（0.9.12 版）是适用于 Windows 的 MIT 许可本地 LLM 引擎，据其 README，它把模型的层和专家分配到显存、内存和固态硬盘，使比显卡更大的模型也能运行。** **开发者称其处于早期阶段，且构建未做代码签名。**',
      quickAnswerTop: {
        zh: {
          question: '运行 tierlm 需要什么？',
          answer: '据入门指南：64 位 Intel 或 AMD 处理器上的 Windows 10 或 11（64 位）、运行比显卡更大的模型至少 32 GB 内存（建议 64 GB 或更多）、存放模型的磁盘空间，以及可选的 NVIDIA、AMD 或 Intel 显卡。',
          bullets: [
            '下载：据指南，有 Windows zip（NVIDIA RTX 用 CUDA）、ROCm zip（测试版，面向 AMD）或仅含 Vulkan 的小型 zip。',
            'Linux：从源码构建；文档中未列出 macOS 构建。',
            '模型：Llama、Mistral、Qwen、Gemma、gpt-oss 等受支持系列的 GGUF 文件，尚不支持 Hugging Face 上的全部模型。',
            '界面：自己电脑上的浏览器页面和兼容 OpenAI 的 API。',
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
          label: '安装 tierlm 之前',
          anchor: 'before-you-install',
        },
        {
          label: 'tierlm 是什么？',
          anchor: 'what-is-tierlm',
        },
        {
          label: '获取方式',
          anchor: 'get-it',
        },
        {
          label: '主要功能',
          anchor: 'key-features',
        },
        {
          label: '适合谁',
          anchor: 'who-should-use',
        },
        {
          label: '我们未能核实的内容',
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
              text: '据 README，tierlm 是用 C++ 从零编写的引擎，加载 GGUF 模型并将其分配到显卡、内存和固态硬盘，提供聊天页面和兼容 OpenAI 的 API。',
            },
            {
              type: 'plain-terms',
              text: '你在 Windows 上解压它，指向一个 GGUF 模型，在浏览器中聊天；电脑上的其他应用也可以使用它的 API。',
            },
          ],
          items: [
            '维护状况：仓库有标注 2026 年 12 月 18 日的 v0.9.12 发布，因此不适用停更警告。',
            '许可证：MIT；据 README，它不是 llama.cpp 的分支，使用 ggml 的数学内核并列出了改动。',
            '状态：入门指南称它是早期阶段项目；据 FAQ 它没有代码签名，因此 Windows SmartScreen 会发出警告。',
            '硬件：指南建议运行比显卡更大的模型时使用 32 GB 或更多内存。',
            '依据：2026 年 12 月 25 日读取的开发者网站、仓库和文档，未做实机测试。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum 没有安装、运行或测量 tierlm。开发者的速度表是其在指定电脑上的自测数据，此处不予转载。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: '安装 tierlm 之前',
          content: [
            '**tierlm 是未签名、处于早期阶段的 Windows 引擎，其运行大模型的卖点以充足的内存和固态硬盘为前提。**',
          ],
          items: [
            '未签名：据 [FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md)，Windows SmartScreen 和智能应用控制可能发出警告或拦截；发布页提供校验和文件用于验证 zip。',
            '早期阶段：据[入门指南](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md)，tierlm 能运行常见模型系列，但尚不支持 Hugging Face 上的全部模型；下载大文件前请先查看支持的模型列表。',
            '内存和磁盘：指南建议运行比显卡更大的模型至少需要 32 GB 内存，并提到每个模型 1 至 60 GB；超大模型的部分内容可从固态硬盘读取，速度较慢。',
            '智能体命令：指南介绍了模型可执行命令的工作区模式，在 Windows 上由沙盒限制；它指出命令仍可读取其他位置的文件并使用网络。PromptQuorum 没有测试该沙盒。',
            '网络共享：“Allow other devices”会把 API 开放给你的网络；指南建议设置 API 密钥，并且不要在路由器上转发该端口。',
            '替代方案：成熟的本地运行工具可看 [Ollama](/zh/power-local-llm/ollama-review)、[LM Studio](/zh/power-local-llm/lm-studio-review) 或 [KoboldCpp](/zh/power-local-llm/koboldcpp-review)。',
          ],
          note: '2026 年 12 月 25 日读取自 tierlm.com 和 github.com/EHTi-Chad/tierlm。PromptQuorum 没有安装或测试 tierlm。',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'tierlm 是什么？',
          content: [
            '**tierlm 是用 C++ 编写的本地 LLM 引擎，开发者称其以性能为先，核心思路是内存放置。** 据 README，它在 CPU、支持 Vulkan 的显卡或 NVIDIA CUDA 上运行 Llama、Mistral、Qwen、Gemma、gpt-oss 等多个模型系列；网页可用来选择模型和聊天，兼容 OpenAI 的 API 供其他应用使用。',
            '代码位于 [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm)，采用 MIT 许可证，版权行署名 Chad Jameson（EHTi）。所读来源未给出公司地址或国家。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**据开发者称，tierlm 以 Windows zip 形式发布在 GitHub Releases，Linux 需从源码构建。**',
          ],
          columns: [
            '项目',
            '详情',
          ],
          rows: [
            {
              '项目': '官网',
              '详情': '[tierlm.com](https://tierlm.com/) — 官方网站',
            },
            {
              '项目': 'Windows',
              '详情': '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — 据指南有 CUDA、ROCm（测试版）和仅 Vulkan 的 zip',
            },
            {
              '项目': 'Linux',
              '详情': '[构建指南](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — 从源码构建',
            },
            {
              '项目': '源代码',
              '详情': '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              '项目': '价格',
              '详情': '免费且为 MIT 许可；所读来源中未发现付费方案',
            },
          ],
          note: '所查版本：0.9.12，据仓库标签发布于 2026 年 12 月 18 日，是核查时最新的上游更新。',
        },
        features: {
          id: 'key-features',
          title: '主要功能',
          content: [
            '以下各项均来自 README 或文档，均未经测试。',
          ],
          items: [
            '**内存分层。** 据 README，tierlm 决定哪些内容放在显存、内存或固态硬盘上，因此比显卡更大的模型也能运行。',
            '**GPU 引擎。** 据指南，NVIDIA 用 CUDA，Intel、AMD 和 NVIDIA 用 Vulkan，AMD 显卡另有 ROCm 测试版构建。',
            '**聊天页面和 API。** 用于选择模型和聊天的浏览器页面，以及供其他应用使用的兼容 OpenAI 的 API。',
            '**模型下载。** 据指南，设置界面会搜索 Hugging Face，用校验和核对文件，并下载你选择的模型。',
            '**智能体工具。** 据指南，有可选的工作区，模型可在其中编辑文件和执行命令，带有批准卡片和 Windows 沙盒。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '**拥有高性能电脑和大量内存的 Windows 用户**，想运行比显卡更大的模型。',
            '**喜欢折腾的人**，能接受未签名的早期项目并愿意阅读文档。',
            '**开发者**，据 README，想在自己的电脑上获得兼容 OpenAI 的端点。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '**速度说法。** README 发布了开发者自己电脑上的每秒 token 表格；PromptQuorum 没有复现其中任何一项。',
            '**模型支持。** 没有测试哪些模型能在你的硬件上正确加载。',
            '**智能体命令和沙盒。** 工作区和命令功能均未运行，其安全措施未经测试。',
            '**隐私与更新。** 所读来源中没有找到隐私政策，也没有审计网络行为。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '竞品与替代方案',
          columns: [
            '应用',
            '平台',
            '价格 / 许可证',
            '主要区别',
          ],
          rows: [
            {
              '应用': '[Ollama](/zh/power-local-llm/ollama-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费 / MIT',
              '主要区别': '带模型库的成熟本地模型运行工具和 API 服务器',
            },
            {
              '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费 / 专有',
              '主要区别': '内置聊天的闭源桌面模型运行器',
            },
            {
              '应用': '[KoboldCpp](/zh/power-local-llm/koboldcpp-review)',
              '平台': 'Windows、Linux、macOS',
              '价格 / 许可证': '免费 / AGPL 3.0',
              '主要区别': '基于 llama.cpp、带自己网页界面的单文件引擎',
            },
          ],
          note: '请以各项目当前页面为准；我们没有并排运行比较。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'tierlm 免费吗？',
              a: 'README 标明 MIT 许可证，所读来源中未发现付费方案。请到开发者页面确认是否有变化。',
            },
            {
              q: 'tierlm 能在 Mac 上运行吗？',
              a: '文档列出了 Windows 下载和 Linux 源码构建；所读来源中没有找到 macOS 构建。',
            },
            {
              q: 'tierlm 基于 llama.cpp 吗？',
              a: '据 README，它不是 llama.cpp 的分支，使用 ggml 的数学内核并列出了少量改动。PromptQuorum 没有审计代码。',
            },
            {
              q: '为什么 Windows 会对 tierlm 发出警告？',
              a: '据 FAQ，该构建尚未代码签名，因此 SmartScreen 无法识别；提供校验和文件可验证 zip。',
            },
            {
              q: 'tierlm 的最新版本是什么？',
              a: '仓库有标注 2026 年 12 月 18 日的 v0.9.12 发布。2026 年 12 月 25 日核查。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'tierlm 是适用于 Windows（Linux 需从源码构建）的 MIT 许可、处于早期阶段的本地 LLM 引擎，把模型分配到显卡、内存和固态硬盘，并提供聊天页面和兼容 OpenAI 的 API。最近一次发布是 2026 年 12 月 18 日。它适合想突破显存限制、内存充足的 Windows 用户。需要留意的是：构建未做代码签名，模型支持不完整，未列出 macOS 构建，智能体命令有风险，且速度说法来自开发者、未经测试。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[tierlm 网站](https://tierlm.com/) — 产品描述和下载，2026 年 12 月 25 日读取。',
            '[GitHub 上的 tierlm](https://github.com/EHTi-Chad/tierlm) — README、LICENSE 和 [Releases](https://github.com/EHTi-Chad/tierlm/releases)。',
            '[tierlm 入门指南](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — 要求、下载和智能体命令。',
            '[tierlm FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — SmartScreen 和网络共享说明。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Ollama](/zh/power-local-llm/ollama-review) — 成熟的本地模型运行工具和 API 服务器。',
            '[LM Studio](/zh/power-local-llm/lm-studio-review) — 内置聊天的桌面模型运行器。',
            '[KoboldCpp](/zh/power-local-llm/koboldcpp-review) — 带自己网页界面的单文件引擎。',
            '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
      theme: 'Easiest Desktop Apps',
      title: 'tierlm은 서명 없는 초기 단계의 Windows 엔진이며 큰 모델에는 32 GB RAM이 필요',
      seoTitle: 'tierlm 설치 전 확인할 점: 서명 없음, 초기 단계',
      intro: '[tierlm](https://tierlm.com/)은 Windows(Linux는 소스에서 빌드)에서 GGUF 모델을 실행하는 MIT 라이선스의 로컬 LLM 엔진으로, 채팅용 브라우저 페이지와 OpenAI 호환 API를 제공합니다. 버전 0.9.12는 2026년 12월 18일에 출시되었습니다. 이 리뷰는 2026년 12월 25일에 읽은 개발자 웹사이트, GitHub 저장소, 문서를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.',
      metaDescription: 'tierlm은 자체 엔진으로 Windows에서 GGUF 모델을 실행하며 코드 서명이 없고 큰 모델에는 32 GB RAM을 권장합니다. 사실, 제한, 개인정보를 정리.',
      twitterDescription: 'tierlm은 자체 엔진으로 Windows에서 GGUF 모델을 실행하며 코드 서명이 없고 큰 모델에는 32 GB RAM을 권장합니다. 사실, 제한, 개인정보를 정리.',
      audience: 'tierlm에 무엇이 필요한지, 초기 단계이자 서명이 없다는 것이 무슨 뜻인지, 에이전트 명령이 어떻게 제한되는지, 확인되지 않은 주장은 무엇인지 알고 싶은 고성능 PC의 Windows 사용자.',
      readTime: '6분 읽기',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'tierlm 리뷰',
      targetKeywords: [
        'tierlm 리뷰',
        'tierlm 로컬 llm',
        'tierlm windows',
        'tierlm gguf 엔진',
        'tierlm ollama 비교',
        'tierlm koboldcpp 비교',
        'tierlm 32gb ram',
      ],
      current_models_mentioned: [
        'Llama',
        'Qwen',
        'Gemma',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Windows 10 or 11 (64-bit)',
        '32 GB RAM or more for models larger than the GPU',
        'NVIDIA, AMD or Intel GPU (optional)',
      ],
      leadAnswerBlock: '**tierlm(버전 0.9.12)은 README에 따르면 모델의 레이어와 전문가를 GPU 메모리, RAM, SSD에 나눠 배치해 GPU보다 큰 모델도 실행하는 MIT 라이선스의 Windows용 로컬 LLM 엔진입니다.** **개발자는 초기 단계의 프로젝트라고 밝히며, 빌드에는 코드 서명이 없습니다.**',
      quickAnswerTop: {
        ko: {
          question: 'tierlm을 실행하려면 무엇이 필요합니까?',
          answer: '시작 가이드에 따르면 64비트 Intel 또는 AMD 프로세서의 Windows 10 또는 11(64비트), GPU보다 큰 모델에는 최소 32 GB RAM(64 GB 이상 권장), 모델용 디스크 공간, 선택 사항으로 NVIDIA, AMD 또는 Intel GPU가 필요합니다.',
          bullets: [
            '다운로드: 가이드에 따르면 Windows zip(NVIDIA RTX용 CUDA), ROCm zip(베타, AMD용), 작은 Vulkan 전용 zip.',
            'Linux: 소스에서 빌드. 문서에는 macOS 빌드가 나와 있지 않습니다.',
            '모델: Llama, Mistral, Qwen, Gemma, gpt-oss 등 지원 계열의 GGUF 파일. Hugging Face의 모든 모델은 아직 아닙니다.',
            '인터페이스: 내 PC의 브라우저 페이지와 OpenAI 호환 API.',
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
          label: 'tierlm을 설치하기 전에',
          anchor: 'before-you-install',
        },
        {
          label: 'tierlm이란?',
          anchor: 'what-is-tierlm',
        },
        {
          label: '설치 방법',
          anchor: 'get-it',
        },
        {
          label: '주요 기능',
          anchor: 'key-features',
        },
        {
          label: '누구에게 적합한가',
          anchor: 'who-should-use',
        },
        {
          label: '확인하지 못한 사항',
          anchor: 'who-should-not-use',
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
              text: 'README에 따르면 tierlm은 C++로 처음부터 작성된 엔진으로, GGUF 모델을 불러와 GPU, RAM, SSD에 나눠 두고 채팅 페이지와 OpenAI 호환 API를 제공합니다.',
            },
            {
              type: 'plain-terms',
              text: 'Windows에서 압축을 풀고 GGUF 모델을 지정한 뒤 브라우저에서 채팅합니다. PC의 다른 앱도 그 API를 쓸 수 있습니다.',
            },
          ],
          items: [
            '유지 관리: 저장소에 2026년 12월 18일자 v0.9.12 릴리스가 있어 방치된 프로젝트 경고는 적용되지 않습니다.',
            '라이선스: MIT. README에 따르면 llama.cpp의 포크가 아니며 ggml의 수학 커널을 나열된 변경과 함께 사용합니다.',
            '상태: 시작 가이드는 초기 단계 프로젝트라고 하며, FAQ에 따르면 코드 서명이 없어 Windows SmartScreen이 경고합니다.',
            '하드웨어: 가이드는 GPU보다 큰 모델에는 32 GB 이상의 RAM을 권장합니다.',
            '근거: 2026년 12월 25일에 읽은 개발자 웹사이트, 저장소, 문서. 직접 사용 테스트는 하지 않았습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum은 tierlm을 설치, 실행, 측정하지 않았습니다. 개발자의 속도 표는 지정된 PC에서의 개발자 자체 측정이며 여기에 옮기지 않습니다.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'tierlm을 설치하기 전에',
          content: [
            '**tierlm은 서명이 없는 초기 단계의 Windows 엔진이며, 큰 모델을 돌린다는 강점은 충분한 RAM과 SSD를 전제로 합니다.**',
          ],
          items: [
            '코드 서명 없음: [FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md)에 따르면 Windows SmartScreen과 스마트 앱 컨트롤이 경고하거나 차단할 수 있으며, 릴리스 페이지에 zip을 검증할 체크섬 파일이 있습니다.',
            '초기 단계: [시작 가이드](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md)에 따르면 tierlm은 일반적인 모델 계열을 실행하지만 Hugging Face의 모든 모델은 아직 지원하지 않습니다. 큰 파일을 받기 전에 지원 모델 목록을 확인하십시오.',
            'RAM과 디스크: 가이드는 GPU보다 큰 모델에는 최소 32 GB RAM을 권장하고 1~60 GB 모델을 언급합니다. 매우 큰 모델의 일부는 SSD에서 더 느리게 읽힐 수 있습니다.',
            '에이전트 명령: 가이드는 모델이 명령을 실행할 수 있는 작업 공간 모드를 설명하며 Windows에서는 샌드박스로 제한되지만, 명령이 다른 위치의 파일을 읽고 네트워크를 쓸 수 있다고 덧붙입니다. PromptQuorum은 샌드박스를 테스트하지 않았습니다.',
            '네트워크 공유: "Allow other devices"는 API를 네트워크에 노출합니다. 가이드는 API 키를 설정하고 공유기에서 포트를 포워딩하지 말라고 안내합니다.',
            '대안: 검증된 로컬 실행기로는 [Ollama](/ko/power-local-llm/ollama-review), [LM Studio](/ko/power-local-llm/lm-studio-review), [KoboldCpp](/ko/power-local-llm/koboldcpp-review).',
          ],
          note: '2026년 12월 25일에 tierlm.com과 github.com/EHTi-Chad/tierlm에서 읽었습니다. PromptQuorum은 tierlm을 설치하거나 테스트하지 않았습니다.',
        },
        overview: {
          id: 'what-is-tierlm',
          title: 'tierlm이란?',
          content: [
            '**tierlm은 C++로 작성된 로컬 LLM 엔진으로, 개발자는 메모리 배치를 핵심 아이디어로 한 성능 우선 엔진이라고 설명합니다.** README에 따르면 Llama, Mistral, Qwen, Gemma, gpt-oss 등 여러 모델 계열을 CPU, Vulkan 지원 GPU 또는 NVIDIA CUDA에서 실행하며, 웹 페이지에서 모델을 골라 채팅할 수 있고 OpenAI 호환 API가 다른 앱에 제공됩니다.',
            '코드는 [EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm)에 MIT 라이선스로 공개되어 있으며 저작권 표시에는 Chad Jameson(EHTi)이 나와 있습니다. 읽은 출처에는 회사 주소도 국가도 없습니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**개발자에 따르면 tierlm은 GitHub Releases에서 Windows zip으로 배포되며, Linux는 소스에서 빌드합니다.**',
          ],
          columns: [
            '항목',
            '내용',
          ],
          rows: [
            {
              '항목': '웹사이트',
              '내용': '[tierlm.com](https://tierlm.com/) — 공식 사이트',
            },
            {
              '항목': 'Windows',
              '내용': '[GitHub Releases](https://github.com/EHTi-Chad/tierlm/releases) — 가이드에 따르면 CUDA, ROCm(베타), Vulkan 전용 zip',
            },
            {
              '항목': 'Linux',
              '내용': '[빌드 가이드](https://github.com/EHTi-Chad/tierlm/blob/main/docs/BUILD.md) — 소스에서 빌드',
            },
            {
              '항목': '소스 코드',
              '내용': '[github.com/EHTi-Chad/tierlm](https://github.com/EHTi-Chad/tierlm) — MIT',
            },
            {
              '항목': '가격',
              '내용': '무료이며 MIT 라이선스. 읽은 출처에서 유료 요금제는 찾지 못했습니다',
            },
          ],
          note: '검토한 버전: 0.9.12. 저장소 태그에 따르면 2026년 12월 18일에 출시되었으며, 확인 시점에 가장 최근의 업스트림 업데이트입니다.',
        },
        features: {
          id: 'key-features',
          title: '주요 기능',
          content: [
            '아래 항목은 모두 README 또는 문서에서 가져왔으며 테스트하지 않았습니다.',
          ],
          items: [
            '**메모리 계층.** README에 따르면 tierlm은 무엇을 VRAM, RAM, SSD에 둘지 결정하므로 GPU보다 큰 모델도 실행할 수 있습니다.',
            '**GPU 엔진.** 가이드에 따르면 NVIDIA용 CUDA, Intel·AMD·NVIDIA용 Vulkan, AMD 카드용 ROCm 베타 빌드.',
            '**채팅 페이지와 API.** 모델을 고르고 채팅하는 브라우저 페이지와 다른 앱용 OpenAI 호환 API.',
            '**모델 다운로드.** 가이드에 따르면 설정 화면에서 Hugging Face를 검색하고, 체크섬으로 파일을 확인한 뒤 고른 모델을 내려받습니다.',
            '**에이전트 도구.** 가이드에 따르면 모델이 파일을 편집하고 명령을 실행할 수 있는 선택형 작업 공간이 있으며, 승인 카드와 Windows 샌드박스가 제공됩니다.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '누구에게 적합한가',
          items: [
            '**고성능 PC와 많은 RAM을 가진 Windows 사용자**로, GPU보다 큰 모델을 돌리고 싶은 사람.',
            '**만지작거리기를 즐기는 사람**으로, 서명 없는 초기 단계 프로젝트와 문서 읽기에 부담이 없는 사람.',
            '**개발자**로, README에 따르면 자신의 PC에 OpenAI 호환 엔드포인트를 두고 싶은 사람.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 사항',
          items: [
            '**속도 관련 주장.** README는 개발자 PC에서 측정한 초당 토큰 표를 싣고 있으나 PromptQuorum은 어느 것도 재현하지 않았습니다.',
            '**모델 지원.** 어떤 모델이 사용자의 하드웨어에서 제대로 불러와지는지는 테스트하지 않았습니다.',
            '**에이전트 명령과 샌드박스.** 작업 공간과 명령 기능은 실행하지 않았으므로 안전장치는 확인되지 않았습니다.',
            '**개인정보와 업데이트.** 읽은 출처에서 개인정보 처리방침을 찾지 못했고 네트워크 동작도 감사하지 않았습니다.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '경쟁 도구와 대안',
          columns: [
            '앱',
            '플랫폼',
            '가격 / 라이선스',
            '주요 차이',
          ],
          rows: [
            {
              '앱': '[Ollama](/ko/power-local-llm/ollama-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 / MIT',
              '주요 차이': '모델 라이브러리를 갖춘 검증된 로컬 모델 실행기 겸 API 서버',
            },
            {
              '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 / 독점',
              '주요 차이': '채팅이 내장된 클로즈드 소스 데스크톱 모델 실행기',
            },
            {
              '앱': '[KoboldCpp](/ko/power-local-llm/koboldcpp-review)',
              '플랫폼': 'Windows, Linux, macOS',
              '가격 / 라이선스': '무료 / AGPL 3.0',
              '주요 차이': '자체 웹 인터페이스를 가진 llama.cpp 기반 단일 파일 엔진',
            },
          ],
          note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'tierlm은 무료입니까?',
              a: 'README는 MIT 라이선스를 밝히며, 읽은 출처에서 유료 요금제는 찾지 못했습니다. 변경이 없는지 개발자 페이지를 확인하십시오.',
            },
            {
              q: 'tierlm은 Mac에서 실행됩니까?',
              a: '문서에는 Windows 다운로드와 Linux 소스 빌드가 나와 있으며, 읽은 출처에서 macOS 빌드는 찾지 못했습니다.',
            },
            {
              q: 'tierlm은 llama.cpp 기반입니까?',
              a: 'README에 따르면 llama.cpp의 포크가 아니며 ggml의 수학 커널을 몇 가지 나열된 변경과 함께 사용합니다. PromptQuorum은 코드를 감사하지 않았습니다.',
            },
            {
              q: '왜 Windows가 tierlm에 대해 경고합니까?',
              a: 'FAQ에 따르면 빌드에 아직 코드 서명이 없어 SmartScreen이 인식하지 못합니다. zip을 확인할 체크섬 파일이 있습니다.',
            },
            {
              q: 'tierlm의 최신 버전은 무엇입니까?',
              a: '저장소에 2026년 12월 18일자 v0.9.12 릴리스가 있습니다. 2026년 12월 25일에 확인했습니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'tierlm은 모델을 GPU, RAM, SSD에 나눠 두고 채팅 페이지와 OpenAI 호환 API를 제공하는 MIT 라이선스의 초기 단계 Windows용 로컬 LLM 엔진(Linux는 소스에서)입니다. 마지막 릴리스는 2026년 12월 18일입니다. GPU 메모리 한계를 넘고 싶은 RAM 많은 Windows 사용자에게 맞습니다. 반면 빌드에 코드 서명이 없고, 모델 지원이 부분적이며, macOS 빌드가 나와 있지 않고, 에이전트 명령에 위험이 따르며, 속도 관련 주장은 개발자의 것으로 검증되지 않았습니다.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[tierlm 웹사이트](https://tierlm.com/) — 제품 설명과 다운로드(2026년 12월 25일 확인).',
            '[GitHub의 tierlm](https://github.com/EHTi-Chad/tierlm) — README, LICENSE, [Releases](https://github.com/EHTi-Chad/tierlm/releases).',
            '[tierlm 시작 가이드](https://github.com/EHTi-Chad/tierlm/blob/main/docs/GETTING_STARTED.md) — 요구 사항, 다운로드, 에이전트 명령.',
            '[tierlm FAQ](https://github.com/EHTi-Chad/tierlm/blob/main/docs/FAQ.md) — SmartScreen과 네트워크 공유 관련 안내.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Ollama](/ko/power-local-llm/ollama-review) — 검증된 로컬 모델 실행기 겸 API 서버.',
            '[LM Studio](/ko/power-local-llm/lm-studio-review) — 채팅이 내장된 데스크톱 모델 실행기.',
            '[KoboldCpp](/ko/power-local-llm/koboldcpp-review) — 자체 웹 인터페이스를 가진 단일 파일 엔진.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          ],
        },
      },
    },
}
