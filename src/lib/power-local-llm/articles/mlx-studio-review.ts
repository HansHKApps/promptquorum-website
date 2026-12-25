// MLX Studio Review: Mac desktop app with the open vMLX engine, local-first data flow and a wide-open default server address (FeatureAppPost)
// Slug: mlx-studio-review
// Companion to: omlx-review, rapid-mlx-review, mlxcel-review, lm-studio-review
// Sources (all read 2026-12-25, no hands-on testing): mlx.studio (home and /download/; robots.txt allows all agents; /privacy, /about and /imprint return 404),
// vmlx.net, the jjang-ai/vmlx GitHub repository (README, LICENSE Apache-2.0, SECURITY.md, docs/reference/configuration.md, docs/guides/server.md),
// release v1.6.104 published 2026-12-25 with DMG assets. Maker benchmark figures (speed-ups against LM Studio, tokens per second on named Macs) are
// not repeated; the review says only that they are the maker's and unverified. "Signed and notarized" is attributed to the maker's download page.
// The site names Eric Jinho Jang as author and the download page names ShieldStack LLC as the Developer ID signer; no address or country in any
// primary source: no HQ country, no flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found. No currency figures (free app), so no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://mlx.studio/',
    nugget: {
      angle: 'default server address',
      fact: 'Per the maker’s configuration reference, the standalone vMLX server listens on 0.0.0.0, meaning every network interface, and has no API key unless you set one.',
      sourceUrl: 'https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Easiest Desktop Apps',
    title: 'MLX Studio Review: vMLX Server Defaults to All Interfaces',
    seoTitle: 'MLX Studio Review: Server Defaults to All Interfaces',
    intro: 'MLX Studio is a free Mac app that, per its maker, runs chat, coding tools, image and video generation and a local API server on Apple Silicon, using the open-source vMLX engine. This review reflects its website, download page, GitHub documentation and release notes read on 25 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'MLX Studio is a free Mac app for local AI on Apple Silicon with the open vMLX engine. Per the docs, its standalone server defaults to all interfaces.',
    twitterDescription: 'MLX Studio is a free Mac app for local AI on Apple Silicon with the open vMLX engine. Per the docs, its standalone server defaults to all interfaces.',
    audience: 'Mac owners who want to know what MLX Studio and vMLX are, what runs locally, which network defaults the documentation lists, what the site does not say about its operator, and which maker claims stay unverified.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLX Studio review',
    targetKeywords: [
      'mlx studio review',
      'mlx studio',
      'vmlx',
      'vmlx review',
      'mlx studio apple silicon',
      'mlx studio local ai',
      'mlx studio vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio (built on vMLX 1.6.104, released 25 December 2026) is a free Apache-2.0 Mac desktop app for Apple Silicon that, per its maker, runs chat, 20 built-in tools, image and video generation and an OpenAI-, Anthropic- and Ollama-compatible local server on your computer; per the maker’s configuration reference, the standalone vMLX server listens on 0.0.0.0, meaning every network interface, and has no API key unless you set one.** The site and the project’s documentation are the only sources, and every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Is MLX Studio local AI?',
        answer: 'Per its website, yes: text, vision, image and video inference runs on your Mac, and internet is needed only to download models, though you can also connect remote OpenAI-compatible or Anthropic endpoints and use web search tools.',
        bullets: [
          'It needs an Apple Silicon Mac (M1 to M5) with macOS 14.5 or later and at least 8 GB of unified memory.',
          'It installs from a signed DMG, which the maker says Apple notarized, or the engine installs separately with pip.',
          'The engine and the app share one open-source project under Apache-2.0.',
          'No privacy policy, imprint or about page exists on the site, and no company address or country is named.',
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
        label: 'Before You Install MLX Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is MLX Studio?',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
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
            text: 'MLX Studio is a free Mac app that runs local AI models on Apple Silicon with the open-source vMLX engine, with chat, coding tools, image and video generation and a local API.',
          },
          {
            type: 'plain-terms',
            text: 'You download a DMG, let the app set up its engine, pick a model from Hugging Face and chat, or run the engine yourself with pip and point other tools at its local API.',
          },
        ],
        items: [
          'Maintenance: version 1.6.104 was published on 25 December 2026 after four releases in about a week, and the repository dates from February 2026; no stale-project warning applies.',
          'Setup: one DMG per macOS generation or `pip install vmlx`; first launch sets up the engine.',
          'Models: MLX and JANG models from Hugging Face run locally, and remote endpoints are optional.',
          'Maker: the site names Eric Jinho Jang as author; the download page names ShieldStack LLC as the signing identity, and no country is stated.',
          'Basis: website, download page, GitHub documentation and release notes, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked MLX Studio or vMLX. Speed, safety and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install MLX Studio',
        content: '**MLX Studio gives models file, shell and web tools and runs a local server, so read its network defaults and what the site leaves out before you run it.**',
        items: [
          'What the site does not lead with: per the [configuration reference](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), the standalone `vmlx serve` command defaults to host 0.0.0.0, which accepts connections from other devices, and its `--api-key` option defaults to none; the README’s own example shows the server on `0.0.0.0:8000`.',
          'Operator: the site has no privacy policy, imprint or about page (each returns a not-found page), names Eric Jinho Jang as author and gives no company address or country; the [download page](https://mlx.studio/download/) names ShieldStack LLC as the Developer ID signer.',
          'Known limits: Intel Macs are unsupported, local inference needs macOS 14.5 or later, and the maker lists 8 GB of unified memory as the minimum with 16 GB or more recommended.',
          'Be careful: the built-in tools can read, write, move and delete files and run shell commands, which the site says are controlled by workspace approval settings; PromptQuorum did not test those controls.',
          'Alternatives: [oMLX](/power-local-llm/omlx-review), [Rapid-MLX](/power-local-llm/rapid-mlx-review), [mlxcel](/power-local-llm/mlxcel-review) or [LM Studio](/power-local-llm/lm-studio-review), depending on whether you want a server-first engine, a Rust runtime or a mature closed-source app.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested MLX Studio.',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'What Is MLX Studio?',
        content: [
          '**MLX Studio is the desktop app and vMLX is the inference engine inside it; per the maker, both ship together as one project.** The app combines streaming chat with reasoning panels, 20 built-in tools for files, search, shell, git, web and clipboard, image and video studios, a Hugging Face model browser, a GGUF and JANG converter and a single-port API server for Claude Code, Codex and Cursor.',
          'It is published at [mlx.studio](https://mlx.studio/) and on [GitHub](https://github.com/jjang-ai/vmlx), and the site footer credits Eric Jinho Jang. PromptQuorum treats the app and the engine as one entry because the maker does.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**MLX Studio is downloaded as a DMG from the maker’s site or GitHub Releases, and the vMLX engine can also be installed with pip.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac, macOS 26.2 or later',
            'How to get it': '[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            Option: 'Mac, macOS 14.5 to 15',
            'How to get it': '[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            Option: 'Download page',
            'How to get it': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            Option: 'Engine only',
            'How to get it': '`pip install vmlx`',
          },
          {
            Option: 'Website',
            'How to get it': '[mlx.studio](https://mlx.studio/)',
          },
          {
            Option: 'Engine website',
            'How to get it': '[vmlx.net](https://vmlx.net)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: 'Version reviewed: 1.6.104, published on 25 December 2026 per the GitHub release page, and a newer release was being prepared the same day; this is the latest published upstream update at the time of checking. The maker lists SHA-256 values on its download page and says to verify them before opening. The app is free with no account; no paid plan was found. PromptQuorum did not download or run it.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**MLX Studio runs only on Apple Silicon Macs; how large a model you can run depends on your unified memory.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Processor',
            'What the sources say': 'Apple Silicon, M1 to M5; Intel is unsupported',
          },
          {
            Item: 'macOS',
            'What the sources say': '14.5 or later for local inference; 14 or later for remote endpoints',
          },
          {
            Item: 'Memory',
            'What the sources say': '8 GB minimum, 16 GB or more recommended',
          },
          {
            Item: 'Storage',
            'What the sources say': '2 GB for the app plus model weights and optional SSD cache',
          },
          {
            Item: 'Large models',
            'What the sources say': 'The maker cites 128 GB for the biggest mixture-of-experts models',
          },
          {
            Item: 'Engine only',
            'What the sources say': 'Python with `pip install vmlx`; `uv`, `pipx` or a virtual environment on macOS 14 and later',
          },
        ],
        note: 'These are the maker’s requirements; PromptQuorum did not check how any model performs on a given Mac.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or documentation; none has been tested.**',
        ],
        items: [
          '**Chat and tools.** Streaming chat with reasoning panels and 20 built-in tools for file work, search, shell commands, git, web fetch and the clipboard, with workspace approval controls.',
          '**Local API server.** One port serves OpenAI Chat, OpenAI Responses, Anthropic Messages and Ollama endpoints, with one-click setup for Claude Code, Codex and Cursor.',
          '**Image and video.** Local image generation and editing, and video generation with an OpenAI-style video API, using a long list of quantized models.',
          '**Multimodal input.** Images, audio and video can be dropped into chat for models that accept them, and text-to-speech playback is built in.',
          '**Model tools.** A browser for MLX and JANG models on Hugging Face, safetensors inspection and a local GGUF converter.',
          '**Remote endpoints.** Any OpenAI-compatible or Anthropic endpoint can be connected and used with the same chat and tools.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the maker, all text, vision, image and video inference runs on your Mac, and the internet is needed only to download models.** Remote endpoints are optional, and then your prompts go to that provider; the built-in web search and fetch tools also contact the web when they run.',
          'The site has no privacy policy, so what the app stores or sends beyond this was not found; the project’s security policy says secret settings such as API keys are write-only in the app’s internal messaging. The standalone server’s default address is described under Before You Install.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maintainers’ statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac owners with Apple Silicon** who want one free app for local chat, image generation and a local API.',
          '**Developers who use Claude Code, Codex or Cursor** and want a local OpenAI- or Anthropic-compatible endpoint on their Mac.',
          '**People who already run MLX models** and want a graphical app with a Hugging Face browser and converter.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed claims.** The site shows speed-up multiples against LM Studio and tokens-per-second figures on named Macs; they are the maker’s, they depend on settings and hardware PromptQuorum does not have, and none was reproduced.',
          '**Notarization.** The download page says the DMGs are signed and notarized by Apple; PromptQuorum did not check this.',
          '**Privacy.** The local-only statements and the absence of analytics were not checked against the code or network traffic.',
          '**Operator.** The site names an author and a signing company but no country, so jurisdiction and support terms are unknown.',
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
            App: '[oMLX](/power-local-llm/omlx-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'MLX inference server with paged SSD caching, built to power local coding agents',
          },
          {
            App: '[Rapid-MLX](/power-local-llm/rapid-mlx-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'OpenAI-compatible engine for Apple Silicon, built as a backend for coding tools',
          },
          {
            App: '[mlxcel](/power-local-llm/mlxcel-review)',
            Platforms: 'Mac, Linux, Windows',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Rust-native runtime for Apple Silicon and NVIDIA CUDA',
          },
          {
            App: '[LM Studio](/power-local-llm/lm-studio-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / proprietary',
            'Key difference': 'Closed-source desktop app with a model browser and server mode',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against MLX Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is MLX Studio the same as vMLX?',
            a: 'Per the maker, no: MLX Studio is the desktop app and vMLX is the open-source inference engine inside it, and you can run the engine alone with pip.',
          },
          {
            q: 'Does MLX Studio work without internet?',
            a: 'The site says only model downloads need the internet. PromptQuorum has not tested it offline, and its web search and fetch tools need a connection.',
          },
          {
            q: 'Is the local server reachable from other devices?',
            a: 'The configuration reference gives 0.0.0.0 as the default host for the standalone server and no API key by default, so set a host and key yourself if you want it restricted; PromptQuorum has not checked how the desktop app sets these.',
          },
          {
            q: 'Does it run on an Intel Mac or Windows?',
            a: 'No. The maker lists Apple Silicon Macs only and says Intel Macs are unsupported.',
          },
          {
            q: 'Who makes MLX Studio, and what is the latest version?',
            a: 'The site credits Eric Jinho Jang and no company address or country is given, so the directory shows no headquarters flag. The latest release is [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104), published on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MLX Studio is a fast-moving, free Apple Silicon app that, per its maker, combines local chat, coding tools, image and video generation and a multi-protocol local server on the open vMLX engine. Against that, the documentation lists a standalone server default of all network interfaces without a key, the site has no privacy policy or stated country, the maker’s speed comparisons are unverified and PromptQuorum ran none of it. Verify the checksums, set a host and API key if you serve the engine, and review the tool approvals before giving a model file and shell access.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[MLX Studio website](https://mlx.studio/) — product summary, features and maker figures, checked 25 December 2026.',
          '[Download page](https://mlx.studio/download/) — builds, requirements and signing statement.',
          '[vMLX on GitHub](https://github.com/jjang-ai/vmlx) — README, Apache-2.0 license, SECURITY.md and release v1.6.104.',
          '[Configuration reference](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — server host and API key defaults.',
          '[Release v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — release notes and assets.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[oMLX Review](/power-local-llm/omlx-review) — an MLX inference server with paged SSD caching.',
          '[Rapid-MLX Review](/power-local-llm/rapid-mlx-review) — an OpenAI-compatible engine for Apple Silicon.',
          '[mlxcel Review](/power-local-llm/mlxcel-review) — a Rust runtime for Apple Silicon and NVIDIA CUDA.',
          '[LM Studio Review](/power-local-llm/lm-studio-review) — a closed-source desktop app with a model browser.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'MLX Studio Review: vMLX Server Defaults to All Interfaces',
      description: 'MLX Studio review: free Mac desktop app for local AI on Apple Silicon with the open-source vMLX engine, 20 built-in tools and local API server. Data flow, default server address and unverified maker claims.',
      url: 'https://www.promptquorum.com/power-local-llm/mlx-studio-review',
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
        audienceType: 'People evaluating a local AI desktop app for Apple Silicon Macs',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'MLX Studio',
          url: 'https://mlx.studio/',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS',
          softwareVersion: '1.6.104',
          license: 'https://www.apache.org/licenses/LICENSE-2.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mlx-studio-review',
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
          name: 'MLX Studio Review',
          item: 'https://www.promptquorum.com/power-local-llm/mlx-studio-review',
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
    title: 'MLX-Studio-Rezension: vMLX-Server lauscht standardmäßig überall',
    seoTitle: 'MLX-Studio-Rezension: Server lauscht standardmäßig überall',
    intro: 'MLX Studio ist eine kostenlose Mac-App, die laut Hersteller Chat, Coding-Werkzeuge, Bild- und Videogenerierung und einen lokalen API-Server auf Apple Silicon bereitstellt, mit der quelloffenen Engine vMLX. Diese Rezension gibt Website, Download-Seite, GitHub-Dokumentation und Release-Notizen wieder, gelesen am 25. Dezember 2026; PromptQuorum hat MLX Studio weder installiert noch ausgeführt.',
    metaDescription: 'MLX Studio ist eine kostenlose Mac-App für lokale KI mit der offenen Engine vMLX. Laut Doku lauscht der Standalone-Server auf allen Schnittstellen.',
    twitterDescription: 'MLX Studio ist eine kostenlose Mac-App für lokale KI mit der offenen Engine vMLX. Laut Doku lauscht der Standalone-Server auf allen Schnittstellen.',
    audience: 'Mac-Besitzer, die wissen möchten, was MLX Studio und vMLX sind, was lokal läuft, welche Netzwerk-Standards die Dokumentation nennt, was die Website zum Betreiber verschweigt und welche Herstellerangaben unbestätigt bleiben.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLX Studio Rezension',
    targetKeywords: [
      'mlx studio rezension',
      'mlx studio',
      'vmlx',
      'vmlx rezension',
      'mlx studio apple silicon',
      'mlx studio lokale ki',
      'mlx studio vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio (auf Basis von vMLX 1.6.104, veröffentlicht am 25. Dezember 2026) ist eine kostenlose Mac-Desktop-App für Apple Silicon unter Apache-2.0, die laut Hersteller Chat, 20 integrierte Werkzeuge, Bild- und Videogenerierung sowie einen mit OpenAI, Anthropic und Ollama kompatiblen lokalen Server auf Ihrem Rechner ausführt; laut Konfigurationsreferenz des Herstellers lauscht der eigenständige vMLX-Server auf 0.0.0.0, also auf allen Netzwerkschnittstellen, und hat keinen API-Schlüssel, solange Sie keinen setzen.** Quellen sind nur die Website und die Dokumentation des Projekts, und alle hier beschriebenen Verhaltensweisen sind Aussagen des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Ist MLX Studio lokale KI?',
        answer: 'Laut Website ja: Text-, Bild-, Video- und Vision-Inferenz läuft auf Ihrem Mac, und das Internet braucht es nur zum Laden von Modellen; Sie können aber auch entfernte OpenAI-kompatible oder Anthropic-Endpunkte anbinden und Websuche-Werkzeuge nutzen.',
        bullets: [
          'Es braucht einen Apple-Silicon-Mac (M1 bis M5) mit macOS 14.5 oder neuer und mindestens 8 GB einheitlichem Speicher.',
          'Es wird aus einer signierten DMG installiert, die laut Hersteller von Apple notarisiert ist, oder die Engine separat per pip.',
          'App und Engine gehören zu einem quelloffenen Projekt unter Apache-2.0.',
          'Auf der Website gibt es weder Datenschutzerklärung noch Impressum oder Über-uns-Seite, und es wird keine Firmenadresse und kein Land genannt.',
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
        label: 'Vor der Installation von MLX Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist MLX Studio?',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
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
            text: 'MLX Studio ist eine kostenlose Mac-App, die lokale KI-Modelle auf Apple Silicon mit der quelloffenen Engine vMLX ausführt, mit Chat, Coding-Werkzeugen, Bild- und Videogenerierung und einer lokalen API.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden eine DMG, lassen die App ihre Engine einrichten, wählen ein Modell von Hugging Face und chatten, oder Sie starten die Engine per pip und richten andere Werkzeuge auf ihre lokale API.',
          },
        ],
        items: [
          'Pflege: Version 1.6.104 erschien am 25. Dezember 2026 nach vier Releases in etwa einer Woche, und das Repository stammt von Februar 2026; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Einrichtung: eine DMG je macOS-Generation oder `pip install vmlx`; der erste Start richtet die Engine ein.',
          'Modelle: MLX- und JANG-Modelle von Hugging Face laufen lokal, entfernte Endpunkte sind optional.',
          'Hersteller: Die Website nennt Eric Jinho Jang als Autor, die Download-Seite ShieldStack LLC als Signaturidentität, ein Land wird nicht genannt.',
          'Grundlage: Website, Download-Seite, GitHub-Dokumentation und Release-Notizen, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat MLX Studio und vMLX weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Sicherheit und Datenschutz sind die des Projekts selbst.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von MLX Studio',
        content: '**MLX Studio gibt Modellen Datei-, Shell- und Websuche-Werkzeuge und startet einen lokalen Server; lesen Sie daher die Netzwerk-Standards und was die Website auslässt, bevor Sie es starten.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Laut [Konfigurationsreferenz](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) nutzt der Befehl `vmlx serve` standardmäßig den Host 0.0.0.0, der Verbindungen anderer Geräte annimmt, und die Option `--api-key` ist standardmäßig leer; das README-Beispiel zeigt den Server unter `0.0.0.0:8000`.',
          'Betreiber: Die Website hat weder Datenschutzerklärung noch Impressum oder Über-uns-Seite (jeweils eine Fehlerseite), nennt Eric Jinho Jang als Autor und gibt keine Firmenadresse und kein Land an; die [Download-Seite](https://mlx.studio/download/) nennt ShieldStack LLC als Developer-ID-Signierer.',
          'Bekannte Grenzen: Intel-Macs werden nicht unterstützt, lokale Inferenz braucht macOS 14.5 oder neuer, und der Hersteller nennt 8 GB einheitlichen Speicher als Minimum und 16 GB oder mehr als empfohlen.',
          'Vorsicht: Die integrierten Werkzeuge können Dateien lesen, schreiben, verschieben und löschen und Shell-Befehle ausführen, was laut Website über Freigabeeinstellungen des Arbeitsordners gesteuert wird; PromptQuorum hat diese Kontrollen nicht getestet.',
          'Alternativen: [oMLX](/de/power-local-llm/omlx-review), [Rapid-MLX](/de/power-local-llm/rapid-mlx-review), [mlxcel](/de/power-local-llm/mlxcel-review) oder [LM Studio](/de/power-local-llm/lm-studio-review), je nachdem, ob Sie eine Server-Engine, ein Rust-Runtime oder eine ausgereifte Closed-Source-App wollen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat MLX Studio weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'Was ist MLX Studio?',
        content: [
          '**MLX Studio ist die Desktop-App, und vMLX ist die Inferenz-Engine darin; laut Hersteller werden beide als ein Projekt ausgeliefert.** Die App vereint Streaming-Chat mit Reasoning-Panels, 20 integrierte Werkzeuge für Dateien, Suche, Shell, Git, Web und Zwischenablage, Bild- und Videostudios, einen Hugging-Face-Modellbrowser, einen GGUF- und JANG-Konverter und einen API-Server über einen einzigen Port für Claude Code, Codex und Cursor.',
          'Veröffentlicht wird es auf [mlx.studio](https://mlx.studio/) und auf [GitHub](https://github.com/jjang-ai/vmlx); die Fußzeile der Website nennt Eric Jinho Jang. PromptQuorum führt App und Engine als einen Eintrag, weil der Hersteller es auch tut.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**MLX Studio wird als DMG von der Herstellerseite oder von GitHub Releases geladen, und die vMLX-Engine lässt sich auch per pip installieren.**',
        ],
        columns: [
          'Option',
          'Bezugsquelle',
        ],
        rows: [
          {
            Option: 'Mac, macOS 26.2 oder neuer',
            Bezugsquelle: '[Tahoe-DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            Option: 'Mac, macOS 14.5 bis 15',
            Bezugsquelle: '[Sequoia-DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            Option: 'Download-Seite',
            Bezugsquelle: '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            Option: 'Nur Engine',
            Bezugsquelle: '`pip install vmlx`',
          },
          {
            Option: 'Website',
            Bezugsquelle: '[mlx.studio](https://mlx.studio/)',
          },
          {
            Option: 'Engine-Website',
            Bezugsquelle: '[vmlx.net](https://vmlx.net)',
          },
          {
            Option: 'Quellcode',
            Bezugsquelle: '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: 'Geprüfte Version: 1.6.104, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht, und am selben Tag war ein neueres Release in Vorbereitung; zum Prüfzeitpunkt ist das das jüngste veröffentlichte Update des Projekts. Der Hersteller nennt auf seiner Download-Seite SHA-256-Werte und rät, sie vor dem Öffnen zu prüfen. Die App ist kostenlos und braucht kein Konto; ein bezahlter Tarif fand sich nicht. PromptQuorum hat sie weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**MLX Studio läuft nur auf Apple-Silicon-Macs; wie große Modelle Sie ausführen können, hängt vom einheitlichen Speicher ab.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Prozessor',
            'Das sagen die Quellen': 'Apple Silicon, M1 bis M5; Intel nicht unterstützt',
          },
          {
            Punkt: 'macOS',
            'Das sagen die Quellen': '14.5 oder neuer für lokale Inferenz; 14 oder neuer für entfernte Endpunkte',
          },
          {
            Punkt: 'Speicher',
            'Das sagen die Quellen': 'Mindestens 8 GB, empfohlen 16 GB oder mehr',
          },
          {
            Punkt: 'Datenträger',
            'Das sagen die Quellen': '2 GB für die App plus Modellgewichte und optionalen SSD-Cache',
          },
          {
            Punkt: 'Große Modelle',
            'Das sagen die Quellen': 'Der Hersteller nennt 128 GB für die größten Mixture-of-Experts-Modelle',
          },
          {
            Punkt: 'Nur Engine',
            'Das sagen die Quellen': 'Python mit `pip install vmlx`; unter macOS 14 und neuer `uv`, `pipx` oder eine virtuelle Umgebung',
          },
        ],
        note: 'Das sind die Anforderungen des Herstellers; PromptQuorum hat nicht geprüft, wie ein Modell auf einem bestimmten Mac läuft.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von der Website oder aus der Dokumentation; keiner wurde getestet.**',
        ],
        items: [
          '**Chat und Werkzeuge.** Streaming-Chat mit Reasoning-Panels und 20 integrierte Werkzeuge für Dateiarbeit, Suche, Shell-Befehle, Git, Web-Abruf und Zwischenablage, mit Freigabekontrollen für den Arbeitsordner.',
          '**Lokaler API-Server.** Ein Port bedient OpenAI Chat, OpenAI Responses, Anthropic Messages und Ollama, mit Einrichtung per Klick für Claude Code, Codex und Cursor.',
          '**Bild und Video.** Lokale Bildgenerierung und -bearbeitung sowie Videogenerierung mit einer API im OpenAI-Stil, mit einer langen Liste quantisierter Modelle.',
          '**Multimodale Eingabe.** Bilder, Audio und Video lassen sich für passende Modelle in den Chat ziehen, und eine Sprachausgabe ist eingebaut.',
          '**Modellwerkzeuge.** Ein Browser für MLX- und JANG-Modelle auf Hugging Face, Safetensors-Inspektion und ein lokaler GGUF-Konverter.',
          '**Entfernte Endpunkte.** Jeder OpenAI-kompatible oder Anthropic-Endpunkt lässt sich verbinden und mit demselben Chat und denselben Werkzeugen nutzen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller läuft jede Text-, Vision-, Bild- und Video-Inferenz auf Ihrem Mac, und das Internet braucht es nur zum Laden von Modellen.** Entfernte Endpunkte sind optional, und dann gehen Ihre Prompts an diesen Anbieter; auch die integrierten Websuche- und Abruf-Werkzeuge kontaktieren das Web, wenn sie laufen.',
          'Die Website hat keine Datenschutzerklärung, daher fand sich nicht, was die App darüber hinaus speichert oder sendet; die Sicherheitsrichtlinie des Projekts sagt, geheime Einstellungen wie API-Schlüssel seien in der internen Kommunikation der App nur schreibbar. Die Standardadresse des eigenständigen Servers steht unter „Vor der Installation“.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen der Maintainer, keine Prüfergebnisse. PromptQuorum hat weder den Quellcode eingehend gelesen noch den Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Mac-Besitzer mit Apple Silicon**, die eine kostenlose App für lokalen Chat, Bildgenerierung und eine lokale API wollen.',
          '**Entwickler, die Claude Code, Codex oder Cursor nutzen** und einen lokalen OpenAI- oder Anthropic-kompatiblen Endpunkt auf ihrem Mac wollen.',
          '**Menschen, die bereits MLX-Modelle nutzen** und eine grafische App mit Hugging-Face-Browser und Konverter möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo-Angaben.** Die Website zeigt Beschleunigungsfaktoren gegenüber LM Studio und Token-pro-Sekunde-Werte auf genannten Macs; sie stammen vom Hersteller, hängen von Einstellungen und Hardware ab, die PromptQuorum nicht hat, und keine wurde nachvollzogen.',
          '**Notarisierung.** Die Download-Seite sagt, die DMGs seien signiert und von Apple notarisiert; PromptQuorum hat das nicht geprüft.',
          '**Datenschutz.** Die Aussagen zum rein lokalen Betrieb und zu fehlenden Analysen wurden weder am Code noch am Netzwerkverkehr geprüft.',
          '**Betreiber.** Die Website nennt einen Autor und eine Signierfirma, aber kein Land, daher sind Rechtsraum und Supportbedingungen unbekannt.',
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
            App: '[oMLX](/de/power-local-llm/omlx-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wesentlicher Unterschied': 'MLX-Inferenzserver mit seitenweisem SSD-Caching, gebaut für lokale Coding-Agenten',
          },
          {
            App: '[Rapid-MLX](/de/power-local-llm/rapid-mlx-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wesentlicher Unterschied': 'OpenAI-kompatible Engine für Apple Silicon, gebaut als Backend für Coding-Werkzeuge',
          },
          {
            App: '[mlxcel](/de/power-local-llm/mlxcel-review)',
            Plattformen: 'Mac, Linux, Windows',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wesentlicher Unterschied': 'Rust-natives Runtime für Apple Silicon und NVIDIA CUDA',
          },
          {
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / proprietär',
            'Wesentlicher Unterschied': 'Closed-Source-Desktop-App mit Modellbrowser und Server-Modus',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf ihrer eigenen Seite. Keine wurde gegen MLX Studio getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist MLX Studio dasselbe wie vMLX?',
            a: 'Laut Hersteller nein: MLX Studio ist die Desktop-App, und vMLX ist die quelloffene Inferenz-Engine darin, die sich auch allein per pip ausführen lässt.',
          },
          {
            q: 'Funktioniert MLX Studio ohne Internet?',
            a: 'Die Website sagt, nur Modell-Downloads brauchen das Internet. PromptQuorum hat es nicht offline getestet, und die Websuche- und Abruf-Werkzeuge brauchen eine Verbindung.',
          },
          {
            q: 'Ist der lokale Server von anderen Geräten erreichbar?',
            a: 'Die Konfigurationsreferenz nennt 0.0.0.0 als Standard-Host des eigenständigen Servers und standardmäßig keinen API-Schlüssel; setzen Sie Host und Schlüssel selbst, wenn Sie ihn einschränken wollen. PromptQuorum hat nicht geprüft, wie die Desktop-App das einstellt.',
          },
          {
            q: 'Läuft es auf einem Intel-Mac oder unter Windows?',
            a: 'Nein. Der Hersteller nennt nur Apple-Silicon-Macs und sagt, Intel-Macs würden nicht unterstützt.',
          },
          {
            q: 'Wer steht hinter MLX Studio, und was ist die neueste Version?',
            a: 'Die Website nennt Eric Jinho Jang, und es gibt weder Firmenadresse noch Land, daher zeigt das Verzeichnis keine Hauptsitz-Flagge. Das neueste Release ist [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104), veröffentlicht am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'MLX Studio ist eine schnell wachsende, kostenlose Apple-Silicon-App, die laut Hersteller lokalen Chat, Coding-Werkzeuge, Bild- und Videogenerierung und einen lokalen Multiprotokoll-Server auf der offenen Engine vMLX vereint. Dagegen nennt die Dokumentation für den eigenständigen Server einen Standard auf allen Netzwerkschnittstellen ohne Schlüssel, die Website hat keine Datenschutzerklärung und kein genanntes Land, die Tempovergleiche des Herstellers sind unüberprüft, und PromptQuorum hat nichts davon ausgeführt. Prüfen Sie die Prüfsummen, setzen Sie Host und API-Schlüssel, wenn Sie die Engine bereitstellen, und prüfen Sie die Werkzeugfreigaben, bevor Sie einem Modell Datei- und Shell-Zugriff geben.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[MLX-Studio-Website](https://mlx.studio/) — Produktüberblick, Funktionen und Herstellerwerte, geprüft am 25. Dezember 2026.',
          '[Download-Seite](https://mlx.studio/download/) — Builds, Anforderungen und Signaturangabe.',
          '[vMLX auf GitHub](https://github.com/jjang-ai/vmlx) — README, Apache-2.0-Lizenz, SECURITY.md und Release v1.6.104.',
          '[Konfigurationsreferenz](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — Standardwerte für Server-Host und API-Schlüssel.',
          '[Release v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — Release-Notizen und Dateien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[oMLX-Rezension](/de/power-local-llm/omlx-review) — ein MLX-Inferenzserver mit seitenweisem SSD-Caching.',
          '[Rapid-MLX-Rezension](/de/power-local-llm/rapid-mlx-review) — eine OpenAI-kompatible Engine für Apple Silicon.',
          '[mlxcel-Rezension](/de/power-local-llm/mlxcel-review) — ein Rust-Runtime für Apple Silicon und NVIDIA CUDA.',
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Closed-Source-Desktop-App mit Modellbrowser.',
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
    title: 'Reseña de MLX Studio: el servidor vMLX escucha en todas las interfaces',
    seoTitle: 'Reseña de MLX Studio: servidor abierto a toda la red',
    intro: 'MLX Studio es una app gratuita para Mac que, según su creador, ofrece chat, herramientas de programación, generación de imágenes y vídeo y un servidor de API local en Apple Silicon, con el motor de código abierto vMLX. Esta reseña recoge su web, su página de descarga, su documentación en GitHub y las notas de versión leídas el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'MLX Studio es una app gratuita de IA local para Mac con el motor abierto vMLX. Según la documentación, su servidor escucha en todas las interfaces.',
    twitterDescription: 'MLX Studio es una app gratuita de IA local para Mac con el motor abierto vMLX. Según la documentación, su servidor escucha en todas las interfaces.',
    audience: 'Propietarios de Mac que quieren saber qué son MLX Studio y vMLX, qué se ejecuta en local, qué valores de red por defecto indica la documentación, qué omite la web sobre su responsable y qué afirmaciones del creador siguen sin verificarse.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de MLX Studio',
    targetKeywords: [
      'reseña mlx studio',
      'mlx studio',
      'vmlx',
      'reseña vmlx',
      'mlx studio apple silicon',
      'mlx studio ia local',
      'mlx studio vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio (basada en vMLX 1.6.104, publicada el 25 de diciembre de 2026) es una app de escritorio gratuita para Mac con Apple Silicon y licencia Apache-2.0 que, según su creador, ejecuta en tu equipo chat, 20 herramientas integradas, generación de imágenes y vídeo y un servidor local compatible con OpenAI, Anthropic y Ollama; según la referencia de configuración del creador, el servidor independiente de vMLX escucha en 0.0.0.0, es decir, en todas las interfaces de red, y no tiene clave de API salvo que la definas.** Las únicas fuentes son la web y la documentación del proyecto, y todo lo descrito aquí son afirmaciones del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿MLX Studio es IA local?',
        answer: 'Según su web, sí: la inferencia de texto, visión, imagen y vídeo se ejecuta en tu Mac y solo hace falta internet para descargar modelos, aunque también puedes conectar endpoints remotos compatibles con OpenAI o Anthropic y usar herramientas de búsqueda web.',
        bullets: [
          'Necesita un Mac con Apple Silicon (M1 a M5), macOS 14.5 o posterior y al menos 8 GB de memoria unificada.',
          'Se instala desde un DMG firmado, que según el creador está notarizado por Apple, o el motor se instala aparte con pip.',
          'La app y el motor forman un único proyecto de código abierto con licencia Apache-2.0.',
          'La web no tiene política de privacidad, aviso legal ni página de información, y no nombra ninguna dirección de empresa ni país.',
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
        label: 'Antes de instalar MLX Studio',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es MLX Studio?',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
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
            text: 'MLX Studio es una app gratuita para Mac que ejecuta modelos de IA locales en Apple Silicon con el motor de código abierto vMLX, con chat, herramientas de programación, generación de imágenes y vídeo y una API local.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un DMG, dejas que la app configure su motor, eliges un modelo de Hugging Face y chateas, o ejecutas el motor con pip y apuntas otras herramientas a su API local.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.6.104 se publicó el 25 de diciembre de 2026 tras cuatro versiones en una semana, y el repositorio data de febrero de 2026; no se aplica aviso de proyecto abandonado.',
          'Instalación: un DMG por generación de macOS o `pip install vmlx`; el primer arranque configura el motor.',
          'Modelos: los modelos MLX y JANG de Hugging Face se ejecutan en local y los endpoints remotos son opcionales.',
          'Creador: la web nombra a Eric Jinho Jang como autor; la página de descarga nombra a ShieldStack LLC como identidad de firma, y no se indica ningún país.',
          'Base: web, página de descarga, documentación de GitHub y notas de versión, leídas el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido MLX Studio ni vMLX. Las afirmaciones sobre velocidad, seguridad y privacidad son las del propio proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar MLX Studio',
        content: '**MLX Studio da a los modelos herramientas de archivos, shell y web y ejecuta un servidor local, así que lee sus valores de red por defecto y lo que la web omite antes de usarla.**',
        items: [
          'Lo que la web no destaca: según la [referencia de configuración](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), el comando independiente `vmlx serve` usa por defecto el host 0.0.0.0, que acepta conexiones de otros dispositivos, y su opción `--api-key` no tiene valor por defecto; el ejemplo del README muestra el servidor en `0.0.0.0:8000`.',
          'Responsable: la web no tiene política de privacidad, aviso legal ni página de información (cada una devuelve una página de error), nombra a Eric Jinho Jang como autor y no da dirección de empresa ni país; la [página de descarga](https://mlx.studio/download/) nombra a ShieldStack LLC como firmante con Developer ID.',
          'Límites conocidos: los Mac con Intel no son compatibles, la inferencia local exige macOS 14.5 o posterior y el creador indica 8 GB de memoria unificada como mínimo y 16 GB o más como recomendado.',
          'Precaución: las herramientas integradas pueden leer, escribir, mover y borrar archivos y ejecutar comandos de shell, algo que según la web controlan los ajustes de aprobación del espacio de trabajo; PromptQuorum no probó esos controles.',
          'Alternativas: [oMLX](/es/power-local-llm/omlx-review), [Rapid-MLX](/es/power-local-llm/rapid-mlx-review), [mlxcel](/es/power-local-llm/mlxcel-review) o [LM Studio](/es/power-local-llm/lm-studio-review), según quieras un motor orientado a servidor, un runtime en Rust o una app madura de código cerrado.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MLX Studio.',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: '¿Qué es MLX Studio?',
        content: [
          '**MLX Studio es la app de escritorio y vMLX es el motor de inferencia que lleva dentro; según el creador, ambos se distribuyen como un único proyecto.** La app reúne chat en streaming con paneles de razonamiento, 20 herramientas integradas para archivos, búsqueda, shell, git, web y portapapeles, estudios de imagen y vídeo, un explorador de modelos de Hugging Face, un conversor de GGUF y JANG y un servidor de API de un solo puerto para Claude Code, Codex y Cursor.',
          'Se publica en [mlx.studio](https://mlx.studio/) y en [GitHub](https://github.com/jjang-ai/vmlx), y el pie de la web acredita a Eric Jinho Jang. PromptQuorum trata la app y el motor como una sola entrada porque el creador también lo hace.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**MLX Studio se descarga como DMG desde la web del creador o desde GitHub Releases, y el motor vMLX también se puede instalar con pip.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac, macOS 26.2 o posterior',
            'Cómo conseguirlo': '[DMG Tahoe](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            'Opción': 'Mac, macOS 14.5 a 15',
            'Cómo conseguirlo': '[DMG Sequoia](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            'Opción': 'Página de descarga',
            'Cómo conseguirlo': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            'Opción': 'Solo el motor',
            'Cómo conseguirlo': '`pip install vmlx`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[mlx.studio](https://mlx.studio/)',
          },
          {
            'Opción': 'Web del motor',
            'Cómo conseguirlo': '[vmlx.net](https://vmlx.net)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: 'Versión revisada: 1.6.104, publicada el 25 de diciembre de 2026 según la página de versiones de GitHub; ese mismo día se preparaba una versión más nueva, y esta es la última actualización publicada del proyecto en el momento de la comprobación. El creador indica valores SHA-256 en su página de descarga y recomienda verificarlos antes de abrir. La app es gratuita y no requiere cuenta; no se encontró ningún plan de pago. PromptQuorum no la descargó ni la ejecutó.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**MLX Studio solo funciona en Mac con Apple Silicon; el tamaño de los modelos que puedes ejecutar depende de tu memoria unificada.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Procesador',
            'Lo que dicen las fuentes': 'Apple Silicon, M1 a M5; Intel no es compatible',
          },
          {
            Elemento: 'macOS',
            'Lo que dicen las fuentes': '14.5 o posterior para inferencia local; 14 o posterior para endpoints remotos',
          },
          {
            Elemento: 'Memoria',
            'Lo que dicen las fuentes': 'Mínimo 8 GB, recomendado 16 GB o más',
          },
          {
            Elemento: 'Almacenamiento',
            'Lo que dicen las fuentes': '2 GB para la app más pesos de modelos y caché SSD opcional',
          },
          {
            Elemento: 'Modelos grandes',
            'Lo que dicen las fuentes': 'El creador cita 128 GB para los mayores modelos de mezcla de expertos',
          },
          {
            Elemento: 'Solo el motor',
            'Lo que dicen las fuentes': 'Python con `pip install vmlx`; en macOS 14 o posterior, `uv`, `pipx` o un entorno virtual',
          },
        ],
        note: 'Son los requisitos del creador; PromptQuorum no comprobó cómo rinde ningún modelo en un Mac concreto.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo que sigue procede de la web o de la documentación; nada se ha probado.**',
        ],
        items: [
          '**Chat y herramientas.** Chat en streaming con paneles de razonamiento y 20 herramientas integradas para archivos, búsqueda, comandos de shell, git, descarga web y portapapeles, con controles de aprobación del espacio de trabajo.',
          '**Servidor de API local.** Un puerto sirve OpenAI Chat, OpenAI Responses, Anthropic Messages y Ollama, con configuración en un clic para Claude Code, Codex y Cursor.',
          '**Imagen y vídeo.** Generación y edición local de imágenes y generación de vídeo con una API al estilo OpenAI, con una larga lista de modelos cuantizados.',
          '**Entrada multimodal.** Se pueden arrastrar imágenes, audio y vídeo al chat para modelos que los admiten, y incluye reproducción de texto a voz.',
          '**Herramientas de modelos.** Un explorador de modelos MLX y JANG de Hugging Face, inspección de safetensors y un conversor local de GGUF.',
          '**Endpoints remotos.** Se puede conectar cualquier endpoint compatible con OpenAI o Anthropic y usarlo con el mismo chat y las mismas herramientas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el creador, toda la inferencia de texto, visión, imagen y vídeo se ejecuta en tu Mac y solo hace falta internet para descargar modelos.** Los endpoints remotos son opcionales, y entonces tus prompts van a ese proveedor; las herramientas integradas de búsqueda y descarga web también contactan con la web cuando se ejecutan.',
          'La web no tiene política de privacidad, así que no se encontró qué más guarda o envía la app; la política de seguridad del proyecto indica que los ajustes secretos, como las claves de API, son solo de escritura en la mensajería interna de la app. La dirección por defecto del servidor independiente se describe en «Antes de instalar».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones de los responsables, no resultados de una auditoría. PromptQuorum no ha leído el código fuente a fondo ni inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de Mac con Apple Silicon** que quieren una app gratuita para chat local, generación de imágenes y una API local.',
          '**Desarrolladores que usan Claude Code, Codex o Cursor** y quieren un endpoint local compatible con OpenAI o Anthropic en su Mac.',
          '**Personas que ya ejecutan modelos MLX** y quieren una app gráfica con explorador de Hugging Face y conversor.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Afirmaciones de velocidad.** La web muestra multiplicadores frente a LM Studio y cifras de tokens por segundo en Mac concretos; son del creador, dependen de ajustes y hardware que PromptQuorum no tiene y ninguna se reprodujo.',
          '**Notarización.** La página de descarga dice que los DMG están firmados y notarizados por Apple; PromptQuorum no lo comprobó.',
          '**Privacidad.** Las afirmaciones de funcionamiento solo local y de ausencia de analítica no se compararon con el código ni con el tráfico de red.',
          '**Responsable.** La web nombra a un autor y a una empresa firmante, pero ningún país, así que se desconocen la jurisdicción y las condiciones de soporte.',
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
            App: '[oMLX](/es/power-local-llm/omlx-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Servidor de inferencia MLX con caché SSD paginada, creado para impulsar agentes de programación locales',
          },
          {
            App: '[Rapid-MLX](/es/power-local-llm/rapid-mlx-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Motor compatible con OpenAI para Apple Silicon, creado como backend de herramientas de programación',
          },
          {
            App: '[mlxcel](/es/power-local-llm/mlxcel-review)',
            Plataformas: 'Mac, Linux, Windows',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Runtime nativo en Rust para Apple Silicon y NVIDIA CUDA',
          },
          {
            App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / propietaria',
            'Diferencia clave': 'App de escritorio de código cerrado con explorador de modelos y modo servidor',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha. Ninguna se probó frente a MLX Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿MLX Studio es lo mismo que vMLX?',
            a: 'Según el creador, no: MLX Studio es la app de escritorio y vMLX es el motor de inferencia de código abierto que lleva dentro, que también puedes ejecutar solo con pip.',
          },
          {
            q: '¿Funciona MLX Studio sin internet?',
            a: 'La web dice que solo la descarga de modelos necesita internet. PromptQuorum no lo probó sin conexión, y sus herramientas de búsqueda y descarga web necesitan conexión.',
          },
          {
            q: '¿Se puede acceder al servidor local desde otros dispositivos?',
            a: 'La referencia de configuración da 0.0.0.0 como host por defecto del servidor independiente y ninguna clave de API por defecto; define tú el host y la clave si quieres restringirlo. PromptQuorum no comprobó cómo lo configura la app de escritorio.',
          },
          {
            q: '¿Funciona en un Mac con Intel o en Windows?',
            a: 'No. El creador indica solo Mac con Apple Silicon y dice que los Mac con Intel no son compatibles.',
          },
          {
            q: '¿Quién hace MLX Studio y cuál es la última versión?',
            a: 'La web acredita a Eric Jinho Jang y no da dirección de empresa ni país, así que el directorio no muestra bandera de sede. La última versión es la [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104), publicada el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'MLX Studio es una app gratuita para Apple Silicon, de rápida evolución, que según su creador combina chat local, herramientas de programación, generación de imágenes y vídeo y un servidor local multiprotocolo sobre el motor abierto vMLX. En contra, la documentación indica para el servidor independiente un valor por defecto en todas las interfaces de red y sin clave, la web no tiene política de privacidad ni país indicado, las comparaciones de velocidad del creador no están verificadas y PromptQuorum no ejecutó nada. Verifica las sumas de comprobación, define host y clave de API si sirves el motor y revisa las aprobaciones de herramientas antes de dar a un modelo acceso a archivos y shell.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de MLX Studio](https://mlx.studio/) — resumen del producto, funciones y cifras del creador, consultada el 25 de diciembre de 2026.',
          '[Página de descarga](https://mlx.studio/download/) — compilaciones, requisitos y declaración de firma.',
          '[vMLX en GitHub](https://github.com/jjang-ai/vmlx) — README, licencia Apache-2.0, SECURITY.md y versión v1.6.104.',
          '[Referencia de configuración](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — valores por defecto de host y clave de API.',
          '[Versión v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — notas de versión y archivos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de oMLX](/es/power-local-llm/omlx-review) — un servidor de inferencia MLX con caché SSD paginada.',
          '[Reseña de Rapid-MLX](/es/power-local-llm/rapid-mlx-review) — un motor compatible con OpenAI para Apple Silicon.',
          '[Reseña de mlxcel](/es/power-local-llm/mlxcel-review) — un runtime en Rust para Apple Silicon y NVIDIA CUDA.',
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio de código cerrado con explorador de modelos.',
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
    title: 'Avis sur MLX Studio : le serveur vMLX écoute sur toutes les interfaces',
    seoTitle: 'Avis MLX Studio : serveur ouvert à tout le réseau',
    intro: 'MLX Studio est une app Mac gratuite qui, selon son éditeur, propose chat, outils de programmation, génération d’images et de vidéos et un serveur d’API local sur Apple Silicon, avec le moteur open source vMLX. Cet avis reprend son site, sa page de téléchargement, sa documentation GitHub et ses notes de version lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'MLX Studio est une app Mac gratuite d’IA locale avec le moteur ouvert vMLX. Selon la doc, son serveur autonome écoute sur toutes les interfaces.',
    twitterDescription: 'MLX Studio est une app Mac gratuite d’IA locale avec le moteur ouvert vMLX. Selon la doc, son serveur autonome écoute sur toutes les interfaces.',
    audience: 'Les propriétaires de Mac qui veulent savoir ce que sont MLX Studio et vMLX, ce qui tourne en local, quels réglages réseau par défaut la documentation indique, ce que le site ne dit pas sur son exploitant et quelles affirmations de l’éditeur restent non vérifiées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis MLX Studio',
    targetKeywords: [
      'avis mlx studio',
      'mlx studio',
      'vmlx',
      'avis vmlx',
      'mlx studio apple silicon',
      'mlx studio ia locale',
      'mlx studio vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio (fondée sur vMLX 1.6.104, publiée le 25 décembre 2026) est une app de bureau gratuite pour Mac Apple Silicon sous licence Apache-2.0 qui, selon son éditeur, exécute sur votre ordinateur chat, 20 outils intégrés, génération d’images et de vidéos et un serveur local compatible OpenAI, Anthropic et Ollama ; selon la référence de configuration de l’éditeur, le serveur vMLX autonome écoute sur 0.0.0.0, c’est-à-dire sur toutes les interfaces réseau, et n’a pas de clé d’API sauf si vous en définissez une.** Le site et la documentation du projet sont les seules sources, et tout ce qui est décrit ici relève des déclarations du projet lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'MLX Studio est-il de l’IA locale ?',
        answer: 'Selon son site, oui : l’inférence de texte, de vision, d’images et de vidéos s’exécute sur votre Mac et Internet ne sert qu’à télécharger des modèles, mais vous pouvez aussi connecter des points d’accès distants compatibles OpenAI ou Anthropic et utiliser des outils de recherche web.',
        bullets: [
          'Il faut un Mac Apple Silicon (M1 à M5) sous macOS 14.5 ou plus récent avec au moins 8 Go de mémoire unifiée.',
          'Il s’installe depuis un DMG signé, que l’éditeur dit notarié par Apple, ou le moteur s’installe séparément avec pip.',
          'L’app et le moteur forment un seul projet open source sous licence Apache-2.0.',
          'Le site n’a ni politique de confidentialité, ni mentions légales, ni page à propos, et ne cite aucune adresse d’entreprise ni aucun pays.',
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
        label: 'Avant d’installer MLX Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que MLX Studio ?',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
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
            text: 'MLX Studio est une app Mac gratuite qui exécute des modèles d’IA locaux sur Apple Silicon avec le moteur open source vMLX, avec chat, outils de programmation, génération d’images et de vidéos et une API locale.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un DMG, laissez l’app configurer son moteur, choisissez un modèle sur Hugging Face et discutez, ou vous lancez le moteur avec pip et pointez d’autres outils vers son API locale.',
          },
        ],
        items: [
          'Maintenance : la version 1.6.104 est parue le 25 décembre 2026 après quatre versions en une semaine, et le dépôt date de février 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Installation : un DMG par génération de macOS ou `pip install vmlx` ; le premier lancement configure le moteur.',
          'Modèles : les modèles MLX et JANG de Hugging Face tournent en local, les points d’accès distants sont facultatifs.',
          'Éditeur : le site cite Eric Jinho Jang comme auteur ; la page de téléchargement cite ShieldStack LLC comme identité de signature, et aucun pays n’est indiqué.',
          'Base : site, page de téléchargement, documentation GitHub et notes de version, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré MLX Studio ou vMLX. Les affirmations sur la vitesse, la sécurité et la confidentialité sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer MLX Studio',
        content: '**MLX Studio donne aux modèles des outils de fichiers, de shell et de web et lance un serveur local ; lisez donc ses réglages réseau par défaut et ce que le site omet avant de l’utiliser.**',
        items: [
          'Ce que le site ne met pas en avant : selon la [référence de configuration](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), la commande autonome `vmlx serve` utilise par défaut l’hôte 0.0.0.0, qui accepte les connexions d’autres appareils, et son option `--api-key` n’a aucune valeur par défaut ; l’exemple du README montre le serveur sur `0.0.0.0:8000`.',
          'Exploitant : le site n’a ni politique de confidentialité, ni mentions légales, ni page à propos (chacune renvoie une page d’erreur), cite Eric Jinho Jang comme auteur et ne donne ni adresse d’entreprise ni pays ; la [page de téléchargement](https://mlx.studio/download/) cite ShieldStack LLC comme signataire Developer ID.',
          'Limites connues : les Mac Intel ne sont pas pris en charge, l’inférence locale exige macOS 14.5 ou plus récent, et l’éditeur indique 8 Go de mémoire unifiée au minimum et 16 Go ou plus recommandés.',
          'Prudence : les outils intégrés peuvent lire, écrire, déplacer et supprimer des fichiers et exécuter des commandes shell, ce que le site dit contrôlé par des réglages d’approbation de l’espace de travail ; PromptQuorum n’a pas testé ces contrôles.',
          'Alternatives : [oMLX](/fr/power-local-llm/omlx-review), [Rapid-MLX](/fr/power-local-llm/rapid-mlx-review), [mlxcel](/fr/power-local-llm/mlxcel-review) ou [LM Studio](/fr/power-local-llm/lm-studio-review), selon que vous voulez un moteur orienté serveur, un runtime en Rust ou une app mûre à code fermé.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé MLX Studio.',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'Qu’est-ce que MLX Studio ?',
        content: [
          '**MLX Studio est l’app de bureau et vMLX le moteur d’inférence qu’elle contient ; selon l’éditeur, les deux sont livrés comme un seul projet.** L’app réunit un chat en streaming avec panneaux de raisonnement, 20 outils intégrés pour les fichiers, la recherche, le shell, git, le web et le presse-papiers, des studios d’images et de vidéos, un navigateur de modèles Hugging Face, un convertisseur GGUF et JANG et un serveur d’API sur un seul port pour Claude Code, Codex et Cursor.',
          'Elle est publiée sur [mlx.studio](https://mlx.studio/) et sur [GitHub](https://github.com/jjang-ai/vmlx), et le pied de page du site cite Eric Jinho Jang. PromptQuorum traite l’app et le moteur comme une seule entrée, car l’éditeur fait de même.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**MLX Studio se télécharge en DMG depuis le site de l’éditeur ou GitHub Releases, et le moteur vMLX peut aussi s’installer avec pip.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac, macOS 26.2 ou plus récent',
            'Comment l’obtenir': '[DMG Tahoe](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            Option: 'Mac, macOS 14.5 à 15',
            'Comment l’obtenir': '[DMG Sequoia](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            Option: 'Page de téléchargement',
            'Comment l’obtenir': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            Option: 'Moteur seul',
            'Comment l’obtenir': '`pip install vmlx`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[mlx.studio](https://mlx.studio/)',
          },
          {
            Option: 'Site du moteur',
            'Comment l’obtenir': '[vmlx.net](https://vmlx.net)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: 'Version examinée : 1.6.104, publiée le 25 décembre 2026 selon la page de versions GitHub ; une version plus récente était en préparation le même jour, et celle-ci est la dernière mise à jour publiée du projet au moment de la vérification. L’éditeur indique des valeurs SHA-256 sur sa page de téléchargement et conseille de les vérifier avant d’ouvrir. L’app est gratuite et sans compte ; aucune offre payante n’a été trouvée. PromptQuorum ne l’a ni téléchargée ni exécutée.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**MLX Studio ne tourne que sur les Mac Apple Silicon ; la taille des modèles que vous pouvez exécuter dépend de votre mémoire unifiée.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Processeur',
            'Ce que disent les sources': 'Apple Silicon, M1 à M5 ; Intel non pris en charge',
          },
          {
            'Élément': 'macOS',
            'Ce que disent les sources': '14.5 ou plus récent en local ; 14 ou plus récent pour les points d’accès distants',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': '8 Go minimum, 16 Go ou plus recommandés',
          },
          {
            'Élément': 'Stockage',
            'Ce que disent les sources': '2 Go pour l’app plus poids des modèles et cache SSD facultatif',
          },
          {
            'Élément': 'Gros modèles',
            'Ce que disent les sources': 'L’éditeur cite 128 Go pour les plus grands modèles à mélange d’experts',
          },
          {
            'Élément': 'Moteur seul',
            'Ce que disent les sources': 'Python avec `pip install vmlx` ; sous macOS 14 et plus, `uv`, `pipx` ou un environnement virtuel',
          },
        ],
        note: 'Ce sont les exigences de l’éditeur ; PromptQuorum n’a pas vérifié les performances d’un modèle sur un Mac donné.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site ou de la documentation ; rien n’a été testé.**',
        ],
        items: [
          '**Chat et outils.** Chat en streaming avec panneaux de raisonnement et 20 outils intégrés pour les fichiers, la recherche, les commandes shell, git, la récupération web et le presse-papiers, avec contrôles d’approbation de l’espace de travail.',
          '**Serveur d’API local.** Un seul port sert OpenAI Chat, OpenAI Responses, Anthropic Messages et Ollama, avec configuration en un clic pour Claude Code, Codex et Cursor.',
          '**Images et vidéos.** Génération et retouche d’images en local et génération de vidéos avec une API de style OpenAI, avec une longue liste de modèles quantifiés.',
          '**Entrée multimodale.** On peut déposer images, audio et vidéo dans le chat pour les modèles qui les acceptent, et la lecture vocale du texte est intégrée.',
          '**Outils de modèles.** Un navigateur de modèles MLX et JANG sur Hugging Face, l’inspection de safetensors et un convertisseur GGUF local.',
          '**Points d’accès distants.** Tout point d’accès compatible OpenAI ou Anthropic peut être connecté et utilisé avec le même chat et les mêmes outils.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon l’éditeur, toute l’inférence de texte, de vision, d’images et de vidéos s’exécute sur votre Mac et Internet ne sert qu’à télécharger des modèles.** Les points d’accès distants sont facultatifs, et vos prompts partent alors chez ce fournisseur ; les outils intégrés de recherche et de récupération web contactent aussi le web quand ils s’exécutent.',
          'Le site n’a pas de politique de confidentialité, on n’a donc pas trouvé ce que l’app stocke ou envoie d’autre ; la politique de sécurité du projet indique que les réglages secrets, comme les clés d’API, sont en écriture seule dans la messagerie interne de l’app. L’adresse par défaut du serveur autonome est décrite sous « Avant d’installer ».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations des responsables, pas des résultats d’audit. PromptQuorum n’a ni lu le code source en profondeur ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les propriétaires de Mac Apple Silicon** qui veulent une app gratuite pour le chat local, la génération d’images et une API locale.',
          '**Les développeurs qui utilisent Claude Code, Codex ou Cursor** et veulent un point d’accès local compatible OpenAI ou Anthropic sur leur Mac.',
          '**Les personnes qui exécutent déjà des modèles MLX** et veulent une app graphique avec navigateur Hugging Face et convertisseur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Affirmations de vitesse.** Le site montre des multiples d’accélération face à LM Studio et des chiffres de jetons par seconde sur des Mac précis ; ils viennent de l’éditeur, dépendent de réglages et d’un matériel que PromptQuorum n’a pas, et aucun n’a été reproduit.',
          '**Notarisation.** La page de téléchargement dit que les DMG sont signés et notariés par Apple ; PromptQuorum ne l’a pas vérifié.',
          '**Confidentialité.** Les affirmations de fonctionnement purement local et d’absence d’analyse n’ont été comparées ni au code ni au trafic réseau.',
          '**Exploitant.** Le site cite un auteur et une société signataire mais aucun pays, donc la juridiction et les conditions d’assistance sont inconnues.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            App: '[oMLX](/fr/power-local-llm/omlx-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Serveur d’inférence MLX avec cache SSD paginé, conçu pour alimenter des agents de code locaux',
          },
          {
            App: '[Rapid-MLX](/fr/power-local-llm/rapid-mlx-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Moteur compatible OpenAI pour Apple Silicon, conçu comme backend d’outils de programmation',
          },
          {
            App: '[mlxcel](/fr/power-local-llm/mlxcel-review)',
            Plateformes: 'Mac, Linux, Windows',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Runtime natif en Rust pour Apple Silicon et NVIDIA CUDA',
          },
          {
            App: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / propriétaire',
            'Différence clé': 'App de bureau à code fermé avec navigateur de modèles et mode serveur',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque application sur sa propre fiche. Aucune n’a été testée face à MLX Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'MLX Studio est-il la même chose que vMLX ?',
            a: 'Selon l’éditeur, non : MLX Studio est l’app de bureau et vMLX le moteur d’inférence open source qu’elle contient, que l’on peut aussi exécuter seul avec pip.',
          },
          {
            q: 'MLX Studio fonctionne-t-il sans internet ?',
            a: 'Le site dit que seul le téléchargement des modèles exige Internet. PromptQuorum ne l’a pas testé hors ligne, et ses outils de recherche et de récupération web exigent une connexion.',
          },
          {
            q: 'Le serveur local est-il accessible depuis d’autres appareils ?',
            a: 'La référence de configuration donne 0.0.0.0 comme hôte par défaut du serveur autonome et aucune clé d’API par défaut ; définissez vous-même l’hôte et la clé pour le restreindre. PromptQuorum n’a pas vérifié comment l’app de bureau les règle.',
          },
          {
            q: 'Fonctionne-t-il sur un Mac Intel ou sous Windows ?',
            a: 'Non. L’éditeur ne cite que les Mac Apple Silicon et dit que les Mac Intel ne sont pas pris en charge.',
          },
          {
            q: 'Qui fait MLX Studio, et quelle est la dernière version ?',
            a: 'Le site cite Eric Jinho Jang et ne donne ni adresse d’entreprise ni pays, donc l’annuaire n’affiche pas de drapeau de siège. La dernière version est la [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104), publiée le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MLX Studio est une app gratuite pour Apple Silicon qui évolue vite et qui, selon son éditeur, réunit chat local, outils de programmation, génération d’images et de vidéos et un serveur local multiprotocole sur le moteur ouvert vMLX. En contrepartie, la documentation indique pour le serveur autonome un réglage par défaut sur toutes les interfaces réseau et sans clé, le site n’a ni politique de confidentialité ni pays indiqué, les comparaisons de vitesse de l’éditeur ne sont pas vérifiées et PromptQuorum n’a rien exécuté. Vérifiez les sommes de contrôle, définissez hôte et clé d’API si vous servez le moteur, et passez en revue les approbations d’outils avant de donner à un modèle l’accès aux fichiers et au shell.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de MLX Studio](https://mlx.studio/) — présentation du produit, fonctions et chiffres de l’éditeur, consultés le 25 décembre 2026.',
          '[Page de téléchargement](https://mlx.studio/download/) — versions, prérequis et déclaration de signature.',
          '[vMLX sur GitHub](https://github.com/jjang-ai/vmlx) — README, licence Apache-2.0, SECURITY.md et version v1.6.104.',
          '[Référence de configuration](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — valeurs par défaut de l’hôte et de la clé d’API.',
          '[Version v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — notes de version et fichiers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur oMLX](/fr/power-local-llm/omlx-review) — un serveur d’inférence MLX avec cache SSD paginé.',
          '[Avis sur Rapid-MLX](/fr/power-local-llm/rapid-mlx-review) — un moteur compatible OpenAI pour Apple Silicon.',
          '[Avis sur mlxcel](/fr/power-local-llm/mlxcel-review) — un runtime en Rust pour Apple Silicon et NVIDIA CUDA.',
          '[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — une app de bureau à code fermé avec navigateur de modèles.',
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
    title: 'MLX Studioレビュー：vMLXサーバーは初期設定で全インターフェースを待ち受け',
    seoTitle: 'MLX Studioレビュー：サーバーの初期設定に注意',
    intro: 'MLX Studioは無料のMacアプリで、開発元によると、オープンソースのvMLXエンジンを使い、Apple Silicon上でチャット、コーディング用ツール、画像・動画生成、ローカルAPIサーバーを提供します。本レビューは2026年12月25日に確認した公式サイト、ダウンロードページ、GitHubのドキュメント、リリースノートに基づいており、PromptQuorumはMLX Studioをインストールも実行もしていません。',
    metaDescription: 'MLX StudioはオープンなvMLXエンジンを使うApple Silicon向けの無料ローカルAIアプリです。ドキュメントによると単体サーバーは全インターフェースで待ち受けます。',
    twitterDescription: 'MLX StudioはオープンなvMLXエンジンを使うApple Silicon向けの無料ローカルAIアプリです。ドキュメントによると単体サーバーは全インターフェースで待ち受けます。',
    audience: 'MLX StudioとvMLXが何か、何がローカルで動くか、ドキュメントが示すネットワークの初期設定、サイトが運営者について語らない点、開発元の主張のうち未確認のものを知りたいMacユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLX Studio レビュー',
    targetKeywords: [
      'mlx studio レビュー',
      'mlx studio',
      'vmlx',
      'vmlx レビュー',
      'mlx studio apple silicon',
      'mlx studio ローカルai',
      'mlx studio lm studio 比較',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio（vMLX 1.6.104ベース、2026年12月25日公開）は、Apache-2.0ライセンスのApple Silicon向け無料のMacデスクトップアプリで、開発元によると、チャット、20個の内蔵ツール、画像・動画生成、OpenAI・Anthropic・Ollama互換のローカルサーバーを自分のコンピューターで実行します。開発元の設定リファレンスによると、単体のvMLXサーバーは0.0.0.0、つまりすべてのネットワークインターフェースで待ち受け、自分で設定しない限りAPIキーはありません。** 情報源は公式サイトとプロジェクトのドキュメントだけで、ここに書いた動作はすべてプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'MLX Studioはローカル AIですか？',
        answer: '公式サイトによるとそうです。テキスト、画像認識、画像生成、動画生成の推論はMac上で動き、インターネットが必要なのはモデルのダウンロードだけです。ただしOpenAI互換やAnthropicのリモートエンドポイントも接続でき、Web検索ツールも使えます。',
        bullets: [
          'macOS 14.5以降を搭載し、統合メモリが8 GB以上のApple Silicon Mac（M1〜M5）が必要です。',
          '署名済みのDMGからインストールします（開発元によるとAppleの公証済み）。エンジンだけをpipで入れることもできます。',
          'アプリとエンジンはApache-2.0の1つのオープンソースプロジェクトです。',
          'サイトにプライバシーポリシー、運営者情報、会社概要のページはなく、会社の住所も国も示されていません。',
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
        label: 'MLX Studioをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'MLX Studioとは',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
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
        label: '競合と代替ツール',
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
            text: 'MLX Studioは、オープンソースのvMLXエンジンでApple Silicon上のローカルAIモデルを動かす無料のMacアプリで、チャット、コーディング用ツール、画像・動画生成、ローカルAPIを備えます。',
          },
          {
            type: 'plain-terms',
            text: 'DMGをダウンロードしてアプリにエンジンを設定させ、Hugging Faceからモデルを選んでチャットします。pipでエンジンだけを動かし、ほかのツールからそのローカルAPIを使うこともできます。',
          },
        ],
        items: [
          'メンテナンス：バージョン1.6.104は約1週間で4回目のリリースとして2026年12月25日に公開され、リポジトリは2026年2月に作成されています。更新停止の警告は該当しません。',
          '導入：macOSの世代ごとにDMGが1つ、または`pip install vmlx`。初回起動でエンジンが設定されます。',
          'モデル：Hugging FaceのMLXモデルとJANGモデルがローカルで動き、リモートエンドポイントは任意です。',
          '開発元：サイトは作者としてEric Jinho Jangを挙げ、ダウンロードページは署名の主体としてShieldStack LLCを挙げていますが、国は示されていません。',
          '根拠：2026年12月25日に確認したサイト、ダウンロードページ、GitHubのドキュメント、リリースノート。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはMLX StudioもvMLXもインストール、実行、計測していません。以下の速度・安全性・プライバシーに関する記述はプロジェクト自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MLX Studioをインストールする前に',
        content: '**MLX Studioはモデルにファイル、シェル、Webのツールを与え、ローカルサーバーを動かします。実行する前に、ネットワークの初期設定とサイトが触れていない点を読んでください。**',
        items: [
          '公式サイトが前面に出していない点：[設定リファレンス](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md)によると、単体の`vmlx serve`コマンドは初期設定でホストが0.0.0.0（他の機器からの接続を受け付ける）で、`--api-key`オプションには初期値がありません。READMEの例も`0.0.0.0:8000`でサーバーが動く様子を示しています。',
          '運営者：サイトにプライバシーポリシー、運営者情報、会社概要のページはなく（いずれもエラーページ）、作者としてEric Jinho Jangを挙げるだけで会社の住所も国も示していません。[ダウンロードページ](https://mlx.studio/download/)は、Developer IDの署名者としてShieldStack LLCを挙げています。',
          '既知の制限：Intel Macは非対応で、ローカル推論にはmacOS 14.5以降が必要です。開発元は最小8 GB、推奨16 GB以上の統合メモリを挙げています。',
          '注意点：内蔵ツールはファイルの読み書き・移動・削除やシェルコマンドの実行ができ、サイトによればワークスペースの承認設定で制御されます。PromptQuorumはこの制御を試していません。',
          '代替ツール：サーバー重視のエンジンなら[oMLX](/ja/power-local-llm/omlx-review)や[Rapid-MLX](/ja/power-local-llm/rapid-mlx-review)、Rust製ランタイムなら[mlxcel](/ja/power-local-llm/mlxcel-review)、成熟したクローズドソースのアプリなら[LM Studio](/ja/power-local-llm/lm-studio-review)。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはMLX Studioをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'MLX Studioとは',
        content: [
          '**MLX Studioはデスクトップアプリで、vMLXはその中にある推論エンジンです。開発元によると、両者は1つのプロジェクトとして配布されます。** アプリには、推論過程パネル付きのストリーミングチャット、ファイル・検索・シェル・git・Web・クリップボード向けの20個の内蔵ツール、画像・動画スタジオ、Hugging Faceのモデルブラウザー、GGUFとJANGの変換ツール、Claude Code、Codex、Cursor向けの単一ポートのAPIサーバーが入っています。',
          '[mlx.studio](https://mlx.studio/)と[GitHub](https://github.com/jjang-ai/vmlx)で公開されており、サイトのフッターにはEric Jinho Jangの名前があります。開発元が1つのプロジェクトとして扱っているため、PromptQuorumもアプリとエンジンを1つの項目として扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**MLX Studioは開発元のサイトまたはGitHub ReleasesからDMGをダウンロードします。vMLXエンジンはpipでもインストールできます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac（macOS 26.2以降）',
            '入手方法': '[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            '項目': 'Mac（macOS 14.5〜15）',
            '入手方法': '[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            '項目': 'ダウンロードページ',
            '入手方法': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            '項目': 'エンジンのみ',
            '入手方法': '`pip install vmlx`',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[mlx.studio](https://mlx.studio/)',
          },
          {
            '項目': 'エンジンのサイト',
            '入手方法': '[vmlx.net](https://vmlx.net)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: '確認したバージョン：1.6.104。GitHubのリリースページによると2026年12月25日に公開されました。同日にさらに新しいリリースが準備されていましたが、確認時点で公開済みの最新の更新はこれです。開発元はダウンロードページにSHA-256値を載せ、開く前に確認するよう案内しています。アプリは無料でアカウント不要で、有料プランは見つかりませんでした。PromptQuorumはダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**MLX StudioはApple Silicon搭載のMacでのみ動きます。動かせるモデルの大きさは統合メモリによって決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'プロセッサー',
            '情報源の記述': 'Apple Silicon（M1〜M5）。Intelは非対応',
          },
          {
            '項目': 'macOS',
            '情報源の記述': 'ローカル推論は14.5以降、リモートエンドポイントは14以降',
          },
          {
            '項目': 'メモリ',
            '情報源の記述': '最小8 GB、推奨16 GB以上',
          },
          {
            '項目': 'ストレージ',
            '情報源の記述': 'アプリに2 GB、ほかにモデルの重みと任意のSSDキャッシュ',
          },
          {
            '項目': '大型モデル',
            '情報源の記述': '開発元は最大級のMoEモデルに128 GBを挙げています',
          },
          {
            '項目': 'エンジンのみ',
            '情報源の記述': 'Pythonで`pip install vmlx`。macOS 14以降では`uv`、`pipx`、仮想環境を使用',
          },
        ],
        note: 'これらは開発元が示す要件で、PromptQuorumは特定のMacでモデルがどう動くかを確認していません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイトまたはドキュメントに基づく内容で、テストはしていません。**',
        ],
        items: [
          '**チャットとツール。** 推論過程パネル付きのストリーミングチャットと、ファイル作業、検索、シェルコマンド、git、Web取得、クリップボードの20個の内蔵ツール。ワークスペースの承認設定があります。',
          '**ローカルAPIサーバー。** 1つのポートでOpenAI Chat、OpenAI Responses、Anthropic Messages、Ollamaに対応し、Claude Code、Codex、Cursor向けにワンクリックで設定できます。',
          '**画像と動画。** ローカルでの画像生成・編集と、OpenAI形式のAPIによる動画生成。量子化モデルが多数用意されています。',
          '**マルチモーダル入力。** 対応モデル向けに画像、音声、動画をチャットへドロップでき、テキスト読み上げも内蔵です。',
          '**モデルツール。** Hugging FaceのMLXモデルとJANGモデルのブラウザー、safetensorsの検査、ローカルのGGUF変換。',
          '**リモートエンドポイント。** OpenAI互換またはAnthropicのエンドポイントを接続し、同じチャットとツールで使えます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元によると、テキスト、画像認識、画像生成、動画生成の推論はすべてMac上で動き、インターネットが必要なのはモデルのダウンロードだけです。** リモートエンドポイントは任意で、使うとプロンプトはその事業者へ送られます。内蔵のWeb検索・取得ツールも、実行時にはWebへ接続します。',
          'サイトにプライバシーポリシーがないため、アプリがこれ以外に何を保存・送信するかは確認できませんでした。プロジェクトのセキュリティポリシーは、APIキーなどの秘密設定はアプリ内部のやり取りで書き込み専用だと述べています。単体サーバーの初期アドレスは「インストールする前に」に書いています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Apple SiliconのMacを持つ人**で、ローカルチャット、画像生成、ローカルAPIを1つの無料アプリで使いたい人。',
          '**Claude Code、Codex、Cursorを使う開発者**で、MacにOpenAI互換またはAnthropic互換のローカルエンドポイントがほしい人。',
          '**すでにMLXモデルを動かしている人**で、Hugging Faceブラウザーと変換ツール付きのGUIアプリがほしい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度の主張。** サイトはLM Studioに対する高速化の倍率や、特定のMacでの毎秒トークン数を示していますが、これらは開発元のものです。設定やPromptQuorumが持たないハードウェアに左右され、どれも再現していません。',
          '**公証。** ダウンロードページはDMGが署名済みでAppleの公証を受けていると述べていますが、PromptQuorumは確認していません。',
          '**プライバシー。** ローカルのみで動くことと分析機能がないことについての記述は、コードやネットワーク通信と照合していません。',
          '**運営者。** サイトは作者と署名会社を挙げるだけで国を示さないため、準拠する法域やサポート条件は不明です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[oMLX](/ja/power-local-llm/omlx-review)',
            '対応OS': 'Mac',
            '料金／ライセンス': '無料／Apache-2.0',
            '主な違い': 'ページ化されたSSDキャッシュを持つMLX推論サーバー。ローカルのコーディングエージェント向け',
          },
          {
            'アプリ': '[Rapid-MLX](/ja/power-local-llm/rapid-mlx-review)',
            '対応OS': 'Mac',
            '料金／ライセンス': '無料／Apache-2.0',
            '主な違い': 'Apple Silicon向けのOpenAI互換エンジン。コーディングツールのバックエンドとして作られている',
          },
          {
            'アプリ': '[mlxcel](/ja/power-local-llm/mlxcel-review)',
            '対応OS': 'Mac、Linux、Windows',
            '料金／ライセンス': '無料／Apache-2.0',
            '主な違い': 'Apple SiliconとNVIDIA CUDA向けのRustネイティブのランタイム',
          },
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／プロプライエタリ',
            '主な違い': 'モデルブラウザーとサーバーモードを備えたクローズドソースのデスクトップアプリ',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの現在の料金、ライセンス、対応OSは公式ページで確認してください。いずれもMLX Studioとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MLX StudioとvMLXは同じものですか？',
            a: '開発元によると別物です。MLX Studioはデスクトップアプリで、vMLXはその中にあるオープンソースの推論エンジンで、pipで単体でも動かせます。',
          },
          {
            q: 'MLX Studioはインターネットなしで動きますか？',
            a: 'サイトによればインターネットが必要なのはモデルのダウンロードだけです。PromptQuorumはオフラインでは試しておらず、Web検索・取得ツールには接続が必要です。',
          },
          {
            q: 'ローカルサーバーはほかの機器から届きますか？',
            a: '設定リファレンスは、単体サーバーの初期ホストを0.0.0.0、初期のAPIキーを無しとしています。制限したい場合はホストとキーを自分で設定してください。デスクトップアプリがどう設定するかはPromptQuorumは確認していません。',
          },
          {
            q: 'IntelのMacやWindowsで動きますか？',
            a: 'いいえ。開発元はApple SiliconのMacだけを挙げ、Intel Macは非対応だと述べています。',
          },
          {
            q: 'MLX Studioを作っているのは誰で、最新バージョンは何ですか？',
            a: 'サイトはEric Jinho Jangの名前を挙げていますが会社の住所も国も示していないため、ディレクトリに本社の旗は表示していません。最新リリースは2026年12月25日公開の[v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104)です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'MLX Studioは、開発元によるとローカルチャット、コーディング用ツール、画像・動画生成、複数プロトコル対応のローカルサーバーをオープンなvMLXエンジンの上にまとめた、無料で更新の速いApple Silicon向けアプリです。一方でドキュメントは、単体サーバーの初期設定が全ネットワークインターフェースでキーなしだと示しており、サイトにはプライバシーポリシーも国の記載もなく、開発元の速度比較は未検証で、PromptQuorumは何も実行していません。チェックサムを確認し、エンジンを公開するならホストとAPIキーを設定し、モデルにファイルとシェルのアクセスを与える前にツールの承認設定を見直してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[MLX Studio公式サイト](https://mlx.studio/) — 製品概要、機能、開発元の数値。2026年12月25日に確認。',
          '[ダウンロードページ](https://mlx.studio/download/) — ビルド、要件、署名に関する記述。',
          '[GitHubのvMLX](https://github.com/jjang-ai/vmlx) — README、Apache-2.0ライセンス、SECURITY.md、リリースv1.6.104。',
          '[設定リファレンス](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — サーバーのホストとAPIキーの初期値。',
          '[リリースv1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — リリースノートとファイル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[oMLXレビュー](/ja/power-local-llm/omlx-review) — ページ化されたSSDキャッシュを持つMLX推論サーバー。',
          '[Rapid-MLXレビュー](/ja/power-local-llm/rapid-mlx-review) — Apple Silicon向けのOpenAI互換エンジン。',
          '[mlxcelレビュー](/ja/power-local-llm/mlxcel-review) — Apple SiliconとNVIDIA CUDA向けのRustランタイム。',
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — モデルブラウザーを備えたクローズドソースのデスクトップアプリ。',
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
    title: 'Análise do MLX Studio: servidor vMLX escuta em todas as interfaces',
    seoTitle: 'Análise do MLX Studio: servidor aberto a toda a rede',
    intro: 'O MLX Studio é um app gratuito para Mac que, segundo o criador, oferece chat, ferramentas de programação, geração de imagens e vídeo e um servidor de API local no Apple Silicon, com o motor de código aberto vMLX. Esta análise reflete o site, a página de download, a documentação no GitHub e as notas de versão lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O MLX Studio é um app gratuito de IA local para Mac com o motor aberto vMLX. Segundo a documentação, o servidor escuta em todas as interfaces.',
    twitterDescription: 'O MLX Studio é um app gratuito de IA local para Mac com o motor aberto vMLX. Segundo a documentação, o servidor escuta em todas as interfaces.',
    audience: 'Donos de Mac que querem saber o que são o MLX Studio e o vMLX, o que roda localmente, quais padrões de rede a documentação indica, o que o site não diz sobre o responsável e quais afirmações do criador seguem sem verificação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do MLX Studio',
    targetKeywords: [
      'análise mlx studio',
      'mlx studio',
      'vmlx',
      'análise vmlx',
      'mlx studio apple silicon',
      'mlx studio ia local',
      'mlx studio vs lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O MLX Studio (baseado no vMLX 1.6.104, publicado em 25 de dezembro de 2026) é um app de desktop gratuito para Mac com Apple Silicon e licença Apache-2.0 que, segundo o criador, executa no seu computador chat, 20 ferramentas integradas, geração de imagens e vídeo e um servidor local compatível com OpenAI, Anthropic e Ollama; segundo a referência de configuração do criador, o servidor vMLX independente escuta em 0.0.0.0, ou seja, em todas as interfaces de rede, e não tem chave de API a menos que você defina uma.** O site e a documentação do projeto são as únicas fontes, e tudo o que é descrito aqui são declarações do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'O MLX Studio é IA local?',
        answer: 'Segundo o site, sim: a inferência de texto, visão, imagem e vídeo roda no seu Mac e a internet só é necessária para baixar modelos, embora você também possa conectar endpoints remotos compatíveis com OpenAI ou Anthropic e usar ferramentas de busca na web.',
        bullets: [
          'Exige um Mac com Apple Silicon (M1 a M5), macOS 14.5 ou posterior e pelo menos 8 GB de memória unificada.',
          'Instala-se a partir de um DMG assinado, que segundo o criador é notarizado pela Apple, ou o motor se instala à parte com pip.',
          'O app e o motor formam um único projeto de código aberto com licença Apache-2.0.',
          'O site não tem política de privacidade, aviso legal nem página sobre, e não cita endereço de empresa nem país.',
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
        label: 'Antes de instalar o MLX Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o MLX Studio?',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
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
            text: 'O MLX Studio é um app gratuito para Mac que roda modelos de IA locais no Apple Silicon com o motor de código aberto vMLX, com chat, ferramentas de programação, geração de imagens e vídeo e uma API local.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um DMG, deixa o app configurar seu motor, escolhe um modelo do Hugging Face e conversa, ou roda o motor com pip e aponta outras ferramentas para a API local.',
          },
        ],
        items: [
          'Manutenção: a versão 1.6.104 saiu em 25 de dezembro de 2026, após quatro versões em uma semana, e o repositório é de fevereiro de 2026; não se aplica aviso de projeto abandonado.',
          'Instalação: um DMG por geração do macOS ou `pip install vmlx`; a primeira execução configura o motor.',
          'Modelos: modelos MLX e JANG do Hugging Face rodam localmente, e endpoints remotos são opcionais.',
          'Criador: o site cita Eric Jinho Jang como autor; a página de download cita a ShieldStack LLC como identidade de assinatura, e nenhum país é informado.',
          'Base: site, página de download, documentação do GitHub e notas de versão, lidos em 25 de dezembro de 2026, sem teste próprio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o MLX Studio ou o vMLX. As afirmações sobre velocidade, segurança e privacidade são as do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o MLX Studio',
        content: '**O MLX Studio dá aos modelos ferramentas de arquivos, shell e web e executa um servidor local; leia os padrões de rede e o que o site omite antes de executá-lo.**',
        items: [
          'O que o site não destaca: segundo a [referência de configuração](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md), o comando independente `vmlx serve` usa por padrão o host 0.0.0.0, que aceita conexões de outros dispositivos, e a opção `--api-key` não tem valor padrão; o exemplo do README mostra o servidor em `0.0.0.0:8000`.',
          'Responsável: o site não tem política de privacidade, aviso legal nem página sobre (cada uma devolve uma página de erro), cita Eric Jinho Jang como autor e não informa endereço de empresa nem país; a [página de download](https://mlx.studio/download/) cita a ShieldStack LLC como signatária Developer ID.',
          'Limites conhecidos: Macs Intel não são compatíveis, a inferência local exige macOS 14.5 ou posterior, e o criador indica 8 GB de memória unificada como mínimo e 16 GB ou mais como recomendado.',
          'Cuidado: as ferramentas integradas podem ler, gravar, mover e apagar arquivos e executar comandos de shell, o que segundo o site é controlado por ajustes de aprovação da área de trabalho; a PromptQuorum não testou esses controles.',
          'Alternativas: [oMLX](/pt/power-local-llm/omlx-review), [Rapid-MLX](/pt/power-local-llm/rapid-mlx-review), [mlxcel](/pt/power-local-llm/mlxcel-review) ou [LM Studio](/pt/power-local-llm/lm-studio-review), conforme você queira um motor voltado a servidor, um runtime em Rust ou um app maduro de código fechado.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o MLX Studio.',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'O que é o MLX Studio?',
        content: [
          '**O MLX Studio é o app de desktop e o vMLX é o motor de inferência dentro dele; segundo o criador, os dois são distribuídos como um único projeto.** O app reúne chat em streaming com painéis de raciocínio, 20 ferramentas integradas para arquivos, busca, shell, git, web e área de transferência, estúdios de imagem e vídeo, um navegador de modelos do Hugging Face, um conversor GGUF e JANG e um servidor de API de uma única porta para Claude Code, Codex e Cursor.',
          'É publicado em [mlx.studio](https://mlx.studio/) e no [GitHub](https://github.com/jjang-ai/vmlx), e o rodapé do site credita Eric Jinho Jang. A PromptQuorum trata o app e o motor como uma única entrada porque o criador também o faz.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O MLX Studio é baixado como DMG no site do criador ou no GitHub Releases, e o motor vMLX também pode ser instalado com pip.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac, macOS 26.2 ou posterior',
            'Como obter': '[DMG Tahoe](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            'Opção': 'Mac, macOS 14.5 a 15',
            'Como obter': '[DMG Sequoia](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            'Opção': 'Página de download',
            'Como obter': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            'Opção': 'Só o motor',
            'Como obter': '`pip install vmlx`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[mlx.studio](https://mlx.studio/)',
          },
          {
            'Opção': 'Site do motor',
            'Como obter': '[vmlx.net](https://vmlx.net)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: 'Versão analisada: 1.6.104, publicada em 25 de dezembro de 2026 segundo a página de versões do GitHub; uma versão mais nova estava em preparação no mesmo dia, e esta é a atualização publicada mais recente do projeto na hora da verificação. O criador informa valores SHA-256 na página de download e manda conferi-los antes de abrir. O app é gratuito e sem conta; nenhum plano pago foi encontrado. A PromptQuorum não o baixou nem o executou.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O MLX Studio roda só em Macs com Apple Silicon; o tamanho dos modelos que você consegue executar depende da memória unificada.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Processador',
            'O que dizem as fontes': 'Apple Silicon, M1 a M5; Intel não é compatível',
          },
          {
            Item: 'macOS',
            'O que dizem as fontes': '14.5 ou posterior para inferência local; 14 ou posterior para endpoints remotos',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Mínimo de 8 GB, recomendado 16 GB ou mais',
          },
          {
            Item: 'Armazenamento',
            'O que dizem as fontes': '2 GB para o app mais pesos de modelos e cache SSD opcional',
          },
          {
            Item: 'Modelos grandes',
            'O que dizem as fontes': 'O criador cita 128 GB para os maiores modelos de mistura de especialistas',
          },
          {
            Item: 'Só o motor',
            'O que dizem as fontes': 'Python com `pip install vmlx`; no macOS 14 ou posterior, `uv`, `pipx` ou um ambiente virtual',
          },
        ],
        note: 'São os requisitos do criador; a PromptQuorum não verificou como um modelo se comporta em um Mac específico.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que segue vem do site ou da documentação; nada foi testado.**',
        ],
        items: [
          '**Chat e ferramentas.** Chat em streaming com painéis de raciocínio e 20 ferramentas integradas para arquivos, busca, comandos de shell, git, busca de páginas na web e área de transferência, com controles de aprovação da área de trabalho.',
          '**Servidor de API local.** Uma porta serve OpenAI Chat, OpenAI Responses, Anthropic Messages e Ollama, com configuração em um clique para Claude Code, Codex e Cursor.',
          '**Imagem e vídeo.** Geração e edição local de imagens e geração de vídeo com uma API no estilo OpenAI, com uma longa lista de modelos quantizados.',
          '**Entrada multimodal.** Imagens, áudio e vídeo podem ser soltos no chat para modelos que os aceitem, e há leitura de texto em voz alta.',
          '**Ferramentas de modelos.** Um navegador de modelos MLX e JANG do Hugging Face, inspeção de safetensors e um conversor GGUF local.',
          '**Endpoints remotos.** Qualquer endpoint compatível com OpenAI ou Anthropic pode ser conectado e usado com o mesmo chat e as mesmas ferramentas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o criador, toda a inferência de texto, visão, imagem e vídeo roda no seu Mac e a internet só é necessária para baixar modelos.** Endpoints remotos são opcionais, e então seus prompts vão para esse provedor; as ferramentas integradas de busca e de leitura de páginas também acessam a web quando são executadas.',
          'O site não tem política de privacidade, então não se encontrou o que mais o app guarda ou envia; a política de segurança do projeto diz que ajustes secretos, como chaves de API, são somente de escrita na comunicação interna do app. O endereço padrão do servidor independente é descrito em “Antes de instalar”.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações dos mantenedores, não resultados de auditoria. A PromptQuorum não leu o código-fonte a fundo nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de Mac com Apple Silicon** que querem um app gratuito para chat local, geração de imagens e uma API local.',
          '**Desenvolvedores que usam Claude Code, Codex ou Cursor** e querem um endpoint local compatível com OpenAI ou Anthropic no Mac.',
          '**Pessoas que já rodam modelos MLX** e querem um app gráfico com navegador do Hugging Face e conversor.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Afirmações de velocidade.** O site mostra multiplicadores de ganho sobre o LM Studio e números de tokens por segundo em Macs específicos; são do criador, dependem de ajustes e hardware que a PromptQuorum não tem e nenhum foi reproduzido.',
          '**Notarização.** A página de download diz que os DMGs são assinados e notarizados pela Apple; a PromptQuorum não verificou.',
          '**Privacidade.** As afirmações de funcionamento só local e de ausência de análises não foram comparadas com o código nem com o tráfego de rede.',
          '**Responsável.** O site cita um autor e uma empresa signatária, mas nenhum país, então jurisdição e termos de suporte são desconhecidos.',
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
            App: '[oMLX](/pt/power-local-llm/omlx-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Servidor de inferência MLX com cache SSD paginado, criado para dar suporte a agentes de programação locais',
          },
          {
            App: '[Rapid-MLX](/pt/power-local-llm/rapid-mlx-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Motor compatível com OpenAI para Apple Silicon, criado como backend de ferramentas de programação',
          },
          {
            App: '[mlxcel](/pt/power-local-llm/mlxcel-review)',
            Plataformas: 'Mac, Linux, Windows',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Runtime nativo em Rust para Apple Silicon e NVIDIA CUDA',
          },
          {
            App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / proprietária',
            'Diferença principal': 'App de desktop de código fechado com navegador de modelos e modo servidor',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página. Nenhum foi testado em comparação com o MLX Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O MLX Studio é o mesmo que o vMLX?',
            a: 'Segundo o criador, não: o MLX Studio é o app de desktop e o vMLX é o motor de inferência de código aberto dentro dele, que também pode ser executado sozinho com pip.',
          },
          {
            q: 'O MLX Studio funciona sem internet?',
            a: 'O site diz que só o download de modelos exige internet. A PromptQuorum não o testou offline, e suas ferramentas de busca e de leitura de páginas precisam de conexão.',
          },
          {
            q: 'O servidor local é acessível a partir de outros dispositivos?',
            a: 'A referência de configuração dá 0.0.0.0 como host padrão do servidor independente e nenhuma chave de API por padrão; defina host e chave você mesmo se quiser restringi-lo. A PromptQuorum não verificou como o app de desktop os configura.',
          },
          {
            q: 'Roda em um Mac Intel ou no Windows?',
            a: 'Não. O criador cita apenas Macs com Apple Silicon e diz que Macs Intel não são compatíveis.',
          },
          {
            q: 'Quem faz o MLX Studio e qual é a versão mais recente?',
            a: 'O site credita Eric Jinho Jang e não informa endereço de empresa nem país, então o diretório não mostra bandeira de sede. A versão mais recente é a [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104), publicada em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O MLX Studio é um app gratuito para Apple Silicon, de evolução rápida, que segundo o criador reúne chat local, ferramentas de programação, geração de imagens e vídeo e um servidor local multiprotocolo sobre o motor aberto vMLX. Em contrapartida, a documentação indica para o servidor independente um padrão em todas as interfaces de rede e sem chave, o site não tem política de privacidade nem país informado, as comparações de velocidade do criador não foram verificadas e a PromptQuorum não executou nada. Confira as somas de verificação, defina host e chave de API se for servir o motor e revise as aprovações de ferramentas antes de dar a um modelo acesso a arquivos e shell.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do MLX Studio](https://mlx.studio/) — resumo do produto, recursos e números do criador, consultado em 25 de dezembro de 2026.',
          '[Página de download](https://mlx.studio/download/) — versões, requisitos e declaração de assinatura.',
          '[vMLX no GitHub](https://github.com/jjang-ai/vmlx) — README, licença Apache-2.0, SECURITY.md e versão v1.6.104.',
          '[Referência de configuração](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — padrões de host e chave de API.',
          '[Versão v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — notas de versão e arquivos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do oMLX](/pt/power-local-llm/omlx-review) — um servidor de inferência MLX com cache SSD paginado.',
          '[Análise do Rapid-MLX](/pt/power-local-llm/rapid-mlx-review) — um motor compatível com OpenAI para Apple Silicon.',
          '[Análise do mlxcel](/pt/power-local-llm/mlxcel-review) — um runtime em Rust para Apple Silicon e NVIDIA CUDA.',
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de desktop de código fechado com navegador de modelos.',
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
    title: 'مراجعة MLX Studio: خادم vMLX يستمع افتراضيًا على كل الواجهات',
    seoTitle: 'مراجعة MLX Studio: الخادم مفتوح افتراضيًا للشبكة كلها',
    intro: 'MLX Studio تطبيق مجاني لأجهزة Mac يوفّر بحسب مطوّره الدردشة وأدوات البرمجة وتوليد الصور والفيديو وخادم API محليًا على Apple Silicon، بمحرك vMLX مفتوح المصدر. تعتمد هذه المراجعة على موقعه وصفحة التنزيل ووثائق GitHub وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'MLX Studio تطبيق مجاني للذكاء الاصطناعي المحلي على Apple Silicon بمحرك vMLX المفتوح. بحسب الوثائق يستمع خادمه المستقل افتراضيًا على كل الواجهات.',
    twitterDescription: 'MLX Studio تطبيق مجاني للذكاء الاصطناعي المحلي على Apple Silicon بمحرك vMLX المفتوح. بحسب الوثائق يستمع خادمه المستقل افتراضيًا على كل الواجهات.',
    audience: 'أصحاب أجهزة Mac الذين يريدون معرفة ما هما MLX Studio وvMLX، وما الذي يعمل محليًا، وما الإعدادات الافتراضية للشبكة في الوثائق، وما لا يقوله الموقع عن الجهة المشغّلة، وما بقي دون تحقق من ادعاءات المطوّر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة MLX Studio',
    targetKeywords: [
      'مراجعة mlx studio',
      'mlx studio',
      'vmlx',
      'مراجعة vmlx',
      'mlx studio apple silicon',
      'mlx studio ذكاء اصطناعي محلي',
      'mlx studio مقابل lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio (مبني على vMLX 1.6.104، المنشور في 25 ديسمبر 2026) تطبيق مكتبي مجاني لأجهزة Mac بمعالج Apple Silicon بترخيص Apache-2.0، يشغّل بحسب مطوّره على جهازك الدردشة و20 أداة مدمجة وتوليد الصور والفيديو وخادمًا محليًا متوافقًا مع OpenAI وAnthropic وOllama؛ وبحسب مرجع الإعداد لدى المطوّر يستمع خادم vMLX المستقل على 0.0.0.0 أي على كل واجهات الشبكة، وليس له مفتاح API ما لم تضبطه أنت.** المصدران الوحيدان هما الموقع ووثائق المشروع، وكل ما يرد هنا هو أقوال المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل MLX Studio ذكاء اصطناعي محلي؟',
        answer: 'بحسب موقعه نعم: استدلال النص والرؤية والصور والفيديو يعمل على جهاز Mac ولا يلزم الإنترنت إلا لتنزيل النماذج، ويمكنك أيضًا ربط نقاط نهاية بعيدة متوافقة مع OpenAI أو Anthropic واستخدام أدوات البحث على الويب.',
        bullets: [
          'يحتاج إلى جهاز Mac بمعالج Apple Silicon (من M1 إلى M5) ونظام macOS 14.5 أو أحدث وذاكرة موحدة لا تقل عن 8 غيغابايت.',
          'يُثبَّت من ملف DMG موقّع يقول المطوّر إن Apple وثّقته، أو يُثبَّت المحرك وحده عبر pip.',
          'التطبيق والمحرك مشروع واحد مفتوح المصدر بترخيص Apache-2.0.',
          'لا توجد على الموقع سياسة خصوصية ولا بيانات قانونية ولا صفحة تعريف، ولا يُذكر عنوان شركة ولا بلد.',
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
        label: 'قبل تثبيت MLX Studio',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو MLX Studio؟',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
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
            text: 'MLX Studio تطبيق مجاني لأجهزة Mac يشغّل نماذج ذكاء اصطناعي محلية على Apple Silicon بمحرك vMLX المفتوح، مع دردشة وأدوات برمجة وتوليد صور وفيديو وAPI محلي.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل ملف DMG وتترك التطبيق يُعدّ محركه وتختار نموذجًا من Hugging Face وتبدأ الدردشة، أو تشغّل المحرك وحده عبر pip وتوجّه أدوات أخرى إلى واجهته المحلية.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.6.104 في 25 ديسمبر 2026 بعد أربعة إصدارات في نحو أسبوع، ويعود المستودع إلى فبراير 2026؛ ولا ينطبق تحذير المشروع المهجور.',
          'الإعداد: ملف DMG لكل جيل من macOS أو `pip install vmlx`؛ ويُعدّ التشغيل الأول المحرك.',
          'النماذج: تعمل نماذج MLX وJANG من Hugging Face محليًا، ونقاط النهاية البعيدة اختيارية.',
          'المطوّر: يذكر الموقع Eric Jinho Jang مؤلفًا، وتذكر صفحة التنزيل ShieldStack LLC جهة توقيع، ولا يُذكر بلد.',
          'الأساس: الموقع وصفحة التنزيل ووثائق GitHub وملاحظات الإصدار، قُرئت في 25 ديسمبر 2026، دون تجربة عملية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum برنامج MLX Studio أو vMLX ولم تشغّلهما ولم تقِس أداءهما. ما يرد أدناه عن السرعة والأمان والخصوصية هو أقوال المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت MLX Studio',
        content: '**يمنح MLX Studio النماذج أدوات للملفات والصدفة والويب ويشغّل خادمًا محليًا، لذا اقرأ إعداداته الافتراضية للشبكة وما يغفله الموقع قبل تشغيله.**',
        items: [
          'ما لا يبرزه الموقع: بحسب [مرجع الإعداد](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) يستخدم الأمر المستقل `vmlx serve` افتراضيًا المضيف 0.0.0.0 الذي يقبل اتصالات من أجهزة أخرى، وليس لخيار `--api-key` قيمة افتراضية؛ ويُظهر مثال README الخادم على `0.0.0.0:8000`.',
          'الجهة المشغّلة: ليس للموقع سياسة خصوصية ولا بيانات قانونية ولا صفحة تعريف (كل منها تُرجع صفحة خطأ)، ويذكر Eric Jinho Jang مؤلفًا ولا يعطي عنوان شركة ولا بلدًا؛ وتذكر [صفحة التنزيل](https://mlx.studio/download/) شركة ShieldStack LLC موقّعًا بمعرّف Developer ID.',
          'حدود معروفة: أجهزة Mac بمعالجات Intel غير مدعومة، ويتطلب الاستدلال المحلي macOS 14.5 أو أحدث، ويذكر المطوّر 8 غيغابايت من الذاكرة الموحدة حدًا أدنى و16 غيغابايت أو أكثر موصى بها.',
          'احتياط: تستطيع الأدوات المدمجة قراءة الملفات وكتابتها ونقلها وحذفها وتنفيذ أوامر الصدفة، وبحسب الموقع تضبط ذلك إعدادات موافقة مساحة العمل؛ ولم تختبر PromptQuorum هذه الضوابط.',
          'بدائل: [oMLX](/ar/power-local-llm/omlx-review) أو [Rapid-MLX](/ar/power-local-llm/rapid-mlx-review) لمحرك موجّه للخادم، أو [mlxcel](/ar/power-local-llm/mlxcel-review) لبيئة تشغيل بلغة Rust، أو [LM Studio](/ar/power-local-llm/lm-studio-review) لتطبيق ناضج مغلق المصدر.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج MLX Studio ولم تختبره.',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'ما هو MLX Studio؟',
        content: [
          '**MLX Studio هو التطبيق المكتبي وvMLX هو محرك الاستدلال بداخله؛ وبحسب المطوّر يصدران معًا كمشروع واحد.** يجمع التطبيق دردشة متدفقة بألواح للاستدلال و20 أداة مدمجة للملفات والبحث والصدفة وgit والويب والحافظة واستوديوهات للصور والفيديو ومتصفح نماذج Hugging Face ومحوّل GGUF وJANG وخادم API بمنفذ واحد لـ Claude Code وCodex وCursor.',
          'يُنشر على [mlx.studio](https://mlx.studio/) وعلى [GitHub](https://github.com/jjang-ai/vmlx)، ويذكر تذييل الموقع Eric Jinho Jang. تتعامل PromptQuorum مع التطبيق والمحرك كإدخال واحد لأن المطوّر يفعل ذلك.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل MLX Studio بصيغة DMG من موقع المطوّر أو من GitHub Releases، ويمكن تثبيت محرك vMLX أيضًا عبر pip.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac، macOS 26.2 أو أحدث',
            'كيف تحصل عليه': '[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            'الخيار': 'Mac، macOS 14.5 إلى 15',
            'كيف تحصل عليه': '[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            'الخيار': 'صفحة التنزيل',
            'كيف تحصل عليه': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            'الخيار': 'المحرك فقط',
            'كيف تحصل عليه': '`pip install vmlx`',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[mlx.studio](https://mlx.studio/)',
          },
          {
            'الخيار': 'موقع المحرك',
            'كيف تحصل عليه': '[vmlx.net](https://vmlx.net)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: 'الإصدار المراجَع: 1.6.104، نُشر في 25 ديسمبر 2026 بحسب صفحة الإصدارات على GitHub، وكان إصدار أحدث قيد الإعداد في اليوم نفسه، وهذا آخر تحديث منشور وقت التحقق. يذكر المطوّر قيم SHA-256 في صفحة التنزيل وينصح بالتحقق منها قبل الفتح. التطبيق مجاني ولا يتطلب حسابًا، ولم يُعثر على خطة مدفوعة. لم تنزّله PromptQuorum ولم تشغّله.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يعمل MLX Studio على أجهزة Mac بمعالج Apple Silicon فقط، ويتوقف حجم النماذج التي تشغّلها على الذاكرة الموحدة.**',
        ],
        columns: [
          'العنصر',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'العنصر': 'المعالج',
            'ما تقوله المصادر': 'Apple Silicon من M1 إلى M5؛ وIntel غير مدعوم',
          },
          {
            'العنصر': 'macOS',
            'ما تقوله المصادر': '14.5 أو أحدث للاستدلال المحلي؛ و14 أو أحدث لنقاط النهاية البعيدة',
          },
          {
            'العنصر': 'الذاكرة',
            'ما تقوله المصادر': '8 غيغابايت حدًا أدنى، والموصى به 16 غيغابايت أو أكثر',
          },
          {
            'العنصر': 'التخزين',
            'ما تقوله المصادر': '2 غيغابايت للتطبيق إضافة إلى أوزان النماذج وذاكرة SSD المؤقتة الاختيارية',
          },
          {
            'العنصر': 'النماذج الكبيرة',
            'ما تقوله المصادر': 'يذكر المطوّر 128 غيغابايت لأكبر نماذج خليط الخبراء',
          },
          {
            'العنصر': 'المحرك فقط',
            'ما تقوله المصادر': 'Python مع `pip install vmlx`؛ وعلى macOS 14 فأحدث `uv` أو `pipx` أو بيئة افتراضية',
          },
        ],
        note: 'هذه متطلبات المطوّر؛ ولم تتحقق PromptQuorum من أداء أي نموذج على جهاز Mac بعينه.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مأخوذ من الموقع أو الوثائق، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**الدردشة والأدوات.** دردشة متدفقة بألواح للاستدلال و20 أداة مدمجة للملفات والبحث وأوامر الصدفة وgit وجلب صفحات الويب والحافظة، مع ضوابط موافقة لمساحة العمل.',
          '**خادم API محلي.** منفذ واحد يخدم OpenAI Chat وOpenAI Responses وAnthropic Messages وOllama، مع إعداد بنقرة واحدة لـ Claude Code وCodex وCursor.',
          '**الصور والفيديو.** توليد الصور وتحريرها محليًا وتوليد الفيديو عبر API بأسلوب OpenAI، مع قائمة طويلة من النماذج المكمّمة.',
          '**إدخال متعدد الوسائط.** يمكن إسقاط الصور والصوت والفيديو في الدردشة للنماذج التي تقبلها، ومعه قراءة النص بصوت عالٍ.',
          '**أدوات النماذج.** متصفح لنماذج MLX وJANG على Hugging Face وفحص safetensors ومحوّل GGUF محلي.',
          '**نقاط نهاية بعيدة.** يمكن ربط أي نقطة نهاية متوافقة مع OpenAI أو Anthropic واستخدامها بالدردشة والأدوات نفسها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المطوّر، يعمل كل استدلال النص والرؤية والصور والفيديو على جهاز Mac ولا يلزم الإنترنت إلا لتنزيل النماذج.** نقاط النهاية البعيدة اختيارية، وعندها تذهب طلباتك إلى ذلك المزوّد؛ كما تتصل أدوات البحث وجلب الصفحات المدمجة بالويب عند تشغيلها.',
          'ليس للموقع سياسة خصوصية، لذا لم يُعثر على ما يخزّنه التطبيق أو يرسله فوق ذلك؛ وتذكر سياسة الأمان في المشروع أن الإعدادات السرية مثل مفاتيح API للكتابة فقط في المراسلة الداخلية للتطبيق. يرد العنوان الافتراضي للخادم المستقل تحت «قبل تثبيت MLX Studio».',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال القائمين على المشروع وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بتعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب أجهزة Mac بمعالج Apple Silicon** الذين يريدون تطبيقًا مجانيًا للدردشة المحلية وتوليد الصور وواجهة API محلية.',
          '**المطورون الذين يستخدمون Claude Code أو Codex أو Cursor** ويريدون نقطة نهاية محلية متوافقة مع OpenAI أو Anthropic على جهاز Mac.',
          '**من يشغّلون نماذج MLX أصلًا** ويريدون تطبيقًا رسوميًا بمتصفح Hugging Face ومحوّل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**ادعاءات السرعة.** يعرض الموقع مضاعفات تسريع مقابل LM Studio وأرقام رموز في الثانية على أجهزة Mac محددة؛ وهي من المطوّر وتتوقف على إعدادات وعتاد لا تملكه PromptQuorum، ولم يُعد إنتاج أي منها.',
          '**التوثيق من Apple.** تقول صفحة التنزيل إن ملفات DMG موقّعة وموثّقة من Apple؛ ولم تتحقق PromptQuorum من ذلك.',
          '**الخصوصية.** لم تُقارن عبارات التشغيل المحلي فقط وغياب التحليلات بالشيفرة ولا بحركة الشبكة.',
          '**الجهة المشغّلة.** يذكر الموقع مؤلفًا وشركة موقِّعة دون بلد، فالولاية القضائية وشروط الدعم غير معروفة.',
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
            'التطبيق': '[oMLX](/ar/power-local-llm/omlx-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'خادم استدلال MLX بتخزين مؤقت مقسّم على SSD لتشغيل وكلاء البرمجة المحليين',
          },
          {
            'التطبيق': '[Rapid-MLX](/ar/power-local-llm/rapid-mlx-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'محرك متوافق مع OpenAI لأجهزة Apple Silicon مصمم ليكون خلفية لأدوات البرمجة',
          },
          {
            'التطبيق': '[mlxcel](/ar/power-local-llm/mlxcel-review)',
            'المنصات': 'Mac وLinux وWindows',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'بيئة تشغيل أصلية بلغة Rust لأجهزة Apple Silicon وNVIDIA CUDA',
          },
          {
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / مملوك',
            'الفرق الرئيسي': 'تطبيق مكتبي مغلق المصدر بمتصفح نماذج ووضع خادم',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل MLX Studio.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل MLX Studio هو نفسه vMLX؟',
            a: 'بحسب المطوّر لا: MLX Studio هو التطبيق المكتبي وvMLX هو محرك الاستدلال مفتوح المصدر بداخله، ويمكن تشغيله وحده عبر pip.',
          },
          {
            q: 'هل يعمل MLX Studio دون إنترنت؟',
            a: 'يقول الموقع إن تنزيل النماذج وحده يحتاج إلى الإنترنت. لم تختبره PromptQuorum دون اتصال، وتحتاج أدوات البحث وجلب الصفحات إلى اتصال.',
          },
          {
            q: 'هل يمكن الوصول إلى الخادم المحلي من أجهزة أخرى؟',
            a: 'يعطي مرجع الإعداد 0.0.0.0 مضيفًا افتراضيًا للخادم المستقل ولا مفتاح API افتراضيًا؛ فاضبط المضيف والمفتاح بنفسك إن أردت تقييده. ولم تتحقق PromptQuorum من كيفية ضبط التطبيق المكتبي لهما.',
          },
          {
            q: 'هل يعمل على جهاز Mac بمعالج Intel أو على Windows؟',
            a: 'لا. يذكر المطوّر أجهزة Mac بمعالج Apple Silicon فقط ويقول إن Intel غير مدعوم.',
          },
          {
            q: 'من يصنع MLX Studio وما أحدث إصدار؟',
            a: 'يذكر الموقع Eric Jinho Jang ولا يعطي عنوان شركة ولا بلدًا، لذلك لا يعرض الدليل علم المقر. أحدث إصدار هو [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) المنشور في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'MLX Studio تطبيق مجاني سريع التطور لأجهزة Apple Silicon يجمع بحسب مطوّره دردشة محلية وأدوات برمجة وتوليد صور وفيديو وخادمًا محليًا متعدد البروتوكولات على محرك vMLX المفتوح. في المقابل تذكر الوثائق للخادم المستقل إعدادًا افتراضيًا على كل واجهات الشبكة دون مفتاح، وليس للموقع سياسة خصوصية ولا بلد معلن، ومقارنات السرعة لدى المطوّر لم يُتحقق منها، ولم تشغّل PromptQuorum شيئًا منه. تحقق من مجاميع التحقق واضبط المضيف ومفتاح API إن قدّمت المحرك كخدمة، وراجع موافقات الأدوات قبل منح نموذج صلاحية الملفات والصدفة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع MLX Studio](https://mlx.studio/) — ملخص المنتج والميزات وأرقام المطوّر، اطُّلع عليه في 25 ديسمبر 2026.',
          '[صفحة التنزيل](https://mlx.studio/download/) — الإصدارات والمتطلبات وبيان التوقيع.',
          '[vMLX على GitHub](https://github.com/jjang-ai/vmlx) — README وترخيص Apache-2.0 وSECURITY.md والإصدار v1.6.104.',
          '[مرجع الإعداد](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — القيم الافتراضية لمضيف الخادم ومفتاح API.',
          '[الإصدار v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — ملاحظات الإصدار والملفات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة oMLX](/ar/power-local-llm/omlx-review) — خادم استدلال MLX بتخزين مؤقت مقسّم على SSD.',
          '[مراجعة Rapid-MLX](/ar/power-local-llm/rapid-mlx-review) — محرك متوافق مع OpenAI لأجهزة Apple Silicon.',
          '[مراجعة mlxcel](/ar/power-local-llm/mlxcel-review) — بيئة تشغيل بلغة Rust لأجهزة Apple Silicon وNVIDIA CUDA.',
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق مكتبي مغلق المصدر بمتصفح نماذج.',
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
    title: 'MLX Studio 点评：vMLX 服务器默认监听所有网络接口',
    seoTitle: 'MLX Studio 点评：服务器默认监听所有接口',
    intro: 'MLX Studio 是一款免费的 Mac 应用，据开发方称，它基于开源的 vMLX 引擎，在 Apple Silicon 上提供聊天、编程工具、图像与视频生成和本地 API 服务器。本文基于 2026 年 12 月 25 日阅读的官网、下载页、GitHub 文档和发布说明；PromptQuorum 没有安装或运行过 MLX Studio。',
    metaDescription: 'MLX Studio 是基于开源 vMLX 引擎、面向 Apple Silicon 的免费本地 AI 应用。据文档，其独立服务器默认监听所有网络接口，使用前请先了解。',
    twitterDescription: 'MLX Studio 是基于开源 vMLX 引擎、面向 Apple Silicon 的免费本地 AI 应用。据文档，其独立服务器默认监听所有网络接口，使用前请先了解。',
    audience: '想了解 MLX Studio 和 vMLX 是什么、哪些功能在本地运行、文档列出的网络默认值、官网对运营方没有说明什么，以及哪些开发方说法尚未核实的 Mac 用户。',
    readTime: '阅读约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLX Studio 点评',
    targetKeywords: [
      'mlx studio 点评',
      'mlx studio',
      'vmlx',
      'vmlx 点评',
      'mlx studio apple silicon',
      'mlx studio 本地 ai',
      'mlx studio 对比 lm studio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio（基于 vMLX 1.6.104，2026 年 12 月 25 日发布）是采用 Apache-2.0 许可、面向 Apple Silicon 的免费 Mac 桌面应用，据开发方称，它在你的电脑上运行聊天、20 个内置工具、图像与视频生成，以及兼容 OpenAI、Anthropic 和 Ollama 的本地服务器；据开发方的配置参考，独立的 vMLX 服务器监听 0.0.0.0，即所有网络接口，除非你自行设置，否则没有 API 密钥。** 信息来源只有官网和项目文档，这里描述的所有行为都是项目自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'MLX Studio 是本地 AI 吗？',
        answer: '据官网，是的：文本、视觉、图像和视频推理都在你的 Mac 上运行，只有下载模型时才需要联网；不过你也可以连接远程的 OpenAI 兼容或 Anthropic 端点，并使用网页搜索工具。',
        bullets: [
          '需要 Apple Silicon Mac（M1 至 M5），macOS 14.5 或更高版本，统一内存至少 8 GB。',
          '通过已签名的 DMG 安装，开发方称已通过 Apple 公证；引擎也可以单独用 pip 安装。',
          '应用和引擎属于同一个 Apache-2.0 开源项目。',
          '官网没有隐私政策、法律声明或关于页面，也没有写明公司地址或国家。',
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
        label: '安装 MLX Studio 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'MLX Studio 是什么',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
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
            text: 'MLX Studio 是一款免费的 Mac 应用，用开源的 vMLX 引擎在 Apple Silicon 上运行本地 AI 模型，提供聊天、编程工具、图像与视频生成和本地 API。',
          },
          {
            type: 'plain-terms',
            text: '下载 DMG，让应用设置好引擎，从 Hugging Face 选一个模型即可聊天；也可以用 pip 单独运行引擎，让其他工具使用它的本地 API。',
          },
        ],
        items: [
          '维护情况：1.6.104 版在约一周内第四次发布，于 2026 年 12 月 25 日发布，仓库创建于 2026 年 2 月，不适用停止维护警告。',
          '安装：每代 macOS 一个 DMG，或 `pip install vmlx`；首次启动时会设置引擎。',
          '模型：来自 Hugging Face 的 MLX 和 JANG 模型在本地运行，远程端点是可选的。',
          '开发方：官网署名作者为 Eric Jinho Jang，下载页将 ShieldStack LLC 列为签名主体，未说明国家。',
          '依据：2026 年 12 月 25 日阅读的官网、下载页、GitHub 文档和发布说明，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 MLX Studio 或 vMLX。以下关于速度、安全和隐私的说法均为项目自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 MLX Studio 之前',
        content: '**MLX Studio 会给模型文件、命令行和网页工具，并运行本地服务器，使用前请先了解它的网络默认值和官网没有说明的内容。**',
        items: [
          '官网没有突出的内容：据[配置参考](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md)，独立的 `vmlx serve` 命令默认主机为 0.0.0.0（接受其他设备的连接），`--api-key` 选项默认没有值；README 的示例也显示服务器运行在 `0.0.0.0:8000`。',
          '运营方：官网没有隐私政策、法律声明或关于页面（均返回错误页面），只署名作者 Eric Jinho Jang，没有给出公司地址或国家；[下载页](https://mlx.studio/download/)把 ShieldStack LLC 列为 Developer ID 签名者。',
          '已知限制：不支持 Intel Mac，本地推理需要 macOS 14.5 或更高版本，开发方列出的统一内存最低为 8 GB，建议 16 GB 或更多。',
          '注意：内置工具可以读取、写入、移动和删除文件并执行命令行命令，官网称这由工作区审批设置控制；PromptQuorum 没有测试这些控制。',
          '替代方案：偏服务器的引擎可看 [oMLX](/zh/power-local-llm/omlx-review) 或 [Rapid-MLX](/zh/power-local-llm/rapid-mlx-review)，Rust 运行时可看 [mlxcel](/zh/power-local-llm/mlxcel-review)，成熟的闭源应用可看 [LM Studio](/zh/power-local-llm/lm-studio-review)。',
        ],
        note: '2026 年 12 月 25 日阅读；PromptQuorum 没有安装或测试过 MLX Studio。',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'MLX Studio 是什么',
        content: [
          '**MLX Studio 是桌面应用，vMLX 是其中的推理引擎；据开发方称，两者作为同一个项目发布。** 应用整合了带推理过程面板的流式聊天、用于文件、搜索、命令行、git、网页和剪贴板的 20 个内置工具、图像和视频工作室、Hugging Face 模型浏览器、GGUF 与 JANG 转换器，以及面向 Claude Code、Codex 和 Cursor 的单端口 API 服务器。',
          '它发布在 [mlx.studio](https://mlx.studio/) 和 [GitHub](https://github.com/jjang-ai/vmlx)，官网页脚署名 Eric Jinho Jang。因为开发方把应用和引擎当作一个项目，PromptQuorum 也把它们作为一个条目。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**MLX Studio 从开发方官网或 GitHub Releases 下载 DMG，vMLX 引擎也可以用 pip 安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac，macOS 26.2 或更高',
            '获取方式': '[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            '选项': 'Mac，macOS 14.5 至 15',
            '获取方式': '[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            '选项': '下载页',
            '获取方式': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            '选项': '仅引擎',
            '获取方式': '`pip install vmlx`',
          },
          {
            '选项': '官网',
            '获取方式': '[mlx.studio](https://mlx.studio/)',
          },
          {
            '选项': '引擎官网',
            '获取方式': '[vmlx.net](https://vmlx.net)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: '审阅版本：1.6.104，据 GitHub 发布页于 2026 年 12 月 25 日发布；同日有更新的版本正在准备，但这是检查时已发布的最新更新。开发方在下载页列出 SHA-256 值，建议打开前核对。应用免费、无需账号，未发现付费方案。PromptQuorum 没有下载或运行它。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**MLX Studio 只能在 Apple Silicon Mac 上运行；能运行多大的模型取决于你的统一内存。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '处理器',
            '来源所述': 'Apple Silicon，M1 至 M5；不支持 Intel',
          },
          {
            '项目': 'macOS',
            '来源所述': '本地推理需 14.5 或更高；远程端点需 14 或更高',
          },
          {
            '项目': '内存',
            '来源所述': '最低 8 GB，建议 16 GB 或更多',
          },
          {
            '项目': '存储',
            '来源所述': '应用 2 GB，另加模型权重和可选的 SSD 缓存',
          },
          {
            '项目': '大型模型',
            '来源所述': '开发方称最大的混合专家模型需要 128 GB',
          },
          {
            '项目': '仅引擎',
            '来源所述': 'Python，`pip install vmlx`；macOS 14 及以上建议用 `uv`、`pipx` 或虚拟环境',
          },
        ],
        note: '这些是开发方给出的要求；PromptQuorum 没有核实任何模型在具体某台 Mac 上的表现。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网或文档，均未经测试。**',
        ],
        items: [
          '**聊天与工具。** 带推理过程面板的流式聊天，以及用于文件操作、搜索、命令行、git、网页获取和剪贴板的 20 个内置工具，带工作区审批控制。',
          '**本地 API 服务器。** 一个端口同时提供 OpenAI Chat、OpenAI Responses、Anthropic Messages 和 Ollama 接口，并为 Claude Code、Codex 和 Cursor 提供一键设置。',
          '**图像与视频。** 本地图像生成与编辑，以及使用 OpenAI 风格 API 的视频生成，支持大量量化模型。',
          '**多模态输入。** 可把图像、音频和视频拖入聊天交给支持的模型，并内置文字转语音播放。',
          '**模型工具。** Hugging Face 上 MLX 与 JANG 模型的浏览器、safetensors 检查和本地 GGUF 转换器。',
          '**远程端点。** 可连接任何 OpenAI 兼容或 Anthropic 端点，并使用同样的聊天和工具。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据开发方称，所有文本、视觉、图像和视频推理都在你的 Mac 上运行，只有下载模型时才需要联网。** 远程端点是可选的，使用时你的提示词会发给该服务商；内置的网页搜索和获取工具运行时也会访问网络。',
          '官网没有隐私政策，因此没有找到应用在此之外还保存或发送什么；项目的安全政策称，API 密钥等机密设置在应用内部通信中是只写的。独立服务器的默认地址见“安装之前”。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是维护者的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有 Apple Silicon Mac 的用户**，想用一款免费应用完成本地聊天、图像生成并获得本地 API。',
          '**使用 Claude Code、Codex 或 Cursor 的开发者**，想在自己的 Mac 上有一个兼容 OpenAI 或 Anthropic 的本地端点。',
          '**已经在运行 MLX 模型的人**，想要带 Hugging Face 浏览器和转换器的图形应用。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度说法。** 官网展示了相对 LM Studio 的提速倍数和特定 Mac 上每秒生成的词元数；这些来自开发方，取决于 PromptQuorum 没有的设置和硬件，也没有复现其中任何一项。',
          '**公证。** 下载页称 DMG 已签名并通过 Apple 公证；PromptQuorum 没有核实。',
          '**隐私。** 仅本地运行和没有数据分析的说法，没有与代码或网络流量对照。',
          '**运营方。** 官网只给出作者和签名公司，没有国家，因此适用的法域和支持条款未知。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[oMLX](/zh/power-local-llm/omlx-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '带分页 SSD 缓存的 MLX 推理服务器，面向本地编程智能体',
          },
          {
            '应用': '[Rapid-MLX](/zh/power-local-llm/rapid-mlx-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '面向 Apple Silicon 的 OpenAI 兼容引擎，作为编程工具的后端',
          },
          {
            '应用': '[mlxcel](/zh/power-local-llm/mlxcel-review)',
            '平台': 'Mac、Linux、Windows',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '面向 Apple Silicon 和 NVIDIA CUDA 的 Rust 原生运行时',
          },
          {
            '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / 专有',
            '主要区别': '带模型浏览器和服务器模式的闭源桌面应用',
          },
        ],
        note: '竞品信息变化较快，请在各应用自己的页面确认当前价格、许可和平台。以上均未与 MLX Studio 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MLX Studio 和 vMLX 是一回事吗？',
            a: '据开发方称不是：MLX Studio 是桌面应用，vMLX 是其中的开源推理引擎，也可以单独用 pip 运行。',
          },
          {
            q: 'MLX Studio 没有网络也能用吗？',
            a: '官网称只有下载模型需要联网。PromptQuorum 没有在离线状态下测试，其网页搜索和获取工具需要联网。',
          },
          {
            q: '本地服务器能被其他设备访问吗？',
            a: '配置参考给出独立服务器的默认主机为 0.0.0.0，默认没有 API 密钥；如果想限制访问，请自行设置主机和密钥。PromptQuorum 没有核实桌面应用如何设置它们。',
          },
          {
            q: '能在 Intel Mac 或 Windows 上运行吗？',
            a: '不能。开发方只列出 Apple Silicon Mac，并称不支持 Intel Mac。',
          },
          {
            q: 'MLX Studio 由谁开发，最新版本是什么？',
            a: '官网署名 Eric Jinho Jang，没有给出公司地址或国家，因此目录不显示总部旗帜。最新版本是 2026 年 12 月 25 日发布的 [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104)。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'MLX Studio 是一款免费、更新很快的 Apple Silicon 应用，据开发方称，它在开放的 vMLX 引擎上整合了本地聊天、编程工具、图像与视频生成和多协议本地服务器。另一方面，文档给出独立服务器默认监听所有网络接口且没有密钥，官网没有隐私政策，也没有写明国家，开发方的速度对比未经验证，PromptQuorum 也没有运行过其中任何内容。请核对校验和，如果要对外提供引擎服务就设置主机和 API 密钥，并在让模型访问文件和命令行之前检查工具审批设置。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[MLX Studio 官网](https://mlx.studio/) — 产品概述、功能和开发方给出的数字，2026 年 12 月 25 日查阅。',
          '[下载页](https://mlx.studio/download/) — 版本、要求和签名说明。',
          '[GitHub 上的 vMLX](https://github.com/jjang-ai/vmlx) — README、Apache-2.0 许可、SECURITY.md 和 v1.6.104 版本。',
          '[配置参考](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — 服务器主机和 API 密钥的默认值。',
          '[v1.6.104 发布页](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — 发布说明和文件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[oMLX 点评](/zh/power-local-llm/omlx-review) — 带分页 SSD 缓存的 MLX 推理服务器。',
          '[Rapid-MLX 点评](/zh/power-local-llm/rapid-mlx-review) — 面向 Apple Silicon 的 OpenAI 兼容引擎。',
          '[mlxcel 点评](/zh/power-local-llm/mlxcel-review) — 面向 Apple Silicon 和 NVIDIA CUDA 的 Rust 运行时。',
          '[LM Studio 点评](/zh/power-local-llm/lm-studio-review) — 带模型浏览器的闭源桌面应用。',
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
    title: 'MLX Studio 리뷰: vMLX 서버는 기본으로 모든 인터페이스에 열림',
    seoTitle: 'MLX Studio 리뷰: 서버가 기본으로 전체 인터페이스에 열림',
    intro: 'MLX Studio는 무료 Mac 앱으로, 개발사에 따르면 오픈소스 vMLX 엔진을 바탕으로 Apple Silicon에서 채팅, 코딩 도구, 이미지·영상 생성, 로컬 API 서버를 제공합니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 다운로드 페이지, GitHub 문서, 릴리스 노트를 바탕으로 하며, PromptQuorum은 MLX Studio를 설치하거나 실행하지 않았습니다.',
    metaDescription: 'MLX Studio는 오픈소스 vMLX 엔진을 쓰는 Apple Silicon용 무료 로컬 AI 앱입니다. 문서에 따르면 단독 서버는 기본으로 모든 네트워크 인터페이스에서 대기합니다.',
    twitterDescription: 'MLX Studio는 오픈소스 vMLX 엔진을 쓰는 Apple Silicon용 무료 로컬 AI 앱입니다. 문서에 따르면 단독 서버는 기본으로 모든 네트워크 인터페이스에서 대기합니다.',
    audience: 'MLX Studio와 vMLX가 무엇인지, 무엇이 로컬에서 도는지, 문서가 밝힌 네트워크 기본값, 사이트가 운영자에 대해 말하지 않는 점, 확인되지 않은 개발사 주장을 알고 싶은 Mac 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MLX Studio 리뷰',
    targetKeywords: [
      'mlx studio 리뷰',
      'mlx studio',
      'vmlx',
      'vmlx 리뷰',
      'mlx studio apple silicon',
      'mlx studio 로컬 ai',
      'mlx studio lm studio 비교',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**MLX Studio(vMLX 1.6.104 기반, 2026년 12월 25일 공개)는 Apache-2.0 라이선스의 Apple Silicon용 무료 Mac 데스크톱 앱으로, 개발사에 따르면 채팅, 내장 도구 20개, 이미지·영상 생성, OpenAI·Anthropic·Ollama 호환 로컬 서버를 내 컴퓨터에서 실행합니다. 개발사의 설정 참조에 따르면 단독 vMLX 서버는 0.0.0.0, 즉 모든 네트워크 인터페이스에서 대기하며 직접 설정하지 않는 한 API 키가 없습니다.** 출처는 공식 사이트와 프로젝트 문서뿐이며, 여기에 적은 동작은 모두 프로젝트 자신의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'MLX Studio는 로컬 AI인가요?',
        answer: '공식 사이트에 따르면 그렇습니다. 텍스트, 비전, 이미지, 영상 추론은 내 Mac에서 실행되고 인터넷은 모델을 내려받을 때만 필요합니다. 다만 원격 OpenAI 호환 또는 Anthropic 엔드포인트를 연결하고 웹 검색 도구를 쓸 수도 있습니다.',
        bullets: [
          'macOS 14.5 이상, 통합 메모리 8 GB 이상의 Apple Silicon Mac(M1~M5)이 필요합니다.',
          '서명된 DMG로 설치하며(개발사에 따르면 Apple 공증 완료), 엔진만 pip로 따로 설치할 수도 있습니다.',
          '앱과 엔진은 Apache-2.0 라이선스의 하나의 오픈소스 프로젝트입니다.',
          '사이트에는 개인정보 처리방침, 사업자 정보, 소개 페이지가 없고 회사 주소나 국가도 밝히지 않습니다.',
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
        label: 'MLX Studio를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'MLX Studio란',
        anchor: 'what-is-mlx-studio',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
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
            text: 'MLX Studio는 오픈소스 vMLX 엔진으로 Apple Silicon에서 로컬 AI 모델을 실행하는 무료 Mac 앱으로, 채팅, 코딩 도구, 이미지·영상 생성, 로컬 API를 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: 'DMG를 내려받아 앱이 엔진을 설정하게 하고, Hugging Face에서 모델을 골라 채팅합니다. pip로 엔진만 실행해 다른 도구가 로컬 API를 쓰게 할 수도 있습니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.6.104는 약 일주일 사이 네 번째 릴리스로 2026년 12월 25일에 공개되었고, 저장소는 2026년 2월에 만들어졌습니다. 방치 경고는 해당하지 않습니다.',
          '설치: macOS 세대별 DMG 하나 또는 `pip install vmlx`. 첫 실행 때 엔진이 설정됩니다.',
          '모델: Hugging Face의 MLX와 JANG 모델이 로컬에서 실행되고 원격 엔드포인트는 선택 사항입니다.',
          '개발사: 사이트는 작성자로 Eric Jinho Jang을, 다운로드 페이지는 서명 주체로 ShieldStack LLC를 밝히며 국가는 나와 있지 않습니다.',
          '근거: 2026년 12월 25일에 확인한 사이트, 다운로드 페이지, GitHub 문서, 릴리스 노트. 직접 시험은 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 MLX Studio와 vMLX를 설치, 실행, 측정하지 않았습니다. 아래 속도, 안전성, 개인정보 관련 서술은 프로젝트 자신의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MLX Studio를 설치하기 전에',
        content: '**MLX Studio는 모델에 파일, 셸, 웹 도구를 주고 로컬 서버를 실행하므로, 실행하기 전에 네트워크 기본값과 사이트가 말하지 않는 점을 읽어 보세요.**',
        items: [
          '공식 사이트가 앞세우지 않는 점: [설정 참조](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md)에 따르면 단독 `vmlx serve` 명령은 기본 호스트가 0.0.0.0(다른 기기의 연결을 받음)이고 `--api-key` 옵션에는 기본값이 없습니다. README 예시도 서버가 `0.0.0.0:8000`에서 도는 모습을 보여 줍니다.',
          '운영자: 사이트에는 개인정보 처리방침, 사업자 정보, 소개 페이지가 없고(모두 오류 페이지), 작성자로 Eric Jinho Jang만 밝히며 회사 주소나 국가는 없습니다. [다운로드 페이지](https://mlx.studio/download/)는 ShieldStack LLC를 Developer ID 서명자로 밝힙니다.',
          '알려진 한계: Intel Mac은 지원되지 않고, 로컬 추론에는 macOS 14.5 이상이 필요하며, 개발사는 통합 메모리 최소 8 GB, 권장 16 GB 이상을 제시합니다.',
          '주의: 내장 도구는 파일을 읽고 쓰고 옮기고 지울 수 있으며 셸 명령을 실행할 수 있고, 사이트에 따르면 작업 공간 승인 설정으로 제어됩니다. PromptQuorum은 이 제어를 시험하지 않았습니다.',
          '대안: 서버 중심 엔진이면 [oMLX](/ko/power-local-llm/omlx-review)나 [Rapid-MLX](/ko/power-local-llm/rapid-mlx-review), Rust 런타임이면 [mlxcel](/ko/power-local-llm/mlxcel-review), 성숙한 클로즈드소스 앱이면 [LM Studio](/ko/power-local-llm/lm-studio-review).',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 MLX Studio를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-mlx-studio',
        title: 'MLX Studio란',
        content: [
          '**MLX Studio는 데스크톱 앱이고 vMLX는 그 안의 추론 엔진이며, 개발사에 따르면 둘은 하나의 프로젝트로 배포됩니다.** 앱에는 추론 과정 패널이 있는 스트리밍 채팅, 파일·검색·셸·git·웹·클립보드용 내장 도구 20개, 이미지·영상 스튜디오, Hugging Face 모델 브라우저, GGUF와 JANG 변환기, Claude Code·Codex·Cursor용 단일 포트 API 서버가 들어 있습니다.',
          '[mlx.studio](https://mlx.studio/)와 [GitHub](https://github.com/jjang-ai/vmlx)에서 공개되며 사이트 하단에는 Eric Jinho Jang이 표시됩니다. 개발사가 하나의 프로젝트로 다루므로 PromptQuorum도 앱과 엔진을 한 항목으로 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**MLX Studio는 개발사 사이트나 GitHub Releases에서 DMG로 내려받고, vMLX 엔진은 pip로도 설치할 수 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Mac, macOS 26.2 이상',
            '입수 방법': '[Tahoe DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-tahoe-arm64.dmg)',
          },
          {
            '항목': 'Mac, macOS 14.5~15',
            '입수 방법': '[Sequoia DMG](https://github.com/jjang-ai/vmlx/releases/download/v1.6.104/vMLX-1.6.104-sequoia-arm64.dmg)',
          },
          {
            '항목': '다운로드 페이지',
            '입수 방법': '[mlx.studio/download](https://mlx.studio/download/)',
          },
          {
            '항목': '엔진만',
            '입수 방법': '`pip install vmlx`',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[mlx.studio](https://mlx.studio/)',
          },
          {
            '항목': '엔진 사이트',
            '입수 방법': '[vmlx.net](https://vmlx.net)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/jjang-ai/vmlx](https://github.com/jjang-ai/vmlx)',
          },
        ],
        note: '확인한 버전: 1.6.104. GitHub 릴리스 페이지에 따르면 2026년 12월 25일에 공개되었습니다. 같은 날 더 새로운 릴리스가 준비 중이었지만, 확인 시점에 공개된 최신 업데이트는 이것입니다. 개발사는 다운로드 페이지에 SHA-256 값을 싣고 열기 전에 확인하라고 안내합니다. 앱은 무료이고 계정이 필요 없으며 유료 요금제는 찾지 못했습니다. PromptQuorum은 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**MLX Studio는 Apple Silicon Mac에서만 동작하며, 실행할 수 있는 모델 크기는 통합 메모리에 달려 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '프로세서',
            '출처의 설명': 'Apple Silicon(M1~M5). Intel은 미지원',
          },
          {
            '항목': 'macOS',
            '출처의 설명': '로컬 추론은 14.5 이상, 원격 엔드포인트는 14 이상',
          },
          {
            '항목': '메모리',
            '출처의 설명': '최소 8 GB, 권장 16 GB 이상',
          },
          {
            '항목': '저장 공간',
            '출처의 설명': '앱 2 GB에 모델 가중치와 선택적 SSD 캐시 추가',
          },
          {
            '항목': '대형 모델',
            '출처의 설명': '개발사는 가장 큰 MoE 모델에 128 GB를 제시',
          },
          {
            '항목': '엔진만',
            '출처의 설명': 'Python과 `pip install vmlx`. macOS 14 이상에서는 `uv`, `pipx`, 가상 환경 사용',
          },
        ],
        note: '이는 개발사가 제시한 요구 사항이며, PromptQuorum은 특정 Mac에서 모델이 어떻게 동작하는지 확인하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트나 문서에서 가져왔으며 시험하지 않았습니다.**',
        ],
        items: [
          '**채팅과 도구.** 추론 과정 패널이 있는 스트리밍 채팅과 파일 작업, 검색, 셸 명령, git, 웹 가져오기, 클립보드용 내장 도구 20개. 작업 공간 승인 제어가 있습니다.',
          '**로컬 API 서버.** 한 포트에서 OpenAI Chat, OpenAI Responses, Anthropic Messages, Ollama를 제공하며 Claude Code, Codex, Cursor용 원클릭 설정이 있습니다.',
          '**이미지와 영상.** 로컬 이미지 생성·편집과 OpenAI 방식 API를 쓰는 영상 생성, 많은 양자화 모델 지원.',
          '**멀티모달 입력.** 지원하는 모델에는 이미지, 오디오, 영상을 채팅에 끌어다 놓을 수 있고 텍스트 음성 재생이 내장되어 있습니다.',
          '**모델 도구.** Hugging Face의 MLX와 JANG 모델 브라우저, safetensors 검사, 로컬 GGUF 변환기.',
          '**원격 엔드포인트.** OpenAI 호환 또는 Anthropic 엔드포인트를 연결해 같은 채팅과 도구로 쓸 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개발사에 따르면 텍스트, 비전, 이미지, 영상 추론은 모두 내 Mac에서 실행되고 인터넷은 모델을 내려받을 때만 필요합니다.** 원격 엔드포인트는 선택 사항이며, 쓰면 프롬프트가 그 사업자에게 갑니다. 내장 웹 검색·가져오기 도구도 실행될 때 웹에 접속합니다.',
          '사이트에 개인정보 처리방침이 없어 앱이 이 밖에 무엇을 저장하거나 보내는지는 확인하지 못했습니다. 프로젝트의 보안 정책은 API 키 같은 비밀 설정이 앱 내부 통신에서 쓰기 전용이라고 밝힙니다. 단독 서버의 기본 주소는 “설치하기 전에”에 적었습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 관리자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽거나 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Apple Silicon Mac 사용자**로, 로컬 채팅, 이미지 생성, 로컬 API를 무료 앱 하나로 쓰고 싶은 사람.',
          '**Claude Code, Codex, Cursor를 쓰는 개발자**로, Mac에 OpenAI 또는 Anthropic 호환 로컬 엔드포인트가 필요한 사람.',
          '**이미 MLX 모델을 쓰는 사람**으로, Hugging Face 브라우저와 변환기가 있는 GUI 앱을 원하는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**속도 주장.** 사이트는 LM Studio 대비 속도 향상 배수와 특정 Mac의 초당 토큰 수를 보여 주지만 개발사의 수치이며, 설정과 PromptQuorum에 없는 하드웨어에 좌우되고 어느 것도 재현하지 않았습니다.',
          '**공증.** 다운로드 페이지는 DMG가 서명되고 Apple 공증을 받았다고 하지만 PromptQuorum은 확인하지 않았습니다.',
          '**개인정보.** 로컬 전용 동작과 분석 도구가 없다는 설명은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**운영자.** 사이트는 작성자와 서명 회사를 밝히지만 국가는 밝히지 않아 적용 법역과 지원 조건을 알 수 없습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[oMLX](/ko/power-local-llm/omlx-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '페이지 단위 SSD 캐싱을 지원하는 MLX 추론 서버, 로컬 코딩 에이전트용',
          },
          {
            '앱': '[Rapid-MLX](/ko/power-local-llm/rapid-mlx-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': 'Apple Silicon용 OpenAI 호환 엔진, 코딩 도구의 백엔드로 설계',
          },
          {
            '앱': '[mlxcel](/ko/power-local-llm/mlxcel-review)',
            '플랫폼': 'Mac, Linux, Windows',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': 'Apple Silicon과 NVIDIA CUDA용 Rust 네이티브 런타임',
          },
          {
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '핵심 차이': '모델 브라우저와 서버 모드를 갖춘 클로즈드소스 데스크톱 앱',
          },
        ],
        note: '경쟁 제품 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하세요. MLX Studio와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MLX Studio와 vMLX는 같은 것인가요?',
            a: '개발사에 따르면 다릅니다. MLX Studio는 데스크톱 앱이고 vMLX는 그 안의 오픈소스 추론 엔진이며, pip로 엔진만 따로 실행할 수도 있습니다.',
          },
          {
            q: 'MLX Studio는 인터넷 없이 동작하나요?',
            a: '사이트에 따르면 인터넷이 필요한 것은 모델 다운로드뿐입니다. PromptQuorum은 오프라인에서 시험하지 않았으며 웹 검색·가져오기 도구에는 연결이 필요합니다.',
          },
          {
            q: '로컬 서버에 다른 기기가 접속할 수 있나요?',
            a: '설정 참조는 단독 서버의 기본 호스트를 0.0.0.0, 기본 API 키를 없음으로 제시합니다. 제한하려면 호스트와 키를 직접 설정하세요. 데스크톱 앱이 이를 어떻게 설정하는지는 PromptQuorum이 확인하지 않았습니다.',
          },
          {
            q: 'Intel Mac이나 Windows에서 동작하나요?',
            a: '아니요. 개발사는 Apple Silicon Mac만 제시하며 Intel Mac은 지원하지 않는다고 밝힙니다.',
          },
          {
            q: 'MLX Studio는 누가 만들며 최신 버전은 무엇인가요?',
            a: '사이트는 Eric Jinho Jang을 밝히지만 회사 주소나 국가는 없어서 디렉터리에는 본사 국기를 표시하지 않습니다. 최신 릴리스는 2026년 12월 25일에 공개된 [v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104)입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'MLX Studio는 개발사에 따르면 로컬 채팅, 코딩 도구, 이미지·영상 생성, 다중 프로토콜 로컬 서버를 열린 vMLX 엔진 위에 묶은, 무료이며 빠르게 바뀌는 Apple Silicon용 앱입니다. 반면 문서는 단독 서버의 기본값이 모든 네트워크 인터페이스에 키 없이 열리는 것이라고 밝히고, 사이트에는 개인정보 처리방침도 국가 표기도 없으며, 개발사의 속도 비교는 검증되지 않았고, PromptQuorum은 아무것도 실행하지 않았습니다. 체크섬을 확인하고, 엔진을 서비스한다면 호스트와 API 키를 설정하고, 모델에 파일과 셸 접근을 주기 전에 도구 승인 설정을 점검하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[MLX Studio 공식 사이트](https://mlx.studio/) — 제품 개요, 기능, 개발사 수치. 2026년 12월 25일 확인.',
          '[다운로드 페이지](https://mlx.studio/download/) — 빌드, 요구 사항, 서명 설명.',
          '[GitHub의 vMLX](https://github.com/jjang-ai/vmlx) — README, Apache-2.0 라이선스, SECURITY.md, 릴리스 v1.6.104.',
          '[설정 참조](https://github.com/jjang-ai/vmlx/blob/main/docs/reference/configuration.md) — 서버 호스트와 API 키 기본값.',
          '[릴리스 v1.6.104](https://github.com/jjang-ai/vmlx/releases/tag/v1.6.104) — 릴리스 노트와 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[oMLX 리뷰](/ko/power-local-llm/omlx-review) — 페이지 단위 SSD 캐싱을 지원하는 MLX 추론 서버.',
          '[Rapid-MLX 리뷰](/ko/power-local-llm/rapid-mlx-review) — Apple Silicon용 OpenAI 호환 엔진.',
          '[mlxcel 리뷰](/ko/power-local-llm/mlxcel-review) — Apple Silicon과 NVIDIA CUDA용 Rust 런타임.',
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 브라우저를 갖춘 클로즈드소스 데스크톱 앱.',
        ],
      },
    },
  },
}
