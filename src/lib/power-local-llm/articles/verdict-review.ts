// Verdict Review: A Mac-Only Decisions API, Benchmarks From the Model Maker (PyModel LLC)
// Slug: verdict-review
// Companion to: lm-studio-review, ollama-review, mlx-serve-review, mlxcel-review
// Sources (all read 2026-12-25, no hands-on testing): verdict.pymodel.com (home page only; robots.txt read in full first: /v1/ and /download are disallowed and were NOT requested),
// github.com/PyModel/verdict (README, REFERENCE.md, LICENSE, roadmap), the v0.17.0 release (published 2026-12-12).
// Prices: none stated for Verdict itself (free, MIT), so no currency note. The site's hosted-service price comparison is not repeated. No star counts typed. No founder badge. No hqCountry (no policy/impressum naming a country).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://verdict.pymodel.com/',
    nugget: {
      angle: 'benchmark scores belong to the model maker',
      fact: 'The benchmark table on the site shows scores from Perplexity\'s Decider v1.3 evaluation, and the site says Verdict runs a Q8_0 build of the same model, so results on your Mac can differ slightly.',
      sourceUrl: 'https://verdict.pymodel.com/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Verdict Review: A Mac-Only Decisions API, Benchmarks From the Model Maker',
    seoTitle: 'Verdict Mac App Review: 16 GB Needed, Maker Benchmarks',
    intro: 'Verdict 0.17.0 is a free macOS menu bar app by PyModel LLC that runs a decision model locally on Apple silicon and serves a Decisions API on your Mac, so coding agents and apps get typed answers with probabilities instead of text. This review reflects the [official site](https://verdict.pymodel.com/), the [GitHub repository](https://github.com/PyModel/verdict) and the v0.17.0 release, read on 25 December 2026; PromptQuorum has not installed or tested Verdict.',
    metaDescription: 'Verdict runs a decision model on Apple silicon Macs and serves a local API; it needs macOS 14 and 16 GB, and its benchmarks come from the model maker.',
    twitterDescription: 'Verdict runs a decision model on Apple silicon Macs and serves a local API; it needs macOS 14 and 16 GB, and its benchmarks come from the model maker.',
    audience: 'Mac owners and agent builders who want to know what Verdict does, what it needs, how its Decisions API differs from a chat server and which of its claims the sources leave to the model maker.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verdict review',
    targetKeywords: [
      'verdict review',
      'verdict mac local decisions',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'local decision model apple silicon',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict (version 0.17.0, released 12 December 2026) is a free, MIT-licensed macOS menu bar app that runs a decision model locally on Apple silicon and answers typed questions with probabilities through a Decisions API on your own Mac.** **It needs macOS 14 and, for the default model, a 16 GB Mac; its benchmark figures come from the model maker\'s evaluation, not from PromptQuorum.**',
    quickAnswerTop: {
      en: {
        question: 'What should I know before installing Verdict?',
        answer: 'Verdict is not a chat app: per the README it answers questions about text, PDFs and images with a probability for each possible answer. It runs only on Apple silicon with macOS 14 or later, the default model wants about 11 GB of memory while serving, and the benchmark table on its site is Perplexity\'s evaluation of the model, not a Verdict test.',
        bullets: [
          'Runs on Apple silicon Macs with macOS 14 or later; there is no Windows or Linux version.',
          'Free and open source under the MIT License; the model weights are licensed by their makers under Apache-2.0.',
          'Default model Decider Flash v1.3 needs about 6 GB of disk and a 16 GB Mac; larger models need 32 GB or more.',
          'Network sharing is off by default; when on, the default is no sign-in over plain HTTP.',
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
        label: 'Before You Install Verdict',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Verdict?',
        anchor: 'what-is-verdict',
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
        label: 'Bottom Line',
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
            text: 'Verdict is a free macOS menu bar app that runs a decision model on your Apple silicon Mac and serves a local Decisions API and tool calls that return typed answers with probabilities.',
          },
          {
            type: 'plain-terms',
            text: 'You send a piece of text and a few bounded questions, and Verdict returns for each question a probability for every possible answer, so your code or coding agent can decide what to do next without calling a hosted service.',
          },
        ],
        items: [
          'Maintenance: v0.17.0 was released on 12 December 2026, so no stale-project warning applies.',
          'License: MIT for the app; the Decider and Clef 2 weights are licensed by Perplexity AI and Cloudflare under Apache-2.0.',
          'Platform: Apple silicon Macs with macOS 14 or later only.',
          'Install: a disk image for the app, then an in-app model download from Hugging Face; agents connect through a separate npm package.',
          'Maker: PyModel LLC; the site says it is not affiliated with Perplexity AI or TypeSafe AI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the official site, the README, the reference documentation, the license and the v0.17.0 release, read on 25 December 2026. No hands-on test was made, so speed and answer quality on your Mac are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Verdict',
        content: '**Verdict is a decision model server, not a chat app, and its benchmark table shows the model maker\'s scores; check the memory needs and the network-sharing default before you rely on it.**',
        items: [
          'What the quick install does not show: per the [README](https://github.com/PyModel/verdict/blob/main/README.md), Verdict returns a probability for each possible answer to your questions rather than free text, and the [site](https://verdict.pymodel.com/) says it runs a Q8_0 build of the model, so results on your Mac can differ slightly from the published scores.',
          'Known limit: per the [reference](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), `locate` questions are not supported yet and return HTTP 400, and the Clef 2 timings were measured on an M5 Max with 128 GB; the maker says it has not tested M1 to M4 hardware for Clef 2.',
          'Sharing: network access is off by default; per the [reference](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), when you turn it on the default is no sign-in, requests travel as plain HTTP, and the maker advises a trusted network or a VPN.',
          'Alternatives: [LM Studio](/power-local-llm/lm-studio-review), [Ollama](/power-local-llm/ollama-review), [MLX Serve](/power-local-llm/mlx-serve-review) or [MLXCEL](/power-local-llm/mlxcel-review).',
          'What this page adds: what the tool is and is not, the memory and platform limits and the source of its benchmark figures in one place, plus a list of what was not verified.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Verdict.',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'What Is Verdict?',
        content: [
          '**Verdict is a macOS menu bar app that answers questions about text, PDFs and images locally on your Mac, returning a probability for each possible answer.** Per the [README](https://github.com/PyModel/verdict/blob/main/README.md), you put the text in `state`, name each check in `questions` and send both to `/v1/decisions`; the example asks whether a review reports a defect and how severe it is.',
          'Per the [site](https://verdict.pymodel.com/), it runs the Decider Flash v1.3 model by default and answers the same Decisions API as the hosted service Jev, so existing Jev clients can switch by changing one base URL; the site says Verdict is not affiliated with Perplexity AI or TypeSafe AI. A separate npm package, [verdict-mcp](https://github.com/PyModel/verdict-mcp), exposes 12 tools such as screening text for prompt injection or checking a patch, which coding agents call. The [license file](https://github.com/PyModel/verdict/blob/main/LICENSE) names PyModel LLC.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Verdict installs from a disk image you drag into Applications; the model downloads from Hugging Face inside the app, and agents connect through a separate npm package.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'App',
            'How to get it': '[Disk image on GitHub releases](https://github.com/PyModel/verdict/releases/tag/v0.17.0); the site and docs say it is signed and notarized',
          },
          {
            Option: 'Model',
            'How to get it': 'Downloaded in the app (Download and Start) from Hugging Face, with SHA-256 checks',
          },
          {
            Option: 'Agent tools',
            'How to get it': '[verdict-mcp](https://github.com/PyModel/verdict-mcp) from npm; needs Node.js 22 or later',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; MIT License',
          },
          {
            Option: 'Website',
            'How to get it': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict), MIT',
          },
        ],
        note: 'The v0.17.0 release lists a disk image of about 9 MB with a SHA-256 file; the model is a separate download of about 6 GB for the default. The docs say installed copies check for updates daily through the maker\'s update feed.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Verdict needs an Apple silicon Mac with macOS 14 or later; the default model recommends 16 GB of memory.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple silicon (M1 or later), macOS 14 or later',
          },
          {
            Item: 'Decider Flash v1.3',
            'What the sources say': 'About 6 GB disk; 16 GB memory recommended',
          },
          {
            Item: 'Decider 27B v1.3',
            'What the sources say': 'About 17.7 GB disk (Q4_K_M); 32 GB or more recommended',
          },
          {
            Item: 'Clef 2 (Q4_K_M)',
            'What the sources say': 'About 34 GB disk; 48 GB memory recommended',
          },
          {
            Item: 'Agent tools',
            'What the sources say': 'Node.js 22 or later for verdict-mcp',
          },
          {
            Item: 'Windows and Linux',
            'What the sources say': 'Not supported',
          },
        ],
        note: 'These figures are the maker\'s recommendations; the docs say memory use while serving is about 11 GB for the default model.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The site says Verdict listens on 127.0.0.1 by default and that your diffs, logs and prompts stay on your machine.** The model files come from Hugging Face, and per the [reference](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) an optional Hugging Face token is kept in your login keychain and sent only to huggingface.co. Installed copies also check the maker\'s update feed daily.',
          'Network sharing is opt-in: with Allow Network Access the server binds to all interfaces, and the choices are no sign-in (the default), an API key or a password. The [reference](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) says requests travel as plain HTTP, so use it on a trusted network or over a VPN. The website itself, not the app, uses Umami analytics with session replays, per a note on the site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements, not audit results. PromptQuorum did not inspect Verdict\'s network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac owners who run coding agents** and want guardrail checks, such as screening fetched text or checking a done claim against a test log, without paying per call.',
          '**Developers building apps on a decisions API** who want probabilities for each answer and a local server on a Mac mini.',
          '**People with a 16 GB or larger Apple silicon Mac** who are comfortable adding an npm package to their agent setup.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Benchmark scores.** The table on the site is Perplexity\'s evaluation of the model, linked from the site; PromptQuorum did not reproduce it, and the site says results on your Mac can differ slightly.',
          '**Speed.** Timings in the docs come from an M5 Max with 128 GB; the maker says it has not tested M1 to M4 hardware for Clef 2.',
          '**Privacy claims.** That prompts stay on your machine is the maker\'s statement; network traffic was not inspected.',
          '**Signing and notarization.** The site and docs say releases are signed and notarized; PromptQuorum did not run the app.',
          '**Agent fit.** How well the 12 tools work with a given coding agent was not tested.',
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
            'Price / license': 'Free / Proprietary',
            'Key difference': 'Desktop chat app and local server',
          },
          {
            App: '[Ollama](/power-local-llm/ollama-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Command-line runtime with a model library',
          },
          {
            App: '[MLX Serve](/power-local-llm/mlx-serve-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Apple silicon inference server with a menu bar app',
          },
          {
            App: '[MLXCEL](/power-local-llm/mlxcel-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Inference engine, Apple silicon first',
          },
        ],
        note: 'Compare current licenses and platforms on each project\'s page before choosing; none of these apps was tested against Verdict.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Verdict run on Windows or Linux?',
            a: 'No, per the site and README it needs an Apple silicon Mac with macOS 14 or later.',
          },
          {
            q: 'Can I run Verdict on a 16 GB Mac?',
            a: 'Per the site, yes for the default Decider Flash v1.3 model, which uses about 11 GB of memory while serving; the larger Decider 27B model is recommended for Macs with 32 GB or more.',
          },
          {
            q: 'How do coding agents connect to Verdict?',
            a: 'Through the separate [verdict-mcp](https://github.com/PyModel/verdict-mcp) package, which needs Node.js 22 or later; the app\'s Connect an Agent page shows the command for each agent.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Bottom Line',
        content: 'Verdict is an actively released, free project that puts a local decision model, a Decisions API and 12 agent tools into one Mac menu bar app, with documented memory needs and network-sharing settings. Against that, it only runs on Apple silicon Macs, it is not a chat app, the default model wants a 16 GB Mac, the benchmark table is the model maker\'s evaluation and not a Verdict test, and no speed or accuracy claim was tested here. It suits Mac owners who run coding agents and want local guardrail checks; anyone on Windows or Linux, or who wants a general chat model, should look at the alternatives first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Verdict website](https://verdict.pymodel.com/) — features, requirements, FAQ and the benchmark table, read on 25 December 2026.',
          '[Verdict on GitHub](https://github.com/PyModel/verdict) and its [README](https://github.com/PyModel/verdict/blob/main/README.md) — install steps, API example and license.',
          '[Reference documentation](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) — requirements, network access, performance and limits.',
          '[License file](https://github.com/PyModel/verdict/blob/main/LICENSE) — MIT License and the copyright holder.',
          '[Release v0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0) — release date and files; [verdict-mcp](https://github.com/PyModel/verdict-mcp) — the agent tools.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LM Studio review](/power-local-llm/lm-studio-review) — a desktop chat app and local server.',
          '[Ollama review](/power-local-llm/ollama-review) — a command-line runtime with a model library.',
          '[MLX Serve review](/power-local-llm/mlx-serve-review) — an Apple silicon inference server with a menu bar app.',
          '[MLXCEL review](/power-local-llm/mlxcel-review) — an inference engine that targets Apple silicon first.',
          '[Local LLM Run and Serve Compared](/power-local-llm/local-llm-run-serve-compared) — the category comparison for runtimes and servers.',
          '[Local AI Software Directory](/directory) — the full catalog of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Verdict Review: A Mac-Only Decisions API, Benchmarks From the Model Maker',
      description: 'Verdict review: a free macOS menu bar app that runs a decision model on Apple silicon and serves a local Decisions API. Mac-only scope, memory needs, network sharing default and benchmark figures that come from the model maker.',
      url: 'https://www.promptquorum.com/power-local-llm/verdict-review',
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
        audienceType: 'Mac owners and agent builders evaluating a local decision model',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Verdict',
        },
        {
          '@type': 'Thing',
          name: 'Local decision model',
        },
        {
          '@type': 'Thing',
          name: 'Decisions API',
        },
        {
          '@type': 'Thing',
          name: 'MCP tools',
        },
        {
          '@type': 'Thing',
          name: 'MIT License',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/verdict-review',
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
          name: 'Verdict Review',
          item: 'https://www.promptquorum.com/power-local-llm/verdict-review',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Verdict-Rezension: Mac-only-Decisions-API, Benchmarks vom Modellhersteller',
    seoTitle: 'Verdict Mac-App: 16 GB nötig, Hersteller-Benchmarks',
    intro: 'Verdict 0.17.0 ist eine kostenlose macOS-Menüleisten-App von PyModel LLC, die ein Entscheidungsmodell lokal auf Apple Silicon ausführt und auf Ihrem Mac eine Decisions-API bereitstellt, sodass Coding-Agenten und Apps typisierte Antworten mit Wahrscheinlichkeiten statt Text erhalten. Diese Rezension stützt sich auf die [offizielle Website](https://verdict.pymodel.com/), das [GitHub-Repository](https://github.com/PyModel/verdict) und das Release v0.17.0, gelesen am 25. Dezember 2026; PromptQuorum hat Verdict weder installiert noch getestet.',
    metaDescription: 'Verdict führt ein Entscheidungsmodell auf Apple-Silicon-Macs aus und bietet eine lokale API; nötig: macOS 14 und 16 GB, Benchmarks vom Modellhersteller.',
    twitterDescription: 'Verdict führt ein Entscheidungsmodell auf Apple-Silicon-Macs aus und bietet eine lokale API; nötig: macOS 14 und 16 GB, Benchmarks vom Modellhersteller.',
    audience: 'Mac-Besitzer und Agenten-Entwickler, die wissen möchten, was Verdict tut, was es braucht, wie sich seine Decisions-API von einem Chat-Server unterscheidet und welche Aussagen die Quellen dem Modellhersteller überlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verdict Rezension',
    targetKeywords: [
      'verdict rezension',
      'verdict mac lokale entscheidungen',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'lokales entscheidungsmodell apple silicon',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict (Version 0.17.0, veröffentlicht am 12. Dezember 2026) ist eine kostenlose, MIT-lizenzierte macOS-Menüleisten-App, die ein Entscheidungsmodell lokal auf Apple Silicon ausführt und typisierte Fragen über eine Decisions-API auf Ihrem eigenen Mac mit Wahrscheinlichkeiten beantwortet.** **Sie braucht macOS 14 und für das Standardmodell einen Mac mit 16 GB; die Benchmark-Werte stammen aus der Auswertung des Modellherstellers, nicht von PromptQuorum.**',
    quickAnswerTop: {
      de: {
        question: 'Was sollte ich vor der Installation von Verdict wissen?',
        answer: 'Verdict ist keine Chat-App: Laut README beantwortet es Fragen zu Text, PDFs und Bildern mit einer Wahrscheinlichkeit für jede mögliche Antwort. Es läuft nur auf Apple Silicon mit macOS 14 oder neuer, das Standardmodell braucht beim Betrieb etwa 11 GB Speicher, und die Benchmark-Tabelle der Website ist Perplexitys Auswertung des Modells, kein Test von Verdict.',
        bullets: [
          'Läuft auf Apple-Silicon-Macs mit macOS 14 oder neuer; es gibt keine Windows- oder Linux-Version.',
          'Kostenlos und Open Source unter MIT-Lizenz; die Modellgewichte werden von ihren Herstellern unter Apache-2.0 lizenziert.',
          'Das Standardmodell Decider Flash v1.3 braucht etwa 6 GB Speicherplatz und einen Mac mit 16 GB; größere Modelle brauchen 32 GB oder mehr.',
          'Die Netzwerkfreigabe ist standardmäßig aus; eingeschaltet gilt standardmäßig keine Anmeldung über unverschlüsseltes HTTP.',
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
        label: 'Bevor Sie Verdict installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Verdict?',
        anchor: 'what-is-verdict',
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
        label: 'Für wen sich Verdict eignet',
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
            text: 'Verdict ist eine kostenlose macOS-Menüleisten-App, die ein Entscheidungsmodell auf Ihrem Apple-Silicon-Mac ausführt und eine lokale Decisions-API sowie Tool-Aufrufe bereitstellt, die typisierte Antworten mit Wahrscheinlichkeiten liefern.',
          },
          {
            type: 'plain-terms',
            text: 'Sie senden einen Text und ein paar begrenzte Fragen, und Verdict liefert für jede Frage eine Wahrscheinlichkeit für jede mögliche Antwort, sodass Ihr Code oder Coding-Agent entscheiden kann, wie es weitergeht, ohne einen gehosteten Dienst aufzurufen.',
          },
        ],
        items: [
          'Pflege: v0.17.0 erschien am 12. Dezember 2026; eine Warnung vor einem veralteten Projekt entfällt.',
          'Lizenz: MIT für die App; die Gewichte von Decider und Clef 2 werden von Perplexity AI und Cloudflare unter Apache-2.0 lizenziert.',
          'Plattform: nur Apple-Silicon-Macs mit macOS 14 oder neuer.',
          'Installation: ein Disk-Image für die App, dann ein Modell-Download von Hugging Face in der App; Agenten verbinden sich über ein separates npm-Paket.',
          'Hersteller: PyModel LLC; laut Website ohne Verbindung zu Perplexity AI oder TypeSafe AI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die offizielle Website, die README, die Referenzdokumentation, die Lizenz und das Release v0.17.0, gelesen am 25. Dezember 2026. Es gab keinen eigenen Test; Tempo und Antwortqualität auf Ihrem Mac sind daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Verdict installieren',
        content: '**Verdict ist ein Server für ein Entscheidungsmodell, keine Chat-App, und seine Benchmark-Tabelle zeigt die Werte des Modellherstellers; prüfen Sie Speicherbedarf und Netzwerk-Voreinstellung, bevor Sie sich darauf verlassen.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Laut [README](https://github.com/PyModel/verdict/blob/main/README.md) liefert Verdict zu Ihren Fragen eine Wahrscheinlichkeit für jede mögliche Antwort statt freien Texts, und laut [Website](https://verdict.pymodel.com/) läuft ein Q8_0-Build des Modells, sodass Ergebnisse auf Ihrem Mac leicht von den veröffentlichten Werten abweichen können.',
          'Bekannte Grenze: Laut [Referenz](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) werden `locate`-Fragen noch nicht unterstützt und mit HTTP 400 beantwortet, und die Clef-2-Zeiten wurden auf einem M5 Max mit 128 GB gemessen; M1 bis M4 hat der Hersteller für Clef 2 nach eigener Aussage nicht getestet.',
          'Freigabe: Der Netzwerkzugriff ist standardmäßig aus; laut [Referenz](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) gilt nach dem Einschalten standardmäßig keine Anmeldung, Anfragen laufen über unverschlüsseltes HTTP, und der Hersteller rät zu einem vertrauenswürdigen Netz oder einem VPN.',
          'Alternativen: [LM Studio](/de/power-local-llm/lm-studio-review), [Ollama](/de/power-local-llm/ollama-review), [MLX Serve](/de/power-local-llm/mlx-serve-review) oder [MLXCEL](/de/power-local-llm/mlxcel-review).',
          'Was diese Seite ergänzt: was das Werkzeug ist und nicht ist, die Speicher- und Plattformgrenzen und die Herkunft der Benchmark-Werte an einer Stelle sowie eine Liste des Ungeprüften.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Verdict nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'Was ist Verdict?',
        content: [
          '**Verdict ist eine macOS-Menüleisten-App, die Fragen zu Text, PDFs und Bildern lokal auf Ihrem Mac beantwortet und für jede mögliche Antwort eine Wahrscheinlichkeit liefert.** Laut [README](https://github.com/PyModel/verdict/blob/main/README.md) legen Sie den Text in `state`, benennen jede Prüfung in `questions` und senden beides an `/v1/decisions`; das Beispiel fragt, ob eine Rezension einen Defekt meldet und wie schwer er ist.',
          'Laut [Website](https://verdict.pymodel.com/) läuft standardmäßig das Modell Decider Flash v1.3 und es beantwortet dieselbe Decisions-API wie der gehostete Dienst Jev, sodass bestehende Jev-Clients durch Ändern einer Basis-URL wechseln können; laut Website besteht keine Verbindung zu Perplexity AI oder TypeSafe AI. Ein separates npm-Paket, [verdict-mcp](https://github.com/PyModel/verdict-mcp), stellt 12 Werkzeuge bereit, etwa zum Prüfen von Text auf Prompt-Injection oder eines Patches, die Coding-Agenten aufrufen. Die [Lizenzdatei](https://github.com/PyModel/verdict/blob/main/LICENSE) nennt PyModel LLC.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Verdict wird über ein Disk-Image installiert, das Sie in Programme ziehen; das Modell lädt die App von Hugging Face, und Agenten verbinden sich über ein separates npm-Paket.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'App',
            Bezug: '[Disk-Image bei den GitHub-Releases](https://github.com/PyModel/verdict/releases/tag/v0.17.0); laut Website und Dokumentation signiert und notarisiert',
          },
          {
            Option: 'Modell',
            Bezug: 'In der App geladen (Download and Start) von Hugging Face, mit SHA-256-Prüfung',
          },
          {
            Option: 'Agenten-Werkzeuge',
            Bezug: '[verdict-mcp](https://github.com/PyModel/verdict-mcp) über npm; braucht Node.js 22 oder neuer',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos; MIT-Lizenz',
          },
          {
            Option: 'Website',
            Bezug: '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/PyModel/verdict](https://github.com/PyModel/verdict), MIT',
          },
        ],
        note: 'Das Release v0.17.0 führt ein Disk-Image von etwa 9 MB mit SHA-256-Datei auf; das Modell ist ein separater Download von etwa 6 GB beim Standardmodell. Laut Dokumentation suchen installierte Kopien täglich über den Update-Feed des Herstellers nach Updates.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Verdict braucht einen Apple-Silicon-Mac mit macOS 14 oder neuer; für das Standardmodell werden 16 GB Speicher empfohlen.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'Apple Silicon (M1 oder neuer), macOS 14 oder neuer',
          },
          {
            Punkt: 'Decider Flash v1.3',
            'Was die Quellen sagen': 'Etwa 6 GB Speicherplatz; 16 GB Arbeitsspeicher empfohlen',
          },
          {
            Punkt: 'Decider 27B v1.3',
            'Was die Quellen sagen': 'Etwa 17,7 GB Speicherplatz (Q4_K_M); 32 GB oder mehr empfohlen',
          },
          {
            Punkt: 'Clef 2 (Q4_K_M)',
            'Was die Quellen sagen': 'Etwa 34 GB Speicherplatz; 48 GB Arbeitsspeicher empfohlen',
          },
          {
            Punkt: 'Agenten-Werkzeuge',
            'Was die Quellen sagen': 'Node.js 22 oder neuer für verdict-mcp',
          },
          {
            Punkt: 'Windows und Linux',
            'Was die Quellen sagen': 'Nicht unterstützt',
          },
        ],
        note: 'Das sind Empfehlungen des Herstellers; laut Dokumentation liegt der Speicherbedarf beim Betrieb des Standardmodells bei etwa 11 GB.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Website lauscht Verdict standardmäßig auf 127.0.0.1, und Ihre Diffs, Logs und Prompts bleiben auf Ihrem Rechner.** Die Modelldateien stammen von Hugging Face, und laut [Referenz](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) liegt ein optionales Hugging-Face-Token im Anmelde-Schlüsselbund und wird nur an huggingface.co gesendet. Installierte Kopien prüfen außerdem täglich den Update-Feed des Herstellers.',
          'Die Netzwerkfreigabe ist optional: Mit Allow Network Access bindet der Server an alle Schnittstellen, zur Wahl stehen keine Anmeldung (Standard), ein API-Schlüssel oder ein Passwort. Laut [Referenz](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) laufen Anfragen über unverschlüsseltes HTTP, nutzen Sie sie also in einem vertrauenswürdigen Netz oder über ein VPN. Die Website selbst, nicht die App, nutzt laut Hinweis auf der Seite Umami-Analytics mit Sitzungsaufzeichnungen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr von Verdict nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Verdict eignet',
        items: [
          '**Mac-Besitzer, die Coding-Agenten einsetzen** und Schutzprüfungen wollen, etwa das Prüfen abgerufenen Texts oder einer Erledigt-Meldung gegen ein Testprotokoll, ohne pro Aufruf zu zahlen.',
          '**Entwickler, die Apps auf einer Decisions-API bauen**, Wahrscheinlichkeiten für jede Antwort wollen und einen lokalen Server auf einem Mac mini.',
          '**Menschen mit einem Apple-Silicon-Mac ab 16 GB**, die ihrem Agenten-Setup gern ein npm-Paket hinzufügen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Benchmark-Werte.** Die Tabelle der Website ist Perplexitys Auswertung des Modells und von der Website verlinkt; PromptQuorum hat sie nicht nachgestellt, und laut Website können Ergebnisse auf Ihrem Mac leicht abweichen.',
          '**Tempo.** Die Zeiten in der Dokumentation stammen von einem M5 Max mit 128 GB; M1 bis M4 hat der Hersteller für Clef 2 nach eigener Aussage nicht getestet.',
          '**Datenschutzaussagen.** Dass Prompts auf Ihrem Rechner bleiben, ist die Aussage des Herstellers; der Netzwerkverkehr wurde nicht untersucht.',
          '**Signierung und Notarisierung.** Laut Website und Dokumentation sind Releases signiert und notarisiert; PromptQuorum hat die App nicht ausgeführt.',
          '**Agenten-Eignung.** Wie gut die 12 Werkzeuge mit einem bestimmten Coding-Agenten arbeiten, wurde nicht getestet.',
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
            App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Proprietär',
            'Wesentlicher Unterschied': 'Desktop-Chat-App und lokaler Server',
          },
          {
            App: '[Ollama](/de/power-local-llm/ollama-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Kommandozeilen-Runtime mit Modellbibliothek',
          },
          {
            App: '[MLX Serve](/de/power-local-llm/mlx-serve-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Inferenz-Server für Apple Silicon mit Menüleisten-App',
          },
          {
            App: '[MLXCEL](/de/power-local-llm/mlxcel-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wesentlicher Unterschied': 'Inferenz-Engine, Apple Silicon zuerst',
          },
        ],
        note: 'Vergleichen Sie vor der Wahl Lizenz und Plattformen auf der jeweiligen Projektseite; keine dieser Apps wurde gegen Verdict getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Läuft Verdict unter Windows oder Linux?',
            a: 'Nein, laut Website und README braucht es einen Apple-Silicon-Mac mit macOS 14 oder neuer.',
          },
          {
            q: 'Kann ich Verdict auf einem Mac mit 16 GB betreiben?',
            a: 'Laut Website ja für das Standardmodell Decider Flash v1.3, das beim Betrieb etwa 11 GB Speicher nutzt; das größere Decider 27B wird für Macs mit 32 GB oder mehr empfohlen.',
          },
          {
            q: 'Wie verbinden sich Coding-Agenten mit Verdict?',
            a: 'Über das separate Paket [verdict-mcp](https://github.com/PyModel/verdict-mcp), das Node.js 22 oder neuer braucht; die Seite Connect an Agent der App zeigt den Befehl für jeden Agenten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Verdict ist ein aktiv veröffentlichtes, kostenloses Projekt, das ein lokales Entscheidungsmodell, eine Decisions-API und 12 Agenten-Werkzeuge in einer Mac-Menüleisten-App bündelt, mit dokumentiertem Speicherbedarf und dokumentierten Freigabeeinstellungen. Dagegen läuft es nur auf Apple-Silicon-Macs, ist keine Chat-App, das Standardmodell braucht einen Mac mit 16 GB, die Benchmark-Tabelle ist die Auswertung des Modellherstellers und kein Verdict-Test, und keine Tempo- oder Genauigkeitsangabe wurde hier getestet. Es eignet sich für Mac-Besitzer, die Coding-Agenten betreiben und lokale Schutzprüfungen wollen; wer Windows oder Linux nutzt oder ein allgemeines Chat-Modell sucht, sollte zuerst die Alternativen ansehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Verdict-Website](https://verdict.pymodel.com/) — Funktionen, Anforderungen, FAQ und Benchmark-Tabelle, gelesen am 25. Dezember 2026.',
          '[Verdict auf GitHub](https://github.com/PyModel/verdict) und die [README](https://github.com/PyModel/verdict/blob/main/README.md) — Installationsschritte, API-Beispiel und Lizenz.',
          '[Referenzdokumentation](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) — Anforderungen, Netzwerkzugriff, Leistung und Grenzen.',
          '[Lizenzdatei](https://github.com/PyModel/verdict/blob/main/LICENSE) — MIT-Lizenz und Urheberrechtsinhaber.',
          '[Release v0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0) — Veröffentlichungsdatum und Dateien; [verdict-mcp](https://github.com/PyModel/verdict-mcp) — die Agenten-Werkzeuge.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — eine Desktop-Chat-App und ein lokaler Server.',
          '[Ollama-Rezension](/de/power-local-llm/ollama-review) — eine Kommandozeilen-Runtime mit Modellbibliothek.',
          '[MLX-Serve-Rezension](/de/power-local-llm/mlx-serve-review) — ein Inferenz-Server für Apple Silicon mit Menüleisten-App.',
          '[MLXCEL-Rezension](/de/power-local-llm/mlxcel-review) — eine Inferenz-Engine mit Fokus auf Apple Silicon.',
          '[Lokale LLMs ausführen und bereitstellen im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — der Kategorievergleich für Runtimes und Server.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Reseña de Verdict: API de decisiones solo para Mac, con benchmarks del fabricante del modelo',
    seoTitle: 'Reseña de Verdict para Mac: 16 GB y benchmarks del autor',
    intro: 'Verdict 0.17.0 es una app gratuita de la barra de menús de macOS, de PyModel LLC, que ejecuta un modelo de decisión de forma local en Apple silicon y ofrece una API de decisiones en tu Mac, de modo que los agentes de programación y las apps reciben respuestas tipadas con probabilidades en lugar de texto. Esta reseña se basa en el [sitio oficial](https://verdict.pymodel.com/), el [repositorio de GitHub](https://github.com/PyModel/verdict) y la versión v0.17.0, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Verdict.',
    metaDescription: 'Verdict ejecuta un modelo de decisión en Macs con Apple silicon y ofrece una API local; requiere macOS 14 y 16 GB; benchmarks del autor del modelo.',
    twitterDescription: 'Verdict ejecuta un modelo de decisión en Macs con Apple silicon y ofrece una API local; requiere macOS 14 y 16 GB; benchmarks del autor del modelo.',
    audience: 'Propietarios de Mac y creadores de agentes que quieren saber qué hace Verdict, qué necesita, en qué se diferencia su API de decisiones de un servidor de chat y qué afirmaciones dejan las fuentes en manos del autor del modelo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Verdict',
    targetKeywords: [
      'reseña verdict',
      'verdict mac decisiones locales',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'modelo de decisión local apple silicon',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict (versión 0.17.0, publicada el 12 de diciembre de 2026) es una app gratuita de la barra de menús de macOS, con licencia MIT, que ejecuta un modelo de decisión de forma local en Apple silicon y responde preguntas tipadas con probabilidades mediante una API de decisiones en tu propio Mac.** **Requiere macOS 14 y, para el modelo por defecto, un Mac de 16 GB; sus cifras de benchmark proceden de la evaluación del autor del modelo, no de PromptQuorum.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué debo saber antes de instalar Verdict?',
        answer: 'Verdict no es una app de chat: según el README responde preguntas sobre texto, PDF e imágenes con una probabilidad para cada respuesta posible. Solo funciona en Apple silicon con macOS 14 o posterior, el modelo por defecto necesita unos 11 GB de memoria mientras sirve, y la tabla de benchmarks del sitio es la evaluación de Perplexity del modelo, no una prueba de Verdict.',
        bullets: [
          'Funciona en Macs con Apple silicon y macOS 14 o posterior; no hay versión para Windows ni Linux.',
          'Gratis y de código abierto con licencia MIT; los pesos del modelo los licencian sus autores bajo Apache-2.0.',
          'El modelo por defecto Decider Flash v1.3 necesita unos 6 GB de disco y un Mac de 16 GB; los modelos mayores requieren 32 GB o más.',
          'Compartir en red está desactivado por defecto; al activarlo, por defecto no hay inicio de sesión y va por HTTP sin cifrar.',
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
        label: 'Antes de instalar Verdict',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Verdict?',
        anchor: 'what-is-verdict',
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
        label: 'Conclusión',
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
            text: 'Verdict es una app gratuita de la barra de menús de macOS que ejecuta un modelo de decisión en tu Mac con Apple silicon y ofrece una API de decisiones local y llamadas a herramientas que devuelven respuestas tipadas con probabilidades.',
          },
          {
            type: 'plain-terms',
            text: 'Envías un texto y unas pocas preguntas acotadas, y Verdict devuelve para cada pregunta una probabilidad para cada respuesta posible, de modo que tu código o tu agente de programación decida qué hacer sin llamar a un servicio alojado.',
          },
        ],
        items: [
          'Mantenimiento: la v0.17.0 se publicó el 12 de diciembre de 2026, así que no se aplica la advertencia de proyecto abandonado.',
          'Licencia: MIT para la app; los pesos de Decider y Clef 2 los licencian Perplexity AI y Cloudflare bajo Apache-2.0.',
          'Plataforma: solo Macs con Apple silicon y macOS 14 o posterior.',
          'Instalación: una imagen de disco para la app y luego la descarga del modelo desde Hugging Face dentro de la app; los agentes se conectan mediante un paquete npm aparte.',
          'Autor: PyModel LLC; según el sitio, sin relación con Perplexity AI ni TypeSafe AI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio oficial, el README, la documentación de referencia, la licencia y la versión v0.17.0, consultados el 25 de diciembre de 2026. No hubo prueba propia, por lo que no se evalúan la velocidad ni la calidad de las respuestas en tu Mac.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Verdict',
        content: '**Verdict es un servidor de modelo de decisión, no una app de chat, y su tabla de benchmarks muestra las cifras del autor del modelo; revisa la memoria necesaria y el valor por defecto de la red antes de depender de él.**',
        items: [
          'Lo que no muestra una instalación rápida: según el [README](https://github.com/PyModel/verdict/blob/main/README.md), Verdict devuelve una probabilidad para cada respuesta posible a tus preguntas en lugar de texto libre, y según el [sitio](https://verdict.pymodel.com/) ejecuta una versión Q8_0 del modelo, así que los resultados en tu Mac pueden diferir algo de las cifras publicadas.',
          'Límite conocido: según la [referencia](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), las preguntas `locate` aún no se admiten y devuelven HTTP 400, y los tiempos de Clef 2 se midieron en un M5 Max con 128 GB; el autor dice que no ha probado hardware M1 a M4 con Clef 2.',
          'Compartir: el acceso por red está desactivado por defecto; según la [referencia](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), al activarlo no hay inicio de sesión por defecto, las peticiones viajan por HTTP sin cifrar y el autor aconseja una red de confianza o una VPN.',
          'Alternativas: [LM Studio](/es/power-local-llm/lm-studio-review), [Ollama](/es/power-local-llm/ollama-review), [MLX Serve](/es/power-local-llm/mlx-serve-review) o [MLXCEL](/es/power-local-llm/mlxcel-review).',
          'Lo que añade esta página: qué es y qué no es la herramienta, los límites de memoria y plataforma y el origen de sus cifras de benchmark en un solo lugar, además de una lista de lo no verificado.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Verdict.',
      },
      overview: {
        id: 'what-is-verdict',
        title: '¿Qué es Verdict?',
        content: [
          '**Verdict es una app de la barra de menús de macOS que responde preguntas sobre texto, PDF e imágenes de forma local en tu Mac, devolviendo una probabilidad para cada respuesta posible.** Según el [README](https://github.com/PyModel/verdict/blob/main/README.md), pones el texto en `state`, nombras cada comprobación en `questions` y envías ambos a `/v1/decisions`; el ejemplo pregunta si una reseña informa de un defecto y cuán grave es.',
          'Según el [sitio](https://verdict.pymodel.com/), ejecuta por defecto el modelo Decider Flash v1.3 y responde a la misma API de decisiones que el servicio alojado Jev, de modo que los clientes de Jev pueden cambiar modificando una URL base; según el sitio, no tiene relación con Perplexity AI ni TypeSafe AI. Un paquete npm aparte, [verdict-mcp](https://github.com/PyModel/verdict-mcp), expone 12 herramientas, como revisar texto en busca de inyección de prompts o comprobar un parche, que llaman los agentes de programación. El [archivo de licencia](https://github.com/PyModel/verdict/blob/main/LICENSE) nombra a PyModel LLC.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Verdict se instala desde una imagen de disco que arrastras a Aplicaciones; el modelo se descarga desde Hugging Face dentro de la app y los agentes se conectan mediante un paquete npm aparte.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'App',
            'Cómo obtenerlo': '[Imagen de disco en las versiones de GitHub](https://github.com/PyModel/verdict/releases/tag/v0.17.0); según el sitio y la documentación, firmada y notarizada',
          },
          {
            'Opción': 'Modelo',
            'Cómo obtenerlo': 'Se descarga en la app (Download and Start) desde Hugging Face, con comprobación SHA-256',
          },
          {
            'Opción': 'Herramientas para agentes',
            'Cómo obtenerlo': '[verdict-mcp](https://github.com/PyModel/verdict-mcp) desde npm; requiere Node.js 22 o posterior',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis; licencia MIT',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict), MIT',
          },
        ],
        note: 'La versión v0.17.0 lista una imagen de disco de unos 9 MB con un archivo SHA-256; el modelo es una descarga aparte de unos 6 GB en el caso del modelo por defecto. Según la documentación, las copias instaladas buscan actualizaciones cada día en el feed de actualizaciones del autor.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Verdict necesita un Mac con Apple silicon y macOS 14 o posterior; para el modelo por defecto se recomiendan 16 GB de memoria.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Lo que dicen las fuentes': 'Apple silicon (M1 o posterior), macOS 14 o posterior',
          },
          {
            Elemento: 'Decider Flash v1.3',
            'Lo que dicen las fuentes': 'Unos 6 GB de disco; se recomiendan 16 GB de memoria',
          },
          {
            Elemento: 'Decider 27B v1.3',
            'Lo que dicen las fuentes': 'Unos 17,7 GB de disco (Q4_K_M); se recomiendan 32 GB o más',
          },
          {
            Elemento: 'Clef 2 (Q4_K_M)',
            'Lo que dicen las fuentes': 'Unos 34 GB de disco; se recomiendan 48 GB de memoria',
          },
          {
            Elemento: 'Herramientas para agentes',
            'Lo que dicen las fuentes': 'Node.js 22 o posterior para verdict-mcp',
          },
          {
            Elemento: 'Windows y Linux',
            'Lo que dicen las fuentes': 'No admitidos',
          },
        ],
        note: 'Son recomendaciones del autor; según la documentación, el uso de memoria mientras sirve el modelo por defecto es de unos 11 GB.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el sitio, Verdict escucha por defecto en 127.0.0.1 y tus diffs, registros y prompts permanecen en tu equipo.** Los archivos del modelo vienen de Hugging Face y, según la [referencia](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), un token opcional de Hugging Face se guarda en el llavero de inicio de sesión y solo se envía a huggingface.co. Las copias instaladas también consultan cada día el feed de actualizaciones del autor.',
          'Compartir en red es opcional: con Allow Network Access el servidor se enlaza a todas las interfaces, y se puede elegir ninguna autenticación (por defecto), una clave de API o una contraseña. Según la [referencia](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), las peticiones viajan por HTTP sin cifrar, así que úsalo en una red de confianza o mediante una VPN. El propio sitio web, no la app, usa analítica Umami con grabaciones de sesión, según una nota del sitio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del autor, no resultados de auditoría. PromptQuorum no inspeccionó el tráfico de red de Verdict.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Propietarios de Mac que usan agentes de programación** y quieren comprobaciones de seguridad, como revisar texto descargado o contrastar un «hecho» con un registro de pruebas, sin pagar por llamada.',
          '**Desarrolladores que crean apps sobre una API de decisiones**, que quieren probabilidades para cada respuesta y un servidor local en un Mac mini.',
          '**Personas con un Mac con Apple silicon de 16 GB o más** que no ven problema en añadir un paquete npm a su configuración de agentes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Cifras de benchmark.** La tabla del sitio es la evaluación de Perplexity del modelo, enlazada desde el sitio; PromptQuorum no la reprodujo y, según el sitio, los resultados en tu Mac pueden diferir algo.',
          '**Velocidad.** Los tiempos de la documentación proceden de un M5 Max con 128 GB; el autor dice que no ha probado hardware M1 a M4 con Clef 2.',
          '**Afirmaciones de privacidad.** Que los prompts permanezcan en tu equipo es una afirmación del autor; no se inspeccionó el tráfico de red.',
          '**Firma y notarización.** Según el sitio y la documentación, las versiones están firmadas y notarizadas; PromptQuorum no ejecutó la app.',
          '**Encaje con agentes.** No se probó qué tal funcionan las 12 herramientas con un agente de programación concreto.',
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
            App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Propietaria',
            'Diferencia principal': 'App de chat de escritorio y servidor local',
          },
          {
            App: '[Ollama](/es/power-local-llm/ollama-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Runtime de línea de comandos con biblioteca de modelos',
          },
          {
            App: '[MLX Serve](/es/power-local-llm/mlx-serve-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Servidor de inferencia para Apple silicon con app de barra de menús',
          },
          {
            App: '[MLXCEL](/es/power-local-llm/mlxcel-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Motor de inferencia, primero Apple silicon',
          },
        ],
        note: 'Compara la licencia y las plataformas actuales en la página de cada proyecto antes de elegir; ninguna de estas apps se probó frente a Verdict.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Verdict funciona en Windows o Linux?',
            a: 'No, según el sitio y el README necesita un Mac con Apple silicon y macOS 14 o posterior.',
          },
          {
            q: '¿Puedo ejecutar Verdict en un Mac de 16 GB?',
            a: 'Según el sitio, sí para el modelo por defecto Decider Flash v1.3, que usa unos 11 GB de memoria mientras sirve; para el Decider 27B, más grande, se recomiendan Macs de 32 GB o más.',
          },
          {
            q: '¿Cómo se conectan los agentes de programación a Verdict?',
            a: 'Mediante el paquete aparte [verdict-mcp](https://github.com/PyModel/verdict-mcp), que requiere Node.js 22 o posterior; la página Connect an Agent de la app muestra el comando de cada agente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Conclusión',
        content: 'Verdict es un proyecto gratuito con versiones frecuentes que reúne un modelo de decisión local, una API de decisiones y 12 herramientas para agentes en una app de la barra de menús de Mac, con la memoria necesaria y los ajustes de red documentados. En contra, solo funciona en Macs con Apple silicon, no es una app de chat, el modelo por defecto pide un Mac de 16 GB, la tabla de benchmarks es la evaluación del autor del modelo y no una prueba de Verdict, y ninguna afirmación de velocidad o precisión se probó aquí. Encaja con propietarios de Mac que usan agentes de programación y quieren comprobaciones locales; quien use Windows o Linux, o busque un modelo de chat general, debería mirar primero las alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Verdict](https://verdict.pymodel.com/) — funciones, requisitos, preguntas frecuentes y tabla de benchmarks, consultado el 25 de diciembre de 2026.',
          '[Verdict en GitHub](https://github.com/PyModel/verdict) y su [README](https://github.com/PyModel/verdict/blob/main/README.md) — pasos de instalación, ejemplo de API y licencia.',
          '[Documentación de referencia](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) — requisitos, acceso por red, rendimiento y límites.',
          '[Archivo de licencia](https://github.com/PyModel/verdict/blob/main/LICENSE) — licencia MIT y titular del copyright.',
          '[Versión v0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0) — fecha de publicación y archivos; [verdict-mcp](https://github.com/PyModel/verdict-mcp) — las herramientas para agentes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de chat de escritorio y servidor local.',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime de línea de comandos con biblioteca de modelos.',
          '[Reseña de MLX Serve](/es/power-local-llm/mlx-serve-review) — un servidor de inferencia para Apple silicon con app de barra de menús.',
          '[Reseña de MLXCEL](/es/power-local-llm/mlxcel-review) — un motor de inferencia centrado primero en Apple silicon.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Test de Verdict : une API de décisions réservée au Mac, benchmarks du créateur du modèle',
    seoTitle: 'Verdict pour Mac : 16 Go requis, benchmarks du créateur',
    intro: 'Verdict 0.17.0 est une application gratuite de la barre des menus de macOS, de PyModel LLC, qui exécute un modèle de décision en local sur Apple silicon et expose une API de décisions sur votre Mac, de sorte que les agents de code et les applis reçoivent des réponses typées avec des probabilités plutôt que du texte. Cet article s’appuie sur le [site officiel](https://verdict.pymodel.com/), le [dépôt GitHub](https://github.com/PyModel/verdict) et la version v0.17.0, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Verdict.',
    metaDescription: 'Verdict exécute un modèle de décision sur Mac Apple silicon et expose une API locale ; il exige macOS 14 et 16 Go ; benchmarks du créateur du modèle.',
    twitterDescription: 'Verdict exécute un modèle de décision sur Mac Apple silicon et expose une API locale ; il exige macOS 14 et 16 Go ; benchmarks du créateur du modèle.',
    audience: 'Les possesseurs de Mac et les concepteurs d’agents qui veulent savoir ce que fait Verdict, ce qu’il exige, en quoi son API de décisions diffère d’un serveur de chat et quelles affirmations les sources laissent au créateur du modèle.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Verdict',
    targetKeywords: [
      'test verdict',
      'verdict mac décisions locales',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'modèle de décision local apple silicon',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict (version 0.17.0, publiée le 12 décembre 2026) est une application gratuite de la barre des menus de macOS, sous licence MIT, qui exécute un modèle de décision en local sur Apple silicon et répond à des questions typées avec des probabilités via une API de décisions sur votre propre Mac.** **Elle exige macOS 14 et, pour le modèle par défaut, un Mac de 16 Go ; ses chiffres de benchmark viennent de l’évaluation du créateur du modèle, pas de PromptQuorum.**',
    quickAnswerTop: {
      fr: {
        question: 'Que faut-il savoir avant d’installer Verdict ?',
        answer: 'Verdict n’est pas une appli de chat : selon le README, elle répond à des questions sur du texte, des PDF et des images avec une probabilité pour chaque réponse possible. Elle ne fonctionne que sur Apple silicon avec macOS 14 ou plus récent, le modèle par défaut demande environ 11 Go de mémoire en service, et le tableau de benchmarks du site est l’évaluation du modèle par Perplexity, pas un test de Verdict.',
        bullets: [
          'Fonctionne sur les Mac Apple silicon avec macOS 14 ou plus récent ; pas de version Windows ni Linux.',
          'Gratuit et open source sous licence MIT ; les poids du modèle sont placés sous Apache-2.0 par leurs auteurs.',
          'Le modèle par défaut Decider Flash v1.3 demande environ 6 Go de disque et un Mac de 16 Go ; les modèles plus gros demandent 32 Go ou plus.',
          'Le partage réseau est désactivé par défaut ; activé, il n’y a par défaut aucune authentification, en HTTP non chiffré.',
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
        label: 'Avant d’installer Verdict',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Verdict ?',
        anchor: 'what-is-verdict',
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
        label: 'Verdict final',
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
            text: 'Verdict est une application gratuite de la barre des menus de macOS qui exécute un modèle de décision sur votre Mac Apple silicon et expose une API de décisions locale et des appels d’outils qui renvoient des réponses typées avec des probabilités.',
          },
          {
            type: 'plain-terms',
            text: 'Vous envoyez un texte et quelques questions bornées, et Verdict renvoie pour chaque question une probabilité pour chaque réponse possible, afin que votre code ou votre agent de code décide de la suite sans appeler un service hébergé.',
          },
        ],
        items: [
          'Maintenance : la v0.17.0 est sortie le 12 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Licence : MIT pour l’appli ; les poids de Decider et de Clef 2 sont sous Apache-2.0 par Perplexity AI et Cloudflare.',
          'Plateforme : uniquement les Mac Apple silicon avec macOS 14 ou plus récent.',
          'Installation : une image disque pour l’appli, puis le téléchargement du modèle depuis Hugging Face dans l’appli ; les agents se connectent via un paquet npm distinct.',
          'Auteur : PyModel LLC ; selon le site, sans lien avec Perplexity AI ni TypeSafe AI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet article s’appuie sur le site officiel, le README, la documentation de référence, la licence et la version v0.17.0, consultés le 25 décembre 2026. Aucun test n’a été réalisé : la vitesse et la qualité des réponses sur votre Mac ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Verdict',
        content: '**Verdict est un serveur de modèle de décision, pas une appli de chat, et son tableau de benchmarks montre les scores du créateur du modèle ; vérifiez la mémoire requise et le réglage réseau par défaut avant de vous y fier.**',
        items: [
          'Ce que l’installation rapide ne montre pas : selon le [README](https://github.com/PyModel/verdict/blob/main/README.md), Verdict renvoie une probabilité pour chaque réponse possible à vos questions plutôt qu’un texte libre, et selon le [site](https://verdict.pymodel.com/) il exécute une version Q8_0 du modèle, si bien que les résultats sur votre Mac peuvent différer légèrement des scores publiés.',
          'Limite connue : selon la [référence](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), les questions `locate` ne sont pas encore prises en charge et renvoient HTTP 400, et les temps de Clef 2 ont été mesurés sur un M5 Max de 128 Go ; l’auteur dit ne pas avoir testé le matériel M1 à M4 avec Clef 2.',
          'Partage : l’accès réseau est désactivé par défaut ; selon la [référence](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), une fois activé il n’y a par défaut aucune authentification, les requêtes circulent en HTTP non chiffré, et l’auteur conseille un réseau de confiance ou un VPN.',
          'Alternatives : [LM Studio](/fr/power-local-llm/lm-studio-review), [Ollama](/fr/power-local-llm/ollama-review), [MLX Serve](/fr/power-local-llm/mlx-serve-review) ou [MLXCEL](/fr/power-local-llm/mlxcel-review).',
          'Ce que cette page apporte : ce qu’est et n’est pas l’outil, les limites de mémoire et de plateforme et l’origine de ses chiffres de benchmark au même endroit, plus une liste de ce qui n’a pas été vérifié.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Verdict.',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'Qu’est-ce que Verdict ?',
        content: [
          '**Verdict est une application de la barre des menus de macOS qui répond localement sur votre Mac à des questions sur du texte, des PDF et des images, en renvoyant une probabilité pour chaque réponse possible.** Selon le [README](https://github.com/PyModel/verdict/blob/main/README.md), vous placez le texte dans `state`, nommez chaque vérification dans `questions` et envoyez le tout à `/v1/decisions` ; l’exemple demande si un avis signale un défaut et quelle en est la gravité.',
          'Selon le [site](https://verdict.pymodel.com/), elle exécute par défaut le modèle Decider Flash v1.3 et répond à la même API de décisions que le service hébergé Jev, de sorte que les clients Jev existants peuvent basculer en changeant une URL de base ; selon le site, elle n’a aucun lien avec Perplexity AI ni TypeSafe AI. Un paquet npm distinct, [verdict-mcp](https://github.com/PyModel/verdict-mcp), expose 12 outils, par exemple pour contrôler un texte à la recherche d’injection de prompt ou vérifier un correctif, que les agents de code appellent. Le [fichier de licence](https://github.com/PyModel/verdict/blob/main/LICENSE) nomme PyModel LLC.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Verdict s’installe depuis une image disque à glisser dans Applications ; le modèle se télécharge depuis Hugging Face dans l’appli, et les agents se connectent via un paquet npm distinct.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Appli',
            'Comment l’obtenir': '[Image disque dans les versions GitHub](https://github.com/PyModel/verdict/releases/tag/v0.17.0) ; selon le site et la documentation, signée et notariée',
          },
          {
            Option: 'Modèle',
            'Comment l’obtenir': 'Téléchargé dans l’appli (Download and Start) depuis Hugging Face, avec vérification SHA-256',
          },
          {
            Option: 'Outils pour agents',
            'Comment l’obtenir': '[verdict-mcp](https://github.com/PyModel/verdict-mcp) via npm ; demande Node.js 22 ou plus récent',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; licence MIT',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict), MIT',
          },
        ],
        note: 'La version v0.17.0 liste une image disque d’environ 9 Mo avec un fichier SHA-256 ; le modèle est un téléchargement distinct d’environ 6 Go pour le modèle par défaut. Selon la documentation, les copies installées cherchent des mises à jour chaque jour via le flux de mises à jour de l’auteur.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Verdict exige un Mac Apple silicon avec macOS 14 ou plus récent ; pour le modèle par défaut, 16 Go de mémoire sont recommandés.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'Apple silicon (M1 ou plus récent), macOS 14 ou plus récent',
          },
          {
            'Élément': 'Decider Flash v1.3',
            'Ce que disent les sources': 'Environ 6 Go de disque ; 16 Go de mémoire recommandés',
          },
          {
            'Élément': 'Decider 27B v1.3',
            'Ce que disent les sources': 'Environ 17,7 Go de disque (Q4_K_M) ; 32 Go ou plus recommandés',
          },
          {
            'Élément': 'Clef 2 (Q4_K_M)',
            'Ce que disent les sources': 'Environ 34 Go de disque ; 48 Go de mémoire recommandés',
          },
          {
            'Élément': 'Outils pour agents',
            'Ce que disent les sources': 'Node.js 22 ou plus récent pour verdict-mcp',
          },
          {
            'Élément': 'Windows et Linux',
            'Ce que disent les sources': 'Non pris en charge',
          },
        ],
        note: 'Ce sont des recommandations de l’auteur ; selon la documentation, l’usage mémoire en service du modèle par défaut est d’environ 11 Go.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le site, Verdict écoute par défaut sur 127.0.0.1 et vos diffs, journaux et prompts restent sur votre machine.** Les fichiers du modèle viennent de Hugging Face et, selon la [référence](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), un jeton Hugging Face facultatif est conservé dans le trousseau de session et envoyé uniquement à huggingface.co. Les copies installées consultent aussi chaque jour le flux de mises à jour de l’auteur.',
          'Le partage réseau est facultatif : avec Allow Network Access, le serveur se lie à toutes les interfaces, et l’on choisit aucune authentification (par défaut), une clé d’API ou un mot de passe. Selon la [référence](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), les requêtes circulent en HTTP non chiffré : utilisez-le sur un réseau de confiance ou via un VPN. Le site web lui-même, pas l’appli, utilise l’analytique Umami avec enregistrement des sessions, d’après une note du site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’auteur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau de Verdict.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les possesseurs de Mac qui utilisent des agents de code** et veulent des contrôles de garde-fou, comme filtrer du texte récupéré ou confronter une annonce de succès à un journal de tests, sans payer à l’appel.',
          '**Les développeurs qui construisent des applis sur une API de décisions**, qui veulent des probabilités pour chaque réponse et un serveur local sur un Mac mini.',
          '**Les personnes avec un Mac Apple silicon de 16 Go ou plus** qui n’hésitent pas à ajouter un paquet npm à leur configuration d’agents.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Scores de benchmark.** Le tableau du site est l’évaluation du modèle par Perplexity, liée depuis le site ; PromptQuorum ne l’a pas reproduite et, selon le site, les résultats sur votre Mac peuvent différer légèrement.',
          '**Vitesse.** Les temps de la documentation viennent d’un M5 Max de 128 Go ; l’auteur dit ne pas avoir testé le matériel M1 à M4 avec Clef 2.',
          '**Déclarations de confidentialité.** Que les prompts restent sur votre machine est une déclaration de l’auteur ; le trafic réseau n’a pas été inspecté.',
          '**Signature et notarisation.** Selon le site et la documentation, les versions sont signées et notariées ; PromptQuorum n’a pas exécuté l’appli.',
          '**Adéquation aux agents.** Le bon fonctionnement des 12 outils avec un agent de code donné n’a pas été testé.',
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
            Appli: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Propriétaire',
            'Différence principale': 'Appli de chat de bureau et serveur local',
          },
          {
            Appli: '[Ollama](/fr/power-local-llm/ollama-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Runtime en ligne de commande avec bibliothèque de modèles',
          },
          {
            Appli: '[MLX Serve](/fr/power-local-llm/mlx-serve-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Serveur d’inférence pour Apple silicon avec appli de barre des menus',
          },
          {
            Appli: '[MLXCEL](/fr/power-local-llm/mlxcel-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Moteur d’inférence, Apple silicon d’abord',
          },
        ],
        note: 'Comparez la licence et les plateformes actuelles sur la page de chaque projet avant de choisir ; aucune de ces applications n’a été testée face à Verdict.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Verdict fonctionne-t-il sous Windows ou Linux ?',
            a: 'Non, selon le site et le README il exige un Mac Apple silicon avec macOS 14 ou plus récent.',
          },
          {
            q: 'Puis-je exécuter Verdict sur un Mac de 16 Go ?',
            a: 'Selon le site, oui pour le modèle par défaut Decider Flash v1.3, qui utilise environ 11 Go de mémoire en service ; le Decider 27B, plus gros, est recommandé pour les Mac de 32 Go ou plus.',
          },
          {
            q: 'Comment les agents de code se connectent-ils à Verdict ?',
            a: 'Via le paquet distinct [verdict-mcp](https://github.com/PyModel/verdict-mcp), qui demande Node.js 22 ou plus récent ; la page Connect an Agent de l’appli affiche la commande pour chaque agent.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict final',
        content: 'Verdict est un projet gratuit, régulièrement publié, qui réunit un modèle de décision local, une API de décisions et 12 outils pour agents dans une appli de barre des menus Mac, avec la mémoire requise et les réglages de partage documentés. En revanche, il ne fonctionne que sur les Mac Apple silicon, n’est pas une appli de chat, le modèle par défaut demande un Mac de 16 Go, le tableau de benchmarks est l’évaluation du créateur du modèle et non un test de Verdict, et aucune affirmation de vitesse ou de précision n’a été testée ici. Il convient aux possesseurs de Mac qui utilisent des agents de code et veulent des contrôles locaux ; qui est sous Windows ou Linux, ou cherche un modèle de chat généraliste, devrait d’abord regarder les alternatives.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Verdict](https://verdict.pymodel.com/) — fonctions, prérequis, FAQ et tableau de benchmarks, consultés le 25 décembre 2026.',
          '[Verdict sur GitHub](https://github.com/PyModel/verdict) et son [README](https://github.com/PyModel/verdict/blob/main/README.md) — étapes d’installation, exemple d’API et licence.',
          '[Documentation de référence](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) — prérequis, accès réseau, performances et limites.',
          '[Fichier de licence](https://github.com/PyModel/verdict/blob/main/LICENSE) — licence MIT et titulaire du droit d’auteur.',
          '[Version v0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0) — date de publication et fichiers ; [verdict-mcp](https://github.com/PyModel/verdict-mcp) — les outils pour agents.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de LM Studio](/fr/power-local-llm/lm-studio-review) — une appli de chat de bureau et un serveur local.',
          '[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime en ligne de commande avec bibliothèque de modèles.',
          '[Test de MLX Serve](/fr/power-local-llm/mlx-serve-review) — un serveur d’inférence pour Apple silicon avec appli de barre des menus.',
          '[Test de MLXCEL](/fr/power-local-llm/mlxcel-review) — un moteur d’inférence qui vise d’abord Apple silicon.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Verdictレビュー：Mac専用のDecisions API、ベンチマークはモデル開発元のもの',
    seoTitle: 'Verdict（Mac）レビュー：16 GB必須、開発元のベンチマーク',
    intro: 'Verdict 0.17.0は、PyModel LLCによる無料のmacOSメニューバーアプリです。Apple silicon上で意思決定モデルをローカル実行し、MacにDecisions APIを用意して、コーディングエージェントやアプリが文章ではなく確率付きの型付きの答えを受け取れるようにします。このレビューは[公式サイト](https://verdict.pymodel.com/)、[GitHubリポジトリ](https://github.com/PyModel/verdict)、リリースv0.17.0を2026年12月25日に確認した内容に基づいており、PromptQuorumはVerdictをインストールも検証もしていません。',
    metaDescription: 'VerdictはApple siliconのMacで意思決定モデルを動かしローカルAPIを提供しますが、macOS 14と16 GBが必要で、ベンチマークの数値はモデル開発元のものです。',
    twitterDescription: 'VerdictはApple siliconのMacで意思決定モデルを動かしローカルAPIを提供しますが、macOS 14と16 GBが必要で、ベンチマークの数値はモデル開発元のものです。',
    audience: 'Verdictが何をするか、何を必要とするか、Decisions APIがチャットサーバーとどう違うか、そしてどの主張が情報源上モデル開発元のものなのかを知りたいMacユーザーとエージェント開発者。',
    readTime: '約6分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verdict レビュー',
    targetKeywords: [
      'verdict レビュー',
      'verdict mac ローカル 意思決定',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'apple silicon ローカル 意思決定モデル',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict（バージョン0.17.0、2026年12月12日公開）は、Apple silicon上で意思決定モデルをローカル実行し、自分のMac上のDecisions APIで型付きの質問に確率付きで答える、無料のMITライセンスのmacOSメニューバーアプリです。** **macOS 14が必要で、既定のモデルには16 GBのMacが必要です。ベンチマークの数値はモデル開発元の評価に由来し、PromptQuorumのものではありません。**',
    quickAnswerTop: {
      ja: {
        question: 'Verdictをインストールする前に何を知っておくべきですか？',
        answer: 'Verdictはチャットアプリではありません。READMEによると、文章、PDF、画像に関する質問に対し、考えられる各答えの確率を返します。Apple siliconでmacOS 14以降のみで動作し、既定のモデルは稼働中に約11 GBのメモリを使い、サイトのベンチマーク表はPerplexityによるモデルの評価であって、Verdictのテストではありません。',
        bullets: [
          'macOS 14以降のApple silicon Macで動作します。WindowsとLinux版はありません。',
          '無料でMITライセンスのオープンソースです。モデルの重みは各開発元がApache-2.0でライセンスしています。',
          '既定のモデルDecider Flash v1.3は約6 GBのディスクと16 GBのMacが必要で、大きいモデルは32 GB以上が必要です。',
          'ネットワーク共有は既定でオフです。オンにすると、既定ではサインインなしの暗号化なしHTTPになります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'Verdictをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Verdictとは？',
        anchor: 'what-is-verdict',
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
            text: 'Verdictは、Apple siliconのMac上で意思決定モデルを動かし、確率付きの型付きの答えを返すローカルのDecisions APIとツール呼び出しを提供する、無料のmacOSメニューバーアプリです。',
          },
          {
            type: 'plain-terms',
            text: '文章といくつかの限定された質問を送ると、Verdictは各質問について考えられる各答えの確率を返すので、ホスト型サービスを呼ばなくても、自分のコードやコーディングエージェントが次の動作を決められます。',
          },
        ],
        items: [
          'メンテナンス：v0.17.0は2026年12月12日に公開されました。更新停止の警告は該当しません。',
          'ライセンス：アプリはMIT。DeciderとClef 2の重みはPerplexity AIとCloudflareがApache-2.0でライセンスしています。',
          '対応環境：macOS 14以降のApple silicon Macのみ。',
          'インストール：アプリ用のディスクイメージと、アプリ内でのHugging Faceからのモデルのダウンロード。エージェントは別のnpmパッケージで接続します。',
          '開発元：PyModel LLC。サイトによればPerplexity AIともTypeSafe AIとも提携していません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは公式サイト、README、リファレンス、ライセンス、リリースv0.17.0を2026年12月25日に確認した内容に基づきます。実機での検証は行っておらず、お使いのMacでの速度や回答品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Verdictをインストールする前に',
        content: '**Verdictは意思決定モデルのサーバーでありチャットアプリではなく、ベンチマーク表はモデル開発元のスコアです。頼る前に必要メモリとネットワークの既定値を確認してください。**',
        items: [
          '簡単なインストールでは分からない点：[README](https://github.com/PyModel/verdict/blob/main/README.md)によると、Verdictは質問に対して自由な文章ではなく考えられる各答えの確率を返します。また[サイト](https://verdict.pymodel.com/)によればモデルのQ8_0ビルドを実行するため、お使いのMacでの結果は公表スコアと少し異なる場合があります。',
          '既知の制限：[リファレンス](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)によると、`locate`質問は未対応でHTTP 400を返し、Clef 2の所要時間は128 GBのM5 Maxで測定されたものです。開発元はClef 2についてM1からM4のハードウェアは未検証としています。',
          '共有：ネットワークアクセスは既定でオフです。[リファレンス](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)によると、オンにしても既定ではサインインなしで、リクエストは暗号化なしのHTTPで流れるため、開発元は信頼できるネットワークかVPNの利用を勧めています。',
          '代替：[LM Studio](/ja/power-local-llm/lm-studio-review)、[Ollama](/ja/power-local-llm/ollama-review)、[MLX Serve](/ja/power-local-llm/mlx-serve-review)、[MLXCEL](/ja/power-local-llm/mlxcel-review)。',
          'このページが加えるもの：ツールが何であり何でないか、メモリとプラットフォームの制限、ベンチマーク数値の出所を一か所に、そして未確認事項の一覧を示します。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはVerdictをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'Verdictとは？',
        content: [
          '**Verdictは、文章、PDF、画像に関する質問に自分のMac上でローカルに答え、考えられる各答えの確率を返すmacOSメニューバーアプリです。** [README](https://github.com/PyModel/verdict/blob/main/README.md)によると、文章を`state`に入れ、各チェックを`questions`に名前付きで書き、両方を`/v1/decisions`に送ります。例では、レビューが不具合を報告しているか、その深刻度はどのくらいかを尋ねます。',
          '[サイト](https://verdict.pymodel.com/)によると、既定ではDecider Flash v1.3モデルを実行し、ホスト型サービスJevと同じDecisions APIに応答するため、既存のJevクライアントはベースURLを1つ変えるだけで切り替えられます。サイトはPerplexity AIともTypeSafe AIとも提携していないとしています。別のnpmパッケージ[verdict-mcp](https://github.com/PyModel/verdict-mcp)は、テキストのプロンプトインジェクション検査やパッチの確認など12個のツールを公開し、コーディングエージェントが呼び出します。[ライセンスファイル](https://github.com/PyModel/verdict/blob/main/LICENSE)にはPyModel LLCの名があります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Verdictはアプリケーションフォルダにドラッグするディスクイメージからインストールします。モデルはアプリ内でHugging Faceからダウンロードし、エージェントは別のnpmパッケージで接続します。**',
        ],
        columns: [
          '選択肢',
          '入手方法',
        ],
        rows: [
          {
            '選択肢': 'アプリ',
            '入手方法': '[GitHubリリースのディスクイメージ](https://github.com/PyModel/verdict/releases/tag/v0.17.0)。サイトとドキュメントによれば署名と公証済み',
          },
          {
            '選択肢': 'モデル',
            '入手方法': 'アプリ内（Download and Start）でHugging Faceからダウンロード、SHA-256を確認',
          },
          {
            '選択肢': 'エージェント用ツール',
            '入手方法': 'npmの[verdict-mcp](https://github.com/PyModel/verdict-mcp)。Node.js 22以降が必要',
          },
          {
            '選択肢': '価格',
            '入手方法': '無料。MITライセンス',
          },
          {
            '選択肢': 'Webサイト',
            '入手方法': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            '選択肢': 'ソースコード',
            '入手方法': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict)、MIT',
          },
        ],
        note: 'リリースv0.17.0には約9 MBのディスクイメージとSHA-256ファイルが載っています。モデルは別ダウンロードで、既定のモデルは約6 GBです。ドキュメントによると、インストール済みのコピーは開発元の更新フィードを毎日確認します。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**VerdictにはmacOS 14以降のApple silicon Macが必要で、既定のモデルには16 GBのメモリが推奨されています。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記載': 'Apple silicon（M1以降）、macOS 14以降',
          },
          {
            '項目': 'Decider Flash v1.3',
            '情報源の記載': '約6 GBのディスク、16 GBのメモリ推奨',
          },
          {
            '項目': 'Decider 27B v1.3',
            '情報源の記載': '約17.7 GBのディスク（Q4_K_M）、32 GB以上推奨',
          },
          {
            '項目': 'Clef 2（Q4_K_M）',
            '情報源の記載': '約34 GBのディスク、48 GBのメモリ推奨',
          },
          {
            '項目': 'エージェント用ツール',
            '情報源の記載': 'verdict-mcpにはNode.js 22以降',
          },
          {
            '項目': 'WindowsとLinux',
            '情報源の記載': '非対応',
          },
        ],
        note: 'これらは開発元の推奨値です。ドキュメントによると、既定のモデルの稼働中のメモリ使用量は約11 GBです。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**サイトによると、Verdictは既定で127.0.0.1で待ち受け、差分、ログ、プロンプトは自分のマシンに留まります。** モデルファイルはHugging Faceから取得され、[リファレンス](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)によると、任意のHugging Faceトークンはログインキーチェーンに保存され、huggingface.coにのみ送られます。インストール済みのコピーは、開発元の更新フィードも毎日確認します。',
          'ネットワーク共有は任意です。Allow Network Accessをオンにするとサーバーはすべてのインターフェースにバインドされ、サインインなし（既定）、APIキー、パスワードから選べます。[リファレンス](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)によるとリクエストは暗号化なしのHTTPで流れるため、信頼できるネットワークかVPNで使ってください。サイトの注記によれば、Umamiによるセッション記録の解析を使っているのはアプリではなくWebサイト自体です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはVerdictのネットワーク通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**コーディングエージェントを使うMacユーザー。** 取得したテキストの検査や、完了報告とテストログの照合のようなガードレール確認を、1回ごとの課金なしで行いたい人。',
          '**Decisions API上でアプリを作る開発者。** 各答えの確率がほしく、Mac miniにローカルサーバーを置きたい人。',
          '**16 GB以上のApple silicon Macを持つ人。** エージェントの設定にnpmパッケージを足すことに抵抗がない人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**ベンチマークスコア。** サイトの表はPerplexityによるモデルの評価で、サイトからリンクされています。PromptQuorumは再現しておらず、サイトによればお使いのMacでの結果は少し異なる場合があります。',
          '**速度。** ドキュメントの所要時間は128 GBのM5 Maxで測ったものです。開発元はClef 2についてM1からM4のハードウェアは未検証としています。',
          '**プライバシーの主張。** プロンプトが自分のマシンに留まるというのは開発元の説明であり、ネットワーク通信は調べていません。',
          '**署名と公証。** サイトとドキュメントはリリースが署名・公証済みとしていますが、PromptQuorumはアプリを実行していません。',
          '**エージェントとの相性。** 12個のツールが特定のコーディングエージェントでどの程度うまく動くかは検証していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          'プラットフォーム',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
            'プラットフォーム': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / プロプライエタリ',
            '主な違い': 'デスクトップチャットアプリとローカルサーバー',
          },
          {
            'アプリ': '[Ollama](/ja/power-local-llm/ollama-review)',
            'プラットフォーム': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'モデルライブラリ付きのコマンドラインランタイム',
          },
          {
            'アプリ': '[MLX Serve](/ja/power-local-llm/mlx-serve-review)',
            'プラットフォーム': 'Mac',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'メニューバーアプリ付きのApple silicon向け推論サーバー',
          },
          {
            'アプリ': '[MLXCEL](/ja/power-local-llm/mlxcel-review)',
            'プラットフォーム': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / Apache-2.0',
            '主な違い': 'Apple siliconを最優先とする推論エンジン',
          },
        ],
        note: '選ぶ前に、各プロジェクトのページで最新のライセンスとプラットフォームを確認してください。これらのアプリをVerdictと比較検証してはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'VerdictはWindowsやLinuxで動きますか？',
            a: 'いいえ。サイトとREADMEによると、macOS 14以降のApple silicon Macが必要です。',
          },
          {
            q: '16 GBのMacでVerdictを動かせますか？',
            a: 'サイトによると、既定のDecider Flash v1.3であれば動かせ、稼働中に約11 GBのメモリを使います。より大きいDecider 27Bは32 GB以上のMacが推奨されています。',
          },
          {
            q: 'コーディングエージェントはどうやってVerdictに接続しますか？',
            a: '別パッケージの[verdict-mcp](https://github.com/PyModel/verdict-mcp)を使います。Node.js 22以降が必要で、アプリのConnect an Agentページに各エージェント用のコマンドが表示されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Verdictは頻繁にリリースされている無料のプロジェクトで、ローカルの意思決定モデル、Decisions API、12個のエージェント用ツールを1つのMacメニューバーアプリにまとめ、必要メモリとネットワーク共有の設定を文書化しています。一方で、Apple silicon Macでしか動かず、チャットアプリではなく、既定のモデルには16 GBのMacが必要で、ベンチマーク表はモデル開発元の評価でありVerdictのテストではなく、速度や精度の主張はここでは検証していません。コーディングエージェントを使い、ローカルでガードレール確認をしたいMacユーザーに向いています。WindowsやLinuxを使う人や汎用のチャットモデルを求める人は、先に代替を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Verdictのサイト](https://verdict.pymodel.com/)：機能、動作要件、FAQ、ベンチマーク表。2026年12月25日に確認。',
          '[GitHubのVerdict](https://github.com/PyModel/verdict)と[README](https://github.com/PyModel/verdict/blob/main/README.md)：インストール手順、APIの例、ライセンス。',
          '[リファレンスドキュメント](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)：動作要件、ネットワークアクセス、性能、制限。',
          '[ライセンスファイル](https://github.com/PyModel/verdict/blob/main/LICENSE)：MITライセンスと著作権者。',
          '[リリースv0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0)：公開日とファイル。[verdict-mcp](https://github.com/PyModel/verdict-mcp)：エージェント用ツール。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — デスクトップチャットアプリとローカルサーバー。',
          '[Ollamaレビュー](/ja/power-local-llm/ollama-review) — モデルライブラリ付きのコマンドラインランタイム。',
          '[MLX Serveレビュー](/ja/power-local-llm/mlx-serve-review) — メニューバーアプリ付きのApple silicon向け推論サーバー。',
          '[MLXCELレビュー](/ja/power-local-llm/mlxcel-review) — Apple siliconを最優先とする推論エンジン。',
          '[ローカルLLMの実行と提供の比較](/ja/power-local-llm/local-llm-run-serve-compared) — ランタイムとサーバーのカテゴリ比較。',
          '[ローカルAIソフトウェアのディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Análise do Verdict: API de decisões só para Mac, com benchmarks do criador do modelo',
    seoTitle: 'Análise do Verdict para Mac: 16 GB e benchmarks do autor',
    intro: 'O Verdict 0.17.0 é um app gratuito da barra de menus do macOS, da PyModel LLC, que executa um modelo de decisão localmente em Apple silicon e oferece uma API de decisões no seu Mac, de modo que agentes de programação e apps recebem respostas tipadas com probabilidades em vez de texto. Esta análise se baseia no [site oficial](https://verdict.pymodel.com/), no [repositório do GitHub](https://github.com/PyModel/verdict) e na versão v0.17.0, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Verdict.',
    metaDescription: 'O Verdict roda um modelo de decisão em Macs com Apple silicon e oferece uma API local; exige macOS 14 e 16 GB, e seus benchmarks vêm do criador do modelo.',
    twitterDescription: 'O Verdict roda um modelo de decisão em Macs com Apple silicon e oferece uma API local; exige macOS 14 e 16 GB, e seus benchmarks vêm do criador do modelo.',
    audience: 'Donos de Mac e criadores de agentes que querem saber o que o Verdict faz, o que exige, como sua API de decisões difere de um servidor de chat e quais afirmações as fontes deixam com o criador do modelo.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Verdict',
    targetKeywords: [
      'análise verdict',
      'verdict mac decisões locais',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'modelo de decisão local apple silicon',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Verdict (versão 0.17.0, lançada em 12 de dezembro de 2026) é um app gratuito da barra de menus do macOS, com licença MIT, que executa um modelo de decisão localmente em Apple silicon e responde a perguntas tipadas com probabilidades por meio de uma API de decisões no seu próprio Mac.** **Exige macOS 14 e, para o modelo padrão, um Mac de 16 GB; os números de benchmark vêm da avaliação do criador do modelo, não da PromptQuorum.**',
    quickAnswerTop: {
      pt: {
        question: 'O que devo saber antes de instalar o Verdict?',
        answer: 'O Verdict não é um app de chat: segundo o README, ele responde a perguntas sobre texto, PDFs e imagens com uma probabilidade para cada resposta possível. Só roda em Apple silicon com macOS 14 ou posterior, o modelo padrão usa cerca de 11 GB de memória em operação, e a tabela de benchmarks do site é a avaliação do modelo feita pela Perplexity, não um teste do Verdict.',
        bullets: [
          'Roda em Macs com Apple silicon e macOS 14 ou posterior; não há versão para Windows nem Linux.',
          'Gratuito e de código aberto sob licença MIT; os pesos do modelo são licenciados por seus autores sob Apache-2.0.',
          'O modelo padrão Decider Flash v1.3 precisa de cerca de 6 GB de disco e de um Mac de 16 GB; modelos maiores exigem 32 GB ou mais.',
          'O compartilhamento em rede vem desativado; ao ativá-lo, o padrão é sem login e sem criptografia (HTTP).',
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
        label: 'Antes de instalar o Verdict',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Verdict?',
        anchor: 'what-is-verdict',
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
        label: 'Conclusão',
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
            text: 'O Verdict é um app gratuito da barra de menus do macOS que executa um modelo de decisão no seu Mac com Apple silicon e oferece uma API de decisões local e chamadas de ferramentas que devolvem respostas tipadas com probabilidades.',
          },
          {
            type: 'plain-terms',
            text: 'Você envia um texto e algumas perguntas delimitadas, e o Verdict devolve, para cada pergunta, uma probabilidade para cada resposta possível, para que seu código ou agente de programação decida o próximo passo sem chamar um serviço hospedado.',
          },
        ],
        items: [
          'Manutenção: a v0.17.0 saiu em 12 de dezembro de 2026, portanto não se aplica o aviso de projeto parado.',
          'Licença: MIT para o app; os pesos do Decider e do Clef 2 são licenciados pela Perplexity AI e pela Cloudflare sob Apache-2.0.',
          'Plataforma: apenas Macs com Apple silicon e macOS 14 ou posterior.',
          'Instalação: uma imagem de disco para o app e depois o download do modelo do Hugging Face dentro do app; os agentes se conectam por um pacote npm separado.',
          'Autor: PyModel LLC; segundo o site, sem vínculo com a Perplexity AI nem com a TypeSafe AI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site oficial, no README, na documentação de referência, na licença e na versão v0.17.0, consultados em 25 de dezembro de 2026. Não houve teste próprio, portanto velocidade e qualidade das respostas no seu Mac não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Verdict',
        content: '**O Verdict é um servidor de modelo de decisão, não um app de chat, e sua tabela de benchmarks mostra as pontuações do criador do modelo; confira a memória necessária e o padrão de rede antes de depender dele.**',
        items: [
          'O que a instalação rápida não mostra: segundo o [README](https://github.com/PyModel/verdict/blob/main/README.md), o Verdict devolve uma probabilidade para cada resposta possível às suas perguntas em vez de texto livre, e segundo o [site](https://verdict.pymodel.com/) ele roda uma versão Q8_0 do modelo, então os resultados no seu Mac podem diferir um pouco das pontuações publicadas.',
          'Limite conhecido: segundo a [referência](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), perguntas `locate` ainda não são aceitas e retornam HTTP 400, e os tempos do Clef 2 foram medidos em um M5 Max com 128 GB; o autor diz não ter testado hardware M1 a M4 com o Clef 2.',
          'Compartilhamento: o acesso em rede vem desativado; segundo a [referência](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), ao ativá-lo o padrão é sem login, as requisições trafegam em HTTP sem criptografia, e o autor aconselha uma rede de confiança ou uma VPN.',
          'Alternativas: [LM Studio](/pt/power-local-llm/lm-studio-review), [Ollama](/pt/power-local-llm/ollama-review), [MLX Serve](/pt/power-local-llm/mlx-serve-review) ou [MLXCEL](/pt/power-local-llm/mlxcel-review).',
          'O que esta página acrescenta: o que a ferramenta é e não é, os limites de memória e plataforma e a origem dos números de benchmark em um só lugar, além de uma lista do que não foi verificado.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Verdict.',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'O que é o Verdict?',
        content: [
          '**O Verdict é um app da barra de menus do macOS que responde a perguntas sobre texto, PDFs e imagens localmente no seu Mac, devolvendo uma probabilidade para cada resposta possível.** Segundo o [README](https://github.com/PyModel/verdict/blob/main/README.md), você coloca o texto em `state`, nomeia cada verificação em `questions` e envia ambos a `/v1/decisions`; o exemplo pergunta se uma avaliação relata um defeito e quão grave ele é.',
          'Segundo o [site](https://verdict.pymodel.com/), ele roda por padrão o modelo Decider Flash v1.3 e responde à mesma API de decisões do serviço hospedado Jev, então clientes Jev existentes podem migrar trocando uma URL base; segundo o site, não há vínculo com a Perplexity AI nem com a TypeSafe AI. Um pacote npm separado, [verdict-mcp](https://github.com/PyModel/verdict-mcp), expõe 12 ferramentas, como verificar texto contra injeção de prompt ou checar um patch, que agentes de programação chamam. O [arquivo de licença](https://github.com/PyModel/verdict/blob/main/LICENSE) cita a PyModel LLC.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Verdict se instala a partir de uma imagem de disco que você arrasta para Aplicativos; o modelo é baixado do Hugging Face dentro do app e os agentes se conectam por um pacote npm separado.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'App',
            'Como obter': '[Imagem de disco nas versões do GitHub](https://github.com/PyModel/verdict/releases/tag/v0.17.0); segundo o site e a documentação, assinada e notarizada',
          },
          {
            'Opção': 'Modelo',
            'Como obter': 'Baixado no app (Download and Start) do Hugging Face, com verificação SHA-256',
          },
          {
            'Opção': 'Ferramentas para agentes',
            'Como obter': '[verdict-mcp](https://github.com/PyModel/verdict-mcp) pelo npm; exige Node.js 22 ou posterior',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito; licença MIT',
          },
          {
            'Opção': 'Site',
            'Como obter': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict), MIT',
          },
        ],
        note: 'A versão v0.17.0 lista uma imagem de disco de cerca de 9 MB com um arquivo SHA-256; o modelo é um download separado de cerca de 6 GB no caso do padrão. Segundo a documentação, as cópias instaladas verificam atualizações diariamente no feed de atualizações do autor.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Verdict exige um Mac com Apple silicon e macOS 14 ou posterior; para o modelo padrão recomendam-se 16 GB de memória.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que dizem as fontes': 'Apple silicon (M1 ou posterior), macOS 14 ou posterior',
          },
          {
            Item: 'Decider Flash v1.3',
            'O que dizem as fontes': 'Cerca de 6 GB de disco; 16 GB de memória recomendados',
          },
          {
            Item: 'Decider 27B v1.3',
            'O que dizem as fontes': 'Cerca de 17,7 GB de disco (Q4_K_M); 32 GB ou mais recomendados',
          },
          {
            Item: 'Clef 2 (Q4_K_M)',
            'O que dizem as fontes': 'Cerca de 34 GB de disco; 48 GB de memória recomendados',
          },
          {
            Item: 'Ferramentas para agentes',
            'O que dizem as fontes': 'Node.js 22 ou posterior para o verdict-mcp',
          },
          {
            Item: 'Windows e Linux',
            'O que dizem as fontes': 'Não suportados',
          },
        ],
        note: 'São recomendações do autor; segundo a documentação, o uso de memória em operação do modelo padrão é de cerca de 11 GB.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o site, o Verdict escuta por padrão em 127.0.0.1 e seus diffs, logs e prompts ficam na sua máquina.** Os arquivos do modelo vêm do Hugging Face e, segundo a [referência](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), um token opcional do Hugging Face fica no chaveiro de login e é enviado apenas a huggingface.co. As cópias instaladas também consultam diariamente o feed de atualizações do autor.',
          'O compartilhamento em rede é opcional: com Allow Network Access o servidor se liga a todas as interfaces, e as opções são sem login (padrão), uma chave de API ou uma senha. Segundo a [referência](https://github.com/PyModel/verdict/blob/main/REFERENCE.md), as requisições trafegam em HTTP sem criptografia, então use em uma rede de confiança ou por uma VPN. O próprio site, não o app, usa a análise Umami com gravações de sessão, segundo uma nota do site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são afirmações do autor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do Verdict.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de Mac que usam agentes de programação** e querem verificações de proteção, como filtrar texto obtido ou conferir uma declaração de conclusão com um log de testes, sem pagar por chamada.',
          '**Desenvolvedores que criam apps sobre uma API de decisões**, que querem probabilidades para cada resposta e um servidor local em um Mac mini.',
          '**Pessoas com um Mac Apple silicon de 16 GB ou mais** que aceitam adicionar um pacote npm à configuração de seus agentes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Pontuações de benchmark.** A tabela do site é a avaliação do modelo feita pela Perplexity, com link no site; a PromptQuorum não a reproduziu e, segundo o site, os resultados no seu Mac podem diferir um pouco.',
          '**Velocidade.** Os tempos na documentação vêm de um M5 Max com 128 GB; o autor diz não ter testado hardware M1 a M4 com o Clef 2.',
          '**Afirmações de privacidade.** Que os prompts ficam na sua máquina é uma afirmação do autor; o tráfego de rede não foi inspecionado.',
          '**Assinatura e notarização.** Segundo o site e a documentação, as versões são assinadas e notarizadas; a PromptQuorum não executou o app.',
          '**Adequação a agentes.** Não se testou como as 12 ferramentas funcionam com um agente de programação específico.',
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
            App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / Proprietária',
            'Diferença principal': 'App de chat de desktop e servidor local',
          },
          {
            App: '[Ollama](/pt/power-local-llm/ollama-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / MIT',
            'Diferença principal': 'Runtime de linha de comando com biblioteca de modelos',
          },
          {
            App: '[MLX Serve](/pt/power-local-llm/mlx-serve-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Gratuito / MIT',
            'Diferença principal': 'Servidor de inferência para Apple silicon com app de barra de menus',
          },
          {
            App: '[MLXCEL](/pt/power-local-llm/mlxcel-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / Apache-2.0',
            'Diferença principal': 'Motor de inferência, Apple silicon primeiro',
          },
        ],
        note: 'Compare a licença e as plataformas atuais na página de cada projeto antes de escolher; nenhum desses apps foi testado frente ao Verdict.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Verdict roda no Windows ou no Linux?',
            a: 'Não, segundo o site e o README ele exige um Mac com Apple silicon e macOS 14 ou posterior.',
          },
          {
            q: 'Posso rodar o Verdict em um Mac de 16 GB?',
            a: 'Segundo o site, sim, com o modelo padrão Decider Flash v1.3, que usa cerca de 11 GB de memória em operação; o Decider 27B, maior, é recomendado para Macs de 32 GB ou mais.',
          },
          {
            q: 'Como os agentes de programação se conectam ao Verdict?',
            a: 'Pelo pacote separado [verdict-mcp](https://github.com/PyModel/verdict-mcp), que exige Node.js 22 ou posterior; a página Connect an Agent do app mostra o comando de cada agente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Conclusão',
        content: 'O Verdict é um projeto gratuito e com lançamentos frequentes que reúne um modelo de decisão local, uma API de decisões e 12 ferramentas para agentes em um app de barra de menus do Mac, com a memória necessária e as configurações de rede documentadas. Em contrapartida, só roda em Macs com Apple silicon, não é um app de chat, o modelo padrão pede um Mac de 16 GB, a tabela de benchmarks é a avaliação do criador do modelo e não um teste do Verdict, e nenhuma afirmação de velocidade ou precisão foi testada aqui. Serve para donos de Mac que usam agentes de programação e querem verificações locais; quem usa Windows ou Linux, ou busca um modelo de chat geral, deve olhar antes as alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Verdict](https://verdict.pymodel.com/) — funções, requisitos, perguntas frequentes e tabela de benchmarks, consultado em 25 de dezembro de 2026.',
          '[Verdict no GitHub](https://github.com/PyModel/verdict) e seu [README](https://github.com/PyModel/verdict/blob/main/README.md) — passos de instalação, exemplo de API e licença.',
          '[Documentação de referência](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) — requisitos, acesso em rede, desempenho e limites.',
          '[Arquivo de licença](https://github.com/PyModel/verdict/blob/main/LICENSE) — licença MIT e titular dos direitos autorais.',
          '[Versão v0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0) — data de lançamento e arquivos; [verdict-mcp](https://github.com/PyModel/verdict-mcp) — as ferramentas para agentes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de chat de desktop e servidor local.',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime de linha de comando com biblioteca de modelos.',
          '[Análise do MLX Serve](/pt/power-local-llm/mlx-serve-review) — um servidor de inferência para Apple silicon com app de barra de menus.',
          '[Análise do MLXCEL](/pt/power-local-llm/mlxcel-review) — um motor de inferência que mira primeiro Apple silicon.',
          '[Rodar e servir LLMs locais: comparativo](/pt/power-local-llm/local-llm-run-serve-compared) — o comparativo da categoria de runtimes e servidores.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة Verdict: واجهة قرارات لـ Mac فقط ومقاييس أداء من صانع النموذج',
    seoTitle: 'مراجعة Verdict لـ Mac: 16 غيغابايت ومقاييس الصانع',
    intro: 'Verdict 0.17.0 تطبيق مجاني في شريط قوائم macOS من PyModel LLC يشغّل نموذج قرارات محليًا على Apple silicon ويوفّر واجهة Decisions API على جهاز Mac لديك، فتحصل وكلاء البرمجة والتطبيقات على إجابات مصنّفة بالأنواع مع احتمالات بدل النص. تستند هذه المراجعة إلى [الموقع الرسمي](https://verdict.pymodel.com/) و[مستودع GitHub](https://github.com/PyModel/verdict) والإصدار v0.17.0 كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Verdict ولم تختبرها.',
    metaDescription: 'يشغّل Verdict نموذج قرارات على أجهزة Mac بمعالج Apple silicon ويوفّر واجهة محلية؛ يتطلب macOS 14 وذاكرة 16 غيغابايت، ومقاييس أدائه من صانع النموذج.',
    twitterDescription: 'يشغّل Verdict نموذج قرارات على أجهزة Mac بمعالج Apple silicon ويوفّر واجهة محلية؛ يتطلب macOS 14 وذاكرة 16 غيغابايت، ومقاييس أدائه من صانع النموذج.',
    audience: 'أصحاب أجهزة Mac ومطوّرو الوكلاء الذين يريدون معرفة ما يفعله Verdict وما يحتاجه وكيف تختلف واجهته عن خادم الدردشة وأي ادعاءات تتركها المصادر لصانع النموذج.',
    readTime: 'قراءة في 6 دقائق',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Verdict',
    targetKeywords: [
      'مراجعة verdict',
      'verdict mac قرارات محلية',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'نموذج قرارات محلي apple silicon',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict (الإصدار 0.17.0، صدر في 12 ديسمبر 2026) تطبيق مجاني بترخيص MIT في شريط قوائم macOS يشغّل نموذج قرارات محليًا على Apple silicon ويجيب عن أسئلة مصنّفة بالأنواع مع احتمالات عبر واجهة Decisions API على جهاز Mac الخاص بك.** **يتطلب macOS 14 وجهاز Mac بذاكرة 16 غيغابايت للنموذج الافتراضي؛ وأرقام المقاييس من تقييم صانع النموذج لا من PromptQuorum.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا يجب أن أعرف قبل تثبيت Verdict؟',
        answer: 'Verdict ليس تطبيق دردشة: بحسب README يجيب عن أسئلة تخص النصوص وملفات PDF والصور باحتمال لكل إجابة ممكنة. يعمل على Apple silicon مع macOS 14 أو أحدث فقط، ويحتاج النموذج الافتراضي إلى نحو 11 غيغابايت من الذاكرة أثناء التشغيل، وجدول المقاييس في الموقع هو تقييم Perplexity للنموذج لا اختبارًا لـ Verdict.',
        bullets: [
          'يعمل على أجهزة Mac بمعالج Apple silicon وmacOS 14 أو أحدث؛ ولا توجد نسخة Windows أو Linux.',
          'مجاني ومفتوح المصدر بترخيص MIT؛ وأوزان النماذج مرخّصة من صانعيها بترخيص Apache-2.0.',
          'النموذج الافتراضي Decider Flash v1.3 يحتاج إلى نحو 6 غيغابايت من القرص وجهاز Mac بذاكرة 16 غيغابايت؛ والنماذج الأكبر تحتاج 32 غيغابايت أو أكثر.',
          'مشاركة الشبكة معطّلة افتراضيًا؛ وعند تفعيلها يكون الافتراضي بلا تسجيل دخول عبر HTTP غير مشفّر.',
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
        label: 'قبل تثبيت Verdict',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Verdict؟',
        anchor: 'what-is-verdict',
      },
      {
        label: 'كيف تحصل عليه',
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
            text: 'Verdict تطبيق مجاني في شريط قوائم macOS يشغّل نموذج قرارات على جهاز Mac بمعالج Apple silicon ويوفّر واجهة Decisions API محلية واستدعاءات أدوات تعيد إجابات مصنّفة بالأنواع مع احتمالات.',
          },
          {
            type: 'plain-terms',
            text: 'ترسل نصًا وبضعة أسئلة محدودة، فيعيد Verdict لكل سؤال احتمالًا لكل إجابة ممكنة، ليقرر كودك أو وكيل البرمجة الخطوة التالية دون استدعاء خدمة مستضافة.',
          },
        ],
        items: [
          'الصيانة: صدر v0.17.0 في 12 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'الترخيص: MIT للتطبيق؛ وأوزان Decider وClef 2 مرخّصة من Perplexity AI وCloudflare بترخيص Apache-2.0.',
          'المنصة: أجهزة Mac بمعالج Apple silicon وmacOS 14 أو أحدث فقط.',
          'التثبيت: صورة قرص للتطبيق ثم تنزيل النموذج من Hugging Face داخل التطبيق؛ وتتصل الوكلاء عبر حزمة npm منفصلة.',
          'الصانع: PyModel LLC؛ ويقول الموقع إنه غير تابع لـ Perplexity AI ولا TypeSafe AI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى الموقع الرسمي وREADME ووثائق المرجع والترخيص والإصدار v0.17.0 كما قُرئت في 25 ديسمبر 2026. لم تُجرَ تجربة عملية، لذا لا تُقيَّم السرعة ولا جودة الإجابات على جهازك.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Verdict',
        content: '**Verdict خادم لنموذج قرارات وليس تطبيق دردشة، وجدول مقاييسه يعرض درجات صانع النموذج؛ تحقق من متطلبات الذاكرة والإعداد الافتراضي للشبكة قبل الاعتماد عليه.**',
        items: [
          'ما لا يظهره التثبيت السريع: بحسب [README](https://github.com/PyModel/verdict/blob/main/README.md)، يعيد Verdict احتمالًا لكل إجابة ممكنة عن أسئلتك بدل نص حر، وبحسب [الموقع](https://verdict.pymodel.com/) يشغّل نسخة Q8_0 من النموذج، فقد تختلف النتائج على جهازك قليلًا عن الدرجات المنشورة.',
          'حد معروف: بحسب [المرجع](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)، أسئلة `locate` غير مدعومة بعد وتعيد HTTP 400، وقيست أزمنة Clef 2 على M5 Max بذاكرة 128 غيغابايت؛ ويقول الصانع إنه لم يختبر عتاد M1 إلى M4 مع Clef 2.',
          'المشاركة: الوصول عبر الشبكة معطّل افتراضيًا؛ وبحسب [المرجع](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)، عند تفعيله يكون الافتراضي بلا تسجيل دخول وتنتقل الطلبات عبر HTTP غير مشفّر، وينصح الصانع بشبكة موثوقة أو VPN.',
          'البدائل: [LM Studio](/ar/power-local-llm/lm-studio-review) أو [Ollama](/ar/power-local-llm/ollama-review) أو [MLX Serve](/ar/power-local-llm/mlx-serve-review) أو [MLXCEL](/ar/power-local-llm/mlxcel-review).',
          'ما تضيفه هذه الصفحة: ما هي الأداة وما ليست، وحدود الذاكرة والمنصة ومصدر أرقام المقاييس في مكان واحد، مع قائمة بما لم يُتحقق منه.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة Verdict ولم تختبرها.',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'ما هو Verdict؟',
        content: [
          '**Verdict تطبيق في شريط قوائم macOS يجيب محليًا على جهاز Mac لديك عن أسئلة تخص النصوص وملفات PDF والصور، ويعيد احتمالًا لكل إجابة ممكنة.** بحسب [README](https://github.com/PyModel/verdict/blob/main/README.md)، تضع النص في `state` وتسمّي كل فحص في `questions` وترسلهما إلى `/v1/decisions`؛ ويسأل المثال هل تذكر مراجعة عيبًا وما مدى خطورته.',
          'بحسب [الموقع](https://verdict.pymodel.com/)، يشغّل النموذج Decider Flash v1.3 افتراضيًا ويستجيب لواجهة Decisions API نفسها الخاصة بالخدمة المستضافة Jev، فيمكن لعملاء Jev الحاليين التحويل بتغيير عنوان أساسي واحد؛ ويقول الموقع إنه غير تابع لـ Perplexity AI ولا TypeSafe AI. وتوفّر حزمة npm منفصلة، [verdict-mcp](https://github.com/PyModel/verdict-mcp)، 12 أداة مثل فحص النص بحثًا عن حقن الأوامر أو التحقق من رقعة، تستدعيها وكلاء البرمجة. ويسمّي [ملف الترخيص](https://github.com/PyModel/verdict/blob/main/LICENSE) شركة PyModel LLC.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Verdict من صورة قرص تسحبها إلى التطبيقات؛ ويُنزَّل النموذج من Hugging Face داخل التطبيق، وتتصل الوكلاء عبر حزمة npm منفصلة.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'التطبيق',
            'طريقة الحصول عليه': '[صورة القرص في إصدارات GitHub](https://github.com/PyModel/verdict/releases/tag/v0.17.0)؛ وبحسب الموقع والتوثيق هي موقّعة وموثّقة',
          },
          {
            'الخيار': 'النموذج',
            'طريقة الحصول عليه': 'يُنزَّل داخل التطبيق (Download and Start) من Hugging Face مع فحص SHA-256',
          },
          {
            'الخيار': 'أدوات الوكلاء',
            'طريقة الحصول عليه': '[verdict-mcp](https://github.com/PyModel/verdict-mcp) من npm؛ ويتطلب Node.js 22 أو أحدث',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني؛ ترخيص MIT',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict)، MIT',
          },
        ],
        note: 'يسرد الإصدار v0.17.0 صورة قرص بحجم نحو 9 ميغابايت مع ملف SHA-256؛ والنموذج تنزيل منفصل بنحو 6 غيغابايت للنموذج الافتراضي. وبحسب التوثيق، تتحقق النسخ المثبّتة من التحديثات يوميًا عبر موجز التحديثات الخاص بالصانع.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Verdict إلى جهاز Mac بمعالج Apple silicon وmacOS 14 أو أحدث؛ ويُوصى بذاكرة 16 غيغابايت للنموذج الافتراضي.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'Apple silicon (M1 أو أحدث)، وmacOS 14 أو أحدث',
          },
          {
            'البند': 'Decider Flash v1.3',
            'ما تقوله المصادر': 'نحو 6 غيغابايت من القرص؛ ويُوصى بذاكرة 16 غيغابايت',
          },
          {
            'البند': 'Decider 27B v1.3',
            'ما تقوله المصادر': 'نحو 17.7 غيغابايت من القرص (Q4_K_M)؛ ويُوصى بـ 32 غيغابايت أو أكثر',
          },
          {
            'البند': 'Clef 2 (Q4_K_M)',
            'ما تقوله المصادر': 'نحو 34 غيغابايت من القرص؛ ويُوصى بذاكرة 48 غيغابايت',
          },
          {
            'البند': 'أدوات الوكلاء',
            'ما تقوله المصادر': 'Node.js 22 أو أحدث لـ verdict-mcp',
          },
          {
            'البند': 'Windows وLinux',
            'ما تقوله المصادر': 'غير مدعومين',
          },
        ],
        note: 'هذه توصيات الصانع؛ وبحسب التوثيق يبلغ استخدام الذاكرة أثناء تشغيل النموذج الافتراضي نحو 11 غيغابايت.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب الموقع، يستمع Verdict افتراضيًا على 127.0.0.1 وتبقى فروقاتك وسجلاتك وأوامرك على جهازك.** تأتي ملفات النموذج من Hugging Face، وبحسب [المرجع](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) يُحفظ رمز Hugging Face الاختياري في سلسلة مفاتيح تسجيل الدخول ولا يُرسل إلا إلى huggingface.co. وتتحقق النسخ المثبّتة أيضًا يوميًا من موجز تحديثات الصانع.',
          'مشاركة الشبكة اختيارية: مع Allow Network Access يرتبط الخادم بجميع الواجهات، والخيارات هي بلا تسجيل دخول (الافتراضي) أو مفتاح API أو كلمة مرور. وبحسب [المرجع](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) تنتقل الطلبات عبر HTTP غير مشفّر، فاستخدمه في شبكة موثوقة أو عبر VPN. أما الموقع نفسه لا التطبيق فيستخدم تحليلات Umami مع تسجيل الجلسات، بحسب ملاحظة على الموقع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الصانع لا نتائج تدقيق. لم تفحص PromptQuorum حركة شبكة Verdict.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب أجهزة Mac الذين يستخدمون وكلاء البرمجة** ويريدون فحوص حماية، مثل غربلة النص المجلوب أو مطابقة ادعاء الإنجاز مع سجل الاختبارات، دون دفع مقابل كل استدعاء.',
          '**المطورون الذين يبنون تطبيقات على واجهة قرارات** ويريدون احتمالات لكل إجابة وخادمًا محليًا على Mac mini.',
          '**أصحاب أجهزة Apple silicon بذاكرة 16 غيغابايت أو أكثر** ممن لا يمانعون إضافة حزمة npm إلى إعداد وكلائهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**درجات المقاييس.** جدول الموقع هو تقييم Perplexity للنموذج ومرتبط من الموقع؛ ولم تعدّه PromptQuorum، وبحسب الموقع قد تختلف النتائج على جهازك قليلًا.',
          '**السرعة.** الأزمنة في التوثيق من M5 Max بذاكرة 128 غيغابايت؛ ويقول الصانع إنه لم يختبر عتاد M1 إلى M4 مع Clef 2.',
          '**ادعاءات الخصوصية.** بقاء الأوامر على جهازك قول الصانع؛ ولم تُفحص حركة الشبكة.',
          '**التوقيع والتوثيق.** يقول الموقع والتوثيق إن الإصدارات موقّعة وموثّقة؛ ولم تشغّل PromptQuorum التطبيق.',
          '**الملاءمة مع الوكلاء.** لم يُختبر مدى جودة عمل الأدوات الاثنتي عشرة مع وكيل برمجة معيّن.',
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
            'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة سطح مكتب وخادم محلي',
          },
          {
            'التطبيق': '[Ollama](/ar/power-local-llm/ollama-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'بيئة تشغيل بسطر أوامر مع مكتبة نماذج',
          },
          {
            'التطبيق': '[MLX Serve](/ar/power-local-llm/mlx-serve-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'خادم استدلال لـ Apple silicon مع تطبيق شريط قوائم',
          },
          {
            'التطبيق': '[MLXCEL](/ar/power-local-llm/mlxcel-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'محرك استدلال يبدأ بـ Apple silicon',
          },
        ],
        note: 'قارن الترخيص والمنصات الحالية في صفحة كل مشروع قبل الاختيار؛ لم يُختبر أي من هذه التطبيقات مقابل Verdict.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Verdict على Windows أو Linux؟',
            a: 'لا، بحسب الموقع وREADME يتطلب جهاز Mac بمعالج Apple silicon وmacOS 14 أو أحدث.',
          },
          {
            q: 'هل يمكنني تشغيل Verdict على Mac بذاكرة 16 غيغابايت؟',
            a: 'بحسب الموقع، نعم مع النموذج الافتراضي Decider Flash v1.3 الذي يستخدم نحو 11 غيغابايت من الذاكرة أثناء التشغيل؛ ويُوصى بـ Decider 27B الأكبر لأجهزة Mac بذاكرة 32 غيغابايت أو أكثر.',
          },
          {
            q: 'كيف تتصل وكلاء البرمجة بـ Verdict؟',
            a: 'عبر الحزمة المنفصلة [verdict-mcp](https://github.com/PyModel/verdict-mcp) التي تتطلب Node.js 22 أو أحدث؛ وتعرض صفحة Connect an Agent في التطبيق الأمر الخاص بكل وكيل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Verdict مشروع مجاني بإصدارات متتابعة يجمع نموذج قرارات محليًا وواجهة Decisions API و12 أداة للوكلاء في تطبيق واحد في شريط قوائم Mac، مع متطلبات ذاكرة وإعدادات مشاركة شبكة موثّقة. في المقابل لا يعمل إلا على أجهزة Mac بمعالج Apple silicon، وليس تطبيق دردشة، ويطلب النموذج الافتراضي جهاز Mac بذاكرة 16 غيغابايت، وجدول المقاييس هو تقييم صانع النموذج لا اختبارًا لـ Verdict، ولم يُختبر هنا أي ادعاء عن السرعة أو الدقة. يناسب أصحاب Mac الذين يشغّلون وكلاء البرمجة ويريدون فحوصًا محلية؛ ومن يستخدم Windows أو Linux أو يريد نموذج دردشة عامًا فعليه النظر في البدائل أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Verdict](https://verdict.pymodel.com/) — الميزات والمتطلبات والأسئلة الشائعة وجدول المقاييس، قُرئت في 25 ديسمبر 2026.',
          '[Verdict على GitHub](https://github.com/PyModel/verdict) و[README](https://github.com/PyModel/verdict/blob/main/README.md) — خطوات التثبيت ومثال الواجهة والترخيص.',
          '[وثائق المرجع](https://github.com/PyModel/verdict/blob/main/REFERENCE.md) — المتطلبات والوصول عبر الشبكة والأداء والحدود.',
          '[ملف الترخيص](https://github.com/PyModel/verdict/blob/main/LICENSE) — ترخيص MIT وصاحب حقوق النشر.',
          '[الإصدار v0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0) — تاريخ الصدور والملفات؛ و[verdict-mcp](https://github.com/PyModel/verdict-mcp) — أدوات الوكلاء.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق دردشة سطح مكتب وخادم محلي.',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل بسطر أوامر مع مكتبة نماذج.',
          '[مراجعة MLX Serve](/ar/power-local-llm/mlx-serve-review) — خادم استدلال لـ Apple silicon مع تطبيق شريط قوائم.',
          '[مراجعة MLXCEL](/ar/power-local-llm/mlxcel-review) — محرك استدلال يستهدف Apple silicon أولًا.',
          '[مقارنة تشغيل النماذج المحلية وتقديمها](/ar/power-local-llm/local-llm-run-serve-compared) — مقارنة فئة بيئات التشغيل والخوادم.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Verdict 评测：仅限 Mac 的 Decisions API，基准数据来自模型开发方',
    seoTitle: 'Verdict 评测：需要 16 GB，基准来自模型方',
    intro: 'Verdict 0.17.0 是 PyModel LLC 开发的免费 macOS 菜单栏应用，在 Apple silicon 上本地运行决策模型，并在你的 Mac 上提供 Decisions API，让编程智能体和应用得到带概率的结构化答案，而不是文本。本评测依据[官方网站](https://verdict.pymodel.com/)、[GitHub 仓库](https://github.com/PyModel/verdict)和 v0.17.0 版本，阅读日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或实测 Verdict。',
    metaDescription: 'Verdict 在 Apple silicon Mac 上运行决策模型并提供本地 API；需要 macOS 14 和 16 GB 内存，基准数据来自模型开发方。安装前先看这几点。',
    twitterDescription: 'Verdict 在 Apple silicon Mac 上运行决策模型并提供本地 API；需要 macOS 14 和 16 GB 内存，基准数据来自模型开发方。安装前先看这几点。',
    audience: '想了解 Verdict 做什么、需要什么、Decisions API 与聊天服务器有何不同，以及哪些说法按来源属于模型开发方的 Mac 用户和智能体开发者。',
    readTime: '阅读约 6 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verdict 评测',
    targetKeywords: [
      'verdict 评测',
      'verdict mac 本地决策',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'apple silicon 本地决策模型',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict（版本 0.17.0，2026 年 12 月 12 日发布）是一款免费、采用 MIT 许可证的 macOS 菜单栏应用，在 Apple silicon 上本地运行决策模型，并通过你自己 Mac 上的 Decisions API 以概率回答有类型的问题。** **它需要 macOS 14，默认模型需要 16 GB 的 Mac；基准数据来自模型开发方的评估，而不是 PromptQuorum。**',
    quickAnswerTop: {
      zh: {
        question: '安装 Verdict 之前我应该知道什么？',
        answer: 'Verdict 不是聊天应用：据 README，它针对文本、PDF 和图片的问题，为每个可能的答案返回一个概率。它只能在 macOS 14 或更新版本的 Apple silicon 上运行，默认模型运行时约占用 11 GB 内存，网站上的基准表是 Perplexity 对该模型的评估，不是对 Verdict 的测试。',
        bullets: [
          '可在 macOS 14 或更新版本的 Apple silicon Mac 上运行；没有 Windows 或 Linux 版。',
          '免费开源，采用 MIT 许可证；模型权重由各自的开发方以 Apache-2.0 授权。',
          '默认模型 Decider Flash v1.3 需要约 6 GB 磁盘和 16 GB 的 Mac；更大的模型需要 32 GB 或更多。',
          '网络共享默认关闭；开启后默认无需登录，并通过未加密的 HTTP 传输。',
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
        label: '安装 Verdict 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Verdict 是什么？',
        anchor: 'what-is-verdict',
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
        label: '适合谁',
        anchor: 'who-should-use',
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
            text: 'Verdict 是一款免费的 macOS 菜单栏应用，在你的 Apple silicon Mac 上运行决策模型，并提供本地 Decisions API 和工具调用，返回带概率的结构化答案。',
          },
          {
            type: 'plain-terms',
            text: '你发送一段文本和几个有限定范围的问题，Verdict 就为每个问题的每个可能答案返回一个概率，让你的代码或编程智能体无需调用托管服务就能决定下一步。',
          },
        ],
        items: [
          '维护：v0.17.0 于 2026 年 12 月 12 日发布，因此不适用停更警告。',
          '许可证：应用为 MIT；Decider 和 Clef 2 的权重由 Perplexity AI 和 Cloudflare 以 Apache-2.0 授权。',
          '平台：仅限 macOS 14 或更新版本的 Apple silicon Mac。',
          '安装：应用的磁盘映像，然后在应用内从 Hugging Face 下载模型；智能体通过单独的 npm 包连接。',
          '开发方：PyModel LLC；据网站称，与 Perplexity AI 和 TypeSafe AI 没有关联。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据官方网站、README、参考文档、许可证和 v0.17.0 版本，阅读日期为 2026 年 12 月 25 日。我们没有亲自测试，因此不评估在你的 Mac 上的速度和回答质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Verdict 之前',
        content: '**Verdict 是决策模型服务器，不是聊天应用，其基准表显示的是模型开发方的分数；依赖它之前，先确认内存需求和网络共享的默认值。**',
        items: [
          '快速安装看不到的内容：据 [README](https://github.com/PyModel/verdict/blob/main/README.md)，Verdict 对你的问题返回每个可能答案的概率，而不是自由文本；据[网站](https://verdict.pymodel.com/)，它运行的是模型的 Q8_0 构建，所以在你的 Mac 上的结果可能与公布的分数略有差异。',
          '已知限制：据[参考文档](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)，`locate` 类问题暂不支持并返回 HTTP 400，Clef 2 的耗时是在 128 GB 的 M5 Max 上测得的；开发方称没有在 M1 到 M4 硬件上测试过 Clef 2。',
          '共享：网络访问默认关闭；据[参考文档](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)，开启后默认无需登录，请求通过未加密的 HTTP 传输，开发方建议使用可信网络或 VPN。',
          '替代方案：[LM Studio](/zh/power-local-llm/lm-studio-review)、[Ollama](/zh/power-local-llm/ollama-review)、[MLX Serve](/zh/power-local-llm/mlx-serve-review)或[MLXCEL](/zh/power-local-llm/mlxcel-review)。',
          '本页补充的内容：把这个工具是什么、不是什么，内存和平台限制，以及基准数据的出处集中在一处，并把未核实的事项列成清单。',
        ],
        note: '阅读日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或实测 Verdict。',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'Verdict 是什么？',
        content: [
          '**Verdict 是一款 macOS 菜单栏应用，在你的 Mac 上本地回答关于文本、PDF 和图片的问题，并为每个可能的答案返回一个概率。** 据 [README](https://github.com/PyModel/verdict/blob/main/README.md)，你把文本放进 `state`，在 `questions` 中为每项检查命名，再把两者发送到 `/v1/decisions`；示例询问一条评价是否报告了缺陷以及严重程度。',
          '据[网站](https://verdict.pymodel.com/)，它默认运行 Decider Flash v1.3 模型，并响应与托管服务 Jev 相同的 Decisions API，所以现有的 Jev 客户端只需更换一个基础 URL 即可切换；网站称它与 Perplexity AI 和 TypeSafe AI 没有关联。单独的 npm 包 [verdict-mcp](https://github.com/PyModel/verdict-mcp) 提供 12 个工具，例如检查文本中的提示注入或检查补丁，供编程智能体调用。[许可证文件](https://github.com/PyModel/verdict/blob/main/LICENSE)署名 PyModel LLC。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Verdict 通过拖入“应用程序”的磁盘映像安装；模型在应用内从 Hugging Face 下载，智能体通过单独的 npm 包连接。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': '应用',
            '获取方式': '[GitHub 发布页的磁盘映像](https://github.com/PyModel/verdict/releases/tag/v0.17.0)；据网站和文档，已签名并经过公证',
          },
          {
            '选项': '模型',
            '获取方式': '在应用内（Download and Start）从 Hugging Face 下载，并校验 SHA-256',
          },
          {
            '选项': '智能体工具',
            '获取方式': 'npm 上的 [verdict-mcp](https://github.com/PyModel/verdict-mcp)；需要 Node.js 22 或更新版本',
          },
          {
            '选项': '价格',
            '获取方式': '免费；MIT 许可证',
          },
          {
            '选项': '网站',
            '获取方式': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict)，MIT',
          },
        ],
        note: 'v0.17.0 版本列出约 9 MB 的磁盘映像和一个 SHA-256 文件；模型需单独下载，默认模型约 6 GB。据文档，已安装的副本每天通过开发方的更新源检查更新。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**Verdict 需要 macOS 14 或更新版本的 Apple silicon Mac；默认模型推荐 16 GB 内存。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源的说法': 'Apple silicon（M1 或更新），macOS 14 或更新',
          },
          {
            '项目': 'Decider Flash v1.3',
            '来源的说法': '约 6 GB 磁盘；推荐 16 GB 内存',
          },
          {
            '项目': 'Decider 27B v1.3',
            '来源的说法': '约 17.7 GB 磁盘（Q4_K_M）；推荐 32 GB 或更多',
          },
          {
            '项目': 'Clef 2（Q4_K_M）',
            '来源的说法': '约 34 GB 磁盘；推荐 48 GB 内存',
          },
          {
            '项目': '智能体工具',
            '来源的说法': 'verdict-mcp 需要 Node.js 22 或更新',
          },
          {
            '项目': 'Windows 和 Linux',
            '来源的说法': '不支持',
          },
        ],
        note: '这些是开发方的推荐值；据文档，默认模型运行时的内存占用约为 11 GB。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据网站称，Verdict 默认监听 127.0.0.1，你的 diff、日志和提示词留在你的机器上。** 模型文件来自 Hugging Face，据[参考文档](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)，可选的 Hugging Face 令牌保存在登录钥匙串中，只发送给 huggingface.co。已安装的副本还会每天检查开发方的更新源。',
          '网络共享是可选的：开启 Allow Network Access 后，服务器绑定到所有接口，可选择无需登录（默认）、API 密钥或密码。据[参考文档](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)，请求通过未加密的 HTTP 传输，因此请在可信网络中或通过 VPN 使用。据网站上的说明，使用 Umami 分析并记录会话回放的是网站本身，而不是应用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的说法，不是审计结果。PromptQuorum 没有检查 Verdict 的网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**使用编程智能体的 Mac 用户**，想要护栏式检查，例如过滤抓取的文本，或用测试日志核对“已完成”的声明，并且不想按次付费。',
          '**基于 Decisions API 构建应用的开发者**，想要每个答案的概率，并在 Mac mini 上运行本地服务器。',
          '**拥有 16 GB 或更大内存的 Apple silicon Mac 的用户**，愿意在智能体配置中添加一个 npm 包。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**基准分数。** 网站上的表格是 Perplexity 对该模型的评估，由网站链接；PromptQuorum 没有复现，据网站称，在你的 Mac 上的结果可能略有差异。',
          '**速度。** 文档中的耗时来自 128 GB 的 M5 Max；开发方称没有在 M1 到 M4 硬件上测试过 Clef 2。',
          '**隐私说法。** 提示词留在你机器上是开发方的说法；网络流量没有被检查。',
          '**签名与公证。** 据网站和文档，发布版本已签名并经过公证；PromptQuorum 没有运行该应用。',
          '**与智能体的契合度。** 12 个工具与某个具体编程智能体配合得如何，没有测试。',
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
            '价格 / 许可证': '免费 / 专有',
            '主要区别': '桌面聊天应用和本地服务器',
          },
          {
            '应用': '[Ollama](/zh/power-local-llm/ollama-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带模型库的命令行运行时',
          },
          {
            '应用': '[MLX Serve](/zh/power-local-llm/mlx-serve-review)',
            '平台': 'Mac',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带菜单栏应用的 Apple silicon 推理服务器',
          },
          {
            '应用': '[MLXCEL](/zh/power-local-llm/mlxcel-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '以 Apple silicon 优先的推理引擎',
          },
        ],
        note: '选择前请在各项目页面核对当前的许可证和平台；这些应用都没有与 Verdict 对比测试过。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Verdict 能在 Windows 或 Linux 上运行吗？',
            a: '不能，据网站和 README，它需要 macOS 14 或更新版本的 Apple silicon Mac。',
          },
          {
            q: '我能在 16 GB 的 Mac 上运行 Verdict 吗？',
            a: '据网站，默认的 Decider Flash v1.3 模型可以，运行时约占用 11 GB 内存；更大的 Decider 27B 推荐用于 32 GB 或更多的 Mac。',
          },
          {
            q: '编程智能体如何连接 Verdict？',
            a: '通过单独的 [verdict-mcp](https://github.com/PyModel/verdict-mcp) 包，需要 Node.js 22 或更新版本；应用的 Connect an Agent 页面会显示每个智能体的命令。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Verdict 是一个发布频繁的免费项目，把本地决策模型、Decisions API 和 12 个智能体工具整合进一个 Mac 菜单栏应用，并记录了内存需求和网络共享设置。另一方面，它只能在 Apple silicon Mac 上运行，不是聊天应用，默认模型需要 16 GB 的 Mac，基准表是模型开发方的评估而不是对 Verdict 的测试，其速度或准确性方面的说法在这里也没有经过测试。它适合使用编程智能体并想要本地护栏检查的 Mac 用户；使用 Windows 或 Linux，或想要通用聊天模型的人，应先看看替代方案。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Verdict 网站](https://verdict.pymodel.com/)：功能、系统要求、常见问题和基准表，阅读日期为 2026 年 12 月 25 日。',
          '[GitHub 上的 Verdict](https://github.com/PyModel/verdict)及其 [README](https://github.com/PyModel/verdict/blob/main/README.md)：安装步骤、API 示例和许可证。',
          '[参考文档](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)：系统要求、网络访问、性能和限制。',
          '[许可证文件](https://github.com/PyModel/verdict/blob/main/LICENSE)：MIT 许可证和版权持有者。',
          '[v0.17.0 版本](https://github.com/PyModel/verdict/releases/tag/v0.17.0)：发布日期和文件；[verdict-mcp](https://github.com/PyModel/verdict-mcp)：智能体工具。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 桌面聊天应用和本地服务器。',
          '[Ollama 评测](/zh/power-local-llm/ollama-review) — 带模型库的命令行运行时。',
          '[MLX Serve 评测](/zh/power-local-llm/mlx-serve-review) — 带菜单栏应用的 Apple silicon 推理服务器。',
          '[MLXCEL 评测](/zh/power-local-llm/mlxcel-review) — 以 Apple silicon 优先的推理引擎。',
          '[本地大模型运行与服务对比](/zh/power-local-llm/local-llm-run-serve-compared) — 运行时与服务器类别的对比。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Verdict 리뷰: Mac 전용 Decisions API, 벤치마크는 모델 개발사의 것',
    seoTitle: 'Verdict 맥 리뷰: 16 GB 필요, 벤치마크는 개발사 제공',
    intro: 'Verdict 0.17.0은 PyModel LLC가 만든 무료 macOS 메뉴 막대 앱으로, Apple silicon에서 의사결정 모델을 로컬로 실행하고 내 Mac에 Decisions API를 제공하여 코딩 에이전트와 앱이 텍스트 대신 확률이 붙은 형식화된 답을 받게 합니다. 이 리뷰는 [공식 사이트](https://verdict.pymodel.com/), [GitHub 저장소](https://github.com/PyModel/verdict), v0.17.0 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 하며, PromptQuorum은 Verdict를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Verdict는 Apple silicon Mac에서 의사결정 모델을 실행하고 로컬 API를 제공하지만 macOS 14와 16 GB가 필요하며 벤치마크는 모델 개발사의 수치입니다.',
    twitterDescription: 'Verdict는 Apple silicon Mac에서 의사결정 모델을 실행하고 로컬 API를 제공하지만 macOS 14와 16 GB가 필요하며 벤치마크는 모델 개발사의 수치입니다.',
    audience: 'Verdict가 무엇을 하는지, 무엇이 필요한지, Decisions API가 채팅 서버와 어떻게 다른지, 어떤 주장이 출처상 모델 개발사의 것인지 알고 싶은 Mac 사용자와 에이전트 개발자.',
    readTime: '읽는 시간 약 6분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Verdict 리뷰',
    targetKeywords: [
      'verdict 리뷰',
      'verdict mac 로컬 의사결정',
      'pymodel verdict',
      'verdict mcp',
      'decider flash mac',
      'apple silicon 로컬 의사결정 모델',
      'verdict decisions api',
    ],
    current_models_mentioned: [
      'Decider Flash v1.3',
      'Decider 27B v1.3',
      'Clef 2',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Verdict(버전 0.17.0, 2026년 12월 12일 출시)는 Apple silicon에서 의사결정 모델을 로컬로 실행하고 내 Mac의 Decisions API를 통해 형식화된 질문에 확률로 답하는 무료 MIT 라이선스 macOS 메뉴 막대 앱입니다.** **macOS 14가 필요하고 기본 모델에는 16 GB Mac이 필요하며, 벤치마크 수치는 모델 개발사의 평가이지 PromptQuorum의 것이 아닙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Verdict를 설치하기 전에 무엇을 알아야 하나요?',
        answer: 'Verdict는 채팅 앱이 아닙니다. README에 따르면 텍스트, PDF, 이미지에 관한 질문에 가능한 각 답의 확률을 돌려줍니다. macOS 14 이상의 Apple silicon에서만 실행되고 기본 모델은 서비스 중 약 11 GB 메모리를 쓰며, 사이트의 벤치마크 표는 Perplexity가 모델을 평가한 것으로 Verdict의 테스트가 아닙니다.',
        bullets: [
          'macOS 14 이상의 Apple silicon Mac에서 실행되며 Windows나 Linux 버전은 없습니다.',
          '무료이며 MIT 라이선스 오픈소스입니다. 모델 가중치는 각 개발사가 Apache-2.0으로 라이선스합니다.',
          '기본 모델 Decider Flash v1.3은 약 6 GB 디스크와 16 GB Mac이 필요하고, 더 큰 모델은 32 GB 이상이 필요합니다.',
          '네트워크 공유는 기본적으로 꺼져 있으며 켜면 기본값은 로그인 없이 암호화되지 않은 HTTP입니다.',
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
        label: 'Verdict 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Verdict란?',
        anchor: 'what-is-verdict',
      },
      {
        label: '구하는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '누구에게 적합한가',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 것',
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
            text: 'Verdict는 Apple silicon Mac에서 의사결정 모델을 실행하고, 확률이 붙은 형식화된 답을 돌려주는 로컬 Decisions API와 도구 호출을 제공하는 무료 macOS 메뉴 막대 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '텍스트와 범위가 정해진 몇 가지 질문을 보내면 Verdict가 각 질문의 가능한 모든 답에 확률을 돌려주므로, 호스팅 서비스를 호출하지 않고도 내 코드나 코딩 에이전트가 다음 동작을 정할 수 있습니다.',
          },
        ],
        items: [
          '유지관리: v0.17.0은 2026년 12월 12일에 나와 중단 프로젝트 경고는 해당하지 않습니다.',
          '라이선스: 앱은 MIT이며 Decider와 Clef 2 가중치는 Perplexity AI와 Cloudflare가 Apache-2.0으로 라이선스합니다.',
          '플랫폼: macOS 14 이상의 Apple silicon Mac만 지원합니다.',
          '설치: 앱용 디스크 이미지 후 앱 안에서 Hugging Face로부터 모델을 내려받으며, 에이전트는 별도의 npm 패키지로 연결합니다.',
          '개발사: PyModel LLC이며 사이트에 따르면 Perplexity AI, TypeSafe AI와 제휴 관계가 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 공식 사이트, README, 참조 문서, 라이선스, v0.17.0 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. 직접 테스트하지 않았으므로 내 Mac에서의 속도와 답변 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Verdict 설치 전에',
        content: '**Verdict는 의사결정 모델 서버이지 채팅 앱이 아니며 벤치마크 표는 모델 개발사의 점수입니다. 의지하기 전에 필요한 메모리와 네트워크 기본값을 확인하세요.**',
        items: [
          '간단한 설치에서는 보이지 않는 점: [README](https://github.com/PyModel/verdict/blob/main/README.md)에 따르면 Verdict는 질문에 자유 텍스트가 아니라 가능한 각 답의 확률을 돌려주며, [사이트](https://verdict.pymodel.com/)에 따르면 모델의 Q8_0 빌드를 실행하므로 내 Mac의 결과는 공개된 점수와 조금 다를 수 있습니다.',
          '알려진 한계: [참조 문서](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)에 따르면 `locate` 질문은 아직 지원되지 않아 HTTP 400을 반환하며, Clef 2의 소요 시간은 128 GB M5 Max에서 측정되었습니다. 개발사는 Clef 2를 M1~M4 하드웨어에서 테스트하지 않았다고 말합니다.',
          '공유: 네트워크 접근은 기본적으로 꺼져 있습니다. [참조 문서](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)에 따르면 켜도 기본값은 로그인 없음이며 요청은 암호화되지 않은 HTTP로 전달되므로 개발사는 신뢰할 수 있는 네트워크나 VPN을 권합니다.',
          '대안: [LM Studio](/ko/power-local-llm/lm-studio-review), [Ollama](/ko/power-local-llm/ollama-review), [MLX Serve](/ko/power-local-llm/mlx-serve-review), [MLXCEL](/ko/power-local-llm/mlxcel-review).',
          '이 페이지가 더하는 것: 이 도구가 무엇이고 무엇이 아닌지, 메모리와 플랫폼 제한, 벤치마크 수치의 출처를 한곳에 모으고 확인하지 못한 사항을 목록으로 보여 줍니다.',
        ],
        note: '2026년 12월 25일에 확인했으며 PromptQuorum은 Verdict를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-verdict',
        title: 'Verdict란?',
        content: [
          '**Verdict는 텍스트, PDF, 이미지에 관한 질문에 내 Mac에서 로컬로 답하고 가능한 각 답의 확률을 돌려주는 macOS 메뉴 막대 앱입니다.** [README](https://github.com/PyModel/verdict/blob/main/README.md)에 따르면 텍스트를 `state`에 넣고 각 점검을 `questions`에 이름 붙여 둘 다 `/v1/decisions`로 보냅니다. 예시는 리뷰가 결함을 보고하는지와 그 심각도를 묻습니다.',
          '[사이트](https://verdict.pymodel.com/)에 따르면 기본으로 Decider Flash v1.3 모델을 실행하고 호스팅 서비스 Jev와 같은 Decisions API에 응답하므로, 기존 Jev 클라이언트는 기본 URL 하나만 바꿔 전환할 수 있습니다. 사이트는 Perplexity AI, TypeSafe AI와 제휴하지 않았다고 밝힙니다. 별도의 npm 패키지 [verdict-mcp](https://github.com/PyModel/verdict-mcp)는 텍스트의 프롬프트 인젝션 검사나 패치 확인 같은 12개 도구를 제공하며 코딩 에이전트가 호출합니다. [라이선스 파일](https://github.com/PyModel/verdict/blob/main/LICENSE)에는 PyModel LLC가 적혀 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**Verdict는 응용 프로그램 폴더로 끌어다 놓는 디스크 이미지로 설치하며, 모델은 앱 안에서 Hugging Face로부터 내려받고 에이전트는 별도의 npm 패키지로 연결합니다.**',
        ],
        columns: [
          '옵션',
          '구하는 방법',
        ],
        rows: [
          {
            '옵션': '앱',
            '구하는 방법': '[GitHub 릴리스의 디스크 이미지](https://github.com/PyModel/verdict/releases/tag/v0.17.0), 사이트와 문서에 따르면 서명 및 공증됨',
          },
          {
            '옵션': '모델',
            '구하는 방법': '앱 안(Download and Start)에서 Hugging Face로부터 내려받고 SHA-256 확인',
          },
          {
            '옵션': '에이전트 도구',
            '구하는 방법': 'npm의 [verdict-mcp](https://github.com/PyModel/verdict-mcp), Node.js 22 이상 필요',
          },
          {
            '옵션': '가격',
            '구하는 방법': '무료, MIT 라이선스',
          },
          {
            '옵션': '웹사이트',
            '구하는 방법': '[verdict.pymodel.com](https://verdict.pymodel.com/)',
          },
          {
            '옵션': '소스 코드',
            '구하는 방법': '[github.com/PyModel/verdict](https://github.com/PyModel/verdict), MIT',
          },
        ],
        note: 'v0.17.0 릴리스에는 약 9 MB의 디스크 이미지와 SHA-256 파일이 올라와 있으며, 모델은 별도 다운로드로 기본 모델이 약 6 GB입니다. 문서에 따르면 설치된 사본은 개발사의 업데이트 피드를 매일 확인합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Verdict에는 macOS 14 이상의 Apple silicon Mac이 필요하며 기본 모델에는 16 GB 메모리가 권장됩니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'Apple silicon(M1 이상), macOS 14 이상',
          },
          {
            '항목': 'Decider Flash v1.3',
            '출처의 설명': '약 6 GB 디스크, 16 GB 메모리 권장',
          },
          {
            '항목': 'Decider 27B v1.3',
            '출처의 설명': '약 17.7 GB 디스크(Q4_K_M), 32 GB 이상 권장',
          },
          {
            '항목': 'Clef 2(Q4_K_M)',
            '출처의 설명': '약 34 GB 디스크, 48 GB 메모리 권장',
          },
          {
            '항목': '에이전트 도구',
            '출처의 설명': 'verdict-mcp에는 Node.js 22 이상',
          },
          {
            '항목': 'Windows와 Linux',
            '출처의 설명': '지원하지 않음',
          },
        ],
        note: '이는 개발사의 권장값이며 문서에 따르면 기본 모델의 서비스 중 메모리 사용량은 약 11 GB입니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**사이트에 따르면 Verdict는 기본적으로 127.0.0.1에서 대기하며 내 diff, 로그, 프롬프트는 내 컴퓨터에 머뭅니다.** 모델 파일은 Hugging Face에서 오며, [참조 문서](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)에 따르면 선택 사항인 Hugging Face 토큰은 로그인 키체인에 저장되고 huggingface.co에만 전송됩니다. 설치된 사본은 개발사의 업데이트 피드도 매일 확인합니다.',
          '네트워크 공유는 선택 사항입니다. Allow Network Access를 켜면 서버가 모든 인터페이스에 바인딩되며 로그인 없음(기본), API 키, 비밀번호 중에서 고를 수 있습니다. [참조 문서](https://github.com/PyModel/verdict/blob/main/REFERENCE.md)에 따르면 요청은 암호화되지 않은 HTTP로 전달되므로 신뢰할 수 있는 네트워크나 VPN에서 쓰세요. 사이트의 안내에 따르면 Umami 분석과 세션 녹화를 사용하는 것은 앱이 아니라 웹사이트 자체입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 Verdict의 네트워크 트래픽을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**코딩 에이전트를 쓰는 Mac 사용자.** 가져온 텍스트를 걸러 내거나 완료 보고를 테스트 로그와 대조하는 가드레일 점검을 호출당 비용 없이 하고 싶은 사람.',
          '**Decisions API 위에 앱을 만드는 개발자.** 각 답의 확률이 필요하고 Mac mini에 로컬 서버를 두려는 사람.',
          '**16 GB 이상 Apple silicon Mac을 가진 사람.** 에이전트 설정에 npm 패키지를 추가하는 데 거부감이 없는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**벤치마크 점수.** 사이트의 표는 Perplexity가 모델을 평가한 것으로 사이트에서 링크되어 있습니다. PromptQuorum은 재현하지 않았으며 사이트에 따르면 내 Mac의 결과는 조금 다를 수 있습니다.',
          '**속도.** 문서의 소요 시간은 128 GB M5 Max에서 측정한 것이며, 개발사는 Clef 2를 M1~M4 하드웨어에서 테스트하지 않았다고 말합니다.',
          '**개인정보 주장.** 프롬프트가 내 컴퓨터에 머문다는 것은 개발사의 설명이며 네트워크 트래픽은 확인하지 않았습니다.',
          '**서명과 공증.** 사이트와 문서는 릴리스가 서명 및 공증되었다고 하지만 PromptQuorum은 앱을 실행하지 않았습니다.',
          '**에이전트와의 궁합.** 12개 도구가 특정 코딩 에이전트에서 얼마나 잘 동작하는지는 테스트하지 않았습니다.',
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
            '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 독점',
            '주요 차이': '데스크톱 채팅 앱과 로컬 서버',
          },
          {
            '앱': '[Ollama](/ko/power-local-llm/ollama-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '모델 라이브러리가 있는 명령줄 런타임',
          },
          {
            '앱': '[MLX Serve](/ko/power-local-llm/mlx-serve-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '메뉴 막대 앱이 있는 Apple silicon용 추론 서버',
          },
          {
            '앱': '[MLXCEL](/ko/power-local-llm/mlxcel-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'Apple silicon을 우선하는 추론 엔진',
          },
        ],
        note: '선택하기 전에 각 프로젝트 페이지에서 최신 라이선스와 플랫폼을 확인하세요. 이 앱들을 Verdict와 비교 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Verdict는 Windows나 Linux에서 실행되나요?',
            a: '아니요. 사이트와 README에 따르면 macOS 14 이상의 Apple silicon Mac이 필요합니다.',
          },
          {
            q: '16 GB Mac에서 Verdict를 실행할 수 있나요?',
            a: '사이트에 따르면 기본 모델 Decider Flash v1.3은 가능하며 서비스 중 약 11 GB 메모리를 씁니다. 더 큰 Decider 27B는 32 GB 이상 Mac에 권장됩니다.',
          },
          {
            q: '코딩 에이전트는 Verdict에 어떻게 연결하나요?',
            a: '별도 패키지 [verdict-mcp](https://github.com/PyModel/verdict-mcp)를 통해 연결하며 Node.js 22 이상이 필요합니다. 앱의 Connect an Agent 페이지에 각 에이전트용 명령이 표시됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Verdict는 릴리스가 잦은 무료 프로젝트로, 로컬 의사결정 모델, Decisions API, 12개 에이전트 도구를 하나의 Mac 메뉴 막대 앱에 묶고 필요한 메모리와 네트워크 공유 설정을 문서화합니다. 반면 Apple silicon Mac에서만 실행되고, 채팅 앱이 아니며, 기본 모델에는 16 GB Mac이 필요하고, 벤치마크 표는 모델 개발사의 평가이지 Verdict의 테스트가 아니며, 속도나 정확도에 관한 주장은 여기서 테스트하지 않았습니다. 코딩 에이전트를 쓰고 로컬 가드레일 점검을 원하는 Mac 사용자에게 맞습니다. Windows나 Linux 사용자이거나 범용 채팅 모델을 찾는다면 먼저 대안을 살펴보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Verdict 사이트](https://verdict.pymodel.com/): 기능, 요구 사항, FAQ, 벤치마크 표. 2026년 12월 25일 확인.',
          '[GitHub의 Verdict](https://github.com/PyModel/verdict)와 [README](https://github.com/PyModel/verdict/blob/main/README.md): 설치 단계, API 예시, 라이선스.',
          '[참조 문서](https://github.com/PyModel/verdict/blob/main/REFERENCE.md): 요구 사항, 네트워크 접근, 성능, 제한.',
          '[라이선스 파일](https://github.com/PyModel/verdict/blob/main/LICENSE): MIT 라이선스와 저작권자.',
          '[릴리스 v0.17.0](https://github.com/PyModel/verdict/releases/tag/v0.17.0): 출시일과 파일. [verdict-mcp](https://github.com/PyModel/verdict-mcp): 에이전트 도구.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 데스크톱 채팅 앱과 로컬 서버.',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 모델 라이브러리가 있는 명령줄 런타임.',
          '[MLX Serve 리뷰](/ko/power-local-llm/mlx-serve-review) — 메뉴 막대 앱이 있는 Apple silicon용 추론 서버.',
          '[MLXCEL 리뷰](/ko/power-local-llm/mlxcel-review) — Apple silicon을 우선하는 추론 엔진.',
          '[로컬 LLM 실행과 제공 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 런타임과 서버 카테고리 비교.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
