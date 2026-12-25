// ToshLLM Review: native macOS app for running local LLMs on Intel Macs with AMD GPUs (toshllm.com, github.com/engeldlgado/toshllm)
// Slug: toshllm-review
// Companion to: lm-studio-review, ollama-review, jan-review
// Sources (read 2026-12-25, no hands-on testing): toshllm.com (home, docs, contribute, support, contact), GitHub README (requirements, features, benchmarks), LICENSE (GPL-3.0), release v0.89.0 (2026-12-08), GitHub API. No HQ flag: no privacy policy or impressum (toshllm.com/privacy, /imprint are 404).

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      originalSource: 'https://toshllm.com',
      nugget: {
        angle: 'it is built only for Intel Macs with an AMD graphics card',
        fact: 'The requirements list macOS 14 or later, an Intel Mac with an AMD GPU that supports Metal and at least 16 GB of RAM, with 32 GB recommended for 35B-class mixture-of-experts models.',
        sourceUrl: 'https://github.com/engeldlgado/toshllm#requirements',
        readDate: '2026-12-25',
      },
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM Review: Local AI for Intel Macs With AMD GPUs',
      seoTitle: 'ToshLLM Review: Local AI for Intel Macs With AMD GPUs',
      intro: 'ToshLLM is a free, GPL-3.0 native macOS app that runs open language models on Intel Macs with AMD graphics cards, using a patched build of llama.cpp. This review rests on the [official site](https://toshllm.com), the [GitHub repository](https://github.com/engeldlgado/toshllm) and its [release notes](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0), read on 25 December 2026; PromptQuorum has not installed or tested ToshLLM, and the speeds quoted are the maker’s own.',
      metaDescription: 'ToshLLM review: free native macOS app for local LLMs on Intel Macs with AMD GPUs, with chat, an OpenAI-style API and MCP. Beta; speeds are the maker’s.',
      twitterDescription: 'ToshLLM review: a free, GPL-3.0 macOS app that runs local LLMs on Intel Macs with AMD GPUs. Requirements, beta status and what the maker has not shown.',
      audience: 'Owners of Intel Macs or Hackintosh machines with an AMD graphics card who want to know what ToshLLM needs, what it offers and what has not been verified.',
      readTime: '6 min read',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ToshLLM review',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLM is a free native macOS app that runs open language models on Intel Macs with AMD graphics cards, with chat, a local OpenAI-style API and MCP tools.** **According to its maker it is beta software and needs macOS 14 or later, an AMD GPU that supports Metal and at least 16 GB of RAM.**',
      quickAnswerTop: {
        en: {
          question: 'Does ToshLLM run on Apple Silicon Macs?',
          answer: 'The requirements name only Intel Macs with an AMD GPU that supports Metal, so Apple Silicon is not listed as a target. PromptQuorum did not test it on any Mac.',
          bullets: [
            'Needs macOS 14 or later and 16 GB of RAM; 32 GB is recommended for 35B-class models, per the README.',
            'Serves an OpenAI-compatible API at 127.0.0.1:8080, with optional local-network access.',
            'The maker calls the app beta; its speed figures come from its own RX 6700 XT.',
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
          label: 'Before You Install ToshLLM',
          anchor: 'before-you-install',
        },
        {
          label: 'What Is ToshLLM?',
          anchor: 'what-is-toshllm',
        },
        {
          label: 'Get It',
          anchor: 'get-it',
        },
        {
          label: 'Features and Local Models',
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
              text: 'ToshLLM is a Mac app that lets older Intel Macs with AMD graphics cards run local language models, which stock tools handle badly according to its maker.',
            },
            {
              type: 'plain-terms',
              text: 'You download a disk image, open the app, and it detects your graphics card and suggests models that fit its memory.',
            },
          ],
          items: [
            'Release: v0.89.0 was published on 8 December 2026 and the latest commit read dates from 7 December 2026, so no stale-project warning applies.',
            'Licence: GPL-3.0, according to the repository.',
            'Requirements: macOS 14 or later, an Intel Mac with an AMD GPU that supports Metal, 16 GB of RAM or more.',
            'Extras: agent tools with per-step permission, MCP client, Whisper dictation and beta image generation.',
            'Maker: the project is run by an individual developer; no company or country is stated, so no headquarters flag is shown.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Based on the official site, the repository and its release notes, read on 25 December 2026. PromptQuorum has not installed or tested ToshLLM, so the maker’s speed figures are not verified here.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Before You Install ToshLLM',
          content: '**Five things to settle before you install: your hardware, the beta status, what the agent tools may do, optional benchmark sharing and where the speed numbers come from.**',
          items: [
            'Hardware: the [requirements](https://github.com/engeldlgado/toshllm#requirements) list macOS 14 or later, an Intel Mac with an AMD GPU that supports Metal and 16 GB of RAM or more. Owners of Apple Silicon Macs should check the alternatives below.',
            'Status: the README calls ToshLLM beta and says it is “solid for daily use” with possible rough edges; several features, such as Dynamic MoE, video generation and cache saving, are listed as still in testing.',
            'Agent tools: the README says the model can read, edit and run files and commands, with permission asked for each step, and use tools from MCP servers you connect. Check each request before approving it.',
            'Sharing: the [contribute page](https://toshllm.com/contribute) says community benchmarks are submitted only after you review the data and confirm, so do not confirm if you want nothing to leave the Mac.',
            'Numbers: the speeds in the README were measured by the maker on an RX 6700 XT with 12 GB; yours will differ with model, context length and cooling.',
            'Alternatives: [LM Studio](/power-local-llm/lm-studio-review), [Ollama](/power-local-llm/ollama-review) and [Jan](/power-local-llm/jan-review) run on many more machines.',
          ],
          note: 'Each point is the project’s own statement; none was checked on a running copy.',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'What Is ToshLLM?',
          content: [
            '**ToshLLM is a native SwiftUI app that bundles a patched llama.cpp engine so that Intel Macs with AMD graphics cards can run language models on the GPU.** The maker says stock engines produce corrupted output on AMD discrete GPUs and read model weights slowly, and that its patches fix both. The app detects your hardware, estimates memory use per model and recommends models that fit, from a curated catalog or from Hugging Face.',
            'Beyond chat it offers a local OpenAI-compatible API, a router mode that loads the model each request names, several servers at once, multi-GPU and eGPU splitting, benchmarks, Whisper dictation, vision input, and beta image and video generation. The maker also lists agent tools, optional math tools and an MCP client.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          content: [
            '**Download the disk image from the GitHub releases page, drag ToshLLM to Applications and open it.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Download',
              Details: '[GitHub releases](https://github.com/engeldlgado/toshllm/releases/latest): a .dmg; a separate build without AVX2 exists for older Macs, per the README',
            },
            {
              Option: 'Install',
              Details: 'Self-contained; no Homebrew or Python needed, per the README. From 0.86.5 the app is signed and notarized by Apple',
            },
            {
              Option: 'Price',
              Details: 'Free; donations are optional, per the README',
            },
            {
              Option: 'Website',
              Details: '[toshllm.com](https://toshllm.com)',
            },
            {
              Option: 'Source code',
              Details: '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0',
            },
          ],
          note: 'The latest release read for this review was v0.89.0, published on 8 December 2026. No privacy policy page was found on the site.',
        },
        features: {
          id: 'key-features',
          title: 'Features and Local Models',
          content: [
            'The list below comes from the README and the site; none of it has been tested.',
          ],
          items: [
            '**Chat.** Persistent conversations, Markdown, file attachments, vision input and a live tokens-per-second readout.',
            '**Models.** A curated catalog with memory estimates for your hardware, Hugging Face browsing, and mixture-of-experts handling for models that do not fit in graphics memory.',
            '**API and servers.** An OpenAI-compatible API at 127.0.0.1:8080, router mode, and several servers at once with their own models and GPUs.',
            '**Agents and MCP.** Tools that read, edit and run files with per-step permission, a JavaScript sandbox and external MCP servers.',
            '**Audio.** Whisper.cpp dictation and a transcription and subtitle studio.',
            '**Creative (beta).** Local image generation and an experimental video mode; the README warns that a few seconds of video take minutes.',
            '**Benchmarks.** Per-configuration speed tests with history; the maker’s table lists, for example, about 61 tokens per second generating with Qwen3-8B Q4_K_M on an RX 6700 XT.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            'Owners of Intel Macs or Hackintosh builds with an AMD GPU who want local models on the graphics card.',
            'People who want a free, source-open Mac app with a local OpenAI-style API for other tools.',
            'Tinkerers who accept beta software and read the release notes.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            'Speed and output quality on your Mac; PromptQuorum ran no test, and the figures are the maker’s from one RX 6700 XT.',
            'Whether the “corrupted output” of stock engines on AMD cards still applies today; this is the maker’s statement.',
            'The safety of the agent tools beyond the per-step permission the README describes.',
            'The data sent when you share a benchmark; only the site’s description was read.',
            'Who runs the project: no company, address or country is stated, and no privacy policy page was found.',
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
              App: '[LM Studio](/power-local-llm/lm-studio-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Free; proprietary',
              'Key difference': 'Desktop chat app with its own engine and a model catalog; closed source',
            },
            {
              App: '[Ollama](/power-local-llm/ollama-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Free; MIT',
              'Key difference': 'Local model runner and manager with an API; open source',
            },
            {
              App: '[Jan](/power-local-llm/jan-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Free; Apache 2.0 (variant)',
              'Key difference': 'Open-source desktop chat app with local models and MCP',
            },
          ],
          note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Which Macs does ToshLLM support?',
              a: 'Per the README, Intel Macs running macOS 14 or later with an AMD GPU that supports Metal and at least 16 GB of RAM. Apple Silicon is not named as a target.',
            },
            {
              q: 'Is ToshLLM free?',
              a: 'Yes, according to the README and the site: it is GPL-3.0 and free to use, with optional donations.',
            },
            {
              q: 'Does ToshLLM send my chats anywhere?',
              a: 'The README says the chats never leave the machine and there are no accounts. Optional benchmark sharing sends data to the maker’s site after you confirm. PromptQuorum did not check the traffic.',
            },
            {
              q: 'Can other tools use it?',
              a: 'The README describes an OpenAI-compatible API at 127.0.0.1:8080 that coding assistants such as Cline or Continue can connect to; large fixed prompts from them can be slow on GPUs without the Metal attention kernel.',
            },
            {
              q: 'Is it stable?',
              a: 'The maker calls it beta and “solid for daily use”, with rough edges. The latest release lists many fixes, and PromptQuorum has not tested it.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'ToshLLM is a free, GPL-3.0 way to get local models running on the graphics card of an Intel Mac with AMD hardware, with chat, an OpenAI-compatible API, MCP and Whisper dictation. The catch is its narrow target, the beta label, speed figures that come from the maker’s own card, an individual maintainer with no stated country and no PromptQuorum tests. It suits owners of those older Macs who accept beta software and check each agent permission; everyone else is better served by the alternatives that run on more machines.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[ToshLLM site](https://toshllm.com) — overview, docs, contribute and support pages, read 25 December 2026',
            '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, requirements, licence and commits, read 25 December 2026',
            '[Release v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — changes, published 8 December 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[LM Studio](/power-local-llm/lm-studio-review) — desktop chat app with its own engine and a model catalog.',
            '[Ollama](/power-local-llm/ollama-review) — local model runner and manager with an API.',
            '[Jan](/power-local-llm/jan-review) — open-source desktop chat app with local models and MCP.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'ToshLLM Review: Local AI for Intel Macs With AMD GPUs',
        description: 'ToshLLM review: free native macOS app for local LLMs on Intel Macs with AMD GPUs, with chat, an OpenAI-style API and MCP. Beta; speeds are the maker’s.',
        url: 'https://www.promptquorum.com/power-local-llm/toshllm-review',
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
          audienceType: 'owners of Intel Macs with AMD graphics evaluating a local LLM app',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'ToshLLM',
          },
          {
            '@type': 'Thing',
            name: 'Intel Mac',
          },
          {
            '@type': 'Thing',
            name: 'AMD GPU',
          },
          {
            '@type': 'Thing',
            name: 'Local AI',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/toshllm-review',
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
            name: 'ToshLLM Review',
            item: 'https://www.promptquorum.com/power-local-llm/toshllm-review',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM Review: Lokale KI für Intel-Macs mit AMD-GPU',
      seoTitle: 'ToshLLM Review: Lokale KI für Intel-Macs mit AMD-GPU',
      intro: 'ToshLLM ist eine kostenlose native macOS-App unter GPL-3.0, die offene Sprachmodelle auf Intel-Macs mit AMD-Grafikkarten ausführt, mit einem angepassten llama.cpp. Dieser Test stützt sich auf die [offizielle Website](https://toshllm.com), das [GitHub-Repository](https://github.com/engeldlgado/toshllm) und die [Release-Notes](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0), gelesen am 25. Dezember 2026; PromptQuorum hat ToshLLM weder installiert noch getestet, die genannten Geschwindigkeiten stammen vom Entwickler.',
      metaDescription: 'ToshLLM Review: kostenlose macOS-App für lokale LLMs auf Intel-Macs mit AMD-GPU, mit Chat, OpenAI-API und MCP. Beta; Tempo laut Entwickler, ungeprüft.',
      twitterDescription: 'ToshLLM Review: Eine kostenlose macOS-App unter GPL-3.0 für lokale LLMs auf Intel-Macs mit AMD-GPU. Voraussetzungen, Beta-Status und was der Entwickler nicht belegt hat.',
      audience: 'Besitzer von Intel-Macs oder Hackintosh-Rechnern mit AMD-Grafikkarte, die wissen wollen, was ToshLLM braucht, was es bietet und was nicht geprüft ist.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ToshLLM Review',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLM ist eine kostenlose native macOS-App, die offene Sprachmodelle auf Intel-Macs mit AMD-Grafikkarten ausführt, mit Chat, lokaler OpenAI-kompatibler API und MCP-Werkzeugen.** **Laut Entwickler ist es Beta-Software und braucht macOS 14 oder neuer, eine Metal-fähige AMD-GPU und mindestens 16 GB RAM.**',
      quickAnswerTop: {
        de: {
          question: 'Läuft ToshLLM auf Macs mit Apple Silicon?',
          answer: 'Die Voraussetzungen nennen nur Intel-Macs mit einer Metal-fähigen AMD-GPU; Apple Silicon wird nicht als Ziel aufgeführt. PromptQuorum hat es auf keinem Mac getestet.',
          bullets: [
            'Braucht macOS 14 oder neuer und 16 GB RAM; für Modelle der 35B-Klasse werden laut README 32 GB empfohlen.',
            'Stellt eine OpenAI-kompatible API unter 127.0.0.1:8080 bereit, optional im lokalen Netzwerk.',
            'Der Entwickler nennt die App Beta; die Geschwindigkeitswerte stammen von seiner eigenen RX 6700 XT.',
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
          label: 'Vor der Installation von ToshLLM',
          anchor: 'before-you-install',
        },
        {
          label: 'Was ist ToshLLM?',
          anchor: 'what-is-toshllm',
        },
        {
          label: 'Bezugsquelle',
          anchor: 'get-it',
        },
        {
          label: 'Funktionen und lokale Modelle',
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
              text: 'ToshLLM ist eine Mac-App, mit der ältere Intel-Macs mit AMD-Grafikkarte lokale Sprachmodelle ausführen können, die Standardwerkzeuge laut Entwickler dort schlecht bewältigen.',
            },
            {
              type: 'plain-terms',
              text: 'Sie laden ein Disk-Image herunter, öffnen die App, und sie erkennt Ihre Grafikkarte und schlägt Modelle vor, die in deren Speicher passen.',
            },
          ],
          items: [
            'Release: v0.89.0 erschien am 8. Dezember 2026, der neueste gelesene Commit stammt vom 7. Dezember 2026; eine Warnung vor veralteten Projekten gilt daher nicht.',
            'Lizenz: GPL-3.0, laut Repository.',
            'Voraussetzungen: macOS 14 oder neuer, ein Intel-Mac mit Metal-fähiger AMD-GPU, 16 GB RAM oder mehr.',
            'Extras: Agenten-Werkzeuge mit Freigabe pro Schritt, MCP-Client, Whisper-Diktat und Bildgenerierung (Beta).',
            'Entwickler: eine Einzelperson; weder Firma noch Land sind genannt, daher wird keine Länderflagge angezeigt.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Grundlage sind die offizielle Website, das Repository und die Release-Notes, gelesen am 25. Dezember 2026. PromptQuorum hat ToshLLM weder installiert noch getestet; die Geschwindigkeitswerte des Entwicklers sind hier nicht überprüft.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Vor der Installation von ToshLLM',
          content: '**Fünf Dinge vorab klären: Ihre Hardware, den Beta-Status, was die Agenten-Werkzeuge dürfen, das optionale Teilen von Benchmarks und woher die Geschwindigkeitswerte stammen.**',
          items: [
            'Hardware: Die [Voraussetzungen](https://github.com/engeldlgado/toshllm#requirements) nennen macOS 14 oder neuer, einen Intel-Mac mit Metal-fähiger AMD-GPU und mindestens 16 GB RAM. Besitzer von Macs mit Apple Silicon sollten die Alternativen unten prüfen.',
            'Status: Das README nennt ToshLLM Beta und „solide für den täglichen Gebrauch“ mit möglichen Ecken und Kanten; mehrere Funktionen wie Dynamic MoE, Videogenerierung und Cache-Speicherung gelten noch als in der Erprobung.',
            'Agenten-Werkzeuge: Laut README kann das Modell Dateien und Befehle lesen, bearbeiten und ausführen, wobei jeder Schritt eine Freigabe verlangt, und Werkzeuge verbundener MCP-Server nutzen. Prüfen Sie jede Anfrage, bevor Sie zustimmen.',
            'Teilen: Die [Beitragsseite](https://toshllm.com/contribute) sagt, dass Community-Benchmarks erst nach Ihrer Prüfung der Daten und Bestätigung gesendet werden; bestätigen Sie nicht, wenn nichts den Mac verlassen soll.',
            'Zahlen: Die Geschwindigkeiten im README misst der Entwickler auf einer RX 6700 XT mit 12 GB; bei Ihnen weichen sie je nach Modell, Kontextlänge und Kühlung ab.',
            'Alternativen: [LM Studio](/de/power-local-llm/lm-studio-review), [Ollama](/de/power-local-llm/ollama-review) und [Jan](/de/power-local-llm/jan-review) laufen auf deutlich mehr Rechnern.',
          ],
          note: 'Jeder Punkt ist eine Aussage des Projekts selbst; keiner wurde an einer laufenden Kopie geprüft.',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'Was ist ToshLLM?',
          content: [
            '**ToshLLM ist eine native SwiftUI-App mit einem eingebauten, angepassten llama.cpp-Motor, damit Intel-Macs mit AMD-Grafikkarten Sprachmodelle auf der GPU ausführen können.** Der Entwickler sagt, Standardmotoren liefern auf AMD-Einzelkarten fehlerhafte Ausgaben und lesen Modellgewichte langsam, und seine Patches beheben beides. Die App erkennt Ihre Hardware, schätzt den Speicherbedarf je Modell und empfiehlt passende Modelle aus einem kuratierten Katalog oder von Hugging Face.',
            'Über den Chat hinaus bietet sie eine lokale OpenAI-kompatible API, einen Router-Modus, der das in jeder Anfrage genannte Modell lädt, mehrere Server gleichzeitig, Multi-GPU- und eGPU-Aufteilung, Benchmarks, Whisper-Diktat, Bildeingabe sowie Bild- und Videogenerierung (Beta). Der Entwickler nennt außerdem Agenten-Werkzeuge, optionale Mathe-Werkzeuge und einen MCP-Client.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          content: [
            '**Laden Sie das Disk-Image von der GitHub-Releases-Seite herunter, ziehen Sie ToshLLM in Programme und öffnen Sie es.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Download',
              Details: '[GitHub-Releases](https://github.com/engeldlgado/toshllm/releases/latest): eine .dmg; für ältere Macs gibt es laut README einen separaten Build ohne AVX2',
            },
            {
              Option: 'Installation',
              Details: 'Eigenständig; laut README sind weder Homebrew noch Python nötig. Ab 0.86.5 ist die App signiert und von Apple notarisiert',
            },
            {
              Option: 'Preis',
              Details: 'Kostenlos; Spenden sind freiwillig, laut README',
            },
            {
              Option: 'Website',
              Details: '[toshllm.com](https://toshllm.com)',
            },
            {
              Option: 'Quellcode',
              Details: '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0',
            },
          ],
          note: 'Das neueste gelesene Release war v0.89.0 vom 8. Dezember 2026. Auf der Website wurde keine Datenschutzerklärung gefunden.',
        },
        features: {
          id: 'key-features',
          title: 'Funktionen und lokale Modelle',
          content: [
            'Die Liste stammt aus dem README und von der Website; nichts davon wurde getestet.',
          ],
          items: [
            '**Chat.** Dauerhafte Unterhaltungen, Markdown, Dateianhänge, Bildeingabe und eine Live-Anzeige der Token pro Sekunde.',
            '**Modelle.** Ein kuratierter Katalog mit Speicherschätzungen für Ihre Hardware, Hugging-Face-Suche und Mixture-of-Experts-Steuerung für Modelle, die nicht in den Grafikspeicher passen.',
            '**API und Server.** Eine OpenAI-kompatible API unter 127.0.0.1:8080, Router-Modus und mehrere Server gleichzeitig mit eigenen Modellen und GPUs.',
            '**Agenten und MCP.** Werkzeuge zum Lesen, Bearbeiten und Ausführen von Dateien mit Freigabe pro Schritt, eine JavaScript-Sandbox und externe MCP-Server.',
            '**Audio.** Whisper.cpp-Diktat und ein Studio für Transkription und Untertitel.',
            '**Kreativ (Beta).** Lokale Bildgenerierung und ein experimenteller Videomodus; das README warnt, dass wenige Sekunden Video Minuten dauern.',
            '**Benchmarks.** Geschwindigkeitstests je Konfiguration mit Verlauf; die Tabelle des Entwicklers nennt etwa 61 Token pro Sekunde bei Qwen3-8B Q4_K_M auf einer RX 6700 XT.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es geeignet ist',
          items: [
            'Besitzer von Intel-Macs oder Hackintosh-Rechnern mit AMD-GPU, die lokale Modelle auf der Grafikkarte wollen.',
            'Menschen, die eine kostenlose Mac-App mit offenem Quelltext und lokaler OpenAI-API für andere Werkzeuge suchen.',
            'Tüftler, die Beta-Software akzeptieren und Release-Notes lesen.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            'Geschwindigkeit und Ausgabequalität auf Ihrem Mac; PromptQuorum hat nichts getestet, die Werte stammen vom Entwickler von einer RX 6700 XT.',
            'Ob die „fehlerhafte Ausgabe“ der Standardmotoren auf AMD-Karten heute noch gilt; das ist die Aussage des Entwicklers.',
            'Die Sicherheit der Agenten-Werkzeuge über die im README beschriebene Freigabe pro Schritt hinaus.',
            'Die Daten, die beim Teilen eines Benchmarks gesendet werden; nur die Beschreibung der Website wurde gelesen.',
            'Wer das Projekt betreibt: Weder Firma noch Adresse oder Land sind genannt, und eine Datenschutzerklärung wurde nicht gefunden.',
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
              App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Kostenlos; proprietär',
              'Wichtigster Unterschied': 'Desktop-Chat-App mit eigenem Motor und Modellkatalog; Closed Source',
            },
            {
              App: '[Ollama](/de/power-local-llm/ollama-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Kostenlos; MIT',
              'Wichtigster Unterschied': 'Modell-Runner und -Manager mit API; Open Source',
            },
            {
              App: '[Jan](/de/power-local-llm/jan-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Kostenlos; Apache 2.0 (Variante)',
              'Wichtigster Unterschied': 'Open-Source-Desktop-Chat mit lokalen Modellen und MCP',
            },
          ],
          note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Welche Macs unterstützt ToshLLM?',
              a: 'Laut README Intel-Macs mit macOS 14 oder neuer, einer Metal-fähigen AMD-GPU und mindestens 16 GB RAM. Apple Silicon wird nicht als Ziel genannt.',
            },
            {
              q: 'Ist ToshLLM kostenlos?',
              a: 'Ja, laut README und Website: Es steht unter GPL-3.0 und ist kostenlos nutzbar, Spenden sind freiwillig.',
            },
            {
              q: 'Sendet ToshLLM meine Chats irgendwohin?',
              a: 'Das README sagt, die Chats verlassen den Rechner nie und es gibt keine Konten. Das optionale Teilen von Benchmarks sendet nach Ihrer Bestätigung Daten an die Website des Entwicklers. PromptQuorum hat den Datenverkehr nicht geprüft.',
            },
            {
              q: 'Können andere Werkzeuge es nutzen?',
              a: 'Das README beschreibt eine OpenAI-kompatible API unter 127.0.0.1:8080, mit der sich Coding-Assistenten wie Cline oder Continue verbinden können; deren große feste Prompts können auf GPUs ohne Metal-Attention-Kernel langsam sein.',
            },
            {
              q: 'Ist es stabil?',
              a: 'Der Entwickler nennt es Beta und „solide für den täglichen Gebrauch“, mit Ecken und Kanten. Das neueste Release listet viele Korrekturen; PromptQuorum hat es nicht getestet.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'ToshLLM ist ein kostenloser Weg unter GPL-3.0, lokale Modelle auf der Grafikkarte eines Intel-Macs mit AMD-Hardware laufen zu lassen, mit Chat, OpenAI-kompatibler API, MCP und Whisper-Diktat. Der Haken: das enge Zielgebiet, das Beta-Label, Geschwindigkeitswerte von der eigenen Karte des Entwicklers, ein einzelner Betreuer ohne genanntes Land und keine Tests durch PromptQuorum. Es passt zu Besitzern dieser älteren Macs, die Beta-Software akzeptieren und jede Agenten-Freigabe prüfen; alle anderen sind mit den Alternativen besser bedient, die auf mehr Rechnern laufen.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[ToshLLM-Website](https://toshllm.com) — Übersicht, Dokumentation, Beitrags- und Unterstützungsseiten, gelesen am 25. Dezember 2026',
            '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, Voraussetzungen, Lizenz und Commits, gelesen am 25. Dezember 2026',
            '[Release v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — Änderungen, veröffentlicht am 8. Dezember 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[LM Studio](/de/power-local-llm/lm-studio-review) — Desktop-Chat-App mit eigenem Motor und Modellkatalog.',
            '[Ollama](/de/power-local-llm/ollama-review) — Modell-Runner und -Manager mit API.',
            '[Jan](/de/power-local-llm/jan-review) — Open-Source-Desktop-Chat mit lokalen Modellen und MCP.',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM Review: IA local para Mac Intel con GPU AMD',
      seoTitle: 'ToshLLM Review: IA local para Mac Intel con GPU AMD',
      intro: 'ToshLLM es una app nativa de macOS, gratuita y con licencia GPL-3.0, que ejecuta modelos de lenguaje abiertos en Mac Intel con tarjetas gráficas AMD mediante una versión modificada de llama.cpp. Esta reseña se basa en el [sitio oficial](https://toshllm.com), el [repositorio de GitHub](https://github.com/engeldlgado/toshllm) y sus [notas de versión](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado ToshLLM, y las velocidades citadas son del propio autor.',
      metaDescription: 'Reseña de ToshLLM: app gratuita de macOS para LLM locales en Mac Intel con GPU AMD, con chat, API tipo OpenAI y MCP. Beta; velocidades del autor.',
      twitterDescription: 'Reseña de ToshLLM: app gratuita de macOS con GPL-3.0 que ejecuta LLM locales en Mac Intel con GPU AMD. Requisitos, estado beta y lo que el autor no ha demostrado.',
      audience: 'Propietarios de Mac Intel o equipos Hackintosh con tarjeta gráfica AMD que quieren saber qué necesita ToshLLM, qué ofrece y qué no está verificado.',
      readTime: '6 min de lectura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de ToshLLM',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLM es una app nativa gratuita de macOS que ejecuta modelos de lenguaje abiertos en Mac Intel con tarjetas gráficas AMD, con chat, una API local tipo OpenAI y herramientas MCP.** **Según su autor es software beta y requiere macOS 14 o posterior, una GPU AMD compatible con Metal y al menos 16 GB de RAM.**',
      quickAnswerTop: {
        es: {
          question: '¿Funciona ToshLLM en Mac con Apple Silicon?',
          answer: 'Los requisitos nombran solo Mac Intel con una GPU AMD compatible con Metal, así que Apple Silicon no figura como destino. PromptQuorum no lo probó en ningún Mac.',
          bullets: [
            'Necesita macOS 14 o posterior y 16 GB de RAM; para modelos de clase 35B se recomiendan 32 GB, según el README.',
            'Ofrece una API compatible con OpenAI en 127.0.0.1:8080, con acceso opcional desde la red local.',
            'El autor la llama beta; sus cifras de velocidad proceden de su propia RX 6700 XT.',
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
          label: 'Antes de instalar ToshLLM',
          anchor: 'before-you-install',
        },
        {
          label: '¿Qué es ToshLLM?',
          anchor: 'what-is-toshllm',
        },
        {
          label: 'Cómo conseguirlo',
          anchor: 'get-it',
        },
        {
          label: 'Funciones y modelos locales',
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
              text: 'ToshLLM es una app para Mac que permite a los Mac Intel antiguos con tarjeta gráfica AMD ejecutar modelos de lenguaje locales, algo que las herramientas habituales hacen mal según su autor.',
            },
            {
              type: 'plain-terms',
              text: 'Descargas una imagen de disco, abres la app y detecta tu tarjeta gráfica y sugiere modelos que caben en su memoria.',
            },
          ],
          items: [
            'Versión: la v0.89.0 se publicó el 8 de diciembre de 2026 y el último commit leído es del 7 de diciembre de 2026, por lo que no se aplica el aviso de proyecto abandonado.',
            'Licencia: GPL-3.0, según el repositorio.',
            'Requisitos: macOS 14 o posterior, un Mac Intel con GPU AMD compatible con Metal y 16 GB de RAM o más.',
            'Extras: herramientas de agente con permiso paso a paso, cliente MCP, dictado con Whisper y generación de imágenes en beta.',
            'Autor: una persona; no se indica empresa ni país, por lo que no se muestra bandera de sede.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Basado en el sitio oficial, el repositorio y sus notas de versión, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado ToshLLM, así que las cifras de velocidad del autor no están verificadas aquí.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar ToshLLM',
          content: '**Cinco cosas que resolver antes de instalar: tu hardware, el estado beta, qué pueden hacer las herramientas de agente, el envío opcional de benchmarks y de dónde salen las cifras de velocidad.**',
          items: [
            'Hardware: los [requisitos](https://github.com/engeldlgado/toshllm#requirements) indican macOS 14 o posterior, un Mac Intel con GPU AMD compatible con Metal y 16 GB de RAM o más. Quien tenga un Mac con Apple Silicon debería mirar las alternativas de abajo.',
            'Estado: el README llama beta a ToshLLM y lo describe como «sólido para el uso diario» con posibles asperezas; varias funciones, como Dynamic MoE, la generación de vídeo y el guardado de caché, figuran aún como en pruebas.',
            'Herramientas de agente: según el README, el modelo puede leer, editar y ejecutar archivos y comandos pidiendo permiso en cada paso, y usar herramientas de servidores MCP que conectes. Revisa cada petición antes de aprobarla.',
            'Envío: la [página de contribución](https://toshllm.com/contribute) dice que los benchmarks de la comunidad solo se envían después de que revises los datos y confirmes; no confirmes si no quieres que salga nada del Mac.',
            'Cifras: las velocidades del README las midió el autor en una RX 6700 XT de 12 GB; las tuyas variarán según el modelo, la longitud de contexto y la refrigeración.',
            'Alternativas: [LM Studio](/es/power-local-llm/lm-studio-review), [Ollama](/es/power-local-llm/ollama-review) y [Jan](/es/power-local-llm/jan-review) funcionan en muchos más equipos.',
          ],
          note: 'Cada punto es una afirmación del propio proyecto; ninguno se comprobó en una copia en funcionamiento.',
        },
        overview: {
          id: 'what-is-toshllm',
          title: '¿Qué es ToshLLM?',
          content: [
            '**ToshLLM es una app nativa en SwiftUI que incluye un motor llama.cpp modificado para que los Mac Intel con tarjetas gráficas AMD ejecuten modelos de lenguaje en la GPU.** El autor dice que los motores estándar producen salidas corruptas en GPU AMD dedicadas y leen los pesos del modelo con lentitud, y que sus parches corrigen ambas cosas. La app detecta tu hardware, estima el uso de memoria por modelo y recomienda los que caben, desde un catálogo curado o desde Hugging Face.',
            'Además del chat ofrece una API local compatible con OpenAI, un modo enrutador que carga el modelo que nombra cada petición, varios servidores a la vez, reparto entre varias GPU y eGPU, benchmarks, dictado con Whisper, entrada de imágenes y generación de imagen y vídeo en beta. El autor también menciona herramientas de agente, herramientas matemáticas opcionales y un cliente MCP.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Descarga la imagen de disco desde la página de versiones de GitHub, arrastra ToshLLM a Aplicaciones y ábrelo.**',
          ],
          columns: [
            'Opción',
            'Detalles',
          ],
          rows: [
            {
              'Opción': 'Descarga',
              Detalles: '[Versiones en GitHub](https://github.com/engeldlgado/toshllm/releases/latest): un .dmg; existe una compilación aparte sin AVX2 para Mac antiguos, según el README',
            },
            {
              'Opción': 'Instalación',
              Detalles: 'Autónoma; según el README no hacen falta Homebrew ni Python. Desde la 0.86.5 la app está firmada y notarizada por Apple',
            },
            {
              'Opción': 'Precio',
              Detalles: 'Gratis; las donaciones son opcionales, según el README',
            },
            {
              'Opción': 'Web',
              Detalles: '[toshllm.com](https://toshllm.com)',
            },
            {
              'Opción': 'Código fuente',
              Detalles: '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0',
            },
          ],
          note: 'La última versión leída fue la v0.89.0, publicada el 8 de diciembre de 2026. No se encontró una página de política de privacidad en el sitio.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones y modelos locales',
          content: [
            'La lista procede del README y del sitio; nada de ello se ha probado.',
          ],
          items: [
            '**Chat.** Conversaciones persistentes, Markdown, archivos adjuntos, entrada de imágenes y un indicador en vivo de tokens por segundo.',
            '**Modelos.** Un catálogo curado con estimaciones de memoria para tu hardware, búsqueda en Hugging Face y gestión de mezcla de expertos para modelos que no caben en la memoria gráfica.',
            '**API y servidores.** Una API compatible con OpenAI en 127.0.0.1:8080, modo enrutador y varios servidores a la vez, cada uno con sus modelos y GPU.',
            '**Agentes y MCP.** Herramientas para leer, editar y ejecutar archivos con permiso paso a paso, un entorno aislado de JavaScript y servidores MCP externos.',
            '**Audio.** Dictado con Whisper.cpp y un estudio de transcripción y subtítulos.',
            '**Creatividad (beta).** Generación local de imágenes y un modo de vídeo experimental; el README advierte de que unos segundos de vídeo tardan minutos.',
            '**Benchmarks.** Pruebas de velocidad por configuración con historial; la tabla del autor indica, por ejemplo, unos 61 tokens por segundo con Qwen3-8B Q4_K_M en una RX 6700 XT.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            'Propietarios de Mac Intel o equipos Hackintosh con GPU AMD que quieren modelos locales en la tarjeta gráfica.',
            'Personas que buscan una app gratuita de código abierto para Mac con una API local tipo OpenAI para otras herramientas.',
            'Aficionados que aceptan software beta y leen las notas de versión.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            'Velocidad y calidad de salida en tu Mac; PromptQuorum no probó nada y las cifras son del autor, de una RX 6700 XT.',
            'Si la «salida corrupta» de los motores estándar en tarjetas AMD sigue ocurriendo hoy; es una afirmación del autor.',
            'La seguridad de las herramientas de agente más allá del permiso paso a paso que describe el README.',
            'Los datos que se envían al compartir un benchmark; solo se leyó la descripción del sitio.',
            'Quién gestiona el proyecto: no se indica empresa, dirección ni país, y no se encontró política de privacidad.',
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
              App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Gratis; propietario',
              'Diferencia clave': 'App de chat de escritorio con motor propio y catálogo de modelos; código cerrado',
            },
            {
              App: '[Ollama](/es/power-local-llm/ollama-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Gratis; MIT',
              'Diferencia clave': 'Ejecutor y gestor de modelos locales con API; código abierto',
            },
            {
              App: '[Jan](/es/power-local-llm/jan-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Gratis; Apache 2.0 (variante)',
              'Diferencia clave': 'App de chat de escritorio de código abierto con modelos locales y MCP',
            },
          ],
          note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Qué Mac admite ToshLLM?',
              a: 'Según el README, Mac Intel con macOS 14 o posterior, una GPU AMD compatible con Metal y al menos 16 GB de RAM. Apple Silicon no figura como destino.',
            },
            {
              q: '¿Es gratis ToshLLM?',
              a: 'Sí, según el README y el sitio: tiene licencia GPL-3.0 y se puede usar gratis, con donaciones opcionales.',
            },
            {
              q: '¿Envía ToshLLM mis chats a algún sitio?',
              a: 'El README dice que los chats nunca salen del equipo y que no hay cuentas. El envío opcional de benchmarks manda datos al sitio del autor tras tu confirmación. PromptQuorum no comprobó el tráfico.',
            },
            {
              q: '¿Pueden usarlo otras herramientas?',
              a: 'El README describe una API compatible con OpenAI en 127.0.0.1:8080 a la que pueden conectarse asistentes de código como Cline o Continue; sus prompts fijos y grandes pueden ser lentos en GPU sin el kernel de atención de Metal.',
            },
            {
              q: '¿Es estable?',
              a: 'El autor la llama beta y «sólida para el uso diario», con asperezas. La última versión lista muchas correcciones; PromptQuorum no la ha probado.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'ToshLLM es una forma gratuita y con GPL-3.0 de ejecutar modelos locales en la tarjeta gráfica de un Mac Intel con hardware AMD, con chat, API compatible con OpenAI, MCP y dictado con Whisper. La pega es su destino tan estrecho, la etiqueta beta, unas cifras de velocidad de la tarjeta del propio autor, un único mantenedor sin país indicado y la ausencia de pruebas de PromptQuorum. Encaja con propietarios de esos Mac antiguos que aceptan software beta y revisan cada permiso de agente; los demás estarán mejor con las alternativas, que funcionan en más equipos.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio de ToshLLM](https://toshllm.com) — resumen, documentación, páginas de contribución y apoyo, leídas el 25 de diciembre de 2026',
            '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, requisitos, licencia y commits, leídos el 25 de diciembre de 2026',
            '[Versión v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — cambios, publicada el 8 de diciembre de 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[LM Studio](/es/power-local-llm/lm-studio-review) — app de chat de escritorio con motor propio y catálogo de modelos.',
            '[Ollama](/es/power-local-llm/ollama-review) — ejecutor y gestor de modelos locales con API.',
            '[Jan](/es/power-local-llm/jan-review) — app de chat de escritorio de código abierto con modelos locales y MCP.',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM Review : IA locale pour Mac Intel et GPU AMD',
      seoTitle: 'ToshLLM Review : IA locale pour Mac Intel et GPU AMD',
      intro: 'ToshLLM est une application macOS native, gratuite et sous licence GPL-3.0, qui exécute des modèles de langage ouverts sur des Mac Intel équipés de cartes graphiques AMD grâce à une version modifiée de llama.cpp. Cet avis s’appuie sur le [site officiel](https://toshllm.com), le [dépôt GitHub](https://github.com/engeldlgado/toshllm) et ses [notes de version](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0), lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé ToshLLM, et les vitesses citées sont celles de l’auteur.',
      metaDescription: 'Avis ToshLLM : appli macOS gratuite pour LLM locaux sur Mac Intel avec GPU AMD, avec chat, API type OpenAI et MCP. Bêta ; vitesses de l’auteur.',
      twitterDescription: 'Avis ToshLLM : appli macOS gratuite sous GPL-3.0 qui exécute des LLM locaux sur Mac Intel avec GPU AMD. Prérequis, statut bêta et ce que l’auteur n’a pas démontré.',
      audience: 'Propriétaires de Mac Intel ou de machines Hackintosh avec carte graphique AMD qui veulent savoir ce que demande ToshLLM, ce qu’il offre et ce qui n’est pas vérifié.',
      readTime: '6 min de lecture',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'avis ToshLLM',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLM est une appli macOS native gratuite qui exécute des modèles de langage ouverts sur des Mac Intel avec cartes graphiques AMD, avec chat, API locale type OpenAI et outils MCP.** **Selon son auteur, c’est un logiciel en bêta qui demande macOS 14 ou plus, un GPU AMD compatible Metal et au moins 16 Go de RAM.**',
      quickAnswerTop: {
        fr: {
          question: 'ToshLLM fonctionne-t-il sur les Mac Apple Silicon ?',
          answer: 'Les prérequis ne citent que des Mac Intel avec un GPU AMD compatible Metal ; Apple Silicon n’est donc pas indiqué comme cible. PromptQuorum ne l’a testé sur aucun Mac.',
          bullets: [
            'Demande macOS 14 ou plus et 16 Go de RAM ; 32 Go sont recommandés pour les modèles de classe 35B, d’après le README.',
            'Propose une API compatible OpenAI sur 127.0.0.1:8080, avec accès facultatif depuis le réseau local.',
            'L’auteur la dit bêta ; ses chiffres de vitesse viennent de sa propre RX 6700 XT.',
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
          label: 'Avant d’installer ToshLLM',
          anchor: 'before-you-install',
        },
        {
          label: 'Qu’est-ce que ToshLLM ?',
          anchor: 'what-is-toshllm',
        },
        {
          label: 'Où l’obtenir',
          anchor: 'get-it',
        },
        {
          label: 'Fonctions et modèles locaux',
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
              text: 'ToshLLM est une appli Mac qui permet à d’anciens Mac Intel avec carte graphique AMD d’exécuter des modèles de langage locaux, ce que les outils courants font mal selon son auteur.',
            },
            {
              type: 'plain-terms',
              text: 'Vous téléchargez une image disque, ouvrez l’appli, et elle détecte votre carte graphique et propose des modèles qui tiennent dans sa mémoire.',
            },
          ],
          items: [
            'Version : la v0.89.0 a été publiée le 8 décembre 2026 et le dernier commit lu date du 7 décembre 2026 ; l’avertissement de projet inactif ne s’applique donc pas.',
            'Licence : GPL-3.0, d’après le dépôt.',
            'Prérequis : macOS 14 ou plus, un Mac Intel avec GPU AMD compatible Metal, 16 Go de RAM ou plus.',
            'Extras : outils d’agent avec autorisation étape par étape, client MCP, dictée Whisper et génération d’images en bêta.',
            'Auteur : une personne ; ni société ni pays ne sont indiqués, donc aucun drapeau de siège n’est affiché.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'D’après le site officiel, le dépôt et ses notes de version, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé ToshLLM ; les chiffres de vitesse de l’auteur ne sont pas vérifiés ici.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Avant d’installer ToshLLM',
          content: '**Cinq points à régler avant l’installation : votre matériel, le statut bêta, ce que les outils d’agent peuvent faire, le partage facultatif de benchmarks et l’origine des chiffres de vitesse.**',
          items: [
            'Matériel : les [prérequis](https://github.com/engeldlgado/toshllm#requirements) indiquent macOS 14 ou plus, un Mac Intel avec GPU AMD compatible Metal et 16 Go de RAM ou plus. Les propriétaires de Mac Apple Silicon devraient regarder les alternatives ci-dessous.',
            'Statut : le README qualifie ToshLLM de bêta, « solide pour un usage quotidien » avec d’éventuelles aspérités ; plusieurs fonctions comme Dynamic MoE, la génération vidéo et la sauvegarde du cache sont encore listées en test.',
            'Outils d’agent : d’après le README, le modèle peut lire, modifier et exécuter des fichiers et des commandes, avec une autorisation à chaque étape, et utiliser les outils de serveurs MCP que vous connectez. Examinez chaque demande avant de l’approuver.',
            'Partage : la [page de contribution](https://toshllm.com/contribute) indique que les benchmarks communautaires ne sont envoyés qu’après que vous avez examiné les données et confirmé ; ne confirmez pas si rien ne doit quitter le Mac.',
            'Chiffres : les vitesses du README ont été mesurées par l’auteur sur une RX 6700 XT de 12 Go ; les vôtres varieront selon le modèle, la longueur de contexte et le refroidissement.',
            'Alternatives : [LM Studio](/fr/power-local-llm/lm-studio-review), [Ollama](/fr/power-local-llm/ollama-review) et [Jan](/fr/power-local-llm/jan-review) fonctionnent sur beaucoup plus de machines.',
          ],
          note: 'Chaque point est une déclaration du projet lui-même ; aucun n’a été vérifié sur une copie en fonctionnement.',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'Qu’est-ce que ToshLLM ?',
          content: [
            '**ToshLLM est une appli native SwiftUI qui embarque un moteur llama.cpp modifié pour que les Mac Intel avec cartes graphiques AMD exécutent des modèles de langage sur le GPU.** L’auteur affirme que les moteurs standard produisent des sorties corrompues sur les GPU AMD dédiés et lisent lentement les poids du modèle, et que ses correctifs règlent les deux problèmes. L’appli détecte votre matériel, estime l’usage mémoire par modèle et recommande ceux qui conviennent, depuis un catalogue sélectionné ou depuis Hugging Face.',
            'Au-delà du chat, elle propose une API locale compatible OpenAI, un mode routeur qui charge le modèle nommé par chaque requête, plusieurs serveurs à la fois, la répartition sur plusieurs GPU et eGPU, des benchmarks, la dictée Whisper, l’entrée d’images et la génération d’images et de vidéo en bêta. L’auteur mentionne aussi des outils d’agent, des outils de calcul facultatifs et un client MCP.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          content: [
            '**Téléchargez l’image disque depuis la page des versions GitHub, glissez ToshLLM dans Applications et ouvrez-le.**',
          ],
          columns: [
            'Option',
            'Détails',
          ],
          rows: [
            {
              Option: 'Téléchargement',
              'Détails': '[Versions GitHub](https://github.com/engeldlgado/toshllm/releases/latest) : un .dmg ; une version distincte sans AVX2 existe pour les anciens Mac, d’après le README',
            },
            {
              Option: 'Installation',
              'Détails': 'Autonome ; d’après le README, ni Homebrew ni Python ne sont nécessaires. Depuis la 0.86.5, l’appli est signée et notarisée par Apple',
            },
            {
              Option: 'Prix',
              'Détails': 'Gratuit ; les dons sont facultatifs, d’après le README',
            },
            {
              Option: 'Site web',
              'Détails': '[toshllm.com](https://toshllm.com)',
            },
            {
              Option: 'Code source',
              'Détails': '[GitHub : engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0',
            },
          ],
          note: 'La dernière version lue était la v0.89.0, publiée le 8 décembre 2026. Aucune page de politique de confidentialité n’a été trouvée sur le site.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions et modèles locaux',
          content: [
            'La liste vient du README et du site ; rien n’a été testé.',
          ],
          items: [
            '**Chat.** Conversations persistantes, Markdown, pièces jointes, entrée d’images et affichage en direct des jetons par seconde.',
            '**Modèles.** Un catalogue sélectionné avec estimations de mémoire pour votre matériel, la recherche Hugging Face et la gestion des mélanges d’experts pour les modèles qui ne tiennent pas dans la mémoire graphique.',
            '**API et serveurs.** Une API compatible OpenAI sur 127.0.0.1:8080, un mode routeur et plusieurs serveurs à la fois, chacun avec ses modèles et son GPU.',
            '**Agents et MCP.** Outils pour lire, modifier et exécuter des fichiers avec autorisation étape par étape, un bac à sable JavaScript et des serveurs MCP externes.',
            '**Audio.** Dictée Whisper.cpp et un studio de transcription et de sous-titres.',
            '**Création (bêta).** Génération d’images locale et mode vidéo expérimental ; le README prévient que quelques secondes de vidéo prennent des minutes.',
            '**Benchmarks.** Tests de vitesse par configuration avec historique ; le tableau de l’auteur indique par exemple environ 61 jetons par seconde avec Qwen3-8B Q4_K_M sur une RX 6700 XT.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            'Les propriétaires de Mac Intel ou de Hackintosh avec GPU AMD qui veulent des modèles locaux sur la carte graphique.',
            'Les personnes qui cherchent une appli Mac gratuite et ouverte avec une API locale type OpenAI pour d’autres outils.',
            'Les bricoleurs qui acceptent un logiciel en bêta et lisent les notes de version.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            'Vitesse et qualité de sortie sur votre Mac ; PromptQuorum n’a rien testé et les chiffres viennent de l’auteur, sur une RX 6700 XT.',
            'Si la « sortie corrompue » des moteurs standard sur les cartes AMD existe encore aujourd’hui ; c’est une affirmation de l’auteur.',
            'La sécurité des outils d’agent au-delà de l’autorisation étape par étape décrite par le README.',
            'Les données envoyées lors du partage d’un benchmark ; seule la description du site a été lue.',
            'Qui mène le projet : ni société, ni adresse, ni pays ne sont indiqués, et aucune politique de confidentialité n’a été trouvée.',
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
              Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Gratuit ; propriétaire',
              'Différence principale': 'Appli de chat de bureau avec moteur propre et catalogue de modèles ; code fermé',
            },
            {
              Application: '[Ollama](/fr/power-local-llm/ollama-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Gratuit ; MIT',
              'Différence principale': 'Exécuteur et gestionnaire de modèles locaux avec API ; open source',
            },
            {
              Application: '[Jan](/fr/power-local-llm/jan-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Gratuit ; Apache 2.0 (variante)',
              'Différence principale': 'Appli de chat de bureau open source avec modèles locaux et MCP',
            },
          ],
          note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Quels Mac ToshLLM prend-il en charge ?',
              a: 'D’après le README, les Mac Intel sous macOS 14 ou plus avec un GPU AMD compatible Metal et au moins 16 Go de RAM. Apple Silicon n’est pas cité comme cible.',
            },
            {
              q: 'ToshLLM est-il gratuit ?',
              a: 'Oui, d’après le README et le site : il est sous GPL-3.0 et gratuit, avec des dons facultatifs.',
            },
            {
              q: 'ToshLLM envoie-t-il mes conversations quelque part ?',
              a: 'Le README dit que les conversations ne quittent jamais la machine et qu’il n’y a pas de comptes. Le partage facultatif de benchmarks envoie des données au site de l’auteur après votre confirmation. PromptQuorum n’a pas vérifié le trafic.',
            },
            {
              q: 'D’autres outils peuvent-ils l’utiliser ?',
              a: 'Le README décrit une API compatible OpenAI sur 127.0.0.1:8080 à laquelle des assistants de code comme Cline ou Continue peuvent se connecter ; leurs gros prompts fixes peuvent être lents sur les GPU sans le noyau d’attention Metal.',
            },
            {
              q: 'Est-il stable ?',
              a: 'L’auteur le dit bêta et « solide pour un usage quotidien », avec des aspérités. La dernière version liste de nombreux correctifs ; PromptQuorum ne l’a pas testé.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'ToshLLM est un moyen gratuit, sous GPL-3.0, de faire tourner des modèles locaux sur la carte graphique d’un Mac Intel équipé AMD, avec chat, API compatible OpenAI, MCP et dictée Whisper. Le revers : une cible étroite, l’étiquette bêta, des chiffres de vitesse issus de la carte de l’auteur, un seul mainteneur sans pays indiqué et aucun test de PromptQuorum. Il convient aux propriétaires de ces anciens Mac qui acceptent un logiciel en bêta et examinent chaque autorisation d’agent ; les autres seront mieux servis par les alternatives, qui tournent sur plus de machines.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site ToshLLM](https://toshllm.com) — présentation, documentation, pages contribution et soutien, lues le 25 décembre 2026',
            '[GitHub : engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, prérequis, licence et commits, lus le 25 décembre 2026',
            '[Version v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — changements, publiée le 8 décembre 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'À lire aussi',
          items: [
            '[LM Studio](/fr/power-local-llm/lm-studio-review) — appli de chat de bureau avec moteur propre et catalogue de modèles.',
            '[Ollama](/fr/power-local-llm/ollama-review) — exécuteur et gestionnaire de modèles locaux avec API.',
            '[Jan](/fr/power-local-llm/jan-review) — appli de chat de bureau open source avec modèles locaux et MCP.',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM レビュー: AMD搭載Intel Mac向けローカルAI',
      seoTitle: 'ToshLLM レビュー: AMD搭載Intel Mac向けローカルAI',
      intro: 'ToshLLMは、AMDグラフィックスカードを搭載したIntel Mac上で、改変版llama.cppを使ってオープンな言語モデルを動かす、無料のGPL-3.0ライセンスのネイティブmacOSアプリです。このレビューは、2026年12月25日に確認した[公式サイト](https://toshllm.com)、[GitHubリポジトリ](https://github.com/engeldlgado/toshllm)、[リリースノート](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0)に基づいています。PromptQuorumはToshLLMをインストールもテストもしておらず、記載の速度は開発者自身の数値です。',
      metaDescription: 'ToshLLMレビュー: AMD GPU搭載Intel Mac向けの無料macOSアプリ。チャット、OpenAI互換API、MCPに対応するベータ版。速度は開発者の数値です。',
      twitterDescription: 'ToshLLMレビュー: AMD GPU搭載Intel Macでローカルモデルを動かす無料のGPL-3.0 macOSアプリ。要件、ベータ状態、開発者が示していない点。',
      audience: 'AMDグラフィックスカード搭載のIntel MacやHackintoshを使っていて、ToshLLMの要件、機能、未確認の点を知りたい読者向けです。',
      readTime: '6分で読める',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ToshLLM レビュー',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLMは、AMDグラフィックスカード搭載のIntel Mac上でオープンな言語モデルを動かす無料のネイティブmacOSアプリで、チャット、ローカルのOpenAI互換API、MCPツールを備えます。** **開発者によるとベータ版で、macOS 14以降、Metal対応のAMD GPU、16 GB以上のRAMが必要です。**',
      quickAnswerTop: {
        ja: {
          question: 'ToshLLMはApple SiliconのMacで動きますか?',
          answer: '要件に挙がっているのはMetal対応のAMD GPUを搭載したIntel Macだけで、Apple Siliconは対象として記載されていません。PromptQuorumはどのMacでもテストしていません。',
          bullets: [
            'macOS 14以降と16 GBのRAMが必要で、READMEでは35Bクラスのモデルに32 GBが推奨されています。',
            '127.0.0.1:8080でOpenAI互換APIを提供し、ローカルネットワークからのアクセスも任意で設定できます。',
            '開発者はベータ版としており、速度の数値は開発者自身のRX 6700 XTによるものです。',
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
          label: 'ToshLLMをインストールする前に',
          anchor: 'before-you-install',
        },
        {
          label: 'ToshLLMとは?',
          anchor: 'what-is-toshllm',
        },
        {
          label: '入手方法',
          anchor: 'get-it',
        },
        {
          label: '機能とローカルモデル',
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
              text: 'ToshLLMは、AMDグラフィックスカードを搭載した古いIntel Macでローカルの言語モデルを動かせるようにするMacアプリで、開発者によれば一般的なツールはこの構成が苦手です。',
            },
            {
              type: 'plain-terms',
              text: 'ディスクイメージをダウンロードしてアプリを開くと、グラフィックスカードを検出し、そのメモリに収まるモデルを提案します。',
            },
          ],
          items: [
            'リリース: v0.89.0は2026年12月8日に公開され、確認した最新のコミットは2026年12月7日付のため、更新停止の警告は表示しません。',
            'ライセンス: リポジトリによればGPL-3.0です。',
            '要件: macOS 14以降、Metal対応のAMD GPUを搭載したIntel Mac、16 GB以上のRAM。',
            '追加機能: ステップごとに許可を求めるエージェントツール、MCPクライアント、Whisperによる音声入力、ベータ版の画像生成。',
            '開発者: 個人で、会社名も国も記載がないため、所在国の旗は表示しません。',
          ],
          callouts: [
            {
              type: 'note',
              text: '2026年12月25日に確認した公式サイト、リポジトリ、リリースノートに基づいています。PromptQuorumはToshLLMをインストールもテストもしていないため、開発者の速度の数値は検証していません。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'ToshLLMをインストールする前に',
          content: '**インストール前に決めておく5点は、ハードウェア、ベータ版であること、エージェントツールにできること、任意のベンチマーク共有、速度の数値の出所です。**',
          items: [
            'ハードウェア: [要件](https://github.com/engeldlgado/toshllm#requirements)には、macOS 14以降、Metal対応のAMD GPUを搭載したIntel Mac、16 GB以上のRAMが挙げられています。Apple SiliconのMacをお使いの方は、下の代替を確認してください。',
            '状態: READMEはToshLLMをベータ版で「日常使用に十分安定」としつつ粗い部分があり得ると述べ、Dynamic MoE、動画生成、キャッシュ保存などはまだテスト中と記しています。',
            'エージェントツール: READMEによると、モデルはファイルやコマンドの読み取り、編集、実行をステップごとの許可つきで行え、接続したMCPサーバーのツールも使えます。承認する前に各リクエストを確認してください。',
            '共有: [コントリビュートのページ](https://toshllm.com/contribute)によれば、コミュニティのベンチマークはデータを確認して承認した後にのみ送信されます。Macの外に何も出したくない場合は承認しないでください。',
            '数値: READMEの速度は開発者が12 GBのRX 6700 XTで測ったもので、お使いの環境ではモデル、コンテキスト長、冷却によって異なります。',
            '代替: [LM Studio](/ja/power-local-llm/lm-studio-review)、[Ollama](/ja/power-local-llm/ollama-review)、[Jan](/ja/power-local-llm/jan-review)は、はるかに多くのマシンで動きます。',
          ],
          note: '各項目はプロジェクト自身の説明であり、動作中のコピーでは確認していません。',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'ToshLLMとは?',
          content: [
            '**ToshLLMは、改変版llama.cppエンジンを同梱したネイティブSwiftUIアプリで、AMDグラフィックスカード搭載のIntel MacがGPUで言語モデルを動かせるようにします。** 開発者は、標準のエンジンではAMDの単体GPUで出力が壊れ、モデルの重みの読み込みも遅いが、自分のパッチで両方が解消されると述べています。アプリはハードウェアを検出し、モデルごとのメモリ使用量を見積もり、厳選カタログまたはHugging Faceから収まるモデルを推奨します。',
            'チャットのほかに、ローカルのOpenAI互換API、リクエストが指名したモデルを読み込むルーターモード、複数サーバーの同時実行、複数GPUやeGPUへの分割、ベンチマーク、Whisperによる音声入力、画像入力、ベータ版の画像・動画生成があります。開発者はエージェントツール、任意の数学ツール、MCPクライアントも挙げています。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**GitHubのリリースページからディスクイメージをダウンロードし、ToshLLMをアプリケーションにドラッグして開きます。**',
          ],
          columns: [
            '項目',
            '内容',
          ],
          rows: [
            {
              '項目': 'ダウンロード',
              '内容': '[GitHubのリリース](https://github.com/engeldlgado/toshllm/releases/latest): .dmg。READMEによれば、古いMac向けにAVX2なしの別ビルドがあります',
            },
            {
              '項目': 'インストール',
              '内容': 'READMEによれば自己完結型で、HomebrewもPythonも不要です。0.86.5以降、アプリはAppleの署名と公証を受けています',
            },
            {
              '項目': '価格',
              '内容': '無料。READMEによれば寄付は任意です',
            },
            {
              '項目': '公式サイト',
              '内容': '[toshllm.com](https://toshllm.com)',
            },
            {
              '項目': 'ソースコード',
              '内容': '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm)、GPL-3.0',
            },
          ],
          note: '確認した最新リリースは2026年12月8日公開のv0.89.0です。サイトにプライバシーポリシーのページは見つかりませんでした。',
        },
        features: {
          id: 'key-features',
          title: '機能とローカルモデル',
          content: [
            '以下の一覧はREADMEとサイトに基づくもので、いずれもテストしていません。',
          ],
          items: [
            '**チャット。** 永続的な会話、Markdown、ファイル添付、画像入力、リアルタイムのトークン毎秒表示。',
            '**モデル。** お使いのハードウェア向けのメモリ見積もり付きの厳選カタログ、Hugging Face検索、グラフィックスメモリに収まらないモデル向けのMixture-of-Experts対応。',
            '**APIとサーバー。** 127.0.0.1:8080のOpenAI互換API、ルーターモード、モデルとGPUを別々に割り当てた複数サーバーの同時実行。',
            '**エージェントとMCP。** ステップごとの許可つきでファイルを読み取り・編集・実行するツール、JavaScriptサンドボックス、外部MCPサーバー。',
            '**音声。** Whisper.cppによる音声入力と、文字起こし・字幕スタジオ。',
            '**クリエイティブ(ベータ)。** ローカルの画像生成と実験的な動画モード。READMEは、数秒の動画に数分かかると警告しています。',
            '**ベンチマーク。** 構成ごとの速度テストと履歴。開発者の表には、RX 6700 XTでQwen3-8B Q4_K_Mの生成が約61トークン毎秒と記載されています。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            'AMD GPU搭載のIntel MacやHackintoshで、グラフィックスカード上のローカルモデルを使いたい人。',
            '他のツール向けにローカルのOpenAI互換APIを備えた、無料でソース公開のMacアプリを探している人。',
            'ベータ版を受け入れ、リリースノートを読む人。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            'お使いのMacでの速度と出力品質。PromptQuorumはテストしておらず、数値は開発者のRX 6700 XTによるものです。',
            '標準エンジンがAMDカードで「出力が壊れる」問題が現在も当てはまるか。これは開発者の主張です。',
            'READMEが述べるステップごとの許可以外の、エージェントツールの安全性。',
            'ベンチマーク共有時に送信されるデータ。サイトの説明のみ確認しました。',
            'プロジェクトの運営者。会社名、住所、国の記載はなく、プライバシーポリシーも見つかりませんでした。',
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
              'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
              '対応環境': 'Mac、Windows、Linux',
              '価格 / ライセンス': '無料、プロプライエタリ',
              '主な違い': '独自エンジンとモデルカタログを持つデスクトップチャットアプリ(クローズドソース)',
            },
            {
              'アプリ': '[Ollama](/ja/power-local-llm/ollama-review)',
              '対応環境': 'Mac、Windows、Linux',
              '価格 / ライセンス': '無料、MIT',
              '主な違い': 'APIを備えたローカルモデルの実行・管理ツール(オープンソース)',
            },
            {
              'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
              '対応環境': 'Mac、Windows、Linux',
              '価格 / ライセンス': '無料、Apache 2.0(変種)',
              '主な違い': 'ローカルモデルとMCPに対応するオープンソースのデスクトップチャットアプリ',
            },
          ],
          note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'ToshLLMはどのMacに対応していますか?',
              a: 'READMEによれば、macOS 14以降で、Metal対応のAMD GPUと16 GB以上のRAMを備えたIntel Macです。Apple Siliconは対象として挙げられていません。',
            },
            {
              q: 'ToshLLMは無料ですか?',
              a: 'はい。READMEとサイトによれば、GPL-3.0で無料で使え、寄付は任意です。',
            },
            {
              q: 'ToshLLMは会話をどこかに送りますか?',
              a: 'READMEには、会話はマシンの外に出ず、アカウントも不要と記載されています。任意のベンチマーク共有では、承認後に開発者のサイトへデータが送られます。PromptQuorumは通信を確認していません。',
            },
            {
              q: '他のツールから使えますか?',
              a: 'READMEは127.0.0.1:8080のOpenAI互換APIを説明しており、ClineやContinueなどのコーディングアシスタントが接続できます。それらの大きな固定プロンプトは、Metalアテンションカーネルのない GPU では遅くなることがあります。',
            },
            {
              q: '安定していますか?',
              a: '開発者はベータ版で「日常使用に十分安定」だが粗い部分があるとしています。最新リリースには多くの修正が記載されていますが、PromptQuorumはテストしていません。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'ToshLLMは、AMDハードウェアを搭載したIntel Macのグラフィックスカードでローカルモデルを動かす、無料のGPL-3.0の方法で、チャット、OpenAI互換API、MCP、Whisper音声入力を備えます。注意点は、対象が狭いこと、ベータ版であること、速度の数値が開発者自身のカードによること、国の記載がない個人のメンテナーであること、PromptQuorumのテストがないことです。ベータ版を受け入れ、エージェントの許可を一つずつ確認できる、これらの古いMacの所有者向けです。それ以外の方は、より多くのマシンで動く代替のほうが向いています。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[ToshLLMサイト](https://toshllm.com) — 概要、ドキュメント、コントリビュートとサポートのページ(2026年12月25日確認)',
            '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README、要件、ライセンス、コミット(2026年12月25日確認)',
            '[リリースv0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — 変更内容(2026年12月8日公開)',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[LM Studio](/ja/power-local-llm/lm-studio-review) — 独自エンジンとモデルカタログを持つデスクトップチャットアプリ。',
            '[Ollama](/ja/power-local-llm/ollama-review) — APIを備えたローカルモデルの実行・管理ツール。',
            '[Jan](/ja/power-local-llm/jan-review) — ローカルモデルとMCPに対応するオープンソースのデスクトップチャットアプリ。',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM Review: IA local para Macs Intel com GPU AMD',
      seoTitle: 'ToshLLM Review: IA local para Macs Intel com GPU AMD',
      intro: 'O ToshLLM é um app nativo de macOS, gratuito e com licença GPL-3.0, que roda modelos de linguagem abertos em Macs Intel com placas de vídeo AMD usando uma versão modificada do llama.cpp. Esta análise se baseia no [site oficial](https://toshllm.com), no [repositório do GitHub](https://github.com/engeldlgado/toshllm) e nas [notas de versão](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0), lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o ToshLLM, e as velocidades citadas são do próprio autor.',
      metaDescription: 'Análise do ToshLLM: app gratuito de macOS para LLMs locais em Macs Intel com GPU AMD, com chat, API estilo OpenAI e MCP. Beta; velocidades do autor.',
      twitterDescription: 'Análise do ToshLLM: app gratuito de macOS com GPL-3.0 que roda LLMs locais em Macs Intel com GPU AMD. Requisitos, status beta e o que o autor não demonstrou.',
      audience: 'Donos de Macs Intel ou máquinas Hackintosh com placa de vídeo AMD que querem saber o que o ToshLLM exige, o que oferece e o que não foi verificado.',
      readTime: '6 min de leitura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'análise do ToshLLM',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**O ToshLLM é um app nativo gratuito de macOS que roda modelos de linguagem abertos em Macs Intel com placas de vídeo AMD, com chat, API local estilo OpenAI e ferramentas MCP.** **Segundo o autor, é software beta e exige macOS 14 ou mais recente, uma GPU AMD compatível com Metal e pelo menos 16 GB de RAM.**',
      quickAnswerTop: {
        pt: {
          question: 'O ToshLLM roda em Macs com Apple Silicon?',
          answer: 'Os requisitos citam apenas Macs Intel com uma GPU AMD compatível com Metal, então Apple Silicon não aparece como alvo. A PromptQuorum não testou em nenhum Mac.',
          bullets: [
            'Exige macOS 14 ou mais recente e 16 GB de RAM; para modelos da classe 35B recomendam-se 32 GB, segundo o README.',
            'Oferece uma API compatível com OpenAI em 127.0.0.1:8080, com acesso opcional pela rede local.',
            'O autor o chama de beta; os números de velocidade vêm da própria RX 6700 XT dele.',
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
          label: 'Antes de instalar o ToshLLM',
          anchor: 'before-you-install',
        },
        {
          label: 'O que é o ToshLLM?',
          anchor: 'what-is-toshllm',
        },
        {
          label: 'Como obter',
          anchor: 'get-it',
        },
        {
          label: 'Recursos e modelos locais',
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
              text: 'O ToshLLM é um app para Mac que permite a Macs Intel antigos com placa de vídeo AMD rodar modelos de linguagem locais, algo que as ferramentas comuns fazem mal segundo o autor.',
            },
            {
              type: 'plain-terms',
              text: 'Você baixa uma imagem de disco, abre o app, e ele detecta sua placa de vídeo e sugere modelos que cabem na memória dela.',
            },
          ],
          items: [
            'Versão: a v0.89.0 foi publicada em 8 de dezembro de 2026 e o último commit lido é de 7 de dezembro de 2026, então o aviso de projeto parado não se aplica.',
            'Licença: GPL-3.0, segundo o repositório.',
            'Requisitos: macOS 14 ou mais recente, um Mac Intel com GPU AMD compatível com Metal e 16 GB de RAM ou mais.',
            'Extras: ferramentas de agente com permissão a cada passo, cliente MCP, ditado com Whisper e geração de imagens em beta.',
            'Autor: uma pessoa; não há empresa nem país indicados, por isso nenhuma bandeira de sede é exibida.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Com base no site oficial, no repositório e nas notas de versão, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o ToshLLM, então os números de velocidade do autor não são verificados aqui.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar o ToshLLM',
          content: '**Cinco pontos para resolver antes de instalar: seu hardware, o status beta, o que as ferramentas de agente podem fazer, o envio opcional de benchmarks e a origem dos números de velocidade.**',
          items: [
            'Hardware: os [requisitos](https://github.com/engeldlgado/toshllm#requirements) listam macOS 14 ou mais recente, um Mac Intel com GPU AMD compatível com Metal e 16 GB de RAM ou mais. Quem tem um Mac com Apple Silicon deve olhar as alternativas abaixo.',
            'Status: o README chama o ToshLLM de beta e «sólido para o uso diário», com possíveis arestas; vários recursos, como Dynamic MoE, geração de vídeo e gravação de cache, ainda aparecem como em teste.',
            'Ferramentas de agente: segundo o README, o modelo pode ler, editar e executar arquivos e comandos, com permissão a cada passo, e usar ferramentas de servidores MCP que você conectar. Revise cada pedido antes de aprovar.',
            'Envio: a [página de contribuição](https://toshllm.com/contribute) diz que benchmarks da comunidade só são enviados depois que você revisa os dados e confirma; não confirme se não quiser que nada saia do Mac.',
            'Números: as velocidades do README foram medidas pelo autor em uma RX 6700 XT de 12 GB; as suas variarão conforme o modelo, o tamanho do contexto e a refrigeração.',
            'Alternativas: [LM Studio](/pt/power-local-llm/lm-studio-review), [Ollama](/pt/power-local-llm/ollama-review) e [Jan](/pt/power-local-llm/jan-review) rodam em muito mais máquinas.',
          ],
          note: 'Cada ponto é uma afirmação do próprio projeto; nenhum foi verificado em uma cópia em execução.',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'O que é o ToshLLM?',
          content: [
            '**O ToshLLM é um app nativo em SwiftUI que traz um motor llama.cpp modificado para que Macs Intel com placas de vídeo AMD rodem modelos de linguagem na GPU.** O autor diz que os motores padrão produzem saída corrompida em GPUs AMD dedicadas e leem os pesos do modelo devagar, e que seus patches corrigem os dois problemas. O app detecta seu hardware, estima o uso de memória por modelo e recomenda os que cabem, a partir de um catálogo curado ou do Hugging Face.',
            'Além do chat, oferece uma API local compatível com OpenAI, um modo roteador que carrega o modelo citado em cada pedido, vários servidores ao mesmo tempo, divisão entre várias GPUs e eGPUs, benchmarks, ditado com Whisper, entrada de imagens e geração de imagem e vídeo em beta. O autor também cita ferramentas de agente, ferramentas matemáticas opcionais e um cliente MCP.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**Baixe a imagem de disco na página de versões do GitHub, arraste o ToshLLM para Aplicativos e abra.**',
          ],
          columns: [
            'Opção',
            'Detalhes',
          ],
          rows: [
            {
              'Opção': 'Download',
              Detalhes: '[Versões no GitHub](https://github.com/engeldlgado/toshllm/releases/latest): um .dmg; há uma versão separada sem AVX2 para Macs antigos, segundo o README',
            },
            {
              'Opção': 'Instalação',
              Detalhes: 'Autônoma; segundo o README, não são necessários Homebrew nem Python. Desde a 0.86.5 o app é assinado e notarizado pela Apple',
            },
            {
              'Opção': 'Preço',
              Detalhes: 'Gratuito; doações são opcionais, segundo o README',
            },
            {
              'Opção': 'Site',
              Detalhes: '[toshllm.com](https://toshllm.com)',
            },
            {
              'Opção': 'Código-fonte',
              Detalhes: '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0',
            },
          ],
          note: 'A última versão lida foi a v0.89.0, publicada em 8 de dezembro de 2026. Nenhuma página de política de privacidade foi encontrada no site.',
        },
        features: {
          id: 'key-features',
          title: 'Recursos e modelos locais',
          content: [
            'A lista vem do README e do site; nada disso foi testado.',
          ],
          items: [
            '**Chat.** Conversas persistentes, Markdown, anexos, entrada de imagens e um indicador ao vivo de tokens por segundo.',
            '**Modelos.** Um catálogo curado com estimativas de memória para o seu hardware, busca no Hugging Face e tratamento de mistura de especialistas para modelos que não cabem na memória gráfica.',
            '**API e servidores.** Uma API compatível com OpenAI em 127.0.0.1:8080, modo roteador e vários servidores ao mesmo tempo, cada um com seus modelos e GPU.',
            '**Agentes e MCP.** Ferramentas para ler, editar e executar arquivos com permissão a cada passo, um ambiente isolado de JavaScript e servidores MCP externos.',
            '**Áudio.** Ditado com Whisper.cpp e um estúdio de transcrição e legendas.',
            '**Criação (beta).** Geração local de imagens e um modo de vídeo experimental; o README avisa que poucos segundos de vídeo levam minutos.',
            '**Benchmarks.** Testes de velocidade por configuração com histórico; a tabela do autor lista, por exemplo, cerca de 61 tokens por segundo com Qwen3-8B Q4_K_M em uma RX 6700 XT.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            'Donos de Macs Intel ou Hackintosh com GPU AMD que querem modelos locais na placa de vídeo.',
            'Pessoas que buscam um app gratuito e aberto para Mac com uma API local estilo OpenAI para outras ferramentas.',
            'Entusiastas que aceitam software beta e leem as notas de versão.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            'Velocidade e qualidade de saída no seu Mac; a PromptQuorum não testou nada e os números são do autor, de uma RX 6700 XT.',
            'Se a «saída corrompida» dos motores padrão em placas AMD ainda ocorre hoje; é uma afirmação do autor.',
            'A segurança das ferramentas de agente além da permissão a cada passo descrita no README.',
            'Os dados enviados ao compartilhar um benchmark; só a descrição do site foi lida.',
            'Quem mantém o projeto: não há empresa, endereço nem país indicados, e nenhuma política de privacidade foi encontrada.',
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
              App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Gratuito; proprietário',
              'Principal diferença': 'App de chat para desktop com motor próprio e catálogo de modelos; código fechado',
            },
            {
              App: '[Ollama](/pt/power-local-llm/ollama-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Gratuito; MIT',
              'Principal diferença': 'Executor e gerenciador de modelos locais com API; código aberto',
            },
            {
              App: '[Jan](/pt/power-local-llm/jan-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Gratuito; Apache 2.0 (variante)',
              'Principal diferença': 'App de chat para desktop de código aberto com modelos locais e MCP',
            },
          ],
          note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'Quais Macs o ToshLLM suporta?',
              a: 'Segundo o README, Macs Intel com macOS 14 ou mais recente, uma GPU AMD compatível com Metal e pelo menos 16 GB de RAM. Apple Silicon não é citado como alvo.',
            },
            {
              q: 'O ToshLLM é gratuito?',
              a: 'Sim, segundo o README e o site: tem licença GPL-3.0 e uso gratuito, com doações opcionais.',
            },
            {
              q: 'O ToshLLM envia minhas conversas para algum lugar?',
              a: 'O README diz que as conversas nunca saem da máquina e que não há contas. O envio opcional de benchmarks manda dados ao site do autor depois da sua confirmação. A PromptQuorum não verificou o tráfego.',
            },
            {
              q: 'Outras ferramentas podem usá-lo?',
              a: 'O README descreve uma API compatível com OpenAI em 127.0.0.1:8080 à qual assistentes de código como Cline ou Continue podem se conectar; os prompts fixos e grandes deles podem ser lentos em GPUs sem o kernel de atenção do Metal.',
            },
            {
              q: 'É estável?',
              a: 'O autor o chama de beta e «sólido para o uso diário», com arestas. A última versão lista muitas correções; a PromptQuorum não o testou.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O ToshLLM é um jeito gratuito, com GPL-3.0, de rodar modelos locais na placa de vídeo de um Mac Intel com hardware AMD, com chat, API compatível com OpenAI, MCP e ditado com Whisper. O problema é o alvo estreito, o rótulo beta, números de velocidade da placa do próprio autor, um único mantenedor sem país indicado e a falta de testes da PromptQuorum. Serve a donos desses Macs antigos que aceitam software beta e revisam cada permissão de agente; os demais ficam melhor com as alternativas, que rodam em mais máquinas.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do ToshLLM](https://toshllm.com) — visão geral, documentação, páginas de contribuição e apoio, lidas em 25 de dezembro de 2026',
            '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, requisitos, licença e commits, lidos em 25 de dezembro de 2026',
            '[Versão v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — mudanças, publicada em 8 de dezembro de 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[LM Studio](/pt/power-local-llm/lm-studio-review) — app de chat para desktop com motor próprio e catálogo de modelos.',
            '[Ollama](/pt/power-local-llm/ollama-review) — executor e gerenciador de modelos locais com API.',
            '[Jan](/pt/power-local-llm/jan-review) — app de chat para desktop de código aberto com modelos locais e MCP.',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'مراجعة ToshLLM: ذكاء اصطناعي محلي لأجهزة Mac Intel',
      seoTitle: 'مراجعة ToshLLM: ذكاء اصطناعي محلي لأجهزة Mac Intel',
      intro: 'ToshLLM تطبيق macOS أصلي مجاني بترخيص GPL-3.0 يشغّل نماذج لغوية مفتوحة على أجهزة Mac Intel ببطاقات رسوميات AMD باستخدام نسخة معدّلة من llama.cpp. تستند هذه المراجعة إلى [الموقع الرسمي](https://toshllm.com) و[مستودع GitHub](https://github.com/engeldlgado/toshllm) و[ملاحظات الإصدار](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره، والسرعات المذكورة من المطوّر نفسه.',
      metaDescription: 'مراجعة ToshLLM: تطبيق macOS مجاني لنماذج محلية على Mac Intel ببطاقة AMD، مع دردشة وواجهة بنمط OpenAI وMCP. نسخة بيتا؛ السرعات من المطوّر.',
      twitterDescription: 'مراجعة ToshLLM: تطبيق macOS مجاني بترخيص GPL-3.0 يشغّل نماذج محلية على Mac Intel ببطاقة AMD. المتطلبات وحالة البيتا وما لم يثبته المطوّر.',
      audience: 'أصحاب أجهزة Mac Intel أو أجهزة Hackintosh ببطاقة رسوميات AMD الذين يريدون معرفة ما يتطلبه ToshLLM وما يقدّمه وما لم يُتحقق منه.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة ToshLLM',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLM تطبيق macOS أصلي مجاني يشغّل نماذج لغوية مفتوحة على أجهزة Mac Intel ببطاقات رسوميات AMD، مع دردشة وواجهة برمجية محلية بنمط OpenAI وأدوات MCP.** **بحسب مطوّره هو برنامج بيتا ويتطلب macOS 14 أو أحدث ومعالج رسوميات AMD يدعم Metal وذاكرة وصول عشوائي لا تقل عن 16 جيجابايت.**',
      quickAnswerTop: {
        ar: {
          question: 'هل يعمل ToshLLM على أجهزة Mac بمعالج Apple Silicon؟',
          answer: 'تذكر المتطلبات أجهزة Mac Intel فقط بمعالج رسوميات AMD يدعم Metal، فلا يُدرج Apple Silicon هدفًا. لم تختبره PromptQuorum على أي جهاز Mac.',
          bullets: [
            'يتطلب macOS 14 أو أحدث وذاكرة 16 جيجابايت؛ ويوصي README بـ 32 جيجابايت لنماذج فئة 35B.',
            'يوفّر واجهة متوافقة مع OpenAI على 127.0.0.1:8080 مع وصول اختياري من الشبكة المحلية.',
            'يصفه المطوّر بأنه بيتا؛ وأرقام السرعة من بطاقته RX 6700 XT.',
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
          label: 'قبل تثبيت ToshLLM',
          anchor: 'before-you-install',
        },
        {
          label: 'ما هو ToshLLM؟',
          anchor: 'what-is-toshllm',
        },
        {
          label: 'طريقة الحصول عليه',
          anchor: 'get-it',
        },
        {
          label: 'الميزات والنماذج المحلية',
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
              text: 'ToshLLM تطبيق Mac يتيح لأجهزة Mac Intel القديمة ببطاقات رسوميات AMD تشغيل نماذج لغوية محلية، وهو ما تتعامل معه الأدوات المعتادة بشكل سيئ بحسب المطوّر.',
            },
            {
              type: 'plain-terms',
              text: 'تنزّل صورة قرص وتفتح التطبيق فيكتشف بطاقتك الرسومية ويقترح نماذج تناسب ذاكرتها.',
            },
          ],
          items: [
            'الإصدار: نُشر v0.89.0 في 8 ديسمبر 2026 وآخر التزام قُرئ يعود إلى 7 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: GPL-3.0 بحسب المستودع.',
            'المتطلبات: macOS 14 أو أحدث، وجهاز Mac Intel بمعالج رسوميات AMD يدعم Metal، وذاكرة 16 جيجابايت أو أكثر.',
            'إضافات: أدوات وكيل بإذن عند كل خطوة، وعميل MCP، وإملاء بـ Whisper، وتوليد صور بنسخة بيتا.',
            'المطوّر: فرد؛ لا تُذكر شركة ولا بلد، لذا لا يُعرض علم للمقر.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'استنادًا إلى الموقع الرسمي والمستودع وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق ToshLLM ولم تختبره، لذا لم يُتحقق هنا من أرقام السرعة التي يذكرها المطوّر.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'قبل تثبيت ToshLLM',
          content: '**خمسة أمور تحسمها قبل التثبيت: عتادك، وحالة البيتا، وما تستطيع أدوات الوكيل فعله، ومشاركة المقاييس الاختيارية، ومصدر أرقام السرعة.**',
          items: [
            'العتاد: تذكر [المتطلبات](https://github.com/engeldlgado/toshllm#requirements) نظام macOS 14 أو أحدث وجهاز Mac Intel بمعالج رسوميات AMD يدعم Metal وذاكرة 16 جيجابايت أو أكثر. ينبغي لأصحاب أجهزة Mac بمعالج Apple Silicon مراجعة البدائل أدناه.',
            'الحالة: يصف README التطبيق بأنه بيتا و«مستقر للاستخدام اليومي» مع احتمال وجود عيوب؛ وتُدرج ميزات عدة مثل Dynamic MoE وتوليد الفيديو وحفظ الذاكرة المؤقتة على أنها لا تزال قيد الاختبار.',
            'أدوات الوكيل: بحسب README يستطيع النموذج قراءة الملفات والأوامر وتعديلها وتنفيذها مع طلب إذن عند كل خطوة، واستخدام أدوات خوادم MCP التي تربطها. راجع كل طلب قبل الموافقة عليه.',
            'المشاركة: تقول [صفحة المساهمة](https://toshllm.com/contribute) إن مقاييس المجتمع لا تُرسل إلا بعد أن تراجع البيانات وتؤكد؛ فلا تؤكد إن كنت لا تريد أن يغادر شيء جهاز Mac.',
            'الأرقام: قاس المطوّر السرعات في README على بطاقة RX 6700 XT بذاكرة 12 جيجابايت؛ وستختلف سرعاتك بحسب النموذج وطول السياق والتبريد.',
            'البدائل: يعمل [LM Studio](/ar/power-local-llm/lm-studio-review) و[Ollama](/ar/power-local-llm/ollama-review) و[Jan](/ar/power-local-llm/jan-review) على أجهزة أكثر بكثير.',
          ],
          note: 'كل نقطة هي إفادة من المشروع نفسه؛ ولم يُتحقق من أي منها على نسخة قيد التشغيل.',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'ما هو ToshLLM؟',
          content: [
            '**ToshLLM تطبيق SwiftUI أصلي يضم محرك llama.cpp معدّلًا كي تشغّل أجهزة Mac Intel ببطاقات رسوميات AMD النماذج اللغوية على معالج الرسوميات.** يقول المطوّر إن المحركات القياسية تنتج مخرجات تالفة على بطاقات AMD المنفصلة وتقرأ أوزان النموذج ببطء، وإن تعديلاته تعالج الأمرين. يكتشف التطبيق عتادك ويقدّر استهلاك الذاكرة لكل نموذج ويوصي بما يناسب من كتالوج منتقى أو من Hugging Face.',
            'وإلى جانب الدردشة يقدّم واجهة محلية متوافقة مع OpenAI، ووضع موجّه يحمّل النموذج المذكور في كل طلب، وعدة خوادم في آن واحد، وتقسيمًا على عدة بطاقات وeGPU، ومقاييس أداء، وإملاءً بـ Whisper، وإدخال صور، وتوليد صور وفيديو بنسخة بيتا. ويذكر المطوّر أيضًا أدوات وكيل وأدوات رياضيات اختيارية وعميل MCP.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'طريقة الحصول عليه',
          content: [
            '**نزّل صورة القرص من صفحة إصدارات GitHub واسحب ToshLLM إلى التطبيقات ثم افتحه.**',
          ],
          columns: [
            'الخيار',
            'التفاصيل',
          ],
          rows: [
            {
              'الخيار': 'التنزيل',
              'التفاصيل': '[إصدارات GitHub](https://github.com/engeldlgado/toshllm/releases/latest): ملف .dmg؛ وتوجد نسخة منفصلة بلا AVX2 للأجهزة الأقدم بحسب README',
            },
            {
              'الخيار': 'التثبيت',
              'التفاصيل': 'قائم بذاته؛ بحسب README لا حاجة إلى Homebrew ولا Python. ومنذ 0.86.5 التطبيق موقّع وموثّق من Apple',
            },
            {
              'الخيار': 'السعر',
              'التفاصيل': 'مجاني؛ والتبرعات اختيارية بحسب README',
            },
            {
              'الخيار': 'الموقع',
              'التفاصيل': '[toshllm.com](https://toshllm.com)',
            },
            {
              'الخيار': 'الشيفرة المصدرية',
              'التفاصيل': '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm)، GPL-3.0',
            },
          ],
          note: 'آخر إصدار قُرئ هو v0.89.0 المنشور في 8 ديسمبر 2026. لم تُعثر في الموقع على صفحة سياسة خصوصية.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات والنماذج المحلية',
          content: [
            'القائمة من README والموقع؛ ولم يُختبر شيء منها.',
          ],
          items: [
            '**الدردشة.** محادثات دائمة وMarkdown ومرفقات وإدخال صور ومؤشر مباشر للرموز في الثانية.',
            '**النماذج.** كتالوج منتقى مع تقديرات ذاكرة لعتادك، وتصفح Hugging Face، ومعالجة مزيج الخبراء للنماذج التي لا تتسع في ذاكرة الرسوميات.',
            '**الواجهة والخوادم.** واجهة متوافقة مع OpenAI على 127.0.0.1:8080، ووضع موجّه، وعدة خوادم في آن واحد لكلٍّ نماذجه وبطاقته.',
            '**الوكلاء وMCP.** أدوات لقراءة الملفات وتعديلها وتنفيذها بإذن عند كل خطوة، وبيئة JavaScript معزولة، وخوادم MCP خارجية.',
            '**الصوت.** إملاء بـ Whisper.cpp واستوديو للنسخ والترجمة النصية.',
            '**الإبداع (بيتا).** توليد صور محلي ووضع فيديو تجريبي؛ ويحذّر README من أن بضع ثوانٍ من الفيديو تستغرق دقائق.',
            '**المقاييس.** اختبارات سرعة لكل إعداد مع سجل؛ ويذكر جدول المطوّر مثلًا نحو 61 رمزًا في الثانية عند توليد Qwen3-8B Q4_K_M على RX 6700 XT.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            'أصحاب أجهزة Mac Intel أو Hackintosh ببطاقة AMD الذين يريدون نماذج محلية على بطاقة الرسوميات.',
            'من يبحث عن تطبيق Mac مجاني مفتوح المصدر مع واجهة محلية بنمط OpenAI لأدوات أخرى.',
            'الهواة الذين يقبلون برامج البيتا ويقرؤون ملاحظات الإصدار.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            'السرعة وجودة المخرجات على جهازك؛ لم تجرِ PromptQuorum اختبارًا والأرقام من المطوّر على بطاقة RX 6700 XT.',
            'هل لا تزال «المخرجات التالفة» للمحركات القياسية على بطاقات AMD قائمة اليوم؛ هذا قول المطوّر.',
            'أمان أدوات الوكيل خارج الإذن عند كل خطوة الذي يصفه README.',
            'البيانات المرسلة عند مشاركة مقياس؛ وقد قُرئ وصف الموقع فقط.',
            'من يدير المشروع: لا تُذكر شركة ولا عنوان ولا بلد، ولم تُعثر على سياسة خصوصية.',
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
              'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
              'المنصات': 'Mac وWindows وLinux',
              'السعر / الترخيص': 'مجاني؛ مغلق',
              'الفرق الأساسي': 'تطبيق دردشة لسطح المكتب بمحرك خاص وكتالوج نماذج؛ مغلق المصدر',
            },
            {
              'التطبيق': '[Ollama](/ar/power-local-llm/ollama-review)',
              'المنصات': 'Mac وWindows وLinux',
              'السعر / الترخيص': 'مجاني؛ MIT',
              'الفرق الأساسي': 'مشغّل ومدير نماذج محلية بواجهة برمجية؛ مفتوح المصدر',
            },
            {
              'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
              'المنصات': 'Mac وWindows وLinux',
              'السعر / الترخيص': 'مجاني؛ Apache 2.0 (نسخة معدّلة)',
              'الفرق الأساسي': 'تطبيق دردشة مفتوح المصدر لسطح المكتب مع نماذج محلية وMCP',
            },
          ],
          note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'ما أجهزة Mac التي يدعمها ToshLLM؟',
              a: 'بحسب README: أجهزة Mac Intel بنظام macOS 14 أو أحدث ومعالج رسوميات AMD يدعم Metal وذاكرة لا تقل عن 16 جيجابايت. ولا يُذكر Apple Silicon هدفًا.',
            },
            {
              q: 'هل ToshLLM مجاني؟',
              a: 'نعم بحسب README والموقع: ترخيصه GPL-3.0 واستخدامه مجاني مع تبرعات اختيارية.',
            },
            {
              q: 'هل يرسل ToshLLM محادثاتي إلى مكان ما؟',
              a: 'يقول README إن المحادثات لا تغادر الجهاز وإنه لا توجد حسابات. أما مشاركة المقاييس الاختيارية فترسل بيانات إلى موقع المطوّر بعد تأكيدك. لم تفحص PromptQuorum حركة الشبكة.',
            },
            {
              q: 'هل تستطيع أدوات أخرى استخدامه؟',
              a: 'يصف README واجهة متوافقة مع OpenAI على 127.0.0.1:8080 يمكن لمساعدي البرمجة مثل Cline أو Continue الاتصال بها؛ وقد تكون موجّهاتها الثابتة الكبيرة بطيئة على بطاقات بلا نواة الانتباه الخاصة بـ Metal.',
            },
            {
              q: 'هل هو مستقر؟',
              a: 'يصفه المطوّر بأنه بيتا و«مستقر للاستخدام اليومي» مع بعض العيوب. ويذكر آخر إصدار إصلاحات كثيرة؛ ولم تختبره PromptQuorum.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الحكم',
          content: 'ToshLLM طريقة مجانية بترخيص GPL-3.0 لتشغيل نماذج محلية على بطاقة رسوميات جهاز Mac Intel بعتاد AMD، مع دردشة وواجهة متوافقة مع OpenAI وMCP وإملاء Whisper. العيب أن هدفه ضيق، وأنه بيتا، وأن أرقام السرعة من بطاقة المطوّر نفسه، وأن المشرف فرد بلا بلد مذكور، ولا اختبارات من PromptQuorum. يناسب أصحاب تلك الأجهزة القديمة الذين يقبلون برامج البيتا ويراجعون كل إذن للوكيل؛ أما غيرهم فخدمتهم أفضل مع البدائل التي تعمل على أجهزة أكثر.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع ToshLLM](https://toshllm.com) — نظرة عامة والوثائق وصفحتا المساهمة والدعم، قُرئت في 25 ديسمبر 2026',
            '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README والمتطلبات والترخيص والالتزامات، قُرئت في 25 ديسمبر 2026',
            '[الإصدار v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — التغييرات، نُشر في 8 ديسمبر 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق دردشة لسطح المكتب بمحرك خاص وكتالوج نماذج.',
            '[Ollama](/ar/power-local-llm/ollama-review) — مشغّل ومدير نماذج محلية بواجهة برمجية.',
            '[Jan](/ar/power-local-llm/jan-review) — تطبيق دردشة مفتوح المصدر لسطح المكتب مع نماذج محلية وMCP.',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM 评测：Intel Mac 的本地 AI',
      seoTitle: 'ToshLLM 评测：Intel Mac 的本地 AI',
      intro: 'ToshLLM 是一款免费的 GPL-3.0 原生 macOS 应用，借助修改版 llama.cpp，在配备 AMD 显卡的 Intel Mac 上运行开放语言模型。本评测基于 2026 年 12 月 25 日阅读的[官方网站](https://toshllm.com)、[GitHub 仓库](https://github.com/engeldlgado/toshllm)及其[发布说明](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0)；PromptQuorum 没有安装或测试 ToshLLM，文中速度均为开发者自己的数据。',
      metaDescription: 'ToshLLM 评测：面向配备 AMD 显卡的 Intel Mac 的免费 macOS 应用，含聊天、OpenAI 风格 API 与 MCP。测试版，速度为开发者数据。',
      twitterDescription: 'ToshLLM 评测：在配备 AMD 显卡的 Intel Mac 上运行本地模型的免费 GPL-3.0 macOS 应用。需求、测试版状态，以及开发者未证实之处。',
      audience: '拥有配备 AMD 显卡的 Intel Mac 或 Hackintosh、想了解 ToshLLM 需要什么、提供什么以及哪些未经核实的读者。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ToshLLM 评测',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLM 是一款免费的原生 macOS 应用，在配备 AMD 显卡的 Intel Mac 上运行开放语言模型，带有聊天、本地 OpenAI 风格 API 和 MCP 工具。** **据开发者称它是测试版软件，需要 macOS 14 或更新版本、支持 Metal 的 AMD GPU 和至少 16 GB 内存。**',
      quickAnswerTop: {
        zh: {
          question: 'ToshLLM 能在 Apple Silicon Mac 上运行吗？',
          answer: '需求中只列出配备支持 Metal 的 AMD GPU 的 Intel Mac，没有把 Apple Silicon 列为目标。PromptQuorum 没有在任何 Mac 上测试。',
          bullets: [
            '需要 macOS 14 或更新版本和 16 GB 内存；据 README，35B 级模型推荐 32 GB。',
            '在 127.0.0.1:8080 提供兼容 OpenAI 的 API，可选开放本地网络访问。',
            '开发者称其为测试版；速度数据来自他自己的 RX 6700 XT。',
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
          label: '安装 ToshLLM 之前',
          anchor: 'before-you-install',
        },
        {
          label: 'ToshLLM 是什么？',
          anchor: 'what-is-toshllm',
        },
        {
          label: '获取方式',
          anchor: 'get-it',
        },
        {
          label: '功能与本地模型',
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
              text: 'ToshLLM 是一款 Mac 应用，让配备 AMD 显卡的旧款 Intel Mac 运行本地语言模型，据开发者称常见工具在这种配置上表现很差。',
            },
            {
              type: 'plain-terms',
              text: '下载磁盘镜像并打开应用，它会检测您的显卡，并推荐显存装得下的模型。',
            },
          ],
          items: [
            '发布：v0.89.0 于 2026 年 12 月 8 日发布，所读最新提交为 2026 年 12 月 7 日，因此不适用停更警告。',
            '许可证：据仓库为 GPL-3.0。',
            '需求：macOS 14 或更新版本、配备支持 Metal 的 AMD GPU 的 Intel Mac、16 GB 或更多内存。',
            '附加功能：逐步授权的智能体工具、MCP 客户端、Whisper 听写和测试版图像生成。',
            '开发者：个人；未写明公司或国家，因此不显示总部旗帜。',
          ],
          callouts: [
            {
              type: 'note',
              text: '依据 2026 年 12 月 25 日阅读的官方网站、仓库及其发布说明。PromptQuorum 没有安装或测试 ToshLLM，因此这里没有核实开发者的速度数据。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: '安装 ToshLLM 之前',
          content: '**安装前要先定下五件事：您的硬件、测试版状态、智能体工具能做什么、可选的基准测试共享，以及速度数据的来源。**',
          items: [
            '硬件：[需求](https://github.com/engeldlgado/toshllm#requirements)列出 macOS 14 或更新版本、配备支持 Metal 的 AMD GPU 的 Intel Mac，以及 16 GB 或更多内存。Apple Silicon Mac 用户应查看下面的替代品。',
            '状态：README 称 ToshLLM 为测试版，“日常使用足够稳定”但可能有毛刺；Dynamic MoE、视频生成和缓存保存等多项功能仍列为测试中。',
            '智能体工具：据 README，模型可以读取、编辑和运行文件与命令，每一步都需要授权，并可使用您连接的 MCP 服务器的工具。批准前请检查每个请求。',
            '共享：[贡献页面](https://toshllm.com/contribute)称，社区基准测试只在您检查数据并确认后才提交；如果不希望任何内容离开 Mac，请不要确认。',
            '数据：README 中的速度由开发者在 12 GB 的 RX 6700 XT 上测得；您的结果会因模型、上下文长度和散热而不同。',
            '替代品：[LM Studio](/zh/power-local-llm/lm-studio-review)、[Ollama](/zh/power-local-llm/ollama-review)和[Jan](/zh/power-local-llm/jan-review)可在更多机器上运行。',
          ],
          note: '每一点都是项目自己的说法；没有一项在运行中的副本上核实过。',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'ToshLLM 是什么？',
          content: [
            '**ToshLLM 是一款原生 SwiftUI 应用，内置修改版 llama.cpp 引擎，让配备 AMD 显卡的 Intel Mac 能在 GPU 上运行语言模型。** 开发者称，标准引擎在 AMD 独立显卡上会输出乱码，并且读取模型权重很慢，他的补丁解决了这两点。应用会检测您的硬件，估算每个模型的内存占用，并从精选目录或 Hugging Face 推荐合适的模型。',
            '除聊天外，它还提供本地 OpenAI 兼容 API、按请求所指名模型加载的路由模式、同时运行多个服务器、多 GPU 和 eGPU 拆分、基准测试、Whisper 听写、图像输入，以及测试版的图像和视频生成。开发者还列出智能体工具、可选的数学工具和 MCP 客户端。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**从 GitHub 发布页下载磁盘镜像，把 ToshLLM 拖到“应用程序”并打开。**',
          ],
          columns: [
            '项目',
            '详情',
          ],
          rows: [
            {
              '项目': '下载',
              '详情': '[GitHub 发布页](https://github.com/engeldlgado/toshllm/releases/latest)：一个 .dmg；据 README，旧款 Mac 另有不含 AVX2 的构建',
            },
            {
              '项目': '安装',
              '详情': '自包含；据 README 无需 Homebrew 或 Python。自 0.86.5 起应用已由 Apple 签名并公证',
            },
            {
              '项目': '价格',
              '详情': '免费；据 README，捐赠自愿',
            },
            {
              '项目': '官网',
              '详情': '[toshllm.com](https://toshllm.com)',
            },
            {
              '项目': '源代码',
              '详情': '[GitHub：engeldlgado/toshllm](https://github.com/engeldlgado/toshllm)，GPL-3.0',
            },
          ],
          note: '所读最新发布为 2026 年 12 月 8 日发布的 v0.89.0。网站上没有找到隐私政策页面。',
        },
        features: {
          id: 'key-features',
          title: '功能与本地模型',
          content: [
            '下列内容来自 README 和网站；均未测试。',
          ],
          items: [
            '**聊天。** 持久对话、Markdown、文件附件、图像输入和实时的每秒词元读数。',
            '**模型。** 带有针对您硬件的内存估算的精选目录、Hugging Face 浏览，以及针对显存装不下的模型的混合专家处理。',
            '**API 与服务器。** 127.0.0.1:8080 上兼容 OpenAI 的 API、路由模式，以及各有模型和 GPU 的多个服务器同时运行。',
            '**智能体与 MCP。** 逐步授权地读取、编辑和运行文件的工具、JavaScript 沙盒和外部 MCP 服务器。',
            '**音频。** Whisper.cpp 听写，以及转写和字幕工作室。',
            '**创作（测试版）。** 本地图像生成和实验性视频模式；README 警告几秒钟的视频要花几分钟。',
            '**基准测试。** 按配置进行的速度测试并保存历史；开发者的表格例如列出 RX 6700 XT 上 Qwen3-8B Q4_K_M 生成约 61 词元每秒。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '拥有配备 AMD GPU 的 Intel Mac 或 Hackintosh，并希望在显卡上运行本地模型的人。',
            '想要免费、源码公开、带本地 OpenAI 风格 API 供其他工具使用的 Mac 应用的人。',
            '接受测试版软件并会阅读发布说明的爱好者。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '在您的 Mac 上的速度和输出质量；PromptQuorum 没有测试，数据来自开发者的 RX 6700 XT。',
            '标准引擎在 AMD 显卡上“输出乱码”的情况今天是否依然存在；这是开发者的说法。',
            '除 README 所述的逐步授权之外，智能体工具的安全性。',
            '共享基准测试时发送的数据；只阅读了网站上的描述。',
            '谁在运营该项目：未写明公司、地址或国家，也没有找到隐私政策。',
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
              '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '免费；专有',
              '主要区别': '自带引擎和模型目录的桌面聊天应用；闭源',
            },
            {
              '应用': '[Ollama](/zh/power-local-llm/ollama-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '免费；MIT',
              '主要区别': '带 API 的本地模型运行与管理工具；开源',
            },
            {
              '应用': '[Jan](/zh/power-local-llm/jan-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '免费；Apache 2.0（变体）',
              '主要区别': '支持本地模型和 MCP 的开源桌面聊天应用',
            },
          ],
          note: '请以各项目当前页面为准；我们没有并排运行比较。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'ToshLLM 支持哪些 Mac？',
              a: '据 README，是运行 macOS 14 或更新版本、配备支持 Metal 的 AMD GPU 且至少 16 GB 内存的 Intel Mac。Apple Silicon 未被列为目标。',
            },
            {
              q: 'ToshLLM 免费吗？',
              a: '是的，据 README 和网站：采用 GPL-3.0，可免费使用，捐赠自愿。',
            },
            {
              q: 'ToshLLM 会把我的聊天发到别处吗？',
              a: 'README 称聊天从不离开本机，也没有账号。可选的基准测试共享会在您确认后把数据发送到开发者的网站。PromptQuorum 没有检查网络流量。',
            },
            {
              q: '其他工具能使用它吗？',
              a: 'README 描述了 127.0.0.1:8080 上兼容 OpenAI 的 API，Cline 或 Continue 等编码助手可以连接；它们体积很大的固定提示词在没有 Metal 注意力内核的 GPU 上可能很慢。',
            },
            {
              q: '它稳定吗？',
              a: '开发者称其为测试版，“日常使用足够稳定”但有毛刺。最新发布列出了许多修复；PromptQuorum 没有测试。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'ToshLLM 是一种免费、采用 GPL-3.0 的方式，让配备 AMD 硬件的 Intel Mac 在显卡上运行本地模型，带有聊天、兼容 OpenAI 的 API、MCP 和 Whisper 听写。缺点是目标范围很窄、处于测试版、速度数据来自开发者自己的显卡、只有一名未写明国家的维护者，并且没有 PromptQuorum 的测试。它适合接受测试版软件并逐一检查智能体授权的这类旧 Mac 用户；其他人用能在更多机器上运行的替代品会更合适。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[ToshLLM 网站](https://toshllm.com) — 概览、文档、贡献和支持页面，2026 年 12 月 25 日阅读',
            '[GitHub：engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README、需求、许可证和提交，2026 年 12 月 25 日阅读',
            '[发布 v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — 变更，2026 年 12 月 8 日发布',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[LM Studio](/zh/power-local-llm/lm-studio-review) — 自带引擎和模型目录的桌面聊天应用。',
            '[Ollama](/zh/power-local-llm/ollama-review) — 带 API 的本地模型运行与管理工具。',
            '[Jan](/zh/power-local-llm/jan-review) — 支持本地模型和 MCP 的开源桌面聊天应用。',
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
      theme: 'Productivity & Knowledge Tools',
      title: 'ToshLLM 리뷰: AMD GPU Intel Mac용 로컬 AI',
      seoTitle: 'ToshLLM 리뷰: AMD GPU Intel Mac용 로컬 AI',
      intro: 'ToshLLM은 AMD 그래픽 카드를 단 Intel Mac에서 수정된 llama.cpp로 오픈 언어 모델을 실행하는 무료 GPL-3.0 네이티브 macOS 앱입니다. 이 리뷰는 2026년 12월 25일에 확인한 [공식 사이트](https://toshllm.com), [GitHub 저장소](https://github.com/engeldlgado/toshllm), [릴리스 노트](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0)를 바탕으로 합니다. PromptQuorum은 ToshLLM을 설치하거나 테스트하지 않았으며, 인용한 속도는 개발자 본인의 수치입니다.',
      metaDescription: 'ToshLLM 리뷰: AMD GPU를 단 Intel Mac용 무료 macOS 앱. 채팅, OpenAI 호환 API, MCP를 지원하는 베타 버전. 속도는 개발자의 수치입니다.',
      twitterDescription: 'ToshLLM 리뷰: AMD GPU를 단 Intel Mac에서 로컬 모델을 실행하는 무료 GPL-3.0 macOS 앱. 요구 사항, 베타 상태, 개발자가 보여 주지 않은 점.',
      audience: 'AMD 그래픽 카드를 단 Intel Mac이나 Hackintosh를 쓰며 ToshLLM의 요구 사항, 기능, 확인되지 않은 점을 알고 싶은 독자를 위한 글입니다.',
      readTime: '6분 읽기',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ToshLLM 리뷰',
      targetKeywords: [
        'toshllm review',
        'local llm intel mac amd gpu',
        'toshllm',
        'llama.cpp amd gpu macos',
        'run llm hackintosh rx 6700 xt',
        'toshllm mcp api',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'gpt-oss',
      ],
      current_hardware_mentioned: [
        'Intel Mac',
        'AMD GPU',
        'RX 6700 XT',
      ],
      leadAnswerBlock: '**ToshLLM은 AMD 그래픽 카드를 단 Intel Mac에서 오픈 언어 모델을 실행하는 무료 네이티브 macOS 앱으로, 채팅, 로컬 OpenAI 호환 API, MCP 도구를 갖췄습니다.** **개발자에 따르면 베타 소프트웨어이며 macOS 14 이상, Metal을 지원하는 AMD GPU, 16 GB 이상의 RAM이 필요합니다.**',
      quickAnswerTop: {
        ko: {
          question: 'ToshLLM은 Apple Silicon Mac에서 실행되나요?',
          answer: '요구 사항에는 Metal을 지원하는 AMD GPU를 단 Intel Mac만 나와 있어 Apple Silicon은 대상으로 기재되지 않았습니다. PromptQuorum은 어떤 Mac에서도 테스트하지 않았습니다.',
          bullets: [
            'macOS 14 이상과 16 GB RAM이 필요하며, README는 35B급 모델에 32 GB를 권장합니다.',
            '127.0.0.1:8080에서 OpenAI 호환 API를 제공하며 로컬 네트워크 접근은 선택 사항입니다.',
            '개발자는 베타라고 하며, 속도 수치는 개발자 본인의 RX 6700 XT에서 나온 것입니다.',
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
          label: 'ToshLLM을 설치하기 전에',
          anchor: 'before-you-install',
        },
        {
          label: 'ToshLLM이란?',
          anchor: 'what-is-toshllm',
        },
        {
          label: '설치 방법',
          anchor: 'get-it',
        },
        {
          label: '기능과 로컬 모델',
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
              text: 'ToshLLM은 AMD 그래픽 카드를 단 오래된 Intel Mac에서 로컬 언어 모델을 실행하게 해 주는 Mac 앱으로, 개발자에 따르면 일반 도구는 이 구성에서 잘 동작하지 않습니다.',
            },
            {
              type: 'plain-terms',
              text: '디스크 이미지를 내려받아 앱을 열면 그래픽 카드를 감지해 그 메모리에 맞는 모델을 제안합니다.',
            },
          ],
          items: [
            '릴리스: v0.89.0은 2026년 12월 8일에 공개되었고 확인한 최신 커밋은 2026년 12월 7일이므로 업데이트 중단 경고는 적용되지 않습니다.',
            '라이선스: 저장소에 따르면 GPL-3.0입니다.',
            '요구 사항: macOS 14 이상, Metal을 지원하는 AMD GPU를 단 Intel Mac, 16 GB 이상의 RAM.',
            '부가 기능: 단계별 허가를 묻는 에이전트 도구, MCP 클라이언트, Whisper 받아쓰기, 베타 이미지 생성.',
            '개발자: 개인이며 회사나 국가가 적혀 있지 않아 본사 국기는 표시하지 않습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: '2026년 12월 25일에 확인한 공식 사이트, 저장소, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 ToshLLM을 설치하거나 테스트하지 않았으므로 개발자의 속도 수치는 여기서 검증하지 않았습니다.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'ToshLLM을 설치하기 전에',
          content: '**설치 전에 정할 다섯 가지는 하드웨어, 베타 상태, 에이전트 도구가 할 수 있는 일, 선택적 벤치마크 공유, 속도 수치의 출처입니다.**',
          items: [
            '하드웨어: [요구 사항](https://github.com/engeldlgado/toshllm#requirements)에는 macOS 14 이상, Metal을 지원하는 AMD GPU를 단 Intel Mac, 16 GB 이상의 RAM이 나와 있습니다. Apple Silicon Mac 사용자는 아래 대안을 확인하십시오.',
            '상태: README는 ToshLLM을 베타이며 “일상 사용에 충분히 안정적”이지만 거친 부분이 있을 수 있다고 하며, Dynamic MoE, 영상 생성, 캐시 저장 같은 여러 기능은 아직 테스트 중으로 분류합니다.',
            '에이전트 도구: README에 따르면 모델은 파일과 명령을 읽고 수정하고 실행할 수 있으며 단계마다 허가를 요청하고, 연결한 MCP 서버의 도구도 쓸 수 있습니다. 승인하기 전에 각 요청을 확인하십시오.',
            '공유: [기여 페이지](https://toshllm.com/contribute)는 커뮤니티 벤치마크가 데이터를 검토하고 확인한 뒤에만 제출된다고 합니다. Mac 밖으로 아무것도 나가지 않기를 원하면 확인하지 마십시오.',
            '수치: README의 속도는 개발자가 12 GB RX 6700 XT에서 측정한 것이며, 모델, 컨텍스트 길이, 냉각에 따라 사용자 환경에서는 달라집니다.',
            '대안: [LM Studio](/ko/power-local-llm/lm-studio-review), [Ollama](/ko/power-local-llm/ollama-review), [Jan](/ko/power-local-llm/jan-review)은 훨씬 더 많은 기기에서 실행됩니다.',
          ],
          note: '각 항목은 프로젝트 자체의 설명이며 실행 중인 사본에서 확인하지 않았습니다.',
        },
        overview: {
          id: 'what-is-toshllm',
          title: 'ToshLLM이란?',
          content: [
            '**ToshLLM은 수정된 llama.cpp 엔진을 내장해, AMD 그래픽 카드를 단 Intel Mac이 GPU에서 언어 모델을 실행하게 해 주는 네이티브 SwiftUI 앱입니다.** 개발자는 표준 엔진이 AMD 단독 GPU에서 깨진 출력을 내고 모델 가중치를 느리게 읽으며, 자신의 패치가 둘 다 해결한다고 말합니다. 앱은 하드웨어를 감지하고 모델별 메모리 사용량을 추정해, 엄선된 카탈로그나 Hugging Face에서 맞는 모델을 추천합니다.',
            '채팅 외에도 로컬 OpenAI 호환 API, 각 요청이 지정한 모델을 불러오는 라우터 모드, 여러 서버 동시 실행, 다중 GPU와 eGPU 분할, 벤치마크, Whisper 받아쓰기, 이미지 입력, 베타 이미지·영상 생성을 제공합니다. 개발자는 에이전트 도구, 선택적 수학 도구, MCP 클라이언트도 언급합니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**GitHub 릴리스 페이지에서 디스크 이미지를 내려받아 ToshLLM을 응용 프로그램으로 끌어다 놓고 여십시오.**',
          ],
          columns: [
            '항목',
            '내용',
          ],
          rows: [
            {
              '항목': '다운로드',
              '내용': '[GitHub 릴리스](https://github.com/engeldlgado/toshllm/releases/latest): .dmg 파일. README에 따르면 오래된 Mac용으로 AVX2 없는 별도 빌드가 있습니다',
            },
            {
              '항목': '설치',
              '내용': 'README에 따르면 독립형이라 Homebrew나 Python이 필요 없습니다. 0.86.5부터 앱은 Apple의 서명과 공증을 받았습니다',
            },
            {
              '항목': '가격',
              '내용': '무료이며 README에 따르면 후원은 선택 사항입니다',
            },
            {
              '항목': '웹사이트',
              '내용': '[toshllm.com](https://toshllm.com)',
            },
            {
              '항목': '소스 코드',
              '내용': '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm), GPL-3.0',
            },
          ],
          note: '확인한 최신 릴리스는 2026년 12월 8일에 공개된 v0.89.0입니다. 사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다.',
        },
        features: {
          id: 'key-features',
          title: '기능과 로컬 모델',
          content: [
            '아래 목록은 README와 사이트에서 가져온 것이며 어느 것도 테스트하지 않았습니다.',
          ],
          items: [
            '**채팅.** 지속되는 대화, Markdown, 파일 첨부, 이미지 입력, 초당 토큰 실시간 표시.',
            '**모델.** 사용자의 하드웨어에 맞춘 메모리 추정이 있는 엄선된 카탈로그, Hugging Face 탐색, 그래픽 메모리에 들어가지 않는 모델을 위한 전문가 혼합 처리.',
            '**API와 서버.** 127.0.0.1:8080의 OpenAI 호환 API, 라우터 모드, 각자 모델과 GPU를 가진 여러 서버 동시 실행.',
            '**에이전트와 MCP.** 단계별 허가로 파일을 읽고 수정하고 실행하는 도구, JavaScript 샌드박스, 외부 MCP 서버.',
            '**오디오.** Whisper.cpp 받아쓰기와 전사·자막 스튜디오.',
            '**창작(베타).** 로컬 이미지 생성과 실험적 영상 모드. README는 몇 초 분량의 영상에 몇 분이 걸린다고 경고합니다.',
            '**벤치마크.** 구성별 속도 테스트와 기록. 개발자의 표에는 예를 들어 RX 6700 XT에서 Qwen3-8B Q4_K_M 생성이 약 61토큰/초로 나와 있습니다.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '누구에게 적합한가',
          items: [
            'AMD GPU를 단 Intel Mac이나 Hackintosh에서 그래픽 카드로 로컬 모델을 쓰고 싶은 사람.',
            '다른 도구용으로 로컬 OpenAI 호환 API를 갖춘 무료 소스 공개 Mac 앱을 찾는 사람.',
            '베타 소프트웨어를 받아들이고 릴리스 노트를 읽는 애호가.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 사항',
          items: [
            '사용자의 Mac에서의 속도와 출력 품질. PromptQuorum은 테스트하지 않았고 수치는 개발자의 RX 6700 XT에서 나온 것입니다.',
            '표준 엔진이 AMD 카드에서 “깨진 출력”을 낸다는 문제가 지금도 해당하는지. 이는 개발자의 주장입니다.',
            'README가 설명하는 단계별 허가 외의 에이전트 도구 안전성.',
            '벤치마크를 공유할 때 전송되는 데이터. 사이트의 설명만 확인했습니다.',
            '프로젝트 운영자. 회사, 주소, 국가가 적혀 있지 않고 개인정보 처리방침도 찾지 못했습니다.',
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
              '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '무료, 독점',
              '주요 차이': '자체 엔진과 모델 카탈로그를 갖춘 데스크톱 채팅 앱(비공개 소스)',
            },
            {
              '앱': '[Ollama](/ko/power-local-llm/ollama-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '무료, MIT',
              '주요 차이': 'API를 갖춘 로컬 모델 실행·관리 도구(오픈소스)',
            },
            {
              '앱': '[Jan](/ko/power-local-llm/jan-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '무료, Apache 2.0(변형)',
              '주요 차이': '로컬 모델과 MCP를 지원하는 오픈소스 데스크톱 채팅 앱',
            },
          ],
          note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'ToshLLM은 어떤 Mac을 지원하나요?',
              a: 'README에 따르면 macOS 14 이상에서 Metal을 지원하는 AMD GPU와 16 GB 이상의 RAM을 갖춘 Intel Mac입니다. Apple Silicon은 대상으로 기재되어 있지 않습니다.',
            },
            {
              q: 'ToshLLM은 무료인가요?',
              a: '예. README와 사이트에 따르면 GPL-3.0이며 무료로 쓸 수 있고 후원은 선택 사항입니다.',
            },
            {
              q: 'ToshLLM이 내 대화를 어딘가로 보내나요?',
              a: 'README는 대화가 기기를 떠나지 않으며 계정도 없다고 합니다. 선택적 벤치마크 공유는 사용자가 확인한 뒤 개발자의 사이트로 데이터를 보냅니다. PromptQuorum은 트래픽을 확인하지 않았습니다.',
            },
            {
              q: '다른 도구가 사용할 수 있나요?',
              a: 'README는 127.0.0.1:8080의 OpenAI 호환 API를 설명하며 Cline이나 Continue 같은 코딩 어시스턴트가 연결할 수 있습니다. 이들이 보내는 크고 고정된 프롬프트는 Metal 어텐션 커널이 없는 GPU에서 느릴 수 있습니다.',
            },
            {
              q: '안정적인가요?',
              a: '개발자는 베타이며 “일상 사용에 충분히 안정적”이지만 거친 부분이 있다고 합니다. 최신 릴리스에는 많은 수정이 나열되어 있으며 PromptQuorum은 테스트하지 않았습니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'ToshLLM은 AMD 하드웨어를 단 Intel Mac의 그래픽 카드에서 로컬 모델을 돌리는 무료 GPL-3.0 방법으로, 채팅, OpenAI 호환 API, MCP, Whisper 받아쓰기를 갖췄습니다. 단점은 대상이 좁다는 점, 베타 표시, 개발자 본인의 카드에서 나온 속도 수치, 국가가 적혀 있지 않은 1인 유지관리자, PromptQuorum의 테스트가 없다는 점입니다. 베타 소프트웨어를 받아들이고 에이전트 허가를 하나씩 확인하는 이런 오래된 Mac 소유자에게 맞으며, 그 외에는 더 많은 기기에서 실행되는 대안이 낫습니다.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[ToshLLM 사이트](https://toshllm.com) — 개요, 문서, 기여 및 후원 페이지(2026년 12월 25일 확인)',
            '[GitHub: engeldlgado/toshllm](https://github.com/engeldlgado/toshllm) — README, 요구 사항, 라이선스, 커밋(2026년 12월 25일 확인)',
            '[릴리스 v0.89.0](https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0) — 변경 사항(2026년 12월 8일 공개)',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[LM Studio](/ko/power-local-llm/lm-studio-review) — 자체 엔진과 모델 카탈로그를 갖춘 데스크톱 채팅 앱.',
            '[Ollama](/ko/power-local-llm/ollama-review) — API를 갖춘 로컬 모델 실행·관리 도구.',
            '[Jan](/ko/power-local-llm/jan-review) — 로컬 모델과 MCP를 지원하는 오픈소스 데스크톱 채팅 앱.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          ],
        },
      },
    },
}
