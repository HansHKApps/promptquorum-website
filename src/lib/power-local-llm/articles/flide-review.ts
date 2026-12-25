// Flide Review: inference engine for decision models
// Slug: flide-review
// Companion to: vllm-explained, sglang-explained, tensorrt-llm-explained
// Sources (all read 2026-12-25, no hands-on testing): flide.org, docs.flide.org (quick start, install page), the OmniJev/Flide GitHub repository
// (README, Apache-2.0 LICENSE, v0.2.6 release, open issues incl. #88), PyPI listing of flide 0.2.6. Free: no prices, so no currency localisation.
// No impressum or privacy policy found on the site, so no HQ flag. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://flide.org',
    nugget: {
      angle: 'the server listens on all interfaces by default',
      fact: 'The quick start says the server listens on all interfaces at port 8000 and that --host 127.0.0.1 keeps it local; the documentation pages read mention no authentication.',
      sourceUrl: 'https://docs.flide.org/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Flide: Its Server Listens on All Interfaces by Default',
    seoTitle: 'Flide: Server Listens on All Interfaces by Default',
    intro: 'Flide is a free, Apache-2.0 inference engine for decision models, published by the OmniJev organisation on GitHub with a website at [flide.org](https://flide.org). This review reflects its website, documentation, README, version 0.2.6 release (23 December 2026) and PyPI listing, checked on 25 December 2026; PromptQuorum has not installed or tested Flide.',
    metaDescription: 'Flide review: the quick start binds its server to all interfaces and documents no authentication. Platform limits, install needs and alternatives.',
    twitterDescription: 'Flide review: the quick start binds its server to all interfaces and documents no authentication. Platform limits, install needs and alternatives.',
    audience: 'Developers with a supported GPU or an Apple silicon Mac who want to know what Flide needs, how it installs, what its server exposes by default and which speed claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flide review',
    targetKeywords: [
      'flide review',
      'flide inference engine',
      'flide vs vllm',
      'flide systemone api',
      'decision model inference',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide (version 0.2.6, released 23 December 2026) is a free, Apache-2.0 inference engine that serves decision models and Qwen3.5 or Gemma 4 chat models on your own GPU or Apple silicon Mac.** **Its quick start says the server listens on all interfaces at port 8000, so add `--host 127.0.0.1` unless other machines should reach it.**',
    quickAnswerTop: {
      en: {
        question: 'Is Flide safe to start on a shared network?',
        answer: 'PromptQuorum has not tested it. The quick start\'s default lets other machines on the network reach the server and no authentication is documented, so set the host yourself before the first start.',
        bullets: [
          'Runs on NVIDIA GPUs under Linux or WSL2, AMD Instinct or Ascend under Linux, and Apple silicon Macs.',
          'Installs with `uv pip install flide` or a Docker image; needs Python 3.10 or newer.',
          'Free under Apache-2.0.',
          'Speed figures such as "up to 9.5 times faster than vLLM and SGLang" are the project\'s own.',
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
        label: 'Before You Install Flide',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Flide?',
        anchor: 'what-is-flide',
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
            text: 'Flide is an Apache-2.0 engine that serves decision models, which answer typed questions about a text with a probability for every option, through a local /v1/systemone API.',
          },
          {
            type: 'plain-terms',
            text: 'You start a server with one command, send it a text and a list of questions, and according to the project it reads the text once before answering each question.',
          },
        ],
        items: [
          'Maintenance: version 0.2.6 was released on 23 December 2026 and the repository was created on 24 October 2026, so it is active but two months old; no stale-project warning applies.',
          'Hardware: no general VRAM figure is given; kernels are prebuilt for several NVIDIA architectures and the AMD MI210, and other GPUs compile on first start.',
          'Platforms: NVIDIA on Linux or WSL2, AMD Instinct or Ascend on Linux, and Apple silicon Macs with fewer supported models.',
          'Cost: free under Apache-2.0; the models it serves are published by other parties on Hugging Face.',
          'Basis: website, documentation, README, release page and PyPI listing, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Flide. Speed and quality statements below are the project\'s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Flide',
        content: '**Flide is a developer server, not a desktop app, so check the network setting before the first start.**',
        items: [
          'What a quick install does not show: the [quick start](https://docs.flide.org/) says the server listens on all interfaces at port 8000 and that `--host 127.0.0.1` keeps it local; the pages read mention no authentication.',
          'Known limits: the [install page](https://docs.flide.org/install/) lists what a Mac cannot run yet (images, video, Gemma 4, Qwen2.5, Qwen3 and the session cache), and the AMD MI210 has no float8, so `--quantize fp8` stops at startup there.',
          'Be careful: one user report ([issue 88](https://github.com/OmniJev/Flide/issues/88)) says Flide 0.2.4 failed at startup on a Tesla T4; pull requests titled for the same card were open on 25 December 2026, and PromptQuorum did not check whether they fix it.',
          'Alternatives: [vLLM](/power-local-llm/vllm-explained), [SGLang](/power-local-llm/sglang-explained) or [TensorRT-LLM](/power-local-llm/tensorrt-llm-explained).',
          'What this page adds: platform limits, the network default and the open startup report in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Flide.',
      },
      overview: {
        id: 'what-is-flide',
        title: 'What Is Flide?',
        content: [
          '**Flide is an inference engine that serves decision models, which read a text and answer typed questions about it with a probability for every option.** According to its documentation, a request to `/v1/systemone` holds the text (the state) and its questions: a choice question picks one of its criteria, and a noul question gives the probability that a statement holds. Per the same page, any chat model on Qwen3.5 or Gemma 4 serves as it is.',
          'The website credits the Flide Team and the code lives at [OmniJev/Flide](https://github.com/OmniJev/Flide); the README cites a paper on arXiv ([2610.42148](https://arxiv.org/abs/2610.42148)). The documentation pages read do not define the term "Jev-style". Per the docs, Flide reads the state once and forks it for each question, and the project claims up to 9.5 times the speed of vLLM and SGLang; PromptQuorum has not reproduced that.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Flide installs from PyPI with one command or from a Docker image; there is no desktop installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Python package',
            'How to get it': '`uv pip install flide`, version 0.2.6 on [PyPI](https://pypi.org/project/flide/)',
          },
          {
            Option: 'Docker',
            'How to get it': '`docker pull omnijev/flide` ([Docker Hub](https://hub.docker.com/r/omnijev/flide)); other tags for older NVIDIA drivers, AMD and Ascend',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, Apache-2.0',
          },
          {
            Option: 'Website',
            'How to get it': '[flide.org](https://flide.org)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            Option: 'Source code',
            'How to get it': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No privacy policy link found on the website',
          },
        ],
        note: 'The GitHub release lists one file, a Python wheel, dated 23 December 2026; PyPI shows the upload on 24 December 2026. PromptQuorum did not install it.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Flide needs an NVIDIA GPU on Linux or WSL2, an AMD Instinct GPU or Huawei Ascend NPU on Linux, or an Apple silicon Mac, plus Python 3.10 or newer.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'GPU or chip',
            'What the sources say': 'NVIDIA (Linux, WSL2); AMD Instinct or Ascend (Linux); Apple silicon M1 or later with macOS 14 or later, via MLX',
          },
          {
            Item: 'Software',
            'What the sources say': 'Python 3.10 or newer; PyTorch 2.14 or 2.15, installed with Flide',
          },
          {
            Item: 'CUDA 12 drivers',
            'What the sources say': 'Install the CUDA 12.6 build of PyTorch first; PyTorch 2.15 is built for CUDA 13.2 only',
          },
          {
            Item: 'Prebuilt kernels',
            'What the sources say': 'sm86, sm89, sm90, sm120, sm121 and AMD MI210; other GPUs compile on first start',
          },
          {
            Item: 'VRAM',
            'What the sources say': 'No general figure given; on a Mac, Flide checks that the weights fit before loading',
          },
          {
            Item: 'Mac limits',
            'What the sources say': 'No images, video, Gemma 4, Qwen2.5, Qwen3, Qwen3.5 mixtures of experts or session cache',
          },
        ],
        note: 'Per the install page, the Mac path was tested on a MacBook Air with an M3 and 16 GB and the AMD path on one MI210; the README\'s speed tables use one H200.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Network Use',
        content: [
          '**The documentation pages read do not mention telemetry, data handling or where model weights are downloaded from.** The quick start example uses a Hugging Face-style model name (`Qwen/Qwen3.5-4B`) and the README links model pages on Hugging Face, but the pages do not say when or what is downloaded.',
          'No API key or login is documented. Whether others can reach the server therefore depends on your network and firewall unless you set the host to `127.0.0.1`, as described under Before You Install.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are gaps in the documentation PromptQuorum read, not findings about the code. PromptQuorum has not inspected network traffic or the source.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed claims.** The figures (up to 9.5 times vLLM and SGLang; 10,000 emails in 28 seconds on one H200) are the project\'s; PromptQuorum ran no benchmark.',
          '**Quality.** The README says every answer is the one the model gives the question alone; this was not tested here.',
          '**Telemetry and downloads.** No statement was found, which means unknown, not absent.',
          '**Authentication.** None is documented on the pages read; whether an option exists was not checked in the code.',
          '**Maker.** The website names the Flide Team and no company, address or privacy policy was found, so no headquarters is stated.',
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
            App: '[vLLM](/power-local-llm/vllm-explained)',
            Platforms: 'Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'High-throughput serving for multi-user GPU deployments; a speed baseline in Flide\'s README',
          },
          {
            App: '[SGLang](/power-local-llm/sglang-explained)',
            Platforms: 'Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Structured serving for agent pipelines; also a speed baseline in Flide\'s README',
          },
          {
            App: '[TensorRT-LLM](/power-local-llm/tensorrt-llm-explained)',
            Platforms: 'Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'NVIDIA-optimized inference for NVIDIA GPU rigs',
          },
        ],
        note: 'Flide targets decision models and also lists Apple silicon and AMD; confirm each project\'s current platforms, license and price on its own page. None was tested against Flide here.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Flide work with ordinary chat models?',
            a: 'Per the docs, any chat model on Qwen3.5 or Gemma 4 serves as it is, and the README also lists Qwen2.5 and Qwen3 chat models. The pages read name only the /v1/systemone endpoint; whether an OpenAI-compatible endpoint exists was not found.',
          },
          {
            q: 'Who is behind Flide?',
            a: 'The website credits the Flide Team and the GitHub organisation is OmniJev. The README cites a paper by Bobo Li, Jiajia Song, Hao Fei, Wynne Hsu and Mong Li Lee.',
          },
          {
            q: 'How do I get help or report a bug?',
            a: 'The README points to the [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/) community on Reddit, to GitHub Issues for bugs and to pull requests for new models, kernels and fixes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Flide is a young, free and openly licensed engine for a narrow workload, answering many typed questions about one text, with a clear install page and plain statements of its Mac and AMD limits. Against that, by default it listens on all network interfaces and no authentication is documented, the repository dates from October 2026, a startup failure on a Tesla T4 was reported for version 0.2.4, and none of its speed claims was tested here. It suits developers with a supported GPU who run it behind `--host 127.0.0.1` or a firewall; anyone who wants a general chat server should compare it with vLLM or SGLang first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Flide website](https://flide.org) — product summary, hardware note and footer, checked 25 December 2026.',
          '[Flide documentation](https://docs.flide.org/) and [install page](https://docs.flide.org/install/) — quick start, platforms and limits, checked 25 December 2026.',
          '[Flide on GitHub](https://github.com/OmniJev/Flide) — README, Apache-2.0 license, version 0.2.6 release and open issues, checked 25 December 2026.',
          '[Flide on PyPI](https://pypi.org/project/flide/) — version 0.2.6 and upload date, checked 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[vLLM Explained](/power-local-llm/vllm-explained) — the widely used engine Flide\'s README measures against.',
          '[SGLang Explained](/power-local-llm/sglang-explained) — structured serving for agent pipelines.',
          '[TensorRT-LLM Explained](/power-local-llm/tensorrt-llm-explained) — NVIDIA\'s engine for NVIDIA GPUs.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Flide: Its Server Listens on All Interfaces by Default',
      description: 'Flide review: a free Apache-2.0 inference engine for decision models. Platforms and limits, the default network binding and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/flide-review',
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
        audienceType: 'Developers evaluating a local inference engine for decision models',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Flide',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM inference',
        },
        {
          '@type': 'Thing',
          name: 'Decision models',
        },
        {
          '@type': 'Thing',
          name: 'vLLM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/flide-review',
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
          name: 'Flide Review',
          item: 'https://www.promptquorum.com/power-local-llm/flide-review',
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
    title: 'Flide: Der Server lauscht standardmäßig auf allen Schnittstellen',
    seoTitle: 'Flide: Server hört standardmäßig auf allen Schnittstellen',
    intro: 'Flide ist eine kostenlose Inferenz-Engine unter Apache-2.0 für Entscheidungsmodelle, veröffentlicht von der GitHub-Organisation OmniJev mit der Website [flide.org](https://flide.org). Diese Rezension stützt sich auf Website, Dokumentation, README, die Version 0.2.6 (23. Dezember 2026) und den PyPI-Eintrag, geprüft am 25. Dezember 2026; PromptQuorum hat Flide weder installiert noch getestet.',
    metaDescription: 'Flide-Rezension: Der Schnellstart bindet den Server an alle Schnittstellen, Authentifizierung ist nicht dokumentiert. Grenzen, Bedarf, Alternativen.',
    twitterDescription: 'Flide-Rezension: Der Schnellstart bindet den Server an alle Schnittstellen, Authentifizierung ist nicht dokumentiert. Grenzen, Bedarf, Alternativen.',
    audience: 'Entwickler mit unterstützter GPU oder Apple-Silicon-Mac, die wissen möchten, was Flide braucht, wie es sich installiert, was der Server standardmäßig freigibt und welche Geschwindigkeitsangaben die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flide Rezension',
    targetKeywords: [
      'flide rezension',
      'flide inferenz engine',
      'flide vs vllm',
      'flide systemone api',
      'entscheidungsmodelle inferenz',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide (Version 0.2.6, veröffentlicht am 23. Dezember 2026) ist eine kostenlose Inferenz-Engine unter Apache-2.0, die Entscheidungsmodelle sowie Qwen3.5- oder Gemma-4-Chatmodelle auf Ihrer eigenen GPU oder Ihrem Apple-Silicon-Mac bereitstellt.** **Laut Schnellstart lauscht der Server auf allen Schnittstellen an Port 8000; ergänzen Sie `--host 127.0.0.1`, wenn andere Rechner ihn nicht erreichen sollen.**',
    quickAnswerTop: {
      de: {
        question: 'Ist es unbedenklich, Flide in einem gemeinsamen Netzwerk zu starten?',
        answer: 'PromptQuorum hat es nicht getestet. Die Voreinstellung des Schnellstarts lässt andere Rechner im Netzwerk den Server erreichen, und eine Authentifizierung ist nicht dokumentiert; setzen Sie den Host daher vor dem ersten Start selbst.',
        bullets: [
          'Läuft auf NVIDIA-GPUs unter Linux oder WSL2, auf AMD Instinct oder Ascend unter Linux und auf Apple-Silicon-Macs.',
          'Installation mit `uv pip install flide` oder per Docker-Image; Python 3.10 oder neuer nötig.',
          'Kostenlos unter Apache-2.0.',
          'Geschwindigkeitsangaben wie „bis zu 9,5-mal schneller als vLLM und SGLang“ stammen vom Projekt selbst.',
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
        label: 'Bevor Sie Flide installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Flide?',
        anchor: 'what-is-flide',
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
            text: 'Flide ist eine Engine unter Apache-2.0, die Entscheidungsmodelle bereitstellt, welche typisierte Fragen zu einem Text mit einer Wahrscheinlichkeit je Option beantworten, über eine lokale /v1/systemone-API.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten einen Server mit einem Befehl und senden ihm einen Text samt Fragen; laut Projekt liest er den Text einmal, bevor er jede Frage beantwortet.',
          },
        ],
        items: [
          'Pflege: Version 0.2.6 erschien am 23. Dezember 2026, das Repository wurde am 24. Oktober 2026 angelegt; es ist also aktiv, aber zwei Monate alt, ein Warnhinweis für veraltete Projekte entfällt.',
          'Hardware: Eine allgemeine VRAM-Angabe fehlt; Kernel sind für mehrere NVIDIA-Architekturen und die AMD MI210 vorkompiliert, andere werden beim ersten Start kompiliert.',
          'Plattformen: NVIDIA unter Linux oder WSL2, AMD Instinct oder Ascend unter Linux sowie Apple-Silicon-Macs mit weniger unterstützten Modellen.',
          'Kosten: kostenlos unter Apache-2.0; die bereitgestellten Modelle stammen von anderen Anbietern auf Hugging Face.',
          'Grundlage: Website, Dokumentation, README, Release-Seite und PyPI-Eintrag, gelesen am 25. Dezember 2026, ohne eigene Tests.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Flide weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo und Qualität stammen vom Projekt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Flide installieren',
        content: '**Flide ist ein Entwickler-Server, keine Desktop-App; prüfen Sie die Netzwerk-Einstellung vor dem ersten Start.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Laut [Schnellstart](https://docs.flide.org/) lauscht der Server auf allen Schnittstellen an Port 8000, und `--host 127.0.0.1` hält ihn lokal; die gelesenen Seiten erwähnen keine Authentifizierung.',
          'Bekannte Grenzen: Die [Installationsseite](https://docs.flide.org/install/) nennt, was ein Mac noch nicht ausführt (Bilder, Video, Gemma 4, Qwen2.5, Qwen3 und der Sitzungs-Cache); die AMD MI210 hat kein float8, daher bricht `--quantize fp8` dort beim Start ab.',
          'Vorsicht: Ein Nutzerbericht ([Issue 88](https://github.com/OmniJev/Flide/issues/88)) meldet, dass Flide 0.2.4 auf einer Tesla T4 beim Start scheiterte; Pull Requests zu derselben Karte waren am 25. Dezember 2026 offen, und PromptQuorum hat nicht geprüft, ob sie es beheben.',
          'Alternativen: [vLLM](/de/power-local-llm/vllm-explained), [SGLang](/de/power-local-llm/sglang-explained) oder [TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained).',
          'Was diese Seite ergänzt: Plattformgrenzen, die Netzwerk-Voreinstellung und den offenen Startfehler an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Flide nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-flide',
        title: 'Was ist Flide?',
        content: [
          '**Flide ist eine Inferenz-Engine, die Entscheidungsmodelle bereitstellt; sie lesen einen Text und beantworten typisierte Fragen dazu mit einer Wahrscheinlichkeit für jede Option.** Laut Dokumentation enthält eine Anfrage an `/v1/systemone` den Text (den Zustand) und seine Fragen: Eine Choice-Frage wählt eines ihrer Kriterien, eine Noul-Frage liefert die Wahrscheinlichkeit, dass eine Aussage zutrifft. Laut derselben Seite lässt sich jedes Chatmodell auf Qwen3.5 oder Gemma 4 unverändert bereitstellen.',
          'Die Website nennt das Flide Team, der Code liegt bei [OmniJev/Flide](https://github.com/OmniJev/Flide); die README verweist auf eine Arbeit auf arXiv ([2610.42148](https://arxiv.org/abs/2610.42148)). Den Begriff „Jev-style“ definieren die gelesenen Seiten nicht. Laut Dokumentation liest Flide den Zustand einmal und verzweigt ihn für jede Frage; das Projekt behauptet bis zu 9,5-fache Geschwindigkeit gegenüber vLLM und SGLang, PromptQuorum hat das nicht nachgemessen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Flide wird mit einem Befehl von PyPI oder als Docker-Image installiert; einen Desktop-Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Python-Paket',
            Bezug: '`uv pip install flide`, Version 0.2.6 auf [PyPI](https://pypi.org/project/flide/)',
          },
          {
            Option: 'Docker',
            Bezug: '`docker pull omnijev/flide` ([Docker Hub](https://hub.docker.com/r/omnijev/flide)); weitere Tags für ältere NVIDIA-Treiber, AMD und Ascend',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos, Apache-2.0',
          },
          {
            Option: 'Website',
            Bezug: '[flide.org](https://flide.org)',
          },
          {
            Option: 'Dokumentation',
            Bezug: '[docs.flide.org](https://docs.flide.org)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: 'Auf der Website wurde kein Link zu einer Datenschutzerklärung gefunden',
          },
        ],
        note: 'Das GitHub-Release nennt eine Datei, ein Python-Wheel, datiert auf den 23. Dezember 2026; PyPI zeigt den Upload am 24. Dezember 2026. PromptQuorum hat es nicht installiert.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Flide braucht eine NVIDIA-GPU unter Linux oder WSL2, eine AMD-Instinct-GPU oder Huawei-Ascend-NPU unter Linux oder einen Apple-Silicon-Mac sowie Python 3.10 oder neuer.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'GPU oder Chip',
            'Angaben der Quellen': 'NVIDIA (Linux, WSL2); AMD Instinct oder Ascend (Linux); Apple Silicon ab M1 mit macOS 14 oder neuer, über MLX',
          },
          {
            Punkt: 'Software',
            'Angaben der Quellen': 'Python 3.10 oder neuer; PyTorch 2.14 oder 2.15, mit Flide installiert',
          },
          {
            Punkt: 'CUDA-12-Treiber',
            'Angaben der Quellen': 'Zuerst den CUDA-12.6-Build von PyTorch installieren; PyTorch 2.15 gibt es nur für CUDA 13.2',
          },
          {
            Punkt: 'Vorkompilierte Kernel',
            'Angaben der Quellen': 'sm86, sm89, sm90, sm120, sm121 und AMD MI210; andere GPUs kompilieren beim ersten Start',
          },
          {
            Punkt: 'VRAM',
            'Angaben der Quellen': 'Keine allgemeine Angabe; auf einem Mac prüft Flide vor dem Laden, ob die Gewichte passen',
          },
          {
            Punkt: 'Mac-Grenzen',
            'Angaben der Quellen': 'Keine Bilder, kein Video, kein Gemma 4, Qwen2.5, Qwen3, keine Qwen3.5-Mixtures-of-Experts und kein Sitzungs-Cache',
          },
        ],
        note: 'Laut Installationsseite wurde der Mac-Pfad auf einem MacBook Air mit M3 und 16 GB getestet und der AMD-Pfad auf einer MI210; die Geschwindigkeitstabellen der README nutzen eine H200.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Netzwerknutzung',
        content: [
          '**Die gelesenen Dokumentationsseiten erwähnen weder Telemetrie noch Datenverarbeitung noch die Quelle der Modellgewichte.** Das Beispiel im Schnellstart nutzt einen Modellnamen im Hugging-Face-Stil (`Qwen/Qwen3.5-4B`), und die README verlinkt Modellseiten auf Hugging Face; wann und was heruntergeladen wird, sagen die Seiten nicht.',
          'Ein API-Schlüssel oder Login ist nicht dokumentiert. Ob andere den Server erreichen, hängt daher von Netzwerk und Firewall ab, sofern Sie den Host nicht auf `127.0.0.1` setzen, wie unter „Bevor Sie Flide installieren“ beschrieben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Lücken in der gelesenen Dokumentation, keine Befunde zum Code. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode untersucht.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Geschwindigkeitsangaben.** Die Zahlen (bis zu 9,5-mal vLLM und SGLang; 10.000 E-Mails in 28 Sekunden auf einer H200) stammen vom Projekt; PromptQuorum hat keinen Benchmark ausgeführt.',
          '**Qualität.** Laut README ist jede Antwort die, die das Modell der Frage allein geben würde; das wurde hier nicht getestet.',
          '**Telemetrie und Downloads.** Es wurde keine Aussage gefunden, das heißt unbekannt, nicht nicht vorhanden.',
          '**Authentifizierung.** Auf den gelesenen Seiten ist keine dokumentiert; ob es eine Option gibt, wurde im Code nicht geprüft.',
          '**Hersteller.** Die Website nennt das Flide Team; weder Firma noch Adresse noch Datenschutzerklärung wurden gefunden, daher wird kein Firmensitz angegeben.',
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
            App: '[vLLM](/de/power-local-llm/vllm-explained)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'Serving mit hohem Durchsatz für Mehrbenutzer-GPU-Einsätze; Geschwindigkeitsvergleich in der README von Flide',
          },
          {
            App: '[SGLang](/de/power-local-llm/sglang-explained)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'Strukturiertes Serving für Agenten-Pipelines; ebenfalls Vergleichswert in der README von Flide',
          },
          {
            App: '[TensorRT-LLM](/de/power-local-llm/tensorrt-llm-explained)',
            Plattformen: 'Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'Für NVIDIA optimierte Inferenz auf NVIDIA-GPU-Systemen',
          },
        ],
        note: 'Flide zielt auf Entscheidungsmodelle und nennt auch Apple Silicon und AMD; prüfen Sie aktuelle Plattformen, Lizenz und Preis jeweils auf der Seite des Projekts. Keines wurde hier gegen Flide getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Flide mit gewöhnlichen Chatmodellen?',
            a: 'Laut Dokumentation lässt sich jedes Chatmodell auf Qwen3.5 oder Gemma 4 unverändert bereitstellen, und die README nennt auch Chatmodelle von Qwen2.5 und Qwen3. Die gelesenen Seiten nennen nur den Endpunkt /v1/systemone; ob es einen OpenAI-kompatiblen Endpunkt gibt, wurde nicht gefunden.',
          },
          {
            q: 'Wer steht hinter Flide?',
            a: 'Die Website nennt das Flide Team, die GitHub-Organisation heißt OmniJev. Die README verweist auf eine Arbeit von Bobo Li, Jiajia Song, Hao Fei, Wynne Hsu und Mong Li Lee.',
          },
          {
            q: 'Wie bekomme ich Hilfe oder melde einen Fehler?',
            a: 'Die README verweist auf die Reddit-Community [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/), auf GitHub Issues für Fehler und auf Pull Requests für neue Modelle, Kernel und Korrekturen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Flide ist eine junge, kostenlose und offen lizenzierte Engine für eine enge Aufgabe, nämlich viele typisierte Fragen zu einem Text zu beantworten, mit klarer Installationsseite und offenen Angaben zu den Grenzen auf Mac und AMD. Dagegen lauscht er standardmäßig auf allen Netzwerkschnittstellen und keine Authentifizierung ist dokumentiert, das Repository stammt vom Oktober 2026, für Version 0.2.4 wurde ein Startfehler auf einer Tesla T4 gemeldet, und keine Geschwindigkeitsangabe wurde hier getestet. Es eignet sich für Entwickler mit unterstützter GPU, die es hinter `--host 127.0.0.1` oder einer Firewall betreiben; wer einen allgemeinen Chat-Server sucht, sollte zuerst vLLM oder SGLang vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Flide-Website](https://flide.org) — Produktbeschreibung, Hardware-Hinweis und Fußzeile, geprüft am 25. Dezember 2026.',
          '[Flide-Dokumentation](https://docs.flide.org/) und [Installationsseite](https://docs.flide.org/install/) — Schnellstart, Plattformen und Grenzen, geprüft am 25. Dezember 2026.',
          '[Flide auf GitHub](https://github.com/OmniJev/Flide) — README, Apache-2.0-Lizenz, Release 0.2.6 und offene Issues, geprüft am 25. Dezember 2026.',
          '[Flide auf PyPI](https://pypi.org/project/flide/) — Version 0.2.6 und Upload-Datum, geprüft am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[vLLM Explained](/de/power-local-llm/vllm-explained) — die weit verbreitete Engine, an der sich die README von Flide misst.',
          '[SGLang Explained](/de/power-local-llm/sglang-explained) — strukturiertes Serving für Agenten-Pipelines.',
          '[TensorRT-LLM Explained](/de/power-local-llm/tensorrt-llm-explained) — NVIDIAs Engine für NVIDIA-GPUs.',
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
    title: 'Flide: su servidor escucha en todas las interfaces por defecto',
    seoTitle: 'Flide: su servidor escucha en todas las interfaces',
    intro: 'Flide es un motor de inferencia gratuito con licencia Apache-2.0 para modelos de decisión, publicado por la organización OmniJev en GitHub y con sitio web en [flide.org](https://flide.org). Esta reseña refleja su sitio web, su documentación, el README, la versión 0.2.6 (23 de diciembre de 2026) y su ficha de PyPI, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Flide.',
    metaDescription: 'Reseña de Flide: el inicio rápido enlaza su servidor a todas las interfaces y no documenta autenticación. Límites por plataforma y alternativas.',
    twitterDescription: 'Reseña de Flide: el inicio rápido enlaza su servidor a todas las interfaces y no documenta autenticación. Límites por plataforma y alternativas.',
    audience: 'Desarrolladores con una GPU compatible o un Mac con Apple Silicon que quieren saber qué necesita Flide, cómo se instala, qué expone su servidor por defecto y qué cifras de velocidad dejan sin confirmar las fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Flide',
    targetKeywords: [
      'reseña flide',
      'flide motor de inferencia',
      'flide vs vllm',
      'flide api systemone',
      'inferencia modelos de decisión',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide (versión 0.2.6, publicada el 23 de diciembre de 2026) es un motor de inferencia gratuito con licencia Apache-2.0 que sirve modelos de decisión y modelos de chat Qwen3.5 o Gemma 4 en tu propia GPU o Mac con Apple Silicon.** **Según su inicio rápido, el servidor escucha en todas las interfaces en el puerto 8000, así que añade `--host 127.0.0.1` si no quieres que otros equipos lo alcancen.**',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro arrancar Flide en una red compartida?',
        answer: 'PromptQuorum no lo ha probado. El valor por defecto del inicio rápido permite que otros equipos de la red alcancen el servidor y no se documenta autenticación, así que fija el host tú mismo antes del primer arranque.',
        bullets: [
          'Funciona con GPU NVIDIA en Linux o WSL2, AMD Instinct o Ascend en Linux y Mac con Apple Silicon.',
          'Se instala con `uv pip install flide` o con una imagen de Docker; requiere Python 3.10 o superior.',
          'Gratuito con licencia Apache-2.0.',
          'Cifras de velocidad como «hasta 9,5 veces más rápido que vLLM y SGLang» son del propio proyecto.',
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
        label: 'Antes de instalar Flide',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Flide?',
        anchor: 'what-is-flide',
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
            text: 'Flide es un motor Apache-2.0 que sirve modelos de decisión, los cuales responden preguntas tipificadas sobre un texto con una probabilidad por opción, mediante una API local /v1/systemone.',
          },
          {
            type: 'plain-terms',
            text: 'Arrancas un servidor con un comando, le envías un texto y una lista de preguntas y, según el proyecto, lee el texto una sola vez antes de responder cada pregunta.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.2.6 salió el 23 de diciembre de 2026 y el repositorio se creó el 24 de octubre de 2026, así que está activo pero tiene dos meses; no se aplica aviso de proyecto inactivo.',
          'Hardware: no se da una cifra general de VRAM; los kernels vienen precompilados para varias arquitecturas NVIDIA y la AMD MI210, y los demás se compilan en el primer arranque.',
          'Plataformas: NVIDIA en Linux o WSL2, AMD Instinct o Ascend en Linux y Mac con Apple Silicon con menos modelos compatibles.',
          'Coste: gratuito con licencia Apache-2.0; los modelos que sirve los publican terceros en Hugging Face.',
          'Base: sitio web, documentación, README, página de la versión y ficha de PyPI, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Flide. Las afirmaciones de velocidad y calidad son del propio proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Flide',
        content: '**Flide es un servidor para desarrolladores, no una app de escritorio; revisa el ajuste de red antes del primer arranque.**',
        items: [
          'Lo que no muestra la instalación rápida: según el [inicio rápido](https://docs.flide.org/), el servidor escucha en todas las interfaces en el puerto 8000 y `--host 127.0.0.1` lo mantiene local; las páginas leídas no mencionan autenticación.',
          'Límites conocidos: la [página de instalación](https://docs.flide.org/install/) indica lo que un Mac aún no puede ejecutar (imágenes, vídeo, Gemma 4, Qwen2.5, Qwen3 y la caché de sesión), y la AMD MI210 no tiene float8, por lo que `--quantize fp8` se detiene al arrancar allí.',
          'Cuidado: un informe de usuario ([issue 88](https://github.com/OmniJev/Flide/issues/88)) dice que Flide 0.2.4 falló al arrancar en una Tesla T4; había pull requests abiertos para la misma tarjeta el 25 de diciembre de 2026 y PromptQuorum no comprobó si lo corrigen.',
          'Alternativas: [vLLM](/es/power-local-llm/vllm-explained), [SGLang](/es/power-local-llm/sglang-explained) o [TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained).',
          'Lo que añade esta página: los límites por plataforma, el valor de red por defecto y el fallo de arranque abierto en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Flide.',
      },
      overview: {
        id: 'what-is-flide',
        title: '¿Qué es Flide?',
        content: [
          '**Flide es un motor de inferencia que sirve modelos de decisión, que leen un texto y responden preguntas tipificadas sobre él con una probabilidad para cada opción.** Según su documentación, una petición a `/v1/systemone` contiene el texto (el estado) y sus preguntas: una pregunta de tipo choice elige uno de sus criterios y una de tipo noul da la probabilidad de que una afirmación sea cierta. Según la misma página, cualquier modelo de chat sobre Qwen3.5 o Gemma 4 se sirve tal cual.',
          'El sitio web cita al Flide Team y el código está en [OmniJev/Flide](https://github.com/OmniJev/Flide); el README cita un artículo en arXiv ([2610.42148](https://arxiv.org/abs/2610.42148)). Las páginas de documentación leídas no definen el término «Jev-style». Según la documentación, Flide lee el estado una vez y lo bifurca para cada pregunta, y el proyecto afirma una velocidad de hasta 9,5 veces la de vLLM y SGLang; PromptQuorum no lo ha reproducido.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Flide se instala desde PyPI con un comando o con una imagen de Docker; no hay instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Paquete de Python',
            'Cómo obtenerlo': '`uv pip install flide`, versión 0.2.6 en [PyPI](https://pypi.org/project/flide/)',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`docker pull omnijev/flide` ([Docker Hub](https://hub.docker.com/r/omnijev/flide)); otras etiquetas para controladores NVIDIA antiguos, AMD y Ascend',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratuito, Apache-2.0',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[flide.org](https://flide.org)',
          },
          {
            'Opción': 'Documentación',
            'Cómo obtenerlo': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró ningún enlace a una política de privacidad en el sitio web',
          },
        ],
        note: 'La versión de GitHub lista un archivo, un wheel de Python, fechado el 23 de diciembre de 2026; PyPI muestra la subida el 24 de diciembre de 2026. PromptQuorum no lo instaló.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Flide necesita una GPU NVIDIA en Linux o WSL2, una GPU AMD Instinct o una NPU Huawei Ascend en Linux, o un Mac con Apple Silicon, además de Python 3.10 o superior.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'GPU o chip',
            'Lo que dicen las fuentes': 'NVIDIA (Linux, WSL2); AMD Instinct o Ascend (Linux); Apple Silicon M1 o posterior con macOS 14 o posterior, mediante MLX',
          },
          {
            Elemento: 'Software',
            'Lo que dicen las fuentes': 'Python 3.10 o superior; PyTorch 2.14 o 2.15, instalado con Flide',
          },
          {
            Elemento: 'Controladores CUDA 12',
            'Lo que dicen las fuentes': 'Instala antes la versión de PyTorch para CUDA 12.6; PyTorch 2.15 solo existe para CUDA 13.2',
          },
          {
            Elemento: 'Kernels precompilados',
            'Lo que dicen las fuentes': 'sm86, sm89, sm90, sm120, sm121 y AMD MI210; otras GPU compilan en el primer arranque',
          },
          {
            Elemento: 'VRAM',
            'Lo que dicen las fuentes': 'Sin cifra general; en un Mac, Flide comprueba antes de cargar que los pesos caben',
          },
          {
            Elemento: 'Límites en Mac',
            'Lo que dicen las fuentes': 'Sin imágenes, vídeo, Gemma 4, Qwen2.5, Qwen3, mezclas de expertos de Qwen3.5 ni caché de sesión',
          },
        ],
        note: 'Según la página de instalación, la vía de Mac se probó en un MacBook Air con M3 y 16 GB y la de AMD en una MI210; las tablas de velocidad del README usan una H200.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y uso de red',
        content: [
          '**Las páginas de documentación leídas no mencionan telemetría, tratamiento de datos ni de dónde se descargan los pesos de los modelos.** El ejemplo del inicio rápido usa un nombre de modelo al estilo de Hugging Face (`Qwen/Qwen3.5-4B`) y el README enlaza páginas de modelos en Hugging Face, pero las páginas no dicen cuándo ni qué se descarga.',
          'No se documenta ninguna clave de API ni inicio de sesión. Que otros alcancen el servidor depende, por tanto, de tu red y tu cortafuegos, salvo que fijes el host en `127.0.0.1`, como se describe en «Antes de instalar Flide».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son lagunas de la documentación que leyó PromptQuorum, no hallazgos sobre el código. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Cifras de velocidad.** Las cifras (hasta 9,5 veces vLLM y SGLang; 10 000 correos en 28 segundos en una H200) son del proyecto; PromptQuorum no ejecutó ningún benchmark.',
          '**Calidad.** El README dice que cada respuesta es la que el modelo daría a esa pregunta por sí sola; aquí no se probó.',
          '**Telemetría y descargas.** No se encontró ninguna declaración, lo que significa desconocido, no inexistente.',
          '**Autenticación.** No hay ninguna documentada en las páginas leídas; no se comprobó en el código si existe alguna opción.',
          '**Fabricante.** El sitio web cita al Flide Team; no se encontró empresa, dirección ni política de privacidad, por lo que no se indica sede.',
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
            App: '[vLLM](/es/power-local-llm/vllm-explained)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Serving de alto rendimiento para despliegues GPU multiusuario; referencia de velocidad en el README de Flide',
          },
          {
            App: '[SGLang](/es/power-local-llm/sglang-explained)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Serving estructurado para pipelines de agentes; también referencia de velocidad en el README de Flide',
          },
          {
            App: '[TensorRT-LLM](/es/power-local-llm/tensorrt-llm-explained)',
            Plataformas: 'Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Inferencia optimizada por NVIDIA para equipos con GPU NVIDIA',
          },
        ],
        note: 'Flide apunta a modelos de decisión y también lista Apple Silicon y AMD; confirma las plataformas, la licencia y el precio actuales en la página de cada proyecto. Ninguno se probó frente a Flide.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Flide con modelos de chat normales?',
            a: 'Según la documentación, cualquier modelo de chat sobre Qwen3.5 o Gemma 4 se sirve tal cual, y el README también lista modelos de chat de Qwen2.5 y Qwen3. Las páginas leídas solo nombran el endpoint /v1/systemone; no se encontró si existe un endpoint compatible con OpenAI.',
          },
          {
            q: '¿Quién está detrás de Flide?',
            a: 'El sitio web cita al Flide Team y la organización de GitHub es OmniJev. El README cita un artículo de Bobo Li, Jiajia Song, Hao Fei, Wynne Hsu y Mong Li Lee.',
          },
          {
            q: '¿Cómo consigo ayuda o informo de un error?',
            a: 'El README remite a la comunidad de Reddit [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/), a GitHub Issues para errores y a pull requests para nuevos modelos, kernels y correcciones.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Flide es un motor joven, gratuito y de licencia abierta para una carga de trabajo concreta, responder muchas preguntas tipificadas sobre un texto, con una página de instalación clara y límites de Mac y AMD expuestos sin rodeos. En contra, por defecto escucha en todas las interfaces de red y no se documenta autenticación, el repositorio es de octubre de 2026, se informó de un fallo de arranque en una Tesla T4 con la versión 0.2.4 y ninguna cifra de velocidad se probó aquí. Encaja con desarrolladores con una GPU compatible que lo ejecuten con `--host 127.0.0.1` o tras un cortafuegos; quien busque un servidor de chat general debería comparar antes con vLLM o SGLang.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Flide](https://flide.org) — resumen del producto, nota de hardware y pie de página, consultado el 25 de diciembre de 2026.',
          '[Documentación de Flide](https://docs.flide.org/) y [página de instalación](https://docs.flide.org/install/) — inicio rápido, plataformas y límites, consultadas el 25 de diciembre de 2026.',
          '[Flide en GitHub](https://github.com/OmniJev/Flide) — README, licencia Apache-2.0, versión 0.2.6 e incidencias abiertas, consultado el 25 de diciembre de 2026.',
          '[Flide en PyPI](https://pypi.org/project/flide/) — versión 0.2.6 y fecha de subida, consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[vLLM Explained](/es/power-local-llm/vllm-explained) — el motor muy extendido con el que se mide el README de Flide.',
          '[SGLang Explained](/es/power-local-llm/sglang-explained) — serving estructurado para pipelines de agentes.',
          '[TensorRT-LLM Explained](/es/power-local-llm/tensorrt-llm-explained) — el motor de NVIDIA para GPU NVIDIA.',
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
    title: 'Flide : son serveur écoute sur toutes les interfaces par défaut',
    seoTitle: 'Flide : son serveur écoute sur toutes les interfaces',
    intro: 'Flide est un moteur d’inférence gratuit sous licence Apache-2.0 pour les modèles de décision, publié par l’organisation GitHub OmniJev, avec un site web sur [flide.org](https://flide.org). Ce test reflète son site, sa documentation, son README, la version 0.2.6 (23 décembre 2026) et sa fiche PyPI, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Flide.',
    metaDescription: 'Test de Flide : le démarrage rapide lie le serveur à toutes les interfaces, sans authentification documentée. Limites par plateforme, alternatives.',
    twitterDescription: 'Test de Flide : le démarrage rapide lie le serveur à toutes les interfaces, sans authentification documentée. Limites par plateforme, alternatives.',
    audience: 'Les développeurs disposant d’un GPU compatible ou d’un Mac Apple Silicon qui veulent savoir ce que Flide exige, comment il s’installe, ce que son serveur expose par défaut et quels chiffres de vitesse les sources laissent non confirmés.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Flide',
    targetKeywords: [
      'test flide',
      'flide moteur d’inférence',
      'flide vs vllm',
      'flide api systemone',
      'inférence modèles de décision',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide (version 0.2.6, publiée le 23 décembre 2026) est un moteur d’inférence gratuit sous licence Apache-2.0 qui sert des modèles de décision et des modèles de chat Qwen3.5 ou Gemma 4 sur votre propre GPU ou Mac Apple Silicon.** **Selon son démarrage rapide, le serveur écoute sur toutes les interfaces au port 8000 ; ajoutez `--host 127.0.0.1` si d’autres machines ne doivent pas l’atteindre.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on lancer Flide sans risque sur un réseau partagé ?',
        answer: 'PromptQuorum ne l’a pas testé. La valeur par défaut du démarrage rapide permet à d’autres machines du réseau d’atteindre le serveur et aucune authentification n’est documentée : fixez l’hôte vous-même avant le premier lancement.',
        bullets: [
          'Fonctionne sur GPU NVIDIA sous Linux ou WSL2, sur AMD Instinct ou Ascend sous Linux et sur Mac Apple Silicon.',
          'S’installe avec `uv pip install flide` ou une image Docker ; Python 3.10 ou plus récent requis.',
          'Gratuit sous licence Apache-2.0.',
          'Les chiffres de vitesse comme « jusqu’à 9,5 fois plus rapide que vLLM et SGLang » viennent du projet lui-même.',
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
        label: 'Avant d’installer Flide',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Flide ?',
        anchor: 'what-is-flide',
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
            text: 'Flide est un moteur Apache-2.0 qui sert des modèles de décision, lesquels répondent à des questions typées sur un texte avec une probabilité par option, via une API locale /v1/systemone.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lancez un serveur avec une commande, lui envoyez un texte et une liste de questions et, selon le projet, il lit le texte une seule fois avant de répondre à chaque question.',
          },
        ],
        items: [
          'Maintenance : la version 0.2.6 est sortie le 23 décembre 2026 et le dépôt a été créé le 24 octobre 2026 ; il est donc actif mais n’a que deux mois, aucun avertissement de projet inactif ne s’applique.',
          'Matériel : aucun chiffre général de VRAM ; les noyaux sont précompilés pour plusieurs architectures NVIDIA et l’AMD MI210, les autres se compilent au premier démarrage.',
          'Plateformes : NVIDIA sous Linux ou WSL2, AMD Instinct ou Ascend sous Linux et Mac Apple Silicon avec moins de modèles pris en charge.',
          'Coût : gratuit sous licence Apache-2.0 ; les modèles servis sont publiés par d’autres sur Hugging Face.',
          'Base : site web, documentation, README, page de version et fiche PyPI, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Flide. Les affirmations de vitesse et de qualité ci-dessous viennent du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Flide',
        content: '**Flide est un serveur pour développeurs, pas une application de bureau ; vérifiez le réglage réseau avant le premier lancement.**',
        items: [
          'Ce que l’installation rapide ne montre pas : selon le [démarrage rapide](https://docs.flide.org/), le serveur écoute sur toutes les interfaces au port 8000 et `--host 127.0.0.1` le garde local ; les pages lues ne mentionnent aucune authentification.',
          'Limites connues : la [page d’installation](https://docs.flide.org/install/) indique ce qu’un Mac ne sait pas encore exécuter (images, vidéo, Gemma 4, Qwen2.5, Qwen3 et le cache de session), et l’AMD MI210 n’a pas de float8, si bien que `--quantize fp8` s’y arrête au démarrage.',
          'Prudence : un signalement d’utilisateur ([issue 88](https://github.com/OmniJev/Flide/issues/88)) indique que Flide 0.2.4 a échoué au démarrage sur une Tesla T4 ; des pull requests visant la même carte étaient ouvertes le 25 décembre 2026 et PromptQuorum n’a pas vérifié si elles corrigent le problème.',
          'Alternatives : [vLLM](/fr/power-local-llm/vllm-explained), [SGLang](/fr/power-local-llm/sglang-explained) ou [TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained).',
          'Ce que cette page apporte : les limites par plateforme, la valeur réseau par défaut et le signalement de démarrage ouvert au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Flide.',
      },
      overview: {
        id: 'what-is-flide',
        title: 'Qu’est-ce que Flide ?',
        content: [
          '**Flide est un moteur d’inférence qui sert des modèles de décision, lesquels lisent un texte et répondent à des questions typées à son sujet avec une probabilité pour chaque option.** Selon sa documentation, une requête vers `/v1/systemone` contient le texte (l’état) et ses questions : une question de type choice choisit l’un de ses critères et une question de type noul donne la probabilité qu’une affirmation soit vraie. Selon la même page, tout modèle de chat sur Qwen3.5 ou Gemma 4 se sert tel quel.',
          'Le site cite la Flide Team et le code se trouve sur [OmniJev/Flide](https://github.com/OmniJev/Flide) ; le README cite un article sur arXiv ([2610.42148](https://arxiv.org/abs/2610.42148)). Les pages de documentation lues ne définissent pas le terme « Jev-style ». Selon la documentation, Flide lit l’état une fois et le duplique pour chaque question, et le projet revendique jusqu’à 9,5 fois la vitesse de vLLM et SGLang ; PromptQuorum ne l’a pas reproduit.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Flide s’installe depuis PyPI avec une commande ou via une image Docker ; il n’existe pas d’installateur de bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Paquet Python',
            'Comment l’obtenir': '`uv pip install flide`, version 0.2.6 sur [PyPI](https://pypi.org/project/flide/)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '`docker pull omnijev/flide` ([Docker Hub](https://hub.docker.com/r/omnijev/flide)) ; d’autres étiquettes pour d’anciens pilotes NVIDIA, AMD et Ascend',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, Apache-2.0',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[flide.org](https://flide.org)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucun lien vers une politique de confidentialité trouvé sur le site',
          },
        ],
        note: 'La version GitHub liste un seul fichier, un wheel Python, daté du 23 décembre 2026 ; PyPI indique l’envoi le 24 décembre 2026. PromptQuorum ne l’a pas installé.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Flide exige un GPU NVIDIA sous Linux ou WSL2, un GPU AMD Instinct ou un NPU Huawei Ascend sous Linux, ou un Mac Apple Silicon, ainsi que Python 3.10 ou plus récent.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'GPU ou puce',
            'Ce que disent les sources': 'NVIDIA (Linux, WSL2) ; AMD Instinct ou Ascend (Linux) ; Apple Silicon M1 ou plus récent avec macOS 14 ou plus récent, via MLX',
          },
          {
            'Élément': 'Logiciel',
            'Ce que disent les sources': 'Python 3.10 ou plus récent ; PyTorch 2.14 ou 2.15, installé avec Flide',
          },
          {
            'Élément': 'Pilotes CUDA 12',
            'Ce que disent les sources': 'Installer d’abord la version de PyTorch pour CUDA 12.6 ; PyTorch 2.15 n’existe que pour CUDA 13.2',
          },
          {
            'Élément': 'Noyaux précompilés',
            'Ce que disent les sources': 'sm86, sm89, sm90, sm120, sm121 et AMD MI210 ; les autres GPU compilent au premier démarrage',
          },
          {
            'Élément': 'VRAM',
            'Ce que disent les sources': 'Aucun chiffre général ; sur un Mac, Flide vérifie avant le chargement que les poids tiennent',
          },
          {
            'Élément': 'Limites sur Mac',
            'Ce que disent les sources': 'Ni images, ni vidéo, ni Gemma 4, Qwen2.5, Qwen3, mélanges d’experts Qwen3.5 ou cache de session',
          },
        ],
        note: 'Selon la page d’installation, la voie Mac a été testée sur un MacBook Air M3 de 16 Go et la voie AMD sur une MI210 ; les tableaux de vitesse du README utilisent une H200.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et usage du réseau',
        content: [
          '**Les pages de documentation lues ne mentionnent ni télémétrie, ni traitement des données, ni l’origine du téléchargement des poids des modèles.** L’exemple du démarrage rapide utilise un nom de modèle de style Hugging Face (`Qwen/Qwen3.5-4B`) et le README renvoie vers des pages de modèles sur Hugging Face, mais les pages ne disent ni quand ni quoi est téléchargé.',
          'Aucune clé d’API ni connexion n’est documentée. La possibilité pour d’autres d’atteindre le serveur dépend donc de votre réseau et de votre pare-feu, sauf si vous fixez l’hôte sur `127.0.0.1`, comme décrit dans « Avant d’installer Flide ».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des lacunes de la documentation lue par PromptQuorum, pas des constats sur le code. PromptQuorum n’a inspecté ni le trafic réseau ni le code source.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Chiffres de vitesse.** Les chiffres (jusqu’à 9,5 fois vLLM et SGLang ; 10 000 e-mails en 28 secondes sur une H200) viennent du projet ; PromptQuorum n’a exécuté aucun benchmark.',
          '**Qualité.** Le README dit que chaque réponse est celle que le modèle donnerait à la question seule ; cela n’a pas été testé ici.',
          '**Télémétrie et téléchargements.** Aucune déclaration trouvée, ce qui signifie inconnu et non absent.',
          '**Authentification.** Aucune n’est documentée sur les pages lues ; l’existence d’une option n’a pas été vérifiée dans le code.',
          '**Éditeur.** Le site cite la Flide Team ; aucune société, adresse ni politique de confidentialité n’a été trouvée, aucun siège n’est donc indiqué.',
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
            Application: '[vLLM](/fr/power-local-llm/vllm-explained)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Serving à haut débit pour déploiements GPU multi-utilisateurs ; référence de vitesse dans le README de Flide',
          },
          {
            Application: '[SGLang](/fr/power-local-llm/sglang-explained)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Serving structuré pour pipelines d’agents ; aussi référence de vitesse dans le README de Flide',
          },
          {
            Application: '[TensorRT-LLM](/fr/power-local-llm/tensorrt-llm-explained)',
            Plateformes: 'Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Inférence optimisée par NVIDIA pour machines à GPU NVIDIA',
          },
        ],
        note: 'Flide vise les modèles de décision et liste aussi Apple Silicon et AMD ; vérifiez les plateformes, la licence et le prix actuels sur la page de chaque projet. Aucun n’a été testé face à Flide.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Flide fonctionne-t-il avec des modèles de chat ordinaires ?',
            a: 'Selon la documentation, tout modèle de chat sur Qwen3.5 ou Gemma 4 se sert tel quel, et le README liste aussi des modèles de chat Qwen2.5 et Qwen3. Les pages lues ne nomment que le point d’accès /v1/systemone ; l’existence d’un point d’accès compatible OpenAI n’a pas été trouvée.',
          },
          {
            q: 'Qui est derrière Flide ?',
            a: 'Le site cite la Flide Team et l’organisation GitHub s’appelle OmniJev. Le README cite un article de Bobo Li, Jiajia Song, Hao Fei, Wynne Hsu et Mong Li Lee.',
          },
          {
            q: 'Comment obtenir de l’aide ou signaler un bug ?',
            a: 'Le README renvoie vers la communauté Reddit [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/), vers GitHub Issues pour les bugs et vers les pull requests pour de nouveaux modèles, noyaux et correctifs.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Flide est un moteur jeune, gratuit et sous licence ouverte pour une charge de travail précise, répondre à de nombreuses questions typées sur un même texte, avec une page d’installation claire et des limites Mac et AMD énoncées sans détour. En face, il écoute par défaut sur toutes les interfaces réseau et aucune authentification n’est documentée, le dépôt date d’octobre 2026, un échec de démarrage sur Tesla T4 a été signalé pour la version 0.2.4 et aucun chiffre de vitesse n’a été testé ici. Il convient aux développeurs disposant d’un GPU compatible qui l’exécutent avec `--host 127.0.0.1` ou derrière un pare-feu ; qui veut un serveur de chat généraliste devrait d’abord comparer avec vLLM ou SGLang.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Flide](https://flide.org) — résumé du produit, note matérielle et pied de page, consultés le 25 décembre 2026.',
          '[Documentation de Flide](https://docs.flide.org/) et [page d’installation](https://docs.flide.org/install/) — démarrage rapide, plateformes et limites, consultées le 25 décembre 2026.',
          '[Flide sur GitHub](https://github.com/OmniJev/Flide) — README, licence Apache-2.0, version 0.2.6 et tickets ouverts, consultés le 25 décembre 2026.',
          '[Flide sur PyPI](https://pypi.org/project/flide/) — version 0.2.6 et date d’envoi, consultés le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[vLLM Explained](/fr/power-local-llm/vllm-explained) — le moteur très répandu auquel le README de Flide se mesure.',
          '[SGLang Explained](/fr/power-local-llm/sglang-explained) — serving structuré pour pipelines d’agents.',
          '[TensorRT-LLM Explained](/fr/power-local-llm/tensorrt-llm-explained) — le moteur de NVIDIA pour GPU NVIDIA.',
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
    title: 'Flide：サーバーが既定で全インターフェースで待ち受け',
    seoTitle: 'Flide：サーバーが既定で全インターフェースで待ち受け',
    intro: 'Flideは、GitHub組織OmniJevが公開する、決定モデル向けの無料のApache-2.0推論エンジンで、ウェブサイトは[flide.org](https://flide.org)です。このレビューは、2026年12月25日に確認したウェブサイト、ドキュメント、README、バージョン0.2.6（2026年12月23日）、PyPIの掲載情報に基づいており、PromptQuorumはFlideをインストールも検証もしていません。',
    metaDescription: 'Flideレビュー：クイックスタートではサーバーが全インターフェースで待ち受け、認証の記載はありません。対応環境の制限、導入要件、代替を整理。',
    twitterDescription: 'Flideレビュー：クイックスタートではサーバーが全インターフェースで待ち受け、認証の記載はありません。対応環境の制限と代替を紹介。',
    audience: '対応GPUまたはApple Silicon Macを持つ開発者で、Flideに何が必要か、どう導入するか、サーバーが既定で何を公開するか、どの速度の主張が情報源で確認できないかを知りたい人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flideレビュー',
    targetKeywords: [
      'flide レビュー',
      'flide 推論エンジン',
      'flide vs vllm',
      'flide systemone api',
      '決定モデル 推論',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide（バージョン0.2.6、2026年12月23日公開）は、決定モデルとQwen3.5またはGemma 4のチャットモデルを、お使いのGPUやApple Silicon Mac上で提供する、無料のApache-2.0推論エンジンです。** **クイックスタートによれば、サーバーはポート8000で全インターフェースを待ち受けるため、他のマシンから届かせたくない場合は`--host 127.0.0.1`を付けてください。**',
    quickAnswerTop: {
      ja: {
        question: '共有ネットワークでFlideを起動しても安全ですか？',
        answer: 'PromptQuorumは検証していません。クイックスタートの既定ではネットワーク上の他のマシンがサーバーに届き、認証の記載もないため、最初の起動前にホストを自分で指定してください。',
        bullets: [
          'LinuxまたはWSL2のNVIDIA GPU、LinuxのAMD InstinctまたはAscend、Apple Silicon Macで動作します。',
          '`uv pip install flide`またはDockerイメージで導入し、Python 3.10以降が必要です。',
          'Apache-2.0で無料です。',
          '「vLLMやSGLangの最大9.5倍高速」といった速度の数値はプロジェクト自身のものです。',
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
        label: 'Flideをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Flideとは',
        anchor: 'what-is-flide',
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
            text: 'Flideは、テキストに関する型付きの質問へ選択肢ごとの確率で答える決定モデルを、ローカルの/v1/systemone APIで提供するApache-2.0のエンジンです。',
          },
          {
            type: 'plain-terms',
            text: 'コマンド1つでサーバーを起動し、テキストと質問のリストを送ると、プロジェクトによれば、各質問に答える前にテキストを一度だけ読みます。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.2.6は2026年12月23日に公開され、リポジトリは2026年10月24日に作成されました。活発ですが公開から2か月で、更新停止の警告は該当しません。',
          'ハードウェア：一般的なVRAMの数値はなく、カーネルは複数のNVIDIAアーキテクチャとAMD MI210向けに事前コンパイルされ、他は初回起動時にコンパイルされます。',
          '対応環境：LinuxまたはWSL2のNVIDIA、LinuxのAMD InstinctまたはAscend、対応モデルが少ないApple Silicon Macです。',
          '費用：Apache-2.0で無料です。提供されるモデルはHugging Face上で他の主体が公開しています。',
          '根拠：ウェブサイト、ドキュメント、README、リリースページ、PyPIの掲載を2026年12月25日に確認しました。動作検証は行っていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはFlideをインストール・実行・計測しておらず、以下の速度と品質に関する記述はプロジェクトの主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Flideをインストールする前に',
        content: '**Flideはデスクトップアプリではなく開発者向けサーバーです。最初の起動前にネットワーク設定を確認してください。**',
        items: [
          '簡単なインストールでは見えない点：[クイックスタート](https://docs.flide.org/)によれば、サーバーはポート8000で全インターフェースを待ち受け、`--host 127.0.0.1`でローカルに限定できます。確認したページに認証の記載はありません。',
          '既知の制限：[インストールページ](https://docs.flide.org/install/)には、Macでまだ動かせないもの（画像、動画、Gemma 4、Qwen2.5、Qwen3、セッションキャッシュ）が挙げられ、AMD MI210にはfloat8がないため`--quantize fp8`は起動時に停止します。',
          '注意：ユーザー報告（[issue 88](https://github.com/OmniJev/Flide/issues/88)）によれば、Flide 0.2.4はTesla T4で起動に失敗しました。2026年12月25日時点で同じカードを対象とするプルリクエストが開いており、解決するかはPromptQuorumは確認していません。',
          '代替：[vLLM](/ja/power-local-llm/vllm-explained)、[SGLang](/ja/power-local-llm/sglang-explained)、[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained)。',
          'このページが加えるもの：対応環境の制限、ネットワークの既定、未解決の起動報告を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはFlideをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-flide',
        title: 'Flideとは',
        content: [
          '**Flideは決定モデルを提供する推論エンジンで、決定モデルはテキストを読み、それに関する型付きの質問へ各選択肢の確率で答えます。** ドキュメントによれば、`/v1/systemone`へのリクエストにはテキスト（状態）と質問が含まれ、choice質問は基準の1つを選び、noul質問は主張が成り立つ確率を返します。同じページによれば、Qwen3.5またはGemma 4上のチャットモデルはそのまま提供できます。',
          'ウェブサイトはFlide Teamを掲げ、コードは[OmniJev/Flide](https://github.com/OmniJev/Flide)にあり、READMEはarXiv論文（[2610.42148](https://arxiv.org/abs/2610.42148)）を引用しています。確認したドキュメントのページは「Jev-style」という用語を定義していません。ドキュメントによれば、Flideは状態を一度読み、質問ごとに分岐させます。プロジェクトはvLLMとSGLangの最大9.5倍の速度を主張しており、PromptQuorumは再現していません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**FlideはPyPIからコマンド1つで、またはDockerイメージで導入します。デスクトップ用インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Pythonパッケージ',
            '入手方法': '`uv pip install flide`、[PyPI](https://pypi.org/project/flide/)のバージョン0.2.6',
          },
          {
            '項目': 'Docker',
            '入手方法': '`docker pull omnijev/flide`（[Docker Hub](https://hub.docker.com/r/omnijev/flide)）。古いNVIDIAドライバー、AMD、Ascend用の別タグあり',
          },
          {
            '項目': '価格',
            '入手方法': '無料、Apache-2.0',
          },
          {
            '項目': 'ウェブサイト',
            '入手方法': '[flide.org](https://flide.org)',
          },
          {
            '項目': 'ドキュメント',
            '入手方法': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': 'ウェブサイトにプライバシーポリシーへのリンクは見つかりませんでした',
          },
        ],
        note: 'GitHubのリリースにはPythonのwheel1点のみが2026年12月23日付で掲載され、PyPIのアップロードは2026年12月24日です。PromptQuorumはインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要環境',
        content: [
          '**FlideにはLinuxまたはWSL2のNVIDIA GPU、LinuxのAMD Instinct GPUまたはHuawei Ascend NPU、もしくはApple Silicon Macと、Python 3.10以降が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'GPUまたはチップ',
            '情報源の記載': 'NVIDIA（Linux、WSL2）、AMD InstinctまたはAscend（Linux）、macOS 14以降のApple Silicon M1以降（MLX経由）',
          },
          {
            '項目': 'ソフトウェア',
            '情報源の記載': 'Python 3.10以降。PyTorch 2.14または2.15はFlideと一緒に導入',
          },
          {
            '項目': 'CUDA 12ドライバー',
            '情報源の記載': '先にCUDA 12.6用のPyTorchを導入。PyTorch 2.15はCUDA 13.2のみ対応',
          },
          {
            '項目': '事前コンパイル済みカーネル',
            '情報源の記載': 'sm86、sm89、sm90、sm120、sm121とAMD MI210。他のGPUは初回起動時にコンパイル',
          },
          {
            '項目': 'VRAM',
            '情報源の記載': '一般的な数値の記載なし。Macでは読み込み前に重みが収まるか確認',
          },
          {
            '項目': 'Macの制限',
            '情報源の記載': '画像、動画、Gemma 4、Qwen2.5、Qwen3、Qwen3.5のMoE、セッションキャッシュは非対応',
          },
        ],
        note: 'インストールページによれば、Macの経路はM3搭載16GBのMacBook Airで、AMDの経路は1枚のMI210で試されています。READMEの速度表はH200を使用しています。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとネットワーク利用',
        content: [
          '**確認したドキュメントのページには、テレメトリ、データの扱い、モデルの重みの取得元に関する記載がありません。** クイックスタートの例はHugging Face形式のモデル名（`Qwen/Qwen3.5-4B`）を使い、READMEもHugging Faceのモデルページへリンクしていますが、いつ何がダウンロードされるかは書かれていません。',
          'APIキーやログインの記載はありません。そのため、「Flideをインストールする前に」で説明したとおりホストを`127.0.0.1`に指定しない限り、他者がサーバーに届くかどうかはネットワークとファイアウォール次第です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは、PromptQuorumが読んだドキュメント上の欠落であり、コードに関する調査結果ではありません。PromptQuorumは通信もソースも調べていません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**速度の主張。** vLLMとSGLangの最大9.5倍、H200 1枚で1万通のメールを28秒、といった数値はプロジェクトのもので、PromptQuorumはベンチマークを実行していません。',
          '**品質。** READMEは各回答がその質問単独でモデルが出す答えと同じだと述べますが、ここでは検証していません。',
          '**テレメトリとダウンロード。** 記載は見つからず、「ない」ではなく「不明」です。',
          '**認証。** 確認したページには記載がなく、オプションの有無はコードで確認していません。',
          '**提供元。** ウェブサイトはFlide Teamを挙げるのみで、会社、住所、プライバシーポリシーが見つからないため、本社所在地は記載しません。',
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
            'アプリ': '[vLLM](/ja/power-local-llm/vllm-explained)',
            '対応': 'Linux',
            '価格／ライセンス': '無料／Apache 2.0',
            '主な違い': '複数ユーザーのGPU運用向け高スループット提供。FlideのREADMEの速度比較の基準',
          },
          {
            'アプリ': '[SGLang](/ja/power-local-llm/sglang-explained)',
            '対応': 'Linux',
            '価格／ライセンス': '無料／Apache 2.0',
            '主な違い': 'エージェントパイプライン向けの構造化提供。FlideのREADMEの速度比較の基準でもある',
          },
          {
            'アプリ': '[TensorRT-LLM](/ja/power-local-llm/tensorrt-llm-explained)',
            '対応': 'Windows、Linux',
            '価格／ライセンス': '無料／Apache 2.0',
            '主な違い': 'NVIDIA GPU環境向けにNVIDIAが最適化した推論',
          },
        ],
        note: 'Flideは決定モデルを対象とし、Apple SiliconとAMDにも対応します。選ぶ前に各プロジェクトの公式ページで最新の対応環境・ライセンス・価格を確認してください。いずれもFlideとの比較検証は行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Flideは通常のチャットモデルでも使えますか？',
            a: 'ドキュメントによれば、Qwen3.5またはGemma 4上のチャットモデルはそのまま提供でき、READMEにはQwen2.5とQwen3のチャットモデルも載っています。確認したページが挙げるエンドポイントは/v1/systemoneのみで、OpenAI互換エンドポイントの有無は見つかりませんでした。',
          },
          {
            q: 'Flideを作っているのは誰ですか？',
            a: 'ウェブサイトはFlide Teamを挙げ、GitHub組織はOmniJevです。READMEはBobo Li、Jiajia Song、Hao Fei、Wynne Hsu、Mong Li Leeによる論文を引用しています。',
          },
          {
            q: 'サポートやバグ報告はどこでできますか？',
            a: 'READMEは、Redditコミュニティ[r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/)、バグ報告用のGitHub Issues、新しいモデル・カーネル・修正用のプルリクエストを案内しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Flideは、1つのテキストに対する多数の型付き質問への回答という狭い用途に向けた、新しい無料でオープンライセンスのエンジンで、インストールページは明快で、MacとAMDの制限も率直に書かれています。一方で、既定ではすべてのネットワークインターフェースで待ち受け、認証の記載もなく、リポジトリは2026年10月作成で、バージョン0.2.4ではTesla T4での起動失敗が報告され、速度の主張はここでは検証していません。対応GPUを持ち、`--host 127.0.0.1`やファイアウォールの内側で動かせる開発者向けです。汎用のチャットサーバーが目的なら、先にvLLMやSGLangと比べるのが適切です。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Flideのウェブサイト](https://flide.org) — 製品概要、ハードウェアの記載、フッター。2026年12月25日確認。',
          '[Flideのドキュメント](https://docs.flide.org/)と[インストールページ](https://docs.flide.org/install/) — クイックスタート、対応環境、制限。2026年12月25日確認。',
          '[GitHubのFlide](https://github.com/OmniJev/Flide) — README、Apache-2.0ライセンス、バージョン0.2.6のリリース、未解決のissue。2026年12月25日確認。',
          '[PyPIのFlide](https://pypi.org/project/flide/) — バージョン0.2.6とアップロード日。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[vLLM Explained](/ja/power-local-llm/vllm-explained) — FlideのREADMEが比較対象にしている広く使われるエンジン。',
          '[SGLang Explained](/ja/power-local-llm/sglang-explained) — エージェントパイプライン向けの構造化提供。',
          '[TensorRT-LLM Explained](/ja/power-local-llm/tensorrt-llm-explained) — NVIDIA GPU向けのNVIDIAのエンジン。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Flide: o servidor escuta em todas as interfaces por padrão',
    seoTitle: 'Flide: o servidor escuta em todas as interfaces por padrão',
    intro: 'O Flide é um motor de inferência gratuito, sob Apache-2.0, para modelos de decisão, publicado pela organização OmniJev no GitHub, com site em [flide.org](https://flide.org). Esta análise reflete o site, a documentação, o README, a versão 0.2.6 (23 de dezembro de 2026) e a página do PyPI, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Flide.',
    metaDescription: 'Análise do Flide: o início rápido liga o servidor a todas as interfaces e não documenta autenticação. Limites por plataforma, requisitos e alternativas.',
    twitterDescription: 'Análise do Flide: o início rápido liga o servidor a todas as interfaces e não documenta autenticação. Limites por plataforma, requisitos e alternativas.',
    audience: 'Desenvolvedores com uma GPU compatível ou um Mac com Apple Silicon que querem saber o que o Flide exige, como se instala, o que o servidor expõe por padrão e quais números de velocidade as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Flide',
    targetKeywords: [
      'análise flide',
      'flide motor de inferência',
      'flide vs vllm',
      'flide api systemone',
      'inferência modelos de decisão',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**O Flide (versão 0.2.6, lançada em 23 de dezembro de 2026) é um motor de inferência gratuito, sob Apache-2.0, que serve modelos de decisão e modelos de chat Qwen3.5 ou Gemma 4 na sua própria GPU ou Mac com Apple Silicon.** **Segundo o início rápido, o servidor escuta em todas as interfaces na porta 8000; acrescente `--host 127.0.0.1` se outras máquinas não devem alcançá-lo.**',
    quickAnswerTop: {
      pt: {
        question: 'É seguro iniciar o Flide em uma rede compartilhada?',
        answer: 'A PromptQuorum não o testou. O padrão do início rápido permite que outras máquinas da rede alcancem o servidor e nenhuma autenticação está documentada; por isso, defina o host você mesmo antes da primeira inicialização.',
        bullets: [
          'Roda em GPUs NVIDIA no Linux ou WSL2, em AMD Instinct ou Ascend no Linux e em Macs com Apple Silicon.',
          'Instala com `uv pip install flide` ou uma imagem Docker; exige Python 3.10 ou mais novo.',
          'Gratuito, sob Apache-2.0.',
          'Números de velocidade como «até 9,5 vezes mais rápido que vLLM e SGLang» são do próprio projeto.',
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
        label: 'Antes de instalar o Flide',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Flide?',
        anchor: 'what-is-flide',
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
            text: 'O Flide é um motor Apache-2.0 que serve modelos de decisão, os quais respondem a perguntas tipadas sobre um texto com uma probabilidade por opção, por uma API local /v1/systemone.',
          },
          {
            type: 'plain-terms',
            text: 'Você inicia um servidor com um comando, envia um texto e uma lista de perguntas e, segundo o projeto, ele lê o texto uma vez antes de responder a cada pergunta.',
          },
        ],
        items: [
          'Manutenção: a versão 0.2.6 saiu em 23 de dezembro de 2026 e o repositório foi criado em 24 de outubro de 2026; é ativo, mas tem dois meses, e nenhum aviso de projeto parado se aplica.',
          'Hardware: não há número geral de VRAM; os kernels vêm pré-compilados para várias arquiteturas NVIDIA e a AMD MI210, e os demais compilam na primeira inicialização.',
          'Plataformas: NVIDIA no Linux ou WSL2, AMD Instinct ou Ascend no Linux e Macs com Apple Silicon com menos modelos compatíveis.',
          'Custo: gratuito sob Apache-2.0; os modelos servidos são publicados por terceiros no Hugging Face.',
          'Base: site, documentação, README, página da versão e página do PyPI, lidos em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Flide. As afirmações de velocidade e qualidade abaixo são do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Flide',
        content: '**O Flide é um servidor para desenvolvedores, não um app de desktop; confira a configuração de rede antes da primeira inicialização.**',
        items: [
          'O que a instalação rápida não mostra: segundo o [início rápido](https://docs.flide.org/), o servidor escuta em todas as interfaces na porta 8000 e `--host 127.0.0.1` o mantém local; as páginas lidas não mencionam autenticação.',
          'Limites conhecidos: a [página de instalação](https://docs.flide.org/install/) lista o que um Mac ainda não executa (imagens, vídeo, Gemma 4, Qwen2.5, Qwen3 e o cache de sessão), e a AMD MI210 não tem float8, então `--quantize fp8` para na inicialização ali.',
          'Cuidado: um relato de usuário ([issue 88](https://github.com/OmniJev/Flide/issues/88)) diz que o Flide 0.2.4 falhou ao iniciar em uma Tesla T4; havia pull requests abertos para a mesma placa em 25 de dezembro de 2026, e a PromptQuorum não verificou se resolvem o problema.',
          'Alternativas: [vLLM](/pt/power-local-llm/vllm-explained), [SGLang](/pt/power-local-llm/sglang-explained) ou [TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained).',
          'O que esta página acrescenta: os limites por plataforma, o padrão de rede e o relato de falha de inicialização em um só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Flide.',
      },
      overview: {
        id: 'what-is-flide',
        title: 'O que é o Flide?',
        content: [
          '**O Flide é um motor de inferência que serve modelos de decisão, que leem um texto e respondem a perguntas tipadas sobre ele com uma probabilidade para cada opção.** Segundo a documentação, uma requisição para `/v1/systemone` contém o texto (o estado) e suas perguntas: uma pergunta do tipo choice escolhe um de seus critérios e uma do tipo noul dá a probabilidade de uma afirmação ser verdadeira. Segundo a mesma página, qualquer modelo de chat em Qwen3.5 ou Gemma 4 é servido como está.',
          'O site cita o Flide Team e o código está em [OmniJev/Flide](https://github.com/OmniJev/Flide); o README cita um artigo no arXiv ([2610.42148](https://arxiv.org/abs/2610.42148)). As páginas de documentação lidas não definem o termo «Jev-style». Segundo a documentação, o Flide lê o estado uma vez e o bifurca para cada pergunta, e o projeto afirma velocidade de até 9,5 vezes a do vLLM e do SGLang; a PromptQuorum não reproduziu isso.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Flide é instalado pelo PyPI com um comando ou por uma imagem Docker; não há instalador de desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Pacote Python',
            'Como obter': '`uv pip install flide`, versão 0.2.6 no [PyPI](https://pypi.org/project/flide/)',
          },
          {
            'Opção': 'Docker',
            'Como obter': '`docker pull omnijev/flide` ([Docker Hub](https://hub.docker.com/r/omnijev/flide)); outras tags para drivers NVIDIA antigos, AMD e Ascend',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito, Apache-2.0',
          },
          {
            'Opção': 'Site',
            'Como obter': '[flide.org](https://flide.org)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhum link para política de privacidade foi encontrado no site',
          },
        ],
        note: 'A versão do GitHub lista um arquivo, um wheel de Python, datado de 23 de dezembro de 2026; o PyPI mostra o envio em 24 de dezembro de 2026. A PromptQuorum não o instalou.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Flide exige uma GPU NVIDIA no Linux ou WSL2, uma GPU AMD Instinct ou NPU Huawei Ascend no Linux, ou um Mac com Apple Silicon, além de Python 3.10 ou mais novo.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'GPU ou chip',
            'O que dizem as fontes': 'NVIDIA (Linux, WSL2); AMD Instinct ou Ascend (Linux); Apple Silicon M1 ou mais novo com macOS 14 ou mais novo, via MLX',
          },
          {
            Item: 'Software',
            'O que dizem as fontes': 'Python 3.10 ou mais novo; PyTorch 2.14 ou 2.15, instalado com o Flide',
          },
          {
            Item: 'Drivers CUDA 12',
            'O que dizem as fontes': 'Instale antes a versão do PyTorch para CUDA 12.6; o PyTorch 2.15 só existe para CUDA 13.2',
          },
          {
            Item: 'Kernels pré-compilados',
            'O que dizem as fontes': 'sm86, sm89, sm90, sm120, sm121 e AMD MI210; outras GPUs compilam na primeira inicialização',
          },
          {
            Item: 'VRAM',
            'O que dizem as fontes': 'Sem número geral; em um Mac, o Flide confere antes de carregar se os pesos cabem',
          },
          {
            Item: 'Limites no Mac',
            'O que dizem as fontes': 'Sem imagens, vídeo, Gemma 4, Qwen2.5, Qwen3, misturas de especialistas do Qwen3.5 nem cache de sessão',
          },
        ],
        note: 'Segundo a página de instalação, o caminho do Mac foi testado em um MacBook Air com M3 e 16 GB e o da AMD em uma MI210; as tabelas de velocidade do README usam uma H200.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e uso de rede',
        content: [
          '**As páginas de documentação lidas não mencionam telemetria, tratamento de dados nem de onde os pesos dos modelos são baixados.** O exemplo do início rápido usa um nome de modelo no estilo Hugging Face (`Qwen/Qwen3.5-4B`) e o README linka páginas de modelos no Hugging Face, mas as páginas não dizem quando nem o que é baixado.',
          'Nenhuma chave de API ou login está documentado. Se outros alcançam o servidor depende, portanto, da sua rede e do firewall, a menos que você defina o host como `127.0.0.1`, como descrito em «Antes de instalar o Flide».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São lacunas na documentação que a PromptQuorum leu, não achados sobre o código. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Números de velocidade.** Os números (até 9,5 vezes vLLM e SGLang; 10.000 e-mails em 28 segundos em uma H200) são do projeto; a PromptQuorum não executou nenhum benchmark.',
          '**Qualidade.** O README diz que cada resposta é a que o modelo daria à pergunta isoladamente; isso não foi testado aqui.',
          '**Telemetria e downloads.** Nenhuma declaração foi encontrada, o que significa desconhecido, não inexistente.',
          '**Autenticação.** Nenhuma está documentada nas páginas lidas; não se verificou no código se existe alguma opção.',
          '**Fabricante.** O site cita o Flide Team; não foram encontrados empresa, endereço nem política de privacidade, então nenhuma sede é indicada.',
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
            App: '[vLLM](/pt/power-local-llm/vllm-explained)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'Serving de alto desempenho para implantações GPU multiusuário; referência de velocidade no README do Flide',
          },
          {
            App: '[SGLang](/pt/power-local-llm/sglang-explained)',
            Plataformas: 'Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'Serving estruturado para pipelines de agentes; também referência de velocidade no README do Flide',
          },
          {
            App: '[TensorRT-LLM](/pt/power-local-llm/tensorrt-llm-explained)',
            Plataformas: 'Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'Inferência otimizada pela NVIDIA para equipamentos com GPU NVIDIA',
          },
        ],
        note: 'O Flide mira modelos de decisão e também lista Apple Silicon e AMD; confirme plataformas, licença e preço atuais na página de cada projeto. Nenhum foi testado contra o Flide aqui.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Flide funciona com modelos de chat comuns?',
            a: 'Segundo a documentação, qualquer modelo de chat em Qwen3.5 ou Gemma 4 é servido como está, e o README também lista modelos de chat Qwen2.5 e Qwen3. As páginas lidas citam apenas o endpoint /v1/systemone; não se encontrou se existe um endpoint compatível com OpenAI.',
          },
          {
            q: 'Quem está por trás do Flide?',
            a: 'O site cita o Flide Team e a organização no GitHub é OmniJev. O README cita um artigo de Bobo Li, Jiajia Song, Hao Fei, Wynne Hsu e Mong Li Lee.',
          },
          {
            q: 'Como obtenho ajuda ou relato um bug?',
            a: 'O README indica a comunidade no Reddit [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/), o GitHub Issues para bugs e pull requests para novos modelos, kernels e correções.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Flide é um motor jovem, gratuito e de licença aberta para uma carga de trabalho específica, responder a muitas perguntas tipadas sobre um texto, com página de instalação clara e limites de Mac e AMD ditos sem rodeios. Em contrapartida, por padrão ele escuta em todas as interfaces de rede e nenhuma autenticação está documentada, o repositório é de outubro de 2026, uma falha de inicialização em uma Tesla T4 foi relatada na versão 0.2.4 e nenhuma afirmação de velocidade foi testada aqui. Serve a desenvolvedores com GPU compatível que o rodem com `--host 127.0.0.1` ou atrás de um firewall; quem quer um servidor de chat geral deve comparar antes com vLLM ou SGLang.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Flide](https://flide.org) — resumo do produto, nota de hardware e rodapé, consultados em 25 de dezembro de 2026.',
          '[Documentação do Flide](https://docs.flide.org/) e [página de instalação](https://docs.flide.org/install/) — início rápido, plataformas e limites, consultadas em 25 de dezembro de 2026.',
          '[Flide no GitHub](https://github.com/OmniJev/Flide) — README, licença Apache-2.0, versão 0.2.6 e issues abertas, consultados em 25 de dezembro de 2026.',
          '[Flide no PyPI](https://pypi.org/project/flide/) — versão 0.2.6 e data de envio, consultados em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[vLLM Explained](/pt/power-local-llm/vllm-explained) — o motor amplamente usado com o qual o README do Flide se mede.',
          '[SGLang Explained](/pt/power-local-llm/sglang-explained) — serving estruturado para pipelines de agentes.',
          '[TensorRT-LLM Explained](/pt/power-local-llm/tensorrt-llm-explained) — o motor da NVIDIA para GPUs NVIDIA.',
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
    title: 'Flide: الخادم يستمع على جميع الواجهات افتراضيًا',
    seoTitle: 'Flide: الخادم يستمع على جميع واجهات الشبكة افتراضيًا',
    intro: 'Flide محرك استدلال مجاني بترخيص Apache-2.0 لنماذج القرار، تنشره منظمة OmniJev على GitHub ولها موقع على [flide.org](https://flide.org). تعتمد هذه المراجعة على الموقع والتوثيق وملف README والإصدار 0.2.6 (23 ديسمبر 2026) وصفحة PyPI، التي جرى الاطلاع عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Flide ولم تختبرها.',
    metaDescription: 'مراجعة Flide: دليل البدء السريع يربط الخادم بجميع واجهات الشبكة ولا يوثّق أي مصادقة. حدود المنصات ومتطلبات التثبيت والبدائل.',
    twitterDescription: 'مراجعة Flide: دليل البدء السريع يربط الخادم بجميع واجهات الشبكة ولا يوثّق أي مصادقة. حدود المنصات ومتطلبات التثبيت والبدائل.',
    audience: 'مطورون لديهم وحدة معالجة رسومية مدعومة أو جهاز Mac بمعالج Apple Silicon ويريدون معرفة ما يحتاجه Flide وكيفية تثبيته وما يعرّضه خادمه افتراضيًا وأي ادعاءات سرعة تتركها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Flide',
    targetKeywords: [
      'مراجعة flide',
      'محرك استدلال flide',
      'flide مقابل vllm',
      'واجهة flide systemone',
      'استدلال نماذج القرار',
      'flide على apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide (الإصدار 0.2.6، صدر في 23 ديسمبر 2026) محرك استدلال مجاني بترخيص Apache-2.0 يشغّل نماذج القرار ونماذج الدردشة Qwen3.5 أو Gemma 4 على وحدة معالجة الرسومات لديك أو على جهاز Mac بمعالج Apple Silicon.** **يقول دليل البدء السريع إن الخادم يستمع على جميع الواجهات عند المنفذ 8000، لذا أضف `--host 127.0.0.1` إذا لم ترد أن تصل إليه أجهزة أخرى.**',
    quickAnswerTop: {
      ar: {
        question: 'هل من الآمن تشغيل Flide على شبكة مشتركة؟',
        answer: 'لم تختبره PromptQuorum. يتيح الإعداد الافتراضي في البدء السريع لأجهزة أخرى على الشبكة الوصول إلى الخادم ولا توجد مصادقة موثّقة، لذا حدّد المضيف بنفسك قبل أول تشغيل.',
        bullets: [
          'يعمل على وحدات NVIDIA في Linux أو WSL2، وعلى AMD Instinct أو Ascend في Linux، وعلى أجهزة Mac بمعالج Apple Silicon.',
          'يُثبَّت بالأمر `uv pip install flide` أو بصورة Docker؛ ويتطلب Python 3.10 أو أحدث.',
          'مجاني بترخيص Apache-2.0.',
          'أرقام السرعة مثل «أسرع حتى 9.5 مرات من vLLM وSGLang» هي أرقام المشروع نفسه.',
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
        label: 'قبل تثبيت Flide',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Flide؟',
        anchor: 'what-is-flide',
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
            text: 'Flide محرك بترخيص Apache-2.0 يشغّل نماذج قرار تجيب عن أسئلة محددة النوع حول نص مع احتمال لكل خيار، عبر واجهة محلية /v1/systemone.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّل الخادم بأمر واحد وترسل إليه نصًا وقائمة أسئلة، وحسب المشروع يقرأ النص مرة واحدة قبل الإجابة عن كل سؤال.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.2.6 في 23 ديسمبر 2026 وأُنشئ المستودع في 24 أكتوبر 2026، فهو نشط لكن عمره شهران، ولا ينطبق تحذير المشروع المتوقف.',
          'العتاد: لا يوجد رقم عام لـ VRAM؛ والنوى مُترجمة مسبقًا لعدة معماريات NVIDIA ولـ AMD MI210، وتُترجم الأخرى عند أول تشغيل.',
          'المنصات: NVIDIA على Linux أو WSL2، وAMD Instinct أو Ascend على Linux، وأجهزة Mac بمعالج Apple Silicon مع نماذج مدعومة أقل.',
          'التكلفة: مجاني بترخيص Apache-2.0؛ والنماذج التي يشغّلها ينشرها أطراف أخرى على Hugging Face.',
          'الأساس: الموقع والتوثيق وملف README وصفحة الإصدار وصفحة PyPI، قُرئت في 25 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum أداة Flide ولم تشغّلها ولم تقِس أداءها. ما يرد أدناه عن السرعة والجودة هو ادعاءات المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Flide',
        content: '**Flide خادم للمطورين وليس تطبيق سطح مكتب؛ تحقق من إعداد الشبكة قبل أول تشغيل.**',
        items: [
          'ما لا يظهره التثبيت السريع: وفق [البدء السريع](https://docs.flide.org/) يستمع الخادم على جميع الواجهات عند المنفذ 8000 و`--host 127.0.0.1` يبقيه محليًا؛ ولا تذكر الصفحات التي قرأناها أي مصادقة.',
          'حدود معروفة: تذكر [صفحة التثبيت](https://docs.flide.org/install/) ما لا يستطيع جهاز Mac تشغيله بعد (الصور والفيديو وGemma 4 وQwen2.5 وQwen3 وذاكرة الجلسة)، ولا تدعم AMD MI210 النوع float8، لذا يتوقف `--quantize fp8` عند بدء التشغيل هناك.',
          'احذر: يقول بلاغ من مستخدم ([issue 88](https://github.com/OmniJev/Flide/issues/88)) إن Flide 0.2.4 فشل عند بدء التشغيل على Tesla T4؛ وكانت طلبات سحب للبطاقة نفسها مفتوحة في 25 ديسمبر 2026، ولم تتحقق PromptQuorum مما إذا كانت تعالجه.',
          'البدائل: [vLLM](/ar/power-local-llm/vllm-explained) أو [SGLang](/ar/power-local-llm/sglang-explained) أو [TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained).',
          'ما تضيفه هذه الصفحة: حدود المنصات والإعداد الافتراضي للشبكة وبلاغ فشل البدء المفتوح في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة Flide ولم تختبرها.',
      },
      overview: {
        id: 'what-is-flide',
        title: 'ما هو Flide؟',
        content: [
          '**Flide محرك استدلال يشغّل نماذج القرار، وهي نماذج تقرأ نصًا وتجيب عن أسئلة محددة النوع حوله مع احتمال لكل خيار.** وفق توثيقه، يحمل الطلب إلى `/v1/systemone` النص (الحالة) وأسئلته: سؤال choice يختار أحد معاييره، وسؤال noul يعطي احتمال صحة عبارة ما. وحسب الصفحة نفسها، يعمل أي نموذج دردشة مبني على Qwen3.5 أو Gemma 4 كما هو.',
          'يذكر الموقع فريق Flide ويقع الكود في [OmniJev/Flide](https://github.com/OmniJev/Flide)؛ ويشير README إلى ورقة على arXiv ([2610.42148](https://arxiv.org/abs/2610.42148)). ولا تعرّف صفحات التوثيق التي قرأناها مصطلح «Jev-style». وحسب التوثيق، يقرأ Flide الحالة مرة واحدة ويفرّعها لكل سؤال، ويدّعي المشروع سرعة تصل إلى 9.5 أضعاف vLLM وSGLang؛ ولم تعِد PromptQuorum إنتاج ذلك.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُثبَّت Flide من PyPI بأمر واحد أو عبر صورة Docker؛ ولا يوجد مثبّت لسطح المكتب.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'حزمة Python',
            'كيفية الحصول عليه': '`uv pip install flide`، الإصدار 0.2.6 على [PyPI](https://pypi.org/project/flide/)',
          },
          {
            'الخيار': 'Docker',
            'كيفية الحصول عليه': '`docker pull omnijev/flide` ([Docker Hub](https://hub.docker.com/r/omnijev/flide))؛ وسوم أخرى لتعريفات NVIDIA الأقدم وAMD وAscend',
          },
          {
            'الخيار': 'السعر',
            'كيفية الحصول عليه': 'مجاني، Apache-2.0',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[flide.org](https://flide.org)',
          },
          {
            'الخيار': 'التوثيق',
            'كيفية الحصول عليه': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            'الخيار': 'الكود المصدري',
            'كيفية الحصول عليه': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': 'لم يُعثر على رابط لسياسة خصوصية في الموقع',
          },
        ],
        note: 'يسرد إصدار GitHub ملفًا واحدًا هو حزمة wheel لـ Python مؤرخة في 23 ديسمبر 2026؛ ويُظهر PyPI الرفع في 24 ديسمبر 2026. لم تثبّته PromptQuorum.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Flide إلى وحدة NVIDIA على Linux أو WSL2، أو وحدة AMD Instinct أو NPU من Huawei Ascend على Linux، أو جهاز Mac بمعالج Apple Silicon، إضافة إلى Python 3.10 أو أحدث.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'وحدة المعالجة أو الشريحة',
            'ما تقوله المصادر': 'NVIDIA (Linux وWSL2)؛ AMD Instinct أو Ascend (Linux)؛ Apple Silicon من M1 فأحدث مع macOS 14 فأحدث، عبر MLX',
          },
          {
            'البند': 'البرمجيات',
            'ما تقوله المصادر': 'Python 3.10 أو أحدث؛ PyTorch 2.14 أو 2.15 يُثبَّت مع Flide',
          },
          {
            'البند': 'تعريفات CUDA 12',
            'ما تقوله المصادر': 'ثبّت أولًا نسخة PyTorch المبنية لـ CUDA 12.6؛ و PyTorch 2.15 مبني لـ CUDA 13.2 فقط',
          },
          {
            'البند': 'نوى مُترجمة مسبقًا',
            'ما تقوله المصادر': 'sm86 وsm89 وsm90 وsm120 وsm121 وAMD MI210؛ وتُترجم الوحدات الأخرى عند أول تشغيل',
          },
          {
            'البند': 'VRAM',
            'ما تقوله المصادر': 'لا يوجد رقم عام؛ وعلى Mac يتحقق Flide قبل التحميل من أن الأوزان تتسع',
          },
          {
            'البند': 'حدود Mac',
            'ما تقوله المصادر': 'لا صور ولا فيديو ولا Gemma 4 ولا Qwen2.5 ولا Qwen3 ولا مزيج خبراء Qwen3.5 ولا ذاكرة جلسة',
          },
        ],
        note: 'وفق صفحة التثبيت، اختُبر مسار Mac على MacBook Air بمعالج M3 وذاكرة 16 جيجابايت واختُبر مسار AMD على MI210 واحدة؛ وتستخدم جداول السرعة في README وحدة H200 واحدة.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات واستخدام الشبكة',
        content: [
          '**لا تذكر صفحات التوثيق التي قرأناها القياس عن بُعد ولا معالجة البيانات ولا مصدر تنزيل أوزان النماذج.** يستخدم مثال البدء السريع اسم نموذج بصيغة Hugging Face (`Qwen/Qwen3.5-4B`) ويربط README بصفحات نماذج على Hugging Face، لكن الصفحات لا تقول متى أو ماذا يُنزَّل.',
          'لا يوجد مفتاح API أو تسجيل دخول موثّق. لذا فإن إمكانية وصول الآخرين إلى الخادم تتوقف على شبكتك وجدار الحماية ما لم تضبط المضيف على `127.0.0.1` كما هو موضح في «قبل تثبيت Flide».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه ثغرات في التوثيق الذي قرأته PromptQuorum وليست نتائج عن الكود. لم تفحص PromptQuorum حركة الشبكة ولا الكود المصدري.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**ادعاءات السرعة.** الأرقام (حتى 9.5 أضعاف vLLM وSGLang؛ و10,000 رسالة بريد في 28 ثانية على H200 واحدة) هي أرقام المشروع؛ ولم تُجرِ PromptQuorum أي اختبار أداء.',
          '**الجودة.** يقول README إن كل إجابة هي ما كان النموذج سيعطيه للسؤال منفردًا؛ ولم يُختبر ذلك هنا.',
          '**القياس عن بُعد والتنزيلات.** لم يُعثر على أي بيان، أي أنه غير معروف وليس غير موجود.',
          '**المصادقة.** لا شيء موثّق في الصفحات التي قرأناها؛ ولم يُتحقق في الكود من وجود خيار.',
          '**الجهة المطورة.** يذكر الموقع فريق Flide؛ ولم يُعثر على شركة أو عنوان أو سياسة خصوصية، لذا لا يُذكر مقر.',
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
            'التطبيق': '[vLLM](/ar/power-local-llm/vllm-explained)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأبرز': 'خدمة عالية الإنتاجية لعمليات نشر GPU متعددة المستخدمين؛ وهو مرجع السرعة في README الخاص بـ Flide',
          },
          {
            'التطبيق': '[SGLang](/ar/power-local-llm/sglang-explained)',
            'المنصات': 'Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأبرز': 'خدمة منظّمة لخطوط عمل الوكلاء؛ وهو أيضًا مرجع السرعة في README الخاص بـ Flide',
          },
          {
            'التطبيق': '[TensorRT-LLM](/ar/power-local-llm/tensorrt-llm-explained)',
            'المنصات': 'Windows وLinux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأبرز': 'استدلال محسَّن من NVIDIA لأنظمة GPU من NVIDIA',
          },
        ],
        note: 'يستهدف Flide نماذج القرار ويدرج أيضًا Apple Silicon وAMD؛ تأكد من المنصات والترخيص والسعر الحالية في صفحة كل مشروع. لم يُختبر أي منها مقابل Flide هنا.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Flide مع نماذج الدردشة العادية؟',
            a: 'وفق التوثيق، يعمل أي نموذج دردشة مبني على Qwen3.5 أو Gemma 4 كما هو، ويدرج README أيضًا نماذج دردشة Qwen2.5 وQwen3. وتسمّي الصفحات التي قرأناها نقطة النهاية /v1/systemone فقط؛ ولم يُعثر على ما إذا كانت هناك نقطة نهاية متوافقة مع OpenAI.',
          },
          {
            q: 'من وراء Flide؟',
            a: 'يذكر الموقع فريق Flide ومنظمة GitHub هي OmniJev. ويشير README إلى ورقة بحثية لـ Bobo Li وJiajia Song وHao Fei وWynne Hsu وMong Li Lee.',
          },
          {
            q: 'كيف أحصل على مساعدة أو أبلغ عن خطأ؟',
            a: 'يشير README إلى مجتمع Reddit [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/) وإلى GitHub Issues للأخطاء وإلى طلبات السحب للنماذج والنوى والإصلاحات الجديدة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Flide محرك حديث ومجاني ومفتوح الترخيص لحمل عمل محدد هو الإجابة عن أسئلة كثيرة محددة النوع حول نص واحد، مع صفحة تثبيت واضحة وبيان صريح لحدود Mac وAMD. في المقابل، يستمع افتراضيًا على جميع واجهات الشبكة ولا توجد مصادقة موثّقة، وتاريخ المستودع أكتوبر 2026، وأُبلغ عن فشل بدء التشغيل على Tesla T4 في الإصدار 0.2.4، ولم تُختبر هنا أي من ادعاءات السرعة. يناسب المطورين الذين لديهم وحدة معالجة مدعومة ويشغّلونه عبر `--host 127.0.0.1` أو خلف جدار حماية؛ ومن يريد خادم دردشة عامًا فعليه مقارنته أولًا مع vLLM أو SGLang.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Flide](https://flide.org) — ملخص المنتج وملاحظة العتاد والتذييل، اطُّلع عليه في 25 ديسمبر 2026.',
          '[توثيق Flide](https://docs.flide.org/) و[صفحة التثبيت](https://docs.flide.org/install/) — البدء السريع والمنصات والحدود، اطُّلع عليها في 25 ديسمبر 2026.',
          '[Flide على GitHub](https://github.com/OmniJev/Flide) — README وترخيص Apache-2.0 وإصدار 0.2.6 والمسائل المفتوحة، اطُّلع عليها في 25 ديسمبر 2026.',
          '[Flide على PyPI](https://pypi.org/project/flide/) — الإصدار 0.2.6 وتاريخ الرفع، اطُّلع عليها في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[vLLM Explained](/ar/power-local-llm/vllm-explained) — المحرك واسع الاستخدام الذي يقارن به README الخاص بـ Flide نفسه.',
          '[SGLang Explained](/ar/power-local-llm/sglang-explained) — خدمة منظّمة لخطوط عمل الوكلاء.',
          '[TensorRT-LLM Explained](/ar/power-local-llm/tensorrt-llm-explained) — محرك NVIDIA لوحدات NVIDIA.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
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
    title: 'Flide：服务器默认监听所有网络接口',
    seoTitle: 'Flide：服务器默认监听所有网络接口，未记载身份验证',
    intro: 'Flide 是由 GitHub 组织 OmniJev 发布的免费 Apache-2.0 决策模型推理引擎，官网为 [flide.org](https://flide.org)。本评测基于 2026 年 12 月 25 日查阅的官网、文档、README、0.2.6 版本（2026 年 12 月 23 日发布）和 PyPI 页面；PromptQuorum 未安装也未测试 Flide。',
    metaDescription: 'Flide 评测：快速入门让服务器绑定所有网络接口，且未记载任何身份验证。另含 Mac 与 AMD 的平台限制、安装要求、替代方案，以及资料未能证实的速度说法。',
    twitterDescription: 'Flide 评测：快速入门让服务器绑定所有网络接口，且未记载任何身份验证。另含 Mac 与 AMD 的平台限制、安装要求、替代方案，以及资料未能证实的速度说法。',
    audience: '拥有受支持 GPU 或 Apple Silicon Mac 的开发者，想了解 Flide 的运行要求、安装方式、服务器默认暴露什么，以及哪些速度说法资料未能证实。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flide 评测',
    targetKeywords: [
      'flide 评测',
      'flide 推理引擎',
      'flide vs vllm',
      'flide systemone api',
      '决策模型 推理',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide（0.2.6 版，2026 年 12 月 23 日发布）是一款免费的 Apache-2.0 推理引擎，可在你自己的 GPU 或 Apple Silicon Mac 上提供决策模型以及 Qwen3.5、Gemma 4 聊天模型。** **其快速入门称服务器默认监听所有接口的 8000 端口，若不希望其他机器访问，请加上 `--host 127.0.0.1`。**',
    quickAnswerTop: {
      zh: {
        question: '在共享网络里启动 Flide 安全吗？',
        answer: 'PromptQuorum 未测试。快速入门的默认设置会让网络上的其他机器访问到服务器，且未记载身份验证，因此首次启动前请自行指定主机。',
        bullets: [
          '可在 Linux 或 WSL2 的 NVIDIA GPU、Linux 的 AMD Instinct 或 Ascend，以及 Apple Silicon Mac 上运行。',
          '用 `uv pip install flide` 或 Docker 镜像安装，需要 Python 3.10 或更高版本。',
          '免费，采用 Apache-2.0 许可。',
          '“比 vLLM 和 SGLang 快最多 9.5 倍”等速度数字是项目自己的说法。',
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
        label: '安装 Flide 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Flide 是什么？',
        anchor: 'what-is-flide',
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
            text: 'Flide 是一款 Apache-2.0 引擎，通过本地 /v1/systemone API 提供决策模型，这类模型针对文本回答类型化问题，并给出每个选项的概率。',
          },
          {
            type: 'plain-terms',
            text: '用一条命令启动服务器，向它发送文本和问题列表，据项目称，它会先读一遍文本，再回答每个问题。',
          },
        ],
        items: [
          '维护：0.2.6 版于 2026 年 12 月 23 日发布，仓库创建于 2026 年 10 月 24 日，活跃但只有两个月，不适用停更警告。',
          '硬件：未给出通用显存数字；内核已为多种 NVIDIA 架构和 AMD MI210 预编译，其他的在首次启动时编译。',
          '平台：Linux 或 WSL2 的 NVIDIA、Linux 的 AMD Instinct 或 Ascend，以及支持模型较少的 Apple Silicon Mac。',
          '费用：免费，Apache-2.0；它提供的模型由其他方发布在 Hugging Face 上。',
          '依据：官网、文档、README、发布页和 PyPI 页面，2026 年 12 月 25 日阅读，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测评 Flide。下文关于速度和质量的说法均为项目自己的说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Flide 之前',
        content: '**Flide 是面向开发者的服务器而不是桌面应用，首次启动前请检查网络设置。**',
        items: [
          '快速安装看不出的内容：据[快速入门](https://docs.flide.org/)，服务器监听所有接口的 8000 端口，`--host 127.0.0.1` 可限制为本机；我们阅读的页面没有提到身份验证。',
          '已知限制：[安装页](https://docs.flide.org/install/)列出了 Mac 暂不能运行的内容（图像、视频、Gemma 4、Qwen2.5、Qwen3 和会话缓存），AMD MI210 没有 float8，因此 `--quantize fp8` 在该卡上启动时会停止。',
          '注意：一份用户报告（[issue 88](https://github.com/OmniJev/Flide/issues/88)）称 Flide 0.2.4 在 Tesla T4 上启动失败；截至 2026 年 12 月 25 日，针对同一显卡的拉取请求仍未关闭，PromptQuorum 未核实它们是否能解决。',
          '替代方案：[vLLM](/zh/power-local-llm/vllm-explained)、[SGLang](/zh/power-local-llm/sglang-explained) 或 [TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained)。',
          '本页补充的内容：平台限制、网络默认值和未解决的启动报告，集中在一处。',
        ],
        note: '2026 年 12 月 25 日阅读；PromptQuorum 未安装也未测试 Flide。',
      },
      overview: {
        id: 'what-is-flide',
        title: 'Flide 是什么？',
        content: [
          '**Flide 是一款提供决策模型的推理引擎，决策模型会读取一段文本，并就其回答类型化问题，给出每个选项的概率。** 据其文档，发往 `/v1/systemone` 的请求包含文本（状态）及其问题：choice 类问题从若干标准中选一个，noul 类问题给出某个陈述成立的概率。同一页面称，基于 Qwen3.5 或 Gemma 4 的任何聊天模型都可原样提供服务。',
          '官网署名 Flide Team，代码位于 [OmniJev/Flide](https://github.com/OmniJev/Flide)；README 引用了一篇 arXiv 论文（[2610.42148](https://arxiv.org/abs/2610.42148)）。我们阅读的文档页面没有定义“Jev-style”一词。据文档，Flide 读取一次状态，并为每个问题分叉；项目声称速度最高可达 vLLM 和 SGLang 的 9.5 倍，PromptQuorum 未复现。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Flide 可用一条命令从 PyPI 安装，或使用 Docker 镜像；没有桌面安装程序。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Python 包',
            '获取方式': '`uv pip install flide`，[PyPI](https://pypi.org/project/flide/) 上的 0.2.6 版',
          },
          {
            '选项': 'Docker',
            '获取方式': '`docker pull omnijev/flide`（[Docker Hub](https://hub.docker.com/r/omnijev/flide)）；另有适用于旧版 NVIDIA 驱动、AMD 和 Ascend 的标签',
          },
          {
            '选项': '价格',
            '获取方式': '免费，Apache-2.0',
          },
          {
            '选项': '官网',
            '获取方式': '[flide.org](https://flide.org)',
          },
          {
            '选项': '文档',
            '获取方式': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            '选项': '源代码',
            '获取方式': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '官网上未找到隐私政策链接',
          },
        ],
        note: 'GitHub 发布页仅列出一个文件，即 Python wheel，日期为 2026 年 12 月 23 日；PyPI 显示上传于 2026 年 12 月 24 日。PromptQuorum 未安装。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**Flide 需要 Linux 或 WSL2 的 NVIDIA GPU、Linux 的 AMD Instinct GPU 或华为 Ascend NPU，或 Apple Silicon Mac，另需 Python 3.10 或更高版本。**',
        ],
        columns: [
          '项目',
          '资料所述',
        ],
        rows: [
          {
            '项目': 'GPU 或芯片',
            '资料所述': 'NVIDIA（Linux、WSL2）；AMD Instinct 或 Ascend（Linux）；Apple Silicon M1 及以上并配 macOS 14 及以上，通过 MLX',
          },
          {
            '项目': '软件',
            '资料所述': 'Python 3.10 或更高；PyTorch 2.14 或 2.15，随 Flide 一并安装',
          },
          {
            '项目': 'CUDA 12 驱动',
            '资料所述': '先安装 CUDA 12.6 版 PyTorch；PyTorch 2.15 仅为 CUDA 13.2 构建',
          },
          {
            '项目': '预编译内核',
            '资料所述': 'sm86、sm89、sm90、sm120、sm121 和 AMD MI210；其他 GPU 在首次启动时编译',
          },
          {
            '项目': '显存',
            '资料所述': '未给出通用数字；在 Mac 上，Flide 加载前会检查权重是否放得下',
          },
          {
            '项目': 'Mac 限制',
            '资料所述': '不支持图像、视频、Gemma 4、Qwen2.5、Qwen3、Qwen3.5 混合专家和会话缓存',
          },
        ],
        note: '据安装页，Mac 路径在配备 M3 和 16 GB 的 MacBook Air 上测试，AMD 路径在一块 MI210 上测试；README 的速度表使用一块 H200。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与网络使用',
        content: [
          '**我们阅读的文档页面没有提到遥测、数据处理，也没有说明模型权重从哪里下载。** 快速入门示例使用 Hugging Face 风格的模型名（`Qwen/Qwen3.5-4B`），README 也链接到 Hugging Face 上的模型页，但页面没有说明何时下载、下载什么。',
          '没有记载 API 密钥或登录。因此除非如“安装 Flide 之前”一节所述把主机设为 `127.0.0.1`，其他人能否访问服务器取决于你的网络和防火墙。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是 PromptQuorum 所读文档中的空白，不是对代码的结论。PromptQuorum 未检查网络流量或源代码。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**速度说法。** 这些数字（最高为 vLLM 和 SGLang 的 9.5 倍；一块 H200 上 28 秒处理 1 万封邮件）来自项目；PromptQuorum 未运行任何基准测试。',
          '**质量。** README 称每个答案都与模型单独回答该问题时一致；此处未测试。',
          '**遥测与下载。** 未找到任何说明，意味着未知，而不是没有。',
          '**身份验证。** 我们阅读的页面没有记载；是否存在相关选项未在代码中核对。',
          '**开发方。** 官网署名 Flide Team；未找到公司、地址或隐私政策，因此不标注总部。',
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
            '应用': '[vLLM](/zh/power-local-llm/vllm-explained)',
            '平台': 'Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '面向多用户 GPU 部署的高吞吐服务；Flide README 中的速度对比基准',
          },
          {
            '应用': '[SGLang](/zh/power-local-llm/sglang-explained)',
            '平台': 'Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '面向智能体流水线的结构化服务；同样是 Flide README 中的速度对比基准',
          },
          {
            '应用': '[TensorRT-LLM](/zh/power-local-llm/tensorrt-llm-explained)',
            '平台': 'Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': 'NVIDIA 为 NVIDIA GPU 设备优化的推理',
          },
        ],
        note: 'Flide 面向决策模型，也列出了 Apple Silicon 和 AMD；选择前请在各项目自己的页面确认当前的平台、许可证和价格。此处没有任何一个与 Flide 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Flide 能用于普通聊天模型吗？',
            a: '据文档，基于 Qwen3.5 或 Gemma 4 的任何聊天模型都可原样提供服务，README 还列出了 Qwen2.5 和 Qwen3 的聊天模型。我们阅读的页面只提到 /v1/systemone 端点；是否存在与 OpenAI 兼容的端点未能查到。',
          },
          {
            q: 'Flide 背后是谁？',
            a: '官网署名 Flide Team，GitHub 组织为 OmniJev。README 引用了 Bobo Li、Jiajia Song、Hao Fei、Wynne Hsu 和 Mong Li Lee 的论文。',
          },
          {
            q: '如何获得帮助或报告错误？',
            a: 'README 指向 Reddit 社区 [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/)，错误请提交到 GitHub Issues，新模型、内核和修复可提交拉取请求。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Flide 是一款较新的免费开源许可引擎，面向较窄的用途，即针对一段文本回答大量类型化问题，安装页清晰，对 Mac 和 AMD 的限制也直言不讳。但其默认监听所有网络接口且未记载身份验证，仓库创建于 2026 年 10 月，0.2.4 版曾有 Tesla T4 上启动失败的报告，其速度说法在此均未测试。它适合拥有受支持 GPU、并通过 `--host 127.0.0.1` 或防火墙运行它的开发者；若想要通用聊天服务器，应先与 vLLM 或 SGLang 比较。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Flide 官网](https://flide.org) — 产品概述、硬件说明和页脚，2026 年 12 月 25 日查阅。',
          '[Flide 文档](https://docs.flide.org/)与[安装页](https://docs.flide.org/install/) — 快速入门、平台与限制，2026 年 12 月 25 日查阅。',
          '[GitHub 上的 Flide](https://github.com/OmniJev/Flide) — README、Apache-2.0 许可、0.2.6 版发布和未关闭的 issue，2026 年 12 月 25 日查阅。',
          '[PyPI 上的 Flide](https://pypi.org/project/flide/) — 0.2.6 版和上传日期，2026 年 12 月 25 日查阅。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[vLLM Explained](/zh/power-local-llm/vllm-explained) — Flide 的 README 用来对比的常用引擎。',
          '[SGLang Explained](/zh/power-local-llm/sglang-explained) — 面向智能体流水线的结构化服务。',
          '[TensorRT-LLM Explained](/zh/power-local-llm/tensorrt-llm-explained) — NVIDIA 面向 NVIDIA GPU 的引擎。',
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
    title: 'Flide: 서버가 기본값으로 모든 인터페이스에서 수신',
    seoTitle: 'Flide: 서버가 기본값으로 모든 인터페이스에서 수신',
    intro: 'Flide는 GitHub 조직 OmniJev가 공개한, 의사결정 모델용 무료 Apache-2.0 추론 엔진이며 웹사이트는 [flide.org](https://flide.org)입니다. 이 리뷰는 2026년 12월 25일에 확인한 웹사이트, 문서, README, 0.2.6 버전(2026년 12월 23일), PyPI 페이지를 바탕으로 하며, PromptQuorum은 Flide를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Flide 리뷰: 빠른 시작에서 서버가 모든 인터페이스에 바인딩되며 인증 기록은 없습니다. 플랫폼 제약, 설치 요건, 대안을 정리했습니다.',
    twitterDescription: 'Flide 리뷰: 빠른 시작에서 서버가 모든 인터페이스에 바인딩되며 인증 기록은 없습니다. 플랫폼 제약, 설치 요건, 대안을 정리했습니다.',
    audience: '지원되는 GPU 또는 Apple Silicon Mac을 가진 개발자 중 Flide에 무엇이 필요한지, 어떻게 설치하는지, 서버가 기본으로 무엇을 노출하는지, 어떤 속도 주장을 자료가 확인해 주지 않는지 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Flide 리뷰',
    targetKeywords: [
      'flide 리뷰',
      'flide 추론 엔진',
      'flide vs vllm',
      'flide systemone api',
      '의사결정 모델 추론',
      'flide apple silicon',
      'flide docker',
    ],
    current_models_mentioned: [
      'Qwen3.5',
      'Gemma 4',
      'Qwen2.5',
      'Qwen3',
      'Qwen4',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Instinct GPU',
      'Huawei Ascend NPU',
      'Apple silicon',
    ],
    leadAnswerBlock: '**Flide(0.2.6 버전, 2026년 12월 23일 공개)는 의사결정 모델과 Qwen3.5·Gemma 4 채팅 모델을 사용자의 GPU나 Apple Silicon Mac에서 제공하는 무료 Apache-2.0 추론 엔진입니다.** **빠른 시작에 따르면 서버는 8000번 포트에서 모든 인터페이스를 수신하므로, 다른 기기가 접근하지 않게 하려면 `--host 127.0.0.1`을 추가하십시오.**',
    quickAnswerTop: {
      ko: {
        question: '공유 네트워크에서 Flide를 실행해도 안전한가요?',
        answer: 'PromptQuorum은 테스트하지 않았습니다. 빠른 시작의 기본값은 네트워크의 다른 기기가 서버에 접근하게 하며 인증 기록도 없으므로, 처음 시작하기 전에 호스트를 직접 지정하십시오.',
        bullets: [
          'Linux 또는 WSL2의 NVIDIA GPU, Linux의 AMD Instinct 또는 Ascend, Apple Silicon Mac에서 실행됩니다.',
          '`uv pip install flide` 또는 Docker 이미지로 설치하며 Python 3.10 이상이 필요합니다.',
          'Apache-2.0 라이선스로 무료입니다.',
          '“vLLM과 SGLang보다 최대 9.5배 빠르다”와 같은 속도 수치는 프로젝트 자체의 주장입니다.',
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
        label: 'Flide 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Flide란 무엇인가',
        anchor: 'what-is-flide',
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
            text: 'Flide는 텍스트에 대한 유형별 질문에 선택지마다 확률로 답하는 의사결정 모델을 로컬 /v1/systemone API로 제공하는 Apache-2.0 엔진입니다.',
          },
          {
            type: 'plain-terms',
            text: '명령 하나로 서버를 시작하고 텍스트와 질문 목록을 보내면, 프로젝트에 따르면 각 질문에 답하기 전에 텍스트를 한 번만 읽습니다.',
          },
        ],
        items: [
          '유지보수: 0.2.6 버전은 2026년 12월 23일에 공개되었고 저장소는 2026년 10월 24일에 만들어졌습니다. 활발하지만 두 달밖에 되지 않았으며 방치 경고는 해당하지 않습니다.',
          '하드웨어: 일반적인 VRAM 수치는 없으며, 커널은 여러 NVIDIA 아키텍처와 AMD MI210용으로 사전 컴파일되고 나머지는 첫 실행 시 컴파일됩니다.',
          '플랫폼: Linux 또는 WSL2의 NVIDIA, Linux의 AMD Instinct 또는 Ascend, 지원 모델이 더 적은 Apple Silicon Mac입니다.',
          '비용: Apache-2.0으로 무료이며, 제공하는 모델은 Hugging Face에서 다른 주체가 공개합니다.',
          '근거: 웹사이트, 문서, README, 릴리스 페이지, PyPI 페이지를 2026년 12월 25일에 읽었으며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Flide를 설치, 실행, 측정하지 않았습니다. 아래의 속도와 품질에 관한 서술은 프로젝트의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Flide 설치 전 확인',
        content: '**Flide는 데스크톱 앱이 아니라 개발자용 서버이므로 처음 시작하기 전에 네트워크 설정을 확인하십시오.**',
        items: [
          '간단 설치로는 보이지 않는 점: [빠른 시작](https://docs.flide.org/)에 따르면 서버는 8000번 포트에서 모든 인터페이스를 수신하며 `--host 127.0.0.1`로 로컬에 한정할 수 있습니다. 확인한 페이지에는 인증 언급이 없습니다.',
          '알려진 제약: [설치 페이지](https://docs.flide.org/install/)는 Mac이 아직 실행하지 못하는 항목(이미지, 비디오, Gemma 4, Qwen2.5, Qwen3, 세션 캐시)을 나열하며, AMD MI210에는 float8이 없어 `--quantize fp8`은 시작 시 중단됩니다.',
          '주의: 한 사용자 보고([issue 88](https://github.com/OmniJev/Flide/issues/88))에 따르면 Flide 0.2.4는 Tesla T4에서 시작 시 실패했습니다. 2026년 12월 25일 기준 같은 카드를 다루는 풀 리퀘스트가 열려 있었으며, 해결 여부는 PromptQuorum이 확인하지 않았습니다.',
          '대안: [vLLM](/ko/power-local-llm/vllm-explained), [SGLang](/ko/power-local-llm/sglang-explained), [TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained).',
          '이 페이지가 더하는 것: 플랫폼 제약, 네트워크 기본값, 미해결 시작 오류 보고를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 읽음. PromptQuorum은 Flide를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-flide',
        title: 'Flide란 무엇인가',
        content: [
          '**Flide는 의사결정 모델을 제공하는 추론 엔진으로, 의사결정 모델은 텍스트를 읽고 그에 대한 유형별 질문에 선택지마다 확률로 답합니다.** 문서에 따르면 `/v1/systemone`으로 보내는 요청에는 텍스트(상태)와 질문이 들어 있으며, choice 질문은 기준 중 하나를 고르고 noul 질문은 진술이 성립할 확률을 냅니다. 같은 페이지에 따르면 Qwen3.5 또는 Gemma 4 기반의 채팅 모델은 그대로 제공할 수 있습니다.',
          '웹사이트는 Flide Team을 명시하고 코드는 [OmniJev/Flide](https://github.com/OmniJev/Flide)에 있으며, README는 arXiv 논문([2610.42148](https://arxiv.org/abs/2610.42148))을 인용합니다. 확인한 문서 페이지는 “Jev-style”이라는 용어를 정의하지 않습니다. 문서에 따르면 Flide는 상태를 한 번 읽고 질문마다 분기하며, 프로젝트는 vLLM과 SGLang의 최대 9.5배 속도를 주장하는데 PromptQuorum은 재현하지 않았습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Flide는 PyPI에서 명령 하나로 또는 Docker 이미지로 설치하며, 데스크톱 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '옵션',
          '입수 방법',
        ],
        rows: [
          {
            '옵션': 'Python 패키지',
            '입수 방법': '`uv pip install flide`, [PyPI](https://pypi.org/project/flide/)의 0.2.6 버전',
          },
          {
            '옵션': 'Docker',
            '입수 방법': '`docker pull omnijev/flide`([Docker Hub](https://hub.docker.com/r/omnijev/flide)). 오래된 NVIDIA 드라이버, AMD, Ascend용 태그가 따로 있음',
          },
          {
            '옵션': '가격',
            '입수 방법': '무료, Apache-2.0',
          },
          {
            '옵션': '웹사이트',
            '입수 방법': '[flide.org](https://flide.org)',
          },
          {
            '옵션': '문서',
            '입수 방법': '[docs.flide.org](https://docs.flide.org)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[OmniJev/Flide](https://github.com/OmniJev/Flide)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '웹사이트에서 개인정보 처리방침 링크를 찾지 못했습니다',
          },
        ],
        note: 'GitHub 릴리스에는 2026년 12월 23일자 Python wheel 파일 하나만 있으며, PyPI에는 2026년 12월 24일에 업로드된 것으로 표시됩니다. PromptQuorum은 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Flide에는 Linux 또는 WSL2의 NVIDIA GPU, Linux의 AMD Instinct GPU 또는 Huawei Ascend NPU, 혹은 Apple Silicon Mac과 Python 3.10 이상이 필요합니다.**',
        ],
        columns: [
          '항목',
          '자료의 설명',
        ],
        rows: [
          {
            '항목': 'GPU 또는 칩',
            '자료의 설명': 'NVIDIA(Linux, WSL2), AMD Instinct 또는 Ascend(Linux), macOS 14 이상의 Apple Silicon M1 이상(MLX 경유)',
          },
          {
            '항목': '소프트웨어',
            '자료의 설명': 'Python 3.10 이상, PyTorch 2.14 또는 2.15는 Flide와 함께 설치',
          },
          {
            '항목': 'CUDA 12 드라이버',
            '자료의 설명': '먼저 CUDA 12.6용 PyTorch를 설치. PyTorch 2.15는 CUDA 13.2만 지원',
          },
          {
            '항목': '사전 컴파일 커널',
            '자료의 설명': 'sm86, sm89, sm90, sm120, sm121 및 AMD MI210. 다른 GPU는 첫 실행 시 컴파일',
          },
          {
            '항목': 'VRAM',
            '자료의 설명': '일반적인 수치는 없음. Mac에서는 로드 전에 가중치가 들어가는지 확인',
          },
          {
            '항목': 'Mac 제약',
            '자료의 설명': '이미지, 비디오, Gemma 4, Qwen2.5, Qwen3, Qwen3.5 전문가 혼합, 세션 캐시 미지원',
          },
        ],
        note: '설치 페이지에 따르면 Mac 경로는 M3와 16GB의 MacBook Air에서, AMD 경로는 MI210 한 장에서 시험했으며, README의 속도 표는 H200 한 장을 사용합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 네트워크 사용',
        content: [
          '**확인한 문서 페이지에는 원격 측정, 데이터 처리, 모델 가중치를 내려받는 곳에 대한 언급이 없습니다.** 빠른 시작 예시는 Hugging Face 형식의 모델 이름(`Qwen/Qwen3.5-4B`)을 쓰고 README도 Hugging Face의 모델 페이지로 연결하지만, 언제 무엇을 내려받는지는 적혀 있지 않습니다.',
          'API 키나 로그인에 대한 기록은 없습니다. 따라서 “Flide 설치 전 확인”에서 설명한 대로 호스트를 `127.0.0.1`로 지정하지 않으면 다른 사람이 서버에 접근할 수 있는지는 네트워크와 방화벽에 달려 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 PromptQuorum이 읽은 문서의 공백이며 코드에 대한 조사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 소스를 살펴보지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**속도 주장.** vLLM과 SGLang의 최대 9.5배, H200 한 장으로 이메일 1만 건을 28초에 처리한다는 수치는 프로젝트의 것이며 PromptQuorum은 벤치마크를 실행하지 않았습니다.',
          '**품질.** README는 모든 답이 그 질문만 단독으로 주었을 때 모델이 내는 답과 같다고 하지만 여기서는 테스트하지 않았습니다.',
          '**원격 측정과 다운로드.** 관련 설명을 찾지 못했으며, 이는 없다는 뜻이 아니라 알 수 없다는 뜻입니다.',
          '**인증.** 확인한 페이지에는 기록이 없으며, 옵션이 있는지는 코드로 확인하지 않았습니다.',
          '**제작 주체.** 웹사이트는 Flide Team만 밝히며 회사, 주소, 개인정보 처리방침을 찾지 못해 본사 소재지는 표시하지 않습니다.',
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
            '앱': '[vLLM](/ko/power-local-llm/vllm-explained)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '다중 사용자 GPU 배포용 고처리량 서빙. Flide README의 속도 비교 기준',
          },
          {
            '앱': '[SGLang](/ko/power-local-llm/sglang-explained)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '에이전트 파이프라인용 구조화 서빙. Flide README의 속도 비교 기준이기도 함',
          },
          {
            '앱': '[TensorRT-LLM](/ko/power-local-llm/tensorrt-llm-explained)',
            '플랫폼': 'Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': 'NVIDIA GPU 장비를 위해 NVIDIA가 최적화한 추론',
          },
        ],
        note: 'Flide는 의사결정 모델을 겨냥하며 Apple Silicon과 AMD도 나열합니다. 선택 전에 각 프로젝트 페이지에서 최신 플랫폼, 라이선스, 가격을 확인하십시오. 여기서는 어느 것도 Flide와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Flide는 일반 채팅 모델에서도 작동하나요?',
            a: '문서에 따르면 Qwen3.5 또는 Gemma 4 기반의 채팅 모델은 그대로 제공할 수 있고, README에는 Qwen2.5와 Qwen3 채팅 모델도 나옵니다. 확인한 페이지가 언급하는 엔드포인트는 /v1/systemone뿐이며 OpenAI 호환 엔드포인트가 있는지는 찾지 못했습니다.',
          },
          {
            q: 'Flide를 만든 곳은 어디인가요?',
            a: '웹사이트는 Flide Team을 밝히고 GitHub 조직은 OmniJev입니다. README는 Bobo Li, Jiajia Song, Hao Fei, Wynne Hsu, Mong Li Lee의 논문을 인용합니다.',
          },
          {
            q: '도움을 받거나 버그를 신고하려면 어떻게 하나요?',
            a: 'README는 Reddit 커뮤니티 [r/FlideCommunity](https://www.reddit.com/r/FlideCommunity/), 버그용 GitHub Issues, 새 모델·커널·수정용 풀 리퀘스트를 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Flide는 하나의 텍스트에 대한 다수의 유형별 질문에 답한다는 좁은 용도의 새롭고 무료인 오픈 라이선스 엔진으로, 설치 페이지가 명확하고 Mac과 AMD의 제약도 솔직하게 밝힙니다. 반면 기본적으로 모든 네트워크 인터페이스에서 수신하고 인증 기록도 없으며, 저장소는 2026년 10월에 만들어졌으며, 0.2.4 버전에서 Tesla T4 시작 실패가 보고되었고, 속도 주장은 여기서 하나도 테스트하지 않았습니다. 지원되는 GPU를 가지고 `--host 127.0.0.1` 또는 방화벽 뒤에서 운영하는 개발자에게 맞으며, 범용 채팅 서버가 필요하면 먼저 vLLM이나 SGLang과 비교하는 것이 좋습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Flide 웹사이트](https://flide.org) — 제품 요약, 하드웨어 안내, 푸터. 2026년 12월 25일 확인.',
          '[Flide 문서](https://docs.flide.org/)와 [설치 페이지](https://docs.flide.org/install/) — 빠른 시작, 플랫폼, 제약. 2026년 12월 25일 확인.',
          '[GitHub의 Flide](https://github.com/OmniJev/Flide) — README, Apache-2.0 라이선스, 0.2.6 릴리스, 열린 이슈. 2026년 12월 25일 확인.',
          '[PyPI의 Flide](https://pypi.org/project/flide/) — 0.2.6 버전과 업로드 날짜. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[vLLM Explained](/ko/power-local-llm/vllm-explained) — Flide의 README가 비교 기준으로 삼는 널리 쓰이는 엔진.',
          '[SGLang Explained](/ko/power-local-llm/sglang-explained) — 에이전트 파이프라인용 구조화 서빙.',
          '[TensorRT-LLM Explained](/ko/power-local-llm/tensorrt-llm-explained) — NVIDIA GPU를 위한 NVIDIA의 엔진.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
