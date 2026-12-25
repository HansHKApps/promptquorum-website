// Flyx Review: local LLM inference engine for NVIDIA GPUs
// Slug: flyx-review
// Companion to: llama-cpp-explained, vllm-explained, tensorrt-llm-explained
// Sources (all read 2026-12-25, no hands-on testing): enwove.ai/product/flyx, the enwove/flyx GitHub repository (README, Apache-2.0 LICENSE,
// docs/server.md, docs/models.md, SECURITY.md, v0.4.2 release and release feed). Free: no prices, so no currency localisation.
// No privacy policy or imprint found on enwove.ai, so no HQ flag. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://enwove.ai/product/flyx',
    nugget: {
      angle: 'NVIDIA GPUs only, and the product page lags the README',
      fact: 'The README lists GeForce RTX 30, 40 and 50 series plus L4, L40S, A100 and H100 and needs NVIDIA driver 580 or newer; the product page still says a ~50 MB binary and tuning tables for 11 GPUs where the README says ~77 MB and 23 GPUs.',
      sourceUrl: 'https://github.com/enwove/flyx',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Flyx: NVIDIA GPUs Only, and Its Website Lags the README',
    seoTitle: 'Flyx: NVIDIA GPUs Only, Website Figures Lag README',
    intro: 'Flyx is a free, Apache-2.0 local LLM inference engine from Enwove that runs GGUF models on NVIDIA GPUs and serves them over OpenAI- and Anthropic-compatible APIs, with a product page at [enwove.ai/product/flyx](https://enwove.ai/product/flyx) and code at [enwove/flyx](https://github.com/enwove/flyx). This review reflects the product page, README, server documentation, security file and release feed, checked on 25 December 2026; PromptQuorum has not installed or tested Flyx.',
    metaDescription: 'Flyx review: a free local LLM engine for NVIDIA GPUs only, with a product page older than its README. Hardware, install, network defaults, alternatives.',
    twitterDescription: 'Flyx review: a free local LLM engine for NVIDIA GPUs only, with a product page older than its README. Hardware, install, network defaults, alternatives.',
    audience: 'Developers with an NVIDIA GPU who want to know what Flyx needs, how it installs, what its server exposes by default and where its product page and README disagree.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flyx review',
    targetKeywords: [
      'flyx review',
      'flyx inference engine',
      'flyx vs llama.cpp',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx (version 0.4.2, released 22 December 2026) is a free, Apache-2.0 local LLM inference engine that runs GGUF models on NVIDIA GeForce RTX 30, 40 and 50 series, L4, L40S, A100 and H100 GPUs under Windows, Linux or WSL2.** **It needs NVIDIA driver 580 or newer, and its product page is older than its README on binary size, tuned GPU count and supported models.**',
    quickAnswerTop: {
      en: {
        question: 'Will Flyx run on AMD, Intel or Apple hardware?',
        answer: 'The pages read name no AMD, Apple silicon or CPU-only mode: the README lists NVIDIA GPUs only, one GPU per process. PromptQuorum has not tested it.',
        bullets: [
          'Windows (native), Linux and WSL2; NVIDIA driver 580 or newer, with no CUDA Toolkit, Python or Docker needed, per the README.',
          'Serves OpenAI Chat Completions and Responses and Anthropic Messages APIs; the server listens on 127.0.0.1 by default.',
          'Free under Apache-2.0; models come from Hugging Face or local GGUF files.',
          'Speed figures such as "up to 6x faster generation" are the project\'s own.',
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
        label: 'Before You Install Flyx',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Flyx?',
        anchor: 'what-is-flyx',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Data Flow and Network Use',
        anchor: 'privacy',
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
            text: 'Flyx is an Apache-2.0 inference engine that runs GGUF language models on NVIDIA GPUs and serves them through OpenAI- and Anthropic-compatible APIs and a built-in web dashboard.',
          },
          {
            type: 'plain-terms',
            text: 'You download one program, start it, pick a model from Hugging Face or a file, and point your SDK or coding agent at a local address on your own machine.',
          },
        ],
        items: [
          'Maintenance: version 0.4.2 was released on 22 December 2026 and the release feed shows 0.4.1 two days earlier, so it is active; no stale-project warning applies.',
          'Hardware: GeForce RTX 30, 40 and 50 series, L4, L40S, A100 and H100, one GPU per process, with driver 580 or newer.',
          'Models: the README lists Qwen, Gemma 4, gpt-oss, Nemotron-H, Muse Glimmer and other architectures in GGUF; the product page names fewer and says no mixture-of-experts or vision yet.',
          'Cost: free under Apache-2.0; the models it runs are published by other parties on Hugging Face.',
          'Basis: product page, README, server documentation, security file and release feed, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Flyx. Speed and quality statements below are the project\'s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Flyx',
        content: '**Flyx is an NVIDIA-only developer tool and its product page does not match its README, so read the README first.**',
        items: [
          'Hardware: [the README](https://github.com/enwove/flyx) lists GeForce RTX 30, 40 and 50 series, L4, L40S, A100 and H100 and requires NVIDIA driver 580 or newer; the pages read name no AMD, Apple silicon or CPU-only mode.',
          'Which page to trust: the [product page](https://enwove.ai/product/flyx) says a ~50 MB binary, tuning tables for 11 GPUs and a shorter model list, while the README says ~77 MB, 23 GPUs and more architectures, and its news list reaches version 0.4.2.',
          'Network: per the [server documentation](https://github.com/enwove/flyx/blob/main/docs/server.md) and [security file](https://github.com/enwove/flyx/blob/main/SECURITY.md), the server listens on 127.0.0.1 by default; `--host 0.0.0.0` or the dashboard\'s local-network switch opens it, and an `--api-key` is advised then.',
          'Alternatives: [llama.cpp](/power-local-llm/llama-cpp-explained), [vLLM](/power-local-llm/vllm-explained) or [TensorRT-LLM](/power-local-llm/tensorrt-llm-explained).',
          'What this page adds: the hardware limit, the page-versus-README mismatch and the network default in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Flyx.',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'What Is Flyx?',
        content: [
          '**Flyx is a local inference engine: one program that loads a language model onto an NVIDIA GPU and serves it to your browser, scripts and coding agents.** According to the README, it runs GGUF files as they are, tunes itself per GPU, offers speculative decoding to speed up generation and can spill the context cache into system RAM when video memory runs out.',
          'Enwove, the company behind it, calls itself "the efficiency layer for AI" on [enwove.ai](https://enwove.ai) and lists Flyx under open source; the code is at [enwove/flyx](https://github.com/enwove/flyx). The README describes a built-in dashboard for choosing a model, chatting and, on Windows, launching Claude Code or Codex CLI, plus Discord and WeChat groups for support; PromptQuorum tried none of this.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Flyx is a downloaded program: a single .exe on Windows or a tarball on Linux, with an optional Docker build.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows',
            'How to get it': 'Double-click the `.exe` from [GitHub Releases](https://github.com/enwove/flyx/releases); the dashboard opens',
          },
          {
            Option: 'Linux or WSL2',
            'How to get it': 'Extract the tarball and run `./bin/flyx serve`',
          },
          {
            Option: 'Model download',
            'How to get it': 'Per the README, `flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL` loads a Hugging Face GGUF directly',
          },
          {
            Option: 'Docker',
            'How to get it': 'Optional; the README gives a build from the repository and an API key for a published port',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, Apache-2.0',
          },
          {
            Option: 'Website',
            'How to get it': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            Option: 'Source code',
            'How to get it': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No privacy policy link found on enwove.ai',
          },
        ],
        note: 'GitHub lists release v0.4.2 of 22 December 2026. PromptQuorum did not download or run it.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Flyx needs an NVIDIA GPU from the RTX 30 series up (or an L4, L40S, A100 or H100), driver 580 or newer, and Windows, Linux or WSL2.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'GPU',
            'What the sources say': 'GeForce RTX 30, 40 and 50 series, L4, L40S, A100, H100 (sm_80 to sm_120); one GPU per process',
          },
          {
            Item: 'Driver',
            'What the sources say': 'NVIDIA driver 580 or newer; no CUDA Toolkit, Python or Docker needed, per the README',
          },
          {
            Item: 'Platforms',
            'What the sources say': 'Windows (native), Linux, WSL2',
          },
          {
            Item: 'Memory',
            'What the sources say': 'No single figure; context, K/V precision and GPU/RAM placement are sized automatically from available memory, per the README',
          },
          {
            Item: 'Models',
            'What the sources say': 'Text models in GGUF or the project\'s `.flyx` format, with vision for some architectures; the README table lists them',
          },
          {
            Item: 'Not listed',
            'What the sources say': 'AMD or Intel GPUs, Apple silicon, CPU-only operation',
          },
        ],
        note: 'On WSL2 the README advises keeping model files on the Linux filesystem because `/mnt/<drive>` slows loading. PromptQuorum did not test any setup.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Network Use',
        content: [
          '**The pages read describe no telemetry or phone-home behaviour, and the server listens on 127.0.0.1 by default.** Per the security file, management endpoints answer only this machine or a holder of the API key, and a request forwarded by a proxy always needs the key; the dashboard has a switch to serve on the local network that takes effect after a restart.',
          'Models are fetched from Hugging Face by name, and the documentation says downloads are checked against the Hub\'s SHA-256 metadata. Neither the product page nor the README states whether the program sends anything to Enwove; PromptQuorum did not check the code or network traffic.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements from the project\'s documentation, not findings about the code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed claims.** Figures such as up to 6 times faster generation and the tokens-per-second tables are the project\'s own; PromptQuorum ran no benchmark.',
          '**Accuracy.** The README says kernels are tested against a float64 reference and that speculative decoding matches plain decoding token for token; this was not checked.',
          '**Product page.** Its figures (~50 MB, 11 GPUs, 256K context) differ from the README (~77 MB, 23 GPUs); which matches the current download was not checked.',
          '**Other hardware.** Nothing in the pages read supports AMD, Apple silicon or CPU-only use, and the documentation may change.',
          '**Maker.** The site names Enwove and a contact address; no postal address, privacy policy or imprint was found, so no headquarters is stated.',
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
            App: '[llama.cpp](/power-local-llm/llama-cpp-explained)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Foundational C++ engine behind many other tools, runs anywhere including Apple silicon',
          },
          {
            App: '[vLLM](/power-local-llm/vllm-explained)',
            Platforms: 'Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'High-throughput serving for multi-user GPU deployments',
          },
          {
            App: '[TensorRT-LLM](/power-local-llm/tensorrt-llm-explained)',
            Platforms: 'Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'NVIDIA-optimized inference for NVIDIA GPU rigs',
          },
        ],
        note: 'Flyx is aimed at one NVIDIA GPU per process and GGUF files; confirm each project\'s current platforms, license and price on its own page. None was tested against Flyx here.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Flyx work with Claude Code or the OpenAI SDK?',
            a: 'Per the README, it speaks OpenAI Chat Completions and Responses and Anthropic Messages with tool calls: point OpenAI SDKs at `http://127.0.0.1:8080/v1` and Claude Code at `http://127.0.0.1:8080`. On Windows the dashboard can launch Claude Code or Codex CLI. PromptQuorum did not try it.',
          },
          {
            q: 'Who makes Flyx?',
            a: 'Enwove, which calls itself "the efficiency layer for AI" on its website; the site gives a contact email address and no company address.',
          },
          {
            q: 'How do I get help or report a bug?',
            a: 'The README lists a Discord server, a WeChat group and GitHub Issues, and asks that security problems go through GitHub\'s private vulnerability reporting.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Flyx is a free, Apache-2.0 engine for running GGUF models quickly on a single NVIDIA GPU, with a local-only network default, a built-in dashboard and clear driver and GPU lists. Against that, it runs on NVIDIA hardware only, its product page is older than its README on size, GPU count and models, no privacy policy or imprint was found, and none of its speed claims was tested here. It suits developers with an RTX 30 series card or newer who want a single-file server; anyone on AMD, Apple silicon or a CPU should compare llama.cpp first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Flyx product page](https://enwove.ai/product/flyx) — features, quick start and FAQ, checked 25 December 2026.',
          '[Flyx on GitHub](https://github.com/enwove/flyx) — README, Apache-2.0 license and release v0.4.2, checked 25 December 2026.',
          '[Server documentation](https://github.com/enwove/flyx/blob/main/docs/server.md) and [security file](https://github.com/enwove/flyx/blob/main/SECURITY.md) — network defaults and API key, checked 25 December 2026.',
          '[Model documentation](https://github.com/enwove/flyx/blob/main/docs/models.md) — Hugging Face loading and download checks, checked 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the portable C++ engine behind many local tools.',
          '[vLLM Explained](/power-local-llm/vllm-explained) — high-throughput serving for GPU deployments.',
          '[TensorRT-LLM Explained](/power-local-llm/tensorrt-llm-explained) — NVIDIA\'s engine for NVIDIA GPUs.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Flyx: NVIDIA GPUs Only, and Its Website Lags the README',
      description: 'Flyx review: a free Apache-2.0 local LLM inference engine for NVIDIA GPUs. Hardware limits, install paths, network defaults and where the product page and README disagree.',
      url: 'https://www.promptquorum.com/power-local-llm/flyx-review',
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
        audienceType: 'Developers evaluating a local LLM inference engine for NVIDIA GPUs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Flyx',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM inference',
        },
        {
          '@type': 'Thing',
          name: 'NVIDIA GPU',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/flyx-review',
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
          name: 'Flyx Review',
          item: 'https://www.promptquorum.com/power-local-llm/flyx-review',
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
    title: 'Flyx: Nur NVIDIA-GPUs, und die Website hinkt der README hinterher',
    seoTitle: 'Flyx: Nur NVIDIA-GPUs; Website hinkt der README nach',
    intro: 'Flyx ist eine kostenlose lokale LLM-Inferenz-Engine von Enwove unter Apache-2.0, die GGUF-Modelle auf NVIDIA-GPUs ausführt und über OpenAI- und Anthropic-kompatible APIs bereitstellt; Produktseite: [enwove.ai/product/flyx](https://enwove.ai/product/flyx), Code: [enwove/flyx](https://github.com/enwove/flyx). Diese Besprechung stützt sich auf Produktseite, README, Server-Dokumentation, Sicherheitsdatei und Release-Feed, geprüft am 25. Dezember 2026; PromptQuorum hat Flyx weder installiert noch getestet.',
    metaDescription: 'Flyx im Überblick: kostenlose lokale LLM-Engine nur für NVIDIA-GPUs, Produktseite älter als die README. Hardware, Installation, Netzwerk, Alternativen.',
    twitterDescription: 'Flyx im Überblick: kostenlose lokale LLM-Engine nur für NVIDIA-GPUs, Produktseite älter als die README. Hardware, Installation, Netzwerk, Alternativen.',
    audience: 'Entwickler mit NVIDIA-GPU, die wissen wollen, was Flyx braucht, wie es installiert wird, was der Server standardmäßig freigibt und wo Produktseite und README voneinander abweichen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flyx Überblick',
    targetKeywords: [
      'flyx test',
      'flyx inferenz engine',
      'flyx vs llama.cpp',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx (Version 0.4.2, veröffentlicht am 22. Dezember 2026) ist eine kostenlose lokale LLM-Inferenz-Engine unter Apache-2.0, die GGUF-Modelle auf NVIDIA GeForce RTX 30, 40 und 50, L4, L40S, A100 und H100 unter Windows, Linux oder WSL2 ausführt.** **Sie braucht NVIDIA-Treiber 580 oder neuer, und ihre Produktseite ist bei Binärgröße, abgestimmten GPUs und unterstützten Modellen älter als die README.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Flyx auch auf AMD-, Intel- oder Apple-Hardware?',
        answer: 'Die gelesenen Seiten nennen weder AMD noch Apple Silicon noch einen reinen CPU-Betrieb: Die README führt nur NVIDIA-GPUs auf, eine GPU pro Prozess. PromptQuorum hat es nicht getestet.',
        bullets: [
          'Windows (nativ), Linux und WSL2; NVIDIA-Treiber 580 oder neuer, laut README ohne CUDA Toolkit, Python oder Docker.',
          'Stellt die APIs OpenAI Chat Completions und Responses sowie Anthropic Messages bereit; der Server lauscht standardmäßig auf 127.0.0.1.',
          'Kostenlos unter Apache-2.0; Modelle stammen von Hugging Face oder aus lokalen GGUF-Dateien.',
          'Geschwindigkeitsangaben wie „bis zu 6-mal schnellere Generierung“ stammen vom Projekt selbst.',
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
        label: 'Bevor Sie Flyx installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Flyx?',
        anchor: 'what-is-flyx',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Datenfluss und Netzwerknutzung',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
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
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Flyx ist eine Apache-2.0-Inferenz-Engine, die GGUF-Sprachmodelle auf NVIDIA-GPUs ausführt und über OpenAI- und Anthropic-kompatible APIs sowie ein eingebautes Web-Dashboard bereitstellt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden ein Programm herunter, starten es, wählen ein Modell von Hugging Face oder aus einer Datei und richten Ihr SDK oder Ihren Coding-Agenten auf eine lokale Adresse auf Ihrem Rechner.',
          },
        ],
        items: [
          'Pflege: Version 0.4.2 erschien am 22. Dezember 2026, der Release-Feed zeigt 0.4.1 zwei Tage zuvor; das Projekt ist aktiv, eine Warnung vor einem verwaisten Projekt gilt nicht.',
          'Hardware: GeForce RTX 30, 40 und 50, L4, L40S, A100 und H100, eine GPU pro Prozess, mit Treiber 580 oder neuer.',
          'Modelle: Die README nennt Qwen, Gemma 4, gpt-oss, Nemotron-H, Muse Glimmer und weitere Architekturen als GGUF; die Produktseite nennt weniger und sagt, noch kein Mixture-of-Experts und keine Bildverarbeitung.',
          'Kosten: kostenlos unter Apache-2.0; die ausgeführten Modelle stammen von Dritten auf Hugging Face.',
          'Grundlage: Produktseite, README, Server-Dokumentation, Sicherheitsdatei und Release-Feed, gelesen am 25. Dezember 2026, ohne eigene Tests.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Flyx weder installiert, ausgeführt noch gemessen. Aussagen zu Geschwindigkeit und Qualität stammen vom Projekt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Flyx installieren',
        content: '**Flyx ist ein reines NVIDIA-Entwicklerwerkzeug, und seine Produktseite stimmt nicht mit der README überein; lesen Sie daher zuerst die README.**',
        items: [
          'Hardware: Die [README](https://github.com/enwove/flyx) nennt GeForce RTX 30, 40 und 50, L4, L40S, A100 und H100 und verlangt NVIDIA-Treiber 580 oder neuer; die gelesenen Seiten nennen weder AMD noch Apple Silicon noch einen reinen CPU-Betrieb.',
          'Welcher Seite trauen: Die [Produktseite](https://enwove.ai/product/flyx) nennt ein ~50-MB-Binary, Abstimmungstabellen für 11 GPUs und eine kürzere Modellliste, die README dagegen ~77 MB, 23 GPUs und mehr Architekturen, und ihre Neuigkeitenliste reicht bis Version 0.4.2.',
          'Netzwerk: Laut [Server-Dokumentation](https://github.com/enwove/flyx/blob/main/docs/server.md) und [Sicherheitsdatei](https://github.com/enwove/flyx/blob/main/SECURITY.md) lauscht der Server standardmäßig auf 127.0.0.1; `--host 0.0.0.0` oder der Netzwerk-Schalter im Dashboard öffnet ihn, dann wird ein `--api-key` empfohlen.',
          'Alternativen: [llama.cpp](/de/power-local-llm/llama-cpp-explained), [vLLM](/de/power-local-llm/vllm-explained) oder [TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained).',
          'Was diese Seite ergänzt: die Hardware-Grenze, die Abweichung zwischen Produktseite und README und die Netzwerk-Voreinstellung an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Flyx weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'Was ist Flyx?',
        content: [
          '**Flyx ist eine lokale Inferenz-Engine: ein Programm, das ein Sprachmodell auf eine NVIDIA-GPU lädt und es für Browser, Skripte und Coding-Agenten bereitstellt.** Laut README führt es GGUF-Dateien unverändert aus, stimmt sich pro GPU selbst ab, bietet spekulatives Decodieren zur Beschleunigung und kann den Kontext-Cache in den Arbeitsspeicher auslagern, wenn der Grafikspeicher knapp wird.',
          'Enwove, die Firma dahinter, nennt sich auf [enwove.ai](https://enwove.ai) „the efficiency layer for AI“ und führt Flyx unter Open Source; der Code liegt bei [enwove/flyx](https://github.com/enwove/flyx). Die README beschreibt ein eingebautes Dashboard zum Wählen eines Modells, zum Chatten und unter Windows zum Starten von Claude Code oder Codex CLI sowie Discord- und WeChat-Gruppen für Support; PromptQuorum hat nichts davon ausprobiert.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Flyx ist ein heruntergeladenes Programm: eine einzelne .exe unter Windows oder ein Tarball unter Linux, optional mit Docker-Build.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Windows',
            Bezug: 'Doppelklick auf die `.exe` von [GitHub Releases](https://github.com/enwove/flyx/releases); das Dashboard öffnet sich',
          },
          {
            Option: 'Linux oder WSL2',
            Bezug: 'Tarball entpacken und `./bin/flyx serve` ausführen',
          },
          {
            Option: 'Modell laden',
            Bezug: 'Laut README lädt `flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL` ein GGUF direkt von Hugging Face',
          },
          {
            Option: 'Docker',
            Bezug: 'Optional; die README beschreibt einen Build aus dem Repository und einen API-Schlüssel für einen veröffentlichten Port',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos, Apache-2.0',
          },
          {
            Option: 'Website',
            Bezug: '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: 'Auf enwove.ai wurde kein Link zu einer Datenschutzerklärung gefunden',
          },
        ],
        note: 'GitHub führt Release v0.4.2 vom 22. Dezember 2026. PromptQuorum hat es weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Flyx braucht eine NVIDIA-GPU ab der RTX-30-Serie (oder L4, L40S, A100, H100), Treiber 580 oder neuer sowie Windows, Linux oder WSL2.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'GPU',
            'Angaben der Quellen': 'GeForce RTX 30, 40 und 50, L4, L40S, A100, H100 (sm_80 bis sm_120); eine GPU pro Prozess',
          },
          {
            Punkt: 'Treiber',
            'Angaben der Quellen': 'NVIDIA-Treiber 580 oder neuer; laut README kein CUDA Toolkit, Python oder Docker nötig',
          },
          {
            Punkt: 'Plattformen',
            'Angaben der Quellen': 'Windows (nativ), Linux, WSL2',
          },
          {
            Punkt: 'Speicher',
            'Angaben der Quellen': 'Keine einzelne Angabe; Kontext, K/V-Genauigkeit und GPU/RAM-Aufteilung werden laut README automatisch aus dem verfügbaren Speicher bestimmt',
          },
          {
            Punkt: 'Modelle',
            'Angaben der Quellen': 'Textmodelle als GGUF oder im projekteigenen `.flyx`-Format, bei einigen Architekturen mit Bildverarbeitung; die README-Tabelle listet sie',
          },
          {
            Punkt: 'Nicht genannt',
            'Angaben der Quellen': 'AMD- oder Intel-GPUs, Apple Silicon, reiner CPU-Betrieb',
          },
        ],
        note: 'Unter WSL2 rät die README, Modelldateien im Linux-Dateisystem zu halten, weil `/mnt/<Laufwerk>` das Laden verlangsamt. PromptQuorum hat keine Konfiguration getestet.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Netzwerknutzung',
        content: [
          '**Die gelesenen Seiten beschreiben weder Telemetrie noch Verbindungen nach Hause, und der Server lauscht standardmäßig auf 127.0.0.1.** Laut Sicherheitsdatei antworten Verwaltungs-Endpunkte nur dieser Maschine oder dem Inhaber des API-Schlüssels, und eine von einem Proxy weitergeleitete Anfrage braucht stets den Schlüssel; das Dashboard hat einen Schalter für den Betrieb im lokalen Netz, der nach einem Neustart greift.',
          'Modelle werden per Name von Hugging Face geladen, und laut Dokumentation werden Downloads gegen die SHA-256-Metadaten des Hubs geprüft. Weder Produktseite noch README sagen, ob das Programm etwas an Enwove sendet; PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen aus der Projekt-Dokumentation, keine Befunde zum Code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Geschwindigkeitsangaben.** Werte wie bis zu 6-mal schnellere Generierung und die Tabellen mit Token pro Sekunde stammen vom Projekt; PromptQuorum hat keinen Benchmark ausgeführt.',
          '**Genauigkeit.** Laut README sind Kernel gegen eine Float64-Referenz getestet und stimmt spekulatives Decodieren Token für Token mit normalem Decodieren überein; das wurde nicht geprüft.',
          '**Produktseite.** Ihre Werte (~50 MB, 11 GPUs, 256K Kontext) weichen von der README ab (~77 MB, 23 GPUs); welche zum aktuellen Download passen, wurde nicht geprüft.',
          '**Andere Hardware.** Nichts auf den gelesenen Seiten stützt AMD, Apple Silicon oder reinen CPU-Betrieb; die Dokumentation kann sich ändern.',
          '**Hersteller.** Die Website nennt Enwove und eine Kontaktadresse; eine Postanschrift, Datenschutzerklärung oder ein Impressum wurde nicht gefunden, daher wird kein Firmensitz genannt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[llama.cpp](/de/power-local-llm/llama-cpp-explained)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Grundlegende C++-Engine hinter vielen Werkzeugen, läuft überall, auch auf Apple Silicon',
          },
          {
            App: '[vLLM](/de/power-local-llm/vllm-explained)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'Durchsatzstarkes Serving für GPU-Einsätze mit mehreren Nutzern',
          },
          {
            App: '[TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained)',
            Plattformen: 'Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'Auf NVIDIA optimierte Inferenz für NVIDIA-GPU-Rechner',
          },
        ],
        note: 'Flyx zielt auf eine NVIDIA-GPU pro Prozess und GGUF-Dateien; prüfen Sie Plattformen, Lizenz und Preis jedes Projekts auf dessen eigener Seite. Keines wurde hier gegen Flyx getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Flyx mit Claude Code oder dem OpenAI-SDK?',
            a: 'Laut README spricht es OpenAI Chat Completions und Responses sowie Anthropic Messages mit Tool-Aufrufen: OpenAI-SDKs zeigen auf `http://127.0.0.1:8080/v1`, Claude Code auf `http://127.0.0.1:8080`. Unter Windows kann das Dashboard Claude Code oder Codex CLI starten. PromptQuorum hat es nicht ausprobiert.',
          },
          {
            q: 'Wer steckt hinter Flyx?',
            a: 'Enwove, das sich auf der Website „the efficiency layer for AI“ nennt; die Seite gibt eine Kontakt-E-Mail-Adresse und keine Firmenanschrift an.',
          },
          {
            q: 'Wie bekomme ich Hilfe oder melde einen Fehler?',
            a: 'Die README nennt einen Discord-Server, eine WeChat-Gruppe und GitHub Issues und bittet darum, Sicherheitsprobleme über die private Schwachstellenmeldung von GitHub zu melden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Flyx ist eine kostenlose Apache-2.0-Engine, um GGUF-Modelle schnell auf einer einzelnen NVIDIA-GPU auszuführen, mit nur lokal erreichbarer Netzwerk-Voreinstellung, eingebautem Dashboard und klaren Treiber- und GPU-Listen. Dagegen läuft sie nur auf NVIDIA-Hardware, ihre Produktseite ist bei Größe, GPU-Zahl und Modellen älter als die README, eine Datenschutzerklärung oder ein Impressum wurde nicht gefunden, und keine ihrer Geschwindigkeitsangaben wurde hier getestet. Sie eignet sich für Entwickler mit einer Karte ab der RTX-30-Serie, die einen Server in einer Datei wollen; wer AMD, Apple Silicon oder eine CPU nutzt, vergleicht zuerst llama.cpp.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Flyx-Produktseite](https://enwove.ai/product/flyx) — Funktionen, Schnellstart und FAQ, geprüft am 25. Dezember 2026.',
          '[Flyx auf GitHub](https://github.com/enwove/flyx) — README, Apache-2.0-Lizenz und Release v0.4.2, geprüft am 25. Dezember 2026.',
          '[Server-Dokumentation](https://github.com/enwove/flyx/blob/main/docs/server.md) und [Sicherheitsdatei](https://github.com/enwove/flyx/blob/main/SECURITY.md) — Netzwerk-Voreinstellung und API-Schlüssel, geprüft am 25. Dezember 2026.',
          '[Modell-Dokumentation](https://github.com/enwove/flyx/blob/main/docs/models.md) — Laden von Hugging Face und Download-Prüfung, geprüft am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[llama.cpp im Überblick](/de/power-local-llm/llama-cpp-explained) — die portable C++-Engine hinter vielen lokalen Werkzeugen.',
          '[vLLM im Überblick](/de/power-local-llm/vllm-explained) — durchsatzstarkes Serving für GPU-Einsätze.',
          '[TensorRT-LLM im Überblick](/de/power-local-llm/tensorrt-llm-explained) — NVIDIAs Engine für NVIDIA-GPUs.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Flyx: solo GPU NVIDIA, y su web va por detrás del README',
    seoTitle: 'Flyx: solo GPU NVIDIA; su web va por detrás del README',
    intro: 'Flyx es un motor gratuito de inferencia local de LLM de Enwove, con licencia Apache-2.0, que ejecuta modelos GGUF en GPU NVIDIA y los sirve con APIs compatibles con OpenAI y Anthropic; tiene una página de producto en [enwove.ai/product/flyx](https://enwove.ai/product/flyx) y el código en [enwove/flyx](https://github.com/enwove/flyx). Esta reseña refleja la página de producto, el README, la documentación del servidor, el archivo de seguridad y el feed de versiones, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Flyx.',
    metaDescription: 'Reseña de Flyx: motor de LLM local gratuito solo para GPU NVIDIA, con página de producto más antigua que su README. Hardware, instalación y alternativas.',
    twitterDescription: 'Reseña de Flyx: motor de LLM local gratuito solo para GPU NVIDIA, con página de producto más antigua que su README. Hardware, instalación y alternativas.',
    audience: 'Desarrolladores con una GPU NVIDIA que quieren saber qué necesita Flyx, cómo se instala, qué expone su servidor por defecto y en qué se contradicen su página de producto y su README.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Flyx',
    targetKeywords: [
      'reseña flyx',
      'flyx motor de inferencia',
      'flyx vs llama.cpp',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx (versión 0.4.2, publicada el 22 de diciembre de 2026) es un motor gratuito de inferencia local de LLM con licencia Apache-2.0 que ejecuta modelos GGUF en GPU NVIDIA GeForce RTX serie 30, 40 y 50, L4, L40S, A100 y H100 bajo Windows, Linux o WSL2.** **Necesita el controlador NVIDIA 580 o posterior, y su página de producto es más antigua que el README en tamaño del binario, GPU afinadas y modelos admitidos.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Flyx en hardware AMD, Intel o Apple?',
        answer: 'Las páginas leídas no citan AMD, Apple silicon ni un modo solo CPU: el README lista solo GPU NVIDIA, una GPU por proceso. PromptQuorum no lo ha probado.',
        bullets: [
          'Windows (nativo), Linux y WSL2; controlador NVIDIA 580 o posterior, sin necesitar CUDA Toolkit, Python ni Docker, según el README.',
          'Ofrece las APIs OpenAI Chat Completions y Responses y Anthropic Messages; el servidor escucha por defecto en 127.0.0.1.',
          'Gratis con Apache-2.0; los modelos vienen de Hugging Face o de archivos GGUF locales.',
          'Cifras de velocidad como «hasta 6 veces más rápido al generar» son del propio proyecto.',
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
        label: 'Antes de instalar Flyx',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Flyx?',
        anchor: 'what-is-flyx',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Flujo de datos y uso de red',
        anchor: 'privacy',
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
            text: 'Flyx es un motor de inferencia con licencia Apache-2.0 que ejecuta modelos de lenguaje GGUF en GPU NVIDIA y los sirve con APIs compatibles con OpenAI y Anthropic y un panel web integrado.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un programa, lo inicias, eliges un modelo de Hugging Face o de un archivo y apuntas tu SDK o tu agente de programación a una dirección local de tu propia máquina.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.4.2 se publicó el 22 de diciembre de 2026 y el feed muestra la 0.4.1 dos días antes, así que está activo; no se aplica aviso de proyecto abandonado.',
          'Hardware: GeForce RTX serie 30, 40 y 50, L4, L40S, A100 y H100, una GPU por proceso, con controlador 580 o posterior.',
          'Modelos: el README lista Qwen, Gemma 4, gpt-oss, Nemotron-H, Muse Glimmer y otras arquitecturas en GGUF; la página de producto cita menos y dice que aún no hay mezcla de expertos ni visión.',
          'Coste: gratis con Apache-2.0; los modelos que ejecuta los publican terceros en Hugging Face.',
          'Base: página de producto, README, documentación del servidor, archivo de seguridad y feed de versiones, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Flyx. Las afirmaciones de velocidad y calidad son del propio proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Flyx',
        content: '**Flyx es una herramienta para desarrolladores solo para NVIDIA y su página de producto no coincide con el README, así que lee primero el README.**',
        items: [
          'Hardware: [el README](https://github.com/enwove/flyx) lista GeForce RTX serie 30, 40 y 50, L4, L40S, A100 y H100 y exige el controlador NVIDIA 580 o posterior; las páginas leídas no citan AMD, Apple silicon ni un modo solo CPU.',
          'En qué página confiar: la [página de producto](https://enwove.ai/product/flyx) habla de un binario de ~50 MB, tablas de afinado para 11 GPU y una lista de modelos más corta, mientras el README dice ~77 MB, 23 GPU y más arquitecturas, y su lista de novedades llega a la versión 0.4.2.',
          'Red: según la [documentación del servidor](https://github.com/enwove/flyx/blob/main/docs/server.md) y el [archivo de seguridad](https://github.com/enwove/flyx/blob/main/SECURITY.md), el servidor escucha por defecto en 127.0.0.1; `--host 0.0.0.0` o el interruptor de red local del panel lo abre, y entonces se aconseja una `--api-key`.',
          'Alternativas: [llama.cpp](/es/power-local-llm/llama-cpp-explained), [vLLM](/es/power-local-llm/vllm-explained) o [TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained).',
          'Lo que añade esta página: el límite de hardware, la discrepancia entre página de producto y README y la configuración de red por defecto en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Flyx.',
      },
      overview: {
        id: 'what-is-flyx',
        title: '¿Qué es Flyx?',
        content: [
          '**Flyx es un motor de inferencia local: un programa que carga un modelo de lenguaje en una GPU NVIDIA y lo sirve a tu navegador, tus scripts y tus agentes de programación.** Según el README, ejecuta archivos GGUF tal cual, se afina solo por GPU, ofrece decodificación especulativa para acelerar la generación y puede volcar la caché de contexto a la RAM del sistema cuando se agota la memoria de vídeo.',
          'Enwove, la empresa detrás, se presenta en [enwove.ai](https://enwove.ai) como «the efficiency layer for AI» y lista Flyx como código abierto; el código está en [enwove/flyx](https://github.com/enwove/flyx). El README describe un panel integrado para elegir modelo, chatear y, en Windows, lanzar Claude Code o Codex CLI, además de grupos de Discord y WeChat para soporte; PromptQuorum no probó nada de esto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Flyx es un programa que se descarga: un único .exe en Windows o un tarball en Linux, con una compilación Docker opcional.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': 'Doble clic en el `.exe` de [GitHub Releases](https://github.com/enwove/flyx/releases); se abre el panel',
          },
          {
            'Opción': 'Linux o WSL2',
            'Cómo obtenerlo': 'Extrae el tarball y ejecuta `./bin/flyx serve`',
          },
          {
            'Opción': 'Descarga de modelos',
            'Cómo obtenerlo': 'Según el README, `flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL` carga un GGUF de Hugging Face directamente',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': 'Opcional; el README da una compilación desde el repositorio y una clave de API para un puerto publicado',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis, Apache-2.0',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró en enwove.ai un enlace a una política de privacidad',
          },
        ],
        note: 'GitHub lista la versión v0.4.2 del 22 de diciembre de 2026. PromptQuorum no la descargó ni la ejecutó.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Flyx necesita una GPU NVIDIA de la serie RTX 30 en adelante (o L4, L40S, A100 o H100), controlador 580 o posterior y Windows, Linux o WSL2.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'GPU',
            'Lo que dicen las fuentes': 'GeForce RTX serie 30, 40 y 50, L4, L40S, A100, H100 (sm_80 a sm_120); una GPU por proceso',
          },
          {
            Elemento: 'Controlador',
            'Lo que dicen las fuentes': 'Controlador NVIDIA 580 o posterior; sin CUDA Toolkit, Python ni Docker, según el README',
          },
          {
            Elemento: 'Plataformas',
            'Lo que dicen las fuentes': 'Windows (nativo), Linux, WSL2',
          },
          {
            Elemento: 'Memoria',
            'Lo que dicen las fuentes': 'Sin cifra única; contexto, precisión de K/V y reparto GPU/RAM se dimensionan solos según la memoria disponible, según el README',
          },
          {
            Elemento: 'Modelos',
            'Lo que dicen las fuentes': 'Modelos de texto en GGUF o en el formato `.flyx` del proyecto, con visión en algunas arquitecturas; la tabla del README las lista',
          },
          {
            Elemento: 'No figuran',
            'Lo que dicen las fuentes': 'GPU AMD o Intel, Apple silicon, uso solo con CPU',
          },
        ],
        note: 'En WSL2 el README aconseja guardar los modelos en el sistema de archivos de Linux porque `/mnt/<unidad>` ralentiza la carga. PromptQuorum no probó ninguna configuración.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y uso de red',
        content: [
          '**Las páginas leídas no describen telemetría ni comunicación con el fabricante, y el servidor escucha por defecto en 127.0.0.1.** Según el archivo de seguridad, los endpoints de gestión responden solo a esta máquina o a quien tenga la clave de API, y una petición reenviada por un proxy siempre necesita la clave; el panel tiene un interruptor para servir en la red local que se aplica tras reiniciar.',
          'Los modelos se descargan de Hugging Face por nombre, y la documentación dice que las descargas se comprueban con los metadatos SHA-256 del Hub. Ni la página de producto ni el README dicen si el programa envía algo a Enwove; PromptQuorum no revisó el código ni el tráfico de red.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones de la documentación del proyecto, no hallazgos sobre el código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Cifras de velocidad.** Valores como hasta 6 veces más rápido al generar y las tablas de tokens por segundo son del proyecto; PromptQuorum no ejecutó ningún benchmark.',
          '**Precisión.** El README dice que los kernels se prueban contra una referencia float64 y que la decodificación especulativa coincide token por token con la normal; no se comprobó.',
          '**Página de producto.** Sus cifras (~50 MB, 11 GPU, contexto de 256K) difieren del README (~77 MB, 23 GPU); no se comprobó cuáles coinciden con la descarga actual.',
          '**Otro hardware.** Nada en las páginas leídas respalda AMD, Apple silicon ni uso solo con CPU, y la documentación puede cambiar.',
          '**Fabricante.** El sitio nombra a Enwove y una dirección de contacto; no se halló dirección postal, política de privacidad ni aviso legal, así que no se indica sede.',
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
            App: '[llama.cpp](/es/power-local-llm/llama-cpp-explained)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Motor C++ fundamental tras muchas herramientas, funciona en todas partes, incluido Apple silicon',
          },
          {
            App: '[vLLM](/es/power-local-llm/vllm-explained)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Servicio de alto rendimiento para despliegues multiusuario con GPU',
          },
          {
            App: '[TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained)',
            Plataformas: 'Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Inferencia optimizada para equipos con GPU NVIDIA',
          },
        ],
        note: 'Flyx apunta a una GPU NVIDIA por proceso y a archivos GGUF; confirma plataformas, licencia y precio actuales de cada proyecto en su propia página. Ninguno se probó frente a Flyx aquí.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Flyx con Claude Code o el SDK de OpenAI?',
            a: 'Según el README, habla OpenAI Chat Completions y Responses y Anthropic Messages con llamadas a herramientas: apunta los SDK de OpenAI a `http://127.0.0.1:8080/v1` y Claude Code a `http://127.0.0.1:8080`. En Windows el panel puede lanzar Claude Code o Codex CLI. PromptQuorum no lo probó.',
          },
          {
            q: '¿Quién hace Flyx?',
            a: 'Enwove, que en su web se presenta como «the efficiency layer for AI»; el sitio da un correo de contacto y ninguna dirección de empresa.',
          },
          {
            q: '¿Cómo pido ayuda o informo de un fallo?',
            a: 'El README lista un servidor de Discord, un grupo de WeChat y GitHub Issues, y pide enviar los problemas de seguridad por el informe privado de vulnerabilidades de GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Flyx es un motor gratuito con licencia Apache-2.0 para ejecutar modelos GGUF rápido en una sola GPU NVIDIA, con red solo local por defecto, panel integrado y listas claras de controlador y GPU. En contra, funciona solo con hardware NVIDIA, su página de producto es más antigua que su README en tamaño, número de GPU y modelos, no se halló política de privacidad ni aviso legal y ninguna de sus cifras de velocidad se probó aquí. Encaja con desarrolladores con una tarjeta RTX serie 30 o posterior que quieren un servidor en un solo archivo; quien use AMD, Apple silicon o CPU debería comparar primero llama.cpp.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página de producto de Flyx](https://enwove.ai/product/flyx) — funciones, inicio rápido y FAQ, consultada el 25 de diciembre de 2026.',
          '[Flyx en GitHub](https://github.com/enwove/flyx) — README, licencia Apache-2.0 y versión v0.4.2, consultados el 25 de diciembre de 2026.',
          '[Documentación del servidor](https://github.com/enwove/flyx/blob/main/docs/server.md) y [archivo de seguridad](https://github.com/enwove/flyx/blob/main/SECURITY.md) — red por defecto y clave de API, consultados el 25 de diciembre de 2026.',
          '[Documentación de modelos](https://github.com/enwove/flyx/blob/main/docs/models.md) — carga desde Hugging Face y comprobación de descargas, consultada el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Guía de llama.cpp](/es/power-local-llm/llama-cpp-explained) — el motor C++ portátil tras muchas herramientas locales.',
          '[Guía de vLLM](/es/power-local-llm/vllm-explained) — servicio de alto rendimiento para despliegues con GPU.',
          '[Guía de TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained) — el motor de NVIDIA para GPU NVIDIA.',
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
    theme: 'Overview & Reference',
    title: 'Flyx : GPU NVIDIA seulement, et son site retarde sur le README',
    seoTitle: 'Flyx : GPU NVIDIA seulement, site en retard sur le README',
    intro: 'Flyx est un moteur d’inférence LLM local gratuit d’Enwove, sous licence Apache-2.0, qui exécute des modèles GGUF sur GPU NVIDIA et les sert via des API compatibles OpenAI et Anthropic ; page produit sur [enwove.ai/product/flyx](https://enwove.ai/product/flyx), code sur [enwove/flyx](https://github.com/enwove/flyx). Cette fiche reflète la page produit, le README, la documentation du serveur, le fichier de sécurité et le flux de versions, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Flyx.',
    metaDescription: 'Avis sur Flyx : moteur LLM local gratuit pour GPU NVIDIA seulement, page produit plus ancienne que son README. Matériel, installation, alternatives.',
    twitterDescription: 'Avis sur Flyx : moteur LLM local gratuit pour GPU NVIDIA seulement, page produit plus ancienne que son README. Matériel, installation, alternatives.',
    audience: 'Développeurs avec un GPU NVIDIA qui veulent savoir ce que Flyx exige, comment il s’installe, ce que son serveur expose par défaut et où sa page produit et son README se contredisent.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Flyx',
    targetKeywords: [
      'avis flyx',
      'flyx moteur d’inférence',
      'flyx vs llama.cpp',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx (version 0.4.2, publiée le 22 décembre 2026) est un moteur d’inférence LLM local gratuit sous licence Apache-2.0 qui exécute des modèles GGUF sur GPU NVIDIA GeForce RTX séries 30, 40 et 50, L4, L40S, A100 et H100 sous Windows, Linux ou WSL2.** **Il exige le pilote NVIDIA 580 ou plus récent, et sa page produit est plus ancienne que le README sur la taille du binaire, le nombre de GPU réglés et les modèles pris en charge.**',
    quickAnswerTop: {
      fr: {
        question: 'Flyx fonctionne-t-il sur du matériel AMD, Intel ou Apple ?',
        answer: 'Les pages lues ne mentionnent ni AMD, ni Apple silicon, ni mode CPU seul : le README ne liste que des GPU NVIDIA, un GPU par processus. PromptQuorum ne l’a pas testé.',
        bullets: [
          'Windows (natif), Linux et WSL2 ; pilote NVIDIA 580 ou plus récent, sans CUDA Toolkit, Python ni Docker, selon le README.',
          'Sert les API OpenAI Chat Completions et Responses et Anthropic Messages ; le serveur écoute par défaut sur 127.0.0.1.',
          'Gratuit sous Apache-2.0 ; les modèles viennent de Hugging Face ou de fichiers GGUF locaux.',
          'Les chiffres de vitesse comme « jusqu’à 6 fois plus rapide en génération » sont ceux du projet.',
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
        label: 'Avant d’installer Flyx',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Flyx ?',
        anchor: 'what-is-flyx',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Flux de données et usage du réseau',
        anchor: 'privacy',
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
        label: 'Lectures associées',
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
            text: 'Flyx est un moteur d’inférence sous licence Apache-2.0 qui exécute des modèles de langage GGUF sur GPU NVIDIA et les sert via des API compatibles OpenAI et Anthropic et un tableau de bord web intégré.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un programme, le lancez, choisissez un modèle sur Hugging Face ou dans un fichier et pointez votre SDK ou votre agent de code vers une adresse locale de votre machine.',
          },
        ],
        items: [
          'Maintenance : la version 0.4.2 est sortie le 22 décembre 2026 et le flux montre la 0.4.1 deux jours avant ; le projet est actif, aucun avertissement de projet abandonné ne s’applique.',
          'Matériel : GeForce RTX séries 30, 40 et 50, L4, L40S, A100 et H100, un GPU par processus, avec pilote 580 ou plus récent.',
          'Modèles : le README liste Qwen, Gemma 4, gpt-oss, Nemotron-H, Muse Glimmer et d’autres architectures en GGUF ; la page produit en cite moins et dit pas encore de mélange d’experts ni de vision.',
          'Coût : gratuit sous Apache-2.0 ; les modèles exécutés sont publiés par des tiers sur Hugging Face.',
          'Base : page produit, README, documentation du serveur, fichier de sécurité et flux de versions, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Flyx. Les affirmations de vitesse et de qualité viennent du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Flyx',
        content: '**Flyx est un outil de développeur réservé à NVIDIA et sa page produit ne correspond pas à son README ; lisez donc d’abord le README.**',
        items: [
          'Matériel : [le README](https://github.com/enwove/flyx) liste GeForce RTX séries 30, 40 et 50, L4, L40S, A100 et H100 et exige le pilote NVIDIA 580 ou plus récent ; les pages lues ne mentionnent ni AMD, ni Apple silicon, ni mode CPU seul.',
          'Quelle page croire : la [page produit](https://enwove.ai/product/flyx) parle d’un binaire d’environ 50 Mo, de tables de réglage pour 11 GPU et d’une liste de modèles plus courte, alors que le README dit environ 77 Mo, 23 GPU et plus d’architectures, et sa liste d’actualités atteint la version 0.4.2.',
          'Réseau : selon la [documentation du serveur](https://github.com/enwove/flyx/blob/main/docs/server.md) et le [fichier de sécurité](https://github.com/enwove/flyx/blob/main/SECURITY.md), le serveur écoute par défaut sur 127.0.0.1 ; `--host 0.0.0.0` ou le bouton de réseau local du tableau de bord l’ouvre, et une `--api-key` est alors conseillée.',
          'Alternatives : [llama.cpp](/fr/power-local-llm/llama-cpp-explained), [vLLM](/fr/power-local-llm/vllm-explained) ou [TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained).',
          'Ce que cette page ajoute : la limite matérielle, l’écart entre page produit et README et la valeur réseau par défaut en un seul endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Flyx.',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'Qu’est-ce que Flyx ?',
        content: [
          '**Flyx est un moteur d’inférence local : un programme qui charge un modèle de langage sur un GPU NVIDIA et le sert à votre navigateur, vos scripts et vos agents de code.** Selon le README, il exécute les fichiers GGUF tels quels, se règle seul par GPU, propose le décodage spéculatif pour accélérer la génération et peut déborder le cache de contexte vers la RAM quand la mémoire vidéo manque.',
          'Enwove, l’entreprise derrière, se présente sur [enwove.ai](https://enwove.ai) comme « the efficiency layer for AI » et range Flyx dans l’open source ; le code est sur [enwove/flyx](https://github.com/enwove/flyx). Le README décrit un tableau de bord intégré pour choisir un modèle, discuter et, sous Windows, lancer Claude Code ou Codex CLI, ainsi que des groupes Discord et WeChat pour l’assistance ; PromptQuorum n’a rien essayé de cela.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Flyx est un programme à télécharger : un seul .exe sous Windows ou une archive tar sous Linux, avec un build Docker facultatif.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows',
            'Comment l’obtenir': 'Double-clic sur le `.exe` depuis [GitHub Releases](https://github.com/enwove/flyx/releases) ; le tableau de bord s’ouvre',
          },
          {
            Option: 'Linux ou WSL2',
            'Comment l’obtenir': 'Extraire l’archive et lancer `./bin/flyx serve`',
          },
          {
            Option: 'Téléchargement de modèle',
            'Comment l’obtenir': 'Selon le README, `flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL` charge directement un GGUF de Hugging Face',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': 'Facultatif ; le README donne un build depuis le dépôt et une clé d’API pour un port publié',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, Apache-2.0',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucun lien vers une politique de confidentialité trouvé sur enwove.ai',
          },
        ],
        note: 'GitHub liste la version v0.4.2 du 22 décembre 2026. PromptQuorum ne l’a ni téléchargée ni exécutée.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Flyx exige un GPU NVIDIA de la série RTX 30 ou plus récent (ou L4, L40S, A100, H100), le pilote 580 ou plus récent et Windows, Linux ou WSL2.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'GPU',
            'Ce que disent les sources': 'GeForce RTX séries 30, 40 et 50, L4, L40S, A100, H100 (sm_80 à sm_120) ; un GPU par processus',
          },
          {
            'Élément': 'Pilote',
            'Ce que disent les sources': 'Pilote NVIDIA 580 ou plus récent ; ni CUDA Toolkit, ni Python, ni Docker selon le README',
          },
          {
            'Élément': 'Plateformes',
            'Ce que disent les sources': 'Windows (natif), Linux, WSL2',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Pas de chiffre unique ; contexte, précision K/V et répartition GPU/RAM sont dimensionnés automatiquement selon la mémoire disponible, d’après le README',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Modèles de texte en GGUF ou au format `.flyx` du projet, avec vision pour certaines architectures ; le tableau du README les liste',
          },
          {
            'Élément': 'Non mentionnés',
            'Ce que disent les sources': 'GPU AMD ou Intel, Apple silicon, usage CPU seul',
          },
        ],
        note: 'Sous WSL2, le README conseille de garder les modèles dans le système de fichiers Linux car `/mnt/<lecteur>` ralentit le chargement. PromptQuorum n’a testé aucune configuration.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et usage du réseau',
        content: [
          '**Les pages lues ne décrivent ni télémétrie ni communication vers l’éditeur, et le serveur écoute par défaut sur 127.0.0.1.** Selon le fichier de sécurité, les points d’accès de gestion ne répondent qu’à cette machine ou au détenteur de la clé d’API, et une requête transmise par un proxy exige toujours la clé ; le tableau de bord a un bouton pour servir sur le réseau local, effectif après redémarrage.',
          'Les modèles sont récupérés par nom sur Hugging Face, et la documentation dit que les téléchargements sont vérifiés par rapport aux métadonnées SHA-256 du Hub. Ni la page produit ni le README ne disent si le programme envoie quelque chose à Enwove ; PromptQuorum n’a vérifié ni le code ni le trafic réseau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de la documentation du projet, pas des constats sur le code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Chiffres de vitesse.** Des valeurs comme jusqu’à 6 fois plus rapide en génération et les tableaux de jetons par seconde viennent du projet ; PromptQuorum n’a exécuté aucun benchmark.',
          '**Exactitude.** Le README dit que les noyaux sont testés contre une référence float64 et que le décodage spéculatif coïncide jeton pour jeton avec le décodage normal ; cela n’a pas été vérifié.',
          '**Page produit.** Ses chiffres (~50 Mo, 11 GPU, contexte 256K) diffèrent du README (~77 Mo, 23 GPU) ; lesquels correspondent au téléchargement actuel n’a pas été vérifié.',
          '**Autre matériel.** Rien dans les pages lues ne soutient AMD, Apple silicon ni l’usage CPU seul, et la documentation peut changer.',
          '**Éditeur.** Le site nomme Enwove et une adresse de contact ; aucune adresse postale, politique de confidentialité ou mentions légales n’a été trouvée, donc aucun siège n’est indiqué.',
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
            Application: '[llama.cpp](/fr/power-local-llm/llama-cpp-explained)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Moteur C++ fondamental derrière de nombreux outils, tourne partout, y compris sur Apple silicon',
          },
          {
            Application: '[vLLM](/fr/power-local-llm/vllm-explained)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Service à haut débit pour déploiements GPU multi-utilisateurs',
          },
          {
            Application: '[TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained)',
            Plateformes: 'Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Inférence optimisée pour les machines à GPU NVIDIA',
          },
        ],
        note: 'Flyx vise un GPU NVIDIA par processus et des fichiers GGUF ; vérifiez plateformes, licence et prix actuels de chaque projet sur sa page. Aucun n’a été testé face à Flyx ici.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Flyx fonctionne-t-il avec Claude Code ou le SDK OpenAI ?',
            a: 'Selon le README, il parle OpenAI Chat Completions et Responses et Anthropic Messages avec appels d’outils : pointez les SDK OpenAI vers `http://127.0.0.1:8080/v1` et Claude Code vers `http://127.0.0.1:8080`. Sous Windows, le tableau de bord peut lancer Claude Code ou Codex CLI. PromptQuorum ne l’a pas essayé.',
          },
          {
            q: 'Qui fait Flyx ?',
            a: 'Enwove, qui se présente sur son site comme « the efficiency layer for AI » ; le site donne une adresse e-mail de contact et aucune adresse d’entreprise.',
          },
          {
            q: 'Comment obtenir de l’aide ou signaler un bug ?',
            a: 'Le README liste un serveur Discord, un groupe WeChat et GitHub Issues, et demande de signaler les problèmes de sécurité via le signalement privé de vulnérabilités de GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Flyx est un moteur gratuit sous licence Apache-2.0 pour exécuter rapidement des modèles GGUF sur un seul GPU NVIDIA, avec un réseau local par défaut, un tableau de bord intégré et des listes claires de pilotes et de GPU. En revanche, il ne fonctionne que sur du matériel NVIDIA, sa page produit est plus ancienne que son README sur la taille, le nombre de GPU et les modèles, aucune politique de confidentialité ni mention légale n’a été trouvée, et aucun de ses chiffres de vitesse n’a été testé ici. Il convient aux développeurs avec une carte RTX série 30 ou plus récente qui veulent un serveur en un seul fichier ; qui utilise AMD, Apple silicon ou un CPU comparera d’abord llama.cpp.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit de Flyx](https://enwove.ai/product/flyx) — fonctions, démarrage rapide et FAQ, consultée le 25 décembre 2026.',
          '[Flyx sur GitHub](https://github.com/enwove/flyx) — README, licence Apache-2.0 et version v0.4.2, consultés le 25 décembre 2026.',
          '[Documentation du serveur](https://github.com/enwove/flyx/blob/main/docs/server.md) et [fichier de sécurité](https://github.com/enwove/flyx/blob/main/SECURITY.md) — réseau par défaut et clé d’API, consultés le 25 décembre 2026.',
          '[Documentation des modèles](https://github.com/enwove/flyx/blob/main/docs/models.md) — chargement depuis Hugging Face et vérification des téléchargements, consultée le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Guide de llama.cpp](/fr/power-local-llm/llama-cpp-explained) — le moteur C++ portable derrière de nombreux outils locaux.',
          '[Guide de vLLM](/fr/power-local-llm/vllm-explained) — service à haut débit pour déploiements GPU.',
          '[Guide de TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained) — le moteur de NVIDIA pour GPU NVIDIA.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Flyx：NVIDIA GPU専用、サイトはREADMEより古い',
    seoTitle: 'Flyx：NVIDIA GPU専用で、サイトはREADMEより古い',
    intro: 'Flyxは、Enwoveが公開する無料のApache-2.0ライセンスのローカルLLM推論エンジンで、GGUFモデルをNVIDIA GPUで動かし、OpenAI互換とAnthropic互換のAPIで提供します。製品ページは[enwove.ai/product/flyx](https://enwove.ai/product/flyx)、コードは[enwove/flyx](https://github.com/enwove/flyx)です。本稿は2026年12月25日に確認した製品ページ、README、サーバー文書、セキュリティファイル、リリースフィードに基づいており、PromptQuorumはFlyxをインストールも検証もしていません。',
    metaDescription: 'Flyxのレビュー。NVIDIA GPU専用の無料ローカルLLMエンジンで、製品ページはREADMEより古い内容です。必要環境、導入、ネットワーク設定、代替を整理。',
    twitterDescription: 'Flyxのレビュー。NVIDIA GPU専用の無料ローカルLLMエンジンで、製品ページはREADMEより古い内容です。必要環境、導入、ネットワーク設定、代替を整理。',
    audience: 'NVIDIA GPUを持つ開発者で、Flyxの必要環境、導入方法、サーバーの既定の公開範囲、製品ページとREADMEの食い違いを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flyx レビュー',
    targetKeywords: [
      'flyx レビュー',
      'flyx 推論エンジン',
      'flyx llama.cpp 比較',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx（バージョン0.4.2、2026年12月22日公開）は、GGUFモデルをNVIDIA GeForce RTX 30・40・50シリーズ、L4、L40S、A100、H100でWindows、Linux、WSL2上に動かす、無料のApache-2.0ライセンスのローカルLLM推論エンジンです。** **NVIDIAドライバー580以降が必要で、製品ページはバイナリサイズ、調整済みGPU数、対応モデルについてREADMEより古い内容です。**',
    quickAnswerTop: {
      ja: {
        question: 'FlyxはAMD、Intel、Appleのハードウェアで動きますか。',
        answer: '読んだページにAMD、Apple silicon、CPUのみの動作モードの記載はありません。READMEが挙げるのは1プロセス1GPUのNVIDIA GPUだけです。PromptQuorumは検証していません。',
        bullets: [
          'Windows（ネイティブ）、Linux、WSL2に対応し、READMEによればNVIDIAドライバー580以降があればよく、CUDA Toolkit、Python、Dockerは不要です。',
          'OpenAIのChat CompletionsとResponses、AnthropicのMessagesのAPIを提供し、サーバーは既定で127.0.0.1で待ち受けます。',
          'Apache-2.0で無料。モデルはHugging FaceまたはローカルのGGUFファイルです。',
          '「生成が最大6倍高速」などの速度の数値はプロジェクト自身のものです。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Flyxをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Flyxとは',
        anchor: 'what-is-flyx',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要環境',
        anchor: 'requirements',
      },
      {
        label: 'データの流れとネットワーク利用',
        anchor: 'privacy',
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
            text: 'Flyxは、GGUF形式の言語モデルをNVIDIA GPUで動かし、OpenAI互換とAnthropic互換のAPIと内蔵Webダッシュボードで提供する、Apache-2.0ライセンスの推論エンジンです。',
          },
          {
            type: 'plain-terms',
            text: 'プログラムを1つダウンロードして起動し、Hugging Faceかファイルからモデルを選び、SDKやコーディングエージェントを自分のマシン上のローカルアドレスに向けます。',
          },
        ],
        items: [
          '保守：バージョン0.4.2は2026年12月22日に公開され、リリースフィードには2日前の0.4.1もあるため活動中で、放置プロジェクトの警告は付けません。',
          'ハードウェア：GeForce RTX 30・40・50シリーズ、L4、L40S、A100、H100で、1プロセス1GPU、ドライバー580以降です。',
          'モデル：READMEはQwen、Gemma 4、gpt-oss、Nemotron-H、Muse Glimmerなどの構成をGGUFで挙げていますが、製品ページの一覧は短く、MoEと画像はまだ未対応としています。',
          '費用：Apache-2.0で無料です。動かすモデルは第三者がHugging Faceで公開しています。',
          '根拠：2026年12月25日に読んだ製品ページ、README、サーバー文書、セキュリティファイル、リリースフィードで、実機での検証はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはFlyxをインストール、実行、ベンチマークしていません。以下の速度と品質の記述はプロジェクト自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Flyxをインストールする前に',
        content: '**FlyxはNVIDIA専用の開発者向けツールで、製品ページとREADMEが一致しないため、まずREADMEを読んでください。**',
        items: [
          'ハードウェア：[README](https://github.com/enwove/flyx)はGeForce RTX 30・40・50シリーズ、L4、L40S、A100、H100を挙げ、NVIDIAドライバー580以降を必須としています。読んだページにAMD、Apple silicon、CPUのみの動作の記載はありません。',
          'どちらのページを信じるか：[製品ページ](https://enwove.ai/product/flyx)は約50 MBのバイナリ、11種のGPU向け調整表、短いモデル一覧を述べ、READMEは約77 MB、23種のGPU、より多くの構成を述べており、更新情報はバージョン0.4.2まで続いています。',
          'ネットワーク：[サーバー文書](https://github.com/enwove/flyx/blob/main/docs/server.md)と[セキュリティファイル](https://github.com/enwove/flyx/blob/main/SECURITY.md)によれば、サーバーは既定で127.0.0.1で待ち受けます。`--host 0.0.0.0`やダッシュボードのローカルネットワーク切り替えで開放でき、その場合は`--api-key`が推奨されます。',
          '代替：[llama.cpp](/ja/power-local-llm/llama-cpp-explained)、[vLLM](/ja/power-local-llm/vllm-explained)、[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained)。',
          'このページの付加価値：ハードウェアの制限、製品ページとREADMEの食い違い、ネットワークの既定値を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはFlyxをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'Flyxとは',
        content: [
          '**Flyxはローカル推論エンジンで、言語モデルをNVIDIA GPUに読み込み、ブラウザー、スクリプト、コーディングエージェントに提供する1つのプログラムです。** READMEによれば、GGUFファイルをそのまま動かし、GPUごとに自動調整し、生成を速める投機的デコードを備え、ビデオメモリが足りなくなるとコンテキストキャッシュをシステムRAMへ逃がせます。',
          '開発元のEnwoveは[enwove.ai](https://enwove.ai)で自社を「the efficiency layer for AI」と称し、Flyxをオープンソースとして掲載しています。コードは[enwove/flyx](https://github.com/enwove/flyx)にあります。READMEには、モデルの選択、チャット、WindowsでのClaude CodeやCodex CLIの起動ができる内蔵ダッシュボードと、サポート用のDiscordとWeChatのグループが書かれていますが、PromptQuorumはいずれも試していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Flyxはダウンロードして使うプログラムで、Windowsでは単一の.exe、Linuxではtarballで、Dockerビルドも任意で使えます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Windows',
            '入手方法': '[GitHub Releases](https://github.com/enwove/flyx/releases)の`.exe`をダブルクリックするとダッシュボードが開きます',
          },
          {
            '項目': 'LinuxまたはWSL2',
            '入手方法': 'tarballを展開して`./bin/flyx serve`を実行します',
          },
          {
            '項目': 'モデルの取得',
            '入手方法': 'READMEによれば、`flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL`でHugging FaceのGGUFを直接読み込みます',
          },
          {
            '項目': 'Docker',
            '入手方法': '任意。READMEにはリポジトリからのビルドと、公開ポート用のAPIキーの説明があります',
          },
          {
            '項目': '価格',
            '入手方法': '無料、Apache-2.0',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': 'enwove.aiにプライバシーポリシーへのリンクは見つかりませんでした',
          },
        ],
        note: 'GitHubには2026年12月22日のリリースv0.4.2があります。PromptQuorumはダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要環境',
        content: [
          '**Flyxには、RTX 30シリーズ以降（またはL4、L40S、A100、H100）のNVIDIA GPU、ドライバー580以降、そしてWindows、Linux、WSL2のいずれかが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'GPU',
            '情報源の記載': 'GeForce RTX 30・40・50シリーズ、L4、L40S、A100、H100（sm_80からsm_120）。1プロセス1GPU',
          },
          {
            '項目': 'ドライバー',
            '情報源の記載': 'NVIDIAドライバー580以降。READMEによればCUDA Toolkit、Python、Dockerは不要',
          },
          {
            '項目': 'プラットフォーム',
            '情報源の記載': 'Windows（ネイティブ）、Linux、WSL2',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '単一の数値はなし。READMEによれば、コンテキスト、K/V精度、GPUとRAMの配分は利用可能なメモリから自動で決まります',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'GGUFまたはプロジェクト独自の`.flyx`形式のテキストモデルで、一部の構成は画像にも対応。READMEの表に一覧あり',
          },
          {
            '項目': '記載なし',
            '情報源の記載': 'AMDやIntelのGPU、Apple silicon、CPUのみでの利用',
          },
        ],
        note: 'WSL2では、`/mnt/<ドライブ>`だと読み込みが遅くなるため、モデルファイルはLinuxのファイルシステムに置くようREADMEが勧めています。PromptQuorumはどの構成も検証していません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとネットワーク利用',
        content: [
          '**読んだページにテレメトリーや外部への通信の説明はなく、サーバーは既定で127.0.0.1で待ち受けます。** セキュリティファイルによれば、管理用エンドポイントはこのマシンかAPIキーの保持者にだけ応答し、プロキシ経由の要求は常にキーが必要です。ダッシュボードにはローカルネットワークで提供する切り替えがあり、再起動後に有効になります。',
          'モデルは名前でHugging Faceから取得され、文書によればダウンロードはHubのSHA-256メタデータと照合されます。製品ページにもREADMEにも、プログラムがEnwoveに何かを送るかは書かれておらず、PromptQuorumはコードもネットワーク通信も確認していません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクトの文書にある記述で、コードに関する確認結果ではありません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**速度の数値。** 生成が最大6倍高速といった数値や1秒あたりのトークン数の表はプロジェクト自身のもので、PromptQuorumはベンチマークを実行していません。',
          '**精度。** READMEはカーネルをfloat64の基準と照合して検証し、投機的デコードは通常のデコードとトークン単位で一致するとしていますが、確認していません。',
          '**製品ページ。** 数値（約50 MB、11種のGPU、256Kコンテキスト）がREADME（約77 MB、23種のGPU）と異なり、どちらが現在のダウンロードと一致するかは確認していません。',
          '**他のハードウェア。** 読んだページにAMD、Apple silicon、CPUのみの利用を裏づける記載はなく、文書は今後変わる可能性があります。',
          '**開発元。** サイトにはEnwoveと連絡先アドレスがあるだけで、所在地、プライバシーポリシー、法的表示は見つからなかったため、本社所在地は記載しません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[llama.cpp](/ja/power-local-llm/llama-cpp-explained)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '多くのツールの基盤となるC++エンジンで、Apple siliconを含めどこでも動く',
          },
          {
            'アプリ': '[vLLM](/ja/power-local-llm/vllm-explained)',
            '対応': 'Linux',
            '価格／ライセンス': '無料／Apache 2.0',
            '主な違い': '複数ユーザーのGPU運用向けの高スループット提供',
          },
          {
            'アプリ': '[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained)',
            '対応': 'Windows、Linux',
            '価格／ライセンス': '無料／Apache 2.0',
            '主な違い': 'NVIDIA GPU機向けに最適化された推論',
          },
        ],
        note: 'Flyxは1プロセス1つのNVIDIA GPUとGGUFファイルを対象にしています。各プロジェクトの最新の対応環境、ライセンス、価格は公式ページで確認してください。ここではFlyxとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'FlyxはClaude CodeやOpenAI SDKで使えますか。',
            a: 'READMEによれば、ツール呼び出し付きでOpenAIのChat CompletionsとResponses、AnthropicのMessagesに対応しており、OpenAI SDKは`http://127.0.0.1:8080/v1`、Claude Codeは`http://127.0.0.1:8080`に向けます。WindowsではダッシュボードからClaude CodeやCodex CLIを起動できます。PromptQuorumは試していません。',
          },
          {
            q: 'Flyxは誰が作っていますか。',
            a: 'Enwoveで、公式サイトでは自社を「the efficiency layer for AI」と称しています。サイトには連絡先のメールアドレスがあり、会社の住所はありません。',
          },
          {
            q: '不具合の報告や質問はどこにすればよいですか。',
            a: 'READMEにはDiscordサーバー、WeChatグループ、GitHub Issuesが挙げられ、セキュリティ上の問題はGitHubの非公開の脆弱性報告で送るよう求めています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Flyxは、GGUFモデルを1枚のNVIDIA GPUで高速に動かすための無料のApache-2.0ライセンスのエンジンで、ローカルのみの既定のネットワーク設定、内蔵ダッシュボード、明確なドライバーとGPUの一覧が強みです。一方で、NVIDIAのハードウェア専用で、製品ページはサイズ、GPU数、モデルについてREADMEより古く、プライバシーポリシーや法的表示は見つからず、速度の主張はここでは1つも検証していません。RTX 30シリーズ以降のカードを持ち、1ファイルで動くサーバーが欲しい開発者向けで、AMD、Apple silicon、CPUを使う方はまずllama.cppと比較してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Flyx製品ページ](https://enwove.ai/product/flyx) — 機能、クイックスタート、FAQ、2026年12月25日に確認。',
          '[GitHubのFlyx](https://github.com/enwove/flyx) — README、Apache-2.0ライセンス、リリースv0.4.2、2026年12月25日に確認。',
          '[サーバー文書](https://github.com/enwove/flyx/blob/main/docs/server.md)と[セキュリティファイル](https://github.com/enwove/flyx/blob/main/SECURITY.md) — ネットワークの既定値とAPIキー、2026年12月25日に確認。',
          '[モデル文書](https://github.com/enwove/flyx/blob/main/docs/models.md) — Hugging Faceからの読み込みとダウンロードの検証、2026年12月25日に確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[llama.cppの解説](/ja/power-local-llm/llama-cpp-explained) — 多くのローカルツールの基盤となる可搬性の高いC++エンジン。',
          '[vLLMの解説](/ja/power-local-llm/vllm-explained) — GPU運用向けの高スループット提供。',
          '[TensorRT-LLMの解説](/ja/power-local-llm/tensorrt-llm-explained) — NVIDIA GPU向けのNVIDIA製エンジン。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Flyx: só GPUs NVIDIA, e o site está defasado em relação ao README',
    seoTitle: 'Flyx: só GPUs NVIDIA; site defasado em relação ao README',
    intro: 'O Flyx é um motor gratuito de inferência local de LLM da Enwove, com licença Apache-2.0, que executa modelos GGUF em GPUs NVIDIA e os serve por APIs compatíveis com OpenAI e Anthropic; a página do produto fica em [enwove.ai/product/flyx](https://enwove.ai/product/flyx) e o código em [enwove/flyx](https://github.com/enwove/flyx). Esta análise reflete a página do produto, o README, a documentação do servidor, o arquivo de segurança e o feed de versões, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Flyx.',
    metaDescription: 'Análise do Flyx: motor de LLM local gratuito só para GPUs NVIDIA, com página de produto mais antiga que o README. Hardware, instalação e alternativas.',
    twitterDescription: 'Análise do Flyx: motor de LLM local gratuito só para GPUs NVIDIA, com página de produto mais antiga que o README. Hardware, instalação e alternativas.',
    audience: 'Desenvolvedores com uma GPU NVIDIA que querem saber o que o Flyx exige, como se instala, o que seu servidor expõe por padrão e onde a página do produto e o README se contradizem.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Flyx',
    targetKeywords: [
      'análise flyx',
      'flyx motor de inferência',
      'flyx vs llama.cpp',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**O Flyx (versão 0.4.2, lançada em 22 de dezembro de 2026) é um motor gratuito de inferência local de LLM com licença Apache-2.0 que executa modelos GGUF em GPUs NVIDIA GeForce RTX das séries 30, 40 e 50, L4, L40S, A100 e H100 no Windows, Linux ou WSL2.** **Exige o driver NVIDIA 580 ou mais novo, e a página do produto é mais antiga que o README em tamanho do binário, GPUs ajustadas e modelos aceitos.**',
    quickAnswerTop: {
      pt: {
        question: 'O Flyx roda em hardware AMD, Intel ou Apple?',
        answer: 'As páginas lidas não citam AMD, Apple silicon nem modo só com CPU: o README lista apenas GPUs NVIDIA, uma GPU por processo. A PromptQuorum não o testou.',
        bullets: [
          'Windows (nativo), Linux e WSL2; driver NVIDIA 580 ou mais novo, sem CUDA Toolkit, Python ou Docker, segundo o README.',
          'Serve as APIs OpenAI Chat Completions e Responses e Anthropic Messages; o servidor escuta por padrão em 127.0.0.1.',
          'Gratuito sob Apache-2.0; os modelos vêm do Hugging Face ou de arquivos GGUF locais.',
          'Números de velocidade como «até 6 vezes mais rápido na geração» são do próprio projeto.',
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
        label: 'Antes de instalar o Flyx',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Flyx?',
        anchor: 'what-is-flyx',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Fluxo de dados e uso de rede',
        anchor: 'privacy',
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
        label: 'Veredicto',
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
            text: 'O Flyx é um motor de inferência com licença Apache-2.0 que executa modelos de linguagem GGUF em GPUs NVIDIA e os serve por APIs compatíveis com OpenAI e Anthropic e um painel web integrado.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um programa, o inicia, escolhe um modelo do Hugging Face ou de um arquivo e aponta seu SDK ou agente de programação para um endereço local na sua própria máquina.',
          },
        ],
        items: [
          'Manutenção: a versão 0.4.2 saiu em 22 de dezembro de 2026 e o feed mostra a 0.4.1 dois dias antes, então está ativo; não se aplica aviso de projeto abandonado.',
          'Hardware: GeForce RTX das séries 30, 40 e 50, L4, L40S, A100 e H100, uma GPU por processo, com driver 580 ou mais novo.',
          'Modelos: o README lista Qwen, Gemma 4, gpt-oss, Nemotron-H, Muse Glimmer e outras arquiteturas em GGUF; a página do produto cita menos e diz que ainda não há mistura de especialistas nem visão.',
          'Custo: gratuito sob Apache-2.0; os modelos que executa são publicados por terceiros no Hugging Face.',
          'Base: página do produto, README, documentação do servidor, arquivo de segurança e feed de versões, lidos em 25 de dezembro de 2026, sem testes próprios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Flyx. As afirmações de velocidade e qualidade são do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Flyx',
        content: '**O Flyx é uma ferramenta de desenvolvedor só para NVIDIA e sua página do produto não bate com o README; por isso leia primeiro o README.**',
        items: [
          'Hardware: [o README](https://github.com/enwove/flyx) lista GeForce RTX das séries 30, 40 e 50, L4, L40S, A100 e H100 e exige o driver NVIDIA 580 ou mais novo; as páginas lidas não citam AMD, Apple silicon nem modo só com CPU.',
          'Em qual página confiar: a [página do produto](https://enwove.ai/product/flyx) fala de um binário de ~50 MB, tabelas de ajuste para 11 GPUs e uma lista de modelos menor, enquanto o README diz ~77 MB, 23 GPUs e mais arquiteturas, e sua lista de novidades chega à versão 0.4.2.',
          'Rede: segundo a [documentação do servidor](https://github.com/enwove/flyx/blob/main/docs/server.md) e o [arquivo de segurança](https://github.com/enwove/flyx/blob/main/SECURITY.md), o servidor escuta por padrão em 127.0.0.1; `--host 0.0.0.0` ou a chave de rede local do painel o abre, e então se recomenda uma `--api-key`.',
          'Alternativas: [llama.cpp](/pt/power-local-llm/llama-cpp-explained), [vLLM](/pt/power-local-llm/vllm-explained) ou [TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained).',
          'O que esta página acrescenta: o limite de hardware, a divergência entre página do produto e README e o padrão de rede em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Flyx.',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'O que é o Flyx?',
        content: [
          '**O Flyx é um motor de inferência local: um programa que carrega um modelo de linguagem em uma GPU NVIDIA e o serve ao seu navegador, scripts e agentes de programação.** Segundo o README, ele executa arquivos GGUF como estão, ajusta-se sozinho por GPU, oferece decodificação especulativa para acelerar a geração e pode transbordar o cache de contexto para a RAM quando a memória de vídeo acaba.',
          'A Enwove, empresa por trás dele, se apresenta em [enwove.ai](https://enwove.ai) como «the efficiency layer for AI» e lista o Flyx como código aberto; o código está em [enwove/flyx](https://github.com/enwove/flyx). O README descreve um painel integrado para escolher um modelo, conversar e, no Windows, abrir o Claude Code ou o Codex CLI, além de grupos de Discord e WeChat para suporte; a PromptQuorum não testou nada disso.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Flyx é um programa baixado: um único .exe no Windows ou um tarball no Linux, com build Docker opcional.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows',
            'Como obter': 'Clique duas vezes no `.exe` do [GitHub Releases](https://github.com/enwove/flyx/releases); o painel abre',
          },
          {
            'Opção': 'Linux ou WSL2',
            'Como obter': 'Extraia o tarball e execute `./bin/flyx serve`',
          },
          {
            'Opção': 'Download de modelo',
            'Como obter': 'Segundo o README, `flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL` carrega um GGUF do Hugging Face diretamente',
          },
          {
            'Opção': 'Docker',
            'Como obter': 'Opcional; o README traz um build a partir do repositório e uma chave de API para uma porta publicada',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito, Apache-2.0',
          },
          {
            'Opção': 'Site',
            'Como obter': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhum link para política de privacidade encontrado em enwove.ai',
          },
        ],
        note: 'O GitHub lista a versão v0.4.2 de 22 de dezembro de 2026. A PromptQuorum não a baixou nem a executou.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Flyx exige uma GPU NVIDIA da série RTX 30 em diante (ou L4, L40S, A100, H100), driver 580 ou mais novo e Windows, Linux ou WSL2.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'GPU',
            'O que dizem as fontes': 'GeForce RTX das séries 30, 40 e 50, L4, L40S, A100, H100 (sm_80 a sm_120); uma GPU por processo',
          },
          {
            Item: 'Driver',
            'O que dizem as fontes': 'Driver NVIDIA 580 ou mais novo; sem CUDA Toolkit, Python ou Docker, segundo o README',
          },
          {
            Item: 'Plataformas',
            'O que dizem as fontes': 'Windows (nativo), Linux, WSL2',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Sem número único; contexto, precisão de K/V e divisão GPU/RAM são dimensionados automaticamente pela memória disponível, segundo o README',
          },
          {
            Item: 'Modelos',
            'O que dizem as fontes': 'Modelos de texto em GGUF ou no formato `.flyx` do projeto, com visão em algumas arquiteturas; a tabela do README as lista',
          },
          {
            Item: 'Não listados',
            'O que dizem as fontes': 'GPUs AMD ou Intel, Apple silicon, uso só com CPU',
          },
        ],
        note: 'No WSL2, o README recomenda manter os modelos no sistema de arquivos do Linux porque `/mnt/<unidade>` deixa o carregamento lento. A PromptQuorum não testou nenhuma configuração.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e uso de rede',
        content: [
          '**As páginas lidas não descrevem telemetria nem comunicação com o fabricante, e o servidor escuta por padrão em 127.0.0.1.** Segundo o arquivo de segurança, os endpoints de gerenciamento respondem só a esta máquina ou a quem tem a chave de API, e uma requisição repassada por proxy sempre exige a chave; o painel tem uma chave para servir na rede local, que vale após reiniciar.',
          'Os modelos são baixados do Hugging Face pelo nome, e a documentação diz que os downloads são conferidos com os metadados SHA-256 do Hub. Nem a página do produto nem o README dizem se o programa envia algo à Enwove; a PromptQuorum não verificou o código nem o tráfego de rede.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações da documentação do projeto, não constatações sobre o código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Números de velocidade.** Valores como até 6 vezes mais rápido na geração e as tabelas de tokens por segundo são do projeto; a PromptQuorum não executou nenhum benchmark.',
          '**Precisão.** O README diz que os kernels são testados contra uma referência float64 e que a decodificação especulativa coincide token a token com a normal; isso não foi verificado.',
          '**Página do produto.** Seus números (~50 MB, 11 GPUs, contexto de 256K) diferem do README (~77 MB, 23 GPUs); não se verificou quais batem com o download atual.',
          '**Outro hardware.** Nada nas páginas lidas apoia AMD, Apple silicon nem uso só com CPU, e a documentação pode mudar.',
          '**Fabricante.** O site cita a Enwove e um endereço de contato; não se achou endereço postal, política de privacidade nem aviso legal, então nenhuma sede é indicada.',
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
            App: '[llama.cpp](/pt/power-local-llm/llama-cpp-explained)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Motor C++ fundamental por trás de muitas ferramentas, roda em qualquer lugar, inclusive em Apple silicon',
          },
          {
            App: '[vLLM](/pt/power-local-llm/vllm-explained)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'Serviço de alto rendimento para implantações multiusuário com GPU',
          },
          {
            App: '[TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained)',
            Plataformas: 'Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'Inferência otimizada para máquinas com GPU NVIDIA',
          },
        ],
        note: 'O Flyx mira uma GPU NVIDIA por processo e arquivos GGUF; confirme plataformas, licença e preço atuais de cada projeto na página dele. Nenhum foi testado contra o Flyx aqui.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Flyx funciona com Claude Code ou o SDK da OpenAI?',
            a: 'Segundo o README, ele fala OpenAI Chat Completions e Responses e Anthropic Messages com chamadas de ferramentas: aponte os SDKs da OpenAI para `http://127.0.0.1:8080/v1` e o Claude Code para `http://127.0.0.1:8080`. No Windows o painel pode abrir o Claude Code ou o Codex CLI. A PromptQuorum não o experimentou.',
          },
          {
            q: 'Quem faz o Flyx?',
            a: 'A Enwove, que se apresenta em seu site como «the efficiency layer for AI»; o site dá um e-mail de contato e nenhum endereço da empresa.',
          },
          {
            q: 'Como peço ajuda ou relato um bug?',
            a: 'O README lista um servidor do Discord, um grupo do WeChat e o GitHub Issues, e pede que problemas de segurança sejam enviados pelo relato privado de vulnerabilidades do GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Flyx é um motor gratuito com licença Apache-2.0 para executar modelos GGUF rapidamente em uma única GPU NVIDIA, com rede apenas local por padrão, painel integrado e listas claras de driver e GPU. Em contrapartida, roda só em hardware NVIDIA, sua página do produto é mais antiga que o README em tamanho, número de GPUs e modelos, não se achou política de privacidade nem aviso legal e nenhum dos seus números de velocidade foi testado aqui. Serve para desenvolvedores com uma placa RTX série 30 ou mais nova que querem um servidor em um só arquivo; quem usa AMD, Apple silicon ou CPU deve comparar primeiro o llama.cpp.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do produto Flyx](https://enwove.ai/product/flyx) — recursos, início rápido e FAQ, consultada em 25 de dezembro de 2026.',
          '[Flyx no GitHub](https://github.com/enwove/flyx) — README, licença Apache-2.0 e versão v0.4.2, consultados em 25 de dezembro de 2026.',
          '[Documentação do servidor](https://github.com/enwove/flyx/blob/main/docs/server.md) e [arquivo de segurança](https://github.com/enwove/flyx/blob/main/SECURITY.md) — rede padrão e chave de API, consultados em 25 de dezembro de 2026.',
          '[Documentação de modelos](https://github.com/enwove/flyx/blob/main/docs/models.md) — carregamento do Hugging Face e verificação de downloads, consultada em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Guia do llama.cpp](/pt/power-local-llm/llama-cpp-explained) — o motor C++ portátil por trás de muitas ferramentas locais.',
          '[Guia do vLLM](/pt/power-local-llm/vllm-explained) — serviço de alto rendimento para implantações com GPU.',
          '[Guia do TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained) — o motor da NVIDIA para GPUs NVIDIA.',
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
    theme: 'Overview & Reference',
    title: 'Flyx: لبطاقات NVIDIA فقط، وموقعه الرسمي أقدم من README',
    seoTitle: 'Flyx: لبطاقات NVIDIA فقط، وموقعه الرسمي أقدم من README',
    intro: 'Flyx محرك مجاني للاستدلال المحلي لنماذج اللغة من Enwove برخصة Apache-2.0، يشغّل نماذج GGUF على بطاقات NVIDIA ويقدّمها عبر واجهات متوافقة مع OpenAI وAnthropic؛ صفحة المنتج [enwove.ai/product/flyx](https://enwove.ai/product/flyx) والشيفرة في [enwove/flyx](https://github.com/enwove/flyx). تعكس هذه المراجعة صفحة المنتج وREADME ووثائق الخادم وملف الأمان وخلاصة الإصدارات، وقد اطُّلع عليها في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Flyx ولم تختبره.',
    metaDescription: 'مراجعة Flyx: محرك نماذج لغة محلي مجاني لبطاقات NVIDIA فقط، وصفحة منتجه أقدم من README. المتطلبات والتثبيت والإعدادات الافتراضية للشبكة والبدائل.',
    twitterDescription: 'مراجعة Flyx: محرك نماذج لغة محلي مجاني لبطاقات NVIDIA فقط، وصفحة منتجه أقدم من README. المتطلبات والتثبيت والإعدادات الافتراضية للشبكة والبدائل.',
    audience: 'مطوّرون يملكون بطاقة NVIDIA ويريدون معرفة ما يحتاجه Flyx وكيف يُثبَّت وما يكشفه خادمه افتراضيًا وأين تتعارض صفحة المنتج مع README.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Flyx',
    targetKeywords: [
      'مراجعة flyx',
      'flyx محرك استدلال',
      'flyx مقابل llama.cpp',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx (الإصدار 0.4.2، صدر في 22 ديسمبر 2026) محرك مجاني للاستدلال المحلي لنماذج اللغة برخصة Apache-2.0، يشغّل نماذج GGUF على بطاقات NVIDIA GeForce RTX من السلاسل 30 و40 و50 وبطاقات L4 وL40S وA100 وH100 على Windows أو Linux أو WSL2.** **يحتاج إلى برنامج تشغيل NVIDIA بالإصدار 580 أو أحدث، وصفحة منتجه أقدم من README في حجم الملف التنفيذي وعدد البطاقات المضبوطة والنماذج المدعومة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Flyx على عتاد AMD أو Intel أو Apple؟',
        answer: 'لا تذكر الصفحات المقروءة AMD ولا Apple silicon ولا وضع المعالج وحده: يسرد README بطاقات NVIDIA فقط، بطاقة واحدة لكل عملية. لم تختبره PromptQuorum.',
        bullets: [
          'يعمل على Windows (أصلي) وLinux وWSL2؛ مع برنامج تشغيل NVIDIA 580 أو أحدث ودون CUDA Toolkit أو Python أو Docker بحسب README.',
          'يقدّم واجهات OpenAI Chat Completions وResponses وAnthropic Messages؛ ويستمع الخادم افتراضيًا على 127.0.0.1.',
          'مجاني برخصة Apache-2.0؛ والنماذج من Hugging Face أو من ملفات GGUF محلية.',
          'أرقام السرعة مثل «توليد أسرع حتى 6 مرات» من كلام المشروع نفسه.',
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
        label: 'قبل تثبيت Flyx',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Flyx؟',
        anchor: 'what-is-flyx',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'تدفق البيانات واستخدام الشبكة',
        anchor: 'privacy',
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
            text: 'Flyx محرك استدلال برخصة Apache-2.0 يشغّل نماذج لغة GGUF على بطاقات NVIDIA ويقدّمها عبر واجهات متوافقة مع OpenAI وAnthropic ولوحة ويب مدمجة.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل برنامجًا وتشغّله وتختار نموذجًا من Hugging Face أو من ملف، ثم توجّه حزمة SDK أو وكيل البرمجة إلى عنوان محلي على جهازك.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.4.2 في 22 ديسمبر 2026 وتُظهر خلاصة الإصدارات 0.4.1 قبله بيومين، فالمشروع نشط ولا ينطبق تحذير المشروع المهجور.',
          'العتاد: بطاقات GeForce RTX من السلاسل 30 و40 و50 وL4 وL40S وA100 وH100، بطاقة واحدة لكل عملية، مع برنامج تشغيل 580 أو أحدث.',
          'النماذج: يسرد README معماريات Qwen وGemma 4 وgpt-oss وNemotron-H وMuse Glimmer وغيرها بصيغة GGUF؛ وتذكر صفحة المنتج أقل وتقول إنه لا دعم بعد لمزيج الخبراء ولا للرؤية.',
          'التكلفة: مجاني برخصة Apache-2.0؛ والنماذج التي يشغّلها ينشرها أطراف أخرى على Hugging Face.',
          'الأساس: صفحة المنتج وREADME ووثائق الخادم وملف الأمان وخلاصة الإصدارات، قُرئت في 25 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Flyx ولم تشغّله ولم تقِس أداءه. وما يُقال أدناه عن السرعة والجودة من كلام المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Flyx',
        content: '**Flyx أداة للمطورين لبطاقات NVIDIA فقط، وصفحة منتجه لا تطابق README، فاقرأ README أولًا.**',
        items: [
          'العتاد: يسرد [README](https://github.com/enwove/flyx) بطاقات GeForce RTX من السلاسل 30 و40 و50 وL4 وL40S وA100 وH100 ويشترط برنامج تشغيل NVIDIA 580 أو أحدث؛ ولا تذكر الصفحات المقروءة AMD ولا Apple silicon ولا وضع المعالج وحده.',
          'أي صفحة تصدّق: تذكر [صفحة المنتج](https://enwove.ai/product/flyx) ملفًا تنفيذيًا بنحو 50 ميغابايت وجداول ضبط لـ 11 بطاقة وقائمة نماذج أقصر، بينما يذكر README نحو 77 ميغابايت و23 بطاقة ومعماريات أكثر، وتصل قائمة أخباره إلى الإصدار 0.4.2.',
          'الشبكة: بحسب [وثائق الخادم](https://github.com/enwove/flyx/blob/main/docs/server.md) و[ملف الأمان](https://github.com/enwove/flyx/blob/main/SECURITY.md) يستمع الخادم افتراضيًا على 127.0.0.1؛ ويفتحه الخيار `--host 0.0.0.0` أو مفتاح الشبكة المحلية في اللوحة، وعندها يُنصح بـ `--api-key`.',
          'البدائل: [llama.cpp](/ar/power-local-llm/llama-cpp-explained) أو [vLLM](/ar/power-local-llm/vllm-explained) أو [TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained).',
          'ما تضيفه هذه الصفحة: حدّ العتاد والتعارض بين صفحة المنتج وREADME والإعداد الافتراضي للشبكة في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Flyx ولم تختبره.',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'ما هو Flyx؟',
        content: [
          '**Flyx محرك استدلال محلي: برنامج واحد يحمّل نموذج لغة على بطاقة NVIDIA ويقدّمه إلى متصفحك وسكربتاتك ووكلاء البرمجة.** بحسب README يشغّل ملفات GGUF كما هي، ويضبط نفسه لكل بطاقة، ويوفّر فك التشفير التخميني لتسريع التوليد، ويمكنه تفريغ ذاكرة السياق إلى ذاكرة النظام حين تنفد ذاكرة الفيديو.',
          'تصف شركة Enwove المطوّرة نفسها على [enwove.ai](https://enwove.ai) بأنها «the efficiency layer for AI» وتدرج Flyx تحت المصدر المفتوح؛ والشيفرة في [enwove/flyx](https://github.com/enwove/flyx). ويصف README لوحة مدمجة لاختيار النموذج والمحادثة، وعلى Windows لتشغيل Claude Code أو Codex CLI، إضافة إلى مجموعتي Discord وWeChat للدعم؛ ولم تجرّب PromptQuorum شيئًا من ذلك.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**Flyx برنامج يُنزَّل: ملف .exe واحد على Windows أو tarball على Linux، مع بناء Docker اختياري.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows',
            'كيفية الحصول عليه': 'انقر مرتين على ملف `.exe` من [GitHub Releases](https://github.com/enwove/flyx/releases)؛ فتُفتح اللوحة',
          },
          {
            'الخيار': 'Linux أو WSL2',
            'كيفية الحصول عليه': 'فكّ ضغط الـ tarball ثم شغّل `./bin/flyx serve`',
          },
          {
            'الخيار': 'تنزيل النماذج',
            'كيفية الحصول عليه': 'بحسب README يحمّل الأمر `flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL` ملف GGUF من Hugging Face مباشرة',
          },
          {
            'الخيار': 'Docker',
            'كيفية الحصول عليه': 'اختياري؛ يقدّم README بناءً من المستودع ومفتاح API لمنفذ منشور',
          },
          {
            'الخيار': 'السعر',
            'كيفية الحصول عليه': 'مجاني، Apache-2.0',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': 'لم يُعثر على رابط لسياسة خصوصية في enwove.ai',
          },
        ],
        note: 'يسرد GitHub الإصدار v0.4.2 بتاريخ 22 ديسمبر 2026. ولم تنزّله PromptQuorum ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Flyx إلى بطاقة NVIDIA من السلسلة RTX 30 فما فوق (أو L4 أو L40S أو A100 أو H100) وبرنامج تشغيل 580 أو أحدث وWindows أو Linux أو WSL2.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'البطاقة',
            'ما تقوله المصادر': 'GeForce RTX من السلاسل 30 و40 و50 وL4 وL40S وA100 وH100 (من sm_80 إلى sm_120)؛ بطاقة واحدة لكل عملية',
          },
          {
            'البند': 'برنامج التشغيل',
            'ما تقوله المصادر': 'برنامج تشغيل NVIDIA بالإصدار 580 أو أحدث؛ ودون CUDA Toolkit أو Python أو Docker بحسب README',
          },
          {
            'البند': 'المنصات',
            'ما تقوله المصادر': 'Windows (أصلي) وLinux وWSL2',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'لا رقم واحد؛ فالسياق ودقة K/V وتوزيع الذاكرة بين البطاقة والنظام تُحدَّد تلقائيًا من الذاكرة المتاحة بحسب README',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'نماذج نصية بصيغة GGUF أو بصيغة `.flyx` الخاصة بالمشروع، مع الرؤية في بعض المعماريات؛ ويسردها جدول README',
          },
          {
            'البند': 'غير مذكور',
            'ما تقوله المصادر': 'بطاقات AMD أو Intel وApple silicon والتشغيل بالمعالج وحده',
          },
        ],
        note: 'على WSL2 ينصح README بإبقاء ملفات النماذج في نظام ملفات Linux لأن `/mnt/<القرص>` يبطّئ التحميل. ولم تختبر PromptQuorum أي إعداد.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات واستخدام الشبكة',
        content: [
          '**لا تصف الصفحات المقروءة أي قياس عن بُعد أو اتصالًا بالجهة المطوّرة، ويستمع الخادم افتراضيًا على 127.0.0.1.** بحسب ملف الأمان تستجيب نقاط الإدارة لهذا الجهاز أو لحامل مفتاح API فقط، وأي طلب يمرّره وسيط يحتاج المفتاح دائمًا؛ وفي اللوحة مفتاح للخدمة على الشبكة المحلية يسري بعد إعادة التشغيل.',
          'تُجلب النماذج من Hugging Face بالاسم، وتقول الوثائق إن التنزيلات تُفحص مقابل بيانات SHA-256 الوصفية في Hub. ولا تذكر صفحة المنتج ولا README هل يرسل البرنامج شيئًا إلى Enwove؛ ولم تفحص PromptQuorum الشيفرة ولا حركة الشبكة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال من وثائق المشروع وليست نتائج فحص للشيفرة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**أرقام السرعة.** أرقام مثل التوليد الأسرع حتى 6 مرات وجداول الرموز في الثانية من المشروع نفسه؛ ولم تُجرِ PromptQuorum أي اختبار أداء.',
          '**الدقة.** يقول README إن النوى تُختبر مقابل مرجع float64 وإن فك التشفير التخميني يطابق العادي رمزًا برمز؛ ولم يُتحقق من ذلك.',
          '**صفحة المنتج.** تختلف أرقامها (نحو 50 ميغابايت و11 بطاقة وسياق 256K) عن README (نحو 77 ميغابايت و23 بطاقة)؛ ولم يُتحقق أيهما يطابق التنزيل الحالي.',
          '**عتاد آخر.** لا شيء في الصفحات المقروءة يدعم AMD أو Apple silicon أو التشغيل بالمعالج وحده، وقد تتغيّر الوثائق.',
          '**الجهة المطوّرة.** يذكر الموقع Enwove وعنوان تواصل؛ ولم يُعثر على عنوان بريدي أو سياسة خصوصية أو إشعار قانوني، فلا يُذكر مقر.',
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
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': '[llama.cpp](/ar/power-local-llm/llama-cpp-explained)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'محرك C++ أساسي خلف أدوات كثيرة، يعمل في كل مكان بما فيه Apple silicon',
          },
          {
            'التطبيق': '[vLLM](/ar/power-local-llm/vllm-explained)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأبرز': 'خدمة عالية الإنتاجية لنشر متعدد المستخدمين على بطاقات الرسوميات',
          },
          {
            'التطبيق': '[TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained)',
            'المنصات': 'Windows وLinux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأبرز': 'استدلال مُحسَّن لأجهزة بطاقات NVIDIA',
          },
        ],
        note: 'يستهدف Flyx بطاقة NVIDIA واحدة لكل عملية وملفات GGUF؛ فتأكد من المنصات والترخيص والسعر الحالية لكل مشروع في صفحته. ولم يُختبر أي منها مقابل Flyx هنا.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Flyx مع Claude Code أو OpenAI SDK؟',
            a: 'بحسب README يتحدث OpenAI Chat Completions وResponses وAnthropic Messages مع استدعاء الأدوات: وجّه حزم OpenAI SDK إلى `http://127.0.0.1:8080/v1` وClaude Code إلى `http://127.0.0.1:8080`. وعلى Windows يمكن للوحة تشغيل Claude Code أو Codex CLI. ولم تجرّبه PromptQuorum.',
          },
          {
            q: 'من يصنع Flyx؟',
            a: 'شركة Enwove التي تصف نفسها على موقعها بأنها «the efficiency layer for AI»؛ ويعرض الموقع بريد تواصل ولا يذكر عنوان الشركة.',
          },
          {
            q: 'كيف أحصل على مساعدة أو أبلّغ عن خطأ؟',
            a: 'يسرد README خادم Discord ومجموعة WeChat وGitHub Issues، ويطلب إرسال مشكلات الأمان عبر الإبلاغ الخاص عن الثغرات في GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Flyx محرك مجاني برخصة Apache-2.0 لتشغيل نماذج GGUF بسرعة على بطاقة NVIDIA واحدة، مع إعداد افتراضي للشبكة محلي فقط ولوحة مدمجة وقوائم واضحة لبرنامج التشغيل والبطاقات. في المقابل يعمل على عتاد NVIDIA فقط، وصفحة منتجه أقدم من README في الحجم وعدد البطاقات والنماذج، ولم تُوجد سياسة خصوصية ولا إشعار قانوني، ولم يُختبر أي من ادعاءات سرعته هنا. يناسب المطوّرين الذين يملكون بطاقة من السلسلة RTX 30 فما فوق ويريدون خادمًا في ملف واحد؛ ومن يستخدم AMD أو Apple silicon أو معالجًا فليقارن llama.cpp أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة منتج Flyx](https://enwove.ai/product/flyx) — الميزات والبدء السريع والأسئلة الشائعة، اطُّلع عليها في 25 ديسمبر 2026.',
          '[Flyx على GitHub](https://github.com/enwove/flyx) — README ورخصة Apache-2.0 والإصدار v0.4.2، اطُّلع عليها في 25 ديسمبر 2026.',
          '[وثائق الخادم](https://github.com/enwove/flyx/blob/main/docs/server.md) و[ملف الأمان](https://github.com/enwove/flyx/blob/main/SECURITY.md) — الإعدادات الافتراضية للشبكة ومفتاح API، اطُّلع عليهما في 25 ديسمبر 2026.',
          '[وثائق النماذج](https://github.com/enwove/flyx/blob/main/docs/models.md) — التحميل من Hugging Face والتحقق من التنزيلات، اطُّلع عليها في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — محرك C++ المحمول خلف أدوات محلية كثيرة.',
          '[شرح vLLM](/ar/power-local-llm/vllm-explained) — خدمة عالية الإنتاجية لنشر بطاقات الرسوميات.',
          '[شرح TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained) — محرك NVIDIA لبطاقات NVIDIA.',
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
    theme: 'Overview & Reference',
    title: 'Flyx：仅限 NVIDIA 显卡，官网落后于 README',
    seoTitle: 'Flyx：仅限 NVIDIA 显卡，官网落后于 README',
    intro: 'Flyx 是 Enwove 推出的免费、采用 Apache-2.0 许可的本地 LLM 推理引擎，在 NVIDIA 显卡上运行 GGUF 模型，并通过兼容 OpenAI 和 Anthropic 的 API 提供服务；产品页为 [enwove.ai/product/flyx](https://enwove.ai/product/flyx)，代码在 [enwove/flyx](https://github.com/enwove/flyx)。本文依据 2026 年 12 月 25 日查阅的产品页、README、服务器文档、安全文件和发布源；PromptQuorum 未安装也未测试过 Flyx。',
    metaDescription: 'Flyx 评测：仅限 NVIDIA 显卡的免费本地 LLM 引擎，产品页比 README 更旧。涵盖硬件要求、安装、网络默认设置与替代方案。',
    twitterDescription: 'Flyx 评测：仅限 NVIDIA 显卡的免费本地 LLM 引擎，产品页比 README 更旧。涵盖硬件要求、安装、网络默认设置与替代方案。',
    audience: '拥有 NVIDIA 显卡、想了解 Flyx 的要求、安装方式、服务器默认暴露范围以及产品页与 README 哪里不一致的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flyx 评测',
    targetKeywords: [
      'flyx 评测',
      'flyx 推理引擎',
      'flyx 对比 llama.cpp',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx（版本 0.4.2，2026 年 12 月 22 日发布）是一款免费、采用 Apache-2.0 许可的本地 LLM 推理引擎，可在 Windows、Linux 或 WSL2 上，用 NVIDIA GeForce RTX 30、40、50 系列以及 L4、L40S、A100、H100 显卡运行 GGUF 模型。** **它需要 NVIDIA 驱动 580 或更新版本，且产品页在二进制大小、已调优显卡数量和支持的模型上比 README 更旧。**',
    quickAnswerTop: {
      zh: {
        question: 'Flyx 能在 AMD、Intel 或 Apple 硬件上运行吗？',
        answer: '已读页面没有提到 AMD、Apple silicon 或纯 CPU 模式：README 只列出 NVIDIA 显卡，每个进程一块显卡。PromptQuorum 未测试。',
        bullets: [
          '支持 Windows（原生）、Linux 和 WSL2；据 README，只需 NVIDIA 驱动 580 或更新版本，无需 CUDA Toolkit、Python 或 Docker。',
          '提供 OpenAI Chat Completions 和 Responses 以及 Anthropic Messages 接口；服务器默认监听 127.0.0.1。',
          '采用 Apache-2.0，免费；模型来自 Hugging Face 或本地 GGUF 文件。',
          '“生成速度最高快 6 倍”之类的速度数字是项目自己的说法。',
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
        label: '安装 Flyx 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Flyx 是什么？',
        anchor: 'what-is-flyx',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '数据流向与网络使用',
        anchor: 'privacy',
      },
      {
        label: '我们无法核实的内容',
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
            text: 'Flyx 是一款采用 Apache-2.0 许可的推理引擎，在 NVIDIA 显卡上运行 GGUF 语言模型，并通过兼容 OpenAI 和 Anthropic 的 API 以及内置网页仪表盘提供服务。',
          },
          {
            type: 'plain-terms',
            text: '你下载一个程序并启动，从 Hugging Face 或文件中选一个模型，再把 SDK 或编程智能体指向你自己机器上的本地地址。',
          },
        ],
        items: [
          '维护：0.4.2 版于 2026 年 12 月 22 日发布，发布源显示两天前还有 0.4.1，项目保持活跃，不适用停更警告。',
          '硬件：GeForce RTX 30、40、50 系列以及 L4、L40S、A100、H100，每个进程一块显卡，驱动 580 或更新。',
          '模型：README 以 GGUF 列出 Qwen、Gemma 4、gpt-oss、Nemotron-H、Muse Glimmer 等架构；产品页列得更少，并称暂不支持混合专家和视觉。',
          '费用：采用 Apache-2.0，免费；所运行的模型由第三方发布在 Hugging Face。',
          '依据：2026 年 12 月 25 日阅读的产品页、README、服务器文档、安全文件和发布源，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 Flyx。以下关于速度和质量的说法均来自项目自身。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Flyx 之前',
        content: '**Flyx 是仅限 NVIDIA 的开发者工具，而且产品页与 README 不一致，请先读 README。**',
        items: [
          '硬件：[README](https://github.com/enwove/flyx) 列出 GeForce RTX 30、40、50 系列以及 L4、L40S、A100、H100，并要求 NVIDIA 驱动 580 或更新；已读页面没有提到 AMD、Apple silicon 或纯 CPU 模式。',
          '该信哪个页面：[产品页](https://enwove.ai/product/flyx)称二进制约 50 MB、11 款显卡的调优表、模型列表较短，而 README 称约 77 MB、23 款显卡和更多架构，其更新列表已到 0.4.2 版。',
          '网络：据[服务器文档](https://github.com/enwove/flyx/blob/main/docs/server.md)和[安全文件](https://github.com/enwove/flyx/blob/main/SECURITY.md)，服务器默认监听 127.0.0.1；`--host 0.0.0.0` 或仪表盘中的局域网开关会将其开放，此时建议使用 `--api-key`。',
          '替代方案：[llama.cpp](/zh/power-local-llm/llama-cpp-explained)、[vLLM](/zh/power-local-llm/vllm-explained) 或 [TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained)。',
          '本页补充：硬件限制、产品页与 README 的差异以及网络默认设置，集中在一处。',
        ],
        note: '2026 年 12 月 25 日阅读；PromptQuorum 未安装也未测试 Flyx。',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'Flyx 是什么？',
        content: [
          '**Flyx 是一款本地推理引擎：一个程序，把语言模型加载到 NVIDIA 显卡上，并提供给你的浏览器、脚本和编程智能体。** 据 README，它按原样运行 GGUF 文件，按显卡自动调优，提供推测解码来加快生成，并能在显存不足时把上下文缓存溢出到系统内存。',
          '背后的公司 Enwove 在 [enwove.ai](https://enwove.ai) 上自称“the efficiency layer for AI”，并把 Flyx 列为开源项目；代码在 [enwove/flyx](https://github.com/enwove/flyx)。README 介绍了内置仪表盘，可选择模型、聊天，并在 Windows 上启动 Claude Code 或 Codex CLI，另有 Discord 和微信群提供支持；PromptQuorum 均未试用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Flyx 是下载即用的程序：Windows 上是单个 .exe，Linux 上是 tarball，另有可选的 Docker 构建。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Windows',
            '获取方式': '双击 [GitHub Releases](https://github.com/enwove/flyx/releases) 上的 `.exe`，仪表盘随即打开',
          },
          {
            '选项': 'Linux 或 WSL2',
            '获取方式': '解压 tarball 并运行 `./bin/flyx serve`',
          },
          {
            '选项': '下载模型',
            '获取方式': '据 README，`flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL` 会直接加载 Hugging Face 上的 GGUF',
          },
          {
            '选项': 'Docker',
            '获取方式': '可选；README 给出了从仓库构建的方法，以及已发布端口所需的 API 密钥',
          },
          {
            '选项': '价格',
            '获取方式': '免费，Apache-2.0',
          },
          {
            '选项': '官方网站',
            '获取方式': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            '选项': '源代码',
            '获取方式': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '在 enwove.ai 上未找到隐私政策链接',
          },
        ],
        note: 'GitHub 列有 2026 年 12 月 22 日的 v0.4.2 版本。PromptQuorum 未下载也未运行。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Flyx 需要 RTX 30 系列及以上（或 L4、L40S、A100、H100）的 NVIDIA 显卡、驱动 580 或更新，以及 Windows、Linux 或 WSL2。**',
        ],
        columns: [
          '项目',
          '资料所述',
        ],
        rows: [
          {
            '项目': '显卡',
            '资料所述': 'GeForce RTX 30、40、50 系列以及 L4、L40S、A100、H100（sm_80 至 sm_120）；每个进程一块显卡',
          },
          {
            '项目': '驱动',
            '资料所述': 'NVIDIA 驱动 580 或更新；据 README 无需 CUDA Toolkit、Python 或 Docker',
          },
          {
            '项目': '平台',
            '资料所述': 'Windows（原生）、Linux、WSL2',
          },
          {
            '项目': '内存',
            '资料所述': '没有单一数字；据 README，上下文、K/V 精度和 GPU/内存分配会根据可用内存自动确定',
          },
          {
            '项目': '模型',
            '资料所述': 'GGUF 或项目自有 `.flyx` 格式的文本模型，部分架构支持视觉；README 表中有列出',
          },
          {
            '项目': '未列出',
            '资料所述': 'AMD 或 Intel 显卡、Apple silicon、纯 CPU 运行',
          },
        ],
        note: '在 WSL2 上，README 建议把模型文件放在 Linux 文件系统中，因为 `/mnt/<盘符>` 会明显拖慢加载。PromptQuorum 未测试任何配置。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与网络使用',
        content: [
          '**已读页面没有描述遥测或向外回传，服务器默认监听 127.0.0.1。** 据安全文件，管理端点只响应本机或持有 API 密钥的一方，经代理转发的请求始终需要密钥；仪表盘有一个在局域网提供服务的开关，重启后生效。',
          '模型按名称从 Hugging Face 获取，文档称下载会与 Hub 的 SHA-256 元数据核对。产品页和 README 都没有说明程序是否会向 Enwove 发送任何内容；PromptQuorum 未检查代码或网络流量。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目文档中的说法，并非对代码的核查结论。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**速度说法。** 生成最高快 6 倍之类的数字和每秒令牌数表格均出自项目自身；PromptQuorum 未运行任何基准测试。',
          '**精度。** README 称内核已对照 float64 参考实现测试，推测解码与普通解码逐令牌一致；这一点未核实。',
          '**产品页。** 其数字（约 50 MB、11 款显卡、256K 上下文）与 README（约 77 MB、23 款显卡）不同；哪一个与当前下载相符，未核实。',
          '**其他硬件。** 已读页面没有任何内容支持 AMD、Apple silicon 或纯 CPU 使用，且文档可能变化。',
          '**开发方。** 网站只提到 Enwove 和一个联系邮箱；未找到邮寄地址、隐私政策或法律声明，因此不标注总部所在地。',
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
            '应用': '[llama.cpp](/zh/power-local-llm/llama-cpp-explained)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '许多工具背后的基础 C++ 引擎，随处可运行，包括 Apple silicon',
          },
          {
            '应用': '[vLLM](/zh/power-local-llm/vllm-explained)',
            '平台': 'Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '面向多用户 GPU 部署的高吞吐服务',
          },
          {
            '应用': '[TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained)',
            '平台': 'Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '为 NVIDIA 显卡机器优化的推理',
          },
        ],
        note: 'Flyx 面向每个进程一块 NVIDIA 显卡和 GGUF 文件；请到各项目自己的页面确认其当前平台、许可证和价格。此处未将其与 Flyx 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Flyx 能配合 Claude Code 或 OpenAI SDK 使用吗？',
            a: '据 README，它支持带工具调用的 OpenAI Chat Completions 和 Responses 以及 Anthropic Messages：把 OpenAI SDK 指向 `http://127.0.0.1:8080/v1`，把 Claude Code 指向 `http://127.0.0.1:8080`。在 Windows 上，仪表盘可以启动 Claude Code 或 Codex CLI。PromptQuorum 未试用。',
          },
          {
            q: 'Flyx 由谁开发？',
            a: 'Enwove，其官网自称“the efficiency layer for AI”；网站只给出联系邮箱，没有公司地址。',
          },
          {
            q: '如何获得帮助或报告错误？',
            a: 'README 列出 Discord 服务器、微信群和 GitHub Issues，并要求通过 GitHub 的私密漏洞报告提交安全问题。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Flyx 是一款免费、采用 Apache-2.0 许可的引擎，可在单块 NVIDIA 显卡上快速运行 GGUF 模型，默认仅本机访问，带内置仪表盘，驱动和显卡清单清晰。但它只支持 NVIDIA 硬件，产品页在大小、显卡数量和模型上比 README 更旧，未找到隐私政策或法律声明，其速度说法在此均未测试。它适合拥有 RTX 30 系列或更新显卡、想要单文件服务器的开发者；使用 AMD、Apple silicon 或 CPU 的用户应先比较 llama.cpp。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Flyx 产品页](https://enwove.ai/product/flyx) — 功能、快速开始和常见问题，2026 年 12 月 25 日查阅。',
          '[GitHub 上的 Flyx](https://github.com/enwove/flyx) — README、Apache-2.0 许可和 v0.4.2 版本，2026 年 12 月 25 日查阅。',
          '[服务器文档](https://github.com/enwove/flyx/blob/main/docs/server.md)和[安全文件](https://github.com/enwove/flyx/blob/main/SECURITY.md) — 网络默认设置和 API 密钥，2026 年 12 月 25 日查阅。',
          '[模型文档](https://github.com/enwove/flyx/blob/main/docs/models.md) — 从 Hugging Face 加载和下载校验，2026 年 12 月 25 日查阅。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained) — 许多本地工具背后的可移植 C++ 引擎。',
          '[vLLM 详解](/zh/power-local-llm/vllm-explained) — 面向 GPU 部署的高吞吐服务。',
          '[TensorRT-LLM 详解](/zh/power-local-llm/tensorrt-llm-explained) — NVIDIA 为自家显卡提供的引擎。',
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
    theme: 'Overview & Reference',
    title: 'Flyx: NVIDIA GPU 전용, 웹사이트는 README보다 오래됨',
    seoTitle: 'Flyx: NVIDIA GPU 전용, 사이트가 README보다 오래됨',
    intro: 'Flyx는 Enwove가 공개한 무료 Apache-2.0 라이선스의 로컬 LLM 추론 엔진으로, GGUF 모델을 NVIDIA GPU에서 실행하고 OpenAI·Anthropic 호환 API로 제공합니다. 제품 페이지는 [enwove.ai/product/flyx](https://enwove.ai/product/flyx), 코드는 [enwove/flyx](https://github.com/enwove/flyx)입니다. 이 리뷰는 2026년 12월 25일에 확인한 제품 페이지, README, 서버 문서, 보안 파일, 릴리스 피드를 바탕으로 하며, PromptQuorum은 Flyx를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Flyx 리뷰: NVIDIA GPU 전용 무료 로컬 LLM 엔진으로, 제품 페이지가 README보다 오래되었습니다. 요구 사양, 설치, 네트워크 기본값, 대안을 정리했습니다.',
    twitterDescription: 'Flyx 리뷰: NVIDIA GPU 전용 무료 로컬 LLM 엔진으로, 제품 페이지가 README보다 오래되었습니다. 요구 사양, 설치, 네트워크 기본값, 대안을 정리했습니다.',
    audience: 'NVIDIA GPU가 있고 Flyx의 요구 사항, 설치 방법, 서버의 기본 노출 범위, 제품 페이지와 README가 어긋나는 부분을 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flyx 리뷰',
    targetKeywords: [
      'flyx 리뷰',
      'flyx 추론 엔진',
      'flyx llama.cpp 비교',
      'flyx nvidia',
      'flyx gguf',
      'flyx claude code',
      'flyx windows',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Qwen3.8',
      'Gemma 4',
      'gpt-oss',
      'Nemotron-H',
    ],
    current_hardware_mentioned: [
      'NVIDIA GeForce RTX 30 series',
      'NVIDIA GeForce RTX 40 series',
      'NVIDIA GeForce RTX 50 series',
      'NVIDIA A100',
      'NVIDIA H100',
    ],
    leadAnswerBlock: '**Flyx(버전 0.4.2, 2026년 12월 22일 공개)는 GGUF 모델을 NVIDIA GeForce RTX 30·40·50 시리즈, L4, L40S, A100, H100에서 Windows, Linux, WSL2로 실행하는 무료 Apache-2.0 라이선스의 로컬 LLM 추론 엔진입니다.** **NVIDIA 드라이버 580 이상이 필요하며, 제품 페이지는 바이너리 크기, 튜닝된 GPU 수, 지원 모델에서 README보다 오래된 내용입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Flyx는 AMD, Intel, Apple 하드웨어에서 돌아가나요?',
        answer: '읽은 페이지에는 AMD, Apple silicon, CPU 전용 모드에 대한 언급이 없습니다. README가 나열하는 것은 프로세스당 GPU 1개인 NVIDIA GPU뿐입니다. PromptQuorum은 테스트하지 않았습니다.',
        bullets: [
          'Windows(네이티브), Linux, WSL2를 지원하며 README에 따르면 NVIDIA 드라이버 580 이상만 있으면 되고 CUDA Toolkit, Python, Docker는 필요 없습니다.',
          'OpenAI Chat Completions·Responses와 Anthropic Messages API를 제공하며 서버는 기본적으로 127.0.0.1에서 수신합니다.',
          'Apache-2.0으로 무료이며 모델은 Hugging Face나 로컬 GGUF 파일에서 가져옵니다.',
          '“생성 최대 6배 빠름” 같은 속도 수치는 프로젝트 자체의 주장입니다.',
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
        label: 'Flyx 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Flyx란 무엇인가',
        anchor: 'what-is-flyx',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '데이터 흐름과 네트워크 사용',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 내용',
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
            text: 'Flyx는 GGUF 언어 모델을 NVIDIA GPU에서 실행하고 OpenAI·Anthropic 호환 API와 내장 웹 대시보드로 제공하는 Apache-2.0 라이선스 추론 엔진입니다.',
          },
          {
            type: 'plain-terms',
            text: '프로그램 하나를 내려받아 실행하고, Hugging Face나 파일에서 모델을 고른 뒤, SDK나 코딩 에이전트가 내 컴퓨터의 로컬 주소를 바라보게 합니다.',
          },
        ],
        items: [
          '유지보수: 0.4.2 버전은 2026년 12월 22일에 공개되었고 릴리스 피드에는 이틀 전의 0.4.1도 있어 활발하며, 방치 프로젝트 경고는 적용하지 않습니다.',
          '하드웨어: GeForce RTX 30·40·50 시리즈, L4, L40S, A100, H100이며 프로세스당 GPU 1개, 드라이버 580 이상입니다.',
          '모델: README는 Qwen, Gemma 4, gpt-oss, Nemotron-H, Muse Glimmer 등의 아키텍처를 GGUF로 나열하지만 제품 페이지는 더 적게 나열하고 MoE와 비전은 아직 없다고 합니다.',
          '비용: Apache-2.0으로 무료이며 실행하는 모델은 제3자가 Hugging Face에 공개한 것입니다.',
          '근거: 2026년 12월 25일에 읽은 제품 페이지, README, 서버 문서, 보안 파일, 릴리스 피드이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Flyx를 설치, 실행, 벤치마크하지 않았습니다. 아래의 속도와 품질에 대한 설명은 프로젝트 자체의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Flyx 설치 전 확인',
        content: '**Flyx는 NVIDIA 전용 개발자 도구이며 제품 페이지가 README와 맞지 않으므로 README를 먼저 읽으십시오.**',
        items: [
          '하드웨어: [README](https://github.com/enwove/flyx)는 GeForce RTX 30·40·50 시리즈, L4, L40S, A100, H100을 나열하고 NVIDIA 드라이버 580 이상을 요구하며, 읽은 페이지에는 AMD, Apple silicon, CPU 전용 모드가 없습니다.',
          '어느 페이지를 믿을지: [제품 페이지](https://enwove.ai/product/flyx)는 약 50 MB 바이너리, 11개 GPU 튜닝 표, 더 짧은 모델 목록을 말하지만 README는 약 77 MB, 23개 GPU, 더 많은 아키텍처를 말하며 소식 목록은 0.4.2 버전까지 이어집니다.',
          '네트워크: [서버 문서](https://github.com/enwove/flyx/blob/main/docs/server.md)와 [보안 파일](https://github.com/enwove/flyx/blob/main/SECURITY.md)에 따르면 서버는 기본적으로 127.0.0.1에서 수신합니다. `--host 0.0.0.0`이나 대시보드의 로컬 네트워크 스위치로 열 수 있으며 그 경우 `--api-key`가 권장됩니다.',
          '대안: [llama.cpp](/ko/power-local-llm/llama-cpp-explained), [vLLM](/ko/power-local-llm/vllm-explained), [TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained).',
          '이 페이지가 더하는 것: 하드웨어 제한, 제품 페이지와 README의 불일치, 네트워크 기본값을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Flyx를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-flyx',
        title: 'Flyx란 무엇인가',
        content: [
          '**Flyx는 로컬 추론 엔진으로, 언어 모델을 NVIDIA GPU에 올려 브라우저, 스크립트, 코딩 에이전트에 제공하는 프로그램 하나입니다.** README에 따르면 GGUF 파일을 그대로 실행하고, GPU별로 스스로 튜닝하며, 생성을 빠르게 하는 추측 디코딩을 제공하고, 비디오 메모리가 부족하면 컨텍스트 캐시를 시스템 RAM으로 넘길 수 있습니다.',
          '개발사 Enwove는 [enwove.ai](https://enwove.ai)에서 스스로를 “the efficiency layer for AI”라 소개하고 Flyx를 오픈 소스로 올려 두었습니다. 코드는 [enwove/flyx](https://github.com/enwove/flyx)에 있습니다. README에는 모델 선택, 채팅, Windows에서 Claude Code나 Codex CLI 실행이 가능한 내장 대시보드와 지원용 Discord·WeChat 그룹이 설명되어 있으나 PromptQuorum은 어느 것도 써 보지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Flyx는 내려받아 쓰는 프로그램으로, Windows에서는 .exe 하나, Linux에서는 tarball이며 Docker 빌드는 선택 사항입니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': 'Windows',
            '입수 방법': '[GitHub Releases](https://github.com/enwove/flyx/releases)의 `.exe`를 더블클릭하면 대시보드가 열립니다',
          },
          {
            '옵션': 'Linux 또는 WSL2',
            '입수 방법': 'tarball을 풀고 `./bin/flyx serve`를 실행합니다',
          },
          {
            '옵션': '모델 내려받기',
            '입수 방법': 'README에 따르면 `flyx serve unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_XL`이 Hugging Face의 GGUF를 바로 불러옵니다',
          },
          {
            '옵션': 'Docker',
            '입수 방법': '선택 사항. README에는 저장소에서의 빌드와 공개 포트용 API 키 설명이 있습니다',
          },
          {
            '옵션': '가격',
            '입수 방법': '무료, Apache-2.0',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[enwove.ai/product/flyx](https://enwove.ai/product/flyx)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[enwove/flyx](https://github.com/enwove/flyx)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': 'enwove.ai에서 개인정보 처리방침 링크를 찾지 못했습니다',
          },
        ],
        note: 'GitHub에는 2026년 12월 22일의 릴리스 v0.4.2가 있습니다. PromptQuorum은 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Flyx에는 RTX 30 시리즈 이상(또는 L4, L40S, A100, H100)의 NVIDIA GPU, 드라이버 580 이상, 그리고 Windows, Linux, WSL2 중 하나가 필요합니다.**',
        ],
        columns: [
          '항목',
          '자료의 설명',
        ],
        rows: [
          {
            '항목': 'GPU',
            '자료의 설명': 'GeForce RTX 30·40·50 시리즈, L4, L40S, A100, H100(sm_80~sm_120). 프로세스당 GPU 1개',
          },
          {
            '항목': '드라이버',
            '자료의 설명': 'NVIDIA 드라이버 580 이상. README에 따르면 CUDA Toolkit, Python, Docker는 필요 없음',
          },
          {
            '항목': '플랫폼',
            '자료의 설명': 'Windows(네이티브), Linux, WSL2',
          },
          {
            '항목': '메모리',
            '자료의 설명': '단일 수치는 없음. README에 따르면 컨텍스트, K/V 정밀도, GPU·RAM 배치는 사용 가능한 메모리에서 자동으로 정해짐',
          },
          {
            '항목': '모델',
            '자료의 설명': 'GGUF 또는 프로젝트 자체 `.flyx` 형식의 텍스트 모델이며 일부 아키텍처는 비전 지원. README 표에 목록 있음',
          },
          {
            '항목': '언급 없음',
            '자료의 설명': 'AMD·Intel GPU, Apple silicon, CPU 전용 사용',
          },
        ],
        note: 'WSL2에서는 `/mnt/<드라이브>`가 로딩을 느리게 하므로 모델 파일을 Linux 파일 시스템에 두라고 README가 권합니다. PromptQuorum은 어떤 구성도 테스트하지 않았습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 네트워크 사용',
        content: [
          '**읽은 페이지에는 원격 측정이나 외부 전송에 대한 설명이 없으며 서버는 기본적으로 127.0.0.1에서 수신합니다.** 보안 파일에 따르면 관리용 엔드포인트는 이 컴퓨터나 API 키 보유자에게만 응답하고 프록시가 전달한 요청에는 항상 키가 필요합니다. 대시보드에는 로컬 네트워크로 제공하는 스위치가 있으며 재시작 후 적용됩니다.',
          '모델은 이름으로 Hugging Face에서 받아 오며 문서에 따르면 내려받은 파일은 Hub의 SHA-256 메타데이터와 대조됩니다. 제품 페이지와 README 어느 쪽에도 프로그램이 Enwove로 무엇을 보내는지는 적혀 있지 않으며, PromptQuorum은 코드나 네트워크 트래픽을 확인하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 문서에 있는 설명이며 코드에 대한 확인 결과가 아닙니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**속도 수치.** 생성 최대 6배 빠름 같은 수치와 초당 토큰 표는 프로젝트 자체의 것이며 PromptQuorum은 벤치마크를 실행하지 않았습니다.',
          '**정확도.** README는 커널을 float64 기준과 대조해 테스트했고 추측 디코딩이 일반 디코딩과 토큰 단위로 일치한다고 하지만 확인하지 않았습니다.',
          '**제품 페이지.** 수치(약 50 MB, 11개 GPU, 256K 컨텍스트)가 README(약 77 MB, 23개 GPU)와 다르며 어느 쪽이 현재 다운로드와 맞는지는 확인하지 않았습니다.',
          '**다른 하드웨어.** 읽은 페이지에는 AMD, Apple silicon, CPU 전용 사용을 뒷받침하는 내용이 없으며 문서는 바뀔 수 있습니다.',
          '**개발사.** 사이트에는 Enwove와 연락 이메일만 있고 우편 주소, 개인정보 처리방침, 법적 고지는 찾지 못해 본사 소재지는 적지 않습니다.',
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
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[llama.cpp](/ko/power-local-llm/llama-cpp-explained)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '많은 도구의 기반이 되는 C++ 엔진으로 Apple silicon을 포함해 어디서나 실행',
          },
          {
            '앱': '[vLLM](/ko/power-local-llm/vllm-explained)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '다중 사용자 GPU 배포를 위한 고처리량 서빙',
          },
          {
            '앱': '[TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained)',
            '플랫폼': 'Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': 'NVIDIA GPU 장비에 최적화된 추론',
          },
        ],
        note: 'Flyx는 프로세스당 NVIDIA GPU 1개와 GGUF 파일을 대상으로 합니다. 각 프로젝트의 최신 플랫폼, 라이선스, 가격은 해당 페이지에서 확인하십시오. 여기서는 Flyx와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Flyx는 Claude Code나 OpenAI SDK와 쓸 수 있나요?',
            a: 'README에 따르면 도구 호출이 있는 OpenAI Chat Completions·Responses와 Anthropic Messages를 지원합니다. OpenAI SDK는 `http://127.0.0.1:8080/v1`, Claude Code는 `http://127.0.0.1:8080`을 가리키게 합니다. Windows에서는 대시보드가 Claude Code나 Codex CLI를 실행할 수 있습니다. PromptQuorum은 시험해 보지 않았습니다.',
          },
          {
            q: 'Flyx는 누가 만드나요?',
            a: 'Enwove이며 웹사이트에서 스스로를 “the efficiency layer for AI”라 소개합니다. 사이트에는 연락 이메일이 있고 회사 주소는 없습니다.',
          },
          {
            q: '도움을 받거나 버그를 신고하려면 어떻게 하나요?',
            a: 'README는 Discord 서버, WeChat 그룹, GitHub Issues를 나열하며 보안 문제는 GitHub의 비공개 취약점 신고로 보내 달라고 요청합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Flyx는 GGUF 모델을 NVIDIA GPU 한 장에서 빠르게 실행하는 무료 Apache-2.0 라이선스 엔진으로, 로컬 전용인 네트워크 기본값, 내장 대시보드, 명확한 드라이버·GPU 목록이 장점입니다. 반면 NVIDIA 하드웨어에서만 동작하고, 제품 페이지는 크기, GPU 수, 모델에서 README보다 오래되었으며, 개인정보 처리방침이나 법적 고지는 찾지 못했고, 속도 주장은 여기서 하나도 테스트하지 않았습니다. RTX 30 시리즈 이상의 카드가 있고 파일 하나로 되는 서버를 원하는 개발자에게 맞으며, AMD, Apple silicon, CPU 사용자는 먼저 llama.cpp와 비교하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Flyx 제품 페이지](https://enwove.ai/product/flyx) — 기능, 빠른 시작, FAQ, 2026년 12월 25일 확인.',
          '[GitHub의 Flyx](https://github.com/enwove/flyx) — README, Apache-2.0 라이선스, 릴리스 v0.4.2, 2026년 12월 25일 확인.',
          '[서버 문서](https://github.com/enwove/flyx/blob/main/docs/server.md)와 [보안 파일](https://github.com/enwove/flyx/blob/main/SECURITY.md) — 네트워크 기본값과 API 키, 2026년 12월 25일 확인.',
          '[모델 문서](https://github.com/enwove/flyx/blob/main/docs/models.md) — Hugging Face에서 불러오기와 다운로드 검증, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[llama.cpp 해설](/ko/power-local-llm/llama-cpp-explained) — 많은 로컬 도구의 기반이 되는 이식성 높은 C++ 엔진.',
          '[vLLM 해설](/ko/power-local-llm/vllm-explained) — GPU 배포를 위한 고처리량 서빙.',
          '[TensorRT-LLM 해설](/ko/power-local-llm/tensorrt-llm-explained) — NVIDIA GPU를 위한 NVIDIA의 엔진.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
