// Kindi Review: Is It Free for Work? Site and Repo Differ (Amir Husain)
// Slug: kindi-review
// Companion to: llama-cpp-explained, ollama-review, koboldcpp-review, strata-review
// Sources (all read 2026-12-25, no hands-on testing): amirhusain.com/software/kindi (project page), github.com/ahtx/kindi (README, COMMERCIAL-LICENSE.md,
// docs/INSTALL.md, docs/WINDOWS.md), the v1.2.2 release (published 2026-12-25), amirhusain.com/privacy (website notice only; names no country).
// Prices: the only dollar figure is the maker's commercial license price ($50 a year per system, checkout not open); it is billed in USD by the maker,
// so de/fr/es/ja/pt/ko keep USD with the canonical fallback note in the Get It note. No star counts typed. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://amirhusain.com/software/kindi/',
    nugget: {
      angle: 'free for work? the site and repo differ',
      fact: 'The project page says a company that uses Kindi commercially needs a license (from $50 a year per system, checkout not open), while the repository\'s license note ties the paid license to closed products and hosted services.',
      sourceUrl: 'https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Kindi Review: Is It Free for Work? Site and Repo Differ',
    seoTitle: 'Kindi License: Free for Work? Site and Repo Differ',
    intro: 'Kindi 1.2.2 is an inference engine by Amir Husain that runs open language models on low-cost graphics cards and CPUs and serves them through an OpenAI-compatible API on your own computer. This review reflects the [project page](https://amirhusain.com/software/kindi/), the [GitHub repository](https://github.com/ahtx/kindi) and its v1.2.2 release, read on 25 December 2026; PromptQuorum has not installed or tested Kindi.',
    metaDescription: 'Kindi\'s site says companies need a paid license from $50 a year per system; its GitHub repo says AGPL-3.0. Mac, Windows and GPU limits, plus alternatives.',
    twitterDescription: 'Kindi\'s site says companies need a paid license from $50 a year per system; its GitHub repo says AGPL-3.0. Mac, Windows and GPU limits, plus alternatives.',
    audience: 'People with an older or low-cost graphics card who want to know what Kindi needs, which license wording applies to work use, how it installs and which speed and privacy claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kindi review',
    targetKeywords: [
      'kindi review',
      'kindi inference engine',
      'kindi license',
      'kindi vs llama.cpp',
      'amir husain kindi',
      'local llm old gpu',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi (version 1.2.2, released 25 December 2026) is a free, AGPL-3.0 inference engine for NVIDIA, some AMD and CPU setups, installed from a terminal.** **Its project page says a company that uses it commercially needs a paid license, while the repository ties the paid license to closed products and hosted services, so read both before using it at work.**',
    quickAnswerTop: {
      en: {
        question: 'Can I use Kindi at work for free?',
        answer: 'That depends on which statement you follow. The project page says personal and non-commercial use is free and that a company using Kindi commercially needs a license, from $50 a year per system, with checkout not open yet. The repository says Kindi is AGPL-3.0 and words the paid license more narrowly. Ask the maker before relying on either reading.',
        bullets: [
          'Runs on Linux, and on Windows 10 or 11 through WSL2 or a native package.',
          'On a Mac it uses the CPU engine only.',
          'Serves an OpenAI-compatible API on 127.0.0.1 unless you change the address.',
          'The speed comparisons with llama.cpp come from the maker; PromptQuorum measured nothing.',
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
        label: 'Before You Install Kindi',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Kindi?',
        anchor: 'what-is-kindi',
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
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'Kindi is an open-source engine that lets older graphics cards and CPUs run selected open models and exposes them as a local OpenAI-compatible API.',
          },
          {
            type: 'plain-terms',
            text: 'You run one install command, Kindi picks a model setup for your graphics card and starts a server on your computer that chat apps and coding agents can talk to, according to its maker.',
          },
        ],
        items: [
          'Maintenance: v1.2.2 was released on 25 December 2026 and the repository had commits the same day, so no stale-project warning applies.',
          'License: AGPL-3.0, with a paid commercial license from the maker; the model files carry their own licenses.',
          'Hardware: NVIDIA cards from Kepler to RTX 50, some AMD Radeon graphics and x86-64 CPUs; Apple Silicon runs on the CPU only.',
          'Install: a one-line terminal command on Linux and in Windows PowerShell; a Mac needs a setup from source.',
          'Maker: Amir Husain; the project page sits on his personal website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the project page, the README, the license note, the install guides and the v1.2.2 release, read on 25 December 2026. No hands-on test was made, so speed and answer quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Kindi',
        content: '**Kindi\'s license wording differs between its project page and its repository, and a Mac gets only a CPU engine, so check both before you start.**',
        items: [
          'What a quick install does not show: the [project page](https://amirhusain.com/software/kindi/) says a company using Kindi commercially needs a paid license, while the [license note](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) ties the paid license to closed products and hosted services.',
          'Known limit: per the [install guide](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md), the Mac path is a CPU engine for three Bonsai models (2B, 4B, 9B), set up from a source clone, and there is no engine for Apple GPUs.',
          'Be careful: both install commands download and run a script from the maker\'s website; the project publishes a sha256 value and a dry-run option so you can read and check the script first.',
          'Alternatives: [llama.cpp](/power-local-llm/llama-cpp-explained), [Ollama](/power-local-llm/ollama-review), [KoboldCpp](/power-local-llm/koboldcpp-review) or [Strata](/power-local-llm/strata-review).',
          'What this page adds: the license wording of both sources side by side, the platform limits in one place and the unverified claims in one list.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Kindi.',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'What Is Kindi?',
        content: [
          '**Kindi is an inference engine: it loads selected open models onto low-cost graphics cards or CPUs and offers them to other programs through an OpenAI-compatible API.** Its maker, Amir Husain, calls it "the world\'s fastest software inference engine for low-cost GPUs" on the [project page](https://amirhusain.com/software/kindi/); that is the maker\'s claim and PromptQuorum has not measured it.',
          'The [README](https://github.com/ahtx/kindi) lists the supported models, among them Prism ML\'s ternary Bonsai models, Nemotron 3.5 Lightning, DeepSeek-V4.1-Flash, Qwen3.6-35B-A3B and Qwen3.8-Flash-Next, and says Kindi\'s greedy output matches llama.cpp\'s token for token for the same model file. The server has a prompt cache, tool calls, a thinking mode and speculative decoding, and `kindi connect` writes the settings for coding agents such as OpenCode, Claude Code and Codex CLI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Kindi installs from a terminal on Linux and in PowerShell on Windows; there is no installer app and no App Store or Microsoft Store listing.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Linux',
            'How to get it': '[One-line terminal installer](https://amirhusain.com/software/kindi/), x86-64 with Docker',
          },
          {
            Option: 'Windows 10 and 11',
            'How to get it': 'One PowerShell line (sets up WSL2 and Docker) or the [native package](https://github.com/ahtx/kindi/releases/tag/v1.2.2), NVIDIA cards only',
          },
          {
            Option: 'Mac',
            'How to get it': 'Apple Silicon only, CPU engine, set up from a source clone (see the [install guide](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md))',
          },
          {
            Option: 'Price',
            'How to get it': 'Free for personal and non-commercial use; commercial license from $50 a year per system, checkout not open',
          },
          {
            Option: 'Website',
            'How to get it': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi), AGPL-3.0',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'Website notice only: [amirhusain.com/privacy](https://amirhusain.com/privacy/); no separate notice for the software was found',
          },
        ],
        note: 'The README says Kindi was developed on Ubuntu 24.04 with Docker. The v1.2.2 release also ships a Windows package of about 166 MB and a PDF guide.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Kindi needs a supported NVIDIA or AMD graphics card for its GPU engines; without one it falls back to a slower CPU engine.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'GPU',
            'What the sources say': 'NVIDIA from Kepler (compute capability 3.0) to RTX 50; AMD Radeon 780M, 840M and 8060S',
          },
          {
            Item: 'No GPU',
            'What the sources say': 'CPU engine on x86-64 CPUs and on Apple Silicon',
          },
          {
            Item: 'Operating system',
            'What the sources say': 'Linux x86-64; Windows 10 or 11 on x86-64 (not Windows on ARM); macOS on Apple Silicon',
          },
          {
            Item: 'Memory and disk',
            'What the sources say': '2B model: 4 GB RAM and about 1.5 GB disk; 27B model: about 14 GB free RAM and 19 GB disk',
          },
          {
            Item: 'Software',
            'What the sources say': 'Docker with the NVIDIA Container Toolkit, or CUDA 10.2 with Python 3.6; the Docker image needs about 4 GB more',
          },
          {
            Item: 'Driver',
            'What the sources say': 'Kepler cards need the NVIDIA 470 driver series',
          },
        ],
        note: 'The README publishes speed numbers only for the cards in its own tables, and the card must be free because Kindi fits the context to the free card memory.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The project page says no data is sent to the cloud, and the README says the server listens on 127.0.0.1 unless you change it.** To serve your network, the README says to set `host = 0.0.0.0` and an `api_key`. The installer downloads each model file from Hugging Face and checks its sha256 against a value in the script.',
          'The website has a card checker whose requests carry what you type, the matched card, a screen-width class, language, time zone and anonymous ids, according to its own notice; that concerns the website, not the software.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements, not audit results. PromptQuorum did not inspect Kindi\'s network traffic and found no telemetry setting in the README, which is not proof that none exists.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Owners of older or low-cost NVIDIA cards** who want to run models the README lists and can work in a terminal.',
          '**People who want a local OpenAI-compatible server** for chat apps or coding agents on a Linux box or a Windows PC with an NVIDIA card.',
          '**Hobbyists and researchers** who accept an AGPL-3.0 project from a named individual and check the license before any commercial use.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed.** The comparisons with llama.cpp and the "world\'s fastest" line are the maker\'s; PromptQuorum ran no benchmark.',
          '**Concurrency.** The README says concurrent requests queue (one at a time), while its release history mentions several requests at once; which holds for your setup is unconfirmed.',
          '**Commercial terms.** What counts as commercial use and how the project page and the license note fit together are not reconciled in the sources.',
          '**Privacy.** Local-only processing is the maker\'s statement; traffic was not inspected.',
          '**Model fit.** Whether a model that is not on the README list runs is unknown.',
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
            'Key difference': 'The engine Kindi\'s README benchmarks against',
          },
          {
            App: '[Ollama](/power-local-llm/ollama-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Runtime and manager with a desktop app',
          },
          {
            App: '[KoboldCpp](/power-local-llm/koboldcpp-review)',
            Platforms: 'Windows, Linux, Mac',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'llama.cpp wrapper with a built-in web UI',
          },
          {
            App: '[Strata](/power-local-llm/strata-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Runs large open models; app installers per system',
          },
        ],
        note: 'Compare each project\'s current license and platforms on its own page before choosing; none of these was tested against Kindi.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Kindi use the GPU on a Mac?',
            a: 'No. The install guide says there is no engine for Apple GPUs; on Apple Silicon the CPU engine runs Bonsai 2B, 4B and 9B, and the maker reports that his check passed on an M1 Pro with 16 GB.',
          },
          {
            q: 'Can I connect Open WebUI, LM Studio or Jan?',
            a: 'The README says to add an "OpenAI-compatible" connection with the address http://localhost:8093/v1 in Open WebUI, LM Studio, Jan or pi; the API key can be any text unless you set one.',
          },
          {
            q: 'Who makes Kindi and how do I contact the maker?',
            a: 'Amir Husain; the project page links his [contact form](https://amirhusain.com/contact/), and the repository takes bug reports and requires a contributor license agreement for submitted work.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kindi is a fast-moving open-source engine aimed at old and low-cost graphics cards, with a documented API server, published checks against llama.cpp and a release on the day this review was written. Against that, the license wording differs between the maker\'s site and repository, the Mac path is CPU only and set up from source, installation means running a downloaded script, and none of the speed claims was tested here. It suits people with a listed NVIDIA or AMD card who are comfortable in a terminal and use it personally; anyone planning commercial use should get the terms confirmed by the maker first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kindi project page](https://amirhusain.com/software/kindi/) — description, install commands, license and price statements, checked 25 December 2026.',
          '[Kindi on GitHub](https://github.com/ahtx/kindi) — README, requirements, limits and license, checked 25 December 2026.',
          '[Commercial license note](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — what the paid license covers.',
          '[Install guide](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) and [Windows guide](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — platforms, WSL2 and the Mac CPU engine.',
          '[v1.2.2 release](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — release date and assets.',
          '[Privacy notice](https://amirhusain.com/privacy/) — website notice.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the engine Kindi compares itself with.',
          '[Strata Review](/power-local-llm/strata-review) — another engine with local OpenAI-compatible APIs.',
          '[KoboldCpp Review](/power-local-llm/koboldcpp-review) — a llama.cpp wrapper with a built-in web UI.',
          '[Ollama Review](/power-local-llm/ollama-review) — a one-command local runtime.',
          '[Local AI Inference Engines Compared](/local-llms/local-ai-engines-compared) — the engines side by side.',
          '[Local LLM Run & Serve Compared](/power-local-llm/local-llm-run-serve-compared) — the category comparison for runtimes and servers.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Kindi Review: Is It Free for Work? Site and Repo Differ',
      description: 'Kindi review: a free AGPL-3.0 inference engine for older graphics cards. The license wording on the project page and in the repository, platform limits and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/kindi-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a local inference engine for older or low-cost graphics cards',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Kindi',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM inference',
        },
        {
          '@type': 'Thing',
          name: 'OpenAI-compatible API',
        },
        {
          '@type': 'Thing',
          name: 'AGPL-3.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/kindi-review',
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
          name: 'Kindi Review',
          item: 'https://www.promptquorum.com/power-local-llm/kindi-review',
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
    title: 'Kindi-Rezension: Gratis im Job? Website und Repo weichen ab',
    seoTitle: 'Kindi-Lizenz: Gratis im Job? Website und Repo weichen ab',
    intro: 'Kindi 1.2.2 ist eine Inferenz-Engine von Amir Husain, die offene Sprachmodelle auf günstigen Grafikkarten und CPUs ausführt und über eine OpenAI-kompatible API auf Ihrem eigenen Rechner bereitstellt. Diese Rezension stützt sich auf die [Projektseite](https://amirhusain.com/software/kindi/), das [GitHub-Repository](https://github.com/ahtx/kindi) und das Release v1.2.2, gelesen am 25. Dezember 2026; PromptQuorum hat Kindi weder installiert noch getestet.',
    metaDescription: 'Laut Kindi-Website brauchen Firmen eine Lizenz ab 50 $ pro System und Jahr, das GitHub-Repo nennt AGPL-3.0. Grenzen bei Mac, Windows und GPU, Alternativen.',
    twitterDescription: 'Laut Kindi-Website brauchen Firmen eine Lizenz ab 50 $ pro System und Jahr, das GitHub-Repo nennt AGPL-3.0. Grenzen bei Mac, Windows und GPU, Alternativen.',
    audience: 'Menschen mit einer älteren oder günstigen Grafikkarte, die wissen möchten, was Kindi braucht, welche Lizenzaussage für die berufliche Nutzung gilt, wie es sich installiert und welche Aussagen zu Tempo und Datenschutz die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kindi Rezension',
    targetKeywords: [
      'kindi rezension',
      'kindi inferenz-engine',
      'kindi lizenz',
      'kindi vs llama.cpp',
      'amir husain kindi',
      'lokale ki alte grafikkarte',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi (Version 1.2.2, veröffentlicht am 25. Dezember 2026) ist eine kostenlose Inferenz-Engine unter AGPL-3.0 für NVIDIA-, einige AMD- und CPU-Systeme, die über das Terminal installiert wird.** **Laut Projektseite braucht ein Unternehmen bei kommerzieller Nutzung eine kostenpflichtige Lizenz, während das Repository die Bezahllizenz an geschlossene Produkte und gehostete Dienste knüpft; lesen Sie daher beide Angaben, bevor Sie Kindi beruflich einsetzen.**',
    quickAnswerTop: {
      de: {
        question: 'Kann ich Kindi im Job kostenlos nutzen?',
        answer: 'Das hängt davon ab, welcher Aussage Sie folgen. Die Projektseite sagt, private und nicht kommerzielle Nutzung sei kostenlos und ein Unternehmen brauche bei kommerzieller Nutzung eine Lizenz ab 50 $ pro System und Jahr, der Checkout sei noch nicht geöffnet. Das Repository nennt AGPL-3.0 und fasst die Bezahllizenz enger. Fragen Sie den Hersteller, bevor Sie sich auf eine der beiden Lesarten verlassen.',
        bullets: [
          'Läuft unter Linux sowie unter Windows 10 oder 11 über WSL2 oder ein natives Paket.',
          'Auf dem Mac läuft nur die CPU-Engine.',
          'Stellt eine OpenAI-kompatible API auf 127.0.0.1 bereit, solange Sie die Adresse nicht ändern.',
          'Die Tempovergleiche mit llama.cpp stammen vom Hersteller selbst; PromptQuorum hat nichts gemessen.',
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
        label: 'Bevor Sie Kindi installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Kindi?',
        anchor: 'what-is-kindi',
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
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich Kindi eignet',
        anchor: 'who-should-use',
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
        label: 'Weiterführende Lektüre',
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
            text: 'Kindi ist eine Open-Source-Inferenz-Engine, die ausgewählte offene Sprachmodelle auf günstigen Grafikkarten und CPUs ausführt und über eine lokale OpenAI-kompatible API bereitstellt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie führen einen Installationsbefehl aus, Kindi wählt ein Modell-Setup für Ihre Grafikkarte und startet auf Ihrem Rechner einen Server, mit dem Chat-Apps und Coding-Agenten sprechen können, so der Hersteller.',
          },
        ],
        items: [
          'Pflege: v1.2.2 erschien am 25. Dezember 2026 und das Repository hatte am selben Tag Commits; eine Warnung vor einem veralteten Projekt entfällt.',
          'Lizenz: AGPL-3.0, dazu eine kostenpflichtige kommerzielle Lizenz des Herstellers; die Modelldateien tragen eigene Lizenzen.',
          'Hardware: NVIDIA-Karten von Kepler bis RTX 50, einige AMD-Radeon-Grafikeinheiten und x86-64-CPUs; Apple Silicon läuft nur auf der CPU.',
          'Installation: ein einzeiliger Terminal-Befehl unter Linux und in der Windows-PowerShell; ein Mac braucht ein Setup aus dem Quellcode.',
          'Hersteller: Amir Husain; die Projektseite liegt auf seiner persönlichen Website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die Projektseite, die README, den Lizenzhinweis, die Installationsanleitungen und das Release v1.2.2, gelesen am 25. Dezember 2026. Es gab keinen eigenen Test; Tempo und Antwortqualität sind daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Kindi installieren',
        content: '**Die Lizenzaussage von Kindi unterscheidet sich zwischen Projektseite und Repository, und ein Mac erhält nur eine CPU-Engine; prüfen Sie beides, bevor Sie beginnen.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Laut [Projektseite](https://amirhusain.com/software/kindi/) braucht ein Unternehmen bei kommerzieller Nutzung von Kindi eine kostenpflichtige Lizenz, während der [Lizenzhinweis](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) die Bezahllizenz an geschlossene Produkte und gehostete Dienste knüpft.',
          'Bekannte Grenze: Laut [Installationsanleitung](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) ist der Mac-Weg eine CPU-Engine für drei Bonsai-Modelle (2B, 4B, 9B), eingerichtet aus einem Quellcode-Klon; für Apple-GPUs gibt es keine Engine.',
          'Vorsicht: Beide Installationsbefehle laden ein Skript von der Website des Herstellers herunter und führen es aus; das Projekt veröffentlicht einen sha256-Wert und eine Trockenlauf-Option, damit Sie das Skript vorher lesen und prüfen können.',
          'Alternativen: [llama.cpp](/de/power-local-llm/llama-cpp-explained), [Ollama](/de/power-local-llm/ollama-review), [KoboldCpp](/de/power-local-llm/koboldcpp-review) oder [Strata](/de/power-local-llm/strata-review).',
          'Was diese Seite ergänzt: die Lizenzaussagen beider Quellen nebeneinander, die Plattformgrenzen an einer Stelle und die ungeprüften Angaben in einer Liste.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Kindi nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'Was ist Kindi?',
        content: [
          '**Kindi ist eine Inferenz-Engine, die ausgewählte offene Sprachmodelle auf günstigen Grafikkarten und CPUs ausführt und anderen Programmen über eine OpenAI-kompatible API bereitstellt.** Der Hersteller Amir Husain nennt sie auf der [Projektseite](https://amirhusain.com/software/kindi/) „die schnellste Software-Inferenz-Engine der Welt für günstige GPUs“; das ist die Aussage des Herstellers, PromptQuorum hat sie nicht gemessen.',
          'Die [README](https://github.com/ahtx/kindi) listet die unterstützten Modelle auf, darunter die ternären Bonsai-Modelle von Prism ML, Nemotron 3.5 Lightning, DeepSeek-V4.1-Flash, Qwen3.6-35B-A3B und Qwen3.8-Flash-Next, und sagt, die Greedy-Ausgabe von Kindi stimme bei derselben Modelldatei Token für Token mit llama.cpp überein. Der Server hat einen Prompt-Cache, Tool-Aufrufe, einen Denkmodus und spekulatives Decoding, und `kindi connect` schreibt die Einstellungen für Coding-Agenten wie OpenCode, Claude Code und Codex CLI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Kindi wird unter Linux im Terminal und unter Windows in der PowerShell installiert; es gibt weder eine Installer-App noch einen Eintrag im App Store oder Microsoft Store.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Linux',
            Bezug: '[Einzeiliger Terminal-Installer](https://amirhusain.com/software/kindi/), x86-64 mit Docker',
          },
          {
            Option: 'Windows 10 und 11',
            Bezug: 'Eine PowerShell-Zeile (richtet WSL2 und Docker ein) oder das [native Paket](https://github.com/ahtx/kindi/releases/tag/v1.2.2), nur NVIDIA-Karten',
          },
          {
            Option: 'Mac',
            Bezug: 'Nur Apple Silicon, CPU-Engine, eingerichtet aus einem Quellcode-Klon (siehe [Installationsanleitung](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md))',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos für private und nicht kommerzielle Nutzung; kommerzielle Lizenz ab 50 $ pro System und Jahr, Checkout nicht geöffnet',
          },
          {
            Option: 'Website',
            Bezug: '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/ahtx/kindi](https://github.com/ahtx/kindi), AGPL-3.0',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: 'Nur Website-Hinweis: [amirhusain.com/privacy](https://amirhusain.com/privacy/); eine eigene Erklärung für die Software wurde nicht gefunden',
          },
        ],
        note: 'Laut README wurde Kindi unter Ubuntu 24.04 mit Docker entwickelt. Das Release v1.2.2 enthält außerdem ein Windows-Paket von etwa 166 MB und eine PDF-Anleitung. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Für die GPU-Engines braucht Kindi eine unterstützte NVIDIA- oder AMD-Grafikkarte; ohne sie greift es auf eine langsamere CPU-Engine zurück.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'GPU',
            'Was die Quellen sagen': 'NVIDIA von Kepler (Compute Capability 3.0) bis RTX 50; AMD Radeon 780M, 840M und 8060S',
          },
          {
            Punkt: 'Ohne GPU',
            'Was die Quellen sagen': 'CPU-Engine auf x86-64-CPUs und auf Apple Silicon',
          },
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'Linux x86-64; Windows 10 oder 11 auf x86-64 (nicht Windows on ARM); macOS auf Apple Silicon',
          },
          {
            Punkt: 'Speicher und Platte',
            'Was die Quellen sagen': '2B-Modell: 4 GB RAM und etwa 1,5 GB Platz; 27B-Modell: etwa 14 GB freier RAM und 19 GB Platz',
          },
          {
            Punkt: 'Software',
            'Was die Quellen sagen': 'Docker mit dem NVIDIA Container Toolkit oder CUDA 10.2 mit Python 3.6; das Docker-Image braucht etwa 4 GB zusätzlich',
          },
          {
            Punkt: 'Treiber',
            'Was die Quellen sagen': 'Kepler-Karten brauchen die NVIDIA-Treiberreihe 470',
          },
        ],
        note: 'Die README nennt Tempozahlen nur für die Karten in ihren eigenen Tabellen, und die Karte muss frei sein, weil Kindi den Kontext an den freien Kartenspeicher anpasst.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projektseite werden keine Daten in die Cloud gesendet, und laut README lauscht der Server nur auf 127.0.0.1, solange Sie das nicht ändern.** Um das Netzwerk zu bedienen, sollen Sie laut README `host = 0.0.0.0` und einen `api_key` setzen. Der Installer lädt jede Modelldatei von Hugging Face und prüft ihren sha256-Wert gegen einen Wert im Skript.',
          'Die Website hat einen Karten-Check, dessen Anfragen laut eigenem Hinweis Ihre Eingabe, die erkannte Karte, eine Bildschirmbreiten-Klasse, Sprache, Zeitzone und anonyme IDs enthalten; das betrifft die Website, nicht die Software.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr von Kindi nicht untersucht und in der README keine Telemetrie-Einstellung gefunden, was kein Beweis dafür ist, dass es keine gibt.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Kindi eignet',
        items: [
          '**Besitzer älterer oder günstiger NVIDIA-Karten**, die die in der README genannten Modelle laufen lassen möchten und im Terminal arbeiten können.',
          '**Menschen, die einen lokalen OpenAI-kompatiblen Server wollen**, für Chat-Apps oder Coding-Agenten auf einem Linux-Rechner oder einem Windows-PC mit NVIDIA-Karte.',
          '**Hobbyanwender und Forschende**, die ein AGPL-3.0-Projekt einer namentlich genannten Einzelperson akzeptieren und vor jeder kommerziellen Nutzung die Lizenz prüfen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo.** Die Vergleiche mit llama.cpp und der Satz „schnellste der Welt“ stammen vom Hersteller; PromptQuorum hat keinen Benchmark ausgeführt.',
          '**Gleichzeitige Anfragen.** Die README sagt, gleichzeitige Anfragen würden in eine Warteschlange gestellt (eine zur Zeit), während die Release-Historie mehrere Anfragen gleichzeitig erwähnt; was für Ihr Setup gilt, ist unbestätigt.',
          '**Kommerzielle Bedingungen.** Was als kommerzielle Nutzung gilt und wie Projektseite und Lizenzhinweis zusammenpassen, klären die Quellen nicht.',
          '**Datenschutz.** Die rein lokale Verarbeitung ist die Aussage des Herstellers; der Datenverkehr wurde nicht untersucht.',
          '**Modellpassung.** Ob ein Modell läuft, das nicht auf der Liste der README steht, ist unbekannt.',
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
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[llama.cpp](/de/power-local-llm/llama-cpp-explained)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Die Engine, gegen die die README von Kindi vergleicht',
          },
          {
            App: '[Ollama](/de/power-local-llm/ollama-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Runtime und Manager mit Desktop-App',
          },
          {
            App: '[KoboldCpp](/de/power-local-llm/koboldcpp-review)',
            Plattformen: 'Windows, Linux, Mac',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wesentlicher Unterschied': 'llama.cpp-Hülle mit eingebauter Weboberfläche',
          },
          {
            App: '[Strata](/de/power-local-llm/strata-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Führt große offene Modelle aus; App-Installer je System',
          },
        ],
        note: 'Vergleichen Sie vor der Wahl Lizenz und Plattformen auf der jeweiligen Projektseite; keine dieser Apps wurde gegen Kindi getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Nutzt Kindi auf dem Mac die GPU?',
            a: 'Nein. Laut Installationsanleitung gibt es keine Engine für Apple-GPUs; auf Apple Silicon führt die CPU-Engine Bonsai 2B, 4B und 9B aus, und der Hersteller berichtet, sein Check sei auf einem M1 Pro mit 16 GB bestanden worden.',
          },
          {
            q: 'Kann ich Open WebUI, LM Studio oder Jan anbinden?',
            a: 'Laut README fügen Sie in Open WebUI, LM Studio, Jan oder pi eine „OpenAI-kompatible“ Verbindung mit der Adresse http://localhost:8093/v1 hinzu; der API-Schlüssel kann beliebiger Text sein, solange Sie keinen festlegen.',
          },
          {
            q: 'Wer steckt hinter Kindi und wie erreiche ich den Hersteller?',
            a: 'Amir Husain; die Projektseite verlinkt sein [Kontaktformular](https://amirhusain.com/contact/), und das Repository nimmt Fehlerberichte entgegen und verlangt für eingereichte Arbeit eine Contributor License Agreement.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Kindi ist eine schnell vorankommende Open-Source-Engine für alte und günstige Grafikkarten, mit dokumentiertem API-Server, veröffentlichten Vergleichen mit llama.cpp und einem Release am Tag dieser Rezension. Dagegen unterscheidet sich die Lizenzaussage zwischen Website und Repository des Herstellers, der Mac-Weg läuft nur auf der CPU und wird aus dem Quellcode eingerichtet, die Installation bedeutet, ein heruntergeladenes Skript auszuführen, und keine der Tempoangaben wurde hier getestet. Es eignet sich für Menschen mit einer genannten NVIDIA- oder AMD-Karte, die im Terminal zurechtkommen und es privat nutzen; wer eine kommerzielle Nutzung plant, sollte sich die Bedingungen vorher vom Hersteller bestätigen lassen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Kindi-Projektseite](https://amirhusain.com/software/kindi/) — Beschreibung, Installationsbefehle, Lizenz- und Preisangaben, geprüft am 25. Dezember 2026.',
          '[Kindi auf GitHub](https://github.com/ahtx/kindi) — README, Anforderungen, Grenzen und Lizenz, geprüft am 25. Dezember 2026.',
          '[Hinweis zur kommerziellen Lizenz](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — was die Bezahllizenz abdeckt.',
          '[Installationsanleitung](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) und [Windows-Anleitung](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — Plattformen, WSL2 und die CPU-Engine für den Mac.',
          '[Release v1.2.2](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — Veröffentlichungsdatum und Dateien.',
          '[Datenschutzhinweis](https://amirhusain.com/privacy/) — Hinweis zur Website.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained) — die Engine, mit der sich Kindi vergleicht.',
          '[Strata-Rezension](/de/power-local-llm/strata-review) — eine weitere Engine mit lokalen OpenAI-kompatiblen APIs.',
          '[KoboldCpp-Rezension](/de/power-local-llm/koboldcpp-review) — eine llama.cpp-Hülle mit eingebauter Weboberfläche.',
          '[Ollama-Rezension](/de/power-local-llm/ollama-review) — eine lokale Runtime mit einem Befehl.',
          '[Lokale KI-Inferenz-Engines im Vergleich](/de/local-llms/local-ai-engines-compared) — die Engines nebeneinander.',
          '[Lokale LLMs betreiben und bereitstellen im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — der Kategorievergleich für Runtimes und Server.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Reseña de Kindi: ¿gratis para el trabajo? Web y repo difieren',
    seoTitle: 'Licencia Kindi: ¿gratis en el trabajo? Web y repo difieren',
    intro: 'Kindi 1.2.2 es un motor de inferencia de Amir Husain que ejecuta modelos de lenguaje abiertos en tarjetas gráficas económicas y CPU y los sirve mediante una API compatible con OpenAI en tu propio equipo. Esta reseña se basa en la [página del proyecto](https://amirhusain.com/software/kindi/), el [repositorio de GitHub](https://github.com/ahtx/kindi) y su versión v1.2.2, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Kindi.',
    metaDescription: 'Según la web de Kindi, las empresas necesitan licencia de pago desde $50 al año por sistema; su repo dice AGPL-3.0. Límites en Mac, Windows y GPU.',
    twitterDescription: 'Según la web de Kindi, las empresas necesitan licencia de pago desde $50 al año por sistema; su repo dice AGPL-3.0. Límites en Mac, Windows y GPU.',
    audience: 'Personas con una tarjeta gráfica antigua o económica que quieren saber qué necesita Kindi, qué licencia se aplica al uso profesional, cómo se instala y qué afirmaciones sobre velocidad y privacidad dejan sin confirmar las fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Kindi',
    targetKeywords: [
      'reseña kindi',
      'kindi motor de inferencia',
      'licencia kindi',
      'kindi vs llama.cpp',
      'amir husain kindi',
      'ia local gpu antigua',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi (versión 1.2.2, publicada el 25 de diciembre de 2026) es un motor de inferencia gratuito con licencia AGPL-3.0 para equipos con NVIDIA, algunas AMD y solo CPU, que se instala desde la terminal.** **Su página del proyecto dice que una empresa que lo use comercialmente necesita una licencia de pago, mientras que el repositorio limita la licencia de pago a productos cerrados y servicios alojados; lee ambas antes de usarlo en el trabajo.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar Kindi gratis en el trabajo?',
        answer: 'Depende de qué afirmación sigas. La página del proyecto dice que el uso personal y no comercial es gratuito y que una empresa que use Kindi comercialmente necesita una licencia, desde $50 al año por sistema, con el pago aún sin abrir. El repositorio dice que Kindi es AGPL-3.0 y formula la licencia de pago de forma más estrecha. Pregunta al autor antes de fiarte de cualquiera de las dos lecturas.',
        bullets: [
          'Funciona en Linux y en Windows 10 u 11 mediante WSL2 o un paquete nativo.',
          'En un Mac usa solo el motor de CPU.',
          'Ofrece una API compatible con OpenAI en 127.0.0.1 mientras no cambies la dirección.',
          'Las comparaciones de velocidad con llama.cpp son del propio autor; PromptQuorum no midió nada.',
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
        label: 'Antes de instalar Kindi',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Kindi?',
        anchor: 'what-is-kindi',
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
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'Kindi es un motor de inferencia de código abierto que ejecuta modelos de lenguaje abiertos seleccionados en tarjetas gráficas económicas y CPU y los sirve mediante una API local compatible con OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Ejecutas un comando de instalación, Kindi elige una configuración de modelo para tu tarjeta gráfica y arranca en tu equipo un servidor con el que pueden hablar aplicaciones de chat y agentes de programación, según su autor.',
          },
        ],
        items: [
          'Mantenimiento: la v1.2.2 se publicó el 25 de diciembre de 2026 y el repositorio tuvo commits ese mismo día, así que no se aplica la advertencia de proyecto abandonado.',
          'Licencia: AGPL-3.0, con una licencia comercial de pago del autor; los archivos de modelo tienen sus propias licencias.',
          'Hardware: tarjetas NVIDIA de Kepler a RTX 50, algunos gráficos AMD Radeon y CPU x86-64; Apple Silicon funciona solo con la CPU.',
          'Instalación: un comando de una línea en la terminal de Linux y en PowerShell de Windows; un Mac necesita una configuración desde el código fuente.',
          'Autor: Amir Husain; la página del proyecto está en su web personal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en la página del proyecto, el README, la nota de licencia, las guías de instalación y la versión v1.2.2, consultados el 25 de diciembre de 2026. No hubo prueba propia, por lo que no se evalúan la velocidad ni la calidad de las respuestas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Kindi',
        content: '**La licencia de Kindi se describe de forma distinta en su página del proyecto y en su repositorio, y un Mac solo recibe un motor de CPU; revisa ambas cosas antes de empezar.**',
        items: [
          'Lo que no muestra una instalación rápida: según la [página del proyecto](https://amirhusain.com/software/kindi/), una empresa que use Kindi comercialmente necesita una licencia de pago, mientras que la [nota de licencia](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) limita la licencia de pago a productos cerrados y servicios alojados.',
          'Límite conocido: según la [guía de instalación](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md), en Mac se usa un motor de CPU para tres modelos Bonsai (2B, 4B, 9B), configurado desde un clon del código fuente, y no hay motor para las GPU de Apple.',
          'Cuidado: los dos comandos de instalación descargan y ejecutan un script desde el sitio del autor; el proyecto publica un valor sha256 y una opción de simulación para que puedas leer y comprobar el script antes.',
          'Alternativas: [llama.cpp](/es/power-local-llm/llama-cpp-explained), [Ollama](/es/power-local-llm/ollama-review), [KoboldCpp](/es/power-local-llm/koboldcpp-review) o [Strata](/es/power-local-llm/strata-review).',
          'Lo que añade esta página: las afirmaciones de licencia de ambas fuentes, una junto a otra, los límites por plataforma en un solo lugar y lo no verificado en una lista.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Kindi.',
      },
      overview: {
        id: 'what-is-kindi',
        title: '¿Qué es Kindi?',
        content: [
          '**Kindi es un motor de inferencia que ejecuta modelos de lenguaje abiertos seleccionados en tarjetas gráficas económicas y CPU y los sirve a otros programas mediante una API compatible con OpenAI.** Su autor, Amir Husain, lo describe en la [página del proyecto](https://amirhusain.com/software/kindi/) como «el motor de inferencia por software más rápido del mundo para GPU económicas»; es una afirmación del autor y PromptQuorum no la ha medido.',
          'El [README](https://github.com/ahtx/kindi) enumera los modelos compatibles, entre ellos los modelos ternarios Bonsai de Prism ML, Nemotron 3.5 Lightning, DeepSeek-V4.1-Flash, Qwen3.6-35B-A3B y Qwen3.8-Flash-Next, y dice que la salida voraz (greedy) de Kindi coincide token a token con la de llama.cpp para el mismo archivo de modelo. El servidor tiene caché de prompts, llamadas a herramientas, modo de razonamiento y decodificación especulativa, y `kindi connect` escribe la configuración para agentes de programación como OpenCode, Claude Code y Codex CLI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Kindi se instala desde la terminal en Linux y desde PowerShell en Windows; no hay una app instaladora ni ficha en App Store o Microsoft Store.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Linux',
            'Cómo obtenerlo': '[Instalador de una línea en la terminal](https://amirhusain.com/software/kindi/), x86-64 con Docker',
          },
          {
            'Opción': 'Windows 10 y 11',
            'Cómo obtenerlo': 'Una línea de PowerShell (configura WSL2 y Docker) o el [paquete nativo](https://github.com/ahtx/kindi/releases/tag/v1.2.2), solo tarjetas NVIDIA',
          },
          {
            'Opción': 'Mac',
            'Cómo obtenerlo': 'Solo Apple Silicon, motor de CPU, configurado desde un clon del código fuente (consulta la [guía de instalación](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md))',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis para uso personal y no comercial; licencia comercial desde $50 al año por sistema, pago aún sin abrir',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi), AGPL-3.0',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'Solo aviso del sitio web: [amirhusain.com/privacy](https://amirhusain.com/privacy/); no se encontró un aviso aparte para el software',
          },
        ],
        note: 'Según el README, Kindi se desarrolló en Ubuntu 24.04 con Docker. La versión v1.2.2 incluye además un paquete para Windows de unos 166 MB y una guía en PDF. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Para sus motores de GPU, Kindi necesita una tarjeta gráfica NVIDIA o AMD compatible; sin ella recurre a un motor de CPU más lento.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'GPU',
            'Lo que dicen las fuentes': 'NVIDIA desde Kepler (compute capability 3.0) hasta RTX 50; AMD Radeon 780M, 840M y 8060S',
          },
          {
            Elemento: 'Sin GPU',
            'Lo que dicen las fuentes': 'Motor de CPU en CPU x86-64 y en Apple Silicon',
          },
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'Linux x86-64; Windows 10 u 11 en x86-64 (no Windows en ARM); macOS en Apple Silicon',
          },
          {
            Elemento: 'Memoria y disco',
            'Lo que dicen las fuentes': 'Modelo 2B: 4 GB de RAM y unos 1.5 GB de disco; modelo 27B: unos 14 GB de RAM libre y 19 GB de disco',
          },
          {
            Elemento: 'Software',
            'Lo que dicen las fuentes': 'Docker con NVIDIA Container Toolkit, o CUDA 10.2 con Python 3.6; la imagen de Docker necesita unos 4 GB más',
          },
          {
            Elemento: 'Controlador',
            'Lo que dicen las fuentes': 'Las tarjetas Kepler necesitan la serie 470 del controlador NVIDIA',
          },
        ],
        note: 'El README publica cifras de velocidad solo para las tarjetas de sus propias tablas, y la tarjeta debe estar libre porque Kindi ajusta el contexto a la memoria libre de la tarjeta.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La página del proyecto dice que no se envían datos a la nube, y el README dice que el servidor escucha solo en 127.0.0.1 mientras no lo cambies.** Para servir a tu red, el README indica configurar `host = 0.0.0.0` y una `api_key`. El instalador descarga cada archivo de modelo desde Hugging Face y comprueba su sha256 con un valor del script.',
          'El sitio web tiene un comprobador de tarjetas cuyas peticiones incluyen lo que escribes, la tarjeta detectada, una clase de ancho de pantalla, idioma, zona horaria e identificadores anónimos, según su propio aviso; eso afecta al sitio web, no al software.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del autor, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red de Kindi y no encontró ningún ajuste de telemetría en el README, lo que no prueba que no exista.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de tarjetas NVIDIA antiguas o económicas** que quieran ejecutar los modelos del README y se manejen en la terminal.',
          '**Personas que quieren un servidor local compatible con OpenAI** para aplicaciones de chat o agentes de programación en un equipo Linux o un PC con Windows y tarjeta NVIDIA.',
          '**Aficionados e investigadores** que aceptan un proyecto AGPL-3.0 de una persona concreta y revisan la licencia antes de cualquier uso comercial.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad.** Las comparaciones con llama.cpp y la frase «el más rápido del mundo» son del autor; PromptQuorum no ejecutó ningún benchmark.',
          '**Concurrencia.** El README dice que las peticiones simultáneas hacen cola (una a la vez), mientras que su historial de versiones menciona varias peticiones a la vez; no está confirmado cuál se aplica a tu configuración.',
          '**Condiciones comerciales.** Qué cuenta como uso comercial y cómo encajan la página del proyecto y la nota de licencia no se aclara en las fuentes.',
          '**Privacidad.** El procesamiento solo local es una afirmación del autor; no se inspeccionó el tráfico.',
          '**Compatibilidad de modelos.** Se desconoce si funciona un modelo que no figura en la lista del README.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[llama.cpp](/es/power-local-llm/llama-cpp-explained)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'El motor con el que se compara el README de Kindi',
          },
          {
            App: '[Ollama](/es/power-local-llm/ollama-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Runtime y gestor con app de escritorio',
          },
          {
            App: '[KoboldCpp](/es/power-local-llm/koboldcpp-review)',
            Plataformas: 'Windows, Linux, Mac',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Envoltorio de llama.cpp con interfaz web integrada',
          },
          {
            App: '[Strata](/es/power-local-llm/strata-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Ejecuta modelos abiertos grandes; instaladores por sistema',
          },
        ],
        note: 'Compara la licencia y las plataformas actuales en la página de cada proyecto antes de elegir; ninguna de estas apps se probó frente a Kindi.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Kindi usa la GPU en un Mac?',
            a: 'No. La guía de instalación dice que no hay motor para las GPU de Apple; en Apple Silicon el motor de CPU ejecuta Bonsai 2B, 4B y 9B, y el autor indica que su comprobación se superó en un M1 Pro con 16 GB.',
          },
          {
            q: '¿Puedo conectar Open WebUI, LM Studio o Jan?',
            a: 'Según el README, en Open WebUI, LM Studio, Jan o pi se añade una conexión «compatible con OpenAI» con la dirección http://localhost:8093/v1; la clave de API puede ser cualquier texto salvo que definas una.',
          },
          {
            q: '¿Quién hace Kindi y cómo contacto con el autor?',
            a: 'Amir Husain; la página del proyecto enlaza su [formulario de contacto](https://amirhusain.com/contact/), y el repositorio admite informes de errores y exige un acuerdo de licencia de colaborador para el trabajo enviado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Kindi es un motor de código abierto que avanza deprisa, pensado para tarjetas gráficas antiguas y económicas, con un servidor de API documentado, comparaciones publicadas con llama.cpp y una versión el mismo día en que se escribió esta reseña. En contra, la licencia se describe de forma distinta en la web y en el repositorio del autor, el camino en Mac es solo de CPU y se configura desde el código fuente, instalar significa ejecutar un script descargado y ninguna de las afirmaciones de velocidad se probó aquí. Encaja con quien tenga una tarjeta NVIDIA o AMD de la lista, se maneje en la terminal y lo use a título personal; quien piense en un uso comercial debería pedir antes al autor que confirme las condiciones.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página del proyecto Kindi](https://amirhusain.com/software/kindi/) — descripción, comandos de instalación, licencia y precio, consultada el 25 de diciembre de 2026.',
          '[Kindi en GitHub](https://github.com/ahtx/kindi) — README, requisitos, límites y licencia, consultado el 25 de diciembre de 2026.',
          '[Nota de licencia comercial](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — qué cubre la licencia de pago.',
          '[Guía de instalación](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) y [guía de Windows](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — plataformas, WSL2 y el motor de CPU para Mac.',
          '[Versión v1.2.2](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — fecha de publicación y archivos.',
          '[Aviso de privacidad](https://amirhusain.com/privacy/) — aviso del sitio web.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained) — el motor con el que se compara Kindi.',
          '[Reseña de Strata](/es/power-local-llm/strata-review) — otro motor con API locales compatibles con OpenAI.',
          '[Reseña de KoboldCpp](/es/power-local-llm/koboldcpp-review) — un envoltorio de llama.cpp con interfaz web integrada.',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime local de un solo comando.',
          '[Motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared) — los motores uno junto a otro.',
          '[Ejecutar y servir LLM locales: comparativa](/es/power-local-llm/local-llm-run-serve-compared) — la comparativa de la categoría de runtimes y servidores.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Test de Kindi : gratuit au travail ? Site et dépôt diffèrent',
    seoTitle: 'Licence Kindi : gratuit au travail ? Sources divergentes',
    intro: 'Kindi 1.2.2 est un moteur d’inférence d’Amir Husain qui exécute des modèles de langage ouverts sur des cartes graphiques d’entrée de gamme et des processeurs, et les sert via une API compatible OpenAI sur votre propre ordinateur. Cet article s’appuie sur la [page du projet](https://amirhusain.com/software/kindi/), le [dépôt GitHub](https://github.com/ahtx/kindi) et sa version v1.2.2, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Kindi.',
    metaDescription: 'Le site de Kindi demande une licence payante aux entreprises dès 50 $ par an et par système ; le dépôt indique AGPL-3.0. Limites Mac, Windows, GPU.',
    twitterDescription: 'Le site de Kindi demande une licence payante aux entreprises dès 50 $ par an et par système ; le dépôt indique AGPL-3.0. Limites Mac, Windows, GPU.',
    audience: 'Les personnes disposant d’une carte graphique ancienne ou économique qui veulent savoir ce que demande Kindi, quelle mention de licence s’applique à un usage professionnel, comment l’installer et quelles affirmations sur la vitesse et la confidentialité les sources laissent sans confirmation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Kindi',
    targetKeywords: [
      'test kindi',
      'kindi moteur d’inférence',
      'licence kindi',
      'kindi vs llama.cpp',
      'amir husain kindi',
      'ia locale ancienne carte graphique',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi (version 1.2.2, publiée le 25 décembre 2026) est un moteur d’inférence gratuit sous licence AGPL-3.0 pour des configurations NVIDIA, certaines AMD et processeur seul, installé depuis un terminal.** **Sa page de projet indique qu’une entreprise qui l’utilise commercialement a besoin d’une licence payante, alors que le dépôt réserve la licence payante aux produits fermés et aux services hébergés : lisez les deux avant de l’utiliser au travail.**',
    quickAnswerTop: {
      fr: {
        question: 'Puis-je utiliser Kindi gratuitement au travail ?',
        answer: 'Cela dépend de l’affirmation que vous suivez. La page du projet dit que l’usage personnel et non commercial est gratuit et qu’une entreprise qui utilise Kindi commercialement a besoin d’une licence, dès 50 $ par an et par système, la caisse n’étant pas encore ouverte. Le dépôt indique que Kindi est sous AGPL-3.0 et formule la licence payante de façon plus étroite. Interrogez l’auteur avant de vous fier à l’une ou l’autre lecture.',
        bullets: [
          'Fonctionne sous Linux, et sous Windows 10 ou 11 via WSL2 ou un paquet natif.',
          'Sur Mac, seul le moteur CPU est utilisé.',
          'Fournit une API compatible OpenAI sur 127.0.0.1 tant que vous ne changez pas l’adresse.',
          'Les comparaisons de vitesse avec llama.cpp viennent de l’auteur ; PromptQuorum n’a rien mesuré.',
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
        label: 'Avant d’installer Kindi',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Kindi ?',
        anchor: 'what-is-kindi',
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
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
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
            text: 'Kindi est un moteur d’inférence open source qui exécute des modèles de langage ouverts choisis sur des cartes graphiques d’entrée de gamme et des processeurs, et les sert via une API locale compatible OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lancez une commande d’installation, Kindi choisit une configuration de modèle pour votre carte graphique et démarre sur votre ordinateur un serveur auquel des applications de chat et des agents de code peuvent se connecter, selon son auteur.',
          },
        ],
        items: [
          'Maintenance : la v1.2.2 est sortie le 25 décembre 2026 et le dépôt a reçu des commits le même jour ; aucun avertissement de projet abandonné ne s’applique.',
          'Licence : AGPL-3.0, avec une licence commerciale payante proposée par l’auteur ; les fichiers de modèle ont leurs propres licences.',
          'Matériel : cartes NVIDIA de Kepler à RTX 50, certains graphiques AMD Radeon et processeurs x86-64 ; Apple Silicon fonctionne sur le CPU uniquement.',
          'Installation : une commande d’une ligne sous Linux et dans PowerShell sous Windows ; un Mac demande une installation depuis les sources.',
          'Auteur : Amir Husain ; la page du projet se trouve sur son site personnel.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet article s’appuie sur la page du projet, le README, la note de licence, les guides d’installation et la version v1.2.2, consultés le 25 décembre 2026. Aucun test n’a été réalisé : la vitesse et la qualité des réponses ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Kindi',
        content: '**La licence de Kindi n’est pas décrite de la même façon sur sa page de projet et dans son dépôt, et un Mac n’a droit qu’à un moteur CPU : vérifiez les deux avant de commencer.**',
        items: [
          'Ce que l’installation rapide ne montre pas : selon la [page du projet](https://amirhusain.com/software/kindi/), une entreprise qui utilise Kindi commercialement a besoin d’une licence payante, alors que la [note de licence](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) réserve la licence payante aux produits fermés et aux services hébergés.',
          'Limite connue : selon le [guide d’installation](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md), la voie Mac est un moteur CPU pour trois modèles Bonsai (2B, 4B, 9B), mis en place depuis un clone des sources, et il n’existe pas de moteur pour les GPU Apple.',
          'Prudence : les deux commandes d’installation téléchargent et exécutent un script du site de l’auteur ; le projet publie une valeur sha256 et une option de simulation pour lire et vérifier le script au préalable.',
          'Alternatives : [llama.cpp](/fr/power-local-llm/llama-cpp-explained), [Ollama](/fr/power-local-llm/ollama-review), [KoboldCpp](/fr/power-local-llm/koboldcpp-review) ou [Strata](/fr/power-local-llm/strata-review).',
          'Ce que cette page apporte : les mentions de licence des deux sources côte à côte, les limites par plateforme au même endroit et les points non vérifiés dans une seule liste.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Kindi.',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'Qu’est-ce que Kindi ?',
        content: [
          '**Kindi est un moteur d’inférence qui exécute des modèles de langage ouverts choisis sur des cartes graphiques d’entrée de gamme et des processeurs, et les sert à d’autres programmes via une API compatible OpenAI.** Son auteur, Amir Husain, le présente sur la [page du projet](https://amirhusain.com/software/kindi/) comme « le moteur d’inférence logiciel le plus rapide du monde pour les GPU d’entrée de gamme » ; c’est l’affirmation de l’auteur et PromptQuorum ne l’a pas mesurée.',
          'Le [README](https://github.com/ahtx/kindi) liste les modèles pris en charge, dont les modèles ternaires Bonsai de Prism ML, Nemotron 3.5 Lightning, DeepSeek-V4.1-Flash, Qwen3.6-35B-A3B et Qwen3.8-Flash-Next, et indique que la sortie gloutonne (greedy) de Kindi correspond token pour token à celle de llama.cpp pour le même fichier de modèle. Le serveur dispose d’un cache de prompts, d’appels d’outils, d’un mode de réflexion et du décodage spéculatif, et `kindi connect` écrit la configuration d’agents de code comme OpenCode, Claude Code et Codex CLI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Kindi s’installe depuis un terminal sous Linux et depuis PowerShell sous Windows ; il n’existe ni application d’installation ni fiche sur l’App Store ou le Microsoft Store.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Linux',
            'Comment l’obtenir': '[Installateur d’une ligne dans le terminal](https://amirhusain.com/software/kindi/), x86-64 avec Docker',
          },
          {
            Option: 'Windows 10 et 11',
            'Comment l’obtenir': 'Une ligne PowerShell (installe WSL2 et Docker) ou le [paquet natif](https://github.com/ahtx/kindi/releases/tag/v1.2.2), cartes NVIDIA uniquement',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Apple Silicon uniquement, moteur CPU, mis en place depuis un clone des sources (voir le [guide d’installation](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md))',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit pour un usage personnel et non commercial ; licence commerciale dès 50 $ par an et par système, caisse non ouverte',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi), AGPL-3.0',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Avis du site web uniquement : [amirhusain.com/privacy](https://amirhusain.com/privacy/) ; aucun avis distinct pour le logiciel n’a été trouvé',
          },
        ],
        note: 'Selon le README, Kindi a été développé sous Ubuntu 24.04 avec Docker. La version v1.2.2 inclut aussi un paquet Windows d’environ 166 Mo et un guide PDF. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Pour ses moteurs GPU, Kindi demande une carte graphique NVIDIA ou AMD prise en charge ; sans elle, il se rabat sur un moteur CPU plus lent.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'GPU',
            'Ce que disent les sources': 'NVIDIA de Kepler (compute capability 3.0) à RTX 50 ; AMD Radeon 780M, 840M et 8060S',
          },
          {
            'Élément': 'Sans GPU',
            'Ce que disent les sources': 'Moteur CPU sur processeurs x86-64 et sur Apple Silicon',
          },
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Linux x86-64 ; Windows 10 ou 11 sur x86-64 (pas Windows sur ARM) ; macOS sur Apple Silicon',
          },
          {
            'Élément': 'Mémoire et disque',
            'Ce que disent les sources': 'Modèle 2B : 4 Go de RAM et environ 1.5 Go de disque ; modèle 27B : environ 14 Go de RAM libre et 19 Go de disque',
          },
          {
            'Élément': 'Logiciel',
            'Ce que disent les sources': 'Docker avec NVIDIA Container Toolkit, ou CUDA 10.2 avec Python 3.6 ; l’image Docker demande environ 4 Go de plus',
          },
          {
            'Élément': 'Pilote',
            'Ce que disent les sources': 'Les cartes Kepler demandent la série de pilotes NVIDIA 470',
          },
        ],
        note: 'Le README ne publie des chiffres de vitesse que pour les cartes de ses propres tableaux, et la carte doit être libre car Kindi adapte le contexte à la mémoire libre de la carte.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La page du projet dit qu’aucune donnée n’est envoyée vers le cloud, et le README indique que le serveur écoute sur 127.0.0.1 tant que vous ne changez rien.** Pour servir votre réseau, le README demande de définir `host = 0.0.0.0` et une `api_key`. L’installateur télécharge chaque fichier de modèle depuis Hugging Face et vérifie son sha256 par rapport à une valeur du script.',
          'Le site web comporte un vérificateur de carte dont les requêtes contiennent, selon son propre avis, ce que vous saisissez, la carte reconnue, une classe de largeur d’écran, la langue, le fuseau horaire et des identifiants anonymes ; cela concerne le site web, pas le logiciel.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’auteur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau de Kindi et n’a trouvé aucun réglage de télémétrie dans le README, ce qui ne prouve pas qu’il n’y en a pas.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires de cartes NVIDIA anciennes ou d’entrée de gamme** qui veulent exécuter les modèles listés dans le README et savent travailler dans un terminal.',
          '**Les personnes qui veulent un serveur local compatible OpenAI** pour des applications de chat ou des agents de code, sur une machine Linux ou un PC Windows avec carte NVIDIA.',
          '**Les amateurs et chercheurs** qui acceptent un projet AGPL-3.0 porté par une personne nommée et vérifient la licence avant tout usage commercial.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse.** Les comparaisons avec llama.cpp et la formule « le plus rapide du monde » viennent de l’auteur ; PromptQuorum n’a lancé aucun benchmark.',
          '**Requêtes simultanées.** Le README dit que les requêtes simultanées font la queue (une à la fois), tandis que son historique de versions mentionne plusieurs requêtes à la fois ; ce qui vaut pour votre configuration n’est pas confirmé.',
          '**Conditions commerciales.** Ce qui compte comme usage commercial et la façon dont la page du projet et la note de licence s’articulent ne sont pas clarifiés dans les sources.',
          '**Confidentialité.** Le traitement exclusivement local est une déclaration de l’auteur ; le trafic n’a pas été inspecté.',
          '**Compatibilité des modèles.** On ne sait pas si un modèle absent de la liste du README fonctionne.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[llama.cpp](/fr/power-local-llm/llama-cpp-explained)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Le moteur auquel le README de Kindi se compare',
          },
          {
            Appli: '[Ollama](/fr/power-local-llm/ollama-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Runtime et gestionnaire avec application de bureau',
          },
          {
            Appli: '[KoboldCpp](/fr/power-local-llm/koboldcpp-review)',
            Plateformes: 'Windows, Linux, Mac',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Surcouche de llama.cpp avec interface web intégrée',
          },
          {
            Appli: '[Strata](/fr/power-local-llm/strata-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Exécute de grands modèles ouverts ; installateurs par système',
          },
        ],
        note: 'Comparez la licence et les plateformes actuelles sur la page de chaque projet avant de choisir ; aucune de ces applications n’a été testée face à Kindi.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Kindi utilise-t-il le GPU sur un Mac ?',
            a: 'Non. Le guide d’installation indique qu’il n’existe pas de moteur pour les GPU Apple ; sur Apple Silicon, le moteur CPU exécute Bonsai 2B, 4B et 9B, et l’auteur indique que son contrôle a réussi sur un M1 Pro avec 16 Go.',
          },
          {
            q: 'Puis-je connecter Open WebUI, LM Studio ou Jan ?',
            a: 'Selon le README, dans Open WebUI, LM Studio, Jan ou pi, on ajoute une connexion « compatible OpenAI » avec l’adresse http://localhost:8093/v1 ; la clé d’API peut être n’importe quel texte tant que vous n’en définissez pas une.',
          },
          {
            q: 'Qui est derrière Kindi et comment contacter l’auteur ?',
            a: 'Amir Husain ; la page du projet renvoie vers son [formulaire de contact](https://amirhusain.com/contact/), et le dépôt accepte les rapports de bogues et exige un accord de licence de contributeur pour tout travail soumis.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kindi est un moteur open source qui avance vite, destiné aux cartes graphiques anciennes et d’entrée de gamme, avec un serveur d’API documenté, des comparaisons publiées avec llama.cpp et une version sortie le jour de la rédaction de cet article. En revanche, la licence est décrite différemment sur le site et dans le dépôt de l’auteur, la voie Mac se limite au CPU et s’installe depuis les sources, l’installation passe par un script téléchargé et aucune des affirmations de vitesse n’a été testée ici. Il convient à ceux qui possèdent une carte NVIDIA ou AMD listée, sont à l’aise dans un terminal et l’utilisent à titre personnel ; qui prévoit un usage commercial devrait d’abord faire confirmer les conditions par l’auteur.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page du projet Kindi](https://amirhusain.com/software/kindi/) — description, commandes d’installation, mentions de licence et de prix, consultée le 25 décembre 2026.',
          '[Kindi sur GitHub](https://github.com/ahtx/kindi) — README, prérequis, limites et licence, consultés le 25 décembre 2026.',
          '[Note de licence commerciale](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — ce que couvre la licence payante.',
          '[Guide d’installation](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) et [guide Windows](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — plateformes, WSL2 et moteur CPU pour Mac.',
          '[Version v1.2.2](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — date de publication et fichiers.',
          '[Avis de confidentialité](https://amirhusain.com/privacy/) — avis du site web.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) — le moteur auquel Kindi se compare.',
          '[Test de Strata](/fr/power-local-llm/strata-review) — un autre moteur avec des API locales compatibles OpenAI.',
          '[Test de KoboldCpp](/fr/power-local-llm/koboldcpp-review) — une surcouche de llama.cpp avec interface web intégrée.',
          '[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime local à une seule commande.',
          '[Moteurs d’inférence d’IA locale comparés](/fr/local-llms/local-ai-engines-compared) — les moteurs côte à côte.',
          '[Exécuter et servir des LLM locaux : comparatif](/fr/power-local-llm/local-llm-run-serve-compared) — le comparatif de la catégorie runtimes et serveurs.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Kindiレビュー：仕事で無料？サイトとリポジトリで記述が異なる',
    seoTitle: 'Kindiのライセンス：仕事で無料？サイトと食い違い',
    intro: 'Kindi 1.2.2は、Amir Husain氏が公開した推論エンジンで、オープンな言語モデルを低価格のグラフィックスカードやCPUで動かし、OpenAI互換APIとして自分のコンピューター上で提供します。本レビューは[プロジェクトページ](https://amirhusain.com/software/kindi/)、[GitHubリポジトリ](https://github.com/ahtx/kindi)、リリースv1.2.2を2026年12月25日に確認した内容に基づきます。PromptQuorumはKindiをインストールもテストもしていません。',
    metaDescription: 'Kindiのサイトは企業に年$50/システムからの有料ライセンスが必要と説明し、GitHubはAGPL-3.0と記載。Mac・Windows・GPUの制限と代替も解説。',
    twitterDescription: 'Kindiのサイトは企業に年$50/システムからの有料ライセンスが必要と説明し、GitHubはAGPL-3.0と記載。Mac・Windows・GPUの制限と代替も解説。',
    audience: '古い、または低価格のグラフィックスカードを持ち、Kindiに必要な環境、業務利用に当てはまるライセンスの記述、インストール方法、速度とプライバシーに関する説明のうち情報源が確認していない点を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kindi レビュー',
    targetKeywords: [
      'kindi レビュー',
      'kindi 推論エンジン',
      'kindi ライセンス',
      'kindi llama.cpp 比較',
      'amir husain kindi',
      'ローカルAI 古いGPU',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi（バージョン1.2.2、2026年12月25日公開）は、NVIDIA、一部のAMD、CPUで使える無料のAGPL-3.0推論エンジンで、ターミナルからインストールします。** **プロジェクトページは商用利用する企業には有料ライセンスが必要と説明していますが、リポジトリは有料ライセンスをクローズドな製品とホスト型サービスに結び付けています。仕事で使う前に両方を確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Kindiは仕事でも無料で使えますか？',
        answer: 'どちらの記述に従うかで変わります。プロジェクトページは、個人利用と非営利利用は無料で、Kindiを商用利用する企業にはライセンスが必要（年$50/システムから、決済はまだ開始前）としています。リポジトリはAGPL-3.0であり、有料ライセンスをより狭く説明しています。どちらかの読み方に頼る前に、作者に確認してください。',
        bullets: [
          'Linuxのほか、Windows 10/11でもWSL2またはネイティブパッケージで動作します。',
          'MacではCPUエンジンのみを使います。',
          'アドレスを変更しない限り、127.0.0.1でOpenAI互換APIを提供します。',
          'llama.cppとの速度比較は作者自身のものです。PromptQuorumは測定していません。',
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
        label: 'Kindiをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Kindiとは',
        anchor: 'what-is-kindi',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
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
            text: 'Kindiは、選ばれたオープンな言語モデルを低価格のグラフィックスカードやCPUで動かし、ローカルのOpenAI互換APIとして提供するオープンソースの推論エンジンです。',
          },
          {
            type: 'plain-terms',
            text: 'インストールコマンドを1つ実行すると、Kindiがお使いのグラフィックスカード向けのモデル構成を選び、チャットアプリやコーディングエージェントが接続できるサーバーをコンピューター上で起動する、と作者は説明しています。',
          },
        ],
        items: [
          '保守状況：v1.2.2は2026年12月25日に公開され、リポジトリにも同日のコミットがあるため、放置プロジェクトの警告は付きません。',
          'ライセンス：AGPL-3.0で、作者による有料の商用ライセンスもあります。モデルファイルにはそれぞれ別のライセンスがあります。',
          'ハードウェア：KeplerからRTX 50までのNVIDIAカード、一部のAMD Radeon、x86-64のCPU。Apple SiliconはCPUのみで動作します。',
          'インストール：LinuxとWindowsのPowerShellでは1行のコマンド。Macはソースからのセットアップが必要です。',
          '作者：Amir Husain氏。プロジェクトページは本人の個人サイト内にあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、プロジェクトページ、README、ライセンスの説明、インストールガイド、v1.2.2リリースを2026年12月25日に確認した内容に基づきます。独自のテストは行っていないため、速度と回答品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kindiをインストールする前に',
        content: '**Kindiのライセンスの説明はプロジェクトページとリポジトリで異なり、MacにはCPUエンジンしかありません。始める前に両方を確認してください。**',
        items: [
          'かんたん導入では分からないこと：[プロジェクトページ](https://amirhusain.com/software/kindi/)は、Kindiを商用利用する企業に有料ライセンスが必要としていますが、[ライセンスの説明](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md)は有料ライセンスをクローズドな製品とホスト型サービスに結び付けています。',
          '既知の制限：[インストールガイド](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)によると、Macでは3つのBonsaiモデル（2B、4B、9B）向けのCPUエンジンをソースのクローンからセットアップする形で、AppleのGPU向けエンジンはありません。',
          '注意点：2つのインストールコマンドはどちらも作者のサイトからスクリプトをダウンロードして実行します。プロジェクトはsha256の値とドライラン用オプションを公開しており、事前にスクリプトを読んで確認できます。',
          '代替候補：[llama.cpp](/ja/power-local-llm/llama-cpp-explained)、[Ollama](/ja/power-local-llm/ollama-review)、[KoboldCpp](/ja/power-local-llm/koboldcpp-review)、[Strata](/ja/power-local-llm/strata-review)。',
          'このページで分かること：両方の情報源のライセンス記述の並記、プラットフォームごとの制限、未確認の点を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認しました。PromptQuorumはKindiをインストール・テストしていません。',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'Kindiとは',
        content: [
          '**Kindiは、選ばれたオープンな言語モデルを低価格のグラフィックスカードやCPUで動かし、OpenAI互換APIとして他のプログラムに提供する推論エンジンです。** 作者のAmir Husain氏は[プロジェクトページ](https://amirhusain.com/software/kindi/)で「低価格GPU向けの世界最速のソフトウェア推論エンジン」と述べていますが、これは作者の主張であり、PromptQuorumは計測していません。',
          '[README](https://github.com/ahtx/kindi)は対応モデルを列挙しており、Prism MLの三値Bonsaiモデル、Nemotron 3.5 Lightning、DeepSeek-V4.1-Flash、Qwen3.6-35B-A3B、Qwen3.8-Flash-Nextなどが含まれます。同じモデルファイルであれば、Kindiのgreedy出力はllama.cppとトークン単位で一致すると説明しています。サーバーにはプロンプトキャッシュ、ツール呼び出し、思考モード、投機的デコーディングがあり、`kindi connect`はOpenCode、Claude Code、Codex CLIなどのコーディングエージェント向けの設定を書き込みます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**KindiはLinuxではターミナル、WindowsではPowerShellからインストールします。インストーラーアプリやApp Store・Microsoft Storeの掲載はありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Linux',
            '入手方法': '[1行のターミナルインストーラー](https://amirhusain.com/software/kindi/)、x86-64でDocker使用',
          },
          {
            '項目': 'Windows 10/11',
            '入手方法': 'PowerShellの1行（WSL2とDockerを設定）または[ネイティブパッケージ](https://github.com/ahtx/kindi/releases/tag/v1.2.2)、NVIDIAカードのみ',
          },
          {
            '項目': 'Mac',
            '入手方法': 'Apple Siliconのみ、CPUエンジン、ソースのクローンからセットアップ（[インストールガイド](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)参照）',
          },
          {
            '項目': '価格',
            '入手方法': '個人・非営利利用は無料。商用ライセンスは年$50/システムから、決済は開始前',
          },
          {
            '項目': 'ウェブサイト',
            '入手方法': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi)、AGPL-3.0',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': 'ウェブサイト向けの通知のみ：[amirhusain.com/privacy](https://amirhusain.com/privacy/)。ソフトウェア個別の通知は見つかりませんでした',
          },
        ],
        note: 'READMEによると、KindiはUbuntu 24.04とDockerで開発されました。v1.2.2リリースには約166 MBのWindowsパッケージとPDFガイドも含まれます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**KindiのGPUエンジンには対応するNVIDIAまたはAMDのグラフィックスカードが必要で、なければ遅いCPUエンジンに切り替わります。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'GPU',
            '情報源の記述': 'Kepler（compute capability 3.0）からRTX 50までのNVIDIA、AMD Radeon 780M・840M・8060S',
          },
          {
            '項目': 'GPUなし',
            '情報源の記述': 'x86-64のCPUとApple SiliconでCPUエンジン',
          },
          {
            '項目': 'OS',
            '情報源の記述': 'Linux x86-64、x86-64のWindows 10/11（ARM版Windowsは不可）、Apple SiliconのmacOS',
          },
          {
            '項目': 'メモリとディスク',
            '情報源の記述': '2Bモデル：RAM 4 GBとディスク約1.5 GB、27Bモデル：空きRAM約14 GBとディスク約19 GB',
          },
          {
            '項目': 'ソフトウェア',
            '情報源の記述': 'NVIDIA Container Toolkit付きのDocker、またはCUDA 10.2とPython 3.6。Dockerイメージにはさらに約4 GBが必要',
          },
          {
            '項目': 'ドライバー',
            '情報源の記述': 'KeplerカードにはNVIDIAドライバー470系列が必要',
          },
        ],
        note: 'READMEの速度の数値は自前の表に載っているカードのみで、Kindiは空いているカードメモリに合わせてコンテキストを調整するため、カードは空いている必要があります。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトページはデータをクラウドに送らないと説明し、READMEはアドレスを変更しない限りサーバーは127.0.0.1で待ち受けるとしています。** ネットワークに提供するには、READMEは`host = 0.0.0.0`と`api_key`の設定を指示しています。インストーラーは各モデルファイルをHugging Faceからダウンロードし、スクリプト内の値でsha256を確認します。',
          'ウェブサイトにはカード判定ツールがあり、その通知によると、リクエストには入力内容、判定されたカード、画面幅の区分、言語、タイムゾーン、匿名IDが含まれます。これはウェブサイトの話で、ソフトウェアのものではありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは作者の説明であり、監査結果ではありません。PromptQuorumはKindiのネットワーク通信を調べておらず、READMEにテレメトリー設定は見つかりませんでしたが、存在しないことの証明にはなりません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**古い、または低価格のNVIDIAカードの所有者**で、READMEに載っているモデルを動かしたく、ターミナル操作ができる方。',
          '**ローカルのOpenAI互換サーバーが欲しい方**。LinuxマシンまたはNVIDIAカード搭載のWindows PCで、チャットアプリやコーディングエージェントから使う場合。',
          '**趣味や研究で使う方**で、実名の個人が公開するAGPL-3.0プロジェクトを受け入れ、商用利用の前にライセンスを確認できる方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度。** llama.cppとの比較と「世界最速」という表現は作者のものです。PromptQuorumはベンチマークを実行していません。',
          '**同時リクエスト。** READMEは同時リクエストは待ち行列に入る（1つずつ）としていますが、リリース履歴には複数リクエストの同時処理への言及があります。お使いの環境でどちらが当てはまるかは未確認です。',
          '**商用条件。** 何が商用利用に当たるのか、プロジェクトページとライセンスの説明がどう整合するのかは、情報源では整理されていません。',
          '**プライバシー。** ローカルのみで処理するという点は作者の説明であり、通信は調べていません。',
          '**モデルの対応。** READMEの一覧にないモデルが動くかどうかは不明です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[llama.cpp](/ja/power-local-llm/llama-cpp-explained)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'KindiのREADMEが比較対象にしているエンジン',
          },
          {
            'アプリ': '[Ollama](/ja/power-local-llm/ollama-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'デスクトップアプリ付きのランタイム兼管理ツール',
          },
          {
            'アプリ': '[KoboldCpp](/ja/power-local-llm/koboldcpp-review)',
            '対応OS': 'Windows, Linux, Mac',
            '価格／ライセンス': '無料 / AGPL-3.0',
            '主な違い': '内蔵ウェブUI付きのllama.cppラッパー',
          },
          {
            'アプリ': '[Strata](/ja/power-local-llm/strata-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': '大規模なオープンモデルを実行、OSごとにインストーラー',
          },
        ],
        note: '選ぶ前に、各プロジェクトのページで最新のライセンスと対応OSを確認してください。これらのアプリをKindiと比較テストしてはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MacでKindiはGPUを使いますか？',
            a: 'いいえ。インストールガイドによればAppleのGPU向けエンジンはなく、Apple SiliconではCPUエンジンがBonsai 2B・4B・9Bを実行します。作者は、16 GBのM1 Proで検証に合格したと報告しています。',
          },
          {
            q: 'Open WebUI、LM Studio、Janは接続できますか？',
            a: 'READMEによると、Open WebUI、LM Studio、Jan、piで「OpenAI互換」接続を追加し、アドレスにhttp://localhost:8093/v1を指定します。APIキーは設定しない限り任意の文字列で構いません。',
          },
          {
            q: 'Kindiの作者は誰で、どう連絡できますか？',
            a: 'Amir Husain氏です。プロジェクトページに[問い合わせフォーム](https://amirhusain.com/contact/)があり、リポジトリはバグ報告を受け付け、提出物にはコントリビューターライセンス契約が必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Kindiは、古い低価格のグラフィックスカードを狙った急速に更新されるオープンソースのエンジンで、文書化されたAPIサーバー、llama.cppとの比較の公開、本レビュー作成日のリリースがあります。一方で、作者のサイトとリポジトリでライセンスの説明が異なり、MacはCPUのみでソースからのセットアップになり、インストールはダウンロードしたスクリプトの実行を伴い、速度に関する主張はここでは1つも検証していません。リストにあるNVIDIAまたはAMDのカードを持ち、ターミナルに慣れていて個人で使う人に向いています。商用利用を考えている場合は、先に作者に条件を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Kindiプロジェクトページ](https://amirhusain.com/software/kindi/) — 説明、インストールコマンド、ライセンスと価格の記述。2026年12月25日に確認。',
          '[GitHubのKindi](https://github.com/ahtx/kindi) — README、動作要件、制限、ライセンス。2026年12月25日に確認。',
          '[商用ライセンスの説明](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — 有料ライセンスの対象。',
          '[インストールガイド](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)と[Windowsガイド](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — 対応プラットフォーム、WSL2、MacのCPUエンジン。',
          '[v1.2.2リリース](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — 公開日とファイル。',
          '[プライバシー通知](https://amirhusain.com/privacy/) — ウェブサイトの通知。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[llama.cppの解説](/ja/power-local-llm/llama-cpp-explained) — Kindiが比較対象にしているエンジン。',
          '[Strataレビュー](/ja/power-local-llm/strata-review) — ローカルのOpenAI互換APIを持つ別のエンジン。',
          '[KoboldCppレビュー](/ja/power-local-llm/koboldcpp-review) — 内蔵ウェブUI付きのllama.cppラッパー。',
          '[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 1コマンドで使えるローカルのランタイム。',
          '[ローカルAI推論エンジンの比較](/ja/local-llms/local-ai-engines-compared) — エンジンを並べて比較。',
          '[ローカルLLMの実行とサーブの比較](/ja/power-local-llm/local-llm-run-serve-compared) — ランタイムとサーバーのカテゴリー比較。',
          '[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Análise do Kindi: grátis no trabalho? Site e repo divergem',
    seoTitle: 'Licença do Kindi: grátis no trabalho? Site e repo divergem',
    intro: 'O Kindi 1.2.2 é um motor de inferência de Amir Husain que executa modelos de linguagem abertos em placas de vídeo econômicas e CPUs e os serve por uma API compatível com a OpenAI no seu próprio computador. Esta análise se baseia na [página do projeto](https://amirhusain.com/software/kindi/), no [repositório do GitHub](https://github.com/ahtx/kindi) e na versão v1.2.2, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Kindi.',
    metaDescription: 'Segundo o site do Kindi, empresas precisam de licença paga desde US$ 50 por ano por sistema; o repo diz AGPL-3.0. Limites no Mac, Windows e GPU.',
    twitterDescription: 'Segundo o site do Kindi, empresas precisam de licença paga desde US$ 50 por ano por sistema; o repo diz AGPL-3.0. Limites no Mac, Windows e GPU.',
    audience: 'Pessoas com uma placa de vídeo antiga ou econômica que querem saber o que o Kindi exige, qual texto de licença vale para uso profissional, como ele se instala e quais afirmações sobre velocidade e privacidade as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Kindi',
    targetKeywords: [
      'análise kindi',
      'kindi motor de inferência',
      'licença kindi',
      'kindi vs llama.cpp',
      'amir husain kindi',
      'ia local placa de vídeo antiga',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Kindi (versão 1.2.2, lançada em 25 de dezembro de 2026) é um motor de inferência gratuito, sob AGPL-3.0, para configurações com NVIDIA, algumas AMD e só CPU, instalado pelo terminal.** **A página do projeto diz que uma empresa que o use comercialmente precisa de uma licença paga, enquanto o repositório limita a licença paga a produtos fechados e serviços hospedados; leia as duas antes de usá-lo no trabalho.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso usar o Kindi de graça no trabalho?',
        answer: 'Depende de qual afirmação você segue. A página do projeto diz que o uso pessoal e não comercial é gratuito e que uma empresa que use o Kindi comercialmente precisa de uma licença, a partir de US$ 50 por ano por sistema, com o checkout ainda fechado. O repositório diz que o Kindi é AGPL-3.0 e formula a licença paga de modo mais restrito. Pergunte ao autor antes de confiar em qualquer uma das leituras.',
        bullets: [
          'Roda no Linux e no Windows 10 ou 11 por WSL2 ou por um pacote nativo.',
          'No Mac usa só o motor de CPU.',
          'Serve uma API compatível com a OpenAI em 127.0.0.1, a menos que você mude o endereço.',
          'As comparações de velocidade com o llama.cpp são do próprio autor; a PromptQuorum não mediu nada.',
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
        label: 'Antes de instalar o Kindi',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Kindi?',
        anchor: 'what-is-kindi',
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
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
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
            text: 'O Kindi é um motor de inferência de código aberto que executa modelos de linguagem abertos selecionados em placas de vídeo econômicas e CPUs e os serve por uma API local compatível com a OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Você executa um comando de instalação, o Kindi escolhe uma configuração de modelo para a sua placa de vídeo e inicia no seu computador um servidor com o qual aplicativos de chat e agentes de programação podem conversar, segundo o autor.',
          },
        ],
        items: [
          'Manutenção: a v1.2.2 saiu em 25 de dezembro de 2026 e o repositório teve commits no mesmo dia, então não se aplica o aviso de projeto abandonado.',
          'Licença: AGPL-3.0, com uma licença comercial paga do autor; os arquivos de modelo têm licenças próprias.',
          'Hardware: placas NVIDIA de Kepler a RTX 50, alguns gráficos AMD Radeon e CPUs x86-64; o Apple Silicon roda só na CPU.',
          'Instalação: um comando de uma linha no terminal do Linux e no PowerShell do Windows; um Mac precisa de uma configuração a partir do código-fonte.',
          'Autor: Amir Husain; a página do projeto fica no site pessoal dele.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia na página do projeto, no README, na nota de licença, nos guias de instalação e na versão v1.2.2, consultados em 25 de dezembro de 2026. Não houve teste próprio, então velocidade e qualidade das respostas não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Kindi',
        content: '**O texto de licença do Kindi difere entre a página do projeto e o repositório, e o Mac recebe apenas um motor de CPU; confira as duas coisas antes de começar.**',
        items: [
          'O que a instalação rápida não mostra: segundo a [página do projeto](https://amirhusain.com/software/kindi/), uma empresa que use o Kindi comercialmente precisa de uma licença paga, enquanto a [nota de licença](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) limita a licença paga a produtos fechados e serviços hospedados.',
          'Limite conhecido: segundo o [guia de instalação](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md), o caminho no Mac é um motor de CPU para três modelos Bonsai (2B, 4B, 9B), configurado a partir de um clone do código-fonte, e não há motor para GPUs da Apple.',
          'Cuidado: os dois comandos de instalação baixam e executam um script do site do autor; o projeto publica um valor sha256 e uma opção de simulação para você ler e conferir o script antes.',
          'Alternativas: [llama.cpp](/pt/power-local-llm/llama-cpp-explained), [Ollama](/pt/power-local-llm/ollama-review), [KoboldCpp](/pt/power-local-llm/koboldcpp-review) ou [Strata](/pt/power-local-llm/strata-review).',
          'O que esta página acrescenta: o texto de licença das duas fontes lado a lado, os limites por plataforma em um só lugar e o que não foi verificado em uma única lista.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Kindi.',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'O que é o Kindi?',
        content: [
          '**O Kindi é um motor de inferência que executa modelos de linguagem abertos selecionados em placas de vídeo econômicas e CPUs e os serve a outros programas por uma API compatível com a OpenAI.** O autor, Amir Husain, o descreve na [página do projeto](https://amirhusain.com/software/kindi/) como «o motor de inferência por software mais rápido do mundo para GPUs econômicas»; é uma afirmação do autor e a PromptQuorum não a mediu.',
          'O [README](https://github.com/ahtx/kindi) lista os modelos compatíveis, entre eles os modelos ternários Bonsai da Prism ML, Nemotron 3.5 Lightning, DeepSeek-V4.1-Flash, Qwen3.6-35B-A3B e Qwen3.8-Flash-Next, e diz que a saída gulosa (greedy) do Kindi coincide token a token com a do llama.cpp para o mesmo arquivo de modelo. O servidor tem cache de prompts, chamadas de ferramentas, modo de raciocínio e decodificação especulativa, e `kindi connect` grava as configurações para agentes de programação como OpenCode, Claude Code e Codex CLI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Kindi é instalado pelo terminal no Linux e pelo PowerShell no Windows; não há aplicativo instalador nem página na App Store ou na Microsoft Store.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Linux',
            'Como obter': '[Instalador de uma linha no terminal](https://amirhusain.com/software/kindi/), x86-64 com Docker',
          },
          {
            'Opção': 'Windows 10 e 11',
            'Como obter': 'Uma linha de PowerShell (configura WSL2 e Docker) ou o [pacote nativo](https://github.com/ahtx/kindi/releases/tag/v1.2.2), só placas NVIDIA',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'Só Apple Silicon, motor de CPU, configurado a partir de um clone do código-fonte (veja o [guia de instalação](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md))',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis para uso pessoal e não comercial; licença comercial a partir de US$ 50 por ano por sistema, checkout fechado',
          },
          {
            'Opção': 'Site',
            'Como obter': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi), AGPL-3.0',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Apenas aviso do site: [amirhusain.com/privacy](https://amirhusain.com/privacy/); não foi encontrado aviso separado para o software',
          },
        ],
        note: 'Segundo o README, o Kindi foi desenvolvido no Ubuntu 24.04 com Docker. A versão v1.2.2 também traz um pacote para Windows de cerca de 166 MB e um guia em PDF. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Para os motores de GPU, o Kindi precisa de uma placa de vídeo NVIDIA ou AMD compatível; sem ela, recorre a um motor de CPU mais lento.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'GPU',
            'O que as fontes dizem': 'NVIDIA de Kepler (compute capability 3.0) a RTX 50; AMD Radeon 780M, 840M e 8060S',
          },
          {
            Item: 'Sem GPU',
            'O que as fontes dizem': 'Motor de CPU em CPUs x86-64 e no Apple Silicon',
          },
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'Linux x86-64; Windows 10 ou 11 em x86-64 (não Windows em ARM); macOS em Apple Silicon',
          },
          {
            Item: 'Memória e disco',
            'O que as fontes dizem': 'Modelo 2B: 4 GB de RAM e cerca de 1.5 GB de disco; modelo 27B: cerca de 14 GB de RAM livre e 19 GB de disco',
          },
          {
            Item: 'Software',
            'O que as fontes dizem': 'Docker com o NVIDIA Container Toolkit, ou CUDA 10.2 com Python 3.6; a imagem do Docker exige cerca de 4 GB a mais',
          },
          {
            Item: 'Driver',
            'O que as fontes dizem': 'Placas Kepler precisam da série 470 do driver NVIDIA',
          },
        ],
        note: 'O README publica números de velocidade só para as placas das suas próprias tabelas, e a placa precisa estar livre porque o Kindi ajusta o contexto à memória livre da placa.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A página do projeto diz que nenhum dado é enviado à nuvem, e o README diz que o servidor escuta em 127.0.0.1, a menos que você mude isso.** Para servir a sua rede, o README manda definir `host = 0.0.0.0` e uma `api_key`. O instalador baixa cada arquivo de modelo do Hugging Face e confere o sha256 com um valor no script.',
          'O site tem um verificador de placas cujas requisições levam, segundo o próprio aviso, o que você digita, a placa reconhecida, uma classe de largura de tela, idioma, fuso horário e identificadores anônimos; isso diz respeito ao site, não ao software.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do autor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do Kindi e não encontrou nenhuma configuração de telemetria no README, o que não prova que não exista.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de placas NVIDIA antigas ou econômicas** que querem rodar os modelos listados no README e se viram no terminal.',
          '**Quem quer um servidor local compatível com a OpenAI** para aplicativos de chat ou agentes de programação em uma máquina Linux ou em um PC com Windows e placa NVIDIA.',
          '**Entusiastas e pesquisadores** que aceitam um projeto AGPL-3.0 de uma pessoa identificada e conferem a licença antes de qualquer uso comercial.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade.** As comparações com o llama.cpp e a frase «o mais rápido do mundo» são do autor; a PromptQuorum não executou nenhum benchmark.',
          '**Concorrência.** O README diz que requisições simultâneas entram em fila (uma por vez), enquanto o histórico de versões menciona várias requisições ao mesmo tempo; qual vale para a sua configuração não está confirmado.',
          '**Condições comerciais.** O que conta como uso comercial e como a página do projeto e a nota de licença se encaixam não é esclarecido nas fontes.',
          '**Privacidade.** O processamento apenas local é uma declaração do autor; o tráfego não foi inspecionado.',
          '**Compatibilidade de modelos.** Não se sabe se roda um modelo que não está na lista do README.',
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
          'Diferença principal',
        ],
        rows: [
          {
            App: '[llama.cpp](/pt/power-local-llm/llama-cpp-explained)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'O motor com o qual o README do Kindi se compara',
          },
          {
            App: '[Ollama](/pt/power-local-llm/ollama-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Runtime e gerenciador com app de desktop',
          },
          {
            App: '[KoboldCpp](/pt/power-local-llm/koboldcpp-review)',
            Plataformas: 'Windows, Linux, Mac',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Camada sobre o llama.cpp com interface web embutida',
          },
          {
            App: '[Strata](/pt/power-local-llm/strata-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Executa grandes modelos abertos; instaladores por sistema',
          },
        ],
        note: 'Compare a licença e as plataformas atuais na página de cada projeto antes de escolher; nenhum destes apps foi testado contra o Kindi.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Kindi usa a GPU no Mac?',
            a: 'Não. O guia de instalação diz que não há motor para GPUs da Apple; no Apple Silicon, o motor de CPU executa Bonsai 2B, 4B e 9B, e o autor informa que a verificação passou em um M1 Pro com 16 GB.',
          },
          {
            q: 'Posso conectar Open WebUI, LM Studio ou Jan?',
            a: 'Segundo o README, no Open WebUI, LM Studio, Jan ou pi você adiciona uma conexão «compatível com a OpenAI» com o endereço http://localhost:8093/v1; a chave de API pode ser qualquer texto, a menos que você defina uma.',
          },
          {
            q: 'Quem faz o Kindi e como falo com o autor?',
            a: 'Amir Husain; a página do projeto aponta para o [formulário de contato](https://amirhusain.com/contact/), e o repositório aceita relatos de bugs e exige um acordo de licença de colaborador para trabalho enviado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Kindi é um motor de código aberto em rápida evolução, voltado a placas de vídeo antigas e econômicas, com servidor de API documentado, comparações publicadas com o llama.cpp e uma versão lançada no dia em que esta análise foi escrita. Em contrapartida, o texto de licença difere entre o site e o repositório do autor, o caminho no Mac é só de CPU e configurado a partir do código-fonte, instalar significa executar um script baixado e nenhuma das afirmações de velocidade foi testada aqui. Serve a quem tem uma placa NVIDIA ou AMD da lista, se vira no terminal e usa de forma pessoal; quem pretende uso comercial deve pedir antes ao autor que confirme as condições.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do projeto Kindi](https://amirhusain.com/software/kindi/) — descrição, comandos de instalação, licença e preço, consultada em 25 de dezembro de 2026.',
          '[Kindi no GitHub](https://github.com/ahtx/kindi) — README, requisitos, limites e licença, consultado em 25 de dezembro de 2026.',
          '[Nota de licença comercial](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — o que a licença paga cobre.',
          '[Guia de instalação](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) e [guia do Windows](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — plataformas, WSL2 e o motor de CPU para Mac.',
          '[Versão v1.2.2](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — data de lançamento e arquivos.',
          '[Aviso de privacidade](https://amirhusain.com/privacy/) — aviso do site.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained) — o motor com o qual o Kindi se compara.',
          '[Análise do Strata](/pt/power-local-llm/strata-review) — outro motor com APIs locais compatíveis com a OpenAI.',
          '[Análise do KoboldCpp](/pt/power-local-llm/koboldcpp-review) — uma camada sobre o llama.cpp com interface web embutida.',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime local de um só comando.',
          '[Motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared) — os motores lado a lado.',
          '[Executar e servir LLMs locais: comparativo](/pt/power-local-llm/local-llm-run-serve-compared) — o comparativo da categoria de runtimes e servidores.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة Kindi: هل هو مجاني للعمل؟ الموقع والمستودع يختلفان',
    seoTitle: 'ترخيص Kindi: مجاني للعمل؟ الموقع والمستودع يختلفان',
    intro: 'Kindi 1.2.2 محرك استدلال من تطوير Amir Husain يشغّل نماذج لغوية مفتوحة على بطاقات رسوميات منخفضة التكلفة وعلى المعالج، ويقدّمها عبر واجهة API متوافقة مع OpenAI على حاسوبك الخاص. تستند هذه المراجعة إلى [صفحة المشروع](https://amirhusain.com/software/kindi/) و[مستودع GitHub](https://github.com/ahtx/kindi) وإصدار v1.2.2، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Kindi أو اختباره.',
    metaDescription: 'يقول موقع Kindi إن الشركات تحتاج ترخيصًا مدفوعًا من 50 دولارًا سنويًا لكل نظام، بينما يذكر المستودع AGPL-3.0. حدود Mac وWindows وGPU والبدائل.',
    twitterDescription: 'يقول موقع Kindi إن الشركات تحتاج ترخيصًا مدفوعًا من 50 دولارًا سنويًا لكل نظام، بينما يذكر المستودع AGPL-3.0. حدود Mac وWindows وGPU والبدائل.',
    audience: 'أصحاب بطاقات الرسوميات القديمة أو منخفضة التكلفة الذين يريدون معرفة ما يتطلبه Kindi، وأي صياغة للترخيص تنطبق على الاستخدام المهني، وطريقة التثبيت، وأي ادعاءات عن السرعة والخصوصية تركتها المصادر دون تأكيد.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Kindi',
    targetKeywords: [
      'مراجعة kindi',
      'محرك استدلال kindi',
      'ترخيص kindi',
      'kindi مقابل llama.cpp',
      'amir husain kindi',
      'ذكاء اصطناعي محلي بطاقة رسوميات قديمة',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi (الإصدار 1.2.2، صدر في 25 ديسمبر 2026) محرك استدلال مجاني بترخيص AGPL-3.0 لأنظمة NVIDIA وبعض أنظمة AMD والمعالج وحده، ويُثبَّت من الطرفية.** **تقول صفحة المشروع إن الشركة التي تستخدمه تجاريًا تحتاج ترخيصًا مدفوعًا، بينما يقصر المستودع الترخيص المدفوع على المنتجات المغلقة والخدمات المستضافة، فاقرأ الصيغتين قبل استخدامه في العمل.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني استخدام Kindi في العمل مجانًا؟',
        answer: 'يتوقف الأمر على أي الصيغتين تتبع. تقول صفحة المشروع إن الاستخدام الشخصي وغير التجاري مجاني، وإن الشركة التي تستخدم Kindi تجاريًا تحتاج ترخيصًا يبدأ من 50 دولارًا سنويًا لكل نظام، وإن الدفع لم يُفتح بعد. ويقول المستودع إن Kindi بترخيص AGPL-3.0 ويصوغ الترخيص المدفوع بصورة أضيق. اسأل المطوّر قبل الاعتماد على أي من القراءتين.',
        bullets: [
          'يعمل على Linux، وعلى Windows 10 أو 11 عبر WSL2 أو حزمة أصلية.',
          'على Mac يستخدم محرك المعالج فقط.',
          'يقدّم واجهة API متوافقة مع OpenAI على 127.0.0.1 ما لم تغيّر العنوان.',
          'مقارنات السرعة مع llama.cpp من صنع المطوّر نفسه؛ ولم تقس PromptQuorum أي شيء.',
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
        label: 'قبل تثبيت Kindi',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Kindi؟',
        anchor: 'what-is-kindi',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'Kindi محرك استدلال مفتوح المصدر يشغّل نماذج لغوية مفتوحة مختارة على بطاقات رسوميات منخفضة التكلفة وعلى المعالج، ويقدّمها عبر واجهة API محلية متوافقة مع OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'تنفّذ أمر تثبيت واحدًا فيختار Kindi إعداد نموذج مناسبًا لبطاقتك ويشغّل على حاسوبك خادمًا يمكن لتطبيقات الدردشة ووكلاء البرمجة الاتصال به، بحسب مطوّره.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار v1.2.2 في 25 ديسمبر 2026 وسُجّلت في المستودع التزامات في اليوم نفسه، لذلك لا ينطبق تحذير المشروع المهجور.',
          'الترخيص: AGPL-3.0، مع ترخيص تجاري مدفوع من المطوّر؛ وملفات النماذج لها تراخيصها الخاصة.',
          'العتاد: بطاقات NVIDIA من Kepler إلى RTX 50 وبعض رسوميات AMD Radeon ومعالجات x86-64؛ ويعمل Apple Silicon على المعالج فقط.',
          'التثبيت: أمر من سطر واحد في طرفية Linux وفي PowerShell على Windows؛ أما Mac فيحتاج إعدادًا من الشيفرة المصدرية.',
          'المطوّر: Amir Husain؛ وصفحة المشروع على موقعه الشخصي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحة المشروع وملف README وملاحظة الترخيص وأدلة التثبيت وإصدار v1.2.2، وقد اطّلعنا عليها في 25 ديسمبر 2026. لم يُجرَ اختبار خاص بنا، لذلك لا نقيّم السرعة ولا جودة الإجابات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Kindi',
        content: '**تختلف صياغة ترخيص Kindi بين صفحة المشروع والمستودع، ولا يحصل Mac إلا على محرك المعالج، فتحقق من الأمرين قبل أن تبدأ.**',
        items: [
          'ما لا يظهره التثبيت السريع: تقول [صفحة المشروع](https://amirhusain.com/software/kindi/) إن الشركة التي تستخدم Kindi تجاريًا تحتاج ترخيصًا مدفوعًا، بينما تقصر [ملاحظة الترخيص](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) الترخيص المدفوع على المنتجات المغلقة والخدمات المستضافة.',
          'قيد معروف: وفق [دليل التثبيت](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) فإن مسار Mac هو محرك معالج لثلاثة نماذج Bonsai (2B و4B و9B)، يُعدّ من نسخة من الشيفرة المصدرية، ولا يوجد محرك لوحدات GPU من Apple.',
          'احذر: أمرا التثبيت كلاهما ينزّل سكربتًا من موقع المطوّر وينفّذه؛ ويوفّر المشروع قيمة sha256 وخيار تشغيل تجريبي لتقرأ السكربت وتتحقق منه أولًا.',
          'البدائل: [llama.cpp](/ar/power-local-llm/llama-cpp-explained) أو [Ollama](/ar/power-local-llm/ollama-review) أو [KoboldCpp](/ar/power-local-llm/koboldcpp-review) أو [Strata](/ar/power-local-llm/strata-review).',
          'ما تضيفه هذه الصفحة: صياغة الترخيص في المصدرين جنبًا إلى جنب، وقيود المنصات في مكان واحد، وما لم يُتحقق منه في قائمة واحدة.',
        ],
        note: 'اطّلعنا عليه في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Kindi أو اختباره.',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'ما هو Kindi؟',
        content: [
          '**Kindi محرك استدلال يشغّل نماذج لغوية مفتوحة مختارة على بطاقات رسوميات منخفضة التكلفة وعلى المعالج، ويقدّمها لبرامج أخرى عبر واجهة API متوافقة مع OpenAI.** يصفه مطوّره Amir Husain في [صفحة المشروع](https://amirhusain.com/software/kindi/) بأنه «أسرع محرك استدلال برمجي في العالم لوحدات GPU منخفضة التكلفة»؛ وهذا ادعاء المطوّر ولم تقسه PromptQuorum.',
          'يسرد [README](https://github.com/ahtx/kindi) النماذج المدعومة، ومنها نماذج Bonsai الثلاثية من Prism ML وNemotron 3.5 Lightning وDeepSeek-V4.1-Flash وQwen3.6-35B-A3B وQwen3.8-Flash-Next، ويقول إن مخرجات Kindi الجشعة (greedy) تطابق مخرجات llama.cpp رمزًا برمز لملف النموذج نفسه. وللخادم ذاكرة مؤقتة للمطالبات واستدعاءات أدوات ووضع تفكير وفك ترميز تخمينيّ، ويكتب الأمر `kindi connect` إعدادات وكلاء البرمجة مثل OpenCode وClaude Code وCodex CLI.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يُثبَّت Kindi من الطرفية على Linux ومن PowerShell على Windows؛ ولا يوجد تطبيق مثبّت ولا صفحة في App Store أو Microsoft Store.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '[مثبّت بسطر واحد في الطرفية](https://amirhusain.com/software/kindi/)، x86-64 مع Docker',
          },
          {
            'الخيار': 'Windows 10 و11',
            'طريقة الحصول': 'سطر PowerShell واحد (يُعدّ WSL2 وDocker) أو [الحزمة الأصلية](https://github.com/ahtx/kindi/releases/tag/v1.2.2)، لبطاقات NVIDIA فقط',
          },
          {
            'الخيار': 'Mac',
            'طريقة الحصول': 'Apple Silicon فقط، محرك المعالج، يُعدّ من نسخة من الشيفرة المصدرية (راجع [دليل التثبيت](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md))',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني للاستخدام الشخصي وغير التجاري؛ ترخيص تجاري يبدأ من $50 سنويًا لكل نظام، والدفع غير مفتوح',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi)، AGPL-3.0',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'إشعار الموقع فقط: [amirhusain.com/privacy](https://amirhusain.com/privacy/)؛ ولم نجد إشعارًا منفصلًا للبرنامج',
          },
        ],
        note: 'يقول README إن Kindi طُوّر على Ubuntu 24.04 مع Docker. ويتضمن إصدار v1.2.2 أيضًا حزمة Windows بحجم نحو 166 MB ودليلًا بصيغة PDF.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Kindi في محركات GPU إلى بطاقة رسوميات NVIDIA أو AMD مدعومة؛ وبدونها يلجأ إلى محرك معالج أبطأ.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'GPU',
            'ما تقوله المصادر': 'NVIDIA من Kepler (compute capability 3.0) إلى RTX 50؛ وAMD Radeon 780M و840M و8060S',
          },
          {
            'البند': 'بدون GPU',
            'ما تقوله المصادر': 'محرك المعالج على معالجات x86-64 وعلى Apple Silicon',
          },
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Linux x86-64؛ وWindows 10 أو 11 على x86-64 (وليس Windows على ARM)؛ وmacOS على Apple Silicon',
          },
          {
            'البند': 'الذاكرة والقرص',
            'ما تقوله المصادر': 'نموذج 2B: ذاكرة 4 GB ونحو 1.5 GB من القرص؛ نموذج 27B: نحو 14 GB من الذاكرة الحرة و19 GB من القرص',
          },
          {
            'البند': 'البرمجيات',
            'ما تقوله المصادر': 'Docker مع NVIDIA Container Toolkit، أو CUDA 10.2 مع Python 3.6؛ وتحتاج صورة Docker إلى نحو 4 GB إضافية',
          },
          {
            'البند': 'برنامج التشغيل',
            'ما تقوله المصادر': 'تحتاج بطاقات Kepler إلى سلسلة برنامج تشغيل NVIDIA 470',
          },
        ],
        note: 'ينشر README أرقام السرعة للبطاقات الواردة في جداوله فقط، ويجب أن تكون البطاقة خالية لأن Kindi يلائم السياق مع ذاكرة البطاقة الحرة.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول صفحة المشروع إنه لا تُرسل بيانات إلى السحابة، ويقول README إن الخادم يستمع على 127.0.0.1 ما لم تغيّر ذلك.** ولخدمة شبكتك يطلب README ضبط `host = 0.0.0.0` و`api_key`. وينزّل المثبّت كل ملف نموذج من Hugging Face ويتحقق من sha256 مقابل قيمة داخل السكربت.',
          'للموقع أداة لفحص البطاقات تحمل طلباتها، بحسب إشعارها الخاص، ما تكتبه والبطاقة المطابقة وفئة عرض الشاشة واللغة والمنطقة الزمنية ومعرّفات مجهولة؛ وهذا يخص الموقع لا البرنامج.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة الخاصة بـ Kindi ولم تجد إعداد قياس عن بعد في README، وهذا لا يثبت عدم وجوده.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب بطاقات NVIDIA القديمة أو منخفضة التكلفة** الذين يريدون تشغيل النماذج المذكورة في README ويجيدون العمل في الطرفية.',
          '**من يريدون خادمًا محليًا متوافقًا مع OpenAI** لتطبيقات الدردشة أو وكلاء البرمجة على جهاز Linux أو حاسوب Windows ببطاقة NVIDIA.',
          '**الهواة والباحثون** الذين يقبلون مشروع AGPL-3.0 من شخص معروف بالاسم ويتحققون من الترخيص قبل أي استخدام تجاري.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة.** مقارنات llama.cpp وعبارة «الأسرع في العالم» من المطوّر؛ ولم تُجرِ PromptQuorum أي اختبار أداء.',
          '**الطلبات المتزامنة.** يقول README إن الطلبات المتزامنة تنتظر في طابور (واحد في كل مرة)، بينما يذكر سجل الإصدارات عدة طلبات في وقت واحد؛ وأيهما ينطبق على إعدادك غير مؤكد.',
          '**الشروط التجارية.** ما يُعدّ استخدامًا تجاريًا وكيف تنسجم صفحة المشروع مع ملاحظة الترخيص لا توضحه المصادر.',
          '**الخصوصية.** المعالجة المحلية وحدها تصريح من المطوّر؛ ولم تُفحص حركة الشبكة.',
          '**ملاءمة النموذج.** لا نعرف إن كان نموذج غير وارد في قائمة README يعمل.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[llama.cpp](/ar/power-local-llm/llama-cpp-explained)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'المحرك الذي يقارن به README الخاص بـ Kindi نفسه',
          },
          {
            'التطبيق': '[Ollama](/ar/power-local-llm/ollama-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'بيئة تشغيل ومدير مع تطبيق سطح مكتب',
          },
          {
            'التطبيق': '[KoboldCpp](/ar/power-local-llm/koboldcpp-review)',
            'المنصات': 'Windows, Linux, Mac',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'غلاف لـ llama.cpp مع واجهة ويب مدمجة',
          },
          {
            'التطبيق': '[Strata](/ar/power-local-llm/strata-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'يشغّل نماذج مفتوحة كبيرة؛ ومثبّتات لكل نظام',
          },
        ],
        note: 'قارن الترخيص والمنصات الحالية في صفحة كل مشروع قبل الاختيار؛ لم يُختبر أي من هذه التطبيقات مقابل Kindi.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستخدم Kindi وحدة GPU على Mac؟',
            a: 'لا. يقول دليل التثبيت إنه لا يوجد محرك لوحدات GPU من Apple؛ وعلى Apple Silicon يشغّل محرك المعالج نماذج Bonsai 2B و4B و9B، ويذكر المطوّر أن فحصه نجح على M1 Pro بذاكرة 16 GB.',
          },
          {
            q: 'هل يمكنني ربط Open WebUI أو LM Studio أو Jan؟',
            a: 'وفق README تضيف في Open WebUI أو LM Studio أو Jan أو pi اتصالًا «متوافقًا مع OpenAI» بالعنوان http://localhost:8093/v1؛ ويمكن أن يكون مفتاح API أي نص ما لم تضبط مفتاحًا.',
          },
          {
            q: 'من يصنع Kindi وكيف أتواصل مع المطوّر؟',
            a: 'Amir Husain؛ وتربط صفحة المشروع بـ[نموذج التواصل](https://amirhusain.com/contact/) الخاص به، ويقبل المستودع تقارير الأخطاء ويشترط اتفاقية ترخيص للمساهمين على الأعمال المقدَّمة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Kindi محرك مفتوح المصدر سريع التطور موجّه لبطاقات الرسوميات القديمة ومنخفضة التكلفة، وله خادم API موثّق ومقارنات منشورة مع llama.cpp وإصدار صدر يوم كتابة هذه المراجعة. في المقابل، تختلف صياغة الترخيص بين موقع المطوّر ومستودعه، ومسار Mac يعتمد على المعالج فقط ويُعدّ من الشيفرة المصدرية، والتثبيت يعني تشغيل سكربت منزَّل، ولم تُختبر هنا أي من ادعاءات السرعة. يناسب من يملك بطاقة NVIDIA أو AMD من القائمة ويرتاح للطرفية ويستخدمه شخصيًا؛ ومن يخطط لاستخدام تجاري عليه أن يطلب من المطوّر تأكيد الشروط أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة مشروع Kindi](https://amirhusain.com/software/kindi/) — الوصف وأوامر التثبيت وتصريحات الترخيص والسعر، اطّلعنا عليها في 25 ديسمبر 2026.',
          '[Kindi على GitHub](https://github.com/ahtx/kindi) — README والمتطلبات والقيود والترخيص، اطّلعنا عليه في 25 ديسمبر 2026.',
          '[ملاحظة الترخيص التجاري](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — ما يغطيه الترخيص المدفوع.',
          '[دليل التثبيت](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) و[دليل Windows](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — المنصات وWSL2 ومحرك المعالج لـ Mac.',
          '[إصدار v1.2.2](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — تاريخ الإصدار والملفات.',
          '[إشعار الخصوصية](https://amirhusain.com/privacy/) — إشعار الموقع.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — المحرك الذي يقارن Kindi نفسه به.',
          '[مراجعة Strata](/ar/power-local-llm/strata-review) — محرك آخر بواجهات API محلية متوافقة مع OpenAI.',
          '[مراجعة KoboldCpp](/ar/power-local-llm/koboldcpp-review) — غلاف لـ llama.cpp مع واجهة ويب مدمجة.',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل محلية بأمر واحد.',
          '[مقارنة محركات الاستدلال المحلية للذكاء الاصطناعي](/ar/local-llms/local-ai-engines-compared) — المحركات جنبًا إلى جنب.',
          '[مقارنة تشغيل نماذج LLM المحلية وخدمتها](/ar/power-local-llm/local-llm-run-serve-compared) — مقارنة فئة بيئات التشغيل والخوادم.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Kindi 评测：工作中能免费用吗？官网与仓库说法不同',
    seoTitle: 'Kindi 许可证：工作中免费吗？官网与仓库不同',
    intro: 'Kindi 1.2.2 是 Amir Husain 开发的推理引擎，可在低价显卡和 CPU 上运行开放语言模型，并在你自己的电脑上通过兼容 OpenAI 的 API 提供服务。本评测依据[项目页面](https://amirhusain.com/software/kindi/)、[GitHub 仓库](https://github.com/ahtx/kindi)及其 v1.2.2 版本，查阅于 2026 年 12 月 25 日；PromptQuorum 未安装或测试 Kindi。',
    metaDescription: 'Kindi 官网称企业需购买许可证，每系统每年 $50 起；GitHub 仓库则写明 AGPL-3.0。含 Mac、Windows 与 GPU 的限制及替代方案。',
    twitterDescription: 'Kindi 官网称企业需购买许可证，每系统每年 $50 起；GitHub 仓库则写明 AGPL-3.0。含 Mac、Windows 与 GPU 的限制及替代方案。',
    audience: '拥有旧款或低价显卡、想了解 Kindi 需要什么、工作用途适用哪种许可证表述、如何安装，以及来源未能确认哪些速度和隐私说法的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kindi 评测',
    targetKeywords: [
      'kindi 评测',
      'kindi 推理引擎',
      'kindi 许可证',
      'kindi 对比 llama.cpp',
      'amir husain kindi',
      '本地AI 旧显卡',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi（1.2.2 版，2026 年 12 月 25 日发布）是免费的 AGPL-3.0 推理引擎，适用于 NVIDIA、部分 AMD 和纯 CPU 环境，通过终端安装。** **其项目页面称商业使用的公司需要付费许可证，而仓库则把付费许可证限定于闭源产品和托管服务，因此在工作中使用前请把两处都读一遍。**',
    quickAnswerTop: {
      zh: {
        question: '在工作中可以免费使用 Kindi 吗？',
        answer: '这取决于你采信哪一种说法。项目页面称个人和非商业使用免费，商业使用 Kindi 的公司需要许可证，每系统每年 $50 起，付款入口尚未开放。仓库则写明 Kindi 采用 AGPL-3.0，并对付费许可证作了更窄的表述。在依赖任何一种理解之前，请先向作者确认。',
        bullets: [
          '可在 Linux 上运行，也可在 Windows 10 或 11 上通过 WSL2 或原生安装包运行。',
          '在 Mac 上只使用 CPU 引擎。',
          '除非你修改地址，否则在 127.0.0.1 上提供兼容 OpenAI 的 API。',
          '与 llama.cpp 的速度对比出自作者本人；PromptQuorum 没有测量任何数据。',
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
        label: '安装 Kindi 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Kindi 是什么？',
        anchor: 'what-is-kindi',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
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
            text: 'Kindi 是一款开源推理引擎，可在低价显卡和 CPU 上运行选定的开放语言模型，并通过本地兼容 OpenAI 的 API 提供服务。',
          },
          {
            type: 'plain-terms',
            text: '据作者介绍，你只需运行一条安装命令，Kindi 就会为你的显卡选择模型配置，并在你的电脑上启动一个服务器，供聊天应用和编程代理连接。',
          },
        ],
        items: [
          '维护情况：v1.2.2 于 2026 年 12 月 25 日发布，仓库当天也有提交，因此不适用项目停更警告。',
          '许可证：AGPL-3.0，作者另提供付费商业许可证；模型文件各有自己的许可证。',
          '硬件：从 Kepler 到 RTX 50 的 NVIDIA 显卡、部分 AMD Radeon 显卡和 x86-64 CPU；Apple Silicon 只能用 CPU。',
          '安装：Linux 终端和 Windows PowerShell 各一行命令；Mac 需要从源码配置。',
          '作者：Amir Husain；项目页面位于他的个人网站上。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据项目页面、README、许可证说明、安装指南和 v1.2.2 版本，查阅于 2026 年 12 月 25 日。未进行自行测试，因此不评估速度和回答质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Kindi 之前',
        content: '**Kindi 的许可证表述在项目页面和仓库之间不一致，Mac 也只有 CPU 引擎，开始之前请先核对这两点。**',
        items: [
          '快速安装时看不到的内容：[项目页面](https://amirhusain.com/software/kindi/)称商业使用 Kindi 的公司需要付费许可证，而[许可证说明](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md)把付费许可证限定于闭源产品和托管服务。',
          '已知限制：据[安装指南](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)，Mac 上是面向三个 Bonsai 模型（2B、4B、9B）的 CPU 引擎，需要从源码克隆配置，且没有面向 Apple GPU 的引擎。',
          '注意：两条安装命令都会从作者网站下载并运行脚本；项目公布了 sha256 值和试运行选项，可以先阅读并核对脚本。',
          '替代方案：[llama.cpp](/zh/power-local-llm/llama-cpp-explained)、[Ollama](/zh/power-local-llm/ollama-review)、[KoboldCpp](/zh/power-local-llm/koboldcpp-review) 或 [Strata](/zh/power-local-llm/strata-review)。',
          '本页的补充：把两处来源的许可证表述并排列出，把各平台的限制汇总在一处，并把未核实的内容列成一张清单。',
        ],
        note: '查阅日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 Kindi。',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'Kindi 是什么？',
        content: [
          '**Kindi 是一款推理引擎，可在低价显卡和 CPU 上运行选定的开放语言模型，并通过兼容 OpenAI 的 API 提供给其他程序使用。** 作者 Amir Husain 在[项目页面](https://amirhusain.com/software/kindi/)上称其为“面向低价 GPU 的全球最快软件推理引擎”；这是作者的说法，PromptQuorum 未测量。',
          '[README](https://github.com/ahtx/kindi) 列出了支持的模型，包括 Prism ML 的三值 Bonsai 模型、Nemotron 3.5 Lightning、DeepSeek-V4.1-Flash、Qwen3.6-35B-A3B 和 Qwen3.8-Flash-Next，并称对同一个模型文件，Kindi 的贪心输出与 llama.cpp 逐 token 一致。服务器带有提示缓存、工具调用、思考模式和推测解码，`kindi connect` 会为 OpenCode、Claude Code、Codex CLI 等编程代理写入配置。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Kindi 在 Linux 上通过终端安装，在 Windows 上通过 PowerShell 安装；没有安装器应用，也没有 App Store 或 Microsoft Store 页面。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Linux',
            '获取方式': '[一行终端安装命令](https://amirhusain.com/software/kindi/)，x86-64，需要 Docker',
          },
          {
            '选项': 'Windows 10 和 11',
            '获取方式': '一行 PowerShell（配置 WSL2 和 Docker），或[原生安装包](https://github.com/ahtx/kindi/releases/tag/v1.2.2)，仅限 NVIDIA 显卡',
          },
          {
            '选项': 'Mac',
            '获取方式': '仅限 Apple Silicon，CPU 引擎，从源码克隆配置（见[安装指南](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)）',
          },
          {
            '选项': '价格',
            '获取方式': '个人和非商业使用免费；商业许可证每系统每年 $50 起，付款入口未开放',
          },
          {
            '选项': '网站',
            '获取方式': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi)，AGPL-3.0',
          },
          {
            '选项': '隐私政策',
            '获取方式': '仅有网站通知：[amirhusain.com/privacy](https://amirhusain.com/privacy/)；未找到针对软件的单独通知',
          },
        ],
        note: '据 README，Kindi 是在 Ubuntu 24.04 和 Docker 上开发的。v1.2.2 版本还提供约 166 MB 的 Windows 安装包和一份 PDF 指南。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**Kindi 的 GPU 引擎需要受支持的 NVIDIA 或 AMD 显卡；没有时会退回到较慢的 CPU 引擎。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'GPU',
            '来源说明': '从 Kepler（compute capability 3.0）到 RTX 50 的 NVIDIA；AMD Radeon 780M、840M 和 8060S',
          },
          {
            '项目': '无 GPU',
            '来源说明': 'x86-64 CPU 和 Apple Silicon 上的 CPU 引擎',
          },
          {
            '项目': '操作系统',
            '来源说明': 'Linux x86-64；x86-64 上的 Windows 10 或 11（不支持 Windows on ARM）；Apple Silicon 上的 macOS',
          },
          {
            '项目': '内存与磁盘',
            '来源说明': '2B 模型：4 GB 内存和约 1.5 GB 磁盘；27B 模型：约 14 GB 空闲内存和约 19 GB 磁盘',
          },
          {
            '项目': '软件',
            '来源说明': '带 NVIDIA Container Toolkit 的 Docker，或 CUDA 10.2 加 Python 3.6；Docker 镜像另需约 4 GB',
          },
          {
            '项目': '驱动',
            '来源说明': 'Kepler 显卡需要 NVIDIA 470 系列驱动',
          },
        ],
        note: 'README 只给出了自己表格中那些显卡的速度数字，而且显卡必须空闲，因为 Kindi 会根据空闲显存调整上下文长度。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目页面称不会向云端发送数据，README 称除非你修改，服务器只监听 127.0.0.1。** 若要向网络提供服务，README 要求设置 `host = 0.0.0.0` 和 `api_key`。安装器会从 Hugging Face 下载每个模型文件，并用脚本中的值校验其 sha256。',
          '网站上有一个显卡检测工具，据其自身说明，请求会带上你输入的内容、匹配到的显卡、屏幕宽度档位、语言、时区和匿名 ID；这涉及的是网站，而不是软件。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是作者的说法，而不是审计结果。PromptQuorum 未检查 Kindi 的网络流量，在 README 中也没有找到遥测设置，但这不能证明不存在。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有旧款或低价 NVIDIA 显卡的用户**，想运行 README 中列出的模型，并且会用终端。',
          '**想要本地兼容 OpenAI 服务器的人**，用于 Linux 主机或配有 NVIDIA 显卡的 Windows 电脑上的聊天应用或编程代理。',
          '**爱好者和研究者**，能接受署名个人发布的 AGPL-3.0 项目，并在任何商业使用之前核对许可证。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度。** 与 llama.cpp 的对比和“全球最快”的说法出自作者；PromptQuorum 未运行任何基准测试。',
          '**并发。** README 称并发请求会排队（一次一个），而其版本历史提到可同时处理多个请求；哪种适用于你的配置，尚未确认。',
          '**商业条款。** 什么算商业使用，以及项目页面与许可证说明如何衔接，来源中没有厘清。',
          '**隐私。** 仅在本地处理是作者的说法；未检查网络流量。',
          '**模型适配。** README 列表之外的模型能否运行，不得而知。',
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
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': 'Kindi 的 README 用来对比的引擎',
          },
          {
            '应用': '[Ollama](/zh/power-local-llm/ollama-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带桌面应用的运行时与管理器',
          },
          {
            '应用': '[KoboldCpp](/zh/power-local-llm/koboldcpp-review)',
            '平台': 'Windows, Linux, Mac',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '带内置网页界面的 llama.cpp 封装',
          },
          {
            '应用': '[Strata](/zh/power-local-llm/strata-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '运行大型开放模型；各系统有安装包',
          },
        ],
        note: '选择之前请在各项目自己的页面核对当前的许可证和平台；这些应用都没有与 Kindi 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Kindi 在 Mac 上会使用 GPU 吗？',
            a: '不会。安装指南称没有面向 Apple GPU 的引擎；在 Apple Silicon 上由 CPU 引擎运行 Bonsai 2B、4B 和 9B，作者称其校验已在 16 GB 的 M1 Pro 上通过。',
          },
          {
            q: '可以连接 Open WebUI、LM Studio 或 Jan 吗？',
            a: '据 README，在 Open WebUI、LM Studio、Jan 或 pi 中添加“兼容 OpenAI”的连接，地址填 http://localhost:8093/v1；除非你自行设置，API 密钥可以填任意文本。',
          },
          {
            q: 'Kindi 是谁做的？如何联系作者？',
            a: 'Amir Husain；项目页面链接了他的[联系表单](https://amirhusain.com/contact/)，仓库接受错误报告，并要求提交的代码签署贡献者许可协议。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Kindi 是一款更新很快的开源引擎，面向旧款和低价显卡，带有文档齐全的 API 服务器、与 llama.cpp 的公开对比，并在本评测撰写当天发布了新版本。但是，作者的网站和仓库对许可证的表述不同，Mac 路线只有 CPU 且要从源码配置，安装意味着运行下载的脚本，而速度方面的说法在这里一项也没有测试。它适合拥有列表内 NVIDIA 或 AMD 显卡、习惯终端且个人使用的人；计划商业使用的人，应先请作者确认条款。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Kindi 项目页面](https://amirhusain.com/software/kindi/) — 介绍、安装命令、许可证和价格说明，查阅于 2026 年 12 月 25 日。',
          '[GitHub 上的 Kindi](https://github.com/ahtx/kindi) — README、系统要求、限制和许可证，查阅于 2026 年 12 月 25 日。',
          '[商业许可证说明](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — 付费许可证涵盖的范围。',
          '[安装指南](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)和 [Windows 指南](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — 平台、WSL2 以及 Mac 的 CPU 引擎。',
          '[v1.2.2 版本](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — 发布日期和文件。',
          '[隐私通知](https://amirhusain.com/privacy/) — 网站通知。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained) — Kindi 用来对比的引擎。',
          '[Strata 评测](/zh/power-local-llm/strata-review) — 另一款带本地兼容 OpenAI API 的引擎。',
          '[KoboldCpp 评测](/zh/power-local-llm/koboldcpp-review) — 带内置网页界面的 llama.cpp 封装。',
          '[Ollama 评测](/zh/power-local-llm/ollama-review) — 一条命令即可使用的本地运行时。',
          '[本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared) — 各引擎并排比较。',
          '[本地 LLM 运行与服务对比](/zh/power-local-llm/local-llm-run-serve-compared) — 运行时与服务器类别的对比。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'Kindi 리뷰: 업무에 무료일까? 사이트와 저장소가 다릅니다',
    seoTitle: 'Kindi 라이선스: 업무에 무료? 사이트와 저장소 불일치',
    intro: 'Kindi 1.2.2는 Amir Husain이 만든 추론 엔진으로, 오픈 언어 모델을 저가 그래픽 카드와 CPU에서 실행하고 내 컴퓨터에서 OpenAI 호환 API로 제공합니다. 이 리뷰는 [프로젝트 페이지](https://amirhusain.com/software/kindi/), [GitHub 저장소](https://github.com/ahtx/kindi), v1.2.2 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 하며, PromptQuorum은 Kindi를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Kindi 사이트는 기업에 시스템당 연 $50부터의 유료 라이선스가 필요하다고 하고, GitHub 저장소는 AGPL-3.0이라고 합니다. Mac·Windows·GPU 제한과 대안을 정리했습니다.',
    twitterDescription: 'Kindi 사이트는 기업에 시스템당 연 $50부터의 유료 라이선스가 필요하다고 하고, GitHub 저장소는 AGPL-3.0이라고 합니다. Mac·Windows·GPU 제한과 대안을 정리했습니다.',
    audience: '오래되었거나 저가인 그래픽 카드를 가진 분 중 Kindi에 필요한 사양, 업무 사용에 적용되는 라이선스 설명, 설치 방법, 속도와 개인정보에 관한 주장 중 출처가 확인하지 못한 부분을 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kindi 리뷰',
    targetKeywords: [
      'kindi 리뷰',
      'kindi 추론 엔진',
      'kindi 라이선스',
      'kindi llama.cpp 비교',
      'amir husain kindi',
      '로컬 AI 구형 GPU',
      'kindi mac',
    ],
    current_models_mentioned: [
      'Bonsai',
      'Nemotron',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'AMD Radeon',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kindi(버전 1.2.2, 2026년 12월 25일 공개)는 NVIDIA, 일부 AMD, CPU 환경에서 쓸 수 있는 무료 AGPL-3.0 추론 엔진이며 터미널에서 설치합니다.** **프로젝트 페이지는 상업적으로 쓰는 기업에 유료 라이선스가 필요하다고 하지만, 저장소는 유료 라이선스를 비공개 제품과 호스팅 서비스에 한정하므로 업무에 쓰기 전에 두 설명을 모두 읽으십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Kindi를 업무에서 무료로 써도 될까요?',
        answer: '어느 설명을 따르느냐에 따라 다릅니다. 프로젝트 페이지는 개인 및 비상업적 사용은 무료이고 Kindi를 상업적으로 쓰는 기업에는 시스템당 연 $50부터의 라이선스가 필요하며 결제는 아직 열리지 않았다고 합니다. 저장소는 Kindi가 AGPL-3.0이며 유료 라이선스를 더 좁게 설명한다고 합니다. 어느 쪽 해석에든 의존하기 전에 제작자에게 문의하십시오.',
        bullets: [
          'Linux에서 실행되며, Windows 10 또는 11에서는 WSL2 또는 네이티브 패키지로 실행됩니다.',
          'Mac에서는 CPU 엔진만 사용합니다.',
          '주소를 바꾸지 않는 한 127.0.0.1에서 OpenAI 호환 API를 제공합니다.',
          'llama.cpp와의 속도 비교는 제작자 본인의 것이며, PromptQuorum은 아무것도 측정하지 않았습니다.',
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
        label: 'Kindi를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Kindi란?',
        anchor: 'what-is-kindi',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합',
        anchor: 'who-should-use',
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
            text: 'Kindi는 선별된 오픈 언어 모델을 저가 그래픽 카드와 CPU에서 실행하고 로컬 OpenAI 호환 API로 제공하는 오픈소스 추론 엔진입니다.',
          },
          {
            type: 'plain-terms',
            text: '제작자에 따르면 설치 명령을 한 번 실행하면 Kindi가 그래픽 카드에 맞는 모델 구성을 고르고, 채팅 앱과 코딩 에이전트가 연결할 수 있는 서버를 컴퓨터에서 시작합니다.',
          },
        ],
        items: [
          '유지 관리: v1.2.2는 2026년 12월 25일에 공개되었고 저장소에도 같은 날 커밋이 있어 방치 프로젝트 경고는 해당되지 않습니다.',
          '라이선스: AGPL-3.0이며 제작자의 유료 상업용 라이선스가 따로 있습니다. 모델 파일에는 각자의 라이선스가 있습니다.',
          '하드웨어: Kepler부터 RTX 50까지의 NVIDIA 카드, 일부 AMD Radeon, x86-64 CPU. Apple Silicon은 CPU로만 동작합니다.',
          '설치: Linux 터미널과 Windows PowerShell에서는 한 줄 명령이고, Mac은 소스에서 설정해야 합니다.',
          '제작자: Amir Husain. 프로젝트 페이지는 그의 개인 웹사이트에 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 프로젝트 페이지, README, 라이선스 안내, 설치 가이드, v1.2.2 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. 자체 테스트는 하지 않았으므로 속도와 응답 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kindi를 설치하기 전에',
        content: '**Kindi의 라이선스 설명은 프로젝트 페이지와 저장소에서 서로 다르고 Mac에는 CPU 엔진만 제공되므로, 시작하기 전에 두 가지를 확인하십시오.**',
        items: [
          '빠른 설치만으로는 알 수 없는 점: [프로젝트 페이지](https://amirhusain.com/software/kindi/)는 Kindi를 상업적으로 쓰는 기업에 유료 라이선스가 필요하다고 하지만, [라이선스 안내](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md)는 유료 라이선스를 비공개 제품과 호스팅 서비스에 한정합니다.',
          '알려진 제한: [설치 가이드](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)에 따르면 Mac에서는 Bonsai 모델 세 가지(2B, 4B, 9B)용 CPU 엔진을 소스 클론에서 설정하는 방식이며, Apple GPU용 엔진은 없습니다.',
          '주의: 두 설치 명령 모두 제작자의 웹사이트에서 스크립트를 내려받아 실행합니다. 프로젝트가 sha256 값과 시험 실행 옵션을 공개하므로 먼저 스크립트를 읽고 확인할 수 있습니다.',
          '대안: [llama.cpp](/ko/power-local-llm/llama-cpp-explained), [Ollama](/ko/power-local-llm/ollama-review), [KoboldCpp](/ko/power-local-llm/koboldcpp-review), [Strata](/ko/power-local-llm/strata-review).',
          '이 페이지가 더하는 것: 두 출처의 라이선스 설명을 나란히, 플랫폼별 제한을 한곳에, 확인하지 못한 내용을 하나의 목록으로 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 Kindi를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-kindi',
        title: 'Kindi란?',
        content: [
          '**Kindi는 선별된 오픈 언어 모델을 저가 그래픽 카드와 CPU에서 실행하고 OpenAI 호환 API로 다른 프로그램에 제공하는 추론 엔진입니다.** 제작자 Amir Husain은 [프로젝트 페이지](https://amirhusain.com/software/kindi/)에서 이를 "저가 GPU용 세계에서 가장 빠른 소프트웨어 추론 엔진"이라고 소개하지만, 이는 제작자의 주장이며 PromptQuorum은 측정하지 않았습니다.',
          '[README](https://github.com/ahtx/kindi)는 지원 모델을 나열하며 Prism ML의 3값 Bonsai 모델, Nemotron 3.5 Lightning, DeepSeek-V4.1-Flash, Qwen3.6-35B-A3B, Qwen3.8-Flash-Next 등이 포함됩니다. 같은 모델 파일이라면 Kindi의 greedy 출력이 llama.cpp와 토큰 단위로 일치한다고 설명합니다. 서버에는 프롬프트 캐시, 도구 호출, 사고 모드, 추측 디코딩이 있고 `kindi connect`는 OpenCode, Claude Code, Codex CLI 같은 코딩 에이전트용 설정을 작성합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Kindi는 Linux에서는 터미널, Windows에서는 PowerShell로 설치하며, 설치 앱이나 App Store·Microsoft Store 등록은 없습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Linux',
            '입수 방법': '[한 줄 터미널 설치 프로그램](https://amirhusain.com/software/kindi/), x86-64, Docker 필요',
          },
          {
            '항목': 'Windows 10 및 11',
            '입수 방법': 'PowerShell 한 줄(WSL2와 Docker 설정) 또는 [네이티브 패키지](https://github.com/ahtx/kindi/releases/tag/v1.2.2), NVIDIA 카드만 해당',
          },
          {
            '항목': 'Mac',
            '입수 방법': 'Apple Silicon만, CPU 엔진, 소스 클론에서 설정([설치 가이드](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md) 참조)',
          },
          {
            '항목': '가격',
            '입수 방법': '개인 및 비상업적 사용은 무료. 상업용 라이선스는 시스템당 연 $50부터, 결제 미개시',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[amirhusain.com/software/kindi](https://amirhusain.com/software/kindi/)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/ahtx/kindi](https://github.com/ahtx/kindi), AGPL-3.0',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '웹사이트 안내만 있음: [amirhusain.com/privacy](https://amirhusain.com/privacy/). 소프트웨어 전용 안내는 찾지 못했습니다',
          },
        ],
        note: 'README에 따르면 Kindi는 Ubuntu 24.04와 Docker에서 개발되었습니다. v1.2.2 릴리스에는 약 166 MB의 Windows 패키지와 PDF 가이드도 포함됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: [
          '**Kindi의 GPU 엔진에는 지원되는 NVIDIA 또는 AMD 그래픽 카드가 필요하며, 없으면 더 느린 CPU 엔진으로 전환됩니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'GPU',
            '출처의 설명': 'Kepler(compute capability 3.0)부터 RTX 50까지의 NVIDIA, AMD Radeon 780M·840M·8060S',
          },
          {
            '항목': 'GPU 없음',
            '출처의 설명': 'x86-64 CPU와 Apple Silicon에서 CPU 엔진',
          },
          {
            '항목': '운영체제',
            '출처의 설명': 'Linux x86-64, x86-64의 Windows 10 또는 11(ARM용 Windows 제외), Apple Silicon의 macOS',
          },
          {
            '항목': '메모리와 디스크',
            '출처의 설명': '2B 모델: RAM 4 GB와 디스크 약 1.5 GB, 27B 모델: 여유 RAM 약 14 GB와 디스크 약 19 GB',
          },
          {
            '항목': '소프트웨어',
            '출처의 설명': 'NVIDIA Container Toolkit이 있는 Docker 또는 CUDA 10.2와 Python 3.6. Docker 이미지에 약 4 GB가 더 필요',
          },
          {
            '항목': '드라이버',
            '출처의 설명': 'Kepler 카드에는 NVIDIA 470 시리즈 드라이버가 필요',
          },
        ],
        note: 'README는 자체 표에 있는 카드에 대해서만 속도 수치를 제시하며, Kindi가 컨텍스트를 카드의 여유 메모리에 맞추므로 카드는 비어 있어야 합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트 페이지는 데이터를 클라우드로 보내지 않는다고 하고, README는 바꾸지 않는 한 서버가 127.0.0.1에서만 대기한다고 합니다.** 네트워크에 제공하려면 README는 `host = 0.0.0.0`과 `api_key`를 설정하라고 안내합니다. 설치 프로그램은 각 모델 파일을 Hugging Face에서 내려받고 스크립트 안의 값으로 sha256을 확인합니다.',
          '웹사이트에는 카드 확인 도구가 있으며, 자체 안내에 따르면 요청에는 입력한 내용, 일치한 카드, 화면 너비 구간, 언어, 시간대, 익명 ID가 포함됩니다. 이는 웹사이트에 관한 것이며 소프트웨어에 관한 것이 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 설명이지 감사 결과가 아닙니다. PromptQuorum은 Kindi의 네트워크 트래픽을 검사하지 않았고 README에서 원격 측정 설정을 찾지 못했지만, 그것이 존재하지 않는다는 증거는 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합',
        items: [
          '**오래되었거나 저가인 NVIDIA 카드 소유자**로서 README에 나온 모델을 실행하고 싶고 터미널을 다룰 수 있는 분.',
          '**로컬 OpenAI 호환 서버를 원하는 분**. Linux 머신이나 NVIDIA 카드를 갖춘 Windows PC에서 채팅 앱이나 코딩 에이전트에 사용할 때.',
          '**취미 사용자와 연구자**로서 실명 개인이 공개한 AGPL-3.0 프로젝트를 받아들이고 상업적 사용 전에 라이선스를 확인하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**속도.** llama.cpp와의 비교와 "세계에서 가장 빠른"이라는 문구는 제작자의 것이며 PromptQuorum은 벤치마크를 실행하지 않았습니다.',
          '**동시 요청.** README는 동시 요청이 대기열에 들어간다(한 번에 하나)고 하지만 릴리스 기록에는 여러 요청을 동시에 처리한다는 언급이 있습니다. 내 환경에 어느 쪽이 맞는지는 확인되지 않았습니다.',
          '**상업적 조건.** 무엇이 상업적 사용에 해당하는지, 프로젝트 페이지와 라이선스 안내가 어떻게 맞물리는지는 출처에서 정리되어 있지 않습니다.',
          '**개인정보.** 로컬에서만 처리한다는 것은 제작자의 설명이며 트래픽은 검사하지 않았습니다.',
          '**모델 적합성.** README 목록에 없는 모델이 실행되는지는 알 수 없습니다.',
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
            '주요 차이': 'Kindi의 README가 비교 대상으로 삼는 엔진',
          },
          {
            '앱': '[Ollama](/ko/power-local-llm/ollama-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '데스크톱 앱이 있는 런타임 겸 관리 도구',
          },
          {
            '앱': '[KoboldCpp](/ko/power-local-llm/koboldcpp-review)',
            '플랫폼': 'Windows, Linux, Mac',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '웹 UI가 내장된 llama.cpp 래퍼',
          },
          {
            '앱': '[Strata](/ko/power-local-llm/strata-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '대형 오픈 모델 실행, 시스템별 설치 프로그램',
          },
        ],
        note: '선택하기 전에 각 프로젝트 페이지에서 최신 라이선스와 지원 플랫폼을 확인하십시오. 이 앱들을 Kindi와 비교 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Mac에서 Kindi가 GPU를 사용합니까?',
            a: '아니요. 설치 가이드에 따르면 Apple GPU용 엔진은 없으며, Apple Silicon에서는 CPU 엔진이 Bonsai 2B, 4B, 9B를 실행합니다. 제작자는 16 GB M1 Pro에서 검증을 통과했다고 밝혔습니다.',
          },
          {
            q: 'Open WebUI, LM Studio, Jan을 연결할 수 있습니까?',
            a: 'README에 따르면 Open WebUI, LM Studio, Jan, pi에서 "OpenAI 호환" 연결을 추가하고 주소로 http://localhost:8093/v1을 입력합니다. API 키를 따로 설정하지 않았다면 아무 텍스트나 가능합니다.',
          },
          {
            q: 'Kindi를 누가 만들며 제작자에게 어떻게 연락합니까?',
            a: 'Amir Husain입니다. 프로젝트 페이지에 그의 [문의 양식](https://amirhusain.com/contact/)이 연결되어 있고, 저장소는 버그 보고를 받으며 제출 작업에는 기여자 라이선스 계약을 요구합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Kindi는 오래되고 저가인 그래픽 카드를 겨냥한 빠르게 발전하는 오픈소스 엔진으로, 문서화된 API 서버, llama.cpp와의 공개 비교, 이 리뷰를 쓴 날의 릴리스가 있습니다. 반면 제작자의 사이트와 저장소에서 라이선스 설명이 다르고, Mac은 CPU 전용이며 소스에서 설정해야 하고, 설치는 내려받은 스크립트를 실행하는 것을 뜻하며, 속도에 관한 주장은 여기서 하나도 검증하지 않았습니다. 목록에 있는 NVIDIA 또는 AMD 카드를 가지고 터미널이 편하며 개인적으로 쓰는 분에게 적합합니다. 상업적 사용을 계획한다면 먼저 제작자에게 조건을 확인받으십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Kindi 프로젝트 페이지](https://amirhusain.com/software/kindi/) — 설명, 설치 명령, 라이선스와 가격 설명. 2026년 12월 25일에 확인.',
          '[GitHub의 Kindi](https://github.com/ahtx/kindi) — README, 요구 사양, 제한, 라이선스. 2026년 12월 25일에 확인.',
          '[상업용 라이선스 안내](https://github.com/ahtx/kindi/blob/main/COMMERCIAL-LICENSE.md) — 유료 라이선스의 적용 범위.',
          '[설치 가이드](https://github.com/ahtx/kindi/blob/main/docs/INSTALL.md)와 [Windows 가이드](https://github.com/ahtx/kindi/blob/main/docs/WINDOWS.md) — 플랫폼, WSL2, Mac용 CPU 엔진.',
          '[v1.2.2 릴리스](https://github.com/ahtx/kindi/releases/tag/v1.2.2) — 공개일과 파일.',
          '[개인정보 안내](https://amirhusain.com/privacy/) — 웹사이트 안내.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[llama.cpp 설명](/ko/power-local-llm/llama-cpp-explained) — Kindi가 비교 대상으로 삼는 엔진.',
          '[Strata 리뷰](/ko/power-local-llm/strata-review) — 로컬 OpenAI 호환 API를 갖춘 또 다른 엔진.',
          '[KoboldCpp 리뷰](/ko/power-local-llm/koboldcpp-review) — 웹 UI가 내장된 llama.cpp 래퍼.',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 명령 하나로 쓰는 로컬 런타임.',
          '[로컬 AI 추론 엔진 비교](/ko/local-llms/local-ai-engines-compared) — 엔진을 나란히 비교.',
          '[로컬 LLM 실행·서빙 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 런타임과 서버 카테고리 비교.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
